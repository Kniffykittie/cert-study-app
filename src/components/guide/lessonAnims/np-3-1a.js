'use client'
// Chapter 3.1 Part 1 scenes, file a: open, families, diagrams, closer, trace.
// Source of truth: docs/video-plans/network-plus-3-1.md (v2, APPROVED), the scenes' said → shown tables and Phone lines, plus its
// shared sections. Cue keys come from ch-3-1-lesson.js. Shared drawings: np-3-1.js (HqNight, NightBoard, Binder, BinderTracker, MiniHQ,
// DocSheet, DocIcon), np-2-4.js (RackElevation, RackArt, ShopGlyph), np-2-2.js (WallJack), np-1-6.js (Dev, StoryGlyph), KIT.
// Scene components (registered at the bottom): night-open, paper-families, two-diagrams, rack-cable, four-docs.
// Exported: ClosetInset (the three big closet doors behind headquarters' three small ones; the MIDDLE door is IDF-2).
// Colours: red only for the dark second floor and the PC that can't reach the records; amber = a trap / a what-if / out of date;
// neutral ✕ = ruled out.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Lt, StoryGlyph, halfOf, partialPts, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { TagPill } from '@/components/guide/lessonAnims/np-2-1a'
import { WallJack } from '@/components/guide/lessonAnims/np-2-2'
import { OkDot, PersonGlyph, Pill } from '@/components/guide/lessonAnims/np-2-3e'
import { RackArt, RackElevation, ShopGlyph } from '@/components/guide/lessonAnims/np-2-4'
import { Binder, BinderTracker, DocIcon, DocSheet, HqNight, MiniHQ, NightBoard, docGeo, hqGeo, miniGeo } from '@/components/guide/lessonAnims/np-3-1'

