'use client'
// Chapter 2.2 Part 2 scenes, file e: duplex, mismatch, mtu, jumbo, symptoms, final.
// Source of truth: docs/video-plans/network-plus-2-2b.md (APPROVED v2.2), the scenes' tables and Phone lines, plus Part 1's shared sections
// (docs/video-plans/network-plus-2-2.md: Conventions, "Shared drawings — np-2-2.js", "Scenes → files"). Cue keys come from
// ch-2-2b-lesson.js. Shared drawings: np-2-2.js (FrameBar for mtu), np-2-1c.js (Board21B for final, with np-2-2c.js's
// WB_DECK_22B), np-2-1a.js (CmdCard), np-1-7.js (StepList), np-1-5.js (DockChip), np-1-6.js (Dev, Lt), np-1-2.js (Appl).
// - `duplex-basics` (duplex): DuplexLink (CoreSW · Fa0/2 ↔ ExamPC2): the two settings, full vs half, autonegotiation, the
//   1000BASE-T and fiber exceptions, Lab 31's `show interfaces status`
// - `duplex-mismatch` (mismatch): the old switch port set by hand, the PC's guess, the collision, the 64-byte strip,
//   CounterCards (late collisions vs CRC errors + runts), the user's view, the pattern and the fix on the new core
// - `mtu-sizes` (mtu): FrameBar's sums, the MTU bracket and its trap, the to-scale jumbo row, UseChips
// - `mtu-hops` (jumbo): HopPath (imaging server → CoreSW → archive storage), the what-if drop, ping vs copy, the router's
//   DF inset, the big-ping CmdCard, PacketSum (20 + 8 + 8,972 = 9,000), Dana's plan (StepList), the 3560's gigabit ports
// - `ll-symptoms` (symptoms): the symptom → cause → fix table (phone: cards two to a page)
// - `ll-final` (final): Dana's whiteboard answered (Board21B + WB_DECK_22B), then five look-alike cards in one column
// Drawings that live here: DuplexLink, CounterCards, Strip64, UseChips, HopPath, PacketSum (+ the symptoms table and the
// look-alike column, built locally like 2.1's final: np-1-5 RowTable has no two-line cells and np-1-7 LookAlikes no
// one-column five-card layout).
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Appl, Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Lt } from '@/components/guide/lessonAnims/np-1-6'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { StepList } from '@/components/guide/lessonAnims/np-1-7'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { CmdCard } from '@/components/guide/lessonAnims/np-2-1a'
import { Board21B, board21Geo } from '@/components/guide/lessonAnims/np-2-1c'
import { WB_DECK_22B } from '@/components/guide/lessonAnims/np-2-2c'
import { FrameBar, frameBarGeo } from '@/components/guide/lessonAnims/np-2-2'

const { Txt, XBadge, Burst, clamp, mix, bump } = KIT

const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)', OK = 'var(--success)', WARN = 'var(--warning)', FAULT = 'var(--error)'
const FAULT_TEXT = 'var(--error-text)'
const lin = x => x
const smooth = x => x * x * (3 - 2 * x)
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// bold UI-font width (np-1-8 textW runs ≈ 10% short at 800)
const bw = (text, s = 19, w = 700) => textW(text, s) * (w >= 800 ? 1.12 : 1.04)
// cue helpers that tolerate a cue the scene doesn't define
const has = (A, k) => !!k && A.has(k)
const on = (A, k, d = 0) => has(A, k) && A.on(k, d)
const pp = (A, k, dur = 0.45, delay = 0, ease) => (has(A, k) ? A.p(k, dur, delay, ease) : 0)
const since = (A, k) => (has(A, k) ? A.since(k) : -Infinity)
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = since(A, k) - delay; return Number.isFinite(s) && !A.reduced ? bump(s, dur) : 0 }
// typing progress of a text on its cue (≈ 22 characters a second, at least 0.35 s)
const tpc = (A, k, text, delay = 0, rate = 22) => pp(A, k, Math.max(0.35, String(text || '').length / rate), delay, lin)
// fade in on `a`, out on `b`
const io = (A, a, b, dIn = 0.4, dOut = 0.4, dlIn = 0, dlOut = 0) => pp(A, a, dIn, dlIn) * (b ? 1 - pp(A, b, dOut, dlOut) : 1)
// the latest of a list of [cue, text, opts] steps whose cue has fired: { text, p (typing), k, warn }. opts.pop = appears
// whole (a beat's last word); opts.delay = typing starts later.
const stage = (A, steps) => {
  let cur = { text: '', p: 0, k: null }
  for (const [k, text, opt = {}] of steps) {
    if (k == null) cur = { text, p: 1, k: null, ...opt }
    else if (on(A, k, opt.delay || 0)) cur = { text, p: opt.pop ? 1 : tpc(A, k, text, opt.delay || 0), k, o: opt.pop ? pp(A, k, 0.25, opt.delay || 0) : 1, ...opt }
  }
  return cur
}
const burstAt = (A, k, x, y, opts = {}) => (has(A, k) && Number.isFinite(A.since(k)) ? <Burst key={`bu-${k}-${x}`} x={x} y={y} s={A.since(k) - (opts.delay || 0)} r={opts.r || 22} reduced={A.reduced} color={opts.color} up={opts.up} /> : null)
const lerpP = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const x0Of = (x, w, anchor) => (anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x)

