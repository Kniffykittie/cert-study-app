'use client'
// Chapter 1.3 video scenes, part E: scaling (`autoscale`), multitenancy (`tenants`) and the final day in Brightwater's
// cloud (`cloud-day`). Source of truth: docs/video-plans/network-plus-1-3.md, scenes 14–16. The shared drawings (VpcMap,
// MiniChart, OutPill) come from np-1-3.js so the callbacks are literally the same pictures.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Appl, Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { VpcMap, vpcSlots, MiniChart, OutPill, mapShift } from '@/components/guide/lessonAnims/np-1-3'

const { Txt, Device, Pill, Check, Arrow, Burst, XBadge, Qmark, tint, clamp, mix, bump, typed, along } = KIT

const lin = x => x
const lerp = (a, b, k) => a.map((v, i) => mix(v, b[i], k))
const ptsStr = pts => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
// a thing shown in one beat that fades out when beat `end` starts
const until = (A, end, d = 0.4) => 1 - A.p('#' + end, d)
// position along consecutive legs [[points, progress], …]: the first unfinished leg decides
function walk(legs) {
  for (const [pts, p] of legs) if (p < 1) return along(pts, p)
  const last = legs[legs.length - 1][0]
  return last[last.length - 1]
}

// ---------- small drawings used only here ----------

function ClockPill({ x, y, text, o = 1, w = 160, s = 20, pop = 0 }) {
  if (o <= 0.001) return null
  const cx = x - w / 2 + 20
  return (
    <g opacity={o} data-obj="clock" transform={`translate(${x} ${y}) scale(${1 + 0.08 * pop}) translate(${-x} ${-y})`}>
      <rect x={x - w / 2} y={y - 17} width={w} height="34" rx="17" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      <circle cx={cx} cy={y} r="10" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
      <path d={`M ${cx} ${y - 6} L ${cx} ${y} L ${cx + 5} ${y + 3}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
      <Txt x={x + 12} y={y + 7} s={s} w={800}>{text}</Txt>
    </g>
  )
}

function Gear({ x, y, r = 13, rot = 0, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`}>
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x="-3.5" y={-r - 5} width="7" height="8" rx="1.5" fill="var(--text-primary)" transform={`rotate(${i * 45})`} />)}
      <circle r={r} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="3" />
      <circle r={r * 0.38} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
    </g>
  )
}

function RestartIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  const r = 16, a0 = -0.5, a1 = 4.2
  const [sx, sy] = [x + r * Math.cos(a0), y + r * Math.sin(a0)]
  const [ex, ey] = [x + r * Math.cos(a1), y + r * Math.sin(a1)]
  const tx = -Math.sin(a1), ty = Math.cos(a1)
  return (
    <g opacity={o} data-obj="restart">
      <path d={`M ${sx} ${sy} A ${r} ${r} 0 1 1 ${ex} ${ey}`} fill="none" stroke="var(--text-primary)" strokeWidth="3.5" strokeLinecap="round" />
      <path d={`M ${ex + tx * 8} ${ey + ty * 8} L ${ex - ty * 7} ${ey + tx * 7} L ${ex + ty * 7} ${ey - tx * 7} Z`} fill="var(--text-primary)" />
    </g>
  )
}

