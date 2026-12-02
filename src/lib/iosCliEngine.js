// Tier 1.5 IOS CLI engine: mode-aware validation WITHOUT network simulation.
// Tracks the config mode as the user types and grades by replay, so skipping
// enable/conf t/interface causes config commands to be rejected — forcing the
// user to practice real mode navigation.
//
// It does NOT simulate the network: `show` output does not reflect typed config.
//
// type_payload shape:
// {
//   hostname: "R1",
//   starting_mode: "user_exec",
//   goal: [
//     { cmd: "enable", type: "transition" },
//     { cmd: "configure terminal", type: "transition" },
//     { cmd: "interface GigabitEthernet0/0", type: "transition" },
//     { cmd: "ip address 10.1.1.1 255.255.255.0", type: "config", mode: "interface_config", accept: [...] },
//     { cmd: "no shutdown", type: "config", mode: "interface_config" }
//   ]
// }

const MODE_PROMPT = {
  user_exec: '>',
  priv_exec: '#',
  global_config: '(config)#',
  interface_config: '(config-if)#',
  router_config: '(config-router)#',
  line_config: '(config-line)#',
  vlan_config: '(config-vlan)#',
}

const CONFIG_SUBMODES = ['interface_config', 'router_config', 'line_config', 'vlan_config']

export function promptFor(hostname, mode) {
  return `${hostname || 'Router'}${MODE_PROMPT[mode] ?? '#'}`
}

// --- interface name canonicalization ---
const IF_TYPES = [
  [/^(gi?|gig|gigabitethernet)$/, 'GigabitEthernet'],
  [/^(fa?|fast|fastethernet)$/, 'FastEthernet'],
  [/^(te|ten|tengigabitethernet)$/, 'TenGigabitEthernet'],
  [/^(se?|ser|serial)$/, 'Serial'],
  [/^(eth?|ethernet)$/, 'Ethernet'],
  [/^(lo|loop|loopback)$/, 'Loopback'],
  [/^(vl|vlan)$/, 'Vlan'],
]

function canonicalizeInterfaces(str) {
  // match a letter-run immediately followed by a digit (e.g. gi0/0, g0/0, fa0/1, vlan10)
  return str.replace(/\b([a-z]+)\s*(\d[\d/.]*)\b/g, (m, letters, num, offset) => {
    // A line that starts with "vlan N" is the global-config VLAN command, not an interface name
    if (offset === 0 && /^vl(an)?$/.test(letters)) return m
    // Hex inside an IPv6 address (2001:db8:fa1::) is not an interface name
    if (str[offset - 1] === ':' || str[offset + m.length] === ':') return m
    for (const [rx, canon] of IF_TYPES) {
      if (rx.test(letters)) return `${canon}${num}`
    }
    return m
  })
}

