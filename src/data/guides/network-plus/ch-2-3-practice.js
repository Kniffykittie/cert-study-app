// Practice for chapter 2.3 (Wireless Devices and Technologies). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'Which three 2.4 GHz channels don\'t overlap each other in the U.S.?',
    options: { A: '1, 2, 3', B: '1, 6, 11', C: '2, 4, 6', D: '3, 8, 13' },
    answer: 'B',
    explain: {
      A: 'Neighbouring channels are only 5 MHz apart and overlap almost completely.',
      B: 'Correct. They are five channels apart, so their 20 MHz signals don\'t overlap.',
      C: 'Two channels apart still overlap heavily.',
      D: 'Channel 13 isn\'t allowed for normal Wi-Fi in the U.S.',
    },
    page: 'channels',
  },
  {
    q: 'What does a BSSID identify?',
    options: { A: 'The network name people see', B: 'The password for the network', C: 'One AP radio serving one SSID', D: 'The country the AP is set for' },
    answer: 'C',
    explain: {
      A: 'That\'s the SSID.',
      B: 'The BSSID is an address, not a secret.',
      C: 'Correct. It\'s a MAC-style address for one basic service set: one AP radio and its clients.',
      D: 'That\'s the regulatory domain or country code.',
    },
    page: 'ssid',
  },
  {
    q: 'A business wants each employee to log in to Wi-Fi with their own username and password. Which authentication fits?',
    options: { A: 'Enterprise with 802.1X and RADIUS', B: 'A pre-shared key on every AP', C: 'A hidden SSID', D: 'An open network with no password' },
    answer: 'A',
    explain: {
      A: 'Correct. 802.1X checks each person\'s own credentials against a RADIUS server.',
      B: 'A pre-shared key is one passphrase shared by everyone.',
      C: 'Hiding the name doesn\'t authenticate anyone.',
      D: 'An open network checks nobody.',
    },
    page: 'authentication',
  },
  {
    q: 'Which antenna suits an AP mounted in the middle of a room\'s ceiling?',
    options: { A: 'A parabolic dish', B: 'A Yagi', C: 'A patch antenna on a wall', D: 'Omnidirectional' },
    answer: 'D',
    explain: {
      A: 'A dish sends a narrow beam to one distant point.',
      B: 'A Yagi focuses in one direction.',
      C: 'A patch covers a fan in one direction from a wall.',
      D: 'Correct. An omnidirectional antenna covers all around the AP.',
    },
    page: 'antennas',
  },
  {
    q: 'What does a wireless LAN controller do for lightweight APs?',
    options: { A: 'It replaces the APs\' radios with its own', B: 'It configures and manages them centrally', C: 'It encrypts all traffic on the wired backbone', D: 'It works only for ad hoc networks' },
    answer: 'B',
    explain: {
      A: 'The APs still do the radio work.',
      B: 'Correct. The controller pushes configuration and manages channels, power, and roaming.',
      C: 'Controllers manage Wi-Fi; they don\'t encrypt the wired network.',
      D: 'Ad hoc networks have no APs at all.',
    },
    page: 'ap-types',
  },
]

