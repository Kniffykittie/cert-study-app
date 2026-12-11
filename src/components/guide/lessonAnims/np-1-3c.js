'use client'
// Chapter 1.3 (cloud concepts) video scenes, part c: `vpc-build` (scene 10 · vpc) and `nat-gw` (scene 11 · gateways).
// Source of truth: docs/video-plans/network-plus-1-3.md (APPROVED v3). Every map drawing goes through VpcMap / vpcSlots
// (np-1-3.js), so the network is identical in every scene. vpc's last frame IS the gateways set (`baseSet`: VpcMap +
// customer + the empty NAT slot + the database's lock), which is why gateways enters with a true cut.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Appl, Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { VpcMap, vpcSlots, OutPill } from '@/components/guide/lessonAnims/np-1-3'

const { Txt, Device, Pill, Check, Arrow, XBadge, Qmark, Firewall, tint, clamp, mix, bump, typed, along } = KIT
const lin = x => x

// ---------- small shared pieces ----------

const ptsStr = pts => pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')

// the first `p` (0..1) of a polyline, for paths that draw themselves
function partial(pts, p) {
  const lens = []
  let total = 0
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); lens.push(d); total += d }
  let dist = clamp(p) * total
  const out = [pts[0]]
  for (let i = 0; i < lens.length; i++) {
    if (dist >= lens[i]) { out.push(pts[i + 1]); dist -= lens[i]; continue }
    const k = lens[i] ? dist / lens[i] : 1
    out.push([mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)])
    break
  }
  return out
}

// where a packet is on a chain of paths, each with its own progress (the first unfinished one moves)
function onChain(paths, ps) {
  for (let i = 0; i < paths.length; i++) if (ps[i] < 1) return along(paths[i], ps[i])
  const last = paths[paths.length - 1]
  return last[last.length - 1]
}

function Dot({ pos, o = 1, c = 'var(--warning)' }) {
  if (o <= 0.001 || !pos) return null
  return <circle cx={pos[0]} cy={pos[1]} r="8" fill={c} stroke="var(--text-primary)" strokeWidth="2" opacity={o} data-obj="packet" />
}

// a short two-headed arrow (the internet gateway: both directions)
function DoubleArrow({ x1, y1, x2, y2, c = 'var(--text-primary)' }) {
  const a = Math.atan2(y2 - y1, x2 - x1), ca = Math.cos(a), sa = Math.sin(a)
  const head = (x, y, d) => `M ${x} ${y} L ${x - d * 9 * ca - 6 * sa} ${y - d * 9 * sa + 6 * ca} L ${x - d * 9 * ca + 6 * sa} ${y - d * 9 * sa - 6 * ca} Z`
  return (
    <g>
      <line x1={x1 + 7 * ca} y1={y1 + 7 * sa} x2={x2 - 7 * ca} y2={y2 - 7 * sa} stroke={c} strokeWidth="3" strokeLinecap="round" />
      <path d={head(x2, y2, 1)} fill={c} />
      <path d={head(x1, y1, -1)} fill={c} />
    </g>
  )
}

// Phone: the NAT gateway sits 20 units right of VpcMap's slot in these two scenes so the web server's address
// (x 280–394) has clear space before it; the gateways comparison card covers the map before sg-lists takes over.
const natXY = (P, S) => (P ? [S.nat[0] + 20, S.nat[1]] : S.nat)

// the empty, dashed NAT gateway slot (vpc b6 onwards, gateways until «fix»): the Appl box's size, no glyph
function EmptySlot({ S, P, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  const [x, y] = natXY(P, S), w = 76 * S.s, h = 52 * S.s
  return (
    <g opacity={o} data-obj="nat slot">
      {glow > 0 && <rect x={x - w / 2 - 8} y={y - h / 2 - 8} width={w + 16} height={h + 16} rx="14" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8 * S.s} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="6 5" />
    </g>
  )
}

function lockPos(P) { return P ? [448, 392] : [737, 344] }
function DbLock({ P, o = 1, glint = 0 }) {
  if (o <= 0.001) return null
  const [x, y] = lockPos(P)
  return (
    <g opacity={o} data-obj="database lock">
      {glint > 0 && <circle cx={x} cy={y + 2} r="16" fill="var(--warning)" opacity={0.45 * glint} />}
      <g transform={`translate(${x} ${y}) scale(${P ? 0.6 : 0.7})`}><Glyph kind="lock" c="var(--text-primary)" /></g>
    </g>
  )
}

function Person({ P, S, who, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  const [x, y] = S.entry[who]
  return <Device type="pc" x={x} y={y} s={P ? 0.7 : 0.8} label={who === 'customer' ? 'Customer' : 'Attacker'} fs={19} labelSide={P ? 'right' : undefined} o={o} glow={glow} />
}

// The set both scenes share at their boundary: the gateways scene's first frame and vpc's last frame (the cut).
// mo/sub dim the map (gateways b9 / phone b2–b6); the rest are the overlays that are part of the set.
function baseSet({ P, S, t, reduced, o = {}, lbl = {}, hi = {}, emptyO = 1, emptyGlow = 0, lockO = 1, lockGlint = 0, custO = 1, custGlow = 0 }) {
  return (
    <g>
      <VpcMap P={P} t={t} reduced={reduced} o={o} lbl={lbl} hi={hi} />
      <EmptySlot S={S} P={P} o={emptyO} glow={emptyGlow} />
      <DbLock P={P} o={lockO} glint={lockGlint} />
      <Person P={P} S={S} who="customer" o={custO} glow={custGlow} />
    </g>
  )
}
const SET_O = { cloud: 1, update: 1, vpc: 1, igw: 1, pub: 1, lb: 1, web: 1, priv: 1, db: 1 }
const SET_LBL = { update: 1, igw: 0, lb: 1, web: 1, webAddr: 1, db: 1, dbAddr: 1 }

// a rounded box with a short title line and rows (route tables, the translation table)
function Frame({ x, y, w, h, o = 1, fill = tint('var(--text-secondary)', 8), stroke = 'var(--text-secondary)', children, obj }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj={obj}>
      <rect x={x} y={y} width={w} height={h} rx="10" fill={fill} stroke={stroke} strokeWidth="2" />
      {children}
    </g>
  )
}

// The packet card. Desktop: one mono line in the free area (a leader links it to the moving dot). Phone: two lines.
// hl = [from, to] character range of `val` to highlight (a port), oldVal = the value being struck out and faded.
function Card({ P, x, y, w, lab, val, o = 1, glow = 0, oldVal, oldO = 0, strike = 0, hl, hlO = 0, hlC = 'var(--warning)', note, noteO = 0 }) {
  if (o <= 0.001) return null
  const fs = P ? 19 : 20, cw = fs * 0.6
  const h = P ? 52 : 40
  const x0 = x - w / 2
  const vx = P ? x0 + 12 : x0 + 16 + (lab.length + 1) * cw
  const vy = P ? y + 18 : y + 7
  const ly = P ? y - 5 : y + 7
  return (
    <g opacity={o} data-obj="packet card">
      {glow > 0 && <rect x={x0 - 7} y={y - h / 2 - 7} width={w + 14} height={h + 14} rx="14" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x={x0} y={y - h / 2} width={w} height={h} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <Txt x={P ? x0 + 12 : x0 + 16} y={ly} s={fs} w={700} mono anchor="start" fill="var(--text-secondary)">{lab}</Txt>
      {note && noteO > 0.001 && <Txt x={x0 + w - 12} y={ly} s={19} w={800} anchor="end" o={noteO}>{note}</Txt>}
      {hl && hlO > 0.001 && <rect x={vx + hl[0] * cw - 2} y={vy - fs * 0.85} width={(hl[1] - hl[0]) * cw + 4} height={fs * 1.15} rx="4" fill={tint(hlC, 40)} opacity={hlO} />}
      {oldVal && oldO > 0.001 && (
        <g opacity={oldO}>
          <Txt x={vx} y={vy} s={fs} w={700} mono anchor="start">{oldVal}</Txt>
          {strike > 0 && <line x1={vx} y1={vy - fs * 0.3} x2={vx + oldVal.length * cw * strike} y2={vy - fs * 0.3} stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />}
        </g>
      )}
      {val && <Txt x={vx} y={vy} s={fs} w={700} mono anchor="start">{val}</Txt>}
    </g>
  )
}

// The packet itself in the NAT walkthrough (gateways b5–b8): a narrow three-row chip (From/To · address · :port) that
// travels on the map and is rewritten where it stands. old = { ip, port } being struck out; hl = highlight the port row.
const CHIP_W = 156, CHIP_H = 76
function PktChip({ x, y, lab, labAlt, altO = 0, ip, port, o = 1, glow = 0, old, oldO = 0, strike = 0, hlO = 0, hlC = 'var(--warning)' }) {
  if (o <= 0.001) return null
  const x0 = x - CHIP_W / 2, tx = x0 + 12, cw = 19 * 0.6
  const row = (text, yy, k) => <Txt key={k} x={tx} y={yy} s={19} w={700} mono anchor="start">{text}</Txt>
  return (
    <g opacity={o} data-obj="packet">
      {glow > 0.001 && <rect x={x0 - 7} y={y - CHIP_H / 2 - 7} width={CHIP_W + 14} height={CHIP_H + 14} rx="14" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x={x0} y={y - CHIP_H / 2} width={CHIP_W} height={CHIP_H} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <Txt x={tx} y={y - 15} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={1 - altO}>{lab}</Txt>
      {labAlt && altO > 0.001 && <Txt x={tx} y={y - 15} s={19} w={800} anchor="start" fill="var(--warning)" o={altO}>{labAlt}</Txt>}
      {hlO > 0.001 && <rect x={tx - 3} y={y + 12} width={(port.length) * cw + 6} height={22} rx="4" fill={tint(hlC, 40)} opacity={hlO} />}
      {old && oldO > 0.001 && (
        <g opacity={oldO}>
          {row(old.ip, y + 7, 'oi')}{row(old.port, y + 29, 'op')}
          {strike > 0 && [[old.ip, y + 1], [old.port, y + 23]].map(([s, yy], i) => <line key={i} x1={tx} y1={yy} x2={tx + s.length * cw * strike} y2={yy} stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />)}
        </g>
      )}
      {row(ip, y + 7, 'ip')}{row(port, y + 29, 'pt')}
    </g>
  )
}

function Router({ x, y, s = 0.6, o = 1 }) {
  if (o <= 0.001) return null
  return <Device type="router" x={x} y={y} s={s} o={o} />
}

// ======================================================================================================
// 10 · vpc — `vpc-build`: the VPC is built at its VpcMap slot; the left area (desktop) / bottom band (phone) is a
// workbench. b8 «where» clears the workbench and brings in the gateways set; b9's overlays fade before the pin.
// ======================================================================================================

const V = { b0: 0, b1: 1, b1b: 2, b2: 3, b2b: 4, b3: 5, b4: 6, b5: 7, b6: 8, b7: 9, b8: 10, b9: 11 }

// the fence as a path, with an optional gap in its left side (b1b «quietly»)
function fencePath(x, y, w, h, r, gc, gh) {
  const ga = gc - gh / 2, gb = gc + gh / 2
  return `M ${x} ${gb} L ${x} ${y + h - r} Q ${x} ${y + h} ${x + r} ${y + h} L ${x + w - r} ${y + h} Q ${x + w} ${y + h} ${x + w} ${y + h - r} ` +
    `L ${x + w} ${y + r} Q ${x + w} ${y} ${x + w - r} ${y} L ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} L ${x} ${ga}`
}

function Shield({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="rules shield">
      <path d="M 0 -15 L 13 -10 L 13 1 Q 13 11 0 16 Q -13 11 -13 1 L -13 -10 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <path d="M -5 1 L -1 5 L 6 -4" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  )
}

function FenceIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" data-obj="real fence">
      {[-18, 0, 18].map(dx => <line key={dx} x1={x + dx} y1={y - 14} x2={x + dx} y2={y + 14} />)}
      {[-6, 6].map(dy => <line key={dy} x1={x - 24} y1={y + dy} x2={x + 24} y2={y + dy} />)}
    </g>
  )
}

function RoadSign({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="road sign">
      <line x1={x} y1={y - 2} x2={x} y2={y + 12} stroke="var(--text-primary)" strokeWidth="2.5" />
      <path d={`M ${x - 14} ${y - 15} L ${x + 8} ${y - 15} L ${x + 15} ${y - 8.5} L ${x + 8} ${y - 2} L ${x - 14} ${y - 2} Z`} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
    </g>
  )
}

function Tenants({ blocks, o = 1, pulse = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="other tenants">
      {blocks.map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx="6" fill={tint('var(--text-secondary)', 14 + 14 * pulse)} stroke="var(--text-secondary)" strokeWidth="1.5" opacity="0.8" />
          <line x1={x + 10} y1={y + h * 0.38} x2={x + w - 10} y2={y + h * 0.38} stroke="var(--text-secondary)" strokeWidth="2" opacity="0.6" />
          <line x1={x + 10} y1={y + h * 0.66} x2={x + w - 10} y2={y + h * 0.66} stroke="var(--text-secondary)" strokeWidth="2" opacity="0.6" />
        </g>
      ))}
    </g>
  )
}

