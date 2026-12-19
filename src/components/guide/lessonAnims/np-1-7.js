'use client'
// Chapter 1.7 (IPv4 addressing and subnetting) shared drawings, used by all three parts. Source of truth:
// docs/video-plans/network-plus-1-7.md (APPROVED v3), "Shared components (np-1-7.js) — reconciled (v2)". The scenes live
// in np-1-7a.js … np-1-7g.js (+ the workout pieces in np-1-7w.js) and import these, so a callback is the same picture.
// Every drawing is presentational: it takes opacities / progress values (0..1) that the scene computes from its cues, and
// never reads cues itself (`t` is only a clock for moving dashes).
// - bitGeo + BitCells: bit rows in four layouts (row32 / stack32, big8, row16, row8); MaskLine: the amber network | host line
// - AndLadder (bit rows, one column per bit) and DecLadder (the AND in decimal octet boxes)
// - BlockLine core + blockGeo, with the wrappers NumberLine (window, stubs, minor, hop, ghostBlocks, pieces, endTags,
//   markers' moveTo), PlanBar (segs, vertical, comb, flags, candidate) and SplitBar (split, spare, extra, title)
// - AddrTiles (four octet tiles + prefix pill + mask line), AddressCard (the IP configuration card)
// - LanMap (the clinic LAN: full / mini / center layouts), PowRow, MaskLadder, PowLadder, BitStrip, AddrGrid (dot / cell /
//   slot), LookAlikes (lines / cards), StepList
// Ranges are HALF-OPEN everywhere: [from, to) of cells, bits, columns or values (borrow [0, 2] = the first two cells).
// Colours: network bits / used space = NET (a light --text-primary tint fill); host bits = open cells with a thin solid
// --text-secondary outline; an EMPTY slot = dashed outline; amber (--warning) = the line, borrowed bits, the interesting
// octet, a trap; neutral ✕ = wrong by design; red only for a named fault; ✓ = --success. Never a layer colour.
// Never scale text: shapes scale, labels stay ≥ 20 desktop / ≥ 19 phone units.
import { useId } from 'react'
import { KIT } from '@/components/guide/LessonAnims'
import { Glyph, Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Link, Lt, Hull, halfOf } from '@/components/guide/lessonAnims/np-1-6'
import { RowTable } from '@/components/guide/lessonAnims/np-1-5'

const { Txt, Pill, XBadge, tint, clamp, mix, along } = KIT

export const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
export const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const dflt = (v, d = 1) => (v == null ? d : v)
export const NET = tint('var(--text-primary)', 18)
export const WARN = 'var(--warning)'
const FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', OK = 'var(--success)'
const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)'
const easeK = x => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)
const has = (arr, i) => Array.isArray(arr) && arr.includes(i)
// keep a centred text of width w inside the 24-unit margins
const clampX = (x, w, P) => clamp(x, 24 + w / 2, (P ? 516 : 936) - w / 2)
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)

// Superscripts for powers on screen (2⁶, 2ʰ − 2, 2ᵇ). pow(2, 'h') → "2ʰ".
const SUPS = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', h: 'ʰ', b: 'ᵇ', n: 'ⁿ', '-': '⁻', '+': '⁺' }
export const sup = s => String(s).split('').map(c => SUPS[c] ?? c).join('')
export const pow = (base, e) => `${base}${sup(e)}`
// 4,096 style thousands
export const num = v => Number(v).toLocaleString('en-US')

// ✓ in --success and the neutral / fault ✕
export function OkMark({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="15" fill="var(--background)" stroke={OK} strokeWidth="3" />
      <path d="M -7 0 L -2 6 L 8 -6" fill="none" stroke={OK} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
export function Mark({ kind, x, y, o = 1, s = 1 }) {
  if (!kind || o <= 0.001) return null
  if (kind === 'ok' || kind === true) return <OkMark x={x} y={y} o={o} s={s} />
  return <XBadge x={x} y={y} o={o} s={s * 0.88} tone={kind === 'fault' ? undefined : 'neutral'} />
}

// A diagonal hatch fill (a pattern def + a rect). c = stroke colour.
function HatchRect({ x, y, w, h, c = SEC, o = 1, rx = 4, outline }) {
  const id = `h${useId().replace(/:/g, '')}`
  if (o <= 0.001 || w <= 0.5) return null
  return (
    <g opacity={o}>
      <defs>
        <pattern id={id} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke={c} strokeWidth="2.4" opacity="0.75" />
        </pattern>
      </defs>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={`url(#${id})`} stroke={outline || c} strokeWidth="1.6" />
    </g>
  )
}

// ====================================================================================================================
// bitGeo + BitCells
// ====================================================================================================================
// bitGeo(P, { n = 32, mode, x, y, cell, cellH, gap, octGap, pitch, digit, placeS, placeDy }) → { cells: [{ x, y, w, h,
// octet, bit, i, row }], octets: [{ x0, x1, y, y1, cx }], boundary(k) → [x, y0, y1] (+ .h = { x0, x1, y } when k falls
// between two stacked rows, + .row), x0, x1, y0, y1, w, h, rowW, mode, P, digit, placeS, placeDy, rows }.
// Modes: row32 (desktop; asked on a phone it becomes stack32, and stack32 on desktop becomes row32), stack32 (phone, four
// rows of 8), big8 (one octet, focused), row16 (two octets; phone = two stacked rows of 8), row8. Default mode by n:
// 32 → row32/stack32, 16 → row16, 8 → row8. `x` = left edge, `y` = top of the first row.
export function bitGeo(P, o = {}) {
  const n = o.n ?? (o.mode === 'big8' || o.mode === 'row8' ? 8 : o.mode === 'row16' ? 16 : 32)
  let mode = o.mode || (n === 32 ? 'row32' : n === 16 ? 'row16' : 'row8')
  if (mode === 'row32' && P) mode = 'stack32'
  if (mode === 'stack32' && !P) mode = 'row32'
  let d
  if (mode === 'row32') d = { x: 101, y: 250, w: 22, h: 30, gap: 0, octGap: 18, perRow: 32, pitch: 0, digit: 20 }
  else if (mode === 'stack32') d = { x: 150, y: 200, w: 40, h: 40, gap: 0, octGap: 0, perRow: 8, pitch: 54, digit: 22 }
  else if (mode === 'big8') d = P ? { x: 41, y: 300, w: 52, h: 52, gap: 6, octGap: 0, perRow: 8, pitch: 0, digit: 28, placeS: 20, placeDy: 14 } : { x: 196, y: 260, w: 64, h: 64, gap: 8, octGap: 0, perRow: 8, pitch: 0, digit: 34, placeS: 22, placeDy: 18 }
  else if (mode === 'row16') d = P ? { x: 150, y: 200, w: 40, h: 40, gap: 0, octGap: 0, perRow: 8, pitch: 54, digit: 22 } : { x: 330, y: 250, w: 30, h: 34, gap: 0, octGap: 20, perRow: 16, pitch: 0, digit: 20 }
  else d = P ? { x: 118, y: 300, w: 44, h: 40, gap: 4, octGap: 4, perRow: 8, pitch: 0, digit: 22 } : { x: 290, y: 250, w: 44, h: 34, gap: 4, octGap: 4, perRow: 8, pitch: 0, digit: 20 }
  const w = o.cell ?? d.w
  const h = o.cellH ?? (mode === 'big8' && o.cell != null ? o.cell : d.h)
  const gap = o.gap ?? d.gap
  const octGap = o.octGap ?? (d.octGap || gap)
  const pitch = o.pitch ?? (d.pitch || h + 14)
  const x0 = o.x ?? d.x, y0 = o.y ?? d.y
  const minDigit = P ? 22 : 20
  const digit = o.digit ?? (mode === 'big8' && o.cell != null ? Math.max(minDigit, Math.round(w * 0.53)) : d.digit)
  const placeS = o.placeS ?? d.placeS ?? 19
  const placeDy = o.placeDy ?? d.placeDy ?? 10
  const cells = []
  let cx = x0
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / d.perRow), col = i % d.perRow
    if (col === 0) cx = x0
    cells.push({ x: cx, y: y0 + row * pitch, w, h, octet: Math.floor(i / 8), bit: i % 8, i, row })
    cx += w + ((col + 1) % 8 === 0 ? octGap : gap)
  }
  const octets = []
  for (let k = 0; k < Math.ceil(n / 8); k++) {
    const a = cells[k * 8], b = cells[Math.min(n, k * 8 + 8) - 1]
    octets.push({ x0: a.x, x1: b.x + w, y: a.y, y1: a.y + h, cx: (a.x + b.x + w) / 2 })
  }
  const X0 = Math.min(...cells.map(c => c.x)), X1 = Math.max(...cells.map(c => c.x + w))
  const Y1 = Math.max(...cells.map(c => c.y + h))
  const rows = Math.ceil(n / d.perRow)
  const bInt = k => {
    if (k <= 0) { const c = cells[0]; const r = [c.x - Math.max(gap, 4) / 2, c.y, c.y + h]; r.row = 0; return r }
    if (k >= n) { const c = cells[n - 1]; const r = [c.x + w + Math.max(gap, 4) / 2, c.y, c.y + h]; r.row = c.row; return r }
    const a = cells[k - 1], b = cells[k]
    if (a.row !== b.row) { const r = [b.x - Math.max(gap, 4) / 2, b.y, b.y + h]; r.h = { x0: X0, x1: X1, y: (a.y + h + b.y) / 2 }; r.row = b.row; return r }
    const r = [(a.x + w + b.x) / 2, a.y, a.y + h]; r.row = a.row; return r
  }
  const boundary = k => {
    const f = Math.floor(k), c = Math.ceil(k)
    if (f === c || Math.abs(k - Math.round(k)) < 0.001) return bInt(Math.round(k))
    const A = bInt(f), B = bInt(c)
    if (A.row !== B.row || A.h || B.h) return k - f < 0.5 ? A : B
    const r = [mix(A[0], B[0], k - f), A[1], A[2]]; r.row = A.row; return r
  }
  return { cells, octets, boundary, x0: X0, x1: X1, y0, y1: Y1, w, h, gap, octGap, rowW: X1 - X0, mode, P, n, digit, placeS, placeDy, rows, pitch }
}

const PLACES = [128, 64, 32, 16, 8, 4, 2, 1]

// BitCells({ P, geo, bits = null, typeP = 1, cellO = [], state = {}, netTo, borrow, place = 0, placeHi = [], dec = [],
// decO = 1, cursor = null, cursorO = 0, sum, sumO = 0, sumAt = 'below', label, labelO = 1, badge, brackets = [], pulse = 0,
// o = 1, empty }) — draws a bitGeo layout (pass `geo`, or the bitGeo options as `g`).
// - bits: '0' | '1' | 'x' per cell (a string), or null for empty dashed slots. typeP 0..1 types the digits left to right;
//   cellO[i] multiplies one digit's opacity.
// - state[i] = { hi, warn, dim, ring, flip } (glow · amber outline · 35% · an expanding ring 0..1 · the digit flips from its
//   other value 0..1); netTo (0..n, may be fractional): cells before it are FILLED network cells.
// - borrow [from, to, p]: amber outlines + a "borrowed" bracket under those cells (19 units).
// - place 0..1: place values 128 … 1 over each octet (big8 / row8 / row16; not row32 / stack32); placeHi [i] lights one.
// - dec: per-octet decimals (row32: above the octet; stack32 / phone row16: end-anchored at x0 − 18; big8 / row8: right of
//   the row); decO a number or a per-octet array.
// - cursor: a cell index (may be fractional): an amber bar before that cell + a soft glow on it (cursorO).
// - sum: text typed by sumO; sumAt 'below' (desktop 26 units at the row bottom + 46, phone 24 at + 40, two lines over 26
//   characters on phones) or 'right' (desktop x1 + 20, 22 units; phones always below).
// - label (19 / 700): end-anchored at x0 − 16 when x0 ≥ 140, else start-anchored at x0 over the row (desktop y − 34,
//   phone y − 8). badge { kind: 'ok' | 'no', o } at the row's right end. brackets [{ from, to, text, side, o }].
// - pulse 0..1: a light sweeping the cells left to right once.
export function BitCells({ P, geo, g, bits = null, typeP = 1, cellO = [], state = {}, netTo, borrow, place = 0, placeHi = [], dec = [], decO = 1, cursor = null, cursorO = 0, sum, sumO = 0, sumAt = 'below', label, labelO = 1, badge, brackets = [], pulse = 0, o = 1 }) {
  const G = geo || bitGeo(P, g || {})
  if (o <= 0.001) return null
  const n = G.n
  const big = G.mode === 'big8'
  const placesOk = G.mode === 'big8' || G.mode === 'row8' || (G.mode === 'row16' && !P)
  const ds = G.digit
  const bitAt = i => (bits == null ? null : String(bits)[i] ?? null)
  const typedK = i => (bits == null ? 0 : clamp((clamp(typeP) * n - i) * 2.5))
  const decOf = k => (Array.isArray(decO) ? dflt(decO[k], 0) : decO)
  const stackish = G.mode === 'stack32' || (G.mode === 'row16' && P)
  const cur = cursor == null ? null : clamp(cursor, 0, n)
  const curCell = cur == null ? null : G.cells[Math.min(n - 1, Math.floor(cur))]
  const curB = cur == null ? null : G.boundary(cur)
  const pulseI = pulse > 0.001 && pulse < 0.999 ? pulse * (n + 2) - 1 : null
  const sumLines = sum == null ? [] : P && String(sum).length > 26 ? (() => { const s = String(sum); const k = s.lastIndexOf(' ', 26); return [s.slice(0, k > 0 ? k : 26), s.slice(k > 0 ? k + 1 : 26)] })() : [String(sum)]
  const rowMidY = G.y0 + G.h / 2
  return (
    <g opacity={o} data-obj="bits">
      {/* glows behind */}
      {G.cells.map(c => {
        const st = state[c.i] || {}
        const pk = pulseI == null ? 0 : clamp(1 - Math.abs(pulseI - c.i) / 1.6)
        return <g key={`g${c.i}`}>{glowR(c.x, c.y, c.w, c.h, Math.max(dflt(st.hi, 0), pk * 0.8), 6)}</g>
      })}
      {curCell && cursorO > 0.001 && <rect x={curCell.x - 4} y={curCell.y - 6} width={curCell.w + 8} height={curCell.h + 12} rx="6" fill={WARN} opacity={0.22 * cursorO} />}
      {/* cells */}
      {G.cells.map(c => {
        const st = state[c.i] || {}
        const netK = netTo == null ? 0 : clamp(netTo - c.i)
        const empty = bits == null
        const bw = borrow && c.i >= borrow[0] && c.i < borrow[1] ? clamp(dflt(borrow[2])) : 0
        return (
          <g key={`c${c.i}`} opacity={st.dim ? 1 - 0.65 * clamp(st.dim) : 1}>
            <rect x={c.x} y={c.y} width={c.w} height={c.h} rx={big ? 7 : 4} fill={netK > 0.001 ? NET : 'none'} fillOpacity={netK > 0.001 ? netK : undefined} stroke={SEC} strokeWidth={big ? 2 : 1.6} strokeDasharray={empty ? '5 4' : undefined} />
            {bw > 0.001 && <rect x={c.x} y={c.y} width={c.w} height={c.h} rx={big ? 7 : 4} fill="none" stroke={WARN} strokeWidth="3.2" opacity={bw} />}
            {dflt(st.warn, 0) > 0.001 && <rect x={c.x - 1.5} y={c.y - 1.5} width={c.w + 3} height={c.h + 3} rx={big ? 8 : 5} fill="none" stroke={WARN} strokeWidth="3.2" opacity={clamp(st.warn)} />}
            {st.ring != null && st.ring > 0.001 && st.ring < 0.999 && <circle cx={c.x + c.w / 2} cy={c.y + c.h / 2} r={mix(c.w * 0.55, c.w * 0.95, st.ring)} fill="none" stroke={PRI} strokeWidth="2.4" opacity={1 - st.ring} />}
          </g>
        )
      })}
      {/* digits */}
      {bits != null && G.cells.map(c => {
        const st = state[c.i] || {}
        const b = bitAt(c.i)
        if (b == null || b === ' ') return null
        const k = typedK(c.i) * dflt(cellO[c.i])
        if (k <= 0.001) return null
        const fl = st.flip == null ? 1 : clamp(st.flip)
        const shown = fl < 0.5 && (b === '0' || b === '1') ? (b === '0' ? '1' : '0') : b
        const sy = st.flip == null ? 1 : Math.max(0.05, Math.abs(1 - 2 * fl))
        const cxm = c.x + c.w / 2, cym = c.y + c.h / 2
        const pop = 1 + 0.2 * (1 - clamp(typedK(c.i)))
        return (
          <g key={`d${c.i}`} opacity={k * (st.dim ? 1 - 0.65 * clamp(st.dim) : 1)} transform={`translate(${cxm} ${cym}) scale(${pop} ${sy * pop}) translate(${-cxm} ${-cym})`}>
            <Txt x={cxm} y={cym + ds * 0.36} s={ds} w={800} mono fill={b === 'x' ? SEC : PRI}>{shown}</Txt>
          </g>
        )
      })}
      {/* place values */}
      {placesOk && place > 0.001 && G.cells.map(c => {
        const hi = has(placeHi, c.i)
        return (
          <g key={`p${c.i}`} opacity={clamp(place)}>
            {hi && <rect x={c.x + c.w / 2 - tw(PLACES[c.bit], G.placeS, 0.6) / 2 - 6} y={c.y - G.placeDy - G.placeS} width={tw(PLACES[c.bit], G.placeS, 0.6) + 12} height={G.placeS + 8} rx="6" fill={WARN} opacity="0.35" />}
            <Txt x={c.x + c.w / 2} y={c.y - G.placeDy - (c.w < 36 && c.bit % 2 === 0 ? 20 : 0)} s={G.placeS} w={hi ? 900 : 700} fill={hi ? PRI : SEC}>{PLACES[c.bit]}</Txt>
          </g>
        )
      })}
      {/* decimals */}
      {G.octets.map((oc, k) => {
        const v = dec[k]
        const dO = decOf(k)
        if (v == null || v === '' || dO <= 0.001) return null
        if (G.mode === 'row32') return <Txt key={`dc${k}`} x={oc.cx} y={oc.y - 12} s={22} w={800} mono o={dO}>{v}</Txt>
        if (stackish) return <Txt key={`dc${k}`} x={G.x0 - 18} y={oc.y + G.h / 2 + 9} s={24} w={800} mono anchor="end" o={dO}>{v}</Txt>
        // no room right of the row (phones): under its right end
        if (oc.x1 + 22 + tw(v, 24, 0.6) > (P ? 516 : 936)) return <Txt key={`dc${k}`} x={oc.x1} y={oc.y1 + 30} s={24} w={800} mono anchor="end" o={dO}>{v}</Txt>
        return <Txt key={`dc${k}`} x={oc.x1 + 22} y={oc.y + G.h / 2 + 9} s={24} w={800} mono anchor="start" o={dO}>{v}</Txt>
      })}
      {/* cursor bar */}
      {curB && cursorO > 0.001 && <line x1={curB[0]} y1={curB[1] - 10} x2={curB[0]} y2={curB[2] + 10} stroke={WARN} strokeWidth="4" strokeLinecap="round" opacity={cursorO} />}
      {/* borrowed bracket */}
      {borrow && clamp(dflt(borrow[2])) > 0.001 && (() => {
        const a = G.cells[borrow[0]], b = G.cells[Math.max(borrow[0], borrow[1] - 1)]
        const yb = a.y + G.h + 10
        return (
          <g opacity={clamp(dflt(borrow[2]))}>
            <path d={`M ${a.x + 2} ${yb - 6} L ${a.x + 2} ${yb} L ${b.x + b.w - 2} ${yb} L ${b.x + b.w - 2} ${yb - 6}`} fill="none" stroke={WARN} strokeWidth="2.4" />
            <Txt x={(a.x + b.x + b.w) / 2} y={yb + 22} s={19} w={800}>borrowed</Txt>
          </g>
        )
      })()}
      {brackets.map((br, j) => {
        const bo = dflt(br.o)
        if (bo <= 0.001) return null
        const a = G.cells[br.from], b = G.cells[Math.max(br.from, br.to - 1)]
        if (!a || !b) return null
        const top = br.side === 'top'
        const yb = top ? a.y - (place > 0.001 && placesOk ? G.placeDy + G.placeS + 10 : 10) : a.y + G.h + 10
        const tick = top ? 6 : -6
        return (
          <g key={`br${j}`} opacity={bo}>
            <path d={`M ${a.x + 2} ${yb + tick} L ${a.x + 2} ${yb} L ${b.x + b.w - 2} ${yb} L ${b.x + b.w - 2} ${yb + tick}`} fill="none" stroke={br.c || PRI} strokeWidth="2.2" />
            {br.text && <Txt x={clampX((a.x + b.x + b.w) / 2, tw(br.text, 19, 0.6), P)} y={top ? yb - 8 : yb + 22} s={19} w={800} fill={br.fill || PRI}>{typ(br.text, dflt(br.p))}</Txt>}
          </g>
        )
      })}
      {label && labelO > 0.001 && (G.x0 >= 140
        ? <Txt x={G.x0 - 16} y={rowMidY + 7} s={19} w={700} anchor="end" o={labelO}>{label}</Txt>
        : <Txt x={G.x0} y={G.y0 - (P ? 8 : 34)} s={19} w={700} anchor="start" o={labelO}>{label}</Txt>)}
      {badge && <Mark kind={badge.kind === 'no' ? 'no' : badge.kind} x={G.x1 + 26} y={rowMidY} o={dflt(badge.o)} />}
      {sumLines.length > 0 && sumO > 0.001 && (sumAt === 'right' && !P
        ? <Txt x={G.x1 + 20 + (badge ? 48 : 0)} y={rowMidY + 8} s={22} w={800} mono anchor="start">{typ(sumLines[0], sumO)}</Txt>
        : sumLines.map((l, j) => {
          const before = sumLines.slice(0, j).join(' ').length
          const total = sumLines.join(' ').length
          const pp = clamp((sumO * total - before) / Math.max(1, l.length))
          return <Txt key={`s${j}`} x={(G.x0 + G.x1) / 2} y={G.y1 + (P ? 40 : 46) + j * (P ? 28 : 30) - (P ? 0 : 0)} s={P ? 24 : 26} w={800} mono>{typ(l, pp)}</Txt>
        }))}
    </g>
  )
}

