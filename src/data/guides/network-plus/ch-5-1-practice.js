// Practice for chapter 5.1 (The Troubleshooting Methodology). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'What is the FIRST step of the troubleshooting methodology?',
    options: { A: 'Establish a theory of probable cause', B: 'Identify the problem', C: 'Implement the solution', D: 'Document findings' },
    answer: 'B',
    explain: {
      A: 'A theory comes second, once you know what the problem is.',
      B: 'Correct. Step 1 is identifying the problem: gathering information, questioning users, and finding what changed.',
      C: 'Implementing comes only after a theory is tested and a plan is made.',
      D: 'Documentation is the last step listed, though it happens throughout.',
    },
    page: 'method-intro',
  },
  {
    q: 'A user says "the internet is down", but news sites load and email works. Which is the best way to describe this?',
    options: { A: 'A cause: the internet link has failed', B: 'A theory that must be escalated to the ISP', C: 'A symptom that needs clearer questions', D: 'A preventive measure that was missed' },
    answer: 'C',
    explain: {
      A: 'Other sites work, so the internet link is fine; and a user\'s words are a symptom, not a cause.',
      B: 'Nothing points to the ISP yet.',
      C: 'Correct. Users describe symptoms in their own words; questions pin down what actually fails.',
      D: 'Prevention comes after a fix.',
    },
    page: 'gather',
  },
  {
    q: 'Which troubleshooting approach starts with a ping and moves up or down the OSI model depending on the result?',
    options: { A: 'Top-to-bottom', B: 'Bottom-to-top', C: 'Follow the path hop by hop', D: 'Divide and conquer' },
    answer: 'D',
    explain: {
      A: 'Top-to-bottom starts at the application layer.',
      B: 'Bottom-to-top starts at the physical layer.',
      C: 'Following the path tests hop by hop, not up and down the layers.',
      D: 'Correct. Divide and conquer starts in the middle (layer 3) and rules out half the layers at once.',
    },
    page: 'theory',
  },
  {
    q: 'A technician\'s test shows that the theory was wrong. What should happen next?',
    options: { A: 'Establish a new theory or escalate', B: 'Implement the original fix anyway', C: 'Close the ticket as "could not reproduce"', D: 'Reboot the core switch to clear it' },
    answer: 'A',
    explain: {
      A: 'Correct. A theory that isn\'t confirmed leads back to a new theory, or to escalation.',
      B: 'Applying a fix for a disproved cause adds a change without solving anything.',
      C: 'The problem is still real; only the theory was wrong.',
      D: 'A reboot is a disruptive guess, not a test or a plan.',
    },
    page: 'test-theory',
  },
  {
    q: 'When does documentation happen in the troubleshooting methodology?',
    options: { A: 'At the end, once the user confirms the fix', B: 'Throughout the whole process', C: 'Mainly when the problem is escalated', D: 'At the start, when the ticket is opened' },
    answer: 'B',
    explain: {
      A: 'Waiting until the end loses timestamps and ruled-out theories.',
      B: 'Correct. The objective says findings, actions, outcomes, and lessons learned are documented throughout.',
      C: 'Escalation needs good notes, but so does every other step.',
      D: 'The ticket is opened at the start, but notes are added at every step after that.',
    },
    page: 'document',
  },
]

