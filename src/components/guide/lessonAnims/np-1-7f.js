'use client'
// Chapter 1.7 Part 3 ("Subnetting workout"): the workout-card stages for patterns 4–7 (docs/video-plans/network-plus-1-7c.md,
// APPROVED v3, scenes 9–12 + "Drawings" / "Work-area lanes"). Each stage is registered with registerWorkoutStage(n, Stage)
// from np-1-7w.js; the `workout-card` shell draws the WorkoutFrame, flips the card for the twin and runs the countdown.
// Every stage also defines Stage.frame() for its typed ProblemCard lines, the captions under the ThreeNums chips and the
// deck's ✓ (the shell merges them over the scene's visual). The work area fades out on the twin cue (twin.k).
// - p4 a dotted mask: MaskLadder row (ones counts), the split chip, a 3rd-octet NumberLine, BitCells big8 rows (250, the
//   model mask octet, 236) and AnswerRows
// - p5 is it usable?: a NumberLine 4–16 with minor ticks that eases to 8–12 and becomes the pieces strip, AnswerRows
// - p6 counting subnets: SplitBar (16 / 128 / 8 pieces), tags, the ✕ "4,096" chip, AnswerRows
// - p7 subnets and hosts together: TwoSides (the part-only gauge rows), PowLadder, SplitBar with `spare` and `extra`
import { KIT } from '@/components/guide/LessonAnims'
import { Lt } from '@/components/guide/lessonAnims/np-1-6'
import { BitCells, bitGeo, NumberLine, SplitBar, MaskLadder, MASK_NINE, PowLadder, Mark, blockGeo, tw, typ, WARN, pow, NET } from '@/components/guide/lessonAnims/np-1-7'
import { registerWorkoutStage, AnswerRows, WORK } from '@/components/guide/lessonAnims/np-1-7w'

const { Txt, Pill, clamp, mix, bump } = KIT
const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)'
const dflt = (v, d = 1) => (v == null ? d : v)

// ---------------------------------------------------------------------------------------------------------------------
// Cue helpers (every key used here is defined in its scene; `has` guards keep a typo from warning on every frame)
const pp = (A, k, d = 0.45, dl = 0) => (A.has(k) ? A.p(k, d, dl) : 0)
const on = (A, k, d = 0) => (A.has(k) ? A.on(k, d) : false)
const out = (A, k, d = 0.4, dl = 0) => 1 - pp(A, k, d, dl)
const bmp = (A, k, d = 1.4, dl = 0) => (A.reduced || !A.has(k) ? 0 : bump(A.since(k) - dl, d))
// typed parts: [[text, cue, dur, delay]] → the typed string (each part types from its own cue)
const typed = (A, parts) => parts.map(([t, k, d, dl]) => typ(t, pp(A, k, d ?? Math.max(0.3, t.length * 0.05), dl ?? 0))).join('')
// the work area's twin fade (the shell keeps the stage at full opacity: each stage fades its worked picture itself)
const workO = twin => (twin && twin.on ? 1 - clamp(twin.k / 0.8) : 1)

// ProblemCard geometry (np-1-7w.js): mono lines, 0.6 em per character
const CARD = { d: { x: 64, ys: [106, 138], s: 22 }, p: { x: 40, ys: [104, 134, 164], s: 21 } }
const cardC = P => (P ? CARD.p : CARD.d)
const charX = (P, i) => cardC(P).x + i * cardC(P).s * 0.6
const M = t => ({ t, mono: true })

