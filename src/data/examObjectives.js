// Official exam sub-objective lists, keyed by cert → domain key → [{ id, title, provisional? }].
// Domain keys match src/data/examVersions.js (and question_templates.domain), so one cert can hold
// several blueprints side by side: CCNA v1.1 + v2.0, Network+ N10-009, Security+ SY0-701 + SY0-801.
// `provisional: true` = topic confirmed in scope but the official number/wording wasn't available
// (cisco.com/comptia.org PDFs couldn't be fetched, 2026-12-02) — replace when the PDFs are loaded.
// Used to (a) target UNCOVERED sub-objectives during generation and (b) show coverage.

export const EXAM_OBJECTIVES = {
  ccna: {
    '1.0 Network Fundamentals': [
      { id: '1.1', title: 'Role/function of network components (routers, L2/L3 switches, firewalls, IPS, APs, WLC, endpoints, servers, PoE)' },
      { id: '1.2', title: 'Network topology architectures (2-tier, 3-tier, spine-leaf, WAN, SOHO, on-prem/cloud)' },
      { id: '1.3', title: 'Physical interface and cabling types (fiber single/multimode, copper)' },
      { id: '1.4', title: 'Identify interface and cable issues (collisions, errors, duplex/speed mismatch)' },
      { id: '1.5', title: 'Compare TCP to UDP' },
      { id: '1.6', title: 'Configure and verify IPv4 addressing and subnetting' },
      { id: '1.7', title: 'Describe private IPv4 addressing' },
      { id: '1.8', title: 'Configure and verify IPv6 addressing and prefix' },
      { id: '1.9', title: 'IPv6 address types (GUA, ULA, link-local, anycast, multicast, EUI-64)' },
      { id: '1.10', title: 'Verify IP parameters for client OS (Windows/Mac/Linux)' },
      { id: '1.11', title: 'Wireless principles (nonoverlapping channels, SSID, RF, encryption)' },
      { id: '1.12', title: 'Virtualization fundamentals (VMs, containers, VRF)' },
      { id: '1.13', title: 'Switching concepts (MAC learning/aging, frame switching, flooding)' },
    ],
    '2.0 Network Access': [
      { id: '2.1', title: 'Configure and verify VLANs across multiple switches (access ports, default VLAN)' },
      { id: '2.2', title: 'Configure and verify interswitch connectivity (trunk ports, 802.1Q, native VLAN)' },
      { id: '2.3', title: 'Configure and verify L2 discovery protocols (CDP, LLDP)' },
      { id: '2.4', title: 'Configure and verify EtherChannel (LACP)' },
      { id: '2.5', title: 'Rapid PVST+ Spanning Tree (root election, port states/roles, PortFast, guards)' },
      { id: '2.6', title: 'Cisco wireless architectures and AP modes' },
      { id: '2.7', title: 'Physical infrastructure connections of WLAN components' },
      { id: '2.8', title: 'AP and WLC management access connections' },
      { id: '2.9', title: 'Interpret wireless LAN GUI config for client connectivity (WLAN, security, QoS)' },
    ],
    '3.0 IP Connectivity': [
      { id: '3.1', title: 'Interpret routing table components (code, prefix, mask, next hop, AD, metric, gateway of last resort)' },
      { id: '3.2', title: 'How a router makes a forwarding decision (longest match, AD, metric)' },
      { id: '3.3', title: 'Configure and verify IPv4/IPv6 static routing (default, network, host, floating)' },
      { id: '3.4', title: 'Configure and verify single-area OSPFv2 (adjacencies, P2P/broadcast, router ID)' },
      { id: '3.5', title: 'Purpose and function of first hop redundancy protocols (FHRP)' },
    ],
    '4.0 IP Services': [
      { id: '4.1', title: 'Configure and verify inside source NAT (static and pools)' },
      { id: '4.2', title: 'Configure and verify NTP (client and server mode)' },
      { id: '4.3', title: 'Role of DHCP and DNS' },
      { id: '4.4', title: 'Function of SNMP in network operations' },
      { id: '4.5', title: 'Syslog features (facilities and severity levels)' },
      { id: '4.6', title: 'Configure and verify DHCP client and relay' },
      { id: '4.7', title: 'Per-hop behavior for QoS (classification, marking, queuing, policing, shaping)' },
      { id: '4.8', title: 'Configure network devices for remote access using SSH' },
      { id: '4.9', title: 'Capabilities and functions of TFTP/FTP' },
    ],
    '5.0 Security Fundamentals': [
      { id: '5.1', title: 'Key security concepts (threats, vulnerabilities, exploits, mitigation)' },
      { id: '5.2', title: 'Security program elements (awareness, training, physical access control)' },
      { id: '5.3', title: 'Configure and verify device access control using local passwords' },
      { id: '5.4', title: 'Password policy elements (management, complexity, MFA, certificates, biometrics)' },
      { id: '5.5', title: 'IPsec remote-access and site-to-site VPNs' },
      { id: '5.6', title: 'Configure and verify access control lists' },
      { id: '5.7', title: 'Configure and verify L2 security (DHCP snooping, DAI, port security)' },
      { id: '5.8', title: 'Compare authentication, authorization, and accounting (AAA)' },
      { id: '5.9', title: 'Wireless security protocols (WPA, WPA2, WPA3)' },
      { id: '5.10', title: 'Configure and verify WLAN with WPA2 PSK using the GUI' },
    ],
    '6.0 Automation & Programmability': [
      { id: '6.1', title: 'How automation impacts network management' },
      { id: '6.2', title: 'Compare traditional vs controller-based networking' },
      { id: '6.3', title: 'Controller-based / SDN architecture (overlay/underlay/fabric, control vs data plane, NB/SB APIs)' },
      { id: '6.4', title: 'AI and machine learning in network operations' },
      { id: '6.5', title: 'Characteristics of REST-based APIs (CRUD, HTTP verbs, data encoding)' },
      { id: '6.6', title: 'Configuration management mechanisms (Ansible, Terraform)' },
      { id: '6.7', title: 'Interpret JSON-encoded data' },
    ],
    // ── CCNA 200-301 v2.0 (from 2027-02-03). Numbered items confirmed from Cisco's v2.0 exam topics. ──
    '1.0 Network Infrastructure and Connectivity': [
      { id: '1.1', title: 'Diagnose interface and cable issues (copper/fiber, cable types, duplex and speed mismatch, errors)' },
      { id: '1.2', title: 'Describe the role of hypervisors, virtual machines, and containers' },
      { id: '1.6', title: 'Troubleshoot wired and wireless client connectivity' },
      { id: '1.7', title: 'Troubleshoot DHCPv4 client, server, and relay on Cisco IOS devices' },
      { id: '1.P1', title: 'IPv4 addressing and subnetting (configure, verify, private ranges)', provisional: true },
      { id: '1.P2', title: 'IPv6 addressing, prefixes and address types (GUA, ULA, link-local, EUI-64)', provisional: true },
      { id: '1.P3', title: 'Wireless principles (channels, SSID, RF, encryption)', provisional: true },
      { id: '1.P4', title: 'Network components and topology architectures', provisional: true },
    ],
    '2.0 Switching and Network Access': [
      { id: '2.1', title: 'Configure switch-to-switch and switch-to-router connectivity (L2/L3 physical interfaces, 802.1Q trunks, LACP EtherChannel, SVIs)' },
      { id: '2.3', title: 'Validate network documentation using CDP and LLDP' },
      { id: '2.4', title: 'Perform basic Layer 2/Layer 3 troubleshooting using show commands' },
      { id: '2.P1', title: 'VLANs across multiple switches (access ports, native VLAN)', provisional: true },
      { id: '2.P2', title: 'Rapid PVST+ spanning tree (root election, port roles/states, PortFast, BPDU guard)', provisional: true },
      { id: '2.P3', title: 'Wireless architectures, AP modes and WLC management', provisional: true },
    ],
    '3.0 IP Routing': [
      { id: '3.2', title: 'Troubleshoot IPv4 and IPv6 static routing (default, network, host, floating)' },
      { id: '3.4', title: 'Interpret the operational status of first hop redundancy protocols (HSRP and VRRP)' },
      { id: '3.P1', title: 'Interpret the routing table and how a router makes a forwarding decision (longest match, AD, metric)', provisional: true },
      { id: '3.P2', title: 'Single-area OSPFv2 and OSPFv3 (neighbors, network types, router ID, DR/BDR)', provisional: true },
    ],
    '4.0 Network Services and Security': [
      { id: '4.1', title: 'Configure local usernames and AAA client settings (TACACS+ and RADIUS) for device management' },
      { id: '4.P1', title: 'NAT/PAT (static, dynamic, overload) — configure and verify', provisional: true },
      { id: '4.P2', title: 'Access control lists (standard and extended IPv4)', provisional: true },
      { id: '4.P3', title: 'Layer 2 security (port security, DHCP snooping, dynamic ARP inspection)', provisional: true },
      { id: '4.P4', title: 'Network services (NTP, DNS, SSH remote access, TFTP/FTP)', provisional: true },
      { id: '4.P5', title: 'Wireless and VPN security concepts (WPA2/WPA3, site-to-site and remote-access VPN)', provisional: true },
    ],
    '5.0 AI, and Network Operations and Management': [
      { id: '5.1', title: 'Describe the role of agentic AI in network operations' },
      { id: '5.2', title: 'Select an appropriate generative AI prompt for a network operations task' },
      { id: '5.3', title: 'Compare network management approaches' },
      { id: '5.4', title: 'Describe the function of SNMP in network operations' },
      { id: '5.5', title: 'Use configuration management (Ansible) to execute commands' },
      { id: '5.6', title: 'Interpret syslog message content, severity levels, and facilities' },
    ],
  },
  'network-plus': {
    '1.0 Networking Concepts': [
      { id: '1.1', title: 'Explain concepts related to the OSI reference model (layers 1–7)' },
      { id: '1.2', title: 'Compare and contrast networking appliances, applications, and functions (physical/virtual router, switch, firewall, IDS/IPS, load balancer, proxy, NAS, SAN, wireless AP + controller; CDN; VPN, QoS, TTL)' },
      { id: '1.3', title: 'Summarize cloud concepts and connectivity options (NFV, VPC, network security groups/lists, internet + NAT gateways, VPN/Direct Connect, public/private/hybrid, SaaS/IaaS/PaaS, scalability, elasticity, multitenancy)' },
      { id: '1.4', title: 'Explain common networking ports, protocols, services, and traffic types (FTP 20/21 … SIP 5060/5061; ICMP, TCP, UDP, GRE, IPSec AH/ESP/IKE; unicast, multicast, anycast, broadcast)' },
      { id: '1.5', title: 'Compare and contrast transmission media and transceivers (802.11, cellular, satellite; 802.3, single-mode vs multimode fiber, DAC/twinax, coax, cable speeds, plenum; Ethernet/Fibre Channel, SFP/QSFP; SC, LC, ST, MPO, RJ11, RJ45, F-type, BNC)' },
      { id: '1.6', title: 'Compare and contrast network topologies, architectures, and types (mesh, hybrid, star/hub and spoke, spine and leaf, point to point, three-tier core/distribution/access, collapsed core, north-south vs east-west traffic)' },
      { id: '1.7', title: 'Given a scenario, use appropriate IPv4 network addressing (public vs private, APIPA, RFC1918, loopback, VLSM, CIDR, classes A–E)' },
      { id: '1.8', title: 'Summarize evolving use cases for modern network environments (SDN/SD-WAN, VXLAN/DCI, zero trust, SASE/SSE, IaC automation + source control, IPv6 exhaustion/tunneling/dual stack/NAT64)' },
    ],
    '2.0 Network Implementation': [
      { id: '2.1', title: 'Explain characteristics of routing technologies (static, dynamic BGP/EIGRP/OSPF, route selection by administrative distance/prefix length/metric, NAT, PAT, FHRP, VIP, subinterfaces)' },
      { id: '2.2', title: 'Given a scenario, configure switching technologies and features (VLAN database, SVI, native/voice VLAN, 802.1Q tagging, link aggregation, speed, duplex, spanning tree, MTU/jumbo frames)' },
      { id: '2.3', title: 'Given a scenario, select and configure wireless devices and technologies (channel width/non-overlapping/802.11h, 2.4/5/6 GHz, band steering, SSID/BSSID/ESSID, mesh/ad hoc/point to point/infrastructure, WPA2/WPA3, captive portals, PSK vs Enterprise, omni vs directional antennas, autonomous vs lightweight AP)' },
      { id: '2.4', title: 'Explain important factors of physical installations (IDF/MDF, rack size, port-side exhaust/intake, patch + fiber distribution panels, lockable, UPS, PDU, power load, voltage, humidity, fire suppression, temperature)' },
    ],
    '3.0 Network Operations': [
      { id: '3.1', title: 'Explain the purpose of organizational processes and procedures (physical/logical, rack, cable and L1–L3 diagrams; asset inventory; IPAM; SLA; wireless survey/heat map; EOL/EOS, patches, decommissioning; change management; production/backup/golden configuration)' },
      { id: '3.2', title: 'Given a scenario, use network monitoring technologies (SNMP traps/MIB/v2c/v3/community strings, flow data, packet capture, baseline + anomaly alerting, syslog/SIEM, API integration, port mirroring; discovery, traffic/performance/availability/configuration monitoring)' },
      { id: '3.3', title: 'Explain disaster recovery (DR) concepts (RPO, RTO, MTTR, MTBF; cold/warm/hot sites; active-active vs active-passive; tabletop exercises, validation tests)' },
      { id: '3.4', title: 'Given a scenario, implement IPv4 and IPv6 network services (DHCP reservations/scope/lease/options/relay/exclusions, SLAAC; DNS, DNSSEC, DoH/DoT, A/AAAA/CNAME/MX/TXT/NS/PTR, forward/reverse zones, authoritative, primary/secondary, recursive, hosts file; NTP, PTP, NTS)' },
      { id: '3.5', title: 'Compare and contrast network access and management methods (site-to-site + client-to-site VPN, clientless, split vs full tunnel; SSH, GUI, API, console; jump box; in-band vs out-of-band)' },
    ],
    '4.0 Network Security': [
      { id: '4.1', title: 'Explain the importance of basic network security concepts (encryption in transit/at rest, PKI/self-signed certs, IAM: MFA, SSO, RADIUS, LDAP, SAML, TACACS+, time-based auth, least privilege, RBAC; geofencing; cameras/locks; honeypot/honeynet; risk, vulnerability, exploit, threat, CIA; data locality, PCI DSS, GDPR; segmentation for IoT/IIoT, SCADA/ICS/OT, guest, BYOD)' },
      { id: '4.2', title: 'Summarize various types of attacks and their impact to the network (DoS/DDoS, VLAN hopping, MAC flooding, ARP poisoning/spoofing, DNS poisoning/spoofing, rogue DHCP/AP, evil twin, on-path, phishing/dumpster diving/shoulder surfing/tailgating, malware)' },
      { id: '4.3', title: 'Given a scenario, apply network security features, defense techniques, and solutions (disable unused ports/services, change default passwords, NAC: port security/802.1X/MAC filtering, key management, ACL/URL/content filtering, trusted vs untrusted zones, screened subnet)' },
    ],
    '5.0 Network Troubleshooting': [
      { id: '5.1', title: 'Explain the troubleshooting methodology (identify the problem, theory of probable cause, test the theory, plan of action, implement or escalate, verify + prevent, document)' },
      { id: '5.2', title: 'Given a scenario, troubleshoot common cabling and physical interface issues (wrong cable type/category, STP vs UTP, crosstalk/interference/attenuation, improper termination, TX/RX transposed; CRC/runts/giants/drops; err-disabled/admin down/suspended; PoE budget/standard; transceiver mismatch/signal strength)' },
      { id: '5.3', title: 'Given a scenario, troubleshoot common issues with network services (STP loops/root bridge/port roles/states, wrong VLAN, ACLs; routing table/default routes; address pool exhaustion; wrong default gateway, duplicate/incorrect IP, wrong subnet mask)' },
      { id: '5.4', title: 'Given a scenario, troubleshoot common performance issues (congestion/contention, bottlenecks, bandwidth/throughput, latency, packet loss, jitter; wireless interference/channel overlap, signal loss, coverage, disassociation, roaming)' },
      { id: '5.5', title: 'Given a scenario, use the appropriate tool or protocol to solve networking issues (protocol analyzer, ping, traceroute/tracert, nslookup, tcpdump, dig, netstat, ip/ifconfig/ipconfig, arp, Nmap, LLDP/CDP, speed tester; toner, cable tester, taps, Wi-Fi analyzer, visual fault locator; show mac-address-table/route/interface/config/arp/vlan/power)' },
    ],
  },
  'security-plus': {
    '1.0 General Security Concepts': [
      { id: '1.1', title: 'Compare security control categories (technical/managerial/operational/physical) and types (preventive, deterrent, detective, corrective, compensating, directive)' },
      { id: '1.2', title: 'Fundamental security concepts (CIA, AAA, gap analysis, zero trust, physical security, deception/honeypots)' },
      { id: '1.3', title: 'Importance of change management processes' },
      { id: '1.4', title: 'Cryptographic solutions (PKI, symmetric/asymmetric, key exchange, hashing/salting, signatures, certificates, obfuscation, tokenization)' },
    ],
    '2.0 Threats, Vulnerabilities & Mitigations': [
      { id: '2.1', title: 'Threat actors and motivations' },
      { id: '2.2', title: 'Threat vectors and attack surfaces (message/image/file/voice, removable device, unsecure networks, default creds, supply chain, social engineering)' },
      { id: '2.3', title: 'Types of vulnerabilities (application, OS, web, hardware, cloud, virtualization, supply chain, cryptographic, misconfiguration, zero-day)' },
      { id: '2.4', title: 'Indicators of malicious activity (malware, physical, network, application, cryptographic, password attacks)' },
      { id: '2.5', title: 'Mitigation techniques (segmentation, access control, isolation, patching, encryption, monitoring, least privilege, hardening)' },
    ],
    '3.0 Security Architecture': [
      { id: '3.1', title: 'Security implications of architecture models (cloud, IaC, serverless, microservices, on-prem, virtualization, IoT, ICS/SCADA, RTOS, embedded)' },
      { id: '3.2', title: 'Apply security principles to enterprise infrastructure (device placement, security zones, failure modes, port security, firewall types, secure comms/VPN)' },
      { id: '3.3', title: 'Data protection (types, classifications, states, sovereignty; encryption, hashing, masking, tokenization, obfuscation, segmentation)' },
      { id: '3.4', title: 'Resilience and recovery (HA, site considerations, platform diversity, multicloud, continuity, capacity planning, testing, backups, power)' },
    ],
    '4.0 Security Operations': [
      { id: '4.1', title: 'Apply security techniques to computing resources (secure baselines, hardening, wireless/mobile, WPA3, sandboxing)' },
      { id: '4.2', title: 'Security implications of asset management (hardware/software/data)' },
      { id: '4.3', title: 'Vulnerability management (identification, analysis, response/remediation, validation, reporting)' },
      { id: '4.4', title: 'Alerting and monitoring (SIEM/SCAP/SNMP/NetFlow; aggregation, alerting, scanning, reporting, archiving)' },
      { id: '4.5', title: 'Enterprise security capabilities (firewall, IDS/IPS, web/DNS filter, email security DKIM/SPF/DMARC, DLP, NAC, EDR/XDR, UBA)' },
      { id: '4.6', title: 'Identity and access management (provisioning, federation, SSO, LDAP, OAuth, SAML, RBAC/ABAC/MAC/DAC, MFA, PAM)' },
      { id: '4.7', title: 'Automation and orchestration for secure operations' },
      { id: '4.8', title: 'Incident response (process, training, testing, root cause analysis, threat hunting, digital forensics)' },
      { id: '4.9', title: 'Use data sources to support an investigation (logs, dashboards, packet captures, vulnerability scans)' },
    ],
    '5.0 Security Program Management & Oversight': [
      { id: '5.1', title: 'Security governance (guidelines, policies, standards, procedures, roles, monitoring/revision)' },
      { id: '5.2', title: 'Risk management process (identification, assessment, analysis, register, tolerance/appetite, strategies, BIA)' },
      { id: '5.3', title: 'Third-party risk (vendor assessment/selection, agreements SLA/MOA/MOU/MSA/BPA/NDA, monitoring)' },
      { id: '5.4', title: 'Security compliance (reporting, monitoring, attestation, privacy, legal consequences)' },
      { id: '5.5', title: 'Audits and assessments (attestation, internal, external, penetration testing)' },
      { id: '5.6', title: 'Security awareness practices (phishing, anomalous behavior, user training, reporting/monitoring)' },
    ],
  },
}

// Security+ SY0-801 (V8, launched 2026-11-17): domains 1.0/3.0/4.0 keep their V7 keys and lists; the two
// renamed domains carry the V7 objectives (provisional until the V8 PDF is loaded) plus V8's new AI-risk objective.
{
  const sec = EXAM_OBJECTIVES['security-plus']
  const carry = items => items.map(o => ({ ...o, provisional: true }))
  sec['2.0 Threats, Vulnerabilities, and Attacks'] = [
    ...carry(sec['2.0 Threats, Vulnerabilities & Mitigations']),
    { id: '2.AI', title: 'Explain the security risks associated with artificial intelligence (prompt injection, data poisoning, model theft, AI-enabled attacks)', provisional: true },
  ]
  sec['5.0 Security Program Management and Oversight'] = carry(sec['5.0 Security Program Management & Oversight'])
}

export function objectivesFor(cert, domain) {
  return EXAM_OBJECTIVES[cert]?.[domain] ?? []
}
