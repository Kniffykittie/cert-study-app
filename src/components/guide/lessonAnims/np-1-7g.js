'use client'
// Chapter 1.7 Part 3 scenes, builder g (docs/video-plans/network-plus-1-7c.md, APPROVED v3):
// - the workout-card stages for p8 (start from the class: BitStrip), p9 (summarizing: NetStrip) and p10 (the leftover
//   space: PlanBar + candidate), registered with registerWorkoutStage(n, Stage); each Stage.frame() types the card, runs
//   the h / b / block chips and ticks its DeckDot
// - quick-ref (quickref: ranges table → five steps → look-alikes) and workout-final (final: card two again with the
//   stopwatch, then DeckGrid lights the numbers each card used)
// - part-only drawings: NetStrip (consecutive /24s as boxes on a third-octet strip, with brackets and boundary lines) and
//   DeckGrid (the ten cards with their h · b · blk badges)
// Work-area lanes as in np-1-7w.js (WORK): desktop x 40–920, y 248–512; phone x 24–516, y 266–640. No red in this
// video: a wrong choice is a neutral ✕, amber = a trap / the boundary a group crosses, ✓ = --success.
import { useId } from 'react'
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Dev, Lt } from '@/components/guide/lessonAnims/np-1-6'
import { BitStrip, bitStripGeo, PlanBar, blockGeo, NumberLine, LookAlikes, StepList, Mark, NET, WARN, tw, typ, pow, num } from '@/components/guide/lessonAnims/np-1-7'
import { registerWorkoutStage, numTimeline, WorkoutFrame, DeckDots, AnswerRows } from '@/components/guide/lessonAnims/np-1-7w'

const { Txt, Pill, clamp, mix, bump, shake } = KIT
const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)'
const dflt = (v, d = 1) => (v == null ? d : v)

// cue helpers: progress (0 when the scene lacks the cue), on, a glow bump, and "fade out on a cue"
const pp = (A, cue, d = 0.5, delay = 0) => (cue && A.has(cue) ? A.p(cue, d, delay) : 0)
const on = (A, cue, d = 0) => !!cue && A.has(cue) && A.on(cue, d)
const bp = (A, cue, dur = 1.4, delay = 0) => (cue && A.has(cue) && !A.reduced ? bump(A.since(cue) - delay, dur) : 0)
const out = (A, cue, d = 0.4) => 1 - pp(A, cue, d)
const shk = (A, cue, amp = 6, dur = 0.6) => (cue && A.has(cue) && !A.reduced ? shake(A.since(cue), amp, dur) : 0)
// a line typed part by part: [[text, cue, dur?], …] (a part without a cue is always there)
const parts = (A, list) => list.map(([t, cue, d]) => (cue ? typ(t, pp(A, cue, d ?? 0.6)) : t)).join('')
const glow = (x, y, w, h, k, rx = 8, c = WARN) => (k > 0.001 ? <rect x={x} y={y} width={w} height={h} rx={rx} fill={c} opacity={0.32 * clamp(k)} /> : null)
// ThreeNums from an ordered entry list (the twin's "?" reset is an entry here: these scenes compute their own chips)
const chips = (A, spec) => ({ h: numTimeline(A, spec.h || []), b: numTimeline(A, spec.b || []), block: numTimeline(A, spec.block || []) })
// the card from typed parts: worked lines, and the twin's (the shell flips and swaps the mode)
const cardOf = (A, P, w, t, twinCue) => {
  const L = ls => ls.map(l => parts(A, l))
  const worked = { lines: L(w.d), pLines: L(w.p) }
  if (twinCue && on(A, twinCue)) return { lines: L(t.d), pLines: L(t.p), prev: { ...worked, mode: 'worked' } }
  return worked
}
// a glow over desktop DeckDot i (0-based) or the phone's "n / 10" text
function DotGlow({ P, i, k, all }) {
  if (k <= 0.001) return null
  if (P) return glow(446, 24, 78, 30, k, 10)
  const x0 = 920 - 10 * 18 - 9 * 8
  if (all) return glow(x0 - 6, 30, 10 * 26 + 4, 36, k, 9)
  return glow(x0 + i * 26 - 6, 30, 30, 36, k, 8)
}
// a tag line (centred; tone 'amber' = an amber outline, 'no' / 'ok' = a mark before the text)
function Tag({ x, y, text, o = 1, p = 1, anchor = 'middle', tone, s = 19, mono, P }) {
  if (o <= 0.001 || !text) return null
  const w = tw(text, s, mono ? 0.6 : 0.56)
  const markW = tone === 'no' || tone === 'ok' ? 30 : 0
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w - markW : x - (w + markW) / 2
  return (
    <g opacity={o}>
      {tone === 'amber' && <rect x={x0 - 9} y={y - s - 2} width={w + 18} height={s + 11} rx="8" fill="var(--background)" stroke={WARN} strokeWidth="2.4" />}
      {markW > 0 && <Mark kind={tone} x={x0 + 11} y={y - 7} s={0.62} />}
      <Lt x={x0 + markW} y={y} s={s} w={800} anchor="start" mono={mono}>{KIT.supSpans(typ(text, p), s, !!P)}</Lt>
    </g>
  )
}
function Hatch({ x, y, w, h, c = WARN, o = 1, rx = 4 }) {
  const id = `hg${useId().replace(/:/g, '')}`
  if (o <= 0.001 || w <= 0.5) return null
  return (
    <g opacity={o}>
      <defs><pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke={c} strokeWidth="2.4" opacity="0.8" /></pattern></defs>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={`url(#${id})`} stroke={c} strokeWidth="1.6" />
    </g>
  )
}

// =====================================================================================================================
// Pattern 8 · start from the class (BitStrip). Desktop one row x 81–879, y 320 (markers above, shade / outline tags at
// 382, the result tags at (480, 420) / (480, 452)); phone `layout: 'two'`, rows y 336 / 404, result tags at 506 / 542.
// =====================================================================================================================
const P8_CARD = {
  d: [[['A class B network', 'b0'], [' · subnetted with 255.255.255.0', 'mask0']], [['How many subnets?', 'subnets0']]],
  p: [[['Class B network', 'b0']], [['subnetted: 255.255.255.0', 'mask0']], [['How many subnets?', 'subnets0']]],
}
const P8_TWIN = {
  d: [[['10.0.0.0', 'ten3'], [' · mask 255.255.240.0', 'mask3']], [['Subnets? Hosts each?', 'subnets3']]],
  p: [[['10.0.0.0', 'ten3']], [['mask 255.255.240.0', 'mask3']], [['Subnets? Hosts each?', 'subnets3']]],
}
function P8({ A, P, twin }) {
  const sy = P ? 336 : 320
  const W = twin.on ? 1 - clamp(twin.k / 0.8) : 1
  const G = bitStripGeo(P, { layout: P ? 'two' : undefined, y: sy })
  const bx = i => G.boxes[i]
  const tagY = P ? [506, 542] : [420, 452]
  const divX = k => { const b = bx(k - 1), n = bx(k); return b.row === n.row ? (b.x + b.w + n.x) / 2 : n.x - 3 }
  const els = []
  // worked: the class B ruler
  const wO = pp(A, 'start1') * W
  if (wO > 0.001) {
    const dvLab = 'default /16', lw = tw(dvLab, 19)
    const dx = divX(16)
    els.push(
      <g key="w" opacity={wO}>
        {/* «all»: the "default /16" marker pulses */}
        {glow(Math.max(24, dx - lw / 2 - 8), bx(16).y - 40, lw + 16, 30, bp(A, 'all2'), 8)}
        {glow(Math.max(24, dx - lw / 2 - 8), bx(16).y - 40, lw + 16, 30, bp(A, 'at16', 1.4), 8)}
        <BitStrip P={P} layout={P ? 'two' : undefined} y={sy} brackets="none" fill={16 * pp(A, 'at16', 0.8)}
          dividers={[{ k: 16, label: dvLab, p: pp(A, 'sixteen1', 0.4) }, { k: 24, label: 'in use /24', p: pp(A, 'twentyfour1', 0.4) }]}
          shade={[{ from: 16, to: 24, o: pp(A, 'eight1'), tag: 'b = 8' }]}
          outline={[{ from: 24, to: 32, o: pp(A, 'fiftyfour1'), tag: 'h = 8' }]} />
        {/* «counting»: the shaded cells pulse 17 → 24 */}
        {Array.from({ length: 8 }, (_, j) => { const b = bx(16 + j); return <g key={j}>{glow(b.x - 3, b.y - 3, b.w + 6, b.h + 6, bp(A, 'counting2', 0.7, j * 0.12), 5)}</g> })}
        <Tag P={P} x={P ? 270 : 480} y={tagY[0]} text={`${pow(2, 8)} = 256 subnets`} o={pp(A, 'eighth1')} />
        <Tag x={P ? 270 : 480} y={tagY[1]} text="254 hosts each" o={pp(A, 'fiftyfour1')} />
        <Tag x={P ? 270 : 480} y={P ? 590 : 492} text="→ card 6 again: count subnets" o={pp(A, 'six2')} />
      </g>,
    )
  }
  // b1: the three class defaults; «sixteen» rings B's (fades on the 2nd «twenty-four», the "in use /24" divider)
  {
    const dO = pp(A, 'defaults1') * out(A, 'twentyfour1') * W
    if (dO > 0.001) {
      const tx = P ? 40 : 80, ty = P ? 286 : 272
      // three pieces at fixed places (no character-width guessing), so the ring sits exactly on "B /16"
      const pcs = [['A /8', 0], ['·', 52], ['B /16', 72], ['·', 142], ['C /24', 162]]
      els.push(
        <g key="defs" opacity={dO}>
          {/* each default appears as it's said: A on «defaults», B on «sixteen», C on the first «twenty-four» */}
          {pcs.map(([t, dx], i) => <Txt key={i} x={tx + dx} y={ty} s={19} w={800} anchor="start" o={pp(A, ['defaults1', 'sixteen1', 'sixteen1', 'c24', 'c24'][i], 0.3)}>{t}</Txt>)}
          <rect x={tx + 64} y={ty - 20} width={66} height={28} rx="7" fill="none" stroke={WARN} strokeWidth="2.6" opacity={pp(A, 'sixteen1', 0.4)} />
        </g>,
      )
    }
  }
  // twin: the class A ruler, back on «class» after the countdown
  if (twin.on) {
    const tO = pp(A, 'class5')
    const sideK = pp(A, 'subnets6', 0.6)
    els.push(<Tag key="cls" x={P ? 40 : 80} y={P ? 286 : 272} anchor="start" text="first octet 10 < 128 → class A" mono p={pp(A, 'below5', 1.4)} o={pp(A, 'below5', 0.3) * out(A, 'ninetysix5')} />)
    // phone: the b = 12 shade spans both rows, so each run gets its own label (row 1 "8 bits", row 2 "+ 4 → b = 12")
    const twoRow = P ? (() => {
      const r1a = bx(8), r1b = bx(15), r2a = bx(16), r2b = bx(19)
      const k = pp(A, 'twelve5')
      if (k <= 0.001) return null
      const br = (a, z, y) => <path d={`M ${a.x} ${y} L ${a.x} ${y + 5} L ${z.x + z.w} ${y + 5} L ${z.x + z.w} ${y}`} fill="none" stroke={PRI} strokeWidth="2" />
      return (
        <g opacity={k}>
          {br(r1a, r1b, r1a.y + r1a.h + 3)}
          <Txt x={(r1a.x + r1b.x + r1b.w) / 2} y={r1a.y + r1a.h + 25} s={19} w={800}>8 bits</Txt>
          {br(r2a, r2b, r2a.y + r2a.h + 4)}
          <Txt x={40} y={r2a.y + r2a.h + 32} s={19} w={800} anchor="start">+ 4 → b = 12</Txt>
        </g>
      )
    })() : null
    els.push(
      <g key="t" opacity={tO}>
        <BitStrip P={P} layout={P ? 'two' : undefined} y={sy} brackets="none" fill={8 * pp(A, 'eight5', 0.6)}
          dividers={[{ k: 8, label: 'default /8', p: pp(A, 'eight5', 0.4) }, { k: 20, label: 'in use /20', p: pp(A, 'twenty5', 0.4) }]}
          shade={[{ from: 8, to: 20, o: pp(A, 'twelve5'), tag: P ? null : 'b = 12' }]}
          outline={[{ from: 20, to: 32, o: pp(A, 'twelve6'), tag: 'h = 12' }]} />
        {twoRow}
        {/* «Same»: both 12s pulse (the shade and outline tags) */}
        {(() => {
          const k = bp(A, 'same6')
          if (k <= 0.001) return null
          // the BitStrip tag sits under the last row run of its range, centred on it (y = row bottom + 32)
          const at = (from, to) => { const last = bx(to - 1); let f = from; while (bx(f).row !== last.row) f++; const a = bx(f); return { x: (a.x + last.x + last.w) / 2, y: last.y + last.h + 32 } }
          const bAt = P ? { x: 100, y: bx(16).y + bx(16).h + 32 } : at(8, 20)
          return [bAt, at(20, 32)].map((c, j) => <g key={j}>{glow(c.x - (P && !j ? 64 : 40), c.y - 20, P && !j ? 128 : 80, 28, k)}</g>)
        })()}
        <Tag P={P} x={P ? 270 : 480} y={tagY[0]} text={`${pow(2, 12)} = 4,096 subnets`} o={pp(A, 'ninetysix5') * (1 - sideK)} />
        <Tag x={P ? 270 : 480} y={tagY[1]} text="4,094 hosts each" o={pp(A, 'ninetyfour6') * (1 - sideK)} />
        <Tag x={P ? 40 : 300} y={P ? 524 : 436} anchor={P ? 'start' : 'middle'} text="4,096 subnets (no − 2)" o={sideK} />
        <Tag x={P ? 500 : 680} y={P ? 524 : 436} anchor={P ? 'end' : 'middle'} text="4,094 hosts (− 2)" o={sideK} />
      </g>,
    )
  }
  els.push(<DotGlow key="d6" P={P} i={5} k={bp(A, 'six2')} />)
  els.push(<DotGlow key="d8" P={P} i={7} k={bp(A, 'caught6', 1.6)} />)
  return <g data-obj="p8 stage">{els}</g>
}
P8.frame = (A, P) => ({
  card: cardOf(A, P, P8_CARD, P8_TWIN, 'turn3'),
  deck: { current: 7, done: on(A, 'caught6') ? 8 : 7 },
  nums: chips(A, {
    h: [{ cue: 'fiftyfour1', value: '= 8' }, { cue: 'turn3', state: 'q' }, { cue: 'h6', state: 'lit' }, { cue: 'twelve6', value: '= 12' }, { cue: 'same6', state: 'lit' }],
    b: [{ cue: 'eight1', value: '= 8' }, { cue: 'turn3', state: 'q' }, { cue: 'twelve5', value: '= 12' }, { cue: 'same6', state: 'lit' }],
    block: [{ cue: 'start1', state: 'off' }, { cue: 'turn3', state: 'q' }, { cue: 'class5', state: 'off' }],
  }),
})
registerWorkoutStage(8, P8)