// an outline around characters [from, to) of a mono card line (tone: 'warn' amber | 'pri')
function CardBox({ P, line, from, to, o = 1, tone = 'warn', pad = 2 }) {
  if (o <= 0.001) return null
  const C = cardC(P)
  const y = C.ys[line]
  const x0 = charX(P, from) - pad, x1 = charX(P, to) + pad
  return <rect x={x0} y={y - C.s * 0.86} width={x1 - x0} height={C.s * 1.18} rx="6" fill="none" stroke={tone === 'warn' ? WARN : PRI} strokeWidth="2.6" opacity={clamp(o)} />
}
// a mark + short tag after a card line's end (start x = the character index the line ends at)
function CardTag({ P, line, at, kind, text, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  const C = cardC(P)
  const x = charX(P, at) + 22, y = C.ys[line]
  return (
    <g opacity={clamp(o)}>
      <g transform={`translate(${x} ${y - 7}) scale(${s}) translate(${-x} ${-(y - 7)})`}><Mark kind={kind} x={x} y={y - 7} s={0.7} /></g>
      {text && <Txt x={x + 20} y={y} s={P ? 19 : 20} w={800} anchor="start">{text}</Txt>}
    </g>
  )
}

// DeckDots geometry (np-1-7w.js): desktop dot i at x 668 + 26 i, y 36 (18 × 24); phone the "n / 10" text end-anchored at
// (516, 46). A pulse = an amber ring (desktop) / a soft glow behind the counter (phone).
function DeckPulse({ P, i, k }) {
  if (k <= 0.001) return null
  if (P) return <rect x={444} y={26} width={80} height={28} rx="8" fill={WARN} opacity={0.32 * clamp(k)} />
  const x = 668 + i * 26
  return <rect x={x - 5} y={31} width={28} height={34} rx="7" fill="none" stroke={WARN} strokeWidth="3" opacity={clamp(k)} />
}

// a tag in the top lane after the phone chip, or a desktop tag in the card's right zone (end-anchored at 904, y 138)
function SideTag({ P, text, o = 1, amber = false, s = 1, chip }) {
  if (o <= 0.001 || !text) return null
  const w = tw(text, 19) + 28
  const [x, y] = P ? [Math.max(136, 24 + tw(chip || '', 19) + 18), 46] : [904 - w, 138]
  const cx = x + w / 2
  return (
    <g opacity={clamp(o)} transform={`translate(${cx} ${y - 6}) scale(${s}) translate(${-cx} ${-(y - 6)})`}>
      <rect x={x} y={y - 18} width={w} height={29} rx="14" fill="var(--surface)" stroke={amber ? WARN : SEC} strokeWidth={amber ? 2.6 : 2} />
      <Txt x={cx} y={y + 2} s={19} w={800} fill={amber ? PRI : SEC}>{text}</Txt>
    </g>
  )
}

// a pill with a leading ✓ / neutral ✕ (start- or centre-anchored)
function MarkPill({ x, y, text, kind, o = 1, anchor = 'start', amber = false, s = 1 }) {
  if (o <= 0.001) return null
  const w = tw(text, 19) + 28 + (kind ? 30 : 0)
  const x0 = anchor === 'middle' ? x - w / 2 : x
  const cx = x0 + w / 2
  return (
    <g opacity={clamp(o)} transform={`translate(${cx} ${y}) scale(${s}) translate(${-cx} ${-y})`}>
      <rect x={x0} y={y - 17} width={w} height={32} rx="16" fill="var(--surface)" stroke={amber ? WARN : PRI} strokeWidth="2" />
      {kind && <Mark kind={kind} x={x0 + 22} y={y - 1} s={0.62} />}
      <Txt x={x0 + (kind ? 40 : 14)} y={y + 6} s={19} w={800} anchor="start">{text}</Txt>
    </g>
  )
}

// a pulse ring that scales a mark (k = bump 0..1)
const pulseS = k => 1 + 0.35 * clamp(k)

// the split-chip lane text (mono 20)
function SplitChip({ P, text, o = 1 }) {
  if (o <= 0.001 || !text) return null
  const [x, y] = P ? WORK.p.split : WORK.d.split
  return <Txt x={x} y={y} s={20} w={700} mono anchor="start" o={clamp(o)}>{text}</Txt>
}

// answer rows: desktop rows given explicit col / y; phone keeps the one-column lane (y only)
const ansRows = (P, rows) => rows.map(r => {
  const { dcol, dy, py, ...rest } = r
  return P ? { ...rest, y: py } : { ...rest, col: dcol ?? 0, y: dy }
})

// the 3rd-octet NumberLine on the work lane (at.y = the strip's bottom)
const lineAt = P => (P ? WORK.p.line : WORK.d.line)

// =====================================================================================================================
// Pattern 4 · a dotted mask
// =====================================================================================================================
const P4_LADDER_Y = 330
function p4OutsideMark(P, v) {
  if (P) return [228 + 84 - 4, P4_LADDER_Y + 160 + 2]
  const j = Math.max(0, MASK_NINE.findIndex(m => m > v))
  const bx = (75 + (j - 1) * 90 + 75 + j * 90) / 2
  return [bx + 80 - 4, P4_LADDER_Y + 74 + 2]
}
function p4OutsideBox(P, v) {
  if (P) return { x: 228, y: P4_LADDER_Y + 160, w: 84, h: 44 }
  const j = Math.max(0, MASK_NINE.findIndex(m => m > v))
  return { x: (75 + (j - 1) * 90 + 75 + j * 90) / 2, y: P4_LADDER_Y + 74, w: 80, h: 48 }
}
// the ones-count glow behind box i's count (MaskLadder row: count at the box's top − 10)
function countGlow(P, i, k) {
  if (k <= 0.001) return null
  const b = P ? { x: 36 + (i % 5) * 96, y: P4_LADDER_Y + Math.floor(i / 5) * 78, w: 84 } : { x: 75 + i * 90, y: P4_LADDER_Y, w: 80 }
  return <rect key={`cg${i}`} x={b.x + b.w / 2 - 17} y={b.y - 31} width={34} height={28} rx="8" fill={WARN} opacity={0.4 * clamp(k)} />
}
function ladderFrame(P, k) {
  if (k <= 0.001) return null
  const r = P ? { x: 26, y: P4_LADDER_Y - 38, w: 488, h: 168 } : { x: 64, y: P4_LADDER_Y - 34, w: 822, h: 92 }
  return <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="14" fill="none" stroke={WARN} strokeWidth="3" opacity={clamp(k)} />
}

function StageP4({ A, P, twin, scene }) {
  const wk = workO(twin)
  const L = lineAt(P)
  // --- worked: b1 ladder + split chip
  const lad1 = pp(A, 'counting1', 0.4) * out(A, 'again2')
  const ladRowO = MASK_NINE.map((_, i) => pp(A, 'counting1', 0.3, i * 0.08))
  const split1 = typed(A, [['8 + 8 + 5 + 0', 'plus1', 1.2], [' = /21', 'twentyone1', 0.4]])
  // b2 line + rows
  const line1 = pp(A, 'block2', 0.4) * out(A, 'trick3')
  // b3 / b4 bit rows
  const g250 = bitGeo(P, P ? { mode: 'big8', x: 40, y: 330, cell: 46, gap: 6, placeS: 19, placeDy: 14 } : { mode: 'big8', x: 80, y: 300, cell: 48, gap: 8, placeS: 19, placeDy: 34 })
  const gMask = bitGeo(P, P ? { mode: 'big8', x: 40, y: 440, cell: 46, gap: 6 } : { mode: 'big8', x: 80, y: 420, cell: 48, gap: 8 })
  const rows250 = pp(A, 'binary3', 0.4) * out(A, 'nine4')
  const cell250 = [0, 1, 2, 3, 4].map(i => pp(A, 'ones3', 0.25, i * 0.07)).concat([pp(A, 'z1', 0.25), pp(A, 'o1', 0.25), pp(A, 'z2', 0.25)])
  const rowMask = pp(A, 'ones4', 0.4) * out(A, 'nine4')
  const zeroGlow = bmp(A, 'zeros4', 1.4)
  // b4 ladder again
  const lad2 = pp(A, 'nine4', 0.4) * (on(A, 'zero4') ? (on(A, 'isnt4') ? pp(A, 'isnt4', 0.4) : out(A, 'zero4', 0.3)) : 1)
  // F4: 255.255.0.255 → octets 3 and 4 in bits (ones after zeros)
  const r16 = on(A, 'zero4') ? pp(A, 'zero4', 0.3, 0.2) * out(A, 'isnt4', 0.3) : 0
  const g3 = bitGeo(P, P ? { mode: 'big8', x: 32, y: 366, cell: 26, gap: 4 } : { mode: 'big8', x: 80, y: 330, cell: 44, gap: 6 })
  const g4 = bitGeo(P, P ? { mode: 'big8', x: 272, y: 366, cell: 26, gap: 4 } : { mode: 'big8', x: 506, y: 330, cell: 44, gap: 6 })
  const cardX4 = on(A, 'after4') ? pp(A, 'after4', 0.3) : 0
  // --- twin
  const split2 = typed(A, [['192 = 2 ones', 'two7', 0.8], [' → /18', 'eighteen7', 0.4]])
  const splitT = pp(A, 'two7', 0.3) * out(A, 'sixtyfour7')
  const line2 = pp(A, 'sixtyfour7', 0.4) * out(A, 'nine8')
  const lad3 = pp(A, 'nine8', 0.4)
  const g236 = bitGeo(P, P ? { mode: 'big8', x: 40, y: 568, cell: 46, gap: 6, placeS: 19, placeDy: 14 } : { mode: 'big8', x: 510, y: 448, cell: 40, gap: 6, placeS: 19, placeDy: 30 })
  const cell236 = [0, 1, 2].map(i => pp(A, 'three8', 0.25, i * 0.08)).concat([pp(A, 'zero8', 0.25), pp(A, 'ones2', 0.25), pp(A, 'ones2', 0.25, 0.1), pp(A, 'zeros8', 0.25), pp(A, 'zeros8', 0.25, 0.1)])
  const ob250 = p4OutsideMark(P, 250), ob236 = p4OutsideMark(P, 236), box236 = p4OutsideBox(P, 236)
  // phone: the split-chip lane carries the 250 caption
  const pCap = P ? (on(A, 'cant4') ? 'not a mask octet' : '250 in binary') : null
  const pCapO = P ? pp(A, 'binary3', 0.4) * out(A, 'nine4') : 0
  return (
    <g data-obj="p4 stage">
      {/* ---------------- worked ---------------- */}
      <g opacity={wk}>
        <DeckPulse P={P} i={3} k={bmp(A, 'four0', 1.2)} />
        <DeckPulse P={P} i={1} k={bmp(A, 'again2', 1.6)} />
        {P && <Pill x={300} y={46} text="card 2" s={19} c={PRI} o={bmp(A, 'again2', 2.2) > 0.05 ? clamp(bmp(A, 'again2', 2.2) * 2) : 0} />}
        <SideTag P={P} chip={scene?.visual?.pChip} text={on(A, 'device0') && !on(A, 'prefix1') ? 'how devices show it' : 'dotted mask'} o={P ? pp(A, 'device0', 0.4) * out(A, 'prefix1', 0.4) : pp(A, 'dotted0', 0.4)} s={1 + 0.06 * bmp(A, 'device0', 0.6)} />
        {/* b1: the nine mask values with their ones counts */}
        {lad1 > 0.001 && <g opacity={lad1}>
          {countGlow(P, 8, bmp(A, 'eight1', 1.4))}
          {countGlow(P, 5, bmp(A, 'five1', 1.4))}
          <MaskLadder P={P} layout="row" y={P4_LADDER_Y} rowO={ladRowO} hi={on(A, 'five1') ? [5] : []} />
          {ladderFrame(P, bmp(A, 'nine1', 1.2))}
        </g>}
        <SplitChip P={P} text={split1} o={pp(A, 'plus1', 0.2) * out(A, 'again2')} />
        {/* b2: card two again */}
        {line1 > 0.001 && <NumberLine P={P} at={L} o={line1} window={[64, 88]} block={8} ticks={pp(A, 'block2', 0.9)} labels="all"
          band={[72, 80]} bandO={pp(A, 'seventytwo2', 0.4)} octetLabel="3rd octet" octetAt="end-lane"
          markers={[{ v: 77, label: '77', drop: pp(A, 'seventyseven2', 0.4), o: on(A, 'seventyseven2') ? 1 : 0 }]} />}
        <AnswerRows P={P} o={out(A, 'trick3')} rows={ansRows(P, [
          { label: 'Network', value: '10.1.72.0', p: pp(A, 'network2', 2.2, 0.5), o: pp(A, 'network2', 0.3), dcol: 0, dy: 430, py: 430 },
          { label: 'Broadcast', value: typed(A, [['10.1.79', 'seventynine2', 0.6], ['.255', 'fiftyfive2', 0.3]]), o: pp(A, 'broadcast2', 0.3), hi: bmp(A, 'broadcast2', 1.6), dcol: 1, dy: 430, py: 468 },
        ])} />
        {/* b3: 250 in binary */}
        {rows250 > 0.001 && <g opacity={rows250}>
          <BitCells P={P} geo={g250} bits="11111010" cellO={cell250} place={pp(A, 'binary3', 0.4)} state={{ 5: { warn: pp(A, 'middle3', 0.4) } }}
            dec={P ? [] : ['250']} decO={pp(A, 'binary3', 0.4)} badge={P ? { kind: 'no', o: pp(A, 'cant4', 0.3) } : undefined} />
          {!P && <Mark kind="no" x={616} y={g250.y0 + g250.h / 2} o={pp(A, 'cant4', 0.3)} />}
          {!P && <Txt x={640} y={g250.y0 + g250.h / 2 + 7} s={20} w={800} anchor="start" o={pp(A, 'cant4', 0.4)}>not a mask octet</Txt>}
        </g>}
        {pCap && <Txt x={WORK.p.split[0]} y={WORK.p.split[1]} s={20} w={800} anchor="start" o={pCapO}>{pCap}</Txt>}
        {/* b4: a real mask octet */}
        {rowMask > 0.001 && <g opacity={rowMask}>
          <BitCells P={P} geo={gMask} bits="11111000" typeP={pp(A, 'ones4', 0.6)} netTo={5 * pp(A, 'ones4', 0.6)} label="a mask" labelO={pp(A, 'ones4', 0.4)}
            state={{ 5: { hi: zeroGlow }, 6: { hi: zeroGlow }, 7: { hi: zeroGlow } }}
            dec={P ? [] : ['248']} decO={pp(A, 'ones4', 0.4)} badge={P ? { kind: 'ok', o: pp(A, 'gaps4', 0.3) } : undefined} />
          {!P && <Mark kind="ok" x={616} y={gMask.y0 + gMask.h / 2} o={pp(A, 'gaps4', 0.3)} />}
        </g>}
        {/* b4: back to the nine; 250 outside */}
        {lad2 > 0.001 && <g opacity={lad2}>
          <MaskLadder P={P} layout="row" y={P4_LADDER_Y} outside={{ text: '250', p: pp(A, 'nine4', 0.4, 0.3) }} />
          {ladderFrame(P, bmp(A, 'isnt4', 1.4))}
          {bmp(A, 'invalid4', 0.8) > 0.001 && <circle cx={ob250[0]} cy={ob250[1]} r={mix(14, 26, bmp(A, 'invalid4', 0.8))} fill="none" stroke={PRI} strokeWidth="2.4" opacity={bmp(A, 'invalid4', 0.8)} />}
        </g>}
        {/* F4: octets 3 and 4 of 255.255.0.255 */}
        {r16 > 0.001 && <g opacity={r16}>
          <Txt x={(g3.x0 + g3.x1) / 2} y={g3.y0 - 14} s={19} w={700} fill={SEC}>octet 3 · 0</Txt>
          <Txt x={(g4.x0 + g4.x1) / 2} y={g4.y0 - 14} s={19} w={700} fill={SEC}>octet 4 · 255</Txt>
          <BitCells P={P} geo={g3} bits="00000000" typeP={pp(A, 'zero4', 0.5, 0.2)} />
          <BitCells P={P} geo={g4} bits="11111111" typeP={pp(A, 'zero4', 0.5, 0.5)} />
          <rect x={g4.x0 - 6} y={g4.y0 - 6} width={g4.x1 - g4.x0 + 12} height={g4.h + 12} rx="9" fill="none" stroke={WARN} strokeWidth="3" opacity={pp(A, 'after4', 0.3)} />
          <Mark kind="no" x={g4.x0 + 14} y={g4.y1 + 28} s={0.8} o={pp(A, 'after4', 0.3, 0.2)} />
          <Txt x={g4.x0 + 36} y={g4.y1 + 35} s={P ? 19 : 20} w={800} anchor="start" o={pp(A, 'after4', 0.3, 0.2)}>ones after zeros</Txt>
        </g>}
        {/* card overlays: 255.255.0.255 */}
        <CardBox P={P} line={1} from={10} to={13} o={cardX4} />
        <CardTag P={P} line={1} at={23} kind="no" o={cardX4} s={pulseS(Math.max(bmp(A, 'back4', 0.8), bmp(A, 'invalid4', 0.8)))} />
      </g>
      {/* ---------------- twin ---------------- */}
      <SplitChip P={P} text={split2} o={splitT} />
      {line2 > 0.001 && <NumberLine P={P} at={L} o={line2} window={[0, 256]} block={64} labels="all"
        ticks={{ 0: pp(A, 't0', 0.3), 64: pp(A, 't64', 0.3), 128: pp(A, 'twentyeight7', 0.3), 192: pp(A, 't192', 0.3), 256: pp(A, 'sixtyfour7', 0.4) }}
        band={[128, 192]} bandO={pp(A, 'starts7', 0.4)} octetLabel="3rd octet" octetAt="end-lane"
        hop={{ stops: [0, 64, 128], p: pp(A, 'fifty7', 1.0, 0, x => x), o: on(A, 'fifty7') ? out(A, 'fifty7', 0.3, 1.05) : 0 }}
        markers={[{ v: 150, label: '150', drop: pp(A, 'fifty7', 0.4, 1.0), o: on(A, 'fifty7', 1.0) ? 1 : 0 }]} />}
      <AnswerRows P={P} o={out(A, 'nine8')} rows={ansRows(P, [
        { label: 'Network', value: '172.16.128.0', p: pp(A, 'network7', 3.0, 0.6), o: pp(A, 'network7', 0.3), dcol: 0, dy: 430, py: 430 },
        { label: 'Broadcast', value: '172.16.191.255', p: pp(A, 'network7', 0.9, 3.7), o: pp(A, 'network7', 0.3, 3.6), dcol: 1, dy: 430, py: 468 },
      ])} />
      {lad3 > 0.001 && <g opacity={lad3}>
        <MaskLadder P={P} layout="row" y={P4_LADDER_Y} outside={{ text: '236', p: pp(A, 'nine8', 0.4, 0.3) }} />
        {bmp(A, 'mask8', 0.8) > 0.001 && <circle cx={ob236[0]} cy={ob236[1]} r={mix(14, 26, bmp(A, 'mask8', 0.8))} fill="none" stroke={PRI} strokeWidth="2.4" opacity={bmp(A, 'mask8', 0.8)} />}
        {!P && <path d={`M ${box236.x + box236.w + 2} ${box236.y + box236.h / 2} L ${g236.x0 - 10} ${g236.y0 + g236.h / 2}`} fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="5 4" opacity={pp(A, 'binary8', 0.4)} />}
        <BitCells P={P} geo={g236} bits={on(A, 'three8') ? '11101100' : null} cellO={cell236} place={pp(A, 'binary8', 0.4)} o={pp(A, 'binary8', 0.4)}
          state={{ 3: { warn: pp(A, 'inside8', 0.4) } }} badge={{ kind: 'no', o: pp(A, 'mask8', 0.3) }} />
      </g>}
      {/* the bonus line glows on «thirty-six» */}
      {(() => { const k = bmp(A, 'thirtysix8', 1.6); return P ? <CardBox P={P} line={2} from={0} to={23} o={k} /> : <CardBox P={P} line={1} from={17} to={47} o={k} /> })()}
    </g>
  )
}
StageP4.frame = (A, P) => {
  const twinOn = on(A, 'turn5')
  if (!twinOn) {
    let l2
    if (on(A, 'zero4')) l2 = typ('255.255.0.255 · a mask?', pp(A, 'zero4', 0.8))
    else if (on(A, 'valid3')) l2 = typ('255.255.255.250 · a mask?', pp(A, 'valid3', 1.0))
    else l2 = typed(A, [['mask 255.255.', 'mask2', 2.2], ['248.', 'fortyeight0', 0.4], ['0', 'zero0', 0.2]]) + (on(A, 'prefix1') ? typ(` = /${on(A, 'twentyone1') ? '21' : '?'}`, pp(A, 'prefix1', 0.4)) : '')
    return { card: { lines: [M(typed(A, [['10.1.77.9', 'ten0', 2.0]])), M(l2)], pLines: [M(typed(A, [['10.1.77.9', 'ten0', 2.0]])), M(l2)] } }
  }
  const worked = { lines: [M('10.1.77.9'), M('255.255.0.255 · a mask?')], pLines: [M('10.1.77.9'), M('255.255.0.255 · a mask?')], mode: 'worked' }
  const pre = typed(A, [['172.16.150.20', 'host5', 3.4], [' mask 255.255.', 'mask5', 1.6], ['192.', 'mask5', 0.6, 2.7], ['0', 'mask5', 0.2, 3.8]])
  const pPre = typed(A, [['172.16.150.20', 'host5', 3.4], [' · 255.255.', 'mask5', 1.6], ['192.', 'mask5', 0.6, 2.7], ['0', 'mask5', 0.2, 3.8]])
  const pfx = on(A, 'eighteen7') ? typ(' = /18', pp(A, 'eighteen7', 0.4)) : ''
  const l2 = typed(A, [['Prefix? Network?', 'prefix5', 0.8], [' Bonus: 255.255.255.', 'bonus5', 1.0], ['236 a mask?', 'thirtysix5', 0.6]])
  const pl3 = typed(A, [['Bonus: 255.255.255.', 'bonus5', 1.0], ['236?', 'thirtysix5', 0.4]])
  return {
    card: { lines: [M(pre + pfx), M(l2)], pLines: [M(pPre + pfx), M(typ('Prefix? Network?', pp(A, 'prefix5', 0.8))), M(pl3)], prev: worked },
    deck: { current: 3, done: on(A, 'fastest8') ? 4 : 3 },
  }
}
registerWorkoutStage(4, StageP4)

// =====================================================================================================================
// Pattern 5 · is it usable?
// =====================================================================================================================
function StageP5({ A, P, twin, scene }) {
  const wk = workO(twin)
  const L = lineAt(P)
  const G = blockGeo({ P, at: L })
  const lineO = pp(A, 'four1', 0.4)
  const trap = pp(A, 'trap4', 0.4)
  const zoom = pp(A, 'bigger4', 0.6)
  const win = [mix(4, 8, zoom), mix(16, 12, zoom)]
  const ppu = (L.x1 - L.x0) / (win[1] - win[0])
  const X = v => L.x0 + (v - win[0]) * ppu
  const bandEnd = 8 + pp(A, 'eight1', 0.3) + pp(A, 'nine1', 0.3) + pp(A, 'ten1', 0.3) + pp(A, 'eleven1', 0.3)
  const minor = [[9, 'nine1'], [10, 'ten1'], [11, 'eleven1']].filter(([, k]) => on(A, k) && !on(A, 'bigger4')).map(([v]) => v)
  const tickO = out(A, 'bigger4', 0.3)
  const moved = pp(A, 'ordinary3', 0.6)
  const pieceO = pp(A, 'bigger4', 0.4, 0.6)
  // the pieces' joint labels (desktop: ".255" left of each joint in the tick-label lane, ".0" right of it in the end-tag lane)
  const joints = [9, 10, 11]
  const ok6 = pp(A, 'normal4', 0.3)
  const yT = L.y + (P ? 30 : 32), yE = L.y + (P ? 54 : 60)
  // the twin line
  const lineT = pp(A, 'thirtytwo7', 0.4)
  const GT = blockGeo({ P, at: L, window: [32, 128] })
  const bandPulse = bmp(A, 'found8', 1.4)
  // card overlays
  const isTwin = on(A, 'turn5')
  const l1 = isTwin ? null : (on(A, 'swap') ? '10.5.10.255/22' : '10.5.11.255/22')
  return (
    <g data-obj="p5 stage">
      <g opacity={wk}>
        <DeckPulse P={P} i={4} k={bmp(A, 'five0', 1.2)} />
        {/* b1: don't judge it by the last number */}
        <CardBox P={P} line={0} from={7} to={11} o={pp(A, 'judge1', 0.3) * out(A, 'work1')} />
        <MarkPill x={P ? WORK.p.split[0] : WORK.d.split[0]} y={(P ? WORK.p.split[1] : WORK.d.split[1]) - 6} text="looks like a broadcast" amber o={pp(A, 'judge1', 0.3) * out(A, 'work1')} />
        {/* the line, its band and the marker; then the pieces strip */}
        {lineO > 0.001 && <NumberLine P={P} at={L} o={lineO} window={win} block={4} labels="all"
          ticks={(() => { const t = {}; [4, 8, 12, 16].forEach((v, j) => { t[v] = pp(A, 'four1', 0.3, j * 0.15) * tickO }); return t })()}
          minor={minor} band={on(A, 'eight1') ? [8, Math.min(12, bandEnd)] : null} bandO={pp(A, 'eight1', 0.3)}
          pieces={{ n: 4, p: pp(A, 'bigger4', 0.8, 0.5) }}
          octetLabel="3rd octet" octetAt="end-lane" octetLabelO={1 - trap}
          endTags={[{ v: 12, text: 'next block', o: pp(A, 'twelve2', 0.4) * (1 - trap) }]}
          markers={[{ v: 11, label: moved > 0.5 ? '10' : '11', drop: pp(A, 'eleven1', 0.4, 0.15), o: on(A, 'eleven1') ? 1 - trap : 0, moveTo: { v: 10, p: moved } }]} />}
        {/* b4: the four /24-sized pieces of the block */}
        {pieceO > 0.001 && <g opacity={pieceO}>
          {[8, 9, 10, 11].map(v => <Txt key={v} x={X(v + 0.5)} y={G.y - G.thick / 2 + 8} s={P ? 21 : 22} w={800} mono>{v}</Txt>)}
        </g>}
        {!P && joints.map((v, j) => {
          const z = pp(A, 'zero4', 0.3, j * 0.12), f = pp(A, 'fiftyfive4', 0.3, j * 0.12)
          const x = X(v)
          return (
            <g key={`j${v}`}>
              <Lt x={x - 8} y={yT} s={20} w={800} mono anchor="end" o={f}>{`${v - 1}.255`}</Lt>
              <Lt x={x + 8} y={yE} s={20} w={800} mono anchor="start" o={z}>{`${v}.0`}</Lt>
              <Mark kind="ok" x={x - 8 - tw(`${v - 1}.255`, 20, 0.6) - 16} y={yT - 7} s={0.55} o={ok6 * f} />
              <Mark kind="ok" x={x + 8 + tw(`${v}.0`, 20, 0.6) + 16} y={yE - 7} s={0.55} o={ok6 * z} />
            </g>
          )
        })}
        {P && joints.map((v, j) => {
          const z = pp(A, 'zero4', 0.3, j * 0.12), f = pp(A, 'fiftyfive4', 0.3, j * 0.12)
          const x = X(v)
          const pair = [[`${v - 1}.255`, yT, f], [`${v}.0`, yE, z]]
          return (
            <g key={`pj${v}`}>
              {pair.map(([t, y, k]) => {
                const lw = tw(t, 19, 0.6), x0 = x - (lw + 24) / 2
                return (
                  <g key={t}>
                    <Lt x={x0} y={y} s={19} w={800} mono anchor="start" o={k}>{t}</Lt>
                    <Mark kind="ok" x={x0 + lw + 15} y={y - 7} s={0.5} o={ok6 * k} />
                  </g>
                )
              })}
            </g>
          )
        })}
        {/* the block's two ends */}
        <g opacity={pp(A, 'first4', 0.4)}>
          <Txt x={P ? 24 : L.x0} y={yE + (P ? 52 : 0)} s={P ? 19 : 20} w={800} mono anchor="start">8.0</Txt>
          <Txt x={P ? 24 : L.x0} y={yE + 24 + (P ? 52 : 0)} s={19} w={800} anchor="start" fill={SEC}>network</Txt>
        </g>
        <g opacity={pp(A, 'last4', 0.4)}>
          <Txt x={P ? 516 : L.x1} y={yE + (P ? 52 : 0)} s={P ? 19 : 20} w={800} mono anchor="end">11.255</Txt>
          <Txt x={P ? 516 : L.x1} y={yE + 24 + (P ? 52 : 0)} s={19} w={800} anchor="end" fill={SEC}>broadcast</Txt>
        </g>
        {/* b2: answers */}
        <AnswerRows P={P} o={1 - trap} rows={ansRows(P, [
          { label: 'Network', value: typed(A, [['10.5.8', 'eight2', 0.4], ['.0', 'zero2', 0.2]]), o: pp(A, 'network2', 0.3), hi: bmp(A, 'network2', 1.4), dcol: 0, dy: 430, py: 430 },
          { label: 'Broadcast', value: '10.5.11.255', p: pp(A, 'broadcast2', 2.0, 0.7), o: pp(A, 'broadcast2', 0.3), hi: Math.max(bmp(A, 'broadcast3', 1.4), bmp(A, 'exact2', 1.6)), dcol: 1, dy: 430, py: 468 },
        ])} />
        {/* «exact»: the card's address and the Broadcast row are the same */}
        {(() => {
          const k = pp(A, 'exact2', 0.5) * out(A, 'change3', 0.3)
          if (k <= 0.001) return null
          const g = bmp(A, 'exact2', 1.6)
          const rv = P ? { x: 186, y: 468 } : { x: 670, y: 430 }
          const rw = tw('10.5.11.255', P ? 21 : 22, 0.6)
          return (
            <g opacity={k}>
              {!P && <path d={`M ${charX(P, 11) + 2} 118 L 630 118 L 630 252 L ${rv.x + rw / 2} ${rv.y - 26}`} fill="none" stroke={PRI} strokeWidth="1.8" strokeDasharray="5 5" opacity={0.75 * clamp(pp(A, 'exact2', 1.2))} />}
              <CardBox P={P} line={0} from={0} to={11} tone="pri" o={0.4 + 0.6 * g} />
              <rect x={rv.x - 6} y={rv.y - 22} width={rw + 12} height={30} rx="6" fill="none" stroke={PRI} strokeWidth="2.6" opacity={0.4 + 0.6 * g} />
            </g>
          )
        })()}
        {/* the Broadcast row's "11" on «eleven» */}
        {(() => { const k = pp(A, 'eleven3', 0.3) * out(A, 'trap4', 0.3); const rv = P ? { x: 186, y: 468, s: 21 } : { x: 670, y: 430, s: 22 }; return k > 0.001 && <rect x={rv.x + 5 * rv.s * 0.6 - 4} y={rv.y - rv.s * 0.86} width={2 * rv.s * 0.6 + 8} height={rv.s * 1.18} rx="6" fill="none" stroke={PRI} strokeWidth="2.6" opacity={k} /> })()}
        {/* card tags */}
        {l1 && <g>
          <CardTag P={P} line={0} at={14} kind="no" text="not usable" o={pp(A, 'use2', 0.3) * out(A, 'change3', 0.3)} />
          <CardBox P={P} line={0} from={5} to={7} tone="pri" o={pp(A, 'change3', 0.3) * out(A, 'ends3', 0.3)} />
          <CardBox P={P} line={0} from={7} to={11} o={pp(A, 'ends3', 0.3)} />
          <CardTag P={P} line={0} at={14} kind="ok" text="usable host" o={pp(A, 'usable3', 0.3)} />
        </g>}
        <CardBox P={P} line={0} from={11} to={14} tone="pri" o={pp(A, 'shorter4', 0.3) * out(A, 'zero4', 0.4)} />
        <SideTag P={P} chip={scene?.visual?.pChip} text="trap" amber o={trap} s={1 + 0.1 * bmp(A, 'trap4', 0.6)} />
      </g>
      {/* ---------------- twin ---------------- */}
      {lineT > 0.001 && <g>
        {bandPulse > 0.001 && <rect x={GT.xOf(64) - 6} y={GT.top - 6} width={GT.xOf(96) - GT.xOf(64) + 12} height={GT.thick + 12} rx="9" fill={WARN} opacity={0.35 * bandPulse} />}
        <NumberLine P={P} at={L} o={lineT} window={[32, 128]} block={32} labels="all" ticks={pp(A, 'thirtytwo7', 0.9)}
          band={[64, 96]} bandO={pp(A, 'ninetyfive7', 0.4)} octetLabel="3rd octet" octetAt="end-lane"
          markers={[
            { v: 64, label: on(A, 'first7') ? '64 · network' : '64', drop: pp(A, 'both7', 0.4), o: on(A, 'both7') ? 1 : 0 },
            { v: 95, label: '95', drop: pp(A, 'both7', 0.4, 0.25), o: on(A, 'both7', 0.25) ? 1 : 0 },
          ]} />
      </g>}
      {isTwin && <g>
        <CardBox P={P} line={P ? 1 : 0} from={P ? 0 : 10} to={P ? 9 : 19} tone="pri" o={pp(A, 'usable7', 0.3)} />
        <CardBox P={P} line={P ? 1 : 0} from={P ? 14 : 24} to={P ? 23 : 33} o={pp(A, 'looks8', 0.3)} />
        <CardTag P={P} line={P ? 1 : 0} at={P ? 23 : 33} kind="no" text={P ? 'not usable' : '64.0 not usable'} o={pp(A, 'usable7', 0.3) * out(A, 'normal8', 0.3)} />
        <CardTag P={P} line={P ? 1 : 0} at={P ? 23 : 33} kind="ok" text={P ? 'host' : '95.0 is a host'} o={pp(A, 'normal8', 0.3, 0.2)} />
      </g>}
      <AnswerRows P={P} rows={ansRows(P, [{ label: 'Broadcast', value: '10.9.95.255', p: pp(A, 'broadcast8', 1.4, 0.6), o: pp(A, 'broadcast8', 0.3), dcol: 0, dy: 430, py: 430 }])} />
      {[0, 1, 2, 3, 4].map(i => <DeckPulse key={`dp${i}`} P={P} i={i} k={P ? (i === 0 ? Math.max(bmp(A, 'cards8', 1.6), bmp(A, 'replay8', 1.6)) : 0) : Math.max(bmp(A, 'cards8', 0.6, i * 0.18), bmp(A, 'replay8', 0.6, i * 0.18))} />)}
      {A.has('replay8') && <Pill x={P ? 270 : 540} y={P ? 600 : 48} text="↺ replay any card" s={19} anchor={P ? 'middle' : 'end'} c={PRI} o={pp(A, 'replay8', 0.4)} />}
    </g>
  )
}
StageP5.frame = (A, P) => {
  const twinOn = on(A, 'turn5')
  if (!twinOn) {
    const l1 = on(A, 'swap') ? '10.5.10.255/22' : typed(A, [['10.5.11.255', 'host0', 2.2, 0.9], ['/22', 'twentytwo0', 0.3]])
    const l2 = on(A, 'fiftytwo1') ? typ('mask 255.255.252.0 · usable?', pp(A, 'fiftytwo1', 1.0)) : typ('Usable?', pp(A, 'use0', 0.4))
    return { card: { lines: [M(l1), M(l2)], pLines: [M(l1), M(l2)] } }
  }
  const worked = { lines: [M('10.5.10.255/22'), M('mask 255.255.252.0 · usable?')], pLines: [M('10.5.10.255/22'), M('mask 255.255.252.0 · usable?')], mode: 'worked' }
  const head = typ('Both /19:', pp(A, 'nineteen5', 0.4))
  const a1 = typ('10.9.64.0', pp(A, 'sixtyfour5', 0.6)), a2 = typ(' and 10.9.95.0', pp(A, 'ninetyfive5', 0.7))
  const q = on(A, 'twentyfour7') ? typ('mask 255.255.224.0', pp(A, 'twentyfour7', 0.8)) : typ('Which can a host use?', pp(A, 'which5', 0.6))
  return {
    card: { lines: [M(`${head}${on(A, 'sixtyfour5') ? ' ' : ''}${a1}${a2}`), M(q)], pLines: [M(head), M(a1 + a2), M(q)], prev: worked },
    deck: { current: 4, done: on(A, 'halfway8') ? 5 : 4 },
  }
}
registerWorkoutStage(5, StageP5)

// =====================================================================================================================
// Pattern 6 · counting subnets
// =====================================================================================================================
const P6_BAR = { d: { x0: 80, x1: 880, y: 344 }, p: { x0: 24, x1: 516, y: 356 } }
function StageP6({ A, P, twin, scene }) {
  const wk = workO(twin)
  const at = P ? P6_BAR.p : P6_BAR.d
  const G = blockGeo({ P, at, thick: 44, outline: true })
  const segX = (n, i) => G.x0 + (i * (G.x1 - G.x0)) / n
  const tagXY = (row) => (P ? [40, row ? 466 : 430] : [80, row ? 456 : 420])
  // worked bar: 16 pieces → whole again («around») → 128 pieces («seventh»)
  const barO = pp(A, 'fourth1', 0.3) * out(A, 'count5', 0.4)
  // b5: a fresh undivided "/22" bar, split into 4 then 16 on «four»
  const bar22 = pp(A, 'twentysixes5', 0.4)
  let split
  if (on(A, 'seventh4')) split = { n: 128, p: pp(A, 'seventh4', 1.2) }
  else if (on(A, 'around4')) split = { n: 16, p: 1 - pp(A, 'around4', 0.6) }
  else split = { n: 16, p: pp(A, 'fourth1', 1.0) }
  const lab = [['.0', 0, 'zero3'], ['.16', 1, 's16'], ['.32', 2, 'thirtytwo3'], ['.48', 3, 'fortyeight3']].filter(([, , k]) => on(A, k)).map(([text, i]) => ({ i, text }))
  if (P && on(A, 'up3')) lab.push({ i: 4, text: '…' })
  const labels = on(A, 'around4') ? [] : lab
  // phone: the h caption in b9 takes the split-chip lane, so the bar title steps out
  const titleT = P ? out(A, 'thirteenth9', 0.3) : 1
  const sweep = i => bmp(A, 'list3', 0.5, i * 0.06)
  // twin bar
  const barT = pp(A, 'eight9', 0.3)
  const labT = [['.0', 0, 'zero10'], ['.32', 1, 's32'], ['.64', 2, 'sixtyfour10'], ['.96', 3, 'ninetysix10'], ['.128', 4, 'fifth10']].filter(([, , k]) => on(A, k)).map(([text, i]) => ({ i, text }))
  const seg8W = (G.x1 - G.x0) / 8
  return (
    <g data-obj="p6 stage">
      <g opacity={wk}>
        <DeckPulse P={P} i={5} k={bmp(A, 'six0', 1.2)} />
        <DeckPulse P={P} i={0} k={bmp(A, 'one4', 1.4)} />
        <SideTag P={P} chip={scene?.visual?.pChip} text="the start isn't /24" amber o={pp(A, 'twist0', 0.4) * out(A, 'fourth1')} s={1 + 0.08 * bmp(A, 'start0', 0.7)} />
        {barO > 0.001 && <g>
          <SplitBar P={P} at={at} thick={44} o={barO} split={{ ...split, labels, hi: on(A, 'third') && !on(A, 'around4') ? [2] : [], title: '172.16.0.0/16', titleO: 1 }} />
          {!on(A, 'around4') && Array.from({ length: 16 }, (_, i) => { const k = sweep(i); return k > 0.001 && <rect key={`sw${i}`} x={segX(16, i) + 2} y={G.top + 2} width={(G.x1 - G.x0) / 16 - 4} height={G.thick - 4} rx="3" fill="none" stroke={PRI} strokeWidth="2.6" opacity={k} /> })}
          {!P && on(A, 'up3') && !on(A, 'around4') && <Txt x={(segX(16, 4) + segX(16, 15)) / 2} y={G.y + 30} s={22} w={800} o={pp(A, 'up3', 0.4)}>…</Txt>}
          {on(A, 'last3') && !on(A, 'around4') && <Txt x={G.x1} y={G.y + 30} s={19} w={800} anchor="end" o={pp(A, 'last3', 0.4)}>.240</Txt>}
          {(() => { const k = bmp(A, 'same4', 1.2); const w = tw('172.16.0.0/16', P ? 19 : 20); return k > 0.001 && <rect x={G.x0 - 6} y={G.top - 14 - (P ? 19 : 20)} width={w + 12} height={28} rx="7" fill="none" stroke={WARN} strokeWidth="2.6" opacity={k} /> })()}
        </g>}
        {/* tags */}
        <Txt x={tagXY(0)[0]} y={tagXY(0)[1]} s={20} w={800} anchor="start" o={pp(A, 'subnets1', 0.4) * out(A, 'around4')}>{`${pow(2, 4)} = 16 subnets`}</Txt>
        <Txt x={tagXY(1)[0]} y={tagXY(1)[1]} s={20} w={800} anchor="start" o={pp(A, 'ninetyfour2', 0.4) * out(A, 'around4')}>4,094 hosts each</Txt>
        <MarkPill x={P ? 270 : 520} y={P ? 494 : 450} anchor={P ? 'middle' : 'start'} kind="no" text="4,096" o={pp(A, 'not2', 0.3) * out(A, 'list3')} />
        <Txt x={P ? 270 : 520} y={P ? 526 : 482} s={19} w={700} anchor={P ? 'middle' : 'start'} fill={SEC} o={pp(A, 'network2', 0.4) * out(A, 'list3')}>− 2 = network + broadcast</Txt>
        <Txt x={tagXY(0)[0]} y={tagXY(0)[1]} s={20} w={800} anchor="start" o={pp(A, 'twentyeight4', 0.4) * out(A, 'count5')}>{`${pow(2, 7)} = 128 subnets`}</Txt>
        {bar22 > 0.001 && <g>
          <SplitBar P={P} at={at} thick={44} o={bar22} split={{ n: 1, p: 1, title: 'a /22', titleO: 1 }} />
          {Array.from({ length: 15 }, (_, i) => {
            const k = (i + 1) % 4 === 0 ? pp(A, 'four5', 0.4) : pp(A, 'four5', 0.4, 0.4)
            const x = segX(16, i + 1)
            return k > 0.001 && <line key={`c22${i}`} x1={x} y1={G.top + G.thick * (1 - k)} x2={x} y2={G.y} stroke={PRI} strokeWidth={(i + 1) % 4 === 0 ? 2.4 : 1.6} opacity={bar22 * k} />
          })}
        </g>}
        <Txt x={tagXY(0)[0]} y={tagXY(0)[1]} s={20} w={800} anchor="start" o={pp(A, 'sixteen5', 0.4)}>{`${pow(2, 4)} = 16 × /26`}</Txt>
        <AnswerRows P={P} o={out(A, 'around4')} rows={[{ label: '3rd', value: typed(A, [['172.16.32.0', 'third', 2.4, 0.6], ['/20', 'twenty3', 0.3]]), o: pp(A, 'third', 0.3), y: P ? 560 : 490 }]} />
      </g>
      {/* ---------------- twin ---------------- */}
      {barT > 0.001 && <g>
        <SplitBar P={P} at={at} thick={44} o={barT} split={{ n: 8, p: pp(A, 'eight9', 0.8), labels: labT, hi: on(A, 'fifth10') ? [4] : [], title: '172.20.0.0/16', titleO: titleT }} />
        {(() => { const k = Math.max(bmp(A, 'fifth10', 1.4), 0); return k > 0.001 && <rect x={G.x0 + 4 * seg8W - 4} y={G.top - 4} width={seg8W + 8} height={G.thick + 8} rx="8" fill="none" stroke={WARN} strokeWidth="3" opacity={k} /> })()}
        {(() => { const k = bmp(A, 'counted10', 1.4); return k > 0.001 && <rect x={G.x0 - 4} y={G.top - 4} width={seg8W + 8} height={G.thick + 8} rx="8" fill="none" stroke={WARN} strokeWidth="3" opacity={k} /> })()}
        <Txt x={G.x0 + seg8W / 2} y={G.y + 30} s={19} w={800} o={pp(A, 'counted10', 0.4)}>1st</Txt>
      </g>}
      <Txt x={tagXY(0)[0]} y={tagXY(0)[1]} s={20} w={800} anchor="start" o={pp(A, 'eight9', 0.4, 0.4)}>8 subnets</Txt>
      <Txt x={tagXY(1)[0]} y={tagXY(1)[1]} s={20} w={800} anchor="start" o={pp(A, 'ninety9', 0.4)}>8,190 hosts each</Txt>
      <AnswerRows P={P} rows={[{ label: '5th', value: typed(A, [['172.20.128.0', 'seventytwo10', 2.4], ['/19', 'nineteen10', 0.3]]), o: pp(A, 'seventytwo10', 0.3), y: P ? 560 : 490 }]} />
      <CardBox P={P} line={1} from={21} to={29} o={pp(A, 'fifth7', 0.4) * out(A, 'b9', 0.4)} />
    </g>
  )
}
StageP6.frame = (A, P) => {
  const twinOn = on(A, 'turn7')
  // chip captions: "20 − 16" under b (phone: the split-chip lane, out when the bar's title needs it); "2¹³ = 8,192" under h
  const captions = {}
  if (on(A, 'minus1') && !twinOn) captions.b = { text: '20 − 16', p: pp(A, 'minus1', 0.6), o: P ? out(A, 'fourth1', 0.3) : out(A, 'around4', 0.3) }
  if (on(A, 'thirteenth9')) captions.h = { text: `${pow(2, 13)} = 8,192`, p: pp(A, 'thirteenth9', 0.6), o: 1 }
  if (!twinOn) {
    let l1 = on(A, 'around4') ? '172.16.0.0/16' : typed(A, [['172.16.0.0/16', 'start0', 3.4, 0.8], [' → /20s', 'split0', 0.8]])
    let l2
    if (on(A, 'count5')) { l1 = typed(A, [['/26s in', 'twentysixes5', 0.4], [' a /22?', 'twentytwo5', 0.4]]); l2 = '' }
    else if (on(A, 'hundred4')) l2 = typ('Subnets of ≥ 500 hosts?', pp(A, 'hundred4', 0.8)) + (on(A, 'twentythree4') ? typ(' → /23s', pp(A, 'twentythree4', 0.4)) : '')
    else l2 = typ('Subnets? Hosts each?', pp(A, 'hosts0', 0.6))
    return { card: { lines: [M(l1), M(l2)], pLines: [M(l1), M(l2)] }, captions }
  }
  const worked = { lines: [M('/26s in a /22?'), M('')], pLines: [M('/26s in a /22?'), M('')], mode: 'worked' }
  const l1 = typed(A, [['172.20.0.0/16', 'turn7', 3.6, 1.0], [' → /19s', 'split7', 0.6]])
  const l2 = typed(A, [['Subnets? Hosts each?', 'hosts7', 0.8], [' The 5th?', 'fifth7', 0.4]])
  return {
    card: { lines: [M(l1), M(l2)], pLines: [M(l1), M(l2)], prev: worked },
    captions,
    deck: { current: 5, done: on(A, 'habit10') ? 6 : 5 },
  }
}
registerWorkoutStage(6, StageP6)

// =====================================================================================================================
// Pattern 7 · subnets and hosts together
// =====================================================================================================================
// TwoSides (part-only): two gauge rows "Subnets" / "Hosts", each with need, have and a ✓ / neutral ✕. Desktop x 80–600
// at y 280 / 324 (label x 80, need x 230, have x 380, mark x 560); phone y 288 / 326 (label 40, need 150, have 330,
// mark 470). rows [{ label, need, have, mark: 'ok' | 'no' | null, markO, markS, hi, needAmber, haveS }].
export function TwoSides({ P, rows = [], o = 1 }) {
  if (o <= 0.001) return null
  const C = P ? { ys: [288, 326], lx: 40, nx: 150, hx: 330, mx: 470, s: 21, ls: 19, x0: 28, x1: 512 } : { ys: [280, 324], lx: 80, nx: 230, hx: 380, mx: 560, s: 22, ls: 20, x0: 66, x1: 600 }
  return (
    <g opacity={o} data-obj="two sides">
      {rows.map((r, i) => {
        const y = C.ys[i]
        const hi = dflt(r.hi, 0)
        const hs = dflt(r.haveS, 1)
        return (
          <g key={i}>
            {hi > 0.001 && <rect x={C.x0} y={y - 26} width={C.x1 - C.x0} height={36} rx="9" fill={WARN} opacity={0.28 * clamp(hi)} />}
            <Txt x={C.lx} y={y} s={C.ls} w={700} anchor="start" fill={SEC}>{r.label}</Txt>
            {r.need && <Txt x={C.nx} y={y} s={C.s} w={700} mono anchor="start">{r.need}</Txt>}
            {r.have && <g transform={`translate(${C.hx} ${y - 7}) scale(${hs}) translate(${-C.hx} ${-(y - 7)})`}><Txt x={C.hx} y={y} s={C.s} w={700} mono anchor="start">{r.have}</Txt></g>}
            {r.mark && <Mark kind={r.mark} x={C.mx} y={y - 7} s={0.75 * dflt(r.markS, 1)} o={dflt(r.markO)} />}
          </g>
        )
      })}
    </g>
  )
}

function StageP7({ A, P, twin }) {
  const wk = workO(twin)
  const tw7 = on(A, 'turn6') && A.since('turn6') >= 0.35 || on(A, 'cd7') || on(A, 'ten8')
  // ---- TwoSides rows (worked → twin)
  let sub, host
  if (!tw7) {
    const forty = on(A, 'forty3'), fit = on(A, 'fit3'), four = on(A, 'four4')
    sub = {
      label: 'Subnets', need: on(A, 'six0') ? '≥ 6' : '≥ ?',
      have: four ? 'have 4' : fit ? '?' : on(A, 'works2') && !forty ? 'have 8' : '',
      mark: four ? 'no' : on(A, 'works2') && !forty ? 'ok' : null, markO: four ? pp(A, 'four4', 0.3) : pp(A, 'works2', 0.3),
      hi: Math.max(bmp(A, 'subnets1', 1.4), bmp(A, 'subnet4', 1.0), on(A, 'test4') ? 0.8 * pp(A, 'test4', 0.3) : 0),
    }
    host = {
      label: 'Hosts', need: on(A, 'twentysix4') ? '≥ 40 → /26' : forty ? '≥ 40' : on(A, 'twentyfive0') ? '≥ 25' : '≥ ?',
      have: on(A, 'twentysix4') ? 'have 62' : fit ? '?' : on(A, 'thirty2') && !forty ? 'have 30' : '',
      mark: on(A, 'twentysix4') ? 'ok' : on(A, 'works2') && !forty ? 'ok' : null, markO: on(A, 'twentysix4') ? pp(A, 'twentysix4', 0.3) : pp(A, 'works2', 0.3),
      hi: Math.max(bmp(A, 'hosts2', 1.4), bmp(A, 'hostc', 1.0), on(A, 'test4') ? 0.8 * pp(A, 'test4', 0.3) : 0),
    }
    const g = bmp(A, 'guess3', 0.8)
    if (fit && !four) { sub.haveS = pulseS(g); host.haveS = pulseS(g) }
  } else {
    const nX = bmp(A, 'neither9', 0.9)
    sub = { label: 'Subnets', need: on(A, 'ten8') ? '≥ 10' : '≥ ?', have: on(A, 'eight9') ? 'have 8' : '?', mark: on(A, 'eight9') ? 'no' : null, markO: pp(A, 'eight9', 0.3), markS: pulseS(nX) }
    host = { label: 'Hosts', need: on(A, 'ten8') ? '≥ 20' : '≥ ?', have: on(A, 'fourteen8') ? 'have 14' : '?', mark: on(A, 'fourteen8') ? 'no' : null, markO: pp(A, 'fourteen8', 0.3), markS: pulseS(nX), hi: bmp(A, 'other9', 1.4) }
  }
  // the twin flip blinks the rows while their values reset; desktop: they step out for the countdown ring
  const blink = 1 - 0.8 * bmp(A, 'turn6', 0.7)
  const cdK = !P && on(A, 'cd7') ? (on(A, 'ten8') ? pp(A, 'ten8', 0.4) : out(A, 'cd7', 0.3)) : 1
  const sidesO = pp(A, 'both0', 0.4) * blink * cdK
  // ---- bar
  const at = P ? { x0: 24, x1: 516, y: 540 } : { x0: 80, x1: 880, y: 470 }
  const G = blockGeo({ P, at, thick: 44, outline: true })
  const barO = pp(A, 'twentyseven1', 0.3)
  const split = on(A, 'eight5')
    ? { n: 8, p: pp(A, 'eight5', 0.6), hi: on(A, 'eight5', 0.4) ? [4, 5] : [], spare: on(A, 'eight5', 0.4) ? [6, 7] : [] }
    : on(A, 'four4')
    ? { n: 4, p: pp(A, 'four4', 0.6), extra: ['5', '6'], extraO: pp(A, 'four4', 0.6) * out(A, 'good4', 0.5) }
    : { n: 8, p: pp(A, 'twentyseven1', 0.8), spare: on(A, 'spare2') && !on(A, 'change3') ? [6, 7] : [] }
  const ghostX = pp(A, 'four4', 0.4, 0.4) * out(A, 'good4', 0.5)
  const spareO = Math.max(pp(A, 'spare2', 0.3) * out(A, 'change3', 0.3), pp(A, 'eight5', 0.3, 0.4))
  const segW8 = (G.x1 - G.x0) / 8
  // ---- ladders
  const lad1 = pp(A, 'smallest1', 0.4) * out(A, 'change3', 0.4)
  const lad2 = pp(A, 'four8', 0.4) * out(A, 'other9', 0.4)
  const LD = P ? { x: 40, y: 360, pitch: 34 } : { x: 640, y: 256, pitch: 40, w: 240 }
  const yA = P ? [288, 326] : [280, 324]
  return (
    <g data-obj="p7 stage">
      <TwoSides P={P} o={sidesO} rows={[sub, host]} />
      <g opacity={wk}>
        <DeckPulse P={P} i={6} k={bmp(A, 'seven0', 1.2)} />
        {lad1 > 0.001 && <PowLadder P={P} x={LD.x} y={LD.y} pitch={LD.pitch} w={LD.w} mode="subnets" need={6} needO={pp(A, 'least1', 0.4)} o={lad1}
          rows={[{ n: 2, val: '4', ok: on(A, 'few1') ? false : null, p: pp(A, 'second1', 0.4) }, { n: 3, val: '8', ok: on(A, 'third1', 0.3) ? true : null, p: pp(A, 'third1', 0.4) }]} />}
        {barO > 0.001 && <g>
          <SplitBar P={P} at={at} thick={44} o={barO} split={{ ...split, title: on(A, 'eight5') ? 'a /23 = 8 × /26' : '192.168.1.0/24', titleO: 1 }} />
          {[4, 5].map(i => <Mark key={`ok${i}`} kind="ok" x={G.x0 + (i + 0.5) * segW8} y={G.top + G.thick / 2} s={0.7} o={pp(A, 'eight5', 0.3, 0.5)} />)}
          <Txt x={G.x0 + 7 * segW8} y={G.y + 24} s={19} w={800} o={spareO}>spare</Txt>
          <Mark kind="no" x={P ? 468 : 730} y={P ? G.top - 22 : G.top - 20} o={ghostX} />
        </g>}
        <MarkPill x={P ? 270 : 760} y={P ? 386 : 302} anchor="middle" kind="no" text="won't fit" o={pp(A, 'wont4', 0.3)} />
        {/* «pull»: the two counts pull against each other */}
        {(() => {
          const k = pp(A, 'pull4', 0.4)
          if (k <= 0.001) return null
          const ax = P ? 502 : 610
          return (
            <g opacity={k}>
              <path d={`M ${ax} ${yA[0] - 18} L ${ax} ${yA[1] + 2} M ${ax - 6} ${yA[0] - 10} L ${ax} ${yA[0] - 18} L ${ax + 6} ${yA[0] - 10} M ${ax - 6} ${yA[1] - 6} L ${ax} ${yA[1] + 2} L ${ax + 6} ${yA[1] - 6}`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              <Txt x={P ? 270 : 80} y={P ? 446 : 366} s={P ? 19 : 20} w={700} anchor={P ? 'middle' : 'start'}>{typ('↕ more of one, less of the other', pp(A, 'pull4', 1.0))}</Txt>
            </g>
          )
        })()}
        {/* b5: the fix */}
        {P
          ? <g>
            <MarkPill x={66} y={600} text="fix: a bigger block (/23)" o={pp(A, 'bigger5', 0.4)} />
            <MarkPill x={372} y={600} text="or VLSM" o={pp(A, 'vlsm5', 0.4)} />
          </g>
          : <g>
            <MarkPill x={80} y={500} text="fix: a bigger block (/23)" o={pp(A, 'bigger5', 0.4)} />
            <MarkPill x={420} y={500} text="or VLSM" o={pp(A, 'vlsm5', 0.4)} />
          </g>}
        {/* the card's amber "40" */}
        <CardBox P={P} line={1} from={14} to={16} o={pp(A, 'change3', 0.4, 0.6)} />
      </g>
      {/* ---------------- twin ---------------- */}
      {lad2 > 0.001 && <PowLadder P={P} x={LD.x} y={LD.y} pitch={LD.pitch} w={LD.w} mode="subnets" need={10} o={lad2}
        rows={[{ n: 3, val: '8', ok: false, p: pp(A, 'eight8', 0.4) }, { n: 4, val: '16', ok: true, p: pp(A, 'four8', 0.4) }]} />}
      {pp(A, 'twentyeights8', 0.3) > 0.001 && <g>
        <SplitBar P={P} at={at} thick={44} o={pp(A, 'twentyeights8', 0.3)} split={on(A, 'eight9')
          ? { n: 8, p: pp(A, 'eight9', 0.6), extra: ['9', '10'], extraO: pp(A, 'eight9', 0.6) }
          : { n: 16, p: pp(A, 'twentyeights8', 0.9) }} />
        <Txt x={G.x0} y={G.top - 14} s={P ? 19 : 20} w={800} anchor="start" o={pp(A, 'twentyeights8', 0.3)}>{on(A, 'eight9') ? '192.168.8.0/24 → 8 × /27' : '192.168.8.0/24 → 16 × /28'}</Txt>
        <Mark kind="no" x={P ? 468 : 730} y={P ? G.top - 22 : G.top - 20} o={pp(A, 'eight9', 0.4, 0.4)} s={pulseS(bmp(A, 'neither9', 0.9))} />
      </g>}
      <MarkPill x={P ? 270 : 480} y={P ? 600 : 500} anchor="middle" kind="no" text="No: not from one /24" o={pp(A, 'no9', 0.4)} s={1 + 0.06 * bmp(A, 'no9', 0.6)} />
    </g>
  )
}
StageP7.frame = (A, P) => {
  const twinOn = on(A, 'turn6')
  if (!twinOn) {
    const sfx = on(A, 'twentysix4') ? typ(' → /26s?', pp(A, 'twentysix4', 0.5)) : on(A, 'change3') ? ' → ?' : on(A, 'twentyseven1') ? typ(' → /27', pp(A, 'twentyseven1', 0.4)) : ''
    const l1 = typed(A, [['192.168.1.0', 'ninetytwo0', 2.2], ['/24', 'twentyfour0', 0.3]]) + sfx
    let l2, l3 = ''
    if (on(A, 'change3')) { l2 = typ('6 subnets · ≥ 40 hosts each', pp(A, 'change3', 0.6)) }
    else if (P) { l2 = typed(A, [['6 subnets', 'six0', 0.4], [' · equal size', 'same0', 0.5]]); l3 = typ('≥ 25 hosts each', pp(A, 'twentyfive0', 0.6)) }
    else l2 = typed(A, [['6 subnets', 'six0', 0.4], [' · equal size', 'same0', 0.5], [' · ≥ 25 hosts each', 'twentyfive0', 0.6]])
    return { card: { lines: [M(l1), M(l2)], pLines: [M(l1), M(l2), M(l3)] } }
  }
  const worked = { lines: [M('192.168.1.0/24 → /26s?'), M('6 subnets · ≥ 40 hosts each')], pLines: [M('192.168.1.0/24 → /26s?'), M('6 subnets · ≥ 40 hosts each')], mode: 'worked' }
  const l1 = typ('192.168.8.0/24', pp(A, 'eight6', 0.8)) + (on(A, 'twentyeights8') ? typ(' → /28s?', pp(A, 'twentyeights8', 0.4)) : '')
  const l2 = typed(A, [['10 equal subnets', 'ten6', 0.6], [' · ≥ 20 hosts each', 'twenty6', 0.6]])
  const q = typ(' · Possible?', pp(A, 'done6', 0.4))
  return {
    card: { lines: [M(l1), M(l2 + q)], pLines: [M(l1), M(l2), M(q.replace(' · ', ''))], prev: worked },
    deck: { current: 6, done: on(A, 'tested9') ? 7 : 6 },
  }
}
registerWorkoutStage(7, StageP7)
