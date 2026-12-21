'use client'
// Chapter 2.1 (routing technologies) shared drawings, used by BOTH parts. Source of truth:
// docs/video-plans/network-plus-2-1.md (APPROVED v3), "Shared components (np-2-1.js) — reconciled" (Part 1's spec plus
// every [P2] prop Part 2's beats use, network-plus-2-1b.md R3–R5 and R10–R15). The scenes live in np-2-1a.js … np-2-1e.js
// and import these, so a callback is literally the same picture. Every drawing is presentational: it takes opacities /
// progress values (0..1) that the scene computes from its cues, and never reads cues itself (`t` is only a clock for
// hello dots, moving dashes and the spinning gear).
// - routerGeo + ClinicRouters: HQ, North and South (the three-clinic file) as one router triangle in four layouts:
//   `full` (desktop + phone), `left` (desktop; its phone form is `top`), `top` (phone), `mini` (desktop only)
// - RouteTable: a terminal-style routing table card in three forms (`cisco`, `line`, `split`), rows that type, strike,
//   ghost, glide (`at`), slide out (`dx`), ring / amber single fields
// - RouteLine: route-line's field-by-field reader of one full Cisco route line (desktop labels above / below the line,
//   phone stacked rows)
// - AdLadder: administrative distance as a scale (desktop `h`, phone short `h` and `v`), chips with lanes
// Colours (both parts): red only for a fault the narration names (a `down` link, a dropped packet); amber = this changes /
// a trap / a look-alike / a what-if (`whatif` links, `warn` fields and chips); neutral ✕ = refused by design; ✓ =
// --success. Never a layer colour and no protocol colours. Never scale text: device `s` scales icons only; every label
// is ≥ 20 desktop / ≥ 19 phone units. Map labels carry a background halo (np-1-6 Lt).
import { KIT } from '@/components/guide/LessonAnims'
import { Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Lt, StoryGlyph, halfOf, pointAlong, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'

const { Txt, XBadge, tint, clamp, mix } = KIT

const dflt = (v, d = 1) => (v == null ? d : v)
const WARN = 'var(--warning)', FAULT = 'var(--error)', OK = 'var(--success)', SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
// mono readouts use a slashed zero so the route code O never looks like the digit 0 (round 1, phone NICE 14)
const ZERO = { fontVariantNumeric: 'slashed-zero', fontFeatureSettings: '"zero" 1' }
export const MONO_K = 0.6 // mono glyph width / font size
export const monoW = (text, s = 19) => String(text ?? '').length * s * MONO_K
// a bold UI-font width estimate (np-1-8 textW runs ≈ 10% short for weight 800)
export const boldW = (text, s) => textW(text, s) * 1.12
export const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const ROUTERS = ['HQ', 'North', 'South']
export const LINK_IDS = ['HQ-North', 'HQ-South', 'North-South']

// ✓ in --success (a disc with a check)
function OkDot({ x, y, r = 10, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)}>
      <circle cx={x} cy={y} r={r} fill={OK} stroke="var(--background)" strokeWidth="1.5" />
      <path d={`M ${x - r * 0.45} ${y} L ${x - r * 0.1} ${y + r * 0.38} L ${x + r * 0.5} ${y - r * 0.38}`} fill="none" stroke="var(--background)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

// ====================================================================================================================
// routerGeo
// ====================================================================================================================
// routerGeo(P, layout, { at, s, shift } = {}) → { layout, P, at: { HQ, North, South }: [x, y], s, half (icon half size),
//   fs (name size), nameAt / subAt / lanAt: { id: [x, y, anchor] }, chipAt (a function AND an object: chipAt(link, kind)
//   → [x, y, anchor], kind 'text' = the anchor for a text chip; chipAt['HQ-North'] = the circle anchor), labelAt: { link:
//   [x, y, anchor] } (a link label's default place), link(a, b) → { a, b (router centres), mid, out (unit normal pointing
//   away from the triangle's centre), len, ra (icon rim radius) }, centre, slots: { … } }.
// Layouts: `full` (desktop + phone), `left` (desktop; on phones it IS `top`), `top` (phone; on desktop it falls back to
// `left`), `mini` (desktop; on phones it falls back to `top`). Every coordinate is the plan's (Shared components →
// routerGeo). Options: `at` moves the routers (each name / sub / LAN anchor moves with its router, each link anchor with
// the mean of its two routers, slots with the mean of all three: final's `left` shifted right, s 0.7); `shift` [dx, dy]
// moves everything (final's phone `top` +230); `s` replaces the icon scale.
const GEO = {
  full: {
    d: {
      at: { HQ: [480, 110], North: [190, 380], South: [770, 380] }, s: 0.9,
      nameAt: { HQ: [480, 162, 'middle'], North: [190, 430, 'middle'], South: [770, 430, 'middle'] },
      subAt: { HQ: [480, 186, 'middle'], North: [190, 454, 'middle'], South: [770, 454, 'middle'] },
      lanAt: { HQ: [480, 214, 'middle'], North: [190, 486, 'middle'], South: [770, 486, 'middle'] },
      chip: { 'HQ-North': [257, 277, 'middle'], 'HQ-South': [703, 277, 'middle'], 'North-South': [480, 414, 'middle'] },
      chipText: { 'HQ-North': [270, 277, 'end'], 'HQ-South': [690, 277, 'start'], 'North-South': [480, 414, 'middle'] },
      label: { 'North-South': [480, 362, 'middle'] },
      slots: { cardTL: [40, 80, 330, 230], cardTR: [630, 80, 920, 230], inner: [340, 248, 620, 350], top: [40, 30, 460, 62] },
    },
    p: {
      at: { HQ: [270, 120], North: [96, 400], South: [444, 400] }, s: 0.75,
      nameAt: { HQ: [270, 168, 'middle'], North: [96, 444, 'middle'], South: [444, 444, 'middle'] },
      subAt: { HQ: [270, 190, 'middle'], North: [96, 466, 'middle'], South: [444, 466, 'middle'] },
      lanAt: { HQ: [270, 236, 'middle'], North: [96, 496, 'middle'], South: [444, 496, 'middle'] },
      chip: { 'HQ-North': [160, 252, 'middle'], 'HQ-South': [380, 252, 'middle'], 'North-South': [270, 426, 'middle'] },
      chipText: { 'HQ-North': [140, 240, 'middle'], 'HQ-South': [400, 240, 'middle'], 'North-South': [270, 446, 'middle'] },
      label: { 'North-South': [270, 384, 'middle'] },
      slots: { lower: [24, 520, 516, 640], inner: [190, 262, 350, 360], top: [24, 30, 516, 62] },
    },
  },
  left: {
    d: {
      at: { HQ: [240, 110], North: [100, 340], South: [380, 340] }, s: 0.75,
      nameAt: { HQ: [240, 150, 'middle'], North: [100, 384, 'middle'], South: [380, 384, 'middle'] },
      subAt: { HQ: [240, 172, 'middle'], North: [100, 406, 'middle'], South: [380, 406, 'middle'] },
      lanAt: { HQ: [200, 112, 'end'], North: [100, 436, 'middle'], South: [380, 436, 'middle'] },
      chip: { 'HQ-North': [141, 207, 'middle'], 'HQ-South': [339, 207, 'middle'], 'North-South': [240, 374, 'middle'] },
      label: { 'North-South': [240, 316, 'middle'] },
      slots: { right: [480, 76, 920, 516], bottom: [40, 466, 450, 516], top: [40, 30, 460, 62] },
    },
  },
  top: {
    p: {
      at: { HQ: [270, 100], North: [96, 286], South: [444, 286] }, s: 0.62,
      nameAt: { HQ: [304, 106, 'start'], North: [96, 324, 'middle'], South: [444, 324, 'middle'] },
      subAt: { HQ: [304, 128, 'start'], North: [96, 344, 'middle'], South: [444, 344, 'middle'] },
      lanAt: { HQ: [236, 104, 'end'], North: [96, 370, 'middle'], South: [444, 370, 'middle'] },
      chip: { 'HQ-North': [158, 170, 'middle'], 'HQ-South': [382, 170, 'middle'], 'North-South': [270, 320, 'middle'] },
      label: { 'North-South': [270, 250, 'middle'] },
      slots: { lower: [24, 390, 516, 640], lowerLan: [24, 400, 516, 640], top: [24, 30, 516, 62] },
    },
  },
  mini: {
    d: {
      at: { HQ: [720, 330], North: [590, 460], South: [850, 460] }, s: 0.6,
      nameAt: { HQ: [752, 336, 'start'], North: [590, 500, 'middle'], South: [850, 500, 'middle'] },
      subAt: { HQ: [752, 358, 'start'], North: [590, 522, 'middle'], South: [850, 522, 'middle'] },
      lanAt: { HQ: [688, 300, 'end'], North: [560, 466, 'end'], South: [720, 432, 'middle'] },
      label: { 'North-South': [720, 486, 'middle'] },
      slots: { card: [40, 84, 560, 380], top: [40, 30, 460, 62] },
    },
  },
}
export function routerGeo(P, layout = 'full', opts = {}) {
  let L = layout
  if (P && (L === 'left' || L === 'mini')) L = 'top'
  if (!P && L === 'top') L = 'left'
  const B = GEO[L]?.[P ? 'p' : 'd'] || GEO.full[P ? 'p' : 'd']
  const sh = opts.shift || [0, 0]
  const delta = {}
  for (const id of ROUTERS) {
    const base = B.at[id], to = opts.at?.[id]
    delta[id] = to ? [to[0] - base[0] + sh[0], to[1] - base[1] + sh[1]] : [sh[0], sh[1]]
  }
  const mv = (pt, d) => (pt ? [pt[0] + d[0], pt[1] + d[1], pt[2] || 'middle'] : null)
  const meanD = ids => [ids.reduce((a, i) => a + delta[i][0], 0) / ids.length, ids.reduce((a, i) => a + delta[i][1], 0) / ids.length]
  const at = {}, nameAt = {}, subAt = {}, lanAt = {}
  for (const id of ROUTERS) {
    at[id] = [B.at[id][0] + delta[id][0], B.at[id][1] + delta[id][1]]
    nameAt[id] = mv(B.nameAt[id], delta[id]); subAt[id] = mv(B.subAt[id], delta[id]); lanAt[id] = mv(B.lanAt[id], delta[id])
  }
  const s = opts.s ?? B.s
  const half = halfOf('router', s)
  const centre = [(at.HQ[0] + at.North[0] + at.South[0]) / 3, (at.HQ[1] + at.North[1] + at.South[1]) / 3]
  const link = (a, b) => {
    const A = at[a], C = at[b]
    const len = Math.hypot(C[0] - A[0], C[1] - A[1]) || 1
    const mid = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]
    let out = [-(C[1] - A[1]) / len, (C[0] - A[0]) / len]
    if ((mid[0] - centre[0]) * out[0] + (mid[1] - centre[1]) * out[1] < 0) out = [-out[0], -out[1]]
    return { a: A, b: C, mid, out, len, ra: half[0] * 1.05 }
  }
  const anchors = { chip: {}, chipText: {}, label: {} }
  for (const id of LINK_IDS) {
    const [a, b] = id.split('-')
    const g = link(a, b), d = meanD([a, b])
    const ext = (k, off) => (B[k]?.[id] ? mv(B[k][id], d) : null) || [g.mid[0] + g.out[0] * off, g.mid[1] + g.out[1] * off, 'middle']
    anchors.chip[id] = ext('chip', 34)
    anchors.chipText[id] = B.chipText?.[id] ? mv(B.chipText[id], d) : anchors.chip[id]
    if (B.label?.[id]) anchors.label[id] = mv(B.label[id], d)
    else {
      const p = [g.mid[0] + g.out[0] * 30, g.mid[1] + g.out[1] * 30 + 7]
      anchors.label[id] = [p[0], p[1], g.out[0] < -0.3 ? 'end' : g.out[0] > 0.3 ? 'start' : 'middle']
    }
  }
  const chipAt = (id, kind) => (kind === 'text' ? anchors.chipText[id] : anchors.chip[id])
  for (const id of LINK_IDS) chipAt[id] = anchors.chip[id]
  const sd = meanD(ROUTERS)
  const slots = {}
  for (const [k, r] of Object.entries(B.slots || {})) slots[k] = [r[0] + sd[0], r[1] + sd[1], r[2] + sd[0], r[3] + sd[1]]
  return { layout: L, P, at, s, half, fs: P ? 19 : 20, nameAt, subAt, lanAt, chipAt, labelAt: anchors.label, link, centre, slots }
}

