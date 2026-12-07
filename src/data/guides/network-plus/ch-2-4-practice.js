// Practice for chapter 2.4 (Physical Installations). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'Which room usually holds the internet provider\'s demarc and the core switches?',
    options: { A: 'An IDF on each floor', B: 'The MDF', C: 'The cold aisle', D: 'Any lockable cabinet' },
    answer: 'B',
    explain: {
      A: 'IDFs hold access switches for one floor or area.',
      B: 'Correct. The main distribution frame is the building\'s central network room.',
      C: 'An aisle is part of a room layout, not a room.',
      D: 'A cabinet is furniture; the demarc lives in the MDF.',
    },
    page: 'mdf-idf',
  },
  {
    q: 'How tall is one rack unit (1U)?',
    options: { A: '1.25 inches', B: '19 inches', C: '1.75 inches', D: '42 inches' },
    answer: 'C',
    explain: {
      A: 'Too small; 1U is 1.75 inches.',
      B: '19 inches is the rack\'s standard width.',
      C: 'Correct. 1U = 1.75 inches (44.45 mm).',
      D: '42 is a common rack height in U, not inches.',
    },
    page: 'racks',
  },
  {
    q: 'What does a UPS do that a PDU doesn\'t?',
    options: { A: 'Keeps equipment running when mains power fails', B: 'Provides several outlets along the rack\'s rails', C: 'Measures how much current the whole rack draws', D: 'Lets you turn individual outlets off remotely' },
    answer: 'A',
    explain: {
      A: 'Correct. A UPS has a battery; a PDU only distributes power.',
      B: 'That\'s exactly what a PDU does.',
      C: 'Metered PDUs do that.',
      D: 'Switched PDUs do that.',
    },
    page: 'ups',
  },
  {
    q: 'What problem does very low humidity cause in an equipment room?',
    options: { A: 'Condensation on cold pipes', B: 'Corrosion of metal connectors', C: 'Faster wear on fan bearings', D: 'Static electricity discharge' },
    answer: 'D',
    explain: {
      A: 'Condensation comes from high humidity.',
      B: 'Corrosion also comes from high humidity.',
      C: 'Humidity doesn\'t change fan wear in this way.',
      D: 'Correct. Dry air lets static build up and discharge into components.',
    },
    page: 'environment',
  },
  {
    q: 'Which sprinkler type needs both a detector alarm and an opened head before water reaches the equipment?',
    options: { A: 'Wet pipe', B: 'Pre-action', C: 'Deluge', D: 'Dry pipe' },
    answer: 'B',
    explain: {
      A: 'Wet pipes are full of water all the time.',
      B: 'Correct. Two triggers make accidental discharge very unlikely.',
      C: 'Deluge opens every head at once.',
      D: 'Dry pipe releases water as soon as a head opens; it needs no detector alarm.',
    },
    page: 'fire',
  },
]

