// Practice for chapter 2.1 (Routing Technologies). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'A router has a route to 10.5.0.0/16 and a route to 10.5.7.0/24. Which does it use for a packet to 10.5.7.20?',
    options: { A: 'The /16, because it was added first', B: 'The /24, because it is more specific', C: 'Both, alternating packets', D: 'Whichever has the lower metric' },
    answer: 'B',
    explain: {
      A: 'The order routes were added doesn\'t matter.',
      B: 'Correct. Longest prefix match is the first rule of route selection.',
      C: 'Load sharing happens only between routes to the same prefix.',
      D: 'Metrics compare paths to the same prefix; these are different prefixes.',
    },
    page: 'route-selection',
  },
  {
    q: 'Which routing protocol connects separate organizations\' networks across the internet?',
    options: { A: 'OSPF', B: 'EIGRP', C: 'BGP', D: 'RIP' },
    answer: 'C',
    explain: {
      A: 'OSPF is an interior protocol, used inside one organization.',
      B: 'EIGRP is an interior protocol, mostly on Cisco networks.',
      C: 'Correct. BGP routes between autonomous systems.',
      D: 'RIP is an old interior protocol.',
    },
    page: 'bgp',
  },
  {
    q: 'What lets a whole office of private addresses share one public IP address?',
    options: { A: 'Port address translation (PAT)', B: 'A floating static route', C: 'A subinterface per VLAN', D: 'A first hop redundancy protocol' },
    answer: 'A',
    explain: {
      A: 'Correct. PAT tells the devices\' conversations apart by port number.',
      B: 'A floating static route is a backup route, not address sharing.',
      C: 'Subinterfaces route between VLANs.',
      D: 'An FHRP shares a gateway address between routers.',
    },
    page: 'nat-pat',
  },
  {
    q: 'Two routers share one gateway address so hosts keep working if one router fails. What provides this?',
    options: { A: 'BGP between the two routers', B: 'PAT on both routers', C: 'Route summarization on each router', D: 'A first hop redundancy protocol' },
    answer: 'D',
    explain: {
      A: 'BGP routes between autonomous systems.',
      B: 'PAT shares a public address among inside devices.',
      C: 'Summarization combines routes; it doesn\'t make a gateway redundant.',
      D: 'Correct. HSRP or VRRP gives both routers a shared virtual IP.',
    },
    page: 'fhrp',
  },
  {
    q: 'Which is a disadvantage of static routes?',
    options: { A: 'They send hello messages on every link', B: 'They use a lot of CPU to calculate paths', C: 'They don\'t adapt as the network changes', D: 'They can\'t point to a next-hop address' },
    answer: 'C',
    explain: {
      A: 'Static routes send no messages at all; routing protocols do.',
      B: 'There\'s nothing to calculate; they\'re typed by hand.',
      C: 'Correct. A static route stays as typed until someone changes it.',
      D: 'A static route usually names a next-hop address.',
    },
    page: 'static-routing',
  },
]