// a LAN chip's box: [x0, y0, x1, y1] and centre, from its anchor and text
// a 19 / 700 address width, measured in Chromium (digits 0.62 em, dots 0.34, slash 0.4; other characters by np-1-8 textW):
// "10.0.0.0/24" = 107, "10.2.0.1/32" = 101
export const addrW = (text, s = 19) => String(text ?? '').split('').reduce((a, c) => a + (/[0-9]/.test(c) ? s * 0.62 : c === '.' ? s * 0.34 : c === '/' ? s * 0.4 : textW(c, s)), 0)
// glyph zone at the chip's left: the loopback ring (22) or the r 15 cost circle (32); 8 units of padding on the right
const lanZone = cost => (cost ? 32 : 22)
export function lanBox(G, id, text, cost) {
  const [x, y, anchor] = G.lanAt[id]
  const w = Math.max(G.P ? 130 : 140, Math.ceil(addrW(text) + lanZone(cost) + 8))
  const h = 30
  const x0 = anchor === 'end' ? x - w : anchor === 'start' ? x : x - w / 2
  return { x0, y0: y - h / 2, x1: x0 + w, y1: y + h / 2, w, h, cx: x0 + w / 2, cy: y }
}

// a named point for traces / packets / LSAs: 'HQ' | 'North' | 'South' (router centres), 'lan:<id>' (LAN chip centres),
// or [x, y]
export function routerPoint(G, id, lans = {}) {
  if (Array.isArray(id)) return id
  if (ROUTERS.includes(id)) return G.at[id]
  if (typeof id === 'string' && id.startsWith('lan:')) {
    const k = id.slice(4)
    const b = lanBox(G, k, lans[k]?.text || '10.0.0.0/24', !!lans[k]?.costChip)
    // the point on the chip's outline facing its router (a path ends AT the chip, not under its text)
    const r = G.at[k]
    if (!r) return [b.cx, b.cy]
    const dx = r[0] - b.cx, dy = r[1] - b.cy
    const q = Math.min((b.w / 2) / Math.max(1e-6, Math.abs(dx)), (b.h / 2) / Math.max(1e-6, Math.abs(dy)))
    return [b.cx + dx * q, b.cy + dy * q]
  }
  return null
}

// the r 16 cost circle (links and LAN chips): text 19 / 800 inside; warn = amber; pulse = a halo pop; dashed = an empty slot
export function CostCircle({ x, y, text, o = 1, warn = 0, pulse = 0, dashed, r = 16 }) {
  if (o <= 0.001) return null
  const c = warn ? WARN : PRI
  const k = clamp(pulse)
  return (
    <g opacity={o} data-obj="cost">
      {k > 0.001 && <circle cx={x} cy={y} r={r + 4 + 5 * k} fill={warn ? WARN : PRI} opacity={0.25 * k} />}
      <circle cx={x} cy={y} r={r * (1 + 0.04 * k)} fill={warn ? tint(WARN, 22) : 'var(--surface)'} stroke={dashed ? SEC : c} strokeWidth={warn ? 2.8 : 2.2} strokeDasharray={dashed ? '4 4' : undefined} />
      {text != null && text !== '' && <Txt x={x} y={y + 7} s={19} w={800}>{text}</Txt>}
    </g>
  )
}

// a text chip on a link (wider than a cost circle): a rounded surface pill anchored per chipAt(link, 'text')
export function LinkChip({ x, y, anchor = 'middle', text, o = 1, warn = 0, pulse = 0 }) {
  if (o <= 0.001) return null
  const w = Math.round(boldW(text, 19)) + 24, h = 30
  const x0 = anchor === 'end' ? x - w : anchor === 'start' ? x : x - w / 2
  const k = clamp(pulse)
  return (
    <g opacity={o} data-obj="link chip">
      {k > 0.001 && <rect x={x0 - 5} y={y - h / 2 - 5} width={w + 10} height={h + 10} rx="18" fill={warn ? WARN : PRI} opacity={0.25 * k} />}
      <rect x={x0} y={y - h / 2} width={w} height={h} rx="15" fill={warn ? tint(WARN, 22) : 'var(--surface)'} stroke={warn ? WARN : PRI} strokeWidth="2.2" />
      <Txt x={x0 + w / 2} y={y + 7} s={19} w={800}>{text}</Txt>
    </g>
  )
}

