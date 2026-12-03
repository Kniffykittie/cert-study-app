// Original study-guide content mapped to the public CompTIA N10-009 exam objectives.
// Never copy or closely paraphrase a published book's text, structure, figures, or questions.
// Each section is one page in the reader (its `id` is what questions point back to). Text supports [[term-id]] / [[term-id|shown text]] (see glossary.js),
// **bold**, and `code`. Block types: p, list, steps, table {title?, head, rows}, diagram {name}, example {title, blocks}, analogy {text}, note {text},
// drill {title, question} (unscored interactive practice). Page checks, the pre-test, and the chapter quiz live in ch-1-1-practice.js.

const ch_1_1 = {
  id: '1.1',
  title: 'The OSI Reference Model',
  objective: 'Explain concepts related to the Open Systems Interconnection (OSI) reference model.',
  minutes: 45,
  summary: 'The seven-layer model network pros use to describe where a device, protocol, or problem lives — and how data is wrapped and unwrapped as it crosses a network.',
  sections: [
    {
      id: 'why',
      heading: 'What the OSI model is, and why it exists',
      blocks: [
        { type: 'p', text: `Open a web page on your phone and dozens of things happen in under a second. Radio signals carry bits to a Wi-Fi [[ap|access point]]. [[mac|Hardware (MAC) addresses]] get each frame to the next device. [[ip|IP addresses]] steer packets across the internet. [[port|Port numbers]] deliver the data to the right app. Encryption hides it from eavesdroppers. And [[http|HTTP]] asks the server for the page. Trying to understand, or troubleshoot, all of that at once is hopeless.` },
        { type: 'p', text: `The [[osi|OSI (Open Systems Interconnection) reference model]] splits network communication into seven layers. Each layer has one job, uses the services of the layer below it, and serves the layer above it. A layer doesn't need to know how the other layers do their work. Wi-Fi and fiber look nothing alike at the bottom, but the web browser at the top doesn't care which one carried its data.` },
        { type: 'analogy', text: `Think about shipping a gift across the country. You write a card and put it in a box. The shipping company sticks an address label on the box. A sorting center reads only the label, never your card, and decides which truck the box goes on. The truck driver only cares about reaching the next depot. Each party handles one part of the job and trusts the others to do theirs. Network layers work the same way, and each one adds its own "label" to your data.` },
        { type: 'p', text: `Real networks run the [[tcpip|TCP/IP]] protocol suite, not "OSI protocols". The OSI model is a vocabulary and a way of thinking, not software you install. That vocabulary is everywhere in IT:` },
        { type: 'list', items: [
          `"It's a layer 1 problem" means the cable, port, signal, or power. Check the physical side first.`,
          `A [[l3switch|layer 3 switch]] is a switch that can also route.`,
          `A "layer 7 firewall" understands applications, not just addresses and ports.`,
        ] },
        { type: 'note', text: `On the Network+ exam, many questions are really asking "which layer is this?" If you can place a device, protocol, address, or symptom at the right layer, you can answer them.` },
      ],
    },
    {
      id: 'glance',
      heading: 'The seven layers at a glance',
      blocks: [
        { type: 'diagram', name: 'osi-stack' },
        { type: 'p', text: `Layers are numbered from the bottom up. Layer 1 is closest to the wire; layer 7 is closest to the software you use. Each layer has its own name for a unit of data, called its [[pdu|PDU (protocol data unit)]].` },
        { type: 'table', head: ['Layer', 'Main job', 'PDU', 'Key information', 'Examples'], rows: [
          ['7 Application', 'Network services that applications use', 'Data', '—', 'HTTP, DNS, DHCP, SMTP, SSH'],
          ['6 Presentation', 'Data format, encoding, compression, encryption', 'Data', '—', 'UTF-8, JPEG, encryption'],
          ['5 Session', 'Set up, manage, and end conversations', 'Data', '—', 'RPC, session checkpoints'],
          ['4 Transport', 'Deliver data to the right application', '[[segment|Segment]] (TCP) or [[datagram|datagram]] (UDP)', 'Port numbers', 'TCP, UDP'],
          ['3 Network', 'Deliver packets between networks', 'Packet', 'IP addresses', 'IPv4, IPv6, ICMP, routers'],
          ['2 Data link', 'Deliver frames on the local link', 'Frame', 'MAC addresses', 'Ethernet, Wi-Fi, switches'],
          ['1 Physical', 'Move bits as signals', 'Bits', '—', 'Cables, connectors, radio, hubs'],
        ] },
        { type: 'p', text: `Two memory aids, depending on which end you like to start from:` },
        { type: 'list', items: [
          `Bottom up (1 → 7): "**P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way" — Physical, Data link, Network, Transport, Session, Presentation, Application.`,
          `Top down (7 → 1): "**A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing".`,
        ] },
        { type: 'drill', title: 'Try it: match each item to its layer', question: { type: 'matching', q: 'Match each item to the OSI layer it belongs to.', terms: ['An electrical signal on a copper cable', 'A MAC address', 'An IP address', 'A port number'], defs: ['Layer 1 — Physical', 'Layer 2 — Data link', 'Layer 3 — Network', 'Layer 4 — Transport'], why: 'Signals are layer 1, MAC addresses are layer 2, IP addresses are layer 3, and port numbers are layer 4. You will see each one in detail on the coming pages.' } },
        { type: 'note', text: `The next pages walk up the stack one layer at a time, then follow a real web request all the way down and back up again.` },
      ],
    },
    {
      id: 'l1',
      heading: 'Layer 1 — Physical',
      blocks: [
        { type: 'p', text: `The physical layer moves raw [[bit|bits]], 1s and 0s, from one device to the next. It has no idea what the bits mean. Its only concern is representing them reliably as a physical signal and getting them across the medium.` },
        { type: 'p', text: `Layer 1 covers everything you could touch or measure with a meter: cable types and pinouts, connectors, voltage levels, light wavelengths, radio frequencies, and data rates. The three media you'll meet most often carry bits in very different ways:` },
        { type: 'table', head: ['Medium', 'How bits travel', 'Typical reach', 'Strengths', 'Weaknesses'], rows: [
          ['Copper [[twisted-pair|twisted pair]] (Cat 5e / 6 / 6a)', 'Electrical voltage', 'Up to 100 m per run', 'Cheap, easy to install, can also carry power to phones and access points ([[poe|PoE]])', 'Affected by [[emi|EMI]]; limited distance'],
          ['[[fiber|Fiber optic]]', 'Pulses of light', 'Multimode: up to a few hundred meters. Single-mode: many kilometers', 'Immune to EMI, very high bandwidth, long distances, hard to tap', 'Costs more; connectors and splices need care'],
          ['Wireless (Wi-Fi)', 'Radio waves', 'Tens of meters indoors', 'No cables, devices can move around', 'Shared by everyone in range, interference, walls weaken the signal'],
        ] },
        { type: 'p', text: `**Why choose one over another?** Copper is the default for runs to desks because it's cheap and easy to terminate. Fiber wins when the distance is too long for copper, when there's heavy electrical noise (a factory floor, or cable running beside power lines), or between buildings, where fiber also avoids electrical problems between the two sites. Wireless wins when people need to move around or cabling isn't practical, at the cost of shared, less predictable performance.` },
        { type: 'note', text: `Cable categories, connector types, multimode versus single-mode fiber, and [[transceiver|transceivers]] get a chapter of their own (1.5). For now, the key point is that all of them live at layer 1.` },
        { type: 'p', text: `Some devices work only at layer 1. They move or repeat signals without reading any addresses:` },
        { type: 'list', items: [
          `[[hub|Hubs]] repeat every signal out every port except the one it arrived on.`,
          `Repeaters regenerate a weakened signal so it can travel farther.`,
          `Media converters convert the signal from one medium to another, such as copper to fiber.`,
          `Modems convert digital bits to and from the analog signal used on a cable or phone line.`,
          `Cables, connectors, patch panels, and transceivers are layer 1 too.`,
        ] },
        { type: 'example', title: 'A layer 1 problem in the wild', blocks: [
          { type: 'p', text: `A user says, "The internet is down." At their desk, you notice the link light on their network port is off.` },
          { type: 'steps', items: [
            `No link light means no physical connection, and nothing above layer 1 can work without one. There's no point checking IP settings yet.`,
            `You reseat the cable at both ends. Still no light.`,
            `You swap in a known-good patch cable. The link light comes on and the user is back online.`,
          ] },
          { type: 'p', text: `The cause was a cable with a broken wire inside. Other common layer 1 problems: unplugged cables, bad connectors, the wrong cable type, runs that are too long, interference, and devices or ports that are powered off or disabled.` },
        ] },
      ],
    },
    {
      id: 'l2',
      heading: 'Layer 2 — Data link: frames and MAC addresses',
      blocks: [
        { type: 'p', text: `Layer 1 moves bits, but it has no idea where one message ends and the next begins, or who a message is for. The data link layer adds that structure. It moves data between devices on the same local network, one link (one "hop") at a time.` },
        { type: 'p', text: `Its four main jobs:` },
        { type: 'list', items: [
          `**Framing:** packaging data into [[frame|frames]], with a [[header|header]] in front and a trailer at the end.`,
          `**Physical addressing:** every [[nic|network interface]] has a [[mac|MAC address]], and every frame names a source MAC and a destination MAC.`,
          `**Error detection:** the trailer carries a [[fcs|frame check sequence (FCS)]].`,
          `**Media access:** deciding when a device is allowed to transmit on a shared medium.`,
        ] },
        { type: 'p', text: `**MAC addresses.** A MAC address is 48 bits, written as 12 hexadecimal (base-16: 0–9 and A–F) digits. The same address is written three common ways: 00-1A-2B-3C-4D-5E (Windows), 00:1a:2b:3c:4d:5e (Linux and macOS), and 001a.2b3c.4d5e (Cisco). The first 24 bits are the [[oui|OUI]], which identifies the manufacturer, and the manufacturer assigns the last 24. The special address FF-FF-FF-FF-FF-FF is the [[broadcast|broadcast]] address: a frame sent to it goes to every device on the local network. Many phones and laptops now use a randomized MAC address on each Wi-Fi network, so not every MAC address you see carries a real manufacturer's OUI.` },
        { type: 'table', title: 'Inside an Ethernet frame', head: ['Part', 'What it holds'], rows: [
          ['Destination MAC', 'Who the frame is for on this link'],
          ['Source MAC', 'Who sent it'],
          ['[[dot1q|802.1Q]] tag (optional)', 'Which [[vlan|VLAN]] the frame belongs to, added on [[trunk|trunk links]]'],
          ['[[ethertype|EtherType]]', 'Which protocol is inside, for example 0x0800 for IPv4'],
          ['Payload', 'The packet from layer 3, normally up to 1500 bytes (the [[mtu|MTU]])'],
          ['FCS (trailer)', 'The 4-byte CRC result used to detect damage'],
        ] },
        { type: 'p', text: `Next page: what the FCS is for, how devices take turns on a shared medium, and the two halves layer 2 is split into.` },
      ],
    },
    {
      id: 'l2-more',
      heading: 'Layer 2, continued: error detection, media access, and sublayers',
      blocks: [
        { type: 'p', text: `The previous page covered what a frame carries and how MAC addresses work. This page covers the other half of layer 2's job: noticing damaged frames, deciding who may transmit, and the two sublayers the layer is split into.` },
        { type: 'p', text: `**Error detection.** Before sending a frame, the NIC runs a [[crc|CRC]] calculation over it and stores the result in the FCS. The receiver does the same calculation. If the two results differ, some bits were damaged along the way and the frame is quietly thrown away. Ethernet only detects errors; it never resends a dropped frame. Recovery is left to a higher layer, such as [[tcp|TCP]]. (Wi-Fi is the exception: 802.11 acknowledges each unicast frame and resends at layer 2.)` },
        { type: 'p', text: `**Media access.** Old half-duplex Ethernet used [[csmacd|CSMA/CD]]: listen, transmit, and back off if a collision is detected. Modern switched links run at [[duplex|full duplex]], so collisions can't happen. Wi-Fi uses [[csmaca|CSMA/CA]] instead, because a radio can't hear a collision while it's transmitting.` },
        { type: 'p', text: `**Two sublayers.** Layer 2 is split in two. The upper half is the [[llc|Logical Link Control (LLC, IEEE 802.2)]] sublayer, which faces layer 3. The lower half is the [[mac-sublayer|Media Access Control (MAC)]] sublayer, which each medium defines for itself: 802.3 for Ethernet, 802.11 for Wi-Fi.` },
        { type: 'p', text: `**Layer 2 devices:** [[switch|switches]], [[bridge|bridges]], wireless [[ap|access points]], and network interface cards.` },
      ],
    },
    {
      id: 'switch',
      heading: 'Inside a switch: how layer 2 forwarding works',
      blocks: [
        { type: 'p', text: `The [[switch|switch]] is the classic layer 2 device. It reads each frame's destination MAC address and sends the frame only out the port where that device is connected. To know where devices are, it builds a [[mac-table|MAC address table]] automatically, by noting the source address of every frame it receives.` },
        { type: 'example', title: 'Watching a switch learn', blocks: [
          { type: 'p', text: `A switch has just powered on, so its MAC address table is empty. PC A is on port 1, PC B on port 2, and PC C on port 3.` },
          { type: 'steps', items: [
            `PC A sends a frame to PC B. The switch notes the source: "MAC-A is on port 1."`,
            `It has no entry for MAC-B, so it [[flooding|floods]] the frame out every port except port 1. PC C receives the frame, sees it isn't addressed to it, and discards it.`,
            `PC B replies to PC A. The switch learns "MAC-B is on port 2". It already knows MAC-A is on port 1, so it sends the reply out port 1 only.`,
            `From now on, frames between A and B go straight between ports 1 and 2. PC C never sees them.`,
          ] },
          { type: 'table', title: 'MAC address table after step 3', head: ['MAC address', 'Port'], rows: [
            ['MAC-A', '1'],
            ['MAC-B', '2'],
          ] },
        ] },
        { type: 'p', text: `Entries age out after a few minutes of silence (often 5 minutes by default), so a device moved to a different port gets relearned. Broadcast frames, sent to FF-FF-FF-FF-FF-FF, are always flooded, because they're meant for everyone.` },
        { type: 'p', text: `**Collision domains and broadcast domains** come up constantly on the exam:` },
        { type: 'list', items: [
          `A [[collision-domain|collision domain]] is the area where two devices sending at the same time would collide. Every switch port is its own collision domain; all the ports on a hub share one.`,
          `A [[broadcast-domain|broadcast domain]] is everyone who hears a broadcast. A switch forwards broadcasts out all its ports in the same VLAN, so it does **not** split a broadcast domain. A [[router|router]] or a VLAN boundary does.`,
        ] },
        { type: 'example', title: 'Count the domains', blocks: [
          { type: 'p', text: `Switch 1 has 5 PCs plus a link to the router. Switch 2 has 6 PCs. The two switches are connected to each other. No VLANs are configured.` },
          { type: 'list', items: [
            `**Collision domains:** count each link once. 5 + 6 PC links, plus the switch-to-switch link, plus the switch-to-router link = **13**. (Counting both ends of a link twice is the classic mistake.)`,
            `**Broadcast domains:** the switches forward broadcasts to each other, so every device on both switches is in **one** broadcast domain on the LAN side. The router's internet-facing interface is a separate broadcast domain of its own.`,
            `Connect Switch 2 to a different router interface instead of to Switch 1, and the LAN side becomes **two** broadcast domains, because the router doesn't pass broadcasts between its interfaces. As a rule of thumb, the number of broadcast domains equals the number of router interfaces (or VLANs) in use.`,
          ] },
        ] },
      ],
    },
    {
      id: 'arp',
      heading: 'ARP: where layer 2 meets layer 3',
      blocks: [
        { type: 'p', text: `Here's a puzzle. Software that wants to reach another host knows its IP address, but Ethernet can only deliver a frame to a MAC address. Something has to translate between the two. For IPv4, that's [[arp|ARP]], the Address Resolution Protocol.` },
        { type: 'p', text: `**Which layer is ARP?** It sits on the boundary between layers 2 and 3. Most Network+ material places it at layer 2, because ARP messages ride directly inside an Ethernet frame (EtherType 0x0806) with no IP header, even though their job is to serve layer 3. If a question insists on one layer, layer 2 is the usual answer.` },
        { type: 'example', title: 'ARP on the local network', blocks: [
          { type: 'p', text: `A laptop at 192.168.1.10 wants to send something to a printer at 192.168.1.20 on the same subnet.` },
          { type: 'steps', items: [
            `The laptop checks its ARP cache. There's no entry for 192.168.1.20.`,
            `It broadcasts an ARP request to FF-FF-FF-FF-FF-FF: "Who has 192.168.1.20? Tell 192.168.1.10."`,
            `Every device on the LAN receives the request, but only the printer recognizes its own IP address.`,
            `The printer sends an ARP reply straight back to the laptop: "192.168.1.20 is at 00-1A-2B-3C-4D-5E."`,
            `The laptop caches the answer for a while (anywhere from under a minute to hours, depending on the operating system) and sends its frame directly to that MAC address.`,
          ] },
        ] },
        { type: 'p', text: `**What if the destination is on another network?** ARP requests are broadcasts, and routers don't forward broadcasts, so ARP never crosses a router. The laptop decides whether a destination is local by comparing the destination IP with its own IP address and [[subnet-mask|subnet mask]]; if the network portions differ, the destination is remote. In that case, the laptop doesn't ARP for that server at all. It ARPs for its [[gateway|default gateway]] instead. Then it sends the frame to the router's MAC address, with the server's IP address still inside the packet, and the router takes it from there.` },
        { type: 'note', text: `This is one of the most important ideas in the chapter: the frame is addressed to the next hop, but the packet is addressed to the final destination. You'll see it again in the encapsulation walkthrough.` },
        { type: 'p', text: `You can look at a computer's ARP cache with \`arp -a\` on Windows and macOS (\`ip neigh\` on modern Linux). IPv6 doesn't use ARP. It uses [[ndp|Neighbor Discovery]], which does the same job with ICMPv6 messages.` },
      ],
    },
    {
      id: 'l3',
      heading: 'Layer 3 — Network',
      blocks: [
        { type: 'p', text: `Layer 2 gets a frame across one link. The network layer gets a [[packet|packet]] from the original sender all the way to the final destination, even when that means crossing many networks. It does this with logical addresses, [[ip|IP addresses]], and routers that choose the path.` },
        { type: 'p', text: `An IP address identifies both the network a device is on and the device itself, a bit like a street name plus a house number. That's what makes routing possible. A router doesn't need to know every device on the internet, only how to reach each network.` },
        { type: 'p', text: `What a [[router|router]] does with each frame it receives:` },
        { type: 'steps', items: [
          `It checks the FCS, then strips off the layer 2 header and trailer.`,
          `It reads the destination IP address and looks it up in its [[routing-table|routing table]] to choose the next hop.`,
          `It lowers the [[ttl|TTL]] by 1. If the TTL reaches 0, it drops the packet and sends an [[icmp|ICMP]] "time exceeded" message back to the sender.`,
          `It builds a brand-new frame for the next link, using ARP if needed to learn the next hop's MAC address, with new source and destination MACs, and sends it on its way.`,
        ] },
        { type: 'example', title: 'Same IP addresses, new MAC addresses at every hop', blocks: [
          { type: 'p', text: `A laptop at 192.168.1.10 sends a packet to a file server at 172.16.5.50 at another company site, two routers away. Inside a company network there's usually no NAT, so the IP addresses aren't rewritten along the way.` },
          { type: 'table', head: ['Link', 'Source MAC', 'Destination MAC', 'Source IP', 'Destination IP'], rows: [
            ['Laptop → Router 1', 'Laptop', 'Router 1', '192.168.1.10', '172.16.5.50'],
            ['Router 1 → Router 2', 'Router 1', 'Router 2', '192.168.1.10', '172.16.5.50'],
            ['Router 2 → Server', 'Router 2', 'Server', '192.168.1.10', '172.16.5.50'],
          ] },
          { type: 'p', text: `The MAC addresses change on every link, because a frame only lives for one hop. The IP addresses stay the same from end to end. The common exception is [[nat|NAT]], which rewrites IP addresses. Your home router does this for everything you send to the internet, and NAT is covered in its own chapter.` },
        ] },
        { type: 'p', text: `Other things that live at layer 3:` },
        { type: 'list', items: [
          `[[icmp|ICMP]] carries [[ping|ping]] and network error messages. It has no port numbers.`,
          `[[ipsec|IPsec]] encrypts traffic at layer 3, often to build VPNs.`,
          `[[fragmentation|Fragmentation]]: an IPv4 packet bigger than the next link's [[mtu|MTU]] can be split into pieces and reassembled at the destination.`,
          `Routing protocols such as OSPF are how routers learn routes from each other.`,
          `Layer 3 devices: routers, [[l3switch|layer 3 switches]], and firewalls that route.`,
        ] },
      ],
    },
    {
      id: 'l4',
      heading: 'Layer 4 — Transport: ports, TCP, and UDP',
      blocks: [
        { type: 'p', text: `Layer 3 delivers a packet to the right computer. But that computer may be running a web browser, an email client, a game, and a music app all at once. The transport layer delivers data to the right application, using [[port|port numbers]].` },
        { type: 'p', text: `Port numbers are 16 bits, so they run from 0 to 65535:` },
        { type: 'table', head: ['Range', 'Name', 'Used for'], rows: [
          ['0–1023', 'Well-known ports', 'Standard services: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS'],
          ['1024–49151', 'Registered ports', 'Specific applications, for example 3389 for Remote Desktop'],
          ['49152–65535', 'Dynamic or private ([[ephemeral|ephemeral]]) ports', 'Temporary ports that clients use for their side of a connection'],
        ] },
        { type: 'example', title: 'Two tabs, one server', blocks: [
          { type: 'p', text: `You open the same website in two browser tabs. Both connect to 203.0.113.50 on TCP 443. How does your laptop know which reply belongs to which tab?` },
          { type: 'p', text: `Each connection gets its own ephemeral source port:` },
          { type: 'table', head: ['Connection', 'Your side', 'Server side'], rows: [
            ['Tab 1', '192.168.1.10:51544', '203.0.113.50:443'],
            ['Tab 2', '192.168.1.10:51545', '203.0.113.50:443'],
          ] },
          { type: 'p', text: `An IP address plus a port is a [[socket|socket]]. The two sockets, together with the protocol (TCP), identify each conversation uniquely, so replies sent to port 51545 go to tab 2.` },
        ] },
        { type: 'p', text: `**TCP or UDP?** The transport layer offers two main protocols with very different personalities:` },
        { type: 'table', head: ['', '[[tcp|TCP]]', '[[udp|UDP]]'], rows: [
          ['Connection', 'Connection-oriented: a [[handshake|three-way handshake]] before any data; FIN and ACK from each side to close', 'Connectionless: just sends'],
          ['Reliability', 'Sequence numbers, acknowledgments, and resending of lost data', 'Best effort: no acknowledgments, no resending'],
          ['Flow control', '[[windowing|Windowing]] slows the sender when the receiver is busy', 'None'],
          ['Header size', '20 bytes minimum', '8 bytes'],
          ['PDU', 'Segment', 'Datagram'],
          ['Good for', 'Web, email, file transfer, SSH', 'Live voice and video calls, DNS queries (zone transfers and large replies use TCP 53), DHCP'],
        ] },
        { type: 'analogy', text: `TCP is like a phone call with someone who confirms everything: "Got it… got that… sorry, say the last part again." UDP is like calling out across a room. It's fast and simple, but if a word gets lost, nobody asks you to repeat it. For a live voice call, that's actually what you want: hearing a word repeated two seconds late would only make things worse.` },
      ],
    },
    {
      id: 'tcp',
      heading: 'Inside TCP: handshake, reliability, and flow control',
      blocks: [
        { type: 'p', text: `IP delivery is best effort: packets can be lost, duplicated, or arrive out of order. [[tcp|TCP]] turns that into a reliable, in-order stream. Here's how.` },
        { type: 'p', text: `**Opening a connection.** Before any data moves, the two sides perform the [[handshake|three-way handshake]]:` },
        { type: 'diagram', name: 'tcp-handshake' },
        { type: 'p', text: `The client sends SYN (synchronize) with its starting sequence number. The server answers with SYN-ACK: its own starting number, plus an acknowledgment of the client's. The client finishes with ACK. Both sides are now ready, and data can flow.` },
        { type: 'p', text: `**Reliability.** TCP numbers every byte it sends. The receiver sends back acknowledgments that say, in effect, "I have everything up to here; send me the next byte."` },
        { type: 'example', title: 'Recovering a lost segment', blocks: [
          { type: 'steps', items: [
            `The server sends five segments of a file. Call them 1 to 5.`,
            `Segment 3 is lost when a busy router drops it.`,
            `The client acknowledges everything up to the end of segment 2. When segments 4 and 5 arrive, it repeats that same acknowledgment, because 3 is still missing.`,
            `The server's retransmission timer for segment 3 runs out, so it resends segment 3. (If enough later segments had arrived, three duplicate acknowledgments would have triggered the resend even sooner. This is called fast retransmit.)`,
            `The client now has segments 1–5, puts them in order, and passes a complete, correct stream up to the application.`,
          ] },
        ] },
        { type: 'p', text: `**Flow control.** With [[windowing|windowing]], the receiver advertises how much data it can accept before the sender must wait for an acknowledgment. A busy receiver shrinks its window. When data is flowing smoothly, the window grows and throughput goes up.` },
        { type: 'p', text: `**Closing a connection.** When they're done, each side sends FIN and the other acknowledges it: four messages in all (FIN, ACK, FIN, ACK). A connection can also be cut off abruptly with RST (reset).` },
        { type: 'p', text: `**The cost.** All this needs a bigger header (20 bytes minimum, versus 8 for UDP), an extra round trip before data can flow, and waiting whenever something is lost. That's why real-time voice and video calls, and quick lookups like DNS, usually use [[udp|UDP]] and let the application decide what to do about losses.` },
      ],
    },
    {
      id: 'upper',
      heading: 'Layers 5, 6, and 7 — Session, Presentation, Application',
      blocks: [
        { type: 'p', text: `The top three layers are often grouped together, because in the TCP/IP world one application protocol usually handles all three jobs. For the exam, you still need to know what each one is responsible for.` },
        { type: 'p', text: `**Layer 5 — Session.** Sets up, manages, and ends the conversation (the session) between two applications. It can add checkpoints, so a long exchange can resume from the last good point instead of starting over. Common examples are [[rpc|RPC]] and the NetBIOS session service.` },
        { type: 'p', text: `**Layer 6 — Presentation.** Makes sure data arrives in a form the receiving application can read. That covers [[encoding|character encoding]] (ASCII, Unicode/UTF-8), data formats (JPEG, PNG, MPEG), compression, and encryption and decryption. Encryption is traditionally assigned to this layer, so pick layer 6 when a question asks generically which layer encrypts or decrypts application data. Exceptions you must still recognize: [[ipsec|IPsec]] encrypts at layer 3, and Wi-Fi encryption (WPA2/WPA3) protects frames at layer 2. Real protocols such as [[tls|TLS]] don't fit neatly into a single OSI layer.` },
        { type: 'example', title: 'Presentation in action', blocks: [
          { type: 'p', text: `A web server compresses a page before sending it, and your browser decompresses it. The page's text is encoded as UTF-8, and its photos are JPEGs. None of that is about where the data goes; it's about what form the data is in. That's layer 6.` },
        ] },
        { type: 'p', text: `**Layer 7 — Application.** The network services that applications use: [[http|HTTP/HTTPS]], [[dns|DNS]], [[dhcp|DHCP]], SMTP for email, FTP, [[ssh|SSH]], SNMP, and so on. Layer 7 is not the program itself. A web browser isn't "at layer 7", but the HTTP it speaks is.` },
        { type: 'example', title: 'One web visit, three upper layers', blocks: [
          { type: 'steps', items: [
            `Your browser asks [[dns|DNS]] for the address of www.example.com. (Application.)`,
            `After TCP's three-way handshake to port 443, it sets up a [[tls|TLS]] session so everything that follows is encrypted. (Encryption is a presentation-layer job; creating and keeping that session is a session-layer idea.)`,
            `It sends an HTTP GET for the page. (Application.) The reply's text encoding, image formats, and compression are presentation-layer concerns.`,
          ] },
        ] },
        { type: 'drill', title: 'Try it: which upper layer does the job?', question: { type: 'matching', q: 'Match each job to the upper layer responsible for it.', terms: ['Resuming a long exchange from the last checkpoint', 'Compressing a web page before sending it', 'Sending an HTTP GET request for a page'], defs: ['Layer 5 — Session', 'Layer 6 — Presentation', 'Layer 7 — Application'], why: 'Checkpoints and managing the conversation are session-layer (5) jobs, data format and compression are presentation-layer (6) jobs, and the HTTP request itself is an application-layer (7) protocol.' } },
        { type: 'p', text: `Devices that inspect traffic at layer 7 are often called "layer 7 devices": [[waf|web application firewalls]], [[ngfw|next-generation firewalls]], [[proxy|proxies]], and application-aware [[load-balancer|load balancers]]. They read the content of the conversation, not just the addresses and ports.` },
      ],
    },
    {
      id: 'encap',
      heading: 'Encapsulation: following a web request down the stack',
      blocks: [
        { type: 'p', text: `You've now met every layer. Next, follow one real request down the stack on the sending computer. Each layer takes what it received from the layer above, adds its own [[header|header]], and passes the result down. That's [[encapsulation|encapsulation]].` },
        { type: 'diagram', name: 'encap-stepper' },
        { type: 'example', title: 'Sending an HTTPS request', blocks: [
          { type: 'p', text: `Your laptop (192.168.1.10) opens https://www.example.com, which DNS has resolved to 203.0.113.50. Your default gateway is 192.168.1.1.` },
          { type: 'steps', items: [
            `**Layers 7–5:** The browser builds an HTTP GET request. Because this is HTTPS, the request is encrypted inside a TLS session. Result: data.`,
            `**Layer 4:** TCP adds a header with source port 51544 (ephemeral), destination port 443, and sequence and acknowledgment numbers. Result: a segment.`,
            `**Layer 3:** IP adds a header with source 192.168.1.10, destination 203.0.113.50, a TTL (typically 64 or 128, depending on the operating system), and a [[protocol-field|protocol field]] of 6, meaning "TCP is inside". Result: a packet.`,
            `**Layer 2:** The laptop sees that 203.0.113.50 isn't on its local network, so it uses ARP to find the MAC address of its default gateway, 192.168.1.1. Ethernet adds a header with the router's MAC as the destination, the laptop's own MAC as the source, and an [[ethertype|EtherType]] of 0x0800 ("IPv4 is inside"), plus an FCS trailer. Result: a frame.`,
            `**Layer 1:** The NIC turns the frame into electrical signals (or radio waves, on Wi-Fi) and sends the bits.`,
          ] },
        ] },
        { type: 'note', text: `Look closely at the frame as it leaves your laptop. The destination MAC belongs to your router, but the destination IP belongs to the server. Each header also contains a pointer to the layer above it: the EtherType says IPv4 is inside, the IP protocol field says TCP is inside, and the destination port says which service should get the data. Those pointers are how the receiver knows what to do next.` },
        { type: 'p', text: `Only layer 2 adds a trailer as well as a header. Every other layer adds just a header.` },
      ],
    },
    {
      id: 'decap',
      heading: 'Decapsulation: across the network and back up the stack',
      blocks: [
        { type: 'p', text: `On the receiving side, the process runs in reverse. This is [[decapsulation|decapsulation]]. Each layer checks its own header, removes it, and uses one field in it to decide which protocol above gets the rest. Devices in the middle of the path only unwrap as far as they need to.` },
        { type: 'diagram', name: 'demux' },
        { type: 'example', title: 'The trip, hop by hop', blocks: [
          { type: 'steps', items: [
            `**Your switch (layer 2):** reads the destination MAC (the router's), finds it in its MAC address table, and forwards the frame out the port the router is on. It never looks inside the packet.`,
            `**Your router (layer 3):** checks the FCS, removes the frame, reads the destination IP 203.0.113.50, finds the next hop in its routing table, lowers the TTL by 1, and wraps the packet in a new frame for the next link. (A home router also applies [[nat|NAT]] at this point.)`,
            `**More routers:** the same thing happens at every hop: a new frame each time, while the packet inside keeps its destination IP.`,
            `**The server's NIC (layers 1–2):** receives the bits, checks the FCS, and sees its own MAC as the destination. EtherType 0x0800 means the contents go to IPv4.`,
            `**Server, layer 3:** the destination IP matches the server's own address. Protocol 6 means the contents go to TCP.`,
            `**Server, layer 4:** destination port 443 means the data goes to the web server software. TCP also puts the segments in order and acknowledges them.`,
            `**Server, layers 5–7:** TLS decrypts the request, and the web server reads the HTTP GET and builds its response. The response makes the same journey in the opposite direction.`,
          ] },
        ] },
        { type: 'p', text: `Notice that each device makes its decisions at the highest layer it understands: a switch on MAC addresses, a router on IP addresses, a firewall rule for TCP 443 on IP addresses plus ports, and a layer 7 firewall on the content itself.` },
      ],
    },
    {
      id: 'troubleshoot',
      heading: 'Troubleshooting with the model',
      blocks: [
        { type: 'p', text: `Each layer depends on the ones below it, so a failure low in the stack breaks everything above it. A bad cable (layer 1) makes a website (layer 7) unreachable just as surely as a crashed web server does. The OSI model gives you a systematic way to narrow the problem down.` },
        { type: 'list', items: [
          `**Bottom-up:** start at layer 1 and work up. It's thorough, and a good choice when you have no idea where the problem is or you suspect hardware.`,
          `**Top-down:** start at the application and work down. Good when one application fails but others work.`,
          `**Divide and conquer:** start in the middle, often with a [[ping|ping]] (layer 3), then move up or down depending on the result. Remember that a failed ping doesn't prove layer 3 is broken, because many firewalls and hosts block ICMP.`,
        ] },
        { type: 'table', title: 'Symptoms and the layers they point to', head: ['Symptom', 'Likely layer', 'What to check'], rows: [
          ['No link light, or "network cable unplugged"', '1', 'Cable, connector, port, power, transceiver'],
          ['CRC/FCS error counters rising on a port', '1–2', 'Damaged cable, EMI, duplex mismatch'],
          ['Link light is on, but the PC gets no DHCP address or lands on the wrong subnet', '2', 'Switch port VLAN assignment, trunk settings'],
          ['Can reach local devices but not other networks', '3', 'Default gateway, subnet mask, routes'],
          ['Can ping the server, but the app or web page won\'t load', '4–7', 'Firewall blocking the port, service not running'],
          ['Can reach a site by IP address but not by name', '7', 'DNS settings and DNS server'],
        ] },
        { type: 'example', title: 'Bottom-up in practice', blocks: [
          { type: 'p', text: `A user says, "I can't get into the sales app," although colleagues on another floor can.` },
          { type: 'steps', items: [
            `**Layer 1:** the link light is on and the switch port shows no errors.`,
            `**Layer 2:** the switch has the PC's MAC address on the correct port and VLAN.`,
            `**Layer 3:** the PC has a valid IP address and can ping its default gateway and the app server.`,
            `**Layer 4:** the app uses TCP 8443. A connection test from this PC to port 8443 fails, but it works from another floor. A firewall rule is blocking port 8443 for this PC's subnet.`,
            `Fixing the firewall rule restores access. The app itself was working the whole time.`,
          ] },
        ] },
      ],
    },
    {
      id: 'tcpip',
      heading: 'OSI compared with the TCP/IP model',
      blocks: [
        { type: 'p', text: `The [[tcpip|TCP/IP model]] was designed alongside the protocols the internet actually uses. OSI was developed as an international standard. Its own protocols never caught on, but its seven-layer vocabulary did. Here's how the two line up:` },
        { type: 'table', head: ['TCP/IP model (4 layers)', 'OSI layers it covers', 'Examples'], rows: [
          ['Application', '5 Session, 6 Presentation, 7 Application', 'HTTP, DNS, DHCP, SSH, TLS'],
          ['Transport', '4 Transport', 'TCP, UDP'],
          ['Internet', '3 Network', 'IPv4, IPv6, ICMP'],
          ['Network access (link)', '1 Physical, 2 Data link', 'Ethernet, Wi-Fi'],
        ] },
        { type: 'p', text: `Some references split network access into separate physical and data link layers, giving a five-layer model. Either way, the work is the same; only the grouping differs.` },
        { type: 'note', text: `Exam questions and real-world conversations mix both models. "The TCP/IP application layer" means OSI layers 5–7. When a question says "layer 3" or "layer 7", assume it means the OSI numbering.` },
      ],
    },
  ],
  objectives: [
    { bullet: 'Layer 1 – Physical', pages: ['l1', 'troubleshoot'] },
    { bullet: 'Layer 2 – Data link', pages: ['l2', 'l2-more', 'switch', 'arp'] },
    { bullet: 'Layer 3 – Network', pages: ['l3', 'arp'] },
    { bullet: 'Layer 4 – Transport', pages: ['l4', 'tcp'] },
    { bullet: 'Layer 5 – Session', pages: ['upper'] },
    { bullet: 'Layer 6 – Presentation', pages: ['upper'] },
    { bullet: 'Layer 7 – Application', pages: ['upper'] },
  ],
  supporting: [
    { topic: 'Encapsulation and decapsulation', pages: ['encap', 'decap'] },
    { topic: 'Troubleshooting with the OSI model', pages: ['troubleshoot'] },
    { topic: 'OSI compared with the TCP/IP model', pages: ['tcpip'] },
  ],
  cheatSheet: { head: ['Layer', 'PDU', 'Addresses / key info', 'Devices', 'Protocols and examples'], rows: [
    ['7 Application', 'Data', '—', 'WAF, proxy, layer 7 load balancer, NGFW', 'HTTP/HTTPS, DNS, DHCP, SMTP, FTP, SSH, SNMP'],
    ['6 Presentation', 'Data', '—', '—', 'Encoding (ASCII, UTF-8), JPEG, compression, encryption'],
    ['5 Session', 'Data', '—', '—', 'RPC, NetBIOS session, checkpoints'],
    ['4 Transport', 'Segment (TCP) / datagram (UDP)', 'Port numbers', 'Firewall port rules', 'TCP (reliable), UDP (best effort)'],
    ['3 Network', 'Packet', 'IP addresses, TTL', 'Router, layer 3 switch', 'IPv4, IPv6, ICMP, IPsec, OSPF'],
    ['2 Data link', 'Frame', 'MAC addresses, FCS', 'Switch, bridge, access point, NIC', 'Ethernet (802.3), Wi-Fi (802.11), 802.1Q, ARP'],
    ['1 Physical', 'Bits', '—', 'Hub, repeater, media converter, modem, cables', 'Copper, fiber, radio, connectors'],
  ] },
  tips: [
    'Learn each layer\'s PDU: bits (1), frames (2), packets (3), segments or datagrams (4), data (5–7).',
    'Tie addresses to layers: MAC = layer 2, IP = layer 3, port number = layer 4.',
    'When a question describes a device, ask what it makes decisions on: signals only (layer 1), MAC addresses (layer 2), IP addresses (layer 3), or content (layer 7).',
    'In any walkthrough, remember that the frame is addressed to the next hop and the packet to the final destination.',
  ],
  traps: [
    'A hub is layer 1 and a switch is layer 2, even though they look alike. The switch reads MAC addresses and forwards to one port; the hub repeats out every other port.',
    'The FCS lets layer 2 detect a corrupt frame, but Ethernet does not fix or resend it. On Ethernet, recovery is left to TCP (layer 4) or the application.',
    'A "layer 3 switch" is a switch that can also route between VLANs. That does not make every switch a layer 3 device.',
    'The application layer is the protocol (HTTP, DNS), not the program (the browser).',
    'ARP never crosses a router. A host sending to a remote network ARPs for its default gateway, not for the remote server.',
    'Collision vs broadcast domains: each switch port is its own collision domain, and a hub is one shared collision domain. A router (or a VLAN boundary) separates broadcast domains; a switch does not.',
  ],
  keyTerms: ['osi', 'pdu', 'encapsulation', 'decapsulation', 'frame', 'packet', 'segment', 'mac', 'fcs', 'arp', 'switch', 'router', 'collision-domain', 'broadcast-domain', 'port', 'handshake', 'tcp', 'udp'],
}

export default ch_1_1
