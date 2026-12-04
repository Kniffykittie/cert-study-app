// Practice for chapter 1.8 (Modern Network Environments). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'What does a network device\'s control plane do?',
    options: { A: 'Forwards every packet out of the correct port', B: 'Decides where traffic goes and builds the tables', C: 'Lets administrators log in to configure the device', D: 'Encrypts traffic before it leaves the device' },
    answer: 'B',
    explain: {
      A: 'Forwarding each packet is the data plane\'s job.',
      B: 'Correct. Routing protocols, spanning tree, and ARP run in the control plane and fill the forwarding tables.',
      C: 'Logging in to configure and monitor is the management plane.',
      D: 'Encryption isn\'t what defines the control plane.',
    },
    page: 'why-modern',
  },
  {
    q: 'A company wants branches to use broadband and 5G instead of private circuits, with voice calls moved automatically to the better link. Which technology fits?',
    options: { A: 'VXLAN', B: 'NAT64', C: 'SD-WAN', D: 'Dual stack' },
    answer: 'C',
    explain: {
      A: 'VXLAN stretches layer 2 segments over routed networks.',
      B: 'NAT64 translates between IPv6 and IPv4.',
      C: 'Correct. Using any link is transport agnostic; steering calls by performance is application aware.',
      D: 'Dual stack runs IPv4 and IPv6 together.',
    },
    page: 'sd-wan',
  },
  {
    q: 'Which statement describes zero trust?',
    options: { A: 'Verify users once at login, then trust the session', B: 'Trust traffic from the internal network segment', C: 'Verify only traffic arriving from the internet', D: 'No trust from location; verify every request' },
    answer: 'D',
    explain: {
      A: 'Zero trust keeps checking during the session, not just at login.',
      B: 'Trusting the internal network is the old perimeter model zero trust replaces.',
      C: 'Internal requests are verified too; attackers and mistakes happen inside.',
      D: 'Correct. "Never trust, always verify": every request is checked against policy.',
    },
    page: 'zero-trust',
  },
  {
    q: 'How long is an IPv6 address?',
    options: { A: '128 bits', B: '64 bits', C: '32 bits', D: '48 bits' },
    answer: 'A',
    explain: {
      A: 'Correct. Eight groups of 16 bits, written in hexadecimal.',
      B: '64 bits is the usual size of the network prefix (or the interface ID), half the address.',
      C: '32 bits is an IPv4 address.',
      D: '48 bits is a MAC address (and a typical IPv6 site prefix length).',
    },
    page: 'ipv6',
  },
  {
    q: 'What is configuration drift?',
    options: { A: 'A clock slowly losing time without NTP', B: 'Real configs differing from intended ones', C: 'Traffic moving over to a backup link', D: 'Firmware getting older than the vendor supports' },
    answer: 'B',
    explain: {
      A: 'That\'s clock drift, fixed with NTP.',
      B: 'Correct. Manual and emergency changes slowly pull devices away from their intended configuration.',
      C: 'That\'s failover.',
      D: 'Old firmware is an upgrade issue, not drift.',
    },
    page: 'iac',
  },
]