// MaskLine({ P, geo, k, o = 1, bracketO = 0, tags = { net: 'network', host: 'host' }, label, labelO = 0 }) — the amber
// divider at boundary k (may be fractional while it slides), 30 units past the cells on row layouts. On stacked layouts an
// octet boundary is a horizontal line between rows; elsewhere a vertical segment inside its row. bracketO: "network" over
// bits [0, k) and "host" over [k, n) under the cells (desktop 20 units at the cells' bottom + 34); phone stacked: "net" /
// "host" right of rows that are wholly one or the other, two mini brackets under a split row. label = a pill on the
// line's top ("the line").
export function MaskLine({ P, geo, g, k, o = 1, bracketO = 0, tags = { net: 'network', host: 'host' }, label, labelO = 0 }) {
  const G = geo || bitGeo(P, g || {})
  if (o <= 0.001 || k == null) return null
  const B = G.boundary(k)
  const stackish = G.mode === 'stack32' || (G.mode === 'row16' && P)
  const over = stackish ? 7 : 30
  let line, top
  if (B.h) { line = <line x1={B.h.x0 - 22} y1={B.h.y} x2={B.h.x1 + 22} y2={B.h.y} stroke={WARN} strokeWidth="4.5" strokeLinecap="round" />; top = [B.h.x1 + 22, B.h.y] }
  else { line = <line x1={B[0]} y1={B[1] - over} x2={B[0]} y2={B[2] + over} stroke={WARN} strokeWidth="4.5" strokeLinecap="round" />; top = [B[0], B[1] - over] }
  // stacked layouts: the label pill sits above the whole stack, over the line's x
  if (stackish) top = [B.h ? (B.h.x0 + B.h.x1) / 2 : B[0], G.y0 - 4]
  const n = G.n
  const kk = clamp(k, 0, n)
  const brk = (from, to, text, j) => {
    if (to - from < 0.5) return null
    const a = G.cells[Math.max(0, Math.floor(from))], b = G.cells[Math.min(n - 1, Math.ceil(to) - 1)]
    if (!a || !b) return null
    const yb = Math.max(a.y, b.y) + G.h + 12
    return (
      <g key={j}>
        <path d={`M ${a.x + 2} ${yb - 6} L ${a.x + 2} ${yb} L ${b.x + b.w - 2} ${yb} L ${b.x + b.w - 2} ${yb - 6}`} fill="none" stroke={PRI} strokeWidth="2.2" />
        <Txt x={(a.x + b.x + b.w) / 2} y={yb + 22} s={P ? 19 : 20} w={800}>{text}</Txt>
      </g>
    )
  }
  let tagEls = null
  if (bracketO > 0.001) {
    if (!stackish) tagEls = <g opacity={bracketO}>{brk(0, kk, tags.net, 'n')}{brk(kk, n, tags.host, 'h')}</g>
    else {
      const per = 8
      const els = []
      for (let r = 0; r < G.rows; r++) {
        const s0 = r * per, s1 = Math.min(n, s0 + per)
        const ry = G.cells[s0].y + G.h / 2 + 7
        if (kk >= s1) els.push(<Txt key={`r${r}`} x={G.x1 + 4} y={ry} s={19} w={800} anchor="start">net</Txt>)
        else if (kk <= s0) els.push(<Txt key={`r${r}`} x={G.x1 + 4} y={ry} s={19} w={800} anchor="start">host</Txt>)
        // a split row gets two mini brackets under it only when it is the last row (there is no room between rows)
        else if (r === G.rows - 1) { els.push(brk(s0, kk, 'net', `a${r}`)); els.push(brk(kk, s1, 'host', `b${r}`)) }
      }
      tagEls = <g opacity={bracketO}>{els}</g>
    }
  }
  return (
    <g opacity={o} data-obj="mask line">
      {line}
      {tagEls}
      {label && labelO > 0.001 && <Pill x={clampX(top[0], tw(label, 19) + 28, P)} y={top[1] - 18} text={label} s={19} c={WARN} o={labelO} />}
    </g>
  )
}

// ====================================================================================================================
// AndLadder (bits) and DecLadder (decimal)
// ====================================================================================================================
// AndLadder({ P, rows, width = 8, x0, y0, pitch, cell, gap, cursor = null, result, resultO = 1, rules = 0, place = 0,
// colHi, divider, brackets = [], blockTags = [], o = 1 }) — aligned rows of bits, one column per bit.
// rows: [{ label, value, p = 1, o = 1, x: 'neutral' | 'fault', ghost = false, dec, hi }]. Desktop: labels end-anchored
// at x0 − 16 (mono 20), x0 330, row tops 300 / 350 / 400 (pitch 50), the decimal start-anchored 24 right of the cells
// (24 units). Phone row8: labels start at x 24 (mono 19), cells 44 × 40 from x 118, row tops from y0 200 at pitch 48.
// Phone row16: grouped BY OCTET: block 1 rows y0 + r × 44, block 2 rows y0 + 160 + r × 44, cells 40 × 40 gap 4 from x 150,
// labels repeated at x 24, blockTags [{ text, p, o }] at each block's first row y − 14 (no place values there). On phones
// the decimal (`dec`) is not drawn (the scene places it). cursor (a column, may be fractional) writes the result row (default
// the last) as it passes. colHi { from, to, style: 'glow' | 'outline' }, divider { k, p } (amber dashed, after column k),
// brackets [{ from, to, text, side: 'top' | 'right', rows: [r0, r1], o, p }].
export function andGeo(P, { rows = 3, width = 8, x0, y0, pitch, cell, gap } = {}) {
  const phone16 = P && width === 16
  const out = []
  for (let r = 0; r < rows; r++) {
    if (phone16) {
      const X = x0 ?? 150, Y = y0 ?? 200, pt = pitch ?? 44
      out.push([0, 1].map(b => bitGeo(true, { n: 8, mode: 'row8', x: X, y: Y + b * 160 + r * pt, cell: cell ?? 40, cellH: cell ?? 40, gap: gap ?? 4 })))
    } else if (width === 16) {
      const Y = y0 ?? 300, pt = pitch ?? 50
      out.push([bitGeo(false, { n: 16, mode: 'row16', x: x0 ?? 330, y: Y + r * pt, cell })])
    } else {
      const Y = y0 ?? (P ? 200 : 300), pt = pitch ?? (P ? 48 : 50)
      out.push([bitGeo(P, { n: 8, mode: 'row8', x: x0 ?? (P ? 118 : 330), y: Y + r * pt, cell, gap })])
    }
  }
  return out
}
export function AndLadder({ P, rows = [], width = 8, x0, y0, pitch, cell, gap, cursor = null, result, resultO = 1, rules = 0, place = 0, colHi, divider, brackets = [], blockTags = [], o = 1 }) {
  if (o <= 0.001) return null
  const G = andGeo(P, { rows: rows.length, width, x0, y0, pitch, cell, gap })
  const phone16 = P && width === 16
  const resI = result ?? rows.length - 1
  const nCol = width
  // a column's segment (x of the cell, which block) per row
  const colCell = (r, c) => {
    const parts = G[r]
    if (phone16) { const gg = parts[Math.floor(c / 8)]; return gg.cells[c % 8] }
    return parts[0].cells[c]
  }
  const colBound = (r, k) => {
    if (phone16) { const b = Math.min(1, Math.floor(Math.min(k, nCol - 0.001) / 8)); return G[r][b].boundary(k - b * 8) }
    return G[r][0].boundary(k)
  }
  const els = []
  // the last row whose cells are drawn (phones draw ghost rows as labels only)
  const lastDrawn = P ? rows.reduce((m, r, i) => (!r.ghost ? i : m), 0) : rows.length - 1
  // column highlight
  if (colHi && rows.length) {
    const style = colHi.style || 'glow'
    const blocks = phone16 ? [0, 1] : [0]
    blocks.forEach(bk => {
      const from = Math.max(colHi.from, bk * 8), to = Math.min(colHi.to, phone16 ? bk * 8 + 8 : nCol)
      if (to <= from) return
      const a = colCell(0, from), b = colCell(lastDrawn, to - 1)
      const x = a.x - 4, y = a.y - 4, w = b.x + b.w - a.x + 8, h = b.y + b.h - a.y + 8
      els.push(style === 'outline'
        ? <rect key={`ch${bk}`} x={x} y={y} width={w} height={h} rx="8" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="7 5" opacity={dflt(colHi.o)} />
        : <rect key={`ch${bk}`} x={x} y={y} width={w} height={h} rx="8" fill={WARN} opacity={0.25 * dflt(colHi.o)} />)
    })
  }
  const curOn = cursor != null
  rows.forEach((r, ri) => {
    const ro = dflt(r.o)
    if (ro <= 0.001) return
    const parts = G[ri]
    const isRes = ri === resI
    const value = String(r.value ?? '')
    parts.forEach((gg, bk) => {
      const off = phone16 ? bk * 8 : 0
      if (r.ghost) {
        if (P) return
        els.push(<g key={`gh${ri}-${bk}`} opacity={ro}>{gg.cells.map(c => <rect key={c.i} x={c.x} y={c.y} width={c.w} height={c.h} rx="4" fill="none" stroke={WARN} strokeWidth="1.8" strokeDasharray="5 4" />)}</g>)
        return
      }
      const bitsHere = value.length ? value.slice(off, off + gg.n).padEnd(gg.n, ' ') : null
      const cellOv = curOn && isRes ? gg.cells.map(c => (c.i + off < cursor ? 1 : 0)) : []
      const net = r.netTo != null ? r.netTo - off : undefined
      els.push(<BitCells key={`r${ri}-${bk}`} P={P} geo={gg} bits={bitsHere && bitsHere.trim() ? bitsHere : (value ? bitsHere : null)} typeP={dflt(r.p)} cellO={cellOv} netTo={net} state={r.state ? Object.fromEntries(Object.entries(r.state).map(([k, v]) => [Number(k) - off, v])) : {}} o={ro} />)
    })
    // label
    if (r.label) {
      if (phone16) parts.forEach((gg, bk) => els.push(<Txt key={`l${ri}-${bk}`} x={24} y={gg.y0 + gg.h / 2 + 7} s={19} w={800} mono anchor="start" o={ro}>{r.label}</Txt>))
      else if (P) els.push(<Txt key={`l${ri}`} x={24} y={parts[0].y0 + parts[0].h / 2 + 7} s={19} w={800} mono anchor="start" o={ro}>{r.label}</Txt>)
      else els.push(<Txt key={`l${ri}`} x={parts[0].x0 - 16} y={parts[0].y0 + parts[0].h / 2 + 7} s={20} w={800} mono anchor="end" o={ro * (r.ghost ? 0.9 : 1)} fill={r.ghost ? WARN : PRI}>{r.label}</Txt>)
    }
    const last = parts[parts.length - 1]
    if (r.x && !(P && r.ghost)) els.push(<Mark key={`x${ri}`} kind={r.x === 'fault' ? 'fault' : 'no'} x={last.x1 + 26} y={last.y0 + last.h / 2} o={ro} />)
    if (r.dec != null && !P) els.push(<Txt key={`dec${ri}`} x={last.x1 + 24} y={last.y0 + last.h / 2 + 9} s={24} w={800} mono anchor="start" o={ro * (isRes ? resultO : 1) * dflt(r.decO)}>{r.dec}</Txt>)
    if (r.hi) els.push(<g key={`hi${ri}`}>{glowR(parts[0].x0, parts[0].y0, last.x1 - parts[0].x0, last.h, r.hi, 6)}</g>)
  })
  // place values over the top row
  if (place > 0.001 && rows.length && !phone16) {
    const top = G[0][0]
    els.push(<g key="pl" opacity={place}>{top.cells.map(c => <Txt key={c.i} x={c.x + c.w / 2} y={c.y - 10 - (c.w < 36 && c.bit % 2 === 0 ? 20 : 0)} s={19} w={700} fill={SEC}>{PLACES[c.bit]}</Txt>)}</g>)
  }
  // block tags (phone row16)
  if (phone16) blockTags.forEach((bt, bk) => { if (!bt || dflt(bt.o) <= 0.001) return; const gg = G[0][bk]; if (gg) els.push(<Txt key={`bt${bk}`} x={24} y={gg.y0 - 14} s={19} w={700} anchor="start" fill={SEC} o={dflt(bt.o)}>{typ(bt.text, dflt(bt.p))}</Txt>) })
  // cursor
  if (curOn && rows.length) {
    const k = clamp(cursor, 0, nCol)
    const blocks = phone16 ? [Math.min(1, Math.floor(Math.min(k, nCol - 0.001) / 8))] : [0]
    blocks.forEach(bk => {
      const top = colBound(0, k), bot = colBound(lastDrawn, k)
      const a = phone16 ? G[0][bk] : G[0][0]
      const kk = Math.min(nCol - 1, Math.floor(k))
      const ca = colCell(0, kk), cb = colCell(lastDrawn, kk)
      if (k < nCol) els.push(<rect key="cg" x={ca.x - 3} y={ca.y - 5} width={ca.w + 6} height={cb.y + cb.h - ca.y + 10} rx="6" fill={WARN} opacity="0.2" />)
      els.push(<line key="cb" x1={top[0]} y1={top[1] - 10} x2={bot[0]} y2={bot[2] + 10} stroke={WARN} strokeWidth="4" strokeLinecap="round" />)
      void a
    })
  }
  // divider
  if (divider && dflt(divider.p) > 0.001 && rows.length) {
    const top = colBound(0, divider.k), bot = colBound(lastDrawn, divider.k)
    els.push(<line key="dv" x1={top[0]} y1={top[1] - 14} x2={bot[0]} y2={bot[2] + 14} stroke={WARN} strokeWidth="3.4" strokeDasharray="8 6" strokeLinecap="round" opacity={dflt(divider.p)} />)
  }
  // brackets
  brackets.forEach((br, j) => {
    const bo = dflt(br.o)
    if (bo <= 0.001 || !rows.length) return
    if (br.side === 'right') {
      const [r0, r1] = br.rows || [0, rows.length - 1]
      const a = G[r0][G[r0].length - 1], b = G[r1][G[r1].length - 1]
      const x = Math.max(a.x1, b.x1) + 14, y0 = a.y0, y1 = b.y0 + b.h
      els.push(<g key={`bk${j}`} opacity={bo}><path d={`M ${x - 6} ${y0} L ${x} ${y0} L ${x} ${y1} L ${x - 6} ${y1}`} fill="none" stroke={PRI} strokeWidth="2.2" />{br.text && <Txt x={x + 10} y={(y0 + y1) / 2 + 7} s={19} w={800} anchor="start">{typ(br.text, dflt(br.p))}</Txt>}</g>)
    } else {
      const a = colCell(0, br.from), b = colCell(0, Math.max(br.from, br.to - 1))
      const yb = a.y - (place > 0.001 && !phone16 ? (a.w < 36 ? 58 : 38) : 12)
      els.push(<g key={`bk${j}`} opacity={bo}><path d={`M ${a.x + 2} ${yb + 6} L ${a.x + 2} ${yb} L ${b.x + b.w - 2} ${yb} L ${b.x + b.w - 2} ${yb + 6}`} fill="none" stroke={PRI} strokeWidth="2.2" />{br.text && <Txt x={(a.x + b.x + b.w) / 2} y={yb - 8} s={19} w={800}>{typ(br.text, dflt(br.p))}</Txt>}</g>)
    }
  })
  // rule chips
  if (rules > 0.001) {
    if (P) els.push(<Pill key="rule" x={270} y={46} text="0 with anything → 0" s={19} c={SEC} o={rules} />)
    else ['1 AND 1 = 1', '1 AND 0 = 0', '0 AND 1 = 0', '0 AND 0 = 0'].forEach((t, j) => els.push(<Pill key={`ru${j}`} x={210 + j * 180} y={96} text={t} s={19} c={SEC} o={clamp(rules * 4 - j)} />))
  }
  return <g opacity={o} data-obj="and ladder">{els}</g>
}