export const CHECKS = {
  'method-intro': [
    {
      q: 'Which step comes directly after "test the theory to determine the cause" when the theory is confirmed?',
      options: { A: 'Verify full system functionality and implement preventive measures', B: 'Implement the solution', C: 'Establish a plan of action and identify potential effects', D: 'Identify the problem again' },
      answer: 'C',
      explain: {
        A: 'Verification follows implementation.',
        B: 'The fix is planned before it\'s implemented.',
        C: 'Correct. Step 4 plans the fix and its side effects.',
        D: 'You only return to step 1 if verification fails.',
      },
    },
    {
      type: 'ordering',
      q: 'Put the seven steps of the troubleshooting methodology in order.',
      items: ['Identify the problem', 'Establish a theory of probable cause', 'Test the theory to determine the cause', 'Establish a plan of action and identify potential effects', 'Implement the solution or escalate', 'Verify full system functionality and implement preventive measures', 'Document findings, actions, outcomes, and lessons learned'],
      why: 'Identify, theorise, test, plan, implement, verify, document: and documentation is also written throughout.',
    },
  ],
  gather: [
    {
      q: 'Which question to a user is the most useful for identifying the problem?',
      options: { A: '"It\'s the Wi-Fi again, isn\'t it?"', B: '"Did you break something on your PC?"', C: '"Have you tried rebooting the router and the PC as well?"', D: '"When did it last work, and does anyone else have it?"' },
      answer: 'D',
      explain: {
        A: 'A leading question pushes the user towards your guess.',
        B: 'Blaming the user makes them less likely to share details.',
        C: 'That\'s a fix, not a question that identifies the problem.',
        D: 'Correct. When it last worked and who else is affected give a timeline and a scope.',
      },
    },
    {
      q: 'Everyone on one switch can\'t reach any server, while users on other switches are fine. Where should the technician look first?',
      options: { A: 'Each affected user\'s PC settings, one PC at a time', B: 'That switch, its uplink, or its VLANs', C: 'The DNS server used by every site', D: 'The ISP\'s internet circuit' },
      answer: 'B',
      explain: {
        A: 'Many PCs failing together points to something they share.',
        B: 'Correct. The scope (one switch) points at the switch, its uplink, or its VLAN.',
        C: 'A shared DNS fault would affect users on every switch.',
        D: 'An internet fault would affect everyone, not one switch.',
      },
    },
  ],
  changes: [
    {
      q: 'Which syslog message shows that a Cisco device\'s configuration was changed, and when?',
      options: { A: '%SYS-5-CONFIG_I', B: '%LINK-3-UPDOWN', C: '%PORT_SECURITY-2-PSECURE_VIOLATION', D: '%DUAL-5-NBRCHANGE' },
      answer: 'A',
      explain: {
        A: 'Correct. %SYS-5-CONFIG_I is logged when the configuration is changed, with the time and source.',
        B: 'That reports an interface changing state.',
        C: 'That reports a port security violation.',
        D: 'That reports an EIGRP neighbor change.',
      },
    },
    {
      q: 'A user reports a broken printer, a slow laptop, and a flickering monitor in one call. What should the technician do?',
      options: { A: 'Fix all three at once in a single visit to save everyone time', B: 'Work only on the most interesting one', C: 'Open a separate ticket for each and work them individually', D: 'Escalate all three to the vendor' },
      answer: 'C',
      explain: {
        A: 'Changing several things at once hides which fix worked and can cause new problems.',
        B: 'Every problem still needs handling, prioritised by impact.',
        C: 'Correct. Multiple problems are approached individually, each with its own ticket and verification.',
        D: 'Nothing suggests a vendor fault.',
      },
    },
  ],
  theory: [
    {
      q: 'Nothing on a newly installed PC can reach the network. Which approach is usually the best fit?',
      options: { A: 'Top-to-bottom, starting with the browser', B: 'Bottom-to-top, starting with the cable and link', C: 'Escalate before forming a theory', D: 'Follow the path hop by hop using traceroute from the PC' },
      answer: 'B',
      explain: {
        A: 'Top-to-bottom suits application-specific problems where everything else works.',
        B: 'Correct. "Nothing works" on a new install points to physical and basic connectivity first.',
        C: 'There\'s no reason to escalate before simple checks.',
        D: 'Following the path helps when some hops work; here nothing works, so start at the bottom.',
      },
    },
    {
      q: 'Which is an example of "questioning the obvious"?',
      options: { A: 'Rebuilding the switch\'s whole configuration from scratch', B: 'Opening a case with the vendor', C: 'Capturing a full day of packets', D: 'Asking the user to reseat the cable until it clicks' },
      answer: 'D',
      explain: {
        A: 'That\'s a drastic fix, not a simple check.',
        B: 'That\'s escalation.',
        C: 'A long capture is a deep test, not an obvious check.',
        D: 'Correct. Simple causes (an unplugged cable) are checked first, in a way that gets a real answer.',
      },
    },
  ],
  'test-theory': [
    {
      q: 'Which is the best test of the theory "this PC has the wrong DNS server"?',
      options: { A: 'Replace the PC\'s network card', B: 'Run ipconfig /all and nslookup on that PC', C: 'Reload the core switch', D: 'Change the DNS server for the whole clinic' },
      answer: 'B',
      explain: {
        A: 'That changes hardware without testing the theory.',
        B: 'Correct. Reading the setting and testing a lookup confirms or rules out the theory without changing anything.',
        C: 'A reload disrupts everyone and tests nothing specific.',
        D: 'That\'s a fix for many users, not a test.',
      },
    },
    {
      q: 'Which situation is the BEST reason to escalate?',
      options: { A: 'The fault is in the ISP\'s own circuit', B: 'A colleague fixed a similar fault last week', C: 'The user is impatient', D: 'The user hasn\'t been asked any questions yet' },
      answer: 'A',
      explain: {
        A: 'Correct. Problems outside your ownership or access go to whoever owns them, with your evidence.',
        B: 'A similar past fault is a reason to check the knowledge base, not to hand the ticket on.',
        C: 'Impatience isn\'t a reason; SLA time limits and impact are.',
        D: 'Basic questions come first.',
      },
    },
  ],
  plan: [
    {
      q: 'A technician plans to reload a switch to apply a fix. Which "potential effect" belongs in the plan?',
      options: { A: 'The switch keeps forwarding during the reload, so nobody notices', B: 'Users on other switches will all need new IP addresses afterwards', C: 'Everything on that switch, PoE phones included, drops for minutes', D: 'The ISP will have to be contacted' },
      answer: 'C',
      explain: {
        A: 'A switch forwards nothing while it reloads; everything connected to it drops until it\'s back.',
        B: 'Other switches\' users keep their addresses.',
        C: 'Correct. A reload interrupts everything on the switch, so the plan schedules it and warns users.',
        D: 'A local switch reload doesn\'t involve the ISP.',
      },
    },
    {
      q: 'What does a plan of action include that a theory doesn\'t?',
      options: { A: 'The most likely cause of the problem, with the evidence for it', B: 'The users\' description of the symptoms', C: 'Which OSI approach to use', D: 'The exact change, its timing, and how to back it out' },
      answer: 'D',
      explain: {
        A: 'The likely cause is the theory itself.',
        B: 'Symptoms come from step 1.',
        C: 'Choosing an approach is part of forming a theory.',
        D: 'Correct. The plan turns a confirmed cause into a specific, reversible change.',
      },
    },
  ],
  implement: [
    {
      q: 'Why should a technician make one change at a time when implementing a fix?',
      options: { A: 'So they know which change had which effect', B: 'Because devices accept only one command per hour', C: 'So the ticket has more entries', D: 'Because escalation requires it' },
      answer: 'A',
      explain: {
        A: 'Correct. Several changes at once hide which one fixed (or broke) something.',
        B: 'Devices have no such limit.',
        C: 'Ticket length isn\'t the goal.',
        D: 'Escalation has nothing to do with it.',
      },
    },
    {
      q: 'A planned fix fails and makes things worse. What should the technician do?',
      options: { A: 'Leave it in place and apply a second fix on top of the first one', B: 'Close the ticket and open a new one', C: 'Follow the backout plan, then return to forming a theory', D: 'Save the configuration so the change is kept' },
      answer: 'C',
      explain: {
        A: 'Stacking changes makes the situation harder to understand.',
        B: 'The problem isn\'t solved; the ticket stays open.',
        C: 'Correct. Back the change out, restore the earlier state, and go back to step 2.',
        D: 'Saving would keep the failed change through a reboot.',
      },
    },
  ],
  verify: [
    {
      q: 'After fixing a printer\'s VLAN, which check best verifies full system functionality?',
      options: { A: 'Ping the printer once from the technician\'s laptop in the server room', B: 'Print and scan from the users\' own PCs, then ask them to confirm', C: 'Check that the switch port\'s link light is on', D: 'Read the printer\'s serial number' },
      answer: 'B',
      explain: {
        A: 'A ping from somewhere else doesn\'t prove the users can print or scan.',
        B: 'Correct. Test the users\' real workflow from their side and get their confirmation.',
        C: 'A link light proves only layer 1.',
        D: 'That doesn\'t test anything.',
      },
    },
    {
      q: 'Which is a preventive measure rather than a fix?',
      options: { A: 'Replacing the patch cable that was crushed under a chair', B: 'Moving the port back to the right VLAN', C: 'Renewing the expired certificate today', D: 'Adding an alert 30 days before certificates expire' },
      answer: 'D',
      explain: {
        A: 'That repairs this occurrence.',
        B: 'That corrects this occurrence.',
        C: 'That fixes today\'s outage.',
        D: 'Correct. An expiry alert stops the next certificate outage: it addresses the root cause.',
      },
    },
  ],
  document: [
    {
      q: 'Why does the objective say to document "throughout the process"?',
      options: { A: 'Handovers, real timestamps, and ruled-out theories all depend on it', B: 'Because ticketing systems only accept notes added during each step of the work', C: 'Because documentation is optional at the end', D: 'Because users must sign each note' },
      answer: 'A',
      explain: {
        A: 'Correct. Writing as you go keeps the record accurate and lets someone else take over at any point.',
        B: 'There\'s no such ticketing rule.',
        C: 'Documentation is required, not optional.',
        D: 'Users don\'t sign technicians\' notes.',
      },
    },
    {
      type: 'matching',
      q: 'Match each part of a ticket record to an example.',
      terms: ['Finding', 'Action', 'Outcome', 'Lesson learned'],
      defs: ['Fa0/10 was in VLAN 20 instead of 70', 'Set Fa0/10 to VLAN 70 at 09:20', 'Printing and scanning verified by the user', 'Add port descriptions and a drift check'],
      why: 'Findings are what you discovered, actions what you changed, outcomes how it ended, and lessons what to do differently.',
    },
  ],
  walkthrough: [
    {
      q: 'In the exam room 2 case, why did the technician NOT change the wall port\'s VLAN?',
      options: { A: 'Changing VLANs needs the ISP', B: 'The user asked them not to', C: 'The test showed the VLAN was already correct', D: 'VLANs can\'t be changed during normal working hours' },
      answer: 'C',
      explain: {
        A: 'VLANs are configured on the clinic\'s own switches.',
        B: 'The user made no such request.',
        C: 'Correct. The PC had the right address and reached its gateway, so that theory was ruled out.',
        D: 'Some changes wait for a window, but that wasn\'t the reason here.',
      },
    },
  ],
  compare: [
    {
      q: 'In which step does "identify potential effects" appear?',
      options: { A: 'Identify the problem', B: 'Establish a plan of action', C: 'Verify full system functionality', D: 'Document findings' },
      answer: 'B',
      explain: {
        A: 'Step 1 identifies the problem, not the fix\'s effects.',
        B: 'Correct. Step 4 is "establish a plan of action to resolve the problem and identify potential effects".',
        C: 'Verification checks results after the fix.',
        D: 'Documentation records everything, but effects are identified while planning.',
      },
    },
    {
      type: 'multi',
      q: 'In which TWO steps does the methodology mention escalation?',
      options: { A: 'Test the theory to determine the cause', B: 'Identify the problem', C: 'Implement the solution', D: 'Document findings' },
      answers: ['A', 'C'],
      explain: {
        A: 'Correct. If a theory isn\'t confirmed: establish a new theory or escalate.',
        B: 'Step 1 gathers information; escalation isn\'t named there.',
        C: 'Correct. Step 5 is "implement the solution or escalate as necessary".',
        D: 'Documentation records escalations but doesn\'t name escalation as a step.',
      },
    },
  ],
}

