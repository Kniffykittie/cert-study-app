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
          say: 'Each of those boxes does one job. And the exam loves to describe a job and ask you to name the box. By the end of this video, you\'ll name every one, and I\'ll give you the one question that makes it easy.',
          cues: { job: 'job', exam: 'exam', name: 'name', guess: 'end' },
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
          say: 'Here\'s how we\'ll go: what an appliance is, routers and switches, then the gatekeepers: firewalls, intrusion detection, load balancers, and proxies.',
          cues: { app: 'appliance', rs: 'routers', fw: 'firewalls', ids: 'intrusion', lb: 'load', px: 'proxies' },
          sfx: [['tick', 'app'], ['tick', 'rs'], ['tick', 'fw'], ['tick', 'ids'], ['tick', 'lb'], ['tick', 'px']],
        },
        {
          say: 'Then storage, Wi-Fi, content delivery networks, VPNs, keeping phone calls clear, and the two very different things called TTL. That\'s a lot of boxes, so don\'t try to hold them all at once. We\'ll take them one job at a time.',
          cues: { st: 'storage', wifi: 'wi-fi', cdn: 'content', vpn: 'vpns', qos: 'calls', ttl: 'ttl' },
          sfx: [['tick', 'st'], ['tick', 'wifi'], ['tick', 'cdn'], ['tick', 'vpn'], ['tick', 'qos'], ['tick', 'ttl']],
        },
      ],
    },
    {
      id: 'plan',
      title: 'How this chapter works',
      short: 'The plan',
      visual: { kind: 'anim', name: 'class-plan', mode: 'intro', rowCues: ['today', 'p', 'l5', 'l6', 'l7', 'quiz'] },
      beats: [
        { say: 'And here\'s how this chapter works. This video is today\'s class. After it comes your homework: read all thirteen pages of the chapter.', cues: { today: 'class', p: 'thirteen' }, sfx: [['pop', 'class']] },
        { say: 'Then three labs in Packet Tracer: Lab five, Going Online. Lab six, Exam Room Wi-Fi. And Lab seven, Draw the Line. Then the chapter quiz to finish.', cues: { l5: 'going', l6: 'exam', l7: 'draw', quiz: 'quiz' } },
      ],
    },
    {
      id: 'appliances',
      title: 'Physical or virtual',
      page: 'appliances',
      visual: { kind: 'anim', name: 'phys-virt' },
      beats: [
        {
          say: 'Let\'s start with a word you\'ll hear constantly. An appliance is a device built for one network job. A general-purpose server runs whatever you install on it. A firewall appliance just runs the firewall.',
          cues: { one: 'one', gp: 'general-purpose', fw: 'firewall' },
        },
        {
          say: 'Most appliances come two ways. A physical appliance is a box in a rack, right where the cables come in.',
          cues: { two: 'two', phys: 'physical', rack: 'rack', cables: 'cables' },
          sfx: [['thud', 'rack']],
        },
        {
          say: 'A virtual appliance is the same software, running as a virtual machine, a computer made of software that shares one real server with others, on a server or in a cloud. You can start one in minutes, and nobody has to drive to a closet.',
          cues: { virt: 'virtual', vm: 'machine', cloud: 'cloud', min: 'minutes' },
          sfx: [['pop', 'vm']],
        },
        {
          say: 'Dana, the clinic\'s IT lead, needs two firewalls: one at the clinic, where the internet line comes in, and one in front of the booking site, which runs in a cloud provider\'s data center. The clinic gets a physical box, right where its cables are. But Dana can\'t walk into the provider\'s data center and plug in a box, so the booking site gets a virtual one.',
          cues: { need: 'two', clinic: 'clinic', site: 'booking', ans: 'physical' },
        },
        {
          say: 'Same job, same rules. Only where it runs changes. The one exception is the Wi-Fi access point: it needs a real radio, so it\'s always physical. That exception is worth remembering for the exam.',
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
          say: 'Quick review first: two appliances you met in chapter one point one. A switch connects devices within one network, using MAC addresses.',
          cues: { sw: 'switch', within: 'within', mac: 'mac' },
        },
        {
          say: 'A router connects different networks, using IP addresses. It\'s the door between your network and everyone else\'s.',
          cues: { rt: 'router', ip: 'ip', door: 'door' },
        },
        {
          say: 'Now, the box your internet company gave you at home is called a router, and most people think that\'s all it is. But what\'s actually inside it?',
          cues: { home: 'home', inside: 'inside' },
        },
        {
          say: 'Open it up, and you\'ll find a router, a small switch, a Wi-Fi access point, and a basic firewall, often with a modem as well, which turns the cable or phone-line signal into network traffic.',
          cues: { open: 'open', r: 'router', s: 'switch', ap: 'access', fw: 'firewall', modem: 'modem' },
          sfx: [['click', 'r'], ['click', 's'], ['click', 'ap'], ['click', 'fw'], ['click', 'modem']],
        },
        {
          say: 'Businesses buy each of those as a separate box, so each one can be bigger and faster, and be replaced on its own. And one hybrid you\'ll meet in bigger buildings: the layer three switch. It switches inside each department\'s network, and routes between them, all in one box.',
          cues: { biz: 'businesses', sep: 'separate', bigger: 'bigger', hybrid: 'hybrid', l3: 'layer', sws: 'switches', rts: 'routes' },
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
          say: 'Next, the clinic\'s own firewall, and this one\'s worth slowing down for. It sits at the edge, where the internet line comes in, and checks traffic against a list of rules, read from the top down. The booking site\'s virtual firewall in the cloud works the same way.',
          cues: { fw: 'firewall', edge: 'edge', rules: 'rules', top: 'top' },
        },
        {
          say: 'The first rule that matches wins, and the firewall stops reading. Here, a customer\'s browser asks for the clinic\'s web server on port four forty-three, secure web. Rule one says: allow port four forty-three to the web server. It matches: allowed.',
          cues: { first: 'first', wins: 'wins', pkt1: 'browser', p443: 'four', r1: 'one', ok: 'allowed' },
          sfx: [['whoosh', 'pkt1'], ['chime', 'ok']],
        },
        {
          say: 'A second packet tries to reach the Records server on port four forty-five, Windows file sharing. Rule one is for the web server. Rule two is for the VPN gateway, which you\'ll meet later today. No match. Rule three says: deny anything to the Records server. It matches: denied.',
          cues: { pkt2: 'second', p445: 'four', s1: 'one', s2: 'two', r3: 'three', deny: 'denied' },
          sfx: [['whoosh', 'pkt2'], ['buzz', 'deny']],
        },
        {
          say: 'A third packet tries remote desktop to a front desk PC, port thirty-three eighty-nine. No rule mentions it. Most people\'s first instinct: nothing blocks it, so it gets in.',
          cues: { pkt3: 'third', rdp: 'remote', none: 'no' },
          sfx: [['whoosh', 'pkt3']],
          predict: { id: 'implicit', q: 'No rule mentions port 3389. What happens to the packet?', options: ['It\'s allowed, because no rule blocks it', 'It\'s denied', 'The firewall asks an admin'], answer: 1, reveal: 'Denied. Every rule list ends with an invisible last rule, the implicit deny: anything that matched nothing is dropped.' },
        },
        {
          say: 'That instinct is wrong, and the exam counts on it. Almost every rule list ends with an invisible last line: the implicit deny. Anything that matched nothing is dropped.',
          cues: { inv: 'invisible', imp: 'implicit', drop: 'dropped' },
          sfx: [['buzz', 'drop']],
        },
        {
          say: 'One more trick: state. Say the front desk PC asks a website for a page. A stateful firewall remembers that conversation started inside, so when the reply comes back, it\'s let straight in. A stateless firewall judges every packet alone. To it, the reply is just a packet from the internet that no rule allows, so it\'s dropped. With a stateless filter, replies need their own rule.',
          cues: { ask: 'asks', st: 'stateful', rem: 'remembers', rep: 'reply', sl: 'stateless', alone: 'alone', own: 'own' },
          sfx: [['whoosh', 'rem'], ['chime', 'rep']],
        },
        {
          say: 'Fancier firewalls see more, and today you only need their names and jobs. A next-generation firewall knows which app and which user each packet belongs to, so its rules can allow the booking app and block file-sharing apps, even though both use port four forty-three. A web application firewall guards one website. It reads each request and blocks attacks like SQL injection, where someone types database commands into the booking form. And a host-based firewall runs on a single computer, like the front desk PC, so it still protects that PC on any network, even café Wi-Fi.',
          cues: { ngfw: 'next-generation', waf: 'web', sql: 'sql', host: 'host-based', allow: 'allow', blk: 'block', any: 'any' },
          sfx: [['pop', 'ngfw'], ['pop', 'waf'], ['pop', 'host']],
        },
        {
          say: 'On the exam: the rules are read top-down, the first match wins, and anything left over hits the implicit deny.',
          pin: { type: 'exam', at: 'top' },
        },
        {
          say: 'Lab seven, Draw the Line, has you write these rules on R1 in Packet Tracer, and watch the implicit deny and the reply problem happen for real.',
          pin: { type: 'lab', lab: 'ch1-2-draw-the-line' },
        },
      ],
    },
    {
      id: 'ids-ips',
      title: 'IDS and IPS: looking inside',
      short: 'IDS and IPS',
      page: 'ids-ips',
      visual: { kind: 'anim', name: 'ids-ips' },
      beats: [
        {
          say: 'Here\'s the catch with basic firewalls. They decide by addresses and ports. But some attacks come through doors you have to keep open.',
          cues: { addr: 'addresses', doors: 'doors', open: 'open' },
        },
        {
          say: 'Three in the morning. Staff are allowed to sign in from home, so the firewall lets every sign-in attempt through. One address tries four thousand passwords in ten minutes.',
          cues: { am: 'three', sign: 'sign', lets: 'lets', pw: 'passwords', ten: 'ten' },
          sfx: [['tick', 'pw']],
        },
        {
          say: 'An intrusion detection system, or IDS, watches a copy of the traffic. The switch can send it a copy of everything, which is called port mirroring, or a small device called a tap copies it off the cable. The IDS spots the pattern and sends an alert. Dana reads it over breakfast.',
          cues: { ids: 'detection', copy: 'copy', tapc: 'tap', spot: 'spots', alert: 'alert', bf: 'breakfast' },
          sfx: [['pop', 'alert']],
        },
        {
          say: 'An intrusion prevention system, or IPS, sits inline, right in the path. After the twentieth failed attempt, it blocks the address. At three oh one.',
          cues: { ips: 'prevention', inline: 'inline', blocks: 'blocks', t301: 'oh' },
          sfx: [['thud', 'blocks']],
        },
        {
          say: 'On the exam, watch for the words without affecting traffic. That\'s an IDS: it only sees a copy, so it can never slow anything down. The price is that it can only alert. An IPS can block, but when it guesses wrong, it blocks a real customer.',
          cues: { exam: 'exam', without: 'without', ids2: 'ids', ips2: 'ips', cust: 'guesses' },
        },
        {
          say: 'How do they recognise an attack? Signatures match the patterns of known attacks, like antivirus. Anomaly detection learns what normal looks like and flags anything unusual. It catches new attacks, but it raises more false alarms. Remember that blocked customer? A false alarm is called a false positive: normal traffic flagged as an attack. The opposite, a real attack that slips past, is a false negative, and that\'s the risk signatures run with brand-new attacks.',
          cues: { sig: 'signatures', known: 'known', anom: 'anomaly', normal: 'normal', rem: 'remember', false: 'false', fp: 'positive', fn: 'negative' },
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
          say: 'The booking site runs on two web servers. Customers don\'t pick one. They all go to one address, a virtual IP, and that address belongs to a load balancer. With just one server, one crash would take the whole site down. That\'s called a single point of failure.',
          cues: { two: 'two', one: 'one#2', lb: 'balancer' },
        },
        {
          say: 'It hands each new visitor to the next server in turn. That\'s called round robin. Or it picks whichever server is least busy: least connections. Those two are the names to know first; the reading adds a weighted version of round robin.',
          cues: { turn: 'turn', rr: 'robin', least: 'least', lc: 'connections' },
          sfx: [['tick', 'turn']],
        },
        {
          say: 'Every few seconds, it checks that each server still answers. That\'s a health check. Remember it, because it\'s about to save the day.',
          cues: { chk: 'checks', hc: 'health' },
          sfx: [['tick', 'chk']],
        },
        {
          say: 'At nine o\'clock, server two crashes. Watch what the load balancer does.',
          cues: { nine: 'nine', crash: 'crashes' },
          sfx: [['buzz', 'crash']],
          predict: { id: 'lb-crash', q: 'Server two crashes at 9:00. What happens to new visitors?', options: ['They get an error page until Dana fixes it', 'The next health check fails, and new visitors go to server one', 'Half of them get errors from then on'], answer: 1, reveal: 'Its next health check gets no answer, so the load balancer stops sending anyone to server two. A few requests may fail in the seconds before that check; after it, customers notice nothing.' },
        },
        {
          say: 'Its next health check gets no answer, so server two is taken out of the pool. A few requests may fail in those seconds; after that, customers notice nothing. When Dana fixes it, it passes its checks and rejoins.',
          cues: { no: 'answer', out: 'out', nothing: 'nothing', fix: 'fixes', rejoin: 'passes' },
          sfx: [['click', 'out'], ['chime', 'rejoin']],
        },
        {
          say: 'Some sites need a visitor to stay on one server, say, halfway through a booking. That\'s called persistence, or sticky sessions.',
          cues: { stay: 'stay', half: 'halfway', pers: 'persistence', sticky: 'sticky' },
        },
        {
          say: 'But now the load balancer is the one box everything goes through, so it becomes the single point of failure. That\'s why load balancers are deployed in pairs: if one fails, its partner takes over.',
          cues: { pairs: 'pairs' },
        },
        {
          say: 'On the exam: a load balancer adds capacity and removes the single web server as a point of failure, and load balancers themselves come in pairs.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
    },
    {
      id: 'proxy',
      title: 'Proxies: standing in',
      short: 'Proxies',
      page: 'proxy',
      visual: { kind: 'anim', name: 'proxies' },
      beats: [
        {
          say: 'Next, proxies. They trip people up, because they come in two directions. A proxy makes requests on someone else\'s behalf, so the two sides never talk directly.',
          cues: { proxy: 'proxy', behalf: 'behalf', never: 'never' },
        },
        {
          say: 'A forward proxy stands in for the clinic\'s staff going out. It blocks known malware sites, keeps a log, and caches big downloads, so they cross the internet only once.',
          cues: { fwd: 'forward', staff: 'staff', block: 'blocks', log: 'log', cache: 'caches', once: 'once' },
          sfx: [['buzz', 'block']],
        },
        {
          say: 'A reverse proxy stands in for servers. Customers connect to the proxy and never learn the web servers\' real addresses. The booking site\'s load balancer does this job too: many load balancers also act as reverse proxies. But when a question asks what hides the servers, the answer is a reverse proxy.',
          cues: { rev: 'reverse', cust: 'customers', hide: 'never', lbal: 'balancer' },
        },
        {
          say: 'One more pair. An explicit proxy is set in the browser\'s settings. A transparent proxy sits in the path, usually at the firewall or the gateway, and catches traffic on its way out, with nothing set on the computer at all.',
          cues: { exp: 'explicit', set: 'settings', trans: 'transparent', fwq: 'firewall', nothing: 'nothing' },
        },
        {
          say: 'So: forward for staff going out, reverse for the servers, and explicit or transparent, depending on whether the computer knows the proxy is there.',
          cues: { q: 'forward' },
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
          say: 'Where does the data live? Storage is handed out two ways. File-level storage hands out named files. Block-level storage hands out raw blocks of disk, and the server formats them itself, the way you\'d format a new hard drive. Ask a file-level box for the March invoice, and it hands you that file. A block-level box just hands you blank disk space.',
          cues: { two: 'two', file: 'file-level', named: 'named', block: 'block-level', raw: 'raw', fmt: 'formats' },
        },
        {
          say: 'Now two acronyms that look alike and do very different jobs. A NAS, network attached storage, is a file-sharing appliance on the normal office network. PCs open folders on it, using SMB on Windows or NFS on Linux.',
          cues: { nas: 'nas', office: 'office', smb: 'smb', nfs: 'nfs' },
        },
        {
          say: 'A SAN, a storage area network, is a separate network just for storage. It\'s built with Fibre Channel, a storage-only network with its own switches and adapters, or with iSCSI, which carries storage over normal Ethernet. The servers see its storage as if it were a local disk. That\'s why databases and virtual machine hosts sit on a SAN, while shared office folders live on a NAS.',
          cues: { san: 'san', sep: 'separate', fc: 'fibre', disk: 'disk' },
        },
        {
          say: 'At Brightwater, the X-ray images that every exam room opens live on a NAS. A database that needs fast, disk-like storage would sit on a SAN, like the ones at the cloud provider that runs the booking site.',
          cues: { turn: 'images' },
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
        },
        {
          say: 'Here, the same one as the wired PCs: whatever network its Wi-Fi name is assigned to. The access point bridges: it just passes frames between the air and the cable, like one more switch port. It doesn\'t route, so it doesn\'t create a new network. This is where people go wrong: an access point is not a router.',
          cues: { same: 'same', bridge: 'bridges', route: 'route' },
        },
        {
          say: 'Brightwater\'s six exam rooms run down a long corridor, so Dana installs three access points. All three send out the same network name, the SSID, with the same security. A vet\'s tablet roams from room to room without dropping its connection.',
          cues: { six: 'six', three: 'three', ssid: 'ssid', roam: 'roams' },
          sfx: [['pop', 'three']],
        },
        {
          say: 'With three access points, Dana could set each one up by hand; those are called autonomous. But a second clinic opens next year, so she adds a wireless LAN controller now. It configures every access point from one place and watches the air. It also picks channels. A channel is one slice of the radio band, and two neighbouring access points on the same channel have to take turns, so the controller gives neighbours different ones. Access points run by a controller are called lightweight. Autonomous and lightweight: that\'s the exam pair.',
          cues: { wlc: 'controller', conf: 'configures', air: 'air', chan: 'channels', light: 'lightweight', auto: 'autonomous', turns: 'turns', diff: 'different' },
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
          say: 'Here\'s a problem you can feel. The booking site lives in one data center. A visitor on the other side of the world waits for every image to cross an ocean.',
          cues: { one0: 'one', world: 'world', ocean: 'ocean' },
        },
        {
          say: 'A content delivery network, or CDN, keeps copies of a site\'s content on edge servers all over the world, close to the visitors. The original stays on the origin server.',
          cues: { cdn: 'content', edge: 'edge', close: 'close', origin: 'origin' },
          sfx: [['pop', 'edge']],
        },
        {
          say: 'If the nearby edge has the file, that\'s a hit: it\'s served right there. If not, that\'s a miss: the edge fetches it from the origin once, then keeps it until its time to live runs out. That\'s a timer in seconds, and you\'ll meet it again at the end.',
          cues: { hit: 'hit', miss: 'miss', fetch: 'fetches', keeps: 'keeps', ttl: 'live' },
          sfx: [['chime', 'hit'], ['whoosh', 'fetch']],
        },
        {
          say: 'Personal content, like your own booking, still comes from the origin. The CDN serves the pieces that are the same for everyone.',
          cues: { personal: 'personal', same: 'same' },
        },
        {
          say: 'Don\'t mix a CDN up with a load balancer. A load balancer shares visitors between servers in one place. A CDN copies content to many places, near the visitors.',
          cues: { mixed: 'mix', one: 'one', cdn2: 'cdn#2', many: 'many' },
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
          say: 'Now Dana wants to reach the Records server from home. A VPN, a virtual private network, lets a remote device, or a whole remote network, act as if it were on the private network, right across the public internet.',
          cues: { vpn: 'vpn', act: 'act', pub: 'public' },
        },
        {
          say: 'It takes the original packet, encrypts it, and wraps it inside a new packet, addressed between the two ends of the tunnel. Anyone in the middle sees only the outer packet. That\'s the whole idea: lock it, then wrap it.',
          cues: { orig: 'original', enc: 'encrypts', wrap: 'wraps', ends: 'ends', mid: 'middle' },
          sfx: [['click', 'enc'], ['click', 'wrap'], ['whoosh', 'ends']],
        },
        {
          say: 'A site-to-site VPN joins two whole networks, like the clinic and a second branch. A client-to-site VPN joins one device, like Dana\'s laptop at home. Site-to-site tunnels are usually built with IPsec, a set of protocols that lock up IP packets. Remote users often get an SSL or TLS VPN, which runs over port four forty-three, the same port as secure web.',
          cues: { s2s: 'site-to-site', branch: 'branch', c2s: 'client-to-site', laptop: 'laptop', ipsecS: 'ipsec', tlsS: 'ssl', p443: 'four', sweb: 'secure' },
        },
        {
          say: 'So when Brightwater opens a second clinic across town, the two clinics\' routers keep a site-to-site tunnel up all day, and nobody has to log in.',
          cues: { sun: 'second' },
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
          say: 'The phones send voice over the network, and voice can\'t wait. At twelve thirty, the Records server\'s cloud backup starts, and it fills the internet line. When a link is that full, it\'s called congested.',
          cues: { voice: 'voice', wait: 'wait', backup: 'backup', fills: 'fills' },
        },
        {
          say: 'Quality of service, or QoS, fixes the order. First, classify: these packets are voice. Then mark them, with a priority tag called DSCP. Voice usually gets the mark called EF, expedited forwarding, value forty-six. Then queue: marked voice jumps to the front.',
          cues: { qos: 'quality', classify: 'classify', mark: 'mark', dscp: 'dscp', ef: 'expedited', queue: 'queue', front: 'front' },
          sfx: [['click', 'mark'], ['whoosh', 'front']],
        },
        {
          say: 'And shape the backup, which means capping it at sixty percent of the line, so it can never fill it again. Shaping holds the extra backup traffic in a queue and sends it a little later. Policing, its stricter cousin, usually drops the extra.',
          cues: { shape: 'shape', sixty: 'sixty', holds: 'holds', police: 'policing' },
        },
        {
          say: 'Notice that QoS didn\'t make the line any faster. It only changed who waits. If you remember one thing about QoS, make it that.',
          cues: { faster: 'faster', waits: 'waits' },
        },
        {
          say: 'On the exam: QoS doesn\'t add bandwidth. Its priority queue only matters when a link is congested.',
          pin: { type: 'exam', at: 'top' },
        },
      ],
    },
    {
      id: 'ttl',
      title: 'Two kinds of TTL',
      page: 'ttl',
      visual: { kind: 'anim', name: 'two-ttls' },
      beats: [
        {
          say: 'Last, a classic trick: two completely different things share one name, TTL, time to live.',
          cues: { two: 'two', ttl: 'ttl' },
        },
        {
          say: 'In an IP packet, TTL counts hops. Every router lowers it by one. At zero, the packet is dropped, and the sender gets an ICMP message back: time exceeded. That\'s what stops a packet from looping forever. In IPv6, the same field is called the hop limit.',
          cues: { hops: 'hops', one: 'one', zero: 'zero', exc: 'exceeded', loop: 'looping' },
          sfx: [['buzz', 'zero']],
        },
        {
          say: 'Traceroute, the tool that lists every router on a path, uses that on purpose. It sends probes with a TTL of one, then two, then three, and every router that drops one sends back a time exceeded message, with its own address on it.',
          cues: { tr: 'traceroute', t1: 'one', t2: 'two', t3: 'three', away: 'address' },
          sfx: [['tick', 't1'], ['tick', 't2'], ['tick', 't3']],
        },
        {
          say: 'In DNS, TTL counts seconds: how long an answer may be cached. Lower it well before you move a server, at least one old time to live ahead, so the change spreads quickly.',
          cues: { dns: 'dns', sec: 'seconds', cache: 'cached', lower: 'lower' },
        },
        {
          say: 'Here\'s a handy trick. A ping reply comes back with a TTL of one hundred eighteen. Replies usually start at sixty-four, one twenty-eight, or two fifty-five, so this one probably started at one twenty-eight, and crossed about ten routers. It\'s a clue, not proof, because the starting value can be changed.',
          cues: { ping: 'ping', n118: 'eighteen', s64: 'sixty-four', s128: 'twenty-eight', s255: 'fifty-five', prob: 'probably', crossed: 'crossed' },
          predict: { id: 'ttl-118', q: 'A ping reply shows TTL=118. Replies usually start at 64, 128, or 255. About how many routers did it cross?', options: ['8', '10', '118', '128'], answer: 1, reveal: 'About ten. 118 is just under 128, so it probably started at 128 (often a Windows machine), and 128 − 118 = 10. It\'s a clue, not proof: the starting value can be changed.' },
        },
        {
          say: 'Lab five, Going Online, connects the clinic to its provider, and you watch the TTL drop in Packet Tracer.',
          pin: { type: 'lab', lab: 'ch1-2-going-online', at: 'top' },
        },
      ],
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
          say: 'The firewall checks that it\'s allowed in. The IPS looks inside for attacks. The load balancer, which here also acts as the reverse proxy, picks a server. The server builds the page. And one box you didn\'t see: the images come from a CDN edge near the customer.',
          cues: { fw: 'firewall', ips: 'ips', lb: 'balancer', rp: 'reverse', srv: 'builds', cdn: 'cdn' },
          sfx: [['click', 'fw'], ['click', 'ips'], ['click', 'lb'], ['pop', 'srv'], ['chime', 'cdn']],
        },
        {
          say: 'Here\'s the question I promised you. For any question that asks which device, ask what the scenario needs done. A basic firewall allows or blocks by address and port. An IPS blocks attacks inline, while an IDS only alerts, from a copy. A load balancer shares the load, and a CDN keeps copies near the visitors. Try it on the next exam question you see.',
          cues: { done: 'done', try: 'try', q1: 'firewall', q2: 'ips', q3: 'ids', q4: 'balancer', q5: 'cdn' },
          predict: { id: 'final-match', kind: 'match', q: 'Match each box to the job it does.', itemLabel: 'Box', items: ['CDN', 'IPS', 'Load balancer', 'Firewall', 'IDS'], targets: ['Allows or blocks by address and port', 'Blocks attacks it spots inside allowed traffic', 'Shares visitors across servers', 'Serves copies near the visitors', 'Alerts on attacks without touching traffic'], answer: [3, 1, 2, 0, 4], reveal: 'Firewall: allow or block by address and port. IPS: blocks attacks inline. IDS: only alerts, from a copy. Load balancer: shares the load. CDN: copies near the visitors.' },
        },
      ],
    },
    {
      id: 'homework',
      title: 'Your homework',
      short: 'Homework',
      visual: { kind: 'anim', name: 'class-plan', mode: 'homework', rowCues: ['p', 'l5', 'l6', 'l7', 'quiz', 'next'] },
      beats: [
        { say: 'Now, your homework. Start with the chapter\'s thirteen pages. They go deeper on every box from today, with more examples, at your own pace.', cues: { p: 'thirteen' } },
        { say: 'Then the labs, in this order, because each one opens the file the last one saved. Lab five, Going Online, starts from your Lab three file, the ticket one. You connect the clinic to its provider and watch the TTL drop. In Lab six, Exam Room Wi-Fi, you add an access point and prove that it bridges. And in Lab seven, Draw the Line, you write your first firewall rules.', cues: { l5: 'going', l6: 'exam', l7: 'draw' } },
        { say: 'Then take the chapter quiz; eighty percent finishes the chapter. Next class is chapter one point three: the cloud, where all of these boxes can run as software. I\'ll see you there.', cues: { quiz: 'quiz', next: 'next' } },
      ],
    },
  ],
}

export default LESSON_1_2