// ====================================================================================================================
// ClinicRouters
// ====================================================================================================================
// ClinicRouters({ P, t, reduced, layout = 'full', o = 1, at, s, shift, routers, lans, links, traces = [], pkts = [],
// lsas = [], hellos, children })
// - routers { HQ | North | South: { o = 1, hi (glow), gear (0..1: a spinning gear at the icon's upper right), name
//   (default the id), nameO = 1, sub, subO = 0, subP = 1 (typing), badge: { text, o, tone: 'ok' | 'warn' } (a pill above-right
//   of the icon), dim (0..1 → the icon at 35%) } } — all three are drawn even when not listed.
// - lans { HQ | North | South: { o, text, textP, hi, glyphPulse, costChip: { text, o, dashed, warn, pulse }, dimTo, tag:
//   { text, o, side: 'after' | 'before' | 'under' } } } — drawn only when given. The chip: 19 / 700 text in a rounded
//   --surface chip with a loopback ring glyph at its left; `costChip` puts the r 16 cost circle there instead. `mini`'s
//   South chip sits inside the triangle with a dashed leader to South.
// - links { 'HQ-North' | 'HQ-South' | 'North-South': { o, state: 'up' | 'down' | 'whatif' | 'idle', p (drawing), hi, flow,
//   cost: { text, o, warn, pulse } (≤ 2 characters = the r 16 circle at chipAt(link); longer = a text chip at
//   chipAt(link, 'text')), addr: { a, b, o, hiA, hiB } (at 22% / 78% along the link, 18 units out), label: { text, o, at:
//   [x, y, anchor] } (default labelAt), twin: { o, p, label (text or { text, at, o }), state, flow, hi, gap = 16 } } }.
//   Links are drawn when listed OR by default (all three `up`); pass { o: 0 } to hide one.
// - traces [{ via, o, p, tone: 'ok' | 'neutral' | 'warn' }]: a 10-unit soft band under the links.
// - pkts [{ via, p, label, tone, drop, o }]: an np-1-2 Pkt along the points (hidden at p 0, parked at p 1); label above.
// - lsas [{ from, to, p, text = 'LSA', o, stay }]: an envelope chip travelling along a link (shown while 0 < p < 1, or at p 1
//   with `stay`).
// - hellos { 'HQ-North': o, … }: small dots running both ways along the link every 1.2 s.
// children are drawn last, on top.
const STATE_C = { up: SEC, idle: SEC, whatif: WARN, down: FAULT }
function LinkLine({ A, B, state = 'up', p = 1, hi = 0, flow = 0, t = 0, reduced, xBadge = true }) {
  const pts = partialPts([A, B], clamp(p))
  if (pts.length < 2) return null
  const c = STATE_C[state] || SEC
  const dashed = state === 'down' || state === 'whatif'
  const off = reduced ? 0 : -((t * 40) % 16)
  const mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]
  return (
    <g opacity={state === 'idle' ? 0.45 : 1}>
      {hi > 0.001 && <path d={dOf(pts)} stroke={state === 'down' ? FAULT : WARN} strokeWidth="13" opacity={0.3 * clamp(hi)} fill="none" strokeLinecap="round" />}
      <path d={dOf(pts)} stroke={c} strokeWidth={state === 'up' || state === 'idle' ? 3 : 3.4} strokeDasharray={dashed ? '9 7' : undefined} fill="none" strokeLinecap="round" />
      {flow > 0.001 && <path d={dOf(pts)} stroke={PRI} strokeWidth="3" strokeDasharray="7 9" strokeDashoffset={off} opacity={clamp(flow)} fill="none" />}
      {xBadge && state === 'down' && p >= 0.999 && <XBadge x={mid[0]} y={mid[1]} s={0.75} />}
    </g>
  )
}
const TRACE_C = { ok: OK, neutral: SEC, warn: WARN }
export function ClinicRouters({ P, t = 0, reduced, layout = 'full', o = 1, at, s, shift, routers = {}, lans = {}, links, traces = [], pkts = [], lsas = [], hellos, children }) {
  if (o <= 0.001) return null
  const G = routerGeo(P, layout, { at, s, shift })
  const fs = G.fs
  const L = links || {}
  const linkOf = id => (L[id] === undefined ? {} : L[id])
  const ends = g => {
    const ux = (g.b[0] - g.a[0]) / g.len, uy = (g.b[1] - g.a[1]) / g.len
    return [[g.a[0] + ux * g.ra, g.a[1] + uy * g.ra], [g.b[0] - ux * g.ra, g.b[1] - uy * g.ra]]
  }
  const pt = id => routerPoint(G, id, lans)
  const under = [], lines = [], over = []
  // ---- traces (under everything)
  traces.forEach((tr, i) => {
    const to = dflt(tr.o), tp = dflt(tr.p)
    if (to <= 0.001 || tp <= 0.001) return
    const pts = partialPts((tr.via || []).map(pt).filter(Boolean), tp)
    if (pts.length < 2) return
    under.push(<path key={`tr${i}`} d={dOf(pts)} stroke={TRACE_C[tr.tone || 'ok'] || OK} strokeWidth="12" opacity={0.32 * to} fill="none" strokeLinecap="round" strokeLinejoin="round" />)
  })
  // ---- links
  for (const id of LINK_IDS) {
    const K = linkOf(id)
    if (K === null) continue
    const ko = dflt(K.o)
    if (ko <= 0.001) continue
    const [a, b] = id.split('-')
    const g = G.link(a, b)
    const [A, B] = ends(g)
    lines.push(<g key={`ln${id}`} opacity={ko} data-obj={`link ${id}`}><LinkLine A={A} B={B} state={K.state || 'up'} p={dflt(K.p)} hi={dflt(K.hi, 0)} flow={dflt(K.flow, 0)} t={t} reduced={reduced} /></g>)
    // twin: a parallel line `gap` units to the outward side
    const T = K.twin
    if (T && dflt(T.o) > 0.001) {
      const gap = dflt(T.gap, 16)
      const sh = q => [q[0] + g.out[0] * gap, q[1] + g.out[1] * gap]
      lines.push(<g key={`tw${id}`} opacity={dflt(T.o) * ko} data-obj={`twin ${id}`}><LinkLine A={sh(A)} B={sh(B)} state={T.state || 'up'} p={dflt(T.p)} hi={dflt(T.hi, 0)} flow={dflt(T.flow, 0)} t={t} reduced={reduced} /></g>)
      const tl = typeof T.label === 'string' ? { text: T.label } : T.label
      if (tl && tl.text) {
        const m = sh(g.mid)
        const at2 = tl.at ? (P && tl.pAt ? tl.pAt : tl.at) : [m[0] + g.out[0] * 22, m[1] + g.out[1] * 22 + 7, g.out[0] < -0.3 ? 'end' : g.out[0] > 0.3 ? 'start' : 'middle']
        over.push(<g key={`twl${id}`} opacity={dflt(T.o) * ko}><Lt x={at2[0]} y={at2[1]} s={19} w={700} anchor={at2[2] || 'middle'} o={dflt(tl.o)}>{tl.text}</Lt></g>)
      }
    }
    // label
    if (K.label && K.label.text) {
      const la = K.label.at || G.labelAt[id]
      over.push(<g key={`lb${id}`} opacity={ko}><Lt x={la[0]} y={la[1]} s={19} w={700} anchor={la[2] || 'middle'} o={dflt(K.label.o)}>{K.label.text}</Lt></g>)
    }
    // address tags
    if (K.addr && dflt(K.addr.o) > 0.001) {
      for (const [side, q] of [['a', 0.22], ['b', 0.78]]) {
        const text = K.addr[side]
        if (!text) continue
        const p0 = [mix(g.a[0], g.b[0], q) + g.out[0] * 18, mix(g.a[1], g.b[1], q) + g.out[1] * 18]
        const anchor = g.out[0] < -0.3 ? 'end' : g.out[0] > 0.3 ? 'start' : 'middle'
        const hk = clamp(side === 'a' ? dflt(K.addr.hiA, 0) : dflt(K.addr.hiB, 0))
        const w = boldW(text, 19) + 10
        const x0 = anchor === 'end' ? p0[0] - w + 5 : anchor === 'start' ? p0[0] - 5 : p0[0] - w / 2
        over.push(
          <g key={`ad${id}${side}`} opacity={dflt(K.addr.o) * ko}>
            {hk > 0.001 && <rect x={x0} y={p0[1] - 13} width={w} height={26} rx="8" fill={WARN} opacity={0.35 * hk} />}
            <Lt x={p0[0]} y={p0[1] + 7} s={19} w={700} anchor={anchor}>{text}</Lt>
          </g>,
        )
      }
    }
    // cost
    if (K.cost && dflt(K.cost.o) > 0.001 && K.cost.text != null) {
      const txt = String(K.cost.text)
      if (txt.length <= 2) {
        const c = G.chipAt(id)
        over.push(<CostCircle key={`co${id}`} x={c[0]} y={c[1]} text={txt} o={dflt(K.cost.o) * ko} warn={K.cost.warn ? 1 : 0} pulse={dflt(K.cost.pulse, 0)} dashed={K.cost.dashed} />)
      } else {
        const c = G.chipAt(id, 'text')
        over.push(<LinkChip key={`co${id}`} x={c[0]} y={c[1]} anchor={c[2]} text={txt} o={dflt(K.cost.o) * ko} warn={K.cost.warn ? 1 : 0} pulse={dflt(K.cost.pulse, 0)} />)
      }
    }
  }
  // ---- hellos (dots both ways along a link)
  if (hellos) {
    for (const [id, ho] of Object.entries(hellos)) {
      if (!(ho > 0.001) || !LINK_IDS.includes(id)) continue
      const [a, b] = id.split('-')
      const [A, B] = ends(G.link(a, b))
      const ph = reduced ? 1 / 3 : (t % 1.2) / 1.2
      const q1 = reduced ? 1 / 3 : ph, q2 = reduced ? 1 / 3 : ph
      const pa = pointAlong([A, B], q1), pb = pointAlong([B, A], q2)
      const fade = reduced ? 1 : Math.sin(Math.PI * ph)
      over.push(
        <g key={`he${id}`} opacity={ho * (0.35 + 0.65 * fade)} data-obj="hello">
          <circle cx={pa[0]} cy={pa[1]} r="5.5" fill={PRI} stroke="var(--background)" strokeWidth="1.5" />
          <circle cx={pb[0]} cy={pb[1]} r="5.5" fill={PRI} stroke="var(--background)" strokeWidth="1.5" />
        </g>,
      )
    }
  }
  // ---- routers
  const devs = []
  for (const id of ROUTERS) {
    const R = routers[id] || {}
    const ro = dflt(R.o)
    if (ro <= 0.001) continue
    const [x, y] = G.at[id]
    const [hw, hh] = G.half
    const dim = clamp(dflt(R.dim, 0))
    const gear = clamp(dflt(R.gear, 0))
    const na = G.nameAt[id], sa = G.subAt[id]
    const B = R.badge
    const bo = B ? dflt(B.o) : 0
    devs.push(
      <g key={`rt${id}`} opacity={ro} data-obj={`router ${id}`}>
        <g opacity={1 - 0.65 * dim}><Dev type="router" x={x} y={y} s={G.s} t={t} reduced={reduced} hi={dflt(R.hi, 0)} /></g>
        {gear > 0.001 && <StoryGlyph kind="gear" x={bo > 0.001 ? x - hw - 2 : x + hw + 2} y={y - hh - 2} s={P ? 0.62 : 0.7} rot={reduced ? 0 : (t * 120) % 360} o={gear} />}
        <Lt x={na[0]} y={na[1]} s={fs} w={800} anchor={na[2]} o={dflt(R.nameO)}>{R.name ?? id}</Lt>
        {R.sub && dflt(R.subO, 0) > 0.001 && <Lt x={sa[0]} y={sa[1]} s={19} w={700} anchor={sa[2]} o={dflt(R.subO, 0)}>{typ(R.sub, dflt(R.subP))}</Lt>}
        {B && bo > 0.001 && <BadgePill x={x + hw * 0.55} y={y - hh - 14} text={B.text} tone={B.tone} o={bo} />}
      </g>,
    )
  }
  // ---- LAN chips
  const lanEls = []
  for (const id of ROUTERS) {
    const N = lans[id]
    if (!N) continue
    const no = dflt(N.o)
    if (no <= 0.001) continue
    const text = N.text || ''
    const bx = lanBox(G, id, text, !!N.costChip)
    const zone = lanZone(!!N.costChip)
    const dimK = 1 - 0.7 * clamp(dflt(N.dimTo, 0))
    const hk = clamp(dflt(N.hi, 0)), gp = clamp(dflt(N.glyphPulse, 0))
    const CC = N.costChip
    const cco = CC ? dflt(CC.o) : 0
    const leader = G.layout === 'mini' && id === 'South'
    const sR = G.at.South, ra = G.half[0] + 4
    const lp = leader ? [sR[0] - ra * 0.8, sR[1] - ra * 0.6] : null
    const tag = N.tag
    const tago = tag ? dflt(tag.o) : 0
    lanEls.push(
      <g key={`lan${id}`} opacity={no} data-obj={`lan ${id}`}>
        <g opacity={dimK}>
          {leader && <line x1={bx.x1 - 8} y1={bx.y1 - 2} x2={lp[0]} y2={lp[1]} stroke={SEC} strokeWidth="2" strokeDasharray="4 4" />}
          {hk > 0.001 && <rect x={bx.x0 - 6} y={bx.y0 - 6} width={bx.w + 12} height={bx.h + 12} rx="20" fill={WARN} opacity={0.3 * hk} />}
          <rect x={bx.x0} y={bx.y0} width={bx.w} height={bx.h} rx="15" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          {cco < 0.999 && (
            <g opacity={1 - cco}>
              {gp > 0.001 && <circle cx={bx.x0 + 12} cy={bx.cy} r={10 + 5 * gp} fill={PRI} opacity={0.22 * gp} />}
              <StoryGlyph kind="loop" x={bx.x0 + 12} y={bx.cy + 1} s={0.5 * (1 + 0.04 * gp)} c={PRI} />
            </g>
          )}
          <Txt x={bx.x0 + zone + (bx.w - zone - 8) / 2} y={bx.cy + 7} s={19} w={700}>{typ(text, dflt(N.textP))}</Txt>
        </g>
        {CC && cco > 0.001 && <CostCircle x={bx.x0 + 13} y={bx.cy} r={15} text={CC.text} o={cco} warn={CC.warn ? 1 : 0} pulse={dflt(CC.pulse, 0)} dashed={CC.dashed} />}
        {tag && tago > 0.001 && (
          tag.side === 'before'
            ? <Lt x={bx.x0 - 8} y={bx.cy + 7} s={19} w={700} anchor="end" o={tago}>{tag.text}</Lt>
            : tag.side === 'under'
              ? <Lt x={bx.cx} y={bx.y1 + 22} s={19} w={700} o={tago}>{tag.text}</Lt>
              : <Lt x={bx.x1 + 8} y={bx.cy + 7} s={19} w={700} anchor="start" o={tago}>{tag.text}</Lt>
        )}
      </g>,
    )
  }
  // ---- LSAs and packets (over the routers)
  const movers = []
  lsas.forEach((m, i) => {
    const mo = dflt(m.o), mp = dflt(m.p, 0)
    if (mo <= 0.001 || mp <= 0.001 || (mp >= 0.999 && !m.stay)) return
    const A = pt(m.from), B = pt(m.to)
    if (!A || !B) return
    const q = pointAlong([A, B], mp)
    const text = m.text ?? 'LSA'
    const w = 34 + boldW(text, 19) + 10
    movers.push(
      <g key={`ls${i}`} opacity={mo} data-obj="lsa">
        <rect x={q[0] - w / 2} y={q[1] - 15} width={w} height={30} rx="9" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
        <StoryGlyph kind="envelope" x={q[0] - w / 2 + 18} y={q[1]} s={0.6} />
        <Txt x={q[0] - w / 2 + 34} y={q[1] + 7} s={19} w={800} anchor="start">{text}</Txt>
      </g>,
    )
  })
  pkts.forEach((k, i) => {
    const ko = dflt(k.o), kp = dflt(k.p, 0)
    if (ko <= 0.001 || kp <= 0.001) return
    const pts = (k.via || []).map(pt).filter(Boolean)
    if (pts.length < 2) return
    const q = pointAlong(pts, kp)
    const dr = clamp(dflt(k.drop, 0))
    const y = q[1] + 20 * dr
    const c = k.tone === 'warn' ? WARN : k.tone === 'fault' ? FAULT : k.tone === 'ok' ? OK : 'var(--accent-blue)'
    movers.push(
      <g key={`pk${i}`} opacity={ko} data-obj="packet">
        <Pkt x={q[0]} y={y} t="" w={30} s={P ? 1 : 0.9} c={c} />
        {k.label && <Lt x={q[0]} y={y - 24} s={19} w={700}>{k.label}</Lt>}
        {dr > 0.001 && <XBadge x={q[0] + 22} y={y - 2} s={0.6} o={dr} />}
      </g>,
    )
  })
  return <g opacity={o} data-obj="clinic routers">{under}{lines}{devs}{lanEls}{over}{movers}{children}</g>
}