export const CHECKS = {
  'physical-basics': [
    {
      type: 'ordering',
      q: 'Put the path of a desk connection in order, from the PC toward the switch.',
      items: ['Patch cord at the desk', 'Wall jack', 'Horizontal cable in the ceiling', 'Patch panel in the closet', 'Patch cord to the access switch'],
      why: 'The PC\'s cord meets the wall jack; the permanent horizontal cable runs to the closet\'s patch panel; a second cord reaches the switch.',
    },
    {
      q: 'What is the main idea of structured cabling?',
      options: { A: 'Run a fresh cable from the switch for every change', B: 'Use fiber for every desk connection in the building', C: 'Permanent cables stay put; changes are patch cords', D: 'Plug wall cables straight into the access switches' },
      answer: 'C',
      explain: {
        A: 'Structured cabling avoids re-running cables.',
        B: 'Desks normally use copper; fiber is for the backbone.',
        C: 'Correct. Moves and changes happen with patch cords in the closet.',
        D: 'Wall cables end on a patch panel, not on the switch.',
      },
    },
  ],
  'mdf-idf': [
    {
      q: 'The farthest wall jacks are 130 m of cable route from the only network room. What fixes this?',
      options: { A: 'Use Cat 6A cable for the long runs', B: 'An IDF closer to those jacks', C: 'A higher-voltage circuit in the room', D: 'Port-side exhaust switches' },
      answer: 'B',
      explain: {
        A: 'Cat 6A is still limited to 100 m (90 m in the walls).',
        B: 'Correct. Copper in the walls is limited to 90 m, so the area needs its own closet.',
        C: 'Voltage has nothing to do with cable distance.',
        D: 'Airflow doesn\'t change cable length.',
      },
    },
    {
      q: 'Why is backbone cabling between the MDF and IDFs usually fiber?',
      options: { A: 'Fiber is the cheapest cable per metre for any run', B: 'Copper cable isn\'t allowed inside vertical risers', C: 'IDF access switches have only fiber ports on them', D: 'Long runs, high speed, and no electrical interference' },
      answer: 'D',
      explain: {
        A: 'Fiber isn\'t chosen for being cheap.',
        B: 'Riser-rated copper exists; distance and speed are the issue.',
        C: 'Access switches have copper ports too.',
        D: 'Correct. Backbone runs are long, carry a whole floor\'s traffic, and cross floors or buildings.',
      },
    },
  ],
  racks: [
    {
      q: 'An IDF needs 7U today. Allowing about 50% growth, which rack fits best?',
      options: { A: 'A 9U wall-mount cabinet', B: 'A 12U wall-mount cabinet', C: 'A 6U wall-mount cabinet', D: 'A 42U floor-standing rack' },
      answer: 'B',
      explain: {
        A: '9U fits today\'s 7U but not the growth (about 10.5U).',
        B: 'Correct. 7U plus growth is about 10U, so 12U fits with a little spare.',
        C: '6U is already too small for today\'s 7U.',
        D: 'It fits, but a 42U floor rack is far bigger than a small IDF needs.',
      },
    },
    {
      q: 'Which rack type suits heavy, deep servers?',
      options: { A: 'A 2-post open frame rack', B: 'A shallow wall-mount rack', C: 'A 4-post rack or cabinet', D: 'A shelf under a desk' },
      answer: 'C',
      explain: {
        A: '2-post racks hold light, shallow gear at the front only.',
        B: 'Wall-mount racks have weight and depth limits.',
        C: 'Correct. Four posts support equipment at the front and back.',
        D: 'A shelf isn\'t a rack.',
      },
    },
  ],
  airflow: [
    {
      q: 'A switch\'s ports face the cold aisle. Which airflow model is correct?',
      options: { A: 'Port-side intake', B: 'Port-side exhaust', C: 'Port-side exhaust with extra blanking panels', D: 'Either, as long as the room is cold enough' },
      answer: 'A',
      explain: {
        A: 'Correct. Air enters at the ports (cold aisle) and leaves at the back (hot aisle).',
        B: 'That would blow hot air into the cold aisle and pull from the hot aisle.',
        C: 'Blanking panels help, but the switch would still pull air from the hot aisle.',
        D: 'A cold room doesn\'t fix a switch breathing other equipment\'s exhaust.',
      },
    },
    {
      q: 'Why are blanking panels fitted into empty rack spaces?',
      options: { A: 'To stop people adding new equipment', B: 'To make the open rack spaces lockable', C: 'To hold the patch cords in neat rows', D: 'To stop hot air circling to the front' },
      answer: 'D',
      explain: {
        A: 'They can be removed when equipment is added.',
        B: 'Locks are on doors, not blanking panels.',
        C: 'Cable managers hold patch cords.',
        D: 'Correct. Gaps let exhaust recirculate into the cold aisle.',
      },
    },
  ],
  cabling: [
    {
      q: 'Why are horizontal cables punched down on a patch panel instead of plugged into the switch?',
      options: { A: 'Switch ports only accept stranded cable', B: 'Solid cable can\'t flex; cords take the moves', C: 'The patch panel boosts the weak copper signal', D: 'It converts the copper link into fiber' },
      answer: 'B',
      explain: {
        A: 'A solid cable with a suitable plug would fit; the problem is flexing and making changes.',
        B: 'Correct. Solid cable cracks if moved repeatedly; patch cords take the changes.',
        C: 'Patch panels are passive; they don\'t amplify.',
        D: 'Patch panels don\'t convert media.',
      },
    },
    {
      q: 'What protects fiber splices and bend radius in a closet?',
      options: { A: 'A copper patch panel with 110 blocks', B: 'A switched PDU at the back of the rack', C: 'A fiber distribution panel\'s splice trays', D: 'A blanking panel above the switch' },
      answer: 'C',
      explain: {
        A: 'Copper panels terminate twisted pair.',
        B: 'PDUs distribute power.',
        C: 'Correct. Splice trays hold the joins and slack in gentle loops.',
        D: 'Blanking panels manage airflow.',
      },
    },
  ],
  lockable: [
    {
      q: 'Why can someone with physical access to a switch get past a password that is already set?',
      options: { A: 'Password recovery needs a console and a reboot', B: 'Switch passwords are erased by every reboot', C: 'Patch cords carry the password in plain text', D: 'A locked cabinet disables the console port' },
      answer: 'A',
      explain: {
        A: 'Correct. Recovery procedures assume someone is physically at the device.',
        B: 'Passwords survive reboots; recovery deliberately bypasses them.',
        C: 'Passwords aren\'t carried on cables.',
        D: 'Locks keep people away; they don\'t change the console.',
      },
    },
    {
      q: 'An IDF must sit in a shared storeroom. What is the best physical protection?',
      options: { A: 'A locked storeroom with a shared, untracked key', B: 'A lockable cabinet with solid, unvented doors', C: 'An open 2-post rack with a camera pointed at it', D: 'A lockable cabinet with perforated doors' },
      answer: 'D',
      explain: {
        A: 'The room is shared, and nobody knows who has the key.',
        B: 'It locks, but traps heat; it would need its own fans.',
        C: 'A camera records tampering but doesn\'t prevent it.',
        D: 'Correct. It locks out others while still letting air through.',
      },
    },
  ],
  ups: [
    {
      q: 'Which UPS type always runs the equipment from its inverter, so there is no transfer time?',
      options: { A: 'Standby (offline)', B: 'Line-interactive', C: 'Online (double conversion)', D: 'Any UPS with a bigger battery' },
      answer: 'C',
      explain: {
        A: 'Standby switches to battery when power fails.',
        B: 'Line-interactive also switches, with voltage regulation added.',
        C: 'Correct. Power is always converted AC → DC → AC.',
        D: 'Battery size affects runtime, not transfer time.',
      },
    },
    {
      q: 'A UPS is rated 1,500 VA with a power factor of 0.9. About how many watts can it supply?',
      options: { A: '1,350 W', B: '1,500 W', C: '1,667 W', D: '900 W' },
      answer: 'A',
      explain: {
        A: 'Correct. 1,500 × 0.9 = 1,350 W.',
        B: 'VA is larger than the real power in watts.',
        C: 'That divides instead of multiplying.',
        D: 'That confuses the power factor with a wattage.',
      },
    },
  ],
  power: [
    {
      q: 'Equipment draws 1,560 W from a 120 V, 15 A circuit. Is that acceptable for a continuous load?',
      options: { A: 'Yes, 13 A is under the 15 A rating', B: 'No, 13 A exceeds the 12 A limit', C: 'Yes, because the supply is only 120 V', D: 'No, because 1,560 W is over 1,500 W' },
      answer: 'B',
      explain: {
        A: 'Continuous loads must stay within 80% of the breaker: 12 A.',
        B: 'Correct. 1,560 ÷ 120 = 13 A, over 80% of 15 A.',
        C: 'The voltage is how you work out the amps, not a reason it\'s fine.',
        D: 'The limit is in amps on that circuit, not a fixed 1,500 W.',
      },
    },
    {
      q: 'A switch has two power supplies. How should they be connected?',
      options: { A: 'Both into the same PDU in the rack', B: 'One plugged in, the other kept as a spare', C: 'Both into one wall outlet with a splitter', D: 'To separate PDUs on separate circuits' },
      answer: 'D',
      explain: {
        A: 'Losing that PDU would take down both supplies.',
        B: 'An unplugged supply can\'t take over instantly.',
        C: 'One outlet is one point of failure.',
        D: 'Correct. A and B feeds keep the switch up if one circuit fails.',
      },
    },
  ],
  environment: [
    {
      q: 'Where should an equipment room\'s temperature be measured?',
      options: { A: 'At the room thermostat by the door', B: 'At the equipment\'s air intake', C: 'In the hot aisle', D: 'Outside the building' },
      answer: 'B',
      explain: {
        A: 'The thermostat may be far from the equipment.',
        B: 'Correct. Intake air is what the equipment actually breathes.',
        C: 'The hot aisle is exhaust; it\'s supposed to be hot.',
        D: 'Outdoor temperature doesn\'t tell you what the equipment gets.',
      },
    },
    {
      q: 'An equipment room reads 85% relative humidity. What is the main risk?',
      options: { A: 'Static discharge into parts', B: 'Faster network link speeds', C: 'Condensation and corrosion', D: 'Lower power use by equipment' },
      answer: 'C',
      explain: {
        A: 'Static is the low-humidity risk.',
        B: 'Humidity doesn\'t change network speed.',
        C: 'Correct. Moist air condenses on cooler surfaces and corrodes metal.',
        D: 'Humidity doesn\'t reduce power use.',
      },
    },
  ],
  fire: [
    {
      q: 'Which suppression puts out a fire without water or residue, so the agent itself doesn\'t damage the equipment?',
      options: { A: 'Wet-pipe sprinklers', B: 'A deluge system', C: 'A water extinguisher', D: 'A clean-agent system' },
      answer: 'D',
      explain: {
        A: 'Sprinklers use water.',
        B: 'Deluge sprays water everywhere.',
        C: 'Water on electrical equipment is dangerous.',
        D: 'Correct. Clean agents such as FM-200 or inert gas leave no residue.',
      },
    },
    {
      q: 'Which handheld extinguisher suits an electrical fire in a network closet?',
      options: { A: 'A Class C CO₂ or clean-agent unit', B: 'A water extinguisher kept by the door', C: 'A foam extinguisher meant for oil fires', D: 'A bucket of sand from the loading dock' },
      answer: 'A',
      explain: {
        A: 'Correct. Class C units don\'t conduct electricity.',
        B: 'Water conducts electricity and damages equipment.',
        C: 'Foam is for flammable liquids and conducts electricity.',
        D: 'Sand isn\'t a suitable way to fight a fire in an equipment rack.',
      },
    },
  ],
  compare: [
    {
      type: 'matching',
      q: 'Match each item to what it does.',
      terms: ['UPS', 'PDU', 'Patch panel', 'Fiber distribution panel'],
      defs: ['Keeps power on during an outage', 'Distributes power to the rack', 'Terminates horizontal copper cables', 'Terminates backbone fiber strands'],
      why: 'UPS and PDU are both power, but only the UPS has a battery; the two panels terminate copper and fiber respectively.',
    },
    {
      q: 'Which pair describes "apparent power" and "real power" on a UPS label?',
      options: { A: 'Amps and volts', B: 'VA and watts', C: 'U and inches', D: 'BTU/h and °C' },
      answer: 'B',
      explain: {
        A: 'Amps and volts are current and voltage.',
        B: 'Correct. VA is apparent power; watts are real power. Size by watts.',
        C: 'Those measure rack height.',
        D: 'Those are heat and temperature.',
      },
    },
  ],
}