export const CHECKS = {
  'routing-basics': [
    {
      q: 'In "O 10.2.0.0/24 [110/2] via 172.16.2.2", what does 172.16.2.2 tell you?',
      options: { A: 'The router\'s own address', B: 'The next hop for that network', C: 'The OSPF router ID of HQ', D: 'The destination host address' },
      answer: 'B',
      explain: {
        A: 'The router\'s own addresses appear as L (local) routes.',
        B: 'Correct. "via" names the next router to send these packets to.',
        C: 'A router ID isn\'t shown in a route line.',
        D: '10.2.0.0/24 is the destination network; 172.16.2.2 is where to send it next.',
      },
    },
    {
      q: 'Which routes appear automatically, without static configuration or a routing protocol?',
      options: { A: 'Default routes to the internet', B: 'Floating static routes', C: 'Connected and local routes', D: 'O routes from neighbors' },
      answer: 'C',
      explain: {
        A: 'A default route has to be configured or learned.',
        B: 'Floating static routes are typed by hand.',
        C: 'Correct. Any interface that\'s up with an address adds its network (C) and its own address (L).',
        D: 'O routes need OSPF running.',
      },
    },
  ],
  'static-routing': [
    {
      q: 'R1 has ip route 0.0.0.0 0.0.0.0 203.0.113.2 and ip route 0.0.0.0 0.0.0.0 192.0.2.1 250. Which is in the routing table while both links are up?',
      options: { A: 'Only the route via 203.0.113.2', B: 'Only the route via 192.0.2.1', C: 'Both, sharing traffic equally', D: 'Neither, because they conflict' },
      answer: 'A',
      explain: {
        A: 'Correct. Distance 1 beats 250, so the backup stays hidden until the main route disappears.',
        B: 'The backup has the higher distance, so it loses while the main route exists.',
        C: 'Sharing needs equal routes; their distances differ.',
        D: 'Routes to the same prefix don\'t conflict; the lower distance wins.',
      },
    },
    {
      q: 'Which network is the best fit for routing with only a static default route?',
      options: { A: 'A company core with many redundant paths', B: 'An internet provider exchanging customer routes', C: 'A branch office with a single link to HQ', D: 'A data center fabric with four spines' },
      answer: 'C',
      explain: {
        A: 'Many redundant paths need a protocol that adapts to failures.',
        B: 'Providers exchange routes with BGP.',
        C: 'Correct. A stub network has only one way out, so one default route covers everything.',
        D: 'A fabric relies on dynamic routing and ECMP.',
      },
    },
  ],
  'dynamic-routing': [
    {
      q: 'What is convergence?',
      options: { A: 'Two routers agreeing to become OSPF neighbors', B: 'All routers agreeing on routes after a change', C: 'Several networks combined into a single route', D: 'Traffic shared across two equal-cost paths' },
      answer: 'B',
      explain: {
        A: 'Becoming neighbors is one early step, not convergence.',
        B: 'Correct. Until the network converges, some traffic may be lost or misrouted.',
        C: 'That\'s summarization.',
        D: 'That\'s ECMP.',
      },
    },
    {
      q: 'Which statement describes a link-state protocol?',
      options: { A: 'Routers trust their neighbors\' summaries of distance', B: 'Routes carry the list of autonomous systems crossed', C: 'Each router builds a full map and finds its paths', D: 'Paths are chosen by hop count with a 15-hop limit' },
      answer: 'C',
      explain: {
        A: 'That describes distance vector.',
        B: 'That describes BGP\'s path vector.',
        C: 'Correct. OSPF routers share link details so each one has the whole topology.',
        D: 'That describes RIP.',
      },
    },
  ],
  ospf: [
    {
      q: 'With OSPF\'s default reference bandwidth, what is the cost of a 1 Gbps interface?',
      options: { A: '1', B: '10', C: '100', D: '1,000' },
      answer: 'A',
      explain: {
        A: 'Correct. 100 Mbps ÷ 1,000 Mbps is less than 1, and the minimum cost is 1.',
        B: '10 is the cost of a 10 Mbps interface.',
        C: 'Cost goes down as bandwidth goes up, not up.',
        D: '1,000 would be the cost of a 100 kbps link (100,000 ÷ 100). Cost goes down as bandwidth goes up.',
      },
    },
    {
      q: 'What wildcard mask matches the /30 link 172.16.1.0 in an OSPF network statement?',
      options: { A: '255.255.255.252', B: '0.0.0.252', C: '0.0.0.3', D: '0.0.0.255' },
      answer: 'C',
      explain: {
        A: 'That\'s the subnet mask; OSPF network statements use the inverse.',
        B: '0.0.0.252 just copies the mask\'s last octet; inverting it gives 255 − 252 = 3, so the wildcard is 0.0.0.3.',
        C: 'Correct. 255.255.255.255 − 255.255.255.252 = 0.0.0.3.',
        D: '0.0.0.255 would match a whole /24.',
      },
    },
  ],
  eigrp: [
    {
      q: 'What makes EIGRP fail over so quickly when its best path is lost?',
      options: { A: 'It floods the full table every 30 seconds', B: 'It runs SPF on a complete map of the area', C: 'It switches to a stored feasible successor', D: 'It asks a central controller for a new path' },
      answer: 'C',
      explain: {
        A: 'EIGRP sends only changes, not periodic full tables.',
        B: 'Running SPF on a full map is OSPF.',
        C: 'Correct. DUAL keeps a proven loop-free backup ready to use at once.',
        D: 'EIGRP routers decide for themselves; there\'s no controller.',
      },
    },
    {
      q: 'Which pair of values does EIGRP use for its metric by default?',
      options: { A: 'Hop count and load', B: 'Bandwidth and delay', C: 'AS path and policy', D: 'Cost and area number' },
      answer: 'B',
      explain: {
        A: 'Hop count is RIP\'s metric, and load is off by default.',
        B: 'Correct. The slowest bandwidth on the path and the total delay.',
        C: 'Those are BGP ideas.',
        D: 'Cost and areas belong to OSPF.',
      },
    },
  ],
  bgp: [
    {
      q: 'How do BGP routers find their peers?',
      options: { A: 'Multicast hellos to 224.0.0.5', B: 'Each peer is configured by hand', C: 'Broadcasts on every interface', D: 'DHCP options from the provider' },
      answer: 'B',
      explain: {
        A: '224.0.0.5 is OSPF\'s hello address.',
        B: 'Correct. Administrators name each peer, and the session runs over TCP 179.',
        C: 'BGP doesn\'t discover peers with broadcasts.',
        D: 'DHCP gives hosts addresses, not BGP peers.',
      },
    },
    {
      q: 'What does BGP\'s AS path help prevent?',
      options: { A: 'Routing loops between autonomous systems', B: 'Duplicate IP addresses on a single LAN', C: 'Broadcast storms in a switched network', D: 'Neighbors with mismatched hello timers' },
      answer: 'A',
      explain: {
        A: 'Correct. A router that sees its own AS number in a path rejects the route.',
        B: 'Duplicate addresses are a local addressing problem.',
        C: 'Broadcast storms are prevented by spanning tree.',
        D: 'Hello timers matter to OSPF and EIGRP neighbors.',
      },
    },
  ],
  'route-selection': [
    {
      q: 'A router learns 10.9.0.0/24 from internal EIGRP and from OSPF. Which route does it install?',
      options: { A: 'The OSPF route, AD 110', B: 'Both, sharing traffic equally', C: 'Whichever has the lower metric', D: 'The EIGRP route, AD 90' },
      answer: 'D',
      explain: {
        A: '110 is higher than 90, and lower AD wins.',
        B: 'Different sources aren\'t combined; one is chosen by AD.',
        C: 'Metrics from different protocols can\'t be compared.',
        D: 'Correct. Same prefix, different sources: the lower administrative distance wins.',
      },
    },
    {
      type: 'ordering',
      q: 'Put the route selection rules in the order a router applies them.',
      items: ['Longest prefix match', 'Lowest administrative distance', 'Lowest metric'],
      why: 'Prefix length is checked first; AD breaks ties between sources for the same prefix; the metric breaks ties within one protocol.',
    },
  ],
  'nat-pat': [
    {
      q: 'In a NAT translation table, what is the inside local address?',
      options: { A: 'The public address the device appears as', B: 'The device\'s real private address', C: 'The address of the outside server', D: 'The router\'s outside interface address' },
      answer: 'B',
      explain: {
        A: 'That\'s the inside global address.',
        B: 'Correct. Inside local is the address as configured on the device inside.',
        C: 'The server\'s address is an outside address.',
        D: 'With PAT, the outside interface address is usually the inside global.',
      },
    },
    {
      q: 'A web server behind PAT must be reachable from the internet on TCP 443. What is needed?',
      options: { A: 'A dynamic NAT pool', B: 'A first hop redundancy protocol', C: 'A larger overload table', D: 'A port forwarding rule' },
      answer: 'D',
      explain: {
        A: 'Dynamic NAT handles connections started from inside.',
        B: 'An FHRP makes the gateway redundant.',
        C: 'PAT\'s table only holds conversations started from inside.',
        D: 'Correct. A static rule sends traffic on TCP 443 to the server\'s inside address and port.',
      },
    },
  ],
  fhrp: [
    {
      q: 'What do hosts use as their default gateway when an FHRP is running?',
      options: { A: 'The virtual IP the routers share', B: 'The active router\'s real address', C: 'Both routers\' real addresses', D: 'The standby router\'s real address' },
      answer: 'A',
      explain: {
        A: 'Correct. The virtual IP stays the same whichever router is active.',
        B: 'If hosts used the active router\'s own address, a failover would strand them.',
        C: 'Hosts have one default gateway.',
        D: 'The standby router only takes over the virtual IP when needed.',
      },
    },
    {
      q: 'Which FHRP is an open standard that works across vendors?',
      options: { A: 'HSRP', B: 'GLBP', C: 'VRRP', D: 'EIGRP' },
      answer: 'C',
      explain: {
        A: 'HSRP is Cisco\'s.',
        B: 'GLBP is Cisco\'s.',
        C: 'Correct. VRRP is the open standard, with master and backup routers.',
        D: 'EIGRP is a routing protocol, not an FHRP.',
      },
    },
  ],
  subinterfaces: [
    {
      q: 'Which command ties a router subinterface to VLAN 20?',
      options: { A: 'switchport access vlan 20', B: 'encapsulation dot1Q 20', C: 'vlan 20', D: 'standby 20 ip' },
      answer: 'B',
      explain: {
        A: 'That\'s a switch access-port command.',
        B: 'Correct. The subinterface handles frames tagged with VLAN 20.',
        C: 'That creates a VLAN on a switch.',
        D: 'That\'s an HSRP command.',
      },
    },
    {
      q: 'What is the main limitation of router on a stick?',
      options: { A: 'It needs a separate router port per VLAN', B: 'It can route only two VLANs at a time', C: 'It doesn\'t work with 802.1Q tagging', D: 'All VLANs share one link\'s capacity' },
      answer: 'D',
      explain: {
        A: 'The point of router on a stick is one port for every VLAN.',
        B: 'It can route many VLANs, one subinterface each.',
        C: 'It depends on 802.1Q tags on the trunk.',
        D: 'Correct. Traffic routed between VLANs crosses the single trunk twice, so it becomes the bottleneck.',
      },
    },
  ],
  compare: [
    {
      type: 'matching',
      q: 'Match each routing protocol to its description.',
      terms: ['OSPF', 'EIGRP', 'BGP', 'RIP'],
      defs: ['Open-standard link-state IGP using cost', 'Cisco advanced distance-vector IGP using bandwidth and delay', 'Path-vector protocol between autonomous systems', 'Old distance-vector IGP using hop count'],
      why: 'OSPF = open link state; EIGRP = Cisco advanced DV; BGP = the EGP between ASes; RIP = hop-count distance vector.',
    },
    {
      q: 'Which statement is true?',
      options: { A: 'A lower metric always beats a longer prefix', B: 'AD compares paths within a single protocol', C: 'OSPF metrics can be compared with EIGRP\'s', D: 'AD picks between sources with one prefix' },
      answer: 'D',
      explain: {
        A: 'Prefix length is checked before anything else.',
        B: 'That\'s the metric\'s job.',
        C: 'They measure different things; that\'s why AD exists.',
        D: 'Correct. AD decides which source to trust when they offer the same prefix.',
      },
    },
  ],
}

