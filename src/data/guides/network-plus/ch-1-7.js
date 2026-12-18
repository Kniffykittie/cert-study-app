// Original study-guide content mapped to the public CompTIA N10-009 exam objectives (objective 1.7).
// Never copy or closely paraphrase a published book's text, structure, figures, or questions.
// Same block types and markup as ch-1-1.js. Page checks, the pre-test, and the chapter quiz live in ch-1-7-practice.js.
// Every worked example's math is verified by the scratchpad script check-subnets.mjs before shipping.

const ch_1_7 = {
  id: '1.7',
  title: 'IPv4 Addressing and Subnetting',
  objective: 'Given a scenario, use appropriate IPv4 network addressing.',
  minutes: 115,
  summary: 'How an IPv4 address and its mask divide into network and host, binary you actually need, finding the network, broadcast, and usable range for any address, subnetting and VLSM, CIDR and summarization, public vs private (RFC1918) addresses, APIPA and loopback, and the five old address classes.',
  sections: [
    {
      id: 'ipv4-anatomy',
      heading: 'What an IPv4 address really is',
      blocks: [
        { type: 'p', text: `Every lab so far has handed you addresses: 192.168.10.11 for FrontDesk, 203.0.113.1 for R1's internet side, a "/30" for each link. This chapter explains where those numbers come from, so you can plan addresses yourself and spot when one is wrong. It's the most math-heavy objective on the exam, and also one of the most useful on the job, so take it a page at a time and do the worked examples yourself.` },
        { type: 'p', text: `**Four numbers, 32 bits.** An [[ip|IPv4 address]] is a 32-bit number. Nobody wants to read 32 ones and zeros, so it's written as four 8-bit pieces called **[[octet|octets]]**, each shown as a decimal number from 0 to 255 and separated by dots: 192.168.10.11. That style is called **dotted decimal**.` },
        { type: 'p', text: `**Two parts: network and host.** Every address has two parts, the way a street address has a street name and a house number:` },
        { type: 'list', items: [
          `The **network part** says which network the device is on. Every device on the same network shares it.`,
          `The **host part** says which device it is on that network. Each device on the network has a different one.`,
        ] },
        { type: 'p', text: `For FrontDesk, 192.168.10.11 with the clinic's mask (explained below), the network part is 192.168.10 and the host part is 11. ExamRoom (192.168.10.12) shares the network part, so it's a neighbor; WebHost (198.51.100.10) doesn't, so FrontDesk must send to its default gateway to reach it. That decision, "is this address on my network or not?", is made constantly by every networked device, for every packet it sends, and it depends entirely on where the line between the two parts falls.` },
        { type: 'p', text: `**The subnet mask draws the line.** The address alone doesn't say where the network part ends. The [[subnet-mask|subnet mask]] does: another 32-bit number written next to the address, with **1 bits covering the network part and 0 bits covering the host part**. The clinic's mask is 255.255.255.0 (each 255 is eight 1 bits in a row; the next page shows why), which means "the first three octets are network, the last is host." It's usually written in a shorter form called a **[[prefix-length|prefix length]]**: /24, meaning "the first 24 bits are network." 192.168.10.11/24 says everything at once.` },
        { type: 'analogy', text: `Think of a phone number like (555) 867-5309. The area code says which region; the rest says which phone. A phone in the same area code is a local call. An IP address works the same way: the network part is the area code, the host part is the line, and the subnet mask is the rule that says how many digits make up the area code.` },
        { type: 'table', title: 'The phone analogy, mapped', head: ['Phone number', 'IPv4 address'], rows: [
          ['Area code', 'Network part'],
          ['The rest of the number', 'Host part'],
          ['Local call (same area code)', 'Same network: send directly'],
          ['Long distance (different area code)', 'Different network: send to the default gateway (router)'],
          ['Where it breaks', 'In a number like this, the area code is always three digits. An IP network part can be any length, which is exactly what subnetting uses: the mask can move the line'],
        ] },
        { type: 'p', text: `**Why a network admin must get this right.** If a device has the wrong mask, it misjudges which addresses are local: it may try to reach a remote server directly (and fail), or send a neighbor's traffic to the router. You'll create the first of those faults, a mask that's too big, in this chapter's second lab. On the exam, objective 1.7 is phrased "given a scenario," so expect questions like "which address can this host use?", "why can't this PC reach the server?", and "which mask fits 50 hosts?"` },
        { type: 'recap', items: [
          `An IPv4 address is 32 bits, written as four octets (0–255) in dotted decimal.`,
          `It has a network part (shared by the whole network) and a host part (unique to each device).`,
          `The subnet mask (or prefix length, such as /24) marks where the network part ends; a wrong mask breaks the "local or remote?" decision.`,
        ] },
      ],
    },
    {
      id: 'binary',
      heading: 'The binary you actually need',
      blocks: [
        { type: 'p', text: `Subnetting happens in binary, because masks don't always fall neatly between octets. The good news: you only ever need to handle one octet, eight bits, at a time, and there's a simple method.` },
        { type: 'p', text: `**Place values.** In decimal, each digit is worth ten times the one to its right (ones, tens, hundreds). In binary, each bit is worth **two** times the one to its right. For one octet, the eight places are worth:` },
        { type: 'table', head: ['Bit', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'], rows: [
          ['Worth', '128', '64', '32', '16', '8', '4', '2', '1'],
        ] },
        { type: 'p', text: `A bit that's 1 adds its place value; a 0 adds nothing. Add up the 1s and you have the decimal value. All eight on: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = **255**, which is why an octet tops out at 255.` },
        { type: 'p', text: `**Binary to decimal.** 11000000: the 128 and 64 bits are on, so 128 + 64 = **192**. 00100101: the 32, 4, and 1 bits are on, so 32 + 4 + 1 = **37**.` },
        { type: 'p', text: `**Decimal to binary: subtract the biggest place value that fits.** Convert 168:` },
        { type: 'steps', items: [
          `Does 128 fit in 168? Yes: write 1, and 168 − 128 = 40 is left.`,
          `64 in 40? No: write 0.`,
          `32 in 40? Yes: write 1, and 40 − 32 = 8 is left.`,
          `16 in 8? No: 0. 8 in 8? Yes: 1, and 0 is left.`,
          `4, 2, 1 in 0? No: 0, 0, 0.`,
          `Result: **10101000** = 168.`,
        ] },
        { type: 'p', text: `Try it with the octet below: tap bits on and off and watch the value change, or tap one of the examples.` },
        { type: 'diagram', name: 'binary-octet' },
        { type: 'p', text: `**The only nine mask values.** A mask is always a run of 1s followed by 0s, never mixed. So a single octet of a mask can only ever be one of nine values. Learn this row; it saves most of the binary work on the exam:` },
        { type: 'table', title: 'Every possible mask octet', head: ['1 bits', '0', '1', '2', '3', '4', '5', '6', '7', '8'], rows: [
          ['Binary', '00000000', '10000000', '11000000', '11100000', '11110000', '11111000', '11111100', '11111110', '11111111'],
          ['Decimal', '0', '128', '192', '224', '240', '248', '252', '254', '255'],
        ] },
        { type: 'p', text: `Notice the pattern: each value adds the next place value (128, +64 = 192, +32 = 224, +16 = 240, and so on). If you can write the place values, you can rebuild this row in the exam room.` },
        { type: 'p', text: `**Powers of two.** The next pages write numbers like 2^6, which means six 2s multiplied together: 2 × 2 × 2 × 2 × 2 × 2 = 64. Each step up doubles the value. Subnet and host counts are all powers of two, so keep this row handy:` },
        { type: 'table', title: 'Powers of two', head: ['n', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], rows: [
          ['2^n', '2', '4', '8', '16', '32', '64', '128', '256', '512', '1,024', '2,048', '4,096'],
        ] },
        { type: 'recap', items: [
          `Binary place values in an octet: 128, 64, 32, 16, 8, 4, 2, 1. Add the places with a 1.`,
          `To convert decimal to binary, subtract the largest place value that fits, left to right.`,
          `A mask octet can only be 0, 128, 192, 224, 240, 248, 252, 254, or 255.`,
          `2^n means n 2s multiplied together; each step doubles (2^6 = 64, 2^8 = 256).`,
        ] },
      ],
    },
    {
      id: 'masks-cidr-notation',
      heading: 'Masks and prefix lengths',
      blocks: [
        { type: 'p', text: `A mask written in dotted decimal and a prefix length are two ways of writing the same thing. /24 means 24 one-bits followed by 8 zero-bits: 11111111.11111111.11111111.00000000, which is 255.255.255.0.` },
        { type: 'p', text: `**Converting a prefix to a mask.** Take /26. Every full group of 8 ones is a 255. 26 = 8 + 8 + 8 + 2, so three octets of 255 and then an octet with 2 ones: 11000000 = 192. The mask is **255.255.255.192**. For /20: 20 = 8 + 8 + 4, so 255.255, then 4 ones (11110000 = 240), then 0: **255.255.240.0**.` },
        { type: 'p', text: `**Host bits = 32 − prefix.** Whatever bits the mask doesn't cover belong to the host part. A /26 leaves 32 − 26 = 6 host bits, which can count 2^6 = 64 addresses. The "usable" count in the table is 2 fewer for every prefix up to /30, for a reason the next page explains (/31 and /32 are special cases, also on the next page). To go the other way, from a dotted mask to a prefix, count the ones: 255.255.248.0 = 8 + 8 + 5 + 0 = /21.` },
        { type: 'table', title: 'Common prefixes', head: ['Prefix', 'Mask', 'Host bits', 'Usable hosts'], rows: [
          ['/8', '255.0.0.0', '24', '16,777,214'],
          ['/16', '255.255.0.0', '16', '65,534'],
          ['/17', '255.255.128.0', '15', '32,766'],
          ['/18', '255.255.192.0', '14', '16,382'],
          ['/19', '255.255.224.0', '13', '8,190'],
          ['/20', '255.255.240.0', '12', '4,094'],
          ['/21', '255.255.248.0', '11', '2,046'],
          ['/22', '255.255.252.0', '10', '1,022'],
          ['/23', '255.255.254.0', '9', '510'],
          ['/24', '255.255.255.0', '8', '254'],
          ['/25', '255.255.255.128', '7', '126'],
          ['/26', '255.255.255.192', '6', '62'],
          ['/27', '255.255.255.224', '5', '30'],
          ['/28', '255.255.255.240', '4', '14'],
          ['/29', '255.255.255.248', '3', '6'],
          ['/30', '255.255.255.252', '2', '2'],
          ['/31', '255.255.255.254', '1', '2, on point-to-point links only (next page)'],
          ['/32', '255.255.255.255', '0', 'One single address (a route to one host, or a router\'s loopback interface)'],
        ] },
        { type: 'p', text: `**How a device uses the mask.** To find which network an address is on, a device does a bitwise **AND** of the address and the mask: in every bit position, the result is 1 only if both are 1. Where the mask has 1s, the address bits pass through; where it has 0s, the result is 0. In plain words: **keep the network part, zero out the host part.**` },
        { type: 'example', title: 'Is ExamRoom local?', blocks: [
          { type: 'p', text: `FrontDesk (192.168.10.11/24) wants to send to ExamRoom (192.168.10.12).` },
          { type: 'steps', items: [
            `FrontDesk's own network: 192.168.10.11 AND 255.255.255.0 = **192.168.10.0** (the last octet is zeroed).`,
            `ExamRoom's network, using FrontDesk's mask: 192.168.10.12 AND 255.255.255.0 = **192.168.10.0**.`,
            `Same result, so ExamRoom is local: FrontDesk uses ARP to find its MAC address and sends directly through the switch.`,
            `For WebHost, 198.51.100.10 AND 255.255.255.0 = 198.51.100.0: different, so FrontDesk sends to its default gateway, R1.`,
          ] },
        ] },
        { type: 'p', text: `You'll rarely write out the AND bit by bit. With a mask octet of 255 the address octet stays as it is; with 0 it becomes 0. Only an octet with one of the in-between values (128, 192, 224…) needs real work, and the next two pages give you a fast way to do it.` },
        { type: 'recap', items: [
          `A prefix length counts the mask's 1 bits: /26 = 255.255.255.192, /20 = 255.255.240.0.`,
          `Usable hosts = 2^(host bits) − 2. Memorize /24 254, /25 126, /26 62, /27 30, /28 14, /29 6, /30 2.`,
          `A device ANDs an address with the mask to find its network: keep the network bits, zero the host bits.`,
        ] },
      ],
    },
    {
      id: 'network-broadcast',
      heading: 'Network, broadcast, and usable addresses',
      blocks: [
        { type: 'p', text: `A **subnet** is one network defined by an address and a mask, such as the clinic's 192.168.10.0/24 (the next page shows how to split a network into several). Every subnet reserves two addresses, which is where the "− 2" in the host count comes from:` },
        { type: 'list', items: [
          `**The [[network-address|network address]]**: all host bits 0. It names the subnet itself (192.168.10.0 for the clinic) and appears in routing tables. You can't give it to a device.`,
          `**The [[broadcast-address|broadcast address]]**: all host bits 1. Sending to it reaches every device on the subnet (192.168.10.255 for the clinic). You can't give it to a device either. (A related address, 255.255.255.255, is the **limited broadcast**: "everyone on the network I'm plugged into," used by devices that don't know their own subnet yet, such as a DHCP client asking for an address.)`,
          `**Usable host addresses**: everything in between. The first is the network address + 1; the last is the broadcast address − 1.`,
        ] },
        { type: 'p', text: `So a /24 has 2^8 = 256 addresses in total, minus 2, leaving **254 usable**. The general formula, with h = the number of host bits (32 minus the prefix):` },
        { type: 'p', text: `**Usable hosts = 2^h − 2**` },
        { type: 'example', title: 'Worked example: 192.168.10.77/27', blocks: [
          { type: 'steps', items: [
            `**Mask:** /27 = 255.255.255.224. The interesting octet is the fourth (the only one that isn't 255 or 0). If every octet of a mask is 255 or 0 (/8, /16, /24), there's no interesting octet: keep the 255 octets, and use 0s for the network and 255s for the broadcast.`,
            `**Block size:** 256 − 224 = **32**. Subnets in that octet start at multiples of 32: 0, 32, 64, 96, 128, 160, 192, 224.`,
            `**Why 32?** 224 is 11100000: the last network bit in that octet is the 32s place, so the network part can only change in steps of 32. You can check with the AND from the last page: 77 = 01001101; AND 11100000 = 01000000 = **64**.`,
            `**Which block holds 77?** It's between 64 and 96, so it's in the block starting at 64.`,
            `**Network address:** 192.168.10.64. **Broadcast:** one below the next block, 96 − 1 = **192.168.10.95**.`,
            `**Usable range:** 192.168.10.65 to 192.168.10.94, which is 30 hosts (2^5 − 2 = 30, matching the table).`,
          ] },
        ] },
        { type: 'p', text: `That **block size** shortcut (256 minus the interesting mask octet) is the most useful trick in this chapter: it tells you the size of every subnet, so you can find any address's network by counting in steps. Some people call it the "magic number."` },
        { type: 'example', title: 'Worked example: a larger subnet, 172.16.45.200/20', blocks: [
          { type: 'steps', items: [
            `**Mask:** /20 = 255.255.240.0. The interesting octet is now the **third** (240).`,
            `**Block size:** 256 − 240 = **16**, counted in the third octet: 0, 16, 32, 48, 64…`,
            `**Which block holds the third octet, 45?** Between 32 and 48, so the block starts at 32.`,
            `**Network:** 172.16.32.0. **Broadcast:** the block ends at 47 in the third octet, and every host bit after that is 1: **172.16.47.255**.`,
            `**Usable:** 172.16.32.1 to 172.16.47.254: 2^12 − 2 = 4,094 hosts.`,
          ] },
          { type: 'p', text: `The method is the same; only the octet you count in moves. Everything after the interesting octet is all 0s in the network address and all 255s in the broadcast address.` },
          { type: 'p', text: `Notice that addresses like 172.16.32.255 and 172.16.33.0 look like a broadcast and a network address, but in this /20 they're ordinary usable hosts. Only the very first address of the whole block (172.16.32.0) and the very last (172.16.47.255) are reserved.` },
        ] },
        { type: 'note', text: `**Two special cases.** A /30 has 4 addresses and 2 usable: perfect for a point-to-point link, one address per end (the labs used them for every router link). A /31 has just 2 addresses, and on point-to-point links both are usable, because a link with only two devices needs no separate network or broadcast address (RFC 3021). /30 is still the usual choice, because /31 needs equipment that supports RFC 3021. A /32 is a single address, used for a route to one specific host.` },
        { type: 'p', text: `Use the calculator below to check yourself: type any address with its prefix and compare its answers with yours. Do the work by hand first, though; the exam has no calculator.` },
        { type: 'diagram', name: 'subnet-calculator' },
        { type: 'recap', items: [
          `Network address = all host bits 0; broadcast = all host bits 1; usable = everything between.`,
          `Block size = 256 − the interesting mask octet. Count in blocks to find the subnet an address is in.`,
          `/30 = 2 usable (point-to-point links); /31 = 2 usable on point-to-point links; /32 = one host.`,
        ] },
      ],
    },
    {
      id: 'subnetting',
      heading: 'Subnetting: splitting a network into smaller ones',
      blocks: [
        { type: 'p', text: `**Why split a network at all?** One big network has drawbacks. Every broadcast (ARP requests, DHCP) reaches every device, so a network of 1,000 devices is noisy. Everyone can reach everyone directly, so there's nowhere to put a firewall rule between, say, staff PCs and the payment terminals. And when something goes wrong, the problem can be anywhere. Splitting it into [[subnet|subnets]] gives smaller broadcast domains, natural places for security rules (the router between subnets), and smaller areas to troubleshoot.` },
        { type: 'p', text: `**How: borrow host bits.** To subnet, you move the line between network and host to the right, "borrowing" host bits to number the subnets. Each borrowed bit doubles the number of subnets and halves the size of each:` },
        { type: 'list', items: [
          `**Subnets created = 2^b**, where b is the number of bits borrowed: b = new prefix − original prefix (so /24 to /26 borrows 2; /16 to /20 borrows 4).`,
          `**Usable hosts per subnet = 2^h − 2**, with the host bits that remain.`,
        ] },
        { type: 'example', title: 'Worked example: 192.168.10.0/24 into four subnets', blocks: [
          { type: 'steps', items: [
            `Four subnets need 2 borrowed bits (2^2 = 4). The new prefix is /24 + 2 = **/26** (255.255.255.192).`,
            `Why four? The 2 borrowed bits are the first two bits of the fourth octet, and they can be 00, 01, 10, or 11: four patterns, four subnets. With x for the host bits: 00xxxxxx = .0, 01xxxxxx = .64, 10xxxxxx = .128, 11xxxxxx = .192. A third borrowed bit would give eight patterns, which is why each borrowed bit doubles the count.`,
            `Host bits left: 32 − 26 = 6, so each subnet has 2^6 − 2 = **62** usable hosts.`,
            `Block size: 256 − 192 = 64. The subnets start at .0, .64, .128, and .192.`,
          ] },
          { type: 'table', head: ['Subnet', 'Network', 'Usable range', 'Broadcast'], rows: [
            ['1', '192.168.10.0/26', '.1 – .62', '.63'],
            ['2', '192.168.10.64/26', '.65 – .126', '.127'],
            ['3', '192.168.10.128/26', '.129 – .190', '.191'],
            ['4', '192.168.10.192/26', '.193 – .254', '.255'],
          ] },
        ] },
        { type: 'p', text: `**Two questions the exam always asks.** Work them from the formulas:` },
        { type: 'example', title: 'Which mask gives at least 50 hosts per subnet?', blocks: [
          { type: 'steps', items: [
            `Find the smallest h where 2^h − 2 ≥ 50. 2^5 − 2 = 30 (too few). 2^6 − 2 = 62 (enough). So h = 6.`,
            `Prefix = 32 − 6 = **/26** (255.255.255.192).`,
          ] },
        ] },
        { type: 'example', title: 'A /24 must be split into 5 subnets. Which mask?', blocks: [
          { type: 'steps', items: [
            `Find the smallest b where 2^b ≥ 5. 2^2 = 4 (too few). 2^3 = 8 (enough). So borrow 3 bits.`,
            `Prefix = 24 + 3 = **/27** (255.255.255.224), giving 8 subnets of 30 usable hosts each, with 3 spare subnets for later.`,
          ] },
        ] },
        { type: 'p', text: `Notice the trade-off in those two answers: more subnets means fewer hosts in each. Asking for more of one always costs the other, because you're dividing the same 32 bits.` },
        { type: 'recap', items: [
          `Subnetting shrinks broadcast domains, creates places for security rules, and makes troubleshooting easier.`,
          `Borrowing b bits gives 2^b subnets; the h bits left give 2^h − 2 hosts each.`,
          `For "N hosts" find the smallest h with 2^h − 2 ≥ N; for "N subnets" find the smallest b with 2^b ≥ N.`,
        ] },
      ],
    },
    {
      id: 'vlsm',
      heading: 'VLSM: different-sized subnets from one block',
      blocks: [
        { type: 'p', text: `Splitting a /24 into four /26s gives four subnets of 62 hosts each. But real departments aren't the same size. If one needs 100 hosts and a router link needs just 2, equal subnets waste addresses (60 unused on the link) or don't fit at all (100 won't fit in 62).` },
        { type: 'p', text: `[[vlsm|VLSM]] (Variable Length Subnet Mask) lets each subnet in a block have its own prefix length, sized to what it needs. The method:` },
        { type: 'steps', items: [
          `List every network you need, with its host count.`,
          `Sort them **largest first**.`,
          `For each, pick the longest prefix (the smallest subnet) that still fits: the smallest h with 2^h − 2 ≥ hosts. (A longer prefix means more network bits, fewer host bits, and so a smaller subnet.) Count the router interface as one of the hosts.`,
          `Allocate them in order from the start of the block, each starting right where the last one ended. Because each block is a power of two and you go largest first, every subnet starts on a valid boundary and nothing overlaps.`,
        ] },
        { type: 'example', title: 'Worked example: Brightwater\'s new building, 172.16.40.0/24', blocks: [
          { type: 'p', text: `Dana has 172.16.40.0/24 for a new building with three departments and one router link back to the clinic.` },
          { type: 'table', head: ['Need', 'Hosts', 'Prefix (usable)', 'Subnet', 'Usable range', 'Broadcast'], rows: [
            ['Staff', '100', '/25 (126)', '172.16.40.0/25', '.1 – .126', '.127'],
            ['Exam rooms', '50', '/26 (62)', '172.16.40.128/26', '.129 – .190', '.191'],
            ['Lab equipment', '20', '/27 (30)', '172.16.40.192/27', '.193 – .222', '.223'],
            ['Link to the clinic', '2', '/30 (2)', '172.16.40.224/30', '.225 – .226', '.227'],
          ] },
          { type: 'steps', items: [
            `Staff, 100 hosts: 2^7 − 2 = 126 fits, so /25. It starts at .0 and uses 128 addresses: .0 to .127.`,
            `Exam rooms, 50 hosts: /26 (62). It starts at the next free address, .128, and uses 64: .128 to .191.`,
            `Lab equipment, 20 hosts: /27 (30). It starts at .192 and uses 32: .192 to .223.`,
            `The link, 2 hosts: /30. It starts at .224 and uses 4: .224 to .227.`,
            `**.228 to .255 is still free** for future growth (a new subnet placed there must still start on its own boundary; the patterns page shows how). Equal-sized subnets couldn't do this: a /26 is too small for Staff, and /25s (big enough for Staff) give only two subnets. VLSM fit all four with room to spare.`,
          ] },
        ] },
        { type: 'p', text: `**Boundaries.** A subnet's network address must be a multiple of its block size; that starting point is its **boundary**. A /25 (block 128) can start only at .0 or .128; a /26 (block 64) only at .0, .64, .128, or .192; a /30 (block 4) at any multiple of 4.` },
        { type: 'p', text: `**Why largest first?** Try it smallest first: the /30 at .0–.3. The /27 can't start at .4, because 4 isn't a multiple of 32, so it jumps to .32, leaving .4–.31 as a hole in the middle of the plan. The /26 then lands at .64 and the /25 at .128. Everything still fits here, but the free space now sits between subnets instead of in one piece at the end, and in a bigger plan every jump adds another hole. Largest first leaves all the free space in one block at the end (.228–.255), ready for whatever comes next. You'll build this exact plan in this chapter's second lab.` },
        { type: 'analogy', text: `Think of dividing a parking lot among the tenants of a new building. The biggest tenant gets the biggest section, smaller tenants get smaller ones, and the leftover spaces stay together at the far end for whoever moves in next.` },
        { type: 'table', title: 'The parking lot, mapped', head: ['Parking lot', 'VLSM'], rows: [
          ['The whole lot', 'The address block (172.16.40.0/24)'],
          ['One tenant\'s section', 'One subnet'],
          ['Parking spaces in a section', 'Host addresses'],
          ['Section sized to the tenant', 'Prefix sized to the host count'],
          ['Where it breaks', 'A real lot can have sections of any size starting anywhere. Subnets come only in powers of two and must start on their boundary, and each (up to a /30) loses two addresses (network and broadcast)'],
        ] },
        { type: 'recap', items: [
          `VLSM gives each subnet in a block its own prefix, sized to its host count, so addresses aren't wasted.`,
          `Method: list needs, sort largest first, pick the longest prefix that fits each, allocate them back to back.`,
          `A subnet must start on a multiple of its block size (its boundary); largest first keeps the free space in one piece.`,
          `Point-to-point links get /30 (or /31); large departments get /25 or bigger.`,
        ] },
      ],
    },
    {
      id: 'cidr',
      heading: 'CIDR and summarization',
      blocks: [
        { type: 'p', text: `**The problem CIDR solved.** In the early internet, addresses came in only three sizes, set by their class (page 10; you don't need the details yet): about 16 million (class A), 65,534 (class B), or 254 (class C). A company needing 2,000 addresses was too big for a class C, so it got a class B and wasted over 63,000 addresses. By the early 1990s the internet was running out of addresses, and routers were filling up with one route for every small network.` },
        { type: 'p', text: `[[cidr|CIDR]] (Classless Inter-Domain Routing), introduced in 1993, fixed both problems by throwing out the fixed sizes: any prefix length is allowed, not just /8, /16 and /24 (each block still starts on a multiple of its own size). That's where the "/24" notation comes from, and it's why this chapter has been writing every address with a prefix. Two things follow:` },
        { type: 'list', items: [
          `**Right-sized allocations.** The company needing 2,000 addresses can be given a /21 (2,046 usable) instead of a whole class B.`,
          `**[[summarization|Summarization]] (supernetting).** A router can advertise several neighboring networks as one larger prefix, so other routers need just one route instead of many.`,
        ] },
        { type: 'p', text: `**How to summarize.** Write the networks in binary and find how many leading bits they all share; that count is the summary's prefix length. The shortcut: summarize only a block of networks that's a power of two in size and starts on a matching boundary. For N consecutive /24 networks, the summary is /24 minus the bits needed to count N (4 → /22, 8 → /21, 16 → /20), and the first network's third octet must be a multiple of N: 192.168.16.0 to 192.168.23.0 is 192.168.16.0/21.` },
        { type: 'example', title: 'Worked example: four branch networks into one route', blocks: [
          { type: 'p', text: `The North clinic's one LAN, 10.1.0.0/24, is growing to four: 10.1.0.0/24, 10.1.1.0/24, 10.1.2.0/24, and 10.1.3.0/24.` },
          { type: 'steps', items: [
            `The first two octets (10.1) are the same in all four: that's 16 shared bits.`,
            `The third octets are 0, 1, 2, 3: in binary 00000000, 00000001, 00000010, 00000011. The first 6 bits (000000) are shared; the last 2 differ.`,
            `Shared bits: 16 + 6 = 22. The summary is **10.1.0.0/22**, covering 10.1.0.0 to 10.1.3.255.`,
            `Head office now needs one route, "10.1.0.0/22 → North," instead of four.`,
          ] },
          { type: 'p', text: `Get it wrong and traffic goes missing: a /23 summary would cover only 10.1.0.0 to 10.1.1.255, so the 10.1.2.0 and 10.1.3.0 LANs would be unreachable. You'll configure this summary, and see the /23 mistake, in this chapter's third lab.` },
        ] },
        { type: 'example', title: 'Second example: a group that doesn\'t summarize cleanly', blocks: [
          { type: 'p', text: `Suppose the four LANs were 10.1.1.0/24 to 10.1.4.0/24 instead.` },
          { type: 'steps', items: [
            `Four networks would need a block of 4 (a /22), and a block of 4 must start on a multiple of 4 in the third octet: 0, 4, 8…`,
            `These start at 1, which isn't a boundary, and they cross from the 0–3 block into the 4–7 block.`,
            `The longest single prefix that covers them all (the smallest single block) is 10.1.0.0/21 (third octets 0 to 7), which would also claim 10.1.0.0, 10.1.5.0, 10.1.6.0, and 10.1.7.0, networks that don't exist at North.`,
            `So you'd use three routes instead: 10.1.1.0/24, 10.1.2.0/23 (covering .2 and .3), and 10.1.4.0/24. **The lesson: number your networks on boundaries from the start**, so they summarize cleanly.`,
          ] },
        ] },
        { type: 'p', text: `**Why it matters on the job.** The internet's routing table holds roughly a million routes today; without summarization it would be many times larger. Inside a company, summarizing each site's networks keeps routing tables small and means a change inside one site doesn't ripple through every router.` },
        { type: 'recap', items: [
          `CIDR (1993) replaced fixed class sizes with any prefix length, ending the waste of classful addressing.`,
          `Summarization advertises several networks as one shorter prefix: count the leading bits they all share.`,
          `10.1.0.0/24 through 10.1.3.0/24 summarize to 10.1.0.0/22. A prefix that's too long (/23) misses networks; one that's too short (/21) claims networks that aren't there.`,
        ] },
      ],
    },
    {
      id: 'private-public',
      heading: 'Public and private addresses (RFC1918)',
      blocks: [
        { type: 'p', text: `**Public addresses** are unique across the whole internet. They're handed out by regional registries to internet providers and organizations, and every router on the internet can reach them. There aren't enough of them (the whole IPv4 space is only about 4.3 billion addresses, for far more devices), so most devices don't get one.` },
        { type: 'p', text: `**Private addresses** are three ranges set aside by a standard called [[rfc1918|RFC1918]] for use inside organizations. Anyone can use them, so thousands of companies use the same ones at once; that's fine, because internet routers refuse to carry them. To reach the internet, private addresses are translated to a public one by [[nat|NAT]] at the edge, exactly what your home router and the NAT gateway in chapter 1.3 do.` },
        { type: 'table', title: 'The RFC1918 private ranges', head: ['Range', 'Prefix', 'Size', 'Typical use'], rows: [
          ['10.0.0.0 – 10.255.255.255', '10.0.0.0/8', 'About 16.7 million addresses', 'Large companies; cloud VPCs (the booking VPC used 10.20.0.0/16)'],
          ['172.16.0.0 – 172.31.255.255', '172.16.0.0/12', 'About 1 million addresses', 'Medium networks'],
          ['192.168.0.0 – 192.168.255.255', '192.168.0.0/16', '65,536 addresses', 'Homes and small offices (the clinic uses 192.168.10.0/24)'],
        ] },
        { type: 'note', text: `**The 172 range is the trap.** 172.16.0.0/12 runs from 172.**16** to 172.**31** (a /12 is mask 255.240.0.0: block 256 − 240 = 16 in the second octet, so the block that starts at 16 ends at 31). So 172.20.5.1 is private, but 172.32.0.1 and 172.15.0.1 are public. Exam questions love this boundary.` },
        { type: 'p', text: `**Other special ranges you've already used.** A few more ranges aren't RFC1918 but aren't ordinary public addresses either:` },
        { type: 'table', head: ['Range', 'Purpose'], rows: [
          ['192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24', 'Documentation ranges (RFC 5737): reserved for examples and labs, never used on the real internet. The labs used them to stand in for public addresses (ISP, WebHost, BackupISP)'],
          ['100.64.0.0/10', 'Shared address space for carrier-grade NAT: providers use it between their customers and their own NAT'],
          ['169.254.0.0/16', 'APIPA (next page)'],
          ['127.0.0.0/8', 'Loopback (next page)'],
        ] },
        { type: 'example', title: 'Classify the clinic\'s addresses', blocks: [
          { type: 'list', items: [
            `192.168.10.11 (FrontDesk): **private**, RFC1918 192.168.0.0/16.`,
            `10.20.1.10 (BookingWeb in the cloud VPC): **private**, RFC1918 10.0.0.0/8. Customers reach it through the cloud's public address.`,
            `172.16.40.130 (the new building, next lab): **private**, RFC1918 172.16.0.0/12.`,
            `203.0.113.1 (R1's internet side): a **documentation** address standing in for the public address a real provider would assign.`,
          ] },
        ] },
        { type: 'recap', items: [
          `Public addresses are globally unique and routable on the internet; private ones are reused inside organizations and need NAT to reach the internet.`,
          `RFC1918: 10.0.0.0/8, 172.16.0.0/12 (172.16–172.31 only), 192.168.0.0/16.`,
          `192.0.2.0/24, 198.51.100.0/24, and 203.0.113.0/24 are documentation ranges; 100.64.0.0/10 is carrier-grade NAT space.`,
        ] },
      ],
    },
    {
      id: 'apipa-loopback',
      heading: 'APIPA and loopback',
      blocks: [
        { type: 'p', text: `**APIPA: the "I couldn't get an address" address.** Most devices get their address from [[dhcp|DHCP]]. When a device set to DHCP gets no answer at all, it doesn't give up: it picks a random address from **169.254.0.0/16** for itself (in practice from 169.254.1.0 to 169.254.254.255; the first and last 256 are reserved), checks no neighbor is using it, and carries on. Microsoft calls this [[apipa|APIPA]] (Automatic Private IP Addressing); the standard name is IPv4 link-local addressing.` },
        { type: 'p', text: `An APIPA address lets devices on the same physical network talk to each other, with no router and no DHCP server. But routers never forward 169.254 traffic, and the device has no default gateway, so it can't reach anything beyond its own network segment.` },
        { type: 'p', text: `**Why it matters on the job:** a 169.254 address is a **symptom**, not a setting. It means "this device asked DHCP for an address and nobody answered." When a user says "no internet" and ipconfig shows 169.254.x.x, you know where to look:` },
        { type: 'steps', items: [
          `Is the cable connected and the link light on? (No link, no DHCP.)`,
          `Is the switch port in the right VLAN and enabled?`,
          `Is the DHCP server running, and does its pool have free addresses left?`,
          `If the DHCP server is on another subnet, is the router relaying the requests to it (a DHCP relay, chapter 1.4)?`,
        ] },
        { type: 'p', text: `**Loopback: talking to yourself.** The whole **127.0.0.0/8** range is reserved for [[loopback|loopback]]: traffic sent to it never leaves the device; it's handed straight back to the device's own network software. The usual address is **127.0.0.1**, and the name **localhost** points to it (and to ::1 in IPv6).` },
        { type: 'list', items: [
          `**Testing the stack:** "ping 127.0.0.1" checks that the computer's TCP/IP software works, without touching the network card or cable. If it fails, the problem is inside the computer. If it works, the stack is running, so check the PC's own address settings next, then the card and cable.`,
          `**Local services:** a developer runs a web server on their own laptop and opens http://localhost:8080 to test it; nothing crosses the network.`,
        ] },
        { type: 'note', text: `**Don't confuse the two "loopbacks."** The **loopback address** (127.0.0.0/8) is the device talking to itself. A router's **loopback interface** ("interface loopback 0," which you configured in chapter 1.4's and 1.6's labs) is a virtual interface you give an ordinary address, such as 10.1.0.1/24; it stays up unless shut down and is reachable by other devices, which is why it's used for router IDs and management. Same word, different things.` },
        { type: 'example', title: 'Three tickets, three addresses', blocks: [
          { type: 'list', items: [
            `**A lobby tablet shows 169.254.37.12 and can't reach anything.** APIPA: DHCP failed. Check its link and the DHCP server's pool.`,
            `**A PC can't ping 127.0.0.1.** Its own network software is broken: reinstall or reset the network stack before touching any cables.`,
            `**A PC shows 192.168.10.105 but can't reach the internet, while neighbors can.** Not APIPA: it has a real address on the clinic's network, so getting an address worked. Check its gateway and DNS settings (chapter 1.1's bottom-up method).`,
          ] },
        ] },
        { type: 'recap', items: [
          `APIPA (169.254.0.0/16) is self-assigned when DHCP gets no answer: local-only, no gateway. Treat it as a DHCP-failure symptom.`,
          `Loopback (127.0.0.0/8, usually 127.0.0.1 = localhost) never leaves the device; pinging it tests the TCP/IP stack.`,
          `A router's loopback interface is a different thing: a virtual interface with a normal, reachable address.`,
        ] },
      ],
    },
    {
      id: 'classes',
      heading: 'The five address classes',
      blocks: [
        { type: 'p', text: `Before CIDR, every IPv4 address belonged to a **[[ip-class|class]]** that fixed its network size, and the class was set by the first few bits of the address. Classes no longer control how networks are built (CIDR replaced them), but the names are still used everywhere ("a class C network"), the default masks still come from them, and the exam asks you to identify them by the first octet.` },
        { type: 'table', title: 'IPv4 address classes', head: ['Class', 'First octet', 'Leading bits', 'Default mask', 'Use'], rows: [
          ['A', '1 – 126', '0', '/8 (255.0.0.0)', 'Huge networks: 16.7 million hosts each'],
          ['B', '128 – 191', '10', '/16 (255.255.0.0)', 'Large networks: 65,534 hosts each'],
          ['C', '192 – 223', '110', '/24 (255.255.255.0)', 'Small networks: 254 hosts each'],
          ['D', '224 – 239', '1110', 'None', 'Multicast groups (chapter 1.4)'],
          ['E', '240 – 255', '1111', 'None', 'Experimental / reserved'],
        ] },
        { type: 'p', text: `**Where 127 went.** Class A's leading 0 covers first octets 0 to 127 (the biggest number starting with 0 is 01111111 = 127), but 0 is reserved ("this network") and 127 is the loopback range, so usable class A networks run from 1 to 126. That's why tables list class A as 1–126 and class B as starting at 128.` },
        { type: 'p', text: `**Reading a class from the leading bits.** The classes are set by where the first 0 appears: class A starts with 0, B with 10, C with 110, D with 1110, and E with 1111. Convert the first octet's start: 128 is 10000000 (starts 10, class B); 192 is 11000000 (starts 110, class C); 224 is 11100000 (starts 1110, class D). The boundaries 128, 192, 224, 240 are the same mask values from page 2.` },
        { type: 'example', title: 'Name the class', blocks: [
          { type: 'list', items: [
            `**10.20.1.10:** first octet 10 → class A (and RFC1918 private).`,
            `**172.16.40.130:** first octet 172 → class B (and RFC1918 private).`,
            `**192.168.10.11:** first octet 192 → class C (and RFC1918 private).`,
            `**224.0.0.5:** first octet 224 → class D, multicast (the OSPF group from chapter 1.4).`,
            `**250.1.1.1:** first octet 250 → class E, experimental; never assigned to devices.`,
          ] },
        ] },
        { type: 'p', text: `**Class vs. actual mask.** An address's class tells you its *default* mask, not its real one. 192.168.10.77/27 is a class C address on a /27 subnet: the class is about the first octet, while the prefix length says how the network is actually divided. "Classful" means using only the default masks; "classless" (CIDR) means any mask.` },
        { type: 'recap', items: [
          `Class A 1–126 (/8), B 128–191 (/16), C 192–223 (/24), D 224–239 (multicast), E 240–255 (experimental). 127 is loopback.`,
          `The class comes from the leading bits: 0, 10, 110, 1110, 1111.`,
          `Classes set the default mask only; CIDR lets any address use any prefix length.`,
        ] },
      ],
    },
    {
      id: 'patterns',
      heading: 'Subnetting workout: every exam pattern',
      blocks: [
        { type: 'p', text: `Subnetting questions come in a handful of patterns. Each one uses the same few tools you already have: host bits (h = 32 − prefix), borrowed bits (b = new prefix − original prefix), the block size (256 minus the mask octet that isn't 255 or 0), and powers of two. This page works through every pattern once, with the numbers shown, so nothing on the exam looks new. Work each one on paper before you read the answer.` },
        { type: 'table', title: 'Powers of two you\'ll need beyond the first table', head: ['n', '13', '14', '15', '16'], rows: [
          ['2^n', '8,192', '16,384', '32,768', '65,536'],
        ] },
        { type: 'example', title: 'Pattern 1: "How big a subnet for N hosts?" with large numbers', blocks: [
          { type: 'steps', items: [
            `**500 hosts.** Find the smallest h with 2^h − 2 ≥ 500. 2^8 − 2 = 254 is too few; 2^9 − 2 = 510 is enough. So h = 9 and the prefix is 32 − 9 = **/23** (255.255.254.0).`,
            `**1,000 hosts.** 2^9 − 2 = 510 is too few; 2^10 − 2 = 1,022 is enough. h = 10, so **/22** (255.255.252.0).`,
            `**Count every device that needs an address, including the router's interface (the gateway), and leave room to grow.** 30 PCs plus the router is 31 addresses. A /27 gives 2^5 − 2 = 30: one short. You need a /26 (62).`,
          ] },
        ] },
        { type: 'example', title: 'Pattern 2: network, first, last, and broadcast when the mask octet is the third', blocks: [
          { type: 'p', text: `Find everything about 10.20.37.5/21.` },
          { type: 'steps', items: [
            `**Mask.** 21 = 8 + 8 + 5, so 255.255, then five ones (11111000 = 248), then 0: **255.255.248.0**. The mask octet that isn't 255 or 0 is the third.`,
            `**Block size** = 256 − 248 = **8**, counted in the third octet: blocks start at 0, 8, 16, 24, 32, 40…`,
            `**Which block?** The third octet is 37, which falls in the block 32–39.`,
            `**Network** = 10.20.32.0. **Broadcast** = the last address before the next block (40): **10.20.39.255**. The fourth octet is 0 in the network and 255 in the broadcast, because it sits entirely in the host part.`,
            `**First usable** = 10.20.32.1. **Last usable** = 10.20.39.254. **Hosts** = 2^11 − 2 = 2,046 (32 − 21 = 11 host bits).`,
          ] },
          { type: 'p', text: `One more, quickly: 172.30.200.9/19. Mask 255.255.224.0, block 256 − 224 = 32 in the third octet (blocks 160, 192, 224…). 200 is in 192–223, so the network is 172.30.192.0 and the broadcast 172.30.223.255, with 2^13 − 2 = 8,190 hosts.` },
        ] },
        { type: 'example', title: 'Pattern 3: the mask octet is the second, or every octet is 255 or 0', blocks: [
          { type: 'steps', items: [
            `**10.100.5.1/12.** 12 = 8 + 4, so the mask is 255.240.0.0. Block size 256 − 240 = 16, counted in the **second** octet: 0, 16, 32, 48, 64, 80, 96, 112… 100 is in 96–111. Network **10.96.0.0**, broadcast **10.111.255.255**.`,
            `This is exactly why the private range 172.16.0.0/12 runs from 172.16 to 172.31: block 16 in the second octet, starting at 16, ends at 16 + 16 − 1 = 31. And 100.64.0.0/10 (carrier-grade NAT) has mask 255.192.0.0, block 64 in the second octet: 100.64.0.0 to 100.127.255.255.`,
            `**172.20.9.9/16.** Every mask octet is 255 or 0, so there's no block size to compute. Keep the 255 octets (172.20), then use 0s for the network and 255s for the broadcast: network **172.20.0.0**, broadcast **172.20.255.255**. The same rule works for /8 and /24.`,
          ] },
        ] },
        { type: 'example', title: 'Pattern 4: given a dotted mask instead of a prefix', blocks: [
          { type: 'p', text: `Real devices and many questions show the mask in dotted form. Count the ones: 255 = 8, and the binary table on page 2 gives the rest (254 = 7, 252 = 6, 248 = 5, 240 = 4, 224 = 3, 192 = 2, 128 = 1).` },
          { type: 'steps', items: [
            `255.255.248.0 = 8 + 8 + 5 + 0 = **/21**.`,
            `So host 10.1.77.9 with mask 255.255.248.0: block 8 in the third octet, 77 is in 72–79, network **10.1.72.0**, broadcast **10.1.79.255**.`,
            `**A mask must be all ones followed by all zeros.** 255.255.255.250 is not a valid mask: 250 is 11111010, with a zero in the middle of the ones. 255.255.0.255 isn't valid either. Only the nine values 0, 128, 192, 224, 240, 248, 252, 254, 255 can appear in a mask octet.`,
          ] },
        ] },
        { type: 'example', title: 'Pattern 5: is this address usable?', blocks: [
          { type: 'p', text: `A host is given 10.5.11.255/22. Usable or not? /22 = 255.255.252.0, block 4 in the third octet (8–11). The network is 10.5.8.0 and the broadcast is **10.5.11.255**, so this address is the broadcast: not usable.` },
          { type: 'p', text: `But 10.5.10.255/22 **is** usable. It ends in 255, which looks like a broadcast, but the broadcast of this /22 is 10.5.11.255. In a subnet bigger than /24 (a shorter prefix, such as /23 or /22), addresses ending in .255 and .0 can be ordinary host addresses. Always work out the real network and broadcast; never judge by the last number alone.` },
        ] },
        { type: 'example', title: 'Pattern 6: how many subnets, when you don\'t start from a /24', blocks: [
          { type: 'steps', items: [
            `**172.16.0.0/16 split into /20s.** Borrowed bits b = 20 − 16 = 4, so 2^4 = **16 subnets**. Host bits = 32 − 20 = 12, so each has 2^12 − 2 = **4,094** hosts.`,
            `**Listing them.** /20 = 255.255.240.0, block 16 in the third octet: 172.16.0.0, 172.16.16.0, 172.16.32.0, 172.16.48.0… The third subnet is **172.16.32.0/20**, and the last is 172.16.240.0/20.`,
            `**172.16.0.0/16 for subnets of at least 500 hosts.** 500 hosts needs a /23 (pattern 1). b = 23 − 16 = 7, so 2^7 = **128 subnets**: 172.16.0.0/23, 172.16.2.0/23, 172.16.4.0/23… The first one's usable range is 172.16.0.1 to 172.16.1.254.`,
            `**How many /26s fit in a /22?** 2^(26 − 22) = 2^4 = 16.`,
          ] },
          { type: 'p', text: `Older material sometimes subtracts 2 from the subnet count too (2^b − 2), because old rules (and some early routers) avoided the first and last subnets ("subnet zero"). Modern equipment uses them all, and so does the exam: subnets = 2^b.` },
        ] },
        { type: 'example', title: 'Pattern 7: subnets and hosts at the same time', blocks: [
          { type: 'p', text: `You have 192.168.1.0/24 and need **6 subnets of at least 25 hosts** each, all the same size.` },
          { type: 'steps', items: [
            `Subnets first: the smallest b with 2^b ≥ 6 is 3 (8 subnets). Prefix = 24 + 3 = /27.`,
            `Now check hosts: a /27 has 32 − 27 = 5 host bits, 2^5 − 2 = 30 ≥ 25. It works, with two spare subnets.`,
          ] },
          { type: 'p', text: `Change it to **6 subnets of at least 40 hosts**. 40 hosts needs h = 6 (62 hosts), a /26, but a /24 holds only 2^2 = 4 /26s. Six won't fit at equal size. The answer is a bigger block (for example a /23), or VLSM if the subnets don't all need 40.` },
        ] },
        { type: 'example', title: 'Pattern 8: the classful "default mask" question', blocks: [
          { type: 'p', text: `Some questions start from the class: "A class B network uses the mask 255.255.255.0. How many subnets?" The class B default is /16, the mask is /24, so b = 24 − 16 = 8: **256 subnets** of 254 hosts. The class tells you the starting prefix; the rest is pattern 6.` },
        ] },
        { type: 'example', title: 'Pattern 9: summarizing a group of networks', blocks: [
          { type: 'p', text: `**Shortcut for N consecutive /24 networks:** the summary is /24 minus the number of bits needed to count N (2 networks → /23, 4 → /22, 8 → /21, 16 → /20), and it only works if the first network's third octet is a multiple of N.` },
          { type: 'steps', items: [
            `192.168.16.0 to 192.168.23.0 is 8 networks; 16 is a multiple of 8, so the summary is **192.168.16.0/21**.`,
            `172.16.8.0 to 172.16.15.0: 8 networks starting at 8, so **172.16.8.0/21**.`,
            `10.1.1.0 to 10.1.4.0 is 4 networks, but 1 isn't a multiple of 4: no single /22 covers exactly those four. 10.1.0.0/22 covers 0–3 (missing 4, adding 0); you'd need several routes (the cidr page worked this one).`,
          ] },
        ] },
        { type: 'example', title: 'Pattern 10: placing a new subnet in leftover space', blocks: [
          { type: 'p', text: `After the VLSM plan on page 6, 172.16.40.228 to .255 is free. A new room needs 12 devices, plus the router: 13 addresses, so a /28 (14 hosts, block 16). Free space isn't enough: **a block must start on a multiple of its own size**. 228 isn't a multiple of 16, so .228/28 isn't a real subnet (it would really be .224/28, which overlaps the link at .224/30). The first /28 boundary in the free space is **.240**, so the subnet is 172.16.40.240/28 (.241 to .254 usable).` },
        ] },
        { type: 'drill', title: 'Try it', question: {
          q: 'A host has the address 172.18.45.200 with mask 255.255.240.0. What is its broadcast address?',
          options: { A: '172.18.47.255', B: '172.18.63.255', C: '172.18.45.255', D: '172.18.32.255' },
          answer: 'A',
          explain: {
            A: 'Correct. 255.255.240.0 is /20, block 16 in the third octet. 45 is in 32–47, so the network is 172.18.32.0 and the broadcast 172.18.47.255.',
            B: '172.18.63.255 would be the broadcast of a /19 (block 32), but this mask is /20.',
            C: 'That treats the mask as a /24; the third octet is part of the host bits here.',
            D: '172.18.32.255 is an ordinary host address inside the subnet, not its last address.',
          },
        } },
        { type: 'recap', items: [
          `Find h (32 − prefix), b (new prefix − original prefix), and the block size; every pattern is built from those.`,
          `The block can sit in the second, third, or fourth octet; octets after it are 0 in the network and 255 in the broadcast.`,
          `Count the router as a host; a subnet must start on a multiple of its block size; subnets = 2^b.`,
          `For N consecutive /24s, the summary is /24 minus log2(N), only if the first third octet is a multiple of N.`,
        ] },
      ],
    },
    {
      id: 'scenarios',
      heading: 'Putting it together: addressing scenarios',
      blocks: [
        { type: 'p', text: `Objective 1.7 says "given a scenario," so the exam describes a situation and asks you to pick or fix an address. Each of these uses the tools from earlier pages.` },
        { type: 'example', title: 'Scenario 1: which address can the new printer use?', blocks: [
          { type: 'p', text: `The exam-room subnet is 172.16.40.128/26. Which of these can a printer use: 172.16.40.128, 172.16.40.150, 172.16.40.191, 172.16.40.200?` },
          { type: 'steps', items: [
            `Block size 64: the subnet runs from .128 (network) to .191 (broadcast).`,
            `.128 is the network address and .191 the broadcast: neither can be used.`,
            `.200 is outside the subnet (it belongs to the next block, .192).`,
            `**172.16.40.150** is in the usable range .129–.190.`,
          ] },
        ] },
        { type: 'example', title: 'Scenario 2: a PC that can reach some neighbors but not others', blocks: [
          { type: 'p', text: `A PC is configured as 192.168.10.70 with mask 255.255.255.192 and gateway 192.168.10.1. It can't reach the internet, or FrontDesk at 192.168.10.11.` },
          { type: 'steps', items: [
            `With /26, the PC's subnet is .64 to .127 (block 64).`,
            `Its gateway, 192.168.10.1, is in the .0 subnet, not its own, so as far as the PC can tell, its gateway isn't on its network and it can't use it. (Some operating systems try anyway, but you can't rely on it, and the exam's answer is that it fails.)`,
            `It could still reach a neighbor in .65–.126 directly, if there were one. But FrontDesk (.11) now looks remote, so the PC sends that traffic to a gateway it can't reach, and it fails. On a busier network this is the classic sign of a wrong mask: some neighbors work and others don't.`,
            `The fix: either the mask should be 255.255.255.0 (if the whole clinic is one /24) or the gateway should be an address in .65–.126.`,
          ] },
          { type: 'p', text: `**Rule:** a host's default gateway must be inside the host's own subnet.` },
        ] },
        { type: 'example', title: 'Scenario 3: two hosts that "should" talk', blocks: [
          { type: 'p', text: `Host A is 10.10.5.20/23 and Host B is 10.10.4.200/23. Are they on the same subnet?` },
          { type: 'steps', items: [
            `/23 = 255.255.254.0. The interesting octet is the third, block size 256 − 254 = 2: subnets at 10.10.0.0, .2.0, .4.0, .6.0…`,
            `Host A's third octet, 5, is in the 4–5 block: network 10.10.4.0.`,
            `Host B's third octet, 4, is also in 4–5: network 10.10.4.0.`,
            `**Same subnet**: they talk directly. (A /23 spans two "class C-sized" blocks, 10.10.4.0 to 10.10.5.255.)`,
          ] },
        ] },
        { type: 'example', title: 'Scenario 4: the meeting room with no network', blocks: [
          { type: 'p', text: `Every laptop in a meeting room shows a 169.254.x.x address. Laptops elsewhere are fine.` },
          { type: 'steps', items: [
            `169.254 = APIPA: DHCP failed for these laptops only.`,
            `Since other areas work, the DHCP server itself is probably fine. Suspect what's specific to this room: its switch, its uplink, or the switch ports' VLAN.`,
            `If the room is on its own subnet with DHCP on another, check the router's DHCP relay for that subnet.`,
          ] },
        ] },
        { type: 'recap', items: [
          `Check a candidate address against the network and broadcast addresses and the block it belongs to.`,
          `A gateway must be in the host's own subnet; a wrong mask can push it outside.`,
          `To compare two hosts, find each one's network with the block-size method; 169.254 means look at DHCP.`,
        ] },
      ],
    },
    {
      id: 'compare',
      heading: 'Quick reference and look-alikes',
      blocks: [
        { type: 'p', text: `Everything from this chapter in one place. Practice until you can rebuild these tables from memory.` },
        { type: 'table', title: 'Special address ranges', head: ['Range', 'What it is'], rows: [
          ['10.0.0.0/8', 'RFC1918 private'],
          ['172.16.0.0/12 (172.16 – 172.31)', 'RFC1918 private'],
          ['192.168.0.0/16', 'RFC1918 private'],
          ['169.254.0.0/16', 'APIPA (DHCP failed; link-local only)'],
          ['127.0.0.0/8', 'Loopback; 127.0.0.1 = localhost'],
          ['224.0.0.0 – 239.255.255.255', 'Class D multicast'],
          ['240.0.0.0 – 255.255.255.255', 'Class E experimental (255.255.255.255 = limited broadcast)'],
          ['100.64.0.0/10', 'Carrier-grade NAT shared space'],
          ['192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24', 'Documentation ranges'],
        ] },
        { type: 'p', text: `**The method for any subnet question, in five steps:**` },
        { type: 'steps', items: [
          `Write the mask in dotted decimal (prefix → mask).`,
          `Find the interesting octet (not 255, not 0) and the block size (256 − that octet). If every octet is 255 or 0, the network has 0s and the broadcast 255s in the host octets.`,
          `Count in blocks to find the block containing the address: that's the network address.`,
          `Broadcast = next block − 1 (with 255 in any later octets).`,
          `Usable = network + 1 to broadcast − 1; hosts = 2^h − 2.`,
        ] },
        { type: 'p', text: `**Look-alikes that cost points:**` },
        { type: 'table', head: ['Pair', 'The difference'], rows: [
          ['APIPA vs RFC1918', '169.254 is self-assigned after DHCP fails; RFC1918 ranges are deliberately assigned private addresses'],
          ['Loopback address vs loopback interface', '127.x is the device talking to itself; a router loopback interface has a normal, reachable address'],
          ['172.16–172.31 vs 172.32+', 'Only 172.16.0.0 to 172.31.255.255 is private'],
          ['Class vs prefix', 'The class is set by the first octet; the prefix (mask) is what the network actually uses'],
          ['Subnetting vs summarization', 'Longer prefix to split a block; shorter prefix to combine blocks'],
          ['CIDR vs VLSM', 'CIDR: any prefix length, and summarization between networks; VLSM: different prefix lengths inside one block'],
          ['Network vs broadcast address', 'All host bits 0; vs all host bits 1. Neither can be given to a device'],
        ] },
        { type: 'drill', title: 'Find the subnet', question: {
          q: 'A host is 192.168.50.100/28. What is its network address?',
          options: { A: '192.168.50.96', B: '192.168.50.64', C: '192.168.50.100', D: '192.168.50.112' },
          answer: 'A',
          explain: {
            A: 'Correct. /28 = 255.255.255.240, block size 16: blocks start at 80, 96, 112. 100 is in the 96–111 block.',
            B: '64 would be the network for a /26 (block 64).',
            C: '100 is the host itself; network addresses are multiples of the block size.',
            D: '112 is the start of the next block, after this subnet\'s broadcast (111).',
          },
        } },
        { type: 'drill', title: 'Size the subnet', question: {
          q: 'A department needs 25 hosts, and the network must waste as few addresses as possible. Which prefix should it get?',
          options: { A: '/26', B: '/28', C: '/27', D: '/29' },
          answer: 'C',
          explain: {
            A: '/26 gives 62 usable: it works but wastes more than needed.',
            B: '/28 gives only 14 usable: too small.',
            C: 'Correct. 2^5 − 2 = 30 ≥ 25, and 2^4 − 2 = 14 is too few, so 5 host bits: /27.',
            D: '/29 gives only 6 usable.',
          },
        } },
        { type: 'recap', items: [
          `Know the special ranges cold: RFC1918, APIPA, loopback, class D and E, documentation.`,
          `One method answers every subnet question: mask, block size, count to the network, broadcast, usable range.`,
          `Watch the look-alikes: APIPA vs RFC1918, 172.16–31, class vs prefix, subnetting vs summarizing.`,
        ] },
      ],
    },
  ],
  objectives: [
    { bullet: 'Automatic Private IP Addressing (APIPA)', pages: ['apipa-loopback'] },
    { bullet: 'RFC1918', pages: ['private-public'] },
    { bullet: 'Loopback/localhost', pages: ['apipa-loopback'] },
    { bullet: 'Variable Length Subnet Mask (VLSM)', pages: ['vlsm'] },
    { bullet: 'Classless Inter-domain Routing (CIDR)', pages: ['cidr', 'masks-cidr-notation'] },
    { bullet: 'Class A', pages: ['classes'] },
    { bullet: 'Class B', pages: ['classes'] },
    { bullet: 'Class C', pages: ['classes'] },
    { bullet: 'Class D', pages: ['classes'] },
    { bullet: 'Class E', pages: ['classes'] },
  ],
  supporting: [
    { topic: 'Network and host parts; dotted decimal', pages: ['ipv4-anatomy'] },
    { topic: 'Binary conversion and mask values', pages: ['binary'] },
    { topic: 'Prefix lengths, masks, and the AND operation', pages: ['masks-cidr-notation'] },
    { topic: 'Network, broadcast, and usable addresses; block size', pages: ['network-broadcast'] },
    { topic: 'Subnetting by borrowing bits', pages: ['subnetting'] },
    { topic: 'Every subnetting pattern, worked', pages: ['patterns'] },
    { topic: 'Given-a-scenario troubleshooting', pages: ['scenarios'] },
  ],
  cheatSheet: { head: ['Item', 'What it is', 'Key facts', 'Confused with'], rows: [
    ['Prefix /n', 'Number of network bits', '/24 = 255.255.255.0; hosts = 2^(32−n) − 2', 'Class'],
    ['Block size', '256 − interesting mask octet', 'Subnets start at multiples of it', 'Host count'],
    ['Network address', 'All host bits 0', 'Names the subnet; not assignable', 'Broadcast'],
    ['Broadcast address', 'All host bits 1', 'Reaches the whole subnet; not assignable', 'Network'],
    ['/30, /31, /32', 'Tiny prefixes', '/30 = 2 usable; /31 = 2 on P2P links; /32 = one host', 'Each other'],
    ['VLSM', 'Different prefixes in one block', 'Largest first, back to back', 'CIDR'],
    ['CIDR', 'Classless addressing', 'Any prefix; summarization (supernetting)', 'VLSM'],
    ['RFC1918', 'Private ranges', '10/8, 172.16/12, 192.168/16; need NAT', 'APIPA'],
    ['APIPA', '169.254.0.0/16', 'DHCP failed; no gateway', 'RFC1918'],
    ['Loopback', '127.0.0.0/8', '127.0.0.1 = localhost; tests the stack', 'Loopback interface'],
    ['Class A / B / C', 'Unicast classes', '1–126 /8; 128–191 /16; 192–223 /24', 'Prefix'],
    ['Class D / E', 'Special classes', '224–239 multicast; 240–255 experimental', 'Class C'],
  ] },
  tips: [
    'Block size = 256 − the interesting mask octet. Count in blocks to find any address\'s network.',
    'Hosts = 2^h − 2. Memorize /24 254, /25 126, /26 62, /27 30, /28 14, /29 6, /30 2.',
    'Mask octets are only 0, 128, 192, 224, 240, 248, 252, 254, 255.',
    'RFC1918: 10/8, 172.16/12 (172.16–31), 192.168/16. APIPA 169.254; loopback 127.',
    'VLSM: allocate the largest subnet first.',
  ],
  traps: [
    '172.32.0.1 is public; only 172.16 to 172.31 is private.',
    'The network and broadcast addresses can\'t be assigned to hosts.',
    'A 169.254 address isn\'t a configuration; it\'s a DHCP failure.',
    'A host\'s gateway must be in its own subnet.',
    'An address\'s class gives only its default mask; check the actual prefix.',
    'Too short a summary route captures networks it shouldn\'t; too long misses some.',
  ],
  keyTerms: ['ip', 'subnet-mask', 'subnet', 'vlsm', 'cidr', 'rfc1918', 'nat', 'apipa', 'loopback', 'dhcp'],
}

export default ch_1_7
