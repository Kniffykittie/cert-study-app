'use client'
// Chapter 1.3 video scenes, part d: sg-lists (`sg-list`: security groups vs security lists on one rule card read top
// down) and connectivity (`vpn-dx`: site-to-site VPN vs Direct Connect). Source of truth: the approved plan,
// docs/video-plans/network-plus-1-3.md scenes 12 and 13. Both draw the shared VpcMap (np-1-3.js); on phones the map
// shifts follow each scene's visual.phoneShift and start from the previous map scene's shift.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph, Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { VpcMap, vpcSlots, GateIcon, BadgeReader } from '@/components/guide/lessonAnims/np-1-3'

const { Txt, Device, Pill, Check, Arrow, Burst, Ring, XBadge, Qmark, Firewall, tint, clamp, mix, bump, shake, along, typed } = KIT

// fade in on one cue, out on another (either may be a '#k' beat start)
const io = (A, a, b, d = 0.4) => A.p(a, d) * (b ? 1 - A.p(b, d) : 1)
const pulse = (A, k, d = 1.2, delay = 0) => (A.reduced ? 0 : bump(A.since(k) - delay, d))
const T = props => <Txt s={19} {...props} />
const T19 = props => <Txt s={19} w={800} anchor="start" {...props} />

// the packet's position on the map is a faint dot (never covers a label); what it carries is the chip beside it
// a pill whose text is start-anchored, so text typed into it grows to the right instead of from the centre
function TagPill({ x, y, w, text, c = 'var(--text-primary)', fill = 'var(--surface)', o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x} y={y - 18} width={w} height="29" rx="14" fill={fill} stroke={c} strokeWidth="2" />
      <T x={x + 14} y={y + 2} w={800} anchor="start">{text}</T>
    </g>
  )
}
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
// Each row: { n, t1 (plain meaning), t2 (exact match text, already typed), o, st, struck, tick, nm, hi: [x0, x1, amount],
// glow (soft warning wash on the whole row), box: [x0, x1, amount] (neutral wash behind part of t2), tag (end text) }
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
        {r.glow > 0.001 && <rect x={L.x - 5} y={y - 5} width={L.w + 10} height={L.rh + 10} rx="11" fill="var(--warning)" opacity={0.35 * r.glow} />}
        <rect x={L.x} y={y} width={L.w} height={L.rh} rx="8" fill={fill} stroke={stroke} strokeWidth={st ? (st === 'fault' ? 3 : 2.5) : 1.5} strokeDasharray={st === 'scan' || st === 'miss' ? '7 5' : undefined} />
        {r.hi && r.hi[2] > 0.001 && <rect x={L.txtX + r.hi[0] - 3} y={l2 - 18} width={r.hi[1] - r.hi[0] + 6} height="23" rx="5" fill="var(--warning)" opacity={0.4 * r.hi[2]} />}
        {st === 'match' ? <Check x={L.numX} y={y + L.rh / 2} s={L.rh > 48 ? 1 : 0.85} />
          : st === 'fault' ? <Check x={L.numX} y={y + L.rh / 2} s={L.rh > 48 ? 1 : 0.85} bad />
            : <T x={L.numX} y={l1} w={900}>{r.n}</T>}
        <T x={L.txtX} y={l1} w={800} anchor="start">{r.t1}</T>
        {r.box && r.box[2] > 0.001 && <rect x={L.txtX + r.box[0] - 3} y={l2 - 16} width={r.box[1] - r.box[0] + 6} height="20" rx="5" fill="var(--text-primary)" opacity={0.22 * r.box[2]} />}
        {r.t2 && <T x={L.txtX} y={l2} w={700} anchor="start">{r.t2}</T>}
        {r.tag && r.tag[1] > 0.001 && (
          <g opacity={r.tag[1]}>
            <rect x={L.x + L.w - 4 - r.tag[2]} y={l2 - 17} width={r.tag[2]} height="22" rx="11" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <T x={L.x + L.w - 4 - r.tag[2] / 2} y={l2} w={800}>{r.tag[0]}</T>
          </g>
        )}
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
  { n: '300', t1: 'Allow · replies to the DB\'s updates', t2: 'TCP 1024–65535 from anywhere' },
  { n: '*', t1: 'Deny · everything else', t2: '' },
]
const OUT_RULES = [
  { n: '100', t1: 'Allow · replies to public subnet', t2: 'TCP to 10.20.1.0/24, ', t2b: 'ports 1024–65535' },
  { n: '200', t1: 'Allow · HTTPS out', t2: 'TCP 443 to anywhere' },
  { n: '*', t1: 'Deny · everything else', t2: '' },
]
// text offsets (Arial bold 19) inside OUT 100's exact text, for the range glows
const RANGE_X = [235, 341], END_X = [288, 341]
// "from anywhere" inside IN 300's exact text (b9: the wide-open trade-off)
const ANY_X = [154, 289]

