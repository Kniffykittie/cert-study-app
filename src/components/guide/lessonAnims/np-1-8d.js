'use client'
// Chapter 1.8 Part 2 scenes, file d: ipv6-why, hex, shorten, expand, prefixes, types, no-broadcast.
// Source of truth: docs/video-plans/network-plus-1-8b.md (APPROVED v3), each scene's SHOW / Phone lines, + Part 1's shared
// sections. Cue keys come from ch-1-8b-lesson.js. Shared drawings: np-1-8.js (HexTiles + hexLayout; read the scratchpad
// l18/shared_report.md for every prop as built), np-1-7.js (PlanBar, LanMap), np-1-6.js (Lt, Dev, StoryGlyph), np-1-5.js
// (DockChip), np-1-4.js (MsgLadder, LabStrip), np-1-2.js (Glyph, Appl), KIT (LessonAnims.js).
// Drawings that live here: HexTable (EXPORTED to np-1-8e.js for nat64 b3's one-column chip), the PrefixRuler wiring (a
// np-1-7 PlanBar with CC4 `tickFmt`, every segment's x computed from its hex range).
// - `ipv6-why` (ipv6-why): 32 cells, 2³², the timeline, NAT and carrier-grade NAT, 128 cells, 2¹²⁸, the regroup into 8 × 16
// - `hex-digits` (hex, match cut): the strip, the counter, the HexTable, the nibble, eight dashed tiles, the clinic address
// - `hex-shorten` (shorten): rule 1 (strikes), the trap ghosts, rule 2 (the run → ::), two runs, equal runs, the exam item
// - `hex-expand` (expand): the short form, the count, the tiles filling, the misplaced A, the six-row check list, the tool card
// - `ipv6-prefix` (prefixes): /64 decimal, the halves, the /48, 2¹⁶ = 65,536, /56 and /60, Dana's plan, job three done
// - `ipv6-types` (types): the first-group ruler (global, the example tick), the zoom inset (link-local, unique local,
//   multicast), ff02::1 / ::2, ::1 / ::, anycast, the start-of-address trap
// - `ipv6-ndp` (no-broadcast): no broadcast, NDP on ICMPv6, NS to the solicited-node group, NA unicast, RA / RS / DAD
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph, Appl } from '@/components/guide/lessonAnims/np-1-2'
import { MsgLadder, LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { Dev, Lt, StoryGlyph } from '@/components/guide/lessonAnims/np-1-6'
import { PlanBar, LanMap, lanGeo } from '@/components/guide/lessonAnims/np-1-7'
import { HexTiles, hexLayout, NET, textW, OkDot } from '@/components/guide/lessonAnims/np-1-8'

const { Txt, Burst, XBadge, Pill, Arrow, tint, clamp, mix, supSpans } = KIT

const WARN = 'var(--warning)', PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', OK = 'var(--success)'
const FAULT_TEXT = 'var(--error-text)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const lin = x => x
const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
const mw = (text, s) => String(text ?? '').length * s * 0.6
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// a one-shot 0 → 1 → 0 bump; safe for since() = ±Infinity
const pulse = (s, dur = 0.9) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
// typing progress for a text (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0, rate = 22) => A.p(key, Math.max(0.35, String(text || '').length / rate), delay, lin)
// 0 before `inKey`, 1 after it, back to 0 after `outKey` (cues may be in other beats: A.p is 1 after an earlier beat's cue)
const win = (A, inKey, outKey, din = 0.4, dout = 0.4, dIn = 0, dOut = 0) => A.p(inKey, din, dIn) * (outKey ? 1 - A.p(outKey, dout, dOut) : 1)
const sinceIn = (A, key) => { const s = A.since(key); return Number.isFinite(s) ? s : -1 }

// ---------- small local drawings ----------

// a rounded label pill. ✓ draws in --success, ✕ in the text colour; warn = amber outline + text; dash = dashed outline
function Tag({ x, y, text = '', anchor = 'middle', s = 20, o = 1, p = 1, warn, glow = 0, mono, minW = 44, dash, c, fill = 'var(--surface)', fixedW, P, red }) {
  if (o <= 0.001) return null
  const shown = typ(text, p)
  const k = mono ? 0.6 : 0.56
  const W = fixedW || Math.max(minW, String(text).length * s * k + 28), H = s + 14
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const parts = shown.split('✓')
  const redAt = red ? shown.indexOf(red) : -1
  return (
    <g opacity={o} data-obj="tag">
      {glow > 0.001 && <rect x={x0 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.32 * clamp(glow)} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={fill} stroke={warn ? WARN : c || SEC} strokeWidth={warn ? 2.6 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      <text x={x0 + W / 2} y={y + s * 0.36} fontSize={s} fontWeight={800} textAnchor="middle" fill={warn ? WARN : PRI} fontFamily={mono ? MONO : undefined}>
        {redAt >= 0
          ? <>{shown.slice(0, redAt)}<tspan fill={FAULT_TEXT}>{shown.slice(redAt)}</tspan></>
          : parts.map((t, i) => <tspan key={i}>{i > 0 && <tspan fill={OK}>✓</tspan>}{supSpans(t, s, P)}</tspan>)}
      </text>
    </g>
  )
}
const tagW = (text, s = 20, mono) => Math.max(44, String(text).length * s * (mono ? 0.6 : 0.56) + 28)
// a soft amber glow box
const Glow = ({ x0, y0, w, h, k, c = WARN, rx = 7 }) => (k > 0.001 ? <rect x={x0} y={y0} width={w} height={h} rx={rx} fill={c} opacity={0.32 * clamp(k)} /> : null)
// mono text, start-anchored, typed by p
const Mono = ({ x, y, text, s = 22, p = 1, o = 1, fill = PRI, anchor = 'start', w = 700 }) => (o > 0.001 ? <text x={x} y={y} fontSize={s} fontWeight={w} fontFamily={MONO} fill={fill} textAnchor={anchor} opacity={o} xmlSpace="preserve">{typ(text, p)}</text> : null)
// a strike line through a mono text drawn at x (start-anchored)
const strikeLine = (x, y, text, s, p, o = 1) => (p > 0.001 ? <line x1={x - 3} y1={y - s * 0.33} x2={x - 3 + (mw(text, s) + 6) * clamp(p)} y2={y - s * 0.33} stroke={PRI} strokeWidth="2.6" opacity={o} /> : null)
// the dock chip (card 3) — desktop start-anchored at (40, 30), phone end-anchored at x 506
const DOCK3 = 'New block · 2001:db8:10::/48'
const DOCK3_DONE = 'New block ✓ · /64 plan'
function Dock({ P, text = DOCK3, o = 1, hi = 0, mark = 'open' }) {
  return <DockChip P={P} text={text} o={o} hi={hi} mark={mark} />
}
// a small "app" glyph (a rounded square with four tiles)
function AppGlyph({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-20" y="-20" width="40" height="40" rx="9" fill="var(--surface)" stroke={SEC} strokeWidth="2.6" />
      {[[-9, -9], [3, -9], [-9, 3], [3, 3]].map(([a, b], i) => <rect key={i} x={a} y={b} width="7" height="7" rx="1.5" fill={SEC} />)}
    </g>
  )
}
// a small sensor (a dot with two arcs)
function Sensor({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke={SEC} strokeWidth="2.4" strokeLinecap="round">
      <circle cx={x} cy={y} r="5" fill={SEC} />
      <path d={`M ${x + 9} ${y - 8} A 12 12 0 0 1 ${x + 9} ${y + 8} M ${x + 15} ${y - 13} A 19 19 0 0 1 ${x + 15} ${y + 13}`} />
    </g>
  )
}
// an expanding ring (p 0..1)
const RingP = ({ x, y, r0 = 16, r1 = 60, p, c = PRI, w = 2.6, o = 1 }) => (p > 0.001 && p < 0.999 && o > 0.001 ? <circle cx={x} cy={y} r={mix(r0, r1, p)} fill="none" stroke={c} strokeWidth={w} opacity={o * (1 - p)} /> : null)

// ====================================================================================================================
// HexTable — the 16 hex digits with their 4 bits (and the decimals 10–15 for a–f). EXPORTED (np-1-8e.js nat64 b3 chip).
// HexTable({ P, x, y, layout: 'row' | 'grid' | 'strip' | 'chip', typeP = { hex, bits, dec }, hi = [], amber = [], bracket,
// fold = 0, digit, o, frameP = 1 })
// - typeP values: 0..1 sweeps across the 16 columns, or arrays of 16 per-column values (hex b1 types the decimals one per
//   spoken word). frameP 0..1 draws the 16 column outlines left to right.
// - row (desktop): 16 columns 55 wide from x (default 40), top y (default 230): hex mono 24 at +32, bits mono 19 at +64,
//   decimal 19 at +92; columns 104 tall.
// - grid (phone): 4 × 4 cells 118 × 70, pitch 124.7 × 76 from (24, 260): line 1 "a · 10" (mono 24), line 2 the bits (19).
// - strip (phone): 2 × 8 cells 56 × 56, pitch 59.5 × 64 from (32, 230): hex mono 22 over bits mono 19.
// - fold 0..1 (phone): the grid re-lays as the strip (cells move and resize; text never scales).
// - hi[i] 0..1 = a soft glow on column i; amber[i] = an amber outline.
// - bracket { cols: [i…], bits: [from, to], text, o }: those bit digits of those columns glow, with `text` above them.
// - chip: one column as a small card centred at (x, y): "<dec> = <digit>" (mono 22) over its bits (mono 19), 132 × 58.
// ====================================================================================================================
export const HEX16 = '0123456789abcdef'.split('')
const BITS = d => parseInt(d, 16).toString(2).padStart(4, '0')
export function hexTableCells(P, { layout, x, y, fold = 0 } = {}) {
  const lay = layout || (P ? 'grid' : 'row')
  const row = i => ({ x: (x ?? 40) + i * 55 + 2, y: (y ?? 230), w: 51, h: 104, kind: 'row' })
  const grid = i => ({ x: 24 + (i % 4) * (118 + 6.67), y: 260 + Math.floor(i / 4) * 76, w: 118, h: 70, kind: 'grid' })
  const strip = i => ({ x: 32 + (i % 8) * 59.5 + 1.75, y: 230 + Math.floor(i / 8) * 64, w: 56, h: 56, kind: 'strip' })
  return HEX16.map((_, i) => {
    if (lay === 'row') return row(i)
    if (lay === 'strip') return strip(i)
    const f = easeInOut(clamp(fold))
    if (f <= 0.001) return grid(i)
    const a = grid(i), b = strip(i)
    return { x: mix(a.x, b.x, f), y: mix(a.y, b.y, f), w: mix(a.w, b.w, f), h: mix(a.h, b.h, f), kind: f >= 0.5 ? 'strip' : 'grid', f }
  })
}
const tpv = (v, i) => (Array.isArray(v) ? clamp(v[i] ?? 0) : clamp((v ?? 1) * 16.5 - i))
export function HexTable({ P, x, y, layout, typeP = {}, hi = [], amber = [], bracket, fold = 0, digit, o = 1, frameP = 1, dim = [], ring = [] }) {
  if (o <= 0.001) return null
  if (layout === 'chip') {
    const d = String(digit ?? 'c').toLowerCase(), v = parseInt(d, 16)
    const W = 132, H = 58
    return (
      <g opacity={o} data-obj="hex chip">
        <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
        <text x={x} y={y - 4} fontSize="22" fontWeight="800" fontFamily={MONO} fill={PRI} textAnchor="middle">{`${v} = ${d}`}</text>
        <text x={x} y={y + 20} fontSize="19" fontWeight="700" fontFamily={MONO} fill={SEC} textAnchor="middle">{BITS(d)}</text>
      </g>
    )
  }
  const cells = hexTableCells(P, { layout, x, y, fold })
  const els = []
  cells.forEach((c, i) => {
    const fo = clamp(frameP * 16.5 - i)
    if (fo <= 0.001) return
    const d = HEX16[i]
    const hk = tpv(typeP.hex, i), bk = tpv(typeP.bits, i), dk = i >= 10 ? tpv(typeP.dec, i) : 0
    const am = clamp(amber[i] ?? 0)
    const dm = 1 - 0.6 * clamp(dim[i] ?? 0)
    const bTxt = BITS(d)
    const bx = bracket && dflt(bracket.o) > 0.001 && (bracket.cols || []).includes(i) ? bracket : null
    let hexEl, bitsEl, decEl, bitsXY, hexC
    if (c.kind === 'row') {
      const cx = c.x + c.w / 2
      hexC = [cx, c.y + 24, 17]
      hexEl = hk > 0.001 && <text x={cx} y={c.y + 32} fontSize="24" fontWeight="800" fontFamily={MONO} fill={PRI} textAnchor="middle" opacity={hk}>{d}</text>
      bitsXY = [cx - mw(bTxt, 19) / 2, c.y + 64, 19]
      decEl = dk > 0.001 && <text x={cx} y={c.y + 92} fontSize="19" fontWeight="700" fill={SEC} textAnchor="middle" opacity={dk}>{parseInt(d, 16)}</text>
    } else if (c.kind === 'grid') {
      const line1 = i >= 10 ? `${d} · ${parseInt(d, 16)}` : d
      const shown1 = i >= 10 ? (dk > 0.5 ? line1 : d) : d
      hexC = [c.x + c.w / 2, c.y + 21, 17]
      hexEl = hk > 0.001 && <text x={c.x + c.w / 2} y={c.y + 29} fontSize="24" fontWeight="800" fontFamily={MONO} fill={PRI} textAnchor="middle" opacity={hk}>{shown1}</text>
      bitsXY = [c.x + c.w / 2 - mw(bTxt, 19) / 2, c.y + 57, 19]
      decEl = null
    } else {
      hexC = [c.x + c.w / 2, c.y + 17, 15]
      hexEl = hk > 0.001 && <text x={c.x + c.w / 2} y={c.y + 24} fontSize="22" fontWeight="800" fontFamily={MONO} fill={PRI} textAnchor="middle" opacity={hk}>{d}</text>
      bitsXY = [c.x + c.w / 2 - mw(bTxt, 19) / 2, c.y + 48, 19]
      decEl = null
    }
    const [bx0, by, bs] = bitsXY
    const shownBits = bTxt.slice(0, Math.round(4 * bk))
    bitsEl = bk > 0.001 && <text x={bx0} y={by} fontSize={bs} fontWeight="700" fontFamily={MONO} fill={PRI} textAnchor="start" xmlSpace="preserve">{shownBits}</text>
    // a text that changes between layouts fades through the fold's middle
    const swapO = c.f != null ? Math.abs(1 - 2 * clamp(c.f)) : 1
    els.push(
      <g key={i} opacity={fo * dm}>
        {(hi[i] ?? 0) > 0.001 && <rect x={c.x - 4} y={c.y - 4} width={c.w + 8} height={c.h + 8} rx="10" fill={WARN} opacity={0.32 * clamp(hi[i])} />}
        <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="8" fill="var(--surface)" stroke={am > 0.001 ? WARN : SEC} strokeWidth={am > 0.001 ? 3 : 1.8} />
        {bx && <rect x={bx0 + bx.bits[0] * bs * 0.6 - 2} y={by - bs * 0.82} width={(bx.bits[1] - bx.bits[0] + 1) * bs * 0.6 + 4} height={bs * 1.05} rx="4" fill={WARN} opacity={0.45 * dflt(bx.o)} />}
        {bx && dflt(bx.box, 0) > 0.001 && <rect x={bx0 + bx.bits[0] * bs * 0.6 - 4} y={by - bs * 0.82 - 2} width={(bx.bits[1] - bx.bits[0] + 1) * bs * 0.6 + 8} height={bs * 1.05 + 4} rx="5" fill="none" stroke={WARN} strokeWidth="2.6" opacity={clamp(bx.box)} />}
        {(ring[i] ?? 0) > 0.001 && hexC && <circle cx={hexC[0]} cy={hexC[1]} r={hexC[2]} fill="none" stroke={WARN} strokeWidth="2.8" opacity={clamp(ring[i])} />}
        <g opacity={swapO}>{hexEl}{bitsEl}{decEl}</g>
      </g>,
    )
  })
  if (bracket && dflt(bracket.o) > 0.001 && bracket.text && (bracket.cols || []).length) {
    const cs = bracket.cols.map(i => cells[i])
    const x0 = Math.min(...cs.map(c => c.x)), x1 = Math.max(...cs.map(c => c.x + c.w)), y0 = Math.min(...cs.map(c => c.y))
    els.push(<Lt key="br" x={(x0 + x1) / 2} y={y0 - 10} s={19} w={800} o={dflt(bracket.o)}>{bracket.text}</Lt>)
  }
  return <g opacity={o} data-obj="hex table">{els}</g>
}
function dflt(v, d = 1) { return v == null ? d : v }

// ====================================================================================================================
// 11 · ipv6-why — 32 cells → 2³², the timeline, NAT, 128 cells → 2¹²⁸, the regroup into eight groups of 16
// ====================================================================================================================
// cell rects: the 32-cell row (b0–b2), the 128-cell block (b3–b4), and the groups (eight tiles of 8 × 2 cells, laid out
// as HexTiles lays out eight group tiles, so hex's set starts exactly where this scene ends)
const GROUP_Y = { d: 220, p: 220 }
function groupTiles(P) {
  const L = hexLayout(P, { n: 8, groups: Array(8).fill('0000'), y: P ? GROUP_Y.p : GROUP_Y.d })
  return L.rects
}
function cell32(P, i) {
  if (P) return { x: 62 + (i % 16) * 26, y: 150 + Math.floor(i / 16) * 38, w: 24, h: 30 }
  return { x: 128 + i * 22, y: 150, w: 20, h: 30 }
}
function cell128(P, i) {
  if (P) return { x: 62 + (i % 16) * 26, y: 150 + Math.floor(i / 16) * 25, w: 24, h: 22 }
  return { x: 128 + (i % 32) * 22, y: 150 + Math.floor(i / 32) * 36, w: 20, h: 30 }
}
function cellGroup(P, i, tiles) {
  const r = tiles[Math.floor(i / 16)], j = i % 16
  const cw = (r.w - 10) / 8, ch = (r.h - 8) / 2
  return { x: r.x + 5 + (j % 8) * cw + 1, y: r.y + 4 + Math.floor(j / 8) * ch + 1, w: cw - 2, h: ch - 2 }
}
// the thin strip at the top (hex b0): one row of eight bars over the tiles' x (phones: one row across x 41–499)
function stripBar(P, g, tiles) {
  if (P) { const w = (458 - 7 * 8) / 8; return { x: 41 + g * (w + 8), y: 92, w, h: 8 } }
  const r = tiles[g]
  return { x: r.x, y: 92, w: r.w, h: 8 }
}
function cellStrip(P, i, tiles) {
  const b = stripBar(P, Math.floor(i / 16), tiles), j = i % 16
  const cw = b.w / 8
  return { x: b.x + (j % 8) * cw + 0.5, y: b.y + Math.floor(j / 8) * 4, w: cw - 1, h: 3.5 }
}
const lerpR = (a, b, k) => ({ x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), w: mix(a.w, b.w, k), h: mix(a.h, b.h, k) })
// one cell: filled (0..1 network tint + inner fill)
function Cell({ r, f = 1, o = 1, hi = 0 }) {
  if (o <= 0.001 || r.w < 0.5) return null
  return (
    <g opacity={o}>
      <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="2" fill={f > 0.001 ? NET : 'none'} fillOpacity={f > 0.001 ? f : undefined} stroke={SEC} strokeWidth="1" />
      {f > 0.001 && r.w > 6 && r.h > 6 && <rect x={r.x + 2.5} y={r.y + 2.5} width={r.w - 5} height={r.h - 5} rx="2" fill={PRI} opacity={0.5 * f} />}
      {hi > 0.001 && <rect x={r.x - 3} y={r.y - 3} width={r.w + 6} height={r.h + 6} rx="4" fill={WARN} opacity={0.45 * hi} />}
    </g>
  )
}

function IPv6Why({ A, P }) {
  const R = A.reduced
  const tiles = groupTiles(P)
  // the 32 cells: 35% → 60% (headline) → fill left to right (thirty-two)
  const bright = mix(0.35, 0.6, A.p('headline0', 0.5))
  const fill32 = A.p('thirtytwo0', 0.8, 0, lin) * 32
  // copy down to 128 (b3 hundred), regroup (b4 written)
  const copy = A.p('hundred3', 1.2, 0, lin)
  const regroup = A.p('written4', 1.4, 0, easeInOut)
  const pulse96 = pulse(A.since('ninetysix3'), 1.1)
  const uniq = A.p('unique4', 0.4) * (1 - A.p('written4', 0.4))
  const uniqIdx = P ? 7 * 16 + 14 : 3 * 32 + 26
  const cells = []
  for (let i = 0; i < 128; i++) {
    const isOld = i < 32
    // where this cell is before the copy: the 32 cells keep their place; the new ones start under row 1
    let r
    const r128 = cell128(P, i)
    if (isOld) r = copy > 0.001 ? lerpR(cell32(P, i), r128, easeInOut(copy)) : cell32(P, i)
    else {
      // rows appear one by one during the copy
      const row = P ? Math.floor(i / 16) : Math.floor(i / 32)
      const nRows = P ? 8 : 4
      const k = clamp(copy * nRows - (row - 1) * (nRows / (nRows - 1)) * 0.9)
      if (copy <= 0.001 || k <= 0.001) continue
      const src = cell32(P, i % (P ? 32 : 32))
      r = lerpR(src, r128, easeInOut(k))
    }
    if (regroup > 0.001) {
      const kk = clamp(regroup * 1.25 - (i / 128) * 0.25)
      r = lerpR(r, cellGroup(P, i, tiles), easeInOut(kk))
    }
    const f = isOld ? clamp(fill32 - i) : 1
    const o = isOld ? (copy > 0.001 ? 1 : mix(bright, 1, f)) : 1
    cells.push(<Cell key={i} r={r} f={f} o={o} hi={(!isOld ? pulse96 : 0) + (i === uniqIdx ? uniq : 0)} />)
  }
  // b0 labels
  const pill2011 = A.p('twenty0', 0.4)
  const qO = A.p('why0', 0.3, 0, backOut) * (1 - A.p('doubles0', 0.3))
  const dblO = 1 - A.p('designed1', 0.4)
  const dbl = A.since('doubles0')
  const twoP = A.p('two0', 0.3)
  const fourP = tp(A, 'four0', ' = 4,294,967,296 ≈ 4.3 billion', 0, 40)
  // the number line: b0–b1 centred under the grid; b2 «stretched» it slides up (desktop) / folds to one pill (phone)
  const numOut = A.p('ipv63', 0.4)
  const stretched = A.p('stretched2', 0.6, 0, easeInOut)
  const numStr = `2³²${typ(' = 4,294,967,296 ≈ 4.3 billion', fourP)}`
  // b1 timeline
  const tlO = A.p('designed1', 0.5) * (1 - numOut)
  const tl = P ? { x0: 40, x1: 500, y: 460 } : { x0: 80, x1: 880, y: 400 }
  const p1981 = A.p('designed1', 0.4, 0.2)
  const glow81 = pulse(A.since('eighties1'), 1.2)
  const pile = [['phones1', 0], ['phones1', 0.45], ['phones1', 0.9], ['phones1', 1.35]].map(([k, d]) => A.p(k, 0.35, d, backOut))
  const bil = A.p('billions1', 0.4)
  const fly = A.p('central1', 0.9, 0, easeInOut)
  const centralP = tp(A, 'central1', 'central pool empty', 0.7, 26)
  const regO = A.p('registries1', 0.4)
  // b2 NAT row
  const natO = 1 - numOut
  const privO = A.p('private2', 0.4)
  const cgnO = A.p('carriergrade2', 0.4)
  const trPulse = pulse(A.since('translation2'), 1.0) + pulse(A.since('translation2') - 0.8, 1.0)
  const appO = A.p('applications2', 0.4)
  const sharedK = A.p('shared2', 0.5, 0, easeInOut)
  // b3
  const objO = A.p('mitigating3', 0.4) * (1 - regroup)
  const brO = A.p('four3', 0.4) * (1 - A.p('three4', 0.4))
  // b4
  const n128 = A.p('three4', 0.3) * (1 - A.p('written4', 0.4))
  const n38 = A.p('thirtyeighth4', 0.4)
  const earthO = A.p('earth4', 0.4) * (1 - A.p('written4', 0.4))
  const natNo = A.p('nat4', 0.4) * (1 - A.p('written4', 0.4))

  // geometry per layout
  const G = P
    ? { pill: [478, 244], q: [cell32(P, 0).x + 12, 132], numY: [282, 312, 342], strY: 246, nat1: 296, nat2: 352, objY: [100, 124], tlP81: 110, tlP11: 340, tlReg: [340, 504], pileX: [300, 350, 400, 452], pileY: 432, shared: [380, 296], n128: [270, 404], globe: [270, 446], uniqTag: [506, 488], natTag: [270, 544] }
    : { pill: [832, 200], q: [cell32(P, 0).x + 10, 132], numY: [236], strY: 214, nat: 278, objY: [104], tlP81: 200, tlP11: 560, tlReg: [560, 446], pileX: [620, 690, 760, 820], pileY: 360, shared: [470, 278], n128: [480, 332], globe: [480, 410], uniqTag: [710, 416], natTag: [400, 416] }
  const el = []
  // b0 doubling labels: 2, 4, 8, 16, 32 over the first five cells
  const dblLabels = ['2', '4', '8', '16', '32']
  const dblEls = dblLabels.map((txt, i) => {
    const k = Number.isFinite(dbl) ? (dbl === Infinity ? 1 : clamp((dbl - i * 0.25) / 0.15)) : 0
    if (k <= 0.001 || dblO <= 0.001) return null
    const c = cell32(P, i)
    const ly = i % 2 ? 118 : 140
    return <Txt key={`d${i}`} x={c.x + c.w / 2} y={ly} s={19} w={800} o={k * dblO}>{txt}</Txt>
  })
  // the ×2 hopper
  const hopK = Number.isFinite(dbl) && dbl >= 0 && dbl < 1.4 ? Math.min(4, dbl / 0.25) : -1
  let hopper = null
  if (hopK >= 0 && !R) {
    const i = Math.min(4, Math.floor(hopK)), fr = hopK - Math.floor(hopK)
    const c = cell32(P, i)
    hopper = <Tag x={c.x + c.w / 2} y={92 - 8 * Math.sin(Math.PI * Math.min(1, fr))} text="×2" s={19} o={1 - clamp((dbl - 1.25) / 0.15)} />
  }

  return (
    <g data-obj="ipv6 why">
      <Dock P={P} hi={pulse(A.since('addresses0'), 1.2)} />
      {/* b3 objective tag */}
      {objO > 0.001 && (P
        ? <g opacity={objO}><Txt x={270} y={G.objY[0]} s={20} w={800}>Mitigating address</Txt><Txt x={270} y={G.objY[1]} s={20} w={800}>exhaustion</Txt></g>
        : <Tag x={480} y={G.objY[0]} text="Mitigating address exhaustion" s={20} o={objO} />)}
      {/* the cells */}
      <g opacity={1}>{cells}</g>
      {dblEls}
      {hopper}
      <Txt x={G.q[0]} y={P ? 116 : 108} s={26} w={900} o={qO} fill={WARN}>?</Txt>
      {/* 2011: gone — b0 under the grid; b1 it flies onto the timeline and retypes */}
      {pill2011 > 0.001 && fly < 0.999 && numOut < 0.999 && (() => {
        const x = mix(G.pill[0] - tagW('2011: gone', 19) / 2, P ? G.tlP11 : G.tlP11, easeInOut(fly))
        const y = mix(G.pill[1], tl.y, easeInOut(fly))
        return <Tag x={x} y={y} text="2011: gone" s={19} o={pill2011 * (1 - clamp((fly - 0.7) / 0.3))} />
      })()}
      {/* the number */}
      {twoP > 0.001 && numOut < 0.999 && (P
        ? <g opacity={twoP * (1 - numOut)}>
          {stretched < 0.999 && <g opacity={1 - stretched}>
            <Txt x={270} y={G.numY[0]} s={24} w={900}>2³²</Txt>
            {fourP > 0.001 && <Txt x={270} y={G.numY[1]} s={22} w={800}>{typ('= 4,294,967,296', clamp(fourP * 1.9))}</Txt>}
            {fourP > 0.5 && <Txt x={270} y={G.numY[2]} s={22} w={800}>{typ('≈ 4.3 billion', clamp((fourP - 0.52) / 0.48))}</Txt>}
          </g>}
          {stretched > 0.001 && <g opacity={stretched}>
            <Tag x={200} y={G.strY} text="≈ 4.3 billion" s={20} />
            <Tag x={350} y={G.strY} anchor="start" text="stretched" s={19} warn />
          </g>}
        </g>
        : (() => {
          const s = 24, full = `2³² = 4,294,967,296 ≈ 4.3 billion`
          const W = tw(full, s, 0.55)
          const y = mix(G.numY[0], G.strY, stretched)
          const x0 = 480 - W / 2 - 60 * stretched
          return (
            <g opacity={twoP * (1 - numOut)}>
              <Txt x={x0} y={y} s={s} w={900} anchor="start">{numStr}</Txt>
              <Tag x={x0 + W + 16} y={y - 8} anchor="start" text="stretched" s={19} warn o={A.p('stretched2', 0.4)} />
            </g>
          )
        })())}
      {/* b1 timeline */}
      {tlO > 0.001 && (
        <g opacity={tlO}>
          <line x1={tl.x0} y1={tl.y} x2={tl.x1} y2={tl.y} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
          <Tag x={G.tlP81} y={tl.y} text="1981: IPv4" s={19} o={p1981} glow={glow81} />
          {/* the device pile on the right half */}
          <g opacity={pile[0]} transform={`translate(${G.pileX[0]} ${G.pileY}) scale(0.9)`}><Glyph kind="tablet" c={SEC} /></g>
          <g opacity={pile[1]}><Dev type="pc" x={G.pileX[1]} y={G.pileY} s={0.45} /></g>
          <g opacity={pile[2]}><StoryGlyph kind="camera" x={G.pileX[2]} y={G.pileY} s={0.8} c={SEC} /></g>
          <Sensor x={G.pileX[3] - 6} y={G.pileY} o={pile[3]} />
          <Txt x={P ? 270 : 840} y={P ? G.pileY - 32 : G.pileY - 38} s={20} w={800} o={bil} anchor={P ? 'middle' : 'end'}>billions</Txt>
          {fly > 0.699 && <Tag x={G.tlP11} y={tl.y} text={`2011: ${typ('central pool empty', centralP)}`} fixedW={tagW('2011: central pool empty', 19)} s={19} warn o={clamp((fly - 0.7) / 0.3)} />}
          <Tag x={G.tlReg[0]} y={G.tlReg[1]} text="then: the regional pools" s={19} warn o={regO} />
        </g>
      )}
      {/* b2 the NAT row */}
      {privO > 0.001 && natO > 0.001 && (() => {
        const sk = sharedK
        const row1 = P ? G.nat1 : G.nat, row2 = P ? G.nat2 : G.nat
        const box = P ? { x: 40, y: row1 - 28, w: 156, h: 56 } : { x: 116, y: row1 - 28, w: 170, h: 56 }
        const natXY = P ? [290, row1] : [372, row1]
        const cgnXY = P ? [110, row2] : [562, row2]
        const appXY = P ? [450, row2] : [780, row2]
        const cx = G.shared[0], cy = G.shared[1]
        const nX = mix(natXY[0], cx, sk), cX = mix(cgnXY[0], cx, sk), nY = mix(natXY[1], cy, sk), cY = mix(cgnXY[1], cy, sk)
        const glowA = clamp(trPulse)
        return (
          <g opacity={natO}>
            <g opacity={privO}>
              <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" />
              <Txt x={box.x + box.w / 2} y={box.y + 23} s={19} w={700} mono>10.x</Txt>
              <Txt x={box.x + box.w / 2} y={box.y + 46} s={19} w={700} mono>192.168.x</Txt>
              <g opacity={1 - sk}>
                <Arrow x1={box.x + box.w + 6} y1={row1} x2={natXY[0] - 46} y2={row1} c={glowA > 0.3 ? WARN : SEC} w={2.6} />
                <Appl x={natXY[0]} y={natXY[1]} kind="nat" s={0.85} glow={glowA} />
                <Txt x={P ? natXY[0] + 46 : natXY[0]} y={P ? natXY[1] + 7 : natXY[1] + 50} s={19} w={800} anchor={P ? 'start' : 'middle'}>NAT</Txt>
              </g>
            </g>
            <g opacity={cgnO * (1 - sk)}>
              {P
                ? <Arrow x1={natXY[0] - 10} y1={row1 + 26} x2={cgnXY[0] + 26} y2={row2 - 26} c={glowA > 0.3 ? WARN : SEC} w={2.6} />
                : <Arrow x1={natXY[0] + 40} y1={row1} x2={cgnXY[0] - 46} y2={row2} c={glowA > 0.3 ? WARN : SEC} w={2.6} />}
              <Appl x={cX} y={cY} kind="nat" s={0.85} glow={glowA} />
              <Txt x={P ? cgnXY[0] + 46 : cgnXY[0]} y={P ? cgnXY[1] + 7 : cgnXY[1] + 50} s={19} w={800} anchor={P ? 'start' : 'middle'}>carrier-grade NAT</Txt>
              {(P ? <Arrow x1={cgnXY[0] + 46 + 184} y1={row2} x2={appXY[0] - 28} y2={row2} c={SEC} w={2.6} p={appO} /> : <Arrow x1={cgnXY[0] + 40} y1={row2} x2={appXY[0] - 28} y2={row2} c={SEC} w={2.6} p={appO} />)}
            </g>
            <g opacity={appO * (1 - sk)}>
              <AppGlyph x={appXY[0]} y={appXY[1]} />
              <XBadge x={appXY[0] + 20} y={appXY[1] - 20} s={0.62} tone="neutral" />
            </g>
            {sk > 0.001 && <g opacity={sk}><Tag x={cx} y={cy} text="one shared address" s={20} warn /></g>}
            {sk > 0.001 && sk < 0.999 && <g opacity={1 - sk}><Appl x={nX} y={nY} kind="nat" s={0.85} /></g>}
          </g>
        )
      })()}
      {/* b3 bracket 4 × 32 */}
      {brO > 0.001 && (P
        ? <Txt x={270} y={372} s={20} w={800} o={brO}>4 × 32 = 128 cells</Txt>
        : <g opacity={brO}>
          <path d="M 120 152 L 114 152 L 114 286 L 120 286" fill="none" stroke={PRI} strokeWidth="2.4" />
          <Txt x={106} y={226} s={20} w={800} anchor="end">4 × 32</Txt>
        </g>)}
      {/* b4 */}
      {n128 > 0.001 && <Txt x={G.n128[0]} y={G.n128[1]} s={26} w={900} o={n128}>{`2¹²⁸ ≈ 3.4${n38 > 0.5 ? ' × 10³⁸' : ''}`}</Txt>}
      {earthO > 0.001 && (
        <g opacity={earthO}>
          <g transform={`translate(${G.globe[0]} ${G.globe[1]}) scale(1)`}><Glyph kind="globe" c={SEC} /></g>
          {[[-30, -14], [32, -10], [-24, 18], [28, 20], [0, -30]].map(([dx, dy], i) => <circle key={i} cx={G.globe[0] + dx} cy={G.globe[1] + dy} r="3.5" fill={PRI} />)}
        </g>
      )}
      {uniq > 0.001 && (() => {
        const c = cell128(P, uniqIdx)
        const cx = c.x + c.w / 2
        if (P) return <g opacity={uniq}><line x1={cx} y1={c.y + c.h} x2={cx} y2={G.uniqTag[1] - 17} stroke={SEC} strokeWidth="2" /><Tag x={G.uniqTag[0]} y={G.uniqTag[1]} anchor="end" text="one per device" s={19} /></g>
        return <g opacity={uniq}><line x1={cx} y1={c.y + c.h} x2={cx} y2={G.uniqTag[1] - 17} stroke={SEC} strokeWidth="2" /><Tag x={cx} y={G.uniqTag[1]} text="one per device" s={19} /></g>
      })()}
      {natNo > 0.001 && (
        <g opacity={natNo}>
          <Tag x={G.natTag[0]} y={G.natTag[1]} anchor={P ? 'middle' : 'end'} text="NAT · not needed" s={19} />
          <XBadge x={P ? G.natTag[0] + tagW('NAT · not needed', 19) / 2 + 4 : G.natTag[0] + 4} y={G.natTag[1] - 14} s={0.6} tone="neutral" />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// 12 · hex (hex-digits) — match cut from ipv6-why's eight groups of 16 cells
// ====================================================================================================================
const CLINIC_FULL = ['2001', '0db8', '0010', '0001', '0000', '0000', '0000', '0011']
const TILE_Y = { d: 428, p: 447 }
function HexDigits({ A, P }) {
  const R = A.reduced, t = A.t
  const tiles = groupTiles(P)
  // b0: dim, flicker, shrink to the strip
  const dim = mix(1, 0.35, A.p('hundred0', 0.5))
  const fl = A.since('forever0')
  const flicker = Number.isFinite(fl) && fl >= 0 && fl < 1.0 && !R
  const shrink = A.p('forever0', 0.8, 1.0, easeInOut)
  // b3: the strip becomes eight dashed tiles
  const toTiles = A.p('eight3', 0.9, 0, easeInOut)
  const tilesOn = toTiles >= 0.999
  const ty = P ? TILE_Y.p : TILE_Y.d
  const L8 = hexLayout(P, { n: 8, groups: Array(8).fill(null), y: ty, layout: P ? 'two' : 'auto' })
  const cells = []
  if (toTiles <= 0.001) {
    for (let i = 0; i < 128; i++) {
      const a = cellGroup(P, i, tiles)
      const r = shrink > 0.001 ? lerpR(a, cellStrip(P, i, tiles), clamp(shrink * 1.2 - (i % 16) / 16 * 0.2)) : a
      const f = flicker ? (((i * 7 + Math.floor(t * 12) * 13) % 5) < 2 ? 1 : 0.15) : 1
      cells.push(<Cell key={i} r={r} f={f} o={1} />)
    }
  }
  const morph = toTiles > 0.001 && !tilesOn
    ? Array.from({ length: 8 }, (_, g) => {
      const a = stripBar(P, g, tiles), z = L8.rects[g]
      const r = lerpR(a, z, toTiles)
      return <rect key={`m${g}`} x={r.x} y={r.y} width={r.w} height={r.h} rx={mix(2, 8, toTiles)} fill="var(--surface)" stroke={SEC} strokeWidth="2.2" strokeDasharray={toTiles > 0.5 ? '7 5' : undefined} opacity={mix(0.5, 1, toTiles)} />
    })
    : null
  // title group
  const titleO = A.p('hexadecimal0', 0.4) * (1 - A.p('reads5', 0.4))
  const mixGlow = pulse(A.since('mix0'), 1.2)
  const notNewO = A.p('number0', 0.4) * (1 - A.p('reads5', 0.4)) * (P ? 1 - A.p('four2', 0.3) : 1)
  const cs = A.since('sixteens0')
  const cIdx = cs === Infinity ? 16 : Number.isFinite(cs) && cs >= 0 ? Math.min(16, Math.floor(cs / 0.09)) : -1
  const counterTxt = cIdx < 0 ? '' : cIdx >= 16 ? '10' : HEX16[cIdx]
  const counterO = A.p('sixteens0', 0.2) * (1 - A.p('reads5', 0.4))
  // HexTable
  const frameP = A.p('sixteen1', 0.6, 0, lin)
  const nineP = A.p('nine1', 0.6, 0, lin), letP = A.p('letters1', 0.5, 0, lin)
  const hexT = HEX16.map((_, i) => (i < 10 ? clamp(nineP * 10.5 - i) : clamp(letP * 6.5 - (i - 10))))
  const decT = HEX16.map((_, i) => (i < 10 ? 0 : A.p(['ten1', 'eleven1', 'twelve1', 'thirteen1', 'fourteen1', 'fifteen1'][i - 10], 0.3)))
  const bitsT = A.p('stands2', 1.0, 0, lin)
  const hi = HEX16.map(() => 0)
  hi[0] = win(A, 'zero2', 'one2', 0.3, 0.3)
  hi[1] = win(A, 'one2', 'f2', 0.3, 0.3)
  hi[15] = win(A, 'f2', 'convert3', 0.3, 0.3)
  hi[13] = pulse(A.since('digit3'), 1.3)
  hi[2] = A.p('two6', 0.3)
  hi[3] = A.p('three6', 0.3)
  const fold = P ? A.p('eight3', 0.8, 0, lin) : 0
  const bracket = { cols: [2, 3], bits: [0, 2], text: A.on('bits6') ? 'global = first 3 bits 001' : 'both start 001', o: A.p('both6', 0.4), box: A.p('bits6', 0.4) }
  const ring = HEX16.map((_, i) => (i === 2 || i === 3 ? A.p('only6', 0.3, i === 3 ? 0.4 : 0) : 0))
  // b2 nibble
  const nibO = A.p('four2', 0.4) * (P ? 1 - A.p('convert3', 0.4) : 1 - A.p('reads5', 0.4))
  const nibP = A.p('sixteen2', 1.2, 0, lin)
  const nibV = A.on('sixteen2') ? Math.min(15, Math.floor(nibP * 15.999)) : -1
  const nib = P ? { x: 190, y: 196 } : { x: 640, y: 120 }
  // b3 binary flash
  const bin = P ? '0010000000000001 0000110110111000 …' : '0010000000000001 0000110110111000 0000000000010000 …'
  const binS = 19
  const binX = (P ? 270 : 480) - mw(bin, binS) / 2, binY = P ? 604 : 374
  const binO = A.p('convert3', 0.3) * (1 - A.p('convert3', 0.4, 1.7))
  const binStrike = A.p('convert3', 0.4, 0.6, lin)
  const notAllO = A.p('convert3', 0.4, 1.8) * (1 - A.p('eight3', 0.3))
  // b3 / b4 tiles
  const typeKeys = [['two4', 0], ['d4', 0], ['g3', 0], ['then4', 0], ['three4', 0], ['three4', 0.3], ['three4', 0.6], ['end4', 0]]
  const groups = CLINIC_FULL.map((g, i) => {
    const [k, d] = typeKeys[i]
    const p = A.p(k, 0.4, d, lin)
    return p > 0.001 ? typ(g, Math.max(0.25, p)) : null
  })
  const sweep = A.on('scary4') ? A.p('scary4', 0.7, 0, lin) : 0
  const tilesO = 1 - 0.5 * win(A, 'reads5', 'first6', 0.4, 0.4)
  const bits16 = A.p('sixteen3', 0.4) * (1 - (P ? A.p('reads5', 0.3) : 0))
  const t128 = A.p('hundred3', 0.4) * (1 - (P ? A.p('reads5', 0.3) : 0))
  const tile1Hi = pulse(A.since('sixteen3'), 1.2)
  const first2 = A.p('first6', 0.4)
  // b5 worked line
  const wk = 1 - A.p('first6', 0.4)
  const w1 = tp(A, 's16', '16 × first + second', 0, 26), w2 = A.p('one5', 0.3), w3 = tp(A, 'seventeen5', ' = 16 + 1 = 17', 0, 24), w4 = A.p('eleven5', 0.3)
  // b6 global tag
  const gO = A.p('global6', 0.4)
  const gText = `global${A.on('always6') ? ' = 2' : ''}${A.on('three6b') ? ' or 3' : ''}`
  const subO = A.p('public6', 0.4)
  return (
    <g data-obj="hex">
      <Dock P={P} />
      {/* the 128 cells (set), then the strip */}
      <g opacity={toTiles > 0.001 ? 0 : dim * (shrink > 0.5 ? mix(1, 0.6, shrink) : 1)}>{cells}</g>
      {morph}
      {/* title group */}
      {titleO > 0.001 && (
        <g opacity={titleO}>
          {mixGlow > 0.001 && <rect x={(P ? 270 : 480) - 136} y={160 - 30} width={272} height={42} rx="12" fill={WARN} opacity={0.35 * mixGlow} />}
          <Txt x={P ? 270 : 480} y={160 + 2} s={P ? 26 : 28} w={900} fill={mixGlow > 0.3 ? WARN : PRI}>hexadecimal (hex)</Txt>
        </g>
      )}
      {counterO > 0.001 && counterTxt && (
        <g opacity={counterO}>
          <rect x={(P ? 116 : 292) - 25} y={128} width={50} height={44} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
          <text x={P ? 116 : 292} y={158} fontSize="24" fontWeight="800" fontFamily={MONO} fill={PRI} textAnchor="middle">{counterTxt}</text>
          <Txt x={P ? 116 : 292} y={196} s={19} w={600} fill={SEC} o={A.p('sixteens0', 0.3, 1.5)}>… e, f, 10</Txt>
        </g>
      )}
      <Tag x={P ? 270 : 480} y={P ? 206 : 200} text="not new" s={19} o={notNewO} />
      {/* b2 nibble */}
      {nibO > 0.001 && (
        <g opacity={nibO}>
          {[0, 1, 2, 3].map(k => {
            const bit = nibV < 0 ? '' : ((nibV >> (3 - k)) & 1).toString()
            return (
              <g key={k}>
                <rect x={nib.x + k * 40 + 2} y={nib.y} width={36} height={40} rx="5" fill={bit === '1' ? NET : 'var(--surface)'} stroke={SEC} strokeWidth="1.8" />
                {bit && <text x={nib.x + k * 40 + 20} y={nib.y + 28} fontSize="22" fontWeight="800" fontFamily={MONO} fill={PRI} textAnchor="middle">{bit}</text>}
              </g>
            )
          })}
        </g>
      )}
      <HexTable P={P} layout={P ? 'grid' : 'row'} frameP={frameP} typeP={{ hex: hexT, bits: bitsT, dec: decT }} hi={hi} fold={fold} bracket={bracket} ring={ring} />
      {/* b3 binary, crossed out */}
      {binO > 0.001 && <g opacity={binO}><Mono x={binX} y={binY} text={bin} s={binS} fill={SEC} />{strikeLine(binX, binY, bin, binS, binStrike)}</g>}
      {notAllO > 0.001 && <g opacity={notAllO}><Tag x={P ? 270 : 480} y={binY - 7} text="not all at once" s={19} /><XBadge x={(P ? 270 : 480) + tagW('not all at once', 19) / 2 + 6} y={binY - 20} s={0.55} tone="neutral" /></g>}
      {/* the tiles */}
      {tilesOn && (
        <HexTiles P={P} y={ty} layout={P ? 'two' : 'auto'} groups={groups} colonO={A.p('colons3', 0.4)} sweep={sweep} o={tilesO}
          hi={[tile1Hi]}
          brackets={P ? [] : [{ from: 0, to: 0, text: '16 bits', side: 'below', o: bits16 }]}
          digitMarks={[{ tile: 0, from: 0, kind: 'glow', o: first2 }]} />
      )}
      {P && <Txt x={270} y={576} s={20} w={800} o={bits16}>each group = 16 bits</Txt>}
      <Txt x={P ? 270 : 480} y={P ? 604 : 500} s={22} w={900} o={t128}>8 × 16 = 128</Txt>
      {/* b5 worked line */}
      {w1 > 0.001 && wk > 0.001 && (P
        ? <g opacity={wk}>
          <Txt x={270} y={572} s={20} w={800}>{typ('16 × first + second', w1)}</Txt>
          {w2 > 0.001 && <Txt x={270} y={600} s={20} w={800} o={w2}>{`hex 11${typ(' = 16 + 1 = 17', w3)}`}</Txt>}
          {w4 > 0.001 && <g opacity={w4}><Txt x={256} y={628} s={20} w={800}>not eleven</Txt><XBadge x={334} y={621} s={0.55} tone="neutral" /></g>}
        </g>
        : (() => {
          const full = '16 × first + second  ·  hex 11 = 16 + 1 = 17  ·  not eleven'
          const W = textW(full, 22), x0 = 480 - W / 2 - 14
          const shown = typ('16 × first + second', w1) + (w2 > 0.5 ? '  ·  hex 11' : '') + (w2 > 0.5 ? typ(' = 16 + 1 = 17', w3) : '') + (w4 > 0.5 ? '  ·  not eleven' : '')
          return <g opacity={wk}><Txt x={x0} y={376} s={22} w={800} anchor="start">{shown}</Txt><XBadge x={x0 + W + 22} y={369} s={0.55} o={w4} tone="neutral" /></g>
        })())}
      {/* b6 global */}
      {gO > 0.001 && (P
        ? <Tag x={41} y={398} anchor="start" text={gText} fixedW={tagW('global = 2 or 3', 19)} s={19} o={gO} />
        : <Tag x={63} y={374} anchor="start" text={gText} fixedW={tagW('global = 2 or 3', 20)} s={20} o={gO} />)}
      {subO > 0.001 && (P
        ? <Txt x={270} y={576} s={19} w={600} fill={SEC} o={subO}>the public ones · coming up</Txt>
        : <Txt x={63 + tagW('global = 2 or 3', 20) + 14} y={381} s={19} w={600} fill={SEC} anchor="start" o={subO}>the public ones · coming up</Txt>)}
    </g>
  )
}

// ---------- shared by shorten / expand ----------
// HexTiles on phones re-lay from two rows to one when the short form fits (≤ 22 characters): instead of a jump, the scene
// cross-fades the two-row and one-row drawings over 0.4 s (oneK 0 → 1). Desktop: one drawing.
function Tiles({ P, oneK = 0, o = 1, ...props }) {
  if (!P) return <HexTiles P={P} o={o} {...props} />
  const k = clamp(oneK)
  return (
    <g>
      {k < 0.999 && <HexTiles P={P} {...props} layout="two" o={o * (1 - k)} />}
      {k > 0.001 && <HexTiles P={P} {...props} layout="auto" o={o * k} />}
    </g>
  )
}
// a mono line with a glow on [from, to) characters
function MonoLine({ x, y, text, s, p = 1, o = 1, anchor = 'middle', glow = [], amber = [], fill = PRI }) {
  if (o <= 0.001) return null
  const W = mw(text, s), x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const cw = s * 0.6
  return (
    <g opacity={o}>
      {glow.map(([a, b, k], i) => (k > 0.001 ? <rect key={i} x={x0 + a * cw - 3} y={y - s * 0.85} width={(b - a) * cw + 6} height={s * 1.15} rx="5" fill={WARN} opacity={0.4 * clamp(k)} /> : null))}
      <text x={x0} y={y} fontSize={s} fontWeight="700" fontFamily={MONO} fill={fill} textAnchor="start" xmlSpace="preserve">
        {amber.length ? (() => {
          const shown = typ(text, p), out = []
          let at = 0
          amber.forEach(([a, b], i) => { if (a > at) out.push(<tspan key={`n${i}`}>{shown.slice(at, a)}</tspan>); out.push(<tspan key={`a${i}`} fill={WARN}>{shown.slice(a, b)}</tspan>); at = b })
          out.push(<tspan key="z">{shown.slice(at)}</tspan>)
          return out
        })() : typ(text, p)}
      </text>
    </g>
  )
}
const monoX0 = (x, text, s, anchor = 'middle') => (anchor === 'start' ? x : anchor === 'end' ? x - mw(text, s) : x - mw(text, s) / 2)

// ====================================================================================================================
// 13 · shorten (hex-shorten)
// ====================================================================================================================
function HexShorten({ A, P }) {
  const ty = P ? 177 : 188
  const ruleY = P ? 334 : 280, barsY = P ? 500 : 338, resY = P ? 422 : 412, res2Y = P ? 494 : 452
  // which address the tiles show: b0–b3 the clinic's; b4–b5 the equal-runs one; b6 the exam item
  const ex2 = A.on('example4'), ex3 = A.on('together6')
  const swap2 = A.p('example4', 0.4), swap3 = A.p('together6', 0.4)
  const lin3 = (k, d = 0, dur = 1.0) => A.p(k, dur, d, lin)
  // ---- address 1: the clinic's
  const s1 = { 1: lin3('d0'), 2: lin3('t3'), 3: lin3('just0'), 4: lin3('single0'), 5: lin3('single0', 0.3), 6: lin3('single0', 0.6), 7: lin3('just0', 0.6) }
  const run1 = { from: 4, to: 6, p: A.p('collapse2', 0.7, 0, easeInOut) }
  const dim1 = A.p('leading0', 0.5)
  const one1 = A.p('collapse2', 0.4, 0.75)
  const trapHi = win(A, 'trap1', 'rule2', 0.3, 0.4)
  const flash00 = pulse(A.since('leading1'), 0.9)
  const valMark = win(A, 'value1', 'rule2', 0.3, 0.4)
  const br3 = win(A, 'three2', 'collapse2', 0.3, 0.3)
  const badgeGlow = pulse(A.since('dc'), 1.0) + pulse(A.since('run5'), 1.0)
  // ---- address 2: equal runs
  const A2 = ['2001', '0db8', '0000', '0000', '0001', '0000', '0000', '0001']
  const typ2 = [A.p('example4', 0.4, 0.8), A.p('example4', 0.4, 1.6), A.p('groups4', 0.4, -0.4), A.p('groups4', 0.4, -0.2), A.p('then', 0.4), A.p('more4', 0.4, -0.2), A.p('more4', 0.4), A.p('more4', 0.4, 1.0)]
  const s2 = { 1: lin3('first4', 0.3), 4: lin3('first4', 0.3), 7: lin3('first4', 0.3), 5: lin3('second4'), 6: lin3('second4') }
  const run2 = { from: 2, to: 3, p: A.p('first4', 0.7, 0, easeInOut) }
  const bothP = pulse(A.since('both4'), 1.0)
  const one2 = A.p('second4', 0.4, 1.0)
  const stays = A.p('single5', 0.4)
  // ---- address 3: the exam item (five zero groups, as the address on screen has; see the report)
  const A3 = ['2001', '0db8', '0000', '0000', '0000', '0000', '0000', '0010']
  const typ3 = [A.p('two6', 0.4), A.p('two6', 0.4, 0.9), A.p('five6', 0.5), A.p('five6', 0.5, 0.1), A.p('five6', 0.5, 0.2), A.p('five6', 0.5, 0.3), A.p('five6', 0.5, 0.4), A.p('last', 0.4)]
  const s3 = { 1: lin3('drop6', 0, 0.5), 2: lin3('drop6', 0, 0.5), 3: lin3('drop6', 0, 0.5), 4: lin3('drop6', 0, 0.5), 5: lin3('drop6', 0, 0.5), 6: lin3('drop6', 0, 0.5), 7: lin3('drop6', 0, 0.5) }
  const run3 = { from: 2, to: 6, p: A.p('collapse6', 0.7, 0, easeInOut) }
  const one3 = A.p('drop6', 0.4, 0.5)
  const belongs = A.p('belongs6', 0.3)
  const t1 = (
    <Tiles P={P} y={ty} groups={CLINIC_FULL} dimZeros={CLINIC_FULL.map(() => dim1)} strike={s1} run={run1} oneK={one1}
      amber={[0, 0, trapHi]} hi={[0, 0, trapHi * 0.6 + flash00]}
      brackets={[{ from: 4, to: 6, text: '3 zero groups in a row', side: P ? 'below' : 'above', o: br3 }]}
      digitMarks={[{ tile: 2, from: 1, kind: 'underline', text: 'part of the value', o: valMark }]}
      o={1 - swap2} />
  )
  const t2 = ex2 && (
    <Tiles P={P} y={ty} groups={A2.map((g, i) => (typ2[i] > 0.001 ? g : null))} tileO={A2.map((_, i) => 0.35 + 0.65 * typ2[i])} dimZeros={A2.map(() => 1)} strike={s2} run={run2} oneK={one2}
      brackets={[
        { from: 2, to: 3, text: 'run 1', side: 'above', o: A.p('groups4', 0.3) * (1 - run2.p) },
        { from: 5, to: 6, text: 'run 2', side: P ? 'below' : 'above', o: A.p('more4', 0.3) * (1 - A.p('second4', 0.3)) },
        { from: 5, to: 5, text: 'stays 0', side: 'above', o: stays },
      ]}
      hi={[0, 0, bothP, bothP, 0, bothP + pulse(A.since('single5'), 1.0), bothP, 0]}
      o={swap2 * (1 - swap3)} />
  )
  const t3 = ex3 && (
    <Tiles P={P} y={ty} groups={A3.map((g, i) => (typ3[i] > 0.001 ? g : null))} tileO={A3.map((_, i) => 0.35 + 0.65 * typ3[i])} dimZeros={A3.map(() => A.p('drop6', 0.3))} strike={s3} run={run3} oneK={one3}
      digitMarks={[{ tile: 7, from: 1, kind: 'glow', o: belongs }]}
      o={swap3} />
  )
  const tiles = <g>{t1}{t2}{t3}</g>
  // the "::" badge position (for the "once" stamp)
  const L1x = hexLayout(P, { n: 8, groups: CLINIC_FULL, strike: { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1 }, run: { from: 4, to: 6, p: 1 }, y: ty, layout: 'auto' })
  const onceO = A.p('once3', 0.3, 0, backOut) * (1 - swap2)
  // ---- the rule lane (one thing at a time)
  const rx = P ? 270 : 480
  const lane = []
  const item = (inK, outK, el, dIn = 0) => { const k = A.p(inK, 0.3, dIn) * (outK ? 1 - A.p(outK, 0.3) : 1); if (k > 0.001) lane.push(<g key={lane.length} opacity={k}>{el}</g>) }
  item('rules0', 'never1', <Tag x={rx} y={ruleY} text="Rule 1 · drop leading zeros" s={P ? 19 : 20} />)
  // the trap ghosts: desktop side by side, phone one at a time
  const ghost = (x, txt, keyO) => (
    <g opacity={keyO}>
      <Tag x={x} y={ruleY} text={txt} mono s={22} dash />
      <XBadge x={x + tagW(txt, 22, true) / 2 + 4} y={ruleY - 16} s={0.55} tone="neutral" />
    </g>
  )
  if (P) {
    item('never1', 't001', ghost(rx, '1', 1))
    item('t001', 'hundred1', ghost(rx, '001', 1))
  } else {
    item('never1', 'hundred1', ghost(rx - 70, '1', 1))
    item('t001', 'hundred1', ghost(rx + 70, '001', 1))
  }
  item('hundred1', 'rule2', <Tag x={rx} y={ruleY} text="like 110 ≠ 11" s={19} />)
  {
    const txt = 'Rule 2 · one run of zero groups → ::'
    const s = P ? 19 : 20
    const W = tagW(txt, s), x0 = rx - W / 2 + 14 + textW('Rule 2 · one ', s) * 0.86
    item('rule2', 'double2', <g><Glow x0={x0 - 4} y0={ruleY - 14} w={textW('run', s) * 0.9 + 8} h={28} k={pulse(A.since('run2'), 1.2)} /><Tag x={rx} y={ruleY} text={txt} s={s} /></g>)
  }
  // the "::" glyph is the same object that slides up into the run's gap on «collapse» (and hands over to the row's badge)
  const glyK = A.p('double2', 0.3) * (1 - A.p('collapse2', 0.25, 0.6))
  const glyMove = A.p('collapse2', 0.7, 0, easeInOut)
  const bx = L1x.badge ? L1x.badge.x + L1x.badge.w / 2 : rx
  const glyX = mix(rx, bx, glyMove), glyY = mix(ruleY, ty, glyMove)
  const glyph = glyK > 0.001 && <g opacity={glyK}><rect x={glyX - 44} y={glyY - 22} width={88} height={44} rx="12" fill={tint(WARN, 18)} stroke={WARN} strokeWidth="2.4" /><text x={glyX} y={glyY + 11} fontSize="30" fontWeight="800" fontFamily={MONO} fill={PRI} textAnchor="middle">::</text></g>
  {
    const g = '2001:db8::1::5'
    const gx = P ? rx : rx - 120
    item('two3', 'example4', <g>
      <Tag x={gx} y={ruleY} text={g} mono s={22} dash />
      <XBadge x={gx + tagW(g, 22, true) / 2 + 4} y={ruleY - 16} s={0.55} tone="neutral" />
      <Tag x={P ? rx : gx + tagW(g, 22, true) / 2 + 30} y={P ? ruleY + 42 : ruleY} anchor={P ? 'middle' : 'start'} text="how many zeros each?" s={19} o={A.p('hides3', 0.3)} />
    </g>)
  }
  item('convention5', 'together6', <g>
    <Tag x={P ? rx : rx - 150} y={ruleY} text="a single 0 group stays 0" s={19} />
    <g opacity={A.p('single5', 0.3)}>
      <Tag x={P ? rx : rx + 140} y={P ? ruleY + 42 : ruleY} anchor={P ? 'middle' : 'start'} text=":: for one group" mono s={20} dash />
      <XBadge x={(P ? rx + tagW(':: for one group', 20, true) / 2 : rx + 140 + tagW(':: for one group', 20, true)) + 4} y={(P ? ruleY + 42 : ruleY) - 16} s={0.55} tone="neutral" />
    </g>
  </g>)
  item('not6', null, <g>
    <Tag x={rx} y={ruleY} text="2001:db8::1" mono s={22} dash />
    <XBadge x={rx + tagW('2001:db8::1', 22, true) / 2 + 4} y={ruleY - 16} s={0.55} tone="neutral" />
  </g>)
  // ---- the bars lane (b3)
  const barsO = A.p('runs3', 0.3) * (1 - A.p('example4', 0.3))
  const eq = A.p('same3', 0.5, 0, easeInOut)
  const bw = P ? 50 : 60
  const barA = { x: P ? 60 : 300, w: mix(3 * bw, 2 * bw, eq) }, barB = { x: P ? 300 : 540, w: 2 * bw }
  const barHiA = win(A, 'longer3', 'same3', 0.3, 0.3) + A.p('first3', 0.3)
  const bars = barsO > 0.001 && (
    <g opacity={barsO}>
      {[[barA, eq > 0.5 ? '2 groups' : '3 groups', barHiA], [barB, '2 groups', 0]].map(([r, lab, h], i) => (
        <g key={i}>
          <Glow x0={r.x - 5} y0={barsY - 23} w={r.w + 10} h={46} k={h} />
          <rect x={r.x} y={barsY - 18} width={r.w} height={36} rx="6" fill={NET} stroke={PRI} strokeWidth="2" />
          <Txt x={r.x + r.w / 2} y={barsY + 7} s={19} w={800}>{lab}</Txt>
        </g>
      ))}
      <Txt x={(barA.x + barA.w + barB.x) / 2} y={barsY + 9} s={26} w={900} o={eq}>=</Txt>
    </g>
  )
  // ---- the result lane
  const rs = P ? 26 : 30
  const res1 = '2001:db8:10:1::11'
  const r1P = tp(A, 'res', res1, 0, 8)
  const r1O = 1 - A.p('example4', 0.3)
  const r1Glow = A.p('done', 0.3)
  const dcGlow = pulse(A.since('dc'), 1.0)
  const res2 = '2001:db8::1:0:0:1', res2b = '2001:db8:0:0:1::1'
  const r2P = tp(A, 'second4', res2, 0.5, 14)
  const r2O = 1 - A.p('together6', 0.3)
  const r2bP = tp(A, 'written5', res2b, 0, 14)
  const res3 = '2001:db8::10'
  const r3P = tp(A, 'res6', res3, 0, 6)
  return (
    <g data-obj="shorten">
      <Dock P={P} o={1 - 0.75 * A.p('together6', 0.5)} />
      {tiles}
      {glyph}
      <Tag x={(L1x.badge?.x ?? 480) + (L1x.badge?.w ?? 64) / 2} y={(P ? 150 : 160) - 24} text="once" s={19} warn o={onceO} />
      {badgeGlow > 0.001 && !ex2 && L1x.badge && <rect x={L1x.badge.x - 2} y={(P ? 150 : 160) - 2} width={L1x.badge.w + 4} height={(P ? 54 : 56) + 4} rx="12" fill={WARN} opacity={0.35 * clamp(badgeGlow)} />}
      {lane}
      {bars}
      {r1P > 0.001 && <MonoLine x={rx} y={resY} text={res1} s={rs} p={r1P} o={r1O} glow={[[13, 15, dcGlow], [0, 17, r1Glow * 0.6]]} />}
      {r2P > 0.001 && (
        <g opacity={r2O}>
          <MonoLine x={rx} y={resY} text={res2} s={rs} p={r2P} glow={[[0, 17, A.p('shortest5', 0.3) * 0.7]]} />
          <Tag x={P ? rx : monoX0(rx, res2, rs) + mw(res2, rs) + 16} y={P ? resY + 32 : resY - 9} anchor={P ? 'middle' : 'start'} text="shortest" s={19} c={OK} o={A.p('shortest5', 0.3)} />
          {r2bP > 0.001 && <MonoLine x={rx} y={res2Y} text={res2b} s={rs} p={r2bP} />}
          <Tag x={P ? rx : monoX0(rx, res2b, rs) + mw(res2b, rs) + 16} y={P ? res2Y + 32 : res2Y - 9} anchor={P ? 'middle' : 'start'} text="valid ✓" s={19} o={A.p('valid5', 0.3)} />
        </g>
      )}
      {r3P > 0.001 && <MonoLine x={rx} y={resY} text={res3} s={rs} p={r3P} glow={[[11, 12, belongs]]} />}
    </g>
  )
}

// ====================================================================================================================
// 14 · expand (hex-expand)
// ====================================================================================================================
const SHORT_E = '2001:db8::a:0:5'
const FULL_E = ['2001', '0db8', '0000', '0000', '0000', '000a', '0000', '0005']
function HexExpand({ A, P }) {
  const R = A.reduced
  const ty = P ? 327 : 278
  const sy = P ? 170 : 150, ss = P ? 26 : 30, sx = P ? 270 : 480
  const gone = A.p('counting4', 0.4)
  // b0 short form typed as spoken
  const parts = [['2001:', 'short0', 0], ['db8', 'd0', 0], ['::', 'double0', 0], ['a:0:5', 'five0', 0]]
  let shown = ''
  parts.forEach(([txt, k]) => { const p = A.p(k, 0.35, 0, lin); shown += typ(txt, p) })
  const x0 = monoX0(sx, SHORT_E, ss), cw = ss * 0.6
  const qGlow = A.p('guess0', 0.3)
  const qTxt = A.on('three1') ? '3' : '?'
  const groupsAt = [[0, 4], [5, 8], [10, 11], [12, 13], [14, 15]]
  const dotKeys = ['two1', 'd1', 'a1', 'c4', 'five1']
  const dotsO = A.p('count0', 0.4)
  // b1 lines
  const l1 = A.p('fivew', 0.3), l2 = A.p('has8', 0.3), l3 = A.p('minus1', 0.3)
  // tiles
  const bright = mix(0.35, 1, A.p('expanding0', 0.5))
  const fly = A.p('put2', 0.8, 0, easeInOut)
  const typeK = [['two2', 0], ['d2', 0], ['three2', 0], ['three2', 0.2], ['three2', 0.4], ['ga', 0], ['g7', 0], ['five2', 0]]
  const groups = FULL_E.map((g, i) => { const p = A.p(typeK[i][0], 0.4, typeK[i][1], lin); return p > 0.001 ? typ(g, Math.max(0.25, p)) : null })
  const hid = A.p('put2', 0.4) * (1 - A.p('two2', 0.3))
  const L = hexLayout(P, { n: 8, groups: FULL_E, y: ty, layout: P ? 'two' : 'auto' })
  const sixth = A.p('a3', 0.3)
  const hiddenBr = A.p('after3', 0.3)
  // flying texts from the short form into tiles 1 and 2
  const flyEl = fly > 0.001 && fly < 0.999 && [[0, 4, 0], [5, 8, 1]].map(([a, z, ti]) => {
    const fx = x0 + ((a + z) / 2) * cw, fy = sy - ss * 0.35
    const r = L.rects[ti], tx = r.x + r.w / 2, tyy = r.y + r.h / 2
    return <text key={ti} x={mix(fx, tx, fly)} y={mix(fy, tyy, fly) + ss * 0.35} fontSize={ss} fontWeight="700" fontFamily={MONO} fill={PRI} textAnchor="middle" opacity={0.8}>{SHORT_E.slice(a, z)}</text>
  })
  // b3 ghosts
  const gh = [
    { txt: '2001:0db8:0000:000a:0000:0000:0000:0005', a: [15, 19], lab: 'A in group 4' },
    { txt: '2001:0db8:0000:0000:000a:0000:0000:0005', a: [20, 24], lab: 'A in group 5' },
  ]
  const ghO = A.p('wrong3', 0.3)
  // b4–b5 check list
  const rows = [
    { a: '2001:db8::1::5', k: 'counting4', kd: 0.3, v: '✕', vk: 'invalid4', v2: '✕ two ::', v2k: 'hides4' },
    { a: '2001:db8:12345::1', k: 'five4', v: '✕ 5 digits', vk: 'four4' },
    { a: 'fe80::g1', k: 'g5', v: '✕ not hex', vk: 'f5' },
    { a: '1:2:3:4:5:6:7:8:9', k: 'nine5', v: '✕ 9 groups', vk: 'eight5' },
    { a: '::1', k: 'loopback5', v: '✓ valid', vk: 'valid5' },
    { a: 'fe80::1', k: 'e5', v: '✓ valid', vk: 'e5', vd: 0.7 },
  ]
  const rowY = i => (P ? 300 + i * 50 : 300 + i * 36)
  const ax = P ? 40 : 160, vx = P ? 500 : 600, as = P ? 20 : 22
  const firstGlow = A.p('first5', 0.3)
  // b6 tool card
  const cardO = A.p('tool6', 0.4)
  const subO = A.p('expands6', 0.3)
  const tryK = A.p('try6', 0.3), tryP = pulse(A.since('try6'), 1.0)
  const rulesO = A.p('rules6', 0.3, 0, backOut)
  const card = P ? { x: 24, y: 578, w: 492, h: 68 } : { x: 620, y: 420, w: 300, h: 92 }
  return (
    <g data-obj="expand">
      <Dock P={P} />
      {/* the short form + count */}
      {gone < 0.999 && (
        <g opacity={1 - gone}>
          {qGlow > 0.001 && <rect x={x0 + 8.5 * cw} y={sy - ss * 0.85} width={2 * cw + 10} height={ss * 1.15} rx="6" fill={WARN} opacity={0.35 * qGlow} />}
          <text x={x0} y={sy} fontSize={ss} fontWeight="700" fontFamily={MONO} fill={PRI} textAnchor="start" xmlSpace="preserve">{shown}</text>
          {qGlow > 0.001 && <Txt x={x0 + 9.5 * cw + 4} y={sy - ss - 6} s={26} w={900} fill={WARN} o={qGlow}>{qTxt}</Txt>}
          <Burst x={x0 + 9.5 * cw + 4} y={sy - ss - 14} s={A.since('trick1')} reduced={R} r={18} up />
          {dotsO > 0.001 && groupsAt.map(([a, z], i) => {
            const lit = A.p(dotKeys[i], 0.3)
            const cx = x0 + ((a + z) / 2) * cw, cy = sy + 22
            return (
              <g key={i} opacity={dotsO}>
                <circle cx={cx} cy={cy} r="12" fill={lit > 0.5 ? PRI : 'var(--surface)'} stroke={SEC} strokeWidth="1.8" opacity={0.45 + 0.55 * lit} />
                <Txt x={cx} y={cy + 7} s={19} w={900} fill={lit > 0.5 ? 'var(--background)' : SEC} o={0.45 + 0.55 * lit}>{i + 1}</Txt>
              </g>
            )
          })}
          {P
            ? <g>
              <Txt x={270} y={232} s={20} w={800} o={l1}>{`5 written${l2 > 0.5 ? ' · 8 always' : ''}`}</Txt>
              <Txt x={270} y={258} s={20} w={900} o={l3}>8 − 5 = 3</Txt>
            </g>
            : <g>
              <Txt x={640} y={130} s={20} w={800} anchor="start" o={l1}>5 written</Txt>
              <Txt x={640} y={156} s={20} w={800} anchor="start" o={l2}>8 always</Txt>
              <Txt x={640} y={182} s={20} w={900} anchor="start" o={l3}>8 − 5 = 3</Txt>
            </g>}
        </g>
      )}
      {/* the tiles */}
      <HexTiles P={P} y={ty} layout={P ? 'two' : 'auto'} groups={groups} o={bright * (1 - gone)}
        hi={[0, 0, hid, hid, hid, sixth, 0, 0]}
        digitMarks={[{ tile: 1, from: 0, kind: 'amber', o: A.p('d2', 0.3) }, { tile: 5, from: 0, to: 2, kind: 'amber', o: A.p('ga', 0.3) }]}
        brackets={[{ from: 5, to: 5, text: '6th group', side: P ? 'below' : 'above', o: sixth }, { from: 2, to: 4, text: 'the hidden zeros', side: 'above', o: hiddenBr }]} />
      {flyEl}
      {/* b3 ghosts */}
      {ghO > 0.001 && gone < 0.999 && (P
        ? gh.map((g, i) => {
          const k = i === 0 ? ghO : A.p('wrong3', 0.3, 0.6)
          if (k <= 0.001) return null
          const y0 = 490 + i * 64
          return (
            <g key={i} opacity={k * (1 - gone)}>
              <XBadge x={270 - tw(g.lab, 19) / 2 - 18} y={y0 - 7} s={0.55} tone="neutral" />
              <Txt x={270 + 6} y={y0} s={19} w={800}>{g.lab}</Txt>
              <MonoLine x={270} y={y0 + 28} text={g.txt} s={19} amber={[g.a]} fill={SEC} />
            </g>
          )
        })
        : gh.map((g, i) => (
          <g key={i} opacity={ghO * (1 - gone)}>
            <MonoLine x={470} y={i ? 378 : 346} text={g.txt} s={20} amber={[g.a]} fill={SEC} />
            <XBadge x={470 + mw(g.txt, 20) / 2 + 22} y={(i ? 378 : 346) - 7} s={0.55} tone="neutral" />
          </g>
        )))}
      {/* b4–b5 the check list */}
      {rows.map((r, i) => {
        const o = A.p(r.k, 0.3, r.kd || 0)
        if (o <= 0.001) return null
        const y = rowY(i)
        const vo = A.p(r.vk, 0.3, r.vd || 0)
        const vt = r.v2 && A.on(r.v2k) ? r.v2 : r.v
        const ok = vt.startsWith('✓')
        const txt = vt.slice(2)
        const tW = txt ? tw(txt, 20) : 0
        return (
          <g key={i} opacity={o}>
            <MonoLine x={ax} y={y} text={r.a} s={as} anchor="start" glow={i === 4 ? [[0, 2, firstGlow]] : []} />
            {vo > 0.001 && <g opacity={vo}>
              {ok ? <OkDot x={vx - tW - 16} y={y - 7} r={10} /> : <XBadge x={vx - tW - 16} y={y - 7} s={0.52} tone="neutral" />}
              {txt && <Txt x={vx} y={y} s={20} w={800} anchor="end">{txt}</Txt>}
            </g>}
          </g>
        )
      })}
      {/* b6 the tool card + the two rules */}
      {cardO > 0.001 && (
        <g opacity={cardO}>
          <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
          <Txt x={card.x + 16} y={card.y + (P ? 28 : 28)} s={P ? 19 : 20} w={800} anchor="start">Page 9 · IPv6 tool</Txt>
          {P
            ? <Txt x={card.x + 196} y={card.y + 28} s={19} w={600} anchor="start" fill={SEC} o={subO}>shorten · expand</Txt>
            : <Txt x={card.x + 16} y={card.y + 54} s={19} w={600} anchor="start" fill={SEC} o={subO}>shorten · expand</Txt>}
          <g opacity={tryK}>
            <Glow x0={card.x + 10} y0={card.y + (P ? 38 : 64)} w={tw('try it after class', 19) + 12} h={26} k={tryP} />
            <Txt x={card.x + 16} y={card.y + (P ? 56 : 82)} s={19} w={700} anchor="start">try it after class</Txt>
          </g>
        </g>
      )}
      {rulesO > 0.001 && (P
        ? <g opacity={rulesO}><Tag x={93} y={230} anchor="start" text="1 · leading zeros" s={19} /><Tag x={312} y={230} anchor="start" text="2 · one ::" s={19} /></g>
        : <g opacity={rulesO}><Tag x={card.x} y={card.y - 80} anchor="start" text="1 · leading zeros" s={19} /><Tag x={card.x} y={card.y - 44} anchor="start" text="2 · one ::" s={19} /></g>)}
    </g>
  )
}

// ====================================================================================================================
// 15 · prefixes (ipv6-prefix)
// ====================================================================================================================
const RECORDS_FULL = ['2001', '0db8', '0010', '0001', '0000', '0000', '0000', '0010']
const HEXCYC = n => n.toString(16).padStart(4, '0')
// a rule line split at its key term: the left part end-anchored and the term start-anchored at one shared x, so the term's
// highlight is sized from the term alone (a whole-line width estimate drifted by the real font's narrower glyphs)
function RuleSplit({ x, y, left, term, p = 1, g = 0, s = 20 }) {
  const lw = textW(left, s) * 0.92, tw2 = textW(term, s) * 0.92
  const sx = x - (lw + 6 + tw2) / 2 + lw
  const n = left.length + 1 + term.length, k = Math.round(n * clamp(p))
  const lShown = left.slice(0, Math.min(left.length, k)), tShown = term.slice(0, Math.max(0, k - left.length - 1))
  return (
    <g>
      {g > 0.001 && <rect x={sx + 2} y={y - s * 0.95} width={tw2 + 8} height={s * 1.3} rx="6" fill={WARN} opacity={0.35 * clamp(g)} />}
      <Txt x={sx} y={y} s={s} w={800} anchor="end">{lShown}</Txt>
      {tShown && <Txt x={sx + 6} y={y} s={s} w={800} anchor="start">{tShown}</Txt>}
    </g>
  )
}
function IPv6Prefix({ A, P }) {
  const t = A.t, R = A.reduced
  const ty = P ? 177 : 198
  // top lane: "halfway" (2 s), "one difference" (2.5 s), the "/120" ghost on phones (2.5 s); the dock chip yields on phones
  const halfK = A.p('halfway0', 0.3) * (1 - A.p('halfway0', 0.3, 2.0))
  const diffK = A.p('difference0', 0.3) * (1 - A.p('difference0', 0.3, 2.5))
  const ghostTop = P ? A.p('shrinks6', 0.3) * (1 - A.p('shrinks6', 0.3, 2.5)) : 0
  const dockO = P ? clamp(1 - halfK - diffK - ghostTop) : 1
  const done = A.on('job6')
  // tiles
  const bright = mix(0.35, 1, A.p('prefixes0', 0.5))
  const pillO = A.p('slash0', 0.3)
  const pillTxt = A.on('records5') ? '/64' : A.on('plan5') ? '/48' : A.on('site4') ? '/56' : A.on('fortyeight2') ? '/48' : '/64'
  const pill56 = A.p('site4', 0.3) * (1 - A.p('plan5', 0.3))
  const decO = A.p('decimal0', 0.3) * (1 - A.p('gave2', 0.3))
  const bitsO = A.p('bits', 0.3) * (1 - A.p('gave2', 0.3))
  const hexO = A.p('hex0', 0.25) * (1 - A.p('half1', 0.3))
  const sweep = A.on('hex0') ? A.p('hex0', 0.6, 0, lin) : 0
  const splitO = A.p('half1', 0.3) * (1 - A.p('gave2', 0.3))
  const netBr = A.p('first1', 0.3) * (1 - A.p('gave2', 0.3))
  const netFill = A.p('network1', 0.4) * (1 - A.p('gave2', 0.3))
  const idBr = A.p('last1', 0.3) * (1 - A.p('gave2', 0.3))
  const devHi = A.p('device1', 0.3) * (1 - A.p('gave2', 0.3))
  // b2: the /48; tiles 4–8 to dashed (b5 «records» brings them back)
  const gaveK = A.p('gave2', 0.4) * (1 - A.p('records5', 0.3))
  const tri = pulse(A.since('d2'), 1.0) + pulse(A.since('three2'), 1.0) + pulse(A.since('three4b'), 1.2) + pulse(A.since('d5'), 1.0)
  const br48 = A.p('fortyeight2', 0.3)
  const docO = A.p('documentation2', 0.3) * (1 - A.p('networks3', 0.3))
  const fourthO = A.p('fourth2', 0.3) * (1 - A.p('site4', 0.3))
  // b3 the cycling fourth group
  const cyc = A.since('networks3')
  const cycling = Number.isFinite(cyc) && cyc >= 0 && cyc < 1.2
  const bits16 = A.p('sixteen3', 0.3) * (1 - A.p('fiftysix4', 0.3))
  const pow16 = A.p('two3', 0.3) * (1 - A.p('fiftysix4', 0.4))
  const n65 = tp(A, 'sixtyfive3', '= 65,536 /64s', 0, 26) * (1 - A.p('fiftysix4', 0.4))
  const clinO = A.p('clinic3', 0.3) * (1 - A.p('fiftysix4', 0.4))
  const ruleP = tp(A, 'general3', '/64s in a prefix = 2 to the (64 − prefix)', 0, 30)
  const ruleO = 1 - A.p('plan5', 0.3)
  const minusG = A.p('minus3', 0.3) * (1 - A.p('fiftysix4', 0.3))
  // b4 /56, /60, ab··
  const r56 = A.p('fiftysix4', 0.3), r56b = A.p('eighth4', 0.3), r56c = A.p('networks4', 0.3), r60 = A.p('sixty4', 0.3), r60b = A.p('fourth4', 0.3)
  const rowsO = 1 - A.p('plan5', 0.3)
  const siteOn = A.on('starts4') && !A.on('plan5')
  const abGlow = A.p('starts4', 0.3) * (1 - A.p('plan5', 0.3))
  const b8 = A.p('those4', 0.3) * (1 - A.p('plan5', 0.3))
  const plus8 = A.p('bits8', 0.3) * (1 - A.p('those4', 0.3))
  // b5 the /56 boundary marker: it slides along the tiles from «end» to the /48 point, then to the middle of tile 4 on «halfway»
  const mk1 = A.p('end4', 1.4, 0, easeInOut), mk2 = A.p('halfway4', 0.6, 0, easeInOut)
  const mkO = A.p('end4', 0.3) * (1 - A.p('plan5', 0.3))
  const ffO = A.p('f4', 0.25) * (1 - A.p('plan5', 0.3))
  // b5 the plan
  const planRows = [
    { a: '2001:db8:10:1::/64', lab: 'clinic LAN', k: 'lan5' },
    { a: '2001:db8:10:2::/64', lab: 'guest Wi-Fi', k: 'two5' },
    { a: '2001:db8:10:11::/64', lab: 'North', k: 'north5' },
  ]
  const hex17 = A.p('seventeen5', 0.3)
  const recO = tp(A, 'rec', 'Records 2001:db8:10:1::10', 0, 30)
  const net1 = A.p('double5', 0.3)
  const recHi = A.p('rec', 0.3) * (1 - A.p('hosts', 0.3))
  // b6
  const fullG = pulse(A.since('full6'), 1.2)
  const ghostO = A.p('shrinks6', 0.3)
  const ghostX = pulse(A.since('nothing6'), 1.0)
  const spendO = A.p('spend6', 0.3, 0, backOut)
  const hostO = A.p('hosts', 0.3)
  const idPulse = pulse(A.since('bits6'), 1.1)
  // groups shown
  let groups = RECORDS_FULL.slice()
  if (gaveK > 0.5) groups = groups.map((g, i) => (i >= 3 ? null : g))
  if (A.on('fourth2') && !A.on('records5')) groups[3] = null
  if (cycling) groups[3] = HEXCYC(Math.min(65535, Math.floor((cyc / 1.2) * 65535)))
  else if (A.on('networks3') && !A.on('starts4')) groups[3] = 'ffff'
  if (siteOn) groups[3] = ffO > 0.5 ? (Math.floor(t * 8) % 2 && !R ? 'abff' : 'ab00') : 'ab··'
  // Dana's plan retypes the fourth group on its own words
  if (A.on('plan5') && !A.on('records5')) groups[3] = A.on('north5') ? '0011' : A.on('two5') ? '0002' : A.on('lan5') ? '0001' : null
  const plan4Hi = pulse(A.since('lan5'), 0.9) + pulse(A.since('two5'), 0.9) + pulse(A.since('north5'), 0.9)
  const dashed = groups.map((g, i) => (i >= 3 && gaveK > 0.5 && !(i === 3 && g != null)))
  const tileO = RECORDS_FULL.map((_, i) => (i >= 4 ? mix(1, 0.55, gaveK) : 1))
  const brackets = [
    { from: 0, to: 3, text: 'network prefix · 64', side: P ? 'left' : 'above', o: netBr },
    { from: 4, to: 7, text: 'interface ID · 64', side: P ? 'left' : 'above', o: idBr },
    { from: 0, to: 2, text: '/48 from the provider', side: P ? 'left' : 'above', o: br48 },
    { from: 3, to: 3, text: 'the clinic\'s', side: 'above', o: fourthO },
    { from: 3, to: 3, text: 'a /56', side: 'above', o: pill56 },
    { from: 3, to: 3, text: 'network 1', side: 'above', o: net1 },
    { from: 3, to: 3, text: '16 bits', side: 'below', o: bits16 },
  ]
  // phones: open the 84 row pitch from frame 1 (the plan's set), with an invisible 'left' bracket
  if (P) brackets.push({ from: 4, to: 7, text: '', side: 'left', o: 0.002 })
  const hexProps = {
    P, y: ty, layout: P ? 'two' : 'auto', groups, dashed, tileO,
    prefix: { text: pillTxt, sub: !P && decO > 0.5 ? 'decimal' : undefined, o: pillO },
    split: { at: 4, o: splitO }, sweep,
    fill: RECORDS_FULL.map((_, i) => (i < 4 ? netFill : 0)),
    hi: RECORDS_FULL.map((_, i) => (i < 3 ? tri * 0.8 : i === 3 ? (fourthO > 0.5 && !cycling ? 0.6 : 0) + net1 * 0.8 * (1 - A.p('hosts', 0.3)) + plan4Hi : (devHi + idPulse) * 0.7 + (i === 7 ? recHi : 0))),
    amber: RECORDS_FULL.map((_, i) => (i === 3 ? fourthO : 0)),
    brackets,
    digitMarks: siteOn ? [{ tile: 3, from: 0, to: 1, kind: 'glow', o: abGlow }] : [],
    o: bright,
  }
  const L = hexLayout(P, hexProps)
  const r4 = L.rects[3]
  // the count lane
  const cx = P ? 270 : 480
  return (
    <g data-obj="prefixes">
      <DockChip P={P} text={done ? DOCK3_DONE : DOCK3} mark={done ? 'done' : 'open'} o={dockO} hi={pulse(A.since('brightwaters2'), 1.2) + pulse(A.since('job6'), 1.2)} />
      <Tag x={P ? 506 : 920} y={46} anchor="end" text="halfway" s={19} o={halfK} />
      <Tag x={P ? 506 : 480} y={46} anchor={P ? 'end' : 'middle'} text="one difference" s={19} warn o={diffK} />
      {P && ghostTop > 0.001 && <g opacity={ghostTop}><Tag x={460} y={46} anchor="end" text="/120" mono s={20} dash /><XBadge x={476} y={46} s={0.55 + 0.15 * ghostX} tone="neutral" /></g>}
      <HexTiles {...hexProps} />
      {/* b5 the /56 boundary marker, "+8 bits", and the pill turning /56 (amber: this changes) */}
      {mkO > 0.001 && (() => {
        const r0 = L.rects[0], r2 = L.rects[2], r3 = L.rects[3]
        const xA = r0.x - 7, xB = (r2.x + r2.w + r3.x) / 2, xC = r3.x + r3.w / 2
        const xm = mix(mix(xA, xB, mk1), xC, mk2)
        const amb = mk2 > 0.5
        // two ticks, above and below the tiles, so the marker never crosses a digit or a label
        return <g opacity={mkO} stroke={amb ? WARN : PRI} strokeWidth={amb ? 3.4 : 2.4} strokeLinecap="round"><line x1={xm} y1={r3.y - 4} x2={xm} y2={r3.y + 8} /><line x1={xm} y1={r3.y + r3.h - 8} x2={xm} y2={r3.y + r3.h + 8} /></g>
      })()}
      {plus8 > 0.001 && r4 && <Lt x={r4.x + r4.w / 2 - 8} y={r4.y + r4.h + 24} s={19} w={800} anchor="end" o={plus8}>+8 bits</Lt>}
      {pill56 > 0.001 && (() => {
        const last = L.rects[7]
        const pw = Math.max(64, tw(pillTxt, 22, 0.6) + 22)
        const px = P ? 499 - pw : L.rowEnds[0] + 8
        const py = P ? last.y + last.h + 16 : last.y + (last.h - 40) / 2
        return <rect x={px - 4} y={py - 4} width={pw + 8} height={48} rx="24" fill="none" stroke={WARN} strokeWidth="3" opacity={pill56} />
      })()}
      {/* the prefix pill's subs */}
      {P
        ? <g><Txt x={459} y={368} s={19} w={600} fill={SEC} o={decO}>decimal</Txt><Txt x={459} y={392} s={19} w={800} o={bitsO}>= 64 bits</Txt></g>
        : <Txt x={Math.min(L.rowEnds[0] + 8 + 33, 936 - 44)} y={274} s={19} w={800} o={bitsO}>= 64 bits</Txt>}
      <Txt x={P ? 41 : 480} y={P ? 330 : 262} s={19} w={800} anchor={P ? 'start' : 'middle'} fill={WARN} o={hexO}>hex</Txt>
      {/* b2 documentation tag */}
      <Txt x={P ? 41 : 40} y={P ? 322 : 256} s={19} w={600} anchor="start" fill={SEC} o={docO}>2001:db8::/32 = documentation</Txt>
      {/* b3 count lane */}
      {pow16 > 0.001 && (
        <g opacity={pow16}>
          {P
            ? <g><Txt x={270} y={370} s={26} w={900}>2¹⁶</Txt>{n65 > 0.001 && <Txt x={270} y={400} s={24} w={900}>{typ('= 65,536 /64s', n65)}</Txt>}</g>
            : <Txt x={330} y={356} s={26} w={900} anchor="start">{`2¹⁶ ${typ('= 65,536 /64s', n65)}`}</Txt>}
          <g opacity={clinO} transform={`translate(${P ? 400 : 620} ${P ? 393 : 348})`}><StoryGlyph kind="house" s={1.4} c={SEC} /></g>
        </g>
      )}
      {ruleP > 0.001 && (
        <g opacity={ruleO}>
          {P
            ? <g>
              <Txt x={270} y={430} s={20} w={800}>{typ('/64s in a prefix =', clamp(ruleP * 2.2))}</Txt>
              <RuleSplit x={270} y={458} left="2 to the" term="(64 − prefix)" p={clamp((ruleP - 0.45) / 0.55)} g={minusG} />
            </g>
            : (() => {
              return <RuleSplit x={480} y={402} left="/64s in a prefix = 2 to the" term="(64 − prefix)" p={ruleP} g={minusG} />
            })()}
        </g>
      )}
      {/* b4 the /56 and /60 rows */}
      {r56 > 0.001 && (
        <g opacity={rowsO}>
          {P
            ? <g><Txt x={270} y={500} s={22} w={900} o={r56}>{`/56 →${r56b > 0.5 ? ' 2⁸' : ''}${r56c > 0.5 ? ' = 256' : ''}`}</Txt><Txt x={270} y={528} s={22} w={900} o={r60}>{`/60 →${r60b > 0.5 ? ' 2⁴ = 16' : ''}`}</Txt></g>
            : <g><Txt x={300} y={446} s={22} w={900} anchor="start" o={r56}>{`/56 →${r56b > 0.5 ? ' 2⁸' : ''}${r56c > 0.5 ? ' = 256' : ''}`}</Txt><Txt x={560} y={446} s={22} w={900} anchor="start" o={r60}>{`/60 →${r60b > 0.5 ? ' 2⁴ = 16' : ''}`}</Txt></g>}
        </g>
      )}
      {b8 > 0.001 && r4 && (() => {
        const tx0 = r4.x + r4.w / 2 - 2 * L.cw + 2 * L.cw, tx1 = tx0 + 2 * L.cw
        const by = r4.y + r4.h + 6
        return (
          <g opacity={b8}>
            <path d={`M ${tx0} ${by} L ${tx0} ${by + 6} L ${tx1} ${by + 6} L ${tx1} ${by}`} fill="none" stroke={PRI} strokeWidth="2.2" />
            {P ? <Lt x={499} y={226} s={19} w={800} anchor="end" o={1 - ffO}>8 bits = 2⁸ = 256</Lt> : <Lt x={(tx0 + tx1) / 2} y={by + 28} s={19} w={800}>8 bits = 2⁸ = 256</Lt>}
          </g>
        )
      })()}
      {ffO > 0.001 && r4 && (P
        ? <Mono x={499} y={227} text="ab00 … abff" s={20} anchor="end" o={ffO} />
        : <Mono x={r4.x + r4.w / 2} y={r4.y + r4.h + 58} text="ab00 … abff" s={20} anchor="middle" o={ffO} />)}
      {/* b5 Dana's plan */}
      {planRows.map((r, i) => {
        const o = A.p(r.k, 0.3)
        if (o <= 0.001) return null
        const s = P ? 20 : 22
        const x = P ? 40 : 160, y = P ? 372 + i * 36 : 330 + i * 38
        const full = `${r.a} · ${r.lab}`
        const pre = r.a.indexOf('/64')
        return (
          <g key={i} opacity={o}>
            <MonoLine x={x} y={y} text={full} s={s} anchor="start" glow={[[pre, pre + 3, fullG]]} />
            {i === 2 && (P ? <Txt x={40} y={472} s={19} w={800} anchor="start" o={hex17}>(hex 11 = 17)</Txt> : <Txt x={x + mw(full, s) + 16} y={y} s={20} w={800} anchor="start" fill={WARN} o={hex17}>(hex 11 = 17)</Txt>)}
            {i === 0 && !P && ghostO > 0.001 && <g opacity={ghostO}><Tag x={x + mw(full, s) + 22} y={y - 8} anchor="start" text="/120" mono s={20} dash /><XBadge x={x + mw(full, s) + 22 + tagW('/120', 20, true) + 2} y={y - 22} s={0.55 + 0.15 * ghostX} tone="neutral" /></g>}
          </g>
        )
      })}
      {recO > 0.001 && <MonoLine x={P ? 40 : 160} y={P ? 512 : 470} text="Records 2001:db8:10:1::10" s={P ? 20 : 22} p={recO} anchor="start" />}
      <Tag x={P ? 270 : 920} y={P ? 560 : 370} anchor={P ? 'middle' : 'end'} text="65,536 /64s to spend" s={19} o={spendO} />
      {hostO > 0.001 && L.rects[7] && (P
        ? <g opacity={hostO}><Dev type="pc" x={470} y={221} s={0.36} /></g>
        : <g opacity={hostO}><Dev type="pc" x={(L.rects[4].x + L.rects[7].x + L.rects[7].w) / 2} y={L.rects[4].y - 26} s={0.4} /></g>)}
    </g>
  )
}

// ====================================================================================================================
// 16 · types (ipv6-types) — the PrefixRuler: a PlanBar of the first group's values [0, 0x10000] with hex tick labels
// (CC4 tickFmt) and a zoom inset [0xfc00, 0x10000]; every segment's x comes from its hex range (rx / ix), never typed
// ====================================================================================================================
const hex4 = v => (v >= 0x10000 ? 'ffff' : v.toString(16).padStart(4, '0'))
function rulerGeo(P) {
  const M = P ? { x0: 40, x1: 500, y: 330, thick: 40, block: 0x4000 } : { x0: 60, x1: 900, y: 300, thick: 46, block: 0x2000 }
  const I = P ? { x0: 40, x1: 500, y: 470, thick: 40 } : { x0: 60, x1: 900, y: 430, thick: 46 }
  const rx = v => M.x0 + (v * (M.x1 - M.x0)) / 0x10000
  const ix = v => I.x0 + ((v - 0xfc00) * (I.x1 - I.x0)) / 0x400
  return { M, I, rx, ix }
}
function SegFill({ x0, x1, y, h, p = 1, o = 1, hi = 0 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const w = (x1 - x0) * clamp(p)
  return (
    <g opacity={o}>
      {hi > 0.001 && <rect x={x0 - 4} y={y - h - 4} width={w + 8} height={h + 8} rx="7" fill={WARN} opacity={0.32 * clamp(hi)} />}
      <rect x={x0 + 1} y={y - h + 1} width={Math.max(0, w - 2)} height={h - 2} rx="4" fill={NET} stroke={PRI} strokeWidth="1.8" />
    </g>
  )
}
function IPv6Types({ A, P }) {
  const R = A.reduced, t = A.t
  const { M, I, rx, ix } = rulerGeo(P)
  const trapDim = 1 - 0.6 * A.p('trap6', 0.4)
  const rulerO = mix(0.35, 1, A.p('types0', 0.5)) * trapDim
  const headGlow = pulse(A.since('first0'), 1.2)
  // the anycast beat (b6) takes the space above the global segment: the heading (phones), the global label and the
  // ff02 chips step aside
  const anyOut = A.p('anycast5', 0.3)
  const headO = trapDim * (P ? 1 - anyOut : 1 - A.p('trap6', 0.3))
  // older callouts step back to 40% when the next type starts (the bar segments stay at full strength: they are the reference)
  const dimBy = key => 1 - 0.6 * A.p(key, 0.4)
  const dGlobal = dimBy('ll'), dLink = dimBy('unique3'), dUnique = dimBy('multicast3'), dMulti = dimBy('loopback4'), dLoop = dimBy('anycast5')
  // «memorize»: the five exam rows pulse once in turn, 0.35 s apart
  const mem = k => pulse(A.since('memorize5') - 0.35 * k, 0.8)
  // b0 global
  const gP = A.p('global0', 0.6, 0, easeInOut)
  const gLab = A.p('global0', 0.3, 0.3) * (1 - anyOut)
  const g3 = tp(A, 'three0', ' · 2000::/3', 0, 18)
  const fixK = A.p('fixed0', 0.4) * (1 - A.p('internet0', 0.4))
  const globeO = A.p('internet0', 0.3)
  const exO = A.p('example0', 0.3) * (1 - A.p('ll', 0.3))
  const realG = A.p('real0', 0.3)
  // b1 inset + link-local
  const inset = A.p('ll', 0.5)
  const llP = A.p('ten1', 0.5, 0, easeInOut)
  const llLab = A.p('ten1', 0.3, 0.3)
  const glyphO = A.p('itself1', 0.3) * (1 - A.p('mixup', 0.3))
  const lightO = A.p('turned1', 0.3)
  const linkO = A.p('link1', 0.3)
  const hopO = A.p('hop1', 0.3) * (1 - A.p('mixup', 0.3))
  const labO = A.p('twentythree1', 0.3) * (1 - A.p('twentythree1', 0.4, 3))
  // b2 chips + the ipconfig line
  const chipsO = A.p('mixup', 0.3) * (1 - A.p('unique3', 0.3))
  const ipO = A.p('ip2', 0.3)
  const apO = A.p('apipa2', 0.3), failO = A.p('failed2', 0.3), normO = A.p('normal2', 0.3), alwO = A.p('always2', 0.3)
  const cfgP = tp(A, 'ipconfig2', 'Link-local IPv6 Address . . : fe80::…', 0, 24)
  const cfgO = A.p('ipconfig2', 0.3) * (1 - A.p('unique3', 0.3))
  // b3 unique local
  const ulP = A.p('unique3', 0.6, 0, easeInOut)
  const ulLab = A.p('unique3', 0.3, 0.4)
  const ul7 = A.p('seven3', 0.3)
  const fdO = A.p('fd', 0.3)
  const halfK = A.p('half3', 0.5)
  const rfcO = A.p('rfc19183', 0.3)
  const privO = A.p('private3', 0.3) * (1 - A.p('worth4', 0.3)), orgO = A.p('org3', 0.3)
  const prnO = A.p('printers3', 0.3)
  // b4 multicast + the two groups
  const mcP = A.p('multicast3', 0.5, 0, easeInOut)
  const mcLab = A.p('multicast3', 0.3, 0.4)
  const grpO = A.p('group', 0.3)
  const worth = pulse(A.since('worth4'), 1.2)
  const ff1 = A.p('one4', 0.3) * (1 - anyOut), nodes = A.p('nodes4', 0.3)
  const ff2 = A.p('routers', 0.3) * (1 - anyOut)
  const rtrO = A.p('announces4', 0.3) * (1 - anyOut), hstO = A.p('asks4', 0.3) * (1 - anyOut)
  // b5 loopback / unspecified callout
  const loO = A.p('loopback4', 0.3), v4 = A.p('v4lo', 0.3)
  const unO = A.p('plain4', 0.3), unL = A.p('unspecified4', 0.3), yetO = A.p('yet4', 0.3)
  // b6 anycast
  const hop = A.p('unicast5', 0.7, 0, easeInOut)
  const srvO = A.p('several5', 0.3)
  const nearK = A.p('nearest5', 0.6, 0, easeInOut)
  // b7 the trap rows
  const t1 = A.p('start6', 0.3), t2 = A.p('middle6', 0.3), t3 = A.p('begins6', 0.3)
  const gx0 = rx(0x2000), gx1 = rx(0x4000)
  const lab = (text, x, y, o, anchor = 'middle', s = 19, w = 800, fill = PRI) => (o > 0.001 ? <Lt x={x} y={y} s={s} w={w} anchor={anchor} o={o} fill={fill}>{text}</Lt> : null)
  // the fixed first three bits: "0 0 1" then five faded cells
  const fixStrip = fixK > 0.001 && (() => {
    const x0 = P ? 40 : 150, y0 = P ? 192 : 190, cw = 22, gp = 2
    return (
      <g opacity={fixK}>
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} opacity={i < 3 ? 1 : 0.4}>
            <rect x={x0 + i * (cw + gp)} y={y0} width={cw} height={24} rx="4" fill={i < 3 ? NET : 'var(--surface)'} stroke={i < 3 ? PRI : SEC} strokeWidth="1.8" />
            <Txt x={x0 + i * (cw + gp) + cw / 2} y={y0 + 18} s={19} w={800} mono>{i < 2 ? '0' : i === 2 ? '1' : '·'}</Txt>
          </g>
        ))}
        <path d={`M ${x0 + 11} ${y0 + 26} L ${gx0 + 14} ${M.y - M.thick - 2}`} fill="none" stroke={SEC} strokeWidth="1.8" />
      </g>
    )
  })()
  // phones: short in-bar labels under the inset (y 492) and a three-line legend (y 520 / 546 / 572), each kept once shown
  const phoneInset = P && (
    <g>
      {lab(halfK > 0.5 ? 'fc · set aside' : 'fc', clamp((ix(0xfc00) + ix(0xfd00)) / 2, 24 + textW(halfK > 0.5 ? 'fc · set aside' : 'fc', 19) / 2, 500), 492, ulLab, 'middle', 19, 700, halfK > 0.5 ? SEC : PRI)}
      {lab('fd', (ix(0xfd00) + ix(0xfe00)) / 2, 492, fdO, 'middle', 19, 800)}
      {lab('fe80', (ix(0xfe80) + ix(0xfec0)) / 2, 492, llLab, 'middle', 19, 800)}
      {lab('ff', (ix(0xff00) + ix(0x10000)) / 2, 492, mcLab, 'middle', 19, 800)}
      {lab('fe80::/10 link-local', 40, 522, llLab, 'start')}
      {lab(`fc00::/7 unique local${fdO > 0.5 ? ' (fd…)' : ''}`, 40, 548, A.p('unique3', 0.3, 0.3), 'start')}
      {lab('ff00::/8 multicast', 40, 574, mcLab, 'start')}
      {privO > 0.001 && <Lt x={40} y={606} s={19} w={700} anchor="start" o={privO * dUnique}>{`private${orgO > 0.5 ? ' · inside an organization' : ''}`}</Lt>}
      {rfcO > 0.001 && <g opacity={rfcO * dUnique * (1 - A.p('worth4', 0.3))}>
        <Lt x={40} y={632} s={19} w={700} anchor="start" fill={SEC}>{`≈ RFC1918${prnO > 0.5 ? ' · printers: fd… stays inside' : ''}`}</Lt>
      </g>}
    </g>
  )
  return (
    <g data-obj="types">
      {/* heading */}
      <g opacity={headO}>
        {headGlow > 0.001 && <rect x={(P ? 270 : 480) - 150} y={(P ? 250 : 170) - 22} width={300} height={30} rx="8" fill={WARN} opacity={0.3 * headGlow} />}
        <Txt x={P ? 270 : 480} y={P ? 250 : 170} s={20} w={800}>first group of the address</Txt>
      </g>
      {fixStrip}
      {/* the main ruler */}
      <g opacity={rulerO}>
        <PlanBar P={P} range={[0, 0x10000]} at={{ x0: M.x0, x1: M.x1, y: M.y }} thick={M.thick} block={M.block} labels={P ? [0x4000, 0x8000, 0xc000] : 'all'} tickFmt={hex4} />
        {P && <g><Txt x={M.x0} y={M.y + 30} s={19} w={700} mono anchor="start">0000</Txt><Txt x={M.x1} y={M.y + 30} s={19} w={700} mono anchor="end">ffff</Txt></g>}
        <SegFill x0={gx0} x1={gx1} y={M.y} h={M.thick} p={gP} hi={pulse(A.since('unicast5') - 0.5, 1.0) + mem(0)} />
        {globeO > 0.001 && <g opacity={globeO} transform={`translate(${(gx0 + gx1) / 2} ${M.y - M.thick / 2}) scale(0.6)`}><Glyph kind="globe" c={PRI} /></g>}
        {gLab > 0.001 && <g opacity={gLab * dGlobal}>
          <line x1={(gx0 + gx1) / 2} y1={M.y - M.thick - 2} x2={(gx0 + gx1) / 2} y2={M.y - M.thick - 14} stroke={SEC} strokeWidth="1.6" />
          <Lt x={P ? 115 : 232} y={P ? 280 : 240} s={19} w={800} anchor="start">{`global${typ(' · 2000::/3', g3)}`}</Lt>
        </g>}
        {exO > 0.001 && <g opacity={exO}>
          <line x1={rx(0x2001)} y1={M.y - M.thick - 6} x2={rx(0x2001)} y2={M.y + 12} stroke={WARN} strokeWidth="2.6" />
          {realG > 0.001 && <rect x={(P ? 100 : 165) + textW(P ? '2001:db8:: ' : '2001:db8:10:: ', 19) * 0.95 - 3} y={(P ? 386 : 362) - 17} width={textW('(example)', 19) * 0.95 + 8} height={23} rx="5" fill={WARN} opacity={0.35 * realG} />}
          <Txt x={P ? 100 : 165} y={P ? 386 : 362} s={19} w={700} mono anchor="start">{P ? '2001:db8:: (example)' : '2001:db8:10:: (example)'}</Txt>
        </g>}
        {/* b5 loopback / unspecified: a dot at 0 and one callout under the ruler's left end */}
        {loO > 0.001 && (
          <g opacity={loO * dLoop}>
            <circle cx={M.x0 + 4} cy={M.y - M.thick / 2} r="5" fill={WARN} />
            {!P && <path d={`M ${M.x0} ${M.y - M.thick / 2} L ${M.x0 - 30} ${M.y - M.thick / 2} L ${M.x0 - 30} ${M.y + 66} L ${M.x0 + 6} ${M.y + 66}`} fill="none" stroke={WARN} strokeWidth="1.8" />}
            <Glow x0={(P ? 40 : M.x0 + 10) - 4} y0={(P ? 602 : 352) - 18} w={textW('::1 · loopback = like 127.0.0.1', 19) + 8} h={24} k={mem(4)} />
            <Lt x={P ? 40 : M.x0 + 10} y={P ? 602 : 352} s={19} w={800} anchor="start">{`::1 · loopback${v4 > 0.5 ? ' = like 127.0.0.1' : ''}`}</Lt>
          </g>
        )}
        {unO > 0.001 && <Lt x={P ? 40 : M.x0 + 10} y={P ? 628 : 374} s={19} w={800} anchor="start" o={unO * dLoop}>{`::${unL > 0.5 ? ' · unspecified' : ''}${yetO > 0.5 ? ' · no address yet' : ''}`}</Lt>}
        {/* b6 anycast: the pill and three servers above the global segment, the dot hops onto it */}
        {anyOut > 0.001 && <Tag x={P ? 170 : 300} y={P ? 266 : 210} anchor="start" text="anycast · no prefix" s={19} o={anyOut} />}
        {hop > 0.001 && (() => {
          const from = P ? [170 + tagW('anycast · no prefix', 19) / 2, 266] : [300 + tagW('anycast · no prefix', 19) / 2, 210]
          const to = [(gx0 + gx1) / 2 + 22, M.y - M.thick / 2]
          return <circle cx={mix(from[0], to[0], hop)} cy={mix(from[1], to[1], hop) - Math.sin(Math.PI * hop) * 24} r="7" fill={WARN} stroke="var(--background)" strokeWidth="2" />
        })()}
        {srvO > 0.001 && (P ? [70, 104, 138] : [180, 217, 254]).map((x, i) => (
          <g key={i} opacity={srvO}><Dev type="server" x={x} y={P ? 266 : 210} s={0.28} hi={nearK > 0.5 && i === 0 ? 1 : 0} /></g>
        ))}
        {nearK > 0.001 && (P
          ? <Arrow x1={70} y1={236} x2={70} y2={252} p={nearK} c={WARN} w={2.4} />
          : <Arrow x1={180} y1={176} x2={180} y2={194} p={nearK} c={WARN} w={2.4} />)}
      </g>
      {/* the zoom inset */}
      {inset > 0.001 && (
        <g opacity={inset * trapDim}>
          <path d={`M ${M.x1 - 6} ${M.y} L ${M.x1 + (P ? 10 : 14)} ${M.y + 18} L ${M.x1 + (P ? 10 : 14)} ${I.y - I.thick - 4} L ${I.x1 - 6} ${I.y - I.thick}`} fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 4" />
          <rect x={rx(0xfc00)} y={M.y - M.thick} width={M.x1 - rx(0xfc00)} height={M.thick} fill={WARN} opacity="0.5" />
          <PlanBar P={P} range={[0xfc00, 0x10000]} at={{ x0: I.x0, x1: I.x1, y: I.y }} thick={I.thick} />
          <Lt x={I.x1} y={I.y - I.thick - 8} s={19} w={600} anchor="end" fill={SEC}>fc00–ffff, zoomed</Lt>
          <SegFill x0={ix(0xfe80)} x1={ix(0xfec0)} y={I.y} h={I.thick} p={llP} hi={mem(1)} />
          <SegFill x0={ix(0xfc00)} x1={ix(0xfe00)} y={I.y} h={I.thick} p={ulP} hi={mem(2)} />
          {/* «half»: the fc half is set aside (dimmed, neutral) */}
          {halfK > 0.001 && <rect x={ix(0xfc00) + 1} y={I.y - I.thick + 1} width={ix(0xfd00) - ix(0xfc00) - 2} height={I.thick - 2} rx="4" fill="var(--background)" opacity={0.6 * halfK} />}
          <SegFill x0={ix(0xff00)} x1={ix(0x10000)} y={I.y} h={I.thick} p={mcP} hi={worth + mem(3)} />
          {!P && <g>
            {llLab > 0.001 && <g opacity={llLab * dLink}><line x1={(ix(0xfe80) + ix(0xfec0)) / 2} y1={I.y + 2} x2={(ix(0xfe80) + ix(0xfec0)) / 2} y2={I.y + 16} stroke={SEC} strokeWidth="1.6" /><Lt x={(ix(0xfe80) + ix(0xfec0)) / 2} y={I.y + 34} s={19} w={800}>link-local fe80::/10</Lt></g>}
            {lab(`unique local${ul7 > 0.5 ? ' · fc00::/7' : ''}`, (ix(0xfc00) + ix(0xfd00)) / 2, I.y + 34, ulLab * dUnique)}
            {lab('set aside', (ix(0xfc00) + ix(0xfd00)) / 2, I.y - I.thick / 2 + 7, halfK, 'middle', 19, 700, SEC)}
            {lab('fd… in practice', (ix(0xfd00) + ix(0xfe00)) / 2, I.y - I.thick / 2 + 7, fdO)}
            {lab('≈ RFC1918', (ix(0xfd00) + ix(0xfe00)) / 2, I.y + 34, rfcO * dUnique, 'middle', 19, 700, SEC)}
            {prnO > 0.001 && <g opacity={prnO * dUnique}>
              <g transform={`translate(${(ix(0xfd00) + ix(0xfe00)) / 2 - 104} ${I.y + 54}) scale(0.6)`}><Glyph kind="printer" c={SEC} /></g>
              <Lt x={(ix(0xfd00) + ix(0xfe00)) / 2 - 86} y={I.y + 60} s={19} w={700} anchor="start">fd… · stays inside</Lt>
            </g>}
            {privO > 0.001 && <Lt x={I.x0} y={I.y - I.thick - 8} s={19} w={800} anchor="start" o={privO}>{`private${orgO > 0.5 ? ' · inside an organization' : ''}`}</Lt>}
            {lab('multicast', (ix(0xff00) + ix(0x10000)) / 2 - 18, I.y - I.thick / 2 + (mcP > 0.99 ? -3 : 7), mcLab)}
            {lab('ff00::/8', (ix(0xff00) + ix(0x10000)) / 2 - 18, I.y - I.thick / 2 + 18, A.p('multicast3', 0.3, 0.6), 'middle', 19, 700)}
          </g>}
          {grpO > 0.001 && (() => {
            const gx = P ? (ix(0xff00) + ix(0x10000)) / 2 : ix(0x10000) - 24, gy = I.y - I.thick / 2
            return <g opacity={grpO} stroke={PRI} strokeWidth="2" fill="none" strokeLinecap="round"><circle cx={gx - 9} cy={gy} r="3.5" fill={PRI} /><path d={`M ${gx - 5} ${gy} L ${gx + 8} ${gy - 9} M ${gx - 5} ${gy} L ${gx + 9} ${gy} M ${gx - 5} ${gy} L ${gx + 8} ${gy + 9}`} /></g>
          })()}
          {phoneInset}
        </g>
      )}
      {/* b2 the ipconfig line (a one-line terminal card) */}
      {cfgO > 0.001 && (P
        ? <g opacity={cfgO}>
          <rect x={30} y={584} width={480} height={58} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
          <Mono x={44} y={606} text="Link-local IPv6 Address . . :" s={19} p={clamp(cfgP * 1.3)} />
          {cfgP > 0.75 && <Mono x={44} y={630} text="fe80::…" s={19} p={clamp((cfgP - 0.75) / 0.25)} />}
        </g>
        : <g opacity={cfgO}>
          <rect x={60} y={482} width={mw('Link-local IPv6 Address . . : fe80::…', 19) + 28} height={32} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
          <Mono x={74} y={504} text="Link-local IPv6 Address . . : fe80::…" s={19} p={cfgP} />
        </g>)}
      {/* b4 the two multicast groups: stacked, each with its sender */}
      {(ff1 > 0.001 || ff2 > 0.001) && (() => {
        const xe = P ? 500 : 900, y1 = P ? 110 : 96, y2 = P ? 152 : 138
        const w1 = tagW('ff02::1 · all nodes', 19, true), w2 = tagW('ff02::2 · all routers', 19, true)
        return (
          <g>
            <g opacity={dMulti}>
            <Tag x={xe} y={y1} anchor="end" text={`ff02::1${nodes > 0.5 ? ' · all nodes' : ''}`} fixedW={w1} mono s={19} o={ff1} />
            <g opacity={rtrO}><Dev type="router" x={xe - w1 - 26} y={y1} s={0.45} /></g>
            <Tag x={xe} y={y2} anchor="end" text="ff02::2 · all routers" mono s={19} o={ff2} />
            <g opacity={hstO}><Dev type="pc" x={xe - w2 - 26} y={y2} s={0.36} /></g>
            </g>
          </g>
        )
      })()}
      {/* b1 glyphs */}
      {glyphO > 0.001 && (() => {
        const g = P ? [60, 110] : [110, 176], tg = P ? [90, 106] : [140, 172]
        return (
          <g opacity={glyphO}>
            <rect x={g[0] - 20} y={g[1] - 12} width={40} height={24} rx="5" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" />
            <rect x={g[0] - 8} y={g[1] - 4} width={16} height={10} rx="2" fill="var(--background)" stroke={SEC} strokeWidth="1.5" />
            <circle cx={g[0] + 13} cy={g[1] - 5} r="3.5" fill={OK} opacity={lightO * (R ? 1 : 0.6 + 0.4 * Math.abs(Math.sin(t * 3)))} />
            <Txt x={tg[0]} y={tg[1]} s={19} w={800} mono anchor="start">fe80::…</Txt>
            <Txt x={tg[0]} y={tg[1] + 24} s={19} w={700} anchor="start" fill={SEC} o={linkO}>this link only</Txt>
          </g>
        )
      })()}
      {hopO > 0.001 && <g opacity={hopO}><Dev type="router" x={P ? 330 : 700} y={P ? 110 : 176} s={0.5} /><Txt x={P ? 360 : 730} y={P ? 116 : 182} s={19} w={800} anchor="start">next hop</Txt></g>}
      <LabStrip P={P} x={P ? 24 : 40} y={P ? 150 : 84} w={P ? 492 : 880} h={P ? 50 : 60} lab="23" text="R1's FE80:: appears by itself" o={labO} p={tp(A, 'twentythree1', 'Lab 23 · R1\'s FE80:: appears by itself', 0, 36)} />
      {/* b2 the two chips */}
      {chipsO > 0.001 && (P
        ? <g opacity={chipsO}>
          <Tag x={270} y={96} text={`${ipO > 0.5 ? '169.254.x.x · ' : ''}APIPA${failO > 0.5 ? ' · DHCP failed' : ''}`} fixedW={tagW('169.254.x.x · APIPA · DHCP failed', 19)} s={19} o={apO} red={failO > 0.5 ? 'DHCP failed' : undefined} />
          <Tag x={270} y={140} text={`fe80:: · link-local${normO > 0.5 ? ' · normal ✓' : ''}`} fixedW={tagW('fe80:: · link-local · normal ✓', 19)} s={19} o={normO} />
          <Txt x={270} y={184} s={19} w={700} fill={SEC} o={alwO}>always there</Txt>
        </g>
        : <g opacity={chipsO}>
          <Tag x={300} y={100} text={ipO > 0.5 ? '169.254.x.x · APIPA' : 'APIPA'} fixedW={tagW('169.254.x.x · APIPA', 20)} s={20} o={apO} />
          <Txt x={300} y={138} s={19} w={800} fill={FAULT_TEXT} o={failO}>DHCP failed</Txt>
          <Tag x={660} y={100} text="fe80:: · link-local" s={20} o={normO} />
          <Txt x={660} y={138} s={19} w={800} o={normO}>{`normal ✓${alwO > 0.5 ? ' · always there' : ''}`}</Txt>
        </g>)}
      {/* b7 the trap rows */}
      {t1 > 0.001 && (() => {
        const s = P ? 20 : 22, x = P ? 24 : 60
        const y1 = P ? 96 : 100, y2 = P ? 152 : 140
        const a1 = 'fe80::5a1:2bff:fe3c:1', a2 = '2001:db8:0:fe80::1:abcd'
        const cw = s * 0.6
        const i2 = a2.indexOf('fe80')
        return (
          <g>
            <g opacity={t1}>
              <MonoLine x={x} y={y1} text={a1} s={s} anchor="start" />
              <path d={`M ${x} ${y1 + 6} L ${x} ${y1 + 11} L ${x + 4 * cw} ${y1 + 11} L ${x + 4 * cw} ${y1 + 6}`} fill="none" stroke={PRI} strokeWidth="2.2" />
              {t3 > 0.001 && <g opacity={t3}><OkDot x={x + mw(a1, s) + 24} y={y1 - 7} r={10} /><Txt x={x + mw(a1, s) + 40} y={y1} s={19} w={800} anchor="start">link-local</Txt></g>}
            </g>
            {t2 > 0.001 && <g opacity={t2}>
              <MonoLine x={x} y={y2} text={a2} s={s} anchor="start" />
              <rect x={x + i2 * cw - 3} y={y2 - s * 0.85} width={4 * cw + 6} height={s * 1.15} rx="5" fill="none" stroke={WARN} strokeWidth="2.6" />
              <XBadge x={x + mw(a2, s) + 24} y={y2 - 7} s={0.55} tone="neutral" />
              <Txt x={x + mw(a2, s) + 40} y={y2} s={19} w={800} anchor="start">not link-local</Txt>
            </g>}
          </g>
        )
      })()}
    </g>
  )
}

// ====================================================================================================================
// 17 · no-broadcast (ipv6-ndp) — LanMap 'mini' (nothing scaled or slid) + a MsgLadder in the right / lower lane
// ====================================================================================================================
function IPv6Ndp({ A, P }) {
  const t = A.t, R = A.reduced
  const LG = lanGeo(P, 'mini')
  const nd = id => LG.nodes[id]
  const devs = ['R1', 'SW1', 'FrontDesk', 'ExamRoom', 'Records']
  // map brightness: 35% → full on «shout»; «only» dims all but Records
  const mapO = mix(0.35, 1, A.p('shout0', 0.4))
  const onlyK = A.p('only2', 0.3) * (1 - A.p('answers3', 0.3))
  const nodes = {}
  devs.forEach(id => { nodes[id] = { o: id === 'Records' ? 1 : 1 - 0.65 * onlyK, hi: id === 'Records' ? onlyK + pulse(A.since('only2'), 1.0) : 0 } })
  nodes.Records.addr = '…:1::10'
  nodes.Records.addrO = A.p('end2', 0.3)
  nodes.Records.addrHi = pulse(A.since('end2'), 1.4) + A.p('digits2', 0.3) * (1 - A.p('answers3', 0.3))
  nodes.ExamRoom.hi = (nodes.ExamRoom.hi || 0) + A.p('checks4', 0.3) * 0.6
  // top lane: "broadcast?" → NDP chip (b2) → ghost all-nodes chip (phone, 2.5 s) → NDP chip
  const bcO = A.p('missing0', 0.3) * (1 - A.p('examroom2', 0.3))
  // b0 chips
  const chipsO = 1 - A.p('arp1', 0.3)
  const uO = A.p('unicast0', 0.3), mO = A.p('multicast0', 0.3), aO = A.p('anycast0', 0.3), bO = A.p('nobc', 0.3)
  // rings
  const ex = nd('ExamRoom'), rec = nd('Records'), r1 = nd('R1'), fd = nd('FrontDesk')
  // the broadcast ring reaches every device (R1 is ≈ 145 from ExamRoom) and stays ≥ 24 inside the frame
  const bigR = 150
  const shoutP = A.p('shout0', 1.0, 0, lin)
  const shoutStrike = A.p('shout0', 0.4, 1.1) * (1 - A.p('arp1', 0.3))
  const grpP = A.p('group0', 0.9, 0, easeInOut)
  const grpO = A.p('group0', 0.2) * (1 - A.p('arp1', 0.3))
  const arpRing = A.p('arp3', 1.0, 0, lin)
  const arpO = A.p('arp3', 0.2) * (1 - A.p('more4', 0.3))
  const qO = A.p('question3', 0.3) * (1 - A.p('more4', 0.3))
  const raRing = A.p('announce4', 1.0, 0, lin)
  const rsP = A.p('ask4', 0.9, 0, easeInOut)
  // b1 ARP → NDP chip
  const arpChip = A.p('arp1', 0.3)
  const isNdp = A.on('ndp1')
  const ndpAmber = isNdp ? 1 - A.p('ndp1', 0.4, 1.0) : 0
  const icmpO = A.p('icmpv61', 0.3) * (1 - A.p('examroom2', 0.3))
  const pingO = A.p('ping1', 0.3) * (1 - A.p('examroom2', 0.3))
  const toTop = A.p('examroom2', 0.6, 0, easeInOut)
  const ghostTop = P ? A.p('allnodes', 0.3) * (1 - A.p('allnodes', 0.3, 2.5)) : 0
  const chipText = isNdp ? 'NDP · Neighbor Discovery' : 'ARP'
  const chipFrom = P ? [270, 330] : [690, 170]
  const chipW = tagW(chipText, P ? 19 : 20)
  const chipTo = P ? [506 - chipW / 2, 46] : [920 - chipW / 2, 46]
  const chipXY = [mix(chipFrom[0], chipTo[0], toTop), mix(chipFrom[1], chipTo[1], toTop)]
  // the ladder
  const ladO = A.p('examroom2', 0.4)
  const lad = P ? { xs: [120, 420], top: 380, pitch: 68, headY: 316 } : { xs: [560, 840], top: 170, pitch: 90, headY: 110 }
  const ns = A.p('solicitation2', 0.8, 0, lin)
  const na = A.p('answers3', 0.8, 0, lin)
  const macO = A.p('mac2', 0.3)
  const mcTag = A.p('multicast2', 0.3) * (P ? 1 - A.p('starts2', 0.3) : 1)
  const subP = tp(A, 'starts2', 'to ff02::1:ff00:10', 0, 18)
  const ffG = A.p('ff', 0.3) * (1 - A.p('answers3', 0.3))
  const dgG = A.p('digits2', 0.3) * (1 - A.p('answers3', 0.3))
  const ghostO = P ? 0 : A.p('allnodes', 0.3) * (1 - A.p('answers3', 0.3))
  const naSub = tp(A, 'unicast3', 'unicast · here\'s my MAC', 0, 26)
  const labO = A.p('twentythree3', 0.3) * (1 - A.p('more4', 0.3))
  const lifeTo = P ? 470 : 290
  // b4 list
  const listTitle = A.p('more4', 0.3)
  const r1o = A.p('announce4', 0.3), r2o = A.p('ask4', 0.3), r2full = A.p('solicitation4', 0.3), r3o = A.p('checks4', 0.3)
  const lx = P ? 24 : 480
  const ly = P ? [504, 534, 564, 594] : [316, 352, 388, 424]
  const subY = lad.top + (P ? 26 : 28)
  const subX = (lad.xs[0] + lad.xs[1]) / 2
  const subTxt = 'to ff02::1:ff00:10'
  const sx0 = subX - mw(subTxt, 19) / 2
  return (
    <g data-obj="ndp">
      {/* the map */}
      <LanMap P={P} t={t} reduced={R} layout="mini" o={mapO} nodes={nodes} pings={[
        { path: ['ExamRoom', 'SW1', 'Records'], p: A.p('solicitation2', 1.2, 0, easeInOut), label: 'NS', ok: null, o: A.p('solicitation2', 0.2) * (1 - A.p('solicitation2', 0.4, 1.6)) },
        ...['FrontDesk', 'R1', 'Records'].map(id => ({ path: id === 'R1' ? ['ExamRoom', 'SW1', 'R1'] : ['ExamRoom', 'SW1', id], p: A.p('arp3', 1.0, 0, easeInOut), label: 'ARP', ok: null, o: A.p('arp3', 0.2) * (1 - A.p('arp3', 0.4, 1.5)) })),
      ]} />
      {/* rings on the map */}
      {shoutP > 0.001 && shoutStrike < 0.999 && <RingP x={ex[0]} y={ex[1]} r0={20} r1={bigR} p={Math.min(0.98, shoutP)} o={1 - A.p('arp1', 0.3)} />}
      {shoutStrike > 0.001 && (
        <g opacity={shoutStrike}>
          <circle cx={ex[0]} cy={ex[1]} r={bigR * 0.6} fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="7 6" />
          <line x1={ex[0] - bigR * 0.5} y1={ex[1] + bigR * 0.32} x2={ex[0] + bigR * 0.5} y2={ex[1] - bigR * 0.32} stroke={PRI} strokeWidth="3" />
          <XBadge x={ex[0] - bigR * 0.5} y={ex[1] + bigR * 0.32} s={0.6} tone="neutral" />
        </g>
      )}
      {grpO > 0.001 && (() => {
        const x = mix(ex[0], rec[0], grpP), y = mix(ex[1], rec[1], grpP) - Math.sin(Math.PI * grpP) * 26
        return <g opacity={grpO}><circle cx={x} cy={y} r={14} fill="none" stroke={WARN} strokeWidth="3" />{grpP > 0.95 && <circle cx={rec[0]} cy={rec[1]} r={30} fill={WARN} opacity={0.25} />}</g>
      })()}
      {arpO > 0.001 && <RingP x={ex[0]} y={ex[1]} r0={20} r1={bigR} p={Math.min(0.98, arpRing)} o={arpO * 0.6} />}
      {A.on('arp3') && <Txt x={P ? 40 : 44} y={P ? 292 : 316} s={19} w={800} anchor="start" fill={WARN} o={A.p('arp3', 0.3) * (1 - A.p('more4', 0.3))}>ARP: everyone reads</Txt>}
      {qO > 0.001 && ['R1', 'FrontDesk', 'Records'].map(id => <Txt key={id} x={nd(id)[0] + (id === 'R1' ? -34 : 22)} y={nd(id)[1] - (id === 'R1' && P ? -8 : 22)} s={22} w={900} fill={WARN} o={qO}>?</Txt>)}
      {raRing > 0.001 && raRing < 0.999 && (() => {
        // the router advertisement spreads from R1 down over the LAN (its centre slides to SW1 so the ring stays in frame)
        const sw = nd('SW1')
        return <RingP x={r1[0]} y={mix(r1[1], sw[1], raRing)} r0={18} r1={P ? 118 : 128} p={raRing} c={WARN} />
      })()}
      {rsP > 0.001 && rsP < 0.999 && <circle cx={mix(fd[0], r1[0], rsP)} cy={mix(fd[1] - 20, r1[1] + 20, rsP)} r="7" fill={WARN} />}
      {r2full > 0.001 && rsP >= 0.999 && <circle cx={r1[0]} cy={r1[1]} r={28} fill={WARN} opacity={0.2 * (1 - A.p('checks4', 0.3))} />}
      {r3o > 0.001 && <OkDot x={ex[0] + 26} y={ex[1] - 26} r={10} o={r3o} />}
      {/* top lane */}
      <Tag x={P ? 506 : 480} y={46} anchor={P ? 'end' : 'middle'} text="broadcast?" s={P ? 19 : 20} o={bcO} />
      {/* b0 the four delivery chips */}
      {chipsO > 0.001 && (P
        ? <g opacity={chipsO}>
          <Tag x={24} y={330} anchor="start" text="unicast ✓" s={19} o={uO} />
          <Tag x={24} y={368} anchor="start" text="multicast ✓" s={19} o={mO} />
          <Tag x={24} y={406} anchor="start" text="anycast ✓" s={19} o={aO} />
          <g opacity={bO}><Tag x={24} y={444} anchor="start" text="broadcast" s={19} /><XBadge x={24 + tagW('broadcast', 19) + 18} y={444} s={0.6} tone="neutral" /></g>
        </g>
        : <g opacity={chipsO}>
          <Tag x={480} y={120} anchor="start" text="unicast ✓" s={19} o={uO} />
          <Tag x={614} y={120} anchor="start" text="multicast ✓" s={19} o={mO} />
          <Tag x={769} y={120} anchor="start" text="anycast ✓" s={19} o={aO} />
          <g opacity={bO}><Tag x={480} y={164} anchor="start" text="broadcast" s={19} /><XBadge x={480 + tagW('broadcast', 19) + 18} y={164} s={0.6} tone="neutral" /></g>
        </g>)}
      {/* b1 the ARP → NDP chip (moves to the top lane on «ExamRoom») */}
      {arpChip > 0.001 && (
        <g opacity={arpChip * (1 - ghostTop)}>
          <Tag x={chipXY[0]} y={chipXY[1]} text={chipText} s={P ? 19 : 20} warn={ndpAmber > 0.5} glow={ndpAmber} />
          <Txt x={chipFrom[0]} y={chipFrom[1] + 36} s={19} w={700} fill={SEC} o={icmpO}>runs on ICMPv6</Txt>
          {pingO > 0.001 && <g opacity={pingO}><StoryGlyph kind="prompt" x={chipFrom[0] + chipW / 2 + 34} y={chipFrom[1]} s={1} c={SEC} /></g>}
        </g>
      )}
      {P && ghostTop > 0.001 && <g opacity={ghostTop}><Tag x={506} y={46} anchor="end" text="ff02::1 · all nodes" mono s={19} dash /><Txt x={506 - tagW('ff02::1 · all nodes', 19, true) - 16} y={53} s={22} w={900} fill={WARN}>≠</Txt></g>}
      {/* the ladder */}
      {ladO > 0.001 && (
        <MsgLadder P={P} t={t} reduced={R} xs={lad.xs} top={lad.top} pitch={lad.pitch} headY={lad.headY} lifeTo={lifeTo} o={ladO}
          actors={[{ name: 'ExamRoom', sub: macO > 0.5 ? 'MAC of Records?' : undefined }, { name: 'Records' }]}
          rows={[
            { label: 'Neighbor Solicitation', dir: 1, p: ns, o: ns > 0.001 ? 1 : 0 },
            { label: 'Neighbor Advertisement', dir: -1, p: na, o: na > 0.001 ? 1 : 0 },
          ]}>
          {mcTag > 0.001 && (P
            ? <Txt x={subX} y={subY} s={19} w={700} fill={SEC} o={mcTag}>multicast</Txt>
            : <Tag x={500} y={lad.top} text="multicast" s={19} o={mcTag} />)}
          {subP > 0.001 && <g>
            <MonoLine x={sx0} y={subY} text={subTxt} s={19} p={subP} anchor="start" glow={[[10, 13, ffG], [13, 18, dgG]]} />
          </g>}
          {dgG > 0.001 && <path d={P ? `M ${sx0 + 15.5 * 19 * 0.6} ${subY + 6} Q 380 330 ${rec[0] + 34} ${LG.addrY - 6}` : `M ${sx0 + 18 * 19 * 0.6 - textW('Records last 6 hex digits', 19) - 8} ${subY + 46} Q 420 ${subY + 46} ${rec[0] + 34} ${LG.addrY - 6}`} fill="none" stroke={WARN} strokeWidth="1.8" strokeDasharray="5 4" opacity={dgG} />}
          {ghostO > 0.001 && <g opacity={ghostO}><Tag x={700} y={286} text="ff02::1 · all nodes" mono s={19} dash /><Txt x={700 - tagW('ff02::1 · all nodes', 19, true) / 2 - 16} y={293} s={22} w={900} fill={WARN}>≠</Txt></g>}
          {/* «digits»: where FF ends and Records' digits begin */}
          {dgG > 0.001 && (() => {
            const cw = 19 * 0.6, a0 = sx0 + 3 * cw, a1 = sx0 + 13 * cw, b0 = sx0 + 13 * cw + 3, b1 = sx0 + 18 * cw
            const by = subY + 7
            return (
              <g opacity={dgG}>
                <path d={`M ${a0 + 1} ${by} L ${a0 + 1} ${by + 6} L ${a1 - 2} ${by + 6} L ${a1 - 2} ${by}`} fill="none" stroke={PRI} strokeWidth="2" />
                <path d={`M ${b0} ${by} L ${b0} ${by + 6} L ${b1} ${by + 6} L ${b1} ${by}`} fill="none" stroke={WARN} strokeWidth="2.4" />
                <Lt x={(a0 + a1) / 2} y={subY + 30} s={19} w={800}>fixed</Lt>
                <Lt x={b1} y={subY + 52} s={19} w={800} anchor="end">{'Records\' last 6 hex digits'}</Lt>
              </g>
            )
          })()}
          {naSub > 0.001 && <Txt x={subX} y={lad.top + lad.pitch + (P ? 26 : 28)} s={19} w={700} fill={SEC}>{typ('unicast · here\'s my MAC', naSub)}</Txt>}
        </MsgLadder>
      )}
      <LabStrip P={P} x={P ? 24 : 60} y={P ? 576 : 452} w={P ? 492 : 840} lab="23" text="step 5: NDP in Simulation" o={labO} p={tp(A, 'twentythree3', 'Lab 23 · step 5: NDP in Simulation', 0, 36)} />
      {/* b4 NDP does more */}
      {listTitle > 0.001 && (
        <g>
          <Txt x={lx} y={ly[0]} s={20} w={900} anchor="start" o={listTitle}>NDP does more</Txt>
          <Txt x={lx} y={ly[1]} s={19} w={800} anchor="start" o={r1o}>Router Advertisement · routers announce</Txt>
          <Txt x={lx} y={ly[2]} s={19} w={800} anchor="start" o={r2o}>{`Router Solicitation${r2full > 0.5 ? ' · hosts ask' : ''}`}</Txt>
          <g opacity={r3o}><Txt x={lx} y={ly[3]} s={19} w={800} anchor="start">duplicate address check</Txt><OkDot x={lx + textW('duplicate address check', 19) + 22} y={ly[3] - 7} r={10} /></g>
        </g>
      )}
    </g>
  )
}

registerAnims({
  'ipv6-why': IPv6Why,
  'hex-digits': HexDigits,
  'hex-shorten': HexShorten,
  'hex-expand': HexExpand,
  'ipv6-prefix': IPv6Prefix,
  'ipv6-types': IPv6Types,
  'ipv6-ndp': IPv6Ndp,
})
