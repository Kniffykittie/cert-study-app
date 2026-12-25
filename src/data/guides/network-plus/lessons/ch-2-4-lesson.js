// Narrated video lesson for chapter 2.4 (Physical installations), PART 1 of 2: "The closets: cables, racks, and air"
// (chapter pages 1–6: physical-basics, mdf-idf, racks, airflow, cabling, lockable). An ORIGINAL script written for
// listening, in the teacher voice, on the version 2 template documented at the top of ch-1-1-lesson.js. Part 2 ("Power,
// climate, and fire", pages 7–11) is ch-2-4b-lesson.js.
//
// SOURCE OF TRUTH: the video plan, docs/video-plans/network-plus-2-4.md, which also holds the sections both parts share.
// This file is GENERATED from it by scripts/lesson-build/plan/gen.mjs: every say is the plan's SAY line word for word,
// and every cue comes from the beat's said → shown table («word» → the normalized word + the beat number, «word#2» = its
// second occurrence, + 'k2', «word→key» = an explicit key; keys are unique within a scene). Change the plan first. The
// scene-level data (title, map, class plan, homework, ready check) sits on each scene's visual and on the lesson.
// Animations: src/components/guide/lessonAnims/np-2-4.js (the drawings both parts share), np-2-4a.js (open, path, rooms,
// limit, idf, backbone, post), np-2-4b.js (rack, types, sizing, aisles, ports) and np-2-4c.js (panel, fpanel, locks,
// final); title, map, plan, next and homework are teach.js scenes. Every transition dissolves (no match cuts).
//
// Story: headquarters' second floor opens next month, and its farthest jack is about 120 m of cable from the only network
// room. The dock chip "120 m: how?" is answered in idf b1 (a closet mid-floor). The opening's four questions become lines
// of the six-line order sheet (path b6), ticked scene by scene and read back in final b0. Three spoken guesses, each
// answered aloud in the next beat (pauses stay off by default): limit b4 (G1), sizing b4 (G2), ports b4 (G3).
// 21 scenes, 117 beats, 5,403 words.

// The chapter map both parts share; Part 2 imports it. Item order = teaching order = page order. The minutes are estimates
// until recording: replace them with the recorded lengths (the map scenes show them).
export const CHAPTER_2_4_MAP = {
  chapter: 'Chapter 2.4 · Physical installations',
  parts: [
    {
      title: 'The closets: cables, racks, and air',
      short: 'The closets',
      minutes: 30,
      items: ['From desk to core', 'MDF and IDF', 'Racks', 'Airflow', 'Patch and fiber panels', 'Locks'],
    },
    {
      title: 'Power, climate, and fire',
      short: 'Power, climate, and fire',
      minutes: 33,
      items: ['UPS', 'Power: PDUs, amps, volts', 'Temperature and humidity', 'Fire', 'Planning a closet'],
    },
  ],
}

// what each lab is for, as the class plan says it (≤ 30 characters; both class-plan intros use it)
export const LAB_DESC_2_4 = {
  'ch2-4-two-closets': 'MDF, second switch, panel map',
  'ch2-4-power-and-air': 'Rack, amps, UPS, airflow',
  'ch2-4-healthy-closets': 'Logs, fire plan, locks',
}

