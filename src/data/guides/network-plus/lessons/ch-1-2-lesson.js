// Narrated video lesson for chapter 1.2 (networking appliances, applications, and functions). An ORIGINAL script written
// for listening, following the version 2 template documented at the top of ch-1-1-lesson.js. Its animations live in
// src/components/guide/lessonAnims/np-1-2.js. Story: Brightwater's new online booking site; one customer's click passes
// through a row of boxes, and each scene stops at one of them. Every appliance is introduced by the JOB it does, because
// that is how the exam asks ("which device…").

const LESSON_1_2 = {
  id: 'np-1-2',
  version: 2,
  title: 'Appliances: The Boxes in the Path, and the One Job Each Does',
  blurb: 'Physical and virtual appliances, routers and switches, firewalls, IDS and IPS, load balancers, proxies, NAS and SAN, access points and controllers, CDNs, VPNs, QoS, and the two kinds of TTL, each through one Brightwater moment.',
  minutes: 18,
  scenes: [
    {
      id: 'open',
      title: 'One tap',
      noIntro: true,
      page: 'appliances',
      visual: { kind: 'anim', name: 'path-open' },
      beats: [
        {
          say: 'Saturday morning. A dog owner opens Brightwater\'s new booking site and taps Book appointment.',
          cues: { sat: 'saturday', site: 'site', tap: 'taps' },
          sfx: [['tick', 'tap']],
        },
        {
          say: 'To them, it\'s one tap and one website. But that request is about to pass through half a dozen machines they\'ll never see.',
          cues: { one: 'website', go: 'request', half: 'half', never: 'never' },
          sfx: [['whoosh', 'go'], ['pop', 'half']],
        },
        {
          say: 'One checks whether it\'s allowed in. One looks inside it for an attack. One picks which server should answer. And a server finally builds the page.',
          cues: { allow: 'allowed', att: 'attack', pick: 'picks', build: 'builds' },
          sfx: [['click', 'allow'], ['click', 'att'], ['click', 'pick'], ['pop', 'build']],
        },
        {
          say: 'Each of those boxes does one job. And the exam loves to describe a job and ask you to name the box. Take a guess now.',
          cues: { job: 'job', exam: 'exam', name: 'name', guess: 'guess' },
          predict: { id: 'guess-boxes', kind: 'match', q: 'Just guess: which box does which job?', itemLabel: 'Box', items: ['Load balancer', 'Firewall', 'IPS'], targets: ['Is it allowed in?', 'Is it an attack?', 'Which server answers?'], answer: [2, 0, 1], reveal: 'The firewall decides what\'s allowed in. The IPS, an intrusion prevention system, looks inside for attacks. The load balancer picks the server. You\'ll meet each of them properly in this video.' },
        },
      ],
    },
    {
      id: 'title',
      title: 'Networking appliances',
      noIntro: true,
      visual: { kind: 'anim', name: 'title-12', kicker: 'Network+ · Chapter 1.2', title: 'Appliances', sub: 'The boxes in the path, and the one job each does.' },
      beats: [
        { say: 'Chapter one point two: networking appliances, applications, and functions.', cues: { simply: 'functions' }, sfx: [['whoosh', '#0']] },
      ],
    },
    {
      id: 'roadmap',
      title: 'The plan',
      page: 'appliances',
      visual: { kind: 'anim', name: 'job-map' },
      beats: [
        {
          say: 'Here\'s the plan: what an appliance is, routers and switches, then the gatekeepers: firewalls, intrusion detection, load balancers, and proxies.',
          cues: { app: 'appliance', rs: 'routers', fw: 'firewalls', ids: 'intrusion', lb: 'load', px: 'proxies' },
          sfx: [['tick', 'app'], ['tick', 'rs'], ['tick', 'fw'], ['tick', 'ids'], ['tick', 'lb'], ['tick', 'px']],
        },
        {
          say: 'Then storage, Wi-Fi, content delivery networks, VPNs, keeping phone calls clear, and the two very different things called TTL.',
          cues: { st: 'storage', wifi: 'wi-fi', cdn: 'content', vpn: 'vpns', qos: 'calls', ttl: 'ttl' },
          sfx: [['tick', 'st'], ['tick', 'wifi'], ['tick', 'cdn'], ['tick', 'vpn'], ['tick', 'qos'], ['tick', 'ttl']],
        },
      ],
    },
    {
      id: 'appliances',
      title: 'Physical or virtual',
      page: 'appliances',
      visual: { kind: 'anim', name: 'phys-virt' },
      beats: [
        {
          say: 'An appliance is a device built for one network job. A general-purpose server runs whatever you install on it. A firewall appliance just runs the firewall.',
          cues: { one: 'one', gp: 'general-purpose', fw: 'firewall' },
        },
        {
          say: 'Most appliances come two ways. A physical appliance is a box in a rack, right where the cables come in.',
          cues: { two: 'two', phys: 'physical', rack: 'rack', cables: 'cables' },
          sfx: [['thud', 'rack']],
        },
        {
          say: 'A virtual appliance is the same software, running as a virtual machine on a server or in a cloud. You can start one in minutes, and nobody has to drive to a closet.',
          cues: { virt: 'virtual', vm: 'machine', cloud: 'cloud', min: 'minutes' },
          sfx: [['pop', 'vm']],
        },
        {
          say: 'Dana needs two firewalls: one at the clinic, where the internet line comes in, and one in front of the booking site, which runs in a cloud provider\'s data center.',
          cues: { need: 'two', clinic: 'clinic', site: 'booking' },
          predict: { id: 'two-fw', q: 'Which kind of firewall goes in front of the booking site, in the cloud provider\'s data center?', options: ['A physical box', 'A virtual appliance'], answer: 1, reveal: 'Virtual. Dana can\'t walk into the provider\'s data center and plug in a box, so she starts a firewall virtual machine in the same cloud. The clinic gets a physical one, where its cables are.' },
        },
        {
          say: 'Same job, same rules. Only where it runs changes. The one exception is the Wi-Fi access point: it needs a real radio, so it\'s always physical.',
          cues: { same: 'same', runs: 'runs', ap: 'exception', radio: 'radio' },
        },
      ],
    },
    {
      id: 'router-switch',
      title: 'Routers, switches, and the box at home',
      short: 'Router vs switch',
      page: 'router-switch',
      visual: { kind: 'anim', name: 'home-router' },
      beats: [
        {
          say: 'Two appliances you met in chapter one point one. A switch connects devices within one network, using MAC addresses.',
          cues: { sw: 'switch', within: 'within', mac: 'mac' },
        },
        {
          say: 'A router connects different networks, using IP addresses. It\'s the door between your network and everyone else\'s.',
          cues: { rt: 'router', ip: 'ip', door: 'door' },
        },
        {
          say: 'Now, the box your internet company gave you at home is called a router. But what\'s actually inside it?',
          cues: { home: 'home', inside: 'inside' },
          predict: { id: 'home-router', multi: true, q: 'Which jobs does a typical home "router" do? Pick all that apply.', options: ['Routing', 'Switching', 'Wi-Fi access point', 'Firewall', 'Hosting websites'], answer: [0, 1, 2, 3], reveal: 'Four of them. A home router is a router, a small switch, an access point, and a basic firewall in one box, often with a modem as well. Hosting websites is a server\'s job.' },
        },
        {
          say: 'Open it up, and you\'ll find a router, a small switch, a Wi-Fi access point, and a basic firewall, often with a modem as well, which turns the cable or phone-line signal into network traffic.',
          cues: { open: 'open', r: 'router', s: 'switch', ap: 'access', fw: 'firewall', modem: 'modem' },
          sfx: [['click', 'r'], ['click', 's'], ['click', 'ap'], ['click', 'fw'], ['click', 'modem']],
        },
        {
          say: 'Businesses buy each of those as a separate box, so each one can be bigger and faster, and be replaced on its own.',
          cues: { biz: 'businesses', sep: 'separate', bigger: 'bigger' },
        },
      ],
    },
    {
      id: 'firewall',
      title: 'Firewalls: rules, read from the top',
      short: 'Firewalls',
      page: 'firewall',
      visual: { kind: 'anim', name: 'fw-rules' },
      beats: [
        {
          say: 'Next, the firewall. It sits at the edge and checks every packet against a list of rules, read from the top down.',
          cues: { fw: 'firewall', edge: 'edge', rules: 'rules', top: 'top' },
        },
        {
          say: 'The first rule that matches wins, and the firewall stops reading. Here, a customer\'s browser asks for the booking site on port four forty-three, secure web. Rule one matches: allowed.',
          cues: { first: 'first', wins: 'wins', pkt1: 'browser', p443: 'four', r1: 'one', ok: 'allowed' },
          sfx: [['whoosh', 'pkt1'], ['chime', 'ok']],
        },
        {
          say: 'A second packet tries to reach the Records server on port four forty-five, Windows file sharing. Rule three matches: denied.',
          cues: { pkt2: 'second', p445: 'four', r3: 'three', deny: 'denied' },
          sfx: [['whoosh', 'pkt2'], ['buzz', 'deny']],
        },
        {
          say: 'A third packet tries remote desktop to a front desk PC, port thirty-three eighty-nine. No rule mentions it.',
          cues: { pkt3: 'third', rdp: 'remote', none: 'no' },
          sfx: [['whoosh', 'pkt3']],
          predict: { id: 'implicit', q: 'No rule mentions port 3389. What happens to the packet?', options: ['It\'s allowed, because no rule blocks it', 'It\'s denied', 'The firewall asks an admin'], answer: 1, reveal: 'Denied. Every rule list ends with an invisible last rule, the implicit deny: anything that matched nothing is dropped.' },
        },
        {
          say: 'Every rule list ends with an invisible last line: the implicit deny. Anything that matched nothing is dropped.',
          cues: { inv: 'invisible', imp: 'implicit', drop: 'dropped' },
          sfx: [['buzz', 'drop']],
        },
        {
          say: 'One more trick. A stateful firewall remembers connections that started inside, and lets their replies back in automatically. A stateless one judges every packet alone, so the replies need their own rule.',
          cues: { st: 'stateful', rem: 'remembers', rep: 'replies', sl: 'stateless', alone: 'alone', own: 'own' },
          sfx: [['whoosh', 'rem'], ['chime', 'rep']],
        },
        {
          say: 'Fancier firewalls see more. A next-generation firewall knows which app and which user each packet belongs to. A web application firewall guards one website, say, against someone typing database commands into the booking form. And a host-based firewall runs on a single computer.',
          cues: { ngfw: 'next-generation', waf: 'web', host: 'host-based' },
          sfx: [['pop', 'ngfw'], ['pop', 'waf'], ['pop', 'host']],
        },
        {
          say: 'On the exam: the rules are read top-down, the first match wins, and anything left over hits the implicit deny.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
      question: {
        q: 'A firewall allows TCP 443 to the web server and denies TCP 445 to any address. A packet arrives for TCP 22 (SSH) to the web server. What happens?',
        options: { A: 'It\'s allowed, because no rule denies port 22', B: 'It\'s dropped by the implicit deny', C: 'It\'s allowed, because the web server already accepts port 443', D: 'The firewall sends it to the IPS to decide' },
        answer: 'B',
        explain: {
          A: 'Firewalls don\'t allow by default. Traffic needs a rule that permits it.',
          B: 'Correct. No rule matches TCP 22, so it falls through to the implicit deny at the end of the list.',
          C: 'Rules match on the port too. Allowing 443 says nothing about port 22.',
          D: 'A firewall decides on its own rules. An IPS may inspect traffic the firewall allowed, but it isn\'t asked to break ties.',
        },
        page: 'firewall',
      },
    },
    {
      id: 'ids-ips',
      title: 'IDS and IPS: looking inside',
      short: 'IDS and IPS',
      page: 'ids-ips',
      visual: { kind: 'anim', name: 'ids-ips' },
      beats: [
        {
          say: 'Firewalls decide by addresses and ports. But some attacks come through doors you have to keep open.',
          cues: { addr: 'addresses', doors: 'doors', open: 'open' },
        },
        {
          say: 'Three in the morning. Staff are allowed to sign in from home, so the firewall lets every sign-in attempt through. One address tries four thousand passwords in ten minutes.',
          cues: { am: 'three', sign: 'sign', lets: 'lets', pw: 'passwords', ten: 'ten' },
          sfx: [['tick', 'pw']],
        },
        {
          say: 'An intrusion detection system, or IDS, watches a copy of the traffic. The switch can send it a copy of everything, which is called port mirroring, or a small device called a tap copies it off the cable. The IDS spots the pattern and sends an alert. Dana reads it over breakfast.',
          cues: { ids: 'detection', copy: 'copy', spot: 'spots', alert: 'alert', bf: 'breakfast' },
          sfx: [['pop', 'alert']],
        },
        {
          say: 'An intrusion prevention system, or IPS, sits inline, right in the path. After the twentieth failed attempt, it blocks the address. At three oh one.',
          cues: { ips: 'prevention', inline: 'inline', blocks: 'blocks', t301: 'oh' },
          sfx: [['thud', 'blocks']],
        },
        {
          say: 'Here\'s how the exam likes to phrase it.',
          cues: { exam: 'exam' },
          predict: { id: 'ids-or-ips', q: 'A question asks for a device that watches for attacks "without affecting traffic". IDS or IPS?', options: ['IDS', 'IPS'], answer: 0, reveal: 'IDS. It only sees a copy, so it can never slow or block real traffic. The price: it can only alert. An IPS can block, but when it guesses wrong it blocks real users too.' },
        },
        {
          say: 'How do they recognise an attack? Signatures match the patterns of known attacks, like antivirus. Anomaly detection learns what normal looks like and flags anything unusual. It catches new attacks, but it raises more false alarms.',
          cues: { sig: 'signatures', known: 'known', anom: 'anomaly', normal: 'normal', false: 'false' },
        },
      ],
    },
    {
      id: 'load-balancer',
      title: 'Load balancers: one address, many servers',
      short: 'Load balancers',
      page: 'load-balancer',
      visual: { kind: 'anim', name: 'load-balance' },
      beats: [
        {
          say: 'The booking site runs on two web servers. Customers don\'t pick one. They all go to one address, and that address belongs to a load balancer.',
          cues: { two: 'two', one: 'one#2', lb: 'balancer' },
        },
        {
          say: 'It hands each new visitor to the next server in turn. That\'s called round robin. Or it picks whichever server is least busy: least connections.',
          cues: { turn: 'turn', rr: 'robin', least: 'least', lc: 'connections' },
          sfx: [['tick', 'turn']],
        },
        {
          say: 'Every few seconds, it checks that each server still answers. That\'s a health check.',
          cues: { chk: 'checks', hc: 'health' },
          sfx: [['tick', 'chk']],
        },
        {
          say: 'At nine o\'clock, server two crashes.',
          cues: { nine: 'nine', crash: 'crashes' },
          sfx: [['buzz', 'crash']],
          predict: { id: 'lb-crash', q: 'Server two crashes at 9:00. What happens to new visitors?', options: ['They get an error page until Dana fixes it', 'The next health check fails, and new visitors go to server one', 'Half of them get errors from then on'], answer: 1, reveal: 'Its next health check gets no answer, so the load balancer stops sending anyone to server two. A few requests may fail in the seconds before that check; after it, customers notice nothing.' },
        },
        {
          say: 'Its next health check gets no answer, so server two is taken out of the pool. A few requests may fail in those seconds; after that, customers notice nothing. When Dana fixes it, it passes its checks and rejoins.',
          cues: { no: 'answer', out: 'out', nothing: 'nothing', fix: 'fixes', rejoin: 'rejoins' },
          sfx: [['click', 'out'], ['chime', 'rejoin']],
        },
        {
          say: 'Some sites need a visitor to stay on one server, say, halfway through a booking. That\'s called persistence, or sticky sessions.',
          cues: { stay: 'stay', half: 'halfway', pers: 'persistence', sticky: 'sticky' },
        },
        {
          say: 'On the exam: a load balancer adds capacity and removes the single web server as a point of failure. But the load balancer becomes one itself, so they\'re deployed in pairs.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
      question: {
        q: 'The booking site\'s load balancer checks each web server every five seconds. What does it do when one server stops answering?',
        options: { A: 'Restarts the failed server', B: 'Stops sending new visitors to it until it passes its checks again', C: 'Sends an alert and keeps sending visitors to it', D: 'Moves the server\'s IP address to the other server' },
        answer: 'B',
        explain: {
          A: 'A load balancer doesn\'t fix servers. Someone (or another system) has to repair it.',
          B: 'Correct. A failed health check takes the server out of the pool; it rejoins once it answers again.',
          C: 'Sending visitors to a dead server is exactly what health checks prevent.',
          D: 'Visitors use the load balancer\'s own address (the virtual IP), so no server address needs to move.',
        },
        page: 'load-balancer',
      },
    },
    {
      id: 'proxy',
      title: 'Proxies: standing in',
      short: 'Proxies',
      page: 'proxy',
      visual: { kind: 'anim', name: 'proxies' },
      beats: [
        {
          say: 'A proxy makes requests on someone else\'s behalf, so the two sides never talk directly.',
          cues: { proxy: 'proxy', behalf: 'behalf', never: 'never' },
        },
        {
          say: 'A forward proxy stands in for the clinic\'s staff going out. It blocks known malware sites, keeps a log, and caches big downloads, so they cross the internet only once.',
          cues: { fwd: 'forward', staff: 'staff', block: 'blocks', log: 'log', cache: 'caches', once: 'once' },
          sfx: [['buzz', 'block']],
        },
        {
          say: 'A reverse proxy stands in for servers. Customers connect to the proxy and never learn the web servers\' real addresses.',
          cues: { rev: 'reverse', cust: 'customers', hide: 'never' },
        },
        {
          say: 'One more pair. An explicit proxy is set in the browser\'s settings. A transparent proxy catches traffic on its way out, with nothing set on the computer at all.',
          cues: { exp: 'explicit', set: 'settings', trans: 'transparent', nothing: 'nothing' },
        },
        {
          say: 'Quick check: four kinds of proxy, four jobs.',
          cues: { q: 'quick' },
          predict: { id: 'which-proxy', kind: 'match', q: 'Match each kind of proxy to what it does.', itemLabel: 'Proxy', items: ['Transparent', 'Reverse', 'Forward', 'Explicit'], targets: ['Stands in for staff going out', 'Stands in for the web servers', 'Set in the browser\'s settings', 'Catches traffic with nothing set'], answer: [3, 1, 0, 2], reveal: 'Proxies are named for who they serve: forward serves inside users going out, reverse serves the servers. Explicit is set in the browser; transparent needs no settings at all.' },
        },
      ],
    },
    {
      id: 'storage',
      title: 'NAS and SAN',
      page: 'storage',
      visual: { kind: 'anim', name: 'nas-san' },
      beats: [
        {
          say: 'Where does the data live? Storage is handed out two ways. File-level storage hands out named files. Block-level storage hands out raw blocks of disk, and the server formats them itself, the way you\'d format a new hard drive.',
          cues: { two: 'two', file: 'file-level', named: 'named', block: 'block-level', raw: 'raw', fmt: 'formats' },
        },
        {
          say: 'A NAS, network attached storage, is a file-sharing appliance on the normal office network. PCs open folders on it, using SMB on Windows or NFS on Linux.',
          cues: { nas: 'nas', office: 'office', smb: 'smb', nfs: 'nfs' },
        },
        {
          say: 'A SAN, a storage area network, is a separate network just for storage. It\'s built with Fibre Channel, its own special cabling, or with iSCSI, which carries storage over normal Ethernet. The servers see its storage as if it were a local disk.',
          cues: { san: 'san', sep: 'separate', fc: 'fibre', disk: 'disk' },
        },
        {
          say: 'Your turn.',
          cues: { turn: 'turn' },
          predict: { id: 'nas-san', kind: 'match', q: 'Match each term to what it means.', itemLabel: 'Term', items: ['iSCSI', 'NAS', 'SMB', 'SAN'], targets: ['A file-sharing box on the office network', 'Its own network that gives servers disk-like storage', 'How a Windows PC opens folders on a NAS', 'Carries SAN storage over normal Ethernet'], answer: [3, 0, 2, 1], reveal: 'A NAS shares files on the normal network, and Windows PCs reach it with SMB. A SAN is a separate storage network, built with Fibre Channel or with iSCSI over Ethernet.' },
        },
        {
          say: 'On the exam: a NAS is file-level storage on the normal network. A SAN is block-level storage on its own network.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
    },
    {
      id: 'wireless',
      title: 'Access points and controllers',
      short: 'Wi-Fi',
      page: 'wireless',
      visual: { kind: 'anim', name: 'ap-roam' },
      beats: [
        {
          say: 'Wi-Fi. An access point connects wireless devices to the wired network. So when a vet\'s laptop joins, which network does it land on?',
          cues: { ap: 'access', join: 'joins', which: 'which' },
          predict: { id: 'ap-network', q: 'A vet\'s laptop joins the Wi-Fi through the corridor access point. Which network does it land on?', options: ['A new Wi-Fi network that the access point creates', 'The same network as the wired PCs'], answer: 1, reveal: 'The same one. An access point bridges, it doesn\'t route. (Guest Wi-Fi is usually kept on its own network on purpose.)' },
        },
        {
          say: 'The same one as the wired PCs. The access point bridges: it just passes frames between the air and the cable, like one more switch port. It doesn\'t route, so it doesn\'t create a new network.',
          cues: { same: 'same', bridge: 'bridges', route: 'route' },
        },
        {
          say: 'Brightwater\'s six exam rooms run down a long corridor, so Dana installs three access points. All three send out the same network name, the SSID, with the same security. A vet\'s tablet roams from room to room without reconnecting.',
          cues: { six: 'six', three: 'three', ssid: 'ssid', roam: 'roams' },
          sfx: [['pop', 'three']],
        },
        {
          say: 'Past a handful of access points, you add a wireless LAN controller. It configures every access point from one place, picks channels so neighbouring access points don\'t talk over each other, and watches the air.',
          cues: { wlc: 'controller', conf: 'configures', chan: 'channels', air: 'air' },
        },
        {
          say: 'Lab six, Exam Room Wi-Fi, has you add an access point in Packet Tracer and prove that it bridges.',
          pin: { type: 'lab', lab: 'ch1-2-exam-room-wifi' },
        },
      ],
    },
    {
      id: 'cdn',
      title: 'CDNs: copies near the visitors',
      short: 'CDNs',
      page: 'cdn',
      visual: { kind: 'anim', name: 'cdn-edge' },
      beats: [
        {
          say: 'The booking site lives in one data center. A visitor on the other side of the world waits for every image to cross an ocean.',
          cues: { one: 'one', world: 'world', ocean: 'ocean' },
        },
        {
          say: 'A content delivery network, or CDN, keeps copies of a site\'s content on edge servers all over the world, close to the visitors. The original stays on the origin server.',
          cues: { cdn: 'content', edge: 'edge', close: 'close', origin: 'origin' },
          sfx: [['pop', 'edge']],
        },
        {
          say: 'If the nearby edge has the file, that\'s a hit: it\'s served right there. If not, that\'s a miss: the edge fetches it from the origin once, then keeps it until its time to live runs out.',
          cues: { hit: 'hit', miss: 'miss', fetch: 'fetches', keeps: 'keeps', ttl: 'live' },
          sfx: [['chime', 'hit'], ['whoosh', 'fetch']],
        },
        {
          say: 'Personal content, like your own booking, still comes from the origin. The CDN serves the pieces that are the same for everyone.',
          cues: { personal: 'personal', same: 'same' },
        },
        {
          say: 'These two get mixed up a lot.',
          cues: { mixed: 'mixed' },
          predict: { id: 'cdn-or-lb', q: 'Pages are slow for visitors far from the data center. Dana wants copies of the images near every visitor. Load balancer or CDN?', options: ['Load balancer', 'CDN'], answer: 1, reveal: 'CDN. A load balancer shares visitors between servers in one place. A CDN copies content to many places, near the visitors.' },
        },
      ],
    },
    {
      id: 'vpn',
      title: 'VPNs: a tunnel through the internet',
      short: 'VPNs',
      page: 'vpn',
      visual: { kind: 'anim', name: 'vpn-tunnel' },
      beats: [
        {
          say: 'A VPN, a virtual private network, lets a remote device act as if it were on the private network, right across the public internet.',
          cues: { vpn: 'vpn', act: 'act', pub: 'public' },
        },
        {
          say: 'It takes the original packet, encrypts it, and wraps it inside a new packet, addressed between the two ends of the tunnel. Anyone in the middle sees only the outer packet.',
          cues: { orig: 'original', enc: 'encrypts', wrap: 'wraps', ends: 'ends', mid: 'middle' },
          sfx: [['click', 'enc'], ['click', 'wrap'], ['whoosh', 'ends']],
        },
        {
          say: 'A site-to-site VPN joins two whole networks, like the clinic and a second branch. A client-to-site VPN joins one device, like Dana\'s laptop at home.',
          cues: { s2s: 'site-to-site', branch: 'branch', c2s: 'client-to-site', laptop: 'laptop' },
        },
        {
          say: 'Now, Brightwater opens a second clinic across town.',
          cues: { sun: 'second' },
          predict: { id: 'vpn-type', q: 'The new clinic\'s whole network must reach the records server, all day, with nobody logging in. Which kind of VPN?', options: ['Site-to-site', 'Client-to-site'], answer: 0, reveal: 'Site-to-site: the two clinics\' routers or firewalls keep a tunnel up between whole networks. Client-to-site is for one device, like Dana\'s laptop.' },
        },
      ],
    },
    {
      id: 'qos',
      title: 'QoS: who waits',
      short: 'QoS',
      page: 'qos',
      visual: { kind: 'anim', name: 'qos-queue' },
      beats: [
        {
          say: 'Every day at twelve thirty, Brightwater\'s phone calls start to sound robotic.',
          cues: { noon: 'twelve', robot: 'robotic' },
        },
        {
          say: 'The phones send voice over the network, and voice can\'t wait. At twelve thirty, the Records server\'s cloud backup starts, and it fills the internet line.',
          cues: { voice: 'voice', wait: 'wait', backup: 'backup', fills: 'fills' },
        },
        {
          say: 'Quality of service, or QoS, fixes the order. First, classify: these packets are voice. Then mark them, with a priority tag called DSCP. Then queue: marked voice jumps to the front.',
          cues: { qos: 'quality', classify: 'classify', mark: 'mark', dscp: 'dscp', queue: 'queue', front: 'front' },
          sfx: [['click', 'mark'], ['whoosh', 'front']],
        },
        {
          say: 'And shape the backup, which means capping it at sixty percent of the line, so it can never fill it again.',
          cues: { shape: 'shape', sixty: 'sixty' },
        },
        {
          say: 'Notice that QoS didn\'t make the line any faster. It only changed who waits. Your turn: match each step to what it does.',
          cues: { faster: 'faster', waits: 'waits' },
          predict: { id: 'qos-steps', kind: 'match', q: 'Match each QoS step to what it does.', itemLabel: 'Step', items: ['Queue', 'Shape', 'Classify', 'Mark'], targets: ['Spot that the packets are voice', 'Tag them with a DSCP priority', 'Send voice first', 'Cap the backup at 60%'], answer: [2, 3, 0, 1], reveal: 'Classify, mark, queue, shape. None of them adds bandwidth: they only decide who waits when the line is busy.' },
        },
        {
          say: 'On the exam: QoS doesn\'t add bandwidth. Its priority queue only matters when a link is congested.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
      question: {
        q: 'Calls on the clinic\'s VoIP phones break up whenever a large upload runs. Which fix addresses the cause?',
        options: { A: 'Configure QoS so voice is marked and sent from a priority queue', B: 'Add a load balancer in front of the phones', C: 'Lower the DNS TTL on the phone server\'s name', D: 'Move the phones to a NAS' },
        answer: 'A',
        explain: {
          A: 'Correct. Voice waits behind the upload in the router\'s queue; QoS marks voice and lets it go first.',
          B: 'A load balancer shares visitors across servers. It doesn\'t decide who waits on a busy line.',
          C: 'DNS TTL controls how long name answers are cached. It has nothing to do with call quality.',
          D: 'A NAS stores files. The problem is the order traffic leaves the router in.',
        },
        page: 'qos',
      },
    },
    {
      id: 'ttl',
      title: 'Two kinds of TTL',
      page: 'ttl',
      visual: { kind: 'anim', name: 'two-ttls' },
      beats: [
        {
          say: 'Last, two completely different things share one name: TTL, time to live.',
          cues: { two: 'two', ttl: 'ttl' },
        },
        {
          say: 'In an IP packet, TTL counts hops. Every router lowers it by one. At zero, the packet is dropped, and the sender gets a message back: time exceeded. That\'s what stops a packet from looping forever.',
          cues: { hops: 'hops', one: 'one', zero: 'zero', exc: 'exceeded', loop: 'looping' },
          sfx: [['buzz', 'zero']],
        },
        {
          say: 'Traceroute uses that on purpose. It sends probes with a TTL of one, then two, then three, and every router that drops one sends back a time exceeded message, with its own address on it.',
          cues: { tr: 'traceroute', t1: 'one', t2: 'two', t3: 'three', away: 'address' },
          sfx: [['tick', 't1'], ['tick', 't2'], ['tick', 't3']],
        },
        {
          say: 'In DNS, TTL counts seconds: how long an answer may be cached. Lower it before you move a server, so the change spreads quickly.',
          cues: { dns: 'dns', sec: 'seconds', cache: 'cached', lower: 'lower' },
        },
        {
          say: 'Here\'s a handy trick. A ping reply comes back with a TTL of one hundred eighteen.',
          cues: { ping: 'ping', n118: 'eighteen' },
          predict: { id: 'ttl-118', q: 'A ping reply shows TTL=118. Replies usually start at 64, 128, or 255. About how many routers did it cross?', options: ['8', '10', '118', '128'], answer: 1, reveal: 'About ten. 118 is just under 128, so it probably started at 128 (often a Windows machine), and 128 − 118 = 10. It\'s a clue, not proof: the starting value can be changed.' },
        },
        {
          say: 'Lab five, Going Online, connects the clinic to its provider, and you watch the TTL drop in Packet Tracer.',
          pin: { type: 'lab', lab: 'ch1-2-going-online', at: 'top' },
        },
      ],
      question: {
        q: 'Dana will move the booking site to a new IP address next week. Its DNS record has a TTL of 86,400 seconds (one day). What should she do first?',
        options: { A: 'Lower the record\'s TTL a day or more before the move', B: 'Raise the TTL so the record is cached longer', C: 'Lower the IP TTL on the web servers', D: 'Nothing; DNS changes reach everyone instantly' },
        answer: 'A',
        explain: {
          A: 'Correct. Resolvers may keep the old answer for up to a day, so lowering the TTL ahead of time means the new address spreads quickly.',
          B: 'A longer TTL makes resolvers keep the old address even longer.',
          C: 'The IP TTL counts router hops. It has nothing to do with how long DNS answers are cached.',
          D: 'Cached answers stay until their TTL runs out, so changes are not instant.',
        },
        page: 'ttl',
      },
    },
    {
      id: 'final',
      title: 'Name every box',
      page: 'compare',
      visual: { kind: 'anim', name: 'path-final' },
      beats: [
        {
          say: 'Back to Saturday morning. One tap on Book appointment, and now you can name every box it passes.',
          cues: { back: 'saturday', tap: 'tap', name: 'name' },
        },
        {
          say: 'The firewall checks that it\'s allowed in. The IPS looks inside for attacks. The load balancer, which is also the reverse proxy, picks a server. The server builds the page. And one box you didn\'t see: the images come from a CDN edge near the customer.',
          cues: { fw: 'firewall', ips: 'ips', lb: 'balancer', rp: 'reverse', srv: 'builds', cdn: 'cdn' },
          sfx: [['click', 'fw'], ['click', 'ips'], ['click', 'lb'], ['pop', 'srv'], ['chime', 'cdn']],
        },
        {
          say: 'For any question that asks which device, ask what the scenario needs done. Try it.',
          cues: { done: 'done', try: 'try' },
          predict: { id: 'final-match', kind: 'match', q: 'Match each box to the job it does.', itemLabel: 'Box', items: ['CDN', 'IPS', 'Load balancer', 'Firewall', 'IDS'], targets: ['Allows or blocks by address and port', 'Blocks attacks it spots inside allowed traffic', 'Shares visitors across servers', 'Serves copies near the visitors', 'Alerts on attacks without touching traffic'], answer: [3, 1, 2, 0, 4], reveal: 'Firewall: allow or block by address and port. IPS: blocks attacks inline. IDS: only alerts, from a copy. Load balancer: shares the load. CDN: copies near the visitors.' },
        },
        {
          say: 'Next, take the chapter quiz to lock this in. Then open Lab seven, Draw the Line, and write your first firewall rules.',
          pin: { type: 'lab', lab: 'ch1-2-draw-the-line' },
        },
      ],
    },
  ],
}

export default LESSON_1_2