// DecLadder({ P, rows, keep = [], zero = [], eq, y, pitch, o = 1 }) — the AND in decimal: four octet boxes per row with dots.
// rows: [{ label, value: [o1, o2, o3, o4], p = 1, o = 1, hi: [i] }]; y = the first row's centre (desktop 140, phone 150),
// pitch 46. Desktop labels start x 60 (20 units), boxes 100 wide centred at 330 / 450 / 570 / 690; phone labels x 24 (19),
// boxes 84 wide at 170 / 260 / 350 / 440. keep: those octets get "↓ same" under the result (last) row; zero: "→ 0".
// eq { text: '=' | '≠', o } right of the result row ("≠" amber).
export function DecLadder({ P, rows = [], keep = [], zero = [], eq, y, pitch = 46, o = 1 }) {
  if (o <= 0.001) return null
  const Y0 = y ?? (P ? 150 : 140)
  const cx = P ? [170, 260, 350, 440] : [330, 450, 570, 690]
  const bw = P ? 84 : 100, bh = 36
  const last = rows.length - 1
  return (
    <g opacity={o} data-obj="dec ladder">
      {rows.map((r, ri) => {
        const ro = dflt(r.o)
        if (ro <= 0.001) return null
        const yc = Y0 + ri * pitch
        const vals = r.value || []
        const p = dflt(r.p)
        return (
          <g key={ri} opacity={ro}>
            <Txt x={P ? 24 : 60} y={yc + 7} s={P ? 19 : 20} w={800} anchor="start">{r.label}</Txt>
            {cx.map((x, k) => {
              const vo = clamp(p * 4 - k)
              return (
                <g key={k}>
                  {glowR(x - bw / 2, yc - bh / 2, bw, bh, has(r.hi, k) ? 1 : 0, 7)}
                  <rect x={x - bw / 2} y={yc - bh / 2} width={bw} height={bh} rx="7" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
                  {vals[k] != null && <Txt x={x} y={yc + 8} s={22} w={800} mono o={vo}>{vals[k]}</Txt>}
                  {k < 3 && <circle cx={x + (cx[1] - cx[0]) / 2} cy={yc + 10} r="2.6" fill={SEC} />}
                </g>
              )
            })}
          </g>
        )
      })}
      {rows.length > 0 && [...keep.map(k => [k, '↓ same']), ...zero.map(k => [k, '→ 0'])].map(([k, t]) => (
        <Txt key={`t${k}`} x={cx[k]} y={Y0 + last * pitch + bh / 2 + 22} s={19} w={800} fill={SEC}>{t}</Txt>
      ))}
      {eq && dflt(eq.o) > 0.001 && <Txt x={P ? 500 : 770} y={Y0 + last * pitch + 10} s={28} w={900} fill={eq.text === '≠' ? WARN : PRI} o={dflt(eq.o)}>{eq.text}</Txt>}
    </g>
  )
}

// ====================================================================================================================
// BlockLine core + NumberLine / PlanBar / SplitBar
// ====================================================================================================================
// blockGeo(props) → { P, orient, x0, x1, y (baseline = the strip's BOTTOM edge), thick, top, lo, hi, xOf(v), yOf(v), span,
// ppu } (vertical: y0, y1, x0, x1 of the bar, yOf maps a value top-down). `at.y` has ONE meaning in every part: the
// baseline = the strip's bottom edge; a strip of thickness t spans at.y − t … at.y.
export function blockGeo({ P, orient = 'h', at, range = [0, 256], window: win, thick, outline = false, split } = {}) {
  const lo = win ? win[0] : range[0], hi = win ? win[1] : range[1]
  if (orient === 'v') {
    const A = { x0: 34, x1: 82, y0: 120, y1: 632, ...(at || {}) }
    const ppu = (A.y1 - A.y0) / Math.max(1e-6, hi - lo)
    const yOf = v => A.y0 + (v - lo) * ppu
    return { P, orient, x0: A.x0, x1: A.x1, y0: A.y0, y1: A.y1, lo, hi, ppu, yOf, xOf: () => A.x0, span: A.y1 - A.y0, top: A.y0, y: A.y1, thick: A.x1 - A.x0 }
  }
  const A = { ...(P ? { x0: 40, x1: 500, y: 500 } : { x0: 80, x1: 880, y: 360 }), ...(at || {}) }
  // SplitBar extra: the strip shortens while ghost segments hang past its end
  const ex = split && split.extra && split.extra.length ? clamp(dflt(split.extraO, 0)) : 0
  const x1 = ex > 0 ? mix(A.x1, P ? 420 : 600, ex) : A.x1
  const x0 = ex > 0 ? mix(A.x0, P ? 24 : 80, ex) : A.x0
  const T = thick ?? (outline ? (P ? 40 : 46) : (P ? 38 : 40))
  const ppu = (x1 - x0) / Math.max(1e-6, hi - lo)
  const xOf = v => x0 + (v - lo) * ppu
  return { P, orient, x0, x1, y: A.y, thick: T, top: A.y - T, lo, hi, ppu, xOf, yOf: () => A.y, span: x1 - x0, ex }
}

const toneCol = t => (t === 'ok' ? OK : t === 'fault' ? FAULT_TEXT : t === 'note' ? SEC : PRI)
const tagT = t => (t == null ? null : typeof t === 'string' ? { text: t } : t)
const fmtV = v => (Number.isInteger(v) ? String(v) : String(Math.round(v * 10) / 10))

// BlockLine({ P, orient = 'h', at, range = [0, 256], thick, outline = false, o = 1, octetLabel, octetLabelO = 1, octetAt,
// prefix, prefixP = 1, block, ticks = 1, labels = 'auto', band, bandO = 1, whole = 0, markers = [], marker, netTag, bcTag,
// usable, … the wrappers' props }) — a range of values drawn to scale on a baseline (number line, outline: false) or as an
// outlined strip (outline: true). Tags are a string or { text, p, o }.
// - block (tick step); ticks 0..1 (a left-to-right sweep) or { [value]: o }; labels 'auto' (desktop every tick; phone every
//   tick ≥ 57 units apart, else the ends and the band's ends), 'all', 'none' or [values]; tick labels at at.y + 32 desktop
//   (20 units) / + 30 phone (19). prefix ("172.16.40.") is drawn before the first tick label (end-anchored at its left).
// - band [from, to] + bandO; whole 0..1 = one band over the whole range (or window).
// - markers [{ v, label, tone: 'neutral' | 'ok' | 'fault' | 'note' | 'warn', o, drop = 1, lane, moveTo }]: a pin + label
//   above the strip (desktop label at strip top − 30, lane 2 − 54; phone at.y − 56, lane 2 at.y − 80); a marker within 40
//   units of an earlier one takes lane 2. `marker` = one more.
// - netTag / bcTag: desktop netTag at at.y + 64 start-anchored at the band's start, bcTag at at.y + 90 end-anchored at its
//   end, each with a 12-unit leader when the band is under 120 wide; phone stacked at y 580 / 606 (start x 40).
// - usable { from, to, text, p }: desktop a bracket over the band at strip top − 30 with its text above; phone one line at
//   y 632. octetLabel: desktop end-anchored at (x1, at.y + 64), phone at (x1, at.y − 54); octetAt 'end-lane' = desktop
//   start-anchored at (x0, at.y + 60), phone (24, at.y + 54).
// NumberLine: window [from, to], stubs { left: [[text, o]], right: [[text, o]] }, minor [values], hop { stops, p },
//   ghostBlocks 0..1, pieces { n, p, labels: [text…] }, endTags [{ v, text, o, lane = 1 }], markers' moveTo { v, p }.
// PlanBar: segs [{ from, to, kind: 'used' | 'free' | 'hole' | 'ghost' | 'out', p, label, sub, lane, o, hi, x, ok }],
//   orient 'v', comb { every, p, label, sub, o }, flags [{ at, text, o }], candidate { from, start, size, p, ok, overlap }.
// SplitBar: split { n, p = 1, title, titleO, labels: [{ i, text }], hi: [i], spare: [i], extra: [text…], extraO }.
// chapter 1.8 (CC4): tickFmt (v => string, default: the value in decimal) formats the tick and minor labels and the
// markers whose label is 'auto' (Part 2's PrefixRuler labels its ticks in hex: v => v.toString(16)).
export function BlockLine(props) {
  if (dflt(props.o) <= 0.001) return null
  return props.orient === 'v' ? <BlockLineV {...props} /> : <BlockLineH {...props} />
}
export const NumberLine = props => <BlockLine {...props} />
export const PlanBar = props => <BlockLine outline {...props} />
export const SplitBar = props => <BlockLine outline {...props} />

function autoLabels(G, P, ticksV, band, labels) {
  if (labels === 'none') return []
  if (Array.isArray(labels)) return labels
  if (labels === 'all' || !P) return ticksV
  const gap = ticksV.length > 1 ? (ticksV[1] - ticksV[0]) * G.ppu : 999
  if (gap >= 57) return ticksV
  const keep = new Set([ticksV[0], ticksV[ticksV.length - 1]])
  if (band) { keep.add(band[0]); keep.add(band[1]) }
  return ticksV.filter(v => keep.has(v))
}

