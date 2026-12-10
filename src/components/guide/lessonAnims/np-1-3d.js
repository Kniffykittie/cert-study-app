'use client'
// Chapter 1.3 video scenes, part d: sg-lists (`sg-list`: security groups vs security lists on one rule card read top
// down) and connectivity (`vpn-dx`: site-to-site VPN vs Direct Connect). Source of truth: the approved plan,
// docs/video-plans/network-plus-1-3.md scenes 12 and 13. Both draw the shared VpcMap (np-1-3.js); on phones the map
// shifts follow each scene's visual.phoneShift and start from the previous map scene's shift.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { VpcMap, vpcSlots, GateIcon, BadgeReader } from '@/components/guide/lessonAnims/np-1-3'

const { Txt, Device, Pill, Check, Arrow, Burst, Ring, XBadge, Qmark, Firewall, tint, clamp, mix, bump, shake, along, typed } = KIT

// fade in on one cue, out on another (either may be a '#k' beat start)
const io = (A, a, b, d = 0.4) => A.p(a, d) * (b ? 1 - A.p(b, d) : 1)
const pulse = (A, k, d = 1.2, delay = 0) => (A.reduced ? 0 : bump(A.since(k) - delay, d))
// items that share one slot, each replacing the last (the next one starts only after the previous is gone)
const slotO = (A, keys, i, end) => A.p(keys[i], 0.3, i ? 0.15 : 0) * (i < keys.length - 1 ? 1 - A.p(keys[i + 1], 0.15) : 1) * (end ? 1 - A.p(end, 0.3) : 1)
const T = props => <Txt s={19} {...props} />

// the packet's position on the map is a faint dot (never covers a label); what it carries is the chip beside it
function Dot({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return <circle cx={x} cy={y} r="7" fill="var(--text-primary)" opacity={0.45 * o} />
}
// a two-line packet chip (line 1 what/where from, line 2 the ports); tone 'fault' = a real failure (red)
function PChip({ x, y, w, l1, l2, o = 1, hi = 0, tone }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} data-obj="packet">
      <rect x={x - w / 2} y={y - 26} width={w} height="52" rx="10" fill="var(--surface)" stroke={tone === 'fault' ? 'var(--error)' : 'var(--text-primary)'} strokeWidth="2.5" />
      {hi > 0 && <rect x={x - w / 2 + 6} y={y - 22} width={w - 12} height="22" rx="5" fill="var(--warning)" opacity={0.4 * hi} />}
      <T x={x} y={y - 6} w={800}>{l1}</T>
      <T x={x} y={y + 18} w={700}>{l2}</T>
    </g>
  )
}
// a little "rule card" drawn on the security group's door (no words: three rule lines)
function TinyCard({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x - 14} y={y - 11} width="28" height="22" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      {[-5, 0, 5].map(dy => <line key={dy} x1={x - 8} y1={y + dy} x2={x + (dy === 5 ? 2 : 8)} y2={y + dy} stroke="var(--text-primary)" strokeWidth="1.8" />)}
    </g>
  )
}
function Guard({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-10" r="7" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <path d="M -11 12 Q -11 -1 0 -1 Q 11 -1 11 12 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="-8" y="-20" width="16" height="5" rx="2" fill="var(--text-primary)" />
    </g>
  )
}
function Hourglass({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M -9 -13 L 9 -13 L 0 0 L 9 13 L -9 13 L 0 0 Z" />
      <path d="M -4 9 L 4 9 L 0 4 Z" fill="var(--text-primary)" />
    </g>
  )
}
function Moon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return <path opacity={o} d={`M ${x + 4} ${y - 13} A 13 13 0 1 0 ${x + 4} ${y + 13} A 10 10 0 1 1 ${x + 4} ${y - 13} Z`} fill="var(--text-primary)" />
}

// ---------- RuleRows: a numbered rule list read top down (the 1.2 firewall table's row-scan look) ----------
// Each row: { n, t1 (plain meaning), t2 (exact match text, already typed), o, st, struck, tick, nm, hi: [x0, x1, amount] }
// st: 'scan' = being checked (dashed outline) · 'miss' = checked, no match (dashed) · 'match' = the rule that applies
// (fill + ✓) · 'fault' = a real failure (red fill + red ✕) · 'blocked' = a rule doing its job on an attacker (neutral fill)
function RuleRows({ L, top, rows }) {
  return rows.map((r, i) => {
    if (!(r.o > 0.001)) return null
    const y = top + i * L.pitch
    const st = r.st
    const fill = st === 'match' ? tint('var(--accent-blue)', 28) : st === 'fault' ? tint('var(--error)', 30) : st === 'blocked' ? tint('var(--text-primary)', 16) : 'var(--surface)'
    const stroke = st === 'fault' ? 'var(--error)' : st ? 'var(--text-primary)' : 'var(--border)'
    const l1 = y + (L.rh > 48 ? 21 : 20), l2 = y + (L.rh > 48 ? 43 : 40)
    const ro = r.struck ? 1 - 0.7 * r.struck : 1
    return (
      <g key={r.k || i} opacity={Math.min(1, r.o) * ro} data-obj={`rule ${r.n}`}>
        <rect x={L.x} y={y} width={L.w} height={L.rh} rx="8" fill={fill} stroke={stroke} strokeWidth={st ? (st === 'fault' ? 3 : 2.5) : 1.5} strokeDasharray={st === 'scan' || st === 'miss' ? '7 5' : undefined} />
        {r.hi && r.hi[2] > 0.001 && <rect x={L.txtX + r.hi[0] - 3} y={l2 - 18} width={r.hi[1] - r.hi[0] + 6} height="23" rx="5" fill="var(--warning)" opacity={0.4 * r.hi[2]} />}
        {st === 'match' ? <Check x={L.numX} y={y + L.rh / 2} s={L.rh > 48 ? 1 : 0.85} />
          : st === 'fault' ? <Check x={L.numX} y={y + L.rh / 2} s={L.rh > 48 ? 1 : 0.85} bad />
            : <T x={L.numX} y={l1} w={900}>{r.n}</T>}
        <T x={L.txtX} y={l1} w={800} anchor="start">{r.t1}</T>
        {r.t2 && <T x={L.txtX} y={l2} w={700} anchor="start">{r.t2}</T>}
        {r.nm > 0.001 && <T x={L.x + L.w - 12} y={r.t2 ? l2 : l1} w={800} anchor="end" o={r.nm}>no match</T>}
        {r.tick > 0.001 && <Check x={L.x + L.w - 22} y={l2 - 6} s={L.rh > 48 ? 0.95 : 0.7} o={r.tick} />}
        {r.struck > 0.001 && <line x1={L.txtX - 6} y1={l1 - 6} x2={L.txtX + 6 + 340 * r.struck} y2={l1 - 6} stroke="var(--text-primary)" strokeWidth="3" />}
      </g>
    )
  })
}