export const CHECKS = {
  'wireless-basics': [
    {
      q: 'Why is Wi-Fi half duplex?',
      options: { A: 'Access points have only a single antenna to share', B: 'Devices on a channel share the air and take turns', C: 'Encryption makes each frame wait for the one before', D: 'Wi-Fi uses copper wiring inside the access point' },
      answer: 'B',
      explain: {
        A: 'Many APs have several antennas and are still half duplex on each channel.',
        B: 'Correct. Only one device on a channel can transmit at a time, so they listen and take turns (CSMA/CA).',
        C: 'Encryption doesn\'t change duplex.',
        D: 'The radio side has nothing to do with copper.',
      },
    },
    {
      q: 'Two access points sit side by side. When can they both transmit at the same moment without interfering?',
      options: { A: 'When they broadcast exactly the same SSID name', B: 'When they share one channel between the two of them', C: 'When they use separate, non-overlapping channels', D: 'When they use the same WPA2 password on both' },
      answer: 'C',
      explain: {
        A: 'The name doesn\'t affect the radio.',
        B: 'On one channel they must take turns.',
        C: 'Correct. On separate, non-overlapping channels they don\'t hear each other.',
        D: 'Security settings don\'t affect airtime.',
      },
    },
  ],
  bands: [
    {
      q: 'A warehouse needs Wi-Fi to reach through shelving and walls to the far end. Which band gives the longest range?',
      options: { A: '2.4 GHz', B: '5 GHz', C: '6 GHz', D: 'All three reach equally far' },
      answer: 'A',
      explain: {
        A: 'Correct. Lower frequencies travel farther and pass through obstacles better.',
        B: '5 GHz fades faster than 2.4 GHz.',
        C: '6 GHz has the shortest range of the three.',
        D: 'Range falls as frequency rises.',
      },
    },
    {
      q: 'Dual-band laptops keep joining the crowded 2.4 GHz band even though 5 GHz is available. Which feature should be turned on?',
      options: { A: 'DFS', B: 'A hidden SSID', C: 'Client isolation', D: 'Band steering' },
      answer: 'D',
      explain: {
        A: 'DFS is about radar on 5 GHz channels.',
        B: 'Hiding the name doesn\'t move devices between bands.',
        C: 'Client isolation stops devices reaching each other.',
        D: 'Correct. Band steering nudges dual-band devices to 5 GHz.',
      },
    },
    {
      q: 'Which statement about 6 GHz is true?',
      options: { A: 'Any 802.11n device can connect to it on 6 GHz', B: 'It needs WPA3 (or Enhanced Open) and Wi-Fi 6E/7 devices', C: 'It has fewer usable channels than the 2.4 GHz band', D: 'It reaches farther through walls than the 5 GHz band does' },
      answer: 'B',
      explain: {
        A: '802.11n devices support 2.4 and 5 GHz only.',
        B: 'Correct. Only Wi-Fi 6E/7 devices use it, and WPA2 isn\'t allowed there; open networks must use Enhanced Open.',
        C: 'It has the most channels: up to 59 at 20 MHz in the U.S.',
        D: 'It has the shortest range.',
      },
    },
  ],
  channels: [
    {
      q: 'Two nearby APs use channels 1 and 3. What is the result?',
      options: { A: 'They take turns as if they were one AP', B: 'Nothing; any two different channels are fine', C: 'Their signals overlap and interfere', D: 'One AP automatically switches off' },
      answer: 'C',
      explain: {
        A: 'Taking turns happens on the same channel.',
        B: 'Channels must be at least five apart to avoid overlap.',
        C: 'Correct. Adjacent-channel interference: they can\'t decode each other, so they don\'t wait, and frames are corrupted and resent.',
        D: 'APs don\'t switch off because of overlap.',
      },
    },
    {
      q: 'A hospital floor with 20 APs sets every AP to 160 MHz on 5 GHz. What is the likely problem?',
      options: { A: 'Neighbouring APs must share the few wide channels', B: 'Older phones can no longer see the 2.4 GHz network', C: 'DFS radar checks are switched off at 160 MHz width', D: 'The APs lose their BSSIDs and stop broadcasting' },
      answer: 'A',
      explain: {
        A: 'Correct. Only two or three 160 MHz channels exist, so neighbouring APs end up sharing airtime.',
        B: 'Channel width on 5 GHz doesn\'t affect 2.4 GHz.',
        C: 'Wide channels often include DFS channels; DFS isn\'t switched off.',
        D: 'BSSIDs don\'t depend on channel width.',
      },
    },
  ],
  regulatory: [
    {
      q: 'Which two features did 802.11h add for 5 GHz?',
      options: { A: 'Simultaneous authentication of equals and protected frames', B: 'The CAPWAP tunnel and the split-MAC architecture', C: 'Band steering and fast roaming between access points', D: 'Dynamic frequency selection and transmit power control' },
      answer: 'D',
      explain: {
        A: 'Those are WPA3 features.',
        B: 'Those belong to lightweight APs and controllers.',
        C: 'Neither is part of 802.11h.',
        D: 'Correct. DFS avoids radar, and TPC lowers power when it can.',
      },
    },
    {
      q: 'An AP near an airport logs "radar detected" and moves its clients to another channel. What should you do?',
      options: { A: 'Raise the AP\'s transmit power so it can push past the radar', B: 'This is normal DFS; if the drops matter, use non-DFS channels', C: 'Set the AP to a country that has no radar rules at all', D: 'Replace the AP, because leaving a channel means it is faulty' },
      answer: 'B',
      explain: {
        A: 'More power doesn\'t help; DFS must leave a channel when radar appears, whatever the power.',
        B: 'Correct. DFS is working as designed; using non-DFS channels avoids the moves.',
        C: 'Setting the wrong country breaks the rules and may stop clients connecting.',
        D: 'Leaving the channel is required behaviour, not a fault.',
      },
    },
  ],
  ssid: [
    {
      q: 'A phone walks from one AP to another without changing networks. What stays the same, and what changes?',
      options: { A: 'The BSSID stays; the ESSID changes', B: 'The ESSID stays; the BSSID changes', C: 'Both stay the same', D: 'Both change' },
      answer: 'B',
      explain: {
        A: 'The BSSID belongs to one AP radio, so it changes when the phone moves.',
        B: 'Correct. The network name (ESSID) is shared; each AP radio has its own BSSID.',
        C: 'The phone joins a different AP radio, so the BSSID changes.',
        D: 'The network name stays the same, which is the point of an ESS.',
      },
    },
    {
      q: 'Why doesn\'t hiding the SSID protect a network?',
      options: { A: 'Hidden SSIDs turn off the network\'s encryption', B: 'Hidden SSIDs only work on the 2.4 GHz band', C: 'The name still appears when devices connect', D: 'Hiding the SSID changes the AP\'s BSSID each day' },
      answer: 'C',
      explain: {
        A: 'Hiding the name doesn\'t change encryption.',
        B: 'Hidden SSIDs work on any band.',
        C: 'Correct. Devices send the name when joining, so a capture tool reveals it.',
        D: 'The BSSID isn\'t affected.',
      },
    },
  ],
  'network-types': [
    {
      q: 'Two buildings 800 m apart across a river need one network. Cabling isn\'t possible. Which wireless type fits?',
      options: { A: 'Point to point with directional antennas', B: 'Ad hoc between a laptop in each building', C: 'A captive portal at each building\'s entrance', D: 'An omnidirectional AP in each building' },
      answer: 'A',
      explain: {
        A: 'Correct. A bridged pair of directional antennas links the two sites.',
        B: 'Ad hoc connects devices, not buildings\' networks.',
        C: 'A portal controls guest access.',
        D: 'Omnidirectional APs spread signal everywhere and won\'t reach 800 m reliably.',
      },
    },
    {
      q: 'What is the main trade-off of a mesh network?',
      options: { A: 'It needs a network cable run to every AP', B: 'It works only in ad hoc mode', C: 'It can\'t use encryption', D: 'Each wireless hop lowers throughput' },
      answer: 'D',
      explain: {
        A: 'Only the root APs need cables; that\'s the point of mesh.',
        B: 'Mesh APs serve normal clients in infrastructure mode.',
        C: 'Mesh networks use normal Wi-Fi security.',
        D: 'Correct. Relaying uses airtime at every hop.',
      },
    },
  ],
  antennas: [
    {
      q: 'What does a higher-gain omnidirectional antenna do?',
      options: { A: 'Doubles the AP\'s transmit power on every channel', B: 'Reaches farther sideways but less above and below', C: 'Turns the AP into a point-to-point bridge', D: 'Adds more channels for neighbouring APs to use' },
      answer: 'B',
      explain: {
        A: 'Antennas shape energy; they don\'t create it.',
        B: 'Correct. The doughnut gets flatter.',
        C: 'It is still omnidirectional.',
        D: 'Antennas don\'t change the channels available.',
      },
    },
    {
      q: 'An AP at one end of a 40 m corridor must cover the whole corridor. Which antenna fits best?',
      options: { A: 'An omnidirectional antenna on the AP', B: 'None; a corridor that long needs mesh APs', C: 'A patch antenna pointed down the corridor', D: 'A hidden SSID so only staff can find it' },
      answer: 'C',
      explain: {
        A: 'Half the energy would go into the wall behind the AP.',
        B: 'One AP with the right antenna can do it.',
        C: 'Correct. A directional antenna (a Yagi would also work) sends the signal along the corridor.',
        D: 'That\'s not an antenna.',
      },
    },
  ],
  encryption: [
    {
      q: 'What weakness of WPA2-Personal does WPA3\'s SAE fix?',
      options: { A: 'Offline password guessing from a captured handshake', B: 'WPA2 sends every frame without any encryption', C: 'The need for a RADIUS server in every home', D: 'Its limit of one network name on each access point' },
      answer: 'A',
      explain: {
        A: 'Correct. With SAE, each guess needs a live exchange with the AP.',
        B: 'WPA2 encrypts with AES.',
        C: 'Personal mode doesn\'t use RADIUS.',
        D: 'APs can broadcast several SSIDs with either standard.',
      },
    },
    {
      q: 'An old card reader supports only WPA2, but new tablets support WPA3. How can both use one network name while you migrate?',
      options: { A: 'Switch everything to WEP', B: 'Use an open network instead', C: 'Hide the SSID from old devices', D: 'WPA2/WPA3 transition mode' },
      answer: 'D',
      explain: {
        A: 'WEP is broken and obsolete.',
        B: 'An open network gives up encryption.',
        C: 'Hiding the name changes nothing about security.',
        D: 'Correct. Transition mode accepts both while you migrate.',
      },
    },
  ],
  authentication: [
    {
      type: 'matching',
      q: 'Match each 802.1X role to who plays it on a Wi-Fi network.',
      terms: ['Supplicant', 'Authenticator', 'Authentication server'],
      defs: ['The laptop or phone', 'The AP or controller', 'The RADIUS server'],
      why: 'The device asks, the AP or controller blocks everything but the login until the RADIUS server says accept.',
    },
    {
      q: 'An employee leaves. Which setup lets IT remove only that person\'s Wi-Fi access?',
      options: { A: 'WPA2-Personal with one passphrase', B: 'An open network with a captive portal', C: 'WPA2-Enterprise with 802.1X', D: 'WPA3-Personal with SAE' },
      answer: 'C',
      explain: {
        A: 'Everyone shares the passphrase, so it must change for everyone.',
        B: 'A portal doesn\'t give staff individual accounts on a secure network.',
        C: 'Correct. Disable the one account, and the next login is rejected.',
        D: 'Personal mode still uses one shared password.',
      },
    },
  ],
  guest: [
    {
      q: 'Which setting keeps waiting-room guests away from the clinic\'s records server?',
      options: { A: 'A captive portal page with terms of use', B: 'A guest VLAN with an ACL blocking internal addresses', C: 'A higher-gain antenna aimed away from the records server', D: 'Band steering to keep guests on 2.4 GHz' },
      answer: 'B',
      explain: {
        A: 'A portal controls admission, not where devices can go afterwards.',
        B: 'Correct. The guest VLAN plus an ACL allows the internet and blocks internal ranges.',
        C: 'Antennas shape coverage.',
        D: 'Band steering chooses a band.',
      },
    },
    {
      q: 'What does a captive portal NOT provide?',
      options: { A: 'A page showing the terms of use', B: 'A way to approve each device', C: 'Encryption of the guests\' traffic', D: 'Time limits on each device\'s access' },
      answer: 'C',
      explain: {
        A: 'Showing terms is a portal\'s main job.',
        B: 'Portals approve devices, usually by MAC address.',
        C: 'Correct. On an open SSID the frames are unencrypted; add Enhanced Open or a passphrase.',
        D: 'Portals often approve devices for a set time.',
      },
    },
  ],
  'ap-types': [
    {
      q: 'Which ports does CAPWAP use between a lightweight AP and its controller?',
      options: { A: 'TCP 22 and 23', B: 'UDP 1812 and 1813', C: 'TCP 179', D: 'UDP 5246 and 5247' },
      answer: 'D',
      explain: {
        A: 'Those are SSH and Telnet.',
        B: 'Those are RADIUS authentication and accounting.',
        C: 'That is BGP.',
        D: 'Correct. 5246 carries control, 5247 carries data.',
      },
    },
    {
      type: 'ordering',
      q: 'Put a lightweight AP\'s start-up in order.',
      items: ['Gets an IP address by DHCP', 'Finds a controller', 'Joins it over a secured CAPWAP tunnel', 'Downloads its configuration'],
      why: 'It needs an address before it can look for a controller, a controller before it can join, and the tunnel to receive its settings (and, if needed, new software).',
    },
  ],
  compare: [
    {
      q: 'WPA3-Enterprise combines two independent choices. Which two?',
      options: { A: 'Security generation and login method', B: 'Radio band and channel number on each AP', C: 'SSID and BSSID', D: 'DFS and transmit power control' },
      answer: 'A',
      explain: {
        A: 'Correct. WPA3 is the encryption generation; Enterprise (802.1X) is the login method.',
        B: 'Band and channel are radio choices, not security settings.',
        C: 'Those identify networks and AP radios.',
        D: 'Those are the two parts of 802.11h.',
      },
    },
    {
      q: 'Band steering vs roaming: which describes roaming?',
      options: { A: 'Choosing 5 GHz instead of 2.4 GHz on one AP', B: 'Hiding the SSID while travelling between sites', C: 'Moving from one AP to another on the same ESSID', D: 'Changing the AP\'s country code when abroad' },
      answer: 'C',
      explain: {
        A: 'That\'s band steering.',
        B: 'Hiding the SSID is unrelated.',
        C: 'Correct. Roaming moves between BSSIDs of one ESS.',
        D: 'Country codes are about regulations.',
      },
    },
  ],
}

