'use client'
// Chapter 1.7 Part 3 ("Subnetting workout") workout pieces, used by every Part 3 pattern scene. Source of truth:
// docs/video-plans/network-plus-1-7c.md (APPROVED v3), "Drawings" + "Work-area lanes". The pattern stages live in
// np-1-7e.js (p1–p3), np-1-7f.js (p4–p7) and np-1-7g.js (p8–p10) and register themselves with registerWorkoutStage(n, C).
// - WorkoutFrame: top lane (pattern chip, DeckDots or "n / 10", an optional pill), ProblemCard (with the twin flip and the
//   WORKED / YOUR TURN mode tag), ThreeNums (h · b · block chips)
// - Countdown: the pause-and-try ring with 3 · 2 · 1
// - AnswerRows: the card's answers on np-1-5 RowTable, on the AnswerRows lanes
// - `workout-card`: the one scene component every pattern scene names; it draws the frame, runs the twin reset and the
//   countdown, and hands the work area to the pattern's registered stage drawer
// - WORK (the work-area lanes) and numTimeline (h / b / block chip states from a cue timeline)
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { RowTable } from '@/components/guide/lessonAnims/np-1-5'
import { Mark, tw, typ, WARN } from '@/components/guide/lessonAnims/np-1-7'

const { Txt, Pill, clamp, mix, bump } = KIT
const dflt = (v, d = 1) => (v == null ? d : v)
const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)'

// The work-area lanes (one layout for the three builders). Desktop work area x 40–920, y 248–512; phone x 24–516,
// y 266–640. `y` of a line or bar = its at.y (the strip's bottom edge).
export const WORK = {
  d: { x0: 40, x1: 920, y0: 248, y1: 512, split: [80, 272], line: { x0: 80, x1: 880, y: 340, thick: 40 }, endTagY: 400, octetX: 80, answers: { x: 80, x2: 520, ys: [430, 470], y5: 506 }, captionY: 250 },
  p: { x0: 24, x1: 516, y0: 266, y1: 640, split: [40, 286], line: { x0: 44, x1: 496, y: 350, thick: 38 }, endTagY: 404, octetX: 24, answers: { x: 40, ys: [430, 468, 506, 544, 582] }, captionY: 286 },
}
export const workLane = P => (P ? WORK.p : WORK.d)