// =====================================================================================================================
// NetStrip (pattern 9): consecutive /24s as boxes on a third-octet strip. Geometry by mode:
// - row: desktop boxes 44 × 40, 4 apart, centred on x 480, y 330 (numbers inside); phone 34 × 34, 2 apart, centred on
//   x 270, y 320 (≤ 12 boxes stay one row)
// - thin (desktop /19 view): 32 boxes 22 × 34, 2 apart, x 97–863, y 330; numbers under every 4th box (y 386)
// - grid4 (phone /19 view): rows of 8 boxes 34 × 34, x 127–413, rows at y 300 / 340 / 380 / 420
// =====================================================================================================================
export function netGeo(P, mode, first, last) {
  if (mode === 'thin') {
    const w = 22, h = 34, pitch = 24, x0 = 97, y = 330
    return { mode, first, last, w, h, gap: 2, rows: 1, box: v => (v < first || v > last ? null : { x: x0 + (v - first) * pitch, y, w, h, row: 0 }), x0, x1: x0 + (last - first) * pitch + w, y0: y, y1: y + h }
  }
  if (mode === 'grid4') {
    const w = 34, h = 34, pitch = 36, x0 = 127, y0 = 300
    const box = v => (v < first || v > last ? null : { x: x0 + ((v - first) % 8) * pitch, y: y0 + Math.floor((v - first) / 8) * 40, w, h, row: Math.floor((v - first) / 8) })
    return { mode, first, last, w, h, gap: 2, rows: Math.ceil((last - first + 1) / 8), box, x0, x1: x0 + 7 * pitch + w, y0, y1: y0 + (Math.ceil((last - first + 1) / 8) - 1) * 40 + h }
  }
  const w = P ? 34 : 44, h = P ? 34 : 40, pitch = P ? 36 : 48, N = last - first + 1
  const x0 = (P ? 270 : 480) - (N * pitch - (pitch - w)) / 2, y = P ? 320 : 330
  return { mode: 'row', first, last, w, h, gap: pitch - w, rows: 1, box: v => (v < first || v > last ? null : { x: x0 + (v - first) * pitch, y, w, h, row: 0 }), x0, x1: x0 + N * pitch - (pitch - w), y0: y, y1: y + h }
}
// mix two geometries: boxes in both move from g1 to g2 by k; boxes only in g2 fade in, only in g1 fade out
const mixBox = (g1, g2, k, v) => {
  const a = g1 && g1.box(v), b = g2 && g2.box(v)
  if (a && b) return { ...b, x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), w: mix(a.w, b.w, k), h: mix(a.h, b.h, k), o: 1 }
  if (b) return { ...b, o: k }
  if (a) return { ...a, o: 1 - k }
  return null
}
// NetStrip({ P, geo, from, k, vals, fill, amber, dashed, hatch, hi, dx, o, numbers }) — fill / amber / dashed / hatch / hi /
// dx are functions of the third-octet value v; `from` + `k` morph from another geometry.
export function NetStrip({ P, geo, from, k = 1, fill, amber, dashed, hatch, hi, dx, o = 1, numbers = true }) {
  if (o <= 0.001) return null
  const f = (fn, v) => (fn ? fn(v) || 0 : 0)
  const lo = Math.min(geo.first, from ? from.first : Infinity), hi2 = Math.max(geo.last, from ? from.last : -Infinity)
  const els = []
  for (let v = lo; v <= hi2; v++) {
    const b = from ? mixBox(from, geo, k, v) : geo.box(v) && { ...geo.box(v), o: 1 }
    if (!b || b.o <= 0.001) continue
    const x = b.x + f(dx, v)
    const fl = f(fill, v), am = f(amber, v), ds = f(dashed, v), ht = f(hatch, v), hk = f(hi, v)
    const thin = b.w < 30
    els.push(
      <g key={v} opacity={b.o}>
        {glow(x - 5, b.y - 5, b.w + 10, b.h + 10, hk, 7)}
        <rect x={x} y={b.y} width={b.w} height={b.h} rx="5" fill="var(--surface)" stroke={SEC} strokeWidth="1.6" strokeDasharray={ds > 0.5 ? '5 4' : undefined} />
        {fl > 0.001 && <rect x={x} y={b.y} width={b.w} height={b.h} rx="5" fill={NET} stroke={PRI} strokeWidth="2" opacity={fl} />}
        {ht > 0.001 && <Hatch x={x + 1} y={b.y + 1} w={b.w - 2} h={b.h - 2} o={0.45 * ht} />}
        {am > 0.001 && <rect x={x - 3} y={b.y - 3} width={b.w + 6} height={b.h + 6} rx="7" fill="none" stroke={WARN} strokeWidth="3" opacity={am} />}
        {numbers && !thin && <Txt x={x + b.w / 2} y={b.y + b.h / 2 + 7} s={19} w={700} fill={fl > 0.5 ? PRI : SEC}>{v}</Txt>}
        {numbers && thin && v % 4 === 0 && <Txt x={x + b.w / 2} y={b.y + b.h + 22} s={19} w={700} fill={SEC}>{v}</Txt>}
      </g>,
    )
  }
  return <g opacity={o} data-obj="net strip">{els}</g>
}
// the x of a boundary at value v (between box v − 1 and box v) and its vertical span
function boundaryAt(geo, v) {
  if (geo.mode === 'grid4') {
    const b = geo.box(v)
    return b ? { x: geo.x0 - 7, y0: b.y - 4, y1: b.y + b.h + 4 } : null
  }
  const b = geo.box(v), a = geo.box(v - 1)
  const x = b ? b.x - geo.gap / 2 - (a ? 0 : 3) : a ? a.x + a.w + geo.gap / 2 + 3 : null
  if (x == null) return null
  return geo.mode === 'thin' ? { x, y0: geo.y0 - 8, y1: geo.y1 + 4 } : { x, y0: geo.y0 - 14, y1: geo.y1 + 14 }
}
function Boundary({ geo, v, o = 1, amber = 0, pulse = 0, dx = 0 }) {
  if (o <= 0.001) return null
  const L0 = boundaryAt(geo, v)
  if (!L0) return null
  const L = { ...L0, x: L0.x + dx }
  return (
    <g opacity={o}>
      {pulse > 0.001 && <rect x={L.x - 7} y={L.y0 - 4} width={14} height={L.y1 - L.y0 + 8} rx="6" fill={WARN} opacity={0.35 * pulse} />}
      <line x1={L.x} y1={L.y0} x2={L.x} y2={L.y1} stroke={amber > 0.5 ? WARN : PRI} strokeWidth={amber > 0.5 ? 4 : 2.6} strokeLinecap="round" />
    </g>
  )
}
// a group bracket: desktop a bracket above the boxes (y 300, legs to 310) with its label at y 284 (mono 20); phone an
// outline around the boxes with the label under the row. `num` = a small number instead of the label.
function Group({ P, geo, from, size, o = 1, p = 1, lp, label, ok = null, num: nb, glowK = 0, dx = 0, labelO = 1, under }) {
  if (o <= 0.001) return null
  const a = geo.box(from), b = geo.box(from + size - 1)
  if (!a || !b) return null
  const x0 = a.x + dx, x1 = b.x + b.w + dx
  const cx = (x0 + x1) / 2
  const txt = nb != null ? String(nb) : label
  const fs = P ? 19 : 20
  const lw = tw(txt, fs, 0.6) + (ok != null ? 30 : 0)
  const markX = cx + lw / 2 - 12
  const tp = lp ?? p
  if (!P && geo.mode !== 'grid4') {
    const yb = 300
    return (
      <g opacity={o}>
        {glow(x0 - 6, yb - 6, x1 - x0 + 12, 22, glowK, 6)}
        <path d={`M ${x0 + 2} ${yb + 12} L ${x0 + 2} ${yb} L ${x1 - 2} ${yb} L ${x1 - 2} ${yb + 12}`} fill="none" stroke={PRI} strokeWidth="2.6" opacity={p > 0.001 ? 1 : 0} />
        {txt && labelO > 0.001 && <g opacity={labelO}>
          <Lt x={cx - (ok != null ? 15 : 0)} y={284} s={fs} w={800} mono>{typ(txt, tp)}</Lt>
          {ok != null && tp > 0.98 && <Mark kind={ok ? 'ok' : 'no'} x={markX} y={277} s={0.6} />}
        </g>}
      </g>
    )
  }
  // phone (and the phone grid): outline per row run, label under the last row run
  const runs = []
  for (let v = from; v < from + size; v++) {
    const bb = geo.box(v)
    if (!bb) continue
    const r = runs.find(q => q.row === bb.row)
    if (r) r.x1 = bb.x + bb.w + dx; else runs.push({ row: bb.row, x0: bb.x + dx, x1: bb.x + bb.w + dx, y: bb.y, h: bb.h })
  }
  const last = runs[runs.length - 1]
  const ly = under ?? last.y + last.h + 26
  const lcx = (last.x0 + last.x1) / 2
  return (
    <g opacity={o}>
      {runs.map((r, j) => <g key={j}>{glow(r.x0 - 8, r.y - 8, r.x1 - r.x0 + 16, r.h + 16, glowK, 9)}<rect x={r.x0 - 4} y={r.y - 4} width={r.x1 - r.x0 + 8} height={r.h + 8} rx="8" fill="none" stroke={PRI} strokeWidth="2.6" opacity={p > 0.001 ? 1 : 0} /></g>)}
      {txt && labelO > 0.001 && <g opacity={labelO}>
        <Lt x={clamp(lcx - (ok != null ? 15 : 0), 30 + lw / 2, 510 - lw / 2)} y={ly} s={fs} w={800} mono>{typ(txt, tp)}</Lt>
        {ok != null && tp > 0.98 && <Mark kind={ok ? 'ok' : 'no'} x={clamp(lcx - 15, 30 + lw / 2, 510 - lw / 2) + (lw - 30) / 2 + 16} y={ly - 7} s={0.6} />}
      </g>}
    </g>
  )
}

