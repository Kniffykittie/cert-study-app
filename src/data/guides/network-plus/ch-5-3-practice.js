// Practice for chapter 5.3 (Network Service Issues). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'A PC can reach devices in its own subnet but nothing in other subnets. What is the most likely cause?',
    options: { A: 'An exhausted DHCP pool', B: 'A wrong default gateway', C: 'A switching loop on the VLAN', D: 'A port that isn\'t forwarding yet' },
    answer: 'B',
    explain: {
      A: 'With an exhausted pool, the PC wouldn\'t have a working address at all.',
      B: 'Correct. Same-subnet traffic doesn\'t use the gateway; everything else does.',
      C: 'A loop slows or stops the whole VLAN, including same-subnet traffic.',
      D: 'A port that isn\'t forwarding passes no traffic at all.',
    },
    page: 'default-routes',
  },
  {
    q: 'How is the spanning tree root bridge chosen?',
    options: { A: 'The switch with the most ports', B: 'The switch that was configured and powered on first', C: 'The lowest bridge ID: priority, then MAC', D: 'The switch nearest the internet' },
    answer: 'C',
    explain: {
      A: 'Port count plays no part.',
      B: 'Configuration order doesn\'t matter.',
      C: 'Correct. The lowest priority wins; on a tie, the lowest MAC address.',
      D: 'Spanning tree knows nothing about the internet.',
    },
    page: 'stp-root',
  },
  {
    q: 'New laptops get 169.254 addresses, but devices that connected earlier still work. What is the most likely cause?',
    options: { A: 'Address pool exhaustion', B: 'A routing loop', C: 'A missing default route', D: 'A native VLAN mismatch' },
    answer: 'A',
    explain: {
      A: 'Correct. The scope is full: existing leases keep working, new requests get nothing.',
      B: 'A routing loop doesn\'t stop DHCP handing out addresses.',
      C: 'A default route affects internet access, not address assignment.',
      D: 'That would affect devices regardless of when they connected.',
    },
    page: 'pool-exhaustion',
  },
  {
    q: 'Which log message points most directly to a layer 2 loop?',
    options: { A: 'Gateway of last resort is not set', B: 'An IP address conflict was detected on Vlan10', C: 'Destination net unreachable', D: 'A host is flapping between two ports' },
    answer: 'D',
    explain: {
      A: 'That\'s a routing table line about a missing default route.',
      B: 'That points to a duplicate IP address.',
      C: 'That points to a missing route.',
      D: 'Correct. MAC flapping between two ports is the classic sign of a loop.',
    },
    page: 'stp-loops',
  },
  {
    q: 'A ping to a server works, but the web application on it fails. Which is a likely cause?',
    options: { A: 'A wrong subnet mask on the client', B: 'An ACL blocking the web port', C: 'A switching loop', D: 'An exhausted DHCP pool' },
    answer: 'B',
    explain: {
      A: 'A wrong mask would usually break the ping too.',
      B: 'Correct. ACLs can permit ICMP and still deny the application\'s port.',
      C: 'A loop would break the ping as well.',
      D: 'The client already has a working address.',
    },
    page: 'acls',
  },
]

