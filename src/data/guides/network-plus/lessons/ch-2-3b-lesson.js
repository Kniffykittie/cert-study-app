// Narrated video lesson for chapter 2.3, PART 2 of 2: "Locking and running Wi-Fi" (chapter pages 8–12: encryption,
// authentication, guest, ap-types, compare). Same version 2 template and the same source-of-truth rules as Part 1 (see
// the header of ch-2-3-lesson.js): this file is GENERATED from the approved plan, docs/video-plans/network-plus-2-3b.md
// (APPROVED v2.1), by the scratchpad generator l23/L/gen.mjs; every `say` is the plan's SAY line word for word, and every
// cue comes from the beat's said → shown table and its "Also on the words" lines (default key = the normalised word + the
// beat number, + 'k<n>' for «word#n»; «word→key» = an explicit key). One plan clash resolved here: migrate b3 gives the
// key only3 to both «only» (by default) and «only#2→only3», so the first (implicit) one is only3k1. The shared sections
// (map, learning path, class-plan rows, LAB_DESC_2_3, shared drawings) are in Part 1's plan.
// Animation components: np-2-3.js (shared with Part 1: ApCell, Client, ClinicAir, Spectrum, ScanTable), np-2-3d.js
// (open, air, wpa2, offline, wpa3, migrate), np-2-3e.js (psk, roles, login, leaver, guest, portal; owns HqAir + hqGeo) and
// np-2-3f.js (autonomous, lightweight, join, local, ap-compare, design, lookalikes, final); title, map, plan, next and
// homework are teach.js scenes.
//
// Story: "The vet who left", all at headquarters. A vet left last week on bad terms; this morning the vet's car is back
// in the parking lot and the staff Wi-Fi has one more phone than it should, because Brightwater-Staff uses one passphrase
// for everyone (the network Lab 33 builds). The wrong fix (change the passphrase) is named and costed; the promise is "1
// change · 1 person out · 0 others touched". Dana's whiteboard holds four jobs: 1 Vet who left (answered in leaver b3), 2
// New tablets (migrate b4, answered first because encryption comes first), 3 Waiting room (portal b8) and 4 A dozen APs
// (ap-compare b3); final closes the board. Three spoken guesses, each answered aloud in the next beat (pauses stay off by
// default; each carries a `predict` object from the plan's "Predicts" section): offline b1 → b2 (G1), portal b4 → b5
// (G2), local b0 → b1 (G3).
//
// Scenes (25, 141 beats, 5,063 words): open (wifi-open) · title (title-icons) · map (part-map, current 1) · plan
// (class-plan intro, all 8 rows) · air (air-range) · wpa2 (wpa2-handshake) · offline (offline-guess, G1, match cut) · wpa3
// (wpa3-changes, match cut) · migrate (wpa-migrate, exam pin) · psk (psk-problems) · roles (dot1x-roles) · login
// (dot1x-steps) · leaver (dot1x-leaver, exam pin) · guest (guest-layers) · portal (captive-portal, G2, exam pin) ·
// autonomous (ap-autonomous) · lightweight (ap-split) · join (ap-join) · local (ap-local, G3, match cut) · ap-compare
// (exam pin) · design (wifi-design) · lookalikes (wifi-lookalikes) · final (wifi-final) · next (part-map closing) ·
// homework (class-plan homework + footNote). Three match cuts (`visual.enter: 'match'`: offline, wpa3, local); every
// other transition dissolves. Sound effects: `chime` on each job's "done" (migrate `done4`, leaver `done3`, portal
// `done8`, ap-compare `done3`), join `both7` and next `ch`. Not recorded yet: no audio module.

import { CHAPTER_2_3_MAP, LAB_DESC_2_3, LAB_LABEL_2_3 } from './ch-2-3-lesson'