export const QUIZ = [
  {
    q: 'What does the S* code in a routing table mean?',
    options: { A: 'A static default route', B: 'A summarized OSPF route', C: 'A route shared by two paths', D: 'A standby HSRP route' },
    answer: 'A',
    explain: {
      A: 'Correct. S is static; the asterisk marks the gateway of last resort.',
      B: 'OSPF routes start with O.',
      C: 'Shared paths are shown as two "via" lines, not by a code.',
      D: 'HSRP doesn\'t add routes.',
    },
    page: 'routing-basics',
  },
  {
    q: 'In [110/3], what is the 3?',
    options: { A: 'The administrative distance', B: 'The number of equal paths', C: 'The OSPF area number', D: 'The route\'s metric' },
    answer: 'D',
    explain: {
      A: '110 is the administrative distance.',
      B: 'Equal paths appear as separate "via" lines.',
      C: 'Area numbers aren\'t shown in route lines.',
      D: 'Correct. For OSPF, 3 is the total cost of the path.',
    },
    page: 'routing-basics',
  },
  {
    q: 'Why might a floating static route fail to take over when a provider\'s router dies behind a working cable modem?',
    options: { A: 'The main route\'s interface stays up', B: 'Floating routes need OSPF to work', C: 'The backup route has too low an AD', D: 'Cable modems block static routes' },
    answer: 'A',
    explain: {
      A: 'Correct. The main route stays while its interface is up, so the backup never floats in. Tracking (such as IP SLA) fixes this.',
      B: 'Floating static routes need no protocol.',
      C: 'A higher AD is what keeps it hidden; that part works.',
      D: 'A cable modem just passes traffic.',
    },
    page: 'static-routing',
  },
  {
    q: 'Which is an advantage of static routing at a network\'s edge?',
    options: { A: 'It adapts to failures automatically', B: 'It discovers new networks by itself', C: 'No routing protocol traffic to abuse', D: 'It balances traffic by link speed' },
    answer: 'C',
    explain: {
      A: 'Static routes don\'t adapt on their own.',
      B: 'Static routes learn nothing.',
      C: 'Correct. A router not running a routing protocol can\'t be fed false routes.',
      D: 'Static routes don\'t measure link speed.',
    },
    page: 'static-routing',
  },
  {
    q: 'Which pair of protocols are IGPs?',
    options: { A: 'BGP and OSPF', B: 'OSPF and EIGRP', C: 'BGP and EIGRP', D: 'BGP and RIP' },
    answer: 'B',
    explain: {
      A: 'BGP is an EGP.',
      B: 'Correct. Both route inside one organization.',
      C: 'BGP is an EGP.',
      D: 'BGP is an EGP.',
    },
    page: 'dynamic-routing',
  },
  {
    type: 'ordering',
    q: 'Put OSPF\'s process in order.',
    items: ['Send hellos and form neighbor relationships', 'Exchange LSAs describing each router\'s links', 'Build the same link-state database on every router', 'Run SPF to find the lowest-cost paths'],
    why: 'Neighbors first, then LSAs, then a shared map, then each router calculates its own shortest paths.',
    page: 'ospf',
  },
  {
    q: 'HQ reaches South\'s LAN directly at cost 2 and through North at cost 3. What happens when the direct link fails?',
    options: { A: 'Traffic stops until a route is typed', B: 'OSPF switches to the cost-3 path', C: 'HQ uses its default route instead', D: 'The cost-2 route stays but is unused' },
    answer: 'B',
    explain: {
      A: 'OSPF recalculates on its own; that\'s the point of dynamic routing.',
      B: 'Correct. The routers flood new LSAs, rerun SPF, and the path through North becomes best.',
      C: 'With an OSPF route available, the default route isn\'t needed.',
      D: 'A route through a failed link is removed.',
    },
    page: 'ospf',
  },
  {
    q: 'Which OSPF area must every other area connect to?',
    options: { A: 'Area 1', B: 'The highest-numbered area', C: 'Area 0, the backbone', D: 'Any area with a DR' },
    answer: 'C',
    explain: {
      A: 'Area 1 is an ordinary area.',
      B: 'The number doesn\'t make an area the backbone.',
      C: 'Correct. All areas attach to area 0 through area border routers.',
      D: 'Designated routers are about shared segments, not area design.',
    },
    page: 'ospf',
  },
  {
    q: 'What is EIGRP\'s default administrative distance for internal routes?',
    options: { A: '90', B: '110', C: '120', D: '20' },
    answer: 'A',
    explain: {
      A: 'Correct. Internal EIGRP routes have AD 90 (external ones 170).',
      B: '110 is OSPF.',
      C: '120 is RIP.',
      D: '20 is eBGP.',
    },
    page: 'eigrp',
  },
  {
    q: 'A network mixes Cisco and other vendors\' routers. Which IGP is the safer choice?',
    options: { A: 'EIGRP, for its feasible successors', B: 'BGP, for its path vector', C: 'GLBP, for its load balancing', D: 'OSPF, as an open standard' },
    answer: 'D',
    explain: {
      A: 'EIGRP is rarely supported outside Cisco equipment.',
      B: 'BGP is an EGP, not the usual choice inside a company.',
      C: 'GLBP is a gateway redundancy protocol, not an IGP.',
      D: 'Correct. Every major vendor supports OSPF.',
    },
    page: 'eigrp',
  },
  {
    q: 'Which transport and port does BGP use?',
    options: { A: 'UDP 520', B: 'TCP 179', C: 'IP protocol 89', D: 'UDP 179' },
    answer: 'B',
    explain: {
      A: 'UDP 520 is RIP.',
      B: 'Correct. BGP sessions run over TCP port 179.',
      C: 'Protocol 89 is OSPF, which doesn\'t use TCP or UDP.',
      D: 'BGP uses TCP for reliable delivery, not UDP.',
    },
    page: 'bgp',
  },
  {
    q: 'What is the difference between eBGP and iBGP?',
    options: { A: 'eBGP is encrypted, while iBGP isn\'t', B: 'eBGP links ASes; iBGP runs inside one', C: 'eBGP is for IPv6, and iBGP is for IPv4', D: 'eBGP uses UDP; iBGP uses TCP' },
    answer: 'B',
    explain: {
      A: 'The "e" means external, not encrypted.',
      B: 'Correct. External BGP crosses AS boundaries (AD 20); internal BGP spreads routes inside one AS (AD 200).',
      C: 'Both carry IPv4 and IPv6.',
      D: 'Both use TCP 179.',
    },
    page: 'bgp',
  },
  {
    q: 'A router has S 10.1.0.0/22 [1/0] and O 10.1.0.0/22 [110/2]. Which is used for 10.1.1.9?',
    options: { A: 'The OSPF route, learned dynamically', B: 'Both, because the prefixes match', C: 'The static route, lower AD', D: 'Neither; the router drops it' },
    answer: 'C',
    explain: {
      A: 'Being learned dynamically doesn\'t make a route preferred; for the same prefix, AD decides.',
      B: 'Equal prefixes from different sources are settled by AD, not shared.',
      C: 'Correct. Same prefix, so administrative distance decides: 1 beats 110.',
      D: 'Both routes match, so the packet is forwarded.',
    },
    page: 'route-selection',
  },
  {
    q: 'Which route source has the lowest administrative distance?',
    options: { A: 'Static route', B: 'eBGP route', C: 'Connected network', D: 'EIGRP internal route' },
    answer: 'C',
    explain: {
      A: 'Static routes are 1.',
      B: 'eBGP is 20.',
      C: 'Correct. Directly connected networks are 0: the router trusts them most.',
      D: 'EIGRP internal is 90.',
    },
    page: 'route-selection',
  },
  {
    type: 'multi',
    q: 'Which TWO statements about PAT are true?',
    options: { A: 'Many inside devices share one outside address', B: 'Each device needs its own public address', C: 'Conversations are told apart by port number', D: 'It lets the internet start connections inward' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. That\'s the "overload" in NAT overload.',
      B: 'That describes static or dynamic NAT.',
      C: 'Correct. The translation table maps inside address and port to outside port.',
      D: 'Inbound connections need port forwarding.',
    },
    page: 'nat-pat',
  },
  {
    q: 'A company has a pool of 10 public addresses; each active inside device borrows one of its own. What is this?',
    options: { A: 'Static NAT', B: 'PAT', C: 'Port forwarding', D: 'Dynamic NAT' },
    answer: 'D',
    explain: {
      A: 'Static NAT maps one fixed private address to one public address.',
      B: 'PAT shares one address among many by port.',
      C: 'Port forwarding is a fixed inbound rule.',
      D: 'Correct. Up to 10 devices at a time each borrow an address from the pool.',
    },
    page: 'nat-pat',
  },
  {
    q: 'In HSRP, what happens when the standby router stops hearing hellos from the active router?',
    options: { A: 'Hosts switch to a new gateway address', B: 'The standby takes over the virtual IP', C: 'Both routers answer for the virtual IP', D: 'The hosts\' traffic waits for a reboot' },
    answer: 'B',
    explain: {
      A: 'Hosts keep the same gateway address; that\'s the point.',
      B: 'Correct. The standby becomes active and owns the virtual IP and MAC.',
      C: 'Only one router is active at a time in HSRP.',
      D: 'Failover happens within seconds, without a reboot.',
    },
    page: 'fhrp',
  },
  {
    q: 'Where else, besides FHRPs, do you find a virtual IP (VIP)?',
    options: { A: 'On a load balancer fronting servers', B: 'In an OSPF router\'s router ID', C: 'In a NAT translation table entry', D: 'On a switch access port\'s settings' },
    answer: 'A',
    explain: {
      A: 'Correct. Clients connect to the load balancer\'s VIP, which hands traffic to a healthy server.',
      B: 'A router ID identifies a router; it isn\'t a shared service address.',
      C: 'NAT addresses belong to real interfaces or pools.',
      D: 'Access ports have no IP address at all.',
    },
    page: 'fhrp',
  },
  {
    q: 'Which GLBP feature sets it apart from HSRP and VRRP?',
    options: { A: 'It is an open, multivendor standard', B: 'It uses no virtual IP address', C: 'It needs no hello messages at all', D: 'It spreads traffic across routers' },
    answer: 'D',
    explain: {
      A: 'GLBP is Cisco\'s.',
      B: 'GLBP also uses a virtual IP.',
      C: 'GLBP routers exchange hellos too.',
      D: 'Correct. Several routers forward for the same virtual IP instead of one sitting idle.',
    },
    page: 'fhrp',
  },
  {
    q: 'StaffPC in VLAN 10 pings LabPC in VLAN 30 through router on a stick. How does the packet travel?',
    options: { A: 'Straight across the switch between ports', B: 'Up the trunk and back down the same trunk', C: 'Through two separate router cables', D: 'Through the switch\'s own SVI' },
    answer: 'B',
    explain: {
      A: 'Different VLANs can\'t talk without routing.',
      B: 'Correct. It arrives on G0/0.10 and leaves on G0/0.30 over the same cable.',
      C: 'Router on a stick uses one cable.',
      D: 'SVIs belong to layer 3 switch designs (chapter 2.2).',
    },
    page: 'subinterfaces',
  },
  {
    type: 'matching',
    q: 'Match each administrative distance to its source.',
    terms: ['0', '1', '90', '110'],
    defs: ['Connected interface', 'Static route', 'EIGRP (internal)', 'OSPF'],
    why: 'Connected 0, static 1, EIGRP 90, OSPF 110: lower means more trusted.',
    page: 'route-selection',
  },
  {
    q: 'Which is NOT a reason to choose a dynamic routing protocol over static routes?',
    options: { A: 'It reroutes around failures by itself', B: 'It learns about new networks automatically', C: 'It scales to many routers and networks', D: 'It removes routing traffic from links' },
    answer: 'D',
    explain: {
      A: 'Adapting to failures is a key reason.',
      B: 'Learning networks automatically is a key reason.',
      C: 'Scaling is a key reason.',
      D: 'Correct. Routing protocols add hello and update traffic; static routes add none.',
    },
    page: 'dynamic-routing',
  },
]
