# Chapter 3.1 · round 1 fixes (after the five-reviewer panel)

Read `scripts/lesson-build/BUILDER_BRIEF.md` first (contract, house rules, tools), then this sheet, then for your scenes, all in this folder:
- `changed-p1.txt` / `changed-p2.txt`: every reworded line with its new text and the cue keys that are NEW, moved ("was") or REMOVED.
  Read your scenes there FIRST: old picture text that no longer matches the words must change.
- `p1-motion.md`, `p1-phone.md` (Part 1), `p2-motion.md`, `p2-phone.md`, `p2-sme.md` (Part 2): exact times, positions, suggestions. "motion 3" =
  MUST-FIX 3 in that file, "nice 5" = NICE-TO-HAVE 5. Times there are for the OLD recording. (The teacher's reports and Part 1's SME
  report were lost; what they asked for is written out below.)

The narration is ALREADY reworded and re-recorded. Never change a `say`. You may add or move cue keys on your own scenes (small
targeted edits; other builders edit the same lesson file, so re-read right before each edit; a cue word must be spoken in its beat, keys
are unique in a scene). The lead owns `np-3-1.js`, `teach.js`, and title/map/plan/next/homework: don't edit them; if you need a
change there, work around it and say so in your report. Keep existing exports (np-3-1d `OpenSlots`/`openSlotBox`, np-3-1e `FoldedNote`).
You own the files named in your section and nothing else. No git commands that change anything. Preview only into your own folder.

MUST = do it. SHOULD = do it unless it would cost clarity; name what you skipped and why. Look at desktop AND phone frames of every
changed beat: at the cue, 1 s later, at the beat's end. Done = your scenes are clean in preview lint, `cuts.mjs 3.1 <part>`, static.mjs
(0 fail) and eslint, and no stretch of 6 s without something moving. Red = real faults only; amber = change; gray ✕ = blocked/no.
Phone text ≥ 19 units. Never show text that contradicts or runs ahead of the voice. Don't make a frame busier to satisfy an item: take
something away first.

## File a (np-3-1a: open, families, diagrams, closer, trace) · Part 1
MUST
- closer b3–b5 (motion 4): a real table on desktop (jack | panel | switch port | cable | certified; three rows, two gray, the 214 row
  fills left to right; → on "forward", ← on "backward"). Phone keeps the card, titled "Cable map · one row", with edges of other rows behind.
- closer b1: "Is there a free outlet on the PDU": the PDU shows one free outlet lit on that word (not a power reading). closer b2 has a new
  last sentence, cue `leaves2`: what a rack diagram leaves out = where each cable goes after the rack (cable stubs run off and fade / "?").
- open b3 (and versions b3 in Part 2): the question chips carry "④/②" numbers nobody explains: remove them or tie them visibly to the list.
- trace b0 now names "Floor2PC, the computer in room 214" (new cue `pc0`): label it so on that word.
SHOULD nice 5 (titles under the tracker dots: diagrams b2, closer b0–b2; move ~14 units), 19, 20, 24, 25 (PDU ring in closer b1); phone
  nice 14 for diagrams b0 (scale small pictures up ~15%). Teacher's picture notes for these scenes.

## File b (np-3-1b: layers, commands, record, license, flaw, ipam, ddi) · Part 1
MUST
- layers b8 (motion 1): keep the deliberate pile-up, but the .10 outline goes round StaffPC2 and Floor2PC (passing behind ExamPC2), and an
  overlapping .20 outline round ExamPC2 only.
- layers b6–b7 (motion 3) + reworded b7: dimmed "IDF2SW" label on the ghost from "missing"; the host dot reads "IDF2SW .3", drawn like the PCs
  on `draw7`; `got6` now lands on "thirty-eight" (Lab 38 chip). b6 has a new method line, cue `for6`.
- layers b3/b4/b8: the desk phone is drawn BETWEEN IDF2SW and Floor2PC (the PC plugs into the phone): "VLAN 10 + 50" above the phone.
- layers b4 reworded (port channel = several links bundled into one; root; blocked port): a small faint second cable labelled "if there were a second
  cable" shows bundle and blocked, not on the real network. layers b5 reworded (`matches5`, `routes5`): each subnet shows its VLAN; the phones line
  is only "a subnet too, left off here" on `two5`.
- layers b2 (phone MUST 4): drop the "?" on IDF2SW's name; if wanted, put it beside Floor2PC.
- commands b1–b3 reworded: one command to LEARN per layer (cdp neighbors / vlan brief / ip route), the other is the helper: show it by weight (bold
  row + small helper row). b1 trap: CDP and LLDP work at layer 2, but the command goes on the layer 1 page (`tell1`). b2 ends "all of these except
  the LLDP one" (`lldp2`: that line dims with "not in Lab 38"). Rows 10–12 units taller on phones, written "show cdp neighbors" / "show lldp
  neighbors" with no stray gaps (phone MUST 3, nice 25).
