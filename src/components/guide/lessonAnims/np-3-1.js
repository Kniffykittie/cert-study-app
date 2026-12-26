'use client'
// Chapter 3.1 (organizational processes and procedures) shared drawings, used by BOTH parts. Source of truth:
// docs/video-plans/network-plus-3-1.md (v2), "Shared drawings — np-3-1.js" (one props spec each, with Part 2's [P2]
// extension points), plus docs/video-plans/network-plus-3-1b.md, "Requests to Part 1" (R7, R9). Every [P2] option is
// default-off. The scenes live in np-3-1a.js … np-3-1g.js and import these, so a callback is literally the same picture.
// Every drawing is presentational: it takes opacities / progress values (0..1) that the scene computes from its cues and
// never reads cues itself (`t` is only the clock for moving dots and blinking lights; `reduced` freezes them).
// - DocSheet (+ docGeo), DocIcon: one page of paperwork, and its 40 × 48 icon
// - Binder, BinderTracker (+ BINDER_SLOTS): the ring binder the Part 1 class fills, and its checklist
// - NightBoard (+ NIGHT_QUESTIONS, nightGeo): the storm's four questions
// - SmallNet (+ smallGeo, smallPath): the chapter tool's network in its layer 1 / 2 / 3 dress
// - HqNight: headquarters (np-2-4 Building) by night or by day · MiniHQ (+ miniGeo): the same building, two plain floors
// - Ticket (+ ticketGeo, stampGeo, StampBox, TICKET_STAGES): a job ticket with eight square stamps
// - ConfigCard: a device's settings as a small file card
// Colours: red only for a real fault the narration names; amber = this changed / a trap / a what-if / out of date; neutral
// ✕ = ruled out by design; ✓ = --success. Facts nobody has given are gray bars: write them as "▮" runs ("serial ▮▮▮▮").
// Never scale text: labels ≥ 20 desktop / ≥ 19 phone units, on an opaque pill where a line passes.
import { KIT } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { DoorGlyph } from '@/components/guide/lessonAnims/np-1-4'
import { Dev, Hull, L3Badge, Lt, StoryGlyph, halfOf, lerpPt, partialPts, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { FeatureTracker, textW } from '@/components/guide/lessonAnims/np-1-8'
import { OkDot, PersonGlyph } from '@/components/guide/lessonAnims/np-2-3e'
import { Building, OnPill, buildingGeo } from '@/components/guide/lessonAnims/np-2-4'

const { Txt, XBadge, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', OK = 'var(--success)', PURPLE = 'var(--purple-text)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)'
const LAMP = 'color-mix(in srgb, var(--warning) 32%, var(--text-primary))' // lamplight: paler than the amber of a warning
const dflt = (v, d = 1) => (v == null ? d : v)
const num = (v, d = 0) => (v == null ? d : v === true ? 1 : v === false ? 0 : v)
const at8 = (v, i, d = 0) => (v == null ? d : Array.isArray(v) ? dflt(v[i], 0) : v) // [values] or one number for all
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.03
const fsOf = P => (P ? 19 : 20)
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const clockOf = (t, reduced) => (reduced || !Number.isFinite(t) ? 0 : t)
const warned = new Set()
const logOnce = msg => { if (warned.has(msg)) return; warned.add(msg); console.warn(`np-3-1: ${msg}`) }

// "glows" / "pulses": a soft fill plus a 2-unit outline, 2–4% halo pop
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const q = clamp(k), e = pad + 0.02 * Math.min(w, 200) * q
  return (
    <g opacity={q}>
      <rect x={x - e} y={y - e} width={w + 2 * e} height={h + 2 * e} rx={rx + pad} fill={c} opacity="0.2" />
      <rect x={x - e} y={y - e} width={w + 2 * e} height={h + 2 * e} rx={rx + pad} fill="none" stroke={c} strokeWidth="2" opacity="0.85" />
    </g>
  )
}
// A label on an opaque pill (y = its BASELINE); tone warn | ok | sec; dash = a dashed outline (a slot / a what-if)
function Tag({ x, y, text, s = 19, w = 700, anchor = 'middle', o = 1, p = 1, hi = 0, tone, dash, strike = 0, mono, pad = 7, fw }) {
  if (!(o > 0.001) || !text) return null
  const W = fw || (mono ? String(text).length * s * 0.6 : boldW(text, s)) + 2 * pad
  const x0 = anchor === 'end' ? x - W + pad : anchor === 'middle' ? x - W / 2 : x - pad
  const c = tone === 'warn' ? WARN : tone === 'ok' ? OK : SEC
  const cy = y - s * 0.34, h = s + 8
  return (
    <g opacity={clamp(o)}>
      {glowR(x0, cy - h / 2, W, h, hi, 7, WARN, 3)}
      <rect x={x0} y={cy - h / 2} width={W} height={h} rx="7" fill={tone === 'warn' ? tint(WARN, 14) : SURF} stroke={c} strokeWidth="1.8" strokeDasharray={dash ? '6 5' : undefined} />
      <Txt x={anchor === 'middle' ? x0 + W / 2 : x0 + pad} y={y} s={s} w={w} anchor={anchor === 'middle' ? 'middle' : 'start'} mono={mono}>{typ(text, p)}</Txt>
      {strike > 0.001 && <line x1={x0 + 5} y1={cy} x2={mix(x0 + 5, x0 + W - 5, clamp(strike))} y2={cy} stroke={SEC} strokeWidth="2.4" />}
    </g>
  )
}
// text whose "▮" runs draw as gray bars (a fact we don't show)
function Bars({ x, y, text, s, w = 700, fill = PRI, mono, p = 1, o = 1 }) {
  const full = String(text ?? '')
  const shown = typ(full, p)
  if (!shown || !(o > 0.001)) return null
  if (!full.includes('▮')) return <Txt x={x} y={y} s={s} w={w} anchor="start" fill={fill} mono={mono} o={o}>{shown}</Txt>
  const adv = str => (mono ? str.length * s * 0.6 : textW(str, s) * 0.98)
  const out = []
  let cx = x
  shown.split(/(▮+)/).forEach((part, i) => {
    if (!part) return
    if (part[0] === '▮') { const W = part.length * 12; out.push(<rect key={i} x={cx} y={y - s * 0.68} width={W} height={s * 0.72} rx="3" fill={tint(SEC, 46)} />); cx += W + 2 } else { out.push(<Txt key={i} x={cx} y={y} s={s} w={w} anchor="start" fill={fill} mono={mono}>{part}</Txt>); cx += adv(part) }
  })
  return <g opacity={o}>{out}</g>
}

