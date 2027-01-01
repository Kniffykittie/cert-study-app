'use client'
// Chapter 3.1 Part 1 scenes, file h: signal, surveys, heatmap, final (4), plus FloorPlan.
// Source of truth: docs/video-plans/network-plus-3-1.md, the scenes' said → shown tables and Phone lines, plus the shared
// sections. Cue keys come from ch-3-1-lesson.js. Shared drawings: np-3-1.js (Binder, BinderTracker, HqNight, DocIcon,
// ConfigCard, NightBoard, Ticket).
// - `signal-ladder` (signal): Corridor (access point → laptop), Ladder (0 … −90 dBm, it turns into a flat scale for the pin)
// - `three-surveys` (surveys): FloorPlan `big` + three survey cards
// - `heat-map-218` (heatmap): FloorPlan `big` ↔ `near` with one shade per room, waves that end at a lead wall
// - `night-binder` (final): HqNight + ONE thing at a time in the lower lane
// Colours: a heat map is one hue (solid = strong, thin hatching = weak); amber = a what-if / a weak spot / out of date; red only
// for the dark floor's dot; neutral ✕ = ruled out. Every moving wave has a fixed count, so nothing can hang.
import { useId } from 'react'
import { KIT, easeInOut, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, StoryGlyph, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { Laptop, textW } from '@/components/guide/lessonAnims/np-1-8'
import { Glow, OkDot, PersonGlyph, Pill, TLine } from '@/components/guide/lessonAnims/np-2-3e'
import { TagPill } from '@/components/guide/lessonAnims/np-2-1a'
import { OnPill } from '@/components/guide/lessonAnims/np-2-4'
import { Binder, BinderTracker, ConfigCard, DocIcon, HqNight, NightBoard, Ticket, hqGeo } from '@/components/guide/lessonAnims/np-3-1'

const { Txt, XBadge, Burst, Arrow, tint, clamp, mix, bump } = KIT

const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)', OK = 'var(--success)', WARN = 'var(--warning)'
const SURF = 'var(--surface)', BG = 'var(--background)', HEAT = 'var(--accent-blue)'
const LIGHT = 'color-mix(in srgb, var(--warning) 32%, var(--text-primary))'
const lin = x => x
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const lerpP = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]

// ---------------------------------------------------------------------------------------------------------------------
// cue helpers (A.since is ±Infinity for a cue in another beat)
const since = (A, k) => { const s = A.since(k); return s === Infinity ? 1e6 : s }
const tpc = (A, k, text, delay = 0, rate = 24) => A.p(k, Math.max(0.3, String(text || '').length / rate), delay, lin)
const io = (A, a, b, dIn = 0.4, dOut = 0.4, dlIn = 0, dlOut = 0) => A.p(a, dIn, dlIn) * (1 - A.p(b, dOut, dlOut))
// rises on k, falls after `hold` seconds
const glowOn = (A, k, hold = 1.6, delay = 0) => { const s = since(A, k) - delay; return Number.isFinite(s) && s >= 0 ? clamp(Math.min(s / 0.3, (hold - s) / 0.4 + 1)) : 0 }
const burstAt = (A, k, x, y, opts = {}) => { const s = A.since(k); return Number.isFinite(s) ? <Burst key={`bu-${k}`} x={x} y={y} s={s - (opts.delay || 0)} r={opts.r || 22} reduced={A.reduced} color={opts.color} /> : null }
const clock = A => (A.reduced || !Number.isFinite(A.t) ? 0 : A.t)
const smooth = (A, k, dur, delay = 0) => A.p(k, dur, delay, easeInOut)
// a value that moves on through [[cue, target, seconds, delay]] from `from`
const track = (A, from, moves) => moves.reduce((v, [k, to, dur = 1, delay = 0]) => mix(v, to, smooth(A, k, dur, delay)), from)

// ---------------------------------------------------------------------------------------------------------------------
// small drawings
const GlyphAt = ({ kind, x, y, s = 1, c = PRI, o = 1, hi = 0 }) => (o > 0.001 ? <g opacity={o}>{hi > 0.001 && <circle cx={x} cy={y} r={24 * s + 4} fill={WARN} opacity={0.34 * clamp(hi)} />}<g transform={`translate(${x} ${y}) scale(${s})`}><Glyph kind={kind} c={c} /></g></g> : null)

// Waves from a toward b: n short arcs that travel (dir −1 = back). k(q) 0..1 = how strong a wave still is at the fraction q
// of the way (opacity, width, and its length all follow it). h = half the length of an arc at full strength.
function Waves({ a, b, t = 0, reduced, o = 1, n = 5, h = 22, k = () => 1, speed = 0.42, dir = 1, w = 3, c = PRI, start = 0.04, phase = 0, bow = 0.22 }) {
  if (!(o > 0.001)) return null
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
  return (
    <g opacity={o} fill="none" stroke={c} strokeLinecap="round" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const f = (((reduced ? 0.35 : t * speed) + i / n + phase) % 1 + 1) % 1
        const q = mix(start, 1, dir < 0 ? 1 - f : f), s = clamp(k(q)), edge = clamp(f * 8) * clamp((1 - f) * 8)
        if (s * edge < 0.02) return null
        const hh = h * mix(0.45, 1, s), cx = a[0] + ux * L * q, cy = a[1] + uy * L * q, d = dir < 0 ? -1 : 1
        const p1 = [cx - uy * hh - ux * hh * bow * d, cy + ux * hh - uy * hh * bow * d], p2 = [cx + uy * hh - ux * hh * bow * d, cy - ux * hh - uy * hh * bow * d]
        const m = [cx + ux * hh * bow * d, cy + uy * hh * bow * d]
        return <path key={i} d={`M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q ${m[0].toFixed(1)} ${m[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`} strokeWidth={mix(1.4, w, s)} opacity={mix(0.15, 1, s) * edge} />
      })}
    </g>
  )
}
// a four-bar signal meter; n = bars lit (0..4), warn 0..1 = amber
function Bars4({ x, y, n = 4, s = 1, o = 1, warn = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="signal bars">
      {[0, 1, 2, 3].map(i => { const h = 7 + 5 * i, k = clamp(n - i); return <g key={i}><rect x={-17 + i * 9} y={11 - h} width="6.5" height={h} rx="1.5" fill="none" stroke={warn > 0.5 ? WARN : SEC} strokeWidth="1.6" /><rect x={-17 + i * 9} y={11 - h} width="6.5" height={h} rx="1.5" fill={warn > 0.5 ? WARN : PRI} opacity={k} /></g> })}
    </g>
  )
}
const Person = ({ x, y, s = 1, o = 1, hi = 0 }) => (o > 0.001 ? (
  <g opacity={o} data-obj="person">
    {hi > 0.001 && <circle cx={x} cy={y} r={20 * s} fill={WARN} opacity={0.32 * hi} />}
    <circle cx={x} cy={y - 8 * s} r={6 * s} fill={SURF} /><path d={`M ${x - 11 * s} ${y + 13 * s} Q ${x - 11 * s} ${y} ${x} ${y} Q ${x + 11 * s} ${y} ${x + 11 * s} ${y + 13 * s} Z`} fill={SURF} />
    <PersonGlyph x={x} y={y} s={s} />
  </g>
) : null)

