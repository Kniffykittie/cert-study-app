'use client'
// Chapter 2.1 Part 2 scenes, file c: open, contains, longest, ad, metric.
// Source of truth: docs/video-plans/network-plus-2-1b.md (APPROVED v3), the scenes' SHOW / Phone lines, + Part 1's shared sections
// (docs/video-plans/network-plus-2-1.md: Conventions, "Shared components (np-2-1.js) — reconciled", the Scenes → Files
// split). Cue keys come from ch-2-1b-lesson.js. Shared drawings: np-2-1.js (routerGeo + ClinicRouters, RouteTable, AdLadder;
// the scratchpad l21/shared_report.md has every prop as built), np-1-5.js (Whiteboard card), np-1-2.js (Glyph), KIT.
// Drawings that live here:
// - RulesRail: the three rule chips in the top lane (contains → metric)
// - NestBars (+ nestGeo, addrX): HQ's three routes as address ranges drawn to scale on 10.1.0.0 → 10.1.4.0, with markers
// - RuleFunnel: the three rules as stacked filter bars, candidate chips dropping through
// - WB_DECK_21B + Board21B (EXPORTED for np-2-1e.js's final): Dana's whiteboard for Part 2. Board21B wraps np-1-5's
//   WbCard: each card gets its number badge in the left stripe, a story glyph top-right (it fades as `done` rises, where
//   the ✓ lands), its own sub lines (per-line fault colour, typing, retyping, a tag after a line) and a dashed
//   "outline" state (the empty slot with its number). Use Board21B, not Whiteboard, so the numbers and glyphs come along.
// Scene components (registered at the bottom): rs-open, rs-contains, rs-longest, rs-ad, rs-metric.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Lt, Dev } from '@/components/guide/lessonAnims/np-1-6'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { WbCard, wbGeo } from '@/components/guide/lessonAnims/np-1-5'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { ClinicRouters, routerGeo, RouteTable, routeTableGeo, AdLadder, adLadderGeo } from '@/components/guide/lessonAnims/np-2-1'