// the four-decision checklist chips: 0 hidden … states from cues
function Checklist({ P, A, o }) {
  if (o <= 0.001) return null
  const names = [['1', 'Range'], ['2', 'Subnets'], ['3', 'Routes'], ['4', 'Rules']]
  const ws = [88, 108, 98, 88]
  const gap = 6
  const total = ws.reduce((a, w) => a + w, 0) + gap * 3
  const x0 = P ? 270 - total / 2 : 38
  const y = P ? 506 : 90
  const act = [
    A.p('first', 0.3) * (1 - A.p('second', 0.3)),
    A.p('second', 0.3) * (1 - A.p('third', 0.3)),
    A.p('third', 0.3),
    0,
  ]
  const done = [A.p('second', 0.3), A.p('third', 0.3), 0, 0]
  const outl = [0, 0, 0, A.p('fourth', 0.3)]
  const pulse = [0, 0, bump(A.since('secret'), 1.0), bump(A.since('fourth'), 0.8)]
  let x = x0
  return (
    <g opacity={o} data-obj="checklist">
      {names.map(([n, name], i) => {
        const cx = x + ws[i] / 2
        const wi = ws[i]
        x += wi + gap
        const blue = Math.max(act[i], outl[i])
        return (
          <g key={n} transform={`translate(${cx} ${y}) scale(${1 + 0.08 * pulse[i]}) translate(${-cx} ${-y})`}>
            <rect x={cx - wi / 2} y={y - 16} width={wi} height={32} rx="16" fill="var(--surface)" stroke={blue > 0.5 ? 'var(--accent-blue)' : 'var(--text-secondary)'} strokeWidth={2 + 1.5 * blue} />
            {act[i] > 0.001 && <rect x={cx - wi / 2} y={y - 16} width={wi} height={32} rx="16" fill={tint('var(--accent-blue)', 30)} opacity={act[i]} />}
            <Txt x={cx} y={y + 7} s={19} w={800}>{`${done[i] > 0.5 ? '✓' : n} ${name}`}</Txt>
          </g>
        )
      })}
    </g>
  )
}

function RulerBox({ x, y, w, h, val, locked = 0 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="7" fill={locked > 0.001 ? tint('var(--text-secondary)', 12 + 30 * locked) : 'var(--surface)'} stroke="var(--text-primary)" strokeWidth={2 + locked} />
      <Txt x={x + w / 2} y={y + h / 2 + 8} s={22} w={900} mono>{val}</Txt>
    </g>
  )
}