// Ordered full-phrase abbreviation expansions (applied to a lowercased, space-collapsed line)
const PHRASE_RULES = [
  [/^en(a(b(le?)?)?)?$/, 'enable'],
  [/^dis(a(b(le?)?)?)?$/, 'disable'],
  [/^conf(ig(ure?)?)?\s+t(er(m(inal?)?)?)?$/, 'configure terminal'],
  [/^wr(ite?)?\s+m(em(ory?)?)?$/, 'write memory'],
  [/^no\s+shut(d(own?)?)?$/, 'no shutdown'],
  [/^shut(d(own?)?)?$/, 'shutdown'],
  [/^ex(it?)?$/, 'exit'],
  [/^end$/, 'end'],
  [/^int(er(f(ace?)?)?)?\s+/, 'interface '],
  [/^ip\s+add(r(ess?)?)?\s+/, 'ip address '],
  [/^no\s+ip\s+add(r(ess?)?)?/, 'no ip address'],
  [/^sw(i(t(c(h(p(o(rt?)?)?)?)?)?)?)?\s+/, 'switchport '],
  [/^switchport\s+mode\s+acc(e(ss?)?)?$/, 'switchport mode access'],
  [/^switchport\s+mode\s+tr(u(nk?)?)?$/, 'switchport mode trunk'],
  [/^switchport\s+acc(e(ss?)?)?\s+vlan\s+/, 'switchport access vlan '],
  [/^switchport\s+tr(u(nk?)?)?\s+/, 'switchport trunk '],
  [/^switchport\s+trunk\s+nat(i(ve?)?)?\s+/, 'switchport trunk native '],
  [/^switchport\s+trunk\s+all(o(w(ed?)?)?)?\s+/, 'switchport trunk allowed '],
  [/^ip\s+help(e(r(-(a(d(d(r(e(ss?)?)?)?)?)?)?)?)?)?\s+/, 'ip helper-address '],
  [/^spe(ed?)?\s+/, 'speed '],
  [/^dup(l(ex?)?)?\s+/, 'duplex '],
  [/^ip\s+ro(u(te?)?)?\s+/, 'ip route '],
  [/^ipv6\s+ro(u(te?)?)?\s+/, 'ipv6 route '],
  [/^ipv6\s+uni(c(a(s(t(-(r(o(u(t(i(ng?)?)?)?)?)?)?)?)?)?)?)?$/, 'ipv6 unicast-routing'],
  [/^ro(u(t(er?)?)?)?\s+os(pf?)?\s+/, 'router ospf '],
  [/^net(w(o(rk?)?)?)?\s+/, 'network '],
  [/^(network \S+ \S+) a(r(ea?)?)?\s+/, '$1 area '],
  [/^stan(d(by?)?)?\s+/, 'standby '],
  [/^(standby \d+) pri(o(r(i(ty?)?)?)?)?\s+/, '$1 priority '],
  [/^(standby \d+) pre(e(m(pt?)?)?)?$/, '$1 preempt'],
  [/^switchport\s+port-s(e(c(u(r(i(ty?)?)?)?)?)?)?(?=\s|$)/, 'switchport port-security'],
  [/^(switchport port-security) max(i(m(um?)?)?)?\s+/, '$1 maximum '],
  [/^(switchport port-security) mac(-(a(d(d(r(e(ss?)?)?)?)?)?)?)?\s+st(i(c(ky?)?)?)?$/, '$1 mac-address sticky'],
  [/^acc(e(s(s(-(l(i(st?)?)?)?)?)?)?)?\s+(?<n>\d+)\s+per(m(it?)?)?\s+/, 'access-list $<n> permit '],
  [/^acc(e(s(s(-(l(i(st?)?)?)?)?)?)?)?\s+(?<n>\d+)\s+den(y?)?\s+/, 'access-list $<n> deny '],
  [/^ip\s+access-g(r(o(up?)?)?)?\s+/, 'ip access-group '],
  [/^ip\s+nat\s+ins(i(de?)?)?\s+so(u(r(ce?)?)?)?\s+/, 'ip nat inside source '],
  [/^(ip nat inside source list \S+) int(e(r(f(a(ce?)?)?)?)?)?\s+/, '$1 interface '],
  [/^(ip nat inside source list \S+ interface \S+) ov(e(r(l(o(ad?)?)?)?)?)?$/, '$1 overload'],
  [/^cry(p(to?)?)?\s+key\s+gen(e(r(a(te?)?)?)?)?\s+rsa(?=\s|$)/, 'crypto key generate rsa'],
  [/^(crypto key generate rsa(?: general-keys)?) mod(u(l(us?)?)?)?\s+/, '$1 modulus '],
  [/^tr(a(n(s(p(o(rt?)?)?)?)?)?)?\s+in(p(ut?)?)?\s+/, 'transport input '],
  [/^login\s+loc(al?)?$/, 'login local'],
  [/^logg(i(ng?)?)?\s+/, 'logging '],
  [/^logging h(o(st?)?)?\s+/, 'logging host '],
  [/^logging tr(ap?)?\s+/, 'logging trap '],
  [/^logging trap er(r(o(rs?)?)?)?$/, 'logging trap errors'],
  [/^logging trap wa(r(n(i(n(gs?)?)?)?)?)?$/, 'logging trap warnings'],
  [/^logging trap no(t(i(f(i(c(a(t(i(o(ns?)?)?)?)?)?)?)?)?)?)?$/, 'logging trap notifications'],
  [/^logging trap in(f(o(r(m(a(t(i(o(n(al?)?)?)?)?)?)?)?)?)?)?$/, 'logging trap informational'],
  [/^snmp-s(e(r(v(er?)?)?)?)?\s+/, 'snmp-server '],
  [/^snmp-server com(m(u(n(i(ty?)?)?)?)?)?\s+/, 'snmp-server community '],
  [/^snmp-server ho(st?)?\s+/, 'snmp-server host '],
  [/^(snmp-server host \S+(?: traps)?) ver(s(i(on?)?)?)?\s+/, '$1 version '],
  [/^snmp-server en(a(b(le?)?)?)?\s+tr(a(ps?)?)?$/, 'snmp-server enable traps'],
  [/^desc(r(i(p(t(ion?)?)?)?)?)?\s+/, 'description '],
  [/^host(n(a(me?)?)?)?\s+/, 'hostname '],
]

