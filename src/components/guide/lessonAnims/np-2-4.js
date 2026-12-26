'use client'
// Chapter 2.4 (physical installations) shared drawings, used by BOTH parts. Source of truth:
// docs/video-plans/network-plus-2-4.md (v2), "Shared drawings — np-2-4.js" (one props spec each, with Part 2's [P2]
// extension points), plus docs/video-plans/network-plus-2-4b.md, "Requests to Part 1". Every [P2] option is default-off.
// The scenes live in np-2-4a.js … np-2-4f.js and import these, so a callback is literally the same picture. Every drawing
// is presentational: it takes opacities / progress values (0..1) that the scene computes from its cues and never reads
// cues itself (`t` is only the clock for moving chevrons, dots, fans and blinking lights; `reduced` freezes them).
// - Building (+ buildingGeo, runPts): headquarters cut open (two floors, riser, eight rooms, IDF-2, the MDF)
// - RackElevation (+ rackGeo, RackArt): a rack seen from the front, U by U, U1 at the bottom
// - RackSide (+ rackSideGeo, SideDevice): one rack cut from the side, cold side LEFT, hot side RIGHT
// - AisleView (+ aisleGeo): two rows of racks from above
// - AirStream, Thermo, ShopGlyph (the chapter's local glyphs), OnPill, OrderSheet (+ orderRowGeo), OrderTracker, ORDER_SLOTS
// Colours: red only for a real fault the narration names (`dark`, `red`); amber = this changes / a trap / a what-if (`warn`,
// `warnFrom`, `curl`, `gap`); neutral ✕ = ruled out by design. Air is told apart by SHAPE, never by hue: cool = straight
// chevrons, hot = wavy ones. Never scale text: labels ≥ 20 desktop / ≥ 19 phone units, on an opaque pill where a line passes.
import { KIT } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Lt, StoryGlyph, halfOf, pointAlong, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { FeatureTracker, textW } from '@/components/guide/lessonAnims/np-1-8'
import { WallJack } from '@/components/guide/lessonAnims/np-2-2'
import { DecisionsCard } from '@/components/guide/lessonAnims/np-2-3a'
import { SensorGlyph, WlcBox } from '@/components/guide/lessonAnims/np-2-3e'

const { Txt, XBadge, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)'
const dflt = (v, d = 1) => (v == null ? d : v)
const at8 = (v, i, d = 0) => (v == null ? d : Array.isArray(v) ? dflt(v[i], 0) : v) // [8 values] or one number for all
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
const fsOf = P => (P ? 19 : 20)
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const polyLen = pts => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0)
// the part of a polyline between the fractions a and b
const slicePts = (pts, a, b) => {
  const head = partialPts(pts, b)
  if (a <= 0.001) return head
  const L = polyLen(pts), out = [pointAlong(pts, a)]
  let d = 0
  for (let i = 1; i < head.length; i++) { d += Math.hypot(head[i][0] - head[i - 1][0], head[i][1] - head[i - 1][1]); if (d > a * L + 0.5) out.push(head[i]) }
  return out
}
// a clock value that is safe for any loop (±Infinity or NaN reads as 0)
const clock = (t, reduced) => (reduced || !Number.isFinite(t) ? 0 : t)
// a soft "glow" fill behind a box (soft fill + a 2–4 % halo pop)
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.03 * clamp(k), cx = x + w / 2, cy = y + h / 2, W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
// OnPill({ x, y, text, s = 19, w = 700, anchor = 'middle', o, p, fill, hi, stroke, strike }) — a label on an opaque --surface pill, y = the text baseline.
// `stroke` outlines it (a tag); hi = a glow behind it; strike 0..1 = a neutral line through it.
export function OnPill({ x, y, text, s = 19, w = 700, anchor = 'middle', o = 1, p = 1, fill = PRI, hi = 0, stroke, strike = 0, pad = 7 }) {
  if (!(o > 0.001) || text == null || text === '') return null
  const full = String(text)
  const W = boldW(full, s) * (w >= 800 ? 0.98 : 0.92) + 2 * pad, H = s * 1.36
  const x0 = anchor === 'end' ? x - W + pad : anchor === 'middle' ? x - W / 2 : x - pad
  const y0 = y - s * 0.36 - H / 2
  return (
    <g opacity={o} data-obj="tag">
      {glowR(x0, y0, W, H, hi, H / 2)}
      <rect x={x0} y={y0} width={W} height={H} rx={H / 2} fill={SURF} stroke={stroke} strokeWidth={stroke ? 2 : undefined} />
      <Txt x={anchor === 'middle' ? x : x0 + pad} y={y} s={s} w={w} anchor={anchor === 'middle' ? 'middle' : 'start'} fill={fill}>{typ(full, p)}</Txt>
      {strike > 0.001 && <line x1={x0 + 4} y1={y - s * 0.34} x2={mix(x0 + 4, x0 + W - 4, clamp(strike))} y2={y - s * 0.34} stroke={SEC} strokeWidth="2.6" />}
    </g>
  )
}

// ====================================================================================================================
// AirStream, Thermo, ShopGlyph
// ====================================================================================================================
// AirStream({ pts, wavy, o, p = 1, t, since, reduced, speed = 46, gap, s = 1, thick = 0, c }) — chevrons moving along a
// polyline: straight "›" (cool air) or wavy "≈›" (hot air). p = the fraction of the path in use (0..1). `since` (seconds
// since the stream's cue; optional) lets the front of the stream travel in at `speed`; ±Infinity is safe (a past cue = the
// full stream, a future one = nothing). The count is fixed by the path's length, so nothing ever loops over time.
export function AirStream({ pts, wavy, o = 1, p = 1, t = 0, since, reduced, speed = 46, gap, s = 1, thick = 0, c = PRI }) {
  if (!(o > 0.001) || !(p > 0.001) || !pts || pts.length < 2) return null
  const L = polyLen(pts)
  let head = L * clamp(p)
  if (since != null) {
    if (!(since > 0)) return null
    if (Number.isFinite(since) && !reduced) head = Math.min(head, since * speed)
  }
  const tail = (wavy ? 25 : 6) * s
  const G = gap || (wavy ? 42 : 24) * s
  const off = reduced ? G * 0.6 : (clock(t) * speed) % G
  const n = Math.min(80, Math.ceil(L / G) + 2)
  const out = []
  for (let i = 0; i < n; i++) {
    const d = off + i * G
    if (d > head - 5 * s || d < tail * 0.5) continue
    const a = clamp((d - tail * 0.5) / 12) * clamp((L - 4 * s - d) / 10)
    if (a <= 0.02) continue
    const q = pointAlong(pts, d / L), b = pointAlong(pts, Math.max(0, d - 2) / L)
    const ang = (Math.atan2(q[1] - b[1], q[0] - b[0]) * 180) / Math.PI
    out.push(
      <g key={i} transform={`translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${s})`} opacity={a}>
        <path d="M -5 -8 L 4 0 L -5 8" />
        {wavy && <path d="M -25 -4 q 4 -6 8 0 t 8 0 M -25 4 q 4 -6 8 0 t 8 0" strokeWidth={2.2 + thick} />}
      </g>,
    )
  }
  return <g opacity={o} fill="none" stroke={c} strokeWidth={3 + 1.6 * clamp(thick)} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{out}</g>
}

// Thermo({ x, y, k, red, s, o }) — a thermometer (18 × 52 at s 1, centred): k 0..1 = the level (amber), red 0..1 = it has
// reached its limit mark (a real fault: fill and mark turn red). No text.
export function Thermo({ x, y, k = 0, red = 0, s = 1, o = 1 }) {
  if (!(o > 0.001)) return null
  const top = -20, bot = 10, lv = mix(bot, top + 2, clamp(k)), hot = red > 0.5
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="thermometer">
      <path d={`M -5 ${bot} L -5 ${top} A 5 5 0 0 1 5 ${top} L 5 ${bot} A 9 9 0 1 1 -5 ${bot} Z`} fill={SURF} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="0" cy="17.5" r="5.6" fill={hot ? FAULT : WARN} />
      <line x1="0" y1="16" x2="0" y2={lv} stroke={hot ? FAULT : WARN} strokeWidth="4.4" strokeLinecap="round" />
      <line x1="7.5" y1={top + 5} x2="13" y2={top + 5} stroke={hot ? FAULT : PRI} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )
}

// ShopGlyph({ kind, x, y, s, c, o, rot }) — the chapter's local glyphs, ≤ 40 units: tape, toolbox, ladder, meter, ground,
// key, hand, clip, punch (a punch-down tool), crimper, truck, mop, scope (a fiber scope), eye, slider, mirror. `gear` and
// `magnifier` keep their usual meanings elsewhere and are not used as stand-ins.
export function ShopGlyph({ kind, x = 0, y = 0, s = 1, c = PRI, o = 1, rot = 0 }) {
  if (!(o > 0.001)) return null
  const st = { fill: 'none', stroke: c, strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let b = null
  if (kind === 'tape') b = <g {...st}><rect x="-17" y="-14" width="24" height="26" rx="6" fill={SURF} /><circle cx="-5" cy="-1" r="6" /><path d="M 7 12 L 19 12 L 19 17" /><path d="M 11 12 L 11 8 M 15 12 L 15 9" strokeWidth="1.8" /></g>
  else if (kind === 'toolbox') b = <g {...st}><rect x="-18" y="-5" width="36" height="19" rx="3" fill={SURF} /><path d="M -7 -5 L -7 -12 L 7 -12 L 7 -5" /><path d="M -18 3 L 18 3" strokeWidth="2" /><rect x="-3" y="0" width="6" height="6" rx="1" fill={c} stroke="none" /></g>
  else if (kind === 'ladder') b = <g {...st}><path d="M -8 18 L -6 -18 M 8 18 L 6 -18" /><path d="M -7 -10 L 7 -10 M -7 -2 L 7 -2 M -8 6 L 8 6 M -8 14 L 8 14" strokeWidth="2.1" /></g>
  else if (kind === 'meter') b = <g {...st}><rect x="-13" y="-18" width="26" height="36" rx="4" fill={SURF} /><path d="M -8 -4 A 8.5 8.5 0 0 1 8 -4" strokeWidth="2" /><path d="M 0 -4 L 4 -11" /><circle cx="0" cy="8" r="4" strokeWidth="2" /></g>
  else if (kind === 'ground') b = <g {...st}><path d="M 0 -16 L 0 0 M -15 0 L 15 0 M -9 7 L 9 7 M -4 14 L 4 14" /></g>
  else if (kind === 'key') b = <g {...st}><circle cx="-10" cy="0" r="7" /><path d="M -3 0 L 17 0 M 11 0 L 11 7 M 17 0 L 17 6" /></g>
  else if (kind === 'hand') b = <g {...st}><path d="M -18 -7 L -8 -7 L -2 -11 L 12 -11 A 3 3 0 0 1 12 -5 L 3 -5 M 6 -5 L 16 -5 A 3 3 0 0 1 16 1 L 5 1 M 14 1 A 3 3 0 0 1 13 7 L 4 7 M 10 7 A 3 3 0 0 1 9 12 L -4 12 L -10 8 L -18 8" /></g>
  else if (kind === 'clip') b = <g {...st}><path d="M -15 -5 L 6 -5 A 5 5 0 0 1 6 5 L -15 5 Z" fill={SURF} /><path d="M -9 -5 L -4 -12 L 8 -12" /><circle cx="4" cy="0" r="1.6" fill={c} stroke="none" /></g>
  else if (kind === 'punch') b = <g {...st}><rect x="-6" y="-19" width="12" height="20" rx="4" fill={SURF} /><path d="M -3 1 L -3 8 L 3 8 L 3 1 M 0 8 L 0 18 M -4 18 L 4 18" /><path d="M -6 -11 L 6 -11" strokeWidth="1.8" /></g>
  else if (kind === 'crimper') b = <g {...st}><path d="M -4 2 L -13 18 M 4 2 L 13 18" strokeWidth="4" /><path d="M -9 -15 Q -13 -4 -4 2 L 4 2 Q 13 -4 9 -15 L 4 -15 L 4 -7 L -4 -7 L -4 -15 Z" fill={SURF} /><circle cx="0" cy="-1" r="1.8" fill={c} stroke="none" /></g>
  else if (kind === 'truck') b = <g {...st}><rect x="-19" y="-11" width="22" height="19" rx="2" fill={SURF} /><path d="M 3 -5 L 11 -5 L 18 2 L 18 8 L 3 8 Z" fill={SURF} /><circle cx="-11" cy="10" r="4" fill={SURF} /><circle cx="10" cy="10" r="4" fill={SURF} /></g>
  else if (kind === 'mop') b = <g {...st}><path d="M 8 -19 L -3 5" /><path d="M -10 5 L 4 9 L 6 18 M -10 5 L -14 14 M -5 7 L -7 17 M 0 8 L 0 18" /></g>
  else if (kind === 'scope') b = <g {...st}><rect x="-18" y="-6" width="21" height="13" rx="3" fill={SURF} /><path d="M 3 -3 L 9 -3 L 9 4 L 3 4" /><circle cx="14.5" cy="0.5" r="4.5" /><path d="M -13 7 L -15 16 L -8 16 L -7 7" /></g>
  else if (kind === 'eye') b = <Glyph kind="eye" c={c} />
  else if (kind === 'slider') b = <g {...st}><path d="M -18 -8 L 18 -8 M -18 8 L 18 8" /><circle cx="6" cy="-8" r="5" fill={SURF} /><circle cx="-6" cy="8" r="5" fill={SURF} /></g>
  else if (kind === 'mirror') b = <g {...st}><ellipse cx="0" cy="-6" rx="11" ry="13" fill={SURF} /><path d="M 0 7 L 0 18 M -5 18 L 5 18" /><path d="M -5 -4 L 3 -12 M -1 0 L 6 -7" strokeWidth="1.8" /></g>
  if (!b) return null
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} aria-hidden="true">{b}</g>
}