// ---------------------------------------------------------------------------------------------------------------------
// DeckDots: ten card glyphs (desktop, end-anchored at x 920); phone: "n / 10" end-anchored at (516, 46).
export function DeckDots({ P, current = 0, done = 0, o = 1 }) {
  if (o <= 0.001) return null
  if (P) return <Txt x={516} y={46} s={19} w={700} anchor="end" fill={SEC} o={o}>{`${Math.min(10, current + 1)} / 10`}</Txt>
  const w = 18, h = 24, gap = 8, x1 = 920
  const x0 = x1 - 10 * w - 9 * gap
  return (
    <g opacity={o} data-obj="deck dots">
      {Array.from({ length: 10 }, (_, i) => {
        const x = x0 + i * (w + gap), y = 36
        const isDone = i < done, isCur = i === current
        return (
          <g key={i}>
            {isCur && <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} rx="5" fill="none" stroke={PRI} strokeWidth="2" />}
            <rect x={x} y={y} width={w} height={h} rx="3" fill={isDone || isCur ? PRI : 'none'} fillOpacity={isDone ? 0.75 : isCur ? 0.95 : undefined} stroke={SEC} strokeWidth="1.6" />
            {isDone && <path d={`M ${x + 4} ${y + 12} L ${x + 8} ${y + 17} L ${x + 14} ${y + 7}`} fill="none" stroke="var(--surface)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        )
      })}
    </g>
  )
}

// ProblemCard({ P, lines, mode: 'worked' | 'twin', flip, prev: { lines, mode }, linesP = [] }) — desktop x 40–920,
// y 76–156: lines start-anchored at x 64, y 106 / 138, 22 units (a line may be { t, mono, p }); the mode tag centred at
// (842, 106): "WORKED" (--text-secondary) or "YOUR TURN" (--text-primary on a 30% --warning pill). Phone x 24–516,
// y 74–184: lines at y 104 / 134 / 164, 21 units, start x 40; no mode tag (the top chip carries it). flip 0..1 flips the
// card (scaleY 1 → 0 → 1 about its centre line): `prev` shows for the first half, the new lines for the second.
export function ProblemCard({ P, lines = [], pLines, mode = 'worked', flip, prev, linesP = [], o = 1 }) {
  if (o <= 0.001) return null
  const C = P ? { x0: 24, y0: 74, x1: 516, y1: 184, lx: 40, ys: [104, 134, 164], s: 21 } : { x0: 40, y0: 76, x1: 920, y1: 156, lx: 64, ys: [106, 138], s: 22 }
  const f = flip == null ? 1 : clamp(flip)
  const first = flip != null && f < 0.5 && prev
  const L = first ? (P && prev.pLines ? prev.pLines : prev.lines || []) : P && pLines ? pLines : lines
  const M = first ? prev.mode || 'worked' : mode
  const sy = flip == null ? 1 : Math.max(0.03, Math.abs(1 - 2 * f))
  const cy = (C.y0 + C.y1) / 2
  return (
    <g opacity={o} transform={`translate(0 ${cy}) scale(1 ${sy}) translate(0 ${-cy})`} data-obj="problem card">
      <rect x={C.x0} y={C.y0} width={C.x1 - C.x0} height={C.y1 - C.y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {L.map((l, i) => {
        const ln = typeof l === 'string' ? { t: l } : l || {}
        if (C.ys[i] == null || !ln.t) return null
        return <Txt key={i} x={C.lx} y={C.ys[i]} s={C.s} w={ln.w ?? 700} mono={ln.mono} anchor="start" fill={ln.c || PRI}>{typ(ln.t, dflt(first ? 1 : (linesP[i] ?? ln.p)))}</Txt>
      })}
      {!P && (M === 'twin'
        ? <g><rect x={780} y={106 - 22} width={123} height={31} rx="15" fill={WARN} opacity="0.3" /><Txt x={842} y={106} s={19} w={800}>YOUR TURN</Txt></g>
        : <Txt x={842} y={106} s={19} w={800} fill={SEC}>WORKED</Txt>)}
    </g>
  )
}

// ThreeNums({ P, nums: { h, b, block }, captions }) — three chips. Each num = { state: 'empty' | 'q' | 'val' | 'lit' | 'off',
// value, p (typing 0..1), lit (0..1 glow), o }. Desktop y 170–232, chips x 40 / 340 / 640 (280 × 62): letter at x + 22
// (26 / 800), value start-anchored at x + 112 (mono 21 / 700). Phone y 196–252, chips x 24 / 194 / 364 (152 × 56): the
// letter at (x + 12, y + 21) 19 / 800 --text-secondary, the value at (x + 12, y + 46) mono 21 (≤ 10 characters).
// 'off' = "not needed" (--text-secondary, dashed border). A value given with state 'lit' also glows.
// captions { h | b | block: { text, p, o } } = a formula under the chip (desktop 19 / 700 at y 250 from x + 16; phone the
// split-chip lane (40, 286)).
export const NUM_KEYS = ['h', 'b', 'block']
export function threeNumsGeo(P) {
  return P ? NUM_KEYS.map((k, i) => ({ k, x: 24 + i * 170, y: 196, w: 152, h: 56 })) : NUM_KEYS.map((k, i) => ({ k, x: 40 + i * 300, y: 170, w: 280, h: 62 }))
}
export function ThreeNums({ P, nums = {}, captions = {}, o = 1 }) {
  if (o <= 0.001) return null
  const G = threeNumsGeo(P)
  return (
    <g opacity={o} data-obj="three nums">
      {G.map(c => {
        const n = nums[c.k] || {}
        const st = n.state || (n.value != null ? 'val' : 'empty')
        const co = dflt(n.o)
        if (co <= 0.001) return null
        const lit = Math.max(dflt(n.lit, 0), st === 'lit' ? 1 : 0)
        const dashed = st === 'empty' || st === 'off'
        const value = st === 'q' ? '?' : st === 'off' ? 'not needed' : n.value
        const vp = st === 'val' || st === 'lit' ? dflt(n.p) : 1
        const cap = captions[c.k]
        return (
          <g key={c.k} opacity={co}>
            {lit > 0.001 && <rect x={c.x - 5} y={c.y - 5} width={c.w + 10} height={c.h + 10} rx="14" fill={WARN} opacity={0.3 * clamp(lit)} />}
            <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="10" fill="var(--surface)" stroke={st === 'empty' ? SEC : PRI} strokeWidth="2" strokeDasharray={dashed ? '7 5' : undefined} />
            {P
              ? <Txt x={c.x + 12} y={c.y + 21} s={19} w={800} anchor="start" fill={SEC}>{c.k}</Txt>
              : <Txt x={c.x + 22} y={c.y + 40} s={26} w={800} anchor="start">{c.k}</Txt>}
            {value != null && st !== 'empty' && <Txt x={P ? c.x + 12 : c.x + 112} y={P ? c.y + 46 : c.y + 40} s={21} w={700} mono={st !== 'off'} anchor="start" fill={st === 'off' ? SEC : PRI}>{typ(value, vp)}</Txt>}
            {cap && dflt(cap.o) > 0.001 && (P
              ? <Txt x={WORK.p.split[0]} y={WORK.p.split[1]} s={20} w={700} mono anchor="start" o={dflt(cap.o)}>{typ(cap.text, dflt(cap.p))}</Txt>
              : <Txt x={c.x + 16} y={WORK.d.captionY} s={19} w={700} anchor="start" o={dflt(cap.o)}>{typ(cap.text, dflt(cap.p))}</Txt>)}
          </g>
        )
      })}
    </g>
  )
}

// WorkoutFrame({ P, chip, chipP = 1, deck: { current, done }, pill: { text, o }, card: ProblemCard props, nums, captions,
// numsO = 1, children }) — the set of every pattern scene: top lane (desktop pattern chip start-anchored (40, 48) 20 / 800,
// ≤ 38 characters; DeckDots end-anchored at x 920; a pill end-anchored at (652, 48) left of the dots); phone (the chip at
// (24, 46) 19 / 800, ≤ 21 characters, "n / 10" at (516, 46), the pill centred at (300, 46) between them, so keep the chip
// short while a pill shows); the ProblemCard; ThreeNums; then `children` (the work area).
export function WorkoutFrame({ P, chip, chipP = 1, deck, pill, card, nums, captions, numsO = 1, o = 1, children }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="workout frame">
      {chip && <Txt x={P ? 24 : 40} y={P ? 46 : 48} s={P ? 19 : 20} w={800} anchor="start">{typ(chip, chipP)}</Txt>}
      {deck && <DeckDots P={P} current={deck.current} done={deck.done} />}
      {pill && !P && dflt(pill.o) > 0.001 && <Pill x={652} y={48} text={pill.text} s={19} anchor="end" c={PRI} o={dflt(pill.o)} />}
      {pill && P && dflt(pill.o) > 0.001 && <Pill x={300} y={46} text={pill.text} s={19} c={PRI} o={dflt(pill.o)} />}
      {card && <ProblemCard P={P} {...card} />}
      <ThreeNums P={P} nums={nums || {}} captions={captions || {}} o={numsO} />
      {children}
    </g>
  )
}

// Countdown({ P, o = 1, drain = 0, digit = null, pop = 1, low = false, reduced }) — the pause-and-try beat: a ring (r 54,
// 8-unit stroke on a 20% track) drains clockwise as `drain` goes 0 → 1, "⏸ pause now to try it" under it, and the digit
// (52 / 900) centred, popping 1.25 → 1 by `pop`. Desktop ring (480, 380), label (480, 468); phone (270, 448), (270, 538).
// low (p10): desktop ring (480, 430), label (480, 500); phone (270, 512), (270, 602). Reduced motion: no drain.
export function Countdown({ P, o = 1, drain = 0, digit = null, pop = 1, low = false, reduced }) {
  if (o <= 0.001) return null
  const [cx, cy, ly] = low ? (P ? [270, 512, 602] : [480, 430, 500]) : P ? [270, 448, 538] : [480, 380, 468]
  const r = 54, C = 2 * Math.PI * r
  const left = reduced ? 1 : 1 - clamp(drain)
  const sc = mix(1.25, 1, clamp(pop))
  return (
    <g opacity={o} data-obj="countdown">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={PRI} strokeWidth="8" opacity="0.2" />
      {left > 0.001 && <circle cx={cx} cy={cy} r={r} fill="none" stroke={PRI} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${C * left} ${C}`} transform={`rotate(-90 ${cx} ${cy})`} />}
      {digit != null && <g transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}><Txt x={cx} y={cy + 19} s={52} w={900}>{digit}</Txt></g>}
      {/* the ⏸ glyph is missing from some fonts (it drew as a box), so the pause sign is two bars */}
      <g transform={`translate(${cx - (P ? 99 : 103)} ${ly - (P ? 14 : 15)})`} aria-hidden="true">
        <rect x="0" y="0" width="5" height={P ? 15 : 16} rx="1.5" fill="var(--text-primary)" />
        <rect x="9" y="0" width="5" height={P ? 15 : 16} rx="1.5" fill="var(--text-primary)" />
      </g>
      <Txt x={cx + 9} y={ly} s={P ? 19 : 20} w={700}>pause now to try it</Txt>
    </g>
  )
}

// AnswerRows({ P, x, y, rows: [{ label, value, p, o, hi, tag, tagTone: 'ok' | 'x' | 'amber', col, y }] }) — the card's
// answers on np-1-5 RowTable. Desktop: rows 1–2 at x (label 20 / 700 --text-secondary; value mono 22 at x + 150) on
// y 430 / 470, rows 3–4 the same at x 520, row 5 at y 506 (col / y per row override); the tag 20 after the value.
// Phone: one column, rows y 430 / 468 / 506 / 544 / 582, label at x 40, value at x 186 (mono 21, ≤ 14 characters), tag at
// x 380 (≤ 9 characters). `y` moves the first row (later rows keep their spacing).
export function AnswerRows({ P, x, y, rows = [], o = 1 }) {
  if (o <= 0.001) return null
  const L = P ? WORK.p.answers : WORK.d.answers
  const X = x ?? L.x
  const dy = y != null ? y - L.ys[0] : 0
  const place = (r, i) => {
    if (P) return { x: X, y: (r.y ?? L.ys[Math.min(i, L.ys.length - 1)] + dy) }
    const col = r.col ?? (i >= 2 && i < 4 ? 1 : 0)
    const ry = r.y ?? (i === 4 ? L.y5 : L.ys[i % 2]) + dy
    return { x: col ? L.x2 : X, y: ry }
  }
  const byCol = {}
  rows.forEach((r, i) => { const pl = place(r, i); const k = P ? 0 : pl.x; (byCol[k] = byCol[k] || { x: pl.x, rows: [] }).rows.push({ r, pl }) })
  return (
    <g opacity={o} data-obj="answer rows">
      {Object.values(byCol).map((cg, ci) => (
        <RowTable key={ci} P={P} x0={cg.x - 10} x1={P ? 506 : cg.x + 380}
          cols={[{ x: cg.x, s: 20, w: 700 }, { x: cg.x + 150, s: 22, w: 700, mono: true }]}
          pcols={[{ x: 40, s: 19, w: 700 }, { x: 186, s: 21, w: 700, mono: true }]}
          rows={cg.rows.map(({ r, pl }) => ({ y: pl.y, o: dflt(r.o), hi: dflt(r.hi, 0), cells: [{ t: r.label, c: SEC }, { t: r.value, p: dflt(r.p) }] }))} />
      ))}
      {rows.map((r, i) => {
        if (!r.tag || dflt(r.o) <= 0.001 || dflt(r.p) < 0.999) return null
        const pl = place(r, i)
        const tx = P ? 380 : pl.x + 150 + tw(r.value, 22, 0.6) + 20
        const tone = r.tagTone
        const markX = tx + 14
        return (
          <g key={`tag${i}`}>
            {(tone === 'ok' || tone === 'x') && <Mark kind={tone === 'ok' ? 'ok' : 'no'} x={markX} y={pl.y - 7} s={0.7} />}
            <Txt x={tone === 'ok' || tone === 'x' ? tx + 34 : tx} y={pl.y} s={P ? 19 : 20} w={800} anchor="start" fill={tone === 'amber' ? WARN : PRI}>{r.tag}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// numTimeline(A, entries) → a ThreeNums num from a cue timeline: entries [{ cue, state, value, dur = 0.5 }] in order; the
// latest entry whose cue has been spoken wins ('val' types its value over `dur`; 'lit' adds a 1.4 s glow bump and keeps
// the last value). Entries whose cue the scene doesn't define are skipped.
export function numTimeline(A, entries = []) {
  let cur = { state: 'empty' }
  let lit = 0
  for (const e of entries) {
    if (!e.cue || !A.has(e.cue) || !A.on(e.cue)) continue
    if (e.state === 'lit') { lit = Math.max(lit, A.reduced ? 0 : bump(A.since(e.cue), 1.4)); cur = { ...cur, state: cur.state === 'empty' ? 'val' : cur.state, value: e.value ?? cur.value }; continue }
    cur = { state: e.state || 'val', value: e.value ?? (e.state === 'q' || e.state === 'off' ? undefined : cur.value), p: e.state === 'val' || !e.state ? A.p(e.cue, e.dur ?? 0.5) : 1 }
  }
  return { ...cur, lit }
}

// ---------------------------------------------------------------------------------------------------------------------
// The `workout-card` shell. visual: { kind: 'anim', name: 'workout-card', pattern: n, title, short, chip?, pChip?,
// card: { lines, pLines }, twin: { cue, lines, pLines }, nums: { h: [...entries], b: [...], block: [...] },
// captions: { h: [[text, cue, outCue?]] … }, countdown: [{ cue, digits: [cue3, cue2, cue1], low }], pill: { text, cue, out } }.
// A registered stage may also define Stage.frame(A, P, scene, ctx) → partial WorkoutFrame props (merged over the visual's).
// The stage is drawn in the work area with { A, P, scene, ctx, twin: { on, k } } (k = the work area's 0.4 s fade-out).
const STAGES = {}
export function registerWorkoutStage(n, Comp) { STAGES[n] = Comp }

const beatOfCue = (scene, key) => (scene.beats || []).findIndex(b => b.cues && Object.prototype.hasOwnProperty.call(b.cues, key))

function WorkoutCard({ A, P, scene, ctx }) {
  const v = scene.visual || {}
  const n = v.pattern || 1
  const Stage = STAGES[n]
  const twin = v.twin && v.twin.cue && A.has(v.twin.cue) ? v.twin : null
  const twinOn = twin ? A.on(twin.cue) : false
  const twinK = twin ? A.p(twin.cue, 0.5) : 0
  const short = v.short || `Pattern ${n}`
  // phone: the card's name ("2 · 3rd octet"), and "2 · your turn" while the twin is on screen
  const chip = P ? (twinOn ? `${n} · your turn` : v.pChip || short) : v.chip || v.title || short
  // ProblemCard
  const card = { lines: v.card?.lines || [], pLines: v.card?.pLines, mode: 'worked' }
  const cardProps = twin && twinOn ? { lines: twin.lines || [], pLines: twin.pLines, mode: 'twin', flip: twinK < 1 ? twinK : undefined, prev: card } : card
  // ThreeNums: timelines; the twin cue resets every value to "?"
  const nums = {}
  for (const k of ['h', 'b', 'block']) {
    const ent = [...(v.nums?.[k] || [])]
    if (twin) ent.push({ cue: twin.cue, state: 'q' })
    // author order within a beat (stable sort by beat); the twin reset goes first in its beat (it is that beat's first cue)
    const ordered = ent.filter(e => e.cue && A.has(e.cue)).map((e, i) => ({ e, i, b: beatOfCue(scene, e.cue) - (twin && e.cue === twin.cue && e.state === 'q' ? 0.5 : 0) })).sort((a, b) => a.b - b.b || a.i - b.i).map(x => x.e)
    nums[k] = numTimeline(A, ordered)
  }
  const captions = {}
  for (const k of ['h', 'b', 'block']) {
    const c = v.captions?.[k]
    if (!c) continue
    const live = c.filter(([, cue]) => A.has(cue) && A.on(cue)).pop()
    if (live) captions[k] = { text: live[0], p: A.p(live[1], 0.8), o: live[2] && A.has(live[2]) ? 1 - A.p(live[2], 0.4) : 1 }
  }
  const pill = v.pill && A.has(v.pill.cue) ? { text: v.pill.text, o: A.p(v.pill.cue, 0.4) * (v.pill.out && A.has(v.pill.out) ? 1 - A.p(v.pill.out, 0.4) : 1) } : null
  const base = { chip, deck: { current: n - 1, done: n - 1 }, card: cardProps, nums, captions, pill }
  const extra = Stage && Stage.frame ? Stage.frame(A, P, scene, ctx) || {} : {}
  const frame = { ...base, ...extra, card: { ...base.card, ...(extra.card || {}) }, nums: { ...base.nums, ...(extra.nums || {}) } }
  // countdown
  let cd = null
  for (const c of v.countdown || []) {
    if (!A.has(c.cue)) continue
    const s0 = A.since(c.cue)
    const cb = beatOfCue(scene, c.cue)
    const lastK = (c.digits || [])[2]
    if (Number.isFinite(s0) && s0 >= 0) {
      const sL = lastK && A.has(lastK) ? A.since(lastK) : -Infinity
      const total = Number.isFinite(sL) ? s0 - sL : 0
      const drain = total > 0 ? clamp(s0 / total) : clamp(s0 / 4)
      let digit = null, pop = 1
      ;(c.digits || []).forEach((dk, j) => { if (dk && A.has(dk) && A.on(dk)) { digit = 3 - j; pop = A.p(dk, 0.25) } })
      cd = { drain: sL >= 0 ? 1 : drain, digit, pop, low: !!c.low, o: A.p(c.cue, 0.3) }
    } else if (s0 === Infinity && cb >= 0 && A.b === cb + 1) {
      cd = { drain: 1, digit: 1, pop: 1, low: !!c.low, o: 1 - A.p(`#${A.b}`, 0.4) }
    }
  }
  const workO = twin && twinOn && twinK < 1 ? 1 - clamp(twinK / 0.8) : 1
  return (
    <WorkoutFrame P={P} {...frame}>
      {Stage
        ? <g opacity={twin && twinOn ? 1 : workO}><Stage A={A} P={P} scene={scene} ctx={ctx} twin={{ on: twinOn, k: twinK }} /></g>
        : <Txt x={P ? 270 : 480} y={P ? 420 : 380} s={P ? 19 : 22} w={700} fill={SEC}>{`${scene.title || short} (stage to come)`}</Txt>}
      {cd && cd.o > 0.001 && <Countdown P={P} o={cd.o} drain={cd.drain} digit={cd.digit} pop={cd.pop} low={cd.low} reduced={A.reduced} />}
    </WorkoutFrame>
  )
}
registerAnims({ 'workout-card': WorkoutCard })
