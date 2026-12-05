// Practice for chapter 3.3 (Disaster Recovery Concepts). Written to the chapter's own pages and examples.
// mc: { q, options {A–D}, answer, explain {A–D}, page } · multi: { type:'multi', q, options, answers, explain, page }
// matching: { type:'matching', q, terms, defs, why, page } · ordering: { type:'ordering', q, items (correct order), why, page }

export const PRETEST = [
  {
    q: 'A manager says, "We can\'t lose more than one hour of patient records." Which DR metric is that?',
    options: { A: 'Recovery point objective (RPO)', B: 'Recovery time objective (RTO)', C: 'Mean time between failures (MTBF)', D: 'Mean time to repair (MTTR)' },
    answer: 'A',
    explain: {
      A: 'Correct. RPO is the maximum data loss, measured back in time from the disaster.',
      B: 'RTO is how long the system can be down, not how much data can be lost.',
      C: 'MTBF describes how often equipment fails.',
      D: 'MTTR is how long repairs usually take.',
    },
    page: 'rpo-rto',
  },
  {
    q: 'Which DR site has equipment installed but needs data restored from backups before it can take over?',
    options: { A: 'Warm site', B: 'Hot site', C: 'Cold site', D: 'Branch site' },
    answer: 'A',
    explain: {
      A: 'Correct. A warm site is equipped and connected; the data is restored on the day.',
      B: 'A hot site is already running with current, replicated data.',
      C: 'A cold site has space and power but no working equipment.',
      D: 'A branch office isn\'t a DR site type.',
    },
    page: 'dr-sites',
  },
  {
    q: 'Two firewalls both pass traffic all the time, and either can carry everything if the other fails. What is this design called?',
    options: { A: 'Active-passive', B: 'Active-active', C: 'Cold standby', D: 'Split brain' },
    answer: 'B',
    explain: {
      A: 'In active-passive, one unit waits while the other carries the traffic.',
      B: 'Correct. Both units are active and share the load.',
      C: 'A cold standby isn\'t running at all.',
      D: 'Split brain is a fault where both units of a passive pair go active by mistake.',
    },
    page: 'active-modes',
  },
  {
    q: 'The DR team meets and talks through a ransomware scenario using the plan, without touching any systems. What kind of test is this?',
    options: { A: 'A full interruption test', B: 'A validation test', C: 'A parallel test', D: 'A tabletop exercise' },
    answer: 'D',
    explain: {
      A: 'A full interruption test actually shuts production down.',
      B: 'Validation tests perform recovery steps for real.',
      C: 'A parallel test brings the DR site up for real.',
      D: 'Correct. A tabletop exercise is a discussion of a scenario.',
    },
    page: 'testing',
  },
  {
    q: 'What does MTTR measure?',
    options: { A: 'How often a device fails, on average, over its life', B: 'How much data can be lost in a disaster at most', C: 'The average time to get a failed device working', D: 'The longest time the business can afford to be down' },
    answer: 'C',
    explain: {
      A: 'That is MTBF.',
      B: 'That is the RPO.',
      C: 'Correct. Mean time to repair covers detection, diagnosis, parts, repair, and testing.',
      D: 'That describes the RTO and the maximum tolerable downtime behind it: business targets, not a measured repair average.',
    },
    page: 'mttr-mtbf',
  },
]