// ====================================================================================================================
// OrderSheet, OrderTracker
// ====================================================================================================================
export const ORDER_SLOTS = ['Where it goes', 'The backbone', 'The rack', 'The airflow', 'The panels', 'The lock']
// OrderTracker({ P, fill [6 × 0..1], teaching (slot index), pPillO (phone: the pill in the lane, 2.5 s after a ring or tick),
// laneO (phone: fade the dots while a chip holds the lane), pulse, o }) — np-1-8 FeatureTracker with this chapter's settings.
export function OrderTracker({ P, fill = [], teaching, pPillO = 0, laneO = 1, pulse = [], o = 1 }) {
  return <FeatureTracker P={P} n={6} slots={ORDER_SLOTS} fill={fill} noun="lines" teaching={teaching} pillK={0.58} swap="seq" layout="line" pLayout="dots" pPill="lane" pPillO={pPillO} laneO={laneO} pulse={pulse} o={o} />
}
// the sheet's row positions: orderRowGeo(P, { box, title, pitch }) → [{ y (the row's centre), text (its baseline), px (the
// picture slot's centre x) }]
export function orderRowGeo(P, { box, title = 'Order sheet: floor 2', pitch, two = [] } = {}) {
  const [x0, y0, x1, y1] = box || (P ? [36, 100, 504, 520] : [250, 96, 710, 430])
  const head = title ? (P ? 44 : 50) : 14
  const pt = pitch || (y1 - y0 - head - 14) / 6
  return ORDER_SLOTS.map((_, i) => ({ x0: x0 + 52, y: y0 + head + pt * (i + 0.5), text: y0 + head + pt * i + pt * (P && two[i] ? 0.38 : 0.5) + 7, px: x1 - (P ? 34 : 50) }))
}
// OrderSheet({ P, box, o, title, titleP, rows (as np-2-3a DecisionsCard: { p, done, hi, aid, aidP, aidO }), pitch, aidX,
// dashO, pics }) — DecisionsCard with this chapter's six lines. dashO 0..1 (default 1): a line not typed yet shows a dashed
// blank. pics [6 × element or null]: a picture per row, drawn round (0, 0), ≤ 44 units, placed in the row's right end.
export function OrderSheet({ P, box, o = 1, title = 'Order sheet: floor 2', titleP = 1, rows = [], pitch, aidX, dashO = 1, pics = [] }) {
  if (!(o > 0.001)) return null
  const bx = box || (P ? [36, 100, 504, 520] : [250, 96, 710, 430])
  const G = orderRowGeo(P, { box: bx, title, pitch, two: rows.map(r => !!r?.aid) })
  return (
    <g opacity={o}>
      <DecisionsCard P={P} box={bx} title={title} titleP={titleP} rows={rows} pitch={pitch} aidX={aidX} slots={ORDER_SLOTS} />
      {G.map((g, i) => {
        const k = dashO * (1 - clamp(dflt(rows[i]?.p, 0) * 4))
        return k > 0.001 ? <line key={i} x1={g.x0} y1={g.text} x2={Math.min(g.x0 + 190, g.px - 30)} y2={g.text} stroke={SEC} strokeWidth="2" strokeDasharray="7 6" opacity={k} /> : null
      })}
      {pics.map((pic, i) => (pic ? <g key={`p${i}`} transform={`translate(${G[i].px} ${G[i].y})`}>{pic}</g> : null))}
    </g>
  )
}

// ====================================================================================================================
// RackArt: one piece of rack gear seen from the front (RackElevation's bars, the Building's gear bars, the scenes' slices)
// ====================================================================================================================
// RackArt({ kind, x0, x1, y0, h, ear, art: [a0, a1], ghost, warn, hi, dim, lights (0..1), t, reduced }) — the faceplate from
// x0 to x1 (its ears included, `ear` wide each) with the kind's front drawn between a0 and a1. Kinds: patch, manager, switch,
// fpanel, ups, server, blank, ball, wlc, core.
export function RackArt({ kind, x0, x1, y0, h, ear = 0, art, ghost = 0, warn = 0, hi = 0, dim = 0, lights = 0, t = 0, reduced }) {
  const cy = y0 + h / 2
  if (kind === 'ball') {
    const r = h * 0.47, cx = (x0 + x1) / 2
    return (
      <g opacity={1 - 0.6 * clamp(dim)} data-obj="golf ball">
        <circle cx={cx} cy={y0 + h - r - 0.5} r={r} fill={SURF} stroke={PRI} strokeWidth="2.4" />
        {[[-0.4, -0.4], [0.05, -0.55], [0.45, -0.3], [-0.6, 0.05], [-0.12, -0.08], [0.32, 0.12], [-0.35, 0.42], [0.1, 0.5], [0.58, 0.4]].map(([a, b], i) => <circle key={i} cx={cx + a * r} cy={y0 + h - r - 0.5 + b * r} r={r * 0.09} fill="none" stroke={SEC} strokeWidth="1.6" />)}
      </g>
    )
  }
  const g = ghost > 0.5
  const c = warn > 0.5 ? WARN : g ? SEC : PRI
  const [a0, a1] = art || [x0 + ear + 6, x1 - ear - 6]
  const aw = a1 - a0
  const n = (pitch, max) => Math.max(1, Math.min(max, Math.floor(aw / pitch)))
  const ink = SEC
  let body = null
  if (kind === 'patch' && aw > 8) {
    const q = Math.min(9, h * 0.34), pitch = Math.max(q * 1.5, 7), k = n(pitch, 24), gap = aw / k
    body = Array.from({ length: k }, (_, i) => <rect key={i} x={a0 + gap * (i + 0.5) - q / 2} y={cy - q / 2} width={q} height={q} rx="1" fill={BG} stroke={ink} strokeWidth="1.5" />)
  } else if ((kind === 'switch' || kind === 'core') && aw > 8) {
    const two = h >= 34 || kind === 'core', q = Math.min(8, two ? h * 0.22 : h * 0.34), pitch = Math.max(q * 1.4, 6)
    const up = Math.min(30, aw * 0.2), k = Math.max(1, Math.min(24, Math.floor((aw - up) / pitch))), gap = (aw - up) / k
    const rows = two ? [-q * 0.75, q * 0.75] : [0]
    body = (
      <g>
        {rows.flatMap((dy, r) => Array.from({ length: k }, (_, i) => <rect key={`${r}-${i}`} x={a0 + gap * (i + 0.5) - q / 2} y={cy + dy - q / 2} width={q} height={q} rx="1" fill={PRI} opacity="0.75" />))}
        {[0.3, 0.75].map((f, i) => <rect key={`u${i}`} x={a1 - up + up * f - q * 0.55} y={cy - q * 0.7} width={q * 1.1} height={q * 1.4} rx="1" fill="none" stroke={ink} strokeWidth="1.6" />)}
        {lights > 0.001 && Array.from({ length: k }, (_, i) => (i % 3 === 0 ? <circle key={`l${i}`} cx={a0 + gap * (i + 0.5)} cy={y0 + Math.max(2.5, h * 0.14)} r={Math.min(2.4, h * 0.1)} fill={OK} opacity={lights * (reduced || Math.floor(clock(t) * 3 + i * 1.7) % 4 ? 1 : 0.25)} /> : null))}
      </g>
    )
  } else if (kind === 'manager' && aw > 8) {
    const k = n(20, 10), gap = aw / k, rh = h * 0.3
    body = (
      <g fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round">
        <line x1={a0} y1={cy + rh * 0.75} x2={a1} y2={cy + rh * 0.75} />
        {Array.from({ length: k }, (_, i) => { const x = a0 + gap * (i + 0.5), w = Math.min(6, gap * 0.32); return <path key={i} d={`M ${x - w} ${cy + rh * 0.75} L ${x - w} ${cy - rh * 0.2} Q ${x} ${cy - rh * 1.3} ${x + w} ${cy - rh * 0.2} L ${x + w} ${cy + rh * 0.75}`} /> })}
      </g>
    )
  } else if (kind === 'fpanel' && aw > 8) {
    const k = n(24, 8), gap = aw / k, q = Math.min(9, h * 0.36), hw = Math.min(8, gap * 0.4)
    body = Array.from({ length: k }, (_, i) => { const x = a0 + gap * (i + 0.5); return <g key={i}><rect x={x - hw} y={cy - q / 2 - 1} width={hw * 2} height={q + 2} rx="2" fill={BG} stroke={ink} strokeWidth="1.5" /><circle cx={x - hw * 0.45} cy={cy} r={Math.min(2, q * 0.22)} fill={PRI} /><circle cx={x + hw * 0.45} cy={cy} r={Math.min(2, q * 0.22)} fill={PRI} /></g> })
  } else if (kind === 'ups') {
    const s = Math.min(1.3, (h - 8) / 24, aw / 80)
    if (s > 0.3) body = <g><rect x={a1 - 34 * s} y={cy - 8 * s} width={34 * s} height={16 * s} rx="2" fill={BG} stroke={ink} strokeWidth="1.6" /><StoryGlyph kind="battery" x={a1 - 58 * s} y={cy} s={s * 0.95} c={ink} /></g>
  } else if (kind === 'server' && aw > 8) {
    const k = n(34, 5), gap = aw / k, bh = Math.max(4, h * 0.5)
    body = <g>{Array.from({ length: k }, (_, i) => <rect key={i} x={a0 + gap * i + 2} y={cy - bh / 2} width={gap - 6} height={bh} rx="1.5" fill="none" stroke={ink} strokeWidth="1.6" />)}{Array.from({ length: k }, (_, i) => <circle key={`d${i}`} cx={a0 + gap * (i + 1) - 9} cy={cy} r={Math.min(2.2, h * 0.09)} fill={ink} />)}</g>
  } else if (kind === 'wlc') {
    const s = Math.min(0.62, (h - 4) / 34)
    body = <g><g transform={`translate(${a1 - 14} ${cy}) scale(${s})`}><Glyph kind="wifi" c={PRI} /></g>{[0, 1, 2, 3].map(i => a0 + i * 11 + 4 < a1 - 32 && <rect key={i} x={a0 + i * 11} y={cy - Math.min(4, h * 0.17)} width={Math.min(8, h * 0.34)} height={Math.min(8, h * 0.34)} rx="1" fill={PRI} opacity="0.75" />)}</g>
  }
  return (
    <g opacity={1 - 0.6 * clamp(dim)}>
      {glowR(x0, y0, x1 - x0, h, hi, 3)}
      <rect x={x0} y={y0} width={x1 - x0} height={h} rx={Math.min(4, h * 0.2)} fill={g ? tint(SEC, 7) : SURF} stroke={c} strokeWidth={h < 14 ? 1.6 : 2.2} strokeDasharray={g ? '6 5' : undefined} />
      {ear > 3 && <path d={`M ${x0 + ear} ${y0 + 1} L ${x0 + ear} ${y0 + h - 1} M ${x1 - ear} ${y0 + 1} L ${x1 - ear} ${y0 + h - 1}`} stroke={SEC} strokeWidth="1.4" strokeDasharray={g ? '4 4' : undefined} />}
      {body && <g opacity={g ? 0.55 : 1}>{body}</g>}
    </g>
  )
}