const IN_RULES = [
  { n: '100', t1: 'Deny · known attackers', t2: 'from 198.51.100.128/25' },
  { n: '200', t1: 'Allow · DB queries from public subnet', t2: 'TCP 5432 from 10.20.1.0/24' },
  { n: '300', t1: 'Allow · replies to DB requests', t2: 'TCP 1024–65535 from anywhere' },
  { n: '*', t1: 'Deny · everything else', t2: '' },
]
const OUT_RULES = [
  { n: '100', t1: 'Allow · replies to public subnet', t2: 'TCP to 10.20.1.0/24, ', t2b: 'ports 1024–65535' },
  { n: '200', t1: 'Allow · HTTPS out', t2: 'TCP 443 to anywhere' },
  { n: '*', t1: 'Deny · everything else', t2: '' },
]
// text offsets (Arial bold 19) inside OUT 100's exact text, for the range glows
const RANGE_X = [235, 341], END_X = [288, 341]

// ---------- sg-lists ----------
function SgList({ A, P, scene }) {
  const b = A.b, t = A.t
  const S = vpcSlots(P)
  const sh = scene?.visual?.phoneShift || { y: -160, cue: 'physical' }
  const shiftY = P ? sh.y * A.p(sh.cue, 0.8, 0, easeInOut) : 0
  const dimP = A.p('physical', 0.8)
  // the card (desktop, left) / lower panel (phone) layout
  const L = P
    ? { x: 30, w: 480, numX: 62, txtX: 92, pitch: 54, rh: 50, inTop: 404, outTop: 404, titleY: 362, tabY: 388 }
    : { x: 28, w: 420, numX: 62, txtX: 92, pitch: 50, rh: 46, inTop: 132, outTop: 364, titleY: 92, inHdr: 122, outHdr: 354 }
  const fx = P ? 270 : 238 // free-area centre
  // ----- map points (map coordinates; on phones the whole map shifts up) -----
  const M = P
    ? { web: [250, 302], gate: [300, 352], door: [456, 412], db: [430, 412], nat: [420, 300], att: [[480, 236], [480, 344], [312, 346]], chip: [132, 283] }
    : { web: [700, 206], gate: [700, 300], door: [752, 368], db: [712, 368], nat: [850, 206], att: [[470, 164], [480, 272], [690, 272]], chip: null }
  const gateChk = P ? [330, 344] : [712, 281], doorChk = P ? [498, 384] : [790, 372]
  const CK = P ? 1 : 0.8 // map checks stay at least 19 units on phones
  // ----- the packet -----
  let pk = null
  const hop = (pts, p) => along(pts, p)
  if (b === 4 && A.on('query')) {
    const l1 = A.on('ten') ? typed('10.20.1.10', A.p('ten', 0.7)) : 'DB query'
    pk = { pos: M.web, l1, l2: typed(':51544', A.p('src3', 0.6)) + typed(' → :5432', A.p('dst3', 0.6)), o: A.p('query', 0.4) }
  }
  if (b === 5) pk = { pos: hop([M.web, M.gate], A.p('ent4', 1.0, 0, easeInOut)), l1: '10.20.1.10', l2: ':51544 → :5432', hi: pulse(A, 'web', 1.8) }
  if (b === 6) {
    const pos = A.on('ok5') ? hop([M.door, M.db], A.p('ok5', 0.6, 0.4, easeInOut)) : hop([M.gate, M.door], A.p('checks', 1.0, 0, easeInOut))
    pk = { pos, l1: '10.20.1.10', l2: ':51544 → :5432' }
  }
  if (b === 7 && A.on('reply')) {
    const pos = A.on('ok6') ? hop([M.gate, M.web], A.p('ok6', 0.9, 0.3, easeInOut))
      : A.on('leaving') ? hop([M.door, M.gate], A.p('leaving', 0.9, 0, easeInOut))
        : hop([M.db, M.door], A.p('auto6', 0.7, 0, easeInOut))
    pk = { pos, l1: ':5432 →', l2: typed('10.20.1.10:51544', A.p('back', 0.8)), o: A.p('reply', 0.4) * (1 - A.p('ok6', 0.4, 1.4)) }
  }
  if (b === 8 && A.on('again')) {
    const s = A.since('again')
    const pos = s < 0.5 ? hop([M.web, M.gate], clamp(s / 0.45)) : s < 1.3 ? hop([M.gate, M.door], clamp((s - 0.8) / 0.45)) : hop([M.door, M.db], clamp((s - 1.3) / 0.3))
    pk = { pos, l1: '10.20.1.10', l2: ':51544 → :5432', o: A.p('again', 0.2) * (1 - A.p('again', 0.4, 2.0)) }
  }
  if (b === 9) {
    const pos = hop([M.db, M.door, M.gate], A.p('fine', 1.3, 0.3, easeInOut))
    pk = { pos, l1: ':5432 →', l2: '10.20.1.10:51544', o: A.p('#9', 0.4), tone: A.on('deny') ? 'fault' : undefined, sh: shake(A.since('deny')) }
  }
  if (b === 10 && A.on('downloads')) {
    if (!A.on('three')) {
      const pos = A.on('https', 1.3) ? hop([M.gate, [M.gate[0] + (P ? 60 : 90), M.gate[1] - 16], M.nat], A.p('https', 0.8, 1.3, easeInOut)) : hop([M.db, M.door, M.gate], A.p('https', 1.0, 0, easeInOut))
      pk = { pos, l1: 'Update request', l2: '→ TCP 443', o: A.p('downloads', 0.4) * (1 - A.p('https', 0.4, 2.0)) }
    } else {
      const pos = A.on('three', 1.5) ? hop([M.gate, M.door, M.db], A.p('three', 1.0, 1.5, easeInOut)) : hop([M.nat, [M.gate[0] + (P ? 60 : 90), M.gate[1] - 16], M.gate], A.p('three', 0.8, 0, easeInOut))
      pk = { pos, l1: 'Update reply', l2: ':443 → :50123', o: A.p('three', 0.4) * (1 - A.p('three', 0.4, 2.8)) }
    }
  }
  if (b === 12 && A.on('atk')) {
    const pos = hop([...M.att, [M.gate[0], M.gate[1] - (P ? 4 : 6)]], A.p('atk', 1.2, 0, easeInOut))
    pk = { pos, l1: 'From', l2: '198.51.100.200', o: A.p('atk', 0.3) * (1 - A.p('sees', 0.3)), x: A.on('atk', 1.3) }
  }
  // ----- rule rows -----
  const inSt = ['', '', '', ''], outSt = ['', '', '']
  const inNm = [0, 0, 0, 0], outNm = [0, 0, 0]
  if (b === 5) {
    if (A.on('no')) { inSt[0] = 'miss'; inNm[0] = A.p('no', 0.3) } else if (A.on('blocks')) inSt[0] = 'scan'
    if (A.on('m200')) inSt[1] = 'match'; else if (A.on('r200')) inSt[1] = 'scan'
  }
  if (b === 6) { inSt[0] = 'miss'; inNm[0] = 1 - A.p('#6', 0.4, 1); inSt[1] = 'match' }
  if (b === 7) { if (A.on('ok6')) outSt[0] = 'match'; else if (A.on('o100')) outSt[0] = 'scan' }
  if (b === 8 && A.on('again', 0.2) && !A.on('again', 2.4)) { inSt[0] = 'miss'; if (A.on('again', 0.35)) inSt[1] = 'match' }
  if (b === 9) { if (A.on('deny', -0.6)) outSt[1] = 'miss'; if (A.on('deny')) outSt[2] = 'fault' }
  if (b === 10) {
    if (A.on('https', 0.4) && !A.on('three')) { outSt[0] = 'miss'; if (A.on('https', 0.9)) outSt[1] = 'match' }
    if (A.on('three', 0.5)) {
      inSt[0] = 'miss'; inNm[0] = A.p('three', 0.3, 0.5)
      if (A.on('three', 0.8)) inSt[1] = 'miss'
      if (A.on('three', 1.2)) inSt[2] = 'match'
    }
  }
  if (b === 12 && A.on('atk', 1.2)) inSt[0] = 'blocked'
  const struck = b === 8 ? A.p('delete', 0.6) : b === 9 ? 1 : b === 10 ? 1 - A.p('same', 0.5) : 0
  const ticks = b === 9 ? A.p('perfect', 0.35) : 0
  const inRows = IN_RULES.map((r, i) => {
    const t2p = i === 0 ? A.p('blocks', 0.8) : i === 1 ? A.p('r200', 0.8) : i === 2 ? A.p('three', 0.8, 1.2) : 0
    return {
      ...r, k: 'in' + i, t2: typed(r.t2, t2p), st: inSt[i], nm: inNm[i], tick: ticks * A.p('perfect', 0.3, i * 0.15),
      o: A.p('numbered', 0.35, 0.2 + i * 0.25),
      hi: i === 0 && b === 5 ? [0, 206, pulse(A, 'blocks', 2.0, 0.4)] : null,
    }
  })
  const outRows = OUT_RULES.map((r, i) => {
    const t2 = i === 0 ? typed(r.t2, A.p('pub6', 0.6)) + typed(r.t2b, A.p('twentyfour', 0.6)) : i === 1 ? typed(r.t2, A.p('https', 0.8, 0.9)) : ''
    const hi = i === 0 && b === 7 ? (A.on('range') ? [...RANGE_X, 1 - A.p('ok6', 0.4, 0.6)] : [...END_X, pulse(A, 'thirtyfive', 1.6)]) : null
    return { ...r, k: 'out' + i, t2, st: outSt[i], nm: outNm[i], struck: i === 0 ? struck : 0, o: A.p('leaving', 0.35, 0.2 + i * 0.25), hi }
  })
  // which section(s) show: desktop shows both; phone shows one direction at a time (0 = inbound, 1 = outbound)
  let dir = 0
  if (b === 7) dir = A.p('leaving', 0.5)
  if (b === 8) dir = 1 - A.p('again', 0.5) + A.p('way', 0.5)
  if (b === 9) dir = 1 - A.p('perfect', 0.5) + A.p('ob8', 0.5)
  if (b === 10) dir = 1 - A.p('three', 0.5)
  const inView = P ? clamp(1 - 2 * dir) : 1, outView = P ? clamp(2 * dir - 1) : 1
  // the whole card dims while the number line is up (b10), the outbound part gives way to the summary (b11) and
  // the inbound part to the names (b12)
  const cardO = b === 11 ? 1 - 0.7 * A.p('#11', 0.5) : b === 12 ? 0.3 + 0.7 * A.p('#12', 0.5) : 1
  const phoneRowsO = P ? (b === 11 ? 1 - A.p('#11', 0.4) : b === 12 ? A.p('#12', 0.4) * (1 - A.p('g11', 0.4)) : b === 13 ? 0 : 1) : 1
  const outSecO = (P ? 1 : 1 - A.p('g11', 0.4)) * phoneRowsO
  const inSecO = (P ? 1 : 1 - A.p('names', 0.4)) * phoneRowsO
  const hlIn = Math.max(pulse(A, 'top', 2.2), pulse(A, 'perfect', 1.6))
  const hlOut = Math.max(pulse(A, 'outbound', 2.0), pulse(A, 'way', 2.0), pulse(A, 'ob8', 2.0))
  // ----- map state -----
  const doorLit = Math.max(b === 1 ? A.p('badge', 0.4) * (1 - A.p('#2', 0.4)) : 0, pulse(A, 'individual', 1.4), pulse(A, 'checks', 1.6, 0.6), pulse(A, 'auto6', 1.4),
    b === 12 && A.on('both11') ? 1 - A.p('sees', 0.3) : 0, pulse(A, 'again', 1.0, 1.2))
  const gateGlow = Math.max(pulse(A, 'two'), pulse(A, 'subnet', 1.4), pulse(A, 'ent4', 1.4, 0.8), pulse(A, 'leaving', 1.4, 0.8), pulse(A, 'both11', 1.4), pulse(A, 'mem6', 1.2))
  const gateO = b === 12 && A.on('mistake') && A.since('mistake') < 0.6 && !A.reduced ? 0.15 : 1
  const webGlow = Math.max(pulse(A, 'follow', 1.6), pulse(A, 'web7', 1.6), b === 9 && A.on('times') ? 0.6 : 0)
  const o = { vpc: 1, pub: 1, priv: 1, web: 1, db: 1, gate: gateO, door: 1, lb: P ? 1 - 0.75 * dimP : 1, nat: 1 - 0.75 * dimP, igw: P ? 1 - dimP : 1 - 0.7 * dimP }
  const lbl = { igw: 1 - dimP, lb: P ? 1 - 0.75 * dimP : 1, nat: 1 - 0.75 * dimP, web: 1, db: 1, dbAddr: 1, webAddr: 0, vpcLabel: 1 }
  const hi = { web: webGlow, door: doorLit, db: pulse(A, 'downloads', 1.4) }
  // ----- overlays inside the map -----
  // desktop: the chip rides right of the route in one of two parks (beside the web server, or above the door) and hops
  // between them while the dot crosses the web server's label, so it never covers a label; phone: one fixed park
  const parks = pk && (P ? [[M.chip, 1]] : [[[818, 172], clamp((246 - pk.pos[1]) / 24)], [[818, 318], clamp((pk.pos[1] - 252) / 24)]])
  const qO = io(A, 'apart', '#1')
  const inOutDots = key => {
    const s = A.since(key)
    if (!(s >= 0) || s > 2) return null
    const [gx, gy] = M.gate
    // both dots reach the gate, wait there 0.4 s (checked), then carry on through
    const k = s < 0.6 ? s / 0.6 : s < 1.0 ? 1 : 1 + (s - 1) / 0.6
    const f = clamp((2 - s) / 0.3)
    return (
      <g opacity={f}>
        <circle cx={gx - 9} cy={gy - 46 + 46 * Math.min(k, 2)} r="6" fill="var(--text-primary)" />
        <circle cx={gx + 9} cy={gy + 46 - 46 * Math.min(k, 2)} r="6" fill="var(--text-primary)" />
        {s >= 0.6 && s < 1.0 && <circle cx={gx} cy={gy} r="22" fill="none" stroke="var(--text-primary)" strokeWidth="2" opacity="0.7" />}
      </g>
    )
  }
  const stepped = (() => {
    const s = A.since('stepped')
    if (b !== 1 || !(s >= 0) || s > 2.8) return null
    const out = [M.db, M.door, [M.door[0] + (P ? 40 : 60), M.door[1]]]
    const pos = s < 1.2 ? along(out, s / 1.2) : s < 1.5 ? out[2] : along([...out].reverse(), (s - 1.5) / 1.2)
    return <circle cx={pos[0]} cy={pos[1]} r="6" fill="var(--text-primary)" opacity={clamp((2.8 - s) / 0.3)} />
  })()
  // b1 arrows at the door: in (allowed) and the reply going out by itself
  const arIn = b === 2 ? A.p('in', 0.6) * (1 - A.p('subnet', 0.3)) : 0
  const arOut = b === 2 ? A.p('automatically', 0.6) * (1 - A.p('subnet', 0.3)) : 0
  const arr = P
    ? { inA: [488, 360, 488, 396], outA: [452, 396, 452, 362], chk: [498, 362] }
    : { inA: [852, 358, 780, 358], outA: [780, 382, 852, 382], chk: [874, 358] }
  // compact security-group card + memory note (from b2), the list's stateless chip
  const sgO = A.p('subnet', 0.5, 0.2)
  const memO = A.p('rem5', 0.4)
  const memGlow = Math.max(pulse(A, 'rem5', 1.4), pulse(A, 'auto6', 1.6), b === 13 ? pulse(A, 'still', 1.2) : 0)
  const slO = A.p('stateless', 0.4)
  const slGlow = Math.max(pulse(A, 'stateless', 1.2), pulse(A, 'mem6', 1.4))
  const mapOver = (
    <g>
      {gateGlow > 0 && <circle cx={M.gate[0]} cy={M.gate[1]} r="30" fill="var(--warning)" opacity={0.3 * gateGlow} />}
      <Guard x={M.gate[0] - (P ? 38 : 40)} y={M.gate[1] - (P ? 2 : 8)} o={b === 1 ? A.p('guard', 0.4) : 0} />
      <Qmark x={M.gate[0] + (P ? 34 : -30)} y={M.gate[1] - (P ? 0 : 14)} s={0.6} o={qO} />
      <Qmark x={M.door[0] + (P ? 14 : 40)} y={M.door[1] - (P ? 40 : 30)} s={0.6} o={qO} />
      {b === 1 && inOutDots('checked')}
      {b === 3 && inOutDots('entering')}
      <TinyCard x={P ? 470 : 765} y={P ? 377 : 330} o={b === 1 ? A.p('knows', 0.4) : b === 2 ? 1 - A.p('subnet', 0.4) : 0} />
      {stepped}
      {arIn > 0 && <Arrow x1={arr.inA[0]} y1={arr.inA[1]} x2={arr.inA[2]} y2={arr.inA[3]} p={arIn} w={3} />}
      {arIn > 0 && <Check x={arr.chk[0]} y={arr.chk[1]} s={CK} o={A.p('in', 0.3, 0.6) * (1 - A.p('subnet', 0.3))} />}
      {arOut > 0 && <Arrow x1={arr.outA[0]} y1={arr.outA[1]} x2={arr.outA[2]} y2={arr.outA[3]} p={arOut} dash="6 5" />}
      {/* the list's chip at the gate and the group's compact card at the door */}
      {slO > 0.001 && (
        <g opacity={slO} data-obj="stateless chip">
          {slGlow > 0 && <rect x={P ? 36 : 464} y={P ? 387 : 272} width="232" height="28" rx="12" fill="var(--warning)" opacity={0.35 * slGlow} />}
          <rect x={P ? 40 : 468} y={P ? 390 : 276} width="224" height="22" rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
          <T x={P ? 152 : 580} y={P ? 407 : 293} w={800}>Stateless: no memory</T>
        </g>
      )}
      {sgO > 0.001 && (P
        ? (
          <g opacity={sgO} data-obj="security group chip">
            {memGlow > 0 && <rect x={40} y={421} width={330} height="30" rx="12" fill="var(--warning)" opacity={0.35 * memGlow} />}
            <rect x={40} y={424} width={194} height="24" rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <T x={137} y={442} w={800}>SG: 5432 from web</T>
            <T x={238} y={442} w={800} anchor="start" o={memO}>51544 ↔ 5432</T>
          </g>
        )
        : (
          <g opacity={sgO} data-obj="security group chip">
            {memGlow > 0 && <rect x={774} y={390} width={136} height={memO > 0 ? 90 : 64} rx="12" fill="var(--warning)" opacity={0.35 * memGlow} />}
            <rect x={778} y={394} width={126} height={mix(58, 82, memO)} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <T x={786} y={416} w={800} anchor="start">SG: 5432</T>
            <T x={786} y={440} w={700} anchor="start">from web</T>
            <T x={786} y={466} w={800} anchor="start" o={memO}>51544↔5432</T>
          </g>
        ))}
      {/* the replayed query's two checks (b7) re-glow in b8 */}
      {(b === 8 || b === 9) && (
        <g>
          <Check x={gateChk[0]} y={gateChk[1]} s={CK} o={(b === 8 ? A.p('again', 0.3, 0.5) : 1) * (b === 9 ? 1 - A.p('deny', 0.4, 1.5) : 1)} />
          <Check x={doorChk[0]} y={doorChk[1]} s={CK} o={(b === 8 ? A.p('again', 0.3, 1.3) : 1) * (b === 9 ? 1 - A.p('deny', 0.4, 1.5) : 1)} />
          {b === 9 && <Burst x={gateChk[0]} y={gateChk[1]} s={A.since('fine')} r={16} reduced={A.reduced} />}
          {b === 9 && <Burst x={doorChk[0]} y={doorChk[1]} s={A.since('fine') - 0.2} r={16} reduced={A.reduced} />}
        </g>
      )}
      {/* checks for the followed query: allowed at the gate (b4), at the door (b5); the reply at the gate (b6) */}
      {b === 5 && <Check x={gateChk[0]} y={gateChk[1]} s={CK} o={A.p('allowed', 0.3)} />}
      {b === 5 && <Burst x={gateChk[0]} y={gateChk[1]} s={A.since('allowed')} r={16} reduced={A.reduced} />}
      {b === 6 && <Check x={doorChk[0]} y={doorChk[1]} s={CK} o={A.p('ok5', 0.3)} />}
      {b === 6 && <Burst x={doorChk[0]} y={doorChk[1]} s={A.since('ok5')} r={16} reduced={A.reduced} />}
      {b === 7 && <Check x={gateChk[0]} y={gateChk[1]} s={CK} o={A.p('ok6', 0.3)} />}
      {b === 10 && <Check x={gateChk[0]} y={gateChk[1]} s={CK} o={A.on('three') ? A.p('three', 0.3, 1.3) : A.p('https', 0.3, 1.0) * (1 - A.p('https', 0.3, 2.2))} />}
      {/* b3: the ghost reply route back out */}
      {b === 4 && A.on('rb3') && (
        <path d={P ? 'M 404 392 L 310 360 L 262 312' : 'M 680 346 L 680 312 L 676 214'} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="7 6" opacity={0.55 * A.p('rb3', 0.5)} />
      )}
      {/* b7: does it still work? b8: the web server waits until it times out */}
      <Qmark x={M.web[0] + (P ? 46 : 46)} y={M.web[1] - (P ? 20 : 62)} s={0.6} o={b === 8 ? A.p('work', 0.35) : b === 9 ? 1 - A.p('#9', 0.3) : 0} />
      {b === 9 && A.on('times') && (
        <g opacity={A.p('times', 0.4)}>
          <Hourglass x={P ? 300 : 758} y={P ? 266 : 172} />
          <T x={P ? 318 : 776} y={P ? 273 : 179} w={800} anchor="start">timed out</T>
        </g>
      )}
      {/* b9: 2 a.m. */}
      {b === 10 && (
        <g opacity={A.p('am2', 0.4)}>
          <Moon x={P ? 314 : 772} y={P ? 262 : 124} />
          <T x={P ? 334 : 792} y={P ? 269 : 131} w={800} anchor="start">2:00 a.m.</T>
        </g>
      )}
      {/* b11: defense in depth — both layers, one mistake, must pass both, the attacker stopped at the edge */}
      {b === 12 && (
        <g>
          {A.on('pass') && (
            <g opacity={1 - A.p('atk', 0.3)}>
              <path d={P ? 'M 300 312 L 300 372 L 448 404' : 'M 700 236 L 700 322 L 744 358'} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeDasharray={`${300 * A.p('pass', 1.0)} 400`} />
              <T x={P ? 300 : 728} y={P ? 292 : 291} w={800} anchor="start" o={A.p('pass', 0.4, 0.6)}>must pass both</T>
            </g>
          )}
          {A.on('mistake') && <Check x={doorChk[0]} y={doorChk[1]} s={CK} o={A.p('mistake', 0.3) * (1 - A.p('pass', 0.3))} />}
          {P && <T x={300} y={262} w={800} anchor="start" o={A.p('defense', 0.4)}>Defense in depth</T>}
          {A.on('sees') && <XBadge x={gateChk[0]} y={gateChk[1]} s={CK} tone="neutral" o={A.p('sees', 0.3)} />}
          {A.on('sees') && (P
            ? <T x={506} y={386} w={800} anchor="end" o={A.p('sees', 0.4)}>never reached</T>
            : <g opacity={A.p('sees', 0.4)}><T x={784} y={336} w={800} anchor="start">never</T><T x={784} y={358} w={800} anchor="start">reached</T></g>)}
        </g>
      )}
      {/* the packet: a faint dot on the route, its chip beside it */}
      {pk && (
        <g transform={`translate(${pk.sh || 0} 0)`}>
          <Dot x={pk.pos[0]} y={pk.pos[1]} o={pk.o ?? 1} />
          {parks.map(([cp, k], i) => k > 0.001 && (
            <g key={i} opacity={k}>
              <line x1={pk.pos[0]} y1={pk.pos[1]} x2={cp[0] + (P ? 83 : -85)} y2={cp[1]} stroke="var(--text-secondary)" strokeWidth="1.5" strokeDasharray="4 4" opacity={(pk.o ?? 1) * 0.8} />
              <PChip x={cp[0]} y={cp[1]} w={P ? 166 : 170} l1={pk.x && A.on('atk', 1.5) ? 'Blocked: from' : pk.l1} l2={pk.l2} o={pk.o ?? 1} hi={pk.hi || 0} tone={pk.tone} />
              {pk.tone === 'fault' && <XBadge x={cp[0] + (P ? 66 : 70)} y={cp[1] - 26} o={A.p('deny', 0.3)} />}
              {pk.x && <XBadge x={cp[0] + (P ? 66 : 70)} y={cp[1] - 26} o={A.p('atk', 0.3, 1.3)} tone="neutral" />}
            </g>
          ))}
        </g>
      )}
    </g>
  )
  // ----- the card (desktop, left) / lower panel (phone) -----
  const C = P ? { x: 24, y: 340, w: 492, h: 322 } : { x: 24, y: 66, w: 428, h: 448 }
  const thumbIn = A.p('rules', 0.5), thumbOut = A.p('rules', 0.5, 2.6, easeInOut)
  const thumbO = b === 0 ? thumbIn * (1 - thumbOut) : 0
  const groupO = b === 2 ? A.p('individual', 0.4) * (1 - A.p('subnet', 0.35)) : 0
  const legO = b === 1 ? 1 : b === 2 ? 1 - A.p('individual', 0.3) : 0
  const preO = b === 3 ? A.p('access', 0.4) * (1 - A.p('numbered', 0.3)) : 0
  const listTitleO = b < 3 ? 0 : b === 3 ? A.p('subnet', 0.35, 0.35) : 1
  const metaKeys = ['trickiest', 'slowly', 'normal', 'nine']
  const nl = b === 11
  const nlO = nl ? A.p('#11', 0.5) : b === 12 ? 1 - A.p('#12', 0.4) : 0
  const sumO = b === 12 ? A.p('g11', 0.4) : b === 13 ? 1 : 0
  const namesO = b === 13 ? A.p('names', 0.4) : 0
  const xv = v => (P ? 50 + (440 * v) / 65535 : 60 + (360 * v) / 65535)
  const NL = P
    ? { os: 384, know: 426, some: 450, b1: [460, 22], b2: [488, 22], ax: 530, axL: 556, wide: [572, 30], wait: 630, end: 490 }
    : { os: 150, know: 188, some: 212, b1: [222, 24], b2: [252, 24], ax: 300, axL: 326, wide: [346, 30], wait: 404, end: 420 }
  const card = (
    <g>
      <rect x={C.x} y={C.y} width={C.w} height={C.h} rx="14" fill="var(--surface)" fillOpacity="0.55" stroke="var(--border)" strokeWidth="1.5" opacity={clamp(dimP * 1.6 - 0.6)} />
      {/* b0: no physical firewall; address · protocol · port; the 1.2 rule table; where? memory? */}
      {b === 0 && (
        <g>
          <g opacity={0.5 * A.p('physical', 0.5) * (1 - A.p('physical', 0.8, 2.4))} transform={`translate(${fx} ${P ? 470 : 180}) scale(1.6) translate(${-fx} ${-(P ? 470 : 180)})`}>
            <Firewall x={fx} y={P ? 470 : 180} />
          </g>
          {A.on('address') && (
            <g opacity={1}>
              <rect x={fx - 130} y={(P ? 580 : 290) - 21} width="260" height="32" rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
              <T x={fx} y={(P ? 580 : 290) + 2} w={800}>{typed('address', A.p('address', 0.4)) + typed(' · protocol', A.p('protocol', 0.4)) + typed(' · port', A.p('port', 0.4))}</T>
            </g>
          )}
          {thumbO > 0.001 && (
            <g opacity={thumbO} transform={`translate(${-60 * (1 - thumbIn) - 60 * thumbOut} 0)`}>
              <rect x={fx - 140} y={(P ? 470 : 400) - 56} width="280" height="112" rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
              {['1 · Allow · TCP 443', '2 · Allow · IPsec', '3 · Deny · Any'].map((r, i) => <T key={r} x={fx - 124} y={(P ? 470 : 400) - 22 + i * 30} w={700} anchor="start">{r}</T>)}
              <Pill x={fx + 112} y={(P ? 470 : 400) - 30} text="1.2" s={19} c="var(--text-primary)" />
            </g>
          )}
          <Pill x={fx - 86} y={P ? 630 : 470} text="Where?" s={19} c="var(--text-primary)" o={A.p('where', 0.4)} />
          <Pill x={fx + 86} y={P ? 630 : 470} text="Memory?" s={19} c="var(--text-primary)" o={A.p('remember', 0.4)} />
        </g>
      )}
      {/* b0b: the business-park picture */}
      {legO > 0.001 && (
        <g opacity={legO}>
          <GateIcon x={P ? 50 : 52} y={P ? 394 : 174} o={A.p('guard', 0.4)} s={0.9} />
          <T x={P ? 72 : 76} y={P ? 401 : 181} w={800} anchor="start" o={A.p('guard', 0.4)}>List = gate guard, no memory</T>
          <BadgeReader x={P ? 50 : 52} y={P ? 446 : 236} o={A.p('badge', 0.4)} lit={A.p('badge', 0.4)} s={0.9} />
          <T x={P ? 72 : 76} y={P ? 453 : 243} w={800} anchor="start" o={A.p('badge', 0.4)}>Group = badge reader, remembers</T>
        </g>
      )}
      {/* b1: the security group's card */}
      {groupO > 0.001 && (
        <g opacity={groupO}>
          <T x={36} y={P ? 362 : 104} w={900} anchor="start">{P ? 'Security group · on the server' : 'Security group (on the server)'}</T>
          <Pill x={36} y={P ? 402 : 148} anchor="start" text="Stateful: remembers" s={19} c="var(--text-primary)" o={A.p('stateful', 0.4)} />
          <rect x={36} y={P ? 426 : 176} width={P ? 468 : 404} height={P ? 122 : 124} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" opacity={A.p('in', 0.4)} />
          <T x={52} y={P ? 458 : 210} w={800} anchor="start">{typed('Allow TCP 5432', A.p('five', 0.6))}</T>
          <T x={52} y={P ? 488 : 240} w={700} anchor="start">{typed('from web-servers group', A.p('webservers', 0.7))}</T>
          <line x1={52} y1={P ? 504 : 256} x2={P ? 488 : 424} y2={P ? 504 : 256} stroke="var(--border)" strokeWidth="1.5" opacity={A.p('denied', 0.4)} />
          <T x={52} y={P ? 532 : 284} w={800} anchor="start" o={A.p('denied', 0.4)}>else: denied</T>
        </g>
      )}
      {/* b2 onward: the security list */}
      {listTitleO > 0.001 && (
        <T x={36} y={L.titleY} w={900} anchor="start" o={listTitleO * (P ? (b === 10 ? 1 - A.p('bonus', 0.3) : b === 11 || b === 12 ? 1 - nlO : b === 13 ? 1 - namesO : 1) : (b === 11 || b === 12 ? 1 - 0.7 * nlO : 1))}>{P ? 'Security list · on the subnet' : 'Security list (on the subnet)'}</T>
      )}
      {preO > 0.001 && (
        <g opacity={preO}>
          <Pill x={36} y={P ? 402 : 126} anchor="start" text="ACL = access control list" s={19} c="var(--text-primary)" />
          <Pill x={342} y={P ? 402 : 126} anchor="start" text="Lab 7" s={19} c="var(--text-primary)" fill={tint('var(--accent-blue)', 16)} o={A.p('seven', 0.4)} />
        </g>
      )}
      {/* inbound */}
      <g opacity={cardO * inSecO * inView}>
        {hlIn > 0 && <rect x={L.x - 4} y={(P ? L.inTop : L.inHdr - 20) - 6} width={L.w + 8} height={(P ? 0 : 30) + 4 * L.pitch + 8} rx="12" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={0.8 * hlIn} />}
        {!P && <T x={36} y={L.inHdr} w={900} anchor="start" o={A.p('numbered', 0.35)}>Inbound · read top down</T>}
        <RuleRows L={L} top={L.inTop} rows={inRows} />
        {A.on('first') && b === 3 && <line x1={L.x + 10} y1={L.inTop + 6} x2={L.x + 10} y2={L.inTop + 6 + (4 * L.pitch - 20) * A.p('first', 1.0, 0, easeInOut)} stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" />}
        <T x={P ? 270 : L.txtX} y={P ? 640 : 348} w={800} anchor={P ? 'middle' : 'start'} o={io(A, 'first', '#4')}>↓ first match wins</T>
      </g>
      {/* outbound */}
      <g opacity={cardO * outSecO * outView}>
        {hlOut > 0 && <rect x={L.x - 4} y={(P ? L.outTop : L.outHdr - 20) - 6} width={L.w + 8} height={(P ? 0 : 30) + 3 * L.pitch + 8} rx="12" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={0.8 * hlOut} />}
        {!P && <T x={36} y={L.outHdr} w={900} anchor="start" o={A.p('leaving', 0.35)}>Outbound · read top down</T>}
        <RuleRows L={L} top={L.outTop} rows={outRows} />
        {b === 7 && <T x={P ? 270 : 440} y={P ? 596 : L.outHdr} w={800} anchor={P ? 'middle' : 'end'} o={io(A, 'range', '#8')}>51544 ✓ in range</T>}
      </g>
      {/* phone tabs: one direction at a time */}
      {P && b >= 3 && b <= 12 && (() => {
        const tabsO = (b === 3 ? A.p('numbered', 0.35) : 1) * (b === 11 ? 1 - nlO : b === 12 ? (1 - nlO) * (1 - A.p('g11', 0.4)) : 1)
        const inTab = dir < 0.5
        const tab = (x, w, text, on) => (
          <g>
            <rect x={x} y={L.tabY - 18} width={w} height="28" rx="14" fill={on ? tint('var(--text-primary)', 12) : 'var(--surface)'} stroke={on ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={on ? 2 : 1.5} />
            <T x={x + w / 2} y={L.tabY + 2} w={on ? 900 : 700} fill={on ? 'var(--text-primary)' : 'var(--text-secondary)'}>{text}</T>
          </g>
        )
        return (
          <g opacity={tabsO}>
            {inTab ? tab(30, 250, 'Inbound · read top down', true) : tab(30, 104, 'Inbound', false)}
            {inTab ? tab(290, 118, 'Outbound', false) : tab(144, 264, 'Outbound · read top down', true)}
          </g>
        )
      })()}
      {/* b3 meta line (phone, under the inbound rules) */}
      {P && b === 4 && (
        <g>
          <T x={270} y={640} w={800} fill="var(--warning)" o={A.p('trickiest', 0.3) * (1 - A.p('normal', 0.15))}>{'Trickiest part' + typed(' · step by step', A.p('slowly', 0.5))}</T>
          <T x={270} y={640} w={800} o={A.p('normal', 0.3, 0.15)}>Normal to rewind ↺</T>
        </g>
      )}
      {/* phone tags under the outbound rules */}
      {P && b === 7 && <T x={270} y={630} w={800} o={A.p('moment', 0.4)}>why 1024? soon</T>}
      {P && b === 9 && <Pill x={270} y={606} text="Timeout? Check the outbound rules" s={19} c="var(--text-primary)" o={A.p('job', 0.4)} />}
      {P && b === 10 && <Pill x={270} y={642} text="Stateless = write the reply rule too" s={19} c="var(--text-primary)" o={A.p('write', 0.4)} />}
      {P && b === 10 && A.on('bonus') && (
        <g opacity={A.p('bonus', 0.4)}>
          <rect x={30} y={344} width={480} height="28" rx="10" fill={tint('var(--accent-blue)', 22)} stroke="var(--text-primary)" strokeWidth="2" />
          <T x={270} y={364} w={900}>Lab 9 · bonus: a security list</T>
        </g>
      )}
      {/* b10: the number line of temporary ports */}
      {nlO > 0.001 && (
        <g opacity={nlO}>
          <rect x={C.x + 8} y={C.y + (P ? 8 : 30)} width={C.w - 16} height={C.h - (P ? 16 : 60)} rx="12" fill="var(--surface)" opacity="0.97" />
          {[0, 1, 2].map(i => <g key={i} opacity={A.p('different', 0.4, i * 0.25)}><Device type="pc" x={(P ? 150 : 140) + i * (P ? 120 : 100)} y={NL.os} s={0.55} /></g>)}
          <T x={NL.end} y={NL.know} w={900} anchor="end" o={A.p('worth', 0.4)}>know this (1.1)</T>
          <T x={NL.end} y={NL.some} w={800} anchor="end" o={A.p('fortynine', 0.4)}>some systems</T>
          {A.on('worth') && <rect x={xv(49152) - 6} y={NL.b1[0] - 6} width={xv(65535) - xv(49152) + 12} height={NL.b1[1] + 12} rx="8" fill="var(--warning)" opacity={0.35 * A.p('worth', 0.4)} />}
          <rect x={xv(49152)} y={NL.b1[0]} width={(xv(65535) - xv(49152)) * A.p('fortynine', 0.6)} height={NL.b1[1]} rx="5" fill={tint('var(--accent-blue)', 60)} stroke="var(--text-primary)" strokeWidth="1.5" />
          <rect x={xv(32768)} y={NL.b2[0]} width={(xv(60999) - xv(32768)) * A.p('lower', 0.6)} height={NL.b2[1]} rx="5" fill={tint('var(--accent-purple)', 45)} stroke="var(--text-primary)" strokeWidth="1.5" opacity={A.p('lower', 0.2)} />
          <line x1={xv(0)} y1={NL.ax} x2={xv(0) + (xv(65535) - xv(0)) * A.p('nl', 0.7, 0, easeInOut)} y2={NL.ax} stroke="var(--text-primary)" strokeWidth="3" />
          {[0, 49152, 65535].map((v, i) => <line key={v} x1={xv(v)} y1={NL.ax - 8} x2={xv(v)} y2={NL.ax + 8} stroke="var(--text-primary)" strokeWidth="2.5" opacity={A.p('nl', 0.3, 0.3 + i * 0.2)} />)}
          <T x={xv(0)} y={NL.axL} w={800} o={A.p('nl', 0.3, 0.3)}>0</T>
          <T x={xv(49152)} y={NL.axL} w={800} o={A.p('fortynine', 0.3)}>49152</T>
          <T x={xv(65535)} y={NL.axL} w={800} anchor="end" o={A.p('nl', 0.3, 0.7)}>65535</T>
          {A.on('wider') && (
            <g>
              <rect x={xv(1024)} y={NL.wide[0]} width={(xv(65535) - xv(1024)) * A.p('wider', 0.7, 0, easeInOut)} height={NL.wide[1]} rx="6" fill={tint('var(--success)', 35)} stroke="var(--text-primary)" strokeWidth="2" />
              <T x={(xv(1024) + xv(65535)) / 2} y={NL.wide[0] + 21} w={800} o={A.p('wider', 0.3, 0.5)}>1024–65535 · lists allow this</T>
            </g>
          )}
          <T x={(xv(1024) + xv(65535)) / 2} y={NL.wait} w={800} fill="var(--text-secondary)" o={A.p('wait', 0.4)}>can wait</T>
        </g>
      )}
      {/* b11–b12: the one-line summary of each */}
      {sumO > 0.001 && (
        <g opacity={sumO}>
          {[['Group: on the server · stateful', 'g11'], ['List: on the subnet · stateless', 'list']].map(([s, k], i) => {
            const y = P ? 596 + i * 30 : 404 + i * 40
            const g = b === 13 ? pulse(A, 'rem12', 1.8) : 0
            return (
              <g key={k} opacity={A.p(k, 0.4)}>
                {g > 0 && <rect x={30} y={y - 20} width={P ? 300 : 292} height="27" rx="8" fill="var(--warning)" opacity={0.4 * g} />}
                <T x={36} y={y} w={900} anchor="start">{s}</T>
              </g>
            )
          })}
        </g>
      )}
      {/* b12: the names vary */}
      {namesO > 0.001 && (
        <g opacity={namesO}>
          {P && <T x={36} y={L.titleY} w={900} anchor="start">Names vary</T>}
          {(P
            ? [[372, ['Microsoft, Oracle', 'network security group'], 'microsofts'], [458, ['Amazon', 'security group'], 'amazon'], [518, ['Amazon', 'network ACL (the stateless list)'], 'acl']]
            : [[112, ['Microsoft / Oracle: network security group'], 'microsofts'], [214, ['Amazon: security group'], 'amazon'], [264, ['Amazon: network ACL (the stateless list)'], 'acl']]
          ).map(([y, lines, k]) => {
            const h = P ? 52 : 34
            const lit = k !== 'microsofts' ? [] : P ? [[0, 85.5, A.p('microsofts', 0.4)], [96, 155, A.p('oracles', 0.4)]] : [[0, 85.5, A.p('microsofts', 0.4)], [101.3, 160.5, A.p('oracles', 0.4)]]
            return (
              <g key={k}>
                <rect x={36} y={y} width={P ? 468 : 404} height={h} rx="10" fill="var(--surface)" stroke={A.on(k) ? 'var(--text-primary)' : 'var(--border)'} strokeWidth="2" strokeDasharray={A.on(k) ? undefined : '7 5'} />
                {lit.map(([a, z, p], j) => p > 0.001 && <rect key={j} x={48 + a - 3} y={y + (P ? 4 : 6)} width={z - a + 6} height={P ? 23 : h - 12} rx="5" fill="var(--warning)" opacity={0.35 * p} />)}
                {lines.map((s, j) => <T key={j} x={48} y={y + (P ? 21 + j * 22 : 23)} w={j ? 700 : 800} anchor="start" o={A.p(k, 0.4)}>{s}</T>)}
              </g>
            )
          })}
          {P
            ? <T x={36} y={446} w={700} anchor="start" o={A.p('sub12', 0.4)}>{'(Azure\'s can also go on a subnet)' + typed(' · still stateful', A.p('still', 0.5))}</T>
            : <g><T x={48} y={172} w={700} anchor="start" o={A.p('sub12', 0.4)}>{'(Azure\'s can also go on a subnet)'}</T><T x={48} y={196} w={800} anchor="start" o={A.p('still', 0.4)}>· still stateful</T></g>}
        </g>
      )}
    </g>
  )
  // ----- desktop top slot (one tag at a time) and the top-right corner -----
  const topSlot = !P && (
    <g>
      {b === 4 && metaKeys.map((k, i) => {
        const txt = ['trickiest part', 'step by step', 'normal to rewind ↺', 'Lab 9 makes it concrete'][i]
        return <Pill key={k} x={36} y={50} anchor="start" text={txt} s={19} c={i === 0 ? 'var(--warning)' : 'var(--text-primary)'} fill={i === 0 ? tint('var(--warning)', 18) : 'var(--surface)'} o={slotO(A, metaKeys, i, '#5')} />
      })}
      {b === 7 && <Pill x={36} y={50} anchor="start" text="why 1024? soon" s={19} c="var(--text-primary)" o={A.p('moment', 0.4)} />}
      {b === 9 && <Pill x={36} y={50} anchor="start" text="Timeout? Check the outbound rules" s={19} c="var(--text-primary)" o={A.p('job', 0.4)} />}
      {b === 10 && <Pill x={36} y={50} anchor="start" text="Stateless = write the reply rule too" s={19} c="var(--text-primary)" o={A.p('write', 0.4)} />}
      {b === 10 && <Pill x={470} y={50} anchor="start" text="Lab 9 · bonus: a security list" s={19} c="var(--text-primary)" fill={tint('var(--accent-blue)', 18)} o={A.p('bonus', 0.4)} />}
      {b === 12 && <Pill x={36} y={50} anchor="start" text="Defense in depth" s={19} c="var(--text-primary)" o={A.p('defense', 0.4)} />}
      {b === 13 && <Pill x={36} y={50} anchor="start" text="names vary" s={19} c="var(--text-primary)" o={A.p('names', 0.4)} />}
    </g>
  )
  return (
    <g>
      <VpcMap P={P} t={t} reduced={A.reduced} o={o} hi={hi} lbl={lbl} shiftY={shiftY} shiftPart="map">{mapOver}</VpcMap>
      {card}
      {topSlot}
    </g>
  )
}

registerAnims({ 'sg-list': SgList })