// =====================================================================================================================
// Pattern 9 · summarizing. Desktop: boxes y 330–370, brackets at y 300 (labels 284), the shortcut table / route list at
// x 600, y 404–502, captions at (80, 430) / (80, 470), the split-chip lane (80, 272). Phone: one row y 320–354, labels
// under it (380), tag lanes 420 / 450, captions / route lines 476–528, the shortcut table at 548–608.
// =====================================================================================================================
const P9_CARD = {
  d: [[['North: 10.1.0.0', 'four0'], [' – 10.1.3.0', 'three0'], [' (/24s)', 'twentyfour0']], [['One summary route?', 'combining0']]],
  p: [[['North: 10.1.0.0', 'four0'], [' – 10.1.3.0', 'three0']], [['each a /24', 'twentyfour0']], [['One summary route?', 'combining0']]],
}
const P9_EX = [
  null,
  [['192.168.16.0', 'try3', 2.6], [' – 192.168.23.0', 'twentythree3']],
  [['10.1.1.0', 'now4', 1.2], [' – 10.1.4.0', 'four4']],
]
const P9_TWIN = {
  d: [[['10.40.12.0', 'twelve5'], [' – 10.40.19.0 (/24s)', 'nineteen5']], [['One route? If not, the fewest?', 'exactly5']]],
  p: [[['10.40.12.0', 'twelve5'], [' – 10.40.19.0', 'nineteen5']], [['all /24s', 'nineteen5']], [['One route? If not, the fewest?', 'exactly5']]],
}
const P9_TABLE = ['2 → /23 (1 bit)', '4 → /22 (2 bits)', '8 → /21 (3 bits)', '16 → /20 (4 bits)']
const P9_TABLE_CUES = ['two1', 'four1', 'eight1', 'sixteen1']
const P9_ROUTES = ['1 · 10.1.1.0/24', '2 · 10.1.2.0/23', '3 · 10.1.4.0/24']
const P9_ROUTE_CUES = ['alone4', 'together4', 'alone4k2']
function P9({ A, P, twin }) {
  const b = A.b
  // the worked frame (b4's three routes) stays until «twelve», when the twin's numbers start; the card flips on «turn»
  const W = twin.on ? out(A, 'twelve5', 0.4) : 1
  const g0 = netGeo(P, 'row', 0, 7), g1 = P ? netGeo(P, 'row', 16, 23) : netGeo(P, 'row', 16, 31)
  const g2 = P ? netGeo(P, 'row', 8, 19) : netGeo(P, 'row', 8, 23)
  const g3 = netGeo(P, P ? 'grid4' : 'thin', 0, 31)
  const inR = (v, a, z) => v >= a && v <= z
  const els = []
  const tagA = P ? 420 : 430, tagB = P ? 450 : 470
  // ---------------- worked (b0–b4)
  if (b <= 5) {
    const k3 = pp(A, 'try3', 0.5), k4 = pp(A, 'now4', 0.5)
    const s0 = pp(A, 'four0') * (1 - k3) * W
    const s1 = k3 * (1 - k4) * W
    const s2 = k4 * W
    // window 0–7, North (b0–b2)
    if (s0 > 0.001) {
      const fillN = v => (v <= 3 ? pp(A, 'three0', 0.3, v * 0.25) : 0)
      const rowGlow = v => (v <= 3 ? bp(A, 'row1') : 0)
      els.push(
        <g key="s0" opacity={s0}>
          <NetStrip P={P} geo={g0} fill={fillN} hi={v => Math.max(rowGlow(v), v === 0 ? 0 : 0)} amber={v => (v === 0 ? pp(A, 'zero2') : 0)} />
          <Boundary geo={g0} v={0} o={pp(A, 'multiple2')} pulse={0} />
          <Boundary geo={g0} v={4} o={pp(A, 'multiple2')} />
          <Group P={P} geo={g0} from={0} size={4} p={pp(A, 'sum', 0.8)} label="10.1.0.0/22" ok glowK={bp(A, 'works2')} />
          {/* HQ: a router left of the strip */}
          <g opacity={pp(A, 'hq0')}><Dev type="router" x={P ? 82 : 236} y={P ? 334 : 348} s={P ? 0.42 : 0.55} /><Lt x={P ? 82 : 236} y={P ? 380 : 394} s={19} w={800}>HQ</Lt></g>
          <Tag x={P ? 270 : 690} y={P ? tagA : 357} anchor={P ? 'middle' : 'start'} text="each /24" o={pp(A, 'twentyfour0') * (P ? out(A, 'multiple2') : 1)} />
          <Tag x={P ? 270 : g0.box(4).x + 14} y={P ? tagA : 308} anchor={P ? 'middle' : 'start'} text="multiples of 4" o={pp(A, 'multiple2')} />
        </g>,
      )
    }
    // the Lab 22 chip (desktop; the phone uses the top chip)
    if (!P) els.push(<Pill key="lab" x={480} y={262} text="Lab 22 · One Route for Four" s={19} c={PRI} o={pp(A, 'lab0') * out(A, 'hq0')} />)
    // caption + condition (b1–b2)
    const capO = (1 - k3) * W
    if (capO > 0.001) {
      const capText = `${typ('summary = /24 − 1 bit', pp(A, 'summary1', 0.6))}${typ(' per doubling of N', pp(A, 'bits1', 0.6))}`
      els.push(
        <g key="cap" opacity={capO}>
          {capText && <Lt x={P ? 40 : 80} y={P ? 476 : 426} s={P ? 19 : 20} w={800} anchor="start">{capText}</Lt>}
          {/* the two conditions: N a power of two («power», «never»), then the start on a multiple of N («multiple») */}
          {P
            ? <Tag x={40} y={512} anchor="start" tone="amber" text={`N = 2, 4, 8, 16${on(A, 'never2') ? typ(' (not 6)', pp(A, 'never2', 0.5)) : ''}`} o={pp(A, 'power2')} p={pp(A, 'power2', 0.8)} />
            : <g>
              <Tag x={80} y={462} anchor="start" tone="amber" text="N = 2, 4, 8, 16 only" o={pp(A, 'power2')} p={pp(A, 'power2', 0.8)} />
              <Tag x={330} y={462} anchor="start" tone="no" text="6 → no single route" o={pp(A, 'never2')} p={pp(A, 'never2', 0.8)} />
            </g>}
          <Tag x={P ? 40 : 80} y={P ? 636 : 502} anchor="start" tone="amber" text="start on a multiple of N" o={pp(A, 'multiple2')} p={pp(A, 'multiple2', 0.8)} />
        </g>,
      )
    }
    // the shortcut table (b1–b3)
    const tabO = pp(A, 'shortcut1') * (1 - k4) * W
    if (tabO > 0.001) {
      const pos = i => (P ? { x: i < 2 ? 40 : 290, y: [580, 608][i % 2] } : { x: 600, y: 424 + i * 24 })
      els.push(
        <g key="tab" opacity={tabO}>
          <Txt x={P ? 40 : 600} y={P ? 550 : 398} s={19} w={800} anchor="start" fill={SEC}>N in a row → summary</Txt>
          {P9_TABLE.map((t, i) => {
            const q = pos(i)
            const gk = i === 2 ? Math.max(bp(A, 'twentyone3', 1.6), 0) : 0
            return <g key={i} opacity={pp(A, P9_TABLE_CUES[i])}>{glow(q.x - 6, q.y - 19, tw(t, 19) + 12, 26, gk, 6)}<Txt x={q.x} y={q.y} s={19} w={700} anchor="start">{t}</Txt></g>
          })}
        </g>,
      )
    }
    // window 16–31 (16–23 on phones): the 192.168.16–23 example (b3)
    if (s1 > 0.001) {
      const fill = v => (inR(v, 16, 23) ? pp(A, 'twentythree3', 0.3, (v - 16) * 0.08) : 0)
      const cnt = pp(A, 'count3') * out(A, 'multiple3')
      els.push(
        <g key="s1" opacity={s1}>
          <NetStrip P={P} geo={g1} fill={fill} hi={v => (v === 16 ? bp(A, 'sixteen3', 1.6) : 0)} />
          {cnt > 0.001 && Array.from({ length: 8 }, (_, j) => { const bb = g1.box(16 + j); const ko = pp(A, 'count3', 0.2, j * 0.14); return ko > 0.001 && <Txt key={j} x={bb.x + bb.w / 2} y={bb.y - 10} s={19} w={800} o={ko * cnt} fill={WARN}>{j + 1}</Txt> })}
          <Boundary geo={g1} v={16} o={pp(A, 'multiple3')} />
          <Boundary geo={g1} v={24} o={pp(A, 'multiple3')} />
          <Tag x={P ? 270 : 480} y={P ? 446 : 404} text="multiples of 8" o={pp(A, 'multiple3')} />
          <Tag x={P ? 270 : 80} y={tagA} anchor={P ? 'middle' : 'start'} text={`8 networks${on(A, 'twentyone3') ? ' → /21' : ''}`} o={pp(A, 'eight3')} />
          <Group P={P} geo={g1} from={16} size={8} p={pp(A, 'ans', 1.2)} label="192.168.16.0/21" ok />
        </g>,
      )
    }
    // window 0–7 again: 10.1.1–4 (b4)
    if (s2 > 0.001) {
      const routesK = pp(A, 'routes')
      const fill = v => (inR(v, 1, 4) ? pp(A, 'four4', 0.3, (v - 1) * 0.12) : 0)
      const b4 = g0.box(4), b0 = g0.box(0)
      els.push(
        <g key="s2" opacity={s2}>
          <NetStrip P={P} geo={g0} fill={fill} amber={v => (v === 1 ? pp(A, 'start4') : 0)} dashed={v => (v === 0 && on(A, 'zero4') ? 1 : 0)} hatch={v => (v === 0 ? pp(A, 'claims4') : 0)} />
          <Boundary geo={g0} v={0} o={pp(A, 'isnt4')} />
          <Boundary geo={g0} v={4} o={pp(A, 'isnt4')} />
          <Group P={P} geo={g0} from={0} size={4} p={pp(A, 'cover4', 0.8)} label="10.1.0.0/22" o={1 - routesK} />
          <Mark kind="no" x={b4.x + b4.w - 2} y={b4.y + 2} s={0.6} o={pp(A, 'misses4') * (1 - routesK)} />
          {P
            ? <g>
              <Tag x={270} y={tagA} tone="no" text="1 isn't a multiple of 4" o={pp(A, 'isnt4') * out(A, 'cover4')} />
              <Tag x={270} y={tagA} tone="no" text="misses 4" o={pp(A, 'misses4') * out(A, 'claims4')} />
              <Tag x={270} y={tagA} text="claims 0" o={pp(A, 'claims4') * (1 - routesK)} />
            </g>
            : <g>
              <Tag x={80} y={272} anchor="start" tone="no" text="1 isn't a multiple of 4" o={pp(A, 'isnt4') * out(A, 'cover4')} />
              <Tag x={b4.x + b4.w / 2} y={396} text="misses 4" o={pp(A, 'misses4') * (1 - routesK)} />
              <Tag x={b0.x + b0.w / 2} y={396} text="claims 0" o={pp(A, 'claims4') * (1 - routesK)} />
            </g>}
          {/* «three routes»: the three brackets outline faintly; each one, and its route line, on its own word */}
          {[[1, 1], [2, 2], [4, 1]].map(([f, n], j) => <Group key={j} P={P} geo={g0} from={f} size={n} num={j + 1} p={1} o={Math.max(0.35 * routesK, pp(A, P9_ROUTE_CUES[j], 0.4))} />)}
          {P9_ROUTES.map((t, j) => <Txt key={j} x={P ? 40 : 600} y={P ? 476 + j * 26 : 404 + j * 26} s={P ? 19 : 20} w={700} mono anchor="start">{typ(t, pp(A, P9_ROUTE_CUES[j], 0.7))}</Txt>)}
        </g>,
      )
    }
  }
  // ---------------- twin (b7–b9)
  if (b >= 7) {
    const k9 = pp(A, 'single9', 0.8)
    const sp = pp(A, 'split8', 0.5)
    const dx = v => (v < 16 ? -6 * sp : 6 * sp) * (1 - k9) + (inR(v, 12, 19) ? shk(A, 'crosses7', 7, 0.8) : 0)
    const fill = v => (inR(v, 12, 19) ? pp(A, 'eight7', 0.3, (v - 12) * 0.05) : 0)
    const hatch = v => (!inR(v, 12, 19) ? pp(A, 'claim9', 0.5, (v % 8) * 0.03) : 0)
    const stripO = pp(A, 'eight7')
    const geo = k9 > 0.001 ? g3 : g2
    const pre = 1 - k9 // the b7–b8 overlays fade while the strip widens
    els.push(
      <g key="tw" opacity={stripO}>
        <NetStrip P={P} geo={geo} from={k9 > 0.001 && k9 < 0.999 ? g2 : null} k={k9} fill={fill} dx={dx} hatch={hatch} amber={v => (v === 12 ? pp(A, 'twelve7') * pre : 0)} />
        {/* boundaries: 8, 16 (+ 24 on desktop) */}
        {pre > 0.001 && [8, 16, 24].map(v => <Boundary key={v} geo={g2} v={v} dx={v === 16 ? 0 : dx(v)} o={pp(A, 'multiple7') * pre} amber={v === 16 && on(A, 'crosses7') ? 1 : 0} pulse={bp(A, 'boundaries7', 1.4)} />)}
        {k9 > 0.001 && [8, 16, 24].map(v => <Boundary key={`w${v}`} geo={g3} v={v} o={k9} amber={v === 16 && on(A, 'crosses9') && !on(A, 'thirtytwo9', 1.4) ? 1 : 0} pulse={Math.max(bp(A, 'boundaries9', 1.4), v === 16 ? bp(A, 'crosses9', 1.4) : 0)} />)}
        {/* b7 tags */}
        <Tag x={P ? 270 : 80} y={tagA} anchor={P ? 'middle' : 'start'} text={`8 networks${on(A, 'twentyone7') ? ' → /21?' : ''}`} o={pp(A, 'eight7') * out(A, 'split8')} />
        <Tag x={P ? 270 : 80} y={P ? tagB : 272} anchor={P ? 'middle' : 'start'} tone="no" text="12: not a multiple of 8" o={pp(A, 'twelve7') * out(A, 'split8')} />
        {/* b8: the two /22s */}
        <g opacity={pre}>
          <Group P={P} geo={g2} from={12} size={4} dx={-6 * sp} p={pp(A, 'fifteen8')} lp={P ? 1 : pp(A, 'twentytwo8', 0.9)} label={P ? null : '10.40.12.0/22'} num={P ? 1 : undefined} ok={P ? null : true} labelO={P ? pp(A, 'twentytwo8') : 1} />
          <Group P={P} geo={g2} from={16} size={4} dx={6 * sp} p={pp(A, 'nineteen8')} lp={P ? 1 : pp(A, 'r2', 0.9)} label={P ? null : '10.40.16.0/22'} num={P ? 2 : undefined} ok={P ? null : true} labelO={P ? pp(A, 'r2') : 1} />
          <Tag x={P ? 270 : (g2.box(12).x + g2.box(15).x + 44) / 2 - 6} y={P ? tagA : 404} text="12 = 3 × 4 ✓" o={pp(A, 'multiple8')} />
          <Tag x={P ? 270 : 80} y={P ? tagB : 470} anchor={P ? 'middle' : 'start'} text="2 routes" o={pp(A, 'two8')} />
        </g>
        {/* phone: the two routes as lines (kept through b9) */}
        {P && ['1 · 10.40.12.0/22', '2 · 10.40.16.0/22'].map((t, j) => {
          const cue = j ? 'r2' : 'twentytwo8'
          const k = pp(A, cue, 0.9)
          const ry = 476 + j * 28 + 26 * k9
          return k > 0.001 && <g key={j}>{glow(32, ry - 20, 250, 28, bp(A, 'split9', 1.6), 6)}<Txt x={40} y={ry} s={19} w={700} mono anchor="start">{typ(t, k)}</Txt>{k > 0.98 && <Mark kind="ok" x={256} y={ry - 7} s={0.6} o={1} />}</g>
        })}
        {/* b9: the /19 */}
        {k9 > 0.001 && (() => {
          const a = g3.box(0), z = g3.box(31)
          const ox0 = a.x - 8, oy0 = a.y - 8, ox1 = z.x + z.w + 8, oy1 = z.y + z.h + (P ? 8 : 30)
          const lab = `${typ('10.40.0.0', pp(A, 'forty9', 0.8))}${typ('/19', pp(A, 'nineteen9', 0.4))}`
          const nice = bp(A, 'nice9', 1.2)
          return (
            <g opacity={k9}>
              <rect x={ox0} y={oy0} width={ox1 - ox0} height={oy1 - oy0} rx="10" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="8 6" opacity={pp(A, 'thirtytwo9', 0.5)} />
              {/* «thirty-one»: the block's range at the outline's right end; the ✕ sits right of the outline, clear of the cells */}
              <Lt x={P ? ox1 + 8 : ox1} y={P ? oy0 + 14 : 284} anchor={P ? 'start' : 'end'} s={19} w={800} mono o={pp(A, 'thirtyone9')}>0 – 31</Lt>
              <Mark kind="no" x={ox1 + 20} y={(oy0 + oy1) / 2} s={0.75} o={pp(A, 'exist9')} />
              {lab && <Lt x={P ? 270 : ox0} y={P ? 284 : 284} anchor={P ? 'middle' : 'start'} s={P ? 19 : 20} w={800} mono>{lab}</Lt>}
              <Group P={P} geo={g3} from={12} size={4} num={P ? null : 1} label={P ? null : undefined} p={1} glowK={bp(A, 'split9', 1.6)} />
              <Group P={P} geo={g3} from={16} size={4} num={P ? null : 2} label={P ? null : undefined} p={1} glowK={bp(A, 'split9', 1.6)} />
              {!P && [12, 16].map((v, j) => { const bb = g3.box(v + 2); return <Mark key={j} kind="ok" x={bb.x + 26 + 12} y={277} s={0.55 + 0.15 * nice} /> })}
              <Tag x={P ? 270 : 480} y={P ? 574 : 422} text="24 that don't exist" o={pp(A, 'claim9')} />
              <Tag x={P ? 270 : 480} y={P ? 608 : 470} text="number networks on boundaries" o={pp(A, 'chapter9')} p={pp(A, 'chapter9', 1)} />
            </g>
          )
        })()}
      </g>,
    )
  }
  els.push(<DotGlow key="d9" P={P} i={8} k={bp(A, 'start9', 1.6)} />)
  return <g data-obj="p9 stage">{els}</g>
}
P9.frame = (A, P) => {
  const b = A.b
  const card = cardOf(A, P, P9_CARD, P9_TWIN, 'turn5')
  // the worked card's first line follows the example being worked (b3, b4)
  if (!on(A, 'turn5') && (b === 3 || b === 4)) {
    const l1 = parts(A, P9_EX[b - 2])
    card.lines = [l1, card.lines[1]]
    card.pLines = [l1, 'each a /24', card.pLines[2]]
  } else if (on(A, 'turn5')) {
    const l1 = parts(A, P9_EX[2])
    card.prev = { lines: [l1, 'One summary route?'], pLines: [l1, 'each a /24', 'One summary route?'], mode: 'worked' }
  }
  const lab = on(A, 'lab0') && !on(A, 'lab0', 3)
  return {
    card,
    ...(P && lab ? { chip: '9 · Lab 22' } : {}),
    deck: { current: 8, done: on(A, 'start9') ? 9 : 8 },
    nums: chips(A, {
      h: [{ cue: 'combining0', state: 'off' }, { cue: 'turn5', state: 'q' }, { cue: 'eight7', state: 'off' }],
      b: [{ cue: 'combining0', value: P ? 'give back' : '← give back' }, { cue: 'given1', state: 'lit' }, { cue: 'turn5', state: 'q' }, { cue: 'twentyone7', value: P ? 'give back' : '← give back' }],
      block: [{ cue: 'combining0', value: 'start on N' }, { cue: 'conditions2', state: 'lit' }, { cue: 'multiple3', value: 'start on 8' }, { cue: 'now4', state: 'q' }, { cue: 'four4', value: 'start on 4' }, { cue: 'turn5', state: 'q' }, { cue: 'multiple7', value: 'start on 8' }, { cue: 'multiple8', value: 'start on 4' }],
    }),
  }
}
registerWorkoutStage(9, P9)