function Spinner({ x, y, t, o = 1, reduced, r = 11 }) {
  if (o <= 0.001) return null
  const a = reduced ? 0 : t * 360
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a})`}>
      <circle r={r} fill="none" stroke="var(--text-secondary)" strokeWidth="3" opacity="0.35" />
      <path d={`M ${r} 0 A ${r} ${r} 0 0 1 0 ${r}`} fill="none" stroke="var(--text-primary)" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  )
}

// a bill meter: v 0 (needle left, low) … 1 (needle right, high)
function Meter({ x, y, r, v, o = 1, label, s = 20 }) {
  if (o <= 0.001) return null
  const th = Math.PI * (1 - clamp(v))
  return (
    <g opacity={o} data-obj="bill meter">
      <path d={`M ${x - r} ${y} A ${r} ${r} 0 0 1 ${x + r} ${y}`} fill="none" stroke="var(--text-secondary)" strokeWidth="7" strokeLinecap="round" />
      {[0.1, 0.3, 0.5, 0.7, 0.9].map(k => {
        const a = Math.PI * (1 - k)
        return <line key={k} x1={x + (r - 14) * Math.cos(a)} y1={y - (r - 14) * Math.sin(a)} x2={x + (r - 6) * Math.cos(a)} y2={y - (r - 6) * Math.sin(a)} stroke="var(--text-secondary)" strokeWidth="2" />
      })}
      <line x1={x} y1={y} x2={x + (r - 10) * Math.cos(th)} y2={y - (r - 10) * Math.sin(th)} stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" />
      <circle cx={x} cy={y} r="6" fill="var(--text-primary)" />
      {label && <Txt x={x} y={y - r - 16} s={s} w={800}>{label}</Txt>}
    </g>
  )
}

function Hand({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="hand cursor">
      <path d="M 0 0 L 0 28 L 7 21 L 12 33 L 18 30 L 13 19 L 23 19 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
    </g>
  )
}

function House({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="house">
      <path d="M -20 0 L 0 -18 L 20 0 L 20 20 L -20 20 Z" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" strokeLinejoin="round" />
      <rect x="-5" y="7" width="10" height="13" fill="var(--text-secondary)" opacity="0.5" />
    </g>
  )
}

function KeyIcon({ x, y, c, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke={c} strokeWidth="3.5" strokeLinecap="round">
      <circle cx="-9" cy="0" r="7" />
      <path d="M -2 0 L 14 0 M 9 0 L 9 6 M 14 0 L 14 6" />
    </g>
  )
}

function Gavel({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="gavel">
      <g transform="rotate(-35)">
        <rect x="-14" y="-20" width="28" height="13" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
        <line x1="0" y1="-7" x2="0" y2="16" stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" />
      </g>
      <line x1="-14" y1="20" x2="14" y2="20" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

function Person({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="attacker">
      <circle cx={x} cy={y - 8} r="8" fill="none" stroke="var(--text-primary)" strokeWidth="3" />
      <path d={`M ${x - 15} ${y + 16} Q ${x - 15} ${y + 2} ${x} ${y + 2} Q ${x + 15} ${y + 2} ${x + 15} ${y + 16}`} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

function MapPin({ x, y, o = 1, chosen = 0, drop = 1 }) {
  if (o <= 0.001) return null
  const dy = -(1 - drop) * 24
  return (
    <g opacity={o} transform={`translate(${x} ${y + dy})`}>
      <path d="M 0 0 C -3 -8 -11 -13 -11 -22 A 11 11 0 1 1 11 -22 C 11 -13 3 -8 0 0 Z" fill={chosen > 0.5 ? 'var(--accent-blue)' : 'var(--surface)'} stroke="var(--text-primary)" strokeWidth="2.5" />
      <circle cx="0" cy="-22" r="4" fill={chosen > 0.5 ? 'var(--surface)' : 'var(--text-primary)'} />
    </g>
  )
}

// a small building (private cloud / data center) with windows; optional lock on the door
function Building({ x, y, w, h, o = 1, lock = 0 }) {
  if (o <= 0.001) return null
  const cols = 3, rows = Math.max(2, Math.floor((h - 30) / 22))
  return (
    <g opacity={o} data-obj="private cloud">
      <rect x={x} y={y} width={w} height={h} rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      {Array.from({ length: rows * cols }, (_, i) => {
        const c = i % cols, r = Math.floor(i / cols)
        return <rect key={i} x={x + 12 + c * ((w - 24) / cols)} y={y + 10 + r * 22} width={(w - 24) / cols - 8} height="12" rx="2" fill={tint('var(--accent-blue)', 30)} />
      })}
      {lock > 0.001 && <g opacity={lock} transform={`translate(${x + w / 2} ${y + h - 14}) scale(0.62)`}><Glyph kind="lock" c="var(--text-primary)" /></g>}
    </g>
  )
}

// a tunnel tube along a polyline (np-1-2b's VPN tube, extended to a bend)
function Tube({ pts, w = 26, o = 1 }) {
  if (o <= 0.001) return null
  const d = ptsStr(pts)
  return (
    <g opacity={o} data-obj="vpn tunnel">
      <polyline points={d} fill="none" stroke="var(--text-primary)" strokeWidth={w + 4} strokeLinejoin="round" strokeLinecap="round" opacity="0.7" />
      <polyline points={d} fill="none" stroke="var(--background)" strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={d} fill="none" stroke="var(--text-secondary)" strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity="0.22" />
    </g>
  )
}

// a database that isn't there: a dashed cylinder outline
function GhostDb({ x, y, rx, h, o = 1 }) {
  if (o <= 0.001) return null
  const ry = rx * 0.32, top = y - h / 2, bot = y + h / 2
  return (
    <g opacity={o} data-obj="ghost database" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="6 5">
      <ellipse cx={x} cy={top} rx={rx} ry={ry} />
      <path d={`M ${x - rx} ${top} L ${x - rx} ${bot} A ${rx} ${ry} 0 0 0 ${x + rx} ${bot} L ${x + rx} ${top}`} />
    </g>
  )
}

function LockBadge({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <g transform={`translate(${x} ${y + 1}) scale(0.62)`}><Glyph kind="lock" c="var(--text-primary)" /></g>
    </g>
  )
}

// a packet: a hollow ring (it never hides the label it passes over)
function Dot({ x, y, o = 1, c = 'var(--accent-blue)', r = 8 }) {
  if (o <= 0.001) return null
  return <circle cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth="4.5" opacity={o} data-obj="packet" />
}

function UpDown({ x, y, o = 1, h = 26 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <Arrow x1={x - 9} y1={y + h / 2} x2={x - 9} y2={y - h / 2} w={3} />
      <Arrow x1={x + 9} y1={y - h / 2} x2={x + 9} y2={y + h / 2} w={3} />
    </g>
  )
}

// a taller-or-shorter server (scale up), anchored at its bottom
function TallServer({ x, yb, w, h, t, reduced, o = 1 }) {
  if (o <= 0.001) return null
  const bays = Math.max(2, Math.floor((h - 16) / 22))
  return (
    <g opacity={o} data-obj="server">
      <rect x={x - w / 2} y={yb - h} width={w} height={h} rx="7" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      {Array.from({ length: bays }, (_, i) => (
        <g key={i}>
          <rect x={x - w / 2 + 9} y={yb - h + 10 + i * 22} width={w - 18} height="12" rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.2" />
          <circle cx={x + w / 2 - 17} cy={yb - h + 16 + i * 22} r="2.4" fill="var(--success)" opacity={reduced ? 1 : 0.35 + 0.65 * Math.abs(Math.sin(t * (1.4 + i * 0.6)))} />
        </g>
      ))}
    </g>
  )
}

const ln = (x1, y1, x2, y2, extra = {}) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--text-secondary)" strokeWidth="2.5" {...extra} />

// ======================================================================================================================
// 14 · scaling — Scalability and elasticity (`autoscale`)
// ======================================================================================================================

// the morning's load curve: u 0..1 runs 8 a.m. → 1 p.m. (not to scale: the 8:00–8:20 rush gets the room it needs)
const LOAD = [[0, 25], [0.1, 27], [0.27, 66], [0.32, 74], [0.4, 80], [0.5, 78], [0.58, 74], [0.66, 55], [0.74, 42], [0.8, 27], [0.9, 20], [1, 18]]
function loadAt(u) {
  for (let i = 1; i < LOAD.length; i++) {
    if (u <= LOAD[i][0]) { const [u0, l0] = LOAD[i - 1], [u1, l1] = LOAD[i]; return mix(l0, l1, (u - u0) / (u1 - u0)) }
  }
  return LOAD[LOAD.length - 1][1]
}
const FILL_AT = [0.36, 0.42, 0.48, 0.56] // servers 3–6 start (8:05, 8:10, 8:15, 8:20)
const EMPTY_AT = [0.97, 0.93, 0.89, 0.85] // servers 3–6 removed (6 first), one per 15 minutes under 30%
const CLOCK = [[0, '8:00 a.m.'], [0.36, '8:05 a.m.'], [0.42, '8:10 a.m.'], [0.48, '8:15 a.m.'], [0.56, '8:20 a.m.']]
// from «afternoon» the clock reads 1:00 p.m. and then steps with each removal
const PM = [[0.85, '1:15 p.m.'], [0.89, '1:30 p.m.'], [0.93, '1:45 p.m.'], [0.97, '2:00 p.m.']]
const clockAt = (u, pm) => (pm ? PM : CLOCK).reduce((txt, [k, s]) => (u >= k ? s : txt), pm ? '1:00 p.m.' : CLOCK[0][1])
// MiniChart's data, repeated so the glow can sit exactly on its steps
const WEEKS = 52
const BASE = Array.from({ length: WEEKS }, (_, i) => 0.24 + 0.05 * Math.sin(i * 1.7) + 0.03 * Math.cos(i * 0.9))
const SPRING = i => i >= 9 && i <= 14
const stepV = i => Math.min(0.86, Math.ceil((BASE[i] * (SPRING(i) ? 3 : 1) + 0.06) * 10) / 10)

function Autoscale({ A, P }) {
  const b = A.b, t = A.t, R = A.reduced
  const fs = P ? 20 : 21

  // ---- b0 opening: the cold-open year chart is back (Problem 1, the spring rush), then hands over to the two words
  const OC = P ? { x: 50, y: 200, w: 440, h: 200, hdr: [50, 172] } : { x: 240, y: 150, w: 480, h: 180, hdr: [240, 124] }
  const ocO = b === 0 ? (0.35 + 0.65 * A.p('back0', 0.5)) * (1 - A.p('words', 0.35)) : 0
  const rushP = A.p('rush0', 0.5)
  const obw = OC.w / WEEKS
  const spk = [OC.x + 9 * obw - 4, OC.x + 15 * obw + 4]
  // ---- b0: two words, "=" becomes "≠", Scalability rises to the title
  const cards = A.p('words', 0.5, 0.2, backOut)
  const rise = A.p('scalability', 0.9, 0, easeInOut)
  const toEl = A.p('elasticity', 0.6)
  const tPos = P ? [270, 56] : [480, 60]
  const cA = P ? [270, 250] : [320, 280], cB = P ? [270, 440] : [640, 280], eqP = P ? [270, 360] : [480, 294]
  const scX = mix(cA[0], tPos[0], rise), scY = mix(cA[1], tPos[1], rise), scS = mix(36, P ? 30 : 32, rise)
  const card = (x, y, o) => o > 0.001 && <rect x={x - 140} y={y - 42} width="280" height="84" rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" opacity={o} />
  const neq = A.p('doesnt', 0.4)
  const eqO = A.p('same', 0.4) * (1 - rise)

  // ---- b0–b2: the two panels
  const panO = A.p('ways', 0.5) * until(A, 3, 0.5)
  const pL = P ? [30, 84, 480, 256] : [40, 100, 420, 355]
  const pR = P ? [30, 356, 480, 274] : [500, 100, 420, 355]
  const upO = panO * A.p('up', 0.4), outO = panO * A.p('out', 0.4)
  const srv = P ? { x: 200, yb: 318, w: 66, h0: 82, h1: 150 } : { x: 250, yb: 415, w: 84, h0: 110, h1: 200 }
  // scale down (b2) takes it back one size
  const srvH = mix(srv.h0, srv.h1, A.p('bigger', 1.0, 0, easeInOut) - 0.4 * A.p('sdown', 0.8, 0, easeInOut))
  const ceilY = srv.yb - srv.h1 - 10
  const ceilP = A.p('ceiling', 0.7, 0, easeInOut)
  const xs4 = P ? [135, 225, 315, 405] : [575, 665, 755, 845]
  const sy = P ? 566 : 372, ss = P ? 0.6 : 0.65
  const lb = P ? [270, 440] : [710, 210]
  const lbO = A.p('balancer', 0.5)
  const failO = A.p('failing', 0.4)
  // scale in (b2) removes the right-hand server again
  const srvO = i => (i === 1 || i === 2 ? 1 : A.p('more', 0.45, i === 0 ? 0 : 0.25, backOut)) * (i === 3 ? 1 - A.p('sin', 0.6, 0, easeInOut) : 1)
  const failed = A.on('failing')

  // ---- b3+: elasticity title, the busy-ness chart
  const C = P ? { x0: 80, x1: 500, y0: 128, y1: 318, ylab: [80, 108], clock: [432, 108], cw: 150, time: [500, 338] } : { x0: 100, x1: 505, y0: 162, y1: 392, ylab: [100, 146], clock: [436, 140], cw: 160, time: [505, 418] }
  const yv = v => C.y1 - (v / 100) * (C.y1 - C.y0)
  const chO = A.p('watches', 0.4) * (1 - A.p('remember', 0.5))
  const axP = A.p('watches', 0.8, 0, easeInOut)
  const th70 = A.p('threshold', 0.6, 0, easeInOut), th30 = A.p('falls', 0.6, 0, easeInOut)

  // ---- b4: the rule card and the 8 server slots
  const cardO = A.p('#4', 0.5) * (1 - A.p('remember', 0.5))
  const chipO = A.p('autoscaling', 0.4) * (1 - A.p('remember', 0.5))
  const RC = P ? { box: [24, 348, 492, 112], chip: [40, 376], l1: [40, 414], l2: [40, 444], min: [410, 381], max: [418, 381] } : { box: [560, 120, 360, 148], chip: [576, 152], l1: [580, 194], l2: [580, 224], min: [580, 254], max: [640, 254] }
  const rowO = A.p('fewer', 0.5) * until(A, 7, 0.5)
  const slotX = i => (P ? 67 + 58 * i : 582.5 + 45 * i)
  const slotY = P ? 510 : 352
  const slotW = P ? 44 : 38, slotH = 60, srvS = P ? 0.45 : 0.55
  // b5: the morning, driven by one progress value u (the line is the one main mover; servers and clock follow it)
  const u = 0.1 * A.p('eight', 0.8, 0, lin) + 0.17 * A.p('surge', 1.2, 0, lin) + 0.07 * A.p('s70', 0.6, 0, lin) + 0.2 * A.p('added', 1.8, 0, lin)
    + 0.06 * A.p('six', 0.6, 0, lin) + 0.22 * A.p('afternoon', 1.4, 0, lin) + 0.18 * A.p('shrinks', 1.3, 0, lin)
  const pm = A.on('afternoon')
  const nOn = Array.from({ length: 8 }, (_, i) => i).filter(i => (i < 2 ? 1 : i > 5 ? 0 : (u >= FILL_AT[i - 2] && u < EMPTY_AT[i - 2]) ? 1 : 0)).length
  const countO = A.p('#5', 0.4) * until(A, 7, 0.5)
  const filled = i => (i < 2 ? 1 : i > 5 ? 0 : clamp((u - FILL_AT[i - 2]) / 0.012) - clamp((u - EMPTY_AT[i - 2]) / 0.012))
  const b4O = until(A, 5)
  const why = A.p('why', 0.4) * (1 - A.p('fails', 0.3))
  const failsO = A.p('fails', 0.4) * b4O
  const othO = A.p('oth', 0.4) * b4O
  const newO = A.p('new', 0.4) * b4O
  const startO = A.p('start', 0.4) * b4O
  const spareP = A.p('spare', 0.5)
  const tag1 = P ? [40, 578, 'start'] : [627.5, 416, 'middle']
  const tag2 = P ? [40, 608, 'start'] : [672.5, 446, 'middle']

  // ---- b6: the cold-open chart returns, capacity follows the bars, the bill drops
  const MC = P ? { x: 40, y: 112, w: 460, h: 196 } : { x: 60, y: 150, w: 450, h: 240 }
  const mcO = A.p('remember', 0.6, 0.2)
  // the "idle" label fades first so the stepped line never draws across it
  const stepped = A.p('follows', 1.4, 0.3, easeInOut)
  const mtop = v => MC.y + MC.h - v * MC.h
  const bw = MC.w / WEEKS
  const glowSeg = (pick, o) => o > 0.001 && (
    <g opacity={o}>
      {Array.from({ length: WEEKS }, (_, i) => pick(i) && <line key={i} x1={MC.x + i * bw} y1={mtop(stepV(i))} x2={MC.x + (i + 1) * bw} y2={mtop(stepV(i))} stroke="var(--accent-blue)" strokeWidth="10" strokeLinecap="round" opacity="0.4" />)}
    </g>
  )
  const mostO = A.p('most', 0.5) * (1 - 0.6 * A.p('spring', 0.5)) * until(A, 7)
  const springO = A.p('spring', 0.5) * until(A, 7)
  const ME = P ? { x: 210, y: 452, r: 52, label: [210, 384], dollar: [90, 438], solved: [400, 426] } : { x: 720, y: 242, r: 66, label: [720, 160], dollar: [842, 226], solved: [720, 292] }
  const meterO = A.p('metered', 0.5) * until(A, 7, 0.5)
  const needle = 0.85 - 0.3 * A.p('metered', 1.2, 0.4, easeInOut) - 0.15 * A.p('removing', 0.6, 0.5) - 0.28 * A.p('paying', 0.8, 0, easeInOut)
  const dollarO = A.p('metered', 0.4, 0.3) * (1 - A.p('gone', 0.6))
  const solvedO = A.p('solved', 0.4) * until(A, 7, 0.5)
  const outSlide = A.p('removing', 0.9, 0.3, easeInOut)
  const outSrvO = A.p('removing', 0.25) * (1 - outSlide)

  // ---- b7: by hand vs automatic, the nested circles
  const marchX = MC.x + (2.5 * MC.w) / 12
  const handY = P ? 378 : 462
  const hp = A.p('hand', 1.4, 0, easeInOut)
  const handX = mix(P ? 500 : 900, marchX, hp)
  const handO = A.p('hand', 0.3) * (1 - A.p('hand', 0.4, 1.7))
  const handSrvO = A.p('hand', 0.3)
  const tagO = A.p('elastic', 0.4)
  const outerO = A.p('system', 0.5), innerO = A.p('system', 0.5, 0.45)
  const CI = P ? { x: 270, oy: 548, or: 92, iy: 574, ir: 46 } : { x: 740, oy: 330, or: 150, iy: 372, ir: 74 }

  return (
    <g>
      {/* b0: the cold-open chart is the set from the first frame (dim), lit on «back», the spike called out on «rush» */}
      {ocO > 0.001 && (
        <g opacity={ocO} data-obj="problem 1 chart">
          <Txt x={OC.hdr[0]} y={OC.hdr[1]} s={22} w={900} anchor="start" o={A.p('back0', 0.4)}>Problem 1</Txt>
          <MiniChart x={OC.x} y={OC.y} w={OC.w} h={OC.h} grow={1} spike={1} axis={1} P={P} />
          {rushP > 0.001 && <g opacity={rushP}>
            <rect x={spk[0]} y={OC.y + OC.h * 0.08} width={spk[1] - spk[0]} height={OC.h * 0.92 + 4} rx="8" fill="none" stroke="var(--text-primary)" strokeWidth={2.5 + 1.5 * bump(A.since('rush0'), 0.6)} strokeDasharray="7 5" />
            <Pill x={spk[1] + 14} y={OC.y + OC.h * 0.32} text="spring rush" anchor="start" s={20} c="var(--text-primary)" />
          </g>}
        </g>
      )}
      {/* b0: the two word cards → the title */}
      {b <= 3 && (
        <g opacity={(1 - toEl) * (b === 0 ? Math.min(1, cards) : 1)} data-obj="scalability">
          {card(scX, scY, 1 - rise)}
          <Txt x={scX} y={scY + scS * 0.35} s={scS} w={900}>Scalability</Txt>
        </g>
      )}
      {b === 0 && cards > 0.001 && (
        <g opacity={Math.min(1, cards) * (1 - A.p('scalability', 0.3))} data-obj="elasticity">
          {card(cB[0], cB[1], 1)}
          <Txt x={cB[0]} y={cB[1] + 13} s={36} w={900}>Elasticity</Txt>
        </g>
      )}
      {eqO > 0.001 && (
        <g opacity={eqO}>
          <g transform={`translate(${eqP[0]} ${eqP[1] - 16}) scale(${1 + 0.25 * bump(A.since('doesnt'), 0.4)}) translate(${-eqP[0]} ${-eqP[1] + 16})`}>
            <Txt x={eqP[0]} y={eqP[1]} s={46} w={900} fill={neq > 0.5 ? 'var(--warning)' : 'var(--text-primary)'}>{neq > 0.5 ? '≠' : '='}</Txt>
          </g>
        </g>
      )}

      {/* b0: the definition under the title, gone when the two panels arrive */}
      {b === 0 && A.p('scalability', 0.4, 0.5) > 0.001 && (() => {
        const dO = A.p('scalability', 0.4, 0.5) * (1 - A.p('ways', 0.4))
        const cx = P ? 270 : 480, y1 = P ? 210 : 190, y2 = P ? 252 : 234, sy0 = P ? 380 : 350
        return <g opacity={dO} data-obj="definition">
          <Txt x={cx} y={y1} s={P ? 26 : 30} w={900}>Handle more work</Txt>
          <Txt x={cx} y={y2} s={P ? 24 : 26} w={800} o={A.p('adding0', 0.4)}>by adding resources</Txt>
          {[-1, 0, 1].map(k => {
            const o = A.p('adding0', 0.45, 0.3 + 0.25 * (k + 1), backOut)
            const x = cx + k * (P ? 90 : 110)
            return o > 0.001 && <g key={k} transform={`translate(${x} ${sy0}) scale(${Math.max(0.01, o)}) translate(${-x} ${-sy0})`}><Device type="server" x={x} y={sy0} s={P ? 0.75 : 0.85} t={t} reduced={R} /></g>
          })}
          <Txt x={cx} y={sy0 + (P ? 70 : 78)} s={P ? 22 : 24} w={900} o={A.p('adding0', 0.4, 1.0)}>+ resources</Txt>
        </g>
      })()}

      {/* b3: before the chart, the two halves of the definition big in the middle */}
      {b === 3 && (() => {
        // dim from the first frame of the beat, each lights on its word
        const cO = A.p('#3', 0.4) * (1 - A.p('watches', 0.5))
        const gx = P ? 170 : 340, ux = P ? 370 : 620, gy = P ? 300 : 260
        return <g opacity={cO} data-obj="elasticity parts">
          <Gear x={gx} y={gy} r={P ? 40 : 46} rot={R ? 0 : t * 90 * A.p('automatically', 0.4)} o={0.3 + 0.7 * A.p('automatically', 0.4)} />
          <Txt x={gx} y={gy + (P ? 90 : 100)} s={P ? 24 : 26} w={900} o={A.p('automatically', 0.4)}>automatic</Txt>
          <g transform={`translate(${ux} ${gy}) scale(2.6) translate(${-ux} ${-gy})`}><UpDown x={ux} y={gy} o={0.3 + 0.7 * A.p('both', 0.4)} /></g>
          <Txt x={ux} y={gy + (P ? 90 : 100)} s={P ? 24 : 26} w={900} o={A.p('both', 0.4)}>both directions</Txt>
        </g>
      })()}

      {/* b0–b2: scale up (left / top) and scale out (right / bottom) */}
      {panO > 0.001 && (
        <g opacity={panO}>
          {[pL, pR].map((r, i) => <rect key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="16" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" />)}
        </g>
      )}
      {upO > 0.001 && (
        <g opacity={upO}>
          <Txt x={pL[0] + pL[2] / 2} y={pL[1] + 32} s={fs} w={800}>Scale up (vertical)</Txt>
          <TallServer x={srv.x} yb={srv.yb} w={srv.w} h={srvH} t={t} reduced={R} />
          {ceilP > 0.001 && <g>
            <line x1={srv.x - (P ? 80 : 100)} y1={ceilY} x2={mix(srv.x - (P ? 80 : 100), srv.x + (P ? 100 : 112), ceilP)} y2={ceilY} stroke="var(--text-primary)" strokeWidth="3" strokeDasharray="10 6" />
            <Txt x={srv.x + (P ? 110 : 122)} y={ceilY + 6} s={19} w={800} anchor="start" o={clamp(ceilP * 2 - 1)}>ceiling</Txt>
          </g>}
          <Txt x={P ? 250 : 306} y={P ? 240 : 300} s={fs} w={800} anchor="start" o={A.p('cores', 0.4)}>+ cores</Txt>
          <Txt x={P ? 250 : 306} y={P ? 276 : 340} s={fs} w={800} anchor="start" o={A.p('memory', 0.4)}>+ memory</Txt>
          <RestartIcon x={P ? 115 : 158} y={P ? 246 : 318} o={A.p('restart', 0.4)} />
          <Txt x={P ? 115 : 158} y={P ? 290 : 362} s={19} w={700} fill="var(--text-secondary)" o={A.p('restart', 0.4)}>restart</Txt>
          <Txt x={P ? 496 : 250} y={P ? 330 : 494} s={fs} w={800} anchor={P ? 'end' : 'middle'} o={A.p('sdown', 0.4)}>↓ scale down</Txt>
        </g>
      )}
      {outO > 0.001 && (
        <g opacity={outO}>
          <Txt x={pR[0] + pR[2] / 2} y={pR[1] + 32} s={fs} w={800}>Scale out (horizontal)</Txt>
          {lbO > 0.001 && <g opacity={lbO}>
            {xs4.map((x, i) => srvO(i) > 0.05 && <g key={i} opacity={0.6 * srvO(i) * (i === 1 ? 1 - 0.6 * failO : 1)}>{ln(lb[0], lb[1] + (P ? 18 : 21), x, sy - (P ? 26 : 29), i === 1 && failed ? { strokeDasharray: '5 6' } : {})}</g>)}
            {/* traffic stops to the failed server the moment its ✕ lands */}
            {xs4.map((x, i) => (srvO(i) > 0.5 && !(i === 1 && failed)) && Array.from({ length: 3 }, (_, k) => {
              const p = R ? (k + 0.5) / 3 : (t * 0.8 + k / 3 + i * 0.13) % 1
              const [px, py] = along([[lb[0], lb[1] + (P ? 18 : 21)], [x, sy - (P ? 26 : 29)]], p)
              return <circle key={`${i}-${k}`} cx={px} cy={py} r="4.5" fill="var(--accent-blue)" />
            }))}
            <Appl x={lb[0]} y={lb[1]} kind="fork" s={P ? 0.7 : 0.8} />
            <Txt x={lb[0] + (P ? 36 : 42)} y={lb[1] + 7} s={19} w={700} anchor="start">Load balancer</Txt>
          </g>}
          {xs4.map((x, i) => {
            const o = srvO(i)
            return o > 0.001 && <g key={i} transform={`translate(${x} ${sy}) scale(${Math.max(0.01, o)}) translate(${-x} ${-sy})`}><Device type="server" x={x} y={sy} s={ss} t={t} reduced={R} /></g>
          })}
          <XBadge x={xs4[1]} y={sy} o={failO} />
          <Txt x={P ? 496 : 710} y={P ? 620 : 494} s={fs} w={800} anchor={P ? 'end' : 'middle'} o={A.p('sin', 0.4)}>← scale in</Txt>
        </g>
      )}

      {/* b3+: the elasticity title, gear and arrows */}
      {toEl > 0.001 && (
        <g opacity={toEl} data-obj="elasticity title">
          {(() => {
            const tail = b > 3 ? 'automatic, both directions' : typed('automatic', A.p('automatically', 0.5, 0, lin)) + typed(', both directions', A.p('both', 0.6, 0, lin))
            return P ? <>
              <Txt x={270} y={44} s={26} w={900}>Elasticity =</Txt>
              <Txt x={118} y={74} s={23} w={800} anchor="start">{tail}</Txt>
            </> : <Txt x={176} y={60} s={28} w={900} anchor="start">{`Elasticity = ${tail}`}</Txt>
          })()}
        </g>
      )}
      <Gear x={P ? 402 : 834} y={P ? 36 : 50} r={P ? 12 : 13} rot={R ? 0 : t * 90} o={A.p('automatically', 0.4)} />
      <UpDown x={P ? 456 : 884} y={P ? 37 : 50} o={A.p('both', 0.4)} />

      {/* b3–b5: how busy the servers are, with the two thresholds */}
      {chO > 0.001 && (
        <g opacity={chO} data-obj="busy chart">
          <line x1={C.x0} y1={C.y1} x2={C.x0} y2={mix(C.y1, C.y0 - 8, axP)} stroke="var(--text-secondary)" strokeWidth="2.5" />
          <line x1={C.x0} y1={C.y1} x2={mix(C.x0, C.x1, axP)} y2={C.y1} stroke="var(--text-secondary)" strokeWidth="2.5" />
          <Txt x={C.time[0]} y={C.time[1]} s={19} w={700} anchor="end" fill="var(--text-secondary)" o={clamp(axP * 2 - 1)}>time →</Txt>
          <Txt x={C.ylab[0]} y={C.ylab[1]} s={19} w={800} anchor="start" o={A.p('busy', 0.4)}>how busy (CPU %)</Txt>
          {th70 > 0.001 && <g>
            <line x1={C.x0} y1={yv(70)} x2={mix(C.x0, C.x1, th70)} y2={yv(70)} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="9 6" />
            <Txt x={C.x0 - 6} y={yv(70) + 7} s={19} w={800} anchor="end" o={th70}>70%</Txt>
            <Txt x={C.x1} y={yv(70) - 9} s={19} w={800} anchor="end" o={clamp(th70 * 2 - 1)}>add</Txt>
          </g>}
          {th30 > 0.001 && <g>
            <line x1={C.x0} y1={yv(30)} x2={mix(C.x0, C.x1, th30)} y2={yv(30)} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="9 6" />
            <Txt x={C.x0 - 6} y={yv(30) + 7} s={19} w={800} anchor="end" o={th30}>30%</Txt>
            <Txt x={C.x1} y={yv(30) - 9} s={19} w={800} anchor="end" o={clamp(th30 * 2 - 1)}>remove</Txt>
          </g>}
          {u > 0.001 && (() => {
            const n = Math.max(2, Math.ceil(u * 60))
            const pts = Array.from({ length: n + 1 }, (_, i) => { const uu = (u * i) / n; return [C.x0 + uu * (C.x1 - C.x0), yv(loadAt(uu))] })
            const [hx, hy] = pts[pts.length - 1]
            return <g data-obj="load line">
              <polyline points={ptsStr(pts)} fill="none" stroke="var(--accent-blue)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={hx} cy={hy} r="6" fill="var(--accent-blue)" />
            </g>
          })()}
          <Burst x={C.x0 + 0.3 * (C.x1 - C.x0)} y={yv(70)} s={A.since('s70') - 0.3} r={14} reduced={R} />
        </g>
      )}
      <ClockPill x={C.clock[0]} y={C.clock[1]} w={C.cw} s={P ? 19 : 20} text={clockAt(u, pm)} pop={b === 5 ? bump(A.since('afternoon'), 0.4) : 0} o={A.p('eight', 0.4) * (1 - A.p('remember', 0.5))} />

      {/* the autoscaling chip (b3) heads the rule card (b4) */}
      {cardO > 0.001 && (
        <g opacity={cardO} data-obj="rule card">
          <rect x={RC.box[0]} y={RC.box[1]} width={RC.box[2]} height={RC.box[3]} rx="14" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
          <Txt x={RC.l1[0]} y={RC.l1[1]} s={20} w={800} anchor="start">{typed('> 70% for 5 min → add one', A.p('seventy', 1.0, 0, lin))}</Txt>
          <Txt x={RC.l2[0]} y={RC.l2[1]} s={20} w={800} anchor="start">{typed('< 30% for 15 min → remove one', A.p('thirty', 1.0, 0, lin))}</Txt>
          <Txt x={RC.min[0]} y={RC.min[1]} s={20} w={900} anchor={P ? 'end' : 'start'} o={A.p('fewer', 0.4)}>min 2</Txt>
          <Txt x={RC.max[0]} y={RC.max[1]} s={20} w={900} anchor="start" o={A.p('max8', 0.4)}>· max 8</Txt>
        </g>
      )}
      <Pill x={RC.chip[0]} y={RC.chip[1]} text="autoscaling" anchor="start" s={20} c="var(--text-primary)" o={chipO} />

      {rowO > 0.001 && (
        <g opacity={rowO} data-obj="server slots">
          {Array.from({ length: 8 }, (_, i) => {
            const x = slotX(i), f = filled(i)
            const isNew = i === 2 && newO > 0.001
            return <g key={i}>
              <rect x={x - slotW / 2} y={slotY - slotH / 2} width={slotW} height={slotH} rx="7" fill="none" stroke={isNew ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={isNew ? 3 : 2} strokeDasharray="6 5" opacity={isNew ? 0.6 + 0.4 * newO : 0.8} />
              {/* a running server fills its slot with the accent, so filled and empty slots read apart */}
              {f > 0.001 && <rect x={x - slotW / 2} y={slotY - slotH / 2} width={slotW} height={slotH} rx="7" fill={tint('var(--accent-blue)', 34)} stroke="var(--accent-blue)" strokeWidth="2.5" opacity={Math.min(1, f)} />}
              {i === 1 && (othO > 0.001 || spareP > 0.001) && <rect x={x - slotW / 2 - 4} y={slotY - slotH / 2 - 4} width={slotW + 8} height={slotH + 8} rx="9" fill="var(--warning)" opacity={0.3 * Math.max(othO, spareP * b4O) * (1 + 0.5 * bump(A.since('spare'), 0.8))} />}
              {f > 0.001 && <g opacity={Math.min(1, f)} transform={`translate(${x} ${slotY}) scale(${0.6 + 0.4 * Math.min(1, f)}) translate(${-x} ${-slotY})`}><Device type="server" x={x} y={slotY} s={srvS} t={t} reduced={R} /></g>}
            </g>
          })}
          {[0, 1].map(i => <Qmark key={i} x={slotX(i)} y={slotY - 4} s={0.7} o={why} />)}
          <XBadge x={slotX(0)} y={slotY} o={failsO} />
          <Spinner x={slotX(2)} y={slotY} t={t} reduced={R} o={startO} />
          {/* the temporary third server that slides out on "removing" (b6) */}
          {outSrvO > 0.001 && <g opacity={outSrvO}><Device type="server" x={slotX(2) + outSlide * (P ? 140 : 160)} y={slotY} s={srvS} t={t} reduced={R} /></g>}
          <Txt x={P ? 270 : 740} y={P ? 572 : 414} s={P ? 20 : 21} w={900} o={countO}>{`${nOn} servers`}</Txt>
        </g>
      )}
      {rowO > 0.001 && b === 4 && (
        <g opacity={rowO}>
          <Txt x={tag1[0]} y={tag1[1]} s={19} w={800} anchor={tag1[2]} o={othO * (1 - spareP)}>site still up</Txt>
          <Txt x={tag1[0]} y={tag1[1]} s={19} w={800} anchor={tag1[2]} o={spareP * b4O}>spare: already running</Txt>
          <Txt x={tag2[0]} y={tag2[1]} s={19} w={800} anchor={tag2[2]} o={newO}>{startO > 0.001 ? 'new server · 1–2 min to start' : 'new server'}</Txt>
        </g>
      )}

      {/* b6: the year chart from the cold open, capacity following the bookings */}
      {mcO > 0.001 && (
        <g opacity={mcO}>
          <MiniChart x={MC.x} y={MC.y} w={MC.w} h={MC.h} grow={1} spike={1} cap={1} band={1} stepped={stepped} axis={1} P={P} />
          <Txt x={MC.x + MC.w * 0.62} y={mtop(0.86) + (mtop(0.3) - mtop(0.86)) / 2 + 7} s={P ? 19 : 20} w={800} o={1 - A.p('follows', 0.3)}>idle: 46 weeks</Txt>
          {glowSeg(i => !SPRING(i), mostO)}
          {glowSeg(SPRING, springO)}
        </g>
      )}
      <Meter x={ME.x} y={ME.y} r={ME.r} v={needle} o={meterO} label="Bill (metered)" s={P ? 19 : 20} />
      <Pill x={ME.dollar[0]} y={ME.dollar[1]} text="$" s={22} c="var(--text-primary)" o={dollarO * meterO} />
      {solvedO > 0.001 && (
        <g opacity={solvedO}>
          <Pill x={ME.solved[0]} y={ME.solved[1]} text={P ? 'Problem 1 ✓' : 'Problem 1 solved ✓'} s={P ? 19 : 20} c="var(--success)" fill={tint('var(--success)', 18)} />
          <Burst x={ME.solved[0]} y={ME.solved[1] - 6} s={A.since('solved')} r={30} reduced={R} />
        </g>
      )}

      {/* b7: a server added by hand every March; elastic ⊂ scalable */}
      {handSrvO > 0.001 && (
        <g opacity={handSrvO}>
          <Device type="server" x={handX} y={handY} s={P ? 0.45 : 0.5} t={t} reduced={R} />
          <Txt x={marchX + 26} y={handY + 6} s={19} w={800} anchor="start" o={A.p('hand', 0.4, 1.2)}>by hand, every March</Txt>
        </g>
      )}
      <Hand x={handX + 8} y={handY + 4} o={handO} />
      <Pill x={P ? 270 : 285} y={P ? 428 : 104} text="Scalable ✓ · Elastic —" s={20} c="var(--text-primary)" o={tagO} />
      {outerO > 0.001 && (
        <g data-obj="scalable circle">
          <circle cx={CI.x} cy={CI.oy} r={CI.or * mix(0.85, 1, outerO)} fill={tint('var(--accent-blue)', 12)} stroke="var(--text-primary)" strokeWidth="3" opacity={outerO} />
          <Txt x={CI.x} y={CI.oy - CI.or + (P ? 40 : 46)} s={P ? 21 : 24} w={900} o={outerO}>Scalable</Txt>
          <circle cx={CI.x} cy={CI.iy} r={CI.ir * mix(0.7, 1, innerO)} fill={tint('var(--success)', 28)} stroke="var(--text-primary)" strokeWidth="3" opacity={innerO} />
          <Txt x={CI.x} y={CI.iy + 7} s={P ? 21 : 24} w={900} o={innerO}>Elastic</Txt>
        </g>
      )}
    </g>
  )
}

// ======================================================================================================================
// 15 · multitenancy — Sharing the building (`tenants`)
// ======================================================================================================================

const TENANTS = [
  { n: 'A', c: 'var(--accent-purple)' }, { n: 'B', c: 'var(--success)' }, { n: 'Brightwater', c: 'var(--accent-blue)' },
  // C is a grey-teal mixed from theme vars: yellow stays free for highlights and warnings
  { n: 'C', c: 'color-mix(in srgb, color-mix(in srgb, var(--accent-blue), var(--success)) 60%, var(--text-secondary))' },
  { n: 'D', c: 'var(--text-secondary)' },
]
// b5: what two of the SaaS app's clinics see (cell indexes on a 4 × 2 week)
const VIEWS = [{ name: 'Clinic 17', cells: [1, 4, 6], c: 'var(--accent-purple)' }, { name: 'Clinic 942', cells: [0, 2, 3, 5, 7], c: 'var(--success)' }]
const BW = 2, NOISY = 3

// host + VM slots in three arrangements: big (b0, b2, b3), band (b1: squeezed into the first of three layers), apt
// (b4: the floors of an apartment building). Walls sit between neighbouring slots.
function tenGeo(P, mode) {
  let host, slots
  if (!P) {
    if (mode === 'band') { host = [115, 86, 730, 136]; slots = TENANTS.map((_, i) => [131 + 142 * i, 94, 130, 46]) }
    else if (mode === 'apt') { host = [330, 138, 300, 282]; slots = TENANTS.map((_, i) => [356, 144 + 55 * i, 232, 50]) }
    else { host = [115, 105, 730, 245]; slots = TENANTS.map((_, i) => [131 + 142 * i, 150, 130, 150]) }
  } else if (mode === 'band') { host = [32, 72, 476, 206]; slots = TENANTS.map((_, i) => [46, 80 + 27 * i, 448, 24]) }
  else if (mode === 'apt') { host = [130, 166, 290, 246]; slots = TENANTS.map((_, i) => [150, 172 + 48 * i, 232, 42]) }
  else { host = [30, 76, 480, 380]; slots = TENANTS.map((_, i) => [46, 112 + 64 * i, 448, 56]) }
  const walls = slots.slice(1).map((s, i) => {
    const a = slots[i]
    return Math.abs(s[1] - a[1]) < 1
      ? [(a[0] + a[2] + s[0]) / 2 - 2.5, a[1] - 4, 5, a[3] + 8]
      : [a[0], (a[1] + a[3] + s[1]) / 2 - 2, a[2], 4]
  })
  return { host, slots, walls }
}
function mixGeo(g1, g2, k) {
  return { host: lerp(g1.host, g2.host, k), slots: g1.slots.map((s, i) => lerp(s, g2.slots[i], k)), walls: g1.walls.map((w, i) => lerp(w, g2.walls[i], k)) }
}

function MiniCal({ x, y, c, dot = 0, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x} y={y} width="26" height="24" rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      <rect x={x} y={y} width="26" height="6" rx="2" fill="var(--text-secondary)" opacity="0.6" />
      {dot > 0.001 && <circle cx={x + 9} cy={y + 15} r="4" fill={c} opacity={dot} />}
      {dot > 0.001 && <circle cx={x + 18} cy={y + 15} r="4" fill={c} opacity={dot * 0.6} />}
    </g>
  )
}

function Tenants({ A, P }) {
  const b = A.b, t = A.t, R = A.reduced
  const big = tenGeo(P, 'big'), band = tenGeo(P, 'band'), apt = tenGeo(P, 'apt')
  const G = b === 1 ? mixGeo(big, band, A.p('layers', 0.8, 0, easeInOut))
    : b === 2 ? mixGeo(band, big, A.p('#2', 0.7, 0, easeInOut))
    : b === 4 ? mixGeo(big, apt, A.p('apartment', 1.0, 0, easeInOut))
    : b >= 5 ? apt : big
  const aptK = b === 4 ? A.p('apartment', 1.0, 0, easeInOut) : b >= 5 ? 1 : 0
  // the opening push into the pooling tile (b0's first second)
  const push = b === 0 ? A.p('#0', 1.0, 0, easeInOut) : 1
  const pushS = mix(0.42, 1, push)
  const hc = P ? [270, 266] : [480, 228]
  // whole host dims in b3 (the world strip), fades away in b5 (the SaaS picture)
  const hostO = (b === 3 ? 1 - 0.72 * A.p('#3', 0.5) : 1) * (b >= 5 ? 1 - A.p('#5', 0.5) : 1)
  const fsz = P ? 19 : 20

  // ---- b0
  const titleO = A.p('multitenancy', 0.4)
  const hostLblO = A.p('many', 0.4, 1.6) * (b === 1 ? 1 - A.p('layers', 0.3) : b === 2 ? A.p('#2', 0.4, 0.6) : b >= 4 ? 1 - aptK : 1)
  const badgeO = i => A.p('many', 0.35, i * 0.18)
  const tintO = i => A.p('only', 0.4, i * 0.12)
  const tileO = A.p('pooling', 0.5) * until(A, 1)
  const seeO = A.p('side', 0.5) * until(A, 1)
  // ---- b1
  const bandO = b === 1 ? A.p('layers', 0.5) : b === 2 ? until(A, 2) : 0
  const qO = A.p('apart', 0.4) * (1 - A.p('separate', 0.4))
  const hypO = b === 1 ? A.p('hypervisor', 0.5) : b === 2 ? until(A, 2, 0.3) : 0
  const physO = b === 1 ? A.p('phys1', 0.5) : b === 2 ? until(A, 2, 0.3) : 0
  const wallP = A.p('separate', 0.5, 0, easeInOut)
  const fenceO = bandO * A.p('vpcs', 0.6)
  const keysO = i => bandO * A.p('identity', 0.4, i * 0.12)
  const touch = i => A.p('touch', 0.5, i * 0.1, easeInOut)
  // ---- b2
  const b2O = b === 2 ? A.p('#2', 0.5, 0.4) : b === 3 ? until(A, 3) : 0
  const crackO = A.p('bug', 0.4) * (b >= 4 ? 1 - aptK : 1)
  // ---- b4
  const soft = A.p('software', 0.5)
  const thick = A.p('physical', 0.5)

  const S = G.slots
  const txtX = s => (P ? s[0] + 16 : s[0] + s[2] / 2 - (aptK > 0.5 ? 12 : 0))
  const txtY = s => s[1] + s[3] / 2 + 7

  // band geometry (b1)
  const BANDS = P ? [[24, 66, 492, 218], [24, 290, 492, 156], [24, 454, 492, 150]] : [[40, 80, 880, 148], [40, 240, 880, 128], [40, 380, 880, 122]]
  const fences = P ? [[34, 298, 214, 112], [292, 298, 214, 112]] : [[120, 252, 300, 104], [540, 252, 300, 104]]
  const fenceTen = [0, BW]
  const keyCols = P ? [70, 140, 262, 384, 460] : [196, 338, 480, 622, 764]
  const keyY = P ? 510 : 412, badgeY = P ? 570 : 468

  // usage bars (b2)
  const usage = i => clamp((([0.45, 0.35, 0.42, 0.4, 0.3][i]) + (R ? 0 : 0.04 * Math.sin(t * 2 + i * 1.3))) + (i === NOISY ? 0.5 * A.p('noisy', 0.8) : 0) - (i === BW ? 0.24 * A.p('slow', 0.8) : 0), 0.05, 0.98)
  const track = s => (P ? [300, s[1] + s[3] / 2 - 6, 176, 12] : [s[0] + 15, s[1] + s[3] - 34, s[2] - 30, 12])

  // the crack on the wall between Brightwater and C
  const wB = G.walls[BW]
  const crackPts = P
    ? [[190, wB[1] + 2], [204, wB[1] - 4], [218, wB[1] + 6], [232, wB[1] - 4], [246, wB[1] + 4], [262, wB[1] - 2]]
    : [[wB[0] + 2, 168], [wB[0] - 5, 190], [wB[0] + 8, 212], [wB[0] - 5, 236], [wB[0] + 6, 258], [wB[0] + 1, 280]]

  const hostRect = G.host
  return (
    <g>
      <Txt x={P ? 270 : 480} y={P ? 50 : 60} s={P ? 28 : 30} w={900} o={titleO}>Multitenancy</Txt>
      <Pill x={P ? 112 : 318} y={P ? 44 : 54} text="$" s={22} c="var(--text-primary)" o={A.p('cheap', 0.4) * until(A, 1)} />

      {/* b1: three layers of separation */}
      {bandO > 0.001 && (
        <g opacity={bandO}>
          {BANDS.map((r, i) => <rect key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" />)}
          {!P && BANDS.map((r, i) => <g key={i}>
            <circle cx="72" cy={r[1] + 28} r="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
            <Txt x={72} y={r[1] + 35} s={19} w={900}>{String(i + 1)}</Txt>
            <Txt x={72} y={r[1] + 66} s={19} w={800} o={A.p(['hypervisor', 'vpcs', 'identity'][i], 0.4)}>{['VMs', 'VPCs', 'IAM'][i]}</Txt>
          </g>)}
          {P && <Txt x={40} y={482} s={19} w={800} anchor="start" o={A.p('identity', 0.4)}>IAM</Txt>}
        </g>
      )}

      {/* the host and its VM slots (b0 pushes in from the pooling tile's size) */}
      <g opacity={hostO} transform={`translate(${hc[0]} ${hc[1]}) scale(${pushS}) translate(${-hc[0]} ${-hc[1]})`} data-obj="host">
        <rect x={hostRect[0]} y={hostRect[1]} width={hostRect[2]} height={hostRect[3]} rx="14" fill={tint('var(--text-secondary)', 6)} stroke={physO > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={physO > 0.5 ? 3.5 : 2.5} opacity={1 - aptK} />
        {aptK > 0.001 && (
          <g opacity={aptK} data-obj="apartment building">
            <polygon points={P ? '120,166 275,118 430,166' : '318,138 480,92 642,138'} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x={hostRect[0]} y={hostRect[1]} width={hostRect[2]} height={hostRect[3]} fill="none" stroke="var(--text-primary)" strokeWidth="3" />
            <rect x={P ? 114 : 310} y={P ? 412 : 420} width={P ? 322 : 340} height={P ? 16 : 18} rx="3" fill={tint('var(--text-secondary)', 45)} stroke="var(--text-secondary)" strokeWidth="2" opacity={0.5 + 0.5 * A.p('foundations', 0.4)} />
            <line x1={P ? 140 : 342} y1={hostRect[1] + 6} x2={P ? 140 : 342} y2={hostRect[1] + hostRect[3] - 4} stroke="var(--accent-blue)" strokeWidth="5" strokeLinecap="round" opacity={0.5 + 0.5 * A.p('plumbing', 0.4)} />
            <rect x={P ? 392 : 600} y={hostRect[1] + 8} width={P ? 22 : 24} height={hostRect[3] - 16} fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
            <rect x={P ? 394 : 602} y={hostRect[1] + 12 + (R ? 0 : (0.5 + 0.5 * Math.sin(t * 0.9)) * (hostRect[3] - 50))} width={P ? 18 : 20} height="26" rx="2" fill={tint('var(--text-secondary)', 55)} opacity={0.5 + 0.5 * A.p('elevator', 0.4)} />
          </g>
        )}
        {S.map((s, i) => (
          <g key={i} data-obj={`tenant ${TENANTS[i].n}`}>
            <rect x={s[0]} y={s[1]} width={s[2]} height={s[3]} rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            <rect x={s[0]} y={s[1]} width={s[2]} height={s[3]} rx="8" fill={tint(TENANTS[i].c, 35)} opacity={tintO(i)} />
            <Txt x={txtX(s)} y={txtY(s)} s={fsz} w={900} anchor={P ? 'start' : 'middle'} o={badgeO(i)}>{TENANTS[i].n}</Txt>
            {b2O > 0.001 && (() => {
              const tr = track(s)
              return <g opacity={b2O}>
                <rect x={tr[0]} y={tr[1]} width={tr[2]} height={tr[3]} rx="5" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.5" />
                <rect x={tr[0]} y={tr[1]} width={tr[2] * usage(i)} height={tr[3]} rx="5" fill={i === NOISY ? 'var(--warning)' : i === BW ? 'var(--accent-blue)' : 'var(--text-secondary)'} />
              </g>
            })()}
            {aptK > 0.001 && <g opacity={aptK}>
              <rect x={P ? 360 : 566} y={s[1] + (P ? 7 : 10)} width={P ? 14 : 14} height={P ? 28 : 30} rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2" />
              <g opacity={A.p('locked', 0.4, i * 0.1)} transform={`translate(${P ? 367 : 573} ${s[1] + (P ? 21 : 25)}) scale(0.45)`}><Glyph kind="lock" c="var(--text-primary)" /></g>
            </g>}
          </g>
        ))}
        {/* walls between the slots: they drop in on "separate"; in the building they become solid, then dashed */}
        {wallP > 0.001 && G.walls.map((w, i) => {
          const vert = w[3] > w[2]
          const dash = soft > 0.5 ? '9 7' : undefined
          const sw = (vert ? w[2] : w[3]) + 2 * thick
          return vert
            ? <line key={i} x1={w[0] + w[2] / 2} y1={w[1] - (1 - wallP) * 18} x2={w[0] + w[2] / 2} y2={w[1] + w[3] - (1 - wallP) * 18} stroke="var(--text-primary)" strokeWidth={sw} strokeDasharray={dash} opacity={wallP} />
            : <line key={i} x1={w[0]} y1={w[1] + w[3] / 2} x2={w[0] + w[2]} y2={w[1] + w[3] / 2} stroke="var(--text-primary)" strokeWidth={sw} strokeDasharray={dash} opacity={wallP} />
        })}
        {crackO > 0.001 && <polyline points={ptsStr(crackPts)} fill="none" stroke="var(--warning)" strokeWidth="3" strokeLinejoin="round" opacity={crackO} />}
        <Txt x={P ? 46 : 131} y={P ? 100 : 132} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={hostLblO * (b === 3 ? 1 : 1)}>One physical host</Txt>
        {/* b1: the hypervisor layer and the physical server */}
        {hypO > 0.001 && <g opacity={hypO}>
          <rect x={P ? 46 : 131} y={P ? 216 : 148} width={P ? 448 : 698} height={P ? 26 : 28} rx="6" fill={tint('var(--accent-purple)', 30)} stroke="var(--accent-purple)" strokeWidth="2" />
          <Txt x={P ? 270 : 480} y={P ? 235 : 168} s={19} w={800}>Hypervisor</Txt>
        </g>}
        <Txt x={P ? 270 : 480} y={P ? 268 : 206} s={19} w={800} o={physO}>Physical server</Txt>
      </g>

      {/* b0: the pooling callback tile and Brightwater's "what you see" outline */}
      {tileO > 0.001 && (
        <g opacity={tileO} data-obj="resource pooling">
          <rect x={P ? 170 : 390} y={P ? 482 : 372} width={P ? 200 : 180} height="100" rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={P ? 270 : 480} y={P ? 508 : 398} s={19} w={800}>Resource pooling</Txt>
          {[0, 1, 2].map(i => <rect key={i} x={(P ? 190 : 406) + i * (P ? 56 : 50)} y={P ? 522 : 412} width={P ? 48 : 42} height="44" rx="5" fill={i === 1 ? tint('var(--accent-blue)', 40) : tint('var(--text-secondary)', 25)} stroke="var(--text-secondary)" strokeWidth="1.5" />)}
        </g>
      )}
      {seeO > 0.001 && (() => {
        const s = big.slots[BW], m = P ? 3 : 6
        return <g opacity={seeO}>
          <rect x={s[0] - m} y={s[1] - m} width={s[2] + 2 * m} height={s[3] + 2 * m} rx="10" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="8 5" />
          <Txt x={P ? 490 : 480} y={P ? s[1] + s[3] / 2 + 7 : 334} s={19} w={800} anchor={P ? 'end' : 'middle'}>what you see</Txt>
        </g>
      })()}

      {/* b1: "?" between Brightwater and C */}
      {qO > 0.001 && (() => {
        const a = S[BW], c = S[NOISY]
        return P ? <Qmark x={400} y={(a[1] + a[3] + c[1]) / 2} s={0.68} o={qO} /> : <Qmark x={(a[0] + a[2] + c[0]) / 2} y={a[1] - 2} s={0.7} o={qO} />
      })()}

      {/* b1 band 2: two VPCs with the same addresses */}
      {fenceO > 0.001 && (
        <g opacity={fenceO}>
          {fences.map((f, k) => {
            const tn = TENANTS[fenceTen[k]]
            return <g key={k} data-obj={`${tn.n} vpc`}>
              <rect x={f[0]} y={f[1]} width={f[2]} height={f[3]} rx="12" fill={tint(tn.c, 14)} stroke={tn.c} strokeWidth="2.5" strokeDasharray="10 6" />
              <Txt x={f[0] + f[2] / 2} y={f[1] + 28} s={fsz} w={900}>{`${tn.n}'s VPC`}</Txt>
              <Txt x={f[0] + f[2] / 2} y={f[1] + (P ? 76 : 78)} s={fsz} w={700} mono o={A.p('same', 0.4) * (1 - A.p('ten', 0.05))}>?.?.?.?</Txt>
              <Txt x={f[0] + f[2] / 2} y={f[1] + (P ? 76 : 78)} s={fsz} w={800} mono>{typed('10.20.0.0/16', A.p('ten', 1.0, 0, lin))}</Txt>
            </g>
          })}
          {A.p('never', 0.4) > 0.001 && <g opacity={A.p('never', 0.4)}>
            {P ? <>
              <line x1="270" y1="300" x2="270" y2="410" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 6" />
              <Txt x={270} y={436} s={19} w={800}>no route</Txt>
            </> : <>
              <line x1="480" y1="256" x2="480" y2="288" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 6" />
              <Txt x={480} y={310} s={19} w={800}>no route</Txt>
              <line x1="480" y1="322" x2="480" y2="352" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 6" />
            </>}
          </g>}
        </g>
      )}

      {/* b1 band 3: one key per tenant, each opening only its own badge */}
      {bandO > 0.001 && TENANTS.map((tn, i) => {
        const ko = keysO(i)
        if (ko <= 0.001) return null
        const k = touch(i)
        const x = keyCols[i]
        return <g key={i} opacity={ko}>
          {k > 0.001 && <rect x={x - (tn.n.length > 2 ? 80 : 30)} y={badgeY - 22} width={tn.n.length > 2 ? 160 : 60} height="36" rx="18" fill={tn.c} opacity={0.25 * k} />}
          <Pill x={x} y={badgeY} text={tn.n} s={19} c={k > 0.5 ? 'var(--text-primary)' : tn.c} fill={tint(tn.c, 25)} />
          <KeyIcon x={x} y={keyY + k * (badgeY - keyY - 34)} c={tn.c} />
        </g>
      })}

      {/* b2: noisy neighbour, dedicated host, isolation bug, strict rules → private cloud */}
      {b2O > 0.001 && (
        <g opacity={b2O}>
          {A.p('dedicated', 0.4) > 0.001 && <g opacity={A.p('dedicated', 0.4)} data-obj="dedicated host">
            <rect x={P ? 40 : 120} y={P ? 476 : 372} width={P ? 200 : 180} height="56" rx="10" fill={tint('var(--text-secondary)', 6)} stroke="var(--text-secondary)" strokeWidth="2.5" />
            <rect x={P ? 52 : 132} y={P ? 486 : 382} width={P ? 176 : 156} height="36" rx="7" fill={tint('var(--accent-blue)', 35)} stroke="var(--text-secondary)" strokeWidth="1.5" />
            <Txt x={P ? 140 : 210} y={P ? 511 : 407} s={19} w={900}>Brightwater</Txt>
            <Txt x={P ? 140 : 210} y={P ? 562 : 458} s={19} w={800}>dedicated host</Txt>
          </g>}
          {A.p('see', 0.4) > 0.001 && (P
            ? <Arrow x1={230} y1={288} x2={230} y2={214} p={A.p('see', 0.6)} dash="6 5" w={3} />
            : <Arrow x1={612} y1={196} x2={492} y2={196} p={A.p('see', 0.6)} dash="6 5" w={3} />)}
          <Pill x={P ? 140 : 551} y={P ? 610 : 382} text="rare" s={20} c="var(--text-primary)" o={A.p('rare', 0.4)} />
          <Pill x={P ? 390 : 790} y={P ? 482 : 382} text="strict data rules" s={20} c="var(--text-primary)" o={A.p('strict', 0.4)} />
          <Building x={P ? 345 : 748} y={P ? 508 : 408} w={90} h={P ? 92 : 78} o={A.p('private', 0.5)} lock={A.p('private', 0.4, 0.3)} />
          <Txt x={P ? 390 : 790} y={P ? 630 : 506} s={19} w={800} o={A.p('private', 0.5)}>Private cloud</Txt>
        </g>
      )}

      {/* b3: regions, the chosen one, laws, data locality */}
      {(b === 3 || (b === 4 && A.p('#4', 0.4) < 1)) && (() => {
        const o = A.p('regions', 0.5) * until(A, 4)
        if (o <= 0.001) return null
        const st = P ? [30, 480, 480, 130] : [80, 370, 800, 110]
        const pins = P ? [[100, 540, 'N. America'], [300, 532, 'Europe'], [430, 544, 'Asia']] : [[250, 412, 'N. America'], [520, 404, 'Europe'], [740, 418, 'Asia']]
        const blobs = P ? [[105, 538, 70, 26], [300, 528, 50, 22], [430, 540, 62, 26]] : [[250, 410, 95, 30], [520, 400, 62, 24], [740, 414, 100, 30]]
        const ch = A.p('choose', 0.4), cty = A.p('country', 0.5)
        return <g opacity={o} data-obj="world strip">
          <rect x={st[0]} y={st[1]} width={st[2]} height={st[3]} rx="16" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
          {blobs.map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={tint('var(--text-secondary)', 22)} />)}
          {cty > 0.001 && <ellipse cx={P ? 130 : 250} cy={P ? 538 : 410} rx={P ? 100 : 110} ry={P ? 32 : 34} fill={tint('var(--accent-blue)', 18)} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="8 5" opacity={cty} />}
          {pins.map(([x, y, name], i) => <g key={i}>
            <MapPin x={x} y={y} drop={A.p('regions', 0.5, i * 0.2, backOut)} o={A.p('regions', 0.3, i * 0.2)} chosen={i === 0 ? ch : 0} />
            <Txt x={x} y={y + (P ? 54 : 58)} s={19} w={700} o={A.p('regions', 0.3, i * 0.2 + 0.2)}>{name}</Txt>
          </g>)}
          <Txt x={pins[0][0] + 16} y={pins[0][1] - 2} s={19} w={800} anchor="start" o={ch}>your data</Txt>
          <Gavel x={P ? 478 : 846} y={P ? 513 : 416} o={A.p('laws', 0.4)} />
          <Pill x={P ? 270 : 480} y={P ? 638 : 504} text="data locality (4.1)" s={20} c="var(--text-primary)" o={A.p('locality', 0.4)} />
        </g>
      })()}

      {/* b4: the apartment building's shared parts, the price, where the analogy breaks */}
      {aptK > 0.001 && b === 4 && (
        <g>
          <Txt x={P ? 275 : 480} y={P ? 452 : 462} s={19} w={800} o={A.p('foundations', 0.4)}>foundations</Txt>
          <Txt x={P ? 122 : 324} y={P ? 292 : 284} s={19} w={800} anchor="end" o={A.p('plumbing', 0.4)}>plumbing</Txt>
          <Txt x={P ? 426 : 636} y={P ? 292 : 284} s={19} w={800} anchor="start" o={A.p('elevator', 0.4)}>elevator</Txt>
          <Pill x={P ? 470 : 690} y={P ? 140 : 116} text="$" s={22} c="var(--text-primary)" o={A.p('cheaper', 0.4)} />
          <House x={P ? 110 : 835} y={P ? 572 : 392} s={P ? 1.3 : 1.4} o={A.p('cheaper', 0.4, 0.2)} />
          <Pill x={P ? 110 : 835} y={P ? 518 : 330} text="$$$" s={22} c="var(--text-primary)" o={A.p('cheaper', 0.4, 0.4)} />
          <Pill x={P ? 380 : 165} y={P ? 512 : 176} text="Where it breaks" s={20} c="var(--warning)" o={A.p('breaks', 0.4)} />
          <Pill x={P ? 380 : 165} y={P ? 560 : 380} text="software walls" s={20} c="var(--text-primary)" o={A.p('software', 0.4)} />
          <Pill x={P ? 380 : 165} y={P ? 608 : 428} text="</> code" s={20} c="var(--text-primary)" o={A.p('code', 0.4)} />
          <Gear x={P ? 340 : 548} y={G.slots[BW][1] + G.slots[BW][3] / 2} r={9} o={A.p('settings', 0.4)} rot={R ? 0 : t * 60} />
        </g>
      )}

      {/* b5: a SaaS app serving 2,000 clinics; a private cloud has one tenant */}
      {b >= 5 && (() => {
        const app = P ? [120, 76, 300, 140] : [90, 118, 300, 196]
        const cols = P ? 5 : 6
        const icons = Array.from({ length: cols * 3 }, (_, i) => {
          const c = i % cols, r = Math.floor(i / cols)
          return P ? [78 + 96 * c, 296 + 64 * r] : [480 + 80 * c, 190 + 72 * r]
        })
        const appO = A.p('saas', 0.5, 0, backOut)
        const viewO = A.p('own5', 0.4, 0.15)
        const prvO = A.p('prv5', 0.5)
        return <g>
          {appO > 0.001 && <g opacity={Math.min(1, appO)} data-obj="saas app">
            <rect x={app[0]} y={app[1]} width={app[2]} height={app[3]} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
            <rect x={app[0]} y={app[1]} width={app[2]} height="34" rx="12" fill={tint('var(--accent-blue)', 30)} />
            <Txt x={app[0] + app[2] / 2} y={app[1] + 24} s={19} w={800}>Booking app (SaaS)</Txt>
            <g opacity={1 - A.p('own5', 0.3)}>
              {Array.from({ length: 21 }, (_, i) => <rect key={i} x={app[0] + 24 + (i % 7) * 37} y={app[1] + 48 + Math.floor(i / 7) * (P ? 28 : 44)} width="28" height={P ? 20 : 32} rx="4" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />)}
            </g>
            {/* «own»: the grid splits into two clinics' views, each with only its own bookings */}
            {viewO > 0.001 && <g opacity={viewO} data-obj="tenant views">
              <line x1={app[0] + app[2] / 2} y1={app[1] + 42} x2={app[0] + app[2] / 2} y2={app[1] + app[3] - 8} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 5" />
              {VIEWS.map((v, k) => {
                const cx = app[0] + app[2] * (k ? 0.75 : 0.25)
                const g0 = cx - 59.5, gy = app[1] + (P ? 62 : 74)
                const cw = 26, ch = P ? 18 : 24, gap = 5
                return <g key={k}>
                  <Txt x={cx} y={app[1] + (P ? 56 : 62)} s={19} w={800}>{v.name}</Txt>
                  {Array.from({ length: 8 }, (_, i) => {
                    const on = v.cells.includes(i) ? A.p('own5', 0.3, 0.3 + 0.12 * v.cells.indexOf(i)) : 0
                    return <rect key={i} x={g0 + (i % 4) * (cw + gap)} y={gy + Math.floor(i / 4) * (ch + gap)} width={cw} height={ch} rx="4" fill={on > 0.001 ? tint(v.c, 25 + 45 * on) : 'none'} stroke={on > 0.5 ? v.c : 'var(--text-secondary)'} strokeWidth="1.5" />
                  })}
                  <Txt x={cx} y={app[1] + app[3] - (P ? 8 : 14)} s={19} w={700} o={A.p('own5', 0.4, 0.5)}>{`${v.cells.length} bookings`}</Txt>
                </g>
              })}
            </g>}
          </g>}
          <Txt x={P ? 270 : 680} y={P ? 254 : 140} s={P ? 22 : 24} w={900} o={A.p('two', 0.4)}>2,000 clinics</Txt>
          {icons.map(([x, y], i) => {
            const o = A.p('two', 0.3, 0.1 + i * 0.05)
            return o > 0.001 && <g key={i} opacity={o}>
              <House x={x - 14} y={y} s={0.75} />
              <MiniCal x={x + 4} y={y - 12} c={TENANTS[i % 5].c} dot={A.p('own5', 0.3, i * 0.04)} />
            </g>
          })}
          {prvO > 0.001 && <g opacity={prvO}>
            <Building x={P ? 110 : 195} y={P ? 478 : 376} w={84} h={84} />
            <Txt x={P ? 152 : 237} y={P ? 592 : 488} s={19} w={800}>Private cloud</Txt>
            <Pill x={P ? 330 : 370} y={P ? 522 : 420} text="1 tenant" s={20} c="var(--text-primary)" fill={tint('var(--accent-blue)', 25)} />
          </g>}
        </g>
      })()}
    </g>
  )
}

