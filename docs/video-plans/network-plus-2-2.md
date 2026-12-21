# Network+ 2.2 Switching Technologies and Features — Part 1 "VLANs, trunks, and SVIs" — video plan

Status: APPROVED 2026-12-21 (v2.2) — plan review panel, two rounds

Standard: docs/video-build-standard.md · Models: docs/video-plans/network-plus-2-1.md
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
"A Switch That Routes, and a Phone That Shares a Port"): both intros pass `labLabel { 'ch2-2-switch-that-routes': 'Lab 31: A
Switch That Routes' }` (v2.1: Part 2's new default-off teach.js option, its alignment item 20, because teach.js ignores
`rowDesc` on lab rows on phones; the same text in both parts; alignment item 12).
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
  and a half". labPanel "What you'll do in Lab 29" with Lab 29's own six step numbers and two notes, and (v2) a footNote
  naming the file the lab saves, "Keep brightwater-2-2-vlans.pkt: Lab 30 opens it" (homework1 below).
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
  normalized word + the beat number** (+ `k<n>` for «word#n») unless written «word→key»; keys are scene-scoped, a new
  key per beat. Checked by script (scratchpad p22/plancheck.py, adapted from 2.1's): every cue word found in its own
  beat, 0 duplicate keys ("Motion plan check").
- **Each beat's table is its said → shown table**: one row per spoken claim, number or term: the cue, what is said,
  what appears on desktop, and what differs on the phone ("=" = the same, scaled to the phone geometry the scene's
  Phone line gives).
- **Numbers on screen are digits; numbers in SAY are words** (Spoken-number conventions below). Commands and IOS output
  are on screen; the narration names what they do and reads only the part it teaches.
- **Color rule (both parts, 2.1's):** red ONLY for a fault the narration names (LabPC's port dark after VLAN 30 is
  deleted, its failed ping, the switch unreachable without its default gateway, the double-tagged frame delivered into
  VLAN 30 "where the attacker had no right to be"). **Amber** = "this changes / a trap / a look-alike / a what-if" (the
  allowed list being replaced, a native VLAN mismatch joining two VLANs, an SVI dropping to up/down in a deliberate
  test, the VLAN 70 what-if, the attacker laptop as a dashed what-if). **Neutral ✕** (XBadge `tone: 'neutral'`) =
  blocked or excluded BY DESIGN (a broadcast that never reaches another VLAN, reserved VLAN numbers, a reply that can't
  come back to the attacker). ✓ = `--success`. **VLANs are told apart by their labels and dashed hull outlines, never by
  hue** (no VLAN colors: 2.1 used none, and colors never mean two things, the 1.5 lesson).
- **Never scale text.** Labels ≥ 20 desktop / ≥ 19 phone units, full text color for anything to be read; only things
  the narration sets aside are dimmed (30–40%), and nothing dimmed carries a mark. A "smaller" version of a card is a
  fresh drawing at full text size.
- **A new FULL-FRAME drawing takes the stage only after the old picture has gone to 0** (2.1 v2 rule); text that lands
  on a set-aside drawing sits on an opaque `--surface` card.
- **What "glows" / "pulses" means (2.1, motion S3):** a ≥ 0.4 s soft fill behind the object plus a 2–4% scale pop of
  its halo (never of its text), or a ring; never a color change alone.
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
  default-gateway`, layer 3 switch, `ip routing`, status vs LINE PROTOCOL in `show ip interface brief` and the SVI line
  protocol rule, administratively down vs up/down, voice VLAN, PoE (Power over Ethernet, recalled from 1.2), CDP (Cisco's
  discovery protocol, recalled from 1.6), LLDP-MED, and **one name per thing: the PCP is the FIELD, CoS is the VALUE in it**
  (voice uses CoS 5), switch spoofing (named), `switchport nonegotiate`. **Part 1 names but does not teach** (Part 2 teaches): link aggregation, speed and duplex,
  spanning tree, loops, MTU and jumbo frames (map and switch-job b4 only, as topic names); PortFast and BPDU guard are not
  mentioned in Part 1 (Lab 31 step 4 is Part 2's homework).
- No red in either part except a real fault the narration names (color rule above).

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
- **(v2) Part 1's new spoken words:** "Power over Ethernet" (voice b3), "tag protocol identifier" / "priority code point" /
  "drop eligible indicator" (tag b2–b3), "line protocol" and "administratively down" (svi-up b1, b4), "switch spoofing"
  (trunk-config b6), "switchport nonegotiate" (trunk-config b6: SAY keeps the IOS word; SPOKEN fix "non-negotiate", check it
  isn't "no negotiate"), "brightwater two dash two dash vlans" (homework1 b1: the save file, check "dash" reads plainly),
  "the command no shutdown" (svi-up b5: "no shutdown" as two words, the stress on "no").
- **(v1.1, Part 2's R9) acronyms both parts say:** STP → "S T P"; RSTP → "R S T P"; PVST+ → "P V S T plus"; PAgP →
  "pag P" (check; Cisco's own reading) or "P A G P"; MTU → "M T U"; LACP (existing); EtherChannel (one word).
- **Run every SAY through the real phraseChunks** (desktop 9 words / 90 characters, phone 8 / 72) before recording.

### Shared drawings — np-2-2.js (both parts; one spec each, Part 2's extension points marked [P2])
`src/components/guide/lessonAnims/np-2-2.js` holds the drawings BOTH parts use. Each is linted ALONE (desktop + phone,
every state, the longest text either part gives it) and its props frozen before any scene file is built. Coordinates are
defaults; a scene passes its own. Reused from earlier chapters AS THEY ARE (not re-specified, no option added): **BldgMap**
+ `bldgGeo` (np-2-1d.js, exported; modes `stick`, `stick-top`, `mini`), **CmdCard** (np-2-1a.js, exported), **LabStrip**
(np-1-4), **StepList** and **BitCells** (np-1-7; BitCells is the tag scene's 32-cell ruler, v2 motion M1), **Dev**,
**Link**, **Hull**, **L3Badge**, **Lt**, **StoryGlyph** (np-1-6), **Glyph** (np-1-2: `deskphone`, `printer`, `queue`,
`router`), KIT (Txt, Pill, Check, XBadge, Arrow, Burst, Chip). **TagFrame** (np-2-1d.js) is used too and must be EXPORTED
(it's a plain `function` today: component change C1, an export only). **v2 (lead decision 6): every layout the reviews
found missing is built LOCALLY in the 2.2 files**, never by changing a component that shipped videos use: the switch-job
star (not KIT's `starLayout`), the final board (StackBoard, not np-1-5 RowTable), the look-alike cards (PairCard, not np-1-7
LookAlikes), the double-tagged frame (DoubleTagFrame, a copy of TagFrame's drawing code). If a shared component ever needs
an option, it is added default-off and listed in "Component changes"; v2 needs none.

**1 · CoreMap** (NEW; Part 1 open, svi-route, svi-up, voice; [P2] Part 2's Lab 31 scenes: PortFast / BPDU guard with
RogueSW, speed / duplex on Fa0/2). The Lab 31 world: CoreSW (3560-24PS, layer 3) with StaffPC2 on Fa0/1 (VLAN 10,
10.61.10.10), ExamPC2 on Fa0/2 (VLAN 20, 10.61.20.10), the IP Phone 7960 on Fa0/3 (PoE; voice VLAN 50) and LobbyPC
plugged into the phone's PC port (VLAN 10, DHCP), [P2] RogueSW on Fa0/4. Props: `layout` ('desk' | 'core'); `nodes { id:
{ o, hi, name, nameO, addr, addrP, addrO, dark, ghost } }` for CoreSW, StaffPC2, ExamPC2, Phone, LobbyPC, [P2] RogueSW;
`links { id: { o, p, hi, cut, dashed, flow } }` for fa1, fa2, fa3 (CoreSW–Phone), pcport (Phone–LobbyPC), [P2] fa4;
`portTags { fa1 | fa2 | fa3 | fa4: { text, o, hi } }` (at 30% of the link from CoreSW, 19 / 700, own lane right of the
link); `svis { v10 | v20 | v50: { o, p (typing), text, hi, state: 'up/up' | 'up/down' } }` (a row of small dashed boxes
ABOVE CoreSW; text e.g. "Vlan10 · 10.61.10.1"); `hulls { d10 | d50: { o, p, glow, label } }` (dashed outlines: d10 around
LobbyPC (and StaffPC2 in `core`), d50 around the phone; labels "VLAN 10 · data" / "VLAN 50 · voice"); `zoom` (0..1, v2
motion S22: the phone's cutaway as a ZOOM BUBBLE beside the phone, not inside the 80-unit glyph: a circle with a leader to
the phone body and a 3-port mini switch whose ports read "to switch" / "PC port" / "phone"; desktop r 70 at (130, 330),
phone r 60 at (150, 520)); `jack { o, hi }` (the **WallJack** glyph, NEW in np-2-2.js: 28 × 22, no text, on fa3);
`unplugged` (0..1: fa3 dashed at 35%, v2 motion M7); `vlan50Box { o, text, state, hi }` (`desk` only: the Vlan50 SVI box,
desktop x 360–580, y 100–156, two lines; phone start-anchored (206, 112) / (206, 138)); `l3` (0..1, the np-1-6 L3Badge on
CoreSW); `fileTag { text, text2, o }` (start-anchored right of CoreSW in `core`, two lines). **`coreGeo(P, layout,
overrides)`** returns the geometry; a scene may pass `overrides` (v2, motion M5 / M17: svi-route and svi-up use a
left-shifted `core`), so Part 2's default `core` frames are untouched.
Geometry:
- `desk`, desktop: CoreSW (300, 130) s 1, name "CoreSW" (300, 172); the Phone as Glyph `deskphone` s 2.2 at (300, 330),
  name "IP phone" under it (300, 378); LobbyPC (480, 330) Dev `pc`, name "LobbyPC" (480, 372); link fa3 CoreSW → Phone
  (vertical, x 300, y 152–306), its port tag "Fa0/3" start-anchored at (312, 196); pcport Phone → LobbyPC (horizontal,
  y 330, x 336–446). Addresses under the names (y 402, mono 19). The desk outline x 200–600, y 250–440 (v2, motion S1);
  pool-tag slot (460, 196) / (460, 222); the right column x 600–920 is free for cards (pools, the steps). Phone: CoreSW (150, 120), Phone (150, 300), LobbyPC (380, 300); names y 344; addresses y 368
  (mono 19, "10.61.50.21" ≈ 125 units); the lower band y 420–640 free.
- `core` (default, Part 2's): desktop CoreSW (480, 150); StaffPC2 (200, 360), ExamPC2 (400, 360), Phone (600, 360) with
  LobbyPC (600, 470) under it, [P2] RogueSW (800, 360); names y 402, addresses y 426. **Part 1's override (svi-route,
  svi-up):** CoreSW (340, 150); SVI boxes 170 wide at x 150 / 340 / 530, y 70–122, two lines (name 19 / 800, address mono
  19); StaffPC2 (140, 360), ExamPC2 (320, 360), the phone slot (500, 360); the right column x 620–920 free for cards.
  Phone (both): CoreSW (270, 170); SVI boxes 100 wide at x 100 / 270 / 440, y 70–98, the NAME only ("Vlan10"), the address
  on a line under each box at y 120 (".10.1"; v2 phone M13), StaffPC2 (80, 330), ExamPC2 (220, 330), Phone (360, 330),
  LobbyPC (360, 430), [P2] RogueSW (480, 330) (names y 368; addresses y 390, short forms "….10.10" when two are side by
  side); phone cards start at y ≥ 432 (phone S12: clear of the gw tags at ≈ 412).

**2 · FrameBar** (NEW; Part 1 tag b1–b6 and b10; [P2] Part 2's MTU scene: 1,500 / 1,518 / 1,522 / 9,000). An Ethernet
frame as a row of labeled cells, NOT to scale (a small "not to scale" tag at its right end): Dst MAC (6) · Src MAC (6) ·
[802.1Q tag (4)] · Type (2) · Data (≤ 1,500) · FCS (4). Props: `o`; `cells { dst | src | tag | type | data | fcs: { o,
hi, label, bytes, bytesO } }`; `tagSlide` (0..1: the bar splits after Src MAC and the tag cell slides in from above);
`typeGhost` (0..1: a dashed outline where Type used to start, the TPID's position); `zoomLines` (0..1: two lines from the
tag cell's corners down to the ruler's ends; v2, motion M1: the ruler itself is np-1-7 `BitCells` drawn by the scene, 32
real cells with brackets TPID 16 / PCP 3 / DEI 1 / VID 12, so FrameBar no longer draws a not-to-scale ruler); `sizes { o, h14, d1500, f4, total, tag4 }` (a
size line under the bar: "14 + 1,500 + 4 = 1,518", "+ 4 tag = 1,522", each part on its own cue); [P2] `dataText`
(retype the data cell, e.g. "≤ 9,000", for jumbo frames). Geometry: desktop bar x 60–900, y 330–378 (cells 140 / 140 /
110 / 100 / 250 / 100 wide with the tag in; 160 / 160 / – / 110 / 270 / 100 without), labels 20 / 800 inside, byte
counts 19 under (+22). The bar is placed per beat by the scene (tag b1 under the map at y 360–408; tag b2–b6 at the top,
y 130–178, with the BitCells ruler under it; tag b10 centered, y 200–248, sizes y 300 / 330); the "not to scale" tag sits
ABOVE the bar, end-anchored at its right end (motion S8). Phone: bar x 24–516, 44 tall, short labels "Dst" / "Src" / "Tag" /
"Type" / "Data" / "FCS" (19 / 800), bytes under (+22); tag b2–b6 bar y 100–144 with the ruler as two rows of 16; sizes on
two lines.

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
(410, 180), trunk y 180 (x 186–354), switch names at y 222 (under the icons, above any hull); **end tags show the NUMBER
only on phones** ("1" / "999", ≈ 60 wide, centered (216, 158) / (324, 158); v2, phone M1: two "native 999" tags overlapped
on the 168-unit trunk); a trunk label ("native VLAN") goes UNDER the trunk, centered (270, 206); hulls y 240–296; the labTag
end-anchored (516, 120); LabPC (80, 330), Attacker (220, 330), ImagingPC (410, 330), names y 370; the lower band y 432–640
free. Desktop label lanes (motion M13): end tags above the trunk (y 180), trunk labels below it (480, 236), hulls y
248–312 kept clear of the PCs' vertical cables.

**4 · DoubleTagFrame** (NEW, v2, motion M18; Part 1 hopping). TagFrame's drawing code COPIED (not edited, so 2.1's frames
are untouched) with two tag cells. Props: `outer { text, o, drop, glow }`, `inner { text, o, glow, warn }`, body `label`
("frame"), `check`, `badge` (the red ✕). Desktop ≈ 48 + 48 + 80 = 176 wide; phone cells 40 + 40 + body 72 = 152.

**5 · WallJack** (NEW, v2): a 28 × 22 glyph (rounded box with an RJ45 slot), no text; used by CoreMap's `jack`.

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
| np-2-2.js | both | — | CoreMap (+ `coreGeo`), FrameBar, SwitchPair, DoubleTagFrame, WallJack |
| np-2-2a.js | 1 | open, switch-job, vlans, vlan-db, tag, trunk-config (6) | the local four-PC star, LearnCard, AuditCard, VlanLine (AuditCard exported to np-2-2b.js) |
| np-2-2b.js | 1 | native, hopping, svi-mgmt, svi-route, svi-up, voice, final (7) | IfBriefCard, StickVsSvi, PhoneSteps, StackBoard, PairCard |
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
    on to those last three words", switch-job b3), then pays it off in vlans b3.

11. **Voice priority needs QoS turned on; Lab 31 doesn't turn it on.** Page 5 (line 137) says the phone sets CoS 5 and
    "The switch queues those frames ahead of data"; on a real Catalyst switch that needs QoS enabled and the phone port
    trusted (`mls qos`, `mls qos trust cos`), which Lab 31 never configures (its tip, line 5120, says so) and chapter 5.4's
    Lab 73 adds later. The video hedges every priority claim ("calls can get priority", open b2; "Calls can get priority,
    once QoS is turned on", voice b9; "a switch with QoS turned on queues those frames ahead", voice b5, drawn inside an
    amber dashed "with QoS on" what-if frame, v2 teacher M4) and the exam scenario says "a voice VLAN with QoS". Optional
    page-5 edit: `The switch queues those frames ahead of data.` → `A switch with QoS enabled (and set to trust the phone's marking) queues those frames ahead of data.`

12. **Lab 31's title has no colon** (network-plus-guide.js line 4946: "A Switch That Routes, and a Phone That Shares a
    Port"), so teach.js's short lab name (the title before its first colon) is all 52 characters and runs off a phone
    class-plan row (found by Part 2's plan b2). Both intros pass `labLabel { 'ch2-2-switch-that-routes': 'Lab 31: A Switch
    That Routes' }` (v2.1: Part 2's default-off teach.js option, its alignment item 20; `rowDesc` is ignored on phone lab
    rows). Optional
    lab edit, the smallest that gives a short name: `title: 'A Switch That Routes, and a Phone That Shares a Port',` →
    `title: 'A Switch That Routes: SVIs, a Voice VLAN, and Edge Ports',` (Labs 29 and 30 already use "Name: subtitle").
13. **Page 2's "A port in a missing VLAN goes dark"** (ch-2-2.js line 66) vs Lab 29 step 2's verify, which says only that
    Fa0/3 "isn't listed anywhere" and the ping fails. On a real Catalyst switch the link light stays on and the port stops
    forwarding (SME S12, CHECK). The video says "The port stops forwarding" and draws the ✕ at the port, not a dark cable
    (vlan-db b8). For the build 9: look at Fa0/3's link light in Packet Tracer during Lab 29 step 2; no chapter edit
    needed (page 2 uses "goes dark" as a figure of speech, and its next sentence says "become inactive").
14+. **Part 2's own findings** (its R8: items about pages 7–12 and Labs 30–31) are appended here in v1.1 from its section
    "Chapter and lab alignment (Part 2's items)", renumbered from 14, so the chapter keeps ONE list.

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
    is where rules go; three reasons (smaller broadcast domains, security rules, no recabling); access port = one DATA VLAN,
    untagged, the device never knows, with the voice VLAN named as the one exception (lead decision 1); BldgSW's three VLANs (Lab 28's build) and ExamPC's broadcast staying in VLAN 20
    (up the trunk to its gateway); `switchport mode access` / `switchport access vlan 20`; `show vlan brief` (trunk ports
    not listed under any VLAN, Lab 29 step 1);
  - the VLAN database: vlan.dat in flash, separate from the running config, survives a reload; the ranges (1 default,
    can't delete; 2–1001 normal; 1002–1005 reserved; 1006–4094 extended, in the running config; 0 and 4095 never); a
    deleted VLAN's ports stay assigned and go inactive until it's recreated (Lab 29 step 2: Fa0/3, "(Inactive)", LabPC's
    ping to 172.16.40.193 fails); the reload misreading named (the list survives, the port assignments don't); three ranges
    to memorize; assigning a port to a missing VLAN creates it (VLAN0040); VTP named as "can wait", and without it each
    switch needs the VLAN itself (so final b1's "never created" was taught);
  - 802.1Q: why trunks need tags; the 4-byte tag after the source MAC; TPID (tag protocol identifier) 16 bits 0x8100
    where the type field was; PCP (priority code point) 3 bits holding the CoS value 0–7 (voice 5); DEI (drop eligible
    indicator) 1 bit; VID 12 bits → 4,096 values, 0 and 4095 reserved → 1–4,094 (predict G1); ExamPC's
    frame tagged VID 20 up Gi0/1 to NewBldg's G0/0.20 (Lab 28); the two-switch angle (Lab 30's BldgSW → BldgSW2, VID 30,
    ImagingPC); end devices never see tags; 1,518 → 1,522 bytes;
  - trunk configuration: `switchport mode trunk`; carries every VLAN by default (1-1005 in Packet Tracer, 1-4094 on a
    real switch); the allowed list and why (Lab 29 step 4: Gi0/1 10,20,30,99; Gi0/2 10 only, BldgR2 being VLAN 10's HSRP
    standby); the "allowed vlan replaces the list" job trap and `add` (V4); tagged / untagged member wording; DTP, the
    risk (switch spoofing), mode access + negotiation off, `switchport nonegotiate` on trunks (Lab 29 step 6's "Negotiation of
    Trunking: Off"); on a 3560 like CoreSW, `switchport trunk encapsulation dot1q` first (on screen);
  - native VLAN: untagged on a trunk, VLAN 1 by default, untagged arrivals belong to it, why it exists (tag-unaware
    devices, CDP/DTP); rule one, match (predict G2, Lab 30 step 6's exact direction, the CDP log); rule two, not VLAN 1
    (double-tagging VLAN hopping step by step, one-way); the fix (an unused native VLAN on both ends, access ports out of
    VLAN 1; Lab 29 step 5's VLAN 999 + the routers' `dot1Q 999 native`; tagging the native VLAN as an option);
  - SVI: a virtual layer 3 interface for a VLAN (`interface vlan N` + an address), pictured as the switch plugging itself
    into one VLAN, reachable through any port that carries it (lead decision 2); use 1, managing a layer 2 switch
    (BldgSW's VLAN 99, 172.16.40.232/29, .233 NewBldg, .234 the SVI; `ip default-gateway` and WHY; CHECK svi 1's
    scenario); use 2, routing on a layer 3 switch (CoreSW, one SVI per VLAN + `ip routing`, two C routes; router on a
    stick vs SVIs); `show ip interface brief`'s two words decoded (status = switched on / shut; LINE PROTOCOL = can carry
    traffic); the rule for the line protocol (not shut, VLAN exists, an active port: "no live port, no way in"), Vlan50
    up/down with no phone, Fa0/2 shut → Vlan20 up/down, NOT administratively down, and its route gone (predict G3, Lab 31
    step 2), BldgSW's Vlan99 up because trunk Gi0/1 carries it, `interface vlan 1` starts shut, so you type the command
    `no shutdown`;
  - voice VLAN: the shared jack and the phone's built-in switch; Fa0/3 = `switchport mode access` + access VLAN 10 + voice
    VLAN 50; the five steps in the physical order (SME M1): PoE powers the phone → the phone boots, Fa0/3 links up and the
    Vlan50 SVI turns up/up; CDP / LLDP-MED tells it VLAN 50; the phone tags voice VID 50 with CoS 5 in the PCP field (a
    switch with QoS on queues it first: drawn as a what-if, since Lab 31's CoreSW has no QoS); DHCP arrives on the UP
    Vlan50 SVI → VOICE pool → 10.61.50.21, gateway .1; the PC untagged → VLAN 10 → STAFF → 10.61.10.21; "two networks, one
    port, and voice marked for priority"; still an access port, not a trunk, the one exception named; why (separate
    subnets / pools / rules, priority with QoS, one cable); the two exam scenarios.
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
| CHECK svi 2 VLAN 20 SVI line protocol down | no port in VLAN 20 up | svi-up b1 (the two words, "line protocol"), b2 (the rule), b3–b4 (G3), pin b7 |
| QUIZ 1 VLAN that can't be deleted | VLAN 1 | vlan-db b3 |
| QUIZ 2 what an access port sends the PC | untagged frames | vlans b6 ("one data VLAN … no tag"), tag b9 |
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
802.1Q tagging: tag b0–b11, trunk-config b0–b7 · Native VLAN: native b0–b5, hopping b0–b8 · SVI: svi-mgmt b0–b6,
svi-route b0–b5, svi-up b0–b7 · Voice VLAN: open b0–b3, voice b0–b12, vlans b6 (the forward point), final b3–b4.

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
  interface brief` shows **Vlan50 up/down** (Lab 31 step 2); after it, **up/up** (step 3): it comes up when Fa0/3 links up
  with the powered phone on it, BEFORE any DHCP (SME M1); the DHCP request then arrives on the up SVI. With Fa0/2 shut, **Vlan20
  up/down** and **10.61.20.0/24** leaves `show ip route` (step 2).
- **The site name:** the video says "headquarters" and "headquarters' renovation" exactly as Lab 31 now does, and never says
  "North" (alignment item 1, fixed in the book).
- **Spoken numbers** are words (Shared sections → Spoken-number conventions); the three printed IOS lines the narration
  quotes are "negotiation of trunking, off" (trunk-config b7), "inactive" (vlan-db b8) and "up, down" (svi-up b1, b4).

## Story
- **Cold open (the problem):** a desk on headquarters' renovated floor: one wall jack, one cable, an IP phone, and a
  PC plugged into the back of the phone. Both get addresses from DHCP, and they land in two different subnets
  (10.61.50.21 and 10.61.10.21), with separate pools, and the phone's calls can get priority over the PC's downloads. "How
  does one switch port do all that?" Promise: four settings (VLANs, 802.1Q tags, SVIs, the voice VLAN).
- **Thread:** the question chip "One port, two networks: how?" docks in the top lane at the end of the open (open b3)
  and leaves with the title (a story chip never sits on screen while a different answer is taught, the 1.4 lesson); it
  returns in voice b0 and gets its ✓ in voice b7. **Dana's audit of BldgSW** (Lab 29's briefing) is the second thread:
  an AuditCard with five numbered items (in Lab 29's step order: 1 where the VLANs are stored, 2 no remote management, 3
  trunks carry every VLAN, 4 native VLAN still 1, 5 desk ports unchecked), ALL FIVE NAMED ALOUD in vlan-db b0 (v2, lead
  decision 3), each ticked with its number and the running count in the scene that teaches it (vlan-db b2 "item one,
  done: one of five", trunk-config b3 "Trunks, done: two of five" and b7 "The desk ports, done: three of five", hopping
  b6 "four of five", svi-mgmt b5 "Remote management, done: five of five, and that's Lab twenty-nine, start to finish",
  where the whole card returns ticked; v2.2: a tick names its ITEM, never "item five… three of five", and no line says
  "done" twice). Nothing
  says "last item" early (trunk-config b7 says "the last STEP of Lab twenty-nine").
- **Payoff:** voice b3–b7: the five steps on the desk. The Vlan50 SVI flips from up/down to up/up the moment the powered
  phone's port links up (voice b3, the SVI rule from svi-up paying off on the desk), DHCP then answers on that SVI (b6),
  and b7 closes both halves of the open: "Two networks, one port, and voice marked for priority. That's the opening,
  solved."
  final then puts the day's six symptoms and three look-alikes on one board.

## Scenes

| # | id | title | page | hero animation | pins / labs |
|---|---|---|---|---|---|
| 1 | open | One jack, two networks | voice-vlan (worked situation) | `desk-open` (new; CoreMap `desk`) | — |
| 2 | title | VLANs, Trunks, and SVIs | — | `title-icons` (reused) | — |
| 3 | map | The chapter map | — | `part-map` (reused, two parts) | — |
| 4 | plan | Class plan | — | `class-plan` intro (reused) | Labs 29–31 (rows) |
| 5 | switch-job | What a switch does | switching-basics | `switch-job` (new; a local four-PC star, LearnCard) | — |
| 6 | vlans | One switch, separate networks | vlans | `vlan-split` (new; BldgMap `stick`, CmdCard) | — |
| 7 | vlan-db | The VLAN database | vlans | `vlan-db` (new; AuditCard, VlanLine, CmdCard) | exam pin |
| 8 | tag | Inside the 802.1Q tag | trunking | `dot1q-tag` (new; BldgMap `stick-top`, FrameBar, BitCells, TagFrame, SwitchPair) | G1, exam pin |
| 9 | trunk-config | Configuring trunks | trunking | `trunk-config` (new; BldgMap `mini`, CmdCard, LabStrip) | Lab 29 (strip) |
| 10 | native | The native VLAN | native-vlan | `native-vlan` (new; SwitchPair) | G2 |
| 11 | hopping | VLAN hopping | native-vlan | `vlan-hop` (new; SwitchPair, DoubleTagFrame, BldgMap `mini`, LabStrip) | Lab 29 (strip), exam pin |
| 12 | svi-mgmt | An address for a switch | svi | `svi-mgmt` (new; BldgMap `stick`, CmdCard) | — |
| 13 | svi-route | A switch that routes | svi | `svi-route` (new; CoreMap `core` shifted, CmdCard, StickVsSvi) | — |
| 14 | svi-up | When an SVI is up | svi | `svi-up` (new; CoreMap `core` shifted, IfBriefCard) | G3, exam pin |
| 15 | voice | One port, two VLANs | voice-vlan | `voice-vlan` (new; CoreMap `desk`, zoom bubble, PhoneSteps, CmdCard, LabStrip) | Lab 31 (strip), exam pin |
| 16 | final | Today on one board | all | `final-2-2` (new; StackBoard, PairCard) | — |
| 17 | next1 | Part one, done | — | `part-map` closing (reused) | — |
| 18 | homework1 | Homework | — | `class-plan` homework + `labPanel` (Lab 29) | Lab 29 (rows + panel) |

Words, beats and minutes per scene: "Motion plan check". **Match cuts:** svi-route → svi-up (the CoreMap `core` set, same
place; svi-route b4 takes the map to 0 for the comparison, so svi-route's LAST frame is the comparison: svi-up therefore
dissolves; no match cuts are declared in Part 1, every transition dissolves).

---
### 1 · open — One jack, two networks (`desk-open`, new; CoreMap `desk`)
Set from frame 1: CoreMap `desk` at 100% (CoreSW, the cable fa3, the IP phone, the pcport cable, LobbyPC) with names
("CoreSW", "IP phone", "LobbyPC"); no port tag, no addresses, no hulls, no L3 badge, no SVI box; the top lane and the
right column (desktop x 600–920) empty. Geometry (v2, motion S1 / phone M5): desktop desk outline x 200–600, y 250–440;
phone outline x 70–490, y 240–420. Phone: CoreMap `desk` phone geometry; the lower band (y 432–640) empty.

b0 SAY: "Here's a desk at Brightwater's headquarters, after its renovation. One network jack in the wall, one cable, and two devices: an IP phone, and a PC plugged into the back of the phone."
| cue | said | desktop | phone |
|---|---|---|---|
| «desk» | a desk | a dashed "desk" outline draws around the phone and LobbyPC (x 200–600, y 250–440, 0.6 s) | outline x 70–490, y 240–420 |
| «renovation» | headquarters, renovated | top-lane tag "headquarters · renovated" | top lane |
| «jack» | one network jack | the wall-jack glyph (np-2-2.js `WallJack`, 28 × 22, no text) pops on fa3 at the outline's top edge (300, 250) | (150, 240) |
| «cable» | one cable | fa3 pulses top to bottom (0.6 s) | = |
| «phone» | an IP phone | the phone glows | = |
| «PC» | a PC | LobbyPC glows | = |
| «back» | plugged into the back of the phone | the pcport cable pulses from the phone to LobbyPC; the phone's side port glows | = |

b1 SAY: "Both devices get their addresses from DHCP, from the switch itself. The phone gets ten dot sixty-one dot fifty dot twenty-one. The PC gets ten dot sixty-one dot ten dot twenty-one. Two different subnets, through one switch port."
| cue | said | desktop | phone |
|---|---|---|---|
| «DHCP» | addresses from DHCP | a "DHCP" chip pops in the pool-tag slot right of CoreSW, start-anchored (460, 196) (the same slot voice's pool tags use, so the two scenes rhyme) | start-anchored (380, 112) |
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
| «pools» | separate address pools | the DHCP chip leaves; two chips in the right column: "pool · 10.61.50.x" (620, 150) and "pool · 10.61.10.x" (620, 196), start-anchored | lower band y 460 / 490, x 40 |
| «priority» | calls can get priority | a small "↑ priority" tag at (352, 300), clear of the phone glyph and the pcport cable | centered under the phone's address (150, 402) |
| «downloads» | the PC's downloads | a "↓ download" chip centered (540, 282), inside the outline (motion N10) | centered under LobbyPC's address (380, 402) |
| «How» | how does one port do that? | a "?" pill (QPill, amber) on the Fa0/3 tag | = |

b3 SAY: "By the end of today's class, you'll be able to explain every step of it. It takes four settings: VLANs, eight oh two dot one Q tags, switch virtual interfaces, and the voice VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «class» | by the end of today's class | the "?" pill on the Fa0/3 tag pulses once | = |
| «explain» | you'll explain every step | the dock chip "One port, two networks: how?" types in the top lane (the "renovated" tag leaves) | top lane (31 characters ≈ 340 units) |
| «four» | four settings | the pool chips, priority and download chips fade; four empty numbered slots draw in the right column (x 620–900, y 150 + 46 n) | lower band 2 × 2 slots (x 40 / 280, y 470 / 530, each 220 wide) |
| «VLANs» | VLANs | slot 1 types "VLANs" | = |
| «tags» | 802.1Q tags | slot 2 "802.1Q tags" | = |
| «interfaces» | switch virtual interfaces | slot 3 "SVIs" with a sub "switch virtual interfaces" (19 / 700, full text color) | sub dropped (slot text "SVIs") |
| «voice» | the voice VLAN | slot 4 "Voice VLAN"; all four glow once together | = |
- Motion: b0 the outline, the jack, the cable, the devices; b1 the DHCP chip and the two addresses; b2 the outlines, the
  pools, priority and download chips, the "?"; b3 the dock chip and four slots. One mover per word.
- Phone: CoreMap `desk` phone geometry (CoreSW (150, 120), phone (150, 300), LobbyPC (380, 300), names y 344,
  addresses y 368, the b2 chips y 402); the lower band holds the pool chips (b2), then the 2 × 2 slots (b3); the top lane
  holds one tag at a time ("renovated", then the dock chip).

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
peekEndCue 'five1', tags [{ text: '→ Lab 29', cue: 'lab2', at: [456, 264], anchor: 'end', pAt: [500, 220], pAnchor:
'end' }, { text: '→ Lab 31', cue: 'l31b2', at: [456, 372], anchor: 'end', pAt: [500, 356], pAnchor: 'end' }]. **v2 (motion
M12):** desktop "→ Lab 29" sits on item 2's line (y 264: "• 802.1Q trunks and tags" ends ≈ 333, the tag spans ≈ 343–456;
on item 1's line it overlapped "database"); the exam tag moved to switch-job b5 (teacher S8: the same point was made twice
two minutes apart). Phone: items at y 220 + 34 n; "→ Lab 29" end-anchored at x 500 on item 1's line (item 1 ends ≈ 370 <
388), "→ Lab 31" on item 5's. CHECK at build that a tag pill's `y` is its text baseline.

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

b2 SAY: "You'll type most of today's settings yourself in the lab after this class, and the rest in Lab thirty-one."
| cue | said | desktop | phone |
|---|---|---|---|
| «type→build» | you'll type them yourself | Part 1's card glows (brightenCues) | = |
| «settings» | most of today's settings | items 1–4 pulse in turn (0.15 s apart) | = |
| «lab→lab2» | the lab after this class | "→ Lab 29" (item 2's line desktop, item 1's phone) | = |
| «thirty-one→l31b2» | the rest in Lab 31 | "→ Lab 31" on item 5's line | = |
- Motion: cards, previews, the ring and five peeks, five items on their words, the tags. Longest quiet ≤ 10 words.
- Phone: Part 1's card open with its five items; Part 2's card opens on «Next» (its five topics light) and folds back on
  «five»; the lab tags on items 1 and 5.

### 4 · plan — Class plan (`class-plan` intro)
rowCues: ['today', 'p', 'l29', 'v2', 'p2', 'l30', 'l31', 'quiz']; previewRows: true; labDesc `LAB_DESC_2_2`; lineCues {
l29: { desc: 'd29', opens: 'o29' } }; labLabel { 'ch2-2-switch-that-routes': 'Lab 31: A Switch That Routes' } (v2.1:
Part 2's new default-off option, the same text as Part 2's intro; CHECK at build that the phone description line "~60 min ·
L3 switch + phone + PortFast", 38 characters, fits one line; if not, LAB_DESC 'L3 switch + phone + edge'); rowPulse { prop0: 'l29', item1: 'l29', tw1: 'l29', file2: 'l29', chain2: 'l30', loop2: 'l30', desk2: 'l31' } (no
chain arrow: teach.js draws one only with `labSlots`, which this intro doesn't use; two row pulses carry the chain);
heights (Shared sections, Part 1's). Rows from `classPlan()` with the 2.2 PATHS: "Class: video part 1" (today) · "Read
pages 1–6" · Lab 29 · "Class: video part 2" · "Read pages 7–12" · Lab 30 · Lab 31 · the chapter quiz.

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

b2 SAY: "Then next class, part two, and its pages, with two more labs. Lab thirty opens Lab twenty-nine's file, so they're a chain: two switches and a loop. Lab thirty-one starts a new file: a switch that routes, and the desk from the opening. Then the chapter quiz."
| cue | said | desktop | phone |
|---|---|---|---|
| «two→v2» | next class, part two | "Class: video part 2" lights | = |
| «pages→p2» | its pages | "Read pages 7–12" lights | = |
| «thirty→l30» | Lab 30 | Lab 30's row lights ("~60 min · Spanning tree + LACP", one line) | = |
| «file→file2» | Lab 29's file | Lab 29's row pulses | = |
| «chain→chain2» | they're a chain | Lab 30's row pulses | = |
| «loop→loop2» | a loop | Lab 30's row pulses again | = |
| «thirty-one→l31» | Lab 31 | Lab 31's row lights, "Lab 31: A Switch That Routes" (`labLabel`), "~60 min · L3 switch + phone + PortFast" | = |
| «desk→desk2» | the desk from the opening | Lab 31's row pulses | = |
| «quiz→quiz» | the chapter quiz | the quiz row lights | = |
- Motion: each row lights on its word; the Lab 29 → Lab 30 chain is two row pulses (no arrow). Longest quiet ≤ 10 words.
- Phone: the eight rows at 35% from the first frame until they light; Lab 29's row "~time · purpose" then "opens
  <file>"; Labs 30–31 one line; heights per Shared sections.

### 5 · switch-job — What a switch does (`switch-job`, new; a local four-PC star, LearnCard)
Set from frame 1 (carries nothing over): a recall picture of chapter 1.1's switch, drawn LOCALLY in np-2-2a.js (v2,
motion M3 / phone M2: KIT's `starLayout` puts B / C / D under the card on both layouts, so it isn't used and C2 is
dropped): desktop switch (260, 270), PC A (80, 270), PCs B / C / D (440, 130 / 270 / 410), names 38 under each icon, port
numbers 1–4 at 30% along each link from the switch (19 / 700); a tag "from chapter 1.1" at (260, 500). Phone: switch
(270, 230), A (80, 230), B / C / D (460, 110 / 230 / 350), names 38 under, the tag at (270, 404). The **LearnCard** (NEW,
np-2-2a.js; it copies the look of 1.1's `switch-learn` MAC table so the callback reads as the same table; named so it
isn't confused with Part 2's MacCard): title "MAC address table", heads "MAC · port", three row slots, THREE footer lines
(desktop x 560–920, y 70–360: title y 100, heads 132, rows 166 / 198 / 230, footer 286 / 312 / 338; phone x 24–516, y
432–640: title, two rows, three footer lines at a 26 pitch), drawn at 0 until b0 «First».

b0 SAY: "Last class, routers moved packets between networks. This chapter is about switches, which move frames inside a network, and about the settings you'll actually change on them. First, what a switch does all by itself."
| cue | said | desktop | phone |
|---|---|---|---|
| «routers» | last class, routers | top-lane chip "2.1 · routers: between networks" | top lane |
| «switches» | switches | the chip swaps to "2.2 · switches: inside a network"; the switch glows | = |
| «frames» | move frames | a frame chip appears at PC A | = |
| «settings» | the settings you'll change | a small "settings" tag under the switch's name (260, 346) (motion N8) | (270, 292) |
| «First» | first | the LearnCard outline draws (empty) | lower band |
| «itself» | all by itself | the card's title and column heads type | = |

b1 SAY: "PC A sends a frame to PC C. As it arrives on port one, the switch writes down the frame's source MAC address against that port: A lives on port one. That's learning."
| cue | said | desktop | phone |
|---|---|---|---|
| «sends» | A sends to C | the "settings" tag leaves; the chip's label types "from A · to C" | = |
| «arrives» | arrives on port one | the chip runs A → switch (0.8 s); port label "1" glows | = |
| «source» | source MAC | the chip's "from A" half glows | = |
| «lives» | A lives on port one | row 1 types "A · port 1" | = |
| «learning» | that's learning | footer line 1 types "learn: from the source" | = |

b2 SAY: "Then it looks up the destination. If the table knows it, the frame goes out that one port. C isn't in the table yet, so the switch floods the frame out every other port. Broadcasts are always flooded too."
| cue | said | desktop | phone |
|---|---|---|---|
| «destination» | the destination | the chip's "to C" half glows | = |
| «knows» | the table knows it | footer line 2 types "known: that one port" | = |
| «port» | that one port | the footer's "one port" glows | = |
| «yet» | C isn't in the table yet | the card's empty row 2 flashes "C?" (neutral, 0.8 s) | = |
| «floods» | floods out every other port | copies run to B, C and D (0.8 s, sfx whoosh); footer line 3 types "unknown: flood" | = |
| «Broadcasts» | broadcasts too | a "broadcast" chip at A floods the same way (0.8 s); footer line 3 retypes "unknown, broadcast: flood" (motion N8: fits the card) | = |

b3 SAY: "Learn from the source, forward by the destination, flood when unsure. That's the whole job, done in hardware at full speed. And one detail for today: the flooding stays inside one VLAN. Hold on to those last three words."
| cue | said | desktop | phone |
|---|---|---|---|
| «Learn» | learn | the copies fade; a three-word line types under the switch, word 1 "learn" (desktop (260, 470)) | (270, 380) |
| «forward» | forward | word 2 "· forward" | = |
| «flood» | flood | word 3 "· flood" | = |
| «hardware» | in hardware | a small "in hardware" chip end-anchored at (540, 470) | top lane, 2.5 s |
| «flooding» | the flooding | the "flood" word of the line glows | = |
| «VLAN» | inside one VLAN | top-lane chip "inside one VLAN" (amber outline: a rule to come back to) | top lane |
| «words» | hold on to those words | the chip pulses | = |

b4 SAY: "Everything else in this chapter controls three things: which ports a frame may use, how links behave, and how to avoid loops when there's more than one path. Today is about the first one, plus the switch's own interfaces."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | three things | the LearnCard fades; three empty slots in the right column (x 560–920, y 110 / 180 / 250, 56 tall) | lower band, three slots y 444 / 504 / 564 |
| «which» | which ports a frame may use | slot 1 types "Which ports" (v2, motion M15: only what's spoken) | = |
| «behave» | how links behave | slot 2 "How links behave" | = |
| «loops» | avoid loops, more than one path | slot 3 "More than one path: loops" (beginner S4: not "safe") | = |
| «first» | today is the first one | slot 1 glows and gains "today"; slots 2–3 gain "next class" (19 / 700) | = |
| «interfaces» | plus the switch's own interfaces | slot 1 gains "+ the switch's own interfaces" (second line) | = |

b5 SAY: "The exam asks about all three as scenarios: a phone with no network, a slow link, a loop. Your job is to match the symptom to the setting."
| cue | said | desktop | phone |
|---|---|---|---|
| «scenarios» | as scenarios | the star, the three-word line and the "from chapter 1.1" tag go to 0 (v2, motion S15 / phone S2: no text over a faded drawing); a column of three empty chip slots at x 80–420, y 170 / 270 / 370 | chips at y 120 / 180 / 240 over the cleared frame |
| «phone» | a phone with no network | chip 1 "phone, no network" | = |
| «slow» | a slow link | chip 2 "slow link" | = |
| «loop» | a loop | chip 3 "loop" | = |
| «match» | match the symptom to the setting | three arrows draw from the chips to slots 1 / 2 / 3 (0.6 s) and a tag "exam: symptom → setting" types under the chips (desktop (250, 460); phone top lane) (moved here from map b2, teacher S8) | arrows down to the lower band's slots |
| «setting» | to the setting | the tag's "setting" half glows | = |
- Motion: b0 the chip swap, the frame, the card; b1 the learn sequence; b2 the flood; b3 the three-word line and the VLAN
  chip; b4 slots, each titled on its word; b5 symptom chips, arrows and the exam tag. Longest quiet ≤ 10 words.
- Phone: the local star (switch (270, 230)); the LearnCard in the lower band (y 432–640); in b4–b5 the band holds the
  three slots, and the symptom chips sit where the star was.

### 6 · vlans — One switch, separate networks (`vlan-split`, new; BldgMap `stick`, CmdCard)
Set from frame 1: BldgMap `stick` (NewBldg, BldgSW, StaffPC, ExamPC, LabPC; BldgR2 o 0, trunk2 off), names on, no
addresses, no VLAN tags, no hulls, no port tags. Desktop free zones: top-right (x 600–920, y 60–200, where BldgR2 isn't
drawn) and the top lane. Phone: BldgMap `stick` phone geometry (NewBldg (150, 120), BldgSW (270, 270), PCs y 420, names y
458, address row y 482) with the VLAN tags in BldgMap's TWO-LINE form (`vlan: ['VLAN 10', 'Staff']` etc., lines y 506 /
530; v2, phone M9: the one-line form's labels touched); the lower band starts at y 552.

b0 SAY: "Here's the new building's switch, BldgSW, as you left it in Lab twenty-eight, with BldgR2, the standby router, set aside for now. Staff, exam rooms and lab equipment share the switch. First, picture it with no VLANs at all."
| cue | said | desktop | phone |
|---|---|---|---|
| «BldgSW» | BldgSW | BldgSW glows (its name is drawn) | = |
| «twenty-eight» | from Lab 28 | top-lane tag "Lab 28 · chapter 2.1" | top lane |
| «aside» | BldgR2 set aside | a small neutral tag "BldgR2: set aside" at (680, 110), where BldgR2 would be (teacher S10: the honest hide) | top lane, replacing the Lab 28 tag |
| «Staff» | staff | the tag fades; StaffPC glows | = |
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
| «rule» | nothing to apply a rule | a neutral tag "no rules in between", start-anchored (560, 226), above the BldgSW → LabPC cable (motion S23) | lower band y 576 |

b2 SAY: "A VLAN, a virtual LAN, splits one switch into separate layer two networks. Each VLAN is its own broadcast domain, the set of devices that hear each other's broadcasts. And normally, each VLAN is its own IP subnet."
| cue | said | desktop | phone |
|---|---|---|---|
| «VLAN» | a VLAN | the what-if frame, arrows and tag leave; three dashed hulls draw round the PCs (BldgMap hulls v10 / v20 / v30) | = |
| «splits» | separate networks | the VLAN tags type: "VLAN 10 · Staff", "VLAN 20 · Exam", "VLAN 30 · Lab" (BldgMap vlanO) | two-line tags y 506 / 530 |
| «layer» | layer 2 networks | a tag "layer 2" start-anchored (540, 252) | (316, 250) |
| «domain» | its own broadcast domain | the three hulls glow in turn | = |
| «hear» | devices that hear each other | a small broadcast ripple inside each hull (0.6 s) | = |
| «subnet» | its own IP subnet | subnet tags type in the address row: "172.16.40.0/25", "172.16.40.128/26", "172.16.40.192/27" (mono 19) | "…40.0/25", "…40.128/26", "…40.192/27" |

b3 SAY: "Now watch ExamPC's broadcast again. The switch floods it only where VLAN twenty goes: here, up the trunk to NewBldg, VLAN twenty's gateway. StaffPC and LabPC never hear it. That's the flooding rule from a minute ago: inside one VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «broadcast» | ExamPC's broadcast | a "broadcast" chip at ExamPC runs up to BldgSW (0.6 s) | = |
| «twenty» | where VLAN 20 goes | ExamPC's hull glows | = |
| «here» | here, up the trunk | a copy climbs the trunk to NewBldg (0.6 s) (v2, SME M3 / lead 5: "here" scopes the picture; the hidden Gi0/2 also carries VLAN 20 before Lab 29 step 4, and trunk-config b2 calls back to it) | = |
| «gateway» | VLAN 20's gateway | tag "G0/0.20 · gateway" beside NewBldg (start-anchored (350, 116)) | (200, 124) |
| «hear» | never hear it | neutral ✕ on the StaffPC and LabPC access links | = |
| «inside» | inside one VLAN | top-lane chip "inside one VLAN ✓" | top lane |

b4 SAY: "Devices in different VLANs can't talk unless traffic is routed. That's not a weakness, it's the point: the router is where you put the rules about who may talk to whom. So is a layer three switch, a switch that can also route; you'll meet one later today."
| cue | said | desktop | phone |
|---|---|---|---|
| «routed» | routed | a chip "StaffPC → LabPC" goes up the trunk to NewBldg and back down to LabPC (1.6 s) | = |
| «point» | it's the point | NewBldg glows | = |
| «rules» | rules about who may talk | a rule chip "rules: who talks to whom" start-anchored (372, 148) (v2, motion S2: clear of the trunk) | (200, 156) |
| «three» | so is a layer 3 switch | a small ghost switch with the L3 badge (np-1-6 L3Badge, dashed) at (680, 110) | top lane chip "or a layer 3 switch" |
| «later» | you'll meet one later today | the ghost gains a tag "later today" (19 / 700) | the chip gains "· later today" |

b5 SAY: "So teams use VLANs for three reasons. Smaller broadcast domains. A place to apply security rules. And changes without recabling: moving a desk to the exam VLAN is one command, not a new cable."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | three reasons | the ghost switch fades; an empty one-line legend start-anchored (420, 80) (v2.2, motion N11: x 420–856 is free above the gateway tag; v2, motion S16: the reasons happen ON the map, the legend only labels them) | lower band line y 576 |
| «Smaller» | smaller broadcast domains | a broadcast ripple stays inside each hull; the legend types "smaller broadcasts" | = |
| «security» | security rules | the rule chip on NewBldg pulses; the legend gains " · rules" | = |
| «recabling» | no recabling | the legend gains " · no recabling" | = |
| «desk» | moving a desk | StaffPC glows | = |
| «command» | one command | StaffPC's VLAN tag retypes amber "→ VLAN 20?" (a what-if) and a chip "switchport access vlan 20" appears at (600, 196) (v2, motion S3) | the chip in the lower band y 604 |

b6 SAY: "How does the switch decide a device's VLAN? By the port. A port for an end device, a PC, a printer or a camera, is an access port. It carries one data VLAN and sends ordinary frames, with no tag. The PC never knows VLANs exist. The one exception, a phone's voice VLAN, comes at the end of class."
| cue | said | desktop | phone |
|---|---|---|---|
| «decide» | how does the switch decide? | the what-if chip leaves and StaffPC's tag returns to "VLAN 10 · Staff"; a "?" pill over BldgSW | = |
| «port» | by the port | the legend and rule chip fade; port tags "Fa0/1", "Fa0/2", "Fa0/3" pop on the three access links | at 55% along each link, start-anchored 8 right of it: (176, 352), (278, 352), (380, 352) (v2, phone M9) |
| «printer» | a PC, a printer, a camera | small printer and camera glyphs (np-1-2 Glyph `printer`, np-1-6 StoryGlyph `camera`) pop at (880, 80) (motion N11) | lower band y 576, x 30–90 |
| «access» | an access port | the legend (420, 80) "access port: one data VLAN, no tag" | lower band line 1, start-anchored (100, 576), right of the glyphs (phone N10) |
| «data» | one data VLAN | the three access links glow, one per hull | = |
| «ordinary» | ordinary frames | a plain frame chip runs down to StaffPC (0.6 s) | = |
| «tag» | with no tag | the chip's tag slot shows "no tag" | = |
| «exist» | the PC never knows | StaffPC glows | = |
| «exception» | the one exception: voice | the legend gains a second line "(+ a phone's voice VLAN: later today)" (19 / 700) at (420, 104) (lead decision 1: the forward point) | lower band line 2 (y 604) |
| «class→class6» | at the end of class | the exception line pulses | = |

b7 SAY: "Each access port takes two lines: switchport mode access, then switchport access vlan twenty, for ExamPC on Fast Ethernet zero slash two. And show vlan brief lists every VLAN, its name and its ports. Notice the trunk ports aren't listed under any VLAN: a trunk belongs to many."
| cue | said | desktop | phone |
|---|---|---|---|
| «lines» | two lines | the map goes to 0 (the stage change), then a CmdCard draws (desktop x 60–460, y 90–220): "interface FastEthernet0/2" / "switchport mode access" | CmdCard x 24–516, y 80–200 |
| «twenty» | access vlan 20 | line 3 types "switchport access vlan 20" | = |
| «Ethernet» | Fast Ethernet 0/2 | line 1 glows | = |
| «brief» | show vlan brief | a second CmdCard "BldgSW# show vlan brief" draws (desktop x 500–900, y 90–330) | x 24–516, y 220–470 |
| «name» | its name and ports | rows type: "1 default · Fa0/4 … Fa0/24", "10 Staff · Fa0/1", "20 Exam · Fa0/2", "30 Lab · Fa0/3", "1002–1005 · act/unsup" (mono 19, 0.2 s apart) | "1 default · Fa0/4–24" (shortened) |
| «trunk» | trunk ports not listed | a tag "Gi0/1, Gi0/2: not listed" under the card (desktop (500, 360)) | (24, 500) |
| «many» | a trunk belongs to many | the tag glows | = |
- Motion: b0 the devices, the set-aside note and the what-if; b1 the broadcast and arrows; b2 hulls, tags, subnets; b3 the
  contained broadcast; b4 the routed chip, the L3 ghost, the rule chip; b5 the reasons on the map + one legend line; b6 port
  tags, the plain frame and the exception line; b7 the two cards. Longest quiet ≤ 12 words.
- Phone: BldgMap `stick` phone geometry with two-line VLAN tags; the lower band (y 552–640) holds one thing at a time: the
  "no rules" tag (b1), the reasons legend (b5), the what-if command (b5), the access legend + exception (b6); b7's two
  CmdCards use the whole frame.

### 7 · vlan-db — The VLAN database (`vlan-db`, new; AuditCard, VlanLine, CmdCard)
Set from frame 1 (the previous scene's cards dissolve out): a BldgSW icon (Dev `switch` s 1.1, name "BldgSW") at desktop
(200, 170); an empty "flash:" box under it (desktop x 90–310, y 230–340, label "flash:" 19 / 700); the **AuditCard** (NEW,
np-2-2a.js, exported for np-2-2b.js: title "Dana's audit · BldgSW", five numbered rows with an empty box each, row text
typed on its own cue, a ✓ per row with a `pop`, and an `allDone` footer "5 of 5 ✓ · that's Lab 29") at desktop x 560–920,
y 70–330, drawn as an outline until b0 «audit». Phone (v2, phone M10): BldgSW (150, 130) with its name start-anchored at
(206, 137); "VLAN database" label start-anchored (40, 174) when spoken; flash box x 40–260, y 182–292 with "flash:" at
(52, 204); the AuditCard at x 24–516, y 304–520 (b0–b2 only).
**The audit thread (v2, teacher M3 / beginner 4 / motion M9 / phone S1, lead decision 3):** all five items are named in
b0; each tick names its item and says the running count ("Trunks, done: two of five"; v2.2); from b3 the card goes to 0, and
every later tick shows as a top-lane chip with the count, on BOTH layouts ("✓ 2 of 5 · trunks trimmed"); svi-mgmt b5 brings
the whole card back with all five ticked and "five of five" spoken. Nothing says "last item" before the fifth tick.

b0 SAY: "Lab twenty-nine starts with Dana's audit of this switch, five items: where the VLANs are stored, no remote management, trunks carrying every VLAN, a native VLAN that's still VLAN one, and unchecked desk ports. You'll tick off every one. First: where do those VLANs actually live?"
| cue | said | desktop | phone |
|---|---|---|---|
| «twenty-nine» | Lab 29 | top-lane tag "Lab 29" | top lane |
| «audit» | Dana's audit | the AuditCard's title types; five numbered empty boxes draw | = |
| «stored» | 1 · where stored | row 1 types "Where are the VLANs stored?" | = |
| «management» | 2 · no remote management | row 2 "No remote management" | = |
| «carrying» | 3 · trunks carry every VLAN | row 3 "Trunks carry every VLAN" | = |
| «still» | 4 · native still VLAN 1 | row 4 "Native VLAN still 1" | = |
| «desk» | 5 · desk ports unchecked | row 5 "Desk ports unchecked" | = |
| «tick» | tick off every one | the five boxes pulse in turn | = |
| «live» | where they live | row 1 glows; BldgSW glows | = |

b1 SAY: "A switch keeps its list of VLANs in the VLAN database. On a Cisco switch, that's a file called vlan dot dat, in flash memory, separate from the running configuration. In the lab, show flash lists it next to the switch's operating system."
| cue | said | desktop | phone |
|---|---|---|---|
| «database» | the VLAN database | a label "VLAN database" over the flash box (desktop (90, 222)) | (40, 174) |
| «dat» | vlan.dat | a file chip "vlan.dat" pops above the box | = |
| «flash» | in flash memory | it slides into the "flash:" box, top slot (y 262 desktop, 234 phone) (0.5 s) | = |
| «separate» | separate from the running config | a second box "running-config · RAM" draws right of it (desktop x 330–520, y 230–340) with a dashed divider between | the AuditCard dims to 40%; the box at x 280–516, y 182–292 |
| «lab» | in the lab, show flash | a top-lane tag "Lab 29 · step 1: show flash:" | top lane |
| «operating» | next to the OS image | a second file chip "IOS image" slides into the flash box's lower slot (y 300 desktop, 268 phone), STACKED under vlan.dat (v2, motion S4 / phone M10) | = |

b2 SAY: "Here's why that matters. Forget to save, reload the switch, and the VLAN list is still there. But which port belongs to which VLAN lives in the running configuration, so unsaved port settings are gone. The list survives; save anyway. That's item one, done: one of five."
| cue | said | desktop | phone |
|---|---|---|---|
| «matters» | why it matters | both boxes glow | = |
| «Forget» | forget to save | the running-config box shows "unsaved: Fa0/3 → vlan 30" (mono 19) | "unsaved: Fa0/3 → 30" |
| «reload» | reload | a reload arrow spins once on BldgSW (0.6 s) | = |
| «list» | the VLAN list is still there | ✓ on vlan.dat | = |
| «port→portcfg2» | which port belongs to which VLAN | the "Fa0/3 → vlan 30" line glows (v2, SME S7 / teacher S1: the classic misreading named) | = |
| «running» | lives in the running config | the running-config box glows around the line | = |
| «gone» | unsaved port settings are gone | the line fades (neutral) | = |
| «anyway» | save anyway | a small "→ save!" tag under the running-config box | inside the box's bottom-right, end-anchored (508, 284) (phone N11: clear of the AuditCard's top edge) |
| «done» | item one, done: 1 of 5 | AuditCard row 1 ✓ (pop) and a top-lane chip "✓ 1 of 5 · VLANs live in vlan.dat" | the AuditCard returns to 100% for the tick; the chip in the top lane |

b3 SAY: "VLAN numbers come in ranges, and the exam asks about them. VLAN one is the default: every port starts in it, and it can't be deleted. Two to one thousand one is the normal range, the VLANs you create."
| cue | said | desktop | phone |
|---|---|---|---|
| «ranges» | ranges | BldgSW, the boxes and the AuditCard go to 0 (the stage change, motion M8 / M9), then the **VlanLine** (NEW, np-2-2a.js, NOT to scale, tagged "not to scale") takes the frame: line y 300, x 60–900; segments 0: 60–100, 1: 100–200, normal 200–520, reserved 520–660, extended 660–860, 4095: 860–900 | two stacked rows (y 330–470: 0–1005; y 490–630: 1006–4095) |
| «exam» | the exam asks | an "exam" tag top-left (60, 170) | = |
| «one» | VLAN 1 | label "1 · default" centered (150, 340) under its segment | = |
| «deleted» | can't be deleted | a lock glyph on tick 1 | = |
| «normal» | 2–1001, normal | "2–1001 · normal" centered (360, 250) above its segment | = |
| «create» | the VLANs you create | "you create" above it (360, 224) | = |

b4 SAY: "One thousand two to one thousand five are reserved for old network types, so you can't use or delete them. One thousand six to four thousand ninety-four is the extended range, normally saved in the running configuration instead of vlan dot dat. And zero and four thousand ninety-five are never used."
| cue | said | desktop | phone |
|---|---|---|---|
| «reserved» | 1002–1005 reserved | "1002–1005 · reserved" centered (590, 340) below its segment (neutral) | = |
| «delete» | can't use or delete | a neutral ✕ beside it | = |
| «extended» | 1006–4094 extended | "1006–4094 · extended" centered (740, 250) above | row 2 |
| «running» | saved in the running config | "→ running-config" above it (y 224, start 575) | = |
| «dat» | instead of vlan.dat | it gains ", not vlan.dat" (≈ 330 units in all, x 575–905) | = |
| «never» | 0 and 4095 never used | neutral ✕ on the 0 and 4095 segments | = |

b5 SAY: "Use the normal range for real traffic, and keep real traffic off VLAN one. Brightwater uses VLANs ten, twenty and thirty, and tonight in the lab you'll add VLANs ninety-nine and nine ninety-nine."
| cue | said | desktop | phone |
|---|---|---|---|
| «real» | real traffic, normal range | the normal segment glows | = |
| «off» | off VLAN 1 | "no user traffic" under "1 · default" (y 366) | = |
| «ten» | VLANs 10, 20, 30 | chips "10", "20", "30" drop onto the normal segment just above the line (y 270–296), 0.2 s apart | = |
| «ninety-nine» | VLAN 99 | chip "99" drops on | = |
| «ninety-nine#2→n999» | VLAN 999 | chip "999" drops on | = |

b6 SAY: "If the ranges feel like a lot, that's fine. Memorize three: VLAN one can't be deleted, two to one thousand one is yours, and nothing above four thousand ninety-four. Page two's table has the rest, for tonight."
| cue | said | desktop | phone |
|---|---|---|---|
| «lot» | feels like a lot | the whole VlanLine glows once | = |
| «three» | memorize three | three small numbered markers "1 2 3" appear top-left under the "exam" tag (60, 196) (teacher S2: the handful named) | = |
| «deleted» | VLAN 1 can't be deleted | marker 1 lights; tick 1's lock pulses | = |
| «yours» | 2–1001 is yours | marker 2 lights; the normal segment pulses | = |
| «above» | nothing above 4094 | marker 3 lights; the 4094 end and the 4095 ✕ pulse | = |
| «table» | page two's table | a page chip "p2 · VLAN numbers" end-anchored (900, 420) | = |
| «tonight» | for tonight | the page chip pulses | = |

b7 SAY: "Dana has a story about this list. Last year someone deleted a test VLAN that wasn't a test. What happens to the ports that were in it? Let's find out on purpose: delete VLAN thirty."
| cue | said | desktop | phone |
|---|---|---|---|
| «story» | Dana's story | the VlanLine goes to 0; BldgSW returns at (200, 170) with LabPC (Dev `pc`, (200, 330)) under it on a link tagged "Fa0/3", and a NewBldg stub (Dev `router`, (420, 170)) linked to BldgSW and labeled "gateway .193" (v2, motion M16: the ping needs a target) | BldgSW (150, 140), LabPC (150, 270), NewBldg (330, 140); from here to b11 BldgSW's name sits ABOVE its icon (150, 98) and NewBldg's "gateway .193" under it (330, 184) (phone N12: clear of the link and b11's arrow) |
| «deleted» | someone deleted a VLAN | top-lane chip "deleted a 'test' VLAN" (amber) | top lane |
| «ports» | the ports that were in it | the Fa0/3 tag glows | = |
| «purpose» | on purpose | a CmdCard draws in the band (desktop x 60–900, y 390–510) | x 24–516, y 330–520 |
| «thirty» | delete VLAN 30 | line 1 types "no vlan 30" (amber: the action) | = |

b8 SAY: "VLAN thirty vanishes from show vlan brief. But Fast Ethernet zero slash three still says it belongs to VLAN thirty, now marked inactive. The port stops forwarding, and LabPC can't even reach its own gateway."
| cue | said | desktop | phone |
|---|---|---|---|
| «vanishes» | gone from show vlan brief | line 2 "show vlan brief: 30 Lab" types and strikes through (amber) | = |
| «Ethernet» | Fa0/3 still says | line 3 types "Fa0/3: Access Mode VLAN: 30" | = |
| «inactive» | marked inactive | line 3 gains "(Inactive)" (amber) | = |
| «forwarding» | the port stops forwarding | a red ✕ at the Fa0/3 port tag; the link stays drawn solid (v2, SME S12: the link light is the lab's to show; the port is what stops) | = |
| «gateway» | can't reach its gateway | a chip "ping 172.16.40.193" leaves LabPC and stops at BldgSW with a red ✕ (sfx buzz) | chip "ping …40.193" |

b9 SAY: "Here's the part people miss. The port keeps its assignment. It isn't moved to VLAN one, and it doesn't come back on its own. Recreate VLAN thirty, and the port comes back, with LabPC's ping."
| cue | said | desktop | phone |
|---|---|---|---|
| «miss» | the part people miss | line 3 glows | = |
| «assignment» | keeps its assignment | "Access Mode VLAN: 30" pulses | = |
| «one» | not moved to VLAN 1 | a neutral chip "≠ moved to VLAN 1" beside line 3 | top lane |
| «own» | doesn't come back on its own | a neutral "waits" tag on the port | = |
| «Recreate» | recreate VLAN 30 | line 4 types "vlan 30 · name Lab" | = |
| «comes» | the port comes back | the ✕ and the "waits" tag clear; a new ping chip runs LabPC → BldgSW → NewBldg (0.8 s) | = |
| «ping» | with the ping | ✓ at the gateway (last word: the ✓ appears whole) | = |

b10 SAY: "One twist for the exam. Assign a port to a VLAN that doesn't exist yet, say VLAN forty, and a Cisco switch in its default VTP mode creates that VLAN for you, named VLAN zero zero four zero. Deleting is what hurts. Assigning creates."
| cue | said | desktop | phone |
|---|---|---|---|
| «twist» | one twist | the CmdCard clears; an amber dashed what-if card frame | = |
| «exist» | a VLAN that doesn't exist yet | a dashed empty slot "VLAN ?" in the what-if card | = |
| «forty» | VLAN 40 | line 1 types "switchport access vlan 40" | = |
| «creates» | the switch creates it | line 2 types "show vlan brief: 40 … active" | "40 … active" |
| «named» | named VLAN0040 | the row's name "VLAN0040" types and glows | = |
| «hurts» | deleting hurts | a chip "delete → ports inactive" (amber) above the card, start-anchored (560, 320) (motion S5) | top lane |
| «Assigning» | assigning creates | a chip "assign → VLAN created" replaces it at (560, 320) | top lane, replacing it |

b11 SAY: "VTP is Cisco's protocol for copying the VLAN list from one switch to others, once it's set up. Many networks set it to transparent, where a switch won't take other switches' lists, or turn it off, because one wrong switch can overwrite everyone's list. Without it, each switch keeps its own list, so a VLAN has to exist on every switch it crosses. Knowing what VTP is, is enough for now."
| cue | said | desktop | phone |
|---|---|---|---|
| «VTP» | VTP | the card, LabPC, NewBldg and their links fade; a chip "VTP" beside BldgSW | = |
| «copying» | copying the VLAN list | a ghost second switch (Dev `switch`, dashed) at (560, 170) and an arrow "VLAN list →" from BldgSW to it at y 170, tags above it at y 146 (motion S6) | ghost (410, 130), arrow y 130 from x 200 to 360, tags under it at y 160 (phone S11) |
| «set» | once it's set up | a small "once set up" tag on the arrow | = |
| «transparent» | set it to transparent | the arrow turns dashed with a neutral "transparent" tag (SME S13) | = |
| «lists» | won't take other switches' lists | the tag gains ": won't take the list" and a neutral ✕ at the arrow's head (v2.2, SME / beginner N3: the word explained) | the tag's second line |
| «off» | or turn it off | the tag gains " / off" | = |
| «overwrite» | one wrong switch can overwrite | an amber "overwrite!" tag replaces it | = |
| «own» | each switch keeps its own list | the arrow fades; both switches gain a small list glyph | = |
| «every» | the VLAN must exist on every switch | the ghost gains a tag "needs VLAN 30 too" (teacher S4: so final b1's "never created" was taught) | = |
| «enough» | enough for now | a "can wait" tag replaces the VTP chip | = |

b12 (exam pin) SAY: "On the exam: the VLAN database holds a switch's VLANs, in vlan dot dat on a Cisco switch. VLAN one can't be deleted, and deleting a VLAN leaves its ports inactive until it's recreated."
- pin `{ type: 'exam' }`; the card shows the narration minus "On the exam:".
- Motion: b0 the audit card, one row per named item; b1 the file chips; b2 the reload, the lost port line and the first
  tick; b3–b6 the VlanLine on the whole frame; b7–b9 the delete and restore with a visible gateway; b10 the what-if; b11 the
  VTP sketch. Longest quiet ≤ 12 words.
- Phone: the AuditCard only in b0–b2 (y 304–520); the VlanLine as two rows (b3–b6); LabPC + NewBldg + the CmdCard in y
  130–520 (b7–b10); the VTP sketch at y 106–200 (b11).

### 8 · tag — Inside the 802.1Q tag (`dot1q-tag`, new; BldgMap `stick-top`, FrameBar, BitCells, TagFrame, SwitchPair)
Set from frame 1: BldgMap `stick-top` (2.1's compact form: desktop NewBldg (300, 100), BldgSW (300, 230), StaffPC /
ExamPC / LabPC at x 520 / 680 / 840, y 230 with names and their VLAN tags; the access cables as stacked elbows), the
trunk drawn plain. Phone: stick-top phone geometry (NewBldg (150, 110), BldgSW (150, 250), PCs at x 260 / 360 / 460, y
250, names y 288, VLAN tags y 310).
**Stage plan (v2, motion M1 / M2 / phone M3):** b0–b1 the map + the bar under it; **b2 «fields»** the map goes to 0 and
the FrameBar rises to the top with a **32-cell ruler reused from chapter 1.7 (np-1-7 `BitCells`, mode `row32` desktop,
two rows of 16 on phones)** under it, so "sixteen, three, one, twelve" are real countable cells; **b7 «Now»** the bar and
ruler go to 0, THEN the map returns; **b9 «switches»** the map goes to 0 and the SwitchPair draws at ITS standard
geometry (the same place native and hopping use); **b10 «number»** the pair goes to 0 and the FrameBar returns centered.
Geometry with the ruler (desktop): "802.1Q" title (60, 116) and "not to scale" end-anchored (900, 116) (the BAR's cells
aren't to scale; the ruler IS); bar y 130–178, byte counts y 200; two zoom lines from the tag cell's corners to the
ruler's ends; ruler cells x 120–840 (22.5 a cell), y 250–282; bracket names y 312 (DEI's name ABOVE the row at y 238, so it
never meets PCP's), values y 340 (mono 19) except DEI's value at y 364, "voice: 5" end-anchored (500, 388); **the
spelled-out names (v2.2, motion N1) live in ONE caption lane at y 420, x 120–580, retyped per field** ("TPID = tag protocol
identifier" → "PCP = priority code point" → "DEI = drop eligible indicator" → "VID = VLAN ID"), never as subs under or over
a name; b4–b5's chips stacked under VID at x 600–840, y 400 / 428 / 456 / 484 (right of the caption lane); b6's sum line
centered at y 420 (the caption lane and b5's chips are gone by then). Phone: title (24, 86), "not to scale" end-anchored
(516, 86); bar y 100–144, bytes y 166; ruler row 1 = the 16 TPID cells (y 220–250, name + value at y 278), row 2 = PCP 3
+ DEI 1 + VID 12 (y 320–350; names y 378, values y 404); PCP's value start-anchored at x 24, "CoS 0–7" only (phone N3:
"(QoS)" is spoken); DEI's name "DEI · 1 bit" and value start-anchored at (150, 404) / (150, 430) with a 6-unit leader to
cell 20 (its "1 bit" bracket moves onto that name line, so it never touches PCP's "3 bits"); the spelled-out names dropped
on phones (spoken); "voice: 5" in the top lane (2.5 s); b4–b5's chips y 470–580 full width; b6's sum y 610. CHECK at
build: BitCells' `geo` accepts x0 120 / x1 840 and a bracket label above the row (DEI) while the others sit below.

b0 SAY: "This is the slowest part of today's class, so we'll take it one field at a time. When VLANs have to cross a cable, to another switch or up to a router like NewBldg, that one cable carries many VLANs. Each end of it is a trunk port, and the receiving end has to know which VLAN each frame belongs to."
| cue | said | desktop | phone |
|---|---|---|---|
| «slowest→slow0» | the slowest part | top-lane chip "slow part: the tag" | top lane |
| «field» | one field at a time | the chip pulses | = |
| «cross» | cross a cable | the trunk pulses | = |
| «router» | up to a router | NewBldg glows | = |
| «many» | many VLANs | three small chips "10", "20", "30" ride up the trunk (0.3 s apart) | = |
| «trunk» | a trunk port | tags "trunk · G0/0" end-anchored (288, 150) and "trunk · Gi0/1" end-anchored (288, 200), LEFT of the trunk (v2, motion M14: right of it are the elbow risers) | "G0/0" (138, 156), "Gi0/1" (138, 226), end-anchored |
| «know» | has to know which VLAN | a "?" pill (amber) at NewBldg's end of the trunk | = |

b1 SAY: "Last class you saw the answer: a tag. Today we open it up. The standard is eight oh two dot one Q. As a frame leaves on a trunk, the switch inserts a four-byte tag into the Ethernet header, right after the source MAC address."
| cue | said | desktop | phone |
|---|---|---|---|
| «answer» | last class you saw the answer | the "?" pill pulses | = |
| «tag» | a tag | the "?" becomes a TagFrame chip (frame + tag cell "tag") parked start-anchored right of NewBldg's name (440, 96), with a short leader to the trunk | the "G0/0" / "Gi0/1" tags leave (phone N16: b1 doesn't use them); the chip parks left of the trunk, x 24–138, y 170–200, two lines ("frame" over "+ tag") |
| «open» | we open it up | the FrameBar draws without a tag in the band under the map (desktop y 360–408): Dst MAC · Src MAC · Type · Data · FCS | bar y 400–444, short labels |
| «standard» | 802.1Q | a title "802.1Q" types above the bar (desktop (60, 346)) | (24, 386) |
| «Q» | dot one Q | the title's "Q" glows | = |
| «trunk» | as a frame leaves on a trunk | the parked TagFrame chip pulses | = |
| «inserts» | inserts the tag | the bar splits after Src MAC and the tag cell slides in from above (tagSlide, 0.6 s, sfx pop) | = |
| «four-byte» | four bytes | "4 bytes" under the tag cell | "4" |
| «source» | after the source MAC | the Src MAC cell glows | = |

b2 SAY: "Inside those four bytes are four fields. First, sixteen bits called the TPID, the tag protocol identifier, and for this tag it's always the hex value eight one zero zero. It sits exactly where the type field used to be, and it says: a VLAN tag follows."
| cue | said | desktop | phone |
|---|---|---|---|
| «fields» | four fields | the map and the parked chip go to 0; the FrameBar rises to y 130–178 (0.5 s, the one mover); the ruler's 32 empty cells drop under it with the two zoom lines from the tag cell | the map → 0; bar y 100–144; ruler two rows of 16 |
| «sixteen» | 16 bits | cells 1–16 glow and their bracket draws "16 bits" | row 1 |
| «TPID» | the TPID | bracket name "TPID" (y 312) | (y 278) |
| «identifier» | tag protocol identifier | the caption lane (x 120–580, y 420) types "TPID = tag protocol identifier" (19 / 700) (beginner S1 / lead 4: spelled out; motion N1: never under the name, where the values are) | dropped on phones (the name stays) |
| «hex» | 0x8100 | value "0x8100" (y 340); the 16 cells type the bits 1000 0001 0000 0000 left to right | value beside the name |
| «type» | where the type field was | a dashed outline (typeGhost) on the bar where Type used to start, with a leader to the TPID bracket | = |
| «follows» | a VLAN tag follows | the TPID bracket glows | = |

b3 SAY: "Next, three bits called the PCP, the priority code point. The number in it is the class of service, or CoS, from zero to seven, and QoS uses it. Phones usually set it to five. Then one bit, the DEI, the drop eligible indicator, marking frames that may be dropped first when a link is congested."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | 3 bits | cells 17–19 glow; bracket "3 bits" | row 2 |
| «PCP» | the PCP | name "PCP" | = |
| «point» | priority code point | the caption lane retypes "PCP = priority code point" | dropped |
| «CoS» | its number = the CoS | value "CoS 0–7" (lead 4: one name per thing, the PCP field holds the CoS value) | "CoS 0–7" start-anchored (24, 404) (phone N3) |
| «QoS→qos3» | QoS uses it | the value gains "(QoS)" | the value pulses ("(QoS)" is spoken, not drawn: phone N3) |
| «five» | phones set 5 | a note "voice: 5" end-anchored (500, 388) (motion N1) | top lane "voice: CoS 5", 2.5 s |
| «one» | one bit | cell 20 glows; bracket "1 bit" | cell 20 glows; "1 bit" waits for DEI's name line |
| «DEI» | the DEI | name "DEI" ABOVE the row (y 238, x ≈ 540–578, clear of the zoom line) | name "DEI · 1 bit" start-anchored (150, 404), 6-unit leader to cell 20 |
| «indicator» | drop eligible indicator | the caption lane retypes "DEI = drop eligible indicator" (motion N1: no sub above DEI, where the zoom line runs) | dropped |
| «dropped» | dropped first | value "drop first" (y 364, under the cell; motion N1: off PCP's value line) | "drop 1st" start-anchored (150, 430) |

b4 SAY: "And the last twelve bits hold the field that matters most, the VLAN identifier, or VID. Twelve bits for the VLAN number. Before I tell you, think about it: how many VLAN numbers can twelve bits count?"
| cue | said | desktop | phone |
|---|---|---|---|
| «twelve» | 12 bits | cells 21–32 glow; bracket "12 bits" | = |
| «VID» | the VID | name "VID"; the caption lane retypes "VID = VLAN ID" | "VID" |
| «number» | the VLAN number | value "VLAN number" | = |
| «think» | think about it | the 12 cells pulse left to right (BitCells `pulse`) | = |
| «count» | how many can 12 bits count? | chip "2¹² = ?" at (600, 400) (amber "?") | (24, 470) |
- predict G1: `{ id: 'g1-vid', q: 'How many VLAN numbers can twelve bits count?', options: ['4,094 usable (4,096 values)', '1,005', '256', '12'], answer: 0, reveal: '2¹² = 4,096; 0 and 4,095 are reserved, so 1–4,094.' }`

b5 SAY: "Two to the twelfth is four thousand ninety-six values. Zero and four thousand ninety-five are reserved, so usable VLANs run from one to four thousand ninety-four. If you reached straight for powers of two, that's exactly the habit chapter one point seven built."
| cue | said | desktop | phone |
|---|---|---|---|
| «twelfth» | 2¹² = 4,096 | the chip retypes "2¹² = 4,096" | = |
| «Zero» | 0 reserved | chip 2 "0 ✕" (neutral) at y 428 | y 500 |
| «ninety-five» | 4,095 reserved | it gains " · 4,095 ✕" | = |
| «usable» | 1 to 4,094 | chip 3 "usable: 1–4,094 ✓" at y 456 | y 530 |
| «reached» | if you reached | chip 3 pulses | = |
| «powers» | powers of two | a praise tag "powers of two · 1.7 ✓" at y 484 | y 560 |
| «built» | the habit 1.7 built | the tag pulses | = |

b6 SAY: "Here's how I keep the four fields straight: sixteen, three, one, twelve. Add them up and you get thirty-two bits, the four bytes. On the job, the one you'll read most is the last twelve, the VLAN number."
| cue | said | desktop | phone |
|---|---|---|---|
| «straight» | keep the fields straight | b5's chips and the caption lane fade; a top-lane chip "16 · 3 · 1 · 12" types | top lane (the "voice" chip is long gone) |
| «sixteen» | sixteen | the TPID bracket glows | = |
| «three» | three | the PCP bracket glows | = |
| «one» | one | the DEI bracket glows | = |
| «twelve» | twelve | the VID bracket glows | = |
| «thirty-two» | 32 bits = 4 bytes | a sum line centered at y 420: "16 + 3 + 1 + 12 = 32 bits = 4 bytes" (the ruler's 32 cells pulse once) | y 610 |
| «job» | the one you'll read most | a ring round the VID bracket; the top-lane chip retypes "read most: the VID" | = |
| «number» | the VLAN number | the "VID" name pulses | = |

b7 SAY: "Now follow one frame. ExamPC sends an ordinary frame into Fast Ethernet zero slash two, its access port in VLAN twenty. The switch has to send it up the trunk to NewBldg, so it adds the tag, with VID twenty."
| cue | said | desktop | phone |
|---|---|---|---|
| «Now» | now follow one frame | the FrameBar, ruler and sum go to 0, THEN the stick-top map returns (0.4 s each; the old picture is at 0 before the new one draws) | = |
| «sends→sends7» | ExamPC sends a frame | a plain frame chip appears at ExamPC | = |
| «ordinary» | an ordinary frame | the chip glows | = |
| «Ethernet» | Fa0/2 | a tag "Fa0/2 · access" types under ExamPC's name at (680, 298) (motion S7: stick-top draws no port tags) | (360, 334), the VLAN row's glow dropped there |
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

b9 SAY: "Between two switches it works the same way. In Lab thirty you'll add the imaging room's switch: a frame from LabPC crosses tagged VID thirty, and the far switch removes the tag and delivers it only to its VLAN thirty port, ImagingPC. Ordinary end devices, like PCs, never see a tag."
| cue | said | desktop | phone |
|---|---|---|---|
| «switches» | two switches | the stick-top map goes to 0, then the SwitchPair (links 1) draws at its standard geometry: BldgSW (260, 210), BldgSW2 (700, 210), LabPC (180, 370), ImagingPC (700, 370), names under the PCs (v2, motion M2: one BldgSW and one LabPC on screen, never two) | BldgSW (130, 180), BldgSW2 (410, 180), LabPC (80, 330), ImagingPC (410, 330), names y 370 |
| «thirty» | Lab 30 | labTag "Lab 30 · imaging room" over BldgSW2 (desktop (700, 150)) | end-anchored (516, 120) |
| «crosses» | crosses tagged VID 30 | a TagFrame "VID 30" leaves LabPC, crosses the pair's trunk (0.8 s) | = |
| «removes» | the far switch removes the tag | the tag cell drops off at BldgSW2 (amber flash, 0.4 s) | = |
| «ImagingPC» | delivers to ImagingPC | the plain chip reaches ImagingPC ✓ | = |
| «never» | ordinary end devices never see a tag | a "no tag" label on the chip at ImagingPC (SME S1: "ordinary… like PCs", because the phone later tags its own frames) | = |

b10 SAY: "One more number. A full-size Ethernet frame is one thousand five hundred eighteen bytes: fourteen of header, up to one thousand five hundred of data, and four of error check at the end. The tag adds four, so a full-size tagged frame is one thousand five hundred twenty-two. Switches allow for that automatically."
| cue | said | desktop | phone |
|---|---|---|---|
| «number» | one more number | the SwitchPair goes to 0; the FrameBar returns centered (no tag, no ruler; desktop y 200–248) with `sizes` on | y 200–244 |
| «eighteen» | 1,518 bytes | the size line's total "= 1,518 bytes" types (desktop y 300) | line 1 (y 300) |
| «fourteen» | 14 of header | "14" with a bracket under Dst + Src + Type | = |
| «data» | up to 1,500 of data | "≤ 1,500" under Data | = |
| «check» | 4 of error check | "4 (FCS)" under FCS | = |
| «adds» | the tag adds 4 | the "14" bracket splits around the gap (12 under Dst + Src, 2 under Type) as the tag cell slides in again with "+ 4" (phone S5: the bracket never spans the tag) | = |
| «twenty-two» | 1,522 | line 2 "tagged: 1,522 bytes" (desktop y 330) | line 2 (y 328) |
| «automatically» | switches allow for it | ✓ after 1,522 | = |

b11 (exam pin) SAY: "On the exam: an eight oh two dot one Q tag is four bytes. It holds the TPID, a three-bit priority, a drop bit, and a twelve-bit VLAN ID, for VLANs one to four thousand ninety-four."
- pin `{ type: 'exam' }`.
- Motion: b0 the check-in chip, the trunk and chips; b1 the bar and the slide; b2–b4 the ruler, one bracket per field, the
  TPID's bits typed; b5 the arithmetic chips; b6 the memory aid on the brackets; b7–b8 the frame's trip on the returned
  map; b9 the pair; b10 the sizes. Longest quiet ≤ 12 words.
- Phone: stick-top in y 60–330 (b0–b1, b7–b8); from b2 to b6 the frame belongs to the bar and the two-row ruler; the pair
  (b9) at y 130–400; the sizes on two lines (b10).

### 9 · trunk-config — Configuring trunks (`trunk-config`, new; BldgMap `mini`, CmdCard, LabStrip)
Set from frame 1: BldgMap `mini` (2.1's compact form with BOTH routers: desktop NewBldg (300, 100), BldgR2 (660, 100),
BldgSW (480, 190), StaffPC (150, 250); trunks `trunk` (Gi0/1) and `trunk2` (Gi0/2) drawn), names on. **v2 (motion S9):**
every card in this scene sits at desktop x 40–920, y 312–432 (the whole width, so the vendor card's two columns fit and
the right half isn't left empty; 20 units below StaffPC's name); the LabStrip at y 452. Phone: `mini` phone geometry
(NewBldg (150, 100), BldgR2 (400, 100), BldgSW (270, 190), StaffPC (90, 280)); every card at y 340–540 (phone S6); the
LabStrip at y 576.

b0 SAY: "On BldgSW, configuring a trunk is one line on the port: switchport mode trunk. A switch like CoreSW, which you'll meet later today, also speaks Cisco's older trunk format, ISL, so it needs one more line first, to pick the standard tag; the screen shows it. By default, a trunk carries every VLAN, and Dana's list says both of BldgSW's trunks do exactly that."
| cue | said | desktop | phone |
|---|---|---|---|
| «configuring» | configuring a trunk | the CmdCard draws (x 40–920, y 312–432) | x 24–516, y 340–540 |
| «port» | one line on the port | line 1 types "switchport mode trunk" | = |
| «CoreSW» | a switch like CoreSW | a note frame under line 1 types "on a 3560 like CoreSW, first:" (19 / 700) | "3560 / CoreSW first:" |
| «format» | Cisco's older trunk format | the note gains "(it also speaks an older format)" | the note line pulses (the phrase is spoken, not drawn) |
| «ISL» | ISL | the note's last words retype "(it also speaks ISL)" (v2.2, SME: the real reason; size has nothing to do with it) | a small "also ISL" tag beside the note's first line |
| «line#2→line0b» | one more line first | the note's line 2 types "switchport trunk encapsulation dot1q" (SME S6 / lead 5: Lab 33 types it on CoreSW) | two lines, the full command: "switchport trunk" / "encapsulation dot1q" (v2.2, SME) |
| «standard» | to pick the standard tag | "dot1q" glows with a small "= 802.1Q" tag | = |
| «screen→screen0» | the screen shows it | the note glows | = |
| «every» | carries every VLAN | small chips "1 … 1005" stream up both trunks (1.0 s) | = |
| «list» | on Dana's list | top-lane chip "Audit item 3: trunks carry every VLAN" | top lane "Item 3: trunks carry all" |
| «both» | both trunks | the two trunks glow | = |

b1 SAY: "BldgSW has two trunks: G zero slash one, up to NewBldg, and G zero slash two, up to BldgR2, the standby router for the staff gateway. Show interfaces trunk lists both, allowing VLANs one to one thousand five. A real switch shows one to four thousand ninety-four."
| cue | said | desktop | phone |
|---|---|---|---|
| «two» | two trunks | both trunks pulse; the note fades (it held the 3560 lines) | = |
| «NewBldg» | Gi0/1 to NewBldg | tag "Gi0/1" on the trunk near BldgSW | = |
| «BldgR2» | Gi0/2 to BldgR2 | tag "Gi0/2" on trunk2 | = |
| «standby» | standby for the staff gateway | tag under BldgR2 "standby · VLAN 10" | two lines "standby" / "VLAN 10 only" centered (452, 164) / (452, 188) (phone S6: clear of trunk2) |
| «lists» | show interfaces trunk | the CmdCard retypes "BldgSW# show interfaces trunk" + "Gi0/1  allowed 1-1005" / "Gi0/2  allowed 1-1005" | = |
| «five» | 1 to 1005 | both "1-1005" glow | = |
| «real» | a real switch: 1–4094 | a note inside the card's last line "(1-4094 on a real switch)" | = |

b2 SAY: "Why does that matter? BldgR2 only stands in for the VLAN ten gateway. Yet ExamPC's broadcast from earlier climbed this cable too, like every broadcast from VLANs twenty and thirty, for nothing. And every extra VLAN on a link is one more path for an attacker."
| cue | said | desktop | phone |
|---|---|---|---|
| «matter» | why it matters | Gi0/2 glows | = |
| «ten» | only VLAN 10 | BldgR2's "VLAN 10" tag glows | = |
| «ExamPC's» | ExamPC's broadcast from earlier | a "20 · broadcast" chip runs up trunk2 to BldgR2 (0.8 s) (v2, SME M3 / lead 5: the callback to vlans b3's "here") | = |
| «broadcast#2→bc2» | every broadcast from 20 and 30 | a "30" chip follows it | = |
| «nothing» | for nothing | neutral ✕ on both chips at BldgR2 | = |
| «extra» | every extra VLAN | trunk2 glows (amber) | = |
| «attacker» | a path for an attacker | an amber tag "extra path" on trunk2 | = |

b3 SAY: "So list only the VLANs each trunk needs, with switchport trunk allowed vlan. On G zero slash one, VLANs ten, twenty, thirty, and ninety-nine for management. On G zero slash two, VLAN ten alone. That's step four of Lab twenty-nine. Trunks, done: two of five."
| cue | said | desktop | phone |
|---|---|---|---|
| «list» | list only what it needs | the CmdCard's old lines fade | = |
| «allowed» | switchport trunk allowed vlan | the card types "switchport trunk allowed vlan" (beginner S2: the command is said before "that command" in b4) | "sw trunk allowed vlan" |
| «one» | on Gi0/1 | the line becomes "interface Gi0/1" / "switchport trunk allowed vlan 10,20,30" | "Gi0/1: sw trunk allowed vlan 10,20,30" |
| «management» | and 99 for management | line 2 gains ",99"; the "99" glows | "sw trunk allowed vlan 10,20,30,99" (33 characters, the real IOS abbreviation, phone S6) |
| «alone» | Gi0/2: VLAN 10 alone | lines 3–4 "interface Gi0/2" / "switchport trunk allowed vlan 10"; the 20 / 30 chips now stop at BldgSW (neutral ✕) | "Gi0/2: sw trunk allowed vlan 10" |
| «four» | step 4 of Lab 29 | LabStrip "Lab 29 · step 4 · trim both trunks" (band y 452) | band y 576 |
| «done» | trunks, done: 2 of 5 | top-lane chip "✓ 2 of 5 · trunks trimmed" (pop) | top lane |

b4 SAY: "Here's a trap from the job. That command replaces the whole list, which is what you wanted a moment ago. Picture a trunk carrying VLANs ten and twenty, and someone types allowed vlan seventy to add a printer VLAN. Ten and twenty are gone. To add one, there's a keyword: add."
| cue | said | desktop | phone |
|---|---|---|---|
| «trap» | a trap from the job | the LabStrip leaves; an amber dashed what-if card frame replaces the CmdCard | = |
| «replaces» | replaces the whole list | the card's frame pulses | = |
| «wanted» | what you wanted a moment ago | a ghost of b3's "10,20,30,99" line flashes once (teacher S6: the bridge) | = |
| «Picture» | picture a trunk with 10 and 20 | the card's first line types "trunk allowed: 10,20" | = |
| «seventy» | allowed vlan 70 | line 2 types "switchport trunk allowed vlan 70" | "sw trunk allowed vlan 70" |
| «gone» | 10 and 20 are gone | line 1's "10,20" strikes and retypes "70" (amber) | = |
| «keyword» | the keyword add | line 3 "switchport trunk allowed vlan add 70" + "→ 10,20,70 ✓" | "sw trunk allowed vlan add 70 ✓" |

b5 SAY: "Other vendors describe the same thing differently. An access port in VLAN ten is an untagged member of VLAN ten. A trunk carrying ten, twenty and thirty is a tagged member of all three."
| cue | said | desktop | phone |
|---|---|---|---|
| «vendors» | other vendors | the what-if card fades; a two-column card "Cisco · other vendors" (x 40–920, columns at x 60 / 500) | = (two lines per row) |
| «access» | an access port in VLAN 10 | row 1 left cell "access port, VLAN 10" | = |
| «untagged» | untagged member | row 1 right cell "untagged member of 10" | = |
| «trunk» | a trunk carrying 10, 20, 30 | row 2 left cell "trunk: 10, 20, 30" | = |
| «tagged» | tagged member | row 2 right cell "tagged member of all three" | = |

b6 SAY: "Last, how a port becomes a trunk. Cisco switches can negotiate trunks with a protocol called DTP. Convenient, but risky: a laptop pretending to be a switch, which is called switch spoofing, could talk a desk port into a trunk and see every VLAN. So set every port to access or trunk yourself, and turn negotiation off; on a trunk, that's switchport nonegotiate."
| cue | said | desktop | phone |
|---|---|---|---|
| «becomes» | how a port becomes a trunk | the vendor card fades; a spare BldgSW port glows | = |
| «negotiate» | negotiate trunks | a two-way arrow chip "negotiate?" by the spare port | = |
| «DTP» | DTP | the chip reads "DTP" | = |
| «laptop» | a laptop pretending | a ghost laptop (amber dashed) on the spare port (desktop (620, 250)) | (420, 270) |
| «spoofing» | switch spoofing | a tag "switch spoofing" under the laptop (SME optional: the exam's term) | = |
| «talk» | talk a desk port into a trunk | the laptop's link turns thick (a trunk, amber) | = |
| «every» | see every VLAN | VLAN chips "10", "20", "30", "99" flow toward it (0.8 s) | = |
| «yourself» | set it yourself | a CmdCard "switchport mode access" (line 1) | = |
| «off» | negotiation off | the chips stop, the laptop fades; line 1 gains "→ negotiation off" | = |
| «nonegotiate» | on a trunk: switchport nonegotiate | line 2 "trunks: switchport nonegotiate" (32 characters, fits the phone) (SME S2 / lead 5) | = |

b7 SAY: "One more item from Dana's list, the desk ports, and it's the last step of Lab twenty-nine: check a desk port's switchport details for the words negotiation of trunking, off. Setting mode access is what turns it off. The desk ports, done: three of five."
| cue | said | desktop | phone |
|---|---|---|---|
| «item» | one more item, the desk ports | top-lane chip "Audit item 5: desk ports" | top lane "Item 5: desk ports" |
| «ports→ports7» | the desk ports | StaffPC's access port glows | = |
| «step→step7» | the last step of Lab 29 | the chip gains "· Lab 29's last step" | the chip retypes "Item 5 · Lab 29's last step" |
| «details» | switchport details | the CmdCard retypes "show interfaces Fa0/1 switchport" + "Administrative Mode: static access" / "Negotiation of Trunking: Off" | = (the real IOS lines: 34 and 28 characters fit; SME S3, phone M7) |
| «trunking» | negotiation of trunking, off | line 2 glows | = |
| «access» | mode access turns it off | line 1 glows | = |
| «done» | the desk ports, done: 3 of 5 | top-lane chip "✓ 3 of 5 · desk ports checked" (pop) | top lane |
- Motion: b0 the card, the 3560 note, the streaming chips; b1 the tags and output; b2 the callback broadcasts; b3 the trim;
  b4 the what-if; b5 the vendor card; b6 the DTP laptop and the two commands; b7 the check. Longest quiet ≤ 12 words.
- Phone: `mini` in y 60–320; cards in y 340–540, one at a time; the LabStrip y 576 (b3); audit ticks as top-lane chips
  with the count.

### 10 · native — The native VLAN (`native-vlan`, new; SwitchPair)
Set from frame 1: SwitchPair (links 1: BldgSW and BldgSW2 joined on Fa0/23, LabPC under BldgSW, ImagingPC under BldgSW2,
names; no end tags, no hulls, no labTag) at its standard geometry. **Label lanes (v2, motion M13 / phone M1):** desktop end
tags ABOVE the trunk at 18% / 82% (y 180, "native 1" / "native 999" ≈ 140 wide each, x ≈ 304–447 and 514–657); the label
"native VLAN" BELOW the trunk, centered (480, 236); the VLAN 999 hull on BldgSW's side x 290–410, y 248–312 and the VLAN 1
hull on BldgSW2's side x 760–910, y 248–312 holding a small "spare port" tag (the untagged frame's source; BldgSW2 has no
VLAN 1 device in Lab 30, only unused ports), clear of ImagingPC's vertical cable at x 700; NO join bracket on desktop
(v2.2, motion N5: its leg would climb through the end tag and the trunk; the join is drawn by both hulls turning amber and
the "native VLAN" label retyping); the labTag "Lab 30 · imaging room" at (700, 150). Phone: switch names at y 222 (under the
icons, above the hulls); end tags show the NUMBER only, "1" / "999" (≈ 60 wide), centered (216, 158) / (324, 158);
"native VLAN" centered under the trunk (270, 206); hulls y 240–296 (VLAN 999 x 150–262, VLAN 1 x 278–390) holding ONLY
their label (y 262) and a landing chip (y 286) (phone N1: the "spare port" tag is desktop only; on phones the untagged
chip starts at BldgSW2's port, and b1's "no tag needed" + ✓ go to the lower band at (270, 470)); the join is an arc UNDER
the hulls (y 302–312) with "1 = 999?" centered at (270, 332) (phone N2); the labTag end-anchored (516, 120). The band (desktop y 440–516, phone y 432–640) is empty.

b0 SAY: "One VLAN on every trunk is special: its frames cross without a tag. That's the native VLAN, and unless you change it, it's VLAN one. Any frame that arrives on a trunk with no tag is treated as part of it."
| cue | said | desktop | phone |
|---|---|---|---|
| «special» | one VLAN is special | the trunk glows | = |
| «without» | cross without a tag | an untagged frame chip "no tag" crosses BldgSW → BldgSW2 (0.8 s) | = |
| «native» | the native VLAN | the label "native VLAN" under the trunk | = |
| «one» | VLAN 1 by default | end tags "native 1" type at both ends | "1" / "1" |
| «arrives» | arrives with no tag | a second untagged chip arrives at BldgSW2 | = |
| «part» | treated as part of it | it drops into the dashed "VLAN 1" hull on BldgSW2's side | = |

b1 SAY: "Why have it at all? So devices that don't understand tags still work across a trunk, and because some of the switches' own messages travel in it, like CDP, Cisco's discovery protocol from chapter one point six, and DTP."
| cue | said | desktop | phone |
|---|---|---|---|
| «understand» | devices that don't understand tags | the hull's untagged chip gains a "no tag needed" label | the label in the lower band at (270, 470) (phone N1) |
| «work» | still work | a ✓ on it | the ✓ after that label |
| «messages» | the switches' own messages | two small chips cross untagged, BldgSW2 → BldgSW (0.3 s apart) | = |
| «CDP» | CDP | chip 1 reads "CDP" | = |
| «discovery» | Cisco's discovery protocol | chip 1 gains "· discovery" (teacher S5: the gloss arrives with the first use) | = |
| «DTP» | and DTP | chip 2 reads "DTP" | = |

b2 SAY: "Rule one: both ends must match. This pair is the one you'll build in Lab thirty: BldgSW, and the imaging room's switch, BldgSW2. Say BldgSW's end uses native VLAN nine ninety-nine, and someone sets BldgSW2's end back to VLAN one. Untagged traffic from VLAN one on BldgSW2 crosses the trunk. Where does it land?"
| cue | said | desktop | phone |
|---|---|---|---|
| «Rule» | rule one: match | top-lane chip "Rule 1: both ends match" | top lane |
| «match» | both ends must match | both end tags glow | = |
| «thirty» | Lab 30 | the labTag "Lab 30 · imaging room" | = |
| «BldgSW2» | the imaging room's switch | BldgSW2 glows | = |
| «ninety-nine» | BldgSW uses 999 | BldgSW's end tag retypes "native 999" | "999" |
| «back» | BldgSW2 set back to 1 | BldgSW2's end tag "native 1" turns amber (this changes) | "1" amber |
| «crosses» | untagged VLAN 1 traffic crosses | an untagged chip leaves the VLAN 1 hull's "spare port" and crosses (0.8 s) | the chip starts at BldgSW2's port (phone N1) and crosses |
| «land» | where does it land? | a "?" pill at BldgSW's end | = |
- predict G2: `{ id: 'g2-native', q: 'BldgSW: native 999. BldgSW2: native 1. Untagged traffic from VLAN 1 on BldgSW2 crosses. Where does it land on BldgSW?', options: ['In VLAN 999 on BldgSW', 'In VLAN 1 on BldgSW', 'It is dropped', 'It is tagged 999'], answer: 0, reveal: 'BldgSW files any untagged frame under its own native VLAN: 999. Two VLANs, silently joined.' }`

b3 SAY: "In VLAN nine ninety-nine. BldgSW sees no tag, so it files the frame under its own native VLAN. Two separate VLANs, silently joined into one. If you followed the frame to the far end and asked which native VLAN that switch uses, that's exactly how to think about trunks."
| cue | said | desktop | phone |
|---|---|---|---|
| «ninety-nine» | in VLAN 999 | the chip drops into the dashed "VLAN 999" hull on BldgSW's side; the "?" leaves | = |
| «tag» | sees no tag | the chip's "no tag" label glows | = |
| «own» | its own native VLAN | BldgSW's end tag glows | = |
| «joined» | two VLANs, joined | both hulls turn amber and pulse together, and the "native VLAN" label under the trunk (480, 236) retypes amber "VLAN 1 = VLAN 999?" (≈ 385–575, clear of the hull tops at y 248) (v2.2, motion N5: no bracket) | an amber arc under the hulls (y 302–312) with "1 = 999?" centered (270, 332) (phone N2) |
| «followed» | follow the frame to the far end | the chip's path replays faintly along the trunk (0.6 s) | = |
| «far→far3» | to the far end | BldgSW's end of the trunk glows | = |
| «uses» | which native VLAN that switch uses | a praise tag "the far end's native VLAN ✓" (top lane) (beginner S5) | top lane |

b4 SAY: "Cisco switches catch this for you. CDP messages carry each side's native VLAN, so both switches log a native VLAN mismatch, and spanning tree may even block the link. You'll trigger that message yourself in Lab thirty, after next class, and then fix it."
| cue | said | desktop | phone |
|---|---|---|---|
| «catch» | switches catch it | both switches glow | = |
| «CDP» | CDP carries the native VLAN | a CDP chip crosses carrying "native 1" (0.8 s) | = |
| «log» | both log it | an empty log card frame draws in the band (x 40–920, y 440–516) | lower band y 540–620 |
| «mismatch» | a native VLAN mismatch | the log types on two lines (mono 19): "BldgSW2# %CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered" / "on FastEthernet0/23 (1), with BldgSW FastEthernet0/23 (999)" (v2, motion M13 c / SME S9: two lines, labeled as BldgSW2's console) | "BldgSW2: %CDP-4-NATIVE_VLAN_MISMATCH" / "Fa0/23 (1), BldgSW Fa0/23 (999)" |
| «block» | spanning tree may block it | a small neutral "STP may block" tag on the trunk's right half (SME S8: Lab 30 step 6 says so) | = |
| «trigger» | you'll trigger it in Lab 30 | the labTag retypes "Lab 30 · step 6" | = |
| «fix» | then fix it | BldgSW2's end tag retypes "native 999" ✓; the label returns to "native VLAN" and the hulls to neutral | "999 ✓"; the arc fades |

b5 SAY: "For the exam, remember it this way. With a native mismatch, untagged frames aren't dropped, and they aren't tagged. They're delivered, into the wrong VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «remember» | remember it this way | the log card fades; three empty chips in the band (x 80 / 380 / 680, y 476) | lower band, three rows y 470 / 510 / 550 |
| «dropped» | not dropped | chip 1 "dropped?" with a neutral ✕ | = |
| «tagged» | not tagged | chip 2 "tagged?" ✕ | = |
| «wrong» | delivered into the wrong VLAN | chip 3 "delivered, wrong VLAN" (amber) | = |
- Motion: b0 untagged frames and the tags; b1 the control messages; b2 the mismatch set-up and the crossing; b3 the join;
  b4 the CDP chip and the log; b5 three chips. Longest quiet ≤ 12 words.

### 11 · hopping — VLAN hopping (`vlan-hop`, new; SwitchPair, DoubleTagFrame, BldgMap `mini`, LabStrip)
Set from frame 1: SwitchPair as native left it (both end tags "native 999"; no hulls); the labTag "Lab 30 · step 6" goes to
0 in the dissolve on both layouts (v2.2, phone N13: hopping is a what-if, not Lab 30, and on phones the tag sat where b5's
hull goes); the Attacker slot empty; the band empty. The attacker frame is the NEW **DoubleTagFrame** (np-2-2.js: TagFrame's drawing COPIED, not edited, with two tag
cells, outer and inner; motion M18). Desktop geometry: the spare-port slot and Attacker at (360, 370) with a VLAN 1 hull
x 300–420, y 330–440 and its label "spare ports · VLAN 1" under the laptop's name (360, 432); the VLAN 30 hull round
ImagingPC x 640–920, y 330–440. Phone (phone M11): Attacker (220, 330); its VLAN 1 hull round the laptop and a label
centered (220, 404) under its name (y 370); VLAN 30 hull x 330–500, y 300–420. b6 changes the stage to Lab 29's own
picture (BldgMap `mini`, motion M11).

b0 SAY: "Rule two: don't leave the native VLAN on VLAN one. Picture both ends still on the default. VLAN one is where every unconfigured port lands, and right now every spare port on BldgSW is in VLAN one."
| cue | said | desktop | phone |
|---|---|---|---|
| «Rule» | rule two | top-lane chip "Rule 2: not VLAN 1" | top lane |
| «Picture» | picture both on the default | the whatIf frame (amber dashed, tag "what if") round the pair; both end tags retype "native 1" | "1" / "1" |
| «unconfigured» | every unconfigured port | the spare-port slot at (360, 370) glows with a dashed outline | (220, 330) |
| «spare» | every spare port on BldgSW | the dashed VLAN 1 hull and its label "spare ports · VLAN 1" | hull + label (220, 404) |

b1 SAY: "So an attacker who plugs into a spare wall jack starts out in the native VLAN. Normal devices never add tags, but attack software can write any bytes it likes, tags included. So the attacker sends a frame with two tags: an outer tag for VLAN one, and an inner tag for VLAN thirty."
| cue | said | desktop | phone |
|---|---|---|---|
| «attacker» | an attacker | the Attacker laptop appears in the VLAN 1 hull (ghost, amber dashed) | = |
| «native» | in the native VLAN | the hull's label gains "= native" | second line |
| «Normal» | normal devices never tag | LabPC glows with "no tags" | = |
| «software» | attack software can write tags | a small "</>" chip on the laptop | = |
| «included» | tags included | the "</>" chip gains "+ tags" | = |
| «two» | two tags | a DoubleTagFrame at the laptop with two empty tag cells (desktop ≈ 176 wide; phone cells 40 + 40 + body 72 = 152) | = |
| «outer» | outer tag VLAN 1 | the outer cell types "1" | = |
| «inner» | inner tag VLAN 30 | the inner cell types "30" | = |

b2 SAY: "BldgSW sees the outer tag. It matches the trunk's native VLAN, and native frames cross untagged, so the switch strips that tag and sends the frame across the trunk, except the inner tag is still there."
| cue | said | desktop | phone |
|---|---|---|---|
| «outer» | the outer tag | the frame runs to BldgSW (0.6 s); the outer cell glows | = |
| «matches» | matches the native VLAN | a "= native 1" tag beside it | = |
| «untagged» | native frames cross untagged | BldgSW's end tag pulses (beginner S6: why matching means stripping) | = |
| «strips» | strips that tag | the outer cell lifts off and fades (amber flash) | = |
| «trunk» | across the trunk | the frame crosses (0.8 s) | = |
| «inner» | the inner tag is still there | the "30" cell glows amber | = |

b3 SAY: "BldgSW2 reads that inner tag, thirty, and delivers the frame into VLAN thirty, to ImagingPC, where the attacker had no right to be. That's VLAN hopping, by double tagging."
| cue | said | desktop | phone |
|---|---|---|---|
| «reads» | BldgSW2 reads 30 | the frame at BldgSW2; its "30" cell glows | = |
| «delivers» | into VLAN 30, to ImagingPC | the VLAN 30 hull draws round ImagingPC; the frame lands start-anchored right of ImagingPC (x 740–916, y 353–387), never on its icon or name, with a red outline (the fault) | the frame lands under ImagingPC's name, inside the hull |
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
| «both» | both ends | both end tags retype "native 999" | "999" / "999" |
| «unused» | an unused VLAN | a small empty hull "VLAN 999 · no ports" above the trunk (desktop (480, 140)) | (270, 120) (the labTag left at the set) |
| «out» | access ports out of VLAN 1 | a dashed neutral tag "advice: spare ports off VLAN 1" under the VLAN 1 hull (it stays drawn: this is the rule, not what Lab 29 does) | second line under the hull's label |
| «nowhere» | nowhere to start | the laptop's two-tag frame stops at BldgSW with a neutral ✕ (its outer "1" no longer matches the native 999) | = |

b6 SAY: "In Lab twenty-nine you'll do the trunk half for the new building: create VLAN nine ninety-nine with no ports in it, make it the native VLAN on both trunks, and tell the routers too, so both ends of each trunk agree. That's item four, done: four of five."
| cue | said | desktop | phone |
|---|---|---|---|
| «twenty-nine» | Lab 29 | the pair goes to 0, then Lab 29's own picture draws: BldgMap `mini` (NewBldg, BldgR2, BldgSW, both trunks); LabStrip "Lab 29 · step 5 · native VLAN 999" (band y 452) (v2, motion M11 / lead 5: the routers and both trunks are on screen) | LabStrip title "Lab 29 · step 5 · native 999" (band y 576) |
| «half→half6» | the trunk half | both trunks pulse | = |
| «create→create6» | create VLAN 999 | a chip "vlan 999 · NativeUnused" pops start-anchored by BldgSW (desktop (600, 188)) | end-anchored (516, 212) (phone N14) |
| «ports» | no ports in it | the SAME chip becomes a small dashed hull, gaining a second line "no ports" (600, 212) (motion N4: one object, not two 24 units apart) | end-anchored (516, 238) |
| «trunks» | native on both trunks | "999" tags at BldgSW's end of both trunks, above each line: centered (430, 140) on the NewBldg trunk and (530, 140) on the BldgR2 trunk (≈ 50 wide, 10+ units clear of both lines and of the chip at x ≥ 600; motion N4); the strip's sub types "both trunks" | "999" tags (the SwitchPair convention, phone N14); sub "both trunks" |
| «routers» | tell the routers too | "G0/0.999 native" at NewBldg's end (start-anchored (350, 88)) and at BldgR2, start-anchored RIGHT of BldgR2 (710, 96) (≈ 710–870; motion N4: the two tags no longer share x 450–510); the sub gains " + routers' dot1Q 999 native" | "…999 native" above each router; the sub retypes "both trunks + routers' dot1Q 999 native" (40 characters) |
| «agree» | both ends agree | all four tags glow | = |
| «done» | item four, done: 4 of 5 | top-lane chip "✓ 4 of 5 · native VLAN 999" (pop) | top lane |

b7 SAY: "The lab leaves the spare ports in VLAN one; that's safe now, because the native VLAN is nine ninety-nine, but moving them into an unused VLAN and shutting them is good advice for later. Some switches can even tag the native VLAN, so nothing crosses a trunk untagged at all."
| cue | said | desktop | phone |
|---|---|---|---|
| «spare» | the lab leaves spares in VLAN 1 | a tag under BldgSW's name, line 1 (480, 252) "spare ports: still VLAN 1 after the lab" (19 / 700) (SME S4 / phone S8 / lead 5: advice, not what the lab did) | lower band y 470, "spares still VLAN 1" |
| «safe» | that's safe now | line 2 (480, 276) types "✓ safe:" (v2.2, beginner N2: why VLAN 1 is fine here) | line 1 gains " · safe:" |
| «ninety-nine» | because the native VLAN is 999 | line 2 gains " the native VLAN is 999"; the two BldgSW-end "999" tags glow | line 1 gains " native 999" ("spares still VLAN 1 · safe: native 999", 38 characters) |
| «shutting→shut7» | an unused VLAN, shut | line 3 (480, 300) starts typing "unused VLAN + shut" | line 2, y 498 |
| «advice» | good advice for later | line 3 gains "advice:" in front and turns dashed, neutral | = |
| «tag» | tag the native VLAN | an `items` pill "or: tag the native VLAN" at the LabStrip's right end (motion S21) | a lower-band line centered (270, 540), above the strip (motion N7 / phone N14: it doesn't fit beside the strip's title) |
| «untagged» | nothing crosses untagged | the pill glows | the line glows |

b8 (exam pin) SAY: "On the exam: the native VLAN is the one untagged VLAN on a trunk. Both ends must match, and moving it to an unused VLAN stops double-tagging VLAN hopping. Turning DTP off stops a rogue device from forming a trunk."
- pin `{ type: 'exam' }`.
- Motion: b0 the what-if and the spare ports; b1 the attacker and the two tags; b2 the strip; b3 the hop; b4 the one-way
  reply; b5 the fix; b6 Lab 29's routers and trunks; b7 the advice. Longest quiet ≤ 12 words.

### 12 · svi-mgmt — An address for a switch (`svi-mgmt`, new; BldgMap `stick`, CmdCard, AuditCard)
Set from frame 1: BldgMap `stick` WITHOUT BldgR2 on both layouts (o 0, trunk2 off; v2, phone M8 / motion M4: the scene
never mentions it), NewBldg (300, 110), BldgSW (480, 260), PCs y 420 with names and VLAN tags; StaffPC's address
"172.16.40.2" shown. Desktop geometry (motion M4): the SVI box x 548–728, y 226–282 (two lines); the CmdCard x 30–410, y
222–268 (one line, left of the NewBldg → BldgSW trunk, which is at x ≈ 434 there); VLAN 99 drawn as two small dashed
hulls (one round NewBldg's ".233" tag x 340–510, y 96–132; one round the SVI box) joined by a dashed "VLAN 99" line 14
units right of and parallel to the trunk; the ghost layer 3 switch (b6) at (800, 250) with its tag at (800, 292).
Phone: the SVI box x 316–500, y 240–290 ("Vlan99 · Mgmt" / "…40.234"); the CmdCard line at y 560, the scenario at y 600,
the two check slots at y 628 (phone M8); two small VLAN 99 hulls as on desktop; the top lane holds only the audit chip.

b0 SAY: "That's VLANs and trunks done, and we're past the halfway point of today's class. Back to Dana's list: nobody can manage BldgSW remotely. To reach a switch over SSH or SNMP, it needs an IP address, but a layer two switch port doesn't have one. It just moves frames."
| cue | said | desktop | phone |
|---|---|---|---|
| «done» | VLANs and trunks done | a top-lane chip "VLANs + trunks ✓" | top lane |
| «halfway» | past halfway | it retypes "halfway ✓" | = |
| «remotely» | manage it remotely | the chip retypes "Audit item 2: no remote management"; a dashed arc arrow from StaffPC to BldgSW, bowing 30 units left of the access cable, with a "?" | "Item 2: remote management" |
| «SSH» | SSH or SNMP | a chip "SSH · SNMP" on the arc | = |
| «address» | it needs an IP address | a dashed empty address slot where the SVI box will be | = |
| «frames» | it just moves frames | a plain frame chip passes through BldgSW (0.6 s) | = |

b1 SAY: "The answer is an SVI, a switch virtual interface. Think of it as the switch plugging itself into one VLAN, like one more device there. You create it with interface vlan and a number, give it an IP address, and any port that carries that VLAN can reach it."
| cue | said | desktop | phone |
|---|---|---|---|
| «SVI» | an SVI | the slot becomes a dashed box "SVI" | = |
| «itself» | the switch plugs itself into a VLAN | a short dashed lead drops from the SVI box into BldgSW's body, like a cable into a port; a tag "a device in the VLAN" (19 / 700) at (548, 212), ABOVE the box (v2.2, motion N3: under it, the tag sat on the LabPC cable; BldgR2 is hidden, so the space is free) (teacher M1 / lead 2: the mechanism, drawn) | tag in the top lane, 2.5 s |
| «device» | like one more device | the box pulses with a small device glyph inside it | = |
| «number» | interface vlan + number | the box retypes "interface vlan N" | = |
| «address» | give it an IP address | the box gains line 2 "+ IP address" | = |
| «reach» | any port carrying the VLAN reaches it | a frame chip climbs from the trunk port Gi0/1 into BldgSW and stops at the box (0.8 s); the Gi0/1 end glows | = |

b2 SAY: "BldgSW gets its own management VLAN, ninety-nine, using a spare block from chapter one point seven's plan: one seventy-two dot sixteen dot forty dot two thirty-two, slash twenty-nine. NewBldg gets a VLAN ninety-nine subinterface at dot two thirty-three, the gateway, and the switch's SVI takes dot two thirty-four."
| cue | said | desktop | phone |
|---|---|---|---|
| «management» | a management VLAN | the box retypes "Vlan99 · Mgmt" | = |
| «seven's» | 1.7's plan | a top-lane tag "spare block · 1.7 plan" | top lane |
| «twenty-nine» | 172.16.40.232/29 | the tag retypes "172.16.40.232/29 · .232–.239" (mono 19) (motion S12: the range on screen) | "…40.232/29 · .232–.239" |
| «subinterface» | NewBldg's VLAN 99 subinterface | tag "G0/0.99 · .233" beside NewBldg (start-anchored (350, 116)) (teacher S13 / beginner S7: the router side said in class) | (200, 124) |
| «gateway» | .233 is the gateway | the tag glows | = |
| «thirty-four» | the SVI .234 | the box's line 2 "172.16.40.234" | "…40.234" |

b3 SAY: "Why a separate VLAN for it? So only IT devices share a subnet with the switches' management addresses, and a user VLAN's broadcasts and problems never reach them."
| cue | said | desktop | phone |
|---|---|---|---|
| «separate» | a separate VLAN | the two small VLAN 99 hulls draw, joined by the dashed "VLAN 99" line along the trunk | = |
| «IT» | only IT devices | a small "IT only" tag inside the SVI box's hull | = |
| «addresses» | management addresses | NewBldg's ".233" and the SVI's ".234" glow | = |
| «broadcasts» | user broadcasts never reach them | a VLAN 10 broadcast chip from StaffPC stops at BldgSW short of the SVI box with a neutral ✕ | = |

b4 SAY: "Now the line people forget: ip default-gateway, pointing at dot two thirty-three. Why would a switch that doesn't route need a gateway? Because when StaffPC, in a different subnet, pings the switch, the switch has to send its reply somewhere."
| cue | said | desktop | phone |
|---|---|---|---|
| «forget» | the line people forget | b0's arc arrow leaves; the CmdCard draws "ip default-gateway 172.16.40.233" | y 560 |
| «pointing» | pointing at .233 | NewBldg's ".233" tag glows | = |
| «route» | a switch that doesn't route | a tag "layer 2: doesn't route" under the CmdCard (desktop (40, 290)) | top lane |
| «StaffPC» | StaffPC, another subnet | StaffPC glows; its address glows | = |
| «pings» | pings the switch | a ping chip runs StaffPC → BldgSW → up the trunk to NewBldg → back down to the SVI box (1.6 s) | = |
| «reply» | send its reply somewhere | a reply chip leaves the SVI box toward NewBldg (0.6 s) | = |

b5 SAY: "Without that line, the switch can answer only devices in its own slash twenty-nine, and nothing else. That's a classic exam scenario: you can't reach a layer two switch from another subnet. Check two things: the SVI's address, and the default gateway. Remote management, done: five of five, and that's Lab twenty-nine, start to finish."
| cue | said | desktop | phone |
|---|---|---|---|
| «Without» | without that line | the CmdCard's line strikes through (amber: a what-if) | = |
| «own» | only its own /29 | the reply chip stops at BldgSW with a red ✕ (the fault: unreachable, sfx buzz); the VLAN 99 hulls glow | = |
| «scenario» | a classic scenario | a two-line chip in the free top-right, start-anchored (580, 124) / (580, 150): "Can't reach the switch" / "from another subnet?" (v2.2, motion N3: at (40, 330) it crossed the StaffPC and ExamPC cables) | "Can't reach switch from other subnet?" at y 600 |
| «Check» | check two things | two empty check boxes under the chip, "☐ SVI address" (580, 184) and "☐ default gateway" (580, 208) | y 628 |
| «address» | the SVI's address | box 1 ✓; the SVI box glows | = |
| «gateway» | and the default gateway | box 2 ✓; the strike clears and the CmdCard line glows; a reply reaches StaffPC ✓ | = |
| «Remote» | remote management | the chip and the checks fade (motion N3: before the card takes the same column); the map dims to 30% and the AuditCard returns whole on an opaque card (desktop x 560–920, y 120–330) with rows 1, 3, 4, 5 already ticked and their texts filled; row 2 glows (v2, motion M9: the list completed on screen) | the scenario and check lines fade; the AuditCard at y 290–540 over the dimmed map |
| «done» | remote management, done | row 2 ticks (pop) | = |
| «five#2→all5» | five of five | the card's footer types "5 of 5 ✓" (v2.2: "five of five", never "done" twice) | = |
| «finish» | that's Lab 29, start to finish | the footer gains "· that's Lab 29" (sfx chime: the audit thread's payoff) | = |

b6 SAY: "And a layer two switch needs just that one SVI. It doesn't route between VLANs ten, twenty and thirty. NewBldg still does that. Routing between VLANs with SVIs takes a layer three switch."
| cue | said | desktop | phone |
|---|---|---|---|
| «one» | just one SVI | the AuditCard leaves, the map returns to 100%; the SVI box pulses | = |
| «route» | it doesn't route between VLANs | a "StaffPC → LabPC" chip goes up the trunk to NewBldg and back down (1.6 s) | = |
| «NewBldg» | NewBldg still does | NewBldg glows | = |
| «three» | a layer 3 switch | a ghost switch with the L3 badge (dashed) at (800, 250), tag "next: layer 3 switch" at (800, 292) | top lane chip |
- Motion: b0 the chips, the arc and the frame; b1 the SVI box and the lead into the switch; b2 the addresses; b3 the hulls;
  b4 the card and the ping; b5 the what-if, the fix and the whole audit card; b6 the routed chip and the ghost. Longest
  quiet ≤ 12 words.

### 13 · svi-route — A switch that routes (`svi-route`, new; CoreMap `core` (shifted), CmdCard, StickVsSvi)
Set from frame 1: CoreMap `core` with the scene-local geometry svi-route and svi-up share (v2, motion M5 / M17: a
`coreGeo(P, 'core', overrides)` override, so Part 2's own `core` frames are unchanged): desktop CoreSW (340, 150);
StaffPC2 (140, 360), ExamPC2 (320, 360), names y 402, addresses y 426; the Phone slot (500, 360) and LobbyPC at 0; the SVI
row empty (boxes 170 wide at x 150 / 340 / 530, y 70–122, two lines: name 19 / 800, address mono 19). Phone: CoreSW (270,
170); StaffPC2 (80, 330), ExamPC2 (220, 330), names y 368, addresses y 390; SVI boxes 100 wide at x 100 / 270 / 440, y
70–98, NAME only ("Vlan10"), the address on a line under each box at y 120 (".10.1"; phone M13: "Vlan10 · .10.1" overflowed
150). No L3 badge, no file tag. Every phone card in this scene starts at y ≥ 432 (phone S12).

b0 SAY: "For the second use of SVIs, we go back to headquarters' renovation from the opening. That's a different Packet Tracer file, built from scratch in Lab thirty-one. Its one switch, CoreSW, is a layer three switch: a switch that can also route."
| cue | said | desktop | phone |
|---|---|---|---|
| «second» | the second use | top-lane chip "SVI use 2: routing" | top lane |
| «renovation» | headquarters' renovation | the chip retypes "headquarters · renovated" (SME low: the open showed a desk, so "renovation", not "closet") | = |
| «file» | a different file | fileTag "new file · Lab 31" start-anchored right of CoreSW (420, 140) | lower band, "new file · brightwater-2-2-core.pkt" centered (270, 452) |
| «thirty-one» | Lab 31 | the fileTag gains a second line "brightwater-2-2-core.pkt" (420, 164) | "Lab 31" at (270, 480) |
| «CoreSW» | CoreSW | CoreSW glows | = |
| «three» | a layer 3 switch | the L3 badge pops on CoreSW | = |
| «route» | can also route | the badge pulses (last word: pulse only) | = |

b1 SAY: "Give it one SVI per VLAN, each with the address that VLAN's hosts use as their gateway. Interface vlan ten gets ten dot sixty-one dot ten dot one. Interface vlan twenty gets ten dot sixty-one dot twenty dot one. Then one command turns routing on: ip routing."
| cue | said | desktop | phone |
|---|---|---|---|
| «SVI» | one SVI per VLAN | the fileTag fades; two dashed SVI slots draw in the row above CoreSW | the phone fileTag fades; = |
| «gateway» | the hosts' gateway | StaffPC2's and ExamPC2's "gw" tags appear under their addresses ("gw 10.61.10.1", "gw 10.61.20.1", y 450) | "gw ….10.1", "gw ….20.1" (y 412) |
| «Interface» | interface vlan 10 → 10.61.10.1 | slot 1 types "Vlan10" / "10.61.10.1" | "Vlan10" + ".10.1" under it |
| «Interface#2→ifv20» | interface vlan 20 → 10.61.20.1 | slot 2 types "Vlan20" / "10.61.20.1" | "Vlan20" + ".20.1" |
| «command» | one command | an empty chip slot right of CoreSW (420, 204) | (330, 176) |
| «routing» | ip routing | the slot types "ip routing" | = |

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
| «route» | show ip route | a CmdCard right of the map (x 390–920, y 240–330; the phone slot is empty in this scene): "CoreSW# show ip route" | lower band from y 432 |
| «connected» | two connected routes | line 1 "C 10.61.10.0/24 is directly connected, Vlan10" (the real IOS line, 44 characters ≈ 502 units) | "C 10.61.10.0/24 · Vlan10" (the real line is 44 characters, over the 40 limit, so the phone keeps its short form) |
| «twenty» | and 10.61.20 | line 2 "C 10.61.20.0/24 is directly connected, Vlan20" | "C 10.61.20.0/24 · Vlan20" |
| «interface» | through its VLAN interface | "Vlan10" and "Vlan20" glow in the lines and the boxes | = |
| «router» | no router anywhere | a neutral tag "no router" (top lane) | top lane |

b4 SAY: "Compare that with router on a stick from last class. There, each VLAN's gateway was a subinterface on a router, and every packet between VLANs went up the trunk and back down, sharing that one link. Here, the gateways are SVIs, and the routing happens inside the switch, in hardware, so it's faster."
| cue | said | desktop | phone |
|---|---|---|---|
| «Compare» | compare | the CoreMap and the card go to 0; **StickVsSvi** (NEW, np-2-2b.js, two fresh mini drawings at full text size) draws two panel frames: left x 40–460, right x 500–920, each y 90–390 | stacked: top y 76–316, bottom y 332–560 (phone M12) |
| «stick» | router on a stick | the left title "Router on a stick · 2.1" types; a mini NewBldg over BldgSW with a trunk | = |
| «subinterface» | gateways = subinterfaces | left: "G0/0.10 · .20 · .30" beside the router | = |
| «trunk» | up the trunk and back down | left: a chip climbs the trunk and comes back down (1.2 s) with "× 2"; the split bar sits BESIDE the trunk, so the chip never runs over text | = |
| «link» | sharing one link | left: a split bar "10 \| 20 \| 30" beside the trunk, "one link, shared" | = |
| «SVIs» | gateways = SVIs | right title "Layer 3 switch · SVIs"; a mini CoreSW with "Vlan10 · Vlan20" boxes | = |
| «hardware» | inside the switch, in hardware | right: a chip goes in and out of CoreSW (0.6 s), "inside the switch · hardware" | = |
| «faster» | so it's faster | the right panel glows (beginner, optional: the quiz's "faster" said) | = |

b5 SAY: "So router on a stick suits a small site with a spare router. SVIs on a layer three switch run most offices and campus distribution layers. On the exam, routing between VLANs on a switch means one SVI per VLAN, plus ip routing."
| cue | said | desktop | phone |
|---|---|---|---|
| «small» | a small site | left panel tag "small site, spare router" | = |
| «SVIs» | SVIs on a layer 3 switch | the right panel glows | = |
| «offices» | most offices | right panel tag "most offices, campus distribution" | "most offices" |
| «exam» | on the exam | a chip under both panels types "routing on a switch = one SVI per VLAN" (desktop y 430) | line 1 y 596 "routing on a switch:" |
| «plus» | plus ip routing | the chip's "+ ip routing" part types | line 2 y 624 "one SVI per VLAN + ip routing" |
- Motion: b0 the chips, the file tag, the badge; b1 SVI boxes; b2 the ping inside; b3 the route lines; b4 the two panels;
  b5 the tags. Longest quiet ≤ 12 words.

### 14 · svi-up — When an SVI is up (`svi-up`, new; CoreMap `core` (shifted), IfBriefCard)
Set from frame 1: CoreMap `core` in svi-route's shifted geometry (CoreSW (340, 150) with the L3 badge, the SVI row with the
Vlan10 and Vlan20 boxes, StaffPC2 and ExamPC2 with addresses; LobbyPC at 0); the ghost-phone slot (500, 360) empty until
b0 «phones». Desktop right column x 620–920 (motion M5): the **IfBriefCard** (NEW, np-2-2b.js: a mono card "show ip
interface brief" with three 19-unit column headings "Interface / Status / Protocol" at x 636 / 736 / 816 (v2.2, motion N6), rows "Vlan10  up
 up", per-row retype, glow and amber state) at y 120–250, empty until b1 «brief»; the checklist at y 290–440 (19 / 700,
line 3 on two lines). The band x 40–600, y 450–516: b4's route line (one line), then b5's inset (two lines). Phone (phone
M13): the IfBriefCard at y 440–560 (header + three rows; y 436–590 while b1's caption line is in it, phone N15); the
sequence in the lower band is given per beat.

b0 SAY: "One more thing about SVIs, and it catches a lot of people. An SVI isn't up just because you configured it. CoreSW has a third SVI, Vlan fifty, at ten dot sixty-one dot fifty dot one, for the phones."
| cue | said | desktop | phone |
|---|---|---|---|
| «catches» | it catches people | top-lane chip "configured ≠ up" (amber) | top lane |
| «configured» | just because you configured it | the Vlan10 and Vlan20 boxes glow | = |
| «third» | a third SVI | slot 3's dashed outline draws (x 530) | = |
| «fifty» | Vlan50 | slot 3 types "Vlan50" / "10.61.50.1" | "Vlan50" + ".50.1" |
| «phones» | for the phones | a ghost phone (dashed) at (500, 360) with "no phone yet" at (500, 402) | (360, 330), "no phone yet" (360, 368) |

b1 SAY: "Show ip interface brief gives every interface two words. The first is its status: is it switched on, or shut down, which it shows as administratively down? The second is its line protocol: can it actually carry traffic? Vlan ten and Vlan twenty say up, up. Vlan fifty says up, down: switched on, but no traffic."
| cue | said | desktop | phone |
|---|---|---|---|
| «brief» | show ip interface brief | the IfBriefCard draws with its three column headings | lower band y 440 |
| «status» | the first word: status | the "Status" heading glows; caption line 1 UNDER the card, start-anchored (620, 272): "Status: switched on?" (19 / 700) (v2.2, motion N6: the right column's captions no longer run past the edge) | one caption line under the header "Status: on? · Protocol: traffic?", its first half glows (the card spans y 436–590 while it's there) |
| «administratively» | shut shows as administratively down | caption line 2 (620, 296) types "(shut = admin down)" (v2.2, beginner N4: so b4's "Not administratively down" lands) | the top-lane chip retypes "shut = administratively down" (2.5 s; the b0 chip doesn't return) |
| «protocol» | line protocol: can it carry traffic? | the "Protocol" heading glows; caption line 3 (620, 320) "Protocol: carries traffic?" (teacher M2 / beginner M3 / lead 2: "line protocol" said aloud); all three caption lines are gone by b2 «three», before the checklist draws in that space | its second half glows |
| «twenty» | Vlan10, Vlan20: up, up | rows 1–2 type "Vlan10 up up", "Vlan20 up up" | = |
| «down» | Vlan50: up, down | row 3 types "Vlan50 up down", "down" amber | = |
| «traffic#2→notraffic1» | switched on, but no traffic | row 3's "up" gets a ✓ and its "down" pulses | = |

b2 SAY: "An SVI's line protocol comes up only when three things are true. It isn't shut down. Its VLAN exists. And at least one port in that VLAN is up and forwarding: an access port with a device on it, or a trunk that carries the VLAN. The SVI is reached through those ports. No live port, no way in."
| cue | said | desktop | phone |
|---|---|---|---|
| «three» | three things | the checklist draws (x 620–920, y 290–440) | the card folds to its row 3 (y 440); the checklist below (y 480 / 510 / 540) |
| «shut» | not shut down | line 1 "1 · not shut down" | = |
| «exists» | its VLAN exists | line 2 "2 · its VLAN exists" | = |
| «forwarding» | a port in the VLAN is up | line 3 "3 · a port in that VLAN is up" | = |
| «access» | an access port with a device | StaffPC2's Fa0/1 link glows | = |
| «trunk» | or a trunk carrying it | line 3's second line "(access or trunk)" | = |
| «reached» | reached through those ports | a chip runs up the Fa0/1 link into the Vlan10 box (0.6 s) (teacher M1's callback) | = |
| «way» | no live port, no way in | line 3 glows with a small "no way in" tag | = |

b3 SAY: "Vlan fifty is down because no port is in VLAN fifty yet: no phone is plugged in. So here's my question for you. Shut Fast Ethernet zero slash two, ExamPC2's port, the only port in VLAN twenty. What happens to the Vlan twenty SVI?"
| cue | said | desktop | phone |
|---|---|---|---|
| «down» | Vlan50 is down | row 3's "down" pulses | the folded row 3 pulses |
| «yet» | no port in VLAN 50 yet | checklist line 3 gets an amber "✕ Vlan50" | = |
| «plugged» | no phone plugged in | the ghost phone pulses | = |
| «question» | my question for you | the checklist dims to 40%; the card's row 2 glows | the checklist leaves; the card unfolds (rows 1–3, y 440–560) |
| «Shut» | shut Fa0/2 | the fa2 link turns amber dashed with a "shutdown" tag (the deliberate action) | = |
| «only» | the only VLAN 20 port | ExamPC2 dims to 40% | = |
| «happens» | what happens to Vlan20? | a "?" pill on row 2 | = |
- predict G3: `{ id: 'g3-svi', q: 'Fa0/2, the only port in VLAN 20, is shut. What does the Vlan20 SVI show?', options: ['up/down, and its route leaves the table', 'up/up: SVIs never go down', 'administratively down', 'It moves to VLAN 1'], answer: 0, reveal: 'No active port in VLAN 20, so the SVI\'s line protocol goes down (up/down, not administratively down: the SVI itself wasn\'t shut) and 10.61.20.0/24 leaves show ip route.' }`

b4 SAY: "It drops to up, down. Not administratively down: you shut the port, not the SVI. And its connected route vanishes from the routing table, so nothing can be routed to VLAN twenty. Bring the port back, and the SVI comes back. If you went straight to the third rule, the active port, you're reading SVIs exactly the way the exam wants."
| cue | said | desktop | phone |
|---|---|---|---|
| «drops» | it drops to up, down | row 2 retypes "Vlan20 up down" ("down" amber); the "?" leaves | = |
| «administratively» | not administratively down | a neutral chip "≠ admin down: the SVI wasn't shut" in the top lane, 2.5 s (v2.2, motion N6: beside row 2 it ran past the edge onto the checklist) (teacher M2 / lead 2: the wrong instinct refuted) | top lane, 2.5 s |
| «port» | you shut the port, not the SVI | the fa2 "shutdown" tag glows | = |
| «vanishes» | its route vanishes | the route line "C 10.61.20.0/24 is directly connected, Vlan20" types in the band and strikes through (amber) | y 590, short form "C 10.61.20.0/24 · Vlan20" |
| «nothing» | nothing can be routed there | a ping chip from StaffPC2 stops at CoreSW with a red ✕ (sfx buzz) (motion S10: a failed ping is red in both demonstrations) | = |
| «back» | bring the port back | fa2 turns solid, ExamPC2 to full, row 2 retypes "up up" ✓, the route line un-strikes | = |
| «rule» | the third rule | the route line leaves; the checklist returns to 100% with line 3 glowing (praise) | the route line leaves, the card folds to row 2 (y 440), the checklist returns (y 480 / 510 / 540) |
| «exam» | the way the exam wants | a small tag "exam ✓" by the checklist | = |

b5 SAY: "It's also why BldgSW's management SVI came up the moment VLAN ninety-nine existed: trunk G zero slash one carries VLAN ninety-nine, and that trunk is up. One more default to know: interface vlan one on a Cisco switch starts shut down, so you have to type the command no shutdown before it can come up."
| cue | said | desktop | phone |
|---|---|---|---|
| «management» | BldgSW's management SVI | an inset card in the band "BldgSW · Vlan99 · up up" with a mini trunk icon | the folded card leaves; the checklist moves up to y 440 / 470 / 500; the inset at y 560 / 588 |
| «ninety-nine» | as soon as VLAN 99 existed | the inset's "Vlan99" glows | = |
| «trunk» | trunk Gi0/1 carries VLAN 99 | the inset gains "← via trunk Gi0/1 (carries 99)"; checklist line 3's "(trunk)" glows | line 2 of the inset |
| «up#2→up5» | that trunk is up | the inset's "up up" glows | = |
| «default» | one more default | the inset fades; a chip "interface vlan 1" in the band | y 560 |
| «shut» | starts shut down | the chip gains "· shut by default" | = |
| «command» | type the command no shutdown | the chip gains "→ type: no shutdown" (mono) (beginner M2 / lead 2: heard as a command) | second line y 588 |
| «come» | before it can come up | the chip pulses | = |

b6 SAY: "The trap: testing a brand-new SVI with nothing plugged in, and deciding it's broken. Before you blame the address, look for an active port in its VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «trap» | the trap | top-lane chip "trap: new SVI, nothing plugged in" (amber) | top lane |
| «broken» | deciding it's broken | the ghost phone and row 3 "up down" glow | only the ghost phone glows (phone N15: the card left in b5) |
| «address» | before you blame the address | the Vlan50 box's address glows, then dims | = |
| «active» | look for an active port | checklist line 3 pulses | = |

b7 (exam pin) SAY: "On the exam: an SVI's line protocol is up only when it isn't shut down, its VLAN exists, and at least one port in that VLAN is up. A layer two switch needs one management SVI and a default gateway. A layer three switch routes with one SVI per VLAN and ip routing."
- pin `{ type: 'exam' }` (teacher M2 fix 3: QUIZ 21's "line protocol" heard once in a narrated pin).
- Motion: b0 the third SVI and the ghost phone; b1 the two columns decoded, then the rows; b2 the checklist and the chip into
  the SVI; b3 the shut; b4 the drop, the refuted instinct and the return; b5 the inset and the vlan 1 chip; b6 the trap.
  Longest quiet ≤ 12 words.

### 15 · voice — One port, two VLANs (`voice-vlan`, new; CoreMap `desk`, zoom bubble, PhoneSteps, CmdCard, LabStrip)
Set from frame 1: CoreMap `desk` (CoreSW, the IP phone, pcport, LobbyPC, names; no addresses, no hulls), the open's desk
outline at 40% (x 200–600, y 250–440; it IS "the desk from the opening") with the wall jack on its top edge (300, 250),
and **fa3 drawn dashed at 35%, unplugged** (v2, motion M7: the phone isn't plugged in until b2 «plug», so the Vlan50 box
honestly reads up/down). The **Vlan50 box** (v2, motion M6 a / phone M4): desktop x 360–580, y 100–156, two lines
"Vlan50 · 10.61.50.1" / "up/down"; phone start-anchored right of CoreSW, "Vlan50 · .50.1" at (206, 112) and the state at
(206, 138). Pool-tag slot: desktop (460, 196) / (460, 222); phone (380, 112) / (380, 138) (hidden until b6 / b7). Right
column x 600–920 (desktop): the CmdCard (b2) at y 70–196, the PhoneSteps (NEW, np-2-2b.js: np-1-7 StepList, `numStyle:
'dot'`, five slots at a 44 pitch, y 214–434, texts ≤ 27 characters that GROW on their spoken words, motion M15) under it;
the band y 452–516 for the LabStrip (b11). The **cutaway** is a zoom bubble beside the phone, not inside the glyph (motion
S22): desktop circle r 70 at (130, 330) with a leader to the phone body and "to switch" / "PC port" / "phone" on its three
ports; phone circle r 60 at (150, 520) in the lower band; it lives in b0–b1 only. Phone: CoreMap `desk` phone geometry;
the CmdCard at y 432–536 (four lines at a 24 pitch from y 456), the current step's line at y 560 / 586, b0's tag centered
(270, 450) and b1's tags start-anchored (230, 480) / (230, 506) (phone N4: centered, they sat on the zoom bubble at x
90–210) (they leave on b2 «Ethernet»).

b0 SAY: "Back to the desk from the opening: one jack, an IP phone, and a PC plugged into the phone. The phone is a small computer that sends voice as data, and inside it there's a tiny switch, with a second port for the PC."
| cue | said | desktop | phone |
|---|---|---|---|
| «desk» | the desk from the opening | the dock chip "One port, two networks: how?" returns to the top lane; the desk outline glows | top lane |
| «jack» | one jack | the wall jack glows (fa3 still dashed: unplugged) | = |
| «phone» | an IP phone | the phone glows | = |
| «computer» | a small computer | a tag "a small computer" start-anchored (40, 450) | (270, 450) |
| «voice» | sends voice as data | a chip "voice → data" pops at the phone and stays there (no trip up the unplugged fa3) | = |
| «tiny» | a tiny switch inside | the "small computer" tag leaves; the zoom bubble opens (0.6 s) with a 3-port mini switch inside | bubble (150, 520) |
| «PC#2→pc0» | a second port for the PC | the bubble's "PC port" label glows and pcport pulses | = |

b1 SAY: "So two devices share one switch port, and they need different treatment. Voice needs low delay and jitter, and usually its own subnet and security rules. The answer is a voice VLAN: a second VLAN on the access port, just for the phone."
| cue | said | desktop | phone |
|---|---|---|---|
| «share» | share one port | the Fa0/3 tag (from the open's place, (312, 196)) glows | = |
| «treatment» | different treatment | the phone and LobbyPC glow together | = |
| «jitter» | low delay and jitter | a tag "low delay · low jitter" start-anchored (40, 450) | start-anchored (230, 480) (phone N4) |
| «subnet» | own subnet and rules | the tag gains "· own subnet + rules" (motion S24) | second line, start-anchored (230, 506) |
| «answer» | the answer | the dock chip pulses | = |
| «second» | a second VLAN on the access port | the Fa0/3 tag gains "+ voice VLAN" on a second line (312, 220) | = |
| «phone» | just for the phone | the phone glows | = |

b2 SAY: "Fast Ethernet zero slash three stays an access port, with one more line: switchport voice vlan fifty, for the phone, next to access vlan ten for the PC's data. Now plug the phone in, and watch five steps."
| cue | said | desktop | phone |
|---|---|---|---|
| «Ethernet» | Fa0/3 stays an access port | the bubble and the b0–b1 tags leave; the CmdCard draws: "interface FastEthernet0/3" / "switchport mode access" (SME S10 / phone S9 / lead 5: the card matches vlans b7's recipe and Lab 31 step 3) | CmdCard y 432–536 |
| «line» | one more line | an empty line slot glows under them | = |
| «fifty» | voice vlan 50 | line 4 types "switchport voice vlan 50" | = |
| «ten» | access vlan 10 for the data | line 3 types "switchport access vlan 10" | = |
| «plug» | plug the phone in | fa3 draws solid from the jack to the phone (0.6 s, sfx click) | = |
| «five» | five steps | PhoneSteps: five numbered empty slots | the step line's empty slot "1 · …" (y 560) |

b3 SAY: "One: power. CoreSW's ports supply power over the same cable, Power over Ethernet, or PoE, so the phone needs no power brick of its own. The phone boots, its port comes up, and look: the Vlan fifty SVI just went from up, down to up, up."
| cue | said | desktop | phone |
|---|---|---|---|
| «One» | step 1 | slot 1 types "1 · power" (motion M15: only what's spoken) | step line "1 · power" |
| «supply» | power over the same cable | dots run down fa3 (0.8 s) | = |
| «PoE» | Power over Ethernet, PoE | slot 1 gains " · PoE" (beginner S9: spelled out first) | = |
| «brick» | no power brick | a small brick glyph with a neutral ✕ beside the phone (desktop (230, 380)) | (60, 300) |
| «boots» | the phone boots | the phone's screen lights | = |
| «up» | its port comes up | fa3 glows; the Fa0/3 tag gains "· up" | = |
| «SVI» | the Vlan50 SVI | the Vlan50 box glows | = |
| «went→flip3» | up/down → up/up | the box's state retypes "up/up ✓" (sfx pop) (v2, SME M1 / lead 4: the SVI comes up when the PORT links up, before DHCP) | = |

b4 SAY: "Two: the switch tells the phone which voice VLAN to use. It does that with CDP, or with LLDP-MED, the vendor-neutral LLDP extension for phones, which can also hand over the phone's priority and power needs."
| cue | said | desktop | phone |
|---|---|---|---|
| «Two» | step 2 | slot 2 types "2 · VLAN 50" | step line "2 · VLAN 50" |
| «tells» | the switch tells the phone | a message chip "VLAN 50" runs CoreSW → phone along fa3 (0.8 s), then parks end-anchored left of fa3 at (288, 240) (motion M6 c: it never grows over the phone) | parks start-anchored (172, 244), right of fa3 (phone N5) |
| «CDP» | CDP | the parked chip gains a line "CDP"; slot 2 gains " · CDP" | the chip reads "VLAN 50 · CDP" (one line) |
| «LLDP-MED» | or LLDP-MED | the chip's line reads "CDP / LLDP-MED"; slot 2 reads "2 · VLAN 50 · CDP/LLDP-MED" (26 characters) | line 1 "VLAN 50 · CDP / LLDP-MED" |
| «extension» | the vendor-neutral LLDP extension | the chip gains "(LLDP extension)" (19 / 700) (SME S5) | line 1 pulses ("(LLDP extension)" is spoken, not drawn: phone N5 / motion N2) |
| «priority» | priority and power needs | the chip gains "+ priority, power" (stacked lines, ≤ 160 wide, in x 120–288) | line 2 "+ priority, power" (172, 268); two lines in all |

b5 SAY: "Three: the phone tags its own voice frames with VLAN fifty, and puts five in the tag's PCP field: the CoS value. The phone is the one end device here that tags its own frames. And a switch with QoS turned on queues those frames ahead of the PC's data."
| cue | said | desktop | phone |
|---|---|---|---|
| «Three» | step 3 | the parked CDP chip fades; slot 3 types "3 · voice tagged 50" | step line "3 · voice tagged 50" |
| «tags» | tags its voice frames VLAN 50 | a TagFrame "50" leaves the phone up fa3 and stops halfway | = |
| «five» | five in the PCP field | the tag cell retypes "50 · PCP 5" | = |
| «CoS» | the CoS value | slot 3 gains " · CoS 5"; a tag "CoS = PCP value" start-anchored (380, 182), under the Vlan50 box and clear of the Fa0/3 tag (motion N2); it leaves on b6 «Four» (lead 4 / beginner M5: one name per thing, set up in tag b3) | step line 2 "CoS = PCP value" (y 586) |
| «device» | the one end device that tags | a small tag "end device that tags" beside the phone (desktop (40, 450)) (SME S1); it leaves on b6 «Four» (motion N2: gone before the b11 LabStrip) | top lane is the dock's, so (270, 610) |
| «QoS» | a switch with QoS turned on | an amber dashed frame tagged "with QoS on" draws clear of the Fa0/3 tag (desktop x 450–600, y 236–300, above LobbyPC's top at y 303; v2.2, motion N2: at x 330–470, y 170–230 it cut through the tag); the halfway TagFrame runs on up fa3 and into it (the one mover) (teacher M4 / lead 4: Lab 31's CoreSW has no QoS, so the picture is a what-if) | tag "QoS on" (≤ 10 characters), frame x 330–510, y 176–256 (motion N2: off the Fa0/3 tag) |
| «queues» | queued ahead of the PC's data | inside that frame a queue glyph: the voice chip overtakes a "data" chip (0.6 s) | = |

b6 SAY: "Four: the phone asks DHCP for an address in the voice VLAN. The request arrives on the Vlan fifty SVI, so CoreSW's voice pool answers: ten dot sixty-one dot fifty dot twenty-one, with dot one, that SVI, as its gateway. It works because VLAN fifty has an active port now."
| cue | said | desktop | phone |
|---|---|---|---|
| «Four» | step 4 | slot 4 types "4 · DHCP" | step line "4 · DHCP" |
| «DHCP» | asks DHCP | a "DHCP?" chip runs phone → CoreSW → up into the Vlan50 box (0.8 s) | = |
| «arrives» | the request arrives on the SVI | the Vlan50 box glows | = |
| «pool» | the voice pool answers | a pool tag "VOICE pool" at (460, 196) | (380, 112) |
| «twenty-one» | 10.61.50.21 | the phone's address types "10.61.50.21" (300, 402); slot 4 gains " → .50.21" | (150, 368) |
| «gateway» | .1, that SVI, the gateway | "gw .1" types under the phone's address at (300, 426) (motion N2: a leader from the box crossed the Fa0/3 tag) | step line 2 (y 586) "gw .1 = the Vlan50 SVI" (b5's CoS line left on «Four») |
| «active» | an active port now | fa3 glows and the box's "up/up" pulses (no retype: it flipped in b3) | = |

b7 SAY: "Five: the PC's frames pass through the phone with no tag, so the switch puts them in the access VLAN, VLAN ten. LobbyPC asks DHCP too, and the staff pool gives it ten dot sixty-one dot ten dot twenty-one. Two networks, one port, and voice marked for priority. That's the opening, solved."
| cue | said | desktop | phone |
|---|---|---|---|
| «Five» | step 5 | slot 5 types "5 · PC" | step line "5 · PC" |
| «tag» | through the phone with no tag | a plain chip runs LobbyPC → phone → up fa3 (0.8 s); slot 5 gains " untagged" | = |
| «access» | the access VLAN, 10 | hull d10 draws round LobbyPC, labeled "VLAN 10 · data" at (480, 430); slot 5 gains " → VLAN 10" | label under LobbyPC's address (380, 392) |
| «staff» | the staff pool | a pool tag "STAFF pool" at (460, 222) | (380, 138) |
| «twenty-one» | 10.61.10.21 | LobbyPC's address types "10.61.10.21" | = |
| «networks» | two networks | hull d50 draws round the phone, labeled "VLAN 50 · voice" end-anchored at (196, 330) (left of the desk outline, motion S13; 196 keeps the margin); both hulls glow | label under the phone's address (150, 392), matching d10's (380, 392) (phone N7: above the phone it sat on fa3) |
| «priority» | and voice marked for priority | the open's "↑ priority" tag returns beside the phone as "↑ CoS 5" at (352, 300) (teacher M4) | the step line's second line (y 586) "voice marked ↑ CoS 5" (phone N7) |
| «solved» | the opening, solved | the dock chip gains ✓ (sfx chime) | = |

b8 SAY: "Notice what didn't happen. Earlier I said an access port carries one data VLAN, and this is the one exception. The port never became a trunk. It's still an access port: only the phone's voice frames are tagged."
| cue | said | desktop | phone |
|---|---|---|---|
| «Notice» | notice | the PhoneSteps dim to 30% | the step line fades |
| «exception» | the one exception | an amber two-line tag in the right column's foot, (600, 444) "the exception:" / (600, 468) "access + voice VLAN" (motion N2: one line ran past the edge); it leaves on b9 «trouble» (teacher S3 / lead 1: names the vlans b6 promise) | top lane is the dock's, so (270, 586) |
| «trunk» | never a trunk | a neutral chip "≠ trunk" on fa3 | = |
| «access» | still an access port | the Fa0/3 tag retypes "Fa0/3 · access" (312, 196) / "+ voice VLAN" (312, 220) (motion M6 e) | = |
| «tagged» | only voice is tagged | the phone's tag cell pulses | = |

b9 SAY: "Why go to this trouble? Voice and data land in separate subnets, with separate DHCP pools and firewall rules. Calls can get priority, once QoS is turned on. And each desk needs just one cable."
| cue | said | desktop | phone |
|---|---|---|---|
| «trouble» | why bother | the CmdCard, the PhoneSteps and b8's exception tag leave together (motion M6 f); an empty three-line legend in the right column, lines at (600, 120 / 146 / 172) (motion N2: one line ran past the edge; motion S16: the reasons happen on the desk; no slot cards) | the CmdCard leaves; legend line y 560 |
| «subnets» | separate subnets | the two hulls glow; legend line 1 types "subnets" | = |
| «pools» | separate DHCP pools and rules | the pool tags glow; a small rule chip at (360, 470), under the hulls (motion small note: at (390, 440) it sat on "VLAN 10 · data") (beginner S8: "pools", the word used all class) | = |
| «priority» | calls can get priority, with QoS | the "with QoS on" frame glows; legend line 2 "priority (QoS)" | the legend gains " · priority (QoS)" |
| «cable» | one cable per desk | fa3 pulses; legend line 3 "one cable" | the legend gains " · one cable" |

b10 SAY: "Two exam scenarios to know. Phones work, but the PCs behind them get no address: check the access VLAN, because the working phones prove the voice VLAN is fine. And calls are choppy whenever people download files: the phones need a voice VLAN with QoS."
| cue | said | desktop | phone |
|---|---|---|---|
| «scenarios» | two exam scenarios | the legend fades; two scenario cards in the right column (x 600–920, y 90–230 and 260–400) | lower band, one card at a time (y 440–560) |
| «Phones» | phones work, PCs get no address | card 1 symptom on two lines "Phones work ·" / "PCs get no address" (motion N2: one line was ≈ 358 in a 320 card) | = |
| «access» | check the access VLAN | card 1 answer "→ the access (data) VLAN" | = |
| «prove» | the phones prove voice is fine | card 1 gains "(voice VLAN ✓)" | = |
| «choppy» | choppy calls during downloads | card 2 symptom on two lines "Choppy calls" / "during downloads" | card 2 replaces card 1 |
| «QoS» | voice VLAN with QoS | card 2 answer "→ voice VLAN + QoS" | = |

b11 SAY: "You'll plug this exact phone and PC into CoreSW yourself in Lab thirty-one, after next class."
| cue | said | desktop | phone |
|---|---|---|---|
| «plug» | you'll plug them in | the phone and LobbyPC glow | = |
| «thirty-one» | Lab 31 | the hull labels fade to 40%; LabStrip "Lab 31 · step 3 · one jack, a phone and a PC" (desktop band y 452, x 40–920; the cards end at y 400) | band y 576, text "Lab 31 · step 3 · phone + PC" (motion S14) |
| «next» | after next class | the strip's sub "after next class · new file" appears whole (≈ 0.4 s of narration is left: under the 0.6 s typing rule) | = |

b12 (exam pin) SAY: "On the exam: a voice VLAN puts an IP phone and the PC behind it in different VLANs on one access port. The phone learns its VLAN from CDP or LLDP-MED and tags its voice frames. The PC's frames stay untagged, in the access VLAN."
- pin `{ type: 'exam' }`.
- Motion: b0 the bubble; b1 the needs; b2 the command and the plug; b3 power, the port and the SVI flip; b4 the message
  chip; b5 the tag, the CoS label and the QoS what-if; b6 DHCP on the up SVI; b7 the PC's frame + both hulls + the CoS
  echo; b8 the exception; b9 the reasons on the desk; b10 scenarios; b11 the strip. Longest quiet ≤ 12 words.

### 16 · final — Today on one board (`final-2-2`, new; StackBoard, PairCard)
Set from frame 1 (v2, motion M10 / phone M6 / lead 6: both boards are LOCAL drawings in np-2-2b.js, so np-1-5 RowTable and
np-1-7 LookAlikes are unchanged): the **StackBoard** (NEW): one header "Symptom → setting", six STACKED rows: the symptom
at 20 / 800 on the row line, the setting under it as "→ …" at 19 / 700 in full text color (never a faint gray), each with
a 40-unit callback glyph at its left (a port with ✕, two switches and a trunk, a log line, a phone + PC, a queue glyph, a
switch with "?"; motion S17), the text shifted right by 56. Desktop rows at a 62 pitch from y 140 (row 6's setting at y
474), each text ≤ 44 characters. Phone: header "Symptom → setting" at y 90; all six rows on screen at an 86 pitch (y 124 /
210 / 296 / 382 / 468 / 554, line 2 at + 26, last baseline 580), glyphs 32 units, each line ≤ 40 characters (phone M6's
forms; every phone symptom ≤ 36 characters so the 32-unit glyph and its gap fit, phone N9). The **PairCard** (NEW,
b3–b5): three cards, desktop x 40–920 at y 100 / 230 / 360, 110 tall, a left half and a right half (x 60 / 500, two lines
each at 20 / 19, card 1's left half a third line), a center divider that becomes the amber "≠" in card 2, glyph slots
(deskphone in card 2's right, router in card 3's right), ONE note line under each card; phone cards 492 × 168 at y 92 /
268 / 444, full-color lines at a 30 pitch (card 1 four lines, cards 2–3 three; phone N8).

b0 SAY: "Let's put today on one board: a symptom, and the setting that fixes it. A port stops working after someone tidies up the VLANs: its VLAN was deleted from the database."
| cue | said | desktop | phone |
|---|---|---|---|
| «board» | on one board | the header "Symptom → setting" types | header at y 90 |
| «fixes» | the setting that fixes it | the header's "setting" glows | = |
| «stops» | a port stops after a tidy-up | row 1 glyph + symptom "Port dead after a VLAN tidy-up" | = |
| «deleted» | its VLAN was deleted | row 1 setting "→ its VLAN was deleted from the database" | "→ its VLAN was deleted" |

b1 SAY: "Hosts in VLAN twenty on one switch can't reach VLAN twenty on another: the VLAN isn't allowed on the trunk, or was never created on one switch. A native VLAN mismatch in the logs: the two ends of a trunk disagree."
| cue | said | desktop | phone |
|---|---|---|---|
| «reach» | VLAN 20 can't reach VLAN 20 | row 2 glyph + symptom "VLAN 20 ↔ VLAN 20 fails across switches" | "VLAN 20 fails across two switches" (33; phone N9: ≤ 36 with the glyph) |
| «allowed» | not allowed on the trunk | row 2 setting "→ not allowed on the trunk" | = |
| «created» | or never created | the setting gains ", or not created" (motion S25: no duplicate text; taught in vlan-db b11) | "→ not allowed on trunk, or not created" |
| «mismatch» | a native mismatch log | row 3 glyph + symptom "'Native VLAN mismatch' in the log" | = |
| «disagree» | the ends disagree | row 3 setting "→ the trunk ends' native VLANs differ" | "→ trunk ends' native VLANs differ" |

b2 SAY: "And the two phone scenarios from a minute ago. Phones work but their PCs don't: the access VLAN. Choppy calls: a voice VLAN with QoS. And you can't reach a layer two switch from another subnet: check its SVI and its default gateway."
| cue | said | desktop | phone |
|---|---|---|---|
| «scenarios» | the two phone scenarios | rows 4–5's glyphs pop (teacher S9: a short callback, not a repeat) | = |
| «Phones» | phones work, PCs don't | row 4 symptom "Phones OK, PCs behind them: no address" | "Phones OK, their PCs: no address" (32; phone N9) |
| «access» | the access VLAN | row 4 setting "→ the wrong access (data) VLAN" | "→ wrong access (data) VLAN" |
| «Choppy» | choppy calls | row 5 symptom "Choppy calls during downloads" | = |
| «QoS» | voice VLAN with QoS | row 5 setting "→ a voice VLAN + QoS" | = |
| «subnet» | can't reach the switch | row 6 glyph + symptom "Can't reach the L2 switch from other subnets" | "L2 switch unreachable off-subnet" (32; phone N9) |
| «gateway» | SVI + default gateway | row 6 setting "→ SVI address + ip default-gateway" | = |

b3 SAY: "And three look-alikes that cost people points. An access port carries one data VLAN, untagged, plus a phone's voice VLAN if it has one. A trunk carries many, tagged, except the native VLAN."
| cue | said | desktop | phone |
|---|---|---|---|
| «look-alikes» | three look-alikes | the board goes to 0, then the three PairCards draw empty | = |
| «access» | access: one data VLAN, untagged | card 1 left "access port" / "one data VLAN · untagged" (lead decision 1, SME M2, beginner 1) | line 1 "access port: one data VLAN, untagged" (36) |
| «voice» | plus a phone's voice VLAN | card 1's LEFT HALF gains a third line "+ a phone's voice VLAN" (motion N9: this is not the note line) | line 2 "  + a phone's voice VLAN" (phone N8) |
| «trunk» | trunk: many, tagged | card 1 right "trunk" / "many VLANs · tagged" | line 3 "↔ trunk: many VLANs, tagged" |
| «native» | except the native VLAN | card 1's one note line, under the card: "(except the native VLAN)" | line 4 "(except the native VLAN)" |

b4 SAY: "The native VLAN is the untagged VLAN on a trunk. A voice VLAN is a tagged VLAN on an access port, for a phone. They're near opposites, and the exam loves to put them side by side."
| cue | said | desktop | phone |
|---|---|---|---|
| «native» | native: untagged, on a trunk | card 2 left "native VLAN" / "untagged · on a trunk" | line 1 "native VLAN: untagged, on a trunk" |
| «voice» | voice: tagged, on an access port | card 2 right "voice VLAN" / "tagged · access port" | line 2 "≠ voice VLAN: tagged, on an access port" |
| «phone» | for a phone | a deskphone glyph in card 2's right half | at line 1's end (phone N8: line 2 has no room) |
| «opposites» | near opposites | the center divider becomes an amber "≠" | the ≠ glows amber |
| «side» | side by side | card 2 glows | = |

b5 SAY: "And an SVI is a virtual VLAN interface on a switch, while a subinterface is a logical interface on a router port. Either one can be a VLAN's gateway."
| cue | said | desktop | phone |
|---|---|---|---|
| «SVI» | SVI: on a switch | card 3 left "SVI" / "interface vlan 10 · switch" | line 1 "SVI: interface vlan 10, on a switch" |
| «subinterface» | subinterface: on a router port | card 3 right "subinterface" / "G0/0.10 · router" | line 2 "↔ subinterface: G0/0.10, on a router" |
| «router» | on a router port | a small router glyph in card 3's right half | = |
| «gateway» | either can be a gateway | card 3's note "both: a VLAN's gateway" | line 3 |
- Motion: one row or card half per spoken item, each row with its glyph. Longest quiet ≤ 12 words.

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
rowPulse { prop1: 'l29', tw1: 'l29', addresses0: 'p', vtp0: 'p', s3: 'l29', s5: 'l29', there4: 'next' }; footNote { d: 'Keep
brightwater-2-2-vlans.pkt: Lab 30 opens it', p: 'Saves …2-2-vlans.pkt · Lab 30 opens it', cue: 'copy1',
glowCue: 'later1' } (v2, phone S10 / lead 5: the save file named); labPanel { lab: 'ch2-2-vlans-done-properly', title:
"What you'll do in Lab 29", titleCue: 'read2', outlineCue: 'slowly0', items: [['1 · Read the VLAN database', 'db2'], ['2 ·
Delete VLAN 30, restore it', 'del2'], ['3 · Mgmt VLAN 99: SVI + gateway', 'mg2'], ['4 · Trim both trunks', 'tr2'], ['5 ·
Native VLAN 999, both ends', 'nv2'], ['6 · Check a desk port, save', 'dk2']], notes: [['Step 3: NewBldg needs G0/0.99',
'sub3'], ['Step 5: routers need 999 too', 'rt3']] }. Rows: "Read pages 1–6", Lab 29 ("~50 min · Evening 2 · the audit,
fixed" and "opens brightwater-2-1-stick.pkt"), "Next class: video part 2" ("Links and loops"). Geometry: 2.1's homework1
geometry (desktop rows y 116–332, panel title y 362, two columns × 4 slots at a 36 pitch, last baseline 496, the footNote at
y 512); phone rows from y 118 (80 each), no panel title, the 6 items at a 30 pitch from y 396 (396 … 546), the 2 notes at
28 (574, 602), the footNote at y 630 (CHECK at build: ≤ 640, and the 30 pitch still reads cleanly at 19 units). The pages
description (teach.js `pagesFit`): desktop one line (74 characters ≤ 86); phone two lines. Evenings: evening 1 = pages 1–6
≈ 45 min; evening 2 = Lab 29, 50 min; ≈ 95 min = "about an hour and a half".

b0 SAY: "That's today's class. Your homework is about an hour and a half, so split it over two evenings. Evening one: read pages one to six, about forty-five minutes. Read the tag fields on page three and the SVI rules on page six slowly. Page six's management example uses the lab's own addresses, so you'll type them again in Lab twenty-nine. The VTP note on page two can wait: the name and its danger are enough."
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
| «addresses→addresses0» | page 6 uses the lab's addresses | the pages row pulses (the book's example now uses Lab 29's 172.16.40.234 / .233, alignment 3 applied) | = |
| «type» | the lab's are the ones you'll type | the Lab 29 row pulses | = |
| «VTP→vtp0» | the VTP note | the pages row pulses | = |
| «wait→wait0» | can wait | "· p2 VTP: the name" | = |

b1 SAY: "Evening two is Lab twenty-nine, VLANs Done Properly, about fifty minutes. It opens the router-on-a-stick file you saved at the end of Lab twenty-eight. Its first step saves your copy as brightwater two dash two dash vlans, and Lab thirty opens that file later."
| cue | said | desktop | phone |
|---|---|---|---|
| «twenty-nine→l29» | Lab 29 | the Lab 29 row lights | = |
| «Properly→prop1» | VLANs Done Properly | it pulses | = |
| «fifty→d29» | about 50 minutes | "~50 min · Evening 2 · the audit, fixed" types | = |
| «router-on-a-stick→o29» | the router-on-a-stick file | "opens brightwater-2-1-stick.pkt" types | = |
| «twenty-eight→tw1» | from Lab 28 | the row pulses | = |
| «copy→copy1» | saves your copy as …2-2-vlans | the footNote types "Keep brightwater-2-2-vlans.pkt: Lab 30 opens it" | "Saves …2-2-vlans.pkt · Lab 30 opens it" (37; phone N17) |
| «thirty→thirty1» | Lab 30 opens it | the footNote's "Lab 30" glows | = |
| «later→later1» | Lab 30 opens it later | the footNote glows | = |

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
- Motion: the rows light, the pages description types in four parts, the panel's items type on their words, the footNote
  on «copy». Longest quiet ≤ 12 words.

---

## Class plan rows (Part 1)
Learning path: the 2.2 `PATHS` entry in "Shared sections" (video 1 → pages 1–6 → Lab 29 → video 2 → pages 7–12 → Lab
30 → Lab 31 → quiz). All rows come from `classPlan()`.
- **Intro (plan scene):** all eight rows, each lit on the word that says it, labs described by `LAB_DESC_2_2`: "Class:
  video part 1" (today, highlighted) · "Read pages 1–6" · **Lab 29: VLANs Done Properly** (~50 min · Audit: VLANs, mgmt,
  trunks · opens brightwater-2-1-stick.pkt, which Lab 28 saved: spoken "the router-on-a-stick file you saved at the end
  of Lab twenty-eight") · "Class: video part 2" (spoken "next class, part two") · "Read pages 7–12" · **Lab 30: Two
  Switches, One Loop** (~60 min · Spanning tree + LACP; it opens Lab 29's save, spoken "Lab thirty opens Lab twenty-nine's
  file, so they're a chain") · **Lab 31: A Switch That Routes, and a Phone That Shares a Port** (~60 min · L3 switch + phone
  + PortFast; a new file, spoken) · Chapter quiz.
- **Homework (homework1):** "Read pages 1–6" (sub "About 1½ hours · 2 evenings"; pagesDesc "Evening 1 · about 45 min ·
  p3 tag fields · p6 SVI rules · p2 VTP: the name"; spoken: page 6's management example uses the lab's own addresses (alignment 3 applied), the lab's
  are the ones to type) → **Lab 29: VLANs Done Properly** ("~50 min · Evening 2 · the audit, fixed", "opens
  brightwater-2-1-stick.pkt", spoken with Lab 28 as the file's maker) → "Next class: video part 2" ("Links and loops").
  The labPanel "What you'll do in Lab 29" lists its six steps by the lab's own numbers and two notes: "Step 3: NewBldg
  needs G0/0.99" and "Step 5: routers need 999 too". **v2 (phone S10 / lead 5): the footNote "Keep
  brightwater-2-2-vlans.pkt: Lab 30 opens it"** types on «copy» ("Its first step saves your copy as brightwater two dash two
  dash vlans, and Lab thirty opens that file later"). No "no Packet Tracer" line is needed: tonight's homework includes a
  lab.
- **Lab pointers inside class** (short; the lab explains its own output): Lab 29 at map b2 ("→ Lab 29"), plan b0–b1,
  vlan-db b0 (the audit's five items) and b1 ("show flash"), trunk-config b3 (LabStrip "Lab 29 · step 4 · trim both
  trunks") and b7 (its last step), hopping b6 (Lab 29's own picture: BldgMap `mini` with both trunks and both routers;
  LabStrip "Lab 29 · step 5 · native VLAN 999", sub "both trunks + routers' dot1Q 999 native"), svi-mgmt b0–b5 (the
  audit's management item and the whole card, "that's Lab twenty-nine, start to finish"), homework1. Lab 30 at plan b2,
  tag b9 (labTag "Lab 30 · imaging room"), native b2 and b4 ("You'll trigger that message yourself in Lab thirty, after
  next class"). Lab 31 at map b2 ("→ Lab 31"), plan b2, svi-route b0 (file tag "new file · Lab 31 ·
  brightwater-2-2-core.pkt"), voice b11 (LabStrip "Lab 31 · step 3 · one jack, a phone and a PC", sub "after next class ·
  new file"). Earlier labs recalled where their work is on screen: Lab 28 (BldgSW, NewBldg's subinterfaces: vlans b0, tag
  b8), chapter 1.7's plan (the /29: svi-mgmt b2). All LabStrips sit in the code-default band (desktop y 452, phone y 576).

## Predicts (spoken guesses; pauses stay off; each answered aloud in the NEXT beat, with praise for the method)
- **G1** tag b4 → b5 (≈ 11 min): "Before I tell you, think about it: how many VLAN numbers can twelve bits count?" →
  "Two to the twelfth is four thousand ninety-six values. Zero and four thousand ninety-five are reserved… If you reached
  straight for powers of two, that's exactly the habit chapter one point seven built." (QUIZ 3's field; the trap option
  is 1,005, the Packet Tracer list.)
- **G2** native b2 → b3 (≈ 16 min): "Say BldgSW's end uses native VLAN nine ninety-nine, and someone sets BldgSW2's end
  back to VLAN one. Untagged traffic from VLAN one on BldgSW2 crosses the trunk. Where does it land?" → "In VLAN nine
  ninety-nine… If you followed the frame to the far end and asked which native VLAN that switch uses, that's exactly how
  to think about trunks." (QUIZ 5, in Lab 30 step 6's exact direction.)
- **G3** svi-up b3 → b4 (≈ 25 min): "Shut Fast Ethernet zero slash two, ExamPC2's port, the only port in VLAN twenty. What
  happens to the Vlan twenty SVI?" → "It drops to up, down. Not administratively down: you shut the port, not the SVI… If
  you went straight to the third rule, the active port, you're reading SVIs exactly the way the exam wants." (CHECK svi 2,
  Lab 31 step 2; v2: the "administratively down" instinct is refuted aloud, teacher M2.)
- The three praise lines are worded differently (the powers-of-two habit, thinking from the far end's native VLAN,
  reading the third rule). Each `predict` object is in its beat; with pauses off the next beat answers it aloud and on
  screen (G1 the chips "2¹² = 4,096" and "usable: 1–4,094 ✓"; G2 the frame dropping into the VLAN 999 hull and the join
  bracket; G3 row 2's "up down", the "≠ admin down" chip and the struck route line).
- **Rhetorical questions answered in the same beat** (not guesses): open b2 ("How does one switch port do all that?" →
  answered at the end, voice b7), vlans b6 ("How does the switch decide a device's VLAN? By the port."), vlan-db b0
  ("where do those VLANs actually live?" → b1), vlan-db b7 ("What happens to the ports that were in it? Let's find out"),
  native b1 ("Why have it at all?"), svi-mgmt b3 ("Why a separate VLAN for it?"), svi-mgmt b4 ("Why would a switch that
  doesn't route need a gateway? Because…"), svi-up b1 ("is it switched on, or shut down?… can it actually carry
  traffic?"), voice b9 ("Why go to this trouble?").
- **Check-ins before big steps:** tag b0 ("This is the slowest part of today's class, so we'll take it one field at a
  time"), svi-mgmt b0 (the spoken half-time point at 60% of the words: "we're past the halfway point of today's class"),
  vlan-db b6 (the normalizing line, then "Memorize three").
- **Teacher voice, first person:** tag b4 ("Before I tell you"), tag b6 ("Here's how I keep the four fields straight"),
  svi-up b3 ("So here's my question for you"), voice b8 ("Earlier I said…"), switch-job b3 ("Hold on to those last three
  words"), svi-mgmt b1 ("Think of it as the switch plugging itself into one VLAN"), homework1 b4 ("I'll see you there").
- **The mix-up or wrong instinct named first:** vlan-db b2 (the VLAN list survives a reload, the port assignments don't),
  vlan-db b9 ("Here's the part people miss. The port keeps its assignment. It isn't moved to VLAN one"), vlan-db b10
  (deleting hurts, assigning creates), trunk-config b4 (allowed vlan replaces the whole list, "which is what you wanted a
  moment ago"), native b5 (not dropped, not tagged: delivered into the wrong VLAN), svi-mgmt b4 (a switch that doesn't
  route still needs a gateway), svi-mgmt b6 (a layer 2 switch with an SVI still doesn't route between VLANs), svi-up b0 /
  b6 (configured ≠ up; testing with nothing plugged in), svi-up b4 (up/down is NOT administratively down), voice b8 (the
  one exception to "one data VLAN", and still not a trunk), final b3–b5 (three look-alikes, each contrast spoken).
- **What to memorize, said with an aid:** the three VLAN numbers ("Memorize three", vlan-db b6), the tag's field sizes
  ("sixteen, three, one, twelve… thirty-two bits, the four bytes", tag b6), the usable VLAN range (tag b5), the three SVI
  conditions + "no live port, no way in" (svi-up b2), the five voice steps (voice b2 "watch five steps", numbered on
  screen), the four narrated exam pins. **What can wait, said aloud:** VTP's modes ("Knowing what VTP is, is enough for
  now", vlan-db b11; homework1 b0 "the name and its danger are enough"), the exact VLAN ranges beyond the three ("Page
  two's table has the rest", vlan-db b6), and the allowed-list trap framed as "a trap from the job", not an exam fact.

## Ready check (end screen, `readyCheck`, 5 questions; none copied from the quiz or the page checks; answers spread B, D, A, C, A)
1. A tagged frame's three-bit priority field reads 5. What is that field, and what usually set it? A) The VLAN ID, set by
   the switch for VLAN 5 · **B) The PCP field, carrying a class of service (CoS) of 5, set by an IP phone for its voice
   frames** · C) The drop eligible bit, set by a congested router · D) The TPID, set by the PC's network card → B (rewatch:
   tag, voice).
2. VLAN 40 is deleted while ports are still assigned to it. Later an admin assigns another port to VLAN 45, which has
   never existed. On a Cisco switch in its default VTP mode, what happens? A) Both sets of ports move into VLAN 1 · B)
   Both stay inactive until someone creates the VLANs by hand · C) The VLAN 45 port becomes a trunk · **D) VLAN 40's ports
   stay inactive, and VLAN 45 is created automatically** → D (rewatch: vlan-db).
3. SwitchX's end of a trunk uses native VLAN 1; SwitchY's end uses native VLAN 999. A device in VLAN 1 on SwitchX sends a
   broadcast across. Where does it end up on SwitchY? **A) In VLAN 999** · B) In VLAN 1 · C) It's dropped at SwitchY · D)
   In every VLAN on SwitchY → A (rewatch: native).
4. A layer 3 switch's interface vlan 30 has an address and no shutdown, and VLAN 30 exists, but show ip interface brief
   reads up/down. What's the most likely cause? A) ip routing is turned off · B) The trunk's native VLAN is 999 · **C) No
   port in VLAN 30 is up and forwarding** · D) The SVI needs ip default-gateway → C (rewatch: svi-up).
5. Port Fa0/7 has switchport mode access, switchport access vlan 10 and switchport voice vlan 50, with an IP phone and a
   PC behind it. Which is true? **A) The phone's voice frames are tagged 50; the PC's frames arrive untagged and land in
   VLAN 10** · B) The port is a trunk carrying VLANs 10 and 50 · C) The PC tags its own frames with VLAN 10 · D) Both
   devices use VLAN 50 and share one DHCP pool → A (rewatch: voice).

## Lessons applied (docs/video-review-panel.md and the 1.3–2.1 Review logs, up front)
| Finding | How this plan handles it |
|---|---|
| **2.1 · the picture lagging the narration** (route cards with stale values, a ✓ on the wrong PCs) | Every state change has its own cue and every beat says what resets: the end tags retype on «ninety-nine» / «back» / «fix» (native), «Picture» / «both» (hopping); the IfBriefCard rows retype on «drops» / «back» (svi-up b4); the Vlan50 box flips on «went» when the port links up (voice b3, v2 SME M1), never before the phone is plugged in (fa3 is drawn unplugged until «plug», v2 motion M7); the port's ✕ clears on «comes» (vlan-db b9) |
| **2.1 · story clashes with the labs** | The addresses table is copied from the labs (Labs 28–31); Lab 29's audit items in its step order, all five named; the native mismatch in Lab 30 step 6's exact direction (alignment 6); "headquarters" as Lab 31 names it (alignment 1, fixed in the book); hopping b6 draws Lab 29's own routers and trunks and says the lab leaves the spare ports in VLAN 1; vlans b3 says "here" because Gi0/2 also floods VLAN 20 before Lab 29 step 4, and trunk-config b2 calls back to it; the voice card shows `switchport mode access` as Lab 31 types it; DHCP leases flagged for a build check (alignment 8); the QoS claim hedged and drawn as a what-if (alignment 11) |
| **2.1 · subtitles: labels before their numbers, long spoken numbers** | "VLAN" / "port" / "interface" always share a phrase with their number (Spoken-number conventions); every SAY run through the real phraseChunks(say, 8, 72, 40) and (9, 90, 40): 0 chunks over budget, 0 phone blocks too wide (Motion plan check) |
| **2.1 · a fix can move the problem** | v2 gives every crowded scene a stage plan with coordinates (tag, vlan-db, native, svi-mgmt, svi-up, voice, final); round 2 of the panel is planned for the motion and phone reviewers |
| 1.8 · order of operations stated loosely | The voice sequence is in its PHYSICAL order (power → the port and the SVI come up → CDP / LLDP-MED → tag + CoS → DHCP on the up SVI → the PC untagged); the SVI rule is the page's three conditions; deletion: "keeps its assignment… doesn't come back on its own… Recreate"; double tagging: outer stripped at the FIRST switch ("native frames cross untagged"), inner read at the SECOND |
| 1.8 · phone names for every feature | Every chip and port carries its text on both layouts (port tags, SVI boxes with the address on a line under the name on phones, hull labels, the audit ticks as top-lane chips with the running count); short forms only where a line is over 40 characters, and the real IOS lines kept wherever they fit (v2 phone M7) |
| 1.8 · said before shown / shown before said | Every cue sits on the word that names its thing; the AuditCard's rows type as spoken; the VlanLine's ranges one per spoken range; the ruler's brackets one per spoken field; voice step texts GROW on their words (v2 motion M15); switch-job b4 slot titles only what's spoken |
| 1.8 · text tables where a picture was promised | The tag is a frame and a 32-cell ruler (BitCells, to scale); the VLAN database a flash box with stacked files; the ranges a number line; double tagging a frame losing its outer tag; the SVI a box with a lead into the switch; the SVI comparison two drawn panels; the voice steps happen ON the desk; vlans b5 and voice b9's reasons happen on the map with a one-line legend (v2 motion S16); the final board has a callback glyph per row |
| 1.7 · stale state between examples | Each scene's Set says what carries over; resets named (tag b7 "the bar and ruler go to 0, THEN the map returns", hopping b5, svi-up b4 "the route line un-strikes", svi-mgmt b6 "the AuditCard leaves") |
| 1.7 · text typed on a beat's last word | Rows that land on a final word appear whole (svi-route b0 «route», vlan-db b9 «ping», voice b11 «next», svi-mgmt b5 «finish»); typing cues have ≥ 0.6 s left |
| 1.6 · a count never worked out on screen | 2¹² = 4,096 − 2 reserved = 1–4,094 (tag b5); 16 + 3 + 1 + 12 = 32 bits = 4 bytes on 32 real cells (tag b6); 14 + 1,500 + 4 = 1,518, + 4 = 1,522 (tag b10); /29 = .232–.239 on screen (svi-mgmt b2); the audit's 1 → 5 of 5 |
| 1.6 · a fix that stops short of the claim | The native fix needs BOTH parts said (unused native VLAN AND access ports out of VLAN 1), and hopping b7 says the lab does only the first; the management fix needs BOTH the SVI address and the default gateway; the voice priority claim is "once QoS is turned on" |
| 1.5 · red for success; colors meaning two things | No VLAN colors (labels and dashed hulls only); red only for named faults (LabPC's port and failed ping, the unreachable switch, the hopped frame, svi-up b4's failed ping); amber for changes, traps, what-ifs, the QoS frame; neutral ✕ for by-design blocks |
| 1.4 · a payoff as a typed text card | The payoff happens on the desk (voice b3–b7), the dock chip only ticks; text-led beats are the four narrated exam pins and final's board (the recap, with glyphs) |
| 1.4 · a story chip that invites the wrong answer | The dock chip "One port, two networks: how?" sits only at the end of the open and in voice b0–b7; audit chips appear only when their item is ticked |
| 1.4 · homework not split into evenings; a title that reuses a lab name | "About an hour and a half, so split it over two evenings" (homework1 b0); the title "VLANs, Trunks, and SVIs" is no lab's name |
| 1.3 · facts that disagree between the video, the chapter and the labs | One addresses table from the labs; page 6's 192.168.99.x example vs Lab 29's 172.16.40.234 filed (alignment 3) AND said in the homework; page 3's "second switch" filed (alignment 2); page 2's "goes dark" filed (alignment 13) |
| 1.3 · lab detail delivered in class | Lab 29's steps are listed only in the homework panel; its Packet Tracer quirks are the lab's; the two notes and the footNote are the things a learner would otherwise miss |
| 1.3 · terms used before they're taught; a forward reference left hanging | Defined on first use: VLAN, broadcast domain (vlans b2), access port (vlans b6), VLAN database / vlan.dat (vlan-db b1), VTP (vlan-db b11, v2: "default VTP mode" in b10 names it), trunk port (tag b0), 802.1Q / TPID / PCP / CoS / DEI / VID with their expansions (tag b1–b4), allowed list (trunk-config b3, the command spoken), DTP + switch spoofing (trunk-config b6), native VLAN (native b0), CDP with its gloss (native b1), VLAN hopping (hopping b3), SVI with its mechanism (svi-mgmt b1), management VLAN (svi-mgmt b2–b3), layer 3 switch (vlans b4 "a switch that can also route… later today", svi-route b0), status / line protocol (svi-up b1), voice VLAN (voice b1), PoE spelled out (voice b3), LLDP-MED (voice b4) |
| 1.3 · no praise after a think-moment; no half-time point | G1–G3 each praise the method in a different wording; the half-time point at svi-mgmt b0 (60% of the words) |
| 1.1 round 2 · a cue key reused in a scene | Checked by script: 0 duplicate keys, 0 missing cues in 120 beats |

## Motion plan check (counted, not estimated)
Method: scratchpad p22/plancheck.mjs (the 2.1 checker's rules, in node so it imports the app's real `phraseChunks`):
every cue word's position in its SAY (first occurrence, or #n, using `normWord`), whether it is found, duplicate keys
per scene, and the longest run of spoken words with no new event across each scene (beat tails joined to the next beat's
head; pins excluded; a scene's set counts as the first event). Target: **≤ 12 spoken words between new on-screen events**
(≈ 4.7 s at 152 wpm; under the 6 s stillness gate). **v2.2 result: every cue word found in its own beat, 0 duplicate keys,
0 problems; 4,993 words, 120 beats (4 narrated exam pins), 18 scenes; 3,017 words (60%) precede `svi-mgmt`.** (v2.2's
narration edits first left one 14-word run, vlan-db b2 before «gone»; it got «running» on a spoken word. v2: 4,952 words.) The v2
edits first left 10 runs of 13–19 words and one missing cue (vlan-db b2 «port#2», "port" occurs once); each got a named
event on a spoken word (scratchpad p22/v2/fix1.py). 14 runs are exactly 12 words (hopping b3, native b0, open b3,
svi-mgmt b0 ×2, svi-route b1 ×2 / b2, svi-up b1, svi-up b4, trunk-config b4, vlan-db b3, vlan-db b8, voice b0): the first places to add an event if the stillness scan complains. Subtitles: the real
`phraseChunks(say, 8, 72, 40)` (phone) and `(say, 9, 90, 40)` (desktop) on every SAY, plus static.mjs's "phone block too
wide" rule: **0 chunks over budget, 0 blocks too wide.**

| scene | beats | words | longest run | scene | beats | words | longest run |
|---|---|---|---|---|---|---|---|
| open | 4 | 141 | 12 | trunk-config | 8 | 395 | 12 |
| title | 1 | 16 | 7 | native | 6 | 252 | 12 |
| map | 3 | 120 | 10 | hopping | 9 | 365 | 12 |
| plan | 3 | 100 | 10 | svi-mgmt | 7 | 302 | 12 |
| switch-job | 6 | 213 | 10 | svi-route | 6 | 251 | 12 |
| vlans | 8 | 338 | 11 | svi-up | 8 | 394 | 12 |
| vlan-db | 13 | 550 | 12 | voice | 13 | 538 | 12 |
| tag | 12 | 527 | 11 | final | 6 | 214 | 11 |
| | | | | next1 | 2 | 50 | 7 |
| | | | | homework1 | 5 | 227 | 11 |
| | | | | **total** | **120** | **4,993** | ≈ 32.8 min at 152 wpm (≈ 30.8 at 162) |

**Length verdict (v2):** ≈ 33 minutes of narration (v1: 30), +401 words, all from the reviews (the SVI mechanism, the
status / line protocol beat, the five audit items, the reload misreading, the expansions, the exception, the lab-honest
hopping beat), minus the map's repeated exam line. Under the 40-minute ceiling.

Continuous motion that also covers runs (not counted by the script, so not relied on): frame chips running on links, the
moving class-plan bar, the PoE dots (voice b3). Other motion rules: one main mover per beat; each scene's set drawn from
its first frame; in-scene stage changes fire on the beat's first cue word (vlans b7 «lines», vlan-db b3 «ranges» and b7
«story», tag b2 «fields», b7 «Now», b9 «switches» and b10 «number», hopping b6 «twenty-nine», svi-route b4 «Compare»,
svi-mgmt b5 «done», final b3 «look-alikes», voice b2 «Ethernet», b9 «trouble» and b10 «scenarios»); a new full-frame
drawing only after the old one is at 0; every transition dissolves (no match cuts); no camera moves; never a ✕ and a ✓ on
one object at once (vlan-db b9 clears the port's ✕ before the ping's ✓; svi-mgmt b5 clears the reply's ✕ before the
reply's ✓; svi-up b4 clears the ping's ✕ on «back»).

**Number checks (scratchpad p22/checks.py, Python `ipaddress` and arithmetic: v1 50 PASS + v2 47 PASS, 0 FAIL):** v1's
list (the subnets, the /29 = .232–.239 with .233 / .234, 10.61.x leases, 2¹², 1,518 / 1,522, 16 + 3 + 1 + 12, reading
times, labDesc / labPanel / map lengths) plus v2's: every phone line the reviews flagged ≤ 40 characters (the real IOS
"Administrative Mode: static access" 34 and "Negotiation of Trunking: Off" 28, "trunks: switchport nonegotiate" 32, "sw trunk
allowed vlan 10,20,30,99" 33, the two-line phone CDP log 36 / 31, the PairCard and StackBoard phone lines, "Can't reach
L2 switch from other subnet" 39, "CoS = the value in the PCP" 26) · the desktop CDP log's two lines 66 / 59 mono characters
≤ 880 units · the route line 44 characters (≈ 502 units) in the 530-wide card · PhoneSteps texts ≤ 27 (the longest "2 ·
VLAN 50 · CDP/LLDP-MED" 26) · StackBoard desktop texts ≤ 44 · BitCells 32 cells × 22.5 = 720 (x 120–840); phone 2 × 16 ·
phone labPanel 396 … 546 / 574 / 602 / footNote 630 ≤ 640 · DoubleTagFrame phone 152 ≤ 160 · the audit ticks number 1 →
5.

## Pronunciation watch-list (Part 1, in context; the chapter list is in "Shared sections")
Phonemize every entry IN ITS WHOLE SENTENCE before recording; add SPOKEN fixes only where the reading is wrong.
- **Acronyms in this part's sentences:** "an IP phone" (open b0, voice b0: "I P"); "from DHCP" (open b1); "eight oh two dot
  one Q tags" (open b3, tag b1, pin); "SVIs" (map b1, title, next1: "S V I's"); "called the TPID, the tag protocol
  identifier" (tag b2), "the PCP, the priority code point" and "the class of service, or CoS" (tag b3: "C O S"), "the DEI,
  the drop eligible indicator" (tag b3: must not read "day"), "the VLAN identifier, or VID" (tag b4: must not read "vid");
  "and QoS uses it" (tag b3: existing fix); "a protocol called DTP" (trunk-config b6); "like CDP, Cisco's discovery protocol"
  (native b1); "over SSH or SNMP" (svi-mgmt b0); "only IT devices" (svi-mgmt b3: "I T", must not read "it"); "Power over
  Ethernet, or PoE" (voice b3); "with CDP, or with LLDP-MED, the vendor-neutral LLDP extension" (voice b4); "the tag's PCP
  field: the CoS value" (voice b5); "in its default VTP mode" / "VTP is Cisco's protocol" (vlan-db b10–b11); "a voice VLAN
  with QoS" (voice b10, final b2).
- **Names:** "BldgSW" ("building switch"; possessive "BldgSW's" in vlan-db, native, trunk-config, svi-up: "building
  switch's"); "BldgSW2" (native b2, hopping: "building switch two"; check it isn't caught by the BldgSW rule first);
  "NewBldg" (2.1's fix: "new building"); "BldgR2" (2.1's fix); "CoreSW" ("core switch"); "StaffPC2", "ExamPC2", "LobbyPC",
  "ImagingPC", "StaffPC", "ExamPC", "LabPC" ("staff P C two" etc.); "PC A" / "PC C" (switch-job b1: the existing "P C eh"
  fix; check "PC C" reads "P C see"); "Dana"; "headquarters".
- **Words and commands:** "vlan dot dat" (vlan-db b1, b4, pin: "vee-lan dot dat"); "VLAN zero zero four zero" (vlan-db
  b10); "switchport mode access", "switchport access vlan twenty" (vlans b7: "switch port"); "show vlan brief" (vlans b7,
  vlan-db b8); "switchport mode trunk", "show interfaces trunk" (trunk-config b0–b1); "Cisco's older trunk format, ISL" (trunk-config b0, v2.2:
  "I S L", must not read "isle"); "switchport trunk encapsulation dot1q" is on screen only, never spoken; "switchport trunk allowed vlan"
  (trunk-config b3); "allowed vlan seventy" (b4); "switch spoofing" and "switchport nonegotiate" (b6: "non-negotiate");
  "negotiation of trunking, off" (b7); "interface vlan" (svi-mgmt b1, svi-route b1, svi-up b5); "ip default-gateway"
  (svi-mgmt b4: "I P default gateway"); "ip routing" (svi-route b1, b5: "I P routing"); "Show ip interface brief" (svi-up
  b1); "line protocol", "administratively down" (svi-up b1, b4); "Vlan fifty" (svi-up, voice: "vee-lan fifty"); "type the
  command no shutdown" (svi-up b5); "router-on-a-stick" (plan b1, homework1 b1: "router on a stick"); "the hex value eight
  one zero zero" (tag b2); "Two to the twelfth" (tag b5); "Fast Ethernet zero slash two / three" (vlans b7, tag b7,
  vlan-db b8, svi-up b3, voice b2); "G zero slash one / two" (trunk-config, svi-up b5); "brightwater two dash two dash vlans"
  (homework1 b1).
- **Numbers:** "VLAN nine ninety-nine" (vlan-db b5, native, hopping, homework1); "one thousand two to one thousand five"
  (vlan-db b4); "one thousand six to four thousand ninety-four" (vlan-db b4); "four thousand ninety-six" / "four thousand
  ninety-five" (tag b5); "one thousand five hundred eighteen" / "one thousand five hundred twenty-two" (tag b10); "one
  seventy-two dot sixteen dot forty dot two thirty-two, slash twenty-nine" (svi-mgmt b2); "ten dot sixty-one dot fifty dot
  twenty-one" (open b1, voice b6); "an hour and a half" (homework1 b0).

## Component changes (shared code; every chapter's frames that use them must be re-checked)
- **C1 · np-2-1d.js: export `TagFrame`** (today a plain `function`). An export only; 2.1 Part 2's frames are unaffected.
  DoubleTagFrame COPIES its drawing code into np-2-2.js rather than adding a second cell to it.
- **C2 (v1) is DROPPED (v2, motion M3 / phone M2):** KIT's `starLayout` isn't used; switch-job draws its own star.
- **C3 · lessons.js:** `LESSONS['network-plus']['2.2']` becomes `[{ ...LESSON_NP_2_2, audio }, { ...LESSON_NP_2_2B, audio
  }]` from the new ch-2-2-lesson.js / ch-2-2b-lesson.js (the legacy v1 ch-2-2-lesson.js and ch-2-2-audio.js are REPLACED:
  the same file names are reused for Part 1, so the legacy content is overwritten in the build commit; the old mp3s in the
  `lessons` bucket at network-plus/2-2 are left, unreferenced); `PATHS['network-plus']['2.2']` as in Shared sections.
  CLAUDE.md's description of ch-2-2-lesson.js / ch-2-2-audio.js (the 2.2 pilot, Phases 183–185) is rewritten in the same
  commit.
- **No other shared change (v2, lead decision 6):** np-1-5 RowTable, np-1-7 LookAlikes and BitCells, np-1-6 Hull, BldgMap,
  CmdCard and teach.js are used as they are (no chain arrow: plan b2 uses rowPulse; the homework footNote uses teach.js's
  existing `footNote`), except ONE default-off teach.js `class-plan` option that Part 2 adds and both intros pass:
  `labLabel { labId: text }` (replaces a lab row's label; Part 2's Component changes and alignment item 20; no shipped video
  passes it, so their frames are unchanged). CoreMap's per-scene geometry override lives in the
  NEW np-2-2.js (`coreGeo`), so no shipped frame can change.

## New components (build risk and what each reuses)
- **CoreMap** (np-2-2.js, both parts) — Dev / Link / Hull (np-1-6), Glyph `deskphone` (np-1-2) at s 2.2, L3Badge; the
  zoom bubble (the cutaway, v2), the WallJack, the Vlan50 box and `coreGeo(P, layout, overrides)`. Medium risk: lint every
  override (svi-route / svi-up's shifted `core`, Part 2's default `core`).
- **FrameBar** (np-2-2.js, both parts) — a row of cells with the tag slide, typeGhost, zoom lines and sizes; low-medium
  risk now the ruler is np-1-7 `BitCells` (CHECK its `geo` accepts x0 120 / x1 840 and a bracket label above the row).
- **SwitchPair** (np-2-2.js, both parts) — Dev, Link, Hull; desktop and phone label lanes fixed in v2 (number-only phone
  end tags, trunk labels under the trunk); Part 2 adds the most props.
- **DoubleTagFrame**, **WallJack** (np-2-2.js) — a copy of TagFrame's drawing with two cells (medium); a 28 × 22 glyph (low).
- **The local star**, **LearnCard**, **AuditCard**, **VlanLine** (np-2-2a.js) — card shells on np-2-1d `Card` / `Mono`
  (copied: not exported) or np-1-4 LogLines; LearnCard copies the look of 1.1's `switch-learn` MAC table; AuditCard has an
  `allDone` footer; VlanLine takes the whole frame in vlan-db b3–b6 (not to scale, tagged so).
- **IfBriefCard**, **StickVsSvi**, **PhoneSteps**, **StackBoard**, **PairCard** (np-2-2b.js) — IfBriefCard on CmdCard with
  three column headings and per-row retype; StickVsSvi two fresh mini drawings (never a scaled-down BldgMap group), the
  split bar beside the trunk; PhoneSteps = np-1-7 StepList `numStyle: 'dot'`; StackBoard and PairCard are small local card
  layouts (low-medium risk), replacing np-1-5 RowTable and np-1-7 LookAlikes for this scene.

## For the build (checks the plan can't settle)
1. **Replace the legacy lesson in one commit:** ch-2-2-lesson.js (v1 pilot) and ch-2-2-audio.js are overwritten by Part 1;
   Part 2 is ch-2-2b-lesson.js; lessons.js and CLAUDE.md change with them (C3).
2. **phraseChunks** was run on every SAY of this plan (0 problems); re-run after any narration change, and run static.mjs's
   phone-block rule.
3. **Phonemize** the watch-list in context (Shared sections + Part 1 list) and add SPOKEN fixes before recording; especially
   BldgSW / BldgSW2 order, DEI, VID, CoS, IT, LLDP-MED, vlan.dat, nonegotiate, "no shutdown".
4. **Packet Tracer check for alignment item 8:** confirm the phone's and LobbyPC's first DHCP leases on CoreSW are
   10.61.50.21 / 10.61.10.21; if not, switch the open b1 and voice b6–b7 addresses to "10.61.50.x" / "10.61.10.x" (the
   narration then says "an address in the fifty network" / "the ten network").
5. **Lint np-2-2.js alone first** (CoreMap `desk`, default `core` and Part 1's shifted `core`, the zoom bubble, FrameBar at
   each of its three placements, SwitchPair single link with both label-lane sets, DoubleTagFrame; desktop + phone; every
   label on; the longest texts either part gives them), then freeze its props; Part 2's [P2] extensions in the same pass.
6. **The phone layouts with the most in them** (check their frames first): tag b2–b6 (the two-row ruler with names, values
   and DEI one line lower), vlan-db b7–b10 (LabPC + NewBldg + CmdCard), native b2–b4 (number-only end tags, the hulls, the
   two-line log), svi-up b1–b5 (the lower-band sequence per beat), voice b2–b7 (CmdCard + the growing step line), final
   (six stacked rows at an 86 pitch), homework1 (the panel at a 30 pitch + the footNote at y 630).
7. **Stillness:** the 14 runs of exactly 12 words (Motion plan check) are the first places to look if stillscan reports a
   gap; add an event on a spoken word there, never a placeholder before its word. Every "glow" keeps its 2–4% halo pop.
8. **The dock chip** must leave with the title's dissolve (title-icons doesn't draw it) and return only in voice b0.
9. **Packet Tracer check for alignment item 13:** Fa0/3's link light during Lab 29 step 2 (the video draws the ✕ at the
   port either way).
10. **Phone class-plan rows:** Lab 31's row label comes from `labLabel` ("Lab 31: A Switch That Routes"); its description
    line "~60 min · L3 switch + phone + PortFast" (38 characters) must fit one line; if not, "~60 min · L3 switch + phone + edge" (plan scene note).
11. **v2.2 placements to confirm on the first capture** (the plan gives coordinates; the round-2 reviewers asked for these
    frames to be looked at first): tag b2–b6 (the caption lane at y 420 vs b4's chips at x ≥ 600; phone DEI start-anchored
    at x 150 with its 6-unit leader), voice b5 (the "with QoS on" frame at x 450–600 / phone x 330–510; phone N6 offered
    the alternative x 30–140, y 150–232 left of fa3, to use if the right-hand frame crowds the phone's pool tags in b6–b7),
    voice b4 (the phone chip's two lines at (172, 244 / 268) vs the wall jack), hopping b6 (the two "999" tags at (430,
    140) / (530, 140) vs both trunks and the merged chip-hull), native b3 (the amber "VLAN 1 = VLAN 999?" under the trunk
    vs the hull tops; phone arc label at (270, 332)), svi-mgmt b5 (the two-line chip and checks at x 580 before the
    AuditCard takes that column), svi-up b1 (three caption lines under the card, gone before the checklist).
12. **Phone N17 CHECK:** the homework pages row's two description lines at the 30 pitch must end above the panel's first
    item (y 396); if not, shorten the pages description's phone form (the four parts stay, the wording shortens).
13. **Phone N15 CHECK:** svi-up's phone IfBriefCard at y 436–590 in b1 (header, caption line, three rows) must clear the
    lower band's next item; it folds back to row 3 at b2 «three» as planned.

## Notes for Part 2 (decisions settled by this file; Part 2's R1–R9 answered in v1.1)
- R1 (map item order) **adopted**; R2 (Part 2's intro heights) **adopted**; R3 ("port twenty-three" after the full name)
  **adopted for both parts**; R4–R6 (SwitchPair / CoreMap / FrameBar [P2] props) **adopted** as written in Part 2's file;
  R7 (np-2-2c/d/e.js) **adopted**; R8 (Part 2's alignment items) **adopted** as items 14+ in the one list (v2: item 13 is
  Part 1's "goes dark" CHECK); R9 (shared acronyms) **added** to the chapter pronunciation list.
- **v2 changes Part 2 should know:** CoreMap now has `coreGeo(P, layout, overrides)`; Part 2's default `core` geometry is
  unchanged (Part 1's svi-route / svi-up pass an override). SwitchPair's phone end tags are NUMBER-only and trunk labels sit
  under the trunk (Part 2 passes its own positions, but the phone rule is the same: two "native 999" tags don't fit a 168-unit
  trunk). DoubleTagFrame and WallJack exist in np-2-2.js. FrameBar no longer draws a ruler (Part 1 uses BitCells); its
  `sizes` and Part 2's `mtuBracket` / `totalBracket` / `jumboRow` are unchanged.
- Part 1 defines (and Part 2 may use without re-teaching): the 802.1Q tag and the 12-bit VID (Part 2's bridge-id recalls
  "the same 12 bits"), **the PCP field holding the CoS value** (one name per thing), the 1,518 / 1,522 sums, the native VLAN
  and the CDP mismatch log ("and spanning tree may even block the link": Lab 30 step 6), **status vs line protocol and
  "administratively down"** (useful for Part 2's err-disabled port), the SVI rule, the voice VLAN and the desk (Lab 31 step
  3), BldgSW2 and ImagingPC as "the imaging room's switch", switch spoofing (named in trunk-config b6).
- Part 1 never mentions PortFast, BPDU guard, speed, duplex, link aggregation's mechanics, STP roles or MTU beyond the
  frame sums; switch-job b4–b5 and map b0 name them only as next class's topics, in Part 2's item order.
- **One naming note:** Part 1's switch-job card is `LearnCard` (np-2-2a.js), so Part 2's `MacCard` (np-2-2c.js) keeps its
  name without a clash.

## Self-check against the build rules (docs/video-build-standard.md; APPROVED v2.2)
- **Teaching:** every major idea has what → how → a Brightwater example → a second angle → why (VLANs: BldgSW's three VLANs
  → the contained broadcast → three reasons → the access port with its one exception; database: vlan.dat → the reload
  misreading → delete VLAN 30 → assigning creates VLAN 40 → VTP; tag: the fields → ExamPC's frame to NewBldg → LabPC's frame
  to ImagingPC (Lab 30) → sizes; trunks: allowed lists → the replace trap → DTP / switch spoofing / nonegotiate; native:
  match (Lab 30's mismatch) → not VLAN 1 (double tagging) → the fix and what Lab 29 does; SVIs: the mechanism → BldgSW's
  management → CoreSW's routing → the two words and the line protocol rule (Vlan50, Fa0/2) → BldgSW's Vlan99; voice: the
  desk's five steps in physical order → the two scenarios). Teacher voice: first person, check-ins, three spoken guesses
  answered in the next beat with praise, what to memorize (vlan-db b6, tag b6) and what can wait (VTP). ✓
- **Class framing:** title → map → plan (intro, all 8 rows) … next1 (map closing) → homework1 (rows + Lab 29 panel with its
  step numbers, start file, the file it saves, time, evenings). ✓
- **Facts match the chapter and the labs:** the addresses table is the labs'; 13 alignment items filed with the video's
  choice for each; v2 fixed the five lab mismatches the reviews found (vlans b3 scope, the spare ports, Lab 29's picture
  in hopping b6, the voice card's mode access, the save file). ✓
- **Said → shown:** every beat has a table, every row a cue word spoken in that beat (checked by script), a desktop
  element and a phone note. ✓
- **Motion:** one main mover per beat; sets drawn from frame 1; stage changes with the old picture at 0 first; longest quiet
  ≤ 12 words; red for faults only; dissolves only. ✓
- **Phone:** layouts per scene with coordinates; labels ≥ 19; real IOS lines where they fit, phone short forms only over 40
  characters; no empty half-screens. ✓
- **Marks:** none planned. ✓ **Cues:** keys scene-scoped, unique (script). ✓ **Predicts:** three, each answered aloud. ✓
- **Homework hand-off:** Lab 29's row says its time and start file; the footNote names the file it saves; the labPanel lists
  its steps; LabStrips name the step where an idea is taught; Labs 30–31 pointed to with "after next class". ✓

## Review log
- **v1 (2026-12-21), DRAFT:** written in parallel with Part 2 (docs/video-plans/network-plus-2-2b.md). Shared sections
  written first; Part 2's file appeared during the work and its requests R1–R9 were read and adopted (map item order,
  intro heights, port wording, [P2] props, three Part 2 scene files, its alignment items, shared acronyms), and the Lab 31
  title finding (alignment 12) is from Part 2's plan b2. The lead's story fix (commit 24f8549: 10.61 = headquarters)
  was applied to this file by the lead (commit 9e07a52).
- **v2 (2026-12-21), IN REVIEW:** the five plan reviews (/tmp/lesson-review/plan-network-plus-2-2-p1/review-*.md) applied
  with the lead's eight decisions. Re-checked by script: plancheck.mjs (every cue word found, 0 duplicate keys, longest
  quiet run 12 words, phraseChunks(say, 8, 72, 40) and (9, 90, 40) 0 problems) and checks.py (97 PASS, 0 FAIL). 4,952
  words, 120 beats, ≈ 32.6 min at 152 wpm.

| Reviewer | Verdict | MUST-FIX → what changed |
|---|---|---|
| **SME** (297 claims + 165 screen texts; 2 WRONG, 15 IMPRECISE, 3 CHECK) | strong plan, 3 MUSTs | **M1** the Vlan50 SVI flips in voice b3 when the powered phone's port links up ("The phone boots, its port comes up, and look…"), and b6 says the DHCP request arrives on the up SVI; Goals, Story and Addresses reworded. **M2** final b3 "one data VLAN, untagged, plus a phone's voice VLAN if it has one" (with lead decision 1, also vlans b6 and voice b8). **M3** vlans b3 "floods it only where VLAN twenty goes: here, up the trunk…" + b0 says BldgR2 is set aside; trunk-config b2 is now the callback ("ExamPC's broadcast from earlier climbed this cable too"). |
| **Master teacher** | strong plan, 4 MUSTs | **M1** svi-mgmt b1: "Think of it as the switch plugging itself into one VLAN… any port that carries that VLAN can reach it", drawn as a lead from the SVI box into the switch and a frame reaching it; svi-up b2's callback "No live port, no way in". **M2** a new svi-up b1 decodes status vs line protocol aloud; svi-up b4 "Not administratively down: you shut the port, not the SVI"; the pin says "line protocol". **M3** vlan-db b0 names all five audit items; ticks are numbered with a running count; trunk-config b7 says "last step", not "last item"; svi-mgmt b5 "all five done, and that's Lab twenty-nine, start to finish" with the whole card on screen. **M4** the queue drawn inside an amber "with QoS on" what-if frame; voice b7 "Two networks, one port, and voice marked for priority"; voice b9 "once QoS is turned on". |
| **Blind beginner** (21 / 21 quiz items TAUGHT, 0 guessed) | very clear class, 5 MUSTs | **1** access port = one DATA VLAN, voice as the one exception (vlans b6 forward point, voice b8, final b3). **2** svi-up b5 "you have to type the command no shutdown". **3** the status / line protocol beat (svi-up b1). **4** the audit count (as teacher M3). **5** one name per thing: tag b3 "the PCP… The number in it is the class of service, or CoS"; voice b5 "puts five in the tag's PCP field: the CoS value". |
| **Motion designer** | layout-heavy, 18 MUSTs | **M1** tag b2 stage change: map to 0, FrameBar at the top, the ruler = np-1-7 BitCells (32 real cells), coordinates for every value, note and chip; b7 bar to 0 THEN map returns. **M2** tag b9 map to 0 before the SwitchPair (one BldgSW, one LabPC); b10 FrameBar centered. **M3** switch-job's star drawn locally (C2 dropped), LearnCard with three footer lines. **M4** svi-mgmt geometry (SVI box, CmdCard left of the trunk, two small VLAN 99 hulls, the arc arrow, the ghost switch), BldgR2 hidden. **M5 / M17** svi-route and svi-up share a shifted `core` (coreGeo override): IfBriefCard and checklist in the right column, fileTag and ip routing right of CoreSW, the route card clear of the PC links. **M6** voice layout: the two-line Vlan50 box, pool-tag slot, the parked CDP chip, the CoS tag's place, the Fa0/3 retype, the CmdCard leaving with the steps. **M7** fa3 unplugged until «plug»; the open's desk outline at 40%. **M8** the VlanLine takes the whole frame. **M9** the AuditCard leaves on «ranges» and returns whole in svi-mgmt b5. **M10** StackBoard and PairCard (local). **M11** hopping b6 draws Lab 29's routers and trunks. **M12** "→ Lab 29" moved to item 2's line. **M13** native label lanes, two-line log, hull positions with a "spare port" source. **M14** trunk tags and the parked TagFrame left of / above the elbow risers. **M15** step and slot texts grow on their words. **M16** a NewBldg stub for the ping; the restored ping starts on «comes». **M18** DoubleTagFrame (a copy of TagFrame). |
| **Phone learner** | fuller than earlier plans, 13 MUSTs | **M1** SwitchPair phone: number-only end tags, "native VLAN" under the trunk, labTag end-anchored (516, 120), hulls y 240–296, switch names y 222. **M2** switch-job's phone coordinates stated. **M3** tag's phone stage (two-row ruler, DEI one line lower, "voice: CoS 5" in the top lane, chips and sum placed). **M4** voice phone: Vlan50 box right of CoreSW, pool tags, b0–b1 tags in the lower band, CoS as the step line's second line, the zoom bubble. **M5** open's priority / download chips under the addresses. **M6** final's six stacked rows at an 86 pitch with ≤ 40-character forms; PairCard (lead decision 6 instead of a LookAlikes `split` option). **M7** the real IOS lines on the phone. **M8** svi-mgmt phone: BldgR2 hidden, two small hulls, checks in the lower band. **M9** two-line VLAN tags; port tags at 55%. **M10** vlan-db's phone flash box with stacked chips and the label clear of BldgSW's name. **M11** hopping's spare-port label under the attacker; the phone LabStrip title and sub. **M12** svi-route phone fileTag in the lower band, StickVsSvi panels re-spaced. **M13** SVI boxes name-only on phones; svi-up's lower-band sequence per beat. |

**SHOULD-FIXes taken (cheap and a learner would notice):** SME S1 (ordinary end devices; the phone tags), S2
(nonegotiate), S3 (real IOS lines), S4 (spare ports stay in VLAN 1 in the lab), S5 (LLDP-MED = an LLDP extension), S6 (the
3560 encapsulation note), S7 (the reload misreading), S8 (STP may block), S9 (BldgSW2's log label), S10 (mode access on the
voice card), S11 (CoS = the value), S12 (wording, with a build CHECK), S13 (VTP transparent or off), and the low notes on
switch-job b4, vlan-db b5 ("tonight in the lab"), tag b2 ("for this tag"), the pin's drop bit, svi-route b0
("renovation"), trunk-config b7 ("last step"), switch spoofing, the alignment "three words" slip. Teacher S1–S4, S5 (CDP
gloss), S6, S7, S8 (the map's repeated line cut), S9 (final b2 a short callback), S10, S11 (through b6), S12 (homework
sentence on page 6's addresses), S13. Beginner S1–S11 (all). Motion S1–S15, S16 (in vlans b5 and voice b9), S17, S19–S25;
S18 through the footNote. Phone S1–S13, S15; S14 kept as a build CHECK.

**Declined (one line each):**
- SME low "switch-job b3 'flood when unsure' omits broadcasts": b2 says broadcasts aloud; the three-word line is a memory aid.
- SME low "vlan-db b3 normal range is 1–1005 on Cisco": the video follows the chapter's own table (2–1001 = yours).
- SME low "tag b0: the router's end isn't a trunk port": matches page 3's wording; fine at this level.
- SME low "native b1 CDP / DTP travel in the native VLAN (CHECK)": matches page 4 word for word; no change while the
  chapter says it.
- Teacher S5's CHECK ("an unmanaged switch on a trunk" as the tag-unaware example): not confirmed by the SME; the abstract
  wording stays.
- Phone M6's LookAlikes `split` option: replaced by the local PairCard (lead decision 6: no change to shared components).
- Phone M3's "keep the map in tag b2–b6": superseded by motion M1's stage change and BitCells (lead decision 6).
- Motion S16 for open b3, switch-job b4–b5, native b5 and voice b10: those slots carry new words (settings, families,
  symptoms, scenarios), not a restatement of what the picture already shows, so they stay.
- Motion CHECK on the map's exam tag at y 508: moot (the tag moved to switch-job b5).
- Motion S18's `descAppend` on the Lab 29 row: replaced by the footNote (no teach.js question to settle).
- **v2.1 (2026-12-21):** Lab 31's long row label now uses Part 2's new default-off teach.js option `labLabel {
  'ch2-2-switch-that-routes': 'Lab 31: A Switch That Routes' }` (Part 2's alignment item 20), the same text Part 2 passes,
  instead of `rowDesc`, which teach.js ignores on phone lab rows (Shared sections, alignment 12, plan scene, Component
  changes, For the build 10). Part 1's homework scene has no Lab 31 row, so nothing changes there. Plan check re-run: 0
  problems.
- **v2.2 (2026-12-21), APPROVED:** the "Confirmation (v2.1)" sections of the five reviews
  (/tmp/lesson-review/plan-network-plus-2-2-p1/review-*.md). **Verdicts: SME APPROVE WITH NOTES · master teacher APPROVE
  WITH NOTES · blind beginner APPROVE WITH NOTES · motion designer APPROVE WITH NOTES · phone learner APPROVE WITH NOTES; no
  blockers.**
  - **Narration** (every cue word still spoken; new or re-keyed cues marked): trunk-config b0 gives the real reason for the
    extra line, "A switch like CoreSW… also speaks Cisco's older trunk format, ISL, so it needs one more line first, to
    pick the standard tag" (no more "Bigger switches"; new «CoreSW», «ISL», «line#2→line0b», «standard»; the phone shows
    the full `switchport trunk` / `encapsulation dot1q` on two lines). The audit ticks name their item: trunk-config b3
    "Trunks, done: two of five", b7 "The desk ports, done: three of five", svi-mgmt b5 "Remote management, done: five of
    five" (new «Remote»; «five#2→all5»); no line says "done" twice. hopping b7 adds "that's safe now, because the native
    VLAN is nine ninety-nine" (new «safe», «ninety-nine»). vlan-db b11 explains transparent ("where a switch won't take
    other switches' lists"; new «transparent», «lists»). svi-up b1 adds "which it shows as administratively down" (new
    «administratively», key administratively1). vlans b4 is two sentences (the router holds the rules; "So is a layer
    three switch…"; «rules» now before «three»). vlan-db b2 "so unsaved port settings are gone" (new «running» to keep the
    run ≤ 12).
  - **Layout:** motion N1 (tag: one caption lane for the spelled-out names, DEI's value y 364, "voice: 5" at (500, 388)),
    N2 (voice b5's QoS frame off the Fa0/3 tag, "CoS = PCP value", two-line exception tag, three-line legend, two-line
    scenario symptoms, "gw .1" under the address, b5 tags leave on «Four»), N3 (svi-mgmt tag above the box; chip and checks
    top-right, fading on «Remote»), N4 (BldgR2's tag right of BldgR2, chip and hull one object, explicit "999" tag
    positions), N5 (native: no desktop bracket, amber hulls + "VLAN 1 = VLAN 999?"), N6 (svi-up headings, captions under
    the card, b4 chip in the top lane), N7, N8, N9, N10, N11 and the small notes (196, 330) / (360, 470); the remaining
    parts of M1, M6, M13 and S23 are these. Phone N1–N17 all applied in the plan (N2, N3, N5–N8, N13, N14 as required;
    N1, N4, N9–N12, N15–N17 as simple coordinate or text changes).
  - **Moved to "For the build":** item 11 (the v2.2 frames to look at first, incl. phone N6's left-of-fa3 alternative for
    the QoS frame, kept as the fallback because motion N2 places it right of fa3), item 12 (phone N17's pages-row CHECK),
    item 13 (phone N15's card height CHECK).
  - **Checks re-run:** plancheck.mjs: every cue word found, 0 duplicate keys, 0 chunk or wide-block problems, longest
    quiet run 12 words (the same 14 runs of 12). checks.py: 50 + 47 + 34 (new v2.2 checks: the audit counts spoken once
    each, no double "done", the new narration present, every new phone text and desktop anchor within its limit) PASS, 0
    FAIL. 4,993 words, 120 beats, ≈ 32.8 min at 152 wpm (≈ 30.8 at 162).