function VpcBuild({ A, P }) {
  const S = vpcSlots(P)
  const b = A.b, t = A.t, R = A.reduced
  const [vx, vy, vw, vh] = S.vpc
  const where = A.p('where', 0.7)
  const wb = 1 - where
  const four = A.p('four', 0.5)
  const second = A.p('second', 0.4)
  const table = A.p('table', 0.5)
  const fs = 19

  // ---- the provider's cloud and the other tenants (set from frame 1) ----
  const tenPulse = bump(A.since('thousands'), 1.2)
  const tenDim = 1 - 0.5 * A.p('nobody', 0.6)
  const outerBlocks = P
    ? Array.from({ length: 6 }, (_, i) => [292 + 37 * i, 152, 30, 24])
    : Array.from({ length: 12 }, (_, i) => [44 + 100 * (i % 4), 352 + 50 * Math.floor(i / 4), 84, 40])
  const innerBlocks = P
    ? Array.from({ length: 16 }, (_, i) => [40 + 118 * (i % 4), 206 + 66 * Math.floor(i / 4), 100, 50])
    : Array.from({ length: 16 }, (_, i) => [482 + 108 * (i % 4), 92 + 100 * Math.floor(i / 4), 92, 80])
  const outerO = (1 - four) * tenDim
  const innerO = Math.max(0.85 * (1 - A.p('own', 0.7)), b === V.b1 ? 0.6 * bump(A.since('shared'), 1.4) : 0)

  // ---- the fence (the VPC's edge): solid → thick → dashed "software wall"; replaced by VpcMap's VPC at «where» ----
  const fenceO = A.p('own', 0.8) * wb
  const sw = 3 + 3 * A.p('isolated', 0.5) - 2 * A.p('software', 0.5)
  const dashP = A.p('software', 0.6)
  const wallGlow = b === V.b1b ? bump(A.since('walls'), 1.8) : 0
  const gapH = b === V.b1b ? 56 * bump(A.since('quietly'), 2.4) : 0
  const gapC = P ? 335 : 285
  const handlesO = A.p('define', 0.4) * (1 - A.p('software', 0.4))
  const vpcSwap = where >= 1
  const mySolidO = vpcSwap ? 0 : where

  // ---- VPC label: mine until «where» has finished (then VpcMap's, same text and place) ----
  const labelText = typed('VPC 10.20.0.0/16', A.p('range', 1.0, 0.2, lin))
  const labelGlow = b === V.b2b ? bump(A.since('notice'), 1.8) : 0
  const slashHl = A.p('slash', 0.3) * (1 - A.p('runs', 0.4))
  const lx = P ? 290 : 480, ly = P ? 212 : 92

  // ---- the VpcMap set as it builds ----
  const pubO = A.p('pub3', 0.6), privO = A.p('priv3', 0.6)
  const igwO = A.p('gateway', 0.5)
  const doorS = b === V.b5 ? A.since('door') : -1
  const doorSwing = bump(doorS, 1.2)
  const igwHi = Math.max(b === V.b5 ? bump(A.since('gateway'), 1.2) + doorSwing : 0, b === V.b6 ? bump(A.since('next'), 1.4) : 0)
  const cloudO = Math.max(b === V.b2b ? A.p('carry', 0.6) : b === V.b3 ? 1 - A.p('#5', 0.5) : 0, where)
  const lbP = A.p('load', 0.6, 0, backOut), webP = A.p('web', 0.6, 0, backOut), dbP = A.p('database', 0.6, 0, backOut)
  const dropping = b === V.b8
  const baseO = {
    cloud: cloudO, update: where, vpc: vpcSwap ? 1 : 0, igw: igwO, pub: pubO, priv: privO,
    lb: dropping ? 0 : (b > V.b8 ? 1 : 0), web: dropping ? 0 : (b > V.b8 ? 1 : 0), db: dropping ? 0 : (b > V.b8 ? 1 : 0),
  }
  const baseLbl = { ...SET_LBL, update: where, lb: baseO.lb, web: baseO.web, webAddr: baseO.web, db: baseO.db, dbAddr: baseO.db }
  const emptyO = A.p('nat', 0.5)
  const emptyGlow = b === V.b6 ? bump(A.since('nat'), 1.4) + bump(A.since('next'), 1.4) : 0
  const lockO = A.p('database', 0.5, 0.3)
  const lockGlint = b === V.b8 ? bump(A.since('never'), 1.2) : 0

  // ---- b0/b1/b1b texts ----
  const titleO = A.p('vpc', 0.5) * (1 - A.p('range', 0.4))
  const bangO = A.p('careful', 0.4, 0, backOut) * (1 - A.p('range', 0.4))
  const vnetO = A.p('vnet', 0.4) * (1 - A.p('range', 0.4))
  const notO = A.p('not', 0.4, 0, backOut) * (1 - A.p('range', 0.4))
  const parkO = A.p('park', 0.4) * (P ? 1 - A.p('range', 0.4) : 1 - A.p('four', 0.25))
  const othersO = A.p('thousands', 0.4) * (1 - four) * tenDim * (1 - A.p('breaks', 0.4))
  const shieldO = A.p('rules', 0.4, 0, backOut) * (1 - four)
  const qTagO = 0.6 * A.p('addresses', 0.4) * (1 - A.p('range', 0.2))
  const roadsO = A.p('roads', 0.6) * (1 - four)
  const areasO = 0.6 * A.p('areas', 0.6) * (1 - four)
  const signO = A.p('signs', 0.4, 0, backOut) * (1 - four)
  const breaksO = A.p('breaks', 0.4) * (1 - four)
  const realO = A.p('visible', 0.4) * (1 - four)
  const plotO = A.p('plot', 0.4, 0, backOut) * (1 - four)
  const swTagO = A.p('software', 0.5) * (1 - A.p('areas', 0.4))

  // ---- b2 workbench: checklist, ruler, range ----
  const stripO = A.p('four', 0.4, 0.25) * (P ? 1 - table : wb)
  const rulerO = A.p('ruler', 0.5) * (1 - table)
  const lock2 = A.p('fixes', 0.5)
  const lock3 = A.p('three', 0.5)
  const capO = A.p('fixed', 0.4) * (1 - table)
  // the typed range line steps aside once the VPC ruler has drawn the same range
  const rangeO = (1 - second) * (1 - A.p('way', 0.4, 1.8))
  const r1 = typed('10.20.0.0', A.p('runs', 0.8, 0, lin))
  const r2 = typed(' – 10.20.255.255', A.p('way', 1.2, 0, lin))
  const countO = A.p('sixtyfive', 0.4) * (1 - 0.55 * A.p('memorize', 0.4)) * (1 - second)
  const memoO = A.p('memorize', 0.4) * (1 - second)
  const bigO = A.p('big', 0.4, 0, backOut) * (1 - second)
  const c256O = lock3 * (1 - table)

  // ---- b2b ----
  const b2bOut = second
  const anyO = A.p('anything', 0.4) * (1 - b2bOut)
  const privOff = A.p('private', 0.2)
  const privTxt = A.p('private', 0.3, 0.2)
  const sevenO = A.p('seven', 0.4, 0, backOut) * (1 - b2bOut)
  const remO = A.p('remember', 0.4, 0, backOut) * (1 - b2bOut)
  const globeO = A.p('public', 0.4, 0, backOut) * (1 - b2bOut)
  const bounceS = b === V.b2b ? A.since('carry') : -1
  let bounce = null
  if (bounceS >= 0 && bounceS < 3.2) {
    const go = easeInOut(clamp(bounceS / 1.0)), back = easeInOut(clamp((bounceS - 1.3) / 1.0))
    const o = clamp(bounceS / 0.25) * (1 - clamp((bounceS - 2.5) / 0.5))
    bounce = P
      ? { x: 440, y: mix(mix(232, 160, go), 232, back), o }
      : { x: mix(mix(600, 512, go), 600, back), y: 236, o }
  }
  const xO = b === V.b2b ? A.p('carry', 0.3, 1.0) : 0

  // ---- b5–b7 route tables ----
  const pubTabO = table * (P ? 1 - A.p('routes', 0.4) : wb)
  const privTabO = A.p('ptab', 0.5) * (P ? 1 - A.p('routes', 0.4) : wb)
  const hdrO = A.p('destination', 0.4)
  const row1O = A.p('one', 0.3)
  const row2O = A.p('two', 0.3)
  const prow1 = A.p('same', 0.4), prow2 = A.p('nat', 0.4)
  const pinO = A.p('always', 0.4, 0, backOut)
  const elseO = A.p('else', 0.4)
  const neqO = A.p('difference', 0.5)
  const routeFlash = b === V.b7 ? bump(A.since('route'), 1.4) : 0
  const stayS = b === V.b5 ? A.since('stays') : -1
  const stayDot = stayS >= 0 && stayS < 2.6
    ? { pos: P ? [mix(mix(250, 34, easeInOut(clamp(stayS / 1.1))), 250, easeInOut(clamp((stayS - 1.2) / 1.1))), 300] : [mix(mix(700, 474, easeInOut(clamp(stayS / 1.1))), 700, easeInOut(clamp((stayS - 1.2) / 1.1))), 205], o: clamp(stayS / 0.2) * (1 - clamp((stayS - 2.2) / 0.4)) }
    : null

  // ---- b6/b7 overlays in the VPC ----
  const natTagO = A.p('nat', 0.4) * wb
  const oneWayO = A.p('only', 0.4) * wb
  const nextO = A.p('next', 0.4) * (1 - A.p('#9', 0.4))
  const neqMapO = A.p('next', 0.4) * (1 - A.p('difference', 0.4))
  const mixO = A.p('mix', 0.4, 0, backOut) * wb
  const ghostO = A.p('server', 0.5) * wb
  const condO = wb
  const conds = [['routes', 'Route to the internet gateway'], ['address', 'A public address'], ['allow', 'Rules allow it']]

  // ---- b9 lab strip (fades on the beat's last words) ----
  // the strip stays until the closing "public one", then clears before the exam pin
  const labOut = A.p('real', 0.4, 2.3)
  const labO = b === V.b9 ? A.p('eight', 0.5) * (1 - labOut) : 0
  const okO = b === V.b9 ? A.p('reached', 0.4, 0, backOut) * (1 - labOut) : 0
  const noO = b === V.b9 ? A.p('cant', 0.4, 0, backOut) * (1 - labOut) : 0

  // ---- layout ----
  const L = P ? {
    tableHdr: 506, pubTab: [24, 511, 492, 66], pubRows: [551, 573], pubTitle: 529, privTab: [24, 581, 492, 66], privRows: [621, 643], privTitle: 599,
    destX: 36, arrX: 292, tgtX: 308, elseX: 144, pin: [496, 545],
    conds: [524, 574, 624], condCheck: 494,
  } : {
    pubTab: [40, 118, 400, 150], pubTitle: 142, pubHdr: 172, pubRows: [204, 236], elseY: 258, privTab: [40, 278, 400, 126], privTitle: 302, privHdr: 330, privRows: [360, 390],
    destX: 56, arrX: 236, tgtX: 262, pin: [424, 198],
    conds: [431, 459, 487], condCheck: 0,
  }
  const rowDest = (y, text, o, k) => o > 0.001 && <Txt key={k} x={L.destX} y={y} s={fs} w={700} mono anchor="start" o={o}>{text}</Txt>
  const rowTgt = (y, text, o, k) => o > 0.001 && <g key={k} opacity={o}><Txt x={L.arrX} y={y} s={fs} w={800} anchor="middle" fill="var(--text-secondary)">→</Txt><Txt x={L.tgtX} y={y} s={fs} w={800} anchor="start">{text}</Txt></g>
  const tgtCell = y => <rect x={L.tgtX - 8} y={y - 20} width={P ? 210 : 182} height={28} rx="6" fill="none" stroke="var(--warning)" strokeWidth="3" />

  const tables = (
    <g>
      {!P && pubTabO > 0.001 && (
        <Frame x={L.pubTab[0]} y={L.pubTab[1]} w={L.pubTab[2]} h={L.pubTab[3]} o={pubTabO} obj="public route table">
          <Txt x={56} y={L.pubTitle} s={fs} w={800} anchor="start">Public route table</Txt>
          <g opacity={hdrO}>
            <Txt x={56} y={L.pubHdr} s={fs} w={700} anchor="start" fill="var(--text-secondary)">Destination</Txt>
            <Txt x={L.arrX} y={L.pubHdr} s={fs} w={800} fill="var(--text-secondary)">→</Txt>
            <Txt x={L.tgtX} y={L.pubHdr} s={fs} w={700} anchor="start" fill="var(--text-secondary)">Target</Txt>
          </g>
          {row1O > 0.001 && <rect x={48} y={L.pubRows[0] - 21} width={384} height={30} rx="6" fill={tint('var(--accent-blue)', 18)} opacity={row1O * (b === V.b5 ? 1 - A.p('two', 0.4) : 0)} />}
          {row2O > 0.001 && <rect x={48} y={L.pubRows[1] - 21} width={384} height={30} rx="6" fill={tint('var(--warning)', 30)} opacity={b === V.b5 ? row2O * (1 - A.p('door', 0.6, 1.2)) : routeFlash} />}
          {rowDest(L.pubRows[0], typed('10.20.0.0/16', A.p('ten', 0.8, 0, lin)), 1, 'pd1')}
          {rowTgt(L.pubRows[0], 'local', A.p('local', 0.4), 'pt1')}
          {pinO > 0.001 && <g opacity={pinO} transform={`translate(${L.pin[0]} ${L.pin[1]})`}><circle cy="-4" r="6" fill="var(--text-primary)" /><line x1="0" y1="0" x2="0" y2="10" stroke="var(--text-primary)" strokeWidth="2.5" /></g>}
          {rowDest(L.pubRows[1], typed('0.0.0.0/0', A.p('zero', 0.6, 0, lin)), 1, 'pd2')}
          {elseO > 0.001 && <Txt x={56} y={L.elseY} s={fs} w={600} anchor="start" fill="var(--text-secondary)" o={elseO}>= anything else</Txt>}
          {rowTgt(L.pubRows[1], typed('Internet gateway', A.p('gateway', 0.7, 0, lin)), A.p('gateway', 0.2), 'pt2')}
          {neqO > 0.001 && <g opacity={neqO}>{tgtCell(L.pubRows[1])}</g>}
        </Frame>
      )}
      {!P && privTabO > 0.001 && (
        <Frame x={L.privTab[0]} y={L.privTab[1]} w={L.privTab[2]} h={L.privTab[3]} o={privTabO} obj="private route table">
          <Txt x={56} y={L.privTitle} s={fs} w={800} anchor="start">Private route table</Txt>
          <Txt x={56} y={L.privHdr} s={fs} w={700} anchor="start" fill="var(--text-secondary)">Destination</Txt>
          <Txt x={L.arrX} y={L.privHdr} s={fs} w={800} fill="var(--text-secondary)">→</Txt>
          <Txt x={L.tgtX} y={L.privHdr} s={fs} w={700} anchor="start" fill="var(--text-secondary)">Target</Txt>
          {rowDest(L.privRows[0], '10.20.0.0/16', prow1, 'qd1')}
          {rowTgt(L.privRows[0], 'local', prow1, 'qt1')}
          {rowDest(L.privRows[1], '0.0.0.0/0', prow2, 'qd2')}
          {rowTgt(L.privRows[1], 'NAT gateway', prow2, 'qt2')}
          {neqO > 0.001 && <g opacity={neqO}>{tgtCell(L.privRows[1])}<Txt x={428} y={L.privTitle} s={19} w={900} anchor="end">≠ the difference</Txt></g>}
        </Frame>
      )}
      {P && (pubTabO > 0.001 || privTabO > 0.001) && (
        <g data-obj="route tables">
          <g opacity={pubTabO * hdrO}>
            <Txt x={36} y={L.tableHdr} s={fs} w={700} anchor="start" fill="var(--text-secondary)">Destination</Txt>
            <Txt x={L.tgtX} y={L.tableHdr} s={fs} w={700} anchor="start" fill="var(--text-secondary)">Target</Txt>
          </g>
          {pubTabO > 0.001 && (
            <g opacity={pubTabO}>
              <rect x={L.pubTab[0]} y={L.pubTab[1]} width={L.pubTab[2]} height={L.pubTab[3]} rx="8" fill={tint('var(--text-secondary)', 12)} />
              {row2O > 0.001 && <rect x={28} y={L.pubRows[1] - 18} width={484} height={24} rx="5" fill={tint('var(--warning)', 30)} opacity={b === V.b5 ? row2O * (1 - A.p('door', 0.6, 1.2)) : routeFlash} />}
              <Txt x={36} y={L.pubTitle} s={fs} w={800} anchor="start">Public route table</Txt>
              {rowDest(L.pubRows[0], typed('10.20.0.0/16', A.p('ten', 0.8, 0, lin)), 1, 'pd1')}
              {rowTgt(L.pubRows[0], 'local', A.p('local', 0.4), 'pt1')}
              {pinO > 0.001 && <g opacity={pinO} transform={`translate(${L.pin[0]} ${L.pin[1]})`}><circle cy="-4" r="6" fill="var(--text-primary)" /><line x1="0" y1="0" x2="0" y2="10" stroke="var(--text-primary)" strokeWidth="2.5" /></g>}
              {rowDest(L.pubRows[1], typed('0.0.0.0/0', A.p('zero', 0.6, 0, lin)), 1, 'pd2')}
              {elseO > 0.001 && <Txt x={L.elseX} y={L.pubRows[1]} s={fs} w={600} anchor="start" fill="var(--text-secondary)" o={elseO}>(anything else)</Txt>}
              {rowTgt(L.pubRows[1], typed('Internet gateway', A.p('gateway', 0.7, 0, lin)), A.p('gateway', 0.2), 'pt2')}
              {neqO > 0.001 && <g opacity={neqO}><rect x={L.tgtX - 6} y={L.pubRows[1] - 18} width={200} height={24} rx="5" fill="none" stroke="var(--warning)" strokeWidth="3" /></g>}
            </g>
          )}
          {privTabO > 0.001 && (
            <g opacity={privTabO}>
              <rect x={L.privTab[0]} y={L.privTab[1]} width={L.privTab[2]} height={L.privTab[3]} rx="8" fill={tint('var(--text-secondary)', 12)} />
              <Txt x={36} y={L.privTitle} s={fs} w={800} anchor="start">Private route table</Txt>
              {rowDest(L.privRows[0], '10.20.0.0/16', prow1, 'qd1')}
              {rowTgt(L.privRows[0], 'local', prow1, 'qt1')}
              {rowDest(L.privRows[1], '0.0.0.0/0', prow2, 'qd2')}
              {rowTgt(L.privRows[1], 'NAT gateway', prow2, 'qt2')}
              {neqO > 0.001 && <g opacity={neqO}><rect x={L.tgtX - 6} y={L.privRows[1] - 18} width={200} height={24} rx="5" fill="none" stroke="var(--warning)" strokeWidth="3" /><Txt x={L.privTab[0] + L.privTab[2] - 12} y={L.privTitle} s={19} w={900} anchor="end">≠ only difference</Txt></g>}
            </g>
          )}
        </g>
      )}
    </g>
  )

  // ruler + range + count (b2–b4)
  const RB = P ? { x: 24, step: 84, w: 70, y: 532, h: 36, lbl: [362, 558], cap: 592, range: 618, count: 644, memoX: 214 }
    : { x: 40, step: 72, w: 62, y: 306, h: 40, lbl: [338, 334], cap: 374, range: 406, count: 438, memoX: 232 }
  const capBig = P ? A.p('big', 0.3, 0.25) * (1 - A.p('second', 0.25)) : 0
  const capOff = P ? A.p('big', 0.2) * (1 - A.p('second', 0.3, 0.3)) : 0
  const ruler = rulerO > 0.001 && (
    <g opacity={rulerO} data-obj="address ruler">
      {['10', '20', lock3 > 0.5 ? '1' : 'x', 'x'].map((v, i) => (
        <g key={i}>
          <RulerBox x={RB.x + RB.step * i} y={RB.y} w={RB.w} h={RB.h} val={v} locked={i < 2 ? lock2 : i === 2 ? lock3 : 0} />
          {i < 3 && <Txt x={RB.x + RB.step * i + RB.w + (RB.step - RB.w) / 2} y={RB.y + RB.h - 6} s={22} w={900}>.</Txt>}
        </g>
      ))}
      <Txt x={RB.lbl[0]} y={RB.lbl[1]} s={22} w={900} anchor="start">{lock3 > 0.5 ? '/24' : '/16'}</Txt>
    </g>
  )
  const workbench2 = (
    <g>
      {ruler}
      {capO > 0.001 && <Txt x={RB.x} y={RB.cap} s={fs} w={800} anchor="start" o={capO * (1 - capOff)}>/n = how much is fixed</Txt>}
      {P && capBig > 0.001 && <Txt x={RB.x} y={RB.cap} s={fs} w={900} anchor="start" o={capBig * (1 - table)}>/16 = the big range</Txt>}
      {rangeO > 0.001 && A.on('runs') && <Txt x={RB.x} y={RB.range} s={P ? 19 : 20} w={700} mono anchor="start" o={rangeO}>{r1 + r2}</Txt>}
      {!P && bigO > 0.001 && <Pill x={40} y={474} text="/16 = the big range" anchor="start" s={19} c="var(--text-primary)" o={bigO} />}
      {c256O > 0.001 && <Txt x={RB.x} y={RB.count} s={P ? 19 : 20} w={800} anchor="start" o={c256O}>256 addresses</Txt>}
    </g>
  )

  // b2: the whole /16 drawn as one ruler across the VPC (first to last address), gone when the subnets are cut in b3
  const vRulerO = A.p('runs', 0.5) * (1 - A.p('second', 0.5))
  const vFill = A.p('way', 1.8, -0.2, easeInOut)
  const vGlow = b === V.b2 ? bump(A.since('sixtyfive'), 1.4) + bump(A.since('big'), 1.2) : 0
  const VR = P ? { x0: 44, x1: 496, y: 380, h: 24, ly: 428, cy: 462 } : { x0: 500, x1: 890, y: 292, h: 26, ly: 346, cy: 384 }
  const vpcRuler = vRulerO > 0.001 && (
    <g opacity={vRulerO} data-obj="vpc address ruler">
      {vGlow > 0.001 && <rect x={VR.x0 - 6} y={VR.y - 6} width={VR.x1 - VR.x0 + 12} height={VR.h + 12} rx="10" fill="var(--warning)" opacity={0.3 * vGlow} />}
      <rect x={VR.x0} y={VR.y} width={VR.x1 - VR.x0} height={VR.h} rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      {vFill > 0.001 && <rect x={VR.x0 + 2} y={VR.y + 2} width={(VR.x1 - VR.x0 - 4) * vFill} height={VR.h - 4} rx="5" fill={tint('var(--accent-blue)', 45)} />}
      {[0, 0.25, 0.5, 0.75, 1].map(k => <line key={k} x1={mix(VR.x0, VR.x1, k)} y1={VR.y + VR.h} x2={mix(VR.x0, VR.x1, k)} y2={VR.y + VR.h + 8} stroke="var(--text-secondary)" strokeWidth="2" />)}
      <Txt x={VR.x0} y={VR.ly} s={19} w={700} mono anchor="start">10.20.0.0</Txt>
      <Txt x={VR.x1} y={VR.ly} s={19} w={700} mono anchor="end" o={A.p('way', 0.4, 1.4)}>10.20.255.255</Txt>
      {countO > 0.001 && (
        <Txt x={VR.x0} y={VR.cy} s={19} w={800} anchor="start" o={A.p('sixtyfive', 0.4)}>
          <tspan fillOpacity={1 - 0.45 * memoO}>65,536 addresses</tspan>
          <tspan fill="var(--text-secondary)" fontWeight="600" fillOpacity={memoO}> (no need to memorize)</tspan>
        </Txt>
      )}
    </g>
  )

  // b9 lab strip: the two routers, then the shortcut (reach the web server by its private address) beside what a real
  // cloud does (its public address, on «real»)
  const rtrO = A.p('router', 0.4), ctlO = A.p('control', 0.4)
  const privLineO = A.p('control', 0.4, 3.2)
  const shortO = A.p('shortcut', 0.4, 0, backOut)
  const realLineO = A.p('real', 0.4)
  // «shortcut»: the lab line is tinted and its "Lab:" becomes "Shortcut:"
  const shortLine = (x, y, w) => (
    <g opacity={privLineO}>
      {shortO > 0.001 && <rect x={x - 8} y={y - 21} width={w} height={29} rx="7" fill={tint('var(--warning)', 30)} opacity={shortO} />}
      <Txt x={x} y={y} s={19} w={800} anchor="start" o={1 - shortO}>Lab: web by its private address</Txt>
      <Txt x={x} y={y} s={19} w={800} anchor="start" o={shortO}>Shortcut: web by its private address</Txt>
    </g>
  )
  const labStrip = labO > 0.001 && (P ? (
    <g opacity={labO} data-obj="lab 8 strip">
      <rect x={24} y={494} width={492} height={154} rx="12" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.5" />
      <Txt x={40} y={521} s={20} w={900} anchor="start">Lab 8 · A VPC of Our Own</Txt>
      <Router x={50} y={549} s={0.45} o={rtrO} />
      {rtrO > 0.001 && <Txt x={70} y={556} s={19} w={800} anchor="start" o={rtrO}>CloudGW</Txt>}
      <Router x={232} y={549} s={0.45} o={ctlO} />
      {ctlO > 0.001 && <Txt x={252} y={556} s={19} w={800} anchor="start" o={ctlO}>ISP (you control it)</Txt>}
      {privLineO > 0.001 && shortLine(40, 592, 468)}
      {realLineO > 0.001 && <Txt x={40} y={624} s={19} w={800} anchor="start" o={realLineO}>Real cloud: its public address</Txt>}
    </g>
  ) : (
    <g opacity={labO} data-obj="lab 8 strip">
      <rect x={40} y={292} width={390} height={214} rx="12" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.5" />
      <Txt x={60} y={324} s={20} w={900} anchor="start">Lab 8 · A VPC of Our Own</Txt>
      <Router x={76} y={364} s={0.5} o={rtrO} />
      {rtrO > 0.001 && <Txt x={100} y={371} s={19} w={800} anchor="start" o={rtrO}>CloudGW = the cloud</Txt>}
      <Router x={76} y={404} s={0.5} o={ctlO} />
      {ctlO > 0.001 && <Txt x={100} y={411} s={19} w={800} anchor="start" o={ctlO}>ISP (you control it)</Txt>}
      {privLineO > 0.001 && shortLine(60, 450, 360)}
      {realLineO > 0.001 && <Txt x={60} y={484} s={19} w={800} anchor="start" o={realLineO}>Real cloud: its public address</Txt>}
    </g>
  ))

  const [nx, ny] = natXY(P, S)
  const condRows = conds.map(([k, text], i) => {
    const o = A.p(k, 0.4) * condO * (b >= V.b7 ? 1 : 0)
    if (o <= 0.001) return null
    const y = L.conds[i]
    const cx = P ? L.condCheck : 404
    return (
      <g key={k} opacity={o}>
        <Txt x={P ? 24 : 44} y={y} s={20} w={800} anchor="start">{typed(text, A.p(k, 0.7, 0, lin))}</Txt>
        <Check x={cx} y={y - 7} o={A.p(k, 0.3, 0.8)} />
      </g>
    )
  })

  return (
    <g>
      {/* provider's public cloud + tenants */}
      {wb > 0.001 && (P ? (
        <g opacity={wb} data-obj="provider cloud">
          {(1 - four) > 0.001 && <rect x={24} y={144} width={492} height={40} rx="10" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" opacity={1 - four} />}
          <Txt x={36} y={170} s={fs} w={800} anchor="start" fill="var(--text-secondary)">Provider&apos;s public cloud</Txt>
        </g>
      ) : (
        <g opacity={wb} data-obj="provider cloud">
          <rect x={26} y={28} width={908} height={486} rx="18" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="10 7" opacity="0.8" />
          <Txt x={44} y={56} s={fs} w={800} anchor="start" fill="var(--text-secondary)">Provider&apos;s public cloud</Txt>
        </g>
      ))}
      <Tenants blocks={outerBlocks} o={outerO} pulse={tenPulse} />
      <Tenants blocks={innerBlocks} o={innerO} pulse={tenPulse} />
      {!P && othersO > 0.001 && <Txt x={44} y={340} s={fs} w={700} anchor="start" fill="var(--text-secondary)" o={othersO}>Other customers</Txt>}
      {P && <Pill x={516} y={120} text="business park" anchor="end" s={19} c="var(--text-primary)" o={parkO} />}
      {!P && <Pill x={44} y={98} text="business park" anchor="start" s={19} c="var(--text-primary)" o={parkO} />}

      {/* title, VNet, the name trap */}
      {titleO > 0.001 && (P ? (
        <g opacity={titleO}>
          <Txt x={24} y={72} s={20} w={900} anchor="start">Virtual private cloud</Txt>
          <Txt x={24} y={98} s={20} w={900} anchor="start">(VPC)</Txt>
        </g>
      ) : (
        <g opacity={titleO}>
          <Txt x={44} y={150} s={28} w={900} anchor="start">Virtual private cloud</Txt>
          <Txt x={44} y={182} s={28} w={900} anchor="start">(VPC)</Txt>
        </g>
      ))}
      {bangO > 0.001 && (
        <g opacity={bangO} transform={`translate(${P ? 112 : 158} ${P ? 91 : 173})`}>
          <circle r={P ? 13 : 15} fill={tint('var(--warning)', 35)} stroke="var(--warning)" strokeWidth="2.5" />
          <Txt x={0} y={7} s={20} w={900}>!</Txt>
        </g>
      )}
      <Pill x={P ? 24 : 44} y={P ? 128 : 222} text="Azure: VNet" anchor="start" s={P ? 19 : 20} c="var(--text-primary)" o={vnetO} />
      <Pill x={P ? 516 : 44} y={P ? 80 : 266} text="VPC ≠ private cloud" anchor={P ? 'end' : 'start'} s={P ? 19 : 20} c="var(--warning)" fill={tint('var(--warning)', 18)} o={notO} />

      {/* the business-park picture inside the fence */}
      {roadsO > 0.001 && (
        <g opacity={roadsO * 0.5} stroke="var(--text-secondary)" strokeWidth="8" strokeLinecap="round">
          {P ? <><line x1={28} y1={346} x2={512} y2={346} /><line x1={28} y1={200} x2={28} y2={470} /></>
            : <><line x1={475} y1={284} x2={915} y2={284} /><line x1={475} y1={100} x2={475} y2={480} /></>}
        </g>
      )}
      {areasO > 0.001 && [S.pub, S.priv].map((r, i) => <rect key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 5" opacity={areasO} />)}
      <RoadSign x={P ? 300 : 600} y={P ? 352 : 290} o={signO} />
      {signO > 0.001 && <Txt x={P ? 318 : 620} y={P ? 374 : 258} s={fs} w={700} anchor="start" o={signO}>= route tables</Txt>}
      <Pill x={P ? 24 : 44} y={P ? 522 : 312} text="Where it breaks" anchor="start" s={19} c="var(--warning)" fill={tint('var(--warning)', 18)} o={breaksO} />
      <FenceIcon x={P ? 240 : 264} y={P ? 516 : 306} o={realO} />
      {realO > 0.001 && <Txt x={P ? 272 : 296} y={P ? 523 : 313} s={fs} w={800} anchor="start" o={realO}>real fence</Txt>}
      {plotO > 0.001 && <Pill x={P ? 500 : 912} y={P ? 238 : 96} text="your plot" anchor="end" s={19} c="var(--text-primary)" o={plotO} />}

      {/* the gateways set as it builds (VpcMap) */}
      {baseSet({ P, S, t, reduced: R, o: baseO, lbl: baseLbl, hi: { igw: igwHi }, emptyO, emptyGlow, lockO: b > V.b8 ? 1 : (b === V.b8 ? lockO : 0), lockGlint, custO: where })}
      {dropping && (
        <g>
          <g transform={`translate(0 ${-40 * (1 - lbP)})`}><VpcMap P={P} t={t} reduced={R} o={{ lb: clamp(lbP * 2) }} lbl={{ lb: clamp(lbP * 2) }} /></g>
          <g transform={`translate(0 ${-40 * (1 - webP)})`}><VpcMap P={P} t={t} reduced={R} o={{ web: clamp(webP * 2) }} lbl={{ web: clamp(webP * 2), webAddr: clamp(webP * 2) }} /></g>
          <g transform={`translate(0 ${-40 * (1 - dbP)})`}><VpcMap P={P} t={t} reduced={R} o={{ db: clamp(dbP * 2) }} lbl={{ db: clamp(dbP * 2), dbAddr: clamp(dbP * 2) }} /></g>
        </g>
      )}
      {/* the internet gateway's door swinging (b5 «door») */}
      {doorSwing > 0.001 && (
        <rect x={S.igw[0] - 11} y={S.igw[1] - 9} width={22 * (1 - 0.8 * doorSwing)} height={20} rx="2" fill={tint('var(--warning)', 50)} />
      )}

      {/* the fence: my own until «where» has finished (dashed software wall, handles, glow, gap) */}
      {fenceO > 0.001 && (
        <g opacity={fenceO} data-obj="vpc fence">
          {wallGlow > 0.001 && <rect x={vx} y={vy} width={vw} height={vh} rx="16" fill="none" stroke="var(--warning)" strokeWidth="12" opacity={0.45 * wallGlow} />}
          <path d={fencePath(vx, vy, vw, vh, 16, gapC, gapH)} fill="none" stroke="var(--text-primary)" strokeWidth={sw} opacity={1 - dashP} />
          {dashP > 0.001 && <path d={fencePath(vx, vy, vw, vh, 16, gapC, gapH)} fill="none" stroke="var(--text-primary)" strokeWidth={sw} strokeDasharray="12 8" opacity={dashP} />}
          {gapH > 1 && <rect x={vx - 6} y={gapC - gapH / 2} width={12} height={gapH} rx="6" fill={tint('var(--warning)', 45)} />}
          {handlesO > 0.001 && [[vx, vy], [vx + vw, vy], [vx, vy + vh], [vx + vw, vy + vh]].map(([hx, hy], i) => <rect key={i} x={hx - 6} y={hy - 6} width={12} height={12} rx="2" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.5" opacity={handlesO} />)}
        </g>
      )}
      {mySolidO > 0.001 && <rect x={vx} y={vy} width={vw} height={vh} rx="16" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={mySolidO} />}
      {/* b1: what a VPC is, said inside the fence as it's spoken */}
      {b === V.b1 && A.p('isolated', 0.4) * (1 - A.p('careful', 0.4)) > 0.001 && (
        <g opacity={A.p('isolated', 0.4) * (1 - A.p('careful', 0.4))} data-obj="vpc meaning">
          <Txt x={vx + vw / 2} y={vy + vh / 2 - 8} s={P ? 24 : 26} w={900}>isolated network</Txt>
          <Txt x={vx + vw / 2} y={vy + vh / 2 + 30} s={P ? 21 : 22} w={800} fill="var(--text-secondary)" o={A.p('define', 0.4)}>you define it</Txt>
        </g>
      )}
      <Shield x={P ? 470 : 700} y={P ? 480 : 500} o={shieldO} />
      {swTagO > 0.001 && <Txt x={P ? 508 : 918} y={P ? 450 : 490} s={fs} w={800} anchor="end" o={swTagO}>software wall</Txt>}
      {qTagO > 0.001 && <Txt x={lx} y={ly} s={fs} w={800} mono anchor={P ? 'middle' : 'start'} fill="var(--text-secondary)" o={qTagO}>10.20.?.?</Txt>}
      {!vpcSwap && A.on('range') && (
        <g data-obj="vpc label">
          {labelGlow > 0.001 && <ellipse cx={P ? 290 : 563} cy={ly - 7} rx={P ? 100 : 96} ry={20} fill="var(--warning)" opacity={0.35 * labelGlow} />}
          {/* "/16" lights up in the label itself (a box behind it would need the font's exact width) */}
          <Txt x={lx} y={ly} s={fs} w={900} anchor={P ? 'middle' : 'start'}>{slashHl > 0.001 && labelText.endsWith('/16')
            ? <>{labelText.slice(0, -3)}<tspan fill="var(--warning)" opacity={0.4 + 0.6 * slashHl} textDecoration="underline">/16</tspan></>
            : labelText}</Txt>
        </g>
      )}
      {vpcSwap && labelGlow > 0.001 && <ellipse cx={P ? 290 : 563} cy={ly - 7} rx={P ? 100 : 96} ry={20} fill="var(--warning)" opacity={0.35 * labelGlow} />}

      {/* b2b: private vs public addresses */}
      {anyO > 0.001 && (
        <g opacity={anyO}>
          <Pill x={P ? 270 : 695} y={P ? 268 : 150} text="10.x.x.x" s={19} c="var(--text-primary)" o={1 - privOff} />
          <Pill x={P ? 270 : 695} y={P ? 268 : 150} text="private: inside networks only" s={19} c="var(--text-primary)" o={privTxt} />
        </g>
      )}
      <Pill x={P ? 270 : 695} y={P ? 312 : 196} text="private ranges + /n: chapter 1.7" s={19} c="var(--text-secondary)" o={sevenO} />
      <Pill x={P ? 270 : 664} y={P ? 356 : 92} text="10.20 = private" anchor={P ? 'middle' : 'start'} s={19} c="var(--text-primary)" fill={tint('var(--accent-blue)', 20)} o={remO} />
      {globeO > 0.001 && (P ? (
        <g opacity={globeO} data-obj="public address chip">
          <rect x={24} y={58} width={232} height={62} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <g transform="translate(46 89) scale(0.75)"><Glyph kind="globe" c="var(--text-primary)" /></g>
          <Txt x={68} y={84} s={19} w={800} anchor="start">public address =</Txt>
          <Txt x={68} y={108} s={19} w={800} anchor="start">unique worldwide</Txt>
        </g>
      ) : (
        <g opacity={globeO} data-obj="public address chip">
          <rect x={40} y={268} width={330} height={32} rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <g transform="translate(60 284) scale(0.6)"><Glyph kind="globe" c="var(--text-primary)" /></g>
          <Txt x={80} y={291} s={19} w={800} anchor="start">public = unique worldwide</Txt>
        </g>
      ))}
      {bounce && <g opacity={bounce.o}><Chip10 x={bounce.x} y={bounce.y} /></g>}
      {xO > 0.001 && <g opacity={xO * (b === V.b2b ? 1 : 0)}><XBadge x={P ? 468 : 418} y={P ? 124 : 230} tone="neutral" /></g>}

      {vpcRuler}
      {/* checklist + workbench */}
      <Checklist P={P} A={A} o={stripO} />
      {workbench2}
      {tables}
      {stayDot && <Dot pos={stayDot.pos} o={stayDot.o} />}

      {/* b6: the NAT slot (tag, one-way arrow), "next scene", ≠ between the two doors */}
      {natTagO > 0.001 && (P
        ? <Txt x={nx} y={327} s={fs} w={700} o={natTagO}>NAT gateway</Txt>
        : <g opacity={natTagO}><Txt x={nx} y={228} s={fs} w={700}>NAT</Txt><Txt x={nx} y={250} s={fs} w={700}>gateway</Txt></g>)}
      {oneWayO > 0.001 && <g opacity={oneWayO}><Arrow x1={nx - 18} y1={ny} x2={nx + 18} y2={ny} w={3} /></g>}
      {nextO > 0.001 && <Txt x={P ? 386 : nx - 10} y={P ? 296 : 148} s={fs} w={800} anchor={P ? 'end' : 'middle'} o={nextO}>→ next scene</Txt>}
      {neqMapO > 0.001 && <Txt x={P ? 455 : 655} y={P ? 248 : 180} s={34} w={900} fill="var(--warning)" o={neqMapO}>≠</Txt>}

      {/* b7: public is not a setting */}
      {ghostO > 0.001 && (
        <g opacity={ghostO} data-obj="ghost server">
          <rect x={(P ? 250 : 600) - 18} y={(P ? 285 : 205) - 25} width={36} height={50} rx="5" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="5 4" />
          <g opacity={A.p('server', 0.4, 0.3)}>
            <Pill x={P ? 225 : 640} y={P ? 280 : 210} text="Public: ON" anchor={P ? 'end' : 'start'} s={19} c="var(--warning)" fill={tint('var(--warning)', 18)} />
            <line x1={P ? 95 : 644} y1={P ? 275 : 205} x2={(P ? 95 : 644) + 126 * A.p('server', 0.5, 0.7)} y2={P ? 275 : 205} stroke="var(--warning)" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </g>
      )}
      <Pill x={P ? 150 : 600} y={P ? 318 : 158} text="mix-up" s={19} c="var(--warning)" fill={tint('var(--warning)', 18)} o={mixO} />
      {condRows}

      {/* b9: Lab 8 */}
      {labStrip}
      <Check x={P ? 485 : 885} y={P ? 248 : 242} o={okO} />
      {noO > 0.001 && <g opacity={noO}><XBadge x={P ? 488 : 885} y={P ? 372 : 330} tone="neutral" /></g>}
    </g>
  )
}

// the "10.20.x.x" packet that the internet won't carry (b2b)
function Chip10({ x, y }) {
  return (
    <g data-obj="private packet">
      <rect x={x - 60} y={y - 16} width={120} height={32} rx="8" fill={tint('var(--warning)', 30)} stroke="var(--warning)" strokeWidth="2.5" />
      <Txt x={x} y={y + 7} s={19} w={800} mono>10.20.x.x</Txt>
    </g>
  )
}

// ======================================================================================================
// 11 · gateways — `nat-gw`: the internet gateway (1 : 1, both ways) and the NAT gateway (outbound only, many to one),
// one update request traced step by step with a packet card and the translation table, then the comparison card.
// ======================================================================================================

const G = { b0: 0, b1: 1, b1b: 2, b2: 3, b2b: 4, b3: 5, b4: 6, b5: 7, b6: 8, b7: 9, b8: 10, b9: 11 }

function gwPts(P) {
  // chip: where the packet chip rests (beside the DB, docked left of the NAT gateway, out on the internet) and the
  // paths between those resting places (chip centres)
  return P ? {
    custWeb: [[212, 92], [290, 158], [395, 162], [410, 190], [300, 238], [140, 262], [110, 282], [180, 282], [250, 282]],
    webOut: [[258, 262], [300, 232], [400, 232], [410, 190]],
    igwOut: [[410, 190], [395, 160], [340, 118]],
    talk: [[250, 285], [250, 346], [420, 346], [420, 400]],
    ex: [[[150, 395], [150, 346], [495, 346], [495, 295], [467, 284]], [[230, 395], [230, 346], [495, 346], [495, 295], [467, 284]]],
    trial: [[422, 392], [440, 322], [440, 250], [412, 206], [410, 190], [395, 160]],
    sends: [[437, 420], [495, 400], [495, 295], [472, 285]],
    custIgw: [[212, 100], [270, 170], [395, 170], [410, 182], [410, 206]],
    reply: [[330, 122], [330, 166]],
    card: { w: 218, top: [150, 150] },
    chip: { db: [190, 422], dock: [300, 290], net: [170, 148] },
    dbDock: [[190, 422], [334, 352], [300, 290]],
    dockNet: [[300, 290], [404, 238], [410, 190], [330, 150], [170, 148]],
    attDock: [[270, 150], [395, 168], [404, 238], [300, 290]],
  } : {
    custWeb: [[118, 108], [250, 86], [462, 86], [460, 160], [555, 178], [700, 178]],
    webOut: [[700, 160], [690, 145], [480, 145], [460, 160]],
    igwOut: [[460, 160], [430, 178], [400, 186]],
    talk: [[722, 178], [770, 200], [770, 330], [718, 355]],
    ex: [[[575, 350], [575, 284], [895, 284], [895, 178], [850, 178]], [[845, 350], [845, 284], [895, 284], [895, 178], [850, 178]]],
    trial: [[700, 342], [640, 284], [475, 284], [475, 175], [460, 160], [425, 182]],
    sends: [[700, 345], [790, 284], [895, 284], [895, 178], [882, 178]],
    link: [[476, 172], [476, 140], [770, 140], [770, 158]],
    custIgw: [[124, 104], [190, 276], [450, 276], [452, 180], [460, 160], [492, 142], [688, 142], [698, 150]],
    reply: [[420, 214], [452, 180]],
    card: { w: 300, at: [220, 304] },
    chip: { db: [576, 368], dock: [734, 178], net: [230, 304] },
    dbDock: [[576, 368], [734, 284], [734, 178]],
    dockNet: [[734, 178], [600, 150], [470, 162], [430, 290], [230, 304]],
    attDock: [[230, 304], [430, 290], [470, 162], [600, 150], [734, 178]],
  }
}

function NatGw({ A, P }) {
  const S = vpcSlots(P)
  const b = A.b, t = A.t, R = A.reduced
  const K = gwPts(P)
  const fs = 19

  // b9: the comparison card covers the map, which fades out fully (at 15% its VPC edge peeked out like a stray card)
  const cols = A.p('cols', 0.6)
  const mo = 1 - cols
  const ov = 1 - cols
  // the load balancer and web stack step back while the NAT walkthrough runs (b3–b6: the packet chip docks over the
  // web server's spot); phone already steps them back from b2 so the vertical path reads cleanly
  const walk = A.p('#5', 0.6) - A.p('#9', 0.6)
  const dimP = P ? 1 - 0.6 * (A.p('#3', 0.6) - A.p('#9', 0.6)) - 0.25 * walk : 1 - 0.8 * walk
  const myWebLbl = A.on('keep')
  // the docked packet chip sits on the web server's spot: hide the web stack and its labels completely while a chip is
  // at the NAT gateway (b3 «rewrites» → b5 «delivers», and the attacker's chip in b6)
  const webHide = Math.max(A.p('rewrites', 0.4) * (1 - A.p('delivers', 0.5, 0.6)), A.p('attacker', 0.4, 1.4) * (1 - A.p('#9', 0.5)))
  const [nx, ny] = natXY(P, S)

  const igwPulse = (b === G.b0 ? bump(A.since('doors'), 1.4) : 0) + (b === G.b1 ? bump(A.since('internet'), 1.2) : 0)
  // phone b8: the Lab 9 card covers the top band (customer, internet, the gateway's label)
  const topCover = P ? A.p('nine', 0.4) * ov : 0
  const o = { ...SET_O, cloud: mo * (1 - topCover), update: mo * (1 - topCover), vpc: mo, igw: mo, pub: mo, priv: mo, db: mo, lb: mo * dimP, web: mo * dimP * (1 - webHide), extras: A.p('share', 0.5) * mo }
  // phone b8: the attacker's packet passes over the cloud, so the update server's label steps back (it plays no part here)
  const updAside = P && b === G.b6 ? A.p('#8', 0.3) : 0 // G.b6 is beat index 8: the attacker's packet
  const lbl = { ...SET_LBL, update: mo * (1 - topCover) * (1 - updAside), igw: A.p('internet', 0.4) * mo * (1 - topCover), lb: mo * dimP, db: mo, dbAddr: mo, web: myWebLbl ? 0 : mo * dimP * (1 - webHide), webAddr: myWebLbl ? 0 : mo * dimP * (1 - webHide) }
  const hi = { igw: igwPulse, db: b === G.b2 ? A.p('database', 0.4) : (b === G.b5 ? bump(A.since('delivers'), 1.2) : 0) }

  // NAT gateway: an empty slot until b2b «fix», then the box drops in
  const fix = A.p('fix', 0.6, 0, backOut)
  const natGlow = (b === G.b3 ? bump(A.since('rewrites'), 1.2) : 0) + (b === G.b5 ? bump(A.since('looks'), 1.2) : 0)
  const emptyO = mo * (1 - A.p('fix', 0.3))
  const emptyGlow = b === G.b0 ? bump(A.since('doors'), 1.4) : 0

  // ---- dot (b0–b1b) / card (b1b) / packet chip (b3–b6) per beat ----
  let dot = null, dotO = 0
  let card = null
  let chip = null
  const cw = K.card.w
  const C = K.chip
  if (b === G.b0) {
    const s = A.since('talk')
    if (s >= 0 && s < 3.2) {
      const go = easeInOut(clamp(s / 1.2)), back = easeInOut(clamp((s - 1.5) / 1.2))
      dot = back > 0 ? along([...K.talk].reverse(), back) : along(K.talk, go)
      dotO = clamp(s / 0.2) * (1 - clamp((s - 2.8) / 0.4))
    }
  }
  if (b === G.b1) {
    if (A.on('replies')) {
      dot = along([...K.custWeb].reverse(), A.p('replies', 2.2, 0, easeInOut))
      dotO = 1 - A.p('replies', 0.4, 2.2)
    } else if (A.on('come')) {
      dot = along(K.custWeb, A.p('come', 2.6, 0, easeInOut))
      dotO = A.p('come', 0.2) * (1 - A.p('come', 0.3, 2.8))
    }
  }
  if (b === G.b1b) {
    const top = P ? K.card.top : K.card.at
    if (A.on('back')) {
      dot = onChain([[...K.igwOut].reverse(), [...K.webOut].reverse()], [A.p('back', 0.7, 0, easeInOut), A.p('back', 1.1, 0.8, easeInOut)])
      dotO = 1 - A.p('back', 0.4, 2.0)
      const flip = A.p('back', 0.3, 0.7)
      card = { at: top, lab: 'To', val: flip > 0.5 ? 'private address' : 'public address', o: 1 - A.p('own', 0.4), glow: bump(A.since('back') - 0.7, 0.8) }
    } else if (A.on('swaps')) {
      dot = onChain([K.webOut, K.igwOut], [A.p('swaps', 1.1, 0, easeInOut), A.p('swaps', 0.7, 1.2, easeInOut)])
      dotO = 1 - A.p('swaps', 0.4, 1.9)
      const flip = A.p('swaps', 0.3, 1.1)
      card = { at: top, lab: 'From', val: flip > 0.5 ? 'public address' : 'private address', o: A.p('swaps', 0.3), glow: bump(A.since('swaps') - 1.1, 0.8) }
    }
  }
  // b3: the chip appears beside the database, rides to the NAT gateway on «nat» and is rewritten there
  if (b === G.b3 && A.on('step')) {
    const struck = A.on('rewrites')
    chip = {
      at: along(K.dbDock, A.p('nat', 0.7, 0, easeInOut)), lab: 'From',
      ip: struck ? typed('203.0.113.9', A.p('address', 2.5, 0, lin)) : '10.20.2.10',
      port: struck ? typed(':61001', A.p('port', 0.6, 0, lin)) : typed(':50123', A.p('five', 0.6, 0, lin)),
      old: struck ? { ip: '10.20.2.10', port: ':50123' } : null, oldO: 1 - A.p('rewrites', 0.4, 0.7), strike: A.p('rewrites', 0.4, 0.05),
      o: A.p('step', 0.4), glow: bump(A.since('rewrites'), 1.0),
    }
  }
  // b4: the same chip leaves: NAT gateway → internet gateway → internet (arriving on the second "internet")
  if (b === G.b4) {
    const seg = [K.dockNet.slice(0, 3), K.dockNet.slice(2)]
    chip = {
      at: onChain(seg, [A.p('inet4', 1.3, -1.8, easeInOut), A.p('inet4', 1.1, -0.4, easeInOut)]), lab: 'From', ip: '203.0.113.9', port: ':61001',
      labAlt: 'all it sees', altO: A.p('sees', 0.4) * (1 - A.p('#7', 0.4)),
      glow: Math.max(bump(A.since('path'), 1.0), A.p('sees', 0.4) * (1 - A.p('never', 0.6, 0.4))),
    }
  }
  // b5: the reply chip comes back to the NAT gateway, the destination is rewritten there, then it goes down to the DB
  if (b === G.b5 && A.on('rep5')) {
    const rw = A.on('rw5')
    const pos = A.on('delivers') ? along([...K.dbDock].reverse(), A.p('delivers', 0.8, -0.3, easeInOut)) : along([...K.dockNet].reverse(), A.p('looks', 1.4, -1.6, easeInOut))
    chip = {
      at: pos, lab: 'To',
      ip: rw ? typed('10.20.2.10', A.p('rw5', 0.7, 0.6, lin)) : '203.0.113.9',
      port: rw ? typed(':50123', A.p('rw5', 0.4, 1.3, lin)) : ':61001',
      old: rw ? { ip: '203.0.113.9', port: ':61001' } : null, oldO: 1 - A.p('rw5', 0.25, 0.35), strike: A.p('rw5', 0.3),
      hlO: rw ? 0 : A.p('port5', 0.4),
      o: A.p('rep5', 0.4) * (1 - A.p('delivers', 0.4, 1.6)), glow: bump(A.since('rw5'), 1.0),
    }
  }
  // b6: an attacker's chip from the internet docks at the NAT gateway, finds no line in the table and is dropped
  if (b === G.b6 && A.on('attacker')) {
    const drop = A.p('dropped', 0.6, 0.1, easeInOut)
    const at = along(K.attDock, A.p('attacker', 1.9, 0.3, easeInOut))
    chip = {
      at: [at[0], at[1] + 40 * drop], lab: 'To', ip: '203.0.113.9', port: ':4444',
      hlO: A.p('port6', 0.4), o: A.p('attacker', 0.4) * (1 - A.p('dropped', 0.4, 0.1)),
    }
  }

  // ---- other overlays ----
  const headO = A.p('cloud', 0.4) * ov * (P ? 1 - A.p('step', 0.4) : 1)
  const numsO = A.p('two', 0.4, 0, backOut) * (1 - A.p('#2', 0.4))
  const sealGlow = b === G.b0 ? bump(A.since('sealed'), 1.4) : 0
  const bothO = A.p('both', 0.4) * (1 - A.p('#3', 0.4))
  const oneO = A.p('one', 0.4, 0, backOut) * (1 - A.p('#3', 0.4))
  const findO = b === G.b1b ? A.p('find', 0.5) : (b === G.b2 ? 1 - A.p('#3', 0.4) : 0)
  // web server's address line: "10.20.1.10" → "private 10.20.1.10" → "public address"
  const keepP = A.p('keep', 0.4), ownP = A.p('own', 0.4)
  const webGlow = (b === G.b1b ? bump(A.since('own'), 1.6) : 0) + (b === G.b2 ? A.p('web', 0.4) * (1 - A.p('reply', 0.4, 0.8)) : 0) + (P && b === G.b2b ? bump(A.since('only'), 1.8) : 0)
  const updGlow = b === G.b2 ? bump(A.since('updates'), 1.4) : 0
  const wallO = A.p('nobody', 0.4) * (1 - A.p('#5', 0.4))
  const askO = A.p('ask', 0.4, 0, backOut) * (1 - A.p('only', 0.4))
  const praiseO = A.p('reasoned', 0.4, 0, backOut) * (1 - A.p('only', 0.4))
  const trialP = A.p('trial', 1.2, 0, easeInOut)
  const trialO = (1 - A.p('fix', 0.4))
  const replyP = b === G.b2 ? 0.5 * A.p('reply', 0.8) : (b >= G.b2b ? 0.5 + 0.5 * A.p('noback', 0.6) : 0)
  const replyO = 1 - A.p('#5', 0.4)
  const noBackX = A.p('noback', 0.3, 0.6) * replyO
  // desktop: a line from the internet gateway to the web server's public address; phone: the tag glows instead
  const linkO = P ? 0 : A.p('only', 0.5) * (1 - A.p('#5', 0.4))
  const noPubO = A.p('doesnt', 0.4, 0, backOut) * (1 - A.p('step', 0.4))
  const lab8O = A.p('eight', 0.4) * (1 - A.p('step', 0.4))
  const expandO = A.p('translation', 0.3) * (1 - A.p('translation', 0.3, 2.0))
  const routeRowO = A.p('route', 0.4) * (1 - A.p('step', 0.4))
  const routeFlash = b === G.b2b ? bump(A.since('route'), 1.2) : 0
  const sendsP = A.p('sends', 1.0, 0, easeInOut)
  const sendsO = 1 - A.p('nat', 0.4)
  const tenO = b === G.b3 ? bump(A.since('ten'), 1.6) : 0
  const ephO = A.p('ephemeral', 0.4, 0, backOut) * (1 - A.p('nat', 0.4))
  // «writes»: the table appears, then the new line flies from the chip at the NAT gateway into it
  const tableO = A.p('writes', 0.5) * ov
  const flyP = b === G.b3 ? A.p('writes', 0.8, 0.3, easeInOut) : 0
  const row1O = A.p('writes', 0.2, 1.05)
  const hiddenO = A.p('never', 0.4, 0, backOut) * (1 - A.p('#7', 0.4))
  const livesO = A.p('lives', 0.4) * (1 - A.p('#7', 0.4))
  const pubRowO = b === G.b4 ? A.p('needs', 0.4) : 0
  const pubRowFlash = b === G.b4 ? bump(A.since('needs'), 1.3) : 0
  const stillO = A.p('notpub', 0.4, 0, backOut) * (1 - A.p('#7', 0.4))
  const lockGlint = b === G.b4 ? bump(A.since('notpub'), 1.2) : 0
  const privGlow = b === G.b4 ? A.p('still', 0.4) : 0
  const lookO = b === G.b5 ? A.p('looks', 0.3) * (1 - A.p('delivers', 0.4, 0.6)) : 0
  const findCell = b === G.b5 ? A.p('finds', 0.3) * (1 - A.p('delivers', 0.4, 0.6)) : 0
  const okDb = b === G.b5 ? A.p('delivers', 0.3, 0.6, backOut) : 0
  const attO = b === G.b6 ? A.p('attacker', 0.4) : 0
  const scanS = b === G.b6 ? A.since('scan6') : -1
  const scanO = scanS >= 0 ? (scanS < 1.2 ? 1 : 0) : 0
  const noMatchO = b === G.b6 ? A.p('no', 0.4, 0, backOut) : 0
  const dropX = b === G.b6 ? A.p('dropped', 0.3, 0.5, backOut) : 0
  const bannerO = A.p('trick', 0.5, P ? 0.5 : 0) * (1 - A.p('nine', 0.4)) * ov
  const bannerP = A.p('trick', 1.0, P ? 0.5 : 0, lin)
  const startedO = A.p('started', 0.4) * (1 - A.p('nine', 0.4)) * ov
  const fwO = A.p('stateful', 0.5, P ? 0.3 : 0, backOut) * (1 - A.p('nine', 0.4))
  const shareS = b === G.b7 ? A.since('share') : -1
  const exDots = shareS >= 0 && shareS < 2.6 ? K.ex.map((pth, i) => ({ pos: along(pth, easeInOut(clamp((shareS - 0.5 - i * 0.4) / 1.4))), o: clamp((shareS - 0.4 - i * 0.4) / 0.2) * (1 - clamp((shareS - 2.0 - i * 0.2) / 0.4)) })) : []
  const rowsN = 1 + 2 * A.p('share', 0.5, 1.0)
  const row2O = A.p('share', 0.4, 1.4), row3O = A.p('share', 0.4, 1.8)
  const portColO = b === G.b7 ? A.p('numbers', 0.4) : (b === G.b8 ? 1 - A.p('nine', 0.4) : 0)
  const patO = A.p('pat', 0.4, 0, backOut) * (1 - A.p('nine', 0.4)) * ov
  const lab9O = A.p('nine', 0.4) * ov
  const watchPulse = b === G.b8 ? bump(A.since('watch'), 1.2) : 0
  const cgwO = A.p('cloudgw', 0.4, 0, backOut) * ov
  const playsO = A.p('plays', 0.4) * ov
  const addrO = A.p('addr8', 0.4) * ov
  const ipDur = Math.max(0.6, A.since('ip8') - A.since('six'))
  const ip = typed('203.0.113.6', b === G.b8 ? (Number.isFinite(ipDur) ? clamp(A.since('ip8') / ipDur) : 0) : (b > G.b8 ? 1 : 0))
  const namesO = A.p('names10', 0.5) * ov
  // phone: the Lab 9 card takes the top band (over the customer and the internet) so the table stays visible below
  const lab9P = topCover
  const trickRows = A.p('trick', 0.5, 0, easeInOut)

  // ---- translation table ----
  const T = P
    ? { x: 24, w: 492, y: mix(495, 528, trickRows), c1: 36, c2: 170 }
    : { x: 40, w: 390, y: mix(352, 334, A.p('nine', 0.5, 0, easeInOut)), c1: 56, c2: 190 }
  const tHdr = T.y + 21, tRow = i => T.y + 49 + 28 * i
  const tH = 30 + 28 * rowsN + 6
  const rows = [['61001', '10.20.2.10:50123', row1O], ['61002', 'server 2', row2O], ['61003', 'server 3', row3O]]
  const transTable = tableO > 0.001 && (
    <g opacity={tableO} data-obj="translation table">
      <rect x={T.x} y={T.y} width={T.w} height={tH} rx="10" fill={tint('var(--text-secondary)', 8)} stroke="var(--text-secondary)" strokeWidth="2" />
      {portColO > 0.001 && <rect x={T.x + 6} y={T.y + 30} width={T.c2 - T.x - 18} height={28 * rowsN + 2} rx="6" fill={tint('var(--accent-blue)', 25)} opacity={portColO} />}
      <Txt x={T.c1} y={tHdr} s={fs} w={800} anchor="start" fill="var(--text-secondary)">Public port</Txt>
      <Txt x={T.c2} y={tHdr} s={fs} w={800} anchor="start" fill="var(--text-secondary)">Belongs to</Txt>
      {rows.map(([port, who, ro], i) => ro > 0.001 && (
        <g key={port} opacity={ro}>
          {i === 0 && (lookO > 0.001 || watchPulse > 0.001) && <rect x={T.x + 4} y={tRow(0) - 21} width={T.w - 8} height={28} rx="6" fill={tint('var(--warning)', 30)} opacity={Math.max(lookO, watchPulse)} />}
          {i > 0 && watchPulse > 0.001 && <rect x={T.x + 4} y={tRow(i) - 21} width={T.w - 8} height={28} rx="6" fill={tint('var(--warning)', 30)} opacity={watchPulse} />}
          {i === 0 && findCell > 0.001 && <rect x={T.c2 - 8} y={tRow(0) - 21} width={T.x + T.w - T.c2 + 2} height={28} rx="6" fill={tint('var(--success)', 35)} opacity={findCell} />}
          {i === 0 && scanO > 0.001 && <rect x={T.x + 4} y={tRow(0) - 21} width={T.w - 8} height={28} rx="6" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 4" opacity={scanO} />}
          <Txt x={T.c1} y={tRow(i)} s={fs} w={700} mono anchor="start">{port}</Txt>
          <Txt x={T.c2} y={tRow(i)} s={fs} w={700} mono={i === 0} anchor="start">{who}</Txt>
        </g>
      ))}
    </g>
  )

  const fly = flyP > 0.001 && flyP < 0.999 && (() => {
    const [x0, y0] = [K.chip.dock[0] - 60, K.chip.dock[1] + 8]
    return (
      <g transform={`translate(${mix(x0, T.c1, flyP)} ${mix(y0, tRow(0), flyP)})`} opacity={clamp(flyP * 5) * tableO} data-obj="new table line">
        <rect x={-8} y={-21} width={T.w - 24} height={28} rx="6" fill={tint('var(--warning)', 30)} />
        <Txt x={0} y={0} s={fs} w={700} mono anchor="start">61001</Txt>
        <Txt x={T.c2 - T.c1} y={0} s={fs} w={700} mono anchor="start">10.20.2.10:50123</Txt>
      </g>
    )
  })()

  // ---- web server's own label (from «keep»): its private address stays; «own» ADDS a public one beside it ----
  const [wx, wy] = S.web
  const webLabel = myWebLbl && (P ? (
    <g opacity={mo * Math.max(dimP, webGlow > 0.05 ? 1 : 0) * (1 - webHide)} data-obj="web address">
      <Txt x={wx} y={330} s={fs} w={700}>Booking web</Txt>
      <Txt x={280} y={mix(287, 262, keepP)} s={fs} w={800} anchor="start" o={keepP}>private</Txt>
      <Txt x={280} y={mix(287, 283, keepP)} s={fs} w={600} mono anchor="start" fill={keepP > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'}>10.20.1.10</Txt>
      {webGlow > 0.001 && <rect x={274} y={287} width={90} height={22} rx="7" fill="var(--warning)" opacity={0.3 * webGlow} />}
      <Txt x={280} y={303} s={fs} w={800} anchor="start" o={ownP}>+ public</Txt>
    </g>
  ) : (
    <g opacity={mo * Math.max(dimP, webGlow > 0.05 ? 1 : 0) * (1 - webHide)} data-obj="web address">
      <Txt x={wx} y={228} s={fs} w={700}>Booking web</Txt>
      <Txt x={wx} y={250} s={fs} w={700}>{keepP > 0.5 ? 'private 10.20.1.10' : '10.20.1.10'}</Txt>
      {webGlow > 0.001 && <rect x={730} y={152} width={86} height={50} rx="8" fill="var(--warning)" opacity={0.3 * webGlow} />}
      <g opacity={ownP}>
        <Txt x={736} y={172} s={fs} w={800} anchor="start">+ public</Txt>
        <Txt x={736} y={194} s={fs} w={800} anchor="start">address</Txt>
      </g>
    </g>
  ))

  // ---- NAT gateway box + label ----
  const natO = clamp(fix * 2) * mo
  const nat = natO > 0.001 && (
    <g data-obj="nat gateway">
      <g transform={`translate(0 ${-50 * (1 - fix)})`}><Appl x={nx} y={ny} kind="nat" s={S.s} o={natO} glow={natGlow + (b === G.b4 ? bump(A.since('lives'), 1.2) : 0)} /></g>
      {P ? <Txt x={nx} y={327} s={fs} w={700} o={A.p('fix', 0.4, 0.3) * mo}>NAT gateway</Txt>
        : <g opacity={A.p('fix', 0.4, 0.3) * mo}><Txt x={nx} y={228} s={fs} w={700}>NAT</Txt><Txt x={nx} y={250} s={fs} w={700}>gateway</Txt></g>}
    </g>
  )

  // ---- the comparison card (b9) ----
  const cmp = (() => {
    if (cols <= 0.001) return null
    const rowsC = [['Direction', 'ig1', 'Both ways', 'na1', P ? ['Out only', '(+ replies)'] : 'Out only (+ replies)'], ['Translation', 'ig2', '1 to 1', 'na2', 'Many to 1'], ['Used by', 'ig3', 'Public subnets', 'na3', 'Private subnets'], ['Typical use', 'ig4', 'Websites', 'na4', 'Updates'], [P ? ['Internet can', 'start one?'] : ['Internet can', 'start one?'], 'ig5', P ? 'Yes, if allowed' : 'Yes (if rules allow)', 'na5', 'No']]
    const C = P
      ? { x: 24, y: 120, w: 492, hh: 70, rh: 70, lx: 36, c1: 259.5, c2: 430.5, colX: [174, 345], hs: 19, vs: 19 }
      : { x: 40, y: 44, w: 880, hh: 70, rh: 76, lx: 60, c1: 455, c2: 765, colX: [300, 610], hs: 24, vs: 22 }
    const cy = i => C.y + C.hh + C.rh * i + C.rh / 2
    const q5 = A.p('q5', 0.4)
    return (
      <g opacity={cols} data-obj="comparison card">
        <rect x={C.x} y={C.y} width={C.w} height={C.hh + 5 * C.rh} rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
        {C.colX.map(x => <line key={x} x1={x} y1={C.y + 10} x2={x} y2={C.y + C.hh + 5 * C.rh - 10} stroke="var(--border)" strokeWidth="2" />)}
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={C.x + 10} y1={C.y + C.hh + C.rh * i} x2={C.x + C.w - 10} y2={C.y + C.hh + C.rh * i} stroke="var(--border)" strokeWidth="2" />)}
        {q5 > 0.001 && <rect x={C.x + 6} y={C.y + C.hh + C.rh * 4 + 4} width={C.colX[0] - C.x - 12} height={C.rh - 8} rx="8" fill={tint('var(--accent-blue)', 25)} opacity={q5} />}
        {P ? (
          <>
            <Txt x={C.c1} y={C.y + 30} s={C.hs} w={900}>Internet</Txt><Txt x={C.c1} y={C.y + 54} s={C.hs} w={900}>gateway</Txt>
            <Txt x={C.c2} y={C.y + 30} s={C.hs} w={900}>NAT</Txt><Txt x={C.c2} y={C.y + 54} s={C.hs} w={900}>gateway</Txt>
          </>
        ) : (
          <>
            <Txt x={C.c1} y={C.y + 44} s={C.hs} w={900}>Internet gateway</Txt>
            <Txt x={C.c2} y={C.y + 44} s={C.hs} w={900}>NAT gateway</Txt>
          </>
        )}
        {rowsC.map(([label, k1, v1, k2, v2], i) => (
          <g key={i}>
            {Array.isArray(label)
              ? label.map((l, j) => <Txt key={j} x={C.lx} y={cy(i) - 4 + (j - 0.5) * 24 + 4} s={P ? 19 : 21} w={800} anchor="start">{l}</Txt>)
              : <Txt x={C.lx} y={cy(i) + 7} s={P ? 19 : 21} w={800} anchor="start">{label}</Txt>}
            <Txt x={C.c1} y={cy(i) + 7} s={C.vs} w={P ? 700 : 800} o={A.p(k1, 0.4)}>{v1}</Txt>
            {Array.isArray(v2)
              ? v2.map((l, j) => <Txt key={j} x={C.c2} y={cy(i) + (j - 0.5) * 24 + 7} s={C.vs} w={700} o={A.p(k2, 0.4)}>{l}</Txt>)
              : <Txt x={C.c2} y={cy(i) + 7} s={C.vs} w={P ? 700 : 800} o={A.p(k2, 0.4)}>{v2}</Txt>}
          </g>
        ))}
      </g>
    )
  })()

  const D = P ? {
    head: [270, 512], nums: [[376, 164], [440, 244]], both: [410, 143, 410, 174], one: [374, 158],
    updGlow: [420, 117, 80, 26], wall: [300, 344, 200, 6], ask: [120, 414],
    noPub: [150, 444], lab8: [24, 528, 492, 56], expand: [36, 610], route: [36, 612],
    eph: [300, 446], hidden: [236, 412], still: [150, 446], pubRow: [36, 598],
    noMatch: [270, 600], dropX: [401, 282], okDb: [478, 372], noBackX: [330, 160],
    banner: [270, 508], started: [24, 150], fw: [150, 148], pat: [24, 44],
  } : {
    head: [44, 56], nums: [[460, 50], [850, 140]], both: [432, 194, 488, 194], one: [460, 60],
    updGlow: [330, 222, 96, 32], wall: [580, 292, 240, 7], ask: [540, 340],
    noPub: [805, 368], lab8: [40, 346, 390, 58], expand: [220, 304], route: [40, 280],
    eph: [330, 344], hidden: [762, 439], still: [676, 340], pubRow: [40, 462],
    noMatch: [235, 462], dropX: [806, 178], okDb: [770, 345], noBackX: [436, 196],
    banner: [235, 300], started: [235, 336], fw: [100, 236], pat: [695, 46],
  }

  return (
    <g>
      {baseSet({ P, S, t, reduced: R, o, lbl, hi, emptyO, emptyGlow, lockO: mo, lockGlint, custO: mo * (1 - lab9P), custGlow: b === G.b1 ? bump(A.since('come'), 1.2) : 0 })}
      {webLabel}
      {nat}
      {/* b0 */}
      {sealGlow > 0.001 && <rect x={S.vpc[0]} y={S.vpc[1]} width={S.vpc[2]} height={S.vpc[3]} rx="16" fill="none" stroke="var(--text-primary)" strokeWidth={3 + 5 * sealGlow} />}
      {numsO > 0.001 && D.nums.map(([x, y], i) => (
        <g key={i} opacity={numsO}>
          <circle cx={x} cy={y} r="13" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <Txt x={x} y={y + 7} s={19} w={900}>{i + 1}</Txt>
        </g>
      ))}
      {headO > 0.001 && <Txt x={D.head[0]} y={D.head[1]} s={P ? 21 : 22} w={900} anchor={P ? 'middle' : 'start'} o={headO}>Cloud gateways</Txt>}
      {/* b1 / b1b */}
      {bothO > 0.001 && (
        <g opacity={bothO}>
          <DoubleArrow x1={D.both[0]} y1={D.both[1]} x2={D.both[2]} y2={D.both[3]} />
        </g>
      )}
      {oneO > 0.001 && <Txt x={D.one[0]} y={D.one[1]} s={20} w={900} o={oneO}>1 : 1</Txt>}
      {findO > 0.001 && (
        <g opacity={findO}>
          <polyline points={ptsStr(K.custIgw)} fill="none" stroke="var(--success)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
          <Check x={P ? 190 : 192} y={P ? 150 : 128} o={1} />
        </g>
      )}
      {/* b2 / b2b: the database's problem */}
      {updGlow > 0.001 && <ellipse cx={D.updGlow[0]} cy={D.updGlow[1]} rx={D.updGlow[2]} ry={D.updGlow[3]} fill="var(--warning)" opacity={0.3 * updGlow * mo} />}
      {wallO > 0.001 && <rect x={D.wall[0]} y={D.wall[1]} width={D.wall[2]} height={D.wall[3]} rx="3" fill="var(--text-secondary)" opacity={wallO} data-obj="wall" />}
      <Qmark x={D.ask[0]} y={D.ask[1]} s={P ? 0.7 : 0.8} o={askO} />
      {/* b2b «reasoned»: praise for thinking about the reply (no red) */}
      <Check x={D.ask[0] + (P ? 32 : 38)} y={D.ask[1]} o={praiseO} />
      {trialP > 0.001 && trialO > 0.001 && <polyline points={ptsStr(partial(K.trial, trialP))} fill="none" stroke="var(--warning)" strokeWidth="3" strokeDasharray="8 6" strokeLinecap="round" opacity={trialO * mo} />}
      {replyP > 0.001 && replyO > 0.001 && (
        <g opacity={replyO * mo}>
          <Arrow x1={K.reply[0][0]} y1={K.reply[0][1]} x2={mix(K.reply[0][0], K.reply[1][0], replyP)} y2={mix(K.reply[0][1], K.reply[1][1], replyP)} w={3} c="var(--text-primary)" />
          {noBackX > 0.001 && <g opacity={noBackX}><XBadge x={D.noBackX[0]} y={D.noBackX[1]} tone="neutral" /></g>}
        </g>
      )}
      {linkO > 0.001 && <polyline points={ptsStr(K.link)} fill="none" stroke="var(--text-secondary)" strokeWidth="2" opacity={linkO * mo} />}
      {noPubO > 0.001 && (P
        ? <Pill x={D.noPub[0]} y={D.noPub[1]} text="no public address" s={19} c="var(--text-primary)" o={noPubO} />
        : (
          <g opacity={noPubO}>
            <rect x={D.noPub[0] - 58} y={D.noPub[1] - 28} width={116} height={56} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
            <Txt x={D.noPub[0]} y={D.noPub[1] - 5} s={19} w={800}>no public</Txt>
            <Txt x={D.noPub[0]} y={D.noPub[1] + 18} s={19} w={800}>address</Txt>
          </g>
        ))}
      {lab8O > 0.001 && (
        <g opacity={lab8O} data-obj="lab 8 step 7">
          <rect x={D.lab8[0]} y={D.lab8[1]} width={D.lab8[2]} height={D.lab8[3]} rx="10" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.5" />
          <Txt x={D.lab8[0] + 14} y={D.lab8[1] + 23} s={19} w={900} anchor="start">Lab 8 · step 7:</Txt>
          <Txt x={D.lab8[0] + 14} y={D.lab8[1] + 46} s={19} w={700} anchor="start">the private subnet&apos;s other problem</Txt>
        </g>
      )}
      {expandO > 0.001 && (P ? (
        <g opacity={expandO}>
          <Txt x={D.expand[0]} y={D.expand[1]} s={19} w={900} anchor="start">NAT = network</Txt>
          <Txt x={D.expand[0]} y={D.expand[1] + 24} s={19} w={900} anchor="start">address translation</Txt>
        </g>
      ) : <Pill x={D.expand[0]} y={D.expand[1]} text="NAT = network address translation" s={19} c="var(--text-primary)" o={expandO} />)}
      {routeRowO > 0.001 && (
        <g opacity={routeRowO * (1 - expandO)} data-obj="private route row">
          <Txt x={D.route[0] + (P ? 0 : 4)} y={D.route[1]} s={19} w={700} anchor="start" fill="var(--text-secondary)">Private route table</Txt>
          <rect x={D.route[0] - (P ? 8 : 0)} y={D.route[1] + 8} width={P ? 300 : 300} height={30} rx="7" fill={tint('var(--warning)', 10 + 30 * routeFlash)} stroke="var(--text-secondary)" strokeWidth="2" />
          <Txt x={D.route[0] + (P ? 4 : 12)} y={D.route[1] + 29} s={19} w={700} mono anchor="start">0.0.0.0/0</Txt>
          <Txt x={D.route[0] + (P ? 118 : 126)} y={D.route[1] + 29} s={19} w={800} anchor="start">→ NAT gateway</Txt>
        </g>
      )}
      {sendsP > 0.001 && sendsO > 0.001 && b < G.b9 && (
        <g opacity={sendsO * mo}>
          <polyline points={ptsStr(partial(K.sends, sendsP))} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
          {sendsP >= 1 && <Arrow x1={K.sends[K.sends.length - 2][0]} y1={K.sends[K.sends.length - 2][1]} x2={K.sends[K.sends.length - 1][0]} y2={K.sends[K.sends.length - 1][1]} w={3} c="var(--text-primary)" />}
        </g>
      )}
      {/* b3–b6: the update request, step by step */}
      {tenO > 0.001 && (P
        ? <rect x={286} y={399} width={116} height={26} rx="7" fill="var(--warning)" opacity={0.35 * tenO} />
        : <rect x={640} y={423} width={120} height={24} rx="7" fill="var(--warning)" opacity={0.35 * tenO} />)}
      <Pill x={D.eph[0]} y={D.eph[1]} text="1.1" s={19} c="var(--text-secondary)" o={ephO} />
      {transTable}
      <Pill x={D.hidden[0]} y={D.hidden[1]} text="hidden" anchor={P ? 'end' : 'start'} s={19} c="var(--text-primary)" o={hiddenO * mo} />
      {livesO > 0.001 && <rect x={nx - 42} y={ny - 30} width={84} height={60} rx="14" fill="none" stroke="var(--warning)" strokeWidth="3" opacity={livesO * mo} />}
      {pubRowO > 0.001 && (
        <g opacity={pubRowO * (1 - A.p('notpub', 0.4, 1.0))} data-obj="public route row">
          <Txt x={D.pubRow[0] + (P ? 0 : 4)} y={D.pubRow[1]} s={19} w={700} anchor="start" fill="var(--text-secondary)">Public route table</Txt>
          <rect x={D.pubRow[0] - (P ? 8 : 0)} y={D.pubRow[1] + 8} width={P ? 330 : 340} height={30} rx="7" fill={tint('var(--warning)', 10 + 30 * pubRowFlash)} stroke="var(--text-secondary)" strokeWidth="2" />
          <Txt x={D.pubRow[0] + (P ? 4 : 12)} y={D.pubRow[1] + 29} s={19} w={700} mono anchor="start">0.0.0.0/0</Txt>
          <Txt x={D.pubRow[0] + (P ? 118 : 126)} y={D.pubRow[1] + 29} s={19} w={800} anchor="start">→ Internet gateway</Txt>
        </g>
      )}
      {stillO > 0.001 && <Pill x={D.still[0]} y={D.still[1]} text="still private" anchor={P ? 'middle' : 'end'} s={19} c="var(--text-primary)" o={stillO * mo} />}
      {privGlow > 0.001 && <rect x={S.priv[0]} y={S.priv[1]} width={S.priv[2]} height={S.priv[3]} rx="12" fill="none" stroke="var(--warning)" strokeWidth="5" opacity={0.6 * privGlow * (1 - A.p('#7', 0.4))} />}
      <Check x={D.okDb[0]} y={D.okDb[1]} o={okDb * (1 - A.p('#8', 0.3))} />
      <Person P={P} S={S} who="attacker" o={attO} />
      {noMatchO > 0.001 && <Pill x={D.noMatch[0]} y={D.noMatch[1]} text="no match" s={19} c="var(--text-primary)" o={noMatchO} />}
      {dropX > 0.001 && <g opacity={dropX}><XBadge x={D.dropX[0]} y={D.dropX[1]} tone="neutral" /><Txt x={D.dropX[0] - 26} y={D.dropX[1] + 7} s={19} w={800} anchor="end">dropped</Txt></g>}
      {exDots.map((d, i) => <Dot key={i} pos={d.pos} o={d.o} />)}
      <Dot pos={dot} o={dotO * mo} />
      {chip && <PktChip x={chip.at[0]} y={chip.at[1]} lab={chip.lab} labAlt={chip.labAlt} altO={chip.altO || 0} ip={chip.ip} port={chip.port} o={(chip.o ?? 1) * mo} glow={chip.glow || 0} old={chip.old} oldO={chip.oldO || 0} strike={chip.strike || 0} hlO={chip.hlO || 0} />}
      {fly}
      {card && <Card P={P} x={card.at[0]} y={card.at[1]} w={cw} lab={card.lab} val={card.val} o={card.o * mo * (card.at[2] ?? 1)} glow={card.glow || 0} oldVal={card.oldVal} oldO={card.oldO || 0} strike={card.strike || 0} hl={card.hl} hlO={card.hlO || 0} note={card.note} noteO={card.noteO || 0} />}
      {/* b7: out, but never in */}
      {bannerO > 0.001 && <OutPill x={D.banner[0]} y={D.banner[1]} o={bannerO} p={bannerP} P={P} />}
      {startedO > 0.001 && <Txt x={D.started[0]} y={D.started[1]} s={19} w={800} anchor={P ? 'start' : 'middle'} o={startedO * (P ? 1 - A.p('stateful', 0.25) : 1)}>started inside → back in ✓</Txt>}
      {fwO > 0.001 && (
        <g opacity={fwO * ov} data-obj="stateful firewall callback">
          <g transform={P ? `translate(${D.fw[0]} ${D.fw[1]}) scale(0.8) translate(${-D.fw[0]} ${-D.fw[1]})` : undefined}><Firewall x={D.fw[0]} y={D.fw[1]} /></g>
          <g transform={`translate(${D.fw[0] + (P ? 48 : 58)} ${D.fw[1]})`}>
            <rect x={-12} y={-15} width={24} height={30} rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
            {[-6, 1, 8].map(dy => <line key={dy} x1={-6} y1={dy} x2={6} y2={dy} stroke="var(--text-primary)" strokeWidth="2" />)}
          </g>
          <Pill x={P ? D.fw[0] + 100 : D.fw[0]} y={P ? D.fw[1] + 2 : D.fw[1] - 42} text="1.2" s={19} c="var(--text-primary)" />
        </g>
      )}
      {patO > 0.001 && (P ? (
        <g opacity={patO}>
          <Txt x={D.pat[0]} y={D.pat[1]} s={19} w={900} anchor="start">PAT = port address</Txt>
          <Txt x={D.pat[0]} y={D.pat[1] + 22} s={19} w={900} anchor="start">translation (2.1)</Txt>
        </g>
      ) : <Pill x={D.pat[0]} y={D.pat[1]} text="PAT = port address translation (2.1)" s={19} c="var(--text-primary)" fill={tint('var(--accent-blue)', 18)} o={patO} />)}
      {/* b8: Lab 9 (phone: a card over the top band, so the translation table stays visible below the map) */}
      {lab9O > 0.001 && (P ? (
        <g opacity={lab9O} data-obj="lab 9 card">
          <rect x={24} y={28} width={492} height={140} rx="12" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.5" />
          <Txt x={40} y={54} s={20} w={900} anchor="start">Lab 9 · The NAT Gateway</Txt>
          <Router x={378} y={47} s={0.5} o={cgwO} />
          {cgwO > 0.001 && <Txt x={400} y={54} s={19} w={800} anchor="start" o={cgwO}>CloudGW</Txt>}
          {playsO > 0.001 && <Txt x={40} y={80} s={19} w={800} anchor="start" o={playsO}>In the lab: CloudGW = the edge</Txt>}
          {addrO > 0.001 && <Txt x={40} y={105} s={19} w={800} anchor="start" o={addrO}>Public: <tspan fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">{ip}</tspan></Txt>}
          {namesO > 0.001 && (
            <g opacity={namesO}>
              <Txt x={40} y={131} s={19} w={700} anchor="start">Router&apos;s names: inside global = public</Txt>
              <Txt x={40} y={154} s={19} w={700} anchor="start">inside local = private</Txt>
            </g>
          )}
        </g>
      ) : (
        <g opacity={lab9O} data-obj="lab 9 strip">
          <rect x={40} y={262} width={390} height={64} rx="12" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.5" />
          <Txt x={56} y={286} s={19} w={900} anchor="start">Lab 9 · The NAT Gateway</Txt>
          <Router x={326} y={280} s={0.5} o={cgwO} />
          {cgwO > 0.001 && <Txt x={346} y={287} s={19} w={800} anchor="start" o={cgwO}>CloudGW</Txt>}
          {addrO > 0.001 && <Txt x={56} y={314} s={19} w={800} anchor="start" o={addrO}>Public address: <tspan fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">{ip}</tspan></Txt>}
        </g>
      ))}
      {!P && playsO > 0.001 && <Pill x={695} y={46} text="In the lab: CloudGW plays the whole edge" s={19} c="var(--text-primary)" fill={tint('var(--accent-blue)', 18)} o={playsO} />}
      {!P && namesO > 0.001 && (
        <g opacity={namesO} data-obj="router names note">
          <rect x={40} y={462} width={390} height={50} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
          <Txt x={54} y={482} s={19} w={700} anchor="start">Router&apos;s names: inside global = public</Txt>
          <Txt x={54} y={504} s={19} w={700} anchor="start">inside local = private</Txt>
        </g>
      )}
      {cmp}
    </g>
  )
}

registerAnims({ 'vpc-build': VpcBuild, 'nat-gw': NatGw })
