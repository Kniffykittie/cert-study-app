'use client'
// Chapter 2.4 Part 2 scenes, file d: open, rack, problems, types, size, runtime, blink, pdu (8).
// Source of truth: docs/video-plans/network-plus-2-4b.md (APPROVED v2.1), the scenes' said → shown tables and Phone lines,
// plus Part 1's shared sections (docs/video-plans/network-plus-2-4.md: Conventions, "Shared drawings — np-2-4.js"). Cue keys
// come from ch-2-4b-lesson.js.
// Scene components (registered at the bottom): blink-open, mdf-rack, ups-problems, ups-types, ups-size, ups-runtime,
// blink-again, pdu-grades.
// EXPORTED for np-2-4e / np-2-4f: CartHall, hallGeo, CartLane, Cart (watts = boxes, volts = boxes per cart, amps = carts);
// FacForm (the four questions: heat, final) with FAC_Q / FAC_GLOSS; MdfMap (the ground-floor network room).
// Colours: red only for a fault the narration names (devices off, the stopped packet, an overloaded UPS); amber = a what-if,
// a trap, a warming; neutral ✕ = the wrong choice or blocked by design. Dots = power arriving, always toward the equipment
// (B3); AC and DC are told apart by the wire's shape. A device behind a drawn, healthy UPS never goes dark (B7).
// Never scale text: labels ≥ 20 desktop / ≥ 19 phone units.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { Dev, Lt, StoryGlyph, pointAlong, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { Laptop, textW } from '@/components/guide/lessonAnims/np-1-8'
import { WlcBox } from '@/components/guide/lessonAnims/np-2-3e'
import { OnPill, RackElevation, rackGeo } from '@/components/guide/lessonAnims/np-2-4'

const { Txt, Burst, XBadge, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', OK = 'var(--success)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)', BORDER = 'var(--border)'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
const fsOf = P => (P ? 19 : 20)
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const bumpK = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => bumpK(A.since(key) - delay, dur)
// typing progress: 16 characters or fewer appear complete on their cue; a longer label types in at most 0.8 s
const tp = (A, key, text, delay = 0) => {
  const n = String(text || '').length
  if (n <= 16) return A.p(key, 0.01, delay) > 0 ? 1 : 0
  return A.p(key, n <= 30 ? Math.min(0.5, n / 48) : 0.8, delay, lin)
}
const fi = (A, key, dur = 0.4, delay = 0) => A.p(key, dur, delay)
const fo = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)
// opacity in on one cue, out on another
const io = (A, inKey, outKey, d = 0.35) => A.p(inKey, d) * (outKey ? 1 - A.p(outKey, d) : 1)
const clock = (t, reduced) => (reduced || !Number.isFinite(t) ? 0 : t)
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const polyLen = pts => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0)
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.03 * clamp(k), cx = x + w / 2, cy = y + h / 2, W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
const burst = (A, key, x, y, r = 22, color = PRI, up) => <Burst x={x} y={y} s={A.since(key)} r={r} color={color} reduced={A.reduced} up={up} />

// ---------- small local pieces ----------
// a text line with typing, a glow behind it and the background halo (Lt); anchor start | middle | end
function Line({ x, y, text, p = 1, o = 1, s = 19, w = 700, anchor = 'start', fill = PRI, hi = 0, halo = true, glowC = WARN }) {
  if (!(o > 0.001) || !text) return null
  const W = boldW(text, s) * (w >= 800 ? 1 : 0.92)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const shown = typ(text, p)
  return (
    <g opacity={o}>
      {glowR(x0 - 3, y - s * 0.95, W + 6, s * 1.25, hi, 6, glowC)}
      {halo ? <Lt x={x} y={y} s={s} w={w} anchor={anchor} fill={fill}>{shown}</Lt> : <Txt x={x} y={y} s={s} w={w} anchor={anchor} fill={fill}>{shown}</Txt>}
    </g>
  )
}
function QPill({ x, y, o = 1, s = 1, tone = WARN }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="question">
      <circle r="16" fill={SURF} stroke={tone} strokeWidth="2.6" />
      <text x="0" y="7" fontSize="20" fontWeight="900" textAnchor="middle" fill={PRI}>?</text>
    </g>
  )
}
function OkDisc({ x, y, o = 1, s = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="ok">
      <circle r="13" fill={OK} stroke={BG} strokeWidth="1.5" />
      <path d="M -6 0 L -1.5 5 L 6.5 -5" fill="none" stroke={BG} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// dots along a polyline = power (or a trickle) arriving; the count comes from the path's length, never from time
function Dots({ pts, o = 1, p = 1, t = 0, reduced, speed = 70, gap = 22, r = 3.6, c = PRI, hollow }) {
  if (!(o > 0.001) || !pts || pts.length < 2) return null
  const L = polyLen(pts), n = Math.min(80, Math.ceil(L / gap) + 1), off = reduced ? gap * 0.5 : (clock(t) * speed) % gap
  return (
    <g opacity={o} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const d = off + i * gap
        if (d > L * clamp(p) - 2) return null
        const a = clamp(d / 10) * clamp((L - d) / 10)
        if (a <= 0.02) return null
        const q = pointAlong(pts, d / L)
        return <circle key={i} cx={q[0].toFixed(1)} cy={q[1].toFixed(1)} r={r} fill={hollow ? SURF : c} stroke={hollow ? c : undefined} strokeWidth={hollow ? 1.8 : undefined} opacity={a} />
      })}
    </g>
  )
}
const Wire = ({ pts, o = 1, p = 1, w = 3, c = SEC, dash, hi = 0 }) => (o > 0.001 && p > 0.001 ? (
  <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {hi > 0.001 && <path d={dOf(partialPts(pts, p))} stroke={WARN} strokeWidth={w + 9} opacity={0.32 * clamp(hi)} />}
    <path d={dOf(partialPts(pts, p))} stroke={c} strokeWidth={w} strokeDasharray={dash ? '7 6' : undefined} />
  </g>
) : null)

// ====================================================================================================================
// CartHall (size, amps, volts): a hallway seen from the side. watts = boxes a minute, volts = boxes per cart, amps = carts
// ====================================================================================================================
// Cart({ x, y, u, per, n, o, hi, warn, boxHi }) — one cart: x = its centre, y = the FLOOR line it stands on, u = a box's side,
// per = how many boxes fit (sets its width), n = boxes on it now (may be fractional: the last one fades in; default per).
export const cartW = (per, u) => per * (u + 2) + 6
export function Cart({ x, y, u = 20, per = 3, n, o = 1, hi = 0, warn = 0, boxHi = 0 }) {
  if (!(o > 0.001)) return null
  const W = cartW(per, u), r = Math.max(2.2, u * 0.2), deck = Math.max(2.4, u * 0.18), yd = y - 2 * r - deck, k = dflt(n, per)
  const c = warn > 0.5 ? WARN : PRI, bx = i => x - W / 2 + 3 + i * (u + 2) + 1
  return (
    <g opacity={o} data-obj="cart">
      {glowR(x - W / 2, yd - u - 2, W, u + deck + 2 * r + 2, hi, 4, WARN, 3)}
      <path d={`M ${x - W / 2} ${yd + deck / 2} L ${x + W / 2} ${yd + deck / 2}`} stroke={c} strokeWidth={deck} />
      <path d={`M ${x - W / 2 + 1} ${yd} L ${x - W / 2 - Math.max(2, u * 0.16)} ${yd - u * 0.95}`} stroke={c} strokeWidth={Math.max(1.6, u * 0.1)} strokeLinecap="round" />
      {[x - W * 0.3, x + W * 0.3].map((wx, i) => <circle key={i} cx={wx} cy={y - r} r={r} fill={SURF} stroke={c} strokeWidth={Math.max(1.4, u * 0.1)} />)}
      {Array.from({ length: per }, (_, i) => <BoxIcon key={i} x={bx(i)} y={yd - u} u={u} o={clamp(k - i)} hi={boxHi} warn={warn} />)}
    </g>
  )
}
// one box: x, y = its top-left corner
function BoxIcon({ x, y, u, o = 1, hi = 0, warn = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={u} height={u} rx={Math.min(3, u * 0.14)} fill={tint(warn > 0.5 || hi > 0.5 ? WARN : SEC, warn > 0.5 || hi > 0.5 ? 40 : 26)} stroke={warn > 0.5 ? WARN : PRI} strokeWidth={u < 13 ? 1.4 : 2} />
      {u >= 10 && <path d={`M ${x + u * 0.5} ${y + 1} L ${x + u * 0.5} ${y + u * 0.36}`} stroke={warn > 0.5 ? WARN : PRI} strokeWidth={u < 13 ? 1.2 : 1.8} />}
    </g>
  )
}
// CartLane({ x, y, n, per, u, pitch, cols, rowH, o, p, hi, warn }) — n carts parked in a row (no hallway): x = the first
// cart's LEFT edge, y = the first row's floor line; cols (default n) starts a new row, rowH apart; p 0..1 rolls them in one by
// one. Volts b3's `pair`: desktop 20 × 3 at u 8, pitch 36 and 12 × 5 at u 8, pitch 60; phones u 11, pitch 46 / 76.
export function CartLane({ x, y, n, per, u = 9, pitch, cols, rowH, o = 1, p = 1, hi = 0, warn = 0 }) {
  if (!(o > 0.001)) return null
  const W = cartW(per, u), pt = pitch || W + 6, C = cols || n, RH = rowH || u * 2 + 10
  return (
    <g opacity={o} data-obj="carts">
      {Array.from({ length: n }, (_, i) => {
        const k = clamp(clamp(p) * (n + 2) - i)
        return <Cart key={i} x={x + W / 2 + (i % C) * pt - (1 - k) * 16} y={y + Math.floor(i / C) * RH} u={u} per={per} o={k} hi={hi} warn={warn} />
      })}
    </g>
  )
}
// hallGeo(P, box) → { x0, y0, x1, y1, floor (the carts' floor line), runX: [a, b] (where carts can stand), shelfX (the shelf's
// left edge), slots(n) → n cart centres, evenly spaced }. Default box: desktop [80, 130, 880, 330], phone [24, 110, 516, 330].
export function hallGeo(P, box) {
  const [x0, y0, x1, y1] = box || (P ? [24, 110, 516, 330] : [80, 130, 880, 330])
  const shelfW = P ? 78 : 96, runX = [x0 + (P ? 10 : 22), x1 - shelfW - (P ? 8 : 24)]
  return { x0, y0, x1, y1, floor: y1 - 14, shelfX: x1 - shelfW, shelfW, runX, slots: n => Array.from({ length: n }, (_, i) => mix(runX[0], runX[1], (i + 0.5) / n)) }
}
// CartHall({ P, box, o, p, u, per, n, roll, crowd, extra, carts, shelf, heat, door, hi, children }) — the hallway: floor, ceiling,
// a doorway at the left, a shelf at the far (right) end.
// - p 0..1 draws the hallway; u = a box's side (default 22 desktop / 15 phone; 17 / 9 for ten carts of three).
// - carts: n (default 0) carts of `per` (default 3) full boxes, evenly spaced, rolled in by roll 0..1 from the left; crowd 0..1 =
//   `extra` (default 4 desktop / 3 phone) more carts squeeze in between and all of them close up. OR pass carts: [{ x, n, per, o, hi, warn, dy }]
//   yourself (x = the centre; hallGeo(P, box).slots(n) gives the even spacing).
// - shelf { n (boxes on it, fractional ok; 0 = empty), rows = 4, cols = 3, o, hi } — or 0 / null for none.
// - heat 0..1 warms the floor (amber) with small heat waves; door 0..1 swings the door at the hall's start shut; hi glows the
//   whole hall. It draws no text: tags ("= the wire", "= the breaker") are the scene's.
export function CartHall({ P, box, o = 1, p = 1, u, per = 3, n = 0, roll = 1, crowd = 0, extra = P ? 3 : 4, carts, shelf = {}, heat = 0, door = 0, hi = 0, t = 0, reduced, children }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const g = hallGeo(P, box), { x0, y0, x1, y1, floor } = g, U = u || (P ? 15 : 22), w = x1 - x0
  const q = clamp(p), T = clock(t, reduced)
  let list = carts
  if (!list && n > 0) {
    const m = n + extra, a = g.slots(n), b = g.slots(m), step = Math.max(1, Math.floor(m / n))
    const own = new Set(a.map((_, i) => Math.min(m - 1, i * step)))
    const base = a.map((x, i) => ({ x: mix(x, b[Math.min(m - 1, i * step)], clamp(crowd)), o: clamp(clamp(roll) * (n + 1) - (n - 1 - i)), k: `a${i}` }))
    base.forEach((c, i) => { c.x -= (1 - c.o) * (60 + i * 8) })
    list = [...base, ...(crowd > 0.001 ? b.map((x, j) => ({ x: x - (1 - clamp(crowd)) * 40, o: clamp(crowd * 1.4), j, k: `b${j}` })).filter(c => !own.has(c.j)) : [])]
  }
  const sh = shelf && (typeof shelf === 'object' ? shelf : null)
  const rows = sh ? dflt(sh.rows, 4) : 0, cols = sh ? dflt(sh.cols, 3) : 0
  const sw = cols * (U + 3) + 8, sx = g.shelfX + (g.shelfW - sw) / 2 - 2, cell = rows > 5 ? U + 2 : U + 6
  const dw = P ? 34 : 44 // the door leaf
  return (
    <g opacity={o} data-obj="hallway">
      {glowR(x0, y0, w, y1 - y0, hi, 10)}
      <rect x={x0} y={y0} width={w * q} height={y1 - y0} rx="6" fill={tint(SEC, 7)} />
      {/* wall panels, so it reads as a corridor */}
      {[0.2, 0.42, 0.64].map(f => q > f + 0.1 && <rect key={f} x={x0 + w * f} y={y0 + (y1 - y0) * 0.2} width={P ? 34 : 52} height={(y1 - y0) * 0.8 - 14} rx="2" fill="none" stroke={BORDER} strokeWidth="2" />)}
      {heat > 0.001 && <rect x={x0} y={floor} width={w * q} height={y1 - floor} fill={WARN} opacity={0.75 * clamp(heat)} />}
      {heat > 0.001 && [0.1, 0.25, 0.4, 0.55, 0.7].map((f, i) => { const hx = x0 + w * f, hy = floor - U * 1.5 - 10 - (reduced ? 6 : (T * 12 + i * 5) % 16); return <path key={f} d={`M ${hx} ${hy} q 5 -6 0 -12 t 0 -12`} fill="none" stroke={WARN} strokeWidth="2.6" strokeLinecap="round" opacity={clamp(heat) * 0.8} /> })}
      <path d={`M ${x0} ${floor} L ${x0 + w * q} ${floor}`} stroke={heat > 0.5 ? WARN : PRI} strokeWidth="3.4" strokeLinecap="round" />
      <path d={`M ${x0} ${y0} L ${x0 + w * q} ${y0}`} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />
      {/* the shelf at the far end */}
      {sh && q > 0.9 && dflt(sh.o) > 0.001 && (
        <g opacity={dflt(sh.o)} data-obj="shelf">
          {glowR(sx, floor - rows * cell - 2, sw, rows * cell + 2, dflt(sh.hi, 0), 5)}
          <path d={`M ${sx} ${floor} L ${sx} ${floor - rows * cell - 4} M ${sx + sw} ${floor} L ${sx + sw} ${floor - rows * cell - 4}`} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />
          {Array.from({ length: rows }, (_, i) => <path key={i} d={`M ${sx} ${floor - i * cell - 1.5} L ${sx + sw} ${floor - i * cell - 1.5}`} stroke={SEC} strokeWidth={rows > 5 ? 1.2 : 2} />)}
          {Array.from({ length: Math.min(rows * cols, Math.ceil(dflt(sh.n, 0))) }, (_, i) => <BoxIcon key={`b${i}`} x={sx + 5 + (i % cols) * (U + 3)} y={floor - Math.floor(i / cols) * cell - 2 - U - (1 - clamp(sh.n - i)) * 14} u={U} o={clamp(sh.n - i)} />)}
        </g>
      )}
      {(list || []).map((c, i) => <Cart key={c.k ?? i} x={c.x} y={floor - 1 - (c.dy || 0)} u={U} per={c.per ?? per} n={c.n} o={dflt(c.o)} hi={dflt(c.hi, 0)} warn={dflt(c.warn, 0)} />)}
      {/* the doorway at the hall's start, and its door */}
      <path d={`M ${x0} ${y0} L ${x0} ${floor}`} stroke={PRI} strokeWidth="2.4" strokeDasharray={door > 0.5 ? undefined : '5 6'} opacity="0.7" />
      {door > 0.001 && (() => {
        const k = clamp(door), wd = mix(dw, 11, k), dip = mix(16, 0, k) // open: a leaf in perspective; shut: a solid slab across the doorway
        return <path d={`M ${x0} ${y0} L ${x0 + wd} ${y0 + dip} L ${x0 + wd} ${floor - dip * 0.6} L ${x0} ${floor} Z`} fill={tint(WARN, 45)} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" opacity={clamp(k * 3)} data-obj="door" />
      })()}
      {children}
    </g>
  )
}

// a value that is 1 for `dur` seconds from a cue, with quick edges (a blink of the power)
const plateau = (A, key, dur = 0.7, delay = 0) => { const s = A.since(key) - delay; return Number.isFinite(s) && s > 0 && s < dur ? clamp(s / 0.1) * clamp((dur - s) / 0.12) : 0 }
// a top-lane chip with a small glyph: x = its left edge (or its right edge with anchor 'end'), y 30–62
function GlyphChip({ x, y = 46, text, kind = 'stopwatch', o = 1, hi = 0, anchor = 'start', s = 19 }) {
  if (!(o > 0.001)) return null
  const W = Math.round(boldW(text, s)) + 50, x0 = anchor === 'end' ? x - W : x
  return (
    <g opacity={o} data-obj="chip">
      {glowR(x0, y - 16, W, 32, hi, 16)}
      <rect x={x0} y={y - 16} width={W} height="32" rx="16" fill={SURF} stroke={PRI} strokeWidth="2.2" />
      <StoryGlyph kind={kind} x={x0 + 20} y={y} s={0.72} />
      <Txt x={x0 + 36} y={y + 7} s={s} w={800} anchor="start">{text}</Txt>
    </g>
  )
}

// ====================================================================================================================
// MdfMap (open, blink): the ground-floor network room, what it powers, and floor 2
// ====================================================================================================================
const MDF = {
  d: {
    room: [40, 90, 520, 430], label: [56, 117], s: { core: 1, wlc: 0.95, auth: 0.74, ap: 0.72, pc: 0.9, idf: 0.8, lap: 1, phone: 1 },
    at: { lamp: [100, 360], slot: [270, 360], core: [420, 250], wlc: [110, 190], auth: [270, 190], phone: [640, 130], lap1: [640, 220], lap2: [640, 310], laptop: [810, 220], idf: [640, 400], pc: [810, 400] },
    name: { lamp: [100, 407], core: [420, 293], wlc: [110, 156], auth: [270, 150], phone: [674, 137, 'start'], lap1: [640, 260], lap2: [640, 350], laptop: [810, 258], idf: [640, 440], pc: [810, 444] },
    slot: [66, 44], slotName: [270, 407], floor2: [896, 407], floor2A: 'middle',
    off: { core: [420, 222], wlc: [176, 196], auth: [312, 196] }, gw: [420, 222, 'middle'], noWifi: [810, 282], pcPower: [810, 470],
    power: { core: [[270, 360], [306, 350], [374, 270]], auth: [[270, 360], [258, 336], [258, 217]], wlc: [[270, 360], [234, 350], [90, 304], [90, 208]] },
    feed: [[122, 360], [237, 360]],
    net: { wlc: [[110, 207], [110, 256], [366, 256]], auth: [[282, 216], [282, 242], [366, 242]], phone: [[474, 244], [614, 138]], lap1: [[474, 250], [612, 223]], lap2: [[474, 256], [612, 303]], idf: [[458, 271], [592, 388]], pc: [[684, 400], [778, 400]] },
    air: [[676, 220], [778, 220]],
  },
  p: {
    room: [24, 78, 516, 318], label: [40, 104], s: { core: 0.86, wlc: 0.72, auth: 0.62, ap: 0.6, pc: 0.74, idf: 0.66, lap: 0.86, phone: 0.86 },
    at: { lamp: [84, 146], slot: [196, 146], core: [270, 268], wlc: [330, 146], auth: [450, 146], phone: [82, 390], lap1: [176, 390], lap2: [304, 390], laptop: [176, 492], idf: [440, 390], pc: [440, 492] },
    name: { lamp: [80, 188], core: [216, 274, 'end'], wlc: [330, 188], auth: [450, 191], phone: [82, 430], lap1: [206, 397, 'start'], lap2: [334, 397, 'start'], laptop: [176, 530], idf: [512, 362, 'end'], pc: [440, 532] },
    slot: [56, 38], slotName: [204, 188], floor2: [404, 498], floor2A: 'end',
    off: { core: [324, 274, 'start'], wlc: [362, 152, 'start'], auth: [476, 152, 'start'] }, gw: [216, 300, 'end'], noWifi: [176, 556], pcPower: [440, 558],
    power: { core: [[196, 146], [270, 146], [270, 250]], auth: [[196, 146], [270, 146], [270, 216], [450, 216], [450, 198]], wlc: [[196, 146], [270, 146], [270, 216], [330, 216], [330, 196]] },
    feed: [[104, 146], [168, 146]],
    net: { phone: [[240, 286], [94, 372]], lap1: [[256, 286], [184, 373]], lap2: [[274, 286], [300, 373]], idf: [[300, 284], [410, 376]], pc: [[440, 404], [440, 472]] },
    air: [[176, 410], [176, 474]],
  },
}
// MdfMap({ P, t, reduced, o, nameO, roomHi, roomLabelHi, lamp (0..1 lit), lampHi, dark: { core, wlc, auth, phone, lap1, lap2 } (0..1: unpowered),
//   off: { core, wlc, auth } (the red "off" tags), ok: { id } (✓), oks at the devices' corners, ups 'none' | 'slot' | 'strip' | 'on', upsO, slotText,
//   slotTextO, slotWarn, slotHi, flow (network links live, 0..1), power (dots from the slot to the three devices), feed (dots wall → slot),
//   powerHi, live: { phone, lap1, lap2 } (their links, 0..1), cut: { … } (a broken link, neutral dashes), air, airCut, bolts { p, stop, o },
//   packet { p (0..1 Floor2PC → CoreSW), stop, ok, o }, find (0..1 dotted lines LAPs → WLC1), gwTag, noWifi, pcPower, floorHi, pcOk, children })
export function MdfMap({ P, t = 0, reduced, o = 1, roomHi = 0, labelHi = 0, lamp = 1, lampOk = 0, dark = {}, off = {}, ok = {}, ups = 'none', slotO = 1, slotText, slotTextO = 1, slotWarn = 0, slotHi = 0, slotDark = 0, stripO = 1, stripX = 0, flow = 1, power = 1, feed = 1, powerHi = 0, live = {}, air = 1, airCut = 0, bolts, packet, find = 0, gwTag = 0, noWifi = 0, pcPower = 0, floorHi = 0, hi = {}, children }) {
  if (!(o > 0.001)) return null
  const M = MDF[P ? 'p' : 'd'], fs = fsOf(P), T = clock(t, reduced), at = M.at, S = M.s
  const [rx0, ry0, rx1, ry1] = M.room
  const nm = (id, text, extra = {}) => { const n = M.name[id]; return <Line key={`n${id}`} x={n[0]} y={n[1]} text={text} s={fs} w={700} anchor={n[2] || 'middle'} {...extra} /> }
  const D = id => clamp(dflt(dark[id], 0))
  const fade = id => 1 - 0.68 * D(id)
  const L = id => clamp(dflt(live[id], 1))
  // the lights of a switch / a server go out with it
  const lights = (id, type, s) => D(id) > 0.4 && (
    <g transform={`translate(${at[id][0]} ${at[id][1]}) scale(${s})`}>
      {type === 'switch' && [-36, -24, -12, 0, 12, 24, 36].map(dx => <rect key={dx} x={dx - 4.5} y="4" width="9" height="8" rx="1" fill={SURF} />)}
      {type === 'server' && [-22, -6, 10].map(dy => <circle key={dy} cx="11" cy={dy + 5} r="3.4" fill={BG} />)}
    </g>
  )
  const netKeys = ['phone', 'lap1', 'lap2', 'idf', 'pc'].concat(P ? [] : ['wlc', 'auth'])
  const liveOf = { phone: L('phone') * (1 - D('core')), lap1: L('lap1') * (1 - D('core')), lap2: L('lap2') * (1 - D('core')), idf: 1 - D('core'), pc: 1, wlc: (1 - D('core')) * (1 - D('wlc')), auth: (1 - D('core')) * (1 - D('auth')) }
  const [sw, sh] = M.slot, [sx, sy] = at.slot
  const pkPts = P ? [[440, 474], [440, 404], [410, 376], [300, 284]] : [[778, 400], [684, 400], [592, 388], [492, 302]]
  const pkAt = packet && dflt(packet.o) > 0.001 ? pointAlong(pkPts, clamp(packet.p)) : null
  const small = P ? 0.72 : 0.8
  const okAt = { core: [at.core[0] + (P ? 48 : 54), at.core[1] - (P ? 22 : 24)], wlc: [at.wlc[0] + (P ? 30 : 38), at.wlc[1] - 20], auth: [at.auth[0] + (P ? 20 : 22), at.auth[1] - (P ? 22 : 26)], laptop: [at.laptop[0] + 28, at.laptop[1] - 20], idf: [at.idf[0] + (P ? 36 : 44), at.idf[1] + (P ? 18 : -20)], pc: [at.pc[0] + 30, at.pc[1] - 24], phone: [at.phone[0] + 22, at.phone[1] - 18], lap1: [at.lap1[0] + 26, at.lap1[1] - (P ? 24 : 18)], lap2: [at.lap2[0] + 26, at.lap2[1] - (P ? 24 : 18)], lamp: [at.lamp[0] + 20, at.lamp[1] - 20], gw: P ? [324, 304] : [518, 318] }
  return (
    <g opacity={o} data-obj="network room map">
      {glowR(rx0, ry0, rx1 - rx0, ry1 - ry0, roomHi, 14, WARN, 4)}
      <rect x={rx0} y={ry0} width={rx1 - rx0} height={ry1 - ry0} rx="14" fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="9 7" />
      <Line x={M.label[0]} y={M.label[1]} text="MDF · ground floor" s={fs} w={800} hi={labelHi} />
      {/* power wires (thin) and the network links */}
      <Wire pts={ups === 'none' ? [M.feed[0], at.slot] : M.feed} w={2.4} hi={powerHi * 0} />
      {Object.entries(M.power).map(([k, pts]) => <Wire key={k} pts={pts} w={2.2} hi={powerHi} o={0.9} />)}
      {netKeys.map(k => <Wire key={k} pts={M.net[k]} w={3.2} c={PRI} o={0.28 + 0.4 * liveOf[k]} dash={['phone', 'lap1', 'lap2'].includes(k) && liveOf[k] < 0.4} />)}
      {flow > 0.001 && !reduced && netKeys.map(k => <path key={`f${k}`} d={dOf(M.net[k])} fill="none" stroke={PRI} strokeWidth="3.2" strokeDasharray="6 12" strokeDashoffset={-((T * 34) % 18)} strokeLinecap="round" opacity={0.75 * flow * liveOf[k]} />)}
      {/* the laptop's air link */}
      <path d={dOf(M.air)} fill="none" stroke={PRI} strokeWidth="2.8" strokeDasharray="3 7" strokeDashoffset={reduced ? 0 : -((T * 20 * (air > 0.6 ? 1 : 0)) % 10)} strokeLinecap="round" opacity={0.12 + 0.78 * clamp(air)} />
      {airCut > 0.001 && <XBadge x={(M.air[0][0] + M.air[1][0]) / 2} y={(M.air[0][1] + M.air[1][1]) / 2} s={0.62} o={airCut} />}
      {/* dots = power arriving */}
      {lamp > 0.5 && feed > 0.001 && <Dots pts={ups === 'none' ? [M.feed[0], at.slot] : M.feed} o={feed} t={T} reduced={reduced} r={3} speed={46} gap={20} />}
      {power > 0.001 && ['core', 'wlc', 'auth'].map(k => <Dots key={k} pts={M.power[k]} o={power} t={T} reduced={reduced} r={3} speed={46} gap={26} />)}
      {find > 0.001 && ['lap1', 'lap2'].map((k, i) => { const a = M.net[k], pts = P ? [a[1], a[0], [300, 250], [326, 204]] : [a[1], a[0], [420, 266], [110, 266], [110, 210]]; return <path key={k} d={dOf(partialPts(pts.map(q => [q[0], q[1] + (i ? 4 : 0)]), clamp(find)))} fill="none" stroke={WARN} strokeWidth="3.4" strokeDasharray="1 8" strokeLinecap="round" /> })}
      {/* wall power */}
      <g data-obj="wall power">
        {(() => { const [x, y] = at.lamp, r = P ? 17 : 19; return (
          <g>
            {lamp > 0.05 && <circle cx={x} cy={y} r={r + 7} fill={OK} opacity={0.22 * lamp} />}
            <rect x={x - r} y={y - r} width={2 * r} height={2 * r} rx="7" fill={SURF} stroke={PRI} strokeWidth="2.6" />
            <circle cx={x} cy={y - r * 0.4} r={r * 0.32} fill={lamp > 0.5 ? OK : BG} stroke={lamp > 0.5 ? OK : SEC} strokeWidth="2" />
            <path d={`M ${x - 5} ${y + r * 0.2} l 0 ${r * 0.45} M ${x + 5} ${y + r * 0.2} l 0 ${r * 0.45}`} stroke={PRI} strokeWidth="3" strokeLinecap="round" />
          </g>) })()}
        {nm('lamp', 'wall power')}
      </g>
      {/* the slot the UPS will stand in */}
      {ups === 'none' && <circle cx={sx} cy={sy} r="5.5" fill={PRI} />}
      {ups !== 'none' && slotO > 0.001 && (
        <g opacity={slotO} data-obj="slot">
          {glowR(sx - sw / 2, sy - sh / 2, sw, sh, slotHi, 8)}
          <rect x={sx - sw / 2} y={sy - sh / 2} width={sw} height={sh} rx="7" fill={ups === 'on' ? SURF : BG} stroke={ups === 'on' ? PRI : slotWarn > 0.5 ? WARN : SEC} strokeWidth="2.6" strokeDasharray={ups === 'on' ? undefined : '7 6'} />
          {ups === 'on' && <StoryGlyph kind="battery" x={sx - 1} y={sy} s={P ? 1.15 : 1.35} />}
        </g>
      )}
      {ups === 'strip' && stripO > 0.001 && (
        <g opacity={stripO * (1 - 0.6 * slotDark)} transform={`translate(${stripX} 0)`} data-obj="power strip">
          <rect x={sx - sw / 2 + 4} y={sy - 10} width={sw - 8} height="20" rx="5" fill={tint(WARN, 16)} stroke={WARN} strokeWidth="2.2" strokeDasharray="5 4" />
          {[-0.28, 0, 0.28].map(f => <path key={f} d={`M ${sx + sw * f - 3} ${sy - 3.5} l 0 7 M ${sx + sw * f + 3} ${sy - 3.5} l 0 7`} stroke={PRI} strokeWidth="2.2" strokeLinecap="round" />)}
        </g>
      )}
      {slotText && ups !== 'none' && <OnPill x={M.slotName[0]} y={M.slotName[1]} text={slotText} s={fs} w={800} o={slotO * slotTextO} />}
      {/* the devices */}
      <g opacity={fade('core')}><Dev type="switch" x={at.core[0]} y={at.core[1]} s={S.core} t={T} reduced={reduced} hi={dflt(hi.core, 0)} stroke={PRI} />{lights('core', 'switch', S.core)}</g>
      <g opacity={fade('wlc')}><WlcBox x={at.wlc[0]} y={at.wlc[1]} s={S.wlc} t={T} reduced={reduced} hi={dflt(hi.wlc, 0)} />{D('wlc') > 0.4 && <circle cx={at.wlc[0] + 6 * S.wlc} cy={at.wlc[1]} r={4.4 * S.wlc} fill={SURF} />}</g>
      <g opacity={fade('auth')}><Dev type="server" x={at.auth[0]} y={at.auth[1]} s={S.auth} t={T} reduced={reduced} hi={dflt(hi.auth, 0)} stroke={PRI} />{lights('auth', 'server', S.auth)}</g>
      <g opacity={fade('phone')} data-obj="desk phone"><rect x={at.phone[0] - 24 * S.phone} y={at.phone[1] - 20 * S.phone} width={48 * S.phone} height={40 * S.phone} rx="7" fill={SURF} stroke={PRI} strokeWidth="2.4" /><g transform={`translate(${at.phone[0]} ${at.phone[1]}) scale(${S.phone * 0.86})`}><Glyph kind="deskphone" c={PRI} /></g></g>
      {['lap1', 'lap2'].map(k => <g key={k} opacity={fade(k)}><Dev type="ap" x={at[k][0]} y={at[k][1]} s={S.ap} stroke={PRI} /></g>)}
      <Laptop x={at.laptop[0]} y={at.laptop[1]} s={S.lap} />
      <Dev type="switch" x={at.idf[0]} y={at.idf[1]} s={S.idf} t={T} reduced={reduced} stroke={PRI} />
      <Dev type="pc" x={at.pc[0]} y={at.pc[1]} s={S.pc} stroke={PRI} />
      {nm('core', 'CoreSW')}{nm('wlc', 'WLC1')}{nm('auth', 'AuthServer')}{nm('phone', 'desk phone')}{nm('lap1', 'LAP1')}{nm('lap2', 'LAP2')}{nm('laptop', 'StaffLaptop')}{nm('idf', 'IDF2SW')}{nm('pc', 'Floor2PC')}
      <Line x={M.floor2[0]} y={M.floor2[1]} text="floor 2" s={fs} w={700} anchor={M.floor2A} fill={SEC} hi={floorHi} />
      {/* PoE bolts on the three links */}
      {bolts && dflt(bolts.o) > 0.001 && ['phone', 'lap1', 'lap2'].map(k => { const q = pointAlong(M.net[k], clamp(bolts.p) * dflt(bolts.stop, 1)); return <StoryGlyph key={k} kind="power" x={q[0]} y={q[1]} s={small} o={bolts.o} /> })}
      {/* a packet from Floor2PC toward its gateway */}
      {pkAt && (
        <g opacity={dflt(packet.o)}>
          <g data-obj="packet"><rect x={pkAt[0] - 13} y={pkAt[1] - 9} width="26" height="18" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.4" /><path d={`M ${pkAt[0] - 12} ${pkAt[1] - 7} L ${pkAt[0]} ${pkAt[1] + 2} L ${pkAt[0] + 12} ${pkAt[1] - 7}`} fill="none" stroke={PRI} strokeWidth="1.8" /></g>
          {packet.stop > 0.001 && <XBadge x={pkAt[0] + (P ? 26 : 22)} y={pkAt[1] + (P ? 6 : 20)} s={0.72} o={packet.stop} />}
        </g>
      )}
      {/* status tags */}
      {Object.entries(M.off).map(([k, q]) => off[k] > 0.001 && <OnPill key={k} x={q[0]} y={q[1]} text="off" s={fs} w={900} anchor={q[2] || 'middle'} fill={FAULT_TEXT} o={off[k]} />)}
      {gwTag > 0.001 && <OnPill x={M.gw[0]} y={M.gw[1]} text="its gateway" s={fs} w={800} anchor={M.gw[2]} o={gwTag} hi={0.6 * gwTag} />}
      {noWifi > 0.001 && <Line x={M.noWifi[0]} y={M.noWifi[1]} text="no Wi-Fi" s={fs} w={800} anchor="middle" fill={FAULT_TEXT} o={noWifi} />}
      {pcPower > 0.001 && <Line x={M.pcPower[0]} y={M.pcPower[1]} text="✓ power" s={fs} w={800} anchor="middle" o={pcPower} />}
      {lampOk > 0.001 && <OkDisc x={okAt.lamp[0]} y={okAt.lamp[1]} s={0.7} o={lampOk} />}
      {Object.entries(ok).map(([k, v]) => v > 0.001 && okAt[k] && <OkDisc key={k} x={okAt[k][0]} y={okAt[k][1]} s={0.8} o={v} />)}
      {children}
    </g>
  )
}