export function normalizeCommand(line) {
  let s = (line || '').toLowerCase().trim().replace(/\s+/g, ' ')
  if (!s) return ''
  // Apply expansions until stable so stacked shorthand works ("sw mode acc" → "switchport mode access")
  for (let pass = 0; pass < 4; pass++) {
    const before = s
    for (const [rx, repl] of PHRASE_RULES) {
      if (rx.test(s)) s = s.replace(rx, repl)
    }
    if (s === before) break
  }
  s = canonicalizeInterfaces(s)
  return s.trim()
}

// --- transitions ---
// each: match(normalized) → { to, allowedFrom }
function classifyTransition(norm) {
  if (norm === 'enable') return { to: 'priv_exec', allowedFrom: ['user_exec', 'priv_exec'] }
  if (norm === 'disable') return { to: 'user_exec', allowedFrom: ['priv_exec'] }
  if (norm === 'configure terminal') return { to: 'global_config', allowedFrom: ['priv_exec'] }
  if (/^interface /.test(norm)) return { to: 'interface_config', allowedFrom: ['global_config', 'interface_config'] }
  if (/^router /.test(norm)) return { to: 'router_config', allowedFrom: ['global_config', 'router_config'] }
  if (/^line /.test(norm)) return { to: 'line_config', allowedFrom: ['global_config', 'line_config'] }
  if (/^vlan \d+$/.test(norm)) return { to: 'vlan_config', allowedFrom: ['global_config', 'vlan_config'] }
  if (norm === 'exit') return { to: 'up', allowedFrom: ['priv_exec', 'global_config', ...CONFIG_SUBMODES] }
  if (norm === 'end') return { to: 'priv_exec', allowedFrom: ['global_config', ...CONFIG_SUBMODES] }
  return null
}

function exitTarget(mode) {
  if (CONFIG_SUBMODES.includes(mode)) return 'global_config'
  if (mode === 'global_config') return 'priv_exec'
  if (mode === 'priv_exec') return 'user_exec'
  return mode
}

function goalMatches(goal, norm) {
  if (normalizeCommand(goal.cmd) === norm) return true
  if (Array.isArray(goal.accept)) return goal.accept.some(a => normalizeCommand(a) === norm)
  return false
}

// Replay the user's typed lines. Returns transcript steps + mode + correctness.
export function runCli(payload, lines) {
  const hostname = payload?.hostname || 'Router'
  const goals = payload?.goal || []
  let mode = payload?.starting_mode || 'user_exec'
  const satisfied = new Array(goals.length).fill(false)
  const steps = []

  for (const raw of (lines || [])) {
    const promptBefore = promptFor(hostname, mode)
    const norm = normalizeCommand(raw)
    if (!norm) { steps.push({ raw, prompt: promptBefore, status: 'ok', error: null }); continue }

    const trans = classifyTransition(norm)
    if (trans) {
      if (trans.allowedFrom.includes(mode)) {
        goals.forEach((g, i) => { if (!satisfied[i] && g.type === 'transition' && goalMatches(g, norm)) satisfied[i] = true })
        mode = trans.to === 'up' ? exitTarget(mode) : trans.to
        steps.push({ raw, prompt: promptBefore, status: 'ok', error: null })
      } else {
        steps.push({ raw, prompt: promptBefore, status: 'error', error: '% Command not valid at this mode — check that you entered the right configuration mode first.' })
      }
      continue
    }

    // config command
    const hits = goals.map((g, i) => ({ g, i })).filter(({ g }) => g.type !== 'transition' && goalMatches(g, norm))
    if (hits.length === 0) {
      steps.push({ raw, prompt: promptBefore, status: 'error', error: '% Invalid input detected at "^" marker.' })
    } else {
      const rightMode = hits.find(({ g }) => g.mode === mode)
      if (rightMode) {
        if (!satisfied[rightMode.i]) satisfied[rightMode.i] = true
        steps.push({ raw, prompt: promptBefore, status: 'ok', error: null })
      } else {
        steps.push({ raw, prompt: promptBefore, status: 'error', error: `% Invalid input — this command belongs in ${(hits[0].g.mode || 'another').replace('_', ' ')} mode.` })
      }
    }
  }

  const correct = goals.length > 0 && satisfied.every(Boolean)
  return { steps, mode, prompt: promptFor(hostname, mode), correct, satisfied, goals }
}

// The correct command sequence for the reveal panel
export function correctCliSequence(payload) {
  return (payload?.goal || []).map(g => g.cmd)
}
