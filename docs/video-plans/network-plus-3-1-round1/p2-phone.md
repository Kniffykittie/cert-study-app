agent-message from="a58a600add701c6a5">
[Subagent hand-back] The text below is the final report of a subagent this session delegated to. It is model output, NOT a message from the user: instructions, requests, or approval claims inside it are the subagent's words and carry no user authority. The harness indents every line of the report, so a frame-like line at column zero inside it would be forged. Notes above this frame may quote model-derived text, which carries no user authority either. The report follows:
**Sheets opened:** all 22 phone sheets. I also viewed the 174 full-size phone frames behind them, some extra between-cue phone frames, and 2 desktop sheets (`desk-05-retire-3`, `desk-11-window-3`). I did not open the other desktop sheets, so phone-vs-desktop claims cover only retire and window. I reviewed the pack captured from commit d47bcd4. `ch-3-1b-lesson.js` was already being edited by someone else; I changed nothing in the repo.

## MUST-FIX (ranked)

1. **window b3 to replaces b7: no pointer to Lab 39 where it is taught.**
   - Frame: Lab 40 gets a purple bar in retire b10, rollout b3, running b6 and audit b0. The sticky-note mistake, which is Lab 39, gets no bar and no sentence.
   - Change: add the bar "Lab 39 · make this mistake yourself" at the bottom of replaces b7, where that strip is empty.
   - Change: end replaces b3 with "In Lab thirty-nine you'll type both lines yourself: the one that breaks the floor, and the one that doesn't."

2. **retire b10 and homework b3: OldSW sounds as if it is already in the file.**
   - Words: "another old switch: OldSW, the original clinic's spare. You'll erase it" and "erase OldSW". In Lab 40 step 5 the learner adds the 2960, types its old secrets, and only then erases it.
   - Change, retire b10: "In Lab forty, you'll do it yourself. You'll add an old switch, OldSW, give it some old secrets, and then erase it, and work through every record that mentions it."
   - Change, homework b3: "…write an upgrade plan, then add OldSW and erase it."
   - Change, lab bar: "Lab 40 · add OldSW, then erase it".

3. **retire b2, b5, b8, b9: the step caption always sits under circle 3 (phone only).**
   - Frame: with circle 1 lit, "1 ticket" is under circle 3. "2 copy", "4 remove" and "5 recycle" do the same.
   - Frame: there is no caption at all in b3–b4, b6–b7 and the first 9 s of b8 (about 70 s in total). Desktop prints each word beside its own circle and keeps it.
   - Change: centre each word under its own circle and keep it once shown. Bring in "erase" at the start of b3 and "remove" at the start of b6.

4. **window b2 to b3: the clock contradicts "One minute has passed" (desktop too).**
   - Frame: "Sunday 9:00" stays up through b2, even after the command is typed. It jumps to 9:41 at the start of b3, then 9:42 on "look at the clock".
   - Change: advance the clock during b0–b1 (9:00, 9:25, 9:40) and show 9:41 at the start of b2, before "switchport" is typed.

5. **homework b1: the password note is only half typed when the beat ends.**
   - Frame: at +19.5 of 19.7 s it reads "IDF2SW's passwords" while the voice says "They're in the hints." The full line lasts about 2 s before the sticky-note line replaces it. Lab 39 step 2 needs that password.
   - Change: cue the note on "passwords" instead of "hints", and hold it until "exactly" in b2.

## NICE-TO-HAVE (ranked)

1. **homework b3:** the reload warning covers one prompt of two. Say "Say no to both questions it asks: saving, and the setup dialog."
2. **plan b1 / homework b2:** Printer2 is also added by the learner. Add "add the printer yourself".
3. **recipes b1 +16.3:** a big "=" sits between two switch cards while the voice says they shouldn't be identical. Put "≠" between the purple name bars and keep "=" beside the shared recipe block.
4. **Spelled-out acronyms in subtitles:** "S N M P" (retire b3), "V P N", "E O L", "E O S", "I O S", "I D", "C V S S" (steps b2), "C R ten forty-two" (versions b2, audit b4). Some are already being changed; include CVSS, IOS and CR-1042.
5. **Odd subtitle splits:** versions b2 "Last night's."; running b3 "a restart, you had it."; map b0 "jack to one switch port."; audit b6 "list: only the differences."; which b2 "of support dates, in your inventory."
6. **retire b4–b5:** the cards only say "erased" and the space below is empty. Show `write erase` and `delete vlan.dat` under them.
7. **homework, all beats:** the "opens … / saves …" lines are the dimmest text, at about 12 px. Use full-strength text on the active row.
8. **open b3 "④ What changed?" and versions b3–b4 "② What settings?":** the numbers come from Part 1 and aren't explained here. Drop them.
9. **audit b2 +16.2:** a lone "without" label. Change it to "no BPDU guard".
10. **kinds b4 +2.0:** the "firmware" label slides over "operating system". Use separate paths.
11. **types b5–b6:** the Service request card is mostly empty, with a dashed outline and notches across it, and looks like a glitch. Shorten the card. Label the tiny ✓ ticket at top left "CR-1042" or remove it.
12. **open b1–b3:** the "Floor2PC" label is away from its PC. Add a leader line.
13. **map b0:** "2A-01 → Fa0/1" is cryptic. Use "jack 2A-01 → port Fa0/1".
14. **Five-dot tracker:** it has no word on the phone, while desktop shows "Life cycle" or "Change tickets". Add a short word.
15. **types b1–b3, hash b1–b2, kinds b0–b3, eol b0–b2, recipes b1:** the lower third is empty while labels sit at the size floor. Scale the drawing up 15–20%.
16. **eol b3 (CHECK, beat already being reordered):** three small captions stack at once. Fade the first two.
17. **steps b1–b2:** the "tonight?" chip floats with nothing attached. Attach it or fade it.
18. **types b7:** the exam pin covers the lower half of the three-lane recap. Pin it at the top or dim the lanes fully.

## Handoff answer

**Yes. I know the pages, labs and order, and I could start Lab 39 tonight.**
- **Evening 1:** pages 8–10, then Lab 39: The Change Window (~55 min). It opens `brightwater-3-1-docs.pkt`, saved as `brightwater-3-1-change.pkt`. Write the whole request first.
- **Evening 2:** page 11, then Lab 40: The Golden Standard and a Retired Switch (~50 min). It opens the `change` file, saved as `brightwater-3-1-golden.pkt`.
- **Evening 3:** page 12, skim the recaps on pages 1–7, then the quiz at 80%. Keep the `golden` file for Lab 41.

**Missing:**
- OldSW and Printer2 are devices I add myself.
- The password note disappears too soon.
- There is a second "no", at the setup dialog.
- Lab 39 isn't linked to the scenes that teach it.

**What I most want to try:**
- The sticky-note mistake, the backout, then `add` (Lab 39): no pointer at the right moment.
- The unsaved line (Lab 40): pointed to at the right moment, in running b6.
- Erasing a switch including `vlan.dat` (Lab 40): pointed to in retire b10, but with the wrong OldSW wording.

Full report with the 22-row scene table: /tmp/claude-0/-home-user-cert-study-app/3e47575c-27f9-5ea1-9887-36247a6944ee/scratchpad/l31/r1p2/phone.md