// ====================================================================================================================
// FloorPlan — the second floor from above (exported)
// ====================================================================================================================
// fpGeo(P, at) → { box, roomY, cor, wallY, rooms: { id: { x0, x1, cx } }, aps: [[x, y] × 3], k }. at 0 = `big` (the whole floor), 1 =
// `near` (218, 219, 220 and their corridor), anything between = on the way: the walls move, text keeps its size.
export const FP_ROOMS = [214, 215, 216, 217, 'IDF', 218, 219, 220, 221]
// The first two access points keep their rooms (outside 214 and 216) at every zoom, so 219's is clearly the closest one to 218.
const AP_ROOM = [214, 216]
export function fpGeo(P, at = 0) {
  const k = clamp(at === 'big' ? 0 : at === 'near' ? 1 : at)
  const B = P
    ? { box: [24, 100, 516, 300], y: [100, 230, 300], e: [24, 76, 128, 180, 232, 308, 360, 412, 464, 516], aps: [[54, 247], [154, 247], [400, 247]] }
    : { box: [60, 96, 900, 330], y: [96, 250, 330], e: [60, 150, 240, 330, 420, 540, 630, 720, 810, 900], aps: [[110, 272], [285, 272], [700, 272]] }
  const N = P
    ? { box: [24, 100, 516, 400], y: [100, 260, 400], e3: [24, 200, 376, 516, 692], aps: [[0, 335], [0, 335], [330, 335]] }
    : { box: [150, 96, 810, 400], y: [96, 270, 400], e3: [150, 370, 590, 810, 1030], aps: [[0, 340], [0, 340], [530, 340]] }
  const u = P ? 176 : 220, nx0 = N.e3[0]
  const near = i => (i >= 5 ? N.e3[i - 5] : nx0 - u * (5 - i) - (i <= 4 ? u * 0.3 : 0))
  const e = B.e.map((x, i) => mix(x, near(i), k))
  const rooms = {}
  FP_ROOMS.forEach((id, i) => { rooms[id] = { x0: e[i], x1: e[i + 1], cx: (e[i] + e[i + 1]) / 2 } })
  const y = B.y.map((v, i) => mix(v, N.y[i], k))
  return { k, box: B.box.map((v, i) => mix(v, N.box[i], k)), roomY: [y[0], y[1]], cor: [y[1], y[2]], midY: mix(P ? 281 : 311, P ? 335 : 340, k), rooms, aps: B.aps.map((a, i) => (i < 2 ? [rooms[AP_ROOM[i]].cx + (a[0] - (B.e[2 * i] + B.e[2 * i + 1]) / 2), mix(a[1], N.aps[i][1], k)] : lerpP(a, N.aps[i], k))) }
}
// FloorPlan({ P, at, o, p, inner, rooms, aps, lead, shade, walker, hi, under, children })
// - p = the outline draws; inner = the walls between the rooms draw. rooms { id: { hi, warn, name, nameO } } (nameO: the number's
//   opacity; a room's own words come from the scene). aps [{ o, ghost, hi, at, s }]. lead = 0..1, room 219's walls thicken.
// - shade { spread 0..1 (it grows out of the access points), o, rooms { id: { s: 0..1 how strong, h: 0..1 hatched } }, cor }.
// - walker { x, o, hi, y, trail: [fromX, toX], children }. under = drawn over the shade and under the walls. children on top.
export function FloorPlan({ P, at = 0, o = 1, p = 1, inner = 1, rooms = {}, aps = [], lead = 0, shade, walker, hi = 0, under, names = 1, children }) {
  const id = 'fp' + useId().replace(/[^a-zA-Z0-9]/g, '')
  if (!(o > 0.001)) return null
  const G = fpGeo(P, at), [x0, y0, x1, y1] = G.box, far = clamp(1 - G.k * 1.8)
  const roomO = r => (r === 218 || r === 219 || r === 220 ? 1 : far)
  const out = [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]
  const R0 = Math.hypot(x1 - x0, y1 - y0) * 0.62
  const sh = shade && (shade.o ?? 1) > 0.001 && (shade.spread ?? 1) > 0.001
  return (
    <g opacity={o} data-obj="floor plan">
      <defs>
        <clipPath id={`${id}c`}><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} /></clipPath>
        <clipPath id={`${id}s`}>{G.aps.map(([ax, ay], i) => <circle key={i} cx={ax} cy={ay} r={R0 * clamp(shade?.spread ?? 1)} />)}</clipPath>
        <pattern id={`${id}h`} width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="13" stroke={HEAT} strokeWidth="3.4" /></pattern>
      </defs>
      {hi > 0.001 && <rect x={x0 - 7} y={y0 - 7} width={x1 - x0 + 14} height={y1 - y0 + 14} rx="8" fill={WARN} opacity={0.3 * clamp(hi)} />}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={SURF} opacity={clamp(p * 1.4)} />
      <g clipPath={`url(#${id}c)`}>
        {sh && (
          <g clipPath={(shade.spread ?? 1) < 0.999 ? `url(#${id}s)` : undefined} opacity={shade.o ?? 1}>
            <rect x={x0} y={G.cor[0]} width={x1 - x0} height={G.cor[1] - G.cor[0]} fill={HEAT} opacity={shade.cor ?? 0.5} />
            {FP_ROOMS.map(r => {
              const q = G.rooms[r], v = shade.rooms?.[r] || { s: 0.4 }
              return (
                <g key={r}>
                  <rect x={q.x0} y={y0} width={q.x1 - q.x0} height={G.roomY[1] - y0} fill={HEAT} opacity={0.62 * clamp(v.s)} />
                  {v.h > 0.001 && <rect x={q.x0} y={y0} width={q.x1 - q.x0} height={G.roomY[1] - y0} fill={`url(#${id}h)`} opacity={0.75 * v.h} />}
                </g>
              )
            })}
          </g>
        )}
        {under}
        {/* walls between the rooms, the corridor's wall */}
        {inner > 0.001 && FP_ROOMS.slice(1).map((r, i) => { const x = G.rooms[r].x0; return <line key={r} x1={x} y1={y0} x2={x} y2={mix(y0, G.roomY[1], clamp(inner * 1.6 - i * 0.07))} stroke={PRI} strokeWidth="2.6" /> })}
        {inner > 0.001 && <line x1={x0} y1={G.roomY[1]} x2={mix(x0, x1, clamp(inner * 1.3))} y2={G.roomY[1]} stroke={PRI} strokeWidth="2.6" />}
        {/* doors: a gap with an open leaf */}
        {inner > 0.6 && FP_ROOMS.map(r => {
          const q = G.rooms[r], w = Math.min(26, (q.x1 - q.x0) * 0.24), dx = q.x0 + (q.x1 - q.x0) * 0.12, k = clamp(inner * 2.5 - 1.5) * roomO(r)
          if (r === 219 && lead > 0.5) return null
          return k > 0.001 && <g key={r} opacity={k}><line x1={dx} y1={G.roomY[1]} x2={dx + w} y2={G.roomY[1]} stroke={SURF} strokeWidth="5" /><line x1={dx} y1={G.roomY[1]} x2={dx + w * 0.72} y2={G.roomY[1] - w * 0.72} stroke={SEC} strokeWidth="2" /></g>
        })}
        {FP_ROOMS.map(r => { const q = G.rooms[r], v = rooms[r] || {}; return (v.hi > 0.001 || v.warn > 0.001) && <g key={r} opacity={roomO(r)}>{v.hi > 0.001 && <rect x={q.x0 + 4} y={y0 + 4} width={q.x1 - q.x0 - 8} height={G.roomY[1] - y0 - 8} rx="4" fill={sh ? PRI : WARN} opacity={(sh ? 0.24 : 0.28) * v.hi} />}{v.warn > 0.001 && <rect x={q.x0 + 5} y={y0 + 5} width={q.x1 - q.x0 - 10} height={G.roomY[1] - y0 - 10} rx="4" fill="none" stroke={WARN} strokeWidth="3.4" opacity={v.warn} />}</g> })}
        {lead > 0.001 && <rect x={G.rooms[219].x0} y={y0 + 4} width={G.rooms[219].x1 - G.rooms[219].x0} height={G.roomY[1] - y0 - 4} fill="none" stroke={PRI} strokeWidth={mix(2.6, mix(6, 11, G.k), clamp(lead))} />}
      </g>
      <path d={dOf(partialPts(out, clamp(p)))} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
      {names > 0.001 && inner > 0.4 && FP_ROOMS.map(r => {
        const q = G.rooms[r], v = rooms[r] || {}, k = clamp(inner * 2 - 1) * (roomO(r) < 1 ? clamp(1 - G.k * 5) : 1) * (v.nameO ?? 1) * names
        const text = v.name ?? (r === 'IDF' ? 'IDF-2' : String(r)), fs = P ? 19 : 20
        const w = textW(text, fs) + 12
        return k > 0.001 && <g key={r} opacity={k}><rect x={q.cx - w / 2} y={y0 + 11} width={w} height="26" rx="7" fill={v.hi > 0.4 ? LIGHT : SURF} opacity="0.94" /><Txt x={q.cx} y={y0 + 31} s={fs} w={v.hi > 0.4 ? 800 : 700} fill={v.hi > 0.4 ? BG : PRI}>{text}</Txt></g>
      })}
      {walker?.trail && <line x1={walker.trail[0]} y1={(walker.y ?? G.midY) + 22} x2={walker.trail[1]} y2={(walker.y ?? G.midY) + 22} stroke={PRI} strokeWidth="4" strokeDasharray="0.1 11" strokeLinecap="round" opacity={(walker.o ?? 1) * 0.9} />}
      {aps.map((a, i) => { if (!a || !((a.o ?? 1) > 0.001)) return null; const [ax, ay] = a.at || G.aps[i] || [0, 0]; if (ax < x0 - 4 || ax > x1 + 4) return null; return <Dev key={i} type="ap" x={ax} y={ay} s={a.s ?? mix(P ? 0.5 : 0.62, P ? 0.72 : 0.9, G.k)} o={a.o ?? 1} hi={a.hi || 0} ghost={a.ghost > 0.5} /> })}
      {walker && <Person x={walker.x} y={walker.y ?? G.midY} s={walker.s ?? (P ? 1 : 1.2)} o={walker.o ?? 1} hi={walker.hi || 0} />}
      {children}
    </g>
  )
}
// The plan as a small picture (a page): the same walls, no words. x, y = centre. weak = the room that is dark and hatched;
// ring 0..1 rings `ringRoom`; warn 0..1 = amber outline.
function PlanPage({ P, x, y, w, h, o = 1, spread = 1, weak, ring = 0, ringRoom, page = 1, warn = 0 }) {
  const id = 'pp' + useId().replace(/[^a-zA-Z0-9]/g, '')
  if (!(o > 0.001) || w < 4) return null
  const G = fpGeo(P, 0), [bx0, by0, bx1, by1] = G.box, pad = page * Math.min(12, w * 0.05)
  const X = v => x - w / 2 + pad + ((v - bx0) / (bx1 - bx0)) * (w - 2 * pad), Y = v => y - h / 2 + pad + ((v - by0) / (by1 - by0)) * (h - 2 * pad)
  const r = Math.hypot(w, h) * clamp(spread) * 0.6, sw = clamp(w / 220, 1, 2.6)
  return (
    <g opacity={o} data-obj="plan page">
      <defs><clipPath id={`${id}s`}>{G.aps.map(([ax, ay], i) => <circle key={i} cx={X(ax)} cy={Y(ay)} r={r} />)}</clipPath><pattern id={`${id}h`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke={HEAT} strokeWidth="2.4" /></pattern></defs>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="8" fill={SURF} stroke={warn > 0.5 ? WARN : PRI} strokeWidth="2.6" opacity={page} />
      <g clipPath={spread < 0.999 ? `url(#${id}s)` : undefined}>
        <rect x={X(bx0)} y={Y(G.cor[0])} width={X(bx1) - X(bx0)} height={Y(by1) - Y(G.cor[0])} fill={HEAT} opacity="0.5" />
        {FP_ROOMS.map(id2 => { const q = G.rooms[id2], hatch = id2 === weak; return <rect key={id2} x={X(q.x0)} y={Y(by0)} width={X(q.x1) - X(q.x0)} height={Y(G.roomY[1]) - Y(by0)} fill={hatch ? `url(#${id}h)` : HEAT} opacity={hatch ? 0.8 : 0.62 * (SHADE_OK[id2]?.s ?? 0.5)} /> })}
      </g>
      <g stroke={PRI} strokeWidth={sw} fill="none"><rect x={X(bx0)} y={Y(by0)} width={X(bx1) - X(bx0)} height={Y(by1) - Y(by0)} /><path d={`M ${X(bx0)} ${Y(G.cor[0])} L ${X(bx1)} ${Y(G.cor[0])} ${FP_ROOMS.slice(1).map(q => `M ${X(G.rooms[q].x0)} ${Y(by0)} L ${X(G.rooms[q].x0)} ${Y(G.cor[0])}`).join(' ')}`} /></g>
      {ring > 0.001 && ringRoom && <rect x={X(G.rooms[ringRoom].x0) - 6} y={Y(by0) - 6} width={X(G.rooms[ringRoom].x1) - X(G.rooms[ringRoom].x0) + 12} height={Y(G.roomY[1]) - Y(by0) + 12} rx="7" fill="none" stroke={WARN} strokeWidth="4.5" opacity={clamp(ring)} />}
    </g>
  )
}
// how strong the signal is in each room (one hue): three access points in the corridor, 218 weak until the move
// SHADE_PRE = what the predictive survey promised; SHADE_OK = after the move (219 stays darker: lead all round).
const SHADE_PRE = { 214: { s: 0.86 }, 215: { s: 0.7 }, 216: { s: 0.86 }, 217: { s: 0.66 }, IDF: { s: 0.58 }, 218: { s: 0.72 }, 219: { s: 0.84 }, 220: { s: 0.8 }, 221: { s: 0.6 } }
const SHADE_OK = { 214: { s: 0.86 }, 215: { s: 0.7 }, 216: { s: 0.86 }, 217: { s: 0.66 }, IDF: { s: 0.76 }, 218: { s: 0.84 }, 219: { s: 0.45 }, 220: { s: 0.66 }, 221: { s: 0.52 } }
const shadeMix = (k, weak) => Object.fromEntries(FP_ROOMS.map(r => [r, { s: mix(SHADE_PRE[r].s, SHADE_OK[r].s, r === 219 ? Math.max(k, weak) : k) }]))

// ====================================================================================================================
// 21 · signal — Reading a signal in d B m (`signal-ladder`)
// ====================================================================================================================
const ladderG = P => (P
  ? { x0: 120, x1: 300, y0: 180, k: 380 / 90, cy: 108, ap: 62, far: 478, nx: 320, hx: v => 500 - (460 / 90) * v, hy: 196 }
  : { x0: 380, x1: 580, y0: 190, k: 300 / 90, cy: 128, ap: 90, far: 850, nx: 600, hx: v => 840 - 8 * v, hy: 196 })
const yOf = (G, v) => G.y0 + v * G.k

// The ladder. p draws it downward; marks [10 × 0..1] = the numbers 0, −10 … −90; taper 0..1 narrows it going down (each step is not an equal
// amount); wob = a sideways wobble; flat 0..1 lays it down as a horizontal scale (0 at the right end); glow { v: 0..1 }.
function LadderPic({ P, G, p = 1, marks = [], taper = 0, wob = 0, flat = 0, glow = {}, o = 1, rungO = 1 }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const cx = (G.x0 + G.x1) / 2, hw = (G.x1 - G.x0) / 2
  const half = v => hw * mix(1, mix(1, 0.2, v / 90), taper)
  const end = 90 * clamp(p)
  const at = (side, v) => { const w = [cx + side * half(v) + wob * Math.sin(v / 9), yOf(G, v)]; return lerpP(w, [G.hx(v), G.hy], flat) }
  const rail = side => Array.from({ length: 10 }, (_, i) => at(side, (end * i) / 9))
  return (
    <g opacity={o} data-obj="ladder">
      {[-1, 1].map(s => <path key={s} d={dOf(rail(s))} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />)}
      {Array.from({ length: 10 }, (_, i) => {
        const v = i * 10
        if (v > end + 0.01) return null
        const a = lerpP([cx - half(v) + wob * Math.sin(v / 9), yOf(G, v)], [G.hx(v), G.hy - 9], flat), b = lerpP([cx + half(v) + wob * Math.sin(v / 9), yOf(G, v)], [G.hx(v), G.hy + 9], flat)
        const g = glow[v] || 0
        return (
          <g key={v}>
            {g > 0.001 && <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={WARN} strokeWidth="13" strokeLinecap="round" opacity={0.42 * clamp(g)} />}
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={v ? SEC : PRI} strokeWidth={v ? 2.4 : 3.4} opacity={rungO} />
            {flat < 0.5 && (marks[i] || 0) > 0.001 && <Txt x={G.x0 - 12} y={yOf(G, v) + 7} s={P ? 19 : 20} w={g > 0.3 ? 800 : 700} anchor="end" fill={g > 0.3 ? PRI : SEC} o={marks[i] * (1 - flat * 2)}>{v ? `−${v}` : '0'}</Txt>}
          </g>
        )
      })}
    </g>
  )
}
// a bracket ⊐ (side 1) or ⊏ (side −1) between two heights
const Brace = ({ x, y0, y1, p = 1, o = 1, side = 1, c = PRI, d = 9 }) => (o > 0.001 && p > 0.001 ? <path d={`M ${x - side * d} ${y0} L ${x} ${y0} L ${x} ${mix(y0, y1, p)} L ${x - side * d} ${mix(y0, y1, p)}`} fill="none" stroke={c} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" opacity={o} /> : null)

function Signal({ A, P }) {
  const b = A.b, t = clock(A), G = ladderG(P), fs = P ? 19 : 20, y = v => yOf(G, v)
  const out = b === 5 ? A.p('#5', 0.6, 0, easeInOut) : 0 // the pin: the corridor leaves, the ladder lies down
  // ---- the corridor
  const lap0 = P ? 430 : 740
  const near = G.ap + (P ? 88 : 100)
  const lapX = b < 3 ? lap0 : b === 3
    ? track(A, lap0, [['#3', near, 1.1], ['walk3', P ? 158 : 230, 3.6], ['sixtyseven3', P ? 290 : 480, 2.6, -1.6], ['web3', P ? 380 : 640, 2.2, -1.6], ['eighty3', G.far, 2.4, -0.6]])
    : track(A, G.far, [['#4', P ? 290 : 480, 1.2]])
  const reach = (lapX - G.ap) / (G.far - G.ap)
  const bars = b === 3 ? track(A, 4, [['sixtyseven3', 3, 0.4, -0.4], ['web3', 2, 0.4, -0.4], ['eighty3', 1, 0.4]]) : b === 4 ? track(A, 3, [['struggles4', 1, 0.5, -0.3]]) : 3
  const waveO = b === 0 ? (A.on('strong0') ? 1 : 0.45) : b === 5 ? 0 : b === 3 || b === 4 ? 0.9 : 0.55
  // ---- the ladder's numbers
  // (b4: when the gap closes, its number takes the scale's −70 place; the noise pill on the right still says −70)
  const marks = Array.from({ length: 10 }, (_, i) => (b === 4 && i === 7 ? 1 - gapShut(A) : b === 0 ? (i ? 0 : A.p('milliwatt0', 0.3)) : b > 1 ? 1 : i ? A.p('negative1', 0.3, (i - 1) * 0.2) : 1))
  const ladP = b === 0 ? smooth(A, 'read0', 1.4, 0.35) : 1
  const taper = b === 2 ? smooth(A, 'ruler2', 1.1) : b === 3 ? 1 - smooth(A, '#3', 0.6) : 0
  const s2 = b === 2 ? A.since('ruler2') : -1
  const wob = Number.isFinite(s2) && s2 > 0 && s2 < 1.6 && !A.reduced ? 7 * Math.sin(s2 * 9) * (1 - s2 / 1.6) : 0
  const glow = b === 0 ? { 0: glowOn(A, 'milliwatt0', 3) }
    : b === 1 ? { 0: Math.max(glowOn(A, 'zer1', 2), glowOn(A, 'mw1', 2)), 50: Math.max(glowOn(A, 'below1', 1.8), glowOn(A, 'fifty1', 3)), 70: glowOn(A, 'seventy1', 2) }
      : b === 2 ? { 50: glowOn(A, 'steps2', 3), 60: glowOn(A, 'sixty2', 2), 70: glowOn(A, 'seventy2', 2) } : {}
  return (
    <g>
      {/* corridor */}
      <g opacity={1 - clamp(out * 2)}>
        <line x1={G.ap - 32} y1={G.cy + 25} x2={P ? 512 : 900} y2={G.cy + 25} stroke={SEC} strokeWidth="2.6" strokeLinecap="round" />
        {Array.from({ length: P ? 7 : 12 }, (_, i) => { const x = G.ap + i * (P ? 68 : 70); return <line key={i} x1={x} y1={G.cy + 25} x2={x - 8} y2={G.cy + 33} stroke={SEC} strokeWidth="1.8" opacity="0.6" /> })}
        <Waves a={[G.ap + (P ? 26 : 32), G.cy]} b={[lapX - (P ? 28 : 34), G.cy]} t={t} reduced={A.reduced} o={waveO} n={Math.max(2, Math.round(7 * reach) + 1)} h={19} k={q => 1 - 0.86 * q * clamp(reach + 0.15)} speed={0.32 / Math.max(0.35, reach)} />
        <Dev type="ap" x={G.ap} y={G.cy} s={P ? 0.72 : 0.84} />
        {b === 0 && glowOn(A, 'strong0', 2, 0.6) > 0.001 && <circle cx={lapX} cy={G.cy + 2} r={P ? 34 : 40} fill={WARN} opacity={0.34 * glowOn(A, 'strong0', 2, 0.6)} />}
        <Laptop x={lapX} y={G.cy + 2} s={P ? 1.05 : 1.2} />
        {(b === 3 || b === 4) && <Bars4 x={lapX} y={G.cy - (P ? 34 : 38)} n={bars} o={b === 3 ? A.p('walk3', 0.3) : 1} warn={b === 3 ? A.p('eighty3', 0.3, 0.2) : Math.max(1 - A.p('#4', 0.5), A.p('struggles4', 0.25, -0.2))} />}
      </g>
      {b === 0 && <SignalOpen A={A} P={P} G={G} fs={fs} />}
      <LadderPic P={P} G={G} p={ladP} marks={marks} taper={taper} wob={wob} glow={glow} flat={out} />
      {b < 5 && <Txt x={(G.x0 + G.x1) / 2} y={G.y0 - 12} s={fs} w={800} o={b === 0 ? A.p('dec0', 0.3) : 1}>dBm</Txt>}
      {b === 1 && <SignalMinus A={A} P={P} G={G} fs={fs} y={y} />}
      {b === 2 && <SignalTens A={A} P={P} G={G} fs={fs} y={y} />}
      {b === 3 && <SignalGood A={A} P={P} G={G} fs={fs} y={y} />}
      {b === 4 && <SignalNoise A={A} P={P} G={G} fs={fs} y={y} t={t} />}
      {b === 5 && <SignalPin A={A} P={P} G={G} fs={fs} />}
      <BinderTracker P={P} fill={[1, 1, 1, 1, 1, 0]} teaching={5} pPillO={b === 0 ? glowOn(A, '#0', 2.5) : 0} pulse={[0, 0, 0, 0, 0, b === 0 ? glowOn(A, '#0', 1.6) : 0]} />
    </g>
  )
}
// b0: the binder hands over its last page, then the reading's name
function SignalOpen({ A, P, G, fs }) {
  const gone = 1 - A.p('read0', 0.4, -0.1), pg = A.p('picture0', 0.7, -0.25)
  const from = P ? [170, 400] : [392, 350], to = P ? [368, 400] : [690, 340]
  const [x, y] = lerpP(from, to, pg), w = (P ? 250 : 300) * mix(0.3, 1, pg), h = (P ? 170 : 176) * mix(0.3, 1, pg)
  const rs = 'RSSI', long = ' = received signal strength indicator'
  const w0 = textW(rs + long, 20) * 1.02
  const lO = 1 - A.p('dec0', 0.35, -0.2)
  return (
    <g>
      {gone > 0.001 && (
        <g opacity={gone}>
          {pg > 0.001 && <PlanPage P={P} x={x} y={y} w={w} h={h} o={clamp(pg * 3)} spread={A.p('picture0', 1.4, 0.2)} />}
          <Binder P={P} x={from[0]} y={from[1]} w={P ? 110 : 120} h={P ? 128 : 140} pages={Array.from({ length: 6 }, (_, i) => ({ p: 1, o: i === 5 ? 1 - pg : 1 }))} hi={glowOn(A, '#0', 1.8, 0.8)} />
        </g>
      )}
      {P ? (
        <g opacity={lO}>
          <TLine x={490} y={74} text="RSSI" anchor="end" s={fs} w={800} p={tpc(A, 'rssi0', rs)} hi={glowOn(A, 'rssi0', 1.4)} />
          <TLine x={512} y={160} text="= received signal strength indicator" anchor="end" s={fs} p={tpc(A, 'received0', long)} />
        </g>
      ) : (
        <g opacity={lO}>
          <TLine x={800 - w0 + 0} y={90} text={rs + long} s={fs} w={700} p={A.on('received0') ? mix(4 / (rs + long).length, 1, tpc(A, 'received0', long)) : (4 / (rs + long).length) * A.p('rssi0', 0.3, 0, lin)} />
        </g>
      )}
      <TLine x={G.nx} y={G.y0 + 7} text={P ? '0 dBm = 1 mW' : '0 dBm = 1 milliwatt'} s={fs} w={800} o={A.p('milliwatt0', 0.25)} />
    </g>
  )
}
// b1: the numbers are negative
function SignalMinus({ A, P, G, fs, y }) {
  const fall = A.p('tiny1', 1.1, 0.15, x => x * x), gx = G.x1 - 34
  const mw = A.p('mw1', 0.35), ex = A.p('exact1', 0.25, -0.35)
  const pX = P ? 348 : 646
  return (
    <g>
      <TLine x={G.nx} y={G.y0 + 7} text={P ? '0 dBm = 1 mW' : '0 dBm = 1 milliwatt'} s={fs} w={800} o={Math.max(1 - A.p('zer1', 0.3, -0.7), ex)} />
      <TLine x={G.nx} y={G.y0 + 7} text="= nothing" s={fs} w={800} o={A.p('zer1', 0.3, -0.3) * (1 - A.p('exact1', 0.2, -0.55))} strike={A.p('zer1', 0.3, 0.1)} />
      {mw > 0.001 && <g opacity={mw}><rect x={G.x0 + 4} y={G.y0 - 9} width={G.x1 - G.x0 - 8} height="18" rx="6" fill={LIGHT} opacity="0.3" /><rect x={G.x0 + 8} y={G.y0 - 6} width={G.x1 - G.x0 - 16} height="12" rx="4" fill={LIGHT} /></g>}
      {A.on('tiny1') && <g><circle cx={gx} cy={mix(y(0) + 8, y(50) - 8, fall)} r="12" fill={LIGHT} opacity="0.3" /><circle cx={gx} cy={mix(y(0) + 8, y(50) - 8, fall)} r="6" fill={LIGHT} stroke={BG} strokeWidth="1.5" /></g>}
      <Arrow x1={G.nx + 6} y1={y(90)} x2={G.nx + 6} y2={y(6)} p={A.p('closer1', 0.9)} w={4} />
      <TLine x={G.nx + 24} y={y(P ? 16 : 18)} text="stronger" s={fs} w={800} p={tpc(A, 'closer1', 'stronger', 0.4)} hi={glowOn(A, 'closer1', 1.8, 0.6)} />
      {[[50, 'fifty1'], [70, 'seventy1']].map(([v, k]) => {
        const o = A.p(k, 0.3)
        return o > 0.001 && <g key={v} opacity={o}><Pill x={pX} y={y(v)} text={`−${v}`} s={fs} anchor="start" hi={v === 50 ? Math.max(glowOn(A, 'seventy1', 1.4, 0.4), glowOn(A, 'looks1', 2, 0.2)) : 0} check={v === 50 ? A.p('seventy1', 0.3, 0.4) : 0} /></g>
      })}
    </g>
  )
}
// b2: ten times less at every step (dots: 100 → 10 → 1)
function SignalTens({ A, P, G, fs, y }) {
  const dx = P ? 344 : 712, pt = P ? 8.2 : 9.2, R = P ? 3 : 3.1, rows = 5, cols = 20, ry = P ? 8 : 7.6
  const at = (i) => [dx + (i % cols) * pt, y(50) + (Math.floor(i / cols) - 2) * ry]
  const ten = smooth(A, 'sixty2', 0.8), one = smooth(A, 'seventy2', 0.8)
  const n100 = A.p('sixty2', 0.5, -1.5, lin)
  const bx = P ? 246 : 606, hun = A.p('hundred2', 0.3)
  const brk = (v0, v1, k, d = 0) => {
    const o = A.p(k, 0.35, d), m = (y(v0) + y(v1)) / 2
    return o > 0.001 && (P
      ? <g key={k} opacity={o}><Brace x={274} y0={y(v0) + 3} y1={y(v1) - 3} p={o} d={7} /><TLine x={280} y={m + 7} text="÷ 10" s={19} w={800} /></g>
      : <g key={k} opacity={o}><Brace x={bx} y0={y(v0) + 3} y1={y(v1) - 3} p={o} /><TLine x={bx + 12} y={m + 7} text="÷ 10" s={fs} w={800} /></g>)
  }
  return (
    <g>
      <GlyphAt kind="dish" x={P ? 420 : 760} y={P ? 236 : 226} s={P ? 1.3 : 1.5} o={io(A, 'antennas2', 'pow2', 0.35, 0.4, 0, 1.2)} />
      <TLine x={P ? 340 : 690} y={P ? 296 : 286} text="10 dB = 10 ×" s={P ? 20 : 22} w={800} p={tpc(A, 'pow2', '10 dB = 10 ×', -0.8, 16)} hi={glowOn(A, 'pow2', 1.8)} />
      {brk(50, 60, 'steps2', 0.2)}
      {brk(60, 70, 'seventy2', 0.1)}
      {n100 > 0.001 && Array.from({ length: rows * cols }, (_, i) => (i / 100 < n100 ? <circle key={i} cx={at(i)[0]} cy={at(i)[1]} r={R} fill={LIGHT} /> : null))}
      {ten > 0.001 && Array.from({ length: 10 }, (_, i) => { const e = lerpP(at(80 + i), [dx + i * pt, y(60)], ten); return <circle key={i} cx={e[0]} cy={e[1]} r={R + 0.8} fill={LIGHT} /> })}
      {one > 0.001 && (() => { const e = lerpP([dx, y(60)], [dx, y(70)], one); return <circle cx={e[0]} cy={e[1]} r={R + 1.6} fill={LIGHT} /> })()}
      {hun > 0.001 && (P
        ? <g opacity={hun}><path d={`M 502 ${y(50) + 24} L 502 ${y(70)} L 490 ${y(70)}`} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" /><TLine x={412} y={y(70) + 8} text="÷ 100" s={20} w={800} hi={hun} /></g>
        : <g opacity={hun}><Brace x={322} y0={y(50)} y1={y(70)} side={-1} /><TLine x={308} y={y(60) + 7} text="÷ 100" s={22} w={800} anchor="end" hi={hun} /></g>)}
    </g>
  )
}
// b3: what's good enough
function SignalGood({ A, P, G, fs, y }) {
  const nx = G.nx + 14
  const lead = (v, ly, k, warn) => { const o = A.p(k, 0.35); return o > 0.001 && <path d={`M ${G.x1 + 3} ${y(v)} L ${nx - 7} ${ly - 7}`} stroke={warn ? WARN : SEC} strokeWidth="2.2" opacity={o} fill="none" /> }
  const L = P ? { exc: 350, call: 440, web: 480, un: 538 } : { exc: 330, call: 394, web: 432, un: 472 }
  const ex = A.p('excellent3', 0.5), dr = A.p('sixtyseven3', 0.6), wk = A.p('eighty3', 0.5), learn = A.p('learn3', 0.25)
  return (
    <g>
      {ex > 0.001 && <rect x={G.x0 + 4} y={y(30)} width={(G.x1 - G.x0 - 8) * ex} height={y(50) - y(30)} rx="4" fill={HEAT} opacity="0.55" />}
      <TLine x={nx} y={L.exc} text="excellent" s={fs} w={800} p={tpc(A, 'excellent3', 'excellent')} hi={glowOn(A, 'excellent3', 1.6)} />
      {wk > 0.001 && <rect x={G.x0 + 4} y={y(80)} width={(G.x1 - G.x0 - 8) * wk} height={y(90) - y(80)} rx="4" fill={WARN} opacity="0.28" />}
      {lead(67, L.call, 'sixtyseven3')}{lead(70, L.web, 'web3')}{lead(83, L.un, 'eighty3', true)}
      {dr > 0.001 && <g>{learn > 0.001 && <line x1={G.x0 + 2} y1={y(67)} x2={G.x1 - 2} y2={y(67)} stroke={WARN} strokeWidth="15" strokeLinecap="round" opacity={0.5 * learn} />}<line x1={G.x0 + 2} y1={y(67)} x2={mix(G.x0 + 2, G.x1 - 2, dr)} y2={y(67)} stroke={PRI} strokeWidth="5" strokeLinecap="round" /></g>}
      <TLine x={nx} y={L.call} text="−67 · calls" s={fs} w={800} p={tpc(A, 'sixtyseven3', '−67 · calls')} hi={Math.max(glowOn(A, 'sixtyseven3', 1.4), learn)} />
      <GlyphAt kind="deskphone" x={nx + (P ? 152 : 160)} y={L.call - 8} s={0.95} o={A.p('voice3', 0.35, -0.2)} hi={glowOn(A, 'voice3', 2)} />
      <TLine x={nx} y={L.web} text="−70 · web, email" s={fs} w={700} p={tpc(A, 'web3', '−70 · web, email', -0.6)} />
      <TLine x={nx} y={L.un} text="unreliable" s={fs} w={800} p={tpc(A, 'eighty3', 'unreliable', 0.2)} hi={glowOn(A, 'eighty3', 2.2, 0.4)} />
    </g>
  )
}
// b4: the gap over the noise
// how far the gap has closed, 0 (25 dB) … 1 (under 14 dB: its number no longer fits between the two lines)
const noiseAt = A => mix(90, 70, smooth(A, 'noisy4', 1.6, 0.1))
const gapShut = A => clamp((21 - (noiseAt(A) - 65)) / 7)
function SignalNoise({ A, P, G, fs, y, t }) {
  const nz = A.p('noise4', 0.5), up = smooth(A, 'noisy4', 1.6, 0.1)
  const sig = 65, nv = noiseAt(A)
  const sO = A.p('above4', 0.45, -0.3), brO = A.p('signaltonoise4', 0.4)
  const gap = Math.round(nv - sig), warn = up > 0.6
  const jit = i => (A.reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t * (5 + (i % 4)) + i * 2.1))
  const over = gapShut(A), bx = G.x0 + mix(P ? 62 : 74, 20, over), cl = A.since('count4'), clP = Number.isFinite(cl) ? clamp(cl / 2.4) : 0
  const pX = G.x1 + (P ? 12 : 14)
  const ys = y(sig), yn = y(nv)
  const nPill = Math.max(yn, ys + 38), gy = (ys + yn) / 2, dbX = G.x0 - (P ? 14 : 56), dbO = A.p('twentyfive4', 0.3, -0.1)
  const db = { text: `${gap} dB`, s: fs, hi: Math.max(glowOn(A, 'twentyfive4', 1.8), up > 0.95 ? 1 : 0), tone: warn ? 'warn' : undefined }
  return (
    <g>
      {nz > 0.001 && (
        <g opacity={nz} data-obj="noise">
          <rect x={G.x0 + 4} y={yn} width={G.x1 - G.x0 - 8} height={Math.max(4, y(90) - yn + 8)} fill={up > 0.5 ? WARN : SEC} opacity="0.2" />
          <path d={dOf(Array.from({ length: 23 }, (_, i) => [G.x0 + 4 + ((G.x1 - G.x0 - 8) * i) / 22, yn + 7 - 13 * jit(i) * (i % 2 ? 1 : 0.35)]))} fill="none" stroke={up > 0.5 ? WARN : SEC} strokeWidth="2.6" strokeLinejoin="round" />
        </g>
      )}
      {sO > 0.001 && <line x1={G.x0 + 2} y1={ys} x2={mix(G.x0 + 2, G.x1 - 2, sO)} y2={ys} stroke={PRI} strokeWidth={5.5 + 4 * glowOn(A, 'same4', 1.2)} strokeLinecap="round" />}
      {brO > 0.001 && <Brace x={bx} y0={mix(ys + 5, ys, over)} y1={mix(yn - 4, yn, over)} o={brO} side={-1} c={warn ? WARN : PRI} d={8} />}
      {clP > 0 && clP < 1 && <g><circle cx={bx} cy={mix(y(90), y(65), clP)} r="13" fill={LIGHT} opacity="0.3" /><circle cx={bx} cy={mix(y(90), y(65), clP)} r="6.5" fill={LIGHT} stroke={BG} strokeWidth="1.5" /></g>}
      {/* the gap's number: inside the gap, then beside it on a short leader once the gap is too small for it */}
      {dbO * (1 - over) > 0.001 && <Pill x={G.x0 + (P ? 76 : 88)} y={gy} {...db} anchor="start" o={dbO * (1 - over)} />}
      {dbO * over > 0.001 && <g opacity={over}><line x1={dbX} y1={gy} x2={bx} y2={gy} stroke={WARN} strokeWidth="2.8" strokeLinecap="round" /><Pill x={dbX} y={gy} {...db} anchor="end" o={dbO} /></g>}
      {P
        ? <g><TLine x={G.nx} y={374} text="signal-to-noise" s={fs} w={800} p={tpc(A, 'signaltonoise4', 'signal-to-noise', 0, 30)} /><TLine x={G.nx} y={400} text={A.on('snr4') ? 'ratio = SNR' : 'ratio'} s={fs} w={800} p={A.on('snr4') ? mix(5 / 11, 1, tpc(A, 'snr4', ' = SNR')) : A.p('signaltonoise4', 0.2, 0.5)} hi={glowOn(A, 'snr4', 1.6, 0.2)} /></g>
        : <TLine x={G.nx} y={334} text="signal-to-noise ratio = SNR" s={fs} w={800} p={A.on('snr4') ? mix(21 / 27, 1, tpc(A, 'snr4', ' = SNR')) : (21 / 27) * tpc(A, 'signaltonoise4', 'signal-to-noise ratio', 0, 32)} hi={glowOn(A, 'snr4', 1.6, 0.2)} />}
      <TLine x={G.nx} y={P ? 428 : 366} text="aim for 25 or more" s={fs} w={700} p={tpc(A, 'targ4', 'aim for 25 or more', -0.1, 20)} />
      <Pill x={pX} y={ys} text="−65" s={fs} anchor="start" o={A.p('sixtyfive4', 0.3)} />
      <Pill x={pX} y={nPill} text={`−${Math.round(nv)}`} s={fs} anchor="start" o={A.p('ninety4', 0.3)} tone={warn ? 'warn' : undefined} />
      <TLine x={pX + (P ? 72 : 78)} y={ys + 7} text="signal" s={fs} o={A.p('sixtyfive4', 0.3)} /><TLine x={pX + (P ? 72 : 78)} y={nPill + 7} text="noise" s={fs} o={A.p('ninety4', 0.3)} />
    </g>
  )
}
// b5 (exam pin): the scale lying down, in the free band
function SignalPin({ A, P, G, fs }) {
  const inn = A.p('#5', 0.4, 0.45), hy = G.hy
  const dv = track(A, 90, [['zero5', 40, 1.2, -0.3]])
  const minus = glowOn(A, 'neg5', 1.8), v67 = A.p('voice5', 0.35, -0.1)
  const mk = [[90, '−90'], [70, '−70'], [50, '−50'], [0, '0']]
  return (
    <g opacity={inn}>
      {mk.map(([v, s]) => <g key={v}>{v > 0 && <Glow x={G.hx(v) - 22 + (P && v === 90 ? 8 : 0)} y={hy + 17} w={44} h={24} k={minus} pad={2} />}<Txt x={G.hx(v) + (P && v === 90 ? 8 : 0)} y={hy + 36} s={fs} w={800}>{s}</Txt></g>)}
      <Txt x={P ? 512 : G.hx(0)} y={hy + 64} s={fs} w={700} fill={SEC} anchor={P ? 'end' : 'middle'}>dBm</Txt>
      <Arrow x1={G.hx(44)} y1={hy - 34} x2={G.hx(6)} y2={hy - 34} p={A.p('zero5', 0.9, -0.2)} w={4} />
      <TLine x={G.hx(25)} y={hy - 48} text="stronger" anchor="middle" s={fs} w={800} p={tpc(A, 'zero5', 'stronger', 0.2)} />
      <line x1={G.hx(67)} y1={hy - 15} x2={G.hx(67)} y2={hy + 13} stroke={PRI} strokeWidth="5" strokeLinecap="round" />
      <Pill x={G.hx(67)} y={hy - 34} text="−67" s={fs} hi={v67} />
      <GlyphAt kind="deskphone" x={G.hx(67)} y={hy - 74} s={1.1} o={v67} hi={glowOn(A, 'voice5', 2)} />
      {A.on('strength5') && <g><circle cx={G.hx(dv)} cy={hy} r="15" fill={LIGHT} opacity="0.35" /><circle cx={G.hx(dv)} cy={hy} r="8" fill={LIGHT} stroke={BG} strokeWidth="2" opacity={A.p('strength5', 0.3)} /></g>}
      {burstAt(A, 'voice5', G.hx(67), hy - 34, { r: 26 })}
    </g>
  )
}

// ====================================================================================================================
// 22 · surveys — Predict, listen, connect (`three-surveys`)
// ====================================================================================================================
// a small half-dial; v 0..1 = the needle
function Meter({ x, y, v = 0.5, o = 1, w = 21 }) {
  if (!(o > 0.001)) return null
  const a = Math.PI * (1 - clamp(v)), r = w
  return <g opacity={o} data-obj="meter"><path d={`M ${x - r} ${y} A ${r} ${r} 0 0 1 ${x + r} ${y}`} fill="none" stroke={SEC} strokeWidth="4" strokeLinecap="round" /><line x1={x} y1={y} x2={x + Math.cos(a) * (r - 6)} y2={y - Math.sin(a) * (r - 6)} stroke={PRI} strokeWidth="3" strokeLinecap="round" /><circle cx={x} cy={y} r="3.4" fill={PRI} /></g>
}
// a metal shelf from above, w wide
const Shelf = ({ x, y, w = 60, h = 18, o = 1, hi = 0 }) => (o > 0.001 ? <g opacity={o} data-obj="shelf"><Glow x={x - w / 2} y={y - h / 2} w={w} h={h} k={hi} pad={4} /><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="2" fill={SURF} stroke={PRI} strokeWidth="2.6" />{[1, 2, 3].map(i => <line key={i} x1={x - w / 2 + (w * i) / 4} y1={y - h / 2} x2={x - w / 2 + (w * i) / 4} y2={y + h / 2} stroke={PRI} strokeWidth="2" />)}</g> : null)

// k 0..1: the cards move up to where the plan was, clear of the exam card (b4)
const surveyCards = (P, k = 0) => (P ? [0, 1, 2].map(i => [28, mix(320 + 104 * i, 78 + 72 * i, k), 484, mix(96, 62, k)]) : [0, 1, 2].map(i => [60 + 285 * i, mix(366, 92, k), 270, 130]))
function SurveyCard({ P, box, title, titleP = 0, tag, tagO = 0, lines = [], hi = 0, o = 1, children }) {
  const [x, y, w, h] = box, fs = P ? 19 : 20, solid = titleP > 0.02
  return (
    <g opacity={o} data-obj="survey card">
      <Glow x={x} y={y} w={w} h={h} k={hi} rx={12} />
      <rect x={x} y={y} width={w} height={h} rx="12" fill={SURF} stroke={solid ? PRI : SEC} strokeWidth="2.4" strokeDasharray={solid ? undefined : '8 7'} />
      <TLine x={x + 18} y={y + (P ? 38 : 40)} text={title} s={P ? 21 : 23} w={800} p={titleP} />
      <Txt x={x + w - 20} y={y + (P ? 37 : 39)} s={fs} w={700} anchor="end" o={tagO}>{tag}</Txt>
      {lines.map((l, i) => <TLine key={i} x={x + 18} y={y + (P ? 74 : 78) + i * 30} text={l.text} s={fs} w={600} o={l.o ?? 1} p={l.p} />)}
      {children}
    </g>
  )
}
const WALK = P => (P ? { a: 48, in: [338, 200], out: 438, j: 196, j2: 360 } : { a: 92, in: [592, 206], out: 765, j: 336, j2: 640 })
const doorX = q => q.x0 + (q.x1 - q.x0) * 0.24
// how far along a list of points: [x, y] at the fraction f
const onPath = (pts, f) => { const q = partialPts(pts, clamp(f)); return q[q.length - 1] }
function Surveys({ A, P }) {
  const b = A.b, t = clock(A), G = fpGeo(P, 0), up = b === 4 ? smooth(A, '#4', 0.8, 0.1) : 0, C = surveyCards(P, up), fs = P ? 19 : 20
  const py = P ? 281 : 311, ay = G.aps[0][1]
  // ---- who walks where: b2 along the corridor, in at 218's door and out again; b3 from the middle access point to the next
  const e = WALK(P), dx = doorX(G.rooms[218])
  const go = [[e.a, py], [dx, py], [dx, e.in[1] + 12], e.in], back = [e.in, [dx, e.in[1] + 12], [dx, py], [e.out, py]]
  const s1 = since(A, 'walk2'), s2 = since(A, 'weak2'), inAt = Math.max(2, s1 - s2 - 0.2), leave = 1.1
  const fGo = b === 2 ? clamp((s1 - 0.2) / inAt) : 0, fBack = b === 2 ? clamp((s2 - leave) / 3.4) : 0
  const at2 = fBack > 0 ? onPath(back, fBack) : onPath(go, fGo)
  // the link changes over halfway, where the next access point gets closer
  const w1 = since(A, 'throughput3'), w2 = since(A, 'survives3'), half = (G.aps[1][0] + G.aps[2][0]) / 2 + 4
  const wx = b === 3 ? (w2 > 0 ? mix(half, e.j2, clamp(w2 / 3.4)) : mix(e.j, half, clamp(w1 / Math.max(1, w1 - w2)))) : e.a
  const wo = b === 2 ? A.p('walk2', 0.35, -0.3) : b === 3 ? A.p('#3', 0.4) : b === 4 ? 1 : 0
  const weak = b === 2 ? A.p('weak2', 0.35) : 0
  // ---- the access points
  const drop = i => A.p('points1', 0.5, i * 0.45)
  const solid = b >= 2 ? A.p('#2', 0.4, 0.3) : 0
  const co = b === 3 ? A.p('next3', 0.4) : 0
  const aps = [0, 1, 2].map(i => {
    const o = b === 0 ? 0 : b === 1 ? drop(i) : 1, dy = b === 1 ? (1 - drop(i)) * -26 : 0
    return { o, ghost: b < 2 || (b === 2 && solid < 0.5) ? 1 : 0, at: [G.aps[i][0], ay + dy], hi: Math.max(b === 2 ? glowOn(A, '#2', 1.2, 0.3) : 0, b === 3 && i === 2 ? co * (1 - A.p('passive3', 0.3, -0.2)) : 0, b === 3 && i === 1 ? glowOn(A, 'joins3', 1.6) : 0) }
  })
  // ---- the software's map (b1): a pale wash grows out of the planned places; the room behind the wrong wall is in doubt
  const wash = b === 1 ? 0.62 : b === 2 ? 0.62 * (1 - A.p('#2', 0.4)) : 0
  const shade = wash > 0.001 ? { o: wash, spread: b === 1 ? smooth(A, 'where1', 2.2, -0.1) : 1, rooms: SHADE_PRE } : undefined
  const wrong = b === 1 ? A.p('wrong1', 0.35) : 0
  // ---- the cards
  const TAGS = [['predicts', 'before0'], ['listens', 'listens0'], ['connects', 'connects0']], PINS = ['pred4', 'pass4', 'act4']
  const tags = i => (b === 0 ? A.p(TAGS[i][1], 0.3, -0.1) : 1)
  const pinned = i => (b === 4 ? A.p(PINS[i], 0.3, -0.1) * (i < 2 ? 1 - A.p(PINS[i + 1], 0.3, -0.1) : 1) : 0)
  const all = b === 0 ? glowOn(A, 'three0', 1.6) : 0
  const cardHi = i => Math.max(all, b === 0 ? glowOn(A, TAGS[i][1], 0.9) : 0, pinned(i))
  const cur = b === 0 ? -1 : b - 1
  // «Passive tells you … Active tells you»: the glow moves with the two names
  const g2 = b === 3 ? io(A, 'passive3', 'active3b', 0.25, 0.2, -0.05, -0.1) : 0, g3 = b === 3 ? A.p('active3b', 0.25, -0.05) * mix(0.75, 1, A.p('works3', 0.3)) : 0
  const co1 = i => (b === 4 ? 1 : cur < 0 || i >= cur ? 1 : i === 1 ? Math.max(0.62, g2) : 0.62)
  const line = P ? 1 - clamp(up * 2) : 1 // on phones the raised cards keep only their names
  const T3 = ['throughput', 'latency', 'loss'], K3 = ['throughput3', 'lat3', 'loss3'], xs = P ? [46, 184, 282] : [644, 760, 838]
  const c3 = C[2], kp = i => (b === 3 ? A.p(K3[i], 0.3) : 1)
  const frame = b === 1 ? A.p('software1', 0.6, -0.1) : b === 2 ? 1 - A.p('#2', 0.4) : 0
  const plan = <PlanFront A={A} P={P} G={G} b={b} t={t} fs={fs} />
  const titleO = b === 0 ? 1 : b === 1 ? 1 - A.p('#1', 0.4) : 0
  return (
    <g>
      {titleO > 0.001 && <TLine x={P ? 28 : 62} y={P ? 88 : 82} text="wireless survey = site survey" s={P ? 20 : 21} w={800} o={titleO} p={b === 0 ? tpc(A, 'site0', 'wireless survey = site survey', -0.9) : 1} />}
      {up < 0.6 && (
        <g opacity={1 - clamp(up / 0.6)}>
          {/* a laptop round the plan: this survey is software */}
          {frame > 0.001 && (
            <g opacity={frame} transform={`translate(0 ${(1 - frame) * 16})`} data-obj="laptop frame">
              <rect x={P ? 13 : 46} y={P ? 89 : 84} width={P ? 514 : 868} height={P ? 218 : 258} rx="12" fill="none" stroke={SEC} strokeWidth="7" />
              <path d={P ? 'M 4 311 L 536 311' : 'M 24 349 L 936 349'} stroke={SEC} strokeWidth="8" strokeLinecap="round" />
            </g>
          )}
          {b === 0 && 1 - A.p('predicts0', 0.5) > 0.001 && <rect x={G.box[0]} y={G.box[1]} width={G.box[2] - G.box[0]} height={G.box[3] - G.box[1]} fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="8 8" opacity={0.6 * (1 - A.p('predicts0', 0.5))} />}
          <FloorPlan P={P} p={b === 0 ? A.p('predicts0', 1.4) : 1} inner={b === 0 ? smooth(A, 'real0', 1.2) : 1} hi={b === 0 ? glowOn(A, 'plan0', 1.6) : 0} aps={aps} shade={shade} rooms={{ 215: { warn: wrong }, 218: { warn: weak } }}>
            {plan}
            {b === 2 && <PassiveWalk A={A} P={P} G={G} at={at2} go={partialPts(go, fGo)} back={fBack > 0 ? partialPts(back.slice(2), clamp((fBack * pathLen(back) - pathLen(back.slice(0, 3))) / pathLen(back.slice(2)))) : null} weak={weak} o={wo} y={py} ay={ay} t={t} />}
            {b > 2 && <ActiveWalk A={A} P={P} x={b === 3 ? wx : e.j2} o={wo} y={py} a1={[G.aps[1][0], ay]} a2={[G.aps[2][0], ay]} t={t} />}
          </FloorPlan>
        </g>
      )}
      <SurveyCard P={P} box={C[0]} title="predictive" titleP={b === 0 ? 0 : tpc(A, 'predictive1', 'predictive', 0, 14)} tag={TAGS[0][0]} tagO={tags(0)} hi={cardHi(0)} o={co1(0)} lines={[{ text: 'nothing measured yet', o: line, p: b === 0 ? 0 : tpc(A, 'measured1', 'nothing measured yet', -1.2) }]} />
      <SurveyCard P={P} box={C[1]} title="passive" titleP={b < 2 ? 0 : tpc(A, 'passive2', 'passive', 0, 14)} tag={TAGS[1][0]} tagO={tags(1)} hi={Math.max(cardHi(1), g2)} o={co1(1)} lines={P ? [{ text: 'strength · noise · channel', o: line, p: b < 2 ? 0 : tpc(A, 'chan2', 'strength · noise · channel', -2.4, 9) }] : [{ text: 'strength · noise', p: b < 2 ? 0 : tpc(A, 'chan2', 'strength · noise', -2.4, 9) }, { text: 'channel', p: b < 2 ? 0 : tpc(A, 'chan2', 'channel', -0.3) }]} />
      <SurveyCard P={P} box={C[2]} title="active" titleP={b < 3 ? 0 : tpc(A, 'active3', 'active', 0, 14)} tag={TAGS[2][0]} tagO={tags(2)} hi={Math.max(cardHi(2), g3)}>
        {b > 2 && line > 0.001 && (
          <g opacity={line}>
            {T3.map((w, i) => {
              const v = [0.78, 0.24, 0.1][i] * (b === 3 ? A.p(K3[i], 0.8, 0.2) : 1) + (A.reduced ? 0 : 0.05 * Math.sin(t * (2.2 + i) + i))
              return (
                <g key={w}>
                  <TLine x={xs[i]} y={c3[1] + (P ? 74 : 78)} text={w} s={19} w={600} p={b === 3 ? tpc(A, K3[i], w) : 1} />
                  {P ? null : <Meter x={xs[i] + textW(w, 19) / 2} y={c3[1] + 116} v={v} o={kp(i)} />}
                </g>
              )
            })}
            {P && [1, 2].map(i => <circle key={i} cx={xs[i] - 14} cy={c3[1] + 68} r="2.6" fill={SEC} opacity={kp(i)} />)}
          </g>
        )}
      </SurveyCard>
      <BinderTracker P={P} fill={[1, 1, 1, 1, 1, 0]} teaching={5} pPillO={0} />
    </g>
  )
}
const pathLen = pts => pts.slice(1).reduce((v, q, i) => v + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0)
// b0 what gets in the way; b1 what the walls are made of
function PlanFront({ A, P, G, b, t, fs }) {
  if (b === 0) {
    const R = G.rooms[216], x = R.cx, y0 = P ? 284 : 312, y1 = P ? 144 : 146, sy = P ? 206 : 212, my = P ? 170 : 176
    const o = io(A, 'walls0', 'three0', 0.4, 0.5, -0.5), sh = A.p('shelves0', 0.35, -0.1), pe = A.p('people0', 0.35, -0.1), wa = A.p('walls0', 0.4)
    const q = y => (y0 - y) / (y0 - y1)
    const k = u => { let v = 1; if (u > q(G.roomY[1])) v *= mix(1, 0.62, wa); if (u > q(sy)) v *= mix(1, 0.45, sh); if (u > q(my)) v *= mix(1, 0.3, pe); return v }
    return o > 0.001 && (
      <g opacity={o}>
        <Glow x={R.x0} y={G.roomY[1] - 3} w={R.x1 - R.x0} h={6} k={glowOn(A, 'walls0', 1.2)} pad={5} />
        <Waves a={[x, y0 - 8]} b={[x, y1]} t={t} reduced={A.reduced} n={6} h={P ? 19 : 30} k={k} speed={0.34} w={3.4} />
        <circle cx={x} cy={y0} r="8" fill={HEAT} stroke={PRI} strokeWidth="2.4" />
        <Shelf x={x} y={sy} w={P ? 40 : 66} h={P ? 14 : 18} o={sh} hi={glowOn(A, 'shelves0', 1.2)} />
        <Person x={x} y={my} s={P ? 0.95 : 1.15} o={pe} hi={glowOn(A, 'people0', 1.4)} />
      </g>
    )
  }
  if (b !== 1) return null
  const w1 = G.rooms[216].x0, w2 = G.rooms[220].x0, ty = P ? 196 : 206
  const m = A.p('made1', 0.35, -0.3), m2 = A.p('made1', 0.35, 0.3), q = A.p('wrong1', 0.35)
  return (
    <g>
      <Glow x={w1 - 2} y={G.roomY[0]} w={4} h={G.roomY[1] - G.roomY[0]} k={Math.max(glowOn(A, 'made1', 1.6, -0.3), q)} pad={4} rx={3} />
      <OnPill x={w1} y={ty} text={q > 0.5 ? 'drywall ?' : 'drywall'} s={19} w={700} o={m} stroke={q > 0.5 ? WARN : undefined} hi={q} />
      <OnPill x={G.rooms[215].cx} y={P ? 164 : 170} text="?" s={P ? 21 : 23} w={800} o={q} stroke={WARN} />
      {!P && <Glow x={w2 - 2} y={G.roomY[0]} w={4} h={G.roomY[1] - G.roomY[0]} k={glowOn(A, 'made1', 1.6, 0.3)} pad={4} rx={3} />}
      {!P && <OnPill x={w2} y={ty} text="glass" s={19} w={700} o={m2} />}
    </g>
  )
}
// b2: a walk that only listens: along the corridor, into 218, and back out to what sits in 220
function PassiveWalk({ A, P, G, at, go, back, weak, o, y, ay, t }) {
  if (!(o > 0.001)) return null
  const [x, wy] = at, r8 = G.rooms[218]
  const hears = A.p('hears2', 0.4), inf = A.p('interference2', 0.35), rog = A.p('rogue2', 0.35)
  const dots = (pts, k) => pts && pathLen(pts) > 6 && <path key={k} d={dOf(pts.map(q => [q[0], q[1] + 6]))} fill="none" stroke={PRI} strokeWidth="5" strokeDasharray="0.1 11" strokeLinecap="round" strokeLinejoin="round" />
  const bars = [[197, 3], [385, 3], [492, 2]]
  const fl = A.reduced ? 1 : 0.55 + 0.45 * Math.sin(t * 13)
  const [r0x, r0y] = [G.rooms[220].cx, P ? 176 : 186], inside = clamp((y - wy) / 60)
  return (
    <g opacity={o}>
      <g opacity={1 - 0.5 * inf}>{dots(go, 'go')}{dots(back, 'back')}</g>
      {!P && bars.map(([bx, n]) => <Bars4 key={bx} x={bx} y={ay} n={n} s={0.78} o={hears * clamp((x - bx + 10) / 20) * (bx > 300 ? 1 - inf : 1)} />)}
      <Bars4 x={r8.cx} y={P ? 158 : 162} n={1} s={P ? 0.8 : 1} warn={1} o={weak} />
      {G.aps.map(([ax], i) => { const d = Math.hypot(ax - x, ay - wy), k = clamp(1.5 - d / (P ? 130 : 230)) * A.p('listens2', 0.3) * (1 - 0.65 * inside); return k > 0.02 && d > (P ? 40 : 56) ? <Waves key={i} a={[ax, ay + 8]} b={[x, wy - 6]} t={t} reduced={A.reduced} o={k * (1 - inf)} n={4} h={P ? 10 : 13} k={q => mix(0.8, 0.8 - 0.55 * q, inside)} w={2.8} speed={0.5} start={P ? 0.25 : 0.22} /> : null })}
      {inf > 0.001 && [1, 2].map(i => { const a = G.aps[i][0], z = G.aps[3 - i][0], s = Math.sign(z - a), u = P ? 24 : 32; return <Waves key={i} a={[a + s * u, ay]} b={[z - s * u, ay]} t={t} reduced={A.reduced} o={inf * (i === 1 ? fl : 1.45 - fl)} n={P ? 6 : 8} h={P ? 11 : 13} k={() => 0.9} c={WARN} w={3} speed={0.2} /> })}
      {inf > 0.001 && [1, 2].map(i => <OnPill key={i} x={G.aps[i][0]} y={P ? 220 : 240} text="ch 6" s={19} w={700} o={inf} stroke={WARN} />)}
      <Person x={x} y={wy} s={P ? 0.95 : 1.05} />
      <GlyphAt kind="ear" x={x + (P ? 24 : 28)} y={wy - (P ? 3 : 5)} s={P ? 0.7 : 0.8} o={A.p('listens2', 0.3) * (1 - A.p('listens2', 0.4, 2.2))} />
      {rog > 0.001 && (
        <g opacity={rog}>
          <Waves a={[r0x, r0y]} b={[r0x, r0y + (P ? 48 : 62)]} t={t} reduced={A.reduced} n={3} h={12} c={WARN} k={() => 0.8} start={0.35} speed={0.5} />
          <circle cx={r0x} cy={r0y} r={P ? 24 : 31} fill={WARN} opacity="0.25" />
          <Dev type="ap" x={r0x} y={r0y} s={P ? 0.5 : 0.62} />
          <OnPill x={r0x + (P ? 17 : 28)} y={r0y - (P ? 12 : 14)} text="?" s={19} w={800} stroke={WARN} />
        </g>
      )}
    </g>
  )
}
// b3: a walk that uses the network: the link hops from one access point to the next
function ActiveWalk({ A, P, x, o, y, a1, a2, t }) {
  if (!(o > 0.001)) return null
  const last = A.b === 4, j = last ? 1 : A.p('joins3', 0.4), hop = last ? 1 : A.p('survives3', 0.3), to = hop > 0.5 ? a2 : a1, lk = hop > 0.5 ? hop * 2 - 1 : 1 - hop * 2
  const h = [x, y - 8], d = Math.hypot(to[0] - x, to[1] - y) || 1, u = (P ? 26 : 32) / d
  const s = lerpP(to, h, Math.min(0.5, u))
  return (
    <g opacity={o}>
      {j > 0.001 && <line x1={s[0]} y1={s[1]} x2={h[0]} y2={h[1]} stroke={OK} strokeWidth="4" strokeLinecap="round" opacity={j * lk} />}
      {j > 0.001 && [0, 1].map(i => { const f = ((A.reduced ? 0.4 : t * 0.9) + i * 0.5) % 1, e = lerpP(s, h, i ? 1 - f : f); return <circle key={i} cx={e[0]} cy={e[1]} r="5.5" fill={PRI} stroke={BG} strokeWidth="1.5" opacity={j * lk} /> })}
      <Person x={x} y={y} s={P ? 0.95 : 1.05} hi={last ? 0 : glowOn(A, 'survives3', 1.4)} />
      {!last && burstAt(A, 'survives3', x, y - 8, { r: 24, color: OK })}
    </g>
  )
}

// ====================================================================================================================
// 23 · heatmap — Room 218 (`heat-map-218`)
// ====================================================================================================================
// where AP3 stands after the move: 4 m along the corridor, in either form (big: 90 / 52 units = 3 m; near: 220 / 176)
const apMoved = (P, k) => (P ? lerpP([331, 247], [96, 335], k) : lerpP([580, 272], [237, 340], k))
const roomPin = P => (P ? [112, 180] : [260, 180])

// signal's scale, lying down: 0 at the right end, −90 at the left
function FlatScale({ P, o = 1, p = 1, dot, dotO = 0, hi67 = 0, phone = 0, ok = 0 }) {
  if (!(o > 0.001)) return null
  const x0 = P ? 60 : 200, x1 = P ? 480 : 760, y = P ? 500 : 462, X = v => x1 - ((x1 - x0) * v) / 90, fs = P ? 19 : 20
  return (
    <g opacity={o} data-obj="signal scale">
      <line x1={x0} y1={y} x2={mix(x0, x1, p)} y2={y} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />
      {[90, 80, 70, 60, 50, 40, 30, 20, 10, 0].map(v => X(v) <= mix(x0, x1, p) + 1 && <line key={v} x1={X(v)} y1={y - 8} x2={X(v)} y2={y + 8} stroke={SEC} strokeWidth="2.4" />)}
      {[[90, '−90'], [0, '0']].map(([v, s]) => X(v) <= mix(x0, x1, p) + 1 && <Txt key={v} x={X(v)} y={y + 34} s={fs} w={700} fill={SEC}>{s}</Txt>)}
      {p > 0.5 && (
        <g opacity={clamp(p * 2 - 1)}>
          <line x1={X(67)} y1={y - 16} x2={X(67)} y2={y + 12} stroke={PRI} strokeWidth="5" strokeLinecap="round" />
          <Pill x={X(67) - (P ? 26 : 22)} y={y - 34} text="−67" s={fs} hi={hi67} />
          <GlyphAt kind="deskphone" x={X(67) - (P ? 82 : 82)} y={y - 34} s={1} o={phone} hi={hi67 * 0.8} />
        </g>
      )}
      {dotO > 0.001 && <g opacity={dotO}><circle cx={X(dot)} cy={y} r="14" fill={LIGHT} opacity="0.35" /><circle cx={X(dot)} cy={y} r="7.5" fill={LIGHT} stroke={BG} strokeWidth="2" /><Pill x={X(dot) + (P ? 12 : 10)} y={y + 28} text="−64" s={fs} tone={ok > 0.5 ? 'ok' : undefined} /></g>}
    </g>
  )
}
function HeatMap({ A, P }) {
  const b = A.b, t = clock(A), fs = P ? 19 : 20
  const at = b === 0 ? smooth(A, 'patch0', 1) : b < 3 ? 1 : b === 3 ? 1 - smooth(A, '#3', 0.9) : 0
  const G = fpGeo(P, at), pin = roomPin(P)
  const fixed = b > 2 ? 1 : b === 2 ? A.p('again2', 0.8) : 0
  const moved = b > 2 ? 1 : b === 2 ? smooth(A, 'move2', 2.2) : 0
  const lead = b === 0 ? 0 : b === 1 ? A.p('lead1', 0.5, -0.15) : 1
  const ap3 = b < 2 ? G.aps[2] : lerpP(G.aps[2], apMoved(P, at), moved)
  // the building's changes (b4)
  const cw = b === 4 ? A.p('wall4', 0.4, -0.1) : 0, cs = b === 4 ? A.p('shelves4', 0.4, -0.1) : 0, cj = b === 4 ? A.p('job4', 0.4, -0.1) : 0
  const rooms = {
    218: { hi: b === 0 ? glowOn(A, 'twoeighteen0', 2) : 0, warn: (b === 0 ? A.p('twoeighteen0', 0.3) : 1) * (1 - fixed) },
    214: { name: cj > 0.5 ? 'lab' : '214', hi: b === 4 ? glowOn(A, 'job4', 2) : 0 },
  }
  // the predicted map is strong everywhere; the passive survey finds 218 on «patch»
  const found = b === 0 ? A.p('patch0', 0.6, -0.1) : 1, base = shadeMix(fixed, found)
  const shade = {
    spread: b === 0 ? smooth(A, 'heat0', 2.8) : 1,
    rooms: { ...base, 218: { s: mix(base[218].s, 0.06, found * (1 - fixed)), h: found * (1 - fixed) } },
  }
  // the plan becomes a page (b3) and comes back (b4)
  const pg = b === 3 ? A.p('binder3', 0.35, -0.35) : b === 4 ? 1 - A.p('chg4', 0.4, 0.1) : 0
  const g3 = b === 0 ? glowOn(A, 'three0', 1.7) : 0
  const aps = [{}, {}, { at: ap3 }]
  const walkO = b === 0 ? io(A, 'passive0', 'patch0', 0.3, 0.35) : b === 3 ? io(A, 'active3', 'binder3', 0.35, 0.3, 0, -0.4) : 0
  const wx = b === 0 ? mix(P ? 50 : 96, P ? 200 : 330, clamp(since(A, 'passive0') / 2.4)) : mix(P ? 44 : 88, P ? 492 : 868, clamp((since(A, 'active3') - 0.4) / 8.4))
  const planO = 1 - pg
  const lane = b === 4 ? A.p('tod4', 0.4, -0.1) : 0
  return (
    <g>
      {planO > 0.001 && (
        <FloorPlan P={P} at={at} o={planO} rooms={rooms} aps={aps} shade={shade} lead={lead} walker={walkO > 0.001 ? { x: wx, o: walkO, s: P ? 0.95 : 1.05, trail: b === 0 ? undefined : undefined } : undefined}>
          {b === 0 && G.aps.map(([ax, ay], i) => <Halo key={i} x={ax} y={ay} k={g3} s={P ? 0.5 : 0.62} />)}
          {b === 0 && <HeatOpen A={A} P={P} G={G} fs={fs} at={at} />}
          {b === 1 && <HeatWhy A={A} P={P} fs={fs} t={t} pin={pin} ap={ap3} />}
          {b === 2 && <HeatMove A={A} P={P} t={t} pin={pin} ap={ap3} moved={moved} fs={fs} />}
          {b === 3 && walkO > 0.001 && <CallWave x={wx} y={P ? 281 : 311} t={t} reduced={A.reduced} o={walkO} P={P} k={A.p('clear3', 0.4, -0.3)} />}
          {b === 4 && <Changes A={A} P={P} G={G} cw={cw} cs={cs} />}
        </FloorPlan>
      )}
      {b === 0 && <Legend A={A} P={P} o={A.p('strong0', 0.4) * clamp(1 - at * 2)} />}
      {b === 0 && <TagLeft x={G.box[0]} y={P ? 88 : 84} text="floor 2" o={A.p('flr0', 0.3, -0.1)} hi={glowOn(A, 'flr0', 1.4)} />}
      {(b === 1 || b === 2) && <TagLeft x={G.box[0]} y={P ? 88 : 84} text="floor 2" o={1} />}
      {b === 3 && <Keep A={A} P={P} pg={pg} fs={fs} />}
      {b === 4 && pg > 0.001 && <Compare P={P} o={pg} fs={fs} ring={1} />}
      {b === 4 && (
        <g>
          {lane > 0.001 && <Binder P={P} form="lane" x={P ? 270 : 480} y={P ? 420 : 420} o={lane} pages={Array.from({ length: 6 }, (_, i) => ({ p: A.p('tod4', 0.3, i * 0.12), hi: i === 5 ? glowOn(A, 'tod4', 2, 0.7) : 0 }))} />}
          <OnPill x={(G.box[0] + G.box[2]) / 2} y={P ? 344 : 364} text="out of date" s={P ? 22 : 24} w={800} o={A.p('true4', 0.3)} stroke={WARN} pad={14} />
        </g>
      )}
      <BinderTracker P={P} fill={[1, 1, 1, 1, 1, b === 4 ? A.p('tod4', 0.6) : 0]} teaching={5} pPillO={b === 4 ? glowOn(A, 'tod4', 2.5) : 0} pulse={[0, 0, 0, 0, 0, b === 4 ? glowOn(A, 'tod4', 1.6) : 0]} />
    </g>
  )
}
// a ring round an access point: an amber fill would turn green over the blue shading
const Halo = ({ x, y, k, s = 1 }) => (k > 0.001 ? <rect x={x - 45 * s} y={y - 33 * s} width={90 * s} height={66 * s} rx="10" fill="none" stroke={WARN} strokeWidth="5" opacity={clamp(k)} /> : null)
const TagLeft = ({ x, y, text, o = 1, hi = 0 }) => <OnPill x={x} y={y} text={text} s={19} w={700} anchor="start" o={o} hi={hi} />
function Legend({ P, o }) {
  const id = 'lg' + useId().replace(/[^a-zA-Z0-9]/g, '')
  if (!(o > 0.001)) return null
  const x = P ? 36 : 60, y = P ? 340 : 372, w = P ? 200 : 240
  return (
    <g opacity={o} data-obj="legend">
      <defs><pattern id={`${id}h`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke={HEAT} strokeWidth="2.8" /></pattern></defs>
      <Txt x={x} y={y} s={P ? 19 : 20} w={700} anchor="start">strong</Txt>
      {[0.95, 0.7, 0.45, 0.25].map((k, i) => <rect key={i} x={x + 74 + i * 36} y={y - 17} width="36" height="22" fill={HEAT} opacity={0.75 * k} />)}
      <rect x={x + 74 + 144} y={y - 17} width="36" height="22" fill={`url(#${id}h)`} />
      <rect x={x + 74} y={y - 17} width="180" height="22" fill="none" stroke={PRI} strokeWidth="2" />
      <Txt x={x + 74 + 192} y={y} s={P ? 19 : 20} w={700} anchor="start">weak</Txt>
    </g>
  )
}
// b0: the cursor touches three spots; then room 218's number
function HeatOpen({ A, P, G, fs, at }) {
  const s = since(A, 'spot0') + 0.5, on = io(A, 'spot0', 'flr0', 0.25, 0.4, -0.5)
  const pts = P ? [[102, 190], [206, 190], [438, 190]] : [[195, 200], [375, 200], [765, 200]]
  const i = Math.min(2, Math.max(0, Math.floor(s / 1.1))), f = clamp((s - i * 1.1) / 0.5), from = pts[Math.max(0, i - 1)], c = lerpP(i ? from : pts[0], pts[i], easeInOut(f)), tap = clamp((s - i * 1.1 - 0.5) / 0.5)
  return (
    <g>
      {on > 0.001 && at < 0.1 && <g opacity={on}><circle cx={c[0]} cy={c[1]} r={14 + 12 * tap} fill="none" stroke={PRI} strokeWidth="3" opacity={tap > 0 ? 1 - 0.8 * tap : 0.9} /><circle cx={c[0]} cy={c[1]} r="13" fill="none" stroke={PRI} strokeWidth="3" /><path d={`M ${c[0] - 20} ${c[1]} L ${c[0] - 6} ${c[1]} M ${c[0] + 6} ${c[1]} L ${c[0] + 20} ${c[1]} M ${c[0]} ${c[1] - 20} L ${c[0]} ${c[1] - 6} M ${c[0]} ${c[1] + 6} L ${c[0]} ${c[1] + 20}`} stroke={PRI} strokeWidth="2.6" /></g>}
      <Pill x={roomPin(P)[0]} y={roomPin(P)[1]} text="−78 dBm" s={P ? 20 : 22} o={A.p('seventyeight0', 0.2, -0.05)} tone="warn" />
    </g>
  )
}
// AP3's signal toward the middle of 218, from beside room 219: it stops at the lead in 219's corridor wall. big 0..1 = more power
function StoppedWaves({ P, from, t, reduced, o, big = 0 }) {
  const id = 'sw' + useId().replace(/[^a-zA-Z0-9]/g, ''), wall = P ? 266 : 276, end = P ? [148, 206] : [300, 206]
  const door = (from[1] - wall) / (from[1] - end[1])
  if (!(o > 0.001)) return null
  return (
    <g>
      <defs><clipPath id={id}><rect x={P ? 24 : 150} y={wall} width={P ? 492 : 660} height="130" /></clipPath></defs>
      <g clipPath={`url(#${id})`}><Waves a={from} b={end} t={t} reduced={reduced} o={o} n={mix(9, 12, big) | 0} h={mix(P ? 22 : 26, P ? 32 : 40, big)} k={q => 1 - clamp((q - door) / 0.07)} speed={0.3} w={mix(3.8, 6.5, big)} start={0.14} /></g>
    </g>
  )
}
// where that signal meets the lead
const LeadHit = ({ P, k }) => <Glow x={P ? 208 : 384} y={P ? 254 : 264} w={P ? 70 : 96} h={12} k={k} pad={3} />
// the X-ray room's own words, from b1 on
function XrayRoom({ P, o = 1, wo = o, lead = 0, hi = 0 }) {
  const cx = P ? 288 : 480
  return (
    <g>
      <g opacity={o}>{hi > 0.001 && <circle cx={cx} cy={172} r="31" fill="none" stroke={WARN} strokeWidth="4" opacity={hi} />}<StoryGlyph kind="xray" x={cx} y={172} s={P ? 1.1 : 1.25} c={PRI} /></g>
      <OnPill x={cx} y={P ? 220 : 226} text="X-ray room" s={P ? 19 : 20} w={700} o={wo} />
      <OnPill x={P ? 200 : 370} y={P ? 146 : 158} text="lead" s={P ? 19 : 20} w={800} o={lead} />
    </g>
  )
}
// b1: why it's weak
function HeatWhy({ A, P, fs, t, pin, ap }) {
  const bl = A.p('blocks1', 0.4, -0.4)
  const wx = P ? 200 : 370, st = A.p('steps1', 1.4, -0.3, lin), sx1 = P ? 312 : 506, sx0 = P ? 70 : 212, n = P ? 8 : 9
  const lapX = P ? 420 : 660, lapY = P ? 474 : 462, so = A.p('software1', 0.35, -0.1), td = A.p('told1', 0.35)
  return (
    <g>
      <Glow x={wx - 4} y={P ? 104 : 100} w={8} h={P ? 152 : 166} k={glowOn(A, 'wall1', 2.6)} pad={6} />
      <XrayRoom P={P} o={A.p('xray1', 0.35)} wo={A.p('xray1', 0.35, 0.2)} lead={A.p('lead1', 0.35)} hi={glowOn(A, 'xray1', 1.6)} />
      <StoppedWaves P={P} from={[ap[0], ap[1]]} t={t} reduced={A.reduced} o={bl} />
      <LeadHit P={P} k={glowOn(A, 'blocks1', 2.2, 0.3)} />
      <Bars4 x={pin[0]} y={P ? 226 : 228} n={1} s={P ? 0.9 : 1.1} warn={1} o={A.p('thr1', 0.3)} />
      <Dev type="ap" x={ap[0]} y={ap[1]} s={P ? 0.72 : 0.9} />
      <Halo x={ap[0]} y={ap[1]} k={glowOn(A, 'closest1', 1.8)} s={P ? 0.72 : 0.9} />
      {st > 0.001 && Array.from({ length: n }, (_, i) => (i / n < st ? <ellipse key={i} cx={mix(sx1, sx0, i / (n - 1))} cy={(P ? 377 : 376) + (i % 2 ? 6 : -4)} rx="6.5" ry="3.6" fill={PRI} opacity={1 - 0.6 * A.p('software1', 0.5)} /> : null))}
      <Pill x={pin[0]} y={pin[1]} text="−78 dBm" s={P ? 20 : 22} tone="warn" hi={glowOn(A, 'thr1', 1.8, 0.3)} />
      <TLine x={P ? 36 : 150} y={P ? 440 : 440} text="leaves out: why" s={P ? 20 : 21} w={800} p={tpc(A, 'where1', 'leaves out: why')} hi={glowOn(A, 'where1', 1.6, 0.5)} />
      {so > 0.001 && (
        <g opacity={so} data-obj="software">
          <rect x={lapX - 66} y={lapY - 42} width="132" height="76" rx="7" fill={SURF} stroke={PRI} strokeWidth="3" />
          <path d={`M ${lapX - 84} ${lapY + 40} L ${lapX + 84} ${lapY + 40}`} stroke={PRI} strokeWidth="6" strokeLinecap="round" />
          <rect x={lapX - 52} y={lapY - 28} width="104" height="30" fill="none" stroke={SEC} strokeWidth="2" /><rect x={lapX - 52} y={lapY + 2} width="104" height="20" fill="none" stroke={SEC} strokeWidth="2" />
          <line x1={lapX + 18} y1={lapY - 28} x2={lapX + 18} y2={lapY + 2} stroke={SEC} strokeWidth="2" />
          <line x1={lapX - 16} y1={lapY - 28} x2={lapX - 16} y2={lapY + 2} stroke={td > 0.01 ? WARN : PRI} strokeWidth="2.4" />
          <circle cx={lapX - 16} cy={lapY - 13} r="17" fill="none" stroke={WARN} strokeWidth="2.6" opacity={td} />
          {P ? <OnPill x={lapX - 96} y={lapY + 8} text={td > 0.01 ? 'lead ?' : '?'} s={19} w={800} anchor="end" stroke={WARN} /> : <OnPill x={lapX + 98} y={lapY + 4} text={td > 0.01 ? 'lead ?' : '?'} s={fs} w={800} anchor="start" stroke={WARN} />}
        </g>
      )}
    </g>
  )
}
// b2: more power doesn't help; moving four metres does
function HeatMove({ A, P, t, pin, ap, moved, fs }) {
  const pw = A.p('power2', 0.6), st = A.p('still2', 0.35), gone = 1 - A.p('move2', 0.4)
  const up = P ? [108, 214] : [252, 210]
  const mi = Math.max(A.p('misses2', 0.4, -0.5), 0.35 * A.p('four2', 0.5, 0.7)), four = A.p('four2', 0.6, -0.2), new64 = A.p('sixtyfour2', 0.25)
  const again = io(A, 'again2', 'enough2', 0.35, 0.4, -0.2), left = 1 - A.p('#2', 0.4)
  const x0 = P ? 96 : 237, x1 = P ? 330 : 530, ty = P ? 380 : 378
  const sc = A.p('enough2', 0.8, -0.1), dot = mix(P ? 40 : 40, 64, smooth(A, 'closer2', 0.9))
  const pX = P ? 378 : 582
  return (
    <g>
      {left > 0.001 && <TLine x={P ? 36 : 150} y={440} text="leaves out: why" s={P ? 20 : 21} w={800} o={left} />}
      <XrayRoom P={P} lead={1} />
      <StoppedWaves P={P} from={[ap[0], ap[1]]} t={t} reduced={A.reduced} o={gone} big={pw} />
      <Bars4 x={pin[0]} y={P ? 226 : 228} n={1} s={P ? 0.9 : 1.1} warn={1} o={1 - A.p('four2', 0.4, 0.3)} />
      <LeadHit P={P} k={st * gone} />
      {pw * gone > 0.001 && <g opacity={gone}><OnPill x={pX} y={(P ? 335 : 340) + 7} text="more power" s={P ? 19 : 20} w={800} anchor="start" o={pw} stroke={SEC} /><XBadge x={pX + (P ? 128 : 140)} y={(P ? 335 : 340) - 16} s={0.72} o={st} tone="neutral" /></g>}
      {four > 0.001 && (
        <g opacity={1 - 0.45 * A.p('enough2', 0.5)} data-obj="tape">
          <path d={`M ${x1} ${ty} L ${mix(x1, x0, four)} ${ty} M ${x1} ${ty - 8} L ${x1} ${ty + 8} M ${mix(x1, x0, four)} ${ty - 8} L ${mix(x1, x0, four)} ${ty + 8}`} stroke={PRI} strokeWidth="2.8" strokeLinecap="round" fill="none" />
          {Array.from({ length: 5 }, (_, i) => i > 0 && i < 4 && <line key={i} x1={mix(x1, x0, i / 4)} y1={ty - 5} x2={mix(x1, x0, i / 4)} y2={ty + 5} stroke={PRI} strokeWidth="2" opacity={four > i / 4 ? 1 : 0} />)}
          <OnPill x={(x0 + x1) / 2} y={ty + 7} text="4 m" s={fs} w={800} o={A.p('four2', 0.3)} />
        </g>
      )}
      {mi > 0.001 && <Waves a={[ap[0], ap[1]]} b={up} t={t} reduced={A.reduced} o={mi} n={5} h={P ? 32 : 40} k={q => 1 - 0.35 * q} speed={0.42} w={4} start={0.24} />}
      <Dev type="ap" x={ap[0]} y={ap[1]} s={P ? 0.72 : 0.9} />
      <Halo x={ap[0]} y={ap[1]} k={glowOn(A, 'move2', 1.4)} s={P ? 0.72 : 0.9} />
      <Person x={P ? 48 : 184} y={P ? 226 : 232} s={P ? 1.05 : 1.25} o={again} />
      {new64 < 0.999 && <Pill x={pin[0]} y={pin[1]} text="−78 dBm" s={P ? 20 : 22} tone="warn" o={(1 - new64) * (1 - 0.6 * A.p('again2', 0.4))} />}
      <Pill x={pin[0]} y={pin[1]} text="−64 dBm" s={P ? 20 : 22} o={new64} hi={glowOn(A, 'sixtyfour2', 1.6)} />
      {burstAt(A, 'sixtyfour2', pin[0], pin[1], { r: 34 })}
      <OkDot x={P ? 182 : 338} y={P ? 180 : 180} r={P ? 12 : 16} o={A.p('yes2', 0.2)} />
      {burstAt(A, 'yes2', P ? 182 : 338, 180, { r: 26, color: OK })}
      <FlatScale P={P} o={clamp(sc * 3)} p={sc} phone={A.p('enough2', 0.3, 0.7)} dot={dot} dotO={A.p('closer2', 0.3)} hi67={glowOn(A, 'sixtyseven2', 3)} ok={A.p('yes2', 0.2)} />
    </g>
  )
}
// b3: the call stays clear while they walk
function CallWave({ x, y, t, reduced, o, P, k }) {
  const L = P ? 60 : 96, right = x < (P ? 400 : 740), x0 = right ? x + 20 : x - 20 - L, ph = reduced ? 0 : t * 7
  return (
    <g opacity={o} data-obj="call">
      <GlyphAt kind="phone" x={x + (right ? -20 : 20)} y={y - 2} s={P ? 0.6 : 0.7} />
      <path d={dOf(Array.from({ length: 33 }, (_, i) => { const f = i / 32; return [x0 + L * f, y - 1 + 8 * Math.sin(f * Math.PI * 6 - ph) * Math.sin(Math.PI * f)] }))} fill="none" stroke={k > 0.5 ? OK : PRI} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  )
}
// b3: into the binder: the baseline
function Keep({ A, P, pg, fs }) {
  if (!(pg > 0.001)) return null
  const G = fpGeo(P, 0), [x0, y0, x1, y1] = G.box, B = P ? [230, 300] : [500, 290]
  const sh = smooth(A, 'binder3', 0.9, -0.1), cmp = A.p('meas3', 0.4, -0.5), rest = 1 - cmp
  const w = mix(x1 - x0, P ? 250 : 320, sh), h = mix(y1 - y0, P ? 130 : 150, sh)
  const cx = mix((x0 + x1) / 2, B[0] + (P ? 84 : 120), sh), cy = mix((y0 + y1) / 2, B[1] + 6, sh)
  const bo = A.p('binder3', 0.4, 0.05), be = A.p('bett3', 0.3), base = A.p('baseline3', 0.3)
  const px = P ? 110 : 150, py = P ? 530 : 400
  return (
    <g>
      {rest > 0.001 && (
        <g opacity={rest}>
          <PlanPage P={P} x={cx} y={cy} w={w} h={h} o={pg} page={clamp(sh * 3)} />
          <Binder P={P} x={B[0]} y={B[1]} w={P ? 140 : 160} h={P ? 170 : 190} o={bo} pages={Array.from({ length: 6 }, () => ({ p: 1 }))} hi={glowOn(A, 'baseline3', 1.6)} />
          <OnPill x={B[0] + (P ? 144 : 200)} y={B[1] - (P ? 53 : 63)} text="baseline" s={fs} w={800} o={base} stroke={PRI} />
          {be > 0.001 && (
            <g opacity={be}>
              <Person x={px} y={py} s={2} />
              <path d={`M ${px + 34} ${py - 96} h 132 q 12 0 12 12 v 20 q 0 12 -12 12 h -94 L ${px + 30} ${py - 34} L ${px + 46} ${py - 52} h -12 q -12 0 -12 -12 v -20 q 0 -12 12 -12 Z`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
              <Txt x={px + 100} y={py - 67} s={fs} w={700}>it was better</Txt>
            </g>
          )}
        </g>
      )}
      <Compare P={P} o={cmp} fs={fs} now={smooth(A, 'meas3', 1.1, 0.1)} ring={A.p('compare3', 0.25, -0.1)} />
    </g>
  )
}
// last year's map and today's: room 220 got weaker (b4's metal shelves stand there), and «compare» rings it on both
function Compare({ P, o, fs, now = 1, ring = 0 }) {
  if (!(o > 0.001)) return null
  const S = P ? [[270, 220], [270, 460]] : [[258, 290], [702, 290]], w = P ? 468 : 412, h = P ? 172 : 158
  return <g opacity={o}>{[['last year', 0], ['now', 1]].map(([tx, i]) => <g key={tx}><Txt x={S[i][0]} y={S[i][1] - h / 2 - 14} s={fs + 2} w={800}>{tx}</Txt><PlanPage P={P} x={S[i][0]} y={S[i][1]} w={w} h={h} spread={i ? now : 1} weak={i ? 220 : undefined} ring={ring} ringRoom={220} /></g>)}</g>
}
// b4: three changes to the building
function Changes({ A, P, G, cw, cs }) {
  const r6 = G.rooms[216], r0 = G.rooms[220], ym = P ? 178 : 190
  return (
    <g>
      {cw > 0.001 && <g><Glow x={r6.x0 + 5} y={ym - 4} w={r6.x1 - r6.x0 - 10} h={8} k={glowOn(A, 'wall4', 2)} /><line x1={r6.x0} y1={ym} x2={mix(r6.x0, r6.x1, cw)} y2={ym} stroke={WARN} strokeWidth="8" /></g>}
      {cs > 0.001 && [0, 1].map(i => <Shelf key={i} x={r0.cx} y={(P ? 164 : 170) + i * (P ? 32 : 40)} w={P ? 38 : 64} h={P ? 14 : 18} o={cs} hi={glowOn(A, 'shelves4', 2)} />)}
    </g>
  )
}

// ====================================================================================================================
// 24 · final — The same night, with the binder (`night-binder`)
// ====================================================================================================================
const LAMP = LIGHT
const clockText = m => { const r = Math.round(m); return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}` }
const pk = (A, k, dur = 1.2, delay = 0) => { const s = A.since(k) - delay; return Number.isFinite(s) && !A.reduced ? bump(s, dur) : 0 }
const Bolt = ({ x, y0, y1, o = 1 }) => (o > 0.001 ? <path d={`M ${x + 14} ${y0} L ${x - 12} ${mix(y0, y1, 0.52)} L ${x + 5} ${mix(y0, y1, 0.52)} L ${x - 8} ${y1} L ${x + 22} ${mix(y0, y1, 0.4)} L ${x + 5} ${mix(y0, y1, 0.4)} L ${x + 26} ${y0} Z`} fill={LAMP} stroke={BG} strokeWidth="2" strokeLinejoin="round" opacity={o} data-obj="lightning" /> : null)
// one page in the lower lane: its icon, its name, one fact. kids = what stands beside it
function LanePage({ P, kind, title, fact, factP = 1, o = 1, hi = 0, ok = 0, dy = 0 }) {
  if (!(o > 0.001)) return null
  const x = P ? 28 : 270, y = (P ? 528 : 440) + dy, w = P ? 484 : 420, h = 70
  return (
    <g opacity={o} data-obj="binder page">
      <Glow x={x} y={y} w={w} h={h} k={hi} rx={10} />
      <rect x={x} y={y} width={w} height={h} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <DocIcon kind={kind} x={x + 40} y={y + 35} s={1.1} />
      <Txt x={x + 78} y={y + 29} s={P ? 19 : 20} w={700} anchor="start" fill={SEC}>{title}</Txt>
      <Txt x={x + 78} y={y + 57} s={P ? 21 : 22} w={800} anchor="start">{typ(fact, factP)}</Txt>
      <OkDot x={x + w - 28} y={y + 35} r={14} o={ok} />
    </g>
  )
}
// the lane's pages, each from its cue until the next one's: [cue, kind, title, fact, factCue, extra]
const NIGHT_PAGES = {
  1: [['physical1', 'physical', 'physical diagram', '2nd floor: IDF-2'], ['rack1', 'rack', 'rack diagram', 'U5', 'five1'], ['layer1', 'layers', 'layer 1', 'Gi0/1 – fiber – Gi0/2', 'gig1'], ['answered1']],
  2: [['layer2', 'layers', 'layer 2', 'trunk carries 10, 20, 50', 'ten2'], ['lose2']],
  3: [['inventory3', 'inventory', 'inventory', 'serial ▮▮▮▮▮▮'], ['contr3', 'inventory', 'inventory', 'next business day'], ['address3', 'ipam', 'IPAM', '.3 · IDF2SW'], ['third3']],
}
function LanePages({ A, P }) {
  const L = NIGHT_PAGES[A.b] || []
  return L.map((e, i) => {
    if (!e[1]) return null
    const nx = L[i + 1], same = nx && nx[2] === e[2], came = i && L[i - 1][2] === e[2]
    const o = (came ? A.p(e[0], 0.05) : A.p(e[0], 0.3)) * (1 - A.p(nx[0], same ? 0.05 : 0.2, same ? 0 : -0.15))
    const hi = e[0] === 'address3' ? A.p('guessing3', 0.3) : glowOn(A, e[0], came ? 1.2 : 0.7)
    return <LanePage key={e[0]} P={P} kind={e[1]} title={e[2]} fact={e[3]} factP={e[4] === 'ten2' ? mix(13 / 24, 1, tpc(A, 'ten2', '10, 20, 50', -0.1)) * A.p('layer2', 0.6, 0.2, lin) : e[4] === 'gig1' ? (5 * A.p('gig1', 0.5, 0, lin) + 8 * A.p('fib1', 0.35, 0, lin) + 8 * A.p('coresw1', 0.4, 0.5, lin)) / 21 : tpc(A, e[4] || e[0], e[3], e[4] ? 0 : 0.2)} o={o} hi={hi} dy={came ? 0 : (1 - A.p(e[0], 0.3)) * 10} ok={e[0] === 'layer2' ? A.p('matches2', 0.3) : 0} />
  })
}
// the backbone's last stretch inside the MDF, as two thin lines into CoreSW's side: np-3-1d's LastCable at="face" (Part 2's `open`), plus
// p (0..1: it draws toward CoreSW) and hi
function LastCable({ G, p = 1, o = 1, hi = 0 }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const [mx, my] = G.bb[G.bb.length - 1], c = G.slots.core, ex = c.x + (c.x < 200 ? 36 : 42)
  const line = d => partialPts([[mx + d, my + 6], [mx + d, c.y + d], [ex, c.y + d]], clamp(p))
  return (
    <g opacity={o} data-obj="backbone cable">
      {hi > 0.001 && <path d={dOf(line(0))} fill="none" stroke={WARN} strokeWidth="18" strokeLinejoin="round" opacity={0.32 * clamp(hi)} />}
      {[4, -4].map(d => <path key={d} d={dOf(line(d))} fill="none" stroke={PRI} strokeWidth="1.8" strokeLinejoin="round" opacity="0.8" />)}
    </g>
  )
}
function NightBinder({ A, P }) {
  const b = A.b, G = hqGeo(P), t = clock(A), fs = P ? 19 : 20
  const street = G.person.street, closet = G.person.closet, lane = P ? [270, 583] : [480, 479]
  // ---- light
  const storm = b === 0 ? A.p('storm0', 0.12, 0.12) : 1
  const back = b === 5 ? A.p('lights5', 2.2, 0, lin) : 0
  const dark = b === 0 ? storm : b === 5 ? 0.5 * (1 - clamp(back * 2)) : b === 1 ? mix(1, 0.5, A.p('#1', 0.8)) : 0.5
  const lamps2 = Array.from({ length: 8 }, (_, i) => (b === 0 ? 1 - storm : b === 5 ? clamp(back * 9 - i) : 0))
  const day = b === 5 ? io(A, 'quiet5', 'thirtyeight5', 0.6, 0.35, -0.2, -0.4) : 0
  const dot = b === 0 ? A.p('storm0', 0.25, 0.3) : b === 5 ? 1 - clamp(back * 3) : 1
  const flash = Math.max(pk(A, 'storm0', 0.22), pk(A, 'storm0', 0.3, 0.34))
  // a true clock: at the door at quarter past two (as in the first telling), at the closet at 2:20, the backup checked at 2:30, done at 2:40
  const min = b === 0 ? 120 : b === 1 ? mix(120, 135, smooth(A, '#1', 0.9, 0.1)) : b === 2 ? 135 + 5 * smooth(A, '#2', 0.8, 0.5) + 10 * smooth(A, 'matches2', 0.9, 0.2) : b < 5 ? 150 : mix(150, 160, smooth(A, 'forty5', 0.9, -0.1))
  // ---- the closets: three doors, then the middle one has a name
  const named = b === 0 ? 0 : b === 1 ? A.p('storeroom1', 0.5) : 1, opened = b === 0 ? 0 : b === 1 ? A.p('storeroom1', 0.5, 0.9) : 1
  const gearO = b < 1 ? 0 : b === 1 ? A.p('five1', 0.35) : 1
  const whatIf = b === 3 ? A.p('dead3', 0.4) : b === 4 ? 1 - A.p('#4', 0.5) : 0
  const newSw = b === 3 ? A.p('same3', 0.6) : b === 4 ? 1 - A.p('#4', 0.4) : 0
  const ports = b === 2 ? A.p('matches2', 0.4, 0.2) : b > 2 ? 1 - whatIf : 0
  const swHi = b === 1 ? glowOn(A, 'five1', 2.2) : b === 2 ? glowOn(A, 'power2', 1.6) : 0
  // ---- the backbone (its light never went out)
  const bbP = b === 1 ? A.p('coresw1', 0.75, -0.1, lin) : b > 1 ? 1 : 0, lastP = b === 1 ? A.p('coresw1', 0.55, 0.65, lin) : b > 1 ? 1 : 0
  const bbO = b === 0 ? 0 : b === 1 ? A.p('coresw1', 0.2) : b === 2 ? 1 : 0.6
  const core = b === 1 ? A.p('coresw1', 0.35) : b > 1 ? 1 : 0, gi2 = b === 1 ? A.p('coresw1', 0.3, 1.1) : b > 1 ? 1 : 0
  const chips = b === 2 ? io(A, 'ten2', 'lose2', 0.3, 0.4) : 0
  // ---- the technician
  // up the first steps at the street door, then at the closet
  const climb = b === 1 ? A.p('stairs1', 0.4) : b === 2 ? 1 : 0, gone = b === 2 ? A.p('#2', 0.35, 0.1) : b > 2 ? 1 : 0
  const come = b === 2 ? smooth(A, '#2', 0.9, 0.5) : 1, there = gone > 0.999
  const small = b === 0 ? 0 : b === 1 ? A.p('physical1', 0.4, -0.2) : 1
  const foot = street[1] + (P ? 24 : 23), step = P ? 10 : 12
  const who = there ? [closet[0] + 40 * (1 - come), closet[1]] : [street[0] + (P ? 12 : 24) * climb, street[1] - 11 * climb]
  const R = stairPath(P, street)
  const person = { at: who, hi: b === 0 ? glowOn(A, 'technician0', 1.6) : b === 5 ? glowOn(A, 'gen5', 1.8) : 0, q: b === 0 ? A.p('never0', 0.3) : b === 1 ? 1 - A.p('answered1', 0.4) : 0, o: (there ? clamp(come * 4) : 1 - gone) * (1 - day) }
  const path = b === 1 ? A.p('storeroom1', 1.4, 0.6, lin) : 0
  const bar = G.idf.bars[1], bw = G.idf.barW, bh = G.idf.barH, bcx = G.idf.cx
  const wk = clamp((b === 2 ? A.p('power2', 0.3) : b > 2 ? 1 : 0) * (1 - whatIf))
  const boxH = P ? [28, 526, 262, 648] : [270, 436, 470, 516]
  return (
    <g>
      <HqNight
        P={P} t={A.t} reduced={A.reduced} day={day} floor2={dark * (1 - day)} idfDot={dot * (1 - day)} ntsO={1}
        lamps={{ f2: day > 0.5 ? 0.5 : lamps2, f1: 1 }}
        clock={clockText(min)} clockO={1 - clamp(day * 2.5)} clockHi={b === 0 ? glowOn(A, 'two0', 1.6) : b === 5 ? glowOn(A, 'forty5', 2.4) : 0}
        closets={1 - opened > 0.001 ? { o: 1 - opened, os: [1 - named, 1, 1 - named], hi: [0, b === 1 ? glowOn(A, 'storeroom1', 1.4) : 0, 0] } : undefined}
        idf={{ gear: [gearO, gearO * (1 - 0.72 * whatIf), gearO], gearHi: [0, swHi, 0], lights: ports, labelO: opened, hi: b === 1 ? glowOn(A, 'storeroom1', 2.2, 0.9) : 0 }}
        mdf={{ labelO: b === 0 ? 0 : 1 }}
        bb={{ o: bbO, p: bbP, lights: bbP > 0.98 ? 1 : 0, hi: b === 1 ? glowOn(A, 'coresw1', 2, 0.4) : 0, pulse: b === 2 ? A.p('matches2', 0.4, 0.3) : b > 2 ? 0.8 * (1 - whatIf) : 0 }}
        slots={{ core: { o: core, labelO: core, hi: b === 1 ? glowOn(A, 'coresw1', 2, 0.7) : 0 }, demarc: { o: b === 4 ? A.p('sla4', 0.3) : 0, labelO: P ? 0 : 1, hi: b === 4 ? glowOn(A, 'sla4', 2) : 0 } }}
        line={{ o: b === 4 ? A.p('sla4', 0.3) : 0, p: b === 4 ? A.p('sla4', 0.8) : 1 }}
        
        person={person}
      >
        {path > 0.001 && b === 1 && <path d={dOf(partialPts(R, path))} fill="none" stroke={PRI} strokeWidth="4.4" strokeDasharray="0.1 12" strokeLinecap="round" opacity={1 - A.p('layer1', 0.5)} />}
        {climb > 0.001 && gone < 0.999 && <path d={`M ${street[0] + 14} ${foot} ${[1, 2, 3].map(() => `v -9 h ${step}`).join(' ')} V ${foot} Z`} fill={SURF} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" opacity={climb * (1 - gone)} data-obj="stairs" />}
        {/* the switch itself: power on; then the what-if */}
        {wk > 0.001 && <g opacity={wk}><circle cx={bcx - bw / 2 + 8} cy={bar} r="8" fill={OK} opacity={0.35 * (b === 2 ? glowOn(A, 'power2', 2.4) : 0)} /><circle cx={bcx - bw / 2 + 8} cy={bar} r="4.6" fill={OK} stroke={BG} strokeWidth="1.4" /></g>}
        {whatIf > 0.001 && <rect x={bcx - bw / 2 - 5} y={bar - bh / 2 - 4} width={bw + 10} height={bh + 8} rx="5" fill="none" stroke={newSw > 0.5 ? PRI : WARN} strokeWidth="3" strokeDasharray="7 5" opacity={whatIf} />}
        {newSw > 0.001 && <OnPill x={P ? 392 : 580} y={P ? 196 : 172} text="10.61.10.3" s={fs} w={800} o={newSw} hi={b === 3 ? glowOn(A, 'same3', 1.8) : 0} />}
        {b === 1 && <OnPill x={P ? 206 : 376} y={P ? 254 : 246} text="Gi0/1" s={fs} w={800} anchor="end" o={A.p('gig1', 0.3)} hi={glowOn(A, 'gig1', 2)} />}
        {/* nobody moved a wall: only the wall lines light up */}
        {b === 4 && glowOn(A, 'mov4', 1.8) > 0.001 && <g stroke={WARN} strokeWidth="5" strokeLinecap="round" opacity={glowOn(A, 'mov4', 1.8)}>{[...new Set(G.rooms.flatMap(q => [q.x0, q.x1]).map(v => Math.round(v)))].map(v => <line key={v} x1={v} y1={G.roomY[0]} x2={v} y2={G.roomY[1]} />)}</g>}
        {/* the fiber goes on inside the MDF, into CoreSW's side; its port is named at that end */}
        <LastCable G={G} p={lastP} o={bbO} hi={b === 1 ? glowOn(A, 'coresw1', 2, 0.7) : 0} />
        <OnPill x={P ? 200 : 274} y={P ? 408 : 351} text="Gi0/2" s={fs} w={800} anchor="start" o={gi2} hi={b === 1 ? glowOn(A, 'coresw1', 2, 1.1) : 0} />
        {chips > 0.001 && <OnPill x={P ? 350 : 490} y={P ? 334 : 287} text="10 · 20 · 50" s={fs} w={800} o={chips} hi={glowOn(A, 'ten2', 2)} />}
        {b === 2 && A.p('matches2', 0.3) > 0.001 && <OkDot x={bcx + bw / 2 + 2} y={bar - bh / 2} r={11} o={A.p('matches2', 0.3) * (1 - A.p('lose2', 0.5))} />}
        {b === 4 && <OkDot x={G.line[0][0] + (P ? 16 : 20)} y={G.line[0][1] + (P ? 22 : -20)} r={13} o={A.p('sla4', 0.3, 0.6) * (1 - A.p('need4', 0.4, 0.1))} />}
        {b === 3 && <WaitCalendar x={P ? 438 : 742} y={P ? 256 : 194} o={A.p('waits3', 0.35)} />}
        {day > 0.001 && (
          <g opacity={day}>
            <Person x={closet[0]} y={closet[1]} s={P ? 1.35 : 1.3} />
            <DocIcon kind="rack" x={closet[0] + (P ? 48 : 56)} y={closet[1] - 8} s={P ? 1 : 1.1} />
            <StoryGlyph kind="pencil" x={closet[0] + (P ? 74 : 88) + (A.reduced ? 0 : 3 * Math.sin(t * 9))} y={closet[1] - 18} s={1.15} />
            <OnPill x={P ? 454 : 858} y={53} text="weeks ago" s={fs} w={800} o={clamp(day * 2.5 - 1.5)} />
          </g>
        )}
      </HqNight>
      {A.reduced ? <Bolt x={P ? 250 : 560} y0={30} y1={P ? 98 : 90} o={b === 0 ? A.p('storm0', 0.1) : 0} /> : b === 0 && (
        <g>
          <Bolt x={P ? 236 : 330} y0={28} y1={P ? 98 : 90} o={pk(A, 'storm0', 0.55)} />
          <Bolt x={P ? 330 : 640} y0={28} y1={P ? 98 : 90} o={pk(A, 'storm0', 0.6, 0.3)} />
          {flash > 0.001 && <rect x="0" y="0" width={P ? 540 : 960} height={P ? 675 : 540} fill={LAMP} opacity={0.2 * flash} />}
        </g>
      )}
      <TagPill x={40} y={46} text="headquarters" />
      {gone < 0.999 && <Binder P={P} x={who[0] + mix(P ? 50 : 52, P ? 31 - 10 * climb : 38, small)} y={who[1] - mix(6, 2, small)} w={mix(60, P ? 30 : 38, small)} h={mix(70, P ? 38 : 46, small)} o={1 - gone} pages={SIX} />}
      {/* the lower lane: one thing at a time */}
      <LanePages A={A} P={P} />
      <LaneRest A={A} P={P} lane={lane} fs={fs} boxH={boxH} />
    </g>
  )
}
const SIX = Array.from({ length: 6 }, () => ({ p: 1 }))
// the way to the storeroom: up at the left end of the building, then along floor 2's corridor (never through the riser: that's a cable shaft)
const stairPath = (P, a) => (P ? [[36, a[1] - 20], [36, 310], [272, 310], [272, 300]] : [[68, a[1] - 34], [68, 258], [450, 258], [450, 251]])
// b5: a switch moved up one unit, so its rack page is corrected by hand
function FixedPage({ A, P, o }) {
  if (!(o > 0.001)) return null
  const x = P ? 106 : 348, y = P ? 585 : 497, s = P ? 21 : 22, old = A.p('fixed5', 0.3, 0.15), neu = A.p('fixed5', 0.3, 0.5)
  const ux = x + textW('IDF2SW · ', s) * 1.06, nx = ux + textW('U4', s) * 1.1 + 16
  return (
    <g>
      <LanePage P={P} kind="rack" title="rack diagram" fact="IDF2SW ·" o={o} />
      <g opacity={o}>
        <TLine x={ux} y={y} text="U4" s={s} w={800} fill={SEC} halo={false} strike={old} />
        <TLine x={nx} y={y} text="U5" s={s} w={800} halo={false} o={neu} hi={neu} />
        <StoryGlyph kind="pencil" x={nx + textW('U5', s) + 32 + (A.reduced ? 0 : 3 * Math.sin(clock(A) * 9))} y={y - 12} s={1.15} />
      </g>
    </g>
  )
}
function WaitCalendar({ x, y, o }) {
  if (!(o > 0.001)) return null
  return <g opacity={o} data-obj="calendar"><rect x={x - 70} y={y - 34} width="140" height="74" rx="7" fill={SURF} stroke={PRI} strokeWidth="2.6" /><path d={`M ${x - 70} ${y - 19} h 140 M ${x - 38} ${y - 41} v 13 M ${x + 38} ${y - 41} v 13`} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" /><Txt x={x} y={y + 5} s={19} w={800}>next</Txt><Txt x={x} y={y + 29} s={19} w={800}>business day</Txt></g>
}
function LaneRest({ A, P, lane, fs, boxH }) {
  const b = A.b
  if (b === 0) return <Binder P={P} form="lane" x={lane[0]} y={lane[1]} o={A.p('binder0', 0.15, -0.05)} pages={SIX.map((q, i) => ({ p: A.p('binder0', 0.12, i * 0.02) }))} hi={A.p('binder0', 0.3)} />
  if (b === 1) {
    return (
      <g>
        <Binder P={P} form="lane" x={lane[0]} y={lane[1]} o={1 - A.p('physical1', 0.25, -0.2)} pages={SIX.map((q, i) => ({ p: 1, hi: i === 0 ? glowOn(A, 'physical1', 1, -0.7) : 0 }))} />
        <NightBoard P={P} form="single" cards={[{ p: A.p('answered1', 0.3), ans: 'IDF-2, U5', ansP: tpc(A, 'answered1', 'IDF-2, U5', 0.3), ok: A.p('answered1', 0.3, 0.8) }]} />
      </g>
    )
  }
  if (b === 2) {
    const [x0, y0, x1, y1] = boxH, w = x1 - x0, h = y1 - y0, bx = P ? 278 : 490, line = 'trunk 10,20,50'
    const o = io(A, 'missing2', 'layer2', 0.35, 0.2, -0.3, -0.15), cp = A.p('backup2', 0.35), fly = smooth(A, 'backup2', 0.8, 0.7), li = P ? 2 : 0
    const n = P ? 3 : 1, L = n === 3 ? ['', '', line] : [line], G3 = n === 3 ? [1, 1, 0] : [0]
    const ly = y0 + 34 + 28 * li + 24
    const lose = A.p('lose2', 0.3), nc = A.p('nxt2', 0.3)
    return (
      <g>
        {/* card 1 hands over */}
        <NightBoard P={P} form="single" o={1 - A.p('missing2', 0.25, -0.6)} cards={[{ p: 1, ans: 'IDF-2, U5', ansP: 1, ok: 1 }]} />
        {o > 0.001 && (
          <g opacity={o}>
            <ConfigCard P={P} x={x0} y={y0} w={w} h={h} name="now" lines={L} p={1} bars={G3} gap={n === 3 ? [0, 0, 1 - clamp(fly * 8 - 7)] : [1 - clamp(fly * 8 - 7)]} hi={glowOn(A, 'missing2', 1.6)} />
            {cp > 0.001 && <ConfigCard P={P} x={bx} y={y0} w={w} h={h} name="backup" lines={fly > 0.001 && fly < 0.92 ? [...L.slice(0, -1), ''] : L} p={1} bars={G3} o={cp} hi={glowOn(A, 'backup2', 1.4)} />}
            {fly > 0.001 && fly < 0.999 && <g><rect x={mix(bx, x0, fly) + 8} y={ly - 19} width={w - 16} height="26" rx="5" fill={SURF} stroke={PRI} strokeWidth="1.8" /><Txt x={mix(bx, x0, fly) + 16} y={ly} s={19} w={700} anchor="start" mono>{line}</Txt></g>}
            {A.on('right2') && <g opacity={A.p('right2', 0.3)}><circle cx={P ? 270 : 480} cy={P ? 587 : 476} r="19" fill={SURF} stroke={WARN} strokeWidth="3" /><Txt x={P ? 270 : 480} y={P ? 595 : 484} s={23} w={900}>?</Txt></g>}
          </g>
        )}
        <NightBoard P={P} form="single" cards={[{}, { p: lose, ans: 'backup', ansP: tpc(A, 'lose2', 'backup', 0.3), ok: A.p('lose2', 0.3, 0.7) }]} />
        <Pill x={P ? 270 : 606} y={P ? 632 : 474} text="why: next class" s={fs} anchor={P ? 'middle' : 'start'} o={nc} hi={nc} dash />
      </g>
    )
  }
  if (b === 3) {
    const c = io(A, 'call3', 'address3', 0.3, 0.3, 0, -0.2)
    return (
      <g>
        <NightBoard P={P} form="single" o={1 - A.p('inventory3', 0.25, -0.25)} cards={[{}, { p: 1, ans: 'backup', ansP: 1, ok: 1 }]} />
        <Pill x={P ? 270 : 606} y={P ? 632 : 474} text="why: next class" s={fs} anchor={P ? 'middle' : 'start'} o={1 - A.p('#3', 0.5, 0.3)} dash />
        <GlyphAt kind="deskphone" x={P ? 270 : 740} y={P ? 628 : 475} s={P ? 1.15 : 1.4} o={c} hi={glowOn(A, 'call3', 1.6)} />
        <NightBoard P={P} form="single" cards={[{}, {}, { p: A.p('third3', 0.2), ans: 'contract + serial', ansP: A.p('third3', 0.2), ok: A.p('third3', 0.2, 0.1) }]} />
      </g>
    )
  }
  if (b === 4) {
    const back = A.p('need4', 0.22)
    return (
      <g>
        <NightBoard P={P} form="single" o={1 - A.p('two4', 0.25, -0.2)} cards={[{}, {}, { p: 1, ans: 'contract + serial', ansP: 1, ok: 1 }]} />
        <Binder P={P} form="lane" x={lane[0]} y={lane[1]} o={A.p('two4', 0.35)} pages={SIX.map((q, i) => ({ p: 1, hi: i > 3 ? Math.max(glowOn(A, 'two4', 1.8), glowOn(A, i === 4 ? 'sla4' : 'survey4', 1.6)) : 0, out: i === 4 ? A.p('sla4', 0.4) * (1 - back) : i === 5 ? A.p('survey4', 0.4) * (1 - back) : 0 }))} />
      </g>
    )
  }
  const tO = io(A, 'writes5', 'chg5', 0.35, 0.3, -0.1, P ? 0.5 : 1.3), cO = io(A, 'chg5', 'gen5', 0.3, 0.35, P ? 0.65 : 0, -0.1)
  const nx = A.p('nxt5', 0.5, 0, lin), fix = io(A, 'fixed5', 'thirtyeight5', 0.3, 0.3, -0.35, -0.35)
  return (
    <g>
      <Binder P={P} form="lane" x={lane[0]} y={lane[1]} o={1 - A.p('writes5', 0.3, -0.5)} pages={SIX} />
      {tO > 0.001 && <Ticket P={P} o={tO} form="card" box={P ? [28, 526, 512, 632] : [434, 432, 900, 516]} keyW={P ? 90 : 72} no="TICKET" title="floor 2 down" rows={[{ k: 'wrong', v: 'settings missing', p: tpc(A, 'writes5', 'wrong settings missing', 0.1, 18) }, { k: 'did', v: 'restored the backup', p: tpc(A, 'did5', 'did restored the backup', -0.45, 32) }]} status="CLOSED · 40 min" statusP={A.p('did5', 0.25, 0.35)} />}
      <NightBoard P={P} form="single" at={P ? undefined : [200, 446]} o={cO} cards={[{}, {}, {}, { p: 1, next: nx, hi: Math.max(glowOn(A, 'chg5', 1.4), glowOn(A, 'nxt5', 1.4)) }]} />
      {/* weeks ago: the binder's four pages get written; one of them is corrected; then they're yours to make */}
      <Binder P={P} form="lane" x={lane[0]} y={lane[1]} o={A.p('quiet5', 0.4, 0.2) * (1 - fix)} pages={SIX.map((q, i) => ({ p: i < 4 && b === 5 ? A.p('wrote5', 0.3, i * 0.22 - 0.2) : 1, hi: i < 4 ? Math.max(0.85 * io(A, 'wrote5', 'fixed5', 0.4, 0.3, i * 0.22, -0.4), A.p('thirtyeight5', 0.3)) : 0, out: i === 0 ? io(A, 'fixed5', 'thirtyeight5', 0.35, 0.1, -0.75, -0.5) : 0 }))} label={P && A.on('thirtyeight5') ? 'Lab 38' : undefined} />
      <FixedPage A={A} P={P} o={fix} />
      {!P && <Pill x={712} y={479} text="Lab 38" s={22} anchor="start" o={A.p('thirtyeight5', 0.25)} hi={A.p('thirtyeight5', 0.3)} />}
    </g>
  )
}

registerAnims({ 'signal-ladder': Signal, 'three-surveys': Surveys, 'heat-map-218': HeatMap, 'night-binder': NightBinder })