export const CHECKS = {
  'services-intro': [
    {
      q: 'A user can reach other subnets but not the internet. Where should the technician look?',
      options: { A: 'The user\'s subnet mask and IP address', B: 'The DHCP pool', C: 'A default route along the path', D: 'Spanning tree port states' },
      answer: 'C',
      explain: {
        A: 'Other subnets work, so the mask and gateway are fine.',
        B: 'The user already has a working address.',
        C: 'Correct. Internal routes work; the route of last resort is missing or wrong somewhere.',
        D: 'Spanning tree problems would break internal traffic too.',
      },
    },
  ],
  'stp-loops': [
    {
      q: 'What should a technician do first when MAC flap messages show a storm between Fa0/2 and Fa0/3?',
      options: { A: 'Reload every switch in the building', B: 'Change the VLAN\'s subnet mask', C: 'Shut or unplug one of the two ports', D: 'Raise the DHCP lease time' },
      answer: 'C',
      explain: {
        A: 'Reloading spreads the outage and the loop returns when they come back.',
        B: 'Addressing has nothing to do with a layer 2 loop.',
        C: 'Correct. Breaking one side of the loop stops the storm within seconds.',
        D: 'Leases don\'t affect a loop.',
      },
    },
    {
      q: 'Which feature shuts a desk port as soon as a switch connected to it sends spanning tree messages?',
      options: { A: 'Root guard', B: 'BPDU guard', C: 'PortFast', D: 'DHCP snooping' },
      answer: 'B',
      explain: {
        A: 'Root guard blocks a port that offers a better root, not any switch.',
        B: 'Correct. BPDU guard err-disables an access port that receives a BPDU.',
        C: 'PortFast only skips the listening and learning delay.',
        D: 'DHCP snooping filters DHCP server messages.',
      },
    },
  ],
  'stp-root': [
    {
      q: 'Every switch in a building is left at the default STP priority. Which becomes root?',
      options: { A: 'The switch with the lowest MAC address', B: 'The newest switch with the fastest uplinks', C: 'The switch with the most VLANs', D: 'The switch nearest the routers' },
      answer: 'A',
      explain: {
        A: 'Correct. With equal priorities, the lowest MAC address wins, often the oldest switch.',
        B: 'Speed and age aren\'t compared directly.',
        C: 'VLAN count doesn\'t matter.',
        D: 'Location isn\'t part of the election.',
      },
    },
    {
      q: 'Which feature stops a newly connected access switch from becoming the root bridge?',
      options: { A: 'Root guard on ports facing access switches', B: 'PortFast and BPDU filter on all the uplinks', C: 'A longer DHCP lease', D: 'A floating static route' },
      answer: 'A',
      explain: {
        A: 'Correct. Root guard blocks a port if a better BPDU arrives on it.',
        B: 'PortFast on uplinks is risky and doesn\'t protect the root.',
        C: 'DHCP has nothing to do with spanning tree.',
        D: 'Routing doesn\'t affect the layer 2 election.',
      },
    },
  ],
  'stp-roles-states': [
    {
      q: 'show spanning-tree lists an uplink as "Altn BLK". What does that mean?',
      options: { A: 'The port has a cable fault and is down', B: 'It is a redundant path held in reserve', C: 'It has been err-disabled', D: 'It is in the wrong VLAN' },
      answer: 'B',
      explain: {
        A: 'A cable fault shows as down, not alternate.',
        B: 'Correct. An alternate port blocks by design and takes over if the root port fails.',
        C: 'Err-disabled is a separate status.',
        D: 'VLAN assignment doesn\'t create an alternate role.',
      },
    },
    {
      q: 'Which classic STP state lets a port learn MAC addresses but not yet forward traffic?',
      options: { A: 'Blocking', B: 'Listening', C: 'Forwarding', D: 'Learning' },
      answer: 'D',
      explain: {
        A: 'Blocking neither forwards nor learns.',
        B: 'Listening takes part in the election but doesn\'t learn MACs yet.',
        C: 'Forwarding also forwards traffic.',
        D: 'Correct. Learning fills the MAC table before forwarding starts.',
      },
    },
  ],
  'vlan-assignment': [
    {
      q: 'show interfaces fa0/5 switchport says "Access Mode VLAN: 30 (Inactive)". What is wrong?',
      options: { A: 'The cable is unplugged at the wall jack', B: 'The port is a trunk', C: 'VLAN 30 doesn\'t exist on this switch', D: 'Port security has shut it' },
      answer: 'C',
      explain: {
        A: 'An unplugged cable shows notconnect, not an inactive VLAN.',
        B: 'The output says access mode.',
        C: 'Correct. A port assigned to a VLAN that isn\'t in the VLAN database passes no traffic.',
        D: 'That would show err-disabled.',
      },
    },
    {
      q: 'A new PC gets 10.61.10.141 instead of the exam-room subnet 10.61.20.x. What is the likely cause?',
      options: { A: 'A duplicate IP address', B: 'An exhausted DHCP pool', C: 'A missing default route on the router', D: 'Its port is in the staff VLAN' },
      answer: 'D',
      explain: {
        A: 'A duplicate would still be in the right subnet.',
        B: 'Exhaustion gives APIPA, not another subnet\'s address.',
        C: 'Routes don\'t decide which scope answers.',
        D: 'Correct. The port is in the wrong VLAN, so the wrong DHCP scope answers.',
      },
    },
  ],
  acls: [
    {
      q: 'Which command shows which line of an ACL is matching traffic?',
      options: { A: 'show access-lists', B: 'show vlan brief', C: 'show spanning-tree', D: 'show ip dhcp binding' },
      answer: 'A',
      explain: {
        A: 'Correct. Each line\'s match counter rises as traffic hits it.',
        B: 'That lists VLANs and ports.',
        C: 'That shows spanning tree roles and states.',
        D: 'That lists DHCP leases.',
      },
    },
    {
      q: 'An ACL meant to block one host contains only "deny host 10.61.10.50". What happens to everyone else?',
      options: { A: 'Everyone else is permitted by default', B: 'Only TCP traffic is blocked', C: 'The ACL is ignored until it has a permit', D: 'They are blocked by the implicit deny' },
      answer: 'D',
      explain: {
        A: 'ACLs end with an implicit deny, not a permit.',
        B: 'The deny covers all IP traffic from that host; others hit the implicit deny.',
        C: 'The ACL is applied as written.',
        D: 'Correct. Without a permit line, every other packet falls to the implicit deny.',
      },
    },
  ],
  'routing-table': [
    {
      q: 'tracert shows 10.61.99.6, 10.61.99.5, 10.61.99.6, 10.61.99.5 … until it times out. What is the problem?',
      options: { A: 'A missing default gateway on the PC', B: 'A routing loop between two routers', C: 'A duplicate IP address', D: 'An exhausted DHCP pool' },
      answer: 'B',
      explain: {
        A: 'A wrong gateway would fail at the first hop.',
        B: 'Correct. Each router points to the other, so packets bounce until their TTL runs out.',
        C: 'A duplicate IP gives intermittent reachability, not repeating hops.',
        D: 'The host already has an address.',
      },
    },
    {
      q: 'A router has routes to 172.16.50.0/24 and 172.16.50.0/25. Which is used for 172.16.50.10?',
      options: { A: 'The /24, because it was added to the table first', B: 'Both, in turn', C: 'The /25, the longest matching prefix', D: 'Whichever has the lower metric' },
      answer: 'C',
      explain: {
        A: 'The order routes were added doesn\'t matter.',
        B: 'Load sharing only happens between equal routes.',
        C: 'Correct. Longest prefix match wins before distance or metric are compared.',
        D: 'Metric only matters between routes of the same prefix length.',
      },
    },
  ],
  'default-routes': [
    {
      q: 'show ip route says "Gateway of last resort is not set". What will users notice?',
      options: { A: 'Nothing on the local VLAN works any more, even printing', B: 'DHCP stops working everywhere', C: 'Spanning tree recalculates', D: 'Destinations with no route, like the internet, fail' },
      answer: 'D',
      explain: {
        A: 'Local traffic doesn\'t need a default route.',
        B: 'DHCP doesn\'t depend on the default route.',
        C: 'Routing doesn\'t affect spanning tree.',
        D: 'Correct. With no default route, anything without a specific route is dropped.',
      },
    },
    {
      q: 'With HSRP in place, which address should hosts use as their default gateway?',
      options: { A: 'The active router\'s own interface address', B: 'The standby router\'s address', C: 'The virtual IP shared by the routers', D: 'The DHCP server\'s address' },
      answer: 'C',
      explain: {
        A: 'If the active router fails, hosts pointing at its own address lose their gateway.',
        B: 'The standby isn\'t forwarding until failover.',
        C: 'Correct. The virtual IP moves to whichever router is active.',
        D: 'The DHCP server isn\'t a router.',
      },
    },
  ],
  'ip-mask': [
    {
      q: 'A host is set to 10.61.10.120 with mask 255.255.0.0 on a /24 network, and the router doesn\'t use proxy ARP. What fails?',
      options: { A: 'Reaching hosts in other 10.61.x.x subnets', B: 'Reaching hosts in its own /24', C: 'Reaching internet sites through the gateway', D: 'Getting a link light' },
      answer: 'A',
      explain: {
        A: 'Correct. They look local with a /16, so the host ARPs for them directly and gets no answer.',
        B: 'Its own /24 is inside the /16, so those still work.',
        C: 'Internet addresses are outside the /16, so they still go to the gateway.',
        D: 'The mask has nothing to do with layer 1.',
      },
    },
    {
      q: 'Two devices drop off the network at random times, and a neighbour\'s ARP cache shows one IP with two different MACs. What is the cause?',
      options: { A: 'A wrong subnet mask', B: 'A missing default route', C: 'A duplicate IP address', D: 'A spanning tree recalculation' },
      answer: 'C',
      explain: {
        A: 'A wrong mask fails consistently, not at random.',
        B: 'A missing default route wouldn\'t change ARP entries.',
        C: 'Correct. Two devices answer ARP for the same address, so traffic swaps between them.',
        D: 'STP changes don\'t make one IP map to two MACs.',
      },
    },
  ],
  'pool-exhaustion': [
    {
      q: 'A guest network\'s scope fills up every weekend. Which change helps most?',
      options: { A: 'A shorter lease time on the guest scope', B: 'A longer lease time', C: 'Turning off DHCP snooping', D: 'Setting the guest network gateway to .254 instead' },
      answer: 'A',
      explain: {
        A: 'Correct. Short leases return visitors\' addresses to the pool soon after they leave.',
        B: 'Longer leases keep addresses tied up even longer.',
        C: 'Snooping protects the pool; turning it off helps attackers.',
        D: 'The gateway doesn\'t affect how many addresses are free.',
      },
    },
  ],
  compare: [
    {
      type: 'matching',
      q: 'Match each symptom to its most likely cause.',
      terms: ['Only new devices get 169.254 addresses', 'One PC reaches only its own subnet', 'Whole VLAN slows; MAC flap messages', 'Device gets another department\'s subnet'],
      defs: ['Address pool exhaustion', 'Incorrect default gateway', 'Network loop', 'Incorrect VLAN assignment'],
      why: 'Exhaustion hits only new clients; a wrong gateway keeps traffic in the subnet; MAC flapping means a loop; another department\'s subnet means the port is in their VLAN.',
    },
  ],
}