function BlockLineH(p) {
  const { P, range = [0, 256], outline = false, o = 1, octetLabel, octetLabelO = 1, octetAt, prefix, prefixP = 1, block, ticks = 1, labels = 'auto', band, bandO = 1, whole = 0, markers = [], marker, netTag, bcTag, usable,
    stubs, minor = [], hop, ghostBlocks = 0, pieces, endTags = [], segs = [], comb, flags = [], candidate, split, bandTag, tickFmt = fmtV } = p
  const G = blockGeo(p)
  const { xOf, lo, hi, y, top } = G
  const fs = P ? 19 : 20
  const els = []
  const inWin = v => v >= lo - 1e-6 && v <= hi + 1e-6
  const X = v => xOf(clamp(v, lo, hi))
  // strip
  if (outline) els.push(<rect key="strip" x={G.x0} y={top} width={G.x1 - G.x0} height={G.thick} rx="6" fill="var(--surface)" stroke={SEC} strokeWidth="2" />)
  // ghost blocks
  if (block && ghostBlocks > 0.001) {
    for (let v = Math.ceil(lo / block) * block; v < hi - 1e-6; v += block) els.push(<rect key={`gb${v}`} x={X(v) + 2} y={top + 3} width={Math.max(0, X(Math.min(hi, v + block)) - X(v) - 4)} height={G.thick - 6} rx="4" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" opacity={ghostBlocks} />)
  }
  // whole band
  if (whole > 0.001) els.push(<rect key="whole" x={G.x0} y={top} width={(G.x1 - G.x0) * clamp(whole)} height={G.thick} rx="5" fill={NET} stroke={PRI} strokeWidth="1.6" />)
  // segments (PlanBar)
  segs.forEach((s, j) => {
    const so = dflt(s.o)
    const sp = dflt(s.p)
    if (so <= 0.001 || sp <= 0.001) return
    const a = X(s.from), b = X(s.from + (s.to - s.from) * clamp(sp))
    const w = Math.max(0, b - a)
    const kind = s.kind || 'used'
    const r = { x: a + 1, y: top + 1, w: Math.max(0, w - 2), h: G.thick - 2 }
    const body = kind === 'free' ? <HatchRect {...r} c={SEC} />
      : kind === 'hole' ? <HatchRect {...r} c={WARN} outline={WARN} />
        : kind === 'ghost' ? <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="4" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />
          : <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="4" fill={NET} stroke={PRI} strokeWidth="1.6" opacity={kind === 'out' ? 0.35 : 1} />
    const fullW = X(s.to) - X(s.from)
    const inside = fullW >= 90
    const lane = s.lane || 1
    // with tick labels under the strip, the label lanes move down one lane (24)
    const laneOff = block && labels !== 'none' ? 24 : 0
    const ly = inside ? null : G.y + (lane === 2 ? 54 : 30) + laneOff
    els.push(
      <g key={`seg${j}`} opacity={so}>
        {glowR(r.x, r.y, r.w, r.h, dflt(s.hi, 0), 4)}
        {body}
        {s.label && sp >= 0.999 && (inside
          ? <g><Txt x={(a + b) / 2} y={top + G.thick / 2 + 7} s={fs} w={800}>{s.label}</Txt>{s.sub && <Lt x={(a + b) / 2} y={G.y + 26 + laneOff + (comb ? 24 : 0)} s={19} w={600} fill={SEC}>{s.sub}</Lt>}</g>
          : <g><line x1={(a + b) / 2} y1={G.y + 2} x2={(a + b) / 2} y2={ly - 18} stroke={SEC} strokeWidth="1.6" /><Lt x={(a + b) / 2} y={ly} s={19} w={800}>{s.label}</Lt></g>)}
        {s.x && <Mark kind="no" x={(a + b) / 2} y={top} o={dflt(s.xO, 1)} s={0.8} />}
        {s.ok && <Mark kind="ok" x={(a + b) / 2} y={top} o={dflt(s.okO, 1)} s={0.8} />}
      </g>,
    )
  })
  // split (SplitBar)
  if (split && split.n) {
    const n = split.n, sp = dflt(split.p)
    const segW = (G.x1 - G.x0) / n
    for (let i = 0; i < n; i++) {
      const a = G.x0 + i * segW
      if (has(split.spare, i)) els.push(<rect key={`sps${i}`} x={a + 2} y={top + 3} width={segW - 4} height={G.thick - 6} rx="3" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" />)
      if (has(split.hi, i)) els.push(<rect key={`sph${i}`} x={a + 1} y={top + 1} width={segW - 2} height={G.thick - 2} rx="3" fill={NET} stroke={PRI} strokeWidth="1.6" />)
    }
    for (let i = 1; i < n; i++) {
      const k = clamp(sp * n - i + 1)
      if (k <= 0.001) continue
      const x = G.x0 + i * segW
      els.push(<line key={`cut${i}`} x1={x} y1={top - 10 * (1 - k)} x2={x} y2={top + G.thick * k} stroke={PRI} strokeWidth={n > 32 ? 1 : 2} opacity={k} />)
    }
    // labels: inside when the segment is ≥ 40 wide, else under the strip (desktop ≤ 5, phone ≤ 4, then "…")
    const labs = split.labels || []
    const under = segW < 40
    const maxUnder = P ? 4 : 5
    if (sp >= 0.999 && labs.length) {
      if (!under) labs.forEach((l, j) => els.push(<Txt key={`spl${j}`} x={G.x0 + (l.i + 0.5) * segW} y={top + G.thick / 2 + 7} s={19} w={800}>{l.text}</Txt>))
      // narrow segments: the first labels as one run under the strip's left end ("0 · 2 · 4 · 6 …"); none on phones past 64 pieces
      else if (!(P && n >= 64)) els.push(<Txt key="splrun" x={G.x0} y={G.y + 30} s={19} w={800} anchor="start">{labs.slice(0, maxUnder).map(l => l.text).join(' · ') + (labs.length > maxUnder ? ' …' : '')}</Txt>)
    }
    if (split.title) els.push(<Txt key="sptitle" x={G.x0} y={top - 14} s={fs} w={800} anchor="start" o={dflt(split.titleO)}>{split.title}</Txt>)
    if (split.extra && G.ex > 0.001) {
      const span = (P ? 516 : 860) - G.x1
      const gw = span / split.extra.length
      split.extra.forEach((t, j) => {
        const a = G.x1 + j * gw
        els.push(<g key={`ex${j}`} opacity={G.ex}><rect x={a + 3} y={top} width={gw - 6} height={G.thick} rx="5" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />{tw(t, 19) < gw - 8 && <Txt x={a + gw / 2} y={top + G.thick / 2 + 7} s={19} w={700} fill={SEC}>{t}</Txt>}</g>)
      })
    }
  }
  // band
  if (band && bandO > 0.001) {
    const a = X(band[0]), b = X(band[1])
    els.push(<rect key="band" x={a} y={top} width={Math.max(0, b - a)} height={G.thick} rx="5" fill={NET} stroke={PRI} strokeWidth="2.2" opacity={bandO} />)
    if (bandTag) { const bt = tagT(bandTag); if (dflt(bt.o) > 0.001) els.push(<Txt key="bandtag" x={(a + b) / 2} y={top + G.thick / 2 + 7} s={fs} w={800} mono o={dflt(bt.o)}>{typ(bt.text, dflt(bt.p))}</Txt>) }
  }
  // pieces (NumberLine): the band as n consecutive runs with labelled joints
  if (pieces && band && dflt(pieces.p) > 0.001) {
    const a = X(band[0]), b = X(band[1]), n = pieces.n || 1
    for (let i = 1; i < n; i++) {
      const k = clamp(dflt(pieces.p) * n - i + 1)
      if (k <= 0.001) continue
      const x = mix(a, b, i / n)
      els.push(<g key={`pc${i}`} opacity={k}><line x1={x} y1={top - 6} x2={x} y2={G.y + 6} stroke={PRI} strokeWidth="2.4" strokeDasharray="5 4" />{pieces.labels && pieces.labels[i - 1] && <Lt x={x} y={top - 12} s={19} w={800} mono>{pieces.labels[i - 1]}</Lt>}</g>)
    }
  }
  // baseline (number line)
  if (!outline) els.push(<line key="base" x1={G.x0} y1={G.y} x2={G.x1} y2={G.y} stroke={SEC} strokeWidth="3" strokeLinecap="round" />)
  // ticks + labels
  if (block) {
    const tv = []
    for (let v = Math.ceil(lo / block - 1e-9) * block; v <= hi + 1e-6; v += block) tv.push(Math.round(v * 1000) / 1000)
    const lab = new Set(autoLabels(G, P, tv, band, labels))
    tv.forEach((v, j) => {
      const tk = typeof ticks === 'object' && ticks != null ? dflt(ticks[v], 0) : clamp(((typeof ticks === 'number' ? ticks : 1) * (tv.length + 0.5) - j))
      if (tk <= 0.001) return
      const x = X(v)
      els.push(
        <g key={`t${v}`} opacity={tk}>
          <line x1={x} y1={outline ? G.y : G.y - 12} x2={x} y2={G.y + 10} stroke={SEC} strokeWidth={outline ? 2 : 2.4} />
          {lab.has(v) && <Txt x={x} y={G.y + (P ? 30 : 32)} s={fs} w={700} mono fill={PRI}>{tickFmt(v)}</Txt>}
          {lab.has(v) && j === 0 && prefix && <Txt x={x - tw(tickFmt(v), fs, 0.6) / 2 - 2} y={G.y + (P ? 30 : 32)} s={fs} w={700} mono anchor="end">{typ(prefix, prefixP)}</Txt>}
        </g>,
      )
    })
  }
  minor.forEach(v => {
    if (!inWin(v)) return
    const x = X(v)
    els.push(<g key={`mn${v}`}><line x1={x} y1={G.y - 6} x2={x} y2={G.y + 6} stroke={SEC} strokeWidth="1.8" /><Txt x={x} y={G.y + (P ? 30 : 32)} s={19} w={600} mono fill={SEC}>{tickFmt(v)}</Txt></g>)
  })
  // stubs
  // stubs: each part keeps its place in the run (left: the run ends 10 left of the line; right: it starts 8 right of it)
  if (stubs) {
    const L = stubs.left || [], Rt = stubs.right || []
    const lw = L.reduce((a, [t]) => a + tw(t, 19, 0.6), 0)
    let lx = G.x0 - 10 - lw
    L.forEach(([t, so], j) => { if (dflt(so) > 0.001) els.push(<Txt key={`sl${j}`} x={lx} y={G.y + 7} s={19} w={700} mono anchor="start" fill={SEC} o={dflt(so)}>{t}</Txt>); lx += tw(t, 19, 0.6) })
    let rx = G.x1 + 8
    Rt.forEach(([t, so], j) => { if (dflt(so) > 0.001) els.push(<Txt key={`sr${j}`} x={rx} y={G.y + 7} s={19} w={700} mono anchor="start" fill={SEC} o={dflt(so)}>{t}</Txt>); rx += tw(t, 19, 0.6) })
  }
  // end tags
  endTags.forEach((et, j) => {
    const eo = dflt(et.o)
    if (eo <= 0.001 || !inWin(et.v)) return
    els.push(<Lt key={`et${j}`} x={X(et.v)} y={G.y + (P ? 54 : 60) + (et.lane === 2 ? 24 : 0)} s={19} w={800} o={eo}>{typ(et.text, dflt(et.p))}</Lt>)
  })
  // octet label
  if (octetLabel && octetLabelO > 0.001) {
    if (octetAt === 'end-lane') els.push(<Txt key="oct" x={P ? 24 : G.x0} y={G.y + (P ? 54 : 60)} s={19} w={700} anchor="start" fill={SEC} o={octetLabelO}>{octetLabel}</Txt>)
    else els.push(<Txt key="oct" x={G.x1} y={P ? G.y - 54 : G.y + 64} s={fs} w={700} anchor="end" fill={SEC} o={octetLabelO}>{octetLabel}</Txt>)
  }
  // tags
  if (band) {
    const a = X(band[0]), b = X(band[1]), narrow = b - a < 120
    const nt = tagT(netTag), bt = tagT(bcTag)
    if (nt && dflt(nt.o) > 0.001) {
      if (P) els.push(<Txt key="nt" x={40} y={580} s={19} w={800} anchor="start" o={dflt(nt.o)}>{typ(nt.text, dflt(nt.p))}</Txt>)
      else els.push(<g key="nt" opacity={dflt(nt.o)}>{narrow && <line x1={a} y1={G.y + 38} x2={a} y2={G.y + 48} stroke={SEC} strokeWidth="1.8" />}<Lt x={a} y={G.y + 64} s={20} w={800} anchor="start">{typ(nt.text, dflt(nt.p))}</Lt></g>)
    }
    if (bt && dflt(bt.o) > 0.001) {
      if (P) els.push(<Txt key="bt" x={40} y={606} s={19} w={800} anchor="start" o={dflt(bt.o)}>{typ(bt.text, dflt(bt.p))}</Txt>)
      else els.push(<g key="bt" opacity={dflt(bt.o)}>{narrow && <line x1={b} y1={G.y + 38} x2={b} y2={G.y + 74} stroke={SEC} strokeWidth="1.8" />}<Lt x={b} y={G.y + 90} s={20} w={800} anchor="end">{typ(bt.text, dflt(bt.p))}</Lt></g>)
    }
  }
  if (usable && dflt(usable.o) > 0.001) {
    const up = dflt(usable.p)
    if (P) els.push(<Txt key="us" x={40} y={632} s={19} w={800} anchor="start" o={dflt(usable.o)}>{typ(usable.text, up)}</Txt>)
    else {
      const a = X(usable.from), b = X(usable.to)
      // a marker inside the bracket's span: the bracket and its text go above the markers' lane
      const busy = [...markers, ...(marker ? [marker] : [])].some(m => dflt(m.o) > 0.001 && m.v >= usable.from - 2 && m.v <= usable.to + 2)
      const yb = top - (busy ? 62 : 30)
      const bx = mix(a, b, clamp(up * 1.6))
      els.push(<g key="us" opacity={dflt(usable.o)}><path d={`M ${a} ${yb + 8} L ${a} ${yb} L ${bx} ${yb} ${up >= 0.62 ? `L ${b} ${yb + 8}` : ''}`} fill="none" stroke={PRI} strokeWidth="2.4" />{usable.text && <Txt x={(a + b) / 2} y={yb - 10} s={20} w={800}>{typ(usable.text, clamp((up - 0.3) / 0.7))}</Txt>}</g>)
    }
  }
  // comb (PlanBar)
  if (comb && dflt(comb.o) > 0.001 && comb.every) {
    const cy = G.y + 20
    const vs = []
    for (let v = Math.ceil(lo / comb.every) * comb.every; v <= hi + 1e-6; v += comb.every) vs.push(v)
    els.push(<g key="comb" opacity={dflt(comb.o)}>
      {vs.map((v, j) => clamp(dflt(comb.p) * (vs.length + 0.5) - j) > 0.001 && <line key={v} x1={X(v)} y1={cy - 8} x2={X(v)} y2={cy + 8} stroke={PRI} strokeWidth="2.4" opacity={clamp(dflt(comb.p) * (vs.length + 0.5) - j)} />)}
      {comb.label && <Txt x={G.x0 - 12} y={cy + 7} s={19} w={800} anchor="end">{comb.label}</Txt>}
      {comb.sub && <Txt x={G.x0 - 12} y={cy + 31} s={19} w={600} anchor="end" fill={SEC}>{comb.sub}</Txt>}
    </g>)
  }
  // flags
  flags.forEach((f, j) => {
    const fo = dflt(f.o)
    if (fo <= 0.001 || !inWin(f.at)) return
    const x = X(f.at)
    els.push(<g key={`fl${j}`} opacity={fo}><line x1={x} y1={top} x2={x} y2={top - 18} stroke={PRI} strokeWidth="2" /><Lt x={x} y={top - 24} s={19} w={800}>{f.text}</Lt></g>)
  })
  // candidate (PlanBar)
  if (candidate && dflt(candidate.o) > 0.001) {
    const cp = easeK(clamp(dflt(candidate.p)))
    const start = candidate.start ?? hi - candidate.size
    const v0 = mix(start, candidate.from, cp)
    const a = X(v0), b = X(v0 + candidate.size)
    const ov = candidate.overlap
    els.push(
      <g key="cand" opacity={dflt(candidate.o)}>
        {ov && cp > 0.98 && <HatchRect x={X(ov[0])} y={top - 6} w={X(ov[1]) - X(ov[0])} h={G.thick + 12} c={WARN} outline={WARN} />}
        <rect x={a} y={top - 6} width={Math.max(0, b - a)} height={G.thick + 12} rx="6" fill="none" stroke={PRI} strokeWidth="3" />
        {candidate.ok === true && cp > 0.98 && <Mark kind="ok" x={(a + b) / 2} y={top - 6} s={0.85} />}
        {candidate.ok === false && cp > 0.98 && <Mark kind="no" x={(a + b) / 2} y={top - 6} s={0.85} />}
      </g>,
    )
  }
  // hop (NumberLine)
  if (hop && hop.stops && hop.stops.length) {
    const st = hop.stops, n = st.length - 1
    const hp = clamp(dflt(hop.p)) * Math.max(1, n)
    const i = Math.min(n - 1, Math.floor(hp)), f = n ? hp - i : 0
    const xa = X(st[Math.max(0, i)]), xb = X(st[Math.min(n, i + 1)])
    const x = n ? mix(xa, xb, f) : xa
    const yy = top - 10 - 26 * Math.sin(Math.PI * f)
    els.push(<circle key="hop" cx={x} cy={yy} r="8" fill={WARN} stroke="var(--background)" strokeWidth="2" opacity={dflt(hop.o)} />)
  }
  // markers
  const allM = [...markers, ...(marker ? [marker] : [])]
  const placed = []
  allM.forEach((m, j) => {
    const mo = dflt(m.o)
    const v = m.moveTo ? mix(m.v, m.moveTo.v, easeK(clamp(dflt(m.moveTo.p)))) : m.v
    if (!inWin(v)) return
    const x = X(v)
    const lane = m.lane || (placed.some(px => Math.abs(px - x) < 40) ? 2 : 1)
    if (mo > 0.001) placed.push(x)
    if (mo <= 0.001) return
    const ly = P ? G.y - (lane === 2 ? 80 : 56) : top - (lane === 2 ? 54 : 30)
    const dy = -40 * (1 - clamp(dflt(m.drop)))
    const col = toneCol(m.tone)
    // chapter 1.8 (CC4): label 'auto' = the marker's value in the tick format
    const mLabel = m.label === 'auto' ? tickFmt(v) : m.label
    const lw = tw(mLabel, fs, 0.6)
    els.push(
      <g key={`m${j}`} opacity={mo * clamp(0.2 + dflt(m.drop))} transform={`translate(0 ${dy})`}>
        <line x1={x} y1={ly + 6} x2={x} y2={G.y - 2} stroke={m.tone === 'fault' ? FAULT : m.tone === 'ok' ? OK : PRI} strokeWidth="2.4" />
        <circle cx={x} cy={G.y - 2} r="5" fill={m.tone === 'fault' ? FAULT : PRI} />
        {m.tone === 'warn' && <rect x={x - lw / 2 - 7} y={ly - fs + 1} width={lw + 14} height={fs + 9} rx="7" fill="var(--background)" stroke={WARN} strokeWidth="2.4" />}
        {mLabel != null && <Lt x={x} y={ly} s={fs} w={800} mono fill={col}>{mLabel}</Lt>}
      </g>,
    )
  })
  return <g opacity={o} data-obj="block line">{els}</g>
}

// The vertical plan bar (phones, Part 2): 0 at the top, segment labels in a column right of the bar.
function BlockLineV(p) {
  const { o = 1, segs = [], comb, outline = true, band, bandO = 1 } = p
  const G = blockGeo(p)
  const els = []
  const Y = v => G.yOf(clamp(v, G.lo, G.hi))
  // label rows right of the bar never collide: each is pushed down to ≥ 26 (one line) / 50 (two lines) under the last
  let lastLabel = -Infinity
  const labelY = segs.map(s => {
    if (!s.label || dflt(s.o) <= 0.001) return null
    const fullH = Y(s.to) - Y(s.from), cy = (Y(s.from) + Y(s.to)) / 2
    const two = fullH >= 56 && s.sub
    const want = fullH < 56 ? cy + 7 : cy - 4
    const y = Math.max(want, lastLabel + 26)
    lastLabel = y + (two ? 26 : 0)
    return y
  })
  if (outline) els.push(<rect key="bar" x={G.x0} y={G.y0} width={G.x1 - G.x0} height={G.y1 - G.y0} rx="6" fill="var(--surface)" stroke={SEC} strokeWidth="2" />)
  segs.forEach((s, j) => {
    const so = dflt(s.o), sp = dflt(s.p)
    if (so <= 0.001 || sp <= 0.001) return
    const a = Y(s.from), b = Y(s.from + (s.to - s.from) * clamp(sp))
    const r = { x: G.x0 + 1, y: a + 1, w: G.x1 - G.x0 - 2, h: Math.max(0, b - a - 2) }
    const kind = s.kind || 'used'
    const body = kind === 'free' ? <HatchRect {...r} c={SEC} />
      : kind === 'hole' ? <HatchRect {...r} c={WARN} outline={WARN} />
        : kind === 'ghost' ? <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="4" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />
          : <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="4" fill={NET} stroke={PRI} strokeWidth="1.6" opacity={kind === 'out' ? 0.35 : 1} />
    const fullH = Y(s.to) - Y(s.from)
    const cy = (Y(s.from) + Y(s.to)) / 2
    const short = fullH < 56
    els.push(
      <g key={`vs${j}`} opacity={so}>
        {glowR(r.x, r.y, r.w, r.h, dflt(s.hi, 0), 4)}
        {body}
        {s.label && sp >= 0.999 && labelY[j] != null && <g>
          {short && <path d={`M ${G.x1 + 2} ${cy} L ${G.x1 + 12} ${cy} L ${96} ${labelY[j] - 7}`} fill="none" stroke={SEC} strokeWidth="1.6" />}
          <Txt x={100} y={labelY[j]} s={21} w={800} anchor="start">{s.label}</Txt>
          {!short && s.sub && <Txt x={100} y={labelY[j] + 26} s={19} w={600} anchor="start" fill={SEC}>{s.sub}</Txt>}
        </g>}
        {s.x && <Mark kind="no" x={(G.x0 + G.x1) / 2} y={cy} o={dflt(s.xO, 1)} s={0.75} />}
        {s.ok && <Mark kind="ok" x={(G.x0 + G.x1) / 2} y={cy} o={dflt(s.okO, 1)} s={0.75} />}
      </g>,
    )
  })
  if (band && bandO > 0.001) els.push(<rect key="band" x={G.x0} y={Y(band[0])} width={G.x1 - G.x0} height={Y(band[1]) - Y(band[0])} rx="5" fill={NET} stroke={PRI} strokeWidth="2.2" opacity={bandO} />)
  if (comb && dflt(comb.o) > 0.001 && comb.every) {
    const vs = []
    for (let v = Math.ceil(G.lo / comb.every) * comb.every; v <= G.hi + 1e-6; v += comb.every) vs.push(v)
    els.push(<g key="comb" opacity={dflt(comb.o)}>{vs.map((v, j) => { const k = clamp(dflt(comb.p) * (vs.length + 0.5) - j); return k > 0.001 && <line key={v} x1={84} y1={Y(v)} x2={94} y2={Y(v)} stroke={PRI} strokeWidth="2.4" opacity={k} /> })}</g>)
  }
  return <g opacity={o} data-obj="plan bar">{els}</g>
}

// ====================================================================================================================
// AddrTiles
// ====================================================================================================================
// AddrTiles({ P, x, y, anchor = 'middle', octets, tileO = [1, 1, 1, 1], prefix = null, prefixO = 1, netBits = null,
// amber = [], hi = [], dashed = [], tags = [], drop = null, mask, maskP = 0, maskO, maskAmber = [], tile, o = 1 }) — an IPv4
// address (or a dotted mask) as four octet tiles with dots between and an optional prefix pill. `y` = the tiles' vertical
// centre; `x` = the centre of tiles + pill (anchor 'middle') or their left edge ('start').
// - octets: four strings; an entry [old, new, p] cross-fades a value. tileO per tile. tile: desktop { w: 96, h: 56, gap: 14,
//   font: 30 }, phone { w: 84, h: 50, gap: 10, font: 26 }. prefix ("/24") = a pill 70 (phone 64) wide, 16 right of the last
//   tile.
// - netBits (0–32): network tiles take the network fill, host tiles stay open, the split tile gets a vertical rule at its
//   bit position (its left part filled).
// - amber [i] amber outline; hi [i] a 3-unit --text-primary outline; dashed [i] a dashed outline; tags [{ i, text, o }]
//   19-unit tags under a tile; drop { i, p, to: [x, y] } slides that tile's centre to `to`.
// - mask: a string (centred under the tiles) or four strings (one under each tile, "." between); maskP a number or a
//   per-octet array; mask baseline = the tiles' bottom + 32 desktop (22 units) / + 28 phone (21); maskAmber [i] outlines
//   one mask octet amber.
export function addrTilesGeo(P, { x, y, anchor = 'middle', tile, prefix } = {}) {
  const T = { ...(P ? { w: 84, h: 50, gap: 10, font: 26 } : { w: 96, h: 56, gap: 14, font: 30 }), ...(tile || {}) }
  const pillW = prefix ? (P ? 64 : 70) : 0
  const total = 4 * T.w + 3 * T.gap + (prefix ? 16 + pillW : 0)
  const X0 = anchor === 'start' ? (x ?? (P ? 44 : 80)) : (x ?? (P ? 270 : 480)) - total / 2
  const Y = y ?? (P ? 96 : 90)
  const tiles = [0, 1, 2, 3].map(i => ({ x: X0 + i * (T.w + T.gap), y: Y - T.h / 2, w: T.w, h: T.h, cx: X0 + i * (T.w + T.gap) + T.w / 2 }))
  const pill = prefix ? { x: tiles[3].x + T.w + 16, w: pillW } : null
  return { T, tiles, pill, x0: X0, x1: X0 + total, y: Y, top: Y - T.h / 2, bottom: Y + T.h / 2 }
}
export function AddrTiles({ P, x, y, anchor = 'middle', octets = [], tileO = [1, 1, 1, 1], prefix = null, prefixO = 1, netBits = null, amber = [], hi = [], dashed = [], tags = [], drop = null, mask, maskP = 0, maskO = 1, maskAmber = [], tile, o = 1 }) {
  if (o <= 0.001) return null
  const G = addrTilesGeo(P, { x, y, anchor, tile, prefix })
  const { T } = G
  const els = []
  G.tiles.forEach((tl, i) => {
    const to = dflt(tileO[i])
    let tx = tl.x, ty = tl.y
    if (drop && drop.i === i && drop.to) { const k = easeK(clamp(dflt(drop.p))); tx = mix(tl.x, drop.to[0] - T.w / 2, k); ty = mix(tl.y, drop.to[1] - T.h / 2, k) }
    const nb = netBits == null ? null : clamp(netBits - i * 8, 0, 8)
    const v = octets[i]
    const cf = Array.isArray(v) ? v : null
    els.push(
      <g key={`t${i}`}>
        <rect x={tx} y={ty} width={T.w} height={T.h} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray={has(dashed, i) || v == null || v === '' ? '6 5' : undefined} />
        {nb != null && nb > 0 && <rect x={tx + 1} y={ty + 1} width={(T.w - 2) * (nb / 8)} height={T.h - 2} rx="7" fill={NET} />}
        {nb != null && nb > 0 && nb < 8 && <line x1={tx + T.w * (nb / 8)} y1={ty - 4} x2={tx + T.w * (nb / 8)} y2={ty + T.h + 4} stroke={WARN} strokeWidth="3" />}
        {has(amber, i) && <rect x={tx - 2} y={ty - 2} width={T.w + 4} height={T.h + 4} rx="9" fill="none" stroke={WARN} strokeWidth="3.4" />}
        {has(hi, i) && <rect x={tx - 3} y={ty - 3} width={T.w + 6} height={T.h + 6} rx="10" fill="none" stroke={PRI} strokeWidth="3" />}
        {cf
          ? <><Txt x={tx + T.w / 2} y={ty + T.h / 2 + T.font * 0.36} s={T.font} w={800} mono o={to * (1 - clamp(cf[2]))}>{cf[0]}</Txt><Txt x={tx + T.w / 2} y={ty + T.h / 2 + T.font * 0.36} s={T.font} w={800} mono o={to * clamp(cf[2])}>{cf[1]}</Txt></>
          : v != null && v !== '' && <Txt x={tx + T.w / 2} y={ty + T.h / 2 + T.font * 0.36} s={T.font} w={800} mono o={to}>{v}</Txt>}
        {i < 3 && <Txt x={tl.x + T.w + T.gap / 2} y={tl.y + T.h - 6} s={T.font} w={900} fill={SEC}>.</Txt>}
      </g>,
    )
  })
  if (G.pill && prefix && prefixO > 0.001) els.push(<g key="pill" opacity={prefixO}><rect x={G.pill.x} y={G.y - (P ? 20 : 22)} width={G.pill.w} height={P ? 40 : 44} rx={P ? 20 : 22} fill="var(--surface)" stroke={PRI} strokeWidth="2.4" /><Txt x={G.pill.x + G.pill.w / 2} y={G.y + (P ? 8 : 9)} s={P ? 22 : 24} w={900} mono>{prefix}</Txt></g>)
  // tags sit under the tiles, or under the mask line when there is one
  const tagY = G.bottom + (mask != null && maskO > 0.001 ? (P ? 56 : 62) : 24)
  tags.forEach((tg, j) => { if (dflt(tg.o) > 0.001) els.push(<Txt key={`tg${j}`} x={G.tiles[tg.i].cx} y={tagY} s={19} w={800} o={dflt(tg.o)}>{typ(tg.text, dflt(tg.p))}</Txt>) })
  if (mask != null && maskO > 0.001) {
    const my = G.bottom + (P ? 28 : 32)
    const ms = P ? 21 : 22
    if (Array.isArray(mask)) {
      mask.forEach((m, i) => {
        const mp = Array.isArray(maskP) ? dflt(maskP[i], 0) : clamp(maskP * 4 - i)
        if (mp <= 0.001 || m == null) return
        const tl = G.tiles[i]
        const mw = tw(m, ms, 0.6)
        els.push(<g key={`mk${i}`} opacity={maskO}>{has(maskAmber, i) && <rect x={tl.cx - mw / 2 - 7} y={my - ms - 1} width={mw + 14} height={ms + 10} rx="7" fill="none" stroke={WARN} strokeWidth="2.8" />}<Txt x={tl.cx} y={my} s={ms} w={800} mono>{typ(m, mp)}</Txt>{i < 3 && mp >= 0.999 && dflt(Array.isArray(maskP) ? maskP[i + 1] : clamp(maskP * 4 - i - 1), 0) > 0.001 && <Txt x={tl.x + T.w + T.gap / 2} y={my} s={ms} w={900} fill={SEC}>.</Txt>}</g>)
      })
    } else els.push(<Txt key="mask" x={(G.tiles[0].x + G.tiles[3].x + T.w) / 2} y={my} s={ms} w={800} mono o={maskO}>{typ(mask, maskP)}</Txt>)
  }
  return <g opacity={o} data-obj="address tiles">{els}</g>
}

// ====================================================================================================================
// AddressCard (the IP configuration card; Part 1 open and solve)
// ====================================================================================================================
// AddressCard({ P, x, y, title, rows: [[label, value]], rowO = [], hi = [], fault = [], warn = [], fix = {}, badge = [],
// compact = false, o = 1, titleO = 1 }) — desktop x 552–920, y 100–290 (title 20 / 800 at y 132; rows y 180 / 222 / 264,
// labels x 568 19 / 700, values mono 20 at x 728 (moved from the plan's 580 / 720: "Default Gateway" is ≈ 150 wide), the
// badge on the card's right edge x 920); phone x 24–516, y 430–620 (title y 462, rows 508 / 552 / 596, labels
// x 44, values x 300). x / y move the card's top-left. fix[row] = { text, p }: the old value strikes through (p 0–0.4),
// then fades while the new value types in its place. fault[row] red outline, warn[row] amber, badge[row] 'ok' | 'no' |
// 'fault' at the row's right end; hi[row] a glow; rowO[row] types the value. compact: no title, a three-line strip
// y 300–400 (labels "IP" / "Mask" / "Gateway" at x 40, values x 170, rows 326 / 360 / 394).
export function AddressCard({ P, x, y, title, titleO = 1, rows = [], rowO = [], hi = [], fault = [], warn = [], fix = {}, badge = [], compact = false, o = 1 }) {
  if (o <= 0.001) return null
  const C = compact
    ? { x0: 24, y0: 300, x1: 516, y1: 404, lx: 40, vx: 170, rows: [326, 360, 394], bx: 500, s: 19 }
    : P ? { x0: 24, y0: 430, x1: 516, y1: 620, tY: 462, lx: 44, vx: 300, rows: [508, 552, 596], bx: 500, s: 19 } : { x0: 552, y0: 100, x1: 920, y1: 290, tY: 132, lx: 568, vx: 728, rows: [180, 222, 264], bx: 920, s: 19 }
  const dx = x != null ? x - C.x0 : 0, dy = y != null ? y - C.y0 : 0
  const labels = compact ? ['IP', 'Mask', 'Gateway'] : null
  return (
    <g opacity={o} transform={dx || dy ? `translate(${dx} ${dy})` : undefined} data-obj="address card">
      <rect x={C.x0} y={C.y0} width={C.x1 - C.x0} height={C.y1 - C.y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {!compact && title && <Txt x={C.lx} y={C.tY} s={20} w={800} anchor="start" o={titleO}>{title}</Txt>}
      {rows.map(([lab, val], i) => {
        const ry = C.rows[i]
        if (ry == null) return null
        const ro = dflt(rowO[i])
        const vw = tw(val, 20, 0.6)
        const f = fix[i]
        const fp = f ? clamp(dflt(f.p)) : 0
        const rowBox = (c, k = 1) => <rect x={C.vx - 6} y={ry - 22} width={Math.max(vw, f ? tw(f.text, 20, 0.6) : 0) + 16} height="32" rx="7" fill="none" stroke={c} strokeWidth="2.6" opacity={k} />
        return (
          <g key={i}>
            {glowR(C.x0 + 8, ry - 24, C.x1 - C.x0 - 16, 34, has(hi, i) ? 1 : dflt(typeof hi === 'object' && !Array.isArray(hi) ? hi[i] : 0, 0), 7)}
            <Txt x={C.lx} y={ry} s={C.s} w={700} anchor="start">{labels ? labels[i] : lab}</Txt>
            <Txt x={C.vx} y={ry} s={20} w={700} mono anchor="start" o={f ? 1 - 0.6 * clamp((fp - 0.4) / 0.3) : 1}>{f && fp > 0.7 ? '' : typ(val, ro)}</Txt>
            {f && fp > 0.001 && fp <= 0.7 && <line x1={C.vx - 3} y1={ry - 7} x2={C.vx - 3 + (vw + 6) * clamp(fp / 0.4)} y2={ry - 7} stroke={PRI} strokeWidth="2.6" />}
            {f && fp > 0.6 && <Txt x={C.vx} y={ry} s={20} w={800} mono anchor="start">{typ(f.text, clamp((fp - 0.6) / 0.4))}</Txt>}
            {has(fault, i) && rowBox(FAULT)}
            {has(warn, i) && rowBox(WARN)}
            {badge[i] && <Mark kind={badge[i]} x={C.bx} y={ry - 6} s={0.8} />}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// LanMap (the clinic LAN for this chapter)
// ====================================================================================================================
const LAN_TYPE = { cloud: 'cloud', WebHost: 'server', R1: 'router', SW1: 'switch', FrontDesk: 'pc', ExamRoom: 'pc', Records: 'server', newPC: 'pc', ghost: 'pc', laptop: 'pc', tablet: 'tablet' }
const LAN_NAME = { cloud: '', WebHost: 'WebHost', R1: 'R1', SW1: 'SW1', FrontDesk: 'FrontDesk', ExamRoom: 'ExamRoom', Records: 'Records', newPC: 'new PC', ghost: '', laptop: '', tablet: 'LobbyTablet' }
const LAN_ADDR = { WebHost: '198.51.100.10', R1: '.1', FrontDesk: '.11', ExamRoom: '.12', Records: '.10', newPC: '.70', ghost: '.90' }
// lanGeo(P, layout) → { nodes: { id: [x, y, s] }, nameY, addrY, r1Lbl, sw1Lbl, web: { name, addr }, inet, ghostAddr,
// laptopBadge, devices: [ids], exit (mini: where a ping leaves "to the internet") }.
export function lanGeo(P, layout = 'full') {
  if (layout === 'mini') return P
    ? { nodes: { R1: [270, 84, 0.7], SW1: [270, 150, 0.5], FrontDesk: [72, 212, 0.7], ExamRoom: [202, 212, 0.7], Records: [332, 212, 0.7], newPC: [462, 212, 0.7], laptop: [420, 150, 0.6], ghost: [420, 150, 0.6] }, nameY: 248, addrY: 272, r1Lbl: [300, 90], ghostAddr: [450, 156], laptopBadge: [420, 120], exit: [270, 44], devices: ['FrontDesk', 'ExamRoom', 'Records', 'newPC'] }
    : { nodes: { R1: [230, 96, 0.7], SW1: [230, 170, 0.55], FrontDesk: [84, 236, 0.7], ExamRoom: [194, 236, 0.7], Records: [298, 236, 0.7], newPC: [384, 236, 0.7], laptop: [372, 160, 0.65], ghost: [372, 160, 0.65] }, nameY: 272, addrY: 294, r1Lbl: [262, 102], ghostAddr: [402, 166], laptopBadge: [372, 128], exit: [230, 36], devices: ['FrontDesk', 'ExamRoom', 'Records', 'newPC'] }
  if (layout === 'center') return P
    ? { nodes: { R1: [270, 110, 0.75], SW1: [270, 240, 0.55], Records: [110, 380, 0.75], FrontDesk: [270, 380, 0.75], tablet: [430, 380, 1.3], ghost: [430, 250, 0.6], laptop: [430, 250, 0.6] }, nameY: 422, addrY: 446, r1Lbl: [302, 116], ghostAddr: [460, 256], laptopBadge: [430, 220], exit: [270, 40], devices: ['Records', 'FrontDesk', 'tablet'] }
    : { nodes: { R1: [480, 110, 0.8], SW1: [480, 250, 0.6], Records: [300, 380, 0.85], FrontDesk: [480, 380, 0.85], tablet: [660, 380, 1.4], ghost: [640, 250, 0.7], laptop: [640, 250, 0.7] }, nameY: 424, addrY: 448, r1Lbl: [514, 116], ghostAddr: [676, 256], laptopBadge: [640, 216], exit: [480, 40], devices: ['Records', 'FrontDesk', 'tablet'] }
  return P
    ? { nodes: { cloud: [270, 96, 0.6], WebHost: [440, 96, 0.7], R1: [270, 172, 0.7], SW1: [270, 246, 0.5], FrontDesk: [72, 326, 0.75], ExamRoom: [202, 326, 0.75], Records: [332, 326, 0.75], newPC: [462, 326, 0.75], ghost: [410, 262, 0.6], laptop: [410, 262, 0.6] }, nameY: 370, addrY: 394, r1Lbl: [300, 178], web: { name: [440, 138], addr: [440, 160] }, inet: [228, 102], ghostAddr: [440, 268], laptopBadge: [410, 236], devices: ['FrontDesk', 'ExamRoom', 'Records', 'newPC'] }
    : { nodes: { cloud: [290, 76, 0.65], WebHost: [450, 76, 0.8], R1: [290, 170, 0.8], SW1: [290, 268, 0.6], FrontDesk: [90, 392, 0.9], ExamRoom: [210, 392, 0.9], Records: [330, 392, 0.9], newPC: [460, 392, 0.9], ghost: [540, 392, 0.9], laptop: [540, 392, 0.9] }, nameY: 444, addrY: 468, r1Lbl: [322, 176], web: { name: [450, 120], addr: [450, 144] }, inet: [250, 82], ghostAddr: [540, 468], laptopBadge: [540, 350], devices: ['FrontDesk', 'ExamRoom', 'Records', 'newPC'] }
}
const LAN_DEFAULT_ON = {
  full: ['cloud', 'WebHost', 'R1', 'SW1', 'FrontDesk', 'ExamRoom', 'Records', 'newPC'],
  mini: ['R1', 'SW1', 'FrontDesk', 'ExamRoom', 'Records'],
  center: ['R1', 'SW1', 'Records', 'FrontDesk', 'tablet'],
}
// lanPoint(P, layout, id) → [x, y] (also 'exit' on mini / center: where a ping leaves the map "to the internet").
export function lanPoint(P, layout, id) { const L = lanGeo(P, layout); if (id === 'exit' || id === 'internet') return L.exit || L.nodes.cloud?.slice(0, 2); const n = L.nodes[id]; return n ? [n[0], n[1]] : null }

// LanMap({ P, t, layout: 'full' | 'mini' | 'center', nodes = {}, links = {}, addr = 1, pings = [], hull, shift = [0, 0],
// inetO = 1, o = 1 }) — nodes: { id: { o, hi, q, x (neutral ✕), fault (red ✕), name, nameO, addr (text), addrO, addrHi,
// ghost, addr2 (text), addr2O, addr2Hi } }; ids cloud, WebHost, R1, SW1, FrontDesk, ExamRoom, Records, newPC, ghost (a dashed PC, the ".90" what-if),
// laptop (a dashed laptop), tablet (center layout). Defaults: full shows cloud … newPC; mini shows R1, SW1 and the three
// PCs (newPC only when set); center shows R1, SW1, Records, FrontDesk, tablet. Address tags (mono 19) show on `full`
// (× addr), and on mini / center only when a node names one (addr text or addrO). links: { 'a-b': Link props } for
// cloud-WebHost, cloud-R1, R1-SW1, SW1-<device>. pings: [{ path: [ids], p, ok: true | false | 'neutral' | null, tag,
// stopAt, label = 'ping', o }]; 'exit' as the last id = leave the map at the top. hull { o, p, glow } = a dashed outline
// around SW1's devices. The "internet" label sits END-anchored left of the cloud.
// chapter 1.8 (CC10): nodes[id].addr2 = a second mono-19 address line under the node's address tag (desktop addrY + 24,
// phone + 22; R1 start-anchored at r1Lbl + [0, 24]; WebHost under its address), drawn ONLY for nodes that pass one,
// with addr2O (default 1) and addr2Hi (a soft glow). Without addr2 nothing changes.
export function LanMap({ P, t = 0, reduced, layout = 'full', nodes = {}, links = {}, addr = 1, pings = [], hull, shift = [0, 0], inetO = 1, o = 1 }) {
  if (o <= 0.001) return null
  const L = lanGeo(P, layout)
  const fs = 19
  const on = id => (nodes[id] && nodes[id].o != null ? nodes[id].o : LAN_DEFAULT_ON[layout].includes(id) ? 1 : 0)
  const pt = id => (id === 'exit' || id === 'internet' ? L.exit : L.nodes[id] ? L.nodes[id].slice(0, 2) : null)
  const els = []
  // links
  const linkIds = []
  if (layout === 'full') linkIds.push('cloud-WebHost', 'cloud-R1')
  linkIds.push('R1-SW1')
  ;['FrontDesk', 'ExamRoom', 'Records', 'newPC', 'tablet', 'ghost', 'laptop'].forEach(d => { if (L.nodes[d]) linkIds.push(`SW1-${d}`) })
  linkIds.forEach(id => {
    const [a, b] = id.split('-')
    const lo = Math.min(on(a), on(b)) * dflt(links[id]?.o)
    if (lo <= 0.001) return
    const ghosty = b === 'ghost' || b === 'laptop'
    els.push(<Link key={id} a={pt(a)} b={pt(b)} t={t} reduced={reduced} {...(links[id] || {})} o={lo} dashed={ghosty || links[id]?.dashed} />)
  })
  // hull around SW1's devices
  if (hull && dflt(hull.o) > 0.001) {
    const xs = L.devices.filter(d => on(d) > 0.001).map(d => L.nodes[d][0])
    const sw = L.nodes.SW1
    const x0 = Math.min(...xs, sw[0]) - (P ? 44 : 56), x1 = Math.max(...xs, sw[0]) + (P ? 44 : 56)
    els.push(<Hull key="hull" rect={[Math.max(P ? 26 : 30, x0), sw[1] - 30, Math.min(P ? 514 : 930, x1), L.addrY + 12]} o={dflt(hull.o)} p={dflt(hull.p)} glow={dflt(hull.glow, 0)} />)
  }
  // nodes
  Object.keys(L.nodes).forEach(id => {
    const no = on(id)
    if (no <= 0.001) return
    const [x, y, s] = L.nodes[id]
    const st = nodes[id] || {}
    const type = LAN_TYPE[id]
    const isGhost = id === 'ghost' || id === 'laptop' || st.ghost
    const [hw, hh] = type === 'tablet' ? [16 * s, 22 * s] : halfOf(type, s)
    const body = type === 'tablet'
      ? <g>{glowR(x - hw - 4, y - hh - 4, 2 * hw + 8, 2 * hh + 8, dflt(st.hi, 0), 8)}<rect x={x - 12 * s} y={y - 17 * s} width={24 * s} height={34 * s} rx={4 * s} fill="var(--surface)" /><g transform={`translate(${x} ${y}) scale(${s})`}><Glyph kind="tablet" c={PRI} /></g></g>
      : <Dev type={type} x={x} y={y} s={s} t={t} reduced={reduced} hi={dflt(st.hi, 0)} q={dflt(st.q, 0)} ghost={isGhost ? 1 : 0} dead={dflt(st.fault, 0)} />
    const name = st.name ?? LAN_NAME[id]
    const nameO = dflt(st.nameO)
    const aText = st.addr ?? LAN_ADDR[id]
    const showAddr = layout === 'full' ? addr * dflt(st.addrO) : st.addr != null || st.addrO != null ? dflt(st.addrO) : 0
    const lbls = []
    // chapter 1.8 (CC10): addr2 = a second address line under the address tag, only on nodes that pass one
    const a2 = st.addr2 != null && st.addr2 !== '' && dflt(st.addr2O) > 0.001
    const addr2 = (ax, ay, anchor) => <g key="a2">{anchor === 'middle' ? glowR(ax - tw(st.addr2, fs, 0.6) / 2 - 2, ay - fs + 2, tw(st.addr2, fs, 0.6) + 4, fs + 4, dflt(st.addr2Hi, 0), 5) : glowR(ax - 2, ay - fs + 2, tw(st.addr2, fs, 0.6) + 4, fs + 4, dflt(st.addr2Hi, 0), 5)}<Lt x={ax} y={ay} s={fs} w={700} mono anchor={anchor} o={dflt(st.addr2O)}>{st.addr2}</Lt></g>
    if (id === 'R1') lbls.push(<Lt key="n" x={L.r1Lbl[0]} y={L.r1Lbl[1]} s={fs} w={800} anchor="start" o={nameO}>{`${name}${showAddr > 0.5 && aText ? ` · ${aText}` : ''}`}</Lt>)
    else if (id === 'SW1') lbls.push(<Lt key="n" x={x + hw + 10} y={y + 6} s={fs} w={800} anchor="start" o={nameO}>{name}</Lt>)
    else if (id === 'WebHost' && L.web) {
      lbls.push(<Lt key="n" x={L.web.name[0]} y={L.web.name[1]} s={fs} w={700} o={nameO}>{name}</Lt>)
      if (showAddr > 0.001) lbls.push(<Lt key="a" x={L.web.addr[0]} y={L.web.addr[1]} s={fs} w={700} mono o={showAddr}>{aText}</Lt>)
      if (a2) lbls.push(addr2(L.web.addr[0], L.web.addr[1] + (P ? 22 : 24), 'middle'))
    } else if (id === 'ghost') {
      if (aText && dflt(st.addrO) > 0.001) lbls.push(<Lt key="a" x={L.ghostAddr[0]} y={L.ghostAddr[1]} s={fs} w={700} mono anchor={layout === 'full' && !P ? 'middle' : 'start'} o={dflt(st.addrO)}>{aText}</Lt>)
    } else if (id === 'laptop') {
      if (st.badge) lbls.push(<Pill key="b" x={L.laptopBadge[0]} y={L.laptopBadge[1]} text={st.badge} s={19} c={WARN} o={dflt(st.badgeO)} />)
    } else if (id !== 'cloud') {
      if (name) lbls.push(<Lt key="n" x={x} y={L.nameY} s={fs} w={700} o={nameO}>{name}</Lt>)
      if (aText && showAddr > 0.001) lbls.push(<g key="a">{glowR(x - tw(aText, fs, 0.6) / 2 - 2, L.addrY - fs + 2, tw(aText, fs, 0.6) + 4, fs + 4, dflt(st.addrHi, 0), 5)}<Lt x={x} y={L.addrY} s={fs} w={700} mono o={showAddr}>{aText}</Lt></g>)
      if (a2) lbls.push(addr2(x, L.addrY + (P ? 22 : 24), 'middle'))
    }
    if (id === 'R1' && a2) lbls.push(addr2(L.r1Lbl[0], L.r1Lbl[1] + 24, 'start'))
    els.push(
      <g key={id} opacity={no}>
        {body}
        {lbls}
        {dflt(st.x, 0) > 0.001 && <Mark kind="no" x={x + hw} y={y - hh - 4} s={0.8} o={st.x} />}
      </g>,
    )
  })
  if (layout === 'full' && on('cloud') > 0.001 && inetO > 0.001) els.push(<Lt key="inet" x={L.inet[0]} y={L.inet[1]} s={fs} w={700} anchor="end" fill={SEC} o={on('cloud') * inetO}>internet</Lt>)
  // pings
  pings.forEach((pg, j) => {
    const po = dflt(pg.o)
    const pts = (pg.path || []).map(pt).filter(Boolean)
    if (po <= 0.001 || pts.length < 2) return
    const pp = clamp(dflt(pg.p, 0))
    const stop = pg.stopAt != null ? clamp(pg.stopAt) : 1
    const at = along(pts, Math.min(pp, stop))
    const end = pp >= Math.min(1, stop) - 0.001
    const mid = along(pts, 0.5)
    const exitPing = pg.path[pg.path.length - 1] === 'exit' || pg.path[pg.path.length - 1] === 'internet'
    els.push(
      <g key={`pg${j}`} opacity={po}>
        {pg.tag && <Lt x={mid[0]} y={mid[1] - 22} s={19} w={800}>{pg.tag}</Lt>}
        {pp > 0.001 && !(end && pg.ok === true) && <Pkt x={at[0]} y={at[1]} t={pg.label || 'ping'} s={P ? 1 : 0.87} o={exitPing && end ? 0.4 : 1} />}
        {end && pg.ok === true && (exitPing ? <g><Mark kind="ok" x={at[0] - 36} y={at[1] + 4} s={0.8} /><Lt x={at[0] + 4} y={at[1] + 10} s={19} w={800} anchor="start">internet</Lt></g> : <Mark kind="ok" x={at[0] + 30} y={at[1] - 24} s={0.85} />)}
        {end && pg.ok === false && <Mark kind="fault" x={at[0]} y={at[1] - 26} s={0.85} />}
        {end && pg.ok === 'neutral' && <Mark kind="no" x={at[0]} y={at[1] - 26} s={0.85} />}
      </g>,
    )
  })
  return <g opacity={o} transform={shift[0] || shift[1] ? `translate(${shift[0]} ${shift[1]})` : undefined} data-obj="lan map">{els}</g>
}

// ====================================================================================================================
// PowRow, MaskLadder, PowLadder
// ====================================================================================================================
// powRowGeo(P, { n0, n1, rows, at }) → boxes [{ x, y, w, h, n }]. ≤ 12 boxes: desktop one row (66 × 60 from x 60, 70 per
// box, y 200), phone two rows of six (76 × 60, 80 per box from x 30, y 160 / 250); more: desktop rows of eight (96 × 56,
// gap 4, from x 80, y 280 / 350), phone rows of four (112 × 54, gap 8, from x 32, y 290 / 352 / 414 / 476). at { x, y }
// moves the first box.
export function powRowGeo(P, { n0 = 1, n1 = 12, rows = 'auto', at } = {}) {
  const cnt = n1 - n0 + 1
  const small = rows === 'auto' ? cnt <= 12 : false
  let per, w, h, gap, x0, y0, pitch
  if (small) {
    if (P) { per = 6; w = 76; h = 60; gap = 4; x0 = 30; y0 = 160; pitch = 90 } else { per = cnt; w = 66; h = 60; gap = 4; x0 = 60; y0 = 200; pitch = 70 }
  } else if (P) { per = 4; w = 112; h = 54; gap = 8; x0 = 32; y0 = 290; pitch = 62 } else { per = 8; w = 96; h = 56; gap = 4; x0 = 80; y0 = 280; pitch = 70 }
  if (typeof rows === 'number') per = Math.ceil(cnt / rows)
  if (at) { x0 = at.x ?? x0; y0 = at.y ?? y0 }
  const boxes = []
  for (let i = 0; i < cnt; i++) boxes.push({ x: x0 + (i % per) * (w + gap), y: y0 + Math.floor(i / per) * pitch, w, h, n: n0 + i })
  return { boxes, w, h, per }
}
// PowRow({ P, n0 = 1, n1 = 12, rows = 'auto', fill = 1, cellO = [], hi = [], arrows, strip = 0, stripAt, at, o = 1 }) —
// boxes "2ⁿ" (19 / 800 --text-secondary) over their values (mono 20). fill 0..1 fills them left to right; cellO[i] one box;
// hi [i] glows; arrows { p, from = n0, to = n1 }: "×2" chevrons sweeping between boxes (above them); strip 0..1 collapses
// the row into one line "2¹ … 2ⁿ" (stripAt [x, y], default desktop (80, 272), phone (40, 286)).
export function PowRow({ P, n0 = 1, n1 = 12, rows = 'auto', fill = 1, cellO = [], hi = [], arrows, strip = 0, stripAt, at, o = 1 }) {
  if (o <= 0.001) return null
  const G = powRowGeo(P, { n0, n1, rows, at })
  const cnt = G.boxes.length
  const boxO = 1 - clamp(strip)
  const els = []
  G.boxes.forEach((b, i) => {
    const k = clamp(fill * cnt - i) * dflt(cellO[i])
    els.push(
      <g key={b.n} opacity={boxO}>
        {glowR(b.x, b.y, b.w, b.h, has(hi, i) ? 1 : 0, 8)}
        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" strokeDasharray={k > 0.001 ? undefined : '5 4'} />
        <g opacity={k}>
          <Txt x={b.x + b.w / 2} y={b.y + 21} s={19} w={800} fill={SEC}>{pow(2, b.n)}</Txt>
          <Txt x={b.x + b.w / 2} y={b.y + b.h - 8} s={20} w={800} mono>{num(2 ** b.n)}</Txt>
        </g>
      </g>,
    )
  })
  if (arrows && dflt(arrows.p) > 0.001 && boxO > 0.001) {
    const from = (arrows.from ?? n0) - n0, to = (arrows.to ?? n1) - n0
    for (let i = from; i < to; i++) {
      const a = G.boxes[i], b = G.boxes[i + 1]
      if (!a || !b || a.y !== b.y) continue
      const k = clamp(dflt(arrows.p) * (to - from) - (i - from))
      if (k <= 0.001) continue
      const mx = (a.x + a.w + b.x) / 2
      els.push(<g key={`ar${i}`} opacity={k * boxO}><path d={`M ${a.x + a.w / 2 + 6} ${a.y - 4} Q ${mx} ${a.y - 22} ${b.x + b.w / 2 - 6} ${b.y - 4}`} fill="none" stroke={WARN} strokeWidth="2.2" />{(i - from) % 2 === 0 && !(P && a.y > G.boxes[0].y) && <Txt x={mx} y={a.y - 24} s={19} w={800} fill={PRI}>×2</Txt>}</g>)
    }
  }
  if (strip > 0.001) {
    const [sx, sy] = stripAt || (P ? [40, 286] : [80, 272])
    els.push(<Txt key="strip" x={sx} y={sy} s={20} w={800} mono anchor="start" o={strip}>{`${pow(2, n0)} … ${pow(2, n1)}`}</Txt>)
  }
  return <g opacity={o} data-obj="power row">{els}</g>
}

export const MASK_NINE = [0, 128, 192, 224, 240, 248, 252, 254, 255]
// MaskLadder({ P, layout = 'col', rows = 9, rowO = [], hi = [], bitsO = 1, decO = [], incO = 0, sweep = 0, ones = 1, outside,
// y, o = 1 }) — the nine mask octets 0 · 128 · … · 255.
// - col: one per row (ones count, the octet as row8 cells with the ones filled, the decimal). Desktop row centres
//   y 116 … 452 (pitch 42), count x 120, cells 40 × 30 gap 3 from x 170, decimal end-anchored x 600, increments
//   "+128", "+64" … between rows at x 640 (incO); phone row centres y 120 … 488 (pitch 46), count x 40, cells 36 × 34
//   gap 4 from x 80, decimal end-anchored x 500 (no increments; sweep pulses the decimal column). sweep 0..1 = a highlight
//   running down the decimals. `y` moves the first row centre.
// - row: nine boxes (desktop 80 × 48, 10 apart from x 75 at y = their top, default 330; phone 5 + 4 boxes 84 × 44, 12
//   apart, rows at y and y + 78 — the plan's + 70 left the second row's counts touching the first row); ones counts above each (`ones` 0..1); outside { text, p } = one more box with a neutral
//   ✕ (desktop under the row between the boxes its value sorts between; phone the free 10th slot at the end of row 2).
export function MaskLadder({ P, layout = 'col', rows = 9, rowO = [], hi = [], bitsO = 1, decO = [], incO = 0, sweep = 0, ones = 1, outside, y, o = 1 }) {
  if (o <= 0.001) return null
  const els = []
  if (layout === 'row') {
    const Y = y ?? 330
    const boxes = MASK_NINE.map((v, i) => P
      ? { x: 36 + (i % 5) * 96, y: Y + Math.floor(i / 5) * 78, w: 84, h: 44, v, i }
      : { x: 75 + i * 90, y: Y, w: 80, h: 48, v, i })
    boxes.forEach(b => {
      const k = dflt(rowO[b.i])
      if (k <= 0.001) return
      els.push(
        <g key={b.i} opacity={k}>
          {glowR(b.x, b.y, b.w, b.h, has(hi, b.i) ? 1 : 0, 8)}
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
          <Txt x={b.x + b.w / 2} y={b.y + b.h / 2 + 8} s={21} w={800} mono>{b.v}</Txt>
          {ones > 0.001 && <Txt x={b.x + b.w / 2} y={b.y - 10} s={19} w={700} fill={SEC} o={ones}>{b.i}</Txt>}
        </g>,
      )
    })
    if (outside && dflt(outside.p) > 0.001) {
      const v = Number(outside.text)
      let bx, by
      // phone: its own row under the two rows of nine, centred, so it never reads as a tenth mask value (round 1)
      if (P) { bx = 270 - 42; by = Y + 160 } else { const j = Math.max(0, MASK_NINE.findIndex(m => m > v)); const a = boxes[Math.max(0, j - 1)], b = boxes[Math.min(8, j)]; bx = (a.x + b.x) / 2; by = Y + 74 }
      const w = P ? 84 : 80, h = P ? 44 : 48
      els.push(<g key="out" opacity={dflt(outside.p)}><rect x={bx} y={by} width={w} height={h} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 4" /><Txt x={bx + w / 2} y={by + h / 2 + 8} s={21} w={800} mono>{outside.text}</Txt><Mark kind="no" x={bx + w - 4} y={by + 2} s={0.7} /></g>)
    }
    return <g opacity={o} data-obj="mask ladder">{els}</g>
  }
  const Y0 = y ?? (P ? 120 : 116), pitch = P ? 46 : 42
  const n = typeof rows === 'number' ? rows : 9
  const sw = clamp(sweep) * 9
  for (let i = 0; i < n; i++) {
    const k = dflt(rowO[i])
    if (k <= 0.001) continue
    const cy = Y0 + i * pitch
    const G = bitGeo(P, P ? { n: 8, mode: 'row8', x: 80, y: cy - 17, cell: 36, cellH: 34, gap: 4 } : { n: 8, mode: 'row8', x: 170, y: cy - 15, cell: 40, cellH: 30, gap: 3 })
    const bits = '1'.repeat(i) + '0'.repeat(8 - i)
    const pulse = sweep > 0.001 && sweep < 0.999 ? clamp(1 - Math.abs(sw - i - 0.5) / 0.9) : 0
    const dx = P ? 500 : 600
    els.push(
      <g key={i} opacity={k}>
        {glowR(G.x0, G.y0, G.x1 - G.x0, G.h, has(hi, i) ? 1 : 0, 6)}
        <Txt x={P ? 40 : 120} y={cy + 7} s={P ? 19 : 20} w={700} fill={SEC}>{i}</Txt>
        <BitCells P={P} geo={G} bits={bits} netTo={i} o={bitsO} />
        {glowR(dx - 58, cy - 17, 62, 32, pulse, 6)}
        <Txt x={dx} y={cy + 8} s={P ? 22 : 24} w={800} mono anchor="end" o={dflt(decO[i])}>{MASK_NINE[i]}</Txt>
        {!P && incO > 0.001 && i > 0 && <Txt x={640} y={cy - pitch / 2 + 7} s={19} w={700} anchor="start" fill={SEC} o={incO}>{`+${MASK_NINE[i] - MASK_NINE[i - 1]}`}</Txt>}
      </g>,
    )
  }
  return <g opacity={o} data-obj="mask ladder">{els}</g>
}

// PowLadder({ P, x, y, mode = 'hosts', need, needO = 1, headerO = 1, rows = [], pitch = 40, maxRows, w, o = 1 }) — the
// "smallest power that fits" search. Header "h · 2ʰ − 2" (hosts) or "b · 2ᵇ" (subnets), 19 / 800 --text-secondary, at
// (x, y); need = a "need ≥ N" pill right of it. rows [{ n, val, ok: true | false | null, tag, o, p }]: first row baseline
// y + 30, then `pitch`; n at x (22 / 800), the value at x + 90 (mono 22), ✓ / neutral ✕ at x + 260 (or x + w − 16 when w is
// set) and the tag after it (19); each row slides in from the left by p. maxRows (phones): only the latest N rows.
export function PowLadder({ P, x, y, mode = 'hosts', need, needO = 1, headerO = 1, rows = [], pitch = 40, maxRows, w, o = 1 }) {
  if (o <= 0.001) return null
  const X = x ?? (P ? 40 : 80), Y = y ?? (P ? 300 : 280)
  const head = mode === 'subnets' ? `b · ${pow(2, 'b')}` : `h · ${pow(2, 'h')} − 2`
  const shown = P && maxRows ? rows.filter(r => dflt(r.o) > 0.001 && dflt(r.p) > 0.001).slice(-maxRows) : rows
  const mx = w ? X + w - 16 : X + 260
  const hw = tw(head, 19)
  return (
    <g opacity={o} data-obj="power ladder">
      <Txt x={X} y={Y} s={19} w={800} anchor="start" fill={SEC} o={headerO}>{head}</Txt>
      {need != null && needO > 0.001 && <Pill x={X + hw + 18} y={Y - 6} text={`need ≥ ${need}`} s={19} anchor="start" c={PRI} o={needO} />}
      {shown.map((r, i) => {
        const ro = dflt(r.o) * clamp(dflt(r.p) * 1.4)
        if (ro <= 0.001) return null
        const ry = Y + 30 + i * pitch
        const dx = -30 * (1 - clamp(dflt(r.p)))
        return (
          <g key={`${r.n}-${i}`} opacity={ro} transform={`translate(${dx} 0)`}>
            <Txt x={X} y={ry} s={22} w={800} anchor="start">{r.n}</Txt>
            <Txt x={X + 90} y={ry} s={22} w={700} mono anchor="start">{r.val}</Txt>
            {r.ok === true && <Mark kind="ok" x={mx} y={ry - 8} s={0.75} />}
            {r.ok === false && <Mark kind="no" x={mx} y={ry - 8} s={0.75} />}
            {r.tag && <Txt x={mx + 22} y={ry} s={19} w={700} anchor="start" fill={SEC}>{r.tag}</Txt>}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// BitStrip
// ====================================================================================================================
// bitStripGeo(P, { layout, x0, x1, y }) → boxes [{ x, y, w, h, i }]. Desktop one row: boxes 22 × 30, gap 2, the group gap
// fills x 81–879. Phone `layout: 'row'`: boxes 13 × 14, gap 1, x 34–506; `layout: 'two'`: two rows of 16, boxes 24 × 32,
// gap 4, x 44–496, rows at y and y + 68.
export function bitStripGeo(P, { layout, x0, x1, y } = {}) {
  const two = P && layout === 'two'
  const w = P ? (two ? 24 : 13) : 22, h = P ? (two ? 32 : 14) : 30, gap = P ? (two ? 4 : 1) : 2
  const X0 = x0 ?? (P ? (two ? 44 : 34) : 81), X1 = x1 ?? (P ? (two ? 496 : 506) : 879)
  const Y = y ?? (P ? 300 : 280)
  const per = two ? 16 : 32
  const groups = per / 8
  const grpGap = (X1 - X0 - per * w - (per - groups) * gap) / Math.max(1, groups - 1)
  const boxes = []
  for (let i = 0; i < 32; i++) {
    const col = i % per, row = Math.floor(i / per)
    const x = X0 + col * w + (col - Math.floor(col / 8)) * gap + Math.floor(col / 8) * grpGap
    boxes.push({ x, y: Y + row * 68, w, h, i, row })
  }
  return { boxes, w, h, gap, two }
}
// BitStrip({ P, layout, x0, x1, y, fill = 0, dividers = [], shade = [], outline = [], brackets = 'auto', o = 1 }) — all 32
// bits as small boxes in four groups of 8, no digits. fill (0–32, may be fractional) fills the first N (network).
// dividers [{ k, p, label, o }]: amber dividers after box k (k may slide) with a marker label above (19 / 800); shade
// [{ from, to, o, tag }] a 30% --text-primary shade + tag under; outline [{ from, to, tag, o }] outlined boxes + tag;
// brackets 'auto' = "network" / "host" under the boxes either side of the first divider, 'none' off.
export function BitStrip({ P, layout, x0, x1, y, fill = 0, dividers = [], shade = [], outline = [], brackets = 'auto', o = 1 }) {
  if (o <= 0.001) return null
  const G = bitStripGeo(P, { layout, x0, x1, y })
  const els = []
  G.boxes.forEach(b => {
    const k = clamp(fill - b.i)
    els.push(<rect key={b.i} x={b.x} y={b.y} width={b.w} height={b.h} rx={P && !G.two ? 2 : 3} fill={k > 0.001 ? NET : 'none'} fillOpacity={k > 0.001 ? k : undefined} stroke={SEC} strokeWidth={P && !G.two ? 1 : 1.5} />)
  })
  const span = (from, to) => { const a = G.boxes[from], b = G.boxes[Math.max(from, to - 1)]; return { a, b } }
  const tagLine = (from, to, text, key, c = PRI) => {
    const segs = []
    const rowsSeen = new Set(G.boxes.slice(from, to).map(bx => bx.row))
    rowsSeen.forEach(r => { const inRow = G.boxes.slice(from, to).filter(bx => bx.row === r); segs.push({ a: inRow[0], b: inRow[inRow.length - 1] }) })
    const last = segs[segs.length - 1]
    return (
      <g key={key}>
        {segs.map((s, j) => <path key={j} d={`M ${s.a.x} ${s.a.y + s.a.h + 4} L ${s.a.x} ${s.a.y + s.a.h + 10} L ${s.b.x + s.b.w} ${s.b.y + s.b.h + 10} L ${s.b.x + s.b.w} ${s.b.y + s.b.h + 4}`} fill="none" stroke={c} strokeWidth="2" />)}
        {text && <Txt x={(last.a.x + last.b.x + last.b.w) / 2} y={last.a.y + last.a.h + 32} s={19} w={800}>{text}</Txt>}
      </g>
    )
  }
  shade.forEach((s, j) => {
    const so = dflt(s.o)
    if (so <= 0.001) return
    G.boxes.slice(s.from, s.to).forEach(b => els.push(<rect key={`sh${j}-${b.i}`} x={b.x} y={b.y} width={b.w} height={b.h} rx="3" fill={PRI} opacity={0.3 * so} />))
    if (s.tag) els.push(<g key={`sht${j}`} opacity={so}>{tagLine(s.from, s.to, s.tag, `shl${j}`)}</g>)
  })
  outline.forEach((s, j) => {
    const so = dflt(s.o)
    if (so <= 0.001) return
    G.boxes.slice(s.from, s.to).forEach(b => els.push(<rect key={`ol${j}-${b.i}`} x={b.x - 1} y={b.y - 1} width={b.w + 2} height={b.h + 2} rx="3" fill="none" stroke={PRI} strokeWidth="2.4" opacity={so} />))
    if (s.tag) els.push(<g key={`olt${j}`} opacity={so}>{tagLine(s.from, s.to, s.tag, `oll${j}`)}</g>)
  })
  const divX = k => {
    const f = clamp(k, 0, 32)
    const i = Math.min(31, Math.floor(f))
    if (f >= 32) { const b = G.boxes[31]; return { x: b.x + b.w + 3, b } }
    const b = G.boxes[i]
    const prev = G.boxes[i - 1]
    const xa = prev && prev.row === b.row ? (prev.x + prev.w + b.x) / 2 : b.x - 3
    const nb = G.boxes[i + 1]
    const xb = nb && nb.row === b.row ? (b.x + b.w + nb.x) / 2 : b.x + b.w + 3
    return { x: mix(xa, xb, f - i), b }
  }
  dividers.forEach((d, j) => {
    const dO = dflt(d.o) * dflt(d.p)
    if (dO <= 0.001) return
    const { x, b } = divX(d.k)
    els.push(<g key={`dv${j}`} opacity={dO}><line x1={x} y1={b.y - 10} x2={x} y2={b.y + b.h + 10} stroke={WARN} strokeWidth="3.4" strokeLinecap="round" />{d.label && <Lt x={clampX(x, tw(d.label, 19), P)} y={b.y - 18} s={19} w={800}>{d.label}</Lt>}</g>)
  })
  if (brackets === 'auto' && dividers.length && dflt(dividers[0].o) * dflt(dividers[0].p) > 0.001) {
    const k = Math.round(clamp(dividers[0].k, 0, 32))
    const bo = dflt(dividers[0].o) * dflt(dividers[0].p)
    if (k > 0) els.push(<g key="bn" opacity={bo}>{tagLine(0, k, 'network', 'bnl')}</g>)
    if (k < 32) els.push(<g key="bh" opacity={bo}>{tagLine(k, 32, 'host', 'bhl')}</g>)
  }
  void span
  return <g opacity={o} data-obj="bit strip">{els}</g>
}

// ====================================================================================================================
// AddrGrid (dot / cell / slot)
// ====================================================================================================================
// addrGridGeo(P, { n, cols, kind, at, cell, gap }) → cells [{ x, y, w, h, i, cx, cy }]. dot: desktop 8 per row at pitch
// 34 from (620, 210); phone pitch 30 from (150, 380). cell: desktop 26 (gap 1) from (560, 150); phone 22 (gap 1) from
// (160, 330). slot: desktop 46 (gap 4) from (100, 300); phone 44 (gap 6) from (60, 300). at { x, y } moves the first cell.
export function addrGridGeo(P, { n = 64, cols, kind = 'dot', at, cell, gap } = {}) {
  let C, gp, x0, y0, cl
  if (kind === 'dot') { C = P ? 30 : 34; gp = 0; x0 = P ? 150 : 620; y0 = P ? 380 : 210; cl = cols ?? 8 } else if (kind === 'cell') { C = cell ?? (P ? 22 : 26); gp = gap ?? 1; x0 = P ? 160 : 560; y0 = P ? 330 : 150; cl = cols ?? 10 } else { C = cell ?? (P ? 44 : 46); gp = gap ?? (P ? 6 : 4); x0 = P ? 60 : 100; y0 = 300; cl = cols ?? (P ? 6 : 10) }
  if (at) { x0 = at.x ?? x0; y0 = at.y ?? y0 }
  const cells = []
  for (let i = 0; i < n; i++) {
    const x = kind === 'dot' ? x0 + (i % cl) * C : x0 + (i % cl) * (C + gp)
    const y = kind === 'dot' ? y0 + Math.floor(i / cl) * C : y0 + Math.floor(i / cl) * (C + gp)
    cells.push(kind === 'dot' ? { x, y, w: 0, h: 0, i, cx: x, cy: y } : { x, y, w: C, h: C, i, cx: x + C / 2, cy: y + C / 2 })
  }
  const xs = cells.map(c => c.x + c.w), ys = cells.map(c => c.y + c.h)
  return { cells, C, gap: gp, cols: cl, x0, y0, x1: Math.max(...xs), y1: Math.max(...ys) }
}
// AddrGrid({ P, n = 64, cols, kind, at, cell, gap, reserved = 0, usableO = 0, filled, hatch = 0, spare = 0, glyph, grow,
// outside, label, labelO = 1, caption = [], hi = [], o = 1 }) — n addresses or slots, filled row by row. kind: 'slot' when
// glyph is set, 'cell' when filled / hatch / spare is set, else 'dot'.
// - dot (Part 1 hosts): open dots; reserved 0..1 rings the first and last; usableO fills the other n − 2.
// - cell (Part 2 cidr): squares; filled (count, may be fractional) fills row by row; hatch 0..1 amber-hatches the cells
//   after `filled` (waste); spare 0..1 dashes them instead; caption [[text, o], …] lines 26 apart under the grid (19 units;
//   desktop start-anchored at the grid's left, phone centred at x 275).
// - slot (Part 3 p1): cells hold a PC glyph (np-1-6 Dev pc at 0.35) when filled; label (19 / 700) above the grid's left
//   end; grow { n, cols, cell, gap, p } re-lays the cells out (cells move to their new place by p; new cells fade in);
//   outside { glyph: 'router', tone: 'amber', at: [x, y], bump (0..1: a 0.3 s shake), slideIn (0..1: into the next free
//   slot), ok, o }.
export function AddrGrid(props) {
  const { P, n = 64, cols, at, cell, gap, reserved = 0, usableO = 0, filled, hatch = 0, spare = 0, glyph, grow, outside, label, labelO = 1, caption = [], hi = [], o = 1 } = props
  if (o <= 0.001) return null
  const kind = props.kind || (glyph ? 'slot' : filled != null || hatch || spare ? 'cell' : 'dot')
  const G = addrGridGeo(P, { n, cols, kind, at, cell, gap })
  const els = []
  if (kind === 'dot') {
    G.cells.forEach(c => {
      const end = c.i === 0 || c.i === n - 1
      const fillK = end ? 0 : clamp(usableO)
      els.push(<g key={c.i}>{glowR(c.cx - 8, c.cy - 8, 16, 16, has(hi, c.i) ? 1 : 0, 8)}<circle cx={c.cx} cy={c.cy} r="6.5" fill={fillK > 0.001 ? PRI : 'none'} fillOpacity={fillK > 0.001 ? 0.85 * fillK : undefined} stroke={SEC} strokeWidth="1.6" />{end && reserved > 0.001 && <circle cx={c.cx} cy={c.cy} r="10" fill="none" stroke={PRI} strokeWidth="3" opacity={reserved} />}</g>)
    })
    return <g opacity={o} data-obj="address grid">{els}</g>
  }
  if (kind === 'cell') {
    const f = filled ?? 0
    G.cells.forEach(c => {
      const k = clamp(f - c.i)
      const after = c.i >= Math.ceil(f)
      els.push(<g key={c.i}>
        <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="2" fill={k > 0.001 ? NET : 'none'} fillOpacity={k > 0.001 ? k : undefined} stroke={SEC} strokeWidth="1" strokeDasharray={after && spare > 0.5 ? '3 2' : undefined} />
        {k > 0.001 && <rect x={c.x + 3} y={c.y + 3} width={c.w - 6} height={c.h - 6} rx="2" fill={PRI} opacity={0.55 * k} />}
        {glowR(c.x, c.y, c.w, c.h, has(hi, c.i) ? 1 : 0, 3, WARN, 2)}
      </g>)
    })
    if (hatch > 0.001) {
      const first = Math.ceil(f)
      // hatch whole rows / partial rows as runs
      for (let r = 0; r * G.cols < n; r++) {
        const a = Math.max(first, r * G.cols), b = Math.min(n, (r + 1) * G.cols)
        if (b <= a) continue
        const ca = G.cells[a], cb = G.cells[b - 1]
        els.push(<HatchRect key={`hz${r}`} x={ca.x} y={ca.y} w={cb.x + cb.w - ca.x} h={ca.h} c={WARN} o={hatch} rx={2} outline="none" />)
      }
    }
    caption.forEach(([t, co], j) => { if (dflt(co) > 0.001) els.push(<Txt key={`cap${j}`} x={P ? 275 : G.x0} y={G.y1 + 26 + j * 26} s={19} w={700} anchor={P ? 'middle' : 'start'} o={dflt(co)}>{t}</Txt>) })
    return <g opacity={o} data-obj="address grid">{els}</g>
  }
  // slot
  const gp = grow ? easeK(clamp(dflt(grow.p))) : 0
  const G2 = grow ? addrGridGeo(P, { n: grow.n, cols: grow.cols, kind: 'slot', at, cell: grow.cell, gap: grow.gap }) : null
  const N = grow && gp > 0.001 ? grow.n : n
  const f = filled ?? 0
  for (let i = 0; i < N; i++) {
    const a = G.cells[i], b = G2 ? G2.cells[i] : null
    const c = a && b ? { x: mix(a.x, b.x, gp), y: mix(a.y, b.y, gp), w: mix(a.w, b.w, gp) } : a ? { x: a.x, y: a.y, w: a.w } : { x: b.x, y: b.y, w: b.w }
    const co = a ? 1 : gp
    const k = clamp(f - i)
    els.push(<g key={i} opacity={co}>
      {glowR(c.x, c.y, c.w, c.w, has(hi, i) ? 1 : 0, 6)}
      <rect x={c.x} y={c.y} width={c.w} height={c.w} rx="6" fill="var(--surface)" stroke={SEC} strokeWidth="1.6" strokeDasharray={k > 0.001 ? undefined : '4 4'} />
      {k > 0.001 && <g opacity={k}><Dev type="pc" x={c.x + c.w / 2} y={c.y + c.w / 2 + 1} s={Math.min(0.35, c.w / 110)} /></g>}
    </g>)
  }
  if (label && labelO > 0.001) els.push(<Txt key="lab" x={G.x0} y={G.y0 - 14} s={19} w={700} anchor="start" o={labelO}>{label}</Txt>)
  if (outside && dflt(outside.o) > 0.001) {
    const base = outside.at || (P ? [440, 420] : [700, 372])
    const sl = easeK(clamp(dflt(outside.slideIn, 0)))
    const tgt = (G2 && gp > 0.5 ? G2 : G).cells[Math.min(N - 1, Math.ceil(f))]
    const x = tgt ? mix(base[0], tgt.x + tgt.w / 2, sl) : base[0]
    const y = tgt ? mix(base[1], tgt.y + tgt.h / 2, sl) : base[1]
    const bs = dflt(outside.bump, 0)
    const sh = bs > 0.001 && bs < 0.999 ? 6 * (1 - bs) * Math.sin(bs * 30) : 0
    const s = mix(0.75, Math.min(0.5, (tgt?.w || 46) / 70), sl)
    els.push(<g key="outside" opacity={dflt(outside.o)}><Dev type={outside.glyph || 'router'} x={x + sh} y={y} s={s} hi={outside.tone === 'amber' ? 0.9 : 0} />{outside.ok && <Mark kind="ok" x={x + 30} y={y - 26} s={0.75} />}</g>)
  }
  return <g opacity={o} data-obj="address grid">{els}</g>
}

// ====================================================================================================================
// LookAlikes and StepList
// ====================================================================================================================
// LookAlikes({ P, layout = 'cards', heading, headingO = 1, pairs = [], page, x, y, pitch, o = 1 }) — pairs [{ a, b, sub,
// glyph, pa = 1, pb = 1, ps = 1, hi = 0 }].
// - lines (Part 2): desktop heading start-anchored (640, 110) 20 / 900, pairs from y 150 at a 62 pitch: line 1 = glyph
//   (centred x 652) + term a (20 / 800 at x 676), line 2 = "↔ " + term b at x 710; phone one line per pair "a ↔ b" (19 / 800),
//   glyph at x 40, text at x 64, heading (34, 432), rows y 470 / 510 / 550 / 590.
// - cards (Part 3): desktop 2 columns × 4 rows (row-major), cards 420 × 60 at x 60 / 500, y 110 + 76 × row, a title line
//   "a ↔ b" (20 / 800) and the sub (19 / 700); phone one column, cards 492 × 96 at x 24, y 100 / 228 / 356 / 484 (four at
//   once; page [from, to) picks them), title 19 / 800, sub ≤ 40 characters.
export function LookAlikes({ P, layout = 'cards', heading, headingO = 1, pairs = [], page, x, y, pitch, o = 1 }) {
  if (o <= 0.001) return null
  const els = []
  if (layout === 'lines') {
    if (heading) els.push(<Txt key="h" x={P ? 34 : (x ?? 640)} y={P ? 432 : (y ?? 110)} s={P ? 19 : 20} w={900} anchor="start" o={headingO}>{heading}</Txt>)
    pairs.forEach((pr, i) => {
      if (P) {
        const ry = (y ?? 470) + i * (pitch ?? 40)
        const line = `${typ(pr.a, dflt(pr.pa))}${dflt(pr.pb) > 0.001 ? ` ↔ ${typ(pr.b, dflt(pr.pb))}` : ''}`
        els.push(<g key={i} opacity={dflt(pr.pa) > 0.001 ? 1 : 0}>{glowR(30, ry - 22, 476, 30, dflt(pr.hi, 0), 7)}{pr.glyph && <g transform={`translate(40 ${ry - 7}) scale(0.6)`}><Glyph kind={pr.glyph} c={PRI} /></g>}<Txt x={64} y={ry} s={19} w={800} anchor="start">{line}</Txt></g>)
      } else {
        const X = x ?? 640
        const ry = (y != null ? y + 40 : 150) + i * (pitch ?? 62)
        els.push(<g key={i}>
          {glowR(X, ry - 24, 280, 56, dflt(pr.hi, 0), 8)}
          {pr.glyph && dflt(pr.pa) > 0.001 && <g transform={`translate(${X + 12} ${ry - 7}) scale(0.65)`}><Glyph kind={pr.glyph} c={PRI} /></g>}
          <Txt x={X + 36} y={ry} s={20} w={800} anchor="start">{typ(pr.a, dflt(pr.pa))}</Txt>
          {dflt(pr.pb) > 0.001 && <Txt x={X + 70} y={ry + 26} s={20} w={700} anchor="start">{`↔ ${typ(pr.b, dflt(pr.pb))}`}</Txt>}
        </g>)
      }
    })
    return <g opacity={o} data-obj="look-alikes">{els}</g>
  }
  if (heading) els.push(<Txt key="h" x={P ? 24 : 60} y={P ? 84 : 94} s={20} w={900} anchor="start" o={headingO}>{heading}</Txt>)
  const list = P ? pairs.slice(page ? page[0] : 0, page ? page[1] : 4) : pairs
  list.forEach((pr, i) => {
    const cx = P ? 24 : 60 + (i % 2) * 440, cy = P ? 100 + i * 128 : 110 + Math.floor(i / 2) * 76
    const cw = P ? 492 : 420, ch = P ? 96 : 60
    const vis = Math.max(dflt(pr.pa), dflt(pr.pb))
    if (vis <= 0.001) {
      els.push(<rect key={i} x={cx} y={cy} width={cw} height={ch} rx="10" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" />)
      return
    }
    const gx = pr.glyph ? 30 : 0
    const title = `${typ(pr.a, dflt(pr.pa))}${dflt(pr.pb) > 0.001 ? ` ↔ ${typ(pr.b, dflt(pr.pb))}` : ''}`
    els.push(<g key={i}>
      {glowR(cx, cy, cw, ch, dflt(pr.hi, 0), 10)}
      <rect x={cx} y={cy} width={cw} height={ch} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
      {pr.glyph && <g transform={`translate(${cx + 24} ${cy + (P ? 28 : 22)}) scale(0.6)`}><Glyph kind={pr.glyph} c={PRI} /></g>}
      <Txt x={cx + 16 + gx} y={cy + (P ? 34 : 25)} s={P ? 19 : 20} w={800} anchor="start">{title}</Txt>
      {pr.sub && <Txt x={cx + 16} y={cy + (P ? 70 : 50)} s={19} w={700} anchor="start" fill={SEC}>{typ(pr.sub, dflt(pr.ps))}</Txt>}
    </g>)
  })
  return <g opacity={o} data-obj="look-alikes">{els}</g>
}

// StepList({ P, x, y, title, titleO = 1, steps = [], pitch, lines, box, numStyle = 'badge', s, o = 1 }) — a numbered list
// typed step by step. steps [{ n, text, ph, pn = 1, p = 1 }]: pn = the number's opacity, p = the text typing, ph = a phone
// text (a string, or [line1, line2]; the second line indents under the text). Text 20 / 700 desktop, 19 / 700 phone.
// numStyle 'badge' (a number in a 28-unit circle left of the text) or 'dot' ("3 ·" before the text). box { x0, x1, y0, y1 }
// draws an outlined card; pitch or explicit lines [y…]. Defaults (Part 3): desktop title (80, 120) 20 / 800, steps from
// y 170 at a 52 pitch (badge at x 80, text at x 120); phone title (24, 110), steps from y 160 at a 92 pitch.
export function StepList({ P, x, y, title, titleO = 1, steps = [], pitch, lines, box, numStyle = 'badge', s, o = 1 }) {
  if (o <= 0.001) return null
  const X = x ?? (P ? 24 : 80)
  const Y0 = y ?? (P ? 160 : 170)
  const pt = pitch ?? (P ? 92 : 52)
  const fs = s ?? (P ? 19 : 20)
  const els = []
  if (box) els.push(<rect key="box" x={box.x0} y={box.y0} width={box.x1 - box.x0} height={box.y1 - box.y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />)
  if (title) els.push(<Txt key="t" x={box ? box.x0 + 20 : X} y={box ? box.y0 - 12 : (P ? 110 : 120)} s={20} w={800} anchor="start" o={titleO}>{title}</Txt>)
  steps.forEach((st, i) => {
    const ry = lines ? lines[i] : Y0 + i * pt
    if (ry == null) return
    const pn = dflt(st.pn), p = dflt(st.p)
    const txt = P && st.ph != null ? st.ph : st.text
    const arr = Array.isArray(txt) ? txt : [txt]
    const total = arr.join(' ').length
    const tx = numStyle === 'badge' ? X + 40 : X + tw(`${st.n ?? i + 1} · `, fs) + 2
    els.push(<g key={i}>
      {numStyle === 'badge'
        ? pn > 0.001 && <g opacity={pn}><circle cx={X + 14} cy={ry - 7} r="14" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" /><Txt x={X + 14} y={ry} s={19} w={900}>{st.n ?? i + 1}</Txt></g>
        : pn > 0.001 && <Txt x={X} y={ry} s={fs} w={900} anchor="start" o={pn}>{`${st.n ?? i + 1} ·`}</Txt>}
      {arr.map((l, j) => {
        const before = arr.slice(0, j).join(' ').length
        const lp = clamp((p * total - before) / Math.max(1, l.length))
        return lp > 0.001 && <Txt key={j} x={tx} y={ry + j * (P ? 26 : 28)} s={fs} w={700} anchor="start">{typ(l, lp)}</Txt>
      })}
    </g>)
  })
  return <g opacity={o} data-obj="step list">{els}</g>
}

// A placeholder scene for the stub scene files (np-1-7a … g): the scene's title and id, so the lesson renders end to end
// before its builder replaces it. Remove each use as the real scene lands.
export function StubScene({ P, scene }) {
  const W = P ? 540 : 960, H = P ? 675 : 540
  return (
    <g data-obj="stub">
      <rect x={P ? 40 : 120} y={H / 2 - 70} width={W - (P ? 80 : 240)} height="140" rx="16" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="8 6" />
      <Txt x={W / 2} y={H / 2 - 8} s={P ? 21 : 26} w={900}>{scene?.title || 'Scene'}</Txt>
      <Txt x={W / 2} y={H / 2 + 30} s={19} w={700} fill={SEC}>{`${scene?.visual?.name || ''} · ${scene?.id || ''} (to be built)`}</Txt>
    </g>
  )
}