// =====================================================================================================================
// Pattern 10 · the leftover space (PlanBar + candidate). Desktop bar x 80–880, at.y 350 (strip 302–350); the zoom
// .224–.256 at 25 units per address; ticks drawn here (labels y 382); "Link /30" above with a leader (label y 284).
// Phone bar x 44–496, at.y 360 (strip 320–360), zoom at 14.1 per address, tick labels y 390, "Link" at y 300.
// =====================================================================================================================
const P10_CARD = {
  d: [[['Imaging room: 12 devices → where?', 'twelve0']], [['12 + router = 13', 'thirteen1'], [' → /28', 'twentyeight1']]],
  p: [[['Imaging room: 12 devices → where?', 'twelve0']], [['12 + router = 13', 'thirteen1'], [' → /28', 'twentyeight1']], [[`${pow(2, 4)} − 2 = 14 ≥ 13`, 'fourteen1']]],
}
const P10_TWIN = {
  d: [[['Switches + router:', 'switches5'], [' 5 addresses', 'five5'], [' → /29', 'twentynine7']], [['Where?', 'go5']]],
  p: [[['Switches + router:', 'switches5']], [['5 addresses', 'five5'], [' → /29', 'twentynine7']], [['Where?', 'go5']]],
}
function P10({ A, P, twin }) {
  const b = A.b
  const at = P ? { x0: 44, x1: 496, y: 360 } : { x0: 80, x1: 880, y: 350 }
  const thick = P ? 40 : 48
  const zk = pp(A, 'sixteen1', 0.9)
  const win = [mix(0, 224, zk), 256]
  const G = blockGeo({ P, at, window: win, thick, outline: true })
  const X = v => G.xOf(clamp(v, win[0], win[1]))
  const top = G.top
  const W = twin.on ? 1 - clamp(twin.k / 0.8) : 1
  const fs = P ? 19 : 20
  // the VLSM plan + the free space
  const used = [[0, 128, P ? 'Staff' : 'Staff /25'], [128, 192, P ? 'Exam' : 'Exam /26'], [192, 224, P ? 'Lab' : 'Lab /27'], [224, 228, null]]
  const segs = used.map(([f, t], i) => ({ from: f, to: t, p: pp(A, 'vlsm0', 0.4, i * 0.25) }))
  const freeEnd = on(A, 'fiftyfive0') ? mix(240, 256, pp(A, 'fiftyfive0', 0.6)) : mix(228, 240, pp(A, 'twentyeight0', 0.8))
  const imagingK = twin.on ? 1 : 0
  const freeTo = imagingK ? 240 : freeEnd
  segs.push({ from: 228, to: 256, kind: 'ghost', o: pp(A, 'free0') * (on(A, 'twentyeight0') ? 0 : 1) })
  if (on(A, 'twentyeight0')) segs.push({ from: 228, to: freeTo, kind: 'free', o: out(A, 'spare8'), hi: Math.max(bp(A, 'free2'), bp(A, 'free7')) })
  if (twin.on) segs.push({ from: 240, to: 256, kind: 'used', hi: bp(A, 'room5', 1.6) })
  // b8: the /29 and the spare /30
  if (on(A, 'thirtytwo8')) segs.push({ from: 232, to: 240, kind: 'used', p: pp(A, 'thirtytwo8', 0.4) })
  if (on(A, 'spare8')) segs.push({ from: 228, to: 232, kind: 'ghost', o: pp(A, 'spare8') })
  const els = []
  els.push(<PlanBar key="bar" P={P} at={at} window={win} thick={thick} segs={segs} o={pp(A, 'building0')}
    candidate={candidateOf(A, W)} />)
  // bar title + segment labels (inside when they fit)
  const barO = pp(A, 'building0')
  els.push(<Txt key="title" x={at.x0} y={P ? 300 : 284} s={fs} w={800} mono anchor="start" o={barO * (1 - zk)}>172.16.40.0/24</Txt>)
  used.forEach(([f, t, lab], i) => {
    if (!lab) return
    const w = X(t) - X(f)
    const lo = pp(A, 'vlsm0', 0.4, i * 0.25 + 0.3) * clamp((w - tw(lab, fs) - 4) / 16)
    if (lo > 0.001) els.push(<Txt key={`sl${i}`} x={(X(f) + X(t)) / 2} y={top + thick / 2 + 7} s={fs} w={800} o={lo}>{lab}</Txt>)
  })
  // "Link /30" above its segment with a leader
  const lx = (X(224) + X(228)) / 2, lo = pp(A, 'vlsm0', 0.4, 1.0)
  const linkLab = P ? 'Link' : 'Link /30'
  els.push(<g key="link" opacity={lo}><line x1={lx} y1={top - 2} x2={lx} y2={top - 14} stroke={SEC} strokeWidth="1.8" /><Lt x={clamp(lx, 24 + tw(linkLab, 19) / 2, (P ? 516 : 936) - tw(linkLab, 19) / 2)} y={top - 20} s={19} w={800}>{linkLab}</Lt></g>)
  // the free tag: below the strip's right end, then inside the zoomed free segment
  const freeTxt = `free${on(A, 'fiftyfive0') ? typ(' .228–.255', pp(A, 'fiftyfive0', 0.6)) : ''}`
  const ftO = pp(A, 'free0') * (twin.on ? out(A, 'turn5') : 1)
  els.push(<Lt key="free1" x={at.x1} y={P ? 390 : 382} s={19} w={800} anchor="end" o={ftO * (1 - zk)}>{freeTxt}</Lt>)
  els.push(<Lt key="free2" x={X(250)} y={top + thick / 2 + 7} s={19} w={800} o={ftO * zk}>{freeTxt}</Lt>)
  // twin: the imaging room label, the free .228–.239 outline, the spare /30 label
  if (twin.on) {
    els.push(<Lt key="img" x={(X(240) + X(256)) / 2} y={top + thick / 2 + 7} s={19} w={800} o={pp(A, 'turn5', 0.6, 0.3)}>{P ? 'imaging' : 'imaging room'}</Lt>)
    els.push(<rect key="f39" x={X(228) - 3} y={top - 5} width={X(240) - X(228) + 6} height={thick + 10} rx="7" fill="none" stroke={PRI} strokeWidth="2.6" opacity={pp(A, 'thirtynine7') * out(A, 'thirtytwo8')} />)
    els.push(<Lt key="spare" x={(X(228) + X(232)) / 2} y={top + thick / 2 + 7} s={19} w={800} o={pp(A, 'spare8', 0.6, 0.3)}>{P ? '/30' : 'spare /30'}</Lt>)
    els.push(<Lt key="s29" x={(X(232) + X(240)) / 2} y={top + thick / 2 + 7} s={19} w={800} o={pp(A, 'thirtytwo8', 0.5, 0.4)}>/29</Lt>)
  }
  // ticks (zoom only): by 16 from the zoom until the twin, by 8 from «multiples»
  const tick16 = zk * (twin.on ? 0 : 1)
  const tick8 = pp(A, 'multiples7', 0.5)
  const tickRow = (vals, o, key) => o > 0.001 && (
    <g key={key} opacity={o}>
      {vals.map(v => {
        const x = X(v)
        const pulse = key === 't16' ? (v === 224 || v === 240 ? bp(A, 'multiple3', 1.4) : 0) + (v === 240 ? Math.max(bp(A, 'checked3', 1.6), 0) : 0) : 0
        const ok = key === 't8' && v === 232 ? pp(A, 'thirtytwo7') : 0
        const ty = G.y + (P ? 30 : 32)
        return (
          <g key={v}>
            {glow(x - 26, ty - 20, 52, 28, pulse, 7)}
            <line x1={x} y1={G.y} x2={x} y2={G.y + 10} stroke={SEC} strokeWidth="2" />
            <Txt x={clamp(x, P ? 44 : 60, P ? 496 : 900)} y={ty} s={fs} w={700} mono>{v}</Txt>
            {ok > 0.001 && <Mark kind="ok" x={x + 36} y={ty - 7} s={0.62} o={ok} />}
          </g>
        )
      })}
    </g>
  )
  els.push(tickRow([224, 240, 256], tick16 * W, 't16'))
  els.push(tickRow([224, 232, 240, 248, 256], tick8, 't8'))
  // candidate "?" (b2), and the b3 tags
  const cand = candidateOf(A, W)
  if (cand && b === 2) {
    const cx = (X(228) + X(244)) / 2
    const qs = 1 + 0.25 * bp(A, 'rule2', 0.8)
    els.push(<g key="q" opacity={pp(A, 'twentyeight2')} transform={`translate(${cx} ${top - 22}) scale(${qs}) translate(${-cx} ${-(top - 22)})`}><Txt x={cx} y={top - 14} s={26} w={900}>?</Txt></g>)
  }
  const tg = P ? [426, 458, 490] : [420, 420, 456]
  const b3O = W * out(A, 'walk4')
  if (b3O > 0.001 && b >= 3) {
    els.push(
      <g key="b3" opacity={b3O}>
        <Tag x={P ? 270 : X(240)} y={tg[0]} text="multiples of 16" o={pp(A, 'multiple3')} />
        <Tag x={P ? 270 : X(228) + 10} y={P ? tg[1] : tg[1]} text="228" tone="no" o={pp(A, 'isnt3')} />
        <Tag x={P ? 40 : 80} y={tg[2]} anchor="start" tone="no" text="overlaps the link" o={pp(A, 'overlaps3')} />
      </g>,
    )
  }
  // b7: "228 ✕"
  if (twin.on) els.push(<Tag key="228b" x={P ? 270 : X(228) + 10} y={P ? 426 : 420} text="228" tone="no" o={pp(A, 'isnt7') * out(A, 'thirtytwo8')} />)
  // answer rows
  if (b === 4 || b === 5) {
    els.push(<AnswerRows key="ans" P={P} o={W} rows={[
      { label: P ? 'Imaging' : 'Imaging room', value: '172.16.40.240/28', p: pp(A, 'twentyeight4', 0.8), o: pp(A, 'twentyeight4', 0.3) },
      { label: 'Usable', value: '.241–.254', p: pp(A, 'usable4', 0.8), o: pp(A, 'usable4', 0.3) },
    ]} />)
  }
  if (b === 8) {
    els.push(<AnswerRows key="ans2" P={P} rows={[
      { label: 'Switches', value: '172.16.40.232/29', p: pp(A, 'thirtytwo8', 0.8), o: pp(A, 'thirtytwo8', 0.3), hi: bp(A, 'keep8', 1.6) },
      { label: 'Usable', value: `${typ('.233–', pp(A, 'usable8', 0.5))}${typ('.238', pp(A, 'thirtyeight8', 0.4))}`, o: pp(A, 'usable8', 0.3) },
    ]} />)
    els.push(<Pill key="mgmt" x={P ? 270 : 480} y={P ? 600 : 500} text={P ? '→ Lab 29: management network' : '→ Lab 29 (chapter 2.2): management network'} s={19} c={PRI} o={pp(A, 'management8')} />)
    els.push(<DotGlow key="dg" P={P} all k={bp(A, 'block8', 1.6)} />)
  }
  // «speed»: the mode tag pulses (desktop) / the top chip (phone)
  els.push(<g key="spd">{P ? glow(16, 24, 132, 30, bp(A, 'speed0'), 9) : glow(784, 84, 116, 30, bp(A, 'speed0'), 9)}</g>)
  // «Lab»: the Lab 21 pill (desktop; the phone shows it as the top chip)
  if (!P) els.push(<Pill key="lab21" x={480} y={262} text="Lab 21 · Carve the Block" s={19} c={PRI} o={pp(A, 'lab0') * out(A, 'vlsm0')} />)
  // «placed»: "from part 2" under the card's mode tag (desktop)
  if (!P) els.push(<Txt key="rec" x={842} y={140} s={19} w={700} fill={SEC} o={pp(A, 'placed0') * (twin.on ? 0 : 1)}>from part 2</Txt>)
  return <g data-obj="p10 stage">{els}</g>
}
// the candidate block: b2 a /28 at .228 (?), b3 ✕ then snaps back to .224 (overlap with the link), b4 slides to .240 ✓;
// b8 the /29 at .232 ✓
function candidateOf(A, W) {
  const b = A.b
  if (b === 2) return { from: 228, start: 228, size: 16, p: 1, o: pp(A, 'twentyeight2'), ok: null }
  if (b === 3) return { from: 224, start: 228, size: 16, p: pp(A, 'really3', 0.5), o: 1, ok: on(A, 'cant3') ? false : null, overlap: on(A, 'overlaps3') ? [224, 228] : null }
  if (b === 4) {
    const fp = pp(A, 'forty4', 0.6)
    return { from: 240, start: 224, size: 16, p: fp, o: 1, ok: fp > 0.98 ? true : on(A, 'taken4') && !on(A, 'forty4') ? false : null }
  }
  if (b === 5) return { from: 240, start: 240, size: 16, p: 1, o: W, ok: true }
  if (b === 8) return { from: 232, start: 228, size: 8, p: pp(A, 'thirtytwo8', 0.4), o: pp(A, 'thirtytwo8', 0.2), ok: true }
  return null
}
P10.frame = (A, P) => ({
  card: (() => {
    const c = cardOf(A, P, P10_CARD, P10_TWIN, 'turn5')
    // before «twelve» the card names the space being filled
    if (!on(A, 'twelve0')) { const l = parts(A, [['New building: 172.16.40.0/24', 'building0', 1.2]]); c.lines = [l]; c.pLines = [l] }
    return c
  })(),
  ...(P && on(A, 'lab0') && !on(A, 'lab0', 3) ? { chip: '10 · Lab 21' } : {}),
  deck: { current: 9, done: on(A, 'block8') ? 10 : 9 },
  captions: P ? {} : {
    h: on(A, 'turn5') ? (on(A, 'three7') ? { text: `${pow(2, 3)} − 2 = 6 ≥ 5`, p: pp(A, 'three7', 0.8) } : undefined) : on(A, 'fourteen1') ? { text: `${pow(2, 4)} − 2 = 14 ≥ 13`, p: pp(A, 'fourteen1', 0.8), o: out(A, 'turn5') } : undefined,
  },
  nums: chips(A, {
    h: [{ cue: 'h1', state: 'lit' }, { cue: 'four1', value: '= 4' }, { cue: 'turn5', state: 'q' }, { cue: 'three7', value: '= 3' }],
    b: [{ cue: 'h1', state: 'off' }, { cue: 'turn5', state: 'q' }, { cue: 'three7', state: 'off' }],
    block: [{ cue: 'sixteen1', value: '= 16' }, { cue: 'turn5', state: 'q' }, { cue: 'eight7', value: '= 8' }],
  }),
})
registerWorkoutStage(10, P10)