// ====================================================================================================================
// DocIcon
// ====================================================================================================================
// DocIcon({ kind, x, y (its centre), s, o, hi, c }) — 40 × 48 units: a small page with the kind's mark. Kinds: physical,
// logical, rack, cablemap, layers, inventory, ipam, sla, heatmap; [P2] ticket, config, golden, backup, runbook, calendar;
// also `blank` (an empty page) and `binder`.
export function DocIcon({ kind = 'blank', x = 0, y = 0, s = 1, o = 1, hi = 0, c = PRI }) {
  if (!(o > 0.001)) return null
  const st = { fill: 'none', stroke: c, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const lines = (ys, x0 = -12, x1 = 12) => <g {...st} strokeWidth="2">{ys.map((yy, i) => <path key={i} d={`M ${x0} ${yy} L ${x1 - (i % 2) * 5} ${yy}`} />)}</g>
  const star = (cx, cy, r) => <polygon points={Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}` }).join(' ')} fill={c} />
  let m = null
  if (kind === 'physical') m = <g {...st}><rect x="-13" y="-9" width="26" height="25" /><path d="M -2 -9 L -2 3 L -13 3 M 4 16 L 4 8 M 4 3 L 13 3" /></g>
  else if (kind === 'logical') m = <g {...st}><ellipse cx="-5" cy="-3" rx="9" ry="6.5" /><ellipse cx="5" cy="11" rx="9" ry="6.5" /><path d="M -1 3 L 1 5" /></g>
  else if (kind === 'rack') m = <g><rect x="-10" y="-11" width="20" height="29" rx="2" {...st} />{[-6, 1, 8].map(yy => <rect key={yy} x="-6.5" y={yy} width="13" height="5" rx="1" fill={c} />)}</g>
  else if (kind === 'cablemap') m = <g {...st}><rect x="-14" y="-8" width="9" height="9" rx="1.5" /><rect x="5" y="7" width="9" height="9" rx="1.5" /><path d="M -5 -3 Q 6 -4 2 4 Q -2 12 5 12" /></g>
  else if (kind === 'layers') m = <g {...st}><path d="M -13 -4 L 0 -10 L 13 -4 L 0 2 Z" /><path d="M -13 3 L 0 9 L 13 3" /><path d="M -13 10 L 0 16 L 13 10" /></g>
  else if (kind === 'inventory') m = <g {...st}><path d="M -13 -7 L 7 -7 L 14 2.5 L 7 12 L -13 12 Z" /><circle cx="8" cy="2.5" r="1.7" fill={c} stroke="none" />{[-9, -5.5, -3, 1].map((xx, i) => <path key={xx} d={`M ${xx} -2.5 L ${xx} 7.5`} strokeWidth={i % 2 ? 1.6 : 2.6} />)}</g>
  else if (kind === 'ipam') m = <g><g fill="none" stroke={c} strokeWidth="1.8">{[-12, -4, 4].flatMap(xx => [0, 8].map(yy => <rect key={`${xx}${yy}`} x={xx} y={yy} width="8" height="8" fill={xx === -4 && yy === 0 ? c : 'none'} />))}</g><path d="M -11 -13 L -11 -4 M -13 -11.5 L -11 -13 M -3 -13 A 3.4 4.5 0 1 1 -3.1 -13 M 5 -4.5 L 5.2 -4.5" {...st} /></g>
  else if (kind === 'sla') m = <g {...st}><circle cx="0" cy="-1" r="8" /><path d="M -2.5 -11.5 L 2.5 -11.5 M 0 -11.5 L 0 -9 M 0 -1 L 3.5 -5" /><path d="M -12 16 L 12 16" /></g>
  else if (kind === 'heatmap') m = <g><rect x="-13" y="-9" width="26" height="25" {...st} /><rect x="-13" y="-9" width="13" height="25" fill={c} opacity="0.45" /><path d="M 3 -9 L 3 16 M 7 -9 L 7 16 M 10.5 -9 L 10.5 16" stroke={c} strokeWidth="1.2" /></g>
  else if (kind === 'ticket') m = <g {...st}><path d="M -14 -8 L 14 -8 L 14 -1 A 3.5 3.5 0 0 0 14 6 L 14 13 L -14 13 L -14 6 A 3.5 3.5 0 0 0 -14 -1 Z" /><path d="M -7 -1 L 6 -1 M -7 6 L 2 6" strokeWidth="2" /></g>
  else if (kind === 'config') m = <g {...st}><path d="M -12 -7 L -7 -3 L -12 1" /><path d="M -3 1 L 10 1 M -12 8 L 8 8 M -12 14 L 3 14" strokeWidth="2" /></g>
  else if (kind === 'golden') m = <g>{star(0, -2, 10)}{lines([13, 17], -9, 11)}</g>
  else if (kind === 'backup') m = <g>{lines([-9, -4], -12, 11)}<g transform="translate(0 9) scale(0.62)">{[7, 0, -7].map(d => <ellipse key={d} cx="0" cy={d} rx="15" ry="5.5" fill={SURF} stroke={c} strokeWidth="3" />)}</g></g>
  else if (kind === 'runbook') m = <g {...st}>{[-7, 3, 13].map((yy, i) => <g key={yy}><circle cx="-10" cy={yy} r="2.4" fill={i < 1 ? c : 'none'} strokeWidth="1.8" /><path d={`M -3 ${yy} L ${i === 1 ? 8 : 12} ${yy}`} strokeWidth="2" /></g>)}</g>
  else if (kind === 'calendar') m = <g {...st}><rect x="-13" y="-8" width="26" height="23" rx="2" /><path d="M -13 -1 L 13 -1 M -6 -12 L -6 -5 M 6 -12 L 6 -5" /><rect x="2" y="5" width="6" height="5" fill={c} stroke="none" /></g>
  else if (kind === 'binder') m = <g {...st}><path d="M -8 -11 L -8 18" />{[-5, 3, 11].map(yy => <circle key={yy} cx="-8" cy={yy} r="2.6" fill={SURF} strokeWidth="1.8" />)}<path d="M -1 -4 L 12 -4 M -1 3 L 9 3" strokeWidth="2" /></g>
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj={`doc ${kind}`}>
      {hi > 0.001 && <rect x={-26} y={-30} width="52" height="60" rx="8" fill={WARN} opacity={0.32 * clamp(hi)} />}
      <path d="M -20 -24 L 11 -24 L 20 -15 L 20 24 L -20 24 Z" fill={SURF} stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 11 -24 L 11 -15 L 20 -15" fill="none" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
      {m}
    </g>
  )
}

// ====================================================================================================================
// DocSheet
// ====================================================================================================================
// docGeo(P, { box, rows, pitch, keyW, dense, form }) → { x0, y0, x1, y1, w, h, titleX, titleY, first, pitch, kx, vx, x1in,
//   y(i) (row i's baseline), maxRows, fits }. rows = the rows array or a count. maxRows = floor((y1 − y0 − 84) / pitch) + 1.
export function docGeo(P, { box, rows, pitch, keyW, dense = false } = {}) {
  const [x0, y0, x1, y1] = box
  const list = Array.isArray(rows) ? rows : []
  const n = Array.isArray(rows) ? rows.length : rows || 0
  const two = list.some(r => r && r.lines === 2)
  const first = y0 + (dense ? 66 : 72)
  const std = dense ? 38 : P ? (two ? 62 : 50) : two ? 62 : 42, tight = (y1 - first - 12) / Math.max(1, n - 1)
  const pt = pitch || (tight < std && tight >= std - 2 ? tight : std) // a box a hair too short closes its rows up by ≤ 2 units
  const kx = x0 + 24
  const maxRows = Math.floor((y1 - y0 - (dense ? 66 : 72) - 12) / pt) + 1
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0, titleX: x0 + 50, titleY: y0 + 31, first, pitch: pt, kx, vx: kx + (keyW ?? (P ? 150 : 190)), x1in: x1 - 24, y: i => first + i * pt, maxRows, fits: n <= maxRows }
}
// Folding finished rows: folds = one { at = 0, rows, text, p, hi } or a list, applied in order (a later one may cover an earlier one).
// → { pos [each row's slot], hide [0..1], lines [{ slot, text, o, hi }] }
function foldLayout(n, fold) {
  const list = (Array.isArray(fold) ? fold : fold ? [fold] : []).filter(f => num(f.p, 1) > 0.001 && f.rows > 0)
  let pos = Array.from({ length: Math.max(n, 1) }, (_, i) => i)
  const hide = pos.map(() => 0)
  const lines = []
  for (const f of list) {
    const p = clamp(num(f.p, 1)), a = Math.min(f.at || 0, pos.length - 1), b = Math.min(pos.length - 1, a + f.rows - 1)
    const base = pos[a], span = pos[b] - base
    pos = pos.map((q, i) => (i < a ? q : i <= b ? mix(q, base, p) : q - span * p))
    for (let i = a; i <= b; i++) hide[i] = Math.max(hide[i], clamp(p * 1.8))
    lines.forEach(l => { if (l.a >= a && l.a <= b) l.o *= 1 - clamp(p * 2) })
    lines.push({ a, text: f.text, o: clamp((p - 0.42) * 2), hi: num(f.hi) })
  }
  return { pos, hide, lines: lines.map(l => ({ ...l, slot: pos[l.a] })) }
}
// one row of a DocSheet or a Ticket; C = { P, x0, x1, kx, vx, fs, fields, who }
function sheetRow(r, key, y, ro, C) {
  const { P, x0, x1, fs, fields } = C
  const p = clamp(num(r.p, 1)), kP = clamp(num(r.kP, p))
  const two = r.lines === 2
  const kx = C.kx, vx = !r.k ? kx : two ? kx : C.vx
  const vy = two ? y + 24 : y
  const top = y - fs - 3, h = two ? 50 : fs + 12
  const rightPad = (r.ok != null ? 30 : 0) + (r.warn && num(r.warnMark, 1) ? 28 : 0)
  const vText = String(r.v ?? '')
  const vs = r.s || fs
  const vw = r.mono ? vText.length * vs * 0.6 : textW(vText, vs) * 0.92
  if (r.v && !num(r.bars) && vx + vw > x1 - 10 - rightPad) logOnce(`${C.who} (${P ? 'phone' : 'desktop'}) row "${r.k || ''} ${r.v}" is about ${Math.round(vx + vw - (x1 - 10 - rightPad))} units too wide`)
  const barW = Math.min(vText ? Math.max(60, vw) : 120, x1 - 20 - rightPad - vx)
  // a ringed word inside the value (`ring`: the word, `ringP` 0..1)
  const ri = r.ring ? vText.indexOf(r.ring) : -1
  const cw = str => (r.mono ? str.length * vs * 0.6 : textW(str, vs) * 0.98)
  return (
    <g key={key} opacity={ro}>
      {glowR(x0 + 12, top, x1 - x0 - 24, h, num(r.hi), 7, WARN, 1)}
      {num(r.warn) > 0.001 && <rect x={x0 + 5} y={top} width="6" height={h} rx="3" fill={WARN} opacity={clamp(num(r.warn))} />}
      {r.k && <Txt x={kx} y={y} s={fs} w={600} anchor="start" fill={r.kc || SEC}>{typ(r.k, fields ? 1 : kP)}</Txt>}
      {fields && !(p > 0.001) && r.v != null && <line x1={vx} y1={vy + 4} x2={x1 - 28} y2={vy + 4} stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />}
      {r.fill != null
        ? <g opacity={clamp(p * 3)}><rect x={vx} y={vy - 16} width={x1 - 28 - rightPad - vx} height="16" rx="5" fill={BG} stroke={SEC} strokeWidth="2" /><rect x={vx + 2.5} y={vy - 13.5} width={Math.max(0, (x1 - 33 - rightPad - vx) * clamp(r.fill))} height="11" rx="3" fill={r.fillWarn ? WARN : SEC} /></g>
        : num(r.bars) > 0.001
          ? <rect x={vx} y={vy - fs * 0.7} width={barW * clamp(num(r.bars)) * clamp(p * 1.2)} height={fs * 0.74} rx="3" fill={tint(SEC, 46)} />
          : p > 0.001 && <Bars x={vx} y={vy} text={r.v} s={vs} fill={r.vc || PRI} mono={r.mono} p={p} />}
      {ri >= 0 && num(r.ringP, 1) > 0.001 && <rect x={vx + cw(vText.slice(0, ri)) - 5} y={vy - vs - 1} width={cw(r.ring) + 10} height={vs + 9} rx="8" fill="none" stroke={r.ringC || PURPLE} strokeWidth="2.6" opacity={clamp(num(r.ringP, 1))} />}
      {num(r.strike) > 0.001 && <line x1={vx - 3} y1={vy - fs * 0.34} x2={mix(vx - 3, vx + vw + 3, clamp(num(r.strike)))} y2={vy - fs * 0.34} stroke={SEC} strokeWidth="2.6" />}
      {num(r.ok) > 0.001 && <OkDot x={x1 - 26} y={vy - fs * 0.34} r={11} o={num(r.ok)} />}
      {num(r.warn) > 0.001 && num(r.warnMark, 1) > 0.001 && (
        <g opacity={clamp(num(r.warn))} transform={`translate(${x1 - 26 - (r.ok ? 28 : 0)} ${vy - fs * 0.34})`}>
          <circle r="12.5" fill={tint(WARN, 16)} stroke={WARN} strokeWidth="2" />
          <Txt x={0} y={7} s={19} w={900}>?</Txt>
        </g>
      )}
    </g>
  )
}

// DocSheet({ P, o, box, kind, title, titleP, sub, subP, rows, pitch, keyW, dense, focus, window, tab, hi, dogeared, stack,
//   dim, feature, featureP, fold, fields, signed, parties, tiles, children })
// - rows [{ k, v, p (0..1 types label and value), kP (the label on its own progress), o, hi, warn (amber bar at the left +
//   amber "?" at the right), warnMark (0 hides that "?"), strike, ok (✓ at the right end), bars (0..1: the value is gray
//   bars), lines: 1 | 2 (2 = the value under its label), mono, fill (0..1: a level bar in the value's place), fillWarn, vc
//   (value colour), kc }]. A row without k starts at the left edge in one column.
// - focus (row index; phones only): the others at 45%. window: 4 (phones): only the last four typed rows show, older ones
//   scroll up under the header.
// - fold { rows: n, at = 0, text, p, hi } or a list of them: rows at … at + n − 1 collapse into ONE line `text`; a later
//   fold may cover an earlier one.
// - ring / ringP / ringC on a row: a ring round one word of its value.
// - feature: cablemap | inventory | ipam | sla | sheet (one mark seen at a glance); featureP draws it.
// - signed { text, p }: [P2] a signature line at the foot. fields: [P2] true = blank dashed lines until a value types.
// - stack 0..2 draws pages behind it, 6 units up and right each (the only thing outside the box).
export function DocSheet({ P, o = 1, box, kind = 'blank', title, titleP = 1, sub, subP = 1, rows = [], pitch, keyW, dense = false, focus, window: win, tab, hi = 0, dogeared = 0, stack = 0, dim = 0, feature, featureP = 1, fold, fields = false, signed, parties, tiles, children }) {
  if (!(o > 0.001) || !box) return null
  const G = docGeo(P, { box, rows, pitch: pitch || (signed && dense ? 34 : undefined), keyW, dense })
  const { x0, y0, x1, y1, w: W, h: H } = G
  const fs = fsOf(P)
  const F = foldLayout(rows.length, fold)
  const typed = r => clamp(Math.max(num(r?.p, 1), num(r?.kP, 0)))
  const used = rows.reduce((a, r, i) => (typed(r) > 0.001 ? Math.max(a, F.pos[i] + typed(r)) : a), 0)
  const shift = P && win ? Math.max(0, used - win) : 0
  const cap = P && win ? Math.min(win, G.maxRows) : G.maxRows
  if (used - shift > cap + 0.01) logOnce(`DocSheet "${title || kind}" (${P ? 'phone' : 'desktop'}) shows ${Math.ceil(used - shift)} rows, its box holds ${cap}`)
  const cf = 22 + 10 * clamp(num(dogeared))
  const page = (dx, dy) => `M ${x0 + dx + 8} ${y0 + dy} L ${x1 + dx - cf} ${y0 + dy} L ${x1 + dx} ${y0 + dy + cf} L ${x1 + dx} ${y1 + dy - 8} Q ${x1 + dx} ${y1 + dy} ${x1 + dx - 8} ${y1 + dy} L ${x0 + dx + 8} ${y1 + dy} Q ${x0 + dx} ${y1 + dy} ${x0 + dx} ${y1 + dy - 8} L ${x0 + dx} ${y0 + dy + 8} Q ${x0 + dx} ${y0 + dy} ${x0 + dx + 8} ${y0 + dy} Z`
  const fp = clamp(featureP)
  const inset = feature === 'cablemap' ? 12 : 0
  const row = (r, i) => {
    if (!r) return null
    const p = clamp(num(r.p, 1)), kP = clamp(num(r.kP, p))
    if (!(p > 0.001) && !(kP > 0.001) && !fields) return null
    const sl = F.pos[i] - shift
    const ro = clamp(num(r.o, 1)) * (P && focus != null && focus !== i ? 0.45 : 1) * (1 - F.hide[i]) * (shift > 0 ? clamp(1 + sl * 3.4) : 1)
    return ro > 0.001 ? sheetRow(r, i, G.first + sl * G.pitch, ro, { P, x0, x1, kx: G.kx + inset, vx: G.vx, fs, fields, who: `DocSheet "${title || kind}"` }) : null
  }
  return (
    <g opacity={clamp(o)} data-obj="doc">
      <g opacity={mix(1, 0.35, clamp(num(dim)))}>
        {[2, 1].map(k => (stack > k - 1 ? <path key={k} d={page(6 * k, -6 * k)} fill={SURF} stroke={SEC} strokeWidth="1.8" opacity={clamp(stack - (k - 1))} /> : null))}
        {glowR(x0, y0, W, H, num(hi), 8, WARN, 4)}
        <path d={page(0, 0)} fill={SURF} stroke={PRI} strokeWidth="2" strokeLinejoin="round" />
        <path d={`M ${x0} ${y0 + 8} Q ${x0} ${y0} ${x0 + 8} ${y0} L ${x1 - cf} ${y0} L ${x1 - cf} ${y0 + cf} L ${x1} ${y0 + cf} L ${x1} ${y0 + 42} L ${x0} ${y0 + 42} Z`} fill={tint(SEC, 13)} stroke="none" />
        <path d={`M ${x1 - cf} ${y0} L ${x1 - cf} ${y0 + cf} L ${x1} ${y0 + cf} Z`} fill={tint(SEC, 30)} stroke={PRI} strokeWidth="1.8" strokeLinejoin="round" />
        <path d={page(0, 0)} fill="none" stroke={PRI} strokeWidth="2" strokeLinejoin="round" />
        <line x1={x0} y1={y0 + 42} x2={x1} y2={y0 + 42} stroke={PRI} strokeWidth="1.6" opacity="0.6" />
        <DocIcon kind={kind} x={x0 + 27} y={y0 + 21} s={0.7} />
        {title && <Txt x={G.titleX} y={G.titleY - (P ? 2 : 1)} s={P ? 20 : 22} w={800} anchor="start">{typ(title, titleP)}</Txt>}
        {sub && <Txt x={x1 - cf - 8} y={G.titleY - 2} s={19} w={600} anchor="end" fill={SEC} o={clamp(subP * 3)}>{typ(sub, subP)}</Txt>}
        {tab && <Tag x={x1 - cf - 10} y={y0 + 28} text={tab} anchor="end" />}
        {/* one mark per kind of page */}
        {feature === 'cablemap' && fp > 0.001 && (() => {
          const a = y0 + 56, b = mix(a, y1 - 14, fp)
          return <g data-obj="cable mark"><path d={`M ${x0 + 17} ${a} L ${x0 + 17} ${b}`} stroke={PRI} strokeWidth="4" strokeLinecap="round" /><rect x={x0 + 11} y={a - 7} width="12" height="12" rx="2" fill={SURF} stroke={PRI} strokeWidth="2" />{fp > 0.98 && <rect x={x0 + 11} y={y1 - 21} width="12" height="12" rx="2" fill={SURF} stroke={PRI} strokeWidth="2" />}</g>
        })()}
        {feature === 'inventory' && fp > 0.001 && (
          <g opacity={fp} data-obj="barcode">
            <rect x={x1 - cf - 92} y={y0 + 8} width="78" height="27" rx="3" fill={PRI} />
            {[4, 8, 14, 17, 23, 28, 31, 38, 42, 47, 53, 57, 60, 67, 71].map((dx, i) => <rect key={dx} x={x1 - cf - 92 + dx} y={y0 + 12} width={i % 3 ? 2 : 3.4} height="19" fill={BG} />)}
          </g>
        )}
        {feature === 'ipam' && fp > 0.001 && (() => {
          const n = 16, w = (W - 40) / n
          return <g opacity={fp} data-obj="tile strip">{Array.from({ length: n }, (_, i) => <rect key={i} x={x0 + 20 + i * w + 2} y={y1 - 30} width={w - 4} height="18" rx="3" fill={at8(tiles, i) > 0.001 ? tint(SEC, 20 + 40 * at8(tiles, i)) : 'none'} stroke={SEC} strokeWidth="1.6" />)}</g>
        })()}
        {feature === 'sla' && fp > 0.001 && [[x0 + 30, 0], [x1 - 160, 1]].map(([sx, i]) => (
          <g key={i} data-obj="signature">
            <path d={`M ${sx} ${y1 - 5} L ${sx + 130} ${y1 - 5}`} stroke={SEC} strokeWidth="1.6" />
            <path d={i ? `M ${sx + 12} ${y1 - 9} q 6 -7 11 -1 q 5 4 9 -3 q 6 -4 10 2 q 8 4 14 -2 l 16 1` : `M ${sx + 12} ${y1 - 9} q 4 -7 10 -3 q 2 5 9 0 q 9 -6 12 1 q 5 4 12 -1 q 8 -2 14 2`} fill="none" stroke={PURPLE} strokeWidth="2.2" strokeLinecap="round" pathLength="1" strokeDasharray={`${clamp(fp * 2 - i)} 1`} />
            {parties?.[i] && <Txt x={sx + 65} y={y1 - 26} s={19} w={600} fill={SEC}>{parties[i]}</Txt>}
          </g>
        ))}
        {feature === 'sheet' && fp > 0.001 && (
          <g opacity={0.55 * fp} stroke={SEC} strokeWidth="1.4" data-obj="grid lines">
            {Array.from({ length: Math.max(0, Math.floor((y1 - y0 - 50) / G.pitch)) }, (_, i) => G.first + 12 + i * G.pitch).filter(yy => yy < y1 - 6).map(yy => <line key={yy} x1={x0} y1={yy} x2={x1} y2={yy} />)}
            <line x1={G.vx - 12} y1={y0 + 42} x2={G.vx - 12} y2={y1} />
          </g>
        )}
        {rows.map(row)}
        {F.lines.map((l, j) => { const y = G.first + (l.slot - shift) * G.pitch; return l.o > 0.001 ? <g key={`f${j}`} opacity={l.o * (P && focus != null ? 0.45 : 1) * (shift > 0 ? clamp(1 + (l.slot - shift) * 3.4) : 1)}>{glowR(x0 + 12, y - fs - 3, W - 24, fs + 12, l.hi, 7, WARN, 1)}<Txt x={G.kx + inset} y={y} s={fs} w={700} anchor="start" fill={SEC}>{l.text}</Txt></g> : null })}
        {signed && num(signed.p, 1) > 0.001 && (
          <g data-obj="signature line">
            <line x1={x0 + 24} y1={y1 - 11} x2={x1 - 24} y2={y1 - 11} stroke={SEC} strokeWidth="1.6" />
            <Txt x={x0 + 28} y={y1 - 17} s={fs} w={700} anchor="start" fill={PURPLE}>{typ(signed.text, num(signed.p, 1))}</Txt>
          </g>
        )}
        {children}
      </g>
    </g>
  )
}

// ====================================================================================================================
// Binder, BinderTracker
// ====================================================================================================================
export const BINDER_SLOTS = ['Four diagrams', 'Diagrams by layer', 'Asset inventory', 'IP addresses', 'Service levels', 'Wi-Fi survey']
export const BINDER_KINDS = ['physical', 'layers', 'inventory', 'ipam', 'sla', 'heatmap']
// BinderTracker({ P, fill, teaching, pPillO, laneO, pulse, slots, noun, current, o }) — np-1-8 FeatureTracker with this chapter's
// settings. Part 2 passes its own slots (5) and noun ('topics').
export function BinderTracker({ P, fill = [], teaching, pPillO = 0, laneO = 1, pulse = [], slots = BINDER_SLOTS, noun = 'pages', current, o = 1 }) {
  return <FeatureTracker P={P} n={slots.length} slots={slots} fill={fill} noun={noun} teaching={teaching} current={current} pillK={0.58} swap="seq" layout="line" pLayout="dots" pPill="lane" pPillO={pPillO} laneO={laneO} pulse={pulse} o={o} />
}
// Binder({ P, x, y (its centre), form: 'closed' | 'open' | 'lane', w, h, pages [6 × { kind, p (0 = a dashed tab, 1 = drawn),
//   o, hi, out (0..1: it slides up out of the binder) }], label, labelO, hi, o, open (0..1, `open` form: the covers unfold) })
// closed: w × h 60 × 70 by default (pass 120 × 140 for the big one). open 360 × 220. lane 420 × 72 / phone 484 × 96; the lane
// tabs' places: laneTab(P, x, y, i) → [x0, y0, x1, y1]. `h` 130 with w 216 = the final's small open one on phones.
export const laneTab = (P, x, y, i) => { const W = P ? 484 : 420, H = P ? 96 : 72, tw = P ? 76 : 68, gap = (W - 6 * tw) / 7; const a = x - W / 2 + gap + i * (tw + gap); return [a, y - H / 2 + 6, a + tw, y + H / 2 - 6] }
export function Binder({ P, x, y, form = 'closed', w, h, pages = [], label, labelO = 1, hi = 0, o = 1, open = 1 }) {
  if (!(o > 0.001)) return null
  const pg = Array.from({ length: 6 }, (_, i) => ({ kind: BINDER_KINDS[i], p: 0, o: 1, ...pages[i] }))
  const cover = `color-mix(in srgb, var(--accent-purple) 26%, var(--surface))`
  if (form === 'lane') {
    const W = P ? 484 : 420, H = P ? 96 : 72
    return (
      <g opacity={o} data-obj="binder">
        {glowR(x - W / 2, y - H / 2, W, H, hi, 10)}
        <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx="10" fill={cover} stroke={PRI} strokeWidth="2.4" />
        {pg.map((g, i) => {
          const [a, b, c, d] = laneTab(P, x, y, i), p = clamp(num(g.p)), up = clamp(num(g.out)) * (P ? 26 : 22)
          return (
            <g key={i} opacity={num(g.o, 1)} transform={up ? `translate(0 ${-up})` : undefined}>
              {glowR(a, b, c - a, d - b, num(g.hi), 5, WARN, 2)}
              <rect x={a} y={b} width={c - a} height={d - b} rx="5" fill={p > 0.001 ? SURF : 'none'} stroke={p > 0.5 ? PRI : SEC} strokeWidth="1.8" strokeDasharray={p > 0.5 ? undefined : '5 5'} />
              <DocIcon kind={g.kind} x={(a + c) / 2} y={(b + d) / 2} s={P ? 1.15 : 0.95} o={p} />
            </g>
          )
        })}
        {label && <Tag x={x} y={y - H / 2 - 8} text={label} o={labelO} s={fsOf(P)} />}
      </g>
    )
  }
  if (form === 'open') {
    const W = w || 360, H = h || 220, k = mix(0.12, 1, clamp(open))
    const x0 = x - (W / 2) * k, x1 = x + (W / 2) * k, y0 = y - H / 2, y1 = y + H / 2
    const cw = (W / 2) * k, m = Math.min(1, H / 220)
    return (
      <g opacity={o} data-obj="binder">
        {glowR(x0, y0, x1 - x0, H, hi, 10)}
        <rect x={x0} y={y0} width={x1 - x0} height={H} rx="10" fill={cover} stroke={PRI} strokeWidth="2.6" />
        {[-1, 1].map(d => <rect key={d} x={d < 0 ? x0 + 10 : x + 9} y={y0 + 10} width={Math.max(0, cw - 19)} height={H - 20} rx="4" fill={SURF} stroke={SEC} strokeWidth="1.8" />)}
        {[-0.3, 0, 0.3].map(q => <ellipse key={q} cx={x} cy={y + q * H} rx={11 * m + 3} ry={6 * m + 1} fill="none" stroke={PRI} strokeWidth="2.6" />)}
        <g opacity={clamp(open * 2 - 1)}>
          {pg.map((g, i) => {
            const col = i % 3, side = i < 3 ? -1 : 1, p = clamp(num(g.p)), cell = (cw - 24) / 3
            const cx = (side < 0 ? x0 + 12 : x + 12) + cell * (col + 0.5), cy = y - (num(g.out) || 0) * 40
            const tw = cell - 6, th = Math.min(H - 40, tw * 1.7)
            return (
              <g key={i} opacity={num(g.o, 1)}>
                {glowR(cx - tw / 2, cy - th / 2, tw, th, num(g.hi), 4, WARN, 2)}
                <rect x={cx - tw / 2} y={cy - th / 2} width={tw} height={th} rx="4" fill={p > 0.001 ? SURF : 'none'} stroke={SEC} strokeWidth="1.8" strokeDasharray={p > 0.5 ? undefined : '5 5'} opacity={1 - p} />
                <DocIcon kind={g.kind} x={cx} y={cy} s={Math.min(tw / 42, th / 50)} o={p} />
              </g>
            )
          })}
        </g>
        {label && <Tag x={x} y={y0 - 8} text={label} o={labelO} s={fsOf(P)} />}
      </g>
    )
  }
  const W = w || 60, H = h || 70, x0 = x - W / 2, y0 = y - H / 2
  return (
    <g opacity={o} data-obj="binder">
      {glowR(x0, y0, W, H, hi, 7)}
      {Array.from({ length: 6 }, (_, i) => { const th = (H - 14) / 6; return <rect key={i} x={x0 + W - 9} y={y0 + 7 + i * th} width="9" height={th - 2} rx="2" fill={num(pg[i].p) > 0.5 ? PRI : SURF} stroke={PRI} strokeWidth="1.4" opacity={num(pg[i].o, 1)} /> })}
      <rect x={x0} y={y0} width={W - 6} height={H} rx="6" fill={cover} stroke={PRI} strokeWidth="2.4" />
      <line x1={x0 + W * 0.2} y1={y0} x2={x0 + W * 0.2} y2={y0 + H} stroke={PRI} strokeWidth="1.8" />
      <rect x={x0 + W * 0.34} y={y0 + H * 0.2} width={W * 0.4} height={H * 0.24} rx="2.5" fill={SURF} stroke={PRI} strokeWidth="1.6" />
      <path d={`M ${x0 + W * 0.42} ${y0 + H * 0.29} L ${x0 + W * 0.66} ${y0 + H * 0.29} M ${x0 + W * 0.42} ${y0 + H * 0.36} L ${x0 + W * 0.58} ${y0 + H * 0.36}`} stroke={PRI} strokeWidth="1.8" strokeLinecap="round" />
      {label && <Tag x={x} y={y0 + H + 24} text={label} o={labelO} s={fsOf(P)} />}
    </g>
  )
}

// ====================================================================================================================
// NightBoard
// ====================================================================================================================
export const NIGHT_QUESTIONS = ['Which closet?', 'What settings?', 'Who replaces it?', 'What changed?']
// nightGeo(P, form, { at, y, h }) → [4 × box]. row: desktop y 446; stack: phone y 512 / 578 (y and h override: families uses
// y [530, 592], h 52); single: every index gives the same place.
export function nightGeo(P, form = 'row', { at, y, h } = {}) {
  const W = P ? 238 : 212, H = h || 56
  return [0, 1, 2, 3].map(i => {
    if (form === 'single') { const [a, b] = at || (P ? [151, 552] : [374, 446]); return [a, b, a + W, b + H] }
    if (P) { const ys = Array.isArray(y) ? y : [y ?? 512, (y ?? 512) + H + 10]; const a = i % 2 ? 274 : 28, b = ys[i > 1 ? 1 : 0]; return [a, b, a + W, b + H] }
    const a = 36 + 224 * i, b = Array.isArray(y) ? y[0] : y ?? 446
    return [a, b, a + W, b + H]
  })
}
// NightBoard({ P, o, form: 'row' | 'stack' | 'single', at [x0, y0], y, h, cards [4 × { p, hi, ans, ansP, ok, next (0..1: the
//   answer line reads "next class"), warn, dim, qP }], nums [{ card (0..3), to [x, y], p }] }). The four texts never change.
// In `single` only cards with p > 0 draw, all in the same place. nums: that card's number circle travels to `to`.
export function NightBoard({ P, o = 1, form, at, y, h, cards = [], nums = [] }) {
  if (!(o > 0.001)) return null
  const F = form || (P ? 'stack' : 'row')
  const G = nightGeo(P, F, { at, y, h })
  const r = 14
  const numAt = b => [b[0] + 21, (b[1] + b[3]) / 2]
  const circle = (i, [cx, cy], key, hi = 0) => (
    <g key={key} data-obj="number">
      {hi > 0.001 && <circle cx={cx} cy={cy} r={r + 6} fill={WARN} opacity={0.4 * hi} />}
      <circle cx={cx} cy={cy} r={r} fill={tint(PURPLE, 20)} stroke={PURPLE} strokeWidth="2.2" />
      <Txt x={cx} y={cy + 7} s={19} w={900}>{String(i + 1)}</Txt>
    </g>
  )
  return (
    <g opacity={o} data-obj="night board">
      {G.map((b, i) => {
        const c = cards[i]
        const p = clamp(num(c?.p))
        if (!(p > 0.001)) return null
        const nm = nums.find(n => n.card === i)
        const np = nm ? clamp(num(nm.p, 1)) : 0
        const H = b[3] - b[1]
        const ansT = num(c.next) > 0.001 ? 'next class' : c.ans
        const aP = num(c.next) > 0.001 ? clamp(num(c.next)) : clamp(num(c.ansP, c.ans ? 1 : 0))
        const has = !!ansT && aP > 0.001
        const dy = (1 - p) * 10
        return (
          <g key={i} opacity={p * mix(1, 0.4, clamp(num(c.dim)))} transform={dy ? `translate(0 ${dy.toFixed(2)})` : undefined}>
            {glowR(b[0], b[1], b[2] - b[0], H, num(c.hi), 10, WARN, 3)}
            <rect x={b[0]} y={b[1]} width={b[2] - b[0]} height={H} rx="10" fill={SURF} stroke={num(c.warn) > 0.5 ? WARN : PRI} strokeWidth="2" />
            {np < 0.02 ? circle(i, numAt(b), 'n') : <circle cx={numAt(b)[0]} cy={numAt(b)[1]} r={r} fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="4 4" />}
            <Txt x={b[0] + 42} y={b[1] + (has ? H / 2 - 5 : H / 2 + 7)} s={fsOf(P)} w={800} anchor="start">{typ(NIGHT_QUESTIONS[i], num(c.qP, 1))}</Txt>
            {has && <Txt x={b[0] + 42} y={b[1] + H / 2 + 19} s={19} w={700} anchor="start" fill={SEC}>{typ(ansT, aP)}</Txt>}
            {num(c.ok) > 0.001 && <OkDot x={b[2] - 8} y={b[1] + 1} r={10} o={num(c.ok)} />}
          </g>
        )
      })}
      {nums.map((n, k) => {
        const p = clamp(num(n.p, 1))
        if (!(p >= 0.02)) return null
        const a = numAt(G[n.card]), e = p * p * (3 - 2 * p)
        const q = lerpPt(a, n.to, e)
        return circle(n.card, [q[0], q[1] - 26 * Math.sin(Math.PI * e)], `m${k}`, num(n.hi))
      })}
    </g>
  )
}

// ====================================================================================================================
// SmallNet
// ====================================================================================================================
// smallGeo(P, geo) → { geo, P, nodes: { CoreSW, IDF2SW, StaffPC2, ExamPC2, Floor2PC, Printer2: { type, x, y, s, half, name [x, y] } },
//   links: { up, staff, exam, floor, printer: { a, b } (node ids) }, up [x0, y0, x1, y1] (the trunk between the icons), upLabel [x, y],
//   chips { x, y, w, h, gap } (their row's centre), portAt { core, idf, staff, exam, floor, printer }, media { … [x, y, anchor] },
//   vlan { … }, hulls [2 boxes], subnet [2 × [x, y]], gw [2 × [x, y]], hullLink [2 × [[x, y], [x, y]]], hole, holeText, host, door, queue,
//   past, coreChip }. geo: full | l3 | flat | trio | pane. In `flat`, `l3` holds the mini layer 3 places.
const SW = 'switch'
export function smallGeo(P, geo = 'full') {
  const swS = 0.55, pcS = geo === 'flat' ? 0.72 : 0.85
  const mk = (type, x, y, nm, s) => { const k = s || (type === SW ? swS : pcS); return { type, x, y, s: k, half: type === 'printer' ? [24, 24] : halfOf(type, k), name: nm } }
  const up = (x, y, s) => mk(SW, x, y, [x, y - 42 + (geo === 'flat' ? 4 : 0)], s)
  const dn = (type, x, y) => mk(type, x, y, [x, y + 44 - (geo === 'flat' ? 2 : 0)])
  const base = { geo, P, links: { up: ['CoreSW', 'IDF2SW'], staff: ['CoreSW', 'StaffPC2'], exam: ['CoreSW', 'ExamPC2'], floor: ['IDF2SW', 'Floor2PC'], printer: ['IDF2SW', 'Printer2'] } }
  if (geo === 'l3') {
    return P
      ? { ...base, nodes: { CoreSW: up(270, 180), IDF2SW: up(430, 190), StaffPC2: dn('pc', 96, 390), Floor2PC: dn('pc', 232, 390), ExamPC2: dn('pc', 426, 390) },
        hulls: [[28, 310, 320, 446], [340, 310, 512, 446]], subnet: [[160, 300], [426, 300]], gw: [[218, 262], [384, 262]], hullLink: [[[270, 191], [284, 310]], [[270, 191], [354, 310]]], hole: [430, 190], holeText: [430, 236], host: [164, 342] }
      : { ...base, nodes: { CoreSW: up(480, 200, 0.65), IDF2SW: up(740, 210, 0.65), StaffPC2: dn('pc', 180, 370), Floor2PC: dn('pc', 320, 370), ExamPC2: dn('pc', 730, 370) },
        hulls: [[90, 300, 410, 440], [570, 300, 890, 440]], subnet: [[230, 290], [750, 290]], gw: [[366, 252], [594, 252]], hullLink: [[[480, 213], [324, 300]], [[480, 213], [636, 300]]], hole: [740, 210], holeText: [740, 262], host: [250, 330] }
  }
  if (geo === 'flat') {
    return P
      ? { ...base, nodes: { CoreSW: up(150, 128), IDF2SW: up(410, 128), StaffPC2: dn('pc', 80, 214), ExamPC2: dn('pc', 220, 214), Floor2PC: dn('pc', 410, 214) }, upLabel: [280, 160], up: [180, 128, 380, 128],
        portAt: { core: [222, 135], idf: [338, 135] }, media: { staff: [80, 187, 'middle'], exam: [208, 187, 'middle'], floor: [410, 187, 'middle'] }, vlan: { staff: [80, 187], exam: [220, 187], floor: [410, 187] },
        l3: { nodes: { CoreSW: [280, 124], Floor2PC: [220, 214], ExamPC2: [420, 214] }, hulls: [[28, 186, 278, 266], [352, 186, 488, 266]], gw: [[206, 170], [372, 170]], hullLink: [[[280, 135], [252, 186]], [[280, 135], [362, 186]]] } }
      : { ...base, nodes: { CoreSW: up(140, 150), IDF2SW: up(370, 150), StaffPC2: dn('pc', 90, 252), ExamPC2: dn('pc', 210, 252), Floor2PC: dn('pc', 370, 252) }, upLabel: [255, 182], up: [170, 150, 340, 150],
        portAt: { core: [213, 157], idf: [298, 157] }, media: { staff: [90, 217, 'middle'], exam: [210, 217, 'middle'], floor: [370, 217, 'middle'] }, vlan: { staff: [90, 217], exam: [210, 217], floor: [370, 217] },
        l3: { nodes: { CoreSW: [255, 146], Floor2PC: [210, 252], ExamPC2: [370, 252] }, hulls: [[40, 222, 268, 304], [308, 222, 432, 304]], gw: [[190, 200], [322, 200]], hullLink: [[[255, 157], [236, 222]], [[255, 157], [330, 222]]] } }
  }
  if (geo === 'pane') {
    return P
      ? { ...base, nodes: { CoreSW: mk(SW, 80, 550, [80, 596], 0.52), IDF2SW: mk(SW, 300, 550, [300, 596], 0.52), Floor2PC: mk('pc', 460, 550, [460, 596]), Printer2: mk('printer', 460, 550, [460, 596]) },
        upLabel: [190, 580], up: [110, 550, 270, 550], chips: { x: 190, y: 516, w: 42, h: 28, gap: 7 }, portAt: {}, media: {}, vlan: {}, door: { x: 190, y: 550, w: 14, h: 44 }, coreChip: [80, 516] }
      : { ...base, nodes: { CoreSW: mk(SW, 680, 230, [680, 188], 0.52), IDF2SW: mk(SW, 850, 230, [850, 188], 0.52), Floor2PC: mk('pc', 850, 375, [850, 424]), Printer2: mk('printer', 680, 375, [680, 424]) },
        upLabel: [765, 218], up: [710, 230, 820, 230], bend: { printer: [[836, 240], [836, 318], [680, 318], [680, 351]] }, chips: { x: 760, y: 276, w: 36, h: 28, gap: 6 }, portAt: {}, media: {}, vlan: {}, door: { x: 765, y: 230, w: 16, h: 50 }, coreChip: [680, 276] }
  }
  const trio = geo === 'trio'
  return P
    ? { ...base, nodes: { CoreSW: up(150, 190), IDF2SW: up(410, 190), StaffPC2: dn('pc', 80, 390), ExamPC2: dn('pc', 220, 390), Floor2PC: dn('pc', trio ? 330 : 410, 390), Printer2: dn('printer', 460, 390) },
      upLabel: [280, 226], up: [180, 190, 380, 190], chips: { x: 280, y: 253, w: 43, h: 28, gap: 9 }, portAt: { core: [222, 197], idf: [336, 197], floor: trio ? [370, 290] : [410, 242], printer: [456, 300] },
      media: { floor: [396, 300, 'end'] }, vlan: { staff: [108, 300], exam: [205, 338], floor: [410, 300] }, phone: [490, 390],
      door: { x: 280, y: 189, w: 16, h: 54 }, queue: { x: 233, y: 190, dy: -36, w: 34, h: 28 }, past: { x0: 296, y0: 144, w: 31, h: 28, gap: 4, cols: 2 }, coreChip: [82, 190], root: [28, 197] }
    : { ...base, nodes: { CoreSW: up(330, 210, trio ? 0.55 : 0.65), IDF2SW: up(680, 210, trio ? 0.55 : 0.65), StaffPC2: dn('pc', 220, 370), ExamPC2: dn('pc', 440, 370), Floor2PC: dn('pc', 680, 370), Printer2: dn('printer', 840, 370) },
      upLabel: [505, 246], up: [360, 210, 650, 210], chips: { x: 505, y: 273, w: 38, h: 30, gap: 8 }, portAt: { core: [407, 217], idf: [603, 217], staff: [280, 259], exam: [376, 259], floor: [680, 259], printer: [772, 291] },
      media: { staff: [246, 300, 'middle'], exam: [414, 300, 'middle'], floor: [680, 300, 'middle'] }, vlan: { staff: [246, 320], exam: [414, 320], floor: [680, 320] }, phone: [790, 370],
      door: { x: 505, y: 210, w: 18, h: 60 }, queue: { x: 474, y: 210, dx: -44, w: 36, h: 28 }, past: { x0: 522, y0: 196, w: 29, h: 28, gap: 3.4, cols: 4 }, coreChip: [262, 210], root: [268, 217] }
}
// smallPath(G, ids) → the polyline through those nodes' centres (for a dot that travels the net)
export const smallPath = (G, ids) => ids.map(id => (Array.isArray(id) ? id : [G.nodes[id].x, G.nodes[id].y]))

// SmallNet({ P, t, reduced, o, geo = 'full', k1, k2, k3, nodes, links, uplink, ports, media, vlans, trunk, hulls, gws, subnets, badge,
//   hole, host, dark, printer, door, cut, channel, root, travel, hi, dim, tagsO, children })
// - k1 / k2 / k3 0..1 = the layer 1 / 2 / 3 dress; a dress rising fades the one before it first (its labels are at 0 by half of the
//   new one's rise). trio and pane always wear layer 2 (k2 defaults to 1 there; their PC pills stay off unless `vlans` asks).
// - k3 (full, flat): its first 80% slides Floor2PC and ExamPC2 past each other to their l3 places while CoreSW moves between them
//   and IDF2SW goes to 0; the hulls start only after that. hulls [2 × 0..1], subnets [2], gws [2], badge: each defaults to the last
//   20% of k3, or give each its own progress; hullHi [2] glows. geo 'l3' = already there.
// - nodes { id: { o, hi, name, nameO, nameP, dash (0..1: a dashed outline, "planned"), dark (0..1 → 35%, no dot), q ("?" at its corner), ok } }.
// - links { up | staff | exam | floor | printer: { o, p, hi, dash, ok, blink (0..1: it goes out), warn } }; uplink { l1: { text, o, p, hi, warn }, l2: { … }, fiber
//   (0..1: the line doubles; default the layer 1 dress), ports lights }.
// - ports { core, idf, staff, exam, floor, printer: 0..1 or { o, hi, text } } (default: all on in the layer 1 dress); media { staff, exam, floor: 0..1 or
//   { o, hi, text, speed, speedO } }; vlans { staff, exam, floor: 0..1 or { o, hi, text, extra (" + 50"), extraP } }, phone (0..1) = the desk phone.
// - trunk { allowed ['10', '20', '50'], o, hi, ks [per chip 0..1: from `from` to `place`], place: 'under' | 'queue' | 'past' | 'core', from, os [per chip], his,
//   only [vlan …] (a new list: the others turn gray), dropped [vlan …] or { vlan: 0..1 } (gray, a neutral ✕ mark), pill (0..1: a blank gray cover over
//   the chips), core (0..1: a chip "70" waiting beside CoreSW), coreText, coreOk }.
//   Port pills are off while chips are on.
// - door { o, swing } | 0..1 at the trunk's middle; cut 0..1 = a red ✕ there; gap 0..1 = an amber gap in the trunk (what-if).
// - dark { idf 0..1, dot 0 | 1 (default 1: a red dot) } = IDF2SW's side at 35%.
// - channel { o, ring, block } = a second, dashed link over the uplink, a ring round both, a block mark. root 0..1 = the tag "ROOT?".
// - hole { o, hi, ghost (0..1: IDF2SW's ghost), q ("?"), text, textO } = IDF2SW's empty dashed place in l3; host { o, hi, text } = its address dot.
// - travel [{ ids [node ids or [x, y]] | pts, q (0..1), o, tone: 'fault' | 'warn' }] = dots on the net; a "?" beside their stop: { q: 1, qMark: 0..1,
//   qAt [dx, dy] = [46, −2] }. Dots pass BEHIND the pills. links.*.ok = a ✓ (okAt 0..1 = its place on the line).
// - swap 0..1 (pane on phones): Floor2PC → Printer2 in the one place.
export function SmallNet({ P, t = 0, reduced, o = 1, geo = 'full', k1 = 0, k2, k3 = 0, nodes = {}, links = {}, uplink = {}, ports = {}, media = {}, vlans = {}, trunk = {}, hulls, hullHi, gws, subnets, badge, hole, host, dark = {}, printer = 0, door = 0, cut = 0, gap = 0, channel, root = 0, travel = [], hi = 0, dim = 0, swap = 0, children }) {
  if (!(o > 0.001)) return null
  const small = geo === 'trio' || geo === 'pane'
  const gBase = geo === 'l3' ? 'full' : geo
  const G = smallGeo(P, gBase), L = gBase === 'flat' ? null : smallGeo(P, 'l3')
  const K1 = clamp(k1), K2 = clamp(k2 ?? (small ? 1 : 0)), K3 = geo === 'l3' ? 1 : clamp(k3)
  const e1 = K1 * clamp(1 - 2 * Math.max(K2, K3))
  const e2 = (K1 > 0 ? clamp(K2 * 2 - 1) : K2) * clamp(1 - 5 * K3)
  const sl = (() => { const q = clamp(K3 / 0.8); return q * q * (3 - 2 * q) })()
  const late = clamp((K3 - 0.8) / 0.2)
  const T = clockOf(t, reduced)
  const fs = fsOf(P)
  const l3 = gBase === 'flat' ? G.l3 : null
  const H = l3 || L || {}
  // ---- where everything stands now
  const at = {}
  for (const [id, n] of Object.entries(G.nodes)) {
    let x = n.x, y = n.y
    const to = small || !(sl > 0) ? null : l3 ? l3.nodes[id] : L.nodes[id] && id !== 'IDF2SW' ? [L.nodes[id].x, L.nodes[id].y] : null
    if (to) {
      x = mix(n.x, to[0], sl); y = mix(n.y, to[1], sl)
      const arc = Math.sin(Math.PI * sl)
      if (id === 'Floor2PC') y -= (l3 ? 44 : 62) * arc
      if (id === 'ExamPC2') y += (l3 ? 0 : 30) * arc
    }
    at[id] = { ...n, x, y, name: [n.name[0] + (x - n.x), n.name[1] + (y - n.y)] }
  }
  const N = id => nodes[id] || {}
  const dk = clamp(num(dark.idf))
  const farDim = id => (id === 'IDF2SW' || id === 'Floor2PC' || id === 'Printer2' ? 1 - 0.65 * dk : 1)
  const nodeO = id => {
    if (small && (id === 'StaffPC2' || id === 'ExamPC2')) return num(N(id).o, 0)
    if (id === 'Printer2') return (geo === 'pane' && P ? clamp(num(swap)) : 1) * (small ? clamp(num(N(id).o, printer)) : 0)
    let k = num(N(id).o, 1)
    if (l3 && id === 'Floor2PC') k *= 1 - Math.sin(Math.PI * sl) // too small a place to pass ExamPC2
    if (geo === 'pane' && P && id === 'Floor2PC') k *= 1 - clamp(num(swap))
    if (id === 'IDF2SW') k *= clamp(1 - sl * 1.6)
    return k
  }
  const darkOf = id => (1 - 0.65 * clamp(num(N(id).dark))) * farDim(id)
  const obj = v => (v != null && typeof v === 'object' ? v : { o: v })
  const under = [], over = [], labels = [], oks = []
  // ---- links
  const chipsPlace = trunk.place || 'under'
  const chipsO = (small ? 1 : e2) * num(trunk.o, small || K2 > 0 ? 1 : 0) * (trunk.allowed || trunk.only ? 1 : 0)
  const link = (key) => {
    const [ia, ib] = G.links[key]
    const a = at[ia], b = at[ib]
    if (!a || !b) return
    const lk = links[key] || {}
    const lo = num(lk.o, 1) * nodeO(ia) * nodeO(ib) * clamp(1 - K3 * 3)
    if (!(lo > 0.001)) return
    const isUp = key === 'up' || (geo === 'pane' && P)
    const A = isUp ? [a.x + a.half[0], a.y] : [a.x, a.y + a.half[1]]
    const B = isUp ? [b.x - b.half[0], b.y] : [b.x, b.y - b.half[1]]
    const p = clamp(num(lk.p, 1))
    const E = lerpPt(A, B, p)
    const far = key === 'up' ? 1 : 1 - 0.65 * dk * (ia === 'IDF2SW' ? 1 : 0)
    const fib = key === 'up' ? clamp(num(uplink.fiber, e1)) : 0
    const w = key === 'up' ? (small ? 6 : 4.4) : 3
    const c = num(lk.warn) > 0.5 ? WARN : SEC
    const dashed = num(lk.dash) > 0.5 || (ib === 'Printer2' && num(N(ib).dash) > 0.5)
    const vis = 1 - clamp(num(lk.blink))
    const g = key === 'up' ? clamp(gap) : 0
    const seg = (q0, q1, k, st) => { const u = lerpPt(A, E, q0), v = lerpPt(A, E, q1); return <line key={k} x1={u[0]} y1={u[1]} x2={v[0]} y2={v[1]} strokeLinecap="round" {...st} /> }
    under.push(
      <g key={key} opacity={lo * far} data-obj={`link ${key}`}>
        {num(lk.hi) > 0.001 && seg(0, 1, 'h', { stroke: WARN, strokeWidth: w + 11, opacity: 0.34 * clamp(num(lk.hi)) })}
        <g opacity={vis}>
          {G.bend?.[key] ? <path d={dOf(partialPts(G.bend[key], p))} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeDasharray={dashed ? '7 7' : undefined} />
            : g > 0.001 ? [seg(0, 0.4, 'a', { stroke: SEC, strokeWidth: w }), seg(0.6, 1, 'b', { stroke: SEC, strokeWidth: w }), <g key="g" opacity={g}>{seg(0.42, 0.58, 'c', { stroke: WARN, strokeWidth: w + 1, strokeDasharray: '3 10' })}</g>, g < 0.999 ? <g key="d" opacity={1 - g}>{seg(0.4, 0.6, 'e', { stroke: SEC, strokeWidth: w })}</g> : null]
            : seg(0, 1, 'l', { stroke: c, strokeWidth: mix(w, 8, fib), strokeDasharray: dashed ? '7 7' : undefined })}
          {fib > 0.001 && seg(0, 1, 'f', { stroke: BG, strokeWidth: 3, opacity: fib })}
        </g>
      </g>
    )
    if (num(lk.ok) > 0.001) {
      // its ✓ stands beside the cable's label when it wears one, else on the line
      const md = e1 > 0.5 && G.media?.[key] && num(obj(media[key]).o, 1) > 0.5 ? G.media[key] : null
      const m = md && lk.okAt == null ? [md[0] + (md[2] === 'end' ? 28 : 42), md[1] - 6] : lerpPt(A, B, num(lk.okAt, key === 'up' ? 0.5 : 0.78))
      oks.push(<OkDot key={`ok-${key}`} x={m[0]} y={m[1]} r={11} o={num(lk.ok) * lo} />)
    }
    if (key === 'up' && num(uplink.lights) > 0.001) under.push(<g key="ul" opacity={num(uplink.lights)}>{[A, B].map((q, i) => <circle key={i} cx={q[0] + (i ? -9 : 9)} cy={q[1]} r="5" fill={OK} stroke={BG} strokeWidth="1.5" opacity={uplink.blink && !reduced ? (Math.floor(T * 3 + i) % 2 ? 0.3 : 1) : 1} />)}</g>)
  }
  Object.keys(G.links).forEach(link)
  // the second, dashed link (a port channel / a loop)
  if (channel && num(channel.o, 1) > 0.001 && !(K3 > 0.3)) {
    const [ux0, uy, ux1] = G.up, dy = 15, mx = (ux0 + ux1) / 2
    under.push(
      <g key="ch" opacity={num(channel.o, 1)} data-obj="second link">
        <path d={`M ${ux0 - 4} ${uy - 5} Q ${ux0 + 14} ${uy - dy} ${ux0 + 34} ${uy - dy} L ${ux1 - 34} ${uy - dy} Q ${ux1 - 14} ${uy - dy} ${ux1 + 4} ${uy - 5}`} fill="none" stroke={SEC} strokeWidth="3" strokeDasharray="8 6" />
        {num(channel.ring) > 0.001 && <ellipse cx={mx - (P ? 0 : 40)} cy={uy - dy / 2} rx="9" ry="17" fill="none" stroke={PRI} strokeWidth="2.6" opacity={num(channel.ring)} />}
        {num(channel.block) > 0.001 && <g opacity={num(channel.block)} transform={`translate(${ux1 - (P ? 46 : 70)} ${uy - dy})`}><rect x="-9" y="-9" width="18" height="18" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" /><path d="M -5 5 L 5 -5" stroke={PRI} strokeWidth="2.4" /></g>}
      </g>
    )
  }
  // ---- layer 3: hulls behind the PCs, links from CoreSW to them
  const hp = i => (small ? 0 : clamp(at8(hulls, i, late)))
  if (K3 > 0.001 && H.hulls) {
    H.hulls.forEach((r, i) => {
      const p = hp(i), hh = at8(hullHi, i)
      if (p > 0.001) under.push(<g key={`hull${i}`} data-obj={`hull ${i}`}><Hull rect={r} p={p} c={PRI} r={18} glow={hh} /></g>)
      const lp = clamp(at8(gws, i, late))
      if (lp > 0.001) { const [a, b] = H.hullLink[i]; const e = lerpPt(a, b, lp); under.push(<line key={`hl${i}`} x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={SEC} strokeWidth="3" strokeLinecap="round" />) }
    })
  }
  // ---- nodes
  for (const id of Object.keys(at)) {
    const n = at[id], nd = N(id), no = nodeO(id)
    if (!(no > 0.001)) continue
    const isDash = num(nd.dash) > 0.5
    const [hw, hh] = n.half
    under.push(
      <g key={id} opacity={no * darkOf(id)} data-obj={id}>
        {glowR(n.x - hw, n.y - hh, 2 * hw, 2 * hh, num(nd.hi), 8, WARN, 5)}
        {n.type === 'printer'
          ? <g><rect x={n.x - 28} y={n.y - 24} width="56" height="48" rx="7" fill={SURF} stroke={isDash ? SEC : PRI} strokeWidth="2.4" strokeDasharray={isDash ? '6 5' : undefined} /><g transform={`translate(${n.x} ${n.y}) scale(1.12)`}><Glyph kind="printer" c={isDash ? SEC : PRI} /></g></g>
          : <Dev type={n.type} x={n.x} y={n.y} s={n.s} t={T} reduced={reduced} stroke={PRI} />}
        {num(nd.warn) > 0.001 && <rect x={n.x - hw - 5} y={n.y - hh - 5} width={2 * hw + 10} height={2 * hh + 10} rx="9" fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="7 5" opacity={clamp(num(nd.warn))} />}
      </g>
    )
    over.push(
      <g key={id} opacity={no}>
        {num(nd.ok) > 0.001 && <OkDot x={n.x + hw + 4} y={n.y - hh - 2} r={11} o={num(nd.ok)} />}
        {num(nd.q) > 0.001 && <g opacity={num(nd.q)}><circle cx={n.x + hw + 6} cy={n.y - hh - 4} r="13" fill={SURF} stroke={WARN} strokeWidth="2.2" /><Txt x={n.x + hw + 6} y={n.y - hh + 3} s={19} w={900}>?</Txt></g>}
      </g>
    )
    const nameO = num(nd.nameO, 1) * no * (1 - 0.45 * (1 - darkOf(id)) / 0.65)
    labels.push(<Lt key={`n-${id}`} x={n.name[0]} y={n.name[1]} s={fs} w={700} o={nameO}>{typ(nd.name || id, num(nd.nameP, 1))}</Lt>)
  }
  // ---- red dot on the dead side
  if (dk > 0.001 && num(dark.dot, 1) > 0.001) { const n = at.IDF2SW; over.push(<circle key="dot" cx={n.x + n.half[0]} cy={n.y - n.half[1]} r="7" fill={FAULT} stroke={BG} strokeWidth="2" opacity={dk * num(dark.dot, 1)} />) }
  // ---- layer 1 labels
  const PT = { core: 'Gi0/2', idf: 'Gi0/1', staff: 'Fa0/1', exam: 'Fa0/2', floor: 'Fa0/1', printer: 'Fa0/10' }
  for (const [key, xy] of Object.entries(G.portAt || {})) {
    if (!xy) continue
    const v = obj(ports[key])
    const inDress = key === 'printer' ? 0 : 1
    const base = small ? num(v.o, 0) : e1 * num(v.o, inDress)
    const onUp = key === 'core' || key === 'idf'
    const oo = base * (onUp ? 1 - clamp(chipsO * 2) : 1) * (key === 'printer' ? nodeO('Printer2') : 1) * (onUp ? 1 : key === 'floor' || key === 'printer' ? 1 - 0.5 * dk : 1)
    if (oo > 0.001) labels.push(<Tag key={`p-${key}`} x={xy[0]} y={xy[1]} text={v.text || PT[key]} s={19} w={800} o={oo} hi={num(v.hi)} pad={5} />)
  }
  if (e1 > 0.001) {
    for (const [key, xy] of Object.entries(G.media)) {
      const v = obj(media[key])
      const oo = e1 * num(v.o, 1)
      if (!(oo > 0.001)) continue
      const text = v.text || 'Cat 6'
      labels.push(<Tag key={`m-${key}`} x={xy[0]} y={xy[1]} text={text} anchor={xy[2]} s={19} o={oo} hi={num(v.hi)} pad={5} />)
      const so = e1 * num(v.speedO, gBase === 'flat' ? 0 : 1)
      if (so > 0.001 && gBase !== 'flat') labels.push(<Tag key={`s-${key}`} x={xy[0] + (key === 'staff' ? -18 : key === 'exam' ? 18 : 0)} y={xy[1] + 28} text={v.speed || '100 Mbps'} anchor={xy[2]} s={19} o={so} hi={num(v.speedHi)} pad={5} />)
    }
  }
  // the uplink's label
  if (G.upLabel) {
    const one = uplink.l1 || {}, two = uplink.l2 || {}
    const o1 = e1 * num(one.o, 1), o2 = (small ? num(two.o, 0) : e2 * num(two.o, 1))
    if (o1 > 0.001) labels.push(<Tag key="u1" x={G.upLabel[0]} y={G.upLabel[1]} text={one.text || 'fiber · 1 Gbps'} s={19} o={o1} p={num(one.p, 1)} hi={num(one.hi)} tone={num(one.warn) > 0.5 ? 'warn' : undefined} pad={6} />)
    if (o2 > 0.001) labels.push(<Tag key="u2" x={G.upLabel[0]} y={G.upLabel[1]} text={two.text || (gBase === 'flat' ? 'trunk · 10, 20, 50' : 'trunk')} s={19} w={800} o={o2} p={num(two.p, 1)} hi={num(two.hi)} pad={6} />)
  }
  // ---- layer 2 labels
  if (!small && e2 > 0.001) {
    const vt = { staff: 'VLAN 10', exam: 'VLAN 20', floor: 'VLAN 10' }
    for (const key of ['staff', 'exam', 'floor']) {
      const xy = G.vlan[key], v = obj(vlans[key])
      const oo = e2 * num(v.o, 1)
      if (oo > 0.001) labels.push(<Tag key={`v-${key}`} x={xy[0]} y={xy[1]} text={(v.text || vt[key]) + typ(v.extra || '', num(v.extraP, v.extra ? 1 : 0))} s={19} w={800} o={oo} hi={num(v.hi)} />)
    }
    if (num(vlans.phone) > 0.001 && G.phone) labels.push(<g key="ph" opacity={e2 * num(vlans.phone)} transform={`translate(${G.phone[0]} ${G.phone[1]}) scale(${P ? 0.86 : 1})`} data-obj="desk phone"><Glyph kind="deskphone" c={PRI} /></g>)
  }
  // ---- the trunk's chips
  const chipBox = (place, i, n) => {
    const C = G.chips
    if (place === 'queue' && G.queue) return { x: G.queue.x + (G.queue.dx || 0) * i, y: G.queue.y + (G.queue.dy || 0) * i, w: G.queue.w, h: G.queue.h }
    if (place === 'past' && G.past) {
      const Q = G.past, cols = Q.cols, wide = !P && n <= 3
      const w = wide ? 36 : Q.w, gp = wide ? 9 : Q.gap
      return { x: Q.x0 + (i % cols) * (w + gp) + w / 2, y: Q.y0 + Math.floor(i / cols) * (Q.h + Q.gap) + Q.h / 2, w, h: Q.h }
    }
    if (place === 'core') return { x: G.coreChip[0], y: G.coreChip[1], w: 56, h: 28 }
    const four = P && geo === 'trio' && n > 3 // four on a phone stay clear of Floor2PC's cable
    const w = four ? 40 : C.w, gp = four ? 7 : C.gap, W = n * w + (n - 1) * gp
    return { x: C.x - (four ? 6 : 0) - W / 2 + w / 2 + i * (w + gp), y: C.y, w, h: C.h }
  }
  const doorV = typeof door === 'object' ? door : { o: door }
  if (G.door && num(doorV.o) > 0.001) under.push(<DoorGlyph key="door" x={G.door.x} y={G.door.y} w={G.door.w} h={G.door.h} o={num(doorV.o)} swing={num(doorV.swing)} lit={0} />)
  if (G.chips && chipsO > 0.001) {
    const list = trunk.allowed || trunk.only || []
    const only = trunk.only ? trunk.only.map(String) : null
    const dropK = v => (Array.isArray(trunk.dropped) ? (trunk.dropped.map(String).includes(String(v)) ? 1 : 0) : num(trunk.dropped?.[v]))
    const els = list.map((v, i) => {
      const from = chipBox(trunk.from || chipsPlace, i, list.length), to = chipBox(chipsPlace, i, list.length)
      const k = trunk.from ? clamp(at8(trunk.ks, i, 1)) : 1
      const e = k * k * (3 - 2 * k)
      const b = { x: mix(from.x, to.x, e), y: mix(from.y, to.y, e) + (P && trunk.from === 'queue' && chipsPlace === 'past' ? 26 * Math.sin(Math.PI * e) : 0), w: mix(from.w, to.w, e), h: mix(from.h, to.h, e) }
      const co = at8(trunk.os, i, 1), dr = Math.max(dropK(v), only && !only.includes(String(v)) ? 1 : 0)
      if (!(co > 0.001)) return null
      const mark = Math.max(dropK(v), 0) * (chipsPlace === 'queue' ? 1 : 0) * e
      return (
        <g key={v} opacity={co}>
          {glowR(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, at8(trunk.his, i, num(trunk.hi)), 7, WARN, 3)}
          <rect x={b.x - b.w / 2} y={b.y - b.h / 2} width={b.w} height={b.h} rx="7" fill={dr > 0.5 ? tint(SEC, 30) : SURF} stroke={dr > 0.5 ? SEC : PRI} strokeWidth="2" />
          <Txt x={b.x} y={b.y + 7} s={fs} w={800} o={dr > 0.5 ? 0.75 : 1}>{v}</Txt>
          {mark > 0.001 && (P ? <XBadge x={b.x - b.w / 2 - 13} y={b.y} s={0.5} o={mark} tone="neutral" /> : <XBadge x={b.x} y={b.y - 34} s={0.5} o={mark} tone="neutral" />)}
        </g>
      )
    })
    labels.push(<g key="chips" opacity={chipsO} data-obj="vlan chips">{els}</g>)
    if (num(trunk.pill) > 0.001) {
      const n = list.length, a = chipBox('under', 0, n), z = chipBox('under', n - 1, n)
      labels.push(<rect key="cover" x={a.x - a.w / 2 - 2} y={a.y - a.h / 2 - 1} width={z.x - a.x + a.w + 4} height={a.h + 2} rx="8" fill={tint(SEC, 40)} stroke={SEC} strokeWidth="2" opacity={chipsO * clamp(num(trunk.pill))} data-obj="gray cover" />)
    }
  }
  if (num(trunk.core) > 0.001 && G.coreChip) {
    const [cx, cy] = G.coreChip, q = num(trunk.core)
    labels.push(
      <g key="corechip" opacity={q} data-obj="chip 70">
        {glowR(cx - 28, cy - 14, 56, 28, num(trunk.coreHi), 7, WARN, 3)}
        <rect x={cx - 28} y={cy - 14} width="56" height="28" rx="7" fill={SURF} stroke={PRI} strokeWidth="2" />
        <Txt x={cx} y={cy + 7} s={fs} w={800}>{trunk.coreText || '70'}</Txt>
        {num(trunk.coreOk) > 0.001 && <OkDot x={cx - 26} y={cy - 14} r={10} o={num(trunk.coreOk)} />}
      </g>
    )
  }
  if (cut > 0.001 && G.door) labels.push(<XBadge key="cut" x={G.door.x} y={G.door.y} s={0.84} o={cut} />)
  if (root > 0.001 && G.root) labels.push(<Tag key="root" x={G.root[0]} y={G.root[1]} text="ROOT?" s={19} w={800} anchor={P ? 'start' : 'end'} o={root} pad={P ? 6 : 7} />)
  // ---- layer 3 labels
  if (K3 > 0.001 && H.hulls && !small) {
    const sn = ['10.61.10.0/24', '10.61.20.0/24'], g3 = l3 ? ['.10.1', '.20.1'] : ['10.61.10.1', '10.61.20.1']
    if (!l3) sn.forEach((s, i) => { const p = clamp(at8(subnets, i, hp(i))); if (p > 0.001) labels.push(<Lt key={`sn${i}`} x={H.subnet[i][0]} y={H.subnet[i][1]} s={fs} w={800} o={clamp(p * 3)}>{typ(s, p)}</Lt>) })
    g3.forEach((s, i) => { const p = clamp(at8(gws, i, late)); if (p > 0.001) labels.push(<Tag key={`gw${i}`} x={H.gw[i][0]} y={H.gw[i][1]} text={s} s={19} o={clamp(p * 2 - 0.6)} pad={6} />) })
    const bO = clamp(num(badge, late))
    if (bO > 0.001) { const c = at.CoreSW; labels.push(<L3Badge key="l3" x={c.x + c.half[0] + 10} y={c.y - c.half[1] - 4} o={bO} s={1} />) }
    if (hole && !l3 && num(hole.o, 1) > 0.001) {
      const [hx, hy] = H.hole, w = P ? 68 : 84, h = P ? 34 : 40
      labels.push(
        <g key="hole" opacity={num(hole.o, 1)} data-obj="empty place">
          {glowR(hx - w / 2, hy - h / 2, w, h, num(hole.hi), 8, WARN, 3)}
          <rect x={hx - w / 2} y={hy - h / 2} width={w} height={h} rx="8" fill={BG} stroke={PRI} strokeWidth="2.2" strokeDasharray="7 6" />
          {num(hole.ghost) > 0.001 && <g opacity={0.6 * num(hole.ghost)}><Dev type="switch" x={hx} y={hy} s={P ? 0.5 : 0.62} t={T} reduced={reduced} /></g>}
          {num(hole.q) > 0.001 && <Txt x={hx} y={hy + 8} s={24} w={900} o={num(hole.q)}>?</Txt>}
          {hole.text && num(hole.textO, 1) > 0.001 && <Lt x={H.holeText[0]} y={H.holeText[1]} s={19} w={700} o={num(hole.textO, 1)}>{hole.text}</Lt>}
        </g>
      )
    }
    if (host && !l3 && num(host.o, 1) > 0.001) {
      const [hx, hy] = H.host, tx = host.text || '10.61.10.3', W = boldW(tx, 19) + 14
      labels.push(
        <g key="host" opacity={num(host.o, 1)} data-obj="host dot">
          {num(host.hi) > 0.001 && <circle cx={hx - W / 2 - 6} cy={hy - 1} r="14" fill={WARN} opacity={0.4 * num(host.hi)} />}
          <circle cx={hx - W / 2 - 6} cy={hy - 1} r="7" fill={PRI} />
          <Tag x={hx + 8} y={hy + 6} text={tx} s={19} pad={6} />
        </g>
      )
    }
  }
  // ---- dots
  // in the layer 3 dress a dot leaves its hull at the link's foot, so it stays on the line
  const HOSTS = ['StaffPC2', 'Floor2PC', 'ExamPC2']
  const route = ids => ids.flatMap((id, i) => {
    const next = ids[i + 1], here = Array.isArray(id) ? id : [at[id].x, at[id].y]
    const pc = !(K3 > 0.9) || !H.hullLink ? null : HOSTS.includes(id) && next === 'CoreSW' ? id : HOSTS.includes(next) && id === 'CoreSW' ? next : null
    return pc ? [here, H.hullLink[pc === 'ExamPC2' ? 1 : 0][1]] : [here]
  })
  const live = travel.filter(d => d && num(d.o, 1) > 0.001).map(d => ({ d, e: pointAlong(d.pts || route(d.ids), clamp(num(d.q))) }))
  const dots = live.map(({ d, e }, i) => {
    const c = d.tone === 'fault' ? FAULT : d.tone === 'warn' ? WARN : PRI
    return <g key={i} opacity={num(d.o, 1)} data-obj="packet"><circle cx={e[0]} cy={e[1]} r="13" fill={c} opacity="0.22" /><circle cx={e[0]} cy={e[1]} r="7" fill={c} stroke={BG} strokeWidth="2" /></g>
  })
  const dotMarks = live.map(({ d, e }, i) => {
    if (!(num(d.qMark) > 0.001)) return null
    const [dx, dy] = d.qAt || [46, -2]
    return <g key={i} opacity={num(d.qMark) * num(d.o, 1)}><circle cx={e[0] + dx} cy={e[1] + dy} r="13" fill={SURF} stroke={WARN} strokeWidth="2.2" /><Txt x={e[0] + dx} y={e[1] + dy + 7} s={19} w={900}>?</Txt></g>
  })
  return (
    <g opacity={o * mix(1, 0.35, clamp(num(dim)))} data-obj="small net">
      {num(hi) > 0.001 && (() => { const ns = Object.keys(at).filter(id => nodeO(id) > 0.5).map(id => at[id]); const xs = ns.map(n => n.x), ys = ns.map(n => n.y); const a = Math.min(...xs) - 50, b = Math.min(...ys) - 60; return glowR(a, b, Math.max(...xs) + 50 - a, Math.max(...ys) + 52 - b, num(hi), 14) })()}
      {under}
      {over}
      {dots}
      {labels}
      {oks}
      {dotMarks}
      {children}
    </g>
  )
}

// ====================================================================================================================
// HqNight
// ====================================================================================================================
// Headquarters by night or by day: np-2-4's Building at its real and ONLY size (desktop x 60–840, y 92–424; phone x 24–516, y 100–492).
// HqNight({ P, t, reduced, o, day (0..1), floor2, floor1 (0..1 dark), lamps, idfDot, clock, clockAt: 'right' | 'left', clockHi, person, idf, mdf, bb,
//   slots, line, rooms, floors, cut, printer, closets, tagsO, ntsO, name, nameO, nameHi, children })
// - floor2 / floor1 0..1 = that floor is dark: rooms at 35%, lamps off. lamps { f2: [8 × 0..1] | n, f1: n } overrides the lamps alone ("room by
//   room"). idfDot 0..1 = a red dot on IDF-2.
// - clock = any text; the chip's end at (920, 46) / (516, 46), or its start at (40, 46) with clockAt 'left'.
// - person { at: 'street' | 'closet' | [x, y], o, hi, q (a "?" over their head), s }. person2 the same.
// - closets { o, os [3], hi [3], swing [3] }: three small closed doors centred on IDF-2; while they show, the closet's gear and name are off.
// - idf / mdf / bb / slots / line / rooms / floors go to Building (idf defaults: o 1, label 'IDF-2', its gear on; mdf: label 'MDF').
// - cut 0..1: the backbone keeps its light but carries nothing: dots stop at CoreSW's end. printer { room, o, solid (0..1), hi, name, nameO }.
// - names { idf, idfHi }: 0..1 = "IDF2SW" beside the closet ("CoreSW" is the slot's own label: slots.core.labelO).
export function hqGeo(P) {
  const B = buildingGeo(P)
  return {
    ...B, mdfBox: P ? [96, 346, 508, 488] : B.mdf.box,
    clock: { right: P ? [516, 46] : [920, 46], left: [40, 46] },
    sun: P ? [350, 46] : [752, 46],
    person: { street: P ? [60, 440] : [44, 392], closet: P ? [344, 272] : [524, 222] },
    doors: { xs: P ? [242, 272, 302] : [420, 450, 480], y: P ? 262 : 214, w: P ? 23 : 24, h: P ? 58 : 60 },
    lamps2: B.rooms.map(r => [r.cx, P ? 156 : 146]), lamps1: P ? [[60, 376]] : [[666, 356], [736, 356], [806, 356]],
    idfName: P ? [328, 226] : [508, 206],
    roomAt: i => [B.rooms[i].cx, P ? 206 : 182],
  }
}
const windowEl = (key, x, y, k, day, P) => {
  const w = P ? 24 : 30, h = P ? 20 : 18
  const lit = clamp(k)
  return (
    <g key={key}>
      {lit > 0.001 && day < 0.999 && <rect x={x - w / 2 - 6} y={y - h / 2 - 6} width={w + 12} height={h + 12} rx="7" fill={LAMP} opacity={0.2 * lit * (1 - day)} />}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="2.5" fill={BG} stroke={SEC} strokeWidth="1.8" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="2.5" fill={LAMP} opacity={lit * (1 - 0.72 * day)} />
      <path d={`M ${x} ${y - h / 2} L ${x} ${y + h / 2}`} stroke={lit > 0.5 && day < 0.5 ? BG : SEC} strokeWidth="1.8" />
    </g>
  )
}
export function HqNight({ P, t = 0, reduced, o = 1, day = 0, floor2 = 0, floor1 = 0, lamps = {}, idfDot = 0, clock, clockAt = 'right', clockO = 1, clockHi = 0, person, person2, idf = {}, mdf = {}, bb = {}, slots = {}, line = {}, rooms = {}, floors = {}, runs, routes, cut = 0, printer, closets, tagsO = 1, ntsO = 0, names = {}, dim = 0, children }) {
  if (!(o > 0.001)) return null
  const G = hqGeo(P), T = clockOf(t, reduced), fs = fsOf(P)
  const d = clamp(day), d2 = clamp(floor2), d1 = clamp(floor1)
  const cO = closets ? num(closets.o, 1) : 0
  const roomO = Array.from({ length: 8 }, (_, i) => at8(rooms.o, i, 1) * mix(1, 0.35, d2))
  const lamp2 = i => clamp(lamps.f2 != null ? at8(lamps.f2, i) : 1 - d2)
  const lamp1 = clamp(lamps.f1 != null ? num(lamps.f1) : 1 - d1)
  const night = `color-mix(in srgb, ${BG} 72%, black)`
  const wash = (x, y, w, h, k, key) => <rect key={key} x={x} y={y} width={w} height={h} fill={night} opacity={(1 - d) * k} />
  const under = (
    <g data-obj="light">
      {[[G.f2.y0, G.f2.y1], [G.f1.y0, G.ground]].map(([a, b], i) => <rect key={i} x={G.x0} y={a} width={G.x1 - G.x0} height={b - a} fill={SURF} opacity={d} />)}
      {[[G.f2.y0, G.f2.y1, d2], [G.f1.y0, G.ground, d1]].map(([a, b, k], i) => wash(G.x0, a, G.x1 - G.x0, b - a, 0.75 + 0.25 * k, `w${i}`))}
      {G.rooms.map((r, i) => { const l = lamp2(i); return l > 0.001 && d < 0.999 ? <rect key={`g${i}`} x={r.x0 + 1.5} y={G.roomY[0]} width={r.x1 - r.x0 - 3} height={G.roomY[1] - G.roomY[0]} fill={LAMP} opacity={0.12 * l * (1 - d)} /> : null })}
    </g>
  )
  const idfP = { o: 1, p: 1, label: 'IDF-2', gear: [1, 1, 1], ...idf }
  const pt = v => (Array.isArray(v) ? v : G.person[v || 'street'])
  const personEl = (q, key) => {
    if (!q || !(num(q.o, 1) > 0.001)) return null
    const [px, py] = pt(q.at), s = q.s || (P ? 1.35 : 1.3)
    return (
      <g key={key} opacity={num(q.o, 1)} data-obj="person">
        {num(q.hi) > 0.001 && <circle cx={px} cy={py} r={20 * s} fill={WARN} opacity={0.32 * num(q.hi)} />}
        <g>{[BG, PRI].map((c, i) => <g key={i} opacity={i ? 1 : 0.8}><PersonGlyph x={px} y={py} s={s} c={c} /></g>)}</g>
        {num(q.q) > 0.001 && <g opacity={num(q.q)}><circle cx={px + 2} cy={py - 14 * s - 20} r="13.5" fill={SURF} stroke={WARN} strokeWidth="2.2" /><Txt x={px + 2} y={py - 14 * s - 13} s={19} w={900}>?</Txt></g>}
      </g>
    )
  }
  const bbO = num(bb.o)
  const cutK = clamp(cut)
  const mdfEnd = G.bb[G.bb.length - 1], idfEnd = G.bb[0]
  const ck = clock ? (() => { const s = 22, W = String(clock).length * s * 0.6 + 26, [cx, cy] = G.clock[clockAt]; const x0 = clockAt === 'left' ? cx : cx - W; return { s, W, x0, cy } })() : null
  return (
    <g opacity={o} data-obj="headquarters">
      <Building P={P} t={t} reduced={reduced} dim={dim} under={under} floors={{ f2: { tagO: tagsO, ...floors.f2 }, f1: { tagO: tagsO, ...floors.f1 } }} ntsO={ntsO}
        rooms={{ jacks: 0, ...rooms, o: roomO }} runs={runs} routes={routes}
        idf={{ ...idfP, labelO: num(idfP.labelO, 1) * (1 - cO), gear: [0, 1, 2].map(i => at8(idfP.gear, i) * (1 - cO) * mix(1, 0.35, d2)) }}
        mdf={{ label: 'MDF', box: P ? G.mdfBox : undefined, ...mdf }}
        slots={slots} line={line} bb={{ ...bb, pulse: num(bb.pulse) * (1 - cutK) }} />
      <g opacity={mix(1, 0.35, clamp(dim))}>
        {G.rooms.map((r, i) => (roomO[i] > 0.001 ? <g key={i} opacity={mix(1, 0.55, d2)}>{windowEl('w', ...G.lamps2[i], lamp2(i), d, P)}</g> : null))}
        {G.lamps1.map((q, i) => windowEl(`l${i}`, ...q, lamp1, d, P))}
        {/* a dark first floor takes the MDF with it */}
        {d1 > 0.001 && <rect x={G.x0 + 2} y={G.f1.y0} width={G.x1 - G.x0 - 4} height={G.ground - G.f1.y0 - 2} fill={night} opacity={0.6 * d1} />}
        {d > 0.001 && (
          <g opacity={d} transform={`translate(${G.sun[0]} ${G.sun[1]})`} data-obj="sun">
            <circle r="9" fill={LAMP} />
            {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={13 * Math.cos(a)} y1={13 * Math.sin(a)} x2={18 * Math.cos(a)} y2={18 * Math.sin(a)} stroke={LAMP} strokeWidth="2.8" strokeLinecap="round" /> })}
          </g>
        )}
        {cO > 0.001 && (
          <g opacity={cO} data-obj="closet doors">
            {G.doors.xs.map((x, i) => (at8(closets.os, i, 1) > 0.001 ? (
              <g key={i} opacity={at8(closets.os, i, 1) * mix(1, 0.75, d2)}>
                {glowR(x - G.doors.w / 2, G.doors.y - G.doors.h / 2, G.doors.w, G.doors.h, at8(closets.hi, i), 3, WARN, 2)}
                <DoorGlyph x={x} y={G.doors.y} w={G.doors.w} h={G.doors.h} swing={at8(closets.swing, i)} />
              </g>
            ) : null))}
          </g>
        )}
        {bbO > 0.001 && num(bb.lights) > 0.001 && [idfEnd, mdfEnd].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r="5.5" fill={OK} stroke={BG} strokeWidth="1.6" opacity={num(bb.lights)} />)}
        {bbO > 0.001 && cutK > 0.001 && (
          <g opacity={cutK} data-obj="stopped dots">
            {[0, 1, 2].map(k => { const q = reduced ? 1 : clamp((T * 0.55 + k / 3) % 1.6); const a = G.slots.core, e = lerpPt([a.x + 30, a.y], [a.x + (P ? 62 : 74), a.y], q); return <circle key={k} cx={e[0]} cy={e[1]} r="4" fill={PRI} opacity={reduced ? (k ? 0 : 1) : clamp((T * 0.55 + k / 3) % 1.6 < 1 ? 1 : 1 - (((T * 0.55 + k / 3) % 1.6) - 1) * 3)} /> })}
          </g>
        )}
        {printer && num(printer.o, 1) > 0.001 && (() => {
          const [px, py] = printer.at || G.roomAt(printer.room ?? 7), so = clamp(num(printer.solid, 0)), dk = mix(1, 0.35, d2), s = P ? 0.98 : 1.25
          return (
            <g opacity={num(printer.o, 1) * dk} data-obj="printer">
              {num(printer.hi) > 0.001 && <circle cx={px} cy={py} r={24 * s} fill={WARN} opacity={0.35 * num(printer.hi)} />}
              {so < 0.999 && <g opacity={1 - so}><rect x={px - 20 * s} y={py - 19 * s} width={40 * s} height={38 * s} rx="6" fill="none" stroke={PRI} strokeWidth="1.8" strokeDasharray="5 4" /><g transform={`translate(${px} ${py}) scale(${s * 0.82})`}><Glyph kind="printer" c={SEC} /></g></g>}
              {so > 0.001 && <g opacity={so} transform={`translate(${px} ${py}) scale(${s})`}><Glyph kind="printer" c={PRI} /></g>}
            </g>
          )
        })()}
        {num(names.idf) > 0.001 && <Tag x={G.idfName[0]} y={G.idfName[1]} text="IDF2SW" anchor="start" s={fs} w={800} o={num(names.idf)} hi={num(names.idfHi)} />}
        {idfDot > 0.001 && <circle cx={G.idf.box[2] - 3} cy={G.idf.box[1] + 3} r="8" fill={FAULT} stroke={BG} strokeWidth="2.4" opacity={idfDot} />}
      </g>
      {ck && clockO > 0.001 && (
        <g opacity={clockO} data-obj="clock">
          {glowR(ck.x0, ck.cy - 16, ck.W, 32, clockHi, 8, WARN, 3)}
          <rect x={ck.x0} y={ck.cy - 16} width={ck.W} height="32" rx="8" fill={SURF} stroke={PRI} strokeWidth="2.2" />
          <Txt x={ck.x0 + ck.W / 2} y={ck.cy + 8} s={ck.s} w={800} mono>{clock}</Txt>
        </g>
      )}
      {personEl(person, 'p1')}
      {personEl(person2, 'p2')}
      {children}
    </g>
  )
}

// ====================================================================================================================
// MiniHQ
// ====================================================================================================================
// miniGeo(P, at, box) → { box, f2 [y0, y1], f1 [y0, y1], bbX, nodes { Floor2PC, IDF2SW, StaffPC2, ExamPC2, CoreSW: [x, y] }, nameDy, tagDy,
//   ports { idf, core: [x, y] }, tags { f2, f1: [x, y] (phones: their END) }, bar }. at: 'left' ('top') | 'wide' ('mid') | 'right' ('low') | 'bar' (needs box or [x, y] = its top left) |
//   { from, to, k }.
const MINI_ALIAS = { top: 'left', mid: 'wide', low: 'right' }
export function miniGeo(P, at = 'left', box) {
  if (at && typeof at === 'object') {
    const a = miniGeo(P, at.from), b = miniGeo(P, at.to), k = clamp(at.k)
    const m2 = (u, v) => u.map((x, i) => mix(x, v[i], k))
    return { ...b, box: m2(a.box, b.box), f2: m2(a.f2, b.f2), f1: m2(a.f1, b.f1), bbX: mix(a.bbX, b.bbX, k), nodes: Object.fromEntries(Object.keys(a.nodes).map(id => [id, m2(a.nodes[id], b.nodes[id])])), ports: { idf: m2(a.ports.idf, b.ports.idf), core: m2(a.ports.core, b.ports.core) }, tags: { f2: m2(a.tags.f2, b.tags.f2), f1: m2(a.tags.f1, b.tags.f1) } }
  }
  const F = MINI_ALIAS[at] || at
  if (F === 'bar') {
    const [x0, y0] = box || [60, 90], W = box?.[2] ? box[2] - x0 : P ? 484 : 300, H = box?.[3] ? box[3] - y0 : 96
    const h = (H - 6) / 2
    return { bar: true, box: [x0, y0, x0 + W, y0 + H], f2: [y0, y0 + h], f1: [y0 + H - h, y0 + H], bbX: x0 + W - 22, nodes: { IDF2SW: [x0 + W - 82, y0 + h / 2], CoreSW: [x0 + W - 82, y0 + H - h / 2] }, nameDy: 7, ports: { idf: [0, 0], core: [0, 0] } }
  }
  if (P) {
    const dy = F === 'wide' ? 130 : F === 'right' ? 330 : 0, s = (x, y) => [x, y + dy]
    return { box: [24, 100 + dy, 516, 304 + dy], f2: [100 + dy, 196 + dy], f1: [208 + dy, 304 + dy], bbX: 476, nodes: { Floor2PC: s(116, 134), IDF2SW: s(300, 134), StaffPC2: s(90, 246), ExamPC2: s(215, 246), CoreSW: s(368, 246) }, nameDy: 38, ports: { idf: s(439, 134), core: s(439, 246) }, tags: { f2: s(466, 189), f1: s(507, 298) } }
  }
  if (F === 'wide') return { box: [60, 104, 900, 404], f2: [104, 248], f1: [260, 404], bbX: 700, nodes: { Floor2PC: [220, 180], IDF2SW: [560, 180], StaffPC2: [200, 336], ExamPC2: [340, 336], CoreSW: [560, 336] }, nameDy: 42, ports: { idf: [662, 180], core: [662, 336] }, tags: { f2: [74, 129], f1: [74, 396] } }
  const dx = F === 'right' ? 450 : 0, s = (x, y) => [x + dx, y]
  return { box: [40 + dx, 104, 470 + dx, 404], f2: [104, 248], f1: [260, 404], bbX: 442 + dx, nodes: { Floor2PC: s(140, 170), IDF2SW: s(330, 170), StaffPC2: s(108, 328), ExamPC2: s(228, 328), CoreSW: s(340, 328) }, nameDy: 42, ports: { idf: s(402, 170), core: s(402, 328) }, tags: { f2: s(54, 129), f1: s(54, 396) } }
}
// MiniHQ({ P, t, reduced, o, at, box, day (default 1), floor2 (0..1 dark), hi, floorHi { f2, f1 }, tagsO, devices { id: { o, hi, name, nameO, dx, dash, q, ok } },
//   links { run, bb, staff, exam: { o, p, hi, warn } }, ports { idf, core: 0..1 | { o, hi, text } }, stairs { o, hi }, boxes { room, idf, mdf: { o, p, hi, text, textO } },
//   wallHi, children }) — two plain floors. `boxes` tags show in 'wide' on desktops only (phones: the box without its tag).
export function MiniHQ({ P, t = 0, reduced, o = 1, at = 'left', box, day = 1, floor2 = 0, hi = 0, floorHi = {}, tagsO = 1, devices = {}, links = {}, ports = {}, stairs = {}, boxes = {}, children }) {
  if (!(o > 0.001)) return null
  const G = miniGeo(P, at, box), fs = fsOf(P), T = clockOf(t, reduced)
  const [x0, y0, x1, y1] = G.box
  const d = clamp(day), d2 = clamp(floor2)
  const night = `color-mix(in srgb, ${BG} 72%, black)`
  const D = id => devices[id] || {}
  const pos = id => { const q = G.nodes[id]; return q && [q[0] + num(D(id).dx), q[1]] }
  const show = id => num(D(id).o, 1) * (id === 'IDF2SW' || id === 'Floor2PC' ? mix(1, 0.35, d2) : 1)
  const swS = 0.48, pcS = 0.6
  const lk = (key, pts, w = 3) => {
    const l = links[key]
    if (!l || !(num(l.o, 1) > 0.001) || pts.some(q => !q)) return null
    const p = clamp(num(l.p, 1))
    return (
      <g key={key} opacity={num(l.o, 1) * (key === 'run' ? mix(1, 0.35, d2) : 1)} data-obj={`cable ${key}`}>
        {num(l.hi) > 0.001 && <path d={dOf(partialPts(pts, p))} fill="none" stroke={WARN} strokeWidth={w + 10} strokeLinejoin="round" opacity={0.34 * num(l.hi)} />}
        <path d={dOf(partialPts(pts, p))} fill="none" stroke={num(l.warn) > 0.5 ? WARN : PRI} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
        {key === 'bb' && <path d={dOf(partialPts(pts, p))} fill="none" stroke={BG} strokeWidth="2" strokeLinejoin="round" />}
      </g>
    )
  }
  const i2 = pos('IDF2SW'), c1 = pos('CoreSW'), f2 = pos('Floor2PC'), s1 = pos('StaffPC2'), e1 = pos('ExamPC2')
  const hw = halfOf('switch', swS)[0]
  const lane = G.f1[0] + (P ? 9 : 22)
  const toCore = (q, k) => q && [[q[0], q[1] - 15], [q[0], lane + k * (P ? 5 : 7)], [c1[0] - hw - 18 + k * 8, lane + k * (P ? 5 : 7)], [c1[0] - hw - 18 + k * 8, c1[1] - 5 + (k ? 0 : 9)], [c1[0] - hw, c1[1] - 5 + (k ? 0 : 9)]]
  const devs = ['Floor2PC', 'IDF2SW', 'StaffPC2', 'ExamPC2', 'CoreSW'].filter(id => G.nodes[id])
  const place = typeof at === 'object' ? (at.k > 0.5 ? at.to : at.from) : at
  const wide = (MINI_ALIAS[place] || place) === 'wide'
  const bx = (key, id, text) => {
    const b = boxes[key], q = pos(id)
    if (!b || !q || !(num(b.o, 1) > 0.001)) return null
    const w = P ? 46 : 66, a = [q[0] - w, q[1] - (P ? 25 : 36), q[0] + w, q[1] + G.nameDy + 9]
    const p = clamp(num(b.p, 1)), per = 2 * (a[2] - a[0] + a[3] - a[1])
    return (
      <g key={key} opacity={num(b.o, 1)} data-obj={text}>
        {glowR(a[0], a[1], a[2] - a[0], a[3] - a[1], num(b.hi), 8, WARN, 2)}
        <rect x={a[0]} y={a[1]} width={a[2] - a[0]} height={a[3] - a[1]} rx="8" fill="none" stroke={PRI} strokeWidth="2.2" strokeDasharray={p >= 0.999 ? '7 6' : `${per * p} ${per}`} />
        {!P && wide && <Lt x={q[0]} y={q[1] - 44} s={fs} w={800} o={num(b.textO, 1) * clamp(p * 2 - 1)}>{b.text || text}</Lt>}
      </g>
    )
  }
  const port = (key, text) => {
    const v = ports[key]
    if (v == null || G.bar) return null
    const q = typeof v === 'object' ? v : { o: v }
    return num(q.o, 1) > 0.001 ? <Tag key={`port ${key}`} x={G.ports[key][0]} y={G.ports[key][1] + 7} text={q.text || text} s={19} w={800} o={num(q.o, 1)} hi={num(q.hi)} pad={6} /> : null
  }
  const st = num(stairs.o, G.bar ? 0 : 1)
  const sx = x0 + (P ? 8 : 12), sy = G.f2[1] - (P ? 8 : 20)
  return (
    <g opacity={o} data-obj="small headquarters">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 12)}
      {['f2', 'f1'].map(f => (
        <g key={f}>
          {glowR(x0, G[f][0], x1 - x0, G[f][1] - G[f][0], num(floorHi[f]), 10, WARN, 2)}
          <rect x={x0} y={G[f][0]} width={x1 - x0} height={G[f][1] - G[f][0]} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.4" />
          <rect x={x0} y={G[f][0]} width={x1 - x0} height={G[f][1] - G[f][0]} rx="10" fill={night} opacity={Math.max(0.7 * (1 - d), f === 'f2' ? 0.7 * d2 : 0)} />
        </g>
      ))}
      {tagsO > 0.001 && (G.bar ? ['f2', 'f1'].map(f => <Txt key={f} x={x0 + 14} y={(G[f][0] + G[f][1]) / 2 + 7} s={fs} w={800} anchor="start" fill={SEC} o={tagsO}>{f === 'f2' ? 'floor 2' : 'floor 1'}</Txt>)
        : ['f2', 'f1'].map(f => <Txt key={f} x={G.tags[f][0]} y={G.tags[f][1]} s={fs} w={800} anchor={P ? 'end' : 'start'} fill={SEC} o={tagsO}>{f === 'f2' ? 'floor 2' : 'floor 1'}</Txt>))}
      {st > 0.001 && (
        <g opacity={st} data-obj="stairs">
          {glowR(sx - 2, sy - 2, P ? 30 : 46, P ? 34 : 56, num(stairs.hi), 5, WARN, 3)}
          <path d={P ? `M ${sx} ${sy + 28} h 7 v -7 h 7 v -7 h 7 v -7 h 7` : `M ${sx} ${sy + 52} h 9 v -10 h 9 v -10 h 9 v -10 h 9 v -10 h 8`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
        </g>
      )}
      {lk('staff', toCore(s1, 0) || [null])}
      {lk('exam', toCore(e1, 1) || [null])}
      {f2 && lk('run', [[f2[0] + 20, f2[1]], [i2[0] - hw, i2[1]]])}
      {i2 && c1 && lk('bb', [[i2[0] + hw, i2[1]], [G.bbX, i2[1]], [G.bbX, c1[1]], [c1[0] + hw, c1[1]]], 6)}
      {!G.bar && bx('room', 'Floor2PC', 'room 214')}
      {!G.bar && bx('idf', 'IDF2SW', 'IDF-2')}
      {!G.bar && bx('mdf', 'CoreSW', 'MDF')}
      {devs.map(id => {
        const [x, y] = pos(id), q = D(id), sw = id === 'IDF2SW' || id === 'CoreSW', dO = show(id), [a, b] = halfOf(sw ? 'switch' : 'pc', sw ? swS : pcS)
        if (!(dO > 0.001)) return null
        return (
          <g key={id} opacity={dO} data-obj={id}>
            {glowR(x - a, y - b, 2 * a, 2 * b, num(q.hi), 7, WARN, 4)}
            <Dev type={sw ? 'switch' : 'pc'} x={x} y={y} s={sw ? swS : pcS} t={T} reduced={reduced} stroke={PRI} />
            {num(q.nameO, 1) > 0.001 && (G.bar
              ? <Lt x={x - a - 10} y={y + 7} s={fs} w={700} anchor="end" halo={false} o={num(q.nameO, 1)}>{q.name || id}</Lt>
              : <Txt x={x} y={y + G.nameDy} s={fs} w={700} o={num(q.nameO, 1)}>{q.name || id}</Txt>)}
            {num(q.ok) > 0.001 && <OkDot x={x + a + 2} y={y - b - 2} r={10} o={num(q.ok)} />}
          </g>
        )
      })}
      {port('idf', 'Gi0/1')}
      {port('core', 'Gi0/2')}
      {children}
    </g>
  )
}

// ====================================================================================================================
// Ticket
// ====================================================================================================================
export const TICKET_STAGES = ['Request', 'Assess', 'Plan', 'Approve', 'Schedule', 'Implement', 'Verify', 'Close']
// stampGeo(P, i) → { box, name [x, y, anchor] } in the `full` form: desktop a column, phone a row (only the current name shows)
export const stampGeo = (P, i) => (P ? { box: [37 + 62 * i, 95, 67 + 62 * i, 125], name: [270, 152, 'middle'] } : { box: [45, 103 + 46 * i, 75, 133 + 46 * i], name: [88, 125 + 46 * i, 'start'] })
// StampBox({ x, y (its top left), s = 30, p (0..1 stamped), hi, on (0..1: it is this stage's turn), o }): one square, dashed until stamped; the stamp is
// tilted 6° and lands from 1.5×
export function StampBox({ x, y, s = 30, p = 0, hi = 0, on = 0, o = 1 }) {
  if (!(o > 0.001)) return null
  const k = clamp(p), z = mix(1.5, 1, 1 - (1 - k) ** 3)
  return (
    <g opacity={o} data-obj="stamp box">
      {glowR(x, y, s, s, hi, 4, WARN, 3)}
      <rect x={x} y={y} width={s} height={s} rx="4" fill={SURF} stroke={on > 0.5 || k > 0.5 ? PRI : SEC} strokeWidth={on > 0.5 ? 2.6 : 2} strokeDasharray={k > 0.5 ? undefined : '5 4'} />
      {k > 0.001 && (
        <g opacity={clamp(k * 2)} transform={`translate(${x + s / 2} ${y + s / 2}) rotate(-6) scale(${z * (s / 30)})`}>
          <rect x="-11.5" y="-11.5" width="23" height="23" rx="3" fill={tint(PURPLE, 24)} stroke={PURPLE} strokeWidth="2.6" />
          <path d="M -6 0.5 L -1.5 5.5 L 6.5 -5" fill="none" stroke={PURPLE} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  )
}
// ticketGeo(P, form, { box }) → { x0, y0, x1, y1, first, pitch, kx, vx, maxRows, y(i) }
const TICKET_BOX = { card: [[560, 440, 900, 514], [28, 512, 512, 616]], full: [[204, 100, 610, 480], [28, 172, 512, 440]], slim: [[40, 66, 920, 100], [28, 66, 512, 98]], strip: [[40, 440, 900, 514], [28, 502, 512, 592]] }
export function ticketGeo(P, form = 'full', { box, keyW, pitch } = {}) {
  const b = box || TICKET_BOX[form][P ? 1 : 0], [x0, y0, x1, y1] = b
  const h = y1 - y0
  // a full ticket in a narrow box carries its title on a second header line
  const pt = pitch || (form === 'full' ? (P ? 44 : 42) : P ? 28 : 23)
  const first = form === 'full' ? y0 + (P ? 64 : 72) : form === 'card' ? y0 + (h > 90 ? 60 : 46) : form === 'strip' ? (P ? y0 + h - (h > 82 ? 26 : 16) : y0 + h / 2 + 7) : y0
  const kx = x0 + 18
  const maxRows = form === 'slim' ? 0 : form === 'strip' ? 1 : Math.floor((y1 - 8 - first) / pt) + 1
  return { x0, y0, x1, y1, first, pitch: pt, kx, vx: kx + (keyW ?? (form === 'full' ? 100 : 96)), maxRows, y: i => first + i * pt }
}
// Ticket({ P, o, form: 'full' | 'card' | 'slim' | 'strip', box, no, noP, title, titleP, stages (0..1: the eight stamp boxes), stamps [8 × 0..1] or
//   [{ stage, p }], at (the current stage's index: its box is solid and, on phones, its name shows), stageNames (0..1), stageHi [8], rows, fold, status, statusP,
//   keyW, pitch, hi, dim, ghost (0..1: only the dashed outline), children })
// - rows as in DocSheet ({ k, v, p, kP, hi, ok, warn, strike, mono, ring …, note }): note = an amber note under the row's value. A row { k: '', v } is a second line
//   under the one before it (it starts in the value column).
// - card: the header plus as many lines as its box holds; strip: the header chip at the left and ONE row (the last one with p > 0); slim: header + the
//   stamps in one line, no rows.
// - box [x0, y0, x1, y1] overrides any form's place (R7). status: "OPEN", "CLOSED", "CLOSED · 40 min"; statusP lands it as a stamp.
export function Ticket({ P, o = 1, form = 'full', box, no = 'CR-1042', noP = 1, title, titleP = 1, stages, stamps = [], at, stageNames = 1, stageHi = [], rows = [], fold, status, statusP = 1, keyW, pitch, hi = 0, dim = 0, ghost = 0, children }) {
  if (!(o > 0.001)) return null
  const G = ticketGeo(P, form, { box, keyW, pitch }), { x0, y0, x1, y1 } = G, W = x1 - x0, H = y1 - y0
  const fs = fsOf(P)
  const stampOf = i => { const s = stamps.find && stamps.some(q => q && typeof q === 'object') ? stamps.find(q => q && (q.stage === i || q.stage === TICKET_STAGES[i]))?.p ?? 0 : num(stamps[i]); return clamp(num(s)) }
  const stO = num(stages, form === 'slim' ? 1 : 0)
  const F = foldLayout(rows.length, fold)
  const typedR = r => clamp(Math.max(num(r?.p, 1), num(r?.kP, 0)))
  const used = rows.reduce((a, r, i) => (typedR(r) > 0.001 && num(r.o, 1) > 0.001 ? Math.max(a, F.pos[i] + 1) : a), 0)
  if (form !== 'strip' && form !== 'slim' && used > G.maxRows + 0.01) logOnce(`Ticket ${no} ${form} (${P ? 'phone' : 'desktop'}) shows ${Math.ceil(used)} rows, its box holds ${G.maxRows}`)
  const noW = String(no).length * 22 * 0.6
  const stW = status ? boldW(status, 19) + 18 : 0
  // a title the status would touch makes room for it
  const titleO = tx => (status && tx + textW(title, fs) > x1 - 20 - stW ? 1 - clamp(statusP * 2) : 1)
  const statusEl = (cx, cy) => {
    if (!status || !(statusP > 0.001)) return null
    const k = clamp(statusP), z = mix(1.35, 1, 1 - (1 - k) ** 3), closed = /^CLOSED/.test(status)
    return (
      <g opacity={clamp(k * 2)} transform={`translate(${cx} ${cy}) rotate(${closed ? -3 : 0}) scale(${z})`} data-obj="status">
        <rect x={-stW / 2} y="-14" width={stW} height="28" rx="5" fill={closed ? tint(OK, 18) : SURF} stroke={closed ? OK : SEC} strokeWidth="2.4" />
        <Txt x={0} y={7} s={19} w={900}>{status}</Txt>
      </g>
    )
  }
  const frame = (
    <g>
      {glowR(x0, y0, W, H, hi, 9, WARN, 4)}
      {(() => {
        // a ticket's notched ends (never a page's folded corner)
        const m = (y0 + y1) / 2, n = form === 'full' ? 0 : Math.min(8, H * 0.16)
        const d = n
          ? `M ${x0 + 8} ${y0} L ${x1 - 8} ${y0} Q ${x1} ${y0} ${x1} ${y0 + 8} L ${x1} ${m - n} A ${n} ${n} 0 0 0 ${x1} ${m + n} L ${x1} ${y1 - 8} Q ${x1} ${y1} ${x1 - 8} ${y1} L ${x0 + 8} ${y1} Q ${x0} ${y1} ${x0} ${y1 - 8} L ${x0} ${m + n} A ${n} ${n} 0 0 0 ${x0} ${m - n} L ${x0} ${y0 + 8} Q ${x0} ${y0} ${x0 + 8} ${y0} Z`
          : `M ${x0 + 8} ${y0} L ${x1 - 8} ${y0} Q ${x1} ${y0} ${x1} ${y0 + 8} L ${x1} ${y1 - 8} Q ${x1} ${y1} ${x1 - 8} ${y1} L ${x0 + 8} ${y1} Q ${x0} ${y1} ${x0} ${y1 - 8} L ${x0} ${y0 + 8} Q ${x0} ${y0} ${x0 + 8} ${y0} Z`
        return <path d={d} fill={SURF} fillOpacity={1 - 0.6 * clamp(ghost)} stroke={ghost > 0.5 ? SEC : PRI} strokeWidth="2.2" strokeDasharray={ghost > 0.5 ? '7 6' : undefined} />
      })()}
      {form === 'full' && (P ? <line x1={x0} y1={y0 + 39} x2={x1} y2={y0 + 39} stroke={SEC} strokeWidth="1.8" strokeDasharray="3 5" /> : <line x1={x0} y1={y0 + 49.5} x2={x1} y2={y0 + 49.5} stroke={SEC} strokeWidth="1.8" strokeDasharray="3 5" />)}
    </g>
  )
  const rowAt = (r, i, y) => {
    const p = typedR(r)
    if (!(p > 0.001)) return null
    const ro = clamp(num(r.o, 1)) * (1 - (F.hide[i] || 0))
    if (!(ro > 0.001)) return null
    const oneCol = !r.k && r.k !== ''
    return (
      <g key={i}>
        {sheetRow(r.k === '' ? { ...r, k: null } : r, 'r', y, ro, { P, x0, x1, kx: r.k === '' ? G.vx : G.kx, vx: oneCol ? G.kx : G.vx, fs, who: `Ticket ${no} ${form}` })}
        {r.note && <Txt x={r.k ? G.vx : G.kx} y={y + 22} s={19} w={600} anchor="start" fill={WARN} o={ro * num(r.noteP, 1)}>{r.note}</Txt>}
      </g>
    )
  }
  let head, body = null
  if (form === 'slim') {
    const s = 22, step = 28, sx = x1 - 14 - 7 * step - s, cy = (y0 + y1) / 2
    head = (
      <g>
        <Txt x={x0 + 18} y={cy + 8} s={fs} w={800} anchor="start" mono>{typ(no, noP)}</Txt>
        {title && !P && <Txt x={x0 + 18 + String(no).length * fs * 0.6 + 16} y={cy + 7} s={fs} w={600} anchor="start" fill={SEC}>{typ(title, titleP)}</Txt>}
        {status && statusEl(P ? x0 + 30 + String(no).length * fs * 0.6 + stW / 2 : sx - 16 - stW / 2, cy)}
        {TICKET_STAGES.map((_, i) => <StampBox key={i} x={sx + i * step} y={cy - s / 2} s={s} p={stampOf(i)} on={at === i ? 1 : 0} hi={at8(stageHi, i)} o={stO} />)}
      </g>
    )
  } else if (form === 'strip') {
    let k = -1
    rows.forEach((r, i) => { if (typedR(r) > 0.001 && num(r.o, 1) > 0.001) k = i })
    const nW = String(no).length * fs * 0.6 + 20
    const chip = noP > 0.001 && <g><rect x={x0 + 14} y={P ? y0 + 8 : (y0 + y1) / 2 - 16} width={nW} height={P ? 28 : 32} rx="6" fill={tint(PURPLE, 14)} stroke={PURPLE} strokeWidth="2" opacity={clamp(noP * 2)} /><Txt x={x0 + 24} y={P ? y0 + 29 : (y0 + y1) / 2 + 7} s={fs} w={800} anchor="start" mono>{typ(no, noP)}</Txt></g>
    head = <g>{chip}{title && P && <Txt x={x0 + 14 + nW + 12} y={y0 + 29} s={fs} w={600} anchor="start" fill={SEC} o={titleO(x0 + 14 + nW + 12)}>{typ(title, titleP)}</Txt>}{status && statusEl(x1 - 16 - stW / 2, P ? y0 + 22 : (y0 + y1) / 2)}</g>
    const rx = P ? x0 + 18 : x0 + 14 + nW + 20
    body = rows.map((r, i) => {
      if (!(typedR(r) > 0.001) || !(num(r.o, 1) > 0.001)) return null
      if (r.o == null && i !== k) return null
      return sheetRow({ ...r, k: r.k || null }, i, G.first, clamp(num(r.o, 1)), { P, x0: P ? x0 : rx - 24, x1: status && !P ? x1 - stW - 20 : x1, kx: rx, vx: rx + (r.k ? (keyW ?? textW(r.k, fs) + 14) : 0), fs, who: `Ticket ${no} strip` })
    })
  } else {
    const y = form === 'full' ? y0 + (P ? 28 : 21.5) : y0 + (H > 90 ? 30 : 23)
    const under = form === 'full' && !P
    head = (
      <g>
        <Txt x={x0 + 18} y={y} s={form === 'full' ? 22 : fs} w={800} anchor="start" mono>{typ(no, noP)}</Txt>
        {title && <Txt x={under ? x0 + 18 : x0 + 18 + (form === 'full' ? noW : String(no).length * fs * 0.6) + 14} y={under ? y0 + 42.8 : y} s={fs} w={600} anchor="start" fill={SEC} o={under ? 1 : titleO(x0 + 18 + (form === 'full' ? noW : String(no).length * fs * 0.6) + 14)}>{typ(title, titleP)}</Txt>}
        {status && statusEl(x1 - 12 - stW / 2, form === 'full' ? y0 + (P ? 21 : 18) : y - 7)}
      </g>
    )
    body = (
      <g>
        {rows.map((r, i) => rowAt(r, i, G.y(F.pos[i])))}
        {F.lines.map((l, j) => (l.o > 0.001 ? <g key={`f${j}`} opacity={l.o}>{glowR(x0 + 12, G.y(l.slot) - fs - 3, W - 24, fs + 12, l.hi, 7, WARN, 1)}<Txt x={G.kx} y={G.y(l.slot)} s={fs} w={700} anchor="start" fill={SEC}>{l.text}</Txt></g> : null))}
      </g>
    )
  }
  return (
    <g opacity={o * mix(1, 0.4, clamp(dim))} data-obj="ticket">
      {frame}
      {head}
      {ghost < 0.5 && body}
      {form === 'full' && stO > 0.001 && TICKET_STAGES.map((n, i) => {
        const S = stampGeo(P, i)
        return (
          <g key={n} opacity={stO}>
            <StampBox x={S.box[0]} y={S.box[1]} p={stampOf(i)} on={at === i ? 1 : 0} hi={at8(stageHi, i)} />
            {(!P || at === i) && stageNames > 0.001 && <Txt x={S.name[0]} y={S.name[1]} s={fs} w={at === i ? 800 : 700} anchor={S.name[2]} fill={P || at === i || stampOf(i) > 0.5 ? PRI : SEC} o={stageNames}>{n}</Txt>}
          </g>
        )
      })}
      {children}
    </g>
  )
}

// ====================================================================================================================
// ConfigCard
// ====================================================================================================================
// configH(lines) → 52 + 28 per line: 80 for one, 136 for three, 220 for six
export const configH = n => 52 + 28 * n
// ConfigCard({ P, x, y (top left), w, h, name, nameO, tag, tagO, lines [text], n (how many line slots when `lines` is empty), p (0..1 types all) | ps [per line], hi, his [per line], o,
//   faded, star (0..1), starAt [x, y], gap [per line 0..1], bars [per line 0..1] | 1, lose [per line 0..1] | n, rise [per line 0..1] | n, diff [per line 0..1], time, dash (0..1: the empty
//   place), mini })
// - a tab with the device's name, up to 6 mono lines (19, pitch 28), a tag pill at the header's right end; w must hold the longest line (11.4 a character + 32).
// - gap = a dashed amber empty line ("missing"); bars = a gray bar instead of the text; lose = the line falls away (28 down, tilts, fades); rise = the
//   line arrives from below (its value goes 0 → 1); diff = an amber bar at the line's left.
// - mini (automatic under 150 wide): no texts inside, a small tab and bars; the scene writes the name beside it.
export function ConfigCard({ P, x, y, w = 200, h, name, nameO = 1, tag, tagO = 1, lines = [], n, p = 1, ps, hi = 0, his, o = 1, faded = 0, star = 0, gap = [], bars = [], lose, rise, diff = [], time, timeO = 1, dash = 0, mini, children }) {
  if (!(o > 0.001)) return null
  const count = Math.max(lines.length, n || 0, bars.length || 0, gap.length || 0)
  const H = h || configH(Math.max(1, count))
  const small = mini ?? w < 150
  if (count > 6) logOnce(`ConfigCard "${name}" has ${count} lines (6 at most)`)
  const hd = small ? 14 : 34
  const pt = small ? Math.min(20, (H - hd - 10) / Math.max(1, count || 3)) : 28
  const total = lines.reduce((a, l) => a + String(l || '').length, 0)
  const starPts = r => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; return `${(q * Math.cos(a)).toFixed(1)},${(q * Math.sin(a)).toFixed(1)}` }).join(' ')
  const slots = small ? count || 3 : count
  const tabW = Math.min(w * 0.42, 60)
  const fr = small
    ? `M ${x} ${y + 9} L ${x} ${y + 4} Q ${x} ${y} ${x + 4} ${y} L ${x + tabW - 6} ${y} L ${x + tabW} ${y + 9} L ${x + w - 5} ${y + 9} Q ${x + w} ${y + 9} ${x + w} ${y + 14} L ${x + w} ${y + H - 5} Q ${x + w} ${y + H} ${x + w - 5} ${y + H} L ${x + 5} ${y + H} Q ${x} ${y + H} ${x} ${y + H - 5} Z`
    : `M ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + H - 8} Q ${x + w} ${y + H} ${x + w - 8} ${y + H} L ${x + 8} ${y + H} Q ${x} ${y + H} ${x} ${y + H - 8} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} Z`
  return (
    <g opacity={o} data-obj="config card">
      <g opacity={mix(1, 0.35, clamp(faded))}>
        {glowR(x, y, w, H, hi, 8, WARN, 4)}
        <path d={fr} fill={dash > 0.5 ? 'none' : SURF} stroke={dash > 0.5 ? SEC : PRI} strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={dash > 0.5 ? '7 6' : undefined} />
        {!small && !(dash > 0.5) && <><path d={`M ${x} ${y + hd} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + hd} Z`} fill={tint(SEC, 15)} /><line x1={x} y1={y + hd} x2={x + w} y2={y + hd} stroke={PRI} strokeWidth="1.8" /><path d={fr} fill="none" stroke={PRI} strokeWidth="2.2" /></>}
        {!small && name && <Txt x={x + 14} y={y + 24} s={19} w={800} anchor="start" o={nameO}>{name}</Txt>}
        {!small && tag && <Tag x={x + w - 14} y={y + 24} text={tag} anchor="end" s={19} o={tagO} pad={6} />}
        {!small && time && <Txt x={x + w - 12} y={y + 24} s={19} w={600} anchor="end" fill={SEC} o={timeO}>{time}</Txt>}
        {Array.from({ length: slots }, (_, i) => {
          const text = String(lines[i] || '')
          const before = lines.slice(0, i).reduce((a, l) => a + String(l || '').length, 0)
          const lp = ps ? clamp(at8(ps, i)) : clamp(total ? (clamp(p) * total - before) / Math.max(1, text.length) : p)
          const ls = clamp(at8(lose, i)), rs = rise == null ? 1 : clamp(at8(rise, i))
          const b = small && !lines.length ? 1 : clamp(at8(bars, i)), g = clamp(at8(gap, i)), df = clamp(at8(diff, i))
          const by = y + hd + (small ? 6 : 0) + pt * i, base = by + (small ? pt * 0.7 : 24)
          const lx = x + (small ? 9 : 16), mw = w - (small ? 18 : 32)
          const lo = (1 - ls) * clamp(rs * 1.4)
          return (
            <g key={i}>
              {!small && glowR(x + 8, base - 19, w - 16, 26, at8(his, i), 5, WARN, 0)}
              {df > 0.001 && <rect x={x + 4} y={base - (small ? 8 : 18)} width="5" height={small ? 10 : 23} rx="2.5" fill={WARN} opacity={df} />}
              {g > 0.001 && <rect x={lx - (small ? 3 : 6)} y={base - (small ? 9 : 18)} width={mw + (small ? 6 : 12)} height={small ? 13 : 24} rx="5" fill={tint(WARN, 10)} stroke={WARN} strokeWidth="2.2" strokeDasharray="7 5" opacity={g} />}
              {lo > 0.001 && g < 0.999 && (
                <g opacity={lo * (1 - g)} transform={ls > 0.001 || rs < 0.999 ? `translate(0 ${(30 * ls * ls + 26 * (1 - rs)).toFixed(1)}) rotate(${(7 * ls * (i % 2 ? -1 : 1)).toFixed(1)} ${lx} ${base})` : undefined}>
                  {b > 0.001 && <rect x={lx} y={base - (small ? 8 : 14)} width={mw * [0.92, 0.7, 0.84, 0.6, 0.78, 0.66][i % 6] * (small ? 1 : clamp(p * 1.2))} height={small ? Math.min(8, pt * 0.55) : 14} rx="3" fill={tint(SEC, 48)} opacity={b} />}
                  {!small && b < 0.999 && text && <Txt x={lx} y={base} s={19} w={700} anchor="start" mono o={1 - b}>{typ(text, lp)}</Txt>}
                </g>
              )}
            </g>
          )
        })}
        {children}
      </g>
      {star > 0.001 && (() => { const sx = x + w - (small ? 8 : 6), sy = y + (small ? 12 : 4); return <g opacity={star} transform={`translate(${sx} ${sy}) scale(${mix(0.6, 1, clamp(star))})`} data-obj="star"><polygon points={starPts(16)} fill={PURPLE} stroke={BG} strokeWidth="2.4" strokeLinejoin="round" /></g> })()}
    </g>
  )
}
// the golden star alone, so it can travel from card to card
export function GoldStar({ x, y, s = 1, o = 1 }) {
  if (!(o > 0.001)) return null
  const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? 7.2 : 16; return `${(q * Math.cos(a)).toFixed(1)},${(q * Math.sin(a)).toFixed(1)}` }).join(' ')
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="star"><polygon points={pts} fill={PURPLE} stroke={BG} strokeWidth="2.4" strokeLinejoin="round" /></g>
}
