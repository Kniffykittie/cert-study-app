// Practice for chapter 1.1. Original questions written to this chapter's content.
// `page` is the section id that teaches the idea (used for "Review: page N" links).
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs (defs[i] matches terms[i]), why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    "q": "At which OSI layer does a router mainly make its forwarding decisions?",
    "options": {
      "A": "Layer 1 — Physical",
      "B": "Layer 2 — Data link",
      "C": "Layer 3 — Network",
      "D": "Layer 4 — Transport"
    },
    "answer": "C",
    "explain": {
      "A": "Layer 1 only moves signals. Devices that work only here, like hubs, never read addresses.",
      "B": "Layer 2 decisions use MAC addresses. That is what a switch does.",
      "C": "Correct. A router reads the destination IP address, a layer 3 address, to choose the next hop.",
      "D": "Layer 4 uses port numbers to reach the right application. Routers forward on IP addresses."
    },
    "page": "l3"
  },
  {
    "q": "A switch decides which port to send a frame out of by reading which address?",
    "options": {
      "A": "The destination IP address",
      "B": "The destination MAC address",
      "C": "The destination port number",
      "D": "The DNS name of the destination"
    },
    "answer": "B",
    "explain": {
      "A": "IP addresses are layer 3. A regular switch works at layer 2 and does not need them to forward frames.",
      "B": "Correct. A switch looks up the destination MAC address in its MAC address table.",
      "C": "Port numbers (layer 4) identify applications, not switch ports.",
      "D": "DNS names are translated to IP addresses by DNS. Switches never see names."
    },
    "page": "switch"
  },
  {
    "q": "Which protocol opens every connection with a three-way handshake?",
    "options": {
      "A": "UDP",
      "B": "ICMP",
      "C": "ARP",
      "D": "TCP"
    },
    "answer": "D",
    "explain": {
      "A": "UDP is connectionless. It just sends, with no handshake.",
      "B": "ICMP is a layer 3 messaging protocol (used by ping). It has no connections and no handshake.",
      "C": "ARP maps IP addresses to MAC addresses on the local network. It has no handshake.",
      "D": "Correct. TCP sends SYN, SYN-ACK, ACK before any data."
    },
    "page": "tcp"
  },
  {
    "q": "What is a unit of data called at layer 2?",
    "options": {
      "A": "A frame",
      "B": "A packet",
      "C": "A segment",
      "D": "A bit"
    },
    "answer": "A",
    "explain": {
      "A": "Correct. Layer 2 wraps data in frames, with MAC addresses in the header and an FCS in the trailer.",
      "B": "A packet is the layer 3 unit.",
      "C": "A segment is the TCP unit at layer 4.",
      "D": "Bits are what layer 1 sends as signals."
    },
    "page": "glance"
  },
  {
    "q": "A laptop sends data to a server on a different network. Whose MAC address goes in the destination field of the frame the laptop sends?",
    "options": {
      "A": "The default gateway's MAC address",
      "B": "The broadcast address FF-FF-FF-FF-FF-FF",
      "C": "The server's MAC address",
      "D": "The DNS server's MAC address"
    },
    "answer": "A",
    "explain": {
      "A": "Correct. The frame goes to the next hop, the router, while the packet inside is still addressed to the server's IP.",
      "B": "Broadcasts are for discovery, such as ARP requests, not for normal data.",
      "C": "The laptop can't reach the server's MAC address, because it's on another network. Frames only travel one hop.",
      "D": "DNS only resolves names. It isn't in the path for this traffic."
    },
    "page": "arp"
  }
]

