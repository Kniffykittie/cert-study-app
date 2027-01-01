'use client'
// Chapter 3.1 Part 1, scenes: sla-contract, uptime-steps, fifty-minutes, two-links, agreement-cards (the service-level
// agreement and its relatives). Plan: docs/video-plans/network-plus-3-1.md, scenes 16–20. Shared drawings: np-3-1.js
// (DocSheet, DocIcon, BinderTracker). Everything else here is local: the two ends of the internet line (HqBox,
// ProviderBox), the pizza, the ladder of nines, last month's calendar, the trench and the five agreement pictures.
// Red = a real fault the narration names (the line down, the Wednesday outage, both lines dug up); amber = a what-if, an
// allowance, "too long"; neutral ✕ = ruled out.
import { KIT, easeInOut, easeOut, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { StoryGlyph, partialPts, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { OkDot, PersonGlyph } from '@/components/guide/lessonAnims/np-2-3e'
import { OnPill, ShopGlyph } from '@/components/guide/lessonAnims/np-2-4'
import { BinderTracker, DocIcon, DocSheet, docGeo } from '@/components/guide/lessonAnims/np-3-1'

const { Txt, XBadge, Ring, tint, clamp, mix, bump, shake } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', OK = 'var(--success)', PURPLE = 'var(--purple-text)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)'
const LAMP = 'color-mix(in srgb, var(--warning) 32%, var(--text-primary))' // np-3-1's lamplight
const lin = x => x
// the width of a bold label, letter by letter (tags fit their words this way)
const EM = { f: 0.38, i: 0.28, j: 0.28, l: 0.28, r: 0.41, t: 0.38, m: 0.92, w: 0.84, 1: 0.47, ' ': 0.24, '.': 0.3, ',': 0.3, ':': 0.3, '·': 0.3, '’': 0.28, '“': 0.5, '”': 0.5, '/': 0.4, '*': 0.5, '-': 0.46, '%': 0.95, M: 0.92, W: 1.02, I: 0.29 }
const tw = (text, s) => String(text ?? '').split('').reduce((a, c) => a + s * (EM[c] ?? (/[a-z]/.test(c) ? 0.6 : 0.67)), 0)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const st = (c = PRI, w = 2.4) => ({ fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round', strokeLinejoin: 'round' })

// ---- cue helpers
const fi = (A, k, d = 0.35, delay = 0) => A.p(k, d, delay)
const fo = (A, k, d = 0.35, delay = 0) => 1 - A.p(k, d, delay)
const go = (A, k, d = 0.6, delay = 0) => A.p(k, d, delay, easeInOut)
const ty = (A, k, text, delay = 0) => A.p(k, Math.max(0.2, String(text).length / 34), delay, lin) // typing at 34 letters a second
const sec = (A, k) => { const s = A.since(k); return Number.isFinite(s) ? s : s > 0 ? 999 : -1 } // seconds since a cue, always finite
const gl = (A, k, hold = 1.5, delay = 0) => { const s = sec(A, k) - delay; return s < 0 || s > hold + 0.4 ? 0 : Math.min(clamp(s / 0.2), clamp((hold + 0.4 - s) / 0.4)) }

// ---- small local drawings
function Glow({ x, y, w, h, k, rx = 10, c = WARN, pad = 6 }) {
  if (!(k > 0.001)) return null
  const q = clamp(k), e = pad + 3 * q
  return (
    <g opacity={q}>
      <rect x={x - e} y={y - e} width={w + 2 * e} height={h + 2 * e} rx={rx + 4} fill={c} opacity="0.18" />
      <rect x={x - e} y={y - e} width={w + 2 * e} height={h + 2 * e} rx={rx + 4} fill="none" stroke={c} strokeWidth="2" opacity="0.85" />
    </g>
  )
}
// headquarters: two floors, flat roof, lamplit windows (the same building as the night scenes, icon size); x, y = its centre
function HqBox({ x, y, w = 112, h = 92, o = 1, hi = 0, cols = 4 }) {
  if (!(o > 0.001)) return null
  const x0 = x - w / 2, y0 = y - h / 2, cw = (w - 12) / cols, ww = Math.min(15, cw - 7), wh = Math.min(14, h * 0.17)
  return (
    <g opacity={o} data-obj="headquarters">
      <Glow x={x0} y={y0} w={w} h={h} k={hi} />
      <rect x={x0} y={y0} width={w} height={h} rx="3" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <line x1={x0} y1={y} x2={x0 + w} y2={y} stroke={PRI} strokeWidth="2" />
      {[0, 1].map(f => Array.from({ length: cols }, (_, i) => (f === 1 && i === Math.floor(cols / 2)
        ? <rect key={`${f}${i}`} x={x0 + 6 + cw * (i + 0.5) - 7} y={y0 + h - 26} width="14" height="26" fill={BG} stroke={PRI} strokeWidth="2" />
        : <rect key={`${f}${i}`} x={x0 + 6 + cw * (i + 0.5) - ww / 2} y={y0 + h * (f ? 0.66 : 0.18)} width={ww} height={wh} rx="1.5" fill={LAMP} opacity="0.9" />)))}
      <line x1={x0 - 8} y1={y0 + h} x2={x0 + w + 8} y2={y0 + h} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )
}
// the internet provider: an office with a mast
function ProviderBox({ x, y, w = 84, h = 72, o = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  const x0 = x - w / 2, y0 = y - h / 2 + 10, y1 = y0 + h - 10, mx = x + w * 0.24
  return (
    <g opacity={o} data-obj="provider">
      <Glow x={x0} y={y0 - 30} w={w} h={y1 - y0 + 30} k={hi} />
      <g {...st(PRI, 2.2)}><path d={`M ${mx - 9} ${y0} L ${mx} ${y0 - 26} L ${mx + 9} ${y0} M ${mx - 5} ${y0 - 11} L ${mx + 5} ${y0 - 11}`} /><path d={`M ${mx - 9} ${y0 - 20} A 11 11 0 0 1 ${mx - 9} ${y0 - 34} M ${mx + 9} ${y0 - 20} A 11 11 0 0 0 ${mx + 9} ${y0 - 34}`} /></g>
      <circle cx={mx} cy={y0 - 27} r="3" fill={PRI} />
      <rect x={x0} y={y0} width={w} height={y1 - y0} rx="3" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      {[0, 1].map(r => [0, 1, 2].map(i => <rect key={`${r}${i}`} x={x0 + 11 + i * ((w - 22) / 3) + 3} y={y0 + 9 + r * ((y1 - y0) / 2 - 2)} width={(w - 22) / 3 - 6} height={(y1 - y0) / 2 - 14} rx="1.5" fill={SEC} opacity="0.55" />))}
      <line x1={x0 - 8} y1={y1} x2={x0 + w + 8} y2={y1} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )
}
// a speech bubble; tail = the point it comes from
function Bubble({ x, y, text, o = 1, tail, tone, strike = 0, s = 20, hi = 0 }) {
  if (!(o > 0.001)) return null
  const w = tw(text, s) + 26, h = s + 16, x0 = x - w / 2, y0 = y - h / 2, c = tone === 'warn' ? WARN : PRI
  const [tx, ty0] = tail || [x, y + h], up = ty0 < y, by = up ? y0 + 1 : y0 + h - 1
  const bx = clamp(tx, x0 + 18, x0 + w - 18)
  return (
    <g opacity={o} data-obj="bubble">
      <Glow x={x0} y={y0} w={w} h={h} k={hi} />
      <rect x={x0} y={y0} width={w} height={h} rx="11" fill={SURF} stroke={c} strokeWidth="2.2" />
      <path d={`M ${bx - 7} ${by} L ${tx} ${ty0} L ${bx + 7} ${by}`} fill={SURF} stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
      <Txt x={x} y={y + s * 0.36} s={s} w={800}>{text}</Txt>
      {strike > 0.001 && <line x1={x0 + 8} y1={y} x2={mix(x0 + 8, x0 + w - 8, clamp(strike))} y2={y} stroke={PRI} strokeWidth="3" />}
    </g>
  )
}
// a rounded tag; y = its vertical centre
function Tag({ x, y, text, o = 1, p = 1, s = 19, tone, hi = 0, anchor = 'middle', dash, fill }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const w = tw(text, s) + 22, h = s + 12, x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
  const c = tone === 'warn' ? WARN : tone === 'fault' ? FAULT : tone === 'ok' ? OK : tone === 'sec' ? SEC : PRI
  return (
    <g opacity={o} data-obj="tag">
      <Glow x={x0} y={y - h / 2} w={w} h={h} k={hi} pad={4} />
      <rect x={x0} y={y - h / 2} width={w} height={h} rx="8" fill={fill || (tone === 'warn' ? tint(WARN, 14) : SURF)} stroke={c} strokeWidth="2" strokeDasharray={dash ? '6 5' : undefined} />
      <Txt x={x0 + 11} y={y + s * 0.36} s={s} w={800} anchor="start">{typ(text, p)}</Txt>
    </g>
  )
}
const Line = ({ x, y, text, p = 1, o = 1, s = 20, w = 700, anchor = 'middle', fill = PRI, hi = 0 }) => {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const W = tw(text, s) * (w >= 900 ? 1.06 : 1), x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  // typed from its own left edge, so a centred line doesn't wander while it types
  return <g opacity={o}><Glow x={x0} y={y - s * 0.86} w={W} h={s * 1.1} k={hi} pad={3} rx={5} /><Txt x={p < 1 && anchor === 'middle' ? x0 : x} y={y} s={s} w={w} anchor={p < 1 && anchor === 'middle' ? 'start' : anchor} fill={fill}>{typ(text, p)}</Txt></g>
}
const Person = ({ x, y, s = 1.5, o = 1, hi = 0, c = PRI }) => (o > 0.001 ? <g opacity={o} data-obj="person">{hi > 0.001 && <circle cx={x} cy={y} r={20 * s} fill={WARN} opacity={0.28 * hi} />}<PersonGlyph x={x} y={y} s={s} c={c} /></g> : null)
const Wrench = ({ x, y, s = 1, o = 1, rot = 0, c = PRI }) => (o > 0.001 ? <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} data-obj="wrench"><path d="M -4 -4 L -13 -13 M -4 -4 L 11 11" stroke={c} strokeWidth="6" strokeLinecap="round" /><path d="M -18 -8 A 8.5 8.5 0 1 1 -8 -18" fill="none" stroke={c} strokeWidth="4.6" strokeLinecap="round" /></g> : null)
// an open palm, held up: "stop until …"
const Palm = ({ x, y, s = 1, o = 1, hi = 0, c = PRI }) => (o > 0.001 ? (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="hand">
    {hi > 0.001 && <circle r="28" fill={WARN} opacity={0.3 * hi} />}
    <path d="M -10 6 L -10 -9 A 2.8 2.8 0 0 1 -4.6 -9 L -4.6 -14 A 2.8 2.8 0 0 1 1 -14 L 1 -13 A 2.8 2.8 0 0 1 6.6 -12 L 6.6 -7 A 2.7 2.7 0 0 1 12 -7 L 12 8 Q 12 20 1 20 Q -6 20 -10 13 L -17 4 A 2.9 2.9 0 0 1 -12.6 0.4 Z" fill={SURF} stroke={c} strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M -4.6 -9 L -4.6 1 M 1 -12 L 1 1 M 6.6 -7 L 6.6 1" {...st(c, 2)} />
  </g>
) : null)
const Clock = ({ x, y, r = 16, turn = 0, o = 1, hi = 0 }) => {
  if (!(o > 0.001)) return null
  const a = turn * Math.PI * 2 - Math.PI / 2, b = a / 12 - Math.PI / 3
  return (
    <g opacity={o} data-obj="clock">
      {hi > 0.001 && <circle cx={x} cy={y} r={r + 8} fill={WARN} opacity={0.3 * hi} />}
      <circle cx={x} cy={y} r={r} fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <path d={`M ${x} ${y} L ${x + Math.cos(b) * r * 0.45} ${y + Math.sin(b) * r * 0.45} M ${x} ${y} L ${x + Math.cos(a) * r * 0.72} ${y + Math.sin(a) * r * 0.72}`} {...st(PRI, 2.6)} />
    </g>
  )
}
// the tracker of the whole part: slots 1–4 are done, slot 5 is this file's; phones get its pill for 2.5 s after `k`
const Track = ({ A, P, k, fill = 0, o = 1, laneO = 1, fk }) => (
  <BinderTracker P={P} o={o} laneO={laneO} fill={[1, 1, 1, 1, fill]} teaching={4} pulse={[0, 0, 0, 0, Math.max(k ? gl(A, k, 1.6) : 0, fk ? gl(A, fk, 1.4) : 0)]} pPillO={P ? Math.max(k ? gl(A, k, 2.5) : 0, fk ? fi(A, fk, 0.2) : 0) : 0} />
)

// ====================================================================================================================
// 16 · sla-contract
// ====================================================================================================================
// the pizza box: `open` lifts the lid; the promise is printed on it, the last line is only a squiggle (the fine print)
function PizzaBox({ x, y, w, h, o = 1, open = 0, print = 0, lens = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  const x0 = x - w / 2, y0 = y - h / 2, lid = 1 - clamp(open * 1.6)
  return (
    <g opacity={o} data-obj="pizza box">
      <Glow x={x0} y={y0} w={w} h={h} k={hi} />
      <rect x={x0} y={y0} width={w} height={h} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      {open > 0.001 && (
        <g opacity={clamp(open * 2 - 0.6)}>
          <circle cx={x} cy={y} r={h * 0.41} fill={tint(WARN, 34)} stroke={PRI} strokeWidth="2.4" />
          <path d={[0, 1, 2].map(i => { const a = (i * Math.PI) / 3 + 0.3, r = h * 0.41; return `M ${x - r * Math.cos(a)} ${y - r * Math.sin(a)} L ${x + r * Math.cos(a)} ${y + r * Math.sin(a)}` }).join(' ')} {...st(PRI, 1.8)} />
          {[[-0.18, -0.2], [0.2, -0.12], [0.02, 0.22], [-0.24, 0.12]].map(([a, b], i) => <circle key={i} cx={x + a * h} cy={y + b * h} r="4.5" fill={PRI} opacity="0.75" />)}
        </g>
      )}
      {lid > 0.001 && (
        <g opacity={lid} transform={open > 0.001 ? `translate(0 ${-h * 0.4 * clamp(open * 1.6)})` : undefined}>
          <rect x={x0 + 1} y={y0 + 1} width={w - 2} height={h - 2} rx="5" fill={SURF} stroke={SEC} strokeWidth="1.6" />
          <path d={`M ${x0 + 12} ${y0 + 6} L ${x0 + w - 12} ${y0 + 6}`} stroke={SEC} strokeWidth="1.6" />
          <Txt x={x} y={y0 + h * 0.37} s={21} w={800}>{typ('30 min,', print * 2)}</Txt>
          <Txt x={x} y={y0 + h * 0.62} s={21} w={800}>{typ('or it’s free', print * 2 - 1)}</Txt>
          <path d={`M ${x - w * 0.3} ${y0 + h - 16} q 5 -5 10 0 t 10 0 t 10 0 t 10 0 t 10 0 t 10 0 t 10 0 t 10 0 t 10 0`} {...st(SEC, 1.8)} />
          <StoryGlyph kind="magnifier" x={x - w * 0.3 + 34} y={y0 + h - 12} s={1.25} o={lens} />
        </g>
      )}
    </g>
  )
}
// the app's delivery tracker: four stops, the third one now
function AppTracker({ x, y, w = 180, o = 1, k = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  const x0 = x - w / 2, xs = [0, 1, 2, 3].map(i => x0 + 24 + (i * (w - 48)) / 3), at = mix(xs[0], xs[2], clamp(k))
  return (
    <g opacity={o} data-obj="app tracker">
      <Glow x={x0} y={y - 22} w={w} h={44} k={hi} />
      <rect x={x0} y={y - 22} width={w} height="44" rx="10" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <line x1={xs[0]} y1={y} x2={xs[3]} y2={y} stroke={SEC} strokeWidth="3" />
      <line x1={xs[0]} y1={y} x2={at} y2={y} stroke={OK} strokeWidth="4" />
      {xs.map(xx => <circle key={xx} cx={xx} cy={y} r="7" fill={xx <= at + 1 ? OK : SURF} stroke={xx <= at + 1 ? OK : SEC} strokeWidth="2.4" />)}
    </g>
  )
}
// the party: three hats behind a table; `sad` droops the hats and leaves the plate empty
function Party({ x, y, o = 1, sad = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="party table">
      {[-46, 0, 46].map((dx, i) => (
        <g key={dx} transform={`translate(${dx} ${mix(0, 12, sad)}) rotate(${mix(0, [-46, 52, 50][i], sad)} 0 0)`}>
          <path d="M -13 0 L 0 -34 L 13 0 Z" fill={sad > 0.5 ? SURF : tint('var(--accent-purple)', 34)} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M -8.5 -11 L 8.5 -11 M -4.5 -22 L 4.5 -22" {...st(PRI, 1.8)} />
          <circle cx="0" cy="-37" r="4" fill={PRI} />
        </g>
      ))}
      <path d="M -78 14 L 78 14 M -62 14 L -62 46 M 62 14 L 62 46" {...st(PRI, 3)} />
      <ellipse cx="0" cy="26" rx="25" ry="7" fill={SURF} stroke={PRI} strokeWidth="2.2" opacity={sad} />
    </g>
  )
}
function Bill({ x, y, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="bill">
      <path d="M -24 -32 L 24 -32 L 24 30 L 16 24 L 8 30 L 0 24 L -8 30 L -16 24 L -24 30 Z" fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M -14 -20 L 14 -20 M -14 -10 L 8 -10" {...st(SEC, 2.2)} />
      <circle cx="10" cy="7" r="9" fill={tint(OK, 24)} stroke={OK} strokeWidth="2" /><path d="M 5 7 L 15 7" {...st(PRI, 2.4)} />
    </g>
  )
}
function LostAfternoon({ x, y, o = 1, k = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="calendar">
      <rect x="-76" y="-54" width="152" height="112" rx="8" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <rect x="-76" y="-54" width="152" height="20" rx="8" fill={tint(SEC, 30)} stroke={PRI} strokeWidth="2.2" />
      <path d="M -40 -62 L -40 -46 M 40 -62 L 40 -46" {...st(PRI, 4)} />
      {[0, 1, 2, 3, 4, 5].map(i => { const xx = i % 2 ? 6 : -66, yy = -20 + Math.floor(i / 2) * 26, q = clamp(k * 6 - i); return <g key={i}><rect x={xx} y={yy - 8} width="60" height="17" rx="4" fill={tint(SEC, 24)} /><path d={`M ${xx - 2} ${yy + 6} L ${xx - 2 + 64 * q} ${yy + 6 - 11 * q}`} {...st(PRI, 2.8)} opacity={q > 0 ? 1 : 0} /></g> })}
    </g>
  )
}

const SLA_ROWS = [['availability', '99.9% a month'], ['response', '15 min'], ['resolution', '4 h'], ['latency', '< 30 ms'], ['loss', '< 0.1%'], ['support', '24×7'], ['report', 'monthly'], ['if missed', 'credits']]
const slaBox = P => (P ? [28, 234, 512, 602] : [270, 84, 690, 484])
// the two signatures, clear of both the last row and the sheet's bottom edge
const Signatures = ({ box: [x0, , x1, y1], p }) => (p > 0.001 ? [x0 + 30, x1 - 160].map((sx, i) => (
  <g key={i} data-obj="signature">
    <path d={`M ${sx} ${y1 - 13} L ${sx + 130} ${y1 - 13}`} stroke={SEC} strokeWidth="1.6" />
    <path d={i ? `M ${sx + 12} ${y1 - 17} q 6 -7 11 -1 q 5 4 9 -3 q 6 -4 10 2 q 8 4 14 -2 l 16 1` : `M ${sx + 12} ${y1 - 17} q 4 -7 10 -3 q 2 5 9 0 q 9 -6 12 1 q 5 4 12 -1 q 8 -2 14 2`} fill="none" stroke={PURPLE} strokeWidth="2.2" strokeLinecap="round" pathLength="1" strokeDasharray={`${clamp(p * 2 - i)} 1`} />
  </g>
)) : null)
function SlaContract({ A, P }) {
  const b = A.b, t = A.t, RM = A.reduced
  const E = P
    ? { hq: [90, 150, 96, 72], pv: [452, 150, 72, 64], ly: 150, hx: 140, px: 414, bad: 170, lab: 212, ph: [176, 104], bub: [366, 98], bt: [428, 128], pers: [226, 190] }
    : { hq: [130, 240, 112, 92], pv: [830, 240, 88, 78], ly: 240, hx: 188, px: 784, bad: 225, lab: 314, ph: [130, 166], bub: [752, 160], bt: [806, 206], pers: [222, 352] }
  const box = slaBox(P)
  // the line: down from «down» until «fixed»; b5 replays it along the timeline
  const down = b === 0 ? fi(A, 'down0', 0.2) : b < 4 ? 1 : b === 4 ? fo(A, 'fixed4', 0.25) : b === 5 ? clamp(fi(A, 'apart5', 0.3) - fi(A, 'works5', 0.3) + fi(A, 'still5', 0.3) - fi(A, 'team5', 0.3)) : 0
  // the two ends step back for the pizza (phones: out) and come back for «your job» (phones: «stop»); the page is the pizza shop's then
  const back = P ? 'stop3' : 'job3', shop = b === 2 ? fi(A, 'pizza2', 0.3) : b === 3 ? fo(A, back, 0.3) : 0
  const ends = mix(1, P ? 0 : 0.15, shop)
  const page = b === 0 ? 0 : b === 1 ? fi(A, 'servicelevel1', 0.45, 0.35) : b === 5 ? fo(A, 'pair5', 0.4, 0.3) : b === 6 ? fi(A, 'rest6', 0.35, 0.25) : 1
  const rise = b === 1 ? 1 - fi(A, 'servicelevel1', 0.6, 0.35) : 0
  const four = b < 4 || (b === 4 && !A.on('ours4', 0.3))
  const pp = P ? 76 : 80
  const PG = docGeo(P, { box, rows: 4, pitch: pp })
  // pizza words → rows (fly 0.55 s, then the row has them)
  const F = P ? { box: [152, 150, 212, 110], app: [398, 150, 176] } : { box: [142, 392, 208, 112], app: [142, 484, 180] }
  const FLY = [['target2', '30 minutes', [F.box[0], F.box[1] - 14]], ['tracker2', 'the app’s tracker', [F.app[0], F.app[1]]], ['free2k2', 'it’s free', [F.box[0], F.box[1] + 14]], ['storms2', 'storms', [F.box[0], F.box[1] + 44]]]
  const got = i => (b > 3 || b < 2 ? 0 : b === 3 ? shop : A.on(FLY[i][0], 0.6) ? 1 : 0) // the pizza words leave with the pizza shop
  const kA = ['target', 'measured by', 'if missed', 'doesn’t count']
  const kp = i => (i === 3 ? (b > 2 ? 1 : b === 2 ? ty(A, 'storms2', kA[3]) : 0) : b > 1 ? 1 : b === 1 ? ty(A, ['level1', 'measured1', 'happens1'][i], kA[i]) : 0)
  const hA = i => (b === 2 ? (i === 1 ? gl(A, 'meas2', 1.2) : i === 3 ? fi(A, 'count2', 0.25) : got(i) ? gl(A, FLY[i][0], 0.6, 0.6) : 0) : 0)
  const rowsA = kA.map((k, i) => ({ k, v: FLY[i][1], kP: kp(i), p: got(i), hi: hA(i) }))
  const g6 = (k, i) => { const v = SLA_ROWS[i][1]; return b < 6 ? 0 : Math.max(0, ty(A, k, SLA_ROWS[i][0] + v)) }
  const pB = [
    b > 4 ? 1 : ty(A, 'availability4', SLA_ROWS[0][0] + '99.9%') * (5 / 13) + ty(A, 'mo4', ' a month') * (8 / 13), b > 4 ? 1 : ty(A, 'response4', 'response15 min'), b > 4 ? 1 : ty(A, 'resolution4', 'resolution4 h'),
    g6('latency6', 3), g6('loss6', 4), g6('hours6', 5), g6('report6', 6), g6('credits6', 7),
  ]
  const hB = [b === 4 ? gl(A, 'availability4', 1) : 0, b === 4 ? gl(A, 'response4', 1) : b === 5 ? fi(A, 'pair5', 0.2) : 0, b === 4 ? gl(A, 'resolution4', 1) : b === 5 ? fi(A, 'pair5', 0.2) : 0, 0, 0, 0, 0, b === 6 ? fi(A, 'target6', 0.2) : 0]
  const kpB = i => (i === 0 && b === 4 ? ty(A, 'availability4', 'availability') : clamp(pB[i] * 1.4))
  const rowsB = SLA_ROWS.map(([k, v], i) => ({ k, v, p: pB[i], kP: kpB(i), hi: hB[i] }))
  const rowsNow = four ? rowsA.map(r => ({ ...r, o: b === 4 ? fo(A, 'ours4', 0.3) : 1 })) : rowsB
  const longT = 'Service-level agreement', ourT = 'SLA: our internet line'
  const shopT = 'Pizza shop’s SLA', shopOn = (b === 2 && A.on('pizza2')) || (b === 3 && !A.on(back))
  const title = shopOn ? shopT : four ? longT : ourT, titleP = b === 2 && shopOn ? ty(A, 'pizza2', shopT) : b === 1 ? ty(A, 'servicelevel1', longT, 0.5) : b === 4 && !four ? ty(A, 'ours4', ourT, 0.3) : 1
  // b5: the timeline
  const TL = P ? { a: [90, 246], m1: [90, 336], m2: [90, 556], z: [90, 600] } : { a: [124, 396], m1: [300, 396], m2: [700, 396], z: [840, 396] }
  const tl = b === 5 ? go(A, 'apart5', 0.9) : b === 6 ? 1 : 0, tlO = b === 5 ? mix(1, 0.4, fi(A, 'team5')) : b === 6 ? fo(A, 'rest6', 0.25) * 0.4 : 0
  const head = b === 5 ? (() => { const q1 = go(A, 'answered5', 0.7), q2 = go(A, 'works5', 0.8), q3 = go(A, 'still5', 0.6); const f = u => (P ? mix(TL.a[1], TL.m1[1], u) : mix(TL.a[0], TL.m1[0], u)); const m = P ? 1 : 0; return mix(mix(f(q1), TL.m2[m], q2), mix(TL.m1[m], TL.m2[m], 0.14), q3) })() : 0
  const G8 = docGeo(P, { box, rows: 8, pitch: P ? 36 : 40 })
  const CH = [['pair5', 1, 'response', '15 min · response: acknowledged', TL.m1, 'answered5'], ['pair5', 2, 'resolution', '4 h · resolution: works again', TL.m2, 'works5']]
  const team = b === 5 ? fi(A, 'team5', 0.35) : b === 6 ? fo(A, 'rest6', 0.25) : 0
  // b6: what travels on the line (behind the page, so only the two stubs show it on desktop)
  const latQ = b === 6 ? clamp(sec(A, 'latency6') / 1.3) : 0, latOn = b === 6 && sec(A, 'latency6') > 0 && sec(A, 'latency6') < 2.4
  const lossS = b === 6 ? sec(A, 'loss6') : -1
  const coin = b === 6 ? clamp((sec(A, 'credits6') - 0.1) / 1.5) : 0
  const rep = b === 6 ? go(A, 'report6', 1.1) : 0
  const midY = P ? 196 : 412
  // the first beat stands lower in the empty frame and moves up to make room for the page
  const dy = (P ? 130 : 56) * (b === 0 ? 1 : b === 1 ? 1 - go(A, 'servicelevel1', 0.6) : 0)
  return (
    <g>
      <Track A={A} P={P} k={b === 0 ? 'promise0' : undefined} />
      <g transform={dy > 0.01 ? `translate(0 ${dy})` : undefined}>
      {/* ---- the internet line and its two ends */}
      {ends > 0.001 && (
        <g opacity={ends}>
          <line x1={E.hx} y1={E.ly} x2={E.px} y2={E.ly} stroke={SEC} strokeWidth="7" strokeLinecap="round" opacity={mix(1, 0.4, down)} />
          <line x1={E.hx} y1={E.ly} x2={E.px} y2={E.ly} stroke={down > 0.5 ? BG : PRI} strokeWidth="2.4" strokeDasharray={down > 0.5 ? '8 8' : undefined} />
          {/* the line works: traffic runs on it until it goes down */}
          {b === 0 && !RM && down < 1 && [0, 1, 2].map(i => { const q = (t * 0.3 + i / 3) % 1; return <circle key={i} cx={mix(E.hx, E.px, i === 1 ? 1 - q : q)} cy={E.ly} r="6.5" fill={LAMP} stroke={BG} strokeWidth="2" opacity={(1 - down) * clamp(q * 8) * clamp((1 - q) * 8)} /> })}
          {/* b0: the call travels to the provider */}
          {b === 0 && !RM && [0, 0.35, 0.7].map(d => { const q = (sec(A, 'call0') - d) / 0.9; return q > 0 && q < 1 ? <circle key={d} cx={mix(E.ph[0] + 26, E.pv[0] - 20, q)} cy={mix(E.ph[1], E.ly - (P ? 44 : 60), q) - 30 * Math.sin(Math.PI * q)} r="5" fill={PRI} opacity={bump(q, 1)} /> : null })}
          {latOn && <circle cx={mix(E.hx, E.px, latQ)} cy={E.ly} r="8" fill={PRI} stroke={BG} strokeWidth="2" opacity={1 - clamp((sec(A, 'latency6') - 1.3) / 0.3)} />}
          {lossS > 0 && Array.from({ length: 10 }, (_, i) => {
            const q = (lossS - i * 0.13) / 1.2, drop = i === 5, at = P ? 0.4 : 0.93
            if (q < 0 || (q > 1 && !drop)) return null
            const x = mix(E.hx, E.px, drop ? Math.min(q, at) : q), f = drop ? clamp((q - at) * 2.2) : 0
            return <circle key={i} cx={x} cy={E.ly + 34 * f * f} r="6.5" fill={drop && f > 0 ? WARN : PRI} stroke={BG} strokeWidth="2" opacity={1 - clamp(f * 2 - 1)} />
          })}
          {coin > 0 && <circle cx={mix(E.px + 10, E.hx - 10, easeInOut(coin))} cy={E.ly} r="14" fill={SURF} opacity={coin < 1 ? 1 : 0} />}
          {coin > 0 && <StoryGlyph kind="coin" x={mix(E.px + 10, E.hx - 10, easeInOut(coin))} y={E.ly} s={1.1} o={coin < 1 ? 1 : 0} />}
          {rep > 0 && rep < 1 && !P && <DocIcon kind="sla" x={mix(740, 130, rep)} y={398} s={1.1} />}
          <HqBox x={E.hq[0]} y={E.hq[1]} w={E.hq[2]} h={E.hq[3]} hi={b === 4 ? gl(A, 'ours4', 1.5) : b === 6 ? gl(A, 'credits6', 1, 1.5) : 0} />
          <Txt x={E.hq[0]} y={E.lab} s={P ? 19 : 20}>headquarters</Txt>
          <ProviderBox x={E.pv[0]} y={E.pv[1]} w={E.pv[2]} h={E.pv[3]} o={1 - team} hi={b === 0 ? gl(A, 'promise0', 1.6) : 0} />
          <Txt x={E.pv[0] - (P ? 6 : 0)} y={E.lab} s={P ? 19 : 20} o={1 - team}>{P ? 'provider' : 'internet provider'}</Txt>
          <g transform={b === 0 ? `translate(${shake(sec(A, 'down0'), 4)} 0)` : undefined}><XBadge x={E.bad} y={E.ly} s={1 + 0.35 * (b === 3 ? bump(sec(A, back), 0.5) + bump(sec(A, back) - 0.6, 0.5) : 0)} o={down} /></g>
          {b === 3 && <Ring x={E.bad} y={E.ly} s={sec(A, back)} r={22} color={FAULT} reduced={RM} />}
          {/* b0 */}
          {b < 2 && <g opacity={b === 0 ? fi(A, 'call0', 0.25) : fo(A, 'servicelevel1')} transform={`translate(${E.ph[0] + (b === 0 ? shake(sec(A, 'call0'), 3, 1) : 0)} ${E.ph[1]}) scale(1.2)`} data-obj="phone"><circle r="24" fill={WARN} opacity={0.28 * gl(A, 'call0', 1.2)} /><Glyph kind="deskphone" c={PRI} /></g>}
          {b < 2 && <Bubble x={E.bub[0]} y={E.bub[1]} text={'“soon”'} tail={E.bt} o={b === 0 ? fi(A, 'soon0', 0.25) : fo(A, 'level1')} strike={b === 1 ? fi(A, 'servicelevel1', 0.4) : 0} />}
          {b < 2 && <Line x={P ? 270 : 480} y={P ? 258 : 204} text="soon = ?" s={36} w={900} o={b === 0 ? fi(A, 'tomorrow0', 0.25) : fo(A, 'servicelevel1', 0.3, 0.2)} />}
          {/* b3: still your job */}
          {b === 3 && <Person x={E.pers[0]} y={E.pers[1]} o={fi(A, 'job3', 0.25)} hi={fi(A, 'job3', 0.3)} s={P ? 1.3 : 1.6} />}
          {/* b4 */}
          {b === 4 && <g opacity={fi(A, 'mo4', 0.3)} transform={P ? 'translate(258 104) scale(1.1)' : 'translate(830 398) scale(2)'} data-obj="calendar"><circle r="24" fill={WARN} opacity={0.3 * gl(A, 'mo4', 1.6)} /><Glyph kind="calendar31" c={PRI} /></g>}
          {b === 4 && <Bubble x={P ? 372 : 772} y={E.bub[1]} text={P ? 'got it' : 'we got it'} tail={E.bt} o={fi(A, 'acknowledged4', 0.25)} />}
          <Wrench x={E.bad} y={E.ly} s={P ? 1.2 : 1.5} o={b === 4 ? fi(A, 'fixed4', 0.25) : b === 5 ? fo(A, 'pair5', 0.3) : 0} rot={90 + (b === 4 ? 22 * Math.sin(Math.min(Math.max(sec(A, 'fixed4'), 0), 0.9) * 14) : 0)} />
        </g>
      )}
      </g>
      {/* ---- b2/b3 pictures: the pizza, the app, the party, the bill, the lost afternoon */}
      {(b === 2 || b === 3) && (() => {
        const land = b === 2 ? A.p('pizza2', 0.45) : 1
        const out = P && b === 3 ? fo(A, 'stop3', 0.25) : 1
        const bill = b === 3 ? fi(A, 'credit3', 0.35) : 0, cal = b === 3 ? fi(A, 'appointments3', 0.3) : 0
        const pt = P ? [398, 152] : [826, 392]
        return (
          <g opacity={out}>
            <PizzaBox x={F.box[0]} y={F.box[1] - 40 * (1 - land)} w={F.box[2]} h={F.box[3]} o={land * (1 - bill)} print={b === 2 ? A.p('thirty2', 0.9, 0, lin) : 1} lens={b === 2 ? fi(A, 'fin2', 0.3) : fo(A, 'piz3', 0.2)} open={b === 3 ? go(A, 'piz3', 0.7) : 0} hi={b === 3 ? gl(A, 'piz3', 1.2) : 0} />
            <AppTracker x={F.app[0]} y={F.app[1]} w={F.app[2]} o={b === 2 ? fi(A, 'tracker2', 0.3) : fo(A, 'piz3', 0.3)} k={b === 2 ? A.p('tracker2', 1.4, 0, lin) : 1} hi={b === 2 ? gl(A, 'tracker2', 1.2) : 0} />
            {b === 3 && <Party x={pt[0]} y={pt[1]} o={fi(A, 'party3', 0.3) * (1 - cal)} sad={go(A, 'ruined3', 0.6)} />}
            {b === 3 && <Bill x={F.box[0]} y={F.box[1] - 8} o={bill} />}
            {b === 3 && <Line x={F.box[0]} y={F.box[1] + 50} text="a credit" o={bill} />}
            {b === 3 && <LostAfternoon x={pt[0]} y={pt[1] - 2} o={cal} k={A.p('appointments3', 0.7, 0.1, lin)} />}
          </g>
        )
      })()}
      {/* ---- the page */}
      <g transform={rise > 0.001 ? `translate(0 ${60 * rise})` : undefined}>
        <DocSheet P={P} o={page} box={box} kind="sla" title={title} titleP={titleP} rows={rowsNow} pitch={four ? pp : P ? 36 : 40} hi={b === 3 ? gl(A, 'expect3', 1.3) : 0}>
          {four && kA.map((k, i) => { const q = kp(i) * (1 - got(i)) * (b === 4 ? fo(A, 'ours4', 0.3) : 1); return q > 0.001 ? <line key={k} x1={PG.vx} y1={PG.y(i) + 3} x2={PG.x1 - 40} y2={PG.y(i) + 3} stroke={SEC} strokeWidth="2.2" strokeDasharray="7 6" opacity={q} /> : null })}
          <Signatures box={box} p={b === 1 ? A.p('written1', 1.1, 0, lin) : b === 0 ? 0 : 1} />
        </DocSheet>
      </g>
      {/* b2: the pizza words on their way to the page */}
      {b === 2 && FLY.map(([k, text, from], i) => { const q = go(A, k, 0.6); const side = P && i > 1 ? 4 * q * (1 - q) * 256 : 0 // phones: round the rows that already have their words
        return q > 0 && !got(i) ? <Tag key={k} x={mix(from[0], PG.vx + 60, q) + side} y={mix(from[1], PG.y(i) - 7, q)} text={text} tone="warn" /> : null })}
      {b === 3 && <Line x={P ? 36 : 480} y={P ? 628 : 510} anchor={P ? 'start' : 'middle'} text="leaves out: a guarantee" p={ty(A, 'stop3', 'leaves out: a guarantee')} w={800} />}
      {/* ---- b5: response and resolution, pulled apart */}
      {tlO > 0.001 && tl > 0.001 && (
        <g opacity={tlO} data-obj="timeline">
          <line x1={TL.a[0]} y1={TL.a[1]} x2={mix(TL.a[0], TL.z[0], tl)} y2={mix(TL.a[1], TL.z[1], tl)} stroke={SEC} strokeWidth="5" strokeLinecap="round" />
          {b === 5 && (() => { const s = sec(A, 'still5'); return s > 0 ? <line x1={TL.m1[0]} y1={TL.m1[1]} x2={TL.m2[0]} y2={TL.m2[1]} stroke={WARN} strokeWidth="8" strokeLinecap="round" opacity={RM || s > 3 ? 0.9 : 0.55 + 0.45 * Math.cos(s * 7)} /> : null })()}
          <g opacity={clamp(tl * 4)}><circle cx={TL.a[0]} cy={TL.a[1]} r="8" fill={PRI} /><Txt x={P ? 118 : TL.a[0]} y={P ? TL.a[1] + 7 : 450} s={20} anchor={P ? 'start' : 'middle'}>call</Txt></g>
          <Txt x={P ? 118 : 840} y={P ? 610 : 432} s={19} w={600} fill={SEC} anchor={P ? 'start' : 'end'} o={clamp(tl * 3 - 2)}>not to scale</Txt>
          {[TL.m1, TL.m2].map((m, i) => <circle key={i} cx={m[0]} cy={m[1]} r="10" fill={i ? tint(OK, 60) : SURF} stroke={PRI} strokeWidth="2.6" opacity={b === 5 ? fi(A, ['answered5', 'works5'][i], 0.25) : 1} />)}
          {b === 5 && A.on('apart5', 0.3) && <path d={P ? `M ${TL.a[0] - 14} ${head} l -15 -9 l 0 18 Z` : `M ${head} ${TL.a[1] + 14} l -9 15 l 18 0 Z`} fill={PRI} opacity={fi(A, 'apart5', 0.3, 0.3)} data-obj="now" />}
          <OkDot x={TL.m1[0]} y={TL.m1[1]} r={15} o={b === 5 ? fi(A, 'kept5', 0.2) : 1} />
        </g>
      )}
      {b === 5 && CH.map(([k, row, short, long, m, k2], i) => {
        const q = go(A, k, 0.8, 0.25), from = [G8.kx + 60, G8.y(row) - 7], to = P ? [118 + 60, m[1]] : [m[0], 344], full = fi(A, k2, 0.3), dim = mix(1, 0.4, fi(A, 'team5'))
        return A.on(k, 0.25) ? (
          <g key={short} opacity={dim}>
            <Tag x={mix(from[0], to[0], q)} y={mix(from[1], to[1], q)} text={short} o={(1 - full) * fi(A, k, 0.2, 0.25)} hi={i ? gl(A, 'pair5', 1) : gl(A, 'pair5', 1)} />
            <Line x={P ? 118 : m[0]} y={P ? m[1] + 7 : 350} anchor={P ? 'start' : 'middle'} text={long} p={ty(A, k2, long)} o={full} />
          </g>
        ) : null
      })}
      {/* your own team answers the clinic's tickets */}
      {team > 0.001 && (() => {
        const [cx, cy] = P ? [448, 146] : [830, 236], w = P ? 104 : 132, h = 28, up = b === 5 ? go(A, 'top5', 0.35) : 1, land = b === 5 ? fi(A, 'cli5', 0.35) : 1
        const ys = [cy - 34, cy, cy + 34], y1 = [mix(ys[0], ys[1], up), mix(ys[1], ys[0], up), ys[2]]
        return (
          <g opacity={team} data-obj="ticket pile">
            {[0, 2, 1].map(i => (
              <g key={i} transform={i === 1 ? `translate(${-26 * bump(up, 1)} 0)` : undefined}>
                <Glow x={cx - w / 2} y={y1[i] - h / 2} w={w} h={h} k={i === 1 && b === 5 ? Math.max(gl(A, 'cli5', 1.4), fi(A, 'top5', 0.2)) : 0} pad={3} />
                <rect x={cx - w / 2} y={y1[i] - h / 2} width={w} height={h} rx="5" fill={SURF} stroke={PRI} strokeWidth="2.2" />
                {i === 1 && land > 0.001 ? <Txt x={cx} y={y1[i] + 7} s={20} w={800} o={land}>15 min</Txt> : null}
                {(i !== 1 || land < 0.999) && <path d={`M ${cx - w / 2 + 12} ${y1[i]} l ${w * (i === 2 ? 0.45 : 0.6)} 0`} stroke={SEC} strokeWidth="6" strokeLinecap="round" opacity={i === 1 ? 0.6 * (1 - land) : 0.6} />}
              </g>
            ))}
            <Txt x={cx} y={E.lab} s={P ? 19 : 20}>your team</Txt>
          </g>
        )
      })()}
      {/* ---- b6: each row acts itself out beside the page */}
      {b === 6 && (
        <g>
          {(() => { const o = fi(A, 'latency6', 0.25) * fo(A, 'loss6', 0.3, -0.4), ms = Math.round(24 * latQ); return o > 0.001 ? <g opacity={o}><StoryGlyph kind="stopwatch" x={P ? 236 : 225} y={P ? 112 : 170} s={P ? 1 : 1.3} /><Line x={P ? 256 : 225} y={P ? 121 : 214} anchor={P ? 'start' : 'middle'} text={`${ms} ms`} w={800} /></g> : null })()}
          {(() => { const o = clamp((lossS - (P ? 1.1 : 1.8)) / 0.25) * fo(A, 'hours6', 0.3); return o > 0.001 ? <Tag x={P ? 262 : 730} y={P ? 200 : 296} text="lost" tone="warn" o={o} /> : null })()}
          <Clock x={P ? 270 : 738} y={P ? 108 : midY - 44} r={P ? 17 : 22} o={fi(A, 'hours6', 0.3) * (P ? fo(A, 'report6', 0.3) : 1)} turn={A.p('hours6', 1.6, 0.1, lin)} hi={gl(A, 'hours6', 1.4)} />
          <Person x={P ? 300 : 800} y={midY} s={P ? 1.2 : 1.7} o={fi(A, 'hours6', 0.3) * (P ? fo(A, 'report6', 0.3) : 1)} />
          <Person x={(P ? 350 : 872) + 30 * (1 - fi(A, 'escalate6', 0.5))} y={midY} s={P ? 1.2 : 1.7} o={fi(A, 'escalate6', 0.3) * (P ? fo(A, 'report6', 0.3) : 1)} hi={gl(A, 'escalate6', 1)} />
          {(() => { const q = go(A, 'slv6', 0.5), x = mix(P ? 300 : 800, P ? 350 : 872, q), y = midY - (P ? 30 : 42) - 8 * bump(q, 1), o = fi(A, 'hours6', 0.3) * (P ? fo(A, 'report6', 0.3) : 1); return o > 0.001 ? <g opacity={o} transform={`translate(${x} ${y})`} data-obj="ticket"><rect x="-14" y="-8" width="28" height="16" rx="3" fill={tint(WARN, 40)} stroke={PRI} strokeWidth="2" /><path d="M -8 0 L 6 0" {...st(PRI, 2)} /></g> : null })()}
          {rep > 0.001 && (P || rep >= 1) && <DocIcon kind="sla" x={P ? mix(390, 196, rep) : 130} y={P ? 104 : 398} s={P ? 0.95 : 1.1} hi={gl(A, 'report6', 0.8, 1)} />}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// 17 · uptime-steps
// ====================================================================================================================
const RUNGS = [['99%', '7.2 h', '3.65 days'], ['99.9%', '43.2 min', '8.76 h'], ['99.99%', '4.3 min', '52.6 min'], ['99.999%', '26 s', '5.3 min']]
function UptimeSteps({ A, P }) {
  const b = A.b, t = A.t
  const cells = Array.from({ length: 30 }, (_, i) => (P ? [40 + (i % 10) * 46, 96 + Math.floor(i / 10) * 38, 46, 32] : [60 + i * 28, 112, 28, 46]))
  const rows = P ? [[40, 96, 460, 32], [40, 134, 460, 32], [40, 172, 460, 32]] : [[60, 112, 840, 46]]
  const split = b === 0 ? fi(A, 'time0', 0.5) : 1
  const R = P ? { x0: 92, x1: 512, y: i => 394 + 58 * i, h: 52, lx: 106, mx: 222, yx: 372, s: 21 } : { x0: 200, x1: 770, y: i => 334 + 44 * i, h: 38, lx: 222, mx: 380, yx: 590, s: 23 }
  // ---- the share of the month that may be down (drawn about ten times bigger): 0.1% → 0.01% → 1%
  const share = b < 1 ? 0 : b === 1 ? 8 * fi(A, 'rest1', 0.5) : b === 2 ? mix(mix(8, 2.4, go(A, 'four2', 0.6)), 80, go(A, 'seven2', 0.45)) : mix(80, 8, go(A, '#3', 0.6, 0.2))
  const shareText = b < 2 ? '0.1% · drawn bigger' : b === 2 ? (A.on('seven2') ? '1% · drawn bigger' : A.on('four2') ? '0.01% · drawn bigger' : '0.1% · drawn bigger') : '0.1% · drawn bigger'
  const solid = b === 0 ? gl(A, 'always0', 1.6) : b === 1 ? A.p('pct1', 1, 0, lin) : 1
  const last = rows[rows.length - 1], sx1 = last[0] + last[2]
  const run = b === 1 ? clamp(sec(A, 'work1') / 1.3) : 0
  // ---- the sum lane
  const sumS = P ? 27 : 32, L1 = P ? 276 : 246, L2 = P ? 312 : 290, L3 = P ? 356 : 290
  const parts = [['thirty0', '30 days'], ['twentyfour0', ' × 24'], ['sixty0', ' × 60']]
  const sumText = b === 0 ? parts.map(([k, s]) => typ(s, ty(A, k, s))).join('') : ''
  const res = '= 43,200 min', resP = b === 0 ? ty(A, 'fortythree0', res) : 1
  const full = parts.map(x => x[1]).join(''), W1 = tw(full, sumS), W2 = tw(res, sumS) + 14, sx = P ? 40 : 480 - (W1 + W2) / 2
  const sumO = b === 0 ? 1 : b === 1 ? fo(A, 'rest1', 0.3) : 0
  // the decimal point: 43200. → 43.200 (three hops of 0.28 s), then the two zeros go
  const dg = ['4', '3', '2', '0', '0'], cw = P ? 24 : 30, hop = b === 1 ? clamp((sec(A, 'divide1') - 0.35) / 0.28, 0, 3) : 3, dx0 = P ? 60 : 620
  const px = (() => { const k = Math.floor(hop), f = hop - k; return [dx0 + (5 - k - easeInOut(f)) * cw - 1, -18 * Math.sin(Math.PI * f)] })()
  const settled = b === 1 ? clamp((sec(A, 'divide1') - 1.35) / 0.3) : 1
  const digO = b === 1 ? fi(A, 'divide1', 0.25) : b === 2 ? fo(A, '#2', 0.4, 0.3) : 0
  // ---- the ladder
  const lab = [b < 2 ? 0 : b === 2 ? fi(A, 'plain2', 0.25) : 1, b < 1 ? 0 : b === 1 ? ty(A, 'fortythree1', '99.9%') : 1, b < 2 ? 0 : b === 2 ? fi(A, 'lab2', 0.25) : 1, b < 3 ? 0 : fi(A, 'fivenines3', 0.3)]
  const mon = [b < 2 ? 0 : b === 2 ? fi(A, 'seven2', 0.3) : 1, b < 1 ? 0 : b === 1 ? ty(A, 'fortythree1', '43.2 min', 0.15) : 1, b < 2 ? 0 : b === 2 ? fi(A, 'four2', 0.3) : 1, b < 3 ? 0 : fi(A, 'again3', 0.3, 0.3)]
  const come = i => (b === 0 ? fi(A, 'fortythree0', 0.35, i * 0.12) : 1) // the empty rows come in with the month's minutes
  const land3 = b === 3 ? go(A, 'fiftythree3', 0.55, 0.45) : 0
  const yr = b < 3 ? [0, 0, 0, 0] : [fi(A, 'five3k2', 0.3, 0.1), fi(A, 'hours3', 0.3), land3 >= 1 ? 1 : 0, fi(A, 'five3k2', 0.25)]
  const dimR = b === 3 ? fi(A, 'line3', 0.3) * fo(A, 'move3', 0.3) : 0
  const hiR = [b === 2 ? gl(A, 'seven2', 1.6) : 0, b === 1 ? Math.max(gl(A, 'fortythree1', 1.4), fi(A, 'kept1', 0.2)) : b === 3 ? Math.max(fi(A, 'line3', 0.3) * fo(A, 'move3', 0.3)) : 0, b === 2 ? gl(A, 'four2', 1.4) : b === 3 ? gl(A, 'fiftythree3', 1, 0.7) : 0, b === 3 ? Math.max(gl(A, 'fivenines3', 1), gl(A, 'five3k2', 1.6)) : 0]
  const yh = b === 3 ? fi(A, 'year3', 0.35) : 0
  // the arrow beside the ladder: from rung a to rung z
  const ax = P ? 80 : 176, mid = i => R.y(i) + R.h / 2
  const arrow = (a, z, text, o, key) => o > 0.001 && (
    <g key={key} opacity={o} data-obj="step arrow">
      <path d={`M ${R.x0 - 4} ${mid(a)} L ${ax} ${mid(a)} L ${ax} ${mix(mid(a), mid(z), clamp(o * 1.3))} L ${R.x0 - 8} ${mid(z)}`} {...st(PRI, 3)} />
      <path d={`M ${R.x0 - 2} ${mid(z)} l -11 -7 l 0 14 Z`} fill={PRI} />
      <Txt x={ax - 8} y={(mid(a) + mid(z)) / 2 + 7} s={P ? 19 : 22} w={900} anchor="end">{text}</Txt>
    </g>
  )
  const arrows = b === 2
    ? [arrow(1, 2, '÷ 10', fi(A, 'ten2', 0.35) * fo(A, 'fewer2', 0.25), 'a'), arrow(1, 0, '× 10', fi(A, 'fewer2', 0.35, 0.2), 'b')]
    : b === 3 ? [arrow(1, 0, '× 10', fo(A, '#3', 0.3), 'b'), arrow(1, 2, '÷ 10', fi(A, 'move3', 0.35) * fo(A, 'again3', 0.2), 'a'), arrow(2, 3, '÷ 10', fi(A, 'again3', 0.25, 0.1), 'c')] : []
  const tick24 = b === 0 ? fi(A, 'twentyfour0', 0.4) : 0
  const rz = P ? [40, 216, 300, 18] : [116, 172, 372, 20]
  const lift = b === 3 ? go(A, 'div3', 0.6) : 0
  return (
    <g>
      <Track A={A} P={P} />
      {/* ---- the month */}
      {!P && <Line x={60} y={98} text="day 1" anchor="start" s={20} fill={SEC} o={split} />}
      {!P && <Line x={900} y={98} text="day 30" anchor="end" s={20} fill={SEC} o={split} />}
      <g data-obj="month">
        {rows.map((r, i) => <rect key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="5" fill={SURF} stroke={PRI} strokeWidth="2.2" opacity={1 - split} />)}
        {rows.map((r, i) => <rect key={`f${i}`} x={r[0]} y={r[1]} width={b === 1 ? r[2] * clamp(solid * rows.length - i) : r[2]} height={r[3]} rx="4" fill={b === 0 ? LAMP : OK} opacity={b === 0 ? 0.5 * solid : 0.3} />)}
        {cells.map((c, i) => <rect key={i} x={c[0] + 2 * split} y={c[1]} width={c[2] - 4 * split} height={c[3]} rx="3" fill="none" stroke={PRI} strokeWidth="1.8" opacity={split} />)}
        {run > 0 && run < 1 && (() => { const q = run * rows.length, i = Math.min(rows.length - 1, Math.floor(q)), r = rows[i]; return <rect x={r[0] + (r[2] - 34) * (q - i)} y={r[1] - 4} width="34" height={r[3] + 8} rx="6" fill={LAMP} opacity="0.7" /> })()}
        {share > 0.01 && <rect x={sx1 - share} y={last[1] - 3} width={share} height={last[3] + 6} fill={WARN} opacity={b === 1 && sec(A, 'dead1') > 0 && sec(A, 'dead1') < 3 ? 0.6 + 0.4 * Math.cos(sec(A, 'dead1') * 9) : 1} data-obj="downtime" />}
        <Line x={P ? 500 : 900} y={P ? 232 : 188} anchor="end" text={shareText} s={P ? 19 : 20} o={b === 1 ? fi(A, 'rest1', 0.35) : b === 0 ? 0 : 1} />
      </g>
      {/* one day opened into its 24 hours */}
      {(tick24 > 0.001) && (
        <g opacity={tick24} data-obj="24 hours">
          <path d={P ? `M ${cells[1][0]} ${cells[21][1] + 32} L ${rz[0]} ${rz[1]} M ${cells[1][0] + 46} ${cells[21][1] + 32} L ${rz[0] + rz[2]} ${rz[1]}` : `M ${cells[4][0]} 158 L ${rz[0]} ${rz[1]} M ${cells[4][0] + 28} 158 L ${rz[0] + rz[2]} ${rz[1]}`} {...st(SEC, 1.6)} />
          <rect x={rz[0]} y={rz[1]} width={rz[2]} height={rz[3]} rx="3" fill={SURF} stroke={PRI} strokeWidth="2" />
          <rect x={rz[0] + (rz[2] / 24) * 9} y={rz[1]} width={rz[2] / 24} height={rz[3]} fill={LAMP} opacity={fi(A, 'sixty0', 0.3)} />
          {Array.from({ length: 23 }, (_, i) => <line key={i} x1={rz[0] + ((i + 1) * rz[2]) / 24} y1={rz[1] + 3} x2={rz[0] + ((i + 1) * rz[2]) / 24} y2={rz[1] + rz[3] - 3} stroke={PRI} strokeWidth="1.6" />)}
          <Txt x={rz[0] + rz[2] + 12} y={rz[1] + rz[3] - 3} s={P ? 19 : 20} anchor="start">{A.on('sixty0') ? '1 hour = 60 min' : '1 day = 24 hours'}</Txt>
        </g>
      )}
      {/* ---- the sum lane */}
      {sumO > 0.001 && (
        <g opacity={sumO}>
          <Glow x={sx - 4} y={L1 - sumS} w={P ? W1 + 8 : W1 + W2 + 8} h={sumS + (P ? 48 : 12)} k={b === 0 ? fi(A, 'month0', 0.25) : 0} />
          <Txt x={sx} y={L1} s={sumS} w={800} anchor="start">{b === 0 ? sumText : full}</Txt>
          <Txt x={P ? sx : sx + W1 + 14} y={P ? L2 : L1} s={sumS} w={900} anchor="start">{typ(res, resP)}</Txt>
        </g>
      )}
      {b === 1 && <Line x={P ? 40 : 480} y={P ? L1 : L1} anchor={P ? 'start' : 'middle'} text="0.1% = 1 / 1,000" s={sumS} w={800} p={ty(A, 'thousand1', '0.1% = 1 / 1,000')} />}
      {digO > 0.001 && (
        <g opacity={digO} data-obj="moving decimal point">
          <Txt x={P ? 40 : 330} y={P ? L2 : L3} s={P ? 21 : 26} w={700} anchor="start" fill={SEC}>43,200 ÷ 1,000 =</Txt>
          {dg.map((d, i) => <Txt key={i} x={(P ? 232 : 588) + (i + 0.5) * cw + (i > 1 ? 6 : 0)} y={P ? L2 : L3} s={P ? 32 : 38} w={900} o={i > 2 ? 1 - settled : 1}>{d}</Txt>)}
          <circle cx={px[0] - dx0 + (P ? 232 : 588) + 4} cy={(P ? L2 : L3) - 4 + px[1]} r={P ? 4.6 : 5.2} fill={WARN} stroke={BG} strokeWidth="1.5" />
          <Txt x={(P ? 232 : 588) + 3 * cw + 16} y={P ? L2 : L3} s={P ? 25 : 28} w={800} anchor="start" o={settled}>min</Txt>
        </g>
      )}
      {/* ---- the ladder of nines */}
      {b === 3 && <g opacity={yh}><Txt x={R.mx} y={P ? 386 : 326} s={19} w={700} anchor="start" fill={SEC}>a month</Txt><Txt x={R.yx} y={P ? 386 : 326} s={19} w={700} anchor="start" fill={SEC}>a year</Txt></g>}
      {RUNGS.map(([l, m, y], i) => {
        const on = Math.max(lab[i], mon[i]), y0 = R.y(i), base = mid(i) + 8, o = come(i) * (i === 1 ? 1 : 1 - 0.65 * dimR)
        const two = P && i === 1 && (b === 1 || b === 3), by = two ? y0 + 24 : base
        const nines = b === 3 && i === 1 ? ty(A, 'three3', 'three nines') : 0
        return (
          <g key={l} opacity={o} data-obj={`rung ${l}`}>
            <Glow x={R.x0} y={y0} w={R.x1 - R.x0} h={R.h} k={hiR[i]} pad={3} />
            <rect x={R.x0} y={y0} width={R.x1 - R.x0} height={R.h} rx="8" fill={on > 0.01 ? SURF : 'none'} stroke={on > 0.01 ? PRI : SEC} strokeWidth="2" strokeDasharray={on > 0.01 ? undefined : '7 6'} />
            {i === 1 && b === 3 && gl(A, 'three3', 1.6) > 0.001 && <Glow x={R.lx - 2} y={by - R.s} w={textW('99.9%', R.s) * 1.14} h={R.s + 5} k={gl(A, 'three3', 1.6)} pad={2} rx={5} />}
            <Txt x={R.lx} y={by} s={R.s} w={900} anchor="start" o={lab[i] >= 0.999 || i === 1 ? 1 : lab[i]}>{i === 1 ? typ(l, lab[i]) : lab[i] > 0.001 ? l : ''}</Txt>
            {mon[i] > 0.001 && <Glow x={R.mx - 2} y={by - R.s} w={textW(m, R.s) * 1.1} h={R.s + 5} k={b === 3 && i === 1 ? gl(A, 'ft3', 1.4) : 0} pad={2} rx={5} />}
            <Txt x={R.mx} y={by} s={R.s} w={800} anchor="start" o={i === 1 ? 1 : mon[i]}>{i === 1 ? typ(m, mon[i]) : mon[i] > 0.001 ? m : ''}</Txt>
            {i === 1 && b === 1 && <Line x={P ? R.mx : R.mx + 118} y={P ? y0 + 45 : base} anchor="start" text={P ? 'every month' : 'a month, every month'} s={P ? 19 : 20} fill={SEC} p={ty(A, 'mon1', P ? 'every month' : 'a month, every month')} />}
            {nines > 0.001 && <Line x={P ? R.lx : R.x1 + 12} y={P ? y0 + 45 : base} anchor="start" text="three nines" s={P ? 19 : 20} w={800} p={nines} />}
            {b === 2 && i === 1 && <Line x={R.mx + (P ? 104 : 118)} y={base} anchor="start" text="a month" s={P ? 19 : 20} fill={SEC} />}
            {yr[i] > 0.001 && <Txt x={R.yx} y={by} s={R.s} w={800} anchor="start" o={yr[i] * (i === 1 ? 1 - 0.6 * lift * (1 - clamp(land3 * 2)) : 1)}>{y}</Txt>}
            {i === 1 && b === 1 && <OkDot x={R.x1 - 4} y={y0 + 4} r={14} o={fi(A, 'kept1', 0.2)} />}
          </g>
        )
      })}
      {arrows}
      {/* the year comes from the month: twelve of them */}
      {b === 3 && (() => { const o = fo(A, 'move3', 0.3), x = P ? 40 : 330, y = P ? L1 : L1 + 14, a = '43 min × 12'; return o > 0.001 && A.on('twelve3') ? <g opacity={o} data-obj="twelve months"><Txt x={x} y={y} s={sumS} w={800} anchor="start">{typ(a, ty(A, 'twelve3', a))}</Txt><Txt x={x + tw(a, sumS) + 10} y={y} s={sumS} w={900} anchor="start" o={fi(A, 'hours3', 0.25, -0.2)}>= almost 9 h</Txt></g> : null })()}
      {b === 3 && (() => {
        const from = [R.yx, mid(1) + 8], to = P ? [40, L1] : [330, L1 + 14], q = lift, back = land3, tgt = [R.yx, mid(2) + 8]
        const s = mix(R.s, sumS, q)
        return q > 0 && back < 1 ? (
          <g>
            <Txt x={mix(from[0], to[0], q)} y={mix(from[1], to[1], q)} s={s} w={800} anchor="start" o={1 - clamp(back * 3)}>8.76 h</Txt>
            <Line x={to[0] + textW('8.76 h', sumS) * 1.02} y={to[1]} anchor="start" text=" ÷ 10" s={sumS} w={800} p={ty(A, 'less3', ' ÷ 10')} o={1 - clamp(back * 3)} />
            {/* it fades from the sum into its row: flying there crossed the 99.9% row */}
            <Txt x={to[0] + textW('8.76 h ÷ 10 = ', sumS) * 1.02} y={to[1]} s={sumS} w={900} anchor="start" o={fi(A, 'fiftythree3', 0.2) * (1 - clamp(back * 3))}>52.6 min</Txt>
            <Txt x={tgt[0]} y={tgt[1]} s={R.s} w={900} anchor="start" o={clamp(back * 2 - 0.6)}>52.6 min</Txt>
            <Txt x={to[0] + textW('8.76 h ÷ 10', sumS) * 1.02 + 4} y={to[1]} s={sumS} w={800} anchor="start" o={fi(A, 'fiftythree3', 0.2) * (1 - clamp(back * 3))}>=</Txt>
          </g>
        ) : null
      })()}
    </g>
  )
}

// ====================================================================================================================
// 18 · fifty-minutes
// ====================================================================================================================
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
function Hatch({ x, y, w, h, o = 1 }) {
  const L = []
  for (let c = -h + 8; c < w; c += 11) { const u0 = Math.max(0, -c / h), u1 = Math.min(1, (w - c) / h); L.push(`M ${x + c + u0 * h} ${y + h - u0 * h} L ${x + c + u1 * h} ${y + h - u1 * h}`) }
  return <path d={L.join(' ')} stroke={SEC} strokeWidth="2.4" opacity={0.55 * o} />
}
// a callout on the calendar: a small box over the empty days beside a cell, its tail on that cell
function Callout({ x, y, w, h, tail, o = 1, children }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="callout">
      <path d={`M ${x + 1} ${y + h / 2 - 9} L ${tail} ${y + h / 2} L ${x + 1} ${y + h / 2 + 9} Z`} fill={PRI} />
      <rect x={x} y={y} width={w} height={h} rx="9" fill={SURF} stroke={PRI} strokeWidth="2.2" />
      {children}
    </g>
  )
}
const Num = ({ x, y, n, o = 1, k = 0 }) => (o > 0.001 ? <g opacity={o} data-obj={`step ${n}`}>{k > 0.001 && <circle cx={x} cy={y} r="22" fill={WARN} opacity={0.35 * k} />}<circle cx={x} cy={y} r="14" fill={SURF} stroke={PRI} strokeWidth="2.4" /><Txt x={x} y={y + 7} s={20} w={900}>{n}</Txt></g> : null)
function FiftyMinutes({ A, P }) {
  const b = A.b, RM = A.reduced
  const K = P ? { x: 28, y: 112, w: 69, hh: 30, h: 50 } : { x: 60, y: 104, w: 71.4, hh: 36, h: 59 }
  const cell = (c, r) => [K.x + c * K.w, K.y + K.hh + r * K.h]
  const T = P ? { nx: 46, lx: 76, vx: 500, y: i => 436 + 48 * i, cy: 630, cx: 280 } : { nx: 628, lx: 656, vx: 904, y: i => 134 + 50 * i, cy: 366, cx: 772 }
  const sunO = b === 0 ? fi(A, 'sunday0', 0.3) : 1, wedO = b === 0 ? fi(A, 'wednesday0', 0.2) : 1
  const taken = b < 2 ? 0 : b === 2 ? go(A, 'take2', 0.8) : 1
  const br = b === 0 ? 0 : b === 1 ? fi(A, 'window1', 0.4) : 1, tag = b === 0 ? 0 : b === 1 ? ty(A, 'sundays1', 'Sun 01:00–03:00') : 1
  const dash = b === 3 && A.on('sunday3')
  const wedK = b === 0 ? gl(A, 'wednesday0', 1.2) : b === 2 ? gl(A, 'thirty2', 1.2) : b === 3 ? Math.max(fi(A, 'terrible3', 0.2) * (0.65 + 0.35 * Math.cos(Math.min(sec(A, 'terrible3'), 1.8) * 7)) * fo(A, 'cmp3', 0.3), 0) : 0
  const vals = [
    ['down', '50 min', b === 0 ? ty(A, 'fifty0', '50 min') : 1, b === 0 ? gl(A, 'fifty0', 1.2) : b === 1 ? gl(A, 'fifty1', 1.4) : b === 2 ? gl(A, 'fifty2', 1.4) : 0],
    ['doesn’t count', '− 20', b < 2 ? 0 : b === 2 ? (taken >= 1 ? 1 : 0) : 1, b === 1 ? gl(A, 'count1', 2) : b === 2 ? gl(A, 'take2', 1, 0.8) : 0],
    ['counts', '30 min', b < 2 ? 0 : b === 2 ? ty(A, 'thirty2', '30 min') : 1, b === 1 ? gl(A, 'count1', 2) : b === 2 ? gl(A, 'thirty2', 1.4) : 0],
    ['allowed', '43.2 min', b < 1 ? 0 : b === 1 ? ty(A, 'fortythree1', '43.2 min') : 1, b === 1 ? Math.max(gl(A, 'fortythree1', 1.4), gl(A, 'fifty1', 1.4)) : b === 2 ? gl(A, 'compare2', 1) : 0],
  ]
  const nk = i => (b === 2 ? gl(A, 'order2', 0.5, i * 0.25) : b === 3 ? gl(A, 'method3', 0.45, i * 0.3) : 0), no = i => (b < 2 ? 0 : b === 2 ? fi(A, 'order2', 0.25, i * 0.25) : 1)
  const s4 = P ? 36 : 44, gone = b === 3 && P ? fo(A, 'sunday3', 0.3) : 1
  const okK = b === 3 ? fi(A, 'true3', 0.25) * fo(A, 'cmp3', 0.3) : 0
  const cmpO = b < 2 ? 0 : b === 2 ? fi(A, 'compare2', 0.25) : gone, [sx, sy] = cell(0, 1), [wx, wy] = cell(3, 2)
  const pageX = P ? 270 : 740, pageY = P ? 627 : 442
  return (
    <g>
      <Track A={A} P={P} />
      {/* ---- last month */}
      <g data-obj="calendar">
        <rect x={K.x} y={K.y} width={K.w * 7} height={K.hh + K.h * 5} rx="8" fill={SURF} stroke={PRI} strokeWidth="2.6" />
        <rect x={K.x} y={K.y} width={K.w * 7} height={K.hh} rx="8" fill={tint(SEC, 26)} stroke={PRI} strokeWidth="2" />
        {DAYS.map((d, i) => <Txt key={d} x={K.x + (i + 0.5) * K.w} y={K.y + K.hh / 2 + 7} s={P ? 19 : 20} w={700}>{d}</Txt>)}
        {[1, 2, 3, 4, 5, 6].map(i => <line key={i} x1={K.x + i * K.w} y1={K.y + K.hh} x2={K.x + i * K.w} y2={K.y + K.hh + 5 * K.h} stroke={SEC} strokeWidth="1.4" opacity="0.6" />)}
        {[1, 2, 3, 4].map(i => <line key={i} x1={K.x} y1={K.y + K.hh + i * K.h} x2={K.x + 7 * K.w} y2={K.y + K.hh + i * K.h} stroke={SEC} strokeWidth="1.4" opacity="0.6" />)}
        <rect x={cell(2, 4)[0] + 1} y={cell(2, 4)[1] + 1} width={K.w * 5 - 6} height={K.h - 6} fill={BG} opacity="0.7" />
      </g>
      {/* the 20 minutes on the Sunday */}
      {sunO > 0.001 && (
        <g opacity={sunO * mix(1, 0.4, taken)} data-obj="Sunday 20">
          <Glow x={sx + 4} y={sy + 4} w={K.w - 8} h={K.h - 8} k={b === 0 ? gl(A, 'sunday0', 1.3) : 0} pad={2} rx={4} />
          <rect x={sx + 4} y={sy + 4} width={K.w - 8} height={K.h - 8} rx="4" fill={tint(SEC, 22)} stroke={PRI} strokeWidth="2" />
          <Hatch x={sx + 4} y={sy + 4} w={K.w - 8} h={K.h - 8} />
          <rect x={sx + K.w / 2 - 19} y={sy + K.h / 2 - 15} width="38" height="30" rx="5" fill={SURF} />
          <Txt x={sx + K.w / 2} y={sy + K.h / 2 + 9} s={24} w={900} o={b === 2 && taken > 0 ? clamp(taken * 4 - 2) : 1}>20</Txt>
        </g>
      )}
      {/* the 30 minutes on the Wednesday */}
      {wedO > 0.001 && (
        <g opacity={wedO} transform={b === 0 ? `translate(${shake(sec(A, 'wednesday0'), 3)} 0)` : undefined} data-obj="Wednesday 30">
          <Glow x={wx + 4} y={wy + 4} w={K.w - 8} h={K.h - 8} k={wedK} pad={3} rx={4} c={FAULT} />
          <rect x={wx + 4} y={wy + 4} width={K.w - 8} height={K.h - 8} rx="4" fill={tint(FAULT, 30)} stroke={FAULT} strokeWidth="2.6" />
          <Txt x={wx + K.w / 2} y={wy + K.h / 2 + 9} s={24} w={900}>30</Txt>
        </g>
      )}
      <Callout x={sx + K.w + 10} y={sy + 5} w={K.w * 2 - 16} h={K.h - 10} tail={sx + K.w - 2} o={(b === 0 ? fi(A, 'planned0', 0.3) : 1) * mix(1, 0.4, taken)}>
        <StoryGlyph kind="moon" x={sx + K.w * 1.62} y={sy + K.h / 2} s={1.15} />
        <Wrench x={sx + K.w * 2.5} y={sy + K.h / 2 + 3} s={1} />
      </Callout>
      <Callout x={wx + K.w + 10} y={wy + 5} w={K.w * 3 - 18} h={K.h - 10} tail={wx + K.w - 2} o={b === 0 ? fi(A, 'waiting0', 0.3) : 1}>
        {[0, 1, 2, 3].map(i => <PersonGlyph key={i} x={wx + K.w + 34 + i * ((K.w * 3 - 66) / 3)} y={wy + K.h / 2 + 1} s={1.35} c={PRI} />)}
      </Callout>
      {/* ---- the maintenance window: every Sunday */}
      {br > 0.001 && (
        <g opacity={br} data-obj="maintenance window">
          <Glow x={K.x} y={K.y} w={K.w} h={K.hh + 5 * K.h} k={b === 1 ? gl(A, 'window1', 1.3) : b === 2 ? fi(A, 'in2', 0.25) * fo(A, 'thirty2', 0.3) : b === 3 ? gl(A, 'sunday3', 1.2) : 0} pad={3} />
          <rect x={K.x} y={K.y} width={K.w} height={K.hh + 5 * K.h} rx="8" fill="none" stroke={dash ? BG : PRI} strokeWidth="5" />
          {dash && <rect x={K.x} y={K.y} width={K.w} height={K.hh + 5 * K.h} rx="8" fill="none" stroke={WARN} strokeWidth="4" strokeDasharray="10 8" />}
        </g>
      )}
      {tag > 0.001 && <Tag x={K.x} y={P ? 90 : 82} anchor="start" text="Sun 01:00–03:00" p={tag} s={P ? 19 : 20} />}
      {/* ---- the tally */}
      {vals.map(([l, v, p, k], i) => {
        const lit = b === 0 ? fi(A, 'exam0', 0.3, i * 0.18) : 1
        return (
          <g key={l} data-obj={`tally ${l}`}>
            <Glow x={T.lx - 6} y={T.y(i) - 26} w={T.vx - T.lx + 12} h={36} k={Math.max(k, b === 0 ? gl(A, 'exam0', 0.35, i * 0.18) : 0)} pad={0} rx={6} />
            <line x1={T.lx} y1={T.y(i) + 13} x2={T.vx} y2={T.y(i) + 13} stroke={i === 1 ? PRI : SEC} strokeWidth={i === 1 ? 2.4 : 1.4} opacity={i === 1 ? 0.9 : 0.45} />
            <Txt x={T.lx} y={T.y(i)} s={P ? 21 : 22} w={600} anchor="start" fill={SEC} o={0.45 + 0.55 * lit}>{l}</Txt>
            <Txt x={T.vx} y={T.y(i)} s={P ? 23 : 25} w={900} anchor="end">{typ(v, p)}</Txt>
            {(i === 1 || i === 2) && (b === 1 || b === 2) && <Txt x={T.vx} y={T.y(i)} s={P ? 23 : 25} w={900} anchor="end" fill={WARN} o={b === 1 ? fi(A, 'count1', 0.25) : fo(A, i === 1 ? 'take2' : 'thirty2', 0.2)}>?</Txt>}
          </g>
        )
      })}
      <DocIcon kind="sla" x={T.nx} y={T.y(3) - 8} s={0.72} hi={b === 1 ? gl(A, 'says1', 1.4) : 0} />
      <Num x={T.nx} y={T.y(0) - 8} n={1} o={no(0)} k={nk(0)} />
      <Num x={T.nx} y={T.y(1) - 8} n={2} o={no(1)} k={nk(1)} />
      <Num x={T.nx} y={T.cy - 12} n={3} o={no(2) * gone} k={nk(2)} />
      {/* the Sunday minutes on their way to "doesn't count" */}
      {b === 2 && taken > 0 && taken < 1 && <Tag x={mix(sx + K.w / 2, T.vx - 28, taken)} y={mix(sy + K.h / 2, T.y(1) - 8, taken) - 40 * Math.sin(Math.PI * taken)} text="20" s={24} />}
      {/* ---- the comparison */}
      {b === 1 && (() => { const o = fi(A, 'fifty1', 0.3), k = 1 + 0.1 * bump(sec(A, 'fifty1') - 0.2, 0.5); return o > 0.001 ? <g opacity={o}><Txt x={T.cx - 74} y={T.cy + 3} s={s4 * k} w={900}>50</Txt><Txt x={T.cx + 62} y={T.cy + 3} s={s4 * k} w={900}>43.2</Txt><Txt x={T.cx - 14} y={T.cy + 3} s={s4} w={900} fill={WARN} o={fi(A, 'break1', 0.25)}>?</Txt></g> : null })()}
      {cmpO > 0.001 && (
        <g opacity={cmpO} data-obj="comparison">
          <Glow x={T.cx - 112} y={T.cy - s4 + 6} w={222} h={s4 + 6} k={b === 2 ? gl(A, 'compare2', 1) : gl(A, 'cmp3', 1.5)} pad={2} />
          <Txt x={T.cx} y={T.cy + 3} s={s4} w={900}>30 &lt; 43.2</Txt>
          {okK > 0.001 && <circle cx={P ? T.cx + 142 : T.cx + 132} cy={T.cy - 12} r="28" fill={OK} opacity={0.35 * okK} />}
          <OkDot x={P ? T.cx + 142 : T.cx + 132} y={T.cy - 12} r={18} o={b === 2 ? fi(A, 'kept2', 0.25) : 1} />
        </g>
      )}
      {/* ---- b3: ask before it signs */}
      {b === 3 && fi(A, 'sunday3') > 0.001 && (
        <g opacity={fi(A, 'sunday3', 0.35, P ? 0.25 : 0)}>
          <DocIcon kind="sla" x={pageX} y={pageY} s={P ? 1.05 : 1.65} hi={gl(A, 'ask3', 1)} />
          <Palm x={pageX - (P ? 72 : 96)} y={pageY + (P ? 0 : 4) + 30 * (1 - fi(A, 'ask3', 0.45))} s={P ? 1.1 : 1.6} o={fi(A, 'ask3', 0.3)} />
          {(() => { const s = sec(A, 'signs3'), hov = s > 0 && !RM ? 5 * Math.sin(Math.min(s, 2) * 5) : 0; return <StoryGlyph kind="pencil" x={pageX + (P ? 62 : 82)} y={pageY - 6 + hov} s={P ? 1.3 : 1.9} o={fi(A, 'signs3', 0.3)} /> })()}
          {!P && <Line x={pageX} y={510} text="ask before you sign" s={22} w={800} p={ty(A, 'ask3', 'ask before you sign', 0.2)} />}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// 19 · two-links
// ====================================================================================================================
function Cloud({ x, y, w, h, o = 1 }) {
  const X = u => x + u * w, Y = v => y + v * h
  return (
    <g opacity={o} data-obj="the internet">
      <path d={`M ${X(-0.34)} ${Y(0.42)} C ${X(-0.56)} ${Y(0.42)} ${X(-0.56)} ${Y(-0.06)} ${X(-0.36)} ${Y(-0.08)} C ${X(-0.36)} ${Y(-0.42)} ${X(-0.12)} ${Y(-0.5)} ${X(-0.04)} ${Y(-0.3)} C ${X(0.08)} ${Y(-0.56)} ${X(0.36)} ${Y(-0.44)} ${X(0.33)} ${Y(-0.1)} C ${X(0.56)} ${Y(-0.1)} ${X(0.56)} ${Y(0.42)} ${X(0.34)} ${Y(0.42)} Z`} fill={SURF} stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" />
      <Txt x={x} y={y + h * 0.2} s={20} w={800}>the internet</Txt>
    </g>
  )
}
// a backhoe that digs to its left; x, y = the ground under its middle
const Backhoe = ({ x, y, s = 1, o = 1 }) => (o > 0.001 ? (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="backhoe">
    <circle cx="-12" cy="-10" r="10" fill={SURF} stroke={PRI} strokeWidth="3" /><circle cx="26" cy="-13" r="13" fill={SURF} stroke={PRI} strokeWidth="3" />
    <path d="M -26 -18 L -26 -30 L 0 -30 L 0 -52 L 26 -52 L 26 -28 L 40 -28 L 40 -18" fill={tint(WARN, 40)} stroke={PRI} strokeWidth="3" strokeLinejoin="round" />
    <path d="M 5 -46 L 21 -46 L 21 -32 L 5 -32 Z" fill={SURF} stroke={PRI} strokeWidth="2" />
    <path d="M -22 -28 L -46 -54 L -64 -14" {...st(PRI, 5)} />
    <path d="M -72 -16 L -56 -14 L -56 2 L -74 6 Z" fill={tint(WARN, 40)} stroke={PRI} strokeWidth="3" strokeLinejoin="round" />
  </g>
) : null)
function TwoLinks({ A, P }) {
  const b = A.b, t = A.t, RM = A.reduced
  const G = P
    ? {
        hq: [270, 154, 190, 84, 6], lab: [270, 222], cl: [270, 480, 270, 96],
        l1: [[195, 197], [195, 240], [195, 285], [195, 400], [195, 430], [195, 452]], l1t: [[195, 197], [195, 236], [258, 286], [258, 398], [195, 432], [195, 452]],
        l2: [[345, 197], [345, 240], [345, 285], [345, 400], [345, 430], [345, 452]], l2t: [[345, 197], [345, 236], [284, 286], [284, 398], [345, 432], [345, 452]],
        l2a: [[365, 154], [440, 154], [476, 190], [476, 440], [450, 478], [402, 478]],
        tr: [238, 288, 66, 108], x1: [258, 322], x2: [284, 356], bh: [382, 372, 1.15], bhIn: 70,
      }
    : {
        hq: [190, 250, 120, 100, 4], lab: [190, 326], cl: [836, 250, 190, 124],
        l1: [[250, 220], [300, 220], [350, 220], [640, 220], [690, 220], [752, 220]], l1t: [[250, 220], [290, 220], [340, 322], [650, 322], [694, 220], [752, 220]],
        l2: [[250, 280], [300, 280], [350, 280], [640, 280], [690, 280], [752, 280]], l2t: [[250, 280], [286, 280], [340, 350], [650, 350], [800, 350], [820, 298]],
        l2a: [[130, 268], [100, 268], [84, 284], [84, 372], [836, 372], [836, 300]],
        tr: [338, 306, 314, 62], x1: [412, 322], x2: [450, 350], bh: [540, 304, 1.35], bhIn: 90,
      }
  // where the two lines run: apart = by two routes, trench = the what-if
  const apart = b === 2 ? go(A, 'routes2', 0.8) : b === 3 ? 1 : 0, trench = b === 2 ? go(A, 'trench2', 0.7) : 0
  const L1 = G.l1.map((p, i) => [mix(p[0], G.l1t[i][0], trench), mix(p[1], G.l1t[i][1], trench)])
  const L2 = G.l2.map((p, i) => [0, 1].map(k => mix(mix(p[k], G.l2a[i][k], apart), G.l2t[i][k], trench)))
  const draw2 = b === 0 ? fi(A, 'one0', 0.35) : b === 3 ? go(A, 'second3', 0.8) : 1
  const solid2 = b === 0 ? 0 : b === 1 ? fi(A, 'second1', 0.3) : b === 3 ? fi(A, 'second3', 0.1) : 1
  // b1: for the shared moment both lines really are down
  const both = b === 1 ? fi(A, 'both1', 0.2, 1) * fo(A, 'million1', 0.35) : 0
  const dead = b === 2 ? fi(A, 'backhoe2', 0.2, 0.35) : both
  // line 1 rests while the traffic takes line 2
  const sw = b === 2 ? fi(A, 'switch2', 0.35) * fo(A, 'sec2', 0.35) : b === 3 ? fi(A, 'failover3', 0.35) * fo(A, 'design3', 0.2) : 0
  const both3 = b === 3 ? fi(A, 'design3', 0.25) : 0
  const flow = (pts, o, key, back = 0) => (RM || !(o > 0.02) ? null : [0, 1, 2, 3].map(i => { const q = (t * 0.32 + i / 4 + back) % 1, [x, y] = pointAlong(pts, q); return <circle key={`${key}${i}`} cx={x} cy={y} r="5.5" fill={LAMP} stroke={BG} strokeWidth="1.6" opacity={o * clamp(q * 9) * clamp((1 - q) * 9)} /> }))
  const wire = (pts, o, hi, dashed, key) => (
    <g key={key} opacity={o}>
      {hi > 0.001 && <path d={dOf(pts)} fill="none" stroke={WARN} strokeWidth="15" strokeLinejoin="round" strokeLinecap="round" opacity={0.4 * hi} />}
      <path d={dOf(pts)} fill="none" stroke={BG} strokeWidth="9" strokeLinejoin="round" />
      <path d={dOf(pts)} fill="none" stroke={dashed ? SEC : PRI} strokeWidth={dashed ? 3 : 4.5} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed ? '10 9' : undefined} />
    </g>
  )
  // ---- b1: the two time bars
  const B = P ? { x0: 100, x1: 388, y: [536, 562], h: 15, lx: 40 } : { x0: 130, x1: 740, y: [370, 402], h: 18, lx: 70 }
  const bars = b === 1 ? fi(A, 'one1', 0.4) : b === 2 ? fo(A, 'conditions2', 0.35) : 0
  const meet = b === 1 ? go(A, 'both1', 1.1) : 1, W = B.x1 - B.x0
  const slv = [B.x0 + W * mix(0.3, 0.5, meet), B.x0 + W * mix(0.72, 0.5, meet)], red = b === 1 ? fi(A, 'both1', 0.2, 1) : 1
  const S = P ? { x: 40, y: 611, y2: 643, s: 21, s2: 20 } : { x: 130, y: 470, y2: 508, s: 28, s2: 24 }
  const sA = P ? '1/1,000 × 1/1,000' : '1/1,000 of 1/1,000', sB = ' = 1 in 1,000,000', sC = P ? '99.99%: ' : '99.99% allows ', sD = '100 in 1,000,000'
  const pA = b === 1 ? ty(A, 'thousandth1', sA) : 1, pB = b === 1 ? ty(A, 'million1', sB) : 1, wA = tw(sA, S.s) + 5, wB = tw(sB, S.s)
  const sumO = b === 1 ? 1 : b === 2 ? fo(A, 'conditions2', 0.35) : 0
  const chip = (x, y, o, key) => o > 0.001 && <g key={key} opacity={o} data-obj="Wed 30"><rect x={x - 56} y={y - 17} width="112" height="34" rx="6" fill={SURF} stroke={FAULT} strokeWidth="2.4" /><rect x={x - 56} y={y - 17} width="112" height="34" rx="6" fill={FAULT} opacity="0.25" /><Txt x={x} y={y + 7} s={20} w={800}>Wed · 30</Txt></g>
  const pv = b === 2 ? fi(A, 'providers2', 0.3) : 0
  const miss = b === 2 ? clamp(fi(A, 'conditions2', 0.35, 0.2)) : 0
  const p99 = P ? [207, 336, 'start'] : [420, 206, 'middle'], p99b = P ? [357, 336, 'start'] : [420, 308, 'middle']
  const lb1 = b === 3 ? 1 : b === 2 ? fo(A, 'providers2', 0.3) : 1, lb2 = b === 1 ? fi(A, 'second1', 0.35) : b === 2 ? fo(A, 'providers2', 0.3) : 0
  const b0 = b === 0 ? 1 : b === 1 ? fo(A, '#1', 0.4, 0.2) : 0
  const dy = (P ? 50 : 56) * (b === 0 ? 1 : b === 1 ? 1 - go(A, '#1', 0.7, 0.1) : 0) // the first beat stands lower: the bars aren't there yet
  return (
    <g>
      <Track A={A} P={P} fill={b === 3 ? fi(A, 'design3', 0.3) : 0} fk={b === 3 ? 'design3' : undefined} />
      <g transform={dy > 0.01 ? `translate(0 ${dy})` : undefined}>
      {/* the shared trench: what-if */}
      {trench > 0.001 && <g opacity={trench} data-obj="trench"><rect x={G.tr[0]} y={G.tr[1]} width={G.tr[2]} height={G.tr[3]} rx="8" fill={tint(WARN, 16)} stroke={WARN} strokeWidth="2.6" strokeDasharray="9 7" /><Txt x={P ? 228 : 495} y={P ? 350 : 392} s={P ? 19 : 20} w={800} anchor={P ? 'end' : 'middle'}>one trench</Txt></g>}
      {/* ---- the lines */}
      {b === 3 && <g opacity={fi(A, 'only3', 0.4) * (1 - draw2)}>{wire(G.l2a, 0.6, 0, true, 'empty')}</g>}
      {wire(L1, mix(1, 0.3, Math.max(sw, dead)), Math.max(b === 0 ? gl(A, 'thr0', 1.4) : b === 1 ? gl(A, 'one1', 1.2) : b === 3 ? gl(A, 'only3', 1.4) : 0, both3), dead > 0.5, 'l1')}
      {draw2 > 0.001 && wire(partialPts(L2, draw2), b === 0 ? 0.9 : mix(1, 0.3, dead), Math.max(b === 1 ? Math.max(gl(A, 'second1', 1), gl(A, 'two1', 1.2)) : 0, both3), solid2 < 0.5 || dead > 0.5, 'l2')}
      {flow(L1, (1 - sw) * (1 - dead), 'a')}
      {flow(L2, (b === 2 || b === 3) ? Math.max(sw, both3) * (1 - dead) : 0, 'b')}
      <HqBox x={G.hq[0]} y={G.hq[1]} w={G.hq[2]} h={G.hq[3]} cols={G.hq[4]} hi={b === 3 ? gl(A, 'needs3', 1.4) : 0} />
      <Txt x={G.lab[0]} y={G.lab[1]} s={P ? 19 : 20}>headquarters</Txt>
      <Cloud x={G.cl[0]} y={G.cl[1]} w={G.cl[2]} h={G.cl[3]} />
      <Txt x={p99[0]} y={p99[1]} s={22} w={800} anchor={p99[2]} o={lb1 * mix(1, 0.4, sw)}>99.9%</Txt>
      <Txt x={p99b[0]} y={p99b[1]} s={22} w={800} anchor={p99b[2]} o={lb2}>99.9%</Txt>
      {/* ---- b0: that Wednesday, and the wish for four nines */}
      {b0 > 0.001 && (
        <g opacity={b0}>
          <Person x={P ? 84 : 66} y={P ? 184 : 296} s={P ? 1.6 : 1.9} o={b === 0 ? fi(A, 'manager0', 0.3) : 1} hi={b === 0 ? gl(A, 'manager0', 1.2) : 0} />
          {chip(P ? 446 : 172, P ? 146 : 170, b === 0 ? fi(A, 'wednesday0', 0.3) : 1, 'wed')}
          <OkDot x={P ? 446 : 250} y={P ? 186 : 170} r={14} o={b === 0 ? fi(A, 'kept0', 0.25) : 1} />
          {P ? <g><Tag x={184} y={300} anchor="end" text="43.2 min" tone="warn" p={b === 0 ? ty(A, 'fortythree0', '43.2 min') : 1} /><Line x={184} y={340} anchor="end" text="a month" s={19} o={b === 0 ? fi(A, 'fortythree0', 0.3, 0.25) : 1} /></g>
            : <Tag x={590} y={194} text="43.2 min a month" tone="warn" s={20} p={b === 0 ? ty(A, 'fortythree0', '43.2 min a month') : 1} />}
          <Bubble x={P ? 86 : 73} y={P ? 116 : 226} text="99.99%" tail={P ? [84, 158] : [66, 264]} o={(b === 0 ? fi(A, 'four0', 0.3) : 1) * mix(1, 0.55, b === 0 ? fi(A, 'argue0', 0.3) : 1)} />
          <XBadge x={P ? 136 : 112} y={P ? 98 : 206} s={0.8} tone="neutral" o={b === 0 ? fi(A, 'argue0', 0.25) : 1} />
        </g>
      )}
      {/* ---- b1: when are both down? */}
      {bars > 0.001 && (
        <g opacity={bars}>
          {[0, 1].map(i => {
            const o = i === 0 || b === 2 ? 1 : fi(A, 'two1', 0.3), grow = b === 1 ? go(A, i ? 'two1' : 'one1', 0.6) : 1
            return (
              <g key={i} data-obj={`time bar ${i + 1}`}>
                <Txt x={B.lx} y={B.y[i] + 15} s={P ? 19 : 20} w={700} anchor="start" o={i ? 0.4 + 0.6 * o : 1}>{`line ${i + 1}`}</Txt>
                <rect x={B.x0} y={B.y[i]} width={W} height={B.h} rx="4" fill="none" stroke={SEC} strokeWidth="1.8" />
                <rect x={B.x0} y={B.y[i]} width={W * grow} height={B.h} rx="4" fill={OK} opacity={0.4 * o} />
                <rect x={slv[i] - 5} y={B.y[i] - 3} width="10" height={B.h + 6} rx="2" fill={red > 0.5 ? FAULT : WARN} opacity={o * clamp(grow * 3 - 1.6)} />
              </g>
            )
          })}
          {red > 0.001 && <g opacity={red}><rect x={slv[0] - 13} y={B.y[0] - 9} width="26" height={B.y[1] - B.y[0] + B.h + 18} rx="7" fill={FAULT} opacity="0.25" /><rect x={slv[0] - 13} y={B.y[0] - 9} width="26" height={B.y[1] - B.y[0] + B.h + 18} rx="7" fill="none" stroke={FAULT} strokeWidth="2.6" /></g>}
          {[0, 1].map(i => <Txt key={`k${i}`} x={B.x1 + 12} y={B.y[i] + 15} s={P ? 19 : 20} w={800} anchor="start" o={b === 1 ? (i ? fi(A, 'two1', 0.3, 0.4) : fi(A, 'part1', 0.3)) : 1}>1 in 1,000</Txt>)}
          {!P && <Txt x={130} y={360} s={19} w={600} anchor="start" fill={SEC}>not to scale</Txt>}
        </g>
      )}
      {sumO > 0.001 && (b === 2 || pA > 0.001) && (
        <g opacity={sumO} data-obj="one in a million">
          <Txt x={S.x} y={S.y} s={S.s} w={800} anchor="start">{typ(sA, pA)}</Txt>
          <Glow x={S.x + wA + 6} y={S.y - S.s + (P ? 2 : 0)} w={wB} h={S.s + (P ? 2 : 8)} k={b === 1 ? gl(A, 'million1', 1.4) : 0} pad={1} rx={6} />
          <Txt x={S.x + wA + 8} y={S.y} s={S.s} w={900} anchor="start">{typ(sB.trim(), pB)}</Txt>
          <Txt x={S.x} y={S.y2} s={S.s2} w={600} anchor="start" fill={SEC}>{typ(sC, b === 1 ? ty(A, 'four1', sC) : 1)}</Txt>
          <Txt x={S.x + tw(sC, S.s2)} y={S.y2} s={S.s2} w={800} anchor="start">{typ(sD, b === 1 ? ty(A, 'hunm1', sD) : 1)}</Txt>
          <OkDot x={S.x + wA + wB + 26} y={S.y - S.s * 0.36} r={P ? 11 : 16} o={b === 1 ? fi(A, 'beat1', 0.25) : 1} />
          <Tag x={P ? S.x + tw(sC + sD, S.s2) + 20 : S.x + wA + wB + 56} y={P ? S.y2 - 7 : S.y - 10} anchor="start" tone="ok" text="100 × better" s={P ? 19 : 22} o={b === 1 ? fi(A, 'hundred1', 0.3) : 1} />
        </g>
      )}
      {/* ---- b2: the two conditions */}
      {b === 2 && (() => {
        const o = fi(A, 'conditions2', 0.3, 0.25), xs = P ? [40, 40] : [96, 96], ys = P ? [556, 584] : [96, 130], s = P ? 21 : 24
        return (
          <g opacity={o}>
            {['1', '2'].map((n, i) => {
              const text = ['automatic failover', 'independent lines'][i], k = i ? 'independent2' : 'switch2'
              return (
                <g key={n} data-obj={`condition ${n}`}>
                  <Glow x={xs[i] - 2} y={ys[i] - s + 1} w={s * 0.62 + 2} h={s + 2} k={Math.max(gl(A, 'conditions2', 0.7, 0.3 + i * 0.35), i ? gl(A, 'sec2', 1) : gl(A, 'switch2', 0.8))} pad={P ? 1 : 3} rx={5} />
                  <Txt x={xs[i]} y={ys[i]} s={s} w={900} anchor="start">{n}</Txt>
                  <Txt x={xs[i] + s * 0.78} y={ys[i]} s={s} w={800} anchor="start">{typ(`· ${text}`, ty(A, k, text))}</Txt>
                </g>
              )
            })}
          </g>
        )
      })()}
      {b === 2 && <Tag x={P ? 270 : 336} y={P ? 262 : 250} text="S* backup" o={fi(A, 'bk2', 0.3) * fo(A, 'sec2', 0.4, 0.3)} fill={BG} />}
      {pv > 0.001 && <Tag x={P ? 183 : 700} y={P ? 262 : 192} anchor={P ? 'end' : 'middle'} text="provider A" o={pv} />}
      {pv > 0.001 && <Tag x={P ? mix(357, 336, apart * (1 - trench)) : mix(700, 726, trench)} y={P ? 262 : mix(mix(308, 400, apart), 380, trench)} anchor={P ? 'start' : 'middle'} text="provider B" o={pv} />}
      {b === 2 && (() => { const q = go(A, 'backhoe2', 0.45), hit = sec(A, 'backhoe2') - 0.4; return <Backhoe x={G.bh[0] + G.bhIn * (1 - q)} y={G.bh[1] + (hit > 0 ? 5 * bump(hit, 0.3) : 0)} s={G.bh[2]} o={fi(A, 'backhoe2', 0.2)} /> })()}
      <XBadge x={b === 1 ? (L1[2][0] + L1[3][0]) / 2 : G.x1[0]} y={b === 1 ? mix(L1[2][1], L1[3][1], P ? 0.8 : 0.5) : G.x1[1]} s={0.95} o={dead} /><XBadge x={b === 1 ? (L2[2][0] + L2[3][0]) / 2 : G.x2[0]} y={b === 1 ? mix(L2[2][1], L2[3][1], P ? 0.8 : 0.5) : G.x2[1]} s={0.95} o={dead} />
      {miss > 0.001 && <g transform={`translate(${shake(sec(A, 'mil2'), 7, 0.8)} 0)`}><Line x={P ? 186 : 420} y={P ? 638 : 468} text="1 in 1,000,000" s={P ? 28 : 34} w={900} fill={A.on('mil2') ? PRI : SEC} o={miss * (A.on('mil2') ? 1 : 0.7)} hi={gl(A, 'mil2', 1.6)} /></g>}
      {b === 2 && chip(P ? 392 : 640, P ? 628 : 456, fi(A, 'wednesday2', 0.25), 'wed2')}
      {/* ---- b3: the design */}
      {b === 3 && (
        <g>
          <Tag x={P ? 270 : 190} y={P ? 84 : 168} text="needs 99.99%" p={ty(A, 'needs3', 'needs 99.99%')} s={P ? 20 : 21} />
          <OkDot x={P ? 476 : 460} y={P ? 316 : 372} r={16} o={fi(A, 'failover3', 0.25, 0.6)} />
          <Tag x={P ? 270 : 480} y={P ? 600 : 452} text="you built this · Lab 27" p={ty(A, 'lab3', 'you built this · Lab 27')} s={P ? 21 : 24} hi={gl(A, 'lab3', 1.4)} />
        </g>
      )}
      </g>
    </g>
  )
}

// ====================================================================================================================
// 20 · agreement-cards
// ====================================================================================================================
const AG = [
  { n: 'SLA', full: 'service-level agreement', line: 'a number, and what if it’s missed', slim: 'numbers, credits' },
  { n: 'EULA', full: 'end user license agreement', line: 'terms for software' },
  { n: 'MOU', full: 'memorandum of understanding', line: 'what partners intend', slim: 'partners’ intent' },
  { n: 'NDA', full: 'non-disclosure agreement', line: 'keep it secret' },
  { n: 'AUP', full: 'acceptable use policy', line: 'rules for users' },
]
const Shake = ({ x, y, s = 1, o = 1 }) => (o > 0.001 ? <path opacity={o} transform={`translate(${x} ${y}) scale(${s * 1.75}) translate(-12 -12)`} d="M 11 17 l 2 2 a 1 1 0 1 0 3 -3 M 14 14 l 2.5 2.5 a 1 1 0 1 0 3 -3 l -3.88 -3.88 a 3 3 0 0 0 -4.24 0 l -0.88 0.88 a 1 1 0 1 1 -3 -3 l 2.81 -2.81 a 5.79 5.79 0 0 1 7.06 -0.87 l 0.47 0.28 a 2 2 0 0 0 1.42 0.25 L 21 4 M 21 3 l 1 11 h -2 M 3 3 L 2 14 l 6.5 6.5 a 1 1 0 1 0 3 -3 M 3 4 h 8" fill="none" stroke={PRI} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" data-obj="handshake" /> : null)
const Shelter = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} data-obj="animal shelter">
    <path d="M -27 22 L -27 -4 L 0 -24 L 27 -4 L 27 22 Z" fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
    <ellipse cx="0" cy="11" rx="8" ry="6.5" fill={PRI} />{[[-9, 2], [-3.4, -3], [3.4, -3], [9, 2]].map(([a, c]) => <circle key={a} cx={a} cy={c} r="3.1" fill={PRI} />)}
  </g>
)
const Page = ({ x, y, w, h, children, o = 1, hi = 0, name = 'page' }) => (o > 0.001 ? <g opacity={o} data-obj={name}><Glow x={x - w / 2} y={y - h / 2} w={w} h={h} k={hi} rx={5} /><path d={`M ${x - w / 2} ${y - h / 2} L ${x + w / 2 - 14} ${y - h / 2} L ${x + w / 2} ${y - h / 2 + 14} L ${x + w / 2} ${y + h / 2} L ${x - w / 2} ${y + h / 2} Z`} fill={BG} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" /><path d={`M ${x + w / 2 - 14} ${y - h / 2} l 0 14 l 14 0`} {...st(PRI, 2)} />{children}</g> : null)
const Btn = ({ x, y, w, h, press = 0, done = 0, text }) => <g transform={`translate(0 ${3 * press})`} data-obj="button"><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="7" fill={tint(OK, 16 + 34 * done)} stroke={done > 0.5 ? OK : PRI} strokeWidth="2.4" />{text && <Txt x={x} y={y + 7} s={19} w={800}>{text}</Txt>}</g>
const Mouse = ({ x, y, o = 1 }) => (o > 0.001 ? <path opacity={o} transform={`translate(${x} ${y})`} d="M 0 0 L 0 19 L 5 14.5 L 9 22 L 12.5 20 L 8.5 13 L 15 12.5 Z" fill={PRI} stroke={BG} strokeWidth="1.6" data-obj="pointer" /> : null)
// the small icon of each agreement, for the tiles
function MiniAg({ i, x, y, s = 1 }) {
  if (i === 0) return <StoryGlyph kind="stopwatch" x={x} y={y} s={2 * s} />
  if (i === 2) return <Shake x={x} y={y} s={1.7 * s} />
  if (i === 3) return <StoryGlyph kind="padlock" x={x} y={y} s={2 * s} />
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Page x={0} y={0} w={46} h={58}>
        {i === 1 ? <g><path d="M -14 -14 L 6 -14 M -14 -4 L 14 -4 M -14 6 L 10 6" {...st(SEC, 2.6)} /><rect x="-14" y="13" width="28" height="10" rx="3" fill={OK} /></g>
          : <g><path d="M -15 -10 L -11 -6 L -4 -14" {...st(OK, 3)} /><path d="M 2 -10 L 14 -10 M 2 12 L 14 12" {...st(SEC, 2.6)} /><path d="M -14 7 L -5 16 M -5 7 L -14 16" {...st(SEC, 3)} /></g>}
      </Page>
    </g>
  )
}
function AgreementCards({ A, P }) {
  const b = A.b, RM = A.reduced
  // which card is open: 0 SLA → 1 EULA → 2 MOU → 3 NDA → 4 AUP → none (b2)
  const st0 = [[0, 'eula0', 1], [0, 'mou0', 2], [1, 'nda1', 3], [1, 'aup1', 4]]
  const u = [1, 0, 0, 0, 0]
  st0.forEach(([bb, k, i]) => { const q = b > bb ? 1 : b === bb ? go(A, k, 0.5) : 0; for (let j = 0; j < 5; j++) u[j] = mix(u[j], j === i ? 1 : 0, q) })
  const seen = AG.map((_, i) => (i === 0 ? 1 : b > st0[i - 1][0] ? 1 : b === st0[i - 1][0] ? fi(A, st0[i - 1][1], 0.3) : 0))
  const slim = b === 2 ? go(A, 'case2', 0.6) : b > 2 ? 1 : 0
  const X0 = P ? 28 : mix(120, 40, slim), X1 = P ? mix(512, 512, slim) : mix(840, 340, slim)
  const ht = u.map((v, i) => mix(52 + (P && i === 2 ? 154 : 98) * v, P ? 48 : 52, slim))
  const ys = []; let y = P ? 84 : mix(80, 90, slim)
  ht.forEach(h => { ys.push(y); y += h + (P ? mix(8, 6, slim) : 8) })
  const tiles = b === 3 ? fi(A, '#3', 0.3) : 0
  const tx = P ? (i => (i === 2 ? 240 : 190)) : (i => X0 + (i === 2 ? 340 : 236))
  const typK = [null, 'lic0', 'understanding0', 'nondisclosure1', 'policy1'], linK = [null, 'acc0', 'intends0', 'promises1', 'users1'], bb = [0, 0, 0, 1, 1]
  const tp = (i, k, text) => (i === 0 || b > bb[i] ? 1 : b === bb[i] ? ty(A, k[i], text) : 0)
  const verdict = [b === 2 ? fi(A, 'sla2', 0.3) : 0, 0, 0, b === 2 ? fi(A, 'nda2', 0.3) : 0, b === 2 ? fi(A, 'aup2', 0.3) : 0]
  const pic = i => {
    const cy = ys[i] + ht[i] / 2, cx = X0 + (P ? 80 : 118)
    if (i === 0) return <StoryGlyph kind="stopwatch" x={cx} y={cy + 6} s={3.4} />
    if (i === 1) { const s = b === 0 ? sec(A, 'acc0') : 9, pr = s > 0 ? bump(s, 0.35) : 0; return <g><Page x={cx} y={cy} w={118} h={122}><path d={`M ${cx - 44} ${cy - 38} l 52 0 M ${cx - 44} ${cy - 22} l 84 0 M ${cx - 44} ${cy - 6} l 70 0`} {...st(SEC, 3.4)} /><Btn x={cx} y={cy + 32} w={94} h={34} text="I accept" press={pr} done={s > 0.15 ? 1 : 0} /></Page><Mouse x={mix(cx + 46, cx + 26, b === 0 ? go(A, 'acc0', 0.3, -0.3) : 1)} y={mix(cy + 52, cy + 38, b === 0 ? go(A, 'acc0', 0.3, -0.3) : 1)} o={b === 0 ? fi(A, 'lic0', 0.3) : 1} /></g> }
    if (i === 2) {
      const lab = b === 0 ? fi(A, 'shelter0', 0.3) : 1, vac = b === 0 ? fi(A, 'vaccination0', 0.3) : 1, d = P ? 57 : 84, mx = P ? X0 + 109 : X0 + 152, by = cy + (P ? 16 : 6), ky = by - (P ? 78 : 50)
      return (
        <g>
          <HqBox x={mx - d} y={by - 1} w={58} h={46} cols={3} /><Shelter x={mx + d} y={by} />
          <Shake x={mx} y={by + 4} s={P ? 0.95 : 1.15} />
          <Line x={P ? X0 + 14 : mx - d} y={P ? by - 38 : by + 49} anchor={P ? 'start' : 'middle'} text="Brightwater" s={19} o={lab} />
          <Line x={P ? X0 + 196 : mx + d} y={by + (P ? 52 : 49)} anchor={P ? 'end' : 'middle'} text="animal shelter" s={19} o={lab} />
          <g opacity={vac} data-obj="vaccination day"><rect x={mx - 15} y={ky - 15} width="30" height="30" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" /><path d={`M ${mx - 15} ${ky - 6} l 30 0`} {...st(PRI, 2.4)} /><path d={`M ${mx - 8} ${ky + 7} l 5 4 l 10 -9`} {...st(OK, 3)} /></g>
        </g>
      )
    }
    if (i === 3) return <g><StoryGlyph kind="folder" x={cx} y={cy + 4} s={P ? 3 : 3.6} /><g transform={b === 1 ? `translate(0 ${-7 * bump(sec(A, 'promises1'), 0.4)})` : undefined}>{b === 1 && <circle cx={cx + 22} cy={cy + 24} r="30" fill={WARN} opacity={0.3 * gl(A, 'promises1', 1.2)} />}<circle cx={cx + 22} cy={cy + 24} r="22" fill={SURF} /><StoryGlyph kind="padlock" x={cx + 22} y={cy + 24} s={1.7} /></g></g>
    const net = b === 1 ? A.p('net1', 0.7, 0, lin) : 1, s = b === 1 ? sec(A, 'click1') : 9, key = b === 1 ? fi(A, 'pwd1', 0.3) : 1, px = P ? cx + 32 : cx + 40
    return (
      <g>
        <PersonGlyph x={P ? cx - 41 : cx - 70} y={cy - 4} s={1.9} c={PRI} />
        <Page x={px} y={cy} w={84} h={122}>
          <path d={`M ${px - 32} ${cy - 34} l 6 6 l 11 -13`} {...st(OK, 4)} opacity={clamp(net * 2)} /><path d={`M ${px - 32} ${cy - 11} l 13 13 m 0 -13 l -13 13`} {...st(SEC, 4)} opacity={clamp(net * 2 - 1)} />
          <path d={`M ${px - 6} ${cy - 32} l 34 0 M ${px - 6} ${cy - 4} l 28 0`} {...st(SEC, 3.4)} />
          <Btn x={px} y={cy + 36} w={58} h={30} text="yes" press={s > 0 ? bump(s, 0.35) : 0} done={s > 0.15 ? 1 : 0} />
        </Page>
        <ShopGlyph kind="key" x={P ? cx - 40 : cx - 68} y={cy + 46} s={P ? 1.15 : 1.3} o={key} />
      </g>
    )
  }
  // ---- b2: the contractor and the diagrams
  const V = P ? { pg: [84, 498], stop: 176, end: 332, hand: 262, con: [446, 494], reel: [396, 572], lab: 572, s: 0.92 } : { pg: [430, 268], stop: 545, end: 698, hand: 650, con: [836, 262], reel: [770, 400], lab: 400, s: 1.1 }
  const pgX = b === 2 ? mix(mix(V.pg[0], V.stop, A.p('diagrams2', 2.6, 0.2, easeInOut)), V.end, go(A, 'nda2', 0.8, 0.35)) : 0
  const cards = tiles < 1 && (
    <g opacity={1 - tiles}>
      {AG.map((a, i) => {
        const y0 = ys[i], h = ht[i], v = u[i] * (1 - slim), was = i < 4 ? b > st0[i][0] || (b === st0[i][0] && A.on(st0[i][1])) : b > 1, fo1 = was ? clamp(1 - 3 * v) : 0, op = clamp(v * 3 - 1.6) * seen[i]
        const pulse = b === 0 ? (i === 0 ? gl(A, 'unlike0', 1.6) : gl(A, 'relatives0', 0.5, (i - 1) * 0.15)) : b === 2 && i === 3 ? fi(A, 'nda2', 0.2) : 0
        const tq = b === 0 && i > 0 ? sec(A, 'turn0') - (i - 1) * 0.12 : -1, flip = tq > 0 && !RM ? 1 - 0.6 * bump(tq, 0.7) : 1
        const grey = i === 3 ? 0 : verdict[i], full = tp(i, typK, a.full), ln = tp(i, linK, a.line)
        return (
          <g key={a.n} transform={flip < 1 ? `translate(0 ${(y0 + h / 2) * (1 - flip)}) scale(1 ${flip})` : undefined} data-obj={`card ${a.n}`}>
            <Glow x={X0} y={y0} w={X1 - X0} h={h} k={pulse} pad={2} />
            <rect x={X0} y={y0} width={X1 - X0} height={h} rx="10" fill={SURF} stroke={seen[i] > 0.5 ? PRI : SEC} strokeWidth="2.4" strokeDasharray={seen[i] > 0.5 ? undefined : '8 7'} opacity={mix(1, 0.5, grey)} />
            {fo1 > 0.001 && (
              <g opacity={fo1 * mix(1, 0.5, grey)}>
                <Txt x={X0 + 20} y={y0 + h / 2 + 9} s={24} w={900} anchor="start">{a.n}</Txt>
                <Txt x={X0 + 112} y={y0 + h / 2 + 8} s={P ? 19 : 21} w={600} anchor="start" fill={SEC} o={1 - slim}>{a.line}</Txt>
              </g>
            )}
            {slim > 0.001 && <Txt x={X0 + 100} y={y0 + h / 2 + 7} s={P ? 20 : 19} w={600} anchor="start" fill={SEC} o={slim * (1 - clamp(grey * 2))}>{a.slim || a.line}</Txt>}
            {op > 0.001 && (
              <g opacity={op}>
                {pic(i)}
                <Txt x={tx(i)} y={y0 + (P && i === 2 ? 36 : 40)} s={26} w={900} anchor="start">{a.n}</Txt>
                <Txt x={tx(i)} y={y0 + (P && i === 2 ? 64 : 72)} s={P ? 19 : 22} w={800} anchor="start">{P && i === 2 ? typ(a.full, full).slice(0, 13) : typ(a.full, full)}</Txt>
                {P && i === 2 && <Txt x={tx(i)} y={y0 + 87} s={19} w={800} anchor="start">{typ(a.full, full).slice(14)}</Txt>}
                <Txt x={tx(i)} y={y0 + (P && i === 2 ? 112 : 102)} s={P ? 19 : 21} w={600} anchor="start" fill={SEC}>{typ(a.line, ln)}</Txt>
                {i === 2 && [['target0', P ? 'no measured target' : 'no measured target,', 0], ['credit0', 'no credit', P ? 0 : tw('no measured target,', 21) + 7]].map(([k, text, dx], j) => <Txt key={k} x={tx(i) + dx} y={y0 + (P ? 146 + 28 * j : 131)} s={P ? 20 : 21} w={800} anchor="start">{typ(text, b === 0 ? ty(A, k, text) : 1)}</Txt>)}
              </g>
            )}
            {i === 3 && <OkDot x={X1 - 24} y={y0 + h / 2} r={15} o={verdict[3]} />}
            {(i === 0 || i === 4) && grey > 0.001 && <g><XBadge x={X1 - 24} y={y0 + h / 2} tone="neutral" s={0.9} o={grey} /><Txt x={X0 + 100} y={y0 + h / 2 + 7} s={P ? 20 : 19} w={700} anchor="start" o={clamp(grey * 2 - 1)}>{i ? 'no login' : 'no service level'}</Txt></g>}
          </g>
        )
      })}
    </g>
  )
  return (
    <g>
      <Track A={A} P={P} fill={1} />
      {cards}
      {b === 2 && (
        <g>
          <g opacity={fi(A, 'contractor2', 0.35)} data-obj="contractor">
            <ShopGlyph kind="ladder" x={V.con[0] + (P ? 44 : 66)} y={V.con[1] - 2} s={P ? 2 : 2.9} />
            <PersonGlyph x={V.con[0] - (P ? 6 : 6)} y={V.con[1]} s={P ? 2.4 : 3.4} c={PRI} />
            <Txt x={P ? V.con[0] + 6 : V.con[0]} y={V.con[1] + (P ? 58 : 82)} s={P ? 19 : 20}>contractor</Txt>
          </g>
          {(() => { const o = fi(A, 'cab2', 0.35), s = Math.max(0, Math.min(sec(A, 'cab2'), 1.4)); return o > 0.001 ? <g opacity={o} transform={`translate(${P ? 446 : 836} ${P ? 604 : 412}) scale(${P ? 1 : 1.35})`} data-obj="cable reel"><circle r="28" fill={SURF} stroke={PRI} strokeWidth="3" /><circle r="19" fill="none" stroke={PRI} strokeWidth="5" opacity="0.75" /><g transform={`rotate(${RM ? 0 : s * 160})`}><circle r="8" fill={BG} stroke={PRI} strokeWidth="2.6" /><path d="M 0 -8 L 0 -15 M 7 4 L 13 7.5 M -7 4 L -13 7.5" {...st(PRI, 2.6)} /></g><path d={`M 19 0 C 22 34 34 32 ${46 - 14 * (1 - o)} 32`} {...st(PRI, 3.4)} /></g> : null })()}
          <Palm x={V.hand} y={V.pg[1]} s={P ? 1.35 : 1.9} o={fi(A, 'hand2', 0.25, -0.25) * fo(A, 'nda2', 0.3)} hi={gl(A, 'hand2', 1.4)} />
          <Page x={pgX} y={V.pg[1]} w={P ? 104 : 130} h={P ? 116 : 146} o={fi(A, 'diagrams2', 0.35)} hi={fi(A, 'closet2', 0.3) * fo(A, 'nda2', 0.4)} name="network diagram">
            {(() => { const k = P ? 0.8 : 1, q = [[0, -38], [-38, 6], [38, 6], [-38, 46], [38, 46]].map(([a, c]) => [pgX + a * k, V.pg[1] + c * k]); return <g><path d={`M ${q[1]} L ${q[0]} L ${q[2]} M ${q[1]} L ${q[3]} M ${q[2]} L ${q[4]}`} {...st(PRI, 2.6)} />{q.map(([a, c], j) => <rect key={j} x={a - 13 * k} y={c - 8 * k} width={26 * k} height={16 * k} rx="3" fill={j && b === 2 && A.on('closet2') ? tint(WARN, 45) : SURF} stroke={PRI} strokeWidth="2.2" />)}</g> })()}
          </Page>
          <Txt x={pgX} y={V.pg[1] + (P ? 84 : 102)} s={P ? 19 : 20} o={fi(A, 'diagrams2', 0.35) * fo(A, 'nda2', 0.3)}>our diagrams</Txt>
        </g>
      )}
      {/* ---- b3: one row of tiles above the exam card */}
      {tiles > 0.001 && AG.map((a, i) => {
        const w = P ? 92 : 160, h = P ? 112 : 142, x0 = P ? 28 + 98 * i : 60 + 170 * i, k = ['numbers3', 'terms3', 'partners3', 'secret3', 'rules3'][i], q = fi(A, k, 0.25), cur = i === 1 ? q : gl(A, k, 1.4)
        const y0 = (P ? 104 : 104) - 8 * q
        return (
          <g key={a.n} opacity={tiles} data-obj={`tile ${a.n}`}>
            <Glow x={x0} y={y0} w={w} h={h} k={Math.max(cur, gl(A, 'cue3', 0.35, i * 0.12))} pad={P ? 0 : 2} />
            <rect x={x0} y={y0} width={w} height={h} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.4" />
            {cur > 0.001 && <rect x={x0} y={y0} width={w} height={h} rx="10" fill={WARN} opacity={0.3 * cur} />}
            <MiniAg i={i} x={x0 + w / 2} y={y0 + (P ? 43 : 56)} s={P ? 0.9 : 1.2} />
            <Txt x={x0 + w / 2} y={y0 + h - (P ? 14 : 16)} s={P ? 23 : 26} w={900}>{a.n}</Txt>
          </g>
        )
      })}
    </g>
  )
}

registerAnims({
  'sla-contract': SlaContract,
  'uptime-steps': UptimeSteps,
  'fifty-minutes': FiftyMinutes,
  'two-links': TwoLinks,
  'agreement-cards': AgreementCards,
})
