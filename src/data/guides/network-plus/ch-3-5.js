// Original study-guide content mapped to the public CompTIA N10-009 exam objectives (objective 3.5).
// Never copy or closely paraphrase a published book's text, structure, figures, or questions.
// Same block types and markup as ch-1-1.js. Page checks, the pre-test, and the chapter quiz live in ch-3-5-practice.js.

const ch_3_5 = {
  id: '3.5',
  title: 'Network Access and Management Methods',
  objective: 'Compare and contrast network access and management methods.',
  minutes: 80,
  summary: 'How people and administrators reach a network from somewhere else: site-to-site VPNs that join whole offices, client-to-site VPNs for one device (clientless or with a client, split or full tunnel), the four ways to manage a device (SSH, GUI, API, and console), jump boxes, and the difference between in-band and out-of-band management.',
  sections: [
    {
      id: 'access-intro',
      heading: 'Reaching the network from somewhere else',
      blocks: [
        { type: 'p', text: `So far most of Brightwater's traffic has stayed inside one building. This chapter is about reaching the network from **outside** it, and there are two quite different jobs:` },
        { type: 'list', items: [
          `**Access: people and offices reaching resources.** The North clinic needs the records server. A vet writing notes at home needs the booking system. A support engineer from the X-ray machine's maker needs one web page. The tools are **VPNs** (virtual private networks): encrypted tunnels across the internet. A **tunnel** here means each packet is sealed inside another packet, so it crosses the internet locked and is only opened at the far end; the next page shows it step by step.`,
          `**Management: administrators reaching the devices themselves.** Dana configures switches, routers, and the wireless controller. The tools are **management methods**: SSH, a web GUI, an API, or a physical console cable, plus designs that keep those doors safe (jump boxes and out-of-band management).`,
        ] },
        { type: 'p', text: `Chapter 1.2 introduced the idea of a VPN, and chapter 1.3's labs built one tunnel to the cloud. Chapter 1.4 compared SSH with Telnet. Here you'll compare the options and learn which fits which situation, which is exactly how N10-009 asks about them ("compare and contrast").` },
        { type: 'table', title: 'The chapter at a glance', head: ['Question', 'Options'], rows: [
          ['How does a whole office reach another office?', 'Site-to-site VPN'],
          ['How does one person\'s device reach the network?', 'Client-to-site VPN: with a client or clientless; split or full tunnel'],
          ['How does an administrator talk to a device?', 'SSH, GUI, API, or console'],
          ['How do we keep those management doors safe?', 'A jump box, and management traffic kept apart from user traffic'],
          ['What if the network itself is broken?', 'Out-of-band management: a separate path to the devices'],
        ] },
        { type: 'recap', items: [
          `Access means people and sites reaching resources (VPNs); management means administrators reaching devices.`,
          `VPNs are encrypted tunnels across an untrusted network such as the internet.`,
          `N10-009 asks you to compare the options, so focus on when each one fits.`,
        ] },
      ],
    },
    {
      id: 'site-to-site',
      heading: 'Site-to-site VPN: joining two offices',
      blocks: [
        { type: 'p', text: `A **[[site-to-site-vpn|site-to-site VPN]]** connects two whole networks. A device at each site (a router or firewall, called the VPN gateway) builds an encrypted tunnel to the other across the internet, and the tunnel is always available (it may only rebuild itself when traffic needs it, but users never notice). Users don't run anything or log in: a PC at the North clinic just sends a packet to the records server at headquarters, and the gateways do the rest.` },
        { type: 'steps', items: [
          `A North PC (10.62.10.10) sends a packet to the records server (10.61.10.20). Its default gateway is NorthR, the North clinic's router.`,
          `NorthR sees that the destination is in headquarters' range, which its configuration lists as traffic to protect (the table below shows the two ways to write that list). It encrypts the whole packet and wraps it in a new IP header addressed from its own public address to EdgeR's public address.`,
          `The wrapped packet crosses the internet. Anyone watching sees only two public addresses and encrypted data (ESP, chapter 1.4).`,
          `EdgeR removes the wrapper, decrypts the original packet, and forwards it to 10.61.10.20 as if it had come from inside.`,
        ] },
        { type: 'p', text: `Most site-to-site VPNs use **IPsec** (chapter 1.4): **IKE** on UDP 500 (4500 when there's NAT in the way) agrees keys and proves identity, and **ESP** carries the encrypted data. The gateways must agree exactly on the settings, prove who they are with a shared key (a password both gateways know) or certificates (digital ID cards, chapter 4.1), and know which traffic belongs in the tunnel. There are two common ways to say which traffic that is:` },
        { type: 'table', title: 'Two ways to choose tunnel traffic', head: ['', 'Policy-based', 'Route-based'], rows: [
          ['How', 'An access list names the "interesting traffic" (for example 10.61.0.0/16 to 10.62.0.0/16)', 'A tunnel interface: a pretend interface that leads into the tunnel, so anything the routing table sends there is encrypted'],
          ['Adding a subnet', 'Edit the list on both gateways', 'Add a route (or let a routing protocol do it)'],
          ['Brightwater', 'What chapter 1.3\'s lab and this chapter\'s lab build', 'What a growing network with many sites usually moves to'],
        ] },
        { type: 'p', text: `**The rule that catches people out: the two sites' address ranges must not overlap** (unless NAT translates one side, a workaround for merged companies that adds complexity). If North had also used 10.61.10.0/24, a North PC sending to 10.61.10.20 would think the server was on its own subnet and never send the packet to its gateway at all. That's why Brightwater gives each site its own block: 10.61.0.0/16 for headquarters, 10.62.0.0/16 for North.` },
        { type: 'p', text: `**With more sites,** the same choice as chapter 1.6 appears: hub and spoke (every branch tunnels to headquarters) or a mesh (every site tunnels to every other). SD-WAN (chapter 1.8) automates exactly this, building and steering many site-to-site tunnels from one controller.` },
        { type: 'analogy', text: `A site-to-site VPN is like a sealed pneumatic tube between two buildings.` },
        { type: 'table', title: 'The tube, mapped', head: ['The tube', 'Site-to-site VPN'], rows: [
          ['A tube station in each building\'s mailroom', 'The VPN gateway at each site'],
          ['Staff drop letters at their own mailroom as usual', 'PCs send packets to their default gateway as usual'],
          ['The capsule is opaque and locked; only the other station can open it', 'Encryption: only the peer gateway can read the packet'],
          ['The tube runs under a public street', 'The tunnel crosses the internet'],
          ['Where it breaks', 'A real tube is private property; a VPN shares the public internet\'s cables, so its speed depends on both sites\' internet links'],
        ] },
        { type: 'recap', items: [
          `A site-to-site VPN joins two networks through gateways; users do nothing and the tunnel stays up.`,
          `IPsec is the usual protocol: IKE agrees keys, ESP carries the encrypted packets.`,
          `The two sites' address ranges must not overlap.`,
        ] },
      ],
    },
    {
      id: 'client-to-site',
      heading: 'Client-to-site VPN: one device, anywhere',
      blocks: [
        { type: 'p', text: `A **[[client-to-site-vpn|client-to-site VPN]]** (also called remote access VPN) connects one device to the network. A vet on a laptop at home is the classic case. Step by step:` },
        { type: 'steps', items: [
          `The vet opens the VPN client app on the laptop and signs in, usually with a password plus a second factor such as a phone prompt (multifactor authentication, chapter 4.1).`,
          `The client connects across the internet to the clinic's **VPN headend**: a firewall or a dedicated device called a VPN concentrator, built to handle many remote users at once.`,
          `The headend checks the login (often against the same RADIUS server the Wi-Fi uses, chapter 2.3) and gives the laptop an address from a VPN pool, for example 10.61.90.25.`,
          `The VPN client adds a virtual network adapter, so the laptop now has two addresses: its home address (say 192.168.1.40, from the home router) and the clinic address 10.61.90.25 on the tunnel. Traffic for the clinic goes into the tunnel with the clinic address; the next page covers what happens to everything else.`,
        ] },
        { type: 'p', text: `Client-to-site VPNs come in two technologies. **IPsec** (the same family as site-to-site) is efficient, but some hotel and café networks block the UDP ports it needs. **SSL/TLS VPNs** use the same encryption as HTTPS on TCP 443 (the name "SSL VPN" stuck, but SSL itself is obsolete; modern products use TLS 1.2 or 1.3), so they get through almost any network that allows web browsing.` },
        { type: 'note', text: `You may still see **PPTP** (Point-to-Point Tunneling Protocol, TCP 1723 plus GRE, chapter 1.4) in old remote access setups and in answer lists. Its encryption is broken, so it's never the right choice for a new VPN.` },
        { type: 'p', text: `**Clientful vs [[clientless-vpn|clientless]].** Everything above needs installed client software, so it's called clientful. A **clientless VPN** needs only a web browser: the user signs in to a portal page over HTTPS, and the portal offers links to specific web applications, or opens remote desktop and SSH sessions inside the browser. Nothing is installed, and the user never gets a network address inside the clinic.` },
        { type: 'steps', items: [
          `The vendor's browser opens the portal's address (for example https://access.brightwater.example) and signs in.`,
          `The portal shows only the links this user is allowed: here, "X-ray status page".`,
          `When the link is clicked, the **portal itself** fetches the X-ray page from inside the clinic, acting as a middleman (a reverse proxy).`,
          `The portal passes the page back to the browser over HTTPS. The vendor sees the page, but their laptop only ever talked to the portal.`,
        ] },
        { type: 'table', title: 'Clientful vs clientless remote access', head: ['', 'Clientful (VPN client installed)', 'Clientless (browser portal)'], rows: [
          ['What the user gets', 'A full network connection: any application, any protocol the rules allow', 'Only the applications published on the portal'],
          ['Software needed', 'A VPN client, managed and updated by IT', 'A web browser'],
          ['Device control', 'Usually a company-managed laptop, which can be checked before connecting (patched, antivirus running)', 'Any device, including ones IT doesn\'t manage'],
          ['Best for', 'Staff who need their full desktop and tools from home', 'Contractors, vendors, and quick access from a borrowed computer'],
        ] },
        { type: 'example', title: 'Worked example: two remote users, two answers', blocks: [
          { type: 'list', items: [
            `**Dr. Patel works from home two days a week** using the records application, a shared drive, and the phone softphone. She needs a full connection on her clinic laptop: a **clientful** VPN.`,
            `**The X-ray vendor's engineer** needs the machine's web status page and nothing else, from a laptop Brightwater doesn't control. A **clientless** portal publishes only that page, so the vendor's laptop never joins the clinic network.`,
          ] },
        ] },
        { type: 'recap', items: [
          `Client-to-site (remote access) VPNs connect one device to a VPN headend, after the user signs in.`,
          `IPsec is efficient; SSL/TLS VPNs use TCP 443 and pass through almost any network.`,
          `Clientless VPNs give browser access to specific applications only; clientful VPNs give a full network connection.`,
        ] },
      ],
    },
    {
      id: 'split-tunnel',
      heading: 'Split tunnel vs full tunnel',
      blocks: [
        { type: 'p', text: `Once a laptop's VPN is up, it has two ways out: the tunnel to the clinic, and the home internet connection it's sitting on. The VPN headend decides which traffic uses which by pushing routes to the client. There are two designs:` },
        { type: 'list', items: [
          `**[[full-tunnel|Full tunnel]]**: everything goes through the tunnel. The client gets a default route pointing into the VPN, so even a visit to a news website travels to the clinic first and goes out through the clinic's firewall.`,
          `**[[split-tunnel|Split tunnel]]**: only the clinic's own networks go through the tunnel (for example routes for 10.61.0.0/16 and 10.62.0.0/16). Everything else goes straight out of the home connection.`,
        ] },
        { type: 'diagram', name: 'split-tunnel' },
        { type: 'table', title: 'The trade-off', head: ['', 'Full tunnel', 'Split tunnel'], rows: [
          ['Security and visibility', 'Every connection passes the company firewall, web filter, and logs', 'Internet traffic skips them, and the laptop sits on the home network and the company network at once, so malware picked up from the internet or the home network has a path toward the clinic'],
          ['Speed for the user', 'Internet traffic takes a detour (home → clinic → internet → clinic → home)', 'Internet traffic goes direct; video calls and streaming are smoother'],
          ['Load on the clinic', 'The clinic\'s internet link carries every remote user\'s browsing twice (in and out)', 'Only clinic-bound traffic uses it'],
          ['Typical use', 'High-security or regulated work; untrusted networks such as public Wi-Fi', 'Many organisations, often with a security agent on the laptop that sends internet traffic to a cloud security service (SASE, chapter 1.8)'],
        ] },
        { type: 'p', text: `Two details that turn up in troubleshooting:` },
        { type: 'list', items: [
          `**DNS matters too.** With a split tunnel, lookups for internal names (brightwater.internal) must still go to the clinic's DNS server through the tunnel, while public names can use the home network's DNS. A misconfigured split tunnel shows up as "I can reach the server by IP address but not by name."`,
          `**A split tunnel can list what to leave out instead of what to put in.** Some companies send everything through the tunnel except a short list of trusted, bandwidth-heavy services such as the video-call platform. That's still split tunnelling, just written as an exclude list.`,
        ] },
        { type: 'example', title: 'Worked example: slow video calls at home', blocks: [
          { type: 'p', text: `Brightwater's vets complain that video consultations from home stutter whenever the VPN is on. The VPN is full tunnel, so every video stream travels from the vet's house to the clinic and back out again, and the clinic's internet link carries all of them. Options: switch to a split tunnel for the video service only (an exclude list), or move everyone to split tunnel with security software on the laptops. Dana picks the first: clinic and internet browsing stay inspected, video goes direct.` },
        ] },
        { type: 'recap', items: [
          `Full tunnel: all traffic through the VPN, for maximum inspection; costs speed and clinic bandwidth.`,
          `Split tunnel: only company networks through the VPN; faster, but internet traffic isn't inspected by the company.`,
          `Watch DNS with split tunnels: internal names must still use the internal DNS server.`,
        ] },
      ],
    },
    {
      id: 'ssh-console',
      heading: 'Managing a device: SSH and the console',
      blocks: [
        { type: 'p', text: `Now the second job: administrators talking to the devices themselves. N10-009 lists four connection methods. Two give you a text command line (this page), and two give you a graphical or programmatic interface (the next page).` },
        { type: 'p', text: `**[[ssh|SSH]] (Secure Shell), TCP 22: the everyday command line.** Chapter 1.4 replaced Telnet (TCP 23, everything in plain text, passwords included) with SSH, which encrypts the whole session before the login even starts. In practice:` },
        { type: 'list', items: [
          `The device needs an IP address it can be reached on, a hostname and domain name, its own RSA key pair (the device's identity, used to set up the encryption, like a website's certificate; use 2048-bit keys in production), and user accounts. On Cisco: \`ip domain-name\`, \`crypto key generate rsa\`, \`ip ssh version 2\`, \`username … secret …\`, and on the vty lines (the virtual lines remote sessions use) \`login local\` and \`transport input ssh\`.`,
          `Administrators can log in with a password or, better, with their own **SSH key**, which is separate from the device's key. The admin keeps a private key on their computer and gives the device the matching public key. At login the device sends a challenge that only the private key can answer correctly; the private key itself never leaves the admin's computer, and it can't be guessed like a password.`,
          `SSH needs the network to work: if the device has no route back to you, or its management interface is down, you can't reach it.`,
        ] },
        { type: 'p', text: `**The [[console-port|console]]: the physical connection.** Almost every managed switch, router, and firewall has a console port: a serial connection (one that sends data one bit at a time down a simple cable, much older and slower than Ethernet) that talks to the device's command line directly, with no IP address, no network, and no SSH needed. You connect with:` },
        { type: 'list', items: [
          `A **console cable**: traditionally a flat blue "rollover" cable (named because its wires are reversed end to end) from the device's RJ45 console port to a laptop's serial (RS-232) port, or to a USB port through a USB-to-RS-232 adapter; newer devices also have a USB console port (mini-USB or USB-C).`,
          `A **terminal emulator** program (such as PuTTY) set to the classic settings: **9600 bits per second, 8 data bits, no parity, 1 stop bit, no flow control** (written 9600 8N1). Both ends must use the same settings or the screen shows garbage; parity (an error check) and stop bits (a marker after each character) are framing details you just need to match, so memorise 9600 8N1.`,
        ] },
        { type: 'p', text: `The console is how you set up a brand-new device that has no address yet (unless it uses zero-touch provisioning, chapter 1.8), recover a forgotten password (which needs a restart and console access), and fix a device whose network configuration has locked everyone out. Its weakness is distance: someone has to be standing next to the device, unless a console server reaches it for you (the out-of-band page).` },
        { type: 'table', title: 'SSH vs console', head: ['', 'SSH', 'Console'], rows: [
          ['Needs the network?', 'Yes: an IP path to the device', 'No: a cable to the port'],
          ['Where you can be', 'Anywhere with a route to the device', 'Next to it (or at the other end of a console server)'],
          ['Typical use', 'Daily configuration and troubleshooting', 'First setup, password recovery, fixing a lockout'],
          ['Security', 'Encrypted; protect with strong logins, keys, and ACLs', 'Physical: lock the closet, set a console password and timeout'],
        ] },
        { type: 'recap', items: [
          `SSH (TCP 22) gives an encrypted remote command line; it needs the network and an IP address on the device.`,
          `The console is a direct serial connection (rollover or USB cable, 9600 8N1) that works with no network at all.`,
          `Use the console for first setup, password recovery, and lockouts; protect it physically.`,
        ] },
      ],
    },
    {
      id: 'gui-api',
      heading: 'Managing a device: GUI and API',
      blocks: [
        { type: 'p', text: `**[[gui-management|Graphical user interface (GUI)]].** Many devices, and almost every controller and cloud management service, offer a web page for management. Brightwater's wireless controller is a good example (chapter 2.3): you browse to its address, sign in, and click through menus to create a WLAN.` },
        { type: 'list', items: [
          `**Strengths:** easy to learn, shows status visually (maps, graphs, client lists), and good for jobs you do rarely.`,
          `**Weaknesses:** slow for repetitive work, hard to repeat exactly on 50 devices, and harder to document ("which boxes did you tick?").`,
          `**Security:** always use **HTTPS**, never plain HTTP, which sends the login in plain text just like Telnet. On Cisco: \`no ip http server\` and \`ip http secure-server\`. Limit who can reach the web page, as with SSH.`,
        ] },
        { type: 'p', text: `**[[api|Application programming interface (API)]].** An API lets a program, not a person, manage the device. Most modern network APIs are **REST APIs**: the program sends HTTPS requests to web addresses on the device or controller and gets structured data back, usually **JSON** (chapter 1.8). Each request names an action and a web address:` },
        { type: 'table', title: 'A REST API in one table', head: ['Request', 'Means', 'Example'], rows: [
          ['GET', 'Read something', 'GET https://wlc1/api/clients returns a JSON list of every connected device'],
          ['POST', 'Create something', 'POST https://wlc1/api/wlans with the new WLAN\'s settings in JSON creates it'],
          ['PUT / PATCH', 'Change something', 'PATCH a WLAN to change its passphrase'],
          ['DELETE', 'Remove something', 'DELETE https://wlc1/api/wlans/guest removes the guest WLAN'],
        ] },
        { type: 'p', text: `(The addresses above are illustrations; every vendor's API has its own.)` },
        { type: 'list', items: [
          `**Strengths:** fast, repeatable, and exact. One script can check or change hundreds of devices the same way, which is how infrastructure as code (chapter 1.8) works. The script itself documents what was done.`,
          `**Weaknesses:** someone has to write and maintain the scripts, and a buggy script makes the same mistake everywhere at once.`,
          `**Security:** many APIs use tokens or API keys (long secret strings the script sends with every request to prove who it is) instead of typed passwords. Give each script its own token with only the permissions it needs (least privilege), keep tokens out of shared files, and log what they do.`,
        ] },
        { type: 'table', title: 'The four connection methods compared', head: ['Method', 'Interface', 'Needs the network?', 'Best for'], rows: [
          ['SSH', 'Text command line, encrypted (TCP 22)', 'Yes', 'Everyday configuration by an engineer'],
          ['GUI', 'Web page (HTTPS, TCP 443)', 'Yes', 'Visual status, occasional or unfamiliar tasks'],
          ['API', 'Program-to-device requests (usually REST/JSON over HTTPS)', 'Yes', 'Automation, many devices, monitoring tools'],
          ['Console', 'Text command line over a serial cable', 'No', 'First setup, recovery, lockouts'],
        ] },
        { type: 'example', title: 'Worked example: 40 switches, one change', blocks: [
          { type: 'p', text: `Brightwater's clinics now have 40 switches, and every one needs the same new syslog server and login banner. Clicking through a GUI on 40 devices invites mistakes. Logging in over SSH 40 times and typing the same lines is better but slow, and one typo on switch 27 goes unnoticed. A script that uses the devices' API applies the same tested change to all 40, checks each result, and is kept as the record of exactly what changed. For the vet who just wants to see which access point a laptop is using, the controller's GUI map is the right tool.` },
        ] },
        { type: 'recap', items: [
          `GUI: a web page, easy and visual; always HTTPS, never HTTP.`,
          `API: programs manage devices, usually REST with JSON over HTTPS; protect tokens with least privilege.`,
          `SSH, GUI, and API need the network; only the console works without it.`,
        ] },
      ],
    },
    {
      id: 'jump-box',
      heading: 'Jump boxes: one guarded door to the devices',
      blocks: [
        { type: 'p', text: `If every staff PC can reach every switch's SSH port, an attacker who takes over any one PC can try to log in to the whole network. A **[[jump-box|jump box]]** (also called a jump host or bastion host) fixes that by giving management one guarded entrance.` },
        { type: 'steps', items: [
          `A hardened computer (patched, stripped of unneeded software, and locked down), the jump box, sits in a protected management network (at Brightwater, VLAN 80, 10.61.80.10). It runs nothing else: no email, no web browsing.`,
          `An administrator connects to the jump box first (SSH, or remote desktop with RDP or VNC from chapter 1.4), signing in with multifactor authentication. From home, the full chain is: laptop → client-to-site VPN onto the clinic network → jump box → device. Every session is logged, and can be recorded.`,
          `From the jump box, the administrator opens SSH or the GUI to the network devices.`,
          `Every network device only accepts management connections whose source is the jump box. On Cisco that's an access list on the vty lines (\`access-class\`, which chapter 1.4's lab used) for SSH, plus the equivalent for the web server (\`ip http access-class\`) and for SNMP.`,
        ] },
        { type: 'table', title: 'Why it helps, and what to watch', head: ['Benefits', 'Risks'], rows: [
          ['One place to enforce MFA, patching, and logging for all management access', 'It\'s a high-value target: if it\'s compromised, so is management access'],
          ['A stolen staff PC can\'t reach device logins at all', 'If it goes down, nobody can manage anything: have a tested backup route (often the console, out of band)'],
          ['Audits show exactly who connected to what, when', 'Shared jump box accounts destroy the audit trail: everyone signs in as themselves'],
        ] },
        { type: 'p', text: `In cloud networks the same idea is called a **bastion host**: the only machine with a public-facing SSH or remote desktop port, through which administrators reach private servers. Many organisations now replace the jump box with a privileged access management (PAM) service or zero trust network access (chapter 1.8), but the principle is the same: one controlled, recorded path in.` },
        { type: 'example', title: 'Worked example: the phishing email', blocks: [
          { type: 'p', text: `A receptionist opens a malicious attachment, and an attacker controls the reception PC. Before the jump box, that PC could reach port 22 on every switch, and the attacker started guessing passwords. After the change, CoreSW's vty lines only accept connections from 10.61.80.10, so the reception PC's attempts are refused before a password prompt even appears. The attacker would now have to break into the jump box itself, which has MFA, no email, and full logging.` },
        ] },
        { type: 'recap', items: [
          `A jump box is a hardened host that is the only allowed source of management connections.`,
          `Devices enforce it with management ACLs (access-class on Cisco vty lines, and the same idea for the web server and SNMP); admins sign in to it with MFA and are logged.`,
          `It concentrates risk, so harden it, give everyone their own account, and keep a backup path.`,
        ] },
      ],
    },
    {
      id: 'in-band-oob',
      heading: 'In-band vs out-of-band management',
      blocks: [
        { type: 'p', text: `Every method so far except the console travels over the network you're managing. That's fine until the network is the thing that's broken.` },
        { type: 'p', text: `**[[in-band-management|In-band management]]** uses the production network, the same switches, routers, and links as user traffic, to carry management traffic. Even if management traffic has its own VLAN (Brightwater's VLAN 80), it's still in-band, because it shares the same physical devices and links. It's cheap and simple. But if the core switch crashes, or a bad change cuts the routing, your SSH session dies with everything else.` },
        { type: 'analogy', text: `Think of the production network as the main road into town and out-of-band management as a back road. Most days everyone, administrators included, uses the main road (in-band). When the main road is closed by a crash, the back road still gets the repair crew in. The analogy breaks in one way: a back road is public, while an out-of-band path must be locked to everyone except named administrators.` },
        { type: 'p', text: `**[[out-of-band-management|Out-of-band (OOB) management]]** uses a **separate path** that doesn't depend on the production network:` },
        { type: 'list', items: [
          `**A dedicated management network**: many devices have a separate management port (labelled MGMT or similar) that connects to its own small switch. It's only truly out-of-band if that switch and its uplink don't depend on the production network.`,
          `**A [[console-server|console server]]**: a device with many serial ports, cabled to the console port of every switch and router in the rack. An administrator reaches the console server, then any device's console through it.`,
          `**Its own way in**: the console server or management network has a separate internet connection, a cellular (4G/5G) modem, or, in older designs, a dial-up phone modem. If the main network and its internet link are both down, this path still works.`,
        ] },
        { type: 'diagram', name: 'mgmt-paths' },
        { type: 'table', title: 'In-band vs out-of-band', head: ['', 'In-band', 'Out-of-band'], rows: [
          ['Path', 'The production network', 'A separate network, console server, or cellular link'],
          ['Cost', 'Low: no extra equipment', 'Higher: console servers, cabling, a second connection'],
          ['Works during a network outage?', 'No', 'Yes'],
          ['Typical tools', 'SSH, GUI, API, SNMP over the normal network', 'Console server over cellular, dedicated management ports'],
          ['Security note', 'Protect with a management VLAN, ACLs, and a jump box', 'It has its own way in (a cellular or separate line), so its traffic never passes the main firewall: strong authentication, MFA, and logging are essential'],
        ] },
        { type: 'example', title: 'Worked example: 2 a.m., three ways to fix it', blocks: [
          { type: 'p', text: `Dana makes a late change to CoreSW over SSH and mistypes a command on the management SVI (VLAN 80), so its address stops answering. Her session freezes. Users are fine, but the switch can't be managed. Her options:` },
          { type: 'list', items: [
            `**In-band:** none. SSH, the GUI, and the API all reach CoreSW through the management address she just broke.`,
            `**Drive in:** 40 minutes to the clinic, a console cable to CoreSW, fix the line. It works, but slowly.`,
            `**Out-of-band:** if Brightwater had a console server with a cellular modem in the MDF, she would connect to it from home, open CoreSW's console, and fix the line in five minutes. That's why OOB is standard for core devices and remote sites without staff on site.`,
          ] },
          { type: 'p', text: `(Cisco's \`reload in 10\` command is a cheap safety net for risky remote changes: the device restarts with its saved configuration in 10 minutes unless you cancel with \`reload cancel\`, so a lockout fixes itself. Two catches: don't save the change until you've confirmed it works, or the restart brings the mistake back, and the restart itself drops everything going through the device for a few minutes.)` },
        ] },
        { type: 'recap', items: [
          `In-band management shares the production network (even in its own VLAN), so it fails when the network fails.`,
          `Out-of-band uses a separate path: management ports, console servers, and cellular or separate links.`,
          `OOB costs more and bypasses normal defences, so it needs strong authentication; it's standard for core and remote devices.`,
        ] },
      ],
    },
    {
      id: 'secure-management',
      heading: 'Locking the management doors',
      blocks: [
        { type: 'p', text: `Whatever method you use, the same handful of practices keep management access safe. They tie together everything in this chapter and lead into domain 4 (security):` },
        { type: 'table', title: 'Management access checklist', head: ['Practice', 'Why', 'At Brightwater'], rows: [
          ['Use encrypted methods only', 'Telnet and HTTP send passwords in plain text', 'transport input ssh; no ip http server; HTTPS for the controller'],
          ['A separate management network', 'Keeps management traffic away from users and lets ACLs be simple', 'VLAN 80, 10.61.80.0/24'],
          ['Restrict the source', 'Only approved machines can even try to log in', 'access-class on vty lines allowing only the jump box'],
          ['Individual accounts, not shared ones', 'Logs show who did what; when someone leaves, you remove one account instead of changing every password', 'Each admin has their own username (later from a central server, chapter 4.1)'],
          ['Multifactor authentication', 'A stolen password alone isn\'t enough', 'On the jump box, the VPN, and the console server'],
          ['Timeouts and banners', 'Unattended sessions close; the banner states the rules', 'exec-timeout 5 0 (5 minutes, 0 seconds); the login banner from chapter 2.4'],
          ['Log every session', 'Investigations need to know who changed what', 'Syslog to MonitorServer (chapter 3.2), jump box session logs'],
        ] },
        { type: 'p', text: `Central login servers are the next step up: instead of a username on every device, devices check logins against **RADIUS** or **TACACS+** servers (TACACS+ is Cisco's login protocol built for device administration; both are covered in chapter 4.1), so one account change applies everywhere.` },
        { type: 'recap', items: [
          `Use encrypted methods, a management network, and source restrictions such as access-class.`,
          `Give everyone their own account, add MFA, set timeouts, and log every session.`,
          `Central authentication (RADIUS or TACACS+) is the next step, covered in chapter 4.1.`,
        ] },
      ],
    },
    {
      id: 'compare',
      heading: 'Putting it together: scenario to method',
      blocks: [
        { type: 'p', text: `N10-009 tests this objective by describing a situation and asking which method fits:` },
        { type: 'table', title: 'Scenario → method', head: ['The scenario says…', 'Think…'], rows: [
          ['"Connect a branch office\'s whole network to headquarters, always on"', 'Site-to-site VPN'],
          ['"Employees working from home need access to internal resources"', 'Client-to-site (remote access) VPN'],
          ['"A contractor needs one web application from an unmanaged device, with no software installed"', 'Clientless VPN (browser portal)'],
          ['"All remote users\' internet traffic must pass through the company\'s security tools"', 'Full tunnel'],
          ['"Remote users\' video calls are slow and overload the office\'s internet link"', 'Split tunnel'],
          ['"Configure a brand-new switch that has no IP address"', 'Console'],
          ['"Encrypted command-line management over the network"', 'SSH'],
          ['"Push the same configuration to 200 devices with a script"', 'API'],
          ['"A help desk technician needs to see wireless clients on a map"', 'GUI'],
          ['"Administrators must go through one hardened, logged server to reach any device"', 'Jump box'],
          ['"Manage devices even when the production network is down"', 'Out-of-band management'],
          ['"Management traffic uses its own VLAN on the normal switches"', 'Still in-band'],
        ] },
        { type: 'p', text: `**Look-alikes to separate:**` },
        { type: 'list', items: [
          `**Site-to-site vs client-to-site:** gateways joining networks vs one device joining a network.`,
          `**Clientless vs split tunnel:** clientless is about software (browser only); split tunnel is about routing (which traffic uses the tunnel).`,
          `**Console vs SSH:** a cable that works without a network vs an encrypted session that needs one.`,
          `**Management VLAN vs out-of-band:** a VLAN is still in-band; out-of-band means a physically separate path.`,
          `**Jump box vs VPN:** a VPN gets you onto the network; a jump box is the controlled stop you must pass through to reach the devices.`,
        ] },
        { type: 'drill', title: 'Pick the method', question: {
          q: 'A remote branch has no IT staff. Brightwater wants to be able to fix the branch router\'s configuration even if a bad change breaks the branch\'s internet connection. What should it add?',
          options: { A: 'A split tunnel on the staff VPN', B: 'A management VLAN on the branch switch', C: 'A console server at the branch with a cellular modem', D: 'A second SSH user account on the router' },
          answer: 'C',
          explain: {
            A: 'Split tunnelling changes how remote users\' traffic is routed; it doesn\'t help reach a broken router.',
            B: 'A management VLAN still depends on the same router and internet link: it\'s in-band.',
            C: 'Correct. A console server on its own cellular link is out-of-band: it reaches the router\'s console even when the router\'s own connection is down.',
            D: 'Any SSH login still needs the broken network path.',
          },
        } },
        { type: 'drill', title: 'Read the requirement', question: {
          q: 'An auditor requires that remote staff\'s web browsing be filtered by the company\'s web proxy, even when they work from home. Which VPN setting meets this?',
          options: { A: 'Split tunnel', B: 'Full tunnel', C: 'Clientless portal', D: 'Site-to-site tunnel' },
          answer: 'B',
          explain: {
            A: 'With a split tunnel, internet browsing goes straight out of the home connection and skips the proxy.',
            B: 'Correct. A full tunnel sends all traffic, including web browsing, through the company network and its proxy.',
            C: 'A clientless portal only publishes chosen applications; it doesn\'t route the user\'s general browsing.',
            D: 'Site-to-site VPNs join offices, not individual home workers.',
          },
        } },
        { type: 'recap', items: [
          `Access: site-to-site joins networks; client-to-site joins one device; clientless means browser only; full vs split decides what goes through the tunnel.`,
          `Management: SSH, GUI, and API need the network; the console doesn't.`,
          `Protection: a jump box controls the path; out-of-band keeps a separate path for when the network fails.`,
        ] },
      ],
    },
  ],
  objectives: [
    { bullet: 'Site-to-site VPN', pages: ['site-to-site'] },
    { bullet: 'Clientless', pages: ['client-to-site'] },
    { bullet: 'Split tunnel vs. full tunnel', pages: ['split-tunnel'] },
    { bullet: 'SSH', pages: ['ssh-console'] },
    { bullet: 'Graphical user interface (GUI)', pages: ['gui-api'] },
    { bullet: 'API', pages: ['gui-api'] },
    { bullet: 'Console', pages: ['ssh-console'] },
    { bullet: 'Jump box/host', pages: ['jump-box'] },
    { bullet: 'In-band vs. out-of-band management', pages: ['in-band-oob'] },
  ],
  supporting: [
    { topic: 'Access vs management', pages: ['access-intro'] },
    { topic: 'Client-to-site VPN technologies (IPsec, SSL/TLS) and clientful access', pages: ['client-to-site'] },
    { topic: 'Management access hardening checklist', pages: ['secure-management'] },
    { topic: 'Choosing a method for a scenario', pages: ['compare'] },
  ],
  cheatSheet: { head: ['Item', 'What it is', 'Key facts', 'Confused with'], rows: [
    ['Site-to-site VPN', 'Tunnel between two networks', 'Gateways at each site; always on; IPsec (IKE UDP 500/4500, ESP); no overlapping subnets', 'Client-to-site'],
    ['Client-to-site VPN', 'Tunnel from one device', 'User signs in (MFA); VPN pool address; IPsec or SSL/TLS (TCP 443)', 'Site-to-site'],
    ['Clientless VPN', 'Browser portal', 'No software; only published apps; good for contractors', 'Split tunnel'],
    ['Full tunnel', 'All traffic through the VPN', 'Full inspection; slower; loads the office link', 'Split tunnel'],
    ['Split tunnel', 'Only company traffic through the VPN', 'Faster; internet traffic not inspected; watch DNS', 'Full tunnel'],
    ['SSH', 'Encrypted CLI', 'TCP 22; keys or passwords; needs the network', 'Telnet (TCP 23)'],
    ['GUI', 'Web management page', 'HTTPS, never HTTP; visual; hard to repeat', 'API'],
    ['API', 'Programmatic management', 'REST/JSON over HTTPS; tokens; least privilege', 'GUI'],
    ['Console', 'Serial CLI', 'Rollover/USB cable, 9600 8N1; no network needed', 'SSH'],
    ['Jump box', 'Single hardened entry point', 'MFA, logging; devices allow management only from it', 'VPN'],
    ['In-band', 'Management over the production network', 'Cheap; fails with the network; a management VLAN is still in-band', 'Out-of-band'],
    ['Out-of-band', 'Separate management path', 'Console server + cellular, management ports; works during outages', 'In-band'],
  ] },
  tips: [
    'Site-to-site = whole networks; client-to-site = one device.',
    'Clientless = browser only.',
    'Full tunnel = everything inspected; split tunnel = faster, less visibility.',
    'Console works with no network and no IP address.',
    'A management VLAN is still in-band.',
    'Jump box = the one door; out-of-band = the back road when the main road is closed.',
  ],
  traps: [
    'Clientless isn\'t the same as split tunnel: one is about software, the other about routing.',
    'Overlapping subnets break site-to-site VPNs.',
    'HTTP and Telnet send management passwords in plain text.',
    'A jump box is a single point of failure for management unless there\'s a backup path.',
    'Out-of-band paths bypass the main firewall, so they need strong authentication.',
  ],
  keyTerms: ['site-to-site-vpn', 'client-to-site-vpn', 'clientless-vpn', 'full-tunnel', 'split-tunnel', 'console-port', 'gui-management', 'jump-box', 'in-band-management', 'out-of-band-management', 'console-server'],
}

export default ch_3_5