// ======================================================================================================================
// 16 · final — A day in Brightwater's cloud (`cloud-day`)
// ======================================================================================================================

const CLUES = [
  ['Isolated network inside a public cloud?', 'Isolated network in a public cloud?', 'isolated', 'A VPC (not a private cloud)', '→ VPC', 'a1'],
  ['On-prem and public cloud working together?', 'On-prem + public cloud together?', 'working', 'Hybrid', '→ Hybrid', 'a2'],
  ['Private servers that must only reach out?', 'Private, only reaches out?', 'reach', 'NAT gateway', '→ NAT gateway', 'a3'],
  ['Stateless rules for a whole subnet?', 'Stateless, whole subnet?', 'stateless', 'Security list', '→ Security list', 'a4'],
  ['Capacity that follows demand automatically?', 'Follows demand automatically?', 'demand', 'Elasticity', '→ Elasticity', 'a5'],
]

// the problem-2 thumbnail: the locked database, updates out ✓, nothing in ✕
function Problem2Thumb({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Device type="db" x={0} y={0} s={1} />
      <g transform="translate(0 4) scale(0.6)"><Glyph kind="lock" c="var(--text-primary)" /></g>
      <Arrow x1={32} y1={-22} x2={120} y2={-70} w={3.5} />
      <Txt x={130} y={-66} s={20 / s} w={800} anchor="start">out</Txt>
      <Arrow x1={150} y1={70} x2={58} y2={30} w={3.5} />
      <XBadge x={70} y={36} tone="neutral" s={1 / s} />
      <Txt x={160} y={86} s={20 / s} w={800} anchor="start">in</Txt>
    </g>
  )
}