// =====================================================================================================================
// quick-ref (quickref): the top lane (chip, DeckDots all ✓) over one picture at a time: the ranges table (b0–b2) → the
// five steps (b3) → the look-alikes (b4–b5). Desktop table header y 104, rows from 136, 30 apart (range mono 20 at x 80,
// meaning 20 / 700 at x 520); phone nine two-line rows from y 104, 56 apart.
// =====================================================================================================================
const QR_ROWS = [
  { r: [['10.0.0.0/8', 'eight1']], m: [['RFC1918 private', 'private1']] },
  { r: [['172.16.0.0/12', 'twelve1'], [' (172.16 – 172.31)', 'thirtyone1']], m: [['RFC1918 private', 'private1']] },
  { r: [['192.168.0.0/16', 'r3']], m: [['RFC1918 private', 'private1']] },
  { r: [['169.254.0.0/16', 'apipa1']], m: [['APIPA', 'apipa1'], [' (DHCP failed)', 'failed1']] },
  { r: [['127.0.0.0/8', 'loopback1']], m: [['loopback (127.0.0.1 = localhost)', 'loopback1', 1]] },
  { r: [['224.0.0.0 – 239.255.255.255', 'twentyfour2', 1]], m: [['class D multicast', 'multicast2']] },
  { r: [['240.0.0.0 – 255.255.255.255', 'forty2', 1]], m: [['class E experimental', 'experimental2']] },
  { r: [['255.255.255.255', 'limited2', 0.8]], m: [['limited broadcast', 'limited2', 1]] },
  { r: [['100.64.0.0/10', 'sixtyfour2']], m: [['carrier-grade NAT', 'sixtyfour2', 1]] },
  { r: [['192.0.2 · 198.51.100 · 203.0.113 /24', 'three2', 1.2]], m: [['documentation', 'documentation2'], [' (examples)', 'examples2']] },
]
const QR_STEPS = [
  { text: 'Write the mask (prefix → dotted)', ph: ['Write the mask', '(prefix → dotted)'], cue: 'mask3' },
  { text: 'Interesting octet → block size', ph: ['Interesting octet', '→ block size'], cue: 'interesting3' },
  { text: 'Count in blocks → network', ph: ['Count in blocks', '→ network'], cue: 'count3' },
  { text: 'Next block − 1 → broadcast', ph: ['Next block − 1', '→ broadcast'], cue: 'broadcast3' },
]
const QR_PAIRS = [
  { a: 'APIPA ≠ RFC1918', ca: 'apipa4', sub: 'a failure vs a deliberate choice', cs: 'failure4' },
  { a: '127.x ≠ a loopback interface', ca: 'loopback4', sub: '127.x = the device itself', cs: 'interface4' },
  { a: '172.32 and up: public', ca: 'public4', sub: 'private is 172.16 – 172.31 only', cs: 'public4', ds: 0.6 },
  { a: 'class ≠ prefix', ca: 'class4', sub: 'class = default mask only', cs: 'default4' },
  { a: 'subnetting vs summarizing', ca: 'longer5', sub: [['longer: split', 'longer5'], [' · shorter: combine', 'shorter5']] },
  { a: 'CIDR vs VLSM', ca: 'cidr5', sub: [['any prefix length', 'cidr5'], [' · mixed in a block', 'vlsm5']] },
  { a: 'network vs broadcast', ca: 'network5', sub: [['all 0s / all 1s', 'off5'], [' · never on a device', 'device5']] },
]
// quickref b3: card 2 replayed beside the steps, one piece per step (desktop right half; phone a one-line box under the list)
function QRMini({ A, P }) {
  const o = pp(A, 'method3', 0.5)
  if (o <= 0.001) return null
  if (P) {
    const vals = [['255.255.248.0', 'mask3'], ['248 → block = 8', 'interesting3'], ['37 is in 32 – 39', 'count3'], ['broadcast .39.255', 'broadcast3'], ['usable .32.1 – .39.254', 'usable3']]
    return (
      <g opacity={o}>
        <rect x={24} y={540} width={492} height={94} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="1.6" />
        <Txt x={40} y={570} s={19} w={700} anchor="start" fill={SEC}>card 2 · 10.20.37.5/21</Txt>
        {vals.map(([t, cue], i) => {
          const k = pp(A, cue, 0.4) * (i < vals.length - 1 ? out(A, vals[i + 1][1], 0.3) : 1)
          return k > 0.001 && <Txt key={i} x={40} y={612} s={20} w={800} mono anchor="start" o={k}>{typ(t, pp(A, cue, 0.6))}</Txt>
        })}
      </g>
    )
  }
  const x0 = 560, octs = ['255', '255', '248', '0']
  const lx = v => 590 + (v - 32) * 32.5
  return (
    <g opacity={o}>
      <Txt x={x0} y={196} s={19} w={700} anchor="start" fill={SEC}>card 2 · 10.20.37.5/21</Txt>
      <g opacity={pp(A, 'mask3', 0.4)}>
        {octs.map((v, i) => (
          <g key={i}>
            <rect x={x0 + i * 82} y={216} width={70} height={42} rx="8" fill="var(--surface)" stroke={i === 2 && on(A, 'interesting3') ? WARN : SEC} strokeWidth={i === 2 && on(A, 'interesting3') ? 3 : 1.8} />
            <Txt x={x0 + i * 82 + 35} y={244} s={20} w={800} mono>{v}</Txt>
          </g>
        ))}
      </g>
      <Txt x={x0 + 2 * 82 + 35} y={290} s={19} w={800} o={pp(A, 'interesting3', 0.4)}>block = 8</Txt>
      <g opacity={pp(A, 'count3', 0.4)}>
        <line x1={lx(32)} y1={360} x2={lx(40)} y2={360} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
        {[32, 40].map(v => <g key={v}><line x1={lx(v)} y1={350} x2={lx(v)} y2={370} stroke={SEC} strokeWidth="2.4" /><Txt x={lx(v)} y={392} s={19} w={700} mono>{v}</Txt></g>)}
        <line x1={lx(37)} y1={338} x2={lx(37)} y2={358} stroke={PRI} strokeWidth="2.4" opacity={pp(A, 'count3', 0.4, 0.4)} />
        <circle cx={lx(37)} cy={360} r="5" fill={PRI} opacity={pp(A, 'count3', 0.4, 0.4)} />
        <Txt x={lx(37)} y={330} s={19} w={800} mono o={pp(A, 'count3', 0.4, 0.4)}>37</Txt>
      </g>
      <Txt x={x0} y={430} s={20} w={800} mono anchor="start" o={pp(A, 'broadcast3', 0.3)}>{typ('broadcast .39.255', pp(A, 'broadcast3', 0.6))}</Txt>
      <Txt x={x0} y={462} s={20} w={800} mono anchor="start" o={pp(A, 'usable3', 0.3)}>{typ('usable .32.1 – .39.254', pp(A, 'usable3', 0.8))}</Txt>
    </g>
  )
}
function QuickRef({ A, P }) {
  const tabK = out(A, 'second3', 0.5)
  const stepK = pp(A, 'second3', 0.5) * out(A, 'third4', 0.5)
  const lkK = pp(A, 'third4', 0.5)
  const chip = P
    ? `${on(A, 'thirteen0') ? typ('Page 13', pp(A, 'thirteen0', 0.6)) : 'Quick reference'}${on(A, 'cold0') ? typ(' · know these cold', pp(A, 'cold0', 0.6)) : ''}`
    : `Quick reference${typ(' · page 13', pp(A, 'thirteen0', 0.6))}`
  const els = []
  // the table frame (set); the header and the row slots on «thirteen»
  if (tabK > 0.001) {
    const slide = -60 * (1 - tabK)
    const DOC = QR_ROWS.length - 1
    const rows = QR_ROWS.map((row, i) => {
      const r = parts(A, row.r), m = parts(A, row.m)
      const lab = i === DOC ? bp(A, 'labs2', 1.8) : 0
      // every row is a dashed slot from «thirteen» until its range types in
      const slotO = pp(A, 'thirteen0', 0.4, 0.4 + i * 0.05) * 0.8
      if (!P) {
        const y = 136 + i * 30
        return (
          <g key={i}>
            {i === DOC
              ? <g>
                {lab > 0.001 && glow(80 - 5, y + 26 - 20, 9 * 12 + 10, 28, lab, 6)}
                <Txt x={80} y={y} s={20} w={700} mono anchor="start">{typ('192.0.2.0/24 · 198.51.100.0/24', pp(A, 'three2', 1.2))}</Txt>
                <Txt x={80} y={y + 26} s={20} w={700} mono anchor="start">{typ('203.0.113.0/24', pp(A, 'three2', 0.8, 1.0))}</Txt>
                {!on(A, 'three2') && <rect x={80} y={y - 18} width={180} height={22} rx="5" fill="none" stroke={SEC} strokeWidth="1.4" strokeDasharray="5 4" opacity={slotO} />}
              </g>
              : r ? <Txt x={80} y={y} s={20} w={700} mono anchor="start">{r}</Txt> : <rect x={80} y={y - 18} width={180} height={22} rx="5" fill="none" stroke={SEC} strokeWidth="1.4" strokeDasharray="5 4" opacity={slotO} />}
            {m && <Txt x={540} y={y} s={20} w={700} anchor="start">{m}</Txt>}
          </g>
        )
      }
      const y = 124 + i * 50
      // phone: the documentation row = two range lines (white) and its meaning (grey)
      const l1 = i === DOC ? typ('192.0.2.0/24 · 198.51.100.0/24', pp(A, 'three2', 1.2)) : r
      const l1b = i === DOC ? typ('203.0.113.0/24', pp(A, 'three2', 0.8, 1.0)) : ''
      return (
        <g key={i}>
          {lab > 0.001 && glow(34, y + 24 - 19, 9 * 11.4 + 12, 26, lab, 6)}
          {l1 ? <Txt x={40} y={y} s={19} w={700} mono anchor="start">{l1}</Txt> : <rect x={40} y={y - 17} width={160} height={21} rx="5" fill="none" stroke={SEC} strokeWidth="1.4" strokeDasharray="5 4" opacity={slotO} />}
          {l1b && <Txt x={40} y={y + 24} s={19} w={700} mono anchor="start">{l1b}</Txt>}
          {m && <Txt x={40} y={y + (i === DOC ? 48 : 24)} s={19} w={700} anchor="start" fill={SEC}>{m}</Txt>}
        </g>
      )
    })
    const hO = pp(A, 'thirteen0', 0.5)
    els.push(
      <g key="tab" opacity={tabK} transform={`translate(${slide} 0)`}>
        <rect x={P ? 24 : 60} y={P ? 70 : 78} width={P ? 492 : 840} height={P ? 564 : 368} rx="12" fill="none" stroke={SEC} strokeWidth="1.6" opacity="0.6" />
        {!P && <g opacity={hO}><Txt x={80} y={104} s={20} w={800} anchor="start" fill={SEC}>Range</Txt><Txt x={540} y={104} s={20} w={800} anchor="start" fill={SEC}>What it is</Txt></g>}
        {P && <Txt x={40} y={96} s={19} w={800} anchor="start" fill={SEC} o={hO}>Range · what it is</Txt>}
        {rows}
      </g>,
    )
  }
  // the five steps
  if (stepK > 0.001) {
    const steps = QR_STEPS.map(s => ({ text: s.text, ph: s.ph, pn: pp(A, 'five3', 0.3), p: pp(A, s.cue, 0.8) }))
    const s5 = `Usable = between${typ(` · hosts = ${pow(2, 'h')} − 2`, pp(A, 'hosts3', 0.6))}`
    const s5p = ['Usable = between', typ(`hosts = ${pow(2, 'h')} − 2`, pp(A, 'hosts3', 0.6))].filter(Boolean)
    steps.push({ text: s5, ph: s5p, pn: pp(A, 'five3', 0.3, 0.3), p: pp(A, 'usable3', 0.6) })
    steps.forEach((s, i) => { s.pn = pp(A, 'five3', 0.3, i * 0.12) })
    els.push(<g key="steps" opacity={stepK} transform={`translate(${60 * (1 - pp(A, 'second3', 0.5))} 0)`}><StepList P={P} pitch={P ? 84 : undefined} title="Any subnet question" titleO={pp(A, 'method3')} steps={steps} /><QRMini A={A} P={P} /></g>)
  }
  // the look-alikes
  if (lkK > 0.001) {
    const pairs = QR_PAIRS.map(q => ({
      a: q.a,
      pa: pp(A, q.ca, 0.6),
      pb: 0,
      sub: Array.isArray(q.sub) ? parts(A, q.sub) : q.sub,
      ps: Array.isArray(q.sub) ? 1 : pp(A, q.cs, 0.8, q.ds || 0),
    }))
    const page2 = pp(A, 'longer5', 0.5)
    // «subnetting» / «summarizing»: the words glow on card 5's title
    const c5 = P ? { x: 40, y: 134 } : { x: 76, y: 287 }
    const cw = P ? 19 * 0.56 : 20 * 0.56
    const w1 = bp(A, 'subnetting5', 1.4), w2 = bp(A, 'summarizing5', 1.4)
    els.push(
      <g key="lk" opacity={lkK}>
        {P
          ? <g>
            <LookAlikes P heading="Look-alikes" pairs={pairs} page={[0, 4]} o={1 - page2} />
            <LookAlikes P heading="Look-alikes" pairs={pairs} page={[4, 7]} o={page2} />
          </g>
          : <LookAlikes P={false} heading="Look-alikes" pairs={pairs} />}
        {/* «thirty-one»: card 7's exception, on its title line at the card's right end */}
        {(() => {
          const k = pp(A, 'thirtyone5', 0.5)
          if (k <= 0.001) return null
          const tx = P ? 500 : 464, ty = P ? 390 : 363
          return <Tag x={tx} y={ty} anchor="end" tone="amber" text="(except /31)" o={k * (P ? page2 : 1)} p={pp(A, 'thirtyone5', 0.8)} />
        })()}
        {glow(c5.x - 4, c5.y - 20, 10 * cw + 8, 26, w1, 6)}
        {glow(c5.x + 14 * cw - 10, c5.y - 20, 11 * cw + 14, 26, w2, 6)}
      </g>,
    )
  }
  return (
    <g data-obj="quick ref">
      <WorkoutFrame P={P} chip={chip} deck={{ current: 10, done: 10 }} numsO={0} />
      {!P && <Pill x={40 + tw('Quick reference · page 13', 20) + 18} y={48} text="know these cold" s={19} c={PRI} anchor="start" o={pp(A, 'cold0')} />}
      <DotGlow P={P} all k={bp(A, 'done0', 1.6)} />
      {els}
    </g>
  )
}