const { Txt, XBadge, Burst, Check, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', OK = 'var(--success)'
const FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', BLUE = 'var(--accent-blue)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const CW = 19 * 0.6
const dflt = (v, d = 1) => (v == null ? d : v)
const lin = x => x
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (t, s) => textW(t, s) * 1.12
const monoW = (t, s = 19) => String(t ?? '').length * s * 0.6
// a one-shot 0 → 1 → 0 bump; safe for since() = ±Infinity
const pulse = (s, dur = 0.9) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
// typing progress for a text (≈ 24 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0, rate = 24) => A.p(key, Math.max(0.35, String(text || '').length / rate), delay, lin)
// on after `key`, off after `off` (both fades 0.35 s)
const between = (A, key, off, d = 0.35) => A.p(key, d) * (off ? 1 - A.p(off, d) : 1)
// a window of `hold` seconds after a cue (fades 0.3 in / out); 0 outside its beat
const hold = (A, key, dur = 1.8) => { const s = A.since(key); return Number.isFinite(s) && s >= 0 ? clamp(s / 0.3) * clamp((dur - s) / 0.3) : 0 }

// ====================================================================================================================
// small shared pieces
// ====================================================================================================================
// a rounded label pill (warn = amber outline + text; dash = dashed; mono; glow = amber halo pop)
function Tag({ x, y, text = '', anchor = 'middle', s = 19, o = 1, p = 1, warn, glow = 0, mono, dash, fill = 'var(--surface)', tcol, w, c, h }) {
  if (o <= 0.001) return null
  const shown = typ(text, p)
  const W = w ?? Math.max(40, (mono ? monoW(text, s) : boldW(text, s)) + 26), H = h ?? s + 13
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const gk = clamp(glow)
  const parts = shown.split('✓')
  return (
    <g opacity={o} data-obj="tag">
      {gk > 0.001 && <rect x={x0 - 5 - 3 * gk} y={y - H / 2 - 5 - 3 * gk} width={W + 10 + 6 * gk} height={H + 10 + 6 * gk} rx={(H + 16) / 2} fill={WARN} opacity={0.32 * gk} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={fill} stroke={warn ? WARN : c || SEC} strokeWidth={warn ? 2.6 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      <text x={x0 + W / 2} y={y + s * 0.36} fontSize={s} fontWeight={mono ? 700 : 800} textAnchor="middle" fill={tcol || (warn ? WARN : PRI)} fontFamily={mono ? MONO : undefined} xmlSpace="preserve">
        {parts.map((q, i) => <tspan key={i}>{i > 0 && <tspan fill={OK}>✓</tspan>}{q}</tspan>)}
      </text>
    </g>
  )
}
// a packet chip: blue-tinted rounded rect, mono address text (typing); glow = a halo pop
function PktTag({ x, y, text, anchor = 'middle', o = 1, p = 1, glow = 0, mono = true, w }) {
  if (o <= 0.001) return null
  const W = w ?? (mono ? monoW(text) : boldW(text, 19)) + 26, H = 32
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const gk = clamp(glow)
  return (
    <g opacity={o} data-obj="packet">
      {gk > 0.001 && <rect x={x0 - 6 - 3 * gk} y={y - H / 2 - 6 - 3 * gk} width={W + 12 + 6 * gk} height={H + 12 + 6 * gk} rx="14" fill={BLUE} opacity={0.3 * gk} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx="9" fill={tint(BLUE, 22)} stroke={BLUE} strokeWidth="2.2" />
      <text x={x0 + W / 2} y={y + 7} fontSize="19" fontWeight={mono ? 700 : 800} textAnchor="middle" fill={PRI} fontFamily={mono ? MONO : undefined}>{typ(text, p)}</text>
    </g>
  )
}
// ✓ disc
function OkDot({ x, y, r = 9, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${r / 10})`} data-obj="ok">
      <circle r="10" fill={OK} stroke="var(--background)" strokeWidth="1.5" />
      <path d="M -4.5 0 L -1 3.8 L 5 -3.8" fill="none" stroke="var(--background)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// a "?" disc
function QDisc({ x, y, o = 1, glow = 0, r = 17 }) {
  if (o <= 0.001) return null
  const gk = clamp(glow)
  return (
    <g opacity={o} data-obj="question">
      {gk > 0.001 && <circle cx={x} cy={y} r={r + 6 + 4 * gk} fill={WARN} opacity={0.3 * gk} />}
      <circle cx={x} cy={y} r={r} fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      <Txt x={x} y={y + 8} s={22} w={900}>?</Txt>
    </g>
  )
}
// the union span of a row's fields in a RouteTable (geo from routeTableGeo)
function spanU(G, i, keys) {
  let x0 = Infinity, x1 = -Infinity, y = null
  for (const k of keys) { const s = G.span(i, k); if (s) { x0 = Math.min(x0, s.x0); x1 = Math.max(x1, s.x1); y = s.y } }
  return y == null ? null : { x0, x1, y }
}
// a soft glow (amber fill, with a small halo pop) behind a row's fields; drawn OVER the card at 0.32, so the text stays readable
function FieldGlow({ G, i, keys, k, c = WARN }) {
  if (!(k > 0.001)) return null
  const s = spanU(G, i, keys)
  if (!s) return null
  const pad = 4 + 2 * k
  // a box that starts at the "/" never covers the digit before it
  const padL = keys[0] === 'len' ? 0 : pad
  return <rect x={s.x0 - padL} y={s.y - 19 * 0.86 - pad} width={s.x1 - s.x0 + padL + pad} height={19 * 1.22 + 2 * pad} rx="6" fill={c} opacity={0.32 * clamp(k)} />
}
// a ring around a row's fields (scene-level, for spans the shared ring can't join: "10.1.0.0/22" as one box)
function FieldRing({ G, i, keys, o = 1, warn }) {
  if (!(o > 0.001)) return null
  const s = spanU(G, i, keys)
  if (!s) return null
  const padL = keys[0] === 'len' ? 0 : 3
  return <rect x={s.x0 - padL} y={s.y - 19 * 0.86 - 1} width={s.x1 - s.x0 + padL + 3} height={19 * 1.22 + 2} rx="5" fill="none" stroke={warn ? WARN : PRI} strokeWidth="2.2" opacity={o} />
}
// a whole-row soft band (≥ 0.4 s glows)
function RowGlow({ G, idx, k, c = WARN }) {
  if (!(k > 0.001)) return null
  const [x0, y0, x1, y1] = G.rowRect(idx)
  return <rect x={x0 - 2 * k} y={y0 - 2 * k} width={x1 - x0 + 4 * k} height={y1 - y0 + 4 * k} rx="7" fill={c} opacity={0.26 * clamp(k)} />
}
// the "=" brace joining two rows at the card's right (an "=" beside a bracket)
function EqBrace({ x, y0, y1, o = 1, k = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="equal brace">
      {k > 0.001 && <rect x={x - 6} y={y0 - 4} width={40} height={y1 - y0 + 8} rx="10" fill={WARN} opacity={0.28 * k} />}
      <path d={`M ${x} ${y0} L ${x + 8} ${y0} L ${x + 8} ${y1} L ${x} ${y1}`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
      <Txt x={x + 22} y={(y0 + y1) / 2 + 8} s={22} w={900}>=</Txt>
    </g>
  )
}
// candidate ✓ dots at the rows' left edge
function CandDots({ G, idxs, os, P }) {
  return idxs.map((idx, n) => <OkDot key={n} x={G.x + (P ? 7 : 13)} y={G.base(idx) - 6} r={P ? 6 : 8} o={os[n]} />)
}
// a small glyph at (x, y), scale s (np-1-2 Glyph)
const GlyphAt = ({ kind, x, y, s = 1, o = 1, c = SEC }) => (o > 0.001 ? <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Glyph kind={kind} c={c} /></g> : null)

// ====================================================================================================================
// RulesRail — the three rule chips in the top lane
// ====================================================================================================================
// RulesRail({ P, chips: [{ o, solid (0..1: dashed → solid outline), lit (0..1: the text types), text, textP, glow, dim }], o })
// Desktop 280 × 40 at x 40 / 340 / 640, y 26 (20 / 800); phone 160 × 36 at x 24 / 190 / 356, y 26 (19 / 800). The number
// sits in a disc at the chip's left from the first frame; the label types after it.
export const RAIL_TEXT = { d: ['Longest prefix', 'Lowest AD', 'Lowest metric'], p: ['Prefix', 'AD', 'Metric'] }
export function railGeo(P) {
  return P ? { xs: [24, 190, 356], y: 26, w: 160, h: 36, s: 19 } : { xs: [40, 340, 640], y: 26, w: 280, h: 40, s: 20 }
}
export function RulesRail({ P, chips = [], o = 1 }) {
  if (o <= 0.001) return null
  const G = railGeo(P)
  return (
    <g opacity={o} data-obj="rules rail">
      {G.xs.map((x, i) => {
        const c = chips[i] || {}
        const co = dflt(c.o)
        if (co <= 0.001) return null
        const solid = clamp(dflt(c.solid, 0)), lit = clamp(dflt(c.lit, 0)), gk = clamp(dflt(c.glow, 0))
        const dim = clamp(dflt(c.dim, 0))
        const text = c.text ?? RAIL_TEXT[P ? 'p' : 'd'][i]
        const cy = G.y + G.h / 2
        const k = Math.max(solid, lit)
        return (
          <g key={i} opacity={co * (1 - 0.4 * dim)}>
            {gk > 0.001 && <rect x={x - 5 - 4 * gk} y={G.y - 5 - 4 * gk} width={G.w + 10 + 8 * gk} height={G.h + 10 + 8 * gk} rx={(G.h + 18) / 2} fill={WARN} opacity={0.32 * gk} />}
            <rect x={x} y={G.y} width={G.w} height={G.h} rx={G.h / 2} fill={lit > 0.001 ? 'var(--surface)' : 'none'} stroke={SEC} strokeWidth="2" strokeDasharray="6 5" opacity={1 - k} />
            <rect x={x} y={G.y} width={G.w} height={G.h} rx={G.h / 2} fill="var(--surface)" stroke={lit > 0.5 ? PRI : SEC} strokeWidth={lit > 0.5 ? 2.4 : 2} opacity={k} />
            <circle cx={x + G.h / 2 + 2} cy={cy} r={G.h / 2 - 6} fill={lit > 0.5 ? PRI : 'none'} stroke={lit > 0.5 ? PRI : SEC} strokeWidth="2" />
            <Txt x={x + G.h / 2 + 2} y={cy + G.s * 0.36} s={G.s} w={800} fill={lit > 0.5 ? 'var(--background)' : PRI}>{String(i + 1)}</Txt>
            {lit > 0.001 && <Txt x={x + G.h + 8} y={cy + G.s * 0.36} s={G.s} w={800} anchor="start">{typ(text, dflt(c.textP, lit))}</Txt>}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// NestBars — HQ's routes as ranges, to scale on 10.1.0.0 → 10.1.4.0
// ====================================================================================================================
// nestGeo(P) → axis, bars { b0, b22, b24: { x0, x1, y } } (y = centre), bar height, tick labels, marker tag rows.
// addrX(G, '10.1.2.5') → the x of an address on the axis (10.1.2.5 → 50.5 %, 10.1.3.9 → 75.9 %), computed, never typed.
export function nestGeo(P) {
  const G = P
    ? { ax0: 60, ax1: 480, axY: 500, tickY: 524, h: 26, textY: 460, tagY: 308, tag3: [506, 284], ticks: ['10.1.0', '10.1.1', '10.1.2', '10.1.3', '10.1.4'], b0: [24, 516, 330], b22y: 380, b24y: 428, m3x: 506, globe: [452, 425], ext: 512 }
    : { ax0: 140, ax1: 860, axY: 470, tickY: 494, h: 30, tagY: 296, tag3: [900, 300], ticks: ['10.1.0.0', '10.1.1.0', '10.1.2.0', '10.1.3.0', '10.1.4.0'], b0: [60, 900, 320], b22y: 370, b24y: 420, m3x: 896, globe: [856, 440], ext: 912 }
  const ax = off => G.ax0 + ((G.ax1 - G.ax0) * off) / 1024
  G.ax = ax
  G.bars = { b0: { x0: G.b0[0], x1: G.b0[1], y: G.b0[2] }, b22: { x0: ax(0), x1: ax(1024), y: G.b22y }, b24: { x0: ax(512), x1: ax(768), y: G.b24y } }
  return G
}
export function addrX(G, addr) {
  const q = String(addr).split('.').map(Number)
  return G.ax((q[2] - 0) * 256 + q[3])
}
// NestBars({ P, o, axisO, axisP, ticksO, bars: { b0 | b22 | b24: { o, p (draw 0..1), hi, text, textP, textO, pulse } },
//   guides (0..1: the /24's dashed guide lines up to the /22), markers: [{ at | off (true = marker 3, off the right end),
//   o, p (the line draws top → bottom), tag, tagP, checks: { b0, b22, b24 } (0..1), miss (0..1: neutral ✕ on the /24 row),
//   glow }], globe (0..1) })
// Desktop range texts: /22 start-anchored inside its bar at its left end, /24 end-anchored left of its bar, /0 inside at its
// left; phone: /0 inside its bar, the /22 and /24 texts one at a time in the lane y 460 (pass `laneText`).
export function NestBars({ P, o = 1, axisO = 1, axisP = 1, bars = {}, guides = 0, markers = [], globe = 0, laneText, scan = 0 }) {
  if (o <= 0.001) return null
  const G = nestGeo(P)
  const H = G.h
  const els = []
  // axis + ticks
  if (axisO > 0.001) {
    const ap = clamp(axisP)
    els.push(<line key="ax" x1={G.ax0} y1={G.axY} x2={mix(G.ax0, G.ax1, ap)} y2={G.axY} stroke={SEC} strokeWidth="3" strokeLinecap="round" opacity={axisO} />)
    G.ticks.forEach((t, i) => {
      const x = G.ax(256 * i)
      if (i / 4 > ap + 0.001) return
      els.push(
        <g key={`tk${i}`} opacity={axisO}>
          <line x1={x} y1={G.axY - 7} x2={x} y2={G.axY + 7} stroke={SEC} strokeWidth="2.4" />
          <Txt x={x} y={G.tickY} s={19} w={700} mono fill={SEC}>{t}</Txt>
        </g>,
      )
    })
  }
  // bars
  const order = ['b0', 'b22', 'b24']
  order.forEach(id => {
    const B = bars[id]
    if (!B) return
    const bo = dflt(B.o), bp = clamp(dflt(B.p))
    if (bo <= 0.001 || bp <= 0.001) return
    const g = G.bars[id]
    const arrows = id === 'b0'
    const head = P ? 14 : 16
    const bx0 = arrows ? g.x0 + head : g.x0, bx1 = arrows ? g.x1 - head : g.x1
    const w = (bx1 - bx0) * bp
    const hk = clamp(dflt(B.hi, 0)), pk = clamp(dflt(B.pulse, 0))
    const y0 = g.y - H / 2
    els.push(
      <g key={id} opacity={bo} data-obj={`bar ${id}`}>
        {(hk > 0.001 || pk > 0.001) && <rect x={bx0 - 5 - 3 * pk} y={y0 - 5 - 3 * pk} width={w + 10 + 6 * pk} height={H + 10 + 6 * pk} rx={(H + 10) / 2} fill={hk > 0.001 ? WARN : PRI} opacity={hk > 0.001 ? 0.32 * hk : 0.18 * pk} />}
        <rect x={bx0} y={y0} width={w} height={H} rx="7" fill={tint('var(--text-secondary)', 16)} stroke={SEC} strokeWidth="2" />
        {arrows && bp > 0.98 && (
          <g fill={tint('var(--text-secondary)', 16)} stroke={SEC} strokeWidth="2" strokeLinejoin="round">
            <path d={`M ${bx0 + 1} ${y0} L ${g.x0} ${g.y} L ${bx0 + 1} ${y0 + H}`} />
            <path d={`M ${bx1 - 1} ${y0} L ${g.x1} ${g.y} L ${bx1 - 1} ${y0 + H}`} />
          </g>
        )}
        {B.text && dflt(B.textO) > 0.001 && (() => {
          const ty = g.y + 7
          if (id === 'b24' && !P) return <Lt x={g.x0 - 10} y={ty} s={19} w={700} anchor="end" o={dflt(B.textO)}>{typ(B.text, dflt(B.textP))}</Lt>
          return <Txt x={bx0 + (P ? 10 : id === 'b22' ? 4 : 8)} y={ty} s={19} w={700} anchor="start" o={dflt(B.textO)}>{typ(B.text, dflt(B.textP))}</Txt>
        })()}
        {B.label && dflt(B.labelO, 1) > 0.001 && (P
          ? <Txt x={id === 'b24' ? (g.x0 + g.x1) / 2 : bx0 + 10} y={g.y + 7} s={19} w={800} anchor={id === 'b24' ? 'middle' : 'start'} mono o={dflt(B.labelO, 1) * clamp(bp * 2 - 1)}>{B.label}</Txt>
          : <Txt x={g.x0 - 10} y={g.y + 7} s={19} w={800} anchor="end" mono o={dflt(B.labelO, 1) * clamp(bp * 2 - 1)}>{B.label}</Txt>)}
      </g>,
    )
  })
  // the /24's guides up to the /22 (it sits inside)
  if (guides > 0.001 && bars.b24) {
    const g = G.bars.b24, up = G.bars.b22.y + H / 2
    els.push(
      <g key="guides" opacity={guides} stroke={PRI} strokeWidth="2" strokeDasharray="4 4">
        <line x1={g.x0} y1={g.y - H / 2} x2={g.x0} y2={mix(g.y - H / 2, up, guides)} />
        <line x1={g.x1} y1={g.y - H / 2} x2={g.x1} y2={mix(g.y - H / 2, up, guides)} />
      </g>,
    )
  }
  // a soft pulse running down the bars (longest b4)
  if (scan > 0.001 && scan < 0.999) {
    const yy = mix(G.bars.b0.y - H, G.bars.b24.y + H, scan)
    els.push(<rect key="scan" x={G.b0[0]} y={yy - 6} width={G.b0[1] - G.b0[0]} height="12" rx="6" fill={PRI} opacity={0.16 * Math.sin(Math.PI * scan)} />)
  }
  // phone lane text
  if (P && laneText && dflt(laneText.o) > 0.001) els.push(<Txt key="lane" x={270} y={G.textY} s={19} w={700} o={dflt(laneText.o)}>{typ(laneText.text, dflt(laneText.p))}</Txt>)
  // globe
  if (globe > 0.001) els.push(<GlyphAt key="globe" kind="globe" x={G.globe[0]} y={G.globe[1]} s={P ? 0.8 : 0.9} o={globe} c={PRI} />)
  // markers
  markers.forEach((m, i) => {
    const mo = dflt(m.o)
    if (mo <= 0.001) return
    const mp = clamp(dflt(m.p))
    const gk = clamp(dflt(m.glow, 0))
    const top = G.bars.b0.y - H / 2 - 6
    const C = m.checks || {}
    if (m.off) {
      const x = G.m3x
      els.push(
        <g key={`m${i}`} opacity={mo} data-obj="marker">
          <line x1={G.ax1} y1={G.axY} x2={mix(G.ax1, G.ext - 10, mp)} y2={G.axY} stroke={PRI} strokeWidth="2.6" strokeDasharray="7 5" />
          {mp > 0.98 && <path d={`M ${G.ext} ${G.axY} L ${G.ext - 12} ${G.axY - 7} L ${G.ext - 12} ${G.axY + 7} Z`} fill={PRI} />}
          {gk > 0.001 && <line x1={x} y1={G.axY} x2={x} y2={top} stroke={WARN} strokeWidth={10} opacity={0.3 * gk} strokeLinecap="round" />}
          <line x1={x} y1={G.axY} x2={x} y2={mix(G.axY, G.bars.b0.y, mp)} stroke={PRI} strokeWidth="2.4" strokeDasharray="5 4" />
          {m.tag && <Txt x={G.tag3[0]} y={G.tag3[1]} s={19} w={700} mono anchor="end" o={dflt(m.tagO, 1)}>{typ(m.tag, dflt(m.tagP))}</Txt>}
          <OkDot x={x} y={G.bars.b0.y} r={9} o={dflt(C.b0, 0)} />
        </g>,
      )
      return
    }
    const x = addrX(G, m.at)
    els.push(
      <g key={`m${i}`} opacity={mo} data-obj="marker">
        {gk > 0.001 && <line x1={x} y1={top} x2={x} y2={G.axY} stroke={WARN} strokeWidth={10} opacity={0.3 * gk} strokeLinecap="round" />}
        <line x1={x} y1={top} x2={x} y2={mix(top, G.axY, mp)} stroke={PRI} strokeWidth="2.6" />
        {mp > 0.98 && <circle cx={x} cy={G.axY} r="5" fill={PRI} />}
        {m.tag && <Lt x={x} y={G.tagY} s={19} w={700} mono o={dflt(m.tagO, 1)}>{typ(m.tag, dflt(m.tagP))}</Lt>}
        {['b0', 'b22', 'b24'].map(b => <OkDot key={b} x={x + (P ? 12 : 14)} y={G.bars[b].y} r={P ? 8 : 9} o={dflt(C[b], 0)} />)}
        {dflt(m.miss, 0) > 0.001 && <XBadge x={x + (P ? 16 : 20)} y={G.bars.b24.y} s={0.55} o={m.miss} tone="neutral" />}
      </g>,
    )
  })
  return <g opacity={o} data-obj="nest bars">{els}</g>
}

// ====================================================================================================================
// RuleFunnel — the three rules as stacked filter bars
// ====================================================================================================================
// RuleFunnel({ P, o, bars: [{ o, solid, text, textP, sub, subP }], chips: [{ text, o, drop (0..1), stop (bool), x }] })
// Desktop bars x 200–760, tops y 120 / 230 / 340, h 64 (20 / 800, subs 19 / 700); phone x 40–500, tops y 130 / 270 / 410,
// h 90 (two-line text). Candidate chips wait above bar 1; a stopped chip settles on bar 1's top edge with a neutral ✕; the
// one that passes falls through to below bar 3 with a ✓.
export const FUNNEL_TEXT = {
  d: [['1 · Longest prefix'], ['2 · Same prefix: lowest AD'], ['3 · One protocol: lowest metric']],
  p: [['1 · Longest', 'prefix'], ['2 · Same prefix:', 'lowest AD'], ['3 · One protocol:', 'lowest metric']],
}
export function funnelGeo(P) {
  return P
    ? { x0: 40, x1: 500, tops: [130, 270, 410], h: 90, wait: 100, rest: 105, pass: 548, xs: [130, 270, 410] }
    : { x0: 200, x1: 760, tops: [120, 230, 340], h: 64, wait: 92, rest: 103, pass: 438, xs: [330, 480, 630] }
}
export function RuleFunnel({ P, o = 1, bars = [], chips = [] }) {
  if (o <= 0.001) return null
  const G = funnelGeo(P)
  const fs = 20
  return (
    <g opacity={o} data-obj="rule funnel">
      {G.tops.map((top, i) => {
        const B = bars[i] || {}
        const bo = dflt(B.o)
        if (bo <= 0.001) return null
        const solid = clamp(dflt(B.solid, 0))
        const lines = FUNNEL_TEXT[P ? 'p' : 'd'][i]
        const sub = B.sub
        const nl = lines.length + (sub ? 1 : 0)
        const pitch = P ? 24 : 24
        const firstY = top + G.h / 2 - ((nl - 1) * pitch) / 2 + 7
        const total = lines.reduce((a, l) => a + l.length, 0)
        let left = Math.round(total * clamp(dflt(B.textP, 0)))
        return (
          <g key={i} opacity={bo}>
            <rect x={G.x0} y={top} width={G.x1 - G.x0} height={G.h} rx="14" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 6" opacity={1 - solid} />
            <rect x={G.x0} y={top} width={G.x1 - G.x0} height={G.h} rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" opacity={solid} />
            {lines.map((l, k) => { const sh = l.slice(0, Math.max(0, left)); left -= l.length; return sh ? <Txt key={k} x={(G.x0 + G.x1) / 2} y={firstY + k * pitch} s={fs} w={800}>{sh}</Txt> : null })}
            {sub && dflt(B.subP, 0) > 0.001 && <Txt x={(G.x0 + G.x1) / 2} y={firstY + lines.length * pitch} s={19} w={700} fill={SEC}>{typ(sub, B.subP)}</Txt>}
          </g>
        )
      })}
      {chips.map((c, i) => {
        const co = dflt(c.o)
        if (co <= 0.001) return null
        const x = c.x ?? G.xs[i]
        const d = clamp(dflt(c.drop, 0))
        const y = c.stop ? mix(G.wait, G.rest, d) : mix(G.wait, G.pass, easeInOut(d))
        const w = monoW(c.text) + 24
        return (
          <g key={`c${i}`} opacity={co * (c.stop ? 1 - 0.45 * d : 1)} data-obj="candidate">
            <rect x={x - w / 2} y={y - 15} width={w} height={30} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
            <Txt x={x} y={y + 7} s={19} w={700} mono>{c.text}</Txt>
            {c.stop && d > 0.6 && <XBadge x={x + w / 2 + 16} y={y} s={0.5} o={clamp((d - 0.6) / 0.4)} tone="neutral" />}
            {!c.stop && d > 0.95 && <OkDot x={x + w / 2 + 16} y={y} r={9} o={clamp((d - 0.95) / 0.05)} />}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// WB_DECK_21B + Board21B — Dana's whiteboard, Part 2 (exported for np-2-1e.js)
// ====================================================================================================================
// Each card: { id, n, title, lines: [{ text, fault }] (desktop sub lines), pLines (phone sub lines), glyph, answer (final b0,
// ≤ 19 characters a line on phones) }. `sub` / `pSub` mirror the lines for anything that reads np-1-5's deck format.
export const WB_DECK_21B = [
  { id: 'route', n: 1, title: 'Which route?', sub: '10.1.2.5 at HQ', lines: [{ text: '10.1.2.5 at HQ' }], glyph: 'fork', answer: ['the /24:', 'longest prefix'] },
  { id: 'backup', n: 2, title: 'Backup line', sub: ['floating route: ✓', 'PCs: no replies'], lines: [{ text: 'floating route: ✓' }, { text: 'PCs: no replies', fault: true }], glyph: 'modem', fault: true, answer: ['PAT on 192.0.2.2'] },
  { id: 'building', n: 3, title: 'New building', sub: ['3 subnets, 3 cables', '→ 1 switch, 1 cable'], lines: [{ text: '3 subnets, 3 cables' }, { text: '→ 1 switch, 1 cable' }], glyph: 'rack', answer: ['subinterfaces +', 'trunk'] },
  {
    id: 'router', n: 4, title: 'Second router', sub: ['router dies →', 'staff cut off', 'no PC changes'], pSub: ['router dies →', 'staff cut off', 'no PC changes'],
    lines: [{ text: 'router dies →', fault: true }, { text: 'staff cut off', fault: true }, { text: 'no PC changes' }],
    pLines: [{ text: 'router dies →', fault: true }, { text: 'staff cut off', fault: true }, { text: 'no PC changes' }],
    glyph: 'router', fault: true, answer: ['FHRP: VIP .1'],
  },
]
// Board21B({ P, o, frameO, tabO, deck = WB_DECK_21B, cards: [{ o (the solid card), outline (0..1: the dashed slot with its
//   number), titleP, hi, done, answer, answerP (np-1-5 WbCard props, passed through), subO: [o per line], subP: [p per
//   line], subText: [text per line] (a retype: the new text types over subP), subFault: [bool per line], subTag: { line,
//   text, o } (a 19 / 700 tag after a sub line), glyphO (default 1), glyphHi (0..1 halo), glyphX (0..1: a small red ✕ on
//   the glyph, a named fault), glyph2O (0..1: a second glyph beside the first) }] })
// Geometry: np-1-5 wbGeo (desktop board x 40–600, y 70–480, cards 262 × 170; phone x 24–516, y 70–390, cards 234 × 136).
// The number badge covers the left stripe (desktop 22 × 30, phone 18 × 28) beside the title; the glyph sits top-right
// (desktop (W − 30, 30), s 0.8; phone (W − 22, 24), s 0.65), the second one 34 / 26 units left of it.
// Phone (round 1, final b0): a taller board (y 70–530, ≈ 460 units) with 234 × 204 cards, so the answers get their own
// lines under the subs (answers at card y 132 / 158). Desktop keeps np-1-5's wbGeo.
const WB21_PHONE = {
  board: [24, 70, 492, 460], tab: [24, 44, 216, 26], cards: [[34, 96], [272, 96], [34, 312], [272, 312]], cw: 234, ch: 204,
  tx: 20, title: 32, ts: 21, sub: 60, subLh: 24, ans: [134, 160], check: [214, 24], cs: 0.75,
}
export function board21Geo(P) {
  const G = P ? WB21_PHONE : wbGeo(P)
  return { ...G, badge: P ? { w: 15, h: 28, y: 13 } : { w: 18, h: 30, y: 15 }, glyph: P ? { dx: 22, y: 24, s: 0.65, gap: 26 } : { dx: 30, y: 30, s: 0.8, gap: 34 } }
}
// the phone card (np-1-5 WbCard's look on the taller phone geometry): frame, stripe (purple once done), title 21 / 800,
// answer lines 19 / 700 and the ✓ in the top-right corner
function PhoneCard21({ G, x, y, title, titleP = 1, hi = 0, done = 0, answer = [], answerP = [] }) {
  const W = G.cw, H = G.ch
  return (
    <g transform={`translate(${x} ${y})`} data-obj={`card ${title}`}>
      {hi > 0.001 && <rect x={-5} y={-5} width={W + 10} height={H + 10} rx="12" fill={WARN} opacity={0.3 * hi} />}
      <rect x="3" y="4" width={W} height={H} rx="6" fill="var(--background)" opacity="0.5" />
      <rect width={W} height={H} rx="6" fill="var(--surface)" stroke={SEC} strokeWidth="2.5" />
      <rect width="9" height={H} rx="3" fill={done > 0.5 ? 'var(--purple-text)' : SEC} />
      <Txt x={G.tx} y={G.title} s={G.ts} w={800} anchor="start">{typ(title, titleP)}</Txt>
      {(answer || []).map((l, i) => <Txt key={i} x={G.tx} y={G.ans[i] ?? G.ans[0] + 26 * i} s={19} w={700} anchor="start">{typ(l, dflt(answerP?.[i]))}</Txt>)}
      {done > 0.001 && <Check x={G.check[0]} y={G.check[1]} s={G.cs * mix(0.6, 1, clamp(done * 1.4))} o={done} />}
    </g>
  )
}
export function Board21B({ P, o = 1, frameO = 1, tabO = 1, deck = WB_DECK_21B, cards = [] }) {
  if (o <= 0.001) return null
  const G = board21Geo(P)
  const [bx, by, bw, bh] = G.board
  return (
    <g opacity={o} data-obj="whiteboard 2.1b">
      {frameO > 0.001 && (
        <g opacity={frameO} data-obj="whiteboard">
          <rect x={bx} y={by} width={bw} height={bh} rx="10" fill={tint('var(--text-secondary)', 5)} stroke={SEC} strokeWidth="2" />
          {tabO > 0.001 && (
            <g opacity={tabO}>
              <path d={`M ${G.tab[0]} ${by} L ${G.tab[0]} ${G.tab[1] + 8} Q ${G.tab[0]} ${G.tab[1]} ${G.tab[0] + 8} ${G.tab[1]} L ${G.tab[0] + G.tab[2] - 8} ${G.tab[1]} Q ${G.tab[0] + G.tab[2]} ${G.tab[1]} ${G.tab[0] + G.tab[2]} ${G.tab[1] + 8} L ${G.tab[0] + G.tab[2]} ${by}`} fill="var(--surface)" stroke={SEC} strokeWidth="2" />
              <Txt x={G.tab[0] + 14} y={G.tab[1] + (P ? 19 : 21)} s={19} w={800} anchor="start" fill={SEC}>Dana’s whiteboard</Txt>
            </g>
          )}
        </g>
      )}
      {deck.map((d, i) => {
        const c = cards[i] || {}
        const [cx, cy] = G.cards[i]
        const W = G.cw, Hh = G.ch
        const co = dflt(c.o, 0), ol = clamp(dflt(c.outline, 0))
        const done = clamp(dflt(c.done, 0))
        const lines = (P && d.pLines) || d.lines || []
        const B = G.badge
        return (
          <g key={i} data-obj={`card ${d.n}`}>
            {ol * (1 - co) > 0.001 && (
              <g opacity={ol * (1 - co)}>
                <rect x={cx} y={cy} width={W} height={Hh} rx="6" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="8 6" />
                <rect x={cx + 6} y={cy + B.y} width={B.w} height={B.h} rx="5" fill="none" stroke={SEC} strokeWidth="2" />
                <Txt x={cx + 6 + B.w / 2} y={cy + B.y + B.h / 2 + 7} s={19} w={800} fill={SEC}>{String(d.n)}</Txt>
              </g>
            )}
            {co > 0.001 && (
              <g opacity={co}>
                {P
                  ? <PhoneCard21 G={G} x={cx} y={cy} title={d.title} titleP={dflt(c.titleP)} hi={dflt(c.hi, 0)} done={done} answer={c.answer} answerP={c.answerP} />
                  : <WbCard P={P} x={cx} y={cy} card={{ title: d.title, titleP: dflt(c.titleP), hi: dflt(c.hi, 0), done, answer: c.answer, answerP: c.answerP, o: 1 }} />}
                {/* number badge over the stripe */}
                <rect x={cx} y={cy + B.y} width={B.w} height={B.h} rx="5" fill={done > 0.5 ? 'var(--purple-text)' : SEC} />
                <Txt x={cx + B.w / 2} y={cy + B.y + B.h / 2 + 7} s={19} w={800} fill="var(--background)">{String(d.n)}</Txt>
                {/* glyphs */}
                {(() => {
                  const go = dflt(c.glyphO) * (1 - done)
                  if (go <= 0.001) return null
                  const gx = cx + W - G.glyph.dx, gy = cy + G.glyph.y
                  const gh = clamp(dflt(c.glyphHi, 0)), gX = clamp(dflt(c.glyphX, 0)), g2 = clamp(dflt(c.glyph2O, 0))
                  const r = 20 * G.glyph.s
                  return (
                    <g opacity={go}>
                      {gh > 0.001 && <circle cx={gx} cy={gy} r={r + 6 + 4 * gh} fill={WARN} opacity={0.3 * gh} />}
                      <GlyphAt kind={d.glyph} x={gx} y={gy} s={G.glyph.s} />
                      {g2 > 0.001 && <GlyphAt kind={d.glyph} x={gx - G.glyph.gap} y={gy} s={G.glyph.s} o={g2} />}
                      {gX > 0.001 && <path d={`M ${gx - 8} ${gy - 8} L ${gx + 8} ${gy + 8} M ${gx + 8} ${gy - 8} L ${gx - 8} ${gy + 8}`} stroke={FAULT} strokeWidth="3.4" strokeLinecap="round" opacity={gX} />}
                    </g>
                  )
                })()}
                {/* sub lines */}
                {lines.map((L, k) => {
                  const lo = dflt(c.subO?.[k], 0)
                  if (lo <= 0.001) return null
                  const text = c.subText?.[k] ?? L.text
                  const fault = c.subFault?.[k] ?? L.fault
                  const shown = typ(text, dflt(c.subP?.[k]))
                  const y = cy + G.sub + k * G.subLh
                  const parts = shown.split('✓')
                  const tag = c.subTag && c.subTag.line === k ? c.subTag : null
                  return (
                    <g key={k} opacity={lo}>
                      <text x={cx + G.tx} y={y} fontSize="19" fontWeight="600" fill={fault && done < 0.5 ? FAULT_TEXT : SEC}>
                        {parts.map((q, j) => <tspan key={j}>{j > 0 && <tspan fill={OK} fontWeight="800">✓</tspan>}{q}</tspan>)}
                      </text>
                      {tag && dflt(tag.o) > 0.001 && <Txt x={cx + G.tx + textW(text, 19) * 0.93 + 10} y={y} s={19} w={700} anchor="start" fill={PRI} o={dflt(tag.o)}>{tag.text}</Txt>}
                    </g>
                  )
                })}
              </g>
            )}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// HQ's route card geometry (open: desktop x 40–560, phone lower band; contains → ad: desktop x 40–590, phone top)
// ====================================================================================================================
const HQ_ROWS = [
  { code: 'S', prefix: '10.1.0.0/22', ad: 1, metric: 0, via: '172.16.1.2' },
  { code: 'O', prefix: '10.1.2.0/24', ad: 110, metric: 2, via: '172.16.1.2' },
  { code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, tail: '→ internet', ghost: 1, ghostO: 0.7 },
]
const openCard = P => (P ? { x: 24, y: 400, w: 492, h: 170, tx: 40, titleY: 424, rowsY: 456 } : { x: 40, y: 84, w: 520, h: 216, tx: 64, titleY: 110, rowsY: 150 })
const hqCard = (P, w) => (P ? { x: 24, y: 78, w: 492, h: 142, tx: 40, titleY: 102, rowsY: 134 } : { x: 40, y: 84, w: w ?? 550, h: 178, tx: 64, titleY: 110, rowsY: 150 })
const HQ_TITLE = 'HQ# show ip route'

// ====================================================================================================================
// 1 · open — three routes, one packet (`rs-open`)
// ====================================================================================================================
function SrcChip({ x, y, text, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  const gk = clamp(glow)
  return (
    <g opacity={o} data-obj="source chip">
      {gk > 0.001 && <rect x={x - 5 - 3 * gk} y={y - 20 - 3 * gk} width={50 + 6 * gk} height={40 + 6 * gk} rx="10" fill={WARN} opacity={0.32 * gk} />}
      <rect x={x} y={y - 15} width={40} height={30} rx="7" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
      <Txt x={x + 20} y={y + 8} s={22} w={800} mono>{text}</Txt>
    </g>
  )
}
// open b6 (desktop): R1's own world in the right column, under the file tags. On «R1» (#2) a ✓ chip goes R1 → BackupISP
// and back; on «PC» a chip leaves FrontDesk, crosses R1 to BackupISP, and its reply stops there with a red ✕ (the fault).
function MiniR1({ A, t, R, o = 1 }) {
  if (o <= 0.001) return null
  const y = 448, xs = { pc: 652, r1: 762, modem: 822, isp: 884 }
  const chipY = 412
  const run = (k, a, b) => mix(a, b, clamp(k))
  const ok = A.p('r1ok', 1.0, 0.3, easeInOut)
  const okX = ok < 0.5 ? run(ok * 2, xs.r1, xs.isp) : run((ok - 0.5) * 2, xs.isp, xs.r1)
  const out = A.p('pc6', 1.0, 0.1, easeInOut)
  const back = A.p('pc6', 0.5, 1.3, easeInOut)
  const failK = A.p('pc6', 0.3, 1.8, backOut)
  return (
    <g opacity={o} data-obj="mini R1">
      <line x1={xs.pc + 30} y1={y} x2={xs.isp - 22} y2={y} stroke={SEC} strokeWidth="2.6" />
      <Dev type="pc" x={xs.pc} y={y} s={0.6} t={t} reduced={R} />
      <Dev type="router" x={xs.r1} y={y} s={0.6} t={t} reduced={R} />
      <Dev type="router" x={xs.isp} y={y} s={0.6} t={t} reduced={R} />
      <GlyphAt kind="modem" x={xs.modem} y={y - 2} s={0.7} />
      <Txt x={xs.pc} y={y + 44} s={19} w={700}>FrontDesk</Txt>
      <Txt x={xs.r1} y={y + 44} s={19} w={700}>R1</Txt>
      <Txt x={920} y={y + 44} s={19} w={700} anchor="end">BackupISP</Txt>
      {ok > 0.001 && ok < 0.999 && <PktTag x={okX} y={chipY} text="✓" mono={false} w={30} />}
      {ok >= 0.999 && <OkDot x={xs.r1} y={chipY} r={9} o={1 - A.p('pc6', 0.3)} />}
      {out > 0.001 && out < 0.999 && <PktTag x={run(out, xs.pc, xs.isp)} y={chipY} text="" w={28} />}
      {out >= 0.999 && back > 0.001 && <PktTag x={run(back, xs.isp, xs.isp - 30)} y={chipY + 0} text="" w={28} o={1 - 0.4 * failK} />}
      {failK > 0.001 && <XBadge x={xs.isp - 30} y={chipY - 2} s={0.55} o={failK} />}
    </g>
  )
}
function RsOpen({ A, P }) {
  const t = A.t, R = A.reduced
  const CG = openCard(P)
  // ---- the set (b0–b4) fades on b5 «first»
  const boardK = A.p('first5', 0.4)
  const setO = 1 - boardK
  // b0
  const cbO = between(A, 'last0', 'today0')
  const srcY = i => CG.rowsY + i * 34 - 7
  const gq = pulse(A.since('question0'), 1.0), gm = pulse(A.since('more0'), 0.8)
  const src = [
    { t: 'S', o: A.p('hand0', 0.35, 0, backOut) * (1 - A.p('static2', 0.4)), glow: Math.max(gq, gm) },
    { t: 'O', o: A.p('ospf0', 0.35, 0, backOut) * (1 - A.p('ospf2', 0.4)), glow: Math.max(gq, gm) },
    { t: 'D', o: A.p('eigrp0', 0.35, 0, backOut) * (1 - A.p('question0', 0.4)) },
    { t: 'B', o: A.p('bgp0', 0.35, 0, backOut) * (1 - A.p('question0', 0.4)) },
  ]
  // the packet: in from the right on «packet» (b0), onto HQ on b3 «packet»
  const pin = A.p('packet0', 0.7, 0, easeInOut)
  const onHQ = A.p('packet3', 0.6, 0, easeInOut)
  const park = P ? [372, 64] : [800, 300]
  const atHQ = P ? [270, 62] : [720, 288]
  const px = mix(mix(P ? 640 : 1060, park[0], pin), atHQ[0], onHQ), py = mix(park[1], atHQ[1], onHQ)
  const pktText = onHQ > 0.5 ? 'to 10.1.2.5' : 'packet'
  const pktP = onHQ > 0.5 ? tp(A, 'packet3', 'to 10.1.2.5', 0.3) : 1
  const pktGlow = pulse(A.since('five3'), 0.9)
  // b1: names, LAN, OSPF label, the old summary note
  const linkHi = pulse(A.since('network1'), 1.0)
  const northHi = A.p('norths1', 0.4) * (1 - A.p('lan1', 0.6, 1.0))
  const hqHi = pulse(A.since('router0'), 0.9) + pulse(A.since('five3'), 0.9) * 0.6
  const noteO = A.p('summary1', 0.4) * (1 - A.p('static2', 0.5))
  const noteFly = A.p('static2', 0.5, 0, easeInOut)
  // b2: rows
  const slot = A.p('three2', 0.4)
  const rowP = [tp(A, 'static2', 'S 10.1.0.0/22 [1/0] via 172.16.1.2', 0, 34), tp(A, 'ospf2', 'O 10.1.2.0/24 [110/2] via 172.16.1.2', 0, 34), tp(A, 'default2', 'S* 0.0.0.0/0 [1/0] → internet', 0, 34)]
  const ringAd1 = A.on('distance4') && !A.on('minutes4'), ringAd2 = A.on('hundred4') && !A.on('minutes4')
  const rows = HQ_ROWS.map((r, i) => {
    const x = { ...r, p: rowP[i], slot: slot * (1 - clamp(rowP[i] * 3)), code: rowP[i] > 0 ? r.code : '' }
    if (i === 2) x.ghost = clamp(rowP[i] * 3)
    if (i === 0 && ringAd1) { x.ring = ['ad']; x.warn = ['ad'] }
    if (i === 1 && ringAd2) { x.ring = ['ad']; x.warn = ['ad'] }
    return x
  })
  const G = routeTableGeo({ P, form: 'line', ...CG, title: HQ_TITLE, rows })
  const whatIf = A.p('default2', 0.4, 0.8)
  const exits = A.p('internet2', 0.4)
  // b3: scan + ✓ dots + "?"
  const scan = A.p('each3', 0.9, 0, lin)
  const dots = [0, 1, 2].map(i => A.p('all3', 0.3, i * 0.3))
  const qO = A.p('use3', 0.35, 0, backOut)
  const qGlow = pulse(A.since('thought4'), 1.0)
  // b4
  const row1Hi = A.p('instinct4', 0.4)
  const wrongX = A.p('wrong4', 0.35, 0, backOut)
  const labTag = between(A, 'lab4', 'minutes4')
  // b5+: the board
  const solid = key => A.p(key, 0.45)
  const fileR1 = between(A, 'r1tag', 'building7', 0.4)
  const fileHQ = between(A, 'hqtag', 'building7', 0.4)
  const neq = pulse(A.since('separate6') - 0.6, 0.9)
  const r1ok = A.p('r1ok', 0.4)
  const pcRetype = A.on('pc6')
  const cardHi = k => pulse(A.since(k), 1.0)
  const settle = A.p('class9', 0.4)
  const cards = [
    { o: boardK, subO: [A.p('first5', 0.4, 0.3)], subP: [tp(A, 'first5', '10.1.2.5 at HQ', 0.3)], hi: cardHi('choosing9') * (1 - settle) },
    {
      o: solid('backup6'), outline: A.p('three5', 0.4), titleP: tp(A, 'backup6', 'Backup line'),
      subO: [A.p('floating6', 0.3), r1ok], subP: [tp(A, 'floating6', 'floating route: ✓'), pcRetype ? tp(A, 'pc6', 'PCs: no replies') : tp(A, 'r1ok', 'R1: ✓')],
      subText: [undefined, pcRetype ? 'PCs: no replies' : 'R1: ✓'], subFault: [false, pcRetype],
      subTag: P ? null : { line: 0, text: 'Part 1', o: A.p('learned6', 0.4) }, glyphX: A.p('fails6', 0.3, 0, backOut), hi: cardHi('translating9') * (1 - settle),
    },
    {
      o: solid('building7'), outline: A.p('three5', 0.4, 0.15), titleP: tp(A, 'building7', 'New building'),
      subO: [A.p('subnets7', 0.3), A.p('single7', 0.3)], subP: [tp(A, 'subnets7', '3 subnets, 3 cables'), tp(A, 'single7', '→ 1 switch, 1 cable')],
      hi: Math.max(pulse(A.since('dana7'), 1.0), cardHi('cable9') * (1 - settle)),
    },
    {
      o: solid('four8'), outline: A.p('three5', 0.4, 0.3), titleP: tp(A, 'four8', 'Second router'),
      subO: [A.p('dies8', 0.3), A.p('dies8', 0.3, 0.4), A.p('setting8', 0.3)],
      subP: [tp(A, 'dies8', 'router dies →'), tp(A, 'dies8', 'staff cut off', 0.5), tp(A, 'setting8', 'no PC changes')],
      glyphHi: pulse(A.since('only8'), 1.0), glyph2O: A.p('coming8', 0.4, 0, backOut), hi: cardHi('sharing9') * (1 - settle),
    },
  ]
  // ---- layout bits
  const cb = { text: 'Part 1: how routers learn routes', x: P ? 506 : 40, anchor: P ? 'end' : 'start' }
  const notePos = P ? [236, 104, 'end'] : [580, 250, 'start']
  const qPos = P ? [500, 490] : [580, 190]
  const labPos = P ? [506, 392, 'end'] : [580, 230, 'start']
  const exitY = P ? 602 : 350
  const viaX = G.span(0, 'via')?.x0 ?? (CG.tx + 230)
  return (
    <g data-obj="rs open">
      <g opacity={setO}>
        <ClinicRouters P={P} t={t} reduced={R} layout={P ? 'top' : 'mini'}
          routers={{ HQ: { nameO: A.p('hq1', 0.4), hi: clamp(hqHi) }, North: { nameO: A.p('network1', 0.4), hi: northHi }, South: { nameO: A.p('network1', 0.4) } }}
          lans={{ North: { text: '10.1.2.0/24', o: A.p('lan1', 0.4), tag: { text: 'LAN', o: A.p('lan1', 0.4, 0.3), side: P ? 'after' : 'before' } } }}
          links={{ 'HQ-North': { hi: linkHi, label: { text: 'OSPF', o: A.p('ospf1', 0.4) } }, 'HQ-South': { hi: linkHi }, 'North-South': { hi: linkHi } }} />
        {/* desktop: the what-if stub off HQ toward the frame edge */}
        {!P && exits > 0.001 && <line x1={738} y1={318} x2={mix(738, 880, exits)} y2={mix(318, 256, exits)} stroke={WARN} strokeWidth="3" strokeDasharray="8 6" strokeLinecap="round" />}
        <RouteTable P={P} form="line" {...CG} title={HQ_TITLE} titleP={tp(A, 'hq1', HQ_TITLE)} titleO={A.p('hq1', 0.2)} rows={rows} />
        <FieldGlow G={G} i={0} keys={['prefix', 'len']} k={pulse(A.since('twentytwo2') - 0.3, 1.0)} />
        <FieldGlow G={G} i={1} keys={['prefix', 'len']} k={pulse(A.since('twentyfour2') - 0.3, 1.0)} />
        <RowGlow G={G} idx={0} k={row1Hi} />
        {/* source chips in the code column */}
        {src.map((s, i) => <SrcChip key={s.t} x={CG.tx - 8} y={srcY(i)} text={s.t} o={s.o} glow={s.glow} />)}
        {/* what-if tag on row 3 */}
        <Lt x={(G.span(2, 'tail')?.x1 ?? CG.tx + 340) + 14} y={G.base(2)} s={19} w={700} anchor="start" fill={WARN} o={whatIf}>what if</Lt>
        {/* the scan bar + ✓ dots */}
        {scan > 0.001 && scan < 0.999 && <rect x={CG.x + 6} y={mix(G.base(0) - 24, G.base(2) - 4, scan)} width={CG.w - 12} height="12" rx="6" fill={PRI} opacity={0.2 * Math.sin(Math.PI * scan)} />}
        <CandDots G={G} idxs={[0, 1, 2]} os={dots} P={P} />
        {/* b4: «short» an "AD" tag over row 1's ringed "1"; «wrong» a strike through its "[1/0]" (both clear on «minutes») */}
        {(() => {
          const sp = G.span(0, 'ad'), br = G.span(0, 'br')
          if (!sp || !br) return null
          const shortO = between(A, 'short4', 'minutes4')
          const k = clamp(wrongX) * (1 - A.p('minutes4', 0.35))
          return (
            <g>
              {P
                ? <Txt x={(G.span(0, 'via')?.x1 ?? 428) + 10} y={sp.y} s={19} w={800} anchor="start" fill={WARN} o={shortO}>{typ('AD: 1', tp(A, 'short4', 'AD: 1'))}</Txt>
                : <Txt x={(sp.x0 + sp.x1) / 2} y={sp.y - 25} s={19} w={800} fill={WARN} o={shortO}>{typ('AD', tp(A, 'short4', 'AD'))}</Txt>}
              {k > 0.001 && <line x1={br.x0 - 2} y1={br.y - 6} x2={mix(br.x0 - 2, br.x1 + 2, k)} y2={br.y - 6} stroke={WARN} strokeWidth="3" strokeLinecap="round" />}
            </g>
          )
        })()}
        {/* the exits lane */}
        {exits > 0.001 && (
          <g opacity={exits} data-obj="exits">
            <line x1={viaX + 30} y1={CG.y + CG.h} x2={viaX + 30} y2={exitY - 22} stroke={PRI} strokeWidth="2.4" />
            <Tag x={viaX + 30} y={exitY} text="→ North" s={20} anchor="end" />
            <line x1={viaX + 60} y1={CG.y + CG.h} x2={viaX + 60} y2={exitY - 22} stroke={WARN} strokeWidth="2.4" strokeDasharray="6 5" />
            <Tag x={viaX + 60} y={exitY} text="→ internet?" s={20} anchor="start" dash warn />
          </g>
        )}
        {/* the old-summary note (it flies into row 1 as the row types) */}
        {noteO > 0.001 && (
          <g transform={`translate(${mix(0, (P ? 236 : 90) - notePos[0], noteFly)} ${mix(0, G.base(0) - 7 - notePos[1], noteFly)})`}>
            <Tag x={notePos[0]} y={notePos[1]} text="old summary" anchor={notePos[2]} dash o={noteO} />
          </g>
        )}
        <QDisc x={qPos[0]} y={qPos[1]} o={qO} glow={qGlow} />
        <Lt x={labPos[0]} y={labPos[1]} s={19} w={700} anchor={labPos[2]} o={labTag}>Lab 26 · step 3</Lt>
        <Tag x={cb.x} y={46} text={cb.text} anchor={cb.anchor} s={P ? 19 : 20} o={cbO} />
        <PktTag x={px} y={py} text={pktText} p={pktP} o={pin} glow={pktGlow} mono={onHQ > 0.5} />
      </g>
      {/* the board */}
      <Board21B P={P} o={boardK} frameO={1} cards={cards} />
      {/* the two file tags (b6) */}
      {P
        ? (
          <g>
            <Txt x={40} y={562} s={19} w={700} anchor="start" o={fileR1}>R1 · clinic file (Labs 5, 15, 23, 27)</Txt>
            {neq > 0.001 && <circle cx={47} cy={584} r={13 + 3 * neq} fill={WARN} opacity={0.3 * neq * fileHQ} />}
            <Txt x={40} y={594} s={28} w={900} anchor="start" fill={WARN} o={fileHQ}>≠</Txt>
            <Txt x={40} y={620} s={19} w={700} anchor="start" o={fileHQ}>HQ · North · South: three-clinic file</Txt>
            <Txt x={40} y={644} s={19} w={700} anchor="start" o={fileHQ}>(Labs 18, 22, 26)</Txt>
          </g>
        )
        : (
          <g>
            <Txt x={620} y={150} s={19} w={700} anchor="start" o={fileR1}>R1 · clinic file</Txt>
            <Txt x={620} y={174} s={19} w={600} anchor="start" fill={SEC} o={fileR1}>Labs 5, 15, 23, 27</Txt>
            {neq > 0.001 && <circle cx={628} cy={207} r={15 + 3 * neq} fill={WARN} opacity={0.3 * neq * fileHQ} />}
            <Txt x={620} y={220} s={30} w={900} anchor="start" fill={WARN} o={fileHQ}>≠</Txt>
            <Txt x={620} y={250} s={19} w={700} anchor="start" o={fileHQ}>HQ · North · South</Txt>
            <Txt x={620} y={274} s={19} w={700} anchor="start" o={fileHQ}>three-clinic file</Txt>
            <Txt x={620} y={298} s={19} w={600} anchor="start" fill={SEC} o={fileHQ}>Labs 18, 22, 26</Txt>
            <MiniR1 A={A} t={A.t} R={A.reduced} o={A.p('r1ok', 0.4) * (1 - 0.65 * A.p('building7', 0.4))} />
          </g>
        )}
    </g>
  )
}

// ====================================================================================================================
// 5 · contains — which routes contain the address? (`rs-contains`)
// ====================================================================================================================
const fullRows = (extra = []) => HQ_ROWS.map((r, i) => ({ ...r, ...(extra[i] || {}) }))
function RsContains({ A, P }) {
  const CG = hqCard(P)
  const rowsX = fullRows([
    { ring: A.on('twentytwo1') ? [] : [] },
  ])
  const G = routeTableGeo({ P, form: 'line', ...CG, title: HQ_TITLE, rows: rowsX })
  const N = nestGeo(P)
  // b0
  const cardPulse = pulse(A.since('back0'), 1.0)
  const railSolid = A.p('rules0', 0.5)
  const orderArrow = A.p('order0', 0.6, 0, lin)
  const qO = A.p('question0', 0.4) * (1 - A.p('drop3', 0.4))
  const chipO = A.p('destination0', 0.4)
  // b1
  const axisP = A.p('range1', 0.6, 0, lin)
  const g22 = Math.max(pulse(A.since('twentytwo1'), 1.2), pulse(A.since('p1b'), 1.0))
  const bitsO = P ? A.p('bits1', 0.4) * (1 - A.p('drop3', 0.4)) : A.p('bits1', 0.4) * (1 - A.p('smaller2', 0.4))
  const b22p = A.p('runs1', 1.0, 0, lin)
  const t22 = '10.1.0.0 – 10.1.3.255' + (A.on('thousand1') ? ' · 1,024 addresses' : '')
  const t22p = A.on('thousand1') ? mix(21 / t22.length, 1, tp(A, 'thousand1', '· 1,024 addresses')) : tp(A, 'up1', '10.1.0.0 – 10.1.3.255')
  // b2
  const g24 = pulse(A.since('smaller2'), 1.2)
  const b24p = A.p('smaller2', 0.8, 0.2, lin)
  const t24 = '10.1.2.0 – 10.1.2.255' + (A.on('fiftysix2') ? ' · 256' : '')
  const t24p = A.on('fiftysix2') ? mix(21 / t24.length, 1, tp(A, 'fiftysix2', '· 256')) : tp(A, 'through2', '10.1.2.0 – 10.1.2.255')
  const guides = A.p('inside2', 0.6)
  const g0 = pulse(A.since('zero2'), 1.2)
  const b0p = A.p('every2', 0.8, 0, lin)
  // b3: marker 1
  const drop = A.p('drop3', 0.7, 0, easeInOut)
  const rangesPulse = pulse(A.since('ranges3'), 0.9)
  const m1Dim = A.p('try4', 0.4)
  const m1 = {
    at: '10.1.2.5', o: 1 - 0.6 * m1Dim, p: A.p('drop3', 0.6, 0.5), tag: '10.1.2.5', tagP: tp(A, 'five3', '10.1.2.5'),
    checks: { b24: A.p('twentyfour3', 0.3) * (1 - m1Dim), b22: A.p('twentytwo3', 0.3) * (1 - m1Dim), b0: A.p('default3', 0.3) * (1 - m1Dim) },
    glow: pulse(A.since('destination4'), 1.0),
  }
  const dotsO = A.p('candidates3', 0.35) * (1 - A.p('try4', 0.3))
  // b4: markers 2–3
  const m2 = { at: '10.1.3.9', o: A.p('nine4', 0.3), p: A.p('nine4', 0.6), tag: '10.1.3.9', tagP: tp(A, 'nine4', '10.1.3.9', 0.2), checks: { b22: A.p('two4', 0.3), b0: A.p('two4', 0.3, 0.3) }, miss: A.p('misses4', 0.35, 0, backOut), glow: pulse(A.since('destination4'), 1.0) }
  const m3 = { off: true, o: A.p('hundred4', 0.3), p: A.p('hundred4', 0.7), tag: '198.51.100.10', tagP: tp(A, 'hundred4', '198.51.100.10', 0.2), checks: { b0: A.p('matches4', 0.35, 0, backOut) }, glow: pulse(A.since('destination4'), 1.0) }
  // the packet chip, which drops onto the axis on «drop»
  const chipAt = P ? [500, 616, 'end'] : [900, 186, 'end']
  const mx = addrX(N, '10.1.2.5')
  const chipW = monoW('to 10.1.2.5') + 26
  const cx0 = chipAt[0] - chipW / 2
  const cx = mix(cx0, mx, drop), cy = mix(chipAt[1], N.tagY - 4, drop)
  const qPos = P ? [40, 580, 'start'] : [610, 240, 'start']
  const bitsPos = P ? [270, 250, 'middle'] : [610, 130, 'start']
  // phone: the /22 range types inside its bar after the "/22" label, the /24 range under its bar; both stay to the end of
  // the scene (60% once the markers drop)
  const rangeDim = 1 - 0.4 * A.p('drop3', 0.4)
  const p22 = P ? (A.on('up1') ? { text: '/22 · ' + t22.replace(' addresses', ''), p: mix(6 / (6 + t22.length), 1, t22p) } : { text: '/22', p: 1 }) : null
  const laneText = null
  const railArrowY = P ? 70 : 75
  return (
    <g data-obj="rs contains">
      <RulesRail P={P} chips={[0, 1, 2].map(i => ({ solid: railSolid, glow: Math.max(pulse(A.since('exam0'), 1.0), pulse(A.since('time0') - 0.3 * i, 0.7)) }))} />
      {orderArrow > 0.001 && (
        <g opacity={0.8}>
          <line x1={P ? 30 : 46} y1={railArrowY} x2={mix(P ? 30 : 46, P ? 500 : 904, orderArrow)} y2={railArrowY} stroke={SEC} strokeWidth="2.2" />
          {orderArrow > 0.97 && <path d={`M ${P ? 510 : 914} ${railArrowY} L ${P ? 500 : 904} ${railArrowY - 5} L ${P ? 500 : 904} ${railArrowY + 5} Z`} fill={SEC} />}
        </g>
      )}
      {cardPulse > 0.001 && <rect x={CG.x - 5} y={CG.y - 5} width={CG.w + 10} height={CG.h + 10} rx="15" fill={PRI} opacity={0.14 * cardPulse} />}
      <RouteTable P={P} form="line" {...CG} title={HQ_TITLE} rows={rowsX} />
      <FieldGlow G={G} i={0} keys={['prefix', 'len']} k={g22} />
      <FieldGlow G={G} i={1} keys={['prefix', 'len']} k={g24} />
      <FieldGlow G={G} i={2} keys={['prefix', 'len']} k={g0} />
      <CandDots G={G} idxs={[0, 1, 2]} os={[dotsO, dotsO, dotsO]} P={P} />
      <NestBars P={P} axisO={axisP > 0 ? 1 : 0} axisP={axisP}
        bars={{
          b22: P ? { p: b22p, pulse: rangesPulse } : { p: b22p, label: '/22', text: t22, textP: t22p, textO: A.p('up1', 0.3), pulse: rangesPulse },
          b24: { p: b24p, label: P ? '/24' : null, text: P ? null : t24, textP: t24p, textO: A.p('through2', 0.3), pulse: rangesPulse },
          b0: { p: b0p, text: '/0 · every address', textP: tp(A, 'every2', '/0 · every address', 0.5), textO: A.p('every2', 0.3, 0.5), pulse: rangesPulse },
        }}
        guides={guides} markers={[m1, m2, m3]} globe={A.p('web4', 0.4)} laneText={laneText} />
      {/* phone: the two ranges sit ON TOP of the drop lines with a knock-out halo, so a marker never cuts a digit */}
      {P && b22p > 0.5 && <Lt x={N.bars.b22.x0 + 10} y={N.bars.b22.y + 7} s={19} w={700} anchor="start" o={rangeDim}>{typ(p22.text, p22.p)}</Lt>}
      {P && <Lt x={490} y={N.bars.b24.y + 33} s={19} w={700} anchor="end" o={A.p('through2', 0.3) * rangeDim}>{typ(t24, t24p)}</Lt>}
      <Tag x={qPos[0]} y={qPos[1]} anchor={qPos[2]} s={20} text="contains the address?" o={qO} />
      {bitsO > 0.001 && <Tag x={bitsPos[0]} y={bitsPos[1]} anchor={bitsPos[2]} text="32 − 22 = 10 host bits" o={bitsO} />}
      <PktTag x={cx} y={cy} text="to 10.1.2.5" o={chipO * (1 - A.p('drop3', 0.3, 0.45))} />
    </g>
  )
}

// ====================================================================================================================
// 6 · longest — rule one: longest prefix match (`rs-longest`)
// ====================================================================================================================
// longest b3: Lab 26's routes as ranges. The /24 (10.2.0.0 – 10.2.0.255) draws on «twenty-four», the /32 is a single
// tick at .1 on «thirty-two», the ping chip slides onto that tick on «ping», and the tick wins (✓, the /24 dims) on «longer».
function LabBars({ A, P, o = 1 }) {
  if (o <= 0.001) return null
  const G = P ? { x0: 60, x1: 480, y: 506, chipY: 458 } : { x0: 140, x1: 860, y: 486, chipY: 446 }
  const H = 26
  const bp = A.p('twentyfour3', 0.8, 0, lin)
  const t32 = A.p('thirtytwo3', 0.4)
  const win = A.p('longer3', 0.4)
  const tx = G.x0 + Math.max(3, ((G.x1 - G.x0) * 1) / 256)
  const slide = A.p('ping3', 1.0, 0, easeInOut)
  const chipText = 'to 10.2.0.1'
  const cw = monoW(chipText) + 26
  const chipX = mix(G.x1 - cw, tx - 10, slide)
  const drop = A.p('ping3', 0.4, 1.0)
  const glow = win + pulse(A.since('thirtytwo3'), 1.0) * 0.6
  const range24 = P ? '/24 · 10.2.0.0 – 10.2.0.255' : '10.2.0.0 – 10.2.0.255'
  return (
    <g opacity={o} data-obj="lab bars">
      {bp > 0.001 && (
        <g opacity={1 - 0.5 * win}>
          <rect x={G.x0} y={G.y - H / 2} width={(G.x1 - G.x0) * bp} height={H} rx="7" fill={tint('var(--text-secondary)', 16)} stroke={SEC} strokeWidth="2" />
          {!P && <Txt x={G.x0 - 10} y={G.y + 7} s={19} w={800} anchor="end" mono o={clamp(bp * 2 - 1)}>/24</Txt>}
          <Txt x={P ? G.x1 : G.x1 - 10} y={P ? G.y + 38 : G.y + 7} s={19} w={700} anchor="end" o={clamp(bp * 2 - 1)}>{range24}</Txt>
        </g>
      )}
      {t32 > 0.001 && (
        <g opacity={t32}>
          {glow > 0.001 && <rect x={tx - 7} y={G.y - H / 2 - 12} width={14} height={H + 24} rx="6" fill={WARN} opacity={0.35 * clamp(glow)} />}
          <rect x={tx - 2.5} y={G.y - H / 2 - 8} width={5} height={H + 16} rx="2" fill={PRI} />
          <Txt x={tx + 14} y={G.y + 7} s={19} w={700} anchor="start">/32 = 10.2.0.1</Txt>
          <OkDot x={tx + 14 + boldW('/32 = 10.2.0.1', 19) / 1.12 + 16} y={G.y} r={9} o={win} />
        </g>
      )}
      {slide > 0.001 && (
        <g>
          <PktTag x={chipX} y={G.chipY} anchor="start" text={chipText} o={clamp(slide * 3)} />
          {drop > 0.001 && <line x1={tx} y1={G.chipY + 16} x2={tx} y2={mix(G.chipY + 16, G.y - H / 2 - 8, drop)} stroke={BLUE} strokeWidth="3" strokeLinecap="round" />}
        </g>
      )}
    </g>
  )
}
// longest b6: the exam's two routes as nested ranges: the /16 box on «sixteen», the /24 box inside it on «twenty-four», the
// packet drops into the /24 on «seven», and the /24 wins (✓, the /16 dims) on «wins».
function ExamNest({ A, P, o = 1 }) {
  if (o <= 0.001) return null
  const G = P
    ? { out: [24, 290, 516, 552], inn: [76, 372, 464, 500], lo: [40, 318], li: [92, 400], chip: [270, 250], drop: [270, 462] }
    : { out: [140, 318, 820, 504], inn: [330, 386, 710, 486], lo: [156, 344], li: [346, 412], chip: [64 + 87, 296], drop: [520, 456] }
  const oo = A.p('sixteen6', 0.4), io = A.p('twentyfour6', 0.4)
  const win = A.p('wins6', 0.4)
  const box = (r, k, dim, hi) => (
    <g opacity={k * (1 - 0.5 * dim)}>
      {hi > 0.001 && <rect x={r[0] - 6} y={r[1] - 6} width={r[2] - r[0] + 12} height={r[3] - r[1] + 12} rx="16" fill={WARN} opacity={0.28 * clamp(hi)} />}
      <rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="12" fill={tint('var(--text-secondary)', 8)} stroke={hi > 0.5 ? PRI : SEC} strokeWidth={hi > 0.5 ? 2.6 : 2} />
    </g>
  )
  const drop = A.p('seven6', 0.8, 0, easeInOut)
  const cx = mix(G.chip[0], G.drop[0], drop), cy = mix(G.chip[1], G.drop[1], drop)
  const cText = 'to 10.20.30.7'
  return (
    <g opacity={o} data-obj="exam nest">
      {box(G.out, oo, win, pulse(A.since('sixteen6'), 1.0))}
      <Txt x={G.lo[0]} y={G.lo[1]} s={19} w={700} anchor="start" o={oo * (1 - 0.5 * win)}>/16 · 10.20.0.0 – 10.20.255.255</Txt>
      {box(G.inn, io, 0, Math.max(pulse(A.since('twentyfour6'), 1.0), win))}
      <Txt x={G.li[0]} y={G.li[1]} s={19} w={700} anchor="start" o={io}>/24 · 10.20.30.0 – 10.20.30.255</Txt>
      <PktTag x={cx} y={cy} text={cText} p={tp(A, 'seven6', cText)} o={A.p('seven6', 0.35)} />
      <OkDot x={G.inn[2] - 22} y={G.inn[1] + 22} r={10} o={win} />
    </g>
  )
}
function RsLongest({ A, P }) {
  const t = A.t, R = A.reduced
  const b = A.b
  const CG = hqCard(P)
  const N = nestGeo(P)
  // ---- the HQ rows: b0–b2 the 10.1.2.5 example; b4–b5 the 10.1.3.9 turn; b6 the exam rows
  const exam = A.p('exam6', 0.4)
  const turnReset = b >= 4
  const win = A.p('ospf1', 0.35) * (turnReset ? 0 : 1)
  const loseO = turnReset ? 1 : 1 - 0.55 * A.p('ospf1', 0.4)
  const r1Win = A.p('static5', 0.35)
  const r2Drop = A.p('inside5', 0.4)
  const hqRows = fullRows([
    { o: (turnReset ? 1 : loseO) * (1 - exam), ok: r1Win, ring: r1Win > 0.5 ? ['line'] : [] },
    { o: (turnReset ? 1 - 0.65 * r2Drop : 1) * (1 - exam), ok: win, ring: win > 0.5 ? ['line'] : [] },
    { o: (turnReset ? 1 : loseO) * (1 - exam) },
  ])
  // exam rows (b6) type in the same card
  const exRows = [
    { code: 'S', prefix: '10.20.0.0/16', ad: 1, metric: 0, p: tp(A, 'static6', 'S 10.20.0.0/16 [1/0]', 0, 22), at: 0, o: 1 - 0.55 * A.p('wins6', 0.4) },
    { code: 'O', prefix: '10.20.30.0/24', ad: 110, metric: 20, p: tp(A, 'ospf6', 'O 10.20.30.0/24 [110/20]', 0, 22), at: 1, ok: A.p('wins6', 0.35), ring: A.on('wins6') ? ['line'] : [] },
  ]
  const rows = b >= 6 ? [...hqRows.map((r, i) => ({ ...r, at: i })), ...exRows.map(r => ({ ...r, o: dflt(r.o) * exam }))] : hqRows
  const G = routeTableGeo({ P, form: 'line', ...CG, title: HQ_TITLE, rows })
  const title = b >= 6 && A.on('exam6') ? 'On the exam' : HQ_TITLE
  const titleP = b >= 6 && A.on('exam6') ? tp(A, 'exam6', 'On the exam', 0.2) : 1
  // ---- rail
  const rail = [
    { solid: 0, lit: A.p('one0', 0.4), textP: tp(A, 'one0', RAIL_TEXT[P ? 'p' : 'd'][0], 0.1), glow: Math.max(pulse(A.since('method5'), 1.0), pulse(A.since('always6'), 1.0)) },
    {}, {},
  ]
  // ---- b0: dots pulse, bars, pills
  const dotsBase = turnReset ? 0 : 1
  const dotPulse = pulse(A.since('contain0'), 0.9)
  const g24bar = A.p('specific0', 0.4) * (1 - A.p('both2', 0.4))
  const codeGlow = pulse(A.since('source0'), 1.1)
  const pillsO = turnReset ? 0 : 1 - A.p('both2', 0.4)
  const p24 = A.p('p24', 0.35, 0, backOut), p22 = A.p('p22', 0.35, 0, backOut), gt1 = A.p('order0', 0.3), p0 = A.p('zero0', 0.35, 0, backOut)
  // ---- b1
  const lostO = A.p('ospf1', 0.4, 0.5) * pillsO
  const hiAd = pulse(A.since('hundred1'), 1.0), hi1 = pulse(A.since('static1'), 1.0)
  const callO = A.p('answer1', 0.4) * (1 - A.p('already3', 0.4))
  const adFirst = Math.max(A.p('mistake1', 0.4) * (1 - A.p('already3', 0.4)), A.p('trap6', 0.4))
  const adX = Math.max(pulse(A.since('catch1'), 0.8), 0)
  // ---- b2: via glows and arrows
  const viaG = A.p('both2', 0.4) * (1 - A.p('north2', 0.4, 1.2))
  const arrowO = A.p('north2', 0.4) * (1 - A.p('already3', 0.4))
  const split = A.p('agree2', 0.5)
  const decide = A.p('decides2', 0.4)
  const runK = A.p('packet2', 1.0, 0, easeInOut)
  // ---- b3: the lab card
  const nestO = turnReset ? A.p('turn4', 0.4) * (1 - exam) : 1 - A.p('already3', 0.4)
  const labO = A.p('lab3', 0.4) * (1 - A.p('turn4', 0.4))
  const labCG = P ? { x: 24, y: 290, w: 492, h: 130, tx: 40, titleY: 316, rowsY: 350 } : { x: 60, y: 280, w: 840, h: 140, tx: 84, titleY: 306, rowsY: 346 }
  const labTitle = (A.on('hq3') && !P ? 'HQ · ' : '') + 'Lab 26 · step 3' + (A.on('removed3') ? ' (before step 4)' : '')
  const labTitleP = A.on('removed3') ? mix(15 / 31, 1, tp(A, 'removed3', ' (before step 4)')) : tp(A, 'lab3', 'Lab 26 · step 3')
  const labRows = [
    { code: 'S', prefix: '10.2.0.0/24', ad: 1, metric: 0, via: '172.16.2.2', p: tp(A, 'twentyfour3', 'S 10.2.0.0/24 [1/0] via 172.16.2.2', 0, 30) },
    { code: 'O', prefix: '10.2.0.1/32', ad: 110, metric: 2, via: '172.16.2.2', p: tp(A, 'ospf3', 'O 10.2.0.1/32 [110/2] via 172.16.2.2', 0, 24), ring: A.on('thirtytwo3') ? ['len'] : [], ok: A.p('longer3', 0.35) },
  ]
  const LG = routeTableGeo({ P, form: 'line', ...labCG, title: labTitle, rows: labRows })
  const labPill = A.on('longer3') ? { t: '/32 > /24', p: tp(A, 'longer3', '/32 > /24') } : { t: '/32 = one address', p: tp(A, 'address3', '/32 = one address') }
  const labPillO = P ? (A.on('longer3') ? A.p('longer3', 0.3) : A.p('address3', 0.3)) : A.p('address3', 0.3)
  // ---- b4–b5: your turn
  const yourO = A.p('turn4', 0.4) * (1 - A.p('static5', 0.4))
  const m2 = { at: '10.1.3.9', o: A.p('nine4', 0.3) * (1 - exam), p: A.p('nine4', 0.6), tag: '10.1.3.9', tagP: tp(A, 'nine4', '10.1.3.9', 0.2), checks: { b22: A.p('left5', 0.3), b0: A.p('left5', 0.3, 0.3) }, miss: A.p('inside5', 0.35, 0, backOut) }
  const scanK = A.p('contain4', 1.0, 0, lin)
  const prefixGlow = A.p('longest4', 0.4) * (1 - A.p('static5', 0.4))
  const qO = A.p('carries4', 0.35, 0, backOut) * (1 - A.p('static5', 0.4))
  const stepsO = A.p('steps4', 0.4) * (1 - exam)
  const s1g = pulse(A.since('checked5'), 1.0), s2g = pulse(A.since('compared5'), 1.0)
  const notCandO = A.p('candidate5', 0.3) * (1 - exam)
  const p220 = A.p('longer5', 0.4) * (1 - exam)
  // ---- b6: the exam
  const ringA = A.on('sixteen6') && !A.on('wins6'), ringB = A.on('twentyfour6')
  const g16 = A.on('sixteen6') ? 1 : 0
  const lost6 = A.p('wins6', 0.4, 0.4)
  // ---- positions
  const why = (i) => [P ? 270 : 610, P ? 250 : G.base(i) - 7]
  const pillsD = [
    { t: '/24', o: p24, x: 610, y: 172 },
    { t: '/22', o: p22, x: 706, y: 172 },
    { t: '/0', o: p0, x: 802, y: 172 },
  ]
  const g1 = [688, 172], g2 = [784, 172]
  const viaX0 = CG.x + CG.w
  const yN = G.base(1) - 24, ySt = G.base(0) - 24
  const pktRun = P ? [mix(80, 330, runK), 250] : [mix(viaX0 + 4, viaX0 + 56, runK), mix((G.base(0) + G.base(1)) / 2 - 7, yN + 8, split * 0)]
  return (
    <g data-obj="rs longest">
      <RulesRail P={P} chips={rail} />
      <RouteTable P={P} form="line" {...CG} title={title} titleP={titleP} rows={rows} />
      {/* glows on the HQ rows */}
      {b < 6 && <>
        <FieldGlow G={G} i={0} keys={['code']} k={codeGlow} c={PRI} />
        <FieldGlow G={G} i={1} keys={['code']} k={codeGlow} c={PRI} />
        <FieldGlow G={G} i={2} keys={['code']} k={codeGlow} c={PRI} />
        <FieldGlow G={G} i={1} keys={['ad']} k={hiAd} />
        <FieldGlow G={G} i={0} keys={['ad']} k={hi1} />
        <FieldGlow G={G} i={0} keys={['via']} k={Math.max(viaG, pulse(A.since('static2'), 1.0))} />
        <FieldGlow G={G} i={1} keys={['via']} k={Math.max(viaG, pulse(A.since('learned2'), 1.0))} />
        {[0, 1, 2].map(i => <FieldGlow key={i} G={G} i={i} keys={['prefix', 'len']} k={prefixGlow} />)}
        <CandDots G={G} idxs={[0, 1, 2]} os={[0, 1, 2].map(() => dotsBase * (1 - A.p('already3', 0.4)) * (1 + 0 * dotPulse))} P={P} />
        {dotPulse > 0.001 && [0, 1, 2].map(i => <circle key={i} cx={G.x + (P ? 9 : 13)} cy={G.base(i) - 6} r={(P ? 7 : 8) + 5 + 3 * dotPulse} fill={OK} opacity={0.25 * dotPulse} />)}
        {win > 0.5 && <Burst x={(G.span(1, 'via')?.x1 ?? 470) + 18} y={G.base(1) - 6} s={A.since('ospf1')} r={14} reduced={R} />}
      </>}
      {b >= 6 && <>
        <FieldGlow G={G} i={3} keys={['len']} k={g16 * (ringA ? 1 : 0.0)} />
        <FieldRing G={G} i={3} keys={['len']} o={ringA ? 1 : 0} />
        <FieldRing G={G} i={4} keys={['len']} o={ringB && !A.on('wins6') ? 1 : 0} />
        {A.on('wins6') && <Burst x={(G.span(4, 'br')?.x1 ?? 340) + 18} y={G.base(1) - 6} s={A.since('wins6')} r={14} reduced={R} />}
      </>}
      {/* desktop why lane: the order pills, the lost pill, the callback, "AD first?" */}
      {!P && pillsO > 0.001 && (
        <g opacity={pillsO}>
          {pillsD.map(q => <Tag key={q.t} x={q.x} y={q.y} anchor="start" text={q.t} mono o={q.o} />)}
          <Txt x={g1[0]} y={g1[1] + 8} s={22} w={900} o={gt1}>&gt;</Txt>
          <Txt x={g2[0]} y={g2[1] + 8} s={22} w={900} o={p0}>&gt;</Txt>
        </g>
      )}
      {!P && <Tag x={610} y={110} anchor="start" text="lost: shorter prefix" o={lostO} />}
      {/* phone order line (lower lane y 580) */}
      {P && pillsO > 0.001 && (
        <g opacity={pillsO * (1 - A.p('answer1', 0.4))}>
          <Tag x={150} y={580} text="/24" mono o={p24} />
          <Txt x={200} y={588} s={22} w={900} o={gt1}>&gt;</Txt>
          <Tag x={250} y={580} text="/22" mono o={p22} />
          <Txt x={300} y={588} s={22} w={900} o={p0}>&gt;</Txt>
          <Tag x={345} y={580} text="/0" mono o={p0} />
        </g>
      )}
      {P && <Tag x={270} y={250} text="lost: shorter prefix" o={lostO * (1 - A.p('both2', 0.4))} />}
      <Tag x={P ? 40 : 610} y={P ? 580 : 280} anchor="start" text="Which route? → the /24" o={callO} />
      {adFirst > 0.001 && (
        <g>
          <Tag x={P ? 40 : 610} y={P ? 616 : 246} anchor="start" text="AD first?" dash o={adFirst} />
          <XBadge x={(P ? 40 : 610) + boldW('AD first?', 19) + 46} y={P ? 616 : 246} s={0.55 + 0.1 * adX} tone="neutral" o={adFirst} />
        </g>
      )}
      {/* b2: the via arrow → North, split into a what-if */}
      {!P && arrowO > 0.001 && (
        <g opacity={arrowO}>
          {(() => {
            const yMid = (G.base(0) + G.base(1)) / 2 - 7
            const ax = viaX0 + 4
            const up = [ax + 56, ySt], dn = [ax + 56, yN + 32]
            const y1 = mix(yMid, G.base(1) - 7, split), y0 = mix(yMid, G.base(0) - 7, split)
            const tipN = mix(yMid, dn[1], split), tipQ = mix(yMid, up[1], split)
            const solidN = decide > 0.5
            return (
              <g>
                <line x1={ax} y1={y1} x2={dn[0] - 12} y2={tipN} stroke={PRI} strokeWidth="2.6" strokeDasharray={split > 0.05 && !solidN ? '7 5' : undefined} />
                <path d={`M ${dn[0]} ${tipN} L ${dn[0] - 12} ${tipN - 6} L ${dn[0] - 12} ${tipN + 6} Z`} fill={PRI} />
                <Txt x={dn[0] + 8} y={tipN + 7} s={20} w={800} anchor="start">North</Txt>
                {split > 0.001 && (
                  <g opacity={split * (1 - decide)}>
                    <line x1={ax} y1={y0} x2={up[0] - 12} y2={tipQ} stroke={SEC} strokeWidth="2.6" strokeDasharray="7 5" />
                    <path d={`M ${up[0]} ${tipQ} L ${up[0] - 12} ${tipQ - 6} L ${up[0] - 12} ${tipQ + 6} Z`} fill={SEC} />
                    <Txt x={up[0] + 8} y={tipQ + 7} s={20} w={800} anchor="start">?</Txt>
                  </g>
                )}
                <OkDot x={dn[0] + 88} y={tipN} o={decide} />
              </g>
            )
          })()}
        </g>
      )}
      {P && arrowO > 0.001 && (
        <g opacity={arrowO}>
          <Tag x={split > 0.001 ? 150 : 270} y={250} text={split > 0.5 ? '/24 → North' : '→ North'} dash={split > 0.05 && decide < 0.5} />
          {split > 0.001 && <Tag x={400} y={250} text="/22 → ?" dash o={split * (1 - decide)} />}
          <OkDot x={(split > 0.001 ? 150 : 270) + 76} y={250} o={decide} />
        </g>
      )}
      {runK > 0.001 && runK < 0.999 && <PktTag x={pktRun[0]} y={pktRun[1]} text="" w={28} o={Math.sin(Math.PI * runK)} />}
      {/* NestBars: all three bars, marker 1 (b0–b2); back with no marker for b4–b5 */}
      <NestBars P={P} o={nestO}
        bars={{ b0: { text: '/0 · every address' }, b22: { label: '/22', text: P ? null : '10.1.0.0 – 10.1.3.255 · 1,024 addresses' }, b24: { label: P ? '/24' : null, text: P ? null : '10.1.2.0 – 10.1.2.255 · 256', hi: g24bar } }}
        scan={scanK}
        markers={turnReset ? [m2] : [{ at: '10.1.2.5', tag: '10.1.2.5', checks: { b0: 1, b22: 1, b24: 1 } }]} />
      {/* b3: the lab card */}
      {labO > 0.001 && (
        <g opacity={labO}>
          <RouteTable P={P} form="line" {...labCG} title={labTitle} titleP={labTitleP} rows={labRows} />
          {!P && <Tag x={548} y={LG.base(1) - 7} anchor="start" text={labPill.t} p={labPill.p} o={labPillO} />}
        </g>
      )}
      {P && labO > 0.001 && (
        <g opacity={labO}>
          <Tag x={270} y={250} text={labPill.t} p={labPill.p} o={labPillO} />
        </g>
      )}
      {/* b3: the lab's two routes as nested ranges; b6: the exam's /16 with its /24 inside */}
      <LabBars A={A} P={P} o={labO} />
      {b >= 6 && <ExamNest A={A} P={P} o={exam} />}
      {/* b4–b5 */}
      <Tag x={P ? 40 : 610} y={P ? 580 : 110} anchor="start" text="Guess first" o={yourO} />
      <QDisc x={P ? 450 : 760} y={P ? 300 : 290} o={qO} />
      {stepsO > 0.001 && (P
        ? (
          <g opacity={stepsO}>
            <Tag x={40} y={616} anchor="start" text="contains?" glow={s1g} />
            <Txt x={180} y={623} s={20} w={800}>→</Txt>
            <Tag x={200} y={616} anchor="start" text="longest?" glow={s2g} />
          </g>
        )
        : (
          <g opacity={stepsO}>
            <Tag x={610} y={246} anchor="start" text="contains?" glow={s1g} />
            <Txt x={752} y={253} s={20} w={800}>→</Txt>
            <Tag x={772} y={246} anchor="start" text="longest?" glow={s2g} />
          </g>
        ))}
      <Tag x={why(1)[0]} y={why(1)[1]} anchor={P ? 'middle' : 'start'} text="not a candidate" p={tp(A, 'candidate5', 'not a candidate')} o={notCandO * (P ? 1 - A.p('longer5', 0.3) : 1)} />
      <Tag x={why(0)[0]} y={P ? 250 : why(0)[1]} anchor={P ? 'middle' : 'start'} text="/22 > /0" mono o={p220} />
      {/* b6 */}
      <Tag x={P ? 40 : 610} y={P ? 580 : G.base(0) - 7} anchor="start" text="lost: shorter prefix" o={lost6} />
      {t < -1 && null}
    </g>
  )
}

// ====================================================================================================================
// 7 · ad — rule two: administrative distance (`rs-ad`)
// ====================================================================================================================
const AD_CHIPS = [
  { ad: 1, text: 'static 1', lane: 0, k: 'static3' },
  { ad: 20, text: 'eBGP 20', lane: 1, k: 'ext3' },
  { ad: 90, text: 'EIGRP 90', lane: 0, k: 'eigrp3' },
  { ad: 110, text: 'OSPF 110', lane: 1, k: 'ospf3' },
  { ad: 170, text: 'ext. EIGRP 170', lane: 0, k: 'copied3' },
  { ad: 200, text: 'iBGP 200', lane: 1, k: 'internal3' },
  { ad: 250, text: 'floating 250', lane: 0, k: 'floating3' },
  { ad: 0, text: 'connected 0', lane: 2, k: 'connected3' },
  { ad: 120, text: 'RIP 120', lane: 2, k: 'rip3' },
  { ad: 255, text: 'never installed 255', lane: 3, k: 'installed3', fresh: 'left' },
]
const AD_DY = { 0: -14, 1: 14, 20: 6, 90: 0, 110: -6, 120: 6, 170: 0, 200: 0, 250: -12, 255: 12 }
function Bracket({ x0, x1, y, label, lines, o = 1, glow = 0, endGlow = 0, vertical, lx, la }) {
  if (o <= 0.001) return null
  const gk = clamp(glow), ek = clamp(endGlow)
  if (vertical) {
    // a vertical bracket at x = x0 from y0 = x1… (x1 here = y0, y = y1)
    const X = x0, Y0 = x1, Y1 = y
    const ls = lines || [label]
    const my = (Y0 + Y1) / 2 - ((ls.length - 1) * 24) / 2 + 7
    return (
      <g opacity={o} data-obj="bracket">
        {gk > 0.001 && <rect x={X - 10} y={Y0 - 4} width={18} height={Y1 - Y0 + 8} rx="8" fill={WARN} opacity={0.3 * gk} />}
        {ek > 0.001 && <circle cx={X} cy={Y0} r={9 + 3 * ek} fill={WARN} opacity={0.4 * ek} />}
        <path d={`M ${X - 8} ${Y0} L ${X} ${Y0} L ${X} ${Y1} L ${X - 8} ${Y1}`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
        {ls.map((l, i) => <Txt key={i} x={lx ?? X + 12} y={my + i * 24} s={19} w={700} anchor="start">{l}</Txt>)}
      </g>
    )
  }
  return (
    <g opacity={o} data-obj="bracket">
      {gk > 0.001 && <rect x={x0 - 4} y={y - 12} width={x1 - x0 + 8} height={18} rx="8" fill={WARN} opacity={0.3 * gk} />}
      {ek > 0.001 && <circle cx={x0} cy={y} r={9 + 3 * ek} fill={WARN} opacity={0.4 * ek} />}
      <path d={`M ${x0} ${y - 8} L ${x0} ${y} L ${x1} ${y} L ${x1} ${y - 8}`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
      <Txt x={la === 'start' ? x0 : (x0 + x1) / 2} y={y + 26} s={19} w={700} anchor={la || 'middle'}>{label}</Txt>
    </g>
  )
}
function RsAd({ A, P }) {
  const b = A.b
  const CG = P ? { x: 24, y: 78, w: 492, h: 122, tx: 40, titleY: 104, rowsY: 140 } : hqCard(P, 520)
  // ---- the rail
  const rail = [
    { lit: 1, dim: A.p('choose1', 0.4) * (1 - A.p('appear2', 0.4)), glow: pulse(A.since('never6'), 1.0) },
    { lit: A.p('two0', 0.4), textP: tp(A, 'two0', RAIL_TEXT[P ? 'p' : 'd'][1], 0.1), glow: pulse(A.since('trap6'), 1.0) },
    {},
  ]
  // ---- HQ card rows
  const slotK = A.p('ties0', 0.4)
  const ex = A.p('example5', 0.4)
  const r1p = tp(A, 'summary1', 'S 10.1.0.0/22 [1/0] via 172.16.1.2', 0, 30)
  const r2p = tp(A, 'ospf1', 'O 10.1.0.0/22 [110/2] via 172.16.1.2', 0, 30)
  const wins = A.p('wins1', 0.35)
  const strike = A.p('appear2', 0.8, 0, lin)
  const slideOut = A.p('appear2', 0.5, 0.9)
  const r1 = { code: r1p > 0 ? 'S' : (A.on('sources0') ? '?' : ''), prefix: '10.1.0.0/22', ad: 1, metric: 0, via: '172.16.1.2', p: r1p, slot: slotK * (1 - clamp(r1p * 3)), ok: wins, ring: wins > 0.5 ? ['line'] : (A.on('statics1') && !A.on('wins1') ? ['ad'] : []), at: 0, o: 1 - ex }
  const r2 = { code: r2p > 0 ? 'O' : (A.on('sources0') ? '?' : ''), prefix: '10.1.0.0/22', ad: 110, metric: 2, via: '172.16.1.2', p: r2p, slot: slotK * (1 - clamp(r2p * 3)), ring: A.on('hundred1') && !A.on('wins1') ? ['ad'] : [], at: 1, o: (1 - 0.55 * wins) * (1 - slideOut) * (1 - ex), strike, dx: slideOut }
  const rD = { code: 'D', prefix: '10.2.0.0/24', ad: 90, metric: 130816, p: tp(A, 'eigrp5', 'D 10.2.0.0/24 [90/130816]'), at: 0, o: ex, ok: A.p('ninety5', 0.35), ring: A.on('ninety5') ? ['line'] : [] }
  const rO = { code: 'O', prefix: '10.2.0.0/24', ad: 110, metric: 2, p: tp(A, 'ospf5', 'O 10.2.0.0/24 [110/2]'), at: 1, o: ex }
  const rows = [r1, r2, rD, rO]
  const G = routeTableGeo({ P, form: 'line', ...CG, title: HQ_TITLE, rows })
  // phone: the HQ card fades for the ladder (b3–b4) and returns on «example»
  const cardO = P ? (b >= 5 ? A.p('example5', 0.4, 0.3) : 1 - A.p('trust3', 0.4)) : 1
  // ---- "=" brace, dots, glows
  const braceX = P ? 470 : 500
  const braceO = b <= 1 ? Math.max(A.p('prefix1', 0.4) * 0.45, A.p('length1', 0.4)) * (1 - A.p('wins1', 0.4)) : b === 5 ? A.p('twentyfour5', 0.4) : 0
  const braceK = b <= 1 ? pulse(A.since('length1'), 1.0) : pulse(A.since('twentyfour5'), 1.0)
  const ringPair = b <= 1 ? A.on('length1') && !A.on('wins1') : b === 5 && A.on('twentyfour5') && !A.on('ninety5')
  const dotsO = A.p('nine1', 0.35) * (1 - A.p('appear2', 0.4))
  // ---- desktop right column / phone lanes
  const lowerWins = A.p('lower0', 0.4)
  const laneA = (() => {
    if (!P) return null
    if (b === 0) return { t: 'lower wins', p: lowerWins }
    if (b === 1) return A.on('wins1') ? { t: 'lost: AD 110', p: tp(A, 'wins1', 'lost: AD 110', 0.3), o: A.p('wins1', 0.3, 0.3) } : { t: 'lower wins', p: 1 }
    if (b === 2) return { t: 'lost: AD 110', p: 1, o: 1 - A.p('floating2', 0.4) }
    if (b === 5) return { t: '90 < 110', p: tp(A, 'ninety5', '90 < 110'), o: A.p('ninety5', 0.3) }
    if (b === 6) return A.on('never6') ? { t: 'prefix: checked first', p: tp(A, 'never6', 'prefix: checked first') } : { t: 'AD: same prefix only', p: tp(A, 'trap6', 'AD: same prefix only'), o: A.p('trap6', 0.3) }
    return null
  })()
  const laneB = (() => {
    if (!P) return null
    // "trust ranking · Part 1" types once, on «ranking», in its own lane (lane A keeps "lower wins")
    if (b === 0) return { t: 'trust ranking · Part 1', p: tp(A, 'ranking0', 'trust ranking · Part 1'), o: A.p('ranking0', 0.3) }
    if (b === 1 && A.on('nine1')) return { t: 'to 10.1.1.9', pkt: true, o: A.p('nine1', 0.35) }
    if (b === 1) return { t: 'trust ranking · Part 1', p: 1 }
    if (b === 2) return { t: 'to 10.1.1.9', pkt: true, o: 1 - A.p('floating2', 0.4) }
    if (b === 6) return { t: '10.1.2.5: the /24 beat AD 1', p: tp(A, 'saw6', '10.1.2.5: the /24 beat AD 1', 0, 12), o: A.p('saw6', 0.3) }
    return null
  })()
  const laneAO = laneA ? dflt(laneA.o) * (b <= 1 ? (b === 0 ? lowerWins : 1) : 1) : 0
  // desktop right column
  const lostO = A.p('wins1', 0.35, 0.3) * (1 - A.p('floating2', 0.4))
  const pktO = A.p('nine1', 0.35) * (1 - A.p('floating2', 0.4))
  const part1O = A.p('ranking0', 0.3) * (1 - A.p('trust3', 0.4))
  // ---- the R1 card (b2)
  const r1O = A.p('floating2', 0.4) * (1 - A.p('trust3', 0.4))
  const floatK = A.p('disappears2', 0.6, 0, easeInOut)
  const r1CG = P ? { x: 24, y: 290, w: 492, h: 120, tx: 40, titleY: 316, rowsY: 350 } : { x: 600, y: 84, w: 320, tx: 620, titleY: 110 }
  const r1Rows = [
    { code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, via: '203.0.113.2', p: tp(A, 'floating2', 'S* 0.0.0.0/0 [1/0] via 203.0.113.2', 0.2, 40), ghost: floatK, ghostO: 0.35, at: mix(0, 1, floatK) },
    { code: 'S*', prefix: '0.0.0.0/0', ad: 250, metric: 0, via: '192.0.2.1', ghost: 1 - floatK, ghostO: 0.45, at: mix(1, 0, floatK), p: tp(A, 'floating2', 'S* 0.0.0.0/0 [250/0] via 192.0.2.1', 0.8, 40), warn: A.on('fifty2') ? ['ad'] : [], ring: A.on('fifty2') ? ['ad'] : [] },
  ]
  const RG = routeTableGeo({ P, form: P ? 'line' : 'split', ...r1CG, title: 'R1# show ip route', rows: r1Rows })
  const tagFloat = A.on('disappears2')
  const hiddenO = A.p('floating2', 0.3, 1.2)
  // ---- the ladder
  const ladO = P ? (b >= 5 ? 1 - A.p('example5', 0.4) : A.p('trust3', 0.4)) : 1
  const axisO = P ? A.p('trust3', 0.4) : A.p('ranking0', 0.4)
  const axisP = P ? A.p('trust3', 0.8, 0, lin) : A.p('ranking0', 0.6, 0, lin)
  const chips = []
  for (const c of AD_CHIPS) {
    const fresh = !!c.fresh
    const o = fresh ? A.p('three3', 0.4) : A.p(c.k, 0.3, 0, backOut)
    const chip = { ad: c.ad, text: c.text, lane: c.lane, o, dy: P ? AD_DY[c.ad] : undefined }
    if (fresh) {
      chip.ghost = 1 - A.p(c.k, 0.35)
      chip.tag = { text: A.on('recognise4') ? 'recognise' : 'new', o: A.p(c.k, 0.4, 0.3), side: P ? 'right' : c.fresh }
    }
    let hi = 0
    if (c.ad === 120) hi = Math.max(hi, pulse(A.since('info3'), 1.0))
    if (c.ad === 255) hi = Math.max(hi, pulse(A.since('ff3'), 1.0))
    if (c.ad === 0) hi = Math.max(hi, pulse(A.since('plugged4'), 1.0))
    if (c.ad === 1) hi = Math.max(hi, pulse(A.since('typed4'), 1.0))
    if (c.ad === 170) hi = Math.max(hi, pulse(A.since('copied4'), 1.0))
    if (c.ad === 200) hi = Math.max(hi, pulse(A.since('passed4'), 1.0))
    // eBGP and RIP mark the two ends of the protocols bracket (b4 «external» → «RIP»)
    const eb = between(A, 'ext4', 'rip4', 0.4)
    if (c.ad === 20 && eb > 0.001) { chip.warn = eb > 0.5 ? 1 : 0; hi = Math.max(hi, eb * (0.6 + 0.4 * pulse(A.since('ext4'), 1.0))) }
    if (c.ad === 120) hi = Math.max(hi, pulse(A.since('rip4'), 1.0))
    if (c.ad === 250) hi = Math.max(hi, pulse(A.since('floating4'), 1.0))
    // «Learn all nine by heart»: the nine pulse together; «recognise»: 255 alone
    if (c.ad !== 255) hi = Math.max(hi, pulse(A.since('heart4'), 1.0))
    if (c.ad === 255) hi = Math.max(hi, pulse(A.since('recognise4'), 1.0))
    if (!P && b >= 5 && (c.ad === 90 || c.ad === 110)) hi = Math.max(hi, A.p('ninety5', 0.4) * 0.9)
    chip.hi = hi
    chips.push(chip)
  }
  const arrowO = P ? A.p('trust3', 0.4, 0.4) * (1 - A.p('yourself4', 0.4)) : A.p('trusted0', 0.4) * (1 - A.p('yourself4', 0.4))
  const ladder = P
    ? { P, layout: 'v', chips, axisO, axisP, ticks: [0, 50, 100, 150, 255], arrowO, arrowP: tp(A, 'trust3', 'lower =more trusted', 0.4), arrowAt: [330, 190], arrowText: 'lower =\nmore trusted' }
    : { P, layout: 'h', y: 380, chips, axisO, axisP, tickNumO: 1 - A.p('ext3', 0.4), arrowO, arrowP: tp(A, 'trusted0', '← lower = more trusted'), arrowAt: [80, 492] }
  const LG = adLadderGeo(ladder)
  // brackets (b4)
  const brO = (b === 4 ? 1 : b === 5 ? 1 - A.p('example5', 0.4) : 0)
  const br1 = A.p('yourself4', 0.4), br2 = A.p('protocols4', 0.4), br3 = A.p('secondhand4', 0.4)
  const vx = ad => LG.pos(ad)[0], vy = ad => LG.chipBox({ ad, text: 'x', dy: AD_DY[ad] }).cy
  // b6 tags (desktop right column)
  const t6a = A.p('trap6', 0.35), t6b = A.p('never6', 0.35), t6c = A.p('saw6', 0.35)
  return (
    <g data-obj="rs ad">
      <RulesRail P={P} chips={rail} />
      <g opacity={cardO}>
        <RouteTable P={P} form="line" {...CG} title={HQ_TITLE} rows={rows} />
        <FieldGlow G={G} i={1} keys={['prefix', 'len']} k={pulse(A.since('twentytwo1'), 1.0)} />
        <FieldRing G={G} i={0} keys={['prefix', 'len']} o={b <= 1 && ringPair ? 1 : 0} />
        <FieldRing G={G} i={1} keys={['prefix', 'len']} o={b <= 1 && ringPair ? 1 : 0} />
        <FieldRing G={G} i={2} keys={['prefix', 'len']} o={b === 5 && ringPair ? 1 : 0} />
        <FieldRing G={G} i={3} keys={['prefix', 'len']} o={b === 5 && ringPair ? 1 : 0} />
        <FieldGlow G={G} i={0} keys={['prefix', 'len']} k={b <= 1 ? braceK : 0} />
        <FieldGlow G={G} i={1} keys={['prefix', 'len']} k={b <= 1 ? braceK : 0} />
        <FieldGlow G={G} i={2} keys={['prefix', 'len']} k={b === 5 ? braceK : 0} />
        <FieldGlow G={G} i={3} keys={['prefix', 'len']} k={b === 5 ? braceK : 0} />
        {pulse(A.since('winner2'), 1.0) > 0.001 && <RowGlow G={G} idx={0} k={pulse(A.since('winner2'), 1.0)} c={PRI} />}
        <EqBrace x={braceX} y0={G.base(0) - 20} y1={G.base(1) + 2} o={braceO} k={braceK} />
        <CandDots G={G} idxs={[0, 1]} os={[dotsO, dotsO * (1 - slideOut)]} P={P} />
      </g>
      {/* desktop right column: lower wins, lost, packet; b6 tags */}
      {!P && (
        <g>
          <Tag x={600} y={142} anchor="start" text="lower wins" o={lowerWins * (1 - A.p('ospf1', 0.4))} />
          <Tag x={600} y={G.base(1) - 7} anchor="start" text="lost: AD 110" o={lostO} />
          <PktTag x={600} y={236} anchor="start" text="to 10.1.1.9" p={tp(A, 'nine1', 'to 10.1.1.9')} o={pktO} />
          <Tag x={80} y={300} anchor="start" text="trust ranking · Part 1" p={tp(A, 'ranking0', 'trust ranking · Part 1')} o={part1O} />
          <Tag x={620} y={110} anchor="start" text="AD: same prefix only" p={tp(A, 'trap6', 'AD: same prefix only')} o={t6a} />
          <Tag x={620} y={148} anchor="start" text="prefix: checked first" p={tp(A, 'never6', 'prefix: checked first')} o={t6b} />
          <Tag x={620} y={186} anchor="start" text="10.1.2.5: the /24 beat AD 1" p={tp(A, 'saw6', '10.1.2.5: the /24 beat AD 1', 0, 12)} o={t6c} />
        </g>
      )}
      {P && laneA && <Tag x={40} y={236} anchor="start" text={laneA.t} p={dflt(laneA.p)} o={laneAO} />}
      {P && laneB && (laneB.pkt
        ? <PktTag x={40} y={270} anchor="start" text={laneB.t} p={tp(A, 'nine1', 'to 10.1.1.9')} o={dflt(laneB.o)} />
        : <Tag x={40} y={270} anchor="start" text={laneB.t} p={dflt(laneB.p)} o={dflt(laneB.o)} />)}
      {/* the R1 card (b2) */}
      {r1O > 0.001 && (
        <g opacity={r1O}>
          <RouteTable P={P} form={P ? 'line' : 'split'} {...r1CG} title="R1# show ip route" rows={r1Rows} h={P ? 120 : 160} />
          {(() => {
            const text = tagFloat ? 'floats in' : 'hidden'
            const at = P ? (tagFloat ? [506, 316] : [506, RG.base(1)]) : [620, r1CG.y + 160 + 28]
            return <Lt x={at[0]} y={at[1]} s={19} w={700} anchor={P ? 'end' : 'start'} fill={tagFloat ? WARN : SEC} o={tagFloat ? A.p('disappears2', 0.3, 0.3) : hiddenO}>{text}</Lt>
          })()}
        </g>
      )}
      {/* the ladder */}
      <AdLadder {...ladder} o={ladO} />
      {/* desktop: the end tick numbers stay when the middle ones fade on «External» */}
      {!P && (
        <g opacity={ladO * axisO * A.p('ext3', 0.4)}>
          <Txt x={LG.pos(0)[0]} y={406} s={19} w={700} fill={SEC}>0</Txt>
          <Txt x={LG.pos(255)[0]} y={406} s={19} w={700} fill={SEC} o={1 - A.p('three3', 0.4)}>255</Txt>
        </g>
      )}
      {/* b4 «purpose»: why the floating static sits below the protocols */}
      {(() => {
        const o = A.p('purpose4', 0.4) * (1 - A.p('heart4', 0.4)) * ladO
        if (o <= 0.001) return null
        const text = 'you typed it, set high'
        if (P) { const cb = LG.chipBox({ ad: 250, text: 'floating 250', dy: AD_DY[250] }); return <Lt x={cb.x1 + 12} y={cb.cy + 7} s={19} w={600} anchor="start" o={o}>{typ(text, tp(A, 'purpose4', text))}</Lt> }
        return <Lt x={920} y={312} s={19} w={600} anchor="end" o={o}>{typ(text, tp(A, 'purpose4', text))}</Lt>
      })()}
      {/* phone: a short horizontal ladder in the lower stage while the HQ card holds the top (b0–b2, b5–b6) */}
      {P && (
        <AdLadder P layout="h" x0={50} x1={490} y={520} axisO={1} axisP={A.p('ranking0', 0.6, 0, lin)}
          o={b <= 2 ? A.p('ranking0', 0.4) : b >= 5 ? A.p('example5', 0.4, 0.3) : 1 - A.p('trust3', 0.4)}
          tickNumO={b >= 5 ? 0 : 1}
          chips={b >= 5 ? [
            { ad: 90, text: 'EIGRP 90', lane: 0, o: A.p('eigrp5', 0.3, 0, backOut), hi: A.p('ninety5', 0.4) * 0.9 },
            { ad: 110, text: 'OSPF 110', lane: 1, o: A.p('ospf5', 0.3, 0, backOut), hi: A.p('ninety5', 0.4) * 0.9 },
          ] : []}
          arrowO={b <= 2 ? A.p('trusted0', 0.3) : 0} arrowP={tp(A, 'trusted0', '← lower = more trusted')} arrowAt={[50, 600]} />
      )}
      {brO > 0.001 && (P
        ? (
          <g opacity={brO}>
            <Bracket vertical x0={330} x1={vy(0) - 14} y={vy(1) + 14} label="you set them up" o={br1} />
            <Bracket vertical x0={330} x1={vy(20) - 14} y={vy(120) + 14} lines={['routing', 'protocols']} o={br2} />
            <Bracket vertical x0={330} x1={vy(170) - 14} y={vy(200) + 14} label="second-hand" o={br3} glow={pulse(A.since('bottom4'), 1.0)} />
          </g>
        )
        : (
          <g opacity={brO}>
            <Bracket x0={40} x1={126} y={482} label="you set them up" la="start" o={br1} />
            <Bracket x0={vx(20)} x1={vx(120)} y={482} label="routing protocols" o={br2} />
            <Bracket x0={vx(170)} x1={vx(200)} y={482} label="second-hand" o={br3} glow={pulse(A.since('bottom4'), 1.0)} />
          </g>
        ))}
    </g>
  )
}

// ====================================================================================================================
// 8 · metric — rule three: metric (`rs-metric`)
// ====================================================================================================================
// a route chip with per-character glows (metric b3): text mono 19 in a rounded surface box; glows: [[from, to, k]]
function RouteChip({ x, y, text, anchor = 'middle', o = 1, glows = [] }) {
  if (o <= 0.001) return null
  const W = monoW(text) + 24, H = 34
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const tx = x0 + 12
  return (
    <g opacity={o} data-obj="route chip">
      <rect x={x0} y={y - H / 2} width={W} height={H} rx="9" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
      {glows.map(([a, b, k], i) => (k > 0.001 ? <rect key={i} x={tx + a * CW - 3 - 2 * k} y={y - 14 - 2 * k} width={(b - a) * CW + 6 + 4 * k} height={26 + 4 * k} rx="5" fill={WARN} opacity={0.35 * k} /> : null))}
      <text x={tx} y={y + 7} fontSize="19" fontWeight="700" fontFamily={MONO} fill={PRI} xmlSpace="preserve" style={{ whiteSpace: 'pre' }}>{text}</text>
    </g>
  )
}
const chipCharX = (x, anchor, text, i) => { const W = monoW(text) + 24; const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2; return x0 + 12 + i * CW }
function RsMetric({ A, P }) {
  const t = A.t, R = A.reduced
  const b = A.b
  const layout = P ? 'top' : 'left'
  const RG = routerGeo(P, layout)
  // ---- rail
  const rail = [{ lit: 1 }, { lit: 1 }, { lit: A.p('three0', 0.4), textP: tp(A, 'three0', RAIL_TEXT[P ? 'p' : 'd'][2], 0.1) }]
  // ---- the map (b0–b2), gone on b3 «trap»
  const mapO = 1 - A.p('trap3', 0.4)
  const costO = A.p('cost0', 0.4)
  const lanO = A.p('destination0', 0.4)
  const tr = A.p('paths0', 0.6)
  const dirSolid = A.p('directly1', 0.4), viaSolid = A.p('north1', 0.4)
  const tieG = pulse(A.since('tie2'), 1.2)
  const lanHi = Math.max(pulse(A.since('loopback1'), 1.0), pulse(A.since('lan1'), 0.8))
  const lanCostPulse = Math.max(pulse(A.since('plus1') - 0.9, 0.9), 0)
  const linkLabel = A.p('link2', 0.4)
  // ECMP packets (b2 «shared», looping 1.2 s each, alternating)
  const sh = A.since('shared2')
  // each ECMP packet stops 14 units short of the link's middle, on its own side (clear of the cost badge)
  const nsL = RG.link('North', 'South'), ux = (nsL.b[0] - nsL.a[0]) / nsL.len, uy = (nsL.b[1] - nsL.a[1]) / nsL.len
  const midN = [nsL.mid[0] - 14 * ux, nsL.mid[1] - 14 * uy], midS = [nsL.mid[0] + 14 * ux, nsL.mid[1] + 14 * uy]
  // a packet cuts the corner at North / South (two points 56 units out along each link), so it never sits on the router icon
  const toward = (from, to, d) => { const a = RG.at[from], c = RG.at[to], L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [a[0] + ((c[0] - a[0]) * d) / L, a[1] + ((c[1] - a[1]) * d) / L] }
  const corner = (at, from) => [toward(at, from, 56), toward(at, at === 'North' ? 'South' : 'North', 56)]
  const loop = off => (Number.isFinite(sh) && sh >= 0 ? ((sh + off) % 1.2) / 1.2 : 0)
  const pkts = A.on('shared2') && b === 2
    ? [{ via: [toward('HQ', 'North', 62), ...corner('North', 'HQ'), midN], p: Math.max(0.01, loop(0)) }, { via: [toward('HQ', 'South', 62), ...corner('South', 'HQ'), midS], p: Math.max(0.01, loop(0.6)) }]
    : []
  // ---- the card
  const CG = P ? { x: 24, y: 400, w: 492, h: 134, tx: 40, titleY: 418, rowsY: 452 } : { x: 470, y: 84, w: 450, h: 178, tx: 478, titleY: 110, rowsY: 150 }
  const title = A.on('lab2') ? "HQ's routes" : "HQ's route to South"
  const titleP = A.on('lab2') ? tp(A, 'lab2', "HQ's routes") : 1
  const dec = A.p('decides1', 0.01)
  const rows = [
    { code: 'O', prefix: '10.2.0.1/32', ad: 110, metric: 2, via: '172.16.2.2', p: tp(A, 'decides1', 'O 10.2.0.1/32 [110/2] via 172.16.2.2', 0, 40), ok: A.p('wins1', 0.35), ring: A.on('wins1') ? ['line'] : [], at: 0, o: dec },
    { code: 'O', prefix: '10.2.0.1/32', ad: 110, metric: 3, via: '172.16.1.2', p: tp(A, 'decides1', 'O 10.2.0.1/32 [110/3] via 172.16.1.2', 0.5, 40), ghost: 1, ghostO: 0.6, dx: A.p('installs1', 0.5), at: 1, o: dec },
    { code: 'O', prefix: '172.16.3.0/30', ad: 110, metric: 2, via: '172.16.1.2', p: tp(A, 'same2', 'O 172.16.3.0/30 [110/2] via 172.16.1.2', 0, 40), at: 1 },
    { cont: true, ad: 110, metric: 2, via: '172.16.2.2', p: tp(A, 'same2', '[110/2] via 172.16.2.2', 1.0, 30), at: 2 },
  ]
  const G = routeTableGeo({ P, form: 'line', ...CG, title, rows })
  const noteO = A.p('stands1', 0.3) * (1 - A.p('decides1', 0.3))
  const lowestO = A.p('lowest0', 0.4)
  const labTagO = A.p('lab2', 0.4, 0.3)
  // ---- sums
  const sum1 = A.p('plus1', 0.35), sum2 = A.p('three1', 0.35)
  const sumsO = 1 - A.p('same2', 0.4)
  const sumAt = P ? [[40, 572], [40, 606]] : [[40, 491], [214, 491]]
  const ecmpO = A.p('ecmp2', 0.4, 0, backOut)
  const ecmpAt = P ? [40, 572] : [478, 296]
  // ---- b3: the trap
  const trapO = A.p('trap3', 0.4, 0.2) * (1 - A.p('rules4', 0.4))
  const cO = 'O 10.2.0.0/24 [110/2]', cD = 'D 10.2.0.0/24 [90/130816]'
  const cAt = P ? [[60, 250, 'start'], [60, 350, 'start']] : [[300, 250, 'middle'], [660, 250, 'middle']]
  const metG = pulse(A.since('metric3'), 1.2)
  const g2 = Math.max(metG, A.on('two3') ? 1 - A.p('kilometres3', 0.6) : 0) * (A.on('two3') ? 1 : metG > 0 ? 1 : 0)
  const g16 = Math.max(metG, A.on('sixteen3') ? 1 - A.p('kilometres3', 0.6) : 0)
  const neO = A.p('different3', 0.35, 0, backOut)
  const brA = A.p('between3', 0.4), brM = A.p('within3', 0.4)
  // char positions: "[" at 14 for both; AD 15–17 / 15–16; metric 19 / 18–23
  const adO = [chipCharX(cAt[0][0], cAt[0][2], cO, 15), chipCharX(cAt[0][0], cAt[0][2], cO, 18)]
  const adD = [chipCharX(cAt[1][0], cAt[1][2], cD, 15), chipCharX(cAt[1][0], cAt[1][2], cD, 17)]
  const mO = [chipCharX(cAt[0][0], cAt[0][2], cO, 19), chipCharX(cAt[0][0], cAt[0][2], cO, 20)]
  const mD = [chipCharX(cAt[1][0], cAt[1][2], cD, 18), chipCharX(cAt[1][0], cAt[1][2], cD, 24)]
  // ---- b4: the funnel
  const fO = A.p('rules4', 0.4, 0.3)
  const fBars = [
    { solid: A.p('one4', 0.4), textP: tp(A, 'one4', '1 · Longest prefix') },
    { solid: A.p('two4', 0.4), textP: tp(A, 'two4', '2 · Same prefix: lowest AD') },
    { solid: A.p('r3', 0.4), textP: tp(A, 'r3', '3 · One protocol: lowest metric'), sub: 'ties → ECMP', subP: tp(A, 'ties4', 'ties → ECMP') },
  ]
  const dropK = A.p('one4', 1.0, 0.3)
  const fChips = [
    { text: 'S /22', stop: true, drop: dropK },
    { text: 'O /24', drop: dropK },
    { text: 'S* /0', stop: true, drop: dropK },
  ]
  return (
    <g data-obj="rs metric">
      <RulesRail P={P} chips={rail} />
      <g opacity={mapO}>
        <ClinicRouters P={P} t={t} reduced={R} layout={layout}
          lans={{ South: { text: '10.2.0.1/32', o: lanO, hi: lanHi, costChip: { text: '1', o: lanO, pulse: lanCostPulse } } }}
          links={{
            'HQ-North': { cost: { text: '1', o: costO } },
            'HQ-South': { cost: { text: '1', o: costO, pulse: pulse(A.since('added0'), 0.9) }, flow: A.p('leaves0', 0.4) * (1 - A.p('north1', 0.4)) },
            'North-South': { cost: { text: '1', o: costO }, hi: pulse(A.since('link2'), 1.2), label: { text: '172.16.3.0/30', o: linkLabel, at: P ? [270, 274, 'middle'] : [240, 316, 'middle'] } },
          }}
          traces={[
            { via: lanO > 0.5 ? ['HQ', 'South', 'lan:South'] : ['HQ', 'South'], tone: dirSolid > 0.5 ? 'ok' : 'neutral', o: tr * (0.55 + 0.45 * dirSolid) * (1 + 0.6 * tieG), p: tr },
            { via: lanO > 0.5 ? ['HQ', 'North', 'South', 'lan:South'] : ['HQ', 'North', 'South'], tone: viaSolid > 0.5 && !(A.on('installs1') && !A.on('tie2')) ? 'ok' : 'neutral', o: tr * (0.55 + 0.45 * viaSolid) * (1 + 0.6 * tieG), p: tr },
          ]}
          pkts={pkts} />
        <RouteTable P={P} form="line" {...CG} title={title} titleP={titleP} rows={rows} />
        <Txt x={CG.tx} y={CG.rowsY} s={19} w={700} anchor="start" o={noteO}>{typ("South's LAN = loopback 10.2.0.1", tp(A, 'stands1', "South's LAN = loopback 10.2.0.1"))}</Txt>
        {A.on('wins1') && <Burst x={(G.span(0, 'via')?.x1 ?? 880) + 18} y={G.base(0) - 6} s={A.since('wins1')} r={14} reduced={R} />}
        <Tag x={P ? 250 : 720} y={P ? CG.titleY + 3 : CG.titleY - 6} h={P ? 26 : undefined} anchor="start" text="lowest wins" o={lowestO * (1 - A.p('lab2', 0.3))} />
        <Lt x={P ? 506 : 900} y={CG.titleY} s={19} w={700} anchor="end" o={labTagO}>{typ('Lab 26 · step 3', tp(A, 'lab2', 'Lab 26 · step 3', 0.3))}</Lt>
        {/* sums */}
        <g opacity={sumsO}>
          <SumPill x={sumAt[0][0]} y={sumAt[0][1]} text="1 + 1 = 2" p={tp(A, 'plus1', '1 + 1 = 2')} o={sum1} hiIdx={4} hiK={lanCostPulse} />
          <SumPill x={sumAt[1][0]} y={sumAt[1][1]} text="1 + 1 + 1 = 3" p={tp(A, 'three1', '1 + 1 + 1 = 3')} o={sum2} />
        </g>
        <Tag x={ecmpAt[0]} y={ecmpAt[1]} anchor="start" text="ECMP" s={20} o={ecmpO} />
      </g>
      {/* b3: the trap */}
      {trapO > 0.001 && (
        <g opacity={trapO}>
          <RouteChip x={cAt[0][0]} y={cAt[0][1]} anchor={cAt[0][2]} text={cO} o={A.p('trap3', 0.4, 0.2)} glows={[[19, 20, Math.max(metG, A.on('two3') && !A.on('different3') ? 1 : 0)]]} />
          <RouteChip x={cAt[1][0]} y={cAt[1][1]} anchor={cAt[1][2]} text={cD} o={A.p('trap3', 0.4, 0.4)} glows={[[18, 24, Math.max(metG, A.on('sixteen3') && !A.on('different3') ? 1 : 0)]]} />
          {P
            ? (
              <g>
                {/* the AD link (solid) and the metric link (dashed, with its ≠), km / kg, the two legend lines */}
                {(() => {
                  const y0 = cAt[0][1] + 19, y1 = cAt[1][1] - 19, ym = (y0 + y1) / 2
                  const ax0 = (adO[0] + adO[1]) / 2, ax1 = (adD[0] + adD[1]) / 2, mx0 = (mO[0] + mO[1]) / 2, mx1 = (mD[0] + mD[1]) / 2
                  const gA = pulse(A.since('between3'), 1.2), gM = pulse(A.since('within3'), 1.2)
                  return (
                    <g>
                      {gA > 0.001 && <line x1={ax0} y1={y0} x2={ax1} y2={y1} stroke={WARN} strokeWidth="10" strokeLinecap="round" opacity={0.35 * gA} />}
                      {gM > 0.001 && <line x1={mx0} y1={y0} x2={mx1} y2={y1} stroke={WARN} strokeWidth="10" strokeLinecap="round" opacity={0.35 * gM} />}
                      <line x1={ax0} y1={y0} x2={ax1} y2={y1} stroke={PRI} strokeWidth="2.6" opacity={brA} />
                      <line x1={mx0} y1={y0} x2={mx1} y2={y1} stroke={PRI} strokeWidth="2.4" strokeDasharray="5 4" opacity={neO} />
                      <Lt x={(mx0 + mx1) / 2 + 14} y={ym + 9} s={26} w={900} anchor="start" o={neO}>≠</Lt>
                      <g opacity={brA}>
                        <line x1={60} y1={cAt[1][1] + 66} x2={92} y2={cAt[1][1] + 66} stroke={PRI} strokeWidth="2.6" />
                        <Txt x={104} y={cAt[1][1] + 73} s={19} w={700} anchor="start">{typ('AD: between protocols', tp(A, 'between3', 'AD: between protocols'))}</Txt>
                      </g>
                      <g opacity={brM}>
                        <line x1={60} y1={cAt[1][1] + 104} x2={92} y2={cAt[1][1] + 104} stroke={PRI} strokeWidth="2.4" strokeDasharray="5 4" />
                        <Txt x={104} y={cAt[1][1] + 111} s={19} w={700} anchor="start">{typ('metric: within one protocol', tp(A, 'within3', 'metric: within one protocol'))}</Txt>
                      </g>
                    </g>
                  )
                })()}
              </g>
            )
            : (
              <g>
                <Txt x={(cAt[0][0] + cAt[1][0]) / 2 + 8} y={259} s={26} w={900} o={neO}>≠</Txt>
                {/* the bracket over the AD values */}
                <g opacity={brA}>
                  <path d={`M ${(adO[0] + adO[1]) / 2} 228 L ${(adO[0] + adO[1]) / 2} 216 L ${(adD[0] + adD[1]) / 2} 216 L ${(adD[0] + adD[1]) / 2} 228`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
                  <Txt x={((adO[0] + adO[1]) / 2 + (adD[0] + adD[1]) / 2) / 2} y={204} s={19} w={700}>{typ('AD: between protocols', tp(A, 'between3', 'AD: between protocols'))}</Txt>
                </g>
                {/* the bracket under the metrics */}
                <g opacity={brM}>
                  <path d={`M ${(mO[0] + mO[1]) / 2} 272 L ${(mO[0] + mO[1]) / 2} 284 L ${(mD[0] + mD[1]) / 2} 284 L ${(mD[0] + mD[1]) / 2} 272`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
                  <Txt x={((mO[0] + mO[1]) / 2 + (mD[0] + mD[1]) / 2) / 2} y={310} s={19} w={700}>{typ('metric: within one protocol', tp(A, 'within3', 'metric: within one protocol'))}</Txt>
                </g>
              </g>
            )}
        </g>
      )}
      {/* b3 «kilometres»: a ruler (OSPF's cost) ≠ a weight (EIGRP's metric) */}
      {trapO > 0.001 && <UnitsPic P={P} o={trapO} k1={A.p('kilometres3', 0.4, 0, backOut)} k2={A.p('kilometres3', 0.4, 0.5, backOut)} kNe={A.p('kilometres3', 0.3, 0.9)}
        x1={P ? 160 : (mO[0] + mO[1]) / 2} x2={P ? 380 : (mD[0] + mD[1]) / 2} y={P ? 540 : 410} />}
      {/* b4: the funnel */}
      <RuleFunnel P={P} o={fO} bars={fBars} chips={fChips.map(c => ({ ...c, o: A.p('rules4', 0.4, 0.5) }))} />
    </g>
  )
}
// metric b3's analogy as pictures: a ruler labelled km under OSPF's cost, a weight labelled kg under EIGRP's metric, ≠ between
function UnitsPic({ P, o = 1, k1 = 0, k2 = 0, kNe = 0, x1, x2, y }) {
  if (o <= 0.001) return null
  const pop = k => `scale(${0.6 + 0.4 * clamp(k)})`
  return (
    <g opacity={o} data-obj="units">
      {k1 > 0.001 && (
        <g opacity={clamp(k1)}>
          <g transform={`translate(${x1} ${y}) ${pop(k1)}`}>
            <rect x={-56} y={-14} width={112} height={28} rx="4" fill={tint('var(--warning)', 22)} stroke={PRI} strokeWidth="2.4" />
            {Array.from({ length: 13 }, (_, i) => <line key={i} x1={-48 + i * 8} y1={-14} x2={-48 + i * 8} y2={i % 4 === 0 ? 2 : -5} stroke={PRI} strokeWidth="2" />)}
          </g>
          <Txt x={x1} y={y + 50} s={22} w={800}>km</Txt>
        </g>
      )}
      {k2 > 0.001 && (
        <g opacity={clamp(k2)}>
          <g transform={`translate(${x2} ${y}) ${pop(k2)}`}>
            <circle cx={0} cy={-20} r={8} fill="none" stroke={PRI} strokeWidth="3" />
            <path d="M -30 22 L -20 -12 L 20 -12 L 30 22 Z" fill={tint('var(--text-secondary)', 30)} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
          </g>
          <Txt x={x2} y={y + 50} s={22} w={800}>kg</Txt>
        </g>
      )}
      <Txt x={(x1 + x2) / 2} y={y + 12} s={34} w={900} o={clamp(kNe)}>≠</Txt>
    </g>
  )
}
// a mono sum pill with one character glowing (the destination's own cost)
function SumPill({ x, y, text, p = 1, o = 1, hiIdx = -1, hiK = 0 }) {
  if (o <= 0.001) return null
  const s = 20, cw = s * 0.6
  const W = text.length * cw + 28, H = 34
  return (
    <g opacity={o} data-obj="sum">
      <rect x={x} y={y - H / 2} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
      {hiIdx >= 0 && hiK > 0.001 && <rect x={x + 14 + hiIdx * cw - 3} y={y - 13} width={cw + 6} height={26} rx="5" fill={WARN} opacity={0.4 * hiK} />}
      <text x={x + 14} y={y + 7} fontSize={s} fontWeight="700" fontFamily={MONO} fill={PRI} xmlSpace="preserve" style={{ whiteSpace: 'pre' }}>{typ(text, p)}</text>
    </g>
  )
}

registerAnims({
  'rs-open': RsOpen,
  'rs-contains': RsContains,
  'rs-longest': RsLongest,
  'rs-ad': RsAd,
  'rs-metric': RsMetric,
})