function CloudDay({ A, P }) {
  const b = A.b, t = A.t, R = A.reduced
  const S = vpcSlots(P)
  const sh = mapShift(A, P, 140, 140, null) // phone: the VPC group sits 140 lower from the first frame (as in connectivity)
  const V = ([x, y]) => [x, y + sh]

  // the design: dim from frame 1, lit region by region in b0; dims under the payoff (b6) and the exam table (b7)
  const lit = k => (b === 0 ? 0.35 + 0.65 * A.p(k, 0.6) : 1)
  const vpcL = lit('vpc'), recL = lit('records'), vpnL = lit('vpn')
  const nvP = b === 5 ? A.p('nv5', 0.6) : 0
  const dimNv = 1 - 0.65 * nvP
  // b6: the map steps back before «Out, but never in» lands (phone: almost gone under the problem cards); b7: gone under
  // the table so no map label shows through its rows
  const dz6 = P ? mix(0.3, 0.06, A.p('both', 0.4)) : 0.15
  const dz = b >= 7 ? mix(dz6, 0, A.p('exam', 0.5)) : b === 6 ? mix(1, dz6, A.p('#6', 0.3)) : 1

  const updO = A.p('downloads', 0.5) * until(A, 5)
  const vgwHi = A.p('vgw3', 0.4) * until(A, 4)
  const natHi = bump(A.since('nat') - 0.9, 0.8)
  const o = {
    clinic: recL * dimNv, cloud: vpcL, vpc: vpcL * dimNv, igw: vpcL, vgw: vpnL * dimNv, pub: vpcL * dimNv, lb: vpcL,
    web: 0, nat: vpcL * dimNv, priv: vpcL * dimNv, db: vpcL * dimNv,
  }
  // phone: the gateway's name sits where the b3 route card and the b5 "blocked" ✕ land, so it steps aside for them
  const igwAside = P && b === 3 ? A.p('route', 0.4) : 0
  const lbl = { clinicNames: recL * dimNv, web: 0, webAddr: 0, dbAddr: 0, update: updO, igw: vpcL * (1 - igwAside) }

  // web servers: two, fanning out to six in b1, back to two at nine p.m.
  const webK = b === 1 ? A.p('multiply', 1.0, 0, easeInOut) : b === 2 ? 1 - A.p('nine', 0.8, 0, easeInOut) : 0
  const twoPos = P ? [[238, 276], [262, 288]] : [[686, 172], [714, 184]]
  const gridPos = P ? [[215, 264], [250, 264], [285, 264], [215, 292], [250, 292], [285, 292]] : [[655, 152], [700, 152], [745, 152], [655, 192], [700, 192], [745, 192]]
  const sTwo = P ? 0.5 : 0.62, sGrid = P ? 0.38 : 0.5
  const webN = Math.round(mix(2, 6, webK))

  // the tunnel (R1 → just under the internet → the VPN gateway)
  const tube = P ? [[168, 108], [300, 152], V([176, 178])] : [[146, 296], [395, 264], [455, 384]]
  const lockAt = P ? [238, 235] : [270, 280]

  // ---- clock and the little tags
  const clockTxt = b === 0 ? 'One day'
    : b === 1 ? (A.on('eight') ? '8:00 a.m.' : 'One day')
    : b === 2 ? (A.on('nine') ? '9:00 p.m.' : '8:00 a.m.')
    : b === 3 ? '9:00 p.m.'
    : b === 4 ? (A.on('two') ? '2:00 a.m.' : '9:00 p.m.')
    : b === 5 ? (A.on('three') ? '3:00 a.m.' : '2:00 a.m.') : '3:00 a.m.'
  const clockKey = ['day', 'eight', 'nine', null, 'two', 'three'][b]
  const clockPop = clockKey ? bump(A.since(clockKey), 0.4) : 0
  const CK = P ? { x: 92, y: 205, w: 144 } : { x: 120, y: 52, w: 160 }
  const tagPos = P ? [416, 250] : [120, 112]

  // ---- the caption card (what the packet is)
  const cap = (() => {
    if (b === 2 && A.on('books')) return { lines: ['New booking'], o: A.p('books', 0.4) }
    if (b === 3 && A.on('vaccination')) return { lines: [A.on('answer') ? '✓ Up to date' : 'Vaccinated?'], o: A.p('vaccination', 0.4) }
    if (b === 4 && A.on('downloads')) {
      const lines = A.on('replies') ? ['Updates', 'coming back'] : A.on('public') ? ['From', '203.0.113.9'] : ['Update', 'request']
      return { lines, o: A.p('downloads', 0.4) }
    }
    return null
  })()
  const capBox = P ? [24, 234, 136, 66] : [26, 114, 188, 66]

  // ---- packets
  const legs2 = P
    ? [[[[370, 128], V([410, 190])], A.p('gateway', 0.8, 0, easeInOut)], [[V([410, 190]), V([400, 256]), V([130, 256]), V([110, 268])], A.p('balancer', 0.9, 0, easeInOut)], [[V([110, 282]), V([250, 282])], A.p('server', 0.7, 0, easeInOut)], [[V([250, 282]), V([420, 412])], A.p('database', 0.9, 0, easeInOut)]]
    : [[[[425, 182], [460, 160]], A.p('gateway', 0.7, 0, easeInOut)], [[[460, 160], [555, 178]], A.p('balancer', 0.7, 0, easeInOut)], [[[555, 178], [700, 178]], A.p('server', 0.7, 0, easeInOut)], [[[700, 178], [625, 190], [625, 284], [700, 330], [700, 368]], A.p('database', 1.0, 0, easeInOut)]]
  const p2 = b === 2 ? walk(legs2) : null
  const p2O = b === 2 ? A.p('books', 0.3) * (1 - A.p('database', 0.4, 1.4)) : 0

  const path3 = P
    ? [V([250, 282]), V([180, 228]), V([170, 190]), ...tube.slice().reverse().slice(1), [65, 100]]
    : [[700, 178], [625, 190], [625, 284], [476, 284], [476, 384], [460, 400], [455, 384], [395, 264], [146, 296], [120, 300], [160, 330], [160, 380], [134, 398]]
  const cut3 = P ? 3 : 6 // index of the VPN gateway in path3
  const go3 = A.p('vgw3', 0.9, 0, easeInOut), tun3 = A.p('tunnel', 1.6, 0, easeInOut), back3 = A.p('answer', 2.4, 0, easeInOut)
  const p3 = b === 3 ? (A.on('answer') ? along(path3.slice().reverse(), back3) : walk([[path3.slice(0, cut3 + 1), go3], [path3.slice(cut3), tun3]])) : null
  const p3O = b === 3 ? A.p('vaccination', 0.3) * (1 - A.p('answer', 0.4, 2.6)) : 0

  const up = P ? [V([420, 412]), V([420, 282])] : [[700, 368], [780, 284], [790, 190], [822, 180]]
  const out = P ? [V([420, 282]), V([410, 190]), [420, 150]] : [[850, 178], [850, 145], [480, 145], [460, 160], [430, 185]]
  const p4 = b === 4 ? (A.on('replies')
    ? walk([[out.slice().reverse(), A.p('replies', 1.2, 0, easeInOut)], [up.slice().reverse(), A.p('replies', 0.8, 2.4, easeInOut)]])
    : walk([[up, A.p('nat', 0.9, 0, easeInOut)], [out, A.p('public', 1.6, 0.3, easeInOut)]])) : null
  const p4O = b === 4 ? A.p('downloads', 0.3) * (1 - A.p('replies', 0.4, 3.3)) : 0
  const natChipO = b === 4 ? A.p('replies', 0.3, 1.2) * (1 - A.p('replies', 0.3, 2.7)) : 0
  const natChip = P ? V([420, 246]) : [850, 284]

  // ---- b5: the scan
  const scanP = A.p('scans', 1.8, 0, lin)
  const scanO = b === 5 ? A.p('scans', 0.3) * (1 - A.p('scans', 0.4, 1.8)) : 0
  const att = P ? [395, 100] : [300, 204]
  const attO = b === 5 ? A.p('scans', 0.4) * until(A, 6) : 0
  // the probe goes where a public database would answer: a ghost outline, never anything at the gateway
  const ghost = P ? [320, 222] : [125, 118]
  const probeStart = P ? [395, 130] : [280, 214]
  const probeEnd = [ghost[0], ghost[1] - (P ? 22 : 26)]
  const probeP = A.p('scans', 0.9, 1.4, easeInOut)
  const ghostO = b === 5 ? A.p('scans', 0.4, 1.4) : 0
  const nfO = b === 5 ? A.p('scans', 0.3, 2.3) : 0
  const npaO = b === 5 ? A.p('way', 0.4, -1.2) : 0 // ≈ «public», 1.2 s before «way»

  // ---- b6 / b7
  const payO = b === 6 ? 1 : b === 7 ? 1 - A.p('#7', 0.4) : 0
  const thumbO = k => A.p('both', 0.5, k * 0.3) * payO
  const tabO = b === 7 ? A.p('exam', 0.4) : 0

  const ring = (pos, op, c) => pos && op > 0.001 && <Dot x={pos[0]} y={pos[1]} o={op} c={c} />

  return (
    <g>
      <g opacity={dz}>
        <Tube pts={tube} w={P ? 20 : 26} o={vpnL * dimNv} />
        <VpcMap P={P} t={t} reduced={R} o={o} lbl={lbl} hi={{ vgw: vgwHi, nat: natHi }} shiftY={sh} shiftPart="vpc" />
        <LockBadge x={lockAt[0]} y={lockAt[1]} o={vpnL * dimNv} />

        {/* web servers (own drawing so the phone gets the 3 × 2 grid and one count label) */}
        <g opacity={vpcL * dimNv} data-obj="web servers">
          {gridPos.map((g, i) => {
            const from = i < 2 ? twoPos[i] : g
            const k = i < 2 ? webK : clamp((webK - 0.12 * (i - 2)) / 0.45)
            if (i >= 2 && k <= 0.001) return null
            const [x, y] = V(i < 2 ? lerp(from, g, webK) : g)
            const s = i < 2 ? mix(sTwo, sGrid, webK) : sGrid * (0.5 + 0.5 * k)
            return <g key={i} opacity={i < 2 ? 1 : k}><Device type="server" x={x} y={y} s={s} t={t} reduced={R} /></g>
          }).reverse()}
          {!P && <Txt x={700} y={230} s={19} w={700}>Booking web</Txt>}
          <Txt x={P ? 250 : 700} y={P ? 327 + sh : 254} s={19} w={900}>{`Web ×${webN}`}</Txt>
        </g>

        {/* route tables: desktop keeps a dim card in the free area; phone shows it only in b3 */}
        {!P && (
          <g opacity={(0.35 + 0.65 * A.p('route', 0.4) * until(A, 4, 0.5)) * vpcL * dimNv} data-obj="route card">
            <rect x="228" y="428" width="212" height="80" rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            <rect x="228" y="428" width="212" height="80" rx="10" fill="none" stroke="var(--accent-blue)" strokeWidth="4" opacity={bump(A.since('route'), 0.8)} />
            <Txt x={334} y={450} s={19} w={800}>Both subnets:</Txt>
            <Txt x={334} y={474} s={19} w={700} mono>192.168.10.0/24</Txt>
            <Txt x={334} y={498} s={19} w={800}>→ VPN gateway</Txt>
          </g>
        )}
        {P && b === 3 && A.p('route', 0.4) > 0.001 && (
          <g opacity={A.p('route', 0.4)} data-obj="route card">
            <rect x="322" y="196" width="188" height="106" rx="10" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth={2 + 2 * bump(A.since('route'), 0.8)} />
            <Txt x={416} y={222} s={19} w={800}>Public subnet:</Txt>
            <Txt x={416} y={250} s={19} w={700} mono>192.168.10.0/24</Txt>
            <Txt x={416} y={278} s={19} w={800}>→ VPN gateway</Txt>
          </g>
        )}
        {b === 3 && A.p('route', 0.4) > 0.001 && (() => {
          const [x, y] = V([S.pub[0], S.pub[1]])
          return <rect x={x - 4} y={y - 4} width={S.pub[2] + 8} height={S.pub[3] + 8} rx="14" fill="none" stroke="var(--accent-blue)" strokeWidth="4" opacity={A.p('route', 0.4) * (0.6 + 0.4 * bump(A.since('route'), 0.8))} />
        })()}

        {/* b2: "stays inside" on the web → database hop */}
        {b === 2 && A.p('never', 0.4) > 0.001 && (
          <g opacity={A.p('never', 0.4)}>
            {P ? <line x1={250} y1={282 + sh} x2={420} y2={412 + sh} stroke="var(--accent-blue)" strokeWidth="3" strokeDasharray="7 6" />
              : <polyline points="700,178 625,190 625,284 700,330 700,368" fill="none" stroke="var(--accent-blue)" strokeWidth="3" strokeDasharray="7 6" />}
            <Pill x={P ? 150 : 810} y={P ? 420 + sh : 340} text="stays inside" s={19} c="var(--text-primary)" />
          </g>
        )}

        {/* packets */}
        {ring(p2, p2O)}
        {ring(p3, p3O)}
        {ring(p4, p4O, 'var(--accent-purple)')}
        {natChipO > 0.001 && <Pill x={natChip[0]} y={natChip[1]} text="61001 → DB" s={19} c="var(--text-primary)" o={natChipO} />}

        {/* b5: an attacker's scan finds nothing */}
        {attO > 0.001 && (
          <g opacity={attO}>
            <Person x={att[0]} y={att[1]} />
            <Txt x={att[0]} y={att[1] + (P ? 36 : 40)} s={19} w={800}>Attacker</Txt>
          </g>
        )}
        {scanO > 0.001 && (P
          ? <rect x={S.vpc[0]} y={mix(334, 584, scanP)} width={S.vpc[2]} height="36" fill="var(--text-secondary)" opacity={0.2 * scanO} />
          : <rect x={mix(462, 884, scanP)} y={74} width="44" height="422" fill="var(--text-secondary)" opacity={0.2 * scanO} />)}
        {b === 5 && probeP > 0.001 && <Dot x={mix(probeStart[0], probeEnd[0], probeP)} y={mix(probeStart[1], probeEnd[1], probeP)} o={1 - A.p('scans', 0.3, 2.3)} c="var(--text-primary)" />}
        {ghostO > 0.001 && <GhostDb x={ghost[0]} y={ghost[1]} rx={P ? 18 : 22} h={P ? 30 : 36} o={ghostO} />}
        <Txt x={ghost[0]} y={ghost[1] + (P ? 44 : 52)} s={19} w={800} o={nfO}>not found:</Txt>
        <Txt x={ghost[0]} y={ghost[1] + (P ? 68 : 76)} s={19} w={700} o={npaO}>no public address</Txt>
        {nvP > 0.001 && (
          <g opacity={nvP} data-obj="attacker's view">
            {P ? <>
              <rect x="380" y={300} width="60" height="60" rx="10" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="8 5" />
              <rect x="36" y={390} width="150" height="92" rx="10" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="8 5" />
              <Txt x={92} y={262} s={19} w={800}>{"attacker's"}</Txt>
              <Txt x={92} y={286} s={19} w={800}>view</Txt>
            </> : <>
              <rect x="432" y="132" width="172" height="132" rx="12" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="8 5" />
              <Txt x={470} y={292} s={19} w={800} anchor="start">{"attacker's view"}</Txt>
            </>}
          </g>
        )}

        {/* clock, b0–b1 tags, caption card */}
        <ClockPill x={CK.x} y={CK.y} w={CK.w} s={P ? 19 : 20} text={clockTxt} o={A.p('day', 0.4)} pop={clockPop} />
        <Pill x={tagPos[0]} y={tagPos[1]} text="Hybrid cloud" s={20} c="var(--text-primary)" o={A.p('hybrid', 0.4) * until(A, 1)} />
        {b === 1 && A.p('rush', 0.4) > 0.001 && (() => {
          const [x, y] = P ? [92, 268] : [120, 114]
          return <g opacity={A.p('rush', 0.4) * until(A, 2)} data-obj="bookings spike">
            <rect x={x - 46} y={y - 24} width="92" height="48" rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            {[0.3, 0.35, 0.3, 1, 0.9, 0.35, 0.3].map((v, i) => <rect key={i} x={x - 36 + i * 10.5} y={y + 18 - v * 34} width="7" height={v * 34} rx="1.5" fill={v > 0.5 ? 'var(--warning)' : tint('var(--accent-blue)', 70)} />)}
          </g>
        })()}
        <Pill x={P ? 416 : 120} y={P ? 250 : 176} text="Elasticity" s={20} c="var(--text-primary)" o={A.p('elasticity', 0.4) * until(A, 2)} />
        {cap && cap.o > 0.001 && (
          <g opacity={cap.o * (b === 3 ? 1 : 1)} data-obj="packet card">
            <rect x={capBox[0]} y={capBox[1]} width={capBox[2]} height={capBox[3]} rx="10" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2" />
            {cap.lines.map((l, i) => <Txt key={l} x={capBox[0] + capBox[2] / 2} y={capBox[1] + capBox[3] / 2 + 7 + (i - (cap.lines.length - 1) / 2) * 26} s={19} w={800}>{l}</Txt>)}
          </g>
        )}
      </g>

      {/* b6: out, but never in ✓; both cold-open problems solved */}
      {payO > 0.001 && (
        <g opacity={payO}>
          <OutPill x={P ? 270 : 480} y={P ? 172 : 82} s={P ? 26 : 30} P={P} o={A.p('out', 0.3, 0.15)} p={A.p('out', 0.8, 0.15, lin)} />
          <Check x={P ? 432 : 676} y={P ? 166 : 74} o={A.p('out', 0.3, 0.95)} s={1.1} />
          <Burst x={P ? 432 : 676} y={P ? 166 : 74} s={A.since('solved')} r={26} reduced={R} />
          {[0, 1].map(k => {
            const op = thumbO(k)
            if (op <= 0.001) return null
            const box = P ? [50, k ? 426 : 214, 440, 196] : [k ? 510 : 150, 176, 300, 270]
            return <g key={k} opacity={op} data-obj={`problem ${k + 1}`}>
              <rect x={box[0]} y={box[1]} width={box[2]} height={box[3]} rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
              <Txt x={box[0] + 24} y={box[1] + 34} s={21} w={900} anchor="start">{`Problem ${k + 1}`}</Txt>
              <Check x={box[0] + box[2] - 28} y={box[1] + 28} />
              {k === 0
                ? <MiniChart x={box[0] + (P ? 30 : 25)} y={box[1] + (P ? 52 : 70)} w={P ? 380 : 250} h={P ? 120 : 160} cap={1} band={1} stepped={1} P={P} />
                : <Problem2Thumb x={box[0] + (P ? 150 : 90)} y={box[1] + (P ? 96 : 150)} s={P ? 0.85 : 1} />}
            </g>
          })}
        </g>
      )}

      {/* b7: which one fits? clue word → answer */}
      {tabO > 0.001 && (
        <g data-obj="clue table">
          <Txt x={P ? 270 : 480} y={P ? 52 : 60} s={P ? 28 : 30} w={900}>{typed('Which one fits?', A.p('exam', 0.8, 0, lin))}</Txt>
          <Txt x={P ? 270 : 480} y={P ? 92 : 100} s={P ? 21 : 22} w={800} o={A.p('habit', 0.4)}>Clue word → answer</Txt>
          {CLUES.map((_, i) => {
            const y = P ? 184 + 90 * i : 196 + 62 * i
            const so = A.p('exam', 0.4, 0.3 + 0.12 * i) * 0.5
            return so > 0.001 && <g key={`slot${i}`}>
              <rect x={P ? 28 : 44} y={P ? y - 28 : y - 30} width={P ? 484 : 872} height={P ? 70 : 44} rx="10" fill="var(--surface)" opacity={2 * so} />
              <rect x={P ? 28 : 44} y={P ? y - 28 : y - 30} width={P ? 484 : 872} height={P ? 70 : 44} rx="10" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" opacity={so} />
            </g>
          })}
          <g opacity={A.p('exam', 0.4, 0.4)}>
            <Txt x={P ? 40 : 60} y={P ? 134 : 146} s={19} w={900} anchor="start" fill="var(--text-secondary)">Clue</Txt>
            <Txt x={P ? 500 : 600} y={P ? 134 : 146} s={19} w={900} anchor={P ? 'end' : 'start'} fill="var(--text-secondary)">{P ? '→ Answer' : 'Answer'}</Txt>
          </g>
          {CLUES.map(([dClue, pClue, cKey, dAns, pAns, aKey], i) => {
            const cp = A.p(cKey, 0.7, 0, lin)
            if (cp <= 0.001) return null
            const y = P ? 184 + 90 * i : 196 + 62 * i
            return <g key={i}>
              <Txt x={P ? 40 : 60} y={y} s={P ? 20 : 21} w={700} anchor="start">{typed(P ? pClue : dClue, cp)}</Txt>
              <Txt x={P ? 40 : 600} y={P ? y + 30 : y} s={P ? 22 : 21} w={900} anchor="start" o={A.p(aKey, 0.4)}>{P ? pAns : dAns}</Txt>
            </g>
          })}
        </g>
      )}
    </g>
  )
}

registerAnims({ autoscale: Autoscale, tenants: Tenants, 'cloud-day': CloudDay })
