// Narrated video lesson for chapter 1.3 (cloud concepts and connectivity options). An ORIGINAL script written for
// listening, in the teacher voice, following the version 2 template documented at the top of ch-1-1-lesson.js.
//
// SOURCE OF TRUTH: the approved video plan, docs/video-plans/network-plus-1-3.md (APPROVED v3, 2026-12-10). Every `say`
// is copied from the plan's SAY lines word for word, and every cue from its SHOW / Phone lines («word» → key = the word
// lower-cased without punctuation, «word#2» = its second occurrence in the beat, «word→key» = an explicit key). Change
// the plan first, then this file; the `// bN` comment above each beat is the plan's beat label (b1b, b2b… are extra
// beats the plan inserted, so array indexes run ahead of the labels from the first one).
// New animation components live in src/components/guide/lessonAnims/np-1-3.js (open … nfv, scaling, multitenancy,
// MiniChart, OutPill, title-cloud) and np-1-3b.js (the shared VpcMap drawing + vpc, gateways, sg-lists, connectivity,
// final); the plan's "Component changes" section lists what changes in teach.js (part-map, class-plan) and KIT.
//
// Story: two problems for Dana. (1) Vaccination season triples bookings for six weeks, so a server sized for the busiest
// week sits idle for the other forty-six. (2) The booking database must download updates at 2 a.m. but nobody on the
// internet may ever reach it: "Out, but never in." The booking site already runs in the cloud; this week Dana builds its
// network there properly. She picks IaaS, keeps Records in the clinic (hybrid), builds a VPC (10.20.0.0/16) with a
// public (10.20.1.0/24) and a private (10.20.2.0/24) subnet, an internet gateway and a NAT gateway (203.0.113.9), a
// security group on the database and a stateless security list on the private subnet, a site-to-site VPN back to the
// clinic, and an autoscaling rule. Problem 1 is solved in scaling (the cold-open chart's flat line becomes a stepped
// line), problem 2 in gateways and final ("Out, but never in" + ✓). Three spoken guesses, each answered aloud in the
// next beat (pauses stay off): service-models b6 → b7, gateways b2 → b2b, sg-lists b7 → b8.
//
// Scenes (17, 119 beats, ≈ 5,720 words, one part): open (cloud-rush) · title (title-cloud) · map (part-map, single part)
// · plan (class-plan intro) · cloud-why (cloud-what) · shared (shared-resp) · service-models (resp-stack, exam pin)
// · deployment (deploy-models) · nfv (nfv-boxes) · vpc (vpc-build, exam pin) · gateways (nat-gw) · sg-lists (sg-list)
// · connectivity (vpn-dx, exam pin) · scaling (autoscale, exam pin) · multitenancy (tenants) · final (cloud-day)
// · homework (class-plan homework). Labs 8, 9 and 10 (network-plus-guide.js) are named in the class plan and homework
// rows; there are no lab pins. Sound effects: only the plan's three chimes (service-models `hers`, scaling `solved`,
// final `solved`). Not recorded yet: no audio module and no marks file (lessons.js registers the bare lesson).

export const CHAPTER_1_3_MAP = {
  chapter: 'Chapter 1.3 · Cloud concepts',
  parts: [
    {
      title: 'Cloud concepts and connectivity',
      // replaced with the recorded length after recording (the part-map shows it on the map scene's «longest» cue)
      minutes: 34,
      items: ['What the cloud really is', 'IaaS, PaaS, and SaaS', 'Public, private, and hybrid', 'NFV', 'VPCs and subnets', 'Internet and NAT gateways', 'Security groups and lists', 'VPN and Direct Connect', 'Scaling and elasticity', 'Multitenancy'],
    },
  ],
}