export const CHECKS = {
  'why-modern': [
    {
      q: 'FrontDesk\'s packet reaches R1, which looks up the destination and sends it out G0/1. Which plane did that?',
      options: { A: 'Management plane', B: 'Control plane', C: 'All three planes equally', D: 'Data plane' },
      answer: 'D',
      explain: {
        A: 'The management plane is how you configure and monitor the device.',
        B: 'The control plane built the routing table earlier; it doesn\'t handle each packet.',
        C: 'Only one plane handles each packet: the others built the table or took your configuration.',
        D: 'Correct. Looking up each packet and sending it out a port is forwarding: the data plane.',
      },
    },
    {
      q: 'Why do controllers and automation tools use APIs instead of reading the CLI?',
      options: { A: 'APIs return structured replies programs can parse', B: 'The CLI can\'t be reached remotely over the network', C: 'APIs replace the data plane on the device', D: 'The CLI works only on the console port' },
      answer: 'A',
      explain: {
        A: 'Correct. The CLI prints text meant for people; APIs exchange structured requests and replies (often JSON over HTTPS).',
        B: 'You reach the CLI over SSH all the time.',
        C: 'APIs are a management interface; the data plane still forwards traffic.',
        D: 'The CLI works over SSH and Telnet too.',
      },
    },
  ],
  sdn: [
    {
      q: 'In SDN, what talks to the controller through the northbound API?',
      options: { A: 'The switches and routers themselves', B: 'Applications and dashboards', C: 'End-user laptops', D: 'The DHCP server only' },
      answer: 'B',
      explain: {
        A: 'Devices talk to the controller through the southbound API.',
        B: 'Correct. Applications sit "above" the controller and request behavior through the northbound API.',
        C: 'Laptops are just traffic on the network.',
        D: 'Any application can use it; DHCP isn\'t special.',
      },
    },
    {
      q: 'What does SDN separate?',
      options: { A: 'The access layer from the core layer', B: 'IPv4 traffic from all of the IPv6 traffic', C: 'The control plane from the data plane', D: 'Wired users from wireless users' },
      answer: 'C',
      explain: {
        A: 'That\'s the three-tier design from chapter 1.6.',
        B: 'That\'s dual stack, which runs both.',
        C: 'Correct. Decisions move to a central controller; devices keep forwarding.',
        D: 'Separating user groups is segmentation, not SDN\'s defining idea.',
      },
    },
  ],
  'sd-wan': [
    {
      q: 'A new SD-WAN box is plugged in at a branch by a receptionist, contacts the vendor\'s cloud, and downloads its configuration. Which feature is this?',
      options: { A: 'Transport agnostic', B: 'Application aware', C: 'Central policy management', D: 'Zero-touch provisioning' },
      answer: 'D',
      explain: {
        A: 'Transport agnostic means using any kind of WAN link.',
        B: 'Application aware means steering traffic by application.',
        C: 'Central policy management is defining rules once for every site.',
        D: 'Correct. No engineer touches it: it proves its identity and fetches its configuration itself.',
      },
    },
    {
      q: 'What does "transport agnostic" mean for SD-WAN?',
      options: { A: 'It works over any mix of WAN link types', B: 'It carries only TCP, never UDP', C: 'It encrypts traffic only on MPLS links', D: 'It needs every link to come from one carrier' },
      answer: 'A',
      explain: {
        A: 'Correct. Broadband, MPLS, fiber, 4G/5G, or satellite: the overlay doesn\'t depend on the link type.',
        B: 'Transport here means the WAN link, not TCP or UDP.',
        C: 'The overlay tunnels are encrypted over every link.',
        D: 'The opposite: any carrier and any link type.',
      },
    },
  ],
  vxlan: [
    {
      q: 'What does VXLAN put inside its UDP/IP packets?',
      options: { A: 'Only the IP header of each packet', B: 'Compressed copies of TCP segments', C: 'An entire Ethernet frame', D: 'A VLAN tag and nothing else' },
      answer: 'C',
      explain: {
        A: 'The whole frame travels, not just a header.',
        B: 'Nothing is compressed; the original frame is carried unchanged.',
        C: 'Correct. That\'s layer 2 encapsulation: the frame is wrapped and unwrapped at the VTEPs.',
        D: 'VXLAN carries the frame and identifies the segment with a VNI.',
      },
    },
    {
      q: 'Why does a VXLAN network usually raise the MTU on its underlay?',
      options: { A: 'Larger frames are needed for VNIs to work', B: 'The wrapping adds about 50 bytes per frame', C: 'UDP 4789 requires 9000-byte packets', D: 'Spines can\'t route standard 1500-byte packets' },
      answer: 'B',
      explain: {
        A: 'The VNI works at any MTU; the issue is fitting the wrapped frame.',
        B: 'Correct. Without a higher MTU, full-size frames no longer fit once the outer headers are added.',
        C: 'UDP 4789 has no packet-size requirement.',
        D: 'Spines route 1500-byte packets fine; the wrapped ones are bigger.',
      },
    },
  ],
  'zero-trust': [
    {
      q: 'In zero trust, which component actually allows or blocks a connection?',
      options: { A: 'The policy enforcement point', B: 'The policy decision point', C: 'The central Git repository', D: 'The SDN controller\'s southbound API' },
      answer: 'A',
      explain: {
        A: 'Correct. The enforcement point (a gateway, proxy, or agent) carries out the decision.',
        B: 'The decision point decides; it doesn\'t sit in the traffic path.',
        C: 'A repository holds files under version control.',
        D: 'That\'s how an SDN controller programs devices.',
      },
    },
    {
      q: 'A help-desk technician gets admin rights on the routers for a one-hour change window, then loses them. Which principle is this?',
      options: { A: 'Central policy management', B: 'Policy-based authentication', C: 'Configuration compliance', D: 'Least privilege access' },
      answer: 'D',
      explain: {
        A: 'Central policy management is about defining rules in one place, not limiting one person\'s access.',
        B: 'Authentication proves who they are; the limit on access and time is least privilege.',
        C: 'Compliance checks device configurations against a standard.',
        D: 'Correct. Only the access needed, only for as long as it\'s needed.',
      },
    },
  ],
  'sase-sse': [
    {
      q: 'What is the difference between SASE and SSE?',
      options: { A: 'SASE runs on-site, while SSE runs only in the cloud', B: 'SASE includes SD-WAN; SSE is only the security part', C: 'SSE adds SD-WAN on top of SASE\'s security services', D: 'They are simply two names for exactly the same thing' },
      answer: 'B',
      explain: {
        A: 'Both deliver their security services from the provider\'s cloud PoPs; SASE also includes SD-WAN edge devices at the sites.',
        B: 'Correct. SASE = SD-WAN + SSE.',
        C: 'It\'s the other way round.',
        D: 'SSE is a subset of SASE.',
      },
    },
    {
      q: 'Which SSE service would block uploading patient records to a personal cloud storage account?',
      options: { A: 'Zero trust network access (ZTNA)', B: 'Firewall as a service (FWaaS)', C: 'Cloud access security broker', D: 'SD-WAN application steering' },
      answer: 'C',
      explain: {
        A: 'ZTNA controls which internal apps a user can reach; it doesn\'t inspect what goes into a cloud app.',
        B: 'A firewall can block a whole site, but it can\'t tell a personal account from the company one or see the data being uploaded.',
        C: 'Correct. A CASB sees and controls how cloud apps are used, including data going into them.',
        D: 'Steering picks a WAN path for the traffic; it doesn\'t inspect or block it.',
      },
    },
  ],
  iac: [
    {
      q: 'A playbook runs twice in a row. The second run changes nothing because every device already matches. What is this property called?',
      options: { A: 'Idempotent', B: 'Imperative', C: 'Transport agnostic', D: 'Least privilege' },
      answer: 'A',
      explain: {
        A: 'Correct. An idempotent tool reaches the same end state however many times it runs.',
        B: 'Imperative means listing the steps; it says nothing about repeat runs.',
        C: 'That\'s an SD-WAN feature.',
        D: 'That\'s a zero trust principle.',
      },
    },
    {
      q: 'Cloud autoscaling adds three web servers overnight. Which automation feature means tonight\'s playbook includes them without anyone editing a list?',
      options: { A: 'A static inventory', B: 'A merge conflict in Git', C: 'A staged upgrade', D: 'A dynamic inventory' },
      answer: 'D',
      explain: {
        A: 'A static inventory would need someone to add them by hand.',
        B: 'A merge conflict is a version-control event.',
        C: 'Staged upgrades roll new software out gradually.',
        D: 'Correct. The inventory is built at run time from the cloud provider\'s API.',
      },
    },
  ],
  'source-control': [
    {
      q: 'Two engineers changed the same line of a router template in different ways on separate branches. What happens when the second branch is merged?',
      options: { A: 'The later change silently overwrites the earlier one', B: 'Both versions are kept on separate lines', C: 'Git flags a merge conflict for a person to resolve', D: 'The merge is applied to the routers immediately' },
      answer: 'C',
      explain: {
        A: 'Git doesn\'t silently overwrite; it stops and asks.',
        B: 'Git doesn\'t guess by keeping both.',
        C: 'Correct. That\'s conflict identification: both versions are shown and a person decides.',
        D: 'Nothing is applied until the conflict is resolved and merged.',
      },
    },
    {
      q: 'Put the usual change workflow in order.',
      type: 'ordering',
      items: ['Pull the latest version from the central repository', 'Create a branch for the change', 'Edit the files and commit with a message', 'Open a merge request for review', 'Merge into main so the automation applies it'],
      why: 'Start from the current main, work on a branch, commit, have it reviewed, and only then merge into main, which is what the automation applies.',
    },
  ],
  ipv6: [
    {
      q: 'What is the shortest form of 2001:0db8:0000:0000:0000:0000:0000:0010?',
      options: { A: '2001:db8::1', B: '2001:db8:0::10', C: '2001:db8::10', D: '2001:db8::0010' },
      answer: 'C',
      explain: {
        A: 'Leading zeros only: 0010 becomes 10, not 1.',
        B: 'The 0 belongs in the :: run, so it isn\'t the shortest form.',
        C: 'Correct. db8 drops its leading zero, the six zero groups become ::, and 0010 becomes 10.',
        D: 'Valid, but the leading zeros in 0010 should be dropped.',
      },
    },
    {
      q: 'A PC shows an address starting fe80::. What does that tell you?',
      options: { A: 'DHCPv6 failed, as with APIPA', B: 'It\'s an IPv6 multicast address', C: 'It\'s a unique local, private address', D: 'It\'s the normal link-local address' },
      answer: 'D',
      explain: {
        A: 'Unlike APIPA, every IPv6 interface has a link-local address; it\'s not a failure sign.',
        B: 'Multicast starts with ff.',
        C: 'Unique local addresses start with fc or fd.',
        D: 'Correct. fe80::/10 is created automatically on every IPv6 interface and used on that link only.',
      },
    },
  ],
  'ipv6-transition': [
    {
      q: 'Two IPv6 sites are joined by a WAN link that carries only IPv4. Which method gets IPv6 traffic between them?',
      options: { A: 'Tunneling', B: 'NAT64', C: 'SLAAC', D: 'Dual stack on the hosts' },
      answer: 'A',
      explain: {
        A: 'Correct. The routers wrap IPv6 packets in IPv4 (6in4 or GRE) to cross the IPv4-only link.',
        B: 'NAT64 translates for IPv6-only clients reaching IPv4-only servers.',
        C: 'SLAAC gives hosts addresses; it doesn\'t cross a WAN.',
        D: 'The hosts are already IPv6; the problem is the link between the sites.',
      },
    },
    {
      q: 'DNS64 returns 64:ff9b::c633:640a for a server. Which IPv4 address does it stand for?',
      options: { A: '192.51.100.10', B: '198.51.100.10', C: '198.33.64.10', D: '198.51.64.10' },
      answer: 'B',
      explain: {
        A: 'c6 is 198 (12 × 16 + 6), not 192.',
        B: 'Correct. c6 = 198, 33 = 51, 64 = 100, 0a = 10.',
        C: 'The hex pairs were copied as decimal: 33 hex is 51, and 64 hex is 100.',
        D: '64 hex is 100 (6 × 16 + 4), not 64.',
      },
    },
  ],
  compare: [
    {
      type: 'matching',
      q: 'Match each technology to the problem it solves.',
      terms: ['SD-WAN', 'VXLAN', 'NAT64', 'Source control'],
      defs: ['Cloud traffic hairpinned through HQ over costly private links', 'A layer 2 segment needed across a routed fabric', 'IPv6-only clients that must reach IPv4-only servers', 'No history, review, or rollback for configuration files'],
      why: 'Each technology answers one problem: SD-WAN the WAN, VXLAN layer 2 over layer 3, NAT64 IPv6-to-IPv4 reachability, and source control the management of config files.',
    },
    {
      q: 'Which pair is correctly matched?',
      options: { A: 'NFV: centralizes the control plane', B: 'SDN: runs firewalls as server software', C: 'ZTNA: access to the whole network', D: 'SSE: SWG, CASB, ZTNA, no SD-WAN' },
      answer: 'D',
      explain: {
        A: 'That\'s SDN. NFV runs network functions as software.',
        B: 'That\'s NFV. SDN centralizes control.',
        C: 'ZTNA gives access to specific apps; a VPN gives network access.',
        D: 'Correct. SSE is SASE\'s security services without the SD-WAN part.',
      },
    },
  ],
}

