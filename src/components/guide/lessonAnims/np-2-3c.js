'use client'
// Chapter 2.3 Part 1 scenes, file c: types, bridge, mesh, antennas, placements, final (6).
// Source of truth: docs/video-plans/network-plus-2-3.md (APPROVED v2.1), the scenes' said → shown tables and Phone lines,
// plus Part 1's shared sections (Conventions, "Shared drawings — np-2-3.js", "Scenes → files"). Cue keys come from
// ch-2-3-lesson.js. Shared drawings: np-2-3.js (ApCell, Client), np-2-3a.js (Decisions = the decisions tracker, DecisionsCard; `noun`,
// `teaching`), np-1-6 (Dev, Hull, Lt, StoryGlyph), np-1-2 Glyph, np-2-1d Tag, np-2-1a TopChip, KIT.
// Scene components (registered at the bottom): net-types, net-bridge, net-mesh, ant-shape, ant-place, air-final.
// Drawings that live here (scene-local, plan "New components"):
// - TypeSlots: the four type slots under the tracker (desktop one row, phones a 2 × 2 grid) + their answer lines
// - Panel: a panel frame whose outline draws on its word (TypeView's two panels, the placements' three frames)
// - BridgeView: the clinic, the road, the plot / rented office, the dishes, the beam (net-bridge)
// - KennelYard: the annex with its fiber line, the yard, the light poles (net-mesh b3–b4)
// - Pattern: the top view, FIVE precomputed shapes (circle, lobe, fan, beam, pencil) that cross-fade; every shape has the
//   same hatched area (polar r(θ) scaled so ½∫r²dθ = πR²) and the AP never moves during a cross-fade
// - Doughnut: the side view (an antenna stick and two lobes; normal / flattened cross-fade)
// - Polarity: the placements' lower card (two sticks and a signal bar); in b5 np-2-3b's PowerMeter (dfs b3's picture)
//   is laid over it, with one bar for the antenna's radiated power
// - DecisionsCard: final b0's board = np-2-3a's DecisionsCard, grown out of the tracker and folded back into it; one
//   highlighted row follows the narration, and RowPic adds a small callback picture per row (round 1, motion #6)
// - PairCard: final b1's three look-alike cards (a picture + two lines per half; phones stack the halves)
// Colours: red only for a fault the narration names (the failed mesh AP, adjacent-channel collisions); amber = this
// changes / a trap / a what-if (the wasted energy, the weaker desk, the over-the-limit antenna, the unexpected ad hoc
// network); neutral ✕ = blocked by design (no cable across the road, no trench, no signal in the parking lot). Bands and
// channels are told apart by labels, never by hue. Never scale text.
import { useId } from 'react'
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Hull, Lt, StoryGlyph, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { OkDot, textW } from '@/components/guide/lessonAnims/np-1-8'
import { DECISION_SLOTS, Decisions, DecisionsCard as DecCard } from '@/components/guide/lessonAnims/np-2-3a'
import { Tag } from '@/components/guide/lessonAnims/np-2-1d'
import { ApCell, Client } from '@/components/guide/lessonAnims/np-2-3'
import { PowerMeter } from '@/components/guide/lessonAnims/np-2-3b'