const LESSON_2_4 = {
  id: 'np-2-4',
  version: 2,
  title: 'Physical Installations, Part 1: The Closets: Cables, Racks, and Air',
  partTitle: 'The closets: cables, racks, and air',
  blurb: 'How a new floor gets connected, from the desk to the core: structured cabling, and why the cable in the wall never moves; the MDF, the demarc, and the 90-meter limit that makes a floor need its own IDF; why the backbone between them is usually fiber; racks, rack units, and sizing a cabinet in five steps; hot and cold aisles, and port-side intake versus port-side exhaust; patch panels and fiber distribution panels; and the locks that keep people out without keeping the heat in.',
  // estimate until recording (5,403 words at about 152 a minute)
  minutes: 30,
  readyCheck: [
    {
      q: 'A new wing\'s farthest jack needs 97 m of cable in the walls. What is the right plan?',
      options: {
        A: 'Use Cat 6a and 3 m patch cords',
        B: 'Nothing: it is under 100 m',
        C: 'Put a closet closer, so no run in the walls passes 90 m',
        D: 'Add a patch panel halfway',
      },
      answer: 'C',
      explain: {
        A: 'Better cable doesn\'t move the limit: Cat 6a gets the same 90 m in the walls. And 97 m plus two 3 m cords is past 100 m as well.',
        B: 'The 100 m covers the whole link, patch cords included. The cable in the walls gets only 90 m of it, and 97 m is over that.',
        C: 'Right. The cable in the walls may be at most 90 m long. A closer closet makes every run short again, and a backbone links that closet to the MDF.',
        D: 'A patch panel is only a place to connect cables. It doesn\'t boost the signal, so the distance stays the same.',
      },
      rewatch: 'limit',
    },
    {
      q: 'A closet has a 12U wall cabinet. How much equipment height does it hold?',
      options: {
        A: '21 inches',
        B: '12 inches',
        C: '19 inches',
        D: '73.5 inches',
      },
      answer: 'A',
      explain: {
        A: 'Right. One U is 1.75 inches, and 12 × 1.75 = 21.',
        B: 'That reads U as inches. One U is 1.75 inches, so 12U is taller than 12 inches.',
        C: 'Nineteen inches is the width of rack equipment. It\'s the same for every rack, whatever its height.',
        D: 'That\'s a full-height rack: 42 × 1.75 = 73.5 inches.',
      },
      rewatch: 'rack',
    },
    {
      q: 'A switch sits at the FRONT of a server rack with its ports facing the cold aisle. Which model?',
      options: {
        A: 'Port-side exhaust',
        B: 'Either, if the room is cool',
        C: 'One with no fans',
        D: 'Port-side intake',
      },
      answer: 'D',
      explain: {
        A: 'Port-side exhaust blows its hot air out at the ports. Here that would heat the cold aisle, and the switch would breathe in air from the hot one.',
        B: 'A cool room doesn\'t fix the direction. The wrong model still takes its air from the hot aisle.',
        C: 'Leaving out the fans doesn\'t solve it. What matters is which way the air moves, and it has to come in from the cold aisle.',
        D: 'Right. The ports are on the cold side, so the air has to come in at the ports and leave at the other end, into the hot aisle.',
      },
      rewatch: 'ports',
    },
    {
      q: 'Users on floor 3 can reach others in their own VLAN, but not the servers or the internet. Their closet\'s switch has power. What do you check first?',
      options: {
        A: 'The patch panel\'s labels',
        B: 'The backbone link to the MDF',
        C: 'The provider\'s demarc on floor 3',
        D: 'The rack\'s blanking panels',
      },
      answer: 'B',
      explain: {
        A: 'A wrong label can send you to the wrong jack. It doesn\'t cut a whole floor off from the servers.',
        B: 'Right. The closet\'s switch still passes traffic inside one VLAN by itself. Everything else has to go down the backbone to the MDF, so a dead backbone looks exactly like this.',
        C: 'The demarc is in the main network room, not on each floor. And losing the provider\'s line would stop the internet, but not the building\'s own servers.',
        D: 'Missing blanking panels let hot air circle back, so equipment runs warm. They don\'t decide where traffic can go.',
      },
      rewatch: 'post',
    },
    {
      q: 'Which pairing is right?',
      options: {
        A: 'Patch panel: fusion splices',
        B: 'Fiber panel: 110 contacts',
        C: 'Fiber panel: splice trays and LC adapters',
        D: 'Patch panel: MPO cassettes',
      },
      answer: 'C',
      explain: {
        A: 'Fusion splices join glass fibers, so they belong in a fiber distribution panel. A patch panel holds punched-down copper.',
        B: '110 contacts grip copper wires. They\'re on the back of a patch panel.',
        C: 'Right. A fiber distribution panel protects the splices in trays, and its front has adapters, such as LC, for the patch cords.',
        D: 'An MPO cassette splits a multi-fiber connector into ordinary fiber ports, so it goes in a fiber panel.',
      },
      rewatch: 'fpanel',
    },
  ],
  scenes: [
    {
      id: 'open',
      title: 'One long cable',
      noIntro: true,
      page: 'mdf-idf',
      visual: { kind: 'anim', name: 'hq-open' },
      beats: [
        // b0
        {
          say: 'Brightwater\'s headquarters is growing. The second floor opens next month: eight consulting rooms, and every one of them needs network jacks. Today, all the network equipment sits in one room, down here on the ground floor.',
          cues: { headquarters0: 'headquarters', second0: 'second', eight0: 'eight', needs0: 'needs', equipment0: 'equipment', down0: 'down' },
          sfx: [['pop', 'eight0']],
        },
        // b1
        {
          say: 'The installer measures the way to the farthest room. Up through the floor, along the ceiling, and down inside the wall. It comes to about one hundred twenty meters of cable, for that one jack.',
          cues: { installer1: 'installer', farthest1: 'farthest', up1: 'up', along1: 'along', inside1: 'inside', hundred1: 'hundred' },
        },
        // b2
        {
          say: 'Here\'s the first idea most people have: fine, order one long cable. The link light might even come on. So why does Dana, your mentor at the clinic, cross that line out before the order goes in?',
          cues: { idea2: 'idea', long2: 'long', light2: 'light', why2: 'why', cross2: 'cross', order2k2: 'order#2' },
        },
        // b3
        {
          say: 'And that\'s only the first question. Where should the second floor\'s switch live? What is it bolted into? How does it stay cool? And who\'s allowed to touch it? By the end of today\'s class, you\'ll have an answer to each one, and you\'ll fill in a better order sheet than that.',
          cues: { first3: 'first', live3: 'live', bolted3: 'bolted', cool3: 'cool', touch3: 'touch', answer3: 'answer', better3: 'better' },
        },
      ],
    },
    {
      id: 'title',
      title: 'The Closets: Cables, Racks, and Air',
      short: 'Cables, racks, and air',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'title-icons',
        kicker: 'Network+ · Chapter 2.4 · Part 1',
        title: 'The Closets: Cables, Racks, and Air',
        sub: 'MDF and IDF, racks, airflow, patch panels, fiber panels, and locks.',
        icons: ['rack', 'twist', 'fiber', 'fan', 'lock'],
        pill: { text: 'Part 1 of 2', cue: 'p1' },
      },
      beats: [
        // b0
        {
          say: 'This is chapter two point four: physical installations. Part one is the closets: the cables, the racks, and the air.',
          cues: { almost: 'physical', p1: 'one' },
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
        ...CHAPTER_2_4_MAP,
        current: 0,
        previewCue: 'preview',
        minutesCue: 'mins',
        itemCues: ['i1', 'i2', 'i3', 'i4', 'i5', 'i6'],
        peekCues: { peek2: 1 },
        // Part 2's topics brighten as they're named (phone: its card opens on «Next»)
        peekItemCues: { 1: ['pk1', 'pk2', 'pk3', 'pk4', 'pk5'] },
        // the ring settles (phone: Part 1's card opens again) on b1 «six»
        peekEndCue: 'six1',
        brightenCues: { teach: 0, cable2: 0 },
        tags: [{ text: '← 120 m: answer', cue: 'answer2', at: [456, 264], anchor: 'end', pAt: [500, 282], pAnchor: 'end' }],
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map. This chapter is two classes. Today is the closet itself, and everything that\'s bolted into it. Next class keeps it running: battery backup, power, temperature and humidity, fire, and planning a whole closet.',
          cues: { here: 'map', mins: 'classes', preview: 'closet', teach: 'bolted', peek2: 'next', pk1: 'battery', pk2: 'power', pk3: 'temperature', pk4: 'fire', pk5: 'planning' },
        },
        // b1
        {
          say: 'Today has six stops. One cable, followed from the desk to the core. The MDF and the IDF, the two kinds of network room. Racks, and how to size one. Airflow, which is the one people get backwards. Then patch panels and fiber panels. And last, the locks.',
          cues: { six1: 'six', i1: 'cable', i2: 'mdf', i3: 'racks', i4: 'airflow', i5: 'patch', i6: 'last' },
        },
        // b2
        {
          say: 'And that one-hundred-twenty-meter cable from the opening? You\'ll get its answer early, right after we meet the main network room.',
          cues: { cable2: 'cable', answer2: 'answer' },
        },
      ],
    },
    {
      id: 'plan',
      title: 'Class plan',
      visual: {
        kind: 'anim',
        name: 'class-plan',
        mode: 'intro',
        rowCues: ['today', 'p', 'l35', 'v2', 'p2', 'l36', 'l37', 'quiz'],
        previewRows: true,
        labDesc: LAB_DESC_2_4,
        lineCues: { l35: { desc: 'd35', opens: 'o35' } },
        rowPulse: { back0: 'l35', add1: 'l35', map1: 'l35', file1: 'l35', guest1: 'l35', size2: 'l36', chain2: 'l37', fire2: 'l37' },
        // 2.3 Part 1's as built (desktop 392 ≤ 396, phone 516 ≤ 522)
        heights: { d: [44, 44, 72, 44, 44, 50, 50, 44], p: [58, 58, 76, 58, 58, 76, 76, 56] },
      },
      beats: [
        // b0
        {
          say: 'Here\'s how it works. This video is today\'s class. Your homework is pages one to six, and then Lab thirty-five, Two Closets and a Backbone.',
          cues: { today: 'video', p: 'six', l35: 'thirtyfive', back0: 'closets' },
        },
        // b1
        {
          say: 'You\'ll find the main network room in Packet Tracer, add a switch for the second floor, and write the map of its patch panel. It opens the file you saved at the end of Lab thirty-four, the one with the staff logins and the guest network.',
          cues: { d35: 'main', add1: 'add', map1: 'map', file1: 'file', o35: 'thirtyfour', guest1: 'guest' },
        },
        // b2
        {
          say: 'Then next class, part two, with its pages and two more labs that carry on from this one. Lab thirty-six is the rack, the power, and the cooling. Lab thirty-seven is monitoring, a fire plan, and locks. And then, the chapter quiz.',
          cues: { v2: 'two', p2: 'pages', l36: 'thirtysix', size2: 'rack', l37: 'thirtyseven', chain2: 'carry', fire2: 'fire', quiz: 'quiz' },
        },
      ],
    },
    {
      id: 'path',
      title: 'From desk to core',
      page: 'physical-basics',
      visual: { kind: 'anim', name: 'desk-path' },
      beats: [
        // b0
        {
          say: 'Let\'s follow one connection, the way a cable installer would. You met most of this path in chapter one point five, and today each part gets its proper name. It starts at the desk: the PC plugs into the wall with a patch cord, a short, flexible cable that\'s easy to swap.',
          cues: { follow0: 'follow', installer0: 'installer', path0: 'path', five0: 'five', name0: 'name', desk0: 'desk', wall0: 'wall', patch0: 'patch' },
        },
        // b1
        {
          say: 'Behind the jack, the cable changes. This one is solid copper: stiffer wire, made to stay still. It runs through the ceiling to a closet on the same floor, installed once, then left alone. That\'s horizontal cabling. Some of it runs up a wall, so the word isn\'t about the angle. It means the cable stays on one floor.',
          cues: { jack1: 'jack', solid1: 'solid', still1: 'still', ceiling1: 'ceiling', closet1: 'closet', once1: 'once', horizontal1: 'horizontal', wall1: 'wall', angle1: 'angle', means1: 'means' },
        },
        // b2
        {
          say: 'In the closet, that cable ends on the back of a patch panel, a row of numbered jacks in a rack. From the front of the panel, a second patch cord goes to a port on the access switch. That\'s the switch the desks connect to.',
          cues: { closet2: 'closet', back2: 'back', numbered2: 'numbered', front2: 'front', second2: 'second', access2: 'access', thats2: 'thats' },
        },
        // b3
        {
          say: 'The access switch then needs a way to the building\'s main network room. That link is called backbone cabling, and it\'s usually fiber. Each end finishes on a fiber distribution panel, the glass version of that patch panel. And in the main room, it meets the core switch, the one that all the other switches connect to. The routers, the firewall, and the internet provider\'s line are in there too.',
          cues: { needs3: 'needs', main3: 'main', backbone3: 'backbone', fiber3: 'fiber', end3: 'end', glass3: 'glass', meets3: 'meets', core3: 'core', routers3: 'routers', firewall3: 'firewall', internet3: 'internet' },
        },
        // b4
        {
          say: 'Now step back and ask which parts can move. The cable in the wall stays put. The backbone stays put. When a desk moves, you move a patch cord. So the permanent parts never change, and every change is a cord. That system is called structured cabling, and it\'s the idea underneath today\'s class.',
          cues: { move4: 'move', wall4: 'wall', backbone4: 'backbone', cord4: 'cord', permanent4: 'permanent', change4k2: 'change#2', structured4: 'structured', underneath4: 'underneath' },
        },
        // b5
        {
          say: 'Here\'s what that buys you. A consulting room gets a second device, say a label printer. Without this system, somebody pulls a new cable through the ceiling. With it, the room already has a spare jack, and its cable is already waiting on the panel. So you add one cord in the closet, and the printer is connected.',
          cues: { room5: 'room', second5: 'second', printer5: 'printer', pulls5: 'pulls', ceiling5: 'ceiling', spare5: 'spare', waiting5: 'waiting', add5: 'add', connected5: 'connected' },
          sfx: [['pop', 'connected5']],
        },
        // b6
        {
          say: 'So here\'s a real order sheet for the second floor. It starts with the four questions from the opening: where the closet goes, the rack that holds everything, the airflow, and the lock. And it adds two you now know to ask about: the backbone, and the panels. Six lines, and I\'ll tick each one off as we finish it.',
          cues: { sheet6: 'sheet', four6: 'four', closet6: 'closet', rack6: 'rack', airflow6: 'airflow', lock6: 'lock', adds6: 'adds', backbone6: 'backbone', panels6: 'panels', six6: 'six', finish6: 'finish' },
        },
      ],
    },
    {
      id: 'rooms',
      title: 'The main room: the MDF',
      short: 'The MDF',
      page: 'mdf-idf',
      visual: { kind: 'anim', name: 'main-room' },
      beats: [
        // b0
        {
          say: 'Line one: where does the equipment go? A building can use two kinds of network room. The main one is the MDF, the main distribution frame. It\'s an odd name for a room. It comes from the telephone companies, whose cables ended on one big metal frame.',
          cues: { one0: 'one', kinds0: 'kinds', mdf0: 'mdf', distribution0: 'distribution', odd0: 'odd', telephone0: 'telephone', frame0k2: 'frame#2' },
        },
        // b1
        {
          say: 'At headquarters, the MDF is that ground-floor network room. The internet provider\'s line comes in here, and it stops at a point called the demarc, short for demarcation point. Up to the demarc, the provider fixes it. Past the demarc, it\'s yours.',
          cues: { groundfloor1: 'groundfloor', line1: 'line', demarc1: 'demarc', demarcation1: 'demarcation', up1: 'up', past1: 'past' },
        },
        // b2
        {
          say: 'That one point saves you hours. When the internet is down, your first question is which side of the demarc the fault is on. Fault on the provider\'s side? You call them. On your side? You open the toolbox.',
          cues: { hours2: 'hours', down2: 'down', side2: 'side', providers2: 'providers', call2: 'call', toolbox2: 'toolbox' },
        },
        // b3
        {
          say: 'The MDF also holds the core of the network: CoreSW, the wireless controller, the firewall, and often the servers, like AuthServer. And every backbone cable in the building ends in this room. So, the provider\'s line, the core, the backbone ends. That\'s how you recognize an MDF in a question.',
          cues: { core3: 'core', coresw3: 'coresw', controller3: 'controller', firewall3: 'firewall', servers3: 'servers', backbone3: 'backbone', line3: 'line', core3k2: 'core#2', ends3k2: 'ends#2', recognize3: 'recognize' },
        },
      ],
    },
    {
      id: 'limit',
      title: 'Ninety plus ten',
      page: 'mdf-idf',
      visual: { kind: 'anim', name: 'copper-limit' },
      beats: [
        // b0
        {
          say: 'So can that one room serve the whole building? The answer starts with a number from chapter one point five. A twisted-pair link, the copper we\'ve been following, can be one hundred meters at most.',
          cues: { room0: 'room', number0: 'number', twistedpair0: 'twistedpair', hundred0: 'hundred' },
        },
        // b1
        {
          say: 'Those hundred meters come in two parts. Ninety is the solid cable in the walls. The last ten is for the patch cords, both of them added together, at the closet and at the desk.',
          cues: { parts1: 'parts', ninety1: 'ninety', ten1: 'ten', both1: 'both', closet1: 'closet' },
        },
        // b2
        {
          say: 'Learn both numbers, because questions play them against each other. One hundred meters is the whole link, from the switch to the PC. Ninety is only the horizontal part, the cable in the walls. So when a question says in the walls, or horizontal, the answer is ninety.',
          cues: { both2: 'both', hundred2: 'hundred', whole2: 'whole', ninety2: 'ninety', horizontal2: 'horizontal', says2: 'says', answer2: 'answer' },
        },
        // b3
        {
          say: 'And measure the cable, not the map. A room can look close on the floor plan, but the cable goes up to the ceiling, around the corner, and down the wall again. What counts is the cable route.',
          cues: { map3: 'map', close3: 'close', ceiling3: 'ceiling', corner3: 'corner', counts3: 'counts' },
        },
        // b4 (spoken guess G1, answered in b5)
        {
          say: 'Now, our farthest room: one hundred twenty meters of route from the MDF. You have three offers. Better cable, Cat 6a, for the whole run. Longer patch cords, to stretch it. Or a second closet, up on that floor. Which one fixes it? Take a second and pick.',
          cues: { farthest4: 'farthest', twenty4: 'twenty', better4: 'better', longer4: 'longer', second4: 'second', which4: 'which' },
          predict: { id: 'far-room', q: 'The farthest room is 120 m of cable route from the MDF. What fixes it?', options: ['Cat 6a cable for the whole run', 'Longer patch cords at both ends', 'A second closet, on that floor'], answer: 2, reveal: 'Every twisted-pair run stops at 100 m (90 m in the walls). A closet on the floor makes the runs shorter.' },
        },
        // b5
        {
          say: 'The closet. Cat 6a can carry faster links, but its limit is the same: ninety in the walls, and one hundred in all. Longer cords only eat into that hundred. Fiber to every desk would reach, but most PCs and phones use copper jacks. So the distance has to shrink: a switch, closer to the desks. If you checked the limit before the products, that\'s the right order.',
          cues: { closet5: 'closet', still5: 'same', longer5: 'longer', same5: 'eat', fiber5: 'fiber', reach5: 'reach', copper5: 'copper', shrink5: 'shrink', closer5: 'closer', limit5: 'limit#2', order5: 'order' },
          sfx: [['pop', 'closet5']],
        },
        // b6
        {
          say: 'And that link light from the opening? Copper\'s signal fades with every meter, and past one hundred, nobody promises it will arrive strong enough. The light may still come on, while frames get lost, or the speed drops. A light means there\'s a signal. It doesn\'t mean the cable is good.',
          cues: { light6: 'light', fades6: 'fades', hundred6: 'hundred', strong6: 'strong', come6: 'come', lost6: 'lost', drops6: 'drops', signal6k2: 'signal#2', cable6: 'cable' },
        },
      ],
    },
    {
      id: 'idf',
      title: 'The floor closet: the IDF',
      short: 'The IDF',
      page: 'mdf-idf',
      visual: { kind: 'anim', name: 'floor-closet' },
      beats: [
        // b0
        {
          say: 'That closet has a name: the IDF, the intermediate distribution frame. Intermediate means in between, and it sits between the MDF and the desks. It\'s a smaller wiring closet that serves one floor, or one area. Inside, you\'ll find the access switches, the patch panels for that area\'s horizontal cables, and a backbone link back to the MDF.',
          cues: { idf0: 'idf', intermediate0: 'intermediate', between0k2: 'between#2', smaller0: 'smaller', floor0: 'floor', access0: 'access', patch0: 'patch', backbone0: 'backbone' },
        },
        // b1
        {
          say: 'So the second floor gets its own IDF, right in the middle of the floor, because that keeps the longest run short. We\'ll call it IDF-2. From there, every jack on the floor is less than sixty meters of cable away. Sixty is well inside ninety. And that answers the question we opened the class with.',
          cues: { second1: 'second', middle1: 'middle', longest1: 'longest', idf21: 'idf2', every1: 'every', sixty1: 'sixty', ninety1: 'ninety', answers1: 'answers' },
          sfx: [['chime', 'answers1']],
        },
        // b2
        {
          say: 'Here\'s the trap. Don\'t judge by which room is bigger, or colder, or has a lock on the door. Ask what the room holds. The provider\'s line and the core: that\'s the MDF. Access switches and patch panels for one floor: that\'s an IDF.',
          cues: { trap2: 'trap', bigger2: 'bigger', colder2: 'colder', lock2: 'lock', holds2: 'holds', core2: 'core', access2: 'access', one2: 'one' },
        },
        // b3
        {
          say: 'So how many IDFs does a building need? As many as the distances ask for, and usually just one MDF. In a taller building, each floor often gets one, stacked above each other, so the backbone climbs straight up a single shaft. A very long floor might need two. And that\'s line one: where it goes.',
          cues: { many3: 'many', distances3: 'distances', one3: 'one', taller3: 'taller', each3: 'each', climbs3: 'climbs', long3: 'long', two3: 'two', line3: 'line' },
        },
      ],
    },
    {
      id: 'backbone',
      title: 'Why the backbone is fiber',
      short: 'Why fiber',
      page: 'mdf-idf',
      visual: { kind: 'anim', name: 'backbone-fiber' },
      beats: [
        // b0
        {
          say: 'Line two: the backbone, the link from IDF-2 down to the MDF. It\'s usually fiber, and there are three reasons. Reason one is distance. Runs between closets are often longer than copper\'s one hundred meters, and light in glass goes much farther.',
          cues: { two0: 'two', link0: 'link', fiber0: 'fiber', three0: 'three', distance0: 'distance', longer0: 'longer', light0: 'light' },
        },
        // b1
        {
          say: 'Reason two counts even when the run is short: speed. One desk cable carries one desk. The backbone carries the whole floor\'s traffic at the same time, so it needs a much faster link. Fiber gives you that, with room to grow: later, you usually change the plug-in modules at the ends, and the glass stays.',
          cues: { two1: 'two', speed1: 'speed', desk1: 'desk', whole1: 'whole', faster1: 'faster', fiber1: 'fiber', grow1: 'grow', modules1: 'modules', glass1: 'glass' },
        },
        // b2
        {
          say: 'Reason three is electricity. An elevator motor or a power cable beside copper adds electrical noise to the signal. Fiber carries light, so that noise doesn\'t touch it.',
          cues: { electricity2: 'electricity', motor2: 'motor', noise2: 'noise', light2: 'light' },
        },
        // b3
        {
          say: 'There\'s a second half to that. The electrical systems on two floors, or in two buildings, can sit at slightly different voltages. That\'s called a ground difference. Join them with copper, above all a cable with a metal shield inside, and a small unwanted current can flow along it. Glass doesn\'t conduct, so nothing flows. If only one line sticks, keep that one.',
          cues: { half3: 'half', floors3: 'floors', different3: 'different', voltage3: 'voltages', ground3: 'ground', join3: 'join', shielded3: 'shield', current3: 'current', glass3: 'glass', keep3: 'keep' },
        },
        // b4
        {
          say: 'So here\'s the order. Two pairs of single-mode fiber, up the riser, the vertical shaft between floors. Why pairs? Because one strand sends and the other one receives, so a single link needs two strands. And the second pair is a spare, already in place in case the first one is damaged.',
          cues: { two4: 'two', riser4: 'riser', sends4: 'sends', receives4: 'receives', two4k2: 'two#2', spare4: 'spare', case4: 'case' },
        },
        // b5
        {
          say: 'Multimode fiber would reach as well. Dana picks single-mode, the long-distance kind, so that faster links can use the same glass years from now. And because this cable climbs between floors, its jacket must be riser rated, so it won\'t help a fire climb with it. Plenum rated is fine too: that\'s the stricter kind, made for the air spaces above ceilings. That\'s line two.',
          cues: { multimode5: 'multimode', singlemode5: 'singlemode', faster5: 'faster', glass5: 'glass', climbs5: 'climbs', riser5: 'riser', fire5: 'fire', plenum5: 'plenum', ceilings5: 'ceilings', line5: 'line' },
        },
      ],
    },
    {
      id: 'post',
      title: 'The post office',
      page: 'mdf-idf',
      visual: { kind: 'anim', name: 'post-office' },
      beats: [
        // b0
        {
          say: 'If those two names still run together, think of the post office. The main sorting office is the MDF: all the mail from outside arrives there, at one loading dock, and that dock is the demarc. Each neighborhood has its own small branch, and that branch is an IDF.',
          cues: { post0: 'post', sorting0: 'sorting', mdf0: 'mdf', outside0: 'outside', dock0: 'dock', demarc0: 'demarc', branch0: 'branch', idf0: 'idf' },
        },
        // b1
        {
          say: 'The walk from the branch to each house is horizontal cabling: short, and it stays in one neighborhood. The truck route between the branch and the main office is the backbone. It\'s one road, carrying everybody\'s mail.',
          cues: { walk1: 'walk', horizontal1: 'horizontal', truck1: 'truck', backbone1: 'backbone', one1k2: 'one#2' },
        },
        // b2
        {
          say: 'But here\'s where the comparison stops. A real branch can sort its local mail alone. Our access switch can only do that between ports in the same VLAN, the same separate group on the switch. Two PCs in the staff VLAN can talk without the MDF. A staff PC that wants the exam VLAN, or the internet, goes down the backbone to CoreSW, which does the routing.',
          cues: { breaks2: 'stops', alone2: 'alone', access2: 'access', same2: 'same', group2: 'group', staff2: 'staff', talk2: 'talk', exam2: 'exam', down2: 'down', coresw2: 'coresw' },
        },
        // b3
        {
          say: 'What happens if that backbone breaks? The switch upstairs still has power, and its lights still blink. But the floor has lost the servers, the internet, and every other VLAN. The spare pair covers a damaged strand, once you move the patch cords. It doesn\'t cover a cut through the whole cable, so protect that route, inside a strong conduit.',
          cues: { breaks3: 'breaks', blink3: 'blink', servers3: 'servers', internet3: 'internet', every3: 'every', spare3: 'spare', cords3: 'cords', cut3: 'cut', protect3: 'protect' },
        },
        // b4
        {
          say: 'You\'ll build this in Lab thirty-five. Floor2PC, up on the second floor, asks for an address with DHCP. The request travels inside VLAN ten, down the backbone to the MDF, and CoreSW sends an address back up.',
          cues: { lab4: 'lab', floor2pc4: 'floor2pc', dhcp4: 'dhcp', ten4: 'ten', down4: 'down', sends4: 'sends' },
        },
        // b5 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: the MDF is the main room, with the demarc and the core. An IDF is a floor closet with access switches. Copper in the walls stops at ninety meters, and the backbone between closets is usually fiber.', cues: { main5: 'main', demarc5: 'demarc', idf5: 'idf', access5: 'access', ninety5: 'ninety', backbone5: 'backbone' } },
      ],
    },
    {
      id: 'rack',
      title: 'What a rack is',
      page: 'racks',
      visual: { kind: 'anim', name: 'rack-basics' },
      beats: [
        // b0
        {
          say: 'Line three: the rack. A rack is a metal frame with two or four upright rails, and the rails are drilled, so equipment bolts straight in. Every piece of rack gear has the same front width. Nineteen inches, and that includes its ears, the brackets that bolt to the rails.',
          cues: { three0: 'three', frame0: 'frame', rails0: 'rails', drilled0: 'drilled', bolts0: 'bolts', every0: 'every', nineteen0: 'nineteen', ears0: 'ears', brackets0: 'brackets' },
        },
        // b1
        {
          say: 'So a switch from any vendor fits any standard rack. Height has its own unit, the rack unit, written with a capital U. One U is one point seven five inches, about forty-four millimeters. Picture a golf ball on a shelf: that\'s very nearly one U.',
          cues: { vendor1: 'vendor', height1: 'height', capital1: 'capital', one1: 'one', fortyfour1: 'fortyfour', golf1: 'golf' },
        },
        // b2
        {
          say: 'A switch is usually one U. A server, one or two. And a UPS, the battery backup you\'ll meet next class, is often two or three. So from here on, we\'ll measure all our equipment in U.',
          cues: { switch2: 'switch', server2: 'server', ups2: 'ups', battery2: 'battery', three2: 'three', measure2: 'measure' },
        },
        // b3
        {
          say: 'Here\'s where people slip. Forty-two U is the common full-height rack, but it isn\'t forty-two inches. Forty-two inches only comes up to your waist. You have to multiply: forty-two times one point seven five is seventy-three and a half inches of mounting space. That\'s about as tall as a tall person.',
          cues: { slip3: 'slip', common3: 'common', inches3: 'inches', waist3: 'waist', multiply3: 'multiply', times3: 'times', seventythree3: 'seventythree', space3: 'space', tall3: 'tall' },
        },
        // b4
        {
          say: 'Keep the two apart like this. Nineteen is how wide the gear is, and on a standard rack that never changes. U is how tall the rack is, and that\'s the part you choose.',
          cues: { nineteen4: 'nineteen', standard4: 'standard', never4: 'never', u4: 'u', thats4: 'thats' },
        },
      ],
    },
    {
      id: 'types',
      title: 'Four kinds of rack',
      page: 'racks',
      visual: { kind: 'anim', name: 'rack-types' },
      beats: [
        // b0
        {
          say: 'Racks come in four kinds. The two-post rack is just two rails, and the equipment hangs from its ears. That\'s fine for light, shallow gear, like patch panels and small switches. Put a deep, heavy server on it, and all that weight pulls on two little brackets.',
          cues: { four0: 'four', twopost0: 'twopost', hangs0: 'hangs', light0: 'light', heavy0: 'heavy', weight0: 'weight', pulls0: 'pulls' },
        },
        // b1
        {
          say: 'The four-post rack holds the equipment at the front and the back, so servers and heavy gear belong here. But it\'s an open frame. It has no doors, and nothing to lock.',
          cues: { fourpost1: 'fourpost', back1: 'back', servers1: 'servers', open1: 'open', doors1: 'doors' },
        },
        // b2
        {
          say: 'Give it doors, side panels, and usually a lock, and you have an enclosed cabinet. That\'s for shared spaces, for security, and for controlling the airflow. Just leave room for the doors to swing, at the front and at the back.',
          cues: { doors2: 'doors', lock2: 'lock', enclosed2: 'enclosed', security2: 'security', airflow2: 'airflow', swing2: 'swing', front2: 'front' },
        },
        // b3
        {
          say: 'And when floor space is tight, there\'s the wall-mount: a short rack or cabinet that\'s fixed to a wall, often on a hinge so you can reach the back. Its limits are weight and depth. For a small IDF, this is usually where you start, and it\'s what we\'ll pick for IDF-2.',
          cues: { tight3: 'tight', wallmount3: 'wallmount', fixed3: 'fixed', hinge3: 'hinge', limits3: 'limits', small3: 'small', pick3: 'pick' },
        },
        // b4
        {
          say: 'Depth catches people out. A switch is shallow, but a server or a UPS can be seventy or eighty centimeters deep, about thirty inches. A cabinet made only for network gear may be about sixty centimeters. So before you order, find the deepest thing on your list, and leave space behind it for plugs and cables.',
          cues: { depth4: 'depth', shallow4: 'shallow', seventy4: 'seventy', inches4: 'inches', cabinet4: 'cabinet', sixty4: 'sixty', deepest4: 'deepest', behind4: 'behind' },
        },
      ],
    },
    {
      id: 'sizing',
      title: 'Sizing IDF-2\'s rack',
      page: 'racks',
      visual: { kind: 'anim', name: 'rack-sizing' },
      beats: [
        // b0
        {
          say: 'Let\'s size the rack for IDF-2. Step one, list everything, and count the boring parts too. A twenty-four-port patch panel is one U. A cable manager, the bar that keeps the cords tidy, one more. The access switch, one. A second cable manager, one. The fiber panel, one. And at the bottom, the UPS takes two.',
          cues: { list0: 'list', patch0: 'patch', manager0: 'manager', switch0: 'switch', second0: 'second', fiber0: 'fiber', bottom0: 'bottom' },
        },
        // b1
        {
          say: 'Step two, add them up. One, two, three, four, five, and two more for the UPS. That\'s seven U today. And look at which ones they are. Four of those seven U are the two cable managers and the UPS, the things people forget to count.',
          cues: { add1: 'add', one1: 'one', two1: 'two#2', three1: 'three', four1: 'four', five1: 'five', ups1: 'ups', ups1k2: 'ups#2', seven1: 'seven', which1: 'which', four1k2: 'four#2', managers1: 'managers', forget1: 'forget' },
        },
        // b2
        {
          say: 'Step three, room to grow. Twenty-five to fifty percent is common, because closets fill up faster than anyone plans. Half of seven is three and a half, but you can\'t buy half a device. So count real ones: one more patch panel, one more cable manager, one more switch. That\'s three U, inside the range, so the plan is ten.',
          cues: { grow2: 'grow', fifty2: 'fifty', half2: 'half', buy2: 'buy', real2: 'real', panel2: 'panel', manager2: 'manager', switch2: 'switch', three2k3: 'three#3', range2: 'range', plan2: 'plan' },
        },
        // b3
        {
          say: 'Step four, check the weight and the depth. The heaviest things go at the bottom, so the rack stays stable, and here that\'s the UPS. On a wall, check the cabinet\'s weight limit too. Depth is the catch: wall cabinets are shallow. So the UPS must be a shallow model, or it stands on the floor beside the cabinet. For IDF-2, we\'ll order the shallow one.',
          cues: { check3: 'check', heaviest3: 'heaviest', stable3: 'stable', ups3: 'ups', weightlimit3: 'limit', shallow3: 'shallow', shallow3k2: 'shallow#2', floor3: 'floor', idf23: 'idf2' },
        },
        // b4 (spoken guess G2, answered in b5)
        {
          say: 'Now you buy it. The supplier has wall cabinets in nine U, twelve U, and twenty-four U. You have seven U today, and ten with room to grow. Which one do you order for IDF-2? Think about why the other two are wrong, too.',
          cues: { buy4: 'buy', supplier4: 'supplier', nine4: 'nine', twelve4: 'twelve', twentyfour4: 'twentyfour', seven4: 'seven', ten4: 'ten', which4: 'which', other4: 'other' },
          predict: { id: 'idf-rack', q: 'IDF-2 needs 7U today and 10U with growth. Which wall cabinet?', options: ['9U', '12U', '24U'], answer: 1, reveal: '9U holds today but not the growth, and 24U is twice what this closet needs. 12U is the next size up from 10U.' },
        },
        // b5
        {
          say: 'Twelve U. Nine holds today\'s seven, but not the ten you planned for. Twenty-four would hold it all, but it\'s far bigger than this closet needs. So step five: take the next standard size up, from the plan and not from today. If that\'s what you did, you\'ve got it. That leaves two U spare. And that\'s line three.',
          cues: { twelve5: 'twelve', nine5: 'nine', planned5: 'planned', twentyfour5: 'twentyfour', bigger5: 'bigger', five5: 'five', plan5: 'plan', today5: 'today', did5: 'did', spare5: 'spare', line5: 'line' },
          sfx: [['chime', 'twelve5']],
        },
        // b6
        {
          say: 'The MDF needs the same five steps, with more equipment in the rack: list, add, grow, check, and round up. We\'ll work out its total together at the start of next class, and you\'ll draw it in Lab thirty-six.',
          cues: { same6: 'same', equipment6: 'equipment', list6: 'list', add6: 'add', grow6: 'grow', check6: 'check', round6: 'round', total6: 'total', draw6: 'draw' },
        },
        // b7 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: rack gear is nineteen inches wide, and one U is one point seven five inches. A full-height rack is usually forty-two U. Add up every device, leave room to grow, and put the heaviest at the bottom. Heavy servers need four posts, not two.', cues: { nineteen7: 'nineteen', one7: 'one', fortytwo7: 'fortytwo', add7: 'add', grow7: 'grow', heaviest7: 'heaviest', posts7: 'posts' } },
      ],
    },
    {
      id: 'aisles',
      title: 'Hot aisle, cold aisle',
      short: 'Hot and cold aisles',
      page: 'airflow',
      visual: { kind: 'anim', name: 'hot-cold' },
      beats: [
        // b0
        {
          say: 'We\'re past the halfway point, and this next part is the one to play twice, if you play any. Line four: the air. Almost all the power that a switch or a server uses ends up as heat. So the fans inside pull cool air in on one side, and push hot air out of the other.',
          cues: { halfway0: 'halfway', slow0: 'play', four0: 'four', power0: 'power', heat0: 'heat', cool0: 'cool', hot0: 'hot' },
        },
        // b1
        {
          say: 'The danger is breathing the same air twice. If that hot air finds its way back to the front, the device runs hotter, and its fans speed up. If it still can\'t cool down, it shuts down to protect itself.',
          cues: { danger1: 'danger', twice1: 'twice', front1: 'front', hotter1: 'hotter', fans1: 'fans', cool1: 'cool', shuts1: 'shuts' },
        },
        // b2
        {
          say: 'Now fill a room with racks. The first idea is to face every row the same way, like seats in a theater. But look at the second row. Its fronts are right behind the first row\'s backs, so it breathes in hot air all day.',
          cues: { racks2: 'racks', same2: 'same', theater2: 'theater', second2: 'second', behind2: 'behind', breathes2: 'breathes' },
        },
        // b3
        {
          say: 'So server rooms turn the rows to face each other. Front to front, and back to back. All the fronts face a cold aisle, where the air conditioning delivers cool air. All the backs face a hot aisle, where the hot air collects and goes back to be cooled again.',
          cues: { turn3: 'turn', front3k2: 'front#2', back3: 'back', cold3: 'cold', conditioning3: 'conditioning', hot3: 'hot', goes3: 'goes' },
        },
        // b4
        {
          say: 'One rule covers all of it. Every device breathes in from the cold aisle, and breathes out into the hot aisle. If you remember that one sentence, the next part answers itself.',
          cues: { rule4: 'rule', in4: 'in', out4: 'out', sentence4: 'sentence' },
        },
        // b5
        {
          say: 'Empty rack spaces break that rule. Through an open gap, hot air slips back to the front, and the equipment around the gap breathes it in. So you close each gap with a blanking panel. It\'s a plain metal plate, usually one or two U tall, and all it does is block the hole.',
          cues: { empty5: 'empty', slips5: 'slips', breathes5: 'breathes', blanking5: 'blanking', plain5: 'plain', two5: 'two', block5: 'block' },
        },
      ],
    },
    {
      id: 'ports',
      title: 'Which way does the switch breathe?',
      short: 'Switch airflow',
      page: 'airflow',
      visual: { kind: 'anim', name: 'port-side' },
      beats: [
        // b0
        {
          say: 'Servers are easy: in at the front, out at the back, almost always. Switches are the part people get backwards. On switches built for server racks, the ports are at one end, and the fans and power supplies are at the other end. So the air goes straight through, from one end to the other.',
          cues: { front0: 'front', switches0: 'switches', backwards0: 'backwards', ports0: 'ports', fans0: 'fans', air0: 'air', straight0: 'straight' },
        },
        // b1
        {
          say: 'But a switch can be mounted either way round. In a server rack, it often sits at the top with its ports facing the back. That\'s because the servers\' network ports are at the back too, so the patch cords stay short. Now look at where those ports are: in the hot aisle.',
          cues: { switch1: 'switch', either1: 'either', top1: 'top', back1: 'back', servers1: 'servers', network1: 'network', short1: 'short', look1: 'look', hot1: 'hot' },
        },
        // b2
        {
          say: 'So vendors sell many of those switches in two airflow versions. Port-side intake means air comes in at the ports. Port-side exhaust means air goes out at the ports. Read the name slowly, and it tells you: it always describes what happens on the port side.',
          cues: { two2: 'two', intake2: 'intake', in2k2: 'in#2', exhaust2: 'exhaust', out2: 'out', name2: 'name', describes2: 'describes' },
        },
        // b3
        {
          say: 'Then there\'s one question to ask: which aisle do the ports face? If it\'s the cold aisle, that end has to breathe in, so you want port-side intake. If it\'s the hot aisle, that end has to blow out, so you want port-side exhaust.',
          cues: { question3: 'question', cold3: 'cold', breathe3: 'breathe', intake3: 'intake', hot3: 'hot', blow3: 'blow', exhaust3: 'exhaust' },
        },
        // b4 (spoken guess G3, answered in b5)
        {
          say: 'Try it. In Brightwater\'s server rack, the fronts of the servers face the cold aisle. The new switch goes in at the top, with its ports at the back, right beside the servers\' ports. Which version do you order? Is it port-side intake, or is it port-side exhaust?',
          cues: { server4: 'server', cold4: 'cold', top4: 'top', ports4: 'ports', beside4: 'beside', version4: 'version', intake4: 'intake', exhaust4: 'exhaust' },
          predict: { id: 'tor-airflow', q: 'The switch\'s ports are at the back of the rack, beside the servers\' ports. The servers\' fronts face the cold aisle. Which version?', options: ['Port-side intake', 'Port-side exhaust', 'Either one works'], answer: 1, reveal: 'Ports in the hot aisle must blow out: port-side exhaust. The power-supply end, in the cold aisle, breathes in.' },
        },
        // b5
        {
          say: 'Port-side exhaust. The ports face the hot aisle, so that end has to blow out. The power supply end, in the cold aisle, breathes in. The aisle first, then the model: if you worked in that order, you\'ve got the method. Now a second order, for another rack. This switch goes in with its ports at the front, in the cold aisle. So that one has to be port-side intake.',
          cues: { exhaust5: 'exhaust', hot5: 'hot', blow5: 'blow', supply5: 'supply', first5: 'first', model5: 'model', turn5: 'second', rack5: 'rack', goes5: 'goes', front5: 'front', cold5k2: 'cold#2', air5: 'has#2', intake5: 'intake' },
          sfx: [['chime', 'exhaust5']],
        },
        // b6
        {
          say: 'And if someone orders the wrong one? The ports still work, so nobody notices. But the switch is breathing the servers\' exhaust, the hottest air in the room. So it runs hot, and that shortens its life.',
          cues: { wrong6: 'wrong', work6: 'work', breathing6: 'breathing', hottest6: 'hottest', runs6: 'runs' },
        },
        // b7
        {
          say: 'No setting fixes that. The direction comes from the fans and power supplies fitted in it. Vendors color-code them, but each one uses different colors, so don\'t learn the colors. Read the model number before you order.',
          cues: { setting7: 'setting', fans7: 'fans', vendors7: 'vendors', learn7: 'learn', model7: 'model' },
        },
        // b8
        {
          say: 'IDF-2 has no aisles, only a cabinet on a wall, so what matters there is a clear intake and a clear exhaust. Keep cable bundles off the vents. Cover the empty rows with blanking panels. The growth isn\'t in there yet, so today\'s seven U leaves five gaps. And give the closet some ventilation: a closed cupboard heats up quickly.',
          cues: { cabinet8: 'cabinet', intake8: 'intake', exhaust8: 'exhaust', bundles8: 'bundles', cover8: 'cover', growth8: 'growth', seven8: 'seven', gaps8: 'gaps', ventilation8: 'ventilation', quickly8: 'quickly' },
        },
        // b9
        {
          say: 'That\'s line four. On page four, there\'s an airflow checker, so try all four combinations. And in Lab thirty-six, next class\'s homework, you\'ll make this same choice for the server rack.',
          cues: { line9: 'line', checker9: 'checker', combos9: 'combinations', lab9: 'thirtysix', choice9: 'choice', rack9: 'rack' },
        },
        // b10 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: ports in the cold aisle, port-side intake. Ports in the hot aisle, port-side exhaust. And blanking panels stop hot air from circling back to the front through the empty rack spaces.', cues: { exam10: 'exam', cold10: 'cold', intake10: 'intake', hot10: 'hot', exhaust10: 'exhaust', blanking10: 'blanking' } },
      ],
    },
    {
      id: 'panel',
      title: 'The patch panel',
      page: 'cabling',
      visual: { kind: 'anim', name: 'patch-panel' },
      beats: [
        // b0
        {
          say: 'Line five: the panels, where the cables end. A copper patch panel usually has twenty-four or forty-eight numbered RJ45 jacks across the front. Turn it around. On the back, each horizontal cable is punched down: its eight wires are pressed into metal slots with a punch-down tool.',
          cues: { five0: 'five', copper0: 'copper', twentyfour0: 'twentyfour', turn0: 'turn', punched0: 'punched', eight0: 'eight', pressed0: 'pressed', slots0: 'slots', punchdown0: 'punchdown' },
        },
        // b1
        {
          say: 'Those slots are called one-ten contacts. When the tool pushes a wire in, the metal cuts through its plastic coat and grips the copper. So match the tool to the end of the cable. For the back of a panel, it\'s the punch-down tool. A crimper is for putting a plug on a cord.',
          cues: { oneten1: 'oneten', cuts1: 'cuts', grips1: 'grips', match1: 'match', back1: 'back', crimper1: 'crimper', plug1: 'plug' },
        },
        // b2
        {
          say: 'So why not plug the wall cable straight into the switch? There are three reasons. The first is the copper itself. Wall cable is solid: great over distance, but bend it back and forth and it cracks. Patch cords are stranded, lots of thin wires that flex. The panel holds the solid cable still, and the cords do the moving.',
          cues: { straight2: 'straight', three2: 'three', solid2: 'solid', cracks2: 'cracks', stranded2: 'stranded', flex2: 'flex', still2: 'still', moving2: 'moving' },
        },
        // b3
        {
          say: 'The second reason is change. Say the PC in room two fourteen moves to room two eighteen. Room two eighteen has its own cable, already on the panel. So in IDF-2 you move one patch cord, or, if that port is already patched, nothing at all.',
          cues: { change3: 'change', fourteen3: 'fourteen', eighteen3: 'eighteen', own3: 'own', move3: 'move', already3: 'already#2', nothing3: 'nothing' },
        },
        // b4
        {
          say: 'The third reason is order. Every port gets a label that means something. Take two A, zero seven. That\'s floor two, panel A, port seven. Our second floor has eight rooms with two jacks each, so sixteen ports are in use, and eight stay free. In Lab thirty-five, you\'ll write that whole map.',
          cues: { order4: 'order', two4: 'two', floor4: 'floor', panel4: 'panel', port4k2: 'port#2', eight4: 'eight', sixteen4: 'sixteen', eight4k2: 'eight#2', lab4: 'lab', map4: 'map' },
        },
        // b5
        {
          say: 'And one thing a patch panel isn\'t. It has no power and no electronics. So it can\'t boost a weak signal, and it can\'t turn copper into fiber. It\'s a tidy, labeled place for cables to end. That\'s all it is, and that\'s plenty.',
          cues: { isnt5: 'isnt', power5: 'power', boost5: 'boost', turn5: 'turn', tidy5: 'tidy', end5: 'end' },
        },
        // b6
        {
          say: 'And the cords at the front need a home too. That\'s the cable manager you counted in the rack. It isn\'t there to look pretty. A tangle of cords blocks the airflow you just planned, and it makes it easy to pull out the wrong one.',
          cues: { cords6: 'cords', manager6: 'manager', pretty6: 'pretty', tangle6: 'tangle', blocks6: 'blocks', easy6: 'easy', pull6: 'pull' },
        },
      ],
    },
    {
      id: 'fpanel',
      title: 'The fiber distribution panel',
      short: 'The fiber panel',
      page: 'cabling',
      visual: { kind: 'anim', name: 'fiber-panel' },
      beats: [
        // b0
        {
          say: 'The backbone needs the same service for glass. That\'s the fiber distribution panel, or fiber patch panel. It\'s the same job with more protection, because three things hurt fiber: being pulled, being bent too tightly, and dust.',
          cues: { glass0: 'glass', job0: 'same', distribution0: 'distribution', protection0: 'protection', three0: 'three', pulled0: 'pulled', bent0: 'bent', dust0: 'dust' },
        },
        // b1
        {
          say: 'Follow the backbone cable in. First, it\'s clamped at the back of the box, so if somebody tugs on the cable, the pull stops at the clamp and never reaches the glass.',
          cues: { follow1: 'follow', clamped1: 'clamped', tugs1: 'tugs', stops1: 'stops' },
          sfx: [['click', 'clamped1']],
        },
        // b2
        {
          say: 'Next, each strand needs a connector. The usual way is a pigtail: a short piece of fiber with a connector already fitted on one end, in a factory. An electric arc melts the pigtail and the strand together, end to end. That\'s called fusion splicing, and it leaves one continuous piece of glass.',
          cues: { strand2: 'strand', pigtail2: 'pigtail', connector2k2: 'connector#2', factory2: 'factory', arc2: 'arc', melts2: 'melts', fusion2: 'fusion', continuous2: 'continuous' },
        },
        // b3
        {
          say: 'Those splices sit in splice trays, and the spare length lies in wide, gentle loops. That\'s because every fiber has a minimum bend radius. Bend it tighter than that, and light leaks out of the curve, or the glass breaks.',
          cues: { splices4: 'splices', trays4: 'trays', loops4: 'loops', radius4: 'radius', tighter4: 'tighter', leaks4: 'leaks', glass4: 'glass' },
        },
        // b4
        {
          say: 'On the front are adapters, sockets for the LC or SC plugs from chapter one point five. A short patch cord goes from there to the switch\'s SFP, the plug-in module that sends and receives the light. And a door covers the front, because dirt on a fiber\'s end is one of the most common causes of a bad link.',
          cues: { adapters5: 'adapters', lc5: 'lc', patch5: 'patch', sfp5: 'sfp', light5: 'light', door5: 'door', dirt5: 'dirt', causes5: 'causes' },
        },
        // b5
        {
          say: 'There\'s also a quicker way to build all that. The cable can arrive with MPO connectors already on it: the wide plug that carries many fibers at once. It clicks into a cassette, a small box that splits it out into those same LC ports. Know the word cassette, and leave the rest for page five.',
          cues: { quicker3: 'quicker', mpo3: 'mpo', many3: 'many', cassette3: 'cassette', splits3: 'splits', know3: 'know', page3: 'page' },
          sfx: [['click', 'cassette3']],
        },
        // b6
        {
          say: 'So picture this. Someone unplugs a fiber cord, plugs it back in, and now that link shows high loss: too much of the light disappears on the way. Don\'t start by swapping parts. Suspect dirt first.',
          cues: { unplugs6: 'unplugs', back6: 'back', loss6: 'loss', disappears6: 'disappears', swapping6: 'swapping', suspect6: 'suspect' },
        },
        // b7
        {
          say: 'Turn the laser off, and check the connector\'s end with a fiber scope, never your bare eye. That light is invisible, and it can hurt you. Then clean it. In practice, we inspect and clean every fiber end before it goes in.',
          cues: { laser7: 'laser', scope7: 'scope', eye7: 'eye', invisible7: 'invisible', clean7: 'clean', inspect7: 'inspect', every7: 'every' },
        },
        // b8
        {
          say: 'Now put the two side by side. The copper panel is punched down at the back, with RJ45 at the front, for the horizontal cables. The fiber panel has splices or cassettes at the back, with LC or SC at the front, for the backbone. IDF-2 gets one of each. That\'s line five.',
          cues: { side8: 'side', punched8: 'punched', rj458: 'rj45', horizontal8: 'horizontal', splices8: 'splices', lc8: 'lc', backbone8: 'backbone', idf28: 'idf2', line8: 'line' },
        },
        // b9 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: a patch panel is where horizontal copper is punched down. A fiber distribution panel ends the backbone fiber, and its trays protect the splices and the bend radius. And when a fiber link turns bad after somebody touched it, suspect a dirty connector first.', cues: { patch9: 'patch', horizontal9: 'horizontal', punched9: 'punched', fiber9: 'fiber', backbone9: 'backbone', splices9: 'splices', dirty9: 'dirty' } },
      ],
    },
    {
      id: 'locks',
      title: 'Who can touch it?',
      page: 'lockable',
      visual: { kind: 'anim', name: 'lock-down' },
      beats: [
        // b0
        {
          say: 'Last line: the lock. You\'ve spent whole chapters on settings that keep people out of the network. Almost all of them assume one thing: that the attacker can\'t reach the equipment itself.',
          cues: { lock0: 'lock', settings0: 'settings', assume0: 'assume', attacker0: 'attacker' },
        },
        // b1
        {
          say: 'Now picture somebody standing right at the switch. They can unplug the uplink, the backbone link we just planned. They can plug a rogue access point into a spare switch port, or a laptop into a trunk port, which carries many VLANs.',
          cues: { standing1: 'standing', unplug1: 'unplug', backbone1: 'backbone', rogue1: 'rogue', patch1: 'spare', laptop1: 'laptop', trunk1: 'trunk', many1: 'many' },
        },
        // b2
        {
          say: 'And they can use the console port. That\'s the socket where you connect a cable straight to the switch and type commands, with no network in between. In Packet Tracer, it\'s what the CLI tab gives you.',
          cues: { console2: 'console', cable2: 'cable', commands2: 'commands', network2: 'network', packet2: 'packet' },
        },
        // b3
        {
          say: 'That port surprises people. Cisco devices have an official password recovery procedure. Somebody at the console turns the power off and on, which takes no password, interrupts the startup, and tells it to ignore its saved configuration, passwords and all. Then they set new ones. So a password alone won\'t stop a person who\'s standing next to the switch.',
          cues: { surprises3: 'surprises', recovery3: 'recovery', power3: 'power', interrupts3: 'interrupts', ignore3: 'ignore', new3: 'new', alone3: 'alone', standing3: 'standing' },
        },
        // b4
        {
          say: 'So protect it in layers, from the outside in. First, a locked room, with badge access that records who came in. A shared key can\'t tell you that. Next, a lockable cabinet, front, back, and sides. Then blank covers on unused ports, and locking clips, so a cord can\'t be pulled by accident. And in the MDF, add a camera.',
          cues: { layers4: 'layers', room4: 'room', badge4: 'badge', shared4: 'shared', cabinet4: 'cabinet', blank4: 'blank', clips4: 'clips', accident4: 'accident', camera4: 'camera' },
        },
        // b5
        {
          say: 'One warning: locked doesn\'t mean sealed. A solid door keeps people out, but it also keeps the heat in. So cabinet doors are usually perforated, full of small holes. People can\'t reach through, and the air still can.',
          cues: { sealed5: 'sealed', solid5: 'solid', heat5: 'heat', perforated5: 'perforated', reach5: 'reach', air5: 'air' },
        },
        // b6
        {
          say: 'IDF-2 shows why it matters. The only space for it, in the middle of the floor, is a storeroom that\'s shared with the cleaning supplies. So Dana orders a twelve U wall cabinet that locks, with perforated doors. Only IT and the practice manager hold a key. And there\'s a sign-in sheet on the storeroom door.',
          cues: { matters6: 'matters', middle6: 'middle', storeroom6: 'storeroom', cleaning6: 'cleaning', twelve6: 'twelve', locks6: 'locks', perforated6: 'perforated', key6: 'key', signin6: 'signin' },
        },
        // b7
        {
          say: 'Now the mop can\'t catch a cord, and a curious visitor can\'t get to the console. In Lab thirty-seven, next class\'s homework, you\'ll put a password on that console as well. It won\'t stop password recovery, because that skips every password. But it slows down anyone who gets past the lock. And that\'s line six. Our order sheet is full.',
          cues: { mop7: 'mop', visitor7: 'visitor', lab7: 'lab', console7k2: 'console#2', recovery7: 'recovery', slows7: 'slows', six7: 'six', order7: 'order' },
        },
        // b8 (exam pin)
        { pin: { type: 'exam' }, say: 'On the exam: physical access gets around most network security. In a shared space, the best choice is a lockable cabinet with perforated doors. It keeps people out, and it still lets the air through.', cues: { physical8: 'physical', lockable8: 'lockable', perforated8: 'perforated', people8: 'people', air8: 'air' } },
      ],
    },
    {
      id: 'final',
      title: 'The finished order sheet',
      short: 'The order sheet',
      visual: { kind: 'anim', name: 'closet-final' },
      beats: [
        // b0
        {
          say: 'Remember the four questions from the opening? Here they are, answered. Where does the switch live? In a closet mid-floor, with every jack under sixty meters away. What holds it? A twelve U wall cabinet. How does it stay cool? A clear intake and exhaust, blanking panels, and a vent. Who can touch it? Whoever holds a key: IT, and the practice manager.',
          cues: { four0: 'four', answered0: 'answered', live0: 'live', closet0: 'closet', holds0: 'holds', twelve0: 'twelve', cool0: 'cool', clear0: 'clear', touch0: 'touch', key0: 'key' },
        },
        // b1
        {
          say: 'And the two lines you added yourself. The backbone: two pairs of single-mode fiber down to the MDF. The panels: one for copper, and one for fiber. That\'s the order, and this time, Dana doesn\'t cross out a line.',
          cues: { added1: 'added', backbone1: 'backbone', panels1: 'panels', copper1: 'copper', order1: 'order', dana1: 'dana', cross1: 'cross' },
        },
        // b2
        {
          say: 'And that first idea, the one Dana crossed out? One long copper cable, one hundred twenty meters, when copper is good for one hundred, and only ninety of that in the walls. The light might come on, but you couldn\'t trust the link. So it becomes short copper runs on the floor, and fiber down to the main room. That\'s the second floor, planned.',
          cues: { first2: 'first', crossed2: 'crossed', long2: 'long', twenty2: 'twenty', ninety2: 'ninety', light2: 'light', trust2: 'trust', short2: 'short', fiber2: 'fiber', second2: 'second' },
          sfx: [['chime', 'second2']],
        },
        // b3
        {
          say: 'Four pairs to keep apart. MDF and IDF: the main room, and a floor closet. Horizontal and backbone: closet to wall jack, and closet to closet. Patch panel and fiber panel: punched-down copper, and spliced fiber. Intake and exhaust: air comes in at the ports, or goes out at the ports.',
          cues: { pairs3: 'pairs', main3: 'main', closet3: 'closet', jack3: 'jack', closet3k4: 'closet#4', copper3: 'copper', spliced3: 'spliced', in3: 'in', out3: 'out' },
        },
      ],
    },
    {
      id: 'next',
      title: 'The map, done',
      noIntro: true,
      visual: {
        kind: 'anim',
        name: 'part-map',
        ...CHAPTER_2_4_MAP,
        current: 0,
        doneCues: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'],
        moveCue: 'move',
        nextItemCues: ['n1', 'n2', 'n3', 'n4', 'n5'],
        brightenCues: { done0: 0, run1: 1 },
      },
      beats: [
        // b0
        {
          say: 'Here\'s the map again. Today: one cable from the desk to the core, the MDF and the IDF, racks, airflow, patch panels and fiber panels, and locks. All six done.',
          cues: { here: 'map', d1: 'cable', d2: 'mdf', d3: 'racks', d4: 'airflow', d5: 'patch', d6: 'locks', done0: 'done' },
          sfx: [['pop', 'done0']],
        },
        // b1
        {
          say: 'Next class: keeping it running. Battery backup with a UPS, then power, with its watts, volts, and amps. Then temperature and humidity, fire protection, and a whole closet, planned from start to finish.',
          cues: { move: 'next', run1: 'running', n1: 'ups', n2: 'power', n3: 'temperature', n4: 'fire', n5: 'closet' },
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
        rowCues: ['p', 'l35', 'next'],
        previewRows: true,
        sub: { d: 'About 1½ hours · 2 evenings', p: 'About 1½ hours · 2 evenings' },
        subCue: 'evenings0',
        pagesDesc: [['Evening 1 · about 40 min', 'forty0'], ['p3: size it again', 'three0'], ['p4: airflow checker', 'checker0']],
        lineCues: { l35: { desc: 'd35', opens: 'o35' } },
        labDesc: { 'ch2-4-two-closets': 'Evening 2 · a second closet' },
        videoShort: { 2: 'Power, climate, and fire' },
        rowPulse: { mem0: 'p', back1: 'l35', file1: 'l35', from1: 'l35', keep1: 'l35', know3: 'l35', core3: 'l35', file3: 'l35', real3: 'l35', power4: 'next', there4: 'next' },
        // no footNote (teach.js draws none under a labPanel): the save is typed onto the Lab 35 row
        descAppend: {
          l35: { d: [['saves brightwater-2-4-closets.pkt · Lab 36 opens it', 'saves1', 1]], p: [[' · saves …2-4-closets', 'saves1', 1]] },
          next: { d: [[' · starts with a 1-second power cut', 'cut4']], p: [['First: a 1-second power cut', 'cut4', 1]] },
        },
        phoneOpens: { l35: 'opens …2-3-secure.pkt' },
        // the blank second line takes the phone's typed "First: a 1-second power cut"
        rowDesc: { next: { p: ['Power, climate, and fire', ' '] } },
        // the item numbers are Lab 35's own step numbers
        labPanel: {
          lab: 'ch2-4-two-closets',
          title: 'What you\'ll do in Lab 35',
          titleCue: 'find2',
          outlineCue: 'four0',
          previewItems: true,
          items: [['1 · MDF = Main Wiring Closet (CoreSW)', 'find2b', undefined, 'main3'], ['2 · Add IDF2SW, trunk to CoreSW', 'trunk2'], ['3 · Set up IDF2SW + Floor2PC', 'add2'], ['4 · Move IDF2SW to its own closet', 'move2'], ['5 · Sort the cables (on paper)', 'sort2'], ['6 · Write the panel map (on paper)', 'write2']],
          notes: [['Crossover cable; document as fiber', 'copper3'], ['No closet button? Name it IDF2SW (IDF-2)', 'rename3', 's4']],
        },
      },
      beats: [
        // b0
        {
          say: 'That\'s today\'s class. Your homework is about an hour and a half, so split it over two evenings. Evening one: read pages one to six, about forty minutes. On page three, cover the sizing table, and size the rack again from memory. And on page four, try the airflow checker.',
          cues: { class0: 'class', half0: 'half', evenings0: 'evenings', p: 'six', forty0: 'forty', three0: 'three', mem0: 'memory', four0: 'four', checker0: 'airflow' },
        },
        // b1
        {
          say: 'Evening two is Lab thirty-five, Two Closets and a Backbone, about fifty minutes. It opens the file you saved at the end of Lab thirty-four, brightwater two dash three dash secure. First, save a copy as brightwater two dash four dash closets, because the next lab opens that one.',
          cues: { l35: 'thirtyfive', back1: 'backbone', d35: 'fifty', file1: 'file', from1: 'thirtyfour', o35: 'secure', saves1: 'copy', keep1: 'next' },
        },
        // b2
        {
          say: 'You\'ll find the MDF in the Physical tab, add a switch called IDF2SW with a trunk back to CoreSW, set up that switch and a PC, and then move the switch into a closet of its own. Then, on paper, you\'ll sort every cable into horizontal, backbone, or patch cord, and write the panel\'s map.',
          cues: { find2: 'find', find2b: 'physical', trunk2: 'add', add2: 'set', move2: 'move', sort2: 'sort', write2: 'write' },
        },
        // b3
        {
          say: 'Three things to know. Packet Tracer calls our MDF the Main Wiring Closet, and you\'ll know it by its core switch, because the firewall and the provider\'s line aren\'t in our file yet. Wire the backbone with a copper crossover cable, but document it as fiber, because that\'s what the building would get. And if there\'s no button for a new closet, add IDF-2 to the switch\'s display name, and carry on.',
          cues: { know3: 'know', main3: 'main', core3: 'core', file3: 'file', copper3: 'copper', real3: 'building', s4: 'button', rename3: 'display' },
        },
        // b4
        {
          say: 'Leave the chapter quiz until after next class. That\'s when we keep that closet running: power, climate, and fire. We\'ll start with a power cut that lasts one second. I\'ll see you there.',
          cues: { quiz4: 'quiz', next: 'next', power4: 'power', cut4: 'cut', there4: 'there' },
        },
      ],
    },
  ],
}

export default LESSON_2_4