// ---------- sg-lists ----------
function SgList({ A, P, scene }) {
  const b = A.b, t = A.t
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
    ? { web: [250, 302], gate: [372, 352], door: [456, 412], db: [430, 412], nat: [420, 300], att: [[480, 236], [480, 346]], chip: [132, 283] }
    : { web: [700, 206], gate: [700, 300], door: [752, 368], db: [712, 368], nat: [850, 206], att: [[470, 164], [480, 272], [690, 272]], chip: null }
  const gateChk = P ? [404, 344] : [712, 281], doorChk = P ? [498, 384] : [790, 372]
  // phone: a blocked packet's ✕ sits on the subnet boundary left of the gate (the chip's corner would land on a label)
  const gateX = [340, 344]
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
      const pos = A.on('https', 1.3) ? hop([M.gate, [M.gate[0] + (P ? 30 : 90), M.gate[1] - (P ? 20 : 16)], M.nat], A.p('https', 0.8, 1.3, easeInOut)) : hop([M.db, M.door, M.gate], A.p('https', 1.0, 0, easeInOut))
      pk = { pos, l1: 'Update request', l2: '→ TCP 443', o: A.p('downloads', 0.4) * (1 - A.p('https', 0.4, 2.0)) }
    } else {
      const pos = A.on('three', 1.5) ? hop([M.gate, M.door, M.db], A.p('three', 1.0, 1.5, easeInOut)) : hop([M.nat, [M.gate[0] + (P ? 30 : 90), M.gate[1] - (P ? 20 : 16)], M.gate], A.p('three', 0.8, 0, easeInOut))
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
      ...r, k: 'in' + i, t2: i === 3 ? typed('implicit deny (Lab 7)', A.p('implicit', 0.6)) : typed(r.t2, t2p), st: inSt[i], nm: inNm[i],
      tick: ticks * A.p('perfect', 0.3, i * 0.15), o: A.p('numbered', 0.35, 0.2 + i * 0.25),
      hi: i === 0 && b === 5 ? [0, 206, pulse(A, 'blocks', 2.0, 0.4)] : null,
      glow: i === 3 && b === 3 ? A.p('bottom', 0.4) : 0,
      box: i === 2 && b === 10 ? [...ANY_X, A.p('tradeoff', 0.4)] : null,
      tag: i === 2 && b === 10 ? [P ? '← wide' : 'wide', A.p('tradeoff', 0.4, 0.3), P ? 84 : 56] : null,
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
    b === 12 && A.on('both11') ? 1 - A.p('sees', 0.3) : 0, pulse(A, 'again', 1.0, 1.2), pulse(A, 'tradeoff', 2.2))
  const gateGlow = Math.max(pulse(A, 'two'), pulse(A, 'subnet', 1.4), pulse(A, 'ent4', 1.4, 0.8), pulse(A, 'leaving', 1.4, 0.8), pulse(A, 'both11', 1.4), pulse(A, 'mem6', 1.2))
  const gateO = b === 12 && A.on('mistake') && A.since('mistake') < 0.6 && !A.reduced ? 0.15 : 1
  const webGlow = Math.max(pulse(A, 'follow', 1.6), pulse(A, 'web7', 1.6), b === 9 && A.on('times') ? 0.6 : 0)
  const o = { vpc: 1, pub: 1, priv: 1, web: 1, db: 1, gate: P ? 0 : gateO, door: 1, lb: P ? 1 - 0.75 * dimP : 1, nat: 1 - 0.75 * dimP, igw: P ? 1 - dimP : 1 - 0.7 * dimP }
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
  const memGlow = Math.max(pulse(A, 'rem5', 1.4), pulse(A, 'auto6', 1.6), pulse(A, 'tradeoff', 2.2), b === 13 ? pulse(A, 'still', 1.2) : 0)
  const slO = A.p('stateless', 0.4)
  const slGlow = Math.max(pulse(A, 'stateless', 1.2), pulse(A, 'mem6', 1.4))
  const mapOver = (
    <g>
      {gateGlow > 0 && <circle cx={M.gate[0]} cy={M.gate[1]} r="30" fill="var(--warning)" opacity={0.3 * gateGlow} />}
      {P && <GateIcon x={M.gate[0]} y={M.gate[1]} o={gateO} s={0.9} />}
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
          {slGlow > 0 && <rect x={P ? 36 : 464} y={P ? 385 : 272} width="232" height="28" rx="12" fill="var(--warning)" opacity={0.35 * slGlow} />}
          <rect x={P ? 40 : 468} y={P ? 388 : 276} width="224" height="22" rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
          <T x={P ? 152 : 580} y={P ? 405 : 293} w={800}>Stateless: no memory</T>
        </g>
      )}
      {sgO > 0.001 && (P
        ? (
          <g opacity={sgO} data-obj="security group chip">
            {memGlow > 0 && <rect x={36} y={412} width={202} height={memO > 0 ? 54 : 30} rx="12" fill="var(--warning)" opacity={0.35 * memGlow} />}
            <rect x={40} y={416} width={194} height="22" rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <T x={137} y={433} w={800}>SG: 5432 from web</T>
            <T x={48} y={459} w={800} anchor="start" o={memO}>51544 → 5432</T>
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
        <path d={P ? 'M 404 392 L 372 360 L 262 312' : 'M 680 346 L 680 312 L 676 214'} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="7 6" opacity={0.55 * A.p('rb3', 0.5)} />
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
              <path d={P ? 'M 318 326 L 372 360 L 448 404' : 'M 700 262 L 700 322 L 744 358'} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeDasharray={`${300 * A.p('pass', 1.0)} 400`} />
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
      {P && b === 9 && <XBadge x={gateX[0]} y={gateX[1]} o={A.p('deny', 0.3)} />}
      {/* the packet: a faint dot on the route, its chip beside it */}
      {pk && (
        <g transform={`translate(${pk.sh || 0} 0)`}>
          <Dot x={pk.pos[0]} y={pk.pos[1]} o={pk.o ?? 1} />
          {parks.map(([cp, k], i) => k > 0.001 && (
            <g key={i} opacity={k}>
              <line x1={pk.pos[0]} y1={pk.pos[1]} x2={cp[0] + (P ? 83 : -85)} y2={cp[1]} stroke="var(--text-secondary)" strokeWidth="1.5" strokeDasharray="4 4" opacity={(pk.o ?? 1) * 0.8} />
              <PChip x={cp[0]} y={cp[1]} w={P ? 166 : 170} l1={pk.x && A.on('atk', 1.5) ? 'Blocked: from' : pk.l1} l2={pk.l2} o={pk.o ?? 1} hi={pk.hi || 0} tone={pk.tone} />
              {!P && pk.tone === 'fault' && <XBadge x={cp[0] + 70} y={cp[1] - 26} o={A.p('deny', 0.3) * (pk.o ?? 1)} />}
              {!P && pk.x && <XBadge x={cp[0] + 70} y={cp[1] - 26} o={A.p('atk', 0.3, 1.3) * (pk.o ?? 1)} tone="neutral" />}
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
  const nl = b === 11
  const nlO = nl ? A.p('#11', 0.5) : b === 12 ? 1 - A.p('#12', 0.4) : 0
  const sumO = b === 12 ? A.p('g11', 0.4) : b === 13 ? 1 : 0
  const namesO = b === 13 ? A.p('names', 0.4) : 0
  const xv = v => (P ? 50 + (440 * v) / 65535 : 60 + (360 * v) / 65535)
  const NL = P
    ? { os: 384, know: 450, b1: [460, 22], b2: [488, 22], ax: 530, axL: 556, wide: [572, 30], end: 490 }
    : { os: 150, know: 210, b1: [222, 24], b2: [252, 24], ax: 300, axL: 326, wide: [346, 30], end: 420 }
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
        <T x={36} y={L.titleY} w={900} anchor="start" o={listTitleO * (P ? (b === 11 || b === 12 ? 1 - nlO : b === 13 ? 1 - namesO : 1) : (b === 11 || b === 12 ? 1 - 0.7 * nlO : b === 13 ? 1 - namesO : 1))}>{P ? 'Security list · on the subnet' : 'Security list (on the subnet)'}</T>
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
      {P && b === 9 && <Pill x={270} y={600} text="Timeout? Check the outbound rules" s={19} c="var(--text-primary)" o={A.p('job', 0.4) * (1 - inView)} />}
      {P && b === 9 && <Pill x={270} y={637} text="✓ follow the reply" s={19} c="var(--success)" fill={tint('var(--success)', 14)} o={A.p('habit', 0.4)} />}
      {/* phone: the bonus lab takes the reply-rule pill's slot under the rules (it used to cover the panel heading) */}
      {P && b === 10 && <Pill x={270} y={642} text="Stateless = write the reply rule too" s={19} c="var(--text-primary)" o={A.p('write', 0.4) * (1 - A.p('bonus', 0.3))} />}
      {P && b === 10 && <TagPill x={99} y={642} w={342} text={'Lab 9 bonus' + typed(': ping replies dropped', A.p('ping', 0.7))} fill={tint('var(--accent-blue)', 18)} o={A.p('bonus', 0.3, 0.3)} />}
      {/* b10: the number line of temporary ports */}
      {nlO > 0.001 && (
        <g opacity={nlO}>
          <rect x={C.x + 8} y={C.y + (P ? 8 : 30)} width={C.w - 16} height={C.h - (P ? 16 : 60)} rx="12" fill="var(--surface)" opacity="0.97" />
          {[0, 1, 2].map(i => <g key={i} opacity={A.p('different', 0.4, i * 0.25)}><Device type="pc" x={(P ? 150 : 140) + i * (P ? 120 : 100)} y={NL.os} s={0.55} /></g>)}
          {/* the blue bar's label: the range on «forty-nine», "know this" on «know»; the purple bar's on «lower» */}
          <T x={NL.end} y={NL.know} w={900} anchor="end" o={A.p('fortynine', 0.4, 0.3)}>{'49152–65535' + typed(' (know this, 1.1)', A.p('worth', 0.6))}</T>
          <T x={xv(32768) - 8} y={NL.b2[0] + (P ? 18 : 19)} w={800} anchor="end" o={A.p('lower', 0.4, 0.3)}>others start lower</T>
          {A.on('exam10') && <rect x={xv(49152) - 6} y={NL.b1[0] - 6} width={xv(65535) - xv(49152) + 12} height={NL.b1[1] + 12} rx="8" fill="var(--warning)" opacity={0.35 * A.p('exam10', 0.4)} />}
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
        </g>
      )}
      {/* b11–b12: the one-line summary of each */}
      {sumO > 0.001 && (
        <g opacity={sumO}>
          {[['Group: on the server · stateful', 'Groups: on resources · stateful', 'g11'], ['List: on the subnet · stateless', 'Lists: on subnets · typically stateless', 'list']].map(([s1, s2, k], i) => {
            // phone: centred in the emptied panel (b11), then down to the bottom to make room for the names (b12); the
            // exam's wording arrives on «remember»
            const y = P ? mix(490, 614, b === 13 ? A.p('names', 0.6) : 0) + i * (b === 13 ? mix(30, 28, A.p('names', 0.6)) : 30) : 404 + i * 40
            const g = b === 13 ? pulse(A, 'rem12', 2.4) : 0
            const o1 = b === 13 ? 1 - A.p('rem12', 0.25) : 1, o2 = b === 13 ? A.p('rem12', 0.3, 0.25) : 0
            return (
              <g key={k} opacity={A.p(k, 0.4, P && b === 12 ? 0.35 : 0)}>
                {g > 0 && <rect x={30} y={y - 20} width={P ? 360 : 372} height="27" rx="8" fill="var(--warning)" opacity={0.4 * g} />}
                <T x={36} y={y} w={900} anchor="start" o={o1}>{s1}</T>
                <T x={36} y={y} w={900} anchor="start" o={o2}>{s2}</T>
              </g>
            )
          })}
        </g>
      )}
      {/* b12: who calls it what — groups (stateful) above, lists below, then the exam contrast (the summary lines) */}
      {namesO > 0.001 && (() => {
        const Y = P
          ? { title: 362, gh: 392, ms: 400, amz: 434, note: 484, lh: 514, acl: 522, orc: 556, h: 28, ty: 20 }
          : { title: 92, gh: 128, ms: 140, amz: 182, note: 238, lh: 278, acl: 290, orc: 332, h: 34, ty: 23 }
        const gO = A.p('names', 0.4, 1.6), lO = A.p('still', 0.4, 1.0)
        const rows = [
          [Y.ms, 'Microsoft / Oracle: network security group', A.p('microsofts', 0.4), gO],
          [Y.amz, 'Amazon: security group', A.p('amazon', 0.4), gO],
          [Y.acl, 'Amazon: network ACL (stateless)', A.p('acl', 0.4), lO],
          [Y.orc, 'Oracle: security list (stateful by default)', A.p('acl', 0.4, 0.9), lO],
        ]
        const lit = [[0, 85.5, A.p('microsofts', 0.4)], [101.3, 160.5, A.p('oracles', 0.4)]]
        return (
          <g opacity={namesO} data-obj="provider names">
            <T x={36} y={Y.title} w={900} anchor="start">Who calls it what</T>
            <T x={36} y={Y.gh} w={900} anchor="start" o={gO}>{'Groups' + typed(' (stateful)', A.p('still', 0.5))}</T>
            <T x={36} y={Y.lh} w={900} anchor="start" o={lO}>Lists</T>
            {rows.map(([y, text, p, po], i) => po > 0.001 && (
              <g key={i} opacity={po}>
                <rect x={36} y={y} width={P ? 468 : 404} height={Y.h} rx="10" fill="var(--surface)" stroke={p > 0.5 ? 'var(--text-primary)' : 'var(--border)'} strokeWidth="2" strokeDasharray={p > 0.5 ? undefined : '7 5'} />
                {i === 0 && lit.map(([a, z, q], j) => q > 0.001 && <rect key={j} x={48 + a - 3} y={y + (Y.h - 22) / 2} width={z - a + 6} height="22" rx="5" fill="var(--warning)" opacity={0.35 * q} />)}
                <T x={48} y={y + Y.ty} w={800} anchor="start" o={p}>{text}</T>
              </g>
            ))}
            <T x={48} y={Y.note} w={700} anchor="start" o={A.p('sub12', 0.4)}>(Azure&apos;s can also attach to a subnet)</T>
          </g>
        )
      })()}
    </g>
  )
  // ----- desktop top slot (one tag at a time) and the top-right corner -----
  const topSlot = !P && (
    <g>
      {b === 4 && <TagPill x={36} y={50} w={276} text={'Trickiest part' + typed(' · step by step', A.p('slowly', 0.5))} c="var(--warning)" fill={tint('var(--warning)', 18)} o={A.p('trickiest', 0.4)} />}
      {b === 9 && <Pill x={36} y={50} anchor="start" text="Timeout? Check the outbound rules" s={19} c="var(--text-primary)" o={A.p('job', 0.4)} />}
      {b === 9 && <Pill x={470} y={50} anchor="start" text="✓ follow the reply" s={19} c="var(--success)" fill={tint('var(--success)', 14)} o={A.p('habit', 0.4)} />}
      {b === 10 && <Pill x={36} y={50} anchor="start" text="Stateless = write the reply rule too" s={19} c="var(--text-primary)" o={A.p('write', 0.4)} />}
      {b === 10 && <TagPill x={470} y={50} w={342} text={'Lab 9 bonus' + typed(': ping replies dropped', A.p('ping', 0.7))} fill={tint('var(--accent-blue)', 18)} o={A.p('bonus', 0.4)} />}
      {b === 12 && <Pill x={36} y={50} anchor="start" text="Defense in depth" s={19} c="var(--text-primary)" o={A.p('defense', 0.4)} />}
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

// ---------- connectivity: VPN or Direct Connect ----------

// the polyline up to fraction p of its length
function partial(pts, p) {
  if (p >= 1) return pts
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]))
  let left = clamp(p) * seg.reduce((a, d) => a + d, 0)
  const out = [pts[0]]
  for (let i = 0; i < seg.length; i++) {
    if (left >= seg[i]) { out.push(pts[i + 1]); left -= seg[i]; continue }
    const k = seg[i] ? left / seg[i] : 0
    out.push([mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)])
    break
  }
  return out
}
const dOf = pts => pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')
// the VPN tunnel tube (1.2's tunnel look, drawn along a bent path): two walls and a tinted inside
function Tube({ pts, p = 1, o = 1, dash, glow = 0, w = 26 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const d = dOf(partial(pts, p))
  const st = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <g opacity={o} data-obj="vpn tunnel">
      {glow > 0 && <path d={d} {...st} stroke="var(--warning)" strokeWidth={w + 16} opacity={0.3 * glow} />}
      <path d={d} {...st} stroke="var(--text-primary)" strokeWidth={w + 4} opacity="0.75" strokeDasharray={dash} />
      <path d={d} {...st} stroke="var(--background)" strokeWidth={w - 1} />
      <path d={d} {...st} stroke="var(--text-secondary)" strokeWidth={w - 1} opacity="0.2" />
    </g>
  )
}
// a speed meter: v = needle 0..1; cap = the provider's ceiling (shown as a bar at 60%)
function Meter({ x, y, v, cap = 0, o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  const pt = (f, r) => [x + r * Math.cos(Math.PI * (1 - f)), y - r * Math.sin(Math.PI * (1 - f))]
  const [nx, ny] = pt(clamp(v), 18)
  const [c0x, c0y] = pt(0.6, 12), [c1x, c1y] = pt(0.6, 28)
  return (
    <g opacity={o} data-obj="speed meter">
      {hi > 0 && <circle cx={x} cy={y - 8} r="32" fill="var(--warning)" opacity={0.3 * hi} />}
      <path d={`M ${x - 24} ${y} A 24 24 0 0 1 ${x + 24} ${y} Z`} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <line x1={x} y1={y} x2={nx} y2={ny} stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
      <circle cx={x} cy={y} r="3.5" fill="var(--text-primary)" />
      {cap > 0.001 && <line x1={c0x} y1={c0y} x2={c1x} y2={c1y} stroke="var(--warning)" strokeWidth="5" strokeLinecap="round" opacity={cap} />}
    </g>
  )
}
const ico = { fill: 'none', stroke: 'var(--text-primary)', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
function Icon({ kind, x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      {kind === 'wrench' && <path {...ico} d="M -9 9 L 3 -3 M 3 -3 A 6 6 0 1 1 9 -9 L 5 -7 L 3 -3" />}
      {kind === 'clock' && <g {...ico}><circle r="10" /><path d="M 0 -6 L 0 0 L 5 3" /></g>}
      {kind === 'cal' && <g {...ico}><rect x="-10" y="-9" width="20" height="18" rx="2" /><line x1="-10" y1="-3" x2="10" y2="-3" /></g>}
      {kind === 'laptop' && <g {...ico}><rect x="-11" y="-9" width="22" height="14" rx="2" /><path d="M -15 9 L 15 9" /></g>}
      {kind === 'case' && <g><rect x="-12" y="-8" width="24" height="16" rx="3" fill="var(--warning)" stroke="var(--text-primary)" strokeWidth="2" /><path {...ico} strokeWidth="2" d="M -5 -8 L -5 -12 L 5 -12 L 5 -8" /></g>}
      {kind === 'bus' && <g><rect x="-22" y="-13" width="44" height="24" rx="5" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />{[-14, -4, 6].map(dx => <rect key={dx} x={dx} y="-9" width="7" height="7" rx="1" fill="var(--text-secondary)" />)}<circle cx="-12" cy="12" r="3.5" fill="var(--text-primary)" /><circle cx="12" cy="12" r="3.5" fill="var(--text-primary)" /></g>}
      {kind === 'car' && <g><rect x="-11" y="-6" width="22" height="12" rx="4" fill="var(--text-secondary)" stroke="var(--text-primary)" strokeWidth="1.5" /></g>}
      {kind === 'open' && <g><rect x="-11" y="-2" width="22" height="16" rx="3" fill="var(--warning)" /><path {...ico} stroke="var(--warning)" strokeWidth="3" d="M -6 -2 L -6 -10 A 6 6 0 0 1 6 -10 L 6 -14" /></g>}
      {kind === 'lock' && <g transform="scale(0.85)"><Glyph kind="lock" c="var(--text-primary)" /></g>}
    </g>
  )
}

function VpnDx({ A, P, scene }) {
  // the exam pin (b8) keeps b7's finished picture behind its card
  const b = Math.min(A.b, 8), t = A.t
  const S = vpcSlots(P)
  // phone: starts from sg-lists' −160 shift of the whole map and eases to +140 on the VPC group only
  const sh = scene?.visual?.phoneShift || { y: 140, cue: 'hybrid' }
  const sp = P ? A.p(sh.cue, 0.8, 0, easeInOut) : 1
  const lift = !P ? 0 : A.b === 8 ? 14 * A.p('ten', 0.6, 0, easeInOut) : A.b === 9 ? 14 * (1 - A.p('#9', 0.8, 0, easeInOut)) : 0
  const mapY = P ? -160 * (1 - sp) : 0, vpcY = P ? sh.y * sp - lift : 0
  const vg = [S.vgw[0], S.vgw[1] + vpcY]
  const G = P
    ? {
      tun: [[190, 118], [335, 126], [vg[0] + 21, vg[1] - 34]],
      dx: [[142, 116], [120, 150], [120, 230], [120, 282], [vg[0] - 14, vg[1] - 18]],
      box: [100, 256, 120, 52], rec: S.clinic.records, r1: S.clinic.r1,
      q: [202, 282], qStop: [172, 266], dbChk: [470, 378],
      vMeter: [240, 300], dMeter: [60, 200], lock: [120, 192],
    }
    : {
      tun: [[160, 284], [300, 215], [395, 235], [436, 364]],
      dx: [[138, 322], [214, 462], [386, 462], [440, 420]],
      box: [300, 462, 172, 50], rec: S.clinic.records, r1: S.clinic.r1,
      q: [640, 178], qStop: [478, 392], dbChk: [736, 340],
      vMeter: [340, 300], dMeter: [420, 492], lock: [176, 392],
    }
  const R = P ? { x: 342, r: [164, 188, 212, 236, 260] } : { x: 34, r: [50, 78, 106, 130] }
  // ----- the two paths -----
  const vgwO = A.p('gateway', 0.4)
  const tunP = b === 1 ? A.p('between', 1.4, 0, easeInOut) : b > 1 ? 1 : 0
  const backup = b === 7 ? A.p('backup', 0.5) : 0
  const chooseP = b === 7 ? A.p('chooses', 0.5) * (1 - A.p('worth', 0.5)) : 0
  const tunGlow = b === 7 ? A.p('chooses', 0.4) * (1 - A.p('backup', 0.4)) : 0
  const slotsO = b === 0 ? A.p('two', 0.4) : b === 1 ? 1 - A.p('between', 0.4) : 0
  const lowSlotO = b === 0 ? A.p('two', 0.4) : b === 1 ? 1 - A.p('sitetosite', 0.4) : b === 3 ? A.p('dedicated', 0.5) : 0
  const dxP = b === 4 ? (A.on('physical') ? 0.55 + 0.45 * A.p('physical', 0.8, 0, easeInOut) : 0.55 * A.p('circuit', 1.2, 0, easeInOut)) : b > 4 ? 1 : 0
  const dxDim = b !== 8 ? 1 : P ? 1 - 0.8 * A.p('#8', 0.5) : 1 - 0.85 * A.p('ten', 0.5)
  const dxO = (1 - 0.75 * chooseP) * dxDim
  const road = b === 6 ? A.p('road', 0.8, 0, easeInOut) : 0
  const boxO = b === 4 ? A.p('carrier', 0.4) : b > 4 ? 1 : 0
  // the fact cards (b3–b7) sit over the VPC, whose contents step back while they're up
  const cardsO = b === 3 ? A.p('set', 0.5) : b > 3 && b < 8 ? 1 : b === 8 ? 1 - A.p('ten', 0.5) : 0
  const vin = 1 - cardsO
  // ----- map -----
  const cloudO = (P ? A.p(sh.cue, 0.5, 0.4) : 1) * (b === 4 ? 1 - 0.6 * A.p('never', 0.5) : b === 5 || b === 6 ? 0.4 : b === 7 ? 0.4 + 0.6 * A.p('#7', 0.5) : b === 8 ? 1 - 0.7 * A.p('ten', 0.5) : 1)
  const recGlow = pulse(A, 'records', 1.6)
  const o = { clinic: A.p('hybrid', 0.5, P ? 0.5 : 0), cloud: cloudO, vpc: 1, pub: vin, priv: vin, lb: vin, web: vin, nat: (P ? 1 : 0.25) * vin, igw: 1, db: vin, gate: P ? 0 : vin, door: vin, vgw: vgwO }
  const lbl = { clinicNames: A.p('hybrid', 0.5, P ? 0.5 : 0), igw: P ? sp : 0, lb: vin, web: vin, nat: (P ? 1 : 0.25) * vin, db: vin, dbAddr: vin, vgw: vgwO, update: 0 }
  const hi = { vgw: Math.max(pulse(A, 'gateway', 1.4), pulse(A, 'cr7', 1.4)), web: pulse(A, 'look', 1.4) }
  // the "?" query from the web server, then its stop at the VPC edge
  const qO = b === 0 ? A.p('look', 0.4) : b === 1 ? 1 : b === 2 ? 1 - A.p('tables', 0.4, 1.0) : 0
  const qPos = b === 2 ? along(P ? [G.q, G.qStop] : [G.q, [628, 284], [480, 284], G.qStop], A.p('finds', 1.0, 0, easeInOut)) : G.q
  // route rows: «tables» chip, «line» new row, «one» network, «goes» → VPN gateway; R1 «matching», «sixteen»
  const rtO = b === 2 ? A.p('tables', 0.4) : b === 3 ? (P ? 1 - A.p('caps', 0.4) : 1) : b === 4 && P ? 1 - A.p('option', 0.4) : b >= 4 && !P ? 1 : 0
  const rtLine = A.p('line', 0.4), rtNet = d => typed('192.168.10.0/24', A.p('one', 0.7, d)), rtGo = typed('→ VPN gateway', A.p('goes', 0.6))
  const r1Net = typed('10.20.0.0/16', A.p('matching', 0.6)), r1Go = typed('→ tunnel', A.p('sixteen', 0.5))
  const labAcl = b === 8 ? A.p('access', 0.5) : b > 8 ? 1 : 0
  const labPriv = b === 8 ? A.p('private', 0.5) : b > 8 ? 1 : 0
  // ----- packets -----
  const locked = b === 1 && A.on('tunneled') ? along(G.tun, A.p('tunneled', 2.0, 0, easeInOut)) : null
  const lockedO = b === 1 ? A.p('tunneled', 0.3) * (1 - A.p('tunneled', 0.3, 2.1)) : 0
  const stream = (pts, key, n, o, speed = 0.45) => {
    if (o <= 0.001) return null
    return (
      <g opacity={o}>
        {Array.from({ length: n }, (_, i) => {
          const sk = A.since(key), el = Number.isFinite(sk) ? Math.max(0, sk) : t + 20
          const f = A.reduced ? (i + 0.5) / n : ((el * speed + i / n) % 1)
          const [x, y] = along(pts, f)
          return <circle key={i} cx={x} cy={y} r="5" fill="var(--text-primary)" />
        })}
      </g>
    )
  }
  const shared = b === 3 ? A.p('shared', 0.4) : b === 4 ? 1 - A.p('#4', 0.4) : 0
  const sharedPts = P ? [[318, 112], [470, 112]] : [[228, 188], [436, 188]]
  const lookups = b === 7 ? A.p('lookups', 0.4) * (1 - A.p('chooses', 0.4, 2)) : 0
  // b5b: the locked case on a bus through traffic, and a car on a clear private road
  const busP = b === 6 ? A.p('bus', 2.6, 0, easeInOut) : 0
  const busPos = along(G.tun, 0.1 + 0.55 * busP)
  const carP = b === 6 ? A.p('clear', 1.2, 0, easeInOut) : 0
  // b6: ghost Records drifting toward the cloud
  const ghosts = b === 7 && A.on('moved') ? [0, 0.4, 0.8].map(d => ({ p: A.p('moved', 1.6, d, easeInOut), o: A.p('moved', 0.3, d) * (1 - A.p('constant', 0.4, 0.6)) })) : []
  // b7: the lab test ping, Records → tunnel → booking database
  const pingPts = P
    ? [G.rec, G.r1, ...G.tun, [vg[0] + 30, vg[1] + 30], [S.db[0] - 30, S.db[1] + vpcY]]
    : [G.rec, G.r1, ...G.tun, [478, 430], [660, 430], [S.db[0] - 18, S.db[1] + 6]]
  const pingP = b === 8 ? A.p('test', 2.4, 0, easeInOut) : 0
  const pingPos = pingP > 0 ? along(pingPts, pingP) : null
  // meters
  const wob = A.reduced ? 0.4 : 0.42 + 0.18 * Math.sin(t * 3.1) + 0.08 * Math.sin(t * 7.3)
  const capO = b === 3 ? A.p('caps', 0.4) : b > 3 && b < 8 ? 1 : 0
  const vMeterO = b === 3 ? A.p('vary', 0.4) : b > 3 && b < 8 ? 1 : b === 8 ? 1 - A.p('ten', 0.4) : 0
  const vV = capO > 0.5 ? Math.min(wob, 0.56) : wob
  const dMeterO = b === 5 ? A.p('steady', 0.4) : b === 6 || b === 7 ? 1 : b === 8 ? 1 - A.p('ten', 0.4) : 0
  const bothHi = b === 5 ? pulse(A, 'variable', 1.8) : 0
  // b5 encryption on the circuit
  const openO = b === 5 ? A.p('enc5', 0.4) * (1 - A.p('top5', 0.3)) : 0
  const lockO = b === 5 ? A.p('top5', 0.4, 0.2) : b === 6 ? 1 - A.p('locked', 0.4) : 0
  const thinTun = b === 5 ? A.p('vpn', 1.0, 0, easeInOut) : b === 6 ? 1 - A.p('road', 0.4) : 0
  // ----- overlays in map coordinates (phone: the whole layer moves with mapY; VPC things also with vpcY) -----
  const vpcOver = (
    <g transform={`translate(0 ${vpcY})`}>
      {vgwO < 1 && <rect x={S.vgw[0] - 18} y={S.vgw[1] - 15} width="36" height="30" rx="7" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 4" opacity={1 - vgwO} />}
      {/* phone: the security list's gate sits right of the private subnet's title (as in sg-lists) */}
      {P && <GateIcon x={372} y={S.gate[1]} o={vin} s={0.9} />}
      {/* desktop: Lab 10 tunnels only the private subnet */}
      {!P && labPriv > 0.001 && (
        <g opacity={labPriv}>
          <rect x={496} y={332} width="146" height="54" rx="8" fill={tint('var(--warning)', 18)} stroke="var(--warning)" strokeWidth="2" />
          <T19 x={506} y={354}>Lab:</T19>
          <T19 x={506} y={378}>private subnet</T19>
        </g>
      )}
      {/* «tables»: both subnets light up as their route tables get the line */}
      {b === 2 && [S.pub, S.priv].map((r, i) => <rect key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="12" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={pulse(A, 'tables', 1.6, i * 0.3)} />)}
      {labPriv > 0 && <rect x={S.priv[0]} y={S.priv[1]} width={S.priv[2]} height={S.priv[3]} rx="12" fill="var(--warning)" opacity={0.18 * labPriv * (b === 8 ? 1 - A.p('test', 0.4, 2.6) * 0.5 : 0.5)} />}
      <Pkt x={qPos[0]} y={qPos[1]} t="?" o={qO} c="var(--warning)" />
      {b === 8 && A.on('test', 2.4) && <Check x={G.dbChk[0]} y={G.dbChk[1]} s={P ? 1 : 0.8} o={A.p('test', 0.3, 2.4)} />}
    </g>
  )
  const mapOver = (
    <g>
      {/* b0: can they talk privately? two empty path slots */}
      {b === 0 && A.on('privately') && (
        <g opacity={A.p('privately', 0.4) * (1 - A.p('two', 0.4))}>
          <path d={P ? 'M 110 166 L 110 304' : 'M 214 345 L 456 345'} stroke="var(--text-primary)" strokeWidth="3" strokeDasharray="3 7" strokeLinecap="round" />
          <Qmark x={P ? 110 : 330} y={P ? 236 : 345} s={0.7} />
        </g>
      )}
      <path d={dOf(G.tun)} fill="none" stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="8 7" opacity={slotsO} />
      {lowSlotO > 0.001 && <path d={dOf(P && b === 3 ? G.dx.slice(1) : G.dx)} fill="none" stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="8 7" opacity={lowSlotO * (1 - (b === 4 ? 1 : 0))} />}
      {/* the shared internet's other traffic */}
      {stream(sharedPts, 'shared', 6, shared, 0.35)}
      {/* Direct Connect: the private circuit (a road in b5b) */}
      {dxP > 0.001 && (
        <g opacity={dxO} data-obj="direct connect">
          {road > 0.001 && <path d={dOf(G.dx)} fill="none" stroke="var(--text-secondary)" strokeWidth={6 + 16 * road} strokeLinejoin="round" opacity="0.55" />}
          {b === 6 && A.on('separate') && <path d={dOf(G.dx)} fill="none" stroke="var(--warning)" strokeWidth="30" strokeLinejoin="round" opacity={0.25 * A.p('separate', 0.4)} />}
          <path d={dOf(partial(G.dx, dxP))} fill="none" stroke="var(--text-primary)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
          {road > 0.001 && <path d={dOf(G.dx)} fill="none" stroke="var(--background)" strokeWidth="2" strokeDasharray="8 8" opacity={road} />}
          <Tube pts={G.dx} p={thinTun} w={12} o={0.9} />
          {b === 6 && A.on('clear') && <Icon kind="car" x={along(G.dx, carP)[0]} y={along(G.dx, carP)[1]} />}
        </g>
      )}
      {boxO > 0.001 && (
        <g opacity={boxO * dxO * (b === 8 && P ? 1 - A.p('ten', 0.4) : 1)} data-obj="carrier">
          <rect x={G.box[0] - G.box[2] / 2} y={G.box[1] - G.box[3] / 2} width={G.box[2]} height={G.box[3]} rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          {P
            ? <><T x={G.box[0]} y={G.box[1] - 5} w={800}>Carrier</T><T x={G.box[0]} y={G.box[1] + 17} w={700} o={A.p('telecom', 0.4)}>a telecom</T></>
            : <><T x={G.box[0]} y={G.box[1] - 5} w={800}>Carrier or shared</T><T x={G.box[0]} y={G.box[1] + 17} w={800}>data center</T></>}
        </g>
      )}
      {!P && boxO > 0 && <T x={G.box[0]} y={508} w={700} o={A.p('telecom', 0.4) * dxO}>telecom company</T>}
      {/* the VPN tunnel */}
      <Tube pts={G.tun} p={tunP} dash={backup > 0.5 ? '10 8' : undefined} glow={tunGlow} />
      {b === 1 && A.on('encrypted') && <Icon kind="lock" x={P ? 252 : 348} y={P ? 121 : 225} o={A.p('encrypted', 0.4)} />}
      {b > 1 && <Icon kind="lock" x={P ? 252 : 348} y={P ? 121 : 225} o={1 - backup * 0.5} />}
      {locked && (
        <g opacity={lockedO}>
          <rect x={locked[0] - 16} y={locked[1] - 12} width="32" height="24" rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <Icon kind="lock" x={locked[0]} y={locked[1] - 1} />
        </g>
      )}
      {stream(G.tun, 'lookups', 5, lookups, 0.3)}
      {/* b5b bus and car */}
      {b === 6 && A.on('valuables') && (
        <g>
          {A.on('bus') && <Icon kind="bus" x={busPos[0]} y={busPos[1]} o={A.p('bus', 0.3) * (1 - A.p('road', 0.4))} />}
          {A.on('traffic') && [[-34, -14], [32, 12], [-8, 30], [30, -24]].map(([dx, dy], i) => <Icon key={i} kind="car" x={busPos[0] + dx * A.p('traffic', 0.6, i * 0.12)} y={busPos[1] + dy * A.p('traffic', 0.6, i * 0.12)} o={A.p('traffic', 0.3, i * 0.12) * (1 - A.p('road', 0.4))} />)}
          <Icon kind="case" x={busPos[0]} y={busPos[1] - (A.on('bus') ? 20 : 0)} o={A.p('valuables', 0.4) * (1 - A.p('road', 0.4))} />
        </g>
      )}
      {/* meters */}
      <Meter x={G.vMeter[0]} y={G.vMeter[1]} v={vV} cap={capO} o={vMeterO * (b === 7 ? 1 - 0.6 * chooseP : 1)} hi={bothHi} />
      <Meter x={G.dMeter[0]} y={G.dMeter[1]} v={0.82} o={dMeterO * dxO} hi={Math.max(bothHi, pulse(A, 'constant', 1.4))} />
      <Icon kind="open" x={G.lock[0]} y={G.lock[1]} o={openO} />
      <Icon kind="lock" x={G.lock[0]} y={G.lock[1] + (b === 5 ? -24 * (1 - A.p('top5', 0.5, 0.2, backOut)) : 0)} o={lockO * dxO} />
      {/* ghost Records drifting to the cloud (b6) */}
      {ghosts.map((g, i) => <g key={i} opacity={0.4 * g.o}><Device type="server" x={mix(G.rec[0], P ? 380 : 320, g.p)} y={mix(G.rec[1], P ? 112 : 205, g.p) + i * 6} s={P ? 0.45 : 0.6} /></g>)}
      {/* the test ping */}
      {pingPos && <circle cx={pingPos[0]} cy={pingPos[1]} r="8" fill="var(--warning)" opacity={0.5 * (1 - A.p('test', 0.3, 2.5))} />}
      {recGlow > 0 && <circle cx={G.rec[0]} cy={G.rec[1]} r={P ? 26 : 34} fill="var(--warning)" opacity={0.3 * recGlow} />}
      {!A.reduced && b === 1 && <Ring x={G.r1[0]} y={G.r1[1]} s={A.since('router')} r={P ? 24 : 32} />}
      {vpcOver}
    </g>
  )
  // ----- the two fact cards (b3–b7): VPN above, Direct Connect below, over the dimmed VPC on desktop; side by side in
  // a strip over the VPC's lower part on phones. Row labels are shared, so matching rows line up -----
  const dxCardO = (b === 3 ? A.p('dedicated', 0.5) : b > 3 ? 1 : 0) * cardsO
  const FC = P
    ? { vpn: [130, 168], dx: [304, 210], y: 452, vpnH: 194, dxY: 452, dxH: 194, title: 476, dxTitle: 476, sub: [500, 522], rows: [552, 580, 608, 636], dxRows: [552, 580, 608, 636], lx: 26 }
    : { vpn: [490, 426], dx: [490, 426], y: 104, vpnH: 146, dxY: 262, dxH: 170, title: 130, dxTitle: 288, sub: [312], rows: [160, 186, 212, 238], dxRows: [340, 366, 392, 418], lx: 506, vx: 616 }
  const ROWS = ['Setup', 'Cost', 'Speed', 'Encrypted']
  const memo = A.p('memorize', 0.4)
  const vpnVals = [
    [typed('hours', A.p('afternoon', 0.5)), Math.max(pulse(A, 'afternoon', 1.4), pulse(A, 'aft6', 1.8))],
    [typed(P ? 'already paid' : 'line you already pay for', A.p('pay', 0.7)), pulse(A, 'nothing', 1.8)],
    [typed('varies', A.p('vary', 0.4)) + typed(P ? ', capped' : ', capped per tunnel', A.p('caps', 0.7)), Math.max(bothHi, pulse(A, 'caps', 1.6))],
    ['yes', 0],
  ]
  const dxVals = [
    [typed('weeks', A.p('weeks', 0.4)), pulse(A, 'weeks', 1.4)],
    [typed('$$$', A.p('costs', 0.3)), pulse(A, 'costs', 1.4)],
    [null, Math.max(bothHi, pulse(A, 'constant', 1.6))],
    [typed('not by default', A.p('enc5', 0.6)) + (P ? '' : typed(' · add a VPN', A.p('vpn', 0.6))), pulse(A, 'enc5', 1.8)],
  ]
  const speedDx = (x, y) => (
    <g>
      <T19 x={x} y={y} o={A.p('steady', 0.4)}>steady,</T19>
      <T19 x={x + 69} y={y} o={A.p('fifty', 0.4) * (1 - 0.45 * memo)}>{P ? '50M–100G+' : '50 Mbps–100 Gbps+'}</T19>
    </g>
  )
  const card = (key, cx, cw, cy, ch, o, glow, children) => o > 0.001 && (
    <g key={key} opacity={o} data-obj={key}>
      {glow > 0.001 && <rect x={cx - 5} y={cy - 5} width={cw + 10} height={ch + 10} rx="14" fill="var(--warning)" opacity={0.25 * glow} />}
      <rect x={cx} y={cy} width={cw} height={ch} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      {children}
    </g>
  )
  const rowGlow = (x, w, y, g) => g > 0.001 && <rect x={x} y={y - 19} width={w} height="26" rx="6" fill="var(--warning)" opacity={0.35 * g} />
  const vx = P ? null : FC.vx
  const facts = cardsO > 0.001 && (
    <g>
      {/* phone: a backdrop so the VPC's lower border doesn't run through the strip */}
      {P && <rect x={20} y={444} width={500} height={207} fill="var(--background)" opacity={0.97 * cardsO} />}
      {card('vpn facts', FC.vpn[0], FC.vpn[1], FC.y, FC.vpnH, cardsO, chooseP * (1 - backup), (
        <g>
          <T19 x={FC.vpn[0] + 12} y={FC.title} w={900}>{P ? 'VPN' : 'Site-to-site VPN'}</T19>
          {!P && b === 7 && <Pill x={FC.vpn[0] + FC.vpn[1] - 10} y={FC.title - 6} anchor="end" text="Dana's choice ✓" s={19} c="var(--success)" fill={tint('var(--success)', 14)} o={A.p('chooses', 0.4)} />}
          {P && b === 7 && (
            <g opacity={A.p('chooses', 0.4)}>
              <rect x={FC.vpn[0] + 6} y={484} width={FC.vpn[1] - 12} height="26" rx="13" fill={tint('var(--success)', 14)} stroke="var(--success)" strokeWidth="2" />
              <T19 x={FC.vpn[0] + FC.vpn[1] / 2} y={503} anchor="middle">Dana&apos;s choice ✓</T19>
            </g>
          )}
          {vpnVals.map(([v, g], i) => (
            <g key={i}>
              {rowGlow(P ? FC.vpn[0] + 4 : FC.vpn[0] + 6, P ? FC.vpn[1] - 8 : FC.vpn[1] - 12, FC.rows[i], g)}
              {!P && <T19 x={FC.lx} y={FC.rows[i]} w={700} fill="var(--text-secondary)">{ROWS[i]}</T19>}
              <T19 x={P ? FC.vpn[0] + 10 : vx} y={FC.rows[i]}>{v}</T19>
            </g>
          ))}
        </g>
      ))}
      {card('direct connect facts', FC.dx[0], FC.dx[1], FC.dxY, FC.dxH, dxCardO * (1 - 0.5 * chooseP), 0, (
        <g>
          <T19 x={FC.dx[0] + 12} y={FC.dxTitle} w={900} o={b === 3 || (b === 4 && !A.on('direct')) ? 1 : 0}>Dedicated circuit</T19>
          <T19 x={FC.dx[0] + 12} y={FC.dxTitle} w={900} o={b === 4 ? A.p('direct', 0.4) : b > 4 ? 1 : 0}>Direct Connect (AWS)</T19>
          {P
            ? <g>
              <g opacity={1 - (b === 7 ? A.p('backup', 0.3) : 0)}><T19 x={FC.dx[0] + 12} y={FC.sub[0]} w={700} fill="var(--text-secondary)" o={A.p('expressroute', 0.4)}>ExpressRoute /</T19><T19 x={FC.dx[0] + 12} y={FC.sub[1]} w={700} fill="var(--text-secondary)" o={A.p('interconnect', 0.4)}>Cloud Interconnect</T19></g>
              {b === 7 && <T19 x={FC.dx[0] + 12} y={FC.sub[0] + 6} o={A.p('backup', 0.4, 0.3)}>+ VPN as backup</T19>}
            </g>
            : <T19 x={FC.dx[0] + 12} y={FC.sub[0]} w={700} fill="var(--text-secondary)" o={A.p('expressroute', 0.4)}>{'ExpressRoute' + typed(' / Cloud Interconnect', A.p('interconnect', 0.6))}</T19>}
          {dxVals.map(([v, g], i) => (
            <g key={i}>
              {rowGlow(P ? FC.dx[0] + 4 : FC.dx[0] + 6, P ? FC.dx[1] - 8 : FC.dx[1] - 12, FC.dxRows[i], g)}
              {!P && <T19 x={FC.lx} y={FC.dxRows[i]} w={700} fill="var(--text-secondary)">{ROWS[i]}</T19>}
              {i === 2 ? speedDx(P ? FC.dx[0] + 10 : vx, FC.dxRows[i]) : <T19 x={P ? FC.dx[0] + 10 : vx} y={FC.dxRows[i]} fill={i === 3 ? 'var(--warning)' : undefined}>{v}</T19>}
            </g>
          ))}
        </g>
      ))}
      {/* phone: the shared row labels in the gutter left of the two cards */}
      {P && ROWS.map((r, i) => <T19 key={r} x={FC.lx} y={FC.rows[i]} w={700} fill="var(--text-secondary)" o={cardsO}>{r}</T19>)}
    </g>
  )
  // ----- labels and tags (desktop: the top band + spots beside the paths; phone: the right column beside the internet
  // and the left column under the clinic) -----
  const upO = slotsO + (b === 1 ? A.p('sitetosite', 0.4) : b > 1 ? 1 : 0)
  const upText = b === 0 || (b === 1 && !A.on('sitetosite')) ? 'through the internet' : 'Site-to-site VPN'
  const upFade = b === 1 ? (A.on('sitetosite') ? A.p('sitetosite', 0.3) : 1 - A.p('sitetosite', 0.2)) : 1
  // the lower slot is only a "?" until the second option is introduced (it isn't more private than the VPN)
  const dxLblText = b <= 2 ? '?' : b === 3 ? 'dedicated circuit (next)' : (b === 4 && !A.on('direct')) ? 'dedicated circuit (next)' : 'Direct Connect (AWS)'
  const dxLblO = (b <= 1 ? lowSlotO : b === 2 ? 0 : b === 3 ? A.p('dedicated', 0.4) : b === 4 ? (A.on('direct') ? A.p('direct', 0.4) : 1 - A.p('circuit', 0.3)) : 1) * (b === 8 && P ? 1 - A.p('exam', 0.4) : 1) * (b === 7 ? 1 - 0.6 * chooseP : 1) * (P ? 1 : dxDim)
  const tagsO = (k, end) => A.p(k, 0.4) * (end ? 1 - A.p(end, 0.4) : 1)
  const sz = 19
  const brk = b === 6 && (
    <g>
      <T19 x={P ? 36 : 226} y={P ? 392 : 336} o={tagsO('breaks')}>Where it breaks:</T19>
      <T19 x={P ? 36 : 226} y={P ? 416 : 360} o={tagsO('separate')}>{'separate' + typed(', not locked', A.p('locked', 0.5))}</T19>
      {P && <path d="M 100 374 L 136 302" stroke="var(--text-secondary)" strokeWidth="1.5" strokeDasharray="4 4" fill="none" opacity={tagsO('breaks')} />}
    </g>
  )
  const labels = P
    ? (
      <g>
        {/* right part */}
        {/* the slot's longer pre-name label sits a little left (no pipe is drawn yet) to stay inside the frame */}
        <T19 x={upText === 'through the internet' ? 330 : R.x} y={R.r[0]} o={upO * upFade * (b === 8 ? 1 - A.p('exam', 0.4) : 1)}>{upText}</T19>
        {b === 1 && <Pill x={R.x + 32} y={R.r[1] + 2} text="1.2" s={sz} c="var(--text-primary)" o={tagsO('last')} />}
        {b === 1 && <T19 x={R.x} y={R.r[3]} o={tagsO('clienttosite')}>client-to-site (3.5)</T19>}
        {rtO > 0.001 && (
          <g opacity={rtO}>
            <T19 x={R.x} y={R.r[1]}>Both subnets:</T19>
            <rect x={R.x - 6} y={R.r[1] + 7} width="160" height="48" rx="6" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" strokeDasharray="5 4" opacity={rtLine} />
            <T19 x={R.x} y={R.r[2]} w={700}>{rtNet(0)}</T19>
            <T19 x={R.x} y={R.r[3]} w={700}>{rtGo}</T19>
          </g>
        )}
        {b >= 4 && <T19 x={R.x} y={R.r[1]} o={dxLblO * (b === 4 ? A.p('direct', 0.4) : 1)}>Direct Connect</T19>}
        {b === 7 && <T19 x={270} y={432} anchor="middle" o={tagsO('lookups')}>a few hundred lookups / day</T19>}
        {b === 8 && A.on('exam') && (
          <g opacity={A.p('exam', 0.4)}>
            <rect x={330} y={116} width={184} height={154} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            <T19 x={340} y={138} w={900}>exam: what</T19>
            <T19 x={340} y={160} w={900}>each piece does</T19>
            {['isakmp policy', 'transform-set', 'crypto map', 'access-list 150'].map((l, i) => {
              const h = A.on('piece') ? bump(A.since('piece') - i * 0.6, 0.9) : 0
              return (
                <g key={l}>
                  {h > 0 && <rect x={334} y={170 + i * 24} width="176" height="22" rx="4" fill="var(--warning)" opacity={0.35 * h} />}
                  <T x={340} y={187 + i * 24} w={700} anchor="start" mono>{l}</T>
                </g>
              )
            })}
          </g>
        )}
        {/* left part */}
        <T19 x={32} y={196} w={700} o={b <= 1 ? lowSlotO : 0}>?</T19>
        {rtO > 0.001 && (
          <g opacity={rtO}>
            <T19 x={30} y={228}>R1:</T19>
            <T19 x={30} y={252} w={700}>{r1Net}</T19>
            <T19 x={30} y={276} w={700}>{r1Go}</T19>
          </g>
        )}
        {b === 4 && <T19 x={28} y={314} o={tagsO('never')}>no internet</T19>}
        {brk}
        {b === 8 && (
          <g>
            <g opacity={tagsO('private')}><T19 x={28} y={182}>Lab:</T19><T19 x={28} y={203} w={700}>private subnet</T19></g>
            <g opacity={tagsO('access')}>
              <path d="M 174 220 L 168 126" stroke="var(--warning)" strokeWidth="2" strokeDasharray="5 4" fill="none" />
              <rect x={20} y={214} width="156" height="48" rx="8" fill={tint('var(--warning)', 18)} stroke="var(--warning)" strokeWidth="2" />
              <T19 x={30} y={234}>Lab:</T19>
              <T19 x={30} y={256}>access list 150</T19>
            </g>
            {/* beside the pipe until the command card takes that spot */}
            <g opacity={tagsO('hardest', 'exam')}><T19 x={R.x} y={R.r[2]}>~70 min ·</T19><T19 x={R.x} y={R.r[3]} w={700}>hardest so far</T19></g>
            <T19 x={214} y={306} o={tagsO('cr7')}>Lab: CloudGW</T19>
          </g>
        )}
        {facts}
        {b === 8 && <Pill x={270} y={640} text="Lab 10 · A Private Line to the Cloud" s={sz} c="var(--text-primary)" fill={tint('var(--accent-blue)', 18)} o={tagsO('ten')} />}
      </g>
    )
    : (
      <g>
        {/* row 1: the path name (gives the top band to the lab header in b7) */}
        <T x={330} y={R.r[0]} w={800} o={upO * upFade * (b === 8 ? 1 - A.p('ten', 0.4) : 1)}>{upText}</T>
        {b === 1 && <Pill x={436} y={R.r[0]} text="1.2" s={sz} c="var(--text-primary)" o={tagsO('last')} />}
        {b === 1 && <g opacity={tagsO('clienttosite', '#3')}><Icon kind="laptop" x={46} y={R.r[2] - 6} /><T19 x={64} y={R.r[2]}>client-to-site (3.5)</T19></g>}
        {/* the lower path's name */}
        <T x={300} y={426} w={800} o={dxLblO}>{dxLblText}</T>
        {b === 4 && <T19 x={196} y={398} o={tagsO('never', '#5')}>no internet</T19>}
        {brk}
        {b === 7 && <T x={320} y={344} w={800} o={tagsO('lookups', 'chooses')}>a few hundred / day</T>}
        {b === 7 && <T19 x={214} y={304} o={tagsO('backup')}>backup</T19>}
        {b === 8 && <T x={420} y={354} w={800} anchor="end" o={tagsO('cr7')}>Lab: CloudGW</T>}
        {/* both subnets' route tables (one card above the VPC) */}
        {rtO > 0.001 && (
          <g opacity={rtO}>
            <T19 x={476} y={52}>Route tables:</T19>
            <rect x={600} y={33} width="300" height="27" rx="6" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" strokeDasharray="5 4" opacity={rtLine} />
            <T19 x={608} y={52} w={700}>{rtNet(0) + (A.on('goes') ? ' ' : '') + rtGo}</T19>
          </g>
        )}
        {/* R1's route; in b7 the lab's access list takes over, in the top band with a leader to R1 */}
        {rtO > 0.001 && (
          <g opacity={rtO * (1 - labAcl)}>
            <T19 x={34} y={192}>{'R1: ' + r1Net}</T19>
            <T19 x={34} y={216} w={700}>{r1Go}</T19>
          </g>
        )}
        {labAcl > 0.001 && (
          <g opacity={labAcl}>
            <path d="M 44 162 L 100 290" stroke="var(--warning)" strokeWidth="2" strokeDasharray="5 4" fill="none" />
            <rect x={28} y={114} width="172" height="48" rx="8" fill={tint('var(--warning)', 18)} stroke="var(--warning)" strokeWidth="2" />
            <T19 x={40} y={134}>Lab:</T19>
            <T19 x={40} y={156}>access list 150</T19>
          </g>
        )}
        {b === 8 && <TagPill x={34} y={50} w={348} text="Lab 10 · A Private Line to the Cloud" fill={tint('var(--accent-blue)', 18)} o={tagsO('ten')} />}
        {b === 8 && <TagPill x={34} y={86} w={204} text="advanced · ~70 min" o={tagsO('hardest')} />}
        {facts}
        {/* the command card in the bottom band between the clinic and the VPC (≥16 clear of the tunnel and the VPN
            gateway), over the faded Direct Connect road */}
        {b === 8 && A.on('exam') && (
          <g opacity={A.p('exam', 0.4)} data-obj="command card">
            <rect x={216} y={396} width="210" height="118" rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            <T19 x={228} y={416} w={900} o={1 - A.p('english', 0.3)}>Exam: their jobs</T19>
            <T19 x={228} y={416} w={900} fill="var(--success)" o={A.p('english', 0.3, 0.3)}>✓ lab explains each</T19>
            {['isakmp policy 10', 'transform-set', 'crypto map', 'access-list 150'].map((l, i) => {
              const h = A.on('piece') ? bump(A.since('piece') - i * 0.6, 0.9) : 0
              return (
                <g key={l}>
                  {h > 0 && <rect x={222} y={426 + i * 21} width="198" height="20" rx="4" fill="var(--warning)" opacity={0.35 * h} />}
                  <T x={228} y={441 + i * 21} w={700} anchor="start" mono>{l}</T>
                </g>
              )
            })}
          </g>
        )}
      </g>
    )
  return (
    <g>
      <g transform={`translate(0 ${mapY})`}>
                <VpcMap P={P} t={t} reduced={A.reduced} o={o} hi={hi} lbl={lbl} shiftY={vpcY} shiftPart="vpc" mapChildren={mapOver} />
      </g>
      {labels}
    </g>
  )
}

registerAnims({ 'sg-list': SgList, 'vpn-dx': VpnDx })