const { Txt, XBadge, Burst, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)'
const MONO_K = 0.6
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const pulse = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1.2, delay = 0) => pulse(A.since(key) - delay, dur)
const fi = (A, key, dur = 0.4, delay = 0) => A.p(key, dur, delay)
const fo = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)
// typing progress (≈ 22 characters a second, at least 0.35 s, at most 1.2 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.min(1.2, Math.max(0.35, String(text || '').length / 22)), delay, lin)
// a passing chip: in on its cue, out after `dur` seconds (0 once its beat is over)
const pass = (A, key, dur = 2.5) => { const s = A.since(key); return Number.isFinite(s) && s >= 0 ? clamp(s / 0.3) * clamp((dur - s) / 0.3) : 0 }
const along = (pts, p) => pointAlong(pts, clamp(p))
const pop = (A, key) => mix(0.6, 1, A.p(key, 0.35, 0, backOut))
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.04 * clamp(k)
  const W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return <rect x={x + w / 2 - W / 2} y={y + h / 2 - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
// KIT XBadge scales its ✕ with s: keep s ≥ 0.87 so the glyph stays ≥ 19 units
const XB = props => <XBadge {...props} s={Math.max(props.s ?? 1, 0.87)} />
const W_ = P => (P ? 540 : 960)

// ---------- the decisions tracker (np-1-8 FeatureTracker: desktop `line`, phones dots + the pill in the lane) ----------
const SLOTS = DECISION_SLOTS
function Tracker({ A, P, fill, teaching, lane = [], o = 1 }) {
  const pp = Math.max(0, ...lane.map(k => pass(A, k, 2.5)))
  return <Decisions P={P} fill={fill} teaching={teaching} pPillO={pp} o={o} />
}

// ---------- small pieces ----------
// a chip that travels (a frame, a file): y = its centre
function MoveChip({ x, y, text = 'frame', o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  const W = boldW(text) + 22, H = 28
  return (
    <g opacity={o} data-obj="chip">
      {glowR(x - W / 2, y - H / 2, W, H, glow, H / 2)}
      <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx={H / 2} fill={SURF} stroke={PRI} strokeWidth="2" />
      <Txt x={x} y={y + 6.5} s={19} w={800}>{text}</Txt>
    </g>
  )
}
// a rectangle whose outline draws (p 0..1) and whose faint fill comes in with it
function DrawRect({ x0, y0, x1, y1, p = 1, o = 1, rx = 14, dash, fill = SURF, fillO = 0.5, c = SEC, w = 2, glow = 0 }) {
  if (o <= 0.001 || p <= 0.001) return null
  return (
    <g opacity={o}>
      {glow > 0.001 && <rect x={x0 - 3} y={y0 - 3} width={x1 - x0 + 6} height={y1 - y0 + 6} rx={rx + 3} fill="none" stroke={WARN} strokeWidth="10" opacity={0.35 * clamp(glow)} />}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={rx} fill={fill} opacity={fillO * clamp(p * 1.5 - 0.5)} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={rx} fill="none" stroke={c} strokeWidth={w} pathLength="1" strokeDasharray={p >= 0.999 ? (dash || undefined) : `${p} 1`} />
    </g>
  )
}
// a dotted air link between two points with an optional moving dot
function AirLink({ a, b, p = 1, o = 1, t = 0, reduced, flow = 0, dir = 1, curve = 0, padA = 0, padB = 0, hi = 0, fault = 0 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
  const A0 = [a[0] + ux * padA, a[1] + uy * padA], B0 = [b[0] - ux * padB, b[1] - uy * padB]
  const mx = (A0[0] + B0[0]) / 2 - uy * curve, my = (A0[1] + B0[1]) / 2 + ux * curve
  const at = q => [(1 - q) ** 2 * A0[0] + 2 * (1 - q) * q * mx + q * q * B0[0], (1 - q) ** 2 * A0[1] + 2 * (1 - q) * q * my + q * q * B0[1]]
  const N = 24, pts = Array.from({ length: N + 1 }, (_, i) => at((i / N) * clamp(p)))
  const ph = reduced ? 0.5 : (t / 0.9) % 1
  const dot = at(dir < 0 ? 1 - ph : ph)
  const d = pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')
  return (
    <g opacity={o}>
      {hi > 0.001 && <path d={d} fill="none" stroke={WARN} strokeWidth="9" opacity={0.3 * hi} strokeLinecap="round" />}
      <path d={d} fill="none" stroke={fault > 0.5 ? FAULT : PRI} strokeWidth="2.6" strokeDasharray="3 6" strokeLinecap="round" opacity="0.85" />
      {flow > 0.001 && p >= 0.999 && <circle cx={dot[0]} cy={dot[1]} r="4.5" fill={PRI} opacity={clamp(flow)} />}
    </g>
  )
}
const curvePt = (a, b, curve, q) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
  const mx = (a[0] + b[0]) / 2 - uy * curve, my = (a[1] + b[1]) / 2 + ux * curve
  return [(1 - q) ** 2 * a[0] + 2 * (1 - q) * q * mx + q * q * b[0], (1 - q) ** 2 * a[1] + 2 * (1 - q) * q * my + q * q * b[1]]
}
// a small building outline (front view) with optional name
function Building({ x0, y0, x1, y1, o = 1, p = 1, glow = 0, name, nameP = 1, nameAt, dash }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="building">
      {glow > 0.001 && <rect x={x0 - 3} y={y0 - 3} width={x1 - x0 + 6} height={y1 - y0 + 6} rx="9" fill="none" stroke={WARN} strokeWidth="10" opacity={0.35 * clamp(glow)} />}
      <DrawRect x0={x0} y0={y0} x1={x1} y1={y1} p={p} rx={6} c={PRI} w={2.4} dash={dash} fillO={0.35} />
      {name && p >= 0.999 && <Lt x={nameAt ? nameAt[0] : x0 + 16} y={nameAt ? nameAt[1] : y0 + 26} s={19} w={800} anchor="start">{typ(name, nameP)}</Lt>}
    </g>
  )
}
// a small office building glyph (rented, remote sites): a box with windows
function OfficeGlyph({ x, y, w = 50, h = 56, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      {glowR(x - w / 2, y - h / 2, w, h, glow, 6)}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      {[0, 1, 2].map(r => [0, 1].map(c => <rect key={`${r}${c}`} x={x + w * (-0.32 + c * 0.42)} y={y + h * (-0.357 + r * 0.268)} width={w * 0.22} height={h * 0.143} rx={h * 0.027} fill={tint(PRI, 35)} />))}
    </g>
  )
}
// a dish glyph (np-1-2 Glyph `dish`) turned to face a direction (deg: 0 = facing right / +x)
function Dish({ x, y, s = 1, face = 0, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  // the Glyph's dish opens toward the upper right (≈ −45°); rotate it so it faces `face`
  return (
    <g opacity={o}>
      {glow > 0.001 && <circle cx={x} cy={y} r={24 * s} fill={WARN} opacity={0.3 * glow} />}
      <g transform={`translate(${x} ${y}) rotate(${face + 45}) scale(${s})`}><Glyph kind="dish" c={PRI} /></g>
    </g>
  )
}
// a grass line (a field)
function Grass({ x0, x1, y, o = 1 }) {
  if (o <= 0.001) return null
  const n = Math.floor((x1 - x0) / 34)
  return (
    <g opacity={o} stroke={SEC} strokeWidth="2.2" strokeLinecap="round" fill="none">
      <line x1={x0} y1={y} x2={x1} y2={y} />
      {Array.from({ length: n }, (_, i) => { const gx = x0 + 14 + i * 34; return <path key={i} d={`M ${gx - 5} ${y} L ${gx - 7} ${y - 9} M ${gx} ${y} L ${gx} ${y - 12} M ${gx + 5} ${y} L ${gx + 7} ${y - 9}`} /> })}
    </g>
  )
}
// a person glyph (head + shoulders)
function Person({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round">
      <circle cx="0" cy="-14" r="8" fill={SURF} />
      <path d="M -14 16 Q -14 -2 0 -2 Q 14 -2 14 16" fill={SURF} />
    </g>
  )
}
// an antenna stick (vertical or rotated): x, y = its centre
function Stick({ x, y, len = 44, rot = 0, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`}>
      {glow > 0.001 && <rect x={-12} y={-len / 2 - 10} width="24" height={len + 20} rx="12" fill={WARN} opacity={0.3 * glow} />}
      <line x1="0" y1={-len / 2} x2="0" y2={len / 2} stroke={PRI} strokeWidth="5" strokeLinecap="round" />
      <circle cx="0" cy={-len / 2} r="4.5" fill={PRI} />
      <rect x="-9" y={len / 2 - 2} width="18" height="8" rx="2" fill={SURF} stroke={PRI} strokeWidth="2" />
    </g>
  )
}

// ====================================================================================================================
// TypeSlots — the four type slots (types, bridge, mesh)
// ====================================================================================================================
const TYPE_NAMES = ['Infrastructure', 'Ad hoc', 'Point to point', 'Mesh']
const slotGeo = (P, i) => (P
  ? { x: i % 2 ? 280 : 40, w: 220, base: i < 2 ? 96 : 126, h: 26 }
  : { x: [96, 310, 524, 738][i], w: 196, base: 107, h: 32 })
// typed[i] 0..1 (the name types), hi[i] glow, second [{ text, p, o, warn }] (desktop lines under the slots), o
function TypeSlots({ P, typed = [], hi = [], second = [], o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="type slots">
      {TYPE_NAMES.map((nm, i) => {
        const g = slotGeo(P, i)
        const k = clamp(dflt(typed[i], 0))
        const top = g.base - (P ? 19 : 23)
        const text = k > 0.001 ? `${i + 1} · ${typ(nm, k)}` : `${i + 1} ·`
        const sc = second[i]
        return (
          <g key={i}>
            {glowR(g.x, top, g.w, g.h, dflt(hi[i], 0), g.h / 2)}
            <rect x={g.x} y={top} width={g.w} height={g.h} rx={g.h / 2} fill={SURF} stroke={k > 0.001 ? PRI : SEC} strokeWidth="2" strokeDasharray={k > 0.001 ? undefined : '5 4'} opacity={k > 0.001 ? 1 : 0.6} />
            <Txt x={g.x + 12} y={g.base} s={19} w={700} anchor="start" o={k > 0.001 ? 1 : 0.55}>{text}</Txt>
            {!P && sc && dflt(sc.o, 1) > 0.001 && <Lt x={g.x + g.w / 2} y={139} s={19} w={700} o={dflt(sc.o, 1)} fill={PRI}>{typ(sc.text, dflt(sc.p, 1))}</Lt>}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// types — Infrastructure and ad hoc (`net-types`)
// ====================================================================================================================
const TYPES = {
  d: {
    left: [60, 150, 460, 500], right: [500, 150, 900, 500],
    sw: [260, 170], swS: 0.5, ap: [260, 250], lap1: [140, 410], lap2: [380, 410], ph: [400, 300],
    room: [90, 372, 430, 450], roomLbl: [260, 442], bss: [78, 206, 446, 458], bssLbl: [438, 226],
    ess: [260, 480, 'middle'], normal: [66, 174, 'start'], q1: [300, 136], q2: [660, 136],
    la: [600, 330], lb: [800, 330], laUp: [600, 250], lbUp: [800, 250], ibss: [700, 286], ibssUp: [700, 206],
    grass: [560, 840, 364], control: [604, 404], shareCable: [[600, 350], [600, 446]], shareLbl: [614, 452, 'start'],
    weak: [602, 482], weakLbl: [620, 489, 'start'],
    printer: [600, 424], phone: [740, 424], ghostAp: [670, 366], noAp: [670, 330], acts: [762, 424, 'start'], qPill: [884, 176],
    misc: [700, 478, 'middle'],
  },
  p: {
    left: [24, 170, 516, 400], right: [24, 410, 516, 640],
    sw: [270, 190], swS: 0.55, ap: [270, 240], lap1: [120, 360], lap2: [270, 360], ph: [420, 300],
    room: [70, 330, 320, 390], roomLbl: [195, 381], bss: [36, 214, 504, 396], bssLbl: [496, 232],
    ess: [316, 190, 'start'], normal: [40, 190, 'start'], q1: [270, 240], q2: [270, 286],
    la: [150, 520], lb: [390, 520], laUp: [150, 470], lbUp: [390, 470], ibss: [270, 486], ibssUp: null,
    grass: [60, 480, 550], control: [40, 444], shareCable: [[150, 538], [150, 564]], shareLbl: [40, 590, 'start'],
    weak: [370, 582], weakLbl: [500, 590, 'end'],
    printer: [150, 560], phone: [390, 560], ghostAp: [270, 560], noAp: [270, 604], acts: [390, 518, 'middle'], qPill: [500, 440],
    misc: [40, 636, 'start'],
  },
}
function TypesScene({ A, P }) {
  const b = A.b, t = A.t, R = A.reduced
  const G = P ? TYPES.p : TYPES.d
  const els = []
  // ---- the tracker: dots 1–4 ✓, dot 5 the teaching dot from b0 «five»
  const teach = b > 0 || A.on('dec16') ? 4 : undefined
  els.push(<Tracker key="tr" A={A} P={P} fill={[1, 1, 1, 1, 0, 0]} teaching={teach} lane={['dec16']} />)
  // ---- the four slots type on «four», 0.25 s apart
  const typed = [0, 1, 2, 3].map(i => A.p('four0', 0.5, i * 0.25, lin))
  const slotHi = [pk(A, 'infrastructure1', 1.4), pk(A, 'ad2', 1.4), 0, 0]
  els.push(<TypeSlots key="slots" P={P} typed={typed} hi={slotHi} />)
  // ---- b0: the two questions (fade on b1 «Infrastructure»)
  const qo = b === 0 ? 1 : b === 1 ? fo(A, 'infrastructure1', 0.3) : 0
  if (qo > 0.001) {
    els.push(
      <g key="qs" opacity={qo}>
        <Tag x={G.q1[0]} y={G.q1[1]} text="who talks to whom?" anchor="middle" tone="neutral" o={fi(A, 'things0', 0.35)} hi={pk(A, 'whom0', 1.2)} />
        <Tag x={G.q2[0]} y={G.q2[1]} text="how does it reach the wire?" anchor="middle" tone="neutral" o={fi(A, 'things0', 0.35, 0.25)} hi={pk(A, 'wired0', 1.2)} />
      </g>,
    )
  }
  // ---- the left (top) panel: infrastructure
  const L = G.left
  const lp = A.p('infrastructure1', 0.7, 0, easeInOut)
  els.push(<DrawRect key="pl" x0={L[0]} y0={L[1]} x1={L[2]} y1={L[3]} p={lp} />)
  if (lp > 0.001) {
    const fill = fi(A, 'infrastructure1', 0.4, 0.4)
    const apHi = pk(A, 'business3', 1.4)
    const cableHi = pk(A, 'wired1', 1.2)
    const swHalf = 20 * G.swS
    const apTop = G.ap[1] - 26 * (P ? 0.7 : 0.85)
    const cab = [[G.sw[0], G.sw[1] + swHalf], [G.ap[0], apTop]]
    const cq = A.since('wired1')
    const cdot = Number.isFinite(cq) && cq >= 0 && cq <= 1 ? along([cab[1], cab[0]], cq) : null
    const clientsO = fi(A, 'only1', 0.4)
    // the room outline and the BSS hull sit under everything
    const roomO = fi(A, 'room1', 0.3) * (b === 1 ? 1 - 0.5 * A.p('bss1', 0.4) : 0.5)
    els.push(
      <g key="infra" opacity={fill}>
        <Hull rect={G.room} p={A.p('room1', 0.6)} o={roomO} r={12} />
        {roomO > 0.001 && A.on('room1', 0.4) && <Lt x={G.roomLbl[0]} y={G.roomLbl[1]} s={19} w={700} o={roomO}>one room</Lt>}
        <Hull rect={G.bss} p={A.p('bss1', 0.7)} r={18} glow={pk(A, 'bss1', 1.2) * 0.5} />
        {A.on('bss1', 0.5) && <Tag x={G.bssLbl[0]} y={G.bssLbl[1]} text="BSS" anchor="end" tone="neutral" o={fi(A, 'bss1', 0.3, 0.5)} />}
        <line x1={cab[0][0]} y1={cab[0][1]} x2={cab[1][0]} y2={cab[1][1]} stroke={PRI} strokeWidth="3" />
        {cableHi > 0.001 && <line x1={cab[0][0]} y1={cab[0][1]} x2={cab[1][0]} y2={cab[1][1]} stroke={WARN} strokeWidth="10" opacity={0.35 * cableHi} strokeLinecap="round" />}
        {cdot && <circle cx={cdot[0]} cy={cdot[1]} r="5" fill={PRI} />}
        <Dev type="switch" x={G.sw[0]} y={G.sw[1]} s={G.swS} t={t} reduced={R} />
        {[G.lap1, G.lap2].map((c, i) => <Client key={i} P={P} kind="laptop" x={c[0]} y={c[1]} t={t} reduced={R} o={clientsO} to={G.ap} toPad={34} linkP={A.p('only1', 0.6)} flow={0} />)}
        <Client P={P} kind="phone" x={G.ph[0]} y={G.ph[1]} t={t} reduced={R} o={clientsO} to={G.ap} toPad={34} linkP={A.p('only1', 0.6, 0.15)} flow={b >= 2 ? 0 : 1} />
        <ApCell P={P} x={G.ap[0]} y={G.ap[1]} t={t} reduced={R} arcs={1} arcsDx={P ? 16 : 18} hi={apHi} />
      </g>,
    )
    // the frame: laptop 1 → AP on «Even» (holds), then on «through» a ring at the AP and on to laptop 2
    if (b === 1) {
      const p1 = A.p('even1', 0.7, 0, easeInOut), p2 = A.p('thr1', 0.7, 0.15, easeInOut)
      // the frame holds just left of the AP (never on its icon), then crosses to laptop 2
      const ap = [G.ap[0] - (P ? 62 : 74), G.ap[1]]
      const pos = p2 > 0 ? along([ap, G.lap2], p2) : along([G.lap1, ap], p1)
      const fadeEnd = 1 - A.p('thr1', 0.4, 1.4)
      const co = fi(A, 'even1', 0.2) * fadeEnd
      const rs = A.since('thr1')
      els.push(
        <g key="frame">
          {Number.isFinite(rs) && rs >= 0 && rs <= 0.7 && !R && <circle cx={G.ap[0]} cy={G.ap[1]} r={30 * (1 + 0.8 * rs / 0.7)} fill="none" stroke={PRI} strokeWidth={3 * (1 - rs / 0.7) + 1} opacity={1 - rs / 0.7} />}
          <MoveChip x={pos[0]} y={pos[1]} o={co} />
        </g>,
      )
    }
    // tags: ESS, normal Wi-Fi
    els.push(
      <g key="infratags">
        <Tag x={G.ess[0]} y={G.ess[1]} text={P ? 'more APs = ESS' : '+ more APs, one name = ESS'} anchor={G.ess[2]} tone="neutral" p={tp(A, 'ess1', '+ more APs, one name = ESS')} o={fi(A, 'ess1', 0.25)} />
        <Tag x={G.normal[0]} y={G.normal[1]} text="normal Wi-Fi" anchor={G.normal[2]} tone="neutral" p={tp(A, 'office1', 'normal Wi-Fi')} o={fi(A, 'office1', 0.25)} />
      </g>,
    )
  }
  // ---- the right (bottom) panel: ad hoc, then Wi-Fi Direct
  const Rr = G.right
  const rp = A.p('ad2', 0.7, 0, easeInOut)
  els.push(<DrawRect key="pr" x0={Rr[0]} y0={Rr[1]} x1={Rr[2]} y1={Rr[3]} p={rp} />)
  if (rp > 0.001) {
    const fill = fi(A, 'ad2', 0.4, 0.4)
    const up = A.p('direct3', 0.6, 0, easeInOut)
    const la = [mix(G.la[0], G.laUp[0], up), mix(G.la[1], G.laUp[1], up)]
    const lb = [mix(G.lb[0], G.lbUp[0], up), mix(G.lb[1], G.lbUp[1], up)]
    const b2o = b === 3 ? fo(A, 'direct3', 0.35) : 1
    const ibssO = fi(A, 'ibss2', 0.3) * (P ? b2o : 1)
    const ib = P || !G.ibssUp ? G.ibss : [G.ibss[0], mix(G.ibss[1], G.ibssUp[1], up)]
    // the file chip, laptop → laptop
    const fp = A.p('file2', 0.7, 0, easeInOut)
    const fs = A.since('file2')
    const fileO = b === 2 && Number.isFinite(fs) && fs >= 0 ? clamp(fs / 0.15) * clamp((2.2 - fs) / 0.3) : 0
    const fpos = along([[la[0] + 40, la[1]], [lb[0] - 40, lb[1]]], fp)
    els.push(
      <g key="adhoc" opacity={fill}>
        <Grass x0={G.grass[0]} x1={G.grass[1]} y={G.grass[2]} o={fi(A, 'field2', 0.4) * b2o} />
        <AirLink a={la} b={lb} padA={P ? 28 : 34} padB={P ? 28 : 34} p={A.p('directly2', 0.6)} t={t} reduced={R} flow={b === 2 || b === 3 ? 1 : 0} curve={-14} />
        <Client P={P} kind="laptop" x={la[0]} y={la[1]} t={t} reduced={R} />
        <Client P={P} kind="laptop" x={lb[0]} y={lb[1]} t={t} reduced={R} />
        {ibssO > 0.001 && <Tag x={ib[0]} y={ib[1]} text="IBSS" anchor="middle" tone="neutral" o={ibssO} p={tp(A, 'ibss2', 'IBSS')} />}
        <MoveChip x={fpos[0]} y={fpos[1]} text="file" o={fileO} />
        <g opacity={b2o}>
          {A.on('control2') && (
            <g opacity={fi(A, 'control2', 0.3)}>
              <XB x={G.control[0] + 16} y={G.control[1]} s={0.9} tone="neutral" />
              <Tag x={G.control[0] + 38} y={G.control[1]} text="no central control" anchor="start" tone="neutral" p={tp(A, 'control2', 'no central control')} />
            </g>
          )}
          {A.on('shares2') && (
            <g opacity={fi(A, 'shares2', 0.3)}>
              <line x1={G.shareCable[0][0]} y1={G.shareCable[0][1]} x2={G.shareCable[1][0]} y2={mix(G.shareCable[0][1], G.shareCable[1][1], A.p('shares2', 0.5))} stroke={SEC} strokeWidth="3" strokeDasharray="7 6" />
              <Lt x={G.shareLbl[0]} y={G.shareLbl[1]} s={19} w={700} anchor={G.shareLbl[2]} fill={SEC}>{typ('only if a laptop shares', tp(A, 'shares2', 'only if a laptop shares', 0.2))}</Lt>
            </g>
          )}
          {A.on('weak2') && (
            <g opacity={fi(A, 'weak2', 0.3)}>
              <StoryGlyph kind="padlock-open" x={P ? G.weakLbl[0] - boldW('weak security') - 16 : G.weak[0]} y={G.weak[1]} c={SEC} o={0.6} />
              <Lt x={G.weakLbl[0]} y={G.weakLbl[1]} s={19} w={700} anchor={G.weakLbl[2]} fill={SEC}>weak security</Lt>
            </g>
          )}
        </g>
      </g>,
    )
    // b3: Wi-Fi Direct (a printer and a phone, no separate AP, the phone plays the AP)
    if (b === 3) {
      const devO = fi(A, 'direct3', 0.4, 0.3)
      const link = A.p('printers3', 0.6)
      els.push(
        <g key="direct">
          <Client P={P} kind="printer" x={G.printer[0]} y={G.printer[1]} t={t} reduced={R} o={devO} hi={pk(A, 'printers3', 1.4)} />
          <Client P={P} kind="phone" x={G.phone[0]} y={G.phone[1]} t={t} reduced={R} o={devO} />
          <AirLink a={G.printer} b={G.phone} padA={P ? 30 : 36} padB={P ? 22 : 24} p={link} t={t} reduced={R} flow={1} />
          {A.on('separate3') && (
            <g opacity={fi(A, 'separate3', 0.35)}>
              {/* round 1 (motion): a struck-through ghost AP + its label, not a ✕ (which read as "link blocked") */}
              <Dev type="ap" x={G.ghostAp[0]} y={G.ghostAp[1]} s={P ? 0.6 : 0.75} ghost={1} t={t} reduced={R} />
              <line x1={G.ghostAp[0] - (P ? 24 : 30)} y1={G.ghostAp[1] + (P ? 18 : 22)} x2={G.ghostAp[0] + (P ? 24 : 30)} y2={G.ghostAp[1] - (P ? 18 : 22)} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
              <Lt x={G.noAp[0]} y={G.noAp[1]} s={19} w={700} fill={SEC}>no separate AP</Lt>
            </g>
          )}
          {A.on('role3') && <Tag x={G.acts[0]} y={G.acts[1] - (P ? 6 : 0)} text="acts as AP" anchor={G.acts[2]} tone="neutral" o={fi(A, 'role3', 0.3)} p={tp(A, 'role3', 'acts as AP')} />}
          {A.on('unexpected3') && <Tag x={G.qPill[0]} y={G.qPill[1]} text="?" anchor="end" tone="warn" o={fi(A, 'unexpected3', 0.25)} hi={pk(A, 'unexpected3', 1.2)} />}
          {A.on('misconfigured3') && <Tag x={G.misc[0]} y={G.misc[1] - (P ? 6 : 0)} text="check for a misconfigured device" anchor={G.misc[2]} tone="warn" o={fi(A, 'misconfigured3', 0.3)} p={A.p('misconfigured3', 0.7, 0, lin)} />}
        </g>,
      )
    }
  }
  return <g data-obj="net types">{els}</g>
}

// ====================================================================================================================
// bridge — Point to point (`net-bridge`): BridgeView
// ====================================================================================================================
const BRIDGE = {
  d: {
    clinic: [60, 200, 330, 440], plot: [630, 200, 900, 440], road: [360, 600, 380, 440], roadV: false, carY: 300,
    cable: [[330, 340], [630, 340]], river: [480, 470], riverLbl: [540, 478], rented: [480, 270], someone: [480, 168, 'middle'],
    dishL: [304, 184], dishR: [656, 184], beamY: 180, antennas: [480, 148], bridgeTag: [480, 148], dishS: 1.1, wedge: 44,
    hull: [44, 124, 916, 452], hullLbl: [900, 144, 'end'], hullLblTag: false, losLbl: [480, 478], km: [480, 226],
    nameR: [646, 226], sites: [[260, 230], [480, 230], [700, 230]], center: [480, 400], siteLblDy: -40, ctrLbl: [452, 480],
  },
  p: {
    clinic: [24, 240, 230, 460], plot: [310, 240, 516, 460], road: [240, 300, 240, 460], roadV: true, carY: 300,
    cable: [[230, 380], [310, 380]], river: [270, 492], riverLbl: null, rented: [270, 186], someone: [302, 186, 'start'],
    dishL: [214, 226], dishR: [326, 226], beamY: 222, antennas: [270, 178], bridgeTag: [270, 178], dishS: 0.85, wedge: 18,
    hull: [30, 196, 510, 476], hullLbl: [270, 476, 'middle'], hullLblTag: true, losLbl: [270, 516], km: null,
    nameR: [326, 266], sites: [[110, 220], [270, 220], [430, 220]], center: [270, 420], siteLblDy: -34, ctrLbl: [472, 502],
  },
}
function Road({ P, G, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  const [x0, x1, y0, y1] = G.road
  return (
    <g opacity={o} data-obj="road">
      {glowR(x0, y0, x1 - x0, y1 - y0, glow, 4)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={tint(SEC, 14)} />
      {G.roadV
        ? <><line x1={x0} y1={y0} x2={x0} y2={y1} stroke={SEC} strokeWidth="2.4" /><line x1={x1} y1={y0} x2={x1} y2={y1} stroke={SEC} strokeWidth="2.4" /><line x1={(x0 + x1) / 2} y1={y0 + 6} x2={(x0 + x1) / 2} y2={y1 - 6} stroke={SEC} strokeWidth="2.4" strokeDasharray="12 10" /></>
        : <><line x1={x0} y1={y0} x2={x1} y2={y0} stroke={SEC} strokeWidth="2.4" /><line x1={x0} y1={y1} x2={x1} y2={y1} stroke={SEC} strokeWidth="2.4" /><line x1={x0 + 6} y1={(y0 + y1) / 2} x2={x1 - 6} y2={(y0 + y1) / 2} stroke={SEC} strokeWidth="2.4" strokeDasharray="12 10" /></>}
      <StoryGlyph kind="car" x={G.roadV ? (x0 + x1) / 2 : x0 + 70} y={G.roadV ? (y0 + y1) / 2 + 64 : (y0 + y1) / 2 - 2} s={0.9} rot={G.roadV ? 90 : 0} c={SEC} />
    </g>
  )
}
function River({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  const wave = dy => `M ${x - 48} ${y + dy} q 12 -8 24 0 t 24 0 t 24 0 t 24 0`
  return <g opacity={o} fill="none" stroke={SEC} strokeWidth="2.6" strokeLinecap="round"><path d={wave(-6)} /><path d={wave(6)} /></g>
}
// a narrow beam between two points (a pencil polygon), drawn from a toward b with p
function Beam({ a, b, w = 10, p = 1, o = 1, glow = 0, dashed }) {
  if (o <= 0.001 || p <= 0.001) return null
  const e = [mix(a[0], b[0], p), mix(a[1], b[1], p)]
  const L = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1
  const nx = -(e[1] - a[1]) / L, ny = (e[0] - a[0]) / L
  const mid = [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2]
  const d = `M ${a[0]} ${a[1]} Q ${mid[0] + nx * w} ${mid[1] + ny * w} ${e[0]} ${e[1]} Q ${mid[0] - nx * w} ${mid[1] - ny * w} ${a[0]} ${a[1]} Z`
  return (
    <g opacity={o}>
      {glow > 0.001 && <path d={d} fill={WARN} opacity={0.35 * glow} stroke={WARN} strokeWidth="8" />}
      <path d={d} fill={tint(PRI, 16)} stroke={PRI} strokeWidth="2" strokeDasharray={dashed ? '6 5' : undefined} />
    </g>
  )
}
function BridgeScene({ A, P }) {
  const b = A.b, t = A.t, R = A.reduced
  const G = P ? BRIDGE.p : BRIDGE.d
  const els = []
  els.push(<Tracker key="tr" A={A} P={P} fill={[1, 1, 1, 1, 0, 0]} teaching={4} />)
  els.push(<TypeSlots key="slots" P={P} typed={[1, 1, 1, 1]} hi={[0, 0, pk(A, 'point0', 1.6), 0]} />)
  // b2 «multipoint»: the stage clears to the multipoint sketch
  const clear = b === 2 ? A.p('multipoint2', 0.45) : 0
  const mainO = 1 - clear
  if (mainO > 0.001) {
    const bothGlow = pk(A, 'buildings0', 1.4)
    const C = G.clinic, Pl = G.plot
    const cableO = (b === 0 ? fi(A, 'cable0', 0.3) : 1) * (b === 2 ? fo(A, 'cable2', 0.45) : 1)
    const cp = A.p('cable0', 0.5)
    const cx = (G.cable[0][0] + G.cable[1][0]) / 2
    const leaveB0 = b === 0 ? 1 : b === 1 ? fo(A, 'directional1', 0.4) : 0
    // the dishes and the beam (b1, b2)
    const dishO = b === 0 ? 0 : b === 1 ? fi(A, 'directional1', 0.4) : 1
    const aim = b === 0 ? 0 : b === 1 ? A.p('aimed1', 0.5, 0, easeInOut) : 1
    const beamP = b === 0 ? 0 : b === 1 ? A.p('aimed1', 0.6, 0.3) : 1
    const pl = [G.dishL[0] + 14, G.beamY], pr = [G.dishR[0] - 14, G.beamY]
    const wedgeO = b === 1 ? fi(A, 'focuses1', 0.4) * fo(A, 'bridge1', 0.4) : 0
    const hullP = b === 1 ? A.p('one1b', 0.8) : b === 2 ? A.p('joins2', 0.8) : 0
    const hullO = b === 1 ? 1 : b === 2 ? fi(A, 'joins2', 0.2) : 0
    const losO = b === 1 ? fi(A, 'sight1', 0.4) : b === 2 ? fo(A, 'rents2', 0.4) : 0
    const kmO = b === 1 ? fi(A, 'kilometers1', 0.3) : b === 2 ? fo(A, 'rents2', 0.4) : 0
    const bridgeO = b === 1 ? fi(A, 'bridge1', 0.3) : b === 2 ? 1 : 0
    const antO = b === 1 ? fi(A, 'minutes1', 0.3) * fo(A, 'bridge1', 0.3) : 0
    // the frame chip crossing the beam on «point-to-point»
    const fs = A.since('p2p2')
    const fq = b === 2 && Number.isFinite(fs) && fs >= 0 ? clamp(fs / 0.8) : -1
    els.push(
      <g key="main" opacity={mainO}>
        <Hull rect={G.hull} p={hullP} o={hullO} r={22} glow={pk(A, b === 1 ? 'one1b' : 'joins2', 1.2) * 0.5} />
        {hullP > 0.5 && (G.hullLblTag
          ? <Tag x={G.hullLbl[0]} y={G.hullLbl[1]} text="one network" anchor="middle" tone="neutral" o={hullO * clamp(hullP * 2 - 1)} />
          : <Lt x={G.hullLbl[0]} y={G.hullLbl[1]} s={19} w={800} anchor={G.hullLbl[2]} o={hullO * clamp(hullP * 2 - 1)}>one network</Lt>)}
        <Road P={P} G={G} glow={pk(A, 'road0', 1.2)} />
        <Building x0={C[0]} y0={C[1]} x1={C[2]} y1={C[3]} name="clinic" glow={bothGlow} />
        <Building x0={Pl[0]} y0={Pl[1]} x1={Pl[2]} y1={Pl[3]} p={b === 0 ? A.p('two0', 0.7, 0, easeInOut) : 1} glow={bothGlow * 1} name={b === 2 && A.on('rents2') ? 'rented office' : null} nameP={tp(A, 'rents2', 'rented office')} nameAt={G.nameR} />
        {/* the cable across the road, ✕ */}
        {cableO > 0.001 && (
          <g opacity={cableO}>
            <line x1={G.cable[0][0]} y1={G.cable[0][1]} x2={mix(G.cable[0][0], G.cable[1][0], cp)} y2={G.cable[1][1]} stroke={PRI} strokeWidth="3.5" strokeDasharray="10 6" />
            <XB x={cx} y={G.cable[0][1]} s={0.9} tone="neutral" o={A.p('cable0', 0.3, 0.4)} />
          </g>
        )}
        <River x={G.river[0]} y={G.river[1]} o={fi(A, 'river0', 0.3) * leaveB0} />
        {G.riverLbl && <Lt x={G.riverLbl[0]} y={G.riverLbl[1]} s={19} w={700} anchor="start" fill={SEC} o={fi(A, 'river0', 0.3) * leaveB0}>river</Lt>}
        <OfficeGlyph x={G.rented[0]} y={G.rented[1]} w={P ? 40 : 50} h={P ? 44 : 56} o={fi(A, 'rented0', 0.3) * leaveB0} />
        <Tag x={G.someone[0]} y={G.someone[1]} text="someone else's" anchor={G.someone[2]} tone="neutral" o={fi(A, 'rented0', 0.3, 0.2) * leaveB0} />
        {/* line of sight (b1) */}
        {losO > 0.001 && (
          <g opacity={losO}>
            <line x1={pl[0]} y1={G.beamY + 22} x2={mix(pl[0], pr[0], A.p('sight1', 0.6))} y2={G.beamY + 22} stroke={SEC} strokeWidth="2.2" strokeDasharray="4 7" />
            <Lt x={G.losLbl[0]} y={G.losLbl[1]} s={19} w={700} fill={PRI}>{P ? typ('line of sight · several km', A.on('kilometers1') ? 1 : 0.54) : 'line of sight'}</Lt>
          </g>
        )}
        {G.km && <Tag x={G.km[0]} y={G.km[1]} text="several km possible" anchor="middle" tone="neutral" o={kmO} p={tp(A, 'kilometers1', 'several km possible')} />}
        {/* the beam, the wedges, the dishes */}
        <Beam a={pl} b={pr} w={P ? 6 : 9} p={beamP} glow={b === 2 ? pk(A, 'p2p2', 1.2) : 0} />
        {wedgeO > 0.001 && [[pl, 1], [pr, -1]].map(([q, sgn], i) => <path key={i} d={`M ${q[0]} ${q[1]} L ${q[0] + sgn * G.wedge} ${q[1] - G.wedge * 0.3} L ${q[0] + sgn * G.wedge} ${q[1] + G.wedge * 0.3} Z`} fill={tint(WARN, 40)} stroke={WARN} strokeWidth="2" opacity={wedgeO} />)}
        {dishO > 0.001 && [G.dishL, G.dishR].map((q, i) => <line key={i} x1={q[0]} y1={q[1] + 10} x2={q[0]} y2={i ? G.plot[1] : G.clinic[1]} stroke={PRI} strokeWidth="3" opacity={dishO} />)}
        <Dish x={G.dishL[0]} y={G.dishL[1] - 4} s={G.dishS} face={mix(-90, 0, aim)} o={dishO} />
        <Dish x={G.dishR[0]} y={G.dishR[1] - 4} s={G.dishS} face={mix(-90, 180, aim)} o={dishO} />
        {fq >= 0 && fq < 1 && !P && <MoveChip x={mix(pl[0] + 40, pr[0] - 40, fq)} y={G.beamY} o={clamp((1 - fq) * 6)} />}
        <Tag x={G.antennas[0]} y={G.antennas[1]} text="→ antennas" anchor="middle" tone="soft" o={antO} />
        <Tag x={G.bridgeTag[0]} y={G.bridgeTag[1] + (P ? 0 : 0)} text="bridge" anchor="middle" tone="neutral" o={bridgeO} p={tp(A, 'bridge1', 'bridge')} hi={b === 2 ? pk(A, 'p2p2', 1.2) : 0} />
      </g>,
    )
  }
  // ---- the multipoint sketch
  if (clear > 0.001) {
    const c = G.center
    const so = fi(A, 'multipoint2', 0.4, 0.3)
    els.push(
      <g key="mp" opacity={so}>
        {G.sites.map((s, i) => (
          <g key={i}>
            <Beam a={[c[0], c[1] - 18]} b={[s[0], s[1] + (P ? 26 : 32)]} w={P ? 6 : 8} p={A.p('multipoint2', 0.6, 0.5 + i * 0.15)} glow={pk(A, 'sites2', 1, i * 0.3)} />
            <OfficeGlyph x={s[0]} y={s[1]} w={P ? 40 : 50} h={P ? 44 : 56} glow={pk(A, 'sites2', 1, i * 0.3)} />
            <Lt x={s[0]} y={s[1] + G.siteLblDy} s={19} w={700}>{`site ${i + 1}`}</Lt>
          </g>
        ))}
        <Stick x={c[0]} y={c[1]} len={40} />
        <Lt x={c[0]} y={c[1] + 52} s={19} w={800}>central antenna</Lt>
        <Lt x={c[0]} y={c[1] + 80} s={19} w={700} fill={SEC}>point to multipoint</Lt>
      </g>,
    )
  }
  return <g data-obj="net bridge">{els}</g>
}

// ====================================================================================================================
// mesh — Mesh (`net-mesh`): the generic sketch (b0–b2), KennelYard (b3–b4), the two-question card (b4)
// ====================================================================================================================
const MESH = {
  d: {
    aps: [[200, 320], [450, 320], [700, 320]], ap4: [450, 456], tagY: 374, barY: 412, slower: [450, 462], rootTag: [200, 'middle'],
    rootCable: [[168, 320], [84, 320], [84, 452]], sw: [84, 462], heal: [500, 456], watch: [780, 312],
    places: { y: 420, xs: [240, 400, 560, 720], lblY: 470, lbls: ['warehouses', 'outdoor areas', 'older buildings', 'home mesh kits'] },
    annex: [60, 200, 300, 446], yard: [330, 200, 900, 446], annexName: [76, 226], yardName: [346, 226],
    fiber: [[24, 380], [106, 380]], patch: [120, 380], fiberLbl: [[76, 414], [76, 438]],
    root: [200, 300], rootCab: [[200, 322], [200, 380], [134, 380]], trench: [[300, 420], [476, 420]], noTrench: [388, 398],
    poles: [[520, 300], [740, 360]], ground: 440, poleNames: [[560, 306, 'start'], [784, 372, 'start']], tablet: [852, 410], rootName: [164, 306, 'end'],
    card: [120, 150, 840, 262], q1: [144, 194], q2: [144, 242],
  },
  p: {
    aps: [[100, 300], [270, 300], [440, 300]], ap4: [270, 420], tagY: 338, barY: 364, slower: [270, 398], rootTag: [46, 'start'],
    rootCable: [[73, 300], [36, 300], [36, 462]], sw: [58, 470], heal: [310, 420], watch: [494, 262],
    places: { y: 576, xs: [80, 200, 330, 460], lblY: 628, lbls: ['warehouse', 'outdoors', 'old building', 'home kit'] },
    annex: [24, 180, 200, 420], yard: [220, 180, 516, 520], annexName: [36, 206], yardName: [232, 206],
    fiber: [[24, 352], [46, 352]], patch: [60, 352], fiberLbl: [[40, 384], [40, 408]],
    root: [110, 300], rootCab: [[110, 318], [110, 352], [74, 352]], trench: [[200, 404], [288, 404]], noTrench: [245, 442],
    poles: [[300, 300], [440, 420]], ground: 500, poleNames: [[330, 306, 'start'], [406, 426, 'end']], tablet: [360, 484], rootName: [78, 306, 'end'],
    card: [24, 160, 516, 316], q1: [40, 188], q2: [40, 252], a1: [40, 216], a2: [40, 280],
  },
}
// four place glyphs (warehouse, outdoor, older building, home): x, y = the glyph's centre
function PlaceGlyph({ kind, x, y, o = 1, sc = 1 }) {
  if (o <= 0.001) return null
  const st = { fill: 'none', stroke: PRI, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let body
  if (kind === 0) body = <g {...st}><path d="M -26 18 L -26 -6 L 0 -20 L 26 -6 L 26 18 Z" fill={SURF} /><path d="M -12 18 L -12 2 L 12 2 L 12 18 M -12 8 L 12 8 M -12 13 L 12 13" strokeWidth="2" /></g>
  else if (kind === 1) body = <g {...st}><circle cx="-6" cy="-8" r="12" fill={SURF} /><path d="M -6 4 L -6 18 M -26 18 L 26 18" /><circle cx="14" cy="-12" r="6" strokeWidth="2.2" /><path d="M 14 -22 L 14 -24 M 24 -12 L 26 -12 M 21 -19 L 22.5 -20.5" strokeWidth="2" /></g>
  else if (kind === 2) body = <g {...st}><path d="M -24 -8 L 0 -20 L 24 -8 Z" fill={SURF} /><path d="M -24 18 L 24 18 M -22 -8 L 22 -8" /><path d="M -15 -6 L -15 16 M -5 -6 L -5 16 M 5 -6 L 5 16 M 15 -6 L 15 16" strokeWidth="2.4" /></g>
  else body = <g {...st}><path d="M -18 18 L -18 -2 L 0 -18 L 18 -2 L 18 18 Z" fill={SURF} /><path d="M -6 8 A 8 8 0 0 1 6 8 M -11 3 A 14 14 0 0 1 11 3" strokeWidth="2.2" /><circle cx="0" cy="12" r="2.2" fill={PRI} stroke="none" /></g>
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${sc})`}>{body}</g>
}
// a hop sequence along points: chip position at time s (seconds since its cue), `seg` seconds per hop; null when done
function hopAt(pts, s, seg = 0.7) {
  if (!Number.isFinite(s) || s < 0) return null
  const n = pts.length - 1
  const k = s / seg
  if (k >= n) return { pos: pts[n], done: true, i: n }
  const i = Math.floor(k), q = easeInOut(k - i)
  return { pos: [mix(pts[i][0], pts[i + 1][0], q), mix(pts[i][1], pts[i + 1][1], q)], done: false, i }
}
function ThroughputBar({ x, y, k = 1, o = 1, w = 100 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - 6} width={w} height="12" rx="6" fill={tint(SEC, 18)} stroke={SEC} strokeWidth="1.5" />
      <rect x={x - w / 2} y={y - 6} width={Math.max(6, w * clamp(k))} height="12" rx="6" fill={PRI} opacity="0.75" />
    </g>
  )
}
function MeshScene({ A, P }) {
  const b = A.b, t = A.t, R = A.reduced
  const G = P ? MESH.p : MESH.d
  const els = []
  const fill5 = b < 4 ? 0 : A.p('decision4', 0.9, 0, lin)
  els.push(<Tracker key="tr" A={A} P={P} fill={[1, 1, 1, 1, fill5, 0]} teaching={4} lane={['decision4']} />)
  const allGlow = b === 4 ? pk(A, 'types4', 1.4) : 0
  const second = b >= 4 && !P ? [
    { text: '✓ through an AP', p: tp(A, 'yes4', '✓ through an AP'), o: fi(A, 'yes4', 0.2) },
    { text: '✕ no AP', p: tp(A, 'no4', '✕ no AP'), o: fi(A, 'no4', 0.2) },
    { text: 'two sites', p: tp(A, 'links4', 'two sites'), o: fi(A, 'links4', 0.2) },
    { text: 'covers an area', p: tp(A, 'covers4', 'covers an area'), o: fi(A, 'covers4', 0.2) },
  ] : []
  els.push(<TypeSlots key="slots" P={P} typed={[1, 1, 1, 1]} hi={[allGlow, allGlow, allGlow, b === 0 ? pk(A, 'mesh0', 1.6) + allGlow : allGlow]} second={second} />)
  // ---------------- the generic sketch (b0–b2) ----------------
  const sketchO = b <= 2 ? 1 : b === 3 ? fo(A, 'brightwaters3', 0.45) : 0
  if (sketchO > 0.001) {
    const dimK = b === 2 ? 1 - 0.7 * A.p('hard2', 0.5) : 1
    const [a1, a2, a3] = G.aps
    const apO = b === 0 ? fi(A, 'cable0', 0.4) : 1
    const ghostO = b === 0 ? fi(A, 'cable0', 0.3) * fo(A, 'cable0', 0.6, 1.6) : 0
    const airP = b === 0 ? A.p('air0', 0.6) : 1
    const rootP = b === 0 ? A.p('root0', 0.6) : 1
    // the failure (b1 «fails» … «cost»)
    const failK = b === 1 ? fi(A, 'fails1', 0.35) * fo(A, 'cost1', 0.45) : 0
    const ap4O = failK
    const r = P ? 30 : 36
    // hop chips: b0 «hop» AP3 → AP2 → root; b1 «path» AP3 → AP4 → root; b1 «airtime» AP3 → AP2 → root (arcs pulse)
    const up = P ? 26 : 30
    let chip = null, chipKey = null, hopHi = [0, 0, 0, 0]
    if (b === 0) { const h = hopAt([a3, a2, a1], A.since('hop0')); if (h) { chip = h; chipKey = 'hop0'; hopHi = [h.i === 1 && !h.done ? 1 : 0, h.i === 0 && !h.done ? 1 : 0, 0, 0] } }
    if (b === 1) {
      const h1 = A.on('cost1') ? null : hopAt([a3, G.ap4, a1], A.since('path1'))
      const h2 = hopAt([a3, a2, a1], A.since('airtime1'))
      if (h2) { chip = h2; chipKey = 'airtime1'; hopHi = [h2.i === 1 && !h2.done ? 1 : 0, h2.i === 0 && !h2.done ? 1 : 0, 0, 0] } else if (h1) { chip = h1; chipKey = 'path1'; hopHi = [0, 0, h1.i === 0 && !h1.done ? 1 : 0, h1.i === 1 && !h1.done ? 1 : 0] }
    }
    const chipO = chip ? (chip.done ? clamp(1 - (A.since(chipKey) - 2.1) / 0.4) : 1) : 0
    // bars (b1 «cost» → b2 «hard»)
    const barO = b === 1 ? fi(A, 'cost1', 0.4, 0.3) : b === 2 ? fo(A, 'hard2', 0.4) : 0
    const fallK = [1, 1 - 0.45 * A.p('falls1', 0.4, 0), 1 - 0.7 * A.p('falls1', 0.4, 0.45)]
    const barK = b === 2 ? [1, 0.55, 0.3] : fallK
    const healO = b === 1 ? fi(A, 'selfhealing1', 0.3) * fo(A, 'cost1', 0.4) : 0
    const slowO = b === 1 ? fi(A, 'falls1', 0.3, 0.9) : b === 2 ? fo(A, 'hard2', 0.4) : 0
    const watchK = b === 1 ? A.p('rises1', 0.5, 0, backOut) : b === 2 ? fo(A, 'hard2', 0.4) : 0
    const dead2 = failK
    els.push(
      <g key="sketch" opacity={sketchO}>
        <g opacity={dimK}>
          {/* ghost cables (b0 «cable»), the root's cable */}
          {ghostO > 0.001 && G.aps.map((a, i) => <line key={i} x1={a[0]} y1={a[1] + 24} x2={a[0]} y2={a[1] + (P ? 110 : 120)} stroke={SEC} strokeWidth="3" strokeDasharray="7 6" opacity={ghostO} />)}
          {rootP > 0.001 && (
            <g>
              <path d={`M ${G.rootCable.map(q => q.join(' ')).join(' L ')}`} fill="none" stroke={PRI} strokeWidth="3.2" pathLength="1" strokeDasharray={`${rootP} 1`} />
              <Dev type="switch" x={G.sw[0]} y={G.sw[1]} s={P ? 0.4 : 0.45} o={clamp(rootP * 2 - 1)} t={t} reduced={R} />
            </g>
          )}
          {/* air links between neighbours (and the failure's detour through AP 4) */}
          <AirLink a={a1} b={a2} padA={r} padB={r} curve={-34} p={airP} t={t} reduced={R} hi={hopHi[0] * (b === 1 && A.on('airtime1') ? 1 : 0.5)} o={1 - 0.6 * dead2} />
          <AirLink a={a2} b={a3} padA={r} padB={r} curve={-34} p={A.p('air0', 0.6, 0.2)} t={t} reduced={R} hi={hopHi[1] * (b === 1 && A.on('airtime1') ? 1 : 0.5)} o={1 - 0.6 * dead2} />
          <AirLink a={a3} b={G.ap4} padA={r} padB={r} curve={14} o={ap4O} p={A.p('fails1', 0.5, 0.3)} t={t} reduced={R} hi={hopHi[2] * 0.5} />
          <AirLink a={G.ap4} b={a1} padA={r} padB={r} curve={14} o={ap4O} p={A.p('fails1', 0.5, 0.5)} t={t} reduced={R} hi={hopHi[3] * 0.5} />
          {G.aps.map((a, i) => <ApCell key={i} P={P} x={a[0]} y={a[1]} t={t} reduced={R} o={apO * (i === 1 ? 1 - 0.55 * dead2 : 1)} arcs={i === 1 ? 1 - dead2 : 1} />)}
          <ApCell P={P} x={G.ap4[0]} y={G.ap4[1]} t={t} reduced={R} o={ap4O} arcs={1} />
          {dead2 > 0.001 && <XB x={a2[0] + (P ? 22 : 28)} y={a2[1] - (P ? 18 : 22)} s={0.9} o={dead2} />}
          <Tag x={G.rootTag[0]} y={G.tagY} text="root (cabled)" anchor={G.rootTag[1]} tone="neutral" o={fi(A, 'root0', 0.3, 0.3)} p={tp(A, 'root0', 'root (cabled)', 0.3)} />
          {[a2, a3].map((a, i) => <Tag key={i} x={a[0]} y={G.tagY} text="mesh AP" anchor="middle" tone="neutral" o={fi(A, 'relay0', 0.3, i * 0.25)} />)}
          <Tag x={G.heal[0]} y={G.heal[1]} text="self-healing" anchor="start" tone="neutral" o={healO} p={tp(A, 'selfhealing1', 'self-healing')} />
          {G.aps.map((a, i) => <ThroughputBar key={i} x={a[0]} y={G.barY} k={barK[i]} o={barO} w={P ? 90 : 100} />)}
          <Lt x={G.slower[0]} y={G.slower[1]} s={19} w={700} o={slowO}>slower each hop</Lt>
          {watchK > 0.001 && <StoryGlyph kind="stopwatch" x={G.watch[0]} y={G.watch[1]} s={mix(0.6, 1.3, clamp(watchK))} o={clamp(watchK * 2)} />}
          {chip && <MoveChip x={chip.pos[0]} y={chip.pos[1] - up - 10} o={chipO} />}
        </g>
        {/* b2: the four places */}
        {b === 2 && G.places.xs.map((x, i) => {
          const key = ['warehouses2', 'outdoor2', 'older2', 'homes2'][i]
          const o = fi(A, key, 0.3)
          return (
            <g key={i}>
              <PlaceGlyph kind={i} x={x} y={G.places.y} o={o} sc={pop(A, key)} />
              <Lt x={x} y={G.places.lblY} s={19} w={700} o={o}>{G.places.lbls[i]}</Lt>
            </g>
          )
        })}
      </g>,
    )
  }
  // ---------------- the kennel yard (b3–b4) ----------------
  const yardO = b === 3 ? fi(A, 'brightwaters3', 0.5, 0.3) : b >= 4 ? 1 - 0.7 * A.p('types4', 0.5) : 0
  if (yardO > 0.001) {
    const an = G.annex, yd = G.yard
    const fibHi = pk(A, 'fiber3', 1.4)
    const tabO = fi(A, 'tablets3', 0.4)
    const trenchP = A.p('trench3', 0.7)
    const polesO = fi(A, 'poles3', 0.4)
    const rootO = fi(A, 'root3', 0.4)
    const [p1, p2] = G.poles
    // the tablet's frame: tablet → pole 2 → pole 1 → root (0.7 s each), then the root's cable glows
    const h = b === 3 ? hopAt([G.tablet, p2, p1, G.root], A.since('root3'), 0.55) : null
    const cabHi = b === 3 ? pk(A, 'cabled3', 1.4) : 0
    const r = P ? 30 : 36
    els.push(
      <g key="yard" opacity={yardO}>
        <Building x0={an[0]} y0={an[1]} x1={an[2]} y1={an[3]} name="annex" nameAt={G.annexName} />
        <DrawRect x0={yd[0]} y0={yd[1]} x1={yd[2]} y1={yd[3]} rx={14} c={PRI} dash="10 8" fillO={0.2} glow={pk(A, 'yard3', 1.4)} />
        <Lt x={G.yardName[0]} y={G.yardName[1]} s={19} w={800} anchor="start">kennel yard</Lt>
        {/* fiber from off-frame left into the annex */}
        <line x1={G.fiber[0][0]} y1={G.fiber[0][1]} x2={G.fiber[1][0]} y2={G.fiber[1][1]} stroke={PRI} strokeWidth="3" />
        {fibHi > 0.001 && <line x1={G.fiber[0][0]} y1={G.fiber[0][1]} x2={G.fiber[1][0]} y2={G.fiber[1][1]} stroke={WARN} strokeWidth="11" opacity={0.35 * fibHi} strokeLinecap="round" />}
        <rect x={G.patch[0] - 14} y={G.patch[1] - 10} width="28" height="20" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.2" />
        <g opacity={fi(A, 'fiber3', 0.3)}>
          <Lt x={G.fiberLbl[0][0]} y={G.fiberLbl[0][1]} s={19} w={800} anchor="start">fiber</Lt>
          <Lt x={G.fiberLbl[1][0]} y={G.fiberLbl[1][1]} s={19} w={700} anchor="start" fill={SEC}>ch 1.5 · Lab 14</Lt>
        </g>
        {/* the trench that isn't allowed */}
        {trenchP > 0.001 && (
          <g>
            <line x1={G.trench[0][0]} y1={G.trench[0][1]} x2={mix(G.trench[0][0], G.trench[1][0], trenchP)} y2={G.trench[1][1]} stroke={SEC} strokeWidth="4" strokeDasharray="9 7" />
            <XB x={(G.trench[0][0] + G.trench[1][0]) / 2} y={G.trench[0][1]} s={0.9} tone="neutral" o={fi(A, 'allowed3', 0.3)} />
            <Lt x={G.noTrench[0]} y={G.noTrench[1]} s={19} w={800} o={fi(A, 'allowed3', 0.3)}>no trench</Lt>
          </g>
        )}
        {/* the root AP in the annex and its cable to the fiber */}
        <g opacity={rootO}>
          <path d={`M ${G.rootCab.map(q => q.join(' ')).join(' L ')}`} fill="none" stroke={PRI} strokeWidth="3" />
          {cabHi > 0.001 && <path d={`M ${G.rootCab.map(q => q.join(' ')).join(' L ')}`} fill="none" stroke={WARN} strokeWidth="11" opacity={0.35 * cabHi} strokeLinecap="round" />}
        </g>
        <AirLink a={p2} b={p1} padA={r} padB={r} curve={-20} p={A.p('root3', 0.5)} t={t} reduced={R} hi={h && !h.done && h.i === 1 ? 0.8 : 0} />
        <AirLink a={p1} b={G.root} padA={r} padB={r} curve={-30} p={A.p('root3', 0.5, 0.2)} t={t} reduced={R} hi={h && !h.done && h.i === 2 ? 0.8 : 0} />
        <ApCell P={P} x={G.root[0]} y={G.root[1]} t={t} reduced={R} o={rootO} arcs={1} name="root" nameAt={G.rootName} />
        {/* the poles and their mesh APs */}
        {[p1, p2].map((q, i) => (
          <g key={i} opacity={polesO}>
            <line x1={q[0]} y1={q[1] + (P ? 18 : 22)} x2={q[0]} y2={G.ground} stroke={PRI} strokeWidth="4" strokeLinecap="round" />
            <line x1={q[0] - 12} y1={G.ground} x2={q[0] + 12} y2={G.ground} stroke={PRI} strokeWidth="3" strokeLinecap="round" />
            <ApCell P={P} x={q[0]} y={q[1]} t={t} reduced={R} arcs={1} name="mesh AP" nameAt={G.poleNames[i]} />
          </g>
        ))}
        <Client P={P} kind="tablet" x={G.tablet[0]} y={G.tablet[1]} t={t} reduced={R} o={tabO} to={p2} toPad={r} linkP={A.p('tablets3', 0.5, 0.3)} linkO={0.9} />
        {h && <MoveChip x={h.pos[0]} y={h.pos[1] - (P ? 30 : 34)} o={h.done ? clamp(1 - (A.since('root3') - 1.65) / 0.3) : 1} />}
      </g>,
    )
  }
  // ---------------- the two-question card (b4) ----------------
  if (b >= 4) { // b5 (the exam pin) keeps b4's settled frame
    const cardO = fi(A, 'questions4', 0.4)
    const c = G.card
    const q1 = 'Does everything go through an AP?'
    const q2a = 'Linking two sites,', q2 = 'Linking two sites, or covering an area?'
    const q2p = A.on('cov4') ? (q2a.length + tp(A, 'cov4', q2.slice(q2a.length)) * (q2.length - q2a.length)) / q2.length : (tp(A, 'sites4', q2a) * q2a.length) / q2.length
    const a1a = 'Infrastructure ✓', a1 = 'Infrastructure ✓ · Ad hoc ✕ (no AP)'
    const a2a = 'P2P: two sites', a2 = 'P2P: two sites · Mesh: an area'
    const grow = (k1, k2, part, full) => (A.on(k2) ? (part.length + tp(A, k2, full.slice(part.length)) * (full.length - part.length)) / full.length : (tp(A, k1, part) * part.length) / full.length)
    els.push(
      <g key="card" opacity={cardO} data-obj="question card">
        <rect x={c[0]} y={c[1]} width={c[2] - c[0]} height={c[3] - c[1]} rx="14" fill={SURF} stroke={PRI} strokeWidth="2" />
        <Txt x={G.q1[0]} y={G.q1[1]} s={P ? 19 : 21} w={800} anchor="start">{typ(q1, tp(A, 'through4', q1))}</Txt>
        <Txt x={G.q2[0]} y={G.q2[1]} s={P ? 19 : 21} w={800} anchor="start">{typ(q2, q2p)}</Txt>
        {P && <Txt x={G.a1[0]} y={G.a1[1]} s={19} w={600} anchor="start" fill={PRI}>{typ(a1, grow('yes4', 'no4', a1a, a1))}</Txt>}
        {P && <Txt x={G.a2[0]} y={G.a2[1]} s={19} w={600} anchor="start" fill={PRI}>{typ(a2, grow('links4', 'covers4', a2a, a2))}</Txt>}
      </g>,
    )
  }
  return <g data-obj="net mesh">{els}</g>
}

// ====================================================================================================================
// Pattern — the top view: five precomputed shapes that cross-fade (circle, lobe, fan, beam, pencil)
// ====================================================================================================================
// Each shape is a polar curve r(θ) = L·f(θ) round the AP (θ = 0 along `dir`), with L chosen so its area ½∫r²dθ equals the
// reference circle's πR² ("same energy"). The lobe has the AP at its back end; fan ≈ 75° drawn ("60–90°"), beam ≈ 30°
// ("20–40°"), pencil ≈ 8° (runs off the frame). Super-Gaussian sides: f = exp(−½(θ/σ)⁴), drawn width ≈ 2.5σ.
const D2R = Math.PI / 180
const SHAPE_F = {
  circle: () => 1,
  lobe: th => Math.cos(th / 2) ** 14,
  fan: th => Math.exp(-0.5 * (th / (30 * D2R)) ** 4),
  beam: th => Math.exp(-0.5 * (th / (12 * D2R)) ** 4),
  pencil: th => Math.exp(-0.5 * (th / (3.2 * D2R)) ** 4),
}
const SHAPE_K = {}
const shapeK = name => {
  if (SHAPE_K[name]) return SHAPE_K[name]
  const f = SHAPE_F[name], N = 4000
  let s = 0
  for (let i = 0; i < N; i++) { const th = -Math.PI + ((i + 0.5) * 2 * Math.PI) / N; s += f(th) ** 2 }
  s *= (2 * Math.PI) / N
  SHAPE_K[name] = Math.sqrt((2 * Math.PI) / s)
  return SHAPE_K[name]
}
export const shapeLen = (name, R) => R * shapeK(name)
// the wide lobe is squeezed along x (and stretched by the same factor across, so its area stays πR²) when its tip would
// pass the frame margin: phones, where a flat-cut tip looked like a clipping bug (round 2)
const lobeSx = (cx, R, P) => Math.min(1, ((P ? 540 : 960) - 32 - cx) / shapeLen('lobe', R))
function shapeD(name, cx, cy, R, dir = 0, P = false) {
  // every point stays 28 units inside the frame (a shape that would run off the edge ends flat at it)
  const W = P ? 540 : 960, H = P ? 675 : 540, m = 28
  const f = SHAPE_F[name], L = shapeLen(name, R)
  const narrow = name === 'pencil' || name === 'beam'
  const sx = name === 'lobe' ? lobeSx(cx, R, P) : 1
  const N = narrow ? 720 : 180
  const pts = []
  for (let i = 0; i <= N; i++) {
    // a denser sampling near θ = 0 for the narrow shapes
    const u = -1 + (2 * i) / N
    const th = narrow ? Math.sign(u) * Math.abs(u) ** 3 * Math.PI : u * Math.PI
    const r = Math.max(name === 'circle' ? R : 0, L * f(th))
    pts.push([clamp(cx + r * sx * Math.cos(th + dir * D2R), m, W - m), clamp(cy + (r / sx) * Math.sin(th + dir * D2R), m, H - m)])
  }
  return `M ${pts.map(q => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' L ')} Z`
}
// Pattern({ cx, cy, R, shape, prev, p (cross-fade 0..1), dir (deg), o, glow, refO (the dashed reference circle), ap,
//   apS, apHi, strong }) — the AP icon is drawn on top (ap: false hides it)
function Pattern({ P, t = 0, reduced, cx, cy, R, shape = 'circle', prev, p = 1, dir = 0, o = 1, glow = 0, refO = 0.3, refDash = '8 8', ap = true, apS, apHi = 0, solidK = 1, refC = SEC }) {
  const hid = useId().replace(/:/g, '')
  if (o <= 0.001) return null
  const layer = (name, k) => {
    if (!name || k <= 0.001) return null
    const d = shapeD(name, cx, cy, R, dir, P)
    return (
      <g key={name} opacity={k}>
        {glow > 0.001 && <path d={d} fill={WARN} opacity={0.3 * glow} stroke={WARN} strokeWidth="10" />}
        <path d={d} fill={tint(PRI, 10)} />
        <path d={d} fill={`url(#${hid})`} />
        <path d={d} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
      </g>
    )
  }
  const q = prev && prev !== shape ? clamp(p) : 1
  return (
    <g opacity={o} data-obj="pattern">
      <defs><pattern id={hid} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke={SEC} strokeWidth="1.6" opacity="0.55" /></pattern></defs>
      {refO > 0.001 && <circle cx={cx} cy={cy} r={R} fill="none" stroke={refC} strokeWidth="2" strokeDasharray={refDash} opacity={refO} />}
      <g opacity={solidK}>
        {prev && prev !== shape && layer(prev, 1 - q)}
        {layer(shape, q)}
      </g>
      {ap && <ApCell P={P} x={cx} y={cy} s={apS ?? (P ? 0.6 : 0.75)} t={t} reduced={reduced} arcs={0} hi={apHi} />}
    </g>
  )
}
// an angle arc at the AP with its text
function AngleArc({ cx, cy, r = 70, deg = 75, dir = 0, text, at, o = 1, anchor = 'start' }) {
  if (o <= 0.001) return null
  const a0 = (dir - deg / 2) * D2R, a1 = (dir + deg / 2) * D2R
  const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)]
  return (
    <g opacity={o}>
      <path d={`M ${p0[0]} ${p0[1]} A ${r} ${r} 0 0 1 ${p1[0]} ${p1[1]}`} fill="none" stroke={WARN} strokeWidth="3" />
      <line x1={cx} y1={cy} x2={p0[0]} y2={p0[1]} stroke={WARN} strokeWidth="1.8" strokeDasharray="4 4" />
      <line x1={cx} y1={cy} x2={p1[0]} y2={p1[1]} stroke={WARN} strokeWidth="1.8" strokeDasharray="4 4" />
      {text && <Lt x={at[0]} y={at[1]} s={19} w={800} anchor={anchor}>{text}</Lt>}
    </g>
  )
}
// eight short outward arrows round a circle (every horizontal direction)
function OutArrows({ cx, cy, r, len = 22, o = 1, k = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" fill="none">
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4
        const ca = Math.cos(a), sa = Math.sin(a)
        const r0 = r + 6, r1 = r + 6 + len * clamp(k)
        const ex = cx + r1 * ca, ey = cy + r1 * sa
        return <path key={i} d={`M ${cx + r0 * ca} ${cy + r0 * sa} L ${ex} ${ey} M ${ex - 8 * ca - 5 * sa} ${ey - 8 * sa + 5 * ca} L ${ex} ${ey} L ${ex - 8 * ca + 5 * sa} ${ey - 8 * sa - 5 * ca}`} />
      })}
    </g>
  )
}
// Doughnut — the side view: an antenna stick and two lobes; flatK cross-fades to the flattened pair
function Doughnut({ cx, cy, rx, ry, frx, fry, flatK = 0, o = 1, p = 1 }) {
  const hid = useId().replace(/:/g, '')
  if (o <= 0.001) return null
  const pair = (a, bb, k) => (k <= 0.001 ? null : (
    <g opacity={k}>
      {[-1, 1].map(sg => (
        <g key={sg}>
          <ellipse cx={cx + sg * (a / 2 + 4)} cy={cy} rx={(a / 2) * clamp(p)} ry={bb * clamp(p)} fill={tint(PRI, 10)} />
          <ellipse cx={cx + sg * (a / 2 + 4)} cy={cy} rx={(a / 2) * clamp(p)} ry={bb * clamp(p)} fill={`url(#${hid})`} stroke={PRI} strokeWidth="2.4" />
        </g>
      ))}
    </g>
  ))
  return (
    <g opacity={o} data-obj="doughnut">
      <defs><pattern id={hid} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke={SEC} strokeWidth="1.6" opacity="0.55" /></pattern></defs>
      {pair(rx, ry, 1 - clamp(flatK))}
      {pair(frx, fry, clamp(flatK))}
      <Stick x={cx} y={cy} len={56} />
    </g>
  )
}
// small glyphs: a home router with two sticks, a ceiling AP (a disc on a ceiling line), a desk
function RouterGlyph({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" fill="none">
      <rect x={x - 24} y={y - 6} width="48" height="18" rx="4" fill={SURF} />
      <path d={`M ${x - 14} ${y - 6} L ${x - 20} ${y - 30} M ${x + 14} ${y - 6} L ${x + 20} ${y - 30}`} strokeWidth="3.2" />
      <circle cx={x - 12} cy={y + 3} r="2" fill={PRI} stroke="none" /><circle cx={x - 4} cy={y + 3} r="2" fill={PRI} stroke="none" />
    </g>
  )
}
function CeilingAp({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" fill="none">
      <line x1={x - 36} y1={y - 16} x2={x + 36} y2={y - 16} strokeDasharray="6 5" />
      <path d={`M ${x - 22} ${y - 16} L ${x - 18} ${y - 4} L ${x + 18} ${y - 4} L ${x + 22} ${y - 16}`} fill={SURF} />
      <circle cx={x} cy={y - 10} r="2.4" fill={PRI} stroke="none" />
    </g>
  )
}
function DeskGlyph({ x, y, o = 1, warn = 0 }) {
  if (o <= 0.001) return null
  const c = warn > 0.5 ? WARN : PRI
  return (
    <g opacity={o} stroke={c} strokeWidth="2.6" strokeLinecap="round" fill="none">
      <path d={`M ${x - 30} ${y - 8} L ${x + 30} ${y - 8} M ${x - 24} ${y - 8} L ${x - 24} ${y + 14} M ${x + 24} ${y - 8} L ${x + 24} ${y + 14}`} />
      <rect x={x - 12} y={y - 26} width="24" height="16" rx="2" fill={SURF} />
    </g>
  )
}
// a grid dish (a dish made of wire mesh): a dish outline with grid lines
function GridDish({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} stroke={PRI} fill="none" strokeLinecap="round">
      <ellipse cx="0" cy="0" rx="10" ry="18" strokeWidth="2.4" />
      <path d="M -10 -6 L 10 -6 M -10 6 L 10 6 M -4 -17 L -4 17 M 4 -17 L 4 17" strokeWidth="1.4" />
      <path d="M 0 0 L 18 0 M 6 18 L 0 22 L -6 18" strokeWidth="2.4" />
    </g>
  )
}