export const QUIZ = [
  {
    q: 'Which plane handles SSH logins, SNMP, and syslog on a router?',
    options: { A: 'Data plane', B: 'Control plane', C: 'Management plane', D: 'Application plane' },
    answer: 'C',
    explain: {
      A: 'The data plane forwards traffic.',
      B: 'The control plane builds the forwarding tables.',
      C: 'Correct. The management plane is how people and tools configure and monitor the device.',
      D: 'Devices don\'t have an application plane; applications sit above an SDN controller.',
    },
    page: 'why-modern',
  },
  {
    q: 'An SDN controller programs a switch\'s forwarding rules. Which interface does it use?',
    options: { A: 'The northbound API', B: 'The southbound API', C: 'The console port only', D: 'A merge request' },
    answer: 'B',
    explain: {
      A: 'The northbound API faces applications, above the controller.',
      B: 'Correct. Controller-to-device communication (for example OpenFlow or NETCONF) is southbound.',
      C: 'Controllers work over the network, not console cables.',
      D: 'Merge requests belong to source control.',
    },
    page: 'sdn',
  },
  {
    q: 'An admin sets "guests may not reach the Records server" once, and every switch enforces it. Which feature is this?',
    options: { A: 'Central policy management', B: 'Zero-touch provisioning', C: 'Policy-based authentication', D: 'Conflict identification' },
    answer: 'A',
    explain: {
      A: 'Correct. Define the policy once in the controller; it\'s applied everywhere consistently.',
      B: 'ZTP is how new devices set themselves up.',
      C: 'That\'s a zero trust idea about how users prove who they are.',
      D: 'That\'s source control flagging merge conflicts.',
    },
    page: 'sdn',
  },
  {
    q: 'An SD-WAN edge measures jitter on both links and moves video calls to whichever is better. Which feature is this?',
    options: { A: 'Transport agnostic', B: 'Dynamic inventory', C: 'Zero-touch provisioning', D: 'Application aware' },
    answer: 'D',
    explain: {
      A: 'Transport agnostic is about using any link type, not choosing per application.',
      B: 'A dynamic inventory lists devices for automation.',
      C: 'ZTP is how the edge got its configuration.',
      D: 'Correct. It recognizes the application and steers it by measured path performance.',
    },
    page: 'sd-wan',
  },
  {
    type: 'multi',
    q: 'Which TWO are features of SD-WAN listed in the exam objective?',
    options: { A: 'Transport agnostic', B: 'Least privilege access', C: 'Zero-touch provisioning', D: 'Layer 2 encapsulation' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. SD-WAN works over any mix of link types.',
      B: 'Least privilege is a zero trust principle.',
      C: 'Correct. New edges set themselves up when plugged in.',
      D: 'Layer 2 encapsulation is VXLAN.',
    },
    page: 'sd-wan',
  },
  {
    q: 'Why did branch traffic to cloud apps perform poorly on the old hub-and-spoke MPLS design?',
    options: { A: 'MPLS links can\'t carry any encrypted traffic', B: 'It hairpinned through HQ before reaching the cloud', C: 'Cloud apps refuse traffic arriving from private links', D: 'Branches had no default route to HQ' },
    answer: 'B',
    explain: {
      A: 'MPLS can carry encrypted traffic.',
      B: 'Correct. Sending it to HQ first added delay and used costly bandwidth; SD-WAN allows local breakout.',
      C: 'Cloud apps accept traffic from anywhere their users are.',
      D: 'The branches routed everything to HQ; that was the problem.',
    },
    page: 'sd-wan',
  },
  {
    q: 'How many segments can VXLAN\'s 24-bit VNI identify, compared with 802.1Q VLANs?',
    options: { A: 'About 16 million vs 4,094', B: 'About 65,000 vs 4,094', C: 'About 4,094 vs 1,024', D: 'About 16 million vs 65,534' },
    answer: 'A',
    explain: {
      A: 'Correct. 2^24 is about 16.7 million; a 12-bit VLAN ID allows 4,094 usable VLANs.',
      B: '65,536 would be a 16-bit field.',
      C: '4,094 is the VLAN limit, not VXLAN\'s.',
      D: 'The VLAN limit is 4,094, not 65,534.',
    },
    page: 'vxlan',
  },
  {
    q: 'A hospital wants a VM to move from its main data center to its backup data center and keep its IP address. What is needed?',
    options: { A: 'NAT64 translation between the two sites', B: 'A separate subnet in each data center', C: 'A layer 2 segment stretched over the DCI', D: 'A dynamic inventory covering both sites' },
    answer: 'C',
    explain: {
      A: 'NAT64 translates IPv6 to IPv4; it doesn\'t extend a subnet.',
      B: 'Separate subnets would force the VM to change its address.',
      C: 'Correct. Stretching the segment across the data center interconnect (with VXLAN, for example) keeps the VM in the same subnet.',
      D: 'An inventory lists devices; it doesn\'t connect networks.',
    },
    page: 'vxlan',
  },
  {
    q: 'Which UDP port does VXLAN use?',
    options: { A: '4789', B: '500', C: '4500', D: '514' },
    answer: 'A',
    explain: {
      A: 'Correct. VTEPs send wrapped frames to UDP 4789.',
      B: 'UDP 500 is IKE for IPsec (chapter 1.4).',
      C: 'UDP 4500 is IPsec NAT traversal.',
      D: 'UDP 514 is syslog.',
    },
    page: 'vxlan',
  },
  {
    q: 'A user passes multifactor authentication, but the request is denied because the laptop\'s disk isn\'t encrypted. Which zero trust idea is at work?',
    options: { A: 'Microsegmentation of servers', B: 'Least privilege access', C: 'Conflict identification', D: 'Policy-based authentication' },
    answer: 'D',
    explain: {
      A: 'Microsegmentation puts firewall rules between servers; it doesn\'t check the user\'s laptop.',
      B: 'Least privilege limits what an approved user can reach; here the request was refused because of the device\'s health.',
      C: 'Conflict identification is a source-control feature.',
      D: 'Correct. Policy weighs device health and context, not just identity.',
    },
    page: 'zero-trust',
  },
  {
    q: 'What is the difference between authentication and authorization?',
    options: { A: 'Authentication is for devices; authorization is for users', B: 'They are two names for the same check', C: 'Authentication proves who; authorization decides access', D: 'Authorization happens first, then authentication' },
    answer: 'C',
    explain: {
      A: 'Both apply to users and devices.',
      B: 'They answer different questions.',
      C: 'Correct. Who are you? vs what may you do?',
      D: 'You must know who is asking before deciding what they may do.',
    },
    page: 'zero-trust',
  },
  {
    q: 'Why does a traditional VPN fit zero trust poorly compared with ZTNA?',
    options: { A: 'VPNs can\'t use multifactor authentication', B: 'A VPN places the user on the whole network', C: 'VPN traffic can\'t be encrypted end to end', D: 'VPNs only work from inside the clinic building' },
    answer: 'B',
    explain: {
      A: 'VPNs often use MFA.',
      B: 'Correct. Once connected, the user can reach anything the firewall allows; ZTNA gives per-app access.',
      C: 'VPNs encrypt traffic; that\'s their main job.',
      D: 'VPNs are for connecting from outside.',
    },
    page: 'zero-trust',
  },
  {
    q: 'A company already has an SD-WAN it likes and wants cloud-delivered web filtering, CASB, and ZTNA for remote staff. What should it buy?',
    options: { A: 'SSE', B: 'SDN', C: 'VXLAN', D: 'MPLS' },
    answer: 'A',
    explain: {
      A: 'Correct. SSE is the security services without the SD-WAN part.',
      B: 'SDN centralizes network control; it isn\'t a security service.',
      C: 'VXLAN extends layer 2 segments.',
      D: 'MPLS is a private WAN link.',
    },
    page: 'sase-sse',
  },
  {
    q: 'Why does SASE often improve performance for remote users?',
    options: { A: 'It compresses all traffic before sending it', B: 'It sends traffic over MPLS instead of broadband', C: 'It caches every website on the user\'s device', D: 'Security runs at a nearby PoP, not back at HQ' },
    answer: 'D',
    explain: {
      A: 'Compression isn\'t what SASE is about; the gain comes from where security happens.',
      B: 'SASE users reach the PoP over ordinary internet connections.',
      C: 'Caching websites on the device isn\'t part of SASE.',
      D: 'Correct. Traffic goes to the nearest PoP instead of hairpinning through headquarters.',
    },
    page: 'sase-sse',
  },
  {
    q: 'A compliance report shows 12 routers still allow Telnet, against the standard. What has the automation tool done?',
    options: { A: 'Run a staged upgrade of the routers', B: 'Built a dynamic inventory of devices', C: 'Run a compliance check on the configs', D: 'Resolved a merge conflict in Git' },
    answer: 'C',
    explain: {
      A: 'Upgrades change software versions.',
      B: 'An inventory lists devices; it doesn\'t test them.',
      C: 'Correct. A compliance check tests each device\'s configuration against the standard and lists failures.',
      D: 'Merge conflicts happen in source control.',
    },
    page: 'iac',
  },
  {
    q: 'Which describes a template in infrastructure as code?',
    options: { A: 'A configuration with blanks filled per device', B: 'A list of devices built fresh at run time', C: 'A snapshot of one change along with its author', D: 'A separate line of changes off main' },
    answer: 'A',
    explain: {
      A: 'Correct. Variables such as {{ ntp_server }} fill the blanks for each device.',
      B: 'That\'s a dynamic inventory.',
      C: 'That\'s a commit.',
      D: 'That\'s a branch.',
    },
    page: 'iac',
  },
  {
    q: 'What does an automated upgrade do that makes it safer than upgrading by hand?',
    options: { A: 'It needs no maintenance window at all', B: 'It upgrades every device in one batch', C: 'It skips the checks the vendor already ran', D: 'It runs the same checks and can roll back' },
    answer: 'D',
    explain: {
      A: 'A new image still needs a reload, so it still belongs in a maintenance window.',
      B: 'Rollouts are usually staged: a few devices first, then the rest.',
      C: 'Your own pre- and post-checks are the point; the vendor can\'t check your network.',
      D: 'Correct. Pre-checks, checksum, post-checks, and rollback happen the same way on every device.',
    },
    page: 'iac',
  },
  {
    q: 'Where does the team\'s automation read the approved router templates from?',
    options: { A: 'Each engineer\'s laptop', B: 'The central repository', C: 'The routers\' startup configs', D: 'The policy enforcement point' },
    answer: 'B',
    explain: {
      A: 'Laptop copies may be out of date; the shared copy is authoritative.',
      B: 'Correct. The central repository is the single source of truth for what the network should be.',
      C: 'Startup configs are what devices have, which may have drifted.',
      D: 'That\'s a zero trust component.',
    },
    page: 'source-control',
  },
  {
    q: 'Why make a change on a branch instead of directly on main?',
    options: { A: 'Branches apply their changes to the devices faster', B: 'Main is kept stable until the change is reviewed', C: 'Branches are backed up more often than main', D: 'Only branches can be pushed to the repository' },
    answer: 'B',
    explain: {
      A: 'Branches aren\'t applied to devices at all until merged.',
      B: 'Correct. Work and testing happen on the branch; main changes only after review.',
      C: 'Branches and main are stored in the same repository, backed up together.',
      D: 'Main can be pushed too; teams protect it so changes arrive by reviewed merges.',
    },
    page: 'source-control',
  },
  {
    q: 'Which IPv6 address type replaces IPv4 broadcast for "everyone on this link"?',
    options: { A: 'Link-local fe80::1', B: 'Unique local fd00::1', C: 'Loopback ::1', D: 'Multicast ff02::1' },
    answer: 'D',
    explain: {
      A: 'A link-local address belongs to one interface.',
      B: 'A unique local address belongs to one interface too.',
      C: '::1 is the device itself.',
      D: 'Correct. IPv6 has no broadcast; ff02::1 is the all-nodes multicast group.',
    },
    page: 'ipv6',
  },
  {
    type: 'matching',
    q: 'Match each IPv6 prefix to its address type.',
    terms: ['fe80::/10', 'fc00::/7', 'ff00::/8', '2000::/3'],
    defs: ['Link-local', 'Unique local (private)', 'Multicast', 'Global unicast'],
    why: 'fe80 = link-local (this link only), fc00/fd00 = unique local (like RFC1918), ff = multicast, 2000::/3 = public global unicast.',
    page: 'ipv6',
  },
  {
    q: 'A network has IPv6 everywhere but still runs IPv4 on every device so older apps keep working. What is this approach called?',
    options: { A: 'NAT64 + DNS64', B: 'Tunneling', C: 'Dual stack', D: 'SLAAC' },
    answer: 'C',
    explain: {
      A: 'NAT64 translates for IPv6-only clients.',
      B: 'Tunneling carries IPv6 inside IPv4 across a link.',
      C: 'Correct. Both protocols run side by side on each device.',
      D: 'SLAAC is how hosts build IPv6 addresses.',
    },
    page: 'ipv6-transition',
  },
]