export const CHECKS = {
  'why-dr': [
    {
      q: 'How does disaster recovery differ from business continuity?',
      options: { A: 'They are two names for exactly the same written plan', B: 'DR restores IT; continuity keeps the whole business going', C: 'DR covers people and buildings; continuity covers servers', D: 'Continuity only applies to natural disasters like floods' },
      answer: 'B',
      explain: {
        A: 'Continuity is broader: people, buildings, processes, and suppliers.',
        B: 'Correct. Disaster recovery is the IT part of the wider business continuity effort.',
        C: 'It\'s the other way round.',
        D: 'Continuity covers any disruption, not only natural ones.',
      },
    },
    {
      q: 'Clinic A\'s backups were on a drive plugged into the server that ransomware encrypted. What was the core mistake?',
      options: { A: 'Backing up the records server far too often', B: 'Relying on a warm site instead of a hot site', C: 'Testing the restore procedure every month', D: 'Keeping every copy within the attacker\'s reach' },
      answer: 'D',
      explain: {
        A: 'More frequent backups would have helped, not hurt.',
        B: 'The site type wasn\'t the issue; the backups were reachable by the attacker.',
        C: 'Testing restores is good practice.',
        D: 'Correct. A copy the attacker can reach is encrypted along with everything else; keep one off-site or offline.',
      },
    },
  ],
  'rpo-rto': [
    {
      q: 'A server is backed up nightly at 1 a.m. and takes 6 hours to restore. It fails at 4 p.m. and the failure is detected at once. The RPO is 1 hour and the RTO is 8 hours. What is true?',
      options: { A: 'Both targets are met', B: 'The RTO is met; the RPO is missed', C: 'The RPO is met; the RTO is missed', D: 'Neither target is met' },
      answer: 'B',
      explain: {
        A: 'The newest backup is 15 hours old, far beyond a 1-hour RPO.',
        B: 'Correct. A 6-hour restore fits the 8-hour RTO, but 15 hours of data are lost.',
        C: 'It\'s the other way round.',
        D: 'The 6-hour restore does meet the 8-hour RTO.',
      },
    },
    {
      q: 'Where do a system\'s RPO and RTO normally come from?',
      options: { A: 'The vendor\'s datasheet for the server hardware', B: 'The default settings of the backup software', C: 'A business impact analysis with each department', D: 'The network team\'s preferred backup schedule' },
      answer: 'C',
      explain: {
        A: 'Datasheets give MTBF, not business requirements.',
        B: 'Software defaults don\'t know what the business needs.',
        C: 'Correct. The BIA measures what an outage and lost data cost each department.',
        D: 'IT designs to the targets; the business sets them.',
      },
    },
  ],
  'mttr-mtbf': [
    {
      q: 'A switch has an MTBF of 50,000 hours. With a spare on the shelf, MTTR is 2 hours. What is its availability, to three decimal places?',
      options: { A: '99.000%', B: '99.940%', C: '99.996%', D: '96.000%' },
      answer: 'C',
      explain: {
        A: '99% would need far more downtime than 2 hours in 50,000.',
        B: '99.940% is the figure with a 30-hour MTTR.',
        C: 'Correct. 50,000 ÷ 50,002 = 99.996%, about 21 minutes a year.',
        D: 'That would mean weeks of downtime a year.',
      },
    },
    {
      q: 'A vendor rates a power supply at 200,000 hours MTBF. What does that tell you about one particular supply?',
      options: { A: 'Only an average across many units', B: 'It is guaranteed to last for 23 years', C: 'It can be repaired within 200,000 minutes', D: 'It will run 200,000 hours before it fails' },
      answer: 'A',
      explain: {
        A: 'Correct. With many supplies running, failures average one per 200,000 operating hours.',
        B: 'MTBF is not a warranty.',
        C: 'Repair time is MTTR, and the units are hours.',
        D: 'MTBF is an average; any one unit can fail much sooner.',
      },
    },
  ],
  backups: [
    {
      q: 'Full backup on Sunday and incrementals every night. The server fails on Thursday morning. What does the restore need?',
      options: { A: 'Sunday\'s full plus all three incrementals since', B: 'Only Wednesday\'s incremental, which is the newest', C: 'Sunday\'s full plus only Wednesday\'s incremental', D: 'Only Sunday\'s full backup, then manual data entry' },
      answer: 'A',
      explain: {
        A: 'Correct. Each incremental holds only the changes since the backup before it, so all are needed, in order.',
        B: 'An incremental alone has only one day\'s changes.',
        C: 'That would work for a differential, not incrementals.',
        D: 'That loses three days of changes the backups already hold.',
      },
    },
    {
      q: 'Why isn\'t replication alone enough protection against ransomware?',
      options: { A: 'Replication only works over dedicated fiber links', B: 'Ransomware can\'t reach systems that replicate', C: 'Replication can\'t send data between two sites', D: 'It copies the encrypted data to the replica too' },
      answer: 'D',
      explain: {
        A: 'Replication runs over any suitable link.',
        B: 'The replica receives whatever happens to the primary.',
        C: 'Replicating to another site is common.',
        D: 'Correct. Replication faithfully copies changes, including encryption and deletions, so you also need point-in-time backups.',
      },
    },
  ],
  'dr-sites': [
    {
      q: 'A system needs an RTO of 15 minutes. Which DR site can meet it?',
      options: { A: 'Hot site', B: 'Warm site', C: 'Any site on a fast VPN', D: 'Cold site' },
      answer: 'A',
      explain: {
        A: 'Correct. Only a running, replicated duplicate can take over in minutes.',
        B: 'Warm sites need hours to restore data.',
        C: 'Link speed alone doesn\'t put running systems in place.',
        D: 'Cold sites take days to weeks.',
      },
    },
    {
      q: 'Brightwater\'s training-room PCs have an RTO of two weeks. What is the most sensible DR choice?',
      options: { A: 'A hot site with synchronous replication', B: 'A warm site with daily backups shipped', C: 'A cold option, such as a supplier contract', D: 'An active-active pair of training rooms' },
      answer: 'C',
      explain: {
        A: 'Far more expensive than a two-week RTO justifies.',
        B: 'More than the requirement needs.',
        C: 'Correct. A two-week RTO allows equipment to be delivered after the disaster.',
        D: 'A second running training room is costly and unnecessary.',
      },
    },
  ],
  'high-availability': [
    {
      q: 'Which threat does high availability inside one building NOT protect against?',
      options: { A: 'A single failed power supply unit', B: 'A flood in the room with both units', C: 'One switch port failing on a link', D: 'A router that stops responding at all' },
      answer: 'B',
      explain: {
        A: 'Dual power supplies handle that.',
        B: 'Correct. Redundant units in the same room share the same flood, fire, and power feed.',
        C: 'Link aggregation or spanning tree handles that.',
        D: 'A first hop redundancy pair handles that.',
      },
    },
    {
      q: 'Three servers serve an application that two of them can handle alone. What is this capacity design called?',
      options: { A: 'N+1', B: 'Split brain', C: 'Failback', D: 'A cold standby' },
      answer: 'A',
      explain: {
        A: 'Correct. One more unit than the load needs, so any one can fail.',
        B: 'Split brain is a failover fault.',
        C: 'Failback is returning to the repaired original.',
        D: 'A cold standby isn\'t running.',
      },
    },
  ],
  'active-modes': [
    {
      q: 'Two active-active edge routers each run at 60% of capacity. One fails. What happens?',
      options: { A: 'Nothing; the survivor still has 40% to spare', B: 'The routers switch to active-passive instead', C: 'Traffic stops until the failed router reboots', D: 'The survivor needs 120% and drops traffic' },
      answer: 'D',
      explain: {
        A: 'The survivor must now carry both routers\' load, not just its own.',
        B: 'The design doesn\'t change; the load just moves.',
        C: 'The survivor keeps forwarding, just not all of it.',
        D: 'Correct. In active-active, combined load must fit on one unit, so each should stay under 50%.',
      },
    },
    {
      q: 'In an active-passive pair, how does the standby know to take over?',
      options: { A: 'An administrator presses a failover button', B: 'DNS changes its address record automatically', C: 'Heartbeats stop for longer than the hold time', D: 'The active unit sends a trap to the standby' },
      answer: 'C',
      explain: {
        A: 'Failover in an HA pair is automatic.',
        B: 'DNS isn\'t how a local pair detects failure.',
        C: 'Correct. Missing several heartbeats in a row triggers the takeover.',
        D: 'A dead unit can\'t send anything; the silence is the signal.',
      },
    },
  ],
  recovery: [
    {
      type: 'ordering',
      q: 'Put these recovery steps in dependency order.',
      items: ['Power and cooling', 'Core switches, routers, and firewalls', 'DNS, DHCP, and NTP', 'Directory and RADIUS logins', 'The records application'],
      why: 'Each layer needs the one beneath it: the network needs power, services need the network, logins need names and time, and applications need logins and data.',
    },
    {
      q: 'Why should the DR plan avoid relying on email to reach staff?',
      options: { A: 'Email may be down along with everything else', B: 'Email is too slow for incident status updates', C: 'Regulations forbid using email in a disaster', D: 'Staff never read their work email at night' },
      answer: 'A',
      explain: {
        A: 'Correct. The email server may be part of the outage, so the plan uses phones and an external status page.',
        B: 'Speed isn\'t the main problem; availability is.',
        C: 'There\'s no such general rule.',
        D: 'Possibly true, but the core reason is that email may not work.',
      },
    },
  ],
  testing: [
    {
      q: 'Which test actually measures whether a backup can be restored within the RTO?',
      options: { A: 'A tabletop exercise', B: 'Reading the backup logs', C: 'A restore validation test', D: 'A vendor\'s MTBF rating card' },
      answer: 'C',
      explain: {
        A: 'A tabletop only discusses the steps; it can\'t measure them.',
        B: 'Logs show a backup ran, not that it restores.',
        C: 'Correct. Restoring for real and timing it proves the RTO.',
        D: 'MTBF is about failure rates, not restores.',
      },
    },
    {
      q: 'In a tabletop, the facilitator announces, "The network manager is on holiday." What is this called?',
      options: { A: 'A cutover', B: 'An inject', C: 'A failback', D: 'A heartbeat' },
      answer: 'B',
      explain: {
        A: 'A cutover moves production to the DR site.',
        B: 'Correct. Injects are new developments that test the edges of the plan.',
        C: 'Failback is returning to the primary site.',
        D: 'Heartbeats are messages between HA units.',
      },
    },
  ],
  compare: [
    {
      type: 'matching',
      q: 'Match each statement to the concept.',
      terms: ['RPO', 'RTO', 'MTBF', 'MTTR'],
      defs: ['No more than 15 minutes of orders may be lost', 'The site must be back within 2 hours', 'This model averages 300,000 hours between failures', 'Replacing and restoring a switch averages 3 hours'],
      why: 'RPO is data you can lose, RTO is time you can be down, MTBF is how often equipment fails, and MTTR is how long repairs take.',
    },
    {
      q: 'What is the key difference between RTO and MTTR?',
      options: { A: 'RTO is counted in minutes, MTTR in hours', B: 'They are the same; one is just the old name', C: 'MTTR is for software and RTO for hardware', D: 'RTO is a target; MTTR is a measured average' },
      answer: 'D',
      explain: {
        A: 'Both can use any unit of time.',
        B: 'They mean different things.',
        C: 'Both can apply to hardware and software.',
        D: 'Correct. The business sets the RTO; MTTR describes how long repairs actually take.',
      },
    },
  ],
}

