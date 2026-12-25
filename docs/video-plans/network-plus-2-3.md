# Network+ 2.3 Wireless Devices and Technologies — Part 1 "The air: bands, channels, and names" — video plan

> **As shipped (2026-12-25):** the review panel reworded some beats after this plan was approved. The lesson file is the source of truth for the narration; this plan records the design.

Status: APPROVED 2026-12-24 (v2.1) — plan review panel, two rounds (Review log). The build checks every frame again with the
automated capture lint.

Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-2-2.md (APPROVED v2.2, the newest
two-part plan: format, depth, shared sections) and docs/video-plans/network-plus-2-2b.md (the sibling-part pattern),
docs/video-plans/network-plus-2-1.md. Every lesson in docs/video-review-panel.md, through "Chapter 2.2 (Phase 229)", is
applied up front ("Lessons applied").

Chapter 2.3 is **two videos**: Part 1 "The air: bands, channels, and names" (this file, pages 1–7: wireless-basics,
bands, channels, regulatory, ssid, network-types, antennas) and Part 2 "Locking and running Wi-Fi"
(docs/video-plans/network-plus-2-3b.md, written at the same time by a second planner: pages 8–12: encryption,
authentication, guest, ap-types, compare). **This file also owns the sections both parts share** and puts them FIRST so
the Part 2 planner can match them: the chapter map (`CHAPTER_2_3_MAP`), the learning path (`PATHS['network-plus']['2.3']`),
both parts' class-plan rows, `LAB_DESC_2_3`, the conventions, the shared drawings in np-2-3.js (one props spec each,
Part 2's extension points marked [P2]), the chapter's pronunciation watch-list, and the one list of chapter / lab
conflicts. Anything Part 2 decides differently is reconciled in v1.1 ("Notes for Part 2"), as 2.1 and 2.2 did.

---

## Shared sections for both parts (Part 2 references these)

### Page split (decided by the brief; checked here)
| Part | Pages (page number · section id) | Words (counted by script, scratchpad l23/words.mjs) | Reading time (share of the chapter's 95 min) |
|---|---|---|---|
| 1 "The air: bands, channels, and names" | 1 wireless-basics · 2 bands · 3 channels · 4 regulatory · 5 ssid · 6 network-types · 7 antennas | 510 + 595 + 747 + 481 + 563 + 546 + 451 = **3,893** | 3,893 / 6,944 × 95 ≈ **53 min** (spoken "about fifty-five minutes") |
| 2 "Locking and running Wi-Fi" | 8 encryption · 9 authentication · 10 guest · 11 ap-types · 12 compare | 691 + 651 + 505 + 650 + 554 = **3,051** | 3,051 / 6,944 × 95 ≈ **42 min** |

**Why this split:** it is the series plan's split (docs/network-plus-video-plan.md "### 2.3": "Split: at `encryption`.
The RF and naming layer first, then security and management"), it follows the chapter's own decision table (page 1:
band → channel → rules → name → layout → antennas, then protection → logins → guests → management), and it matches the
labs: **Lab 32 needs only pages 1–7** (SSID / BSSID / ESSID, non-overlapping channels, roaming, bands; its
"autonomous AP" domain tag is a name only, see alignment 6), while **Lab 33** (controller, lightweight APs, CAPWAP) and
**Lab 34** (802.1X + RADIUS, guest VLAN, captive portal) need pages 8–12, so both are Part 2's homework.

### The chapter map (`CHAPTER_2_3_MAP`, exported from ch-2-3-lesson.js, imported by ch-2-3b-lesson.js)
```
export const CHAPTER_2_3_MAP = {
  chapter: 'Chapter 2.3 · Wireless',
  parts: [
    { title: 'The air: bands, channels, and names', short: 'The air', minutes: <recorded>,
      items: ['Sharing the air', 'Bands', 'Channels', 'Rules for the air (DFS)', 'Names: SSID and BSSID', 'Network types', 'Antennas'] },
    { title: 'Locking and running Wi-Fi', short: 'Locking and running Wi-Fi', minutes: <recorded>,
      items: ['Encryption: WPA2 and WPA3', 'Logins: PSK and 802.1X', 'Guest networks', 'Controllers and lightweight APs'] },
  ],
}
```
- **Item order = teaching order = page order** in Part 1 (no video-only reordering). Part 2's four items are in page
  order (8, 9, 10, 11); if Part 2 teaches in another order it says so and v1.1 reorders `peekItemCues` / `nextItemCues`.
- **Lengths (checked by script):** the `chapter` label "Chapter 2.3 · Wireless" is 22 characters. Part 1's card holds 7
  items: desktop 70 + 28 (one title line) + 18 + 7 × 36 = **368 ≤ 372** (the tightest card in any map so far: For the
  build 3). Its title "The air: bands, channels, and names" is 35 characters; teach.js wraps desktop titles at
  `floor(c.w / 12)` = 35 for a 428-wide card, so it stays ONE line; if the built card is narrower than 420 the title
  wraps and the card overflows by 28 units: then `short` titles are not the fix (they are phone-only) and the item
  "Rules for the air (DFS)" becomes "Rules: DFS" and "Names: SSID and BSSID" becomes "SSID and BSSID" so the line pitch can
  drop (CHECK, For the build 3). The longest item "• Names: SSID and BSSID" (23) ≈ 258 units fits on one line. Phone: the
  open card (y 104–484) with a two-line title (wrapText at 34) and items at y 248 + 34 n (the code's baselines, motion M8),
  the last (n = 6) at 452 < 484;
  the other part as a one-line card ("Part 2: Locking and running Wi-Fi", 33 characters ≈ 350 units, inside the ≈ 468
  card; "Part 1: The air", 15).
- **The same map mechanics in both parts (2.1 / 2.2's):** `here` on the opening word, `minutesCue`, `previewCue` (this
  part's items at 35%), `itemCues` in item order, `peekCues` + `peekItemCues` for the other part (phone: the named part's
  card opens, the 1.4 swap), `peekEndCue`; closing scenes `doneCues`, `moveCue`, `nextItemCues`. Part 2's items brighten
  on Part 1's map b0 «encryption», «logins», «guest», «controllers» (peekItemCues) and on next b1 «Encryption», «logins»,
  «guest», «controllers» (nextItemCues). Part 2's own map lights them on its own words and puts recap chips on Part 1's
  card (Part 2's R1, adopted: '1 · 6 · 11' «eleven», 'DFS: radar' «radar», 'ESSID ≠ BSSID' «BSSIDs», on its map b0 words;
  with seven Part 1 items the chips replace the card's last lines in turn on desktop too, teach.js's `recaps` fold rule).

### The learning path (lessons.js `PATHS['network-plus']['2.3']`; the same block in both files)
Shape = 2.1's and 2.2's (video → pages → one lab → video → pages → two labs → quiz):
```
'2.3': [
  { kind: 'video', part: 1 },
  { kind: 'pages', from: 1, to: 7 },
  { kind: 'labs', ids: ['ch2-3-two-aps-one-network'] },
  { kind: 'video', part: 2 },
  { kind: 'pages', from: 8, to: 12 },
  { kind: 'labs', ids: ['ch2-3-controller-takes-over', 'ch2-3-logins-and-guests'] },
  { kind: 'quiz' },
],
```
`classPlan()` turns it into 8 rows: "Class: video part 1" · "Read pages 1–7" · Lab 32 · "Class: video part 2" · "Read
pages 8–12" · Lab 33 · Lab 34 · "Chapter quiz". lessons.js gains `'2.3': [{ ...LESSON_NP_2_3, audio: AUDIO_NP_2_3 }, {
...LESSON_NP_2_3B, audio: AUDIO_NP_2_3B }]` in `LESSONS` (no legacy 2.3 lesson exists, so nothing is retired).

**The labs (network-plus-guide.js lines 5123–5544; short names = the title before its colon; none of the three titles has
a colon, so the short name is the whole title):**
| Row | Lab | Time | Opens | Saves | Who opens the save later |
|---|---|---|---|---|---|
| Part 1 homework | **Lab 32 "Two Access Points, One Network"** (`ch2-3-two-aps-one-network`, intermediate) | 40 min | **brightwater-2-1-backup.pkt** (Lab 27 "Two Doors to the Internet"'s save: the main clinic with the backup line) | brightwater-2-3-waiting.pkt | **nobody** (said aloud in homework b1 and b4) |
| Part 2 homework | **Lab 33 "A Controller Takes Over"** (`ch2-3-controller-takes-over`, advanced) | 60 min | **brightwater-2-2-core.pkt** (Lab 31's save: headquarters' core switch, NOT Lab 32's file) | brightwater-2-3-wlc.pkt | **Lab 34** (a chain) |
| Part 2 homework | **Lab 34 "Logins for Staff, a Lobby for Guests"** (`ch2-3-logins-and-guests`, advanced) | 60 min | brightwater-2-3-wlc.pkt (Lab 33) | brightwater-2-3-secure.pkt | **Lab 35** (chapter 2.4) |

`LAB_DESC_2_3` (exported from ch-2-3-lesson.js, used by both class-plan intros; ≤ 30 characters so the phone row fits
"~time · purpose"): { 'ch2-3-two-aps-one-network': 'Two APs, one name, roaming' (26), 'ch2-3-controller-takes-over':
'Controller + lightweight APs' (28), 'ch2-3-logins-and-guests': 'Staff logins + guest VLAN' (25) }.
`labLabel` (teach.js's default-off class-plan option from 2.2, both intros and Part 2's homework pass the same object): {
'ch2-3-logins-and-guests': 'Lab 34: Logins for Staff' } (Part 2's R3, adopted: the lab's own first words; the default
label "Lab 34: Logins for Staff, a Lobby for Guests" is 44 characters, longer than 2.2's 28-character fix; alignment 9; the
row's purpose line "Staff logins + guest VLAN" carries the guest half). Lab 32's default label "Lab 32: Two Access Points, One Network" (38) and Lab
33's "Lab 33: A Controller Takes Over" (31) are kept; For the build 4 checks Lab 32's on the phone row, with the fallback
'Lab 32: Two APs, One Network' (28).
`next`: Part 1 → "Next class: video part 2" (phone description = Part 2's map `short`, "Locking and running Wi-Fi");
Part 2 → "Next class: chapter 2.4" ("Physical Installations"). The LearningPath checklist on chapter page 1 shows the same
steps.

### The class-plan rows of both parts
**Intro (`class-plan` intro, both parts):** all 8 rows as full rows (the 1.8 / 2.1 / 2.2 decision), `previewRows: true`,
labDesc `LAB_DESC_2_3`, labLabel as above. Heights = 2.2's as built for the same 8-row shape: **Part 1** `{ d: [44, 44, 72,
44, 44, 50, 50, 44], p: [58, 58, 76, 58, 58, 76, 76, 56] }` (desktop 392 ≤ 396, phone 516 ≤ 522; Lab 32's row holds its two
lines; Labs 33–34 show ONE line each, their purpose); **Part 2** (suggested: 2.2 Part 2's heights AS SHIPPED in
ch-2-2b-lesson.js, lead decision 3) `{ d: [38, 38, 38, 49.5, 66, 58, 58, 49.5], p: [48, 48, 62, 58, 80, 80, 80, 64] }`
(its two lit lab rows hold two lines each).
- **Part 1** (this file, scene `plan`): today = row 1, its block = rows 1–3. lineCues { l32: { desc: 'd32', opens: 'o32'
  } }. Rows light on: «video» (today), «seven» (pages 1–7), «thirty-two» (Lab 32), «two» (video part 2), «pages» (pages
  8–12), «thirty-three» (Lab 33), «thirty-four» (Lab 34), «quiz». Lab 32's row: "~40 min · Two APs, one name, roaming" /
  "opens brightwater-2-1-backup.pkt" (spoken: "the file you saved at the end of Lab twenty-seven, the one with the backup
  internet line"). Labs 33 and 34 show their one purpose line when lit; plan b2 pulses Lab 33's row on «thirty-one» and
  «controller» (it opens Lab 31's core file, said aloud) and Lab 34's on «chain» (it opens Lab 33's save, said aloud). No
  `labSlots` (no chain arrow, so no component change).
- **Part 2** (its file, scene `plan`; a suggestion, Part 2 decides): today = row 4, its block = rows 4–8; rows 1–3 tick
  "done" on its plan b0 words for video one, pages one to seven, Lab thirty-two; Lab 33's row "~60 min · Controller +
  lightweight APs" / "opens brightwater-2-2-core.pkt" (spoken with Lab 31 as the file's maker, and "not tonight's file
  from Lab thirty-two"); Lab 34's row "~60 min · Staff logins + guest VLAN" / "opens brightwater-2-3-wlc.pkt"; the quiz
  row's "80% finishes the chapter".

**Homework (`class-plan` homework):**
- **Part 1** (scene `homework`, this file): rows "Read pages 1–7" → Lab 32 → "Next class: video part 2". Sub "About 1½
  hours · 2 evenings". Evening 1 = pages 1–7 (≈ 55 min); evening 2 = Lab 32 (40 min); total ≈ 95 min = "about an hour
  and a half". labPanel "What you'll do in Lab 32" (`previewItems`) with Lab 32's own five step numbers and two notes (note 2
  with a slot cue); the file the lab saves and "not reused" are typed onto the Lab 32 row with `descAppend` (+ `phoneOpens`),
  2.2's shipped pattern, because teach.js draws no footNote under a labPanel (v2, motion M1 / phone M1).
- **Part 2** (its file, as Part 2 wrote it): rows "Read pages 8–12" → Lab 33 → Lab 34 → quiz → "Next class:
  chapter 2.4". Reading ≈ 42 min, Labs 60 + 60, quiz ≈ 20: ≈ 3 h, three evenings in lab-number order, each reading on the
  evening of the lab that uses it (the 1.8 rule): **as Part 2 wrote it**, evening 1 = pages 8 + 11 + Lab 33, evening 2 =
  pages 9 + 10 + Lab 34, evening 3 = page 12 + the quiz. The save "Keep …2-3-secure.pkt: chapter 2.4's Lab 35 opens it"
  goes on the Lab 34 row (`descAppend` / `phoneLabExtra`), not in a footNote, if Part 2 also uses a labPanel. Part 2's homework should say that Lab 33 does NOT open Lab 32's file.

### Conventions used in every scene (both parts; 2.2's conventions, unchanged except where marked)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, letters and digits only), so «thirty-two» =
  "thirtytwo", «802.11h» = "80211h", «co-channel» = "cochannel", «it's» = "its", «U.S.» = "us". **The cue KEY is the
  normalized word + the beat number** (+ `k<n>` for «word#n») unless written «word→key»; keys are scene-scoped, a new key
  per beat. Checked by script (scratchpad l23/plancheck.mjs, adapted from 2.2's): every cue word found in its own beat, 0
  duplicate keys ("Motion plan check").
- **Each beat's table is its said → shown table**: one row per spoken claim, number or term: the cue, what is said, what
  appears on desktop, and what differs on the phone ("=" = the same, scaled to the phone geometry the scene's Phone line
  gives).
- **Numbers on screen are digits; numbers in SAY are words** (Spoken-number conventions below). **(2.2 lesson) A count
  shown and a count spoken use the same unit:** wherever the narration says channel NUMBERS the screen says channel numbers
  ("5 apart"); wherever it says megahertz the screen says MHz ("25 MHz"); when both are spoken in one sentence both appear,
  side by side ("5 apart = 25 MHz").
- **Color rule (both parts):** red ONLY for a fault the narration names (frames colliding on overlapping channels, the
  mesh AP that fails, a lockout in Part 2). **Amber** = "this changes / a trap / a look-alike / a what-if" (a channel
  flip, the timed-out pings while a laptop roams, the tablets' few-second drop in the open (DFS working, so NOT red: the
  narration says "isn't a fault"), the dual-band AP the waiting room doesn't have yet, a wrong country code, an
  over-the-limit antenna). **Neutral ✕** (XBadge `tone: 'neutral'`) = blocked or excluded BY DESIGN (a 2.4 GHz-only card
  that can't see 5 GHz, a probe the AP ignores on purpose, channels a country forbids, the DFS channels a plan avoids).
  ✓ = `--success`. **Bands and channels are told apart by labels, never by hue** (no band colors and no per-AP colors;
  GuideDiagram's `channel-overlap` uses three AP colors, the video does not).
- **Never scale text.** Labels ≥ 20 desktop / ≥ 19 phone units, full text color for anything to be read; only things the
  narration sets aside are dimmed (30–40%), and nothing dimmed carries a mark.
- **A new FULL-FRAME drawing takes the stage only after the old picture has gone to 0**; text that lands on a set-aside
  drawing sits on an opaque `--surface` card.
- **What "glows" / "pulses" means:** a ≥ 0.4 s soft fill behind the object plus a 2–4% scale pop of its halo (never of
  its text), or a ring; never a color change alone (the 2.2 lesson: a small glow is too faint for the stillness scan, so
  every glow that is a beat's only event also moves something: a chip, a typed line, a ring).
- **Radio is drawn one way everywhere:** an AP's coverage = a dashed cell outline (never a filled blob); radio activity = 3
  short arcs that pulse (np-1-2 Glyph `wifi` style); a client's association = a dotted "air link" line with a moving dot;
  a transmission = a block on the airtime lane (AirtimeLane, np-2-3a.js). A 2.4 GHz-only device is labelled "2.4 only".
- **The decisions tracker (Part 1) holds the desktop top lane's RIGHT half** (np-1-8 FeatureTracker `line`, end-anchored
  at (920, 46), dots + the current decision's pill, x ≈ 520–920 for the longest pill): every other desktop top-lane chip is
  start-anchored at (40, 46) and ends before x 480 (≤ 36 characters at 19 / 700). **Phone top lane (y 30–62):** the
  tracker's six dots, centred; a scene chip that needs the lane fades the dots (`laneO`) for its 2.5 s, then gives the lane
  back; the tracker's pill shows IN the lane for 2.5 s after each ring or tick (`pPill: 'lane'`, v2), so **phone y 66–100 is
  free for scene chips in every scene** (the dfs scene's dock chip owns the lane for the whole scene instead).
- **(v2) Every planned event has a handler.** A cue row names a real prop of a real component (or a teach.js option that
  exists); "glows" that no component draws were removed or turned into `rowPulse` / part-map `tags` / a typed word. The
  Motion plan check counts only these.
- **Every scene says what leaves.** The Set says what carries over; a beat that reuses a lane names what fades.
- **No teacher marks are planned.** Every sentence has its own event ("Motion plan check"); marks only if the stillness
  scan finds a gap, under the 3-mark rule.
- Nothing is drawn before its word; one main mover per beat; each scene's set is drawn from its first frame; a sequence
  that must finish inside its beat carries a duration (typed lines ≤ 1.2 s, a frame chip's air hop 0.7 s, a cable hop 0.8
  s). **Text typed on a cue needs ≥ 0.6 s of narration left in its beat**; where the cue is the beat's last word, the text
  appears whole.
- "Phone:" columns and lines give the 540×675 layout (labels ≥ 19 units, nothing within 24 units of an edge, nothing below
  a text baseline of 640).
- **Wide tables never squeeze onto a phone row:** the scan table becomes two-line cards, the 2.4 GHz spectrum keeps its
  11 channels but drops the MHz row except where a beat reads it, the 5 GHz strip becomes 3 rows of ≤ 12 boxes (both
  layouts), and any comparison of more than two columns becomes stacked cards (each scene's Phone line).
- **LabStrip band:** the np-1-4 LabStrip geometry (desktop y 452, h 64 with a `sub` → bottom 516; phone y 576, h 70 → bottom
  646, sub baseline ≤ 640). Each beat that shows one says what leaves the band.
- **Exam pins** are narrated BeatCards (`pin: { type: 'exam' }`, `say` starts "On the exam:"); the player draws them still
  on purpose (stillscan skips pins).
- **Sound effects** point at cue keys: `pop` cards and chips, `tick` steps of a list and tracker ticks, `whoosh` a probe
  or beacon sent to many, `chime` payoffs only (dfs b6, final b2), `buzz` a real failure only (the collision, the failed
  mesh AP).

### Spoken-number and vocabulary conventions (both parts)
- **Frequencies:** "two point four gigahertz", "five gigahertz", "six gigahertz"; centre frequencies "two point four one
  two gigahertz" (digits after the point, one by one); widths "five megahertz", "twenty megahertz", "forty", "eighty", "one
  hundred sixty", "three hundred twenty"; "a thousand megahertz make one gigahertz". After "two point four gigahertz" is
  said once in a beat, "two point four" alone may follow.
- **Channels:** the word "channel" (or "channels") always in the same phrase as its number, never a sentence break
  between them: "channel one", "channel six", "channel eleven", "channel forty-four", "channel one hundred". Ranges:
  "fifty-two to sixty-four", "one hundred to one hundred forty-four", "thirty-six to forty-eight", "one hundred forty-nine
  to one hundred sixty-five" (always this full form, never "one forty-nine"). Plans: "one, six, and eleven".
- **Standards:** "eight oh two dot eleven b", "… g", "… n", "… h", "… v", "eight oh two dot eleven ac and ax" (SPOKEN fix
  "A C" / "A X"), Part 2's "eight oh two dot eleven i", "eight oh two dot one X"; "Wi-Fi six E", "Wi-Fi seven" (on screen
  "Wi-Fi 6E", "Wi-Fi 7"). WPA2 / WPA3 as written (existing readings checked in context).
- **Addresses:** BSSIDs on screen in the chapter's form (`00:1a:2b:3c:4d:10`); spoken only as their pairs "zero zero,
  one a, two b, three c, four d" or "ending in one zero" / "one eight"; the main clinic's "one ninety-two dot one sixty-eight
  dot ten dot ten" (Records) and "dot twenty" (VetLaptop) only where a beat reads them; Part 2's 10.61 addresses per 2.2's
  form ("ten dot sixty-one dot sixty dot two").
- **Units and sizes:** "thirty-two characters", "forty-eight bit", "sixty seconds", "ten minutes", "thirty minutes",
  "forty meters long, three meters wide", "two miles", "sixty to ninety degrees", "twenty to forty degrees", "plus three
  decibels", "plus ten". Part 2: "eighteen twelve" (RADIUS), "fifty-two forty-six" and "fifty-two forty-seven" (CAPWAP).
- **Terms Part 1 DEFINES that Part 2 uses without re-teaching:** access point (AP) as a bridge between air and cable
  (recalled from 1.2's Lab 6, "often written WAP on the exam"), half duplex (recalled from 2.2) / CSMA/CA with its random wait
  and its look-alike CSMA/CD (recalled from 1.1) / acknowledgment, airtime, band, channel, 2.4 / 5 / 6 GHz trade-offs,
  "6 GHz needs Wi-Fi 6E/7 and WPA3" (named, Part 2 explains WPA3), band steering + probe request, non-overlapping channels
  1/6/11, co-channel vs adjacent-channel interference, channel width / bonding, regulatory domain and country code,
  802.11h = DFS + TPC, DFS channels, SSID, beacon, service set, BSS / BSSID, ESS / ESSID, IBSS, roaming, one BSSID per SSID
  per radio, "each SSID can map to its own VLAN" (named, Part 2 builds it), hidden SSID ≠ security, probe requests carry
  the name, infrastructure / ad hoc / Wi-Fi Direct / point to point / point to multipoint / mesh (root AP, hops,
  self-healing), dBi / decibel / gain / isotropic, omnidirectional vs directional (patch, Yagi, dish), polarization, and
  **"autonomous AP"** (named once in ssid b5 as "each access point is set up on its own, which is called an autonomous access point;
  next class shows the alternative", so Lab 32's domain tag isn't a new word; Part 2 teaches it).
- **Part 1 names but does not teach** (Part 2 teaches): WPA2, WPA3 (bands b5, scan b7: "next class"), encryption and logins
  (scan b7), the guest network's VLAN (multi b2), controllers / lightweight APs (map, next, homework). Part 1 never says
  "handshake", "SAE", "RADIUS", "802.1X" except as a map/next topic name, "CAPWAP" or "captive portal".
- No red in either part except a real fault the narration names (color rule above).

### Chapter pronunciation watch-list (shared; phonemize every entry IN CONTEXT before recording)
Proposed SPOKEN replacements (audio only; subtitles keep the SAY form). Check each with `Tokenizer().phonemize` in its
whole sentence first; add a fix only where the reading is wrong. Existing fixes stay (VLAN → "vee-lan", MAC → "mack",
QoS → "Q O S", "PC A" → "P C eh", IPv4 …).
- **802.11 names:** SAY writes "eight oh two dot eleven b / g / n / h / v" (check the bare letter at a phrase end reads as
  the letter: "b" = "bee", "g" = "jee", "h" = "aitch", "n" = "en", "v" = "vee"); "eleven ac and ax" → SPOKEN "eleven A C and
  A X" (must not read "ack" / "axe"); Part 2's "eight oh two dot eleven i" (must not read "eleven I" as the pronoun) and
  "eight oh two dot one X" (must be "ex").
- **Wi-Fi:** "Wi-Fi" (check "why-fye"), "Wi-Fi six E" (check "E" isn't swallowed), "Wi-Fi seven", "Wi-Fi Direct".
- **Units:** "gigahertz", "megahertz" (both written out in SAY, so no unit fix); "dBi" → SPOKEN "D B I" (must not read
  "dibby"); "decibels" (plain).
- **Acronyms:** **SSID** → "S S I D"; **SSIDs** → "S S I D's"; **BSSID / BSSIDs** → "B S S I D" / "B S S I D's"; **ESSID**
  → "E S S I D"; **BSS** → "B S S"; **ESS** → "E S S" (must not read "ess" as a word); **IBSS** → "I B S S"; **DFS** → "D F
  S"; **TPC** → "T P C"; **FCC** → "F C C"; **ETSI** → "et-see" (ETSI's own reading; check, else "E T S I"); **CSMA/CA** →
  "C S M A, C A" (one token in SAY; check the slash isn't read "slash"); **AP** alone is never said (SAY says "access
  point"); **MAC** (existing "mack"); **U.S.** (check it reads "U S", not "us"); **IP** ("its IP address": "I P"). Part 2's:
  **WPA2 / WPA3** → "W P A two / three"; **PSK** → "P S K"; **AES** → "A E S"; **CCMP** → "C C M P"; **SAE** → "S A E";
  **PMF** → "P M F"; **OWE** → "O W E" (must not read "owe"); **WEP** → "wep"; **TKIP** → "tee-kip"; **WPS** → "W P S";
  **EAP** → "eep"; **PEAP** → "peep"; **EAP-TLS** → "eep T L S"; **RADIUS** (plain word); **WLC** → "W L C"; **LAP** → "lap" (Part 2's choice, as LAP1 / LAP2); **LWAP** → "L W A P"; **CAPWAP** → "cap-wap"; **FlexConnect** (one word, "flex connect").
- **Names:** **ExamAP** → "exam A P"; **WaitingAP** → "waiting A P"; **ExamAP5** → "exam A P five"; **AnnexAP** → "annex A
  P"; **VetLaptop** → "vet laptop"; **SW1** → "S W one"; **Records**; **Brightwater-Staff** / **Brightwater-Guest** (check
  the hyphen is a short pause, not "dash"); **Dana**; Part 2's **CoreSW** (2.2's "core switch"), **WLC1** → "W L C one",
  **LAP1 / LAP2** → "lap one / two" (Part 2's R5: Cisco's own reading; it then must NOT be spelled), **StaffLaptop** → "staff laptop", **AuthServer** → "auth server", **GuestPhone** →
  "guest phone".
- **Hex pairs** (scan b3): "zero zero, one a, two b, three c, four d", "five e, six f", "one zero", "one eight" (check "one a"
  doesn't read "one-ah" as a word and "four d" isn't "fourth").
- **Words:** "omnidirectional", "isotropic", "polarization", "Yagi" ("YAH-gee"), "parabolic", "acknowledgment",
  "walkie-talkie", "self-healing", "point-to-point", "multipoint", "co-channel" ("co channel"), "adjacent-channel",
  "trenching", "regulatory", "brightwater two dash one dash backup" / "two dash three dash waiting" (homework: check "dash"
  reads plainly).
- **Run every SAY through the real phraseChunks** (desktop 9 words / 90 characters, phone 8 / 72 / 40) before recording
  (done for this plan: "Motion plan check").

### Shared drawings — np-2-3.js (both parts; one spec each, Part 2's extension points marked [P2])
`src/components/guide/lessonAnims/np-2-3.js` holds the drawings BOTH parts may use. Each is linted ALONE (desktop + phone,
every state, the longest text either part gives it) and its props frozen before any scene file is built. Coordinates are
defaults; a scene passes its own. Reused from earlier chapters AS THEY ARE (not re-specified): **Dev** (np-1-6; type `ap`
draws np-1-2's Appl with the `wifi` glyph), **Link**, **Hull**, **Lt**, **StoryGlyph** (np-1-6: `airport`, `plane`,
`stopwatch`, `street`, `magnifier`, `padlock`, `building`), **SiteBox** (np-1-6, `airport` prop), **Glyph** (np-1-2: `wifi`,
`tablet`, `phone`, `cardreader`, `printer`, `dish`, `tower`, `mesh`, `p2p`), **Laptop** (np-1-8), **FeatureTracker**
(np-1-8, with ONE default-off option, C1), **LogLines** and **LabStrip** and **MsgLadder** (np-1-4), **StepList** (np-1-7),
**TagPill** and **TopChip** (np-2-1a), KIT (Txt, Pill, Check, XBadge, Arrow, Burst, Chip, Ring). If a shared component ever
needs another option, it is added default-off and listed in "Component changes".

**1 · ApCell** (NEW; Part 1 air, bands, steering, interference, width, dfs, ssid, multi, types, mesh, antennas; [P2] any
scene that draws an AP with its coverage). One access point with its radio picture. Props: `x, y, s` (0.85 desktop / 0.7
phone), `o`, `hi`, `name`, `nameAt [x, y, anchor]` (default 42 under the icon, 20 / 800; phone 38, 19), `nameO`; `ch { text,
o, hi, warn, at }` (a pill 26 under the name: "ch 1"; warn = amber outline for a channel flip); `ssid { text, o, p (typing),
at }` and `bssid { text, o, p, hi, warn, at }` (start-anchored lines right of the icon at (x + 44, y − 8) / (x + 44, y + 16),
19 / 700 and mono 19: the free-standing default for open stages (multi, Part 2); inside ClinicAir they are replaced by its room
name `cards`); `cell { rx, ry, o, p (the dashed outline grows from the AP, 0..1), hi, warn }` (a dashed ellipse,
never filled; no `data-obj`, so the frame may clip it); `arcs` (0..1: three short arcs above the icon that pulse 1.2 s per
cycle from the scene clock); `off` (0..1: arcs stop, the cell dims to 20%, an amber "radio off" tag replaces the ch pill);
`radios` (1 | 2: two small tabs BESIDE the icon, "2.4" at (x − 40, y + 6) end-anchored and "5" at (x + 40, y + 6) start-anchored, 19 / 700, for a dual-band AP; never on the name's lane: v2, motion M11); `beacon` (0..1: a small
chip "beacon" leaves the AP along +x and fades over 0.8 s, repeating every 1.6 s while > 0; the scene gives it a cue);
`ghost` (0..1: dashed outline only, for a planned AP); `whatIf` (0..1: an amber dashed frame round the icon + tag "what
if"). **[P2] options (Part 2's R6, adopted, all default-off):** `kind: 'ap' | 'lap'` (a lightweight AP: the same icon with a
small "L" corner badge), `sub` (one line under the name, 19 / 600), `gate { o, text }` (a small gate on the icon's uplink
side: the 802.1X door, client isolation), `clients { n, o, dim }` (n small client dots inside the cell: "stops serving
clients"); Part 2's `radio` (the radio waves, dark at 0) is this spec's `arcs`, and its `ssid` tag ABOVE the icon is `ssid`
with `at: [x, y − 40]`. Geometry: icon via Dev `ap`; the cell's centre = the AP.

**2 · Client** (NEW; Part 1 open, air, bands, steering, ssid, types, mesh; [P2] StaffLaptop, GuestPhone). One wireless
client. Props: `kind` ('laptop' = np-1-8 Laptop | 'tablet' | 'phone' | 'reader' = np-1-2 Glyph `tablet` / `phone` /
`cardreader` at s 1.6), `x, y, s, o, hi, ghost`; `name`, `nameAt`, `nameO` (default 36 under, 19 / 700); `bars` (0..1: a
3-bar Wi-Fi meter at the top-right of the glyph; 0 = bars empty); `dropped` (0..1: bars empty + an amber "no Wi-Fi" tag 22
above; never red); `to [x, y]` (an air link: a dotted line from the client to that point, 2.4 / dash 3 6), `linkO`,
`linkP` (draws from the client), `flow` (0..1: a dot runs along the air link, 0.7 s per trip, either way with `dir`);
`tag { text, o, warn, at }` (e.g. "2.4 only", "802.11g only": a pill 22 under the name); `probe` (0..1: a small "?" chip
leaves the client toward `to`, 0.7 s; repeats while > 0). **[P2] options (Part 2's R6, adopted, default-off):** `kind:
'printer'` (np-1-2 Glyph `printer`), `key { text, o, grey }` (a key chip above the glyph), `badge { mark: '✓' | '✕' | '?',
tone }` (a small disc at the top-right; `ghost` already exists: the amber dashed what-if form). Phone: the same at s 0.85
with 19-unit labels.

**3 · ClinicAir** (NEW, + `clinicAirGeo(P, layout, overrides)`; Part 1 air, bands b6, ssid, the Lab 32 world; [P2] may
reuse it for anything at the main clinic, with its R9 options `overrides.at` and `roomsFrame`, below). The main clinic's Lab 32
floor (WAITING_TOPOLOGY): SW1 with Records, ExamAP on Fa0/4 (from Lab 6), WaitingAP on Fa0/7 and ExamAP5 on Fa0/8 (Lab 32),
VetLaptop (192.168.10.20). Layouts: `lab32` (default: both rooms), `exam` (only the exam room, SW1 and Records; the waiting
room, WaitingAP and ExamAP5 at 0, so desktop x 490–920 below y 150 and phone x 278–516 below y 180 stay free: Part 2's
AirScene uses it AS IS) and **`examWide`** (v2, Part 1's air scene only: desktop identical to `exam`; on phones the exam room
takes the full width). Props: `P, layout,
overrides, o`; `nodes { SW1 | Records | VetLaptop | t1 | t2: { o, hi, ghost, nameO } }` (t1 = a tablet, t2 = a phone, the
exam room's extra clients in the air scene, unnamed: `nameO` 0); `aps { ExamAP | WaitingAP | ExamAP5: ApCell props }`;
`links { rec | fa4 | fa7 | fa8: { o, p, hi, flow, dir } }`; `portTags { fa4 | fa7 | fa8: { text, o, hi } }`; `rooms { exam |
waiting: { o, label, labelO, hi } }`; **`cards { exam | waiting: { o, ssid { text, p }, bssid { text, p } } }`** (v2, motion
M4: each room's opaque name card for the SSID / BSSID lines; ApCell's side lines are never used inside ClinicAir); `laptop { k
(0 = exam spot … 1 = waiting spot, along the roam path), to: apId, linkO, flow, bars, dropped }`; `pings` (0..1: ping chips
loop VetLaptop → its AP → SW1 → Records and back, 1.6 s per round trip; `pingFail` 0..1 turns the chips amber and stops them
at the AP: the timeouts while it roams); **[P2] `overrides.at` and `roomsFrame`** (Part 2's R9, adopted as Part 2 specifies
them in its file; default-off); `children` (drawn last). **Cells are clipped to the rooms that are drawn: the union of both rooms in `lab32`, the exam room ONLY in `exam` /
`examWide` (v2.1, motion N2: an invisible waiting room must not show ExamAP's cell crossing the text column), and every in-room label (room names, AP names, ch pills, the name cards) sits on an opaque `--surface` pill, so a
dashed cell outline passes BEHIND text and never cuts it (v2, motion M3). Hulls (BSS, ESS) draw behind the pill layer too
(v2.1, phone N5).**
**Geometry v2, desktop (motion M2–M4: nothing of the clinic sits in the LabStrip band y 452–516):** SW1 (480, 100) s 0.85,
name END-anchored left of the icon (440, 107) (v2.1, motion N1: the `rec` cable runs at y 100 to the right); **Records right of SW1** (760, 100) server s 0.75, name (760, 146); `rec` y 100, x 506–734.
Rooms (dashed rects, labels 19 / 700 full text color): exam x 60–470, y 200–446 ("Exam room" at (76, 226)); waiting x
490–900 ("Waiting room" at (506, 226)). Name cards under the room labels: exam (76, 252) / (76, 276), waiting (506, 252) /
(506, 276) (≤ 250 units each: "SSID: Brightwater-Staff" ≈ 240, "BSSID: its radio's MAC" mono ≈ 250). ExamAP (360, 280), name
(360, 322), ch pill (360, 348); WaitingAP (790, 280), name (790, 322), ch (790, 348); ExamAP5 (170, 300), name (170, 342), ch
(170, 368), no cell (bands b6 only, when the name cards are not shown). Cables: fa4 (480, 120) → (480, 176) → (360, 176) →
(360, 256), tag "Fa0/4" centred (420, 166); fa7 (480, 176) → (790, 176) → (790, 256), tag "Fa0/7" (640, 166); fa8 on its own
lane y 190: (480, 120) → (470, 190) → (170, 190) → (170, 276), tag "Fa0/8" (260, 184). Cells (clipped): ExamAP ellipse rx 210
ry 130 (x 150–570: it reaches into the waiting room up to x 570, the roaming zone x 490–570); WaitingAP rx 300 ry 130 (from x
490). VetLaptop: exam spot (240, 396), waiting spot (700, 396), names 430, the roam path the straight line y 396; t1 tablet
(330, 400), t2 phone (420, 396). `exam` layout: the same coordinates; the waiting room, WaitingAP and ExamAP5 at 0 (the empty
right half x 500–920 is the air scene's text column).
**Geometry v2, phone (phone M2):** SW1 (300, 116) s 0.7, name end-anchored left of it (248, 122); Records (460, 116) s 0.65,
name (460, 158); `rec` x 324–436. `lab32`: rooms x 24–262 / 278–516, y 196–500, labels (36, 222) / (290, 222). AP stacks
centred on x 150 / 400: icon y 262, name 298, ch pill 324, SSID line 352, BSSID line 378 (the phone's name card = these two
centred lines on surface pills; v2.1, phone N2 / motion N5: on phones the SSID line reads "Brightwater-Staff" only (≈ 180) and
the BSSID line "BSSID: radio's MAC" is drawn in the proportional 19 / 700 face (≈ 189, pill ≈ 205: x 48–252 / 298–502), so
both fit inside their BSS hulls, x 30–256 / 284–510). fa4 (300, 134) → (300,
176) → (150, 176) → (150, 240), tag "Fa0/4" (222, 168); fa7 (300, 176) → (400, 176) → (400, 240), tag (350, 168). Cells rx 140
ry 90 at 40% (text sits on surface pills). VetLaptop exam spot (175, 432), waiting spot (430, 432), name 470. ExamAP5 (bands b6
only) a small slot (70, 330) s 0.55, name (70, 366), no cell, no cable (fa8's tag goes into the LabStrip text). `examWide`: ONE
room x 24–516, y 196–486, ExamAP (270, 262) / name 298 / ch 324, VetLaptop (175, 432), t1 (300, 436), t2 (420, 432); a chip
lane at (40, 370). Phone `exam` is `lab32`'s left room with everything of the waiting
room at 0 (ExamAP (150, 262), VetLaptop (175, 432), t1 (110, 436), t2 (240, 432)). The lower band y 500–640 is free
(LabStrip at y 576).

**4 · Spectrum** (NEW, + `specX(P, mhz)`; Part 1 channels, interference, width b2, regulatory; [P2] optional). The 2.4 GHz
band as a frequency axis with channel arches. Props: `P, o, axisO, y, h` (`y` and `h` override the axis baseline and the arch height, so a scene can draw a compact
spectrum, e.g. interference's at y 210 / h 110); `ticks { o, to (11 default), extra: [12, 13, 14],
extraO, extraStyle 'dashed', hi { ch: 0..1 }, labelO, mark { ch: 'x' | 'ok', o } }` (channel centre ticks with their numbers
under the axis; `mark` = a neutral ✕ or ✓ on a tick, for the regulatory scene); `mhz { o, chs: [1, 2, 11], p }` (the
centre frequency typed under a tick: "2.412"); `steps [{ a, b, text, o }]` (a dimension bracket between two channel
centres, e.g. "5 MHz", drawn under the MHz row at y + 76); `arches [{ id, ch, w (MHz, default 20), o, p (grows up from the
axis, 0..1), h, label, labelO, hi, warn, dashed, ghost }]` (a smooth hump from centre − w/2 to centre + w/2; dashed =
"a neighbour's signal"); `spans [{ from, to (MHz), text, o, y, warn, ok }]` (a dimension line with end ticks and its text
centred above); `overlaps [{ a, b, o, tone: 'warn' | 'fault' }]` (the intersection of two arches shaded amber or red, by arch
id); `touch [{ a, b, o }]` (a small ring where two arch edges meet on the axis); `gaps [{ a, b, o, text }]` (a ✓ and its
text in the gap between two arches); `bonded [{ chs: [first, last], o, p, label }]` (one wide arch spanning those channels'
signals, e.g. 40 MHz centred on channel 3 for the width scene); `cursor { ch, o }` (a short vertical line on a tick). No
colors per AP or per channel. Geometry: desktop axis y 330, `specX` = 60 + (MHz − 2400) × 9 (2400 → 60, 2490 → 870; channel
n's centre 2407 + 5 n: ch 1 → 168, ch 6 → 393, ch 11 → 618, ch 13 → 708, ch 14 (2484) → 816), arch h 150 (peak y 180),
half-width (10 MHz) 90; channel numbers y 358 (20 / 800); MHz labels y 384 (19 mono); arch labels above the peak (y 168, 19
/ 700, own lane); spans and steps at y 410 / 436. Phone: axis y 300, `specX` = 30 + (MHz − 2400) × 5.4 (ch 1 → 95, ch 6 →
230, ch 11 → 365, ch 13 → 419, ch 14 → 484), arch h 120 (peak 180), half-width 54; channel numbers y 326 (19 / 800, pitch
27: "10" and "11" are ≈ 22 wide, so a 5-unit gap; For the build 5); MHz labels NOT under the ticks (27 apart, each ≈ 57
wide): the phone shows the centre frequencies as lines in the lower band ("ch 1 = 2.412 GHz" at (40, 420), "ch 2 = 2.417"
(40, 448), "ch 11 = 2.462" (40, 476)); spans at y 372 / 398.

**5 · ScanTable** (NEW; Part 1 scan; [P2] optional, e.g. Brightwater-Guest's own BSSID and its VLAN). A Wi-Fi survey list.
Props: `P, o, frameO, title, titleO`; `cols [{ k, head, mono, headO }]`; `rows [{ cells: { k: text }, o, p (typing 0..1), hi,
dim }]`; `colHi { k: 0..1 }` (a soft column band behind the header and every cell of that column); `cellHi [[row, k,
0..1]]`; `prefix { k, n, o, rows }` (the first n characters of that mono cell get a soft band: the "first five pairs" = n
14); `suffix { k, n, o, rows }` (the last n characters: the last pair = n 2); `brackets [{ rows: [i, j], text, o }]`
(a bracket at the table's left with its text end-anchored left of it: "AP 1"); `derived [{ k, head, o, vals: [text per row],
valO: [0..1 per row] }]` (an extra column typed in as it is reasoned: "Band", "AP"); `ghostRow { text, o }` (a dashed row:
"Guest · 5 GHz: not broadcast"). Geometry: desktop x 120–900; header y 132 (19 / 800); rows at y 184 + 52 n; columns SSID x
140 (20 / 800), BSSID x 390 (mono 20), Channel x 640 (20 / 800), derived Band x 730, AP x 820 (20 / 800); brackets at x 108,
texts end-anchored x 98 (y mid-bracket); the ghost row at y 392. Phone: two-line cards x 24–516: a header line "SSID ·
channel" (y 112) and "BSSID" (y 136) at 19 / 800; row n line 1 at y 186 + 100 n (SSID bold 19 + " · ch 1"), line 2 at y 212 +
100 n (BSSID mono 19, ≈ 194 wide from x 40); derived values end-anchored at x 500 on line 2 ("2.4 · AP 1", ≤ 12 characters);
bracket texts end-anchored x 500 on line 1; the ghost row at y 586 / 612 (one line: "Guest on 5 GHz: not broadcast", 29
characters).

**6 · FeatureTracker** (np-1-8, REUSED) as Part 1's **decisions tracker**: `n: 6`, `slots: ['Which band', 'Channel and
width', 'What the law allows', 'The network\'s name', 'How devices connect', 'Where the signal goes']` (the chapter's page-1
table, ≤ 21 characters; the longest pill ≈ 211 units + 6 dots ≈ 156 → desktop x ≈ 540–920), `layout: 'line'` on desktop,
`pLayout: 'dots'` with **`pPill: 'lane'`** on phones (an existing option, used in 1.8's sd-wan: the pill replaces the dots
IN the lane for its 2.5 s, so phone y 66–100 is never covered: v2, motion M6 / phone M8). The two cards (air b6 and final b0)
are NOT FeatureTracker's `card`: they are one local **decisions card** in np-2-3a.js (each row appears on its word; on phones
each row's aid wraps to its own line), because FeatureTracker's card shows every slot from the start and puts aids beside the
slot (motion M20). **Shared code changes (both default-off, in np-1-8.js; full spec in "Component changes"):** **C1 `noun`**
(default 'features': the pill before any fill reads "N <noun>"; Part 1 passes 'decisions') and **C1b `teaching`** (default
undefined: `teaching: i` makes slot i's pill show its full text with a dashed `--purple-text` outline and its dot a static
purple ring while that decision is being taught; a fill replaces both with the normal ✓; v2, motion M5: without it the pill
shows the last FILLED slot, and `pulse` is an amber halo, the "this changes" color, for minutes). Every shipped video passes
neither, so their frames don't change. [P2] Part 2 may run its own tracker (`n: 4`, the page-1 table's last
four rows: 'How traffic is protected', 'How people log in', 'What visitors get', 'How APs are managed') or none.

**7 · HqAir (Part 2 only)** — the headquarters wireless map for Labs 33–34 (CoreSW, WLC1 10.61.60.2 on Gi0/1, LAP1 / LAP2 on
Fa0/5–6, StaffLaptop, AuthServer 10.61.10.5 on Fa0/7, GuestPhone; WLC_TOPOLOGY / SECURE_TOPOLOGY). **Part 2 specifies it
and builds it in its own files** (np-2-3d / e / f, Part 2's R7); Part 1 never draws it, so it is not shared code.

### Scenes → files (both parts)
| File | Part | Scenes | Drawings that live in it |
|---|---|---|---|
| np-2-3.js | both | — | ApCell, Client (with Part 2's [P2] options), ClinicAir (+ `clinicAirGeo`), Spectrum (+ `specX`), ScanTable |
| np-2-3a.js | 1 | open, air, bands, steering, channels, interference (6) | NorthSite, AirtimeLane (exported to np-2-3b), WalkieTalkie, BandRings, BandTabs + BandPanel, the decisions card (air b6, final b0), HexPlan, BridgeRoad |
| np-2-3b.js | 1 | width, regulatory, dfs, ssid, multi, scan (6) | ChannelStrip5 (5 GHz numbers + DFS shading + one bonding tier at a time), the domain card, DfsSteps, PowerMeter (exported to np-2-3c), BssidGrid |
| np-2-3c.js | 1 | types, bridge, mesh, antennas, placements, final (6) | TypeView, BridgeView, KennelYard, Pattern (omni / patch / Yagi / dish, top view), Doughnut (side view), Placements, Polarity, PairCards |
| np-2-3d.js, np-2-3e.js, np-2-3f.js | 2 | Part 2's scenes (Part 2's R7: three builders) | Part 2's own drawings, incl. HqAir |
title, map, plan, next and homework (and Part 2's title, map, plan, next and homework) use teach.js and need no scene file.
LessonPlayer.js imports np-2-3a … np-2-3f; np-2-3.js comes with them and is built, linted alone and frozen first. **Part 1
takes three builder files of six scenes each** (2.1 and 2.2's Part 1 took two) because it has 19 content scenes; Part 2 takes
d, e and f (its R7, adopted).

---

## Chapter and lab alignment (both parts; the ONE list)
**Applied by the lead after v1 (2026-12-24):** items 1 (page 2 now reads "Picture Brightwater's waiting room with a
dual-band AP (Lab 32's WaitingAP is a single 2.4 GHz radio): it serves an old card reader…"), 2 (Lab 32 step 1 now sets
ExamAP to channel 1; step 2 puts WaitingAP on 6; step 1's verify says channel 1), 3 (page 2's 6 GHz row: "must use WPA3
(or Enhanced Open on an open network)"), 5 (Lab 50's briefing: "Brightwater's North clinic across town is getting
connected to headquarters."), 8 (page 1: "devices listen first, wait for a quiet moment, and rely on an acknowledgment
for each frame that arrives"), 12 (page 10: "except what guests need: DHCP for an address, and the guest subnet's own
DNS server and gateway") and 13 (Lab 33's passphrase is now Headquarters2026!). The narration can drop the "if your
ExamAP shows channel six" hedge. Left as they are: 4, 6, 7, 9 (labLabel), 10, 11, 14–17.

**Applied by the lead after the plan review, round 1 (v2):** item 18 (page 3's worked example: "Dropping to 20 or 40 MHz
gives many more channels (about 25 at 20 MHz), so neighbouring APs no longer have to share one"), item 19 (page 4: "All of 6
GHz is open for Wi-Fi in the U.S., but only the lower part is open in Europe"), item 20 (page 2's 2.4 GHz row: "almost every
Wi-Fi device supports it"), item 21 (page 3's analogy is now a road whose lanes each cross a one-lane bridge, with the
"where it breaks" row about radio lanes leaking at the edges), item 22 (Lab 32 step 2: "Channel: 6 (five channels from
ExamAP's 1, so they don't overlap)"), item 23 (page 4's worked example: "Channel 100 is the AP's configured channel, so after
the 30-minute wait many APs move back (once a fresh radar check on 100 comes up clear), and the next radar detection moves
them off again, dropping the tablets each time": the v2.1 wording). The v2 narration matches all six (width b5,
regulatory b2, bands b3, interference b6, homework b3, dfs b6). **Checked:** page 4's example (ch-2-3.js line 128) now
explains "twice a day" exactly as dfs b6 narrates and draws it (configured channel → 30-minute wait → a fresh radar
check → back to 100 → the next detection → off again); nothing on page 4 contradicts it.

Problems found where the chapter pages, the labs and the videos disagree. **Nothing here is applied by this plan** (the
brief: point them out, don't fix the chapter or labs), and **no item is MUST**: the video is written to work with the
files as they are. Each item says what the video does about it. Part 2's findings (its A1–A7) are items 11–17 below, so the
chapter keeps ONE list.
1. **The waiting room's access point, page 2 vs Lab 32.** Page 2's band-steering example (ch-2-3.js line 63) has a
   DUAL-BAND AP in the waiting room serving "an old card reader that only supports 802.11g, a dozen visitors' phones, and
   two staff tablets". Lab 32's WaitingAP (network-plus-guide.js lines 5133, 5164–5170) is a single-radio 2.4 GHz
   AccessPoint-PT broadcasting the STAFF network ("Visitors' Wi-Fi comes later"). The video draws page 2's AP as an amber
   what-if ("Picture a dual-band access point there", steering b0) and never calls it WaitingAP; the ssid scene's WaitingAP
   is Lab 32's. Optional page-2 edit: `Brightwater's waiting room has an old card reader` → `Picture Brightwater's waiting
   room with a dual-band AP (the one in Lab 32 is a single 2.4 GHz radio): an old card reader`.
2. **ExamAP's channel isn't fixed, so Lab 32 step 4's checkpoint isn't the same for every learner.** Lab 6 (line 1285)
   says "Leave the channel as it is"; Lab 32 step 1 (line 5149) says "a 2.4 GHz channel (often 1 or 6)", step 2 branches
   ("if ExamAP is on 1, use 6; if it's on 6, use 1 or 11"), WAITING_TOPOLOGY labels WaitingAP "ch 6", and step 4's
   checkpoint (line 5202) says "ExamAP is on 1 and WaitingAP on 6. Which channel should AnnexAP use?" (answer 11). A learner
   whose ExamAP sits on 6 built a different plan; the lab header (line 5) promises a checkpoint "that has the same answer
   for every learner". The video tells the lab's story (ExamAP 1, WaitingAP 6, AnnexAP 11: interference b5, homework b3)
   and (v1.1, after the lead's lab edit) says "Step one has you set ExamAP to channel one, so everyone's plan matches". Suggested lab edit (step 1's content, the
   smallest fix): `and write down the SSID, channel, authentication, and encryption.` → `and write down the SSID, channel,
   authentication, and encryption. If the channel isn't 1, set it to 1 now, so your plan matches the rest of this lab.`
   For the build 9: read the AccessPoint-PT default channel in Packet Tracer 8.x.
3. **6 GHz and WPA3: page 2 vs page 8.** Page 2's table (line 51) says 6 GHz "must use WPA3"; page 8 (line 237) says
   "6 GHz requires WPA3 (or Enhanced Open)", and CHECK bands 3's answer says "WPA3 (or Enhanced Open)". Part 1 says "it
   must use WPA3, the newest Wi-Fi security, or Enhanced Open on an open network" (bands b5, v1.1, matching page 2 as
   the lead edited it) and its pin says the same; Part 2 explains Enhanced Open (OWE). Optional page-2 edit: `must use WPA3` → `must use WPA3 (or Enhanced Open for open networks)`.
4. **Page 5's scan shows Brightwater-Guest, which no Brightwater AP broadcasts until Lab 34** (headquarters' WLC1, Part
   2). The scan is illustrative ("A survey app at Brightwater lists these networks"). The video calls its two APs "AP 1"
   and "AP 2" and never ties them to ExamAP / WaitingAP (whose BSSIDs are Packet Tracer's own MACs, read in Lab 32 step 1).
   Edit: none.
5. **The North clinic's timeline.** Page 4 (line 128) uses "Brightwater's North clinic… two miles from a regional
   airport" with no addresses; chapter 3.5's Lab 50 says "Brightwater has bought the North clinic across town" (10.62.0.0/16),
   which reads as a later purchase. The video uses page 4 exactly (open, dfs), with no addresses, no lab and no router
   name. Edit: owner's call (3.5's "has bought" → "connects", or leave it).
6. **Lab 32's "Autonomous AP" domain tag and debrief** (lines 5131, 5227) point to the autonomous vs lightweight page,
   which is Part 2's. The video names the word once (v2: ssid b5, "Notice, too, that you set up each access point by itself. That's called an
   autonomous access point; next class shows the alternative"), so the lab's tag isn't a new word. Edit: none.
7. **Lab 32's save is opened by no later lab** (brightwater-2-3-waiting.pkt; Lab 33 opens brightwater-2-2-core.pkt from
   Lab 31). Not a conflict, but the most likely hand-off mistake of the chapter: the video says it twice (homework b1 "no
   later lab opens that one", b4 "Lab thirty-three won't open tonight's file"), and Part 2's plan b-row says the same.
8. **CSMA/CA's acknowledgments.** Page 1 (line 19) describes CSMA/CA as "devices listen first and wait for a quiet
   moment"; the linked glossary entry `csmaca` adds the acknowledgments ("rely on acknowledgments to confirm each frame
   arrived"). The video teaches both (air b2–b3, v2 with the random wait), with "usually" because broadcast frames aren't acknowledged. Optional page-1
   edit: `devices listen first and wait for a quiet moment ([[csmaca|CSMA/CA]])` → `devices listen first, wait for a quiet
   moment, and rely on an acknowledgment for each frame ([[csmaca|CSMA/CA]])`.
9. **Lab 34's title has no colon** (line 5388: "Logins for Staff, a Lobby for Guests"), so teach.js's short name is all 36
   characters and its row label 44 (2.2 alignment 12's problem). Both intros pass `labLabel { 'ch2-3-logins-and-guests':
   'Lab 34: Logins for Staff' }` (Part 2's R3). Optional lab edit: `title: 'Logins for Staff, a Lobby for Guests',` → `title: 'Logins and
   Guests: 802.1X for Staff, a Lobby for Visitors',`.
10. **Spelling.** The chapter writes British forms (centred, neighbouring, car park, kilometres, recognises); the narration
    uses the American forms every earlier video uses (centered, neighboring, parking lot, kilometers). Edit: none.

11. **(Part 2's A1) The guest ACL's DNS line:** page 10's Brightwater-Guest example permits DNS to the guest server; Lab
    34 step 6's GUEST-IN has no DNS line and the GUEST pool hands out no DNS server. Part 2's video shows the lab's lines and
    says a DNS line goes first where guests get a DNS server.
12. **(A2) DHCP missing from page 10's layer-3 sentence** ("except the guest subnet's own DNS and gateway"); Lab 34's hint
    calls DHCP essential. Part 2 says "DHCP to get an address, and their own gateway".
13. **(A3) Lab 33's second passphrase "Northside2026!"** reads as a North-clinic setting on headquarters' Wi-Fi; Part 2
    never shows it.
14. **(A4) The 802.1X authenticator in the glossary** ("AP or switch") vs page 9 ("the AP, or the controller behind
    lightweight APs"); Part 2 follows page 9.
15. **(A5) Brightwater-Guest's security:** page 10 suggests Enhanced Open; Lab 34 uses WPA2-PSK (Packet Tracer has no OWE).
    Part 2 offers both.
16. **(A6) RADIUS 1645 in Packet Tracer** vs 1812 in the chapter: Lab 34's hint handles it; Part 2 says 1812 only.
17. **(A7) The page-12 drill's option C** ("Autonomous APs with a hidden SSID"): Part 2 names its real flaw (the hidden
    SSID). Part 2's file holds the suggested edits for 11–17.
18. **(v2, APPLIED by the lead) Page 3's width example** promised "each AP gets its own channel" at 20 or 40 MHz; it now says
    "many more channels (about 25 at 20 MHz), so neighbouring APs no longer have to share one". width b5 says the same.
19. **(v2, APPLIED) Page 4's 6 GHz line** said "parts of it are open in the U.S."; it now says all of 6 GHz is open in the
    U.S. and only the lower part in Europe. regulatory b2 says the same.
20. **(v2, APPLIED) Page 2's 2.4 GHz row** said "every Wi-Fi device supports it" (5 GHz-only devices exist); now "almost
    every". bands b3 says the same.
21. **(v2, APPLIED) Page 3's analogy** (a motorway whose rows contradicted each other) is now a road whose every lane crosses
    a bridge that holds one car at a time (v2.1 wording), with a "where it breaks" row. interference b6 narrates and draws it.
22. **(v2, APPLIED) Lab 32 step 2's channel instruction** was garbled; it now reads "Channel: 6 (five channels from ExamAP's
    1, so they don't overlap)". homework b3 and the labPanel note match.
23. **(v2, APPLIED) Page 4's North clinic example** didn't say why the move happens twice a day; it now says channel 100 is
    the configured channel, so after the 30-minute wait many APs move back once a fresh radar check on 100 comes up clear,
    and the next radar detection moves them off again, dropping the tablets each time (v2.1). dfs b6 narrates and draws
    exactly that.
24. **(Part 2's A8, APPLIED by the lead) Page 11's join step 4** ("The controller downloads its configuration") was reworded;
    Part 2's file has the details. Part 1 doesn't touch it.

**Video-only choices (no chapter edit; listed so reviewers don't flag them):**
- **V1** The decisions tracker: page 1's "decisions in this chapter" table becomes the class's thread (FeatureTracker, six
  decisions today, ticked at the end of each decision's scenes), and the final board walks them in page 12's order.
- **V2** Two worlds: the main clinic of Lab 32 (SW1, ExamAP, WaitingAP, ExamAP5, VetLaptop, Records) in air, bands b6,
  interference b5 and ssid; the North clinic only in open and dfs (page 4's own example). The waiting room's dual-band AP
  (page 2) is an amber what-if (alignment 1).
- **V3** The scan's two APs are "AP 1" and "AP 2" (alignment 4).
- **V4** The analogy (page 3, after width; v2: the lead's road whose every lane crosses a bridge that holds one car at a time) is drawn in
  interference b6, beside co- vs adjacent-channel, because its first rows are about lanes; its "merging two lanes" row is
  called back in width b0 ("bond").

---
## Goals (Part 1)
- Objective 2.3 ("Given a scenario, select and configure wireless devices and technologies.", objectives.js line 103) has
  **19 official leaf bullets**. **Part 1 teaches 14 of them fully**, all in the video, none left to the reading:
  | Leaf bullet (official wording) | Chapter page(s) | Where this video teaches it |
  |---|---|---|
  | Channel width | channels | width b0–b5 (bonding, the three costs, 2.4 at 20, 5 GHz numbering, office vs hospital) |
  | Non-overlapping channels | channels | channels b0–b5 (the arithmetic, 1 / 6 / 11), interference b0–b7 (co- vs adjacent-channel, G1, the pattern, Lab 32) |
  | 802.11h | regulatory | dfs b0–b9 (DFS's three steps, TPC, the DFS channels, the payoff, why it repeats, the fix) |
  | 2.4GHz | bands, channels | bands b2–b3, b6–b7; channels; width b2 |
  | 5GHz | bands, regulatory | bands b4; width b1, b3; dfs b4–b7 |
  | 6GHz | bands, encryption | bands b5, b7 (Wi-Fi 6E / 7, WPA3 named; Part 2 explains WPA3 and Enhanced Open) |
  | Band steering | bands | steering b0–b6 |
  | Basic service set identifier (BSSID) | ssid | ssid b1–b2, b5; multi b0–b1; scan b3–b5, b8 |
  | Extended service set identifier (ESSID) | ssid | ssid b3–b5; scan b5, b8; final b1 |
  | Mesh networks | network-types | mesh b0–b4 |
  | Ad hoc | network-types | ssid b6 (IBSS), types b2–b3 |
  | Point to point | network-types, antennas | bridge b0–b2; placements b3–b4 |
  | Infrastructure | network-types | types b1; mesh b4 |
  | Omnidirectional vs. directional | antennas | antennas b0–b6; placements b0–b6 |
  Part 2 owns the other five (WPA2, WPA3, Captive portals, Pre-shared key (PSK) vs. Enterprise, Autonomous vs. lightweight
  AP); Part 1 names WPA3 (bands b5) and "autonomous" (ssid b5) only as words.
- The chapter's `supporting` topics on Part 1's pages, both taught: **shared air, half duplex, CSMA/CA** (air b1–b5) and
  **regulatory domains and country codes** (regulatory b0–b3). ("Choosing a design for a scenario", page 12, is Part 2's
  page; final b0–b1 gives Part 1's half of it.)
- What Part 1 must make understood (each idea = what it is → how it works step by step → a Brightwater example → a second
  example or angle → why it matters, job + exam):
  - the AP as a bridge (Lab 6's MAC table); shared air → one talker per channel → half duplex; CSMA/CA = listen first,
    send when quiet, acknowledgments and resends; airtime as the shared resource (ten laptops, the walkie-talkie); a slow
    device holds the channel longer; why a crowded room is slow with full bars;
  - frequency, hertz, GHz / MHz; bands and channels; the range-vs-room trade-off; each band's strengths, weaknesses and
    typical use (3 / ~25 / up to 59 channels at 20 MHz in the U.S.; 6 GHz = Wi-Fi 6E / 7 + WPA3); a b/g-only device can't see
    5 / 6 GHz (Lab 32 step 5: VetLaptop's 2.4 GHz-only card can't see ExamAP5);
  - band steering's four steps in order (the 5 GHz probe first, the held 2.4 reply, the 5 GHz answer, the 2.4-only device
    still answered), 802.11v as the politer suggestion, the two conditions (same name, same security), AP / controller
    feature, dual-band only, the two exam symptoms;
  - the 1 / 6 / 11 arithmetic one number at a time (5 MHz steps, ~20 MHz signals, ±10 MHz, 1 covers 2 and 3, runs into 4,
    touches 5; 4 apart = 20 MHz touch, 5 apart = 25 MHz gap; the only trio); co-channel (take turns, ~half each, works) vs
    adjacent-channel (can't decode, don't wait, collide, resend: worse) with G1; the repeating pattern; Lab 32's 1 / 6 / 11
    plan; the road with bridges that hold one car at a time mapped and where it breaks;
  - channel width: bonding (40 / 80 / 160 / 320 and which standard), ~2× speed per doubling, the three costs (fewer
    channels 25 / 12 / 6 / 2–3, more noise, 2.4 has no room: a 40 MHz channel overlaps two of the three), why 5 GHz
    numbers jump by four, the single office vs the 20-AP hospital floor;
  - regulatory domains (FCC, ETSI), the three things they decide, 12 / 13 / 14, 6 GHz in the U.S. vs Europe, the country
    code and what a wrong one does;
  - 802.11h = DFS + TPC; DFS's fixed order (listen first, usually 60 s; leave + tell clients; avoid ≥ 30 min); TPC; the U.S.
    DFS channels and the radar-free ones; the open's log read and solved (not a fault, the fix is a non-DFS plan, 9 channels
    instead of 25); the one-minute boot wait;
  - SSID (≤ 32 characters, beacons), service set, BSS / BSSID (Lab 32 step 1: Port 1's MAC), ESS / ESSID (WaitingAP),
    roaming (Lab 32 step 3: what stays, what changes), IBSS; one BSSID per SSID per radio (2 × 2 = 4), SSID → VLAN (named),
    beacon airtime; reading a scan column by column (G2); hiding the SSID isn't security, and why it's worse;
  - infrastructure vs ad hoc (+ Wi-Fi Direct, the unexpected ad hoc network), point to point (+ multipoint, the rented
    office), mesh (root, hops, self-healing, the per-hop cost, the kennel yard), the two questions that tell them apart;
  - antennas shape, they don't add; gain, dB, dBi, isotropic; omni (doughnut, higher gain flattens it) vs directional (patch
    60–90°, Yagi 20–40°, dish / grid); choosing by where the users are; keeping the signal out of the parking lot; the
    three placements (G3), polarization, the legal limit.
- Reading-only on Part 1's pages (named in the video at most, detail left to the page): the 10-minute European weather-radar
  channels' numbers (120–128; dfs b1 says "some European weather radar channels"), the band-steering note's exact phrasing
  (steering b6 speaks it as the pin), the road analogy's mapping table (interference b6 draws it), page 7's "patch or panel" table's
  typical uses beyond the three placements.
- Labs (network-plus-guide.js, chapter '2.3'): **Lab 32 follows this video** (shared learning path):
  - **Lab 32 "Two Access Points, One Network"** (`ch2-3-two-aps-one-network`, 40 min, opens **brightwater-2-1-backup.pkt**,
    Lab 27's save; saves **brightwater-2-3-waiting.pkt**, which no later lab opens). Everything it needs is taught here:
    step 1 SSID / channel / BSSID = Port 1's MAC (ssid b0–b2), step 2 WaitingAP with the same SSID on a non-overlapping
    channel = one ESSID, two BSSIDs (ssid b3–b4; interference b5), step 3 roaming during `ping -t` (ssid b5), step 4 the 1 /
    6 / 11 plan on paper, channel 3's adjacent-channel problem and no 40 MHz on 2.4 (interference b2, b5; width b2), step 5
    the 5 GHz AccessPoint-PT-A a 2.4-only card can't see (bands b6; steering b5). Its five checkpoints: "the MAC address of
    Port 1" (ssid b2), "an ESS: one ESSID, two BSSIDs" (ssid b3–b4), "the BSSID it is connected to" (ssid b5), "11" (channels
    b4; interference b5), "its card only supports 2.4 GHz" (bands b6).
  - **Labs 33 and 34** are pointed to at plan b2 and homework b4 ("Lab thirty-three won't open tonight's file"); both are
    Part 2's homework.

### Quiz map (every pretest item, page check and quiz item on Part 1's pages → where this video teaches it)
Positions in src/data/guides/network-plus/ch-2-3-practice.js (PRETEST 1–5, CHECKS by page, QUIZ 1–23).
| Item | Answer | Taught in |
|---|---|---|
| PRETEST 1 three 2.4 GHz channels that don't overlap | 1, 6, 11 | channels b4–b5, interference b7 |
| PRETEST 2 what a BSSID identifies | one AP radio serving one SSID | ssid b1–b2, multi b0, scan b8 |
| PRETEST 4 antenna for an AP in the middle of a ceiling | omnidirectional | antennas b2, placements b0 |
| CHECK wireless-basics 1 why Wi-Fi is half duplex | devices share the air and take turns | air b1–b3 |
| CHECK wireless-basics 2 when two side-by-side APs can both transmit | separate, non-overlapping channels | bands b1, interference b4 |
| CHECK bands 1 longest range through shelving and walls | 2.4 GHz | bands b2–b3, b7 |
| CHECK bands 2 dual-band laptops keep joining 2.4 | band steering | steering b0–b3, b6 |
| CHECK bands 3 true about 6 GHz | WPA3 (or Enhanced Open) + Wi-Fi 6E / 7 | bands b5, b7 (alignment 3: Enhanced Open is Part 2's) |
| CHECK channels 1 APs on channels 1 and 3 | they overlap and interfere | interference b2 |
| CHECK channels 2 20 APs at 160 MHz | neighbours share the few wide channels | width b1, b5 |
| CHECK regulatory 1 the two 802.11h features | DFS and TPC | dfs b0, b9 |
| CHECK regulatory 2 "radar detected" near an airport | normal DFS; use non-DFS channels if drops matter | dfs b5–b7 (the B option's distractors A, C, D refuted in b7 and regulatory b3) |
| CHECK ssid 1 a phone walks to another AP | ESSID stays, BSSID changes | ssid b4–b5 |
| CHECK ssid 2 why hiding the SSID protects nothing | the name appears when devices connect | scan b6 |
| CHECK network-types 1 two buildings 800 m apart across a river | point to point with directional antennas | bridge b0–b1 |
| CHECK network-types 2 mesh's main trade-off | each wireless hop lowers throughput | mesh b1 |
| CHECK antennas 1 a higher-gain omni antenna | farther sideways, less above and below | antennas b3 |
| CHECK antennas 2 a 40 m corridor from one end | a patch antenna pointed down it | placements b1–b2 (G3) |
| QUIZ 1 ten laptops on one channel | they share the air and take turns | air b4 |
| QUIZ 2 why adjacent-channel is worse than co-channel | overlapping APs can't decode each other, so they don't take turns | interference b2, b4, b7 |
| QUIZ 3 most channels, Wi-Fi 6E / 7 only | 6 GHz | bands b5 |
| QUIZ 4 how a dual-band AP steers a dual-band phone | delays its 2.4 GHz replies to a device heard on 5 GHz | steering b2 |
| QUIZ 5 a 5 GHz AP waits a minute after a reboot | DFS listening for radar | dfs b1, b8 |
| QUIZ 6 what decides allowed channels and power | the country code (regulatory domain) | regulatory b2–b3 |
| QUIZ 7 two SSIDs on each of two radios | 4 BSSIDs | multi b1 |
| QUIZ 8 every frame through an AP | infrastructure | types b1 |
| QUIZ 9 three barns, one cabled farmhouse | mesh APs relaying to a cabled root | mesh b0, b3–b4 |
| QUIZ 10 a weak point-to-point link, dishes aimed right | same polarization at both ends | placements b4 |
| QUIZ 11 narrowest, longest-reaching beam | parabolic dish | antennas b4 |
| QUIZ 22 why 2.4 GHz stays at 20 MHz | a 40 MHz channel overlaps two of the three clean channels | width b2 |
| QUIZ 23 Brightwater-Staff from three APs with three addresses | three BSSIDs in one ESS | ssid b3–b4, scan b5 |
| CHECK compare 2 (page 12, Part 2's page) band steering vs roaming | roaming moves between APs | steering b5, final b1 |
| page 12's drill "Plan the channels" (1, 3, 5 / 1, 6, 11 / 6, 6, 6 / 1, 5, 9) | 1, 6, 11 | interference b3–b4, channels b5 (1, 5, 9) |
| QUIZ 20 matching (page 12): link two buildings / cover a yard / per-user logins / visitors accept terms | — | the first two rows here (bridge, mesh); the last two are Part 2's |
Items on Part 2's pages that Part 1 touches: QUIZ 12 / 13 (WPA2 / WPA3) are Part 2's; Part 1 only names WPA3. **Nothing on
Part 1's pages is answerable only from the reading.**

### Coverage (14 leaf bullets + 2 supporting topics → scenes)
wireless-basics → air · bands → bands, steering · channels → channels, interference, width · regulatory → regulatory, dfs
(+ open) · ssid → ssid, multi, scan · network-types → types, bridge, mesh (+ ssid b6) · antennas → antennas, placements (+
bridge) · all → final.

## Length
Counted by script from the SAY lines below (scratchpad l23/plancheck.mjs; pins included): see "Motion plan check" for the
per-scene table and the totals: **5,772 words, 122 beats, 23 scenes ≈ 38.0 min at 152 words a minute (≈ 36.1 at 160)**,
under the 40-minute ceiling (v2 added ≈ 550 words of round-1 fixes: the CSMA/CD contrast, the random wait, why the tablets
drop and why it repeats, memory aids, what-can-wait lines, the bridge analogy, first-person teacher lines). The series plan's "~17.5 min" predates the build standard and its depth rule; seven pages
with 14 leaf bullets, three predicts and the slow parts the brief names (half duplex and airtime, the 1 / 6 / 11
arithmetic, co- vs adjacent-channel, DFS's sequence, the scan column by column, dBi) need about twice that.
- No duration is spoken for the video itself (the map shows the recorded minutes on its `minutesCue`); the homework's
  "about fifty-five minutes" for pages 1–7 (3,893 of 6,944 words × 95 min ≈ 53) and Lab 32's "about forty minutes" (the
  lab file) are spoken once each; "an hour and a half" = 55 + 40 = 95 min.
- **The halfway point** is said at ssid b0, after 3,359 of 5,772 words (58%); the DFS scene (49–58%) and its payoff (dfs b5–b7) land just before it, which map
  b2 calls "right around the halfway point".

## Addresses and names (one source of truth: the labs and the chapter pages; every number checked by script)
- **Brightwater Veterinary Clinic**; mentor **Dana**; the learner is the junior tech. No other people.
- **The main clinic (Lab 32, WAITING_TOPOLOGY, network-plus-guide.js lines 250–261, built on FAILOVER_TOPOLOGY):** **SW1**,
  **Records** (Server, **192.168.10.10**, SW1 Fa0/3), **R1** (not drawn in Part 1), **ExamAP** (AccessPoint-PT from Lab 6,
  SW1 **Fa0/4**, SSID **Brightwater-Staff**, WPA2-PSK, AES), **VetLaptop** (Laptop-PT with the **WPC300N**, a 2.4 GHz
  Wireless-N card; static **192.168.10.20**, gateway 192.168.10.1), **WaitingAP** (AccessPoint-PT, SW1 **Fa0/7**, same SSID /
  passphrase / AES, channel **6** in the lab's story), **ExamAP5** (AccessPoint-PT-A, 802.11a, 5 GHz, SW1 **Fa0/8**, channel
  **36**), **AnnexAP** (planned on paper only, channel **11**). ExamAP's channel: **1** in the lab's story (step 4's
  checkpoint), which Lab 32 step 1 now sets (alignment 2, applied by the lead). The video shows no MAC numbers for these APs (Packet Tracer
  makes its own): "BSSID: radio's MAC" / "Port 1 · radio · MAC …". The passphrase (Clinic2026!) is never shown or said.
- **The North clinic (page 4 only):** two miles from a regional airport; the AP's log "radar detected on channel 100,
  moving to channel 40"; the staff tablets drop for a few seconds twice a day. No addresses, no device names.
- **The waiting room's dual-band AP (page 2):** a what-if (alignment 1), with an 802.11g-only card reader, two staff tablets
  and a dozen visitors' phones.
- **The scan (page 5):** AP 1 base **00:1a:2b:3c:4d**: Brightwater-Staff **…:10** ch **1**, Brightwater-Staff **…:18** ch
  **44**, Brightwater-Guest **…:11** ch **1**; AP 2 **00:1a:2b:5e:6f:10**, Brightwater-Staff ch **6**. The multi scene's 2 × 2
  grid uses the same base and numbering (…:10 / …:11 on 2.4, …:18 / …:19 on 5), so the two scenes agree.
- **The kennel yard (page 6):** the annex with fiber (chapter 1.5's Lab 14 "Across the Parking Lot"), two mesh APs on light
  poles, a root AP cabled in the annex; the rented office across the road (a point-to-point bridge).
- **The placements (page 7):** the waiting room (ceiling omni), the kennel corridor (40 m × 3 m, AP at one end: patch), the
  office across the road (two parabolic or grid antennas).
- **Numbers** (scratchpad l23/checks.py, Python): 2.4 GHz channel n centred at 2407 + 5 n MHz (1 → 2412, 2 → 2417, 11 →
  2462, 14 → 2484); a 20 MHz signal spans centre ± 10; channels 1 | 5 touch at 2422; 1 | 6 leave a 5 MHz gap (2422–2427);
  {1, 6, 11} is the only trio in 1–11 with every gap ≥ 5; a 40 MHz channel on 1 + 5 (centre 2422) spans 2402–2442 and
  overlaps channels 1 and 6; U.S. 5 GHz: 25 channels at 20 MHz, 12 at 40, 6 at 80, 2 at 160 (+1 with channels above 165 in
  newer rules, so "2 or 3"); DFS 52–64 (4) + 100–144 (12) = 16; radar-free 36–48 (4) + 149–165 (5) = 9; 5 GHz numbers step by
  4 because a 20 MHz channel = 4 × 5 MHz; 6 GHz U.S.: 59 channels at 20 MHz (1, 5 … 233); +3 dB = ×1.995, +10 dB = ×10; 2
  SSIDs × 2 radios = 4 BSSIDs; the scan: 4 rows = 4 BSSIDs, AP 1 has 3, Brightwater-Staff 1 ESSID over 2 APs and 3 BSSIDs;
  reading 3,893 / 6,944 × 95 = 53.3 min; 55 + 40 = 95 min.
- **Spoken numbers** are words (Shared sections → Spoken-number conventions); the IOS / Packet Tracer lines the narration
  quotes are "radar detected on channel one hundred, moving to channel forty" (open b1, dfs b5) and nothing else (Part 1
  has no CLI).

## Story
- **Cold open (the problem):** Brightwater's North clinic, two miles from a regional airport. Twice a day, the staff
  tablets drop off Wi-Fi for a few seconds, then come back by themselves. Nobody changed a setting. The AP's log has one
  line: "radar detected on channel 100, moving to channel 40". Is the AP broken? Raise its power? Replace it? Promise: by the
  end of the class you'll read that line and know the fix.
- **Thread 1, the dock chip:** "Radar on 100 → 40: why?" docks at the end of the open (open b2) and leaves with the title (a
  story chip never sits on screen while a different answer is taught, the 1.4 lesson); it returns in dfs b0 (with its "fix: ?" slot), gets its ✓ on
  «job» (dfs b6) and its fix on «stability» (dfs b7), and leaves at dfs b8.
- **Thread 2, the six decisions:** page 1's decision table becomes the class's checklist (air b6): which band, channel and
  width, what the law allows, the network's name, how devices connect, where the signal goes. Each is opened on its scene's
  first words ("Decision one: which band", bands b0) and ticked with its NAME on a spoken line at the end of its last scene
  ("That's decision one, the band", steering b5; width b5; dfs b8; scan b7; mesh b4; placements b5). Nothing ticks early;
  no line says "done" twice.
- **Thread 3, Lab 32's world:** the main clinic's ExamAP (Lab 6) and VetLaptop recur: air b0 (the AP as a bridge), bands b6
  (VetLaptop can't see ExamAP5), steering b5 (it can't be steered), interference b5 (the 1 / 6 / 11 plan), ssid b2–b5
  (BSSID, WaitingAP, roaming), homework.
- **Payoff:** dfs b5–b7: the log line read on the 5 GHz strip (channel 100 inside the DFS hatching, channel 40 in the
  radar-free group); why the tablets still drop for a moment (b5); why it happens twice a day: 100 is the AP's configured
  channel, so after the 30-minute wait many APs move back once a fresh radar check comes up clear, and the next detection
  moves it off again (b6, drawn as a half-drawn 40 → 100 arrow, the 60 s check, the move back and a second ping); "That short drop twice a day isn't a fault. It's DFS doing its job"; and the fix drawn as the plan
  (36–48 and 149–165, nine channels instead of twenty-five, "so there's no DFS channel to go back to"), with each of the
  open's three chips answered (b7). final b2 restates it in one sentence beside the six decisions.

## Scenes

| # | id | title | page | hero animation | pins / labs | ≈ min |
|---|---|---|---|---|---|---|
| 1 | open | The access point that keeps moving | regulatory (worked example) | `north-open` (new; NorthSite, ApCell, Client, LogLines) | — | 0.8 |
| 2 | title | The Air: Bands, Channels, and Names | — | `title-icons` (reused) | — | 0.1 |
| 3 | map | The chapter map | — | `part-map` (reused, two parts) | — | 0.8 |
| 4 | plan | Class plan | — | `class-plan` intro (reused) | Labs 32–34 (rows) | 0.8 |
| 5 | air | One channel, one talker | wireless-basics | `air-share` (new; ClinicAir `exam`, AirtimeLane, the decisions card) | — | 2.2 |
| 6 | bands | Three bands | bands | `bands-three` (new; BandRings, BandTabs + BandPanel, ClinicAir) | Lab 32 (strip), exam pin | 2.7 |
| 7 | steering | Band steering | bands | `band-steer` (new; ApCell what-if, Client, SteerSteps) | exam pin | 2.6 |
| 8 | channels | Why one, six, and eleven | channels | `chan-math` (new; Spectrum) | page card (p3 planner) | 1.9 |
| 9 | interference | Same channel, or overlapping? | channels | `chan-interfere` (new; Spectrum, ApCell, AirtimeLane, HexPlan, BridgeRoad) | G1, Lab 32 (strip), exam pin | 2.7 |
| 10 | width | Channel width | channels | `chan-width` (new; ChannelStrip5, Spectrum) | — | 2.3 |
| 11 | regulatory | Each country's rules | regulatory | `reg-domain` (new; three compact Spectrum axes, the domain card, ApCell, Client) | — | 1.6 |
| 12 | dfs | Radar and DFS | regulatory | `dfs-radar` (new; DfsSteps, PowerMeter, ChannelStrip5, LogLines) | payoff, exam pin | 3.6 |
| 13 | ssid | SSID, BSSID, and ESSID | ssid | `ssid-names` (new; ClinicAir `lab32`, ApCell, Hull, LabStrip) | Lab 32 (strip ×2) | 2.7 |
| 14 | multi | One access point, several names | ssid | `multi-ssid` (new; ApCell, BssidGrid, AirtimeLane) | — | 0.7 |
| 15 | scan | Reading a scan | ssid | `scan-read` (new; ScanTable) | G2, exam pin | 2.7 |
| 16 | types | Infrastructure and ad hoc | network-types | `net-types` (new; TypeView) | — | 1.2 |
| 17 | bridge | Point to point | network-types | `net-bridge` (new; BridgeView) | — | 0.8 |
| 18 | mesh | Mesh | network-types | `net-mesh` (new; KennelYard) | — | 1.4 |
| 19 | antennas | Shaping the signal | antennas | `ant-shape` (new; Pattern, Doughnut) | — | 2.1 |
| 20 | placements | Three placements | antennas | `ant-place` (new; Placements, Polarity) | G3, exam pin | 1.4 |
| 21 | final | Today's six decisions | all | `air-final` (new; the decisions card, PairCards) | — | 1.1 |
| 22 | next | The map, done | — | `part-map` closing (reused) | — | 0.4 |
| 23 | homework | Homework | — | `class-plan` homework + `labPanel` (Lab 32) | Lab 32 (rows + panel) | 1.3 |

Words, beats and minutes per scene: "Motion plan check". **No match cuts:** every transition dissolves (each scene's set is a
new drawing; the tracker is drawn by every scene from bands to placements in the same place, so it reads as continuous).

---
### 1 · open — The access point that keeps moving (`north-open`, new; NorthSite, ApCell, Client, LogLines)
Set from frame 1 (nothing carries over): the **NorthSite** drawing (np-2-3a.js): a dashed building outline "North clinic"
(desktop x 60–520, y 120–430, name start-anchored (76, 146), 20 / 800; phone x 24–516, y 96–390, name (40, 122)) with an
ApCell inside (desktop (290, 200), name "access point" (290, 242), its ch pill (290, 270) at 0 until b1 «hundred»; phone
(270, 170) / (270, 210) / (270, 236)), three tablets (Client `tablet`, unnamed; desktop (150, 360), (290, 380), (430, 360);
phone (110, 300), (270, 316), (430, 300)) with full Wi-Fi bars and air links to the AP, the AP's arcs pulsing. Right of the
building (desktop) / under it (phone) the airport slot is EMPTY until b0 «miles». The top lane and the lower band (desktop
y 450–520 / phone y 400–640) are empty. Desktop: airport StoryGlyph `airport` s 1.6 at (800, 270), label "regional airport"
(800, 330), a radar sweep (a dashed circle r 44 at (800, 196) with a line turning once per 2 s), the distance line x 540–740,
y 270 with "2 miles" centred above (640, 258). Phone: airport s 1.2 at (420, 456), label "airport" (420, 504), the sweep r 26 beside it
at (476, 436) (phone N16: clear of the glyph), a dotted line from the building's bottom edge (400, 390) to the sweep with "2 miles" start-anchored (300, 456).

b0 SAY: "Here's Brightwater's North clinic, two miles from a regional airport. Twice a day, the staff tablets drop off the Wi-Fi for a few seconds, and then they come back on their own."
| cue | said | desktop | phone |
|---|---|---|---|
| «North» | Brightwater's North clinic | the building outline glows; "North clinic" pulses | = |
| «miles» | two miles from | the distance line draws (0.6 s) with "2 miles" | the dotted line + "2 miles" |
| «airport» | a regional airport | the airport glyph + label pop; the radar sweep starts turning | = |
| «Twice» | twice a day | top-lane chip "twice a day" with a stopwatch glyph (start-anchored (40, 46)) | top lane (no tracker yet) |
| «tablets» | the staff tablets | the three tablets glow, left to right (0.2 s apart) | = |
| «drop» | drop off the Wi-Fi | the three tablets' bars empty and their air links fade; amber "no Wi-Fi" tags (sfx pop) | = |
| «seconds» | for a few seconds | a small "a few seconds" tag under the middle tablet (290, 418), inside the building | (270, 368) |
| «back» | they come back on their own | bars refill, links return (0.5 s); the tags fade | = |

b1 SAY: "Nobody changed a setting. Each time, the access point's log shows the same line: radar detected on channel one hundred, moving to channel forty."
| cue | said | desktop | phone |
|---|---|---|---|
| «changed» | nobody changed a setting | a "no changes" tag on the AP's left (200, 200), end-anchored (sfx pop) | start-anchored right of the AP (316, 176) |
| «log» | the access point's log | the LogLines card frames in the lower band (x 60–900, y 452–516, title "AP log") | x 24–516, y 530–616 |
| «same» | the same line each time | a small "×2 a day" badge at the card's title (end-anchored (890, 470)) | (500, 552) |
| «radar» | radar detected on | its entry types "radar detected on" (mono 19, 0.6 s) | line 1 at y 572 |
| «hundred» | channel one hundred | the entry continues "channel 100,"; the AP's ch pill "ch 100" appears | = |
| «moving» | moving to channel 40 | the entry finishes "moving to channel 40" | line 2 at y 598 |
| «forty» | channel forty | the ch pill flips "ch 100" → "ch 40" with an amber outline (the beat's last word: the flip is instant) | = |

b2 SAY: "Radar? Is the access point broken? Should Dana raise its power, replace it, or change something else? Hold that question."
| cue | said | desktop | phone |
|---|---|---|---|
| «Radar» | radar? | a "?" pill (amber) just ABOVE the log's word "radar" (the word stays readable) | end-anchored after the entry's end (500, 572), not on the card's title row (phone N16) |
| «broken» | is the access point broken? | a "?" pill at the AP's top-right | = |
| «power» | raise its power | option chip "raise the power?" in the right column, start-anchored (600, 376); the airport's label fades | the airport group (glyph, label, sweep, "2 miles") fades; chip (40, 412) (clear of the building's bottom edge at 390: phone N16) |
| «replace» | replace it | chip "replace the AP?" (600, 410) (a 34-unit pitch: the chips never touch) | (40, 448) |
| «else» | change something else | chip "change something else?" (600, 444) | (40, 484); the log card stays at y 530–616 |
| «Hold» | hold that question | the three chips fold into one dock chip "Radar on 100 → 40: why?" that slides to the top lane | top lane |

b3 SAY: "By the end of today's class, you'll read that log line like a network tech, and you'll know the fix. To get there, we start with the air itself: how devices share it, the bands and channels, and the names Wi-Fi networks use."
| cue | said | desktop | phone |
|---|---|---|---|
| «class» | by the end of today's class | the dock chip pulses | = |
| «read» | you'll read that log line | the log entry glows | = |
| «fix» | you'll know the fix | a dashed empty "fix: ?" slot under the dock chip (40, 80) | (40, 86) |
| «air» | the air itself | the building, AP and tablets dim to 30%; the log card leaves | = |
| «share» | how devices share it | topic chip 1 "sharing the air" in the lower band (x 200, y 480) | 2 × 2 grid: (40, 500) |
| «channels» | the bands and channels | chips 2–3 "bands", "channels" (x 420 / 560) | (280, 500), (40, 540) |
| «names» | the names Wi-Fi networks use | chip 4 "names" (x 700) | (280, 540) |
- Motion: b0 the site, distance, airport, the tablets' drop and return; b1 the "×2 a day" badge, the log typing in three
  parts, the channel flip; b2 the question pills and three option chips folding into the dock chip; b3 the dim and four
  topic chips. One mover per cue. Longest quiet ≤ 10 words (b3 between «fix» and «air»).
- Phone: the building fills y 96–390, the airport under it until b2 «power», the log card at y 530–616 (it never moves); the
  option chips at y 404 / 440 / 476 (36 pitch) once the airport group has gone; the dock chip takes the top lane at b2
  «Hold» and leaves with the title's dissolve; the "fix: ?" slot at (40, 86) leaves with it and RETURNS with the chip in
  dfs b0.
- Story rule (cold open): only symptoms and "?" here; DFS is named first in dfs b0, why it repeats twice a day in dfs b5, and
  the fix in dfs b6.
### 2 · title — The Air: Bands, Channels, and Names (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 2.3 · Part 1', title: 'The Air: Bands, Channels,
and Names', sub: 'Sharing the air, bands, channels and DFS, SSIDs and BSSIDs, network types, antennas.' (v2, phone S3: 3 phone lines at 32, 2 desktop), icons:
['wifi', 'tablet', 'phone', 'dish', 'wifi'], pill: { text: 'Part 1 of 2', cue: 'p1' } }`. The title reuses no lab name (Lab 32
"Two Access Points, One Network", Lab 33 "A Controller Takes Over", Lab 34 "Logins for Staff, a Lobby for Guests") and
promises only Part 1's topics. Desktop: 35 characters → two lines at 64 ("The Air: Bands," / "Channels, and Names"). Phone:
the same two lines at 50; sub 3 lines of ≤ 32 (checked with wrapText 32).

b0 SAY: "This is chapter two point three: wireless devices and technologies. Part one: the air, its bands, channels, and names."
| cue | said | desktop | phone |
|---|---|---|---|
| «wireless» | wireless devices | the sub fades in (the dock chip leaves with the 0.4 s dissolve; title-icons doesn't draw it) | = |
| «technologies» | and technologies | the kicker glows once | = |
| «one→p1» | part one | the pill "Part 1 of 2" | = |
- Motion: the sub, the kicker glow, the pill (19 words ≈ 7.5 s; the icons' idle motion runs throughout).

### 3 · map — The chapter map (`part-map`, two parts)
visual: `CHAPTER_2_3_MAP` (Shared sections), current 0, previewCue 'preview', minutesCue 'mins', itemCues ['i1' … 'i7'],
peekCues { peek2: 1 }, peekItemCues { 1: ['pk1', 'pk2', 'pk3', 'pk4'] }, brightenCues { teach: 0, today2: 0 }, peekEndCue
'seven1', tags [{ text: '1 · 6 · 11', cue: 'count1', dur: 2.6, at: [456, 300], anchor: 'end', pAt: [500, 316], pAnchor:
'end' }, { text: '← radar', cue: 'radar2', at: [456, 336], anchor: 'end', pAt: [500, 350], pAnchor: 'end' }, { text: '→ Lab
32', cue: 'lab2', at: [456, 372], anchor: 'end', pAt: [500, 384], pAnchor: 'end' }] (v2, motion M7 / M8: the three tags are
part-map's existing `tags`; no per-item pulse option is used or needed). Item baselines from the code: desktop 112 + 70 + 28 +
18 + 36 n (item 3 = 300, item 4 = 336, item 5 = 372); phone (two-line title) 248 + 34 n (item 3 = 316, item 4 = 350, item 5 =
384, the last, item 7, = 452 < 484). The tags are short ("1 · 6 · 11" ≈ 110, "← radar" ≈ 102, "→ Lab 32" ≈ 108 wide), so they
start right of every item's text (the longest, "• Rules for the air (DFS)", ends ≈ 339 desktop / 330 phone). CHECK at build
that a tag pill's `y` is its text baseline.

b0 SAY: "Here's the map. This chapter is two classes. Today is about the air: how Wi-Fi shares it, the bands and channels it uses, the rules for using them, and how networks are named. Next class is about locking it and running it: encryption, logins, guest networks, and the controllers that run many access points at once."
| cue | said | desktop | phone |
|---|---|---|---|
| «map→here» | the map | both cards + "You are here" on Part 1 | Part 1's card open, Part 2's one-line card under it |
| «classes→mins» | two classes | "about N min" on each card | = |
| «air→preview» | today is about the air | Part 1's seven items fade in at 35%, 0.5 s apart | = |
| «rules→teach» | the rules for using them | Part 1's card glows once (brightenCues) | = |
| «Next→peek2» | next class | Part 2's card rings | Part 2's card opens on top (the 1.4 swap) |
| «encryption→pk1» | encryption | "Encryption: WPA2 and WPA3" brightens | = |
| «logins→pk2» | logins | "Logins: PSK and 802.1X" | = |
| «guest→pk3» | guest networks | "Guest networks" | = |
| «controllers→pk4» | the controllers | "Controllers and lightweight APs" | = |

b1 SAY: "Today has seven stops. Sharing the air. The three bands. Channels, and why only three of them count on two point four. The rules each country sets, including radar. The names: SSID and BSSID. The ways devices connect. And antennas, which decide where the signal goes."
| cue | said | desktop | phone |
|---|---|---|---|
| «seven→seven1» | seven stops | Part 2's ring settles (peekEndCue) | Part 1's card opens again |
| «Sharing→i1» | sharing the air | "Sharing the air" to full | = |
| «bands→i2» | the three bands | "Bands" | = |
| «Channels→i3» | channels | "Channels" | = |
| «count→count1» | why only three count | tag "1 · 6 · 11" on item 3's line for 2.6 s | = |
| «radar→i4» | the rules, including radar | "Rules for the air (DFS)" | = |
| «BSSID→i5» | SSID and BSSID | "Names: SSID and BSSID" | = |
| «connect→i6» | the ways devices connect | "Network types" | = |
| «antennas→i7» | antennas | "Antennas" | = |

b2 SAY: "Everything Lab thirty-two needs is in today's class, and the radar log from the opening gets solved right around the halfway point."
| cue | said | desktop | phone |
|---|---|---|---|
| «thirty-two→lab2» | Lab 32 | "→ Lab 32" on item 5's line | = |
| «class→today2» | in today's class | Part 1's card glows (brightenCues) | = |
| «radar→radar2» | the radar log | "← radar" on item 4's line | = |
- Motion: cards, previews, the ring and four peeks, seven items on their words, three tags. Longest quiet ≤ 12 words.
- Phone: Part 1's card open with its seven items (the last at y 452); Part 2's card opens on «Next» (its four topics
  light) and folds back on «seven»; the three tags end-anchored at x 500 on items 3, 4 and 5.
### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l32', 'v2', 'p2', 'l33', 'l34', 'quiz']; previewRows: true; labDesc `LAB_DESC_2_3`; labLabel {
'ch2-3-logins-and-guests': 'Lab 34: Logins for Staff' }; lineCues { l32: { desc: 'd32', opens: 'o32' } }; rowPulse {
net0: 'l32', name1: 'l32', roam1: 'l32', file1: 'l32', backup1: 'l32', core2: 'l33', ctl2: 'l33', chain2: 'l34', guest2: 'l34' }; heights (Shared sections,
Part 1's). Rows from `classPlan()` with the 2.3 PATHS: "Class: video part 1" (today) · "Read pages 1–7" · Lab 32 · "Class:
video part 2" · "Read pages 8–12" · Lab 33 · Lab 34 · the chapter quiz. CHECK at build: the phone description "~60 min ·
Controller + lightweight APs" (38 characters) fits one line (2.2's "~60 min · L3 switch + phone + PortFast" was 38 too).

b0 SAY: "Here's how it works. This video is today's class. Your homework is pages one to seven, and then Lab thirty-two, Two Access Points, One Network."
| cue | said | desktop | phone |
|---|---|---|---|
| «video→today» | this video is today's class | today's row highlighted | = |
| «seven→p» | pages one to seven | "Read pages 1–7" lights | = |
| «thirty-two→l32» | Lab 32 | "Lab 32: Two Access Points, One Network" lights | = |
| «Network→net0» | Two Access Points, One Network | the row pulses | = |

b1 SAY: "You'll give the waiting room its own access point with the same network name, and watch a laptop roam between the two. It opens the file you saved at the end of Lab twenty-seven, the one with the backup internet line."
| cue | said | desktop | phone |
|---|---|---|---|
| «waiting→d32» | the waiting room's access point | "~40 min · Two APs, one name, roaming" types | = |
| «name→name1» | the same network name | the row pulses | = |
| «roam→roam1» | watch a laptop roam | the row pulses again | = |
| «file→file1» | the file you saved | the row pulses | = |
| «twenty-seven→o32» | at the end of Lab 27 | "opens brightwater-2-1-backup.pkt" types (v2, phone S4: the file is named by its maker) | = |
| «backup→backup1» | the backup internet line | the row pulses again (`rowPulse`) | = |

b2 SAY: "Then next class, part two, and its pages, with two more labs. Lab thirty-three goes back to headquarters' core switch from Lab thirty-one and puts a controller in charge. Lab thirty-four opens Lab thirty-three's file, so those two are a chain: staff logins and a guest network. Then the chapter quiz."
| cue | said | desktop | phone |
|---|---|---|---|
| «two→v2» | next class, part two | "Class: video part 2" lights | = |
| «pages→p2» | its pages | "Read pages 8–12" lights | = |
| «thirty-three→l33» | Lab 33 | Lab 33's row lights ("~60 min · Controller + lightweight APs", one line) | = |
| «thirty-one→core2» | from Lab 31 | Lab 33's row pulses | = |
| «controller→ctl2» | a controller in charge | it pulses again | = |
| «thirty-four→l34» | Lab 34 | Lab 34's row lights, "Lab 34: Logins for Staff" (`labLabel`), "~60 min · Staff logins + guest VLAN" | = |
| «chain→chain2» | those two are a chain | Lab 34's row pulses | = |
| «guest→guest2» | a guest network | it pulses again | = |
| «quiz→quiz» | the chapter quiz | the quiz row lights | = |
- Motion: each row lights on its word; the two chains (Lab 31 → Lab 33, Lab 33 → Lab 34) are row pulses (no arrow).
  Longest quiet ≤ 11 words.
- Phone: the eight rows at 35% from the first frame until they light; Lab 32's row "~time · purpose" then "opens <file>";
  Labs 33–34 one line; heights per Shared sections.

### 5 · air — One channel, one talker (`air-share`, new; ClinicAir `examWide`, ApCell, Client, AirtimeLane, the decisions card)
Set from frame 1: ClinicAir `examWide` v2 at 100% (desktop = `exam`; phone = one full-width room) (SW1, Records right of SW1, the `rec` link, the exam room with ExamAP on
Fa0/4; the waiting room, WaitingAP and ExamAP5 at 0); VetLaptop, t1 (tablet) and t2 (phone) at 0; no port tag; ExamAP's
cell, ch pill and arcs at 0. Geometry (v2, motion M2–M3 / phone M9): desktop exam room x 60–470, y 200–446, ExamAP (360,
280), VetLaptop's spot (240, 396), t1 (330, 400), t2 (420, 396); the empty right half (x 500–920) is the scene's text column.
Phone `examWide`: the exam room spans the full width (x 24–516, y 196–486, so the AirtimeLane card from y 490 never covers its edge; Part 2's `exam` keeps the half-width room), ExamAP
(270, 262) / name 298 / ch pill 324, VetLaptop (175, 432), t1 (300, 436), t2 (420, 432); a phone chip lane at (40, 370)
(v2.1, phone N19: lane chips are opaque `--surface` pills drawn ABOVE the clients' air links, which pass behind them)
(between the AP's ch pill and the clients) and the lower band y 500–640. The **AirtimeLane** (NEW, np-2-3a.js, exported):
one channel's airtime as a scrolling lane inside an opaque three-line card (desktop x 500–920, y 320–460: title (516, 346),
expansion line (516, 372), lane y 386–426, wait ticks y 432–444; phone x 24–516, y 490–630: title (40, 516), expansion (40,
542), lane 556–596, wait ticks inside the lane's bottom edge (y 588–596), a fourth line at (40, 622)); props `spawn [{ who, cue, dur, warn, fault }]` (v2, motion: a block is
SPAWNED at the lane's right edge on its cue and scrolls left at 60 units/s, so a block never appears before its word; its
width = dur × 60 ≥ its label + 10, i.e. "laptop" / "tablet" / "reader" blocks ≥ 1.3 s, "ACK" ≥ 0.8 s), `run`, `split { n,
o }`, `freeze`, `o`. The decisions tracker is not drawn yet (it arrives in b6).

b0 SAY: "First, Wi-Fi from the network's point of view. In chapter one point two's Lab six, you put ExamAP on SW1's port four, and joined VetLaptop to it. The switch learned the laptop's MAC address on the access point's port. An access point is a bridge: it passes frames between the air and the cable. On the exam, it's often written WAP, for wireless access point."
| cue | said | desktop | phone |
|---|---|---|---|
| «view» | from the network's point of view | SW1 glows (the wired side) | = |
| «six» | chapter 1.2's Lab 6 | top-lane chip "Lab 6 · Exam Room Wi-Fi" (start-anchored (40, 46)) | top lane |
| «ExamAP» | ExamAP | ExamAP glows | = |
| «four» | SW1's port four | the port tag "Fa0/4" types on the fa4 cable (420, 166) | (222, 168) |
| «VetLaptop» | joined VetLaptop | VetLaptop appears at its exam spot; its air link draws to ExamAP (0.5 s); ExamAP's arcs start | = |
| «learned» | the switch learned the MAC | a card types two lines in the right column, start-anchored (540, 236) / (540, 262): "SW1 learned:" / "laptop's MAC → Fa0/4" | lower band (40, 520) / (40, 546) |
| «port#2→port0» | on the access point's port | the "Fa0/4" tag rings | = |
| «bridge» | an access point is a bridge | the card leaves; a two-line tag "bridge:" / "air ↔ cable" at (540, 236) / (540, 262) | (40, 520) / (40, 546) |
| «cable» | between the air and the cable | a frame chip runs laptop → ExamAP (air, 0.7 s) → down fa4 to SW1 (0.8 s) | = |
| «WAP→wap0» | written WAP on the exam | the bridge tag's third line types "AP = WAP (exam)" (start-anchored (540, 288)) | (316, 298) |

b1 SAY: "On a cable, each device has its own wire. In the air, there's no wire. Every device on the same channel, the same slice of radio frequency, within range, hears every other one. So only one of them can transmit at a time."
| cue | said | desktop | phone |
|---|---|---|---|
| «cable→cable1» | on a cable | SW1's cables (rec, fa4) glow together | = |
| «wire» | each device has its own wire | Records' cable (`rec`) and fa4 pulse in turn (0.3 s apart) | = |
| «air» | in the air | ExamAP's cell outline grows (0.8 s, clipped to the room); the bridge tag and the WAP tag leave | = |
| «channel» | on the same channel | ExamAP's ch pill "ch 1" pops | = |
| «slice» | the same slice of radio frequency | a small "channel = a slice of frequency" tag (540, 236) | chip lane (40, 370) |
| «hears» | hears every other one | t1 (tablet) and t2 (phone) appear with air links; a ring expands from VetLaptop and passes over both | = |
| «transmit» | only one can transmit at a time | the tag retypes "1 talker at a time" | = |

b2 SAY: "That makes Wi-Fi half duplex, the setting you met last chapter: one direction at a time. Each device listens first, waits until the channel is quiet, then waits a random extra moment before sending. That's called CSMA/CA: carrier sense, multiple access, with collision avoidance. Don't mix it up with CSMA/CD from chapter one point one, where old wired Ethernet detected collisions."
| cue | said | desktop | phone |
|---|---|---|---|
| «duplex» | half duplex | the tag retypes "half duplex"; the AirtimeLane card frames (lane empty, `run` starts) | = (card in the lower band) |
| «direction» | one direction at a time | the tag finishes "half duplex: one way at a time" | = |
| «listens» | each device listens first | a dashed "listen" tick under the lane at its right edge; the tablet glows | = |
| «quiet» | waits until it's quiet | the lane stays empty 0.4 s | = |
| «random» | a random extra moment | a short dashed "random wait" gap spawns, then a "tablet" block | = |
| «CSMA/CA→csmaca2» | CSMA/CA | the card's title types "CSMA/CA · channel 1" | = |
| «avoidance» | carrier sense, multiple access, collision avoidance | the expansion line types "listen · share · wait at random to avoid collisions" | = |
| «CSMA/CD→csmacd2» | don't mix it up with CSMA/CD | a two-row contrast chip above the card, start-anchored (520, 284) / (520, 308): "CSMA/CA · Wi-Fi · avoids" (full) and "CSMA/CD · old wired · detects" (60%) | one line at (40, 622) inside the card: "CA = Wi-Fi avoids · CD = wired detects" |
| «Ethernet» | old wired Ethernet | a small cable glyph on the CD row | (phone: the "CD" half pulses) |

b3 SAY: "A radio can't hear a collision while it's sending, so the receiver usually answers each frame with a short acknowledgment. No acknowledgment, and the sender tries again."
| cue | said | desktop | phone |
|---|---|---|---|
| «collision» | can't hear a collision | the contrast chip fades; a "laptop" block spawns; the laptop glows | = |
| «sending» | while it's sending | a dotted "can't hear" ring around the laptop | = |
| «acknowledgment» | the receiver answers with an ACK | a short "ACK" block from the AP follows the laptop's block | = |
| «again» | no ACK, it tries again | a "phone" block gets no ACK: an amber "no ACK" tag, then the same block spawns again ("resend") | = |

b4 SAY: "The time a channel spends carrying one device's transmission is called airtime, and airtime is the real thing everyone shares. Ten laptops on one channel share its airtime, like ten people sharing one walkie-talkie frequency. Each gets only part of the speed. That's why a crowded room can feel slow even when every device shows full bars."
| cue | said | desktop | phone |
|---|---|---|---|
| «airtime» | airtime | the card's title retypes "channel 1 · airtime"; the lane's blocks glow in turn | = |
| «shares» | everyone shares it | the lane freezes; a bracket over the whole lane "one channel's airtime" (desktop: the bracket's text sits on the expansion line's row, which it replaces) | the expansion line (40, 542) retypes "one channel's airtime" (no bracket: phone N12) |
| «Ten» | ten laptops | the "half duplex" tag leaves; VetLaptop, t1, t2 go to 0; ten small laptop glyphs (s 0.45) fade in along the room's bottom (x 90–440, y 420), 0.08 s apart | a 5 × 2 grid (x 60–460, y 410 / 450) |
| «channel#2→ch4» | on one channel | ExamAP's "ch 1" pill pulses; a dotted air link from each small laptop | = |
| «walkie-talkie» | like a walkie-talkie | the WalkieTalkie glyph (local) in the right column (700, 250) with "one frequency" under it (700, 284) | (460, 236), label dropped |
| «part» | each gets only part of the speed | the lane splits into 10 equal slices "1/10 each" (`split`) | = |
| «crowded» | a crowded room feels slow | a tag "crowded room = slow" (540, 196), start-anchored | chip lane (40, 370) |
| «bars» | even with full bars | each small laptop shows full Wi-Fi bars | = |

b5 SAY: "And a slow device makes it worse. An old device sends the same data more slowly, so it holds the channel longer, and everyone else waits. Keep that in mind: it's the reason behind the first decision."
| cue | said | desktop | phone |
|---|---|---|---|
| «slow» | a slow device | the ten laptops fade; VetLaptop, t1, t2 return; a card reader (Client `reader`, tag "802.11g") appears at (420, 400) and t2 fades to make room | (420, 432) in t2's place |
| «data» | the same data | two equal "same data" labels side by side above the lane (desktop (700, 372) replaces the expansion line) | right of the card title (300, 516) |
| «longer» | it holds the channel longer | a "reader" block spawns 4× as long as a laptop's | = |
| «waits» | everyone else waits | the other devices' "wait" ticks lengthen; t1 and VetLaptop glow amber softly | = |
| «decision» | the first decision | the reader's block pulses; the walkie-talkie, the "1/10" labels and the crowded tag leave | = |

b6 SAY: "Setting up Wi-Fi is really a list of decisions, and the chapter is built around them. Today's six: which band, which channel and how wide, what the law allows, what the network is called, how devices connect, and where the signal goes. We'll tick them off as we go."
| cue | said | desktop | phone |
|---|---|---|---|
| «decisions» | a list of decisions | the map and lane go to 0; the **decisions card** (np-2-3a.js, the same look as FeatureTracker's `card`: opaque surface card, OkDot circles, rows 19 / 800) frames (desktop [200, 120, 760, 470], title "Today's decisions"), six empty circles | [24, 120, 516, 520] |
| «band» | which band | row 1 "Which band" types (each row appears only on its word, which FeatureTracker's card doesn't do: hence the local card, Shared code changes) | = |
| «wide» | which channel and how wide | row 2 "Channel and width" | = |
| «law» | what the law allows | row 3 "What the law allows" | = |
| «called» | what the network is called | row 4 "The network's name" | = |
| «connect» | how devices connect | row 5 "How devices connect" | = |
| «goes» | where the signal goes | row 6 "Where the signal goes" | = |
| «tick» | we'll tick them off | the card shrinks into the tracker `line` in the top lane's right half (0.6 s): six empty dots + pill "6 decisions" (`noun`) | six dots centred in the top lane; "6 decisions" IN the lane for 2.5 s (`pPill: 'lane'`), then the dots |
- Motion: b0 the Lab 6 recall (port tag, laptop, the MAC card, the bridge tag, the frame's run, the WAP tag); b1 the cell,
  the channel and the hearing ring; b2–b3 the lane's blocks spawned on their words and the CA / CD chip; b4 the ten laptops,
  the walkie-talkie, the split; b5 the stretched block; b6 the decisions card, row by row, then the tracker. Longest quiet ≤
  12 words.
- Phone: ClinicAir `examWide` phone geometry (one full-width room); chips in the lane at (40, 370); the AirtimeLane card in the
  lower band (y 490–630) from b2; the decisions card replaces everything in b6. Labels ≥ 19; nothing new is drawn over a
  dimmed client (they go to 0 for the ten laptops).
- What leaves: the Lab 6 chip on b1 «air»; the MAC card on b0 «bridge»; the bridge and WAP tags on b1 «air»; the half-duplex
  tag on b4 «Ten»; the contrast chip on b3 «collision»; the room and lane on b6 «decisions».
### 6 · bands — Three bands (`bands-three`, new; BandRings, BandTabs + BandPanel, ClinicAir `lab32` (b6), LabStrip)
Set from frame 1: the tracker (line, from air b6). The stage is empty until b0 «Frequency» draws the wave (a full-frame
drawing after air's card is at 0: the dissolve). **Desktop stage plan (v2, motion M9 / M10):** the **wave strip** at the top
(the sine line x 80–600, y 90–140, centre 115 (v2.1, motion N3a: clear of the block labels); its notes in their own column, start-anchored (630, 116) / (630, 144)), with the band axis
under it (axis line y 152; three band blocks y 156–186, labelled "2.4 GHz", "5 GHz", "6 GHz" at x 160 / 340 / 520, y 176, 150
wide); the whole strip
**leaves on b2 «physics»**. The **BandRings** (from b2): an AP at (210, 330) with three dashed range rings r 150 / 115 / 85,
each labelled on an opaque pill at the ring's TOP on the AP's vertical ((210, 180) "2.4", (210, 215) "5", (210, 245) "6"),
and a dashed wall at x 280 from y 190 to 470 that all three rings cross. The **BandTabs + BandPanel** (from b2 «room»): three
header tabs in a row (x 460–920, y 200–250, 150 wide each: the band name and its count bar, a bar of 3, 25 or 59 thin ticks,
no number until the number is spoken) and ONE detail panel under them (x 460–920, y 270–500) that shows the band being
named (b3 2.4, b4 5, b5 6) with the active tab ringed; the panel's lines are 19 / 700 with a 26-unit glyph each, at a 36
pitch. **Phone (v2, phone M5):** the wave at y 110–160 across x 40–500, its notes in the lower band, start-anchored (40,
500) / (40, 530); the band axis with block labels at y 190 (blocks at x 90 / 270 / 450); from b2 the rings centred (270, 320), r 130 / 100 / 76
(top 190), labels at each ring's top, end-anchored left of the centre line ((250, 212) / (250, 242) / (250, 266)), the wall
at x 330; the panel = ONE card at a time in the lower band x 24–516, y 470–640, five rows at baselines 494 / 520 (the count
bar) / 556 / 592 / 628.

b0 SAY: "Decision one: which band. First, two units. Frequency is how many times per second a radio wave repeats, measured in hertz. Wi-Fi works in three ranges of frequencies called bands: two point four, five, and six gigahertz, which means billions of waves per second. Smaller amounts are in megahertz, millions per second, and a thousand megahertz make one gigahertz."
| cue | said | desktop | phone |
|---|---|---|---|
| «one→dec0» | decision one | the tracker's dot 1 becomes the TEACHING dot (C1 `teaching: 0`: a static purple ring) and its pill shows "Which band" with a dashed outline | the dot rings; "Which band" in the lane for 2.5 s (`pPill: 'lane'`) |
| «Frequency» | frequency | the sine line draws across x 80–600 (0.8 s) | x 40–500 |
| «repeats» | how many times it repeats | three cycles get a small numbered tick "1 2 3" | = |
| «hertz» | measured in hertz | note 1 "Hz = waves per second" | (40, 500) |
| «bands» | ranges called bands | the axis draws under the wave; three empty block outlines | = |
| «four→four0» | two point four | block 1 "2.4 GHz" | = |
| «five→five0» | five | block 2 "5 GHz" | = |
| «six→six0» | and six gigahertz | block 3 "6 GHz" | = |
| «billions» | billions of waves per second | note 1 retypes "GHz = billions per second" | = |
| «megahertz» | megahertz, millions per second | note 2 "MHz = millions per second" (630, 144) | (40, 530) |
| «thousand» | a thousand MHz make one GHz | the two notes become one: "1 GHz = 1,000 MHz" | (40, 500) |

b1 SAY: "Each band is cut into channels: numbered slices of the band. Two access points on the same channel share its airtime. Two on well-separated channels can both talk at once."
| cue | said | desktop | phone |
|---|---|---|---|
| «channels» | cut into channels | block 1 widens to the whole strip (x 80–880 desktop, 40–500 phone) while blocks 2–3 fade to 30%; its slices get numbers 1–11 at a 72-unit pitch (phone 42); the wave and notes leave | = |
| «same» | two APs on the same channel | two small AP icons (s 0.5) sit on slice 6; one shared "airtime" bar under them alternates | = |
| «airtime» | share its airtime | the bar shows "½ + ½" | = |
| «well-separated→sep1» | on well-separated channels | the second AP moves to slice 11; two bars, both full, "both at once ✓" | = |

b2 SAY: "Now the trade-off, and the range part is physics. Lower frequencies travel farther, and pass through walls and floors better. Higher frequencies fade faster, but they have far more room for channels, and for wide ones. So the band decides two things: how far the signal reaches, and how much room there is."
| cue | said | desktop | phone |
|---|---|---|---|
| «trade-off→tradeoff2» | now the trade-off | the slices and small APs dim to 50%; a "trade-off" tag at the strip's right (880, 150), end-anchored | (500, 150) |
| «physics» | the range part is physics | the strip and the small APs leave; the BandRings' AP and the wall appear | = |
| «farther» | lower frequencies travel farther | the "2.4" ring grows to r 150 (0.6 s) with its label pill | r 130 |
| «walls» | through walls and floors | the "2.4" ring's arc beyond the wall stays at 65% | = |
| «faster» | higher frequencies fade faster | the "5" and "6" rings grow (r 115 / 85; phone 100 / 76); beyond the wall they drop to 15% | = |
| «room» | far more room for channels | the three tabs frame; each count bar fills with its ticks (3, 25, 59), unlabelled | phone: one row of three bars at (40, 494), unlabelled; on «farthest» they become the 2.4 card's row 2 (y 520) with only the 2.4 bar kept (phone N9a) |
| «decides→decides2» | the band decides two things | a two-part chip "reach · room" above the tabs (690, 172) | (270, 172) |
| «reaches» | how far it reaches | the three rings glow; the chip's "reach" lights | = |
| «room#2→roomk2b» | how much room there is | the three count bars glow; the chip's "room" lights | = |

b3 SAY: "Two point four gigahertz reaches the farthest, and almost every Wi-Fi device supports it. But it has only three channels that don't overlap in the U.S., and you'll see why in a few minutes. It's also crowded: microwave ovens, Bluetooth and baby monitors share it. It suits older and simple devices, like printers, sensors and smart plugs, and coverage at the edges."
| cue | said | desktop | phone |
|---|---|---|---|
| «farthest» | reaches the farthest | the "2.4" ring and the 2.4 tab glow; the panel shows "2.4 GHz" | the lower band shows the 2.4 card (title "2.4 GHz") |
| «supports» | almost every device supports it | panel row 1: laptop, phone, reader glyphs with ✓ "almost every device" | row 3 |
| «three» | only three that don't overlap | the 2.4 tab's count bar types "3"; panel row 2 "3 non-overlapping (U.S.)" | the title row finishes "2.4 GHz · 3 non-overlapping (U.S.)" |
| «why» | you'll see why in a few minutes | a small "→ channels" tag after row 2 | (500, 494) end-anchored |
| «microwave» | microwave ovens | row 3: a microwave glyph (local, s 0.8) | row 4 |
| «Bluetooth» | Bluetooth | a Bluetooth glyph | = |
| «monitors» | baby monitors | a baby-monitor glyph; "crowded" after the three | = |
| «printers» | printers, sensors and smart plugs | row 4: a printer glyph + "printers, sensors, plugs" | row 5 |
| «edges» | coverage at the edges | the ring's outer edge glows | = |

b4 SAY: "Five gigahertz has many more channels, about twenty-five at twenty megahertz in the U.S., less interference and more speed, but a shorter range, and some of its channels must watch for radar. Most laptops, phones and tablets use it today."
| cue | said | desktop | phone |
|---|---|---|---|
| «Five» | five gigahertz | the 5 tab rings; the panel retypes "5 GHz"; the "5" ring glows | the lower band swaps to the 5 card |
| «twenty-five» | about 25 at 20 MHz | the 5 tab's count bar types "~25"; panel row 1 "~25 at 20 MHz (U.S.)" | title row "5 GHz · ~25 at 20 MHz (U.S.)" |
| «interference» | less interference, more speed | row 2 "less interference · faster" | row 3 |
| «shorter» | a shorter range | the "5" ring pulses inward | = |
| «radar» | some channels watch for radar | row 3: a small radar glyph + "some: radar checks" | row 4 |
| «laptops» | laptops, phones and tablets | row 4: three device glyphs | row 5 |

b5 SAY: "Six gigahertz is the newest: a large, clean band, with up to fifty-nine channels at twenty megahertz in the U.S. Only Wi-Fi six E and Wi-Fi seven devices can use it, and it must use WPA3, the newest Wi-Fi security, or Enhanced Open on an open network; both are next class. It has the shortest range of the three, so it suits dense, high-speed rooms: conference rooms, lecture halls, new offices."
| cue | said | desktop | phone |
|---|---|---|---|
| «newest» | six gigahertz, the newest | the 6 tab rings; the panel retypes "6 GHz" | the 6 card |
| «fifty-nine» | up to 59 channels | the 6 tab's count bar types "59"; panel row 1 "up to 59 at 20 MHz (U.S.)" | title row "6 GHz · up to 59 at 20 MHz (U.S.)" |
| «Only» | only Wi-Fi 6E | row 2 "Wi-Fi 6E" types, with a neutral ✕ on an old-laptop glyph | row 3 |
| «seven→w7» | and Wi-Fi 7 devices | it finishes "Wi-Fi 6E / 7 devices only" | = |
| «WPA3» | it must use WPA3 | row 3: a padlock + "WPA3" | row 4: padlock + "WPA3" |
| «Enhanced» | or Enhanced Open on an open network | row 3 finishes "WPA3 or Enhanced Open" | row 4 finishes "WPA3 or Enhanced Open (next class)" |
| «next» | both are next class | a small "(next class)" after row 3 | (already on row 4) the "(next class)" glows |
| «shortest» | the shortest range | the "6" ring pulses | = |
| «conference» | conference rooms, lecture halls, offices | row 4: a room glyph + "dense, high-speed rooms" | row 5 |

b6 SAY: "Why do older devices matter? A device that only speaks eight oh two dot eleven b or g can't see five or six gigahertz networks at all. In Lab thirty-two you'll meet one: VetLaptop's wireless card only does two point four, so a five gigahertz access point is invisible to it, even with the right password."
| cue | said | desktop | phone |
|---|---|---|---|
| «older» | older devices | the rings, wall, tabs and panel go to 0; ClinicAir `lab32` v2 dissolves in (both rooms y 200–446, ExamAP with its cell, VetLaptop at its exam spot; ExamAP5's slot empty) | ClinicAir `lab32` phone |
| «speaks» | only speaks 802.11b or g | an old-device glyph (Client `reader`) in the empty waiting room (700, 392) with tag "802.11b/g only" | (400, 400), tag (400, 446) |
| «see» | can't see 5 or 6 GHz | a neutral ✕ on a dashed line from that device toward a "5 / 6 GHz" chip | the chip at (400, 300), in the empty waiting room above the old device (phone N9c) |
| «Lab» | in Lab 32 | LabStrip "Lab 32 · step 5 · a 5 GHz access point" (desktop y 452; nothing of the clinic is under it); sub types on «card» | phone y 576 |
| «VetLaptop's» | VetLaptop's card | the old device leaves; VetLaptop glows | = |
| «card→card6» | its wireless card does 2.4 only | a tag "2.4 only" start-anchored RIGHT of VetLaptop (280, 404) (motion N3b: clear of the LabStrip at 452, ExamAP's ch pill and ExamAP5's); the LabStrip sub types "VetLaptop's card: 2.4 GHz only" | the one tag "2.4 only", end-anchored LEFT of VetLaptop (140, 438) (phone N9b: clear of the room's bottom edge) |
| «five#2→five6» | a five gigahertz access point | ExamAP5's slot draws as a dashed outline (170, 300) | (70, 330), s 0.55 |
| «invisible» | invisible to it | ExamAP5 fills (name "ExamAP5", ch "ch 36"; no cell drawn on either layout) with a neutral ✕ between it and VetLaptop; VetLaptop's link stays on ExamAP | name (70, 366), no ch pill |
| «password» | even with the right password | a small padlock "right password" on the ✕, still ✕ | = |

b7 (exam pin) SAY: "On the exam: range or walls points to two point four gigahertz. Speed or crowding points to five or six. And six gigahertz needs Wi-Fi six E or seven devices, and WPA3, or Enhanced Open on an open network."
- pin `{ type: 'exam' }`; the card shows the narration minus "On the exam:".
- Motion: b0 the wave, the axis and units; b1 block 1 widened into its eleven slices and the two-AP airtime; b2 the rings and
  the wall, the unlabelled count bars; b3–b5 one band in the panel at a time, each number typed on its own word; b6 the Lab
  32 world. Longest quiet ≤ 12 words.
- Phone: the wave at the top with its notes in the lower band (b0); the eleven slices across the width (b1); the rings in the
  middle and ONE five-row card at a time in the lower band (b3–b5); in b6 ClinicAir `lab32` phone with the LabStrip at y 576.
- What leaves: the wave and notes on b1 «channels»; the strip on b2 «physics»; rings, tabs and panel on b6 «older».
### 7 · steering — Band steering (`band-steer`, new; ApCell `whatIf` + `radios: 2`, Client, StepList)
Set from frame 1: the tracker (dot 1 teaching). **Stage (v2, motion M11: the two band lanes SIDE BY SIDE, so a 2.4 GHz
probe never crosses the 5 GHz lane):** desktop a dual-band ApCell at (480, 200) (`radios: 2`: the tabs "2.4" at (440, 206) and
"5" at (520, 206) beside the icon, facing their lanes), name "waiting room AP" (480, 242); the **2.4 GHz lane** x 60–400, y
258–318 (label "2.4 GHz" (70, 250)) and the **5 GHz lane** x 560–900, y 258–318 (label "5 GHz" (570, 250)), each lane also
its band's airtime lane: the SSID chip sits in the lane's upper half (y 274) and blocks spawn only in its lower half (y
290–312), so a scrolling block never runs over the chip (v2.1, motion N4d / phone N6); the devices at y 452: reader (120, 452), tablets (260 / 340, 452), phones (460
/ 540 / 620 / 700, 452), "phones ×12" (760, 488); a device's association is a dotted line up-left to the 2.4 lane or up-right
to the 5 lane, so "connects there" is a line swinging from left to right. Tags: "band steering" (480, 120); "what if:
dual-band" (480, 150) over the amber what-if frame (x 392–568, y 158–250: it encloses the icon, both tabs and the name; v2.1, motion N4a). The steps (np-1-7 StepList `numStyle: 'dot'`) at
x 600–920, y 84–200 (lines 104 / 132 / 160 / 188) when they arrive. **Phone (v2, phone M3 / motion M11):** the AP at (270,
112) in its frame, radio tabs beside it ("2.4" end-anchored (236, 118), "5" start-anchored (304, 118)), the what-if frame x 190–350, y 80–134
round the icon and tabs (phone N7), name (270, 154), "what if: dual-band" (270, 182); lanes side by side x 24–250 / 290–516
at y 196–246, labels in each lane's top-left (36, 214) / (302, 214), blocks only in x 120–250 / 386–516 (phone N6); the SSID
chips UNDER the lanes, centred (137, 270) / (403, 270) on opaque pills (the dotted association lines pass behind); devices at y 370: reader (70, 370) with its tag start-anchored (30, 412), tablets (170 / 240, 370), phones (320 / 390 /
460, 370), "phones ×12" centred (390, 412); the steps in the lower band (title "band steering · 4 steps" (40, 456), steps 488
/ 524 / 560 / 596, the ✓ line (40, 632)). The probing phone is the one at (540, 452) desktop / (390, 370) phone.

b0 SAY: "Now the waiting room. Lab thirty-two gives it a simple two point four access point, but for now, picture a dual-band one there, one with a radio on each band, serving an old card reader that only speaks eight oh two dot eleven g, two staff tablets, and a dozen visitors' phones. Left alone, plenty of dual-band phones still join two point four, because its signal often looks stronger. So they all crowd one channel, and share its airtime with that slow reader."
| cue | said | desktop | phone |
|---|---|---|---|
| «waiting» | the waiting room | the two lanes draw (0.6 s), labels "2.4 GHz", "5 GHz" | = |
| «simple→simple0» | Lab 32 gives it a simple 2.4 GHz AP | a top-lane chip "Lab 32: one 2.4 GHz AP" start-anchored (40, 46) for 2.5 s (teacher note 1: the lab's AP is named as 2.4-only BEFORE the what-if) | the chip in the top lane (the dots fade for 2.5 s, `laneO`) |
| «dual-band→dualband0» | picture a dual-band AP | the AP appears in the amber what-if frame + tag "what if: dual-band" (Lab 32's WaitingAP is a single 2.4 GHz radio: alignment 1) | = |
| «radio→radio0» | a radio on each band | the two radio tabs "2.4" / "5" pop beside the icon | = |
| «reader» | an old card reader, 802.11g only | the reader + tag "802.11g only" | = |
| «tablets» | two staff tablets | two tablets | = |
| «phones» | a dozen visitors' phones | four phones + "phones ×12" | = |
| «join» | still join two point four | every device's dotted line draws up-left to the 2.4 lane; the 5 lane stays empty | = |
| «stronger» | its signal looks stronger | the phones' Wi-Fi meters show taller bars on their 2.4 side | = |
| «crowd» | they all crowd one channel | an amber "crowded" outline + tag on the 2.4 lane | = |
| «slow» | share airtime with the slow reader | a "reader" block 4× as long as a phone's spawns in the 2.4 lane | = |

b1 SAY: "Band steering fixes that. The access point broadcasts the same network name on both bands. When a device looks for networks, it sends probe requests on both bands: short messages that ask, is anyone there? Here's how steering works, in four steps."
| cue | said | desktop | phone |
|---|---|---|---|
| «steering» | band steering | the tag "band steering" (480, 120) | the steps' title types in the lower band |
| «same» | the same network name on both | the SSID chip "Brightwater-Staff" types in each lane's upper half (230 / 730, 274) | under the lanes (137 / 403, 270), opaque |
| «looks→looks1» | when a device looks for networks | the probing phone glows | = |
| «probe» | probe requests on both bands | that phone sends two "?" chips, one up-left into the 2.4 lane and one up-right into the 5 lane, toward the AP (0.7 s) (sfx whoosh) | = |
| «anyone» | is anyone there? | the two "?" chips pulse at the AP | = |
| «four» | in four steps | the StepList frame with four empty numbered dots | lower band |

b2 SAY: "One: the access point hears this phone's probe on five gigahertz, and recognizes it by the MAC address in it, so it knows the phone is dual-band. Two: when the same phone probes on two point four, the access point delays its reply, or ignores the first few. Three: the phone hears the five gigahertz answer first, and connects there."
| cue | said | desktop | phone |
|---|---|---|---|
| «One» | step 1 | step 1 types "Hears its probe on 5 GHz" | = |
| «hears→hears2» | hears this phone's probe | the phone's 5 GHz "?" chip arrives at the AP's "5" tab and rings | = |
| «MAC» | recognizes it by its MAC | a small "MAC" chip on that probe docks on the AP | = |
| «dual-band→dualband2» | knows it's dual-band | a "dual-band" tag on that phone | `tag.at` ABOVE the phone (390, 336), clear of "phones ×12" (phone N7) |
| «Two» | step 2 | step 2 "Holds its 2.4 GHz reply" | = |
| «probes→probes2» | the phone probes on 2.4 | its "?" chip goes up-left through the 2.4 lane to the AP's "2.4" tab (0.7 s) | = |
| «delays» | delays its reply | the 2.4 reply chip waits at the AP with a stopwatch glyph | = |
| «ignores» | or ignores the first few | the next 2.4 "?" chip gets a neutral ✕ (on purpose) | = |
| «Three» | step 3 | step 3 "5 GHz answer arrives first" | = |
| «answer» | the 5 GHz answer first | a reply chip runs down the 5 lane to the phone (0.7 s) | = |
| «connects» | and connects there | the phone's dotted line swings from the 2.4 lane to the 5 lane; the other phones and ONE tablet follow (0.15 s apart); the second tablet stays on 2.4 (it's b4's device) | = |

b3 SAY: "Four: a device that only speaks two point four keeps asking, and the access point soon answers, so nobody is locked out. The card reader still gets on, on two point four, where it no longer slows everyone else down. That's also why you never switch two point four off while old devices still need it: steering delays a reply, it never hides the network."
| cue | said | desktop | phone |
|---|---|---|---|
| «Four» | step 4 | step 4 "2.4-only? It soon answers" | = |
| «asking» | keeps asking | the reader sends three "?" chips into the 2.4 lane, 0.4 s apart | = |
| «answers» | the AP soon answers | a reply chip down the 2.4 lane to the reader | = |
| «locked» | nobody is locked out | a ✓ "nobody locked out" under the steps (600, 222) | (40, 632) |
| «reader→reader3» | the card reader still gets on | the reader's dotted line holds on the 2.4 lane; the reader glows | = |
| «slows» | no longer slows everyone | the 2.4 lane's "crowded" tag leaves; the 5 lane shows the phones' short blocks; the reader's long block sits on 2.4 with only the second tablet | = |
| «switch→sw3» | never switch 2.4 off | the AP's "2.4" tab pulses | = |
| «off» | never switch 2.4 off | a dashed amber what-if: the AP's "2.4" tab dims ("2.4 radio off") and the reader's line fades amber | = |
| «need→need3» | while old devices still need it | the reader glows | = |
| «hides» | steering never hides the network | the "2.4" tab and the reader's line come back; a tag "steering delays, never hides" (480, 340) on an opaque pill, centred between the lanes (the association lines pass behind); it leaves on b4 «politer» | (270, 300), opaque |

b4 SAY: "Some access points also use a politer method. Once a device is connected, the access point can send it a suggestion to move to a better access point or band. That's eight oh two dot eleven v. The device is free to ignore it."
| cue | said | desktop | phone |
|---|---|---|---|
| «politer» | a politer method | the steps fade to 40%; the b3 "never hides" tag leaves; the second tablet (still on 2.4) glows | = |
| «connected→conn4» | once a device is connected | that tablet's line turns solid on the 2.4 lane | = |
| «suggestion» | a suggestion to move | a speech chip from the AP to that tablet: "move to 5 GHz?" | = |
| «band→band4» | to a better AP or band | a dashed arrow from the tablet's line toward the 5 lane | = |
| «eleven→v4» | 802.11v | the chip gains a tag "802.11v" | = |
| «ignore» | free to ignore it | the chip gets a neutral ✕ "ignored"; the dashed arrow fades; the tablet STAYS on 2.4 to the end of the scene | = |

b5 SAY: "Either way, steering only works when both bands carry the same network name and the same security, so the device sees one network instead of two. And it's an access point or controller feature, not something the device asks for. It also only helps a dual-band device: VetLaptop's two point four card could never be steered. That's decision one, the band."
| cue | said | desktop | phone |
|---|---|---|---|
| «same→same5» | the same name | both SSID chips glow | = |
| «security» | and the same security | a padlock chip beside each SSID chip "same security" | = |
| «one» | one network instead of two | a bracket joins the two lanes' SSID chips over the AP: "1 network ✓" (480, 340) on an opaque pill | (270, 300), opaque |
| «controller» | an AP or controller feature | the steps leave; a ring on the AP and a tag "decided at the AP / controller" (480, 120) replacing "band steering" | (40, 560) |
| «asks» | not something the device asks for | a tag on the probing phone "no phone setting" | (40, 596) |
| «dual-band→dualband5» | only helps a dual-band device | the reader dims; "phones ×12" fades (motion N4b); a VetLaptop glyph (Client `laptop`, tag "2.4 only") slides in at (820, 452) | (270, 480), tag start-anchored (310, 486) |
| «steered» | could never be steered | a neutral ✕ on a dashed line from VetLaptop toward the 5 lane | = |
| «decision» | that's decision one, the band | the tracker's dot 1 fills ✓ (pill "Which band") (sfx tick) | dot 1 ✓; "Which band ✓" in the lane for 2.5 s |

b6 (exam pin) SAY: "On the exam: if devices keep choosing the slower band even though they support the faster one, the answer is band steering. If an old printer can't see the network at all, steering isn't the cause: check the network is still broadcast on two point four, the only band the printer speaks."
- pin `{ type: 'exam' }`; the card shows the narration minus "On the exam:".
- Motion: b0 the lanes, the what-if AP, the devices joining 2.4, the crowding and the reader's long block on their words;
  b1 the SSID chips and the probes; b2 three steps on their words with chips moving; b3 step four, the reader, the "never
  switch it off" what-if; b4 the 802.11v chip ignored; b5 the rule chips, VetLaptop and the tick. Longest quiet ≤ 12 words.
- Phone: the AP at the top in its frame, the two lanes side by side under it, the devices under them, the steps in the lower
  band (b1–b4), then b5's tags in that band once the steps leave. The phone top lane keeps the tracker's dots (no chip
  borrows it: the what-if tag has its own line at y 182).
### 8 · channels — Why one, six, and eleven (`chan-math`, new; Spectrum)
Set from frame 1: the tracker; the Spectrum axis (desktop y 330, x 60–870; phone y 300, x 30–516) with channel ticks 1–11
and their numbers, no arches, no MHz labels; everything else empty. The phone's lower band (y 400–640) holds the centre
frequencies as lines (Spectrum phone geometry).

b0 SAY: "Decision two: which channel, and how wide. This is the slowest part of today's class, so we'll go one number at a time. The two point four gigahertz band is numbered in five megahertz steps. Channel one is centered at two point four one two gigahertz, channel two at two point four one seven, and so on, up to channel eleven at two point four six two."
| cue | said | desktop | phone |
|---|---|---|---|
| «two→dec8» | decision two | the tracker's dot 2 becomes the teaching dot (C1 `teaching: 1`), pill "Channel and width" | dot 2 rings; the pill in the lane 2.5 s (`pPill: 'lane'`) |
| «slowest» | the slowest part | the axis glows once | = |
| «number→num0» | one number at a time | ticks 1–11 glow quickly left to right (0.08 s apart) | = |
| «band→band0» | the 2.4 GHz band | a bracket over the whole axis "2.4 GHz band" (465, 300) | (270, 276) |
| «steps» | five megahertz steps | a "5 MHz" step bracket between ticks 1 and 2 (y 410) | (y 372) |
| «centered» | channel 1 at 2.412 | tick 1 rings; "2.412" types under it (y 384) | lower band line "ch 1 = 2.412 GHz" (40, 420) |
| «channel#3→ch2b0» | channel two | tick 2 rings | = |
| «seven» | channel 2 at 2.417 | tick 2 rings; "2.417" types (the bracket stays) | line "ch 2 = 2.417 GHz" (40, 448) |
| «so#2→so0» | and so on | ticks 3–10 ring one after another (0.12 s apart) | = |
| «eleven» | up to channel 11 at 2.462 | tick 11 rings; "2.462" types under it | line "ch 11 = 2.462 GHz" (40, 476) |

b1 SAY: "Here's the catch. A Wi-Fi signal isn't five megahertz wide. It's about twenty megahertz wide: four times the spacing. It reaches about ten megahertz either side of its center."
| cue | said | desktop | phone |
|---|---|---|---|
| «catch» | here's the catch | the "2.4 GHz band" bracket and the MHz labels 2 and 11 fade; "2.412" stays | the bracket and the lines for ch 2 and 11 fade |
| «wide» | isn't five megahertz wide | a narrow dashed 5 MHz-wide hump on channel 1 (a what-if) that fades | = |
| «twenty» | about 20 MHz wide | channel 1's arch grows (0.8 s); a span under it "≈ 20 MHz" (y 410) | (y 372), its text start-anchored at x 40 (phone M10) |
| «spacing» | four times the spacing | the span's text becomes "≈ 20 MHz = 4 × 5 MHz" | = |
| «either» | ten either side | the span splits into two halves "10 · 10" | = |

b2 SAY: "I want you to watch channel one's signal. It covers channel two's center, its edge reaches channel three's center, it runs into channel four's signal, and that same edge just touches channel five's."
| cue | said | desktop | phone |
|---|---|---|---|
| «watch» | watch channel one's signal | channel 1's arch glows | = |
| «covers» | covers channel 2's center | tick 2 glows inside the arch | = |
| «reaches→reach2» | its edge reaches channel 3's center | tick 3 rings at the arch's right foot, label "edge: 2.422" (v2, SME M4: tick 3 sits ON the edge, not inside) | "edge: 2.422" at (149, 352), under tick 3's number (phone N13) |
| «runs» | runs into channel 4's signal | channel 4's arch draws dashed (a neighbour); the overlap is shaded amber | = |
| «touches» | that same edge touches channel 5's | channel 5's arch draws dashed; a ring where the two edges meet on the axis, on the same point as tick 3 (2.422 GHz) | = |

b3 SAY: "Count it in megahertz. Four channel numbers apart is four times five: twenty megahertz. Each signal reaches ten toward the other, and ten plus ten is twenty, so the two signals still touch at the edges. Five channel numbers apart is twenty-five megahertz, which leaves a small gap. So two access points must be at least five channel numbers apart."
| cue | said | desktop | phone |
|---|---|---|---|
| «megahertz» | count it in megahertz | channel 4's arch leaves; channel 1 and 5 stay | = ; the "ch 1 = 2.412 GHz" line (40, 420) fades, freeing it |
| «Four» | four apart | a span from centre 1 to centre 5: "4 apart" (y 410) | (y 372) |
| «twenty→tw3» | is twenty megahertz | the span's text finishes "4 apart = 20 MHz" | = |
| «ten→ten3» | each reaches ten toward the other | the "10 · 10" halves from b1 reappear under the 1 → 5 span, one from each centre, meeting at the edge | = |
| «plus→plus3» | ten plus ten is twenty | the halves' label types "10 + 10 = 20" | "10 + 10 = 20" at (40, 420), the freed line |
| «signals→sig3» | the two signals | arches 1 and 5 glow, one after the other | = |
| «touch» | still touch at the edges | the touching ring pulses (amber) | = |
| «twenty-five» | five apart = 25 MHz | channel 5's arch leaves; channel 6's draws dashed; a span centre 1 → centre 6 "5 apart = 25 MHz" (y 436) | (y 398) |
| «gap» | a small gap | a ✓ "5 MHz gap" in the gap between the arches (2.422–2.427) | = |
| «least» | at least five apart | a rule chip "≥ 5 channel numbers apart" at the top-left of the stage (40, 100) | lower band (40, 520) (phone M10: clear of b5's 1 · 6 · 11 chip) |

b4 SAY: "Start at channel one and jump five: channel six. Jump five again: channel eleven. In the U.S., that's as far as normal Wi-Fi goes, so the band holds exactly three channels that don't overlap: one, six, and eleven."
| cue | said | desktop | phone |
|---|---|---|---|
| «jump» | jump five | an arrow from tick 1 to tick 6 "+5" over the arches (y 150) | (y 160) |
| «six» | channel six | channel 6's arch turns solid | = |
| «again» | jump five again | an arrow 6 → 11 "+5" | = |
| «eleven» | channel eleven | channel 11's arch grows solid | = |
| «far» | as far as normal Wi-Fi goes (U.S.) | an end bar on the axis at x 712 and "U.S. ends at 11" start-anchored (720, 300), clear of arch 11 | one line end-anchored (500, 352), between the numbers and the spans |
| «exactly» | exactly three | the three arches glow together; spans, step and both "+5" arrows leave | = |
| «one#2→o4» | one | arch 1 pops (sfx tick) | = |
| «six#2→s4» | six | arch 6 pops | = |
| «eleven#2→e4» | and eleven | arch 11 pops; a chip "1 · 6 · 11" above them (393, 120) | (230, 130) |

b5 SAY: "Memorize those three numbers: one, six, eleven. Any other set of three crowds two signals together. Even one, five and nine fails, because four apart still touches. If this still feels slippery, that's normal; it clicks with practice. Try it yourself on page three: the chapter has a planner where you set three access points' channels and watch the signals overlap."
| cue | said | desktop | phone |
|---|---|---|---|
| «Memorize» | memorize them | the "1 · 6 · 11" chip grows to the stage's top (480, 100) | (270, 110) |
| «crowds» | any other set crowds two together | the three arches fade to 30%; a what-if set draws dashed | = |
| «nine» | 1, 5 and 9 | arches on 1, 5, 9 (dashed, amber what-if frame "1 · 5 · 9?") | = |
| «touches» | four apart still touches | two touching rings (1|5, 5|9) pulse amber | = |
| «slippery→slip5» | if it feels slippery | the "1 · 6 · 11" chip pulses; the what-if set fades to 40% | = |
| «page» | page three | a page card "p3 · channel planner · Read this page ▸" in the lower band (desktop x 300–660, y 452–508) | (24–516, 560–620) |
| «planner» | a planner where you set channels | the card's "planner" glows | = |
| «overlap» | watch the signals overlap | the what-if arches leave; 1 / 6 / 11 return to full | = |
- Motion: b0 the ticks and frequencies one at a time; b1 the arch and its width; b2 the neighbours; b3 the two spans and
  the gap; b4 the jumps; b5 the memory chip, the what-if, the page card. Longest quiet ≤ 12 words.
- Phone: the axis at y 300 across x 30–516 with 11 labelled ticks (pitch 27); arches h 120; spans at y 372 / 398; the
  frequencies as lines at y 420–476; the rule chip at (40, 520) in the lower band (b3–b4); spans start-anchored at x 40; the page card y 560–620.
- Number check: every channel / MHz statement above was computed (scratchpad l23/checks.py: centres 2407 + 5 n, half-width
  10, 1|5 touch at 2.422, 1|6 gap 2.422–2.427, the only all-≥5 trio in 1–11 is {1, 6, 11}).

### 9 · interference — Same channel, or overlapping? (`chan-interfere`, new; Spectrum compact, ApCell, AirtimeLane, HexPlan, BridgeRoad, LabStrip)
Set from frame 1: the tracker (dot 2 still the teaching dot, not ticked). **Geometry (v2, motion M13 / phone M4):** desktop a
compact Spectrum (axis y 210, arch h 110, ticks 1–11, numbers y 238) with no arches; every arch in this scene sits left of x
483 (channels 1, 3 and 6), so the scene's name slots live in the RIGHT column, start-anchored (600, 100) "1 · ?" with its
verdict line (620, 124) and (600, 160) "2 · ?" with its verdict (620, 184); two ApCells, AP 1 (300, 340) and AP 2 (660, 340),
cells rx 200 ry 62 (y 278–402, under the channel numbers), names "AP 1" / "AP 2" (y 382), ch pills (y 408) empty; the
AirtimeLane card x 200–760, y 424–512 with TWO lanes titled "AP 1" and "AP 2". Phone: Spectrum axis y 250, h 80 (peaks 170,
numbers 276), the name slots at (40, 100) / (40, 128) (above the arches; the tracker's pill uses the lane, `pPill: 'lane'`),
APs (150 / 390, 336), names 374, ch pills 400, cells rx 150 ry 56, the two-lane card y 430–530, the slots' verdicts in the
lower band (40, 566) / (40, 596).

b0 SAY: "Getting this wrong causes two different kinds of interference, and I see people mix them up all the time. First: two nearby access points on the same channel. That's co-channel interference."
| cue | said | desktop | phone |
|---|---|---|---|
| «wrong» | getting this wrong | the two APs' cells glow where they overlap | = |
| «kinds» | two different kinds | two empty name slots in the right column "1 · ?" (600, 100) and "2 · ?" (600, 160) | (40, 100 / 128) |
| «mix→mix0» | people mix them up | a "look-alikes" tag joins the two slots | = |
| «nearby→nearby0» | two nearby access points | both APs glow; their overlapping cells pulse | = |
| «same» | on the same channel | both ch pills read "ch 6"; two arches grow on channel 6, one solid, one dashed, exactly on top of each other | = |
| «co-channel→cochannel0» | co-channel interference | slot 1 types "co-channel" | = |

b1 SAY: "Each one hears the other, and politely waits its turn, exactly as if they were one access point. Together they share one channel's airtime, so each gets about half. It's slower, but everything still works."
| cue | said | desktop | phone |
|---|---|---|---|
| «hears» | each hears the other | a ring passes from AP 1 to AP 2 and back | = |
| «turn» | waits its turn | the lane runs: AP 1 and AP 2 blocks alternate, never at the same time | = |
| «one#2→one1b» | as if they were one AP | a dashed outline joins the two APs: "= one AP" | = |
| «airtime→air1» | share one channel's airtime | a bracket over both lanes "one channel's airtime" | the lane card's title retypes "one channel's airtime" (no bracket: phone N8) |
| «half» | each gets about half | the lanes freeze; "≈ ½ each" under them | "≈ ½ each" end-anchored in the card's title row (500, 452) |
| «works» | everything still works | slot 1's verdict line types "✓ slower, but works" (620, 124) | (40, 566) |

b2 SAY: "Second: access points on overlapping channels, like one and three. That's adjacent-channel interference. Their signals overlap, but they can't decode each other: to a radio tuned to channel one, channel three's frames are just noise, not a neighbor it should wait for. So they usually don't wait. Their frames collide, and both have to resend."
| cue | said | desktop | phone |
|---|---|---|---|
| «Second» | second | the channel 6 arches and "= one AP" leave | = |
| «three» | like one and three | AP 1 "ch 1", AP 2 "ch 3"; arches on 1 (solid) and 3 (dashed); the overlap shaded amber | = |
| «adjacent-channel→adjacent2» | adjacent-channel interference | slot 2 types "adjacent-channel" | = |
| «decode» | can't decode each other | a "?" chip between the two APs | = |
| «tuned→tuned2» | a radio tuned to channel one | AP 1's "ch 1" pill pulses | = |
| «noise» | just noise, not a neighbor | the "?" chip retypes "noise, not a neighbor" | = |
| «wait» | not a neighbor to wait for | AP 2's lane gets a small "noise" fuzz under AP 1's blocks | = |
| «wait#2→wait2b» | so they usually don't wait | the lane runs: AP 1 and AP 2 blocks now overlap in time | = |
| «collide» | their frames collide | the overlapping blocks flash red with a red ✕ each (sfx buzz) | = |
| «resend» | both have to resend | both blocks repeat, labelled "resend"; slot 2's verdict types "✕ collisions: worse" (620, 184) | verdict (40, 596) |

b3 (predict) SAY: "So here's my question for you. Three access points that all hear each other. Plan one puts them on channels one, three and five. Plan two puts all three on channel six. Which plan is worse?"
- predict `{ id: 'g1-plans', q: 'Which plan is worse?', options: ['Plan 1: channels 1, 3, 5', 'Plan 2: all on channel 6'],
  answer: 0, reveal: 'Plan 1. Its channels overlap (1 and 3, 3 and 5; 1 and 5 touch), so frames collide; on 6, 6, 6 they just take turns.' }`
| cue | said | desktop | phone |
|---|---|---|---|
| «question» | here's my question | the two APs, lanes and slots fade to 30%; the spectrum clears | the slots and verdicts go to 0 (not 30%); APs and lane card 30% |
| «Three» | three APs that all hear each other | two opaque `--surface` plan cards frame (desktop x 120–440 and 520–840, y 300–500), each with three small AP icons in a triangle | stacked: card 1 y 250–390, card 2 y 410–550 |
| «Plan» | plan one: 1, 3, 5 | card 1's title "Plan 1: 1 · 3 · 5"; its three mini arches draw on a mini axis | = |
| «Plan#2→plan3b» | plan two: all on 6 | card 2 "Plan 2: 6 · 6 · 6"; three arches stacked on 6 | = |
| «worse» | which plan is worse? | a "?" between the cards | = |

b4 SAY: "Plan one is worse. One and three overlap, three and five overlap, and even one and five touch at the edges, so frames keep colliding and being resent. On six, six, six, the three just take turns: slow, but clean. If you reasoned from what each access point can hear and decode, that's exactly the right way to think about it. And the best plan, of course, is one, six and eleven."
| cue | said | desktop | phone |
|---|---|---|---|
| «worse» | plan one is worse | card 1 gets an amber "worse" tag; the "?" leaves | = |
| «three» | one and three overlap | card 1's 1 | 3 overlap shades amber | = |
| «five» | three and five overlap | its 3 | 5 overlap shades amber | = |
| «edges» | one and five touch at the edges | a small amber ring where 1's and 5's edges meet | = |
| «colliding» | frames keep colliding | small red ✕ flashes in card 1 (two, 0.3 s apart) | = |
| «turns» | the three take turns | card 2's mini lane alternates three blocks | = |
| «clean» | slow, but clean | "slow, clean" under card 2 | inside card 2, end-anchored (500, 540) |
| «reasoned» | if you reasoned from hearing and decoding | both cards glow briefly (the praise beat) | = |
| «decode→dec4b» | what each AP can hear and decode | a small tag between the cards "hear? decode?" | = |
| «think→think4» | the right way to think | the tag gets a ✓ | = |
| «best» | the best plan is 1, 6, 11 | a third card slides in between them "Plan 3: 1 · 6 · 11" with an empty mini axis (desktop x 340–620, y 120–260; the tracker's lane untouched) | top, y 110–230 |
| «eleven→e4» | one, six and eleven | its three separated mini arches pop in turn, then a ✓ | = |

b5 SAY: "That's the two point four rule: use one, six and eleven in a repeating pattern, so each access point's neighbors all use a different one of the three. In Lab thirty-two, ExamAP is on channel one, you'll put WaitingAP on six, and you'll plan the annex's future access point on paper: it gets eleven."
| cue | said | desktop | phone |
|---|---|---|---|
| «rule» | the 2.4 rule | the cards and the 30%-dimmed APs and lane card leave (phone N8); the **HexPlan** (local) draws: seven hex cells (centre (480, 300), r 70) | centre (270, 300), r 56 |
| «pattern» | in a repeating pattern | the cells' labels type: centre "1", ring "6 · 11 · 6 · 11 · 6 · 11" | = |
| «neighbors» | each AP's neighbors use a different one | the centre cell glows, then its six neighbours ring once each | = |
| «Lab» | in Lab 32 | the hexes go to 0; LabStrip "Lab 32 · steps 2 + 4 · 1, 6, 11" (its sub types on «paper») | = |
| «ExamAP» | ExamAP on channel one | three small AP icons over the strip (desktop at (280 / 480 / 690, 380), phone (100 / 270 / 420, 470)): the first labelled "ExamAP · 1" (phone two lines under each icon at y 512 / 536: "ExamAP" / "ch 1") | = |
| «WaitingAP» | WaitingAP on six | the second "WaitingAP · 6" | "WaitingAP" / "ch 6" |
| «paper» | the annex's AP on paper | the third (dashed) "AnnexAP · 11 (plan)"; the LabStrip sub types "1 · 6 · 11 (AnnexAP on paper)" | "AnnexAP" / "ch 11 · plan"; the same sub |
| «eleven#2→e5» | it gets eleven | the third icon's "11" pops | = |

b6 SAY: "Here's a picture for it. Think of channels as lanes on a road, where each lane crosses a bridge that holds one car at a time. Cars in the same lane take turns crossing their bridge, like co-channel access points taking turns. Two cars straddling the line between lanes scrape each other: overlapping channels. Here's where it breaks: a car waits only at the bridge, but a radio waits for every frame it sends. And radio lanes leak at the edges, which is why the channels must be five apart, not just next door."
| cue | said | desktop | phone |
|---|---|---|---|
| «picture» | a picture for it | the LabStrip and icons leave | = |
| «road→road6» | lanes on a road | the **BridgeRoad** (local, np-2-3a.js, replaces v1's Motorway) frames: a road of three lanes, x 80–880, y 200–380, labels "ch 1", "ch 6", "ch 11" at the lanes' left ends | x 24–516, y 180–380 |
| «bridge» | each lane crosses a bridge for one car at a time | three short bridges draw at x 480, one per lane, each one car long (a gap in the railing either side) | = |
| «car→car6» | holds one car at a time | a car rolls onto lane 1's bridge and fills it | = |
| «turns» | cars in the same lane take turns crossing | two cars in lane 1 reach the bridge; one crosses while the other waits, then the other; tag "= co-channel: take turns" | = |
| «straddling» | straddling the line | a car drives across the line between lanes 2 and 3 | = |
| «scrape» | scrape each other | an amber spark where it meets a car in lane 3; tag "= overlapping" | = |
| «breaks» | where it breaks | a "where it breaks" tag at the road's top (480, 180) | (270, 160) |
| «waits→waits6» | a car waits only at the bridge | a car in lane 2 pauses at the bridge, then drives on with no more stops | = |
| «frame» | a radio waits for every frame | lane 1's car meets a row of small dashed "frame" gates along its whole lane and pauses at each (desktop x 560–860); tag "radio: waits for every frame" | = |
| «leak» | radio lanes leak at the edges | the lane lines blur outward (soft bands either side) | = |
| «five» | channels must be five apart | a bracket between lane 1 ("ch 1") and lane 2 ("ch 6"): "5 apart" | = |

b7 (exam pin) SAY: "On the exam: in two point four gigahertz, only channels one, six and eleven don't overlap in the U.S. The same channel means taking turns: co-channel interference. Overlapping channels mean collisions and retries: adjacent-channel interference, which is worse."
- pin `{ type: 'exam' }`; the card shows the narration minus "On the exam:".
- Motion: b0–b1 co-channel on one spectrum and two lanes; b2 adjacent-channel with the collision; b3–b4 the two plan cards
  and the third; b5 the hex pattern then Lab 32's three APs; b6 the road with its one-car bridge and its cars. Longest quiet ≤ 12 words.
- Phone: compact spectrum at the top (axis y 250), the APs at y 336, the two-lane card y 430–530; the plan cards stacked; the
  HexPlan centred; the LabStrip at y 576 with its three icons above it (y 470); the road y 180–380 with its tags in the
  lower band.

### 10 · width — Channel width (`chan-width`, new; ChannelStrip5, Spectrum (b2), the hospital grid)
Set from frame 1: the tracker (dot 2 teaching). The stage: a row of eight empty 20 MHz boxes (desktop x 160–800, y 150–200,
each 80 wide; phone x 24–516, 61 wide, y 140–184) with a "20 MHz" tag above the first (phone too: it doesn't fit inside a
61-wide box); everything else empty. The **ChannelStrip5** (NEW, np-2-3b.js) arrives in b1: the U.S. 5 GHz channels as three
rows of numbered boxes, the numbers the chapter uses: row A "36 40 44 48 · 52 56 60 64" (desktop y 250, x 120 + 58 n with a
20-unit gap after 48), row B "100 … 144" (12 boxes, y 330), row C "149 153 157 161 165" (y 410); boxes 52 × 40, numbers
20 / 800 centred on a small `--surface` backing (so DFS hatching never runs through a number, phone S12); props `rowsO`,
`boxHi { ch: 0..1 }`, `dfs { o, hi }` (hatched fill on 52–64 and 100–144 with a "DFS" tag at each row's right end),
`tier: 'w40' | 'w80' | 'w160' | null` + `tierP` (**ONE bracket tier at a time**, v2 motion M14 / phone M6: each tier replaces
the previous on its word, drawn in the gap above each row: 12 at 40, 6 at 80, 2 at 160), `extra160 { o }` (three dashed boxes
after 165, "169 173 177 · newer rules", and the dashed third 160 bracket over 149–177: SME S8), `count { text, p }` (ONE count
chip, desktop end-anchored (900, 220), phone end-anchored (500, 424) under row C, retyping per tier), `wide4 { o, p }` (b3:
row A re-laid as four wide boxes 36 / 40 / 44 / 48, desktop x 180–660 at a 120 pitch, phone x 40–500 at a 115 pitch, with the
5 MHz step numbers typed UNDER each box at a 29-unit pitch: "36 37 38 39" under 36 … the unused ones in `--text-secondary`),
`planDim` (0..1: DFS boxes dim to 30%). Phone: the three rows, boxes 38 × 34 at a 41 pitch (row B x 26–515), numbers 19 /
800, rows at y 250 / 310 / 370, the tier's brackets 12 units above each row, the extra160 boxes as a short fourth row at y 410,
the DFS tag on the line under each row (y + 30). The three cost slots sit in a COLUMN at the top-left (desktop (40, 100 / 126 /
152), phone (40, 96 / 122 / 148)) from b1, and leave on b4 «plays».

b0 SAY: "Now, how wide. Twenty megahertz is the basic unit. Newer standards can bond neighboring channels into one wider channel: forty megahertz from eight oh two dot eleven n, eighty and one hundred sixty from eight oh two dot eleven ac and ax, and three hundred twenty in six gigahertz, with Wi-Fi seven. Doubling the width roughly doubles the top speed."
| cue | said | desktop | phone |
|---|---|---|---|
| «wide» | now, how wide | the eight boxes glow left to right | = |
| «basic» | 20 MHz, the basic unit | box 1 pulses; its "20 MHz" tag | = |
| «bond» | bond neighbouring channels | boxes 1–2 merge into one wide box (0.6 s) and the "20 MHz" tag leaves (phone N10d) (the road analogy's "merging lanes" callback: tag "merged lanes" for 2.5 s) | = |
| «forty» | 40 MHz from 802.11n | the merged box "40 MHz", with "802.11n" above it | the box keeps "40 MHz"; "802.11n" above it (y 128) |
| «eighty» | eighty | boxes 3–6 merge: "80 MHz" | = |
| «sixty» | one hundred sixty | all eight merge into one: "160 MHz" (the 40 and 80 boxes fold into it) | = |
| «ax→ax0» | from 802.11ac and ax | "802.11ac / ax" types above the 160 box | (y 128) |
| «twenty#2→w320» | 320 in 6 GHz, Wi-Fi 7 | a second, double-length row below draws "320 MHz · 6 GHz · Wi-Fi 7" (dashed, runs off the right edge: "not to scale") | = |
| «doubles» | doubling width doubles top speed | a speed meter UNDER the rows (480, 300) doubles its needle once (0.6 s) | (270, 300) |

b1 SAY: "The costs come in three. First, fewer separate channels. In five gigahertz in the U.S., there are about twenty-five channels at twenty megahertz, but only about twelve at forty, six at eighty, and two or three at one hundred sixty. Neighboring access points end up sharing."
| cue | said | desktop | phone |
|---|---|---|---|
| «costs» | the costs, in three | the merged boxes and meter leave; three empty cost slots in the top-left column "1 ·", "2 ·", "3 ·" | = |
| «fewer» | first, fewer channels | slot 1 types "fewer channels" | = |
| «twenty-five» | about 25 at 20 MHz | the ChannelStrip5 rows type in (row A, B, C, 0.3 s apart); the count chip "25 × 20 MHz" | = |
| «twelve» | about 12 at forty | the 40 MHz tier draws (12 brackets); the count retypes "12 × 40" | = |
| «six» | six at eighty | the 40 tier fades as the 80 tier draws (6); "6 × 80" | = |
| «sixty» | two or three at 160 | the 80 tier fades as the 160 tier draws (2), then `extra160`: the three dashed boxes after 165 and the dashed third bracket; "2–3 × 160" | the extra boxes on a short fourth row (y 410) |
| «sharing» | neighbouring APs end up sharing | two small AP icons sit on one 160 bracket; a "sharing" tag | = |

b2 SAY: "Second, more noise. A wider channel listens to more spectrum, so it picks up more interference, and the signal must be stronger to reach the fastest speeds. So range at full speed drops. Third, two point four has no room. A forty megahertz channel there uses most of the band, and overlaps two of the three clean channels. Keep two point four at twenty."
| cue | said | desktop | phone |
|---|---|---|---|
| «noise» | second, more noise | slot 2 types "more noise"; the strip dims to 30% | = |
| «spectrum» | listens to more spectrum | a wide box on an opaque card in the right column (desktop centred (700, 330), 300 × 40) with a "noise" fuzz line along its floor (grows with the box) | centred (270, 330) |
| «stronger» | the signal must be stronger | a signal bar beside the box rises past a dashed "fastest speed" line | = |
| «drops» | range at full speed drops | a small range ring shrinks (0.6 s) | = |
| «Third» | third, 2.4 has no room | slot 3 types "2.4: no room"; the strip and the noise card go to 0; the standard Spectrum returns (axis y 330, peaks y 180, clear of the cost column) with arches on 1, 6, 11 | axis y 330, h 110 |
| «forty» | a 40 MHz channel there | a bonded 40 MHz arch on channels 1–5 (centred on channel 3) draws dashed amber over the band | = |
| «overlaps» | overlaps two of the three | the overlaps with arch 1 and arch 6 shade amber | = |
| «twenty» | keep 2.4 at twenty | the 40 MHz arch leaves; a chip "2.4 GHz: keep 20 MHz" | = |

b3 SAY: "Why do five gigahertz channel numbers jump by four? The numbers still go up in five megahertz steps, but a twenty megahertz channel covers four of them, so only every fourth number is used: thirty-six, forty, forty-four, forty-eight, and so on. They're already spaced out, so neighboring five gigahertz channels don't overlap the way two point four's do."
| cue | said | desktop | phone |
|---|---|---|---|
| «jump» | jump by four | the spectrum leaves; ChannelStrip5 row A returns alone and re-lays as four WIDE boxes (`wide4`) | = |
| «steps» | five megahertz steps | the step numbers type under each box: "36 37 38 39", "40 41 42 43" … (unused ones dimmed, 19 units) | = |
| «covers» | 20 MHz covers four of them | a bracket under box 36 spans its four step numbers: "20 MHz = 4 steps" | its text start-anchored at x 40 (phone N10a) |
| «fourth» | only every fourth number | the used numbers glow | = |
| «thirty-six» | thirty-six | box 36 pops | = |
| «forty-eight» | forty, forty-four, forty-eight | boxes 40, 44, 48 pop in turn (0.2 s apart) | = |
| «spaced→spaced3» | already spaced out | the gaps between the boxes pulse | = |
| «overlap» | they don't overlap | a ✓ "no overlap" under the row | = |

b4 SAY: "Here's how width plays out. A small office with one access point and no neighbors can use eighty megahertz on five gigahertz: nobody to share with, so the extra speed is free. A hospital floor with twenty access points is different."
| cue | said | desktop | phone |
|---|---|---|---|
| «plays→plays4» | how width plays out | row A and the cost column leave; two empty site outlines frame (left x 60–420, right x 480–900, y 140–490: motion N10b) | top half / lower half |
| «office» | a small office, one AP | the left outline gets "small office" and one AP (240, 300) | top half, (270, 230) |
| «eighty» | it can use 80 MHz | the AP's ch pill "80 MHz" + one 80 bracket | = |
| «share→share4» | nobody to share with | a "no neighbours" tag inside the office outline | = |
| «free» | the extra speed is free | a ✓ "free speed" | = |
| «hospital» | a hospital floor with 20 APs | the right outline gets "hospital floor" and 20 AP dots in a 5 × 4 grid (x 540–860, y 200–410) | grid x 60–480, dot rows y 400 / 450 / 500 / 550 |
| «different→diff4» | is different | the 20 dots pulse once together | = |

b5 SAY: "At eighty megahertz, the six channels repeat so often that neighboring access points share airtime. Drop to twenty or forty, and there are many more channels, about twenty-five at twenty, so neighbors no longer have to share one. The floor carries more traffic in total, even though each access point's top speed is lower. On the exam, a busy floor that's slow on wide channels points to narrower ones. That's decision two: channel and width."
| cue | said | desktop | phone |
|---|---|---|---|
| «repeat» | the six channels repeat | the 20 dots get the six real 80 MHz channel numbers "42 · 58 · 106 · 122 · 138 · 155", cycling along rows of five, so dots with the same number sit diagonally next to each other; the numbers sit INSIDE the dots (r 18) | = |
| «share» | neighbours share airtime | the diagonal same-number pairs glow amber and only those get coverage rings (r 0.8 × the pitch, clipped to the hospital outline; motion N10a); a "sharing" tag on two of them | rings r 60 at 25%, clipped to the hospital outline (phone N10b) |
| «Drop» | drop to twenty or forty | the labels retype as twenty different 20 MHz numbers from the 25 (36, 40, 44, 48, 52 … 161) | = |
| «many» | many more channels | a count chip "25 at 20 MHz · 12 at 40" beside the grid (desktop (700, 432), centred) | end-anchored on the hospital outline's title line (500, 372) (phone N10c) |
| «neighbors» | no longer have to share | the amber pairs clear; each dot rings once, quickly (0.05 s apart) | = |
| «floor→floor5» | the floor carries more | the hospital outline glows | = |
| «total» | more traffic in total | a "floor total" bar under the grid grows (desktop y 456) | bars side by side at y 616 |
| «lower» | each AP's top speed is lower | a small "per AP" bar shrinks under it (desktop y 474) | = |
| «exam» | on the exam | a tag "busy floor slow on wide channels" (480, 120) | (270, 120) |
| «narrower» | points to narrower ones | the tag finishes "→ narrower" | = |
| «decision» | decision two: channel and width | the tracker's dot 2 fills ✓ (pill "Channel and width") (sfx tick) | dot 2 ✓; the pill in the lane 2.5 s |
- Motion: b0 the boxes merging and the meter; b1 the strip and its tiers, one at a time; b2 the noise card, then 2.4's 40 MHz
  arch; b3 row A's four wide boxes and their step numbers; b4–b5 the two sites and the relabelling. Longest quiet ≤ 12 words.
- Phone: the eight boxes at y 140–184 with the standard names above them; ChannelStrip5 at y 250 / 310 / 370 (+ the extra row
  at 410 in b1), its one count chip at (500, 424) (b1–b3; the b5 chip sits at (500, 372)); the cost column at (40, 96–148); the office in the top half and the hospital
  grid in y 380–560 with its two bars at y 616 in b4–b5.
- Number check: 5 GHz U.S. channels at 20 / 40 / 80 / 160 MHz = 25 / 12 / 6 / 2 (+1 with 169–177 under newer rules, drawn
  dashed, hence "2 or 3"); the six 80 MHz centres 42, 58, 106, 122, 138, 155; the 40 MHz channel on 1 + 5 covers 2.402–2.442
  GHz, overlapping channel 1 (2.402–2.422) and channel 6 (2.427–2.447) (checks.py).
### 11 · regulatory — Each country's rules (`reg-domain`, new; three compact Spectrum axes, the domain card, ApCell)
Set from frame 1: the tracker. **v2 (motion, New components: no RegionCard):** three compact **Spectrum** axes, one per region
(no arches; `ticks.to: 11`, `ticks.extra: [12, 13, 14]` at `extraO` 0, `ticks.mark` for the ✓ / neutral ✕ marks), at
Spectrum's x positions (desktop pitch 45 from x 168; phone pitch 27 from x 95), each with its label ABOVE it (start-anchored):
"U.S." (desktop y 140, axis y 176), "Europe" (y 236, axis y 272), "Japan" (y 332, axis y 368); phone labels y 140 / 216 /
292, axes y 172 / 248 / 324. Under them a **domain card** (local, np-2-3b.js; desktop x 120–840, y 410–500: title (140, 436) and the three items in ONE row of columns at y 476, x 160 / 400 / 640, each
glyph just right of its word (motion N8b); phone x 24–516, y 420–560: three lines) "channels", "power", "duties", each typed on its word with a glyph (a channel tick, a power meter
with a limit line, a radar glyph). At frame 1 the ticks 1–11 are drawn at 30%; labels and the card at 0.

b0 SAY: "Decision three: what the law allows. Radio spectrum is regulated by each country. In the U.S. that's the FCC, the Federal Communications Commission. In Europe, the standards come from ETSI, the European Telecommunications Standards Institute, and each country's regulator enforces them. Each set of rules is called a regulatory domain."
| cue | said | desktop | phone |
|---|---|---|---|
| «three→dec11» | decision three | the tracker's dot 3 becomes the teaching dot, pill "What the law allows" | dot 3 rings; the pill in the lane 2.5 s |
| «country» | regulated by each country | the three axes' ticks rise to 100% | = |
| «FCC» | the U.S.: the FCC | the U.S. label finishes "U.S. · FCC" | = |
| «Commission» | the Federal Communications Commission | a small "(U.S. regulator)" after it | = |
| «ETSI» | Europe: ETSI | the Europe label finishes "Europe · ETSI" | = |
| «regulator» | each country's regulator enforces them | a second line under it "+ each country's regulator" (desktop (60, 258), phone (40, 236)), 19 / 600 | = |
| «domain» | a regulatory domain | a heading over the rows "regulatory domain = one set of rules" (480, 104) | (270, 104) |

b1 SAY: "A regulatory domain decides three things for Wi-Fi. Which channels are allowed: on two point four, channels twelve and thirteen are fine in much of Europe and Asia, but not for normal Wi-Fi in the U.S., and channel fourteen was only ever used in Japan, for old eight oh two dot eleven b. How much power an access point may send on each channel. And extra duties on some channels, like watching for radar. Don't try to memorize which country allows which channel; remember what a domain decides: channels, power, and duties."
| cue | said | desktop | phone |
|---|---|---|---|
| «things» | three things | the domain card frames with three empty lines | = |
| «allowed» | which channels are allowed | line 1 "channels" types | = |
| «thirteen» | channels 12 and 13 | ticks 12 and 13 appear on all three axes | = |
| «Europe→eu1» | fine in much of Europe | ✓ on the Europe axis's 12 and 13 | = |
| «Asia→asia1» | and Asia | the Japan label types "Japan" (Asia's example); ✓ on its 12 and 13 | = |
| «U.S.→us1» | not in the U.S. | neutral ✕ on the U.S. axis's 12 and 13 | = |
| «fourteen» | channel 14 | tick 14 appears on the Japan axis only, dashed | = |
| «Japan→jp1» | only used in Japan | the Japan axis glows | = |
| «b» | only Japan, old 802.11b | its tag "802.11b only" end-anchored (880, 352), between the Japan label and its axis (motion N8a: off the number row) | end-anchored (500, 384), under the Japan numbers and above the card (phone N15) |
| «power» | how much power | line 2 "power" with a meter + limit line | = |
| «duties» | extra duties | line 3 "duties" | = |
| «radar» | like watching for radar | a radar glyph on line 3 | = |
| «memorize» | don't memorize which country | the three axes dim to 50% | = |
| «decides#2→dec1b» | remember what a domain decides | the card's title types "a domain decides:" | = |
| «duties#2→duties1b» | channels, power, and duties | the card's three lines pulse in turn (0.3 s apart) | = |

b2 SAY: "Six gigahertz differs too: all of it is open for Wi-Fi in the U.S., but only the lower part is open in Europe. That's why an access point asks for its country code during setup: the code picks which regulatory domain's rules it follows. And it's why the same model can be sold in regional versions."
| cue | said | desktop | phone |
|---|---|---|---|
| «differs» | 6 GHz differs too | the three axes and the domain card fade to 0; an opaque card (desktop x 160–800, y 140–260; phone x 24–516, y 140–240) with two 6 GHz bars "U.S." (y 180) and "Europe" (y 230) | bars at y 170 / 214 |
| «open» | all of it open in the U.S. | the U.S. bar fills end to end (0.6 s); tag "all of it" | = |
| «lower» | only the lower part in Europe | the Europe bar fills its lower (left) part only, the rest dashed with a neutral ✕; tag "lower part" | = |
| «asks→asks2» | an AP asks during setup | the bars' card leaves; an ApCell appears (480, 320) | (270, 300) |
| «code» | its country code | a setup field "Country: US" types beside the AP (530, 320) | (270, 360) |
| «rules→rules2» | picks which domain's rules it follows | an arrow from the field to the heading "regulatory domain = one set of rules"; the field gains "→ FCC rules" | the field becomes two lines "Country: US" / "→ FCC rules"; no arrow on phones (field and heading share one vertical: phone N15) |
| «model→model2» | the same model | the AP glyph duplicates into three, side by side | = |
| «regional» | regional versions | three small AP boxes "US · EU · JP" (380 / 480 / 580, 410) | (170 / 270 / 370, 430) |

b3 SAY: "Set the wrong country, and the access point may use channels or power it isn't allowed to. Some phones and laptops also won't connect on a channel their own country forbids. So set the country code right, every time."
| cue | said | desktop | phone |
|---|---|---|---|
| «wrong» | the wrong country | the field retypes "Country: JP" with an amber outline (what-if); the three AP boxes leave | = |
| «channels→ch3» | channels | an amber chip "ch 13" ABOVE the AP (480, 262) | (270, 252) |
| «allowed» | or power it isn't allowed | the chip finishes "ch 13 · more power" | = |
| «connect» | phones won't connect | a phone (Client `phone`) at (720, 420), its tag under it (720, 470), with a neutral ✕ on its air link (which runs up-left to the AP, clear of the "Country" field: motion N8c) | (420, 470) |
| «forbids» | their country forbids | a tag on the phone "U.S. phone: no ch 13" | start-anchored (300, 520) |
| «right» | set it right | the field retypes "Country: US" with a ✓; the chip and the ✕ clear | = |
- Motion: b0 the axes and their labels; b1 the 12 / 13 / 14 marks, the three card lines, the "don't memorize" pulse; b2 the
  6 GHz bars, the setup field and its arrow to the heading; b3 the wrong country. Longest quiet ≤ 12 words.
- Phone: three axes of 14 ticks (pitch 27) with labels above; the domain card y 420–560 (b1); the 6 GHz card y 140–240 (b2,
  everything else at 0); the AP, the field and the phone in the middle and lower band (b2–b3).
### 12 · dfs — Radar and DFS (`dfs-radar`, new; DfsSteps, PowerMeter, ChannelStrip5, LogLines, Client)
Set from frame 1: the tracker (dot 3 teaching); the **DfsSteps** stage drawn empty (NEW, np-2-3b.js). **Geometry (v2, motion
M19 / S19, phone M7):** desktop the title slot (300, 100); the radar group's slots on the right (Wi-Fi glyph (600, 180),
weather radar (680, 180), military radar (750, 180), airport (820, 180), a "share" bracket x 580–860 at y 140); an ApCell on
the left (150, 250), name "access point", ch pill "ch 100"; a time bar x 240–900 at y 250 with its segment labels ABOVE it (y
236) and the 10-minute note just under it (y 276); the three steps STACKED under the bar, start-anchored (260, 304 / 336 /
368); three client tablets under the AP (100 / 160 / 220, 400). Phone: title (270, 100); DFS / TPC chips start-anchored (40,
140) / (120, 140); the radar glyphs at (320 / 370 / 420 / 470, 172) with their bracket at y 146 over x 300–500; the AP (90,
230); a time bar x 160–516 at y 226 whose segment labels alternate above (y 210) and below (y 252), the third reading "avoid
≥ 30 min"; the steps at (40, 330 / 364 / 398); the tablets (60 / 120 / 180, 470). **Phone top lane:** the dock chip holds it
for the WHOLE scene (the tracker's dots at `laneO` 0 until b8 «decision»).

b0 SAY: "Now the radar, and this is where our opening's log starts to make sense. Parts of the five gigahertz band are shared with radar: weather radar, military radar and airport radar. Eight oh two dot eleven h is an add-on to the Wi-Fi standard, an amendment, that lets Wi-Fi share them, and it adds two features: DFS, and TPC."
| cue | said | desktop | phone |
|---|---|---|---|
| «radar» | now the radar | the dock chip "Radar on 100 → 40: why?" returns to the top lane's left (40, 46), with its "fix: ?" slot (40, 80) | top lane (the dots at 0); the slot at (40, 86) |
| «opening's→open0» | our opening's log | the dock chip pulses | = |
| «five→five0b» | parts of the 5 GHz band | a "5 GHz" band bar draws (desktop x 120–480, y 170; phone x 40–280, y 190) | = |
| «shared→shared0» | shared with radar | its middle part hatches, tag "shared with radar" | = |
| «weather» | weather radar | a weather-radar glyph at its slot | = |
| «military» | military radar | a second radar glyph | = |
| «airport» | and airport radar | the airport glyph (StoryGlyph `airport`) | = |
| «add-on→addon0» | an add-on to the standard | a title tag "802.11h" (300, 100) | start-anchored (116, 100), clear of the "fix: ?" slot (40, 86) (phone N11) |
| «share» | lets Wi-Fi share them | the Wi-Fi glyph beside the radar glyphs, the "share" bracket over all four; the title finishes "802.11h: share 5 GHz with radar" | the bracket; the title stays "802.11h" (one line) |
| «DFS» | DFS | a chip "DFS" under the title (desktop (240, 136)) | (40, 140) |
| «TPC» | and TPC | "TPC" beside it ((320, 136)) | (120, 140) |

b1 SAY: "DFS is dynamic frequency selection, and it works in a fixed order. Step one: before using a DFS channel, one that radar also uses, the access point listens for radar, usually for sixty seconds. On some European weather radar channels, it's ten minutes. Nothing is sent while it listens."
| cue | said | desktop | phone |
|---|---|---|---|
| «selection» | dynamic frequency selection | the title retypes "DFS = dynamic frequency selection"; the TPC chip dims | the phone title line (start-anchored (116, 100)) retypes it (no chip grows) |
| «order» | a fixed order | the 5 GHz band bar and its "shared with radar" tag leave (phone N11); the three step slots number "1 ·", "2 ·", "3 ·" | = |
| «one» | step one | step 1 types "listen first" | = |
| «radar→radar1» | one that radar also uses | a small radar glyph on the bar's first segment | = |
| «listens» | the AP listens for radar | the AP's arcs stop; a listening-ear glyph on it | = |
| «sixty» | usually sixty seconds | the bar's first segment fills (sped up, 1.5 s); its label above "listen 60 s" | label above (y 210) |
| «ten» | ten minutes in parts of Europe | the note under segment 1 "EU weather radar: 10 min" | = (y 276 → phone under the bar's left end) |
| «Nothing» | nothing is sent | the tablets show "waiting" (bars empty, not amber) | = |

b2 SAY: "Then the access point uses the channel. Step two: if it detects radar later, it must leave the channel quickly, and tell its clients which channel it's moving to. Step three: it must avoid that channel for at least thirty minutes."
| cue | said | desktop | phone |
|---|---|---|---|
| «uses» | then it uses the channel | segment 2 fills, label "using ch 100"; the arcs and the tablets' bars return | label below (y 252) |
| «two→s2» | step two | step 2 types "radar? leave + tell clients" (stacked: it can't run into step 3) | = |
| «detects» | if it detects radar | a radar ping travels from the radar glyphs to the bar's end (0.6 s); a blip at segment 2's end | = |
| «leave» | it must leave quickly | the ch pill flips "ch 100" → "ch 40" (amber outline) | = |
| «tell» | tell its clients where | a chip "moving to ch 40" goes from the AP to the three tablets; their links follow | = |
| «three→s3» | step three | step 3 types "avoid it ≥ 30 min" | = |
| «thirty» | at least thirty minutes | segment 3 fills dashed, label "no ch 100 for ≥ 30 min" | "avoid ≥ 30 min" above (y 210) |

b3 SAY: "TPC is transmit power control. The access point announces the maximum power allowed on the channel, and the access point and its clients stay under it, and turn their power down when they can. That means less interference with radar, and with neighbors."
| cue | said | desktop | phone |
|---|---|---|---|
| «control» | transmit power control | the steps dim to 40%; the title retypes "TPC = transmit power control"; the **PowerMeter** (local, exported for placements b5) at x 600–880, y 300–440, clear of the stacked steps, with a dashed "max allowed" line | lower band x 260–516, y 460–600 |
| «maximum» | announces the maximum | the max line pulses; a chip from the AP "max allowed" (v2, SME S11: no placeholder) | = |
| «clients→cl3» | the AP and its clients | three bars appear in the meter (AP, two tablets), low | = |
| «under» | stay under it | the three bars rise to just under the line | = |
| «down» | turn power down when they can | the bars lower to about two thirds | = |
| «neighbors» | less interference with radar and neighbors | two small glyphs under the meter (640 / 720, 460) (radar, a neighbour AP) get ✓ | = |

b4 SAY: "Which channels are these? In the U.S., the DFS channels are fifty-two to sixty-four, and one hundred to one hundred forty-four. Thirty-six to forty-eight, and one hundred forty-nine to one hundred sixty-five, need no radar checks. An easy way to hold it: the lowest group and the highest group are free; everything in the middle needs radar checks."
| cue | said | desktop | phone |
|---|---|---|---|
| «channels» | which channels? | the title, the radar glyphs, the DFS / TPC chips, the steps, the time bar, meter, AP and the tablets go to 0 (phone N11); ChannelStrip5's three rows dissolve in (desktop y 170 / 250 / 330, phone y 170 / 230 / 290) | = |
| «sixty-four» | 52 to 64 | boxes 52–64 hatch (numbers on their surface backing); "DFS" tag at row A's right | = |
| «forty-four» | 100 to 144 | row B hatches; "DFS" tag | = |
| «forty-eight» | 36 to 48 | boxes 36–48 get a ✓ | = |
| «sixty-five» | 149 to 165 | row C gets a ✓ | = |
| «checks» | no radar checks | a legend under the rows: "hatched = DFS · ✓ = no radar checks", start-anchored (120, 410) (≈ 366 wide, ends ≈ 486: motion N12; phone two lines y 360 / 386) | = |
| «lowest→low4» | the lowest group is free | a tag on 36–48 "lowest: free" | = |
| «highest→high4» | and the highest group | a tag on row C "highest: free" | = |
| «middle→mid4» | everything in the middle | a bracket over 52–64 and row B "middle = DFS" | = |

b5 SAY: "Now you can read the opening's log. Radar detected on channel one hundred, moving to channel forty. Channel one hundred is a DFS channel, and the access point is two miles from an airport. It heard radar, left, and told the tablets where it went. Even with the warning, moving to a new channel takes the tablets a moment, so they drop for a few seconds."
| cue | said | desktop | phone |
|---|---|---|---|
| «log» | the opening's log | the lowest / highest / middle tags leave; the LogLines card returns (desktop x 60–900, y 452–508; phone x 24–516, y 420–510, title 444, entries 470 / 496) with the line typed whole | = |
| «hundred» | radar detected on channel 100 | box 100 glows inside the hatched row (the log's "100" glows with it) | = |
| «forty» | moving to channel 40 | box 40 glows with its ✓; an arrow from 100 to 40 | = |
| «DFS→dfs5» | 100 is a DFS channel | box 100's hatching pulses | = |
| «miles» | two miles from an airport | a small airport glyph + "2 miles" just left of box 100 (desktop (76, 250) / (76, 290)) | right of row C, (470, 330) |
| «heard» | it heard radar, left | the arrow 100 → 40 runs once | = |
| «told» | told the tablets where it went | three small tablet glyphs follow the arrow | = |
| «warning→warn5» | even with the warning | the "moving to ch 40" chip pulses at the tablets | = |
| «moment→moment5» | moving takes the tablets a moment | at box 40 the three tablet glyphs show empty bars for 0.8 s, amber "a few seconds" tag (never red), then refill | = |

b6 SAY: "And why twice a day? Channel one hundred is the access point's configured channel. After the thirty-minute wait, many access points move back once a fresh radar check on channel one hundred comes up clear, and the next time it detects radar, it moves off again, dropping the tablets each time. That short drop twice a day isn't a fault. It's DFS doing its job."
| cue | said | desktop | phone |
|---|---|---|---|
| «twice» | why twice a day? | the log card's "×2 a day" badge (from the open) pulses | = |
| «configured» | 100 is its configured channel | box 100 gets a small "configured" pin | = |
| «thirty-minute→thirty6» | after the 30-minute wait | a small 30-minute timer on box 100 runs out (sped up, 1 s) | = |
| «many» | many access points move back | a dashed amber arrow 40 → 100 draws HALFWAY and holds (the move isn't instant: beginner N1) | = |
| «fresh» | a fresh radar check | a short "listen 60 s" bar runs on box 100 (sped up, 1.2 s) | = |
| «clear» | comes up clear | the bar gets a ✓; the arrow completes 40 → 100; the tablet glyphs follow it back | = |
| «detects» | the next time it detects radar | a radar ping hits box 100 again | = |
| «again» | it moves off again | the 100 → 40 arrow replays | = |
| «dropping» | dropping the tablets each time | the tablet glyphs blink amber once ("no Wi-Fi" for a moment) | = |
| «short» | that short drop | the amber blink on the tablets replays once, small | = |
| «fault» | isn't a fault | a tag "not a fault" replaces the "×2 a day" badge in the log card's title row (desktop end-anchored (890, 470)) | end-anchored (500, 444) |
| «job» | DFS doing its job | the dock chip in the top lane gets a ✓ and retypes "Radar on 100 → 40: DFS ✓" (sfx chime) | = |

b7 SAY: "So Dana doesn't raise the power, and doesn't replace the access point. More power wouldn't help, because DFS has to leave whenever radar appears. The fix is a channel plan for that access point that avoids the DFS channels: thirty-six to forty-eight, and one hundred forty-nine to one hundred sixty-five, so there's no DFS channel to go back to. Fewer channels to choose from, nine instead of twenty-five, in exchange for stability."
| cue | said | desktop | phone |
|---|---|---|---|
| «power» | doesn't raise the power | the open's chip "raise the power?" returns beside the log at (600, 376), where it was (clear of the legend, which ends ≈ 486) and gets a neutral ✕ | lower band (40, 560) |
| «replace» | doesn't replace the AP | "replace the AP?" returns at (600, 410) and gets a neutral ✕ | (40, 596) |
| «help» | more power wouldn't help | the two chips leave | = |
| «leave→leave7» | DFS has to leave whenever radar appears | the arrow 100 → 40 replays once | = |
| «fix→fix7» | the fix | the open's third chip "change something else?" returns at (600, 444), gets a ✓ and retypes "change the channel plan ✓" (teacher M6) | lower band (40, 560) |
| «avoids» | a plan that avoids the DFS channels | `planDim`: the hatched boxes dim to 30% | = |
| «forty-eight» | 36 to 48 | boxes 36–48 glow | = |
| «sixty-five» | 149 to 165 | row C glows | = |
| «back→back7» | no DFS channel to go back to | the dashed 40 → 100 arrow redraws and gets a neutral ✕ | = |
| «Fewer» | fewer channels | the dimmed boxes pulse once | = |
| «nine» | nine instead of twenty-five | a count chip "9 channels, not 25" (desktop end-anchored (900, 140)) | end-anchored (500, 610) (motion N12: clear of "change the channel plan ✓" at 560) |
| «stability» | in exchange for stability | the "change the channel plan ✓" chip slides into the dock chip's "fix: ?" slot, which becomes "fix: non-DFS channels" | = |

b8 SAY: "One more thing you'll notice: an access point on a DFS channel takes about a minute to start sending after a reboot. That's the listening step, not a slow access point. That's decision three: what the law allows."
| cue | said | desktop | phone |
|---|---|---|---|
| «notice→notice8» | one more thing you'll notice | a reboot glyph pops on box 100 | = |
| «minute» | about a minute after a reboot | a 60 s bar fills under row B's first boxes (desktop x 120–360, y 290; sped up) | lower band bar x 40–300, y 540, with a thin leader to box 100 |
| «listening» | that's the listening step | the bar labels "step 1: listen · 60 s"; the log card leaves | = |
| «decision» | decision three | the tracker's dot 3 fills ✓ (pill "What the law allows") (sfx tick); the dock chip and its fix slot leave | the dock chip leaves the lane; the dots return with dot 3 ✓; the pill in the lane 2.5 s |

b9 (exam pin) SAY: "On the exam: regulatory impacts usually mean eight oh two dot eleven h, which is DFS plus TPC. DFS listens for radar and leaves a channel when radar appears; TPC lowers power. In the U.S., the DFS channels are fifty-two to sixty-four and one hundred to one hundred forty-four."
- pin `{ type: 'exam' }`; the card shows the narration minus "On the exam:".
- Motion: b0 the dock chip back, the radar glyphs and the two chips; b1–b2 the three steps on the time bar; b3 the power
  meter; b4 the strip's hatching and the memory aid; b5 the log read on the strip and the tablets' short drop; b6 the
  half-drawn return, the fresh radar check, the move back, the next detection and the drop; b7 the three open chips resolved and the plan; b8 the reboot bar and the tick. Longest
  quiet ≤ 12 words.
- Phone: as the Geometry line; the meter in the lower band (b3); the strip at y 170 / 230 / 290 with the legend under it and
  the log card at y 420–510 (b5–b7); the open's chips at y 560 / 596 (b7).
- Story payoff: the open's three chips each get their answer (power ✕, replace ✕, "change something else?" ✓ → the channel
  plan), the dock chip its ✓ on «job» (b6) and its fix on «stability» (b7); the "twice a day" is explained by the configured
  channel and drawn (b6), matching page 4 as the lead edited it.
### 13 · ssid — SSID, BSSID, and ESSID (`ssid-names`, new; ClinicAir `lab32` v2, ApCell, Client, Hull, LabStrip)
Set from frame 1: the tracker (dots 1–3 ✓); ClinicAir `lab32` v2 at 100% (Shared drawings 3): SW1 (480, 100), Records right
of it (760, 100), the cables and port tags, both rooms (desktop y 200–446), ExamAP (360, 280) with its cell (clipped to the
rooms), ch pill "ch 1" and VetLaptop at its exam spot (240, 396) linked to ExamAP; the waiting room's AP slot EMPTY
(WaitingAP at 0 until b3); ExamAP5 and fa8 at 0; the per-room name cards empty. **Desktop text lanes (v2, motion M3–M4):**
the definitions at the top-left, start-anchored (40, 96) with two slots under it (40, 122 / 148) and the count chip (40, 174)
(Records has moved right, so nothing is under them); each AP's SSID / BSSID lines go in its room's opaque name card (exam
(76, 252) / (76, 276); waiting (506, 252) / (506, 276)), never beside the icon. **Phone (v2, phone M2):** rooms y 196–500
(labels (36, 222) / (290, 222)); AP stacks centred on x 150 / 400: icon y 262, name 298, ch pill 324, SSID line 352, BSSID line
378, each on an opaque surface pill; cells rx 140 ry 90 at 40%; VetLaptop's spots (175, 432) / (430, 432), name 470; the
definitions as three lines in the lower band, start-anchored (40, 516 / 540 / 564) (no box); the LabStrip at y 576.

b0 SAY: "We're past the halfway point of today's class, and that was the hardest number work. Decision four: what the network is called. The SSID, the service set identifier, is the name people see, like Brightwater-Staff. It can be up to thirty-two characters, and an access point announces it several times a second in small broadcast frames called beacons. Beacons are the access point calling out; the probe requests from band steering are devices calling out."
| cue | said | desktop | phone |
|---|---|---|---|
| «halfway» | past the halfway point | a "halfway" chip on the top lane's left for 2.5 s (start-anchored (40, 46)) | the dots fade for 2.5 s (`laneO`), the chip in the lane |
| «number→num0» | the hardest number work | the tracker's three ✓ dots pulse in turn | = |
| «four→dec13» | decision four | the tracker's dot 4 becomes the teaching dot, pill "The network's name" | dot 4 rings; the pill in the lane 2.5 s |
| «identifier» | the service set identifier | the definition line types "SSID = the network's name" (40, 96) | line 1 (40, 516) |
| «Brightwater-Staff→staff0» | like Brightwater-Staff | the exam room's name card types "SSID: Brightwater-Staff" | ExamAP's SSID pill (150, 352) |
| «thirty-two» | up to 32 characters | the definition line finishes " (≤ 32)" (≈ 334 wide, ends ≈ 374: clear of SW1 at 455; motion N5) | " (≤ 32)" |
| «announces→ann0» | an AP announces it | the name card's SSID line glows | the SSID pill glows |
| «second→sec0» | several times a second | ExamAP's `beacon` starts: small "beacon" chips leave it every 1.6 s | = |
| «beacons» | beacons | the chips' label "beacon"; a tag "AP calls out" by the first one (sfx whoosh once) | the tag over the empty waiting room (400, 240) (phone N5) |
| «probe→probe0» | probe requests are devices calling out | a "?" probe chip goes VetLaptop → ExamAP, tag "device asks" | the chip itself reads "? device asks" (no separate tag) |
| «devices→dev0» | devices calling out | VetLaptop glows | = |

b1 SAY: "Behind the name are two more identifiers. Start with the term service set: a group of wireless devices that talk as one network. One access point radio and the devices connected to it form a basic service set, a BSS. Its identifier is the BSSID: a forty-eight bit, MAC-style address, usually the radio's own MAC address."
| cue | said | desktop | phone |
|---|---|---|---|
| «identifiers» | two more identifiers | two empty slots under the definition line "· ?" "· ?" (40, 122 / 148); the beacons stop | lines 2–3 show "· ?" (40, 540 / 564) |
| «set» | a service set | the term "service set" types in the room's top border lane (above the BSS hull's place) | types at the BSS tag's place (44, 262) |
| «group→group1» | a group of devices as one network | the ONE BSS Hull (rounded rect, desktop x 194–462, y 236–440: clear of VetLaptop's x 212–268; it passes behind the exam name card) draws round ExamAP and VetLaptop (0.5 s); no tag yet (motion N5) | hull x 30–256, y 244–480 (inset inside the later ESS hull: phone N3) |
| «radio→radio1» | one AP radio | ExamAP's arcs pulse | = |
| «basic» | a basic service set, a BSS | the hull's tag "BSS" types inside its top-right (end-anchored (452, 256)) | "service set" retypes "BSS" at (44, 262) |
| «BSSID» | the BSSID | slot 1 types "BSSID = one radio's network" (SME M3) | line 2 |
| «forty-eight» | a 48-bit MAC-style address | the name card's line 2 types "BSSID: radio's MAC" (mono 19) | ExamAP's BSSID pill (150, 378) |

b2 SAY: "In Lab thirty-two, step one, you'll find it. Hover over ExamAP, and Port one, the radio, has its own MAC address, different from Port zero, the Ethernet port. That radio address is what a Wi-Fi survey tool, an app that lists the networks around you, shows as the BSSID."
| cue | said | desktop | phone |
|---|---|---|---|
| «Lab» | Lab 32, step 1 | LabStrip "Lab 32 · step 1 · name, channel, BSSID" (sub at 0) | = |
| «Hover» | hover over ExamAP | a pointer glyph moves onto ExamAP (0.5 s) | = |
| «radio» | Port one, the radio | a pop-up card in the empty waiting room (desktop x 520–880, y 240–330; opaque): line 1 "Port 0 · Ethernet · MAC …"; the LabStrip's sub types "hover ExamAP: Port 1 = the radio" (`subP`) | the pop-up over the empty waiting room x 288–508, y 236–400, its lines at 258 / 284 / 310 / 336 / 362 (phone N1) |
| «different» | different from Port 0 | line 2 "Port 1 · radio · MAC …" with "≠" between the lines | lines "≠" / "Port 1 · radio" |
| «address#2→addr2» | that radio address | line 2's MAC glows | "MAC …" glows |
| «survey» | a survey tool shows it as the BSSID | a tag "= BSSID" after line 2 | (the last pop-up line "MAC … = BSSID") |
| «networks» | an app that lists the networks | a small list glyph "survey app" beside the tag | a sixth pop-up line "survey app" + the glyph at y 386 |

b3 SAY: "Now add WaitingAP, with the same name, the same password and security, on channel six. Each radio keeps its own BSSID. Several access points sharing one name and security, joined by the wired network, form an extended service set, an ESS. Its shared name is the ESSID, which in everyday use is just the SSID."
| cue | said | desktop | phone |
|---|---|---|---|
| «WaitingAP» | add WaitingAP | the pop-up and LabStrip leave; WaitingAP appears (790, 280); fa7 draws from SW1 (0.6 s) with "Fa0/7" | (400, 262) |
| «name» | the same name | the waiting room's name card types "SSID: Brightwater-Staff" | WaitingAP's SSID pill (400, 352) |
| «security» | the same password and security | a padlock chip "same WPA2 password" on the rooms' shared wall low down (480, 420), opaque (motion N5: clear of "Waiting room" and the name card; it leaves on b4 «BSSIDs», before the roam arrow is drawn) | a small padlock glyph on each SSID pill (no text) |
| «six» | on channel six | WaitingAP's ch pill "ch 6"; its cell grows (clipped) | = |
| «own» | each radio keeps its own BSSID | the waiting card's line 2 "BSSID: its radio's MAC"; a second BSS hull round WaitingAP (x 600–890, y 236–440), tag "BSS" end-anchored (882, 256) | BSSID pill "BSSID: radio's MAC"; hull x 288–506, tag (298, 258) |
| «sharing→sharing3» | sharing one name and security | the two SSID lines glow together | = |
| «wired» | joined by the wired network | fa4 and fa7 pulse up to SW1 | = |
| «extended» | an extended service set, an ESS | a larger dashed Hull round both rooms (x 50–910, y 192–448 desktop: clear of the LabStrip at 452), tag "ESS" top-right inside it, end-anchored (898, 214) | the room outlines and labels fade to 0; the ESS hull x 24–516, y 204–494 drawn as a 6% tinted fill with a solid 1.5-unit outline (the BSS hulls stay dashed and inset: phone N3), tag (44, 226) |
| «ESSID» | its shared name, the ESSID | slot 2 types "ESSID = one name, many APs" | line 3 |
| «everyday» | in everyday use, just the SSID | the definition line's "SSID" glows | = |

b4 SAY: "That's one ESSID, two BSSIDs. To a laptop, it's one network with two doors. And that's what makes roaming possible: a device stays on the same ESSID while it moves from BSSID to BSSID."
| cue | said | desktop | phone |
|---|---|---|---|
| «BSSIDs» | one ESSID, two BSSIDs | the padlock chip leaves; the count chip "1 ESSID · 2 BSSIDs" types (40, 174) | the ESS tag retypes "ESS · 1 ESSID · 2 BSSIDs" (44, 226) |
| «doors» | one network, two doors | a door glyph at each BSS hull's top edge | = |
| «roaming» | roaming | a tag "roaming" on the rooms' shared wall, centred (480, 372), opaque (between the ch pills at 348 and the roam arrow at 396; motion N5) | opaque pill (302, 410), above the dotted arrow (y 432) (phone N5) |
| «moves» | moves from BSSID to BSSID | a dotted arrow from VetLaptop's exam spot to its waiting spot (y 396) | (y 432) |

b5 SAY: "In step three, VetLaptop pings Records over and over, and you switch ExamAP's radio off. A few replies time out, then the laptop moves to WaitingAP, and the replies start again. Its network name, its IP address and its gateway stay the same. Only the access point it uses changes: a new BSSID, and here a new channel, six. Notice, too, that you set up each access point by itself. That's called an autonomous access point: fine for two or three, painful for thirty. Next class shows the alternative."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | step 3 | the LabStrip returns "Lab 32 · step 3 · roam" (its sub types on «off»); the roaming tag and arrow leave | the definitions fade on this word (phone M2) |
| «pings» | VetLaptop pings Records | `pings`: chips loop VetLaptop → ExamAP → SW1 → Records and back | = |
| «off» | ExamAP's radio off | ExamAP `off` 1 ("radio off" tag, cell dims); the sub types "ping -t 192.168.10.10, ExamAP radio off" | sub "ping -t Records; radio off" |
| «out» | a few replies time out | `pingFail`: three amber "timed out" chips stop at ExamAP | = |
| «moves→moves5» | the laptop moves to WaitingAP | `laptop.k` 0 → 1 (1.2 s): VetLaptop slides to the waiting spot along y 396 (clear of the LabStrip at 452); its link redraws to WaitingAP | along y 432 |
| «again» | the replies start again | the pings resume via WaitingAP (✓ on the first) | = |
| «same» | name, IP and gateway the same | a COLUMN of chips start-anchored at x 510 (motion N5): "SSID =" (510, 316), "IP 192.168.10.20 =" (510, 342), "gateway =" (510, 368) (the widest ends ≈ 698; the ping path to WaitingAP passes x ≈ 742) | two lines start-anchored at x 290: (290, 516) "SSID = · IP =" and (290, 552) "gateway =" |
| «BSSID» | a new BSSID | a fourth chip "BSSID ≠" (510, 394) with an amber outline | appended to line 2: "gateway = · BSSID ≠" |
| «six» | a new channel, six | a fifth chip "ch 1 → 6" (510, 420) (amber) | WaitingAP's ch pill pulses amber "ch 6" (no third line: the LabStrip is at 576) |
| «itself→self5» | you set up each AP by itself | fa4 and fa7 pulse in turn; each AP gets a small gear glyph | = |
| «autonomous→auto5» | an autonomous access point | line 1 "autonomous: set up one by one" start-anchored in the exam room's freed lower left (76, 380) (VetLaptop has left; motion N5) | the four chips leave for good; lower band line (40, 516) (phone N4) |
| «thirty→thirty5» | fine for 3, painful for 30 | line 2 "fine for 3, painful for 30" (76, 406) | a second line (40, 540) |
| «alternative→alt5» | next class shows the alternative | line 3 "(next class)" (76, 432) | after line 2; both lines stay to b6 «third» |

b6 SAY: "There's a third kind of service set: an independent BSS, or IBSS, where devices talk directly, with no access point at all. Its BSSID is a random one, made up by the first device. That's ad hoc mode, and it's coming up in a few minutes."
| cue | said | desktop | phone |
|---|---|---|---|
| «third» | a third kind | the LabStrip and chips leave; the map dims to 30% (ExamAP's radio back on); an opaque card (desktop x 560–900, y 110–290; phone x 24–516, y 470–640) | = |
| «independent» | an independent BSS, an IBSS | two laptops in the card with direct arcs between them, tag "IBSS" | = |
| «point» | no access point at all | a neutral ✕ on a ghost AP icon in the card | = |
| «random» | a random BSSID | a chip "BSSID: random (first device)" | = |
| «ad» | ad hoc mode | the card's title "ad hoc" | = |
| «minutes» | coming up in a few minutes | a small "→ network types" tag | = |
- Motion: b0 the SSID line, beacons and the probe; b1 the BSS hull; b2 the hover pop-up; b3 WaitingAP and the ESS hull; b4 the
  count and the doors; b5 the Lab 32 roaming run, then the autonomous tag; b6 the IBSS card. Longest quiet ≤ 12 words.
- Phone: ClinicAir `lab32` phone v2 (Shared drawings 3); the definitions in the lower band (b0–b4); the LabStrip at y 576;
  VetLaptop's chips at (290, 516 / 552) (36 pitch) once the definitions fade.
### 14 · multi — One access point, several names (`multi-ssid`, new; ApCell `radios: 2`, BssidGrid, AirtimeLane)
Set from frame 1: the tracker (dot 4 teaching). A dual-band ApCell (desktop (200, 270), name "one dual-band AP", `radios:
2`, tabs beside the icon; phone (110, 170), name "dual-band AP" (110, 208) (≈ 46–174, clear of the row head "2.4 GHz": phone N14), inside the 24-unit
margin) and its base chip slot (desktop (200, 360); phone (110, 240 / 266), two lines); the **BssidGrid** (NEW, np-2-3b.js) drawn empty: two
column heads (SSIDs) desktop at x 560 / 760, y 170; two row heads (radios) end-anchored at x 470, y 230 / 300; four cells
(mono 20) at (560 / 760, 230 / 300); a formula line at (660, 360). Phone: heads at x 320 / 450, y 150; row heads end-anchored
x 270, y 200 / 250; cells at (320 / 450, 200 / 250); formula centred (270, 404) on two lines if needed ("2 names × 2 radios" /
"= 4 BSSIDs", y 404 / 430). (v2, motion M17 / phone M11.)

b0 SAY: "One access point can also broadcast several network names at once, for example Staff and Guest. Each SSID on each radio gets its own BSSID: the access point takes its base MAC address and changes the last digits."
| cue | said | desktop | phone |
|---|---|---|---|
| «several» | several network names | the AP's arcs start | = |
| «Staff» | Staff | column head "Staff" | = |
| «Guest» | and Guest | column head "Guest" | = |
| «radio» | each SSID on each radio | row heads "2.4 GHz radio" and "5 GHz radio"; the ssid scene's "BSSID = one radio's network" idea extends: a small tag "one per SSID, per radio" under the grid (660, 330) | "2.4 GHz" / "5 GHz"; the tag at (270, 300) |
| «base» | its base MAC | the base chip types "base 00:1a:2b:3c:4d" | two lines "base" / "00:1a:2b:3c:4d" |
| «digits» | changes the last digits | the base chip's last pair slot glows "…:??" | = |

b1 SAY: "So a dual-band access point with two SSIDs has four BSSIDs: Staff and Guest on two point four, and Staff and Guest on five. Two names times two radios."
| cue | said | desktop | phone |
|---|---|---|---|
| «four» | four BSSIDs | the four cells type in turn (0.3 s apart): "…:10", "…:11", "…:18", "…:19" | = |
| «four#2→f24» | Staff and Guest on 2.4 | the 2.4 row glows | = |
| «five» | Staff and Guest on 5 | the 5 row glows | = |
| «times» | two names times two radios | the formula types "2 names × 2 radios = 4 BSSIDs" | = |

b2 SAY: "On the wired side, each SSID can map to its own VLAN, so staff and guest traffic stay apart. You'll build exactly that next class. But don't overdo the names: every SSID sends its own beacons, so five SSIDs on one channel waste noticeable airtime."
| cue | said | desktop | phone |
|---|---|---|---|
| «wired» | on the wired side | the AP's name and base chip fade (both were said in b0–b1), and so does the "one per SSID, per radio" tag; a cable line from the AP down to a switch glyph (200, 440) (motion N6) | the base chip and the tag fade; the cable starts under the base chip's place (110, 280) and runs to the switch (110, 330) |
| «VLAN» | each SSID maps to its own VLAN | two chips beside the switch, start-anchored (250, 430) "Staff → staff VLAN" and (250, 462) "Guest → guest VLAN", each with a short line from the switch (no arrow crosses the grid) | chips "staff VLAN" / "guest VLAN" (≈ 105 each) centred (320 / 450, 340): x 268–372 / 398–502 (phone N14), lines from each column's lower cell (y 262) down to them |
| «apart» | staff and guest stay apart | a neutral ✕ between the two VLAN chips | = |
| «next» | next class | a small "(next class)" tag | = |
| «beacons» | every SSID sends its own beacons | the cable, switch and VLAN chips fade to 0; the grid dims; an AirtimeLane draws at y 440–490 (x 120–840) with thin "beacon" slivers | lane y 470–510 (the formula has moved up to y 404) |
| «five» | five SSIDs on one channel | the slivers multiply ×5 and fill a visible chunk; a bracket "beacons" over them | = |
| «airtime» | waste noticeable airtime | the bracket's tag "airtime spent on names"; the remaining lane is labelled "left for data" | the two labels at y 540 |
- Motion: b0 the heads and the base chip; b1 the four cells and the formula; b2 the VLAN arrows and the beacon slivers.
  Longest quiet ≤ 12 words.
- Phone: the AP at the left (110, 170), the grid to its right; the VLAN chips at y 340; the formula at y 404; the beacon lane at
  y 470–510 with its labels at y 540.

### 15 · scan — Reading a scan (`scan-read`, new; ScanTable, Client, StoryGlyph)
Set from frame 1: the tracker (dot 4 teaching); the ScanTable frame (desktop x 120–900, header y 132, phone cards) with its
three headers "SSID", "BSSID", "Channel" at 100% and its four rows at 0. The derived columns "Band" and "AP" exist but are
empty. **Chip lane (v2, motion M16 / phone S16):** desktop y 100, the count chips start-anchored from x 300 ("2 names", "×3",
"? APs" → "2 APs", "1 ESSID") and the channel chip end-anchored at x 900; the bracket texts left of the table are only "AP 1"
/ "AP 2" (≈ 45 wide, end-anchored x 98). Phone: the chips on the header line from x 220 (y 112), one at a time; the "AP n"
value is the derived value on line 2 (no separate bracket tag), so line 1's right end is free for "1 ESSID" (b5).

b0 SAY: "Now let's read a real Wi-Fi scan, the way a survey app shows it. Four rows, and we'll go one column at a time."
| cue | said | desktop | phone |
|---|---|---|---|
| «scan» | a real Wi-Fi scan | the table's frame and title "survey app" glow | = |
| «Four» | four rows | the four rows type in, 0.3 s apart | the four two-line cards |
| «column» | one column at a time | the SSID column's band (colHi) glows | = |

b1 SAY: "Column one, the SSID. Brightwater-Staff on rows one, two and four, and Brightwater-Guest on row three. Two network names, and Brightwater-Staff appears three times."
| cue | said | desktop | phone |
|---|---|---|---|
| «one» | column one, the SSID | the SSID column glows | = |
| «Brightwater-Staff→staff1» | Brightwater-Staff on rows 1, 2, 4 | rows 1, 2 and 4 pulse in turn | = |
| «Brightwater-Guest→guest1» | Brightwater-Guest on row 3 | row 3 pulses | = |
| «names» | two network names | a chip "2 names" in the chip lane (300, 100) | (220, 112) |
| «three#2→three1b» | Staff appears three times | rows 1, 2 and 4 glow together; a "×3" chip after "2 names" | "×3" replaces "2 names" |

b2 (predict) SAY: "Here's my question: Brightwater-Staff shows up three times. How many access points is that?"
- predict `{ id: 'g2-aps', q: 'How many access points is that?', options: ['One', 'Two', 'Three'], answer: 1, reveal: 'Two:
  the first five pairs of the BSSIDs show two base addresses.' }`
| cue | said | desktop | phone |
|---|---|---|---|
| «question» | my question | the "×3" chip pulses | = |
| «many» | how many access points? | a "? APs" chip beside it | = |

b3 SAY: "Two. The BSSID column proves it. Let me show you the trick: look at the first five pairs of characters in each address. Three rows start zero zero, one a, two b, three c, four d: on most access points, that's one access point's base address. The fourth row starts zero zero, one a, two b, five e, six f: a second access point. If you went straight to the BSSIDs instead of counting names, you already have the habit a survey needs."
| cue | said | desktop | phone |
|---|---|---|---|
| «Two» | two | the "? APs" chip retypes "2 APs" | = |
| «BSSID» | the BSSID column | the BSSID column glows; the SSID column's glow leaves | = |
| «trick» | let me show you the trick | the BSSID column's first 14 characters pulse once | = |
| «pairs» | the first five pairs | `prefix` n 14 bands appear on all four BSSIDs | = |
| «Three→three3» | three rows start the same | rows 1–3 glow | = |
| «four» | 00:1a:2b:3c:4d | rows 1–3's prefixes glow; a bracket on their left "AP 1" (sfx tick) | the derived value "AP 1" on line 2 of cards 1–3 |
| «most» | on most access points | a small "(most APs)" tag after the BSSID header, start-anchored (460, 132) (motion N7a) | = |
| «base→base3» | one AP's base address | the prefix bands on rows 1–3 turn solid (one base) | = |
| «fourth→fourth3» | the fourth row | row 4 glows | = |
| «five#2→five3» | five e, six f | row 4's "5e:6f" glows (amber outline: it differs) | = |
| «second» | 00:1a:2b:5e:6f, a second AP | row 4's prefix glows; its bracket "AP 2" | "AP 2" on card 4's line 2 |
| «straight→str3» | straight to the BSSIDs | the BSSID column pulses | = |
| «counting→count3» | instead of counting names | the "2 names" and "×3" chips leave the lane (counting names: not the way; motion N7c), so "? APs" slides to the lane's start (300, 100) | = |
| «habit» | the habit a survey needs | the derived column "AP" fills "AP 1, AP 1, AP 1, AP 2" | the four line-2 values glow |

b4 SAY: "Now the channel column. The first access point has three BSSIDs. Staff on channel one, which is two point four. Staff on channel forty-four, a five gigahertz channel. And Guest on channel one again. Guest is only on two point four here, so it's three BSSIDs, not the four it would have with both names on both radios. Only the last pair changes: the two point four names end one zero and one one, and this vendor starts its five gigahertz radio at one eight. Vendors number them differently, so don't memorize that part."
| cue | said | desktop | phone |
|---|---|---|---|
| «channel» | the channel column | the Channel column glows | = |
| «three» | AP 1 has three BSSIDs | rows 1–3 glow | = |
| «four→four4» | Staff on channel 1: 2.4 | the derived "Band" cell of row 1 types "2.4" | line 2's value becomes "2.4 · AP 1" |
| «forty-four» | channel 44: a 5 GHz channel | row 2's Band "5" | "5 · AP 1" |
| «again» | Guest on channel 1 again | row 3's Band "2.4" | "2.4 · AP 1" |
| «only» | Guest only on 2.4 | row 3's Band "2.4" glows | = |
| «three#2→three4b» | so it's three BSSIDs | a chip "AP 1: 3 BSSIDs" under the ghost row's place (140, 430) | chip lane (220, 112), replacing "2 APs" |
| «both» | not four: Guest isn't on both radios | the ghost row "Guest · 5 GHz: not broadcast" draws dashed | phone ghost row y 586 / 612 |
| «last→last4» | only the last pair changes | `suffix` n 2 bands on rows 1–3 | = |
| «zero→zero4» | the 2.4 names end one zero, one one | rows 1 and 3's last pairs ring ("10" / "11") | = |
| «vendor→vendor4» | this vendor starts 5 GHz at one eight | row 2's BSSID glows | = |
| «eight» | at one eight | row 2's last pair ("18") rings; a small "5 GHz radio: :18 up" tag (desktop (700, 210), between rows 1 and 2: motion N7b) | (40, 346), between cards 2 and 3 |
| «differently→diff4» | vendors number them differently | the three last pairs ring together | = |
| «memorize→mem4» | don't memorize that part | the "18" tag fades with a "(vendor detail)" note | = |

b5 SAY: "And the second access point is on channel six, so the two access points' two point four radios, on one and six, don't overlap. So Brightwater-Staff is one ESSID, spread across two access points and three BSSIDs."
| cue | said | desktop | phone |
|---|---|---|---|
| «second→sec5» | the second AP | row 4's "AP 2" bracket redraws (0.4 s) and a chip "AP 2" slides into the lane after "2 APs" (start-anchored (400, 100)) | = |
| «six» | AP 2 on channel 6 | row 4's Band "2.4" | "2.4 · AP 2" |
| «radios→radios5» | the two APs' 2.4 radios | rows 1 and 4's Band cells glow | = |
| «overlap» | 1 and 6 don't overlap | the chip "ch 1 · ch 6: 5 apart ✓" in the chip lane, end-anchored (900, 100) | (220, 112), replacing the lane's chip |
| «ESSID» | Brightwater-Staff is one ESSID | rows 1, 2 and 4's SSID cells glow together; a chip "1 ESSID" in the chip lane after "AP 2" (start-anchored (480, 100); the lane then reads "2 APs · AP 2 · 1 ESSID", ending ≈ 590, clear of the channel chip end-anchored at 900) | "1 ESSID" on line 1 of cards 1, 2 and 4 for 2.5 s |
| «BSSIDs» | two APs, three BSSIDs | a summary chip under the table "Brightwater-Staff: 1 ESSID · 2 APs · 3 BSSIDs" (480, 470) | two lines at y 586 / 612, replacing the ghost row |

b6 SAY: "Now the mistake people make: hiding the SSID isn't security. An access point can leave its name out of its beacons, but devices still send the name when they connect, so anyone with a capture tool sees it."
| cue | said | desktop | phone |
|---|---|---|---|
| «mistake» | the mistake people make | the table dims to 30%; an opaque card (desktop x 160–800, y 150–440; phone x 24–516, y 150–470) | = |
| «hiding» | hiding the SSID | an AP glyph sends a beacon chip with its name blanked "(hidden)" | = |
| «security→sec6» | isn't security | a neutral "≠ security" tag | = |
| «beacons→bea6» | out of its beacons | the beacon chip repeats, name still blank | = |
| «connect» | devices send the name when they connect | a phone sends a chip "join: Brightwater-Staff" to the AP | = |
| «capture» | a capture tool sees it | a magnifier glyph (StoryGlyph `magnifier`) reads the chip; the name glows | = |

b7 SAY: "Worse, a hidden network makes phones call out its name everywhere they go, in their probe requests, even far from the office, because the access point no longer announces it. Use real encryption and logins instead: that's next class. That's decision four: the network's name."
| cue | said | desktop | phone |
|---|---|---|---|
| «Worse→worse7» | worse | the AP dims; the phone glows | = |
| «everywhere» | phones call out the name everywhere | the phone walks right (0.8 s) to a café glyph; "Brightwater-Staff?" chips leave it (probe) | = |
| «probe» | in their probe requests | the chips' tag "probe request" | = |
| «office» | far from the office | a "far from the office" tag at the café | = |
| «encryption» | real encryption and logins | a padlock chip "encryption + logins → next class" | = |
| «decision» | decision four | the tracker's dot 4 fills ✓ (pill "The network's name") (sfx tick); the card leaves | dot 4 ✓; the pill in the lane 2.5 s |

b8 (exam pin) SAY: "On the exam: the SSID is the name. A BSSID identifies one access point radio serving one network name, with a MAC-style address. An ESSID is one name across many access points. Roaming keeps the ESSID and changes the BSSID. And hiding the SSID protects nothing."
- pin `{ type: 'exam' }`; the card shows the narration minus "On the exam:".
- Motion: b0–b1 the rows and the SSID column; b3 the BSSID prefixes and brackets; b4 the Band column and the ghost row; b5 the
  ESSID bracket and summary; b6–b7 the hidden-SSID card. Longest quiet ≤ 12 words.
- Phone: the ScanTable two-line cards (y 186 + 100 n); the derived values end-anchored at x 500 on line 2 (≤ 12 characters);
  the ghost row at y 586 / 612, replaced by the two-line summary in b5; the hidden-SSID card y 150–470.

### 16 · types — Infrastructure and ad hoc (`net-types`, new; TypeView, ApCell, Client)
Set from frame 1: the tracker (dots 1–4 ✓); four empty type slots across the stage's top (desktop x 120 / 330 / 540 / 750,
y 100, each 190 wide, numbered "1 ·" … "4 ·"; phone a 2 × 2 grid x 40 / 280, y 96 / 126); the **TypeView** (NEW,
np-2-3c.js) below them with two panel slots, desktop left x 60–460, y 150–500 and right x 500–900; phone top y 170–400 and
bottom y 410–640, each x 24–516: **each panel's outline draws on its own word** (b1 «Infrastructure», b2 «Ad»; v2, motion
S24), so the panels are not empty frames during b0.

b0 SAY: "Decision five: how devices connect. The objective lists four ways to arrange wireless devices, and they differ in two things: who talks to whom, and how the wireless side reaches the wired network."
| cue | said | desktop | phone |
|---|---|---|---|
| «five→dec16» | decision five | the tracker's dot 5 becomes the teaching dot, pill "How devices connect" | dot 5 rings; the pill in the lane 2.5 s |
| «four» | four ways | the four slots type: "Infrastructure", "Ad hoc", "Point to point", "Mesh" (0.25 s apart) | = |
| «things» | they differ in two things | two question tags under the slots "who talks to whom?" (desktop (300, 136)) and "how does it reach the wire?" (660, 136) | both chips centred in the still-empty top half, (270, 240) and (270, 280); they fade on b1 «Infrastructure» (they return as mesh b4's question card) |
| «whom» | who talks to whom | the first tag glows | = |
| «wired» | how it reaches the wired network | the second tag glows | = |

b1 SAY: "Infrastructure mode is normal Wi-Fi. Every device talks only to an access point, and the access point connects to the wired network. Even two laptops in the same room send their frames through the access point. One access point is a BSS, and several with one name are an ESS. Almost every office and home works this way."
| cue | said | desktop | phone |
|---|---|---|---|
| «Infrastructure» | infrastructure mode | slot 1 glows; the left panel's outline draws and fills: an ApCell (260, 250) with its cable running up to a switch glyph at (260, 170) | top panel: AP (270, 240), switch (270, 190) |
| «only» | devices talk only to an AP | three unnamed clients (`nameO` 0): laptops (140, 410) and (380, 410), a phone (400, 300), with air links to the AP | laptops (120 / 270, 360), phone (420, 300) |
| «wired» | the AP connects to the wired network | the cable pulses up to the switch | = |
| «Even» | even two laptops in one room | a frame chip goes laptop 1 → AP (0.7 s) and HOLDS at the AP (v2, motion M18) | = |
| «room→room1» | in the same room | a dashed "one room" outline round the two laptops only (x 90–430, y 370–450) | (x 70–320, y 330–392) |
| «through→thr1» | through the access point | the chip rings at the AP and continues to laptop 2 (0.7 s) | = |
| «BSS» | one AP is a BSS | a small "BSS" hull round the panel's AP + clients | = |
| «ESS» | several with one name are an ESS | a tag "+ more APs, one name = ESS" at the panel's bottom (260, 486) | "more APs = ESS" start-anchored right of the switch (300, 196) |
| «office» | almost every office and home | the panel's tag "normal Wi-Fi" | start-anchored left of the switch (40, 196) |

b2 SAY: "Ad hoc means devices talk directly to each other, with no access point: that's the IBSS from earlier. It's quick to set up, say to move a file between two laptops in a field. But there's no central control, no wired connection unless one device shares its own, and the security options are weak."
| cue | said | desktop | phone |
|---|---|---|---|
| «Ad» | ad hoc | slot 2 glows; the right panel's outline draws and fills: two laptops (600 / 800, 330) | bottom panel, laptops (150 / 390, 520) |
| «directly» | talk directly | direct arcs between the two laptops | = |
| «IBSS» | the IBSS from earlier | a tag "IBSS" over them | "IBSS" centred (270, 478), above the laptops (laptop tops ≈ 503) (v2.1, phone note) |
| «file» | move a file between two laptops | a file chip moves laptop → laptop (0.7 s) | = |
| «field» | in a field | a grass line under them | = |
| «control» | no central control | a neutral ✕ tag "no central control" (700, 420) | start-anchored (40, 452), the panel's first line (v2.1, phone note) |
| «shares» | no wired connection unless one shares its own | a ghost cable from one laptop, dashed "only if a laptop shares" | the ghost cable runs down from the left laptop; its tag "only if a laptop shares" start-anchored (40, 580) (v2.1, phone note) |
| «weak» | weak security options | a dim padlock "weak security" | end-anchored (500, 580), opposite the shares tag (v2.1, phone note) |

b3 SAY: "Wi-Fi Direct, which printers and phone screen sharing use, also links devices without a separate access point, but one device quietly plays the access point role. On a business network, an unexpected ad hoc network is usually a sign of a misconfigured device."
| cue | said | desktop | phone |
|---|---|---|---|
| «Direct» | Wi-Fi Direct | the right panel's laptops slide up; a printer glyph and a phone appear under them (620 / 780, 450) | b2's tags ("IBSS", "no central control", "only if a laptop shares", "weak security") and the ghost cable fade; the laptops slide up to y 470; printer and phone at (150 / 390, 560) (v2.1, phone note) |
| «printers» | printers and screen sharing | the printer glows; a link draws printer ↔ phone | = |
| «separate» | without a separate AP | a neutral ✕ on a ghost AP between them | the ghost AP between them at (270, 560) (v2.1, phone note) |
| «role» | one device plays the AP role | the phone gets a small AP badge "acts as AP" | "acts as AP" end-anchored (500, 600), under the phone (v2.1, phone note) |
| «business» | on a business network | the left panel's AP glows | = |
| «unexpected» | an unexpected ad hoc network | an amber "?" pill on the right panel | the amber "?" pill end-anchored (500, 440), the panel's top-right (v2.1, phone note) |
| «misconfigured» | a misconfigured device | a tag "check for a misconfigured device" | start-anchored (40, 632) (≈ 330 wide, ends ≈ 370) (v2.1, phone note) |
- Motion: b0 the slots and the two questions; b1 the infrastructure panel (clients, a frame through the AP); b2 the ad hoc
  panel (file, tags); b3 Wi-Fi Direct and the amber "?". Longest quiet ≤ 12 words.
- Phone: the two panels stacked (top / bottom); the slot grid at y 96 / 126 under the tracker's dots.

### 17 · bridge — Point to point (`net-bridge`, new; BridgeView, StoryGlyph, Glyph `dish`)
Set from frame 1: the tracker; the four type slots from types (slot 3 about to glow); the **BridgeView** (NEW,
np-2-3c.js): the clinic on the left (a building outline x 60–330, y 200–440, name "clinic" (76, 226)) and an empty plot on
the right (x 630–900) with a road between (StoryGlyph `street` band, x 360–600, y 380–440). Phone: clinic x 24–230, y
200–420; plot x 310–516; road x 240–300 (a vertical strip) with its glyph at (270, 300).

b0 SAY: "Point to point joins exactly two places with one wireless link, usually two buildings, when running cable or fiber isn't possible: a road, a river, or a rented building in between."
| cue | said | desktop | phone |
|---|---|---|---|
| «Point» | point to point | slot 3 glows | = |
| «two» | exactly two places | the right building outline draws (x 630–900, y 200–440) | x 310–516 |
| «buildings» | usually two buildings | both buildings glow | = |
| «cable» | cable or fiber isn't possible | a cable line across the road with a neutral ✕ | = |
| «road» | a road | the road glyph pulses | = |
| «river» | a river | a small river glyph beside it (480, 470) | (270, 450) |
| «rented» | a rented building in between | a small building glyph between them, tag "someone else's" (480, 160) | (270, 170) |

b1 SAY: "Each end has a directional antenna aimed at the other: one that focuses its signal one way, more on those in a few minutes. The pair acts as a bridge: the two networks become one. With a clear line of sight, links of several kilometers are common."
| cue | said | desktop | phone |
|---|---|---|---|
| «directional» | a directional antenna at each end | a dish glyph on each roof (330, 200) / (630, 200); the river and the middle building leave | (230, 200) / (310, 200) |
| «aimed» | aimed at the other | the dishes turn to face each other; a narrow beam draws between them (0.6 s) | = |
| «focuses» | one that focuses its signal one way | each dish gets a short one-way wedge in front of it | = |
| «minutes» | more in a few minutes | a small "→ antennas" tag (480, 160) | (270, 170) |
| «bridge» | the pair acts as a bridge | the "→ antennas" tag fades (motion N9); a tag "bridge" over the beam (480, 170) | (270, 180) |
| «one#3→one1b» | the two networks become one | a dashed hull joins both buildings: "one network" | = |
| «sight» | a clear line of sight | a dashed line-of-sight line under the beam; tag "line of sight" UNDER the road (480, 470) (v2, motion: its own lane, away from the km chip) | one line under the buildings "line of sight · several km" (270, 460), first half |
| «kilometers» | several kilometers | a distance chip "several km possible" over the beam (480, 236) | the line finishes "· several km" |

b2 SAY: "Brightwater's case: if it rents the office across the road, a point-to-point bridge with two directional antennas joins it to the clinic, without a cable. A variation is point to multipoint: one central antenna serving several remote sites."
| cue | said | desktop | phone |
|---|---|---|---|
| «rents» | rents the office across the road | the right building's name types "rented office" | = |
| «point-to-point→p2p2» | a point-to-point bridge | the beam pulses; a frame chip crosses it (0.8 s) | = |
| «joins→joins2» | joins it to the clinic | a "one network" hull joins the two buildings again | = |
| «cable» | without a cable | the ✕'d cable line fades | = |
| «multipoint» | point to multipoint | the stage clears to a small sketch: one central antenna (480, 300) with three beams to three site boxes (260 / 480 / 700, 160) | central (270, 400), sites (110 / 270 / 430, 220) |
| «sites» | several remote sites | the three site boxes glow in turn | = |
- Motion: b0 the two places and what's in between; b1 the dishes and beam; b2 the rented office and the multipoint sketch.
  Longest quiet ≤ 12 words.
- Phone: the two buildings side by side (x 24–230 / 310–516), the road as a narrow strip between; the multipoint sketch
  vertical (sites at the top, the centre under them).

### 18 · mesh — Mesh (`net-mesh`, new; KennelYard, ApCell, Client, np-1-6 Link)
Set from frame 1: the tracker; the four type slots (slot 4 about to glow); the **KennelYard** (NEW, np-2-3c.js) drawn with
its set: the annex building (desktop x 60–300, y 200–446, name "annex" (76, 226)) with its fiber line from off-frame left, and
an open yard (x 330–900, y 200–446, dashed boundary, name "kennel yard" (346, 226)); no APs yet. **v2 (motion / phone S21):
the KennelYard is at 0 during b0–b2** (the generic mesh sketch is drawn on an empty stage, so its "root" never reads as
Brightwater's) and dissolves in on b3 «Brightwater's». Phone: annex x 24–200, y 180–420; yard x 220–516, y 180–520 (two pole
spots at (300, 300) and (440, 420)).

b0 SAY: "Mesh is the fourth. Instead of each access point needing a cable, mesh access points connect to each other over the air. Only one or a few, the root access points, are cabled to the network. The others relay traffic, hop by hop, toward a root."
| cue | said | desktop | phone |
|---|---|---|---|
| «Mesh» | mesh, the fourth | slot 4 glows | = |
| «cable» | instead of each AP needing a cable | three APs appear in a row (desktop a generic sketch over the yard: (200, 320), (450, 320), (700, 320)) with dashed ghost cables that fade | (100, 300), (270, 300), (440, 300) |
| «air» | connect over the air | arcs between neighbouring APs | = |
| «root» | the root APs, cabled | the first AP gets a solid cable down + a "root (cabled)" tag | = |
| «relay» | the others relay traffic | the other two get "mesh AP" tags | = |
| «hop» | hop by hop toward a root | a frame chip hops AP 3 → AP 2 → root (0.7 s each) | = |

b1 SAY: "If one mesh access point fails, the others find another path. That's the self-healing part of a wireless mesh. The cost: every wireless hop uses airtime again, so throughput falls with each hop, and latency rises."
| cue | said | desktop | phone |
|---|---|---|---|
| «fails» | one mesh AP fails | a fourth AP appears under the row (450, 440); the middle AP goes dark with a red ✕ (sfx buzz) | (270, 420) |
| «path» | the others find another path | the frame chip reroutes AP 3 → AP 4 → root | = |
| «self-healing→selfhealing1» | self-healing | a tag "self-healing" | = |
| «cost» | the cost | the failure example ends: the fourth AP and the reroute fade and the row returns as it was (no "recovery" is claimed); a throughput bar appears under each AP | = |
| «airtime» | every hop uses airtime again | each hop's arc pulses as the chip crosses it | = |
| «falls» | throughput falls with each hop | the bars shrink step by step from the root outward, tag "slower each hop" (no numbers) | = |
| «rises» | and latency rises | a small stopwatch glyph by the last AP grows | = |

b2 SAY: "Mesh suits places where cabling is hard: warehouses, outdoor areas, older buildings, and the mesh kits people buy for their homes."
| cue | said | desktop | phone |
|---|---|---|---|
| «hard» | where cabling is hard | the sketch dims to 30%; four small place glyphs in a row at the stage's bottom (y 420) | (y 600) |
| «warehouses» | warehouses | glyph 1 pops | = |
| «outdoor» | outdoor areas | glyph 2 | = |
| «older» | older buildings | glyph 3 | = |
| «homes» | home mesh kits | glyph 4 | = |

b3 SAY: "Here's Brightwater's. The vets want Wi-Fi in the outdoor kennel yard, so staff can update records from tablets. The annex already has fiber from chapter one point five's lab, but digging a trench for a cable to the yard isn't allowed. So two mesh access points on the yard's light poles relay to a root access point, cabled in the annex."
| cue | said | desktop | phone |
|---|---|---|---|
| «Brightwater's» | Brightwater's case | the sketch and place glyphs go to 0; the KennelYard set dissolves in | = |
| «yard» | the outdoor kennel yard | the yard's boundary glows | = |
| «tablets» | staff update records from tablets | a tablet (Client) in the yard (820, 400) | (360, 480), clear of pole 2 |
| «fiber» | the annex already has fiber | the fiber line glows with its label on two lines inside the annex "fiber" / "ch 1.5 · Lab 14" (76, 410 / 434) | = (40, 380 / 404) |
| «trench» | digging a trench to the yard | a dashed trench line draws from the annex to the yard | = |
| «allowed→allowed3» | isn't allowed | the trench line gets a neutral ✕ "no trench" | = |
| «poles» | two mesh APs on light poles | two pole glyphs with mesh APs (desktop (520, 300), (740, 360)) | (300, 300), (440, 420) |
| «root» | relay to a root AP | a root AP inside the annex (200, 300), tag "root"; arcs pole 2 → pole 1 → root; the tablet's frame starts its hops pole 2 → pole 1 → root (0.7 s each) | (110, 300) |
| «cabled» | cabled in the annex | the root's cable to the fiber line glows as the frame arrives | = |

b4 SAY: "Four types, then, and two questions tell them apart. Does everything go through an access point? Infrastructure, yes; ad hoc, no. Is the job linking two sites, or covering an area without cables? Point to point links two sites; mesh covers the area. That's decision five: how devices connect."
| cue | said | desktop | phone |
|---|---|---|---|
| «types» | four types | the yard dims to 30%; the four slots glow together | = |
| «questions» | two questions | an opaque two-row card under the slots (desktop x 120–840, y 150–260) with two empty question lines | opaque card (x 24–516, y 160–300): q1 at 188, its answers 216, q2 252, its answers 280 |
| «through» | does everything go through an AP? | line 1 types the question | = |
| «yes» | infrastructure yes | slot 1 gets a second line under it (y 126) "✓ through an AP" | the card's answer line 1 types "Infrastructure ✓" |
| «no» | ad hoc no | slot 2's second line "✕ no AP" (neutral) | it finishes "· Ad hoc ✕ (no AP)" |
| «sites» | linking two sites | line 2 types its first half "linking two sites" | = |
| «covering→cov4» | or covering an area | line 2 finishes "… or covering an area?" | = |
| «links→links4» | point to point links two sites | slot 3's second line "two sites" | answer line 2 types "P2P: two sites" |
| «covers» | mesh covers the area | slot 4's second line "covers an area" | it finishes "· Mesh: an area" |
| «decision» | decision five | the tracker's dot 5 fills ✓ (pill "How devices connect") (sfx tick) | dot 5 ✓; the pill in the lane 2.5 s (the slot grid at y 96 / 126 is clear of it) |
- Motion: b0 the generic mesh with its hops; b1 the failure, reroute, the shrinking bars; b2 four place glyphs; b3 the kennel
  yard built on its words; b4 the two-question card and the slots' answers. Longest quiet ≤ 12 words.
- Phone: the generic mesh row at y 300 (b0–b1) with bars at y 350 and the fourth AP at (270, 420); the kennel yard in two
  columns (annex left, yard right); the two-question card y 160–300 over the dimmed yard.

### 19 · antennas — Shaping the signal (`ant-shape`, new; Pattern, Doughnut, Glyph)
Set from frame 1: the tracker (dots 1–5 ✓); the **Pattern** (NEW, np-2-3c.js) drawn as a TOP view: an AP icon at the stage's
centre (desktop (480, 290) in b0, sliding to (300, 290) on b1 «decibel», 0.6 s, so the right half is never empty while it is
the only picture; phone (270, 260)) with a dashed reference circle around it (r 150 desktop / 120 phone) at 30%, no label.
**v2 (lead decision 5, motion's Pattern risk): the Pattern is FIVE PRECOMPUTED SHAPES that cross-fade (0.6 s), not a live
morph:** `circle` (omni, 360°), `lobe` (a one-way teardrop with the AP at its back end, pointing right: SME S10, "more energy
one way" really one way), `fan` (patch, ≈ 75° drawn, labelled "60–90°"), `beam` (Yagi, ≈ 30° drawn, "20–40°"), `pencil`
(dish, ≈ 8°, runs off the frame's right edge); each shape has the same hatched area ("same energy"), the AP never moves
during a cross-fade, and each shape's label sits in its own lane (desktop above the shape's far end, y 170; phone y 150).
Props: `shape`, `prev`, `p` (the cross-fade), `label`, `labelO`, `angleArc { text, o }`, `hatch`. The **Doughnut** (NEW,
np-2-3c.js): the side view, an antenna stick with two lobes either side, desktop at (740, 300), lobes rx 140 ry 70 (flattened
rx 180 ry 40: inside the 24-unit margin); phone in the lower band (centre (270, 520), rx 120 ry 50, flattened rx 170 ry 34).

b0 SAY: "Decision six: where the signal goes. Here's the part people get wrong about antennas: an antenna doesn't create power. It shapes where the radio energy goes. Send more energy one way, and less goes everywhere else."
| cue | said | desktop | phone |
|---|---|---|---|
| «six→dec19» | decision six | the tracker's dot 6 becomes the teaching dot, pill "Where the signal goes" | dot 6 rings; the pill in the lane 2.5 s |
| «wrong» | people get it wrong | a chip "antenna = more power?" (40, 100) | (40, 100) |
| «create» | doesn't create power | the chip gets a neutral ✕ | = |
| «shapes» | it shapes the energy | the reference circle becomes a solid pattern at 100% | = |
| «one» | more energy one way | the circle cross-fades to the `lobe` (the AP at its back end, the lobe pointing right; same hatched area) | = |
| «less» | less everywhere else | the space behind and beside the lobe pulses; tag "less here" behind the AP | = |

b1 SAY: "The amount of focusing is the antenna's gain, measured in dBi. A decibel compares two strengths on a scale where adding numbers multiplies the power. Here's how I keep it straight: plus three decibels is about double, and plus ten is ten times. The i is for isotropic: an imaginary antenna that sends equally in every direction, which is what gain is compared with."
| cue | said | desktop | phone |
|---|---|---|---|
| «gain» | the antenna's gain | a tag "gain = how focused" (the lobe's long axis gets a bracket) | = |
| «dBi» | measured in dBi | the tag finishes "… (dBi)" | = |
| «decibel» | a decibel compares two strengths | the AP and its lobe slide to (300, 290); two HORIZONTAL bars from x 600 at y 430 and 466, below the lobe (which reaches ≈ x 700 at y 290; motion N11) | two bars from x 40 at y 470 / 500 |
| «multiplies» | adding multiplies | a tag between them "+ dB = ×" | = |
| «straight→str1» | how I keep it straight | the tag glows | = |
| «double» | plus three is about double | bar 2 grows to 2× bar 1; "+3 dB ≈ ×2" | = |
| «ten» | plus ten is ten times | bar 2 grows to 10× and runs off the RIGHT edge ("not to scale"); "+10 dB = ×10" | = |
| «isotropic» | isotropic | the bars leave; a dashed sphere outline around the AP "isotropic: same everywhere" | = |
| «equally→eq1» | sends equally in every direction | the sphere outline pulses evenly all round | = |
| «compared» | what gain is compared with | the lobe's bracket and the sphere glow together: "gain vs isotropic" | = |

b2 SAY: "Omnidirectional antennas send in every horizontal direction, in a doughnut shape around the antenna. The small sticks on a home router, and the built-in antennas of most ceiling access points, are omnidirectional. They suit an access point in the middle of the area it serves."
| cue | said | desktop | phone |
|---|---|---|---|
| «Omnidirectional» | omnidirectional | the lobe cross-fades back to the `circle`, "360°" | = |
| «horizontal» | every horizontal direction | small arrows round the circle (8, outward) | = |
| «doughnut» | a doughnut shape | the Doughnut side view draws in the right column, label "side view" | lower band |
| «sticks» | the sticks on a home router | a home-router glyph with two sticks under the side view (640, 430) | (150, 610) |
| «ceiling» | ceiling APs | a ceiling-AP glyph (820, 430) | (390, 610) |
| «middle» | in the middle of the area | the top view gets a room outline round the circle, the AP at its centre ✓ | = |

b3 SAY: "A higher-gain omni antenna flattens the doughnut. It reaches farther sideways, but covers less above and below, so the floor below, or the desk right under the access point, can end up weaker."
| cue | said | desktop | phone |
|---|---|---|---|
| «higher-gain→highergain3» | a higher-gain omni | the side view's tag "higher gain" | = |
| «flattens» | flattens the doughnut | the lobes cross-fade to the flattened pair (rx 180, ry 40) | (rx 170, ry 34) |
| «sideways» | farther sideways | a "farther" arrow inside each flattened lobe's tip (the lobes reach x 560–920) | = |
| «below» | less above and below | the space above and below the lobes shades; tag "less above / below" | = |
| «desk» | the desk right under the AP | a desk glyph under the antenna; it dims (amber "weaker") | = |

b4 SAY: "Directional antennas focus the signal in one direction. A patch or panel antenna makes a wide fan, often sixty to ninety degrees across. A Yagi makes a narrower beam, often twenty to forty degrees. And a parabolic dish, or a grid, which is a dish made of open wire mesh, makes a very narrow, very strong beam, for links between buildings kilometers apart. Don't memorize the exact angles; remember the order: patch wide, Yagi narrower, dish narrowest."
| cue | said | desktop | phone |
|---|---|---|---|
| «Directional» | directional antennas | the side view and glyphs leave; the top view's circle fades to the reference | = |
| «patch» | a patch or panel antenna | the circle cross-fades to the `fan` "patch / panel" | = |
| «ninety» | 60 to 90 degrees | an angle arc on the fan "60–90°" | = |
| «Yagi» | a Yagi | the fan cross-fades to the `beam` "Yagi" (longer reach, same hatched area) | = |
| «forty» | 20 to 40 degrees | its arc "20–40°" | = |
| «dish» | a parabolic dish, or a grid | the beam cross-fades to the `pencil` "dish / grid", running off the frame's right edge | = |
| «mesh→mesh4» | a dish made of open wire mesh | a small grid-dish glyph beside the label | = |
| «strong» | very narrow, very strong | the pencil glows | = |
| «kilometers» | links kilometers apart | a tag at the edge "→ km away" | = |
| «order→ord4» | remember the order | three small shape icons line up under the AP (desktop (300 / 420 / 540, 470)) "wide → narrower → narrowest" | (110 / 270 / 430, 470) |

b5 SAY: "So how do you choose? Ask where the users are, relative to the access point. Users all around it: omnidirectional. Users in one direction, like a long hallway or one side of a warehouse, or one distant receiver, like another building: directional."
| cue | said | desktop | phone |
|---|---|---|---|
| «choose» | how do you choose? | the pencil and order icons fade; three small decision rows in the right column (x 560–920, y 160 / 260 / 360) | three rows in the top view's space (y 200 / 290 / 380) |
| «users» | where the users are | a question chip "where are the users?" over the rows | (270, 130) |
| «around» | all around: omni | row 1: users round a circle → "omni" | = |
| «hallway» | a long hallway | row 2: a hallway with users at one end → "directional" | = |
| «warehouse» | one side of a warehouse | row 2's tag adds "or one side" | = |
| «building» | a distant building | row 3: a far building → "directional" | = |
| «directional→dir5» | directional | rows 2 and 3's "directional" glow | = |

b6 SAY: "Directional antennas also keep the signal out of places it shouldn't go, like the parking lot. That cuts interference and eavesdropping, though it never replaces encryption."
| cue | said | desktop | phone |
|---|---|---|---|
| «keep» | keep the signal out | the rows leave; a fan pattern from an AP on a wall, a parking lot outline just outside the fan's edge | = |
| «parking» | the parking lot | the lot's outline gets a neutral ✕ "no signal here" | = |
| «eavesdropping» | cuts interference and eavesdropping | a person glyph in the lot with ✕ on its ear | = |
| «encryption» | never replaces encryption | a padlock chip "still encrypt" | = |
- Motion: b0 the circle cross-fading to the lobe; b1 the slide, the gain tag, the dB bars, the sphere; b2 the doughnut; b3 its
  flattening; b4 fan → beam → pencil, one cross-fade per word, and the order icons; b5 the three choice rows; b6 the parking
  lot. Longest quiet ≤ 12 words.
- Phone: the top view in the upper half (AP at (270, 260)); the side view and bars in the lower band (y 440–640); the choice
  rows in the top view's space once the pattern has faded (b5).

### 20 · placements — Three placements (`ant-place`, new; Placements, Polarity)
Set from frame 1: the tracker; the **Placements** (NEW, np-2-3c.js): three panel frames, desktop x 60–330 / 345–615 /
630–900, y 120–400, titled "waiting room", "kennel corridor", "office across the road" (19 / 800) at 0 until their words;
phone three stacked rows x 24–516, y 110–260 / 270–430 / 440–600 (the tracker's pill uses the lane, so y 110 is clear). The
lower band (desktop y 404–512) is empty. The corridor sits INSIDE panel 2 with room behind the AP (desktop x 400–600, y
240–280, AP at x 400; phone x 120–500, AP at x 120), so the omni ghost's wasted part stays visible (motion S23 / phone M13).

b0 SAY: "Three placements at Brightwater. The waiting room, with the access point on the ceiling in the middle: omnidirectional."
| cue | said | desktop | phone |
|---|---|---|---|
| «Three» | three placements | the three frames draw (0.25 s apart) | = |
| «waiting» | the waiting room | panel 1's title; a room outline with an AP at its centre | = |
| «ceiling» | on the ceiling in the middle | the AP glows | = |
| «omnidirectional→omni0» | omnidirectional | a circle pattern round it ✓ | = |

b1 (predict) SAY: "Now the kennel corridor: forty meters long, three meters wide, and the access point has to sit at one end. Which antenna would you pick?"
- predict `{ id: 'g3-corridor', q: 'Which antenna would you pick?', options: ['Omnidirectional', 'A patch antenna pointed down
  the corridor', 'A dish'], answer: 1, reveal: 'A patch (or a Yagi), pointed down the corridor.' }`
| cue | said | desktop | phone |
|---|---|---|---|
| «corridor» | the kennel corridor | panel 2's title; a long thin corridor (x 400–600, y 240–280) | (x 120–500, y 330–360); row 2's title end-anchored (500, 294), clear of the omni ghost (phone N17) |
| «long» | forty meters long | a dimension tag "40 m" along it | = |
| «wide→wide1» | three meters wide | a tag "3 m" across it | "3 m" end-anchored just inside the corridor's right end (492, 352) |
| «end» | the AP at one end | an AP at the left end | = |
| «pick» | which antenna? | a "?" at the AP | = |

b2 SAY: "A patch antenna, pointed down the corridor. An omnidirectional one would send most of its energy into the walls behind and beside it. A Yagi would also work. If your first thought was where the users are, you asked the question that picks every antenna."
| cue | said | desktop | phone |
|---|---|---|---|
| «patch» | a patch antenna | a fan pattern from the AP down the corridor ✓ | = |
| «omnidirectional» | an omni one | a ghost circle at the AP (r 50; phone r 60) | = |
| «most» | most of its energy into the walls | everything of the ghost circle outside the corridor shades amber "wasted"; only the strip inside the corridor stays clear (SME S6) | = |
| «Yagi» | a Yagi would also work | a narrow dashed beam "Yagi ✓" under the fan | = |
| «users» | asked where the users are | the corridor's length glows (the users are all along it) | = |
| «antenna#2→ant2» | picks every antenna | panel 1's circle and panel 2's fan glow in turn | = |

b3 SAY: "And the rented office across the road: two parabolic or grid antennas, one on each building, aimed at each other, for the point-to-point bridge."
| cue | said | desktop | phone |
|---|---|---|---|
| «office» | the office across the road | panel 3's title; two buildings with a road between | = |
| «parabolic» | two parabolic or grid antennas | a dish on each roof | = |
| «aimed» | aimed at each other | the dishes face each other; a pencil beam joins them | = |
| «bridge» | the point-to-point bridge | a tag "bridge" | = |

b4 SAY: "Two practical points. Polarization: the antennas at the two ends of a link must be oriented the same way, both vertical, say. Turn one sideways, and the signal drops sharply, even though both are aimed perfectly."
| cue | said | desktop | phone |
|---|---|---|---|
| «points» | two practical points | the panels dim to 40%; the **Polarity** (local, opaque) card in the lower band (desktop x 160–800, y 404–512; phone the middle, y 270–430 over panel 2) | = |
| «Polarization» | polarization | two antenna sticks facing each other "polarization" | = |
| «ends→ends4» | the two ends of a link | the two sticks glow, one at each end | = |
| «same» | oriented the same way | both sticks vertical; a signal bar between them full ✓ | = |
| «sideways» | turn one sideways | the right stick rotates 90° (0.6 s) | = |
| «sharply» | the signal drops sharply | the bar drops to a sliver, amber | = |
| «perfectly» | even though aimed perfectly | an "aimed ✓" tag stays on both | = |

b5 SAY: "And regulations: adding a high-gain antenna can push the radiated power past the legal limit, the one the regulatory domain sets. That's why certified antenna and power combinations matter. That's decision six: where the signal goes."
| cue | said | desktop | phone |
|---|---|---|---|
| «regulations» | regulations | the Polarity card's bar returns to full; its sticks fade; dfs b3's PowerMeter (exported) appears in the card with its "limit" line | = |
| «high-gain→highgain5» | a high-gain antenna | an antenna glyph with "high gain" | = |
| «limit» | past the legal limit | the meter's bar rises past the line, amber | = |
| «domain» | the regulatory domain sets it | the line's tag "regulatory domain's limit" | = |
| «certified» | certified combinations | the bar drops under the line; a ✓ tag "certified antenna + power" | = |
| «decision» | decision six | the tracker's dot 6 fills ✓ (pill "Where the signal goes"); all six dots ✓ (sfx tick) | dot 6 ✓; the pill in the lane 2.5 s |

b6 (exam pin) SAY: "On the exam: antennas shape energy, they don't add it, and gain is measured in dBi. Omnidirectional covers all around; patch, Yagi and dish focus one way. Point-to-point links use directional antennas with matching polarization."
- pin `{ type: 'exam' }`; the card shows the narration minus "On the exam:".
- Motion: b0 the three frames and the waiting room; b1 the corridor's dimensions; b2 the patch, the wasted half, the Yagi;
  b3 the dishes; b4 the polarization flip; b5 the limit meter and the last tick. Longest quiet ≤ 12 words.
- Phone: three stacked rows; the Polarity card over the middle row in b4–b5 on an opaque surface.

### 21 · final — Today's six decisions (`air-final`, new; the decisions card, PairCards)
Set from frame 1: the tracker's line (six ✓) fades as the **decisions card** from air b6 grows (v2, motion M20: np-2-3a.js's
local card, not FeatureTracker's `card`, because each aid must type on its word and wrap onto its own line on phones):
desktop box [120, 90, 840, 470], title "Today's six decisions", six rows ✓ at a 56 pitch, each row's aid start-anchored at x
420 on the same line; phone box [24, 96, 516, 520], two lines per row at a 64 pitch (the decision 19 / 800, its aid under it
19 / 600, starting x 52). The dock chip and log are not shown.

b0 SAY: "Here are today's six decisions on one board, each with the clue that picks it on the exam. Band: range or walls, two point four; speed or crowding, five or six. Channels: on two point four, one, six, eleven, at twenty megahertz, and narrower channels on a busy five gigahertz floor. The rules: DFS near radar. The name: a BSSID per name per radio, and an ESSID across them. Connection: mesh to cover an area, point to point between buildings. Antennas: omni in the middle, directional for one way."
| cue | said | desktop | phone |
|---|---|---|---|
| «board» | six decisions on one board | the card's six rows glow in turn | = |
| «Band» | band: range or walls, 2.4 | row 1's aid types "range: 2.4" | row 1's line 2 |
| «speed→speed0» | speed or crowding, 5 or 6 | it finishes "· speed: 5 / 6" | = |
| «Channels» | channels on 2.4: 1, 6, 11 | row 2 "2.4: 1 · 6 · 11" | = |
| «narrower» | narrower on a busy 5 GHz floor | it finishes " · busy 5 GHz: narrower" (38 characters in all; "at 20 MHz" is said, not shown) | = (≤ 40 on the phone line) |
| «rules» | the rules | row 3 "DFS near radar" | = |
| «name» | the name | row 4 "BSSID per SSID per radio · one ESSID" (SME M3) | = |
| «Connection» | connection | row 5 "mesh: area · P2P: sites" | = |
| «Antennas» | antennas | row 6 "omni: middle · directional" | = |
| «way» | directional for one way | the six ✓ dots pop in turn (0.15 s apart) | = |

b1 SAY: "Three pairs people mix up. Band steering picks a band on one access point; roaming moves between access points. Co-channel means taking turns; adjacent-channel means collisions, and it's worse. And a BSSID is one radio's network; an ESSID is one name across many."
| cue | said | desktop | phone |
|---|---|---|---|
| «pairs» | three pairs | the card shrinks back into the tracker line (the reverse of air b6, 0.6 s); three opaque **PairCards** (local, np-2-3c.js) frame at y 108 / 212 / 316 (x 120–840, 92 tall; each half = a 70 × 60 picture + two text lines at x + 90) | the six dots return to the top lane; the PairCards stacked at y 130 / 290 / 450 (150 tall); each card's halves are STACKED, the left half in the card's upper 75 units and the right half in the lower 75, each a picture + one text line (phone N18) |
| «steering» | band steering: a band on one AP | card 1, left half: an AP with two lanes, "band steering" / "one AP picks a band" | = |
| «roaming» | roaming: between APs | card 1, right half: a laptop between two APs, "roaming" / "moves between APs" | = |
| «Co-channel» | co-channel: taking turns | card 2, left: two arches on one channel, "co-channel" / "take turns" | = |
| «worse» | adjacent: collisions, worse | card 2, right: overlapping arches with a red ✕, "adjacent" / "collisions (worse)" | = |
| «BSSID» | a BSSID is one radio's network | card 3, left: one AP radio with one name, "BSSID" / "one radio, one SSID" | = |
| «many» | an ESSID is one name across many | card 3, right: two APs in one hull, "ESSID" / "one name, many APs" | = |

b2 SAY: "And the opening's log line, in one sentence: a DFS channel near an airport heard radar and moved, which is DFS working; it kept coming back because one hundred was its configured channel, and the fix is a non-DFS channel plan."
| cue | said | desktop | phone |
|---|---|---|---|
| «log» | the opening's log line | the PairCards dim to 40%; the log card returns with its frame at y 432–512 (desktop x 60–900; LogLines draws its title 10 above the frame, so the title row sits at ≈ 422, under the third PairCard's bottom at 408) | the PairCards fade to 0; the log card takes the frame's middle (opaque, y 280–400, lines 320 / 346) |
| «radar» | heard radar and moved | the log's line glows | = |
| «working» | DFS working | a ✓ "DFS working" on the log's title row | = |
| «configured» | its configured channel | a small "ch 100 = configured" tag on the log's second line | (270, 372) |
| «plan» | a non-DFS channel plan | the log's second line finishes "fix: 36–48 · 149–165" (sfx chime) | a chip under the card (270, 440) |
- Motion: b0 the six aids on their words; b1 the card folding into the tracker, then the three pair cards, half by half; b2
  the log and the fix. Longest quiet ≤ 12 words.
- Phone: the decisions card y 96–520 with two lines per row (b0); the three PairCards stacked (b1); the log card in the middle
  of the frame (b2).
### 22 · next — The map, done (`part-map` closing)
visual: `CHAPTER_2_3_MAP`, current 0, doneCues ['d1' … 'd7'], moveCue 'move', nextItemCues ['n1' … 'n4'], brightenCues { done0: 0, own1: 1 }.

b0 SAY: "Here's the map again. Today: sharing the air, the three bands, channels, the rules for the air, the names, the ways devices connect, and antennas. All done."
| cue | said | desktop | phone |
|---|---|---|---|
| «map→here» | the map | the cards | = |
| «air→d1» | sharing the air | tick on item 1 | = |
| «bands→d2» | the three bands | tick item 2 | = |
| «channels→d3» | channels | tick item 3 | = |
| «rules→d4» | the rules for the air | tick item 4 | = |
| «names→d5» | the names | tick item 5 | = |
| «connect→d6» | the ways devices connect | tick item 6 | = |
| «antennas→d7» | antennas | tick item 7 | = |
| «done→done0» | all done | Part 1's card glows (`brightenCues { done0: 0 }`; sfx pop: chimes are kept for dfs b6 and final b2) | = |

b1 SAY: "Next class: locking Wi-Fi and running it. Encryption with WPA2 and WPA3, logins with a shared password, or each person's own login with eight oh two dot one X, guest networks, and controllers with lightweight access points."
| cue | said | desktop | phone |
|---|---|---|---|
| «Next→move» | next class | "You are here" moves to Part 2 | Part 1 folds, Part 2 opens |
| «Encryption→n1» | encryption | "Encryption: WPA2 and WPA3" lights | = |
| «logins→n2» | logins | "Logins: PSK and 802.1X" | = |
| «own→own1» | each person's own login | Part 2's card brightens once (brightenCues) | = |
| «guest→n3» | guest networks | "Guest networks" | = |
| «controllers→n4» | controllers | "Controllers and lightweight APs" | = |
- Motion: a tick per topic, the move, a light per next topic. Longest quiet ≤ 12 words.
- Phone: Part 1's card open with its seven ticks, then it folds and Part 2's card opens with its four topics (the 1.4 swap).

### 23 · homework — Homework (`class-plan` homework + `labPanel`, Lab 32)
rowCues: ['p', 'l32', 'next']; previewRows: true; sub: { d: 'About 1½ hours · 2 evenings', p: 'About 1½ hours · 2 evenings' },
subCue 'evenings0'; pagesDesc: [['Evening 1 · about 55 min', 'fiftyfive0'], ['p3: 1, 6, 11', 'three0'], ['p5 the scan',
'scan0'], ['the p3 planner', 'planner0']] (v2, phone S1: the phone's first line "Evening 1 · about 55 min · p3: 1, 6, 11" is 39
characters, so no part breaks across the wrap); lineCues { l32: { desc: 'd32', opens: 'o32' } }; labDesc {
'ch2-3-two-aps-one-network': 'Evening 2 · two APs, one name' } (29 characters); videoShort { 2: 'Locking and running Wi-Fi' };
no `heights` (teach.js ignores them in homework mode: phone rows stay 80 each at 118 / 198 / 278, the last ending 350, 6 above
the panel's 356, 2.2's shipped geometry; phone M1b note); rowPulse { net1: 'l32', file1: 'l32', tw1: 'l32', later1: 'l32', watch3: 'l32',
s2: 'l32', apart3: 'l32', s4: 'l32', run4: 'next', tn4: 'l32', core4: 'next', there4: 'next' }. **No footNote** (v2, motion M1
/ phone M1 / lead decision 3: teach.js draws no footNote under a labPanel); the save is typed onto the Lab 32 row, 2.2's
shipped pattern: descAppend { l32: { d: [['saves brightwater-2-3-waiting.pkt · not reused', 'saves1', 1]], p: [[' →
…2-3-waiting.pkt', 'saves1', 1]] } }, phoneOpens { l32: 'opens …2-1-backup.pkt' } (phone line 2 then reads "opens
…2-1-backup.pkt → …2-3-waiting.pkt", ≈ 385 units, ending ≈ 467); and the next row's desktop description gains Lab 33's
start file: descAppend { next: { d: [[' · Lab 33 opens brightwater-2-2-core.pkt', 'core4']] } } (phone N19: the 80-unit next row has room for two lines, so rowDesc { next: { p: ['Locking and running Wi-Fi', 'Lab 33 opens
…2-2-core.pkt'] } } (≈ 245), the second line typed on «thirty-one»). labPanel { lab: 'ch2-3-two-aps-one-network', title:
"What you'll do in Lab 32", titleCue: 'read2', outlineCue: 'slowly0', previewItems: true, items: [['1 · ExamAP: SSID,
channel, BSSID', 'read2b'], ['2 · WaitingAP: same name, ch 6', 'wa2'], ['3 · Roam: ExamAP radio off', 'roam2'], ['4 · Plan
AnnexAP on paper', 'plan2'], ['5 · ExamAP5 on 5 GHz', 'g52']], notes: [['Step 1: ExamAP set to ch 1', 'n2'], ['Step 4: a
plan, not a PT test', 'n4', 's4']] } (note 2 carries the slot cue `s4`, so on desktop it sits in the right column and types
on its own «paper»: without a slot cue the two notes join into one footer line typed on note 1's cue, phone M1b). Rows: "Read
pages 1–7", Lab 32 ("~40 min · Evening 2 · two APs, one name" and "opens brightwater-2-1-backup.pkt", then the save on line
2), "Next class: video part 2" ("Locking and running Wi-Fi"). **Geometry from the code** (teach.js LabPanel, phone M1b):
desktop rows y 116–332, the panel title y 362, two columns × 3 slots at a 36 pitch, note 2 in the right column's third slot;
phone panel top 356, title 384, items at 416 / 447 / 478 / 509 / 540 (31 pitch), notes at 567 / 594 drawn at x 50 (x0 + 26), panel bottom 646.
Evenings: evening 1 = pages 1–7 ≈ 55 min; evening 2 = Lab 32, 40 min; ≈ 95 min = "about an hour and a half".

b0 SAY: "That's today's class. Your homework is about an hour and a half, so split it over two evenings. Evening one: read pages one to seven, about fifty-five minutes. Take page three's channel math and page five's scan slowly, and try the channel planner on page three."
| cue | said | desktop | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all rows at 35%) | = |
| «half→half0» | an hour and a half | the sub types "About 1½ hours" | = |
| «evenings→evenings0» | two evenings | it finishes "· 2 evenings" | = |
| «seven→p» | pages 1–7 | the pages row lights | = |
| «fifty-five→fiftyfive0» | about 55 min | its description types "Evening 1 · about 55 min" | = |
| «three's→three0» | page 3's channel math | "· p3: 1, 6, 11" | = |
| «scan→scan0» | page 5's scan | "· p5 the scan" | = |
| «slowly→slowly0» | slowly | the panel's outline draws with its five items at 35% (`previewItems`) | = |
| «planner→planner0» | the channel planner | "· the p3 planner" | = |

b1 SAY: "Evening two is Lab thirty-two, Two Access Points, One Network, about forty minutes. It opens the file you saved at the end of Lab twenty-seven, brightwater two dash one dash backup. It saves as brightwater two dash three dash waiting, and no later lab opens that one."
| cue | said | desktop | phone |
|---|---|---|---|
| «thirty-two→l32» | Lab 32 | the Lab 32 row lights | = |
| «Network→net1» | Two Access Points, One Network | it pulses | = |
| «forty→d32» | about 40 minutes | "Evening 2 · two APs, one name" types (the desktop homework line shows labDesc only; the time is spoken) | "~40 min · Evening 2 · two APs, one name" |
| «file→file1» | the file you saved | the row pulses | = |
| «twenty-seven→tw1» | from Lab 27 | the row pulses | = |
| «backup→o32» | brightwater-2-1-backup | "opens brightwater-2-1-backup.pkt" types | "opens …2-1-backup.pkt" (`phoneOpens`) |
| «saves→saves1» | it saves as …2-3-waiting | the row's line 2 types "saves brightwater-2-3-waiting.pkt · not reused" (descAppend) | line 2 continues " → …2-3-waiting.pkt" |
| «later→later1» | no later lab opens it | the Lab 32 row pulses | = |

b2 SAY: "You'll read ExamAP's name, channel and BSSID, add WaitingAP with the same name on channel six, watch VetLaptop roam when ExamAP goes quiet, plan the annex's channel on paper, and add a five gigahertz access point that the laptop can't see."
| cue | said | desktop | phone |
|---|---|---|---|
| «read→read2» | you'll read | the panel's title "What you'll do in Lab 32" types | = (phone title y 384) |
| «BSSID→read2b» | ExamAP's name, channel and BSSID | item 1 brightens and types | = |
| «WaitingAP→wa2» | add WaitingAP on channel 6 | item 2 | = |
| «roam→roam2» | watch VetLaptop roam | item 3 | = |
| «paper→plan2» | plan the annex's channel on paper | item 4 | = |
| «five→g52» | a 5 GHz AP the laptop can't see | item 5 | = |

b3 SAY: "Two things to watch. Step one has you set ExamAP to channel one, so everyone's plan matches. And Packet Tracer doesn't model radio interference, so step four is a plan on paper, on purpose."
| cue | said | desktop | phone |
|---|---|---|---|
| «watch→watch3» | two things to watch | the Lab 32 row pulses | = |
| «one→s2» | step one sets ExamAP to channel 1 | the row pulses again | = |
| «channel→n2» | ExamAP to channel one | note 1 types "Step 1: ExamAP set to ch 1" | (50, 567) |
| «matches→apart3» | everyone's plan matches | the row pulses | = |
| «interference→s4» | PT doesn't model interference | the row pulses; note 2's slot appears | = |
| «paper→n4» | a plan on paper | note 2 types "Step 4: a plan, not a PT test" | (50, 594) |

b4 SAY: "Next class: locking Wi-Fi and running it. Lab thirty-three won't open Lab thirty-two's file: it goes back to headquarters' core switch from Lab thirty-one. I'll see you there."
| cue | said | desktop | phone |
|---|---|---|---|
| «Next→next» | next class | the "Next class: video part 2" row lights | = |
| «running→run4» | locking and running Wi-Fi | the next row pulses | = |
| «thirty-two's→tn4» | won't open Lab 32's file | the Lab 32 row pulses (its "not reused" line) | = |
| «thirty-one→core4» | headquarters' core from Lab 31 | the next row's description gains " · Lab 33 opens brightwater-2-2-core.pkt"; the row pulses | line 2 "Lab 33 opens …2-2-core.pkt" types; the row pulses |
| «there→there4» | see you there | the row pulses | = |
- Motion: the rows light, the pages description types in four parts, the panel's items type on their words, the save line on
  «saves», the Lab 33 file on «thirty-one», every pulse a `rowPulse` (no handler-less glows). Longest quiet ≤ 12 words.
- Phone: rows at 118 / 198 / 278 (80 each, ending 350); the pages description on two lines; the panel from y 356
  (title 384, items 416 … 540, notes 567 / 594).
## Class plan rows (Part 1)
Learning path: the 2.3 `PATHS` entry in "Shared sections" (video 1 → pages 1–7 → Lab 32 → video 2 → pages 8–12 → Lab 33 →
Lab 34 → quiz). All rows come from `classPlan()`.
- **Intro (plan scene):** all eight rows, each lit on the word that says it, labs described by `LAB_DESC_2_3`: "Class:
  video part 1" (today, highlighted) · "Read pages 1–7" · **Lab 32: Two Access Points, One Network** (~40 min · Two APs,
  one name, roaming · opens brightwater-2-1-backup.pkt, which Lab 27 saved: spoken "the file you saved at the end of Lab
  twenty-seven, the one with the backup internet line") · "Class: video part 2" (spoken "next class, part two") · "Read
  pages 8–12" · **Lab 33: A Controller Takes Over** (~60 min · Controller + lightweight APs; it opens Lab 31's core file,
  spoken "goes back to headquarters' core switch from Lab thirty-one") · **Lab 34: Logins for Staff** (`labLabel`; ~60
  min · Staff logins + guest VLAN; it opens Lab 33's save, spoken "so those two are a chain") · Chapter quiz.
- **Homework (homework):** "Read pages 1–7" (sub "About 1½ hours · 2 evenings"; pagesDesc "Evening 1 · about 55 min · p3
  1, 6, 11 · p5 the scan · the p3 planner") → **Lab 32: Two Access Points, One Network** ("~40 min · Evening 2 · two
  APs, one name", "opens brightwater-2-1-backup.pkt", spoken with Lab 27 as the file's maker; then, on «saves», "saves
  brightwater-2-3-waiting.pkt · not reused" typed onto the row with `descAppend`, phone "→ …2-3-waiting.pkt" after
  `phoneOpens`) → "Next class: video part 2" ("Locking and running Wi-Fi", plus " · Lab 33 opens brightwater-2-2-core.pkt" on
  «thirty-one»). The labPanel "What you'll do in Lab 32" (`previewItems`) lists its five steps by the lab's own numbers and
  two notes: "Step 1: ExamAP set to ch 1" (alignment 2, applied by the lead) and "Step 4: a plan, not a PT test" (with its
  own slot cue, so it types on its own word). No footNote: teach.js draws none under a labPanel (v2). Homework b4 adds "Lab
  thirty-three won't open Lab thirty-two's file" (alignment 7). No "no Packet Tracer" line is needed: tonight's homework
  includes a lab.
- **Lab pointers inside class** (short; the lab explains its own output): Lab 6 recalled at air b0 (ExamAP on Fa0/4, the
  MAC table); Lab 32 at map b2 ("→ Lab 32"), plan b0–b1, bands b6 (LabStrip "Lab 32 · step 5 · a 5 GHz access point",
  sub "VetLaptop's card: 2.4 GHz only", typed on «card»), interference b5 (LabStrip "Lab 32 · steps 2 + 4 · 1, 6, 11", sub
  "1 · 6 · 11 (AnnexAP on paper)" typed on «paper»), ssid b2 (LabStrip "Lab 32 · step 1 · name, channel, BSSID", sub on
  «radio») and b5 ("Lab 32 · step 3 · roam", sub on «off»), homework. Every LabStrip sub types on the word that says it
  (`subP`, phone S15). Lab 14 recalled at mesh b3 (the annex's fiber). Labs 33–34 at plan b2 and homework b4. All LabStrips
  sit in the code-default band (desktop y 452, phone y 576).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** interference b3 → b4 (≈ 10 min): "Three access points that all hear each other. Plan one puts them on channels one,
  three and five. Plan two puts all three on channel six. Which plan is worse?" → "Plan one is worse. One and three overlap,
  three and five overlap, and even one and five touch at the edges… On six, six, six, the three just take turns: slow, but
  clean. If you reasoned from what each access point can hear and decode, that's exactly the right way to think about it."
  (QUIZ 2, CHECK channels 1, page 12's drill.)
- **G2** scan b2 → b3 (≈ 22 min): "Brightwater-Staff shows up three times. How many access points is that?" → "Two. The BSSID
  column proves it… If you went straight to the BSSIDs instead of counting names, you already have the habit a survey
  needs." (QUIZ 23, PRETEST 2.)
- **G3** placements b1 → b2 (≈ 33 min): "Now the kennel corridor: forty meters long, three meters wide, and the access point has
  to sit at one end. Which antenna would you pick?" → "A patch antenna, pointed down the corridor… A Yagi would also work.
  If your first thought was where the users are, you asked the question that picks every antenna." (CHECK antennas 2.)
- The three praise lines are worded differently (reasoning from hearing and decoding; going straight to the BSSIDs; asking
  where the users are first). Each `predict` object is in its beat; with pauses off the next beat answers it aloud and on
  screen (G1 the amber "worse" tag and the third card "1 · 6 · 11"; G2 the "2 APs" chip and the two brackets; G3 the fan
  down the corridor and the wasted half of the omni ghost).
- **Rhetorical questions answered in the same beat** (not guesses): open b2 ("Radar? Is the access point broken?" →
  answered in dfs b5–b6, held by the dock chip), bands b6 ("Why do older devices matter?"), width b3 ("Why do five gigahertz
  channel numbers jump by four?"), dfs b4 ("Which channels are these?"), antennas b5 ("So how do you choose?"), mesh b4 ("Does
  everything go through an access point? … Is the job linking two sites, or covering an area?").
- **Check-ins before big steps:** channels b0 ("This is the slowest part of today's class, so we'll go one number at a
  time"), channels b5 ("If this still feels slippery, that's normal; it clicks with practice"), dfs b0 ("this is where our
  opening's log starts to make sense"), ssid b0 (the spoken half-time point: "We're past the halfway point of today's class,
  and that was the hardest number work"), scan b0 ("we'll go one column at a time").
- **Teacher voice, first person (v2, teacher S2):** channels b2 ("I want you to watch channel one's signal"), interference
  b0 ("I see people mix them up all the time"), interference b3 / scan b2 ("here's my question"), scan b3 ("Let me show you
  the trick"), antennas b1 ("Here's how I keep it straight"), channels b0 ("we'll go one number at a time"), air b6 ("We'll
  tick them off as we go"), homework b4 ("I'll see you there").
- **The mix-up or wrong instinct named first:** air b2 (CSMA/CA vs CSMA/CD, "Don't mix it up", v2 teacher M2), interference
  b0 ("two different kinds of interference, and I see people mix them up"), open b2 / dfs b6 (raise the power or replace the AP: refused), scan b6 ("the mistake people make: hiding the SSID
  isn't security"), antennas b0 ("the part people get wrong: an antenna doesn't create power"), steering b5 (a device-side
  setting: "not something the device asks for"), regulatory b3 (the wrong country), final b1 (three pairs, each contrast
  spoken).
- **What to memorize, said with an aid:** "Memorize those three numbers: one, six, eleven" (channels b5) with the jump-five
  picture; the DFS order "listen, leave and tell, avoid" (numbered on screen); the DFS ranges with "the lowest group and the
  highest group are free; everything in the middle needs radar checks" (dfs b4); "2 names × 2 radios = 4 BSSIDs" (multi b1);
  the antenna order "patch wide, Yagi narrower, dish narrowest" (antennas b4); the six exam pins. **What can wait, said
  aloud:** "Don't try to memorize which country allows which channel" (regulatory b1), "don't memorize the exact angles"
  (antennas b4), "Vendors number them differently, so don't memorize that part" (scan b4), WPA3's details and Enhanced Open ("which is next class", bands b5), the
  SSID → VLAN build ("You'll build exactly that next class", multi b2), encryption and logins (scan b7), the alternative to
  autonomous APs ("Next class shows the alternative", ssid b5); the European 10-minute channels' numbers are on the page only.

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz or the page checks; answers spread B, D, A, C, A)
1. Two nearby 2.4 GHz access points are set to channels 6 and 8. What happens? A) They take turns, as if they were one AP ·
   **B) Their signals overlap and they can't decode each other, so frames collide and are resent** · C) Nothing: any two
   different channels are fine · D) The AP on channel 8 switches to 5 GHz automatically → B (rewatch: interference).
2. A U.S. access point set to channel 116 stays silent for about a minute after every reboot. Why? A) Band steering is
   waiting for dual-band clients · B) TPC is lowering its power · C) Its BSSID changes at each boot · **D) Channel 116 is a DFS
   channel, so it listens for radar before transmitting** → D (rewatch: dfs).
3. A dual-band AP broadcasts three SSIDs on both of its radios. How many BSSIDs does a survey app show for it? **A) 6** · B) 3
   · C) 2 · D) 12 → A (rewatch: multi).
4. A floor of 15 access points on 5 GHz at 160 MHz is slow at busy times, though each AP is fast alone. Which change helps
   most? A) Higher-gain antennas on every AP · B) Hiding the SSID · **C) Narrower channels (20 or 40 MHz), so neighbours get
   channels of their own** · D) Moving them all to 2.4 GHz at 40 MHz → C (rewatch: width).
5. A storage building 300 m across a parking lot needs the clinic's network, with clear line of sight and no cable. What
   fits? **A) Two directional antennas aimed at each other, with the same polarization, as a point-to-point bridge** · B) An
   ad hoc link between two laptops · C) One omnidirectional AP with a hidden SSID · D) Mesh APs with no root AP → A
   (rewatch: bridge, placements).

## Lessons applied (docs/video-review-panel.md and the 1.3–2.2 Review logs, up front)
| Finding | How this plan handles it |
|---|---|
| **2.2 · a count shown and a count spoken in two different number systems** | One unit per sentence, and both when both are spoken: "4 apart = 20 MHz" and "5 apart = 25 MHz" (channels b3) are built half by half on their words; the 5 GHz counts are shown as "25 × 20 MHz", "12 × 40", "6 × 80", "2–3 × 160" exactly as spoken; the scan's "3 BSSIDs" and "2 APs" are counted on screen from the rows; dfs b6 says and shows "nine instead of twenty-five"; the decisions tracker counts "decision N" and ticks the same N |
| **2.2 · a late "that matters because…" named but not said and drawn** | Every consequence is said AND drawn in its beat: the slow device's wider block (air b4) and its payoff (steering b3, "no longer slows everyone else down", the reader's block alone on 2.4); "a crowded room can feel slow even with full bars" (air b3, the ten laptops with full bars); the wasted half of the omni in the corridor (placements b2); the legal limit (placements b5, the bar past the line) |
| **2.2 · a term used before it is explained** | Defined on first use: access point as a bridge (air b0), half duplex and CSMA/CA with its expansion (air b2), acknowledgment (air b2), airtime (air b3), frequency / hertz / GHz / MHz (bands b0), band and channel (bands b0–b1), probe request (steering b1), co- / adjacent-channel (interference b0, b2), bonding (width b0), regulatory domain (regulatory b0), DFS and TPC with their expansions (dfs b0–b3), SSID and beacon (ssid b0), service set / BSS / BSSID / ESS / ESSID / IBSS / roaming (ssid b1–b6), autonomous (ssid b3, named only), infrastructure / ad hoc / Wi-Fi Direct (types), bridge (bridge b1), root AP (mesh b0), gain / decibel / dBi / isotropic (antennas b1), omnidirectional / directional / patch / Yagi / dish (antennas b2–b4), polarization (placements b4). Never said in Part 1: "handshake", "SAE", "RADIUS", "CAPWAP", "captive portal" (Part 2's) |
| **2.2 · a narrated sequence that starts too late to finish in its beat** | Every multi-step motion starts on its FIRST step's word and each later step has its own word: steering's four steps (b2–b3), DFS's three steps (b1–b2), the roaming run (ssid b5: «pings», «off», «out», «moves» 1.2 s with 15+ words left, «again»), the probe and reply chips (0.7 s each); the 1 / 6 / 11 jumps (channels b4) have one arrow per spoken jump |
| **2.2 · a rule or order of operations stated loosely** | DFS in its fixed order, said as "a fixed order: step one, before using a radar channel, the access point listens…" (dfs b1–b2: listen BEFORE use, leave AND tell, avoid ≥ 30 min); band steering in its order (the AP must hear the 5 GHz probe FIRST to know the device is dual-band, b2); "at least five channel numbers apart" with both units (channels b3); "each SSID on each radio gets its own BSSID" (multi b0); steering's two conditions both said (same name AND same security) |
| **2.1 · the picture lagging the narration** | Every state change has its own cue: the ch pill flips on «forty» (open b1) and «leave» (dfs b2); the laptop's link moves on «moves» (ssid b5), never before the radio goes «off»; the tracker ticks only on its spoken "That's decision N" line; the scan's derived columns type as they are reasoned (scan b3–b5) |
| **2.1 · story clashes with the labs** | The addresses table is copied from the labs (Labs 6, 14, 27, 32) and the chapter; Lab 32's story numbers (1 / 6 / 11), which step 1 now sets for every learner, named in the homework (alignment 2); WaitingAP is Lab 32's 2.4 GHz AP, page 2's dual-band AP an amber what-if (alignment 1); the scan's APs are "AP 1 / AP 2" (alignment 4); "no later lab opens" Lab 32's save, said twice (alignment 7) |
| **2.1 · subtitles: labels before their numbers, long spoken numbers** | "channel" always shares a phrase with its number; ranges in one form; every SAY run through the real phraseChunks(say, 8, 72, 40) and (9, 90, 40): 0 chunks over budget, 0 phone blocks too wide (Motion plan check; one scan line was rewritten to pass) |
| **2.1 · a fix can move the problem** | Every crowded beat has coordinates (open b1–b2 lower band, steering's lanes and devices, scan's phone cards, ssid's chips over the LabStrip); round 2 of the panel is planned for motion and phone |
| 1.8 · order of operations stated loosely | (as 2.2 above) DFS, steering, roaming: what stays and what changes said in that order (ssid b5) |
| 1.8 · phone names for every feature | Every AP, client, lane, band card, arch and box keeps its text on phones (labels ≥ 19; short forms only where a line passes 40 characters: the log as two lines, "Saves …2-3-waiting.pkt · …"); the 2.4 GHz spectrum keeps all 11 numbers on phones (pitch 27, For the build 5) |
| 1.8 · said before shown / shown before said | Every cue sits on the word that names its thing (checked by script: 0 cue words missing, 0 out of order); the decisions card shows each decision only on its word (air b5); nothing in the cold open names DFS |
| 1.8 · text tables where a picture was promised | The bands are rings + count bars + glyphs (not a table); 1 / 6 / 11 is arches on a frequency axis; co- vs adjacent are lanes of blocks; width is boxes merging; DFS is a time bar; the scan is the ONE real table (page 5 is a table), read column by column with derived columns; antennas are shapes; the final board is the recap (FeatureTracker's `card`, the 1.8 form) and its three look-alikes are PairCards with a picture on each half |
| 1.7 · stale state between examples | Each scene's Set says what carries over; resets named (interference b2 "the channel 6 arches leave", width b2 "the strip goes to 0", scan b6 "the table dims", dfs b4 "the steps, meter and AP go to 0") |
| 1.7 · text typed on a beat's last word | Items whose cue is a beat's last word appear whole (open b1 «forty» flip, channels b4 «eleven#2» chip, scan b5 «BSSIDs» summary, plan «quiz»); typing cues have ≥ 0.6 s left |
| 1.6 · a count never worked out on screen | 2407 + 5 n with three centres typed (channels b0); 20 = 4 × 5 (b1); 4 apart = 20, 5 apart = 25 (b3); 1 + 5 = 6, 6 + 5 = 11 (b4); 25 / 12 / 6 / 2–3 drawn as brackets (width b1); 16 DFS / 9 free on the strip (dfs b4, b6); 2 × 2 = 4 (multi b1); 4 rows → 2 APs → 3 + 1 BSSIDs (scan) |
| 1.6 · a fix that stops short of the claim | The DFS fix is said with its cost ("Fewer channels to choose from, nine instead of twenty-five, in exchange for stability"); band steering's limits (dual-band only, same name and security); hiding the SSID is shown to be worse, not just useless; directional antennas "never replace encryption" |
| 1.5 · red for success; colors meaning two things | No band or per-AP colors (labels only); red only for colliding frames and the failed mesh AP; amber for the DFS drop (not a fault), channel flips, what-ifs, the timeouts while roaming, over-limit power; neutral ✕ for by-design blocks |
| 1.4 · a payoff as a typed text card | The payoff happens on the 5 GHz strip (dfs b5: box 100 inside the DFS hatching, the arrow to 40, the tablets following); the dock chip only ticks; the text-led beats are the six narrated pins and final's board (the recap, with glyphs) |
| 1.4 · a story chip that invites the wrong answer | The dock chip sits only at the end of the open and in dfs b0–b7; the option chips "raise the power? / replace the AP?" appear only in the open and get their ✕ in dfs b6 |
| 1.4 · homework not split into evenings; a title that reuses a lab name | "About an hour and a half, so split it over two evenings" (homework b0); the title "The Air: Bands, Channels, and Names" is no lab's name |
| 1.3 · facts that disagree between the video, the chapter and the labs | One addresses table; ten Part 1 alignment items filed (plus Part 2's seven, items 11–17), each with the video's choice; page 2 vs page 8 on WPA3 (alignment 3) said the page-2 way with Part 2 owning Enhanced Open |
| 1.3 · lab detail delivered in class | Lab 32's steps are listed only in the homework panel; Packet Tracer quirks (the channel default, no interference model) are two short homework notes; the class teaches the ideas each step proves |
| 1.3 · no praise after a think-moment; no half-time point | G1–G3 each praise the method in a different wording; the half-time point at ssid b0 (56% of the words) |
| 1.1 round 2 · a cue key reused in a scene | Checked by script: 0 duplicate keys, 0 missing cues in 122 beats |
| **2.3 plan review round 1 (this plan)** · an analogy that contradicts itself (motorway) | Replaced by the chapter's new road with one-lane bridges, mapped part by part, with its "where it breaks" said and drawn (interference b6) |
| 2.3 round 1 · a payoff with a logic hole (why drop? why twice a day?) | dfs b5 says the tablets still drop for a moment during the move; dfs b6 explains the repeat (configured channel → 30-minute wait → back → next sweep), drawn; dfs b7 answers all three of the open's options on screen |
| 2.3 round 1 · a classic look-alike left out (CSMA/CD) | air b2 names CSMA/CD from 1.1 as the one not to mix up, with the random wait that makes "avoidance" a mechanism |
| 2.3 round 1 · a rule appearing first in an exam pin | steering b3 teaches "never switch 2.4 off while old devices need it"; the pin only recalls it |
| 2.3 round 1 · narration and picture disagreeing (width b5, regulatory b2) | Both said the chapter's corrected way (≈ 25 channels at 20 MHz; all of 6 GHz in the U.S.) and drawn with real channel numbers |
| 2.3 round 1 · a footNote under a labPanel; events with no handler | No footNote: the save is typed onto the Lab 32 row (`descAppend`, 2.2's pattern); every cue row names a real prop or an existing teach.js option (Conventions) |
| 2.3 round 1 · shared drawing crossing the LabStrip band; outlines through labels | ClinicAir v2: rooms y 200–446, Records beside SW1, cells clipped to the rooms and passing behind surface pills, phone layout drawn explicitly |

## Motion plan check (counted, not estimated)
Method: scratchpad l23/plancheck.mjs (2.2's checker's rules, in node so it imports the app's real `phraseChunks` and
`normWord`): every cue word's position in its SAY (first occurrence, or #n), whether it is found, whether a beat's cues
are in spoken order, duplicate keys per scene, and the longest run of spoken words with no new event across each scene
(beat tails joined to the next beat's head; pins excluded; a scene's set counts as the first event). Target: **≤ 12 spoken
words between new on-screen events** (≈ 4.7 s at 152 wpm; under the 6 s stillness gate). **v2.1 result: every cue word found
in its own beat and in spoken order, 0 duplicate keys, 0 problems; 5,772 words, 122 beats (6 narrated exam pins), 23
scenes.** The v2 narration first came out with 17 runs of 13–19 words and 3 cues out of spoken order; each run got a named
event on a spoken word (e.g. air «cable», bands «trade-off», interference «road» / «waits», dfs «five» / «shared» /
«warning») and each cue its `#n`. v2 also replaced the glow-only events the motion review named (map rings → part-map
`tags` / `brightenCues`; ssid b1 «group» → the BSS hull; scan b5 «second» → a chip; final b0 «way» → the ✓ dots pop; every
homework "glow" → a real `rowPulse`). Subtitles: the real `phraseChunks(say, 8, 72, 40)` (phone) and `(say, 9, 90, 40)`
(desktop) on every SAY, plus static.mjs's "phone block too wide" rule: **0 chunks over budget, 0 blocks too wide**.

| scene | beats | words | longest run | scene | beats | words | longest run |
|---|---|---|---|---|---|---|---|
| open | 4 | 119 | 12 | ssid | 7 | 404 | 12 |
| title | 1 | 19 | 8 | multi | 3 | 112 | 12 |
| map | 3 | 124 | 12 | scan | 9 | 405 | 11 |
| plan | 3 | 117 | 10 | types | 4 | 188 | 12 |
| air | 7 | 339 | 12 | bridge | 3 | 116 | 11 |
| bands | 8 | 410 | 11 | mesh | 5 | 213 | 11 |
| steering | 7 | 407 | 12 | antennas | 7 | 323 | 12 |
| channels | 6 | 288 | 12 | placements | 7 | 219 | 12 |
| interference | 8 | 415 | 12 | final | 3 | 173 | 12 |
| width | 6 | 344 | 12 | next | 2 | 64 | 9 |
| regulatory | 4 | 237 | 11 | homework | 5 | 196 | 12 |
| dfs | 10 | 540 | 12 | **total** | **122** | **5,772** | ≈ 38.0 min at 152 wpm (≈ 36.1 at 160) |

31 runs are exactly 12 words (steering ×4; width, interference, final, dfs ×3; types, ssid, map, channels, antennas ×2;
placements, open, multi, homework, air ×1): the first places to add an event if the stillness scan complains.

Continuous motion that also covers runs (not counted by the script, so not relied on): AP arcs pulsing, the radar sweep,
beacon chips, the AirtimeLane scrolling, ping chips looping, the moving dot on air links. Reveals that are a beat's only
event always move something (a chip, a typed line, a ring), never a glow alone. A new full-frame drawing only after the
old one is at 0; every transition dissolves (no match cuts); no camera moves; never a ✕ and a ✓ on one object at once (ssid
b5 keeps the timeouts amber at ExamAP and the ✓ on the first ping via WaitingAP; dfs b7 resolves the open's three chips one by
one before the fix lands in the fix slot).

**Layout check (v2.1, scratchpad l23/v21/layout.py, Part 2's method):** every position changed in v2.1 measured against
every object on its frame, desktop and phone (text ≈ chars × 19 × 0.56; icons by their half-sizes; links as segments):
39 frames, 0 problems (one intended run-off: antennas b1's ×10 bar, "not to scale").

**Number checks (scratchpad l23/checks.py, Python: 90 PASS, 0 FAIL; v2 added the 80 MHz centres, the nine free channels,
the homework's phone geometry and the new phone line lengths):** every channel centre and edge, the 1 | 5 touch and
1 | 6 gap, the only all-≥ 5 trio, 1 | 3 and 3 | 5 overlapping while 1 | 5 only touch (G1's answer is worded that way), the
40 MHz channel's two overlaps, the 5 GHz counts 25 / 12 / 6 / 2, DFS 16 / free 9, 100 DFS and 40 not, 59 channels at 6 GHz,
+3 dB ≈ ×2 and +10 dB = ×10, 2 × 2 = 4, the scan's 2 APs / 3 + 1 BSSIDs / the 14-character prefix, reading times, LAB_DESC
and labLabel lengths, the tracker's slot lengths, every phone line flagged above ≤ its limit, the map card (368 ≤ 372, phone
last item 424), the Spectrum x positions on both layouts, ChannelStrip5's phone row B (x 26–515).

## Pronunciation watch-list (Part 1, in context; the chapter list is in "Shared sections")
Phonemize every entry IN ITS WHOLE SENTENCE before recording; add SPOKEN fixes only where the reading is wrong.
- **Acronyms in this part's sentences:** "That's called CSMA/CA: carrier sense, multiple access, with collision avoidance" (air
  b2); "CSMA/CD from chapter one point one" (air b2: "C S M A, C D"; check the slash reads as a pause); "often written WAP"
  (air b0: "W A P", never "wap"); "the FCC, the Federal Communications Commission" (regulatory b0); "measured in hertz" (bands b0: plain); "the U.S." (bands b3–b5, width b1, regulatory b0–b1, dfs b4, interference b7:
  must be "U S"); "WPA3, the newest Wi-Fi security" (bands b5, pin); "Wi-Fi six E and Wi-Fi seven" (bands b5, pin);
  "eight oh two dot eleven g" (steering b0), "eight oh two dot eleven b or g" (bands b6), "eight oh two dot eleven v"
  (steering b4), "eight oh two dot eleven n", "eight oh two dot eleven ac and ax" (width b0), "Eight oh two dot eleven h"
  (dfs b0, pin), "eight oh two dot eleven b" (regulatory b1); "the FCC", "ETSI, the European Telecommunications Standards
  Institute" (regulatory b0); "DFS, and TPC" (dfs b0); "The SSID, the service set identifier" (ssid b0); "a basic service
  set, a BSS. Its identifier is the BSSID" (ssid b1); "an extended service set, an ESS. Its shared name is the ESSID"
  (ssid b3); "an independent BSS, or IBSS" (ssid b6); "four BSSIDs" (multi b1); "its own VLAN" (multi b2: existing
  "vee-lan"); "measured in dBi" (antennas b1, pin); "the i is for isotropic" (antennas b1: "i" = "eye"); "WPA2 and WPA3",
  "eight oh two dot one X" (next b1).
- **Names:** "ExamAP" (air b0, ssid, homework), "WaitingAP" (ssid b3–b5, interference b5, homework), "ExamAP5" (never
  spoken; on screen only), "VetLaptop" / "VetLaptop's" (air b0, bands b6, steering b5, ssid b5, homework), "SW1's port four"
  (air b0: "S W one's"), "Records" (ssid b5), "Brightwater-Staff" / "Brightwater-Guest" (ssid b0, scan b1–b5), "Dana" (dfs
  b6), "North clinic" (open b0).
- **Words (v2 additions):** "add-on", "amendment" (dfs b0); "trench" (mesh b3); "slippery" (channels b5); "straddling",
  "a bridge that holds one car at a time" (interference b6); "configured" (dfs b6); "isotropic" (antennas b1).
- **Words:** "half duplex", "acknowledgment", "walkie-talkie" (air); "well-separated", "trade-off" (bands); "dual-band",
  "politer" (steering); "co-channel", "adjacent-channel", "straddling" (interference); "bond", "spectrum"
  (width); "regulatory", "amendment" (regulatory, dfs); "beacons", "autonomous" (ssid); "Wi-Fi Direct" (types);
  "point-to-point", "multipoint", "kilometers" (bridge); "self-healing", "latency" (mesh); "isotropic",
  "omnidirectional", "Yagi", "parabolic", "eavesdropping" (antennas); "polarization", "high-gain" (placements).
- **Numbers:** "two point four one two gigahertz", "two point four one seven", "two point four six two" (channels b0);
  "twenty-five megahertz" (b3); "three hundred twenty" (width b0); "one hundred sixty" (width b0–b1); "fifty-two to
  sixty-four, and one hundred to one hundred forty-four" (dfs b4, pin); "one hundred forty-nine to one hundred sixty-five"
  (dfs b4, b6); "channel one hundred", "channel forty" (open b1, dfs b5); "zero zero, one a, two b, three c, four d" / "five
  e, six f" (scan b3); "from one eight" (scan b4); "sixty to ninety degrees", "twenty to forty degrees" (antennas b4);
  "forty meters long, three meters wide" (placements b1); "brightwater two dash one dash backup", "brightwater two dash
  three dash waiting" (homework b1).

## Component changes (shared code; every chapter's frames that use them must be re-checked)
- **C1 · np-1-8.js `FeatureTracker`: one default-off option `noun`** (default 'features'; the pill before any fill reads
  "N <noun>"). Part 1 passes 'decisions'. No shipped video passes it, so their frames are unchanged (check 1.8's tracker
  frames once after the change).
- **C1b · np-1-8.js `FeatureTracker`: one default-off option `teaching`** (default undefined = today's behaviour). `teaching:
  i` (0-based slot index) changes only two things while set: (1) the pill shows slot i's full text (not the last filled
  slot's) with a 1.5-unit dashed `--purple-text` outline and no fill change; (2) slot i's dot is a static 2-unit
  `--purple-text` ring (no pulse, no amber halo). When slot i is filled (`fills[i]` > 0), the fill's normal ✓ and pill win,
  so the scene simply keeps `teaching` until its tick. On phones (`pLayout: 'dots'`) only the dot changes; the pill still
  appears only in the lane (`pPill: 'lane'`) for 2.5 s after a ring or tick. Desktop line layout: the pill keeps its end
  anchor (920, 46), so a longer pill grows leftward (the longest slot ≈ 211 units, still right of x 520). Every shipped video
  passes nothing, so their frames don't change (check 1.8's tracker frames once).
- **No change to teach.js.** The map uses its existing `tags` (with `cue`, `dur`, `at`, `pAt`) and `brightenCues`; the plan and
  homework use the existing `labLabel`, `lineCues`, `pagesDesc`, `rowPulse`, `descAppend` (`{ d, p }` with a line index),
  `phoneOpens`, `labPanel` (`previewItems`, notes with a slot cue), `heights`, `videoShort`. No footNote is used (teach.js
  draws none under a labPanel). **Nothing new in the part-map:** the v1 "item pulse" cues were dropped (motion M7).
- **C2 · lessons.js:** `LESSONS['network-plus']['2.3']` = `[{ ...LESSON_NP_2_3, audio: AUDIO_NP_2_3 }, { ...LESSON_NP_2_3B,
  audio: AUDIO_NP_2_3B }]` from the new ch-2-3-lesson.js / ch-2-3b-lesson.js; `PATHS['network-plus']['2.3']` as in Shared
  sections. CLAUDE.md gains the 2.3 lesson entries in the same commit.
- **Used as they are:** np-1-6 Dev / Link / Hull / StoryGlyph / SiteBox, np-1-2 Glyph, np-1-8 Laptop, np-1-4 LogLines /
  LabStrip (with `subP`) / MsgLadder, np-1-7 StepList and np-2-1a TagPill / TopChip. Everything new lives in np-2-3.js
  (shared) and np-2-3a–c.js (Part 1's scenes).

## New components (build risk and what each reuses)
- **ApCell** (np-2-3.js, both parts) — Dev `ap` + a dashed ellipse, arcs, a ch pill, ssid / bssid lines (free-standing only;
  inside ClinicAir the room name cards carry them), `off`, `radios` (tabs BESIDE the icon, v2), `beacon`, `ghost`, `whatIf`,
  Part 2's [P2] options. Medium-high risk: define every label lane; lint with "Brightwater-Staff" and "BSSID: its radio's MAC".
- **Client** (np-2-3.js, both parts) — Laptop (np-1-8) and Glyph `tablet` / `phone` / `cardreader` / `printer`, bars,
  `dropped`, the air link with its moving dot, `tag`, `probe`, `key`, `badge`. `nameO` 0 for the unnamed extras. Low risk.
- **ClinicAir** (np-2-3.js) — v2 geometry (Shared sections): rooms y 200–446, Records right of SW1, cells clipped to the
  rooms, surface pills behind every in-room label, room name `cards`, an explicit phone layout for both `lab32` and `exam`.
  **High risk: build and lint both layouts with pings and the roam BEFORE any scene.**
- **Spectrum** (np-2-3.js) — arches, spans, overlaps, touches, gaps, bonded arch; `y` / `h` overrides (the compact form in
  interference and the three regulatory axes). Medium risk: the phone numbers at a 27 pitch (For the build 5).
- **ScanTable** (np-2-3.js) — columns, prefix / suffix bands, brackets ("AP 1" / "AP 2" only), derived columns, ghost row,
  a chip lane at y 100 (phone 112); the phone two-line cards. Medium risk.
- **NorthSite, AirtimeLane, WalkieTalkie, BandRings, BandTabs + BandPanel, SteerSteps (StepList), the decisions card, HexPlan,
  BridgeRoad** (np-2-3a.js) — SiteBox / StoryGlyph `airport` + a sweep; a lane whose blocks SPAWN at its right edge on their
  cues and scroll left at 60 u/s with a minimum width so a label fits (exported to np-2-3b); rings with a wall; three tabs +
  one detail panel with typed counts; StepList; the decisions card (each row on its word, two-line rows on phones; used by
  air b6 and final b0); seven hex cells; a three-lane road whose lanes each cross a one-car bridge, with cars that wait at the bridge
  and one straddling pair. Medium risk: AirtimeLane and the decisions card.
- **ChannelStrip5, the domain card, DfsSteps, PowerMeter, BssidGrid** (np-2-3b.js) — numbered boxes in three rows with DFS
  hatching (numbers on surface backings), ONE bonding tier at a time (`tier`, `extra160` for 169–177), a `wide4` form; a
  three-line card; stacked steps; bars under a limit line (exported: placements b5 reuses it); a 2 × 2 grid. Medium risk:
  ChannelStrip5's phone row B.
- **TypeView, BridgeView, KennelYard** (np-2-3c.js) — two panels whose outlines draw on their words; two buildings, a road
  and a beam; the annex, yard (at 0 until mesh b3), poles and hops. Low-medium risk.
- **Pattern, Doughnut, Placements, Polarity, PairCards** (np-2-3c.js) — five precomputed top-view shapes (circle, lobe, fan,
  beam, pencil) that CROSS-FADE (0.6 s) with an equal hatched area and the AP fixed (v2, lead decision 5; no live morph); a
  side-view doughnut (rx ≤ 180); three panels with the corridor inside panel 2; two sticks and a bar; three split cards
  with a picture per half on both layouts. Medium risk (was high before the cross-fade decision).

## For the build (checks the plan can't settle)
1. **New lesson files in one commit:** ch-2-3-lesson.js (+ `CHAPTER_2_3_MAP`, `LAB_DESC_2_3`) and ch-2-3b-lesson.js (Part
   2), their audio modules, lessons.js (C2), CLAUDE.md.
2. **phraseChunks** was run on every SAY of this plan (0 problems); re-run after any narration change, and run static.mjs's
   phone-block rule.
3. **The map card's height:** Part 1's card holds seven items (368 ≤ 372); confirm the title "The air: bands, channels, and
   names" stays on one line on desktop (wrapText at 35); if it wraps, shorten two items ("Rules: DFS", "SSID and BSSID") so the
   card fits (Shared sections). Phone item baselines are 248 + 34 n (the code's), last 452; the map's three `tags` sit beside
   items 2 and 3 and the Lab 32 item (desktop x 456, phone x 500, end-anchored at the card's right edge on phones: CHECK
   they don't touch the item text there).
4. **Phone class-plan rows:** Lab 32's default label "Lab 32: Two Access Points, One Network" (38 characters) must fit the
   phone row; if not, add `'ch2-3-two-aps-one-network': 'Lab 32: Two APs, One Network'` to `labLabel` in BOTH intros
   and the homework. Lab 33's "~60 min · Controller + lightweight APs" (38) must fit one line; if not, LAB_DESC 'Controller +
   LAPs'.
5. **The phone spectrum:** 11 channel numbers at a 27-unit pitch ("10" and "11" ≈ 22 wide: a 5-unit gap). If the capture
   lint flags overlap, drop the even numbers 2, 4, 8, 10 except in channels b0–b2 (where 2, 3, 4, 5 are read) and keep 1, 3,
   5, 6, 7, 9, 11.
6. **Phonemize** the watch-list in context (Shared sections + Part 1 list) and add SPOKEN fixes before recording;
   especially CSMA/CA, U.S., the 802.11 letters, ETSI, ESS / ESSID / IBSS, dBi, the hex pairs, ExamAP / WaitingAP /
   VetLaptop, Yagi.
7. **Lint np-2-3.js alone first** (ApCell with every option, Client every kind, ClinicAir both layouts with pings and the
   roam, Spectrum every option on both layouts, ScanTable desktop + phone cards with derived values and the ghost row;
   desktop + phone; the longest texts either part gives them), then freeze its props; Part 2's [P2] needs in the same pass.
8. **The phone layouts with the most in them** (check their frames first): steering b0–b5 (two lanes + eight devices + the
   steps in the lower band), interference b4 (three plan cards), ssid b5 (the LabStrip + four chips under VetLaptop at y
   520 / 546), scan b3–b5 (the cards with brackets, derived values and the ghost row), width b4–b5 (office + 20-dot grid),
   dfs b5–b7 (the strip, the legend, the log card and the fix slot), homework (the panel from y 356: title 384, items 416 …
   540, notes 567 / 594; rows above end at 338).
9. **Alignment 2 is applied** (Lab 32 step 1 sets ExamAP to channel 1): check in Packet Tracer 8.x that AccessPoint-PT's
   Port 1 lets the channel be changed to 1 (the homework note "Step 1: ExamAP set to ch 1" depends on it).
10. **The phone Lab 32 row's line 2** "opens …2-1-backup.pkt → …2-3-waiting.pkt" (≈ 385 units from x ≈ 82) must end
    inside the row; if it doesn't, the descAppend drops the arrow and reads " · saves …waiting.pkt". The desktop next row's
    " · Lab 33 opens brightwater-2-2-core.pkt" must fit its row (else "· Lab 33: …2-2-core.pkt").
11. **Stillness:** the runs of exactly 12 words (Motion plan check) are the first places to look if stillscan reports a gap;
    add an event on a spoken word there, never a placeholder before its word.
12. **The dock chip** must leave with the title's dissolve (title-icons doesn't draw it) and return only in dfs b0.
13. **The decisions tracker:** every custom scene from bands to placements draws FeatureTracker `line` with the fills so
    far and `teaching: i` (C1b) while decision i is being taught; phones `pLayout: 'dots'` + `pPill: 'lane'`; teach.js
    scenes and the title don't draw it.
14. **ClinicAir and Pattern first:** lint ClinicAir (both layouts, both views, every overlay) and the five Pattern shapes on
    both layouts before the scenes that use them (round-1 motion: the two highest-risk drawings).
15. **dfs b6's return arrow** (ch 40 → back to ch 100, dashed amber, then the second radar ping) must read as "it goes back on
    its own", not as a second fault: no red anywhere in b6.
    Check the desktop top-lane chips (start-anchored at (40, 46)) end before x 480 in every scene that has one.

## Notes for Part 2 (decisions settled by this file; Part 2's R1–R10 answered)
- **v2 · shared-prop changes Part 2 must follow (names unchanged; nothing removed):**
  1. **ClinicAir geometry v2** (Shared sections, spec 3): desktop SW1 (480, 100), **Records moved RIGHT of SW1 to (760,
     100)**, rooms y 200–446 (exam x 60–470), ExamAP (360, 280), VetLaptop's exam spot (240, 396); phone SW1 (300, 116),
     Records (460, 116), rooms y 196–500, ExamAP (150, 262), VetLaptop (175, 432). In `exam` the free area for Part 2's
     AirScene is desktop x 490–920 **below y 150** (Records and the `rec` link sit above it) and phone x 278–516 **below
     y 180**. Cells are clipped to the room rectangles and every in-room label sits on a surface pill.
  2. **`exam` stays the half-width phone form** Part 2 relies on; Part 1's air scene uses a new layout name, `examWide`.
  3. **R9 withdrawn (noted):** no `overrides.at` / `roomsFrame` are built.
  4. **ApCell `radios`** tabs now sit BESIDE the icon ((x − 40, y + 6) "2.4" end-anchored, (x + 40, y + 6) "5"), not under
     it. **`ssid` / `bssid`** side lines are for free-standing APs only; inside ClinicAir use its new room `cards { exam |
     waiting: { o, ssid, bssid } }`.
  5. **Client:** `nameO` defaults to 0 for ClinicAir's unnamed extras (t1, t2); **R10 adopted**: `key { text: '' }` draws the
     key glyph alone, with no empty chip outline.
  6. **AirtimeLane** (exported from np-2-3a): blocks spawn at the lane's right edge on their cue and scroll left at 60 u/s
     (a block's width = its airtime, with a minimum that fits its label); no "lane seconds" placement.
  7. **FeatureTracker** gains C1 `noun` and C1b `teaching` (both default-off); Part 2 doesn't use the tracker, so nothing
     to follow there.
  8. **Part 2's intro heights** in Shared sections are now 2.2 Part 2's AS SHIPPED (`p: [48, 48, 62, 58, 80, 80, 80, 64]`).
  9. **Alignment:** Part 2's A8 (page 11's join step, fixed by the lead) is item 24 of the one list.
  10. **"autonomous AP"** is now named in ssid b5 (not b3): "Notice, too, that you set up each access point by itself. That's
      called an autonomous access point: fine for two or three, painful for thirty. Next class shows the alternative."
- **Part 2's file appeared while this draft was being finished; its "Shared requests to Part 1" were read and answered
  here:** **R1** map recap chips '1 · 6 · 11' / 'DFS: radar' / 'ESSID ≠ BSSID' **adopted** (Shared sections, the map);
  **R2** intro heights (2.2 Part 2's as built) **adopted**; **R3** `labLabel` 'Lab 34: Logins for Staff' **adopted** (this
  file had 'Lab 34: Logins and Guests'; changed in the map's spec, the plan scene, the class-plan rows and alignment 9);
  **R4** LAB_DESC texts **not taken**, as R4 itself allows (Part 1's 'Two APs, one name, roaming', 'Controller +
  lightweight APs', 'Staff logins + guest VLAN' win; Part 2's rows retype to them); **R5** spoken forms **adopted** (already
  in the spoken-number conventions and the chapter list; LAP1 / LAP2 now "lap one / two" as Part 2 reads them); **R6**
  ApCell / Client [P2] options **adopted** as written (`kind: 'lap'`, `sub`, `gate`, `clients`; `radio` = this spec's
  `arcs`; Client `kind: 'printer'`, `key`, `badge`; `ghost` existed); **R7** files **adopted** (Part 1 now takes np-2-3a–c,
  six scenes each; Part 2 takes d–f; HqAir is Part 2's own drawing, not shared); **R8** alignment A1–A7 **adopted** as items
  11–17. Part 2's narration notes are already true here: next b1 names its four topics in item order on «Encryption»,
  «logins», «guest», «controllers»; ssid b3 says WaitingAP uses "the same password and security" (Lab 32's Clinic2026!,
  never shown); "controller" is used only for the WLC sense (map b0, plan b2, steering b5 "an access point or controller
  feature", next b1).
- **Shared, settled here:** the map (`CHAPTER_2_3_MAP` with Part 2's four items in page order: change the order only if Part
  2 teaches in another order, and say so), the PATHS block, `LAB_DESC_2_3`, `labLabel` for Lab 34, both intros' heights, the
  conventions, the spoken-number conventions, the chapter pronunciation list (Part 2's acronyms are already in it), the
  shared drawings (ApCell, Client with Part 2's [P2] options, ClinicAir, Spectrum, ScanTable), the alignment list (Part 2's
  A1–A7 are items 11–17).
- **Part 1 defines (and Part 2 may use without re-teaching):** the AP as a bridge, airtime, bands and the 6 GHz rule ("needs
  WPA3": Part 2 explains WPA3 and adds Enhanced Open, alignment 3), probe requests, beacons, SSID / BSSID / ESSID / IBSS,
  roaming (Part 2's controller-coordinated roaming builds on it), one BSSID per SSID per radio, "each SSID can map to its own
  VLAN" (multi b2 promises "You'll build exactly that next class": Part 2's guest scene should call it back), the decisions
  thread (Part 2 may continue it with the page-1 table's last four rows), "autonomous AP" as a word (ssid b5: "Next class
  shows the alternative").
- **Part 1 never says** "handshake", "SAE", "PMF", "PSK", "802.1X" (except as next b1's topic name), "RADIUS", "EAP", "WLC",
  "lightweight" (except as topic names), "CAPWAP", "captive portal", "client isolation".
- **The hand-off:** Part 1's homework says Lab 32's save is "not reused" (typed on its row) and that Lab 33 won't open Lab 32's
  file but goes back to Lab 31's core file (said in b4, with "Lab 33 opens brightwater-2-2-core.pkt" typed on the next row);
  Part 2's plan scene should say it once more ("not tonight's file from Lab thirty-two").
- **Files:** Part 1 uses np-2-3a, b, c; Part 2 uses np-2-3d, e, f (its R7).

## Self-check against the build rules (docs/video-build-standard.md; v2)
- **Teaching:** every major idea has what → how → a Brightwater example → a second angle → why (air: Lab 6's bridge → one
  talker → CSMA/CA → ten laptops / walkie-talkie → the slow device; bands: units → trade-off → three cards → VetLaptop;
  steering: the problem said and drawn → four steps → 802.11v → the conditions → never switch 2.4 off → VetLaptop; channels: the arithmetic → 1 / 6 / 11 → 1, 5, 9;
  interference: co → adjacent (why it can't decode) → G1 → the pattern + Lab 32 → the road with one-lane bridges; width: bonding → three costs → 5 GHz numbering →
  office vs hospital; regulatory: domains → three things → 6 GHz → the wrong country; DFS: steps → TPC → channels → the
  North clinic → why it repeats → the fix with the open's three options answered → the boot wait; names: SSID → BSS / ESS on Lab 32 → roaming → IBSS → 2 × 2 → the scan (G2) → hidden
  SSIDs; types: infrastructure → ad hoc → Wi-Fi Direct → point to point (+ multipoint) → mesh → the kennel yard → two
  questions; antennas: shape not power → dBi → omni → flattening → directional → choosing → the parking lot → placements
  (G3) → polarization → the limit). Teacher voice: first person, check-ins, three spoken guesses answered in the next beat
  with praise, what to memorize (1 / 6 / 11, the DFS order and ranges aid, 2 × 2, the antenna order) and what can wait
  (country tables, exact angles, vendor BSSID numbering, WPA3's details, the SSID → VLAN build). ✓
- **Class framing:** title → map → plan (intro, all 8 rows) … next (map closing) → homework (rows + Lab 32 panel with its
  step numbers, start file, the file it saves and that no lab reuses it, time, evenings). ✓
- **Facts match the chapter and the labs:** the addresses table is the labs' and the chapter's; 76 number checks pass; the alignment list (items 1–24, six
  of them applied by the lead for v2) with the video's choice for each; the one statement the checks caught (G1's "every pair overlaps")
  was reworded to the chapter's model ("one and five touch at the edges"). ✓
- **Said → shown:** every beat has a table, every row a cue word spoken in that beat and in spoken order (checked by
  script), a desktop element and a phone note. ✓
- **Motion:** one main mover per beat; sets drawn from frame 1; stage changes with the old picture at 0 first; longest
  quiet ≤ 12 words; red for faults only; dissolves only. ✓
- **Phone:** layouts per scene with coordinates; labels ≥ 19; the scan as two-line cards, the 5 GHz strip in three rows, the
  band cards one at a time, the plan cards stacked; no empty half-screens. ✓
- **Marks:** none planned. ✓ **Cues:** keys scene-scoped, unique (script). ✓ **Predicts:** three, each answered aloud. ✓
- **Homework hand-off:** Lab 32's row says its time and start file (and which lab made it), then the file it saves and "not
  reused" (descAppend; no footNote under a labPanel); the labPanel lists its five steps; LabStrips name the step where an idea is taught;
  Labs 33–34 pointed to in the plan and the last homework beat, with the Lab 31 file named. ✓

## Review log
- **v1 (2026-12-24), DRAFT:** written in parallel with Part 2 (docs/video-plans/network-plus-2-3b.md). Shared sections
  written first; Part 2's file appeared near the end and its requests R1–R8 were answered in this draft (Notes for Part 2:
  R1–R3 and R5–R8 adopted, R4 not taken as R4 allows), which moved Part 1 to three scene files (a–c) and Lab 34's label to
  'Lab 34: Logins for Staff'. Checks run: plancheck.mjs (every cue word found and in spoken
  order, 0 duplicate keys, longest quiet run 12 words, phraseChunks(say, 8, 72, 40) and (9, 90, 40) 0 problems) and
  checks.py (76 PASS, 0 FAIL). 5,196 words, 120 beats, 23 scenes, ≈ 34 min at 152 wpm.
- **v1.1 (2026-12-24), DRAFT:** the lead applied alignment items 1, 2, 3, 5, 8, 12 and 13 to the chapter and labs ("Applied
  by the lead" in the alignment section). Narration aligned: homework b3 drops the "if your ExamAP shows channel six" hedge
  ("Step one has you set ExamAP to channel one, so everyone's plan matches"; cues re-keyed on «one», «channel», «matches»;
  the labPanel note is now "Step 1: ExamAP set to ch 1"); bands b5 and its pin add "or Enhanced Open on an open network" to
  match page 2's new 6 GHz row. Already matching, no change: steering b0's what-if ("Picture a dual-band access point
  there", page 2's new wording) and air b2's acknowledgments (page 1's new wording). For the build 9 rewritten. Checks
  re-run: plancheck.mjs 0 problems; checks.py all PASS.
- **v2 (2026-12-24), IN REVIEW (confirmation round):** plan review round 1 (five reviews, all graded GOOD) applied; the lead's
  chapter / lab edits (alignment 18–23) and decisions 1–6 followed. Checks re-run: plancheck.mjs 0 problems (every cue found,
  in order, unique; longest quiet run 12 words; phraseChunks 0 over budget) and checks.py (90 PASS, 0 FAIL). 5,742 words, 122
  beats (6 pins), 23 scenes, ≈ 37.8 min at 152 wpm. Per reviewer:
  - **SME:** M1 width b5 (≈ 25 channels at 20 MHz, real 80 MHz numbers), M2 regulatory b2 (all of 6 GHz in the U.S.), M3
    "a BSSID per SSID per radio" (ssid slot, pin, final b0–b1), M4 channels b2 (channel 1's edge reaches channel 3's centre)
    and L1 (Lab 32 step 2, fixed by the lead) fixed; S1–S15 all fixed (S10: the one-way `lobe` shape; S8: one bonding tier,
    169–177 marked newer rules). Skipped: none.
  - **Teacher:** M1 (road with one-lane bridges), M2 (CSMA/CD contrast), M3 (steering's problem said), M4 (country code →
    domain, said and drawn), M5 (why the tablets drop), M6 (all three open options resolved), M7 (autonomous moved to b5) fixed;
    S1–S18 fixed (S2: eight first-person lines; S6: dfs b6). Skipped: NICE "tablets the vets carry" (no learner would notice)
    and NICE bands b1's repeat (kept: it defines "channel"); NICE mesh «cost» done (the failure example fades).
  - **Motion:** M1–M20 fixed (M1 descAppend, M2–M4 ClinicAir v2, M5 C1b `teaching`, M6 `pPill: 'lane'`, M7–M8 map tags and
    code baselines, M9–M19 per scene, M20 the local decisions card); SHOULDs 1–26 fixed (26: the named glow-only events now
    move something). Skipped: none.
  - **Beginner:** M1 (analogy), M2 (the pin's rule now taught in steering b3), M3 ("almost every Wi-Fi device") fixed; S1–S14
    fixed (S10 "twice a day" = dfs b6; S12 "digging a trench"; S13 "each person's own login"). Skipped: none.
  - **Phone:** M1 / M1b (no footNote; note 2's slot cue; code geometry), M2 ClinicAir's explicit phone layout, M3 steering
    side-by-side lanes, M4–M13 per scene fixed; SHOULDs 1–16 fixed (1: "p3: 1, 6, 11"; 2: "Lab thirty-two's file"; 3: the
    shorter title sub). Skipped: none.
  - **New since round 1 (please confirm):** ClinicAir `examWide` (Part 2's `exam` stays half-width), Records moved right of
    SW1 (Part 2's free area now starts below y 150 / 180), C1b `teaching`, dfs b6 and air b6 (new beats), the next row's Lab
    33 file typed on «thirty-one» (phone CHECK, For the build 10).
- **v2.1 (2026-12-24), APPROVED:** confirmation round: SME, teacher, beginner and phone APPROVE WITH NOTES; motion NOT
  APPROVED on 12 coordinate collisions (N1–N12) + M16's remainder. Applied: every motion item (N1 SW1 name end-anchored left;
  N2 the cell clipped to the exam room in `exam` / `examWide` and the WAP line in the bridge tag; N3 wave above the band
  labels, VetLaptop's tag to its right; N4 the steering what-if frame, "phones ×12" leaving, opaque centre tags, lane labels
  vs SSID chips vs blocks; N5 seven ssid placements incl. one BSS hull and the b5 chip column; N6 multi's cable and fades;
  N7 / M16 "(most APs)", the :18 tag between rows, which lane chips leave and where the new ones go; N8 the 802.11b tags, the
  domain card's row of columns, the phone client's link; N9 bridge's tags; N10 width's rings, outlines and bars; N11 the dB
  bars under the lobe; N12 the dfs legend and count chip; and the four notes); phone's six problems and N1–N19 (incl. the
  phone `heights` line removed, notes at x 50, the Lab 33 file as the next row's second phone line, types b2–b3 coordinates);
  teacher notes 1–3 (steering b0 names Lab 32's 2.4-only AP before the what-if; interference b6 aligned to the chapter's
  "bridge that holds one car at a time"; dfs b6 "many access points move back once a fresh radar check on channel one
  hundred comes up clear, and the next time it detects radar, it moves off again, dropping the tablets each time", matching
  page 4 and the SME's hedge); beginner N1 (the move back drawn as not instant: a half-drawn arrow, a 60 s check, then the
  move) and N2 (bridge b1 reordered). Checks re-run: plancheck.mjs 0 problems, layout.py 39 frames 0 problems, checks.py 90
  PASS. 5,772 words, 122 beats, 23 scenes, ≈ 38.0 min at 152 wpm. Approved by the lead after two panel rounds; the build
  checks every frame again with the automated capture lint.