export const QUIZ = [
  {
    q: 'At 2 p.m. every PC on one floor slows to a crawl, link lights blink together, and the switch log shows MAC flapping between two ports. What is happening?',
    options: { A: 'A layer 2 loop causing a broadcast storm', B: 'An exhausted DHCP pool', C: 'A missing default route', D: 'A duplicate IP address on one of the floor PCs' },
    answer: 'A',
    explain: {
      A: 'Correct. A loop makes broadcasts circulate and MACs flap between the two looped ports.',
      B: 'Exhaustion affects new clients only and doesn\'t slow the VLAN.',
      C: 'A missing default route doesn\'t slow local traffic.',
      D: 'A duplicate affects two devices, not the whole floor.',
    },
    page: 'stp-loops',
  },
  {
    q: 'Which TWO actions prevent, or limit the damage from, loops caused by users patching wall jacks together?',
    type: 'multi',
    options: { A: 'BPDU guard on access ports', B: 'Disabling spanning tree on access ports', C: 'Storm control on access ports', D: 'Longer DHCP leases' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. A port that receives a BPDU is shut, stopping the loop.',
      B: 'Disabling spanning tree removes the loop protection.',
      C: 'Correct. Storm control caps broadcast traffic on the port, so a loop can\'t flood the whole VLAN.',
      D: 'Leases have nothing to do with loops.',
    },
    page: 'stp-loops',
  },
  {
    q: 'An old floor switch has the lowest MAC address and every switch uses the default priority. What is the likely effect?',
    options: { A: 'The network can\'t elect any root', B: 'Every port on the old switch goes into blocking state', C: 'DHCP stops working on that floor', D: 'The old switch becomes root, so paths run through it' },
    answer: 'D',
    explain: {
      A: 'A root is always elected; the question is which one.',
      B: 'Only redundant ports block.',
      C: 'Spanning tree doesn\'t control DHCP.',
      D: 'Correct. Equal priorities mean the lowest MAC wins, so the tree is built around the old switch.',
    },
    page: 'stp-root',
  },
  {
    q: 'Every other switch uses the default priority. Which command makes CoreSW the root bridge for VLAN 10?',
    options: { A: 'spanning-tree vlan 10 priority 4096', B: 'spanning-tree portfast', C: 'switchport trunk allowed vlan add 10', D: 'spanning-tree bpduguard enable' },
    answer: 'A',
    explain: {
      A: 'Correct. A priority lower than every other switch\'s makes it win the election, as long as no other switch has a lower priority.',
      B: 'PortFast speeds up access ports; it doesn\'t affect the root.',
      C: 'That adds VLAN 10 to a trunk\'s allowed list.',
      D: 'BPDU guard protects access ports.',
    },
    page: 'stp-root',
  },
  {
    q: 'Every morning, PCs get 169.254 addresses as they boot, but a manual renew a minute later works. What should be configured?',
    options: { A: 'Root guard on the uplinks', B: 'A larger DHCP scope', C: 'PortFast on the access ports', D: 'A default route on the router' },
    answer: 'C',
    explain: {
      A: 'Root guard doesn\'t affect how fast access ports forward.',
      B: 'The renew works, so the scope has addresses.',
      C: 'Correct. Without PortFast, classic STP holds the port for about 30 seconds and the DHCP requests are lost.',
      D: 'Routing doesn\'t affect a PC getting its address.',
    },
    page: 'stp-roles-states',
  },
  {
    q: 'In classic 802.1D spanning tree, what is the order of states a port passes through on its way to forwarding?',
    options: { A: 'Listening, blocking, learning, forwarding', B: 'Blocking, listening, learning, forwarding', C: 'Learning, listening, blocking, forwarding', D: 'Blocking, learning, listening, forwarding' },
    answer: 'B',
    explain: {
      A: 'Blocking comes first.',
      B: 'Correct. Blocking, then listening, then learning, then forwarding.',
      C: 'Learning comes after listening.',
      D: 'Listening comes before learning.',
    },
    page: 'stp-roles-states',
  },
  {
    q: 'Devices in VLAN 20 on an access switch reach nothing beyond that switch; VLAN 10 on the same switch works. What should be checked first?',
    options: { A: 'The subnet masks set on the VLAN 20 PCs', B: 'The router\'s default route to the internet', C: 'The DHCP lease time', D: 'show interfaces trunk: is VLAN 20 allowed?' },
    answer: 'D',
    explain: {
      A: 'Every VLAN 20 device failing together points to something shared.',
      B: 'VLAN 10 reaches beyond the switch, so the router is fine.',
      C: 'Leases don\'t stop forwarding.',
      D: 'Correct. A VLAN missing from the trunk\'s allowed or active list is cut off at that switch.',
    },
    page: 'vlan-assignment',
  },
  {
    q: 'A phone gets a data VLAN address and the PC behind it gets a voice VLAN address. What is wrong?',
    options: { A: 'The voice and data VLANs are swapped on the port', B: 'The DHCP pool is exhausted', C: 'Spanning tree is blocking the phone\'s switch port', D: 'The default gateway is wrong' },
    answer: 'A',
    explain: {
      A: 'Correct. The access VLAN and voice VLAN settings on the port are the wrong way round.',
      B: 'Both devices got addresses.',
      C: 'A blocked port passes no traffic at all.',
      D: 'A gateway doesn\'t decide which subnet a device joins.',
    },
    page: 'vlan-assignment',
  },
  {
    q: 'An ACL applied inbound on a router\'s internet interface is meant to stay there, but it blocks web replies coming back to inside users, though their requests leave fine. Why?',
    options: { A: 'The ACL sits on the wrong interface or faces the wrong direction', B: 'Router ACLs are stateless and need permits for return traffic', C: 'The router has no default route', D: 'The users\' masks are wrong' },
    answer: 'B',
    explain: {
      A: 'It may be on the right interface and direction and still need a return permit.',
      B: 'Correct. A stateless ACL checks replies like any other packet, so they need their own permit (or the established keyword).',
      C: 'The requests reach the server, so routing works.',
      D: 'Wrong masks wouldn\'t let requests out.',
    },
    page: 'acls',
  },
  {
    q: 'After a contractor visit, staff can reach each other but nothing in other VLANs. show ip interface vlan 10 shows "Inbound access list is IOT-IN". What is the fix?',
    options: { A: 'Delete all the VLANs and recreate them from scratch', B: 'Add a default route to the router', C: 'Reboot every staff PC', D: 'Remove IOT-IN from Vlan10 and keep it on Vlan40' },
    answer: 'D',
    explain: {
      A: 'The VLANs are fine; the ACL is on the wrong interface.',
      B: 'Routing isn\'t the problem.',
      C: 'The PCs are fine.',
      D: 'Correct. The camera rules were applied to the staff VLAN by mistake.',
    },
    page: 'acls',
  },
  {
    q: 'A ping from HQ reaches a branch server, which answers, but the replies never arrive back. Each forward hop looks fine. What is likely missing?',
    options: { A: 'A route back to HQ on a router along the return path', B: 'A larger DHCP scope at the branch', C: 'PortFast on the branch server\'s switch port, so it forwards', D: 'Root guard on the branch switch' },
    answer: 'A',
    explain: {
      A: 'Correct. Routing works per direction; the return path needs its own routes.',
      B: 'The server already has an address.',
      C: 'The server\'s port forwards, since it received the ping.',
      D: 'Root guard is a layer 2 protection.',
    },
    page: 'routing-table',
  },
  {
    q: 'A floating static route with administrative distance 250 never takes over when the ISP\'s network fails beyond the first router. Why?',
    options: { A: 'Floating static routes only work alongside OSPF-learned routes', B: 'Its distance should be lower than 1', C: 'The primary stays because the link to its next hop is up', D: 'The router needs a reboot first' },
    answer: 'C',
    explain: {
      A: 'Floating statics work with any primary route.',
      B: 'A lower distance would make it the primary all the time.',
      C: 'Correct. A static route is removed only when its exit interface goes down (or its next hop no longer resolves); the router doesn\'t test the path. Tracking (IP SLA) is needed to remove it.',
      D: 'Routes don\'t need reboots.',
    },
    page: 'routing-table',
  },
  {
    q: 'Users reach every internal network but no internet site. show ip route on the core switch shows no 0.0.0.0/0 entry. What is the fix?',
    options: { A: 'Add a default route towards the internet edge router', B: 'Change every user\'s default gateway to the edge router', C: 'Enable PortFast on the core', D: 'Enlarge the DHCP scope' },
    answer: 'A',
    explain: {
      A: 'Correct. A default route sends everything not in the table towards the edge.',
      B: 'Their gateways work; internal routing succeeds.',
      C: 'PortFast is unrelated to routing.',
      D: 'Addressing works.',
    },
    page: 'default-routes',
  },
  {
    q: 'A reception PC has a static gateway of 10.61.10.254, and nothing answers at that address. What can it still reach?',
    options: { A: 'Nothing at all', B: 'Only internet sites', C: 'Only devices in the other VLANs nearby', D: 'Only devices in its own subnet' },
    answer: 'D',
    explain: {
      A: 'Same-subnet traffic doesn\'t need the gateway.',
      B: 'Internet traffic needs the gateway.',
      C: 'Other VLANs need the gateway too.',
      D: 'Correct. Only local traffic works without a gateway.',
    },
    page: 'default-routes',
  },
  {
    q: 'Which TWO are common causes of a duplicate IP address?',
    type: 'multi',
    options: { A: 'A static address set inside the DHCP range', B: 'A missing default route', C: 'Two DHCP servers handing out the same range', D: 'BPDU guard on access ports' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. DHCP can lease the same address to another device.',
      B: 'Routing doesn\'t assign addresses.',
      C: 'Correct. Each server thinks the address is free.',
      D: 'BPDU guard has nothing to do with addressing.',
    },
    page: 'ip-mask',
  },
  {
    q: 'A host on 10.61.10.0/24 is set to mask 255.255.255.128 with address 10.61.10.120. What happens to traffic for 10.61.10.140 in the same VLAN?',
    options: { A: 'It is dropped by the switch', B: 'It goes directly to the PC after an ARP request first', C: 'It causes a duplicate IP conflict', D: 'It is sent to the gateway because it looks remote' },
    answer: 'D',
    explain: {
      A: 'The switch forwards whatever the host sends.',
      B: 'With a /25, .140 is outside .0–.127, so the host doesn\'t treat it as local.',
      C: 'The addresses are different.',
      D: 'Correct. A mask that\'s too small makes local hosts look remote, so traffic detours through the router.',
    },
    page: 'ip-mask',
  },
  {
    q: 'Why can proxy ARP on a router hide a wrong subnet mask on a host?',
    options: { A: 'It answers ARP for remote hosts, so traffic still flows', B: 'It quietly corrects the host\'s subnet mask setting to match', C: 'It assigns a new DHCP lease', D: 'It blocks the host\'s ARP requests' },
    answer: 'A',
    explain: {
      A: 'Correct. The host thinks it\'s talking directly, but the router quietly forwards the traffic.',
      B: 'Proxy ARP never changes host settings.',
      C: 'Proxy ARP isn\'t DHCP.',
      D: 'It answers them rather than blocking them.',
    },
    page: 'ip-mask',
  },
  {
    q: 'Which command on a Cisco DHCP server shows how many addresses in a pool are leased?',
    options: { A: 'show ip route', B: 'show ip dhcp pool', C: 'show spanning-tree', D: 'show interfaces trunk' },
    answer: 'B',
    explain: {
      A: 'That shows routes.',
      B: 'Correct. It shows each pool\'s total and leased addresses.',
      C: 'That shows spanning tree.',
      D: 'That shows trunk VLANs.',
    },
    page: 'pool-exhaustion',
  },
  {
    q: 'Every client in a VLAN gets 169.254 addresses, including ones that worked yesterday. Which cause is LEAST likely?',
    options: { A: 'The DHCP relay on that VLAN\'s router was removed', B: 'The DHCP server is down', C: 'DHCP snooping is dropping the server\'s offers', D: 'The pool is exhausted' },
    answer: 'D',
    explain: {
      A: 'Without the relay, no client in that VLAN reaches the server.',
      B: 'A down server affects every client renewing.',
      C: 'Snooping blocking offers affects every client.',
      D: 'Correct. Exhaustion leaves clients with existing leases working; here everyone fails.',
    },
    page: 'pool-exhaustion',
  },
  {
    q: 'A DHCP starvation attack fills a scope with fake requests. Which control helps most?',
    options: { A: 'A longer lease time on the scope under attack', B: 'A floating static route to the DHCP server instead', C: 'Root guard on the uplinks', D: 'DHCP snooping with a rate limit on access ports' },
    answer: 'D',
    explain: {
      A: 'Longer leases make the starvation last longer.',
      B: 'Routing doesn\'t stop fake DHCP requests.',
      C: 'Root guard is for spanning tree.',
      D: 'Correct. Rate-limiting DHCP on access ports stops one port flooding requests (port security helps too).',
    },
    page: 'pool-exhaustion',
  },
  {
    type: 'matching',
    q: 'Match each command to what it is best for.',
    terms: ['show spanning-tree vlan 10', 'show interfaces trunk', 'show access-lists', 'ipconfig /all'],
    defs: ['Root bridge, port roles and states', 'VLANs allowed and active on each trunk', 'ACL lines and their match counters', 'A host\'s address, mask, gateway, and DNS'],
    why: 'Each command answers one family of questions: spanning tree, trunks, ACLs, and host settings.',
    page: 'services-intro',
  },
  {
    type: 'ordering',
    q: 'Put these checks for "a PC can\'t reach anything" in a sensible order.',
    items: ['Run ipconfig /all on the PC', 'Ping the default gateway', 'Ping a host in another subnet by IP', 'Look up a name with nslookup'],
    why: 'Start with the PC\'s own settings, then its gateway, then routing beyond it, and only then names.',
    page: 'compare',
  },
]