// ====================================================================================================================
// RackElevation
// ====================================================================================================================
// rackGeo({ x, y1, w, u, n }) → { x0, x1, cx, y1, y0 (the top), rail (a rail's width), yOf(U) (the TOP edge of slot U),
// mid(U) (its middle), top(k) (the height line k U up) }
export function rackGeo({ x, y1, w, u, n = 12 }) {
  const rail = Math.max(5, Math.min(18, w * 0.05))
  return { x0: x, x1: x + w, cx: x + w / 2, y1, y0: y1 - n * u, rail, yOf: U => y1 - U * u, mid: U => y1 - (U - 0.5) * u, top: k => y1 - k * u }
}
// RackElevation({ P, t, reduced, x, w, y1 (the bottom), u (units per U), n, o, frameO, frameP, railHi, frameHi, kind: 'rails' | 'cabinet',
//   cabinetP, cabinetU, cabHi, topO, topSlide, slotsO, slotHi, numbers, items, labels, holes, bolts, boltTurn, tops, bracket, hatch,
//   sway, children }) — a rack seen from the front, U1 at the bottom.
// - frameO = the rails with their top and bottom bars (frameP 0..1 draws the outline); railHi / frameHi glow; topO 0 = open
//   at the top (sizing before the cabinet is bought). kind 'cabinet' or cabinetP 0..1 = a cabinet closing round it (both
//   sides, then the top), cabinetU U high (default n), cabHi glows. topSlide = the U the top edge stands at right now
//   (rack b4: 42 → 12 → 42); what is above it fades to a ghost.
// - slotsO = the faint line between slots; slotHi [{ from, to, k }] = those slots glow.
// - numbers { o, only [U…], p (0..1: they appear bottom to top), hi (0..1: a glow that climbs), x } — end-anchored 12 left of
//   the frame (phone 8).
// - items [{ id, at (the lowest U), h (U), kind, text, textX, artX [x0, x1], p (slides in from the right), o, hi, dim, ghost,
//   warn, bolts, earHi, lights }] with RackArt's kinds. The name starts at textX (default: inside the left ear) and the art
//   fills the space right of it (artX overrides). In-bar text needs u ≥ 26. [P2] labels: 0 hides every name.
// - holes 0..1 (drilled down both rails), bolts 0..1 (× each item's), boltTurn degrees.
// - tops [{ u, text, o, p, dashed, x, y, anchor, x0, x1, warn, hi, xMark, up }] — a height line with its tag (default: just right
//   of the frame); x0 / x1 stretch the line; xMark = a neutral ✕ after the tag; up = an arrow going up from there instead of a
//   line ("24U ↑").
// - bracket { from, to, text, sub, o, p, x, w, hi, bar, arrow, tx, ty } or an array — right of the frame; p grows it from the
//   bottom; bar 0..1 fills it; arrow 1 = a double-headed vertical arrow.
// - [P2] hatch { from, to, p, warnFrom, o } — slots hatched from the bottom up; from warnFrom up they turn amber.
// - sway = degrees round the bottom's middle.
export function RackElevation({ P, t = 0, reduced, x, w, y1, u, n = 12, o = 1, frameO = 1, frameP = 1, railHi = 0, frameHi = 0, kind = 'rails', cabinetP, cabinetU, cabHi = 0, topO = 1, topSlide, slotsO = 1, slotHi = [], numbers, items = [], labels = 1, holes = 1, bolts = 1, boltTurn = 0, tops = [], bracket, hatch, sway = 0, children }) {
  if (!(o > 0.001)) return null
  const G = rackGeo({ x, y1, w, u, n })
  const { rail } = G
  const ts = topSlide == null ? n : topSlide
  const topY = G.top(ts)
  const fs = fsOf(P)
  const cab = clamp(dflt(cabinetP, kind === 'cabinet' ? 1 : 0))
  const cu = cabinetU || n
  const out = P ? 4 : 5
  const cabPath = [[x - out, y1 + out], [x - out, G.top(cu) - out], [x + w + out, G.top(cu) - out], [x + w + out, y1 + out], [x - out, y1 + out]]
  const slide = P ? 60 : 120
  const br = bracket ? (Array.isArray(bracket) ? bracket : [bracket]) : []
  const holeN = u >= 24 ? 3 : 1
  return (
    <g opacity={o} transform={sway ? `rotate(${sway} ${G.cx} ${y1})` : undefined} data-obj="rack">
      {/* frame */}
      <g opacity={frameO}>
        {glowR(x, topY, w, y1 - topY, frameHi, 4)}
        {[x, x + w - rail].map((rx, i) => (
          <g key={i}>
            {glowR(rx, topY, rail, y1 - topY, railHi, 3)}
            <rect x={rx} y={topY} width={rail} height={y1 - topY} fill={tint(SEC, 12)} stroke={SEC} strokeWidth={w < 200 ? 1.6 : 2} />
            {ts < n && <rect x={rx} y={G.y0} width={rail} height={topY - G.y0} fill="none" stroke={SEC} strokeWidth="1.4" strokeDasharray="4 5" opacity="0.45" />}
          </g>
        ))}
        {frameP > 0.001 && <path d={dOf(partialPts([[x, y1], [x, topY], [x + w, topY], [x + w, y1]], frameP))} fill="none" stroke={PRI} strokeWidth="2.6" opacity={topO > 0.5 ? 1 : 0} strokeLinejoin="round" />}
        <line x1={x - 2} y1={y1} x2={mix(x - 2, x + w + 2, clamp(frameP * 2))} y2={y1} stroke={PRI} strokeWidth="3.4" />
        {slotsO > 0.001 && Array.from({ length: Math.max(0, Math.floor(ts + 0.01) - 1) }, (_, i) => <line key={`s${i}`} x1={x + rail} y1={G.top(i + 1)} x2={x + w - rail} y2={G.top(i + 1)} stroke="var(--border)" strokeWidth="1.2" opacity={slotsO} />)}
        {holes > 0.001 && u >= 12 && Array.from({ length: n * holeN }, (_, i) => {
          const hy = G.y0 + (i + 0.5) * (u / holeN)
          if (i >= holes * n * holeN || hy < topY) return null
          const q = Math.min(4.6, rail * 0.34, u * 0.2)
          return <g key={`h${i}`}>{[x + rail / 2, x + w - rail / 2].map((hx, j) => <rect key={j} x={hx - q / 2} y={hy - q / 2} width={q} height={q} fill={BG} stroke={SEC} strokeWidth="1.1" />)}</g>
        })}
      </g>
      {slotHi.map((s, i) => (dflt(s.k) > 0.001 ? <rect key={`g${i}`} x={x + rail} y={G.yOf(s.to)} width={w - 2 * rail} height={(s.to - s.from + 1) * u} fill={WARN} opacity={0.3 * clamp(dflt(s.k))} /> : null))}
      {/* [P2] hatch */}
      {hatch && dflt(hatch.o) > 0.001 && dflt(hatch.p) > 0.001 && (() => {
        const H = (hatch.to - hatch.from + 1) * u * clamp(dflt(hatch.p)), yb = G.top(hatch.from - 1), yt = yb - H, X0 = x + rail, X1 = x + w - rail
        const wy = hatch.warnFrom ? G.top(hatch.warnFrom - 1) : -1
        const lines = []
        for (let k = 0, m = Math.ceil((X1 - X0 + H) / 11); k < m; k++) {
          const c0 = k * 11 // a 45° line from the bottom / left edge
          const ax = Math.max(X0, X0 + c0 - H), ay = yb - Math.min(H, c0), bx = Math.min(X1, X0 + c0), by = yb - Math.max(0, c0 - (X1 - X0))
          lines.push(<line key={k} x1={ax} y1={ay} x2={bx} y2={by} />)
        }
        return (
          <g opacity={dflt(hatch.o)} data-obj="hatch">
            {wy > yt && <rect x={X0} y={yt} width={X1 - X0} height={wy - yt} fill={WARN} opacity="0.32" />}
            <g stroke={SEC} strokeWidth="1.6">{lines}</g>
            <rect x={X0} y={yt} width={X1 - X0} height={H} fill="none" stroke={SEC} strokeWidth="1.8" />
          </g>
        )
      })()}
      {/* the gear */}
      {items.map((it, i) => {
        const p = clamp(dflt(it.p)), io = dflt(it.o) * Math.min(1, p * 2.5)
        if (!(io > 0.001)) return null
        const H = dflt(it.h) * u, yt = G.yOf(it.at + dflt(it.h) - 1), pad = u >= 24 ? 1.5 : 0.8
        const name = labels && it.text
        const tx = it.textX ?? x + rail + 10
        const art = it.artX || [name ? tx + boldW(it.text, fs) * 0.98 + 12 : x + rail + 8, x + w - rail - 8]
        const bk = bolts * dflt(it.bolts) * (p >= 0.999 ? 1 : 0) * (it.ghost > 0.5 || it.kind === 'ball' ? 0 : 1)
        const bq = Math.min(4.6, rail * 0.32, H * 0.2)
        return (
          <g key={it.id || i} opacity={io} transform={p < 0.999 ? `translate(${((1 - p) * slide).toFixed(1)} 0)` : undefined} data-obj={it.kind}>
            <RackArt kind={it.kind} x0={x + 1} x1={x + w - 1} y0={yt + pad} h={H - 2 * pad} ear={rail} art={art} ghost={it.ghost} warn={it.warn} hi={it.hi} dim={it.dim} lights={dflt(it.lights, 0)} t={t} reduced={reduced} />
            {it.earHi > 0.001 && [x + 1, x + w - rail].map((ex, j) => <rect key={j} x={ex} y={yt + pad} width={rail} height={H - 2 * pad} fill={WARN} opacity={0.55 * clamp(it.earHi)} />)}
            {bk > 0.001 && u >= 24 && [x + rail / 2 + 0.5, x + w - rail / 2 - 0.5].flatMap((bx, j) => (dflt(it.h) > 1 ? [yt + H * 0.25, yt + H * 0.75] : [yt + H / 2]).map((by, m) => (
              <g key={`${j}${m}`} transform={`translate(${bx} ${by}) rotate(${boltTurn}) scale(${bk})`}><circle r={bq} fill={PRI} /><path d={`M ${-bq * 0.6} 0 L ${bq * 0.6} 0`} stroke={BG} strokeWidth="1.6" /></g>
            )))}
            {name && <Txt x={tx} y={yt + H / 2 + fs * 0.35} s={fs} w={800} anchor="start" fill={it.ghost > 0.5 ? SEC : PRI} o={1 - 0.6 * clamp(dflt(it.dim, 0))}>{it.text}</Txt>}
          </g>
        )
      })}
      {/* the cabinet */}
      {cab > 0.001 && (
        <g data-obj="cabinet">
          {cabHi > 0.001 && <path d={dOf(cabPath)} fill="none" stroke={WARN} strokeWidth="11" opacity={0.3 * clamp(cabHi)} strokeLinejoin="round" />}
          <path d={dOf(partialPts(cabPath, cab))} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
        </g>
      )}
      {/* U numbers */}
      {numbers && dflt(numbers.o) > 0.001 && (numbers.only || Array.from({ length: n }, (_, i) => i + 1)).map(U => {
        if (U > dflt(numbers.p) * n + 0.001) return null
        const nx = numbers.x ?? x - (P ? 8 : 12), ny = G.mid(U) + fs * 0.35
        const k = numbers.hi > 0.001 && numbers.hi < 0.999 ? clamp(1 - Math.abs(U / n - numbers.hi) * n * 0.7) : 0
        return <g key={`n${U}`} opacity={dflt(numbers.o)}>{glowR(nx - 24, ny - 17, 26, 21, k, 5, WARN, 1)}<Txt x={nx} y={ny} s={fs} w={800} anchor="end" fill={SEC}>{U}</Txt></g>
      })}
      {/* height lines */}
      {tops.map((tp, i) => {
        const to = dflt(tp.o)
        if (!(to > 0.001)) return null
        const y = G.top(Math.min(tp.u, tp.up ? n : tp.u)), c = tp.warn > 0.5 ? WARN : PRI
        const lx0 = tp.x0 ?? x - 4, lx1 = tp.x1 ?? x + w + 20, tx = tp.x ?? x + w + (P ? 20 : 26), ty = tp.y ?? (tp.up ? y - 14 : y + 7)
        const ax = x + w / 2
        const anchor = tp.anchor || 'start'
        const TW = tp.text ? boldW(tp.text, fs) * 0.98 : 0
        const x1t = anchor === 'end' ? tx : anchor === 'middle' ? tx + TW / 2 : tx + TW
        return (
          <g key={`t${i}`} opacity={to}>
            {tp.up
              ? <path d={`M ${ax} ${y + 2} L ${ax} ${y - 20} M ${ax - 9} ${y - 11} L ${ax} ${y - 21} L ${ax + 9} ${y - 11}`} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              : <line x1={lx0} y1={y} x2={mix(lx0, lx1, clamp(dflt(tp.p)))} y2={y} stroke={c} strokeWidth="2.8" strokeDasharray={dflt(tp.dashed, 1) ? '8 6' : undefined} />}
            {tp.text && <OnPill x={tx} y={ty} text={tp.text} s={fs} w={800} anchor={anchor} hi={dflt(tp.hi, 0)} />}
            {tp.xMark > 0.001 && <XBadge x={x1t + 22} y={ty - 7} s={0.6} o={tp.xMark} tone="neutral" />}
          </g>
        )
      })}
      {/* brackets */}
      {br.map((b, i) => {
        const bo = dflt(b.o), bp = clamp(dflt(b.p))
        if (!(bo > 0.001) || !(bp > 0.001)) return null
        const bw = b.w || (P ? 8 : 12), bx = b.x ?? x + w + (P ? (b.arrow ? 8 : 2) : 6), yb = G.top(b.from - 1), yt = mix(yb, G.top(b.to), bp), m = (yb + yt) / 2
        const tx = b.tx ?? bx + bw + 10
        return (
          <g key={`b${i}`} opacity={bo} data-obj="bracket">
            {glowR(bx, yt, bw, yb - yt, dflt(b.hi, 0), 4)}
            {dflt(b.bar, 0) > 0.001 && <rect x={bx} y={mix(yb, yt, clamp(b.bar))} width={bw} height={(yb - yt) * clamp(b.bar)} fill={WARN} opacity="0.5" />}
            {b.arrow
              ? <path d={`M ${bx + bw / 2} ${yb - 2} L ${bx + bw / 2} ${yt + 2} M ${bx + bw / 2 - 7} ${yt + 11} L ${bx + bw / 2} ${yt + 2} L ${bx + bw / 2 + 7} ${yt + 11} M ${bx + bw / 2 - 7} ${yb - 11} L ${bx + bw / 2} ${yb - 2} L ${bx + bw / 2 + 7} ${yb - 11}`} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              : <path d={`M ${bx} ${yb - 1} L ${bx + bw} ${yb - 1} L ${bx + bw} ${yt + 1} L ${bx} ${yt + 1}`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />}
            {b.text && <Lt x={tx} y={b.ty ?? m + (b.sub ? -6 : 7)} s={fs} w={800} anchor="start">{b.text}</Lt>}
            {b.sub && <Lt x={tx} y={(b.ty ?? m - 6) + 26} s={fs} w={700} anchor="start">{b.sub}</Lt>}
          </g>
        )
      })}
      {children}
    </g>
  )
}

// ====================================================================================================================
// RackSide
// ====================================================================================================================
// rackSideGeo(P, { x0, x1, y0, y1, rackX, slots }) → { x0, x1, y0, y1, cold [x0, x1], rack [x0, x1], hot [x0, x1], sx0, sx1 (a
//   slot's front and back), rows [{ x0, x1, y0, y1, cy, h }] in the order of `slots` (top → bottom, `h` = a slot's relative
//   height), solo [x0, y0, x1, y1], nameY }. [P2] x0 / x1 / y0 / y1 override the frame: every inner x scales between x0 and x1
//   (rackX [a, b] pins the rack; texts never scale).
export function rackSideGeo(P, { x0, x1, y0, y1, rackX, slots = [{}, {}, {}] } = {}) {
  const D = P ? { x0: 24, x1: 516, c1: 150, r0: 156, r1: 384, h0: 390, y0: 100, y1: 470, s: [230, 320] } : { x0: 60, x1: 900, c1: 330, r0: 340, r1: 620, h0: 630, y0: 100, y1: 430, s: [190, 290] }
  const X0 = x0 ?? D.x0, X1 = x1 ?? D.x1, Y0 = y0 ?? D.y0, Y1 = y1 ?? D.y1
  const mx = v => X0 + ((v - D.x0) / (D.x1 - D.x0)) * (X1 - X0)
  const gap = P ? 6 : 10
  const r = rackX || [mx(D.r0), mx(D.r1)]
  const cold = [X0, rackX ? r[0] - gap : mx(D.c1)], hot = [rackX ? r[1] + gap : mx(D.h0), X1]
  const sx0 = r[0] + 10, sx1 = r[1] - 10
  const tot = slots.reduce((a, s) => a + dflt(s.h), 0) || 1
  const inner = Y1 - Y0 - 16
  let y = Y0 + 8
  const rows = slots.map(s => { const h = (inner * dflt(s.h)) / tot; const row = { x0: sx0, x1: sx1, y0: y, y1: y + h, cy: y + h / 2, h }; y += h; return row })
  const ky = v => Y0 + ((v - D.y0) / (D.y1 - D.y0)) * (Y1 - Y0)
  return { x0: X0, x1: X1, y0: Y0, y1: Y1, cold, rack: r, hot, sx0, sx1, rows, solo: [sx0, ky(D.s[0]), sx1, ky(D.s[1])], nameY: Y1 + 30 }
}
// SideDevice({ P, x0, x1, y (centre), h, kind: 'server' | 'switch', ports: 'left' | 'right', text, textO, o, hi, dim, warn, dark, offText,
//   portsO, portsHi, fansO, fansHi, frontHi, turn, spin, fanTurn, lights, heat, bolt, ghost, t, reduced }) — one device cut from the side.
// A switch has its port comb at the `ports` end and its fans + power plug at the other; a server has its front (drive bays) at
// the left, its fans near the back, and its network ports at the back's edge (portsO, default 0). turn 0..1 = it squashes to a
// line and opens the other way round (text never mirrors). dark = unpowered with a red "off" tag (a fault). spin = turns a
// second (default 0.4); fanTurn = the angle in turns instead (to speed up without a jump). heat 0..1 = wavy lines rising in it;
// bolt 0..1 = a power bolt in it.
export function SideDevice({ P, x0, x1, y, h, kind = 'server', ports, text, textO = 1, o = 1, hi = 0, dim = 0, warn = 0, dark = 0, offText = 'off', portsO, portsHi = 0, fansO = 1, fansHi = 0, frontHi = 0, turn = 0, spin = 0.4, fanTurn, lights = 0, heat = 0, bolt = 0, ghost = 0, t = 0, reduced }) {
  if (!(o > 0.001)) return null
  const T = clock(t, reduced)
  const w = x1 - x0, cx = (x0 + x1) / 2, yt = y - h / 2
  const tk = clamp(turn), sq = tk > 0.001 && tk < 0.999 ? Math.max(0.02, Math.abs(Math.cos(Math.PI * tk))) : 1
  const base = ports || 'right'
  const side = kind === 'switch' ? (tk > 0.5 ? (base === 'left' ? 'right' : 'left') : base) : 'right'
  const m = v => (side === 'right' ? x1 - v : x0 + v) // measured from the port end
  const f = v => (side === 'right' ? x0 + v : x1 - v) // measured from the far end
  const pO = dflt(portsO, kind === 'switch' ? 1 : 0)
  const fr = Math.min(0.78, (h - 12) / 40)
  const ang = ((fanTurn ?? T * spin) % 1) * 360
  const fanXs = h >= 90 ? [[-0.24], [0.24]] : [[0]]
  const nP = h >= 90 ? 5 : h >= 52 ? 4 : 3, pq = Math.min(10, (h - 14) / nP - 2.5)
  const off = clamp(dark)
  const fx = kind === 'switch' ? f(h >= 90 ? 30 : 24) : x1 - (P ? 56 : 58)
  const col = warn > 0.5 ? WARN : PRI
  const labelX = kind === 'switch' ? cx : (x0 + 22 + fx - 18) / 2
  return (
    <g opacity={o} data-obj={kind}>
      {glowR(cx - (w / 2) * sq, yt, w * sq, h, hi, 6)}
      <g transform={sq < 1 ? `translate(${cx} 0) scale(${sq.toFixed(3)} 1) translate(${-cx} 0)` : undefined}>
        <rect x={x0} y={yt} width={w} height={h} rx="6" fill={SURF} stroke={ghost > 0.5 ? SEC : col} strokeWidth="2.6" strokeDasharray={ghost > 0.5 ? '7 6' : undefined} />
        <g opacity={(1 - 0.65 * off) * (1 - 0.6 * clamp(dim)) * (ghost > 0.5 ? 0.4 : 1)}>
          {kind === 'server' && (
            <g>
              {frontHi > 0.001 && <rect x={x0 + 1} y={yt + 1} width="16" height={h - 2} rx="5" fill={WARN} opacity={0.4 * clamp(frontHi)} />}
              {[-1, 0, 1].map(i => <rect key={i} x={x0 + 5} y={y + i * (h * 0.27) - h * 0.09} width="8" height={h * 0.18} rx="1.5" fill="none" stroke={SEC} strokeWidth="1.8" />)}
            </g>
          )}
          {fansO > 0.001 && (
            <g opacity={fansO}>
              {fansHi > 0.001 && <rect x={fx - (h >= 90 ? 22 : 18)} y={yt + 4} width={h >= 90 ? 44 : 36} height={h - 8} rx="8" fill={WARN} opacity={0.35 * clamp(fansHi)} />}
              {fanXs.map(([dy], i) => <g key={i} transform={`translate(${fx} ${y + dy * h}) rotate(${(ang + i * 40).toFixed(1)}) scale(${fr})`}><Glyph kind="fan" c={SEC} /></g>)}
              {kind === 'switch' && h >= 62 && <g transform={`translate(${f(h >= 90 ? 62 : 52)} ${y + h * (h >= 90 ? 0.32 : 0.2)})`} stroke={SEC} strokeWidth="2.2" fill="none" strokeLinecap="round"><rect x="-7" y="-5" width="14" height="10" rx="2" /><path d="M -3 -5 L -3 -9 M 3 -5 L 3 -9 M 0 5 L 0 10" /></g>}
            </g>
          )}
          {pO > 0.001 && (
            <g opacity={pO} data-obj="ports">
              {portsHi > 0.001 && <rect x={Math.min(m(-3), m(18))} y={yt - 3} width="21" height={h + 6} rx="5" fill={WARN} opacity={0.45 * clamp(portsHi)} />}
              {Array.from({ length: kind === 'server' ? 2 : nP }, (_, i, a = kind === 'server' ? 2 : nP) => {
                const py = y + (i - (a - 1) / 2) * (kind === 'server' ? Math.min(18, h * 0.3) : (h - 10) / a)
                return <g key={i}><rect x={Math.min(m(3), m(3 + pq))} y={py - pq / 2} width={pq} height={pq} rx="1.5" fill={PRI} />{lights > 0.001 && <circle cx={m(8 + pq)} cy={py} r="2.6" fill={OK} opacity={lights * (reduced || Math.floor(T * 3 + i * 1.7) % 4 ? 1 : 0.2)} />}</g>
              })}
            </g>
          )}
          {heat > 0.001 && (text && textO > 0.5 ? [-1, 1].map(k => k * (boldW(text, fsOf(P)) / 2 + 12)) : [-22, 0, 22]).map((dx, i) => { const rise = reduced ? 0 : ((T * 0.7 + i * 0.3) % 1) * 7; const q = Math.min(1, h / 64); return <path key={i} d={`M ${labelX + dx} ${y + 18 * q - rise} q ${-6 * q} ${-7 * q} 0 ${-14 * q} t 0 ${-14 * q}`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinecap="round" opacity={heat} /> })}
          {bolt > 0.001 && <StoryGlyph kind="power" x={labelX} y={y} s={Math.min(1, (h - 8) / 34)} o={bolt} />}
        </g>
      </g>
      {text && <Txt x={labelX} y={y + 7} s={fsOf(P)} w={800} o={textO * clamp((sq - 0.6) * 2.5) * (1 - 0.75 * off) * (1 - 0.6 * clamp(dim)) * (off > 0.3 ? 0 : 1)}>{text}</Txt>}
      {off > 0.001 && offText && <OnPill x={labelX} y={y + 7} text={offText} s={fsOf(P)} w={800} o={off} fill={FAULT_TEXT} stroke={FAULT} />}
    </g>
  )
}
// RackSide({ P, t, reduced, o, rackO, [P2] x0, x1, y0, y1, rackX, zones, slots, solo, soloId, soloLabels, air, thermo, cord, children })
// - zones { cold, hot: { text ('\n' = two lines), o, hi, y, q (0..1: "?" instead of the text), x } }: the text sits under the zone (y1 + 30)
//   unless y is given. hi = a neutral soft fill (hiColor overrides), so a cold zone never turns amber by itself.
// - slots [top → bottom: { id, kind: 'server' | 'switch' | 'blank' | 'empty', h, ports, text, o, p (slides in from the front),
//   air { in, out, rev } (overrides `air` for this row) + every SideDevice prop }]. 'blank' = a metal plate closing the slot's FRONT
//   (p slides it down into place), its text on a pill in the slot's upper half; 'empty' = a dashed outline.
// - solo 0..1 = the switch `soloId` (default: the first switch) drawn large in the middle; at 0 it sits in its slot. soloLabels { ports,
//   fans: 0..1 } names its two ends under it.
// - air { in, out (0..1 per row with a device), rev (0..1 ≥ 0.5: every row runs hot side → cold side, all wavy), curl (hot air over
//   the rack's top back to the front), curlSince, gap (through the empty slot, back to the front), gapSince, split (it goes on into the
//   rows above and below), stop (the plate turns it back), thick (0..1: heavier hot chevrons), inSince, outSince }.
// - thermo { slot (id), k, red, o } inside that slot's back end. cord 0..1 (or { p, a, b, side }) = a short cord between the switch's and
//   the server's ports at the back.
export function RackSide({ P, t = 0, reduced, o = 1, rackO = 1, x0, x1, y0, y1, rackX, zones = {}, slots = [], solo = 0, soloId, soloLabels = {}, air = {}, thermo, cord, children }) {
  if (!(o > 0.001)) return null
  const G = rackSideGeo(P, { x0, x1, y0, y1, rackX, slots: slots.length ? slots : undefined })
  const fs = fsOf(P)
  const sid = soloId ?? slots.find(s => s.kind === 'switch')?.id
  const sk = clamp(solo)
  const boxOf = (s, i) => {
    const r = G.rows[i], H = Math.min(r.h - 12, P ? 84 : 78)
    if (sk > 0.001 && s.id === sid) return { x0: mix(r.x0, G.solo[0], sk), x1: mix(r.x1, G.solo[2], sk), y: mix(r.cy, (G.solo[1] + G.solo[3]) / 2, sk), h: mix(H, G.solo[3] - G.solo[1], sk) }
    return { x0: r.x0, x1: r.x1, y: r.cy, h: H }
  }
  const isDev = s => s.kind === 'server' || s.kind === 'switch'
  const sideOf = s => { const b = s.ports || 'right'; return s.kind !== 'switch' ? 'right' : clamp(dflt(s.turn, 0)) > 0.5 ? (b === 'left' ? 'right' : 'left') : b }
  const zone = (id, [a, b]) => {
    const z = zones[id]
    if (!z || !(dflt(z.o) > 0.001)) return null
    const lines = String(z.text ?? '').split('\n')
    const zx = z.x ?? (a + b) / 2, zy = z.y ?? G.nameY, q = clamp(dflt(z.q, 0))
    return (
      <g key={id} opacity={dflt(z.o)} data-obj={`${id} zone`}>
        <rect x={a} y={G.y0} width={b - a} height={G.y1 - G.y0} rx="10" fill={tint(SEC, 6)} stroke="var(--border)" strokeWidth="1.6" strokeDasharray="7 6" />
        {dflt(z.hi, 0) > 0.001 && <rect x={a} y={G.y0} width={b - a} height={G.y1 - G.y0} rx="10" fill={z.hiColor || PRI} opacity={0.13 * clamp(z.hi)} />}
        {lines.map((l, i) => (z.y != null
          ? <OnPill key={i} x={zx} y={zy + i * 24} text={l} s={fs} w={800} o={1 - q} />
          : <Txt key={i} x={zx} y={zy + i * 24} s={fs} w={800} o={1 - q}>{l}</Txt>))}
        {q > 0.001 && <Txt x={zx} y={zy + 2} s={24} w={900} o={q}>?</Txt>}
      </g>
    )
  }
  const gi = slots.findIndex(s => s.kind === 'empty' || s.kind === 'blank')
  const gr = gi >= 0 ? G.rows[gi] : null
  const thick = dflt(air.thick, 0)
  const streams = []
  slots.forEach((s, i) => {
    if (!isDev(s)) return
    const bx = boxOf(s, i), a = { ...air, ...(s.air || {}) }, so = dflt(s.o) * clamp((dflt(s.p) - 0.8) * 5) * (1 - 0.0 * sk)
    if (!(so > 0.001)) return
    const rev = dflt(a.rev, 0) >= 0.5
    const L = [G.cold[0] + 10, bx.x0 - 3], R = [bx.x1 + 3, G.hot[1] - 10]
    if (a.in > 0.001) streams.push(<AirStream key={`i${i}`} pts={rev ? [[R[1], bx.y], [R[0], bx.y]] : [[L[0], bx.y], [L[1], bx.y]]} wavy={rev} o={a.in * so} t={t + i * 0.13} since={a.inSince} reduced={reduced} thick={rev ? thick : 0} />)
    if (a.out > 0.001) streams.push(<AirStream key={`o${i}`} pts={rev ? [[L[1], bx.y], [L[0], bx.y]] : [[R[0], bx.y], [R[1], bx.y]]} wavy o={a.out * so} t={t + i * 0.21} since={a.outSince} reduced={reduced} thick={thick} />)
  })
  const cy0 = G.y0 - (P ? 14 : 16)
  const curlX = [mix(G.hot[0], G.hot[1], 0.32), mix(G.cold[0], G.cold[1], 0.68)]
  const topY = (slots.length ? G.rows[0].cy : G.y0 + 60) - 20 // the curl runs over the top and into the TOP device's front, clear of its chevrons
  const cd = cord == null ? null : typeof cord === 'object' ? cord : { p: cord }
  return (
    <g opacity={o}>
      {zone('cold', G.cold)}
      {zone('hot', G.hot)}
      {rackO > 0.001 && (
        <g opacity={rackO}>
          <g data-obj="rack side">
            <path d={`M ${G.rack[0]} ${G.y0} L ${G.rack[1]} ${G.y0} M ${G.rack[0]} ${G.y1} L ${G.rack[1]} ${G.y1}`} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />
            <path d={`M ${G.rack[0] + 2} ${G.y0} L ${G.rack[0] + 2} ${G.y1} M ${G.rack[1] - 2} ${G.y0} L ${G.rack[1] - 2} ${G.y1}`} stroke={SEC} strokeWidth="2.4" strokeDasharray="10 8" />
          </g>
          {streams}
          {air.curl > 0.001 && <AirStream pts={[[curlX[0], topY + 4], [curlX[0], cy0], [curlX[1], cy0], [curlX[1], topY], [G.sx0 - 3, topY]]} wavy o={air.curl} t={t} since={air.curlSince} reduced={reduced} c={WARN} thick={0.6} speed={P ? 150 : 200} />}
          {slots.map((s, i) => {
            const r = G.rows[i], so = dflt(s.o)
            if (!(so > 0.001)) return null
            if (s.kind === 'empty' || s.kind === 'blank') {
              const p = clamp(dflt(s.p)), H = r.h - 12
              return (
                <g key={s.id || i} opacity={so} data-obj={s.kind}>
                  {dflt(s.hi, 0) > 0.001 && glowR(r.x0, r.cy - H / 2, r.x1 - r.x0, H, s.hi, 6)}
                  <rect x={r.x0} y={r.cy - H / 2} width={r.x1 - r.x0} height={H} rx="6" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="7 7" opacity="0.6" />
                  {s.kind === 'blank' && p > 0.001 && <rect x={r.x0 - 2} y={r.cy - H / 2 - (1 - p) * 40 - 2} width="10" height={H + 4} rx="2.5" fill={SEC} stroke={PRI} strokeWidth="2.2" opacity={clamp(p * 3)} data-obj="blanking panel" />}
                  {s.text && <OnPill x={(r.x0 + r.x1) / 2} y={r.cy - (s.kind === 'blank' && H > 60 ? 12 : -7)} text={s.text} s={fs} w={800} o={dflt(s.textO)} />}
                </g>
              )
            }
            const bx = boxOf(s, i), p = clamp(dflt(s.p))
            const pass = { ...s }
            for (const k of ['id', 'h', 'p', 'air', 'o']) delete pass[k]
            return <g key={s.id || i} transform={p < 0.999 ? `translate(${(-(1 - p) * (P ? 90 : 160)).toFixed(1)} 0)` : undefined}><SideDevice {...pass} P={P} x0={bx.x0} x1={bx.x1} y={bx.y} h={bx.h} o={so * clamp(p * 2.5)} t={t} reduced={reduced} /></g>
          })}
          {gr && air.gap > 0.001 && (() => {
            const low = gr.cy + (gr.h > 72 && slots[gi].text ? 25 : 0), stop = clamp(dflt(air.stop, 0))
            const front = gr.x0 + 22, fx = mix(G.cold[0], G.cold[1], 0.6)
            if (stop > 0.5) return <AirStream pts={[[G.hot[0] + 90 * (P ? 0.8 : 1), low - 9], [front, low - 9], [front, low + 9], [G.hot[0] + 90 * (P ? 0.8 : 1), low + 9]]} wavy o={air.gap} t={t} reduced={reduced} c={WARN} s={0.72} />
            return (
              <g>
                <AirStream pts={[[G.hot[0] + 90 * (P ? 0.8 : 1), low], [fx, low]]} wavy o={air.gap} t={t} since={air.gapSince} reduced={reduced} c={WARN} speed={90} />
                {dflt(air.split, 0) > 0.001 && [gi - 1, gi + 1].filter(j => slots[j] && isDev(slots[j])).map(j => <AirStream key={j} pts={[[fx, low], [fx, G.rows[j].cy + (j < gi ? 22 : -22)], [G.rows[j].x0 - 3, G.rows[j].cy + (j < gi ? 22 : -22)]]} wavy o={air.split} t={t} reduced={reduced} c={WARN} s={0.8} />)}
              </g>
            )
          })()}
          {thermo && (() => { const i = slots.findIndex(s => s.id === thermo.slot); if (i < 0) return null; const b = boxOf(slots[i], i); const inn = (slots[i].kind === 'switch' && sideOf(slots[i]) === 'right') || dflt(slots[i].portsO, 0) > 0.001 ? 34 : 20; return <Thermo x={b.x1 - inn} y={b.y} k={dflt(thermo.k, 0)} red={dflt(thermo.red, 0)} o={dflt(thermo.o)} s={Math.min(1, (b.h - 6) / 52)} /> })()}
          {cd && dflt(cd.p) > 0.001 && (() => {
            const ia = cd.a ? slots.findIndex(s => s.id === cd.a) : slots.findIndex(s => s.kind === 'switch'), ib = cd.b ? slots.findIndex(s => s.id === cd.b) : slots.findIndex(s => s.kind === 'server')
            if (ia < 0 || ib < 0) return null
            const a = boxOf(slots[ia], ia), b = boxOf(slots[ib], ib), bend = P ? 26 : 34
            const pts = Array.from({ length: 17 }, (_, k) => { const q = k / 16; return [a.x1 - 6 + bend * Math.sin(Math.PI * q) * 1.35, mix(a.y, b.y, q)] })
            return <path d={dOf(partialPts(pts, clamp(dflt(cd.p))))} fill="none" stroke={PRI} strokeWidth="4" strokeLinecap="round" data-obj="cord" />
          })()}
          {sid != null && (() => {
            const i = slots.findIndex(s => s.id === sid)
            if (i < 0) return null
            const b = boxOf(slots[i], i), side = sideOf(slots[i]), yy = b.y + b.h / 2 + 26
            const L = { x: b.x0 + 2, anchor: 'start' }, R = { x: b.x1 - 2, anchor: 'end' }
            const pt = side === 'left' ? L : R, fa = side === 'left' ? R : L
            return <g><Lt x={pt.x} y={yy} anchor={pt.anchor} s={fs} w={800} o={dflt(soloLabels.ports, 0)}>ports</Lt><Lt x={fa.x} y={yy} anchor={fa.anchor} s={fs} w={800} o={dflt(soloLabels.fans, 0)}>fans + power</Lt></g>
          })()}
        </g>
      )}
      {children}
    </g>
  )
}

// ====================================================================================================================
// AisleView
// ====================================================================================================================
// aisleGeo(P) → { y0, y1, left, A, mid, B, right (each [x0, x1]), ac [x0, y0, x1, y1], racks [{ y0, y1, cy } × 4], ghost [[x0, x1], [x0, x1]],
//   nameY, nameX { left, middle, right } }
export function aisleGeo(P) {
  const G = P
    ? { y0: 100, y1: 470, left: [24, 110], A: [116, 200], mid: [206, 334], B: [340, 424], right: [430, 516], ac: [200, 490, 340, 530], ghost: [[24, 36], [504, 516]], nameX: { left: 82, middle: 270, right: 458 }, back: [44, 496] }
    : { y0: 110, y1: 410, left: [60, 220], A: [224, 344], mid: [348, 612], B: [616, 736], right: [740, 900], ac: [420, 432, 540, 464], ghost: [[48, 58], [902, 912]], nameX: { left: 146, middle: 480, right: 814 }, back: [74, 886] }
  const h = (G.y1 - G.y0) / 4
  return { ...G, racks: [0, 1, 2, 3].map(i => ({ y0: G.y0 + i * h, y1: G.y0 + (i + 1) * h, cy: G.y0 + (i + 0.5) * h })), nameY: (G.y0 + G.y1) / 2 }
}
// AisleView({ P, t, reduced, o, rowsO, face { A, B: 'left' | 'right' }, turnA (0..1: row A turns round), marksO, marks, ghostRows, names { left,
//   middle, right: text | { text, o, hi } } (phone: two lines), ac (0..1), acText, air { theater, cold, hot, back } + thick, hi { A, B }, frontHi, warnB,
//   children }) — the room from above. The front edge = a thick dotted door, the back edge = two fans; the words "front" (in each row's
//   first rack) and "back" (in its second) sit at their edge and follow the facing. theater = row A's exhaust into row B; cold = up the
//   middle aisle and into both rows; hot = out of the backs into the outer aisles; back = along the outer edges to the AC box.
export function AisleView({ P, t = 0, reduced, o = 1, rowsO = 1, face = {}, turnA = 0, marksO = 1, ghostRows = 0, names = {}, ac = 0, acText = 'AC', acHi = 0, air = {}, hi = {}, frontHi = 0, warnB = 0, children }) {
  if (!(o > 0.001)) return null
  const G = aisleGeo(P), fs = fsOf(P)
  const tA = clamp(turnA)
  const base = { A: face.A || 'left', B: face.B || 'left' }
  const now = { A: tA > 0.5 ? (base.A === 'left' ? 'right' : 'left') : base.A, B: base.B }
  const row = id => {
    const [x0, x1] = G[id], cx = (x0 + x1) / 2, warn = id === 'B' && warnB > 0.001
    const sq = id === 'A' && tA > 0.001 && tA < 0.999 ? Math.max(0.03, Math.abs(Math.cos(Math.PI * tA))) : 1
    const left = now[id] === 'left'
    const fx = left ? x0 : x1, bx = left ? x1 : x0, d = left ? 1 : -1
    return (
      <g key={id} opacity={rowsO} data-obj={`row ${id}`}>
        {glowR(x0, G.y0, x1 - x0, G.y1 - G.y0, dflt(hi[id], 0), 6)}
        <g transform={sq < 1 ? `translate(${cx} 0) scale(${sq.toFixed(3)} 1) translate(${-cx} 0)` : undefined}>
          {G.racks.map((r, i) => (
            <g key={i}>
              <rect x={x0} y={r.y0 + 2} width={x1 - x0} height={r.y1 - r.y0 - 4} rx="5" fill={SURF} stroke={SEC} strokeWidth="2.2" />
              {warn && <rect x={x0} y={r.y0 + 2} width={x1 - x0} height={r.y1 - r.y0 - 4} rx="5" fill="none" stroke={WARN} strokeWidth="3.4" opacity={clamp(warnB)} />}
              {frontHi > 0.001 && <rect x={P ? Math.min(fx, fx + d * 9) : Math.min(fx, fx + d * 14) - 2} y={r.y0 + 4} width={P ? 9 : 18} height={r.y1 - r.y0 - 8} rx="4" fill={WARN} opacity={0.5 * clamp(frontHi)} />}
              <line x1={fx + d * 5} y1={r.y0 + 8} x2={fx + d * 5} y2={r.y1 - 8} stroke={PRI} strokeWidth="6" strokeDasharray="6 4" />
              {[-0.2, 0.2].map(k => <circle key={k} cx={bx - d * 9} cy={r.cy + k * (r.y1 - r.y0)} r="5" fill="none" stroke={SEC} strokeWidth="2" />)}
            </g>
          ))}
        </g>
        {marksO > 0.001 && (
          <g opacity={marksO * clamp((sq - 0.6) * 2.5)}>
            <Txt x={fx + d * 14} y={G.racks[0].cy + 7} s={fs} w={800} anchor={left ? 'start' : 'end'}>front</Txt>
            <Txt x={bx - d * 20} y={G.racks[1].cy + 7} s={fs} w={800} anchor={left ? 'end' : 'start'} fill={SEC}>back</Txt>
          </g>
        )}
      </g>
    )
  }
  const name = (key, isMid) => {
    const v = names[key]
    if (!v) return null
    const nm = typeof v === 'string' ? { text: v } : v
    const lines = P ? String(nm.text).split(' ') : [nm.text]
    const y = G.nameY + (lines.length > 1 ? -5 : 7)
    return <g key={key} opacity={dflt(nm.o)}>{lines.map((l, i) => <OnPill key={i} x={G.nameX[key]} y={y + i * 24} text={l} s={fs} w={800} hi={i === 0 && !isMid ? dflt(nm.hi, 0) : dflt(nm.hi, 0)} p={dflt(nm.p)} />)}</g>
  }
  const mx = (G.mid[0] + G.mid[1]) / 2, th = dflt(air.thick, 0), s = P ? 0.85 : 1
  return (
    <g opacity={o}>
      {ghostRows > 0.001 && G.ghost.map(([a, b], i) => (
        <g key={i} opacity={ghostRows * 0.85} data-obj="ghost row">
          <path d={i ? `M ${b} ${G.y0} L ${a} ${G.y0} L ${a} ${G.y1} L ${b} ${G.y1}` : `M ${a} ${G.y0} L ${b} ${G.y0} L ${b} ${G.y1} L ${a} ${G.y1}`} fill={tint(SEC, 12)} stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />
          {G.racks.flatMap((r, j) => [-0.2, 0.2].map(k => <circle key={`${j}${k}`} cx={(a + b) / 2} cy={r.cy + k * (r.y1 - r.y0)} r="3.2" fill="none" stroke={SEC} strokeWidth="1.8" />))}
        </g>
      ))}
      {row('A')}
      {row('B')}
      {ac > 0.001 && (
        <g opacity={ac} data-obj="air conditioner">
          {glowR(G.ac[0], G.ac[1], G.ac[2] - G.ac[0], G.ac[3] - G.ac[1], acHi, 6)}
          <rect x={G.ac[0]} y={G.ac[1]} width={G.ac[2] - G.ac[0]} height={G.ac[3] - G.ac[1]} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
          <g transform={`translate(${G.ac[0] + 24} ${(G.ac[1] + G.ac[3]) / 2}) rotate(${((clock(t, reduced) * 0.4) % 1) * 360}) scale(0.72)`}><Glyph kind="fan" c={SEC} /></g>
          <Txt x={(G.ac[0] + G.ac[2]) / 2 + 14} y={(G.ac[1] + G.ac[3]) / 2 + 7} s={fs} w={800}>{acText}</Txt>
        </g>
      )}
      {air.theater > 0.001 && G.racks.map((r, i) => <AirStream key={`t${i}`} pts={[[G.A[1] + 4, r.cy], [G.B[0] - 4, r.cy]]} wavy o={air.theater} t={t + i * 0.2} since={air.theaterSince} reduced={reduced} thick={th} s={s} />)}
      {air.cold > 0.001 && (
        <g>
          <AirStream pts={[[mx, G.ac[1] - 2], [mx, G.racks[0].cy - 6]]} o={air.cold} t={t} since={air.coldSince} reduced={reduced} s={s} />
          {G.racks.map((r, i) => [[mx - 16, G.A[1] + 5], [mx + 16, G.B[0] - 5]].map(([a, b], j) => <AirStream key={`${i}${j}`} pts={[[a, r.cy], [b, r.cy]]} o={air.cold} t={t + i * 0.15} reduced={reduced} s={s} p={air.coldSince == null || air.coldSince > (G.ac[1] - r.cy) / 46 ? 1 : 0} />))}
        </g>
      )}
      {air.hot > 0.001 && G.racks.map((r, i) => [[G.A[0] - 4, G.back[0] + (P ? 10 : 18)], [G.B[1] + 4, G.back[1] - (P ? 10 : 18)]].map(([a, b], j) => <AirStream key={`h${i}${j}`} pts={[[a, r.cy], [b, r.cy]]} wavy o={air.hot} t={t + i * 0.17} since={air.hotSince} reduced={reduced} thick={th} s={s} />))}
      {air.back > 0.001 && G.back.map((x, j) => <AirStream key={`b${j}`} pts={[[x, G.racks[0].y0 + 14], [x, (G.ac[1] + G.ac[3]) / 2], [j ? G.ac[2] + 5 : G.ac[0] - 5, (G.ac[1] + G.ac[3]) / 2]]} wavy o={air.back} t={t} since={air.backSince} reduced={reduced} s={P ? 0.7 : 0.8} speed={70} />)}
      {name('left')}
      {name('middle', true)}
      {name('right')}
      {children}
    </g>
  )
}

// ====================================================================================================================
// Building
// ====================================================================================================================
// buildingGeo(P) → every coordinate of the cut-away: { x0, x1, f2 { y0, y1, band, lane }, f1 { … }, ground, riser [x0, x1], riserX, rooms
//   [8 × { x0, x1, cx }], roomY [y0, y1], plateY, plateS, idf { box, cx, label, bars [3 y], barW, tagX, tags [3 baselines] }, mdf { box, label,
//   full }, slots { demarc, core, controller, firewall, auth: { x, y, label [x, y] }, fdp { box, label } }, line [[x, y], [x, y]], long, bb,
//   light [x, y], tags { f2, f1, nts }, lengthTag }
export function buildingGeo(P) {
  if (P) {
    const rooms = [...[0, 1, 2, 3].map(i => [28 + i * 43, 71 + i * 43]), [322, 369.5], [369.5, 417], [417, 464.5], [464.5, 512]].map(([a, b]) => ({ x0: a, x1: b, cx: (a + b) / 2 }))
    const plateY = 250
    return {
      x0: 24, x1: 516, f2: { y0: 100, y1: 300, band: [100, 128], lane: 114 }, f1: { y0: 312, y1: 492, band: [312, 342], lane: 327 }, ground: 492, riser: [204, 220], riserX: 212,
      rooms, roomY: [132, 296], plateY, plateS: 0.62,
      idf: { box: [226, 134, 318, 296], cx: 272, label: [272, 158], bars: [188, 218, 248], barW: 68, barH: 20, tagX: 332, tags: [172, 198, 224] },
      mdf: { box: [32, 346, 508, 488], label: [44, 372], full: [96, 372] },
      slots: { demarc: { x: 78, y: 422, label: [78, 454] }, core: { x: 148, y: 422, label: [148, 478] }, controller: { x: 236, y: 422, label: [236, 454] }, firewall: { x: 322, y: 422, label: [322, 478] }, auth: { x: 384, y: 418, label: [390, 454] }, fdp: { box: [462, 360, 506, 384], label: [502, 406, 'end'] } },
      line: [[25, 422], [64, 422]], long: [[148, 346], [148, 327], [212, 327], [212, 114], [488, 114], [488, 241]], bb: [[238, 248], [212, 248], [212, 327], [484, 327], [484, 360]],
      light: [488, 275], tags: { f2: [28, 92, 'start'], f1: [28, 514, 'start'], nts: [516, 92, 'end'] }, gear: [[200, 430], [270, 430], [340, 430]],
    }
  }
  const rooms = [...[0, 1, 2, 3].map(i => [64 + i * 76, 140 + i * 76]), ...[0, 1, 2, 3].map(i => [504 + i * 83, 587 + i * 83])].map(([a, b]) => ({ x0: a, x1: b, cx: (a + b) / 2 }))
  return {
    x0: 60, x1: 840, f2: { y0: 92, y1: 252, band: [92, 124], lane: 108 }, f1: { y0: 264, y1: 424, band: [264, 296], lane: 280 }, ground: 424, riser: [372, 396], riserX: 384,
    rooms, roomY: [128, 248], plateY: 214, plateS: 0.8,
    idf: { box: [402, 128, 498, 248], cx: 450, label: [450, 150], bars: [176, 200, 224], barW: 72, barH: 18, tagX: 516, tags: [147, 170, 193] },
    mdf: { box: [76, 300, 620, 416], label: [92, 322], full: [148, 322] },
    slots: { demarc: { x: 112, y: 366, label: [119, 408] }, core: { x: 212, y: 366, label: [212, 408] }, controller: { x: 322, y: 366, label: [322, 408] }, firewall: { x: 426, y: 366, label: [426, 408] }, auth: { x: 535, y: 362, label: [535, 408] }, fdp: { box: [572, 312, 616, 336], label: [632, 330, 'start'] } },
    line: [[28, 366], [96, 366]], long: [[212, 300], [212, 280], [384, 280], [384, 108], [794, 108], [794, 203]], bb: [[414, 224], [384, 224], [384, 280], [594, 280], [594, 312]],
    light: [794, 237], tags: { f2: [852, 178, 'start'], f1: [852, 350, 'start'], nts: [832, 414, 'end'] }, gear: [[270, 366], [348, 366], [426, 366]],
  }
}
// the horizontal run from IDF-2 to room i's plate (four lanes in the ceiling band, the farthest room in the top one)
export function runPts(P, i) {
  const G = buildingGeo(P), left = i < 4, k = left ? i : 7 - i // 0 = the farthest room of its side
  const y = G.f2.lane + (k - 1.5) * (P ? 5 : 5.5), dx = (P ? 5 : 6) * (k + 1) // the nearest room's cable leaves nearest its side
  const sx = G.idf.cx + (left ? -1 : 1) * (P ? 5 : 6) + (left ? -1 : 1) * dx
  return [[sx, G.idf.box[1]], [sx, y], [G.rooms[i].cx, y], [G.rooms[i].cx, G.plateY - 12 * G.plateS]]
}
// Building({ P, t, reduced, o, dim (0..1 → 35%), textO, outlineHi, floors, rooms, idf, mdf, slots, line, routes, runs, bb, riser, linkLight, ntsO,
//   dark, sensor, children }) — Brightwater's headquarters cut open. Not to scale. [8 values] props also take one number for all eight.
// - floors { f2, f1: { o, hi, tag, tagO } }; riser { hi }; outlineHi = the whole outline glows.
// - rooms { o, hi, labels { i: text }, jacks, jackHi, times2 (0..1: "× 2" under every plate; desktop only, on phones the scene says "8 rooms ×
//   2 jacks" in the nts tag's place) }.
// - idf { o, p (the closet box closes round), hi, slot (the empty dashed place), slotHi, newSwitch (0..1: a dashed switch drops in from above), newTag
//   (default: with it, until gear[1] fills), label, labelO, labelP, gear [panel, switch, fiber panel], gearHi [3], gearLabels [3 × 0..1], gearTexts,
//   lights }.
// - mdf { o, hi, label, labelO, labelP, full, fullP, fullO, gearO (three anonymous racks), gearP (they slide in) }.
// - slots { demarc, core, controller, firewall, auth, fdp: { o, hi, labelO, label, ghost (0..1: the empty outline only) } }, all o 0 by default.
// - line { o, p, hi } = the provider's line to the demarc. linkLight { o, state: 'on' | 'blink' | 'off', warn } at the farthest jack.
// - routes [{ id, pts | 'long' | 'bb', p, o, hi, warnFrom (amber past that fraction), blinkWarn (0..1 dims the amber part), tick { at, text, o, x, y, anchor }, wave
//   (0..1: a wave travels it, shrinking), dash, dots (a dotted straight line), struck (a neutral ✕ on it), flow (0..1 moving dots), dir, w }].
// - runs [8 × { p, o, hi, dot (0..1: a dot from the plate to IDF-2) }].
// - bb { o, p, thick, hi, pulse (light pulses running down), pulse2 (twice as many), wait (two faint ones beside it), fiber (0..1: one line → the
//   double fiber line; default 1), dir }.
// - [P2] dark { mdf, idf } 0..1 = that room is without power (its gear at 35%, a red dot); sensor { room: 'mdf' | 'idf' | index, o, hi }.
// - chapter 3.1 (both default off): mdf.box [x0, y0, x1, y1] replaces the MDF's box (its name moves with its left edge; the slots stay); under = a node drawn on
//   the shell and behind everything else (np-3-1 HqNight's daylight and night).
export function Building({ P, t = 0, reduced, o = 1, dim = 0, textO = 1, outlineHi = 0, floors = {}, rooms = {}, idf = {}, mdf = {}, slots = {}, line = {}, routes = [], runs = [], bb = {}, riser = {}, linkLight, ntsO = 0, dark = {}, sensor, under, children }) {
  if (!(o > 0.001)) return null
  const G = buildingGeo(P), fs = fsOf(P), T = clock(t, reduced)
  const F = { f2: { tag: 'floor 2', ...floors.f2 }, f1: { tag: 'floor 1', ...floors.f1 } }
  const body = mix(1, 0.35, clamp(dim))
  const f2o = dflt(F.f2.o)
  const IB = G.idf.box, MB = mdf.box || G.mdf.box
  const mdx = MB[0] - G.mdf.box[0] // chapter 3.1: a narrower MDF box takes its name with it
  const dMdf = clamp(dflt(dark.mdf, 0)), dIdf = clamp(dflt(dark.idf, 0))
  const boxPath = (b, p) => dOf(partialPts([[(b[0] + b[2]) / 2, b[3]], [b[0], b[3]], [b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [(b[0] + b[2]) / 2, b[3]]], p))
  const gear = i => clamp(at8(idf.gear, i))
  const ghi = i => clamp(at8(idf.gearHi, i))
  const nsw = clamp(dflt(idf.newSwitch, 0))
  const gearTexts = idf.gearTexts || ['patch panel', 'access switch', 'backbone']
  const texts = []
  const label = (key, x, y, text, { anchor = 'middle', o: lo = 1, p = 1, pill, w = 800, fill, hi } = {}) => {
    if (!(lo > 0.001) || !text) return
    texts.push(pill
      ? <OnPill key={key} x={x} y={y} text={text} s={fs} w={w} anchor={anchor} o={lo} p={p} hi={hi} fill={fill} />
      : <Lt key={key} x={x} y={y} s={fs} w={w} anchor={anchor} o={lo} fill={fill}>{typ(text, p)}</Lt>)
  }
  for (const f of ['f2', 'f1']) label(`tag-${f}`, ...G.tags[f].slice(0, 2), F[f].tag, { anchor: 'start', o: dflt(F[f].tagO, 0) })
  label('nts', ...G.tags.nts.slice(0, 2), 'not to scale', { anchor: 'end', o: ntsO, w: 600, fill: SEC, pill: !P })
  if (idf.label) label('idf', ...G.idf.label, idf.label, { o: dflt(idf.labelO), p: dflt(idf.labelP) })
  if (mdf.label) label('mdf', G.mdf.label[0] + mdx, G.mdf.label[1], mdf.label, { anchor: 'start', o: dflt(mdf.labelO) * dflt(mdf.o), p: dflt(mdf.labelP) })
  if (mdf.full) label('full', G.mdf.full[0] + mdx, G.mdf.full[1], mdf.full, { anchor: 'start', o: dflt(mdf.fullO) * dflt(mdf.o), p: dflt(mdf.fullP), w: 700, fill: SEC })
  G.rooms.forEach((r, i) => { if (rooms.labels?.[i]) label(`r${i}`, r.cx, G.roomY[0] + 24, rooms.labels[i], { o: at8(rooms.o, i, 1) }) })
  if (!P) G.rooms.forEach((r, i) => label(`x2${i}`, r.cx, G.plateY + 28, '× 2', { o: at8(rooms.times2, i) * at8(rooms.o, i, 1), w: 700 }))
  const glOn = [0, 1, 2].map(i => clamp(at8(idf.gearLabels, i)))
  glOn.forEach((k, i) => label(`gl${i}`, G.idf.tagX, G.idf.tags[i], gearTexts[i], { anchor: 'start', o: k, pill: 1 }))
  const SL = { demarc: 'demarc', core: 'CoreSW', controller: 'controller', firewall: 'firewall', auth: 'AuthServer', fdp: 'fiber panel' }
  for (const [id, g] of Object.entries(G.slots)) {
    const s = slots[id]
    if (s && dflt(s.o) > 0.001) label(`s-${id}`, g.label[0], g.label[1], s.label || SL[id], { anchor: g.label[2] || 'middle', o: dflt(s.labelO) * dflt(s.o), w: 700 })
  }
  const slotEl = (id, g) => {
    const s = slots[id]
    if (!s || !(dflt(s.o) > 0.001)) return null
    const gh = clamp(dflt(s.ghost, 0)), hi = dflt(s.hi, 0), k = P ? (id === 'auth' ? 0.55 : 0.62) : 0.76
    const hb = id === 'fdp' ? null : id === 'demarc' ? [14, 16] : id === 'core' ? halfOf('switch', k) : id === 'controller' ? [38 * k, 17 * k] : id === 'firewall' ? halfOf('firewall', k * 0.9) : halfOf('server', k)
    const b = id === 'fdp' ? g.box : [g.x - hb[0], g.y - hb[1], g.x + hb[0], g.y + hb[1]]
    let el
    if (id === 'fdp') el = <g>{glowR(b[0], b[1], b[2] - b[0], b[3] - b[1], hi, 4)}<RackArt kind="fpanel" x0={b[0]} x1={b[2]} y0={b[1]} h={b[3] - b[1]} art={[b[0] + 4, b[2] - 4]} /></g>
    else if (id === 'demarc') el = <g data-obj="demarc">{glowR(b[0], b[1], 28, 32, hi, 5)}<rect x={b[0]} y={b[1]} width="28" height="32" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" /><path d={`M ${g.x - 7} ${g.y - 5} L ${g.x + 7} ${g.y - 5} L ${g.x + 7} ${g.y + 3} L ${g.x + 3} ${g.y + 3} L ${g.x + 3} ${g.y + 6} L ${g.x - 3} ${g.y + 6} L ${g.x - 3} ${g.y + 3} L ${g.x - 7} ${g.y + 3} Z`} fill={BG} stroke={SEC} strokeWidth="1.6" /></g>
    else if (id === 'controller') el = <g>{glowR(b[0], b[1], b[2] - b[0], b[3] - b[1], hi, 5)}<WlcBox x={g.x} y={g.y} s={k} t={T} reduced={reduced} /></g>
    else el = <g>{glowR(b[0], b[1], b[2] - b[0], b[3] - b[1], hi, 5)}<Dev type={id === 'core' ? 'switch' : id === 'auth' ? 'server' : 'firewall'} x={g.x} y={g.y} s={id === 'firewall' ? k * 0.9 : k} t={T} reduced={reduced} /></g>
    return (
      <g key={id} opacity={dflt(s.o)}>
        {gh > 0.001 && <rect x={b[0]} y={b[1]} width={b[2] - b[0]} height={b[3] - b[1]} rx="5" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 5" opacity={gh} />}
        {gh < 0.999 && <g opacity={1 - gh}>{el}</g>}
      </g>
    )
  }
  const offDot = (x, y, k) => (k > 0.001 ? <circle cx={x} cy={y} r="6.5" fill={FAULT} stroke={BG} strokeWidth="2" opacity={k} /> : null)
  const fp = dflt(bb.fiber)
  const bbP = clamp(dflt(bb.p))
  const bbO = dflt(bb.o, 0)
  const bbPulse = (n, k, ph) => (reduced ? [0.5] : Array.from({ length: n }, (_, i) => (T * 0.42 + i / n + ph) % 1)).map((q, i) => { const e = pointAlong(G.bb, bb.dir === -1 ? 1 - q : q); return <g key={`${ph}${i}`} opacity={k * clamp(q * 12) * clamp((1 - q) * 12)}><circle cx={e[0]} cy={e[1]} r="8" fill={PRI} opacity="0.25" /><circle cx={e[0]} cy={e[1]} r="4" fill={PRI} /></g> })
  return (
    <g opacity={o}>
      <g opacity={body} data-obj="building">
        {/* shell */}
        {outlineHi > 0.001 && <rect x={G.x0} y={G.f2.y0} width={G.x1 - G.x0} height={G.ground - G.f2.y0} fill="none" stroke={WARN} strokeWidth="13" opacity={0.3 * clamp(outlineHi)} rx="3" />}
        <rect x={G.x0} y={G.f2.y0} width={G.x1 - G.x0} height={G.ground - G.f2.y0} fill={tint(SEC, 4)} stroke="none" />
        {under}
        {['f2', 'f1'].map(f => (dflt(F[f].hi, 0) > 0.001 ? <rect key={f} x={G.x0} y={G[f].y0} width={G.x1 - G.x0} height={G[f].y1 - G[f].y0} fill={WARN} opacity={0.14 * clamp(F[f].hi)} /> : null))}
        {['f2', 'f1'].map(f => <rect key={f} x={G.x0} y={G[f].band[0]} width={G.x1 - G.x0} height={G[f].band[1] - G[f].band[0]} fill={tint(SEC, 9)} opacity={dflt(F[f].o)} />)}
        <rect x={G.x0} y={G.f2.y1} width={G.x1 - G.x0} height={G.f1.y0 - G.f2.y1} fill={tint(SEC, 34)} />
        {/* riser */}
        {glowR(G.riser[0], G.f2.y0 + 5, G.riser[1] - G.riser[0], G.f1.band[1] - G.f2.y0 - 8, dflt(riser.hi, 0), 3, WARN, 3)}
        <rect x={G.riser[0]} y={G.f2.y0} width={G.riser[1] - G.riser[0]} height={G.f1.band[1] - G.f2.y0} fill={BG} stroke={SEC} strokeWidth="1.8" strokeDasharray="5 5" />
        <rect x={G.x0} y={G.f2.y0} width={G.x1 - G.x0} height={G.ground - G.f2.y0} fill="none" stroke={PRI} strokeWidth="3" strokeLinejoin="round" />
        <line x1={P ? 24 : 40} y1={G.ground} x2={P ? 516 : 860} y2={G.ground} stroke={PRI} strokeWidth="4" strokeLinecap="round" />
        {/* rooms */}
        <g opacity={f2o}>
          {G.rooms.map((r, i) => {
            const ro = at8(rooms.o, i, 1)
            if (!(ro > 0.001)) return null
            const h = at8(rooms.hi, i), j = at8(rooms.jacks, i, 1), jh = at8(rooms.jackHi, i), q = 14.6 * G.plateS
            return (
              <g key={i} opacity={ro}>
                {h > 0.001 && <rect x={r.x0 + 2} y={G.roomY[0]} width={r.x1 - r.x0 - 4} height={G.roomY[1] - G.roomY[0]} fill={WARN} opacity={0.26 * clamp(h)} />}
                <rect x={r.x0 + 1.5} y={G.roomY[0]} width={r.x1 - r.x0 - 3} height={G.roomY[1] - G.roomY[0]} rx="2" fill="none" stroke={SEC} strokeWidth="1.8" />
                <WallJack x={r.cx - q} y={G.plateY} s={G.plateS} o={j} hi={jh} />
                <WallJack x={r.cx + q} y={G.plateY} s={G.plateS} o={j} hi={jh} />
              </g>
            )
          })}
        </g>
        {/* the MDF */}
        {dflt(mdf.o) > 0.001 && (
          <g opacity={dflt(mdf.o)}>
            {glowR(MB[0], MB[1], MB[2] - MB[0], MB[3] - MB[1], dflt(mdf.hi, 0), 5)}
            <rect x={MB[0]} y={MB[1]} width={MB[2] - MB[0]} height={MB[3] - MB[1]} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.6" />
            {dflt(mdf.gearO, 0) > 0.001 && G.gear.map(([x, y], i) => { const k = clamp(dflt(mdf.gearP) * 1.6 - i * 0.3); return <g key={i} opacity={mdf.gearO * k * (1 - 0.65 * dMdf)} transform={`translate(${x + (1 - k) * 70} ${y}) scale(${P ? 1.35 : 1.45})`} data-obj="gear"><Glyph kind="rack" c={PRI} /></g> })}
          </g>
        )}
        {/* cables under the devices */}
        {dflt(line.o, 0) > 0.001 && <g opacity={line.o}>{line.hi > 0.001 && <line x1={G.line[0][0]} y1={G.line[0][1]} x2={G.line[1][0]} y2={G.line[1][1]} stroke={WARN} strokeWidth="11" opacity={0.35 * line.hi} />}<path d={dOf(partialPts(G.line, dflt(line.p)))} stroke={PRI} strokeWidth="4" strokeLinecap="round" /></g>}
        {routes.map((r, i) => {
          const ro = dflt(r.o), rp = clamp(dflt(r.p))
          if (!(ro > 0.001) || !(rp > 0.001)) return null
          const pts = r.pts === 'long' || !r.pts ? G.long : r.pts === 'bb' ? G.bb : r.pts
          const wf = r.warnFrom ?? 2, w = r.w || 3.6, da = r.dots ? '1 9' : r.dash ? '9 7' : undefined
          const ln = (a, b, c, k, key) => <path key={key} d={dOf(slicePts(pts, a, b))} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={da} opacity={k} />
          const wv = dflt(r.wave, 0)
          return (
            <g key={r.id || i} opacity={ro}>
              {r.hi > 0.001 && <path d={dOf(partialPts(pts, rp))} fill="none" stroke={WARN} strokeWidth={w + 9} strokeLinejoin="round" opacity={0.32 * clamp(r.hi)} />}
              {ln(0, Math.min(rp, wf), PRI, 1, 'a')}
              {rp > wf && ln(wf, rp, WARN, 1 - 0.8 * clamp(dflt(r.blinkWarn, 0)), 'b')}
              {r.flow > 0.001 && [0, 1, 2, 3].map(k => { const q = reduced ? (k + 0.5) / 4 : (T * 0.35 + k / 4) % 1; const e = pointAlong(pts, r.dir === -1 ? 1 - q : q); return q <= rp ? <circle key={k} cx={e[0]} cy={e[1]} r="5" fill={PRI} opacity={r.flow} /> : null })}
              {wv > 0.001 && wv < 0.999 && (() => {
                const L = polyLen(pts), len = 96, a = Math.max(0, wv - len / L), amp = mix(13, 2.5, wv)
                const wp = Array.from({ length: 37 }, (_, k) => { const f = k / 36, q = mix(a, wv, f), c0 = pointAlong(pts, q), c1 = pointAlong(pts, Math.min(1, q + 0.004)), c2 = pointAlong(pts, Math.max(0, q - 0.004)); const l = Math.hypot(c1[0] - c2[0], c1[1] - c2[1]) || 1; const z = amp * Math.sin(f * Math.PI * 8) * Math.sin(Math.PI * f); return [c0[0] - ((c1[1] - c2[1]) / l) * z, c0[1] + ((c1[0] - c2[0]) / l) * z] })
                return <path d={dOf(wp)} fill="none" stroke={wv > wf ? WARN : PRI} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
              })()}
              {r.struck > 0.001 && (() => { const m = pointAlong(pts, dflt(r.struckAt, 0.62)); return <XBadge x={m[0]} y={m[1]} s={P ? 0.75 : 0.85} o={r.struck} tone="neutral" /> })()}
            </g>
          )
        })}
        {runs.map((r, i) => {
          if (!r || !(dflt(r.o) > 0.001) || !(dflt(r.p) > 0.001)) return null
          const pts = runPts(P, i), e = r.dot > 0.001 && r.dot < 0.999 ? pointAlong(pts, 1 - r.dot) : null
          return (
            <g key={i} opacity={dflt(r.o)}>
              {r.hi > 0.001 && <path d={dOf(pts)} fill="none" stroke={WARN} strokeWidth="8" opacity={0.3 * clamp(r.hi)} strokeLinejoin="round" />}
              <path d={dOf(partialPts(pts, clamp(dflt(r.p))))} fill="none" stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" />
              {e && <circle cx={e[0]} cy={e[1]} r="5.5" fill={PRI} stroke={BG} strokeWidth="1.5" />}
            </g>
          )
        })}
        {bbO > 0.001 && bbP > 0.001 && (
          <g opacity={bbO} data-obj="backbone">
            {bb.hi > 0.001 && <path d={dOf(partialPts(G.bb, bbP))} fill="none" stroke={WARN} strokeWidth="18" opacity={0.32 * clamp(bb.hi)} strokeLinejoin="round" />}
            <path d={dOf(partialPts(G.bb, bbP))} fill="none" stroke={PRI} strokeWidth={mix(4, 8, Math.max(fp * 0.75, clamp(dflt(bb.thick, 0)) * 1.25))} strokeLinejoin="round" />
            {fp > 0.001 && <path d={dOf(partialPts(G.bb, bbP))} fill="none" stroke={BG} strokeWidth={mix(2.4, 3.6, clamp(dflt(bb.thick, 0)))} strokeLinejoin="round" opacity={fp} />}
            {bb.wait > 0.001 && [0.36, 0.62].map(q => { const e = pointAlong(G.bb, q); return <circle key={q} cx={e[0] + (q < 0.5 ? 11 : 0)} cy={e[1] + (q < 0.5 ? 0 : 11)} r="4.5" fill="none" stroke={PRI} strokeWidth="2" opacity={0.6 * bb.wait} /> })}
            {bb.pulse > 0.001 && bbPulse(2, bb.pulse, 0)}
            {bb.pulse2 > 0.001 && bbPulse(2, bb.pulse2, 0.25)}
          </g>
        )}
        {/* IDF-2 */}
        <g opacity={f2o}>
          {dflt(idf.slot, 0) > 0.001 && <g opacity={idf.slot}>{glowR(IB[0], IB[1], IB[2] - IB[0], IB[3] - IB[1], dflt(idf.slotHi, 0), 5)}<rect x={IB[0]} y={IB[1]} width={IB[2] - IB[0]} height={IB[3] - IB[1]} rx="5" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="8 7" /></g>}
          {dflt(idf.o, 0) > 0.001 && (
            <g opacity={idf.o}>
              {glowR(IB[0], IB[1], IB[2] - IB[0], IB[3] - IB[1], dflt(idf.hi, 0), 5)}
              <rect x={IB[0]} y={IB[1]} width={IB[2] - IB[0]} height={IB[3] - IB[1]} rx="4" fill={SURF} opacity={clamp(dflt(idf.p) * 1.4)} />
              <path d={boxPath(IB, dflt(idf.p))} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
              <g opacity={1 - 0.65 * dIdf}>
                {['patch', 'switch', 'fpanel'].map((k, i) => {
                  const y = G.idf.bars[i], bx0 = G.idf.cx - G.idf.barW / 2, g = gear(i)
                  if (i === 1 && nsw > 0.001 && g < 0.999) {
                    const yy = mix(G.idf.label[1] + 14, y, nsw)
                    return <g key={k}><g opacity={(1 - g) * clamp(nsw * 3)} data-obj="new switch"><rect x={bx0} y={yy - G.idf.barH / 2} width={G.idf.barW} height={G.idf.barH} rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" strokeDasharray="6 4" /></g>{g > 0.001 && <g opacity={g}><RackArt kind={k} x0={bx0} x1={bx0 + G.idf.barW} y0={y - G.idf.barH / 2} h={G.idf.barH} art={[bx0 + 5, bx0 + G.idf.barW - 4]} hi={ghi(i)} lights={dflt(idf.lights, 0)} t={T} reduced={reduced} /></g>}</g>
                  }
                  return g > 0.001 ? <g key={k} opacity={g}><RackArt kind={k} x0={bx0} x1={bx0 + G.idf.barW} y0={y - G.idf.barH / 2} h={G.idf.barH} art={[bx0 + 5, bx0 + G.idf.barW - 4]} hi={ghi(i)} lights={i === 1 ? dflt(idf.lights, 0) * (1 - dIdf) : 0} t={T} reduced={reduced} /></g> : null
                })}
              </g>
              {offDot(IB[2] - 3, IB[1] + 3, dIdf)}
            </g>
          )}
        </g>
        {/* leaders for the gear labels */}
        {glOn.map((k, i) => (k > 0.001 ? <path key={i} d={`M ${G.idf.cx + G.idf.barW / 2 + 2} ${G.idf.bars[i]} L ${G.idf.tagX - 8} ${G.idf.tags[i] - 7}`} stroke={SEC} strokeWidth="2" opacity={k} /> : null))}
        {/* the MDF's slots */}
        <g opacity={dflt(mdf.o) * (1 - 0.65 * dMdf)}>{Object.entries(G.slots).map(([id, g]) => slotEl(id, g))}</g>
        {offDot(MB[2] - 3, MB[1] + 3, dMdf)}
        {linkLight && dflt(linkLight.o) > 0.001 && (() => {
          const [lx, ly] = G.light, st = linkLight.state || 'on', c = linkLight.warn > 0.5 ? WARN : OK
          const bl = st === 'off' ? 0 : st === 'blink' && !reduced ? (Math.floor(T * 2.6) % 2 ? 0.25 : 1) : 1
          const q = reduced ? 0.5 : (T * 0.9) % 1
          return <g opacity={dflt(linkLight.o)} data-obj="link light"><circle cx={lx} cy={ly} r="6.5" fill={SURF} stroke={SEC} strokeWidth="2" /><circle cx={lx} cy={ly} r="4.6" fill={c} opacity={bl} />{st !== 'off' && <circle cx={lx} cy={ly} r={7 + 8 * q} fill="none" stroke={c} strokeWidth="2" opacity={(1 - q) * bl} />}</g>
        })()}
        {sensor && dflt(sensor.o) > 0.001 && (() => {
          const [sx, sy] = sensor.room === 'mdf' ? [MB[2] - 24, MB[3] - 24] : sensor.room === 'idf' ? [IB[2] - 2, IB[3] - 14] : [G.rooms[sensor.room]?.cx ?? G.idf.cx, G.roomY[0] + 34]
          return <SensorGlyph x={sx} y={sy} s={0.8} o={dflt(sensor.o)} hi={dflt(sensor.hi, 0)} />
        })()}
      </g>
      {textO > 0.001 && (
        <g opacity={textO}>
          {texts}
          {nsw > 0.001 && (() => { const k = dflt(idf.newTag, nsw * (1 - gear(1))); return <OnPill x={G.idf.cx} y={G.idf.bars[2] + 9} text="new" s={fs} w={800} o={k * dflt(idf.o, 0)} stroke={PRI} /> })()}
          {routes.map((r, i) => {
            const tk = r.tick
            if (!tk || !(dflt(tk.o) * dflt(r.o) > 0.001)) return null
            const pts = r.pts === 'long' || !r.pts ? G.long : r.pts === 'bb' ? G.bb : r.pts
            const e = pointAlong(pts, tk.at)
            const vert = P && r.pts === 'long' && tk.at > 0.82
            return (
              <g key={r.id || i} opacity={dflt(tk.o) * dflt(r.o)}>
                <line x1={vert ? e[0] - 11 : e[0]} y1={vert ? e[1] : e[1] - 13} x2={vert ? e[0] + 11 : e[0]} y2={vert ? e[1] : e[1] + 13} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />
                <OnPill x={tk.x ?? (P ? e[0] - 20 : e[0])} y={tk.y ?? (P ? 160 : G.f2.y0 - 9)} text={tk.text} s={fs} w={800} anchor={tk.anchor || (P ? 'end' : 'middle')} />
              </g>
            )
          })}
        </g>
      )}
      {children}
    </g>
  )
}