export const QUIZ = [
  {
    q: 'Which statement describes the recovery time objective (RTO)?',
    options: { A: 'The data loss allowed, measured back from the disaster', B: 'The maximum time to restore service after the disaster', C: 'The average running time between equipment failures', D: 'The time between full backups on a schedule' },
    answer: 'B',
    explain: {
      A: 'That is the RPO.',
      B: 'Correct. RTO looks forward from the disaster to service restored.',
      C: 'That is MTBF.',
      D: 'Backup frequency serves the RPO but isn\'t the RTO.',
    },
    page: 'rpo-rto',
  },
  {
    q: 'An application must lose no more than a few seconds of transactions. Which approach meets this RPO?',
    options: { A: 'Nightly full backups to an offline tape', B: 'Weekly differential backups to disk', C: 'Continuous replication to a second system', D: 'Monthly snapshots kept on the same storage' },
    answer: 'C',
    explain: {
      A: 'Nightly backups can lose up to a day.',
      B: 'Weekly backups can lose up to a week.',
      C: 'Correct. Replication keeps the copy within seconds (or, if synchronous, effectively zero).',
      D: 'Monthly snapshots can lose a month.',
    },
    page: 'backups',
  },
  {
    q: 'A switch has an MTBF of 50,000 hours and an MTTR of 30 hours. About how much downtime should you expect per year on average?',
    options: { A: 'About 21 minutes', B: 'About 30 hours', C: 'About 5 hours', D: 'About 3 days' },
    answer: 'C',
    explain: {
      A: 'That is the figure with a 2-hour MTTR.',
      B: '30 hours is one repair, but failures happen only about once every 5.7 years.',
      C: 'Correct. Availability 50,000 ÷ 50,030 = 99.94%, so 0.06% of 8,760 hours ≈ 5.3 hours.',
      D: 'That would need far more frequent failures.',
    },
    page: 'mttr-mtbf',
  },
  {
    q: 'Which change raises availability most cheaply for a reliable switch that takes a day to replace?',
    options: { A: 'Keeping a spare and a current config backup', B: 'Buying a model with double the MTBF rating', C: 'Polling the switch more often with SNMP', D: 'Moving the switch into a hot site somewhere' },
    answer: 'A',
    explain: {
      A: 'Correct. Cutting MTTR from a day to an hour or two is cheap and has a large effect.',
      B: 'Possible, but expensive and with a smaller effect than cutting MTTR.',
      C: 'Faster detection helps a little, but the day-long wait for parts remains.',
      D: 'A hot site is a far bigger and costlier change.',
    },
    page: 'mttr-mtbf',
  },
  {
    q: 'Two independent links each have 99% availability, and either can carry the traffic. What is the combined availability?',
    options: { A: '98.00%', B: '99.00%', C: '99.50%', D: '99.99%' },
    answer: 'D',
    explain: {
      A: 'That would be the case if both had to work (in series).',
      B: 'Adding a parallel link improves on one link alone.',
      C: 'Averages don\'t apply to parallel paths.',
      D: 'Correct. 1 − (0.01 × 0.01) = 99.99%: both must fail together.',
    },
    page: 'mttr-mtbf',
  },
  {
    q: 'What does a differential backup copy?',
    options: { A: 'Everything on the system, every time', B: 'Changes since the last backup of any kind', C: 'Changes since the last full backup', D: 'Only the files that users have opened' },
    answer: 'C',
    explain: {
      A: 'That is a full backup.',
      B: 'That is an incremental backup.',
      C: 'Correct. A restore needs the full plus only the latest differential.',
      D: 'Backups are based on changes, not on what users opened.',
    },
    page: 'backups',
  },
  {
    type: 'multi',
    q: 'Which TWO are parts of the 3-2-1 backup rule?',
    options: { A: 'Keep three copies of important data', B: 'Back up three times a day', C: 'Keep one copy off-site', D: 'Use one storage type for simplicity' },
    answers: ['A', 'C'],
    explain: {
      A: 'Correct. Three copies in total.',
      B: 'The rule says nothing about frequency.',
      C: 'Correct. One copy must be away from the main site.',
      D: 'The rule asks for two different types of storage.',
    },
    page: 'backups',
  },
  {
    q: 'By default, which network item is NOT saved in a Cisco switch\'s startup configuration and needs its own backup?',
    options: { A: 'The hostname of the switch', B: 'The interface descriptions', C: 'The enable secret password', D: 'The VLAN database (vlan.dat)' },
    answer: 'D',
    explain: {
      A: 'The hostname is in the configuration.',
      B: 'Descriptions are in the configuration.',
      C: 'The enable secret is in the configuration.',
      D: 'Correct. By default (VTP server or client mode), normal-range VLANs are stored in vlan.dat, separately from the configuration.',
    },
    page: 'backups',
  },
  {
    q: 'Which DR site is cheapest but slowest, providing only space, power, and cooling?',
    options: { A: 'Cold site', B: 'Warm site', C: 'Hot site', D: 'Mirror site' },
    answer: 'A',
    explain: {
      A: 'Correct. Equipment must be brought in after the disaster.',
      B: 'A warm site already has equipment installed.',
      C: 'A hot site is the most expensive.',
      D: 'A mirrored site is a full live duplicate, even costlier than a hot site; it\'s not the cheap option.',
    },
    page: 'dr-sites',
  },
  {
    q: 'A hot site is running but its data is restored only from weekly backups. What problem does this create?',
    options: { A: 'It can\'t meet any RTO at all', B: 'Up to a week of data could be lost', C: 'It becomes a cold site automatically', D: 'Failback becomes impossible' },
    answer: 'B',
    explain: {
      A: 'The running equipment still allows a fast takeover.',
      B: 'Correct. A site is only as current as the data feeding it; a hot site normally needs replication.',
      C: 'Nothing changes automatically, but without replication it no longer fits the usual meaning of a hot site.',
      D: 'Failback is still possible, just with old data.',
    },
    page: 'dr-sites',
  },
  {
    q: 'Why must a DR site be in a different building, ideally a different flood zone and power grid?',
    options: { A: 'Licences only work in a second building', B: 'Replication needs a long distance to run', C: 'So it isn\'t hit by the same disaster', D: 'So the DR site can use a different ISP' },
    answer: 'C',
    explain: {
      A: 'Licensing doesn\'t require distance.',
      B: 'Distance makes replication harder, not easier.',
      C: 'Correct. A DR site that shares the flood or power cut is useless.',
      D: 'A different ISP is useful, but the main reason is not sharing the disaster itself.',
    },
    page: 'dr-sites',
  },
  {
    q: 'An HSRP pair has one router forwarding for the virtual IP while the other waits. Which design is this?',
    options: { A: 'Active-active', B: 'Active-passive', C: 'Cold site', D: 'Load balancing' },
    answer: 'B',
    explain: {
      A: 'Only one HSRP router forwards for the virtual IP at a time.',
      B: 'Correct. The standby takes over when the active router\'s hellos stop.',
      C: 'A cold site is a DR location.',
      D: 'HSRP doesn\'t share one virtual IP\'s traffic between routers.',
    },
    page: 'active-modes',
  },
  {
    q: 'Both units of an active-passive firewall pair go active after their heartbeat cable is cut. What is this fault called?',
    options: { A: 'Failback', B: 'Alert fatigue', C: 'Split brain', D: 'A cold start' },
    answer: 'C',
    explain: {
      A: 'Failback is a planned return to the original unit.',
      B: 'Alert fatigue is about monitoring noise.',
      C: 'Correct. Each unit thinks the other died; extra heartbeat paths and a witness prevent it.',
      D: 'Not the term for this fault.',
    },
    page: 'active-modes',
  },
  {
    q: 'What is the main advantage of active-active over active-passive?',
    options: { A: 'It needs no heartbeat or state sync', B: 'Its failover is always instantaneous', C: 'It can run each unit at 80% safely', D: 'No unit sits idle during normal use' },
    answer: 'D',
    explain: {
      A: 'Active-active designs still need health checks and usually shared state.',
      B: 'Load still has to move to the survivor, and sessions may drop.',
      C: 'At 80% each, the survivor would need 160% after a failure.',
      D: 'Correct. Both units carry traffic, though you still can\'t safely use the spare capacity.',
    },
    page: 'active-modes',
  },
  {
    q: 'Which statement about high availability and disaster recovery is true?',
    options: { A: 'DR is simply a type of HA used for routers', B: 'Good HA makes a separate DR plan unnecessary', C: 'HA absorbs single failures; DR handles the rest', D: 'HA in one site protects against site-wide loss' },
    answer: 'C',
    explain: {
      A: 'DR covers far more than routers.',
      B: 'HA can\'t survive events that hit every redundant unit at once.',
      C: 'Correct. HA handles component failures automatically; DR covers floods, ransomware, and similar events.',
      D: 'Redundant units in one site share the same disaster.',
    },
    page: 'high-availability',
  },
  {
    q: 'During a recovery, why are DNS, DHCP, and NTP restored before the applications?',
    options: { A: 'They are the smallest servers, so they restore fastest', B: 'Almost everything else needs names and addresses', C: 'Their backups are always the newest ones available', D: 'Applications can\'t be restored until users log in' },
    answer: 'B',
    explain: {
      A: 'Size isn\'t the reason.',
      B: 'Correct. Logins and applications depend on name resolution, addressing, and correct time.',
      C: 'Backup age doesn\'t decide the order; dependencies do.',
      D: 'It\'s the other way round: users log in after the infrastructure and data are back.',
    },
    page: 'recovery',
  },
  {
    q: 'What is failback?',
    options: { A: 'Switching to the standby unit when the active one fails', B: 'Returning to the repaired primary after running elsewhere', C: 'Restoring the data from the latest incremental backup', D: 'Declaring a disaster officially and starting the plan' },
    answer: 'B',
    explain: {
      A: 'That is failover.',
      B: 'Correct. It\'s a planned change, including copying back data created at the DR site.',
      C: 'That is part of a restore.',
      D: 'That is declaring the disaster.',
    },
    page: 'recovery',
  },
  {
    q: 'Which validation test brings the DR site up alongside production without moving users?',
    options: { A: 'Tabletop exercise', B: 'Full interruption test', C: 'Restore test', D: 'Parallel test' },
    answer: 'D',
    explain: {
      A: 'A tabletop doesn\'t bring anything up.',
      B: 'A full interruption test shuts production and moves users.',
      C: 'A restore test checks one backup on a test system.',
      D: 'Correct. Both run side by side so the DR site can be checked safely.',
    },
    page: 'testing',
  },
  {
    q: 'A tabletop exercise reveals that the configuration backups are stored in the same closet as the switches. What should happen next?',
    options: { A: 'Record it in the after-action report and fix it', B: 'Ignore it, since no systems were actually tested', C: 'Re-take all backups, since the plan was discussed', D: 'Move the switches into the same room as the backups' },
    answer: 'A',
    explain: {
      A: 'Correct. Each finding gets an owner and a deadline, and the plan is updated.',
      B: 'Finding gaps like this is the point of a tabletop.',
      C: 'Re-taking the backups in the same closet leaves the same problem.',
      D: 'Keeping gear and backups together is the problem, not the fix.',
    },
    page: 'testing',
  },
  {
    q: 'Why is a DR plan retested after major network changes?',
    options: { A: 'The plan may describe an outdated network', B: 'Testing resets the RPO counters on each system', C: 'Insurers forbid testing more than once a year', D: 'Network changes automatically delete backups' },
    answer: 'A',
    explain: {
      A: 'Correct. New devices, addresses, and dependencies make old runbooks wrong.',
      B: 'There are no RPO counters to reset.',
      C: 'Insurers usually require testing, not limit it.',
      D: 'Changes don\'t delete backups.',
    },
    page: 'testing',
  },
  {
    type: 'ordering',
    q: 'Put these DR site types in order from fastest recovery to slowest.',
    items: ['Hot site', 'Warm site', 'Cold site'],
    why: 'A hot site is already running, a warm site needs data restored, and a cold site needs equipment brought in first.',
    page: 'dr-sites',
  },
  {
    type: 'matching',
    q: 'Match each DR test to what it does.',
    terms: ['Tabletop exercise', 'Restore test', 'Component failover test', 'Full interruption test'],
    defs: ['Talk through a scenario using the plan', 'Restore a backup to a test system and check it', 'Fail one unit of an HA pair and time it', 'Shut production and run on the DR site'],
    why: 'Tests range from discussion (tabletop) to increasingly realistic hands-on validation, up to a real cutover.',
    page: 'testing',
  },
  {
    q: 'An administrator deletes the wrong database, and it can\'t be fixed by normal troubleshooting. Is this a disaster in DR terms?',
    options: { A: 'No, it is a help desk incident, not DR', B: 'No, the data still exists on the old disks', C: 'No, only natural events and attacks count', D: 'Yes, human error can be a disaster too' },
    answer: 'D',
    explain: {
      A: 'Once normal troubleshooting can\'t fix it, it\'s a disaster, whatever the cause.',
      B: 'Deleted data isn\'t usable data; recovery needs a backup.',
      C: 'Natural and malicious events are only two of the four kinds.',
      D: 'Correct. Any event that removes systems or data beyond normal troubleshooting counts: natural, technical, human, or malicious.',
    },
    page: 'why-dr',
  },
  {
    q: 'A vendor quotes "average 4 hours to replace and restore a failed router." Which metric is that?',
    options: { A: 'MTTR', B: 'MTBF', C: 'RPO', D: 'RTO' },
    answer: 'A',
    explain: {
      A: 'Correct. Mean time to repair is the measured average time to get a device working again.',
      B: 'MTBF is the time between failures, not the repair.',
      C: 'RPO is about data loss.',
      D: 'RTO is a target the business sets, not a measured repair average.',
    },
    page: 'compare',
  },
]