// ====================================================================================================================
// antennas — Shaping the signal (`ant-shape`)
// ====================================================================================================================
const ANT = {
  d: {
    R: 150, ap0: [480, 290], ap1: [300, 290], lane: 132, wrong: [40, 100],
    bars: { x: 620, ys: [412, 446, 480], unit: 30, dbTag: [732, 412] }, gainTag: [40, 452], isoTag: [620, 446], cmpTag: [620, 488],
    dough: { cx: 740, cy: 300, rx: 140, ry: 70, frx: 180, fry: 40, lbl: [740, 206] },
    router: [640, 438], ceiling: [820, 438], glyphLbl: 482, room: [104, 98, 496, 482], deg360: [508, 168],
    shades: [[560, 222, 920, 258], [560, 342, 920, 378]], lessTag: [740, 240], desk: [740, 418], weaker: [782, 424],
    km: [914, 214], ordY: 462, ordXs: [300, 420, 540], ordCap: [636, 468],
    rows: { qChip: [740, 112], ys: [170, 270, 370], pic: 600, txt: 660 },
    lot: { wall: [282, 140, 282, 450], ap: [306, 290], dir: 0, rect: [60, 190, 250, 390], name: [72, 216], no: [155, 414], person: [168, 316], lock: [640, 470], inside: [320, 172] },
  },
  p: {
    R: 100, ap0: [270, 260], ap1: [270, 260], apDir: [70, 260], lane: 150, wrong: [40, 100],
    bars: { x: 40, ys: [472, 504, 536], unit: 46, dbTag: [40, 440] }, gainTag: [40, 396], isoTag: [40, 470], cmpTag: [40, 512],
    dough: { cx: 270, cy: 520, rx: 120, ry: 50, frx: 170, fry: 34, lbl: [270, 438] },
    router: [110, 612], ceiling: [330, 612], glyphLbl: null, room: [136, 124, 404, 396], deg360: [412, 160],
    shades: [[100, 448, 440, 484], [100, 556, 440, 592]], lessTag: [270, 466], desk: [270, 616], weaker: [306, 622],
    km: [510, 212], ordY: 470, ordXs: [110, 270, 430], ordCap: [270, 524],
    rows: { qChip: [270, 128], ys: [200, 290, 380], pic: 70, txt: 130 },
    lot: { wall: [24, 220, 516, 220], ap: [270, 246], dir: 90, rect: [40, 92, 500, 204], name: [56, 118], no: [300, 178], person: [420, 150], lock: [270, 560], inside: [40, 252] },
  },
}
function AntennasScene({ A, P }) {
  const b = A.b, t = A.t, R = A.reduced
  const G = P ? ANT.p : ANT.d
  const W = W_(P)
  const els = []
  const teach = b > 0 || A.on('dec19') ? 5 : undefined
  els.push(<Tracker key="tr" A={A} P={P} fill={[1, 1, 1, 1, 1, 0]} teaching={teach} lane={['dec19']} />)
  // ---- the AP's position: b0 at ap0; b1 «decibel» slides to ap1; phones b4 «Directional» slide to apDir
  let ax = G.ap0[0], ay = G.ap0[1]
  if (b >= 1) { const k = b === 1 ? A.p('decibel1', 0.6, 0, easeInOut) : 1; ax = mix(G.ap0[0], G.ap1[0], k) }
  if (P && b >= 4) { const k = b === 4 ? A.p('directional4', 0.6, 0, easeInOut) : 1; ax = mix(G.ap1[0], G.apDir[0], k) }
  const Rr = G.R
  // ---- which shape, and the cross-fade
  let shape = 'circle', prev = null, cp = 1, solid = 0
  if (b === 0) {
    solid = A.p('shapes0', 0.5)
    if (A.on('one0')) { prev = 'circle'; shape = 'lobe'; cp = A.p('one0', 0.6, 0, easeInOut) }
  } else if (b === 1) { shape = 'lobe'; solid = 1 } else if (b === 2) { prev = 'lobe'; shape = 'circle'; cp = A.p('omnidirectional2', 0.6, 0, easeInOut); solid = 1 } else if (b === 3) { solid = 1 } else if (b === 4) {
    solid = A.on('patch4') ? 1 : fo(A, 'directional4', 0.5)
    if (A.on('dish4')) { prev = 'beam'; shape = 'pencil'; cp = A.p('dish4', 0.6, 0, easeInOut) } else if (A.on('yagi4')) { prev = 'fan'; shape = 'beam'; cp = A.p('yagi4', 0.6, 0, easeInOut) } else if (A.on('patch4')) { prev = 'circle'; shape = 'fan'; cp = A.p('patch4', 0.6, 0, easeInOut); solid = 1 }
  } else if (b === 5) { shape = 'pencil'; solid = fo(A, 'choose5', 0.4) } else { solid = 0 }
  const patternO = b < 5 ? 1 : b === 5 ? (P ? fo(A, 'choose5', 0.4) : 1) : fo(A, 'keep6', 0.4)
  // glows
  const pGlow = (b === 4 ? pk(A, 'strong4', 1.4) : 0) + (b === 1 ? pk(A, 'compared1', 1.4) * 0.6 : 0) + (b === 0 ? pk(A, 'shapes0', 1.2) * 0.4 : 0)
  // the sphere (b1 «isotropic» … b1 end)
  const sphereO = b === 1 ? fi(A, 'isotropic1', 0.4) : 0
  const sphereK = b === 1 ? pk(A, 'eq1', 1.6) + pk(A, 'compared1', 1.4) : 0
  els.push(
    <Pattern key="pat" P={P} t={t} reduced={R} cx={ax} cy={ay} R={Rr} shape={shape} prev={prev} p={cp} o={patternO} solidK={solid} glow={pGlow}
      refO={sphereO > 0.001 ? 0.3 + 0.7 * sphereO : P && b >= 4 ? 0.3 * (b === 4 ? fo(A, 'directional4', 0.5) : 0) : 0.3} refC={sphereO > 0.001 ? PRI : SEC} apHi={b === 2 ? pk(A, 'middle2', 1.2) : 0} />,
  )
  if (sphereK > 0.001) els.push(<circle key="sph" cx={ax} cy={ay} r={Rr * (1 + 0.04 * sphereK)} fill="none" stroke={WARN} strokeWidth="8" opacity={0.3 * clamp(sphereK)} />)
  // ---- b0: the wrong idea, "less here"
  if (b === 0) {
    els.push(
      <g key="b0">
        <Tag x={G.wrong[0]} y={G.wrong[1]} text="antenna = more power?" anchor="start" tone="neutral" o={fi(A, 'wrong0', 0.3)} p={tp(A, 'wrong0', 'antenna = more power?')} />
        <XB x={G.wrong[0] + boldW('antenna = more power?') + 24 + 22} y={G.wrong[1]} s={0.9} tone="neutral" o={fi(A, 'create0', 0.3)} />
        {A.on('less0') && (
          <g opacity={fi(A, 'less0', 0.3)}>
            <path d={`M ${ax - 20} ${ay} A ${Rr * 0.9} ${Rr * 0.9} 0 0 0 ${ax} ${ay - Rr * 0.9} M ${ax - 20} ${ay} A ${Rr * 0.9} ${Rr * 0.9} 0 0 1 ${ax} ${ay + Rr * 0.9}`} fill="none" stroke={WARN} strokeWidth="6" opacity={0.25 + 0.5 * pk(A, 'less0', 1.2)} strokeLinecap="round" />
            <Tag x={ax - (P ? 34 : 46)} y={ay - (P ? 50 : 56)} text="less here" anchor="end" tone="warn" />
          </g>
        )}
      </g>,
    )
  }
  // ---- b1: gain, the dB bars, isotropic
  if (b === 1) {
    const L = shapeLen('lobe', Rr) * lobeSx(ax, Rr, P)
    const bo = fi(A, 'gain1', 0.4)
    const B = G.bars
    const barsO = fi(A, 'decibel1', 0.4, 0.3) * fo(A, 'isotropic1', 0.4)
    // round 2: three bars to scale (×1, ×2, ×10); the +3 dB bar and its label stay while +10 dB draws below them
    const k2 = A.on('double1') ? mix(1, 2, A.p('double1', 0.6, 0, easeInOut)) : 1
    const k10 = A.on('ten1') ? 10 * A.p('ten1', 0.7, 0, easeInOut) : 0
    const gainText = A.on('dbi1') ? 'gain = how focused (dBi)' : 'gain = how focused'
    els.push(
      <g key="b1">
        {/* the gain bracket along the lobe's long axis */}
        <g opacity={bo}>
          <line x1={ax + 30} y1={ay + 8} x2={ax + L - 8} y2={ay + 8} stroke={PRI} strokeWidth="2.4" />
          <path d={`M ${ax + 30} ${ay + 1} L ${ax + 30} ${ay + 15} M ${ax + L - 8} ${ay + 1} L ${ax + L - 8} ${ay + 15}`} stroke={PRI} strokeWidth="2.4" />
          {pk(A, 'compared1', 1.4) > 0.001 && <line x1={ax + 30} y1={ay + 8} x2={ax + L - 8} y2={ay + 8} stroke={WARN} strokeWidth="9" opacity={0.35 * pk(A, 'compared1', 1.4)} />}
        </g>
        <Tag x={G.gainTag[0]} y={G.gainTag[1]} text={gainText} anchor="start" tone="neutral" o={bo} p={A.on('dbi1') ? 1 : tp(A, 'gain1', gainText)} hi={pk(A, 'compared1', 1.4) * 0.6} />
        {/* the dB bars */}
        {barsO > 0.001 && (
          <g opacity={barsO}>
            {[1, k2, k10].map((k, i) => k > 0.01 && <rect key={i} x={B.x} y={B.ys[i] - 8} width={B.unit * k} height="16" rx="4" fill={PRI} opacity="0.8" />)}
            <Lt x={B.x + B.unit + 10} y={B.ys[0] + 7} s={19} w={700} anchor="start" fill={SEC}>×1</Lt>
            <Tag x={B.dbTag[0]} y={B.dbTag[1]} text="+ dB = ×" anchor="start" tone="neutral" o={fi(A, 'multiplies1', 0.3)} hi={pk(A, 'str1', 1.4)} />
            {A.on('double1') && <Lt x={B.x + B.unit * k2 + 10} y={B.ys[1] + 7} s={19} w={800} anchor="start" o={fi(A, 'double1', 0.3, 0.2)}>+3 dB ≈ ×2</Lt>}
            {A.on('ten1') && <Lt x={B.x} y={B.ys[2] + (P ? 31 : 29)} s={19} w={800} anchor="start" o={fi(A, 'ten1', 0.3, 0.2)}>+10 dB = ×10</Lt>}
          </g>
        )}
        <Tag x={G.isoTag[0]} y={G.isoTag[1]} text="isotropic: same everywhere" anchor="start" tone="neutral" o={fi(A, 'isotropic1', 0.3, 0.3)} p={tp(A, 'isotropic1', 'isotropic: same everywhere', 0.3)} hi={pk(A, 'eq1', 1.6) * 0.5} />
        <Tag x={G.cmpTag[0]} y={G.cmpTag[1]} text="gain vs isotropic" anchor="start" tone="neutral" o={fi(A, 'gain1b', 0.3)} p={tp(A, 'gain1b', 'gain vs isotropic')} hi={pk(A, 'compared1', 1.4)} />
      </g>,
    )
  }
  // ---- b2–b3: omni, the arrows, the side view, the glyphs, the room; then the flattened doughnut
  if (b === 2 || b === 3) {
    const D = G.dough
    const arrO = b === 2 ? fi(A, 'horizontal2', 0.3) : 1
    const dO = b === 2 ? fi(A, 'doughnut2', 0.4) : 1
    const flatK = b === 3 ? A.p('flattens3', 0.6, 0, easeInOut) : 0
    const glyphO = b === 2 ? 1 : fo(A, 'highergain3', 0.4)
    const roomO = b === 2 ? fi(A, 'middle2', 0.4) : 1
    const shadeO = b === 3 ? fi(A, 'below3', 0.4) : 0
    const deskO = b === 3 ? fi(A, 'desk3', 0.3) : 0
    const lbl = b === 3 && A.on('highergain3') ? 'side view · higher gain' : 'side view'
    const fx = D.frx
    els.push(
      <g key="b23">
        <OutArrows cx={ax} cy={ay} r={Rr} o={arrO} k={b === 2 ? A.p('horizontal2', 0.5) : 1} />
        <Lt x={G.deg360[0]} y={G.deg360[1]} s={20} w={800} anchor="start" o={b === 2 ? fi(A, 'omnidirectional2', 0.3, 0.4) : 1}>360°</Lt>
        <DrawRect x0={G.room[0]} y0={G.room[1]} x1={G.room[2]} y1={G.room[3]} p={b === 2 ? A.p('middle2', 0.7) : 1} o={roomO} fillO={0} c={PRI} rx={10} />
        <OkDot x={ax + (P ? 32 : 42)} y={ay - (P ? 34 : 40)} r={11} o={roomO * (b === 2 ? A.p('middle2', 0.3, 0.6) : 1)} />
        {shadeO > 0.001 && G.shades.map((s, i) => <rect key={i} x={s[0]} y={s[1]} width={s[2] - s[0]} height={s[3] - s[1]} rx="8" fill={tint(WARN, 30)} opacity={shadeO * (0.7 + 0.3 * pk(A, 'below3', 1.2))} />)}
        <Doughnut cx={D.cx} cy={D.cy} rx={D.rx} ry={D.ry} frx={fx} fry={D.fry} flatK={flatK} o={dO} p={b === 2 ? A.p('doughnut2', 0.6) : 1} />
        {b === 3 && A.on('sideways3') && [-1, 1].map(sg => <KITArrow key={sg} x1={D.cx + sg * (fx - 50)} y1={D.cy} x2={D.cx + sg * (fx - 8)} y2={D.cy} p={A.p('sideways3', 0.5)} c={WARN} />)}
        <Lt x={D.lbl[0]} y={D.lbl[1]} s={19} w={800} o={dO}>{typ(lbl, b === 3 && A.on('highergain3') ? (9 + tp(A, 'highergain3', ' · higher gain') * 14) / 23 : 1)}</Lt>
        <Tag x={G.lessTag[0]} y={G.lessTag[1]} text="less above / below" anchor="middle" tone="warn" o={shadeO} p={tp(A, 'below3', 'less above / below')} />
        <g opacity={glyphO}>
          <RouterGlyph x={G.router[0]} y={G.router[1]} o={b === 2 ? fi(A, 'sticks2', 0.3) : 1} />
          <CeilingAp x={G.ceiling[0]} y={G.ceiling[1]} o={b === 2 ? fi(A, 'ceiling2', 0.3) : 1} />
          {G.glyphLbl
            ? <><Lt x={G.router[0]} y={G.glyphLbl} s={19} w={700} o={b === 2 ? fi(A, 'sticks2', 0.3) : 1}>home router</Lt><Lt x={G.ceiling[0]} y={G.glyphLbl} s={19} w={700} o={b === 2 ? fi(A, 'ceiling2', 0.3) : 1}>ceiling AP</Lt></>
            : <><Lt x={G.router[0] + 32} y={G.router[1] + 8} s={19} w={700} anchor="start" o={b === 2 ? fi(A, 'sticks2', 0.3) : 1}>home router</Lt><Lt x={G.ceiling[0] + 44} y={G.ceiling[1] + 8} s={19} w={700} anchor="start" o={b === 2 ? fi(A, 'ceiling2', 0.3) : 1}>ceiling AP</Lt></>}
        </g>
        <DeskGlyph x={G.desk[0]} y={G.desk[1]} o={deskO} warn={A.p('desk3', 0.3, 0.6)} />
        <Lt x={G.weaker[0]} y={G.weaker[1]} s={19} w={800} anchor="start" fill={WARN} o={deskO * A.p('desk3', 0.3, 0.6)}>weaker</Lt>
      </g>,
    )
  }
  // ---- b4: patch → Yagi → dish, the angle arcs, "→ km away", the order icons
  if (b === 4) {
    const lane = G.lane
    const labelAt = name => Math.min(ax + shapeLen(name, Rr) * 0.62, W - (P ? 110 : 190))
    const lbl = (name, text, key, extra) => {
      const o = name === shape ? (prev === name ? 1 : cp) : name === prev ? 1 - cp : 0
      if (o <= 0.001) return null
      return <g key={name} opacity={o}><Tag x={labelAt(name)} y={lane} text={text} anchor="middle" tone="neutral" p={tp(A, key, text)} />{extra}</g>
    }
    const fanArcO = A.on('yagi4') ? fo(A, 'yagi4', 0.3) : fi(A, 'ninety4', 0.3)
    const beamArcO = A.on('dish4') ? fo(A, 'dish4', 0.3) : fi(A, 'forty4', 0.3)
    const ordO = fi(A, 'ord4', 0.4)
    const dishLblX = labelAt('pencil')
    els.push(
      <g key="b4">
        {lbl('fan', 'patch / panel', 'patch4')}
        {lbl('beam', 'Yagi', 'yagi4')}
        {lbl('pencil', 'dish / grid', 'dish4', <GridDish x={P ? dishLblX - boldW('dish / grid') / 2 - 40 : dishLblX + boldW('dish / grid') / 2 + 36} y={lane - 4} o={fi(A, 'mesh4', 0.3)} />)}
        <AngleArc cx={ax} cy={ay} r={P ? 54 : 70} deg={75} text="60–90°" at={[ax + (P ? 10 : 12), ay + (P ? 96 : 112)]} o={fanArcO} />
        <AngleArc cx={ax} cy={ay} r={P ? 70 : 92} deg={30} text="20–40°" at={[ax + (P ? 10 : 12), ay + (P ? 96 : 112)]} o={beamArcO} />
        <Lt x={G.km[0]} y={G.km[1] + 7} s={20} w={800} anchor="end" o={fi(A, 'kilometers4', 0.3)}>{typ('→ km away', tp(A, 'kilometers4', '→ km away'))}</Lt>
        {ordO > 0.001 && (
          <g opacity={ordO}>
            {['fan', 'beam', 'pencil'].map((nm, i) => (
              <Pattern key={nm} P={P} cx={G.ordXs[i] - (P ? 44 : 52)} cy={G.ordY} R={P ? 12 : 13} shape={nm} refO={0} ap={false} o={A.p('ord4', 0.3, i * 0.25)} />
            ))}
            <Lt x={G.ordCap[0]} y={G.ordCap[1]} s={19} w={800} anchor={P ? 'middle' : 'start'}>{typ('wide → narrower → narrowest', tp(A, 'ord4', 'wide → narrower → narrowest', 0.4))}</Lt>
          </g>
        )}
      </g>,
    )
  }
  // ---- b5: how to choose — three rows
  if (b === 5) {
    const Rw = G.rows
    const rowsO = fi(A, 'choose5', 0.4, 0.3)
    const dirGlow = pk(A, 'dir5', 1.4)
    const rows = [
      { key: 'around5', cap: 'users all around', res: '→ omni', pic: 'around' },
      // two caption lines, each on its own words; the answer follows the second one
      { key: 'hallway5', cap: 'a long hallway', key2: 'warehouse5', cap2: 'one side of a warehouse', res: '→ directional', pic: 'hall' },
      { key: 'building5', cap: 'a distant building', res: '→ directional', pic: 'far' },
    ]
    els.push(
      <g key="b5" opacity={rowsO}>
        <Tag x={Rw.qChip[0]} y={Rw.qChip[1]} text="where are the users?" anchor="middle" tone="neutral" o={fi(A, 'users5', 0.3)} p={tp(A, 'users5', 'where are the users?')} />
        {rows.map((r, i) => {
          const y = Rw.ys[i]
          const o = fi(A, r.key, 0.3)
          if (o <= 0.001) return null
          const x = Rw.pic
          const yc = r.cap2 ? y - 17 : y - 4, yr = r.cap2 ? y + 35 : y + 24
          return (
            <g key={i} opacity={o}>
              {r.pic === 'around' && <g><circle cx={x} cy={y} r="24" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="4 4" />{[0, 1, 2, 3, 4, 5].map(k => <circle key={k} cx={x + 24 * Math.cos(k * 1.047)} cy={y + 24 * Math.sin(k * 1.047)} r="4.5" fill={PRI} />)}<rect x={x - 8} y={y - 5} width="16" height="10" rx="2" fill={SURF} stroke={PRI} strokeWidth="2" /></g>}
              {r.pic === 'hall' && <g><rect x={x - 40} y={y - 9} width="80" height="18" rx="3" fill="none" stroke={SEC} strokeWidth="2" /><rect x={x - 38} y={y - 5} width="12" height="10" rx="2" fill={SURF} stroke={PRI} strokeWidth="2" />{[14, 24, 34].map(dx => <circle key={dx} cx={x + dx} cy={y} r="3.6" fill={PRI} />)}</g>}
              {r.pic === 'far' && <g><rect x={x - 40} y={y - 5} width="14" height="10" rx="2" fill={SURF} stroke={PRI} strokeWidth="2" /><line x1={x - 24} y1={y} x2={x + 18} y2={y} stroke={PRI} strokeWidth="2" strokeDasharray="3 5" /><OfficeGlyph x={x + 32} y={y} w={22} h={28} /></g>}
              <Txt x={Rw.txt} y={yc} s={19} w={800} anchor="start">{typ(r.cap, tp(A, r.key, r.cap))}</Txt>
              {r.cap2 && A.on(r.key2) && <Txt x={Rw.txt} y={y + 9} s={19} w={800} anchor="start">{typ(r.cap2, tp(A, r.key2, r.cap2))}</Txt>}
              {glowR(Rw.txt - 4, yr - 17, boldW(r.res) + 8, 21, i > 0 ? dirGlow : 0, 8, WARN, 3)}
              <Txt x={Rw.txt} y={yr} s={19} w={700} anchor="start" fill={PRI}>{typ(r.res, A.p(r.key2 || r.key, 0.5, 0.5, lin))}</Txt>
            </g>
          )
        })}
      </g>,
    )
  }
  // ---- b6: the parking lot
  if (b === 6) {
    const Lg = G.lot
    const sceneO = fi(A, 'keep6', 0.45, 0.2)
    const [rx0, ry0, rx1, ry1] = Lg.rect
    els.push(
      <g key="b6" opacity={sceneO}>
        <line x1={Lg.wall[0]} y1={Lg.wall[1]} x2={Lg.wall[2]} y2={Lg.wall[3]} stroke={PRI} strokeWidth="5" strokeLinecap="round" />
        <Lt x={Lg.inside[0]} y={Lg.inside[1]} s={19} w={800} anchor="start">inside the clinic</Lt>
        <Pattern P={P} t={t} reduced={R} cx={Lg.ap[0]} cy={Lg.ap[1]} R={P ? 100 : 150} shape="fan" dir={Lg.dir} refO={0} />
        <DrawRect x0={rx0} y0={ry0} x1={rx1} y1={ry1} rx={10} c={SEC} dash="9 7" fillO={0.15} />
        <Lt x={Lg.name[0]} y={Lg.name[1]} s={19} w={800} anchor="start">parking lot</Lt>
        {(P ? [[84, 156], [140, 156]] : [[110, 270], [110, 340]]).map((c, i) => <StoryGlyph key={i} kind="car" x={c[0]} y={c[1]} s={1.1} c={SEC} />)}
        {A.on('parking6') && (
          <g opacity={fi(A, 'parking6', 0.3)}>
            <XB x={Lg.no[0] - boldW('no signal here') / 2 - 28} y={Lg.no[1]} s={0.9} tone="neutral" />
            <Tag x={Lg.no[0] - boldW('no signal here') / 2 - 6} y={Lg.no[1]} text="no signal here" anchor="start" tone="neutral" p={tp(A, 'parking6', 'no signal here')} />
          </g>
        )}
        {A.on('eavesdropping6') && (
          <g opacity={fi(A, 'eavesdropping6', 0.3)}>
            <Person x={Lg.person[0]} y={Lg.person[1]} />
            <g transform={`translate(${Lg.person[0] + 26} ${Lg.person[1] - 14}) scale(0.8)`}><Glyph kind="ear" c={PRI} /></g>
            <XB x={Lg.person[0] + 26} y={Lg.person[1] - 14} s={0.9} tone="neutral" o={A.p('eavesdropping6', 0.3, 0.4)} />
          </g>
        )}
        {A.on('encryption6') && (
          <g opacity={fi(A, 'encryption6', 0.3)}>
            <Tag x={Lg.lock[0]} y={Lg.lock[1]} text="still encrypt" anchor="middle" tone="neutral" glyph={<StoryGlyph kind="padlock" x={0} y={0} s={1.4} />} />
          </g>
        )}
      </g>,
    )
  }
  return <g data-obj="antennas">{els}</g>
}
const KITArrow = props => <KIT.Arrow {...props} />

