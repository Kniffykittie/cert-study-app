# SME review: Network+ 3.1 Part 2 "Changing It Safely" (round 1)

Method: every narrated beat (22 scenes, 130 beats) checked against chapter pages 8–12, the official 3.1 objective bullets, Labs 39, 40 and the start of 41, and the Part 1 transcript. Frames: all 22 desktop scenes sampled (387 of the 870 captured frames, 2–3 per beat); phone sheets read for retire, versions, running and homework only.

**Claims checked: 361 · WRONG: 1 · IMPRECISE: 7 · exam-term gaps: 2**

Overall: technically strong. EOL/EOS, the update order, the eight change stages, the trunk replace/add behaviour, the spanning-tree wait after the backout, vlan.dat, type 7 passwords and running/startup are all right, and every lab and homework statement matches the lab files.

## Ranked MUST-FIX

### 1. versions b3: the video answers a "should" question with the backup (IMPRECISE, costs exam points)
- Quote: "The technician in last class's storm asked, what settings **should** this switch have? Last night's **backup** is where you start."
- Why: the next beat teaches "Golden answers, what **should** it be?", b5 says "remember three words: now, then, should", and which b3 tells the learner to "listen for the word: then, or should". The keyword the video wants tied to golden is first tied to backup, 15 seconds before golden is introduced. A learner using the keyword method would pick "backup" for "What should this switch's configuration be?". (Restoring last night's copy is the right first action. Only the question it is attached to is wrong.)
- Replace the last two sentences with: "The technician in last class's storm had a switch with settings missing. What did it have before? Last night's backup is where you start."
- Cue words storm, backup#2 and start all survive. The "What settings?" card (backup, then "backup + golden" in b4) can stay.

### 2. hash b2: narration contradicts the codes on the screen (WRONG)
- Quote: "A completely different code, from the first character to the last."
- Frame: hash b2 +10.3 s to +13.0 s shows `37cc 3ca7 b9ff …` over `ccbc ae80 c2c7 …`. The 4th character is **c in both**, and the yellow "different" underlines visibly skip it.
- Why: these are real SHA-256 values, and about 1 hex character in 16 matches by chance. "Every character differs" is not a property of a hash. Chapter page 9 says only "completely different", which is right.
- Replace with: "A completely different code. Nothing in it tells you that only one bit changed."
- Cue: last2←"last" needs a new word, e.g. "nothing" or "only". Leave the picture as it is.

### 3. running b6: "save it" as a free choice creates the drift the next scene condemns (IMPRECISE, clashes with Lab 40)
- Quote: "And then you decide: save it, or remove it."
- Why: saving a mystery line with no ticket is an unrecorded difference, which audit b3 defines as drift. Lab 40 step 1 says "keep it **through a change ticket**, or remove it", and step 2 then has the learner remove it.
- Replace with: "And then you decide: open a ticket and save it, or remove it."
- Cues save#2 and remove survive. On-screen label "save it" becomes "ticket + save".

## IMPRECISE (should fix, not blocking)

4. **audit b2**: "BPDU guard shuts a desk port when somebody plugs a switch into it."
 The trigger is a received BPDU, not the act of plugging in. An unmanaged switch that sends none won't trip it. Chapter 2.2 says "if a BPDU arrives", and the exam asks it that way.
 Replace: "BPDU guard shuts a desk port when a BPDU comes in, a spanning tree message. That means somebody plugged in a switch."

5. **rollout b2**: "often easy, because flash usually has room for both images."
 Fixed older access switches often don't have the room, and Lab 40 step 4 lists "check flash has room" as part of a good plan. The video never says to check.
 Replace: "On a switch, that way back is often easy, if flash has room for both images. Check that first, and leave the old one there."
 (The chapter's "Flash can usually hold both images" is softer but could gain the same check.)

6. **ticket b6 (picture)**: at +15.9 s to +16.7 s the second person's green cone lights up the yellow sticky note, then Approve is stamped. In window b1 that same note goes through unnoticed, and replaces b5 says "Nobody can check a sticky note". As drawn, the reviewer sees the problem and approves it.
 Fix: let the green cone light a plain "?" or a blank step, and keep the sticky note for window b1.

7. **window b5 (picture against words)**: "The backout plan tells you what to type, so you don't have to think." The card says "list back to 10, 20, 50", which is prose, not a command. Replaces b5 then teaches that prose in a plan is what caused the failure.
 Fix: on the window b5 backout card show `switchport trunk allowed vlan 10,20,50`. The ticket's own backout row could read `allowed vlan 10,20,50`.

8. **rollout b3**: "IDF2SW goes first … That way, a bad surprise hits one floor, and not the whole building."
 The order matches Lab 40, but IDF2SW is a 2960 and CoreSW a 3560, so they run different images. A clean IDF2SW upgrade doesn't prove CoreSW's file. The spare-of-the-same-model test in b0 does.
 Optional: "That way, a mistake in how you do it hits one floor, and not the whole building."

## Exam-term gaps (nothing false is said)

- **retire b5, "sanitize"**: clear, purge and destroy are taught correctly, but the umbrella word is never spoken or shown. Page 8 uses "sanitize"/"sanitization", and exam options say "media sanitization".
Replace the second sentence: "Wiping a server's disk is called sanitizing, and it has three levels." Cues disk and three survive.
- **hash b3, "integrity"**: the scene teaches an integrity check without naming it. Page 9 doesn't use the word either.
Optional: "And that's the check. It's called checking the file's integrity."

## Video against chapter
- No factual contradictions beyond items 2 and 5.
- Names match: backout = rollback, golden = baseline, CAB, maintenance window, drift, approved exception.
- Audit's six-line checklist is shorter than page 11's golden list (which adds VTY/SSH-only, NTP, standard VLANs, unused ports). The narration says "the checklist you'll use in Lab forty", which is exactly right.
- SW1's timeline (January order, March Sunday swap, support ending in May) fits page 8's "next spring".

## Video against the N10-009 objective
- All 3.1 bullets for this part are named: EOL, EOS, patches and bug fixes, OS, firmware, decommissioning, request process tracking/service request, and production, backup and baseline/golden configurations.
- Traps set up correctly: EOS as end of sale against end of support, backup is not golden, standard changes still get a ticket, emergency changes are documented after, startup-config is not a backup, baseline configuration against baseline metrics.
- The update order in the rollout b5 pin gives the same order as quiz Q13. The change order in replaces b7 fits Q7.

## Plan and homework against the class-plan rows and labs
- Pages 8–12, Lab 39 (~55 min, opens brightwater-3-1-docs.pkt, saves -change), Lab 40 (~50 min, opens -change, saves -golden), then the quiz at 80%: all match.
- Lab 41 does open brightwater-3-1-golden.pkt.
- "About two and three-quarter hours": 105 min of labs plus about 60 min of reading and quiz. Consistent.
- Lab 39: CR-1042, sticky note wording, exact command, 10.61.10.1, backout list, the 30-second wait, first lease 10.61.70.21, Fa0/10, passwords in the hints: all match.
- Lab 40: Fa0/24 description, six checklist lines, missing BPDU guard, standard change, IDF2SW then CoreSW, OldSW as the original clinic's spare, answering no to save on reload: all match, apart from item 3.
- SW1 (scene) and OldSW (lab) are kept clearly separate. No clash.

## Per-scene table

| Scene | Claims | Verdict | Note |
|---|---|---|---|