export const CHECKS = {
  "why": [
    {
      "q": "A senior tech tells you, \"Sounds like a layer 1 problem.\" What should you look at first?",
      "options": {
        "A": "The DNS server settings on the PC",
        "B": "The firewall rules on the router",
        "C": "The routing table on the router",
        "D": "The cable and the link light"
      },
      "answer": "D",
      "explain": {
        "A": "DNS is an application-layer (7) service.",
        "B": "Firewall rules usually match IP addresses and ports (layers 3–4).",
        "C": "Routing is a layer 3 job.",
        "D": "Correct. Layer 1 is the physical layer: cables, connectors, signals, and power."
      },
      "page": "why"
    }
  ],
  "glance": [
    {
      "q": "Which PDU name belongs to layer 3?",
      "options": {
        "A": "Frame",
        "B": "Packet",
        "C": "Segment",
        "D": "Bits"
      },
      "answer": "B",
      "explain": {
        "A": "Frames are layer 2.",
        "B": "Correct. Layer 3 (network) carries packets with IP addresses.",
        "C": "Segments are layer 4 (TCP).",
        "D": "Bits are layer 1."
      },
      "page": "glance"
    }
  ],
  "l1": [
    {
      "q": "Which medium is not affected by electromagnetic interference (EMI)?",
      "options": {
        "A": "Cat 5e twisted pair",
        "B": "Shielded twisted pair (STP)",
        "C": "Fiber optic cable",
        "D": "Wi-Fi radio"
      },
      "answer": "C",
      "explain": {
        "A": "Twisted pair carries electrical signals, so EMI can corrupt them. The twisting reduces it but does not remove it.",
        "B": "Shielding reduces EMI, but the signal is still electricity on copper, so it can still be affected.",
        "C": "Correct. Fiber carries light, so electrical noise doesn't affect it.",
        "D": "Radio is affected by interference from other devices and from the environment."
      },
      "page": "l1"
    },
    {
      "q": "A hub receives a signal on port 2. What does it do with it?",
      "options": {
        "A": "Sends it only out the port where the destination device is",
        "B": "Repeats it out every port except port 2",
        "C": "Drops it unless it has a valid IP address",
        "D": "Sends it back out port 2"
      },
      "answer": "B",
      "explain": {
        "A": "Sending only to the destination port is what a switch does, using MAC addresses. A hub reads no addresses.",
        "B": "Correct. A hub is a layer 1 repeater, so every other device hears everything.",
        "C": "Hubs never look at IP addresses.",
        "D": "A hub never sends a signal back out the port it arrived on."
      },
      "page": "l1"
    }
  ],
  "l2": [
    {
      "q": "Which part of an Ethernet frame tells the receiver which protocol (for example IPv4) is carried inside?",
      "options": {
        "A": "The source MAC address",
        "B": "The EtherType field",
        "C": "The FCS",
        "D": "The destination MAC address"
      },
      "answer": "B",
      "explain": {
        "A": "The source MAC address says who sent the frame, not what is inside it.",
        "B": "Correct. EtherType values such as 0x0800 (IPv4) or 0x0806 (ARP) name the protocol inside.",
        "C": "The FCS is the error check in the trailer.",
        "D": "The destination MAC address says who the frame is for on this link."
      },
      "page": "l2"
    }
  ],
  "mac": [
    {
      "q": "What do the first 24 bits of a MAC address identify?",
      "options": {
        "A": "The manufacturer of the network interface (the OUI)",
        "B": "The network the device is on",
        "C": "The switch port the device is currently plugged into",
        "D": "The VLAN the device belongs to"
      },
      "answer": "A",
      "explain": {
        "A": "Correct. The first half is the organizationally unique identifier, assigned to the manufacturer.",
        "B": "Identifying the network is the job of the IP address (layer 3), not the MAC address.",
        "C": "MAC addresses belong to the interface, wherever it's plugged in. The switch learns the port separately.",
        "D": "VLAN membership is set on the switch port, or carried in an 802.1Q tag, not in the MAC address."
      },
      "page": "mac"
    },
    {
      "q": "You carry your laptop from home to a coffee shop and join its Wi-Fi. Which address normally changes?",
      "options": {
        "A": "The burned-in MAC address of the Wi-Fi adapter",
        "B": "The OUI",
        "C": "The laptop's IP address",
        "D": "None of them"
      },
      "answer": "C",
      "explain": {
        "A": "The burned-in MAC address stays with the adapter wherever it goes (privacy features may present a random one, but the burned-in address never changes).",
        "B": "The OUI is part of the MAC address and identifies the manufacturer. It doesn't depend on location.",
        "C": "Correct. The IP address belongs to the network, so the coffee shop's network gives the laptop a new one.",
        "D": "The IP address changes, because it identifies which network the device is on."
      },
      "page": "mac"
    }
  ],
  "l2-more": [
    {
      "q": "An Ethernet frame arrives and its FCS doesn't match the receiver's calculation. What does the receiving NIC do?",
      "options": {
        "A": "Silently discards the frame",
        "B": "Repairs the damaged bits using the FCS",
        "C": "Asks the sender to resend the frame",
        "D": "Passes it up to layer 3 with a warning"
      },
      "answer": "A",
      "explain": {
        "A": "Correct. A damaged frame is dropped, and higher layers deal with the loss.",
        "B": "A CRC can detect errors but can't repair them.",
        "C": "Ethernet never asks for a resend. Recovery is left to TCP or the application.",
        "D": "Damaged frames are never passed up."
      },
      "page": "l2-more"
    },
    {
      "q": "Which media access method do Wi-Fi clients use?",
      "options": {
        "A": "CSMA/CD",
        "B": "CSMA/CA",
        "C": "Token passing",
        "D": "Full duplex with no access control"
      },
      "answer": "B",
      "explain": {
        "A": "CSMA/CD (collision detection) belongs to legacy half-duplex Ethernet. Radios can't detect collisions while transmitting.",
        "B": "Correct. Wi-Fi uses collision avoidance: wait for a quiet channel, and use acknowledgments.",
        "C": "Token passing was used by older ring networks, not Wi-Fi.",
        "D": "Wi-Fi is a shared medium, so it needs an access method."
      },
      "page": "l2-more"
    }
  ],
  "switch": [
    {
      "q": "A switch receives a frame for a MAC address that isn't in its MAC address table yet. What does it do?",
      "options": {
        "A": "Drops it and waits for a retry",
        "B": "Sends it to the default gateway",
        "C": "Sends it back out its incoming port",
        "D": "Floods it out every other port"
      },
      "answer": "D",
      "explain": {
        "A": "Dropping it would make every first frame fail. Switches flood unknown destinations instead.",
        "B": "Switches forward by MAC address. They have no concept of a default gateway for frames.",
        "C": "A switch never sends a frame back out its incoming port.",
        "D": "Correct. This is flooding. When the destination replies, the switch learns its port."
      },
      "page": "switch"
    },
    {
      "q": "A 12-port switch has a PC plugged into every port. How many collision domains is that?",
      "options": {
        "A": "1",
        "B": "12",
        "C": "13",
        "D": "24"
      },
      "answer": "B",
      "explain": {
        "A": "One collision domain would describe a hub, not a switch.",
        "B": "Correct. Each switch port, and its link, is its own collision domain.",
        "C": "The switch itself isn't an extra collision domain. Count the links: there are 12.",
        "D": "Count each link once, not both of its ends."
      },
      "page": "switch"
    }
  ],
  "arp": [
    {
      "q": "Laptop 192.168.1.10/24 needs to send a packet to 10.5.5.5. Which MAC address does it use ARP to find?",
      "options": {
        "A": "Its default gateway's MAC address",
        "B": "The MAC address of 10.5.5.5",
        "C": "The DNS server's MAC address",
        "D": "FF-FF-FF-FF-FF-FF, the broadcast address"
      },
      "answer": "A",
      "explain": {
        "A": "Correct. The destination is remote, so the frame goes to the router, the next hop. (IPv6 does the same job with Neighbor Discovery.)",
        "B": "10.5.5.5 is on a different network, and ARP broadcasts don't cross routers.",
        "C": "DNS isn't involved in delivering this packet.",
        "D": "The ARP request is sent TO the broadcast address. The address it is trying to learn is the gateway's."
      },
      "page": "arp"
    }
  ],
  "l3": [
    {
      "q": "A packet crosses three routers inside a company network, with no NAT. What changes on every link?",
      "options": {
        "A": "The source and destination IP addresses",
        "B": "The destination port number in the TCP header",
        "C": "The source and destination MAC addresses",
        "D": "Nothing changes"
      },
      "answer": "C",
      "explain": {
        "A": "Without NAT, the IP addresses stay the same from end to end.",
        "B": "Routers don't rewrite port numbers. Only NAT/PAT devices do.",
        "C": "Correct. Each router builds a new frame for the next link. (The TTL also drops by 1 at each router.)",
        "D": "The frame is rebuilt at every hop."
      },
      "page": "l3"
    },
    {
      "q": "A router lowers a packet's TTL from 1 to 0. What does the router do?",
      "options": {
        "A": "Forwards it one final time, then stops counting",
        "B": "Drops it and sends ICMP time exceeded to the sender",
        "C": "Resets the TTL to 64 and forwards it",
        "D": "Sends the packet back to the router it came from"
      },
      "answer": "B",
      "explain": {
        "A": "At 0 the packet is never forwarded. That rule keeps a packet from circling forever if there's a routing loop.",
        "B": "Correct. This is also how traceroute discovers each router on a path.",
        "C": "Routers never raise the TTL.",
        "D": "There is no \"return to sender\" for packets. The sender gets an ICMP message instead."
      },
      "page": "l3"
    }
  ],
  "l4": [
    {
      "q": "Your browser connects from 192.168.1.10:51544 to 203.0.113.50:443. Which number is the ephemeral port?",
      "options": {
        "A": "51544",
        "B": "443",
        "C": "Both of them; each side picks a temporary port",
        "D": "Neither; ephemeral ports are only used by UDP"
      },
      "answer": "A",
      "explain": {
        "A": "Correct. The client picks a temporary high port for its side of the connection.",
        "B": "443 is the well-known HTTPS port the server listens on.",
        "C": "Only the client picks a temporary port. The server listens on a fixed, well-known port.",
        "D": "TCP and UDP clients both use ephemeral ports."
      },
      "page": "l4"
    },
    {
      "q": "Which traffic is the best fit for UDP?",
      "options": {
        "A": "Downloading a software update",
        "B": "Sending an email",
        "C": "An SSH session to a switch",
        "D": "A live voice call"
      },
      "answer": "D",
      "explain": {
        "A": "A download must arrive complete and correct, so TCP's reliability matters.",
        "B": "Email needs every byte delivered. SMTP runs over TCP.",
        "C": "SSH runs over TCP 22. Lost keystrokes would be unacceptable.",
        "D": "Correct. Late audio is useless, so it's better to skip a lost piece than to wait for it to be resent."
      },
      "page": "l4"
    }
  ],
  "tcp": [
    {
      "type": "ordering",
      "q": "Put these steps of a TCP conversation in order, from first to last.",
      "items": [
        "Client sends SYN",
        "Server replies with SYN-ACK",
        "Client sends ACK",
        "Data is exchanged and acknowledged",
        "Each side sends FIN and the other acknowledges it"
      ],
      "why": "TCP opens with SYN, SYN-ACK, ACK, then exchanges acknowledged data, and finally closes with FIN and ACK from each side.",
      "page": "tcp"
    },
    {
      "q": "Which TCP feature lets a busy receiver slow the sender down?",
      "options": {
        "A": "The FCS",
        "B": "Windowing",
        "C": "The TTL",
        "D": "The three-way handshake"
      },
      "answer": "B",
      "explain": {
        "A": "The FCS is a layer 2 error check, not flow control.",
        "B": "Correct. The receiver advertises how much data it can accept.",
        "C": "TTL is a layer 3 hop counter.",
        "D": "The handshake only opens the connection."
      },
      "page": "tcp"
    }
  ],
  "upper": [
    {
      "q": "Which of these belongs at the application layer (layer 7)?",
      "options": {
        "A": "DNS",
        "B": "TCP",
        "C": "A web browser",
        "D": "Ethernet"
      },
      "answer": "A",
      "explain": {
        "A": "Correct. DNS is a layer 7 service that applications use.",
        "B": "TCP is a layer 4 transport protocol.",
        "C": "The browser is a program. The protocol it speaks (HTTP) is what lives at layer 7.",
        "D": "Ethernet is layers 1–2."
      },
      "page": "upper"
    }
  ],
  "encap": [
    {
      "type": "ordering",
      "q": "Put the units of data in the order they are created as data moves DOWN the stack on the sender.",
      "items": [
        "Data",
        "Segment",
        "Packet",
        "Frame",
        "Bits"
      ],
      "why": "Application data gets a TCP header (segment), then an IP header (packet), then an Ethernet header and trailer (frame), and is finally sent as bits.",
      "page": "encap"
    }
  ],
  "decap": [
    {
      "q": "On the receiving server, which field tells the IP layer to hand the contents to TCP?",
      "options": {
        "A": "The EtherType field",
        "B": "The destination port",
        "C": "The IP protocol field",
        "D": "The time-to-live (TTL) field"
      },
      "answer": "C",
      "explain": {
        "A": "EtherType tells layer 2 to hand the frame's contents to IPv4. That happens one step earlier.",
        "B": "The destination port is read by TCP itself, one step later.",
        "C": "Correct. Protocol 6 means TCP is inside the packet.",
        "D": "TTL is the hop counter, not a pointer to the next protocol."
      },
      "page": "decap"
    }
  ],
  "troubleshoot": [
    {
      "q": "A user can open a website by typing its IP address, but not by typing its name. Which layer and service should you suspect?",
      "options": {
        "A": "Layer 1, the cable",
        "B": "Layer 2, the switch port VLAN",
        "C": "Layer 3, the default gateway",
        "D": "Layer 7, DNS"
      },
      "answer": "D",
      "explain": {
        "A": "If the cable were bad, the IP address wouldn't work either.",
        "B": "If the VLAN were wrong, the IP address wouldn't work either.",
        "C": "Reaching the site by IP address proves routing and the gateway work.",
        "D": "Correct. Only name-to-address translation is failing."
      },
      "page": "troubleshoot"
    }
  ],
  "tcpip": [
    {
      "q": "The TCP/IP model's Internet layer lines up with which OSI layer?",
      "options": {
        "A": "Layer 2 — Data link",
        "B": "Layer 3 — Network",
        "C": "Layer 4 — Transport",
        "D": "Layers 5–7"
      },
      "answer": "B",
      "explain": {
        "A": "Data link falls under TCP/IP's network access (link) layer.",
        "B": "Correct. The Internet layer is where IP lives, which is OSI layer 3.",
        "C": "Layer 4 is TCP/IP's transport layer.",
        "D": "OSI layers 5–7 are TCP/IP's application layer."
      },
      "page": "tcpip"
    }
  ]
}