// ====================================================================================================================
// placements — Three placements (`ant-place`): Placements (three frames), Polarity + the power meter
// ====================================================================================================================
const LIM_AT = 0.6
const PLACE = {
  d: {
    panels: [[60, 120, 330, 400], [345, 120, 615, 400], [630, 120, 900, 400]], titles: [[74, 148, 'start'], [359, 148, 'start'], [644, 148, 'start']],
    room: [80, 166, 310, 386], wap: [195, 276], wR: 60, wOk: [262, 206],
    cor: [400, 240, 600, 280], cap: [418, 260], len: [500, 226], lenLine: 232, wide: [594, 267], q: [386, 228], fanL: 140, ghostR: 50, wasted: [418, 336],
    yagi: [[418, 362], [600, 362]], yagiLbl: [510, 392], corOk: [590, 206],
    bl: [650, 250, 730, 380], br: [800, 250, 880, 380], road: [742, 788, 250, 380], dl: [722, 240], dr: [808, 240], bridgeTag: [765, 200],
    card: [160, 404, 800, 512], cardTitle: [180, 430], sl: [300, 468], sr: [660, 468], bar: [340, 620, 468], okBar: [480, 440], aimedL: [326, 448, 'start'], aimedR: [636, 448, 'end'],
    meter: [250, 150, 710, 470], hg: [300, 404], hgLbl: [270, 460], drops: [480, 498], cert: [694, 176],
  },
  p: {
    panels: [[24, 110, 516, 260], [24, 270, 516, 430], [24, 440, 516, 600]], titles: [[40, 138, 'start'], [500, 294, 'end'], [40, 468, 'start']],
    room: [260, 122, 500, 250], wap: [380, 186], wR: 46, wOk: [470, 144],
    cor: [120, 320, 500, 350], cap: [136, 335], len: [300, 312], lenLine: 314, wide: [492, 342], q: [64, 335], fanL: 170, ghostR: 50, wasted: [136, 416],
    yagi: [[200, 394], [500, 394]], yagiLbl: [440, 420], corOk: [330, 335],
    bl: [200, 500, 280, 590], br: [400, 500, 480, 590], road: [292, 388, 500, 590], dl: [272, 492], dr: [408, 492], bridgeTag: [340, 476],
    card: [24, 272, 516, 432], cardTitle: [40, 300], sl: [110, 360], sr: [430, 360], bar: [150, 390, 360], okBar: [270, 330], aimedL: [110, 418, 'middle'], aimedR: [430, 418, 'middle'],
    meter: [24, 272, 516, 432], hg: [60, 378], hgLbl: [40, 422], drops: [270, 398], cert: [500, 298],
  },
}
function PlacementsScene({ A, P }) {
  const b = A.b, t = A.t, R = A.reduced
  const G = P ? PLACE.p : PLACE.d
  const uid = useId().replace(/:/g, '')
  const els = []
  // phones: row 2's content fades while the Polarity card covers it
  const p2o = P && b >= 4 ? (b === 4 ? fo(A, 'points4', 0.4) : 0) : 1
  const fill6 = b < 5 ? 0 : b === 5 ? A.p('decision5', 0.9, 0, lin) : 1
  els.push(<Tracker key="tr" A={A} P={P} fill={[1, 1, 1, 1, 1, fill6]} teaching={5} lane={['decision5']} />)
  // b5 (desktop): the panels step out so the power meter gets a readable size (the lower band is only 108 tall)
  const dimK = b >= 4 ? (1 - 0.6 * (b === 4 ? A.p('points4', 0.4) : 1)) * (!P && b >= 5 ? fo(A, 'regulations5', 0.4) : 1) : 1
  const ant2 = b === 2 ? [pk(A, 'ant2', 1), pk(A, 'ant2', 1, 0.5)] : [0, 0]
  // ---- the three frames, each titled on its word
  const titles = ['waiting room', 'kennel corridor', 'office across the road']
  const tKeys = ['waiting0', 'corridor1', 'office3']
  const panelsEl = G.panels.map((pn, i) => {
    const fp = A.p('three0', 0.6, i * 0.25, easeInOut)
    const to = fi(A, tKeys[i], 0.3)
    return (
      <g key={i}>
        <DrawRect x0={pn[0]} y0={pn[1]} x1={pn[2]} y1={pn[3]} p={fp} fillO={0.4} />
        <Txt x={G.titles[i][0]} y={G.titles[i][1]} s={19} w={800} anchor={G.titles[i][2]} o={to * (i === 1 ? p2o : 1)}>{typ(titles[i], tp(A, tKeys[i], titles[i]))}</Txt>
      </g>
    )
  })
  // panel 1: the waiting room, AP in the middle, omni
  const p1 = (() => {
    const o = fi(A, 'waiting0', 0.4)
    if (o <= 0.001) return null
    const [x0, y0, x1, y1] = G.room
    return (
      <g opacity={o}>
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="8" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="8 6" />
        <Pattern P={P} t={t} reduced={R} cx={G.wap[0]} cy={G.wap[1]} R={G.wR} shape="circle" refO={0} solidK={fi(A, 'omni0', 0.4)} apS={P ? 0.5 : 0.6} apHi={pk(A, 'ceiling0', 1.2)} glow={ant2[0]} />
        <OkDot x={G.wOk[0]} y={G.wOk[1]} r={11} o={A.p('omni0', 0.3, 0.3)} />
      </g>
    )
  })()
  // panel 2: the corridor, then the patch, the wasted omni, the Yagi
  const p2 = (() => {
    const o = fi(A, 'corridor1', 0.4)
    if (o <= 0.001) return null
    const [x0, y0, x1, y1] = G.cor
    const hid = `cor${uid}`
    const fanO = fi(A, 'patch2', 0.5)
    const ghostO = fi(A, 'omnidirectional2', 0.4)
    const wasteO = fi(A, 'most2', 0.4)
    const yagiO = fi(A, 'yagi2', 0.4)
    const usersHi = pk(A, 'users2', 0.8) // «users» is 0.8 s before the beat ends
    return (
      <g opacity={o}>
        <defs>
          <mask id={hid} maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="700">
            <rect x="0" y="0" width="960" height="700" fill="#fff" />
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#000" />
          </mask>
        </defs>
        {glowR(x0, y0, x1 - x0, y1 - y0, usersHi, 4)}
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={tint(SEC, 12)} stroke={PRI} strokeWidth="2.4" />
        {/* the omni ghost: its energy outside the corridor is wasted */}
        {ghostO > 0.001 && <circle cx={G.cap[0]} cy={G.cap[1]} r={G.ghostR} fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="6 5" opacity={ghostO} />}
        {wasteO > 0.001 && <circle cx={G.cap[0]} cy={G.cap[1]} r={G.ghostR} fill={tint(WARN, 45)} opacity={0.7 * wasteO} mask={`url(#${hid})`} />}
        <clipPath id={`${hid}c`}><rect x={x0 - 30} y={y0 - 6} width={x1 - x0 + 30} height={y1 - y0 + 12} /></clipPath>
        <g clipPath={`url(#${hid}c)`}><Pattern P={P} t={t} reduced={R} cx={G.cap[0]} cy={G.cap[1]} R={G.fanL / shapeK('fan')} shape="fan" refO={0} o={fanO} ap={false} glow={ant2[1]} /></g>
        {fanO > 0.001 && <ApCell P={P} x={G.cap[0]} y={G.cap[1]} s={P ? 0.42 : 0.45} t={t} reduced={R} arcs={0} />}
        {/* the Yagi option: a narrow dashed beam under the corridor */}
        {yagiO > 0.001 && (
          <g opacity={yagiO}>
            <Beam a={G.yagi[0]} b={G.yagi[1]} w={7} p={A.p('yagi2', 0.6)} dashed />
            <Lt x={G.yagiLbl[0]} y={G.yagiLbl[1]} s={19} w={800}>Yagi ✓</Lt>
          </g>
        )}
        <Lt x={G.wasted[0]} y={G.wasted[1]} s={19} w={800} fill={WARN} o={wasteO}>wasted</Lt>
        <OkDot x={G.corOk[0]} y={G.corOk[1]} r={11} o={A.p('patch2', 0.3, 0.4)} />
        {/* dimensions */}
        <g opacity={fi(A, 'long1', 0.3)}>
          <path d={`M ${x0} ${G.lenLine - 6} L ${x0} ${G.lenLine + 6} M ${x0} ${G.lenLine} L ${x1} ${G.lenLine} M ${x1} ${G.lenLine - 6} L ${x1} ${G.lenLine + 6}`} stroke={SEC} strokeWidth="2" fill="none" />
          <Lt x={G.len[0]} y={G.len[1] - 8} s={19} w={800}>40 m</Lt>
        </g>
        <Lt x={G.wide[0]} y={G.wide[1]} s={19} w={800} anchor="end" o={fi(A, 'wide1', 0.3)}>3 m</Lt>
        {b === 1 && <Tag x={G.q[0]} y={G.q[1]} text="?" anchor="middle" tone="neutral" o={fi(A, 'pick1', 0.25)} hi={pk(A, 'pick1', 1)} />}
        {!(fanO > 0.001) && <ApCell P={P} x={G.cap[0]} y={G.cap[1]} s={P ? 0.42 : 0.45} t={t} reduced={R} o={fi(A, 'end1', 0.3)} arcs={0} />}
      </g>
    )
  })()
  // panel 3: the office across the road, two dishes, a pencil beam
  const p3 = (() => {
    const o = fi(A, 'office3', 0.4)
    if (o <= 0.001) return null
    const aim = A.p('aimed3', 0.5, 0, easeInOut)
    const dO = fi(A, 'parabolic3', 0.3)
    const pl = [G.dl[0] + 12, G.dl[1] - 4], pr = [G.dr[0] - 12, G.dr[1] - 4]
    return (
      <g opacity={o}>
        <rect x={G.road[0]} y={G.road[2]} width={G.road[1] - G.road[0]} height={G.road[3] - G.road[2]} fill={tint(SEC, 14)} />
        <line x1={(G.road[0] + G.road[1]) / 2} y1={G.road[2] + 6} x2={(G.road[0] + G.road[1]) / 2} y2={G.road[3] - 6} stroke={SEC} strokeWidth="2.2" strokeDasharray="10 8" />
        {[G.bl, G.br].map((q, i) => <Building key={i} x0={q[0]} y0={q[1]} x1={q[2]} y1={q[3]} />)}
        <Beam a={pl} b={pr} w={3} p={A.p('aimed3', 0.5, 0.3)} />
        <Dish x={G.dl[0]} y={G.dl[1] - 4} s={0.8} face={mix(-90, 0, aim)} o={dO} />
        <Dish x={G.dr[0]} y={G.dr[1] - 4} s={0.8} face={mix(-90, 180, aim)} o={dO} />
        <Tag x={G.bridgeTag[0]} y={G.bridgeTag[1]} text="bridge" anchor="middle" tone="neutral" o={fi(A, 'bridge3', 0.25)} />
      </g>
    )
  })()
  els.push(<g key="panels" opacity={dimK}>{panelsEl}{p1}<g opacity={p2o}>{p2}</g>{p3}</g>)
  // ---- b4–b5: the Polarity card (sticks + bar), then the power meter
  if (b >= 4 && b <= 5) {
    const c = G.card
    const cardO = b === 4 ? fi(A, 'points4', 0.4) : 1
    const stickO = b === 4 ? fi(A, 'polarization4', 0.3) : fo(A, 'regulations5', 0.4)
    const rot = b === 4 ? 90 * A.p('sideways4', 0.6, 0, easeInOut) : 90 * (1 - A.p('regulations5', 0.5))
    const barK = b === 4 ? 1 - 0.92 * A.p('sharply4', 0.5) : 1
    const barWarn = b === 4 ? A.p('sharply4', 0.3) : 0
    const barO = b === 4 ? fi(A, 'same4', 0.4) : fo(A, 'regulations5', 0.4)
    const endsGlow = b === 4 ? pk(A, 'ends4', 1.2) : 0
    const meterO = b === 5 ? fi(A, 'regulations5', 0.4, 0.3) : 0
    const [bx0, bx1, by] = G.bar
    // the meter's level (PowerMeter units: 0..1 of its bar zone): just under the limit, past it on «limit», back under it
    // on «certified»
    const lvl = b === 5 ? (A.on('certified5') ? mix(0.95, LIM_AT - 0.2, A.p('certified5', 0.6, 0, easeInOut)) : A.on('limit5') ? mix(LIM_AT - 0.25, 0.95, A.p('limit5', 0.7, 0, easeInOut)) : LIM_AT - 0.25) : 0
    const over = lvl > LIM_AT + 0.01
    els.push(
      <g key="card" opacity={cardO} data-obj="polarity card">
        <rect x={c[0]} y={c[1]} width={c[2] - c[0]} height={c[3] - c[1]} rx="14" fill={SURF} stroke={PRI} strokeWidth="2" opacity={P ? 1 : 1 - meterO} />
        <Txt x={G.cardTitle[0]} y={G.cardTitle[1]} s={19} w={800} anchor="start" o={1 - meterO}>{typ('polarization', tp(A, 'polarization4', 'polarization'))}</Txt>
        <Stick x={G.sl[0]} y={G.sl[1]} len={40} o={stickO} glow={endsGlow} />
        <Stick x={G.sr[0]} y={G.sr[1]} len={40} rot={rot} o={stickO} glow={endsGlow} />
        {barO > 0.001 && (
          <g opacity={barO}>
            <rect x={bx0} y={by - 7} width={bx1 - bx0} height="14" rx="7" fill={tint(SEC, 16)} />
            <rect x={bx0} y={by - 7} width={Math.max(8, (bx1 - bx0) * barK)} height="14" rx="7" fill={barWarn > 0.5 ? WARN : PRI} opacity="0.85" />
            <OkDot x={G.okBar[0]} y={G.okBar[1]} r={11} o={b === 4 ? A.p('same4', 0.3, 0.4) * (1 - barWarn) : 1} />
            <Lt x={G.drops[0]} y={G.drops[1]} s={19} w={800} fill={WARN} o={barWarn}>drops</Lt>
          </g>
        )}
        {b === 4 && A.on('perfectly4') && (
          <g opacity={fi(A, 'perfectly4', 0.3)}>
            <Lt x={G.aimedL[0]} y={G.aimedL[1]} s={19} w={800} anchor={G.aimedL[2]}>aimed ✓</Lt>
            <Lt x={G.aimedR[0]} y={G.aimedR[1]} s={19} w={800} anchor={G.aimedR[2]}>aimed ✓</Lt>
          </g>
        )}
        {/* the power meter: np-2-3b's PowerMeter (dfs b3's picture) over the card (phones) / as the stage's card once the panels step out (desktop); one bar = the antenna's power */}
        <PowerMeter P={P} box={G.meter} o={meterO} title="power limit"
          limit={{ text: A.on('domain5') ? typ("regulatory domain's limit", tp(A, 'domain5', "regulatory domain's limit")) : 'limit', at: LIM_AT, hi: pk(A, 'domain5', 1.2) }}
          bars={[{ v: lvl, warn: over, hi: pk(A, 'limit5', 1.2) }]}>
          <Stick x={G.hg[0]} y={G.hg[1]} len={36} o={fi(A, 'highgain5', 0.3)} glow={pk(A, 'highgain5', 1.2)} />
          <Lt x={G.hgLbl[0]} y={G.hgLbl[1]} s={19} w={800} anchor="start" o={fi(A, 'highgain5', 0.3)}>high gain</Lt>
          {A.on('certified5') && <Lt x={G.cert[0]} y={G.cert[1]} s={19} w={800} anchor="end" o={fi(A, 'certified5', 0.3, 0.4)}>✓ certified antenna + power</Lt>}
        </PowerMeter>
      </g>,
    )
  }
  return <g data-obj="placements">{els}</g>
}