const LESSON_2_3B = {
  id: 'np-2-3b',
  version: 2,
  title: 'Wireless Devices and Technologies, Part 2: Locking and Running Wi-Fi',
  partTitle: 'Locking and running Wi-Fi',
  blurb: 'How Wi-Fi is locked and run: WPA2\'s four-way handshake and why a recording of it allows offline guessing; what WPA3 changes (SAE, forward secrecy, protected management frames, Enhanced Open) and how old and new devices share a network; one shared passphrase versus 802.1X with a supplicant, an authenticator and a RADIUS server, step by step, until the vet who left is locked out alone; guest networks with their own SSID, VLAN, ACL and captive portal; and autonomous versus lightweight access points, split MAC, how a lightweight AP joins its controller over CAPWAP, and local mode versus FlexConnect.',
  // estimate until recording (plan "Length": 5,063 words ≈ 33.3 min at 152 wpm)
  minutes: 34,
  // plan "Ready check" (none copied from the quiz, the page checks or the labs' checkpoints; the plan gives each question,
  // its options, its answer and the scene to rewatch; the explanations are written here)
  readyCheck: [
    {
      q: 'A café wants its open, no-password Wi-Fi to stop customers reading each other\'s traffic. Which feature fits?',
      options: {
        A: 'A captive portal',
        B: 'A hidden SSID',
        C: 'Enhanced Open (OWE)',
        D: 'WPS',
      },
      answer: 'C',
      explain: {
        A: 'A captive portal decides who gets in. It doesn\'t encrypt anything, so frames on an open SSID stay readable.',
        B: 'Hiding the SSID protects nothing: the name still travels in probe requests, and the traffic isn\'t encrypted.',
        C: 'Right. Enhanced Open gives every device its own encryption key on an open network, with no password to type, so nearby customers can\'t read each other\'s frames.',
        D: 'WPS is a push-button or PIN shortcut for joining a passphrase network, and its PIN is a known weakness. It does nothing for an open network.',
      },
      rewatch: 'wpa3',
    },
    {
      q: 'At headquarters, StaffLaptop logs in through LAP1 and WLC1. Which device checks dana\'s password?',
      options: {
        A: 'StaffLaptop',
        B: 'LAP1',
        C: 'WLC1',
        D: 'AuthServer',
      },
      answer: 'D',
      explain: {
        A: 'StaffLaptop is the supplicant: it supplies the login. It never checks it.',
        B: 'LAP1 carries the login to the controller inside its tunnel, but it doesn\'t decide anything.',
        C: 'WLC1 is the authenticator: it guards the door and relays the login to the RADIUS server, then acts on the answer.',
        D: 'Right. AuthServer is the RADIUS server, the one that checks the login and answers accept or reject.',
      },
      rewatch: 'roles',
    },
    {
      q: 'Why can\'t an attacker guess a WPA3-Personal password offline from a recording?',
      options: {
        A: 'WPA3 hides the SSID',
        B: 'WPA3 uses TKIP',
        C: 'SAE makes every guess need a live exchange with the AP',
        D: 'WPA3 removes the 4-way handshake',
      },
      answer: 'C',
      explain: {
        A: 'WPA3 doesn\'t hide the name, and a hidden name wouldn\'t stop guessing anyway.',
        B: 'TKIP is the old, broken cipher from the first WPA. WPA3 doesn\'t use it.',
        C: 'Right. With SAE, a recording holds nothing to test guesses against at home: every guess means a new live exchange with the access point, which can refuse after a few.',
        D: 'The 4-way handshake is still there in WPA3. It follows SAE, which is what changed.',
      },
      rewatch: 'wpa3',
    },
    {
      q: 'A lightweight AP sits on a different subnet from its controller, so its broadcast can\'t reach it. How can it still find the controller?',
      options: {
        A: 'DHCP option 43, or DNS',
        B: 'CDP from the switch',
        C: 'The WPA2 passphrase',
        D: 'DHCP option 3',
      },
      answer: 'A',
      explain: {
        A: 'Right. The DHCP server can hand the access point the controller\'s address in option 43, or the access point can look the controller up in DNS.',
        B: 'CDP tells neighbouring devices what\'s connected. It doesn\'t give an access point a controller\'s address.',
        C: 'The passphrase protects the clients\' Wi-Fi. It has nothing to do with how the access point finds its controller.',
        D: 'Option 3 is the default gateway. It gets the access point off its subnet, but it doesn\'t say where the controller is.',
      },
      rewatch: 'join',
    },
    {
      q: 'Guests on Brightwater-Guest, its own SSID and VLAN, can still reach StaffPC2. What\'s missing?',
      options: {
        A: 'Enhanced Open',
        B: 'An ACL on the guest VLAN that blocks internal ranges',
        C: 'A second portal page',
        D: 'Band steering',
      },
      answer: 'B',
      explain: {
        A: 'Enhanced Open encrypts guests\' frames in the air. It doesn\'t stop routed traffic to the staff network.',
        B: 'Right. A separate VLAN is only a separate subnet: the switch still routes between VLANs. An ACL on the guest VLAN that blocks the internal ranges is what keeps guests out.',
        C: 'A portal decides who gets in. Once a guest is in, it doesn\'t limit where their traffic goes.',
        D: 'Band steering picks a band for a client. It has nothing to do with where guests can reach.',
      },
      rewatch: 'guest',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'The vet who left',
      noIntro: true,
      visual: { kind: 'anim', name: 'wifi-open' },
      beats: [
        // b0
        {
          say: 'A vet left Brightwater\'s headquarters last week, on bad terms. This morning the vet\'s car is back in the parking lot, and the staff Wi-Fi here has one more phone on it than it should.',
          cues: { vet0: 'vet', headquarters0: 'headquarters', terms0: 'terms', car0: 'car', morning0: 'morning', wifi0: 'wifi', phone0: 'phone', should0: 'should' },
        },
        // b1
        {
          say: 'Why does that phone still get in? The staff Wi-Fi uses one passphrase for everyone, typed into every staff device. The vet\'s phone saved it too, so it still works. You\'ll build this exact network, passphrase and all, in Lab thirty-three.',
          cues: { why1: 'why', passphrase1: 'passphrase', everyone1: 'everyone', typed1: 'typed', saved1: 'saved', works1: 'works', thirtythree1: 'thirtythree' },
        },
        // b2
        {
          say: 'And the Wi-Fi can\'t even tell us which device is the vet\'s. Every device proved the same thing: it knows the passphrase. The log shows six MAC addresses, and nothing else.',
          cues: { tell2: 'tell', every2: 'every', same2: 'same', log2: 'log', six2: 'six', else2: 'else' },
        },
        // b3
        {
          say: 'Most people\'s first fix is to change the passphrase. That does lock the vet out, but count the cost: every tablet, laptop and printer needs the new one, and until each is updated, it\'s off the network. And when the next person leaves, you do it all again.',
          cues: { fix3: 'fix', lock3: 'lock', cost3: 'cost', tablet3: 'tablet', laptop3: 'laptop', printer3: 'printer', off3: 'off', person3: 'person', again3: 'again' },
        },
        // b4
        {
          say: 'By the end of today\'s class, you\'ll have a better way: one change, one person locked out, and nobody else touched.',
          cues: { better4: 'better', change4: 'change', person4: 'person', touched4: 'touched' },
        },
        // b5
        {
          say: 'That\'s the first job on Dana\'s whiteboard. Here are the other three.',
          cues: { first5: 'first', three5: 'three' },
        },
        // b6
        {
          say: 'Two: Brightwater\'s new tablets can use WPA3, the newest Wi-Fi security, but two older staff laptops and the card reader only know the older WPA2. Can they all share one network?',
          cues: { two6: 'two', wpa36: 'wpa3', laptops6: 'laptops', reader6: 'reader', wpa26: 'wpa2', share6: 'share' },
        },
        // b7
        {
          say: 'Three: here at headquarters, the waiting room wants Wi-Fi for visitors. They get the internet, and nothing of ours, after they accept our terms.',
          cues: { three7: 'three', headquarters7: 'headquarters', internet7: 'internet', ours7: 'ours', terms7: 'terms' },
        },
        // b8
        {
          say: 'And four: headquarters will end up with a dozen access points. In Dana\'s words: I\'m not logging into a dozen access points every time a password changes.',
          cues: { four8: 'four', headquarters8: 'headquarters', danas8: 'danas', logging8: 'logging', changes8: 'changes' },
        },
        // b9
        {
          say: 'Locking the air, logging people in, visitors, and many access points. That\'s today\'s class.',
          cues: { locking9: 'locking', logging9: 'logging', visitors9: 'visitors', many9: 'many', class9: 'class' },
        },
      ],
    },
    {
      id: 'title',
      title: 'Locking and Running Wi-Fi',
      short: 'Locking and running',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 2.3 · Part 2',
        title: 'Locking and Running Wi-Fi',
        sub: 'WPA2 and WPA3, PSK and 802.1X logins, guest networks, and controllers.',
        icons: ['lock', 'fingerprint', 'globe', 'wifi'],
        pill: { text: 'Part 2 of 2', cue: 'part0' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter two point three, part two.',
          cues: { part0: 'part' },
        },
      ],
    },
    {
      id: 'map',
      title: 'The chapter map',
      short: 'The map',
      visual: {
        kind: 'anim',
        name: 'part-map',
        ...CHAPTER_2_3_MAP,
        current: 1,
        previewCue: 'mins',
        minutesCue: 'mins',
        doneParts: true,
        donePop: 'last',
        // Part 1's recap chips on b0's words (desktop and phone: each replaces Part 1's last lines in turn, teach.js's
        // recap fold rule)
        recap: { part: 0, chips: [['1 · 6 · 11', 'ch0'], ['DFS: radar', 'dfs0'], ['ESSID ≠ BSSID', 'bss0']] },
        // Part 2's items in teaching order (= page order), lit on b1's words
        itemCues: ['i1', 'i2', 'i3', 'i4'],
        // the plan's brightenCues, plus b0 «channels» ("Also on the words": Part 1's card glows once)
        brightenCues: { today: 1, channels0: 0 },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map: class two of two. Last class was the air itself: bands and channels, with one, six and eleven; DFS, which steps aside for radar; and names, where one ESSID can cover many BSSIDs.',
          cues: { here: 'heres', mins: 'class', last: 'last', ch0: 'eleven', dfs0: 'radar', bss0: 'bssids', channels0: 'channels' },
        },
        // b1
        {
          say: 'Today: encryption with WPA2 and WPA3, logins with a passphrase or with eight oh two dot one X, guest networks, and controllers with lightweight access points.',
          cues: { today: 'today', i1: 'encryption', i2: 'logins', i3: 'guest', i4: 'controllers', lightweight1: 'lightweight', passphrase1: 'passphrase' },
        },
      ],
    },
    {
      id: 'plan',
      title: 'Class plan',
      visual: {
        kind: 'anim',
        name: 'class-plan',
        mode: 'intro', doneO: 0.8,
        // Part 1's decision for both intros: all 8 real rows, previewRows, no doneSummary; rows 1–3 tick as done on b0's
        // «one», «seven», «thirty-two»
        rowCues: ['prev1', 'prev2', 'prev3', 'today', 'p', 'l33', 'l34', 'quiz'],
        previewRows: true,
        // no chainCue (teach.js can never show it once Lab 33's row has lit): the Lab 33 → Lab 34 chain is a row pulse
        labSlots: { cue: 'labs' },
        labDesc: LAB_DESC_2_3,
        labLabel: LAB_LABEL_2_3,
        lineCues: { p: { desc: 'enc0' }, l33: { desc: 'd33', opens: 'o33' }, l34: { desc: 'd34', opens: 'o34' } },
        // 2.2's two-line phone pages row (the design page named); the phone quiz row carries its pass mark
        rowDesc: { p: { d: 'encryption · logins · guests · AP types · design', p: ['p8 WPA · p9 logins', 'p10 guests · p11 APs · p12 design'] }, quiz: { p: '80% finishes the chapter' } },
        subCues: { quiz: 'eighty3' },
        videoShort: { 2: 'Locking and running Wi-Fi' },
        // desktop only (the phone row has no room: the phone shows Lab 33's "opens" line glowing instead)
        descAppend: { prev3: { d: [' · not this file', 'thirtytwo1'] } },
        // the plan's rowPulse, plus b1 «both» (both1), whose table row glows the Lab 33 row
        rowPulse: { design0: 'p', saved1: 'l33', thirtyone1: 'l33', thirtytwo1: 'l33', lightweight1: 'l33', both1: 'l33', thirtythree2: 'l34', themselves2: 'l34', visitors2: 'l34', finishes3: 'quiz' },
        // 2.2 Part 2's as built (ch-2-2b-lesson.js)
        heights: { d: [38, 38, 38, 49.5, 66, 58, 58, 49.5], p: [48, 48, 62, 58, 80, 80, 80, 64] },
      },
      beats: [
        // b0
        {
          say: 'You\'ve done part one, pages one to seven, and Lab thirty-two. This video is today\'s class. Then your homework: pages eight to twelve, on encryption, logins, guest networks, and access point types, and the chapter\'s design page.',
          cues: { prev1: 'one', prev2: 'seven', prev3: 'thirtytwo', today: 'video', p: 'eight', enc0: 'encryption', design0: 'design' },
        },
        // b1
        {
          say: 'Then two labs. Lab thirty-three, A Controller Takes Over, opens the core switch file you saved in chapter two point two\'s Lab thirty-one, not your Lab thirty-two file. You\'ll add a controller and two lightweight access points, and push one network to both.',
          cues: { labs: 'labs', l33: 'thirtythree', o33: 'opens', saved1: 'saved', thirtyone1: 'thirtyone', thirtytwo1: 'thirtytwo', d33: 'controller', lightweight1: 'lightweight', both1: 'both' },
        },
        // b2
        {
          say: 'Lab thirty-four, Logins for Staff, a Lobby for Guests, continues Lab thirty-three\'s file. Staff log in as themselves through a RADIUS server, the server that checks logins, and visitors get their own network.',
          cues: { l34: 'thirtyfour', thirtythree2: 'thirtythrees', o34: 'file', themselves2: 'themselves', d34: 'radius', visitors2: 'visitors' },
        },
        // b3
        {
          say: 'Then the chapter quiz. Eighty percent finishes chapter two point three.',
          cues: { quiz: 'quiz', eighty3: 'eighty', finishes3: 'finishes' },
        },
      ],
    },
    {
      id: 'air',
      title: 'Anyone in range',
      page: 'encryption',
      visual: { kind: 'anim', name: 'air-range' },
      beats: [
        // b0
        {
          say: 'For the lock itself, let\'s go back to the main clinic\'s exam room from last class: ExamAP runs the same WPA2-Personal as headquarters\' staff Wi-Fi, so what we find there applies here too. The vet is job one, but its fix builds on the lock that protects every frame, which is job two, so job two comes first. On a cable, an eavesdropper needs to get to the cable. On Wi-Fi, anyone within range, in the parking lot or the next office, can record every frame.',
          cues: { clinic0: 'clinics', examap0: 'examap', personal0: 'wpa2personal', hq0: 'headquarters', applies0: 'applies', vet0: 'vet', builds0: 'builds', lock0: 'lock#2', protects0: 'protects', job0: 'job#2', comes0: 'comes', cable0: 'cable', eavesdropper0: 'eavesdropper', wifi0: 'wifi#2', range0: 'range', parking0: 'parking', office0: 'office', record0: 'record' },
        },
        // b1
        {
          say: 'Encryption scrambles each frame, so only devices with the right key can read it. Everyone nearby still records the frames, but they record nonsense.',
          cues: { scrambles1: 'scrambles', key1: 'key', read1: 'read', records1: 'records', nonsense1: 'nonsense' },
        },
        // b2
        {
          say: 'The history fits in one line. WEP, from nineteen ninety-nine, and the stopgap WPA with TKIP were both broken, and they\'re obsolete. If you see them, replace them.',
          cues: { history2: 'history', wep2: 'wep', tkip2: 'tkip', broken2: 'broken', obsolete2: 'obsolete', replace2: 'replace' },
        },
        // b3
        {
          say: 'Today the choices are WPA2, from two thousand four, and WPA3, from two thousand eighteen. Each comes in two forms: Personal, with one shared passphrase, and Enterprise, with a login for each person.',
          cues: { wpa23: 'wpa2', wpa33: 'wpa3', forms3: 'forms', personal3: 'personal', shared3: 'shared', enterprise3: 'enterprise', person3: 'person' },
        },
        // b4
        {
          say: 'Two separate choices. The generation, WPA2 or WPA3, decides how well the frames are protected. Personal or Enterprise decides who gets in. That\'s the vet\'s job, and we\'ll get to it as soon as we\'ve seen how the frames are locked.',
          cues: { separate4: 'separate', generation4: 'generation', protected4: 'protected', personal4: 'personal', vet4: 'vets', next4: 'soon', locked4: 'locked' },
        },
      ],
    },
    {
      id: 'wpa2',
      title: 'WPA2 and the four-way handshake',
      short: 'WPA2\'s handshake',
      page: 'encryption',
      visual: { kind: 'anim', name: 'wpa2-handshake' },
      beats: [
        // b0
        {
          say: 'WPA2 encrypts with AES, in a mode called CCMP. AES is the cipher, a strong, widely trusted way to scramble data. CCMP is how WPA2 applies AES to each frame, and it adds a check that shows whether the frame was changed on the way.',
          cues: { aes0: 'aes', ccmp0: 'ccmp', cipher0: 'cipher', scramble0: 'scramble', applies0: 'applies', frame0: 'frame', check0: 'check', changed0: 'changed' },
        },
        // b1
        {
          say: 'Next, the passphrase is not the key. A key is the secret number the encryption actually uses. The passphrase is only the starting point that keys are worked out from.',
          cues: { passphrase1: 'passphrase', key1: 'key', number1: 'number', uses1: 'uses', starting1: 'starting', worked1: 'worked' },
        },
        // b2
        {
          say: 'When a device joins, it and the access point run a four-way handshake: four messages that prove both sides know the passphrase, and create fresh keys for this one session, without ever sending the passphrase itself.',
          cues: { joins2: 'joins', fourway2: 'fourway', four2: 'four', prove2: 'prove', fresh2: 'fresh', itself2: 'itself' },
        },
        // b3
        {
          say: 'Here are the four. One: the access point sends a random number. Two: the laptop sends its own random number, plus a proof, a value calculated from the passphrase and both random numbers.',
          cues: { four3: 'four', one3: 'one', two3: 'two', proof3: 'proof', calculated3: 'calculated' },
        },
        // b4
        {
          say: 'Three: the access point checks that proof, and answers with its own. Four: the laptop confirms. Now both sides hold the same fresh keys, and every frame is encrypted with them.',
          cues: { three4: 'three', checks4: 'checks', four4: 'four', same4: 'same', encrypted4: 'encrypted' },
        },
        // b5
        {
          say: 'WPA2 with AES is still widely used, and still acceptable. Its best-known weakness is in WPA2-Personal, and it\'s hiding in message two.',
          cues: { acceptable5: 'acceptable', weakness5: 'weakness', personal5: 'wpa2personal', two5: 'two' },
        },
      ],
    },
    {
      id: 'offline',
      title: 'Guessing at home',
      page: 'encryption',
      visual: { kind: 'anim', name: 'offline-guess', enter: 'match' },
      beats: [
        // b0
        {
          say: 'Picture an attacker in the parking lot who records one device joining. The recording holds both random numbers, from messages one and two, and message two\'s proof, made from the passphrase.',
          cues: { attacker0: 'attacker', records0: 'records', numbers0: 'numbers', two0: 'two', proof0: 'proof', passphrase0: 'passphrase' },
        },
        // b1 (spoken guess G1, answered in b2)
        {
          say: 'Here\'s my question. The attacker drives home. What can they do with that recording, with no further contact with your network?',
          cues: { question1: 'question', home1: 'home', contact1: 'contact', network1: 'network' },
          predict: { id: 'g1-offline', q: 'An attacker recorded one device joining a WPA2-Personal network, then went home. What can they do?', options: ['Nothing: the frames are encrypted', 'Guess passwords offline against the recorded proof', 'Read the passphrase straight out of the recording'], answer: 1, reveal: 'Message two holds a proof calculated from the passphrase, so every guess can be checked at home, millions a second.' },
        },
        // b2
        {
          say: 'Guess passwords, offline. For each guess, the attacker runs the same calculation, with the two recorded numbers, and compares the result with the recorded proof. No match, next guess, millions of times a second.',
          cues: { guess2: 'guess', offline2: 'offline', calculation2: 'calculation', compares2: 'compares', next2: 'next', millions2: 'millions' },
        },
        // b3
        {
          say: 'When a guess produces the same proof, that\'s the passphrase. A short or common one falls quickly, which is why the card reader\'s own network, later today, gets a long passphrase. If you said guess passwords offline, you spotted exactly what WPA3 was built to fix.',
          cues: { same3: 'same', passphrase3: 'passphrase', short3: 'short', card3: 'card', long3: 'long', offline3: 'offline', wpa33: 'wpa3' },
        },
        // b4
        {
          say: 'And there\'s a second cost. The passphrase plus those two recorded numbers are everything needed to work out that session\'s keys. So anyone who knows the passphrase, even a vet who left, and recorded a join, can decrypt that whole session with WPA2-Personal.',
          cues: { second4: 'second', everything4: 'everything', knows4: 'knows', vet4: 'vet', decrypt4: 'decrypt', personal4: 'wpa2personal' },
        },
      ],
    },
    {
      id: 'wpa3',
      title: 'What WPA3 changes',
      page: 'encryption',
      visual: { kind: 'anim', name: 'wpa3-changes', enter: 'match' },
      beats: [
        // b0
        {
          say: 'WPA3, from two thousand eighteen, fixes both. First, SAE, simultaneous authentication of equals. In WPA2-Personal, the keys come straight out of the passphrase, so a recording can test guesses. SAE replaces that step: both sides agree a starting key in a live exchange first. The four-way handshake still follows, to make the session keys from it.',
          cues: { fixes0: 'fixes', sae0: 'sae', equals0: 'equals', straight0: 'straight', replaces0: 'replaces', live0: 'live', fourway0: 'fourway', keys0k2: 'keys#2' },
        },
        // b1
        {
          say: 'So every password guess needs a live exchange with the access point. The recording no longer holds a proof that a guess can be tested against at home. An attacker gets one guess per conversation, far too slow to crack a decent passphrase.',
          cues: { live1: 'live', recording1: 'recording', proof1: 'proof', home1: 'home', one1: 'one', slow1: 'slow', passphrase1: 'passphrase' },
        },
        // b2
        {
          say: 'Second, forward secrecy. Each session\'s keys can\'t be worked out later, even by someone who learns the passphrase. Old recorded traffic stays private, even from someone like the vet who left.',
          cues: { second2: 'second', later2: 'later', learns2: 'learns', private2: 'private', vet2: 'vet' },
        },
        // b3
        {
          say: 'Third, protected management frames, PMF, and WPA3 requires them. Management frames are Wi-Fi\'s housekeeping messages: beacons, probes, and disconnect. In WPA2 they\'re usually unprotected, so anyone can fake a disconnect and kick a device off.',
          cues: { third3: 'third', pmf3: 'pmf', housekeeping3: 'housekeeping', unprotected3: 'unprotected', fake3: 'fake', off3: 'off' },
        },
        // b4
        {
          say: 'With WPA3, the important ones, like disconnect, are protected, and the fake one is ignored.',
          cues: { important4: 'important', protected4: 'protected', ignored4: 'ignored' },
        },
        // b5
        {
          say: 'Two more. The first can wait: a stronger, one hundred ninety-two bit mode for Enterprise, for high-security organizations. The second you\'ll need again today: Enhanced Open, called OWE, which encrypts open networks that have no password at all.',
          cues: { wait5: 'wait', bit192: 'ninetytwo', organizations5: 'organizations', again5: 'again', enhanced5: 'enhanced', password5: 'password' },
        },
        // b6
        {
          say: 'Picture a café\'s open network. Without OWE, anyone at the next table can read your frames. With OWE, each phone gets its own key, so guests can\'t read each other\'s traffic. It\'s a separate certification, often used alongside WPA3.',
          cues: { picture6: 'picture', table6: 'table', own6: 'own', others6: 'others', certification6: 'certification' },
        },
      ],
    },
    {
      id: 'migrate',
      title: 'Tablets, old laptops and a card reader',
      short: 'Old and new devices',
      page: 'encryption',
      visual: { kind: 'anim', name: 'wpa-migrate' },
      beats: [
        // b0
        {
          say: 'Back to job two. Older devices can\'t do WPA3, like two staff laptops and the card reader. Transition mode lets one network name accept WPA3 from new devices and WPA2 from old ones while you migrate.',
          cues: { job0: 'job', older0: 'older', reader0: 'reader', transition0: 'transition', wpa3new: 'wpa3#2', wpa20: 'wpa2', migrate0: 'migrate' },
        },
        // b1
        {
          say: 'But transition mode is less strict than WPA3 only. An attacker can trick a device into using the weaker WPA2 option, and protected management frames become optional. So it\'s a step, not the destination.',
          cues: { strict1: 'strict', trick1: 'trick', weaker1: 'weaker', optional1: 'optional', step1: 'step', destination1: 'destination' },
        },
        // b2
        {
          say: 'And remember this one: six gigahertz requires WPA3, or Enhanced Open. WPA2 isn\'t allowed there at all.',
          cues: { six2: 'six', wpa32: 'wpa3', wpa22: 'wpa2', all2: 'all' },
        },
        // b3
        {
          say: 'So here\'s Dana\'s plan. Can they all share one network? The card reader will never get WPA3, so it moves to its own WPA2 network, with a long passphrase, on a restricted VLAN. Transition mode then runs on Brightwater-Staff, but only while the two old laptops last, because it leaves even the WPA3 devices open to a downgrade to WPA2. Once they\'re replaced, Staff switches to WPA3 only.',
          cues: { plan3: 'plan', share3: 'share', reader3: 'reader', moves3: 'moves', passphrase3: 'passphrase', restricted3: 'restricted', transition3: 'transition', only3k1: 'only', last3: 'last', devices3: 'wpa3#2', downgrade3: 'downgrade', replaced3: 'replaced', only3: 'only#2' },
        },
        // b4
        {
          say: 'Job two, done. One more on this page: turn off WPS, Wi-Fi Protected Setup. It lets a device join with a button or an eight-digit PIN, but the PIN is checked in two halves, so the attacker guesses each half separately: about eleven thousand tries instead of ten million, and it falls in hours. Then the attacker learns the real passphrase. Turn it off on every access point and home router you manage.',
          cues: { done4: 'done', wps4: 'wps', button4: 'button', eightdigit4: 'eightdigit', halves4: 'halves', separately4: 'separately', eleven4: 'eleven', thousand4: 'thousand', tries4: 'tries', million4: 'million', hours4: 'hours', passphrase4: 'passphrase', off4: 'off#2', router4: 'router' },
          sfx: [['chime', 'done4']],
        },
        // b5 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: WPA2 encrypts with AES-CCMP. WPA3 adds SAE, which stops offline guessing, forward secrecy, and required protected management frames. Six gigahertz needs WPA3, or Enhanced Open.' },
      ],
    },
    {
      id: 'psk',
      title: 'One passphrase for everyone',
      short: 'One passphrase',
      page: 'authentication',
      visual: { kind: 'anim', name: 'psk-problems' },
      beats: [
        // b0
        {
          say: 'Now job one. Encryption protects the frames. Authentication decides who may join. There are two models, PSK and Enterprise, and the exam\'s favorite question is which one fits a scenario.',
          cues: { job0: 'job', encryption0: 'encryption', authentication0: 'authentication', psk0: 'psk', enterprise0: 'enterprise', scenario0: 'scenario' },
        },
        // b1
        {
          say: 'First, the pre-shared key, PSK, also called Personal. Everyone types the same passphrase: the name says key, but it means that passphrase. It\'s simple, and it needs nothing but the access point.',
          cues: { preshared1: 'preshared', personal1: 'personal', same1: 'same', simple1: 'simple', nothing1: 'nothing' },
        },
        // b2
        {
          say: 'The problems grow with the number of people, and you met two of them in the vet story at the start of class. One: you can\'t tell who is who. Every device proves only that it knows the shared passphrase.',
          cues: { problems2: 'problems', people2: 'people', morning2: 'story', one2: 'one', every2: 'every', passphrase2: 'passphrase' },
        },
        // b3
        {
          say: 'Two: when someone leaves, the only way to lock them out is to change the passphrase on every device. Three: the passphrase spreads. It gets written down, shared, and typed into personal phones, like the vet\'s.',
          cues: { two3: 'two', leaves3: 'leaves', change3: 'change', every3: 'every', three3: 'three', written3: 'written', shared3: 'shared', phones3: 'phones', vets3: 'vets' },
        },
      ],
    },
    {
      id: 'roles',
      title: 'Three roles',
      page: 'authentication',
      visual: { kind: 'anim', name: 'dot1x-roles' },
      beats: [
        // b0
        {
          say: 'Enterprise uses eight oh two dot one X. Each person, or device, logs in with their own credentials, and a central server checks them. That server usually checks a directory, the organization\'s central list of user accounts. Microsoft\'s Active Directory is the most common.',
          cues: { dot1x0: 'eight', person0: 'person', credentials0: 'credentials', checks0: 'checks', server0: 'server', directory0: 'directory', active0: 'active' },
        },
        // b1
        {
          say: 'Eight oh two dot one X has three roles, and their names are the part people mix up. Most people guess the authenticator is the server that checks your password. It isn\'t. Start with the supplicant: the laptop or phone. It supplies the login: a username and password, or a certificate, a digital ID I\'ll explain in a minute.',
          cues: { eight1: 'eight', three1: 'three', mix1: 'mix', guess1: 'guess', isnt1: 'isnt', supplicant1: 'supplicant', phone1: 'phone', supplies1: 'supplies', certificate1: 'certificate', minute1: 'minute' },
        },
        // b2
        {
          say: 'The authenticator is the access point, or, with lightweight access points, the controller behind them, which you\'ll meet at the end of today\'s class. It lets nothing through except the login conversation, until the server says yes.',
          cues: { authenticator2: 'authenticator', controller2: 'controller', meet2: 'meet', nothing2: 'nothing', login2: 'login', yes2: 'yes' },
        },
        // b3
        {
          say: 'Why lock everything until the server says yes? Until then, the laptop is a stranger. If the access point let it ask for an address, or reach a server first, a stranger would already be on your network.',
          cues: { why3: 'why', stranger3: 'stranger', address3: 'address', server3: 'server#2', stranger3k2: 'stranger#2', network3: 'network' },
        },
        // b4
        {
          say: 'The authentication server is a RADIUS server, on UDP port eighteen twelve, often checking Active Directory. It checks the credentials and replies: accept, or reject.',
          cues: { authentication4: 'authentication', radius4: 'radius', eighteen4: 'eighteen', directory4: 'directory', accept4: 'accept', reject4: 'reject' },
        },
        // b5
        {
          say: 'Here\'s the memory aid. The supplicant supplies, the authenticator guards the door, and the server decides. And RADIUS: eighteen twelve to log in, eighteen thirteen to keep the records, called accounting.',
          cues: { aid5: 'aid', supplies5: 'supplies', door5: 'door', decides5: 'decides', eighteen5: 'eighteen', thirteen5: 'thirteen', accounting5: 'accounting' },
        },
        // b6
        {
          say: 'At headquarters, that\'s StaffLaptop as the supplicant, the controller WLC1 as the authenticator, behind LAP1, a lightweight access point, and AuthServer, at ten dot sixty-one dot ten dot five, as the RADIUS server. You\'ll build it in Lab thirty-four.',
          cues: { headquarters6: 'headquarters', stafflaptop6: 'stafflaptop', wlc16: 'wlc1', lap16: 'lap1', authserver6: 'authserver', five6: 'five', thirtyfour6: 'thirtyfour' },
        },
      ],
    },
    {
      id: 'login',
      title: 'One login, step by step',
      short: 'One login',
      page: 'authentication',
      visual: { kind: 'anim', name: 'dot1x-steps' },
      beats: [
        // b0
        {
          say: 'This next part is the densest of today, so I\'ll go one step at a time, and all you need to keep is the order. Step one: the laptop connects to the access point\'s radio, but it isn\'t on the network yet. The access point allows only login messages for now.',
          cues: { densest0: 'densest', time0: 'time', order0: 'order', one0k2: 'one#2', connects0: 'connects', yet0: 'yet', only0: 'only' },
        },
        // b1
        {
          say: 'Those login messages use EAP, the Extensible Authentication Protocol, a set of message formats for logging in. Extensible means it comes in different methods.',
          cues: { eap1: 'eap', extensible1: 'extensible', formats1: 'formats', methods1: 'methods' },
        },
        // b2
        {
          say: 'Between the laptop and the access point, EAP travels as EAP over LAN, or EAPoL. Between the access point and the RADIUS server, the same EAP messages ride inside RADIUS.',
          cues: { laptop2: 'laptop', lan2: 'lan', eapol2: 'eapol', radius2: 'radius', inside2: 'inside' },
        },
        // b3
        {
          say: 'Step two: the laptop and the RADIUS server hold an EAP conversation, and the access point just relays it. The two common methods use certificates. A certificate is a digital ID card, signed by an authority both sides trust: the same idea that lets your browser trust an HTTPS site.',
          cues: { two3: 'two', conversation3: 'conversation', relays3: 'relays', certificates3: 'certificates', id3: 'id', authority3: 'authority', browser3: 'browser', https3: 'https' },
        },
        // b4
        {
          say: 'With PEAP, only the server has a certificate. The laptop checks it, builds an encrypted channel to the server with TLS, and the password login runs inside that channel, so nobody in range can read it.',
          cues: { peap4: 'peap', server4: 'server', checks4: 'checks', tls4: 'tls', inside4: 'inside', read4: 'read' },
        },
        // b5
        {
          say: 'With EAP-TLS, both the laptop and the server have certificates, and no password is used at all.',
          cues: { eaptls5: 'eaptls', both5: 'both', password5: 'password' },
        },
        // b6
        {
          say: 'Step three: the server checks the user against its directory, and decides: accept. It can even say which VLAN that user belongs in, so doctors and reception staff can share one network name and still land in different VLANs.',
          cues: { three6: 'three', directory6: 'directory', accept6: 'accept', vlan6: 'vlan', doctors6: 'doctors', reception6: 'reception', different6: 'different' },
        },
        // b7
        {
          say: 'Step four. That EAP conversation also left the server and the laptop sharing a key that\'s unique to this user and this session. The server sends accept to the access point, along with that key, over their own protected link, so the key never crosses the air.',
          cues: { four7: 'four', conversation7: 'conversation', unique7: 'unique', sends7: 'sends', along7: 'along', link7: 'link', air7: 'air' },
        },
        // b8
        {
          say: 'The access point uses that key to run the same four-way handshake you saw earlier, and the laptop is on the network, with keys built from its own login. So, unlike a shared passphrase, a colleague who recorded the join can\'t work them out.',
          cues: { fourway8: 'fourway', network8: 'network', login8: 'login', colleague8: 'colleague', out8: 'out' },
        },
        // b9
        {
          say: 'If that felt like a lot, that\'s normal. The order is what matters: join, the EAP conversation, accept with a key, then the four-way handshake.',
          cues: { normal9: 'normal', order9: 'order', join9: 'join', conversation9: 'conversation', key9: 'key', fourway9: 'fourway' },
        },
      ],
    },
    {
      id: 'leaver',
      title: 'The vet, locked out',
      page: 'authentication',
      visual: { kind: 'anim', name: 'dot1x-leaver' },
      beats: [
        // b0
        {
          say: 'Now put the two models side by side. Credentials: one shared passphrase, against one per user or device. Needs: just the access point, against a RADIUS server, and usually a directory.',
          cues: { side0: 'side', credentials0: 'credentials', shared0: 'shared', user0: 'user', needs0: 'needs', access0: 'access', radius0: 'radius', directory0: 'directory' },
        },
        // b1
        {
          say: 'Removing one person: change the passphrase everywhere, against disable that one account. The logs: device MAC addresses only, against who connected and when. And the best fit: homes, tiny offices and single-purpose devices, against businesses, schools and hospitals. If you remember one row, make it removing one person.',
          cues: { removing1: 'removing', everywhere1: 'everywhere', account1: 'account', logs1: 'logs', only1: 'only', when1: 'when', best1: 'best', singlepurpose1: 'singlepurpose', hospitals1: 'hospitals', remember1: 'remember' },
        },
        // b2
        {
          say: 'So, the vet who left. You\'ve seen what PSK costs. With Enterprise, the manager disables the vet\'s account in the directory, the controller can drop the session that\'s on now, and the vet\'s next connection attempt is rejected.',
          cues: { vet2: 'vet', costs2: 'costs', enterprise2: 'enterprise', directory2: 'directory', disables2: 'disables', drop2: 'drop', attempt2: 'attempt', rejected2: 'rejected' },
        },
        // b3
        {
          say: 'And nobody else is touched. No passphrase changes, no visits to every device. One change, one person out. That\'s the promise from the start of class. Job one, done.',
          cues: { nobody3: 'nobody', passphrase3: 'passphrase', one3: 'one', promise3: 'promise', done3: 'done' },
          sfx: [['chime', 'done3']],
        },
        // b4
        {
          say: 'You\'ll do exactly this in Lab thirty-four, on headquarters\' network. AuthServer gets two accounts, dana and vet one. The laptop logs in as vet one. Then you delete vet one, and only that login fails. Logging in as dana still works.',
          cues: { thirtyfour4: 'thirtyfour', authserver4: 'authserver', dana4: 'dana', vet4: 'vet', laptop4: 'laptop', delete4: 'delete', fails4: 'fails', works4: 'works' },
        },
        // b5
        {
          say: 'One more thing. Devices that can\'t log in as a user, like printers, card readers and sensors, often get a separate PSK network on a restricted VLAN, or a unique passphrase each if the access point supports it. Don\'t weaken the staff network for them.',
          cues: { thing5: 'thing', user5: 'user', printers5: 'printers', readers5: 'readers', sensors5: 'sensors', separate5: 'separate', unique5: 'unique', weaken5: 'weaken', them5: 'them' },
        },
        // b6 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: PSK means one shared passphrase. Enterprise means eight oh two dot one X, with a supplicant, an authenticator, and a RADIUS server on UDP eighteen twelve. To remove one person, use Enterprise.' },
      ],
    },
    {
      id: 'guest',
      title: 'A network for visitors',
      short: 'A visitor network',
      page: 'guest',
      visual: { kind: 'anim', name: 'guest-layers' },
      beats: [
        // b0
        {
          say: 'We\'re about halfway through today\'s class, and you\'ve just done the two hardest pages. Now job three. A guest network is a separate wireless network for visitors that reaches the internet, and nothing else.',
          cues: { halfway0: 'halfway', hardest0: 'hardest', job0: 'job', separate0: 'separate', internet0: 'internet', else0: 'else' },
        },
        // b1
        {
          say: 'Headquarters\' waiting room is full of phones Brightwater doesn\'t own or control. None of them should reach a staff computer or one of our servers. So guest isolation is built in layers.',
          cues: { phones1: 'phones', control1: 'control', computer1: 'computer', servers1: 'servers', layers1: 'layers' },
        },
        // b2
        {
          say: 'One: a separate SSID, Brightwater-Guest, so guests never join the staff network. Two: its own VLAN and subnet on the wired side. That\'s the SSID-to-VLAN mapping I promised you last class, and at headquarters it\'s VLAN thirty, ten dot sixty-one dot thirty dot zero, slash twenty-four.',
          cues: { one2: 'one', guestssid: 'brightwaterguest', staff2: 'staff', two2: 'two', wired2: 'wired', promised2: 'promised', hq2: 'headquarters', thirty2: 'thirty', twentyfour2: 'twentyfour' },
        },
        // b3
        {
          say: 'Here\'s the catch Lab thirty-four shows you. With just a separate SSID and VLAN, the guest phone can still reach StaffPC2, because CoreSW routes between all its VLANs, as you saw in chapter two point two. For now I\'m drawing guest traffic straight to CoreSW; the real path comes at the end of class.',
          cues: { catch3: 'catch', separate3: 'separate', reach3: 'reach', routes3: 'routes', two3: 'two#2', fornow3: 'drawing', real3: 'real' },
        },
        // b4
        {
          say: 'So, three: an ACL, a list of permit and deny rules, on the guest VLAN. It lets guests out to the internet, but blocks every internal range: all the private address ranges from chapter one point seven.',
          cues: { three4: 'three', acl4: 'acl', rules4: 'rules', internet4: 'internet', blocks4: 'blocks', private4: 'private' },
        },
        // b5
        {
          say: 'There\'s one twist. The guests\' own gateway, ten dot sixty-one dot thirty dot one, is a private address too, inside ten dot zero dot zero dot zero. An ACL is read top down, and the first line that matches wins, so the lines guests need come first: DHCP for an address, a ping to their own gateway so you, the admin, can test it, and DNS if you run a server for them. Then it denies the private ranges, and permits everything else.',
          cues: { twist5: 'twist', gateway5: 'gateway', inside5: 'inside', zero5k3: 'zero#3', private5: 'private', first5: 'first', dhcp5: 'dhcp', gw5k2: 'gateway#2', dns5: 'dns', denies5: 'denies', permits5: 'permits', everything5: 'everything' },
        },
        // b6
        {
          say: 'Four: client isolation on the access point. It refuses to pass frames from one wireless guest straight to another, so guests can\'t reach each other\'s phones either.',
          cues: { four6: 'four', refuses6: 'refuses', straight6: 'straight', phones6: 'phones', either6: 'either' },
        },
        // b7
        {
          say: 'And five, which is optional: limits on bandwidth per device, time limits, and blocked content categories.',
          cues: { five7: 'five', bandwidth7: 'bandwidth', time7: 'time', categories7: 'categories' },
        },
      ],
    },
    {
      id: 'portal',
      title: 'The captive portal',
      page: 'guest',
      visual: { kind: 'anim', name: 'captive-portal' },
      beats: [
        // b0
        {
          say: 'Now the page you meet in hotels and airports before you\'re allowed online. That\'s a captive portal, and here\'s its sequence.',
          cues: { hotels0: 'hotels', captive0: 'captive', sequence0: 'sequence' },
        },
        // b1
        {
          say: 'One: the phone joins the guest SSID, often open, with no password, and gets an IP address by DHCP. Two: until it\'s approved, the network blocks everything except DNS, DHCP and the portal itself.',
          cues: { one1: 'one', open1: 'open', dhcp1: 'dhcp', two1: 'two', everything1: 'everything', portal1: 'portal' },
        },
        // b2
        {
          say: 'Three: phones and laptops automatically try a known test web address when they join. The network intercepts that request and redirects it to the portal, so the phone pops up a login window.',
          cues: { three2: 'three', automatically2: 'automatically', test2: 'test', intercepts2: 'intercepts', redirects2: 'redirects', window2: 'window' },
        },
        // b3
        {
          say: 'Four: the guest accepts the terms, types a code from reception, or signs in. Five: the portal tells the network to let that device\'s MAC address through, usually for a set time.',
          cues: { four3: 'four', code3: 'code', five3: 'five', mac3: 'mac', time3: 'time' },
        },
        // b4 (spoken guess G2, answered in b5)
        {
          say: 'Here\'s my question. Guests have joined an open SSID, behind this portal. Can someone sitting nearby read their traffic?',
          cues: { question4: 'question', open4: 'open', nearby4: 'nearby', traffic4: 'traffic' },
          predict: { id: 'g2-portal', q: 'Guests join an open SSID behind a captive portal. Can someone nearby read their traffic?', options: ['No: the portal encrypts it', 'Yes: the portal only decides who gets in', 'Only before the guest accepts the terms'], answer: 1, reveal: 'A portal is admission control. On an open SSID the frames travel unencrypted; add Enhanced Open or a passphrase.' },
        },
        // b5
        {
          say: 'Yes, they can. The portal controls who gets in, not who can read the traffic. On an open SSID, frames travel over the air unencrypted. If you said yes, you\'ve separated admission from encryption, and that\'s a classic exam trap.',
          cues: { yes5: 'yes', gets5: 'gets', read5: 'read', unencrypted5: 'unencrypted', admission5: 'admission', trap5: 'trap' },
        },
        // b6
        {
          say: 'So pair the portal with Enhanced Open, where devices support it, or a simple passphrase shown in the waiting room.',
          cues: { enhanced6: 'enhanced', passphrase6: 'passphrase', room6: 'room' },
        },
        // b7
        {
          say: 'One more limit. Portals can only redirect plain HTTP requests. If a browser goes straight to an HTTPS site, the network would have to pretend to be that site to redirect it. But it can\'t show that site\'s certificate, its digital ID card, so the browser warns that something\'s wrong. That\'s why devices rely on that automatic test address.',
          cues: { limit7: 'limit', http7: 'http', https7: 'https', pretend7: 'pretend', cert7: 'certificate', warning7: 'warns', id7: 'id', rely7: 'rely' },
        },
        // b8
        {
          say: 'So here\'s Brightwater-Guest at headquarters: VLAN thirty, client isolation on, the guest ACL, and a portal showing Brightwater\'s terms, approving each device for four hours, at up to five megabits per second each. Enhanced Open where phones support it. Job three, done.',
          cues: { headquarters8: 'headquarters', thirty8: 'thirty', isolation8: 'isolation', acl8: 'acl', terms8: 'terms', hours8: 'hours', megabits8: 'megabits', enhanced8: 'enhanced', done8: 'done' },
          sfx: [['chime', 'done8']],
        },
        // b9
        {
          say: 'In Lab thirty-four you\'ll build it with a simple passphrase, the waiting-room option, plus the VLAN and the ACL, and watch the guest phone lose its way to StaffPC2. Packet Tracer doesn\'t model captive portals, so the portal is a plan you write down.',
          cues: { thirtyfour9: 'thirtyfour', passphrase9: 'passphrase', vlan9: 'vlan', watch9: 'watch', staffpc29: 'staffpc2', portals9: 'portals', down9: 'down' },
        },
        // b10 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: a guest network is a separate SSID and VLAN, an ACL that blocks internal ranges, and client isolation. A captive portal decides who gets in. It doesn\'t encrypt the guests\' traffic.' },
      ],
    },
    {
      id: 'autonomous',
      title: 'Access points that stand alone',
      short: 'Standalone APs',
      page: 'ap-types',
      visual: { kind: 'anim', name: 'ap-autonomous' },
      beats: [
        // b0
        {
          say: 'Last, job four: how all those access points are managed. An autonomous access point is complete on its own. It holds its own configuration, its SSIDs, security, channel and power, and it makes its own decisions.',
          cues: { job0: 'job', autonomous0: 'autonomous', configuration0: 'configuration', ssids0: 'ssids', security0: 'security', channel0: 'channel', power0: 'power', decisions0: 'decisions' },
        },
        // b1
        {
          say: 'You configure it through its own web page or command line. That\'s ideal for a home, or a small office with one or two access points, like ExamAP and WaitingAP at the main clinic, each set up by hand, one at a time.',
          cues: { web1: 'web', command1: 'command', ideal1: 'ideal', office1: 'office', waitingap1: 'waitingap', hand1: 'hand', time1: 'time' },
        },
        // b2
        {
          say: 'Now picture thirty. Change the passphrase, and you log into thirty separate devices. And each access point picks its channel without knowing what its neighbors chose.',
          cues: { thirty2: 'thirty', passphrase2: 'passphrase', log2: 'log', channel2: 'channel', neighbors2: 'neighbors' },
        },
        // b3
        {
          say: 'To be fair, autonomous access points aren\'t wrong. Lab thirty-two\'s own debrief puts it well: every setting lived on each access point separately, which is fine for three access points and painful for thirty. Headquarters is heading for a dozen, so Dana wants a controller.',
          cues: { fair3: 'fair', debrief3: 'debrief', separately3: 'separately', three3: 'three', thirty3: 'thirty', dozen3: 'dozen', controller3: 'controller' },
        },
      ],
    },
    {
      id: 'lightweight',
      title: 'Split MAC',
      page: 'ap-types',
      visual: { kind: 'anim', name: 'ap-split' },
      beats: [
        // b0
        {
          say: 'Lightweight access points split the work with a wireless LAN controller, a WLC. The access point keeps the time-critical radio work: sending beacons, and encrypting and acknowledging frames. The controller does the thinking: it holds the configuration, picks each access point\'s channel and power, and coordinates roaming.',
          cues: { lightweight0: 'lightweight', controller0: 'controller', radio0: 'radio', beacons0: 'beacons', encrypting0: 'encrypting', acknowledging0: 'acknowledging', thinking0: 'thinking', config0: 'configuration', channels0: 'channel', roaming0: 'roaming' },
        },
        // b1
        {
          say: 'That\'s called split MAC. And careful: MAC here means Wi-Fi\'s layer two duties, not a MAC address. Those duties are split between the access point and the controller.',
          cues: { split1: 'split', careful1: 'careful', duties1: 'duties', address1: 'address', controller1: 'controller' },
        },
        // b2
        {
          say: 'Here\'s a picture for it. Autonomous access points are like independent corner shops: each owner sets prices and stock alone. Lightweight access points are like branches of a chain: the staff run the till, but head office sets prices, stock and opening hours for every branch at once.',
          cues: { picture2: 'picture', corner2: 'corner', alone2: 'alone', chain2: 'chain', till2: 'till', office2: 'office', once2: 'once' },
        },
        // b3
        {
          say: 'Map it. The corner shop owner is an autonomous access point. The branch staff at the till are the lightweight access point, doing the radio work. Head office is the controller, and its instructions to each branch are the configuration it pushes.',
          cues: { autonomous3: 'autonomous', owner3: 'owner', staff3: 'staff', radio3: 'radio', controller3: 'controller', pushes3: 'pushes' },
        },
        // b4
        {
          say: 'And where it breaks. A branch can keep trading if head office closes for the day. But in the usual mode, called local mode, which you\'ll see in a minute, a lightweight access point stops serving clients when it loses its controller. That\'s why controllers usually come in pairs.',
          cues: { breaks4: 'breaks', trading4: 'trading', day4: 'day', local4: 'local', minute4: 'minute', serving4: 'serving', loses4: 'loses', pairs4: 'pairs' },
        },
      ],
    },
    {
      id: 'join',
      title: 'How a lightweight access point joins',
      short: 'Joining a controller',
      page: 'ap-types',
      visual: { kind: 'anim', name: 'ap-join' },
      beats: [
        // b0
        {
          say: 'So how does a lightweight access point join? Take LAP1 at headquarters. LAP stands for lightweight access point. It\'s plugged into CoreSW\'s port five, which also powers it, over PoE. Step one: it boots, and gets an IP address by DHCP, in the access points\' own VLAN, VLAN sixty. Out of the box, it has no useful configuration of its own.',
          cues: { lap10: 'lap1', stands0: 'stands', five0: 'five', poe0: 'poe', one0: 'one', dhcp0: 'dhcp', sixty0: 'sixty', configuration0: 'configuration' },
        },
        // b1
        {
          say: 'Step two: it finds a controller. There are three ways: broadcasting on its own subnet, a DHCP option, or DNS.',
          cues: { two1: 'two', finds1: 'finds', broadcasting1: 'broadcasting', option1: 'option', dns1: 'dns' },
        },
        // b2
        {
          say: 'A DHCP option is an extra numbered setting DHCP can hand out besides the address. Option three is the default gateway, option six is DNS, and option forty-three carries vendor-specific information: here, the controller\'s address.',
          cues: { numbered2: 'numbered', three2: 'three', six2: 'six', fortythree2: 'fortythree', ctrladdr: 'address#2' },
        },
        // b3
        {
          say: 'A broadcast never crosses a router, so it only works when the access point and the controller share a subnet. At headquarters, LAP1 and WLC1 share VLAN sixty, so a broadcast finds it, which is exactly what you\'ll watch in Lab thirty-three. Put the controller on another subnet, or at another site, and the access point needs option forty-three or DNS instead.',
          cues: { bcast3: 'broadcast', router3: 'router', share3: 'share', subnet3a: 'subnet', hq3: 'headquarters', share3b: 'share#2', broadcast3: 'broadcast#2', thirtythree3: 'thirtythree', subnet3b: 'subnet#2', fortythree3: 'fortythree', dns3: 'dns' },
        },
        // b4
        {
          say: 'Step three: it builds a CAPWAP tunnel to the controller, with its control messages encrypted. UDP fifty-two forty-six carries control messages, and UDP fifty-two forty-seven carries data. Control first, then data: forty-six, forty-seven.',
          cues: { three4: 'three', secured4: 'encrypted', capwap4: 'capwap', fortysix4: 'fortysix', fortyseven4: 'fortyseven', ctl4: 'control#3', fortyseven4k2: 'fortyseven#2' },
        },
        // b5
        {
          say: 'Step four: the access point downloads its configuration, from the controller: the SSIDs, the security, and which VLAN each SSID maps to. The controller may also update the access point\'s software.',
          cues: { four5: 'four', downloads5: 'downloads', ssids5: 'ssids', security5: 'security', maps5: 'maps', software5: 'software' },
        },
        // b6
        {
          say: 'Step five: the controller keeps managing the access point. It chooses channels and power across all the access points, coordinates roaming, and spots rogue access points, plugged in without permission, and evil twins nearby that copy Brightwater\'s SSID to lure clients. Those two are chapter four point two\'s.',
          cues: { five6: 'five', channels6: 'channels', power6: 'power', roaming6: 'roaming', rogue6: 'rogue', twins6: 'twins', lure6: 'lure', four6: 'four' },
        },
        // b7
        {
          say: 'And this is the payoff. Set up one network on the controller, and every joined access point broadcasts it. Change the passphrase once, and both access points pick it up.',
          cues: { payoff7: 'payoff', one7: 'one', every7: 'every', once7: 'once', both7: 'both' },
          sfx: [['chime', 'both7']],
        },
        // b8
        {
          say: 'But notice what didn\'t change. When a passphrase leaks and you change it on WLC1, every staff laptop still needs the new one typed in by hand, as you\'ll do with StaffLaptop in Lab thirty-three. A controller fixes the access point side, not PSK\'s cost. Lab thirty-four\'s logins fix that.',
          cues: { notice8: 'notice', leaks8: 'leaks', laptop8: 'laptop', hand8: 'hand', thirtythree8: 'thirtythree', side8: 'side', cost8: 'cost', l34fix: 'thirtyfours' },
        },
      ],
    },
    {
      id: 'local',
      title: 'Where the data goes',
      page: 'ap-types',
      visual: { kind: 'anim', name: 'ap-local', enter: 'match' },
      beats: [
        // b0 (spoken guess G3, answered in b1)
        {
          say: 'Here\'s my question. StaffLaptop, connected through LAP1, pings StaffPC2, a few meters away on the same switch. Where does the ping go after it reaches the access point? Most people say straight across CoreSW.',
          cues: { question0: 'question', stafflaptop0: 'stafflaptop', pings0: 'pings', meters0: 'meters', where0: 'where', most0: 'most', straight0: 'straight' },
          predict: { id: 'g3-local', q: 'In local mode, StaffLaptop (on LAP1) pings StaffPC2 on the same switch. Where does the ping go after LAP1?', options: ['Straight across CoreSW to StaffPC2', 'Inside CAPWAP to WLC1, then out on VLAN 10', 'Over the air to LAP2'], answer: 1, reveal: 'In local mode every client frame is tunnelled to the controller, which puts it on the right VLAN.' },
        },
        // b1
        {
          say: 'In the usual mode, local mode, it goes inside the CAPWAP tunnel, all the way to the controller. The controller unwraps it and puts it on the right VLAN, VLAN ten, back through CoreSW to StaffPC2. If you thought of the tunnel, you\'re already thinking like the controller.',
          cues: { local1: 'local', tunnel1: 'tunnel', unwraps1: 'unwraps', ten1: 'ten', staffpc21: 'staffpc2', thinking1: 'thinking' },
        },
        // b2
        {
          say: 'That central path makes VLAN mapping and roaming simple: every access point\'s traffic appears in one place. It\'s also why the controller\'s switch port is a trunk. It carries VLAN sixty untagged, as the native VLAN, for the tunnels, and VLAN ten tagged, for staff traffic.',
          cues: { central2: 'central', roaming2: 'roaming', place2: 'place', port2: 'port', trunk2: 'trunk', sixty2: 'sixty', untagged2: 'untagged', tunnels2: 'tunnels', ten2: 'ten', tagged2: 'tagged', staff2: 'staff' },
        },
        // b3
        {
          say: 'Lab thirty-three builds that trunk in its first step, and in its last you follow this exact ping through the tunnel. And earlier, I drew the guest phone\'s traffic going straight from the access point to CoreSW. At headquarters it takes this same detour through WLC1, and leaves on VLAN thirty. The guest ACL still stops it at the VLAN thirty gateway.',
          cues: { l33first: 'thirtythree', trunk3: 'trunk', first3: 'first', ping3: 'ping', earlier3: 'earlier', straight3: 'straight', headquarters3: 'headquarters', detour3: 'detour', thirty3: 'thirty', stops3: 'stops', gateway3: 'gateway' },
        },
        // b4
        {
          say: 'Now a branch office, with lightweight access points and a controller back at headquarters. In local mode, every frame crosses the WAN link and back, even to reach a printer down the hall. That wastes the link.',
          cues: { branch4: 'branch', controller4: 'controller', wan4: 'wan', printer4: 'printer', wastes4: 'wastes' },
        },
        // b5
        {
          say: 'So access points there can run in FlexConnect mode, with local switching. The controller still manages them, but client traffic goes straight onto the local switch, and if the WAN link drops, those clients can keep working. Careful with the names: local mode sends client traffic to the controller; local switching keeps it at the branch. They sound alike, but they\'re opposites.',
          cues: { flexconnect5: 'flexconnect', switching5: 'switching', manages5: 'manages', straight5: 'straight', drops5: 'drops', working5: 'working', careful5: 'careful', lmode5: 'mode#2', lctrl5: 'controller#2', lsw5: 'switching#2', lbranch5: 'branch', opposites5: 'opposites' },
        },
        // b6
        {
          say: 'And a third model: cloud-managed access points. The controller\'s job moves to a vendor\'s cloud dashboard. The access points forward traffic locally, and only management goes to the cloud. On the exam, the big split is still autonomous against lightweight.',
          cues: { cloudmanaged6: 'cloudmanaged', dashboard6: 'dashboard', locally6: 'locally', management6: 'management', exam6: 'exam', auton6: 'autonomous', two6: 'lightweight' },
        },
      ],
    },
    {
      id: 'ap-compare',
      title: 'Autonomous vs lightweight',
      short: 'Which AP type',
      page: 'ap-types',
      visual: { kind: 'anim', name: 'ap-compare' },
      beats: [
        // b0
        {
          say: 'Side by side. Configuration: on each access point, against once, on the controller. Needs: nothing else, against a controller, which can be hardware, virtual, or in the cloud.',
          cues: { side0: 'side', configuration0: 'configuration', each0: 'each', once0: 'once', needs0: 'needs', else0: 'else', hardware0: 'hardware', virtual0: 'virtual', cloud0: 'cloud' },
        },
        // b1
        {
          say: 'Channel and power planning: manual, per access point, against automatic across all of them. Roaming: each autonomous access point acts alone, and the client simply rejoins. With a controller it\'s faster, because the controller already holds the client\'s login and keys, so the new access point doesn\'t repeat the full login.',
          cues: { channel1: 'channel', manual1: 'manual', automatic1: 'automatic', roaming1: 'roaming', rejoins1: 'rejoins', faster1: 'faster', keys1: 'keys', repeat1: 'repeat' },
        },
        // b2
        {
          say: 'Typical site: a home or small office, against a campus, a hospital or a school. And the exam clues: configure each access point individually, against central management, a controller, CAPWAP, or LWAP, short for lightweight access point. The row to hold onto is configuration: once, on the controller.',
          cues: { typical2: 'typical', office2: 'office', school2: 'school', clues2: 'clues', individually2: 'individually', lwap2: 'lwap', point2: 'point#2', central2: 'central', hold2: 'hold' },
        },
        // b3
        {
          say: 'So a small office with one access point and no IT staff? An autonomous access point, set up through its web page. A dozen access points at headquarters? A controller with lightweight access points. Job four, done.',
          cues: { small3: 'small', autonomous3: 'autonomous', dozen3: 'dozen', controller3: 'controller', done3: 'done' },
          sfx: [['chime', 'done3']],
        },
        // b4 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: lightweight access points get their configuration from a controller over CAPWAP, UDP fifty-two forty-six for control and fifty-two forty-seven for data. Local mode tunnels client traffic to the controller. FlexConnect switches it locally at a branch.' },
      ],
    },
    {
      id: 'design',
      title: 'Designing for a site',
      page: 'compare',
      visual: { kind: 'anim', name: 'wifi-design' },
      beats: [
        // b0
        {
          say: 'Last page: putting it together. A scenario question gives you a site and asks for a choice. Work through it in the chapter\'s order: band, channels and width, the country\'s rules, names, layout, antennas, then security, guests, and management.',
          cues: { together0: 'together', site0: 'site', order0: 'order', band0: 'band', channels0: 'channels', rules0: 'rules', names0: 'names', layout0: 'layout', antennas0: 'antennas', security0: 'security', guests0: 'guests', management0: 'management' },
        },
        // b1
        {
          say: 'Try it on the chapter\'s own drill. A school has forty access points. Staff passwords change every term. The IT team wants to remove a departing teacher\'s Wi-Fi access, and touch nobody else\'s devices.',
          cues: { drill1: 'drill', forty1: 'forty', term1: 'term', teachers1: 'teachers', nobody1: 'nobody' },
        },
        // b2
        {
          say: 'Forty access points is a management question, and that points to lightweight access points with a controller. Removing one person, and passwords that change every term, are login questions, and they point to Enterprise, with RADIUS. And WPA3 is the protection on top. So: lightweight access points, with WPA3-Enterprise and RADIUS.',
          cues: { management2: 'management', lightweight2: 'lightweight', removing2: 'removing', term2: 'term', login2: 'login', enterprise2: 'enterprise', protection2: 'protection', so2: 'so', radius2k2: 'radius#2' },
        },
        // b3
        {
          say: 'And the wrong answers are wrong for reasons you know now. Autonomous with WPA2-Personal means forty separate configurations and one shared passphrase. A hidden SSID adds no security. And an open SSID with a portal suits guests, not staff.',
          cues: { wrong3: 'wrong', autonomous3: 'autonomous', forty3: 'forty', passphrase3: 'passphrase', hidden3: 'hidden', portal3: 'portal', staff3: 'staff' },
        },
        // b4
        {
          say: 'The chapter\'s table pairs needs with choices, and four of them come up a lot. Linking two buildings: a point-to-point bridge, from last class. Covering a yard with no cabling: mesh access points. Per-user staff logins: eight oh two dot one X with RADIUS. Visitors accepting terms first: a captive portal.',
          cues: { table4: 'table', four4: 'four', buildings4: 'buildings', p2p4: 'pointtopoint', yard4: 'yard', mesh4: 'mesh', logins4: 'logins', radius4: 'radius', visitors4: 'visitors', portal4: 'portal' },
        },
      ],
    },
    {
      id: 'lookalikes',
      title: 'The look-alikes',
      page: 'compare',
      visual: { kind: 'anim', name: 'wifi-lookalikes' },
      beats: [
        // b0
        {
          say: 'Now the look-alikes. WPA3 against Enterprise: one is an encryption generation, the other a login method, and you can have both at once, as WPA3-Enterprise.',
          cues: { lookalikes0: 'lookalikes', wpa30: 'wpa3', enterprise0: 'enterprise', generation0: 'generation', both0: 'both' },
        },
        // b1
        {
          say: 'Captive portal against encryption: who gets in, against who can read the frames. Autonomous against lightweight: configured on each access point, against managed by a controller over CAPWAP.',
          cues: { captive1: 'captive', encryption1: 'encryption', frames1: 'frames', autonomous1: 'autonomous', lightweight1: 'lightweight', capwap1: 'capwap' },
        },
        // b2
        {
          say: 'And from last class: band steering against roaming. Band steering chooses a band on one access point. Roaming is moving from one access point to another on the same ESSID, as your laptop did in Lab thirty-two.',
          cues: { steering2: 'steering', roaming2: 'roaming', bandk3: 'band#3', moving2: 'moving', essid2: 'essid', thirtytwo2: 'thirtytwo' },
        },
        // b3
        {
          say: 'Two more from last class, in a line each. The SSID is the name, and a BSSID is one radio\'s address for that name. And overlapping channels are worse than sharing one channel.',
          cues: { two3: 'two', ssid3: 'ssid', bssid3: 'bssid', overlapping3: 'overlapping', sharing3: 'sharing' },
        },
      ],
    },
    {
      id: 'final',
      title: 'Dana\'s whiteboard, done',
      short: 'The whiteboard',
      page: 'compare',
      visual: { kind: 'anim', name: 'wifi-final' },
      beats: [
        // b0
        {
          say: 'Here\'s Dana\'s whiteboard again, with every answer. The vet who left: eight oh two dot one X, so one disabled account locks out one person. The new tablets: the card reader gets its own network, and Staff, with its new logins, runs transition mode until the old laptops are gone.',
          cues: { whiteboard0: 'whiteboard', vet0: 'vet', disabled0: 'disabled', tablets0: 'tablets', network0: 'network', transition0: 'transition', gone0: 'gone' },
        },
        // b1
        {
          say: 'The waiting room: a guest SSID on its own VLAN, an ACL, and a captive portal. And a dozen access points: lightweight ones, run by a controller.',
          cues: { waiting1: 'waiting', acl1: 'acl', portal1: 'portal', dozen1: 'dozen', controller1: 'controller' },
        },
        // b2
        {
          say: 'Four jobs, and one idea under all of them: protect the frames, know who\'s logging in, keep visitors apart, and manage the access points from one place.',
          cues: { idea2: 'idea', frames2: 'frames', logging2: 'logging', apart2: 'apart', place2: 'place' },
        },
      ],
    },
    {
      id: 'next',
      title: 'The map, complete',
      short: 'The map',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'part-map',
        ...CHAPTER_2_3_MAP,
        current: 1,
        doneParts: true,
        doneCues: ['d1', 'd2', 'd3', 'd4'],
        // the plan's brightenCues, plus b0 «channels» ("Also on the words": Part 1's card glows once)
        brightenCues: { last0: 0, channels0: 0 },
        // 2.2 Part 2's as-built positions
        chapterPill: { text: 'Both classes ✓', cue: 'ch', at: [690, 420], pAt: [270, 596] },
        tags: [{ text: 'quiz → chapter done', cue: 'quiz0', at: [690, 456], pAt: [270, 632] }],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map, complete. Last class: the air, its bands, channels and names. Today: encryption, logins, guest networks, and controllers. That\'s both classes of chapter two point three. The quiz finishes it.',
          cues: { here: 'map', last0: 'last', d1: 'encryption', d2: 'logins', d3: 'guest', d4: 'controllers', ch: 'classes', quiz0: 'quiz', channels0: 'channels' },
          sfx: [['chime', 'ch']],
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
        rowCues: ['p', 'l33', 'l34', 'quiz', 'next'],
        previewRows: true,
        // colons, so the phone's 40-character wrap never starts a line with "·"
        pagesDesc: [['Evening 1: p8, 11', 'p'], ['Evening 2: p9, 10', 'nine2'], ['Evening 3: p12', 'twelve3']],
        labLabel: LAB_LABEL_2_3,
        // b4 «physical»: the "Next class" row's description types
        lineCues: { l33: { desc: 'd33', opens: 'o33' }, l34: { desc: 'd34', opens: 'o34' }, next: { desc: 'physical4' } },
        labDesc: { 'ch2-3-controller-takes-over': 'Evening 1 · controller + LAPs', 'ch2-3-logins-and-guests': 'Evening 2 · logins + guests' },
        // desktop only for the lab rows (a phone lab row keeps its two lines, plus phoneLabExtra's third)
        rowDesc: {
          l33: { d: 'Evening 1 · WLC + LAPs · saves brightwater-2-3-wlc.pkt' },
          l34: { d: 'Evening 2 · logins · saves brightwater-2-3-secure.pkt' },
          quiz: { d: 'Evening 3 · on the chapter\'s last page', p: ['Evening 3 · last page of the chapter', '80% finishes the chapter'] },
          next: { d: 'Physical Installations', p: 'Physical installations' },
        },
        // typed onto the Lab 33 row's "opens" line on desktop (phone: the row pulses, the words are in the subtitle)
        descAppend: { l33: { d: [' · not Lab 32\'s file', 'thirtytwo1', 1] } },
        // a third line on each phone lab row (the saves), so the phone footNote holds only the hand-off line
        phoneLabExtra: { l33: ['saves brightwater-2-3-wlc.pkt', 'wlc1'], l34: ['saves brightwater-2-3-secure.pkt', 'keep'] },
        sub: { d: 'Before the next chapter · about 3 hours, 3 evenings', p: 'About 3 hours · 3 evenings' },
        subCue: 'evenings0',
        // no labPanel in this scene, so the footNote draws (one phone line at y 592, under the rows)
        footNote: { d: 'Keep brightwater-2-3-secure.pkt: chapter 2.4\'s Lab 35 opens it', p: ['Keep it: chapter 2.4\'s Lab 35 opens it'], cue: 'keep', glowCue: 'opens4' },
        // the plan's rowPulse, plus the rows its tables pulse with no entry: b0 «types» (types0), b1 «sixty#2» (sixty1k2,
        // "Also on the words"), b2 «nine» (nine2) and «AuthServer» (authserver2, "Also on the words"), b4 «closets»
        // (closets4) and «cooling» (cooling4)
        rowPulse: { encryption0: 'p', purpose0: 'p', types0: 'p', saved1: 'l33', thirtyone1: 'l33', thirtytwo1: 'l33', pings1: 'l33', wlc1: 'l33', sixty1k2: 'l33', nine2: 'p', authserver2: 'l34', vet2: 'l34', guests2: 'l34', twelve3: 'p', eighty3: 'quiz', done3: 'quiz', closets4: 'next', cooling4: 'next', there4: 'next' },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is about three hours, so spread it over three evenings. Evening one: read pages eight and eleven, out of order on purpose, because Lab thirty-three uses them: encryption and access point types.',
          cues: { class0: 'class', homework0: 'homework', evenings0: 'evenings', p: 'eight', encryption0: 'encryption', purpose0: 'purpose', types0: 'types' },
        },
        // b1
        {
          say: 'Then Lab thirty-three, A Controller Takes Over, about sixty minutes, the same evening. It opens the core switch file you saved in chapter two point two\'s Lab thirty-one, not your Lab thirty-two file, and saves brightwater two three WLC. You\'ll add VLAN sixty, the controller and two lightweight access points, then follow a laptop\'s pings through the CAPWAP tunnel.',
          cues: { l33: 'thirtythree', d33: 'sixty', o33: 'opens', saved1: 'saved', thirtyone1: 'thirtyone', thirtytwo1: 'thirtytwo', wlc1: 'wlc', pings1: 'pings', sixty1k2: 'sixty#2' },
        },
        // b2
        {
          say: 'Evening two: pages nine and ten, on logins and guest networks. Then Lab thirty-four, Logins for Staff, a Lobby for Guests, about sixty minutes, in Lab thirty-three\'s file. You\'ll add AuthServer, switch staff to eight oh two dot one X, remove vet one, and fence off the guests.',
          cues: { nine2: 'nine', l34: 'thirtyfour', d34: 'sixty', o34: 'file', vet2: 'vet', guests2: 'guests#2', authserver2: 'authserver' },
        },
        // b3
        {
          say: 'Evening three: page twelve, the design page and look-alikes, then the chapter quiz. Score eighty percent, and chapter two point three is done.',
          cues: { twelve3: 'twelve', quiz: 'quiz', eighty3: 'eighty', done3: 'done' },
        },
        // b4
        {
          say: 'Keep the file Lab thirty-four saves, brightwater two three secure: chapter two point four\'s first lab opens it. Next class is chapter two point four: physical installations, from wiring closets and racks to power and cooling. I\'ll see you there.',
          cues: { keep: 'keep', secure4: 'secure', opens4: 'opens', next: 'next', physical4: 'physical', closets4: 'closets', cooling4: 'cooling', there4: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_2_3B