export function BadgePill({ x, y, text, tone, o = 1 }) {
  const c = tone === 'ok' ? OK : tone === 'warn' ? WARN : PRI
  const w = Math.round(boldW(text, 19)) + 22
  return (
    <g opacity={o}>
      <rect x={x} y={y - 15} width={w} height={28} rx="14" fill={tone === 'warn' ? tint(WARN, 22) : 'var(--surface)'} stroke={c} strokeWidth="2.2" />
      <Txt x={x + w / 2} y={y + 6} s={19} w={800}>{text}</Txt>
    </g>
  )
}

// ====================================================================================================================
// RouteTable
// ====================================================================================================================
// RouteTable({ P, x, y, w, h, form = 'line', title, titleO = 1, titleP = 1, gw, gwO = 0, rows = [], pitch, rowsY, tx, titleY,
// o = 1, box = true }) — a terminal-style card (rounded --surface rect, --text-secondary outline, mono 19 in --text-primary).
// Defaults: x P ? 24 : 40; w P ? 492 : (cisco 880 · line 440 · split 290). Title 19 / 800 at (tx, titleY) = (x + 24, y + 26)
// desktop, (x + 16, y + 22) phone (pass `tx` / `titleY` / `rowsY` for a plan's exact coordinates); the text column is
// tx; the `gw` header line (mono 19) one line under the title (y + 56); rows from `rowsY` (default: the title / gw line
// + 28 (cisco), + 30 (split) or + 34 (line)). Pitch: cisco 32, line 34, split 26 inside a route and 40 between routes (route
// pitch 66). The card's height fits the rows unless `h` is given.
// rows [{ code, prefix, ad, metric, via, iface, age, conn, tail, text (a raw line; no fields), o, p (typing), hi, ok,
//   strike (0..0.5 the amber line draws, 0.5..1 the row fades to 40%), ghost (dashed outline, text at ghostO = 0.35), warn:
//   [fields], ring: [fields], at (float row index: rows glide), cont (an IOS equal-cost continuation row: no code, no prefix,
//   "[ad/metric] via …" under the row above's AD column), dx (0..1: slides 60 right while fading out), slot (0..1: an empty
//   dashed outline at its index, showing only `code`, until the row types) }].
// Field keys for ring / warn: code, prefix, len (only the "/nn"), br (the whole "[ad/metric]"), ad, metric, via, tail, age,
// iface, conn (the "is directly connected" / "·" part), line (the whole row).
// Forms: cisco = IOS text (`C    192.168.10.0/24 is directly connected, GigabitEthernet0/0`, the code padded to 5);
// line = `O 10.2.0.1/32 [110/3] via 172.16.1.2` / `C 192.168.10.0/24 · G0/0`; split = line 1 `O 10.2.0.1/32 [110/2]`,
// line 2 indented 24 `via 172.16.2.2`.
// routeTableGeo(props) gives the same layout to a scene (match dots, why-pills, brackets): { x, y, w, h, tx, base(idx,
// line), span(rowIndex, field) → { x0, x1, y (baseline), line }, rowRect(idx) → [x0, y0, x1, y1], segs(rowIndex) }.
function rowSegs(row, form, prev) {
  if (row.text != null) return [[{ k: 'line', t: String(row.text) }]]
  const S = []
  const add = (k, t) => { if (t != null && t !== '') S.push({ k, t: String(t) }) }
  const prefixSegs = () => {
    const pf = String(row.prefix ?? '')
    const m = pf.match(/^(.*?)(\/\d+)$/)
    if (m) { add('prefix', m[1]); add('len', m[2]) } else add('prefix', pf)
  }
  const tailSegs = () => {
    if (row.ad != null) { add('br', '['); add('ad', row.ad); add('br', '/'); add('metric', row.metric ?? 0); add('br', ']') }
    if (row.tail != null) { if (row.ad != null) add(null, ' '); add('tail', row.tail) } else if (row.via != null) { if (row.ad != null) add(null, ' '); add('via', `via ${row.via}`) }
  }
  if (row.cont) {
    const ind = prev ? contIndent(prev, form) : 0
    add(null, ' '.repeat(ind))
    tailSegs()
    if (form === 'cisco') { if (row.age) add('age', `, ${row.age}`); if (row.iface) add('iface', `, ${row.iface}`) }
    return [S]
  }
  const code = String(row.code ?? '')
  if (form === 'cisco') add('code', code.padEnd(5, ' '))
  else { add('code', code); add(null, ' ') }
  prefixSegs()
  if (form === 'split') {
    const L1 = S.splice(0)
    if (row.conn) { add('conn', '· '); add('iface', row.iface) } else {
      if (row.ad != null) { L1.push({ k: null, t: ' ' }); L1.push({ k: 'br', t: '[' }, { k: 'ad', t: String(row.ad) }, { k: 'br', t: '/' }, { k: 'metric', t: String(row.metric ?? 0) }, { k: 'br', t: ']' }) }
      if (row.tail != null) add('tail', row.tail); else if (row.via != null) add('via', `via ${row.via}`)
    }
    return [L1, S]
  }
  if (row.conn) {
    if (form === 'cisco') { add('conn', ' is directly connected, '); add('iface', row.iface) } else { add('conn', ' · '); add('iface', row.iface) }
    return [S]
  }
  if (row.ad != null || row.via != null || row.tail != null) add(null, ' ')
  tailSegs()
  if (form === 'cisco') { if (row.age) add('age', `, ${row.age}`); if (row.iface) add('iface', `, ${row.iface}`) }
  return [S]
}
// the characters before the row's "[" (code + prefix + space): where an equal-cost continuation row starts
function contIndent(prev, form) {
  if (prev.cont) return contIndent(prev._prev || {}, form)
  const code = String(prev.code ?? '')
  return (form === 'cisco' ? 5 : code.length + 1) + String(prev.prefix ?? '').length + 1
}
// [from, to) character spans of a field key in one line's segments ('br' = from the first "[" to the last "]")
function fieldSpan(segs, k) {
  if (k === 'line') {
    const txt = segs.map(s => s.t).join('')
    return txt.trim() ? [txt.length - txt.trimStart().length, txt.trimEnd().length] : null
  }
  let at = 0, from = -1, to = -1
  for (const s of segs) {
    if (s.k === k) { if (from < 0) from = at; to = at + s.t.length }
    at += s.t.length
  }
  if (from < 0) return null
  const txt = segs.map(q => q.t).join('')
  while (from < to && txt[from] === ' ') from++
  while (to > from && txt[to - 1] === ' ') to--
  return to > from ? [from, to] : null
}
const FORM = { cisco: { pitch: 32, w: 880, first: 28 }, line: { pitch: 34, w: 440, first: 34 }, split: { pitch: 26, gap: 40, w: 290, first: 30 } }
export function routeTableGeo({ P, x, y = 84, w, h, form = 'line', title, gw, rows = [], pitch, rowsY, tx: txAt, titleY: titleAt }) {
  const F = FORM[form] || FORM.line
  const X = x ?? (P ? 24 : 40)
  const W = w ?? (P ? 492 : F.w)
  const tx = txAt ?? X + (P ? 16 : 24)
  const titleY = titleAt ?? y + (P ? 22 : 26)
  const gwY = title ? titleY + 30 : y + (P ? 22 : 26)
  const top = gw != null ? gwY : title ? titleY : y + 4
  const R0 = rowsY ?? (top + (title || gw != null ? F.first : 22))
  const rp = pitch ?? F.pitch
  const routeP = form === 'split' ? rp + (F.gap ?? 40) : rp
  const base = (idx, line = 0) => R0 + idx * routeP + line * rp
  const linked = rows.map((r, i) => ({ ...r, _prev: i ? rows[i - 1] : null }))
  const segsOf = i => rowSegs(linked[i], form, linked[i]._prev)
  let k = 0
  const idxOf = rows.map(r => { const v = r.at ?? k; k += 1; return v })
  const n = Math.max(1, ...idxOf.map(v => Math.ceil(v) + 1))
  const lastBase = base(n - 1, form === 'split' ? 1 : 0)
  const H = h ?? lastBase + (P ? 16 : 18) - y
  const cw = 19 * MONO_K
  const span = (i, key) => {
    const segs = segsOf(i)
    for (let li = 0; li < segs.length; li++) {
      const r = fieldSpan(segs[li], key)
      if (r) {
        const lx = tx + (form === 'split' && li === 1 ? 24 : 0)
        const txt = segs[li].map(q => q.t).join('')
        // tight = a printed character touches the span (a ring then hugs it: 1 unit of padding instead of 3)
        return { x0: lx + r[0] * cw, x1: lx + r[1] * cw, y: base(idxOf[i], li), line: li, tightL: r[0] > 0 && txt[r[0] - 1] !== ' ', tightR: r[1] < txt.length && txt[r[1]] !== ' ' }
      }
    }
    return null
  }
  const rowRect = idx => { const b0 = base(idx, 0), b1 = base(idx, form === 'split' ? 1 : 0); return [X + 8, b0 - 22, X + W - 8, b1 + 9] }
  return { x: X, y, w: W, h: H, tx, titleY, gwY, base, idxOf, span, rowRect, segs: segsOf, cw, form }
}
export function RouteTable(props) {
  const { P, form = 'line', title, titleO = 1, titleP = 1, gw, gwO = 0, rows = [], o = 1, box = true } = props
  if (o <= 0.001) return null
  const G = routeTableGeo(props)
  const cw = G.cw
  const els = []
  rows.forEach((row, i) => {
    const ro = dflt(row.o)
    // a row that has slid all the way out (dx 1) is gone: drop it, so its 60-unit shift doesn't stretch the table past the frame
    if (ro <= 0.001 || clamp(dflt(row.dx, 0)) >= 0.999) return
    const idx = G.idxOf[i]
    const [rx0, ry0, rx1, ry1] = G.rowRect(idx)
    const dx = clamp(dflt(row.dx, 0))
    const slot = clamp(dflt(row.slot, 0))
    const p = clamp(dflt(row.p))
    const ghost = clamp(dflt(row.ghost, 0))
    const st = clamp(dflt(row.strike, 0))
    const fade = 1 - 0.6 * clamp((st - 0.5) / 0.5)
    const txtO = (ghost > 0.001 ? mix(1, dflt(row.ghostO, 0.35), ghost) : 1) * fade
    const segs = G.segs(i)
    const total = segs.reduce((a, l) => a + l.reduce((b, s) => b + s.t.length, 0), 0)
    let left = Math.round(total * p)
    const warn = new Set(row.warn || []), ring = new Set(row.ring || [])
    const parts = []
    if (slot > 0.001) {
      parts.push(<rect key="slot" x={rx0} y={ry0} width={rx1 - rx0} height={ry1 - ry0} rx="7" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" opacity={slot} />)
      if (row.code && p <= 0.001) parts.push(<text key="slotc" x={G.tx} y={G.base(idx)} fontSize="19" fontWeight="700" fontFamily={MONO} fill={PRI} opacity={slot} style={ZERO}>{row.code}</text>)
    }
    if (dflt(row.hi, 0) > 0.001) parts.push(<rect key="hi" x={rx0} y={ry0} width={rx1 - rx0} height={ry1 - ry0} rx="7" fill={WARN} opacity={0.28 * clamp(row.hi)} />)
    if (ghost > 0.001) parts.push(<rect key="gh" x={rx0} y={ry0} width={rx1 - rx0} height={ry1 - ry0} rx="7" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 5" opacity={ghost} />)
    let endX = G.tx
    segs.forEach((line, li) => {
      const lx = G.tx + (form === 'split' && li === 1 ? 24 : 0)
      const by = G.base(idx, li)
      const len = line.reduce((a, s) => a + s.t.length, 0)
      const shownN = Math.max(0, Math.min(len, left))
      left -= len
      if (shownN <= 0) return
      let at = 0
      const spans = []
      for (const s of line) {
        const take = Math.max(0, Math.min(s.t.length, shownN - at))
        if (take > 0) spans.push(<tspan key={spans.length} fill={warn.has(s.k) || (s.k === 'len' && warn.has('prefix')) || warn.has('line') ? WARN : PRI}>{s.t.slice(0, take)}</tspan>)
        at += s.t.length
      }
      parts.push(<text key={`t${li}`} x={lx} y={by} fontSize="19" fontWeight="700" fontFamily={MONO} fill={PRI} xmlSpace="preserve" style={{ whiteSpace: 'pre', ...ZERO }} opacity={txtO}>{spans}</text>)
      const lineEnd = lx + line.map(s => s.t).join('').trimEnd().length * cw
      if (shownN >= len) endX = Math.max(endX, lineEnd)
    })
    // rings
    for (const k of ring) {
      const sp = G.span(i, k)
      if (!sp || p < 0.999) continue
      // a field glued to its neighbours ("10.0/24" with a ring on "/24"): no character gap for a stroked box, so it gets a
      // soft tint behind the field plus an underline (same colour as the ring) instead of an outline through the digits
      const col = warn.has(k) ? WARN : PRI
      if (sp.tightL || sp.tightR) {
        parts.push(<rect key={`r${k}`} x={sp.x0} y={sp.y - 19 * 0.86} width={sp.x1 - sp.x0} height={19 * 1.22} rx="4" fill={col} opacity="0.2" />)
        parts.push(<line key={`u${k}`} x1={sp.x0 + 1} y1={sp.y + 6} x2={sp.x1 - 1} y2={sp.y + 6} stroke={col} strokeWidth="2.4" strokeLinecap="round" />)
      } else {
        parts.push(<rect key={`r${k}`} x={sp.x0 - 3} y={sp.y - 19 * 0.86} width={sp.x1 - sp.x0 + 6} height={19 * 1.22} rx="5" fill="none" stroke={col} strokeWidth="2" />)
      }
    }
    // strike
    if (st > 0.001) {
      segs.forEach((line, li) => {
        const r = fieldSpan(line, 'line')
        if (!r) return
        const lx = G.tx + (form === 'split' && li === 1 ? 24 : 0)
        const x0 = lx + r[0] * cw, x1 = lx + r[1] * cw
        const by = G.base(idx, li) - 19 * 0.32
        parts.push(<line key={`s${li}`} x1={x0} y1={by} x2={mix(x0, x1, clamp(st / 0.5))} y2={by} stroke={WARN} strokeWidth="3" strokeLinecap="round" />)
      })
    }
    if (dflt(row.ok, 0) > 0.001 && p >= 0.999) {
      const lastLine = segs.length - 1
      parts.push(<OkDot key="ok" x={endX + 18} y={G.base(idx, lastLine) - 6} o={clamp(dflt(row.ok, 0))} />)
    }
    els.push(<g key={`row${i}`} opacity={ro * (1 - dx)} transform={dx > 0.001 ? `translate(${60 * dx} 0)` : undefined} data-obj="route row">{parts}</g>)
  })
  return (
    <g opacity={o} data-obj="route table">
      {box && <rect x={G.x} y={G.y} width={G.w} height={G.h} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />}
      {title && titleO > 0.001 && <Txt x={G.tx} y={G.titleY} s={19} w={800} anchor="start" o={titleO}>{typ(title, titleP)}</Txt>}
      {gw != null && gwO > 0.001 && <text x={G.tx} y={G.gwY} fontSize="19" fontWeight="700" fontFamily={MONO} fill={PRI} opacity={gwO} style={ZERO}>{gw}</text>}
      {els}
    </g>
  )
}

// ====================================================================================================================
// RouteLine
// ====================================================================================================================
// RouteLine({ P, fields = [], typeP = 1, y, o = 1, x, pBreaks = ['via', 'if'] }) — the field-by-field reader.
// fields [{ k, text, label, sub, side: 'above' | 'below', o = 1 (field text), box (0..1 dashed outline), lo (label
//   opacity, default 0), so (sub opacity, default 0), hi (glow), ring, warn, qual (phone: ≤ 11 characters under the
//   field's row text), qo, ptext (phone row text; default the text without trailing commas / spaces), row (phone row
//   index), anchor / lx (desktop label anchor / x) }] in line order, separators (", ", " ", " [", "/", "] ") as fields
//   with no label.
// Desktop: the whole line in mono 21 at `y` (default 200) from x 60 (12.6 units a character); above-line fields get a
// bracket at y − 30 … − 22 (built: the plan's y − 20 … − 12 touched the cap tops) and their label (19 / 800) at y − 42,
// their sub (19 / 600) at y − 66; below-line fields a
// bracket at y + 10 … + 18, label at y + 46, sub at y + 70. A label that would cross x 40 / 920 is start / end anchored
// there. Phone: the line on mono-19 lines at y 96 / 122 / 148 (`y` = the first line) from x 40, broken before the fields
// whose k is in pBreaks; then one row per labelled field from y 198 at a 62 pitch: its text (mono 19 / 800) at x 40, its
// label at x 260, its sub at x 260, + 26 (opacity: the row's text and label show at `lo`).
// routeLineGeo(P, fields, opts) → { pos: [{ k, x0, x1, cx, y, line }], rows: { k: y } }
export function routeLineGeo(P, fields = [], { y, x, pBreaks = ['via', 'if'] } = {}) {
  const s = P ? 19 : 21, cw = s * MONO_K
  const X = x ?? (P ? 40 : 60), Y = y ?? (P ? 96 : 200)
  const pos = []
  let line = 0, col = 0
  const lines = [[]]
  fields.forEach((f, i) => {
    if (P && i > 0 && pBreaks.includes(f.k)) { line += 1; col = 0; lines.push([]) }
    // a field that starts a phone line loses its leading spaces
    const t = P && col === 0 ? String(f.text ?? '').trimStart() : String(f.text ?? '')
    const lead = t.length - t.trimStart().length
    const core = t.trim().replace(/,$/, '')
    pos.push({ k: f.k, i, t, col, x0: X + col * cw, x1: X + (col + t.length) * cw, bx0: X + (col + lead) * cw, bx1: X + (col + lead + core.length) * cw, cx: X + (col + t.length / 2) * cw, y: Y + line * 26, line })
    lines[line].push(i)
    col += t.length
  })
  const rows = {}
  let r = 0
  fields.forEach((f, i) => { if (f.label != null) { const ri = f.row ?? r; rows[i] = 198 + ri * 62; r = ri + 1 } })
  return { s, cw, X, Y, pos, lines, rows }
}
export function RouteLine({ P, fields = [], typeP = 1, y, x, o = 1, pBreaks = ['via', 'if'] }) {
  if (o <= 0.001) return null
  const G = routeLineGeo(P, fields, { y, x, pBreaks })
  const total = G.pos.reduce((a, q) => a + q.t.length, 0)
  let left = Math.round(total * clamp(typeP))
  const textSp = {}, deco = [], labels = [], rowsEls = []
  fields.forEach((f, i) => {
    const q = G.pos[i]
    const t = q.t
    const shown = t.slice(0, Math.max(0, Math.min(t.length, left)))
    left -= t.length
    const fo = dflt(f.o)
    const hk = clamp(dflt(f.hi, 0)), bk = clamp(dflt(f.box, 0))
    const bx0 = q.bx0, bx1 = q.bx1
    // phone lines are 26 apart: a box there is 24 tall so two boxes on adjacent lines never touch
    const yTop = P ? q.y - 17 : q.y - G.s * 0.86, hh = P ? 20 : G.s * 1.24
    if (hk > 0.001) deco.push(<rect key={`h${i}`} x={bx0 - 5} y={yTop - 4} width={bx1 - bx0 + 10} height={hh + 8} rx="7" fill={WARN} opacity={0.32 * hk} />)
    if (bk > 0.001) deco.push(<rect key={`b${i}`} x={bx0 - 4} y={yTop - 2} width={bx1 - bx0 + 8} height={hh + 4} rx="6" fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="5 4" opacity={bk} />)
    if (f.ring) deco.push(<rect key={`r${i}`} x={bx0 - 4} y={yTop - 2} width={bx1 - bx0 + 8} height={hh + 4} rx="6" fill="none" stroke={f.warn ? WARN : PRI} strokeWidth="2.4" opacity={typeof f.ring === 'number' ? clamp(f.ring) : 1} />)
    if (shown) textSp[i] = { text: shown, fill: f.warn ? WARN : PRI, o: fo }
    const lo = clamp(dflt(f.lo, 0)), so = clamp(dflt(f.so, 0))
    if (f.label == null) return
    if (!P) {
      const above = f.side === 'above'
      const cx = (bx0 + bx1) / 2
      if (lo > 0.001) {
        // the bracket: its legs point at the line, its bar is the far side (above: y − 22 … − 30, clear of the mono-21
        // cap tops at ≈ y − 16 (the plan's y − 12 … − 20 touched them); below: y + 10 … + 18)
        const near = above ? q.y - 22 : q.y + 10, far = above ? q.y - 30 : q.y + 18
        deco.push(<path key={`k${i}`} d={`M ${bx0} ${near} L ${bx0} ${far} L ${bx1} ${far} L ${bx1} ${near}`} fill="none" stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" opacity={lo} />)
        const ly = above ? q.y - 42 : q.y + 46
        const lw = boldW(f.label, 19)
        let lx = f.lx ?? cx, an = f.anchor || 'middle'
        if (!f.anchor && lx - lw / 2 < 40) { lx = 40; an = 'start' } else if (!f.anchor && lx + lw / 2 > 920) { lx = 920; an = 'end' }
        labels.push(<Lt key={`l${i}`} x={lx} y={ly} s={19} w={800} anchor={an} o={lo}>{f.label}</Lt>)
        if (f.sub && so > 0.001) {
          const sw = boldW(f.sub, 19) / 1.12 * 1.05
          let sx = f.lx ?? cx, sa = 'middle'
          if (sx - sw / 2 < 40) { sx = 40; sa = 'start' } else if (sx + sw / 2 > 920) { sx = 920; sa = 'end' }
          labels.push(<Lt key={`s${i}`} x={sx} y={above ? q.y - 66 : q.y + 70} s={19} w={600} anchor={sa} o={so}>{f.sub}</Lt>)
        }
      }
      return
    }
    // phone: a row per labelled field
    const ry = G.rows[i]
    if (ry == null) return
    const rowText = f.ptext ?? t.trim().replace(/[,\s]+$/, '')
    rowsEls.push(
      <g key={`row${i}`} data-obj="field row">
        {(hk > 0.001 || bk > 0.001) && <rect x={28} y={ry - 26} width={484} height={f.sub || f.qual ? 64 : 38} rx="10" fill={hk > 0.001 ? WARN : PRI} opacity={(hk > 0.001 ? 0.2 * hk : 0.08 * bk)} />}
        {lo > 0.001 && <text x={40} y={ry} fontSize="19" fontWeight="800" fontFamily={MONO} textAnchor="start" opacity={lo} fill={f.warn ? WARN : PRI} style={ZERO}>{rowText}</text>}
        <Lt x={260} y={ry} s={19} w={800} anchor="start" o={lo}>{f.label}</Lt>
        {f.sub && so > 0.001 && <Lt x={260} y={ry + 26} s={19} w={600} anchor="start" o={so}>{f.sub}</Lt>}
        {f.qual && dflt(f.qo, 0) > 0.001 && <Lt x={40} y={ry + 26} s={19} w={600} anchor="start" o={dflt(f.qo, 0)}>{f.qual}</Lt>}
      </g>,
    )
  })
  // the text itself: one <text> per line so phone lines break
  const lineEls = G.lines.map((idxs, li) => {
    const sp = idxs.filter(i => textSp[i])
    if (!sp.length) return null
    const first = G.pos[idxs[0]]
    return (
      <text key={`ln${li}`} x={G.X + first.col * G.cw} y={G.Y + li * 26} fontSize={G.s} fontWeight="700" fontFamily={MONO} fill={PRI} xmlSpace="preserve" style={{ whiteSpace: 'pre', ...ZERO }}>
        {sp.map(i => <tspan key={i} fill={textSp[i].fill} opacity={textSp[i].o}>{textSp[i].text}</tspan>)}
      </text>
    )
  })
  return <g opacity={o} data-obj="route line">{deco}{lineEls}{labels}{rowsEls}</g>
}

// ====================================================================================================================
// AdLadder
// ====================================================================================================================
// AdLadder({ P, layout = 'h', x0, x1, y, y0, y1, x, chips = [], ticks = [0, 50, 100, 150, 200, 255], tickNumO = 1, axisO = 1,
// axisP = 1, arrowO = 0, arrowP = 1, arrowHi = 0, arrowAt, arrowText = 'lower = more trusted', o = 1 })
// - `h`: axis x0 (80; phone 50) → x1 (880; phone 490) at y (300); tick marks ± 6 and 19-unit numbers (baseline y + 26);
//   chips (19 / 800, 28 tall, 12 units a character + 20 wide) centred on their value, clamped inside x 40–920 (phone
//   24–516), a stem from the value on the axis; lanes: 0 at y − 34, 1 at y + 40, 2 at y − 70, 3 at y + 76.
//   The arrow "← lower = more trusted" (19 / 700) start-anchored at the axis's left end, y + 112 (+ 60 with no lane 1 / 3
//   chips), or at `arrowAt` [x, y]; "\n" in arrowText = a second line 24 below.
// - `v` (phone): a vertical axis at x (64) from y0 (110, AD 0) to y1 (620, AD 255); numbers end-anchored at x 54; chips
//   start-anchored at x 88, centred on value y + dy (a thin leader from the value when dy ≠ 0); the arrow "↑ lower = more
//   trusted" at (88, y0 − 24) or `arrowAt`.
// chips [{ ad, text, o, hi, warn, lane, dy, ghost (0..1: a dashed outline with no text), tag: { text, o, side: 'below' |
//   'right' | 'left' } }]. tickNumO fades the tick NUMBERS only. adLadderGeo(props) → { pos(ad) → [x, y], chipBox(chip) →
//   { x0, x1, y0, y1, cx, cy }, arrow: [x, y] }.
const LANE_DY = [-34, 40, -70, 76]
export const adChipW = text => String(text ?? '').length * 12 + 20
export function adLadderGeo({ P, layout = 'h', x0, x1, y, y0, y1, x, chips = [], arrowAt }) {
  if (layout === 'v') {
    const X = x ?? 64, Y0 = y0 ?? 110, Y1 = y1 ?? 620
    const pos = ad => [X, Y0 + ((Y1 - Y0) * ad) / 255]
    const chipBox = c => { const w = adChipW(c.text || (c.ghost ? '      ' : '')), cy = pos(c.ad)[1] + dflt(c.dy, 0); return { x0: X + 24, x1: X + 24 + w, y0: cy - 14, y1: cy + 14, cx: X + 24 + w / 2, cy, w } }
    return { layout, X, Y0, Y1, pos, chipBox, arrow: arrowAt || [X + 24, Y0 - 24] }
  }
  const X0 = x0 ?? (P ? 50 : 80), X1 = x1 ?? (P ? 490 : 880), Y = y ?? 300
  const lo = P ? 24 : 40, hi = P ? 516 : 920
  const pos = ad => [X0 + ((X1 - X0) * ad) / 255, Y]
  const chipBox = c => {
    const w = adChipW(c.text || (c.ghost ? '      ' : ''))
    const vx = pos(c.ad)[0]
    const cx = Math.min(hi - w / 2, Math.max(lo + w / 2, vx))
    const cy = Y + LANE_DY[c.lane ?? 0]
    return { x0: cx - w / 2, x1: cx + w / 2, y0: cy - 14, y1: cy + 14, cx, cy, w, vx }
  }
  const lower = chips.some(c => c.lane === 1 || c.lane === 3)
  return { layout, X0, X1, Y, pos, chipBox, arrow: arrowAt || [X0, Y + (lower ? 112 : 60)] }
}
export function AdLadder(props) {
  const { P, layout = 'h', chips = [], ticks = [0, 50, 100, 150, 200, 255], tickNumO = 1, axisO = 1, axisP = 1, arrowO = 0, arrowP = 1, arrowHi = 0, arrowText = 'lower = more trusted', o = 1 } = props
  if (o <= 0.001) return null
  const G = adLadderGeo(props)
  const V = layout === 'v'
  const els = []
  // axis + ticks
  if (axisO > 0.001) {
    const ap = clamp(axisP)
    if (V) {
      els.push(<line key="ax" x1={G.X} y1={G.Y0} x2={G.X} y2={mix(G.Y0, G.Y1, ap)} stroke={SEC} strokeWidth="3" strokeLinecap="round" opacity={axisO} />)
      ticks.forEach(v => {
        const [tx, ty] = G.pos(v)
        if ((ty - G.Y0) / Math.max(1, G.Y1 - G.Y0) > ap + 0.001) return
        els.push(<g key={`tk${v}`} opacity={axisO}><line x1={tx} y1={ty} x2={tx + 8} y2={ty} stroke={SEC} strokeWidth="2.4" /><Txt x={tx - 4} y={ty + 7} s={19} w={600} anchor="end" fill={SEC} o={tickNumO}>{String(v)}</Txt></g>)
      })
    } else {
      els.push(<line key="ax" x1={G.X0} y1={G.Y} x2={mix(G.X0, G.X1, ap)} y2={G.Y} stroke={SEC} strokeWidth="3" strokeLinecap="round" opacity={axisO} />)
      ticks.forEach(v => {
        const [tx, ty] = G.pos(v)
        if ((tx - G.X0) / Math.max(1, G.X1 - G.X0) > ap + 0.001) return
        els.push(<g key={`tk${v}`} opacity={axisO}><line x1={tx} y1={ty - 6} x2={tx} y2={ty + 6} stroke={SEC} strokeWidth="2.4" /><Txt x={tx} y={ty + 26} s={19} w={700} fill={SEC} o={tickNumO}>{String(v)}</Txt></g>)
      })
    }
  }
  // chips: every stem and value dot first, then every chip, so a lane-2 / lane-3 stem passes UNDER the lane-0 / lane-1
  // chip it crosses (connected 0 over static 1, never installed 255 under iBGP 200)
  const stems = [], pills = []
  chips.forEach((c, i) => {
    const co = dflt(c.o)
    if (co <= 0.001) return
    const b = G.chipBox(c)
    const [vx, vy] = G.pos(c.ad)
    const gk = clamp(dflt(c.ghost, 0))
    const hk = clamp(dflt(c.hi, 0))
    const stroke = c.warn ? WARN : PRI
    const stem = V
      ? <path d={`M ${vx} ${vy} L ${vx + 10} ${vy} L ${b.x0} ${b.cy}`} fill="none" stroke={SEC} strokeWidth="1.8" />
      : (() => { const ex = Math.min(b.x1 - 8, Math.max(b.x0 + 8, vx)), ey = b.cy < vy ? b.y1 : b.y0; return <line x1={vx} y1={vy + (b.cy < vy ? -5 : 5)} x2={ex} y2={ey} stroke={SEC} strokeWidth="2" /> })()
    stems.push(<g key={`s${i}`} opacity={co}>{stem}<circle cx={vx} cy={vy} r="4.5" fill={stroke} /></g>)
    const tag = c.tag
    const tgo = tag ? dflt(tag.o) : 0
    pills.push(
      <g key={`c${i}`} opacity={co} data-obj="ad chip">
        {hk > 0.001 && <rect x={b.x0 - 6} y={b.y0 - 6} width={b.w + 12} height={40} rx="20" fill={c.warn ? WARN : PRI} opacity={0.25 * hk} />}
        {gk > 0.001 && <rect x={b.x0} y={b.y0} width={b.w} height={28} rx="14" fill="var(--background)" stroke={SEC} strokeWidth="2.2" strokeDasharray="6 5" opacity={gk} />}
        {gk < 0.999 && c.text && (
          <g opacity={1 - gk}>
            <rect x={b.x0} y={b.y0} width={b.w} height={28} rx="14" fill={c.warn ? tint(WARN, 18) : 'var(--surface)'} stroke={stroke} strokeWidth={c.warn ? 2.6 : 2} />
            <Txt x={b.cx} y={b.cy + 7} s={19} w={800}>{c.text}</Txt>
          </g>
        )}
        {tag && tgo > 0.001 && (
          tag.side === 'right'
            ? <Lt x={b.x1 + 8} y={b.cy + 7} s={19} w={700} anchor="start" o={tgo}>{tag.text}</Lt>
            : tag.side === 'left'
              ? <Lt x={b.x0 - 8} y={b.cy + 7} s={19} w={700} anchor="end" o={tgo}>{tag.text}</Lt>
              : <Lt x={b.cx} y={b.y1 + 22} s={19} w={700} o={tgo}>{tag.text}</Lt>
        )}
      </g>,
    )
  })
  els.push(<g key="stems">{stems}</g>, <g key="pills">{pills}</g>)
  // arrow
  if (arrowO > 0.001) {
    const [ax, ay] = G.arrow
    const lines = String(arrowText).split('\n')
    const head = V ? '↑ ' : '← '
    const all = [head + lines[0], ...lines.slice(1)]
    const totalN = all.reduce((a, l) => a + l.length, 0)
    let left = Math.round(totalN * clamp(arrowP))
    const hk = clamp(arrowHi)
    const wMax = Math.max(...all.map(l => boldW(l, 19) / 1.12 * 1.04))
    els.push(
      <g key="arrow" opacity={arrowO} data-obj="ad arrow">
        {hk > 0.001 && <rect x={ax - 8} y={ay - 22} width={wMax + 16} height={30 + 24 * (all.length - 1)} rx="12" fill={WARN} opacity={0.3 * hk} />}
        {all.map((l, k) => { const sh = l.slice(0, Math.max(0, left)); left -= l.length; return sh ? <Lt key={k} x={ax} y={ay + 24 * k} s={19} w={700} anchor="start">{sh}</Lt> : null })}
      </g>,
    )
  }
  return <g opacity={o} data-obj="ad ladder">{els}</g>
}