export const QUIZ = [
  {
    q: 'What does an IDF typically contain?',
    options: { A: 'The provider\'s demarc, the core routers, and the firewall', B: 'Access switches and patch panels for one floor', C: 'Only the controls for the building\'s fire suppression', D: 'The internet provider\'s own equipment and cabling' },
    answer: 'B',
    explain: {
      A: 'That describes the MDF.',
      B: 'Correct. An IDF serves one floor or area and connects back to the MDF.',
      C: 'Fire controls aren\'t what defines an IDF.',
      D: 'Provider equipment sits at the demarc, usually in the MDF.',
    },
    page: 'mdf-idf',
  },
  {
    q: 'What is the demarc?',
    options: { A: 'Where the provider\'s responsibility ends', B: 'The hot aisle behind each row of racks', C: 'The 80% continuous limit on a circuit', D: 'A type of connector used on fiber patch cords' },
    answer: 'A',
    explain: {
      A: 'Correct. Everything on the building side is the organisation\'s to fix.',
      B: 'Aisles are about airflow.',
      C: 'That\'s the continuous-load rule.',
      D: 'Fiber connectors are LC, SC, and so on.',
    },
    page: 'mdf-idf',
  },
  {
    q: 'What is the maximum length of horizontal solid copper cable in the walls in a standard link?',
    options: { A: '100 m', B: '55 m', C: '90 m', D: '300 m' },
    answer: 'C',
    explain: {
      A: '100 m is the whole link, including about 10 m of patch cords.',
      B: '55 m is a 10GBASE-T limit on Cat 6, not the horizontal rule.',
      C: 'Correct. 90 m in the walls plus up to 10 m of cords.',
      D: 'That\'s a multimode fiber distance, not copper.',
    },
    page: 'mdf-idf',
  },
  {
    q: 'A 42U rack is about how tall in usable mounting space?',
    options: { A: '42 inches', B: '73.5 inches', C: '19 inches', D: '100.5 inches' },
    answer: 'B',
    explain: {
      A: 'U isn\'t inches; 1U is 1.75 inches.',
      B: 'Correct. 42 × 1.75 = 73.5 inches (about 1.87 m).',
      C: '19 inches is the width.',
      D: 'That\'s far taller than a standard rack.',
    },
    page: 'racks',
  },
  {
    q: 'Which should go at the bottom of a rack?',
    options: { A: 'The copper patch panels', B: 'The lightest devices', C: 'The fiber distribution panels', D: 'Heavy items like the UPS' },
    answer: 'D',
    explain: {
      A: 'Patch panels are light and usually near the switches.',
      B: 'Light items can go higher up.',
      C: 'FDPs are light; they go where cabling is convenient.',
      D: 'Correct. Heavy items low keep the rack stable.',
    },
    page: 'racks',
  },
  {
    q: 'In a hot aisle / cold aisle layout, where does equipment take in air?',
    options: { A: 'From the hot aisle', B: 'From the cold aisle', C: 'From above the rack', D: 'From whichever side the ports are on' },
    answer: 'B',
    explain: {
      A: 'The hot aisle collects exhaust.',
      B: 'Correct. Equipment breathes in from the cold aisle and out to the hot aisle.',
      C: 'Rack equipment breathes front to back, back to front, or occasionally side to side, but not from above.',
      D: 'Port side varies; airflow must match the cold aisle regardless.',
    },
    page: 'airflow',
  },
  {
    q: 'A port-side intake switch is mounted with its ports facing the hot aisle. What happens?',
    options: { A: 'It works normally, as designed', B: 'It cools itself better than before', C: 'It breathes hot exhaust and runs hot', D: 'Its ports stop passing any traffic' },
    answer: 'C',
    explain: {
      A: 'The airflow direction is wrong for this mounting.',
      B: 'It takes in the hottest air in the room.',
      C: 'Correct. It should have been the port-side exhaust model.',
      D: 'The ports still work; the switch just overheats.',
    },
    page: 'airflow',
  },
  {
    q: 'What tool terminates a horizontal cable on the back of a copper patch panel?',
    options: { A: 'A punch-down tool', B: 'A fusion splicer', C: 'A cable tester', D: 'A crimper for RJ45 plugs' },
    answer: 'A',
    explain: {
      A: 'Correct. Each wire is pressed into the panel\'s 110 contacts.',
      B: 'Fusion splicers join fiber.',
      C: 'A tester checks the result but doesn\'t terminate.',
      D: 'Crimpers make plugs for patch cords, not panel terminations.',
    },
    page: 'cabling',
  },
  {
    q: 'A fiber link from the IDF shows high loss after someone reconnected a patch cord. What is a common cause to check first?',
    options: { A: 'An overloaded PDU', B: 'A rack that\'s too short', C: 'A dirty connector end-face', D: 'Humidity at about 50%' },
    answer: 'C',
    explain: {
      A: 'Power doesn\'t affect optical loss.',
      B: 'Rack height doesn\'t affect light.',
      C: 'Correct. Dust on a fiber end-face is a very common cause; inspect and clean before mating.',
      D: '50% is a normal humidity.',
    },
    page: 'cabling',
  },
  {
    type: 'multi',
    q: 'Which TWO protect the MDF without creating a new problem?',
    options: { A: 'Badge access that logs entry', B: 'A shared door key with no record of holders', C: 'Lockable cabinets with perforated doors', D: 'A cabinet with solid, sealed doors' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. Logged badge access shows who entered and when.',
      B: 'A shared key leaves no record of who entered.',
      C: 'Correct. Cabinets add a second lock while letting air flow.',
      D: 'Solid doors trap heat; perforated doors give the same lock without that.',
    },
    page: 'lockable',
  },
  {
    q: 'Which UPS type adds automatic voltage regulation but still switches to battery during an outage?',
    options: { A: 'Standby', B: 'Online double conversion', C: 'Line-interactive', D: 'A generator' },
    answer: 'C',
    explain: {
      A: 'Standby has no voltage regulation.',
      B: 'Online never switches; it always runs from the inverter.',
      C: 'Correct. It corrects low and high voltage without the battery, and uses the battery in an outage.',
      D: 'A generator isn\'t a UPS.',
    },
    page: 'ups',
  },
  {
    q: 'What is a UPS mainly for during a long power cut?',
    options: { A: 'Bridging to a generator or a shutdown', B: 'Running the whole building for days', C: 'Raising the voltage on every circuit', D: 'Cooling the room while the AC is off' },
    answer: 'A',
    explain: {
      A: 'Correct. Batteries last minutes; a generator or an orderly shutdown follows.',
      B: 'UPS batteries last minutes, not days.',
      C: 'Regulation keeps voltage normal; it doesn\'t raise it on purpose.',
      D: 'A UPS doesn\'t cool anything.',
    },
    page: 'ups',
  },
  {
    q: 'Why does a UPS\'s runtime get shorter as more equipment is plugged in?',
    options: { A: 'The battery\'s VA rating drops as load rises', B: 'The power factor rises as devices are added', C: 'Extra devices block the UPS\'s cooling vents', D: 'More load drains the battery faster' },
    answer: 'D',
    explain: {
      A: 'The rating doesn\'t change with load.',
      B: 'Power factor isn\'t what shortens runtime.',
      C: 'Vents aren\'t the issue.',
      D: 'Correct. The same battery energy supplies a bigger load for less time.',
    },
    page: 'ups',
  },
  {
    q: 'Which PDU lets you power-cycle one frozen device from home?',
    options: { A: 'Basic', B: 'Switched', C: 'Metered', D: 'Any PDU with more outlets' },
    answer: 'B',
    explain: {
      A: 'A basic PDU only provides outlets.',
      B: 'Correct. Switched PDUs control each outlet remotely.',
      C: 'Metered PDUs show the load but can\'t switch outlets.',
      D: 'Outlet count doesn\'t add remote control.',
    },
    page: 'power',
  },
  {
    q: 'A rack draws 2,400 W. Why does moving it from 120 V to 208 V help?',
    options: { A: 'It halves the heat the equipment produces', B: 'It removes the need for a UPS in the rack', C: 'It draws fewer amps for the same watts', D: 'It doubles the rating of the circuit breaker' },
    answer: 'C',
    explain: {
      A: 'The same watts produce the same heat.',
      B: 'A UPS is still needed for outages.',
      C: 'Correct. 2,400 ÷ 208 ≈ 11.5 A instead of 20 A.',
      D: 'The breaker rating doesn\'t change with voltage.',
    },
    page: 'power',
  },
  {
    q: 'What is the continuous-load limit on a 20 A circuit?',
    options: { A: '16 A', B: '20 A', C: '24 A', D: '12 A' },
    answer: 'A',
    explain: {
      A: 'Correct. 80% of 20 A is 16 A.',
      B: 'That\'s the breaker rating; continuous load must stay below it.',
      C: 'That\'s above the rating.',
      D: 'That\'s the limit for a 15 A circuit.',
    },
    page: 'power',
  },
  {
    q: 'About how much heat does a 1,000 W load add to a room?',
    options: { A: '100 BTU/h', B: '1,000 BTU/h', C: '34,120 BTU/h', D: '3,412 BTU/h' },
    answer: 'D',
    explain: {
      A: 'Far too low.',
      B: 'Watts and BTU/h aren\'t one to one.',
      C: 'That\'s ten times too much.',
      D: 'Correct. 1 W ≈ 3.412 BTU/h, so 1,000 W ≈ 3,412 BTU/h.',
    },
    page: 'power',
  },
  {
    q: 'What intake temperature range is widely recommended for equipment rooms?',
    options: { A: 'About 5–10 °C', B: 'About 18–27 °C', C: 'About 30–40 °C', D: 'Any temperature below 50 °C' },
    answer: 'B',
    explain: {
      A: 'Colder than needed, and wastes cooling.',
      B: 'Correct. About 18–27 °C (64–81 °F) at the intake.',
      C: 'Too hot for long-term reliability.',
      D: 'Equipment would throttle or shut down well before that.',
    },
    page: 'environment',
  },
  {
    q: 'Winter arrives and technicians report static shocks when touching racks. What should be adjusted?',
    options: { A: 'Raise the humidity', B: 'Lower the temperature', C: 'Add a second UPS', D: 'Install pre-action sprinklers' },
    answer: 'A',
    explain: {
      A: 'Correct. Dry winter air causes static; bring humidity back toward the middle range.',
      B: 'Temperature isn\'t the cause of static shocks.',
      C: 'Power protection doesn\'t affect static.',
      D: 'Sprinklers are for fire.',
    },
    page: 'environment',
  },
  {
    q: 'Why is a dry-pipe sprinkler system used in some spaces?',
    options: { A: 'It needs two triggers before releasing water', B: 'It uses gas instead of water', C: 'It opens every head at once', D: 'Its pipes won\'t freeze in unheated areas' },
    answer: 'D',
    explain: {
      A: 'That describes pre-action.',
      B: 'That describes clean agents.',
      C: 'That describes deluge.',
      D: 'Correct. Pressurised air fills the pipes until a head opens.',
    },
    page: 'fire',
  },
  {
    q: 'Why is a CO₂ total-flooding system kept out of rooms where people work?',
    options: { A: 'It damages the ozone layer like halon does', B: 'It leaves a heavy residue on the equipment', C: 'It harms people at fire-fighting levels', D: 'It only puts out fires in paper and wood' },
    answer: 'C',
    explain: {
      A: 'That\'s why halon was phased out.',
      B: 'CO₂ leaves no residue.',
      C: 'Correct. The concentration needed to stop a fire can harm people.',
      D: 'CO₂ works on electrical fires.',
    },
    page: 'fire',
  },
  {
    type: 'matching',
    q: 'Match each situation to the best fix.',
    terms: ['Ports face the hot aisle', 'Short outages reboot the closet', 'Wall jacks 130 m from the MDF', 'Fire protection without water'],
    defs: ['Port-side exhaust switch', 'Add a UPS', 'Add an IDF', 'Clean-agent system'],
    why: 'Airflow must match mounting, a UPS bridges outages, the 90 m limit calls for a closer closet, and clean agents avoid water.',
    page: 'compare',
  },
]
