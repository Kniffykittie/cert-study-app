# Network+ 2.2 Switching Technologies and Features — Part 1 "VLANs, trunks, and SVIs" — video plan

Status: DRAFT (v1, 2026-12-21; not yet reviewed) · Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-2-1.md
(APPROVED v3, the newest two-part plan: format, depth, shared sections), docs/video-plans/network-plus-2-1b.md (the
sibling-part pattern, and the 2.1 scenes this part builds on: stick-why, subifs, stick-walk taught access vs trunk ports,
the 4-byte tag and subinterfaces last class). Every lesson in docs/video-review-panel.md, through "Chapter 2.1 (Phase
228)", is applied up front ("Lessons applied").

Chapter 2.2 is **two videos**: Part 1 "VLANs, trunks, and SVIs" (this file, pages 1–6: switching-basics, vlans,
trunking, native-vlan, voice-vlan, svi) and Part 2 "Links and loops" (docs/video-plans/network-plus-2-2b.md, written at
the same time by a second planner: pages 7–12: link-aggregation, speed-duplex, spanning-tree, stp-election, mtu,
compare). **This file also owns the sections both parts share** and puts them FIRST so the Part 2 planner can match
them: the chapter map (`CHAPTER_2_2_MAP`), the learning path (`PATHS['network-plus']['2.2']`), the class-plan rows of
both parts, `LAB_DESC_2_2`, the conventions, the chapter pronunciation watch-list, the shared drawings in np-2-2.js
(one props spec each, with Part 2's extension points marked [P2]), and the one list of chapter / lab conflicts. When
this file was written the Part 2 file did not exist yet; anything Part 2 decides differently is reconciled in v1.1, as
2.1 did ("Notes for Part 2").

---

## Shared sections for both parts (Part 2 references these)

### Page split (decided here)
| Part | Pages (page number · section id) | Words (counted by script, scratchpad p22/words.mjs) | Reading time (share of the chapter's 95 min) |
|---|---|---|---|
| 1 "VLANs, trunks, and SVIs" | 1 switching-basics · 2 vlans · 3 trunking · 4 native-vlan · 5 voice-vlan · 6 svi | 358 + 666 + 506 + 392 + 403 + 480 = **2,805** | 2,805 / 6,110 × 95 ≈ **44 min** (spoken "about forty-five minutes") |
| 2 "Links and loops" | 7 link-aggregation · 8 speed-duplex · 9 spanning-tree · 10 stp-election · 11 mtu · 12 compare | 502 + 495 + 395 + 951 + 356 + 606 = **3,305** | 3,305 / 6,110 × 95 ≈ **51 min** |

**Why this split:** it is the series plan's split (docs/network-plus-video-plan.md "### 2.2": "Split: at
`link-aggregation`. VLAN plumbing first, then links and loops"), the chapter's own break (pages 1–6 decide WHICH ports a
frame may use; pages 7–12 decide HOW links behave and how to stay safe with more than one path: page 1's
"which / how / safe" sentence), the two halves are close in reading weight (46% / 54%), and it matches the labs: **Lab
29 needs only pages 1–6** (VLAN database, management SVI, trunks, native VLAN, access ports), while **Lab 30** (spanning
tree, LACP, plus the native-mismatch step) and **Lab 31** (SVIs and the voice VLAN, plus PortFast / BPDU guard, speed and
duplex, MTU) both need pages 7–12, so both are Part 2's homework. Part 1 points ahead to both of them where their ideas
are taught (Lab 30 at the native VLAN mismatch, Lab 31 at the voice VLAN and the layer 3 switch).

### The chapter map (`CHAPTER_2_2_MAP`, exported from ch-2-2-lesson.js, imported by ch-2-2b-lesson.js)
```
export const CHAPTER_2_2_MAP = {
  chapter: 'Chapter 2.2 · Switching',
  parts: [
    { title: 'VLANs, trunks, and SVIs', short: 'VLANs, trunks, and SVIs', minutes: <recorded>,
      items: ['VLANs and the VLAN database', '802.1Q trunks and tags', 'The native VLAN', 'SVIs', 'Voice VLANs'] },
    { title: 'Links and loops', short: 'Links and loops', minutes: <recorded>,
      items: ['Why loops are deadly', 'How spanning tree chooses', 'Link aggregation', 'Speed and duplex', 'MTU and jumbo frames'] },
  ],
}
```
- **Item order = teaching order.** Part 1 teaches SVIs BEFORE the voice VLAN (pages 6 then 5; video-only choice V1:
  Lab 31's own order is SVIs → SVI down → voice VLAN, and the voice VLAN payoff needs the Vlan50 SVI coming up), so
  'SVIs' comes before 'Voice VLANs'. **Part 2's five items are in ITS teaching order (v1.1, Part 2's R1, adopted):**
  spanning tree BEFORE link aggregation (its cold open's idle cable needs spanning tree first, and Lab 30 runs block →
  root → recovery → LACP), so 'Why loops are deadly', 'How spanning tree chooses', 'Link aggregation', 'Speed and
  duplex', 'MTU and jumbo frames' (RSTP, PortFast and BPDU guard sit under "How spanning tree chooses", page 10). Part 1's
  map b0 and next1 b1 name them in that order.
- Lengths: the `chapter` label is 23 characters ("Chapter 2.2 · Switching"); the longest item, "• VLANs and the VLAN
  database" (29 characters ≈ 319 units at 20 / 700), fits a ≈ 428-wide desktop card on one line (2.1's longest was 28);
  Part 1's card holds 5 items (70 + 28 + 18 + 5 × 36 = 296 < 372). Part 2's card holds 5 as well. Phone: the open card
  (y 104–484, items at y 220 + 34 n, the last at 356) and the other part as a one-line card ("Part 2: Links and loops",
  23 characters ≈ 240 units; "Part 1: VLANs, trunks, and SVIs", 31 ≈ 325 units, inside the ≈ 468-unit card).
- **The same map mechanics in both parts (2.1's):** `here` on the opening word, `minutesCue`, `previewCue` (this part's
  items at 35%), `itemCues` in item order, `peekCues` + `peekItemCues` for the other part (phone: the named part's card
  opens, the 1.4 swap), `peekEndCue`; closing scenes `doneCues`, `moveCue`, `nextItemCues`. Part 2's items brighten on
  Part 1's map b0 «deadly», «chooses», «bundling», «duplex», «frames» (peekItemCues, item order) and on next1 b1
  «deadly», «chooses», «bundling», «duplex», «jumbo» (nextItemCues, item order). Part 2's own map lights them on its own words and puts recap
  chips on Part 1's card (suggested: 'VLAN database', 'tags + native', 'SVIs', on its words).

### The learning path (lessons.js `PATHS['network-plus']['2.2']`; the same block in both files)
Shape = 2.1's (video → pages → one lab → video → pages → two labs → quiz):
```
'2.2': [
  { kind: 'video', part: 1 },
  { kind: 'pages', from: 1, to: 6 },
  { kind: 'labs', ids: ['ch2-2-vlans-done-properly'] },
  { kind: 'video', part: 2 },
  { kind: 'pages', from: 7, to: 12 },
  { kind: 'labs', ids: ['ch2-2-two-switches-one-loop', 'ch2-2-switch-that-routes'] },
  { kind: 'quiz' },
],
```
`classPlan()` turns it into 8 rows: "Class: video part 1" · "Read pages 1–6" · Lab 29 · "Class: video part 2" · "Read
pages 7–12" · Lab 30 · Lab 31 · "Chapter quiz". lessons.js must also change `'2.2'` in `LESSONS` from the legacy single
lesson (`{ ...LESSON_NP_2_2, audio: AUDIO_NP_2_2 }`, the v1 pilot this pair REPLACES) to an array of the two new lessons
(as `'2.1'`), and the legacy ch-2-2-lesson.js / ch-2-2-audio.js are retired in the same commit (For the build 1).

**The labs (network-plus-guide.js lines 4614–5122; short names = the title before its colon):**
| Row | Lab | Time | Opens | Saves | Who opens the save later |
|---|---|---|---|---|---|
| Part 1 homework | **Lab 29 "VLANs Done Properly"** (`ch2-2-vlans-done-properly`, intermediate) | 50 min | **brightwater-2-1-stick.pkt** (Lab 28's save, the last lab of 2.1) | brightwater-2-2-vlans.pkt | **Lab 30** (a chain: Lab 30 needs Lab 29 done) |
| Part 2 homework | **Lab 30 "Two Switches, One Loop"** (`ch2-2-two-switches-one-loop`, advanced) | 60 min | brightwater-2-2-vlans.pkt (Lab 29) | brightwater-2-2-loop.pkt | nobody |
| Part 2 homework | **Lab 31 "A Switch That Routes, and a Phone That Shares a Port"** (`ch2-2-switch-that-routes`, advanced) | 60 min | **a new file** (no `startFrom`) | brightwater-2-2-core.pkt | **Lab 33** (chapter 2.3) |

`LAB_DESC_2_2` (exported from ch-2-2-lesson.js, used by both class-plan intros; ≤ 30 characters so the phone row fits
"~time · purpose"): { 'ch2-2-vlans-done-properly': 'Audit: VLANs, mgmt, trunks' (26), 'ch2-2-two-switches-one-loop':
'Spanning tree + LACP' (20), 'ch2-2-switch-that-routes': 'L3 switch + phone + PortFast' (28) }.
`next`: Part 1 → "Next class: video part 2" (phone description = Part 2's map `short`, "Links and loops"); Part 2 →
"Next class: chapter 2.3" ("Wireless Devices and Technologies"). The LearningPath checklist on chapter page 1 shows the
same steps.

### The class-plan rows of both parts
**Intro (`class-plan` intro, both parts):** all 8 rows as full rows (the 1.8 / 2.1 decision), `previewRows: true`,
labDesc `LAB_DESC_2_2`. Heights (v1.1, Part 2's R2 adopted): **Part 1** = 2.1 Part 1's as built, `{ d: [44, 44, 72, 44, 44,
50, 50, 44], p: [58, 58, 76, 58, 58, 76, 76, 56] }` (desktop 392 ≤ 396, phone 516 ≤ 522; Lab 29's row holds its two
lines; Labs 30–31 show ONE line each, their purpose, as 2.1 Part 1's Labs 27–28 did); **Part 2** = 2.1 Part 2's as built,
`{ d: [38, 38, 38, 49.5, 66, 58, 58, 49.5], p: [54, 54, 76, 58, 62, 84, 84, 50] }` (its two lit lab rows hold two lines
each). **Lab 31's row label** is the lab's whole title (it has no colon, so teach.js's short name is all 52 characters,
"A Switch That Routes, and a Phone That Shares a Port"): both intros pass the phone form `rowDesc { l31: { p: ['Lab 31:
A Switch That Routes', '~60 min · L3 switch + phone + PortFast'] } }` (Part 2's fix; alignment item 12).
- **Part 1** (this file, scene `plan`): today = row 1, its block = rows 1–3. lineCues { l29: { desc: 'd29', opens: 'o29'
  } }. Rows light on: «video» (today), «six» (pages 1–6), «twenty-nine» (Lab 29), «two» (video part 2), «pages» (pages
  7–12), «thirty» (Lab 30), «thirty-one» (Lab 31), «quiz». Lab 29's row: "~50 min · Audit: VLANs, mgmt, trunks" /
  "opens brightwater-2-1-stick.pkt" (spoken: "the router-on-a-stick file you saved at the end of Lab twenty-eight").
  Labs 30 and 31 show their one purpose line when lit; `labSlots` is not used (no chain arrow, so no component change);
  plan b2 pulses Lab 29's row on «file» and Lab 30's on «chain» to show that Lab 30 opens Lab 29's save (said aloud).
- **Part 2** (its file, scene `plan`, as Part 2 wrote it): today = row 4, its block = rows 4–8; rows 1–3 tick "done" on
  its plan b0 «one», «six», «twenty-nine»; it uses `labSlots { cue: 'labs' }` (its own choice); Lab 30's row "~60 min ·
  Spanning tree + LACP" / "opens brightwater-2-2-vlans.pkt"; Lab 31's row "~60 min · L3 switch + phone + PortFast" / "new
  file"; the quiz row's "80% finishes the chapter".

**Homework (`class-plan` homework):**
- **Part 1** (scene `homework1`, this file): rows "Read pages 1–6" → Lab 29 → "Next class: video part 2". Sub "About 1½
  hours · 2 evenings". Evening 1 = pages 1–6 (≈ 45 min); evening 2 = Lab 29 (50 min); total ≈ 95 min = "about an hour
  and a half". labPanel "What you'll do in Lab 29" with Lab 29's own six step numbers and two notes (homework1 below).
- **Part 2** (its file; a suggestion, Part 2 decides): rows "Read pages 7–12" → Lab 30 → Lab 31 → quiz → "Next class:
  chapter 2.3". Reading ≈ 51 min, Labs 60 + 60, quiz ≈ 20: ≈ 3 h 10 min, three evenings in lab-number order, each
  reading on the evening of the lab that uses it (the 1.8 rule): e.g. evening 1 = pages 7, 9, 10 (aggregation, loops,
  the election: Lab 30's ideas) + Lab 30; evening 2 = pages 8 and 11 (speed / duplex, MTU: Lab 31 steps 5–6) + Lab 31;
  evening 3 = page 12 + the quiz. Part 2's homework should remind the learner that Lab 31 steps 1–3 (SVIs, the voice
  VLAN) are Part 1's ideas ("the desk from last class's opening"). footNote suggestion: "Keep …2-2-core.pkt: chapter
  2.3's Lab 33 opens it" (brightwater-2-2-loop.pkt is opened by no later lab).

### Conventions used in every scene (both parts; 2.1's conventions, unchanged except where marked)
- «word» = the cue word: the event fires on the FIRST occurrence of that word in this beat's SAY; «word#2» = its second
  occurrence. Every cue is one word as `normWord` sees it (lower case, letters and digits only), so «twenty-nine» =
  "twentynine", «802.1Q» = "8021q", «router-on-a-stick» = "routeronastick", «it's» = "its". **The cue KEY is the
  normalised word + the beat number** (+ `k<n>` for «word#n») unless written «word→key»; keys are scene-scoped, a new
  key per beat. Checked by script (scratchpad p22/plancheck.py, adapted from 2.1's): every cue word found in its own
  beat, 0 duplicate keys ("Motion plan check").
- **Each beat's table is its said → shown table**: one row per spoken claim, number or term: the cue, what is said,
  what appears on desktop, and what differs on the phone ("=" = the same, scaled to the phone geometry the scene's
  Phone line gives).
- **Numbers on screen are digits; numbers in SAY are words** (Spoken-number conventions below). Commands and IOS output
  are on screen; the narration names what they do and reads only the part it teaches.
- **Colour rule (both parts, 2.1's):** red ONLY for a fault the narration names (LabPC's port dark after VLAN 30 is
  deleted, its failed ping, the switch unreachable without its default gateway, the double-tagged frame delivered into
  VLAN 30 "where the attacker had no right to be"). **Amber** = "this changes / a trap / a look-alike / a what-if" (the
  allowed list being replaced, a native VLAN mismatch joining two VLANs, an SVI dropping to up/down in a deliberate
  test, the VLAN 70 what-if, the attacker laptop as a dashed what-if). **Neutral ✕** (XBadge `tone: 'neutral'`) =
  blocked or excluded BY DESIGN (a broadcast that never reaches another VLAN, reserved VLAN numbers, a reply that can't
  come back to the attacker). ✓ = `--success`. **VLANs are told apart by their labels and dashed hull outlines, never by
  hue** (no VLAN colours: 2.1 used none, and colours never mean two things, the 1.5 lesson).
- **Never scale text.** Labels ≥ 20 desktop / ≥ 19 phone units, full text colour for anything to be read; only things
  the narration sets aside are dimmed (30–40%), and nothing dimmed carries a mark. A "smaller" version of a card is a
  fresh drawing at full text size.
- **A new FULL-FRAME drawing takes the stage only after the old picture has gone to 0** (2.1 v2 rule); text that lands
  on a set-aside drawing sits on an opaque `--surface` card.
- **What "glows" / "pulses" means (2.1, motion S3):** a ≥ 0.4 s soft fill behind the object plus a 2–4% scale pop of
  its halo (never of its text), or a ring; never a colour change alone.
- **Lower bands hold at most two things at once**; single chips go to the top lane instead. **The phone top lane (y
  30–62) holds one chip at a time** (default 2.5 s for a passing chip; the dock chip "One port, two networks?" owns it at
  the end of the open and again in voice b0–b7). **Desktop top lane:** start-anchored at (40, 46), one chip at a time.
- **Every scene says what leaves.** The Set says what carries over; a beat that reuses a lane names what fades.
- **No teacher marks are planned.** Every sentence has its own event ("Motion plan check"); marks only if the
  stillness scan finds a gap, under the 3-mark rule.
- Nothing is drawn before its word; one main mover per beat; each scene's set is drawn from its first frame; a sequence
  that must finish inside its beat carries a duration (typed lines ≤ 1.2 s, a frame chip's run 0.8 s per link). **Text
  typed on a cue needs ≥ 0.6 s of narration left in its beat**; where the cue is the beat's last word, the text appears
  whole.
- "Phone:" columns and lines give the 540×675 layout (labels ≥ 19 units, nothing within 24 units of an edge, nothing
  below a text baseline of 640).
- **CLI cards are mono, never wrapped mid-field.** The phone never shows a CLI line wider than 40 characters (≈ 456
  units at mono 19); longer IOS lines get a shortened phone form, given in the beat.
- **LabStrip band:** the np-1-4 LabStrip geometry (desktop y 452, h 64 with a `sub` → bottom 516; phone y 576, h 70 →
  bottom 646, sub baseline ≤ 640). Each beat that shows one says what leaves the band.
- **Exam pins** are narrated BeatCards (`pin: { type: 'exam' }`, `say` starts "On the exam:"); the player draws them
  still on purpose (stillscan skips pins).
- **Sound effects** point at cue keys: `pop` cards and chips, `tick` steps of a list, `whoosh` a frame flooded to many
  ports, `chime` payoffs only, `buzz` a real failure only.

### Spoken-number and vocabulary conventions (both parts)
- VLAN numbers as words, the word "VLAN" (or "port", "interface") always in the same phrase as its number, never a
  sentence break between them (the 2.1 round-2 subtitle rule: "VLAN / ten" splits are fixed centrally, but the SAY
  never invites one): "VLAN ten", "VLAN twenty", "VLAN thirty", "VLAN fifty", "VLAN ninety-nine", "VLAN nine ninety-nine",
  "VLAN one". Ranges: "one thousand two to one thousand five", "one thousand six to four thousand ninety-four", "four
  thousand ninety-six", "four thousand ninety-five". Frame sizes: "one thousand five hundred", "one thousand five hundred
  eighteen", "one thousand five hundred twenty-two" (Part 2: "nine thousand", "eight thousand nine hundred seventy-two").
- Addresses: octets as words with "dot", 172 = "one seventy-two", 234 = "two thirty-four"; the CoreSW world "ten dot
  sixty-one dot ten dot one"; after a whole address is said once in a beat, only the changing part ("dot two thirty-three").
- Interfaces: "Fast Ethernet zero slash two" (Fa0/2), "G zero slash one" (Gi0/1, 2.1's convention), "port channel one"
  (Part 2). **(v1.1, Part 2's R3, adopted for both parts):** after a port's full name is spoken once in a scene, later
  beats may say "port twenty-three" (the label and its number together); the screen keeps "Fa0/23". Commands are on screen; SAY names them as words ("switchport mode access", "interface vlan", "ip
  default-gateway", "ip routing", "show vlan brief", "show interfaces trunk") only where the beat teaches that command.
- Bits and bytes: "four-byte tag", "sixteen bits", "three bits", "one bit", "twelve bits"; the TPID value "the hex value
  eight one zero zero" (on screen `0x8100`).
- **Terms Part 1 DEFINES that Part 2 uses without re-teaching:** VLAN, broadcast domain (recalled from 1.1), access
  port, trunk port, VLAN database / vlan.dat, normal / extended range, 802.1Q tag and its four fields (TPID, PCP / CoS,
  DEI, VID), the 1,518 / 1,522 frame sizes (Part 2's MTU scene reuses them), allowed list, DTP and `switchport
  nonegotiate`, native VLAN, native VLAN mismatch (CDP log), VLAN hopping by double tagging, SVI, management VLAN, `ip
  default-gateway`, layer 3 switch, `ip routing`, the SVI up/down rule, voice VLAN, PoE (recalled from 1.2), CDP (recalled
  from 1.6), LLDP-MED, CoS 5. **Part 1 names but does not teach** (Part 2 teaches): link aggregation, speed and duplex,
  spanning tree, loops, MTU and jumbo frames (map and switch-job b4 only, as topic names); PortFast and BPDU guard are not
  mentioned in Part 1 (Lab 31 step 4 is Part 2's homework).
- No red in either part except a real fault the narration names (colour rule above).

### Chapter pronunciation watch-list (shared; phonemize every entry IN CONTEXT before recording)
Proposed SPOKEN replacements (audio only; subtitles keep the SAY form). Check each with `Tokenizer().phonemize` in its
whole sentence first; add a fix only where the reading is wrong. Existing fixes stay (VLAN → "vee-lan", MAC → "mack",
ARP → "arp", PoE, LACP, BPDUs → "B P D U's", QoS → "Q O S", "PC A" → "P C eh", IPv4).
- **802.1Q** → SAY already writes "eight oh two dot one Q" (check "Q" alone at a phrase end isn't read as "queue" —
  it should be the letter, which IS "queue"; fine either way, but check it isn't "kyoo-dot"). **802.1D / 802.1w /
  802.3ad / 802.1AX** (Part 2) the same way, "eight oh two dot one D".
- **VLANs** → "vee-lans" (check the plural takes the existing fix); **vlan.dat** → SAY "vlan dot dat" → "vee-lan dot
  dat" (check "dat" isn't "D A T"); **VLAN0030** → SAY "VLAN zero zero three zero".
- **TPID** → "T P I D"; **PCP** → "P C P"; **DEI** → "D E I" (must not read "day"); **VID** → "V I D" (must not read
  "vid" as in video); **CoS** → "C O S" (must not read "coss" / "cause"); **DTP** → "D T P"; **VTP** → "V T P"; **SVI /
  SVIs** → "S V I" / "S V I's"; **CDP** → "C D P"; **LLDP-MED** → "L L D P med" (one hyphenated token; check the hyphen
  doesn't spell M E D); **LLDP** → "L L D P"; **DHCP** (existing); **SSH** → "S S H"; **SNMP** → "S N M P"; **IP** in
  "IP phone" → "I P" (check "IP phone" isn't read "ip phone"); **IT** ("only IT devices") → "I T" (must not read "it");
  **QoS** (existing).
- **Names:** BldgSW → "building switch" (2.1 fixed BldgR2 → "building R two" and NewBldg → "new building"; BldgSW is
  NEW: add "BldgSW" → "building switch", **BldgSW2** → "building switch two"; check the order of the replacement rules so
  "BldgSW2" isn't caught by "BldgSW" first); **CoreSW** → "core switch" (check; Part 2 too); **StaffPC2** → "staff P C
  two", **ExamPC2** → "exam P C two", **LobbyPC** → "lobby P C", **ImagingPC** → "imaging P C", **StaffPC / ExamPC /
  LabPC** (2.1 had them: check they read "staff P C"); **Dana**; **Brightwater**; **Cisco**.
- **Interface words:** "Fast Ethernet zero slash two" (check "Fast Ethernet" isn't one word); "G zero slash one" (2.1's);
  "Vlan fifty" (the SVI's name: same "vee-lan" fix); "switchport" → check it reads "switch port"; "default-gateway" (the
  hyphen: "default gateway"); "show vlan brief"; "nonegotiate" (not spoken: SAY says "turn negotiation off").
- **Numbers:** "one thousand five hundred twenty-two"; "four thousand ninety-four"; "nine ninety-nine" (check it isn't
  "nine hundred ninety-nine" vs "nine ninety-nine": both fine, but the subtitle must keep "VLAN nine ninety-nine" on one
  line); "two to the twelfth"; "one seventy-two dot sixteen dot forty dot two thirty-four"; "ten dot sixty-one dot fifty
  dot twenty-one".
- **(v1.1, Part 2's R9) acronyms both parts say:** STP → "S T P"; RSTP → "R S T P"; PVST+ → "P V S T plus"; PAgP →
  "pag P" (check; Cisco's own reading) or "P A G P"; MTU → "M T U"; LACP (existing); EtherChannel (one word).
- **Run every SAY through the real phraseChunks** (desktop 9 words / 90 characters, phone 8 / 72) before recording.

### Shared drawings — np-2-2.js (both parts; one spec each, Part 2's extension points marked [P2])
`src/components/guide/lessonAnims/np-2-2.js` holds the drawings BOTH parts use. Each is linted ALONE (desktop + phone,
every state, the longest text either part gives it) and its props frozen before any scene file is built. Coordinates are
defaults; a scene passes its own. Reused from earlier chapters (not re-specified): **BldgMap** + `bldgGeo` (np-2-1d.js,
exported; modes `stick`, `stick-top`, `mini`), **CmdCard** (np-2-1a.js, exported), **LabStrip** (np-1-4), **StepList**
and **LookAlikes** (np-1-7), **Dev**, **Link**, **Hull**, **L3Badge**, **Lt** (np-1-6), **Glyph** (np-1-2: `deskphone`,
`cdp-ring`, `queue`, `lock`), **Whiteboard** (np-1-5), KIT (Txt, Pill, Check, XBadge, Arrow, Burst, Chip). **TagFrame**
(np-2-1d.js) is used too and must be EXPORTED (it's a plain `function` today: component change C1).

**1 · CoreMap** (NEW; Part 1 open, svi-route, svi-up, voice; [P2] Part 2's Lab 31 scenes: PortFast / BPDU guard with
RogueSW, speed / duplex on Fa0/2). The Lab 31 world: CoreSW (3560-24PS, layer 3) with StaffPC2 on Fa0/1 (VLAN 10,
10.61.10.10), ExamPC2 on Fa0/2 (VLAN 20, 10.61.20.10), the IP Phone 7960 on Fa0/3 (PoE; voice VLAN 50) and LobbyPC
plugged into the phone's PC port (VLAN 10, DHCP), [P2] RogueSW on Fa0/4. Props: `layout` ('desk' | 'core'); `nodes { id:
{ o, hi, name, nameO, addr, addrP, addrO, dark, ghost } }` for CoreSW, StaffPC2, ExamPC2, Phone, LobbyPC, [P2] RogueSW;
`links { id: { o, p, hi, cut, dashed, flow } }` for fa1, fa2, fa3 (CoreSW–Phone), pcport (Phone–LobbyPC), [P2] fa4;
`portTags { fa1 | fa2 | fa3 | fa4: { text, o, hi } }` (at 30% of the link from CoreSW, 19 / 700, own lane right of the
link); `svis { v10 | v20 | v50: { o, p (typing), text, hi, state: 'up/up' | 'up/down' } }` (a row of small dashed boxes
ABOVE CoreSW; text e.g. "Vlan10 · 10.61.10.1"); `hulls { d10 | d50: { o, p, glow, label } }` (dashed outlines: d10 around
LobbyPC (and StaffPC2 in `core`), d50 around the phone; labels "VLAN 10 · data" / "VLAN 50 · voice"); `phoneCut` (0..1:
the phone's cutaway: a tiny 3-port switch drawn inside the phone body with "to switch" / "PC port" / "phone" labels);
`l3` (0..1, the np-1-6 L3Badge on CoreSW); `fileTag { text, o }` (a small tag under CoreSW's name: "new file · Lab 31").
Geometry:
- `desk`, desktop: CoreSW (300, 130) s 1, name "CoreSW" (300, 172); the Phone as Glyph `deskphone` s 2.2 at (300, 330),
  name "IP phone" under it (300, 378); LobbyPC (480, 330) Dev `pc`, name "LobbyPC" (480, 372); link fa3 CoreSW → Phone
  (vertical, x 300, y 152–306), its port tag "Fa0/3" start-anchored at (312, 196); pcport Phone → LobbyPC (horizontal,
  y 330, x 336–446). Addresses under the names (y 402, mono 19). The right column x 560–920 is free for cards
  (pools, the StepList). Phone: CoreSW (150, 120), Phone (150, 300), LobbyPC (380, 300); names y 344; addresses y 368
  (mono 19, "10.61.50.21" ≈ 125 units); the lower band y 420–640 free.
- `core`, desktop: CoreSW (480, 150), SVI row y 64–96 (three 170-wide boxes centred at x 300 / 480 / 660); StaffPC2
  (200, 360), ExamPC2 (400, 360), Phone (600, 360) with LobbyPC (600, 470) under it ([P1] hidden until voice; [P2]
  RogueSW (800, 360)); names y 402, addresses y 426. Phone: CoreSW (270, 170), SVI row y 70–98 (three 150-wide boxes at
  x 100 / 270 / 440, text "Vlan10 · .10.1"), StaffPC2 (80, 330), ExamPC2 (220, 330), Phone (360, 330), LobbyPC (360,
  430), [P2] RogueSW (480, 330) (names y 368; addresses y 390, short forms "….10.10" when two are side by side).

**2 · FrameBar** (NEW; Part 1 tag b1–b6 and b10; [P2] Part 2's MTU scene: 1,500 / 1,518 / 1,522 / 9,000). An Ethernet
frame as a row of labelled cells, NOT to scale (a small "not to scale" tag at its right end): Dst MAC (6) · Src MAC (6) ·
[802.1Q tag (4)] · Type (2) · Data (≤ 1,500) · FCS (4). Props: `o`; `cells { dst | src | tag | type | data | fcs: { o,
hi, label, bytes, bytesO } }`; `tagSlide` (0..1: the bar splits after Src MAC and the tag cell slides in from above);
`typeGhost` (0..1: a dashed outline where Type used to start, the TPID's position); `zoom` (0..1: a 32-bit ruler drops
under the tag cell, split 16 | 3 | 1 | 12 with field names TPID / PCP / DEI / VID and value lines `zoomVals { tpid:
'0x8100', pcp: '0–7', dei: '0/1', vid: '20' }`, each `{ o, p, hi }`); `sizes { o, h14, d1500, f4, total, tag4 }` (a
size line under the bar: "14 + 1,500 + 4 = 1,518", "+ 4 tag = 1,522", each part on its own cue); [P2] `dataText`
(retype the data cell, e.g. "≤ 9,000", for jumbo frames). Geometry: desktop bar x 60–900, y 330–378 (cells 140 / 140 /
110 / 100 / 250 / 100 wide with the tag in; 160 / 160 / – / 110 / 270 / 100 without), labels 20 / 800 inside, byte
counts 19 under (y 400); zoom ruler y 430–470, value lines y 494; sizes line y 494 (never on with the zoom). Phone: bar
x 24–516, y 400–444, short labels "Dst" / "Src" / "Tag" / "Type" / "Data" / "FCS" (19 / 800), bytes under (y 466); zoom y
490–524 with names, values y 552; sizes on two lines y 552 / 580.

**3 · SwitchPair** (NEW; Part 1 native and hopping; [P2] Part 2's loop / LACP scenes: two links, a blocked port, Po1).
The Lab 30 pair: BldgSW (left) and BldgSW2 (right) joined by a trunk on Fa0/23 ([P2] and Fa0/24), LabPC under BldgSW,
ImagingPC under BldgSW2, a spare BldgSW port with an optional ghost attacker laptop. Props: `links` (1 | [P2] 2);
`trunks { t23 | [P2] t24: { o, hi, flow, ends: { a: { text, o, hi, warn }, b: { … } }, [P2] blocked, [P2] bundle } }` (the
end tags sit ABOVE the link at 18% / 82% of its length, e.g. "native 1" / "native 999"); `nodes { BldgSW, BldgSW2,
LabPC, ImagingPC, Attacker: { o, hi, ghost, name, sub } }`; `hulls { v1a | v999b | v30b: { o, label, glow } }` (dashed
outlines: VLAN 1 around the spare port + attacker on BldgSW's side, VLAN 999 on BldgSW2's side, VLAN 30 around
ImagingPC); `labTag { text, o }` ("Lab 30 · imaging room", over BldgSW2); `whatIf` (0..1, an amber dashed frame + tag
"what if" around the whole pair). Geometry: desktop BldgSW (260, 210), BldgSW2 (700, 210), trunk y 210 (x 316–644) [P2]
two trunks y 196 / 224; end tags y 180; LabPC (180, 370), spare port tag + Attacker (360, 370), ImagingPC (700, 370);
names y 412; the band y 440–516 is free for one card (the CDP log line, the step list). Phone: BldgSW (130, 180), BldgSW2
(410, 180), trunk y 180 (x 186–354), end tags y 150 (19 / 700, "native 1" ≈ 90 units each), LabPC (80, 330), Attacker
(220, 330), ImagingPC (410, 330), names y 370; the lower band y 420–640 free.

**Part 2's extension points (v1.1: Part 2's R4–R6, adopted as written in its section "Shared drawings: Part 2's
extensions"; each default-off, so Part 1's frames are unchanged):** **SwitchPair** `links: 2` (t24 under t23), `t24`
`blocked`, `roles` / `ports` / `cost` pills in label lanes above and below the links, `bundle` (the Po1 hull), `flows`,
`copies` (the storm), `stub` (a router stub over BldgSW), `mini` (an icon-only s 0.45 form); Part 2 passes its own
positions (desktop BldgSW (220, 210) / BldgSW2 (740, 210), links y 196 / 224; phone (130, 200) / (410, 200)). **CoreMap**
`core` with `svis` off, `jack4`, `fa4` (with `cross`), `rogue`, `errdisabled`, `timers`, plus this file's `portTags`.
**FrameBar** `mtuBracket`, `totalBracket` (never with `sizes` on), `jumboRow` (to scale), `dataText`. BldgMap
(np-2-1d.js) needs nothing new from either part.

### Scenes → files (both parts)
| File | Part | Scenes | Drawings that live in it |
|---|---|---|---|
| np-2-2.js | both | — | CoreMap, FrameBar, SwitchPair |
| np-2-2a.js | 1 | open, switch-job, vlans, vlan-db, tag, trunk-config (6) | LearnCard, AuditCard, VlanLine (AuditCard exported to np-2-2b.js) |
| np-2-2b.js | 1 | native, hopping, svi-mgmt, svi-route, svi-up, voice, final (7) | IfBriefCard, StickVsSvi, PhoneSteps |
| np-2-2c.js | 2 | open, loop, stp, bridge-id, election, slow-link (Part 2's file, R7) | Part 2's MacCard, TtlCards, WallLoop, CityTree, StepsRail, BridgeIdBar, PriorityLadder, ElectionTri, WB_DECK_22B |
| np-2-2d.js | 2 | imaging, rstp, edge, lacp, hashing | StpClock, LogLine, ModeGrid, HashBox, SpeedMeters, RuleList |
| np-2-2e.js | 2 | duplex, mismatch, mtu, jumbo, symptoms, final | DuplexLink, CounterCards, UseChips, HopPath, PacketSum |
title, map, plan, next1 and homework1 (and Part 2's title, map, plan, next and homework) use teach.js and need no scene
file. LessonPlayer.js imports np-2-2a … np-2-2e (np-2-2.js comes with them); np-2-2.js is built, linted alone and frozen
first.

---

## Chapter and lab alignment (both parts; the ONE list)
Problems found where the chapter pages, the labs and the videos disagree. **Nothing here is applied by this plan** (the
brief: point them out, don't fix the chapter or labs), and **no item is MUST**: both videos are written to work with the
files as they are. Each item says what the video does about it.
1. **Three different "North" clinics across the labs.** Lab 31 (network-plus-guide.js lines 4950–4951, 5117) builds "the
   North clinic's new core" with the addresses **10.61.10.0/24, 10.61.20.0/24, 10.61.50.0/24**; Labs 33–43 keep calling
   that file "the North clinic". But chapters 1.6–2.1's three-clinic model has a router named **North** with loopback LANs
   **10.1.0.0/22** (Labs 18, 22, 26), and chapter 3.5's Lab 50 (lines 7741–7778) says "Brightwater has bought the North
   clinic across town… North gets its own block, **10.62.0.0/16**, so it can never overlap with **headquarters'
   10.61.0.0/16**", i.e. 10.61.x is headquarters there. A learner who follows the story meets three different North
   clinics. **FIXED in the book (lead, commit 24f8549):** the 10.61 network is now "headquarters" in Labs 30–38 and chapter 2.4; North is always the separate 10.62 clinic. The video says "headquarters' renovated closet". (Original note: the video followed Lab 31 exactly ("the North clinic's renovated closet… a different Packet Tracer file,
   built from scratch in Lab thirty-one", svi-route b0, with a "new file · Lab 31" tag) and never calls it HQ or links it
   to the three-clinic routers. Suggested fix (owner's call; it touches 20+ labs): rename Lab 31's site in its briefing /
   description / debrief to "the main clinic's renovated wing" (so 10.61.x = headquarters everywhere, matching Lab 50),
   or leave the labs and accept the drift. Either way, the Part 2 video should say the same as this one.
2. **Page 3's walkthrough sends ExamPC's frame "to the second switch"; Lab 29 has no second switch** (ch-2-2.js lines
   87–91; BldgSW2 is added in Lab 30). The video follows the frame up the trunk to NewBldg (Lab 28's router on a stick,
   tag b7–b8) and shows the two-switch case as Lab 30's BldgSW → BldgSW2 with LabPC / ImagingPC in VLAN 30 (tag b9).
   Edit: none needed; optional `old`: `The switch needs to send it across the trunk to the second switch, so it adds a tag: VID 20.` → `new`: `The switch needs to send it across a trunk (to another switch, or up to a router doing router on a stick), so it adds a tag: VID 20.` and line 90's `The second switch reads VID 20` → `The receiving switch (or router) reads VID 20`.
3. **Page 6's management example uses 192.168.99.2 / .1; Lab 29 uses 172.16.40.234 / .233 in VLAN 99** (ch-2-2.js line
   154 vs network-plus-guide.js lines 4677–4692). CHECK svi 1 already uses the lab's 172.16.40.234. The video uses the
   lab's numbers (svi-mgmt b2). Optional edit: replace the page's example with the lab's (`interface vlan 99, ip address
   172.16.40.234 255.255.255.248, then ip default-gateway 172.16.40.233`), so the page, the check and the lab agree.
4. **Lab 31 mixes both parts' topics.** Steps 1–3 (SVIs, an SVI going down, the voice VLAN) are Part 1's pages 5–6;
   steps 4–6 (PortFast + BPDU guard, speed / duplex, MTU) are Part 2's pages 8, 10, 11. So Lab 31 is Part 2's homework,
   and Part 1 teaches its first half a class before the lab (voice b11: "after next class"). Edit: none; Part 2's
   homework reminds the learner (Shared sections).
5. **Page 4 says the native mismatch is triggered "in this chapter's second lab"** (ch-2-2.js line 112) = Lab 30 step 6,
   which needs the port channel (Part 2). Consistent; the video says "in Lab thirty, after next class" (native b4).
   Edit: none.
6. **Lab 30's mismatch direction.** Lab 30 step 6 sets **BldgSW2's** port channel back to native 1 while BldgSW stays on
   999; the log on BldgSW2 reads "…on FastEthernet0/23 (1), with BldgSW FastEthernet0/23 (999)". Page 4's prose is
   generic. The video's predict (native b2–b3) uses exactly the lab's direction: BldgSW 999, BldgSW2 set back to 1,
   untagged VLAN 1 traffic from BldgSW2 lands in VLAN 999 on BldgSW. Edit: none.
7. **VTP wording, page 2 vs Lab 30.** Page 2's note (line 65): "Brightwater's switches are left in the default mode,
   which is why a VLAN can appear on its own"; Lab 30 step 1's checkpoint (line 4824): "nothing copies VLANs between them
   (VTP… isn't set up)". Both are true (the default server mode with no VTP domain creates VLANs locally and propagates
   nothing), but a learner may read them as a contradiction. The video says only what both agree on (vlan-db b10–b11: the
   default mode creates a VLAN when a port is assigned to it; VTP copies VLAN lists "when it's set up"). Optional edit to
   page 2's note: `which is why a VLAN can appear on its own.` → `which is why a VLAN can appear on its own (with no VTP domain set, nothing is copied between them; each switch keeps its own list, as Lab 30 shows).`
8. **The DHCP addresses in the open and voice scenes.** Lab 31 step 3 excludes .1–.20 in both pools and says the phone
   gets "an address in 10.61.50.x" and LobbyPC "one in 10.61.10.x (from .21 up)". The video shows **10.61.50.21** and
   **10.61.10.21** (the first free address of each pool, which is what Packet Tracer's DHCP server hands out first). For
   the build 4: confirm in Packet Tracer; if a different address comes back, the video shows "10.61.50.x" / "10.61.10.x"
   instead and the narration says "an address in the fifty network" (no other change).
9. **The "allowed vlan replaces the list" trap is chapter 3.1's page, not 2.2's** (the series plan's trunking angle;
   Lab 39's CR-1042 incident). The video teaches it in one beat as a job habit (trunk-config b4, an amber what-if with
   VLAN 70, the VLAN chapter 3.1's lab uses), with the `add` keyword; no quiz item depends on it. Optional page-3 edit
   (one sentence after the allowed-list sentence, line 92): `Careful: switchport trunk allowed vlan replaces the whole list; to add one VLAN to an existing list, use switchport trunk allowed vlan add 70.`
10. **Page 1's flooding wording and Part 1's teaching order** (no edit): page 1 says unknown and broadcast frames are
    flooded "out every other port in the same VLAN" before page 2 defines a VLAN; the video says it and flags it ("Hold
    on to the last four words", switch-job b2), then pays it off in vlans b2.

11. **Voice priority needs QoS turned on; Lab 31 doesn't turn it on.** Page 5 (line 137) says the phone sets CoS 5 and
    "The switch queues those frames ahead of data"; on a real Catalyst switch that needs QoS enabled and the phone port
    trusted (`mls qos`, `mls qos trust cos`), which Lab 31 never configures (its tip, line 5120, says so) and chapter 5.4's
    Lab 73 adds later. The video hedges every priority claim ("calls can get priority", open b2 and voice b9; "a switch
    with QoS turned on queues those frames ahead", voice b5) and the exam scenario says "a voice VLAN with QoS". Optional
    page-5 edit: `The switch queues those frames ahead of data.` → `A switch with QoS enabled (and set to trust the phone's marking) queues those frames ahead of data.`

12. **Lab 31's title has no colon** (network-plus-guide.js line 4946: "A Switch That Routes, and a Phone That Shares a
    Port"), so teach.js's short lab name (the title before its first colon) is all 52 characters and runs off a phone
    class-plan row (found by Part 2's plan b2). Both intros pass a phone `rowDesc` for the row (Shared sections). Optional
    lab edit, the smallest that gives a short name: `title: 'A Switch That Routes, and a Phone That Shares a Port',` →
    `title: 'A Switch That Routes: SVIs, a Voice VLAN, and Edge Ports',` (Labs 29 and 30 already use "Name: subtitle").
13+. **Part 2's own findings** (its R8: items about pages 7–12 and Labs 30–31) are appended here in v1.1 from its section
    "Chapter and lab alignment (Part 2's items)", renumbered from 13, so the chapter keeps ONE list.

**Video-only choices (no chapter edit; listed so reviewers don't flag them):**
- **V1** SVIs (page 6) are taught BEFORE the voice VLAN (page 5): Lab 31's order (steps 1–2 SVIs, step 3 the voice
  VLAN), and the voice payoff (voice b6) shows the Vlan50 SVI turning up/up when the phone arrives. The homework reads
  pages in page order. The map's items follow the teaching order.
- **V2** The cold open and the voice payoff are in Lab 31's world (CoreSW, a new file); every other Part 1 scene except
  svi-route / svi-up is in Lab 29's world (BldgSW, the new building). The two worlds are never drawn together, and the
  switch between them is spoken once with a file tag (svi-route b0); the open names the site and Lab 31 once.
- **V3** The two-switch pictures (tag b9, native, hopping) use Lab 30's BldgSW + BldgSW2 with LabPC and ImagingPC in VLAN
  30 (the chapter's generic examples use VLAN 20). Labelled "Lab 30" on screen; the hopping attack is an amber what-if
  ("Picture both ends still on the default").
- **V4** The allowed-list trap (alignment 9) and the VLAN 70 what-if.
- **V5** VTP is named in one beat as "can wait" (vlan-db b11); no quiz item or lab step needs more.

---
## Goals (Part 1)
- Objective 2.2 ("Given a scenario, configure switching technologies and features.", objectives.js line 93) has **10
  official leaf bullets**. **Part 1 teaches 5 of them fully**, all in the video, none left to the reading: **VLAN
  database** (vlans, vlan-db), **Switch virtual interface (SVI)** (svi-mgmt, svi-route, svi-up), **Native VLAN** (native,
  hopping), **Voice VLAN** (voice), **802.1Q tagging** (tag, trunk-config). Part 2 owns the other five (Link aggregation,
  Speed, Duplex, Spanning tree, Jumbo frames).
- The chapter's `supporting` topics on Part 1's pages, both taught: **how a switch forwards; which setting solves which
  problem** (switch-job) and **access ports and VLAN numbering** (vlans b6–b7, vlan-db b3–b6). (Page 1's third
  supporting topic, MTU and frame sizes, is Part 2's; tag b10 gives the 1,518 / 1,522 numbers because page 3 states them
  and QUIZ 19 asks.)
- What Part 1 must make understood (each idea = what it is → how it works step by step → a Brightwater example → a
  second example or angle → why it matters, job + exam):
  - a switch's job (learn from the source, forward by the destination, flood unknown and broadcast frames WITHIN the
    VLAN), on chapter 1.1's four-PC switch; the chapter's three families of settings (which ports / how links behave /
    more than one path) and the exam's "symptom → setting" shape;
  - VLAN = a separate layer 2 network = a broadcast domain, normally one subnet; inter-VLAN traffic must be routed, which
    is where rules go; three reasons (smaller broadcast domains, security rules, no recabling); access port = one VLAN,
    untagged, the device never knows; BldgSW's three VLANs (Lab 28's build) and ExamPC's broadcast staying in VLAN 20
    (up the trunk to its gateway); `switchport mode access` / `switchport access vlan 20`; `show vlan brief` (trunk ports
    not listed under any VLAN, Lab 29 step 1);
  - the VLAN database: vlan.dat in flash, separate from the running config, survives a reload; the ranges (1 default,
    can't delete; 2–1001 normal; 1002–1005 reserved; 1006–4094 extended, in the running config; 0 and 4095 never); a
    deleted VLAN's ports stay assigned and go inactive until it's recreated (Lab 29 step 2: Fa0/3, "(Inactive)", LabPC's
    ping to 172.16.40.193 fails); assigning a port to a missing VLAN creates it (VLAN0040); VTP named as "can wait";
  - 802.1Q: why trunks need tags; the 4-byte tag after the source MAC; TPID 16 bits 0x8100 where the type field was; PCP
    3 bits 0–7 (voice 5); DEI 1 bit; VID 12 bits → 4,096 values, 0 and 4095 reserved → 1–4,094 (predict G1); ExamPC's
    frame tagged VID 20 up Gi0/1 to NewBldg's G0/0.20 (Lab 28); the two-switch angle (Lab 30's BldgSW → BldgSW2, VID 30,
    ImagingPC); end devices never see tags; 1,518 → 1,522 bytes;
  - trunk configuration: `switchport mode trunk`; carries every VLAN by default (1-1005 in Packet Tracer, 1-4094 on a
    real switch); the allowed list and why (Lab 29 step 4: Gi0/1 10,20,30,99; Gi0/2 10 only, BldgR2 being VLAN 10's HSRP
    standby); the "allowed vlan replaces the list" job trap and `add` (V4); tagged / untagged member wording; DTP, the
    risk, mode access + negotiation off (Lab 29 step 6's "Negotiation of Trunking: Off");
  - native VLAN: untagged on a trunk, VLAN 1 by default, untagged arrivals belong to it, why it exists (tag-unaware
    devices, CDP/DTP); rule one, match (predict G2, Lab 30 step 6's exact direction, the CDP log); rule two, not VLAN 1
    (double-tagging VLAN hopping step by step, one-way); the fix (an unused native VLAN on both ends, access ports out of
    VLAN 1; Lab 29 step 5's VLAN 999 + the routers' `dot1Q 999 native`; tagging the native VLAN as an option);
  - SVI: a virtual layer 3 interface for a VLAN (`interface vlan N` + an address); use 1, managing a layer 2 switch
    (BldgSW's VLAN 99, 172.16.40.232/29, .233 NewBldg, .234 the SVI; `ip default-gateway` and WHY; CHECK svi 1's
    scenario); use 2, routing on a layer 3 switch (CoreSW, one SVI per VLAN + `ip routing`, two C routes; router on a
    stick vs SVIs); the up/up rule (not shut, VLAN exists, an active port), Vlan50 up/down with no phone, Fa0/2 shut →
    Vlan20 up/down and its route gone (predict G3, Lab 31 step 2), BldgSW's Vlan99 up because trunk Gi0/1 carries it,
    `interface vlan 1` starts shut;
  - voice VLAN: the shared jack and the phone's built-in switch; access VLAN 10 + voice VLAN 50 on Fa0/3; the five steps
    (PoE, CDP / LLDP-MED, the phone tags voice VID 50 with CoS 5 and the switch queues it first, DHCP VOICE → 10.61.50.21
    with the Vlan50 SVI coming up/up, the PC untagged → VLAN 10 → STAFF → 10.61.10.21); still an access port, not a trunk;
    why (separate subnets / scopes / rules, priority, one cable); the two exam scenarios.
- Reading-only on Part 1's pages (named in the video at most, detail left to the page): VTP's server / client /
  transparent modes and the revision number (page 2's note; vlan-db b11 names VTP and its danger), the extended range's
  "unless VTP version 3" (page 2's table), the vendor-terms table's PVID wording (page 3; trunk-config b5 says the first
  two rows), the router-on-a-stick vs SVI table's exact rows (page 6; svi-route b4–b5 speak each contrast).
- Labs (network-plus-guide.js, chapter '2.2'): **Lab 29 follows this video** (shared learning path):
  - **Lab 29 "VLANs Done Properly: Database, Management, Trunks, and the Native VLAN"** (`ch2-2-vlans-done-properly`,
    50 min, opens **brightwater-2-1-stick.pkt**, Lab 28's save; saves **brightwater-2-2-vlans.pkt**, which Lab 30 opens).
    Everything it needs is taught here: step 1 vlan.dat (vlan-db b1–b2), step 2 delete / restore VLAN 30 (vlan-db
    b7–b9), step 3 management VLAN 99 + SVI + default gateway + NewBldg's G0/0.99 (svi-mgmt b1–b5; homework1 b3 note),
    step 4 allowed lists (trunk-config b1–b3), step 5 native VLAN 999 on both ends and on the routers (hopping b5–b6;
    homework1 b3 note), step 6 the desk port's "Negotiation of Trunking: Off" (trunk-config b6–b7). Its six
    checkpoints: vlan.dat (vlan-db b1), "its port's VLAN no longer existed" (vlan-db b8–b9), "to reply to devices in other
    subnets" (svi-mgmt b4), "it keeps other VLANs off that link" (trunk-config b2–b3), "no device lives there to start
    double tagging" (hopping b5), "no device can talk it into a trunk" (trunk-config b6–b7).
  - **Lab 30** is pointed to at tag b9 (the imaging room's switch), native b2 and b4 ("You'll trigger that message
    yourself in Lab thirty, after next class"); **Lab 31** at map b2, svi-route b0 (the new file), voice b11 ("after next
    class"). Both are Part 2's homework.

### Quiz map (every item on Part 1's pages → where this video teaches it)
Positions in src/data/guides/network-plus/ch-2-2-practice.js (PRETEST 1–5, CHECKS by page, QUIZ 1–22).
| Item | Answer | Taught in |
|---|---|---|
| PRETEST 1 what the 802.1Q tag tells the receiving switch | which VLAN | tag b0 ("has to know which VLAN each frame belongs to"), b4, b7–b9 |
| PRETEST 3 phone + PC need different VLANs on one port | voice VLAN | voice b1–b7 |
| CHECK switching-basics 1 frame to an unlearned MAC | floods it within the VLAN | switch-job b2–b3, vlans b3 |
| CHECK switching-basics 2 calls break up during downloads | voice VLAN with QoS | voice b10, final b2 |
| CHECK vlans 1 where the VLAN database is stored | vlan.dat in flash | vlan-db b1–b2 |
| CHECK vlans 2 ports of a deleted VLAN | inactive until recreated | vlan-db b8–b9 (A "move to VLAN 1" is named and refused in b9) |
| CHECK trunking 1 size of the tag | 4 bytes | tag b1, b2 ("Inside those four bytes"), pin |
| CHECK trunking 2 why an allowed list | keeps other VLANs off | trunk-config b2–b3 |
| CHECK native-vlan 1 what crosses untagged | native VLAN frames | native b0 |
| CHECK native-vlan 2 stop double tagging | move native to an unused VLAN | hopping b5 (C "VLAN 1 for user ports" refused in b0/b5) |
| CHECK voice-vlan 1 PC traffic on access 10 + voice 50 | untagged, VLAN 10 | voice b7–b8 |
| CHECK voice-vlan 2 how the phone learns the voice VLAN | CDP or LLDP-MED | voice b4 |
| CHECK svi 1 SVI 172.16.40.234 unreachable from another subnet | ip default-gateway | svi-mgmt b4–b5 (B "ip routing" refused in b6) |
| CHECK svi 2 VLAN 20 SVI up/down | no port in VLAN 20 up | svi-up b1–b3 |
| QUIZ 1 VLAN that can't be deleted | VLAN 1 | vlan-db b3 |
| QUIZ 2 what an access port sends the PC | untagged frames | vlans b6, tag b9 |
| QUIZ 3 tag field with the VLAN number | VID | tag b4 |
| QUIZ 4 why DTP is turned off | a rogue device could form a trunk | trunk-config b6 |
| QUIZ 5 native 1 vs 999 | untagged frames cross into a different VLAN | native b2–b3, b5 |
| QUIZ 6 phones work, PCs behind them don't | check the access VLAN | voice b10, final b2 |
| QUIZ 7 phone's priority value | 5 | tag b3, voice b5 |
| QUIZ 8 layer 3 switch routing VLANs 10 and 20 | an SVI per VLAN + ip routing | svi-route b1, b5 |
| QUIZ 9 why SVIs beat router on a stick | no trip up a trunk and back | svi-route b2, b4 |
| QUIZ 19 full-size tagged frame | 1,522 bytes (page mtu, Part 2 too) | tag b10 |
| QUIZ 21 matching native / voice / SVI / port channel (page compare) | — | native, voice, SVI taught here (final b4–b5); port channel is Part 2's |
| CHECK compare 2 SVI vs subinterface | switch vs router port | final b5, svi-route b4 |
| CHECK compare 1 matching symptoms (native mismatch row) | — | native b4, final b1; the other three rows are Part 2's |
Items on Part 2's pages that Part 1 touches: QUIZ 22 (a native VLAN mismatch log is NOT a loop symptom: native b4 says
where that message comes from). **Nothing on Part 1's pages is answerable only from the reading.**

### Coverage (5 leaf bullets + 2 supporting topics → scenes)
switching-basics → switch-job · vlans → vlans, vlan-db · trunking → tag, trunk-config · native-vlan → native, hopping ·
svi → svi-mgmt, svi-route, svi-up · voice-vlan → voice (+ open) · all → final. VLAN database: vlan-db b0–b12, vlans b7 ·
802.1Q tagging: tag b0–b11, trunk-config b0–b7 · Native VLAN: native b0–b5, hopping b0–b6 · SVI: svi-mgmt b0–b6,
svi-route b0–b5, svi-up b0–b5 · Voice VLAN: open b0–b3, voice b0–b11.

## Length
Counted by script from the SAY lines below (scratchpad p22/plancheck.py; pins included): see "Motion plan check" for the
per-scene table and the totals. The series plan's ~16.5 min predates the build standard and its depth rule (each idea:
what → how → a Brightwater example → a second angle → why); five leaf bullets with two Brightwater worlds, three
predicts, and the slow parts the brief names (the tag fields, the SVI up / down conditions) need about twice that.
- No duration is spoken for the video itself (the map shows the recorded minutes on its `minutesCue`); the homework's
  "about forty-five minutes" for pages 1–6 (2,805 of 6,110 words × 95 min ≈ 44) and Lab 29's "about fifty minutes" (the
  lab file) are spoken once each.

## Addresses and names (one source of truth: the labs; every number below checked by script, "Motion plan check")
- **Brightwater Veterinary Clinic**; mentor **Dana**; the learner is the junior tech. No other people.
- **The new building (Labs 21, 28, 29, 30; STICK_TOPOLOGY / VLANDONE_TOPOLOGY, network-plus-guide.js lines 195–216):**
  **NewBldg** (2911): G0/0.10 **172.16.40.125**, G0/0.20 **.129**, G0/0.30 **.193**, HSRP VIP **172.16.40.1** (VLAN 10's
  gateway), and from Lab 29 step 3 **G0/0.99 172.16.40.233/29**, from step 5 **G0/0.999 (encapsulation dot1Q 999
  native, no address)**. **BldgR2** (2911): G0/0.10 **172.16.40.126** (HSRP standby for VLAN 10 only). **BldgSW** (2960):
  **Gi0/1** trunk to NewBldg G0/0, **Gi0/2** trunk to BldgR2 G0/0, **Fa0/1 StaffPC** (VLAN 10 Staff, **172.16.40.2**,
  subnet 172.16.40.0/25), **Fa0/2 ExamPC** (VLAN 20 Exam, **172.16.40.130**, 172.16.40.128/26, gateway .129), **Fa0/3
  LabPC** (VLAN 30 Lab, **172.16.40.194**, 172.16.40.192/27, gateway .193); unused Fa0/4–Fa0/24 in VLAN 1. Lab 29 adds
  **VLAN 99 "Mgmt"** (SVI **Vlan99 172.16.40.234 255.255.255.248**, `ip default-gateway 172.16.40.233`; the block
  172.16.40.232/29 is chapter 1.7's spare), **VLAN 999 "NativeUnused"** (no ports; native on Gi0/1 and Gi0/2), allowed
  lists **Gi0/1: 10,20,30,99** and **Gi0/2: 10** (before: "1-1005" in Packet Tracer, "1-4094" on a real switch). The
  imaging room's block **172.16.40.240/28** (Lab 21) is never shown in Part 1.
- **The imaging room (Lab 30, LOOP_TOPOLOGY lines 218–230; shown in Part 1 only as Lab 30 previews):** **BldgSW2**
  (2960) on **Fa0/23** (and Fa0/24, Part 2's) to BldgSW Fa0/23 (crossover), **ImagingPC** on BldgSW2 Fa0/1, VLAN 30,
  **172.16.40.195/27**, gateway .193. The native mismatch (Lab 30 step 6): BldgSW2's side set to native 1, BldgSW's 999;
  BldgSW2's console logs `%CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered on FastEthernet0/23 (1), with
  BldgSW FastEthernet0/23 (999)`.
- **Headquarters' renovated closet (Lab 31, CORE_TOPOLOGY lines 232–247; a new file, brightwater-2-2-core.pkt):**
  **CoreSW** (3560-24PS, layer 3, PoE ports): **Vlan10 10.61.10.1/24**, **Vlan20 10.61.20.1/24**, **Vlan50 10.61.50.1/24**,
  `ip routing`; **StaffPC2** Fa0/1 VLAN 10 **10.61.10.10** (gw .1); **ExamPC2** Fa0/2 VLAN 20 **10.61.20.10** (gw
  10.61.20.1); **IP Phone 7960** on **Fa0/3** (`switchport access vlan 10`, `switchport voice vlan 50`, PoE), **LobbyPC**
  on the phone's PC port (VLAN 10, DHCP). DHCP on CoreSW: pools **STAFF** (10.61.10.0/24, default-router 10.61.10.1)
  and **VOICE** (10.61.50.0/24, default-router 10.61.50.1), each excluding **.1–.20**, so the first leases are
  **10.61.50.21** (the phone) and **10.61.10.21** (LobbyPC) (alignment item 8). Before the phone is plugged in, `show ip
  interface brief` shows **Vlan50 up/down** (Lab 31 step 2); after it, **up/up** (step 3). With Fa0/2 shut, **Vlan20
  up/down** and **10.61.20.0/24** leaves `show ip route` (step 2).
- **The site name:** the video says "headquarters' renovated closet" exactly as Lab 31 now does, and never says
  "North" (alignment item 1, fixed in the book).
- **Spoken numbers** are words (Shared sections → Spoken-number conventions); the three printed IOS lines the narration
  quotes are "negotiation of trunking, off" (trunk-config b7), "inactive" (vlan-db b8) and "up, down" (svi-up).

## Story
- **Cold open (the problem):** a desk on headquarters' renovated floor: one wall jack, one cable, an IP phone, and a
  PC plugged into the back of the phone. Both get addresses from DHCP, and they land in two different subnets
  (10.61.50.21 and 10.61.10.21), with separate pools, and the phone's calls get priority over the PC's downloads. "How
  does one switch port do all that?" Promise: four settings (VLANs, 802.1Q tags, SVIs, the voice VLAN).
- **Thread:** the question chip "One port, two networks: how?" docks in the top lane at the end of the open (open b3)
  and leaves with the title (a story chip never sits on screen while a different answer is taught, the 1.4 lesson); it
  returns in voice b0 and gets its ✓ in voice b7. **Dana's audit of BldgSW** (Lab 29's briefing) is the second thread:
  an AuditCard with five numbered items (in Lab 29's step order: 1 where the VLANs are stored, 2 no remote management, 3
  trunks carry every VLAN, 4 native VLAN still 1, 5 access ports unchecked), each ticked in the scene that teaches it
  (vlan-db b2, trunk-config b3 and b7, hopping b6, svi-mgmt b5): by svi-mgmt the whole list is done, which IS Lab 29.
- **Payoff:** voice b3–b7: the five steps, ending with the Vlan50 SVI flipping from up/down to up/up as the phone
  arrives (the SVI rule from svi-up, paying off on the desk) and "Two networks, one port. That's the opening, solved."
  final then puts the day's six symptoms and three look-alikes on one board.

## Scenes

| # | id | title | page | hero animation | pins / labs |
|---|---|---|---|---|---|
| 1 | open | One jack, two networks | voice-vlan (worked situation) | `desk-open` (new; CoreMap `desk`) | — |
| 2 | title | VLANs, Trunks, and SVIs | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | — | `part-map` (reused, two parts) | — |
| 4 | plan | Class plan | — | `class-plan` intro (reused) | Labs 29–31 (rows) |
| 5 | switch-job | What a switch does | switching-basics | `switch-job` (new; 1.1's four-PC switch, LearnCard) | — |
| 6 | vlans | One switch, separate networks | vlans | `vlan-split` (new; BldgMap `stick`, CmdCard) | — |
| 7 | vlan-db | The VLAN database | vlans | `vlan-db` (new; AuditCard, VlanLine, CmdCard) | exam pin |
| 8 | tag | Inside the 802.1Q tag | trunking | `dot1q-tag` (new; BldgMap `stick-top`, FrameBar, TagFrame, SwitchPair) | G1, exam pin |
| 9 | trunk-config | Configuring trunks | trunking | `trunk-config` (new; BldgMap `mini`, CmdCard, LabStrip) | Lab 29 (strip) |
| 10 | native | The native VLAN | native-vlan | `native-vlan` (new; SwitchPair) | G2 |
| 11 | hopping | VLAN hopping | native-vlan | `vlan-hop` (new; SwitchPair, TagFrame, LabStrip) | Lab 29 (strip), exam pin |
| 12 | svi-mgmt | An address for a switch | svi | `svi-mgmt` (new; BldgMap `stick`, CmdCard) | — |
| 13 | svi-route | A switch that routes | svi | `svi-route` (new; CoreMap `core`, CmdCard, StickVsSvi) | — |
| 14 | svi-up | When an SVI is up | svi | `svi-up` (new; CoreMap `core`, IfBriefCard) | G3, exam pin |
| 15 | voice | One port, two VLANs | voice-vlan | `voice-vlan` (new; CoreMap `desk`, PhoneSteps, CmdCard, LabStrip) | Lab 31 (strip), exam pin |
| 16 | final | Today on one board | all | `final-2-2` (new; RowTable, LookAlikes) | — |
| 17 | next1 | Part one, done | — | `part-map` closing (reused) | — |
| 18 | homework1 | Homework | — | `class-plan` homework + `labPanel` (Lab 29) | Lab 29 (rows + panel) |

Words, beats and minutes per scene: "Motion plan check". **Match cuts:** svi-route → svi-up (the CoreMap `core` set, same
place; svi-route b4 takes the map to 0 for the comparison, so svi-route's LAST frame is the comparison: svi-up therefore
dissolves; no match cuts are declared in Part 1, every transition dissolves).

---
### 1 · open — One jack, two networks (`desk-open`, new; CoreMap `desk`)
Set from frame 1: CoreMap `desk` at 100% (CoreSW, the cable fa3, the IP phone, the pcport cable, LobbyPC) with names
("CoreSW", "IP phone", "LobbyPC"); no port tag, no addresses, no hulls, no L3 badge, no SVI row; the top lane and the
right column (desktop x 560–920) empty. Phone: CoreMap `desk` phone geometry; the lower band (y 420–640) empty.

b0 SAY: "Here's a desk at Brightwater's headquarters, after its renovation. One network jack in the wall, one cable, and two devices: an IP phone, and a PC plugged into the back of the phone."
| cue | said | desktop | phone |
|---|---|---|---|
| «desk» | a desk | a dashed "desk" outline draws around the phone and LobbyPC (x 230–560, y 280–420, 0.6 s) | outline x 90–470, y 250–400 |
| «renovation» | headquarters, renovated | top-lane tag "headquarters · renovated" | top lane |
| «jack» | one network jack | a wall-jack glyph (rounded box with an RJ45 slot, 28 × 22) pops on fa3 where it meets the desk outline (300, 280) | (150, 250) |
| «cable» | one cable | fa3 pulses top to bottom (0.6 s) | = |
| «phone» | an IP phone | the phone glows | = |
| «PC» | a PC | LobbyPC glows | = |
| «back» | plugged into the back of the phone | the pcport cable pulses from the phone to LobbyPC; the phone's side port glows | = |

b1 SAY: "Both devices get their addresses from DHCP, from the switch itself. The phone gets ten dot sixty-one dot fifty dot twenty-one. The PC gets ten dot sixty-one dot ten dot twenty-one. Two different subnets, through one switch port."
| cue | said | desktop | phone |
|---|---|---|---|
| «DHCP» | addresses from DHCP | a "DHCP" chip pops right of CoreSW (start-anchored (352, 136)) | (206, 126) |
| «itself» | from the switch itself | CoreSW glows; the chip pulses | = |
| «phone» | the phone gets 10.61.50.21 | the phone's address types "10.61.50.21" (mono 19, (300, 402)) | (150, 368) |
| «fifty» | fifty | the ".50" inside it glows | = |
| «PC» | the PC gets 10.61.10.21 | LobbyPC's address types "10.61.10.21" ((480, 402)) | (380, 368) |
| «subnets» | two different subnets | two dashed outlines draw round the two addresses (no labels yet) | = |
| «port» | one switch port | port tag "Fa0/3" types beside fa3 (start-anchored (312, 196)) with a ring | (162, 190) |

b2 SAY: "One cable, one port, and yet the two devices sit on separate networks, with separate address pools. And the phone's calls can get priority over the PC's downloads. How does one switch port do all that?"
| cue | said | desktop | phone |
|---|---|---|---|
| «cable» | one cable | fa3 pulses | = |
| «separate» | separate networks | the two address outlines glow, one after the other (0.3 s apart) | = |
| «pools» | separate address pools | two chips in the right column: "pool · 10.61.50.x" (580, 150) and "pool · 10.61.10.x" (580, 196), start-anchored | lower band y 450 / 486, x 40 |
| «priority» | calls can get priority | a small "↑ priority" tag beside the phone (start-anchored (340, 316)) | (196, 286) |
| «downloads» | the PC's downloads | a "download" chip with ↓ beside LobbyPC ((530, 316)) | (430, 286), end-anchored at 506 |
| «How» | how does one port do that? | a "?" pill (QPill, amber) on the Fa0/3 tag | = |

b3 SAY: "By the end of today's class, you'll be able to explain every step of it. It takes four settings: VLANs, eight oh two dot one Q tags, switch virtual interfaces, and the voice VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «class» | by the end of today's class | the "?" pill on the Fa0/3 tag pulses once | = |
| «explain» | you'll explain every step | the dock chip "One port, two networks: how?" types in the top lane (the "renovated" tag leaves) | top lane (31 characters ≈ 340 units) |
| «four» | four settings | the pool chips fade; four empty numbered slots draw in the right column (x 580–900, y 150 + 46 n) | lower band 2 × 2 slots (x 40 / 280, y 470 / 530, each 220 wide) |
| «VLANs» | VLANs | slot 1 types "VLANs" | = |
| «tags» | 802.1Q tags | slot 2 "802.1Q tags" | = |
| «interfaces» | switch virtual interfaces | slot 3 "SVIs" with a small sub "switch virtual interfaces" (19 / 600) | sub dropped (slot text "SVIs") |
| «voice» | the voice VLAN | slot 4 "Voice VLAN"; all four glow once together | = |
- Motion: b0 the outline, the jack, the cable, the devices; b1 the DHCP chip and the two addresses; b2 the outlines, the
  pools, priority and download chips, the "?"; b3 the dock chip and four slots. One mover per word.
- Phone: CoreMap `desk` phone geometry (CoreSW (150, 120), phone (150, 300), LobbyPC (380, 300), names y 344,
  addresses y 368); the lower band holds the pool chips (b2), then the 2 × 2 slots (b3); the top lane holds one tag at a
  time ("renovated", then the dock chip).

### 2 · title — VLANs, Trunks, and SVIs (`title-icons`)
visual: `{ kind: 'anim', name: 'title-icons', kicker: 'Network+ · Chapter 2.2 · Part 1', title: 'VLANs, Trunks, and SVIs',
sub: 'The VLAN database, 802.1Q tags, the native VLAN, SVIs and voice VLANs.', icons: ['switch', 'switch', 'pc', 'pc',
'router'], pill: { text: 'Part 1 of 2', cue: 'p1' } }`. The title reuses no lab name (Lab 29 "VLANs Done Properly…", Lab
30 "Two Switches, One Loop…", Lab 31 "A Switch That Routes…") and promises only Part 1's topics. Desktop: 23 characters →
two lines at 64 ("VLANs, Trunks," / "and SVIs"). Phone: the same two lines at 50; sub ≤ 3 lines of ≤ 32.

b0 SAY: "This is chapter two point two: switching technologies and features. Part one: VLANs, trunks, and SVIs."
| cue | said | desktop | phone |
|---|---|---|---|
| «technologies» | switching technologies | the sub fades in (the dock chip leaves with the 0.4 s dissolve; title-icons doesn't draw it) | = |
| «features» | and features | the kicker glows once | = |
| «one→p1» | part one | the pill "Part 1 of 2" | = |
- Motion: the sub, the kicker glow, the pill (17 words ≈ 7 s; the icons' idle motion runs throughout).

### 3 · map — The chapter map (`part-map`, two parts)
visual: `CHAPTER_2_2_MAP` (Shared sections), current 0, previewCue 'preview', minutesCue 'mins', itemCues ['i1' … 'i5'],
peekCues { peek2: 1 }, peekItemCues { 1: ['pk1', 'pk2', 'pk3', 'pk4', 'pk5'] }, brightenCues { teach: 0, build: 0 },
peekEndCue 'five1', tags [{ text: 'exam: symptom → setting', cue: 'aside', out: 'bye', at: [254, 508], pAt: [270, 432] },
{ text: '→ Lab 29', cue: 'lab2', at: [456, 228], anchor: 'end', pAt: [500, 220], pAnchor: 'end' }, { text: '→ Lab 31',
cue: 'l31b2', at: [456, 372], anchor: 'end', pAt: [500, 356], pAnchor: 'end' }]. Positions from teach.js's part-map
geometry (2.1's numbers): desktop items at y 228 + 36 n (item 1 at 228, item 5 at 372); "→ Lab 29" end-anchored on item
1's line, "→ Lab 31" on item 5's ("Voice VLANs", 11 characters, ends ≈ 190, the tag spans ≈ 343–456); the exam tag
centred under Part 1's card (≈ 136–372 at y 508). Phone: items at y 220 + 34 n (item 1 at 220, item 5 at 356), the tags
end-anchored at x 500 on those lines (item 1 "VLANs and the VLAN database" ends ≈ 370 < 388, the tag's start), the exam
tag centred at y 432 inside the card under the items. CHECK at build that a tag pill's `y` is its text baseline.

b0 SAY: "Here's the map. This chapter is two classes. Today is about how a switch keeps groups of devices apart, and how it carries them between switches and routers. Next class is about the links themselves: why loops are deadly, how spanning tree chooses which ports to block, bundling cables, speed and duplex, and bigger frames."
| cue | said | desktop | phone |
|---|---|---|---|
| «map→here» | the map | both cards + "You are here" on Part 1 | Part 1's card open, Part 2's one-line card under it |
| «classes→mins» | two classes | "about N min" on each card | = |
| «apart→preview» | keeps groups apart | Part 1's five items fade in at 35%, 0.5 s apart | = |
| «carries→teach» | carries them | Part 1's card glows once (brightenCues) | = |
| «Next→peek2» | next class | Part 2's card rings | Part 2's card opens on top (the 1.4 swap) |
| «deadly→pk1» | loops are deadly | "Why loops are deadly" brightens | = |
| «chooses→pk2» | spanning tree chooses | "How spanning tree chooses" | = |
| «bundling→pk3» | bundling cables | "Link aggregation" | = |
| «duplex→pk4» | speed and duplex | "Speed and duplex" | = |
| «frames→pk5» | bigger frames | "MTU and jumbo frames" | = |

b1 SAY: "Today has five stops. VLANs, and where a switch stores them. Trunks, and the tag on every frame. The native VLAN, the one that travels without a tag. Then the switch's own interfaces, SVIs. And last, the voice VLAN, which solves the desk you just saw."
| cue | said | desktop | phone |
|---|---|---|---|
| «five→five1» | five stops | Part 2's ring settles (peekEndCue) | Part 1's card opens again |
| «stores→i1» | where a switch stores them | "VLANs and the VLAN database" to full | = |
| «tag→i2» | the tag on every frame | "802.1Q trunks and tags" | = |
| «native→i3» | the native VLAN | "The native VLAN" | = |
| «without→without1» | the one without a tag | item 3 pulses | = |
| «SVIs→i4» | SVIs | "SVIs" | = |
| «voice→i5» | the voice VLAN | "Voice VLANs" | = |
| «desk→desk1» | the desk you just saw | item 5 pulses | = |

b2 SAY: "The objective says configure, so expect scenarios: a symptom, and the setting that fixes it. You'll type most of today's settings yourself in the lab after this class, and the rest in Lab thirty-one."
| cue | said | desktop | phone |
|---|---|---|---|
| «configure→aside» | the objective says configure | tag "exam: symptom → setting" types under Part 1's card | inside the card under the items |
| «symptom→sym2» | a symptom | the tag's "symptom" half glows | = |
| «fixes→fix2» | the setting that fixes it | the tag's "setting" half glows | = |
| «most→build» | most settings, yourself | Part 1's card glows (brightenCues) | = |
| «lab→lab2» | the lab after this class | "→ Lab 29" on item 1's line | = |
| «class→bye» | after this class | the exam tag leaves | = |
| «thirty-one→l31b2» | the rest in Lab 31 | "→ Lab 31" on item 5's line | = |
- Motion: cards, previews, the ring and five peeks, five items on their words, the tags. Longest quiet ≤ 9 words.
- Phone: Part 1's card open with its five items; Part 2's card opens on «Next» (its five topics light) and folds back on
  «five»; the exam tag inside Part 1's card under the items (y 432); the lab tags on items 1 and 5.

### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l29', 'v2', 'p2', 'l30', 'l31', 'quiz']; previewRows: true; labDesc `LAB_DESC_2_2`; lineCues {
l29: { desc: 'd29', opens: 'o29' } }; rowDesc { l31: { p: ['Lab 31: A Switch That Routes', '~60 min · L3 switch + phone + PortFast'] } }; rowPulse { prop0: 'l29', item1: 'l29', tw1: 'l29', file2: 'l29', chain2: 'l30', loop2:
'l30', desk2: 'l31' } (no chain arrow: teach.js draws one only with `labSlots`, which this intro doesn't use; the two pulses
and Lab 30's "opens" line carry the chain); heights (Shared sections). Rows
from `classPlan()` with the 2.2 PATHS: "Class: video part 1" (today) · "Read pages 1–6" · Lab 29 · "Class: video part 2" ·
"Read pages 7–12" · Lab 30 · Lab 31 · the chapter quiz.

b0 SAY: "Here's how it works. This video is today's class. Your homework is pages one to six, and then Lab twenty-nine, VLANs Done Properly."
| cue | said | desktop | phone |
|---|---|---|---|
| «video→today» | this video is today's class | today's row highlighted | = |
| «six→p» | pages one to six | "Read pages 1–6" lights | = |
| «twenty-nine→l29» | Lab 29 | "Lab 29: VLANs Done Properly" lights | = |
| «Properly→prop0» | VLANs Done Properly | the row pulses | = |

b1 SAY: "Dana has an audit list for the new building's switch, and you'll fix every item on it. It opens the router-on-a-stick file you saved at the end of Lab twenty-eight."
| cue | said | desktop | phone |
|---|---|---|---|
| «audit→d29» | an audit list | "~50 min · Audit: VLANs, mgmt, trunks" types | = |
| «item→item1» | every item | the row pulses | = |
| «router-on-a-stick→o29» | the router-on-a-stick file | "opens brightwater-2-1-stick.pkt" types | = |
| «twenty-eight→tw1» | Lab 28 | the row pulses | = |

b2 SAY: "Then part two of the video and its pages, with two more labs. Lab thirty opens Lab twenty-nine's file, so they're a chain: two switches and a loop. Lab thirty-one starts a new file: a switch that routes, and the desk from the opening. Then the chapter quiz."
| cue | said | desktop | phone |
|---|---|---|---|
| «two→v2» | part two | "Class: video part 2" lights | = |
| «pages→p2» | its pages | "Read pages 7–12" lights | = |
| «thirty→l30» | Lab 30 | Lab 30's row lights ("~60 min · Spanning tree + LACP") | = |
| «file→file2» | Lab 29's file | Lab 29's row pulses | = |
| «chain→chain2» | they're a chain | Lab 30's row pulses | = |
| «loop→loop2» | a loop | Lab 30's row pulses | = |
| «thirty-one→l31» | Lab 31 | Lab 31's row lights ("~60 min · L3 switch + phone + PortFast") | rowDesc: "Lab 31: A Switch That Routes" / "~60 min · L3 switch + phone + PortFast" |
| «desk→desk2» | the desk from the opening | Lab 31's row pulses | = |
| «quiz→quiz» | the chapter quiz | the quiz row lights | = |
- Motion: each row lights on its word, the chain arrow. Longest quiet ≤ 10 words.
- Phone: the eight rows at 35% from the first frame until they light; lab rows "~time · purpose" then "opens <file>";
  heights per Shared sections.

### 5 · switch-job — What a switch does (`switch-job`, new; 1.1's four-PC switch, LearnCard)
Set from frame 1 (carries nothing over): a recall picture of chapter 1.1's switch, drawn with KIT's `starLayout(P)` (the
one hub/switch layout: PC A left, B / C / D right) at desktop x 60–560 (the switch at (300, 270)) with port numbers 1–4
on its links (19 / 700, the 1.1 convention) and a small tag "from chapter 1.1" under it (desktop (300, 470); phone (270,
404)); the **LearnCard** (NEW, np-2-2a.js; named so it isn't confused with Part 2's flapping LearnCard in np-2-2c.js: a card titled "MAC address table" with two columns "MAC · port", three row
slots, and a two-line footer for rules) at desktop x 600–920, y 90–330, drawn empty and at 0 until b0 «First». Phone:
starLayout's portrait geometry in y 70–390; the LearnCard in the lower band (x 24–516, y 420–640: title, two rows, two
footer lines).

b0 SAY: "Last class, routers moved packets between networks. This chapter is about switches, which move frames inside a network, and about the settings you'll actually change on them. First, what a switch does all by itself."
| cue | said | desktop | phone |
|---|---|---|---|
| «routers» | last class, routers | top-lane chip "2.1 · routers: between networks" | top lane |
| «switches» | switches | the chip swaps to "2.2 · switches: inside a network"; the switch glows | = |
| «frames» | move frames | a frame chip appears at PC A | = |
| «settings» | the settings you'll change | a small "settings" tag pops beside the switch (start-anchored (350, 232)) | (316, 210) |
| «First» | first | the LearnCard outline draws (empty) | lower band |
| «itself» | all by itself | the card's title and column heads type | = |

b1 SAY: "PC A sends a frame to PC C. As it arrives on port one, the switch writes down the frame's source MAC address against that port: A lives on port one. That's learning."
| cue | said | desktop | phone |
|---|---|---|---|
| «sends» | A sends to C | the chip's label types "from A · to C" | = |
| «arrives» | arrives on port one | the chip runs A → switch (0.8 s); port label "1" glows | = |
| «source» | source MAC | the chip's "from A" half glows | = |
| «lives» | A lives on port one | row 1 types "A · port 1" | = |
| «learning» | that's learning | footer line 1 types "learn: from the source" | = |

b2 SAY: "Then it looks up the destination. If the table knows it, the frame goes out that one port. C isn't in the table yet, so the switch floods the frame out every other port. Broadcasts are always flooded too."
| cue | said | desktop | phone |
|---|---|---|---|
| «destination» | the destination | the chip's "to C" half glows | = |
| «knows» | the table knows it → one port | footer line 2 types "known → that one port" | = |
| «port» | that one port | the footer's "one port" glows | = |
| «yet» | C isn't in the table yet | the card's empty row 2 flashes "C?" (neutral, 0.8 s) | = |
| «floods» | floods out every other port | copies run to B, C and D (0.8 s, sfx whoosh); footer line 2 gains " · unknown → flood" | footer line 2 becomes "known → 1 port · unknown → flood" (33 characters) |
| «Broadcasts» | broadcasts too | a "broadcast" chip at A floods the same way (0.8 s) | = |

b3 SAY: "Learn from the source, forward by the destination, flood when unsure. That's the whole job, done in hardware at full speed. And one detail for today: the flooding stays inside one VLAN. Hold on to those last three words."
| cue | said | desktop | phone |
|---|---|---|---|
| «Learn» | learn | the copies fade; a three-word line types under the switch, word 1 "learn" (desktop (300, 430); the "from chapter 1.1" tag moves to y 470) | (270, 380) |
| «forward» | forward | word 2 "· forward" | = |
| «flood» | flood | word 3 "· flood" | = |
| «hardware» | in hardware | a small "in hardware" chip beside the line (end-anchored at the card's left, (580, 430)) | top lane, 2.5 s |
| «flooding» | the flooding | the "flood" word of the line glows | = |
| «VLAN» | inside one VLAN | top-lane chip "inside one VLAN" (amber outline: a rule to come back to) | top lane |
| «words» | hold on to those words | the chip pulses | = |

b4 SAY: "Everything else in this chapter controls three things: which ports a frame may use, how links behave, and how to stay safe when there's more than one path. Today is the first one."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | three things | the LearnCard fades; three empty slots in the right column (x 600–920, y 110 / 180 / 250, 56 tall) | lower band, three slots y 430 / 490 / 550 |
| «which» | which ports a frame may use | slot 1 "Which ports: VLANs, trunks" | = |
| «behave» | how links behave | slot 2 "How links behave" + "next class" (19 / 600) | = |
| «path» | more than one path | slot 3 "More than one path" + "next class" | = |
| «first» | today is the first | slot 1 gains "today" and glows | = |

b5 SAY: "The exam asks about all three as scenarios: a phone with no network, a slow link, a loop. Your job is to match the symptom to the setting."
| cue | said | desktop | phone |
|---|---|---|---|
| «scenarios» | as scenarios | the four-PC switch fades to 15%; a column of three empty chip slots at x 80–420 | the switch → 0; chips over the frame at y 120 / 180 / 240 |
| «phone» | a phone with no network | chip 1 "phone, no network" | = |
| «slow» | a slow link | chip 2 "slow link" | = |
| «loop» | a loop | chip 3 "loop" | = |
| «match» | match the symptom to the setting | three arrows draw from the chips to slots 1 / 2 / 3 (0.6 s) | arrows down to the lower band's slots |
- Motion: b0 the chip swap, the frame, the card; b1 the learn sequence; b2 the flood; b3 the three-word line and the VLAN
  chip; b4 slots; b5 symptom chips and arrows. Longest quiet ≤ 10 words.
- Phone: starLayout portrait (switch (270, 230), A (80, 230), B / C / D at x 460, y 110 / 230 / 350), the LearnCard in the
  lower band; in b4–b5 the band holds the three slots, and the symptom chips sit where the switch was.

### 6 · vlans — One switch, separate networks (`vlan-split`, new; BldgMap `stick`, CmdCard)
Set from frame 1: BldgMap `stick` (NewBldg, BldgSW, StaffPC, ExamPC, LabPC; BldgR2 o 0, trunk2 off), names on, no
addresses, no VLAN tags, no hulls. Port tags (scene-level Tag at 30% along each access link from BldgSW, 19 / 700):
none yet. Desktop free zones: top-right (x 600–920, y 60–200, where BldgR2 isn't drawn) for slot cards; the top lane.
Phone: BldgMap `stick` phone geometry (NewBldg (150, 120), BldgSW (270, 270), PCs y 420, names y 458, address row y 482,
VLAN row y 506); the lower band y 530–640.

b0 SAY: "Here's the new building's switch, BldgSW, as you left it in Lab twenty-eight. Staff, exam rooms and lab equipment share it. First, picture it with no VLANs at all."
| cue | said | desktop | phone |
|---|---|---|---|
| «BldgSW» | BldgSW | BldgSW glows (its name is drawn) | = |
| «twenty-eight» | from Lab 28 | top-lane tag "Lab 28 · chapter 2.1" | top lane |
| «Staff» | staff | StaffPC glows | = |
| «rooms» | exam rooms | ExamPC glows | = |
| «equipment» | lab equipment | LabPC glows | = |
| «picture» | picture it with no VLANs | an amber dashed frame around the whole map with a tag "what if: no VLANs" (top-left inside it) | = |

b1 SAY: "Every device would hear every broadcast. A broadcast from ExamPC would reach StaffPC and LabPC. And every device could reach every other one directly, with nothing in between to apply a rule."
| cue | said | desktop | phone |
|---|---|---|---|
| «broadcast» | every broadcast | a "broadcast" chip at ExamPC | = |
| «ExamPC» | from ExamPC | it runs up to BldgSW (0.6 s) | = |
| «reach» | reach StaffPC and LabPC | copies run down to StaffPC and LabPC (0.6 s, whoosh) | = |
| «directly» | directly | dashed two-way arrows between the three PCs | = |
| «rule» | nothing to apply a rule | a neutral tag "no rules in between" beside BldgSW | lower band |

b2 SAY: "A VLAN, a virtual LAN, splits one switch into separate layer two networks. Each VLAN is its own broadcast domain, the set of devices that hear each other's broadcasts. And normally, each VLAN is its own IP subnet."
| cue | said | desktop | phone |
|---|---|---|---|
| «VLAN» | a VLAN | the what-if frame, arrows and tag leave; three dashed hulls draw round the PCs (BldgMap hulls v10 / v20 / v30) | = |
| «splits» | separate layer 2 networks | the VLAN tags type: "VLAN 10 · Staff", "VLAN 20 · Exam", "VLAN 30 · Lab" (BldgMap vlanO) | VLAN row y 506 |
| «layer» | layer 2 networks | a tag "layer 2" beside BldgSW (start-anchored (540, 252)) | (316, 250) |
| «domain» | its own broadcast domain | the three hulls glow in turn | = |
| «hear» | devices that hear each other | a small broadcast ripple inside each hull (0.6 s) | = |
| «subnet» | its own IP subnet | subnet tags type in the address row: "172.16.40.0/25", "172.16.40.128/26", "172.16.40.192/27" (mono 19) | "…40.0/25", "…40.128/26", "…40.192/27" (2.1's short forms) |

b3 SAY: "Now watch ExamPC's broadcast again. The switch floods it only to ports in VLAN twenty: up the trunk to NewBldg, VLAN twenty's gateway. StaffPC and LabPC never hear it. That's the flooding rule from a minute ago: inside one VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «broadcast» | ExamPC's broadcast | a "broadcast" chip at ExamPC runs up to BldgSW (0.6 s) | = |
| «twenty» | ports in VLAN 20 | ExamPC's hull glows | = |
| «trunk» | up the trunk | a copy climbs the trunk to NewBldg (0.6 s) | = |
| «gateway» | VLAN 20's gateway | tag "G0/0.20 · gateway" beside NewBldg (start-anchored (350, 116)) | (200, 124) |
| «hear» | never hear it | neutral ✕ on the StaffPC and LabPC access links | = |
| «inside» | inside one VLAN | top-lane chip "inside one VLAN ✓" | top lane |

b4 SAY: "Devices in different VLANs can't talk unless traffic is routed. That's not a weakness, it's the point: the router, or a layer three switch, is where you put the rules about who may talk to whom."
| cue | said | desktop | phone |
|---|---|---|---|
| «routed» | routed | a chip "StaffPC → LabPC" goes up the trunk to NewBldg and back down to LabPC (1.6 s) | = |
| «point» | it's the point | NewBldg glows | = |
| «three» | or a layer 3 switch | a small ghost switch with the L3 badge (np-1-6 L3Badge, dashed) beside NewBldg (desktop (680, 110), where BldgR2 isn't drawn) | top lane chip "or a layer 3 switch" |
| «rules» | rules about who may talk | a rule chip at NewBldg "rules: who talks to whom" (start-anchored (350, 148)) | (200, 156) |

b5 SAY: "So teams use VLANs for three reasons. Smaller broadcast domains. A place to apply security rules. And changes without recabling: moving a desk to the exam VLAN is one command, not a new cable."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | three reasons | the ghost switch and rule chip fade; three empty slots top-right (x 600–920, y 70 / 110 / 150) | lower band slots y 552 / 584 / 616 |
| «Smaller» | smaller broadcast domains | slot 1 "smaller broadcast domains" | = |
| «security» | security rules | slot 2 "a place for security rules" | = |
| «recabling» | no recabling | slot 3 "changes without recabling" | = |
| «desk» | moving a desk | StaffPC glows (a what-if desk move) | = |
| «command» | one command | an amber dashed what-if chip "switchport access vlan 20" beside StaffPC's port | lower band, replacing the slots |

b6 SAY: "How does the switch decide a device's VLAN? By the port. A port for an end device, a PC, a printer or a camera, is an access port. It belongs to exactly one VLAN and sends ordinary frames, with no tag. The PC never knows VLANs exist."
| cue | said | desktop | phone |
|---|---|---|---|
| «decide» | how does the switch decide? | a "?" pill over BldgSW | = |
| «port» | by the port | the what-if chip and slots fade; port tags "Fa0/1", "Fa0/2", "Fa0/3" pop on the three access links | = |
| «printer» | a PC, a printer, a camera | small printer and camera glyphs (np-1-2 Glyph `printer`, StoryGlyph `camera`) pop by the legend slot | lower band |
| «access» | an access port | legend line top-right "access port: one VLAN, no tag" | lower band line 1 |
| «exactly» | exactly one VLAN | the three access links glow, one per hull | = |
| «ordinary» | ordinary frames | a plain frame chip runs down to StaffPC (0.6 s) | = |
| «tag» | with no tag | the chip's tag slot shows "no tag" | = |
| «exist» | the PC never knows | StaffPC glows | = |

b7 SAY: "Each access port takes two lines: switchport mode access, then switchport access vlan twenty, for ExamPC on Fast Ethernet zero slash two. And show vlan brief lists every VLAN, its name and its ports. Notice the trunk ports aren't listed under any VLAN: a trunk belongs to many."
| cue | said | desktop | phone |
|---|---|---|---|
| «lines» | two lines | the map fades to 0 (the stage change) and a CmdCard draws (desktop x 60–460, y 90–220): "interface FastEthernet0/2" / "switchport mode access" | CmdCard x 24–516, y 80–200 |
| «twenty» | access vlan 20 | line 3 types "switchport access vlan 20" | = |
| «Ethernet» | Fast Ethernet 0/2 | line 1 glows | = |
| «brief» | show vlan brief | a second CmdCard "BldgSW# show vlan brief" draws (desktop x 500–900, y 90–330) | x 24–516, y 220–470 |
| «name» | its name and ports | rows type: "1 default · Fa0/4 … Fa0/24", "10 Staff · Fa0/1", "20 Exam · Fa0/2", "30 Lab · Fa0/3", "1002–1005 · act/unsup" (mono 19, 0.2 s apart) | "1 default · Fa0/4–24" (shortened) |
| «trunk» | trunk ports not listed | a tag "Gi0/1, Gi0/2: not listed" under the card (desktop (500, 360)) | (24, 500) |
| «many» | a trunk belongs to many | the tag glows | = |
- Motion: b0 the devices and the what-if; b1 the broadcast and arrows; b2 hulls, tags, subnets; b3 the contained
  broadcast; b4 the routed chip, the L3 ghost, the rule chip; b5 the slots and the what-if command; b6 port tags and the
  plain frame; b7 the two cards. Longest quiet ≤ 11 words.
- Phone: BldgMap `stick` phone geometry; the lower band (y 530–640) holds the "no rules" tag (b1), the reason slots (b5),
  the what-if command (b5), the access legend (b6), one at a time; b7's two CmdCards use the whole frame.

### 7 · vlan-db — The VLAN database (`vlan-db`, new; AuditCard, VlanLine, CmdCard)
Set from frame 1 (the previous scene's cards dissolve out): a BldgSW icon (Dev `switch` s 1.1, name "BldgSW") at
desktop (200, 170); an empty "flash:" box under it (desktop x 90–310, y 230–330, label "flash:" 19 / 700); the
**AuditCard** (NEW, np-2-2a.js, exported for np-2-2b.js: title "Dana's audit · BldgSW", five numbered rows with an empty
box each, row text typed on its own cue, a ✓ per row with a `pop`) at desktop x 560–920, y 70–330, drawn as an outline
until b0 «audit». The band y 380–516 is empty (VlanLine and CmdCards use it). Phone: BldgSW (150, 130), flash box x 40–260,
y 180–270; the AuditCard at x 24–516, y 300–520 (b0–b2 only; from b3 the band below y 300 holds the VlanLine, then the
CmdCard, and the AuditCard is replaced on the phone by a top-lane chip whenever a row ticks in later scenes: "✓ trunks
trimmed" etc., 2.5 s).

b0 SAY: "Lab twenty-nine starts with Dana's audit of this switch: five items, and you'll tick off every one. The first question on the list: where do those VLANs actually live?"
| cue | said | desktop | phone |
|---|---|---|---|
| «twenty-nine» | Lab 29 | top-lane tag "Lab 29" | top lane |
| «audit» | Dana's audit | the AuditCard's title types | = |
| «five» | five items | five numbered empty boxes draw | = |
| «tick» | tick off every one | the five boxes pulse once in turn | = |
| «list» | the first question | row 1 types "Where are the VLANs stored?" | = |
| «live» | where they live | BldgSW glows | = |

b1 SAY: "A switch keeps its list of VLANs in the VLAN database. On a Cisco switch, that's a file called vlan dot dat, in flash memory, separate from the running configuration. In the lab, show flash lists it next to the switch's operating system."
| cue | said | desktop | phone |
|---|---|---|---|
| «database» | the VLAN database | a label "VLAN database" over the flash box | = |
| «dat» | vlan.dat | a file chip "vlan.dat" pops above the box | = |
| «flash» | in flash memory | it slides into the "flash:" box (0.5 s) | = |
| «separate» | separate from the running config | a second box "running-config · RAM" draws right of it (desktop x 330–520, y 230–330) with a dashed divider between | x 280–516, y 180–270 |
| «lab» | in the lab, show flash | a top-lane tag "Lab 29 · step 1: show flash:" | top lane |
| «operating» | next to the OS image | a second file chip "c2960…bin (IOS)" slides into the flash box beside vlan.dat | = |

b2 SAY: "Here's why that matters. Forget to save your configuration, reload the switch, and the VLANs themselves are still there. Anything else you didn't save is gone. That answers the first item."
| cue | said | desktop | phone |
|---|---|---|---|
| «matters» | why it matters | both boxes glow | = |
| «Forget» | forget to save | the running-config box shows "unsaved changes" (19 / 600) | = |
| «reload» | reload | a reload arrow spins once on BldgSW (0.6 s) | = |
| «still» | the VLANs are still there | ✓ on vlan.dat | = |
| «gone» | anything unsaved is gone | "unsaved changes" fades (neutral) | = |
| «answers» | answers the first item | AuditCard row 1 ✓ (pop) | = |

b3 SAY: "VLAN numbers come in ranges, and the exam asks about them. VLAN one is the default: every port starts in it, and it can't be deleted. Two to one thousand one is the normal range, the VLANs you create."
| cue | said | desktop | phone |
|---|---|---|---|
| «ranges» | ranges | the boxes fade to 30%; the **VlanLine** (NEW, np-2-2a.js: a horizontal line, NOT to scale, ticks at 0, 1, 1001, 1005, 4094, 4095, brackets above, labels below) draws in the band (desktop x 60–900, y 400–500) | the AuditCard leaves; VlanLine as two stacked rows (y 330–470 and 490–630: 0–1005 on the first, 1006–4095 on the second) |
| «exam» | the exam asks | a small "exam" tag at the line's left end | = |
| «one» | VLAN 1 | tick "1" with label "default" | = |
| «deleted» | can't be deleted | a lock glyph on tick 1 | = |
| «normal» | 2–1001, normal | bracket "2–1001 · normal" | = |
| «create» | the VLANs you create | the normal bracket gains "· you create" | = |

b4 SAY: "One thousand two to one thousand five are reserved for old network types, so you can't use or delete them. One thousand six to four thousand ninety-four is the extended range, normally saved in the running configuration instead of vlan dot dat. And zero and four thousand ninety-five are never used."
| cue | said | desktop | phone |
|---|---|---|---|
| «reserved» | 1002–1005 reserved | bracket "1002–1005 · reserved" (neutral) | = |
| «delete» | can't use or delete | a neutral ✕ on that bracket | = |
| «extended» | 1006–4094 extended | bracket "1006–4094 · extended" | row 2 |
| «running» | saved in the running config | a note under it "→ running-config" | = |
| «dat» | instead of vlan.dat | the note gains "(not vlan.dat)" | = |
| «never» | 0 and 4095 never used | ticks "0" and "4095" get neutral ✕ | = |

b5 SAY: "Use the normal range for real traffic, and keep real traffic off VLAN one. Brightwater uses VLANs ten, twenty and thirty, and today you'll add VLANs ninety-nine and nine ninety-nine."
| cue | said | desktop | phone |
|---|---|---|---|
| «real» | real traffic, normal range | the normal bracket glows | = |
| «off» | off VLAN 1 | tick 1's label gains "no user traffic" | = |
| «ten» | VLANs 10, 20, 30 | chips "10", "20", "30" drop onto the normal bracket (0.2 s apart) | = |
| «ninety-nine» | VLAN 99 | chip "99" drops on | = |
| «ninety-nine#2→n999» | VLAN 999 | chip "999" drops on | = |

b6 SAY: "If the ranges feel like a lot right now, that's fine. The exam asks about a handful of them, and page two's table has every one, so you can review it tonight."
| cue | said | desktop | phone |
|---|---|---|---|
| «lot» | feels like a lot | the whole VlanLine glows once | = |
| «fine» | that's fine | a small "✓ fine" tag at the line's left end | = |
| «handful» | a handful of them | the "1 · default", "2–1001" and "1002–1005" labels pulse in turn | = |
| «table» | page two's table | a page chip "p2 · VLAN numbers" at the line's right end | = |
| «tonight» | review it tonight | the page chip pulses | = |

b7 SAY: "Dana has a story about this list. Last year someone deleted a test VLAN that wasn't a test. What happens to the ports that were in it? Let's find out on purpose: delete VLAN thirty."
| cue | said | desktop | phone |
|---|---|---|---|
| «story» | Dana's story | the VlanLine fades to 0 and the boxes to 0; LabPC (Dev `pc`, desktop (200, 330)) draws under BldgSW on a link tagged "Fa0/3" | LabPC (150, 260) |
| «deleted» | someone deleted a VLAN | top-lane chip "deleted a 'test' VLAN" (amber) | top lane |
| «ports» | the ports that were in it | the Fa0/3 tag glows | = |
| «purpose» | on purpose | a CmdCard draws in the band (desktop x 60–900, y 390–510) | x 24–516, y 330–520 |
| «thirty» | delete VLAN 30 | line 1 types "no vlan 30" | = |

b8 SAY: "VLAN thirty vanishes from show vlan brief. But Fast Ethernet zero slash three still says it belongs to VLAN thirty, now marked inactive. The port goes dark, and LabPC can't even reach its own gateway."
| cue | said | desktop | phone |
|---|---|---|---|
| «vanishes» | gone from show vlan brief | line 2 "show vlan brief: 30 Lab" types and strikes through (amber) | = |
| «Ethernet» | Fa0/3 still says | line 3 types "Fa0/3: Access Mode VLAN: 30" | = |
| «inactive» | marked inactive | line 3 gains "(Inactive)" (amber) | = |
| «dark» | the port goes dark | the Fa0/3 link goes red dashed with ✕ (a fault); LabPC `offline` | = |
| «gateway» | can't reach its gateway | a chip "ping 172.16.40.193" leaves LabPC and stops with a red ✕ (sfx buzz) | chip "ping …40.193" |

b9 SAY: "Here's the part people miss. The port keeps its assignment. It isn't moved to VLAN one, and it doesn't come back on its own. Recreate VLAN thirty, and the port comes back, with LabPC's ping."
| cue | said | desktop | phone |
|---|---|---|---|
| «miss» | the part people miss | line 3 glows | = |
| «assignment» | keeps its assignment | "Access Mode VLAN: 30" pulses | = |
| «one» | not moved to VLAN 1 | a neutral chip "≠ moved to VLAN 1" beside line 3 | top lane |
| «own» | doesn't come back on its own | a neutral "waits" tag on the dark link | = |
| «Recreate» | recreate VLAN 30 | line 4 types "vlan 30 · name Lab" | = |
| «ping» | the ping comes back | the link turns solid, LabPC back online, the ping chip reaches its gateway with ✓ | = |

b10 SAY: "One twist for the exam. Assign a port to a VLAN that doesn't exist yet, say VLAN forty, and a Cisco switch in its default mode creates that VLAN for you, named VLAN zero zero four zero. Deleting is what hurts. Assigning creates."
| cue | said | desktop | phone |
|---|---|---|---|
| «twist» | one twist | the CmdCard clears; an amber dashed what-if card frame | = |
| «exist» | a VLAN that doesn't exist yet | a dashed empty slot "VLAN ?" in the what-if card | = |
| «forty» | VLAN 40, which doesn't exist | line 1 types "switchport access vlan 40" | = |
| «creates» | the switch creates it | line 2 types "show vlan brief: 40 … active" | "40 … active" |
| «named» | named VLAN0040 | the row's name "VLAN0040" types and glows | = |
| «hurts» | deleting hurts | a chip "delete → ports inactive" (amber) right of the card | top lane |
| «Assigning» | assigning creates | a chip "assign → VLAN created" | top lane, replacing it |

b11 SAY: "That default mode belongs to VTP, Cisco's protocol for copying the VLAN list from one switch to others, once it's set up. Many networks turn it off, because one wrong switch can overwrite everyone's list. Knowing what it is, is enough for now."
| cue | said | desktop | phone |
|---|---|---|---|
| «VTP» | VTP | the card fades; a chip "VTP" beside BldgSW | = |
| «copying» | copying the VLAN list | a ghost second switch (dashed) and an arrow "VLAN list →" from BldgSW to it (0.6 s) | = |
| «set» | once it's set up | a small "once set up" tag on the arrow | = |
| «off» | many turn it off | the arrow turns dashed with a neutral "off" tag | = |
| «overwrite» | one wrong switch can overwrite | an amber "overwrite!" tag on the arrow | = |
| «enough» | enough for now | a "can wait" tag replaces it | = |

b12 (exam pin) SAY: "On the exam: the VLAN database holds a switch's VLANs, in vlan dot dat on a Cisco switch. VLAN one can't be deleted, and deleting a VLAN leaves its ports inactive until it's recreated."
- pin `{ type: 'exam' }`; the card shows the narration minus "On the exam:".
- Motion: b0 the audit card; b1 the file chips; b2 the reload and ✓; b3–b6 the VlanLine; b7–b9 the delete and restore;
  b10 the what-if; b11 the VTP sketch. Longest quiet ≤ 12 words.
- Phone: the AuditCard only in b0–b2 (y 300–520); the VlanLine as two rows (b3–b6); LabPC under BldgSW and the CmdCard
  in y 330–520 (b7–b10); the VTP sketch at y 330–520 (b11).

### 8 · tag — Inside the 802.1Q tag (`dot1q-tag`, new; BldgMap `stick-top`, FrameBar, TagFrame, SwitchPair)
Set from frame 1: BldgMap `stick-top` (2.1's compact form: desktop NewBldg (300, 100), BldgSW (300, 230), StaffPC /
ExamPC / LabPC at x 520 / 680 / 840, y 230 with names and their VLAN tags; the access cables as stacked elbows), the
trunk drawn plain; the FrameBar zone (desktop y 320–516) empty. Phone: stick-top phone geometry (NewBldg (150, 110),
BldgSW (150, 250), PCs at x 260 / 360 / 460, y 250, names y 288, VLAN tags y 310); the FrameBar zone y 380–640.

b0 SAY: "This is the slowest part of today's class, so we'll take it one field at a time. When VLANs have to cross a cable, to another switch or up to a router like NewBldg, that one cable carries many VLANs. Each end of it is a trunk port, and the receiving end has to know which VLAN each frame belongs to."
| cue | said | desktop | phone |
|---|---|---|---|
| «slowest→slow0» | the slowest part | top-lane chip "slow part: the tag" | top lane |
| «field» | one field at a time | the chip pulses | = |
| «cross» | cross a cable | the trunk pulses | = |
| «router» | up to a router | NewBldg glows | = |
| «many» | many VLANs | three small chips "10", "20", "30" ride up the trunk (0.3 s apart) | = |
| «trunk» | a trunk port | tags "trunk · Gi0/1" at BldgSW's end and "trunk · G0/0" at NewBldg's (19 / 700, right of the trunk) | "Gi0/1" / "G0/0" only |
| «know» | has to know which VLAN | a "?" pill (amber) at NewBldg's end | = |

b1 SAY: "Last class you saw the answer: a tag. Today we open it up. The standard is eight oh two dot one Q. As a frame leaves on a trunk, the switch inserts a four-byte tag into the Ethernet header, right after the source MAC address."
| cue | said | desktop | phone |
|---|---|---|---|
| «answer» | last class you saw the answer | the "?" pill pulses | = |
| «tag» | a tag | the "?" becomes a TagFrame chip (frame + tag cell "tag") on the trunk | = |
| «open» | we open it up | the FrameBar draws without a tag: Dst MAC · Src MAC · Type · Data · FCS, with a "not to scale" tag at its right end | short labels |
| «standard» | 802.1Q | a title "802.1Q" types above the bar (desktop (60, 316)) | (24, 386) |
| «Q» | dot one Q | the title's "Q" glows | = |
| «trunk» | as a frame leaves on a trunk | the TagFrame chip on the map's trunk pulses | = |
| «inserts» | inserts the tag | the bar splits after Src MAC and the tag cell slides in from above (tagSlide, 0.6 s, sfx pop) | = |
| «four-byte» | four bytes | "4 bytes" under the tag cell | "4" |
| «source» | after the source MAC | the Src MAC cell glows | = |

b2 SAY: "Inside those four bytes are four fields. First, sixteen bits called the TPID, always the hex value eight one zero zero. It sits exactly where the type field used to be, and it says: a VLAN tag follows."
| cue | said | desktop | phone |
|---|---|---|---|
| «fields» | four fields | the zoom ruler drops under the tag cell, split into four empty segments (16 | 3 | 1 | 12) | = |
| «sixteen» | 16 bits | segment 1 fills "16 bits" | = |
| «TPID» | the TPID | its name "TPID" | = |
| «hex» | 0x8100 | its value types "0x8100" | = |
| «type» | where the type field was | a dashed outline (typeGhost) where Type used to start, with a leader to the TPID segment | = |
| «follows» | a VLAN tag follows | segment 1 glows | = |

b3 SAY: "Next, three bits of priority, the PCP: a class of service number from zero to seven that QoS uses. Phones usually set it to five. Then one bit, the DEI, marking frames that may be dropped first when a link is congested."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | 3 bits | segment 2 "3 bits" | = |
| «PCP» | the PCP | its name "PCP" | = |
| «seven» | 0 to 7 | its value "0–7 (priority)" | "0–7" |
| «five» | phones set 5 | a note "voice: 5" under it (19 / 700) | = |
| «one» | one bit | segment 3 "1 bit" | = |
| «DEI» | the DEI | its name "DEI" | = |
| «dropped» | dropped first | its value "drop first" | "drop 1st" |

b4 SAY: "And the last twelve bits hold the field that matters most, the VLAN identifier, or VID. Twelve bits for the VLAN number. Before I tell you, think about it: how many VLAN numbers can twelve bits count?"
| cue | said | desktop | phone |
|---|---|---|---|
| «twelve» | 12 bits | segment 4 "12 bits" (the widest) | = |
| «VID» | the VID | its name "VID" + "(VLAN ID)" | "VID" |
| «number» | the VLAN number | its value "VLAN number" | = |
| «think» | think about it | segment 4 pulses | = |
| «count» | how many can 12 bits count? | a chip "2¹² = ?" beside segment 4 (amber "?") | = |
- predict G1 (see Predicts): `{ id: 'g1-vid', q: 'How many VLAN numbers can twelve bits count?', options: ['4,094
  usable (4,096 values)', '1,005', '256', '12'], answer: 0, reveal: '2¹² = 4,096; 0 and 4,095 are reserved, so 1–4,094.' }`

b5 SAY: "Two to the twelfth is four thousand ninety-six values. Zero and four thousand ninety-five are reserved, so usable VLANs run from one to four thousand ninety-four. If you reached straight for powers of two, that's exactly the habit chapter one point seven built."
| cue | said | desktop | phone |
|---|---|---|---|
| «twelfth» | 2¹² = 4,096 | the chip retypes "2¹² = 4,096" | = |
| «Zero» | 0 reserved | "0 ✕" (neutral) under the chip | = |
| «ninety-five» | 4,095 reserved | "4,095 ✕" | = |
| «usable» | 1 to 4,094 | "usable: 1–4,094 ✓" | = |
| «reached» | if you reached | the "1–4,094 ✓" pulses | = |
| «powers» | powers of two | a praise tag "powers of two · 1.7 ✓" (top lane) | top lane |
| «built» | the habit 1.7 built | the tag pulses | = |

b6 SAY: "Here's how I keep the four fields straight: sixteen, three, one, twelve. Add them up and you get thirty-two bits, the four bytes. On the job, the one you'll read most is the last twelve, the VLAN number."
| cue | said | desktop | phone |
|---|---|---|---|
| «straight» | keep the fields straight | b5's chips fade; a top-lane chip "16 · 3 · 1 · 12" types | top lane |
| «sixteen» | sixteen | segment 1 glows | = |
| «three» | three | segment 2 glows | = |
| «one» | one | segment 3 glows | = |
| «twelve» | twelve | segment 4 glows | = |
| «thirty-two» | 32 bits = 4 bytes | a sum line under the ruler "16 + 3 + 1 + 12 = 32 bits = 4 bytes" | = |
| «job» | the one you'll read most | segment 4 glows again with a tag "read most" | = |
| «number» | the VLAN number | the "VID" name pulses | = |

b7 SAY: "Now follow one frame. ExamPC sends an ordinary frame into Fast Ethernet zero slash two, its access port in VLAN twenty. The switch has to send it up the trunk to NewBldg, so it adds the tag, with VID twenty."
| cue | said | desktop | phone |
|---|---|---|---|
| «Now» | now follow one frame | the FrameBar and its ruler fade to 0; a plain frame chip appears at ExamPC | = |
| «ordinary» | an ordinary frame | the chip glows | = |
| «Ethernet» | Fa0/2 | port tag "Fa0/2" glows on ExamPC's cable | = |
| «twenty» | VLAN 20 | ExamPC's VLAN tag glows | = |
| «trunk» | up the trunk | the chip runs along the elbow to BldgSW (0.8 s) | = |
| «tag» | adds the tag | the tag cell slides on (TagFrame slide) | = |
| «VID» | VID 20 | the tag cell types "VID 20" | = |

b8 SAY: "NewBldg reads VID twenty and hands the frame to its VLAN twenty subinterface, the one you built in Lab twenty-eight."
| cue | said | desktop | phone |
|---|---|---|---|
| «reads» | NewBldg reads VID 20 | the chip climbs the trunk to NewBldg (0.8 s); its tag glows | = |
| «subinterface» | the VLAN 20 subinterface | tag "G0/0.20" types beside NewBldg (start-anchored (340, 70)) | (200, 80) |
| «twenty-eight» | built in Lab 28 | a small "Lab 28" chip after it | = |

b9 SAY: "Between two switches it works the same way. In Lab thirty you'll add the imaging room's switch: a frame from LabPC crosses tagged VID thirty, and the far switch removes the tag and delivers it only to its VLAN thirty port, ImagingPC. End devices never see a tag."
| cue | said | desktop | phone |
|---|---|---|---|
| «switches» | two switches | SwitchPair (links 1, BldgSW / BldgSW2 / LabPC / ImagingPC, a fresh drawing at full text size) draws in the lower zone (desktop y 330–516: BldgSW (260, 360), BldgSW2 (700, 360), LabPC (160, 470), ImagingPC (800, 470), names right of the PCs) | y 400–640: BldgSW (130, 430), BldgSW2 (410, 430), LabPC (80, 560), ImagingPC (460, 560) |
| «thirty» | Lab 30 | labTag "Lab 30 · imaging room" over BldgSW2 | = |
| «crosses» | crosses tagged VID 30 | a TagFrame "VID 30" leaves LabPC, crosses the pair's trunk (0.8 s) | = |
| «removes» | the far switch removes the tag | the tag cell drops off at BldgSW2 (amber flash, 0.4 s) | = |
| «ImagingPC» | delivers to ImagingPC | the plain chip reaches ImagingPC ✓ | = |
| «never» | end devices never see a tag | a "no tag" label on the chip at ImagingPC | = |

b10 SAY: "One more number. A full-size Ethernet frame is one thousand five hundred eighteen bytes: fourteen of header, up to one thousand five hundred of data, and four of error check at the end. The tag adds four, so a full-size tagged frame is one thousand five hundred twenty-two. Switches allow for that automatically."
| cue | said | desktop | phone |
|---|---|---|---|
| «number» | one more number | the SwitchPair fades to 0; the FrameBar returns (no tag, no ruler) with `sizes` on | = |
| «eighteen» | 1,518 bytes | the size line's total "= 1,518 bytes" types (right end) | line 1 |
| «fourteen» | 14 of header | "14" under Dst + Src + Type (a bracket) | = |
| «data» | up to 1,500 of data | "≤ 1,500" under Data | = |
| «check» | 4 of error check | "4 (FCS)" under FCS | = |
| «adds» | the tag adds 4 | the tag cell slides in again with "+ 4" | = |
| «twenty-two» | 1,522 | line 2 "tagged: 1,522 bytes" | line 2 |
| «automatically» | switches allow for it | ✓ after 1,522 | = |

b11 (exam pin) SAY: "On the exam: an eight oh two dot one Q tag is four bytes. It holds the TPID, a three-bit priority, and a twelve-bit VLAN ID, for VLANs one to four thousand ninety-four."
- pin `{ type: 'exam' }`.
- Motion: b0 the check-in chip, the trunk and chips; b1 the bar and the slide; b2–b4 the ruler, one segment per field;
  b5 the arithmetic; b6 the memory aid on the segments; b7–b8 the frame's trip; b9 the pair; b10 the sizes. Longest quiet
  ≤ 12 words.
- Phone: stick-top in y 60–330; the FrameBar zone y 380–640 (bar y 400–444, ruler y 490–524, values y 552, b6's sum
  line y 580); the pair in y 400–640 (b9); the sizes on two lines (b10).

### 9 · trunk-config — Configuring trunks (`trunk-config`, new; BldgMap `mini`, CmdCard, LabStrip)
Set from frame 1: BldgMap `mini` (2.1's compact form with BOTH routers: desktop NewBldg (300, 100), BldgR2 (660, 100),
BldgSW (480, 190), StaffPC (150, 250); trunks `trunk` (Gi0/1) and `trunk2` (Gi0/2) drawn), names on; the band desktop y
290–516 empty for cards. Phone: `mini` phone geometry (NewBldg (150, 100), BldgR2 (400, 100), BldgSW (270, 190), StaffPC
(90, 280)); cards in y 340–640.

b0 SAY: "Configuring a trunk on a Cisco switch is one line on the port: switchport mode trunk. By default, a trunk carries every VLAN. That's on Dana's list too: both of BldgSW's trunks do exactly that."
| cue | said | desktop | phone |
|---|---|---|---|
| «Configuring» | configuring a trunk | a CmdCard draws (desktop x 40–560, y 300–420: 520 wide, so the 41-character allowed-list line fits at mono 19 ≈ 467 units) | x 24–516, y 340–440 |
| «port» | one line on the port | its line types "switchport mode trunk" | = |
| «every» | carries every VLAN | small chips "1 … 1005" stream up both trunks (1.0 s) | = |
| «list» | on Dana's list | top-lane chip "Audit 3: trunks carry every VLAN" | top lane |
| «both» | both trunks | the two trunks glow | = |

b1 SAY: "BldgSW has two trunks: G zero slash one, up to NewBldg, and G zero slash two, up to BldgR2, the standby router for the staff gateway. Show interfaces trunk lists both, allowing VLANs one to one thousand five. A real switch shows one to four thousand ninety-four."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | two trunks | both trunks pulse | = |
| «NewBldg» | Gi0/1 to NewBldg | tag "Gi0/1" on the trunk near BldgSW | = |
| «BldgR2» | Gi0/2 to BldgR2 | tag "Gi0/2" on trunk2 | = |
| «standby» | standby for the staff gateway | tag under BldgR2 "standby · VLAN 10" (19 / 600) | = |
| «lists» | show interfaces trunk | the CmdCard retypes "BldgSW# show interfaces trunk" + "Gi0/1  allowed 1-1005" / "Gi0/2  allowed 1-1005" | = |
| «five» | 1 to 1005 | both "1-1005" glow | = |
| «real» | a real switch: 1–4094 | a note under the card "(1-4094 on a real switch)" | = |

b2 SAY: "Why does that matter? BldgR2 only stands in for the VLAN ten gateway. Yet every broadcast from VLANs twenty and thirty still crosses its cable for nothing, and every extra VLAN on a link is one more path for an attacker."
| cue | said | desktop | phone |
|---|---|---|---|
| «matter» | why it matters | Gi0/2 glows | = |
| «ten» | only VLAN 10 | BldgR2's "VLAN 10" tag glows | = |
| «broadcast» | broadcasts from 20 and 30 | "20" and "30" broadcast chips run up trunk2 to BldgR2 (0.8 s) | = |
| «nothing» | for nothing | neutral ✕ on the chips at BldgR2 | = |
| «extra» | every extra VLAN | trunk2 glows (amber) | = |
| «attacker» | a path for an attacker | an amber tag "extra path" on trunk2 | = |

b3 SAY: "So list only the VLANs each trunk needs. On G zero slash one, VLANs ten, twenty, thirty, and ninety-nine for management. On G zero slash two, VLAN ten alone. That's step four of Lab twenty-nine, and that item is done."
| cue | said | desktop | phone |
|---|---|---|---|
| «list» | list only what it needs | the CmdCard's old lines fade | = |
| «one» | on Gi0/1 | the CmdCard's first line types "interface Gi0/1" | = |
| «ten» | VLANs 10, 20, 30 | line 2 types "switchport trunk allowed vlan 10,20,30" | "allowed vlan 10,20,30" |
| «management» | and 99 for management | line 2 gains ",99"; the "99" glows | = |
| «alone» | Gi0/2: VLAN 10 alone | lines 3–4 "interface Gi0/2" / "switchport trunk allowed vlan 10"; the 20/30 chips now stop at BldgSW (neutral ✕) | "Gi0/2: allowed vlan 10" |
| «four» | step 4 of Lab 29 | LabStrip "Lab 29 · step 4 · trim both trunks" (band y 452) | band y 576 |
| «done» | that item is done | AuditCard row 3 ✓ (a top-lane chip "✓ trunks trimmed", pop) | top lane |

b4 SAY: "Here's a trap from the job. That command replaces the whole list. Picture a trunk carrying VLANs ten and twenty, and someone types allowed vlan seventy to add a printer VLAN. Ten and twenty are gone. To add one, there's a keyword: add."
| cue | said | desktop | phone |
|---|---|---|---|
| «trap» | a trap from the job | the LabStrip leaves; an amber dashed what-if card frame replaces the CmdCard | = |
| «replaces» | replaces the whole list | the card's frame pulses | = |
| «Picture» | picture a trunk with 10 and 20 | the card's first line types "trunk allowed: 10,20" | = |
| «seventy» | allowed vlan 70 | line 2 types "switchport trunk allowed vlan 70" | "allowed vlan 70" |
| «gone» | 10 and 20 are gone | line 1's "10,20" strikes and retypes "70" (amber) | = |
| «keyword» | the keyword add | line 3 "allowed vlan add 70 → 10,20,70 ✓" | "allowed vlan add 70 ✓" |

b5 SAY: "Other vendors describe the same thing differently. An access port in VLAN ten is an untagged member of VLAN ten. A trunk carrying ten, twenty and thirty is a tagged member of all three."
| cue | said | desktop | phone |
|---|---|---|---|
| «vendors» | other vendors | the what-if card fades; a two-column card "Cisco · other vendors" | = |
| «access» | an access port in VLAN 10 | row 1 left cell "access port, VLAN 10" | = |
| «untagged» | untagged member | row 1 right cell "untagged member of 10" | two lines per row |
| «trunk» | a trunk carrying 10, 20, 30 | row 2 left cell "trunk: 10, 20, 30" | = |
| «tagged» | tagged member | row 2 right cell "tagged member of all three" | = |

b6 SAY: "Last, how a port becomes a trunk. Cisco switches can negotiate trunks with a protocol called DTP. Convenient, but risky: a laptop pretending to be a switch could talk a desk port into a trunk and see every VLAN. So set every port to access or trunk yourself, and turn negotiation off."
| cue | said | desktop | phone |
|---|---|---|---|
| «becomes» | how a port becomes a trunk | the vendor card fades; a spare BldgSW port glows | = |
| «negotiate» | negotiate trunks | the vendor card fades; a two-way arrow chip "negotiate?" by a spare BldgSW port | = |
| «DTP» | DTP | the chip reads "DTP" | = |
| «laptop» | a laptop pretending | a ghost laptop (amber dashed) on the spare port (desktop (620, 250)) | (420, 270) |
| «talk» | talk a desk port into a trunk | the laptop's link turns thick (a trunk, amber) | = |
| «every» | see every VLAN | VLAN chips "10", "20", "30", "99" flow toward it (0.8 s) | = |
| «yourself» | set it yourself | a CmdCard "switchport mode access" | = |
| «off» | negotiation off | line 2 "negotiation: off"; the chips stop, the laptop fades | = |

b7 SAY: "That's the last item in Lab twenty-nine: check a desk port's switchport details for the words negotiation of trunking, off. Setting mode access is what turns it off. Done."
| cue | said | desktop | phone |
|---|---|---|---|
| «item» | the last item | top-lane chip "Audit 5: access ports" | top lane |
| «details» | switchport details | the CmdCard retypes "show interfaces Fa0/1 switchport" + "Administrative Mode: static access" / "Negotiation of Trunking: Off" | "Admin Mode: static access" / "Trunk negotiation: Off" |
| «trunking» | negotiation of trunking, off | line 2 glows | = |
| «access» | mode access turns it off | line 1 glows | = |
| «Done» | done | AuditCard row 5 ✓ (top-lane chip "✓ access ports checked", pop) | top lane |
- Motion: b0 the card, the streaming chips; b1 the tags and output; b2 the wasted broadcasts; b3 the trim; b4 the
  what-if; b5 the vendor card; b6 the DTP laptop; b7 the check. Longest quiet ≤ 11 words.
- Phone: `mini` in y 60–320; cards in y 340–560 (CmdCard, the what-if, the vendor card, one at a time); the LabStrip
  y 576 (b3); audit ticks as top-lane chips.

### 10 · native — The native VLAN (`native-vlan`, new; SwitchPair)
Set from frame 1: SwitchPair (links 1: BldgSW and BldgSW2 joined on Fa0/23, LabPC under BldgSW, ImagingPC under
BldgSW2, names; no end tags, no hulls, no labTag); the band desktop y 440–516 empty (the log line); phone the lower band
y 420–640 empty.

b0 SAY: "One VLAN on every trunk is special: its frames cross without a tag. That's the native VLAN, and unless you change it, it's VLAN one. Any frame that arrives on a trunk with no tag is treated as part of it."
| cue | said | desktop | phone |
|---|---|---|---|
| «special» | one VLAN is special | the trunk glows | = |
| «without» | cross without a tag | an untagged frame chip "no tag" crosses BldgSW → BldgSW2 (0.8 s) | = |
| «native» | the native VLAN | a label "native VLAN" above the trunk's middle (desktop (480, 170)) | (270, 140) |
| «one» | VLAN 1 by default | end tags "native 1" type at both ends | = |
| «arrives» | arrives with no tag | a second untagged chip arrives at BldgSW2 | = |
| «part» | treated as part of it | it drops into a dashed hull "VLAN 1" on BldgSW2's side | = |

b1 SAY: "Why have it at all? So devices that don't understand tags still work across a trunk, and because some of the switches' own messages travel in it, like CDP and DTP."
| cue | said | desktop | phone |
|---|---|---|---|
| «understand» | devices that don't understand tags | the hull's untagged chip gains a "no tag needed" label | = |
| «work» | still work | a ✓ on it | = |
| «messages» | the switches' own messages | two small chips cross untagged, BldgSW2 → BldgSW (0.3 s apart) | = |
| «CDP» | CDP and DTP | the chips read "CDP" and "DTP" | = |

b2 SAY: "Rule one: both ends must match. This pair is the one you'll build in Lab thirty: BldgSW, and the imaging room's switch, BldgSW2. Say BldgSW's end uses native VLAN nine ninety-nine, and someone sets BldgSW2's end back to VLAN one. Untagged traffic from VLAN one on BldgSW2 crosses the trunk. Where does it land?"
| cue | said | desktop | phone |
|---|---|---|---|
| «Rule» | rule one: match | top-lane chip "Rule 1: both ends match" | top lane |
| «match» | both ends must match | both end tags glow | = |
| «thirty» | Lab 30 | labTag "Lab 30 · imaging room" over BldgSW2 | = |
| «BldgSW2» | the imaging room's switch | BldgSW2 glows | = |
| «ninety-nine» | BldgSW uses 999 | BldgSW's end tag retypes "native 999" | = |
| «back» | BldgSW2 set back to 1 | BldgSW2's end tag "native 1" turns amber (this changes) | = |
| «crosses» | untagged VLAN 1 traffic crosses | an untagged chip leaves BldgSW2's VLAN 1 hull and crosses (0.8 s) | = |
| «land» | where does it land? | a "?" pill at BldgSW's end | = |
- predict G2: `{ id: 'g2-native', q: 'BldgSW: native 999. BldgSW2: native 1. Untagged traffic from VLAN 1 on BldgSW2 crosses. Where does it land on BldgSW?', options: ['In VLAN 999 on BldgSW', 'In VLAN 1 on BldgSW', 'It is dropped', 'It is tagged 999'], answer: 0, reveal: 'BldgSW files any untagged frame under its own native VLAN: 999. Two VLANs, silently joined.' }`

b3 SAY: "In VLAN nine ninety-nine. BldgSW sees no tag, so it files the frame under its own native VLAN. Two separate VLANs, silently joined into one. If you followed the frame to the far end and asked whose rule applies there, that's exactly how to think about trunks."
| cue | said | desktop | phone |
|---|---|---|---|
| «ninety-nine» | in VLAN 999 | the chip drops into a new dashed hull "VLAN 999" on BldgSW's side; the "?" leaves | = |
| «tag» | sees no tag | the chip's "no tag" label glows | = |
| «own» | its own native VLAN | BldgSW's end tag "native 999" glows | = |
| «joined» | two VLANs, joined | an amber bracket joins the "VLAN 1" and "VLAN 999" hulls across the trunk, tagged "1 = 999?" | = |
| «followed» | follow the frame to the far end | the chip's path replays faintly along the trunk (0.6 s) | = |
| «rule» | whose rule applies | a praise tag "far end's rule ✓" (top lane) | top lane |

b4 SAY: "Cisco switches catch this for you. CDP messages carry each side's native VLAN, so both switches log a native VLAN mismatch. You'll trigger that message yourself in Lab thirty, after next class, and then fix it."
| cue | said | desktop | phone |
|---|---|---|---|
| «catch» | switches catch it | both switches glow | = |
| «CDP» | CDP carries the native VLAN | a CDP chip crosses carrying "native 1" (0.8 s) | = |
| «log» | both log it | an empty log card frame draws in the band | lower band |
| «mismatch» | a native VLAN mismatch | a log card types in the band (desktop x 40–920, y 452–508, mono 19): "%CDP-4-NATIVE_VLAN_MISMATCH: … FastEthernet0/23 (1), with BldgSW FastEthernet0/23 (999)" | two lines y 560 / 588: "%CDP-4-NATIVE_VLAN_MISMATCH" / "Fa0/23 (1), BldgSW Fa0/23 (999)" |
| «trigger» | you'll trigger it in Lab 30 | the labTag retypes "Lab 30 · step 6" | = |
| «fix» | then fix it | BldgSW2's end tag retypes "native 999" (✓), the bracket fades | = |

b5 SAY: "For the exam, remember it this way. With a native mismatch, untagged frames aren't dropped, and they aren't tagged. They're delivered, into the wrong VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «remember» | remember it this way | the log card fades; three empty chips under the pair | lower band, three rows |
| «dropped» | not dropped | chip 1 "dropped?" with a neutral ✕ | = |
| «tagged» | not tagged | chip 2 "tagged?" ✕ | = |
| «wrong» | delivered into the wrong VLAN | chip 3 "delivered, wrong VLAN" (amber) | = |
- Motion: b0 untagged frames and the tags; b1 the control messages; b2 the mismatch set-up and the crossing; b3 the join;
  b4 the CDP chip and the log; b5 three chips. Longest quiet ≤ 10 words.
- Phone: SwitchPair phone geometry (BldgSW (130, 180), BldgSW2 (410, 180), end tags y 150, LabPC (80, 330), ImagingPC
  (410, 330)); the hulls on the two sides (VLAN 1 on BldgSW2's side x 330–500, VLAN 999 on BldgSW's x 40–210, y 220–290);
  the log as two lines; the chips in the lower band.

### 11 · hopping — VLAN hopping (`vlan-hop`, new; SwitchPair, TagFrame, LabStrip)
Set from frame 1: SwitchPair as native left it (both end tags "native 999", no hulls); the Attacker slot empty; the band
empty. Phone: as native.

b0 SAY: "Rule two: don't leave the native VLAN on VLAN one. Picture both ends still on the default. VLAN one is where every unconfigured port lands, and right now every spare port on BldgSW is in VLAN one."
| cue | said | desktop | phone |
|---|---|---|---|
| «Rule» | rule two | top-lane chip "Rule 2: not VLAN 1" | top lane |
| «Picture» | picture both on the default | whatIf frame (amber dashed, tag "what if") round the pair; both end tags retype "native 1" | = |
| «unconfigured» | every unconfigured port | a spare-port tag "spare ports · VLAN 1" on BldgSW (desktop (360, 330)) | (220, 290) |
| «spare» | every spare port on BldgSW | a dashed hull "VLAN 1" round the spare-port tag | = |

b1 SAY: "So an attacker who plugs into a spare wall jack starts out in the native VLAN. Normal devices never add tags, but attack software can write any bytes it likes, tags included. So the attacker sends a frame with two tags: an outer tag for VLAN one, and an inner tag for VLAN thirty."
| cue | said | desktop | phone |
|---|---|---|---|
| «attacker» | an attacker | the Attacker laptop appears in the VLAN 1 hull (ghost, amber dashed) | = |
| «native» | in the native VLAN | the hull's label gains "= native" | = |
| «Normal» | normal devices never tag | LabPC glows with "no tags" | = |
| «software» | attack software can write tags | a small "</>" chip on the laptop | = |
| «included» | tags included | the "</>" chip gains "+ tags" | = |
| «two» | two tags | a TagFrame at the laptop with two empty tag cells | = |
| «outer» | outer tag VLAN 1 | the outer cell types "1" | = |
| «inner» | inner tag VLAN 30 | the inner cell types "30" | = |

b2 SAY: "BldgSW sees the outer tag. It matches the native VLAN, so the switch strips that tag and sends the frame across the trunk without one, except the inner tag is still there."
| cue | said | desktop | phone |
|---|---|---|---|
| «outer» | the outer tag | the frame runs to BldgSW (0.6 s); the outer cell glows | = |
| «matches» | matches the native VLAN | a "= native 1" tag beside it | = |
| «strips» | strips that tag | the outer cell lifts off and fades (amber flash) | = |
| «trunk» | across the trunk | the frame crosses (0.8 s) | = |
| «inner» | the inner tag is still there | the "30" cell glows amber | = |

b3 SAY: "BldgSW2 reads that inner tag, thirty, and delivers the frame into VLAN thirty, to ImagingPC, where the attacker had no right to be. That's VLAN hopping, by double tagging."
| cue | said | desktop | phone |
|---|---|---|---|
| «reads» | BldgSW2 reads 30 | the frame at BldgSW2; its "30" cell glows | = |
| «delivers» | into VLAN 30, to ImagingPC | a dashed hull "VLAN 30" draws round ImagingPC; the frame lands with a red outline (the fault) | = |
| «right» | no right to be there | a red ✕ badge on the frame (sfx buzz) | = |
| «hopping» | VLAN hopping by double tagging | the top-lane chip retypes "VLAN hopping · double tagging" | = |

b4 SAY: "It only works one way. ImagingPC's replies travel normally and never come back to the attacker's VLAN. But one way is enough to send malicious traffic in."
| cue | said | desktop | phone |
|---|---|---|---|
| «way» | one way | a one-way arrow "→" along the trunk | = |
| «replies» | the replies | a reply chip leaves ImagingPC toward BldgSW (0.6 s) | = |
| «never» | never come back | the reply chip stops at BldgSW with a neutral ✕ (it can't reach VLAN 1) | = |
| «enough» | one way is enough | the delivered frame pulses | = |

b5 SAY: "The fix is simple. On both ends of every trunk, make the native VLAN an unused VLAN that no access port belongs to, and keep access ports out of VLAN one. With no device in the native VLAN, there's nowhere to start the attack."
| cue | said | desktop | phone |
|---|---|---|---|
| «fix» | the fix | the whatIf frame, the delivered frame and the VLAN 30 hull fade | = |
| «both» | both ends | both end tags retype "native 999" | = |
| «unused» | an unused VLAN | a small empty hull "VLAN 999 · no ports" above the trunk | = |
| «out» | access ports out of VLAN 1 | the spare-port tag retypes "spare ports · not VLAN 1"; its VLAN 1 hull fades | = |
| «nowhere» | nowhere to start | the laptop's two-tag frame stops at BldgSW with a neutral ✕ | = |

b6 SAY: "That's another item on Dana's list. In Lab twenty-nine you'll create VLAN nine ninety-nine with no ports in it, make it the native VLAN on both trunks, and tell the routers too, so both ends of each trunk agree. Some switches can even tag the native VLAN, so nothing crosses a trunk untagged at all."
| cue | said | desktop | phone |
|---|---|---|---|
| «list» | another item | top-lane chip "Audit 4: native VLAN still 1" | top lane |
| «twenty-nine» | Lab 29 | LabStrip "Lab 29 · step 5 · native VLAN 999" (band y 452) | band y 576 |
| «ports» | no ports in it | a small empty hull "VLAN 999 · no ports" above the trunk glows | = |
| «trunks» | native on both trunks | the strip's text appends " · Gi0/1 + Gi0/2" | sub line |
| «routers» | tell the routers too | the strip's sub types "routers: G0/0.999 · dot1Q 999 native" | = |
| «agree» | both ends agree | AuditCard row 4 ✓ (top-lane chip "✓ native VLAN 999", pop) | top lane |
| «tag» | tag the native VLAN | a small tag "or: tag the native VLAN" above the strip (desktop (480, 430)) | (270, 552) |

b7 (exam pin) SAY: "On the exam: the native VLAN is the one untagged VLAN on a trunk. Both ends must match, and moving it to an unused VLAN stops double-tagging VLAN hopping. Turning DTP off stops a rogue device from forming a trunk."
- pin `{ type: 'exam' }`.
- Motion: b0 the what-if and the spare ports; b1 the attacker and the two tags; b2 the strip; b3 the hop; b4 the
  one-way reply; b5 the fix; b6 the strip. Longest quiet ≤ 11 words.
- Phone: SwitchPair phone geometry with the Attacker at (220, 330); the TagFrame chip ≤ 160 units wide (two cells "1"
  and "30" + "frame"); the LabStrip at y 576.

### 12 · svi-mgmt — An address for a switch (`svi-mgmt`, new; BldgMap `stick`, CmdCard)
Set from frame 1: BldgMap `stick` with BldgR2 and both trunks (desktop NewBldg (300, 110), BldgR2 (660, 110), BldgSW (480,
260), PCs y 420 with names and VLAN tags; StaffPC's address "172.16.40.2" shown), no SVI box yet. Desktop card zone:
x 600–920, y 170–290 (above the BldgSW → LabPC cable, which is at y ≥ 306 for x ≥ 600). Phone: BldgMap `stick` phone
geometry; the lower band y 530–640 for the CmdCard.

b0 SAY: "That's VLANs and trunks done, and we're past the halfway point of today's class. Back to Dana's list: nobody can manage BldgSW remotely. To reach a switch over SSH or SNMP, it needs an IP address, but a layer two switch port doesn't have one. It just moves frames."
| cue | said | desktop | phone |
|---|---|---|---|
| «done» | VLANs and trunks done | a top-lane chip "VLANs + trunks ✓" | top lane |
| «halfway» | past halfway | it retypes "halfway ✓" | = |
| «remotely» | manage it remotely | the chip retypes "Audit 2: no remote management"; a dashed arrow StaffPC → BldgSW with a "?" | = |
| «SSH» | SSH or SNMP | a chip "SSH · SNMP" on the arrow | = |
| «address» | it needs an IP address | a dashed empty address slot beside BldgSW (start-anchored (540, 252)) | (316, 250) |
| «frames» | it just moves frames | a plain frame chip passes through BldgSW (0.6 s) | = |

b1 SAY: "The answer is an SVI, a switch virtual interface: a virtual interface for a whole VLAN. You create it with interface vlan and a number, and give it an IP address, just like a router interface."
| cue | said | desktop | phone |
|---|---|---|---|
| «SVI» | an SVI | the slot becomes a dashed box "SVI" on BldgSW | = |
| «whole» | for a whole VLAN | the box's sub "one per VLAN" | = |
| «number» | interface vlan + number | the box retypes "interface vlan N" | = |
| «address» | give it an IP address | the box gains a second line "+ IP address" | = |

b2 SAY: "BldgSW gets its own management VLAN, ninety-nine, using a spare block from chapter one point seven's plan: one seventy-two dot sixteen dot forty dot two thirty-two, slash twenty-nine. NewBldg takes dot two thirty-three as the gateway, and the switch's SVI takes dot two thirty-four."
| cue | said | desktop | phone |
|---|---|---|---|
| «management» | a management VLAN | the box retypes "Vlan99 · Mgmt" | = |
| «seven's» | 1.7's plan | a top-lane tag "spare block · 1.7 plan" | top lane |
| «twenty-nine» | 172.16.40.232/29 | the tag retypes "172.16.40.232/29" (mono 19) | = |
| «gateway» | NewBldg .233 | tag "G0/0.99 · .233" beside NewBldg (start-anchored (350, 116)) | (200, 124) |
| «thirty-four» | the SVI .234 | the box's line 2 "172.16.40.234" | "…40.234" |

b3 SAY: "Why a separate VLAN for it? So only IT devices share a subnet with the switches' management addresses, and a user VLAN's broadcasts and problems never reach them."
| cue | said | desktop | phone |
|---|---|---|---|
| «separate» | a separate VLAN | a dashed hull "VLAN 99" round the SVI box and NewBldg's .99 tag (a thin band along the trunk) | = |
| «IT» | only IT devices | a small "IT only" tag on the hull | = |
| «addresses» | management addresses | NewBldg's ".233" tag and the SVI's ".234" glow | = |
| «broadcasts» | user broadcasts never reach them | a VLAN 10 broadcast chip from StaffPC stops at the hull with a neutral ✕ | = |

b4 SAY: "Now the line people forget: ip default-gateway, pointing at dot two thirty-three. Why would a switch that doesn't route need a gateway? Because when StaffPC, in a different subnet, pings the switch, the switch has to send its reply somewhere."
| cue | said | desktop | phone |
|---|---|---|---|
| «forget» | the line people forget | a CmdCard draws in the card zone: "ip default-gateway 172.16.40.233" | lower band |
| «pointing» | pointing at .233 | NewBldg's ".233" tag glows | = |
| «route» | a switch that doesn't route | a tag "layer 2: doesn't route" under the SVI box | top lane |
| «StaffPC» | StaffPC, another subnet | StaffPC glows; its address glows | = |
| «pings» | pings the switch | a ping chip runs StaffPC → BldgSW → up the trunk to NewBldg → back down to the SVI box (1.6 s) | = |
| «reply» | send its reply somewhere | a reply chip leaves the SVI box toward NewBldg (0.6 s) | = |

b5 SAY: "Without that line, the switch can answer only devices in its own slash twenty-nine, and nothing else. That's a classic exam scenario: you can't reach a layer two switch from another subnet. Check two things: the SVI's address, and the default gateway. Another item off the list."
| cue | said | desktop | phone |
|---|---|---|---|
| «Without» | without that line | the CmdCard's line strikes through (amber: a what-if) | = |
| «own» | only its own /29 | the reply chip stops at BldgSW with a red ✕ (the fault: unreachable, sfx buzz); the VLAN 99 hull glows | = |
| «scenario» | a classic scenario | top-lane chip "Can't reach the switch from another subnet?" | top lane, short form "Can't reach switch from other subnet?" (37 characters ≈ 400 units) |
| «Check» | check two things | two empty check slots beside the chip | top lane, under the chip |
| «address» | check the SVI's address | the SVI box glows | = |
| «gateway» | and the default gateway | the strike clears and the line glows ✓; a reply reaches StaffPC ✓ | = |
| «list» | another item off the list | AuditCard row 2 ✓ (top-lane chip "✓ mgmt VLAN 99 + SVI", pop) | top lane |

b6 SAY: "And a layer two switch needs just that one SVI. It doesn't route between VLANs ten, twenty and thirty. NewBldg still does that. Routing between VLANs with SVIs takes a layer three switch."
| cue | said | desktop | phone |
|---|---|---|---|
| «one» | just one SVI | the SVI box pulses | = |
| «route» | it doesn't route between VLANs | a "StaffPC → LabPC" chip goes up the trunk to NewBldg and back down (1.6 s) | = |
| «NewBldg» | NewBldg still does | NewBldg glows | = |
| «three» | a layer 3 switch | a ghost switch with the L3 badge (dashed) in the card zone (desktop (760, 230)), tag "next: layer 3 switch" | top lane |
- Motion: b0 the chips and the frame; b1 the SVI box; b2 the addresses; b3 the hull; b4 the card and the ping; b5 the
  what-if and the fix; b6 the routed chip and the ghost. Longest quiet ≤ 11 words.
- Phone: BldgMap `stick` phone geometry; the SVI box right of BldgSW at (316–500, 240–290) (two lines, "Vlan99 · Mgmt" /
  "…40.234"); the CmdCard in the lower band (one line "ip default-gateway 172.16.40.233", 31 characters mono 19 ≈ 354
  units); the top lane one chip at a time.

### 13 · svi-route — A switch that routes (`svi-route`, new; CoreMap `core`, CmdCard, StickVsSvi)
Set from frame 1: CoreMap `core` with CoreSW, StaffPC2 (Fa0/1) and ExamPC2 (Fa0/2) and their addresses; the Phone,
LobbyPC and fa3 at 0; the SVI row empty (no boxes); no L3 badge, no file tag. Desktop band y 440–516 empty. Phone: CoreMap
`core` phone geometry; the lower band y 420–640 empty.

b0 SAY: "For the second use of SVIs, we go back to headquarters' renovated closet from the opening. That's a different Packet Tracer file, built from scratch in Lab thirty-one. Its one switch, CoreSW, is a layer three switch: a switch that can also route."
| cue | said | desktop | phone |
|---|---|---|---|
| «second» | the second use | top-lane chip "SVI use 2: routing" | top lane |
| «closet» | headquarters' closet | the chip retypes "headquarters · renovated" | = |
| «file» | a different file | fileTag "new file · brightwater-2-2-core.pkt" under CoreSW's name | "new file · …2-2-core.pkt" |
| «thirty-one» | Lab 31 | the fileTag gains "· Lab 31" | second line "Lab 31" |
| «CoreSW» | CoreSW | CoreSW glows | = |
| «three» | a layer 3 switch | the L3 badge pops on CoreSW | = |
| «route» | can also route | the badge pulses | = |

b1 SAY: "Give it one SVI per VLAN, each with the address that VLAN's hosts use as their gateway. Interface vlan ten gets ten dot sixty-one dot ten dot one. Interface vlan twenty gets ten dot sixty-one dot twenty dot one. Then one command turns routing on: ip routing."
| cue | said | desktop | phone |
|---|---|---|---|
| «SVI» | one SVI per VLAN | two dashed SVI slots draw in the row above CoreSW | = |
| «gateway» | the hosts' gateway | StaffPC2's and ExamPC2's "gw" tags appear under their addresses ("gw 10.61.10.1", "gw 10.61.20.1") | "gw ….10.1", "gw ….20.1" |
| «Interface» | interface vlan 10 → 10.61.10.1 | slot 1 types "Vlan10 · 10.61.10.1" | "Vlan10 · .10.1" |
| «Interface#2→ifv20» | interface vlan 20 → 10.61.20.1 | slot 2 types "Vlan20 · 10.61.20.1" | "Vlan20 · .20.1" |
| «command» | one command | an empty chip slot under CoreSW | = |
| «routing» | ip routing | a chip "ip routing" under CoreSW | = |

b2 SAY: "StaffPC2, at ten dot sixty-one dot ten dot ten, pings ExamPC2 in VLAN twenty. The packet goes to its gateway, the switch's own SVI, gets routed inside the switch, and comes out to ExamPC2. It never leaves the box."
| cue | said | desktop | phone |
|---|---|---|---|
| «pings» | StaffPC2 pings ExamPC2 | a ping chip at StaffPC2 | = |
| «gateway» | to its gateway, the SVI | the chip runs into CoreSW and up to the Vlan10 box (0.8 s) | = |
| «routed» | routed inside | an arrow Vlan10 → Vlan20 inside the row; the chip follows (0.4 s) | = |
| «comes» | out to ExamPC2 | the chip runs down to ExamPC2 ✓ (0.8 s) | = |
| «box» | never leaves the box | CoreSW's outline glows | = |

b3 SAY: "Show ip route proves it: two connected routes, ten dot sixty-one dot ten and ten dot sixty-one dot twenty, each through its VLAN interface. No router anywhere."
| cue | said | desktop | phone |
|---|---|---|---|
| «route» | show ip route | a CmdCard in the band (desktop x 40–920, y 440–516): "CoreSW# show ip route" | lower band |
| «connected» | two connected routes | line 1 "C 10.61.10.0/24 is directly connected, Vlan10" | "C 10.61.10.0/24 · Vlan10" |
| «twenty» | and 10.61.20 | line 2 "C 10.61.20.0/24 is directly connected, Vlan20" | "C 10.61.20.0/24 · Vlan20" |
| «interface» | through its VLAN interface | "Vlan10" and "Vlan20" glow in the lines and the boxes | = |
| «router» | no router anywhere | a neutral tag "no router" | top lane |

b4 SAY: "Compare that with router on a stick from last class. There, each VLAN's gateway was a subinterface on a router, and every packet between VLANs went up the trunk and back down, sharing that one link. Here, the gateways are SVIs, and the routing happens inside the switch, in hardware."
| cue | said | desktop | phone |
|---|---|---|---|
| «Compare» | compare | the CoreMap and the card fade to 0; **StickVsSvi** (NEW, np-2-2b.js) draws two panels: left "Router on a stick · 2.1" (a mini NewBldg over BldgSW with a trunk; desktop x 40–460), right "Layer 3 switch · SVIs" (a mini CoreSW with the L3 badge; x 500–920), each 300 tall | stacked: top panel y 80–340, bottom y 360–620 |
| «stick» | router on a stick | the left panel's title "Router on a stick · 2.1" types | = |
| «subinterface» | gateways = subinterfaces | left: "G0/0.10 · .20 · .30" by the router | = |
| «trunk» | up the trunk and back down | left: a chip climbs the trunk and comes back down (1.2 s) with "× 2" | = |
| «link» | sharing one link | left: a split bar "10 | 20 | 30" on the trunk, "one link, shared" | = |
| «SVIs» | gateways = SVIs | right: "Vlan10 · Vlan20" boxes on CoreSW | = |
| «hardware» | inside the switch, in hardware | right: a chip goes in and out of CoreSW (0.6 s), "inside the switch · hardware" | = |

b5 SAY: "So router on a stick suits a small site with a spare router. SVIs on a layer three switch run most offices and campus distribution layers. On the exam, routing between VLANs on a switch means one SVI per VLAN, plus ip routing."
| cue | said | desktop | phone |
|---|---|---|---|
| «small» | a small site | left panel tag "small site, spare router" | = |
| «SVIs» | SVIs on a layer 3 switch | the right panel glows | = |
| «offices» | most offices | right panel tag "most offices, campus distribution" | "most offices" |
| «exam» | on the exam | a chip under both panels types "routing on a switch = one SVI per VLAN" | two lines |
| «plus» | plus ip routing | the chip's "+ ip routing" part types (its first part types on «exam») | = |
- Motion: b0 the chips, the file tag, the badge; b1 SVI boxes; b2 the ping inside; b3 the route lines; b4 the two panels;
  b5 the tags. Longest quiet ≤ 11 words.
- Phone: CoreMap `core` phone geometry (SVI row y 70–98, CoreSW (270, 170), PCs y 330); the route lines in their short
  forms (≤ 26 characters); StickVsSvi stacked.

### 14 · svi-up — When an SVI is up (`svi-up`, new; CoreMap `core`, IfBriefCard)
Set from frame 1: CoreMap `core` as svi-route b3 left it (CoreSW with the L3 badge, the SVI row with Vlan10 and Vlan20
boxes, StaffPC2 and ExamPC2 with addresses; Phone / LobbyPC at 0) and the **IfBriefCard** (NEW, np-2-2b.js: a mono card
"show ip interface brief" with rows "Interface · Status · Protocol", each row's status / protocol retypable, a per-row
glow and an amber state) at desktop x 560–920, y 290–470 (the Phone's slot is empty in this scene), empty until b0
«brief». Phone: the lower band y 420–640 holds the card (b0, b2–b3) or the checklist (b1); never both full (see b1).

b0 SAY: "One more thing about SVIs, and it catches a lot of people. An SVI isn't up just because you configured it. CoreSW has a third SVI, Vlan fifty, at ten dot sixty-one dot fifty dot one, for the phones. Show ip interface brief: Vlan ten and Vlan twenty say up, up. Vlan fifty says up, down."
| cue | said | desktop | phone |
|---|---|---|---|
| «catches» | it catches people | top-lane chip "configured ≠ up" (amber) | top lane |
| «configured» | just because you configured it | the Vlan10 and Vlan20 boxes glow | = |
| «third» | a third SVI | slot 3's dashed outline draws | = |
| «fifty» | Vlan50 | slot 3 types "Vlan50 · 10.61.50.1" (its outline draws on «third») | "Vlan50 · .50.1" |
| «phones» | for the phones | a ghost phone (dashed) at Fa0/3's place ((600, 360)) with tag "no phone yet" | (360, 330) |
| «brief» | show ip interface brief | the IfBriefCard draws with its header | lower band |
| «twenty» | Vlan10 and Vlan20: up, up | rows 1–2 type "Vlan10 · up · up", "Vlan20 · up · up" | = |
| «down» | Vlan50: up, down | row 3 types "Vlan50 · up · down" with "down" amber | = |

b1 SAY: "An SVI shows up, up only when three things are true. It isn't shut down. Its VLAN exists. And at least one port in that VLAN is up and forwarding: an access port with a device on it, or a trunk that carries the VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | three things | a three-row checklist draws in the band left of the card (desktop x 40–520, y 440–516, three lines at 26) | the card folds to its row 3 (y 440); the checklist below (y 480–600) |
| «shut» | not shut down | line 1 "1 · not shut down" | = |
| «exists» | its VLAN exists | line 2 "2 · its VLAN exists" | = |
| «forwarding» | a port in the VLAN is up | line 3 "3 · a port in that VLAN is up" | = |
| «access» | an access port with a device | StaffPC2's Fa0/1 link glows | = |
| «trunk» | or a trunk carrying it | line 3 gains "(access or trunk)" | second line |

b2 SAY: "Vlan fifty is down because no port is in VLAN fifty yet: no phone is plugged in. So here's my question for you. Shut Fast Ethernet zero slash two, ExamPC2's port, the only port in VLAN twenty. What happens to the Vlan twenty SVI?"
| cue | said | desktop | phone |
|---|---|---|---|
| «down» | Vlan50 is down | row 3's "down" pulses | = |
| «yet» | no port in VLAN 50 yet | checklist line 3 gets an amber "✕ Vlan50" | = |
| «plugged» | no phone plugged in | the ghost phone pulses | = |
| «question» | my question for you | the checklist fades; the card's row 2 glows | the card unfolds (rows 1–3) |
| «Shut» | shut Fa0/2 | the fa2 link turns amber dashed with a "shutdown" tag (a deliberate test, not a fault) | = |
| «only» | the only VLAN 20 port | ExamPC2 dims to 40% | = |
| «happens» | what happens to Vlan20? | a "?" pill on row 2 | = |
- predict G3: `{ id: 'g3-svi', q: 'Fa0/2, the only port in VLAN 20, is shut. What does the Vlan20 SVI show?', options: ['up/down, and its route leaves the table', 'up/up: SVIs never go down', 'administratively down', 'It moves to VLAN 1'], answer: 0, reveal: 'No active port in VLAN 20, so the SVI\'s line protocol goes down and 10.61.20.0/24 leaves show ip route.' }`

b3 SAY: "It drops to up, down, and its connected route vanishes from the routing table, so nothing can be routed to VLAN twenty. Bring the port back, and the SVI comes back. If you went straight to the third rule, the active port, you're reading SVIs exactly the way the exam wants."
| cue | said | desktop | phone |
|---|---|---|---|
| «drops» | it drops to up, down | row 2 retypes "Vlan20 · up · down" ("down" amber); the "?" leaves | = |
| «vanishes» | its route vanishes | a route line "C 10.61.20.0/24 … Vlan20" types in the band and strikes through (amber) | lower band line |
| «nothing» | nothing can be routed there | a ping chip from StaffPC2 stops at CoreSW (neutral ✕) | = |
| «back» | bring the port back | fa2 turns solid, ExamPC2 to full, row 2 retypes "up · up" ✓, the route line un-strikes | = |
| «rule» | the third rule | the checklist returns with line 3 glowing (praise) | = |
| «exam» | the way the exam wants | a small tag "exam ✓" by the checklist | = |

b4 SAY: "It's also why BldgSW's management SVI came up the moment VLAN ninety-nine existed: trunk G zero slash one carries VLAN ninety-nine, and that trunk is up. One more default to know: interface vlan one on a Cisco switch starts shut down, so it needs no shutdown before it can come up."
| cue | said | desktop | phone |
|---|---|---|---|
| «management» | BldgSW's management SVI | the route line fades; an inset card in the band "BldgSW · Vlan99 · up · up" with a mini trunk icon | lower band |
| «ninety-nine» | as soon as VLAN 99 existed | the inset's "Vlan99" glows | = |
| «trunk» | trunk Gi0/1 carries VLAN 99 | the inset gains "← via trunk Gi0/1 (carries 99)"; checklist line 3's "(trunk)" glows | = |
| «up#2→up4» | that trunk is up | the inset's "up · up" glows | = |
| «default» | one more default | the inset fades; a chip "interface vlan 1" | = |
| «shut» | starts shut down | the chip gains "· shut by default" | = |
| «shutdown» | needs no shutdown | the chip gains "→ no shutdown" | second line |

b5 SAY: "The trap: testing a brand-new SVI with nothing plugged in, and deciding it's broken. Before you blame the address, look for an active port in its VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «trap» | the trap | top-lane chip "trap: new SVI, nothing plugged in" (amber) | top lane |
| «broken» | deciding it's broken | the ghost phone and row 3 "up · down" glow | = |
| «address» | before you blame the address | the Vlan50 box's address glows, then dims | = |
| «active» | look for an active port | checklist line 3 pulses | = |

b6 (exam pin) SAY: "On the exam: an SVI is up only when it isn't shut down, its VLAN exists, and at least one port in that VLAN is up. A layer two switch needs one management SVI and a default gateway. A layer three switch routes with one SVI per VLAN and ip routing."
- pin `{ type: 'exam' }`.
- Motion: b0 the third SVI, the card; b1 the checklist; b2 the shut; b3 the drop and the return; b4 the inset and the
  vlan 1 chip; b5 the trap. Longest quiet ≤ 11 words.
- Phone: the IfBriefCard (header + 3 rows at 28, mono 19, "Vlan20  up  down" ≈ 16 characters) in the lower band; it
  folds to one row while the checklist is up (b1, b3 end); the route line and the inset take the band one at a time.

### 15 · voice — One port, two VLANs (`voice-vlan`, new; CoreMap `desk`, PhoneSteps, CmdCard, LabStrip)
Set from frame 1: CoreMap `desk` (CoreSW, fa3 with its "Fa0/3" tag, the IP phone, pcport, LobbyPC, names; no addresses,
no hulls) plus the Vlan50 SVI box above CoreSW "Vlan50 · 10.61.50.1 · up/down" (desktop centred (300, 80), 230 wide; phone
(150, 66)) and a "VOICE" / "STAFF" pool strip (hidden until b6 / b7); the right column (x 560–920) empty. Phone: CoreMap
`desk` phone geometry; the lower band y 420–640 empty.

b0 SAY: "Back to the desk from the opening: one jack, an IP phone, and a PC plugged into the phone. The phone is a small computer that sends voice as data, and inside it there's a tiny switch, with a second port for the PC."
| cue | said | desktop | phone |
|---|---|---|---|
| «desk» | the desk from the opening | the dock chip "One port, two networks: how?" returns to the top lane | top lane |
| «jack» | one jack | the wall jack pops on fa3 | = |
| «phone» | an IP phone | the phone glows | = |
| «computer» | a small computer | a tag "a small computer" beside the phone | = |
| «voice» | sends voice as data | a voice chip "voice" leaves the phone up fa3 (0.6 s) | = |
| «tiny» | a tiny switch inside | the phone's cutaway opens (phoneCut 0 → 1, 0.6 s): a mini 3-port switch | = |
| «PC#2→pc0» | a second port for the PC | the cutaway's "PC port" label glows and pcport pulses | = |

b1 SAY: "So two devices share one switch port, and they need different treatment. Voice needs low delay and jitter, and usually its own subnet and security rules. The answer is a voice VLAN: a second VLAN on the access port, just for the phone."
| cue | said | desktop | phone |
|---|---|---|---|
| «share» | share one port | the Fa0/3 tag glows | = |
| «treatment» | different treatment | the phone and LobbyPC glow together | = |
| «jitter» | low delay and jitter | a tag "low delay · low jitter" beside the phone | = |
| «subnet» | its own subnet and rules | the tag gains "· own subnet" | second line |
| «answer» | the answer | the dock chip pulses | = |
| «second» | a second VLAN on the access port | the Fa0/3 tag gains "+ voice VLAN" | = |
| «phone» | just for the phone | the phone glows | = |

b2 SAY: "Fast Ethernet zero slash three gets two lines: switchport access vlan ten, for the PC's data, and switchport voice vlan fifty, for the phone. Now plug the phone in, and watch five steps."
| cue | said | desktop | phone |
|---|---|---|---|
| «lines» | two lines | a CmdCard in the right column (x 560–920, y 70–170): "interface FastEthernet0/3" | lower band y 420–500 |
| «ten» | access vlan 10 | line 2 "switchport access vlan 10" | = |
| «fifty» | voice vlan 50 | line 3 "switchport voice vlan 50" | = |
| «plug» | plug the phone in | fa3 redraws from CoreSW to the phone (0.6 s, sfx click) | = |
| «five» | five steps | **PhoneSteps** (NEW, np-2-2b.js: StepList (np-1-7) with five numbered empty slots) in the right column (x 560–920, y 196–440, 48 apart) | one step at a time in y 520–640 (the current step's text) |

b3 SAY: "One: power. CoreSW's ports supply power over the same cable, called PoE, so the phone needs no power brick of its own."
| cue | said | desktop | phone |
|---|---|---|---|
| «One» | step 1 | slot 1 types "1 · PoE power" | step line "1 · PoE power" |
| «supply» | power over the same cable | dots run down fa3 (0.8 s) | = |
| «PoE» | PoE | the phone's screen lights | = |
| «brick» | no power brick | a small brick glyph with a neutral ✕ beside the phone | = |

b4 SAY: "Two: the switch tells the phone which voice VLAN to use. It does that with CDP, Cisco's discovery protocol, or with LLDP-MED, the standard version for phones, which can also hand over the phone's priority and power needs."
| cue | said | desktop | phone |
|---|---|---|---|
| «Two» | step 2 | slot 2 types "2 · told: voice VLAN 50" | step line |
| «tells» | the switch tells the phone | a message chip "voice VLAN 50" runs CoreSW → phone (0.8 s) | = |
| «CDP» | CDP | the chip's label "CDP" | = |
| «LLDP-MED» | or LLDP-MED | it gains "/ LLDP-MED"; slot 2 gains "(CDP / LLDP-MED)" | = |
| «priority» | priority and power needs | the chip gains "+ priority, power" | = |

b5 SAY: "Three: the phone tags its own voice frames with VLAN fifty, and puts five in the priority field from the tag. That three-bit field is called CoS, class of service, and a switch with QoS turned on queues those frames ahead of the PC's data."
| cue | said | desktop | phone |
|---|---|---|---|
| «Three» | step 3 | slot 3 types "3 · voice tagged: VID 50, CoS 5" | step line |
| «tags» | tags its voice frames VLAN 50 | a TagFrame "50" leaves the phone up fa3 | = |
| «five» | priority 5 | the tag cell retypes "50 · CoS 5" | = |
| «CoS» | CoS, class of service | a tag "CoS = the 3-bit PCP" beside slot 3 (19 / 600) | top lane |
| «queues» | a QoS switch queues them first | at Fa0/3 a queue glyph: the voice chip moves ahead of a "data" chip (0.6 s) | = |

b6 SAY: "Four: the phone asks DHCP for an address in the voice VLAN. CoreSW's voice pool answers with ten dot sixty-one dot fifty dot twenty-one, and gateway dot one: the Vlan fifty SVI. And look: that SVI just changed from up, down to up, up. VLAN fifty finally has an active port."
| cue | said | desktop | phone |
|---|---|---|---|
| «Four» | step 4 | slot 4 types "4 · DHCP: 10.61.50.21" | step line |
| «DHCP» | asks DHCP | a "DHCP?" chip runs phone → CoreSW (0.6 s) | = |
| «pool» | the voice pool | a pool tag "VOICE pool" right of CoreSW | = |
| «twenty-one» | 10.61.50.21 | the phone's address types "10.61.50.21" | = |
| «SVI» | gateway: the Vlan50 SVI | the Vlan50 box glows | = |
| «changed» | up/down → up/up | the box's state retypes "up/up" ✓ (sfx pop) | = |
| «active» | an active port at last | fa3 glows | = |

b7 SAY: "Five: the PC's frames pass through the phone with no tag, so the switch puts them in the access VLAN, VLAN ten. LobbyPC asks DHCP too, and the staff pool gives it ten dot sixty-one dot ten dot twenty-one. Two networks, one port. That's the opening, solved."
| cue | said | desktop | phone |
|---|---|---|---|
| «Five» | step 5 | slot 5 types "5 · PC untagged → VLAN 10" | step line |
| «tag» | through the phone with no tag | a plain chip "no tag" runs LobbyPC → the cutaway → up fa3 (0.8 s) | = |
| «access» | the access VLAN, 10 | hull d10 "VLAN 10 · data" draws round LobbyPC | = |
| «staff» | the staff pool | a pool tag "STAFF pool" under "VOICE pool" | = |
| «twenty-one» | 10.61.10.21 | LobbyPC's address types "10.61.10.21" | = |
| «networks» | two networks | hull d50 "VLAN 50 · voice" draws round the phone; both hulls glow | = |
| «solved» | the opening, solved | the dock chip gains ✓ (sfx chime) | = |

b8 SAY: "Notice what didn't happen. The port never became a trunk. It's still an access port: only the phone's voice frames are tagged."
| cue | said | desktop | phone |
|---|---|---|---|
| «Notice» | notice | the PhoneSteps fade to 30% | step line fades |
| «trunk» | never a trunk | a neutral chip "≠ trunk" on fa3 | = |
| «access» | still an access port | the Fa0/3 tag retypes "Fa0/3 · access port (+ voice VLAN)" | "Fa0/3 · access" |
| «tagged» | only voice is tagged | the phone's tag cell pulses | = |

b9 SAY: "Why go to this trouble? Voice and data land in separate subnets, with separate DHCP scopes and firewall rules. Calls can get priority. And each desk needs just one cable."
| cue | said | desktop | phone |
|---|---|---|---|
| «trouble» | why bother | the PhoneSteps fade to 0; three empty reason slots in the right column | lower band |
| «subnets» | separate subnets | the two hulls glow; slot 1 "separate subnets" | = |
| «scopes» | separate scopes and rules | the pool tags glow; slot 1 gains "· scopes · rules" | = |
| «priority» | calls can get priority | slot 2 "priority for calls (with QoS)"; the queue glyph pulses | = |
| «cable» | one cable per desk | slot 3 "one cable per desk"; fa3 pulses | = |

b10 SAY: "Two exam scenarios to know. Phones work, but the PCs behind them get no address: check the access VLAN, because the working phones prove the voice VLAN is fine. And calls are choppy whenever people download files: the phones need a voice VLAN with QoS."
| cue | said | desktop | phone |
|---|---|---|---|
| «scenarios» | two exam scenarios | the reason slots fade; two scenario cards in the right column (x 560–920, y 90–230 and 260–400) | lower band, one card at a time |
| «Phones» | phones work, PCs get no address | card 1 symptom "Phones work · PCs get no address" | = |
| «access» | check the access VLAN | card 1 answer "→ the access (data) VLAN" | = |
| «prove» | the phones prove voice is fine | card 1 gains "(voice VLAN ✓)" | = |
| «choppy» | choppy calls during downloads | card 2 symptom "Choppy calls during downloads" | card 2 replaces card 1 |
| «QoS» | voice VLAN with QoS | card 2 answer "→ voice VLAN + QoS" | = |

b11 SAY: "You'll plug this exact phone and PC into CoreSW yourself in Lab thirty-one, after next class."
| cue | said | desktop | phone |
|---|---|---|---|
| «plug» | you'll plug them in | the phone and LobbyPC glow | = |
| «thirty-one» | Lab 31 | LabStrip "Lab 31 · step 3 · one jack, a phone and a PC" (desktop band y 452, x 40–920; the cards end at y 400) | band y 576 |
| «next» | after next class | the strip's sub "after next class · new file" | = |

b12 (exam pin) SAY: "On the exam: a voice VLAN puts an IP phone and the PC behind it in different VLANs on one access port. The phone learns its VLAN from CDP or LLDP-MED and tags its voice frames. The PC's frames stay untagged, in the access VLAN."
- pin `{ type: 'exam' }`.
- Motion: b0 the cutaway; b1 the needs; b2 the command and the plug; b3–b7 one step each (power dots, the message, the
  tag, DHCP + the SVI flip, the PC's frame + both hulls); b8 the not-a-trunk; b9 reasons; b10 scenarios; b11 the strip.
  Longest quiet ≤ 11 words.
- Phone: CoreMap `desk` phone geometry (CoreSW (150, 120), the Vlan50 box (150, 66) above it, phone (150, 300), LobbyPC
  (380, 300)); the CmdCard (b2) at y 420–500; the current step's line at y 540 (two lines max, 20 / 800); scenario cards
  one at a time; the LabStrip at y 576.

### 16 · final — Today on one board (`final-2-2`, new; RowTable, LookAlikes)
Set from frame 1: a **RowTable** (np-1-5) with heads "Symptom" / "Setting" and six empty row slots (desktop x 40–920,
header y 96, rows at 62 pitch from y 140, two lines each; phone: one card per row, three visible at a time, y 90–640,
older rows scrolling up). The LookAlikes (np-1-7, `cards` layout) take the stage in b3 after the table goes to 0.

b0 SAY: "Let's put today on one board: a symptom, and the setting that fixes it. A port stops working after someone tidies up the VLANs: its VLAN was deleted from the database."
| cue | said | desktop | phone |
|---|---|---|---|
| «board» | on one board | the table's heads type | = |
| «fixes» | the setting that fixes it | the "Setting" head glows | = |
| «stops» | a port stops after a tidy-up | row 1 symptom "Port dead after a VLAN tidy-up" | card 1 |
| «deleted» | its VLAN was deleted | row 1 setting "VLAN deleted from the database" | = |

b1 SAY: "Hosts in VLAN twenty on one switch can't reach VLAN twenty on another: the VLAN isn't allowed on the trunk, or was never created on one switch. A native VLAN mismatch in the logs: the two ends of a trunk disagree."
| cue | said | desktop | phone |
|---|---|---|---|
| «reach» | VLAN 20 can't reach VLAN 20 | row 2 symptom "VLAN 20 ↔ VLAN 20 across switches fails" | card 2 |
| «allowed» | not allowed / not created | row 2 setting "not allowed on the trunk, or not created" | = |
| «created» | or never created | row 2 setting gains ", or not created" | = |
| «mismatch» | a native mismatch log | row 3 symptom "'Native VLAN mismatch' in the log" | card 3 |
| «disagree» | the ends disagree | row 3 setting "trunk ends' native VLANs differ" | = |

b2 SAY: "Phones work, the PCs behind them get no address: the access VLAN. Choppy calls during downloads: a voice VLAN with QoS. And you can't reach a layer two switch from another subnet: check its SVI and its default gateway."
| cue | said | desktop | phone |
|---|---|---|---|
| «Phones» | phones work, PCs don't | row 4 symptom "Phones OK, PCs behind them: no address" | card 4 (cards 1–3 scroll up) |
| «access» | the access VLAN | row 4 setting "wrong access (data) VLAN" | = |
| «Choppy» | choppy calls | row 5 symptom "Choppy calls during downloads" | card 5 |
| «QoS» | voice VLAN with QoS | row 5 setting "voice VLAN + QoS" | = |
| «subnet» | can't reach the switch | row 6 symptom "Can't reach a layer 2 switch from another subnet" | card 6 |
| «gateway» | SVI + default gateway | row 6 setting "SVI address + ip default-gateway" | = |

b3 SAY: "And three look-alikes that cost people points. An access port carries one VLAN, untagged. A trunk carries many, tagged, except the native VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «look-alikes» | three look-alikes | the table goes to 0; LookAlikes draws three empty pair cards (heading "Look-alikes") | three cards stacked |
| «access» | access: one VLAN, untagged | card 1 left "access port · one VLAN · untagged" | = |
| «trunk» | trunk: many, tagged | card 1 right "trunk · many VLANs · tagged" | = |
| «native» | except the native VLAN | card 1's note "(except the native VLAN)" | = |

b4 SAY: "The native VLAN is the untagged VLAN on a trunk. A voice VLAN is a tagged VLAN on an access port, for a phone. They're near opposites, and the exam loves to put them side by side."
| cue | said | desktop | phone |
|---|---|---|---|
| «native» | native: untagged, on a trunk | card 2 left "native VLAN · untagged · on a trunk" | = |
| «voice» | voice: tagged, on an access port | card 2 right "voice VLAN · tagged · access port" | = |
| «phone» | for a phone | a small deskphone glyph in card 2's right half | = |
| «opposites» | near opposites | an amber "≠" between the two halves | = |
| «side» | side by side | card 2 glows | = |

b5 SAY: "And an SVI is a virtual VLAN interface on a switch, while a subinterface is a logical interface on a router port. Either one can be a VLAN's gateway."
| cue | said | desktop | phone |
|---|---|---|---|
| «SVI» | SVI: on a switch | card 3 left "SVI · interface vlan 10 · switch" | = |
| «subinterface» | subinterface: on a router port | card 3 right "subinterface · G0/0.10 · router" | = |
| «router» | on a router port | a small router glyph in card 3's right half | = |
| «gateway» | either can be a gateway | card 3's note "both: a VLAN's gateway" | = |
- Motion: one row or card half per spoken item. Longest quiet ≤ 11 words.
- Phone: RowTable as cards (symptom 20 / 800, setting 19 / 600 under it), three on screen; LookAlikes stacked (each card
  two short lines per side).

### 17 · next1 — Part one, done (`part-map` closing)
visual: `CHAPTER_2_2_MAP`, current 0, doneCues ['d1' … 'd5'], moveCue 'move', nextItemCues ['n1' … 'n5'].

b0 SAY: "Here's the map again. Today: VLANs and the VLAN database, trunks and their tags, the native VLAN, SVIs, and voice VLANs. All done."
| cue | said | desktop | phone |
|---|---|---|---|
| «map→here» | the map | the cards | = |
| «database→d1» | VLAN database | tick on item 1 | = |
| «tags→d2» | trunks and tags | tick item 2 | = |
| «native→d3» | native VLAN | tick item 3 | = |
| «SVIs→d4» | SVIs | tick item 4 | = |
| «voice→d5» | voice VLANs | tick item 5 | = |
| «done→done0» | all done | Part 1's card glows (sfx chime) | = |

b1 SAY: "Next class: the links themselves. Why loops are deadly, how spanning tree chooses which port to block, bundling cables into one, speed and duplex, and jumbo frames."
| cue | said | desktop | phone |
|---|---|---|---|
| «Next→move» | next class | "You are here" moves to Part 2 | Part 1 folds, Part 2 opens |
| «deadly→n1» | loops are deadly | "Why loops are deadly" lights | = |
| «chooses→n2» | spanning tree chooses | "How spanning tree chooses" | = |
| «bundling→n3» | bundling cables | "Link aggregation" | = |
| «duplex→n4» | speed and duplex | "Speed and duplex" | = |
| «jumbo→n5» | jumbo frames | "MTU and jumbo frames" | = |
- Motion: a tick per topic, the move, a light per next topic. Longest quiet ≤ 9 words.

### 18 · homework1 — Homework (`class-plan` homework + `labPanel`, Lab 29)
rowCues: ['p', 'l29', 'next']; previewRows: true; sub: { d: 'About 1½ hours · 2 evenings', p: 'About 1½ hours · 2
evenings' }, subCue 'evenings0'; pagesDesc: [['Evening 1 · about 45 min', 'fortyfive0'], ['p3 tag fields', 'three0'],
['p6 SVI rules', 'svi0'], ['p2 VTP: the name', 'wait0']]; lineCues { l29: { desc: 'd29', opens: 'o29' } }; labDesc {
'ch2-2-vlans-done-properly': 'Evening 2 · the audit, fixed' } (28 characters); videoShort { 2: 'Links and loops' };
rowPulse { prop1: 'l29', tw1: 'l29', copy1: 'l29', vtp0: 'p', s3: 'l29', s5: 'l29', there4: 'next' }; labPanel { lab:
'ch2-2-vlans-done-properly', title: "What you'll do in Lab 29", titleCue: 'read2', outlineCue: 'slowly0', items: [['1 · Read
the VLAN database', 'db2'], ['2 · Delete VLAN 30, restore it', 'del2'], ['3 · Mgmt VLAN 99: SVI + gateway', 'mg2'], ['4 ·
Trim both trunks', 'tr2'], ['5 · Native VLAN 999, both ends', 'nv2'], ['6 · Check a desk port, save', 'dk2']], notes:
[['Step 3: NewBldg needs G0/0.99', 'sub3'], ['Step 5: routers need 999 too', 'rt3']] }. Items and notes carry Lab 29's own
step numbers, each ≤ 31 characters (the phone column ≈ 350 units at 19: "3 · Mgmt VLAN 99: SVI + gateway" = 31 ≈ 335 units).
Rows: "Read pages 1–6", Lab 29 ("~50 min · Evening 2 · the audit, fixed" and "opens brightwater-2-1-stick.pkt"), "Next class:
video part 2" ("Links and loops"). Geometry: 2.1's homework1 geometry (desktop rows y 116–332, panel title y 362, two
columns × 4 slots at a 36 pitch: the 6 items + 2 notes fill the 8 slots; phone rows from y 118 (80 each), no panel title,
6 items at 34 + 2 notes at 30 from y 398, the last note at y 628). The pages description (teach.js `pagesFit`): desktop
one line ("Evening 1 · about 45 min · p3 tag fields · p6 SVI rules · p2 VTP: the name", 74 characters ≤ 86); phone two
lines. Evenings: evening 1 = pages 1–6 ≈ 45 min; evening 2 = Lab 29, 50 min; ≈ 95 min = "about an hour and a half".

b0 SAY: "That's today's class. Your homework is about an hour and a half, so split it over two evenings. Evening one: read pages one to six, about forty-five minutes. Read the tag fields on page three and the SVI rules on page six slowly. The VTP note on page two can wait: the name and its danger are enough."
| cue | said | desktop | phone |
|---|---|---|---|
| «class→class0» | today's class | the rows' frame (all rows at 35%) | = |
| «half→half0» | an hour and a half | the sub types "About 1½ hours" | = |
| «evenings→evenings0» | two evenings | it finishes "· 2 evenings" | = |
| «six→p» | pages 1–6 | the pages row lights | = |
| «forty-five→fortyfive0» | about 45 min | its description types "Evening 1 · about 45 min" | = |
| «three→three0» | the tag fields, page 3 | "· p3 tag fields" | = |
| «SVI→svi0» | the SVI rules, page 6 | "· p6 SVI rules" | = |
| «slowly→slowly0» | read them slowly | the panel's outline draws (empty) under the rows | = |
| «VTP→vtp0» | the VTP note | the pages row pulses | = |
| «wait→wait0» | can wait | "· p2 VTP: the name" | = |

b1 SAY: "Evening two is Lab twenty-nine, VLANs Done Properly, about fifty minutes. It opens the router-on-a-stick file you saved at the end of Lab twenty-eight, and its first step saves a copy under a new name, so that file stays as it was."
| cue | said | desktop | phone |
|---|---|---|---|
| «twenty-nine→l29» | Lab 29 | the Lab 29 row lights | = |
| «Properly→prop1» | VLANs Done Properly | it pulses | = |
| «fifty→d29» | about 50 minutes | "~50 min · Evening 2 · the audit, fixed" types | = |
| «router-on-a-stick→o29» | the router-on-a-stick file | "opens brightwater-2-1-stick.pkt" types | = |
| «twenty-eight→tw1» | from Lab 28 | the row pulses | = |
| «copy→copy1» | saves a copy first | the row pulses | = |

b2 SAY: "You'll read the VLAN database, delete VLAN thirty and bring it back, give BldgSW its management VLAN and SVI, trim both trunks, move the native VLAN to nine ninety-nine on both ends, and check a desk port before you save."
| cue | said | desktop | phone |
|---|---|---|---|
| «read→read2» | you'll read | the panel's title "What you'll do in Lab 29" types (desktop only) | — |
| «database→db2» | the VLAN database | item 1 | = |
| «thirty→del2» | delete VLAN 30, bring it back | item 2 | = |
| «management→mg2» | management VLAN and SVI | item 3 | = |
| «trim→tr2» | trim both trunks | item 4 | = |
| «native→nv2» | native VLAN 999 | item 5 | = |
| «desk→dk2» | check a desk port | item 6 | = |

b3 SAY: "Two things to watch. In step three, NewBldg needs its own dot ninety-nine subinterface, or StaffPC's ping to the switch has nowhere to go. And in step five, set the native VLAN on the routers too, so the two ends of each trunk agree: rule one from today."
| cue | said | desktop | phone |
|---|---|---|---|
| «watch→watch3» | two things to watch | the panel glows | = |
| «three→s3» | step 3 | the Lab 29 row pulses; item 3 glows | = |
| «subinterface→sub3» | NewBldg needs .99 | note 1 types "Step 3: NewBldg needs G0/0.99" | = |
| «ping» | the ping has nowhere to go | item 3 pulses | = |
| «five→s5» | step 5 | the row pulses; item 5 glows | = |
| «routers→rt3» | the routers too | note 2 types "Step 5: routers need 999 too" | = |
| «agree» | both ends agree | item 5 pulses | = |

b4 SAY: "Next class picks up the links between switches: two cables, one loop, and what spanning tree does about it. I'll see you there."
| cue | said | desktop | phone |
|---|---|---|---|
| «Next→next» | next class | the "Next class: video part 2" row lights | = |
| «cables→cab4» | two cables | its description "Links and loops" glows | = |
| «loop→loop4» | one loop | "loops" pulses | = |
| «there→there4» | see you there | the row pulses | = |
- Motion: the rows light, the pages description types in four parts, the panel's items type on their words. Longest
  quiet ≤ 11 words.
- Phone: rows from y 118 (the pages row grows to hold its two description lines), the panel from y 398 (no title; 6
  items at a 34 pitch, the 2 notes at 30); the "opens" line inside the Lab 29 row (80 tall).

---
## Class plan rows (Part 1)
Learning path: the 2.2 `PATHS` entry in "Shared sections" (video 1 → pages 1–6 → Lab 29 → video 2 → pages 7–12 → Lab
30 → Lab 31 → quiz). All rows come from `classPlan()`.
- **Intro (plan scene):** all eight rows, each lit on the word that says it, labs described by `LAB_DESC_2_2`: "Class:
  video part 1" (today, highlighted) · "Read pages 1–6" · **Lab 29: VLANs Done Properly** (~50 min · Audit: VLANs, mgmt,
  trunks · opens brightwater-2-1-stick.pkt, which Lab 28 saved: spoken "the router-on-a-stick file you saved at the end
  of Lab twenty-eight") · "Class: video part 2" · "Read pages 7–12" · **Lab 30: Two Switches, One Loop** (~60 min ·
  Spanning tree + LACP; it opens Lab 29's save, spoken "Lab thirty opens Lab twenty-nine's file, so they're a chain") ·
  **Lab 31: A Switch That Routes, and a Phone That Shares a Port** (~60 min · L3 switch + phone + PortFast; a new file,
  spoken) · Chapter quiz. Labs 30 and 31's start files are spoken here and shown in Part 2's intro and homework (where
  they are homework).
- **Homework (homework1):** "Read pages 1–6" (sub "About 1½ hours · 2 evenings"; pagesDesc "Evening 1 · about 45 min ·
  p3 tag fields · p6 SVI rules · p2 VTP: the name") → **Lab 29: VLANs Done Properly** ("~50 min · Evening 2 · the audit,
  fixed", "opens brightwater-2-1-stick.pkt", spoken with Lab 28 as the file's maker, and "its first step saves a copy
  under a new name") → "Next class: video part 2" ("Links and loops"). The labPanel "What you'll do in Lab 29" lists its
  six steps by the lab's own numbers and two notes: "Step 3: NewBldg needs G0/0.99" (the hint a learner misses, so
  StaffPC's ping has a way back) and "Step 5: routers need 999 too" (both ends of each trunk agree). No "no Packet Tracer"
  line is needed: tonight's homework includes a lab.
- **Lab pointers inside class** (short; the lab explains its own output): Lab 29 at map b2 ("→ Lab 29"), plan b0–b1,
  vlan-db b0 / b1 (the audit; "show flash"), trunk-config b3 (LabStrip "Lab 29 · step 4 · trim both trunks") and b7 (the
  last item), hopping b6 (LabStrip "Lab 29 · step 5 · native VLAN 999", sub "routers: G0/0.999 · dot1Q 999 native"),
  svi-mgmt b0–b5 (the audit's management item), homework1. Lab 30 at plan b2, tag b9 (labTag "Lab 30 · imaging room"),
  native b2 and b4 ("You'll trigger that message yourself in Lab thirty, after next class"). Lab 31 at map b2 ("→ Lab
  31"), plan b2, svi-route b0 (file tag "new file · brightwater-2-2-core.pkt · Lab 31"), voice b11 (LabStrip "Lab 31 ·
  step 3 · one jack, a phone and a PC", sub "after next class · new file"). Earlier labs recalled where their work is on
  screen: Lab 28 (BldgSW, NewBldg's subinterfaces: vlans b0, tag b8), chapter 1.7's plan (the /29: svi-mgmt b2). All
  LabStrips sit in the code-default band (desktop y 452, phone y 576).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** tag b4 → b5 (≈ 10 min): "Before I tell you, think about it: how many VLAN numbers can twelve bits count?" →
  "Two to the twelfth is four thousand ninety-six values. Zero and four thousand ninety-five are reserved… If you reached
  straight for powers of two, that's exactly the habit chapter one point seven built." (QUIZ 3's field, the series plan's
  "what's in the tag?" made into a number the learner can work out; the trap option is 1,005, the Packet Tracer list.)
- **G2** native b2 → b3 (≈ 15 min): "Say BldgSW's end uses native VLAN nine ninety-nine, and someone sets BldgSW2's end
  back to VLAN one. Untagged traffic from VLAN one on BldgSW2 crosses the trunk. Where does it land?" → "In VLAN nine
  ninety-nine… If you followed the frame to the far end and asked whose rule applies there, that's exactly how to think
  about trunks." (the series plan's ~10 min predict, QUIZ 5, in Lab 30 step 6's exact direction.)
- **G3** svi-up b2 → b3 (≈ 23 min): "Shut Fast Ethernet zero slash two, ExamPC2's port, the only port in VLAN twenty. What
  happens to the Vlan twenty SVI?" → "It drops to up, down, and its connected route vanishes… If you went straight to the
  third rule, the active port, you're reading SVIs exactly the way the exam wants." (the series plan's ~15 min predict,
  CHECK svi 2, Lab 31 step 2.)
- The three praise lines are worded differently (the powers-of-two habit, thinking from the far end, reading the third
  rule). Each `predict` object is in its beat; with pauses off the next beat answers it aloud and on screen (G1 the chip
  "2¹² = 4,096" and "usable: 1–4,094 ✓"; G2 the frame dropping into the VLAN 999 hull and the join bracket; G3 row 2's "up ·
  down" and the struck route line).
- **Rhetorical questions answered in the same beat** (not guesses): open b2 ("How does one switch port do all that?" →
  answered at the end, voice b7), vlans b6 ("How does the switch decide a device's VLAN? By the port."), vlan-db b0
  ("where do those VLANs actually live?" → b1), vlan-db b7 ("What happens to the ports that were in it? Let's find out"),
  native b1 ("Why have it at all?"), svi-mgmt b3 ("Why a separate VLAN for it?"), svi-mgmt b4 ("Why would a switch that
  doesn't route need a gateway? Because…"), voice b9 ("Why go to this trouble?").
- **Check-ins before big steps:** tag b0 ("This is the slowest part of today's class, so we'll take it one field at a
  time"), svi-mgmt b0 (the spoken half-time point at 61% of the words: "we're past the halfway point of today's class"),
  vlan-db b6 (the normalising line: "If the ranges feel like a lot right now, that's fine").
- **Teacher voice, first person:** tag b4 ("Before I tell you"), tag b6 ("Here's how I keep the four fields straight"),
  svi-up b2 ("So here's my question for you"), switch-job b3 ("Hold on to those last three words"), homework1 b4 ("I'll
  see you there").
- **The mix-up or wrong instinct named first:** vlan-db b9 ("Here's the part people miss. The port keeps its assignment.
  It isn't moved to VLAN one"), vlan-db b10 (deleting hurts, assigning creates), trunk-config b4 (allowed vlan replaces
  the whole list), native b5 (not dropped, not tagged: delivered into the wrong VLAN), svi-mgmt b4 (a switch that doesn't
  route still needs a gateway), svi-mgmt b6 (a layer 2 switch with an SVI still doesn't route between VLANs), svi-up b0 /
  b5 (configured ≠ up; testing with nothing plugged in), voice b8 (a voice VLAN port is NOT a trunk), final b3–b5 (three
  look-alikes, each contrast spoken).
- **What to memorize, said with an aid:** the tag's field sizes ("sixteen, three, one, twelve… thirty-two bits, the four
  bytes", tag b6), the usable VLAN range (tag b5), the three SVI conditions (svi-up b1, then used in b2–b5), the five
  voice steps (voice b2 "watch five steps", numbered on screen), the four narrated exam pins. **What can wait, said
  aloud:** VTP's modes ("Knowing what it is, is enough for now", vlan-db b11; homework1 b0 "the name and its danger are
  enough"), the exact VLAN ranges beyond the handful ("page two's table has every one", vlan-db b6), and the job-only
  allowed-list trap is framed as "a trap from the job", not an exam fact.

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz or the page checks; answers spread B, D, A, C, A)
1. A tagged frame's three-bit priority field reads 5. What is that field, and what usually set it? A) The VLAN ID, set by
   the switch for VLAN 5 · **B) The class of service (PCP), set by an IP phone for its voice frames** · C) The drop
   eligible bit, set by a congested router · D) The TPID, set by the PC's network card → B (rewatch: tag, voice).
2. VLAN 40 is deleted while ports are still assigned to it. Later an admin assigns another port to VLAN 45, which has
   never existed. On a Cisco switch in its default mode, what happens? A) Both sets of ports move into VLAN 1 · B) Both
   stay inactive until someone creates the VLANs by hand · C) The VLAN 45 port becomes a trunk · **D) VLAN 40's ports stay
   inactive, and VLAN 45 is created automatically** → D (rewatch: vlan-db).
3. SwitchX's end of a trunk uses native VLAN 1; SwitchY's end uses native VLAN 999. A device in VLAN 1 on SwitchX sends a
   broadcast across. Where does it end up on SwitchY? **A) In VLAN 999** · B) In VLAN 1 · C) It's dropped at SwitchY · D)
   In every VLAN on SwitchY → A (rewatch: native).
4. A layer 3 switch's interface vlan 30 has an address and no shutdown, and VLAN 30 exists, but show ip interface brief
   reads up/down. What's the most likely cause? A) ip routing is turned off · B) The trunk's native VLAN is 999 · **C) No
   port in VLAN 30 is up and forwarding** · D) The SVI needs ip default-gateway → C (rewatch: svi-up).
5. Port Fa0/7 has switchport access vlan 10 and switchport voice vlan 50, with an IP phone and a PC behind it. Which is
   true? **A) The phone's voice frames are tagged 50; the PC's frames arrive untagged and land in VLAN 10** · B) The port
   is a trunk carrying VLANs 10 and 50 · C) The PC tags its own frames with VLAN 10 · D) Both devices use VLAN 50 and
   share one DHCP scope → A (rewatch: voice).

## Lessons applied (docs/video-review-panel.md and the 1.3–2.1 Review logs, up front)
| Finding | How this plan handles it |
|---|---|
| **2.1 · the picture lagging the narration** (route cards with stale values, a ✓ on the wrong PCs) | Every state change has its own cue and every beat says what resets: the end tags retype on «ninety-nine» / «back» / «fix» (native), «Picture» / «both» (hopping); the IfBriefCard rows retype on «drops» / «back» (svi-up); the Vlan50 box flips on «changed» (voice b6); the "Access Mode VLAN: 30 (Inactive)" line clears on «ping» (vlan-db b9) |
| **2.1 · story clashes with the labs** | The addresses table is copied from the labs (Labs 28–31); Lab 29's audit items in its step order; the native mismatch in Lab 30 step 6's exact direction (alignment 6); "headquarters" named exactly as Lab 31 (after the book fix) names it, with the three-North conflict filed (alignment 1); DHCP leases flagged for a build check (alignment 8); the QoS claim hedged where Lab 31 doesn't configure it (alignment 11) |
| **2.1 · subtitles: labels before their numbers, long spoken numbers** | "VLAN" / "port" / "interface" always share a phrase with their number (Spoken-number conventions); every SAY run through the real phraseChunks at phone 8 / 72 and desktop 9 / 90: 0 chunks over budget, 0 phone blocks too wide (Motion plan check) |
| **2.1 · a fix can move the problem** | Lanes are named per beat (top lane one chip at a time; the band holds one card; the right column and the card zones are given coordinates per scene); round 2 of the panel is planned if round 1 rebuilds scenes |
| 1.8 · order of operations stated loosely | The voice VLAN sequence is in the page's order (power → CDP/LLDP-MED → tag + CoS → DHCP → the PC untagged); the SVI rule is the page's three conditions, "and at least one port"; deletion: "keeps its assignment… doesn't come back on its own… Recreate"; double tagging: outer stripped at the FIRST switch, inner read at the SECOND (hopping b2–b3) |
| 1.8 · phone names for every feature | Every chip and port carries its text on both layouts (port tags "Fa0/3", SVI boxes "Vlan50 · .50.1", hull labels "VLAN 50 · voice", the audit items as top-lane chips on phones); short forms are given wherever the desktop text would run past 40 characters |
| 1.8 · said before shown / shown before said | Every cue sits on the word that names its thing; the AuditCard's rows type only when spoken; the VlanLine's ticks one per spoken range; the tag's segments one per spoken field; the CoS label only on «CoS» |
| 1.8 · text tables where a picture was promised | The tag is drawn as a frame and a 32-bit ruler (not a table); the VLAN database as a flash box with files; the ranges as a number line; double tagging as a frame losing its outer tag; the SVI comparison as two drawn panels (StickVsSvi); the voice steps happen ON the desk (power dots, the CDP chip, the tag, the DHCP chip, the hulls), the step list only labels them |
| 1.7 · stale state between examples | Each scene's Set says what carries over; scene-internal resets named (tag b7 "the FrameBar and its ruler fade to 0", hopping b5 "the whatIf frame… fade", svi-up b3 "the struck route line un-strikes") |
| 1.7 · text typed on a beat's last word | Rows that land on a final word appear whole (map b2 «thirty-one», svi-route b0 «route», trunk-config b7 «Done»); typing cues have ≥ 0.6 s left |
| 1.6 · a count never worked out on screen | 2¹² = 4,096 − 2 reserved = 1–4,094 (tag b5); 16 + 3 + 1 + 12 = 32 bits = 4 bytes (tag b6); 14 + 1,500 + 4 = 1,518, + 4 = 1,522 (tag b10); /29 = .232–.239 (svi-mgmt b2) |
| 1.6 · a fix that stops short of the claim | The native fix needs BOTH parts said (unused native VLAN AND access ports out of VLAN 1, hopping b5); the management fix needs BOTH the SVI address and the default gateway (svi-mgmt b5); the voice priority claim is hedged to QoS being on (alignment 11) |
| 1.5 · red for success; colours meaning two things | No VLAN colours (labels and dashed hulls only); red only for named faults (LabPC's dark port and failed ping, the unreachable switch, the hopped frame); amber for changes, traps, what-ifs; neutral ✕ for by-design blocks |
| 1.4 · a payoff as a typed text card | The payoff happens on the desk (voice b3–b7), the dock chip only ticks; the only text-led beats are the four narrated exam pins and final's board (which is the recap) |
| 1.4 · a story chip that invites the wrong answer | The dock chip "One port, two networks: how?" sits only at the end of the open and in voice b0–b7; audit chips appear only when their item is taught |
| 1.4 · homework not split into evenings; a title that reuses a lab name | "About an hour and a half, so split it over two evenings" (homework1 b0); the title "VLANs, Trunks, and SVIs" is no lab's name |
| 1.3 · facts that disagree between the video, the chapter and the labs | One addresses table from the labs; the page-6 192.168.99.x example vs Lab 29's 172.16.40.234 filed (alignment 3) and the video uses the lab's; page 3's "second switch" filed (alignment 2) |
| 1.3 · lab detail delivered in class | Lab 29's steps are listed only in the homework panel; its Packet Tracer quirks (Fast Forward Time, the "(Inactive)" wording) are the lab's; the two notes in the panel are the hints a learner would otherwise miss |
| 1.3 · terms used before they're taught; a forward reference left hanging | Defined on first use: VLAN (vlans b2), broadcast domain (vlans b2), access port (vlans b6), VLAN database / vlan.dat (vlan-db b1), trunk port (tag b0), 802.1Q / TPID / PCP / DEI / VID (tag b1–b4), allowed list (trunk-config b3), DTP (trunk-config b6), native VLAN (native b0), VLAN hopping (hopping b3), SVI (svi-mgmt b1), management VLAN (svi-mgmt b2–b3), layer 3 switch (svi-route b0), voice VLAN (voice b1), PoE (voice b3), LLDP-MED (voice b4), CoS (voice b5). The open names the four settings only as topics. "Next class" references (map b0, switch-job b4, native b4, voice b11, next1 b1) are all met by Part 2 |
| 1.3 · no praise after a think-moment; no half-time point | G1–G3 each praise the method in a different wording; the half-time point is spoken at svi-mgmt b0 (61% of the words, so "past the halfway point" is honest) |
| 1.1 round 2 · a cue key reused in a scene | Checked by script: 0 duplicate keys, 0 missing cues in 118 beats |

## Motion plan check (counted, not estimated)
Method: scratchpad p22/plancheck.mjs (the 2.1 checker's rules, in node so it can import the app's real `phraseChunks`):
every cue word's position in its SAY (first occurrence, or #n, using `normWord`), whether it is found, duplicate keys
per scene, and the longest run of spoken words with no new event across each scene (beat tails joined to the next beat's
head; pins excluded; a scene's set counts as the first event). Target: **≤ 12 spoken words between new on-screen events**
(≈ 4.7 s at 152 wpm; under the 6 s stillness gate with margin; 2.1 used ≤ 11, and 17 runs here are exactly 12, each listed by the
script: open b3, vlan-db b3 / b8, trunk-config b4, native b0, hopping b3, svi-mgmt b0 ×2, svi-route b1 ×2 / b2, svi-up b3,
voice b0 / b4 / b5, homework1 b2 — the builders may add an event there if the stillness scan complains). **v1 result:
every cue word found in its own beat, 0 duplicate keys, 0 problems; 4,551 words, 118 beats (4 narrated exam pins), 18
scenes; 2,756 words (61%) precede `svi-mgmt`.** The first run found 64 runs of 12–18 words; each got a named event on a
spoken word (scratchpad p22/addrows.py). Subtitles: the real `phraseChunks` (imported from LessonAnims.js) on every SAY at
phone 8 / 72 and desktop 9 / 90, plus static.mjs's "phone block too wide" rule: **0 chunks over budget, 0 blocks too
wide.**

| scene | beats | words | longest run | scene | beats | words | longest run |
|---|---|---|---|---|---|---|---|
| open | 4 | 142 | 12 | trunk-config | 8 | 321 | 12 |
| title | 1 | 16 | 7 | native | 6 | 234 | 12 |
| map | 3 | 135 | 10 | hopping | 8 | 318 | 12 |
| plan | 3 | 101 | 10 | svi-mgmt | 7 | 277 | 12 |
| switch-job | 6 | 207 | 10 | svi-route | 6 | 251 | 12 |
| vlans | 8 | 304 | 11 | svi-up | 7 | 325 | 12 |
| vlan-db | 13 | 480 | 12 | voice | 13 | 481 | 12 |
| tag | 12 | 498 | 11 | final | 6 | 200 | 11 |
| | | | | next1 | 2 | 50 | 7 |
| | | | | homework1 | 5 | 211 | 12 |
| | | | | **total** | **118** | **4,551** | ≈ 30 min at 152 wpm (≈ 28 at 162) |

**Length verdict:** ≈ 30 minutes of narration for six pages (2,805 page words; 2.1 Part 1 spoke 5,669 words for 3,342),
under the 40-minute ceiling. The series plan's 16.5 minutes predates the depth rule; the extra time goes to the slow
parts the brief names (the tag fields: tag b1–b6; the SVI conditions: svi-up b0–b5) and to two Brightwater examples per
idea.

Continuous motion that also covers runs (not counted by the script, so not relied on): frame chips running on links,
the moving class-plan bar, the PoE dots (voice b3). Other motion rules: one main mover per beat; each scene's set drawn
from its first frame; in-scene stage changes fire on the beat's first cue word (vlans b7 «lines», vlan-db b3 «ranges» and
b7 «story», tag b7 «Now» and b9 «switches» and b10 «number», svi-route b4 «Compare», final b3 «look-alikes», voice b9
«trouble» and b10 «scenarios»); every transition dissolves (no match cuts: svi-route ends on its comparison panels); no
camera moves; never a ✕ and a ✓ on one object at once (vlan-db b9 clears the link's ✕ before the ping's ✓; svi-mgmt b5
clears the reply's ✕ before the reply's ✓).

**Number checks (scratchpad p22/checks.py, Python `ipaddress` and arithmetic: 50 PASS, 0 FAIL):** 172.16.40.0/25 holds .1,
.2, .125, .126; .128/26 holds .129, .130; .192/27 holds .193, .194, .195 · 172.16.40.232/29 = .232–.239 with .233 and .234
inside, mask 255.255.255.248, overlapping none of the /25, /26, /27 or the imaging .240/28; StaffPC .2 is outside it (so
the switch needs a gateway to reply) · 10.61.10.0/24 holds .1, .10, .21; 10.61.20.0/24 holds .1, .10; 10.61.50.0/24 holds
.1, .21; .21 is the first address after the .1–.20 exclusion · 2¹² = 4,096; 1–4,094 = 4,094 values · 6 + 6 + 2 = 14; 14
+ 1,500 + 4 = 1,518; + 4 = 1,522 · 16 + 3 + 1 + 12 = 32 bits = 4 bytes · pages 1–6 = 2,805 / 6,110 × 95 ≈ 44 min; + Lab
29's 50 ≈ 95 min · pages 7–12 ≈ 51 min · labDesc lines ≤ 30 characters (26, 20, 28, 28) · labPanel items and notes ≤ 31 ·
map items ≤ 28 (the longest 27) · the chapter label 23 · phone CLI / chip lines ≤ 40 (the longest phone form 37) · the
homework pages description 74 characters (≤ 86, one desktop line).

## Pronunciation watch-list (Part 1, in context; the chapter list is in "Shared sections")
Phonemize every entry IN ITS WHOLE SENTENCE before recording; add SPOKEN fixes only where the reading is wrong.
- **Acronyms in this part's sentences:** "an IP phone" (open b0, voice b0: "I P"); "from DHCP" (open b1); "eight oh two dot
  one Q tags" (open b3, tag b1, pin); "SVIs" (map b1, title, next1: "S V I's"); "called the TPID" (tag b2), "the PCP" (tag
  b3), "the DEI" (tag b3: must not read "day"), "the VLAN identifier, or VID" (tag b4: must not read "vid"); "that QoS
  uses" (tag b3: existing fix); "a protocol called DTP" (trunk-config b6); "like CDP and DTP" (native b1); "over SSH or
  SNMP" (svi-mgmt b0); "only IT devices" (svi-mgmt b3: "I T", must not read "it"); "called PoE" (voice b3); "with CDP,
  Cisco's discovery protocol, or with LLDP-MED" (voice b4); "called CoS, class of service" (voice b5: "C O S"); "belongs to
  VTP" (vlan-db b11); "a voice VLAN with QoS" (voice b10, final b2).
- **Names:** "BldgSW" (vlans b0 and on: "building switch"; possessive "BldgSW's" in vlan-db, native, svi-up: "building
  switch's"); "BldgSW2" (native b2, hopping: "building switch two"; check it isn't caught by the BldgSW rule first);
  "NewBldg" (2.1's fix: "new building"); "BldgR2" (2.1's fix); "CoreSW" ("core switch"); "StaffPC2", "ExamPC2", "LobbyPC",
  "ImagingPC", "StaffPC", "ExamPC", "LabPC" ("staff P C two" etc.); "PC A" / "PC C" (switch-job b1: the existing "P C eh"
  fix; check "PC C" reads "P C see"); "Dana".
- **Words and commands:** "vlan dot dat" (vlan-db b1, b4, pin: "vee-lan dot dat"); "VLAN zero zero four zero" (vlan-db
  b10); "switchport mode access", "switchport access vlan twenty" (vlans b7: "switch port"); "show vlan brief" (vlans b7,
  vlan-db b8); "switchport mode trunk", "show interfaces trunk" (trunk-config b0–b1); "allowed vlan seventy" (trunk-config
  b4); "negotiation of trunking, off" (trunk-config b7); "interface vlan" (svi-mgmt b1, svi-route b1, svi-up b4); "ip
  default-gateway" (svi-mgmt b4: "I P default gateway"); "ip routing" (svi-route b1, b5: "I P routing"); "Show ip interface
  brief" (svi-up b0); "Vlan fifty" (svi-up, voice: the SVI's name, "vee-lan fifty"); "no shutdown" (svi-up b4);
  "router-on-a-stick" (plan b1, homework1 b1: one hyphenated word, check it reads "router on a stick"); "the hex value eight
  one zero zero" (tag b2); "Two to the twelfth" (tag b5); "Fast Ethernet zero slash two / three" (vlans b7, tag b7,
  vlan-db b8, svi-up b2, voice b2); "G zero slash one / two" (trunk-config, svi-up b4).
- **Numbers:** "VLAN nine ninety-nine" (vlan-db b5, native, hopping, homework1); "one thousand two to one thousand five"
  (vlan-db b4); "one thousand six to four thousand ninety-four" (vlan-db b4); "four thousand ninety-six" / "four thousand
  ninety-five" (tag b5); "one thousand five hundred eighteen" / "one thousand five hundred twenty-two" (tag b10); "one
  seventy-two dot sixteen dot forty dot two thirty-two, slash twenty-nine" (svi-mgmt b2); "ten dot sixty-one dot fifty dot
  twenty-one" (open b1, voice b6); "an hour and a half" (homework1 b0).

## Component changes (shared code; every chapter's frames that use them must be re-checked)
- **C1 · np-2-1d.js: export `TagFrame`** (today a plain `function`), and `Tag` is already exported. No behaviour change;
  2.1 Part 2's frames are unaffected (an export only).
- **C2 · LessonAnims.js: add `starLayout` to KIT** (today a plain `function` at line 1635) so np-2-2a.js can draw chapter
  1.1's four-PC switch without copying it. Export only; no frame changes.
- **C3 · lessons.js:** `LESSONS['network-plus']['2.2']` becomes `[{ ...LESSON_NP_2_2, audio }, { ...LESSON_NP_2_2B, audio
  }]` from the new ch-2-2-lesson.js / ch-2-2b-lesson.js (the legacy v1 ch-2-2-lesson.js and ch-2-2-audio.js are REPLACED:
  the same file names are reused for Part 1, so the legacy content is overwritten in the build commit; the old mp3s in the
  `lessons` bucket at network-plus/2-2 are left, unreferenced); `PATHS['network-plus']['2.2']` as in Shared sections.
  CLAUDE.md's description of ch-2-2-lesson.js / ch-2-2-audio.js (the 2.2 pilot, Phases 183–185) is rewritten in the same
  commit.
- **No teach.js change** (no chain arrow, no new class-plan option: plan b2 uses rowPulse; the Lab 31 phone row uses the
  existing `rowDesc`).
- **BldgMap** (np-2-1d.js) is used as built (`stick`, `stick-top`, `mini`); port tags are scene-level Tags at points the
  scene computes from `bldgGeo(...).links` (no BldgMap change).

## New components (build risk and what each reuses)
- **CoreMap** (np-2-2.js, both parts) — Dev / Link / Hull (np-1-6), Glyph `deskphone` (np-1-2) at s 2.2 for the phone,
  L3Badge (np-1-6); NEW drawing work: the phone cutaway (`phoneCut`: a 3-port mini switch inside the deskphone body; risk:
  legibility at phone scale, so its three labels sit OUTSIDE the phone body, 19 units) and the SVI row. Medium risk.
- **FrameBar** (np-2-2.js, both parts) — row of cells (np-1-4 PacketBar is the closest; build fresh for the tag slide and
  the 16 | 3 | 1 | 12 ruler). Medium risk: the zoom ruler's segment widths are NOT to scale (12 bits drawn widest is fine;
  1 bit gets a minimum width of 60 desktop / 44 phone so "DEI" fits).
- **SwitchPair** (np-2-2.js, both parts) — Dev, Link, Hull, TagFrame (C1); Part 2 adds the most props (R4). Low risk for
  Part 1's single link.
- **LearnCard**, **AuditCard**, **VlanLine** (np-2-2a.js) — card shells on np-2-1d `Card` / `Mono` (copied: they're not
  exported) or np-1-4 LogLines; VlanLine is a line with ticks and brackets (low risk; NOT to scale, tagged so).
- **IfBriefCard**, **StickVsSvi**, **PhoneSteps** (np-2-2b.js) — IfBriefCard on CmdCard (np-2-1a) with per-row retype;
  StickVsSvi uses BldgMap `mini`-like mini drawings at a fresh full-text-size scale (never a scaled-down BldgMap group);
  PhoneSteps is np-1-7 StepList with five slots.
- **Final board:** np-1-5 RowTable + np-1-7 LookAlikes (reused as is).

## For the build (checks the plan can't settle)
1. **Replace the legacy lesson in one commit:** ch-2-2-lesson.js (v1 pilot, 288 lines) and ch-2-2-audio.js are
   overwritten by Part 1; Part 2 is ch-2-2b-lesson.js; lessons.js and CLAUDE.md change with them (C3). Check that nothing
   else imports the legacy lesson's `version`-1 visuals (`kind: 'stage'` scenes): LessonPlayer keeps the v1 path for other
   legacy lessons only.
2. **phraseChunks** was run on every SAY of this plan (0 problems); re-run after any narration change, and run
   static.mjs's phone-block rule.
3. **Phonemize** the watch-list in context (Shared sections + Part 1 list) and add SPOKEN fixes before recording;
   especially BldgSW / BldgSW2 order, DEI, VID, CoS, IT, LLDP-MED, vlan.dat.
4. **Packet Tracer check for alignment item 8:** confirm the phone's and LobbyPC's first DHCP leases on CoreSW are
   10.61.50.21 / 10.61.10.21; if not, switch the open b1 and voice b6–b7 addresses to "10.61.50.x" / "10.61.10.x" (the
   narration then says "an address in the fifty network" / "the ten network").
5. **Lint np-2-2.js alone first** (CoreMap `desk` and `core`, FrameBar with and without the tag, the ruler, the sizes
   line, SwitchPair single link; desktop + phone; every label on; the longest texts either part gives them), then freeze
   its props; Part 2's [P2] extensions are linted in the same pass.
6. **The phone layouts with the most in them** (check their frames first): vlan-db b7–b10 (LabPC + CmdCard in y 330–520),
   tag b2–b6 (the ruler's four segment names and values at 19 units in 492 width: TPID / PCP / DEI / VID with values
   "0x8100", "0–7", "drop 1st", "VLAN number"), voice b2–b7 (CmdCard + the one-step line under the desk), svi-up b1 (the
   folded IfBriefCard + the checklist).
7. **Stillness:** the 17 runs of exactly 12 words (Motion plan check) are the first places to look if stillscan reports a
   gap; add an event on a spoken word there, never a placeholder before its word.
8. **The dock chip** must leave with the title's dissolve (title-icons doesn't draw it) and return only in voice b0.

## Notes for Part 2 (decisions settled by this file; Part 2's R1–R9 answered in v1.1)
- R1 (map item order) **adopted**; R2 (Part 2's intro heights) **adopted**; R3 ("port twenty-three" after the full name)
  **adopted for both parts**; R4–R6 (SwitchPair / CoreMap / FrameBar [P2] props) **adopted** as written in Part 2's file;
  R7 (np-2-2c/d/e.js) **adopted**; R8 (Part 2's alignment items) **adopted** as items 13+ in the one list; R9 (shared
  acronyms) **added** to the chapter pronunciation list.
- Part 1 defines (and Part 2 may use without re-teaching): the 802.1Q tag and the 12-bit VID (Part 2's bridge-id recalls
  "the same 12 bits"), the 1,518 / 1,522 sums on FrameBar (Part 2's mtu recalls them), the native VLAN and the CDP mismatch
  log (Part 2's lacp b6 / symptoms), the SVI up rule (Lab 31 step 2), the voice VLAN and the desk (Lab 31 step 3, Part 2's
  homework b2), BldgSW2 and ImagingPC as "the imaging room's switch" (introduced in tag b9 and native b2).
- Part 1 never mentions PortFast, BPDU guard, speed, duplex, link aggregation's mechanics, STP roles or MTU beyond the
  frame sums; switch-job b4–b5 and map b0 name them only as next class's topics, in Part 2's item order.
- **One naming note:** Part 1's switch-job card is `LearnCard` (np-2-2a.js), so Part 2's `MacCard` (np-2-2c.js) keeps its
  name without a clash.

## Self-check against the build rules (docs/video-build-standard.md; DRAFT v1)
- **Teaching:** every major idea has what → how → a Brightwater example → a second angle → why (VLANs: BldgSW's three
  VLANs → the contained broadcast → three reasons; database: vlan.dat → delete VLAN 30 → assigning creates VLAN 40; tag:
  the fields → ExamPC's frame to NewBldg → LabPC's frame to ImagingPC (Lab 30) → sizes; trunks: allowed lists → the
  replace trap → DTP; native: match (Lab 30's mismatch) → not VLAN 1 (double tagging) → the fix; SVIs: BldgSW's management
  → CoreSW's routing → the up rule (Vlan50, Fa0/2) → BldgSW's Vlan99; voice: the desk's five steps → the two scenarios).
  Teacher voice: first person, check-ins (tag b0, svi-mgmt b0, vlan-db b6), three spoken guesses answered in the next beat
  with praise, what to memorize (tag b6) and what can wait (VTP). ✓
- **Class framing:** title → map → plan (intro, all 8 rows) … next1 (map closing) → homework1 (rows + Lab 29 panel with
  its step numbers, start file, time, evenings). ✓
- **Facts match the chapter and the labs:** the addresses table is the labs'; 12 alignment items filed with the video's
  choice for each. ✓
- **Said → shown:** every beat has a table, every row a cue word spoken in that beat (checked by script), a desktop
  element and a phone note. ✓
- **Motion:** one main mover per beat; sets drawn from frame 1; longest quiet ≤ 12 words; red for faults only; dissolves
  only. ✓
- **Phone:** layouts per scene with coordinates; labels ≥ 19; phone short forms for every line over 40 characters; no
  empty half-screens (the lower band always holds the scene's card or slots). ✓
- **Marks:** none planned. ✓ **Cues:** keys scene-scoped, unique (script). ✓ **Predicts:** three, each answered aloud. ✓
- **Homework hand-off:** Lab 29's row says its time and start file; the labPanel lists its steps; LabStrips name the step
  where an idea is taught; Labs 30–31 pointed to with "after next class". ✓

## Review log
- **v1 (2026-12-21), DRAFT:** written in parallel with Part 2 (docs/video-plans/network-plus-2-2b.md). Shared sections
  written first; Part 2's file appeared during the work and its requests R1–R9 were read and adopted (map item order,
  intro heights, port wording, [P2] props, three Part 2 scene files, its alignment items as 13+, shared acronyms), and the
  Lab 31 title finding (alignment 12) is from Part 2's plan b2. Checked by script: cue words, keys, quiet runs,
  phraseChunks (p22/plancheck.mjs) and numbers (p22/checks.py, 50 PASS). **Next:** the five-reviewer plan review
  (scripts/lesson-review/plan_briefs.py), both parts together, then v2 with every MUST-FIX resolved and APPROVED.