const { Txt, XBadge, Qmark, Arrow, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', OK = 'var(--success)', FAULT = 'var(--error)', PURPLE = 'var(--purple-text)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)'
const LAMP = 'color-mix(in srgb, var(--warning) 32%, var(--text-primary))'
const lin = x => x
const fsOf = P => (P ? 19 : 20)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const fi = (A, k, dur = 0.4, delay = 0) => A.p(k, dur, delay)
const fo = (A, k, dur = 0.4, delay = 0) => 1 - A.p(k, dur, delay)
const run = (A, k, dur = 0.8, delay = 0) => A.p(k, dur, delay, easeInOut)
const pop = (A, k, delay = 0) => A.p(k, 0.35, delay, backOut)
// typing progress (≈ 26 characters a second)
const tp = (A, k, text, delay = 0) => A.p(k, Math.max(0.25, String(text || '').length / 26), delay, lin)
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const pk = (A, k, dur = 1.2, delay = 0) => { const s = A.since(k) - delay; return Number.isFinite(s) && s >= 0 && s <= dur && !A.reduced ? Math.sin((Math.PI * s) / dur) : 0 }
// a steady glow between two cues
const T0 = A => (A.reduced || !Number.isFinite(A.t) ? 0 : A.t)
const breathe = (A, f = 0.8) => (A.reduced ? 0.6 : 0.5 + 0.5 * Math.sin(T0(A) * Math.PI * 2 * f))
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const lerpP = (a, b, k) => a.map((v, i) => mix(v, b[i], k))
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <g opacity={clamp(k)}><rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity="0.2" /><rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill="none" stroke={c} strokeWidth="2" opacity="0.85" /></g> : null)
const Dot = ({ at, o = 1, r = 6, c = PRI }) => (o > 0.001 && at ? <circle cx={at[0]} cy={at[1]} r={r} fill={c} stroke={BG} strokeWidth="1.5" opacity={o} /> : null)
// a dot riding a polyline once (q 0..1; nothing at the ends)
const Rider = ({ pts, q, r = 6, c }) => (q > 0.001 && q < 0.999 ? <Dot at={pointAlong(pts, q)} r={r} c={c} /> : null)
// a small "?" disc (full-size 19-unit text)
const QDot = ({ x, y, o = 1, s = 1, r = 13.5 }) => (o > 0.001 ? <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${mix(0.6, 1, clamp(s))})`} data-obj="question"><circle r={r} fill={tint(WARN, 16)} stroke={WARN} strokeWidth="2.2" /><Txt x={0} y={7} s={19} w={900}>?</Txt></g> : null)
// a folded-corner page without a header (the logical page, blank pages, the exam cards)
const pagePath = ([x0, y0, x1, y1], cf = 22) => `M ${x0 + 8} ${y0} L ${x1 - cf} ${y0} L ${x1} ${y0 + cf} L ${x1} ${y1 - 8} Q ${x1} ${y1} ${x1 - 8} ${y1} L ${x0 + 8} ${y1} Q ${x0} ${y1} ${x0} ${y1 - 8} L ${x0} ${y0 + 8} Q ${x0} ${y0} ${x0 + 8} ${y0} Z`
const Page = ({ box, o = 1, hi = 0, c = PRI, cf = 22, children }) => (o > 0.001 ? (
  <g opacity={clamp(o)} data-obj="page">
    {glowR(box[0], box[1], box[2] - box[0], box[3] - box[1], hi, 8)}
    <path d={pagePath(box, cf)} fill={SURF} stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
    <path d={`M ${box[2] - cf} ${box[1]} L ${box[2] - cf} ${box[1] + cf} L ${box[2]} ${box[1] + cf} Z`} fill={tint(SEC, 26)} stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
    {children}
  </g>
) : null)
// a rounded speech bubble with its own text; tail points to (tx, ty)
const Bubble = ({ x, y, text, tail, o = 1, s = 19 }) => {
  if (!(o > 0.001)) return null
  const w = textW(text, s) * 1.06 + 26, h = 34
  return (
    <g opacity={clamp(o)} data-obj="speech">
      <path d={`M ${x - 9} ${y + (tail[1] > y ? h / 2 - 2 : -h / 2 + 2)} L ${tail[0]} ${tail[1]} L ${x + 9} ${y + (tail[1] > y ? h / 2 - 2 : -h / 2 + 2)} Z`} fill={SURF} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.2" />
      <rect x={x - 8} y={y + (tail[1] > y ? h / 2 - 4 : -h / 2 + 1)} width="16" height="3" fill={SURF} />
      <Txt x={x} y={y + 7} s={s} w={800}>{text}</Txt>
    </g>
  )
}
const Hand = ({ x, y, s = 1, o = 1, dir = 1 }) => (o > 0.001 ? <g transform={`translate(${x} ${y}) scale(${dir} 1)`} data-obj="hand"><ShopGlyph kind="hand" s={s} o={o} /></g> : null)

// ====================================================================================================================
// ClosetInset: the three closet doors, big enough to look into
// ====================================================================================================================
// insetGeo(P) → { box, from (the three small doors in the building), doors [[x0, y0, w, h] × 3] }
export function insetGeo(P) {
  const D = hqGeo(P).doors
  return {
    box: P ? [28, 110, 512, 340] : [270, 100, 690, 340],
    from: [D.xs[0] - D.w / 2 - 6, D.y - D.h / 2 - 6, D.xs[2] + D.w / 2 + 6, D.y + D.h / 2 + 6],
    doors: P ? [[44, 128, 140, 166], [200, 128, 140, 166], [356, 128, 140, 166]] : [[290, 118, 110, 176], [425, 118, 110, 176], [560, 118, 110, 176]],
  }
}
// a coat on its hanger, hanging from (x, y)
const Coat = ({ x, y, s = 1, c = PRI, fill = tint(SEC, 34) }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M 0 0 Q 5 -6 0 -8 Q -3 -8 -3 -5" fill="none" stroke={c} strokeWidth="2" transform="translate(0 6)" />
    <path d="M 0 6 L 12 14 L 17 44 L 10 45 L 8 28 L 8 62 L -8 62 L -8 28 L -10 45 L -17 44 L -12 14 Z" fill={fill} stroke={c} strokeWidth="2.4" />
    <path d="M 0 12 L 0 62" stroke={c} strokeWidth="1.8" />
  </g>
)
// a string mop leaning in the closet, its head on the floor at (x, y)
const Mop = ({ x, y, h }) => (
  <g data-obj="mop" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d={`M ${x - 16} ${y - 34} L ${x + 14} ${y - h}`} stroke={PRI} strokeWidth="4" />
    <path d={`M ${x - 18} ${y - 32} Q ${x - 40} ${y - 22} ${x - 42} ${y} Q ${x - 18} ${y - 6} ${x + 6} ${y} Q ${x + 4} ${y - 22} ${x - 14} ${y - 32} Z`} fill={tint(SEC, 40)} stroke={PRI} strokeWidth="2.4" />
    {[-32, -22, -12, -2].map(d => <path key={d} d={`M ${x - 17 + d * 0.12} ${y - 28} Q ${x + d - 1} ${y - 18} ${x + d} ${y - 4}`} stroke={PRI} strokeWidth="1.8" />)}
  </g>
)
// ClosetInset({ P, k (0..1: it grows out of the building's three small doors), o, swing [3 × 0..1] (left: a mop, middle: the switch,
//   right: coats), q (0..1: a "?" on the closed middle door), hi [3], beam (0..2: a flashlight's spot, from door to door), beamO,
//   power (0..1: the switch's green power light), wrench { o, rot }, tags [3 × 0..1] ("?" tags left at the switch), caption, captionO })
export function ClosetInset({ P, k = 1, o = 1, swing = [], q = 0, hi = [], beam = 0, beamO = 0, power = 1, wrench, tags = [], caption = "floor 2's three doors", captionO = 1 }) {
  if (!(o > 0.001) || !(k > 0.001)) return null
  const G = insetGeo(P), b = lerpP(G.from, G.box, k), inO = clamp(k * 3 - 2) * o
  const door = (i, content) => {
    const [x, y, w, h] = G.doors[i], s = clamp(swing[i] || 0), lw = w * (1 - 0.8 * s), dy = 7 * s
    return (
      <g key={i} data-obj={`closet door ${i + 1}`}>
        {glowR(x, y, w, h, hi[i] || 0, 4)}
        <rect x={x} y={y} width={w} height={h} rx="3" fill={`color-mix(in srgb, ${BG} 78%, black)`} stroke={SEC} strokeWidth="3" />
        {s > 0.12 && <g opacity={clamp(s * 2 - 0.2)}>{content}</g>}
        <path d={`M ${x} ${y} L ${x + lw} ${y - dy} L ${x + lw} ${y + h + dy} L ${x} ${y + h} Z`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
        {s < 0.6 && [0.1, 0.56].map(f => <path key={f} d={`M ${x + lw * 0.16} ${y + h * f} L ${x + lw * 0.84} ${y + h * f - dy * 0.6} L ${x + lw * 0.84} ${y + h * (f + 0.34) + dy * 0.2} L ${x + lw * 0.16} ${y + h * (f + 0.34)} Z`} fill="none" stroke={SEC} strokeWidth="1.8" opacity={1 - s} />)}
        <circle cx={x + lw - Math.max(5, 12 * (1 - s))} cy={y + h * 0.52} r="4.2" fill={PRI} />
      </g>
    )
  }
  const mid = i => { const [x, y, w, h] = G.doors[i]; return [x + w * 0.6, y, w * 0.8, h] }
  const [mx, my] = mid(0), [sx, sy, sw] = mid(1), [cx, cy] = mid(2)
  const H = G.doors[1][3], W2 = sw - 12, swY = sy + 72
  const bx = i => G.doors[i][0] + G.doors[i][2] / 2, bi = Math.min(1, Math.floor(beam)), spot = mix(bx(bi), bx(bi + 1), clamp(beam - bi))
  const wr = wrench && wrench.o > 0.001 ? wrench : null
  return (
    <g opacity={o} data-obj="closet doors close up">
      <rect x={b[0]} y={b[1]} width={b[2] - b[0]} height={b[3] - b[1]} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      {inO > 0.001 && (
        <g opacity={inO}>
          {door(0, <g><Mop x={mx} y={my + H - 6} h={H - 34} /><path d={`M ${mx + 14} ${my + H - 30} l 24 0 l -4 24 l -16 0 Z`} fill={tint(SEC, 34)} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" /></g>)}
          {door(1, (
            <g data-obj="switch">
              <path d={`M ${sx - W2 / 2} ${swY + 24} L ${sx + W2 / 2} ${swY + 24}`} stroke={SEC} strokeWidth="3" />
              <rect x={sx - W2 / 2} y={swY - 18} width={W2} height="38" rx="5" fill={SURF} stroke={PRI} strokeWidth="2.6" />
              {Array.from({ length: 5 }, (_, i) => <rect key={i} x={sx - W2 / 2 + 8 + i * ((W2 - 28) / 5)} y={swY + 2} width={(W2 - 28) / 5 - 4} height="10" rx="1.5" fill={BG} stroke={SEC} strokeWidth="1.6" />)}
              <circle cx={sx + W2 / 2 - 11} cy={swY - 7} r="4.6" fill={power > 0.5 ? OK : 'none'} stroke={power > 0.5 ? BG : SEC} strokeWidth="1.4" />
              {[0, 1, 2].map(i => <QDot key={i} x={sx - 27 + i * 27} y={swY + 52} o={tags[i] || 0} s={tags[i] || 0} r={12.5} />)}
              {wr && <g opacity={wr.o} transform={`translate(${sx - 4} ${swY - 34}) rotate(${wr.rot || 0})`} data-obj="wrench"><path d="M -4 -26 L 4 -26 L 4 4 Q 12 8 11 17 L 5 12 L -5 12 L -11 17 Q -12 8 -4 4 Z" fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" /></g>}
            </g>
          ))}
          {door(2, <g><path d={`M ${cx - 38} ${cy + 26} L ${cx + 38} ${cy + 26}`} stroke={PRI} strokeWidth="3" /><Coat x={cx - 18} y={cy + 24} s={P ? 1.15 : 1.05} /><Coat x={cx + 18} y={cy + 24} s={P ? 1.3 : 1.2} fill={tint(PURPLE, 26)} /></g>)}
          {beamO > 0.001 && <ellipse cx={spot} cy={G.doors[0][1] + H * 0.5} rx={G.doors[0][2] * 0.62} ry={H * 0.56} fill={LAMP} opacity={0.16 * beamO} />}
          {q > 0.001 && <Qmark x={bx(1)} y={G.doors[1][1] + H * 0.36} s={mix(0.7, 1.15, clamp(q))} o={clamp(q * 2)} />}
          {caption && <Txt x={(G.box[0] + G.box[2]) / 2} y={G.box[3] - 16} s={fsOf(P)} w={700} fill={SEC} o={captionO}>{caption}</Txt>}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// 1 · open — The 2 a.m. call (night-open)
// ====================================================================================================================
const clockText = m => { const r = Math.round(m); return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}` }
const Bolt = ({ x, y0, y1, o = 1 }) => (o > 0.001 ? <path d={`M ${x + 14} ${y0} L ${x - 12} ${mix(y0, y1, 0.52)} L ${x + 5} ${mix(y0, y1, 0.52)} L ${x - 8} ${y1} L ${x + 22} ${mix(y0, y1, 0.4)} L ${x + 5} ${mix(y0, y1, 0.4)} L ${x + 26} ${y0} Z`} fill={LAMP} stroke={BG} strokeWidth="2" strokeLinejoin="round" opacity={o} data-obj="lightning" /> : null)
// a dead service: its glyph with a red ✕ at the corner
const NoGlyph = ({ kind, x, y, s, o, k }) => (o > 0.001 ? (
  <g opacity={o} data-obj={`no ${kind}`}>
    <circle cx={x} cy={y} r={25 * s} fill={SURF} opacity="0.85" />
    {kind === 'pc' ? <Dev type="pc" x={x} y={y - 1} s={0.56 * s} stroke={PRI} /> : <g transform={`translate(${x} ${y}) scale(${0.9 * s})`}><Glyph kind={kind} c={PRI} /></g>}
    <XBadge x={x + 15 * s} y={y + 16 * s} s={0.62 * Math.max(0.85, s) * mix(1.6, 1, k)} o={k} />
  </g>
) : null)
function NightOpen({ A, P }) {
  const G = hqGeo(P), b = A.b
  // --- the building's light
  const stormK = A.p('storm0', 0.12, 0.12)
  const f1 = b > 0 ? 0 : stormK * fo(A, 'back0', 0.9)
  const fixed = b < 3 ? 0 : Math.max(A.p('midmorning3', 0.4, 0.75) * (A.on('same3') ? 0 : 1), 0)
  const lit = b < 3 ? 0 : A.p('forty3', 0.9, 2.0, lin)
  const f2 = b === 0 ? stormK : 1 - Math.max(fixed, lit)
  const day = b < 3 || A.on('same3') ? 0 : A.p('midmorning3', 0.6, 0.35)
  const dot = b === 0 ? fi(A, 'second0', 0.25) : 1 - Math.max(clamp(fixed * 3), clamp(lit * 4))
  const flash = Math.max(pk(A, 'storm0', 0.22), pk(A, 'storm0', 0.3, 0.34))
  // --- the clock
  let min = 120
  if (b === 1) min = mix(120, 135, run(A, 'quarter1', 0.7))
  if (b === 2) min = mix(135, 210, run(A, 'three2', 0.9))
  let clock = clockText(b === 2 && !A.on('three2') ? 135 : min)
  if (b === 3) {
    if (!A.on('same3')) { const q = run(A, 'midmorning3', 0.8); clock = clockText(Math.round(mix(210, 570, q) / 15) * 15) + (q > 0.98 ? '?' : '') } else clock = clockText(mix(120, 160, run(A, 'forty3', 1.5)))
  }
  const clockHi = Math.max(pk(A, 'two0', 1.4), pk(A, 'quarter1', 1.3), pk(A, 'three2', 1.4), pk(A, 'same3', 1), pk(A, 'forty3', 2.2))
  // --- the technician
  const street = G.person.street, closet = G.person.closet
  const homeO = b === 0 ? 1 : b === 1 ? fo(A, 'drive1', 0.35) : 0
  const HX = P ? 86 : 85, HY = P ? 584 : 478 // the house's centre
  const called = b > 0 ? 1 : fi(A, 'technician0', 0.35)
  const carK = b === 1 ? run(A, 'drive1', 1.3, 0.36) : 0, carO = b === 1 ? fi(A, 'drive1', 0.2, 0.36) * fo(A, 'drive1', 0.3, 1.75) : 0
  const carX = mix(P ? 190 : 200, P ? 74 : 66, carK), carY = P ? 590 : 486
  // walks to the door, then to the closets (behind the inset later)
  let who = null
  if (b === 1) {
    const w = run(A, 'quarter1', 1.1, 0.45)
    who = w < 0.45 ? { at: [mix(street[0], street[0] + 30, w / 0.45), street[1]], o: fi(A, 'drive1', 0.3, 1.75) * (1 - clamp((w - 0.25) * 6)) } : { at: [mix(closet[0] + 40, closet[0], clamp((w - 0.5) * 2)), closet[1]], o: clamp((w - 0.5) * 5) }
  } else if (b === 2) who = { at: 'closet' }
  else if (b === 3) {
    if (!A.on('same3')) who = { at: 'closet' }
    else {
      const w = run(A, 'forty3', 1.3, 0.1)
      who = w < 0.45 ? { at: [mix(street[0], street[0] + 26, w / 0.45), street[1]], o: fi(A, 'technician3', 0.3) * (1 - clamp((w - 0.25) * 6)), hi: pk(A, 'technician3', 1.2) } : { at: closet, o: clamp((w - 0.5) * 5) }
    }
  }
  const atClosetNow = b === 3 && A.p('forty3', 1.3, 0.1, easeInOut) >= 0.45
  // --- the binder
  const drop = b === 3 ? A.p('with3k2', 0.45, 0, easeInOut) : 0
  const grow = b === 3 ? run(A, 'smarter3', 0.6, 0.9) : 0
  const bAt = atClosetNow ? [mix(closet[0] + (P ? 44 : 46), P ? 408 : 612, grow), mix(closet[1] - 4, P ? 236 : 188, grow)] : [street[0] + (P ? 58 : 60), mix(street[1] - 60, street[1] - 6, drop)]
  const bO = b === 3 ? (atClosetNow ? clamp((A.p('forty3', 1.3, 0.1, easeInOut) - 0.5) * 5) : clamp(drop * 3) * (1 - clamp((A.p('forty3', 1.3, 0.1, easeInOut) - 0.25) * 6))) : 0
  const bw = atClosetNow ? mix(48, P ? 96 : 92, grow) : 60, bh = atClosetNow ? mix(56, P ? 112 : 108, grow) : 70
  const write = b === 3 ? A.p('wrote3', 1.5, 0, lin) : 0
  // --- the closet doors
  const inK = b === 1 ? run(A, 'doors1', 0.45) : b === 2 ? 1 : b === 3 ? 1 - run(A, 'midmorning3', 0.45) : 0
  const open0 = b > 1 ? 1 : run(A, 'doors1', 0.5, 0.55), open2 = b > 1 ? 1 : run(A, 'doors1', 0.5, 1.25)
  const beam = b === 1 ? (A.on('which1') ? 2 - run(A, 'which1', 0.7) : 2 * run(A, 'doors1', 0.6, 0.85)) : 1
  const turn = b === 2 && A.on('changing2') && !A.reduced ? 34 * Math.sin(clamp(A.since('changing2') / 2.4) * Math.PI * 6) : 0
  // --- the four questions
  const cards = [
    { p: b > 1 ? 1 : b === 1 ? pop(A, 'which1') : 0, hi: Math.max(pk(A, 'which1', 1.3), pk(A, 'smarter3', 0.7)) },
    { p: b > 2 ? 1 : b === 2 ? pop(A, 'settings2') : 0, hi: Math.max(pk(A, 'settings2', 1.2), pk(A, 'smarter3', 0.7, 0.25)) },
    { p: b > 2 ? 1 : b === 2 ? pop(A, 'replaces2') : 0, hi: Math.max(pk(A, 'replaces2', 1.2), pk(A, 'smarter3', 0.7, 0.5)) },
    { p: b > 2 ? 1 : b === 2 ? A.p('changed2', 0.2) : 0, hi: Math.max(pk(A, 'changed2', 1.2), pk(A, 'smarter3', 0.7, 0.75)) },
  ]
  const batO = b === 0 ? A.p('batteries0', 0.3) * fo(A, 'back0', 0.4, 0.5) : 0
  const batQ = 1 - A.p('batteries0', 1.1, 0.15, lin)
  const [bx, by] = P ? [272, 327] : [450, 282]
  const roomS = P ? 0.8 : 1.15
  const no = (i, key, kind) => { const [x, y] = G.roomAt(i); return <NoGlyph key={key} kind={kind} x={x} y={y + (P ? 2 : 6)} s={roomS} o={b === 0 ? fi(A, key, 0.2) : b === 1 ? fo(A, 'doors1', 0.3) : 0} k={b === 0 ? A.p(key, 0.3, 0.12, backOut) : 1} /> }
  const label = 'the technician on call'
  return (
    <g>
      <HqNight
        P={P} t={A.t} reduced={A.reduced} day={day} floor1={f1} floor2={f2} idfDot={dot} ntsO={1}
        lamps={{ f2: Array.from({ length: 8 }, (_, i) => (b === 0 ? 1 - stormK : b === 3 && A.on('forty3') ? clamp(lit * 5 - i * 0.5) : fixed)), f1: b === 0 ? 1 - f1 : 1 }}
        clock={clock} clockHi={clockHi} mdf={{ labelO: 0 }}
        closets={{ o: 1, hi: [0, 1, 2].map(i => Math.max(b === 0 ? pk(A, 'batteries0', 1.2) * 0.6 : 0, i === 1 && b === 3 ? pk(A, 'forty3', 1.5, 1.4) : 0)), swing: [0, b === 3 ? run(A, 'forty3', 0.4, 1.5) : 0, 0] }}
        person={who}
      >
        {b === 0 && [no(1, 'phones0', 'deskphone'), no(3, 'wifi0', 'wifi'), no(4, 'computers0', 'pc')]}
        {b === 1 && [no(1, 'phones0', 'deskphone'), no(3, 'wifi0', 'wifi'), no(4, 'computers0', 'pc')]}
        {batO > 0.001 && (
          <g opacity={batO} data-obj="battery">
            <rect x={bx - 27} y={by - 12} width="50" height="24" rx="5" fill={BG} stroke={PRI} strokeWidth="2.6" />
            <rect x={bx + 24} y={by - 5} width="5" height="10" rx="1.5" fill={PRI} />
            <rect x={bx - 23} y={by - 8} width={42 * batQ} height="16" rx="2" fill={batQ < 0.35 ? WARN : OK} />
            {batQ < 0.02 && <path d={`M ${bx - 19} ${by + 6} L ${bx - 13} ${by - 6}`} stroke={WARN} strokeWidth="3" strokeLinecap="round" opacity={breathe(A)} />}
          </g>
        )}
      </HqNight>
      {/* the storm */}
      {A.reduced ? <Bolt x={P ? 250 : 560} y0={30} y1={P ? 98 : 90} o={b === 0 ? fi(A, 'storm0', 0.1) : 0} /> : (
        <g>
          <Bolt x={P ? 236 : 330} y0={28} y1={P ? 98 : 90} o={pk(A, 'storm0', 0.55)} />
          <Bolt x={P ? 330 : 640} y0={28} y1={P ? 98 : 90} o={pk(A, 'storm0', 0.6, 0.3)} />
          {flash > 0.001 && <rect x="0" y="0" width={P ? 540 : 960} height={P ? 675 : 540} fill={LAMP} opacity={0.2 * flash} />}
        </g>
      )}
      <TagPill x={40} y={46} text="headquarters" glow={pk(A, 'hq0', 1.5)} />
      {/* at home */}
      {homeO > 0.001 && (
        <g opacity={homeO} data-obj="house">
          <path d={`M ${HX - 44} ${HY + 36} L ${HX - 44} ${HY - 8} L ${HX} ${HY - 38} L ${HX + 44} ${HY - 8} L ${HX + 44} ${HY + 36} Z`} fill={called > 0.001 ? tint(LAMP, Math.round(4 + 14 * called)) : SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
          <path d={`M ${HX - 53} ${HY - 2} L ${HX} ${HY - 38} L ${HX + 53} ${HY - 2}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <g opacity={called}>
            <PersonGlyph x={HX - 13} y={HY + 14} s={1.25} />
            <g transform={`translate(${HX + 20} ${HY + mix(22, 8, called)}) rotate(${b === 0 && A.on('technician0') && !A.reduced ? 14 * Math.sin(T0(A) * 34) * pk(A, 'technician0', 1.8) : 0})`}><rect x="-6" y="-11" width="12" height="22" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" /><path d="M -2 7 L 2 7" stroke={PRI} strokeWidth="2" /></g>
            {b === 0 && [0, 1].map(i => <path key={i} d={`M ${HX + 29 + i * 5} ${HY - 4 - i * 3} Q ${HX + 34 + i * 6} ${HY + 6} ${HX + 29 + i * 5} ${HY + 16 + i * 3}`} fill="none" stroke={PRI} strokeWidth="2" strokeLinecap="round" opacity={pk(A, 'technician0', 1.8, i * 0.12)} />)}
          </g>
          <Txt x={HX + 66} y={HY + 32} s={fsOf(P)} w={700} anchor="start">{typ(label, b > 0 ? 1 : tp(A, 'technician0', label))}</Txt>
          <g opacity={b > 0 ? 1 : fi(A, 'never0', 0.2)}>
            <circle cx={HX + 26} cy={HY - 40} r="3" fill={WARN} /><circle cx={HX + 38} cy={HY - 40} r="4.5" fill={WARN} />
            <Qmark x={HX + 66} y={HY - 26} s={0.8 * mix(0.6, 1, b > 0 ? 1 : pop(A, 'never0')) * (1 + 0.05 * breathe(A))} />
          </g>
        </g>
      )}
      {/* the drive over */}
      {carO > 0.001 && (
        <g opacity={carO} data-obj="road">
          <path d={P ? 'M 28 616 L 330 616' : 'M 28 510 L 420 510'} stroke={SEC} strokeWidth="3" strokeLinecap="round" strokeDasharray="16 12" strokeDashoffset={A.reduced ? 0 : -carK * 160} />
          <g transform={`translate(${carX} ${carY}) scale(-1 1)`}><StoryGlyph kind="car" s={2} /><path d="M 32 2 L 60 -4 L 60 12 Z" fill={LAMP} opacity="0.35" /></g>
        </g>
      )}
      <ClosetInset
        P={P} k={inK} swing={[open0, b > 2 ? 1 : b === 2 ? run(A, 'switch2', 0.5) : 0, open2]}
        beam={beam} beamO={b === 1 ? fi(A, 'doors1', 0.3, 0.5) : b === 2 ? fo(A, 'changing2', 0.4) : 0}
        q={b === 1 ? A.p('nobody1', 0.2) : b === 2 ? 1 - A.p('switch2', 0.2) : 0} hi={[0, b === 1 ? pk(A, 'which1', 1.3) : 0, 0]}
        wrench={b === 2 ? { o: fi(A, 'changing2', 0.2) * fo(A, 'three2', 0.4, 0.3), rot: turn } : null}
        tags={[0, 1, 2].map(i => (b > 2 ? 1 : b === 2 ? pop(A, 'changing2', 0.45 + i * 0.75) : 0))}
      />
      <NightBoard P={P} y={P ? [522, 588] : undefined} cards={cards} />
      {/* the paperwork */}
      <Binder P={P} x={bAt[0]} y={bAt[1]} w={bw} h={bh} o={bO} hi={Math.max(pk(A, 'with3k2', 1.2), pk(A, 'wrote3', 1.8) * 0.7)} pages={Array.from({ length: 6 }, (_, i) => ({ p: write > (i + 0.5) / 6 ? 1 : 0 }))} />
      {b === 3 && write > 0.001 && <g opacity={clamp(write * 8) * (1 - clamp((write - 0.94) * 12))}><StoryGlyph kind="pencil" x={bAt[0] + bw / 2 + 12} y={bAt[1] - bh / 2 + bh * write - 8 + (A.reduced ? 0 : 3 * Math.sin(T0(A) * 30))} s={1.05} /></g>}
    </g>
  )
}

// ====================================================================================================================
// 2 · families — Four families of paperwork (paper-families)
// ====================================================================================================================
const FAMS = [
  { title: 'Documentation', line: 'what do we have?', t: 'documentation1', l: 'have1', b: 1 },
  { title: 'Life cycle', line: 'how long will it last?', t: 'lifecycle1', l: 'last1', b: 1 },
  { title: 'Change', line: 'how does it change?', t: 'change2', l: 'chq2', b: 2 },
  { title: 'Configuration', line: 'what are its settings?', t: 'configuration2', l: 'settings2', b: 2 },
]
const CrateBox = ({ x, y, s = 1, worn = 0, o = 1 }) => (o > 0.001 ? (
  <g transform={`translate(${x} ${y}) scale(${s})${worn ? ' rotate(7)' : ''}`} opacity={o} data-obj="box" strokeLinejoin="round" strokeLinecap="round">
    <rect x="-14" y="-12" width="28" height="24" rx="2" fill={worn ? BG : SURF} stroke={worn ? SEC : PRI} strokeWidth="2.4" strokeDasharray={worn ? '5 4' : undefined} />
    {worn ? <path d="M -6 -12 L -1 -4 L -5 1 L 2 12" fill="none" stroke={SEC} strokeWidth="2" /> : <path d="M -14 -4 L 14 -4 M 0 -12 L 0 -4" fill="none" stroke={PRI} strokeWidth="2" />}
  </g>
) : null)
const FanCard = ({ x, y, rot, o }) => (o > 0.001 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} data-obj="exam question">
    <rect x="-46" y="-26" width="92" height="52" rx="7" fill={SURF} stroke={PRI} strokeWidth="2.2" />
    {[-12, 0, 12].map((d, i) => <path key={d} d={`M -36 ${d} L ${i === 2 ? -2 : 10} ${d}`} stroke={SEC} strokeWidth="4" strokeLinecap="round" />)}
    <Txt x={29} y={9} s={24} w={900} fill={PURPLE}>?</Txt>
  </g>
) : null)
function PaperFamilies({ A, P }) {
  const b = A.b, W = P ? 238 : 300, H = 116
  const at = P ? [[28, 270], [274, 270], [28, 400], [274, 400]] : [[40, 90], [620, 90], [40, 258], [620, 258]]
  const outK = b === 4 ? fo(A, 'exam4', 0.35) : b > 4 ? 0 : 1
  const [SX, SY] = P ? [270, 196] : [480, 224]
  const seen = (f, k, d = 0.35, dl = 0) => (b > f.b ? 1 : b === f.b ? fi(A, k, d, dl) : 0)
  const typed = (f, k, text) => (b > f.b ? 1 : b === f.b ? tp(A, k, text) : 0)
  const one = (B, k, dl = 0) => (b > B ? 1 : b === B ? pop(A, k, dl) : 0)
  const nextK = b > 3 ? 1 : b === 3 ? pop(A, 'next3') : 0
  // centred until the four questions need the room below
  const shF = P ? 0 : b < 3 ? 48 : b === 3 ? 48 * (1 - run(A, '#3', 0.6)) : 0, shB = b === 4 ? (P ? 44 : 46) * (1 - run(A, 'answer4', 0.5)) : 0
  const small = b === 3 ? run(A, 'other3', 0.5, 0.5) : 0
  const pics = [
    // a page with the switch on it
    (x, cy) => (
      <g>
        <path d={`M ${x} ${cy - 22} L ${x + 56} ${cy - 22} L ${x + 66} ${cy - 12} L ${x + 66} ${cy + 22} L ${x} ${cy + 22} Z`} fill={BG} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" />
        <Dev type="switch" x={x + 33} y={cy - 4} s={0.5} />
        <path d={`M ${x + 9} ${cy + 14} L ${x + 50} ${cy + 14}`} stroke={SEC} strokeWidth="2.6" strokeLinecap="round" />
      </g>
    ),
    // a line from a new box to a worn one
    (x, cy) => {
      const w = W - 40, x1 = x + w, q = b > 1 ? 1 : run(A, 'lifecycle1', 1.6, 0.4), upd = one(1, 'updated1'), stop = one(1, 'stops1'), plan = b > 1 ? 1 : A.p('plan1', 0.2)
      return (
        <g>
          <path d={`M ${x + 34} ${cy} L ${mix(x + 34, x1 - 32, q)} ${cy}`} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
          <CrateBox x={x + 15} y={cy} />
          <CrateBox x={x1 - 14} y={cy} worn={1} o={clamp((q - 0.8) * 5)} />
          {upd > 0.001 && <g opacity={clamp(upd * 2)} transform={`translate(${x + w * 0.36} ${cy - 24 * (1 - upd) - 1}) scale(0.72)`} data-obj="package"><circle r="22" fill={SURF} /><Glyph kind="update31" c={PRI} /></g>}
          {stop > 0.001 && <path d={`M ${x + w * 0.76} ${cy - 17 * stop} L ${x + w * 0.76} ${cy + 17 * stop}`} stroke={WARN} strokeWidth="5" strokeLinecap="round" />}
          {plan > 0.001 && <g opacity={plan} transform={`translate(${x + w * 0.6} ${cy - 1}) scale(${0.8 * mix(1.35, 1, plan)})`} data-obj="calendar"><circle r="20" fill={SURF} /><Glyph kind="calendar31" c={PRI} /></g>}
        </g>
      )
    },
    // a ticket: ask, approve, write
    (x, cy) => {
      const w = P ? 150 : 170
      return (
        <g>
          <path d={`M ${x} ${cy - 21} L ${x + w} ${cy - 21} L ${x + w} ${cy - 7} A 7 7 0 0 0 ${x + w} ${cy + 7} L ${x + w} ${cy + 21} L ${x} ${cy + 21} L ${x} ${cy + 7} A 7 7 0 0 0 ${x} ${cy - 7} Z`} fill={BG} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" />
          <path d={`M ${x + w * 0.2} ${cy} L ${x + w * 0.8} ${cy}`} stroke={SEC} strokeWidth="2.4" />
          {[0.2, 0.5, 0.8].map((f, i) => {
            const k = b > 2 ? 1 : pop(A, 'asks2', i * 0.9 + (i === 2 ? 0.3 : 0))
            return <g key={f}><circle cx={x + w * f} cy={cy} r="9" fill={BG} stroke={PRI} strokeWidth="2.2" />{k > 0.001 && <circle cx={x + w * f} cy={cy} r={6 * k} fill={OK} />}</g>
          })}
        </g>
      )
    },
    // two settings cards side by side
    (x, cy) => {
      const nowO = b > 2 ? 1 : b === 2 ? fi(A, 'now2', 0.25) : 0, shO = b > 2 ? 1 : b === 2 ? A.p('should2', 0.2) : 0
      const lab = 1 - clamp(small * 5), x2 = x + (P ? 84 : 108)
      const card = (cx, k, hi) => (
        <g key={k}>
          {glowR(cx, cy - 20, 34, 40, hi, 4, WARN, 3)}
          <rect x={cx} y={cy - 20} width="34" height="40" rx="4" fill={BG} stroke={PRI} strokeWidth="2.2" />
          {[-10, 0, 10].map((d, i) => <path key={d} d={`M ${cx + 6} ${cy + d} L ${cx + (i === 1 ? 20 : 27)} ${cy + d}`} stroke={k === 'b' && i === 1 ? OK : SEC} strokeWidth="3" strokeLinecap="round" />)}
        </g>
      )
      return (
        <g>
          {card(x, 'a', pk(A, 'now2', 1.6))}{card(x2, 'b', pk(A, 'should2', 1.6))}
          <Txt x={x + 40} y={cy + 7} s={fsOf(P)} w={700} anchor="start" o={nowO * lab}>now</Txt>
          <Txt x={x2 + 40} y={cy + 7} s={fsOf(P)} w={700} anchor="start" o={shO * lab}>should be</Txt>
        </g>
      )
    },
  ]
  const num = i => { const [x, y] = at[i]; return [x + W - (P ? 19 : 23), y + 24] }
  const docks = [
    { card: 0, to: num(0), p: b === 3 ? run(A, 'closet3', 0.7) : 0, hi: pk(A, 'closet3', 0.9, 0.6) },
    { card: 2, to: [num(0)[0] - (P ? 31 : 34), num(0)[1]], p: b === 3 ? run(A, 'replaces3', 0.7) : 0, hi: pk(A, 'replaces3', 0.9, 0.6) },
    { card: 1, to: num(3), p: b === 3 ? run(A, 'settings3', 0.7) : 0, hi: pk(A, 'settings3', 0.9, 0.6) },
    { card: 3, to: num(2), p: b === 3 ? run(A, 'changed3', 0.7) : 0, hi: pk(A, 'changed3', 0.9, 0.6) },
  ]
  const bk = b === 4 ? run(A, 'exam4', 0.55, 0.4) : 0
  const BX = P ? 270 : 480, BY = P ? 300 : 270
  const q1 = '1 · What question does it answer?', q2 = '2 · What does it leave out?'
  return (
    <g>
      {outK > 0.001 && (
        <g opacity={outK} transform={shF > 0.05 ? `translate(0 ${shF.toFixed(1)})` : undefined}>
          <g data-obj="IDF2SW">
            {(() => { const [hw, hh] = [halfOf('switch', 1)[0], halfOf('switch', 1)[1]], s = (P ? 82 : 84) / hw; return (<g>{glowR(SX - 82, SY - hh * s, 164, hh * 2 * s, Math.max(pk(A, 'switch0', 1.5), pk(A, 'idf2sw0', 1.2)), 10)}<Dev type="switch" x={SX} y={SY} s={s} t={A.t} reduced={A.reduced} /></g>) })()}
            <Txt x={SX} y={P ? 258 : 300} s={22} w={800}>{typ('IDF2SW', b > 0 ? 1 : A.p('idf2sw0', 0.35, 0, lin))}</Txt>
          </g>
          {FAMS.map((f, i) => {
            const [x, y] = at[i], cy = y + 62, k = seen(f, f.t, 0.3), x0 = x + 16
            const mine = i === 0 ? 0 : small, hiN = i > 0 && b === 3 ? pk(A, 'other3', 1.8, (i - 1) * 0.25) : 0
            const pulse = pk(A, 'four0', 0.8, i * 0.35)
            const qk = b > 0 ? 1 : A.p('question0', 0.2)
            const pill = i === 0 ? (b === 3 ? pop(A, 'today3') : 0) : b === 3 ? nextK : 0
            const art = pics[i](x0, cy)
            return (
              <g key={f.title} data-obj={`family ${i + 1}`}>
                {glowR(x, y, W, H, Math.max(pulse, hiN, b === f.b ? pk(A, f.t, 1.3) : 0), 10, WARN, 3)}
                <rect x={x} y={y} width={W} height={H} rx="10" fill={k > 0.5 ? SURF : BG} stroke={k > 0.5 ? PRI : SEC} strokeWidth="2.2" strokeDasharray={k > 0.5 ? undefined : '8 7'} />
                <g opacity={qk * (1 - k)}><Qmark x={x + W / 2} y={y + H / 2} s={0.95} /></g>
                <Txt x={x0} y={y + 31} s={20} w={800} anchor="start">{typ(f.title, typed(f, f.t, f.title))}</Txt>
                {k > 0.001 && <g opacity={k * mix(1, 0.75, mine)}>{mine > 0.001 ? <g transform={`translate(${x0} ${cy}) scale(${mix(1, P ? 0.4 : 0.5, mine).toFixed(3)}) translate(${-x0} ${-cy})`}>{art}</g> : art}</g>}
                <Txt x={x0} y={y + 105} s={fsOf(P)} w={600} anchor="start">{typ(f.line, typed(f, f.l, f.line))}</Txt>
                {pill > 0.001 && <TagPill x={x + W - 12} y={cy + 1} anchor="end" text={i === 0 ? 'today' : 'next class'} p={1} o={clamp(pill * 1.5)} glow={i === 0 ? pk(A, 'today3', 1.4) : pk(A, 'next3', 1.4)} />}
              </g>
            )
          })}
          {b >= 3 && <NightBoard P={P} y={P ? [530, 592] : undefined} h={P ? 52 : undefined} nums={b === 3 ? docks : []} cards={[0, 1, 2, 3].map(i => ({ p: b > 3 ? 0 : A.p('storms3', 0.4, i * 0.14, backOut) }))} />}
        </g>
      )}
      {bk > 0.001 && (
        <g transform={shB > 0.05 ? `translate(0 ${shB.toFixed(1)})` : undefined}>
          {[-1, 0, 1].map((d, i) => { const k = b === 4 ? A.p('qs4', 0.45, i * 0.22, backOut) : 0; return <FanCard key={d} x={BX + d * (P ? 112 : 124) * clamp(k)} y={mix(BY - 60, P ? 146 : 122, clamp(k)) + Math.abs(d) * 6} rot={d * 7 * clamp(k)} o={clamp(k * 2)} /> })}
          <Binder P={P} x={BX} y={BY + 40 * (1 - bk)} form="open" o={bk} open={bk} hi={pk(A, 'binder4', 1.4)} pages={[0, 1, 2, 3, 4, 5].map(i => ({ p: 0, o: A.p('fits4', 0.3, i * 0.12), hi: pk(A, 'fits4', 0.7, i * 0.12) }))} />
          <Txt x={BX} y={P ? 500 : 440} s={P ? 21 : 22} w={800}>{typ(q1, tp(A, 'answer4', q1))}</Txt>
          <Txt x={BX} y={P ? 540 : 478} s={P ? 21 : 22} w={800} o={A.p('leave4', 0.2)}>{q2}</Txt>
        </g>
      )}
    </g>
  )
}
PaperFamilies.hud = ({ A, P }) => { const o = A.b === 4 ? fi(A, 'binder4', 0.4) : 0; return o > 0.001 ? <BinderTracker P={P} o={o} pPillO={P ? fi(A, 'binder4', 0.25) * fo(A, 'binder4', 0.3, 2.6) : 0} pulse={[0, 1, 2, 3, 4, 5].map(i => pk(A, 'binder4', 0.8, 0.2 + i * 0.12))} /> : null }

// ====================================================================================================================
// 3 · diagrams — Physical and logical (two-diagrams)
// ====================================================================================================================
// the gateway: a round router mark, opaque
const Gate = ({ x, y, r = 22, o = 1, hi = 0, s = 1 }) => (o > 0.001 ? (
  <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="gateway">
    {hi > 0.001 && <circle r={r + 6} fill={WARN} opacity={0.35 * clamp(hi)} />}
    <circle r={r} fill={SURF} stroke={PRI} strokeWidth="2.6" />
    {[0, 90, 180, 270].map((a, i) => <path key={a} transform={`rotate(${a})`} d={i % 2 ? `M 0 ${-r * 0.72} L 0 ${-r * 0.26} M ${-r * 0.2} ${-r * 0.44} L 0 ${-r * 0.24} L ${r * 0.2} ${-r * 0.44}` : `M 0 ${-r * 0.24} L 0 ${-r * 0.72} M ${-r * 0.2} ${-r * 0.54} L 0 ${-r * 0.74} L ${r * 0.2} ${-r * 0.54}`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />)}
  </g>
) : null)
const Oval = ({ box, label, o = 1, p = 1, hi = 0, labHi = 0, dash, P, c = PURPLE }) => {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, r = Math.min(56, (y1 - y0) / 2, (x1 - x0) / 2), w = textW(label || '', fsOf(P)) + 18
  return (
    <g opacity={clamp(o)} data-obj={label || 'oval'}>
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, r)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={r} fill={tint(c, 9)} stroke={c} strokeWidth="2.4" strokeDasharray={dash ? '7 6' : p >= 0.999 ? undefined : `${1200 * p} 1200`} />
      {label && !dash && <g>{labHi > 0.001 && <rect x={(x0 + x1) / 2 - w / 2} y={y0 + 7} width={w} height="26" rx="8" fill={WARN} opacity={0.34 * labHi} />}<Txt x={(x0 + x1) / 2} y={y0 + 27} s={fsOf(P)} w={800} fill={c}>{label}</Txt></g>}
      {label && dash && <Txt x={(x0 + x1) / 2} y={(y0 + y1) / 2 + 7} s={fsOf(P)} w={700}>{label}</Txt>}
    </g>
  )
}
const MapPin = ({ x, y, o = 1, s = 1 }) => (o > 0.001 ? <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="map pin"><path d="M 0 0 C -5 -10 -13 -15 -13 -25 A 13 13 0 1 1 13 -25 C 13 -15 5 -10 0 0 Z" fill={WARN} stroke={BG} strokeWidth="2" /><circle cx="0" cy="-25" r="5" fill={BG} /></g> : null)
// a magnifier you can see through: (x, y) = the middle of the glass, the handle up and to the right
const Lens = ({ x, y, r = 26, o = 1 }) => (o > 0.001 ? (
  <g opacity={o} data-obj="magnifier" fill="none" strokeLinecap="round">
    <circle cx={x} cy={y} r={r} stroke={BG} strokeWidth="9" /><circle cx={x} cy={y} r={r} stroke={PRI} strokeWidth="4.5" />
    <path d={`M ${x + r * 0.76} ${y - r * 0.76} L ${x + r * 1.45} ${y - r * 1.45}`} stroke={PRI} strokeWidth="8" />
  </g>
) : null)
const PcCopy = ({ x, y, name, dy, o = 1, nameO = 1, hi = 0, P, s = 0.6 }) => (o > 0.001 ? (
  <g opacity={clamp(o)} data-obj={name}>
    {glowR(x - 24, y - 18, 48, 34, hi, 7, WARN, 3)}
    <Dev type="pc" x={x} y={y} s={s} stroke={PRI} />
    <Txt x={x} y={y + dy} s={fsOf(P)} w={700} o={nameO}>{name}</Txt>
  </g>
) : null)
// where a thing really is now, over a drawing that still shows the old place: an amber ghost
const NowHere = ({ P, type, x, y, dy = 40, side = 0, o = 1, textO = 1 }) => {
  const [w, h] = type === 'pc' ? [25, 20] : [32, 17]
  return o > 0.001 ? (
    <g opacity={clamp(o)} data-obj="the new place">
      <rect x={x - w} y={y - h} width={2 * w} height={2 * h} rx="6" fill={tint(WARN, 12)} stroke={WARN} strokeWidth="2.2" strokeDasharray="6 5" />
      <g opacity="0.75"><Dev type={type} x={x} y={type === 'pc' ? y + 1 : y} s={type === 'pc' ? 0.5 : 0.44} stroke={WARN} /></g>
      <Txt x={side ? x + w + 8 : x} y={side ? y + 7 : y + dy} s={fsOf(P)} w={700} anchor={side ? 'start' : 'middle'} fill={WARN} o={textO}>now here</Txt>
    </g>
  ) : null
}
const TITLE1 = 'physical diagram', TITLE2 = 'logical diagram', OUT1 = 'leaves out: VLANs, subnets', OUT2 = 'leaves out: rooms, racks, cables'
function TwoDiagrams({ A, P }) {
  const b = A.b, F = fsOf(P)
  const up = (B, k, d = 0.4, dl = 0) => (b > B ? 1 : b === B ? A.p(k, d, dl) : 0)
  const one = (B, k, dl = 0) => (b > B ? 1 : b === B ? pop(A, k, dl) : 0)
  const glide = b > 2 ? 1 : b === 2 ? run(A, 'logical2', 0.7) : 0
  const at = glide <= 0 ? 'wide' : glide >= 1 ? 'left' : { from: 'wide', to: 'left', k: glide }
  const M = miniGeo(P, at), L = miniGeo(P, 'left')
  const old = b < 5 ? 1 : fo(A, '#5', 0.25) // everything of b0–b4 goes before the two exam cards arrive
  const early = 1 - clamp(glide * 4) // tags that only fit in the wide picture
  // --- the building
  const stale = b === 4 ? run(A, 'move4', 0.7) * (1 - run(A, 'which4', 0.6)) : 0
  const lift = id => (b === 0 ? pop(A, 'three0', { Floor2PC: 0, StaffPC2: 0.45, ExamPC2: 0.8 }[id]) : 1)
  const sw = id => (b === 0 ? pop(A, 'switches0', id === 'CoreSW' ? 0.35 : 0) : 1)
  const pcHi = b === 3 ? pk(A, 'computers3', 1.3) : 0
  const boxO = b < 3 ? 1 : b === 3 ? fo(A, 'wat3', 0.4) : 0
  const outHi = pk(A, 'out2', 1.8)
  const devices = {
    Floor2PC: { o: lift('Floor2PC'), hi: Math.max(pcHi, pk(A, 'floor2pc3', 1)) },
    IDF2SW: { o: sw('IDF2SW'), hi: Math.max(pk(A, 'find1', 1.4), pk(A, 'move4', 1.6)) },
    CoreSW: { o: sw('CoreSW'), dx: P ? 0 : 10 * glide, hi: pk(A, 'traffic2', 1) },
    StaffPC2: { o: lift('StaffPC2'), hi: Math.max(pcHi, pk(A, 'staffpc23', 1)) },
    ExamPC2: { o: lift('ExamPC2'), hi: Math.max(pcHi, pk(A, 'exampc23', 1)) },
  }
  const links = {
    run: { o: b > 1 || (b === 1 && A.on('cable1')) ? 1 : 0, p: b > 1 ? 1 : b === 1 ? run(A, 'cable1', 0.7) : 0, hi: Math.max(pk(A, 'cable1', 1), pk(A, 'run1', 1.6), outHi) },
    bb: { o: b > 1 || (b === 1 && A.since('cable1') > 0.62) ? 1 : 0, p: b > 1 ? 1 : b === 1 ? run(A, 'cable1', 0.8, 0.6) : 0, hi: Math.max(pk(A, 'port1', 1.2), outHi) },
    staff: { p: up(1, 'cable1', 0.7, 1), o: up(1, 'cable1', 0.2, 1) }, exam: { p: up(1, 'cable1', 0.7, 1.2), o: up(1, 'cable1', 0.2, 1.2) },
  }
  const bx = (k, d, hk) => ({ p: b > 1 ? 1 : b === 1 ? A.p(k, 0.5, d, easeInOut) : 0, textO: early, o: boxO, hi: Math.max(pk(A, k, 1.2, d), hk ? outHi : 0) })
  const portO = b > 1 ? early : b === 1 ? pop(A, 'port1') : 0
  // --- titles and what each leaves out
  const tx1 = P ? 270 : mix(480, 255, glide), ty1 = P ? mix(212, 88, glide) : 84, tx2 = P ? 270 : 710, ty2 = P ? 328 : 84
  const w1 = textW(TITLE1, 22) / 2 + 12, w2 = textW(TITLE2, 22) / 2 + 12
  const tO = (k, end) => (b === 4 ? A.p(k, 0.35, 0, backOut) * fo(A, end, 0.35) : 0)
  const wrong1 = tO('physical4', 'change4'), wrong2 = tO('logical4', 'which4')
  const peek = b > 0 ? 1 : A.p('several0', 0.25)
  // --- the logical page
  const LP = P
    ? { box: [24, 340, 516, 610], gw: [270, 370], fw: [392, 370], bus: 406, edge: 516, v10: [30, 424, 300, 534], v20: [330, 424, 510, 534], third: [200, 548, 340, 596], pc: { Floor2PC: [100, 476], StaffPC2: [228, 476], ExamPC2: [420, 476] }, dy: 38, hop: [140, 572], wait: [420, 560], grow: 606, down: [[165, 424], [420, 424]] }
    : { box: [500, 104, 920, 440], gw: [710, 150], fw: [805, 150], bus: 196, edge: 920, v10: [512, 220, 730, 370], v20: [748, 220, 910, 370], third: [640, 385, 780, 432], pc: { Floor2PC: [568, 288], StaffPC2: [674, 288], ExamPC2: [829, 288] }, dy: 40, hop: [576, 402], wait: [829, 389], grow: 432, down: [[621, 220], [829, 220]] }
  const pageK = b > 2 ? 1 : b === 2 ? run(A, 'logical2', 0.6, 0.15) : 0
  const back = P ? [44, 252, 510, 450] : [84, 124, 914, 420]
  const pBox = lerpP(back, LP.box, pageK)
  const drop = b > 2 ? 1 : b === 2 ? run(A, 'traffic2', 0.6) : 0
  const from = L.nodes.CoreSW, gAt = [mix(from[0], LP.gw[0], drop), mix(from[1], LP.gw[1], drop) - 40 * Math.sin(Math.PI * drop)]
  const lineP = b > 2 ? 1 : b === 2 ? run(A, 'traffic2', 0.5, 0.6) : 0
  const arm = d => [LP.gw, [LP.gw[0], LP.bus], [d[0], LP.bus], d], armL = arm(LP.down[0]), armR = arm(LP.down[1])
  const flow = [...armL.slice().reverse(), ...armR.slice(1)]
  const ov = up(2, 'subnets2', 0.35), ov2 = up(2, 'subnets2', 0.35, 0.3)
  const hop = b === 4 ? run(A, 'change4', 0.7) * (1 - run(A, 'which4', 0.6)) : 0
  const growK = b === 4 ? run(A, 'change4', 0.5) * (1 - run(A, 'which4', 0.6)) : 0
  const fw = one(2, 'firewalls2'), tun = b > 2 ? 1 : b === 2 ? run(A, 'tun2', 0.6) : 0
  const third = b === 2 ? fi(A, 'planning2', 0.35) * fo(A, 'out2', 0.4) : 0
  const reach = b === 2 ? A.p('reached2', 0.35, 0, backOut) * fo(A, 'out2', 0.4) : 0
  const copy = (id, key, land) => {
    if (b < 3 || (b === 3 && !A.on(key))) return null
    // ExamPC2 waits on the page, outside both ovals, until its VLAN is named
    const q = b > 3 ? 1 : run(A, key, 0.8), a = L.nodes[id], z = LP.pc[id], w = land ? LP.wait : z, q2 = land ? (b > 3 ? 1 : run(A, land, 0.6)) : 0
    let x = mix(mix(a[0], w[0], q), z[0], q2), y = mix(mix(a[1], w[1], q) - (P ? 20 : 46) * Math.sin(Math.PI * q), z[1], q2)
    return <PcCopy key={id} P={P} x={x} y={y} name={id} dy={LP.dy} nameO={clamp((q - 0.7) / 0.25)} o={b > 3 ? 1 : clamp(A.p(key, 0.2) * 2)} hi={Math.max(id === 'ExamPC2' ? pk(A, 'change4', 1.4) : 0, id !== 'ExamPC2' ? pk(A, 'together3', 1.4) : 0)} />
  }
  const gap = b === 3 ? pk(A, 'apart3', 1.6) : 0
  const gx = (LP.v10[2] + LP.v20[0]) / 2
  // --- the two exam cards
  const ck = b === 5 ? fi(A, '#5', 0.3, 0.27) : 0
  const C1 = P ? [24, 84, 516, 326] : [60, 84, 470, 300], C2 = P ? [24, 346, 516, 588] : [490, 84, 900, 300]
  // phones: one card above the other, the building drawn 1.35 times as large
  const bz = P ? 1.35 : 1, bar = P ? [0, 0, 341, 134] : [78, 128, 452, 284], B = miniGeo(P, 'bar', bar)
  const c2x = (C2[0] + C2[2]) / 2, cg = [c2x, P ? 418 : 146], ow = P ? 206 : 170, oy = P ? [474, 568] : [198, 276]
  const e10 = [c2x - ow - 5, oy[0], c2x - 5, oy[1]], e20 = [c2x + 5, oy[0], c2x + ow + 5, oy[1]]
  const eflow = [[c2x - ow / 2 - 5, oy[0]], [c2x - ow / 2 - 5, cg[1]], cg, [c2x + ow / 2 + 5, cg[1]], [c2x + ow / 2 + 5, oy[0]]]
  return (
    <g>
      {old > 0.001 && (
        <g opacity={old} transform={`translate(0 ${P ? 7 : 14})`}>
          {/* the second page: first an edge behind the building, then the logical diagram */}
          {peek > 0.001 && pageK < 0.02 && <Page box={back} o={peek * 0.85} c={SEC} />}
          {pageK >= 0.02 && glide < 0.999 && <Page box={pBox} />}
          <MiniHQ
            P={P} t={A.t} reduced={A.reduced} at={at} devices={devices} links={links}
            hi={pk(A, 'building1', 1.4)} floorHi={{ f2: pk(A, 'floors0', 1), f1: pk(A, 'floors0', 1, 0.6) }}
            boxes={{ room: bx('room1', 0, 1), idf: bx('closet1', 0, 1), mdf: bx('closet1', 0.35, 1) }}
            ports={{ idf: { o: portO, hi: pk(A, 'port1', 1.4) }, core: { o: portO, hi: pk(A, 'port1', 1.4, 0.2) } }}
            stairs={{ hi: b === 3 && A.on('stairs3') ? (A.reduced ? 1 : pk(A, 'stairs3', 0.6) + pk(A, 'stairs3', 0.6, 0.7) + pk(A, 'stairs3', 0.6, 1.4)) : 0 }}
          >
            {stale > 0.02 && <NowHere P={P} type="switch" x={L.nodes.IDF2SW[0] - 86 * stale} y={L.nodes.IDF2SW[1]} dy={P ? 38 : -26} o={clamp(stale * 2)} textO={clamp(stale * 4 - 3)} />}
            {b === 1 && (() => { const q = M.nodes.IDF2SW, k = A.p('find1', 0.4, 0, backOut) * fo(A, 'run1', 0.35); return k > 0.001 ? <Lens x={q[0]} y={q[1] - 26 * (1 - k)} r={P ? 18 : 22} o={clamp(k)} /> : null })()}
            {b === 1 && fi(A, 'contractor1', 0.2) > 0.001 && <ShopGlyph kind="ladder" x={P ? 497 : 820} y={(P ? 300 : 200) + 12 * (1 - pop(A, 'contractor1'))} s={P ? 1.25 : 2.6} o={fi(A, 'contractor1', 0.2)} />}
          </MiniHQ>
          {/* the building's title and what it leaves out */}
          {(b > 0) && (
            <g>
              {glowR(tx1 - w1, ty1 - 20, 2 * w1, 28, Math.max(pk(A, 'physical1', 1.2), pk(A, 'which4', 1.8, 0.3)), 8, WARN, 2)}
              <Txt x={tx1} y={ty1} s={22} w={800}>{typ(TITLE1, b > 1 ? 1 : A.p('physical1', 0.5, 0, lin))}</Txt>
              <Txt x={P ? 36 : mix(60, 40, glide)} y={P ? 480 : 440} s={F} w={700} anchor="start" fill={WARN} o={(b > 1 ? 1 : A.p('vlan1', 0.2)) * (P ? 1 - clamp(glide * 3) : 1)}>{OUT1}</Txt>
              {wrong1 > 0.001 && <TagPill x={tx1 + w1 + (P ? 6 : 2)} y={ty1 - 7} anchor="start" text="out of date" p={1} o={wrong1} warn={1} />}
            </g>
          )}
          {b === 0 && <Qmark x={P ? 270 : 800} y={P ? 490 : 176} s={A.p('one0', 0.35, 0, backOut) * 1.2} o={fi(A, 'one0', 0.15)} />}
          {b === 3 && (() => { const k = pop(A, 'wat3'); return k > 0.001 ? <g opacity={clamp(k) * fo(A, 'apart3', 0.4)} transform={`translate(${P ? 412 : 392} ${P ? 82 : 78}) scale(${1.05 * k})`}><Glyph kind="eye" c={PRI} /></g> : null })()}
          {/* the logical diagram */}
          {pageK > 0.02 && (
            <g opacity={clamp(pageK * 2 - 0.9)}>
              {glide >= 0.999 && <Page box={LP.box} />}
              {glowR(tx2 - w2, ty2 - 20, 2 * w2, 28, Math.max(pk(A, 'logical2', 1.4, 0.4), pk(A, 'which4', 1.8, 0.3)), 8, WARN, 2)}
              <Txt x={tx2} y={ty2} s={22} w={800}>{typ(TITLE2, b > 2 ? 1 : A.p('logical2', 0.45, 0.35, lin))}</Txt>
              {wrong2 > 0.001 && <TagPill x={P ? 506 : 910} y={P ? 590 : 418} anchor="end" text="out of date" p={1} o={wrong2} warn={1} />}
              {/* leaving the network: firewall, then a tunnel to the page's edge */}
              {fw > 0.001 && <path d={`M ${LP.gw[0]} ${LP.gw[1]} L ${LP.fw[0]} ${LP.fw[1]}`} stroke={PRI} strokeWidth="3" opacity={clamp(fw * 2)} />}
              {tun > 0.001 && <path d={`M ${LP.fw[0]} ${LP.fw[1]} L ${mix(LP.fw[0], LP.edge, tun)} ${LP.fw[1]}`} stroke={PRI} strokeWidth="3" strokeDasharray="9 7" />}
              {tun > 0.7 && <g opacity={clamp((tun - 0.7) * 4)}><circle cx={LP.fw[0] + (P ? 62 : 68)} cy={LP.fw[1]} r="17" fill={SURF} /><g transform={`translate(${LP.fw[0] + (P ? 62 : 68)} ${LP.fw[1]}) scale(0.72)`}><Glyph kind="lock" c={PRI} /></g></g>}
              {fw > 0.001 && <g transform={`translate(${LP.fw[0]} ${LP.fw[1]}) scale(${(0.66 * fw).toFixed(3)})`}><Brick /></g>}
              {/* the two subnets behind the gateway */}
              {[armL, armR].map((pts, i) => <path key={i} d={dOf(partialPts(pts, lineP))} fill="none" stroke={PRI} strokeWidth="3" strokeLinejoin="round" opacity={lineP > 0.001 ? 1 : 0} />)}
              <Oval P={P} box={LP.v10} label="VLAN 10" o={ov} hi={Math.max(pk(A, 'subnets2', 1.1), pk(A, 'together3', 1.6))} labHi={pk(A, 'ten3', 1.5)} />
              <Oval P={P} box={LP.v20} label="VLAN 20" o={ov2} hi={Math.max(pk(A, 'subnets2', 1.1, 0.3), pk(A, 'twenty3', 1.4, 0.3))} />
              <Oval P={P} box={LP.third} label="new subnet" o={third} dash c={SEC} />
              {b === 2 && <Rider pts={flow} q={run(A, 'traffic2', 1.3, 1.1)} r={7} />}
              <QDot x={LP.down[1][0]} y={P ? LP.bus : 200} o={reach} s={reach} />
              {drop > 0.02 && <Gate x={gAt[0]} y={gAt[1]} r={P ? 20 : 22} hi={pk(A, 'gate2', 1.2)} />}
              {drop > 0.98 && <Txt x={LP.gw[0] - 34} y={LP.gw[1] - (P ? 6 : 8)} s={F} w={700} anchor="end">{typ('the gateway', b > 2 ? 1 : tp(A, 'gate2', 'the gateway'))}</Txt>}
              {gap > 0.001 && <g opacity={gap}><path d={`M ${gx} ${LP.v10[1] + 4} L ${gx} ${LP.v10[3] - 4}`} stroke={WARN} strokeWidth={P ? 14 : 9} strokeLinecap="round" opacity="0.6" /></g>}
              {hop > 0.02 && <g><rect x={LP.v10[0]} y={LP.v10[1]} width={LP.v10[2] - LP.v10[0]} height={mix(LP.v10[3], LP.grow, growK) - LP.v10[1]} rx="55" fill="none" stroke={WARN} strokeWidth="2.4" strokeDasharray="7 6" opacity={clamp(growK * 2)} /><NowHere P={P} type="pc" x={mix(LP.pc.ExamPC2[0], LP.hop[0], hop)} y={mix(LP.pc.ExamPC2[1], LP.hop[1], hop)} side={1} o={clamp(hop * 2)} textO={clamp(hop * 4 - 3)} /></g>}
              {copy('Floor2PC', 'floor2pc3')}{copy('StaffPC2', 'staffpc23')}{copy('ExamPC2', 'exampc23', 'twenty3')}
              <Txt x={P ? 36 : 510} y={P ? 638 : 470} s={F} w={700} anchor="start" fill={WARN}>{typ(OUT2, b > 2 ? 1 : tp(A, 'out2', OUT2))}</Txt>
            </g>
          )}
        </g>
      )}
      {ck > 0.001 && (
        <g opacity={ck}>
          <Page box={C1} hi={pk(A, 'physical5', 1.8)} cf={16} />
          <Txt x={C1[0] + 16} y={C1[1] + 29} s={P ? 21 : 22} w={800} anchor="start">{TITLE1}</Txt>
          <g transform={P ? `translate(40 130) scale(${bz})` : undefined}>
          <MiniHQ P={P} t={A.t} reduced={A.reduced} at="bar" box={bar} tagsO={1} links={{ bb: { p: 1, hi: pk(A, 'plugged5', 1.8) } }} />
          {A.on('where5') && <MapPin x={B.nodes.IDF2SW[0] + 14} y={B.nodes.IDF2SW[1] + 4 - 40 * (1 - A.p('where5', 0.4, 0, backOut))} o={fi(A, 'where5', 0.15)} s={P ? 1 : 1.2} />}
          </g>
          <Page box={C2} hi={pk(A, 'logical5', 1.8)} cf={16} />
          <Txt x={C2[0] + 16} y={C2[1] + 29} s={P ? 21 : 22} w={800} anchor="start">{TITLE2}</Txt>
          <path d={dOf(eflow)} fill="none" stroke={PRI} strokeWidth="3" strokeLinejoin="round" />
          <Rider pts={eflow} q={A.p('traf5', 1.1, 0, easeInOut)} r={7} c={WARN} /><Rider pts={eflow} q={A.p('traf5', 1.1, 1.2, easeInOut)} r={7} c={WARN} />
          <Oval P={P} box={e10} label="VLAN 10" /><Oval P={P} box={e20} label="VLAN 20" />
          <Gate x={cg[0]} y={cg[1]} r={20} hi={pk(A, 'traf5', 1.4, 0.4)} />
        </g>
      )}
    </g>
  )
}
const Brick = () => (
  <g data-obj="firewall">
    <rect x="-34" y="-24" width="68" height="48" rx="5" fill={SURF} stroke={PRI} strokeWidth="3.4" />
    <path d="M -34 -8 L 34 -8 M -34 8 L 34 8 M -12 -24 L -12 -8 M 12 -24 L 12 -8 M 0 -8 L 0 8 M -22 8 L -22 24 M 22 8 L 22 24" stroke={PRI} strokeWidth="2.6" />
  </g>
)
TwoDiagrams.hud = ({ A, P }) => <BinderTracker P={P} teaching={0} pulse={[pk(A, 'several0', 1.4)]} pPillO={P ? fi(A, 'several0', 0.25) * fo(A, 'several0', 0.3, 2.6) : 0} />

// ====================================================================================================================
// 4 · closer — Rack diagrams and cable maps (rack-cable)
// ====================================================================================================================
// IDF-2's gear, as 2.4 left it
const GEAR = [
  { id: 'patch', at: 7, h: 1, kind: 'patch', text: 'patch panel 2A' }, { id: 'm6', at: 6, h: 1, kind: 'manager' }, { id: 'sw', at: 5, h: 1, kind: 'switch', text: 'IDF2SW' },
  { id: 'm4', at: 4, h: 1, kind: 'manager' }, { id: 'fp', at: 3, h: 1, kind: 'fpanel', text: 'fiber panel' }, { id: 'ups', at: 1, h: 2, kind: 'ups', text: 'battery backup' },
]
// a few slots of the rack on their own: sliceGeo(box, from, to) → { h, y(U) (a slot's middle), port(U) [x, y] (its port 1), x0, x1 }
const sliceGeo = (P, box, from, to) => {
  const [x0, y0, x1, y1] = box, h = (y1 - y0) / (to - from + 1), ear = P ? 10 : 12, fs = fsOf(P)
  const y = U => y1 - (U - from + 0.5) * h
  const ax = U => { const g = GEAR.find(q => q.at === U); return x0 + ear + 8 + (g?.text ? textW(g.text, fs) * 1.02 + 12 : 0) }
  return { x0, x1, h, ear, y, ax, port: U => [ax(U) + 4, y(U)] }
}
const Slice = ({ P, box, from, to, o = 1, hi = {}, texts = 1, numbers = 0, t, reduced, lights = 1 }) => {
  if (!(o > 0.001)) return null
  const G = sliceGeo(P, box, from, to), fs = fsOf(P), [x0, y0, x1, y1] = box
  return (
    <g opacity={clamp(o)} data-obj="rack slice">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={BG} stroke={SEC} strokeWidth="2" />
      {Array.from({ length: to - from + 1 }, (_, i) => from + i).map(U => {
        const g = GEAR.find(q => q.at === U), y = G.y(U)
        return (
          <g key={U}>
            {g ? <RackArt kind={g.kind} x0={x0 + 1} x1={x1 - 1} y0={y - G.h / 2 + 1.5} h={G.h - 3} ear={G.ear} art={[G.ax(U), x1 - G.ear - 6]} hi={hi[U] || 0} lights={g.kind === 'switch' ? lights : 0} t={t} reduced={reduced} /> : hi[U] > 0.001 ? <rect x={x0 + G.ear} y={y - G.h / 2} width={x1 - x0 - 2 * G.ear} height={G.h} fill={WARN} opacity={0.25 * hi[U]} /> : null}
            {g?.text && <Txt x={x0 + G.ear + 8} y={y + 7} s={fs} w={800} anchor="start" o={texts}>{g.text}</Txt>}
            {numbers > 0.001 && <Txt x={x0 - 10} y={y + 7} s={fs} w={700} anchor="end" fill={hi[U] > 0.3 ? PRI : SEC} o={numbers}>{`U${U}`}</Txt>}
          </g>
        )
      })}
      <path d={`M ${x0} ${y0} L ${x0} ${y1} M ${x1} ${y0} L ${x1} ${y1}`} stroke={PRI} strokeWidth="2.6" />
    </g>
  )
}
const Certifier = ({ x, y, s = 1, o = 1, p = 1 }) => (o > 0.001 ? (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="certifier">
    <rect x="-20" y="-25" width="40" height="50" rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
    <rect x="-14" y="-19" width="28" height="22" rx="2" fill={BG} stroke={SEC} strokeWidth="1.8" />
    <path d="M -12 -14 Q -4 -13 0 -7 T 12 0" fill="none" stroke={OK} strokeWidth="2.4" strokeLinecap="round" pathLength="1" strokeDasharray={`${clamp(p)} 1`} />
    {[-9, 0, 9].map(d => <circle key={d} cx={d} cy="12" r="3" fill={SEC} />)}
  </g>
) : null)
function RackCable({ A, P }) {
  const b = A.b, F = fsOf(P)
  const up = (B, k, d = 0.4, dl = 0) => (b > B ? 1 : b === B ? A.p(k, d, dl) : 0)
  const one = (B, k, dl = 0) => (b > B ? 1 : b === B ? pop(A, k, dl) : 0)
  const R = P ? { x: 72, w: 220, y1: 560, u: 37 } : { x: 98, w: 258, y1: 440, u: 27 }
  const uy = U => R.y1 - (U - 0.5) * R.u, top = R.y1 - 12 * R.u, rx1 = R.x + R.w, rail = Math.max(5, Math.min(18, R.w * 0.05))
  const pdu = [rx1 + (P ? 10 : 12), top + 4, rx1 + (P ? 30 : 32), R.y1 - 4]
  // --- the whole rack leaves on «cable» of b3: its U5–U7 slide up and stay as a slice
  const sl = b > 3 ? 1 : b === 3 ? run(A, 'cable3', 0.7) : 0
  const SB = P ? [28, 100, 214, 190] : [60, 96, 316, 176]
  const sFrom = [R.x, R.y1 - 7 * R.u, rx1, R.y1 - 4 * R.u], sBox = lerpP(sFrom, SB, sl), S = sliceGeo(P, SB, 5, 7)
  const names = { patch: ['patch1', 1], sw: ['five1', 1], fp: ['fiber1', 1], ups: ['battery1', 1] }
  const airK = b === 1 ? A.p('air1', 0.2) : 0, airS = A.since('air1')
  const spaceK = b === 1 ? run(A, 'space1', 0.6) : b === 2 ? fo(A, 'talk2', 0.3) : 0
  const handK = b === 2 ? run(A, 'hand2', 0.6) : 0
  const items = GEAR.map((g, i) => {
    const n = names[g.id], tx = R.x + rail + 10
    const front = b === 0 ? mix(0.35, 1, A.p('front0', 0.35, [5, 4, 3, 2, 1, 0].indexOf(i) * 0.2)) : 1
    return {
      ...g, text: n && (b > 1 || (b === 1 && A.on(n[0]))) ? g.text : undefined, artX: g.text ? [tx + textW(g.text, F) * 1.02 + 12, rx1 - rail - 8] : undefined, p: 1, o: front, lights: g.kind === 'switch' ? 1 : 0,
      hi: Math.max(n ? pk(A, n[0], 1.3) : 0, g.id === 'sw' && b === 2 ? Math.max(pk(A, 'five2', 0.9), handK * (0.55 + 0.35 * breathe(A))) : 0),
    }
  })
  if (spaceK > 0.001) items.push({ id: 'new', at: 9, h: 1, kind: 'switch', p: b === 1 ? spaceK : 1, o: b === 1 ? 1 : spaceK, ghost: 1 })
  // --- b0's two pages, b1's three tiles
  const pg = (i) => { const [cx, cy] = P ? [[432, 208], [432, 364]][i] : [[560, 262], [770, 262]][i], w = P ? 104 : 160, h = P ? 132 : 204; return [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2] }
  const pagesO = b === 0 ? 1 : b === 1 ? fo(A, 'idf21', 0.3) : 0
  const second = b === 0 ? mix(1, 0.45, A.p('first0', 0.4)) : 0.45
  const TI = [['space1', 'space?'], ['outlet1', 'outlet?'], ['air1', 'air?']]
  const tilesO = b === 1 ? 1 : b === 2 ? fo(A, 'talk2', 0.3) : 0
  const title = 'rack diagram', title2 = ' = rack elevation', tO = b < 3 ? 1 : b === 3 ? fo(A, 'cable3', 0.3) : 0
  const tFull = title + title2, tw = textW(tFull, P ? 21 : 22)
  // --- b2: the call
  const desk = P ? [404, 268] : [700, 262], there = P ? [392, 476] : [470, 404]
  const callO = b === 2 ? fi(A, 'talk2', 0.35, 0.3) * fo(A, 'leaves2', 0.35) : 0
  // ...and what the drawing leaves out: the cables run off and fade
  const offK = b === 2 ? run(A, 'goes2', 1.1) : b === 3 ? 1 : 0, offO = b === 2 ? 1 : b === 3 ? fo(A, 'cable3', 0.25) : 0
  const offs = [[7, P ? 262 : 196], [5, P ? 384 : 300], [3, P ? 506 : 404]].map(([U, y1]) => { const x0 = rx1 - rail - 14, y0 = uy(U), x1 = P ? 462 : 690; return { U, end: [x1, y1], pts: Array.from({ length: 21 }, (_, i) => { const q = i / 20; return [mix(x0, x1, q), mix(y0, y1, easeInOut(clamp(q * 1.25 - 0.25)))] }) } })
  const OUT3 = 'leaves out: where each cable goes'
  const copyBox = P ? [456, 214, 510, 304] : [780, 190, 854, 316]
  const callPts = Array.from({ length: 15 }, (_, i) => { const q = i / 14; return P ? [mix(desk[0], there[0], q), mix(desk[1] + 40, there[1] - 34, q)] : [mix(desk[0] - 34, there[0] + 30, q), mix(desk[1] + 6, there[1] - 8, q) + 26 * Math.sin(Math.PI * q)] })
  const handX = mix(P ? there[0] - 26 : there[0] - 34, rx1 - (P ? 2 : 4), handK), handY = mix(there[1] - 6, uy(5) + 4, handK)
  // --- b3 on: the cable, the jack, the sheet
  const CY = P ? 145 : 136, JX = P ? 446 : 566, cx0 = SB[2], cx1 = JX - (P ? 19 : 21)
  const cabP = b > 3 ? 1 : b === 3 ? run(A, 'cable3', 0.8, 0.6) : 0, flat = b > 3 ? 1 : b === 3 ? run(A, 'sur3', 0.5) : 0
  const cabPts = Array.from({ length: 33 }, (_, i) => { const q = i / 32; return [mix(cx0, cx1, q), mix(S.y(7), CY, easeInOut(clamp(q / 0.2))) + (1 - flat) * (P ? 7 : 8) * Math.sin(q * Math.PI * 4) * Math.sin(Math.PI * q)] })
  const jackO = b > 3 ? 1 : b === 3 ? fi(A, 'cable3', 0.35, 1.2) : 0
  const box = P ? [28, 250, 512, 566] : [60, 222, 900, 456]
  const rowsT = [['jack', '214, jack 1'], ['panel', '2A-01'], ['switch', 'IDF2SW Fa0/1'], ['cable', 'Cat 6 · 38 m'], ['certified', '✓']]
  // the desktop table: its columns, the row we read, and the lane its arrows open under that row
  const TX = [88, 262, 384, 566, 780], TH = box[1] + 72, TY = TH + 42, lane = b === 5 ? run(A, 'row5', 0.5) : 0
  const gridO = b > 3 ? 1 : b === 3 ? A.p('table3', 0.2) : 0
  const keys4 = ['twofourteen4', 'panel4', 'patched4', 'cat4', 'certification4']
  const G = docGeo(P, { box, rows: 5 })
  const sheetO = b > 3 ? 1 : b === 3 ? A.p('map3', 0.3, 0.35) : 0
  const zoomK = b === 3 ? sl * (1 - run(A, 'map3', 0.6)) : 0, zs = 1 + (P ? 0.1 : 0.58) * zoomK // big and centred until its page arrives
  const lightRow = i => {
    if (b !== 5) return 0
    return Math.max(pk(A, 'forward5', 0.7, i * 0.3), pk(A, 'backward5', 0.7, 0.35 + (2 - i) * 0.3))
  }
  const rows = rowsT.map(([k, v], i) => ({
    k, v: i === 4 ? 'passed' : v, kP: b > 3 ? 1 : b === 3 ? A.p('table3', 0.2) : 0, p: b > 4 ? 1 : b === 4 ? tp(A, keys4[i], v) : 0,
    ok: i === 4 && (b > 4 || (b === 4 && A.on('certification4'))) ? 1 : i === 4 ? 0 : undefined, hi: Math.max(b === 4 ? pk(A, keys4[i], 1.2) : 0, i === 4 ? pk(A, 'std4', 1.5) : 0, lightRow(i)),
  }))
  // the tags: on the cable → let go → into the table's rows; in b4 each turns into its typed row
  const TG = [
    { k: 'label3', text: '2A-01', at: P ? [318, 106] : [404, 104], row: 1, end: 'panel4' },
    { k: 'type3', text: 'Cat 6', at: P ? [262, 192] : [374, 172], row: 3, end: 'cat4' },
    { k: 'len3', text: '38 m', at: P ? [344, 192] : [456, 172], row: 3, dx: 1, end: 'cat4' },
    { k: 'test3', text: '✓', at: P ? [412, 192] : [524, 172], row: 4, end: 'certification4' },
  ]
  const port = S.port(7), sport = S.port(5)
  const cordP = b > 4 ? 1 : b === 4 ? run(A, 'patched4', 0.6) : 0
  const pull = b === 5 ? run(A, 'unplug5', 0.5) : 0
  const cord = [port, [port[0], S.y(6) - 2], [sport[0], S.y(6) + 2], [sport[0], sport[1] - (P ? 2 : 2)]]
  const cordOut = [port, [port[0], S.y(6) - 2], [sport[0], S.y(6) + 2], [sport[0], mix(sport[1] - 2, sport[1] - (P ? 17 : 15), pull)]]
  // --- the jack's light
  const jl = b === 5 ? (A.on('backward5') ? 1 - A.p('backward5', 0.3, 1.5) : A.on('unplug5') ? 1 : 1 - A.p('dead5', 0.2)) : 1
  const jackDim = b === 5 ? (A.on('unplug5') ? A.p('backward5', 0.4, 1.4) : A.p('dead5', 0.4)) : 0
  const jackHi = Math.max(pk(A, 'ends3', 1.3), pk(A, 'twofourteen4', 1.4), pk(A, 'calls5', 1.2), pk(A, 'drk5', 1.4))
  const roomTag = b > 4 ? 1 : b === 4 ? one(4, 'twofourteen4') : 0
  const certX = b === 4 ? mix(cx0 + 64, cx1 - 24, run(A, 'certifier4', 2.4, 0.2)) : 0, certO = b === 4 ? fi(A, 'certifier4', 0.3) : b === 5 ? fo(A, 'row5', 0.3) : 0
  const rideF = P ? [[40, G.y(2) - 7], [40, 222], [sport[0], 222], [sport[0], sport[1] + 8]] : [[TX[2] + 50, TY - 20], [TX[2] + 50, 200], [sport[0], 200], [sport[0], sport[1] + 8]]
  const rideB = P ? [[500, G.y(0) - 7], [500, 232], [JX, 232], [JX, CY + 16]] : [[TX[0] + 50, TY - 20], [TX[0] + 50, 200], [JX, 200], [JX, CY + 16]]
  const touch = b === 5 ? fi(A, 'touch5', 0.25) * fo(A, 'backward5', 0.35) : 0
  const call5 = b === 5 ? A.p('calls5', 0.3, 0, backOut) * fo(A, 'unplug5', 0.3) : 0
  return (
    <g>
      {/* ---- the rack ---- */}
      {sl < 0.999 && (
        <g opacity={1 - clamp(sl * 2.4)}>
          {(() => { const k = b === 0 ? A.p('back0', 0.3, 0, backOut) * fo(A, 'back0', 0.5, 1.7) : 0; return k > 0.001 ? <g opacity={clamp(k)} data-obj="the back"><rect x={R.x - 6 + 22 * k} y={top - 6 - (P ? 9 : 24) * k} width={pdu[2] - R.x + 14} height={R.y1 - top + 12} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.4" strokeDasharray="9 7" /></g> : null })()}
          <RackElevation
            P={P} t={A.t} reduced={A.reduced} x={R.x} w={R.w} y1={R.y1} u={R.u} n={12} kind="cabinet" cabHi={pk(A, 'closet0', 1.6)} items={items}
            numbers={{ o: b > 0 ? 1 : fi(A, 'position0', 0.2), p: b > 0 ? 1 : A.p('position0', 1, 0, lin), hi: b === 0 ? pk(A, 'position0', 1.6) : 0 }}
            slotHi={[{ from: 9, to: 9, k: pk(A, 'space1', 1.4) }]}
          />
          {b === 0 && A.on('closet0') && A.p('closet0', 1) < 1 && (() => { const c = [[R.x - 5, R.y1 + 5], [R.x - 5, top - 5], [rx1 + 5, top - 5], [rx1 + 5, R.y1 + 5], [R.x - 5, R.y1 + 5]]; return <path d={dOf(partialPts(c, run(A, 'closet0', 1)))} fill="none" stroke={WARN} strokeWidth="5" strokeLinejoin="round" opacity={0.8 * fo(A, 'closet0', 0.3, 0.7)} /> })()}
          {/* the PDU down the side */}
          <g data-obj="power strip">
            {glowR(pdu[0], pdu[1], pdu[2] - pdu[0], pdu[3] - pdu[1], pk(A, 'pdu1', 1.3) * (b === 1 ? fo(A, 'air1', 0.2) : 0), 5)}
            <rect x={pdu[0]} y={pdu[1]} width={pdu[2] - pdu[0]} height={pdu[3] - pdu[1]} rx="5" fill={SURF} stroke={PRI} strokeWidth="2.2" />
            {Array.from({ length: 9 }, (_, i) => {
              const cy = mix(pdu[1] + 18, pdu[3] - 18, i / 8), cx = (pdu[0] + pdu[2]) / 2, used = [0.5, 3, 6, 8].includes(i), free = i === 5 && b === 1 && A.on('outlet1') && !A.on('air1')
              return <g key={i}><rect x={cx - 5.5} y={cy - 7} width="11" height="14" rx="2.5" fill={used ? SEC : BG} stroke={free ? WARN : SEC} strokeWidth={free ? 2.6 : 1.6} />{free && <circle cx={cx} cy={cy} r={13 + 3 * breathe(A)} fill="none" stroke={WARN} strokeWidth="2.6" opacity={mix(0.5, 1, breathe(A))} />}</g>
            })}
          </g>
          {(() => { const o = b === 1 ? fi(A, 'pdu1', 0.25) * fo(A, 'air1', 0.3) : 0, x = pdu[2] + (P ? 16 : 10), y = P ? 420 : 312; return o > 0.001 ? <g opacity={o}><Txt x={x} y={y} s={F} w={800} anchor="start">PDU</Txt><Txt x={x} y={y + 24} s={F} w={600} anchor="start" fill={SEC}>{typ('power strip', tp(A, 'strip1', 'power strip'))}</Txt></g> : null })()}
          {airK > 0.001 && [11, 10, 8].map((U, r) => [0, 1, 2].map(i => { const q = A.reduced || !Number.isFinite(airS) || airS > 3 ? (i + 0.5) / 3 : ((airS * 0.45 + i / 3 + r * 0.08) % 1), x = mix(R.x + rail + 16, rx1 - rail - 16, q); return <path key={`${U}${i}`} d={`M ${x - 7} ${uy(U) - 8} L ${x + 5} ${uy(U)} L ${x - 7} ${uy(U) + 8}`} fill="none" stroke={PURPLE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={airK} /> }))}
        </g>
      )}
      {/* ---- the two pages ---- */}
      {tO > 0.001 && (b > 0 || A.on('rack0')) && <Txt x={P ? 270 - tw / 2 : 520} y={P ? 97 : 100} s={P ? 21 : 22} w={800} anchor="start" o={tO}>{typ(title, b > 0 ? 1 : tp(A, 'rack0', title)) + typ(title2, b > 0 ? 1 : tp(A, 'elevation0', title2))}</Txt>}
      {pagesO > 0.001 && [0, 1].map(i => {
        const k = b > 0 ? 1 : pop(A, 'two0', i * 0.25), q = pg(i), dr = i === 0 ? (b > 0 ? 1 : fi(A, 'rack0', 0.4)) : 0
        return k > 0.001 ? (
          <g key={i} opacity={pagesO * clamp(k * 1.5)} transform={k < 1 ? `translate(0 ${((1 - k) * 14).toFixed(1)})` : undefined}>
            <Page box={q} o={i ? second : 1} hi={i ? 0 : pk(A, 'first0', 1.4)} cf={P ? 16 : 24}>
              {dr > 0.001 && (() => { const x = mix(q[0], q[2], 0.24), w = (q[2] - q[0]) * 0.52, y = mix(q[1], q[3], 0.22), h = (q[3] - q[1]) * 0.64; return <g opacity={dr}><rect x={x} y={y} width={w} height={h} fill={BG} stroke={PRI} strokeWidth="2.4" />{[0.34, 0.5, 0.67, 0.83].map((f, j) => <rect key={f} x={x + 5} y={y + h * f} width={w - 10} height={h * 0.11} rx="1.5" fill={j % 2 ? SEC : PRI} opacity="0.85" />)}</g> })()}
            </Page>
          </g>
        ) : null
      })}
      {/* ---- can we plan with it? ---- */}
      {tilesO > 0.001 && TI.map(([k, text], i) => {
        const x = P ? 344 : 520, y = 130 + 90 * i, w = P ? 168 : 300, on = b > 1 ? 1 : i === 2 ? A.p(k, 0.2) : fi(A, k, 0.3), dO = b > 1 ? 1 : fi(A, 'idf21', 0.35, 0.3 + i * 0.12)
        return (
          <g key={k} opacity={tilesO * dO} data-obj="question tile">
            {glowR(x, y, w, 70, pk(A, k, 1.4), 10, WARN, 3)}
            <rect x={x} y={y} width={w} height="70" rx="10" fill={on > 0.5 ? SURF : 'none'} stroke={on > 0.5 ? PRI : SEC} strokeWidth="2.2" strokeDasharray={on > 0.5 ? undefined : '8 7'} />
            <g opacity={on} transform={`translate(${x + (P ? 34 : 46)} ${y + 35})`}>
              {i === 0 && <rect x="-19" y="-9" width="38" height="18" rx="3" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="6 4" />}
              {i === 1 && <g><rect x="-16" y="-16" width="32" height="32" rx="6" fill={BG} stroke={WARN} strokeWidth="2.6" /><path d="M -5 -7 L -5 1 M 5 -7 L 5 1 M 0 6 L 0 8" stroke={PRI} strokeWidth="3" strokeLinecap="round" /></g>}
              {i === 2 && [-9, 0, 9].map(d => <path key={d} d={`M ${d - 5} -9 L ${d + 4} 0 L ${d - 5} 9`} fill="none" stroke={PURPLE} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />)}
            </g>
            <Txt x={x + (P ? 64 : 88)} y={y + 43} s={P ? 21 : 24} w={800} anchor="start">{typ(text, b > 1 || i === 2 ? on : tp(A, k, text))}</Txt>
          </g>
        )
      })}
      {/* ---- a voice at a desk, a hand at the rack ---- */}
      {callO > 0.001 && (
        <g opacity={callO}>
          <path d={dOf(callPts)} fill="none" stroke={SEC} strokeWidth="2.6" strokeDasharray="3 9" strokeLinecap="round" />
          <Rider pts={callPts} q={A.p('five2', 0.8, 0.35, easeInOut)} r={7} c={WARN} />
          <g data-obj="a desk"><PersonGlyph x={desk[0]} y={desk[1]} s={P ? 1.9 : 2.3} /><path d={P ? `M ${desk[0] - 38} ${desk[1] + 30} L ${desk[0] + 104} ${desk[1] + 30}` : `M ${desk[0] - 50} ${desk[1] + 36} L ${desk[0] + 164} ${desk[1] + 36} M ${desk[0] - 34} ${desk[1] + 36} L ${desk[0] - 34} ${desk[1] + 78} M ${desk[0] + 148} ${desk[1] + 36} L ${desk[0] + 148} ${desk[1] + 78}`} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" /></g>
          <PersonGlyph x={there[0]} y={there[1]} s={P ? 1.9 : 2.3} />
          {(() => { const k = b > 2 ? 1 : pop(A, 'same2'), [a, c, d, e] = copyBox, h = e - c; return k > 0.001 ? <g opacity={clamp(k * 1.5)}>{glowR(a - 8, c - 8, d - a + 16, h + 16, Math.max(pk(A, 'same2', 1.6), pk(A, 'five2', 0.9)), 6)}<rect x={a - 8} y={c - 8} width={d - a + 16} height={h + 16} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.2" /><rect x={a} y={c} width={d - a} height={h} fill={BG} stroke={SEC} strokeWidth="1.8" />{GEAR.map(g => <rect key={g.id} x={a + 3} y={e - (g.at + g.h - 1) * (h / 12) + 1} width={d - a - 6} height={g.h * (h / 12) - 2} rx="1" fill={g.id === 'sw' ? (b === 2 && A.on('five2') ? WARN : PRI) : SEC} opacity={g.kind === 'manager' ? 0.4 : 0.9} />)}</g> : null })()}
          {b === 2 && <Bubble x={P ? desk[0] - 2 : desk[0]} y={P ? desk[1] - 74 : desk[1] - 82} text="U5" s={P ? 21 : 24} tail={[desk[0], desk[1] - 38]} o={A.p('five2', 0.3, 0, backOut)} />}
          {b === 2 && handK > 0.001 && <g><path d={`M ${there[0] - (P ? 16 : 20)} ${there[1] + 8} Q ${(there[0] + handX) / 2 + 14} ${handY + 34} ${handX + (P ? 20 : 26)} ${handY + 1}`} fill="none" stroke={PRI} strokeWidth="4" strokeLinecap="round" opacity={clamp(handK * 3)} /><Hand x={handX} y={handY} dir={-1} s={P ? 1.15 : 1.4} o={clamp(handK * 4)} /></g>}
        </g>
      )}
      {offO > 0.001 && (b === 3 || A.on('leaves2')) && (
        <g opacity={offO} data-obj="cables leaving the rack">
          {offK > 0.001 && offs.map(c => (
            <g key={c.U}>
              {c.pts.slice(1).map((q, i) => { const d = clamp(offK * 20 - i); return d > 0.001 ? <path key={i} d={dOf([c.pts[i], lerpP(c.pts[i], q, d)])} stroke={PURPLE} strokeWidth="5" strokeLinecap="butt" opacity={mix(1, 0.12, i / 19)} /> : null })}
              <QDot x={c.end[0] + 22} y={c.end[1]} o={clamp(offK * 5 - 4)} s={clamp(offK * 5 - 4)} />
            </g>
          ))}
          <Txt x={P ? 36 : 60} y={P ? 610 : 486} s={F} w={700} anchor="start" fill={WARN}>{typ(OUT3, b === 3 ? 1 : tp(A, 'leaves2', OUT3))}</Txt>
        </g>
      )}
      {/* ---- the cable map: centred until its page arrives ---- */}
      {sl > 0.02 && (
        <g transform={zoomK > 0.001 ? `translate(${(SB[0] * (1 - zs)).toFixed(2)} ${(CY + (P ? 170 : 134) * zoomK - CY * zs).toFixed(2)}) scale(${zs.toFixed(4)})` : undefined}>
          <Slice P={P} box={sBox} from={5} to={7} o={clamp(sl * 2.4)} t={A.t} reduced={A.reduced} hi={{ 7: Math.max(pk(A, 'ends3', 1.3), pk(A, 'panel4', 1.2)), 5: pk(A, 'patched4', 1.4) }} />
          {cabP > 0.001 && (
            <g data-obj="cable">
              {pk(A, 'certifier4', 2.6) > 0.001 && <path d={dOf(partialPts(cabPts, clamp((certX - cx0) / (cx1 - cx0))))} fill="none" stroke={OK} strokeWidth="12" opacity="0.35" strokeLinecap="round" />}
              <path d={dOf(partialPts(cabPts, cabP))} fill="none" stroke={PURPLE} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
          {jackO > 0.001 && (
            <g opacity={jackO}>
              <g opacity={mix(1, 0.45, jackDim)}><WallJack x={JX} y={CY} s={1.5} hi={jackHi} /></g>
              <circle cx={JX + 15} cy={CY - 11} r="5" fill={jl > 0.5 ? OK : BG} stroke={jl > 0.5 ? BG : SEC} strokeWidth="1.8" />
              {roomTag > 0.001 && <TagPill x={P ? JX - 10 : JX + 30} y={P ? 192 : CY} anchor={P ? 'middle' : 'start'} text="room 214" o={clamp(roomTag)} glow={Math.max(pk(A, 'twofourteen4', 1.4), b === 5 && A.on('drk5') ? 0.4 + 0.6 * pk(A, 'drk5', 1.2) : 0)} />}
            </g>
          )}
          <DocSheet P={P} o={sheetO} box={box} kind="cablemap" title={P ? 'Cable map · one row' : 'Cable map'} stack={P ? 2 * gridO : 0} feature={P ? 'cablemap' : undefined} featureP={b > 3 ? 1 : b === 3 ? A.p('map3', 0.5, 0.1) : 0} rows={P ? rows : []} hi={Math.max(pk(A, 'map3', 1), pk(A, 'row5', 1.4))} />
          {!P && gridO > 0.001 && (
            <g opacity={gridO} data-obj="the table">
              {(() => { const y2 = TY + 40 + 20 * lane, y3 = TY + 80 + 18 * lane, line = y => <path key={y} d={`M ${box[0] + 14} ${y} L ${box[2] - 14} ${y}`} stroke={SEC} strokeWidth="1.6" opacity="0.5" />; return (
                <g>
                  {b >= 4 && <rect x={box[0] + 14} y={TY - 27} width={box[2] - box[0] - 28} height="40" rx="5" fill={tint(PURPLE, 16)} stroke={PURPLE} strokeWidth="2" opacity={b > 4 ? 1 : fi(A, 'twofourteen4', 0.3)} />}
                  {[TH + 13, y2 - 27, y3 - 26].map(line)}
                  {TX.slice(1).map(x => <path key={x} d={`M ${x - 16} ${TH - 20} L ${x - 16} ${TY + 13} M ${x - 16} ${y2 - 26} L ${x - 16} ${box[3] - 10}`} stroke={SEC} strokeWidth="1.6" opacity="0.5" />)}
                  {['jack', 'panel', 'switch port', 'cable', 'certified'].map((h, i) => <Txt key={h} x={TX[i]} y={TH} s={F} w={700} anchor="start" fill={SEC}>{h}</Txt>)}
                  {[[92, 56, 118, 104, 46], [84, 56, 124, 96, 46]].map((ws, j) => ws.map((w, i) => <rect key={`${j}${i}`} x={TX[i]} y={(j ? y3 : y2) - 13} width={w} height="12" rx="3" fill={SEC} opacity="0.4" />))}
                </g>
              ) })()}
              {rows.map((w, i) => { const next = TX[i + 1] || box[2]; return <g key={w.k}>{glowR(TX[i] - 8, TY - 22, next - TX[i] - 16, 30, w.hi, 5, WARN, 1)}<Txt x={TX[i]} y={TY} s={F} w={800} anchor="start">{typ(w.v, w.p)}</Txt>{w.ok > 0.001 && <OkDot x={TX[i] + 90} y={TY - 7} r={10} o={w.ok} />}</g> })}
              {b === 5 && lane > 0.9 && (() => { const a = TX[0] + 6, z = TX[2] + 126, y = TY + 24, fw = A.on('forward5') && !A.on('backward5'), bw = A.on('backward5'); return fw ? <Arrow x1={a} y1={y} x2={z} y2={y} p={run(A, 'forward5', 0.8)} w={4} c={WARN} /> : bw ? <Arrow x1={z} y1={y} x2={a} y2={y} p={run(A, 'backward5', 0.8)} w={4} c={WARN} /> : <g opacity="0.8"><Arrow x1={(a + z) / 2} y1={y} x2={z} y2={y} p={1} w={3} c={SEC} /><Arrow x1={(a + z) / 2} y1={y} x2={a} y2={y} p={1} w={3} c={SEC} /></g> })()}
            </g>
          )}
          {/* port 1 and its cord */}
          {(b > 4 || (b === 4 && A.on('panel4'))) && <circle cx={port[0]} cy={port[1]} r={6.5} fill="none" stroke={WARN} strokeWidth="2.6" />}
          {cordP > 0.001 && (
            <g data-obj="patch cord">
              <path d={dOf(pull > 0.001 ? cordOut : partialPts(cord, cordP))} fill="none" stroke={BG} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
              <path d={dOf(pull > 0.001 ? cordOut : partialPts(cord, cordP))} fill="none" stroke={pull > 0.4 ? WARN : PURPLE} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
              {cordP > 0.98 && <circle cx={sport[0]} cy={sport[1]} r={6.5} fill="none" stroke={WARN} strokeWidth="2.6" opacity={pull > 0.4 ? 0.7 + 0.3 * breathe(A) : 1} />}
            </g>
          )}
          {/* the tags */}
          {TG.map((g, i) => {
            if (b < 3 || b > 4 || !(b > 3 || A.on(g.k))) return null
            const pin = b > 3 ? 1 : pop(A, g.k), off = b > 3 ? 1 : run(A, 'often3', 0.9), land = b > 3 ? 1 : A.p('table3', 0.35, 0, easeInOut)
            const gone = b === 4 ? 1 - A.p(g.end, 0.2) : 1
            const w = textW(g.text, F) + 24, tgt = P ? [G.vx + w / 2 - 4 + (g.dx ? textW('Cat 6', F) + 38 : 0), G.y(g.row) - 7] : [TX[g.row] + w / 2 - 10 + (g.dx ? textW('Cat 6', F) + 30 : 0), TY - 7]
            const fl = [(P ? [96, 196, 290, 364] : [150, 270, 380, 470])[i], (P ? 326 : mix(330, 214, zoomK)) + (i % 2) * 14], q1 = lerpP(g.at, fl, off), q = lerpP(q1, tgt, land)
            return (
              <g key={g.k} opacity={clamp(pin * 1.6) * gone}>
                {off < 0.05 && <path d={`M ${g.at[0]} ${CY} L ${g.at[0]} ${g.at[1]}`} stroke={PRI} strokeWidth="2" />}
                <TagPill x={q[0]} y={q[1] - (1 - clamp(pin)) * 10} anchor="middle" text={g.text} glow={pk(A, g.k, 1.1)} />
              </g>
            )
          })}
          {certO > 0.001 && <g opacity={certO}><Certifier x={certX || cx1 - 20} y={CY} s={P ? 0.92 : 1} p={b > 4 ? 1 : A.p('certifier4', 2.2, 0.3, lin)} /><TagPill x={certX || cx1 - 20} y={CY - 46} anchor="middle" text="certifier" glow={pk(A, 'certifier4', 1.2)} /></g>}
          {/* read it both ways */}
          {b === 5 && (
            <g>
              {P && [0, 1].map(d => { const k = pop(A, 'row5', d * 0.4), ax = P ? box[2] - 30 - d * 26 : box[2] - 34 - d * 28, ya = G.y(0) - 4, yb = G.y(2) - 2, h = d ? pk(A, 'backward5', 1.6) : pk(A, 'forward5', 1.6); return k > 0.001 ? <g key={d} opacity={clamp(k * 1.5)}>{h > 0.001 && <rect x={ax - 12} y={ya - 18} width="24" height={yb - ya + 30} rx="8" fill={WARN} opacity={0.3 * h} />}<Arrow x1={ax} y1={d ? yb + 6 : ya - 12} x2={ax} y2={d ? ya - 12 : yb + 6} p={clamp(k)} w={3.4} c={PRI} /></g> : null })}
              <Rider pts={rideF} q={A.p('forward5', 0.8, 1, easeInOut)} r={8} c={WARN} />
              <Rider pts={rideB} q={A.p('backward5', 0.6, 1.1, easeInOut)} r={8} c={WARN} />
              {touch > 0.001 && <ShopGlyph kind="hand" x={sport[0] + 2} y={sport[1] + (P ? 28 : 32) + 10 * (1 - A.p('touch5', 0.35, 0, backOut)) - 12 * pull} s={P ? 1.25 : 1.4} rot={-90} o={touch} />}
              <Bubble x={P ? 446 : 700} y={P ? 92 : 84} text="it's dead" tail={P ? [JX, CY - 20] : [JX + 26, CY - 12]} o={call5} />
              <Txt x={P ? 36 : 60} y={P ? 604 : 490} s={F} w={700} anchor="start" fill={WARN} o={A.p('where5', 0.2)}>leaves out: where the switch is</Txt>
            </g>
          )}
        </g>
      )}
    </g>
  )
}
RackCable.hud = ({ A, P }) => <BinderTracker P={P} teaching={0} pulse={[pk(A, 'first0', 1.2) + pk(A, 'cable3', 1.2)]} />

// ====================================================================================================================
// 5 · trace — One fault, four documents (four-docs)
// ====================================================================================================================
const DOCS4 = [['logical', 'logical', 'how does it flow?'], ['cablemap', 'cable map', 'which port?'], ['physical', 'physical', 'which room?'], ['rack', 'rack', 'which box?']]
const DONE4 = [[1, 'cable1'], [2, 'idf2sw2'], [3, 'second3'], [3, 'five3']], OPEN4 = [[1, 'logical1'], [2, 'cable2'], [3, 'physical3'], [3, 'rack3']]
const LINE5 = ['flow5', 'port5', 'room5', 'box5']
function FourDocs({ A, P }) {
  const b = A.b, F = fsOf(P)
  const up = (B, k, d = 0.4, dl = 0) => (b > B ? 1 : b === B ? A.p(k, d, dl) : 0)
  const did = (B, k) => b > B || (b === B && A.on(k))
  const ST = P ? [24, 166, 516, 560] : [60, 170, 900, 440]
  // --- the four cards
  const small = i => (P ? [26 + 124 * i, 80, 142 + 124 * i, 150] : [40 + 224 * i, 80, 240 + 224 * i, 154])
  const big = i => (P ? [[28, 176, 266, 326], [274, 176, 512, 326], [28, 340, 266, 490], [274, 340, 512, 490]][i] : [40 + 224 * i, 200, 240 + 224 * i, 350])
  const gr = b === 5 ? run(A, 'order5', 0.8, 0.25) : 0
  const cur = DOCS4.reduce((m, _, i) => (did(...OPEN4[i]) ? i : m), -1)
  const cardOf = i => lerpP(small(i), big(i), gr)
  const nameAt = i => { const q = cardOf(i); return [mix(P ? (q[0] + q[2]) / 2 : q[0] + 58 + textW(DOCS4[i][1], F) / 2, (q[0] + q[2]) / 2, gr), q[1] + mix(P ? 62 : 43, 96, gr)] }
  const iconAt = i => { const q = cardOf(i); return [mix(P ? (q[0] + q[2]) / 2 : q[0] + 30, (q[0] + q[2]) / 2, gr), q[1] + mix(P ? 25 : 37, 42, gr), mix(P ? 0.78 : 1, P ? 1.15 : 1.2, gr)] }
  const markAt = i => { const q = cardOf(i); return [q[2] - (P ? mix(17, 24, gr) : mix(21, 24, gr)), q[1] + mix(P ? 17 : 37, 24, gr)] }
  // the hand-over: 1 → 2 → 3 → 4
  const hop = i => { const a = small(i), c = small(i + 1), x0 = (a[0] + a[2]) / 2 + 14, x1 = (c[0] + c[2]) / 2 - 14; return Array.from({ length: 13 }, (_, j) => [mix(x0, x1, j / 12), 79 - 14 * Math.sin((Math.PI * j) / 12)]) }
  const hopK = [b === 1 ? A.p('cable1', 0.35) : b === 2 ? fo(A, 'read2', 0.4) : 0, b === 2 ? A.p('idf2sw2', 0.35, 0.3) : b === 3 ? fo(A, 'idf23', 0.4) : 0, b === 3 ? A.p('second3', 0.35, 0.3) * fo(A, 'five3', 0.4) : 0]
  // --- the stage: the open document grows out of its card
  const open = (B, k) => (did(B, k) ? run(A, k, 0.45) : 0)
  const frames = [
    { i: 0, k: b === 1 ? open(1, 'logical1') : b > 1 ? 1 : 0, o: b === 1 ? 1 : b === 2 ? fo(A, 'cable2', 0.25) : 0 },
    { i: 1, k: b === 2 ? A.p('cable2', 0.45, 0.25, easeInOut) : b > 2 ? 1 : 0, o: b === 2 ? 1 : b === 3 ? fo(A, 'physical3', 0.25) : 0 },
    { i: 2, k: b === 3 ? A.p('physical3', 0.45, 0.25, easeInOut) : b > 3 ? 1 : 0, o: b === 3 ? fo(A, 'rack3', 0.25) : 0 },
    { i: 3, k: b === 3 ? A.p('rack3', 0.45, 0.25, easeInOut) : b > 3 ? 1 : 0, o: b === 3 ? 1 : b === 4 ? fo(A, 'cabinet4', 0.25) : 0 },
  ]
  const inside = i => clamp((frames[i].k - 0.7) / 0.3) * frames[i].o
  // --- the problem strip
  const stripO = b < 5 ? 1 : fo(A, 'order5', 0.3)
  const sy = P ? 610 : 483, spx = P ? 58 : 100, ssx = P ? 484 : 862, nm = 'Floor2PC'
  const room = 'room 214', lx0 = (P ? 88 : 134) + (textW(nm, F) + (P ? 0 : textW(room, F) + 14)) * 1.05 + 14, rw = textW('records', F) * 1.05, lx1 = ssx - (P ? 26 : 34) - rw - 14
  const broken = b === 0 ? A.p('records0', 0.35, 0, backOut) : b < 4 ? 1 : b === 4 ? fo(A, 'light4', 0.3) : 0
  const healed = b === 4 ? A.p('light4', 0.4) : b > 4 ? 1 : 0, hs = A.since('light4')
  const healQ = healed > 0 && Number.isFinite(hs) && !A.reduced ? (hs % 1.6) / 1.1 : 0
  const lineC = healed > 0.5 ? OK : broken > 0.5 ? FAULT : SEC, midX = (lx0 + lx1) / 2
  const call = b === 0 ? A.p('vet0', 0.3, 0, backOut) * fo(A, 'questions0', 0.3) : 0
  const words = b === 0 && A.on('records0')
  // --- b0: everybody else can
  const evO = b === 0 ? fi(A, 'everybody0', 0.35) * fo(A, 'questions0', 0.3) : 0
  const srv0 = P ? [270, 232] : [480, 220], pcs = P ? [[72, 396], [162, 396], [252, 396], [342, 396]] : [[200, 344], [330, 344], [460, 344], [590, 344]], pc5 = P ? [448, 396] : [760, 344]
  const evLink = q => [[q[0], q[1] - 20], [srv0[0] + (q[0] - srv0[0]) * 0.12, srv0[1] + (P ? 30 : 30)]]
  // --- b1: the logical diagram
  const OV = P ? [40, 200, 500, 440] : [200, 190, 760, 420], pc1 = P ? [146, 320] : [340, 306], sv1 = P ? [392, 320] : [620, 306], gw = P ? [258, 502] : [832, 300]
  const slide = (k) => (b === 1 ? run(A, k, 0.7) : 1), pq = lerpP([spx, sy], pc1, slide('pc1')), sq = lerpP([ssx, sy], sv1, slide('server1'))
  const lab1 = 'VLAN 10', lab2 = '10.61.10.0/24', lw = textW(`${lab1}  ${lab2}`, F) * 1.05, lxx = (OV[0] + OV[2]) / 2 - lw / 2
  const grey = up(1, 'routed1', 0.4), la = [pc1[0] + 38, pc1[1]], lb = [sv1[0] - 34, sv1[1]]
  // --- b2: one row of the cable map
  const R2 = P ? [[180, 238], [180, 366], [180, 494]] : [[190, 334], [480, 334], [770, 334]]
  const lit = [['jack2', '214, jack 1'], ['ends2', '2A-01'], ['idf2sw2', 'IDF2SW Fa0/1']]
  const litK = i => (b > 2 ? 1 : b === 2 ? A.p(lit[i][0], 0.35) : 0)
  // --- b3: floor 2, then the rack
  const FL = P ? [32, 270, 508, 392] : [100, 208, 860, 342], corr = FL[3] - (P ? 40 : 42), rx = i => FL[0] + ((FL[2] - FL[0]) * i) / 5
  const idfR = [rx(2), FL[1], rx(3), corr], walk = [[rx(0.5), corr], [rx(0.5), (corr + FL[3]) / 2], [rx(2.5), (corr + FL[3]) / 2], [rx(2.5), corr - 12]]
  const SL = P ? [136, 212, 420, 516] : [340, 180, 640, 430]
  const slP = b === 3 ? A.p('rack3', 0.6, 0.35, easeInOut) : b > 3 ? 1 : 0, slBox = lerpP(idfR, SL, slP)
  // --- b4: the panel, the switch, and the loose cord
  const PN = P ? [40, 190, 500, 322] : [260, 188, 700, 298], SW = P ? [40, 414, 500, 526] : [260, 344, 700, 430], cab = b === 4 ? A.p('cabinet4', 0.4, 0.2) : b === 5 ? fo(A, 'order5', 0.25) : 0
  const px = i => PN[0] + ((PN[2] - PN[0]) * (i + 0.5)) / 6, ppy = PN[3] - (P ? 30 : 26), spy = SW[1] + (P ? 34 : 26)
  const inK = b > 4 ? 1 : b === 4 ? run(A, 'push4', 0.45) : 0, sway = A.reduced ? 0 : Math.sin(A.t * 2.2) * 4 * (1 - inK)
  const loose = b > 4 ? 1 : b === 4 ? A.p('loose4', 0.35) : 0, linkUp = b > 4 ? 1 : b === 4 ? A.p('light4', 0.2) : 0
  const hang = [px(0) - (P ? 42 : 66) + sway, spy + (P ? 26 : 32)], plug = [mix(hang[0], px(0), inK), mix(hang[1], ppy + 9, inK)], turn = 180 * (1 - inK), dn = mix(-1, 1, inK)
  const cordC = inK > 0.98 ? PURPLE : loose > 0.3 ? WARN : PURPLE
  const portBox = (x, y, k, c = SEC) => { const q = P ? 15 : 14; return <g>{k > 0.001 && <rect x={x - q - 6} y={y - q - 6} width={2 * q + 12} height={2 * q + 12} rx="7" fill={WARN} opacity={0.35 * k} />}<rect x={x - q} y={y - q} width={2 * q} height={2 * q} rx="3" fill={BG} stroke={c} strokeWidth="2.2" /></g> }
  return (
    <g>
      {/* ---- the open document ---- */}
      {frames.map(f => { if (!(f.k > 0.001 && f.o > 0.001)) return null; const q = lerpP(small(f.i), ST, f.k); return <rect key={f.i} x={q[0]} y={q[1]} width={q[2] - q[0]} height={q[3] - q[1]} rx="12" fill={tint(SURF, 60)} stroke={PURPLE} strokeWidth="2" opacity={f.o * 0.8} /> })}
      {/* b0 */}
      {evO > 0.001 && (
        <g opacity={evO}>
          {pcs.map((q, i) => { const L = evLink(q), s = A.since('everybody0'), z = A.reduced || !Number.isFinite(s) ? 0 : ((s - 0.3 - i * 0.2) % 1.7) / 1; return <g key={i}><path d={dOf(L)} stroke={SEC} strokeWidth="2.6" fill="none" /><Rider pts={L} q={clamp(z)} c={OK} /></g> })}
          {(() => { const L = evLink(pc5), k = A.p('only0', 0.35); return k > 0.001 ? <g opacity={k}><path d={dOf(L)} stroke={FAULT} strokeWidth="2.6" strokeDasharray="7 7" fill="none" /><XBadge x={(L[0][0] + L[1][0]) / 2} y={(L[0][1] + L[1][1]) / 2} s={0.8 * mix(1.5, 1, k)} o={k} /></g> : null })()}
          <Dev type="server" x={srv0[0]} y={srv0[1]} s={0.72} stroke={PRI} /><Txt x={srv0[0] + 38} y={srv0[1] + 6} s={F} w={700} anchor="start">records</Txt>
          {pcs.map((q, i) => <g key={i}><Dev type="pc" x={q[0]} y={q[1]} s={0.62} stroke={PRI} /><OkDot x={q[0] + 24} y={q[1] + 20} r={10} o={A.p('everybody0', 0.3, 0.9 + i * 0.2)} /></g>)}
          {A.on('only0') && <g opacity={A.p('only0', 0.35)}><Dev type="pc" x={pc5[0]} y={pc5[1]} s={0.62} stroke={PRI} hi={pk(A, 'only0', 1.4)} glowColor={FAULT} /><Txt x={pc5[0]} y={pc5[1] + (P ? 48 : 48)} s={F} w={800}>{nm}</Txt></g>}
        </g>
      )}
      {/* b1 */}
      {inside(0) > 0.001 && (
        <g opacity={inside(0)}>
          {glowR(OV[0], OV[1], OV[2] - OV[0], OV[3] - OV[1], Math.max(pk(A, 'vl1', 1.2), pk(A, 'same1', 1.6)), 56)}
          <rect x={OV[0]} y={OV[1]} width={OV[2] - OV[0]} height={OV[3] - OV[1]} rx="56" fill={tint(PURPLE, 9)} stroke={PURPLE} strokeWidth="2.4" />
          {did(1, 'vl1') && <Txt x={lxx} y={OV[1] + 32} s={F} w={800} anchor="start" fill={PURPLE}>{typ(lab1, b > 1 ? 1 : tp(A, 'vl1', lab1))}</Txt>}
          {did(1, 'twentyfour1') && <Txt x={lxx + lw} y={OV[1] + 32} s={F} w={800} anchor="end">{typ(lab2, b > 1 ? 1 : tp(A, 'twentyfour1', lab2))}</Txt>}
          {(() => { const k = up(1, 'same1', 0.5); return k > 0.001 ? <g><path d={dOf(partialPts([la, lb], k))} stroke={SEC} strokeWidth="3" fill="none" /><Pill x={(la[0] + lb[0]) / 2} y={pc1[1] + (P ? 84 : 76)} text="same subnet" s={F} o={k} stroke={PRI} /></g> : null })()}
          {(() => { const k = up(1, 'on1', 0.5), e = lerpP(la, lb, 0.42); return k > 0.001 ? <g>{pk(A, 'on1', 1.6) > 0.001 && <path d={dOf([la, e])} stroke={WARN} strokeWidth="14" strokeLinecap="round" opacity={0.3 * pk(A, 'on1', 1.6)} />}<path d={dOf(partialPts([la, e], k))} stroke={WARN} strokeWidth="5" fill="none" strokeLinecap="round" /><QDot x={(la[0] + e[0]) / 2} y={la[1] - 28 - 2 * breathe(A)} o={k} s={k} /></g> : null })()}
          <g opacity={mix(1, 0.4, grey)}><Gate x={gw[0]} y={gw[1]} r={P ? 24 : 26} /></g>
          <XBadge x={gw[0] + 20} y={gw[1] - 20} s={0.7} o={grey} tone="neutral" />
          {did(1, 'routed1') && <Txt x={P ? gw[0] + 40 : gw[0]} y={P ? gw[1] + 7 : gw[1] + 52} s={F} w={700} anchor={P ? 'start' : 'middle'} o={grey}>gateway</Txt>}
        </g>
      )}
      {frames[0].o > 0.001 && b >= 1 && (
        <g opacity={frames[0].o}>
          {did(1, 'pc1') && <g><Dev type="pc" x={pq[0]} y={pq[1]} s={mix(0.5, 0.86, slide('pc1'))} stroke={PRI} /><Txt x={pc1[0]} y={pc1[1] + 50} s={F} w={700} o={up(1, 'pc1', 0.25, 0.6)}>{nm}</Txt></g>}
          {did(1, 'server1') && <g><Dev type="server" x={sq[0]} y={sq[1]} s={mix(0.5, 0.82, slide('server1'))} stroke={PRI} /><Txt x={sv1[0]} y={sv1[1] + 50} s={F} w={700} o={up(1, 'server1', 0.25, 0.6)}>records</Txt></g>}
        </g>
      )}
      {/* b2 */}
      {inside(1) > 0.001 && (
        <g opacity={inside(1)}>
          {[0, 1].map(i => { const a = R2[i], c = R2[i + 1], k = litK(i + 1), hw = j => (textW(lit[j][1], F) * 1.05 + 28) / 2 + 8, A0 = P ? [a[0] + 80, a[1] + 26] : [a[0] + hw(i), a[1]], B0 = P ? [a[0] + 80, c[1] - 26] : [c[0] - hw(i + 1), c[1]]; return <g key={i} opacity={mix(0.45, 1, k)}><Arrow x1={A0[0]} y1={A0[1]} x2={B0[0]} y2={B0[1]} p={1} w={3.4} c={k > 0.5 ? PRI : SEC} /></g> })}
          {lit.map(([, text], i) => {
            const [x, y] = R2[i], k = litK(i), g = Math.max(pk(A, 'read2', 1.3), pk(A, lit[i][0], 1.3)), w = textW(text, F) * 1.05 + 28, X = P ? x + 80 : x, gx = P ? x - 60 : x, gy = P ? y : y - 72
            return (
              <g key={text} opacity={mix(0.45, 1, Math.max(k, g * 0.8))}>
                {i === 0 ? <WallJack x={gx} y={gy} s={2} /> : i === 1 ? <RackArt kind="patch" x0={gx - (P ? 50 : 62)} x1={gx + (P ? 50 : 62)} y0={gy - 19} h={38} ear={8} /> : <Dev type="switch" x={gx} y={gy} s={P ? 0.8 : 1} stroke={PRI} />}
                {glowR(X - w / 2, y - 19, w, 38, g, 19)}
                <rect x={X - w / 2} y={y - 19} width={w} height="38" rx="19" fill={BG} stroke={k > 0.5 ? PRI : SEC} strokeWidth="2.2" />
                <Txt x={X} y={y + 7} s={F} w={800}>{text}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {/* b3 */}
      {inside(2) > 0.001 && (
        <g opacity={inside(2)}>
          <rect x={FL[0]} y={FL[1]} width={FL[2] - FL[0]} height={FL[3] - FL[1]} fill={BG} stroke={PRI} strokeWidth="2.6" />
          {pk(A, 'idf23', 2) > 0.001 && <rect x={idfR[0]} y={idfR[1]} width={idfR[2] - idfR[0]} height={idfR[3] - idfR[1]} fill={WARN} opacity={0.3 * pk(A, 'idf23', 2)} />}
          <path d={`M ${FL[0]} ${corr} L ${FL[2]} ${corr} ${[1, 2, 3, 4].map(i => `M ${rx(i)} ${FL[1]} L ${rx(i)} ${corr}`).join(' ')}`} stroke={SEC} strokeWidth="2.4" fill="none" />
          {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M ${rx(i + 0.5) - 15} ${corr} L ${rx(i + 0.5) + 15} ${corr}`} stroke={BG} strokeWidth="4.5" />)}
          <Dev type="pc" x={rx(0.5)} y={FL[1] + (P ? 26 : 28)} s={P ? 0.46 : 0.5} stroke={PRI} /><Txt x={rx(0.5)} y={corr - (P ? 11 : 12)} s={F} w={800}>214</Txt>
          {did(3, 'idf23') && <g opacity={up(3, 'idf23', 0.3)}><g transform={`translate(${rx(2.5)} ${FL[1] + (P ? 26 : 29)})`}><rect x="-13" y="-19" width="26" height="38" rx="2" fill={SURF} stroke={PRI} strokeWidth="2.2" />{[-11, -3, 5].map(d => <rect key={d} x="-8" y={d} width="16" height="5" rx="1" fill={PRI} />)}</g><Txt x={rx(2.5)} y={corr - (P ? 11 : 12)} s={F} w={800}>IDF-2</Txt></g>}
          {b === 3 && A.on('idf23') && <path d={dOf(partialPts(walk, run(A, 'idf23', 1.4, 0.2)))} fill="none" stroke={WARN} strokeWidth="4.5" strokeDasharray="1 10" strokeLinecap="round" />}
          {did(3, 'second3') && <TagPill x={(FL[0] + FL[2]) / 2} y={FL[3] + (P ? 46 : 46)} anchor="middle" text="floor 2" o={up(3, 'second3', 0.3)} glow={pk(A, 'second3', 1.6)} />}
        </g>
      )}
      {inside(3) > 0.001 && <Slice P={P} box={slBox} from={3} to={8} o={inside(3)} texts={clamp((slP - 0.85) / 0.15)} numbers={clamp((slP - 0.85) / 0.15)} t={A.t} reduced={A.reduced} hi={{ 5: Math.max(pk(A, 'five3', 1.6), b === 3 && A.on('five3') ? 0.5 : 0), 7: pk(A, 'patch3', 1.8) }} />}
      {/* b4 */}
      {cab > 0.001 && (
        <g opacity={cab}>
          {[[PN, 'patch panel 2A', Math.max(pk(A, 'panel4', 1.6))], [SW, 'IDF2SW', 0]].map(([q, text, g], j) => (
            <g key={text} data-obj={text}>
              {glowR(q[0], q[1], q[2] - q[0], q[3] - q[1], g, 6)}
              <rect x={q[0]} y={q[1]} width={q[2] - q[0]} height={q[3] - q[1]} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.4" />
              <Txt x={q[0] + 16} y={j ? q[3] - (P ? 14 : 10) : q[1] + 25} s={F} w={800} anchor="start">{text}</Txt>
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5].map(i => <g key={i}>{portBox(px(i), ppy, i === 0 ? pk(A, 'port4', 1.6) : 0, i === 0 && did(4, 'port4') ? PRI : SEC)}{portBox(px(i), spy, i === 0 ? pk(A, 'light4', 1.6) : 0)}<Txt x={px(i)} y={ppy - (P ? 24 : 21)} s={F} w={i === 0 && did(4, 'port4') ? 900 : 700} fill={i === 0 && did(4, 'port4') ? PRI : SEC}>{i + 1}</Txt><circle cx={px(i) + (P ? 24 : 23)} cy={spy - 8} r="5" fill={i === 0 ? (linkUp > 0.5 ? OK : BG) : OK} stroke={i === 0 && linkUp < 0.5 ? SEC : BG} strokeWidth="1.6" /></g>)}
          {[1, 2, 3, 4, 5].map(i => <g key={i}><path d={`M ${px(i)} ${ppy + 4} L ${px(i)} ${spy - 4}`} stroke={BG} strokeWidth="9" /><path d={`M ${px(i)} ${ppy + 4} L ${px(i)} ${spy - 4}`} stroke={PURPLE} strokeWidth="5" strokeLinecap="round" opacity="0.7" /></g>)}
          <g data-obj="patch cord, port 1">
            {loose > 0.001 && inK < 0.9 && <circle cx={plug[0]} cy={plug[1]} r={20 + 3 * breathe(A)} fill={WARN} opacity={0.28 * loose * (1 - inK)} />}
            <path d={`M ${px(0)} ${spy - 4} C ${px(0)} ${spy - (P ? 84 : 78)} ${plug[0]} ${plug[1] + dn * (P ? 84 : 86)} ${plug[0]} ${plug[1] + dn * 10}`} fill="none" stroke={cordC} strokeWidth="5" strokeLinecap="round" />
            <g transform={`translate(${plug[0]} ${plug[1]}) rotate(${turn})`}><rect x="-8" y="-12" width="16" height="22" rx="3" fill={SURF} stroke={cordC} strokeWidth="2.6" /><path d="M -4 -11 L -4 -5 M 0 -11 L 0 -5 M 4 -11 L 4 -5" stroke={cordC} strokeWidth="1.8" /></g>
          </g>
          {b === 4 && A.on('minutes4') && (() => { const k = A.p('minutes4', 0.35, 0, backOut), [cx, cy] = P ? [388, 211] : [806, 300]; return <g opacity={clamp(k)}><StoryGlyph kind="stopwatch" x={cx} y={cy - (P ? 1 : 30)} s={(P ? 1.15 : 2.4) * mix(0.8, 1, k)} /><TagPill x={P ? cx + 22 : cx} y={P ? cy : cy + 32} anchor={P ? 'start' : 'middle'} text="2 min" glow={pk(A, 'minutes4', 1.4)} /></g> })()}
        </g>
      )}
      {/* ---- the problem strip ---- */}
      {stripO > 0.001 && (
        <g opacity={stripO} data-obj="the problem">
          <rect x={P ? 28 : 60} y={P ? 580 : 456} width={P ? 484 : 840} height={P ? 60 : 54} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" />
          <Dev type="pc" x={spx} y={sy} s={0.5} stroke={PRI} hi={Math.max(pk(A, 'vet0', 1.2), pk(A, 'pc0', 1.6))} /><Txt x={P ? 88 : 134} y={sy + (P ? -4 : 7)} s={F} w={800} anchor="start">{typ(nm, b > 0 ? 1 : A.p('pc0', 0.3, 0, lin))}</Txt><Txt x={P ? 88 : 148 + textW(nm, F) * 1.05} y={sy + (P ? 19 : 7)} s={F} w={600} anchor="start" fill={SEC}>{typ(room, b > 0 ? 1 : tp(A, 'rm0', room))}</Txt>
          <path d={`M ${lx0} ${sy} L ${lx1} ${sy}`} stroke={lineC} strokeWidth="3.4" strokeDasharray={broken > 0.5 ? '8 7' : undefined} strokeLinecap="round" />
          {healed > 0.001 && <Rider pts={[[lx0, sy], [lx1, sy]]} q={clamp(healQ)} r={7} c={OK} />}
          <XBadge x={midX} y={sy} s={0.85} o={clamp(broken)} />
          <Txt x={lx1 + 14} y={sy + 7} s={F} w={800} anchor="start">records</Txt><Dev type="server" x={ssx} y={sy} s={0.5} stroke={PRI} />
        </g>
      )}
      {call > 0.001 && (words
        ? <Bubble x={P ? 160 : 176} y={P ? 536 : 420} text="can't reach the records" tail={[spx, sy - 20]} o={call} />
        : <Bubble x={P ? 70 : 108} y={P ? 536 : 420} text=". . ." tail={[spx, sy - 20]} o={call} />)}
      {/* ---- the four cards ---- */}
      {hopK.map((k, i) => (k > 0.001 ? <g key={i} opacity={clamp(k * 2)}><path d={dOf(partialPts(hop(i), clamp(k)))} fill="none" stroke={PURPLE} strokeWidth="3.4" strokeLinecap="round" />{k > 0.95 && (() => { const h = hop(i), e = h[12], d = h[10], a = Math.atan2(e[1] - d[1], e[0] - d[0]); return <path d={`M ${e[0] - 11 * Math.cos(a - 0.5)} ${e[1] - 11 * Math.sin(a - 0.5)} L ${e[0]} ${e[1]} L ${e[0] - 11 * Math.cos(a + 0.5)} ${e[1] - 11 * Math.sin(a + 0.5)}`} fill="none" stroke={PURPLE} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /> })()}</g> : null))}
      {DOCS4.map(([kind, name, line], i) => {
        const q = cardOf(i), n = nameAt(i), ic = iconAt(i), m = markAt(i), on = b < 5 && cur === i && b > 0
        const g = Math.max(pk(A, 'four0', 0.9, i * 0.3), b === 4 || b === 5 ? pk(A, 'followed4', 1, i * 0.12) : 0, b > 0 && b < 4 ? pk(A, OPEN4[i][1], 1.2) : 0, b === 5 ? pk(A, LINE5[i], 1.2) : 0)
        const doneK = b > DONE4[i][0] ? 1 : b === DONE4[i][0] ? A.p(DONE4[i][1], 0.3, 0, backOut) : 0, qk = b === 0 ? A.p('questions0', 0.35, i * 0.12, backOut) : 1
        const lk = b === 5 ? (i > 1 ? A.p(LINE5[i], 0.2) : tp(A, LINE5[i], line)) : 0
        return (
          <g key={kind} data-obj={`card ${name}`}>
            {glowR(q[0], q[1], q[2] - q[0], q[3] - q[1], g, 10)}
            <rect x={q[0]} y={q[1]} width={q[2] - q[0]} height={q[3] - q[1]} rx="10" fill={SURF} stroke={on ? PURPLE : PRI} strokeWidth={on ? 3.4 : 2.2} />
            <DocIcon kind={kind} x={ic[0]} y={ic[1]} s={ic[2]} />
            <Txt x={n[0]} y={n[1]} s={F} w={800}>{name}</Txt>
            {doneK > 0.001 ? <OkDot x={m[0]} y={m[1]} r={11 * mix(0.6, 1, clamp(doneK)) * (1 + 0.2 * (b === 4 ? pk(A, 'followed4', 0.8, i * 0.12) : 0))} o={clamp(doneK)} /> : <QDot x={m[0]} y={m[1]} r={P ? 12 : 13.5} o={clamp(qk)} s={qk} />}
            {lk > 0.001 && <Txt x={(q[0] + q[2]) / 2} y={q[1] + 128} s={F} w={700} o={i > 1 ? lk : 1}>{i > 1 ? line : typ(line, lk)}</Txt>}
          </g>
        )
      })}
      {b === 5 && A.on('hand5') && (() => {
        const k = run(A, 'hand5', 1.6)
        if (!P) return <g>{[0, 1, 2].map(i => { const x = 240 + 224 * i, z = clamp(k * 3 - i); return z > 0.001 ? <g key={i} opacity={clamp(z * 2)}><path d={`M ${x - 100} 356 Q ${x + 12} 412 ${x + 116} 368`} fill="none" stroke={PURPLE} strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray={`${z} 1`} />{z > 0.95 && <path d={`M ${x + 103} ${386} L ${x + 118} 366 L ${x + 97} ${369}`} fill="none" stroke={PURPLE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}</g> : null })}</g>
        return <g>{[[[250, 251], [292, 251]], [[330, 318], [214, 350]], [[250, 415], [292, 415]]].map(([a, c], i) => { const z = clamp(k * 3 - i); return z > 0.001 ? <g key={i}><path d={dOf(partialPts([a, c], z))} stroke={BG} strokeWidth="11" strokeLinecap="round" opacity={clamp(z * 3)} /><Arrow x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} p={z} w={4.5} c={PURPLE} /></g> : null })}</g>
      })()}
    </g>
  )
}
FourDocs.hud = ({ A, P }) => <BinderTracker P={P} teaching={0} fill={[A.b === 5 ? A.p('box5', 0.3) : 0]} pulse={[pk(A, 'box5', 1.4)]} pPillO={P && A.b === 5 ? fi(A, 'box5', 0.25) * fo(A, 'box5', 0.3, 2.6) : 0} />

registerAnims({
  'night-open': NightOpen,
  'paper-families': PaperFamilies,
  'two-diagrams': TwoDiagrams,
  'rack-cable': RackCable,
  'four-docs': FourDocs,
})