export const QUIZ = [
  {
    q: 'A technician has questioned users, identified the symptoms, and learned that a switch was replaced last night. What should the technician do NEXT?',
    options: { A: 'Verify full system functionality', B: 'Implement a fix on the replacement switch', C: 'Document the lessons learned', D: 'Establish a theory of probable cause' },
    answer: 'D',
    explain: {
      A: 'Nothing has been fixed yet, so there\'s nothing to verify.',
      B: 'No cause has been confirmed and no plan made.',
      C: 'Lessons learned come once there\'s an outcome.',
      D: 'Correct. With the problem identified (including what changed), step 2 forms a theory.',
    },
    page: 'method-intro',
  },
  {
    q: 'A technician has implemented a fix for a routing problem. What should be done NEXT?',
    options: { A: 'Verify full system functionality', B: 'Establish a theory of probable cause', C: 'Question the users again about the symptoms', D: 'Identify potential effects of the fix' },
    answer: 'A',
    explain: {
      A: 'Correct. After implementing, step 6 verifies the whole system works.',
      B: 'The cause is already known.',
      C: 'Questioning users belongs to step 1; now they help confirm the fix.',
      D: 'Effects are identified while planning, before the fix.',
    },
    page: 'verify',
  },
  {
    q: 'Which activity belongs to "identify the problem"?',
    options: { A: 'Question the obvious', B: 'Divide and conquer', C: 'Duplicate the problem, if possible', D: 'Implement preventive measures if applicable' },
    answer: 'C',
    explain: {
      A: 'Questioning the obvious is part of establishing a theory.',
      B: 'Divide and conquer is a theory approach.',
      C: 'Correct. Duplicating the problem is one of step 1\'s activities.',
      D: 'Preventive measures belong to step 6.',
    },
    page: 'changes',
  },
  {
    q: 'Users report that one web application fails while email, file shares, and other sites work. Which approach is the best fit?',
    options: { A: 'Bottom-to-top, starting with every patch cable', B: 'Top-to-bottom, starting with the application', C: 'Replacing switches until it works', D: 'Waiting to see if it fixes itself' },
    answer: 'B',
    explain: {
      A: 'Other services work, so layers 1–3 are clearly fine for these users.',
      B: 'Correct. An application-specific symptom points to starting at the top.',
      C: 'Swapping hardware isn\'t a method.',
      D: 'Waiting isn\'t troubleshooting.',
    },
    page: 'theory',
  },
  {
    q: 'A technician pings the server\'s IP address successfully. Using divide and conquer, what does that tell them?',
    options: { A: 'The application on the server is answering requests too', B: 'The fault must be somewhere in the cabling', C: 'Layers 1 to 3 are working, so the fault is higher up', D: 'Name resolution through DNS is working' },
    answer: 'C',
    explain: {
      A: 'A ping doesn\'t test the application, only the path to the server.',
      B: 'A working ping rules out a dead cable on that path.',
      C: 'Correct. A successful ping clears the lower layers, so testing moves up.',
      D: 'A ping by IP address doesn\'t use DNS at all.',
    },
    page: 'theory',
  },
  {
    q: 'A test confirms that an access switch\'s uplink port has been shut down. What should the technician do NEXT?',
    options: { A: 'Type no shutdown on the port straight away', B: 'Close the ticket, since the cause has now been found', C: 'Escalate to the vendor', D: 'Plan the change and identify its potential effects' },
    answer: 'D',
    explain: {
      A: 'Someone may have shut it on purpose (for example during an attack); planning comes first.',
      B: 'Finding the cause doesn\'t fix it.',
      C: 'Nothing suggests a vendor fault.',
      D: 'Correct. A confirmed theory leads to next steps and a plan with its potential effects.',
    },
    page: 'test-theory',
  },
  {
    q: 'A technician has reached the 30-minute escalation limit for a priority-1 fault without confirming a cause. What should they do?',
    options: { A: 'Escalate with a summary of tests, results, and timeline', B: 'Keep working on it alone until the cause is finally found', C: 'Reboot every device on the network', D: 'Close the ticket and reopen it tomorrow' },
    answer: 'A',
    explain: {
      A: 'Correct. Escalation time limits (from the SLA or the escalation policy) are a reason to escalate, with an escalation package.',
      B: 'Working past the limit ignores the SLA and delays the fix.',
      C: 'Mass reboots are disruptive guesses.',
      D: 'The outage doesn\'t wait until tomorrow.',
    },
    page: 'test-theory',
  },
  {
    q: 'Which item belongs in an escalation package?',
    options: { A: 'Only the user\'s original description of the fault', B: 'The tests already run and their results', C: 'The device\'s admin password so the next tier can log in', D: 'A guess at the vendor\'s release schedule' },
    answer: 'B',
    explain: {
      A: 'The user\'s report helps, but on its own it forces the next tier to start over.',
      B: 'Correct. Tests and results stop the next person repeating work.',
      C: 'Credentials never go in a ticket; the next tier uses its own access.',
      D: 'Speculation about the vendor isn\'t evidence.',
    },
    page: 'test-theory',
  },
  {
    q: 'A technician finds that a firewall rule might be blocking an application. Which test is the most appropriate?',
    options: { A: 'Read the rule\'s hit counters while the user retries', B: 'Turn the firewall off for an hour and see if it helps', C: 'Delete every rule and rebuild them', D: 'Reboot the firewall twice' },
    answer: 'A',
    explain: {
      A: 'Correct. Counters show whether the rule matches the traffic without weakening security.',
      B: 'Disabling the firewall removes protection; a test shouldn\'t create a new risk.',
      C: 'Rebuilding the rules is a drastic change, not a test.',
      D: 'Reboots don\'t test the theory.',
    },
    page: 'test-theory',
  },
  {
    q: 'Which TWO items are potential effects that a plan of action should identify?',
    type: 'multi',
    options: { A: 'Reloading the switch drops its PoE phones', B: 'Reloading the switch changes its IOS version', C: 'A new trunk allowed list may cut off other VLANs', D: 'Users on the switch will need new IP addresses' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. A reload interrupts everything on the switch.',
      B: 'A reload boots the same image unless someone changed the boot settings.',
      C: 'Correct. Replacing an allowed list can drop every VLAN that isn\'t named.',
      D: 'DHCP clients keep their leases through a short outage, so addresses don\'t change.',
    },
    page: 'plan',
  },
  {
    q: 'A fix needs a change on the core router, but the technician has read-only access. Which step allows for this?',
    options: { A: 'Identify the problem', B: 'Establish a theory of probable cause', C: 'Implement the solution or escalate as necessary', D: 'Document findings, actions, and lessons learned' },
    answer: 'C',
    explain: {
      A: 'The problem is already identified.',
      B: 'The theory is already confirmed.',
      C: 'Correct. Step 5 is "implement the solution or escalate as necessary".',
      D: 'Documentation records the escalation but doesn\'t carry it out.',
    },
    page: 'implement',
  },
  {
    q: 'Before changing a remote switch\'s management settings, a technician schedules "reload in 10". Why?',
    options: { A: 'To make the new management settings take effect more quickly', B: 'To clear the MAC address table', C: 'To speed up spanning tree', D: 'So a change that cuts off access is undone by the reload' },
    answer: 'D',
    explain: {
      A: 'The change takes effect immediately; the reload is a safety net.',
      B: 'Clearing MAC tables isn\'t the purpose.',
      C: 'It has nothing to do with STP.',
      D: 'Correct. If the change locks the technician out, the reload restores the saved (startup) configuration, as long as the change wasn\'t saved first.',
    },
    page: 'implement',
  },
  {
    q: 'After a fix, the user can browse again, but their VoIP phone on the same port no longer registers. What should the technician do?',
    options: { A: 'Close the ticket, since browsing was the only problem the user reported', B: 'Treat it as part of verification and go back to identifying the problem', C: 'Tell the user to stop using the phone', D: 'Document it as a lesson learned only' },
    answer: 'B',
    explain: {
      A: 'Full system functionality includes the phone; the fix may have caused this.',
      B: 'Correct. Verification found something not fully working, so the process returns to step 1 for that problem; because the fix may have caused it, the backout plan is an option too.',
      C: 'That ignores a real problem.',
      D: 'It must be fixed, not just written down.',
    },
    page: 'verify',
  },
  {
    q: 'Which is the best example of a preventive measure after fixing a broadcast storm caused by a looped cable?',
    options: { A: 'Unplugging the looped cable from the wall port', B: 'Enabling BPDU guard on access ports', C: 'Rebooting the affected switch', D: 'Adding a second uplink between the switches' },
    answer: 'B',
    explain: {
      A: 'Unplugging the cable is the fix for this occurrence.',
      B: 'Correct. BPDU guard err-disables an access port that receives a BPDU (a switch\'s spanning tree message), which stops the next accidental loop. Storm control is another option.',
      C: 'A reboot doesn\'t stop it recurring.',
      D: 'A second uplink adds redundancy, but it\'s another loop for spanning tree to block; it does nothing about loops at wall ports.',
    },
    page: 'verify',
  },
  {
    q: 'Which ticket note best documents a fix?',
    options: { A: '"Fixed it."', B: '"Printer issue sorted, no problems now. If it happens again, come and find me."', C: '"Fa0/10 found in VLAN 20; set to 70 at 09:20; printing verified from two PCs."', D: '"User error."' },
    answer: 'C',
    explain: {
      A: 'It records nothing useful.',
      B: 'It depends on one person\'s memory.',
      C: 'Correct. It records the finding, the action with its time, and how the outcome was verified.',
      D: 'It gives no finding or evidence.',
    },
    page: 'document',
  },
  {
    q: 'Where should a fix for a tricky, recurring problem be recorded so other technicians can reuse it?',
    options: { A: 'In the technician\'s personal notebook', B: 'In the user\'s email inbox', C: 'On a sticky note on the switch', D: 'In a knowledge base article' },
    answer: 'D',
    explain: {
      A: 'A personal notebook isn\'t searchable by others.',
      B: 'Users\' inboxes aren\'t where technicians look.',
      C: 'Sticky notes get lost (and the walkthrough\'s typed-in DNS server came from one).',
      D: 'Correct. A knowledge base turns one fix into a quick answer for everyone.',
    },
    page: 'document',
  },
  {
    type: 'ordering',
    q: 'Put these activities in the order the methodology uses them.',
    items: ['Question users', 'Question the obvious', 'Test the theory', 'Identify potential effects', 'Implement the solution', 'Verify full system functionality'],
    why: 'Questioning users is in step 1, questioning the obvious in step 2, testing in step 3, effects in step 4, implementing in step 5, and verifying in step 6.',
    page: 'compare',
  },
  {
    type: 'matching',
    q: 'Match each action to its step.',
    terms: ['Checking syslog for a recent config change', 'Choosing divide and conquer', 'Scheduling the fix for the maintenance window', 'Adding DHCP snooping after removing a rogue server'],
    defs: ['Identify the problem', 'Establish a theory of probable cause', 'Establish a plan of action', 'Verify and implement preventive measures'],
    why: 'What changed is part of identifying the problem; the approach is part of forming a theory; timing is part of the plan; and prevention sits with verification.',
    page: 'compare',
  },
  {
    q: 'In the exam room 2 case, what did the preventive measure achieve?',
    options: { A: 'It found two more PCs with the same wrong DNS setting', B: 'It replaced the records server with a newer, faster one', C: 'It moved Dr. Patel to another room', D: 'It removed the need for a ticket' },
    answer: 'A',
    explain: {
      A: 'Correct. Checking the other moved PCs and updating the checklist fixed the root cause, not just one symptom.',
      B: 'The server was fine.',
      C: 'The PC stayed at its new desk.',
      D: 'The ticket was still documented.',
    },
    page: 'walkthrough',
  },
  {
    q: 'A user mentions their office is cold while reporting that they can\'t open records. How should the technician handle the cold office?',
    options: { A: 'Assume it causes the network fault', B: 'Ignore it completely', C: 'Fix it first, before starting on the records problem', D: 'Record it as a separate ticket for the right team' },
    answer: 'D',
    explain: {
      A: 'Nothing links the temperature to name resolution.',
      B: 'It still deserves a ticket, just not this one.',
      C: 'The records problem has more impact.',
      D: 'Correct. Multiple problems are approached individually, and this one belongs to facilities.',
    },
    page: 'walkthrough',
  },
  {
    q: 'Why is "the internet is down" usually a poor problem statement?',
    options: { A: 'It doesn\'t say what fails, for whom, or since when', B: 'It is written by a user rather than a technician', C: 'It always means the DNS server has failed', D: 'It\'s too short for the ticket system\'s minimum length' },
    answer: 'A',
    explain: {
      A: 'Correct. It\'s the user\'s loose description (often with a guess built in); a problem statement says what fails, for whom, and since when.',
      B: 'Users\' reports are where problem statements start; the issue is how vague it is.',
      C: 'It could mean many things, which is exactly the problem.',
      D: 'Length isn\'t the issue; precision is.',
    },
    page: 'gather',
  },
  {
    q: 'An intermittent fault happens a few times a day and can\'t be reproduced on demand. Which action helps "duplicate the problem"?',
    options: { A: 'Close the ticket as "no fault found"', B: 'Replace the user\'s PC and network cable straight away', C: 'Run a continuous ping and extra logging until it recurs', D: 'Reload the switch every hour until the fault stops appearing' },
    answer: 'C',
    explain: {
      A: 'The fault is real even if it isn\'t happening right now.',
      B: 'Replacing hardware before finding a cause is a guess.',
      C: 'Correct. A trap records the next occurrence so it can be studied.',
      D: 'Hourly reloads would cause outages and hide the fault.',
    },
    page: 'changes',
  },
  {
    q: 'A technician has asked users what fails, who is affected, and when it started. Following the troubleshooting method, what should the technician do NEXT?',
    options: { A: 'Establish a theory of probable cause', B: 'Determine whether anything has changed', C: 'Escalate the problem to the next tier', D: 'Implement a fix for the likeliest cause' },
    answer: 'B',
    explain: {
      A: 'A theory comes in step 2; step 1 isn\'t finished until changes have been checked.',
      B: 'Correct. Determining if anything has changed is still part of identifying the problem, and recent changes are the commonest cause.',
      C: 'There\'s no reason to escalate before any theory has been formed or tested.',
      D: 'Nothing has been confirmed or planned yet.',
    },
    page: 'changes',
  },
  {
    q: 'A fix has been applied, full functionality verified with the user, and a preventive measure put in place. What should the technician do NEXT?',
    options: { A: 'Close the ticket and tell the user it\'s fixed', B: 'Test the theory again to be sure of the real cause', C: 'Document findings, actions, outcomes, and lessons', D: 'Establish a new theory of probable cause for it' },
    answer: 'C',
    explain: {
      A: 'Closing without documenting leaves the next person nothing to learn from.',
      B: 'The cause is confirmed and fixed; there\'s nothing left to test.',
      C: 'Correct. Step 7 records what happened, what was done, how it was verified, and what was learned.',
      D: 'A new theory is only needed when a test fails or a problem remains.',
    },
    page: 'document',
  },
  {
    q: 'Tests show the clinic\'s internet circuit is down at the provider\'s end: the router\'s WAN interface is down/down and the provider\'s box shows no signal. What should the technician do NEXT?',
    options: { A: 'Replace the router\'s WAN interface module with a spare', B: 'Establish a new theory of probable cause for the outage', C: 'Reload the router and the provider\'s box to clear the fault', D: 'Escalate to the provider with the circuit ID and evidence' },
    answer: 'D',
    explain: {
      A: 'Nothing points at the router; the provider\'s box has no signal either.',
      B: 'The theory is confirmed; the cause is outside the technician\'s control.',
      C: 'A reload won\'t bring back a provider\'s signal and adds an outage.',
      D: 'Correct. When the confirmed cause is outside your control, escalate with an escalation package: circuit ID, tests, times, and impact.',
    },
    page: 'test-theory',
  },
]
