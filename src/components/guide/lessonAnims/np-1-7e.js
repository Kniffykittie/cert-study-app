'use client'
// Chapter 1.7 Part 3 ("Subnetting workout") scenes, file e. Source of truth: docs/video-plans/network-plus-1-7c.md
// (APPROVED v3): the scenes' beats, "Drawings" and "Work-area lanes". Cue keys come from ch-1-7c-lesson.js.
// - `workout-open` (scene open): Dana's deck (DeckStack, local), card two face up, the four answer rows, the one-minute
//   timer and the 32 empty bits with the /21 line, then the promise: three numbers (h · b · block)
// - `workout-kit` (scene toolkit): the three numbers on the clinic's /24 → /26s (local KitNums + KitCard: the letters
//   type, the values swap in b3, the card's mode tag only appears in b8), the mask tiles and block line, the powers of two,
//   the nine mask values, the boundary rule, and how each card goes (worked → twin → countdown)
// - workout-card stages for p1 (size for N hosts: PowLadder, AddrGrid slots), p2 (the block in the 3rd octet: AddrTiles +
//   BitCells → NumberLine → AnswerRows), p3 (the 2nd octet, RFC1918 / CGNAT ranges, no block), registered with
//   registerWorkoutStage(n, Stage). Each stage's `frame` returns the card, the three numbers, captions and the deck; the
//   visual's `twin` and `countdown` drive the shell's top chip and countdown ring.
// Shared drawings: np-1-7.js (BitCells, MaskLine, AddrTiles, NumberLine, SplitBar, PowRow, MaskLadder, PowLadder, AddrGrid),
// np-1-7w.js (WorkoutFrame, ThreeNums, Countdown, AnswerRows, WORK lanes, numTimeline). No red anywhere (plan Conventions).
import { KIT, registerAnims, easeInOut } from '@/components/guide/LessonAnims'
import { BitCells, bitGeo, MaskLine, AddrTiles, addrTilesGeo, NumberLine, SplitBar, blockGeo, PowRow, powRowGeo, MaskLadder, MASK_NINE, PowLadder, AddrGrid, addrGridGeo, Mark, tw, typ, pow, num, WARN } from '@/components/guide/lessonAnims/np-1-7'
import { WorkoutFrame, ThreeNums, threeNumsGeo, Countdown, AnswerRows, WORK, numTimeline, registerWorkoutStage } from '@/components/guide/lessonAnims/np-1-7w'

const { Txt, Pill, clamp, mix, bump, shake } = KIT

const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
// cue helpers that tolerate a cue the scene doesn't define
const has = (A, k) => !!k && A.has(k)
const on = (A, k) => has(A, k) && A.on(k)
const pp = (A, k, dur = 0.45, delay = 0, ease) => (has(A, k) ? A.p(k, dur, delay, ease) : 0)
const since = (A, k) => (has(A, k) ? A.since(k) : -Infinity)
const bmp = (A, k, dur = 1.2, delay = 0) => bump(since(A, k) - delay, dur)
// typing progress of a text on its cue (≈ 22 characters a second, at least 0.35 s)
const tpc = (A, k, text, delay = 0, rate = 22) => pp(A, k, Math.max(0.35, String(text || '').length / rate), delay, lin)
// a string built from parts [[text, cue], …], each typed on its cue
const build = (A, parts) => parts.map(([t, k, d]) => (on(A, k) ? typ(t, tpc(A, k, t, d || 0)) : '')).join('')
// the latest [value, cue] whose cue was spoken (or d)
const latest = (A, list, d = null) => { let v = d; for (const [val, k] of list) if (on(A, k)) v = val; return v }
// the latest entry [text, cue, delay?] whose cue was spoken, typed on its cue
const latestTyped = (A, list, rate) => { let e = null; for (const x of list) if (on(A, x[1])) e = x; return e ? typ(e[0], tpc(A, e[1], e[0], e[2] || 0, rate)) : '' }
// fade in on `a`, out on `b`
const io = (A, a, b, dIn = 0.4, dOut = 0.4) => pp(A, a, dIn) * (b ? 1 - pp(A, b, dOut) : 1)