// OutageBar({ P, o, tick, seg: [0..1 ×3], labels (0..1), tickHi, bracketP, bracketText, ntsO }) — one second of blink, then minutes of recovery
const OUT_SEG = { d: ['all three start up', 'APs rejoin WLC1 · 1–2 min', 'Wi-Fi is back'], p: ['start up', 'APs · 1–2 min', 'Wi-Fi back'] }
function OutageBar({ P, o = 1, seg = [], labelO = [], tickHi = 0, bracketP = 0, bracketText, bracketTextO = 1, slotO = 0, slotHi = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, x1, y0, y1] = P ? [30, 510, 580, 606] : [60, 900, 462, 486], ly = P ? 632 : 508, fs = fsOf(P)
  const cuts = P ? [38, 176, 362, 510] : [70, 330, 660, 900], L = OUT_SEG[P ? 'p' : 'd']
  return (
    <g opacity={o} data-obj="outage bar">
      <Line x={P ? 510 : 60} y={P ? 568 : 454} text="not to scale" s={fs} w={600} fill={SEC} anchor={P ? 'end' : 'start'} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="6" fill={SURF} stroke={SEC} strokeWidth="2" />
      {glowR(x0, y0 - 4, 10, y1 - y0 + 8, tickHi, 4)}
      <rect x={x0} y={y0 - 5} width={P ? 6 : 8} height={y1 - y0 + 10} rx="2" fill={FAULT} />
      {[0, 1, 2].map(i => {
        const k = clamp(dflt(seg[i], 0)), a = cuts[i] + 3, b = cuts[i + 1] - 3
        return (
          <g key={i}>
            {k > 0.001 && <rect x={a} y={y0 + 4} width={(b - a) * k} height={y1 - y0 - 8} rx="3" fill={i === 2 ? tint(OK, 60) : tint(WARN, i ? 45 : 65)} />}
            {i > 0 && <line x1={cuts[i]} y1={y0} x2={cuts[i]} y2={y1} stroke={SEC} strokeWidth="1.6" />}
            {dflt(labelO[i], 0) > 0.001 && <Line x={(a + b) / 2} y={ly} text={L[i]} s={fs} w={700} anchor="middle" o={labelO[i]} />}
          </g>
        )
      })}
      {bracketP > 0.001 && (() => {
        const by = P ? 616 : 492, e = mix(x0, cuts[2], clamp(bracketP))
        return <path d={`M ${x0} ${by - 5} L ${x0} ${by} L ${e} ${by} L ${e} ${by - 5}`} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinecap="round" />
      })()}
      {bracketText && <Line x={P ? 30 : 360} y={P ? 568 : 511} text={bracketText} s={fs} w={800} anchor={P ? 'start' : 'middle'} o={bracketTextO} />}
      {!P && slotO > 0.001 && <g opacity={slotO}>{glowR(560, 494, 76, 24, slotHi, 6)}<rect x="560" y="494" width="76" height="24" rx="6" fill={SURF} stroke={PRI} strokeWidth="2" strokeDasharray="5 4" /><Txt x={598} y={511} s={20} w={800}>? min</Txt></g>}
    </g>
  )
}