// ====================================================================================================================
// final — Today's six decisions (`air-final`): DecisionsCard, PairCards, the log card
// ====================================================================================================================
const AIDS = [
  [['band0', 'range: 2.4'], ['speed0', ' · speed: 5 / 6']],
  [['channels0', '2.4: 1 · 6 · 11'], ['narrower0', ' · busy 5 GHz: narrower']],
  [['rules0', 'DFS near radar']],
  [['name0', 'BSSID per SSID per radio · one ESSID']],
  [['connection0', 'mesh: area · P2P: sites']],
  [['antennas0', 'omni: middle · directional']],
]
// the text of an aid typed so far (parts in spoken order)
function aidText(A, parts) {
  let out = ''
  for (const [k, text] of parts) { if (!A.on(k)) break; out += typ(text, tp(A, k, text)) }
  return out
}
// final b0's row cues: each row's own word («Band», «Channels», «The rules», «The name», «Connection», «Antennas»)
const ROW_CUES = ['band0', 'channels0', 'rules0', 'name0', 'connection0', 'antennas0']
// diagonal hatch lines inside a rect (np-2-3b's DFS hatching; local copy, no pattern ids)
function hatchD(x, y, w, h, step = 7) {
  let d = ''
  for (let c = -h; c < w; c += step) {
    let x1 = x + c, y1 = y + h, x2 = x + c + h, y2 = y
    if (x1 < x) { y1 -= x - x1; x1 = x }
    if (x2 > x + w) { y2 += x2 - (x + w); x2 = x + w }
    if (y1 > y2) d += `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} `
  }
  return d
}
// round 1 (motion #6): a small callback picture per board row (≈ 76 × 46, centred on cx, cy), each part drawn on the
// word that names it (inside the row's highlight band, rowCentre −18 … +16); `act` = this row is the one being spoken (its picture keeps moving: ripples, the sweep, the hop)
function RowPic({ A, i, cx, cy, act }) {
  const t = A.t, R = A.reduced
  const st = { fill: 'none', stroke: PRI, strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const loop = (per, off = 0) => (R || !Number.isFinite(t) ? 0.5 : (((t + off) / per) % 1 + 1) % 1)
  if (i === 0) {
    // band: the three range rings (2.4 widest on «Band», 5 and 6 tighter on «speed»), a ripple while spoken
    const big = A.p('band0', 0.6, 0.1, easeInOut), sm = A.p('speed0', 0.5, 0, easeInOut), sm2 = A.p('speed0', 0.5, 0.3, easeInOut)
    const rp = loop(1.6)
    return (
      <g>
        {act > 0.001 && !R && <circle cx={cx} cy={cy} r={5 + 13 * rp} fill="none" stroke={PRI} strokeWidth="1.6" opacity={act * 0.6 * (1 - rp)} />}
        <circle cx={cx} cy={cy} r={17 * big} {...st} opacity={big > 0.001 ? 1 : 0} />
        <circle cx={cx} cy={cy} r={11.5 * sm} {...st} strokeDasharray="4 3" opacity={sm > 0.001 ? 1 : 0} />
        <circle cx={cx} cy={cy} r={6 * sm2} {...st} strokeDasharray="3 3" opacity={sm2 > 0.001 ? 1 : 0} />
        <circle cx={cx} cy={cy} r="3.2" fill={PRI} opacity={fi(A, 'band0', 0.3)} />
      </g>
    )
  }
  if (i === 1) {
    // channels: the 1 / 6 / 11 arches, each on its number
    const keys = ['ch1f', 'ch6f', 'ch11f'], nums = ['1', '6', '11']
    const base = cy - 2
    return (
      <g>
        <line x1={cx - 40} y1={base} x2={cx + 40} y2={base} stroke={SEC} strokeWidth="2" opacity={fi(A, 'channels0', 0.3)} />
        {keys.map((k, j) => {
          const q = A.p(k, 0.4, 0, backOut)
          if (q <= 0.001) return null
          const x = cx + (j - 1) * 27, hh = 16 * clamp(q, 0, 1.2)
          return (
            <g key={j}>
              <path d={`M ${x - 12} ${base} Q ${x} ${base - 2 * hh} ${x + 12} ${base}`} fill={tint(PRI, 14)} stroke={PRI} strokeWidth="2.4" />
              <Txt x={x} y={base + 17} s={19} w={800} o={clamp(q)}>{nums[j]}</Txt>
            </g>
          )
        })}
      </g>
    )
  }
  if (i === 2) {
    // the rules: a hatched (DFS) channel tile on «rules», a radar sweep on «radar» that keeps turning while spoken
    const tO = fi(A, 'rules0', 0.4), rO = fi(A, 'radar0', 0.4)
    const a = (A.on('radar0') ? loop(2) : 0.875) * Math.PI * 2 - Math.PI / 2
    const sx = cx + 24, sy = cy
    return (
      <g>
        <g opacity={tO}>
          <rect x={cx - 38} y={cy - 15} width="36" height="30" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.2" />
          <path d={hatchD(cx - 36, cy - 13, 32, 26)} stroke={PRI} strokeWidth="1.6" opacity="0.55" />
        </g>
        <g opacity={rO}>
          <circle cx={sx} cy={sy} r="15" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="4 3" />
          <line x1={sx} y1={sy} x2={sx + 15 * Math.cos(a)} y2={sy + 15 * Math.sin(a)} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx={sx} cy={sy} r="2.6" fill={PRI} />
        </g>
      </g>
    )
  }
  if (i === 3) {
    // the name: two BSSID chips on «BSSID», one ESSID bracket over them on «ESSID»
    const cO = fi(A, 'bssid0', 0.35), cP = pop(A, 'bssid0')
    const bP = A.p('essid0', 0.5, 0, easeInOut)
    return (
      <g>
        {[-1, 1].map(sd => (
          <g key={sd} opacity={cO} transform={`translate(${cx + sd * 19} ${cy + 10}) scale(${cP})`}>
            <rect x="-16" y="-7" width="32" height="14" rx="7" fill={tint(PRI, 25)} stroke={PRI} strokeWidth="1.8" />
          </g>
        ))}
        {bP > 0.001 && <path d={`M ${cx - 36} ${cy - 2} L ${cx - 36} ${cy - 10} L ${cx + 36} ${cy - 10} L ${cx + 36} ${cy - 2} M ${cx} ${cy - 10} L ${cx} ${cy - 18}`} {...st} pathLength="1" strokeDasharray={`${bP} 1`} />}
      </g>
    )
  }
  if (i === 4) {
    // connection: a mesh hop (three APs, a frame hopping toward the root) on «mesh», a point-to-point beam on «point»
    const mO = fi(A, 'mesh0f', 0.35), bO = fi(A, 'p2p0', 0.35)
    const pts = [[cx - 38, cy + 8], [cx - 22, cy - 8], [cx - 6, cy + 8]]
    const hp = act > 0.001 && A.on('mesh0f') ? loop(1.8) : 1
    const seg = Math.min(1.999, hp * 2), k = Math.floor(seg), q = easeInOut(seg - k)
    const chip = [mix(pts[2 - k][0], pts[1 - k][0], q), mix(pts[2 - k][1], pts[1 - k][1], q)]
    const bp = A.p('p2p0', 0.5)
    return (
      <g>
        <g opacity={mO}>
          <path d={`M ${pts[0][0]} ${pts[0][1]} Q ${pts[0][0]} ${pts[1][1]} ${pts[1][0]} ${pts[1][1]} Q ${pts[2][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]}`} fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="3 3" />
          {pts.map((q2, j) => <circle key={j} cx={q2[0]} cy={q2[1]} r="5" fill={j === 0 ? PRI : SURF} stroke={PRI} strokeWidth="2" />)}
          {act > 0.001 && !R && hp < 1 && <circle cx={chip[0]} cy={chip[1] - 7} r="3.4" fill={WARN} opacity={act} />}
        </g>
        <g opacity={bO}>
          <rect x={cx + 6} y={cy - 4} width="9" height="18" rx="1.5" fill={SURF} stroke={PRI} strokeWidth="2" />
          <rect x={cx + 31} y={cy - 4} width="9" height="18" rx="1.5" fill={SURF} stroke={PRI} strokeWidth="2" />
          <path d={`M ${cx + 15} ${cy} L ${mix(cx + 15, cx + 31, bp)} ${cy - 3} L ${mix(cx + 15, cx + 31, bp)} ${cy + 3} Z`} fill={PRI} opacity="0.8" />
        </g>
      </g>
    )
  }
  // antennas: an omni disc on «omni», a directional lobe on «directional»
  const oO = fi(A, 'omni0', 0.35), oS = pop(A, 'omni0')
  const dP = A.p('dir0', 0.5, 0, easeInOut)
  const ox = cx - 20, lx = cx + 6
  return (
    <g>
      <g opacity={oO}>
        <circle cx={ox} cy={cy} r={16 * oS} fill={tint(PRI, 16)} stroke={PRI} strokeWidth="2.2" />
        <circle cx={ox} cy={cy} r="3" fill={PRI} />
      </g>
      {dP > 0.001 && (
        <g>
          <path d={`M ${lx} ${cy} C ${lx + 10 * dP} ${cy - 15} ${lx + 32 * dP} ${cy - 11} ${lx + 36 * dP} ${cy} C ${lx + 32 * dP} ${cy + 11} ${lx + 10 * dP} ${cy + 15} ${lx} ${cy} Z`} fill={tint(PRI, 16)} stroke={PRI} strokeWidth="2.2" />
          <circle cx={lx} cy={cy} r="3" fill={PRI} />
        </g>
      )}
    </g>
  )
}
// final b0's board: np-2-3a's DecisionsCard (the same card as air b6), grown out of the tracker on frame 1 and folded back
// into it on b1 «pairs»; each aid types on its words. Round 1 (motion #6): ONE row is highlighted at a time, from its own
// word to the next row's word, and each row gets a small callback picture (RowPic) in a column on the right
function DecisionsCard({ A, P, k = 1, from }) {
  if (k <= 0.001) return null
  const box = P ? [24, 96, 516, 520] : [60, 90, 900, 470]
  const pitch = P ? 62 : 56, head = P ? 44 : 50
  const sc = mix(0.08, 1, easeInOut(k))
  const cx = (box[0] + box[2]) / 2, cy = (box[1] + box[3]) / 2
  const tx = mix(from[0], cx, easeInOut(k)), ty = mix(from[1], cy, easeInOut(k))
  const hiOf = i => (A.b === 0 ? fi(A, ROW_CUES[i], 0.3) * (i < 5 ? fo(A, ROW_CUES[i + 1], 0.3) : 1) : i === 5 ? 1 : 0)
  const rows = SLOTS.map((sl, i) => {
    const aid = aidText(A, AIDS[i])
    return { p: 1, done: 1, hi: hiOf(i), aid: aid || undefined, aidO: 0 }
  })
  const picX = P ? 466 : 836
  // round 2 (contrast): the clues are drawn here, not by DecCard: text-primary while their row is highlighted, grey after
  const clue = (r, i) => (r.aid ? (
    <Txt key={`c${i}`} x={P ? box[0] + 52 : 360} y={box[1] + head + pitch * i + (P ? pitch * 0.38 + 33 : pitch * 0.5 + 7)} s={19} w={600} anchor="start"
      fill={`color-mix(in srgb, ${PRI} ${Math.round(100 * clamp(r.hi * 2))}%, ${SEC})`}>{r.aid}</Txt>
  ) : null)
  return (
    <g opacity={clamp(k * 1.6)} transform={`translate(${tx} ${ty}) scale(${sc}) translate(${-cx} ${-cy})`}>
      <DecCard P={P} box={box} title={'Today\'s six decisions'} rows={rows} pitch={pitch} aidX={360} />
      {rows.map(clue)}
      {SLOTS.map((sl, i) => <RowPic key={i} A={A} i={i} cx={picX} cy={box[1] + head + pitch * (i + 0.5)} act={hiOf(i)} />)}
    </g>
  )
}
// a small picture for a pair-card half (≈ 70 × 60), centred on x, y
function PairPic({ kind, x, y }) {
  const dome = (cx, w, h, dashed, c = PRI) => <path d={`M ${cx - w} ${y + 22} Q ${cx} ${y + 22 - 2 * h} ${cx + w} ${y + 22}`} fill={tint(c, 12)} stroke={c} strokeWidth="2.4" strokeDasharray={dashed ? '5 4' : undefined} />
  if (kind === 'steer') return (
    <g>
      <Dev type="ap" x={x - 16} y={y} s={0.42} />
      <path d={`M ${x + 2} ${y - 6} L ${x + 34} ${y - 6} M ${x + 2} ${y + 8} L ${x + 34} ${y + 8}`} stroke={PRI} strokeWidth="3" strokeLinecap="round" />
      <path d={`M ${x + 2} ${y + 8} L ${x + 34} ${y + 8}`} stroke={SURF} strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx={x + 34} cy={y - 6} r="4" fill={PRI} />
    </g>
  )
  if (kind === 'roam') return (
    <g>
      <Dev type="ap" x={x - 24} y={y - 14} s={0.36} /><Dev type="ap" x={x + 24} y={y - 14} s={0.36} />
      <g transform={`translate(${x - 12} ${y + 16}) scale(0.5)`}><rect x="-20" y="-12" width="40" height="24" rx="3" fill={SURF} stroke={PRI} strokeWidth="4" /></g>
      <path d={`M ${x - 2} ${y + 16} L ${x + 22} ${y + 16} M ${x + 15} ${y + 10} L ${x + 22} ${y + 16} L ${x + 15} ${y + 22}`} stroke={PRI} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </g>
  )
  if (kind === 'cochan') return <g><line x1={x - 34} y1={y + 22} x2={x + 34} y2={y + 22} stroke={SEC} strokeWidth="2" />{dome(x, 26, 22)}{dome(x, 26, 16, true)}</g>
  if (kind === 'adj') return <g><line x1={x - 34} y1={y + 22} x2={x + 34} y2={y + 22} stroke={SEC} strokeWidth="2" />{dome(x - 10, 24, 22)}{dome(x + 10, 24, 22, true)}<path d={`M ${x - 4} ${y + 22} Q ${x} ${y} ${x + 4} ${y + 22} Z`} fill={FAULT} opacity="0.5" /><XBadge x={x + 22} y={y - 14} s={0.87} /></g>
  if (kind === 'bssid') return <g><Dev type="ap" x={x} y={y + 6} s={0.42} /><rect x={x - 26} y={y - 24} width="52" height="10" rx="5" fill={tint(PRI, 30)} stroke={PRI} strokeWidth="1.6" /></g>
  return <g><rect x={x - 36} y={y - 22} width="72" height="44" rx="10" fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="6 5" /><Dev type="ap" x={x - 16} y={y + 2} s={0.34} /><Dev type="ap" x={x + 16} y={y + 2} s={0.34} /></g>
}
const PAIRS = [
  { l: ['steer', 'band steering', 'one AP picks a band', 'steering1'], r: ['roam', 'roaming', 'moves between APs', 'roaming1'] },
  { l: ['cochan', 'co-channel', 'take turns', 'cochannel1'], r: ['adj', 'adjacent', 'collisions (worse)', 'worse1'] },
  { l: ['bssid', 'BSSID', 'one radio, one SSID', 'bssid1'], r: ['essid', 'ESSID', 'one name, many APs', 'essid1'] },
]
function PairCard({ A, P, i, o = 1 }) {
  if (o <= 0.001) return null
  const pr = PAIRS[i]
  const top = P ? [130, 290, 450][i] : [108, 212, 316][i]
  const half = (h, side) => {
    const [kind, t1, t2, key] = h
    const ho = fi(A, key, 0.35)
    if (ho <= 0.001) return null
    if (P) {
      const y = top + (side ? 113 : 38)
      return (
        <g opacity={ho}>
          <PairPic kind={kind} x={76} y={y} />
          <Txt x={128} y={y + 7} s={19} w={800} anchor="start">{typ(`${t1} · ${t2}`, tp(A, key, `${t1} · ${t2}`))}</Txt>
        </g>
      )
    }
    const hx = side ? 480 : 120
    return (
      <g opacity={ho}>
        <PairPic kind={kind} x={hx + (side ? 66 : 58)} y={top + 46} />
        <Txt x={hx + 112} y={top + 40} s={20} w={800} anchor="start">{typ(t1, tp(A, key, t1))}</Txt>
        <Txt x={hx + 112} y={top + 68} s={19} w={600} anchor="start" fill={PRI}>{typ(t2, tp(A, key, t2, 0.3))}</Txt>
      </g>
    )
  }
  const frameO = fi(A, 'pairs1', 0.35, 0.5 + i * 0.15)
  const x0 = P ? 24 : 120, x1 = P ? 516 : 840, h = P ? 150 : 92
  return (
    <g opacity={o * frameO} data-obj="pair card">
      <rect x={x0} y={top} width={x1 - x0} height={h} rx="14" fill={SURF} stroke={PRI} strokeWidth="2" />
      {P
        ? <line x1={x0 + 14} y1={top + 75} x2={x1 - 14} y2={top + 75} stroke={SEC} strokeWidth="1.5" strokeDasharray="5 5" />
        : <line x1={480} y1={top + 12} x2={480} y2={top + h - 12} stroke={SEC} strokeWidth="1.5" strokeDasharray="5 5" />}
      <g transform={`translate(${P ? x1 - 34 : 480} ${P ? top + 75 : top + h / 2})`}>
        <circle r="15" fill={SURF} stroke={PRI} strokeWidth="2" />
        <Txt x={0} y={7} s={20} w={900}>≠</Txt>
      </g>
      {half(pr.l, 0)}
      {half(pr.r, 1)}
    </g>
  )
}
function LogCard({ A, P, o = 1 }) {
  if (o <= 0.001) return null
  const L = P
    ? { box: [24, 276, 516, 404], title: [40, 300], ok: [500, 300], lines: [[40, 328], [40, 354]], conf: [270, 382], fix: [270, 442] }
    : { box: [60, 414, 900, 516], title: [76, 438], ok: [884, 438], lines: [[76, 464]], conf: [76, 500], fix: null }
  const line = 'radar detected on channel 100, moving to channel 40'
  const pLines = ['radar detected on channel 100,', 'moving to channel 40']
  const glow = pk(A, 'radar2', 1.4)
  const okO = fi(A, 'working2', 0.3)
  const confO = fi(A, 'configured2', 0.3)
  const fixText = 'fix: 36–48 · 149–165'
  // round 1 (phone #2): typed from «fix» (12.9 s) so it is complete ~1.8 s before the beat ends; «plan» only glows it
  const fixP = tp(A, 'fix2', fixText)
  const confW = boldW('ch 100 = configured') + 24
  return (
    <g opacity={o} data-obj="log card">
      <rect x={L.box[0]} y={L.box[1]} width={L.box[2] - L.box[0]} height={L.box[3] - L.box[1]} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" />
      <Txt x={L.title[0]} y={L.title[1]} s={19} w={800} anchor="start" fill={SEC}>AP log</Txt>
      {okO > 0.001 && (
        <g opacity={okO}>
          <OkDot x={L.ok[0] - boldW('DFS working') - 16} y={L.ok[1] - 6} r={10} />
          <Txt x={L.ok[0]} y={L.ok[1]} s={19} w={800} anchor="end">{typ('DFS working', tp(A, 'working2', 'DFS working'))}</Txt>
        </g>
      )}
      {glow > 0.001 && <rect x={L.box[0] + 8} y={L.lines[0][1] - 20} width={L.box[2] - L.box[0] - 16} height={P ? 54 : 28} rx="6" fill={WARN} opacity={0.3 * glow} />}
      {(P ? pLines : [line]).map((ln, j) => <Txt key={j} x={L.lines[j][0]} y={L.lines[j][1]} s={P ? 19 : 20} w={700} anchor="start" mono>{ln}</Txt>)}
      {confO > 0.001 && (P
        ? <Tag x={L.conf[0]} y={L.conf[1]} text="ch 100 = configured" anchor="middle" tone="neutral" o={confO} p={tp(A, 'configured2', 'ch 100 = configured')} />
        : <Tag x={L.conf[0]} y={L.conf[1] - 6} text="ch 100 = configured" anchor="start" tone="neutral" o={confO} p={tp(A, 'configured2', 'ch 100 = configured')} />)}
      {A.on('fix2') && (P
        ? <Tag x={L.fix[0]} y={L.fix[1]} text={fixText} anchor="middle" tone="ok" p={fixP} hi={pk(A, 'plan2', 1.2)} />
        : <Txt x={L.conf[0] + confW + 12} y={L.conf[1]} s={19} w={800} anchor="start">{`· ${typ(fixText, fixP)}`}</Txt>)}
    </g>
  )
}
function FinalScene({ A, P }) {
  const b = A.b
  const els = []
  // the card grows out of the tracker on frame 1 (0.6 s) and folds back into it on b1 «pairs»
  const from = P ? [270, 46] : [700, 46]
  const cardK = b === 0 ? A.p('#0', 0.6, 0.1, lin) : b === 1 ? 1 - A.p('pairs1', 0.6, 0, lin) : 0
  const trO = 1 - clamp(cardK * 1.5)
  els.push(<Tracker key="tr" A={A} P={P} fill={[1, 1, 1, 1, 1, 1]} o={trO} />)
  els.push(<DecisionsCard key="card" A={A} P={P} k={cardK} from={from} />)
  if (b >= 1) {
    const pcO = b === 1 ? 1 : P ? fo(A, 'log2', 0.4) : 1 - 0.6 * A.p('log2', 0.4)
    els.push(<g key="pairs">{[0, 1, 2].map(i => <PairCard key={i} A={A} P={P} i={i} o={pcO} />)}</g>)
  }
  if (b === 2) els.push(<LogCard key="log" A={A} P={P} o={fi(A, 'log2', 0.4, P ? 0.3 : 0.1)} />)
  return <g data-obj="air final">{els}</g>
}

registerAnims({
  'net-types': TypesScene, // types
  'net-bridge': BridgeScene, // bridge
  'net-mesh': MeshScene, // mesh
  'ant-shape': AntennasScene, // antennas
  'ant-place': PlacementsScene, // placements
  'air-final': FinalScene, // final
})