// ---------------------------------------------------------------------------------------------------------------------
// small local drawings
// a soft glow (drawn behind the thing it lights)
function Glow({ x, y, w, h, k, c = WARN, rx = 8, pad = 5 }) {
  if (!(k > 0.001)) return null
  return <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
function Outline({ x, y, w, h, o = 1, c = PRI, sw = 2.6, rx = 6 }) {
  if (!(o > 0.001)) return null
  return <rect x={x} y={y} width={w} height={h} rx={rx} fill="none" stroke={c} strokeWidth={sw} opacity={clamp(o)} />
}
// the split chip: mono 20 text in a light box (Part 3's split-chip lane)
function SplitChip({ x, y, text, o = 1 }) {
  if (!(o > 0.001) || !text) return null
  const w = tw(text, 20, 0.6) + 22
  return (
    <g opacity={o} data-obj="split chip">
      <rect x={x - 11} y={y - 21} width={w} height={30} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
      <Txt x={x} y={y} s={20} w={700} mono anchor="start">{text}</Txt>
    </g>
  )
}
// a boxed chip with one or more centred lines (range chips, the open's pill on phones, "31 needed")
function BoxChip({ x, y, lines, s = 20, mono, o = 1, c = SEC, anchor = 'middle', lh = 26 }) {
  if (!(o > 0.001)) return null
  const L = lines.filter(Boolean)
  if (!L.length) return null
  const w = Math.max(...L.map(l => tw(l, s, mono ? 0.6 : 0.56))) + 30
  const h = s + 14 + (L.length - 1) * lh
  const x0 = anchor === 'start' ? x : x - w / 2
  return (
    <g opacity={o} data-obj="chip">
      <rect x={x0} y={y - s - 3} width={w} height={h} rx={Math.min(16, h / 2)} fill="var(--surface)" stroke={c} strokeWidth="2" />
      {L.map((l, i) => <Txt key={i} x={x0 + w / 2} y={y + i * lh} s={s} w={800} mono={mono}>{l}</Txt>)}
    </g>
  )
}
// the phone's deck counter "n / 10" (+ ✓ when the card is done)
function PhoneDeck({ P, n, done }) {
  if (!P) return null
  return <Txt x={516} y={46} s={19} w={700} anchor="end" fill={SEC}>{`${n} / 10${done ? ' ✓' : ''}`}</Txt>
}
const deckFor = (P, n, done) => (P ? null : { current: n - 1, done: done ? n : n - 1 })

// the ProblemCard's text geometry (np-1-7w.js): a mono span on one line → its box
const CARD = { d: { lx: 64, ys: [106, 138], s: 22 }, p: { lx: 40, ys: [104, 134, 164], s: 21 } }
function cardSpan(P, line, from, len) {
  const C = P ? CARD.p : CARD.d
  const cw = C.s * 0.6
  return { x: C.lx + from * cw - 1, y: C.ys[line] - C.s * 0.82, w: len * cw + 2, h: C.s * 1.1 }
}
// a highlight on card text drawn over the card: a soft fill + an outline (never a ring through the text)
function CardMark({ P, line, from, len, o = 1, c = PRI, fill = 0, trimL = 0 }) {
  if (!(o > 0.001)) return null
  const r0 = cardSpan(P, line, from, len)
  const r = { ...r0, x: r0.x + trimL, w: r0.w - trimL }
  return (
    <g opacity={clamp(o)}>
      {fill > 0.001 && <rect x={r.x - 1} y={r.y - 2} width={r.w + 2} height={r.h + 4} rx="6" fill={WARN} opacity={0.18 * fill} />}
      <rect x={r.x - 1} y={r.y - 2} width={r.w + 2} height={r.h + 4} rx="6" fill="none" stroke={c} strokeWidth="2.4" />
    </g>
  )
}
// a soft highlight over proportional card text: x / w are measured positions (proportional text can't be indexed)
function SoftMark({ P, line, x, w, k }) {
  if (!(k > 0.001)) return null
  const C = P ? CARD.p : CARD.d
  return <rect x={x - 4} y={C.ys[line] - C.s * 0.86} width={w + 8} height={C.s * 1.18} rx="6" fill={WARN} opacity={0.32 * clamp(k)} />
}
// a number-line stub ("0 · 8 …") drawn left of the window, ending `gap` units before the line's start so it never
// crowds the first tick label (the shared stub ends 10 units before it)
function LeftStub({ G, parts = [], gap = 26 }) {
  const total = parts.reduce((a, [t]) => a + tw(t, 19, 0.6), 0)
  const xs = parts.map((_, j) => G.x0 - gap - total + parts.slice(0, j).reduce((a, [t]) => a + tw(t, 19, 0.6), 0))
  return (
    <g data-obj="axis stub">
      {parts.map(([t, o], j) => (dflt(o) > 0.001 ? <Txt key={j} x={xs[j]} y={G.y + 7} s={19} w={700} mono anchor="start" fill={SEC} o={dflt(o)}>{t}</Txt> : null))}
    </g>
  )
}
// a ghost text flying from one place to another (the mask → card line 2, "10.20" → the Network row)
function Flyer({ text, from, to, p, s = 22 }) {
  if (!(p > 0.001) || p >= 0.999 || !text) return null
  const k = easeInOut(clamp(p))
  return <Txt x={mix(from[0], to[0], k)} y={mix(from[1], to[1], k)} s={s} w={800} mono anchor="start" o={clamp(Math.min(1, (1 - p) * 5))}>{text}</Txt>
}
// local tags after an answer row's value: ✓ and/or a text (AnswerRows' own tag only draws once the value is typed, and
// a ✓ added later would push the text sideways)
// desktop: a tag text goes first (it must end before column 2 at x 520) with the ✓ after it; phone: ✓ then the text
function RowTag({ P, x, y, value, ok = 0, text, textO = 1, tone }) {
  const tx = P ? 380 : x + 150 + tw(value, 22, 0.6) + 12
  const okX = P || !text ? tx + 14 : tx + tw(text, 19) + 14
  return (
    <g>
      {ok > 0.001 && <Mark kind="ok" x={okX} y={y - 7} s={0.62} o={ok} />}
      {text && textO > 0.001 && <Txt x={P ? tx + 34 : tx} y={y} s={19} w={800} anchor="start" fill={tone === 'amber' ? WARN : PRI} o={textO}>{text}</Txt>}
    </g>
  )
}
// the answer value's x (AnswerRows: desktop label at x, value at x + 150; phone value at 186)
const valX = (P, col) => (P ? 186 : (col ? WORK.d.answers.x2 : WORK.d.answers.x) + 150)

// the card for a workout-card frame: worked lines, or the twin flipping in
function cardFor(A, twinCue, worked, twin) {
  if (!on(A, twinCue)) return { lines: worked.lines, pLines: worked.pLines, mode: 'worked', flip: undefined, prev: undefined, linesP: [] }
  const k = pp(A, twinCue, 0.5, 0, lin)
  return { lines: twin.lines, pLines: twin.pLines, mode: 'twin', flip: k < 1 ? k : undefined, prev: { lines: worked.lines, pLines: worked.pLines, mode: 'worked' }, linesP: [] }
}
const nums3 = (A, spec) => ({ h: numTimeline(A, spec.h || []), b: numTimeline(A, spec.b || []), block: numTimeline(A, spec.block || []) })
// split a typed phone line in two at a word boundary near `at`
const split2 = (s, at) => { if (s.length <= at) return [s, '']; const k = s.lastIndexOf(' ', at); const i = k > 0 ? k : at; return [s.slice(0, i), s.slice(i + 1)] }

// ======================================================================================================================
// open — Four questions, one address (`workout-open`)
// ======================================================================================================================
const OPEN_ADDR = '10.20.37.5/21'
const OPEN_BITS = '00001010000101000010010100000101'
// recorded b2 runs ≈ 13.8 s after «minute»; the timer stops on b3's «won't» at "0:46" (ch-1-7c-audio, open-2 / open-3)
const OPEN_FROZEN = 46

// DeckStack: ten cards, the top one face down until `face` ≥ 0.5; fan spreads them (±10° + a sideways spread)
function DeckStack({ P, slide = 1, fan = 0, face = 0, dots = 0, out = 0, glow = [], preGlow = 0, reduced }) {
  const W = P ? 240 : 260, H = P ? 130 : 150
  const bx = P ? 142 : 80, by = P ? 100 : 108
  const o = clamp(slide) * (1 - clamp(out))
  if (o <= 0.001) return null
  const dy = 60 * (1 - clamp(slide)), dx = (P ? 380 : 620) * easeInOut(clamp(out))
  const f = reduced ? 0 : clamp(fan)
  const fs = P ? 24 : 28, cw = fs * 0.6
  return (
    <g opacity={o} transform={`translate(${dx} ${dy})`} data-obj="deck">
      {Array.from({ length: 10 }, (_, i) => {
        const x = bx + i * 2, y = by - i * 2
        const cx = x + W / 2, py = y + H
        const ang = (i - 4.5) * 1.4 * f, sx = (i - 4.5) * 7 * f
        const top = i === 9
        const fl = top ? clamp(face) : 0
        const sxk = top && face > 0.001 && face < 0.999 ? Math.max(0.03, Math.abs(1 - 2 * fl)) : 1
        const front = top && fl >= 0.5
        const t0 = cx - (OPEN_ADDR.length * cw) / 2
        return (
          <g key={i} transform={`translate(${sx} 0) rotate(${ang} ${cx} ${py})`}>
            <g transform={`translate(${cx} 0) scale(${sxk} 1) translate(${-cx} 0)`}>
              <rect x={x} y={y} width={W} height={H} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
              {!front && <rect x={x + 12} y={y + 12} width={W - 24} height={H - 24} rx="8" fill="none" stroke={SEC} strokeWidth="1.4" strokeDasharray="5 6" opacity="0.6" />}
              {front && <g>
                {[[0, 2], [3, 5], [6, 8], [9, 10], [10, 13]].map(([a, b], j) => <Glow key={j} x={t0 + a * cw - 2} y={y + H / 2 - fs * 0.62} w={(b - a) * cw + 4} h={fs * 1.05} k={dflt(glow[j], 0)} />)}
                <Txt x={cx} y={y + H / 2 + fs * 0.36} s={fs} w={800} mono>{OPEN_ADDR}</Txt>
              </g>}
              {dots > 0.001 && [0, 1, 2].map(j => <circle key={j} cx={x + 7} cy={y + 22 + j * 12} r="3.6" fill={PRI} opacity={dots} />)}
            </g>
          </g>
        )
      })}
      {preGlow > 0.001 && <rect x={bx + 14} y={by - 22} width={W + 8} height={H + 8} rx="14" fill="none" stroke={WARN} strokeWidth="4" opacity={0.4 * preGlow} />}
    </g>
  )
}
// the open's ten deck glyphs (they pop in on «Ten»; glyph 2 fills on «Here's»)
function OpenDots({ P, pop = 0, cur = 0, o = 1 }) {
  if (o <= 0.001 || pop <= 0.001) return null
  if (P) return <Txt x={516} y={46} s={19} w={700} anchor="end" fill={SEC} o={o * clamp(pop * 3)}>{cur > 0.5 ? '2 / 10' : '– / 10'}</Txt>
  const w = 18, h = 24, gap = 8, x0 = 920 - 10 * w - 9 * gap
  return (
    <g opacity={o} data-obj="deck dots">
      {Array.from({ length: 10 }, (_, i) => {
        const k = clamp(pop * 10 - i)
        if (k <= 0.001) return null
        const x = x0 + i * (w + gap), y = 36
        const isCur = i === 1 && cur > 0.001
        return (
          <g key={i} opacity={k}>
            {isCur && <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} rx="5" fill="none" stroke={PRI} strokeWidth="2" opacity={cur} />}
            <rect x={x} y={y} width={w} height={h} rx="3" fill={isCur ? PRI : 'none'} fillOpacity={isCur ? 0.95 * cur : undefined} stroke={SEC} strokeWidth="1.6" />
          </g>
        )
      })}
    </g>
  )
}
function TimerChip({ P, text, amber = 0, dx = 0, o = 1 }) {
  if (o <= 0.001) return null
  const w = P ? 78 : 86, x1 = (P ? 516 : 920) + dx, cy = P ? 46 : 48
  const c = amber > 0.5 ? WARN : PRI
  return (
    <g opacity={o} data-obj="timer">
      <rect x={x1 - w} y={cy - 17} width={w} height={32} rx="16" fill="var(--surface)" stroke={c} strokeWidth="2.4" />
      <circle cx={x1 - w + 16} cy={cy - 1} r="7" fill="none" stroke={c} strokeWidth="2" />
      <line x1={x1 - w + 16} y1={cy - 1} x2={x1 - w + 16} y2={cy - 6} stroke={c} strokeWidth="2" />
      <Txt x={x1 - w / 2 + 10} y={cy + 6} s={19} w={800} mono fill={c}>{text}</Txt>
    </g>
  )
}
const OPEN_ROWS = [['Network', 'network1'], ['First usable', 'first1'], ['Last usable', 'last1'], ['Broadcast', 'broadcast1']]
function WorkoutOpen({ A, P }) {
  const R = A.reduced
  // the set: faint guides for the deck, the answers and the bottom band
  const gO = 0.35
  const deckIn = pp(A, 'last0', 1.5)
  const deckGuideOut = pp(A, 'deck0', 0.6)
  const rowsIn = pp(A, 'four1', 0.4)
  const bitsIn = pp(A, 'dot2', 0.4)
  const Z = P
    ? { deck: [126, 72, 288, 168], ans: [24, 258, 492, 146], band: [24, 412, 492, 226] }
    : { deck: [40, 84, 344, 180], ans: [410, 92, 510, 156], band: [40, 292, 880, 216] }
  const guide = (r, o, k) => o > 0.001 && <rect key={k} x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="14" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="7 7" opacity={o} />
  // the pill: last class → almost nothing new → · just practice
  const pillT = latest(A, [['Chapter 1.7 · last class', 'last0'], ['almost nothing new', 'different0'], ['almost nothing new · just practice', 'practice0']], '')
  const pillO = pp(A, 'last0', 0.35) * (1 - pp(A, 'deck0', 0.4))
  const pillK = pp(A, latest(A, [['last0', 'last0'], ['different0', 'different0'], ['practice0', 'practice0']], 'last0'), 0.3)
  // deck
  const fan = A.b === 0 ? bmp(A, 'kind0', 1.6) : A.b === 3 ? bmp(A, 'every3', 2.2) : 0
  const face = pp(A, 'here', 0.5, 0, lin)
  const glowO = A.b === 1 ? [0, 1, 2, 3].map(k => bump(since(A, 'ten1') - k * 0.55, 0.9)).concat([bmp(A, 'twentyone1', 1.0)]) : []
  // top lane: chip, dots / timer
  const chipO = pp(A, 'deck0', 0.4)
  const timerOn = A.b >= 2 && on(A, 'minute2')
  const secs = A.b === 2 ? Math.max(0, 60 - Math.floor(Math.max(0, since(A, 'minute2')))) : on(A, 'thirty3') ? 30 : OPEN_FROZEN
  const timerT = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`
  const amber = A.b === 2 ? (on(A, 'panic2') ? 1 : 0) : on(A, 'thirty3') ? 0 : 1
  const tShake = R ? 0 : shake(since(A, 'panic2'), 6, 0.5)
  // answer rows
  const rowY = P ? [280, 318, 356, 394] : [120, 158, 196, 234]
  const qPulse = bmp(A, 'answer3', 1.2)
  // bits
  const G = bitGeo(P, P ? { mode: 'stack32', x: 150, y: 410 } : { mode: 'row32', y: 360 })
  const bitsO = bitsIn * (1 - pp(A, 'wont3', 0.4))
  const oc3 = G.octets[2]
  const p37 = bmp(A, 'thirtyseven2', 1.2)
  const mid = A.b === 2 ? pp(A, 'middle2', 0.3) * (1 - pp(A, 'thirtytwo2', 0.6, 1.5)) : 0
  const state = {}
  for (let i = 16; i < 24; i++) state[i] = { hi: mid }
  // three numbers (moved into the bottom band)
  const nDy = P ? 244 : 160
  const lit = bmp(A, 'same3', 1.4)
  const nums = {}
  ;['h', 'b', 'block'].forEach((k, i) => { nums[k] = { state: 'empty', o: pp(A, 'three3', 0.35, i * 0.3), lit } })
  return (
    <g data-obj="workout open">
      {guide(Z.deck, gO * (1 - deckGuideOut) * (1 - deckIn), 'gd')}
      {guide(Z.ans, gO * (1 - rowsIn), 'ga')}
      {guide(Z.band, gO * (1 - bitsIn) * (A.b >= 3 ? 0 : 1), 'gb')}
      {/* top lane */}
      <Txt x={P ? 24 : 40} y={P ? 46 : 48} s={P ? 19 : 20} w={800} anchor="start" o={chipO}>Dana&apos;s deck</Txt>
      <OpenDots P={P} pop={pp(A, 'ten0', 0.8, 0, lin)} cur={pp(A, 'here', 0.4, 0.3)} o={1 - pp(A, 'minute2', 0.3)} />
      {timerOn && <TimerChip P={P} text={timerT} amber={amber} dx={tShake} o={pp(A, 'minute2', 0.3)} />}
      {A.b === 3 && <Txt x={(P ? 516 - 78 : 920 - 86) - 10} y={P ? 52 : 54} s={19} w={800} anchor="end" fill={SEC} o={pp(A, 'thirty3', 0.3)}>goal</Txt>}
      {/* the pill */}
      {pillO > 0.001 && (P && on(A, 'practice0')
        ? <BoxChip x={270} y={322} lines={['almost nothing new', 'just practice']} s={20} c={PRI} o={pillO} />
        : <g opacity={pillO}><Pill x={P ? 270 : 665} y={P ? 330 : 160} text={pillT} s={20} c={PRI} o={0.35 + 0.65 * pillK} /></g>)}
      <DeckStack P={P} slide={deckIn} fan={fan} face={face} dots={A.b === 3 ? pp(A, 'every3', 0.4) : 0} out={pp(A, 'find3', 0.8)} glow={glowO} reduced={R} />
      {/* answer rows */}
      {rowsIn > 0.001 && OPEN_ROWS.map(([label, cue], i) => {
        const y = rowY[i]
        const ro = pp(A, 'four1', 0.35, i * 0.12)
        const x0 = P ? 24 : 410, x1 = P ? 516 : 920
        const vx = P ? 220 : 600
        return (
          <g key={label} opacity={ro}>
            <rect x={x0} y={y - 23} width={x1 - x0} height={30} rx="8" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" />
            <Glow x={vx - 4} y={y - 22} w={22} h={28} k={qPulse} />
            <Txt x={P ? 40 : 424} y={y} s={P ? 19 : 20} w={700} anchor="start" fill={SEC}>{typ(label, tpc(A, cue, label))}</Txt>
            <Txt x={vx} y={y} s={P ? 21 : 22} w={800} mono anchor="start">?</Txt>
          </g>
        )
      })}
      {/* the 32 bits */}
      {bitsO > 0.001 && <g opacity={bitsO}>
        {p37 > 0.001 && (P
          ? <Glow x={92} y={oc3.y + G.h / 2 - 9} w={44} h={26} k={p37} />
          : <Glow x={oc3.cx - 20} y={oc3.y - 34} w={40} h={28} k={p37} />)}
        <BitCells P={P} geo={G} bits={on(A, 'thirtytwo2') ? OPEN_BITS : null} typeP={pp(A, 'thirtytwo2', 2.5, 0, lin)} dec={['10', '20', '37', '5']} decO={1} state={state} />
        <MaskLine P={P} geo={G} k={21} o={pp(A, 'line2', 0.4)} bracketO={P ? 0 : pp(A, 'line2', 0.4, 0.3)} />
      </g>}
      {/* the three numbers */}
      {A.b >= 3 && <g transform={`translate(0 ${nDy})`}><ThreeNums P={P} nums={nums} /></g>}
    </g>
  )
}

// ======================================================================================================================
// toolkit — Three numbers and the kit (`workout-kit`)
// ======================================================================================================================
// The phone's powers grid (PowRow's 4 × 4 geometry): the shared cell draws "2ⁿ" at 19 units in --text-secondary, which
// is small on a phone; here the base is 24 units (exponent 19) in --text-primary at 70%, the value mono 20 under it.
function PhonePowRow({ cellO = [], hi = [], arrows = 0 }) {
  const G = powRowGeo(true, { n0: 1, n1: 16 })
  return (
    <g data-obj="power row">
      {G.boxes.map((bx, i) => {
        const k = clamp(dflt(cellO[i], 0))
        return (
          <g key={bx.n}>
            <Glow x={bx.x} y={bx.y} w={bx.w} h={bx.h} k={hi.includes(i) ? 1 : 0} />
            <rect x={bx.x} y={bx.y} width={bx.w} height={bx.h} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" strokeDasharray={k > 0.001 ? undefined : '5 4'} />
            {k > 0.001 && <g opacity={k}>
              <Txt x={bx.x + bx.w / 2} y={bx.y + 25} s={24} w={800} o={0.7}>{pow(2, bx.n)}</Txt>
              <Txt x={bx.x + bx.w / 2} y={bx.y + bx.h - 7} s={20} w={800} mono>{num(2 ** bx.n)}</Txt>
            </g>}
          </g>
        )
      })}
      {arrows > 0.001 && G.boxes.slice(0, 12).map((a, i) => {
        const nb = G.boxes[i + 1]
        if (!nb || a.y !== nb.y) return null
        const k = clamp(arrows * 12 - i)
        if (k <= 0.001) return null
        const mx = (a.x + a.w + nb.x) / 2
        return <g key={`ar${i}`} opacity={k}><path d={`M ${a.x + a.w / 2 + 6} ${a.y - 4} Q ${mx} ${a.y - 22} ${nb.x + nb.w / 2 - 6} ${nb.y - 4}`} fill="none" stroke={WARN} strokeWidth="2.2" />{i === 0 || i === 2 ? <Txt x={mx} y={a.y - 24} s={19} w={800}>×2</Txt> : null}</g>
      })}
    </g>
  )
}
// KitCard: the ProblemCard (np-1-7w.js geometry) with the mode tag optional (the toolkit's card has none until b8) and
// highlights drawn behind or around its text.
function KitCard({ P, lines = [], mode = null, flip, prev, marks = [] }) {
  const C = P ? { x0: 24, y0: 74, x1: 516, y1: 184, lx: 40, ys: [104, 134, 164], s: 21 } : { x0: 40, y0: 76, x1: 920, y1: 156, lx: 64, ys: [106, 138], s: 22 }
  const f = flip == null ? 1 : clamp(flip)
  const first = flip != null && f < 0.5 && prev
  const L = first ? prev.lines || [] : lines
  const M = first ? prev.mode : mode
  const sy = flip == null ? 1 : Math.max(0.03, Math.abs(1 - 2 * f))
  const cy = (C.y0 + C.y1) / 2
  return (
    <g transform={`translate(0 ${cy}) scale(1 ${sy}) translate(0 ${-cy})`} data-obj="problem card">
      <rect x={C.x0} y={C.y0} width={C.x1 - C.x0} height={C.y1 - C.y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {!first && marks.map((m, i) => (m.kind === 'glow' ? <Glow key={`m${i}`} {...cardSpan(P, m.line, m.from, m.len)} k={m.k} rx={5} pad={3} /> : null))}
      {L.map((l, i) => (l && l.t && C.ys[i] != null ? <Txt key={i} x={C.lx} y={C.ys[i]} s={C.s} w={700} mono={l.mono} anchor="start">{l.t}</Txt> : null))}
      {!first && marks.map((m, i) => (m.kind === 'outline' ? <CardMark key={`o${i}`} P={P} line={m.line} from={m.from} len={m.len} o={m.k} trimL={m.trimL || 0} /> : null))}
      {!P && M === 'twin' && <g><rect x={780} y={106 - 22} width={123} height={31} rx="15" fill={WARN} opacity="0.3" /><Txt x={842} y={106} s={19} w={800}>YOUR TURN</Txt></g>}
      {!P && M === 'worked' && <Txt x={842} y={106} s={19} w={800} fill={SEC}>WORKED</Txt>}
    </g>
  )
}
// KitNums: the three chips (ThreeNums geometry and style) with the letters typing in, borders turning solid, ✓ marks,
// and the h / b values able to swap places (b3).
function KitNums({ P, solid = [1, 1, 1], letterP = [1, 1, 1], checks = [0, 0, 0], vals = {}, lit = [0, 0, 0], swap = 0 }) {
  const G = threeNumsGeo(P)
  const sw = easeInOut(clamp(swap))
  return (
    <g data-obj="three nums">
      {G.map((c, i) => {
        const sd = clamp(solid[i])
        return (
          <g key={c.k}>
            <Glow x={c.x} y={c.y} w={c.w} h={c.h} k={lit[i]} rx={10} />
            <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="7 5" opacity={1 - sd} />
            <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="10" fill="none" stroke={PRI} strokeWidth="2" opacity={sd} />
            {P
              ? <Txt x={c.x + 12} y={c.y + 21} s={19} w={800} anchor="start" fill={SEC}>{typ(c.k, letterP[i])}</Txt>
              : <Txt x={c.x + 22} y={c.y + 40} s={26} w={800} anchor="start">{typ(c.k, letterP[i])}</Txt>}
            {checks[i] > 0.001 && <Mark kind="ok" x={c.x + c.w - (P ? 16 : 22)} y={c.y + (P ? 16 : 20)} s={0.62} o={checks[i]} />}
          </g>
        )
      })}
      {G.map((c, i) => {
        const v = vals[c.k]
        if (!v || !v.text) return null
        // h and b swap: each value travels to the other chip (h arcs up, b down)
        let x = P ? c.x + 12 : c.x + 112, y = P ? c.y + 46 : c.y + 40
        if (sw > 0.001 && (c.k === 'h' || c.k === 'b')) {
          const other = G[c.k === 'h' ? 1 : 0]
          x = mix(x, P ? other.x + 12 : other.x + 112, sw)
          y += (c.k === 'h' ? -1 : 1) * 12 * Math.sin(Math.PI * sw)
        }
        return <Txt key={`v${c.k}`} x={x} y={y} s={21} w={700} mono anchor="start" o={dflt(v.o)}>{typ(v.text, dflt(v.p))}</Txt>
      })}
    </g>
  )
}
function WorkoutKit({ A, P }) {
  const L = workLane(P)
  const b = A.b
  // ---- top chip
  let chip = 'The kit'
  if (P) {
    if (b === 6 && on(A, 'table6')) chip = 'Kit · powers (p. 2)'
    if (b === 7 && on(A, 'kit7')) chip = 'The kit ✓'
    if (b === 8) chip = on(A, 'twin8') && !on(A, 'together8') ? `The kit · your turn${on(A, 'try8') ? ' ✎' : ''}` : on(A, 'card8') ? 'The kit · worked' : 'The kit ✓'
  } else if (on(A, 'kit7')) chip = 'The kit: powers · nine masks · boundaries'
  else if (b === 6 && on(A, 'table6')) chip = 'The kit · powers of two (page 2)'
  // ---- the card
  // the address types as it is spoken (≈ 4 s), then "/24" and the split
  const l1 = b >= 1 && b <= 7 ? typ('192.168.10.0', b === 1 ? tpc(A, 'clinics1', '192.168.10.0', 0, 3) : 1) + build(A, [['/24', 'twentyfour1'], [' → split into /26s', 'split1']]) : ''
  let lines = [{ t: l1, mono: true }]
  let mode = null, flip, prev
  if (b === 8) {
    const workedL = [{ t: on(A, 'example8') ? typ('a worked example', tpc(A, 'example8', 'a worked example')) : '' }]
    const twinL = [{ t: on(A, 'fresh8') ? typ('a fresh problem, same shape', tpc(A, 'fresh8', 'a fresh problem, same shape')) : '' }]
    const doneL = [{ t: 'a worked example' }]
    if (on(A, 'together8')) { const k = pp(A, 'together8', 0.5, 0, lin); lines = doneL; mode = 'worked'; flip = k < 1 ? k : undefined; prev = { lines: twinL, mode: 'twin' } }
    else if (on(A, 'twin8')) { const k = pp(A, 'twin8', 0.5, 0, lin); lines = twinL; mode = 'twin'; flip = k < 1 ? k : undefined; prev = { lines: workedL, mode: 'worked' } }
    else { lines = workedL; mode = on(A, 'card8') ? 'worked' : null }
  }
  const marks = b <= 3 ? [
    { kind: 'glow', line: 0, from: 18, len: 3, k: b === 1 ? bmp(A, 'split1', 1.4, 0.8) : 0 },
    { kind: 'outline', line: 0, from: 12, len: 3, trimL: 4, k: b === 2 ? pp(A, 'started2', 0.3) : 0 },
  ] : []
  // ---- the three chips
  const solid = [0, 1, 2].map(i => pp(A, 'tools0', 0.3, i * 0.3))
  const letterP = [0, 1, 2].map(i => pp(A, 'names0', 0.4, i * 0.3, lin))
  const checks = [0, 1, 2].map(i => pp(A, 'own0', 0.3, i * 0.15) * (1 - pp(A, 'own0', 0.4, 1.2 + i * 0.15)))
  const lit = [bmp(A, 'host0', 1.4), bmp(A, 'borrowed2', 1.4), bmp(A, 'block4', 1.4)]
  const q = b === 8 && on(A, 'twin8') && !on(A, 'together8')
  const hV = latest(A, [['host bits', 'host0'], ['= 6', 'h6']])
  const bV = latest(A, [['borrowed', 'borrowed2'], ['= 2', 'b2']])
  const kV = latest(A, [['= 64', 'sixtyfour4']])
  const vp = k => pp(A, k, 0.5, 0, lin)
  const vals = q
    ? { h: { text: '?' }, b: { text: '?' }, block: { text: '?' } }
    : {
      h: hV && { text: hV, p: hV === '= 6' ? vp('h6') : vp('host0') },
      b: bV && { text: bV, p: bV === '= 2' ? vp('b2') : vp('borrowed2') },
      block: kV && { text: kV, p: vp('sixtyfour4') },
    }
  const swap = b === 3 ? pp(A, 'swap3', 0.6) * (1 - pp(A, 'count3', 0.6)) : 0
  // ---- captions (desktop under the chips; phone three formula rows)
  const amberH = b === 3 && on(A, 'thirtytwo3') && !on(A, 'count3')
  const amberB = b === 3 && on(A, 'started3') && !on(A, 'count3')
  const capH = amberH ? 'counts back from 32' : on(A, 'thirtytwo0') ? (P ? 'h = 32 − prefix' : '= 32 − prefix') : ''
  const capB = amberB ? 'counts from your start' : on(A, 'borrowed2') ? (P ? 'b = new − start' : '= new − start') : ''
  const interest = b === 4 && on(A, 'interesting4') && since(A, 'interesting4') < 2.2
  const capK = !P && interest ? 'interesting octet' : on(A, 'octet4') ? (P ? 'block = 256 − mask octet' : '= 256 − mask octet') : ''
  const capKp = b === 4 ? (interest ? tpc(A, 'interesting4', 'interesting octet') : since(A, 'interesting4') >= 2.2 ? 1 : tpc(A, 'octet4', capK)) : 1
  const capO = 1 - pp(A, 'handy6', 0.4)
  const capP = [b === 0 ? tpc(A, 'thirtytwo0', capH) : amberH ? tpc(A, 'thirtytwo3', capH) : 1, b === 2 ? tpc(A, 'borrowed2', capB) : amberB ? tpc(A, 'started3', capB) : 1, capKp]
  const caps = [capH, capB, capK]
  const capAmber = [amberH, amberB, false]
  const rowGlow = P && b === 4 ? bmp(A, 'interesting4', 1.6) : 0
  // ---- ≠ / ✕ between h and b
  const neqO = b === 3 ? pp(A, 'mixup3', 0.3) * (1 - pp(A, 'swap3', 0.3) + pp(A, 'count3', 0.3)) : 0
  const xO = b === 3 ? pp(A, 'swap3', 0.3, 0.2) * (1 - pp(A, 'count3', 0.4)) : 0
  const gx = P ? 185 : 330, gy = P ? 224 : 201
  // ---- work area
  const lines3 = b <= 4 ? [
    { t: build(A, [['32 − 26 = 6', 'six1']]), y: P ? 410 : 290 },
    { t: build(A, [['2⁶ − 2', 'hosts1'], [' = 62 usable hosts', 'sixtytwo1']]), y: P ? 446 : 330 },
    { t: build(A, [['26 − 24 = 2', 'two2']]), y: P ? 482 : 370 },
  ] : []
  const linesO = 1 - pp(A, 'slash4', 0.4)
  const sb1 = P ? { x0: 32, x1: 508, y: 604 } : { x0: 80, x1: 880, y: 486 }
  const split1O = b >= 2 && b <= 4 ? pp(A, 'subnets2', 0.4) * (1 - pp(A, 'slash4', 0.4)) : 0
  const tiles = P ? { x: 44, y: 404, tile: { w: 96, h: 50, gap: 16, font: 23 } } : { x: 80, y: 318, tile: { w: 120, h: 56, gap: 28, font: 26 } }
  const tilesO = (b === 4 || b === 5) ? pp(A, 'slash4', 0.4) : 0
  const tOct = [['255', 'm1'], ['255', 'm2'], ['255', 'm3'], ['192', 'ninetytwo4']].map(([v, k]) => (on(A, k) ? v : null))
  const tO = [pp(A, 'm1', 0.3), pp(A, 'm2', 0.3), pp(A, 'm3', 0.3), pp(A, 'ninetytwo4', 0.3)]
  const nl5 = P ? { x0: 44, x1: 496, y: 520 } : { x0: 80, x1: 880, y: 400 }
  const nl7 = P ? { x0: 44, x1: 496, y: 520 } : { x0: 80, x1: 880, y: 450 }
  const spoken5 = [[0, 'zero5'], [64, 'sixtyfour5'], [128, 'twentyeight5'], [192, 'ninetytwo5']].filter(([, k]) => b > 5 || on(A, k)).map(([v]) => v)
  const line5O = b === 5 ? pp(A, 'starts5', 0.4) : b === 6 ? 1 - pp(A, 'handy6', 0.4) : 0
  const sb5 = P ? { x0: 32, x1: 508, y: 620 } : { x0: 80, x1: 880, y: 498 }
  const split5O = b === 5 ? pp(A, 'four5', 0.4) : b === 6 ? 1 - pp(A, 'handy6', 0.4) : 0
  // powers (b6) → strip (b7)
  const powIn = b === 6 ? pp(A, 'powers6', 0.4) : b === 7 ? 1 : 0
  const powUp = b === 7 ? pp(A, 'nine7', 0.5) : 0
  const tableK = pp(A, 'table6', 0.8, 0, lin)
  const cellO = Array.from({ length: 16 }, (_, i) => (i < 12 ? clamp(tableK * 12 - i) : i === 12 ? pp(A, 'thirteenth6', 0.4) : 0.6 * pp(A, 'beyond6', 0.5, (i - 13) * 0.2)))
  const hi = b === 6 ? (on(A, 'thirteenth6') ? [12] : on(A, 'twelfth6') ? [11] : []) : []
  const PG = powRowGeo(P, { n0: 1, n1: 16 })
  const box13 = PG.boxes[12]
  const morePulse = b === 6 ? bmp(A, 'more6', 1.0) : 0
  const tag2O = b === 6 ? pp(A, 'table6', 0.3) * (1 - pp(A, 'doubles6', 0.4)) : 0
  const tag11O = b === 6 ? pp(A, 'beyond6', 0.4) : b === 7 ? 1 - powUp : 0
  // masks (b7)
  const maskO = b === 7 ? pp(A, 'nine7', 0.4, 0.2) : b === 8 ? 1 - pp(A, 'card8', 0.4) : 0
  const mCues = ['zero7', 'twentyeight7', 'ninetytwo7', 'twentyfour7', 'forty7', 'fortyeight7', 'fiftytwo7', 'fiftyfour7', 'fiftyfive7']
  const rowO = mCues.map(k => (b > 7 ? 1 : pp(A, k, 0.3)))
  const mY = 330
  const line7O = b === 7 ? pp(A, 'boundary7', 0.4) : b === 8 ? 1 - pp(A, 'card8', 0.4) : 0
  const G7 = blockGeo({ P, at: nl7, range: [0, 256] })
  const stripO = b === 7 ? pp(A, 'nine7', 0.4, 0.3) : b === 8 ? 1 - pp(A, 'card8', 0.4) : 0
  // b8 countdown
  const sP = since(A, 'pause8'), sT = since(A, 'together8')
  const total = Number.isFinite(sP) && Number.isFinite(sT) ? sP - sT : 0
  const drain = b === 8 && Number.isFinite(sP) && sP >= 0 ? (total > 0 ? clamp(sP / total) : 1) : 0
  const cdO = b === 8 ? pp(A, 'pause8', 0.3) * (1 - pp(A, 'together8', 0.5, 0.5)) : 0
  const tryO = b === 8 && !P ? pp(A, 'try8', 0.3) * (1 - pp(A, 'together8', 0.3)) : 0
  return (
    <WorkoutFrame P={P} chip={chip} chipP={1} numsO={0}>
      <KitCard P={P} lines={lines} pLines={lines} mode={mode} flip={flip} prev={prev} marks={marks} />
      {tryO > 0.001 && <Txt x={600} y={138} s={20} w={800} anchor="start" o={tryO}>✎ try it</Txt>}
      <KitNums P={P} solid={solid} letterP={letterP} checks={checks} vals={vals} lit={lit} swap={swap} />
      {neqO > 0.001 && <Txt x={gx} y={gy + (P ? 0 : 11)} s={P ? 22 : 28} w={900} fill={WARN} o={clamp(neqO)}>≠</Txt>}
      {xO > 0.001 && <Mark kind="no" x={gx} y={P ? 214 : 201} s={0.66} o={xO} />}
      {/* captions */}
      {capO > 0.001 && caps.map((t, i) => {
        if (!t) return null
        const c = threeNumsGeo(P)[i]
        if (P) return (
          <g key={`c${i}`} opacity={capO}>
            <Glow x={36} y={290 + i * 36 - 20} w={tw(t, 19) + 8} h={26} k={i === 2 ? rowGlow : 0} />
            <Txt x={40} y={290 + i * 36} s={19} w={700} anchor="start" fill={capAmber[i] ? WARN : PRI}>{typ(t, capP[i])}</Txt>
          </g>
        )
        return <Txt key={`c${i}`} x={c.x + 16} y={WORK.d.captionY} s={19} w={700} anchor="start" fill={capAmber[i] ? WARN : PRI} o={capO}>{typ(t, capP[i])}</Txt>
      })}
      {/* b1–b3 work lines */}
      {linesO > 0.001 && lines3.map((l, i) => l.t && <Txt key={`l${i}`} x={P ? 40 : 80} y={l.y} s={P ? 21 : 22} w={700} mono anchor="start" o={linesO}>{l.t}</Txt>)}
      {split1O > 0.001 && <SplitBar P={P} at={sb1} o={split1O} split={{ n: 4, p: pp(A, 'four2', 0.8, 0, lin), title: '192.168.10.0/24', labels: [0, 1, 2, 3].map(i => ({ i, text: String(i + 1) })) }} />}
      {/* b4–b6 mask tiles + block line */}
      {tilesO > 0.001 && <AddrTiles P={P} anchor="start" {...tiles} octets={tOct} tileO={tO} amber={on(A, 'ninetytwo4') ? [3] : []} o={tilesO} />}
      {line5O > 0.001 && <NumberLine P={P} at={nl5} range={[0, 256]} block={64} ticks={b === 5 ? pp(A, 'sixtyfours5', 1.0, 0, lin) : 1} labels={spoken5} octetLabel={P ? '4th octet' : null} o={line5O} />}
      {split5O > 0.001 && <SplitBar P={P} at={sb5} o={split5O} split={{ n: 4, p: 1, labels: ['.0', '.64', '.128', '.192'].map((text, i) => ({ i, text })) }} />}
      {/* b6 powers */}
      {powIn > 0.001 && <g opacity={powIn * (1 - powUp)} transform={`translate(0 ${-40 * powUp})`}>
        {morePulse > 0.001 && <rect x={box13.x - 4} y={box13.y - 4} width={box13.w + 8} height={box13.h + 8} rx="10" fill="none" stroke={PRI} strokeWidth="3" opacity={morePulse} />}
        {P
          ? <PhonePowRow cellO={cellO} hi={hi} arrows={b === 6 && on(A, 'doubles6') ? pp(A, 'doubles6', 1.2, 0, lin) : 0} />
          : <PowRow P={P} n0={1} n1={16} fill={1} cellO={cellO} hi={hi} arrows={b === 6 && on(A, 'doubles6') ? { p: pp(A, 'doubles6', 1.2, 0, lin), from: 1, to: 13 } : null} />}
      </g>}
      {tag2O > 0.001 && !P && <Txt x={80} y={268} s={19} w={800} anchor="start" fill={SEC} o={tag2O}>page 2&apos;s table</Txt>}
      {tag11O > 0.001 && <Txt x={P ? 508 : 880} y={P ? 556 : 432} s={19} w={800} anchor="end" fill={SEC} o={tag11O}>page 11</Txt>}
      {stripO > 0.001 && <Txt x={P ? 40 : 80} y={P ? 280 : 266} s={20} w={800} anchor="start" o={stripO}>{typ('nine mask values', b === 7 ? tpc(A, 'nine7', 'nine mask values', 0.3) : 1)}</Txt>}
      {/* b7 nine masks + boundaries */}
      {maskO > 0.001 && <g opacity={maskO}>
        {MASK_NINE.map((v, i) => {
          const bx = P ? 36 + (i % 5) * 96 : 75 + i * 90, by = P ? mY + Math.floor(i / 5) * 78 : mY
          return <rect key={v} x={bx} y={by} width={P ? 84 : 80} height={P ? 44 : 48} rx="8" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="5 4" opacity={1 - rowO[i]} />
        })}
        {b === 7 && MASK_NINE.map((v, i) => {
          const k = bmp(A, 'ones7', 0.7, i * 0.08)
          if (k <= 0.001) return null
          const cx = P ? 36 + (i % 5) * 96 + 42 : 75 + i * 90 + 40, cy = (P ? mY + Math.floor(i / 5) * 78 : mY) - 16
          return <rect key={`on${v}`} x={cx - 14} y={cy - 14} width={28} height={26} rx="7" fill={WARN} opacity={0.4 * k} />
        })}
        <MaskLadder P={P} layout="row" y={mY} rowO={rowO} />
        {b === 7 && <Txt x={P ? 36 : 75} y={P ? 500 : 404} s={19} w={800} anchor="start" fill={SEC} o={pp(A, 'ones7', 0.3) * (1 - pp(A, 'boundary7', 0.4))}>{typ('↑ number of ones', tpc(A, 'ones7', '↑ number of ones'))}</Txt>}
      </g>}
      {line7O > 0.001 && <g opacity={line7O}>
        {b === 7 && [0, 64, 128, 192, 256].map((v, j) => { const k = bmp(A, 'multiple7', 0.7, j * 0.3); return k > 0.001 && <circle key={v} cx={G7.xOf(v)} cy={G7.y} r={12} fill={WARN} opacity={0.45 * k} /> })}
        <NumberLine P={P} at={nl7} range={[0, 256]} block={64} labels={[0, 64, 128, 192]} />
      </g>}
      {cdO > 0.001 && <Countdown P={P} o={cdO} drain={drain} reduced={A.reduced} />}
    </WorkoutFrame>
  )
}
const workLane = P => (P ? WORK.p : WORK.d)

// ======================================================================================================================
// p1 — Pattern 1: size for N hosts
// ======================================================================================================================
const P1_TWIN = 'A warehouse needs 3,000 hosts on one subnet.'
function p1Frame(A, P) {
  const b = A.b
  const l2 = latestTyped(A, [['500 hosts → prefix?', 'five0'], ['1,000 hosts → prefix?', 'thousand3'], ['30 PCs + the router → ?', 'trap4']])
  const l1 = build(A, [['How big a subnet for N hosts?', 'hosts0']])
  // phone: the answer lives in the card's third line
  const pAns = b === 2 ? build(A, [['→ /23', 'twentythree2'], [' · 255.255.', 'mask2'], ['254.0', 'fiftyfour2']]) : b === 3 ? build(A, [['→ /22', 'a22']]) : ''
  const worked = { lines: [{ t: l1 }, { t: l2 }], pLines: [{ t: l1 }, { t: l2 }, { t: pAns, mono: true }] }
  const tw1 = on(A, 'warehouse6') ? typ(P1_TWIN, tpc(A, 'warehouse6', P1_TWIN)) : ''
  const tq = build(A, [['Smallest prefix?', 'smallest6']])
  const [pa, pb] = split2(tw1, 29)
  const pAns2 = build(A, [['→ /20', 'twenty8'], [' · 255.255.240.0', 'mask8']])
  const twin = { lines: [{ t: tw1 }, { t: tq }], pLines: [{ t: pa }, { t: pb }, pAns2 ? { t: pAns2, mono: true } : { t: tq }] }
  return {
    chipP: pp(A, 'one0', 0.8, 0, lin),
    deck: deckFor(P, 1, on(A, 'one9')),
    card: cardFor(A, 'turn6', worked, twin),
    nums: nums3(A, {
      h: [{ cue: 'only1', state: 'lit' }, { cue: 'nine2', value: '= 9' }, { cue: 'h10', value: '= 10' }, { cue: 'trap4', state: 'q' }, { cue: 'twentyseven4', value: '= 5' }, { cue: 'twentysix5', value: '= 6' }, { cue: 'twentysix5', state: 'lit' }, { cue: 'turn6', state: 'q' }, { cue: 'twelve8', value: '= 12' }],
      b: [{ cue: 'only1', state: 'off' }, { cue: 'turn6', state: 'q' }, { cue: 'eleventh8', state: 'off' }],
      block: [{ cue: 'only1', state: 'off' }, { cue: 'turn6', state: 'q' }, { cue: 'eleventh8', state: 'off' }],
    }),
    captions: {},
  }
}
function P1({ A, P, twin }) {
  const b = A.b
  const wk = twin && twin.on ? 1 - clamp(twin.k / 0.8) : 1
  // the worked ladder (b1–b3)
  const ladO = b >= 1 && b <= 4 ? pp(A, 'smallest1', 0.4) * (1 - pp(A, 'trap4', 0.4)) : 0
  const row = (n, val, okCue, xCue, pCue, extra) => ({ n, val, p: pp(A, pCue, 0.5), ok: on(A, xCue) ? false : on(A, okCue) ? true : null, ...extra })
  const rowsW = [
    { n: 8, val: build(A, [['256 − 2', 'eighth1'], [' = 254', 'fiftyfour1']]), p: pp(A, 'eighth1', 0.5), ok: on(A, 'enough1') ? false : null },
    row(9, build(A, [['512 − 2', 'ninth2'], [' = 510', 'ten2']]), 'enough2', 'few3', 'ninth2'),
    { n: 10, val: build(A, [['1,024 − 2', 'tenth3'], [' = 1,022', 'twentytwo3']]), p: pp(A, 'tenth3', 0.5), ok: on(A, 'twentytwo3') ? true : null },
  ]
  const need = latest(A, [['500', 'least1'], ['1,000', 'thousand3']])
  const LX = P ? 40 : 80, LY = P ? 290 : 280, LW = P ? 380 : 360
  // the twin's ladder (b8–b9)
  const twO = b >= 8 ? pp(A, 'eleventh8', 0.4) : 0
  const rowsT = [
    { n: 11, val: typ('2,048 − 2 = 2,046', tpc(A, 'eleventh8', '2,048 − 2 = 2,046', 0, 14)), p: pp(A, 'eleventh8', 0.5), ok: on(A, 'few8') ? false : null },
    { n: 12, val: typ('4,096 − 2 = 4,094', tpc(A, 'twelfth8', '4,096 − 2 = 4,094', 0, 14)), p: pp(A, 'twelfth8', 0.5), ok: on(A, 'enough8') ? true : null },
  ]
  const rowY = i => LY + 30 + i * 40
  // the answer chip (desktop): /23 + mask (b2), /22 (b3), /20 + mask (b8)
  let ansP = '', ansM = '', ansO = 0
  if (b === 2 || b === 3) {
    ansO = pp(A, 'twentythree2', 0.4) * (1 - pp(A, 'trap4', 0.4))
    ansP = b === 2 ? (on(A, 'twentythree2') ? '/23' : '') : on(A, 'a22') ? '/22' : on(A, 'thousand3') ? '' : '/23'
    ansM = b === 2 ? build(A, [['255.255.', 'mask2'], ['254.0', 'fiftyfour2']]) : on(A, 'thousand3') ? '' : '255.255.254.0'
  } else if (b === 4) {
    ansO = 1 - pp(A, 'trap4', 0.4); ansP = '/22'
  } else if (b >= 8) {
    ansO = pp(A, 'twenty8', 0.4); ansP = '/20'; ansM = build(A, [['255.255.240.0', 'mask8']])
  }
  const ansK = b === 2 ? pp(A, 'twentythree2', 0.3) : b === 3 ? pp(A, 'a22', 0.3) : b >= 8 ? pp(A, 'twenty8', 0.3) : 1
  // the trap: the slot grid and the router (b4–b5)
  const gridO = (b === 4 || b === 5 || b === 6) ? pp(A, 'thirty4', 0.3) * wk : 0
  const grownP = b >= 5 ? pp(A, 'twentysix5', 0.6) : 0
  const slid = b >= 5 ? pp(A, 'twentysix5', 0.6, 0.5) : 0
  const grow = P ? { n: 62, cols: 8, cell: 34, gap: 4, p: grownP } : { n: 62, cols: 16, cell: 30, gap: 4, p: grownP }
  const router = P ? [440, 420] : [700, 372]
  const G2 = addrGridGeo(P, { n: 62, cols: grow.cols, kind: 'slot', cell: grow.cell, gap: grow.gap })
  const slot31 = G2.cells[30]
  const label = latest(A, [['/27 · 30 usable', 'twentyseven4'], ['/26 · 62', 'twentysix5']])
  const labelO = b === 5 && on(A, 'twentysix5') ? pp(A, 'twentysix5', 0.4, 0.4) : pp(A, 'twentyseven4', 0.4)
  const bumpK = b === 5 ? clamp(since(A, 'short5') / 0.3) : 0
  const xMark = b === 5 ? pp(A, 'short5', 0.3, 0.2) * (1 - pp(A, 'twentysix5', 0.3)) : 0
  const gwO = (b === 4 || b === 5) ? pp(A, 'gateway4', 0.4) * (1 - pp(A, 'twentysix5', 0.3)) : 0
  const qO = b === 4 ? pp(A, 'enough4', 0.3) : b === 5 ? 1 - pp(A, 'short5', 0.3) : 0
  const needChip = P ? [240, 279] : [740, 296]
  const needO = b === 5 ? pp(A, 'thirtyone5', 0.4) : b === 6 ? 1 : 0
  const glowR = b === 5 ? bmp(A, 'counted5', 1.4) : 0
  // the trap pill (top lane, amber)
  const trapT = on(A, 'habit5') ? 'count the gateway' : 'trap'
  const trapO = (b === 4 || b === 5 || b === 6) ? pp(A, 'trap4', 0.35) * wk : 0
  const trapPulse = b === 5 ? bmp(A, 'gateway5', 0.9) : 0
  // b9: the two rows pulse bottom to top; the dashed 3,000 line slides between them
  const rowPulse = i => (b === 9 ? bmp(A, 'climb9', 0.8, (1 - i) * 0.45) : 0)
  const passK = b === 9 ? pp(A, 'passed9', 0.7) : 0
  const passY = P ? LY + 30 + 20 - 7 : rowY(0) + 13
  return (
    <g data-obj="p1 stage">
      <PhoneDeck P={P} n={1} done={on(A, 'one9')} />
      {b === 0 && <SoftMark P={P} line={0} x={P ? 251 : 285} w={P ? 16 : 17} k={bmp(A, 'big0', 1.1)} />}
      {b === 6 && <SoftMark P={P} line={0} x={P ? 243 : 276} w={P ? 66 : 70} k={bmp(A, 'thousand6', 1.1)} />}
      {trapO > 0.001 && <g transform={`translate(${P ? 300 : 652} ${trapPulse > 0 ? -2 * trapPulse : 0})`}><Pill x={0} y={P ? 46 : 48} text={trapT} s={19} anchor={P ? 'middle' : 'end'} c={WARN} o={trapO} /></g>}
      {ladO > 0.001 && <PowLadder P={P} x={LX} y={LY} need={need} needO={pp(A, 'least1', 0.4)} headerO={1} rows={rowsW} w={LW} maxRows={2} o={ladO * wk} />}
      {twO > 0.001 && <g>
        {[0, 1].map(i => { const k = rowPulse(i); return k > 0.001 && <rect key={i} x={LX - 8} y={rowY(i) - 26} width={LW} height={34} rx="8" fill={WARN} opacity={0.25 * k} /> })}
        <PowLadder P={P} x={LX} y={LY} need="3,000" needO={1} rows={rowsT} w={LW} maxRows={2} o={twO} />
        {passK > 0.001 && <g opacity={passK}>
          <line x1={LX} y1={passY} x2={mix(LX, LX + LW + 2, passK)} y2={passY} stroke={WARN} strokeWidth="2.6" strokeDasharray="8 6" />
          <Txt x={mix(LX, LX + LW + 12, passK)} y={passY + 7} s={20} w={800} mono anchor="start">3,000</Txt>
        </g>}
      </g>}
      {!P && ansO > 0.001 && <g opacity={ansO * (b >= 8 ? 1 : wk)} data-obj="answer chip">
        <rect x={650} y={344} width={220} height={52} rx="14" fill="var(--surface)" stroke={ansP ? PRI : SEC} strokeWidth="2.4" strokeDasharray={ansP ? undefined : '7 5'} />
        <Txt x={760} y={380} s={28} w={900} mono o={ansK}>{ansP}</Txt>
        <Txt x={760} y={432} s={22} w={800} mono>{ansM}</Txt>
      </g>}
      {gridO > 0.001 && <g opacity={gridO}>
        {glowR > 0.001 && slot31 && <circle cx={slot31.cx} cy={slot31.cy} r={slot31.w * 0.8} fill={WARN} opacity={0.35 * glowR} />}
        <AddrGrid P={P} n={30} glyph="pc" filled={30 * pp(A, 'thirty4', 1.6, 0, lin)} label={label} labelO={labelO} grow={b >= 5 ? grow : undefined}
          outside={{ glyph: 'router', tone: slid > 0.5 ? null : 'amber', at: router, bump: bumpK, slideIn: slid, ok: slid > 0.98, o: pp(A, 'routers4', 0.4) }} />
        {xMark > 0.001 && <Mark kind="no" x={router[0] + 30} y={router[1] - 26} s={0.75} o={xMark} />}
        {qO > 0.001 && <Txt x={router[0]} y={router[1] - 34} s={30} w={900} o={qO}>?</Txt>}
        {gwO > 0.001 && <Txt x={router[0]} y={router[1] + (P ? 42 : 42)} s={19} w={800} o={gwO}>gateway</Txt>}
        <BoxChip x={needChip[0]} y={needChip[1] + 7} lines={['31 needed']} s={20} c={PRI} o={needO} anchor={P ? 'start' : 'middle'} />
      </g>}
    </g>
  )
}
P1.frame = p1Frame
registerWorkoutStage(1, P1)

// ======================================================================================================================
// p2 — Pattern 2: the block in the third octet
// ======================================================================================================================
const P2 = {
  d: { tiles: { x: 80, y: 318, tile: { w: 120, h: 56, gap: 28, font: 26 } }, bits: { mode: 'big8', x: 80, y: 400, cell: 48, gap: 8, placeS: 19, placeDy: 34 }, bits8: x => ({ mode: 'big8', x: 220, y: x, cell: 48, gap: 8 }) },
  p: { tiles: { x: 44, y: 325, tile: { w: 96, h: 50, gap: 16, font: 23 } }, bits: { mode: 'big8', x: 40, y: 410, cell: 46, gap: 6, placeS: 19, placeDy: 14 }, bits8: y => ({ mode: 'row8', x: 118, y, cell: 44, cellH: 40, gap: 4 }) },
}
function p2Frame(A, P) {
  const b = A.b
  const l1 = latestTyped(A, [['10.20.37.5/21', 'start0'], ['', 'quickly9'], ['172.30.200.9/19', 'hundred9']])
  const l2 = b <= 8
    ? latestTyped(A, [['Network, first, last, broadcast?', 'network0'], ['mask 255.255.248.0', 'block3', 0.45]])
    : latestTyped(A, [['mask 255.255.224.0', 'twentyfour9']])
  const l2mono = b >= 3
  const worked = { lines: [{ t: l1, mono: true }, { t: l2, mono: l2mono }], pLines: [{ t: l1, mono: true }, { t: l2, mono: l2mono }] }
  const t1 = latestTyped(A, [['10.60.93.14/22', 'ten11']])
  const t2 = latestTyped(A, [['Network and broadcast?', 'network11'], ['mask 255.255.252.0', 'fiftytwo13']])
  const t2mono = on(A, 'fiftytwo13')
  const twin = { lines: [{ t: t1, mono: true }, { t: t2, mono: t2mono }], pLines: [{ t: t1, mono: true }, { t: t2, mono: t2mono }] }
  const capH = b >= 7 && b <= 8 && on(A, 'h7') ? { text: P ? 'h = 32 − 21' : '32 − 21', p: tpc(A, 'h7', '32 − 21'), o: P ? 1 - pp(A, 'host8', 0.3) : 1 } : null
  return {
    deck: deckFor(P, 2, on(A, 'card14')),
    card: cardFor(A, 'turn11', worked, twin),
    nums: nums3(A, {
      h: [{ cue: 'h7', state: 'lit' }, { cue: 'eleven7', value: '= 11' }, { cue: 'quickly9', state: 'off' }, { cue: 'turn11', state: 'q' }, { cue: 'four13', state: 'off' }],
      b: [{ cue: 'eight3', state: 'off' }, { cue: 'turn11', state: 'q' }, { cue: 'four13', state: 'off' }],
      block: [{ cue: 'block2', state: 'lit' }, { cue: 'block3', state: 'lit' }, { cue: 'eight3', value: '= 8' }, { cue: 'quickly9', state: 'q' }, { cue: 'block10', value: '= 32' }, { cue: 'turn11', state: 'q' }, { cue: 'four13', value: '= 4' }],
    }),
    captions: capH ? { h: capH } : {},
  }
}
function P2Stage({ A, P, twin }) {
  const b = A.b
  const C = P ? P2.p : P2.d
  const SPL = workLane(P).split
  const wk = twin && twin.on ? 1 - clamp(twin.k / 0.8) : 1
  // ---- stage A: mask tiles + bits (b1–b3)
  const tilesO = b >= 1 && b <= 3 ? pp(A, 'mask1', 0.4) * (1 - pp(A, 'block3', 0.4)) : 0
  const TG = addrTilesGeo(P, { anchor: 'start', ...C.tiles })
  const oct = [['255', 'm1'], ['255', 'm2'], ['248', 'fortyeight2'], ['0', 'zero1']]
  const octets = oct.map(([v, k]) => (on(A, k) ? v : null))
  const tileO = oct.map(([, k]) => pp(A, k, 0.3))
  const boxGlow = [bmp(A, 'eight1', 1.3), bmp(A, 'e2', 1.3), bmp(A, 'five1', 1.3), 0]
  const bitsO = b >= 1 && b <= 3 ? pp(A, 'ones1', 0.3) * (1 - pp(A, 'block3', 0.4)) : 0
  const placeCues = ['twentyeight2', 'sixtyfour2', 'thirtytwo2', 'sixteen2', 'eight2']
  const placeHi = placeCues.map((k, i) => (on(A, k) ? i : -1)).filter(i => i >= 0)
  const fiveGlow = b === 2 ? pp(A, 'five2', 0.3) * (1 - pp(A, 'fortyeight2', 0.4)) : 0
  const bState = {}
  for (let i = 0; i < 5; i++) bState[i] = { hi: fiveGlow }
  const split = b <= 3 ? build(A, [['21 = 8', 'eight1'], [' + 8', 'e2'], [' + 5', 'five1'], [' → 3rd octet', 'third2']]) : b <= 10 ? build(A, [['19 = 8 + 8 + 3', 'n19']]) : build(A, [['22 = 8 + 8 + 6', 'twentytwo13']])
  const splitO = b <= 3 ? 1 - pp(A, 'block3', 0.4) : b <= 10 ? 1 - pp(A, 'block10', 0.4) : (1 - 0.65 * pp(A, 'quick13', 0.4)) * (1 - pp(A, 'goes13', 0.3))
  // b13: the divide shortcut replaces the split chip ("93 ÷ 4 = 23 r 1 → 23 × 4 = 92"); on desktop it sits right of the
  // markers' lane so the hop dot (x 80–480) never crosses it; on phones it leaves when the hop starts
  const divide = b >= 13 ? build(A, [['93 ÷ 4 = 23 r 1', 'goes13'], [' → 23 × 4 = 92', 'fours13']]) : ''
  const divideO = b === 13 ? pp(A, 'goes13', 0.3) * (P ? 1 - pp(A, 'ninetythree13', 0.3) : 1) : b === 14 && !P ? 1 - pp(A, 'less14', 0.4) : 0
  const flyP = b === 3 ? pp(A, 'block3', 0.6, 0, lin) : 0
  // ---- stage B: the number line
  let nl = null
  if (b >= 3 && b <= 8) {
    const zero = pp(A, 'zero3', 0.3), t8 = pp(A, 't8', 0.3), t16 = pp(A, 'sixteen3', 0.3), t24 = pp(A, 'twentyfour3', 0.3), t32 = pp(A, 'thirtytwo3', 0.3), t40 = pp(A, 'forty3', 0.3)
    nl = {
      at: P ? { x0: 140, x1: 496, y: 350 } : { x0: 80, x1: 880, y: 340 },
      window: P ? [16, 48] : [0, 48], block: 8,
      ticks: { 0: zero, 8: t8, 16: t16, 24: t24, 32: t32, 40: t40, 48: t40 }, labels: 'all',
      stubs: P ? null : { right: [['…', t40]] },
      lstub: P ? [['0', zero], [' · 8 …', t8]] : null,
      o: pp(A, 'third3', 0.4) * (1 - pp(A, 'host8', 0.4)),
      marker: { v: 37, label: '37', o: pp(A, 'thirtyseven4', 0.3), drop: pp(A, 'thirtyseven4', 0.5) },
      band: [32, 40], bandO: pp(A, 'starts4', 0.4),
      endTags: [{ v: 32, text: 'network starts', o: pp(A, 'starts4', 0.4) * (1 - pp(A, 'broadcast6', 0.4)) }, { v: 40, text: 'next block', o: pp(A, 'next6', 0.4) }],
      pulses: [[32, bmp(A, 'between4', 1.0)], [40, Math.max(bmp(A, 'between4', 1.0), bmp(A, 'forty6', 1.0))]],
    }
  } else if (b >= 9 && b <= 10) {
    nl = {
      at: P ? { x0: 44, x1: 496, y: 350 } : { x0: 80, x1: 880, y: 340 },
      window: [160, 256], block: 32, ticks: pp(A, 'block10', 0.8, 0, lin), labels: 'all',
      o: pp(A, 'block10', 0.4) * wk,
      marker: { v: 200, label: '200', o: pp(A, 'hundred10', 0.3), drop: pp(A, 'hundred10', 0.5) },
      band: [192, 224], bandO: pp(A, 'ninetytwo10', 0.4),
      endTags: [{ v: 224, text: 'next block', o: pp(A, 'less10', 0.4) }],
    }
  } else if (b >= 13) {
    const landed = on(A, 'ninetytwo13')
    nl = {
      at: P ? { x0: 44, x1: 496, y: 350 } : { x0: 80, x1: 880, y: 340 },
      window: [84, 100], block: 4, ticks: pp(A, 'third13', 0.6, 0, lin), labels: 'all',
      o: pp(A, 'third13', 0.4),
      hop: on(A, 'ninetythree13') && !landed ? { stops: [84, 88, 92], p: pp(A, 'ninetythree13', 1.3, 0, lin) } : null,
      marker: { v: 93, label: '93', o: pp(A, 'ninetytwo13', 0.25), drop: pp(A, 'ninetytwo13', 0.4) },
      band: [92, 96], bandO: pp(A, 'ninetytwo13', 0.4, 0.2),
      endTags: [{ v: 96, text: 'next block', o: pp(A, 'less14', 0.4) }],
      pulses: b === 14 ? [84, 88, 92].map((v, j) => [v, bmp(A, 'counting14', 0.7, j * 0.4)]) : [],
    }
  }
  const NG = nl ? blockGeo({ P, at: nl.at, window: nl.window }) : null
  // ---- stage C: answer rows
  const aw = WORK.d.answers
  let rows = [], rowsO = 0, tags = []
  if (b <= 8) {
    rowsO = b === 0 ? pp(A, 'network0', 0.4) : b === 1 ? 1 - pp(A, 'mask1', 0.4) : b >= 5 ? pp(A, 'build5', 0.4) * (1 - pp(A, 'quickly9', 0.4)) : 0
    const netV = on(A, 'copies5') ? build(A, [['10.20', 'copies5', 0.5], ['.32', 'thirtytwo5'], ['.0', 'zero5']]) || '?' : '?'
    const bcV = on(A, 'thirtynine6') ? build(A, [['10.20.39', 'thirtynine6'], ['.255', 'fiftyfive6']]) : '?'
    const fV = on(A, 'first7') ? build(A, [['10.20.32.1', 'first7']]) : '?'
    const lV = on(A, 'last7') ? build(A, [['10.20.39', 'last7'], ['.254', 'fiftyfour7']]) : '?'
    const bcHi = pp(A, 'broadcast6', 0.3) * (1 - pp(A, 'ten6', 0.4))
    rows = [
      { label: 'Network', value: netV, hi: bmp(A, 'net', 1.2), ...(P ? { y: 430 } : {}) },
      { label: 'Broadcast', value: bcV, hi: bcHi, ...(P ? { y: 544 } : {}) },
      { label: 'First usable', value: fV, ...(P ? { y: 468 } : {}) },
      { label: 'Last usable', value: lV, ...(P ? { y: 506 } : {}) },
      { label: 'Hosts', value: '2,046', o: pp(A, 'fortysix7', 0.4), ...(P ? { y: 582 } : {}) },
    ]
    tags = [
      { y: 430, col: 0, value: '10.20.32.0', ok: pp(A, 'net', 0.3) },
      { y: P ? 544 : 470, col: 0, value: '10.20.39.255', ok: pp(A, 'ten6', 0.3), text: 'all ones', textO: pp(A, 'ones6', 0.3) },
    ]
  } else if (b <= 10) {
    rowsO = pp(A, 'quickly9', 0.4, 0.4) * wk
    rows = [
      { label: 'Network', value: on(A, 'network10') ? build(A, [['172.30.192.0', 'network10']]) : '?', ...(P ? { y: 430 } : {}) },
      { label: 'Broadcast', value: on(A, 'twentythree10') ? build(A, [['172.30.223', 'twentythree10'], ['.255', 'fiftyfive10']]) : '?', hi: pp(A, 'broadcast10', 0.3) * (1 - pp(A, 'fiftyfive10', 0.4, 0.6)), ...(P ? { y: 468 } : {}) },
    ]
  } else {
    rowsO = pp(A, 'network11', 0.4)
    rows = [
      { label: 'Network', value: on(A, 'network14') ? build(A, [['10.60.92.0', 'network14']]) : '?', ...(P ? { y: 430 } : {}) },
      { label: 'Broadcast', value: on(A, 'ninetyfive14') ? build(A, [['10.60.95', 'ninetyfive14'], ['.255', 'fiftyfive14']]) : '?', hi: pp(A, 'broadcast14', 0.3) * (1 - pp(A, 'fiftyfive14', 0.4, 0.6)), ...(P ? { y: 468 } : {}) },
    ]
  }
  // ---- "10.20" flies from the card into the Network row (b5)
  const copyGlow = b === 5 ? bmp(A, 'copies5', 1.0) : 0
  const copyFly = b === 5 ? pp(A, 'copies5', 0.6, 0.1, lin) : 0
  // ---- b8: why 0 and 255: two bit rows
  const whyO = b === 8 ? pp(A, 'why8', 0.3) : 0
  const lastO = b === 8 ? pp(A, 'last8', 0.3) : 0
  const b8O = b === 8 ? pp(A, 'host8', 0.4) : 0
  const g8a = bitGeo(P, C.bits8(P ? 300 : 272)), g8b = bitGeo(P, C.bits8(P ? 372 : 352))
  const netRowY = 430, bcRowY = P ? 544 : 470
  const vx = valX(P, 0)
  const cw = P ? 12.6 : 13.2
  return (
    <g data-obj="p2 stage">
      <PhoneDeck P={P} n={2} done={on(A, 'card14')} />
      <g opacity={wk}>
        {/* stage A */}
        {tilesO > 0.001 && <g opacity={tilesO}>
          {TG.tiles.map((t, i) => <Glow key={i} x={t.x} y={t.y} w={t.w} h={t.h} k={boxGlow[i]} />)}
          <AddrTiles P={P} anchor="start" {...C.tiles} octets={octets} tileO={tileO} dashed={on(A, 'not') ? [0, 1, 3] : []} amber={on(A, 'third2') ? [2] : []} />
        </g>}
        {bitsO > 0.001 && <BitCells P={P} g={C.bits} bits="11111000" typeP={pp(A, 'ones1', 1.0, 0, lin)} state={bState} place={pp(A, 'five2', 0.4)} placeHi={placeHi} sum="= 248" sumO={tpc(A, 'fortyeight2', '= 248')} sumAt="right" o={bitsO} />}
        <Flyer text="255.255.248.0" from={[TG.x0, TG.y + 8]} to={[(P ? 40 : 64) + 5 * cw, P ? 134 : 138]} p={flyP} s={P ? 21 : 22} />
        {/* b4: the card's 37 */}
        {b === 4 && <CardMark P={P} line={0} from={6} len={2} o={pp(A, 'which4', 0.3)} />}
        {/* b5: the card's 10.20 */}
        {copyGlow > 0.001 && <CardMark P={P} line={0} from={0} len={5} o={copyGlow} c={WARN} fill={1} />}
        <Flyer text="10.20" from={[P ? 40 : 64, P ? 104 : 106]} to={[vx, netRowY]} p={copyFly} s={P ? 21 : 22} />
      </g>
      <SplitChip x={SPL[0]} y={SPL[1]} text={split} o={splitO * (b >= 11 ? 1 : wk)} />
      <SplitChip x={P ? SPL[0] : 560} y={SPL[1]} text={divide} o={divideO} />
      {nl && nl.o > 0.001 && <g opacity={b >= 11 ? 1 : wk}>
        {nl.lstub && NG && <LeftStub G={NG} parts={nl.lstub} />}
        {(nl.pulses || []).map(([v, k], j) => k > 0.001 && <circle key={j} cx={NG.xOf(v)} cy={NG.y} r={13} fill={WARN} opacity={0.45 * k * nl.o} />)}
        <NumberLine P={P} {...nl} octetLabel="3rd octet" octetAt="end-lane" />
      </g>}
      {/* answers */}
      {rowsO > 0.001 && <g opacity={b >= 11 ? 1 : wk}>
        <AnswerRows P={P} rows={rows} o={rowsO} />
        {tags.map((t, i) => <g key={i} opacity={rowsO}><RowTag P={P} x={WORK.d.answers.x} y={t.y} value={t.value} ok={t.ok} text={t.text} textO={t.textO} /></g>)}
        {lastO > 0.001 && <g opacity={lastO * (1 - pp(A, 'quickly9', 0.3))}>
          <Outline x={vx + 9 * cw - 4} y={netRowY - 20} w={cw + 8} h={28} />
          <Outline x={vx + 9 * cw - 4} y={bcRowY - 20} w={3 * cw + 8} h={28} />
        </g>}
      </g>}
      {whyO > 0.001 && <Txt x={P ? 470 : 892} y={P ? 494 : 462} s={36} w={900} o={whyO * (1 - pp(A, 'quickly9', 0.3))}>?</Txt>}
      {b8O > 0.001 && <g opacity={b8O * (1 - pp(A, 'quickly9', 0.4))}>
        <BitCells P={P} geo={g8a} bits={on(A, 'off8') ? '00000000' : null} typeP={pp(A, 'off8', 0.6, 0, lin)} label="network" />
        <BitCells P={P} geo={g8b} bits={on(A, 'on8') ? '11111111' : null} typeP={pp(A, 'on8', 0.6, 0, lin)} label="broadcast" />
      </g>}
    </g>
  )
}
P2Stage.frame = p2Frame
registerWorkoutStage(2, P2Stage)

// ======================================================================================================================
// p3 — Pattern 3: the second octet, or no block
// ======================================================================================================================
function p3Frame(A, P) {
  const b = A.b
  const l1 = latestTyped(A, [['10.100.5.1/12', 'ten0'], ['every mask octet 255 or 0?', 'every6'], ['172.20.9.9/16', 'nine6']])
  const l1mono = !(b === 6 && on(A, 'every6') && !on(A, 'nine6'))
  let l2 = ''
  if (b <= 3) l2 = latestTyped(A, [['mask 255.240.0.0', 'sixteen1', 0.45]])
  else if (b === 4) l2 = on(A, 'range4') ? build(A, [['172.16.0.0/12', 'range4'], [' · private (RFC1918)', 'private4']]) : 'mask 255.240.0.0'
  else if (b === 5) l2 = build(A, [['carrier-grade NAT', 'carriergrade5'], [': 100.64.0.0', 'sixtyfour5'], ['/10', 'ten5']])
  else l2 = on(A, 'nine6') ? typ('mask 255.255.0.0', tpc(A, 'nine6', 'mask 255.255.0.0', 0.5)) : ''
  // b4–b5: the 10.100 example steps back while the range examples use line 2
  const l1c = (b === 4 && on(A, 'private4')) || b === 5 ? KIT.tint('var(--text-primary)', 40) : undefined
  const worked = { lines: [{ t: l1, mono: l1mono, c: l1c }, { t: l2, mono: true }], pLines: [{ t: l1, mono: l1mono, c: l1c }, { t: l2, mono: true }] }
  const t1 = latestTyped(A, [['10.77.200.3/11', 'ten7']])
  const t2 = latestTyped(A, [['Network and broadcast?', 'network7'], ['mask 255.224.0.0', 'twentyfour9']])
  const twin = { lines: [{ t: t1, mono: true }, { t: t2, mono: on(A, 'twentyfour9') }], pLines: [{ t: t1, mono: true }, { t: t2, mono: on(A, 'twentyfour9') }] }
  const capK = b === 6 && on(A, 'block6') ? { text: '255s and 0s only', p: tpc(A, 'block6', '255s and 0s only'), o: 1 } : null
  return {
    deck: deckFor(P, 3, on(A, 'host10')),
    card: cardFor(A, 'turn7', worked, twin),
    nums: nums3(A, {
      h: [{ cue: 'sixteen1', state: 'off' }, { cue: 'turn7', state: 'q' }, { cue: 'block9', state: 'off' }],
      b: [{ cue: 'sixteen1', state: 'off' }, { cue: 'turn7', state: 'q' }, { cue: 'block9', state: 'off' }],
      block: [{ cue: 'second1', state: 'lit' }, { cue: 'sixteen1', value: '= 16' }, { cue: 'carriergrade5', state: 'q' }, { cue: 'b64', value: '= 64' }, { cue: 'every6', state: 'q' }, { cue: 'block6', value: 'none' }, { cue: 'turn7', state: 'q' }, { cue: 'block9', value: '= 32' }],
    }),
    captions: capK ? { block: capK } : {},
  }
}
function P3Stage({ A, P, twin }) {
  const b = A.b
  const SPL = workLane(P).split
  const wk = twin && twin.on ? 1 - clamp(twin.k / 0.8) : 1
  const tiles = P ? { x: 44, y: 325, tile: { w: 96, h: 50, gap: 16, font: 23 } } : { x: 80, y: 318, tile: { w: 120, h: 56, gap: 28, font: 26 } }
  const TG = addrTilesGeo(P, { anchor: 'start', ...tiles })
  const cw = P ? 12.6 : 13.2
  // ---- b0–b2: the mask tiles
  const tilesO = b <= 2 ? pp(A, 'left0', 0.4) * (1 - pp(A, 'sixteens2', 0.4)) : 0
  const slideK = b === 0 ? pp(A, 'left0', 0.6, 0.2) : 1
  const slideO = b === 0 ? pp(A, 'left0', 0.3) * (1 - pp(A, 'left0', 0.4, 1.1)) : 0
  const t2 = TG.tiles[2], t1 = TG.tiles[1]
  const oct = [['255', 'ff1'], ['240', 'forty1'], ['0', 'zero1'], ['0', 'zero1']]
  const tag2 = latest(A, [['4 ones', 'four1'], ['2nd octet', 'second1']])
  // ---- b6: the /16 tiles: mask → address
  const t6O = b === 6 ? pp(A, 'every6', 0.4) : 0
  const keepK = b === 6 ? pp(A, 'keep6', 0.6) : 0
  const keepGlow = b === 6 ? pp(A, 'keep6', 0.3) * (1 - pp(A, 'keep6', 0.5, 2.4)) : 0
  // ---- split chips
  let split = '', splitO = 0
  if (b <= 2) { split = build(A, [['12 = 8 + 4', 'twelve1']]); splitO = 1 - pp(A, 'sixteens2', 0.4) }
  else if (b === 5) {
    split = on(A, 'plus5') ? build(A, [['10 = 8 + 2', 'plus5'], [' → 255.192.0.0', 'ninetytwo5']]) : build(A, [['provider ↔ customers', 'providers5'], [' · their NAT', 'own5']])
    splitO = on(A, 'plus5') ? pp(A, 'plus5', 0.3) : 1
  }
  else if (b >= 9) { split = build(A, [['11 = 8 + 3', 'eleven9']]); splitO = 1 - pp(A, 'block9', 0.4) }
  const flyP = b === 1 ? pp(A, 'sixteen1', 0.6, 0, lin) : 0
  // ---- the number line (b2–b5; twin b9–b10); nl2 = b5's /10 axis
  let nl = null, nl2 = null
  if (b >= 2 && b <= 5) {
    const same = b === 4 ? (on(A, 'same4') ? 1 : 0) : b >= 5 ? 1 : 0
    const wide = b === 5 ? pp(A, 'b64', 0.7) : 0
    let win = P ? [mix(64, 0, same), mix(128, 48, same)] : [0, mix(128, 48, same)]
    if (b === 5) win = [0, 48]
    const x0 = P ? (b >= 4 ? mix(256, 44, same) : 256) : 80
    const tk = k => (b === 2 ? pp(A, k, 0.3) : 1)
    const blk = 16
    let band = [96, 112], bandO = b === 2 ? pp(A, 'starts2', 0.4) : b === 3 ? 1 : b === 4 ? 1 - pp(A, 'private4', 0.4) : 0
    let endTags = b === 3 ? [{ v: 112, text: 'next block', o: pp(A, 'broadcast3', 0.4) }] : []
    if (b === 4 && on(A, 'starts4')) { band = [16, 32]; bandO = pp(A, 'starts4', 0.4) }
    if (b === 4) endTags = [{ v: 31, text: build(A, [['16 + 16 − 1', 'minus4'], [' = 31', 'thirtyone4']]), o: pp(A, 'minus4', 0.3) }]
    if (b === 5) { band = [16, 32]; bandO = 1; endTags = [{ v: 31, text: '16 + 16 − 1 = 31', o: 1 }] }
    nl = {
      at: P ? { x0, x1: 496, y: 350 } : { x0: 80, x1: 880, y: 340 }, window: win, block: blk,
      ticks: b === 2 ? { 0: tk('zero2'), 16: tk('sixteen2'), 32: tk('thirtytwo2'), 48: tk('fortyeight2'), 64: tk('sixtyfour2'), 80: tk('eighty2'), 96: tk('ninetysix2'), 112: tk('twelve2'), 128: tk('twelve2') } : 1,
      labels: P ? 'auto' : 'all',
      lstub: P && b <= 4 ? [['0', tk('zero2') * (1 - same)], [' · 16', tk('sixteen2') * (1 - same)], [' · 32', tk('thirtytwo2') * (1 - same)], [' · 48 …', tk('fortyeight2') * (1 - same)]] : null,
      o: (b === 2 ? pp(A, 'sixteens2', 0.4) : 1) * (b === 4 ? (on(A, 'same4') ? pp(A, 'same4', 0.4) : 1 - pp(A, 'private4', 0.4)) : 1) * (b === 5 ? 1 - pp(A, 'carriergrade5', 0.4) : 1),
      marker: b <= 4 && !(b === 4 && on(A, 'same4')) ? { v: 100, label: '100', o: pp(A, 'hundred2', 0.3) * (b === 4 ? 1 - pp(A, 'private4', 0.4) : 1), drop: pp(A, 'hundred2', 0.5) } : null,
      band, bandO, endTags,
    }
    if (b === 5) {
      nl2 = {
        at: P ? { x0: 44, x1: 496, y: 350 } : { x0: 80, x1: 880, y: 340 }, window: [0, 192], block: 64,
        ticks: pp(A, 'ten5', 0.8, 0, lin), labels: 'all',
        o: pp(A, 'ten5', 0.4) * (1 - pp(A, 'every6', 0.4)),
        band: [64, 128], bandO: pp(A, 'b64', 0.4),
      }
    }
  } else if (b >= 9) {
    const landed = pp(A, 'seventyseven9', 0.4, 1.2)
    nl = {
      at: P ? { x0: 44, x1: 496, y: 350 } : { x0: 80, x1: 880, y: 340 }, window: [0, 128], block: 32,
      ticks: b === 9 ? { 0: pp(A, 't0', 0.3), 32: pp(A, 't32', 0.3), 64: pp(A, 'sixtyfour9', 0.3), 96: pp(A, 'ninetysix9', 0.3), 128: pp(A, 'ninetysix9', 0.3) } : 1,
      labels: 'all', o: pp(A, 'block9', 0.4),
      hop: b === 9 && on(A, 'seventyseven9') && landed < 0.5 ? { stops: [0, 32, 64], p: pp(A, 'seventyseven9', 1.2, 0, lin) } : null,
      marker: { v: 77, label: '77', o: landed, drop: landed },
      band: [64, 96], bandO: pp(A, 'seventyseven9', 0.4, 1.4),
    }
  }
  // ---- answer rows: Network + Broadcast (desktop one row, two columns)
  const r2 = (net, bc, bcHi) => [{ label: 'Network', value: net, ...(P ? { y: 430 } : { y: 430, col: 0 }) }, { label: 'Broadcast', value: bc, hi: bcHi, ...(P ? { y: 468 } : { y: 430, col: 1 }) }]
  let rows = [], rowsO = 0, okBc = 0
  if (b === 3) {
    rowsO = pp(A, 'network3', 0.4)
    rows = r2(build(A, [['10.96.0.0', 'network3']]) || '?', on(A, 'eleven3') ? build(A, [['10.111', 'eleven3'], ['.255.255', 'fiftyfives3']]) : '?', pp(A, 'broadcast3', 0.3) * (1 - pp(A, 'bc', 0.4)))
    okBc = pp(A, 'bc', 0.3)
  } else if (b === 4) {
    rowsO = 1 - pp(A, 'explains4', 0.4)
    rows = r2('10.96.0.0', '10.111.255.255', 0); okBc = 1
  } else if (b === 6) {
    rowsO = pp(A, 'zeros6', 0.4)
    rows = r2(build(A, [['172.20.0.0', 'zeros6']]), on(A, 'broadcast6') ? build(A, [['172.20.255.255', 'broadcast6']]) : '?', 0)
  } else if (b >= 7) {
    rowsO = b === 7 ? pp(A, 'network7', 0.4) : b === 8 ? 1 - pp(A, 'cd8', 0.3) : b === 9 ? pp(A, 'eleven9', 0.3) : 1
    rows = r2(b === 10 ? build(A, [['10.64.0.0', 'network10']]) || '?' : '?', b === 10 && on(A, 'ninetyfive10') ? build(A, [['10.95', 'ninetyfive10'], ['.255.255', 'fiftyfive10']]) : '?', b === 10 ? pp(A, 'broadcast10', 0.3) * (1 - pp(A, 'fiftyfive10', 0.4, 0.8)) : 0)
  }
  const afterK = b === 3 ? bmp(A, 'after3', 1.2) : 0
  // ---- range chips (b4–b5)
  const range = b === 4 || (b === 5 && !on(A, 'twentyseven5')) ? ['172.16.0.0 – 172.31.255.255', b === 4 ? pp(A, 'runs4', 0.4) : 1 - pp(A, 'carriergrade5', 0.4), ['172.16.0.0 –', '172.31.255.255']]
    : b === 5 ? ['100.64.0.0 – 100.127.255.255', pp(A, 'twentyseven5', 0.4), ['100.64.0.0 –', '100.127.255.255']] : null
  const rangeO = b === 4 ? 1 : b === 5 ? 1 : 0
  const noBlockO = b === 6 ? pp(A, 'eight6', 0.4) : 0
  // ---- b10: the card's 200, .200.3 and 77; the host-bits tag
  const cardGlow = b === 10 ? bmp(A, 'notice10', 1.4) : 0
  const tagHost = b === 10 ? build(A, [['→ after it: host bits', 'host10']]) : ''
  return (
    <g data-obj="p3 stage">
      <PhoneDeck P={P} n={3} done={on(A, 'host10')} />
      <g opacity={wk}>
        {tilesO > 0.001 && <g opacity={tilesO}>
          <AddrTiles P={P} anchor="start" {...tiles} octets={oct.map(([v, k]) => (on(A, k) ? v : null))} tileO={oct.map(([, k]) => pp(A, k, 0.3))} amber={on(A, 'second1') ? [1] : []} tags={tag2 ? [{ i: 1, text: tag2, o: pp(A, 'four1', 0.3) }] : []} />
          {slideO > 0.001 && <rect x={mix(t2.x, t1.x, easeInOut(slideK)) - 4} y={t2.y - 4} width={t2.w + 8} height={t2.h + 8} rx="10" fill="none" stroke={WARN} strokeWidth="3.4" opacity={slideO} />}
        </g>}
        <Flyer text="255.240.0.0" from={[TG.x0, TG.y + 8]} to={[(P ? 40 : 64) + 5 * cw, P ? 134 : 138]} p={flyP} s={P ? 21 : 22} />
        {t6O > 0.001 && <g opacity={t6O}>
          {[0, 1].map(i => <Glow key={i} x={TG.tiles[i].x} y={TG.tiles[i].y} w={TG.tiles[i].w} h={TG.tiles[i].h} k={keepGlow} />)}
          <AddrTiles P={P} anchor="start" {...tiles} octets={[['255', '172', keepK], ['255', '20', keepK], ['0', '', keepK], ['0', '', keepK]]} dashed={keepK > 0.5 ? [2, 3] : []} />
          <Txt x={(TG.x0 + TG.tiles[3].x + TG.tiles[3].w) / 2} y={TG.bottom + 26} s={19} w={800} fill={SEC} o={1 - pp(A, 'nine6', 0.4)}>e.g. 255.255.0.0</Txt>
        </g>}
        {range && rangeO > 0.001 && (P
          ? <BoxChip x={270} y={440} lines={range[2]} s={20} mono o={range[1] * (b === 5 ? 1 - pp(A, 'every6', 0.4) : 1)} />
          : <BoxChip x={480} y={457} lines={[range[0]]} s={20} mono o={range[1] * (b === 5 ? 1 - pp(A, 'every6', 0.4) : 1)} />)}
        {noBlockO > 0.001 && <BoxChip x={P ? 40 : 80} y={P ? 527 : 500} lines={['/8 · /16 · /24: no block']} s={20} anchor="start" c={PRI} o={noBlockO} />}
      </g>
      <SplitChip x={SPL[0]} y={SPL[1]} text={split} o={splitO * (b >= 9 ? 1 : wk)} />
      {nl && nl.o > 0.001 && <g opacity={b >= 9 ? 1 : wk}>
        {nl.lstub && <g opacity={nl.o}><LeftStub G={blockGeo({ P, at: nl.at, window: nl.window })} parts={nl.lstub} /></g>}
        <NumberLine P={P} {...nl} octetLabel="2nd octet" octetAt="end-lane" />
        {tagHost && <Txt x={P ? 134 : 200} y={P ? 404 : 400} s={19} w={800} anchor="start">{tagHost}</Txt>}
      </g>}
      {nl2 && nl2.o > 0.001 && <NumberLine P={P} {...nl2} octetLabel="2nd octet" octetAt="end-lane" />}
      {rowsO > 0.001 && <g opacity={b >= 7 ? 1 : wk}>
        {afterK > 0.001 && <Glow x={valX(P, 0) + 5 * cw - 2} y={430 - 21} w={4 * cw + 4} h={27} k={afterK} />}
        <AnswerRows P={P} rows={rows} o={rowsO} />
        {okBc > 0.001 && <g opacity={rowsO}>{P
          ? <RowTag P={P} y={468} value="10.111.255.255" ok={okBc} />
          : <Mark kind="ok" x={WORK.d.answers.x2 + 150 + tw('10.111.255.255', 22, 0.6) + 26} y={423} s={0.7} o={okBc} />}</g>}
      </g>}
      {/* b10 card marks */}
      {b === 10 && <g>
        {cardGlow > 0.001 && <rect x={P ? 20 : 36} y={P ? 70 : 72} width={P ? 500 : 888} height={P ? 118 : 88} rx="15" fill="none" stroke={WARN} strokeWidth="6" opacity={0.4 * cardGlow} />}
        <CardMark P={P} line={0} from={6} len={3} o={bmp(A, 'hundred10', 1.0)} c={WARN} fill={1} />
        <CardMark P={P} line={0} from={6} len={5} o={pp(A, 'matter10', 0.3)} c={WARN} />
        <CardMark P={P} line={0} from={3} len={2} o={pp(A, 'second10', 0.3)} />
      </g>}
    </g>
  )
}
P3Stage.frame = p3Frame
registerWorkoutStage(3, P3Stage)

registerAnims({
  'workout-open': WorkoutOpen,
  'workout-kit': WorkoutKit,
})