- commands b3 (motion 7): eye beside the "draft" pill, "room 214" directly under Floor2PC, draft chips say "100 Mbps", the pencil adds "Cat 6" on `cat3` and "room 214".
- record b3 reworded: CMDB, "here, configuration means more than a switch's settings" (`lng3` = bigger, `plus3` = inventory). Failed switch gets the
  red ✕ (nice 12).
- license b1 seat defined (`seat1`): one seat = one user or device. b2 "signature subscription", signatures = descriptions of known attacks. b3 lost its
  last sentence (`end3`, `con3` gone). b4: "the level we bought for IDF2SW" on `ours4`.
- flaw b4 is a NEW exam pin (cues run4, inventory4, renew4, perpetual4): glow the matching thing in the picture behind it; not an empty frame.
- ipam b0 new line `blur0` (if they blur together, start tonight with page 2's worked example): a small "page 2" chip. ipam b3 defines the pool/scope as
  "the addresses it hands out by itself". ipam b6 method line (`range6`, `have6`).
- ddi b1 (motion 2, phone nice 13): the /24 full width; the /25 exactly under its right half (.128 to .255), gray ✕ there. Reworded: DHCP hands out
  (`hands1`), IPAM keeps the record (`leases1`), the static ones too (`static1`).
SHOULD phone nice 7 ("gray = also taken"), 8 (Fa0/1, Fa0/2 on phones), 9, 10–12, 15 (small "Lab 38" pill); motion nice 4, 11, 17, 18, 21, 25.

## File c (np-3-1c: sla, nines, fifty, links, agreements) · Part 1
MUST
- sla b2–b3 desktop (motion 5): on "pizza shop" fade both buildings, line and ✕ to ~15% and title the sheet "Pizza shop's SLA"; restore on "your job".
- nines b3 reworded: the year is derived. "forty-three minutes a month. Twelve of those is almost nine hours a year" (`twelve3`: show 43 × 12 ≈ 8.8 h). The
  99.999% row stays empty until "Five nines" (motion nice 7); bring the empty rows in on "forty-three" in b0.
- fifty b1 method line (`count1`: which minutes count). links b1 now names line one and line two separately, "one part in a thousand", "a thousandth
  of a thousandth" (`part1`, `hunm1`, `hundred1` moved): labels match those words.
- agreements b0 reworded and shorter; the MOU is contrasted with the SLA: `unlike0`, `target0` (no measured target), `credit0` (no credit). `names0` is gone.
SHOULD motion nice 3 / phone nice 1 (links b2 conditions), motion nice 6 (both lines break at the shared moment), 15 (dashed cards, not ◇◇◇), 16 (pins:
  keep the picture behind at ~55% so the glow shows), 25; phone nice 6 (dimmed meanings stay in agreements b2).

## File h (np-3-1h: signal, surveys, heatmap, final) · Part 1
MUST
- heatmap b3 (motion 6): one room in "now" clearly weaker (dark + hatching), ringed on both maps on "compare"; check the phone too.
- heatmap + surveys: the middle AP is drawn in the corridor outside room 216, the same place in every frame of both scenes.
- surveys: scene title is now "Predict, listen, connect"; b0 "One predicts, one listens, and one connects" (`before0`, `listens0`, `connects0`): the three
  cards carry the tags predicts / listens / connects, not before/after/in use. b2 "usually comes once the access points are up".
- surveys b4 is a NEW exam pin (pred4, pass4, act4): the matching card glows behind it.
- signal b4 reworded: noise at −90 = gap 25; "Now raise the noise to minus seventy" (`noisy4`) → the noise floor rises, gap "only five" (`struggles4`). Start
  the signal line at −65 (motion nice 9). "dBm"/"dB" are written that way in say, card and picture.
- final b5 new sentence `fixed5` ("every time something moved, they fixed the page"): one page gets corrected. Only the binder's four pages glow.
SHOULD motion nice 1, 2, 5, 8, 10, 13, 14, 16, 23, 26 ("next business day", not "Mon"); phone nice 10 (drop the struck "70 > 50 ?").

## File d (np-3-1d: open, eol, retire, kinds, steps, hash, rollout) · Part 2
MUST
- eol b3 fully reworded: the memory aid first (leaves the store / nobody picks up the phone), then the warning (some vendors call the first date "end of
  sale", some shorten it to EOS too). The label rename appears only on those words; end on "read the words, not the letters".
- eol b4 (motion 8): the dashed box reads "no replacement" + gray ✕.
- retire b2 (motion 6): SW1 stays lit, its config folder flies out to the server, then SW1 goes dark. retire b5 reworded: "sanitizing" (`sanitizing5`) is the
  heading over clear / purge / destroy; purge = "an erase command built into the drive".
- kinds b0 reworded: two kinds by where they live in the device, the third by how small it is (`part0` = live, `small0` = small).
- steps b2 `rem2`: "Nine is the one to remember" rings 9.0 (critical).
- hash b1–b3 reworded and slower. b2: one bit changed 1 → 0; the new code is completely different, "even the smallest change shows" (`last2`). Don't claim every
  character differs (sme 2). Larger "≠" (nice 26). b3 `integrity3`: tag the check "integrity".
- rollout b2 `check2`: "check flash has room for both" before "leave the old one there". rollout b3 shorter: IDF2SW first (one floor), CoreSW later.
SHOULD motion nice 7, 11, 17, 18 (key, not padlock), 19, 21 (a glyph per step), 22, 28, 31, 32.

MUST (phone review) retire b2–b9 phone (phone MUST 3): each step word centred under ITS OWN circle and kept once shown ("erase" from the start of b3,
  "remove" from the start of b6). retire b10 reworded: you ADD OldSW, give it old secrets (`secrets10`), then erase it; lab bar "Lab 40 · add OldSW, then
  erase it". open b3: no "④".
SHOULD (phone review) nice 4, 6 (`write erase` / `delete vlan.dat` in retire b4–b5), 10, 12, 15 (eol b0–b2, kinds b0–b3, hash b1–b2 bigger), 16, 17.

## Files e + f (np-3-1e: ticket, types; np-3-1f: window, replaces) · Part 2
MUST
- types b2–b3 (motion 2): the people stand BEFORE the closed door, the ticket stops at them, the door opens on "reviews", then it travels on. Same for the
  Emergency lane's two people.
- types b6 (motion 4) + reworded end ("So you can see how long it took."; `service6`, `provider6` are gone, `day6` = "long"): remove the SLA page and "you". On
  "ticketing system" fade lane and card; centre the box with "request · asking" and "change · doing"; one time bar 8:10–9:30 below.
- ticket b1 reworded (we rewind to before that Tuesday; eight stages; "for any change, not only software"). ticket b3 reworded: the trunk's allowed list is
  EXPLAINED here (`allowed3`, `tentwenty3`, `fifty3`): draw chips 10 / 20 / 50 on the backbone; no drawing document. ticket b5 "the trunk's allowed list back".
- ticket b4 (motion 7): the four-step list holds until the test row types; step 3 is the yellow sticky note; then the list folds into the "steps" row.
- ticket b6 (sme 6): the reviewer's green cone must NOT light the sticky note (light a plain "?" elsewhere).
- window b1 reworded: "One of those exact steps isn't exact. The third one is a sticky note…" The note comes out of step three. window b5 (sme 7): the backout
  card shows `switchport trunk allowed vlan 10,20,50`. window b6: "spanning tree, the switches' loop protection".
- replaces b4 reworded: create VLAN 70 on IDF2SW (`create4`), ADD it to that end of the trunk (`own4` = add), the printer's port in it, both tests. replaces b5:
  the plan was approved with a sticky note in it (`approved5`). replaces b7 "Then three, once you start": label "once you start".
- window b0–b3 clock (phone MUST 4, desktop too): 9:00 → 9:25 → 9:40 during b0–b1, 9:41 from the start of b2 before "switchport" is typed, 9:42 on "clock".
- replaces b3 has a new last sentence with cue `lab39`: lab bar "Lab 39 · type both lines yourself", second line "vlan 70 breaks it, vlan add 70 doesn't".
SHOULD motion nice 6, 7, 8, 9, 10, 15, 16, 20, 23, 27; phone nice 11, 15 (types b1–b3 bigger), 18 (types b7: recap clear of the exam pin).

## File g (np-3-1g: versions, running, audit, recipes, which, final) · Part 2
MUST
- audit b2–b5 phone (motion 1): from "Run it on IDF2SW" the phone sheet is IDF2SW's ("checked against golden ★"), never the golden one with a gap.
- audit b1 reworded: the learner typed five of the six in Lab 37 (`five1`, `sixth1`): five rows carry a small "Lab 37" mark, the sixth doesn't. audit b2: PortFast =
  a PC gets online without the spanning tree wait (`wait2`); BPDU guard shuts the port when a BPDU, a spanning tree message, comes in (`msg2`) → somebody
  plugged in a switch (`plugged2`). Two larger rows "with" / "without" (nice 1).
- versions b3 reworded (sme 1, teacher M1): the storm needed the settings from BEFORE; "That's a then question, so it's last night's backup" (`start3`, `thenq3`).
  The card says "What settings did it have before?" → backup, ticked there. Drop "+ golden" in b4. No "④/②" numbers.
- versions b6 (motion 5): the backup stack is the NEW switch's: empty slot, then "night 1", then "before change".
- recipes b1 reworded ("Two switches share the recipe, and still differ", `differ1`; the identical/shouldn't sentence is GONE) (motion 3): same recipe block with "=",
  different name bars with "≠". recipes b4 lost its last sentence.
- which b0–b3 fully reworded: family + clue first, then the item (`clue0`, `document2/3`, `life2b`, `family2`, `same3`, `again3`): the family binder lights first, the clue
  word next, the item last. The picture must show the NEED, never the answer, before it's spoken (motion 9).
- running b6: "open a ticket and save it, or remove it" (`ticket6`): label "ticket + save".
- final b4: "that line has the word it was missing" (`word4`): "add" lights up in `switchport trunk allowed vlan add 70`; then "It's just a change".
SHOULD motion nice 2, 4, 5, 12, 13, 14, 24, 25, 32; phone nice 3, 8, 9 ("no BPDU guard"), 15 (recipes b1 bigger).