export const QUIZ = [
  {
    "q": "A laptop plugged into a small desk switch, which connects to port 3 of the main switch, is moved to a wall jack on port 7 of the same main switch. For a short time, the main switch keeps sending frames for that laptop out port 3. Why, and what fixes it?",
    "options": {
      "A": "Its MAC address table still maps the laptop to port 3 until a new frame from port 7, or aging, updates it",
      "B": "The laptop's IP address is bound to port 3, so it must be re-entered before port 7 will work",
      "C": "The switch must be rebooted before it will forward anything out a newly used port",
      "D": "The router's ARP cache still points at port 3, and it decides which switch port frames go to until it expires"
    },
    "answer": "A",
    "explain": {
      "A": "Correct. Switches learn from source MAC addresses, so the first frame from port 7 updates the table.",
      "B": "IP addresses aren't tied to switch ports. The switch works only with MAC addresses.",
      "C": "No reboot is needed. Learning is automatic.",
      "D": "An ARP cache maps IP addresses to MAC addresses. It doesn't choose switch ports."
    },
    "page": "switch"
  },
  {
    "q": "You capture traffic on the link between Router 1 and Router 2. A laptop (192.168.1.10) is sending a packet to a file server (172.16.5.50) two routers away. There is no NAT. What is the source MAC address of the frame carrying that packet on this link?",
    "options": {
      "A": "Router 1's outgoing interface MAC address",
      "B": "The laptop's MAC address, unchanged since the first link",
      "C": "The file server's MAC address",
      "D": "FF-FF-FF-FF-FF-FF"
    },
    "answer": "A",
    "explain": {
      "A": "Correct. On every link, the frame comes from the device that just forwarded it.",
      "B": "The laptop's MAC address only appears on the first link. Router 1 built a new frame.",
      "C": "The server is the final destination, and its MAC only appears on the last link.",
      "D": "That is the broadcast address, used for discovery, not normal unicast traffic."
    },
    "page": "l3"
  },
  {
    "q": "Which device makes its decisions at the highest OSI layer?",
    "options": {
      "A": "An Ethernet hub",
      "B": "A 48-port access switch",
      "C": "A core router running OSPF",
      "D": "A web application firewall"
    },
    "answer": "D",
    "explain": {
      "A": "A hub works at layer 1.",
      "B": "A switch works at layer 2.",
      "C": "A router, even one running a routing protocol like OSPF, forwards on IP addresses at layer 3.",
      "D": "Correct. A WAF inspects HTTP content at layer 7."
    },
    "page": "upper"
  },
  {
    "q": "A switch port shows its CRC/FCS error counter climbing steadily. What is the most likely cause?",
    "options": {
      "A": "A wrong default gateway setting on the PC",
      "B": "A failing DNS server",
      "C": "A damaged cable or electrical interference",
      "D": "The PC was placed in the wrong VLAN on the switch"
    },
    "answer": "C",
    "explain": {
      "A": "A wrong gateway stops traffic to other networks, but it doesn't corrupt frames.",
      "B": "DNS failures don't damage frames on the wire.",
      "C": "Correct. Damaged bits fail the FCS check, which points to layer 1 (cable, EMI) or a duplex mismatch.",
      "D": "A wrong VLAN causes reachability problems, not corrupted frames."
    },
    "page": "troubleshoot"
  },
  {
    "q": "Why do live voice calls usually use UDP instead of TCP?",
    "options": {
      "A": "UDP encrypts the audio stream so calls stay private",
      "B": "Resent audio would arrive too late, and UDP's overhead is lower",
      "C": "UDP guarantees that every audio packet is delivered and in the right order",
      "D": "TCP has no way to carry audio data at all"
    },
    "answer": "B",
    "explain": {
      "A": "UDP has no encryption of its own.",
      "B": "Correct. For real-time audio, skipping a lost piece beats waiting for a resend.",
      "C": "UDP is best effort. It guarantees nothing.",
      "D": "TCP can carry any data. Retransmission delays just make it a poor fit for live audio."
    },
    "page": "l4"
  },
  {
    "type": "multi",
    "q": "A router with no NAT or filtering configured forwards a packet. Which TWO headers does it read or rebuild? (Choose two.)",
    "options": {
      "A": "The TCP header",
      "B": "The IP header",
      "C": "The Ethernet frame header",
      "D": "The HTTP header"
    },
    "answers": [
      "B",
      "C"
    ],
    "explain": {
      "A": "Plain forwarding uses only the IP address. The TCP header matters only when a feature such as NAT/PAT or port filtering is turned on.",
      "B": "Correct. It reads the destination IP and lowers the TTL.",
      "C": "Correct. It removes the incoming frame and builds a new one for the next link.",
      "D": "HTTP is application data deep inside the packet. Routers don't read it."
    },
    "page": "decap"
  },
  {
    "q": "What is the destination MAC address of an ARP request?",
    "options": {
      "A": "The default gateway's MAC address",
      "B": "00-00-00-00-00-00",
      "C": "FF-FF-FF-FF-FF-FF",
      "D": "The MAC address being looked up"
    },
    "answer": "C",
    "explain": {
      "A": "The sender may not know the gateway's MAC address yet. That is often exactly what it is asking for.",
      "B": "All zeros is used inside the ARP message for the unknown MAC address, but the frame itself goes to the broadcast address.",
      "C": "Correct. The request is broadcast, because the sender doesn't know who owns the IP address yet.",
      "D": "If the sender already knew that MAC address, it wouldn't need ARP."
    },
    "page": "arp"
  },
  {
    "q": "Switch 1 has 4 PCs plus a link to a router. Switch 2 has 4 PCs. The switches are connected to each other. How many collision domains are there?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "10",
      "D": "20"
    },
    "answer": "C",
    "explain": {
      "A": "One would only be true if everything were on a single hub.",
      "B": "Two counts the switches, but collision domains are counted per link.",
      "C": "Correct. 4 + 4 PC links, plus the switch-to-switch link, plus the switch-to-router link = 10.",
      "D": "This counts both ends of every link. Each link is one collision domain."
    },
    "page": "switch"
  },
  {
    "q": "What uniquely identifies one TCP conversation?",
    "options": {
      "A": "The destination port the server listens on, which is 443 for every HTTPS session",
      "B": "Both sockets (the IP address and port on each end) plus the protocol",
      "C": "The destination MAC address in the frame header",
      "D": "The TTL value the operating system set when sending"
    },
    "answer": "B",
    "explain": {
      "A": "Many conversations share the same destination port, such as 443.",
      "B": "Correct. That is how two browser tabs to the same server are kept apart.",
      "C": "MAC addresses change at every hop and don't identify the application conversation.",
      "D": "TTL is a hop counter."
    },
    "page": "l4"
  },
  {
    "q": "You use a bottom-up troubleshooting approach on a PC that can't reach anything. What do you check first?",
    "options": {
      "A": "Whether the web server is running",
      "B": "The DNS settings",
      "C": "The default gateway",
      "D": "The cable and link light"
    },
    "answer": "D",
    "explain": {
      "A": "That is a layer 7 check, which is where top-down starts, not bottom-up.",
      "B": "DNS is layer 7.",
      "C": "The gateway is layer 3, which comes after layers 1 and 2.",
      "D": "Correct. Bottom-up starts at layer 1."
    },
    "page": "troubleshoot"
  },
  {
    "type": "ordering",
    "q": "A frame arrives at a web server. Put the server's decisions in the order they happen.",
    "items": [
      "Check the FCS and see its own MAC address as the destination",
      "EtherType 0x0800: hand the contents to IPv4",
      "Destination IP matches its own address, so it keeps the packet",
      "Protocol 6: hand the contents to TCP",
      "Destination port 443: hand the data to the web server software"
    ],
    "why": "Decapsulation runs bottom-up. Each header is checked and then points to the next protocol: EtherType → IPv4, protocol field → TCP, port → the application.",
    "page": "decap"
  },
  {
    "q": "In TCP/IP terms, the \"application layer\" covers which OSI layers?",
    "options": {
      "A": "Layer 7 only",
      "B": "Layers 4–7",
      "C": "Layers 5–7",
      "D": "Layers 6–7"
    },
    "answer": "C",
    "explain": {
      "A": "TCP/IP folds session and presentation into its application layer too.",
      "B": "Layer 4 is TCP/IP's separate transport layer.",
      "C": "Correct. Session, presentation, and application all fall into TCP/IP's application layer.",
      "D": "Session (layer 5) is included as well."
    },
    "page": "tcpip"
  },
  {
    "q": "You need to connect two buildings 180 meters apart. The cable path runs past heavy electrical equipment. Which medium is the best choice?",
    "options": {
      "A": "Cat 6 twisted pair",
      "B": "Wi-Fi",
      "C": "Cat 5e twisted pair with a hub halfway",
      "D": "Fiber optic cable"
    },
    "answer": "D",
    "explain": {
      "A": "Twisted pair is limited to 100 meters per run and is affected by EMI.",
      "B": "Wi-Fi is shared, affected by interference, and a poor choice for a building-to-building backbone.",
      "C": "A hub halfway adds a single point of failure and doesn't solve the EMI problem.",
      "D": "Correct. Fiber covers the distance easily and isn't affected by EMI."
    },
    "page": "l1"
  },
  {
    "q": "Which of these is a layer 3 function?",
    "options": {
      "A": "Learning MAC addresses from the source of incoming frames",
      "B": "Choosing a path between networks using a routing table",
      "C": "Turning bits into voltage",
      "D": "Compressing a web page"
    },
    "answer": "B",
    "explain": {
      "A": "MAC learning is layer 2 (switches).",
      "B": "Correct. Routing between networks is the network layer's job.",
      "C": "Signalling is layer 1.",
      "D": "Compression is layer 6."
    },
    "page": "l3"
  },
  {
    "type": "matching",
    "q": "Match each protocol or format to its OSI layer.",
    "terms": [
      "Ethernet (802.3) frames",
      "ICMP",
      "UDP",
      "RPC",
      "JPEG",
      "DHCP"
    ],
    "defs": [
      "Layer 2 — Data link",
      "Layer 3 — Network",
      "Layer 4 — Transport",
      "Layer 5 — Session",
      "Layer 6 — Presentation",
      "Layer 7 — Application"
    ],
    "why": "Ethernet frames are layer 2, ICMP is layer 3, UDP is layer 4, RPC is a session-layer example, JPEG is a presentation format, and DHCP is an application-layer service.",
    "page": "glance"
  },
  {
    "q": "Switch 1 and Switch 2 are connected to each other, and Switch 1 connects to one router interface. No VLANs are configured. How many broadcast domains are on the LAN side?",
    "options": {
      "A": "1",
      "B": "2, one per switch",
      "C": "One per switch port",
      "D": "0, because switches block broadcasts"
    },
    "answer": "A",
    "explain": {
      "A": "Correct. Switches forward broadcasts, so everything behind that one router interface shares one broadcast domain.",
      "B": "Switches don't split broadcast domains. Only routers or VLANs do.",
      "C": "That is how you count collision domains, not broadcast domains.",
      "D": "Switches flood broadcasts out every port in the VLAN."
    },
    "page": "switch"
  },
  {
    "q": "Which OSI layer is traditionally responsible for encryption, compression, and character encoding?",
    "options": {
      "A": "Layer 5 — Session",
      "B": "Layer 6 — Presentation",
      "C": "Layer 3 — Network",
      "D": "Layer 7 — Application"
    },
    "answer": "B",
    "explain": {
      "A": "Session sets up and manages conversations. It doesn't change the form of the data.",
      "B": "Correct. Presentation handles the form of the data: encoding, compression, and encryption.",
      "C": "IPsec encrypts at layer 3, but that is an exception. The generic answer is layer 6.",
      "D": "Application is the protocol (HTTP, DNS), not the data format."
    },
    "page": "upper"
  },
  {
    "q": "You start troubleshooting by pinging the server (divide and conquer), and the ping fails. What can you conclude?",
    "options": {
      "A": "Layer 3 is definitely broken on the path",
      "B": "The server's network cable is bad",
      "C": "DNS has failed",
      "D": "Nothing certain; ICMP may simply be blocked"
    },
    "answer": "D",
    "explain": {
      "A": "Many firewalls and hosts block ICMP, so a failed ping doesn't prove layer 3 is down.",
      "B": "A failed ping alone doesn't point to layer 1. Check the link light before blaming the cable.",
      "C": "Pinging an IP address doesn't use DNS at all.",
      "D": "Correct. A failed ping is a clue, not proof. Confirm with other tests, such as connecting to the service's port."
    },
    "page": "troubleshoot"
  },
  {
    "q": "A PC at 192.168.1.10 with subnet mask 255.255.255.0 sends a packet to 192.168.1.200 and has no ARP entry for it yet. Whose MAC address does it look for?",
    "options": {
      "A": "The default gateway router's own MAC address",
      "B": "192.168.1.200's own MAC address",
      "C": "The DHCP server's MAC address",
      "D": "The DNS server's MAC address"
    },
    "answer": "B",
    "explain": {
      "A": "The gateway is only used for destinations on other networks. With a /24 mask, 192.168.1.200 is local.",
      "B": "Correct. Comparing the address and mask shows the same network, so it resolves the destination's MAC address itself.",
      "C": "The DHCP server hands out addresses; it plays no part in delivering this packet.",
      "D": "DNS turns names into IP addresses, and the destination is already an address. The frame needs the destination's own MAC."
    },
    "page": "arp"
  },
  {
    "q": "During encapsulation, which layer adds a trailer as well as a header?",
    "options": {
      "A": "Layer 4 — Transport",
      "B": "Layer 3 — Network",
      "C": "Layer 2 — Data link",
      "D": "Layer 7 — Application"
    },
    "answer": "C",
    "explain": {
      "A": "TCP and UDP add only a header.",
      "B": "IP adds only a header.",
      "C": "Correct. The data link layer adds the FCS as a trailer at the end of the frame.",
      "D": "The application creates the data. It doesn't add a trailer."
    },
    "page": "encap"
  },
  {
    "q": "A frame's destination MAC address is 01-00-5E-00-00-05. What kind of traffic is it?",
    "options": {
      "A": "Broadcast",
      "B": "Unicast to one device",
      "C": "Multicast",
      "D": "Invalid; MAC addresses can't start with 01"
    },
    "answer": "C",
    "explain": {
      "A": "Broadcast is only FF-FF-FF-FF-FF-FF.",
      "B": "Unicast MAC addresses have an even first byte; 01 is odd.",
      "C": "Correct. An odd first byte marks a multicast address, and 01-00-5E-… is the IPv4 multicast range.",
      "D": "Addresses starting with 01 are valid. They are reserved for multicast."
    },
    "page": "mac"
  }
]