// ====================================================================================================================
// FacForm (open, heat, final): the facilities manager's three numbers, and Dana's question
// ====================================================================================================================
// FacForm({ P, o, titleP, hi, rows: [3 × { o, qP, gloss, glossO, value, valueP, valueO, slotHi, hi, ok }], dana: { o, ruleP, tagO, qP, value, … } })
// - rows[i].o = the row's badge and empty value slot; qP types the question; value (text) fills the slot (valueP types, ok = ✓ after it).
export const FAC_Q = ['How many U?', 'How many amps?', 'How many BTU/h?', 'If the power blinks?']
export const FAC_GLOSS = ['space', 'current', 'heat']
export function FacForm({ P, o = 1, frameP = 1, titleP = 1, title = 'For facilities: the network room', hi = 0, rows = [], dana }) {
  if (!(o > 0.001)) return null
  const fs = fsOf(P), [x0, y0, x1, y1] = P ? [24, 104, 516, 560] : [220, 84, 740, 444]
  const slot = (x, y, w, r) => (
    <g>
      {glowR(x - w, y - 20, w, 28, dflt(r.slotHi, 0), 6)}
      {!(r.value && dflt(r.valueO) > 0.5) && <rect x={x - w} y={y - 20} width={w} height="28" rx="6" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />}
      {r.value && <Line x={x} y={y + 1} text={r.value} p={dflt(r.valueP)} o={dflt(r.valueO)} s={fs} w={800} anchor="end" hi={dflt(r.valueHi, 0)} />}
    </g>
  )
  const row = (r, i) => {
    if (!r || !(dflt(r.o) > 0.001)) return null
    const y = P ? 190 + 82 * i : 172 + 72 * i
    return (
      <g key={i} opacity={dflt(r.o)}>
        {glowR(P ? 36 : 236, y - 26, P ? 468 : 492, P ? 68 : 40, dflt(r.hi, 0), 8, WARN, 2)}
        <circle cx={P ? 58 : 266} cy={y - 7} r="15" fill={SURF} stroke={PRI} strokeWidth="2.4" /><Txt x={P ? 58 : 266} y={y} s={fs} w={900}>{i + 1}</Txt>
        <Line x={P ? 86 : 300} y={y} text={FAC_Q[i]} p={dflt(r.qP)} s={fs} w={800} halo={false} />
        {(P ? 500 : 300) && <Line x={P ? 500 : 300} y={P ? y : y + 26} text={dflt(r.gloss, FAC_GLOSS[i])} o={dflt(r.glossO, 0)} s={fs} w={600} fill={SEC} anchor={P ? 'end' : 'start'} halo={false} hi={dflt(r.glossHi, 0)} />}
        {slot(P ? 500 : 720, P ? y + 32 : y, P ? 414 : 180, r)}
      </g>
    )
  }
  return (
    <g opacity={o} data-obj="form">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 14)}
      <path d={dOf(partialPts([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], frameP))} fill={frameP >= 1 ? SURF : 'none'} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
      <Txt x={P ? 44 : 246} y={P ? 140 : 124} s={fs} w={800} anchor="start">{typ(title, titleP)}</Txt>
      {[0, 1, 2].map(i => row(rows[i], i))}
      {dana && dflt(dana.o) > 0.001 && (
        <g opacity={dflt(dana.o)}>
          {glowR(P ? 36 : 236, P ? 446 : 362, P ? 468 : 492, P ? 102 : 40, dflt(dana.hi, 0), 8, WARN, 2)}
          <path d={P ? `M 40 438 L ${mix(40, 500, dflt(dana.ruleP))} 438` : `M 246 352 L ${mix(246, 714, dflt(dana.ruleP))} 352`} stroke={SEC} strokeWidth="2.2" strokeDasharray="8 6" />
          <Txt x={P ? 40 : 246} y={P ? 464 : 388} s={fs} w={800} anchor="start" fill="var(--purple-text)">Dana:</Txt>
          <Line x={P ? 40 : 310} y={P ? 492 : 388} text={FAC_Q[3]} p={dflt(dana.qP)} s={fs} w={800} halo={false} />
          {slot(P ? 500 : 720, P ? 526 : 388, P ? 414 : 180, dana)}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// open: blink-open
// ====================================================================================================================
function BlinkOpen({ A, P, t }) {
  const R = A.reduced, T = t ?? A.t
  const on = k => A.on(k)
  // the power itself
  const blip = Math.max(plateau(A, 'cut4', 1), plateau(A, 'blinks5', 1)), reload = plateau(A, 'reloading4', 0.8)
  // after each cut the wall is back within a second and the room is not: the devices stay dark (b4: until the next line of thought)
  const down = Math.max(A.p('cut4', 0.12) * (1 - A.p('first5', 0.4)), A.p('blinks5', 0.12))
  const lamp = (1 - A.p('blinks0', 0.12) * (1 - A.p('back0', 0.12))) * (1 - blip)
  const up = d => A.p('start3', 0.35, d) // the three devices start again
  const gone = A.p('blinks0', 0.15)
  const poeGone = (k, d = 0) => gone * mix(0.62, 1, A.p(k, 0.25, d))
  const apUp = 0.6 * A.p('access3', 0.5, 0.4) + 0.4 * A.p('does3', 0.4)
  const dark = {
    core: Math.max(gone * (1 - up(0)), down, reload), wlc: Math.max(gone * (1 - up(0.5)), down), auth: Math.max(gone * (1 - up(0.8)), down),
    phone: Math.max(poeGone('phone1') * (1 - A.p('access3', 0.5, 0.4)), down, reload), lap1: Math.max(poeGone('access1') * (1 - apUp), down, reload), lap2: Math.max(poeGone('access1', 0.2) * (1 - apUp), down, reload),
  }
  const wifi = Math.max(1 - gone, A.p('does3', 0.5)) * (1 - Math.max(down, reload))
  const off = { core: fi(A, 'coresw1', 0.2) * (1 - A.p('gw2', 0.2) + A.p('back3', 0.3)) * (1 - up(0)), wlc: fi(A, 'wlc11', 0.2) * (1 - up(0.5)), auth: fi(A, 'authserver1', 0.2) * (1 - up(0.8)) }
  const offAgain = A.p('blinks5', 0.2, 0.15)
  for (const k of ['core', 'wlc', 'auth']) off[k] = Math.max(off[k], offAgain)
  const mapO = fo(A, 'facilities6', 0.4)
  const slotIn = fi(A, 'battery4', 0.3)
  const stripIn = A.p('strip5', 0.45, 0, easeInOut), stripOut = A.p('battery5', 0.35)
  const slotText = on('store5') && !on('battery5') ? (P ? 'no storage' : 'stores nothing') : on('strip5') && !on('battery5') ? 'power strip?' : 'no battery'
  const b2out = fo(A, 'back3', 0.3)
  const barO = fi(A, 'clinic3', 0.3) * fo(A, 'first5', 0.35)
  const pkP = A.p('reach2', 0.9, 0, easeInOut)
  const boltP1 = A.p('power1', 1.2, 0, easeInOut), boltP3 = A.p('access3', 0.9, 0, easeInOut)
  const bolts = on('access3') ? { p: boltP3, stop: 0.86, o: fi(A, 'access3', 0.2) * fo(A, 'controller3', 0.4) } : { p: boltP1, stop: 0.45, o: fi(A, 'power1', 0.2) * (1 - 0.72 * A.p('power1', 0.5, 0.9)) * fo(A, 'stafflaptop2', 0.3) }
  const formIn = A.p('facilities6', 0.35, 0.4)
  const pulse = i => pk(A, 'end7', 0.6, i * 0.2)
  const chipO = fi(A, 'one0', 0.15) * mapO, lab = on('thirtysix4')
  return (
    <g>
      <MdfMap
        P={P} t={T} reduced={R} o={mapO} roomHi={pk(A, 'room0', 1.2)} labelHi={pk(A, 'room0', 1.2)} lamp={lamp} lampOk={fi(A, 'back3', 0.3) * fo(A, 'blink4', 0.3)} dark={dark} off={off}
        ups={!on('battery4') ? 'none' : on('strip5') && stripOut < 1 ? 'strip' : 'slot'} slotO={slotIn} slotWarn={1} slotText={slotText} slotHi={Math.max(pk(A, 'battery5', 1.2), 0.7 * pk(A, 'battery4', 0.9))} stripO={stripIn * (1 - stripOut)} stripX={(1 - stripIn) * (P ? -40 : -70)} slotDark={blip}
        flow={(1 - gone * (1 - A.p('does3', 0.5))) * (1 - Math.max(down, reload))} power={lamp * (1 - gone * (1 - up(0))) * (1 - down)} powerHi={Math.max(0, A.p('shares5', 0.5) * fo(A, 'store5', 0.4))}
        live={{ phone: 1 - dark.phone, lap1: 1 - dark.lap1, lap2: 1 - dark.lap2 }} air={wifi} airCut={fi(A, 'stafflaptop2', 0.25) * b2out}
        bolts={bolts} packet={on('reach2') ? { p: pkP * 0.985, stop: fi(A, 'reach2', 0.15, 0.9), o: b2out } : null} find={A.p('controller3', 1.1, 0, easeInOut) * fo(A, 'blink4', 0.4)}
        gwTag={fi(A, 'gw2', 0.2) * b2out} noWifi={fi(A, 'wifi2', 0.2) * b2out} pcPower={fi(A, 'floor2pc2', 0.25) * b2out} floorHi={pk(A, 'upstairs2', 1.4)}
        ok={{ pc: fi(A, 'start3', 0.3, 0.9) * fo(A, 'blink4', 0.3), laptop: fi(A, 'does3', 0.3, 0.3) * fo(A, 'blink4', 0.3) }}
      />
      <Line x={P ? 512 : 56} y={P ? 54 : 74} text="Headquarters" s={fsOf(P)} w={800} anchor={P ? 'end' : 'start'} o={fi(A, 'headquarters0', 0.25) * mapO} />
      <GlyphChip x={P ? 24 : 300} text={lab ? 'Lab 36: time it' : 'power off: 1 s'} o={chipO} hi={Math.max(pk(A, 'enough1', 1), pk(A, 'thirtysix4', 1))} kind="stopwatch" />
      {/* over PoE */}
      {P
        ? <g opacity={fi(A, 'poe1', 0.2) * fo(A, 'stafflaptop2', 0.25)}><Line x={270} y={596} text="PoE: power over" s={19} w={800} anchor="middle" /><Line x={270} y={622} text="the network cable" s={19} w={800} anchor="middle" /></g>
        : <Line x={480} y={496} text="PoE: power over the network cable" s={20} w={800} anchor="middle" o={fi(A, 'poe1', 0.2) * fo(A, 'stafflaptop2', 0.25)} />}
      <OutageBar
        P={P} o={barO * mapO} seg={[A.p('start3', 1.6, 0, lin), A.p('access3', 5, 0, lin), A.p('does3', 0.8)]} labelO={[fi(A, 'start3', 0.2), P ? fi(A, 'access3', 0.2) : fi(A, 'minute3', 0.2), fi(A, 'does3', 0.2)].map(v => v * fo(A, 'minutes4', 0.3))}
        tickHi={pk(A, 'blink4', 1.4)} bracketP={A.p('minutes4', 0.7, 0.3, easeInOut)} bracketText={P && on('time4') ? 'down for ? min' : 'down for minutes'} bracketTextO={fi(A, 'minutes4', 0.25, 0.3)} slotO={fi(A, 'time4', 0.25)} slotHi={pk(A, 'time4', 1.2)}
      />
      <FacForm
        P={P} o={formIn} frameP={A.p('facilities6', 0.7, 0.4, easeInOut)} titleP={A.p('facilities6', 0.8, 0.4, lin)} hi={0.8 * A.p('answered7', 0.25)}
        rows={[['u6', 'space6'], ['amps6', 'current6'], ['btus6', 'heat6']].map(([q, g], i) => ({ o: A.p('three6', 0.25, i * 0.12), qP: tp(A, q, FAC_Q[i]), glossO: fi(A, g, 0.15), glossHi: pk(A, g, 0.8), slotHi: pulse(i) }))}
        dana={{ o: fi(A, 'dana7', 0.2), ruleP: A.p('dana7', 0.5), qP: A.p('happens7', 0.8, 0, lin), slotHi: pulse(3) }}
      />
    </g>
  )
}
// ====================================================================================================================
// rack: mdf-rack
// ====================================================================================================================
// UList({ P, rows: [{ lines: [text…], ps: [typed 0..1…], u, uo }], total, totalO, label }) — what is in the rack, its U, and the running total
const ULIST_Y = { d: [150, 218, 260, 302], p: [140, 200, 232, 264] }
// sum: { today, growth, rule, total (0..1 each), hi: [today, growth, total] } — from b2 the running total becomes three lines that add up
function UList({ P, o = 1, rows, total, totalO = 1, totalHi = 0, sum }) {
  if (!(o > 0.001)) return null
  const fs = fsOf(P), x = P ? 264 : 590, xe = P ? 510 : 904, Y = ULIST_Y[P ? 'p' : 'd']
  return (
    <g opacity={o} data-obj="U list">
      {rows.map((r, i) => (
        <g key={i}>
          {r.lines.map((l, j) => <Line key={j} x={x} y={Y[i] + j * (P ? 26 : 28)} text={l} p={r.ps[j]} o={r.ps[j] > 0 ? 1 : 0} s={fs} w={700} />)}
          <Line x={xe} y={Y[i] + (r.lines.length - 1) * (P ? 26 : 28)} text={r.u} s={fs} w={800} anchor="end" o={r.uo} />
        </g>
      ))}
      {totalO > 0.001 && <line x1={x} y1={P ? 336 : 332} x2={xe} y2={P ? 336 : 332} stroke={SEC} strokeWidth="2" />}
      {sum && [['today', '10U', sum.today, P ? 364 : 364], ['growth', '+ 5U', sum.growth, P ? 392 : 396]].map(([text, val, k, y], i) => k > 0.001 && (
        <g key={text} opacity={k}>
          <Line x={x} y={y} text={text} s={fs} w={800} hi={sum.hi[i]} /><Line x={xe} y={y} text={val} s={fs} w={800} anchor="end" hi={sum.hi[i]} />
        </g>
      ))}
      {sum && sum.total > 0.001 && (
        <g opacity={sum.total}>
          <line x1={xe - (P ? 120 : 140)} y1={P ? 402 : 408} x2={xe} y2={P ? 402 : 408} stroke={PRI} strokeWidth="2.6" />
          <Line x={x} y={P ? 440 : 456} text="total" s={fs} w={800} />
          {glowR(xe - (P ? 96 : 116), P ? 408 : 416, P ? 96 : 116, P ? 42 : 50, sum.hi[2], 8)}
          <Txt x={xe} y={P ? 443 : 460} s={P ? 40 : 48} w={900} anchor="end">15U</Txt>
        </g>
      )}
      {totalO > 0.001 && !(sum && sum.today > 0.999) && (
        <g opacity={totalO * (1 - (sum ? sum.today : 0))}>
          <Line x={P ? 300 : 700} y={P ? 382 : 396} text="total" s={fs} w={700} fill={SEC} />
          {glowR(xe - (P ? 96 : 116), P ? 346 : 352, P ? 96 : 116, P ? 44 : 54, totalHi, 8)}
          <Txt x={xe} y={P ? 384 : 400} s={P ? 40 : 48} w={900} anchor="end">{total}</Txt>
        </g>
      )}
    </g>
  )
}
function MdfRack({ A, P }) {
  const R = A.reduced, on = k => A.on(k), fs = fsOf(P)
  const x = P ? 64 : 80, w = P ? 166 : 220, y1 = P ? 522 : 480, u = P ? 18 : 16.5
  const G = rackGeo({ x, y1, w, u, n: 24 })
  const dimAll = A.p('ups3k2', 0.18), dm = 1 - 0.7 * dimAll
  const it = (id, kind, at, h, cue, delay = 0) => ({ id, kind, at, h, p: A.p(cue, 0.5, delay, easeInOut), o: on(cue) ? (kind === 'ups' ? 1 : dm) : 0, hi: pk(A, cue, 0.9, delay + 0.35) + (kind === 'ups' ? Math.max(pk(A, 'bottom3', 1.4), 0.9 * dimAll) : 0), lights: 1 })
  const ghostO = fi(A, 'boring0', 0.25) * (1 - A.p('mgr0', 0.18, 0.1)), shaped = on('patch0')
  const items = [
    it('ups', 'ups', 1, 2, 'ups1'), it('auth', 'server', 3, 1, 'authserver1'), it('wlc', 'wlc', 4, 1, 'wlc11'), it('core', 'switch', 5, 1, 'coresw1'),
    it('m1', 'manager', 6, 1, 'managers1'), it('p1', 'patch', 7, 1, 'panels1'), it('m2', 'manager', 8, 1, 'managers1', 0.18), it('p2', 'patch', 9, 1, 'panels1', 0.18), it('f', 'fpanel', 10, 1, 'fiber1'),
    { id: 'g1', kind: shaped ? 'patch' : 'bar', at: 13, h: 1, o: ghostO, ghost: 1, hi: pk(A, 'patch0', 0.8) }, { id: 'g2', kind: shaped ? 'manager' : 'bar', at: 12, h: 1, o: ghostO, ghost: 1, hi: pk(A, 'mgr0', 0.5) },
  ]
  const total = on('ten1') ? '10U' : on('eight1') ? '8U' : on('six1') ? '6U' : '4U'
  const th = ['four1', 'six1', 'eight1', 'ten1'].reduce((m, k) => Math.max(m, pk(A, k, 0.8)), 0)
  const cnt = A.since('count0'), wave = Number.isFinite(cnt) && cnt > 0 && cnt < 1.3 ? cnt / 1.3 : -1
  const slotHi = wave >= 0 ? Array.from({ length: 24 }, (_, i) => ({ from: i + 1, to: i + 1, k: 1.6 * clamp(1 - Math.abs((i + 0.5) / 24 - wave) * 7) })) : [{ from: 16, to: 24, k: 1.8 * plateau(A, 'spare2', 0.9) }]
  const small = fi(A, 'small2', 0.2)
  const doneO = fi(A, 'done3', 0.2)
  const cap = [['4U', 'four1'], ['+ 2U', 'six1'], ['+ 2U', 'eight1'], ['+ 2U', 'ten1']]
  const rows = P
    ? [{ lines: ['CoreSW · WLC1', 'AuthServer · fiber'], ps: [(on('coresw1') ? 6 / 13 : 0) + (on('wlc11') ? 7 / 13 : 0), (on('authserver1') ? 10 / 18 : 0) + (on('fiber1') ? 8 / 18 : 0)] }, { lines: ['2 patch panels'], ps: [tp(A, 'panels1', '2 patch panels')] }, { lines: ['2 cable managers'], ps: [tp(A, 'managers1', '2 cable managers')] }, { lines: ['UPS'], ps: [on('ups1') ? 1 : 0] }]
    : [{ lines: ['CoreSW · WLC1', 'AuthServer · fiber panel'], ps: [(on('coresw1') ? 6 / 13 : 0) + (on('wlc11') ? 7 / 13 : 0), (on('authserver1') ? 10 / 24 : 0) + (on('fiber1') ? 14 / 24 : 0)] }, { lines: ['2 patch panels'], ps: [tp(A, 'panels1', '2 patch panels')] }, { lines: ['2 cable managers'], ps: [tp(A, 'managers1', '2 cable managers')] }, { lines: ['UPS'], ps: [on('ups1') ? 1 : 0] }]
  const lastO = io(A, 'idf0', 'mdf0', 0.3)
  const tx = P ? 248 : 326
  return (
    <g>
      <DockChip P={P} text={doneO > 0.5 ? '1 · 15U, 24U cabinet' : '1 · how many U?'} mark={doneO > 0.5 ? 'done' : 'open'} hi={Math.max(pk(A, 'number0', 1.2), pk(A, 'done3', 1.2))} />
      <g opacity={dm}>
        <Line x={G.cx} y={y1 + (P ? 32 : 30)} text="MDF rack" s={fs} w={800} anchor="middle" hi={pk(A, 'mdf0', 1.4)} />
        <UList P={P} rows={rows.map((r, i) => ({ ...r, u: cap[i][0], uo: fi(A, cap[i][1], 0.15) }))} total={total} totalO={fi(A, 'four1', 0.2)} totalHi={th}
          sum={{ today: fi(A, 'today2', 0.25), growth: fi(A, 'growth2', 0.2), total: fi(A, 'fifteen2', 0.2), hi: [pk(A, 'today2', 1.2), pk(A, 'growth2', 1.2), pk(A, 'fifteen2', 1.2)] }} />
      </g>
      <RackElevation
        P={P} t={A.t} reduced={R} x={x} w={w} y1={y1} u={u} n={24} kind="rails" labels={0} numbers={{ only: [1, 12, 24], x: P ? 50 : 66, o: dm }}
        frameO={1 - 0.5 * dimAll} items={items} slotHi={slotHi} hatch={{ from: 11, to: 15, p: A.p('growth2', 0.8, 0, easeInOut), warnFrom: small > 0.4 && !on('twentyfour2') ? 13 : undefined, o: fi(A, 'growth2', 0.2) * dm }}
        cabinetP={A.p('twentyfour2', 0.9, 0, easeInOut)} cabHi={pk(A, 'cabinet3', 1.4)}
        tops={[
          { u: 12, text: '12U cabinet', o: fi(A, 'twelve2', 0.2) * fo(A, 'twentyfour2', 0.35), p: A.p('twelve2', 0.5), x: tx, y: (P ? 302 : G.top(12) + 7), warn: 1 },
          { u: 24, text: '24U ✓', o: fi(A, 'twentyfour2', 0.2, 0.7) * dm, p: 1, x: tx, y: P ? 106 : G.top(24) + 14, x0: x + w + 6, x1: x + w + (P ? 14 : 22), dashed: 0 },
        ]}
        bracket={{ from: 1, to: 10, text: 'today: 10U', o: fi(A, 'today2', 0.2) * fo(A, 'bottom3', 0.3) * dm, p: A.p('today2', 0.5), tx, ty: P ? 486 : 402 }}
      />
      <OnPill x={G.cx} y={G.top(13.5) + 7} text="+5U" s={fs} w={900} o={fi(A, 'growth2', 0.2, 0.4) * dm} hi={pk(A, 'growth2', 1.2, 0.4)} />
      <Line x={tx} y={P ? 328 : G.top(12) + 34} text="too small" s={fs} w={800} o={small * fo(A, 'twentyfour2', 0.35)} />
      {/* last class's rack */}
      {lastO > 0.001 && (P
        ? <g opacity={lastO}><Line x={248} y={126} text="last class: IDF-2" s={19} w={700} fill={SEC} /><Line x={248} y={152} text="7U → 12U cabinet" s={19} w={700} fill={SEC} /></g>
        : <OnPill x={400} y={120} text="last class: IDF-2, 7U → 12U cabinet" s={20} w={700} anchor="start" fill={SEC} stroke={SEC} pad={12} o={lastO} />)}
      {/* the UPS at the bottom */}
      {(() => { const o = fi(A, 'bottom3', 0.2), y = G.top(1), x0 = x + w + 12, k = A.p('bottom3', 0.4, 0, easeInOut), nudge = R ? 0 : 4 * Math.sin(clamp((A.since('bottom3') || 0) / 1.4) * Math.PI * 4); return o > 0.001 && <g opacity={o}><path d={`M ${x0 + 44 * k + nudge + 2} ${y} L ${x0 + nudge} ${y} M ${x0 + 11 + nudge} ${y - 9} L ${x0 + nudge} ${y} L ${x0 + 11 + nudge} ${y + 9}`} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></g> })()}
      <Line x={P ? 296 : 366} y={G.top(1) + 7} text="heaviest: bottom" s={fs} w={800} o={fi(A, 'heaviest3', 0.15)} />
    </g>
  )
}

// ====================================================================================================================
// the power chain's parts (problems, types, pdu): wall outlet, UPS box
// ====================================================================================================================
// Outlet({ x, y, r, lamp 0..1, warn 0..1 }) — the wall: a plate with a lamp and two slots
function Outlet({ x, y, r = 19, lamp = 1, warn = 0, o = 1 }) {
  if (!(o > 0.001)) return null
  const c = warn > 0.4 ? WARN : lamp > 0.5 ? OK : null
  return (
    <g opacity={o} data-obj="wall outlet">
      {lamp > 0.05 && <circle cx={x} cy={y} r={r + 7} fill={warn > 0.4 ? WARN : OK} opacity={0.22 * lamp} />}
      <rect x={x - r} y={y - r} width={2 * r} height={2 * r} rx="7" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <circle cx={x} cy={y - r * 0.4} r={r * 0.32} fill={c || BG} stroke={c || SEC} strokeWidth="2" />
      <path d={`M ${x - r * 0.28} ${y + r * 0.2} l 0 ${r * 0.45} M ${x + r * 0.28} ${y + r * 0.2} l 0 ${r * 0.45}`} stroke={PRI} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}
// Battery({ x, y, w, h, fill 0..1, warn, stranded }) — a battery with its charge (level = the filled part)
function Battery({ x, y, w = 40, h = 22, fill = 1, warn = 0, o = 1, hi = 0, wear = 0 }) {
  if (!(o > 0.001)) return null
  const c = warn > 0.5 ? WARN : OK
  return (
    <g opacity={o} data-obj="battery">
      {glowR(x - w / 2, y - h / 2, w, h, hi, 5)}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.6" opacity={1 - 0.5 * wear} />
      <rect x={x + w / 2 + 1} y={y - h * 0.2} width={Math.max(3, w * 0.07)} height={h * 0.4} rx="1.5" fill={PRI} opacity={1 - 0.5 * wear} />
      <rect x={x - w / 2 + 3.5} y={y - h / 2 + 3.5} width={(w - 7) * clamp(fill)} height={h - 7} rx="2" fill={c} opacity={0.85} />
    </g>
  )
}
// UpsBox({ x, y, w, h, solid 0..1, text, textO, bat (0..1 shown), fill, o, hi }) — "UPS" and its battery inside one box
function UpsBox({ P, x, y, w, h, solid = 1, textO = 1, bat = 1, fill = 1, o = 1, hi = 0, batHi = 0, ghostO = 1 }) {
  if (!(o > 0.001)) return null
  const fs = fsOf(P)
  return (
    <g opacity={o} data-obj="UPS">
      {glowR(x - w / 2, y - h / 2, w, h, hi, 8)}
      {solid < 0.999 && ghostO > 0.001 && <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="8" fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="7 6" opacity={ghostO * (1 - solid)} />}
      {solid > 0.001 && <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="8" fill={SURF} stroke={PRI} strokeWidth="2.6" opacity={solid} />}
      <Txt x={x - w * 0.22} y={y + 7} s={fs} w={900} o={textO * solid}>UPS</Txt>
      <Battery x={x + w * 0.24} y={y} w={w * 0.34} h={h * 0.36} fill={fill} o={bat * solid} hi={batHi} />
    </g>
  )
}
// CoreSW as a powered device: dark 0..1
function Core({ x, y, s, t, reduced, dark = 0, hi = 0, o = 1 }) {
  return (
    <g opacity={o * (1 - 0.68 * clamp(dark))}>
      <Dev type="switch" x={x} y={y} s={s} t={t} reduced={reduced} hi={hi} stroke={PRI} />
      {dark > 0.4 && <g transform={`translate(${x} ${y}) scale(${s})`}>{[-36, -24, -12, 0, 12, 24, 36].map(dx => <rect key={dx} x={dx - 4.5} y="4" width="9" height="8" rx="1" fill={SURF} />)}</g>}
    </g>
  )
}

// KindTabs({ P, named: [0..1 ×3], hi: [ ], active (an index or a list), preview (0..1: the unspoken names show at 40%), dimmed: [ ], pos: [[x, y] ×3], o })
const KINDS = ['standby', 'line-interactive', 'online']
const TAB = { d: { w: 184, x: [280, 480, 680], y: 46 }, p: { w: 160, x: [104, 270, 436], y: 46 } }
function KindTabs({ P, o = 1, named = [0, 0, 0], hi = [0, 0, 0], active = -1, preview = 0, dimmed = [0, 0, 0], pos }) {
  if (!(o > 0.001)) return null
  const T = TAB[P ? 'p' : 'd'], fs = fsOf(P)
  return (
    <g opacity={o} data-obj="tabs">
      {KINDS.map((k, i) => {
        const x = pos ? pos[i][0] : T.x[i], y = pos ? pos[i][1] : T.y, act = Array.isArray(active) ? active.includes(i) : active === i
        return (
          <g key={k} opacity={1 - 0.6 * clamp(dimmed[i])}>
            {glowR(x - T.w / 2, y - 16, T.w, 32, hi[i], 16)}
            <rect x={x - T.w / 2} y={y - 16} width={T.w} height="32" rx="16" fill={act ? tint(WARN, 16) : SURF} stroke={named[i] > 0.5 ? PRI : SEC} strokeWidth={act ? 3 : 2.2} strokeDasharray={named[i] > 0.5 ? undefined : '6 5'} />
            <Txt x={x} y={y + 7} s={fs} w={800} o={Math.max(named[i], 0.4 * preview)}>{k}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// problems: ups-problems
// ====================================================================================================================
// VoltTrace({ P, t, reduced, drawP (0..1 along), k: [blackout, sag, brownout, surge, noise] 0..1 }) — the voltage LEVEL, five zones
const VT = {
  d: { x0: 60, x1: 900, y0: 200, y1: 440, norm: 292, zero: 400, sag: 360, brown: 334, peak: 216, name: 466, sub: 430, mark: 224 },
  p: { x0: 24, x1: 516, y0: 200, y1: 400, norm: 286, zero: 362, sag: 332, brown: 314, peak: 220, name: 428, sub: 388, mark: 220 },
}
const NOISE = [0, -0.7, 0.5, -0.3, 0.9, -0.9, 0.35, -0.55, 0.8, -0.2, 0.6, -1, 0.45, -0.6, 1, -0.4, 0.7, -0.8, 0.25, -0.5, 0.85, -0.65, 0.4, 0]
const ZONE = ['blackout', 'sag', 'brownout', 'surge', 'noise']
function VoltTrace({ P, o = 1, t = 0, reduced, drawP = 1, k = [0, 0, 0, 0, 0], names = [], subs = [], zoneO = 0, zo = [1, 1, 1, 1, 1], hi = [0, 0, 0, 0, 0], mark = [] }) {
  if (!(o > 0.001)) return null
  const V = VT[P ? 'p' : 'd'], zw = (V.x1 - V.x0) / 5, fs = fsOf(P), n = V.norm
  const lv = (y, i) => mix(n, y, clamp(k[i]))
  const shift = reduced ? 0 : Math.floor(clock(t) * 14) % (NOISE.length - 2)
  const seg = i => {
    const a = V.x0 + i * zw, f = q => a + zw * q
    if (i === 0) return [[a, n], [f(0.24), n], [f(0.27), lv(V.zero, 0)], [f(0.73), lv(V.zero, 0)], [f(0.76), n], [a + zw, n]]
    if (i === 1) return [[a, n], [f(0.36), n], [f(0.44), lv(V.sag, 1)], [f(0.54), lv(V.sag, 1)], [f(0.62), n], [a + zw, n]]
    if (i === 2) return [[a, n], [f(0.1), n], [f(0.2), lv(V.brown, 2)], [f(0.86), lv(V.brown, 2)], [f(0.95), n], [a + zw, n]]
    if (i === 3) return [[a, n], [f(0.44), n], [f(0.5), lv(V.peak, 3)], [f(0.56), n], [a + zw, n]]
    return [[a, n], ...NOISE.map((_, j) => [f(0.08 + (0.84 * j) / (NOISE.length - 1)), n + (j === 0 || j === NOISE.length - 1 ? 0 : NOISE[1 + ((j + shift) % (NOISE.length - 2))]) * (P ? 13 : 17) * clamp(k[4])]), [a + zw, n]]
  }
  return (
    <g opacity={o} data-obj="voltage trace">
      <rect x={V.x0} y={V.y0} width={V.x1 - V.x0} height={V.y1 - V.y0} rx="8" fill={SURF} stroke={SEC} strokeWidth="2.2" />
      {zoneO > 0.001 && [0, 1, 2, 3, 4].map(i => (
        <g key={i} opacity={zoneO}>
          {glowR(V.x0 + i * zw + 4, V.y0 + 4, zw - 8, V.y1 - V.y0 - 8, hi[i], 5, WARN, 0)}
          {i > 0 && <line x1={V.x0 + i * zw} y1={V.y0 + 2} x2={V.x0 + i * zw} y2={V.y1 - 2} stroke={SEC} strokeWidth="1.8" strokeDasharray="6 6" />}
        </g>
      ))}
      <line x1={V.x0 + 3} y1={n} x2={V.x1 - 3} y2={n} stroke={SEC} strokeWidth="1.4" strokeDasharray="3 7" opacity="0.7" />
      {drawP > 0.001 && (drawP < 0.999
        ? <path d={dOf([[V.x0, n], [mix(V.x0, V.x1, drawP), n]])} fill="none" stroke={OK} strokeWidth="3.6" strokeLinecap="round" />
        : [0, 1, 2, 3, 4].map(i => <path key={i} d={dOf(seg(i))} fill="none" stroke={k[i] > 0.02 ? WARN : OK} strokeWidth="3.6" strokeLinejoin="round" opacity={zo[i]} />))}
      {[0, 1, 2, 3, 4].map(i => {
        const cx = V.x0 + (i + 0.5) * zw
        return (
          <g key={`n${i}`} opacity={zo[i]}>
            <Line x={cx} y={V.name} text={ZONE[i]} s={fs} w={800} anchor="middle" o={dflt(names[i], 0)} hi={hi[i]} />
            {subs[i] && <Line x={cx} y={V.sub} text={subs[i][0]} s={fs} w={700} anchor="middle" o={subs[i][1]} halo={false} />}
            {mark[i] && mark[i][1] > 0.001 && (mark[i][0] === 'ok' ? <OkDisc x={cx + zw * 0.33} y={V.mark} s={0.9} o={mark[i][1]} /> : <QPill x={cx + zw * 0.33} y={V.mark} s={0.86} o={mark[i][1]} />)}
          </g>
        )
      })}
    </g>
  )
}
function UpsProblems({ A, P }) {
  const R = A.reduced, on = k => A.on(k), t = A.t, fs = fsOf(P), V = VT[P ? 'p' : 'd']
  const y = 116, X = P ? [80, 270, 460] : [130, 480, 830], bw = P ? 104 : 128, bh = P ? 50 : 60, cs = P ? 0.8 : 1
  const back = A.p('ups6', 0.35), away = A.p('away1', 0.45)
  const solid = on('ups6') ? back : A.p('between0', 0.35) * (1 - away)
  const bat = on('ups6') ? back : A.p('battery0', 0.3) * (1 - away)
  const failed = A.b === 0 && on('fails0'), range = A.b === 0 && on('range0')
  const wallLamp = failed && !range ? 0 : 1
  const flick = range ? 0.55 + 0.45 * Math.sin(clock(t, R) * 17) : 0
  const noUps = away * (1 - back)
  const flickBoot = Math.max(plateau(A, 'reboot3', 0.35), plateau(A, 'reboot3', 0.3, 0.6))
  const dark = noUps > 0.5 ? Math.max(A.p('blackout2', 0.35, 0.25) * fo(A, 'low3', 0.3), flickBoot, plateau(A, 'off5', 0.8)) : 0
  const live = 1 - clamp(dark * 2)
  const half = cs * 54
  const w1 = [[X[0] + 20, y], [X[1] - bw / 2, y]], w2 = [[X[1] + bw / 2, y], [X[2] - half, y]], wAll = [[X[0] + 20, y], [X[2] - half, y]], wb = [[X[1] + bw * 0.24, y], [X[1] + bw / 2, y], [X[2] - half, y]]
  const low = Math.max(A.p('low3', 0.3) * fo(A, 'high4', 0.25), A.p('both5', 0.25) * fo(A, 'ups6', 0.3)), high = fi(A, 'high4', 0.25) * fo(A, 'mix5', 0.3), low2 = A.p('brownout3', 0.25)
  const dimO = on('mix5') ? mix(1, 0.35, A.p('mix5', 0.4)) : 1, all = A.p('ups6', 0.4)
  const z0 = mix(mix(dimO, 1, A.p('blink5', 0.3)), 1, all), zx = mix(dimO, 1, all)
  const replay = A.since('off5'), k0 = Number.isFinite(replay) && replay >= 0 && replay < 0.9 ? clamp((replay - 0.12) / 0.5) : A.p('blackout2', 0.5)
  const zw = (V.x1 - V.x0) / 5, xh = V.x0 + 3 * zw + (P ? 18 : 28)
  // the effect line: one line, or two on the phone
  const eff = [
    [on('stops2') ? 1 : 0, fo(A, 'low3', 0.3), ['everything goes down', on('config2') ? 'unsaved config lost' : ''], 'stops2'],
    [on('reboot3') ? 1 : 0, fo(A, 'high4', 0.3), ['can reboot, odd behavior'], 'reboot3'],
    [on('damage4') ? 1 : 0, fo(A, 'noise4', 0.3), ['can damage power supplies'], 'damage4'],
    [on('errors4') ? 1 : 0, fo(A, 'mix5', 0.3), ['errors,', 'stress on power supplies'], 'errors4'],
  ]
  // the peak and the fuzz ride the wire into the box
  const ride = (d, kind) => {
    const s = A.since('guards6') - d
    if (!Number.isFinite(s) || s < 0 || s > 1.15) return null
    const q = R ? 0.5 : s / 1.15, x = mix(w1[0][0] + 26, w1[1][0] - 18, q), H = P ? 26 : 32
    return <g key={kind + d} transform={`translate(${x} ${y})`} opacity={clamp(q * 8) * clamp((1 - q) * 6)}>{kind === 'peak' ? <path d={`M -14 0 L -4 0 L 0 ${-H} L 4 0 L 14 0`} fill="none" stroke={WARN} strokeWidth="3.6" strokeLinejoin="round" /> : <path d="M -20 0 L -15 -10 L -10 9 L -5 -11 L 0 8 L 5 -9 L 10 11 L 15 -8 L 20 0" fill="none" stroke={WARN} strokeWidth="3.2" strokeLinejoin="round" />}</g>
  }
  const winO = io(A, 'inside4', 'noise4', 0.25)
  // b0: only the chain is on screen, lower and a little larger; it climbs to its place when the trace is named
  const rise = A.b === 0 ? 0 : A.p('mains1', 0.6, 0, easeInOut), z = P ? 1 : mix(1.12, 1, rise), scopeO = A.b === 0 ? 0 : A.p('mains1', 0.4, 0.55)
  return (
    <g><g transform={P ? 'translate(0 46)' : undefined}>
      <g transform={`translate(${(480 * (1 - z)).toFixed(2)} ${((P ? 130 : 134) * (1 - rise)).toFixed(2)}) scale(${z.toFixed(4)})`}>
      {/* the chain */}
      {noUps < 0.999 && <g opacity={1 - noUps}><Wire pts={w1} w={3.6} c={failed && !range ? SEC : range ? WARN : PRI} o={failed && !range ? 0.35 : range ? 0.35 + 0.65 * flick : 0.75} /><Wire pts={w2} w={3.6} c={PRI} o={0.75} /></g>}
      {noUps > 0.001 && <Wire pts={wAll} w={3.6} c={PRI} o={noUps * (live > 0.5 ? 0.75 : 0.3)} />}
      {noUps < 0.5 && !failed && <Dots pts={w1} t={t} reduced={R} o={0.95} />}
      {noUps < 0.5 && !failed && !on('battery6') && <Dots pts={w2} t={t} reduced={R} o={0.95} />}
      {noUps < 0.5 && failed && <Dots pts={wb} t={t} reduced={R} o={1} />}
      {noUps < 0.5 && on('battery6') && <Dots pts={wb} t={t} reduced={R} o={1} r={4.2} />}
      {noUps > 0.5 && live > 0.5 && <Dots pts={wAll} t={t} reduced={R} o={0.95} />}
      <Outlet x={X[0]} y={y} r={P ? 18 : 20} lamp={noUps > 0.5 && dark > 0.5 && flickBoot < 0.5 ? 0 : wallLamp} warn={range && flick < 0.6 ? 1 : 0} />
      <UpsBox P={P} x={X[1]} y={y} w={bw} h={bh} solid={solid} textO={1} bat={bat} fill={A.b === 0 ? A.p('battery0', 1.1, 0.1, easeInOut) * (failed ? 1 - 0.12 * A.p('fails0', 3) : 1) : 1} ghostO={noUps > 0.01 ? mix(1, 0.3, noUps) : 1} hi={Math.max(pk(A, 'between0', 0.9), pk(A, 'depends6', 1.2))} batHi={Math.max(pk(A, 'battery6', 1.2), pk(A, 'runs0', 0.6))} />
      <Core x={X[2]} y={y} s={cs} t={t} reduced={R} dark={dark} hi={Math.max(pk(A, 'runs0', 0.6), 0)} />
      <Line x={X[2]} y={P ? 164 : 164} text="CoreSW" s={fs} w={800} anchor="middle" />
      {P
        ? <Line x={X[0] + 6} y={164} text={on('mains1') ? 'wall = mains' : 'wall power'} s={fs} w={700} anchor="middle" hi={pk(A, 'mains1', 1.2)} />
        : <Line x={X[0]} y={164} text={on('mains1') ? 'wall power = mains' : 'wall power'} s={fs} w={700} anchor="middle" hi={pk(A, 'mains1', 1.2)} />}
      {/* the name */}
      {P
        ? <g opacity={fi(A, 'stands0', 0.2) * (1 - away)}><Line x={270} y={164} text="uninterruptible" p={A.p('stands0', 0.6, 0, lin)} s={fs} w={700} anchor="middle" /><Line x={270} y={188} text="power supply" p={A.p('stands0', 0.5, 0.5, lin)} s={fs} w={700} anchor="middle" /></g>
        : <Line x={480} y={172} text="uninterruptible power supply" p={A.p('stands0', 1, 0, lin)} s={fs} w={700} anchor="middle" o={fi(A, 'stands0', 0.1) * (1 - away)} />}
      <Line x={X[1]} y={P ? 82 : 76} text="no UPS" s={fs} w={800} anchor="middle" o={noUps} hi={pk(A, 'away1', 1.2, 0.2)} />
      <Line x={X[1]} y={P ? 164 : 172} text={P ? 'which kind?' : 'UPS: which kind?'} s={fs} w={800} anchor="middle" o={fi(A, 'depends6', 0.2)} hi={pk(A, 'depends6', 1.2)} />
      {/* inside CoreSW */}
      {winO > 0.001 && (() => { const W = P ? 136 : 152, cx = P ? 444 : 830, y0 = P ? 44 : 34; return (
        <g opacity={winO} data-obj="window"><path d={`M ${X[2] - 16} ${y0 + 36} L ${X[2]} ${y - 20 * cs} L ${X[2] + 16} ${y0 + 36} Z`} fill={SURF} stroke={PRI} strokeWidth="2" /><rect x={cx - W / 2} y={y0} width={W} height="36" rx="7" fill={SURF} stroke={PRI} strokeWidth="2.4" /><Txt x={cx} y={y0 + 25} s={fs} w={800}>power supply</Txt></g>) })()}
      {/* the peak and the fuzz, and the level line that leaves */}
      {ride(0, 'peak')}{ride(0.9, 'fuzz')}{ride(1.9, 'peak')}{ride(2.8, 'fuzz')}
      {on('guards6') && <Wire pts={w2} w={5} c={OK} p={A.p('guards6', 0.7, 0.9)} o={fo(A, 'low6', 0.4) * 0.9} />}
      </g>
      <VoltTrace
        o={scopeO} P={P} t={t} reduced={R} drawP={A.p('trace1', 1.2, 0, easeInOut)} zoneO={fi(A, 'wrong1', 0.18)}
        k={[k0, A.p('dip3', 0.6), A.p('brownout3', 0.7, 0.2), A.p('surge4', 0.4), A.p('noise4', 0.4)]} zo={[z0, 1, 1, zx, zx]}
        hi={[Math.max(pk(A, 'blackout2', 1), pk(A, 'blink5', 1)), Math.max(pk(A, 'sag3', 1), pk(A, 'short5', 1)), Math.max(pk(A, 'brownout3', 1), pk(A, 'long5', 1)), pk(A, 'surge4', 1), pk(A, 'noise4', 1)].map(v => 0.7 * v)}
        names={[fi(A, 'blackout2', 0.15), fi(A, 'sag3', 0.15), fi(A, 'brownout3', 0.15), fi(A, 'surge4', 0.15), fi(A, 'noise4', 0.15)]}
        subs={[['1 s', fi(A, 'short5k2', 0.12)], on('short5') ? ['short', 1] : ['seconds', fi(A, 'seconds3', 0.15)], on('long5') ? ['long', 1] : ['minutes', fi(A, 'minutes3', 0.15)]]}
        mark={[['ok', fi(A, 'battery6', 0.3)], ['q', fi(A, 'low6', 0.3)], ['q', fi(A, 'low6', 0.3, 0.15)], ['ok', fi(A, 'noise6', 0.3)], ['ok', fi(A, 'noise6', 0.3, 0.15)]]}
      />
      {/* the axis */}
      <Line x={V.x0 + 14} y={V.y0 + 24} text="voltage" s={fs} w={700} fill={SEC} o={fi(A, 'voltage1', 0.2) * fo(A, 'surge4', 0.3)} halo={false} hi={pk(A, 'voltage1', 1)} />
      <Line x={V.x0 + 14} y={V.norm - 10} text="120 V" s={fs} w={800} o={fi(A, 'twenty1', 0.2) * fo(A, 'blackout2', 0.3)} halo={false} hi={pk(A, 'twenty1', 1)} />
      {(() => { const o = fi(A, 'strong1', 0.2) * fo(A, 'away1', 0.3); if (!(o > 0.001)) return null; const x = P ? 190 : 330, a = V.norm - (P ? 50 : 58), b = V.norm + (P ? 56 : 66), k = A.p('strong1', 0.5); return (
        <g opacity={o}><path d={`M ${x} ${mix(V.norm, a, k)} L ${x} ${mix(V.norm, b, k)} M ${x - 8} ${mix(V.norm, a, k) + 10} L ${x} ${mix(V.norm, a, k)} L ${x + 8} ${mix(V.norm, a, k) + 10} M ${x - 8} ${mix(V.norm, b, k) - 10} L ${x} ${mix(V.norm, b, k)} L ${x + 8} ${mix(V.norm, b, k) - 10}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <Line x={x + 16} y={a + 18} text="stronger" s={fs} w={700} halo={false} o={A.p('strong1', 0.2, 0.3)} /><Line x={x + 16} y={b - 6} text="weaker" s={fs} w={700} halo={false} o={A.p('strong1', 0.2, 0.3)} /></g>) })()}
      {[[low, V.x0 + 1.49 * zw, 1, 'low'], [Math.min(low, low2), V.x0 + 2.53 * zw, 1, 'low'], [high, xh, -1, 'high']].map(([o, x, d, text], i) => o > 0.001 && (() => {
        const a = d > 0 ? V.norm - 34 : V.norm - 8, b = d > 0 ? V.norm - 8 : V.norm - 33 // low: pointing down at the dip, from above the line
        return <g key={i} opacity={o}><path d={`M ${x} ${a} L ${x} ${b} M ${x - 7} ${b - d * 10} L ${x} ${b} L ${x + 7} ${b - d * 10}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><Line x={x} y={V.norm - 42} text={text} s={fs} w={800} anchor="middle" halo /></g>
      })())}
      <Line x={V.x0 + zw / 2} y={V.y0 + 28} text="our blink" s={fs} w={800} anchor="middle" o={fi(A, 'blink5', 0.15) * fo(A, 'ups6', 0.3)} hi={pk(A, 'blink5', 1.2)} />
      {eff.map(([a, b, L, key]) => a * b > 0.001 && (P
        ? L.map((l, i) => l && <Line key={key + i} x={270} y={470 + 26 * i} text={l} p={i && key === 'stops2' ? 1 : A.p(key, 0.4, i * 0.3, lin)} s={fs} w={800} anchor="middle" o={b} />)
        : <Line key={key} x={480} y={502} text={L.filter(Boolean).join(key === 'stops2' ? ' · ' : ' ')} p={key === 'stops2' && !on('config2') ? A.p(key, 0.4, 0, lin) : A.p(key, 0.6, 0, lin)} s={fs} w={800} anchor="middle" o={b} />))}
      </g>
      <KindTabs P={P} o={A.p('three6', 0.18)} preview={1} hi={[0, 1, 2].map(i => pk(A, 'three6', 0.8, i * 0.12))} />
    </g>
  )
}
// ====================================================================================================================
// types: ups-types
// ====================================================================================================================
// a sine line along a straight stretch (AC): horizontal from x0 to x1 at y, or vertical when `vert`
const sinePath = (x0, x1, y, amp, len, ph = 0, vert = false) => {
  const n = Math.max(2, Math.round(Math.abs(x1 - x0) / 4))
  return Array.from({ length: n + 1 }, (_, i) => { const u = x0 + ((x1 - x0) * i) / n, v = y + amp * Math.sin((2 * Math.PI * (u - x0)) / len - ph); return `${i ? 'L' : 'M'} ${(vert ? v : u).toFixed(1)} ${(vert ? u : v).toFixed(1)}` }).join(' ')
}
// WaveBadge({ x, y, kind 'ac' | 'dc' }) — the wire's shape in a small round-cornered badge
function WaveBadge({ x, y, kind = 'ac', o = 1, hi = 0, t = 0, reduced }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj={kind === 'ac' ? 'AC badge' : 'DC badge'}>
      {glowR(x - 17, y - 11, 34, 22, hi, 8)}
      <rect x={x - 17} y={y - 11} width="34" height="22" rx="8" fill={BG} stroke={SEC} strokeWidth="1.8" />
      {kind === 'ac'
        ? <path d={sinePath(x - 12, x + 12, y, 5.5, 12, clock(t, reduced) * 5)} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinecap="round" />
        : <path d={`M ${x - 11} ${y - 3} L ${x + 11} ${y - 3} M ${x - 11} ${y + 4} l 5 0 m 3.5 0 l 5 0 m 3.5 0 l 5 0`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinecap="round" />}
    </g>
  )
}
const PlugGlyph = ({ x, y, s = 1, o = 1, hi = 0 }) => (o > 0.001 ? (
  <g opacity={o} data-obj="plug">{glowR(x - 20 * s, y - 22 * s, 40 * s, 44 * s, hi, 8)}<g transform={`translate(${x} ${y}) scale(${s})`} fill={SURF} stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round"><path d="M -8 -20 L -8 -10 M 8 -20 L 8 -10" /><path d="M -14 -10 L 14 -10 L 14 0 Q 14 12 0 12 Q -14 12 -14 0 Z" /><path d="M 0 12 L 0 22" fill="none" /></g></g>
) : null)
const PartBox = ({ x0, y0, x1, y1, text, sub, s, o = 1, hi = 0, ghost = 0, subO = 1 }) => (o > 0.001 ? (
  <g opacity={o} data-obj="part">
    {glowR(x0, y0, x1 - x0, y1 - y0, hi, 8)}
    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="8" fill={SURF} stroke={ghost > 0.5 ? SEC : PRI} strokeWidth="2.6" strokeDasharray={ghost > 0.5 ? '7 6' : undefined} />
    <Txt x={(x0 + x1) / 2} y={(y0 + y1) / 2 + (sub ? -5 : 7)} s={s} w={800}>{text}</Txt>
    {sub && <Txt x={(x0 + x1) / 2} y={(y0 + y1) / 2 + 19} s={s} w={800} o={subO}>{sub}</Txt>}
  </g>
) : null)

// PowerPath: the inside of a UPS. mode 'standby' | 'interactive' | 'online' only changes the PATH; the parts never move.
const PP = {
  d: {
    ups: [172, 126, 776, 458], upsT: [190, 154],
    wall: [110, 260], wallName: [110, 306, 'middle'], direct: [[130, 260], [200, 260], [200, 198], [716, 198], [716, 224]], reg: [370, 164, 590, 232], first: [290, 300, 400, 348], inv: [560, 296, 670, 352], bat: [480, 398], batName: [480, 440, 'middle'],
    toFirst: [[130, 260], [200, 260], [200, 324], [290, 324]], bus1: [[400, 324], [480, 324], [480, 380]], bus2: [[480, 380], [480, 324], [560, 324]], bus: [[400, 324], [560, 324]], out: [[670, 324], [716, 324], [716, 294]],
    c: [[716, 232], [716, 288]], pivot: [760, 260], end: [[760, 260], [791, 260]], corner: [716, 260], core: [840, 260], coreName: [840, 306, 'middle'], cs: 0.9, gap: [840, 346, 'middle'],
    b: { direct: [290, 198], ac1: [245, 324], dc1: [440, 324], dc2: [520, 324], dcb: [480, 354], ac2: [694, 324] }, unused: [524, 405, 'start'], div: [[480, 150], [480, 280]], x: [480, 198], num: [[290, 300], [560, 296]], lvl: { in: [285, 198], out: [653, 198], sag: [[350, 198], [640, 198]], inT: [285, 0, 'middle'], outT: [653, 0, 'middle'] }, note: [474, 488],
  },
  p: {
    ups: [36, 158, 504, 544], upsT: [52, 186],
    wall: [270, 122], wallName: [298, 129, 'start'], direct: [[270, 140], [270, 184], [131, 184], [131, 488], [238, 488]], reg: [56, 300, 206, 366], first: [310, 216, 430, 262], inv: [310, 408, 430, 468], bat: [450, 338], batName: [450, 378, 'middle'],
    toFirst: [[270, 140], [270, 184], [370, 184], [370, 216]], bus1: [[370, 262], [370, 338], [426, 338]], bus2: [[426, 338], [370, 338], [370, 408]], bus: [[370, 262], [370, 408]], out: [[370, 468], [370, 488], [302, 488]],
    c: [[244, 488], [296, 488]], pivot: [270, 526], end: [[270, 526], [270, 548]], corner: [270, 488], core: [270, 566], coreName: [270, 606, 'middle'], cs: 0.94, gap: [334, 526, 'start'],
    b: { direct: [131, 240], ac1: [320, 184], dc1: [370, 292], dc2: [370, 382], ac2: [336, 488] }, unused: [450, 403, 'middle'], div: [[56, 333], [206, 333]], x: [131, 333], num: [[310, 216], [310, 408]], lvl: { in: [131, 242], out: [131, 427], sag: [[131, 290], [131, 430]], inT: [168, 249, 'start'], outT: [150, 434, 'start'] }, note: [270, 642],
  },
}
// a bump of voltage riding the wire: d −1 = up (too high), 1 = down (sagging), 0 = level
const RideLevel = ({ x, y, d, vert, o, len = 40, amp = 25 }) => (
  <g opacity={o} data-obj="voltage level" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})${vert ? ' rotate(90)' : ''}`}><path d={`M ${-len} 0 L ${len} 0`} stroke={BG} strokeWidth="11" /><path d={`M ${-len} 0 L ${-len * 0.55} ${d * amp} L ${len * 0.55} ${d * amp} L ${len} 0`} fill="none" stroke={d ? WARN : OK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" /></g>
)

const JOBS = [['PCs, home'], ['closets, small racks'], ['data centers', 'no flicker allowed', 'poor power']]

function UpsTypes({ A, P }) {
  const R = A.reduced, t = A.t, on = k => A.on(k), fs = fsOf(P), T = clock(t, R)
  // ---- AcDc (b0–b1) ----
  const cardsO = fo(A, 'standby2', 0.35)
  const C = P
    ? { c1: [24, 96, 516, 250], c2: [24, 410, 516, 564], box: [190, 300, 350, 360], t1: [44, 128], t2: [44, 442], out: [72, 186], sine: [110, 490, 186], bat: [270, 524], plug: [446, 330], plugT: [446, 384], q1: [44, 282, 'start'], q2: [104, 336], wave: [200, 275] }
    : { c1: [60, 100, 390, 300], c2: [570, 100, 900, 300], box: [405, 170, 555, 230], t1: [84, 136], t2: [594, 136], out: [112, 200], sine: [150, 372, 200], bat: [850, 200], plug: [480, 380], plugT: [480, 436], q1: [225, 340, 'middle'], q2: [480, 142], wave: [330, 333] }
  const invBox = A.p('inverter1', 0.3), conv = A.p('turns1', 1, 0, easeInOut)
  const ph = T * 6
  const dcP = A.p('one0', 0.7, 0, easeInOut)
  // ---- PowerPath (b2–b7) ----
  const M = PP[P ? 'p' : 'd']
  const ppIn = A.p('standby2', 0.6, 0.35), back = A.p('standby6', 0.4) // b6 is about the two kinds that switch: the circuit behind turns back into theirs
  const li = on('standby6'), online = A.p('online4', 0.6, 0.25) * (1 - back)
  const mode2 = on('lineinteractive3'), mode3 = on('online4')
  const wallDead = li ? false : mode3 ? on('fails5') : mode2 ? on('blackout3') : on('fails2')
  const lampO = wallDead ? 0 : 1
  const arm = li ? 1 - A.p('standby6', 0.3) : mode3 ? 1 : mode2 ? (1 - A.p('lineinteractive3', 0.3)) + A.p('switches3', 0.25) : A.p('switches2', 0.3)
  const onBat = li ? false : mode3 ? on('fails5') : mode2 ? on('switches3') : on('inverter2') || on('switches2')
  const ppO = ppIn * fo(A, 'match8', 0.4), q6 = A.p('question6', 0.45)
  const rest = P ? 1 - q6 : mix(1, 0.3, q6)
  const armTip = [mix(M.c[0][0], M.c[1][0], clamp(arm)), mix(M.c[0][1], M.c[1][1], clamp(arm))]
  const directO = 1 - 0.75 * online, conI = online > 0.5
  const flowDirect = on('straight2') && !wallDead && !conI && !(mode3 && online > 0.2)
  const trickle = on('charged2') && !wallDead && !conI
  const outPts = conI ? [...M.out, M.corner, M.pivot, M.end[1]] : [...M.out, M.pivot, M.end[1]]
  const draw = (pts, d = 0) => partialPts(pts, clamp((ppIn * 1.4 - d) / 1))
  const regO = A.p('regulation3', 0.35) * (1 - A.p('online4', 0.4) * (1 - back))
  // what the voltage looks like on the wire: standby passes a sag straight on; line-interactive takes a low (then a high) level in and sends a normal one out
  const lvIn = io(A, 'boosts3', 'blackout3', 0.25), lvHigh = on('trims3'), lvOut = fi(A, 'boosts3', 0.25, 0.5) * fo(A, 'blackout3', 0.25)
  const sagP = R ? 1 : A.p('sag2', 2, 0, easeInOut), sagO = io(A, 'sag2', 'fails2', 0.2)
  const note = on('sag4') ? 'sag: rebuilt' : on('without3') ? 'sag: boosted, no battery' : on('boosts3') ? 'sag: boosted' : 'sag: not corrected'
  const noteO = Math.max(io(A, 'sag2', 'lineinteractive3', 0.2), io(A, 'boosts3', 'online4', 0.2), io(A, 'sag4', 'question6', 0.2))
  const gapO = Math.max(mode2 ? fo(A, 'lineinteractive3', 0.3) : fi(A, 'few2', 0.15), fi(A, 'few3', 0.15) * fo(A, 'online4', 0.3), fi(A, 'none5', 0.15) * fo(A, 'question6', 0.3))
  const gapText = on('none5') ? 'gap: none' : 'gap: a few ms'
  const gapHi = Math.max(pk(A, 'few2', 0.9), pk(A, 'few3', 0.7), pk(A, 'none5', 0.9), pk(A, 'fact5', 1.6))
  const subO = (k, k2) => fi(A, k, 0.2) * fo(A, k2, 0.3)
  // ---- the gap against the reservoir (b6–b7) ----
  const rulO = fi(A, 'question6', 0.3, 0.2) * fo(A, 'match8', 0.4)
  const s7 = A.since('charge7'), smallDrain = Number.isFinite(s7) ? 0.24 * Math.sin(Math.PI * clamp((s7 - 0.4) / 1.6)) : 0
  const level = clamp(1 - smallDrain - 0.45 * A.p('cant7', 1.2, 0, easeInOut) - 0.55 * A.p('second7', 1.1, 0, easeInOut) + 1.0 * A.p('weighed7', 0.7))
  const resWarn = level < 0.7 && on('cant7') && !on('weighed7')
  const cant = on('cant7') && !on('weighed7')
  const rideO = fi(A, 'usually7', 0.2), CX = P ? 270 : M.core[0], CY = P ? mix(M.core[1], 190, q6) : M.core[1]
  const res = P ? { x: 190, y: 272, w: 160, h: 24 } : { x: 780, y: 196, w: 120, h: 20 }
  // ---- the job cards (b8–b9) ----
  const jobs = A.p('match8', 0.6, 0.3, easeInOut), jobO = fi(A, 'match8', 0.35, 0.35)
  const TT = TAB[P ? 'p' : 'd']
  const cardAt = i => (P ? { x: 24, y: 84 + 184 * i, w: 492, h: 168 } : { x: 46 + 294 * i, y: 78, w: 280, h: 380 })
  const pos = [0, 1, 2].map(i => { const c = cardAt(i); return P ? [mix(TT.x[i], 116, jobs), mix(46, c.y + 28, jobs)] : [mix(TT.x[i], 186 + 294 * i, jobs), mix(46, 112, jobs)] })
  const active = on('match8') ? -1 : on('question6') ? (on('line6') ? [0, 1] : li ? 0 : -1) : mode3 ? 2 : mode2 ? 1 : on('standby2') ? 0 : -1
  const cardHi = [0, Math.max(pk(A, 'regulation9', 2), pk(A, 'switches9', 2)), Math.max(pk(A, 'online9', 1.6), pk(A, 'inverter9', 1.8), pk(A, 'transfer9', 1.4))]
  const coin = (i, j) => A.p('price8', 0.25, 0.18 * i + 0.1 * j)
  const lineO = [[fi(A, 'pcs8', 0.15)], [fi(A, 'closets8', 0.15)], [fi(A, 'data8', 0.15), fi(A, 'flicker8', 0.15), fi(A, 'poor8', 0.12)]]
  return (
    <g>
      {/* AC and DC */}
      {cardsO > 0.001 && (
        <g opacity={cardsO}>
          {[[C.c1, 'ac0'], [C.c2, 'battery0']].map(([c, k]) => <g key={k}>{glowR(c[0], c[1], c[2] - c[0], c[3] - c[1], 0.6 * pk(A, k, 1), 12)}<rect x={c[0]} y={c[1]} width={c[2] - c[0]} height={c[3] - c[1]} rx="12" fill="none" stroke={SEC} strokeWidth="2.4" /></g>)}
          <Line x={C.t1[0]} y={C.t1[1]} text="Wall: AC" s={fs} w={800} o={fi(A, 'ac0', 0.15)} hi={pk(A, 'ac0', 1)} />
          <Outlet x={C.out[0]} y={C.out[1]} r={P ? 18 : 20} o={fi(A, 'ac0', 0.25)} />
          {on('reverses0') && <path d={sinePath(C.sine[0], mix(C.sine[0], C.sine[1], A.p('reverses0', 0.9, 0, easeInOut)), C.sine[2], P ? 24 : 30, P ? 76 : 74, ph)} fill="none" stroke={PRI} strokeWidth="3.8" strokeLinecap="round" />}
          <Battery x={C.bat[0]} y={C.bat[1]} w={P ? 56 : 58} h={P ? 30 : 32} o={fi(A, 'battery0', 0.3)} hi={pk(A, 'battery0', 1)} />
          <Line x={C.t2[0]} y={C.t2[1]} text="Battery: DC" s={fs} w={800} o={fi(A, 'dc0', 0.15)} hi={pk(A, 'dc0', 1)} />
          {/* the flat line, then on into the box */}
          {dcP > 0.001 && (() => {
            const a = P ? [270, 504] : [816, 200], m = P ? [270, 424] : [592, 200], b = P ? [270, 362] : [557, 200]
            const e = conv > 0 ? [mix(m[0], b[0], clamp(conv * 2.5)), mix(m[1], b[1], clamp(conv * 2.5))] : [mix(a[0], m[0], dcP), mix(a[1], m[1], dcP)]
            const pulse = R ? 0.6 : (T / 1.2) % 1, q = [mix(a[0], e[0], pulse), mix(a[1], e[1], pulse)]
            return <g><path d={dOf([a, e])} stroke={PRI} strokeWidth="3.8" strokeLinecap="round" /><path d={P ? `M ${e[0] - 9} ${e[1] + 11} L ${e[0]} ${e[1]} L ${e[0] + 9} ${e[1] + 11}` : `M ${e[0] + 11} ${e[1] - 9} L ${e[0]} ${e[1]} L ${e[0] + 11} ${e[1] + 9}`} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />{dcP >= 1 && <path d={P ? `M ${q[0] - 6} ${q[1] + 6} L ${q[0]} ${q[1]} L ${q[0] + 6} ${q[1] + 6}` : `M ${q[0] + 6} ${q[1] - 6} L ${q[0]} ${q[1]} L ${q[0] + 6} ${q[1] + 6}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" />}</g>
          })()}
          <rect x={C.box[0]} y={C.box[1]} width={C.box[2] - C.box[0]} height={C.box[3] - C.box[1]} rx="8" fill={BG} stroke={SEC} strokeWidth="2.4" strokeDasharray="7 6" opacity={1 - invBox} />
          <QPill x={(C.box[0] + C.box[2]) / 2} y={(C.box[1] + C.box[3]) / 2} o={fi(A, 'translation0', 0.25) * (1 - invBox)} s={1 + 0.25 * pk(A, 'translation0', 0.9)} />
          <PartBox x0={C.box[0]} y0={C.box[1]} x1={C.box[2]} y1={C.box[3]} text="inverter" s={fs} o={invBox} hi={Math.max(pk(A, 'inverter1', 1), pk(A, 'when1', 1.2))} />
          {conv > 0.4 && (P
            ? <path d={sinePath(352, mix(352, 420, clamp((conv - 0.4) / 0.6)), 330, 9, 24, ph)} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />
            : <path d={sinePath(232, mix(232, 352, clamp((conv - 0.4) / 0.6)), 480, 13, 40, ph, true)} fill="none" stroke={PRI} strokeWidth="3.6" strokeLinecap="round" />)}
          <PlugGlyph x={C.plug[0]} y={C.plug[1]} s={P ? 1.05 : 1.25} o={A.p('plug0', 0.18)} hi={pk(A, 'plug0', 0.8)} />
          <Line x={C.plugT[0]} y={C.plugT[1]} text="needs AC" s={fs} w={800} anchor="middle" o={A.p('plug0', 0.18)} />
          <g opacity={A.p('voltage1', 0.25)}>
            <OnPill x={P ? 54 : 212} y={C.q1[1]} text="bad voltage?" s={fs} w={800} anchor={P ? 'start' : 'middle'} stroke={WARN} pad={10} hi={pk(A, 'voltage1', 1.4)} />
            <path d={P ? 'M 206 274 L 218 274 L 224 284 L 238 284 L 244 274 L 252 274 L 257 262 L 262 274 L 274 274' : 'M 300 333 L 312 333 L 318 343 L 332 343 L 338 333 L 346 333 L 351 321 L 356 333 L 368 333'} fill="none" stroke={WARN} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          </g>
          <g opacity={A.p('when1', 0.2)}>
            <OnPill x={P ? 98 : 464} y={P ? 337 : 143} text="when?" s={fs} w={800} stroke={WARN} pad={10} hi={pk(A, 'when1', 1.4)} />
            <StoryGlyph kind="stopwatch" x={P ? 158 : 526} y={P ? 330 : 136} s={0.9} />
          </g>
        </g>
      )}
      {/* the inside of a UPS */}
      {ppO > 0.001 && (
        <g opacity={ppO}>
          {rest > 0.001 && (
            <g opacity={rest}>
              <g opacity={0.8 * ppIn} data-obj="UPS case"><rect x={M.ups[0]} y={M.ups[1]} width={M.ups[2] - M.ups[0]} height={M.ups[3] - M.ups[1]} rx="16" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="4 7" /><Txt x={M.upsT[0]} y={M.upsT[1]} s={fs} w={800} anchor="start" fill={SEC}>UPS</Txt></g>
              <Wire pts={draw(M.direct)} w={3.4} c={PRI} o={(wallDead ? 0.3 : 0.75) * directO} dash={conI} />
              <Wire pts={draw(M.toFirst)} w={3.4} c={PRI} o={wallDead ? 0.3 : 0.75} />
              <Wire pts={draw(M.bus, 0.3)} w={3.4} c={PRI} o={0.75} /><Wire pts={draw(M.bus1.slice(1), 0.3)} w={3.4} c={PRI} o={0.75} />
              <Wire pts={draw(M.out, 0.3)} w={3.4} c={PRI} o={0.75} />
              <Wire pts={draw(M.end, 0.4)} w={3.4} c={PRI} o={0.75} />
              {/* the switch */}
              <g opacity={ppIn}>
                {M.c.map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r="5" fill={BG} stroke={PRI} strokeWidth="2.4" opacity={i ? 1 - online : directO} />)}
                <line x1={M.pivot[0]} y1={M.pivot[1]} x2={armTip[0]} y2={armTip[1]} stroke={PRI} strokeWidth="5" strokeLinecap="round" opacity={1 - online} />
                {online > 0.001 && <Wire pts={[M.out[M.out.length - 1], M.corner, M.pivot]} w={3.4} c={PRI} o={0.75 * online} />}
                <circle cx={M.pivot[0]} cy={M.pivot[1]} r="5" fill={PRI} opacity={1 - online} />
              </g>
              {/* dots = power arriving */}
              {flowDirect && <Dots pts={[...M.direct, M.pivot, M.end[1]]} t={t} reduced={R} p={A.p('straight2', 1.2, 0, lin)} o={1} />}
              {trickle && <Dots pts={M.toFirst} t={t} reduced={R} speed={26} gap={34} r={3} o={0.8} />}
              {trickle && <Dots pts={M.bus1} t={t} reduced={R} speed={26} gap={34} r={3} o={0.8} />}
              {onBat && !conI && <Dots pts={[...M.bus2, ]} t={t} reduced={R} o={1} />}
              {onBat && !conI && <Dots pts={outPts} t={t} reduced={R} o={1} />}
              {conI && !wallDead && <Dots pts={M.toFirst} t={t} reduced={R} o={1} />}
              {conI && !wallDead && <Dots pts={M.bus} t={t} reduced={R} o={1} />}
              {conI && wallDead && <Dots pts={M.bus2} t={t} reduced={R} o={1} />}
              {conI && <Dots pts={outPts} t={t} reduced={R} o={1} />}
              {/* parts */}
              <Outlet x={M.wall[0]} y={M.wall[1]} r={P ? 18 : 20} lamp={lampO} o={ppIn} />
              <Line x={M.wallName[0]} y={M.wallName[1]} text="wall" s={fs} w={700} anchor={M.wallName[2]} o={ppIn} />
              <PartBox x0={M.reg[0]} y0={M.reg[1]} x1={M.reg[2]} y1={M.reg[3]} text="voltage" sub={P ? 'reg. (AVR)' : 'regulation (AVR)'} s={fs} o={regO} hi={Math.max(pk(A, 'regulation3', 1.2), 0.6 * pk(A, 'boosts3', 2.6), 0.6 * pk(A, 'trims3', 1.4))} />
              <PartBox x0={M.first[0]} y0={M.first[1]} x1={M.first[2]} y1={M.first[3]} text={on('becomes4') && !li ? 'AC → DC' : 'charger'} s={fs} o={ppIn} hi={Math.max(pk(A, 'charged2', 1), pk(A, 'becomes4', 1.2), pk(A, 'two4', 0.8))} />
              <PartBox x0={M.inv[0]} y0={M.inv[1]} x1={M.inv[2]} y1={M.inv[3]} text="inverter" sub="DC → AC" s={fs} o={ppIn} hi={Math.max(pk(A, 'inverter2', 1), pk(A, 'always4', 1.4), pk(A, 'turns4', 1.2), pk(A, 'two4', 0.8, 0.3), pk(A, 'same5', 1.4))} />
              <Battery x={M.bat[0]} y={M.bat[1]} w={P ? 48 : 54} h={P ? 28 : 32} fill={onBat && wallDead ? 1 - 0.12 * clamp((T % 12) / 12) : 1} o={ppIn} hi={Math.max(pk(A, 'charged2', 1), pk(A, 'battery5', 1.2), pk(A, 'without3', 1.2))} />
              <Line x={M.batName[0]} y={M.batName[1]} text="battery" s={fs} w={700} anchor={M.batName[2]} o={ppIn} />
              <Line x={M.unused[0]} y={M.unused[1]} text="not used" s={fs} w={700} anchor={M.unused[2]} hi={pk(A, 'without3', 1.2)} o={fi(A, 'without3', 0.2) * fo(A, 'blackout3', 0.25)} />
              {/* the wire's shape on every stretch */}
              <WaveBadge x={M.b.direct[0]} y={M.b.direct[1]} kind="ac" o={ppIn * directO * (1 - lvIn)} t={t} reduced={R} />
              <WaveBadge x={M.b.ac1[0]} y={M.b.ac1[1]} kind="ac" o={ppIn} t={t} reduced={R} hi={pk(A, 'becomes4', 1)} />
              <WaveBadge x={M.b.dc1[0]} y={M.b.dc1[1]} kind="dc" o={ppIn} hi={Math.max(pk(A, 'becomes4', 1, 0.5), pk(A, 'turns4', 1))} />
              <WaveBadge x={M.b.dc2[0]} y={M.b.dc2[1]} kind="dc" o={ppIn} hi={pk(A, 'turns4', 1)} />
              <WaveBadge x={M.b.ac2[0]} y={M.b.ac2[1]} kind="ac" o={ppIn} t={t} reduced={R} hi={pk(A, 'turns4', 1, 0.5)} />
              {sagO > 0.001 && <RideLevel x={mix(M.lvl.sag[0][0], M.lvl.sag[1][0], sagP)} y={mix(M.lvl.sag[0][1], M.lvl.sag[1][1], sagP)} d={P ? -1 : 1} vert={P} o={sagO} />}
              {lvIn > 0.001 && <g>
                <RideLevel x={M.lvl.in[0]} y={M.lvl.in[1]} d={(lvHigh ? -1 : 1) * (P ? -1 : 1)} vert={P} o={lvIn} />
                <Line x={M.lvl.inT[0]} y={P ? M.lvl.inT[1] : lvHigh ? 226 : 184} text={lvHigh ? 'high' : 'low'} s={fs} w={800} anchor={M.lvl.inT[2]} o={lvIn} hi={Math.max(pk(A, 'boosts3', 1), pk(A, 'trims3', 1))} />
                <RideLevel x={M.lvl.out[0]} y={M.lvl.out[1]} d={0} vert={P} o={lvOut} />
                <Line x={M.lvl.outT[0]} y={P ? M.lvl.outT[1] : 184} text="normal" s={fs} w={800} anchor={M.lvl.outT[2]} o={lvOut} hi={Math.max(pk(A, 'boosts3', 1, 0.5), pk(A, 'trims3', 1, 0.5))} />
              </g>}
              {/* online: two conversions, and no way straight through */}
              {M.num.map(([x, y], i) => { const o = fi(A, 'two4', 0.2, i * 0.3) * (1 - back); return o > 0.001 && <g key={i} opacity={o}><circle cx={x} cy={y} r="14" fill={PRI} /><Txt x={x} y={y + 7} s={fs} w={900} fill={BG}>{i + 1}</Txt></g> })}
              {(() => { const o = A.p('never4', 0.2) * (1 - back); return o > 0.001 && <g opacity={o}><path d={dOf(M.div)} stroke={SEC} strokeWidth="3" strokeDasharray="8 7" /><XBadge x={M.x[0]} y={M.x[1]} s={0.9} tone="neutral" /></g> })()}
            </g>
          )}
          {/* CoreSW */}
          <Core x={CX} y={CY} s={P ? mix(M.cs, 1.28, q6) : M.cs} t={t} reduced={R} dark={A.p('second7', 0.25, 0.95) * (1 - A.p('weighed7', 0.3, 0.2))} o={ppIn} hi={Math.max(pk(A, 'straight2', 1, 0.8), pk(A, 'restart6', 0.8), pk(A, 'question6', 1.2))} />
          <Line x={CX} y={P ? mix(M.coreName[1], 248, q6) : M.coreName[1]} text="CoreSW" s={fs} w={800} anchor="middle" o={ppIn} />
          <OnPill x={M.gap[0]} y={M.gap[1]} text={gapText} s={fs} w={800} anchor={M.gap[2]} o={gapO} hi={gapHi} stroke={on('none5') ? OK : WARN} pad={10} />
          <OnPill x={M.note[0]} y={M.note[1]} text={note} s={fs} w={800} o={noteO} stroke={on('boosts3') ? OK : WARN} pad={12} hi={Math.max(pk(A, 'sag2', 1.4), pk(A, 'boosts3', 1.2), pk(A, 'without3', 1.2), pk(A, 'sag4', 1.2))} />
        </g>
      )}
      {/* the gap against what a power supply holds */}
      {rulO > 0.001 && (
        <g opacity={rulO}>
          <g data-obj="reservoir" opacity={fi(A, 'charge7', 0.25)}>
            {glowR(res.x, res.y, res.w, res.h, pk(A, 'hold7k2', 1.4), 5)}
            <rect x={res.x} y={res.y} width={res.w} height={res.h} rx="5" fill={BG} stroke={PRI} strokeWidth="2.4" />
            <rect x={res.x + 3} y={res.y + 3} width={Math.max(0, (res.w - 6) * level)} height={res.h - 6} rx="3" fill={resWarn ? WARN : OK} opacity="0.85" />
            <Line x={P ? 364 : 840} y={P ? 291 : 184} text={P ? 'its charge' : 'its stored charge'} s={fs} w={700} anchor={P ? 'start' : 'middle'} o={fi(A, 'charge7', 0.2)} hi={pk(A, 'charge7', 1)} />
          </g>
          <QPill x={P ? 270 : 840} y={P ? 332 : 340} o={(1 - rideO) * fi(A, 'question6', 0.2)} s={1.1 + 0.15 * pk(A, 'restart6', 0.8)} />
          <OnPill x={P ? 270 : cant ? 818 : 840} y={P ? 338 : 362} text={cant ? 'can’t ride through' : '✓ rides through'} s={fs} w={800} o={rideO} hi={Math.max(pk(A, 'usually7', 1), pk(A, 'cant7', 1), pk(A, 'exactly7', 1.4))} stroke={cant ? WARN : OK} pad={10} />
          {(() => {
            const g = fi(A, 'gap6', 0.2), b2 = A.p('cant7', 1.6, 0, easeInOut), x0 = P ? 40 : 60, y1 = P ? 406 : 452, y2 = P ? 492 : 488, xe = P ? 504 : 900, bh = P ? 28 : 24, x2 = mix(x0, xe - 12, b2)
            return (
              <g>
                <g opacity={g}>{glowR(x0 - 1, y1, 5, P ? 26 : 22, Math.max(pk(A, 'gap6', 1.4), pk(A, 'weighed7', 1.4)), 4)}<rect x={x0} y={y1} width="3" height={P ? 26 : 22} fill={WARN} /><Line x={x0 + 16} y={y1 + (P ? 19 : 18)} text="a few ms" s={fs} w={800} /></g>
                {b2 > 0.001 && <g><path d={`M ${x0} ${y2} L ${x2} ${y2} L ${x2 + 12} ${y2 + bh / 2} L ${x2} ${y2 + bh} L ${x0} ${y2 + bh} Z`} fill={tint(WARN, 42)} stroke={WARN} strokeWidth="2.2" strokeLinejoin="round" />
                  {P ? <Line x={x0} y={y2 - 10} text="1 s" s={fs} w={800} /> : <Txt x={x0 + 16} y={y2 + 19} s={fs} w={800} anchor="start">1 s</Txt>}
                  <Line x={xe} y={P ? y2 - 10 : y1 + 18} text="not to scale" s={fs} w={600} fill={SEC} anchor="end" o={clamp(b2 * 3)} /></g>}
                {P ? <Line x={270} y={552} text="our blink" s={fs} w={800} anchor="middle" o={fi(A, 'hit7', 0.2)} hi={pk(A, 'hit7', 1.2)} /> : <Txt x={480} y={y2 + 19} s={fs} w={800} o={fi(A, 'hit7', 0.2)}>our blink</Txt>}
              </g>
            )
          })()}
        </g>
      )}
      {/* the job cards */}
      {jobO > 0.001 && [0, 1, 2].map(i => {
        const c = cardAt(i), gx = P ? 116 : c.x + 140, gy = P ? c.y + 106 : c.y + 176, L = JOBS[i]
        return (
          <g key={i} opacity={jobO} data-obj="job card">
            {glowR(c.x, c.y, c.w, c.h, Math.max(0.7 * cardHi[i], 0.5 * pk(A, ['pcs8', 'closets8', 'data8'][i], 1)), 14)}
            <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="14" fill={SURF} stroke={SEC} strokeWidth="2.4" />
            {Array.from({ length: i + 1 }, (_, j) => <StoryGlyph key={j} kind="coin" x={P ? 220 + 36 * j : c.x + 140 + (j - i / 2) * 38} y={P ? c.y + 28 : c.y + 82} s={1.1} o={coin(i, j)} />)}
            <g opacity={lineO[i][0]}>
              {i === 0 && <g><Dev type="pc" x={gx - 32} y={gy} s={0.95} stroke={PRI} /><StoryGlyph kind="house" x={gx + 38} y={gy} s={1.7} /></g>}
              {i === 1 && <g transform={`translate(${gx} ${gy}) scale(1.9)`}><Glyph kind="rack" c={PRI} /></g>}
              {i === 2 && [-46, 0, 46].map(dx => <g key={dx} transform={`translate(${gx + dx} ${gy}) scale(1.35)`}><Glyph kind="rack" c={PRI} /></g>)}
            </g>
            {L.map((l, j) => <Line key={l} x={P ? 216 : c.x + 140} y={P ? c.y + 78 + 30 * j : c.y + 268 + 32 * j} text={l} s={fs} w={800} anchor={P ? 'start' : 'middle'} o={lineO[i][j]} halo={false} />)}
            {i === 1 && <OnPill x={P ? 226 : c.x + 140} y={P ? c.y + 114 : c.y + 306} text="our MDF" s={fs} w={800} anchor={P ? 'start' : 'middle'} o={fi(A, 'ours8', 0.2)} stroke={OK} pad={10} hi={pk(A, 'ours8', 1.2)} />}
          </g>
        )
      })}
      <KindTabs P={P} pos={pos} preview={1} dimmed={[0, 0, back * fo(A, 'exactly7', 0.3) * fo(A, 'match8', 0.3)]} named={[fi(A, 'standby2', 0.15), fi(A, 'lineinteractive3', 0.15), fi(A, 'online4', 0.15)]} active={active} hi={[0, 1, 2].map(i => Math.max(pk(A, 'three1', 0.9, i * 0.45), pk(A, ['standby2', 'lineinteractive3', 'online4'][i], 1.2), i < 2 ? pk(A, ['standby6', 'line6'][i], 1.2) : 0, pk(A, 'exactly7', 1.2)))} />
      <Line x={P ? 30 : TT.x[0]} y={P ? 86 : 86} text="= offline" s={fs} w={700} anchor={P ? 'start' : 'middle'} o={subO('offline2', 'lineinteractive3')} hi={pk(A, 'offline2', 1)} />
      <Line x={P ? 512 : TT.x[2]} y={P ? 86 : 86} text="= double conversion" s={fs} w={700} anchor={P ? 'end' : 'middle'} o={subO('double4', 'question6')} hi={pk(A, 'double4', 1)} />
    </g>
  )
}
// ====================================================================================================================
// RatingBar (size, blink): a UPS's rating as a bar. The outline = VA (labelled ABOVE), the solid part = watts (UNDER)
// ====================================================================================================================
// RatingBar({ x0, x1, y, h, max, o, p (outline 0..1), real (value), realP, hatchP, hatchHi, shuttle, endHi, hi, load })
// - load: { v, p, y, h, over (the limit it passes), overP, hi, o } — a load is its OWN bar on the same scale, only the overhang red
function RatingBar({ x0, x1, y, h, max, o = 1, p = 1, real, realP = 1, hatchP = 1, hatchHi = 0, shuttle = 0, endHi = 0, hi = 0, load, t = 0, reduced }) {
  if (!(o > 0.001)) return null
  const X = v => x0 + ((x1 - x0) * v) / max, xr = real ? X(real) : x1, T = clock(t, reduced), hw = x1 - xr
  return (
    <g opacity={o} data-obj="rating bar">
      {glowR(x0, y, x1 - x0, h, hi, 6)}
      <rect x={x0} y={y} width={(x1 - x0) * clamp(p)} height={h} rx="4" fill={SURF} />
      {real && hatchP > 0.001 && hw > 1 && (
        <g opacity={hatchP}>
          <rect x={xr} y={y} width={hw} height={h} fill={WARN} opacity={0.12 + 0.3 * clamp(hatchHi)} />
          {Array.from({ length: Math.ceil((hw + h) / 11) }, (_, i) => {
            // a 45° line from the top edge at offset c, cut to the hatch box (no clipPath: ids would clash across scenes)
            const c = (i + 1) * 11, a = Math.min(c, hw), b = Math.max(0, c - h)
            return a > b && <path key={i} d={`M ${xr + a} ${y + c - a} L ${xr + b} ${y + c - b}`} stroke={SEC} strokeWidth="1.8" />
          })}
          {shuttle > 0.001 && [0, 1, 2].map(i => { const q = 0.5 + 0.5 * Math.sin((reduced ? 0.8 : T * 2.4) + i * 0.9); return <circle key={i} cx={xr + 8 + (hw - 16) * q} cy={y + h * (0.24 + 0.26 * i)} r="4" fill={SURF} stroke={PRI} strokeWidth="2" opacity={shuttle} /> })}
        </g>
      )}
      {real && realP > 0.001 && <rect x={x0 + 2} y={y + 2} width={Math.max(0, (xr - x0 - 2) * clamp(realP))} height={h - 4} rx="3" fill={tint(OK, 50)} />}
      {real && hatchP > 0.001 && <g>{glowR(xr - 2, y - 4, 4, h + 8, endHi, 4)}<line x1={xr} y1={y - 4} x2={xr} y2={y + h + 4} stroke={PRI} strokeWidth="3" opacity={hatchP} /></g>}
      <rect x={x0} y={y} width={(x1 - x0) * clamp(p)} height={h} rx="4" fill="none" stroke={PRI} strokeWidth="2.6" />
      {load && dflt(load.o) > 0.001 && dflt(load.p) > 0.001 && (() => {
        const e = X(load.v * clamp(dflt(load.p))), lim = load.over ? X(load.over) : Infinity, k = clamp(dflt(load.overP, 0))
        return (
          <g opacity={dflt(load.o)} data-obj="load bar">
            {glowR(x0, load.y, e - x0, load.h, dflt(load.hi, 0), 5)}
            <rect x={x0} y={load.y} width={e - x0} height={load.h} rx="3" fill={tint(SEC, 55)} stroke={PRI} strokeWidth="2" />
            {e > lim && k > 0.001 && <g opacity={k}><rect x={lim} y={load.y} width={e - lim} height={load.h} fill={FAULT} /><line x1={lim} y1={load.y - 3} x2={lim} y2={y + 2} stroke={FAULT} strokeWidth="2.4" /></g>}
          </g>
        )
      })()}
    </g>
  )
}

// TwinDials (size b0): capacity (a load gauge) and runtime (a clock)
function TwinDials({ A, P, o }) {
  if (!(o > 0.001)) return null
  const R = A.reduced, fs = fsOf(P), r = P ? 72 : 90, c = P ? [[150, 270], [390, 270]] : [[300, 260], [660, 260]]
  const sw = A.since('mix0'), k = Number.isFinite(sw) && sw >= 0 ? (sw < 0.4 ? easeInOut(sw / 0.4) : sw < 0.9 ? 1 : 1 - easeInOut(clamp((sw - 0.9) / 0.4))) : 0
  const ly = c[0][1] - r - 22, up = Math.sin(Math.PI * k) * 18
  const land = A.p('much0', 0.45, 0, easeInOut), sweep = A.p('long0', 1.1, 0, easeInOut)
  const load = -120 + 170 * A.p('much0', 0.5, 0.35, backOut)
  const hand = (cx, cy, deg, l, w = 4) => { const a = ((deg - 90) * Math.PI) / 180; return <line x1={cx} y1={cy} x2={cx + Math.cos(a) * l} y2={cy + Math.sin(a) * l} stroke={PRI} strokeWidth={w} strokeLinecap="round" /> }
  const d2 = 1 - 0.65 * A.p('one0', 0.4)
  return (
    <g opacity={o}>
      <g data-obj="capacity dial">
        {glowR(c[0][0] - r, c[0][1] - r, 2 * r, 2 * r, pk(A, 'first0', 0.5) + pk(A, 'capacity0', 1), r)}
        <circle cx={c[0][0]} cy={c[0][1]} r={r} fill={SURF} stroke={PRI} strokeWidth="3" />
        {Array.from({ length: 9 }, (_, i) => { const a = ((-210 + 30 * i) * Math.PI) / 180; return <line key={i} x1={c[0][0] + Math.cos(a) * (r - 14)} y1={c[0][1] + Math.sin(a) * (r - 14)} x2={c[0][0] + Math.cos(a) * (r - 6)} y2={c[0][1] + Math.sin(a) * (r - 6)} stroke={SEC} strokeWidth="3" strokeLinecap="round" /> })}
        {A.on('capacity0') && hand(c[0][0], c[0][1] - 4, load, r - 30)}
        {A.on('much0') && (() => { const y = mix(c[0][1] - 40, c[0][1] + r * 0.42, land); return <g opacity={A.p('much0', 0.15)} data-obj="weight"><path d={`M ${c[0][0] - 14} ${y - 13} L ${c[0][0] + 14} ${y - 13} L ${c[0][0] + 20} ${y + 15} L ${c[0][0] - 20} ${y + 15} Z`} fill={tint(WARN, 40)} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" /><circle cx={c[0][0]} cy={y - 18} r="6" fill="none" stroke={PRI} strokeWidth="2.6" /></g> })()}
        <circle cx={c[0][0]} cy={c[0][1] - 4} r="5" fill={PRI} opacity={A.on('capacity0') ? 1 : 0} />
      </g>
      <g opacity={d2} data-obj="runtime dial">
        {glowR(c[1][0] - r, c[1][1] - r, 2 * r, 2 * r, pk(A, 'runtime0', 1), r)}
        <circle cx={c[1][0]} cy={c[1][1]} r={r} fill={SURF} stroke={PRI} strokeWidth="3" />
        {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <line key={i} x1={c[1][0] + Math.cos(a) * (r - 14)} y1={c[1][1] + Math.sin(a) * (r - 14)} x2={c[1][0] + Math.cos(a) * (r - 6)} y2={c[1][1] + Math.sin(a) * (r - 6)} stroke={SEC} strokeWidth="3" strokeLinecap="round" /> })}
        {A.on('runtime0') && <g>{sweep > 0.01 && sweep < 0.999 && !R && <path d={`M ${c[1][0]} ${c[1][1]} L ${c[1][0]} ${c[1][1] - r + 22} A ${r - 22} ${r - 22} 0 ${sweep > 0.5 ? 1 : 0} 1 ${c[1][0] + Math.sin(sweep * 2 * Math.PI) * (r - 22)} ${c[1][1] - Math.cos(sweep * 2 * Math.PI) * (r - 22)} Z`} fill={WARN} opacity="0.25" />}{hand(c[1][0], c[1][1], 360 * sweep, r - 24)}{hand(c[1][0], c[1][1], 60 + 30 * sweep, r - 44, 5)}<circle cx={c[1][0]} cy={c[1][1]} r="5" fill={PRI} /></g>}
      </g>
      <Line x={mix(c[0][0], c[1][0], k)} y={ly - up} text="capacity" s={fs} w={800} anchor="middle" o={fi(A, 'capacity0', 0.15)} hi={pk(A, 'mix0', 1.3)} />
      <Line x={mix(c[1][0], c[0][0], k)} y={ly + up} text="runtime" s={fs} w={800} anchor="middle" o={fi(A, 'runtime0', 0.15) * d2} hi={pk(A, 'mix0', 1.3)} />
      {k > 0.001 && <QPill x={(c[0][0] + c[1][0]) / 2} y={ly - 7} s={0.9} o={clamp(k * 2 - 1)} />}
      <Line x={c[0][0]} y={c[0][1] + r + 34} text="how much?" s={fs} w={700} anchor="middle" o={fi(A, 'much0', 0.15)} />
      <Line x={c[1][0]} y={c[1][1] + r + 34} text="how long?" s={fs} w={700} anchor="middle" o={fi(A, 'long0', 0.15) * d2} />
    </g>
  )
}

// UpsLabel (size b2–b5): the rating label on the back of the UPS: two lines, and the UPS's power lamp
function UpsLabel({ P, x, y, o = 1, va, vaP = 1, w, wP = 1, vaO = 0, wO = 0, lamp = 1, hiVa = 0, hiW = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  const fs = fsOf(P), W = P ? 226 : 260, H = P ? 88 : 96
  return (
    <g opacity={o} data-obj="rating label">
      {glowR(x, y, W, H, hi, 10)}
      <rect x={x} y={y} width={W} height={H} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <Txt x={x + 14} y={y + 27} s={fs} w={900} anchor="start">UPS</Txt>
      <Txt x={x + W - 36} y={y + 27} s={fs} w={700} anchor="end" fill={SEC}>label</Txt>
      <circle cx={x + W - 20} cy={y + 20} r="7" fill={lamp > 0.5 ? OK : BG} stroke={lamp > 0.5 ? OK : FAULT} strokeWidth="2.4" />
      {[[y + 54, 'VA', va, vaP, vaO, hiVa], [y + 80, 'watts', w, wP, wO, hiW]].map(([ly, t, v, p, lo, h]) => (
        <g key={t}><line x1={x + 14} y1={ly + 5} x2={x + W - 14} y2={ly + 5} stroke={BORDER} strokeWidth="1.8" /><Line x={x + 14} y={ly} text={t} s={fs} w={800} o={lo} hi={h} halo={false} />{v && <Txt x={x + W - 14} y={ly} s={fs} w={800} anchor="end">{typ(v, p)}</Txt>}</g>
      ))}
    </g>
  )
}

// SumList({ P, x0, y0, x1, y1, title, sub, rows: [{ y, text, p, o, val, valO, hi, bold, step }], rules }) — a worked sum on paper
function SumList({ P, x0, y0, x1, y1, o = 1, title, sub, subO = 0, titleHi = 0, rows = [], rule, frame = 1 }) {
  if (!(o > 0.001)) return null
  const fs = fsOf(P)
  return (
    <g opacity={o} data-obj="sum">
      {frame > 0 && <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill={SURF} stroke={SEC} strokeWidth="2.4" />}
      {title && <Line x={x0 + 18} y={y0 + 32} text={title} s={fs} w={800} halo={false} hi={titleHi} />}
      {sub && <Line x={x1 - 18} y={y0 + 32} text={sub} s={fs} w={600} fill={SEC} anchor="end" o={subO} halo={false} />}
      {rule && rule.p > 0.001 && <line x1={x1 - 150} y1={rule.y} x2={mix(x1 - 150, x1 - 16, rule.p)} y2={rule.y} stroke={PRI} strokeWidth="2.4" />}
      {rows.map((r, i) => (
        <g key={i}>
          {r.step && dflt(r.o) > 0.001 && <g opacity={dflt(r.o)}><circle cx={x0 + 32} cy={r.y - 7} r="14" fill={PRI} /><Txt x={x0 + 32} y={r.y} s={fs} w={900} fill={BG}>{r.step}</Txt></g>}
          <Line x={x0 + (r.indent ?? (r.step ? 56 : 18))} y={r.y} text={r.text} p={dflt(r.p)} o={dflt(r.o)} s={fs} w={r.bold ? 800 : 700} halo={false} hi={dflt(r.hi, 0)} />
          {r.val && <Line x={x1 - 18} y={r.y} text={r.val} o={dflt(r.valO)} s={r.big || fs} w={900} anchor="end" halo={false} hi={dflt(r.valHi, 0)} />}
        </g>
      ))}
    </g>
  )
}

// a dashed "one more device" outline (headroom)
const GhostDev = ({ x, y, s = 1, o = 1, hi = 0 }) => (o > 0.001 ? <g opacity={o} data-obj="ghost device">{glowR(x - 34 * s, y - 13 * s, 68 * s, 26 * s, hi, 6)}<rect x={x - 34 * s} y={y - 13 * s} width={68 * s} height={26 * s} rx="6" fill={BG} stroke={PRI} strokeWidth="2.4" strokeDasharray="6 5" /><path d={`M ${x - 7} ${y} L ${x + 7} ${y} M ${x} ${y - 7} L ${x} ${y + 7}`} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" /></g> : null)

// ====================================================================================================================
// size: ups-size
// ====================================================================================================================
function UpsSize({ A, P }) {
  const R = A.reduced, t = A.t, on = k => A.on(k), fs = fsOf(P), T = clock(t, R)
  // ---- b1–b3: the hallway ----
  const hallIn = A.p('hallway1', 0.8, 0, easeInOut), hallO = fi(A, 'hallway1', 0.2) * fo(A, 'factor4', 0.35)
  const box = P ? [24, 96, 516, 290] : [80, 134, 880, 326], g = hallGeo(P, box)
  const va = on('everything2') && A.since('everything2') > 0.32, u = va ? (P ? 9 : 17) : (P ? 15 : 22)
  const swap = va ? A.p('everything2', 0.3, 0.32) : fo(A, 'everything2', 0.3)
  const s4 = g.slots(4), s10 = g.slots(10)
  const back = A.p('full3', 0.9, 0, easeInOut), lift = P ? 44 : 70
  const sf = A.since('full3')
  const shuttleX = Number.isFinite(sf) && sf > 0 ? mix(s10[6], s10[0], R ? 0.6 : sf < 1.9 ? easeInOut(clamp((sf - 0.3) / 1.6)) : 0.5 + 0.5 * Math.cos(((sf - 1.9) / 2.2) * Math.PI)) : s10[6]
  // b3 starts as a what-if: all ten carts deliver, so watts = VA. Then one of them comes back still full: 27 of 30 boxes
  const unload = A.p('delivered3', 0.9), one = A.p('carts3', 0.7, 0, easeInOut)
  const carts = va
    ? s10.map((x, i) => i === 6
      ? { x: shuttleX, dy: lift * clamp(back * 3), n: 3 * (1 - unload + unload * one), o: swap * clamp(A.p('everything2', 1, 0.32) * 12 - (9 - i)), warn: on('carts3') ? 1 : 0, hi: Math.max(pk(A, 'cart2', 1.2), pk(A, 'carts3', 1.2)) }
      : { x, n: 3 * (1 - unload), o: swap * clamp(A.p('everything2', 1, 0.32) * 12 - (9 - i)), hi: Math.max(pk(A, 'cart2', 1.2), 0.6 * pk(A, 'delivered3', 1.2)) })
    : s4.map((x, i) => {
      if (i === 3) return { x, n: 3 * A.p('volts1', 0.8, 0.15, lin), o: fi(A, 'volts1', 0.2) * swap, hi: pk(A, 'volts1', 1.4) }
      const k = A.p('amps1', 0.6, (2 - i) * 0.22, easeInOut)
      return { x: x - (1 - k) * 90, n: 3, o: clamp(k * 2) * swap, hi: 0 }
    })
  const shelfN = va ? (30 - 3 * one) * unload : 12 * A.p('watts1', 1.4, 0, lin)
  const shelf = { n: shelfN, rows: va ? 8 : 4, cols: va ? 4 : 3, o: va ? swap : fi(A, 'boxes1', 0.3) * swap, hi: Math.max(pk(A, 'work1', 1.2), pk(A, 'delivered3', 1.2), pk(A, 'boxes1', 1)) }
  const words = [['watts', 'watts1', '= boxes a minute', '12'], ['volts', 'volts1', '= boxes per cart', '3'], ['amps', 'amps1', '= carts a minute', '4']]
  const wordsO = fi(A, 'three1', 0.2) * fo(A, 'label2', 0.35)
  const wy = P ? [340, 390, 440] : [370, 410, 450], wx = P ? 40 : 80
  // ---- b2–b5: the label and the bar ----
  const glide = A.p('factor4', 0.6, 0.35, easeInOut), dn = P ? 14 * A.p('trap5', 0.4) : 0
  const x0 = P ? 40 : 120, x1 = P ? 500 : 840, bh = mix(P ? 40 : 40, P ? 46 : 50, glide), by = mix(P ? 474 : 398, P ? 324 : 250, glide) + dn
  const X = v => x0 + ((x1 - x0) * v) / 1500
  const barsO = fi(A, 'everything2', 0.2) * fo(A, 'idf26', 0.35)
  const above = by - 14, under = by + bh + 27
  const labX = P ? 24 : 620, labY = P ? mix(330, 140, glide) : 28
  const labO = fi(A, 'label2', 0.3, 0.2) * fo(A, 'idf26', 0.35)
  const hatchP = A.p('forth3', 0.4), realP = A.p('delivered3', 1, 0.1, easeInOut), realV = mix(1500, 1350, one)
  const loadY = P ? 294 : 222, off5 = on('shut5')
  const vaMove = A.p('trap5', 0.45, 0, easeInOut)
  const vaX = P ? mix(500, 462, vaMove) : mix(840, 756, vaMove), vaY = P ? mix(above, 248, vaMove) : mix(above, 184, vaMove)
  const x09 = fi(A, 'zero4', 0.15) * fo(A, 'trap5', 0.3)
  // ---- b6–b8: IDF-2 ----
  const idf = fi(A, 'idf26', 0.3, 0.35), still = fi(A, 'total6', 0.3) // from the total on, only the sum and the bar move
  const L = P ? { x0: 24, x1: 516, y0: 250, y1: 480 } : { x0: 56, x1: 500, y0: 126, y1: 386 }
  const ry = P ? [280, 307, 332, 361, 397, 435, 463] : [158, 190, 220, 254, 296, 338, 368]
  const C = P ? { x0: 150, y0: 66, x1: 516, y1: 234 } : { x0: 560, y0: 90, x1: 900, y1: 366 }
  const sx = P ? 300 : 700, sy = P ? 118 : 178
  const by2 = P ? 532 : 424, bh2 = P ? 40 : 40, max2 = mix(525, 1000, A.p('thousand8', 0.8, 0, easeInOut)), X2 = v => x0 + ((x1 - x0) * v) / max2
  const bar2 = fi(A, 'four7', 0.25)
  const gone80 = fo(A, 'thousand8', 0.3)
  const ghostSlide = A.p('room8', 0.35, 0, easeInOut), gFrom = P ? [430, 118] : [830, 178], gTo = [X2(712), by2 + bh2 / 2]
  return (
    <g>
      <TwinDials A={A} P={P} o={fo(A, 'three1', 0.35)} />
      {/* the hallway */}
      {hallO > 0.001 && (
        <g>
          {va && on('full3') && <path d={`M ${g.x0 + 12} ${g.floor - lift + 1} L ${g.shelfX - 12} ${g.floor - lift + 1}`} stroke={SEC} strokeWidth="2" strokeDasharray="5 6" opacity={hallO * A.p('full3', 0.3)} />}
          <CartHall P={P} box={box} o={hallO} p={hallIn} u={u} carts={carts} shelf={shelf} t={t} reduced={R} />
        </g>
      )}
      {wordsO > 0.001 && words.map(([w, k, def, v], i) => {
        const c = fi(A, k, 0.12), W = P ? 56 : 58, dW = P ? 168 : 176
        return (
          <g key={w} opacity={wordsO}>
            {glowR(wx - 10, wy[i] - 22, P ? 460 : 440, 31, 0.6 * pk(A, k, 1.2) + 0.5 * pk(A, 'three1', 0.7, i * 0.2), 8, WARN, 2)}
            <Line x={wx} y={wy[i]} text={w} s={fs} w={800} />
            <Line x={wx + W + 10} y={wy[i]} text={def} p={tp(A, k, def)} s={fs} w={700} o={c} />
            <Line x={wx + W + 12 + dW} y={wy[i]} text={v} s={fs} w={900} o={fi(A, k, 0.15, 0.5)} />
            {i === 2 && <Line x={wx + W + 38 + dW} y={wy[i]} text="(the current)" s={fs} w={700} o={fi(A, 'current1', 0.15)} />}
          </g>
        )
      })}
      {!P && <Line x={40} y={52} text="watts: boxes · volts: boxes per cart · amps: carts" s={20} w={700} fill={SEC} o={fi(A, 'label2', 0.3, 0.3) * fo(A, 'factor4', 0.3)} />}
      <Line x={P ? 266 : 40} y={P ? 366 : 106} text="VA = volts × amps" p={tp(A, 'times2', 'VA = volts × amps')} s={fs} w={800} o={fi(A, 'times2', 0.15) * fo(A, P ? 'factor4' : 'factor4', 0.3)} hi={pk(A, 'times2', 1.4)} />
      {(() => { const y = P ? 316 : 356, x = P ? 512 : 880; return <g>
        <Line x={x} y={y} text="a busier minute: 10 carts × 3 boxes" s={fs} w={800} anchor="end" o={fi(A, 'everything2', 0.2, 0.3) * fo(A, 'delivered3', 0.2)} hi={Math.max(pk(A, 'everything2', 1.2, 0.3), pk(A, 'cart2', 1.2))} />
        <Line x={x} y={y} text="if all 10 deliver" s={fs} w={800} anchor="end" o={fi(A, 'delivered3', 0.2, 0.2) * fo(A, 'carts3', 0.2)} hi={pk(A, 'delivered3', 1.2, 0.2)} />
        <Line x={x} y={y} text="9 of 10 delivered" s={fs} w={800} anchor="end" o={fi(A, 'carts3', 0.2, 0.2) * fo(A, 'factor4', 0.3)} hi={pk(A, 'carts3', 1.2, 0.2)} />
        <Line x={g.shelfX - 14} y={g.floor - lift - 10} text={P ? 'still full' : 'back, still full'} s={fs} w={800} anchor="end" o={fi(A, 'full3', 0.2) * hallO} hi={pk(A, 'full3', 1.4)} />
      </g> })()}
      {/* the rating label */}
      <UpsLabel P={P} x={labX} y={labY} o={labO} hi={pk(A, 'label2', 1.2)} vaO={fi(A, 'va2', 0.15)} wO={fi(A, 'watts2', 0.15)} hiVa={Math.max(pk(A, 'va2', 1.2), 0)} hiW={Math.max(pk(A, 'watts2', 1.2), pk(A, 'real3', 1), pk(A, 'size3', 1.4))} va={on('hundred4') ? '1,500' : ''} w={on('thirteen4') ? '1,350' : ''} lamp={off5 ? 0 : 1} />
      {/* power factor */}
      {(() => { const o = fi(A, 'factor4', 0.25, 0.3) * fo(A, 'trap5', 0.3); return o > 0.001 && (P
        ? <g opacity={o}><Line x={268} y={166} text="9 of 10 → 0.9" s={fs} w={800} hi={pk(A, 'zero4', 1)} /><Line x={268} y={196} text="power factor" s={fs} w={800} hi={pk(A, 'factor4', 1.4, 0.3)} /><Line x={268} y={222} text="= W ÷ VA" s={fs} w={800} /></g>
        : <g opacity={o}><Line x={120} y={66} text="9 of 10 → 0.9" s={fs} w={800} hi={pk(A, 'zero4', 1)} /><Line x={120} y={106} text="power factor = W ÷ VA" p={A.p('factor4', 0.5, 0.35, lin)} s={fs} w={800} hi={pk(A, 'factor4', 1.4, 0.4)} /></g>) })()}
      {/* the rating bar */}
      {barsO > 0.001 && (
        <g opacity={barsO}>
          <RatingBar x0={x0} x1={x1} y={by} h={bh} max={1500} p={A.p('everything2', 0.8, 0, easeInOut)} real={realV} realP={realP} hi={0.7 * pk(A, 'slippery3', 1.8)} hatchP={hatchP} hatchHi={pk(A, 'times4', 1.4)} shuttle={hatchP * fo(A, 'hundred4', 0.3)} endHi={Math.max(A.p('lower3', 0.15) * fo(A, 'slippery3', 0.4), pk(A, 'more5', 1.4), pk(A, 'thirteen4', 0.8))} t={t} reduced={R}
            load={{ v: 1400, p: A.p('plug5', 0.9, 0, easeInOut), y: loadY, h: P ? 24 : 22, over: 1350, overP: A.p('overloaded5', 0.2), hi: pk(A, 'plug5', 1.2) }} />
          <Line x={x0} y={above} text="VA: apparent power" p={A.p('apparent2', 0.5, 0, lin)} s={fs} w={800} o={fi(A, 'apparent2', 0.1) * fo(A, 'trap5', 0.3)} />
          {on('tie2') && <path d={`M ${x0 + 12} ${above - 22} l 0 -8 L ${mix(x0 + 12, x0 + 92, A.p('tie2', 0.4))} ${above - 30} l 0 8`} fill="none" stroke={WARN} strokeWidth="3" strokeLinecap="round" opacity={fo(A, 'forth3', 0.3)} />}
          <Line x={x1} y={above} text="no useful work" s={fs} w={700} anchor="end" o={fi(A, 'work3', 0.2) * fo(A, 'hundred4', 0.25)} hi={pk(A, 'work3', 1.2)} />
          <Line x={x0} y={under} text="watts: the same number" s={fs} w={800} o={io(A, 'same3', 'carts3', 0.2)} hi={pk(A, 'same3', 1.4)} />
          <Line x={x0} y={under} text="watts: real power" p={A.p('real3', 0.5, 0.1, lin)} s={fs} w={800} o={fi(A, 'real3', 0.1)} hi={pk(A, 'real3', 1.2)} />
          {/* 1,500 VA (above) and 1,350 W (under) */}
          {(() => { const o = fi(A, 'hundred4', 0.2, 0.15); return o > 0.001 && <g opacity={o}>
            {vaMove > 0.001 && <path d={`M ${vaX + 6} ${vaY - 7} L ${mix(vaX + 6, x1, vaMove)} ${vaY - 7} L ${x1} ${mix(vaY - 7, by, vaMove)}`} fill="none" stroke={SEC} strokeWidth="2" />}
            <Line x={P ? vaX - 78 * x09 : vaX} y={vaY} text="1,500 VA" s={fs} w={800} anchor="end" hi={Math.max(pk(A, 'hundred4', 1), pk(A, 'less5', 1.6))} />
          </g> })()}
          <Line x={P ? 500 : 850} y={above} text="× 0.9" s={fs} w={800} anchor={P ? 'end' : 'start'} o={x09} hi={pk(A, 'zero4', 1)} />
          <Line x={X(1350)} y={under} text="1,350 W" s={fs} w={800} anchor="middle" o={A.p('thirteen4', 0.15)} hi={Math.max(pk(A, 'thirteen4', 0.8), pk(A, 'more5', 1.6))} />
          <Line x={P ? 500 : 828} y={under + 28} text="size by watts" s={fs} w={800} anchor="end" o={Math.max(io(A, 'size3', 'factor4', 0.2), fi(A, 'size5', 0.2))} hi={Math.max(pk(A, 'size3', 1.4), pk(A, 'size5', 1.2))} />
          <Line x={x0} y={loadY - 11} text="load 1,400 W" s={fs} w={800} o={fi(A, 'plug5', 0.2)} hi={pk(A, 'plug5', 1)} />
          <OnPill x={P ? 186 : 268} y={loadY - 11} text="looks fine?" s={fs} w={800} anchor="start" stroke={WARN} pad={9} o={fi(A, 'less5', 0.2) * fo(A, 'more5', 0.25)} />
          <Line x={P ? 496 : 826} y={loadY - 11} text="overloaded" s={fs} w={900} anchor="end" fill={FAULT_TEXT} o={fi(A, 'overloaded5', 0.15)} />
        </g>
      )}
      <Line x={P ? 266 : 750} y={P ? 190 : 152} text="shuts itself off" s={fs} w={800} anchor={P ? 'start' : 'middle'} fill={FAULT_TEXT} o={A.p('shut5', 0.15) * fo(A, 'idf26', 0.3)} />
      {/* IDF-2 */}
      {idf > 0.001 && (
        <g opacity={idf}>
          <Line x={P ? 24 : 56} y={P ? 54 : 106} text="IDF-2" s={fs} w={900} hi={pk(A, 'idf26', 1.2, 0.3)} />
          <SumList P={P} {...L} rule={{ y: ry[2] + 9, p: A.p('total6', 0.2) }} rows={[
            { step: '1', y: ry[0], text: 'add up the load', p: tp(A, 'add6', 'add up the load'), o: fi(A, 'add6', 0.15), bold: 1 },
            { y: ry[1], indent: 56, text: 'switch + PoE', o: fi(A, 'hundred6', 0.15), val: '400 W', valO: fi(A, 'hundred6', 0.15), hi: 0 },
            { y: ry[2], indent: 56, text: 'transceivers + fans', o: fi(A, 'transceivers6', 0.15), val: '20 W', valO: fi(A, 'transceivers6', 0.15, 0.8) },
            { y: ry[3], indent: 56, text: 'total', o: A.p('total6', 0.15), val: '420 W', valO: A.p('total6', 0.15), valHi: Math.max(pk(A, 'total6', 0.9), pk(A, 'four7', 1.2)), bold: 1 },
            { step: '2', y: ry[4], text: 'add headroom', o: fi(A, 'headroom7', 0.15), bold: 1, val: on('five7') ? '420 ÷ 0.8 = 525 W' : '420 ÷ 0.8', valO: fi(A, 'divide7', 0.15), valHi: Math.max(pk(A, 'divide7', 1.2), pk(A, 'five7', 0.8)) },
            { step: '3', y: ry[5], text: 'choose: 525 W or more', p: tp(A, 'choose8', 'choose: 525 W or more'), o: fi(A, 'choose8', 0.15), bold: 1 },
            { y: ry[6], indent: 56, text: 'line-interactive', o: fi(A, 'lineinteractive8', 0.15), hi: pk(A, 'lineinteractive8', 1.2) },
          ]} />
          {/* the closet */}
          <g data-obj="closet">
            <rect x={C.x0} y={C.y0} width={C.x1 - C.x0} height={C.y1 - C.y0} rx="10" fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="9 7" />
            <Line x={C.x0 + 14} y={C.y1 - 12} text="closet, floor 2" s={fs} w={700} fill={SEC} halo={false} />
            {(P ? [[238, 186], [300, 186], [362, 186]] : [[640, 276], [700, 276], [760, 276]]).map(([px, py], i) => {
              const o = fi(A, 'power6', 0.3), k = R ? 0.6 : ((T / 1.5) + i / 3) % 1, a = [sx + (i - 1) * (P ? 22 : 26), sy + 22], b = [px, py - (P ? 10 : 22)]
              return o > 0.001 && <g key={i} opacity={o}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={SEC} strokeWidth="2.6" /><StoryGlyph kind="power" x={mix(a[0], b[0], k)} y={mix(a[1], b[1], k)} s={0.75} o={clamp(k * 6) * clamp((1 - k) * 6) * (1 - still)} /><StoryGlyph kind="power" x={mix(a[0], b[0], 0.55)} y={mix(a[1], b[1], 0.55)} s={0.75} o={still} /></g>
            })}
            <g opacity={fi(A, 'switch6', 0.3)}><Dev type="switch" x={sx} y={sy} s={P ? 1 : 1.2} t={t} reduced={R} ghost={1} stroke={PRI} hi={pk(A, 'switch6', 1)} /></g>
            <OnPill x={sx} y={sy - (P ? 28 : 36)} text={on('planned6') ? 'PoE switch, planned' : 'PoE switch'} s={fs} w={800} stroke={on('planned6') ? WARN : SEC} pad={9} o={fi(A, 'switch6', 0.2)} hi={pk(A, 'planned6', 1.2)} />
            {(() => { const o = fi(A, 'transceivers6', 0.3), [fx, fy] = P ? [200, 118] : [604, 178]; return o > 0.001 && <g opacity={o}>
              {[-11, 11].map(d => <g key={d} data-obj="transceiver"><rect x={fx - 15} y={fy + d - 8} width="30" height="15" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" /><circle cx={fx - 7} cy={fy + d - 0.5} r="2.4" fill={PRI} /><circle cx={fx + 2} cy={fy + d - 0.5} r="2.4" fill={PRI} /></g>)}
              <g transform={`translate(${fx} ${fy + (P ? 40 : 52)})`} data-obj="fan"><circle r="15" fill={SURF} stroke={PRI} strokeWidth="2.2" /><g transform={`rotate(${R || on('total6') ? 20 : (T * 200) % 360})`} fill={PRI}>{[0, 120, 240].map(a => <ellipse key={a} cx="0" cy="-7" rx="3.6" ry="6.4" transform={`rotate(${a})`} />)}</g></g>
            </g> })()}
          </g>
          {/* 420 W on a rating bar */}
          {bar2 > 0.001 && (
            <g opacity={bar2}>
              <RatingBar x0={x0} x1={x1} y={by2} h={bh2} max={max2} real={A.p('hundred8', 0.01) > 0 ? 900 : undefined} realP={1} hatchP={A.p('hundred8', 0.3)} t={t} reduced={R} />
              <rect x={x0 + 2} y={by2 + 6} width={(X2(420) - x0 - 2) * A.p('four7', 0.8, 0, easeInOut)} height={bh2 - 12} rx="3" fill={tint(SEC, 70)} />
              {fi(A, 'eighty7', 0.2) * gone80 > 0.001 && <g opacity={fi(A, 'eighty7', 0.2) * gone80}><line x1={X2(420)} y1={by2 - 8} x2={X2(420)} y2={by2 + bh2 + 8} stroke={WARN} strokeWidth="3.4" /><Line x={X2(420)} y={by2 - 16} text="80%" s={fs} w={800} anchor="middle" hi={pk(A, 'eighty7', 1.2)} /></g>}
              {pk(A, 'room8', 0.9) > 0 && <rect x={X2(525)} y={by2 + 2} width={X2(900) - X2(525)} height={bh2 - 4} fill={WARN} opacity={0.35 * pk(A, 'room8', 0.9)} />}
              <Line x={X2(420) + (P ? 14 : 0)} y={by2 + bh2 + 28} text="420 W" s={fs} w={800} anchor={P ? 'end' : 'middle'} o={fi(A, 'four7', 0.2, 0.5) * gone80} />
              <Line x={x1} y={by2 + bh2 + 28} text={on('five7') ? '525 W' : '? W'} s={fs} w={800} anchor="end" o={fi(A, 'what7', 0.2) * gone80} hi={Math.max(pk(A, 'what7', 1.4), pk(A, 'five7', 0.9))} />
              <Line x={x1} y={by2 - 14} text="1,000 VA" s={fs} w={800} anchor="end" o={fi(A, 'thousand8', 0.2, 0.5)} hi={pk(A, 'thousand8', 1.2, 0.4)} />
              {(() => { const o = fi(A, 'hundred8', 0.2); return o > 0.001 && <g opacity={o}><Line x={X2(900)} y={by2 + bh2 + 28} text="900 W" s={fs} w={800} anchor="middle" hi={pk(A, 'hundred8', 1.2)} /><line x1={X2(525)} y1={by2 - 4} x2={X2(525)} y2={by2 + bh2 + 8} stroke={PRI} strokeWidth="3.4" /><Line x={X2(525)} y={by2 + bh2 + 28} text="525 W needed" s={fs} w={800} anchor="middle" /></g> })()}
              <OkDisc x={X2(525)} y={by2 - 17} s={0.95} o={fi(A, 'covers8', 0.2)} />
            </g>
          )}
          <GhostDev x={mix(gFrom[0], gTo[0], ghostSlide)} y={mix(gFrom[1], gTo[1], ghostSlide)} s={P ? 0.92 : 1.05} o={fi(A, 'space7', 0.25)} hi={pk(A, 'space7', 1.2)} />
        </g>
      )}
    </g>
  )
}
// ====================================================================================================================
// runtime: RuntimeChart, BridgePic
// ====================================================================================================================
// one curve through (half load, 20 min) and (full load, 8 min): minutes = 8 × load^−1.32
const RT = {
  d: { x0: 100, x1: 460, y0: 110, y1: 400 },
  p: { x0: 80, x1: 500, y0: 100, y1: 360 },
}
const runMin = L => 8 * Math.pow(L, -1.3219)
const rtXY = (P, L, m = runMin(L)) => { const c = RT[P ? 'p' : 'd']; return [mix(c.x0, c.x1, L), mix(c.y1, c.y0, m / 24)] }
const RT_L0 = 0.436 // where the curve leaves the top of the chart (24 minutes)
function RuntimeChart({ P, o = 1, curveP = 0, curveO = 1, curveHi = 0, rider, minHi = 0, loadHi = 0, axO = 1, d20 = 0, seg = 0, d10 = 0, d8 = 0, hi8 = 0, marksO = 1 }) {
  if (!(o > 0.001)) return null
  const c = RT[P ? 'p' : 'd'], fs = fsOf(P)
  const pts = Array.from({ length: 41 }, (_, i) => rtXY(P, mix(RT_L0, 1, i / 40)))
  const a = rtXY(P, 0.5), b = rtXY(P, 1), t10 = rtXY(P, 1, 10), rd = rider == null ? null : rtXY(P, mix(RT_L0, 1, clamp(rider)))
  return (
    <g opacity={o} data-obj="runtime chart">
      <path d={`M ${c.x0} ${c.y0 - 8} L ${c.x0} ${c.y1} L ${c.x1 + 8} ${c.y1}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={axO} />
      <Line x={c.x0 - (P ? 40 : 40)} y={c.y0 - 20} text="minutes" s={fs} w={800} o={axO} hi={minHi} />
      <Line x={c.x0 + 10} y={c.y1 + 28} text="load" s={fs} w={800} o={axO} hi={loadHi} />
      {curveP > 0.001 && (
        <g opacity={curveO}>
          {curveHi > 0.001 && <path d={dOf(pts.slice(0, 26))} fill="none" stroke={WARN} strokeWidth="13" strokeLinecap="round" opacity={0.35 * curveHi} />}
          <path d={dOf(partialPts(pts, curveP))} fill="none" stroke={PRI} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {rd && <circle cx={rd[0]} cy={rd[1]} r="8" fill={WARN} stroke={PRI} strokeWidth="2.4" opacity={marksO} />}
      {marksO > 0.001 && (
        <g opacity={marksO}>
          {[[a, d20, 'half', 'middle', 0], [b, d10, 'full', P ? 'end' : 'middle', 0]].map(([q, k, tx, an]) => k > 0.001 && <g key={tx} opacity={k}><line x1={q[0]} y1={(tx === 'full' ? t10 : q)[1] + 8} x2={q[0]} y2={c.y1} stroke={SEC} strokeWidth="2" strokeDasharray="4 6" /><Line x={q[0]} y={c.y1 + 28} text={tx} s={fs} w={800} anchor={an} /></g>)}
          {seg > 0.001 && <path d={`M ${a[0]} ${a[1]} L ${mix(a[0], b[0], seg)} ${mix(a[1], t10[1], seg)}`} fill="none" stroke={WARN} strokeWidth="3" strokeDasharray="7 6" strokeLinecap="round" />}
          {d20 > 0.001 && <g opacity={d20}><circle cx={a[0]} cy={a[1]} r="8" fill={PRI} /><Line x={a[0] + 16} y={a[1] - 6} text="20 min" s={fs} w={900} /></g>}
          {d10 > 0.001 && <g opacity={d10}><circle cx={b[0]} cy={t10[1]} r="8" fill={BG} stroke={WARN} strokeWidth="3" /><Line x={P ? b[0] - 2 : b[0] + 16} y={P ? t10[1] - 18 : t10[1] - 2} text="10?" s={fs} w={900} anchor={P ? 'end' : 'start'} /></g>}
          {d8 > 0.001 && <g opacity={d8}>{glowR(b[0] - 9, b[1] - 9, 18, 18, hi8, 9)}<circle cx={b[0]} cy={b[1]} r="8" fill={PRI} /><Line x={P ? b[0] - 12 : b[0] + 16} y={P ? b[1] + 27 : b[1] + 16} text="8 min" s={fs} w={900} anchor={P ? 'end' : 'start'} /></g>}
        </g>
      )}
    </g>
  )
}
// a battery with n plugs hanging from it (x, y = the battery's centre)
function LoadedBattery({ x, y, w, h, fill, n, plugO = [], o = 1, hi = 0, stranded = 0, strandHi = 0, t = 0, reduced, run = 1, gap = 34, s = 0.8, dy = 58 }) {
  if (!(o > 0.001)) return null
  const xs = Array.from({ length: n }, (_, i) => x + (i - (n - 1) / 2) * gap), py = y + h / 2 + dy
  return (
    <g opacity={o}>
      {xs.map((px, i) => { const k = dflt(plugO[i]); return k > 0.001 && <g key={i} opacity={k}><Wire pts={[[px, y + h / 2], [px, py - 18 * s]]} w={3} /><Dots pts={[[px, y + h / 2], [px, py - 18 * s]]} t={t} reduced={reduced} gap={14} speed={34} r={3} o={run} /><PlugGlyph x={px} y={py} s={s} /></g> })}
      <Battery x={x} y={y} w={w} h={h} fill={fill} hi={hi} />
      {stranded > 0.001 && <rect x={x - w / 2 + 3.5} y={y - h / 2 + 3.5} width={(w - 7) * fill} height={h - 7} rx="2" fill={tint(WARN, 45)} stroke={WARN} strokeWidth="2" strokeDasharray="4 4" opacity={stranded} />}
      {glowR(x - w / 2, y - h / 2, (w - 7) * fill + 6, h, strandHi, 5)}
    </g>
  )
}
// a generator: an engine box with an exhaust and a bolt
const Generator = ({ x, y, s = 1, o = 1, on = 1, t = 0, reduced }) => (o > 0.001 ? (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="generator">
    <rect x="-38" y="-20" width="76" height="40" rx="6" fill={SURF} stroke={PRI} strokeWidth="2.8" />
    <path d="M -28 20 L -28 27 M 28 20 L 28 27 M 24 -20 L 24 -30 L 32 -30" fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" />
    <StoryGlyph kind="power" x={-16} y={0} s={0.9} />
    {[2, 11, 20].map(d => <line key={d} x1={d} y1="-10" x2={d} y2="10" stroke={SEC} strokeWidth="2.6" strokeLinecap="round" />)}
    {on > 0.5 && !reduced && [0, 1].map(i => { const q = ((clock(t) / 1.4) + i / 2) % 1; return <circle key={i} cx={36 + 10 * q} cy={-32 - 12 * q} r={2.5 + 3 * q} fill={SEC} opacity={0.6 * (1 - q)} /> })}
  </g>
) : null)

// BridgePic: the near bank (power on), the outage as the gap, three decks that all stay
function BridgePic({ A, P, o }) {
  if (!(o > 0.001)) return null
  const fs = fsOf(P), t = A.t, R = A.reduced
  const land = [0.5 * A.p('bridge3', 1, 0, easeInOut) + 0.5 * A.p('short3k2', 0.45, 0, easeInOut), A.p('generator3', 0.7, 0, easeInOut), A.p('servers3', 0.7, 0, easeInOut)]
  const rows = P ? [[84, 250], [266, 432], [448, 614]] : [[110, 206], [222, 318], [334, 430]]
  const nx = P ? [24, 138] : [60, 220], fx = P ? [350, 516] : [620, 900]
  const bank = (x0, y0, x1, y1, lit, k) => <g data-obj="bank">{glowR(x0, y0, x1 - x0, y1 - y0, k, 10)}<rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill={lit ? tint(OK, 14) : SURF} stroke={PRI} strokeWidth="2.6" /></g>
  const cars = [A.since('short3k2') - 0.4, A.since('generator3') - 0.7, A.since('servers3') - 0.7]
  const arrived = [land[0] > 0.98, land[1] > 0.98, land[2] > 0.98]
  return (
    <g opacity={o}>
      {/* the gap */}
      {(P ? rows : [[110, 430]]).map(([a, b], i) => <rect key={i} x={nx[1]} y={a + 8} width={fx[0] - nx[1]} height={b - a - 16} fill={tint(SEC, 6)} />)}
      <Line x={P ? 244 : 420} y={P ? 122 : 96} text="outage" s={fs} w={800} anchor="middle" fill={SEC} />
      {!P && bank(nx[0], 110, nx[1], 430, 1, 0)}
      {!P && <g><Outlet x={140} y={226} r={24} /><Line x={140} y={296} text="power on" s={fs} w={800} anchor="middle" halo={false} /></g>}
      {rows.map(([a, b], i) => {
        const cy = P ? a + 104 : (a + b) / 2 + 12, k = land[i], ex = mix(nx[1], fx[0], k), cx = (fx[0] + fx[1]) / 2, cr = Number.isFinite(cars[i]) && cars[i] > 0 && cars[i] < 6.6 ? (cars[i] / 1.65) % 1 : null
        const lab = i === 0 ? fi(A, 'short3k2', 0.25, 0.3) : i === 1 ? fi(A, 'generator3', 0.25, 0.4) : 0
        return (
          <g key={i}>
            {P && bank(nx[0], a, nx[1], b, 1, 0)}
            {P && <g><Outlet x={81} y={a + 66} r={19} /><Line x={81} y={a + 122} text="power on" s={fs} w={800} anchor="middle" halo={false} /></g>}
            {bank(fx[0], a, fx[1], b, arrived[i], i === 0 ? pk(A, 'short3k2', 1, 0.3) : i === 1 ? pk(A, 'generator3', 1, 0.5) : pk(A, 'servers3', 1, 0.5))}
            {k > 0.001 && (
              <g data-obj="deck">
                <line x1={nx[1]} y1={cy} x2={ex} y2={cy} stroke={PRI} strokeWidth="6" strokeLinecap="round" />
                <line x1={nx[1]} y1={cy + 13} x2={ex} y2={cy + 13} stroke={SEC} strokeWidth="2.6" strokeLinecap="round" />
                {Array.from({ length: P ? 9 : 16 }, (_, j) => { const w = (fx[0] - nx[1]) / (P ? 9 : 16), q = nx[1] + j * w; return q + w <= ex + 1 && <path key={j} d={`M ${q} ${cy + 13} L ${q + w / 2} ${cy} L ${q + w} ${cy + 13}`} fill="none" stroke={SEC} strokeWidth="2" /> })}
                {cr != null && !R && <StoryGlyph kind="power" x={mix(nx[1] + 12, fx[0] - 12, cr)} y={cy - 18} s={0.75} o={clamp(cr * 8) * clamp((1 - cr) * 8)} />}
              </g>
            )}
            <Line x={(nx[1] + fx[0]) / 2} y={cy - 32 + (P ? 0 : 0)} text="UPS" s={fs} w={900} anchor="middle" o={i ? k : fi(A, 'bridge3', 0.3)} hi={i ? 0 : pk(A, 'bridge3', 1.2)} />
            {i === 0 && lab > 0.001 && <g opacity={lab}>{P ? <Outlet x={cx} y={a + 62} r={19} /> : <Outlet x={fx[0] + 50} y={(a + b) / 2} r={21} />}{P ? <Line x={cx} y={a + 122} text="power returns" s={fs} w={800} anchor="middle" halo={false} /> : <Line x={fx[0] + 88} y={(a + b) / 2 + 7} text="power returns" s={fs} w={800} halo={false} />}</g>}
            {i === 1 && lab > 0.001 && <g opacity={lab}>{P ? <Generator x={cx} y={a + 54} s={0.95} t={t} reduced={R} /> : <Generator x={fx[0] + 56} y={(a + b) / 2 + 2} t={t} reduced={R} />}{P ? <g><Line x={cx} y={a + 112} text="generator" s={fs} w={800} anchor="middle" halo={false} /><Line x={cx} y={a + 140} text="within 1 min" s={fs} w={800} anchor="middle" halo={false} /></g> : <g><Line x={fx[0] + 112} y={(a + b) / 2 - 5} text="generator" s={fs} w={800} halo={false} /><Line x={fx[0] + 112} y={(a + b) / 2 + 23} text="within 1 min" s={fs} w={800} halo={false} /></g>}</g>}
            {i === 2 && <g opacity={fi(A, 'servers3', 0.25, 0.4)}>{P ? <Dev type="server" x={cx} y={a + 48} s={0.9} t={t} reduced={R} stroke={PRI} /> : <Dev type="server" x={fx[0] + 50} y={(a + b) / 2} s={1} t={t} reduced={R} stroke={PRI} />}{P ? <Line x={cx} y={a + 104} text="AuthServer" s={fs} w={800} anchor="middle" halo={false} /> : <Line x={fx[0] + 88} y={(a + b) / 2 - 7} text="AuthServer" s={fs} w={800} halo={false} />}{P ? <g opacity={A.p('cleanly3', 0.18)}><Line x={cx} y={a + 129} text="clean" s={fs} w={800} anchor="middle" halo={false} hi={pk(A, 'cleanly3', 0.7)} /><Line x={cx} y={a + 154} text="shutdown ✓" s={fs} w={800} anchor="middle" halo={false} /></g> : <Line x={fx[0] + 88} y={(a + b) / 2 + 23} text="clean shutdown ✓" s={fs} w={800} halo={false} o={A.p('cleanly3', 0.18)} hi={pk(A, 'cleanly3', 0.7)} />}</g>}
          </g>
        )
      })}
    </g>
  )
}

function UpsRuntime({ A, P }) {
  const R = A.reduced, t = A.t, on = k => A.on(k), fs = fsOf(P), T = clock(t, R)
  const chartGone = fo(A, 'job3', 0.35)
  // b0: the dot rides down the curve; on phones it slides on at «extra»
  const rideP = P ? 0.55 * A.p('more0', 1, 0, easeInOut) + 0.45 * A.p('extra0', 1.1, 0, easeInOut) : A.p('more0', 1, 0, easeInOut)
  const riderO = fi(A, 'more0', 0.1) * fo(A, 'different1', 0.3)
  // the one battery (desktop b0)
  const s0 = A.b === 0 ? A.since('#0') : 99, ex = A.since('extra0')
  const base = 1 - 0.035 * clamp(s0, 0, 6.9), f0 = clamp(!on('extra0') ? base : Number.isFinite(ex) ? 0.76 - 0.2 * Math.min(ex, 1.7) : 0.42)
  // b1: two batteries, the same UPS at half and at full load
  const half = 1 - A.p('twenty1', 5.5, 0.1, lin)
  const rep = A.since('fast1'), full = Number.isFinite(rep) && rep >= 0 ? 1 - 0.8 * easeInOut(clamp(rep / 0.26)) : 1 - 0.8 * A.p('ten1', 1.45, 0, lin)
  const twoO = fi(A, 'different1', 0.3, 0.1) * fo(A, 'calculate2', 0.4), strand = on('eight1') ? (Number.isFinite(rep) && rep >= 0 ? clamp((rep - 0.22) / 0.04) : A.p('eight1', 0.2)) : 0
  const B = P ? { hx: 150, fx: 390, y: 470, w: 104, h: 46, ly: 576, dy: 44, s: 0.72, gap: 30, ty: 430 } : { hx: 636, fx: 806, y: 210, w: 112, h: 52, ly: 336, dy: 56, s: 0.8, gap: 32, ty: 150 }
  // b2: the maker's sheet
  const SH = P ? { x0: 24, x1: 516, y0: 412, y1: 558, ty: 438, gy: 464, rows: [486, 514, 540] } : { x0: 560, x1: 904, y0: 110, y1: 330, ty: 142, gy: 172, rows: [206, 236, 266, 296] }
  const shIn = A.p('chart2', 0.5, 0, easeInOut), shO = fi(A, 'chart2', 0.2) * chartGone, on420 = P ? 1 : 1
  const PK = P ? { u: [84, 598], p: [170, 598], lx: 222, ly: 605, la: 'start' } : { u: [672, 378], p: [776, 378], lx: 728, ly: 434, la: 'middle' }
  const upO = fi(A, 'longer2', 0.25) * chartGone, clip = A.p('longer2', 0.45, 0.25, easeInOut)
  // b4: the network card, the alerts, the battery's age
  const last = fi(A, 'card4', 0.35, 0.35)
  const U = P ? { x0: 170, y0: 120, x1: 370, y1: 250, slot: [186, 206, 290, 236], bell: [82, 190], srv: [458, 190], bellN: [82, 252], srvN: [456, 252], bat: [106, 400], batW: 120, batH: 56, testX: 190, testY: 407, cal: [106, 500], repX: 146, repY: 507 }
    : { x0: 100, y0: 130, x1: 400, y1: 330, slot: [130, 270, 270, 306], bell: [680, 160], srv: [680, 296], bellN: [724, 167], srvN: [724, 303], bat: [310, 206], batW: 128, batH: 60, testX: 418, testY: 213, cal: [170, 420], repX: 210, repY: 427 }
  const card = A.p('card4', 0.6, 0.5, easeInOut)
  const wear = A.p('wear4', 0.6), out = P ? [[170, 190], [110, 190]] : [[400, 288], [520, 288], [520, 160], [650, 160]]
  const out2 = P ? [[370, 190], [432, 190]] : [[400, 288], [520, 288], [520, 296], [648, 296]]
  const chip = (key, pts, kind) => { const s = A.since(key); if (!Number.isFinite(s) || s < 0) return null; const k = easeInOut(clamp(s / 0.8)), q = pointAlong(pts, k); return k < 1 && <g transform={`translate(${q[0]} ${q[1]})`} data-obj="alert"><circle r="14" fill={SURF} stroke={WARN} strokeWidth="2.6" /><StoryGlyph kind={kind} x={0} y={0} s={0.6} /></g> }
  return (
    <g>
      <RuntimeChart P={P} o={chartGone} axO={mix(1, 0.35, A.p('calculate2', 0.4))} minHi={pk(A, 'runtime0', 1.4)} loadHi={pk(A, 'load0', 1.4)} curveP={A.p('more0', 1, 0, easeInOut)} curveO={mix(1, 0.35, A.p('calculate2', 0.4))} curveHi={Math.max(pk(A, 'worse1', 0.8), pk(A, 'worse1', 0.8, 0.8))}
        rider={on('more0') ? rideP : null} marksO={riderO > 0 && !on('different1') ? riderO : 0} />
      <RuntimeChart P={P} o={chartGone * fo(A, 'calculate2', 0.4)} axO={0} marksO={1} d20={fi(A, 'twenty1', 0.2)} seg={A.p('ten1', 0.6, 0, easeInOut)} d10={fi(A, 'ten1', 0.2, 0.4)} d8={fi(A, 'eight1', 0.2)} hi8={pk(A, 'eight1', 1.2)} />
      <Line x={P ? 500 : 280} y={P ? 388 : 464} text="every model has its own curve" s={fs} w={700} anchor={P ? 'end' : 'middle'} o={fi(A, 'calculate2', 0.3, 0.35) * chartGone} />
      {!P && <g opacity={fo(A, 'different1', 0.3)}>
        <LoadedBattery x={700} y={210} w={150} h={68} fill={f0} n={5} plugO={[fi(A, 'extra0', 0.25), 1, fi(A, 'extra0', 0.25, 0.3), 1, fi(A, 'extra0', 0.25, 0.6)]} gap={40} s={0.95} dy={70} t={t} reduced={R} />
        <Line x={700} y={160} text="UPS battery" s={fs} w={700} anchor="middle" fill={SEC} />
      </g>}
      {twoO > 0.001 && (
        <g opacity={twoO}>
          <Line x={(B.hx + B.fx) / 2} y={B.ty} text="a different UPS" s={fs} w={700} anchor="middle" fill={SEC} />
          <LoadedBattery x={B.hx} y={B.y} w={B.w} h={B.h} fill={half} n={2} gap={B.gap} s={B.s} dy={B.dy} t={t} reduced={R} run={on('twenty1') && half > 0.01 ? 1 : 0} />
          <LoadedBattery x={B.fx} y={B.y} w={B.w} h={B.h} fill={full} n={4} gap={B.gap} s={B.s} dy={B.dy} t={t} reduced={R} run={on('ten1') && full > 0.21 ? 1 : 0} stranded={strand} strandHi={Math.max(pk(A, 'eight1', 1.2), pk(A, 'energy1', 1.4))} />
          <Line x={B.hx} y={B.ly} text="half load" s={fs} w={800} anchor="middle" hi={pk(A, 'twenty1', 1)} />
          <Line x={B.fx} y={B.ly} text="full load" s={fs} w={800} anchor="middle" hi={pk(A, 'ten1', 1)} />
          <Line x={P ? 510 : B.fx} y={P ? 604 : B.ly + 32} text="charge left over" s={fs} w={700} anchor={P ? 'end' : 'middle'} o={fi(A, 'eight1', 0.2, 0.2)} hi={pk(A, 'energy1', 1.2)} />
        </g>
      )}
      {shO > 0.001 && (
        <g opacity={shO} transform={`translate(${P ? 0 : 40 * (1 - shIn)} ${P ? 30 * (1 - shIn) : 0})`} data-obj="sheet">
          <path d={`M ${SH.x0} ${SH.y0} L ${SH.x1 - 22} ${SH.y0} L ${SH.x1} ${SH.y0 + 22} L ${SH.x1} ${SH.y1} L ${SH.x0} ${SH.y1} Z`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
          <path d={`M ${SH.x1 - 22} ${SH.y0} L ${SH.x1 - 22} ${SH.y0 + 22} L ${SH.x1} ${SH.y0 + 22}`} fill="none" stroke={PRI} strokeWidth="2.2" />
          <Line x={SH.x0 + 16} y={SH.ty} text="runtime chart" s={fs} w={900} halo={false} hi={pk(A, 'chart2', 1.2, 0.3)} />
          <Line x={SH.x0 + 16} y={SH.gy} text="IDF-2: 1,000 VA / 900 W" s={fs} w={700} halo={false} o={fi(A, 'idf2', 0.25)} hi={pk(A, 'idf2', 1.2)} />
          {SH.rows.map((y, i) => {
            const me = i === 1, k = me ? A.p('twenty2', 0.25) : 0
            return (
              <g key={y}>
                {me && glowR(SH.x0 + 12, y - 20, SH.x1 - SH.x0 - 24, 28, 0.55 * k + 0.45 * pk(A, 'twenty2', 1.2), 6, WARN, 1)}
                <g opacity={1 - k}><rect x={SH.x0 + 18} y={y - 14} width="66" height="14" rx="4" fill={tint(SEC, 35)} /><rect x={SH.x0 + 118} y={y - 14} width={[150, 116, 84, 60][i]} height="14" rx="4" fill={tint(SEC, 35)} /></g>
                {me && <Line x={SH.x0 + 18} y={y + 1} text="420 W" s={fs} w={900} halo={false} o={k} />}
                {me && <Line x={SH.x0 + 118} y={y + 1} text="≈ 10–15 min" p={tp(A, 'fifteen2', '≈ 10–15 min')} s={fs} w={900} halo={false} o={fi(A, 'fifteen2', 0.1)} hi={pk(A, 'fifteen2', 1.4)} />}
              </g>
            )
          })}
        </g>
      )}
      {upO > 0.001 && (
        <g opacity={upO}>
          <UpsBox P={P} x={PK.u[0]} y={PK.u[1]} w={P ? 108 : 116} h={P ? 44 : 48} />
          <g transform={`translate(${(1 - clip) * 70} 0)`} opacity={clamp(clip * 3)}><rect x={PK.p[0] - (P ? 30 : 42)} y={PK.p[1] - (P ? 22 : 24)} width={P ? 66 : 84} height={P ? 44 : 48} rx="8" fill={SURF} stroke={PRI} strokeWidth="2.6" /><Battery x={PK.p[0] + (P ? 2 : -1)} y={PK.p[1]} w={P ? 40 : 46} h={20} hi={pk(A, 'longer2', 1, 0.6)} /></g>
          <Line x={PK.lx} y={PK.ly} text="extra battery pack" s={fs} w={800} anchor={PK.la} o={A.p('extra2', 0.18)} hi={pk(A, 'extra2', 0.7)} />
        </g>
      )}
      <BridgePic A={A} P={P} o={fi(A, 'job3', 0.35, 0.35) * fo(A, 'card4', 0.35)} />
      {last > 0.001 && (
        <g opacity={last}>
          <g data-obj="UPS">
            <rect x={U.x0} y={U.y0} width={U.x1 - U.x0} height={U.y1 - U.y0} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.8" />
            <Txt x={U.x0 + 18} y={U.y0 + 32} s={fs} w={900} anchor="start">UPS</Txt>
            <rect x={U.slot[0]} y={U.slot[1]} width={U.slot[2] - U.slot[0]} height={U.slot[3] - U.slot[1]} rx="4" fill={BG} stroke={SEC} strokeWidth="2.2" />
            {card > 0.001 && (() => { const w = U.slot[2] - U.slot[0] - 8, h = U.slot[3] - U.slot[1] - 8, cx = U.slot[0] + 4 - (1 - card) * (P ? 130 : 96), cy = U.slot[1] + 4; return <g opacity={clamp(card * 4)} data-obj="network card"><rect x={cx} y={cy} width={w} height={h} rx="3" fill={tint(OK, 35)} stroke={PRI} strokeWidth="2.2" /><rect x={cx + 8} y={cy + h / 2 - 7} width="16" height="14" rx="2" fill={BG} stroke={PRI} strokeWidth="2" />{[0, 1].map(i => <circle key={i} cx={cx + w - 14 - i * 12} cy={cy + h / 2} r="3.4" fill={OK} opacity={R ? 1 : 0.5 + 0.5 * Math.sin(T * 6 + i * 2)} />)}</g> })()}
            <Line x={P ? 270 : U.slot[0]} y={P ? 284 : 362} text="network card" s={fs} w={800} anchor={P ? 'middle' : 'start'} o={fi(A, 'card4', 0.25, 0.6)} hi={pk(A, 'card4', 1.2, 0.7)} />
            {!P && <Battery x={U.bat[0]} y={U.bat[1]} w={U.batW} h={U.batH} fill={1 - 0.34 * wear} wear={0.5 * wear} hi={pk(A, 'wear4', 0.8)} />}
          </g>
          {P && <Battery x={U.bat[0]} y={U.bat[1]} w={U.batW} h={U.batH} fill={1 - 0.34 * wear} wear={0.5 * wear} hi={pk(A, 'wear4', 0.8)} o={fi(A, 'wear4', 0.15)} />}
          <Wire pts={out} o={fi(A, 'snmp4', 0.2)} w={2.6} dash />
          <Wire pts={out2} o={fi(A, 'servers4', 0.2)} w={2.6} dash />
          <g opacity={fi(A, 'snmp4', 0.25)}>
            <circle cx={U.bell[0]} cy={U.bell[1]} r="25" fill={SURF} stroke={PRI} strokeWidth="2.6" />
            <g transform={`rotate(${R ? 0 : 14 * Math.sin(clock(t) * 22) * pk(A, 'snmp4', 1, 0.8)} ${U.bell[0]} ${U.bell[1]})`}><g transform={`translate(${U.bell[0]} ${U.bell[1]})`}><Glyph kind="bell" s={1} /></g></g>
            <Line x={U.bellN[0]} y={U.bellN[1]} text="alerts" s={fs} w={800} anchor={P ? 'middle' : 'start'} hi={pk(A, 'snmp4', 1, 0.7)} />
          </g>
          <g opacity={fi(A, 'servers4', 0.25)}><Dev type="server" x={U.srv[0]} y={U.srv[1]} s={0.95} t={t} reduced={R} stroke={PRI} /><Line x={U.srvN[0]} y={U.srvN[1]} text="shut down" s={fs} w={800} anchor={P ? 'middle' : 'start'} hi={pk(A, 'servers4', 1, 0.7)} /></g>
          {chip('snmp4', out, 'envelope')}
          {chip('servers4', out2, 'power')}
          <Line x={U.testX} y={U.testY} text="test ✓" s={fs} w={800} o={fi(A, 'test4', 0.15)} hi={pk(A, 'test4', 0.8)} />
          <StoryGlyph kind="calendar" x={U.cal[0]} y={U.cal[1]} s={1.3} o={fi(A, 'plan4', 0.2)} />
          <Line x={U.repX} y={U.repY} text="replace: every 3–5 years" s={fs} w={800} o={A.p('three4', 0.15)} hi={pk(A, 'three4', 0.65)} />
        </g>
      )}
    </g>
  )
}
// ====================================================================================================================
// blink: blink-again
// ====================================================================================================================
// a dashed "one day" device: a phone or an access point that isn't there yet
const GhostPoe = ({ x, y, kind, o }) => (o > 0.001 ? (
  <g opacity={o} data-obj="ghost device">
    <rect x={x - 24} y={y - 19} width="48" height="38" rx="8" fill={BG} stroke={PRI} strokeWidth="2.2" strokeDasharray="5 5" />
    <g transform={`translate(${x} ${y}) scale(0.78)`}><Glyph kind={kind} c={SEC} /></g>
  </g>
) : null)

function BlinkAgain({ A, P }) {
  const R = A.reduced, t = A.t, on = k => A.on(k), fs = fsOf(P)
  const listO = fo(A, 'blink4', 0.35)
  // ---- the list ----
  const L = P ? { x0: 24, x1: 516, y0: 78, y1: 268, ry: [140, 167, 194, 226, 254] } : { x0: 60, x1: 430, y0: 88, y1: 324, ry: [160, 190, 220, 258, 300] }
  const tot = A.p('total0', 0.6, 0, lin), total = Math.round(930 * tot)
  const l5 = '930 ÷ 0.8 ≈ 1,163 W needed'
  // ---- what the 930 W carries ----
  const picO = fo(A, 'chose1', 0.35)
  const C = P
    ? { wlc: [92, 350], core: [92, 450], auth: [92, 556], phone: [410, 372], lap1: [370, 478], lap2: [460, 478], wn: [138, 357, 'start'], cn: [92, 494, 'middle'], an: [124, 563, 'start'], pn: [410, 414, 'middle'], ln: [415, 520, 'middle'] }
    : { wlc: [560, 136], core: [560, 236], auth: [560, 350], phone: [806, 146], lap1: [764, 266], lap2: [850, 266], wn: [606, 143, 'start'], cn: [560, 280, 'middle'], an: [596, 357, 'start'], pn: [806, 188, 'middle'], ln: [807, 308, 'middle'] }
  const lit = k => 0.3 + 0.7 * A.p(k, 0.3)
  const cx = C.core[0] + 50
  const poe = [ // three cables, three ports
    [[cx, C.core[1] - 10], [C.phone[0] - 28, C.phone[1]]],
    [[cx, C.core[1] + 9], [C.lap1[0] - 26, C.lap1[1]]],
    P ? [[cx, C.core[1]], [330, 436], [C.lap2[0], 436], [C.lap2[0], C.lap2[1] - 16]] : [[cx, C.core[1]], [700, 216], [C.lap2[0], 216], [C.lap2[0], C.lap2[1] - 16]],
  ]
  const poeO = fi(A, 'coresw0', 0.3, 0.4), boltK = R ? 0.6 : (clock(t) / 1.5) % 1
  // ---- the bars ----
  const x0 = P ? 40 : 120, x1 = P ? 500 : 840, by = P ? 414 : 386, bh = P ? 36 : 34, ly = P ? 388 : 360, lh = 20, under = by + bh + 28, lane = ly - 10, lane2 = P ? 350 : 326
  const b1O = fi(A, 'chose1', 0.2, 0.35) * fo(A, 'headroom3', 0.35), b2O = fi(A, 'step3', 0.15) * listO
  const X1 = v => x0 + ((x1 - x0) * v) / 1000, X2 = v => x0 + ((x1 - x0) * v) / 1500
  const vaO = fi(A, 'thousand1', 0.2) * fo(A, 'headroom2', 0.25), vx = P ? 452 : 756
  const gh = A.p('headroom2', 0.4, 0.15, easeInOut), q1 = P ? [208, under - 7] : [282, under - 7]
  // ---- the map, with the opposite ending ----
  const mapO = fi(A, 'blink4', 0.35, 0.3)
  const blip = Math.max(plateau(A, 'drops4', 1), plateau(A, 'battery4', 1.3))
  const pkP = 0.72 * A.p('floor2pc4', 1.3, 0, easeInOut) + 0.28 * A.p('gateway4', 0.35, 0, easeInOut)
  const zero = on('zero4'), chipT = zero ? 'outage: 0 s' : 'power off: 1 s'
  const plan = fi(A, 'planning5', 0.2), done = on('answered5')
  const mt = A.p('today5', 0.7, 0, easeInOut), M = P ? { x: 332, y: 244, w: 100, tx: 440, ty: 260, ta: 'start' } : { x: 432, y: 138, w: 80, tx: 472, ty: 180, ta: 'middle' }
  const ghosts = P ? [[82, 478, 'deskphone'], [292, 478, 'wifi'], [82, 556, 'wifi']] : [[560, 118, 'deskphone'], [832, 128, 'deskphone'], [740, 316, 'wifi']]
  return (
    <g>
      <DockChip P={P} text={done ? 'Dana · keeps running' : 'Dana · if the power blinks?'} mark={done ? 'done' : 'open'} hi={Math.max(pk(A, 'fix0', 1.2), pk(A, 'answered5', 1.2))} />
      {done && burst(A, 'answered5', P ? 380 : 170, 46, 26, OK)}
      {listO > 0.001 && (
        <g opacity={listO}>
          <SumList P={P} x0={L.x0} y0={L.y0} x1={L.x1} y1={L.y1} title="MDF load" sub="planning figures" subO={fi(A, 'planning0', 0.2)} rule={{ y: L.ry[2] + 10, p: A.p('total0', 0.25) }} rows={[
            { y: L.ry[0], text: 'CoreSW + PoE', o: fi(A, 'coresw0', 0.2), p: tp(A, 'coresw0', 'CoreSW + PoE'), val: '520 W', valO: fi(A, 'five0', 0.15), valHi: pk(A, 'five0', 1) },
            { y: L.ry[1], text: 'WLC1', o: fi(A, 'sixty0', 0.15), val: '60 W', valO: fi(A, 'sixty0', 0.15), valHi: pk(A, 'sixty0', 1) },
            { y: L.ry[2], text: 'AuthServer', o: fi(A, 'three0', 0.15), val: '350 W', valO: fi(A, 'three0', 0.15), valHi: pk(A, 'three0', 1) },
            { y: L.ry[3], text: 'total', bold: 1, o: fi(A, 'total0', 0.15), val: `${total} W`, valO: fi(A, 'total0', 0.1), valHi: Math.max(pk(A, 'total0', 1.4), pk(A, 'try1', 1), pk(A, 'nine1', 1.2)) },
            { y: L.ry[4], text: typ(l5, on('eleven3') ? 0.35 + 0.65 * A.p('eleven3', 0.6, 0, lin) : 0.35), bold: 1, o: fi(A, 'headroom3', 0.2, 0.3), hi: Math.max(pk(A, 'headroom3', 1.2, 0.3), pk(A, 'eleven3', 1.4)) },
          ]} />
          {(() => { const o = fi(A, 'try1', 0.2) * fo(A, 'nine1', 0.3), s = 1 + 0.14 * pk(A, 'try1', 1.2); return <QPill x={P ? 380 : 296} y={L.ry[3] - 7} o={o} s={0.86 * s} /> })()}
        </g>
      )}
      {picO > 0.001 && (
        <g opacity={picO}>
          {poe.map((pts, i) => <Wire key={i} pts={pts} w={3} o={0.35 + 0.65 * poeO} />)}
          {poe.map((pts, i) => { const q = pointAlong(pts, (boltK + i * 0.3) % 1), k = (boltK + i * 0.3) % 1; return <StoryGlyph key={i} kind="power" x={q[0]} y={q[1]} s={0.85} o={poeO * clamp(k * 6) * clamp((1 - k) * 6)} /> })}
          <g opacity={lit('coresw0')}><Dev type="switch" x={C.core[0]} y={C.core[1]} s={1} t={t} reduced={R} stroke={PRI} hi={Math.max(pk(A, 'coresw0', 1.2), pk(A, 'five0', 1))} /></g>
          <g opacity={lit('sixty0')}><WlcBox x={C.wlc[0]} y={C.wlc[1]} s={0.95} t={t} reduced={R} hi={pk(A, 'sixty0', 1)} /></g>
          <g opacity={lit('three0')}><Dev type="server" x={C.auth[0]} y={C.auth[1]} s={0.9} t={t} reduced={R} stroke={PRI} hi={pk(A, 'three0', 1)} /></g>
          <g opacity={0.3 + 0.7 * poeO}>
            <rect x={C.phone[0] - 24} y={C.phone[1] - 20} width="48" height="40" rx="7" fill={SURF} stroke={PRI} strokeWidth="2.4" /><g transform={`translate(${C.phone[0]} ${C.phone[1]}) scale(0.86)`}><Glyph kind="deskphone" c={PRI} /></g>
            <Dev type="ap" x={C.lap1[0]} y={C.lap1[1]} s={0.72} stroke={PRI} /><Dev type="ap" x={C.lap2[0]} y={C.lap2[1]} s={0.72} stroke={PRI} />
          </g>
          <Line x={C.cn[0]} y={C.cn[1]} text="CoreSW" s={fs} w={800} anchor={C.cn[2]} o={fi(A, 'coresw0', 0.2)} />
          <Line x={C.wn[0]} y={C.wn[1]} text="WLC1" s={fs} w={800} anchor={C.wn[2]} o={fi(A, 'sixty0', 0.2)} />
          <Line x={C.an[0]} y={C.an[1]} text="AuthServer" s={fs} w={800} anchor={C.an[2]} o={fi(A, 'three0', 0.2)} />
          <Line x={C.pn[0]} y={C.pn[1]} text="desk phone" s={fs} w={700} anchor={C.pn[2]} o={poeO} />
          <Line x={C.ln[0]} y={C.ln[1]} text="LAP1 · LAP2" s={fs} w={700} anchor={C.ln[2]} o={poeO} />
        </g>
      )}
      {/* bar 1: IDF-2's model, 0 to 1,000 VA */}
      {b1O > 0.001 && (
        <g opacity={b1O}>
          <RatingBar x0={x0} x1={x1} y={by} h={bh} max={1000} p={A.p('chose1', 0.7, 0.35, easeInOut)} real={900} realP={A.p('limit2', 0.6, 0, easeInOut)} hatchP={A.p('limit2', 0.3)} endHi={pk(A, 'watts2k2', 1.4)} t={t} reduced={R}
            load={{ v: 930, p: A.p('nine1', 0.8, 0, easeInOut), y: ly, h: lh, over: 900, overP: A.p('past2', 0.2), hi: pk(A, 'planned2', 1.2) }} />
          <Line x={x0} y={under} text="IDF-2’s model" s={fs} w={800} o={fi(A, 'chose1', 0.2, 0.5)} hi={pk(A, 'chose1', 1.2, 0.5)} />
          <Line x={x0} y={lane} text={on('planned2') ? 'planned load 930 W' : 'load 930 W'} s={fs} w={800} o={fi(A, 'nine1', 0.2)} hi={pk(A, 'planned2', 1.2)} />
          {vaO > 0.001 && <g opacity={vaO}><path d={`M ${vx + 6} ${lane2 - 7} L ${x1} ${lane2 - 7} L ${x1} ${by}`} fill="none" stroke={SEC} strokeWidth="2" /><Line x={vx} y={lane2} text="1,000 VA" s={fs} w={800} anchor="end" hi={pk(A, 'thousand1', 1.2)} /></g>}
          <QPill x={q1[0]} y={q1[1]} o={A.p('same1', 0.15) * fo(A, 'no2', 0.2)} s={0.95 + 0.12 * pk(A, 'same1', 0.8)} />
          <XBadge x={q1[0]} y={q1[1]} s={0.78} o={fi(A, 'no2', 0.2)} tone="neutral" />
          <Line x={X1(900)} y={under} text="900 W" s={fs} w={800} anchor="middle" o={fi(A, 'limit2', 0.2, 0.2)} hi={Math.max(pk(A, 'limit2', 1.2, 0.2), pk(A, 'watts2k2', 1.4))} />
          <Line x={P ? 500 : 786} y={lane} text="over 900 W" s={fs} w={900} anchor="end" fill={FAULT_TEXT} o={fi(A, 'past2', 0.15)} />
          {gh > 0.001 && <g opacity={clamp(gh * 3)}><rect x={X1(930) + 2} y={ly} width={(P ? 40 : 120) * gh} height={lh} rx="3" fill="none" stroke={PRI} strokeWidth="2.2" strokeDasharray="6 5" /><Line x={P ? 512 : 798} y={lane2} text="+ headroom" s={fs} w={800} anchor={P ? 'end' : 'start'} hi={pk(A, 'headroom2', 1.2, 0.2)} /></g>}
          <Line x={P ? 500 : 828} y={under + 28} text="size by watts" s={fs} w={800} anchor="end" o={A.p('habit2', 0.15)} hi={pk(A, 'habit2', 0.7)} />
        </g>
      )}
      {/* bar 2: the next step up, 0 to 1,500 VA */}
      {b2O > 0.001 && (
        <g opacity={b2O}>
          <RatingBar x0={x0} x1={x1} y={by} h={bh} max={1500} p={A.p('step3', 0.5, 0, easeInOut)} real={1350} realP={A.p('thirteen3', 0.6, 0, easeInOut)} hatchP={A.p('thirteen3', 0.3, 0.3)} hi={pk(A, 'lineinteractive3', 0.8)} t={t} reduced={R} />
          <Line x={x1} y={by - 14} text="1,500 VA" s={fs} w={800} anchor="end" o={fi(A, 'fifteen3', 0.2)} hi={pk(A, 'fifteen3', 1.2)} />
          <Line x={P ? 500 : X2(1350)} y={under} text="1,350 W" s={fs} w={800} anchor={P ? 'end' : 'middle'} o={fi(A, 'thirteen3', 0.2, 0.3)} hi={pk(A, 'thirteen3', 1.2, 0.3)} />
          {(() => { const o = fi(A, 'thirteen3', 0.2, 0.7); return o > 0.001 && <g opacity={o}><line x1={X2(1163)} y1={by - 6} x2={X2(1163)} y2={by + bh + 8} stroke={PRI} strokeWidth="3.4" /><Line x={X2(1163) + (P ? 14 : 24)} y={under} text="1,163 W" s={fs} w={800} anchor="end" /><OkDisc x={X2(1163)} y={by - 19} s={0.95} /></g> })()}
          <Line x={x0} y={under} text="line-interactive" s={fs} w={800} o={A.p('lineinteractive3', 0.15)} hi={pk(A, 'lineinteractive3', 0.75)} />
        </g>
      )}
      {/* blink the power again */}
      {mapO > 0.001 && (
        <MdfMap
          P={P} t={t} reduced={R} o={mapO} ups="on" slotText="UPS" lamp={1 - blip} feed={1 - blip} power={1} powerHi={pk(A, 'battery4', 1.8)} slotHi={Math.max(pk(A, 'battery4', 1.4), pk(A, 'battery4', 1.4, 1.2))}
          ok={{ core: fi(A, 'coresw4', 0.2) * fo(A, 'gateway4', 0.15), gw: A.p('gateway4', 0.15, 0.3) * fo(A, 'answered5', 0.3), idf: A.p('gateway4', 0.15, 0.3) * fo(A, 'planning5', 0.4), pc: A.p('gateway4', 0.15, 0.4) * fo(A, 'planning5', 0.4), wlc: fi(A, 'authserver4', 0.2) * fo(A, 'planning5', 0.4), auth: fi(A, 'authserver4', 0.2, 0.15) * fo(A, 'planning5', 0.4), laptop: fi(A, 'laptop4', 0.2, 0.2) * fo(A, 'planning5', 0.4), phone: fi(A, 'poe4', 0.2, 1) * fo(A, 'planning5', 0.4), lap1: fi(A, 'poe4', 0.2, 1.1) * fo(A, 'planning5', 0.4), lap2: fi(A, 'poe4', 0.2, 1.2) * fo(A, 'planning5', 0.4) }}
          bolts={{ p: A.p('poe4', 1, 0, easeInOut), stop: 0.64, o: fi(A, 'poe4', 0.15) * fo(A, 'fill5', 0.3) }}
          packet={on('floor2pc4') ? { p: pkP * 0.985, stop: 0, o: fo(A, 'answered5', 0.3) } : null}
          gwTag={A.p('gateway4', 0.15) * fo(A, 'answered5', 0.3)} floorHi={pk(A, 'floor2pc4', 1.2)}
          roomHi={0.45 * pk(A, 'working5', 1.8)} hi={{ core: Math.max(pk(A, 'coresw4', 1), pk(A, 'planning5', 1.2), pk(A, 'today5', 1.2)), wlc: pk(A, 'authserver4', 1), auth: pk(A, 'authserver4', 1, 0.15) }}
        />
      )}
      {mapO > 0.001 && <GlyphChip x={P ? 24 : 386} text={chipT} o={(P ? A.p('zero4', 0.15) : fi(A, 'drops4', 0.15)) * fo(A, 'answered5', 0.3)} hi={Math.max(pk(A, 'zero4', 0.6), pk(A, 'drops4', 1))} />}
      {plan > 0.001 && (P
        ? <Line x={270} y={568} text="520 W = planning figure" s={fs} w={800} anchor="middle" o={plan * fo(A, 'thirtysix5', 0.25)} hi={pk(A, 'planning5', 1.4)} />
        : <g opacity={plan}><Line x={366} y={326} text="520 W" s={fs} w={900} hi={pk(A, 'planning5', 1.4)} /><Line x={366} y={352} text="planning figure" s={fs} w={700} /></g>)}
      {ghosts.map(([gx, gy, k], i) => <GhostPoe key={i} x={gx} y={gy} kind={k} o={A.p('fill5', 0.3, i * 0.3) * (P && i === 2 ? fo(A, 'thirtysix5', 0.25) : 1)} />)}
      {on('thirtysix5') && <LabStrip P={P} y={P ? 580 : 456} lab="36" text="read the PoE load" p={tp(A, 'thirtysix5', 'Lab 36 · read the PoE load')} o={fi(A, 'thirtysix5', 0.2)} sub={' '} subP={0} hi={pk(A, 'thirtysix5', 1.2)} />}
      {on('show5') && <Txt x={(P ? 24 : 40) + 54} y={P ? 636 : 508} s={19} w={700} anchor="start" fill={PRI} o={A.p('show5', 0.15)}>show power inline</Txt>}
      {mt > 0.001 && (
        <g opacity={clamp(mt * 3)} data-obj="meter">
          {glowR(M.x, M.y, M.w, 16, pk(A, 'today5', 1.4), 5)}
          <rect x={M.x} y={M.y} width={M.w} height="16" rx="4" fill={BG} stroke={PRI} strokeWidth="2.2" />
          <rect x={M.x + 2.5} y={M.y + 2.5} width={(M.w - 5) * 0.16 * mt} height="11" rx="2" fill={OK} />
          <Line x={M.tx} y={M.ty} text="today" s={fs} w={800} anchor={M.ta} />
        </g>
      )}
    </g>
  )
}
// ====================================================================================================================
// pdu: pdu-grades (PowerChain row4, PduCard × 4)
// ====================================================================================================================
const CH = {
  d: { y: 130, wall: 110, ups: 330, pdu: 560, uw: 132, uh: 58, pw: 150, ph: 40, ny: 184, devs: [[782, 92], [782, 142], [782, 192]], end: 750, nx: 816, na: 'start', tagY: 184, long: [560, 184], frozen: [868, 232, 'middle'], ok: [940 - 12, 170], pduName: [560, 98] },
  p: { y: 116, wall: 52, ups: 160, pdu: 284, uw: 96, uh: 46, pw: 104, ph: 36, ny: 158, devs: [[386, 85], [386, 117], [386, 149]], end: 378, nx: 510, na: 'end', tagY: 184, long: [270, 186], frozen: [508, 184, 'end'], pduName: [284, 88] },
}
const CH_DEV = [['CoreSW', 'switch', 0.46], ['WLC1', 'wlc', 0.56], ['AuthServer', 'server', 0.5]]
// a strip of n outlets (the PDU itself): x, y = its centre; k 0..1 draws the outlets left to right
// off: one outlet's index, or a list of them
const isOff = (off, i) => (Array.isArray(off) ? off.includes(i) : off === i)
function Strip({ x, y, w, h, n = 5, k = 1, dash = 0, hi = 0, off = -1 }) {
  return (
    <g data-obj="PDU">
      {glowR(x - w / 2, y - h / 2, w, h, hi, 7)}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="7" fill={dash > 0.5 ? BG : SURF} stroke={dash > 0.5 ? SEC : PRI} strokeWidth="2.6" strokeDasharray={dash > 0.5 ? '7 6' : undefined} />
      {Array.from({ length: n }, (_, i) => {
        const q = clamp(k * n - i), px = x - w / 2 + (w * (i + 0.5)) / n, s = Math.min(9, w / n / 2.6)
        return q > 0.001 && <g key={i} opacity={q * (isOff(off, i) ? 0.4 : 1)}><rect x={px - s} y={y - s} width={2 * s} height={2 * s} rx="3" fill={BG} stroke={SEC} strokeWidth="1.8" /><path d={`M ${px - s * 0.36} ${y - s * 0.4} l 0 ${s * 0.8} M ${px + s * 0.36} ${y - s * 0.4} l 0 ${s * 0.8}`} stroke={PRI} strokeWidth="2" strokeLinecap="round" /></g>
      })}
    </g>
  )
}
// PowerChain row4: wall → UPS → PDU → three devices
function PowerChain4({ P, t, reduced, pduIn, outlets, larger, plugs, lamp = 1, fill = 1, dev = [1, 1, 1], ok = 0, upsHi = 0, batHi = 0, cableHi = 0, pduHi = 0, live = 1, feed = 1 }) {
  const M = CH[P ? 'p' : 'd'], fs = fsOf(P), y = M.y
  const a = [[M.wall + (P ? 20 : 24), y], [M.ups - M.uw / 2, y]], b = [[M.ups + M.uw / 2, y], [M.pdu - M.pw / 2, y]]
  const c = M.devs.map(([, dy]) => { const x0 = M.pdu + M.pw / 2, xm = P ? 350 : 690; return [[x0, y + (dy - y) * 0.2], [xm, y + (dy - y) * 0.2], [P ? 360 : 716, dy], [M.end, dy]] })
  return (
    <g>
      <Wire pts={a} w={4} />
      <Dots pts={a} t={t} reduced={reduced} o={lamp > 0.5 ? feed : 0} />
      <Wire pts={b} w={9} p={larger} /><Dots pts={b} t={t} reduced={reduced} o={larger > 0.98 ? live : 0} c={BG} r={3} />
      {c.map((pts, i) => <g key={i}><Wire pts={pts} w={2.8} p={clamp(plugs * 1.6 - i * 0.3)} hi={cableHi} /><Dots pts={pts} t={t} reduced={reduced} o={plugs > 0.98 ? live * (dev[i] > 0.5 ? 1 : 0) : 0} r={3} /></g>)}
      <Outlet x={M.wall} y={y} r={P ? 18 : 22} lamp={lamp} />
      <Line x={M.wall} y={P ? M.ny : M.ny} text="wall" s={fs} w={700} anchor="middle" />
      <UpsBox P={P} x={M.ups} y={y} w={M.uw} h={M.uh} fill={fill} hi={upsHi} batHi={batHi} />
      <Strip x={M.pdu} y={y} w={M.pw} h={M.ph} k={outlets} dash={1 - pduIn} hi={pduHi} />
      {CH_DEV.map(([name, kind, s], i) => {
        const [dx, dy] = M.devs[i], k = Math.min(0.32 + 0.68 * clamp(dev[i]), 0.65 + 0.35 * plugs)
        return (
          <g key={name} opacity={k} data-obj={name}>
            {!P && (kind === 'wlc' ? <WlcBox x={dx} y={dy} s={s} t={t} reduced={reduced} /> : <Dev type={kind} x={dx} y={dy} s={s} t={t} reduced={reduced} stroke={PRI} />)}
            {P && <circle cx={dx} cy={dy} r="6" fill={dev[i] > 0.5 && plugs > 0.98 ? OK : BG} stroke={PRI} strokeWidth="2" />}
            <Line x={M.nx} y={dy + 7} text={name} s={fs} w={800} anchor={M.na} />
          </g>
        )
      })}
      {ok > 0.001 && <OkDisc x={P ? 386 : 804} y={P ? 149 : 178} s={0.72} o={ok} />}
    </g>
  )
}
// PduCard: the SAME strip four times, each grade adding one part. level 0 basic · 1 + display · 2 + network link · 3 + toggles
const PDU_NAMES = ['Basic', 'Metered', 'Monitored', 'Switched']
function PduCard({ P, x, y, w, h, level, o = 1, shown = 0, hi = 0, disp = 1, needle, amps = 0, limit = 0, limitHi = 0, bracket = 0, q = 0, link = 1, bell, toggles = 1, offIdx = -1, ghostPlug = 0, feet = 0, person = 0, sub, subO = 1, subHi = 0, tag, tagO = 0, t = 0, reduced, children }) {
  if (!(o > 0.001)) return null
  const fs = fsOf(P), cx = x + w / 2, n = 4, sw = P ? 136 : 124, sx = P ? cx - 14 : cx - 16, sy = y + (P ? 98 : 104)
  const mx0 = sx - sw / 2, mw = P ? 104 : 92, my = y + (P ? 48 : 50), mh = 20, nx = mix(mx0 + 6, mx0 + mw - 6, clamp(dflt(needle, 0)))
  const deskX = x + w - 28, lk = [[sx + sw / 2, sy], [deskX, sy], [deskX, y + (P ? 52 : 56)]]
  return (
    <g opacity={o} data-obj="PDU card">
      {glowR(x, y, w, h, hi, 12)}
      <rect x={x} y={y} width={w} height={h} rx="12" fill={shown > 0.5 ? SURF : 'none'} stroke={shown > 0.5 ? PRI : SEC} strokeWidth="2.4" strokeDasharray={shown > 0.5 ? undefined : '8 7'} />
      {shown < 0.999 && <Txt x={x + 14} y={y + 28} s={fs} w={900} anchor="start" o={0.35 * (1 - shown)}>{PDU_NAMES[level]}</Txt>}
      {shown > 0.001 && (
        <g opacity={shown}>
          <Txt x={x + 14} y={y + 28} s={fs} w={900} anchor="start">{PDU_NAMES[level]}</Txt>
          <Strip x={sx} y={sy} w={sw} h={P ? 32 : 32} n={n} off={offIdx} />
          {level > 0 && disp > 0.001 && (
            <g opacity={disp} data-obj="display">
              <rect x={mx0} y={my} width={mw} height={mh} rx="4" fill={BG} stroke={PRI} strokeWidth="2.2" />
              <line x1={mx0 + 12} y1={my + mh} x2={mx0 + 12} y2={sy - 16} stroke={SEC} strokeWidth="2.2" />
              {needle != null && <line x1={nx} y1={my + 3} x2={nx} y2={my + mh - 3} stroke={OK} strokeWidth="5" strokeLinecap="round" />}
              {limit > 0.001 && <g opacity={limit}>{glowR(mx0 + mw - 7, my - 5, 6, mh + 10, limitHi, 3)}<line x1={mx0 + mw - 4} y1={my - 6} x2={mx0 + mw - 4} y2={my + mh + 6} stroke={PRI} strokeWidth="4" /></g>}
              {bracket > 0.001 && <path d={`M ${nx} ${my + mh + 4} l 0 5 L ${mix(nx, mx0 + mw - 4, bracket)} ${my + mh + 9} l 0 -3`} fill="none" stroke={WARN} strokeWidth="2.8" strokeLinecap="round" />}
              {amps > 0.001 && <Line x={mx0 + mw + 10} y={my + 17} text={limit > 0.5 ? 'limit' : 'amps'} s={fs} w={800} halo={false} o={amps} hi={limitHi} />}
            </g>
          )}
          {level > 1 && link > 0.001 && (
            <g opacity={link} data-obj="network link">
              <path d={dOf(lk)} fill="none" stroke={SEC} strokeWidth="2.6" strokeDasharray="6 5" strokeDashoffset={reduced ? 0 : -((clock(t) * 16) % 11)} />
              <g transform={`translate(${deskX} ${y + 30})`}><rect x="-16" y="-13" width="32" height="21" rx="3" fill={BG} stroke={PRI} strokeWidth="2.4" /><path d="M -8 15 L 8 15 M 0 8 L 0 15" stroke={PRI} strokeWidth="2.4" strokeLinecap="round" /></g>
              {bell != null && bell < 1 && (() => { const p = pointAlong(lk, bell); return <g transform={`translate(${p[0]} ${p[1]})`} data-obj="alert"><circle r="13" fill={SURF} stroke={WARN} strokeWidth="2.4" /><g transform="scale(0.55)"><Glyph kind="bell" c={PRI} /></g></g> })()}
            </g>
          )}
          {level > 2 && toggles > 0.001 && Array.from({ length: n }, (_, i) => { const px = sx - sw / 2 + (sw * (i + 0.5)) / n, on = !isOff(offIdx, i), k = clamp(toggles * n - i); return k > 0.001 && <g key={i} opacity={k} data-obj="toggle"><rect x={px - 11} y={sy + 22} width="22" height="13" rx="6.5" fill={on ? tint(OK, 60) : BG} stroke={PRI} strokeWidth="2" /><circle cx={on ? px + 4.5 : px - 4.5} cy={sy + 28.5} r="4" fill={PRI} /></g> })}
          {ghostPlug > 0.001 && <g transform={`translate(${sx + sw * 0.375} ${sy + 42 - (reduced ? 0 : 3 * Math.sin(clock(t) * 4))})`} opacity={ghostPlug}><PlugGlyph x={0} y={0} s={0.72} /></g>}
          {q > 0.001 && <QPill x={mx0 + mw - 4} y={my - 14} s={0.62} o={q} />}
          {feet > 0.001 && [-9, 9].map(d => <ellipse key={d} cx={cx + d} cy={y + h - 24 + (d > 0 ? -4 : 3)} rx="5.5" ry="10" fill={WARN} opacity={feet} />)}
          {person > 0.001 && <g transform={`translate(${x + w - 22} ${sy - 3})`} opacity={person} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinecap="round" data-obj="person"><circle cy="-9" r="7" /><path d="M -12 17 Q -12 2 0 2 Q 12 2 12 17" /></g>}
          {sub && <Line x={cx} y={y + h - 14} text={sub} s={fs} w={800} anchor="middle" halo={false} o={subO} hi={subHi} />}
          {tag && <OnPill x={x + w - 14} y={y + 28} text={tag} s={fs} w={800} anchor="end" stroke={OK} pad={12} o={tagO} hi={0.8 * tagO * subHi} />}
        </g>
      )}
      {children}
    </g>
  )
}

function PduGrades({ A, P }) {
  const R = A.reduced, t = A.t, T = clock(t, R), on = k => A.on(k), fs = fsOf(P), M = CH[P ? 'p' : 'd']
  // ---- b4: the frozen server, then the long outage ----
  const so = A.since('outage4'), sOne = A.since('one4'), after = on('one4')
  const o1 = on('outage4') ? (Number.isFinite(so) ? so : 99) : -1
  const lamp = o1 >= 0 && o1 < 1.75 ? 0 : 1
  const fill = o1 < 0 ? 1 : o1 < 1.75 ? 1 - clamp(o1 / 0.8) : clamp((o1 - 1.75) / 3)
  const blackout = o1 >= 0 ? clamp((o1 - 0.85) / 0.15) : 0
  const back = i => (after ? (Number.isFinite(sOne) ? clamp((sOne - 0.5 * i) / 0.15) : 1) : 0)
  const srvOff = A.p('off4', 0.2) * (1 - A.p('restarts4', 0.25))
  const dev = [0, 1, 2].map(i => Math.min(1 - blackout * (1 - back(i)), i === 2 ? 1 - srvOff : 1))
  const frozen = fi(A, 'freezes4', 0.2) * fo(A, 'restarts4', 0.25)
  // ---- the cards ----
  const box = i => (P ? { x: i % 2 ? 278 : 24, y: 214 + 180 * Math.floor(i / 2), w: 238, h: 168 } : { x: 40 + i * 225, y: 250, w: 205, h: 180 })
  const turn = i => 0.5 * pk(A, 'four2', 0.55, i * 0.18)
  const dim123 = fo(A, 'pay4', 0.35)
  const dimO = [0.35 + 0.65 * dim123, 0.35 + 0.65 * Math.max(dim123, A.p('metered5', 0.3)), 0.35 + 0.65 * dim123, 0.35 + 0.65 * Math.max(fo(A, 'metered5', 0.3), A.p('switched5', 0.3))]
  const sway = R ? 0 : 0.02 * Math.sin(T * 1.7)
  const swing = d => 0.5 * A.p('amps2', 0.8, d, backOut) + sway * (on('amps2') ? 1 : 0)
  const needle = clamp(swing(0) + 0.16 * pk(A, 'check5', 1.6))
  const offIdx = (on('off3') && !on('pay4') && Number.isFinite(A.since('off3')) && A.since('off3') < 0.75) || srvOff > 0.5 ? 3 : blackout > 0.5 && !on('metered5') ? [0, 1, 2, 3].filter(i => back(Math.min(i, 2)) < 0.5) : -1
  const bellS = A.since('alerts3'), bell = on('alerts3') ? (Number.isFinite(bellS) ? bellS / 0.9 : 1) : null
  const sh2 = fi(A, 'metered2', 0.3), sh3 = fi(A, 'monitored3', 0.3), sh4 = fi(A, 'switched3', 0.3)
  // b0–b1: the MDF rack alone in the lower half; the upright PDU hangs at its side. The four cards arrive on «four»
  const cardIn = i => fi(A, 'four2', 0.3, 0.1 + i * 0.16)
  const rackO = fo(A, 'four2', 0.3) * (1 - 0.5 * A.p('protocol1', 0.4) * (1 - A.p('shares1', 0.3))), side = A.p('upright0', 0.7, 0.1, easeInOut)
  const RK = P ? { x: 150, w: 190, y1: 562, u: 13.4, px: 350, nx: 388, name: [245, 592], ty: [330, 362, 398] } : { x: 370, w: 200, y1: 496, u: 10, px: 582, nx: 622, name: [352, 382], ty: [330, 362, 398] }
  const rkTop = RK.y1 - 24 * RK.u, rkH = RK.y1 - rkTop - 16
  const rkItems = ['ups', 'server', 'wlc', 'switch', 'manager', 'patch', 'manager', 'patch', 'fpanel'].map((kind, i) => ({ id: `r${i}`, kind, at: i ? i + 2 : 1, h: i ? 1 : 2, p: 1, o: 1, lights: 1 }))
  // ---- the band under the cards ----
  const homeO = fi(A, 'home4', 0.25) * fo(A, 'outage4', 0.3), H = P ? [308, 612] : [730, 482]
  const chO = fi(A, 'outage4', 0.3, 1) * fo(A, 'metered5', 0.35)
  const G = P ? { x0: 124, x1: 262, base: 621, hgt: 13, sp: 430, sh: 48, cx: 24, cy: 616, l1: [193, 645, 'middle'], l2: [430, 645, 'middle'] } : { x0: 320, x1: 500, base: 508, hgt: 15, sp: 676, sh: 66, cx: 220, cy: 497, l1: [516, 497, 'start'], l2: [706, 497, 'start'] }
  const seg = (G.x1 - G.x0 - 12) / 3
  const steps = [[G.x0, G.base]]
  for (let i = 0; i < 3; i++) { const x = G.x0 + 12 + i * seg, lo = G.base - i * G.hgt * 0.62; steps.push([x, lo], [x + 3, lo - G.hgt], [x + 9, lo - G.hgt * 0.62], [x + seg, lo - G.hgt * 0.62]) }
  const drawn = after ? (Number.isFinite(sOne) ? clamp(sOne / 1.5) : 1) : 0
  const spike = A.p('startup4', 0.6, 0, easeInOut), ghostPdu = fi(A, 'protocol1', 0.3) * fo(A, 'context1', 0.35)
  const longO = fi(A, 'distribution0', 0.15) * fo(A, 'protocol1', 0.25)
  return (
    <g>
      <PowerChain4
        P={P} t={t} reduced={R} pduIn={fi(A, 'pdu0', 0.2)} outlets={A.p('outlets0', 0.8, 0, lin)} larger={A.p('larger0', 0.7, 0, easeInOut)} plugs={A.p('plug0', 0.8, 0, easeInOut)}
        lamp={lamp} fill={fill} dev={dev} live={1 - blackout * (after ? 0 : 1)} ok={fi(A, 'restarts4', 0.2, 0.3) * fo(A, 'outage4', 0.3)} batHi={Math.max(pk(A, 'battery1', 1.4), pk(A, 'outage4', 1))} cableHi={Math.max(pk(A, 'shares1', 0.7), 0.7 * pk(A, 'plug0', 1.2))} pduHi={Math.max(pk(A, 'pdu0', 1), pk(A, 'shares1', 0.7))}
      />
      <Line x={M.pduName[0]} y={M.pduName[1]} text="PDU" s={fs} w={900} anchor="middle" o={fi(A, 'pdu0', 0.15)} hi={pk(A, 'pdu0', 1)} />
      <Line x={M.long[0]} y={M.long[1]} text="power distribution unit" p={tp(A, 'distribution0', 'power distribution unit')} s={fs} w={700} anchor="middle" o={longO} hi={pk(A, 'distribution0', 1.6)} />
      {/* the other PDU */}
      {ghostPdu > 0.001 && (
        <g opacity={ghostPdu} data-obj="protocol data unit">
          {(() => { const w = P ? 78 : 96, h = P ? 40 : 48, x = M.pdu, y = M.y; return <g><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="6" fill={BG} stroke={SEC} strokeWidth="2.8" strokeDasharray="7 5" /><path d={`M ${x - w / 2 + 4} ${y - h / 2 + 5} L ${x} ${y + 5} L ${x + w / 2 - 4} ${y - h / 2 + 5}`} fill="none" stroke={SEC} strokeWidth="2.6" strokeDasharray="7 5" /></g> })()}
          <Line x={P ? 284 : M.long[0]} y={M.long[1]} text="protocol data unit" s={fs} w={700} anchor="middle" hi={pk(A, 'protocol1', 1.2)} />
          <XBadge x={M.pdu + (P ? 34 : 44)} y={M.y - (P ? 16 : 22)} s={0.8} o={fi(A, 'different1', 0.2)} tone="neutral" />
        </g>
      )}
      {/* UPS is not PDU */}
      {(() => { const o = fi(A, 'mix1', 0.2) * fo(A, 'four2', 0.3), x = (M.ups + M.uw / 2 + M.pdu - M.pw / 2) / 2; return o > 0.001 && <g opacity={o} transform={`translate(${x} ${M.y}) scale(${P ? 0.62 : 1 + 0.2 * pk(A, 'mix1', 0.7)})`} data-obj="not equal"><circle r="19" fill={SURF} stroke={WARN} strokeWidth="2.8" /><path d="M -9 -4.5 L 9 -4.5 M -9 4.5 L 9 4.5 M 5 -11 L -5 11" stroke={PRI} strokeWidth="3" strokeLinecap="round" /></g> })()}
      <Line x={M.ups} y={M.tagY} text="battery" s={fs} w={800} anchor="middle" o={fi(A, 'battery1', 0.2) * fo(A, 'four2', 0.3)} hi={pk(A, 'battery1', 1.2)} />
      <Line x={M.pdu} y={M.tagY} text="shares" s={fs} w={800} anchor="middle" o={A.p('shares1', 0.15) * fo(A, 'four2', 0.3)} hi={pk(A, 'shares1', 0.7)} />
      {frozen > 0.001 && <OnPill x={M.frozen[0]} y={M.frozen[1]} text="frozen" s={fs} w={800} anchor={M.frozen[2]} stroke={WARN} pad={9} o={frozen} hi={pk(A, 'freezes4', 1.2)} />}
      {/* our own rack, with the PDU upright at its side */}
      {rackO > 0.001 && (
        <g opacity={rackO} data-obj="rack">
          <RackElevation P={P} t={t} reduced={R} x={RK.x} w={RK.w} y1={RK.y1} u={RK.u} n={24} kind="rails" labels={0} items={rkItems} hatch={{ from: 11, to: 15, p: 1, o: 0.8 }} slotHi={[{ from: 1, to: 15, k: 0.9 * pk(A, 'fifteen0', 1) }]} />
          <Line x={RK.name[0]} y={RK.name[1]} text="MDF rack" s={fs} w={800} anchor={P ? 'middle' : 'end'} />
          {side > 0.001 && (
            <g transform={`translate(${(60 * (1 - side)).toFixed(1)} 0)`} opacity={clamp(side * 3)} data-obj="upright PDU">
              {glowR(RK.px, rkTop + 8, 20, rkH, Math.max(pk(A, 'upright0', 1.6, 0.5), pk(A, 'shares1', 0.7)), 5)}
              <rect x={RK.px} y={rkTop + 8} width="20" height={rkH} rx="5" fill={SURF} stroke={PRI} strokeWidth="2.6" />
              {Array.from({ length: 10 }, (_, i) => <rect key={i} x={RK.px + 5} y={rkTop + 18 + (i * (rkH - 18)) / 10} width="10" height="11" rx="2" fill={BG} stroke={OK} strokeWidth="2" />)}
            </g>
          )}
          <Line x={RK.nx} y={RK.ty[0]} text={P ? 'PDU: upright' : 'PDU: upright, at the side'} s={fs} w={800} o={fi(A, 'upright0', 0.2, 0.2)} hi={pk(A, 'upright0', 1.4, 0.2)} />
          <Line x={RK.nx} y={RK.ty[1]} text="+ 0U" s={fs} w={800} o={fi(A, 'adds0', 0.2)} hi={pk(A, 'adds0', 1)} />
          <Line x={RK.nx} y={RK.ty[2]} text="still 15U ✓" s={fs} w={900} o={A.p('fifteen0', 0.15)} hi={pk(A, 'fifteen0', 0.75)} />
        </g>
      )}
      {/* the four grades */}
      <PduCard P={P} {...box(0)} level={0} o={dimO[0] * cardIn(0)} hi={Math.max(turn(0), pk(A, 'basic2', 1.2))} shown={fi(A, 'basic2', 0.3)} t={t} reduced={R} />
      <PduCard P={P} {...box(1)} level={1} o={dimO[1] * cardIn(1)} hi={Math.max(turn(1), pk(A, 'metered2', 1.2), pk(A, 'mix3', 1.4), pk(A, 'metered5', 1.2))} shown={sh2} t={t} reduced={R}
        needle={on('amps2') ? needle : null} amps={fi(A, 'amps2', 0.2)} limit={fi(A, 'limit2', 0.2)} limitHi={Math.max(pk(A, 'limit2', 1.2), pk(A, 'limit2k2', 0.7))} bracket={A.p('limit2', 0.5, 0.35) * fo(A, 'monitored3', 0.3)}
        q={A.p('limit2k2', 0.15) * fo(A, 'monitored3', 0.25)} ghostPlug={fi(A, 'device2', 0.25) * fo(A, 'monitored3', 0.25)} feet={fi(A, 'stand3', 0.25) * fo(A, 'rack3', 0.15)} person={P ? 0 : fi(A, 'rack3', 0.25)}
        sub="read at the rack" subO={fi(A, 'rack3', 0.2, 0.1)} subHi={Math.max(pk(A, 'rack3', 1.2), pk(A, 'metered5', 1))} tag="MDF ✓" tagO={fi(A, 'metered5', 0.2, 0.2)} />
      <PduCard P={P} {...box(2)} level={2} o={dimO[2] * cardIn(2)} hi={Math.max(turn(2), pk(A, 'monitored3', 1.2), pk(A, 'mix3', 1.4))} shown={sh3} t={t} reduced={R}
        needle={clamp(0.5 + sway)} link={fi(A, 'monitored3', 0.4, 0.4)} bell={bell} feet={fi(A, 'stand3', 0.25, 0.2) * fo(A, 'desk3', 0.15)} sub="read at your desk" subO={fi(A, 'desk3', 0.2, 0.1)} subHi={pk(A, 'desk3', 1.2)} />
      <PduCard P={P} {...box(3)} level={3} o={dimO[3] * cardIn(3)} hi={Math.max(turn(3), pk(A, 'switched3', 1.2), pk(A, 'pay4', 1.2), pk(A, 'switched5', 1.2))} shown={sh4} t={t} reduced={R}
        needle={clamp(0.5 + sway)} toggles={A.p('switched3', 0.8, 0.3, lin)} offIdx={offIdx} sub={on('remote5') ? 'remote restarts' : 'on/off remotely'} subO={fi(A, 'switched3', 0.2, 0.3)} subHi={Math.max(pk(A, 'off3', 1.2), pk(A, 'remote5', 1.2))} />
      {/* from home */}
      {homeO > 0.001 && (
        <g opacity={homeO} data-obj="home">
          <path d={P ? `M ${H[0]} 582 L ${H[0]} 566` : `M ${H[0]} 450 L ${H[0]} 434`} stroke={SEC} strokeWidth="2.8" strokeDasharray="5 4" />
          <StoryGlyph kind="house" x={H[0]} y={H[1]} s={P ? 1.7 : 1.7} />
          <Laptop x={H[0] + (P ? 62 : 58)} y={H[1] + 2} s={0.8} />
          <Line x={H[0] + (P ? 202 : 94)} y={H[1] + 8} text="from home" s={fs} w={800} anchor={P ? 'end' : 'start'} hi={pk(A, 'home4', 1.2)} />
        </g>
      )}
      {/* outlets back one by one, or all at once */}
      {chO > 0.001 && (
        <g opacity={chO} data-obj="strip chart">
          <Line x={G.cx} y={G.cy} text="current" s={fs} w={700} fill={SEC} />
          <path d={`M ${G.x0} ${G.base} L ${G.x1} ${G.base}`} stroke={SEC} strokeWidth="2.2" />
          <path d={dOf(partialPts(steps, Math.max(0.001, drawn)))} fill="none" stroke={OK} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" />
          <Line x={G.l1[0]} y={G.l1[1]} text="one by one" s={fs} w={800} anchor={G.l1[2]} o={fi(A, 'one4', 0.2)} hi={pk(A, 'one4', 1.2)} />
          {spike > 0.001 && (
            <g>
              <path d={`M ${G.sp - 16} ${G.base} L ${G.sp} ${G.base - G.sh * spike} L ${G.sp + 16} ${G.base} Z`} fill={tint(WARN, 14)} stroke={WARN} strokeWidth="2.6" strokeDasharray="6 4" strokeLinejoin="round" />
              <Line x={G.l2[0]} y={G.l2[1]} text="all at once" s={fs} w={800} anchor={G.l2[2]} o={fi(A, 'startup4', 0.2, 0.3)} />
              <XBadge x={G.sp + 20} y={G.base - G.sh * 0.72} s={0.7} o={A.p('once4', 0.15)} tone="neutral" />
            </g>
          )}
        </g>
      )}
      {on('choose5') && <LabStrip P={P} y={P ? 580 : 446} lab="36" text="pick a PDU, and say why" p={tp(A, 'choose5', 'Lab 36 · pick a PDU, and say why')} o={fi(A, 'choose5', 0.2)} hi={pk(A, 'choose5', 1.2)} />}
    </g>
  )
}
registerAnims({
  'blink-open': BlinkOpen, // open
  'mdf-rack': MdfRack, // rack
  'ups-problems': UpsProblems, // problems
  'ups-types': UpsTypes, // types
  'ups-size': UpsSize, // size
  'ups-runtime': UpsRuntime, // runtime
  'blink-again': BlinkAgain, // blink
  'pdu-grades': PduGrades, // pdu
})