export const QUIZ = [
  {
    q: 'Ten laptops connect to one AP on one channel. Why does each get only part of the channel\'s speed?',
    options: { A: 'The AP limits each laptop to a tenth by default', B: 'They share the air and take turns transmitting', C: 'Each laptop uses a different band', D: 'Encryption divides the speed by the number of users' },
    answer: 'B',
    explain: {
      A: 'There is no such default; the sharing comes from the radio itself.',
      B: 'Correct. Wi-Fi is half duplex: one transmitter per channel at a time.',
      C: 'They are on the same channel, so the same band.',
      D: 'Encryption overhead is small and doesn\'t depend on user count.',
    },
    page: 'wireless-basics',
  },
  {
    q: 'Why is adjacent-channel interference worse than co-channel interference?',
    options: { A: 'APs on adjacent channels always transmit at higher power', B: 'Overlapping APs can\'t decode each other, so they don\'t take turns', C: 'Co-channel APs are always placed farther apart than adjacent ones', D: 'Adjacent channels switch off the encryption between the two APs' },
    answer: 'B',
    explain: {
      A: 'Power isn\'t the reason.',
      B: 'Correct. Same-channel APs take turns; overlapping ones talk over each other.',
      C: 'Placement varies; the difference is whether the APs can decode each other.',
      D: 'Interference doesn\'t affect encryption settings.',
    },
    page: 'channels',
  },
  {
    q: 'Which band has the most channels and is open only to Wi-Fi 6E and Wi-Fi 7 devices?',
    options: { A: '2.4 GHz', B: '5 GHz', C: '900 MHz', D: '6 GHz' },
    answer: 'D',
    explain: {
      A: '2.4 GHz has only three non-overlapping channels in the U.S.',
      B: '5 GHz has many channels but is open to older devices too.',
      C: '900 MHz isn\'t one of the Wi-Fi bands in this objective.',
      D: 'Correct. 6 GHz has up to 59 channels at 20 MHz in the U.S.',
    },
    page: 'bands',
  },
  {
    q: 'How does a dual-band AP steer a dual-band phone to 5 GHz?',
    options: { A: 'It delays its 2.4 GHz replies to a device it has heard on 5 GHz', B: 'It hides the 2.4 GHz SSID from every device that connects', C: 'It sets a different password on each band so phones pick 5 GHz', D: 'It turns the 2.4 GHz radio off whenever a phone is nearby' },
    answer: 'A',
    explain: {
      A: 'Correct. The phone hears the 5 GHz answer first and connects there.',
      B: 'Hiding the SSID would cut off 2.4-only devices and isn\'t how steering works.',
      C: 'Steering needs the same name and security on both bands.',
      D: 'Older devices still need 2.4 GHz.',
    },
    page: 'bands',
  },
  {
    q: 'A 5 GHz AP takes about a minute to start transmitting after a reboot. Which feature explains the wait?',
    options: { A: 'Band steering waiting to see which band clients use', B: 'WPA3 transition mode negotiating keys with old devices', C: 'Dynamic frequency selection listening for radar', D: 'Client isolation checking each guest device first' },
    answer: 'C',
    explain: {
      A: 'Band steering doesn\'t delay start-up.',
      B: 'Transition mode affects security, not start-up time.',
      C: 'Correct. On DFS channels the AP must listen for radar before transmitting, usually 60 seconds (some weather-radar channels need 10 minutes).',
      D: 'Client isolation blocks guest-to-guest traffic.',
    },
    page: 'regulatory',
  },
  {
    q: 'Which setting decides the allowed channels and maximum power for an AP?',
    options: { A: 'Its country code, which selects the regulatory domain', B: 'Its SSID, the name it broadcasts', C: 'Its BSSID, the address of each radio', D: 'Its channel width, set separately for each of its radios' },
    answer: 'A',
    explain: {
      A: 'Correct. Each regulatory domain sets channels, power, and duties such as DFS.',
      B: 'The SSID is only the name.',
      C: 'The BSSID is an identifier.',
      D: 'Width is chosen within what the rules allow.',
    },
    page: 'regulatory',
  },
  {
    q: 'An AP broadcasts two SSIDs on each of its two radios. How many BSSIDs does it have?',
    options: { A: '1', B: '2', C: '4', D: '8' },
    answer: 'C',
    explain: {
      A: 'Each SSID on each radio needs its own BSSID.',
      B: 'That would cover one radio only.',
      C: 'Correct. Two SSIDs × two radios = four BSSIDs.',
      D: 'That counts each one twice.',
    },
    page: 'ssid',
  },
  {
    q: 'In which network type do all client frames pass through an access point?',
    options: { A: 'Ad hoc', B: 'Infrastructure', C: 'Independent BSS', D: 'Peer-to-peer between two laptops' },
    answer: 'B',
    explain: {
      A: 'Ad hoc devices talk directly.',
      B: 'Correct. In infrastructure mode, everything goes through the AP.',
      C: 'An IBSS is the formal name for ad hoc.',
      D: 'Peer-to-peer laptops talk directly, like ad hoc.',
    },
    page: 'network-types',
  },
  {
    q: 'A farm wants Wi-Fi in three barns. Only the farmhouse has a network cable. Which design fits?',
    options: { A: 'Ad hoc laptops in each barn', B: 'A captive portal in the farmhouse', C: 'One omnidirectional AP with a very high-gain antenna', D: 'Mesh APs relaying to a root AP cabled in the farmhouse' },
    answer: 'D',
    explain: {
      A: 'Ad hoc doesn\'t provide network coverage.',
      B: 'A portal controls access, not coverage.',
      C: 'A flatter doughnut won\'t reliably cover three separate buildings.',
      D: 'Correct. Mesh APs carry traffic wirelessly back to the cabled root.',
    },
    page: 'network-types',
  },
  {
    q: 'Two buildings are joined by a point-to-point wireless link, but the signal is far weaker than expected even though the dishes are aimed correctly. What should you check?',
    options: { A: 'That both antennas have the same polarization', B: 'That both buildings broadcast the same SSID name', C: 'That band steering is turned on at both ends', D: 'That the captive portal is off' },
    answer: 'A',
    explain: {
      A: 'Correct. One vertical and one horizontal antenna lose most of the signal.',
      B: 'A bridge link doesn\'t depend on a client SSID name.',
      C: 'Band steering is for clients choosing a band.',
      D: 'Portals don\'t affect signal strength.',
    },
    page: 'antennas',
  },
  {
    q: 'Which antenna type gives the narrowest, longest-reaching beam?',
    options: { A: 'Omnidirectional', B: 'Patch', C: 'Parabolic dish', D: 'A dipole' },
    answer: 'C',
    explain: {
      A: 'Omnidirectional covers 360°.',
      B: 'A patch covers a wide fan.',
      C: 'Correct. A dish focuses the energy into a very narrow beam.',
      D: 'A dipole is omnidirectional.',
    },
    page: 'antennas',
  },
  {
    type: 'multi',
    q: 'Which TWO are features of WPA3?',
    options: { A: 'SAE instead of WPA2-Personal\'s pre-shared key exchange', B: 'TKIP encryption', C: 'Required protected management frames', D: 'A hidden SSID' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. SAE stops offline password guessing.',
      B: 'TKIP is obsolete; WPA3 doesn\'t use it.',
      C: 'Correct. Protected management frames stop forced disconnects.',
      D: 'Hiding the SSID isn\'t a security feature.',
    },
    page: 'encryption',
  },
  {
    q: 'Which encryption does WPA2 use?',
    options: { A: 'RC4 with WEP keys', B: 'AES with CCMP', C: 'TKIP only', D: 'No encryption; it only authenticates' },
    answer: 'B',
    explain: {
      A: 'That\'s WEP, which is broken.',
      B: 'Correct. WPA2 is based on 802.11i and uses AES-CCMP.',
      C: 'TKIP was the stopgap in the original WPA.',
      D: 'WPA2 encrypts every frame.',
    },
    page: 'encryption',
  },
  {
    q: 'In 802.1X, what does the access point do while a laptop is logging in?',
    options: { A: 'Checks the password against its own local list of users', B: 'Issues the laptop a new certificate for this session', C: 'Encrypts the RADIUS server\'s user database for safety', D: 'Passes only login messages until the server approves' },
    answer: 'D',
    explain: {
      A: 'Checking credentials is the RADIUS server\'s job.',
      B: 'Certificates are issued in advance, not by the AP.',
      C: 'The AP has no access to the server\'s database.',
      D: 'Correct. As authenticator, it relays EAP and blocks everything else until "accept."',
    },
    page: 'authentication',
  },
  {
    q: 'Which UDP port does RADIUS use for authentication?',
    options: { A: '1812', B: '5246', C: '161', D: '514' },
    answer: 'A',
    explain: {
      A: 'Correct. 1812 is authentication; 1813 is accounting.',
      B: '5246 is CAPWAP control.',
      C: '161 is SNMP.',
      D: '514 is syslog.',
    },
    page: 'authentication',
  },
  {
    q: 'A hotel wants guests to accept terms of use before browsing. Which feature does that?',
    options: { A: 'Band steering', B: 'A captive portal', C: 'WPA2-Enterprise', D: 'DFS radar checks' },
    answer: 'B',
    explain: {
      A: 'Band steering chooses a band.',
      B: 'Correct. The portal page appears before access is granted.',
      C: 'Enterprise needs an account for every guest.',
      D: 'DFS avoids radar.',
    },
    page: 'guest',
  },
  {
    q: 'Which setting stops guests on the same SSID from reaching each other\'s phones?',
    options: { A: 'Client isolation', B: 'A wider channel', C: 'A directional antenna', D: 'Transition mode' },
    answer: 'A',
    explain: {
      A: 'Correct. The AP blocks traffic between wireless clients.',
      B: 'Channel width affects speed.',
      C: 'Antennas shape coverage.',
      D: 'Transition mode mixes WPA2 and WPA3.',
    },
    page: 'guest',
  },
  {
    q: 'A branch office has lightweight APs managed by a controller at headquarters. Local users complain that all their traffic crosses the WAN. Which AP mode fixes this?',
    options: { A: 'Local mode', B: 'Ad hoc mode', C: 'Local switching (FlexConnect)', D: 'Autonomous mode with no controller' },
    answer: 'C',
    explain: {
      A: 'Local mode is what tunnels traffic to the controller.',
      B: 'Ad hoc has no APs.',
      C: 'Correct. FlexConnect keeps central management but switches client traffic locally.',
      D: 'That would give up central management altogether.',
    },
    page: 'ap-types',
  },
  {
    q: 'A small office has one AP and no IT staff. Which AP type is the simplest fit?',
    options: { A: 'Lightweight APs with a pair of controllers', B: 'Mesh APs', C: 'An ad hoc network', D: 'An autonomous AP' },
    answer: 'D',
    explain: {
      A: 'A controller adds cost and complexity that one AP doesn\'t need.',
      B: 'Mesh solves cabling problems across several APs.',
      C: 'Ad hoc doesn\'t connect devices to the wired network.',
      D: 'Correct. One self-contained AP, configured through its web page.',
    },
    page: 'ap-types',
  },
  {
    type: 'matching',
    q: 'Match each need to the best wireless choice.',
    terms: ['Link two buildings', 'Cover a yard with no cabling', 'Per-user staff logins', 'Visitors accept terms first'],
    defs: ['Point-to-point bridge', 'Mesh APs', '802.1X with RADIUS', 'Captive portal'],
    why: 'Directional bridges join sites, mesh covers uncabled areas, Enterprise gives individual logins, and portals gate guests.',
    page: 'compare',
  },
  {
    type: 'ordering',
    q: 'Put the captive portal sequence in order.',
    items: ['The phone joins the guest SSID and gets an address', 'Its test web request is redirected to the portal', 'The guest accepts the terms', 'The network allows that device\'s MAC address'],
    why: 'The phone must be on the network to make a request; the redirect shows the page; acceptance triggers approval.',
    page: 'guest',
  },
  {
    q: 'Why should 2.4 GHz access points stay at 20 MHz channel width?',
    options: { A: '40 MHz channels aren\'t permitted in the U.S. 2.4 GHz band', B: 'Wider channels in 2.4 GHz switch off band steering on the AP', C: 'A 40 MHz channel overlaps two of the three clean channels', D: 'WPA3 only works with 20 MHz channels in the 2.4 GHz band' },
    answer: 'C',
    explain: {
      A: '40 MHz is allowed in 2.4 GHz, just impractical.',
      B: 'Width doesn\'t affect band steering.',
      C: 'Correct. There isn\'t room for wide channels in 2.4 GHz.',
      D: 'WPA3 works at any width.',
    },
    page: 'channels',
  },
  {
    q: 'A survey shows "Brightwater-Staff" from three APs with three different addresses. What are those addresses?',
    options: { A: 'Three SSIDs', B: 'Three BSSIDs in one ESS', C: 'Three regulatory domains', D: 'Three RADIUS servers' },
    answer: 'B',
    explain: {
      A: 'It is one SSID, broadcast by three APs.',
      B: 'Correct. One ESSID; each AP radio has its own BSSID.',
      C: 'Regulatory domains are countries\' rules.',
      D: 'RADIUS servers don\'t appear in a Wi-Fi scan.',
    },
    page: 'ssid',
  },
]