// ---------------------------------------------------------------------------------------------------------------------
// small local drawings
// a soft fill behind something (the plan's "glow": ≥ 0.4 s, never a colour change alone)
function Glow({ x, y, w, h, k, c = WARN, rx = 8, pad = 5 }) {
  if (!(k > 0.001)) return null
  // round 1–2 (motion MUST #12): a 2-unit outline over a ≤ 10 % tint, so the text inside keeps its contrast
  return (
    <g opacity={clamp(k)}>
      <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.07} />
      <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill="none" stroke={c} strokeWidth="2" />
    </g>
  )
}
// an opaque pill: y = its vertical centre; text 19 / 800; tone warn | ok | fault | sec; dash = a ghost / slot
function Pill({ x, y, text, shown, o = 1, s = 19, anchor = 'middle', hi = 0, tone, dash, icon, w: fw, ring = 0 }) {
  if (!(o > 0.001) || !text) return null
  const iw = icon ? 40 : 0
  const w = (fw || bw(text, s, 800)) + 24 + iw
  const h = s + 13
  const x0 = x0Of(x, w, anchor)
  const c = tone === 'warn' ? WARN : tone === 'ok' ? OK : tone === 'fault' ? FAULT : tone === 'sec' ? SEC : PRI
  const txt = shown == null ? text : shown
  return (
    <g opacity={o} data-obj="tag">
      <Glow x={x0} y={y - h / 2} w={w} h={h} k={hi} rx={h / 2} c={tone === 'ok' ? OK : WARN} />
      <rect x={x0} y={y - h / 2} width={w} height={h} rx={h / 2} fill="var(--surface)" stroke={c} strokeWidth="2" strokeDasharray={dash ? '6 5' : undefined} />
      {icon}
      <Txt x={x0 + 12 + iw} y={y + s * 0.36} s={s} w={800} anchor="start" fill={tone === 'fault' ? FAULT_TEXT : dash ? SEC : PRI}>{txt}</Txt>
      {ring > 0.001 && <rect x={x0 - 5} y={y - h / 2 - 5} width={w + 10} height={h + 10} rx={h / 2 + 5} fill="none" stroke={PRI} strokeWidth="2.4" opacity={ring} />}
    </g>
  )
}
// a ✓ disc (success)
function OkDot({ x, y, r = 11, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y})`}>
      <circle r={r} fill={OK} stroke="var(--background)" strokeWidth="1.5" />
      <path d={`M ${-r * 0.45} 0 L ${-r * 0.1} ${r * 0.38} L ${r * 0.5} ${-r * 0.38}`} fill="none" stroke="var(--background)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// a chip riding a link: a rounded box (text 19 / 800, or a text-less dot when `text` is empty)
function RideChip({ x, y, text, o = 1, w, tone, dash, cut = 0, s = 19 }) {
  if (!(o > 0.001)) return null
  if (!text) return <circle cx={x} cy={y} r={9} fill={tone === 'warn' ? WARN : tone === 'fault' ? FAULT : PRI} opacity={o} />
  const W = w || bw(text, s, 800) + 22, H = s + 9
  const c = tone === 'warn' ? WARN : tone === 'fault' ? FAULT : SEC
  const keep = 1 - 0.55 * clamp(cut) // a cut-off frame: its tail is gone
  return (
    <g opacity={o} data-obj="chip">
      <rect x={x - W / 2} y={y - H / 2} width={W * keep} height={H} rx="8" fill="var(--surface)" stroke={c} strokeWidth="2.4" strokeDasharray={dash ? '6 5' : undefined} />
      {cut > 0.001 && <path d={`M ${x - W / 2 + W * keep} ${y - H / 2} l -6 ${H / 4} l 6 ${H / 4} l -6 ${H / 4} l 6 ${H / 4}`} fill="none" stroke={FAULT} strokeWidth="2.4" opacity={clamp(cut)} />}
      {keep > 0.7 && <Txt x={x - W / 2 + (W * keep) / 2} y={y + s * 0.36} s={s} w={800}>{text}</Txt>}
    </g>
  )
}
// a line of text typed in, with an optional glow behind (a part of it), a ring and an amber what-if fill
function TLine({ x, y, text, p = 1, o = 1, anchor = 'start', s = 19, w = 700, warn = 0, hi = 0, hiPart, ring = 0, fill = PRI, mono, halo }) {
  if (!(o > 0.001) || !text || !(p > 0.001)) return null
  const full = String(text)
  const W = bw(full, s, w)
  const x0 = x0Of(x, W, anchor)
  const shown = typ(full, p)
  let gx = x0, gw = W
  if (hiPart && full.includes(hiPart)) { gx = x0 + bw(full.slice(0, full.indexOf(hiPart)), s, w); gw = bw(hiPart, s, w) }
  return (
    <g opacity={o}>
      {warn > 0.001 && <rect x={x0 - 6} y={y - s + 1} width={W + 12} height={s + 5} rx="6" fill={WARN} opacity={0.12 * clamp(warn)} />}
      {warn > 0.001 && <rect x={x0 - 6} y={y - s + 1} width={W + 12} height={s + 5} rx="6" fill="none" stroke={WARN} strokeWidth="2" strokeDasharray="5 4" opacity={clamp(warn)} />}
      <Glow x={gx - 2} y={y - s} w={gw + 4} h={s + 6} k={hi} rx={6} pad={3} />
      {halo
        ? <Lt x={x} y={y} s={s} w={w} anchor={anchor} fill={fill} mono={mono}>{shown}</Lt>
        : <Txt x={x} y={y} s={s} w={w} anchor={anchor} fill={fill} mono={mono}>{shown}</Txt>}
      {ring > 0.001 && <rect x={x0 - 8} y={y - s - 4} width={W + 16} height={s + 14} rx="8" fill="none" stroke={PRI} strokeWidth="2.4" opacity={clamp(ring)} />}
    </g>
  )
}
// a card of centred (or start-anchored) lines on --surface: lines [{ text, p, o }], baselines ys
function LineCard({ x, ys, lines = [], anchor = 'middle', o = 1, hi = 0, s = 19, w = 800, tone, padX = 16, glyph }) {
  if (!(o > 0.001)) return null
  const vis = lines.map((l, i) => ({ ...l, y: ys[i] })).filter(l => l.text && dflt(l.o) > 0.001)
  if (!vis.length) return null
  const W = Math.max(...vis.map(l => bw(l.text, s, w))) + 2 * padX
  const x0 = x0Of(x, W, anchor)
  const y0 = vis[0].y - s - 7, y1 = vis[vis.length - 1].y + 11
  const c = tone === 'warn' ? WARN : SEC
  return (
    <g opacity={o} data-obj="card">
      <Glow x={x0} y={y0} w={W} h={y1 - y0} k={hi} rx={10} />
      <rect x={x0} y={y0} width={W} height={y1 - y0} rx="10" fill="var(--surface)" stroke={c} strokeWidth="2" />
      {vis.map((l, i) => <Txt key={i} x={anchor === 'middle' ? x : x0 + padX} y={l.y} s={s} w={w} anchor={anchor === 'middle' ? 'middle' : 'start'} o={dflt(l.o)}>{typ(l.text, dflt(l.p))}</Txt>)}
      {glyph}
    </g>
  )
}
// a "?" bubble
function QBubble({ x, y, o = 1, s = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="question">
      <circle r="15" fill="var(--surface)" stroke={WARN} strokeWidth="2.4" />
      <Txt x={0} y={7} s={20} w={900}>?</Txt>
    </g>
  )
}
// a horizontal progress bar with a label on its left: p = fill (0..1)
function Bar({ x, y, w = 140, p = 0, o = 1, label, tone = 'warn', anchor = 'middle' }) {
  if (!(o > 0.001)) return null
  const lw = label ? bw(label, 19, 700) + 10 : 0
  const x0 = x0Of(x, lw + w, anchor)
  const c = tone === 'warn' ? WARN : OK
  return (
    <g opacity={o} data-obj="bar">
      {label && <Txt x={x0} y={y + 6} s={19} w={700} anchor="start">{label}</Txt>}
      <rect x={x0 + lw} y={y - 9} width={w} height={18} rx="5" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {p > 0.001 && <rect x={x0 + lw + 2} y={y - 7} width={Math.max(2, (w - 4) * clamp(p))} height={14} rx="4" fill={c} opacity="0.85" />}
    </g>
  )
}

// =====================================================================================================================
// DuplexLink — one link, two ends (desktop horizontal, phone vertical)
// =====================================================================================================================
// Desktop: the switch end (Dev `switch` s 0.9) at (200, 250), its name under it (200, 290); the PC (Dev `pc`) at (760, 250),
// name (760, 296); the link x 254–722 as two lanes y 236 (→) and y 264 (←) for full duplex, or one shared lane y 250;
// per-end config lines above (start-anchored x 60 at y 160 / 184 for the switch, end-anchored x 900 for the PC).
// Phone: the switch (270, 150), the PC (270, 400), names start-anchored x 330 (y 156 / 406); config lines in the LEFT
// column x 24 (switch y 146 / 170 / 194, PC y 392 / 416); lanes x 256 (↓) / 284 (↑), y 172–374.
// Props: ends { sw | pc: { name, name2, nameK (0..1 crossfade to name2), hi, cfg: [{ text, p, o, warn, hi, hiPart, ring }],
// slotO (dashed config slot), q (a "?" in the slot) } }, split (0 one line → 1 two lanes), mis (0..1: the PC's half merges
// to one shared lane), hi (the link glows), chips [{ lane: 'fwd' | 'back', u, text, o, cut, side (phone: x offset), tone,
// dash }], marks (children drawn over the link).
function duplexGeo(P, near) {
  // round 1 (phone #7): the duplex scene's phone config lines sit beside their own device, under its name
  if (P && near) {
    return {
      P, sw: [270, 150], pc: [270, 400], a: [270, 172], b: [270, 374],
      name: { sw: [330, 156], pc: [330, 406] }, nameAnchor: 'start',
      cfg: { sw: { x: 330, ys: [182, 206], anchor: 'start' }, pc: { x: 330, ys: [432, 456], anchor: 'start' } },
      slot: { sw: [320, 164, 516, 214], pc: [320, 414, 516, 464] }, q: { sw: [344, 189], pc: [344, 439] },
    }
  }
  return P
    ? {
      P, sw: [270, 150], pc: [270, 400], a: [270, 172], b: [270, 374],
      name: { sw: [330, 156], pc: [330, 406] }, nameAnchor: 'start',
      cfg: { sw: { x: 24, ys: [146, 170, 194], anchor: 'start' }, pc: { x: 24, ys: [388, 412], anchor: 'start' } },
      slot: { sw: [16, 128, 214, 204], pc: [16, 374, 214, 426] }, q: { sw: [44, 154], pc: [44, 400] },
    }
    : {
      P, sw: [200, 250], pc: [760, 250], a: [254, 250], b: [722, 250],
      name: { sw: [200, 290], pc: [760, 296] }, nameAnchor: 'middle',
      cfg: { sw: { x: 60, ys: [160, 184], anchor: 'start' }, pc: { x: 900, ys: [160, 184], anchor: 'end' } },
      slot: { sw: [50, 138, 300, 196], pc: [660, 138, 910, 196] }, q: { sw: [80, 167], pc: [880, 167] },
    }
}
const LANE = 14
const laneOff = (u, split, mis) => LANE * clamp(split) * (1 - clamp(mis) * smooth(clamp((u - 0.42) / 0.16)))
function lanePt(G, lane, u, split, mis = 0) {
  const base = lerpP(G.a, G.b, clamp(u))
  const sg = lane === 'fwd' ? -1 : lane === 'back' ? 1 : 0
  const d = sg * laneOff(clamp(u), split, mis)
  return G.P ? [base[0] + d, base[1]] : [base[0], base[1] + d]
}
function Chevron({ at, dir, o = 1 }) {
  if (!(o > 0.001)) return null
  const [x, y] = at, [dx, dy] = dir
  const px = -dy, py = dx
  return <path d={`M ${x - dx * 6 + px * 6} ${y - dy * 6 + py * 6} L ${x + dx * 4} ${y + dy * 4} L ${x - dx * 6 - px * 6} ${y - dy * 6 - py * 6}`} fill="none" stroke={SEC} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity={o} />
}
function DuplexLink({ P, t = 0, reduced, o = 1, ends = {}, split = 0, mis = 0, hi = 0, chips = [], near, children }) {
  if (!(o > 0.001)) return null
  const G = duplexGeo(P, near)
  const N = 30
  const pts = lane => Array.from({ length: N + 1 }, (_, i) => lanePt(G, lane, i / N, split, mis))
  const dir = G.P ? [0, 1] : [1, 0]
  const els = []
  // the link
  els.push(
    <g key="link" data-obj="link">
      {hi > 0.001 && <path d={dOf(pts('shared'))} fill="none" stroke={WARN} strokeWidth={14 + 26 * clamp(split)} strokeLinecap="round" opacity={0.28 * clamp(hi)} />}
      <path d={dOf(pts('fwd'))} fill="none" stroke={SEC} strokeWidth="3" strokeLinecap="round" />
      <path d={dOf(pts('back'))} fill="none" stroke={SEC} strokeWidth="3" strokeLinecap="round" />
      <Chevron at={lanePt(G, 'fwd', 0.33, split, mis)} dir={dir} o={clamp((split - 0.5) * 2)} />
      <Chevron at={lanePt(G, 'back', 0.2, split, mis)} dir={[-dir[0], -dir[1]]} o={clamp((split - 0.5) * 2)} />
    </g>,
  )
  // the devices + names
  ;['sw', 'pc'].forEach(id => {
    const e = ends[id] || {}
    const [x, y] = G[id]
    els.push(<Dev key={`d${id}`} type={id === 'sw' ? 'switch' : 'pc'} x={x} y={y} s={0.9} t={t} reduced={reduced} hi={dflt(e.hi, 0)} />)
    const [nx, ny] = G.name[id]
    const k = clamp(dflt(e.nameK, 0))
    if (e.name && k < 0.999) els.push(<Lt key={`n${id}`} x={nx} y={ny} s={19} w={800} anchor={G.nameAnchor} o={1 - k}>{e.name}</Lt>)
    if (e.name2 && k > 0.001) els.push(<Lt key={`n2${id}`} x={nx} y={ny} s={19} w={800} anchor={G.nameAnchor} o={k}>{e.name2}</Lt>)
    // config slot + "?" + lines
    const C = G.cfg[id]
    const sl = G.slot[id]
    if (dflt(e.slotO, 0) > 0.001) els.push(<rect key={`sl${id}`} x={sl[0]} y={sl[1]} width={sl[2] - sl[0]} height={sl[3] - sl[1]} rx="10" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" opacity={e.slotO} />)
    if (dflt(e.q, 0) > 0.001) els.push(<QBubble key={`q${id}`} x={G.q[id][0]} y={G.q[id][1]} o={e.q} />)
    ;(e.cfg || []).forEach((l, i) => {
      if (!l || C.ys[i] == null) return
      els.push(<TLine key={`c${id}${i}`} x={C.x} y={C.ys[i]} text={l.text} p={dflt(l.p)} o={dflt(l.o)} anchor={C.anchor} warn={l.warn || 0} hi={l.hi || 0} hiPart={l.hiPart} ring={l.ring || 0} />)
    })
  })
  // chips riding the lanes
  chips.forEach((c, i) => {
    if (!(dflt(c.o) > 0.001)) return
    const [x, y] = lanePt(G, c.lane, c.u, split, mis)
    els.push(<RideChip key={`ch${i}`} x={x + (P ? c.side || 0 : 0)} y={y} text={c.text} o={dflt(c.o)} cut={c.cut || 0} tone={c.tone} dash={c.dash} />)
  })
  return <g opacity={o} data-obj="duplex link">{els}{children}</g>
}
// where a fraction of the link is (for bursts and marks)
const dlPt = (P, lane, u, split = 1, mis = 0) => lanePt(duplexGeo(P), lane, u, split, mis)
// a chip's fade at the ends of its run
const runO = (u, lo = 0.04, hi = 0.96) => clamp(Math.min((u - lo) / 0.08 + 1, (hi - u) / 0.08 + 1))

// =====================================================================================================================
// CounterCards — the two ends' interface counters (desktop under each end; phone two cards side by side y 500–640)
// =====================================================================================================================
// CounterCard({ P, which: 'sw' | 'pc', title, rows: [{ label, o, p, hi }], o, slot (0..1 dashed empty slot), q (0..1 "?"),
// qS (pulse scale), hi, t }) — a rising row shows "▲ rising" in red (a real fault) with a small bobbing ▲.
const CC_GEO = { d: { sw: [60, 320, 380, 420], pc: [580, 320, 900, 420] }, p: { sw: [24, 500, 266, 640], pc: [274, 500, 516, 640] } }
function CounterCard({ P, which, title, rows = [], o = 1, slot = 0, q = 0, qS = 1, hi = 0, t = 0, reduced }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = (P ? CC_GEO.p : CC_GEO.d)[which]
  const els = []
  const solid = clamp(1 - slot)
  if (slot > 0.001) els.push(<rect key="sl" x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 5" opacity={slot} />)
  if (q > 0.001) els.push(<QBubble key="q" x={(x0 + x1) / 2} y={(y0 + y1) / 2} o={q} s={qS * 1.3} />)
  if (solid > 0.001) {
    const bob = reduced ? 0 : -2.5 * Math.max(0, Math.sin(t * 5))
    const rowEls = []
    let y = y0 + 28
    rowEls.push(<Txt key="t" x={x0 + 16} y={y} s={19} w={800} anchor="start">{title}</Txt>)
    rows.forEach((r, i) => {
      const ro = dflt(r.o)
      y += P ? 24 : 28
      const ly = y
      const ry = P ? (y += 24) : y
      if (!(ro > 0.001)) return
      const rp = dflt(r.p)
      rowEls.push(
        <g key={i} opacity={ro}>
          <Glow x={x0 + 8} y={ly - 19} w={x1 - x0 - 16} h={(P ? ry - ly : 0) + 25} k={r.hi || 0} rx={6} pad={2} />
          <Txt x={x0 + 16} y={ly} s={19} w={700} anchor="start">{typ(r.label, rp)}</Txt>
          {rp > 0.95 && (
            <g>
              <path d={P ? `M ${x0 + 16} ${ry - 2 + bob} l 8 -13 l 8 13 Z` : `M ${x1 - 104} ${ry - 2 + bob} l 8 -13 l 8 13 Z`} fill={FAULT} />
              <Txt x={P ? x0 + 38 : x1 - 16} y={ry} s={19} w={800} anchor={P ? 'start' : 'end'} fill={FAULT_TEXT}>rising</Txt>
            </g>
          )}
        </g>,
      )
    })
    els.push(
      <g key="card" opacity={solid}>
        <Glow x={x0} y={y0} w={x1 - x0} h={y1 - y0} k={hi} rx={10} />
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
        {rowEls}
      </g>,
    )
  }
  return <g opacity={o} data-obj="counters">{els}</g>
}

// =====================================================================================================================
// Strip64 — one frame as a strip with its first 64 bytes marked and an FCS cell at its end (mismatch b3–b5)
// =====================================================================================================================
// Desktop the band x 120–840, y 450–500 (labels y 440); phone x 24–516, y 446–486 (labels y 440).
function stripGeo(P) {
  return P ? { x0: 24, x1: 516, y: 452, h: 38, ly: 438, mark: 46, fcs: 56 } : { x0: 120, x1: 840, y: 450, h: 50, ly: 440, mark: 60, fcs: 70 }
}
function Strip64({ P, o = 1, p = 1, fill = 0, mark = 0, markLbl = 0, marker, burst, lateO = 0, neverO = 0, fcsLbl = 0, fcsHi = 0, crcO = 0, fcsX = 0, sw, children }) {
  if (!(o > 0.001)) return null
  const S = stripGeo(P)
  const W = S.x1 - S.x0
  const xf = S.x1 - S.fcs
  const els = []
  const dw = W * clamp(p)
  els.push(<rect key="r" x={S.x0} y={S.y} width={Math.max(2, dw)} height={S.h} rx="6" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />)
  if (fill > 0.001) els.push(<rect key="f" x={S.x0 + 2} y={S.y + 2} width={Math.max(0, (xf - S.x0 - 4) * clamp(fill))} height={S.h - 4} rx="4" fill={PRI} opacity="0.12" />)
  if (p > 0.97) {
    els.push(<line key="fl" x1={xf} y1={S.y} x2={xf} y2={S.y + S.h} stroke={PRI} strokeWidth="2" />)
    els.push(<Glow key="fg" x={xf + 2} y={S.y} w={S.fcs - 4} h={S.h} k={fcsHi} rx={5} pad={2} />)
    if (fcsLbl > 0.001) els.push(<Txt key="ft" x={xf + S.fcs / 2} y={S.y + S.h / 2 + 7} s={19} w={800} o={fcsLbl}>FCS</Txt>)
    if (fcsX > 0.001) els.push(<XBadge key="fx" x={P ? xf - 16 : S.x1 + 18} y={S.y + S.h / 2} s={0.6} o={fcsX} />)
  }
  if (mark > 0.001) {
    els.push(<rect key="m" x={S.x0 + 2} y={S.y + 2} width={S.mark * clamp(mark)} height={S.h - 4} rx="4" fill={SEC} opacity="0.35" />)
    els.push(<line key="ml" x1={S.x0 + S.mark} y1={S.y - 6} x2={S.x0 + S.mark} y2={S.y + S.h + 4} stroke={PRI} strokeWidth="2.4" strokeDasharray="4 3" opacity={clamp(mark)} />)
  }
  if (markLbl > 0.001) els.push(<Lt key="mt" x={S.x0} y={S.ly} s={19} w={800} anchor="start" o={markLbl}>first 64 bytes</Lt>)
  if (sw && dflt(sw.o) > 0.001) els.push(<RideChip key="sw" x={S.x0 + W * sw.u} y={S.y + S.h / 2} text={P ? '' : 'switch sends'} o={sw.o} />)
  if (marker && dflt(marker.o) > 0.001) {
    const mx = S.x0 + W * marker.u
    els.push(<path key="mk" d={`M ${mx - 8} ${S.y - 14} L ${mx + 8} ${S.y - 14} L ${mx} ${S.y - 3} Z`} fill={WARN} opacity={marker.o} />)
  }
  if (burst) els.push(<g key="bu">{burst}</g>)
  if (lateO > 0.001 && marker) {
    if (P) els.push(<Lt key="lt" x={516} y={S.ly} s={19} w={800} anchor="end" fill={FAULT_TEXT} o={lateO}>late collision</Lt>)
    else els.push(<Lt key="lt" x={S.x0 + W * marker.u} y={S.ly} s={19} w={800} anchor="middle" fill={FAULT_TEXT} o={lateO}>late collision</Lt>)
  }
  if (neverO > 0.001 && !P) els.push(<Lt key="nv" x={S.x1} y={S.ly} s={19} w={700} anchor="end" fill={SEC} o={neverO}>healthy link: never</Lt>)
  if (crcO > 0.001) els.push(<Lt key="crc" x={S.x1} y={S.ly} s={19} w={800} anchor="end" o={crcO}>FCS = CRC checksum</Lt>)
  return <g opacity={o} data-obj="frame strip">{els}{children}</g>
}

// =====================================================================================================================
// duplex — Speed, duplex, and autonegotiation
// =====================================================================================================================
function DuplexBasics({ A, P }) {
  const b = A.b, t = A.t
  const els = []
  // the link: one plain line (b0) → two lanes on «Full» → one on «Half» → two again on «autonegotiation»
  const split = b === 0 ? 0 : b === 1 ? pp(A, 'full1', 0.5) * (1 - pp(A, 'half1', 0.5)) : b === 2 ? pp(A, 'autonegotiation2', 0.5) : 1
  const linkHi = bmp(A, 'ethernet0', 1.4)
  // config lines
  const speedTxt = P ? 'speed: 10/100/1G…' : 'speed: 10 / 100 / 1000…'
  const l1 = id => stage(A, [
    ['speed0', speedTxt],
    ['autonegotiation2', 'auto'],
    ...(id === 'sw' ? [['spd3', 'speed 1000 (fixed)', { warn: 1 }], ['fiber3', 'auto']] : []),
  ])
  const l2 = stage(A, [['duplex0', 'duplex: ?', { pop: true }], ['autonegotiation2', ''], ['best2', '100 · full ✓']])
  const l2Hi = Math.max(bmp(A, 'support2', 1.4), bmp(A, 'agreed4', 1.4))
  const cfg = id => {
    const a = l1(id)
    return [
      { text: a.text, p: a.p, o: dflt(a.o), warn: a.warn ? 1 : 0, hi: b === 0 ? bmp(A, 'thousand0', 1.4) : 0, hiPart: P ? '1G…' : '1000…' },
      { text: l2.text, p: l2.p, o: dflt(l2.o), hi: l2Hi },
    ]
  }
  const slotO = io(A, 'settings0', 'autonegotiation2', 0.4, 0.4)
  const q = io(A, 'agree0', 'speed0', 0.3, 0.25)
  // chips
  const chips = []
  if (b === 1) {
    // full duplex: both directions at the same moment
    if (on(A, 'full1') && !on(A, 'half1', 0.4)) {
      const ph = ((Math.max(0, since(A, 'full1') - 0.3)) / 1.5) % 1
      const fo = 1 - pp(A, 'half1', 0.3)
      const u = mix(0.09, 0.91, ph)
      chips.push({ lane: 'fwd', u, text: P ? '' : 'frame', o: runO(ph) * fo })
      chips.push({ lane: 'back', u: 1 - u, text: P ? '' : 'frame', o: runO(ph) * fo })
    }
    // half duplex: taking turns
    if (on(A, 'half1', 0.4) && !on(A, 'senders1', 0.3)) {
      const s = since(A, 'half1') - 0.4
      const c = s % 2.4
      const q = c < 1.2 ? c / 1.2 : 1 - (c - 1.2) / 1.2
      chips.push({ lane: c < 1.2 ? 'fwd' : 'back', u: mix(0.09, 0.91, q), text: P ? '' : 'frame', o: runO(q) * (1 - pp(A, 'senders1', 0.3)) })
    }
    // two senders at once → a collision in the middle
    if (on(A, 'senders1')) {
      const gap = Math.max(0.4, since(A, 'senders1') - since(A, 'collision1'))
      const k = clamp(since(A, 'senders1') / gap)
      const fo = 1 - pp(A, 'collision1', 0.35, 0.15)
      chips.push({ lane: 'fwd', u: mix(0.09, P ? 0.44 : 0.43, k), text: P ? '' : 'frame', o: fo })
      chips.push({ lane: 'back', u: mix(0.91, P ? 0.56 : 0.57, k), text: P ? '' : 'frame', o: fo })
    }
  }
  if (b === 2 && on(A, 'advertises2')) {
    const k = clamp(since(A, 'advertises2') / 1.9)
    const txt = 'I can: 100 · full / half'
    const ptx = 'can: 100 · full/half'
    const u = P ? k : mix(0.22, 0.78, k)
    chips.push({ lane: 'fwd', u, text: P ? ptx : txt, o: runO(k, 0.02, 0.9), side: -112 })
    // (phone: the right-hand chip is gone before it reaches CoreSW's config lines beside the switch)
    chips.push({ lane: 'back', u: 1 - u, text: P ? ptx : txt, o: runO(1 - k, P ? 0.3 : 0.1, 0.98), side: 112 })
  }
  els.push(
    <DuplexLink key="dl" P={P} t={t} reduced={A.reduced} split={split} hi={linkHi} chips={chips} near
      ends={{
        sw: { name: 'CoreSW · Fa0/2', cfg: cfg('sw'), slotO, q },
        pc: { name: 'ExamPC2', cfg: cfg('pc'), slotO, q },
      }}
    >
      {burstAt(A, 'collision1', ...dlPt(P, 'shared', 0.5, 0), { r: 20 })}
      {(() => {
        // round 1 (motion nice): the collision stays marked after its burst, until the next beat's autonegotiation
        const co = io(A, 'collision1', 'autonegotiation2', 0.25, 0.3, 0.3)
        if (!(co > 0.001)) return null
        const [cx, cy] = dlPt(P, 'shared', 0.5, 0)
        return <g opacity={co}><XBadge x={P ? cx + 34 : cx} y={P ? cy : cy - 30} s={0.6} tone="neutral" /><Lt x={P ? cx + 56 : cx + 22} y={P ? cy + 7 : cy - 24} s={19} w={800} anchor="start">collision</Lt></g>
      })()}
      {/* «agree» (b3): two small arrows cross between the ends */}
      {b === 3 && on(A, 'agree3') && (() => {
        const k = clamp(since(A, 'agree3') / 1.4)
        const fo = runO(k, 0.02, 0.98) * (1 - pp(A, 'agree3', 0.3, 1.5))
        const d = P ? [0, 1] : [1, 0]
        return <g opacity={fo}><Chevron at={dlPt(P, 'fwd', k)} dir={d} /><Chevron at={dlPt(P, 'back', 1 - k)} dir={[-d[0], -d[1]]} /></g>
      })()}
      {(() => {
        // round 1 (motion nice): «timing» a clock slides to the end that sets the timing signal
        const co = io(A, 'timing3', 'lab4', 0.3, 0.4)
        if (!(co > 0.001)) return null
        const k = smooth(pp(A, 'timing3', 0.9, 0, lin))
        const [x, y] = P ? [232, mix(273, 205, k)] : [mix(488, 306, k), 210]
        const ang = (A.reduced ? 0 : t * 4) % (Math.PI * 2)
        return (
          <g opacity={co} data-obj="clock">
            <circle cx={x} cy={y} r={13} fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
            <line x1={x} y1={y} x2={x} y2={y - 8} stroke={PRI} strokeWidth="2.2" strokeLinecap="round" />
            <line x1={x} y1={y} x2={x + 7 * Math.cos(ang)} y2={y + 7 * Math.sin(ang)} stroke={PRI} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )
      })()}
    </DuplexLink>,
  )
  // round 1 (beginner): the dock chip names job three, the old PC; this scene shows the new core working as it should
  els.push(<TLine key="how" x={P ? 24 : 40} y={P ? 98 : 100} text="first: the new core, working as it should" p={tpc(A, 'settings0', 'first: the new core, working as it should', 0, 34)} o={io(A, 'settings0', 'lab4', 0.3, 0.4)} fill={SEC} />)
  // b1 tags (the tag spot holds one at a time)
  const tagX = P ? 330 : 480, tagY = P ? 280 : 206, tagA = P ? 'start' : 'middle'
  els.push(<Pill key="both" x={tagX} y={tagY} anchor={tagA} text="both at once ✓" o={io(A, 'time1', 'hub1', 0.3, 0.3)} />)
  els.push(<Pill key="hub" x={tagX} y={tagY} anchor={tagA} text="1.1: hubs" o={io(A, 'hub1', 'collision1', 0.35, 0.3, 0.15)}
    icon={<Dev type="hub" x={x0Of(tagX, bw('1.1: hubs', 19, 800) + 64, tagA) + 30} y={tagY} s={0.42} />} />)
  // b2: the what-if hand setting, the rule, "rarely"
  const ghostO = io(A, 'hand2', 'same2', 0.35, 0.35)
  if (ghostO > 0.001) {
    const gx = P ? 24 : 300, gy = P ? 490 : 456, gw = P ? 492 : 360
    els.push(
      <g key="ghost" opacity={ghostO} data-obj="what-if">
        <rect x={gx} y={gy} width={gw} height={44} rx="10" fill="var(--surface)" stroke={WARN} strokeWidth="2.2" strokeDasharray="7 5" />
        <Txt x={gx + gw / 2} y={gy + 29} s={19} w={700} mono>{typ('speed 100 · duplex full', tpc(A, 'hand2', 'speed 100 · duplex full'))}</Txt>
      </g>,
    )
  }
  const ruleY = P ? 519 : 350
  els.push(<Pill key="rule" x={P ? 270 : 480} y={ruleY - 7} text="both ends the same, or neither" shown={typ('both ends the same, or neither', tpc(A, 'same2', 'both ends the same, or neither', 0.25, 34))} o={io(A, 'same2', 'exception3', 0.35, 0.4, 0.25)} hi={bmp(A, 'neither2', 1.4)} />)
  const rareO = io(A, 'med2', 'exception3')
  if (P) {
    els.push(<TLine key="r1" x={24} y={590} text="rarely: old or special devices" p={tpc(A, 'med2', 'rarely: old or special devices')} o={rareO} />)
    els.push(<TLine key="r2" x={24} y={614} text="· write it down" p={tpc(A, 'med2', '· write it down', 1.2)} o={rareO} />)
  } else {
    const tx = 'rarely: old or special devices · write it down'
    els.push(<TLine key="r1" x={480} y={500} anchor="middle" text={tx} p={tpc(A, 'med2', tx, 0, 32)} o={rareO} />)
  }
  // b3: the exception card and the fiber card
  const exO = io(A, 'exception3', 'lab4')
  const ex = stage(A, [['exception3', 'exception'], ['baset3', P ? '1000BASE-T:' : '1000BASE-T: autonegotiation stays on']])
  const exL2 = P && on(A, 'baset3') ? tpc(A, 'baset3', 'autonegotiation stays on', 0.5) : 0
  const tim = '(it also agrees who sets the timing)'
  const timP = tpc(A, 'timing3', tim, 0, 30)
  const exLines = P
    ? [{ text: ex.text, p: ex.p }, { text: exL2 > 0.001 ? 'autonegotiation stays on' : '', p: exL2 }, { text: timP > 0.001 ? tim : '', p: timP }]
    : [{ text: ex.text, p: ex.p }, { text: timP > 0.001 ? tim : '', p: timP }]
  els.push(<LineCard key="ex" x={P ? 270 : 480} ys={P ? [508, 532, 556] : [330, 354]} lines={exLines} o={exO} />)
  const fibO = io(A, 'fiber3', 'lab4')
  const fullS = ' · always full'
  const fullO = pp(A, 'full3', 0.25)
  const fib = P
    ? [{ text: 'fiber: speed from', p: tpc(A, 'fiber3', 'fiber: speed from') }, { text: `the transceiver${fullO > 0.5 ? fullS : ''}`, p: tpc(A, 'fiber3', 'the transceiver', 0.8) }]
    : [{ text: `fiber: speed from the transceiver${fullO > 0.5 ? fullS : ''}`, p: tpc(A, 'fiber3', 'fiber: speed from the transceiver') }]
  els.push(<LineCard key="fib" x={P ? 270 : 480} ys={P ? [600, 624] : [400]} lines={fib} o={fibO}
    glyph={<g transform={`translate(${P ? 62 : 202} ${P ? 607 : 393}) scale(0.8)`}><Glyph kind="optic" c={PRI} /></g>} />)
  // b4: Lab 31's show interfaces status
  if (!P) els.push(<Pill key="lab" x={920} y={108} anchor="end" text="Lab 31 · step 5" o={pp(A, 'lab4', 0.35)} />)
  const cmdO = pp(A, 'status4', 0.35)
  if (cmdO > 0.001) {
    const L1 = 'CoreSW# show interfaces status', L2 = 'Fa0/2  connected  20  a-full  a-100'
    const hl = pp(A, 'hundred4', 0.35)
    els.push(
      <CmdCard key="cmd" P={P} x={P ? 24 : 40} y={P ? 484 : 430} w={P ? 492 : 450} o={cmdO}
        lines={[
          // phone #7: on phones "Lab 31 · step 5" is the terminal's header line
          ...(P ? [{ text: 'Lab 31 · step 5', fill: SEC }] : []),
          { text: L1, typed: tpc(A, 'status4', L1, 0, 36) },
          { text: L2, typed: tpc(A, 'status4', L2, 0.8, 36), marks: [{ sub: 'a-full', kind: 'hl', o: hl }, { sub: 'a-100', kind: 'hl', o: hl }] },
        ]} />,
    )
  }
  const autoO = pp(A, 'autonegotiated4', 0.3)
  if (P) els.push(<TLine key="auto" x={24} y={626} text="a- = autonegotiated" p={tpc(A, 'autonegotiated4', 'a- = autonegotiated')} o={autoO} w={800} />)
  else els.push(<Pill key="auto" x={920} y={444} anchor="end" text="a- = autonegotiated" shown={typ('a- = autonegotiated', tpc(A, 'autonegotiated4', 'a- = autonegotiated'))} o={autoO} />)
  els.push(<DockChip key="dock" P={P} text="Old slow PC" o={pp(A, 'three0', 0.4)} hi={bmp(A, 'three0', 1.2)} />)
  return <g>{els}</g>
}

// =====================================================================================================================
// mismatch — Reading the evidence
// =====================================================================================================================
function DuplexMismatch({ A, P }) {
  const b = A.b, t = A.t
  const els = []
  // the link: plain until «full» (b2), then the mismatch shape, then two lanes end to end on «stop» (b7)
  const split = b < 2 ? 0 : b === 2 ? pp(A, 'full2', 0.5) : 1
  const mis = b < 2 ? 0 : (b === 2 ? pp(A, 'full2', 0.5) : 1) * (1 - pp(A, 'stop7', 0.6))
  // names: the old switch port → the new core on «core»; round 1 (beginner, motion nice): the old hand-set and guessed
  // settings fade first (0.35 s) so the new core never appears to carry the old port's fault
  const nameK = pp(A, 'core7', 0.5, 0.4)
  const oldO = 1 - pp(A, 'core7', 0.35)
  // the switch's config (set by hand), the PC's (auto, then its guess)
  const autoK = on(A, 'auto7')
  const autoP = tpc(A, 'auto7', 'speed auto · duplex auto ✓')
  const ringK = io(A, 'cause7', 'auto7', 0.3, 0.3)
  let swCfg, pcCfg
  if (P) {
    swCfg = autoK
      ? [{ text: 'auto · auto ✓', p: tpc(A, 'auto7', 'auto · auto ✓') }]
      : [
        { text: 'speed: 100', p: tpc(A, 'hand0', 'speed: 100'), warn: 1, o: pp(A, 'hand0', 0.2) },
        { text: 'duplex: full', p: tpc(A, 'hand0', 'duplex: full', 0.5), warn: 1, hi: bmp(A, 'full0', 1.4) },
        { text: '(set by hand)', p: tpc(A, 'hand0', '(set by hand)', 1.0), warn: 1, ring: ringK },
      ]
    const p1 = stage(A, [['auto0', 'auto', { pop: true }], ['signal1', 'speed: 100 ✓'], ['auto7', 'auto · auto ✓']])
    const p2 = stage(A, [['guess1', 'duplex: ?'], ['half1', 'duplex: half', { pop: true, warn: 1 }]])
    pcCfg = [{ text: p1.text, p: p1.p, o: dflt(p1.o) }, autoK ? null : { text: p2.text, p: p2.p, o: dflt(p2.o), warn: p2.warn ? 1 : 0, hi: bmp(A, 'half2', 1.4) }]
  } else {
    const L1 = 'speed 100 · duplex full'
    swCfg = autoK
      ? [{ text: 'speed auto · duplex auto ✓', p: autoP }]
      : [
        { text: L1, p: tpc(A, 'hand0', L1), warn: 1, hi: bmp(A, 'full0', 1.4), hiPart: 'duplex full' },
        { text: '(set by hand)', p: tpc(A, 'hand0', '(set by hand)', 1.0), warn: 1, ring: ringK },
      ]
    const p1 = stage(A, [['auto0', 'auto', { pop: true }], ['signal1', 'speed: 100 ✓'], ['auto7', 'speed auto · duplex auto ✓']])
    const p2 = stage(A, [['guess1', 'duplex: ?'], ['half1', 'duplex: half', { pop: true, warn: 1 }]])
    pcCfg = [{ text: p1.text, p: p1.p, o: dflt(p1.o) }, autoK ? null : { text: p2.text, p: p2.p, o: dflt(p2.o), warn: p2.warn ? 1 : 0, hi: bmp(A, 'half2', 1.4) }]
  }
  if (!autoK) {
    swCfg = swCfg.map(l => l && { ...l, o: dflt(l.o) * oldO })
    pcCfg = pcCfg.map(l => l && { ...l, o: dflt(l.o) * oldO })
  }
  // chips
  const chips = []
  if (b === 1 && on(A, 'listens1')) {
    const k = clamp(since(A, 'listens1') / 1.8)
    chips.push({ lane: 'back', u: 1 - k, text: P ? 'I can: …' : 'I can: …', o: runO(1 - k, 0.08, 0.98), side: 96 })
  }
  if (b === 2 && on(A, 'sending2')) {
    const gap = Math.max(0.5, since(A, 'sending2') - since(A, 'collision2'))
    const s = since(A, 'sending2')
    const uS = s < gap ? mix(0.02, 0.76, s / gap) : Math.min(1, 0.76 + (s - gap) * 0.25)
    chips.push({ lane: 'fwd', u: uS, text: P ? '' : 'frame', o: runO(uS, 0, 0.97) * (1 - pp(A, 'again2', 0.3)) })
    const uP = mix(0.98, 0.86, clamp(s / gap))
    const cutK = pp(A, 'stops2', 0.4)
    chips.push({ lane: 'back', u: uP, text: P ? '' : 'frame', o: 1 - pp(A, 'stops2', 0.35, 0.6), cut: cutK, tone: cutK > 0.3 ? 'fault' : undefined })
    if (on(A, 'again2')) {
      const ua = 1 - 0.9 * clamp(since(A, 'again2') / 1.5)
      chips.push({ lane: 'back', u: ua, text: P ? '' : 'frame', o: pp(A, 'again2', 0.25) })
    }
  }
  if (b === 4 && on(A, 'cutoff4')) {
    const k = clamp(since(A, 'cutoff4') / 1.5)
    chips.push({ lane: 'back', u: mix(0.75, 0.1, smooth(k)), text: P ? '' : 'frame', cut: 1, tone: 'fault', o: pp(A, 'cutoff4', 0.25) })
  }
  if (b === 5) chips.push({ lane: 'back', u: 0.1, text: P ? '' : 'frame', cut: 1, tone: 'fault', o: 1 - pp(A, 'crc5', 0.4, 0.3) })
  const shared = io(A, 'shared2', 'waits3', 0.35, 0.4)
  els.push(
    <DuplexLink key="dl" P={P} t={t} reduced={A.reduced} split={split} mis={mis} chips={chips} hi={b === 7 ? bmp(A, 'stop7', 1.4) : 0}
      ends={{
        sw: { name: 'old switch port', name2: 'CoreSW · Fa0/2', nameK, hi: bmp(A, 'years0', 1.4), cfg: swCfg },
        pc: { name: 'exam-room PC', name2: 'ExamPC2', nameK, cfg: pcCfg },
      }}
    >
      {/* «nothing»: no reply comes back */}
      <XBadge x={dlPt(P, 'shared', 0.3, 0)[0] + (P ? -20 : 0)} y={dlPt(P, 'shared', 0.3, 0)[1] + (P ? 0 : -22)} s={0.7} o={io(A, 'nothing1', 'full2', 0.3, 0.3)} tone="neutral" />
      {burstAt(A, 'collision2', ...dlPt(P, 'shared', 0.81, 1, 1), { r: 22, color: FAULT })}
    </DuplexLink>,
  )
  // the "shared?" tag on the PC's half
  els.push(<Pill key="shared" x={P ? 318 : 605} y={P ? 320 : 214} anchor={P ? 'start' : 'middle'} text="shared?" tone="warn" o={shared} />)
  // the renovation tag (retypes "new core"), the "(another problem)" ghost and "safe?"
  const reno = stage(A, [[null, 'before the renovation'], ['core7', 'new core', { delay: 0.4 }]])
  els.push(<Pill key="reno" x={P ? 24 : 40} y={P ? 108 : 108} anchor="start" text={reno.text} shown={typ(reno.text, reno.p)} hi={bmp(A, 'mystery0', 1.4)} />)
  if (!P) {
    els.push(<TLine key="prob" x={200} y={216} anchor="middle" text="(another problem)" p={tpc(A, 'prob0', '(another problem)')} o={io(A, 'prob0', 'listens1')} fill={SEC} halo />)
    els.push(<Pill key="safe" x={302} y={154} anchor="start" text="safe?" tone="warn" dash o={io(A, 'safe0', 'listens1', 0.3)} />)
  }
  // b3–b5: the 64-byte strip
  const stripO = io(A, 'waits3', 'remember7', 0.4, 0.4)
  if (stripO > 0.001) {
    const ws = since(A, 'waits3')
    const sweep = clamp((ws - 0.3) / 1.6)
    let mu = 0.62
    if (b === 3 && on(A, 'anywhere3')) {
      const s = since(A, 'anywhere3')
      mu = s < 2.4 ? 0.62 + 0.28 * Math.sin(s * 2.6) : 0.62
    }
    const S = stripGeo(P)
    const bx = S.x0 + (S.x1 - S.x0) * 0.62
    els.push(
      <Strip64 key="strip" P={P} o={stripO} p={pp(A, 'waits3', 0.5)} fill={sweep}
        sw={b === 3 ? { u: 0.5, o: pp(A, 'waits3', 0.3, 1.0) * (1 - pp(A, 'anywhere3', 0.3)) } : null}
        mark={pp(A, 'sixtyfour3', 0.4)} markLbl={pp(A, 'sixtyfour3', 0.4)}
        marker={{ u: mu, o: io(A, 'anywhere3', 'fcs5', 0.3, 0.3) }}
        burst={burstAt(A, 'late3', bx, S.y + S.h / 2, { r: 18, color: FAULT })}
        lateO={pp(A, 'late3', 0.3) * (P ? 1 - pp(A, 'calculated5', 0.3) : 1)}
        neverO={io(A, 'never3', 'fcs5', 0.3, 0.3)}
        fcsLbl={pp(A, 'fcs5', 0.3)} fcsHi={bmp(A, 'fcs5', 1.4)} crcO={pp(A, 'calculated5', 0.35, P ? 0.3 : 0.2)} fcsX={pp(A, 'fails5', 0.3)}
      />,
    )
  }
  // CounterCards
  const ccOut = P ? 'remember7' : 'core7'
  const pcCardO = io(A, 'collisions3', ccOut, 0.4, 0.4)
  const evid = bmp(A, 'evidence5', 1.4)
  els.push(
    <CounterCard key="ccpc" P={P} which="pc" title="exam-room PC" o={pcCardO} t={t} reduced={A.reduced} hi={evid}
      rows={[{ label: 'late collisions', p: tpc(A, 'collisions3', 'late collisions'), hi: bmp(A, 'crash7', 1.4) }]} />,
  )
  const swSlot = 1 - pp(A, 'crc5', 0.35)
  const swCardO = io(A, 'question4', ccOut, 0.35, 0.4)
  els.push(
    <CounterCard key="ccsw" P={P} which="sw" title="old switch port" o={swCardO} slot={swSlot} t={t} reduced={A.reduced}
      q={io(A, 'question4', 'crc5', 0.3, 0.3)} qS={1 + 0.12 * bmp(A, 'count4', 0.9)} hi={evid}
      rows={[
        { label: 'CRC errors', p: tpc(A, 'crc5', 'CRC errors', 0.2), hi: bmp(A, 'pieces7', 1.4) },
        { label: 'runts', p: tpc(A, 'runts5', 'runts'), o: pp(A, 'runts5', 0.25) },
      ]} />,
  )
  // b6: the user's view
  const viewO = 1 - pp(A, 'remember7', 0.4)
  const vx = P ? 330 : 480, va = P ? 'start' : 'middle'
  const pingO = pp(A, 'pings6', 0.3) * viewO
  if (pingO > 0.001) {
    const tiny = bmp(A, 'tiny6', 1.2)
    const x0 = va === 'start' ? vx : vx - 80
    els.push(
      <g key="pings" opacity={pingO} data-obj="pings">
        <Txt x={x0} y={306} s={19} w={800} anchor="start">ping</Txt>
        {[0, 1, 2].map(i => {
          const k = pp(A, 'pings6', 0.25, 0.25 * i)
          const cx = x0 + 60 + i * 34
          return (
            <g key={i} opacity={k}>
              <Glow x={cx - 7} y={293} w={14} h={14} k={tiny} rx={7} pad={4} />
              <circle cx={cx} cy={300} r={6} fill={PRI} />
              <OkDot x={cx + 12} y={292} r={7} />
            </g>
          )
        })}
      </g>,
    )
  }
  // the slow copy (b6) and, after the fix, the fast copy (b7 «speed»)
  const crawl = b === 6 ? 0.04 + 0.12 * clamp(since(A, 'crawl6') / 3) : 0.16
  els.push(<Bar key="crawl" x={vx} y={336} w={P ? 120 : 100} p={crawl} label="copy" anchor={va} o={pp(A, 'crawl6', 0.3) * viewO} />)
  els.push(<Pill key="slow" x={vx} y={366} anchor={va} text="works, but slow" tone="warn" o={pp(A, 'slow6', 0.25) * viewO} />)
  // b7: the pattern card, the fix
  const patO = pp(A, 'remember7', 0.4, 0.3)
  if (patO > 0.001) {
    const h1 = 'half side: late collisions', h2 = 'full side: CRC errors'
    const g1 = bmp(A, 'crash7', 1.6), g2 = bmp(A, 'pieces7', 1.6)
    const glowAll = bmp(A, 'stop7', 1.4)
    if (P) {
      els.push(
        <g key="pat" opacity={patO} data-obj="pattern">
          <Glow x={24} y={496} w={492} h={70} k={glowAll} rx={10} />
          <rect x={24} y={496} width={492} height={70} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <TLine x={40} y={524} text={h1} p={tpc(A, 'remember7', h1, 0.3)} hi={g1} w={800} />
          <TLine x={40} y={552} text={h2} p={tpc(A, 'remember7', h2, 1.2)} hi={g2} w={800} />
        </g>,
      )
    } else {
      els.push(
        <g key="pat" opacity={patO} data-obj="pattern">
          <Glow x={120} y={452} w={720} h={60} k={glowAll} rx={10} />
          <rect x={120} y={452} width={720} height={60} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <line x1={480} y1={462} x2={480} y2={502} stroke={SEC} strokeWidth="2" />
          <TLine x={300} y={489} anchor="middle" text={h1} p={tpc(A, 'remember7', h1, 0.3)} hi={g1} w={800} />
          <TLine x={660} y={489} anchor="middle" text={h2} p={tpc(A, 'remember7', h2, 1.2)} hi={g2} w={800} />
        </g>,
      )
    }
  }
  els.push(<Pill key="fix" x={P ? 270 : 480} y={P ? 600 : 314} text="fix" o={pp(A, 'fix7', 0.3)} />)
  if (!P) {
    els.push(<TLine key="alt" x={480} y={354} anchor="middle" text="or: both the same" p={tpc(A, 'same7', 'or: both the same')} o={pp(A, 'same7', 0.25)} fill={SEC} />)
    els.push(<Bar key="fast" x={480} y={384} w={100} p={clamp(since(A, 'speed7') / 0.9)} label="copy" tone="ok" o={pp(A, 'speed7', 0.25)} />)
  }
  // the dock chip
  const done = on(A, 'done7')
  els.push(<DockChip key="dock" P={P} text={done ? 'Old slow PC ✓ · duplex' : 'Old slow PC'} mark={done ? 'done' : 'open'} p={done ? tpc(A, 'done7', 'Old slow PC ✓ · duplex') : 1} hi={bmp(A, 'done7', 1.2)} />)
  return <g>{els}</g>
}

// =====================================================================================================================
// UseChips — where jumbo frames help (mtu b4): storage, VM migration, overlays (with a mini wrap bar)
// =====================================================================================================================
// Desktop x 60–320 / 350–610 / 640–900, y 126–262 (taller than the plan's 130–250 so the wrap bar clears the text) (the glyph box on its own row at the top, two text lines under it);
// phone stacked y 84–160 / 168–244 / 252–328 (glyph left, text right; moved up from the plan's 120–368 so chip 3 clears the
// MTU bracket label at y 380).
function chipGeo(P, i) {
  return P ? { x0: 24, y0: 84 + i * 84, w: 492, h: 76 } : { x0: 60 + i * 290, y0: 126, w: 260, h: 136 }
}
function MiniWrap({ x, y, w, h = 28, hdr, k = 1, glow = 0, tick = 0, poke = 0 }) {
  // an inner frame (w) wrapped by an outer header block (hdr) in front of it; `tick` = the "1,500" tick at x + w
  const inner = w
  return (
    <g data-obj="wrap bar">
      <Glow x={x} y={y} w={hdr} h={h} k={glow} rx={5} pad={3} />
      <rect x={x} y={y} width={hdr} height={h} rx="5" fill={PRI} opacity={0.35 * k} />
      <rect x={x + hdr} y={y + 3} width={inner} height={h - 6} rx="4" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Txt x={x + hdr + inner / 2} y={y + h / 2 + 7} s={19} w={700}>frame</Txt>
      <rect x={x - 2} y={y - 2} width={hdr + inner + 4} height={h + 4} rx="6" fill="none" stroke={PRI} strokeWidth="2.2" opacity={k} />
      {tick > 0.001 && (
        <g opacity={tick}>
          <line x1={x + w} y1={y - 10} x2={x + w} y2={y + h + 3} stroke={PRI} strokeWidth="2.4" strokeDasharray="4 3" />
          <Txt x={x + w} y={y - 15} s={19} w={800}>1,500</Txt>
          <rect x={x + w} y={y - 2} width={hdr + 2} height={h + 4} rx="5" fill={WARN} opacity={0.4 * poke} />
        </g>
      )}
    </g>
  )
}
function UseChips({ P, o = 1, slots = 0, chips = [] }) {
  if (!(o > 0.001)) return null
  const els = []
  for (let i = 0; i < 3; i++) {
    const g = chipGeo(P, i)
    const c = chips[i] || {}
    const co = dflt(c.o, 0)
    if (slots * (1 - co) > 0.001) els.push(<rect key={`s${i}`} x={g.x0} y={g.y0} width={g.w} height={g.h} rx="12" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 5" opacity={slots * (1 - co)} />)
    if (co <= 0.001) continue
    const lines = c.lines || []
    els.push(
      <g key={`c${i}`} opacity={co} data-obj="use chip">
        <Glow x={g.x0} y={g.y0} w={g.w} h={g.h} k={c.hi || 0} rx={12} />
        <rect x={g.x0} y={g.y0} width={g.w} height={g.h} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
        {c.glyph && <Appl x={P ? g.x0 + 52 : g.x0 + g.w / 2} y={P ? g.y0 + g.h / 2 : g.y0 + 42} kind={c.glyph} s={P ? 0.7 : 0.75} />}
        {c.wrap && (P
          ? <MiniWrap x={g.x0 + 18} y={g.y0 + 40} w={112} hdr={34} {...c.wrap} />
          : <MiniWrap x={g.x0 + g.w / 2 - 98} y={g.y0 + 42} w={150} hdr={44} {...c.wrap} />)}
        {lines.map((l, k) => l && l.text && (
          <Txt key={k} x={P ? g.x0 + (c.wrap ? 196 : 104) : g.x0 + g.w / 2} y={P ? g.y0 + (lines.filter(q => q && q.text).length > 1 ? 32 : 45) + k * 26 : g.y0 + 100 + k * 24} s={19} w={k === 0 ? 800 : 700} anchor={P ? 'start' : 'middle'} fill={k === 0 ? PRI : SEC}>{typ(l.text, dflt(l.p))}</Txt>
        ))}
      </g>,
    )
  }
  return <g opacity={o}>{els}</g>
}

// =====================================================================================================================
// mtu — MTU and frame sizes
// =====================================================================================================================
function MtuSizes({ A, P }) {
  const b = A.b
  const els = []
  // the frame bar's cells: outlined, labels off; Data's label on «payload», the rest on «frame»
  const hdrHi = bmp(A, 'hdr1', 1.6)
  const dataHi = Math.max(bmp(A, 'payload0', 1.4), bmp(A, 'payload2', 1.6))
  const tagIn = b < 1 ? 0 : b === 1 ? pp(A, 'tag1', 0.6) : b === 2 ? 1 - pp(A, 'eighteen2', 0.6) : 0
  const jumbo = on(A, 'jumbo3')
  const frameLbl = { labelO: pp(A, 'frame0', 0.25), labelP: 1 }
  const cells = {
    dst: { ...frameLbl, hi: hdrHi },
    src: { ...frameLbl, hi: hdrHi },
    type: { ...frameLbl, hi: hdrHi },
    tag: { ...frameLbl, bytesO: 1 },
    data: { labelO: pp(A, 'payload0', 0.2), labelP: tpc(A, 'payload0', 'Data'), hi: dataHi, bytesO: pp(A, 'five1', 0.3) * (1 - pp(A, 'jumbo3', 0.3)) },
    fcs: { ...frameLbl, bytesO: pp(A, 'fcs1', 0.3) },
  }
  const G = frameBarGeo(P, { tag: tagIn })
  const totalO = b < 3 ? pp(A, 'eighteen1', 0.3) : 1 - pp(A, 'jumbo3', 0.4)
  const total = stage(A, [['eighteen1', '= 1,518'], ['tag1', '= 1,522', { pop: true }], ['eighteen2', 'frame = 1,518']])
  const mtuB = stage(A, [['mtu2', 'MTU = 1,500'], ['jumbo3', 'jumbo MTU ≈ 9,000']])
  els.push(
    <FrameBar key="fb" P={P} cells={cells} tagSlide={tagIn} o={P ? 1 - 0.6 * io(A, 'scale3', 'help4', 0.4, 0.4) : 1}
      dataText={jumbo ? { text: '≤ 9,000', p: tpc(A, 'jumbo3', '≤ 9,000', 0.2) } : undefined}
      mtuBracket={on(A, 'mtu2') ? { o: pp(A, 'mtu2', 0.35), text: mtuB.text, p: mtuB.p } : undefined}
      totalBracket={totalO > 0.001 ? { o: totalO, text: total.text, p: total.p, hi: bmp(A, 'payload2', 1.6) } : undefined}
      jumboRow={on(A, 'nine3') ? {
        o: 1 - pp(A, 'help4', 0.4), p: pp(A, 'nine3', 0.8, 0, smooth),
        six: clamp(since(A, 'six3') / 0.9) * 6, sixO: on(A, 'six3') ? 1 : 0,
        tagO: pp(A, 'sixth3', 0.3), hdrHi: bmp(A, 'headers3', 1.6), scaleHi: bmp(A, 'scale3', 1.4),
      } : undefined}
      nts={P ? 0 : io(A, 'scale3', 'help4', 0.3, 0.4)}
    />,
  )
  // "14" under the three header cells (no `sizes` line: Part 2 uses the total bracket)
  const h14 = pp(A, 'hdr1', 0.3)
  if (h14 > 0.001) {
    const C = G.cells
    els.push(<Txt key="h14" x={(C.dst.x + C.type.x + C.type.w) / 2} y={G.bytesY} s={19} w={800} o={h14}>14</Txt>)
  }
  // the title tag (b0) and the "Part 1" tag (b1–b2)
  const ttl = 'MTU = maximum transmission unit'
  els.push(<Pill key="ttl" x={P ? 270 : 480} y={P ? 300 : 230} text={ttl} shown={typ(ttl, tpc(A, 'mtu0', ttl, 0, 34))} o={io(A, 'mtu0', 'last1', 0.3, 0.4)} />)
  const p1O = io(A, 'last1', 'jumbo3', 0.35, 0.4, 0.3)
  if (p1O > 0.001) els.push(<Txt key="p1" x={P ? 24 : 60} y={P ? 388 : 312} s={19} w={800} anchor="start" fill={SEC} o={p1O}>Part 1</Txt>)
  // b2: the trap, "frame" and "exam" tags
  const tbY = G.yb + (P ? 62 : 70) - 7
  els.push(<Pill key="trap" x={P ? 516 : 900} y={P ? 344 : 297} anchor="end" text="trap" tone="warn" o={io(A, 'trap2', 'jumbo3', 0.25, 0.4)} />)
  els.push(<Pill key="frm" x={P ? 212 : 432} y={tbY} anchor="end" text="frame" o={io(A, 'payload2', 'eighteen2', 0.3, 0.3)} />)
  els.push(<Pill key="exam" x={P ? 350 : 600} y={tbY} anchor="start" text="exam" tone="warn" o={io(A, 'question2', 'jumbo3', 0.3, 0.4)} />)
  // b4: UseChips (the jumbo row has gone first)
  if (on(A, 'help4')) {
    const sanO = pp(A, 'san4', 0.25)
    els.push(
      <UseChips key="use" P={P} slots={pp(A, 'help4', 0.4, 0.3)}
        chips={[
          { o: pp(A, 'storage4', 0.35), glyph: 'disks', lines: [{ text: 'storage · iSCSI, NFS', p: tpc(A, 'storage4', 'storage · iSCSI, NFS') }, { text: sanO > 0.001 ? '→ SAN / NAS' : '', p: tpc(A, 'san4', '→ SAN / NAS') }] },
          { o: pp(A, 'virtual4', 0.35), glyph: 'vm', lines: [{ text: 'VM migration', p: tpc(A, 'virtual4', 'VM migration') }] },
          {
            o: pp(A, 'vxlan4', 0.35), hi: bmp(A, 'own4', 1.2),
            wrap: { glow: bmp(A, 'own4', 1.6), tick: pp(A, 'fits4', 0.35), poke: bmp(A, 'fits4', 1.6) + (on(A, 'fits4', 1.2) ? 0.6 : 0) },
            lines: [{ text: 'overlays · VXLAN', p: tpc(A, 'vxlan4', 'overlays · VXLAN') }, { text: on(A, 'own4') ? '+ their own headers' : '', p: tpc(A, 'own4', '+ their own headers') }],
          },
        ]} />,
    )
  }
  els.push(<DockChip key="dock" P={P} text="Imaging archive" o={pp(A, 'four0', 0.4)} hi={bmp(A, 'four0', 1.2)} />)
  return <g>{els}</g>
}

// =====================================================================================================================
// HopPath + PacketSum — the archive's path (jumbo)
// =====================================================================================================================
// Desktop "imaging server" (Dev `server`) (140, 220), CoreSW (Dev `switch`) (480, 220), "archive storage" (Glyph `disks` in
// a server outline) (820, 220); names y 270; MTU tags y 296; the plan tag "plan · Lab 31" start-anchored (40, 164).
// Phone: server (90, 160), CoreSW (270, 160), storage (450, 160); names two lines y 198 / 220; MTU tags y 246; plan tag
// (24, 92). Props: { hi: { srv, sw, sto }, swName, swNameP, mtu: { srv | sw | sto: { text, p, o, warn, hi } }, links:
// { a | b: { hi, ok, gi } }, hull { o, p, hi }, gate { o }, planO, children }.
function hopGeo(P) {
  return P
    ? {
      P, n: { srv: [90, 160], sw: [270, 160], sto: [450, 160] }, s: 0.75, sto: [20, 27],
      names: { srv: ['imaging', 'server'], sw: ['CoreSW'], sto: ['archive', 'storage'] }, nameY: [198, 220], mtuY: 246,
      links: { a: [[108, 160], [229, 160]], b: [[311, 160], [430, 160]] }, plan: [24, 92],
      gi: { a: [190, 186], b: [350, 186] }, ok: { a: [150, 186], b: [392, 186] }, hull: [16, 102, 524, 282], hullLbl: [270, 120],
    }
    : {
      P, n: { srv: [140, 220], sw: [480, 220], sto: [820, 220] }, s: 0.9, sto: [28, 34],
      names: { srv: ['imaging server'], sw: ['CoreSW'], sto: ['archive storage'] }, nameY: [270], mtuY: 296,
      links: { a: [[166, 220], [431, 220]], b: [[529, 220], [792, 220]] }, plan: [40, 172],
      gi: { a: [404, 212], b: [556, 212] }, ok: { a: [232, 198], b: [720, 198] }, hull: [64, 178, 896, 326], hullLbl: [300, 182],
    }
}
function StorageIcon({ x, y, hw, hh, hi = 0 }) {
  return (
    <g data-obj="storage">
      <Glow x={x - hw} y={y - hh} w={hw * 2} h={hh * 2} k={hi} rx={10} pad={7} />
      <rect x={x - hw} y={y - hh} width={hw * 2} height={hh * 2} rx="7" fill="var(--surface)" stroke={SEC} strokeWidth="3" />
      <g transform={`translate(${x} ${y}) scale(${hw / 28})`}><g transform="scale(0.95)">{[10, 0, -10].map(dy => <ellipse key={dy} cx="0" cy={dy} rx="17" ry="6" fill="var(--surface)" stroke={SEC} strokeWidth="3" />)}</g></g>
    </g>
  )
}
function HopPath({ P, t = 0, reduced, o = 1, hi = {}, swName, swNameP = 1, mtu = {}, links = {}, hull, gate, planO = 1, children }) {
  if (!(o > 0.001)) return null
  const G = hopGeo(P)
  const els = []
  if (hull && dflt(hull.o) > 0.001) {
    const [x0, y0, x1, y1] = G.hull
    els.push(
      <g key="hull" opacity={hull.o} data-obj="hull">
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="18" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="9 7" />
        <Lt x={G.hullLbl[0]} y={G.hullLbl[1] + 5} s={19} w={800}>{typ('storage VLAN', dflt(hull.p))}</Lt>
      </g>,
    )
  }
  ;['a', 'b'].forEach(id => {
    const [p0, p1] = G.links[id]
    const L = links[id] || {}
    els.push(
      <g key={`l${id}`}>
        {(L.hi || 0) > 0.001 && <line x1={p0[0]} y1={p0[1]} x2={p1[0]} y2={p1[1]} stroke={WARN} strokeWidth="14" strokeLinecap="round" opacity={0.3 * L.hi} />}
        <line x1={p0[0]} y1={p0[1]} x2={p1[0]} y2={p1[1]} stroke={SEC} strokeWidth="3" />
        {(L.gi || 0) > 0.001 && <Pill x={G.gi[id][0]} y={G.gi[id][1]} text="Gi?" tone="warn" dash o={L.gi} />}
        <OkDot x={G.ok[id][0]} y={G.ok[id][1]} o={L.ok || 0} />
      </g>,
    )
  })
  const [sx, sy] = G.n.srv, [cx, cy] = G.n.sw, [tx, ty] = G.n.sto
  els.push(<Dev key="srv" type="server" x={sx} y={sy} s={P ? 0.75 : 1} t={t} reduced={reduced} hi={hi.srv || 0} />)
  els.push(<Dev key="sw" type="switch" x={cx} y={cy} s={G.s} t={t} reduced={reduced} hi={hi.sw || 0} />)
  els.push(<StorageIcon key="sto" x={tx} y={ty} hw={G.sto[0]} hh={G.sto[1]} hi={hi.sto || 0} />)
  // the gate on CoreSW (b0's what-if)
  if (gate && dflt(gate.o) > 0.001) {
    const gx = cx - (P ? 44 : 54)
    els.push(
      <g key="gate" opacity={gate.o} data-obj="gate">
        <rect x={gx - 5} y={cy - (P ? 26 : 30)} width={10} height={P ? 52 : 60} rx="3" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
        <Lt x={gx - 10} y={cy - (P ? 30 : 36)} s={19} w={800} anchor="end">1500</Lt>
      </g>,
    )
  }
  // names
  ;['srv', 'sw', 'sto'].forEach(id => {
    // phones put "CoreSW · 3560" on two lines (the one-line name runs into the links' "Gi" tags)
    const swl = P && swName && swName.includes(' · ') ? swName.split(' · ') : [swName]
    const lines = id === 'sw' && swName ? (swl.length > 1 ? [swl[0], typ(swl[1], swNameP)] : [typ(swName, swNameP)]) : G.names[id]
    lines.forEach((l, k) => els.push(<Lt key={`n${id}${k}`} x={G.n[id][0]} y={G.nameY[k]} s={19} w={800}>{l}</Lt>))
  })
  // MTU tags
  ;['srv', 'sw', 'sto'].forEach(id => {
    const m = mtu[id]
    if (!m || !(dflt(m.o) > 0.001)) return
    els.push(<Pill key={`m${id}`} x={G.n[id][0]} y={G.mtuY + (P ? 8 : 4)} text={m.text} shown={typ(m.text, dflt(m.p))} o={m.o} tone={m.warn ? 'warn' : undefined} hi={m.hi || 0} />)
  })
  if (planO > 0.001) els.push(<Txt key="plan" x={G.plan[0]} y={G.plan[1]} s={19} w={800} anchor="start" fill={SEC} o={planO}>plan · Lab 31</Txt>)
  return <g opacity={o} data-obj="hop path">{els}{children}</g>
}
// PacketSum: desktop blocks y 384–432, "IP · 20" x 100–250, "ICMP · 8" 250–360, "data · 8,972" 360–860, bracket y 448, label
// (480, 472); phone blocks y 400–446 (two-line labels inside; widths 100 / 80 / 312 from x 24), bracket y 466, label (270,
// 490), line 2 (270, 514).
function PacketSum({ P, o = 1, ip = 0, icmp = 0, data = 0, bracket = 0, label = '', labelP = 1, label2 = '', label2P = 1, nts = 0, dataHi = 0 }) {
  if (!(o > 0.001)) return null
  const B = P
    ? { y: 400, h: 46, ip: [24, 124], icmp: [124, 204], data: [204, 516], by: 466, ly: 490, l2: 514 }
    : { y: 384, h: 48, ip: [100, 250], icmp: [250, 360], data: [360, 860], by: 448, ly: 472 }
  const block = (key, [x0, x1], k, d1, d2, hi = 0) => {
    if (!(k > 0.001)) return null
    const dx = -24 * (1 - k)
    return (
      <g key={key} opacity={k} transform={`translate(${dx} 0)`} data-obj="packet block">
        <Glow x={x0 + 2} y={B.y} w={x1 - x0 - 4} h={B.h} k={hi} rx={6} pad={2} />
        <rect x={x0 + 1.5} y={B.y} width={x1 - x0 - 3} height={B.h} rx="6" fill={key === 'data' ? 'var(--surface)' : KIT.tint(PRI, 14)} stroke={PRI} strokeWidth="2.2" />
        {P
          ? <><Txt x={(x0 + x1) / 2} y={B.y + 19} s={19} w={800}>{d1}</Txt><Txt x={(x0 + x1) / 2} y={B.y + 41} s={19} w={700}>{d2}</Txt></>
          : <Txt x={(x0 + x1) / 2} y={B.y + B.h / 2 + 7} s={19} w={800}>{`${d1} · ${d2}`}</Txt>}
      </g>
    )
  }
  const xa = P ? 24 : 100, xb = P ? 516 : 860
  return (
    <g opacity={o} data-obj="packet sum">
      {block('ip', B.ip, ip, 'IP', '20')}
      {block('icmp', B.icmp, icmp, 'ICMP', '8')}
      {block('data', B.data, data, 'data', '8,972', dataHi)}
      {bracket > 0.001 && <path d={`M ${xa + 2} ${B.by - 7} L ${xa + 2} ${B.by} L ${mix(xa, xb, clamp(bracket)) - 2} ${B.by}${bracket > 0.99 ? ` L ${xb - 2} ${B.by - 7}` : ''}`} fill="none" stroke={PRI} strokeWidth="2.2" />}
      {label && <Txt x={P ? 270 : 480} y={B.ly} s={19} w={800}>{typ(label, labelP)}</Txt>}
      {P && label2 && <Txt x={270} y={B.l2} s={19} w={800}>{typ(label2, label2P)}</Txt>}
      {!P && nts > 0.001 && <Txt x={860} y={376} s={19} w={600} anchor="end" fill={SEC} o={nts}>not to scale</Txt>}
    </g>
  )
}

// =====================================================================================================================
// jumbo — Every hop must agree
// =====================================================================================================================
function MtuHops({ A, P }) {
  const b = A.b, t = A.t
  const els = []
  const G = hopGeo(P)
  // device glows: «hop» pulses left to right; «think» the tags glow; b6's names; b5 «hop»
  const hopPulse = i => bmp(A, 'hop0', 1.0, 0.35 * i)
  const hi = {
    srv: Math.max(hopPulse(0), bmp(A, 'card6', 1.4)),
    sw: Math.max(hopPulse(1), bmp(A, 'hop5', 1.4), bmp(A, 'switch6', 1.4)),
    sto: Math.max(hopPulse(2), bmp(A, 'storage6', 1.4)),
  }
  // MTU tags: the two ends type "MTU 9000" (b1), leave on «test» (b4), re-type on «nine» (b6); CoreSW "MTU 1500" (amber)
  // retypes "MTU 9000" on «nine»
  const endO = id => (b < 4 ? pp(A, id === 'srv' ? 'server1' : 'archive1', 0.3) * (b === 4 ? 0 : 1) : b === 4 || b === 5 ? 1 - pp(A, 'test4', 0.35) : pp(A, 'nine6', 0.3))
  const endP = id => (b < 4 ? tpc(A, id === 'srv' ? 'server1' : 'archive1', 'MTU 9000') : tpc(A, 'nine6', 'MTU 9000'))
  const think = bmp(A, 'think1', 1.4)
  const swM = stage(A, [['coresw1', 'MTU 1500', { warn: 1 }], ['nine6', 'MTU 9000']])
  const mtu = {
    srv: { text: 'MTU 9000', o: endO('srv'), p: endP('srv'), hi: think },
    sto: { text: 'MTU 9000', o: endO('sto'), p: endP('sto'), hi: think },
    sw: { text: swM.text, p: swM.p, o: pp(A, 'coresw1', 0.3), warn: swM.warn ? 1 : 0, hi: Math.max(think, bmp(A, 'hop4', 1.4)) },
  }
  const swName = stage(A, [[null, 'CoreSW'], ['sixty7', 'CoreSW · 3560']])
  const links = {
    // round 1 (narration: "would need gigabit ports"): «archive» the two links glow as the ones that would need gigabit
    a: { gi: pp(A, 'gigabit7', 0.3), hi: bmp(A, 'archive7', 1.6) + bmp(A, 'jumbo7', 1.2) },
    b: { gi: pp(A, 'gigabit7', 0.3, 0.2), hi: bmp(A, 'archive7', 1.6, 0.2) + bmp(A, 'jumbo7', 1.2, 0.2) },
  }
  const gateO = io(A, 'drops0', 'server1', 0.3, 0.4)
  els.push(
    <HopPath key="hp" P={P} t={t} reduced={A.reduced} hi={hi} mtu={mtu} links={links} swName={swName.text} swNameP={swName.p}
      gate={{ o: gateO }} hull={{ o: pp(A, 'traf6', 0.4), p: tpc(A, 'traf6', 'storage VLAN', 0.2) }} planO={1} />,
  )
  // b7 (round 1 stillness): the 3560's limit typed on «jumbo», in the free space under the path (desktop)
  if (!P && b === 7) els.push(<TLine key="giOnly" x={540} y={392} text="3560: jumbo on gigabit ports only" p={pp(A, 'jumbo7', 1.0)} o={1 - pp(A, 'storsw7', 0.4)} />)
  const [sx, sy] = G.n.srv, [cx, cy] = G.n.sw
  // b0: the catch, the what-if drop, "split?", "layer 2: no fragmenting"
  const b0Out = 'server1'
  els.push(<Pill key="catch" x={P ? 24 : 40} y={P ? 283 : 333} anchor="start" text="catch" tone="warn" o={io(A, 'catch0', b0Out, 0.3, 0.4)} />)
  if (b === 0 && on(A, 'drops0')) {
    const k = smooth(clamp(since(A, 'drops0') / 1.2))
    const W = P ? 92 : 186
    const gx = cx - (P ? 44 : 54) - 6
    const x = mix(sx + (P ? 18 : 24) + W / 2 + 4, gx - W / 2, k)
    els.push(<RideChip key="ghostChip" x={x} y={P ? cy : cy} text={P ? '9,000' : '9,000-byte frame'} w={W} dash o={0.85 * (1 - pp(A, b0Out, 0.4))} />)
  }
  const splitO = io(A, 'split0', b0Out, 0.3, 0.4)
  els.push(<Pill key="split" x={P ? 270 : 480} y={P ? 120 : 176} text="split?" dash o={splitO} />)
  els.push(<XBadge key="splitX" x={P ? 312 : 528} y={P ? 120 : 176} s={0.6} tone="neutral" o={splitO * pp(A, 'split0', 0.3, 0.5)} />)
  els.push(<Pill key="l2" x={P ? 270 : 480} y={P ? 283 : 333} text="layer 2: no fragmenting" o={io(A, 'fragment0', b0Out, 0.25, 0.4)} />)
  // b1–b2: the two chips (ping, then the big copy) and the "?"
  const pingW = P ? 56 : 62, bigW = P ? 92 : 168
  const pPark = P ? [170, 160] : [384, 220]
  const bPark = P ? [150, 116] : [258, 220]
  if (b === 1 || b === 2) {
    // the ping chip: parks on «ping», b2 «ping» runs to the storage and back
    let px = pPark[0], pO = b === 1 ? pp(A, 'ping1', 0.3) : 1
    if (b === 2 && on(A, 'ping2')) {
      const s = since(A, 'ping2')
      const far = G.n.sto[0] - (P ? 46 : 64)
      const k = clamp(s / 2.4)
      px = k < 0.5 ? mix(pPark[0], far, smooth(k * 2)) : mix(far, pPark[0], smooth((k - 0.5) * 2))
      pO = 1 - pp(A, 'ping2', 0.4, 2.6)
    }
    els.push(<RideChip key="ping" x={px} y={pPark[1]} text="ping" w={pingW} o={pO} />)
    // the big copy
    let bx = bPark[0], by = bPark[1], bO = b === 1 ? pp(A, 'copy1', 0.3) : 1
    const gx = cx - (P ? 44 : 54) - 6
    if (b === 2 && on(A, 'copy2')) {
      const k = smooth(clamp(since(A, 'copy2') / 0.8))
      if (P) { by = mix(bPark[1], cy, clamp(k * 2)); bx = mix(bPark[0], gx - bigW / 2, clamp(k * 2 - 1)) } else bx = mix(bPark[0], gx - bigW / 2, k)
      bO = 1 - pp(A, 'drop2', 0.4, 0.8)
    }
    els.push(<RideChip key="big" x={bx} y={by} text={P ? '9,000' : '9,000-byte frame'} w={bigW} o={bO} />)
    els.push(<QBubble key="q" x={P ? 230 : 348} y={P ? 116 : 186} o={b === 1 ? pp(A, 'works1', 0.25) : 1 - pp(A, 'ping2', 0.3)} />)
  }
  // «dropped»: the red ✕ at CoreSW
  const dropO = io(A, 'drop2', 'test4', 0.25, 0.35)
  els.push(<XBadge key="dropX" x={cx - (P ? 44 : 54) - 6} y={cy - (P ? 30 : 34)} s={P ? 0.65 : 0.75} o={dropO} />)
  // b2: the test row, the stuck bar, "MTU mismatch"
  const rowOut = 'test4'
  const tr = P ? { y: 290, a: 150, b: 370 } : { y: 340, a: 360, b: 600 }
  els.push(<TLine key="tPing" x={tr.a} y={tr.y} anchor="middle" text="ping ✓" p={1} o={io(A, 'ping2', rowOut, 0.3, 0.35, 2.4)} hi={bmp(A, 'small2', 1.4)} w={800} />)
  els.push(<TLine key="tCopy" x={tr.b} y={tr.y} anchor="middle" text="big copy" p={tpc(A, 'copy2', 'big copy')} o={io(A, 'copy2', rowOut, 0.3, 0.35)} w={800} />)
  els.push(<XBadge key="tCopyX" x={tr.b + (P ? 58 : 60)} y={tr.y - 7} s={0.55} o={io(A, 'drop2', rowOut, 0.25, 0.35)} />)
  els.push(<Bar key="stuck" x={P ? 270 : 480} y={P ? 316 : 372} w={P ? 160 : 180} p={0.03} label="copy" o={io(A, 'hang2', rowOut, 0.3, 0.35)} />)
  els.push(<Pill key="mm" x={P ? 270 : 480} y={P ? 354 : 400} text="MTU mismatch" tone="warn" o={io(A, 'diagnosed2', rowOut, 0.3, 0.35)} />)
  // b3: the router inset (desktop the band x 60–460, y 440–516; phone y 380–480)
  if (b === 3) {
    const insO = pp(A, 'router3', 0.35) * (1 - pp(A, 'too3', 0.45))
    const I = P ? { r: [56, 446], pk: [156, 446], fl: [156, 406], h1: [306, 446], h2: [384, 446], x: [345, 446] } : { r: [92, 488], pk: [196, 488], fl: [196, 452], h1: [330, 488], h2: [404, 488], x: [367, 488] }
    const wid = 1 + 0.4 * pp(A, 'oversized3', 0.4)
    const pkW = (P ? 96 : 100) * wid
    const dropK = pp(A, 'dropped3', 0.5)
    const splitG = pp(A, 'split3', 0.35)
    els.push(
      <g key="inset" opacity={insO} data-obj="router inset">
        <Dev type="router" x={I.r[0]} y={I.r[1]} s={0.6} />
        <g opacity={1 - dropK} transform={`translate(0 ${10 * dropK})`}><RideChip x={I.pk[0]} y={I.pk[1]} text="IPv4" w={pkW} /></g>
        <XBadge x={I.pk[0]} y={I.pk[1]} s={0.65} tone="neutral" o={dropK} />
        <g opacity={splitG * 0.85}>
          <RideChip x={I.h1[0]} y={I.h1[1]} text="½" w={60} dash />
          <RideChip x={I.h2[0]} y={I.h2[1]} text="½" w={60} dash />
        </g>
        <XBadge x={I.x[0]} y={I.x[1]} s={0.65} tone="neutral" o={pp(A, 'flag3', 0.3, 0.3)} />
        <Pill x={I.fl[0]} y={I.fl[1]} text="DF = don't fragment" tone="warn" o={pp(A, 'flag3', 0.3)} />
      </g>,
    )
  }
  // b4–b7: the CmdCard
  const cmdO = pp(A, 'test4', 0.35, 0.2)
  if (cmdO > 0.001) {
    const C1 = 'ping -f -l 8972 <archive>'
    const chk = on(A, 'check7')
    const R1 = 'show interfaces FastEthernet0/1', R2 = '→ MTU 1500 bytes'
    const marks = [
      { sub: '-f', kind: 'hl', o: io(A, 'fragment4', 'icmp5', 0.3, 0.4) },
      { sub: '-l', kind: 'hl', o: io(A, 'l4', 'icmp5', 0.3, 0.4) },
      { sub: '8972', kind: 'hl', o: io(A, 'seventytwo4', 'icmp5', 0.3, 0.4) },
    ]
    const lines = chk
      ? [{ text: R1, typed: tpc(A, 'check7', R1, 0, 36), y: P ? 344 : 108 }, { text: R2, typed: tpc(A, 'check7', R2, 0.9, 30), y: P ? 370 : 134 }]
      : [{ text: C1, typed: tpc(A, 'test4', C1, 0.3, 30), marks, y: P ? 349 : 120 }]
    els.push(<CmdCard key="cmd" P={P} x={P ? 24 : 40} y={P ? 316 : 80} w={P ? 492 : 400} h={chk ? (P ? 76 : 66) : (P ? 56 : 62)} o={cmdO} lines={lines} />)
  }
  if (has(A, 'storsw7')) {
    // round 1 (narration: "often a storage switch of their own"): a dashed what-if switch, all gigabit
    // round 2: desktop in the "3560 …" line's spot right of the plan (that line fades on «storage»), phone as row 5 of the
    // plan list; text-primary, so it reads as part of the plan
    const so = pp(A, 'storsw7', 0.4, P ? 0 : 0.3)
    const sw = 'own storage switch · gigabit'
    if (so > 0.001) {
      els.push(P
        ? (
          <g key="stsw" opacity={so} data-obj="storage switch">
            <rect x={24} y={608} width={26} height={14} rx="3" fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="4 3" />
            <Txt x={58} y={622} s={19} w={700} anchor="start">{typ(sw, tpc(A, 'storsw7', sw))}</Txt>
          </g>
        )
        : (
          <g key="stsw" opacity={so} data-obj="storage switch">
            <Dev type="switch" x={572} y={386} s={0.6} ghost={1} />
            <Txt x={614} y={393} s={19} w={700} anchor="start">{typ(sw, tpc(A, 'storsw7', sw, 0.3))}</Txt>
          </g>
        ))
    }
  }
  if (!P) els.push(<Pill key="labT" x={920} y={108} anchor="end" text="Lab 31 · step 6" o={pp(A, 'detail7', 0.3)} />)
  else if (on(A, 'detail7')) els.push(<Txt key="labT" x={28} y={306} s={19} w={800} anchor="start" o={pp(A, 'detail7', 0.3)}>Lab 31 · step 6</Txt>)
  // b4–b5: the flag tags, then the test pair
  const fl1 = '-f = don\'t fragment flag', fl2 = '-l = data length'
  const flO = io(A, 'flag4', 'fails5', 0.3, 0.35)
  const fl2O = io(A, 'length4', 'fails5', 0.3, 0.35)
  const ln = P ? { x: 24, a: 'start', y1: 566, y2: 592 } : { x: 462, a: 'start', y1: 106, y2: 134 }
  els.push(<TLine key="fl1" x={ln.x} y={ln.y1} anchor={ln.a} text={fl1} p={tpc(A, 'flag4', fl1)} o={flO} w={800} />)
  els.push(<TLine key="fl2" x={ln.x} y={ln.y2} anchor={ln.a} text={fl2} p={tpc(A, 'length4', fl2)} o={fl2O} w={800} />)
  const tp1 = '-l 8972 ✕ (a 1500 hop)', tp2 = 'normal ping ✓'
  const tpO = io(A, 'fails5', 'plan6', 0.3, 0.4, 0.3)
  els.push(<TLine key="tp1" x={ln.x} y={ln.y1} anchor={ln.a} text={tp1} p={tpc(A, 'fails5', tp1, 0.3)} o={tpO} w={800} />)
  els.push(<TLine key="tp2" x={ln.x} y={ln.y2} anchor={ln.a} text={tp2} p={1} o={pp(A, 'works5', 0.25) * (1 - pp(A, 'plan6', 0.4))} w={800} />)
  // b4–b5: PacketSum
  const psO = on(A, 'why4') ? 1 - pp(A, 'plan6', 0.4) : 0
  if (psO > 0.001) {
    const parts = [['plus5', '8,972 + 8'], ['tw5', ' + 20'], ['exactly5', ' = 9,000']]
    let label = '', labelP = 1
    parts.forEach(([k, txt]) => { if (on(A, k)) { label += txt } })
    const lastK = [...parts].reverse().find(([k]) => on(A, k))
    if (lastK) { const full = label; const pre = full.length - lastK[1].length; labelP = (pre + lastK[1].length * tpc(A, lastK[0], lastK[1])) / full.length }
    const mtuT = P ? '= the jumbo MTU' : ' = the jumbo MTU'
    if (!P && on(A, 'mtu5')) { const pre = label.length; label += mtuT; labelP = (pre + mtuT.length * tpc(A, 'mtu5', mtuT)) / label.length }
    els.push(
      <PacketSum key="ps" P={P} o={psO} data={pp(A, 'why4', 0.25)} icmp={pp(A, 'icmp5', 0.45)} ip={pp(A, 'ip5', 0.45)} dataHi={bmp(A, 'why4', 1.2)}
        bracket={pp(A, 'exactly5', 0.5)} label={label} labelP={labelP} label2={P && on(A, 'mtu5') ? mtuT : ''} label2P={tpc(A, 'mtu5', mtuT)} nts={pp(A, 'why4', 0.3)} />,
    )
  }
  // b6–b7: Dana's plan
  const planO = pp(A, 'plan6', 0.4, 0.3)
  if (planO > 0.001) {
    const steps = [
      ['list6', 'list every device on the path'],
      ['nine6', 'set every one to 9,000'],
      ['test6', 'test: ping -f -l 8972'],
      ['vlan6', 'storage in its own VLAN'],
    ].map(([k, text], i) => ({ n: i + 1, text, p: tpc(A, k, text), pn: pp(A, k, 0.25) }))
    const lines = P ? [480, 516, 552, 588] : [384, 416, 448, 480]
    const X = P ? 24 : 100
    const gl = Math.max(bmp(A, 'them6', 1.4), bmp(A, 'plan7', 1.4))
    els.push(
      <g key="plan" opacity={planO} data-obj="plan">
        <Glow x={X - 10} y={(P ? 444 : 352) - 21} w={P ? 486 : 420} h={(P ? (on(A, 'storsw7') ? 630 : 600) : 492) - (P ? 444 : 352) + 21} k={gl} rx={12} />
        <Txt x={X} y={P ? 444 : 352} s={20} w={800} anchor="start">{typ('Jumbo plan', tpc(A, 'plan6', 'Jumbo plan'))}</Txt>
        <StepList P={P} x={X} lines={lines} steps={steps} numStyle="dot" />
      </g>,
    )
  }
  const done = on(A, 'done7')
  els.push(<DockChip key="dock" P={P} text={done ? 'Imaging archive ✓ · jumbo plan' : 'Imaging archive'} mark={done ? 'done' : 'open'} p={done ? tpc(A, 'done7', 'Imaging archive ✓ · jumbo plan') : 1} hi={bmp(A, 'done7', 1.2)} />)
  return <g>{els}</g>
}

// =====================================================================================================================
// symptoms — Symptom to setting (desktop: a three-column table with two-line cells; phone: cards two to a page)
// =====================================================================================================================
// wrap a text into lines no wider than `max` (19-unit text)
function wrapW(text, max, w = 700) {
  const words = String(text).split(' ')
  const lines = []
  let cur = ''
  words.forEach(wd => {
    const nx = cur ? `${cur} ${wd}` : wd
    // (bw runs ≈ 8 % wide for these labels as rendered; 0.92 keeps a line that fits on one line)
    if (cur && bw(nx, 19, w) * 0.92 > max) { lines.push(cur); cur = wd } else cur = nx
  })
  if (cur) lines.push(cur)
  return lines
}
const SYM_ROWS = [
  { sym: '2nd link added no bandwidth', cause: 'spanning tree blocks it', fix: 'LACP bundle ✓', pc: 'STP blocks it', pf: 'LACP bundle' },
  { sym: 'slow · CRC + late collisions', cause: 'duplex mismatch', fix: 'auto both, or same', pc: 'duplex mismatch', pf: 'auto both, or same' },
  { sym: 'floods + freezes after a new cable', cause: 'loop: spanning tree off', fix: 'STP on + BPDU guard', pc: 'loop, STP off', pf: 'STP on + BPDU guard' },
  { sym: 'pings OK, big transfers hang', cause: 'MTU mismatch', fix: 'same MTU every hop', pc: 'MTU mismatch', pf: 'same MTU every hop' },
  { sym: 'native VLAN mismatch log', cause: 'trunk ends\' native VLANs differ', fix: 'match both ends', pc: 'native VLANs differ', pf: 'match both ends' },
]
// round 1 (motion nice): columns rebalanced so every fix fits on one line
const SYM_COLS = [{ x: 60, max: 290, w: 800 }, { x: 368, max: 250, w: 700 }, { x: 636, max: 186, w: 700 }]
// round 1: a 68 pitch leaves room under the table for the crawl-vs-stop contrast line
const SYM_Y = [152, 220, 288, 356, 424]
// a cell's lines typed in order by one progress
function typedLines(lines, p) {
  const tot = lines.join(' ').length
  let left = p * tot
  return lines.map(l => { const q = clamp(left / Math.max(1, l.length)); left -= l.length + 1; return q })
}
function LlSymptoms({ A, P }) {
  const els = []
  // each row: [o, symptom text + p, cause p, fix p, slot glow]
  const r2Sym = (() => {
    let s = '', last = null
    ;[['transfers1', 'slow ·'], ['crc1', ' CRC +'], ['late1', ' late collisions']].forEach(([k, txt]) => { if (on(A, k)) { s += txt; last = [k, txt] } })
    if (!last) return { text: '', p: 0 }
    const pre = s.length - last[1].length
    return { text: s, p: (pre + last[1].length * tpc(A, last[0], last[1])) / s.length }
  })()
  // round 1 (teacher M3 / lead): «crawl» the duplex row stays outlined, «stop» the MTU row: same-looking symptoms, told apart
  const crawlO = io(A, 'crawl2', null, 0.35)
  const stopO = io(A, 'stop2', null, 0.35)
  const rows = [
    { sym: { text: SYM_ROWS[0].sym, p: tpc(A, 'bandwidth1', SYM_ROWS[0].sym) }, cause: tpc(A, 'blocking1', SYM_ROWS[0].cause), fix: tpc(A, 'lacp1', SYM_ROWS[0].fix), k: 'bandwidth1' },
    { sym: r2Sym, cause: tpc(A, 'mismatch1', SYM_ROWS[1].cause), fix: pp(A, 'same1', 0.25), k: 'transfers1', hi: crawlO },
    { sym: { text: SYM_ROWS[2].sym, p: tpc(A, 'freezes2', SYM_ROWS[2].sym, 0.3, 30) }, cause: tpc(A, 'loop2', SYM_ROWS[2].cause), fix: tpc(A, 'guard2', SYM_ROWS[2].fix), k: 'freezes2' },
    { sym: { text: SYM_ROWS[3].sym, p: tpc(A, 'hang2', SYM_ROWS[3].sym) }, cause: tpc(A, 'mismatch2', SYM_ROWS[3].cause), fix: tpc(A, 'hops2', SYM_ROWS[3].fix), k: 'hang2', hi: Math.max(bmp(A, 'pings2', 1.4), stopO) },
    { sym: { text: SYM_ROWS[4].sym, p: tpc(A, 'native2', SYM_ROWS[4].sym) }, cause: pp(A, 'untagged2', 0.3), fix: pp(A, 'untagged2', 0.3, 0.5), k: 'native2' },
  ]
  const headK = mix(0.35, 1, pp(A, 'scenarios0', 0.5))
  const headHi = bmp(A, 'symptom0', 1.4)
  const slotsO = pp(A, 'four0', 0.4)
  const slot5 = pp(A, 'class0', 0.25)
  const tagHi = bmp(A, 'native2', 1.4)
  if (!P) {
    const heads = [['symptom', 60, headHi], ['likely cause', 368, 0], ['fix', 636, headHi]]
    heads.forEach(([h, x, g], i) => {
      els.push(<TLine key={`h${i}`} x={x} y={110} text={h} w={800} fill={SEC} o={headK} hi={g} />)
      if (i < 2) els.push(<Txt key={`ha${i}`} x={i === 0 ? 350 : 618} y={110} s={20} w={800} fill={SEC} o={headK}>→</Txt>)
    })
    rows.forEach((r, i) => {
      const y = SYM_Y[i]
      const so = i < 4 ? slotsO : slot5
      const filled = r.sym.p > 0.001
      els.push(
        <g key={`row${i}`} data-obj="row">
          <rect x={44} y={y - 30} width={856} height={62} rx="10" fill={filled ? 'var(--surface)' : 'none'} stroke={SEC} strokeWidth={filled ? 2 : 1.8} strokeDasharray={filled ? undefined : '7 5'} opacity={filled ? 1 : so} />
          <Glow x={44} y={y - 30} w={856} h={62} k={r.hi || 0} rx={10} pad={2} />
        </g>,
      )
      // round 1 (motion MUST #9): row 5's "Part 1" is a prefix chip at the row's left, so it never overlaps the fix
      const x0 = i === 4 ? 156 : 60
      const cell = (ci, text, p) => {
        if (!(p > 0.001) || !text) return
        const col = ci === 0 ? { ...SYM_COLS[0], x: x0, max: SYM_COLS[0].max - (x0 - 60) } : SYM_COLS[ci]
        const ls = wrapW(text, col.max, col.w)
        const ps = typedLines(ls, p)
        ls.forEach((l, k) => els.push(<Txt key={`c${i}${ci}${k}`} x={col.x} y={y + (ls.length === 1 ? 8 : -4) + k * 24} s={19} w={col.w} anchor="start">{typ(l, ps[k])}</Txt>))
      }
      // row 2's symptom grows part by part: keep its line breaks from the whole text
      if (i === 1 && r.sym.text) {
        const full = SYM_ROWS[1].sym
        const ls = wrapW(full, SYM_COLS[0].max, 800)
        const shownLen = Math.round(r.sym.text.length * clamp(r.sym.p))
        let left = shownLen
        ls.forEach((l, k) => { const n = Math.max(0, Math.min(l.length, left)); left -= l.length + 1; if (n > 0) els.push(<Txt key={`c1s${k}`} x={60} y={y + (ls.length === 1 ? 8 : -4) + k * 24} s={19} w={800} anchor="start">{l.slice(0, n)}</Txt>) })
      } else cell(0, r.sym.text, r.sym.p)
      cell(1, SYM_ROWS[i].cause, r.cause)
      cell(2, SYM_ROWS[i].fix, r.fix)
    })
    els.push(<Pill key="p1" x={56} y={SYM_Y[4] + 1} anchor="start" text="Part 1" o={slot5} hi={tagHi} />)
    // the contrast line under the table: «crawl» the duplex half, «stop» the MTU half
    const c1 = 'duplex row: copies crawl, errors climb', c2 = 'MTU row: big transfers just stop'
    els.push(<TLine key="cr" x={250} y={494} anchor="middle" text={c1} p={tpc(A, 'crawl2', c1, 0, 30)} o={crawlO} w={800} />)
    els.push(<Txt key="vs" x={480} y={494} s={20} w={900} fill={SEC} o={stopO}>vs</Txt>)
    els.push(<TLine key="st" x={706} y={494} anchor="middle" text={c2} p={tpc(A, 'stop2', c2, 0, 30)} o={stopO} w={800} />)
    return <g>{els}</g>
  }
  // phone (round 1, phone nice #3): all five rows on one screen, three lines each: symptom / cause / fix
  els.push(<TLine key="h" x={270} y={66} anchor="middle" text="symptom → likely cause → fix" w={800} fill={SEC} o={headK} hi={headHi} />)
  rows.forEach((r, i) => {
    const y0 = 82 + i * 110
    const so = i < 4 ? slotsO : slot5
    const filled = r.sym.p > 0.001
    const R = SYM_ROWS[i]
    const g = []
    g.push(<rect key="r" x={24} y={y0} width={492} height={102} rx="12" fill={filled ? 'var(--surface)' : 'none'} stroke={SEC} strokeWidth="2" strokeDasharray={filled ? undefined : '7 5'} opacity={filled ? 1 : so} />)
    g.push(<Glow key="gl" x={24} y={y0} w={492} h={102} k={r.hi || 0} rx={12} pad={2} />)
    if (i === 4) g.push(<Pill key="p1" x={504} y={y0 + 24} anchor="end" text="Part 1" hi={tagHi} o={so} />)
    if (i === 1) g.push(<Pill key="cr" x={504} y={y0 + 24} anchor="end" text="copies crawl" tone="warn" o={crawlO} />)
    if (i === 3) g.push(<Pill key="st" x={504} y={y0 + 24} anchor="end" text="just stops" tone="warn" o={stopO} />)
    if (filled) {
      const text = i === 1 ? r.sym.text : R.sym
      g.push(<Txt key="s" x={44} y={y0 + 31} s={19} w={800} anchor="start">{typ(text, r.sym.p)}</Txt>)
    }
    if (r.cause > 0.001) g.push(<Txt key="c" x={44} y={y0 + 60} s={19} w={700} anchor="start">{typ(`cause: ${R.pc}`, r.cause)}</Txt>)
    if (r.fix > 0.001) g.push(<Txt key="f" x={44} y={y0 + 88} s={19} w={700} anchor="start">{typ(`fix: ${R.pf}`, r.fix)}</Txt>)
    els.push(<g key={`card${i}`} data-obj="symptom row">{g}</g>)
  })
  return <g>{els}</g>
}

// =====================================================================================================================
// final — Dana's whiteboard, done; then five look-alikes in one column
// =====================================================================================================================
// Dana's whiteboard deck: WB_DECK_22B from np-2-2c.js (builder C); its answers are typed here on their words
const WB_ANS_22B = WB_DECK_22B.map(d => d.answer)
const LOOK_22B = [
  { ka: 'aggregation1', kb: 'blocks1', a: 'link aggregation', b: 'spanning tree', sa: 'uses all links', sb: 'blocks extras' },
  { ka: 'lacp1', kb: 'pagp1', a: 'LACP', b: 'PAgP', sa: 'active / passive', sb: 'desirable / auto', psa: 'active/passive', psb: 'desirable/auto' },
  { ka: 'classic1', kb: 'rapid1', a: 'STP', b: 'RSTP', sa: '30–50 s', sb: 'about 1 s' },
  { ka: 'root1', kb: 'designated1', a: 'root port', b: 'designated port', sa: 'every non-root switch', sb: 'every link', psa: 'non-root switches' },
  { ka: 'mtu1', kb: 'payload1', kbDelay: 0.7, a: 'MTU', b: 'frame size', sa: '1,500 payload', sb: '1,518 / 1,522' },
]
function LookColumn({ A, P }) {
  const els = []
  const headP = tpc(A, 'lookalikes1', 'Look-alikes', 0.3)
  els.push(<Txt key="h" x={P ? 24 : 60} y={P ? 76 : 84} s={20} w={900} anchor="start">{typ('Look-alikes', headP)}</Txt>)
  const page = P ? (on(A, 'root1') ? 1 : 0) : 0
  const pgK = pp(A, 'root1', 0.4)
  LOOK_22B.forEach((pr, i) => {
    const pa = tpc(A, pr.ka, `${pr.a} ${pr.sa}`, 0, 30)
    const pb = tpc(A, pr.kb, `${pr.b} ${pr.sb}`, pr.kbDelay || 0, 30)
    const hiL = i === 4 ? bmp(A, 'payload1', 1.4) : bmp(A, pr.ka, 1.2)
    const hiR = bmp(A, pr.kb, 1.2, pr.kbDelay || 0)
    const hiAll = i === 4 ? bmp(A, 'bigger1', 1.4) : 0
    let cx, cy, cw, ch, po
    if (P) {
      const pg = i < 3 ? 0 : 1
      if (pg !== page && !(pg === 0 && pgK < 1)) return
      po = pg === 0 ? 1 - pgK : pp(A, 'root1', 0.4, 0.3)
      ;[cx, cy, cw, ch] = [24, 100 + (i % 3) * 128, 492, 96]
    } else {
      po = 1
      ;[cx, cy, cw, ch] = [60, 104 + i * 80, 840, 64]
    }
    if (!(po > 0.001)) return
    const g = []
    if (!(pa > 0.001)) {
      g.push(<rect key="sl" x={cx} y={cy} width={cw} height={ch} rx="10" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="7 5" />)
    } else {
      g.push(<Glow key="ga" x={cx} y={cy} w={cw} h={ch} k={hiAll} rx={10} />)
      g.push(<rect key="r" x={cx} y={cy} width={cw} height={ch} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />)
      if (P) {
        // round 1 (phone nice #13): "vs" instead of a ~6 px "↔"
        const t1 = `${pr.a}${pb > 0.001 ? ` vs ${pr.b}` : ''}`
        const s1 = `${pr.psa || pr.sa}${pb > 0.001 ? ` vs ${pr.psb || pr.sb}` : ''}`
        const pT = pb > 0.001 ? (pr.a.length + 4 + pr.b.length * pb) / t1.length : pa
        // phone: the whole card is outlined when either half is spoken (a measured half-line box drifted off the words)
        g.push(<Glow key="gl" x={cx} y={cy} w={cw} h={ch} k={Math.max(hiL, hiR)} rx={10} pad={0} />)
        g.push(<Txt key="t" x={cx + 18} y={cy + 36} s={19} w={800} anchor="start">{typ(t1, pT)}</Txt>)
        g.push(<Txt key="s" x={cx + 18} y={cy + 72} s={19} w={700} anchor="start" fill={Math.max(hiL, hiR, hiAll) > 0.001 ? PRI : SEC}>{typ(s1, pb > 0.001 ? 1 : pa)}</Txt>)
      } else {
        const half = cw / 2
        const [la, lb] = typedLines([pr.a, pr.sa], pa)
        g.push(<Glow key="gl" x={cx + 6} y={cy + 4} w={half - 26} h={ch - 8} k={hiL} rx={8} pad={0} />)
        g.push(<Txt key="a" x={cx + 24} y={cy + 28} s={20} w={800} anchor="start">{typ(pr.a, la)}</Txt>)
        // round 1 (motion MUST #12): a highlighted half's sub line switches to text-primary
        g.push(<Txt key="sa" x={cx + 24} y={cy + 53} s={19} w={700} anchor="start" fill={Math.max(hiL, hiAll) > 0.001 ? PRI : SEC}>{typ(pr.sa, lb)}</Txt>)
        g.push(<Txt key="ar" x={cx + half} y={cy + 40} s={22} w={900} fill={PRI} o={pp(A, pr.kb, 0.3, pr.kbDelay || 0)}>vs</Txt>)
        if (pb > 0.001) {
          const [ra, rb] = typedLines([pr.b, pr.sb], pb)
          g.push(<Glow key="gr" x={cx + half + 20} y={cy + 4} w={half - 26} h={ch - 8} k={hiR} rx={8} pad={0} />)
          g.push(<Txt key="b" x={cx + half + 34} y={cy + 28} s={20} w={800} anchor="start">{typ(pr.b, ra)}</Txt>)
          g.push(<Txt key="sb" x={cx + half + 34} y={cy + 53} s={19} w={700} anchor="start" fill={Math.max(hiR, hiAll) > 0.001 ? PRI : SEC}>{typ(pr.sb, rb)}</Txt>)
        }
      }
    }
    els.push(<g key={i} opacity={po} data-obj="look-alike">{g}</g>)
  })
  return <g opacity={pp(A, 'lookalikes1', 0.4, 0.3)}>{els}</g>
}
function LlFinal({ A, P }) {
  const b = A.b
  const deck = WB_DECK_22B
  const boardO = b === 0 ? 1 : 1 - pp(A, 'lookalikes1', 0.4)
  const G = board21Geo(P)
  // answers typed on their words: card 1 from «one», card 2 «PortFast» + «guard», card 3 «hand-set» + «negotiate», card 4
  // «hop» + «ping» (the last word: the line appears whole)
  const ansP = [
    [tpc(A, 'one0', WB_ANS_22B[0][0]), tpc(A, 'one0', WB_ANS_22B[0][1], 0.7)],
    [tpc(A, 'portfast0', WB_ANS_22B[1][0]), tpc(A, 'guard0', WB_ANS_22B[1][1])],
    [tpc(A, 'handset0', WB_ANS_22B[2][0]), tpc(A, 'negotiate0', WB_ANS_22B[2][1])],
    [tpc(A, 'hop0', WB_ANS_22B[3][0]), on(A, 'ping0') ? 1 : 0],
  ]
  const boardHi = bmp(A, 'back0', 1.4)
  const his = [Math.max(boardHi, bmp(A, 'loop0', 1.4)), boardHi, Math.max(boardHi, bmp(A, 'pc0', 1.4)), boardHi]
  const cards = deck.map((d, i) => {
    const n = ((P && d.pLines) || d.lines || []).length
    const aStart = ansP[i][0]
    // desktop: the answer lines sit where the second sub line was, so it fades as the answer types (2.1's rule)
    return { o: 1, done: 1, hi: his[i], answer: WB_ANS_22B[i], answerP: ansP[i], subO: Array.from({ length: n }, (_, k) => (k === 0 || P ? 1 : 1 - clamp(aStart * 3))) }
  })
  const els = []
  // round 1 (motion nice): on desktop the board (x 40–600) moves 160 right, so it sits in the middle of the frame
  const bx = P ? 0 : 160
  if (boardO > 0.001) {
    els.push(<g key="wb" opacity={boardO}><Board21B P={P} deck={deck} cards={cards} /></g>)
    // «block»: card 1's "blocking" line pulses
    const bl = bmp(A, 'block0', 1.4)
    if (bl > 0.001) {
      const [cx, cy] = G.cards[0]
      // the "blocking" line: desktop line 1; phones split it over lines 1–2 ("2 cables," / "1 blocking")
      const ls = ((P && deck[0].pLines) || deck[0].lines).slice(0, P ? 2 : 1).map(l => l.text)
      els.push(<g key="blk" opacity={boardO}>{ls.map((tx, k) => <Glow key={k} x={cx + G.tx - 3} y={cy + G.sub + k * G.subLh - 18} w={bw(tx, 19, 600) + 6} h={24} k={bl} rx={6} pad={2} />)}</g>)
    }
    // the answer ✓ bursts as each answer finishes
    ;[['one0', 0.9], ['guard0', 0.4], ['negotiate0', 0.5], ['ping0', 0.1]].forEach(([k, d], i) => {
      els.push(<g key={`bu${i}`}>{burstAt(A, k, G.cards[i][0] + G.check[0], G.cards[i][1] + G.check[1], { r: P ? 18 : 22, delay: d })}</g>)
    })
  }
  return <g>{bx ? <g transform={`translate(${bx} 0)`}>{els}</g> : els}{b === 1 && <LookColumn A={A} P={P} />}</g>
}

registerAnims({
  'duplex-basics': DuplexBasics,
  'duplex-mismatch': DuplexMismatch,
  'mtu-sizes': MtuSizes,
  'mtu-hops': MtuHops,
  'll-symptoms': LlSymptoms,
  'll-final': LlFinal,
})