const LESSON_1_3 = {
  id: 'np-1-3',
  version: 2,
  title: 'The Cloud: Building Brightwater\'s Network Where Someone Else Owns the Hardware',
  blurb: 'What makes something cloud, shared responsibility, IaaS, PaaS and SaaS, public, private and hybrid clouds, NFV, a VPC with public and private subnets, internet and NAT gateways, security groups and lists, VPN or Direct Connect, scalability versus elasticity, and multitenancy, as Dana solves two problems for the booking site.',
  minutes: 34,
  readyCheck: [
    {
      q: 'A database must download updates every night, but nothing on the internet may ever be able to reach it. Where does its subnet send traffic bound for the internet?',
      options: {
        A: 'Straight to the internet gateway',
        B: 'To a NAT gateway',
        C: 'To the VPN gateway',
        D: 'Nowhere: it stays local',
      },
      answer: 'B',
      explain: {
        A: 'The internet gateway only works for servers with their own public address, and it lets the internet start connections in. The database has no public address, so the replies would have nowhere to come back to.',
        B: 'Right. A NAT gateway lets conversations that started inside get back in, and drops anything the internet starts: out, but never in.',
        C: 'The VPN gateway leads to the clinic through the tunnel, not to the internet.',
        D: 'With only the local route, the database could never download its updates.',
      },
      rewatch: 'gateways',
    },
    {
      q: 'Which service model leaves the operating system and the runtime to the provider, while you bring the application and your data?',
      options: {
        A: 'IaaS',
        B: 'PaaS',
        C: 'SaaS',
        D: 'On-premises',
      },
      answer: 'B',
      explain: {
        A: 'With IaaS, everything from the operating system up is still yours to install and patch.',
        B: 'Right. Platform as a service runs the operating system and the runtime; you bring the application and your data.',
        C: 'With SaaS, the provider runs the whole application too. Only your data and who can access it are left for you.',
        D: 'On-premises, every layer is yours.',
      },
      rewatch: 'service-models',
    },
    {
      q: 'A stateless subnet list allows TCP 5432 in, but has no outbound rule for the web server\'s high ports. The web server sends a database query. What happens?',
      options: {
        A: 'It works: replies to an allowed query are let out automatically',
        B: 'The query is blocked on its way in',
        C: 'The query gets in, but the reply is dropped on its way out, so the web server times out',
        D: 'The database\'s security group drops the query',
      },
      answer: 'C',
      explain: {
        A: 'That is how a stateful security group behaves. A stateless list has no memory: it checks the reply like any other packet.',
        B: 'The inbound rule allows TCP 5432, so the query gets in fine.',
        C: 'Right. The reply hits the final deny on its way out. Stateless means you write the reply rule too.',
        D: 'The group allows the database\'s port from the web servers, and it remembers the conversation, so it lets the reply out.',
      },
      rewatch: 'sg-lists',
    },
    {
      q: 'The subnet\'s security list denies a range of addresses that the server\'s security group would allow. Does traffic from that range reach the server?',
      options: {
        A: 'Yes: the group is closer to the server, so it wins',
        B: 'Yes: an allow always beats a deny',
        C: 'No: traffic has to pass both, and the list stops it at the subnet\'s edge',
        D: 'Only the replies get through',
      },
      answer: 'C',
      explain: {
        A: 'Neither one overrides the other. Traffic has to pass both.',
        B: 'There is no "allow beats deny" between the two. Each one has to let the packet through.',
        C: 'Right. That is defense in depth: the list stops it at the subnet\'s edge, and the server\'s group never even sees it.',
        D: 'There is no reply without a request, and the request never gets past the list.',
      },
      rewatch: 'sg-lists',
    },
    {
      q: 'Which way of connecting the clinic to its VPC is private, but not encrypted by default?',
      options: {
        A: 'A site-to-site VPN',
        B: 'A client-to-site VPN',
        C: 'Direct Connect',
        D: 'The internet gateway',
      },
      answer: 'C',
      explain: {
        A: 'A site-to-site VPN is encrypted, and it runs across the ordinary internet.',
        B: 'A client-to-site VPN is for single users, and it is encrypted too.',
        C: 'Right. Direct Connect is a dedicated private circuit, but it isn\'t encrypted by default. You add encryption on top, for example a VPN across it.',
        D: 'The internet gateway connects the VPC to the public internet, so it isn\'t private at all.',
      },
      rewatch: 'connectivity',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'Two problems for Dana',
      short: 'Two problems',
      noIntro: true,
      page: 'cloud-why',
      visual: { kind: 'anim', name: 'cloud-rush' },
      beats: [
        // b0
        {
          say: 'Let me start with two problems Dana, your mentor at Brightwater, has to solve this week. The first one is a calendar problem. Every spring, vaccination season hits, and bookings on the clinic\'s website triple. For six weeks, the phones and the website are slammed. Then it calms right back down.',
          cues: { two: 'two', mentor: 'mentor', calendar: 'calendar', spring: 'spring', triple: 'triple', six: 'six', calms: 'calms' },
        },
        // b1
        {
          say: 'If the booking site ran on a server in the back office, that server would have to be big enough for the busiest week of the year. Which means for the other forty-six weeks, it would mostly sit there idle. Paid for, powered on, and bored.',
          cues: { server: 'server', office: 'office', busiest: 'busiest', year: 'year', fortysix: 'forty-six', paid: 'paid', powered: 'powered', bored: 'bored' },
        },
        // b2
        {
          say: 'The second problem is a security problem. The booking database holds every customer\'s phone number and every pet\'s records. It has to download security updates every single night at two in the morning. And yet nobody on the internet must ever be able to reach it. Out, but never in.',
          cues: { second: 'second', database: 'database', phone: 'phone', updates: 'updates', am: 'two', nobody: 'nobody', out: 'out' },
        },
        // b3
        {
          say: 'How can both of those be true? By the end of today\'s class, you\'ll know exactly how Dana solves both, using the cloud. Let\'s go.',
          cues: { both: 'both', class: 'class', dana: 'dana', cloud: 'cloud' },
        },
      ],
    },
    {
      id: 'title',
      title: 'The Cloud',
      noIntro: true,
      visual: { kind: 'anim', name: 'title-cloud', kicker: 'Network+ · Chapter 1.3', title: 'The Cloud', sub: 'Cloud concepts and connectivity options: where servers live and how you reach them.', icons: ['cloud', 'server', 'fork', 'door', 'lock', 'vm'] },
      beats: [
        // b0
        {
          say: 'This is chapter one point three: cloud concepts and connectivity options.',
          cues: { almost: 'cloud' },
        },
      ],
    },
    {
      id: 'map',
      title: 'The chapter map',
      short: 'The map',
      visual: { kind: 'anim', name: 'part-map', ...CHAPTER_1_3_MAP, current: 0, previewCue: 'preview', minutesCue: 'mins', itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7', 'i8', 'i9', 'i10'] },
      beats: [
        // b0
        {
          say: 'Here\'s the map for today: one class, the longest so far, because the cloud brings a lot of new vocabulary, and I want you to really understand each piece.',
          cues: { here: 'map', mins: 'longest', preview: 'lot' },
        },
        // b1
        {
          say: 'First the big ideas: what the cloud really is, the three service models, and the three deployment models. Then a short stop at network functions as software. Then the building part: designing Brightwater\'s own network inside the cloud, with its subnets, its two kinds of gateway, and its two kinds of security rules. Then how the clinic connects to it, how it grows and shrinks, and what it means to share a building with strangers.',
          cues: { i1: 'really', i2: 'service', i3: 'deployment', i4: 'software', i5: 'subnets', i6: 'gateway', i7: 'rules', i8: 'connects', i9: 'grows', i10: 'strangers' },
        },
      ],
    },
    {
      id: 'plan',
      title: 'Class plan',
      visual: { kind: 'anim', name: 'class-plan', mode: 'intro', rowCues: ['today', 'p', 'l8', 'l9', 'l10', 'quiz'], labSlots: { cue: 'three', numCue: 'order', chainCue: 'saved' }, labDesc: { 'ch1-3-a-vpc-of-our-own': 'Build both subnets; prove only the public one is reachable', 'ch1-3-the-nat-gateway': 'The database gets its way out', 'ch1-3-a-private-line': 'The tunnel back to the clinic' } },
      beats: [
        // b0
        {
          say: 'And here\'s how this chapter works, same as always. This video is today\'s class. Your homework afterwards: read all eleven pages of the chapter.',
          cues: { today: 'video', p: 'eleven' },
        },
        // b1
        {
          say: 'Then three labs in Packet Tracer, in order, each one opening the file the last one saved: Lab eight, A VPC of Our Own. Lab nine, The NAT Gateway. And Lab ten, A Private Line to the Cloud. Then the chapter quiz to finish.',
          cues: { three: 'three', order: 'order', saved: 'saved', l8: 'eight', l9: 'nine', l10: 'ten', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'cloud-why',
      title: 'What the cloud actually is',
      short: 'What the cloud is',
      page: 'cloud-why',
      visual: { kind: 'anim', name: 'cloud-what' },
      beats: [
        // b0
        {
          say: 'So, what is the cloud? Strip away the marketing, and it\'s a plain idea. Instead of buying servers and putting them in your own building, you rent computing from a company that runs huge data centers, and you pay for what you use. That company is called a cloud provider. Amazon, Microsoft and Google are the biggest.',
          cues: { marketing: 'marketing', plain: 'plain', buying: 'buying', rent: 'rent', pay: 'pay', provider: 'provider', amazon: 'amazon' },
        },
        // b1
        {
          say: 'The opposite is called on-premises, or on-prem: equipment you own, in a room you control. Brightwater\'s Records server in the back office is on-prem. The booking site from last chapter runs in the cloud, and this week Dana is building its network there properly, from scratch.',
          cues: { onpremises: 'on-premises', control: 'control', records: 'records', booking: 'booking', week: 'week', network: 'network' },
        },
        // b2
        {
          say: 'But what makes something cloud, rather than just somebody else\'s server? There are five characteristics, and the whole industry borrows them from a U.S. government definition, by NIST. Let\'s take them one at a time.',
          cues: { somebody: 'somebody', five: 'five', nist: 'nist', time: 'time' },
        },
        // b3
        {
          say: 'One: on-demand self-service. You create servers and networks yourself, from a web page or a script, without phoning anyone. Two: broad network access. You reach and manage everything over the network.',
          cues: { selfservice: 'self-service', create: 'create', yourself: 'yourself', phoning: 'phoning', broad: 'broad', reach: 'reach', manage: 'manage' },
        },
        // b4
        {
          say: 'Three: resource pooling. The provider\'s hardware is shared by many customers. Your virtual machine might sit on the same physical server as a stranger\'s. Four: rapid elasticity. Capacity grows and shrinks quickly, often automatically. That\'s the answer to Dana\'s spring problem, and we\'ll build it later.',
          cues: { pooling: 'pooling', shared: 'shared', machine: 'machine', strangers: 'stranger\'s', elasticity: 'elasticity', spring: 'spring', later: 'later' },
        },
        // b5
        {
          say: 'And five: measured service. Usage is metered, so you pay per hour, per gigabyte, or per request, just like an electricity bill.',
          cues: { measured: 'measured', hour: 'hour', electricity: 'electricity' },
        },
      ],
    },
    {
      id: 'shared',
      title: 'Whose job is it?',
      page: 'cloud-why',
      visual: { kind: 'anim', name: 'shared-resp', enter: 'match' },
      beats: [
        // b0
        {
          say: 'That electricity comparison is worth holding on to. A hundred years ago, a factory ran its own generator. It bought it, fixed it, and had to size it for the busiest day of the year. Sound familiar? Today it plugs into the grid and pays for what it uses. Owning the generator is on-prem. The power company is the cloud provider. And the meter is measured service.',
          cues: { holding: 'holding', factory: 'factory', generator: 'generator', bought: 'bought', fixed: 'fixed', busiest: 'busiest', familiar: 'familiar', grid: 'grid', pays: 'pays', onprem: 'on-prem', provider: 'provider', measured: 'measured' },
        },
        // b1
        {
          say: 'Here\'s where the analogy breaks, and it\'s important. Electricity is the same everywhere. Cloud services aren\'t. You still choose and configure what you rent, and a mistake in your settings is still your mistake.',
          cues: { breaks: 'breaks', same: 'same', choose: 'choose', mistake: 'mistake' },
        },
        // b2
        {
          say: 'That\'s called the shared responsibility model. The provider secures the buildings, the hardware, and their own software. You secure what you build on top. If the data center\'s power fails, that\'s the provider\'s problem. If Dana leaves the booking server\'s remote-login port open to the whole internet, that one\'s hers.',
          cues: { shared: 'shared', secures: 'secures', buildings: 'buildings', hardware: 'hardware', software: 'software', secure: 'secure', power: 'power', remotelogin: 'remote-login' },
        },
        // b3
        {
          say: 'Exactly where that line falls depends on what you rent, which is our next topic.',
          cues: { line: 'line' },
        },
      ],
    },
    {
      id: 'service-models',
      title: 'IaaS, PaaS, SaaS',
      page: 'service-models',
      visual: { kind: 'anim', name: 'resp-stack' },
      beats: [
        // b0
        {
          say: 'Running any application takes a stack of layers. At the bottom, the building, the servers, the storage and the network. On top of that, virtualization: software called a hypervisor splits each server into virtual machines. Then the operating system and the runtime, the engine the app\'s code runs on, like Java or Python. Then the application. And on top, your data and who\'s allowed to see it.',
          cues: { building: 'building', virtualization: 'virtualization', operating: 'operating', app: 'application#2', data: 'data', hypervisor: 'hypervisor', runtime: 'runtime' },
        },
        // b1
        {
          say: 'On-premises, every layer is yours. You buy it, you run it, you patch it.',
          cues: { onpremises: 'on-premises', every: 'every', patch: 'patch' },
        },
        // b2
        {
          say: 'Now the first model: IaaS, infrastructure as a service. The provider gives you raw building blocks: virtual machines, storage and networks. Everything from the operating system up is still yours to install and patch. Most control, most work.',
          cues: { iaas: 'iaas', prov2: 'provider', everything: 'everything', control: 'control' },
        },
        // b3
        {
          say: 'PaaS, platform as a service. The provider also runs the operating system and the runtime. You bring the application and your data. The platform runs your app on servers it patches itself, and can add capacity when it\'s busy. A managed database service is a good example: you create the tables, but you never log in to the server underneath.',
          cues: { paas: 'paas', also: 'also', bring: 'bring', patches: 'patches', database: 'database', tables: 'tables', underneath: 'underneath' },
        },
        // b4
        {
          say: 'And SaaS, software as a service. The provider runs the whole application. You just use it, usually in a browser, like web email. What\'s left for you? Only your data, and who has access to it.',
          cues: { saas: 'saas', whole: 'whole', email: 'email', only: 'only', access: 'access' },
        },
        // b5
        {
          say: 'Notice the top row. In every single column, it says you. Your data and who can access it are always your responsibility, whatever you rent. That\'s a favorite exam trap.',
          cues: { top: 'top', single: 'single', always: 'always', trap: 'trap' },
        },
        // b6
        {
          say: 'So which one does Dana actually pick for Brightwater? She wants full control, so she rents virtual machines and patches their operating systems herself, including the database server\'s updates at two in the morning. Which model is that? Think about where the line falls.',
          cues: { pick: 'pick', rents: 'rents', herself: 'herself', two: 'two', line: 'line' },
        },
        // b7
        {
          say: 'The operating system is hers, so it\'s IaaS. If you found the line first and then read the answer off it, that\'s exactly the method the exam rewards. That\'s the design we\'ll build for the rest of today\'s class.',
          cues: { hers: 'hers', method: 'method', build: 'build' },
          sfx: [['chime', 'hers']],
        },
        // b8
        {
          say: 'Now let me make it concrete: one booking site, built three ways. With IaaS, Dana\'s pick, she rents a virtual machine and installs Linux, a web server and a database herself, and patches all three every month. With PaaS, she uploads the site\'s code and stores bookings in a managed database: the provider patches the operating systems. With SaaS, she just subscribes to ready-made veterinary booking software, sets the opening hours, and manages the staff logins.',
          cues: { concrete: 'concrete', site: 'site', danas: 'dana\'s', installs: 'installs', month: 'month', uploads: 'uploads', managed: 'managed', subscribes: 'subscribes', hours: 'hours', logins: 'logins' },
        },
        // b9
        {
          say: 'To remember it: infrastructure, platform, software. As you go from I, to P, to S, you hand over more of the stack. Less control, but less work. On the job, this decides who patches what. When a new operating-system flaw is announced, an IaaS customer patches it that night; a PaaS or SaaS customer waits for the provider. Outside the objective list, you may also hear NaaS, network as a service: the same idea, applied to things like firewalls.',
          cues: { remember: 'remember', infrastructure: 'infrastructure', platform: 'platform', software: 'software', hand: 'hand', less: 'less', job: 'job', flaw: 'flaw', night: 'night', waits: 'waits', naas: 'naas' },
        },
        // b10
        { pin: { type: 'exam' }, say: 'On the exam: most control over the operating system means IaaS. Developers just deploying code means PaaS. Least management, a ready-made app in the browser, means SaaS.' },
      ],
    },
    {
      id: 'deployment',
      title: 'Public, private, hybrid',
      page: 'deployment',
      visual: { kind: 'anim', name: 'deploy-models' },
      beats: [
        // b0
        {
          say: 'Service models answer: how much do I rent? Deployment models answer a different question: whose cloud is it, and who else is using it?',
          cues: { rent: 'rent', deployment: 'deployment', whose: 'whose' },
        },
        // b1
        {
          say: 'A public cloud is run by a provider and shared by many customers over the internet. Each customer\'s things are kept separate, but they sit on the same pool of hardware. Huge scale, and you pay only for what you use.',
          cues: { public: 'public', many: 'many', separate: 'separate', pool: 'pool', pay: 'pay' },
        },
        // b2
        {
          say: 'A private cloud gives one organization the same self-service, elastic style of computing, but on infrastructure used only by that organization. It can be in its own data center, or hosted by a provider and dedicated to it. You pay for all of the capacity, whether you use it or not. So why choose it? Usually because strict rules control where and how the data is kept, or because the organization needs maximum control and isolation.',
          cues: { private: 'private', organization: 'organization', selfservice: 'self-service', only: 'only', hosted: 'hosted', dedicated: 'dedicated', all: 'all', why: 'why', rules: 'rules', kept: 'kept', maximum: 'maximum' },
        },
        // b3
        {
          say: 'And a hybrid cloud combines the two, or a cloud and on-prem systems, connected so they work together.',
          cues: { hybrid: 'hybrid', onprem: 'on-prem', connected: 'connected' },
        },
        // b4
        {
          say: 'Think of it like a place to stay. Public cloud is a hotel: anyone can book a room, it\'s all maintained for you, and you pay per night. Private cloud is owning a house: it\'s all yours, and you pay for every room whether you use it or not. Hybrid is owning the house and booking hotel rooms for the relatives at the holidays. And the relatives walking over for dinner? That\'s the secure link between them.',
          cues: { stay: 'stay', hotel: 'hotel', anyone: 'anyone', maintained: 'maintained', night: 'night', house: 'house', yours: 'yours', every: 'every', own2: 'owning#2', holidays: 'holidays', dinner: 'dinner' },
        },
        // b5
        {
          say: 'Brightwater is going hybrid. The booking website runs in a public cloud, where customers can reach it from anywhere and it can grow in the spring. Patient records stay in the clinic, on-prem. And a secure link joins the two, so the booking system can check a pet\'s vaccinations in the records. Public cloud plus on-prem, connected: that makes Brightwater a hybrid cloud.',
          cues: { website: 'website', anywhere: 'anywhere', spring: 'spring', records: 'records', link: 'link', check: 'check', con5: 'connected', hyb5: 'hybrid#2' },
        },
        // b6
        {
          say: 'A common hybrid trick has a name: cloud bursting. Apps and their jobs, called workloads, normally run in the private cloud. When it runs out of room, the overflow bursts into the public cloud for a while.',
          cues: { bursting: 'bursting', workloads: 'workloads', room: 'room', overflow: 'overflow', while: 'while' },
        },
        // b7
        {
          say: 'Two traps to watch for. First, private is about who shares the hardware, not about security. A public cloud network can be locked down tightly, and a private cloud can be set up badly. Second, you may see community cloud as an answer: several organizations with the same needs sharing one cloud, like a group of hospitals with the same privacy rules. It\'s not on the objective list, but it\'s a real model and a common distractor.',
          cues: { traps: 'traps', hardware: 'hardware', security: 'security', locked: 'locked', badly: 'badly', community: 'community', several: 'several', hospitals: 'hospitals', objective: 'objective', distractor: 'distractor' },
        },
      ],
    },
    {
      id: 'nfv',
      title: 'Network functions as software',
      short: 'NFV',
      page: 'nfv',
      visual: { kind: 'anim', name: 'nfv-boxes' },
      beats: [
        // b0
        {
          say: 'Before we build Brightwater\'s cloud network, one idea that makes it all possible. In chapter one point two, you met virtual appliances: a firewall or a router running as software instead of on its own box. Network functions virtualization, NFV for short, takes that idea from one box to a whole network.',
          cues: { idea: 'idea', chapter: 'chapter', virtual: 'virtual', router: 'router', box: 'box', nfv: 'nfv', whole: 'whole' },
        },
        // b1
        {
          say: 'Picture a chain of clinics opening a new branch. The old way, each branch gets three boxes: a router, a firewall, and a WAN optimizer. A WAN, a wide area network, is the links between sites, and the optimizer compresses traffic over them to make slow links feel faster. Three boxes to ship, to rack, and to keep running.',
          cues: { branch: 'branch', rtr1: 'router', fw1: 'firewall', opt1: 'optimizer', sites: 'sites', compresses: 'compresses', ship: 'ship', rack: 'rack', running: 'running' },
        },
        // b2
        {
          say: 'With NFV, the branch gets one standard server. All three jobs run on it as software, each in its own virtual machine. Each one is called a virtual network function, a VNF. Here\'s the part people mix up. One virtual firewall on its own is just a virtual appliance. NFV is the whole system: a pool of standard servers, plus management software that starts, connects and scales these functions for you.',
          cues: { one: 'one', jobs: 'jobs', machine: 'machine', vnf: 'vnf', mix: 'mix', appliance: 'appliance', system: 'system', management: 'management', scales: 'scales' },
        },
        // b3
        {
          say: 'Traffic is steered from one function to the next, router, then firewall, then optimizer, just as if the boxes were cabled together. That\'s called service chaining.',
          cues: { steered: 'steered', rtr3: 'router', fw3: 'firewall', opt3: 'optimizer', chaining: 'chaining' },
        },
        // b4
        {
          say: 'And here\'s why it matters. Need a second firewall? Start another copy, in minutes, not weeks. A firewall update? It\'s a software change, pushed from head office. Quiet month? Shut copies down.',
          cues: { second: 'second', copy: 'copy', minutes: 'minutes', update: 'update', pushed: 'pushed', shut: 'shut' },
        },
        // b5
        {
          say: 'This is also why cloud networking feels instant. When you create a gateway or a load balancer in a cloud console, nobody walks into a data center with a box. The provider\'s software starts it on shared servers. NFV is often paired with SDN, software-defined networking, which controls the network centrally. That\'s chapter one point eight. And that\'s the first half of today done: what the cloud is, who\'s responsible for what, the service and deployment models, and NFV. From here on, it\'s one design, built step by step.',
          cues: { instant: 'instant', create: 'create', nobody: 'nobody', starts: 'starts', sdn: 'sdn', centrally: 'centrally', chap18: 'eight', half: 'half', onedesign: 'design' },
        },
      ],
    },
    {
      id: 'vpc',
      title: 'Your own network in someone else\'s cloud',
      short: 'VPCs and subnets',
      page: 'vpc',
      visual: { kind: 'anim', name: 'vpc-build' },
      beats: [
        // b0
        {
          say: 'Now let\'s build. Brightwater\'s booking servers will sit on hardware shared with thousands of other customers. So how does Dana give them their own network, with her own addresses and her own rules, that nobody else can see? With a virtual private cloud: a VPC. Microsoft calls it a VNet.',
          cues: { thousands: 'thousands', own: 'own', addresses: 'addresses', rules: 'rules', nobody: 'nobody', vpc: 'vpc', vnet: 'vnet' },
        },
        // b1
        {
          say: 'A VPC is a private, isolated network that you define inside the provider\'s public cloud. Careful with that name: a virtual private cloud is not a private cloud. The hardware underneath is still shared. Your network is isolated by software.',
          cues: { isolated: 'isolated', define: 'define', careful: 'careful', not: 'not', shared: 'shared', software: 'software' },
        },
        // b1b
        {
          say: 'Think of a business park. The provider owns the land; you lease a fenced plot and lay out your own roads. The VPC is your plot, the areas inside it will be your subnets, and the road signs will be your route tables. Where it breaks: a real fence is visible. A VPC\'s walls are software, and one wrong route or rule can quietly open a door.',
          cues: { park: 'park', plot: 'plot', roads: 'roads', areas: 'areas', signs: 'signs', breaks: 'breaks', visible: 'visible', walls: 'walls', quietly: 'quietly' },
        },
        // b2
        {
          say: 'Dana makes four decisions. First, an address range for the whole VPC: ten dot twenty dot zero dot zero, slash sixteen. That slash number says how much of the address is fixed. Slash sixteen fixes the first two numbers, ten and twenty, so the range runs from ten dot twenty dot zero dot zero all the way to ten dot twenty dot two fifty-five dot two fifty-five. That\'s sixty-five thousand five hundred and thirty-six addresses. Don\'t memorize that number: slash sixteen is simply the big range.',
          cues: { four: 'four', first: 'first', range: 'range', slash: 'slash', ruler: 'address#2', fixed: 'fixed', fixes: 'fixes', runs: 'runs', way: 'way', sixtyfive: 'sixty-five', memorize: 'memorize', big: 'big' },
        },
        // b2b
        {
          say: 'Notice what kind of addresses these are. Ten dot anything is a private range. It\'s meant for inside networks, and routers on the internet won\'t carry it. To be reached from the internet, a machine needs a public address, one that\'s unique in the whole world. Chapter one point seven lists the private ranges. For today, remember: ten dot twenty is private.',
          cues: { notice: 'notice', anything: 'anything', private: 'private', carry: 'carry', public: 'public', seven: 'seven', remember: 'remember' },
        },
        // b3
        {
          say: 'Second, split it into subnets. A public subnet, ten dot twenty dot one dot zero slash twenty-four. Slash twenty-four fixes three numbers, so that\'s two hundred and fifty-six addresses. And a private subnet, ten dot twenty dot two dot zero slash twenty-four.',
          cues: { second: 'second', pub3: 'public', three: 'three', priv3: 'private' },
        },
        // b4
        {
          say: 'Third decision: route tables. Fourth: security rules. We\'ll do the route tables right now, because they\'re the whole secret.',
          cues: { third: 'third', fourth: 'fourth', secret: 'secret' },
        },
        // b5
        {
          say: 'Every subnet has a route table. Each line reads: traffic for this destination goes to this target. Here\'s the public subnet\'s table. Line one: ten dot twenty dot zero dot zero slash sixteen goes to local. Anything inside the VPC stays inside the VPC. That line always exists. Line two: zero dot zero dot zero dot zero slash zero, which means anything else, goes to the internet gateway, the VPC\'s door to the internet.',
          cues: { table: 'table', destination: 'destination', one: 'one', ten: 'ten', local: 'local', stays: 'stays', always: 'always', two: 'two', zero: 'zero#3', else: 'else', gateway: 'gateway', door: 'door' },
        },
        // b6
        {
          say: 'Now the private subnet\'s table. Line one, exactly the same: local. Line two: anything else goes to the NAT gateway, a second kind of door, one where conversations can only start from the inside. More on it in the next scene. And that\'s it: that one line is the only difference between a public subnet and a private one.',
          cues: { ptab: 'private', same: 'same', nat: 'nat', only: 'only', next: 'next', difference: 'difference' },
        },
        // b7
        {
          say: 'This is the part people mix up. A public subnet isn\'t a setting on the server: it comes from the subnet\'s route. And a server in it is reachable from the internet only if its subnet routes to the internet gateway, it has a public address, and the security rules allow it.',
          cues: { mix: 'mix', server: 'server', route: 'route', routes: 'routes', address: 'address', allow: 'allow' },
        },
        // b8
        {
          say: 'So where does everything go? The load balancer and the booking web servers face customers, so they go in the public subnet. The booking database, ten dot twenty dot two dot ten, goes in the private one. It\'s never exposed to the internet.',
          cues: { where: 'where', load: 'load', web: 'web', database: 'database', never: 'never' },
        },
        // b9
        {
          say: 'In Lab eight, you\'ll build a small model of this, with one router standing in for the cloud, and prove that the public subnet can be reached and the private one can\'t. In the lab, that router, one more you control, also plays the whole internet, so you\'ll reach the web server by its private address. That\'s a shortcut: in a real cloud, customers would use its public one.',
          cues: { eight: 'eight', router: 'router', reached: 'reached', cant: 'can\'t', shortcut: 'shortcut', control: 'control', real: 'real' },
        },
        // b10
        { pin: { type: 'exam' }, say: 'On the exam: a VPC is an isolated network inside a public cloud. Public subnets route to the internet gateway. Private subnets don\'t.' },
      ],
    },
    {
      // enter cut: vpc b9 fades its overlays, so its last frame IS this scene's VpcMap set
      id: 'gateways',
      title: 'Internet and NAT gateways',
      short: 'Gateways',
      page: 'gateways',
      visual: { kind: 'anim', name: 'nat-gw', enter: 'cut' },
      beats: [
        // b0
        {
          say: 'A VPC on its own is sealed. Its servers can talk to each other, but nothing else. Gateways are the doors. The exam calls them cloud gateways, and names two.',
          cues: { sealed: 'sealed', talk: 'talk', doors: 'doors', cloud: 'cloud', two: 'two' },
        },
        // b1
        {
          say: 'The internet gateway connects the VPC to the internet, in both directions. Customers come in through the load balancer to the booking web servers, and their replies go out.',
          cues: { internet: 'internet', both: 'both', come: 'come', replies: 'replies' },
        },
        // b1b
        {
          say: 'Inside the VPC, servers keep their private addresses. In Amazon\'s cloud, on the way out, the gateway swaps a server\'s private address for a public address the provider gave that server, one to one, and back again on the way in. Because the server has its own public address, the internet can find it.',
          cues: { keep: 'keep', swaps: 'swaps', one: 'one', back: 'back', own: 'own', find: 'find' },
        },
        // b2
        {
          say: 'But the database is different. It needs to reach out for updates, and nobody must reach in. So let me ask you: why can\'t it just send its request out through the internet gateway, like the web servers do? Think about what address the update server would reply to.',
          cues: { database: 'database', updates: 'updates', nobody: 'nobody', ask: 'ask', trial: 'internet', web: 'web', reply: 'reply' },
        },
        // b2b
        {
          say: 'If you thought about where the reply would go, you reasoned it out the right way. The internet gateway only works for servers that have their own public address, and the database deliberately doesn\'t have one. So there\'s no address the reply could come back to. You\'ll hit exactly this wall at the end of Lab eight. The fix is a NAT gateway, NAT for network address translation: it swaps addresses on packets as they pass. The private subnet\'s route sends anything bound for the internet to it.',
          cues: { reasoned: 'reasoned', only: 'only', doesnt: 'doesn\'t', noback: 'back', eight: 'eight', fix: 'fix', translation: 'translation', route: 'route', sends: 'sends' },
        },
        // b3
        {
          say: 'Watch one update request, step by step. The database, ten dot twenty dot two dot ten, sends from a temporary port it picked, five oh one two three, the ephemeral port idea from chapter one point one. The NAT gateway rewrites the source to its own public address, two oh three dot zero dot one one three dot nine, port six one zero zero one, and it writes one line in its translation table.',
          cues: { step: 'step', ten: 'ten', five: 'five', ephemeral: 'ephemeral', nat: 'nat', rewrites: 'rewrites', address: 'address', port: 'port#3', writes: 'writes', line: 'line' },
        },
        // b4
        {
          say: 'The full path out is: database, to the NAT gateway, to the internet gateway, to the internet. Whatever happens on the way, the update server only ever sees the NAT gateway\'s public address, never the database\'s. That\'s why, in Amazon\'s cloud, the NAT gateway lives in a public subnet: it needs that subnet\'s route to the internet gateway. That doesn\'t make the database public. It\'s still in the private subnet, with no public address.',
          cues: { path: 'path', inet4: 'internet#2', sees: 'sees', never: 'never', lives: 'lives', needs: 'needs', notpub: 'doesn\'t', still: 'still' },
        },
        // b5
        {
          say: 'The update server replies to two oh three dot zero dot one one three dot nine, port six one zero zero one. The NAT gateway looks up six one zero zero one in its table, finds the database, rewrites the destination back, and delivers it.',
          cues: { rep5: 'replies', port5: 'port', looks: 'looks', finds: 'finds', rw5: 'rewrites', delivers: 'delivers' },
        },
        // b6
        {
          say: 'Now an attacker sends a packet to the same public address, on a port that isn\'t in the table. No matching line. Dropped.',
          cues: { attacker: 'attacker', port6: 'port', scan6: 'table', no: 'no', dropped: 'dropped' },
        },
        // b7
        {
          say: 'That\'s the whole trick. A NAT gateway only lets conversations that started inside get back in. It\'s the same remember-the-conversation idea as the stateful firewall from chapter one point two. And since many private servers share its one public address, told apart by port numbers, it\'s really a kind of NAT that uses ports, called port address translation, PAT. Chapter two point one covers that in depth.',
          cues: { trick: 'trick', started: 'started', stateful: 'stateful', share: 'share', numbers: 'numbers', pat: 'pat' },
        },
        // b8
        {
          say: 'In Lab nine you\'ll set this up and watch the translation table yourself. One heads-up: in the lab, one router, CloudGW, plays the cloud\'s whole edge, so the public address you\'ll see is its own, two oh three dot zero dot one one three dot six. The lab walks you through the names the router gives each address.',
          cues: { nine: 'nine', watch: 'watch', cloudgw: 'cloudgw', plays: 'plays', addr8: 'address', ip8: 'two', six: 'six', names10: 'names' },
        },
        // b9
        {
          say: 'Let\'s lock it in, side by side. Internet gateway: both directions, one to one, used by public subnets, for customers reaching a website. NAT gateway: outbound only, many to one, used by private subnets, for a database downloading updates. Can the internet start a connection? Through the internet gateway, yes, if the rules allow it. Through the NAT gateway, never.',
          cues: { cols: 'lock', ig1: 'both', ig2: 'one', ig3: 'public', ig4: 'customers', na1: 'outbound', na2: 'many', na3: 'private', na4: 'downloading', q5: 'start', ig5: 'yes', na5: 'never' },
        },
      ],
    },
    {
      // default dissolve (gateways ends on its comparison card). phoneShift = the plan's VpcMap `shift` (phone only; desktop never shifts), eased on the scene's first cue
      id: 'sg-lists',
      title: 'Security groups and lists',
      short: 'Groups and lists',
      page: 'sg-lists',
      visual: { kind: 'anim', name: 'sg-list', phoneShift: { y: -160, part: 'map', cue: 'physical' } },
      beats: [
        // b0
        {
          say: 'There\'s no physical firewall in a VPC to point at. Instead, providers give you two kinds of software rule sets, and the exam wants you to tell them apart. Both match traffic by address, protocol and port, like the firewall rules in chapter one point two. They differ in two ways: where they apply, and whether they remember. One is called a security group, the other a security list.',
          cues: { physical: 'physical', two: 'two', apart: 'apart', address: 'address', protocol: 'protocol', port: 'port', rules: 'rules', where: 'where', remember: 'remember' },
        },
        // b0b
        {
          say: 'Back to the business park. The list is the guard at the gate of one area: everyone going in or out gets checked, and the guard has no memory. The group is the badge reader on one building\'s door: it knows its own rules, and it remembers who just stepped out.',
          cues: { guard: 'guard', checked: 'checked', badge: 'badge', knows: 'knows', stepped: 'stepped' },
        },
        // b1
        {
          say: 'A network security group is attached to individual resources, like one virtual machine. And it\'s stateful. If a connection is allowed in, the replies are allowed out automatically. You usually write only allow rules, and anything not allowed is denied. Dana\'s group on the database says just one thing: allow the database\'s port, five four three two, only from servers in the web-servers group.',
          cues: { individual: 'individual', stateful: 'stateful', in: 'in', automatically: 'automatically', denied: 'denied', five: 'five', webservers: 'web-servers' },
        },
        // b2
        {
          say: 'A network security list, often called a network ACL, an access control list, applies to a whole subnet. It\'s just like the access list you built on R1 in Lab seven. Every packet entering or leaving the subnet is checked. In the most common design, it\'s stateless: each packet is judged on its own. Rules are numbered, read in order, and the first match wins. And at the very bottom there\'s one last rule: anything that matched nothing is denied. That\'s the same implicit deny you met in Lab seven.',
          cues: { subnet: 'subnet', access: 'access', seven: 'seven', entering: 'entering', stateless: 'stateless', numbered: 'numbered', first: 'first', bottom: 'bottom', implicit: 'implicit' },
        },
        // b3
        {
          say: 'This is the trickiest part of the chapter, so let\'s go slowly. If it doesn\'t click the first time, that\'s normal: rewind it, and Lab nine will make it concrete. Let\'s follow one database query in, and its reply back out. The web server, ten dot twenty dot one dot ten, sends a query from its port five one five four four to the database on port five four three two.',
          cues: { trickiest: 'trickiest', slowly: 'slowly', normal: 'normal', nine: 'nine', follow: 'follow', query: 'query', rb3: 'reply', ten: 'ten', src3: 'five', dst3: 'database#2' },
        },
        // b4
        {
          say: 'Entering the private subnet, the list is read top down. Rule one hundred blocks a range of addresses known for attacks. Our web server isn\'t in it, so no match. Rule two hundred: TCP five four three two from the public subnet. Match. Allowed.',
          cues: { ent4: 'entering', top: 'top', blocks: 'blocks', web: 'web', no: 'no', r200: 'two', m200: 'match#2', allowed: 'allowed' },
        },
        // b5
        {
          say: 'Then the security group on the database checks it: it\'s from a web server, so it\'s allowed, and the group remembers this conversation.',
          cues: { checks: 'checks', ok5: 'allowed', rem5: 'remembers' },
        },
        // b6
        {
          say: 'Now the reply, from port five four three two back to port five one five four four. The security group lets it out automatically. It remembered. But the list has no memory. Leaving the subnet, it checks the reply like any other packet. Outbound rule one hundred: TCP to the public subnet on ports ten twenty-four to sixty-five thousand five hundred and thirty-five. Five one five four four is in that range, so: allowed.',
          cues: { reply: 'reply', back: 'back', auto6: 'automatically', mem6: 'memory', leaving: 'leaving', outbound: 'outbound', o100: 'hundred', pub6: 'public', twentyfour: 'twenty-four', thirtyfive: 'thirty-five', range: 'range', ok6: 'allowed' },
        },
        // b7
        {
          say: 'Now let me break it. I delete that one outbound rule, rule one hundred, and the web server sends the same query again. Does it still work? Think about which packet the list checks on its way out.',
          cues: { delete: 'delete', web7: 'web', again: 'again', work: 'work', way: 'way' },
        },
        // b8
        {
          say: 'The query gets in fine. But the reply hits the final deny on its way out, and the web server just waits until it times out, even though every inbound rule was right. On the job, when a cloud app times out and the inbound rules look perfect, check the list\'s outbound rules first. If you followed the reply packet instead of the request, that\'s the habit that solves these questions.',
          cues: { fine: 'fine', deny: 'deny', times: 'times', job: 'job', perfect: 'perfect', ob8: 'outbound', habit: 'habit' },
        },
        // b9
        {
          say: 'The same is true the other way round. At two in the morning, when the database downloads its updates, outbound rule two hundred lets the HTTPS request out, and inbound rule three hundred has to let the replies back in. Stateless means: write the reply rule too. That rule looks wide open, and it is a trade-off, one reason the database still keeps its own security group. You\'ll trip over the same trap in Lab nine\'s bonus step, when the web server\'s ping replies get dropped.',
          cues: { same: 'same', am2: 'two', downloads: 'downloads', https: 'https', three: 'three', write: 'write', tradeoff: 'trade-off', bonus: 'bonus', ping: 'ping' },
        },
        // b10
        {
          say: 'So why does that rule allow everything from ten twenty-four up, when chapter one point one said temporary ports start at forty-nine one fifty-two? Because different operating systems pick from different ranges, some lower, so subnet lists allow the wider range to be safe. For the exam, the range to know is still chapter one point one\'s: forty-nine one fifty-two and up.',
          cues: { nl: 'ten', different: 'different', fortynine: 'forty-nine', lower: 'lower', wider: 'wider', exam10: 'exam', worth: 'know' },
        },
        // b11
        {
          say: 'Using both is called defense in depth: two independent layers, so one mistake doesn\'t expose the server. And traffic has to pass both. A packet from that known-attacker range is stopped at the subnet\'s edge; the server\'s group never even sees it. Group on the server, stateful. List on the subnet, stateless.',
          cues: { both11: 'both', defense: 'defense', mistake: 'mistake', pass: 'pass', atk: 'range', sees: 'sees', g11: 'group#2', list: 'list' },
        },
        // b12
        {
          say: 'One note, because the names vary by provider. For groups: the objective\'s network security group is Microsoft\'s and Oracle\'s term, and Amazon just says security group. Microsoft\'s can attach to a subnet too, but it\'s still stateful. For lists: Amazon calls its stateless subnet list a network ACL, and Oracle\'s own security lists are stateful by default. For the exam, remember the contrast: groups, on resources, stateful. Lists, on subnets, typically stateless.',
          cues: { names: 'names', microsofts: 'microsoft\'s', oracles: 'oracle\'s', amazon: 'amazon', sub12: 'subnet', still: 'still', acl: 'acl', rem12: 'remember' },
        },
      ],
    },
    {
      // default dissolve. phoneShift: from sg-lists' −160 map shift to +140 on the VPC group only, on the first cue
      id: 'connectivity',
      title: 'VPN or Direct Connect',
      page: 'connectivity',
      visual: { kind: 'anim', name: 'vpn-dx', phoneShift: { y: 140, part: 'vpc', cue: 'hybrid' } },
      beats: [
        // b0
        {
          say: 'A hybrid cloud only works if the clinic and the VPC can talk privately. The booking system needs to look things up in Records, without exposing either one to the internet. The objective names two ways to connect.',
          cues: { hybrid: 'hybrid', privately: 'privately', records: 'records', look: 'look', two: 'two' },
        },
        // b1
        {
          say: 'Option one: a site-to-site VPN over the internet. You met site-to-site VPNs last chapter. Here one end is the clinic\'s router, and the other end is a VPN gateway that the provider runs for your VPC. Traffic between them is encrypted and tunneled across the ordinary internet. Single users can connect with a client-to-site VPN instead; chapter three point five covers both.',
          cues: { sitetosite: 'site-to-site', last: 'last', router: 'router', gateway: 'gateway', between: 'between', encrypted: 'encrypted', tunneled: 'tunneled', clienttosite: 'client-to-site' },
        },
        // b2
        {
          say: 'Traffic finds the tunnel through the route tables. Each subnet\'s table gets a line: the clinic\'s network, one ninety-two dot one sixty-eight dot ten dot zero slash twenty-four, goes to the VPN gateway. And the clinic\'s router gets the matching line for ten dot twenty dot zero dot zero slash sixteen.',
          cues: { finds: 'finds', tables: 'tables', line: 'line', one: 'one', goes: 'goes', matching: 'matching', sixteen: 'sixteen' },
        },
        // b3
        {
          say: 'You can set it up in an afternoon, using the internet line you already pay for. The catch: the internet is shared, so speed and delay vary, and the provider caps each tunnel\'s bandwidth, far below what a dedicated circuit can carry.',
          cues: { set: 'set', afternoon: 'afternoon', pay: 'pay', shared: 'shared', vary: 'vary', caps: 'caps', dedicated: 'dedicated' },
        },
        // b4
        {
          say: 'Option two: a dedicated private circuit, called Direct Connect in Amazon\'s cloud. Microsoft calls it ExpressRoute, and Google calls it Cloud Interconnect. It\'s a physical circuit from your network to the provider\'s, through a carrier, meaning a telecom company, or a shared data center, and it never touches the public internet.',
          cues: { option: 'option', circuit: 'circuit', direct: 'direct', expressroute: 'expressroute', interconnect: 'interconnect', physical: 'physical', carrier: 'carrier', telecom: 'telecom', never: 'never' },
        },
        // b5
        {
          say: 'It\'s steady and fast, from about fifty megabits up to a hundred gigabits or more. Don\'t memorize those speeds; remember steady versus variable. But it costs more, it takes weeks to order and install, and here\'s the trap: it isn\'t encrypted by default. If you need encryption, you add it on top, for example by running a VPN across it.',
          cues: { steady: 'steady', fifty: 'fifty', memorize: 'memorize', variable: 'variable', costs: 'costs', weeks: 'weeks', enc5: 'encrypted', top5: 'top', vpn: 'vpn' },
        },
        // b5b
        {
          say: 'A picture to keep: a VPN is valuables in a locked case on a public bus: cheap and ready today, but sometimes stuck in traffic. Direct Connect is your own private road: slow and expensive to build, but always clear. Where it breaks: the road is private because it\'s separate, not because anything is locked.',
          cues: { valuables: 'valuables', bus: 'bus', traffic: 'traffic', road: 'road', clear: 'clear', breaks: 'breaks', separate: 'separate', locked: 'locked#2' },
        },
        // b6
        {
          say: 'Brightwater\'s booking system makes a few hundred small lookups a day into Records. A VPN costs almost nothing extra and is ready by the afternoon, so Dana chooses the VPN. If the clinic ever moved all its records to the cloud and needed fast, constant access, Direct Connect would be worth it, and many companies keep a VPN as its backup.',
          cues: { lookups: 'lookups', nothing: 'nothing', aft6: 'afternoon', chooses: 'chooses', moved: 'moved', constant: 'constant', worth: 'worth', backup: 'backup' },
        },
        // b7
        {
          say: 'You\'ll build this tunnel in Lab ten, between the clinic\'s router and the cloud router. There, the routers pick the tunnel\'s traffic with an access list instead of a route, the tunnel covers only the private subnet, a smaller version of the real design, and you\'ll test it from Records to the booking database. It\'s the hardest lab so far, but the exam only asks what each piece does, and the lab explains every piece in plain English.',
          cues: { ten: 'ten', cr7: 'cloud', access: 'access', private: 'private', test: 'test', hardest: 'hardest', exam: 'exam', piece: 'piece', english: 'english' },
        },
        // b8
        { pin: { type: 'exam' }, say: 'On the exam: a site-to-site VPN is quick, cheap and encrypted, over the internet. Direct Connect is private, consistent and costly, and not encrypted by default.' },
      ],
    },
    {
      id: 'scaling',
      title: 'Scalability and elasticity',
      short: 'Scaling',
      page: 'scaling',
      visual: { kind: 'anim', name: 'autoscale' },
      beats: [
        // b0
        {
          say: 'Now back to Dana\'s first problem, the spring rush. To solve it, you need two words that people use as if they mean the same thing. The exam doesn\'t. Scalability is a system\'s ability to handle more work by adding resources. There are two ways to add them.',
          cues: { back0: 'back', rush0: 'rush', words: 'words', same: 'same', doesnt: 'doesn\'t', scalability: 'scalability', work0: 'work', adding0: 'adding', ways: 'two#2' },
        },
        // b1
        {
          say: 'Scale up, or vertical: make one server bigger, with more processor cores and more memory. Simple, but there\'s a ceiling, the biggest server you can buy, and resizing often needs a restart.',
          cues: { up: 'up', bigger: 'bigger', cores: 'cores', memory: 'memory', ceiling: 'ceiling', restart: 'restart' },
        },
        // b2
        {
          say: 'Scale out, or horizontal: add more servers that share the work, behind a load balancer. Almost no ceiling, and one server failing doesn\'t take the service down. The opposite directions have names too: scale down makes a server smaller, and scale in removes servers.',
          cues: { out: 'out', more: 'more', balancer: 'balancer', failing: 'failing', sdown: 'down#2', sin: 'in' },
        },
        // b3
        {
          say: 'Elasticity is something more. It\'s scaling that happens automatically, in both directions, following demand. The provider watches a measurement you choose, like how busy the servers are, adds servers when it rises past a threshold, and removes them when it falls. That\'s usually called autoscaling.',
          cues: { elasticity: 'elasticity', automatically: 'automatically', both: 'both', watches: 'watches', busy: 'busy', threshold: 'threshold', falls: 'falls', autoscaling: 'autoscaling' },
        },
        // b4
        {
          say: 'Here\'s Dana\'s rule for vaccination season. If the servers average over seventy percent busy for five minutes, add one. If they\'re under thirty percent for fifteen minutes, remove one. Never fewer than two, never more than eight. Why never fewer than two? If one server fails, the other keeps the site up, and since new servers take a minute or two to start, a spare is already running.',
          cues: { seventy: 'seventy', thirty: 'thirty', fewer: 'fewer', max8: 'eight', why: 'why', fails: 'fails', oth: 'other', new: 'new', start: 'start', spare: 'spare' },
        },
        // b5
        {
          say: 'Now, the first Monday of spring, eight in the morning. Bookings surge. Load climbs past seventy, and servers are added. By eight twenty, there are six. By early afternoon, the rush is over, and the group shrinks back to two.',
          cues: { eight: 'eight', surge: 'surge', s70: 'seventy', added: 'added', six: 'six', afternoon: 'afternoon', shrinks: 'shrinks' },
        },
        // b6
        {
          say: 'Remember the server sized for the busiest week, idle for forty-six? Now capacity follows the bookings: two servers most of the year, more on spring mornings, back to two every afternoon. Because billing is metered, removing servers matters as much as adding them: you stop paying almost the moment they\'re gone. That\'s Dana\'s first problem from the start of class, solved.',
          cues: { remember: 'remember', follows: 'follows', most: 'most', spring: 'spring', metered: 'metered', removing: 'removing', paying: 'paying', gone: 'gone', solved: 'solved' },
          sfx: [['chime', 'solved']],
        },
        // b7
        {
          say: 'One more way to see the difference. If Dana adds a server by hand every March, the site is scalable, but it isn\'t elastic. Every elastic system is scalable, but a scalable system isn\'t necessarily elastic.',
          cues: { hand: 'hand', elastic: 'elastic', system: 'system' },
        },
        // b8
        { pin: { type: 'exam' }, say: 'On the exam: elasticity means automatic scaling in both directions. Scalability alone just means it can grow.' },
      ],
    },
    {
      id: 'multitenancy',
      title: 'Sharing the building',
      page: 'multitenancy',
      visual: { kind: 'anim', name: 'tenants' },
      beats: [
        // b0
        {
          say: 'Last idea, and it\'s the one that makes public cloud cheap. Multitenancy means many customers, called tenants, share the same physical infrastructure, while each sees only its own resources. It\'s the resource pooling from the start of class, seen from the customer\'s side.',
          cues: { cheap: 'cheap', multitenancy: 'multitenancy', many: 'many', only: 'only', pooling: 'pooling', side: 'side' },
        },
        // b1
        {
          say: 'So how are tenants kept apart? Three layers. The hypervisor, the software that runs virtual machines on a physical server, keeps each customer\'s virtual machines separate. VPCs keep their networks separate, even when they use the same addresses: two customers can both use ten dot twenty dot zero dot zero slash sixteen and never see each other. And identity and access management, I A M, makes sure each customer\'s accounts can only touch that customer\'s things.',
          cues: { apart: 'apart', layers: 'layers', hypervisor: 'hypervisor', phys1: 'physical', separate: 'separate', vpcs: 'vpcs', same: 'same', ten: 'ten', never: 'never', identity: 'identity', touch: 'touch' },
        },
        // b2
        {
          say: 'Sharing has trade-offs. A noisy neighbor: another tenant\'s heavy workload on the same hardware can slow yours a little, which is why some workloads pay for dedicated hosts. Isolation failures: a bug in the provider\'s isolation could, in theory, let one tenant see another\'s data. It\'s rare, but it\'s one reason some organizations with strict rules about their data keep it in a private cloud.',
          cues: { noisy: 'noisy', slow: 'slow', dedicated: 'dedicated', bug: 'bug', see: 'see', rare: 'rare', strict: 'strict', private: 'private' },
        },
        // b3
        {
          say: 'And where your data lives. Providers run regions all over the world, and you choose where your data is stored. Some laws require it to stay in a particular country, which chapter four point one calls data locality.',
          cues: { regions: 'regions', choose: 'choose', laws: 'laws', country: 'country', locality: 'locality' },
        },
        // b4
        {
          say: 'Think of an apartment building. Everyone shares the foundations, the plumbing and the elevator, which makes each apartment far cheaper than a house, while locked doors keep each home private. The analogy breaks here: apartment walls are physical. Cloud walls are software, so they\'re only as strong as the provider\'s code and your own settings.',
          cues: { apartment: 'apartment', foundations: 'foundations', plumbing: 'plumbing', elevator: 'elevator', cheaper: 'cheaper', locked: 'locked', breaks: 'breaks', physical: 'physical', software: 'software', code: 'code', settings: 'settings' },
        },
        // b5
        {
          say: 'And it isn\'t only virtual machines. A SaaS booking app might serve two thousand clinics, each seeing only its own appointments. That\'s multitenancy too. A private cloud, by definition, has one tenant.',
          cues: { saas: 'saas', two: 'two', own5: 'own', prv5: 'private' },
        },
      ],
    },
    {
      // default dissolve (follows multitenancy). phoneShift cue null = shifted from the first frame
      id: 'final',
      title: 'A day in Brightwater\'s cloud',
      short: 'A day in the cloud',
      page: 'compare',
      visual: { kind: 'anim', name: 'cloud-day', phoneShift: { y: 140, part: 'vpc', cue: null } },
      beats: [
        // b0
        {
          say: 'Let\'s put the whole thing together with one day in Brightwater\'s cloud. Here\'s the full design: the booking site in a VPC in the public cloud, the records in the clinic, and a VPN between them. That\'s a hybrid cloud.',
          cues: { day: 'day', vpc: 'vpc', records: 'records', vpn: 'vpn', hybrid: 'hybrid' },
        },
        // b1
        {
          say: 'Eight in the morning, the first Monday of spring. The rush starts, and the web servers multiply from two to six. Elasticity.',
          cues: { eight: 'eight', rush: 'rush', multiply: 'multiply', elasticity: 'elasticity' },
        },
        // b2
        {
          say: 'Nine at night. A customer books an appointment. The request comes in through the internet gateway, to the load balancer, to a web server in the public subnet. The web server saves it to the database in the private subnet, and that traffic never leaves the VPC.',
          cues: { nine: 'nine', books: 'books', gateway: 'gateway', balancer: 'balancer', server: 'server', database: 'database', never: 'never' },
        },
        // b3
        {
          say: 'Before confirming, the booking system checks the pet\'s vaccination record. The public subnet\'s route table sends the clinic\'s network to the VPN gateway, so the lookup goes through the tunnel to the Records server in the clinic, and the answer comes back the same way.',
          cues: { vaccination: 'vaccination', route: 'route', vgw3: 'gateway', tunnel: 'tunnel', answer: 'answer' },
        },
        // b4
        {
          say: 'Two in the morning. The database downloads its security updates. Out through the NAT gateway, with the gateway\'s public address, and the replies come back to it.',
          cues: { two: 'two', downloads: 'downloads', nat: 'nat', public: 'public', replies: 'replies' },
        },
        // b5
        {
          say: 'Three in the morning. An attacker scans the internet looking for databases. Brightwater\'s has no public address and no way in. It never even shows up.',
          cues: { three: 'three', scans: 'scans', way: 'way', nv5: 'never' },
        },
        // b6
        {
          say: 'Out, but never in. That\'s Dana\'s second problem from the start of class, solved. Both problems, one design.',
          cues: { out: 'out', solved: 'solved', both: 'both' },
          sfx: [['chime', 'solved']],
        },
        // b7
        {
          say: 'On the exam, most questions in this objective are \'which one fits?\'. So here\'s the habit: find the clue word in the question. An isolated network inside a public cloud? A VPC, not a private cloud. On-prem and public cloud working together? Hybrid. Private servers that must only reach out? NAT gateway. Stateless rules for a whole subnet? Security list. Capacity that follows demand automatically? Elasticity.',
          cues: { exam: 'exam', habit: 'habit', clue: 'clue', isolated: 'isolated', a1: 'vpc', working: 'working', a2: 'hybrid', reach: 'reach', a3: 'nat', stateless: 'stateless', a4: 'security', demand: 'demand', a5: 'elasticity' },
        },
      ],
    },
    {
      id: 'homework',
      title: 'Homework',
      visual: {
        kind: 'anim',
        name: 'class-plan',
        mode: 'homework',
        rowCues: ['p', 'l8', 'l9', 'l10', 'quiz', 'next'],
        pagesDesc: [['Route tables p5', 'tables'], ['NAT steps p6', 'translated'], ['Security list p7', 'security'], ['Review p11', 'p11']],
        lineCues: { l8: { desc: 'd8', opens: 'o8' }, l9: { desc: 'd9', opens: 'o9' }, l10: { desc: 'd10', opens: 'o10' } },
        previewRows: true,
        labDesc: {
          'ch1-3-a-vpc-of-our-own': 'Build both subnets; prove only the public one is reachable',
          'ch1-3-the-nat-gateway': 'The database gets its way out',
          'ch1-3-a-private-line': 'The tunnel back to the clinic',
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Here\'s your homework. First, read all eleven pages of chapter one point three. The route tables, the update request translated step by step, and the security list\'s rules are all there to study slowly. Page eleven\'s \'which one fits\' table is the one to review right before the quiz.',
          cues: { p: 'eleven', tables: 'tables', translated: 'translated', security: 'security', p11: 'page', review: 'review' },
        },
        // b1
        {
          say: 'Then the labs, in order. Lab eight, A VPC of Our Own, about forty-five minutes: you build the two subnets and prove only the public one can be reached. It opens the file you saved at the end of Lab seven; if you don\'t have it, do Lab seven first. Lab nine, The NAT Gateway, about thirty-five minutes: the database gets its way out. It opens the file Lab eight saved. And Lab ten, A Private Line to the Cloud, about seventy minutes: the tunnel back to the clinic. It opens Lab nine\'s file. That one is the longest, so give it a full sitting.',
          cues: { l8: 'eight', d8: 'subnets', o8: 'opens', l9: 'nine', d9: 'out', o9: 'opens#2', l10: 'ten', d10: 'seventy', o10: 'opens#3', g10: 'clinic', longest: 'longest' },
        },
        // b2
        {
          say: 'Then take the chapter quiz. Score eighty percent, and chapter one point three is done. Next class is chapter one point four: ports, protocols, and the services behind them. I\'ll see you there.',
          cues: { quiz: 'quiz', eighty: 'eighty', next: 'next', ports: 'ports' },
        },
      ],
    },
  ],
}

export default LESSON_1_3