// =====================================================================================================================
// workout-final (final): card two again under thirty seconds, then the DeckGrid. Stopwatch end-anchored at desktop
// (920, 48) / phone (516, 46) from b0 to b2; from b3 «exam» the "h · b · block" pill takes its place. NumberLine at.y 340
// desktop / 350 phone (window 24–48, block 8). Answer rows desktop Network / Broadcast in column 1, First / Last usable in
// column 2; phone Network 430 / First 468 / Last 506 / Broadcast 544.
// DeckGrid: desktop 5 × 2, cards 160 × 110, gap 16, x 48–912, y 250–486; phone 2 × 5, cards 236 × 64, gap 8,
// x 30–510, y 262–614.
// =====================================================================================================================
const DECK = [
  ['N hosts', ['h']], ['3rd octet', ['h', 'block']], ['2nd octet', ['block']], ['dotted mask', ['block']], ['usable?', ['block']],
  ['count subnets', ['b', 'h']], ['both', ['b', 'h']], ['class', ['b', 'h']], ['summary', ['b', 'block']], ['leftover', ['h', 'block']],
]
// when each card's badges light (b2's cues): [card index, badge, cue]
const LIGHTS = [
  [0, 'h', 'sizing2'],
  [5, 'b', 'counting2'], [6, 'b', 'counting2'], [7, 'b', 'counting2'],
  [5, 'h', 'hosts2'], [6, 'h', 'hosts2'], [7, 'h', 'hosts2'], [1, 'h', 'hosts2'],
  [1, 'block', 'finding2'], [2, 'block', 'finding2'], [3, 'block', 'finding2'], [4, 'block', 'finding2'],
  [9, 'h', 'placing2'], [9, 'block', 'placing2'],
  [8, 'b', 'summarizing2'], [8, 'block', 'summarizing2'],
]
export function deckGridGeo(P) {
  return Array.from({ length: 10 }, (_, i) => (P
    ? { x: 30 + (i % 2) * 244, y: 270 + Math.floor(i / 2) * 72, w: 236, h: 64 }
    : { x: 48 + (i % 5) * 176, y: 250 + Math.floor(i / 5) * 126, w: 160, h: 110 }))
}
// DeckGrid({ P, o, p (fan-in 0..1), lit: [[card][badge] 0..1], pulse, swap (0..1 bump: pairs trade places and back) })
export function DeckGrid({ P, o = 1, p = 1, lit = [], lift = [], pulse = 0, swap = 0, dy = 0 }) {
  if (o <= 0.001) return null
  const G = deckGridGeo(P)
  const mate = i => (i % 2 === 0 ? i + 1 : i - 1)
  const keys = ['h', 'b', 'block']
  return (
    <g opacity={o} data-obj="deck grid">
      {G.map((c, i) => {
        const k = clamp(p * 1.6 - i * 0.06)
        if (k <= 0.001) return null
        const m = G[mate(i)]
        const cx0 = P ? 270 - c.w / 2 : 480 - c.w / 2, cy0 = P ? 330 : 300
        // lift (0..1): the card being named rises 6 units and gets a --text-primary outline
        const lf = clamp(lift[i] || 0)
        const x = mix(cx0, mix(c.x, m.x, swap), k), y = mix(cy0, mix(c.y, m.y, swap), k) - 6 * lf + dy
        const [name, used] = DECK[i]
        return (
          <g key={i} opacity={clamp(k * 2)}>
            <rect x={x} y={y} width={c.w} height={c.h} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            {lf > 0.001 && <rect x={x - 4} y={y - 4} width={c.w + 8} height={c.h + 8} rx="13" fill="none" stroke={PRI} strokeWidth="2.6" opacity={lf} />}
            <Txt x={x + 14} y={y + (P ? 27 : 32)} s={P ? 21 : 24} w={900} anchor="start">{i + 1}</Txt>
            <Txt x={x + (P ? 48 : 14)} y={y + (P ? 26 : 62)} s={19} w={700} anchor="start">{name}</Txt>
            {keys.map((kk, j) => {
              const bw = P ? 48 : 44, bh = P ? 24 : 26, gap = P ? 8 : 6
              const bx = x + (P ? 48 : 12) + j * (bw + gap), by = y + (P ? 34 : 74)
              const L = (lit[i] && lit[i][kk]) || 0
              const gk = used.includes(kk) ? clamp(L) * pulse : 0
              return (
                <g key={kk}>
                  {glow(bx - 4, by - 4, bw + 8, bh + 8, gk, 9)}
                  <rect x={bx} y={by} width={bw} height={bh} rx="7" fill={PRI} fillOpacity={clamp(L) * (used.includes(kk) ? 1 : 0)} stroke={SEC} strokeWidth="1.6" opacity={used.includes(kk) ? mix(0.7, 1, clamp(L)) : 0.7} />
                  <Txt x={bx + bw / 2} y={by + bh - 6} s={19} w={800} fill={used.includes(kk) && L > 0.5 ? 'var(--surface)' : SEC}>{kk === 'block' ? 'blk' : kk}</Txt>
                </g>
              )
            })}
          </g>
        )
      })}
    </g>
  )
}
// the recorded b0 time left after «Watch» (6.82 → 8.52 s) and b1's length: the stopwatch counts across beats
const SW_B0_REST = 1.7, SW_B1 = 19.73
function WorkoutFinal({ A, P }) {
  const b = A.b
  // stopwatch
  let secs = 0
  if (b === 0) secs = Math.max(0, A.since('watch0'))
  else if (b === 1) secs = SW_B0_REST + A.t
  else secs = SW_B0_REST + SW_B1
  if (!Number.isFinite(secs)) secs = 0
  const swO = pp(A, 'watch0', 0.4) * out(A, 'exam3', 0.4)
  const stopped = on(A, 'under2')
  const sw = `⏱ 0:${String(Math.min(59, Math.floor(secs))).padStart(2, '0')}${stopped ? typ(' ✓ under 30 s', pp(A, 'under2', 0.6)) : ''}`
  const dotsO = out(A, 'watch0', 0.4) * (b >= 3 ? 0 : 1)
  // the card
  const flip = pp(A, 'back0', 0.5)
  const l1 = parts(A, [['10.20.37.5/21', 'ten0', 1.6]])
  const l2 = on(A, 'fortyeight1') ? typ('mask 255.255.248.0', pp(A, 'fortyeight1', 0.8)) : typ('8 + 8 + 5', pp(A, 'twentyone1', 0.6))
  const card = { lines: [{ t: l1, mono: true }, { t: l2, mono: true }], pLines: [{ t: l1, mono: true }, { t: l2, mono: true }], mode: 'worked', flip: flip < 1 ? flip : undefined, prev: { lines: [], pLines: [] } }
  // three numbers
  const nums = chips(A, {
    // card two needs no b; from «deck» the chips read as the grid's legend (what each badge stands for)
    h: [{ cue: 'eleven1', value: P ? '11 · 2,046' : '= 11 · 2,046' }, { cue: 'three2', state: 'lit' }, { cue: 'deck2', value: 'host bits' }, { cue: 'h3', state: 'lit' }],
    b: [{ cue: 'twentyone1', state: 'off' }, { cue: 'three2', state: 'lit' }, { cue: 'deck2', value: 'net bits' }, { cue: 'b3', state: 'lit' }],
    block: [{ cue: 'block1', value: '= 8' }, { cue: 'three2', state: 'lit' }, { cue: 'deck2', value: 'block size' }, { cue: 'block3', state: 'lit' }],
  })
  const examK = pp(A, 'exam3', 0.7)
  const numsO = 1 - examK
  // work area: number line + answers (b0–b2), then the deck grid
  const deckK = pp(A, 'deck2', 0.8)
  const workO = 1 - pp(A, 'deck2', 0.4)
  const L = P ? { x0: 44, x1: 496, y: 350 } : { x0: 80, x1: 880, y: 340 }
  const lineO = pp(A, 'third1', 0.5)
  const rowsBase = [
    { label: 'Network', value: '10.20.32.0', p: pp(A, 'network1', 0.6) },
    { label: 'Broadcast', value: '10.20.39.255', p: pp(A, 'broadcast1', 0.6) },
    { label: P ? 'First' : 'First usable', value: '10.20.32.1', p: pp(A, 'inside1', 0.6) },
    { label: P ? 'Last' : 'Last usable', value: '10.20.39.254', p: pp(A, 'inside1', 0.6) },
  ]
  const pY = [430, 544, 468, 506]
  const rows = rowsBase.map((r, i) => ({ ...r, y: P ? pY[i] : undefined, o: pp(A, 'twentyone0', 0.4) }))
  const valX = (r, i) => (P ? 186 : (i < 2 ? 80 : 520) + 150)
  const valY = (r, i) => (P ? pY[i] : [430, 470][i % 2])
  // lit badges
  const lit = Array.from({ length: 10 }, () => ({}))
  LIGHTS.forEach(([i, k, cue]) => { lit[i][k] = Math.max(lit[i][k] || 0, pp(A, cue, 0.4)) })
  // the cards named on each cue lift for 1.4 s (one group at a time)
  const lift = Array(10).fill(0)
  LIGHTS.forEach(([i, , cue]) => { lift[i] = Math.max(lift[i], bp(A, cue, 1.4)) })
  const pulse = bp(A, 'every3', 1.2)
  const swap = A.reduced ? 0 : bump(A.since('doing4'), 1.4)
  // the "h · b · block" pill: from the three chips' centre to the top lane's right end
  const pillTxt = 'h · b · block'
  const pw = tw(pillTxt, 19) + 28
  const endX = P ? 516 : 920, endY = P ? 46 : 48
  const fromX = (P ? 270 : 480) + pw / 2, fromY = P ? 228 : 206
  const pk = clamp(examK)
  const pillX = mix(fromX, endX, pk), pillY = mix(fromY, endY, pk)
  const pillPulse = 1 + 0.12 * bp(A, 'fast4', 0.9)
  // top-lane chip: "Card 2, again" → the page chips in b4
  const chip = b < 4 || !on(A, 'eleven4')
    ? (on(A, 'deck2') ? 'The whole deck' : 'Card 2, again')
    : on(A, 'calculator4')
      ? `${P ? 'page 4: calculator' : 'page 4: subnet calculator'}${!P ? typ(' · checks answers', pp(A, 'answers4', 0.6)) : ''}`
      : P ? 'page 11: on paper' : 'page 11: every card on paper'
  const chipP = b === 2 ? pp(A, 'deck2', 0.6) || 1 : b < 4 || !on(A, 'eleven4') ? 1 : on(A, 'calculator4') ? pp(A, 'calculator4', 0.6) : pp(A, 'eleven4', 0.6)
  return (
    <g data-obj="workout final">
      <WorkoutFrame P={P} chip={chip} chipP={chipP} card={card} nums={nums} numsO={numsO}>
        <g opacity={workO}>
          {lineO > 0.001 && <NumberLine P={P} at={L} window={[24, 48]} block={8} ticks={lineO} o={lineO} octetLabel="3rd octet" octetAt="end-lane"
            band={on(A, 'thirtyseven1') ? [32, 40] : null} bandO={pp(A, 'thirtyseven1', 0.4)}
            markers={[{ v: 37, label: '37', o: pp(A, 'thirtyseven1', 0.3), drop: pp(A, 'thirtyseven1', 0.4) }]} />}
          {rows.map((r, i) => r.o > 0.001 && r.p < 0.999 && <rect key={i} x={valX(r, i) - 6} y={valY(r, i) - 21} width={P ? 172 : 176} height={30} rx="6" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" opacity={r.o * (1 - r.p)} />)}
          <AnswerRows P={P} rows={rows} />
        </g>
        <DeckGrid P={P} o={deckK} p={deckK} lit={lit} lift={lift} pulse={pulse} swap={swap} dy={-(P ? 18 : 26) * examK} />
      </WorkoutFrame>
      <g opacity={dotsO}><DeckDots P={P} current={10} done={10} /></g>
      {swO > 0.001 && <Pill x={endX} y={endY} text={sw} s={19} c={stopped ? 'var(--success)' : PRI} anchor="end" o={swO} />}
      {examK > 0.001 && <g transform={`translate(${pillX} ${pillY}) scale(${pillPulse}) translate(${-pillX} ${-pillY})`}><Pill x={pillX} y={pillY} text={pillTxt} s={19} c={PRI} anchor="end" o={clamp(examK * 1.5)} /></g>}
      {P
        ? <Txt x={270} y={638} s={19} w={800} o={pp(A, 'hand4')}>✎ by hand first</Txt>
        : <Pill x={480} y={492} text="✎ by hand first" s={19} c={PRI} o={pp(A, 'hand4')} />}
    </g>
  )
}

registerAnims({
  'quick-ref': QuickRef,
  'workout-final': WorkoutFinal,
})
