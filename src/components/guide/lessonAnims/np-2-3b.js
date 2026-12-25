'use client'
// Chapter 2.3 Part 1 scenes, file b: width, regulatory, dfs, ssid, multi, scan (6).
// Source of truth: docs/video-plans/network-plus-2-3.md (APPROVED v2.1), the scenes' said → shown tables and Phone lines,
// plus Part 1's shared sections (Conventions, "Shared drawings — np-2-3.js", "Scenes → files"). Cue keys come from
// ch-2-3-lesson.js. Shared drawings: np-2-3.js (ApCell, Client, ClinicAir, Spectrum, ScanTable, AirtimeLane), np-1-8
// FeatureTracker (the decisions tracker), np-1-4 (LabStrip), np-1-6 (Dev, Hull, Lt, StoryGlyph), np-1-2 Glyph,
// np-2-1a (TagPill, TopChip), KIT.
// Drawings that live here (scene-local, plan "New components"):
// - ChannelStrip5: the U.S. 5 GHz channels as three rows of numbered boxes (+ DFS hatching, ONE bonding tier at a time,
//   the dashed 169–177 "newer rules" boxes, per-box glows, the plan dim)
// - the domain card (regulatory): channels / power / duties, each with its glyph
// - DfsSteps (dfs): the time bar (listen / use / avoid) and the three stacked steps
// - PowerMeter (EXPORTED: np-2-3c's placements b5 reuses it): a meter card with a dashed limit line and level bars
// - BssidGrid (multi): two SSIDs × two radios = four BSSID cells + the formula
// Colours: red only for a fault the narration names (none in this file); amber = this changes / a trap / a what-if (the
// 40 MHz arch on 2.4 GHz, the wrong country code, the DFS channel flip, the tablets' short drop: DFS working, never red);
// neutral ✕ = blocked or excluded by design (channels a country forbids, the forbidden-channel phone, the DFS channels a
// plan avoids). Bands and channels are told apart by labels, never by hue. Never scale text.
import { useId } from 'react'
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Dev, Hull, Lt, StoryGlyph, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { FeatureTracker, textW } from '@/components/guide/lessonAnims/np-1-8'
import { TagPill, TopChip } from '@/components/guide/lessonAnims/np-2-1a'
import { ApCell, Client, ClinicAir, clinicAirGeo, Spectrum, ScanTable, AirtimeLane } from '@/components/guide/lessonAnims/np-2-3'

const { Txt, XBadge, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
const monoW = (text, s = 19) => String(text ?? '').length * s * 0.6
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const pulse = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => pulse(A.since(key) - delay, dur)
const fi = (A, key, dur = 0.4, delay = 0) => A.p(key, dur, delay)
const fo = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)
// typing progress (≈ 22 characters a second, at least 0.35 s, at most 1.2 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.min(1.2, Math.max(0.35, String(text || '').length / 22)), delay, lin)
// a passing chip: in on its cue, out after `dur` seconds (0 once its beat is over)
const pass = (A, key, dur = 2.5) => { const s = A.since(key); return Number.isFinite(s) && s >= 0 ? clamp(s / 0.3) * clamp((dur - s) / 0.3) : 0 }
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)
const pop = (A, key) => mix(0.6, 1, A.p(key, 0.35, 0, backOut))
// the cue that applies now from [[key | null, value], …] (keys in spoken order)
function seqT(A, list) {
  let cur = -1
  list.forEach(([k], i) => { if (k == null || A.on(k)) cur = i })
  if (cur < 0) return { text: '', p: 0, i: -1 }
  const [k, text] = list[cur]
  return { text, p: k == null ? 1 : tp(A, k, text), i: cur }
}
// like seqT, but each text extends the previous one: only the new part types
function growT(A, list) {
  let cur = -1
  list.forEach(([k], i) => { if (k == null || A.on(k)) cur = i })
  if (cur < 0) return { text: list[0] ? list[0][1] : '', p: 0, i: -1 }
  const [k, text] = list[cur]
  const prev = cur > 0 ? list[cur - 1][1].length : 0
  if (k == null) return { text, p: 1, i: cur }
  const q = tp(A, k, text.slice(prev))
  return { text, p: (prev + q * (text.length - prev)) / Math.max(1, text.length), i: cur }
}
// beat range helpers: in b == k only, from b ≥ k
const inB = (A, k) => A.b === k
const from = (A, k) => A.b >= k

// ---------- small shared pieces ----------

// ✓ in a --success disc
function OkDisc({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="12" fill={OK} stroke="var(--background)" strokeWidth="1.5" />
      <path d="M -5.5 0 L -1.5 4.5 L 6 -4.5" fill="none" stroke="var(--background)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// an opaque card
const Card = ({ box, o = 1, dashed, glow = 0, rx = 14 }) => (o > 0.001
  ? <g opacity={o}>
    {glow > 0.001 && <rect x={box[0] - 6} y={box[1] - 6} width={box[2] - box[0] + 12} height={box[3] - box[1] + 12} rx={rx + 6} fill={WARN} opacity={0.3 * clamp(glow)} />}
    <rect x={box[0]} y={box[1]} width={box[2] - box[0]} height={box[3] - box[1]} rx={rx} fill={SURF} stroke={SEC} strokeWidth="2" strokeDasharray={dashed ? '9 7' : undefined} />
  </g>
  : null)
// an arrow with a filled head along a polyline (p draws it)
function Arw({ pts, p = 1, o = 1, c = PRI, w = 3, dash }) {
  if (o <= 0.001 || p <= 0.001) return null
  const L = pts.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0)
  const e = pointAlong(pts, clamp(p))
  const e0 = pointAlong(pts, clamp(p - 12 / Math.max(1, L)))
  const a = Math.atan2(e[1] - e0[1], e[0] - e0[0])
  const hx = e[0] - 13 * Math.cos(a), hy = e[1] - 13 * Math.sin(a)
  const part = []
  let acc = 0
  for (let i = 0; i < pts.length - 1; i++) {
    const seg = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])
    if ((acc + seg) / L <= p - 1e-6) { part.push(pts[i + 1]); acc += seg } else break
  }
  const d = [pts[0], ...part, [hx, hy]].map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${e[0]} ${e[1]} L ${hx - 7.5 * Math.sin(a)} ${hy + 7.5 * Math.cos(a)} L ${hx + 7.5 * Math.sin(a)} ${hy - 7.5 * Math.cos(a)} Z`} fill={c} />
    </g>
  )
}
// a small AP icon (no labels)
const MiniAp = ({ x, y, s = 0.45, o = 1, hi = 0 }) => (o > 0.001 ? <Dev type="ap" x={x} y={y} s={s} o={o} hi={hi} /> : null)
// a radar glyph: a dish on a stand with a short sweep (kind 'weather' adds a cloud, 'military' a chevron)
function Radar({ x, y, s = 1, o = 1, kind = 'weather', hi = 0 }) {
  if (o <= 0.001) return null
  const st = { fill: 'none', stroke: PRI, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="radar">
      {hi > 0.001 && <circle r="26" fill={WARN} opacity={0.3 * clamp(hi)} />}
      <path d="M -14 -6 A 16 16 0 0 0 10 12 Z" fill={SURF} {...st} />
      <path d="M -2 4 L 6 -6" {...st} />
      <path d="M -2 10 L -6 20 M -2 10 L 4 20 M -10 20 L 10 20" {...st} />
      <path d="M 10 -12 A 10 10 0 0 1 16 -4 M 13 -18 A 16 16 0 0 1 22 -6" {...st} strokeWidth="2" />
      {kind === 'weather' && <path d="M -20 -12 Q -22 -20 -14 -20 Q -10 -26 -4 -21 Q 2 -22 1 -15 Z" fill={SURF} {...st} strokeWidth="2" />}
      {kind === 'military' && <path d="M -20 -18 L -14 -24 L -8 -18 M -20 -12 L -14 -18 L -8 -12" {...st} strokeWidth="2.2" />}
    </g>
  )
}
// a dashed amber "?" / an amber-outlined field box with typed text (the setup field)
function Field({ x, y, text, p = 1, o = 1, warn = 0, ok = 0, okLeft, anchor = 'start', lines, s = 19 }) {
  if (o <= 0.001) return null
  const ls = lines || [text]
  const W = Math.max(...ls.map(l => monoW(l, s))) + 28
  const H = 18 + ls.length * 26
  const x0 = anchor === 'middle' ? x - W / 2 : anchor === 'end' ? x - W : x
  const total = ls.join('').length
  const shownN = Math.round(total * clamp(p))
  const starts = ls.map((_, i) => ls.slice(0, i).join('').length)
  return (
    <g opacity={o} data-obj="field">
      <rect x={x0} y={y - H / 2} width={W} height={H} rx="8" fill={warn > 0.5 ? tint(WARN, 14) : SURF} stroke={warn > 0.5 ? WARN : PRI} strokeWidth="2.2" strokeDasharray={warn > 0.5 ? '6 4' : undefined} />
      {ls.map((l, i) => { const shown = l.slice(0, Math.max(0, shownN - starts[i])); return <Txt key={i} x={x0 + 14} y={y - H / 2 + 9 + 26 * (i + 1) - 6} s={s} w={700} anchor="start" mono>{shown}</Txt> })}
      {ok > 0.001 && <OkDisc x={okLeft ? x0 - 20 : x0 + W + 18} y={y} o={ok} s={0.9} />}
    </g>
  )
}
// diagonal hatch lines clipped to a rect (no pattern ids needed)
function hatchD(x, y, w, h, step = 8) {
  let d = ''
  for (let c = -h; c < w; c += step) {
    // line from (x + c, y + h) going up-right at 45°
    let x1 = x + c, y1 = y + h, x2 = x + c + h, y2 = y
    if (x1 < x) { y1 -= x - x1; x1 = x }
    if (x2 > x + w) { y2 += x2 - (x + w); x2 = x + w }
    if (y1 > y2) d += `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} `
  }
  return d
}

// the decisions tracker (np-1-8 FeatureTracker: desktop line end-anchored at 920, phone dots + the pill in the lane)
const SLOTS = ['Which band', 'Channel and width', 'What the law allows', 'The network\'s name', 'How devices connect', 'Where the signal goes']
function Tracker({ A, P, done = 0, teach, teachKey, fillKey, pulse: pu, laneO = 1, o = 1 }) {
  const fill = SLOTS.map((_, i) => (i < done ? 1 : 0))
  if (fillKey) fill[done] = A.p(fillKey, 0.6, 0, lin)
  const teaching = teach != null && (!teachKey || A.on(teachKey)) ? teach : undefined
  const pPillO = Math.max(teachKey ? pass(A, teachKey, 2.5) : 0, fillKey ? pass(A, fillKey, 2.5) : 0)
  return <FeatureTracker P={P} n={6} slots={SLOTS} fill={fill} teaching={teaching} noun="decisions" pLayout="dots" pPill="lane" pPillO={pPillO} laneO={laneO} pulse={pu || []} o={o} />
}

// ---------- PowerMeter (exported; np-2-3c placements b5 reuses it) ----------
// PowerMeter({ P, box: [x0, y0, x1, y1], o, title, titleO, limit: { text = 'max allowed', o, hi, at (0..1 of the bar zone's
// height, default 0.75) }, bars: [{ label, v (0..1 of the bar zone), o, warn, hi }], children })
// An opaque meter card: the title top-left (19 / 800 secondary), a dashed limit line across the bar zone with its text at
// the line's left (above it), and level bars standing on the zone's floor with their labels under it (19 / 700). The bar
// zone runs from 44 under the card's top to 34 above its bottom. `warn` = an amber bar (over the limit, a what-if).
export function PowerMeter({ P, box, o = 1, title, titleO = 1, limit = {}, bars = [], children }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = box || (P ? [260, 460, 516, 600] : [600, 300, 880, 440])
  const zt = y0 + 44, zb = y1 - 34
  const zh = zb - zt
  const ly = zb - zh * dflt(limit.at, 0.75)
  const n = Math.max(1, bars.length)
  const pitch = (x1 - x0 - 40) / n
  const bw = Math.min(40, pitch * 0.5)
  const lo = dflt(limit.o)
  return (
    <g opacity={o} data-obj="power meter">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" />
      {title && <Txt x={x0 + 16} y={y0 + 26} s={19} w={800} anchor="start" fill={SEC} o={titleO}>{title}</Txt>}
      <line x1={x0 + 14} y1={zb} x2={x1 - 14} y2={zb} stroke={SEC} strokeWidth="2" />
      {lo > 0.001 && (
        <g opacity={lo}>
          {dflt(limit.hi, 0) > 0.001 && <rect x={x0 + 10} y={ly - 7} width={x1 - x0 - 20} height="14" rx="7" fill={WARN} opacity={0.35 * clamp(limit.hi)} />}
          <line x1={x0 + 14} y1={ly} x2={x1 - 14} y2={ly} stroke={PRI} strokeWidth="2.4" strokeDasharray="8 6" />
          <Lt x={x1 - 16} y={ly - 8} s={19} w={700} anchor="end">{limit.text ?? 'max allowed'}</Lt>
        </g>
      )}
      {bars.map((b, i) => {
        const bo = dflt(b.o)
        if (bo <= 0.001) return null
        const cx = x0 + 20 + pitch * (i + 0.5)
        const h = zh * clamp(dflt(b.v, 0), 0, 1.2)
        return (
          <g key={i} opacity={bo}>
            {dflt(b.hi, 0) > 0.001 && <rect x={cx - bw / 2 - 5} y={zb - h - 5} width={bw + 10} height={h + 5} rx="6" fill={WARN} opacity={0.3 * clamp(b.hi)} />}
            <rect x={cx - bw / 2} y={zb - h} width={bw} height={Math.max(0, h)} rx="4" fill={b.warn ? tint(WARN, 55) : tint(PRI, 30)} stroke={b.warn ? WARN : PRI} strokeWidth="2" />
            {b.label && <Txt x={cx} y={y1 - 10} s={19} w={700}>{b.label}</Txt>}
          </g>
        )
      })}
      {children}
    </g>
  )
}

// ---------- ChannelStrip5 ----------
// The U.S. 5 GHz channels: row A 36–64 (a gap after 48), row B 100–144, row C 149–165 (+ the dashed 169 / 173 / 177 of
// the newer rules). Desktop boxes 52 × 40 at a 58 pitch from x 120 (rows centred on y 250 / 330 / 410 unless `ys`);
// phone 38 × 34 at a 41 pitch from x 26 (rows 250 / 310 / 370; the extra boxes continue row three on both layouts). Numbers sit on a
// small --surface backing so the DFS hatching never runs through them.
const ROWS5 = [[36, 40, 44, 48, 52, 56, 60, 64], [100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144], [149, 153, 157, 161, 165]]
const EXTRA5 = [169, 173, 177]
const DFS5 = new Set([52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144])
const TIERS = {
  w40: [[[36, 40], [44, 48], [52, 56], [60, 64]], [[100, 104], [108, 112], [116, 120], [124, 128], [132, 136], [140, 144]], [[149, 153], [157, 161]]],
  w80: [[[36, 48], [52, 64]], [[100, 112], [116, 128], [132, 144]], [[149, 161]]],
  w160: [[[36, 64]], [[100, 128]], []],
}
// Phone QUAD layout (`ys` with four entries, dfs): bigger 48 × 40 tiles at a 54 pitch from x 24 in four rows, 36–64 /
// 100–120 / 124–144 / 149–165 (row B split in two; boxes keep their logical row r for the DFS hatching), no DFS tags.
export function strip5Geo(P, ys) {
  if (P && ys && ys.length === 4) {
    const pitch = 54, bw = 48, bh = 40, x0 = 24, gap = 14
    const boxes = {}
    const vis = [[ROWS5[0], 0, 0], [ROWS5[1].slice(0, 6), 1, 1], [ROWS5[1].slice(6), 1, 2], [ROWS5[2], 2, 3]]
    vis.forEach(([row, r, v]) => row.forEach((ch, i) => {
      const x = x0 + pitch * i + (v === 0 && i >= 4 ? gap : 0)
      boxes[ch] = { ch, r, v, x, y: ys[v] - bh / 2, w: bw, h: bh, cx: x + bw / 2, cy: ys[v] }
    }))
    const rowEnd = r => { const row = ROWS5[r]; const b = boxes[row[row.length - 1]]; return b.x + b.w }
    return { Y: ys, pitch, bw, bh, boxes, rowEnd, exY: ys[3], fs: 20, quad: true }
  }
  const Y = ys || (P ? [250, 310, 370] : [250, 330, 410])
  const pitch = P ? 41 : 58, bw = P ? 38 : 52, bh = P ? 34 : 40, x0 = P ? 26 : 120, gap = P ? 12 : 20
  const boxes = {}
  ROWS5.forEach((row, r) => row.forEach((ch, i) => {
    const x = x0 + pitch * i + (r === 0 && i >= 4 ? gap : 0)
    boxes[ch] = { ch, r, x, y: Y[r] - bh / 2, w: bw, h: bh, cx: x + bw / 2, cy: Y[r] }
  }))
  const exY = Y[2]
  EXTRA5.forEach((ch, i) => {
    const x = x0 + pitch * (5 + i)
    boxes[ch] = { ch, r: 3, x, y: exY - bh / 2, w: bw, h: bh, cx: x + bw / 2, cy: exY, extra: true }
  })
  const rowEnd = r => { const row = ROWS5[r]; const b = boxes[row[row.length - 1]]; return b.x + b.w }
  return { Y, pitch, bw, bh, boxes, rowEnd, exY, fs: P ? 19 : 20 }
}
// ChannelStrip5({ P, o, ys, rowsO [a, b, c], rowsP [a, b, c] (typing in: boxes appear left to right), boxO { ch: o },
//   boxHi { ch: 0..1 }, boxPop { ch: 0..1 }, dfs { o, hi, hiCh { ch: 0..1 }, tagO, rows [a, b] (per-row hatching) }, tier ('w40' | 'w80' | 'w160' | null), tierP,
//   tierO, extra160 { o, p }, okRows { a, c }, okAt { a | c: [x, y] }, planDim, children })
export function ChannelStrip5({ P, o = 1, ys, rowsO = [1, 1, 1], rowsP = [1, 1, 1], boxO = {}, boxHi = {}, boxPop = {}, dfs, tier, tierP = 1, tierO = 1, extra160, okRows = {}, okAt = {}, planDim = 0, children }) {
  if (o <= 0.001) return null
  const G = strip5Geo(P, ys)
  const dO = dfs ? dflt(dfs.o) : 0
  const els = []
  ROWS5.forEach((row, r) => {
    const ro = dflt(rowsO[r])
    if (ro <= 0.001) return
    row.forEach((ch, i) => {
      const b = G.boxes[ch]
      const bp = clamp(dflt(rowsP[r]) * row.length - i)
      const bo = ro * bp * dflt(boxO[ch]) * (planDim > 0.001 && DFS5.has(ch) ? mix(1, 0.3, clamp(planDim)) : 1)
      if (bo <= 0.001) return
      const hi = clamp(dflt(boxHi[ch], 0)), pp = clamp(dflt(boxPop[ch], 0))
      const sc = 1 + 0.08 * pp
      const isD = DFS5.has(ch) && dO * dflt(dfs?.rows?.[r]) > 0.001
      const nw = boldW(String(ch), G.fs) + 6
      els.push(
        <g key={ch} opacity={bo} transform={`translate(${b.cx} ${b.cy}) scale(${sc}) translate(${-b.cx} ${-b.cy})`} data-obj="channel box">
          {hi > 0.001 && <rect x={b.x - 5} y={b.y - 5} width={b.w + 10} height={b.h + 10} rx="9" fill={WARN} opacity={0.35 * hi} />}
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="6" fill={SURF} stroke={PRI} strokeWidth="2" />
          {isD && <path d={hatchD(b.x + 2, b.y + 2, b.w - 4, b.h - 4, P ? 7 : 8)} stroke={PRI} strokeWidth="1.6" opacity={0.5 * dO * dflt(dfs.rows?.[r]) * (1 + 0.8 * clamp(dflt(dfs.hi, 0) + dflt(dfs.hiCh?.[ch], 0)))} />}
          {isD && <rect x={b.cx - nw / 2} y={b.cy - G.fs * 0.62} width={nw} height={G.fs * 1.12} rx="4" fill={SURF} />}
          <Txt x={b.cx} y={b.cy + G.fs * 0.36} s={G.fs} w={800}>{String(ch)}</Txt>
        </g>,
      )
    })
    // the DFS tag: desktop at the row's right end; phone on the line under the row, end-anchored at the row's end
    if (dO > 0.001 && (r === 0 || r === 1) && !G.quad) {
      const to = dO * dflt(dfs.tagO) * dflt(dfs.rows?.[r])
      if (to > 0.001) els.push(P
        ? <Lt key={`dt${r}`} x={G.rowEnd(r)} y={G.Y[r] + 30} s={19} w={800} anchor="end" o={to * ro}>DFS</Lt>
        : <Lt key={`dt${r}`} x={G.rowEnd(r) + 14} y={G.Y[r] + 7} s={19} w={800} anchor="start" o={to * ro}>DFS</Lt>)
    }
  })
  // ✓ "no radar checks" marks: one per free group, in the gap above it
  for (const [k, chs] of [['a', [36, 48]], ['c', [149, 165]]]) {
    const ko = dflt(okRows[k], 0)
    if (ko <= 0.001) continue
    const b0 = G.boxes[chs[0]], b1 = G.boxes[chs[1]]
    const [ox, oy] = okAt[k] || [(b0.x + b1.x + b1.w) / 2, b0.y - (P ? 13 : 16)]
    els.push(<OkDisc key={`ok${k}`} x={ox} y={oy} o={ko} s={P ? 0.85 : 1} />)
  }
  // ONE bonding tier at a time, drawn in the gap above each row
  if (tier && TIERS[tier] && tierO > 0.001) {
    const groups = TIERS[tier].flatMap((gs, r) => gs.map(g => ({ g, r })))
    groups.forEach(({ g }, i) => {
      const k = clamp(tierP * groups.length - i)
      if (k <= 0.001) return
      const a = G.boxes[g[0]], b = G.boxes[g[1]]
      const yy = a.y - (P ? 12 : 10)
      const xa = a.x + 2, xb = mix(xa, b.x + b.w - 2, k)
      els.push(<path key={`t${i}`} d={`M ${xa} ${yy + 6} L ${xa} ${yy} L ${xb} ${yy}${k >= 0.999 ? ` L ${xb} ${yy + 6}` : ''}`} fill="none" stroke={PRI} strokeWidth="2.6" opacity={tierO} strokeLinejoin="round" />)
    })
  }
  // the newer rules: 169 / 173 / 177 dashed, and the dashed third 160 bracket over 149–177
  if (extra160 && dflt(extra160.o) > 0.001) {
    const eo = dflt(extra160.o)
    const ep = clamp(dflt(extra160.p))
    EXTRA5.forEach((ch, i) => {
      const b = G.boxes[ch]
      const k = clamp(ep * 3 - i)
      if (k <= 0.001) return
      els.push(
        <g key={`x${ch}`} opacity={eo * k}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="6" fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="5 4" />
          <Txt x={b.cx} y={b.cy + G.fs * 0.36} s={G.fs} w={800} fill={SEC}>{String(ch)}</Txt>
        </g>,
      )
    })
    const last = G.boxes[177]
    els.push(<Lt key="xt" x={last.x + last.w + 12} y={last.cy + 7} s={19} w={600} anchor="start" fill={SEC} o={eo * clamp(ep * 2 - 1)}>newer rules</Lt>)
    const k = clamp(ep * 1.5 - 0.5)
    if (k > 0.001) {
      const a = G.boxes[149], yy = a.y - (P ? 12 : 10)
      els.push(<path key="xb" d={`M ${a.x + 2} ${yy + 6} L ${a.x + 2} ${yy} L ${mix(a.x + 2, last.x + last.w - 2, k)} ${yy}${k >= 0.999 ? ` L ${last.x + last.w - 2} ${yy + 6}` : ''}`} fill="none" stroke={PRI} strokeWidth="2.6" strokeDasharray="7 5" opacity={eo} />)
    }
  }
  return <g opacity={o} data-obj="channel strip">{els}{children}</g>
}

// ====================================================================================================================
// 10 · width — Channel width (chan-width)
// ====================================================================================================================
const W80 = [42, 58, 106, 122, 138, 155]
const W20 = [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 132, 136, 140, 149, 153, 157, 161]
function ChanWidth({ A, P }) {
  const b = A.b, t = A.t
  const clipId = `cw${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const els = []
  // ---- b0: eight 20 MHz boxes merging
  const bx = i => (P ? 24 + 61.5 * i : 160 + 80 * i)
  const bW = P ? 61.5 : 80
  const by0 = P ? 140 : 150, bh = P ? 44 : 50
  const rowO = b === 0 ? 1 : b === 1 ? fo(A, 'costs1', 0.4) : 0
  if (rowO > 0.001) {
    const m1 = b === 0 ? A.p('bond0', 0.6, 0, easeInOut) : 1
    const m2 = b === 0 ? A.p('eighty0', 0.6, 0, easeInOut) : 1
    const m3 = b === 0 ? A.p('sixty0', 0.6, 0, easeInOut) : 1
    const merged = i => (i <= 1 ? Math.max(m1, m3) : i <= 5 ? Math.max(m2, m3) : m3)
    // on «twenty#2» the 160 box shrinks to half the safe width (centred) so the 320 bar can be exactly twice as long
    const shr = b === 0 ? A.p('w320', 0.8, 0, easeInOut) : 1
    const SAFE = P ? [24, 516] : [40, 920]
    const midX = (SAFE[0] + SAFE[1]) / 2, half = (SAFE[1] - SAFE[0]) / 4
    const g = []
    // single boxes (fade as they merge; gone once the 160 box shrinks)
    for (let i = 0; i < 8; i++) {
      const wv = pk(A, 'wide0', 0.6, 0.12 * i) + (i === 0 ? pk(A, 'basic0', 0.9) : 0)
      const so = 1 - merged(i)
      g.push(
        <g key={`b${i}`} opacity={1 - shr}>
          {glowR(bx(i) + 3, by0, bW - 6, bh, wv, 6)}
          <rect x={bx(i) + 3} y={by0} width={bW - 6} height={bh} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.2" opacity={0.25 + 0.75 * so} />
        </g>,
      )
    }
    const groupBox = (i0, i1, k, label, lo, key, sk = 0) => {
      if (k <= 0.001) return null
      const xa = mix(bx(i0) + 3, midX - half, sk), xb = mix(bx(i1 + 1) - 3, midX + half, sk)
      const cx = (xa + xb) / 2
      // the box grows from the group's first box to the whole group
      const xe = mix(mix(bx(i0) + bW - 3, xb, k), xb, sk)
      return (
        <g key={key}>
          <rect x={xa} y={by0} width={xe - xa} height={bh} rx="8" fill={tint(PRI, 10)} stroke={PRI} strokeWidth="2.8" />
          {lo > 0.001 && <Txt x={cx} y={by0 + bh / 2 + 7} s={P ? 19 : 20} w={800} o={lo}>{label}</Txt>}
        </g>
      )
    }
    g.push(groupBox(0, 1, m1 * (1 - m3), '40 MHz', fi(A, 'forty0', 0.3) * (1 - m3), 'g40'))
    g.push(groupBox(2, 5, m2 * (1 - m3), '80 MHz', fi(A, 'eighty0', 0.3, 0.3) * (1 - m3), 'g80'))
    g.push(groupBox(0, 7, m3, '160 MHz', fi(A, 'sixty0', 0.3, 0.4), 'g160', shr))
    els.push(<g key="row" opacity={rowO}>{g}</g>)
    // labels above the row
    const tagY = by0 - 12
    const t20 = (b === 0 ? fi(A, 'basic0', 0.3) * fo(A, 'bond0', 0.3) : 0)
    if (t20 > 0.001) els.push(<Lt key="t20" x={P ? 26 : bx(0) + bW / 2} y={tagY} s={19} w={800} anchor={P ? 'start' : 'middle'} o={t20 * rowO}>20 MHz</Lt>)
    const n11 = b === 0 ? fi(A, 'forty0', 0.3) * fo(A, 'sixty0', 0.3) : 0
    if (n11 > 0.001) els.push(<Lt key="n11" x={bx(1)} y={tagY} s={19} w={700} o={n11 * rowO}>802.11n</Lt>)
    const acT = '802.11ac / ax'
    if (b === 0 && A.on('ax0')) els.push(<Lt key="ac" x={bx(4)} y={tagY} s={19} w={700} o={rowO}>{typ(acT, tp(A, 'ax0', acT))}</Lt>)
    // "merged lanes" (the road analogy's callback), 2.5 s
    const ml = b === 0 ? pass(A, 'bond0', 2.5) : 0
    if (ml > 0.001) els.push(<TagPill key="ml" x={P ? 100 : bx(1)} y={by0 + bh + 26} text="merged lanes" anchor="middle" o={ml} />)
    // the 320 MHz row (6 GHz, Wi-Fi 7): grows out of the (shrinking) 160 box to the full safe width, exactly twice its length
    const r320 = b === 0 ? fi(A, 'w320', 0.4) : b === 1 ? rowO : 0
    if (r320 > 0.001) {
      const y = by0 + bh + (P ? 20 : 24), h = P ? 40 : 44
      const grow = b === 0 ? A.p('w320', 0.8, 0, easeInOut) : 1
      const xa = mix(midX - half, SAFE[0], grow), xe = mix(midX + half, SAFE[1], grow)
      const lbl = '320 MHz · 6 GHz · Wi-Fi 7'
      els.push(
        <g key="r320" opacity={r320}>
          <rect x={xa} y={y} width={xe - xa} height={h} rx="8" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="9 6" />
          <Txt x={midX - boldW(lbl) / 2} y={y + h / 2 + 7} s={19} w={800} anchor="start">{typ(lbl, tp(A, 'w320', lbl, 0.5))}</Txt>
        </g>,
      )
    }
    // the speed meter (doubles its needle once)
    const mO = b === 0 ? fi(A, 'doubles0', 0.3) : b === 1 ? rowO : 0
    if (mO > 0.001) {
      const [cx, cy, R] = P ? [270, 340, 62] : [480, 376, 70]
      const v = mix(0.3, 0.62, b === 0 ? A.p('doubles0', 0.6, 0.2, easeInOut) : 1)
      const ang = Math.PI * (1 + v)
      els.push(
        <g key="meter" opacity={mO} data-obj="speed meter">
          <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} fill="none" stroke={SEC} strokeWidth="6" strokeLinecap="round" />
          <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R * Math.cos(ang)} ${cy + R * Math.sin(ang)}`} fill="none" stroke={PRI} strokeWidth="6" strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={cx + (R - 12) * Math.cos(ang)} y2={cy + (R - 12) * Math.sin(ang)} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="6" fill={PRI} />
          <Lt x={cx} y={cy + 30} s={19} w={800}>top speed ×2</Lt>
        </g>,
      )
    }
  }
  // ---- the cost column (b1 «costs» → b4 «plays»)
  const colO = b === 1 ? fi(A, 'costs1', 0.4) : b === 2 || b === 3 ? 1 : b === 4 ? fo(A, 'plays4', 0.4) : 0
  if (colO > 0.001) {
    const ys = P ? [96, 122, 148] : [100, 126, 152]
    const texts = ['fewer channels', 'more noise', '2.4: no room']
    const keys = ['fewer1', 'noise2', 'third2']
    ys.forEach((y, i) => {
      const k = keys[i]
      const shown = A.on(k) ? typ(texts[i], tp(A, k, texts[i])) : ''
      els.push(<Lt key={`c${i}`} x={40} y={y} s={19} w={800} anchor="start" o={colO}>{`${i + 1} · ${shown}`}</Lt>)
    })
  }
  // ---- b1–b3: the ChannelStrip5
  const stripO = b === 1 ? fi(A, 'twentyfive1', 0.3) : b === 2 ? mix(1, 0.3, A.p('noise2', 0.5)) * fo(A, 'third2', 0.4) : 0
  if (stripO > 0.001) {
    const rowsP = b === 1 ? [0, 1, 2].map(r => A.p('twentyfive1', 0.6, 0.3 * r, lin)) : [1, 1, 1]
    let tier = null, tierP = 1, tierO = 1
    if (b >= 2) tier = 'w160'
    else if (A.on('sixty1')) { tier = 'w160'; tierP = A.p('sixty1', 0.5, 0, lin) }
    else if (A.on('six1')) { tier = 'w80'; tierP = A.p('six1', 0.5, 0, lin) }
    else if (A.on('twelve1')) { tier = 'w40'; tierP = A.p('twelve1', 0.7, 0, lin) }
    // the previous tier fades as the next draws: draw the outgoing one too
    let prevTier = null, prevO = 0
    if (b === 1 && A.on('six1') && !A.on('sixty1')) { prevTier = 'w40'; prevO = fo(A, 'six1', 0.35) }
    if (b === 1 && A.on('sixty1')) { prevTier = 'w80'; prevO = fo(A, 'sixty1', 0.35) }
    const ex = b === 1 ? { o: fi(A, 'sixty1', 0.3, 0.6), p: A.p('sixty1', 0.8, 0.6, lin) } : { o: 1, p: 1 }
    els.push(
      <g key="strip" opacity={stripO}>
        {prevO > 0.001 && <ChannelStrip5 P={P} rowsO={[0, 0, 0]} tier={prevTier} tierO={prevO} />}
        <ChannelStrip5 P={P} rowsP={rowsP} tier={tier} tierP={tierP} tierO={tierO} extra160={A.on('sixty1') || b >= 2 ? ex : undefined} />
      </g>,
    )
    // the count chip
    const cnt = seqT(A, [['twentyfive1', '25 × 20 MHz'], ['twelve1', '12 × 40'], ['six1', '6 × 80'], ['sixty1', '2–3 × 160']])
    // «counts»: the numbers step back (not for the exam); «fewer#2»: the one rule to keep
    if (b === 1 && cnt.i >= 0) els.push(<TagPill key="cnt" x={P ? 500 : 900} y={P ? 424 : 214} text={cnt.text} p={cnt.p} anchor="end" o={stripO * mix(1, 0.35, A.p('counts1', 0.5))} />)
    const wf = b === 1 ? fi(A, 'wider1b', 0.3) : b === 2 ? fo(A, 'noise2', 0.4) : 0
    if (wf > 0.001) {
      const wt = b === 1 && !A.on('fewer1b') ? 'wider' : 'wider = fewer'
      els.push(<TagPill key="wf" x={P ? 500 : 900} y={P ? 472 : 262} text={wt} w={Math.round(boldW('wider = fewer')) + 24} anchor="end" o={wf} />)
    }
    // two APs sitting on one 160 bracket, "sharing"
    const sh = b === 1 ? fi(A, 'sharing1', 0.25) : b === 2 ? stripO : 0
    if (sh > 0.001) {
      const yy = P ? 206 : 196
      const xs = P ? [110, 250] : [250, 420]
      els.push(
        <g key="share" opacity={sh}>
          <MiniAp x={xs[0]} y={yy} s={P ? 0.42 : 0.5} hi={pk(A, 'sharing1', 0.6)} />
          <MiniAp x={xs[1]} y={yy} s={P ? 0.42 : 0.5} hi={pk(A, 'sharing1', 0.6)} />
          <TagPill x={P ? 300 : 480} y={yy} text="sharing" anchor="start" warn={1} />
        </g>,
      )
    }
  }
  // ---- b2: the noise card (wider channel → more noise, stronger signal, less range)
  const nO = b === 2 ? fi(A, 'spectrum2', 0.35) * fo(A, 'third2', 0.4) : 0
  if (nO > 0.001) {
    const bxx = P ? [24, 236, 516, 456] : [500, 236, 900, 440]
    const grow = A.p('spectrum2', 0.7, 0.1, easeInOut)
    const bxR = bxx[2] - 20, bwMax = P ? 380 : 280
    const bw = mix(110, bwMax, grow)
    const bY = bxx[1] + 42
    const sig = A.p('stronger2', 0.8, 0, easeInOut)
    const rng = A.p('drops2', 0.6, 0, easeInOut)
    const fuzz = []
    const fx0 = bxR - bw, n = Math.floor(bw / 8)
    for (let i = 0; i <= n; i++) fuzz.push(`${i ? 'L' : 'M'} ${(fx0 + i * (bw / n)).toFixed(1)} ${(bY + 52 + (i % 2 ? -5 : 4) + 2 * Math.sin(t * 9 + i)).toFixed(1)}`)
    const sx = P ? 140 : 640, sb = bxx[3] - 16, lineY = bxx[3] - 80
    const sH = mix(26, 84, sig)
    const rcx = bxx[2] - 64, rcy = bxx[3] - 52
    els.push(
      <g key="noise" opacity={nO}>
        <Card box={bxx} />
        <Lt x={bxx[0] + 18} y={bxx[1] + 28} s={19} w={800} anchor="start" fill={SEC}>wider channel</Lt>
        <rect x={bxR - bw} y={bY} width={bw} height="40" rx="8" fill={tint(PRI, 10)} stroke={PRI} strokeWidth="2.6" />
        <path d={fuzz.join(' ')} fill="none" stroke={WARN} strokeWidth="2.2" strokeLinejoin="round" />
        <Lt x={bxx[0] + 18} y={bY + 58} s={19} w={700} anchor="start">noise</Lt>
        {fi(A, 'stronger2', 0.3) > 0.001 && (
          <g opacity={fi(A, 'stronger2', 0.3)}>
            <rect x={sx - 10} y={sb - sH} width="20" height={sH} rx="4" fill={tint(PRI, 30)} stroke={PRI} strokeWidth="2" />
            <line x1={sx - 22} y1={lineY} x2={sx + 26} y2={lineY} stroke={PRI} strokeWidth="2.2" strokeDasharray="6 4" />
            <Lt x={sx + 32} y={lineY + 7} s={19} w={700} anchor="start">fastest speed</Lt>
          </g>
        )}
        {fi(A, 'drops2', 0.3) > 0.001 && (
          <g opacity={fi(A, 'drops2', 0.3)}>
            <circle cx={rcx} cy={rcy} r={mix(30, 14, rng)} fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="6 5" />
            <circle cx={rcx} cy={rcy} r="4" fill={PRI} />
            <Lt x={rcx - 40} y={rcy + 34} s={19} w={700} anchor="end">range</Lt>
          </g>
        )}
      </g>,
    )
  }
  // ---- b2 «Third»: the 2.4 GHz spectrum with 1 / 6 / 11 and a bonded 40 MHz channel
  const spO = b === 2 ? fi(A, 'third2', 0.4, 0.3) : b === 3 ? fo(A, 'jump3', 0.4) : 0
  if (spO > 0.001) {
    const bo = b === 2 ? fi(A, 'forty2', 0.3) * fo(A, 'twenty2', 0.4) : 0
    const ovO = b === 2 ? fi(A, 'overlaps2', 0.4) * fo(A, 'twenty2', 0.4) : 0
    els.push(
      <Spectrum key="spec" P={P} o={spO} y={330} h={P ? 110 : 150} ticks={{}}
        arches={[{ id: 'a1', ch: 1, p: A.p('third2', 0.6, 0.4) }, { id: 'a6', ch: 6, p: A.p('third2', 0.6, 0.55) }, { id: 'a11', ch: 11, p: A.p('third2', 0.6, 0.7) }]}
        bonded={[{ id: 'b40', chs: [1, 5], o: bo, p: A.p('forty2', 0.6), warn: 1, dashed: true }]}
        overlaps={[{ a: 'b40', b: 'a1', o: ovO }, { a: 'b40', b: 'a6', o: ovO }]} />,
    )
    const keep = b === 2 ? fi(A, 'twenty2', 0.25) : b === 3 ? spO : 0
    if (keep > 0.001) els.push(<TagPill key="keep" x={P ? 270 : 480} y={P ? 420 : 430} text="2.4 GHz: keep 20 MHz" anchor="middle" o={keep} />)
  }
  // ---- b3: row A returns and re-lays as four wide boxes over a continuous run of 5 MHz step numbers (34 … 50); each
  // box is CENTRED on its channel number and spans two steps either side (36 = 34–38), so the gaps sit over 38 / 42 / 46
  if (b === 3) {
    const rO = fi(A, 'jump3', 0.4, 0.3) * fo(A, '#4', 0.4)
    const lay = A.p('jump3', 0.9, 0.9, easeInOut)
    const G = strip5Geo(P)
    const S = P ? 29 : 36, X0 = P ? 38 : 192
    const nx = n => X0 + (n - 34) * S
    const wW = 4 * S - (P ? 10 : 12)
    const wx = j => nx(36 + 4 * j) - wW / 2
    const wy = P ? 230 : 210, wh = P ? 50 : 56
    const used = [36, 40, 44, 48]
    const stepY = wy + wh + (P ? 30 : 32)
    const g = []
    ROWS5[0].forEach(ch => {
      const sb = G.boxes[ch]
      const j = used.indexOf(ch)
      if (j < 0) {
        const o2 = 1 - lay
        if (o2 > 0.001) g.push(<g key={ch} opacity={o2}><rect x={sb.x} y={sb.y} width={sb.w} height={sb.h} rx="6" fill={SURF} stroke={PRI} strokeWidth="2" /><Txt x={sb.cx} y={sb.cy + 7} s={G.fs} w={800}>{String(ch)}</Txt></g>)
        return
      }
      const x = mix(sb.x, wx(j), lay), y = mix(sb.y, wy, lay), w = mix(sb.w, wW, lay), h = mix(sb.h, wh, lay)
      const pp = (j === 0 ? pk(A, 'thirtysix3', 0.5) : pk(A, 'fortyeight3', 0.5, 0.2 * (j - 1)))
      const sc = 1 + 0.08 * pp
      const cx = x + w / 2, cy = y + h / 2
      g.push(
        <g key={ch} transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>
          {glowR(x, y, w, h, pp, 8)}
          <rect x={x} y={y} width={w} height={h} rx="8" fill={SURF} stroke={PRI} strokeWidth="2.4" />
          <Txt x={cx} y={cy + 7} s={P ? 19 : 20} w={800}>{String(ch)}</Txt>
        </g>,
      )
    })
    // the gaps between the boxes pulse
    const gp = pk(A, 'spaced3', 1)
    if (gp > 0.001) for (let j = 0; j < 3; j++) g.push(<rect key={`gp${j}`} x={wx(j) + wW + 1} y={wy + 4} width={wx(j + 1) - wx(j) - wW - 2} height={wh - 8} rx="3" fill={WARN} opacity={0.45 * gp} />)
    // the step numbers: one continuous run, typed left to right; the channel numbers in bold
    const sO = fi(A, 'steps3', 0.3)
    for (let n = 34; n <= 50; n++) {
      const kk = clamp(A.p('steps3', 1.2, 0, lin) * 17 - (n - 34))
      if (kk <= 0.001) continue
      const u = used.includes(n)
      const glw = u ? fi(A, 'fourth3', 0.3) : 0
      g.push(
        <g key={`s${n}`} opacity={sO * kk}>
          {glw > 0.001 && <rect x={nx(n) - 15} y={stepY - 19} width="30" height="26" rx="6" fill={WARN} opacity={0.3 * glw} />}
          <Txt x={nx(n)} y={stepY} s={19} w={u ? 800 : 600} fill={u ? PRI : SEC}>{String(n)}</Txt>
        </g>,
      )
    }
    // the bracket under box 36: it spans 34 → 38, "20 MHz = 4 steps"
    const cO = fi(A, 'covers3', 0.3)
    if (cO > 0.001) {
      const yy = stepY + 12
      const xa = nx(34), xb = nx(38)
      g.push(
        <g key="cov" opacity={cO}>
          <path d={`M ${xa} ${yy - 6} L ${xa} ${yy} L ${xb} ${yy} L ${xb} ${yy - 6}`} fill="none" stroke={PRI} strokeWidth="2.4" />
          <Lt x={P ? 40 : nx(36)} y={yy + 26} s={19} w={800} anchor={P ? 'start' : 'middle'}>20 MHz = 4 steps</Lt>
        </g>,
      )
    }
    // ✓ "no overlap"
    const ovO = fi(A, 'overlap3', 0.3)
    if (ovO > 0.001) g.push(<g key="ok" opacity={ovO}><OkDisc x={P ? 200 : 396} y={stepY + 76} /><Lt x={P ? 220 : 416} y={stepY + 83} s={19} w={800} anchor="start">no overlap</Lt></g>)
    els.push(<g key="wide4" opacity={rO}>{g}</g>)
  }
  // ---- b4–b5: two sites
  if (b >= 4) {
    const sO = b === 4 ? fi(A, 'plays4', 0.4, 0.3) : 1
    const L = P ? { off: [24, 108, 516, 330], hos: [24, 348, 516, 640] } : { off: [60, 140, 420, 490], hos: [480, 140, 900, 490] }
    const offO = fi(A, 'office4', 0.3) * (b === 5 ? 1 : 1)
    const hosO = fi(A, 'hospital4', 0.3)
    const fl = b === 5 ? pk(A, 'floor5', 1.2) : 0
    const g = []
    g.push(<Hull key="o1" rect={L.off} o={sO} />)
    g.push(<Hull key="o2" rect={L.hos} o={sO} glow={fl} />)
    g.push(<Lt key="ol" x={L.off[0] + 16} y={L.off[1] + 26} s={19} w={800} anchor="start" o={offO}>small office</Lt>)
    g.push(<Lt key="hl" x={L.hos[0] + 16} y={L.hos[1] + 26} s={19} w={800} anchor="start" o={hosO}>hospital floor</Lt>)
    // the office: one AP on 80 MHz, no neighbors, free speed
    const apX = P ? 150 : 240, apY = P ? 196 : 280
    if (offO > 0.001) {
      g.push(<ApCell key="ap" P={P} x={apX} y={apY} t={t} reduced={A.reduced} arcs={1} o={offO} ch={{ text: '80 MHz', o: fi(A, 'eighty4', 0.3) }} />)
      // one 80 bracket over four small 20 MHz boxes
      const e8 = fi(A, 'eighty4', 0.3, 0.3)
      if (e8 > 0.001) {
        const [mx, my, mw] = P ? [268, 186, 52] : [160, 400, 40]
        const boxes = [0, 1, 2, 3].map(i => <rect key={i} x={mx + i * (mw + 4)} y={my} width={mw} height="24" rx="4" fill={SURF} stroke={PRI} strokeWidth="1.8" />)
        const xe = mx + 4 * (mw + 4) - 4
        g.push(<g key="m80" opacity={e8}>{boxes}<path d={`M ${mx} ${my - 4} L ${mx} ${my - 10} L ${xe} ${my - 10} L ${xe} ${my - 4}`} fill="none" stroke={PRI} strokeWidth="2.4" /><Lt x={(mx + xe) / 2} y={my - 16} s={19} w={800}>80</Lt></g>)
      }
      const nn = fi(A, 'share4', 0.3)
      if (nn > 0.001) g.push(<TagPill key="nn" x={P ? 500 : 404} y={L.off[1] + 20} text="no neighbors" anchor="end" o={nn} />)
      const fr = fi(A, 'free4', 0.3)
      if (fr > 0.001) g.push(<g key="fr" opacity={fr}><OkDisc x={P ? 290 : 160} y={P ? 268 : 460} /><Lt x={P ? 310 : 180} y={P ? 275 : 467} s={19} w={800} anchor="start">free speed</Lt></g>)
    }
    // the hospital: 20 AP dots in a 5 × 4 grid
    if (hosO > 0.001) {
      const dx = i => (P ? 70 + 100 * (i % 5) : 540 + 80 * (i % 5))
      const dy = i => (P ? 414 + 50 * Math.floor(i / 5) : 194 + 56 * Math.floor(i / 5))
      const r = P ? 20 : 22
      const df = b === 4 ? pk(A, 'diff4', 0.8) : 0
      // the labels: none → six 80 MHz numbers → twenty 20 MHz numbers
      const lab80 = i => W80[i % 6]
      // «Drop»: the sharing picture (fills, rings, pill) clears first, then the numbers flip
      const relab = b === 5 ? A.p('drop5', 0.9, 0.35, lin) : 0
      const clear = b === 5 ? fo(A, 'drop5', 0.3) : 0
      const share = b === 5 ? fi(A, 'share5', 0.3) * clear : 0
      const same = b === 5 ? fi(A, 'repeat5', 0.4, 1) * clear : 0
      const hot = new Set([0, 6, 12, 18, 2, 8, 14])
      for (let i = 0; i < 20; i++) {
        const x = dx(i), y = dy(i)
        const isHot = hot.has(i)
        const ring = b === 5 ? pk(A, 'neighbors5', 0.35, 0.05 * i) : 0
        const amber = isHot ? same : 0
        const num = b === 5 && A.on('repeat5') ? (relab > clamp(i / 20) ? W20[i] : lab80(i)) : null
        const numO = b === 5 ? fi(A, 'repeat5', 0.3, 0.04 * i) : 0
        g.push(
          <g key={`d${i}`} opacity={hosO * clamp(A.p('hospital4', 0.25, 0.03 * i) * 1.2)}>
            {(df + ring) > 0.001 && <circle cx={x} cy={y} r={r + 7} fill={WARN} opacity={0.3 * clamp(df + ring)} />}
            {amber > 0.001 && <circle cx={x} cy={y} r={r + 5} fill={WARN} opacity={0.32 * amber} />}
            <circle cx={x} cy={y} r={r} fill={amber > 0.5 ? tint(WARN, 22) : SURF} stroke={amber > 0.5 ? WARN : PRI} strokeWidth="2.2" />
            {num != null && numO > 0.001 && <Txt x={x} y={y + 7} s={19} w={800} o={numO}>{String(num)}</Txt>}
          </g>,
        )
      }
      // coverage rings on the same-number diagonals (clipped to the hospital outline by keeping r inside it)
      if (share > 0.001) {
        const R = P ? 60 : 64
        g.push(<clipPath key="clip" id={clipId}><rect x={L.hos[0]} y={L.hos[1]} width={L.hos[2] - L.hos[0]} height={L.hos[3] - L.hos[1]} rx="16" /></clipPath>)
        g.push(<g key="rings" opacity={share} clipPath={`url(#${clipId})`}>{[...hot].map(i => <circle key={i} cx={dx(i)} cy={dy(i)} r={R} fill="none" stroke={WARN} strokeWidth="1.8" strokeDasharray="6 5" opacity={P ? 0.25 : 0.4} />)}</g>)
        g.push(<TagPill key="shr" x={P ? 500 : 884} y={L.hos[1] + 20} text="sharing" anchor="end" warn={1} o={share} />)
      }
      // the count chip on the hospital's title line
      const cc = b === 5 ? fi(A, 'many5', 0.3) : 0
      if (cc > 0.001) els.push(<TagPill key="cc" x={P ? 500 : 700} y={P ? L.hos[1] + 20 : 414} text="25 at 20 MHz · 12 at 40" p={tp(A, 'many5', '25 at 20 MHz · 12 at 40')} anchor={P ? 'end' : 'middle'} o={cc * sO * (P ? fi(A, 'many5', 0.3, 0.3) : 1)} />)
      // floor total grows, per AP shrinks
      const tO = b === 5 ? fi(A, 'total5', 0.3) : 0
      if (tO > 0.001) {
        const gT = A.p('total5', 0.8, 0, easeInOut), gL = A.p('lower5', 0.8, 0, easeInOut)
        const lO = fi(A, 'lower5', 0.3)
        if (!P) {
          g.push(<g key="bars" data-obj="bars">
            <g opacity={tO}><Lt x={600} y={454} s={19} w={700} anchor="end">floor total</Lt><rect x={612} y={441} width={mix(90, 260, gT)} height="14" rx="5" fill={tint(PRI, 30)} stroke={PRI} strokeWidth="2" /></g>
            {lO > 0.001 && <g opacity={lO}><Lt x={600} y={477} s={19} w={700} anchor="end">per AP</Lt><rect x={612} y={464} width={mix(200, 110, gL)} height="14" rx="5" fill={tint(PRI, 18)} stroke={PRI} strokeWidth="2" /></g>}
          </g>)
        } else {
          g.push(<g key="bars" data-obj="bars">
            <g opacity={tO}><Lt x={40} y={622} s={19} w={700} anchor="start">total</Lt><rect x={96} y={607} width={mix(50, 150, gT)} height="18" rx="5" fill={tint(PRI, 30)} stroke={PRI} strokeWidth="2" /></g>
            {lO > 0.001 && <g opacity={lO}><Lt x={290} y={622} s={19} w={700} anchor="start">per AP</Lt><rect x={362} y={607} width={mix(130, 70, gL)} height="18" rx="5" fill={tint(PRI, 18)} stroke={PRI} strokeWidth="2" /></g>}
          </g>)
        }
      }
    }
    els.push(<g key="sites" opacity={sO}>{g}</g>)
    // the exam tag
    if (b === 5) {
      const et = growT(A, [['exam5', 'busy floor slow on wide channels'], ['narrower5', 'busy floor slow on wide channels → narrower']])
      if (et.i >= 0) els.push(<TagPill key="ex" x={P ? 270 : 480} y={P ? 82 : 112} text={et.text} p={et.p} anchor="middle" />)
    }
  }
  els.push(<Tracker key="tr" A={A} P={P} done={1} teach={1} fillKey={b === 5 ? 'decision5' : undefined} />)
  return <g>{els}</g>
}

// ====================================================================================================================
// 11 · regulatory — Each country's rules (reg-domain)
// ====================================================================================================================
// the domain card's three glyphs
function ChanGlyph({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return <g opacity={o} stroke={PRI} strokeWidth="2.4" strokeLinecap="round"><line x1={x} y1={y} x2={x + 40} y2={y} />{[6, 20, 34].map(d => <line key={d} x1={x + d} y1={y - 7} x2={x + d} y2={y + 5} />)}</g>
}
function PowerGlyph({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x + 8} y={y - 14} width="12" height="18" rx="2" fill={tint(PRI, 30)} stroke={PRI} strokeWidth="2" />
      <rect x={x + 24} y={y - 8} width="12" height="12" rx="2" fill={tint(PRI, 30)} stroke={PRI} strokeWidth="2" />
      <line x1={x} y1={y - 20} x2={x + 44} y2={y - 20} stroke={PRI} strokeWidth="2.2" strokeDasharray="5 4" />
      <line x1={x} y1={y + 4} x2={x + 44} y2={y + 4} stroke={SEC} strokeWidth="2" />
    </g>
  )
}
function RegDomain({ A, P }) {
  const b = A.b, t = A.t
  const els = []
  const axY = P ? [196, 300] : [190, 300]
  const lbY = P ? [168, 272] : [154, 264]
  const LX = P ? 40 : 60
  // ---- the three axes (b0–b1)
  const axO = b <= 1 ? 1 : b === 2 ? fo(A, 'differs2', 0.4) : 0
  if (axO > 0.001) {
    const tickO = b === 0 ? mix(0.3, 1, A.p('country0', 0.5)) : 1
    const dim = b === 1 ? mix(1, 0.5, A.p('memorize1', 0.5)) : 1
    const e12 = b === 1 ? fi(A, 'thirteen1', 0.4) : b > 1 ? 1 : 0
    const marks = [
      { k: 'us1', kind: 'x' }, // U.S.: not for normal Wi-Fi
      { k: 'eu1', kind: 'ok' }, // Europe
    ]
    for (let r = 0; r < 2; r++) {
      const mO = b === 1 ? fi(A, marks[r].k, 0.3) : b > 1 ? 1 : 0
      els.push(
        <g key={`ax${r}`} opacity={axO * dim}>
          <Spectrum P={P} y={axY[r]} h={40} ticks={{ o: tickO, to: 11, extra: [12, 13], extraO: { 12: e12, 13: e12 }, mark: { 12: { kind: marks[r].kind, o: mO }, 13: { kind: marks[r].kind, o: mO } } }} />
        </g>,
      )
    }
    // labels
    const usT = growT(A, [['country0', 'U.S.'], ['fcc0', 'U.S. · FCC']])
    const euT = growT(A, [['country0', 'Europe'], ['etsi0', 'Europe · ETSI']])
    const lab = (key, x, y, text, p, o = 1, w = 800, fill = PRI) => <Lt key={key} x={x} y={y} s={19} w={w} anchor="start" fill={fill} o={axO * o}>{typ(text, p)}</Lt>
    if (usT.i >= 0) {
      els.push(lab('lu', LX, lbY[0], usT.text, usT.p))
      if (A.on('commission0')) els.push(lab('lc', LX + boldW('U.S. · FCC', 19) + 8, lbY[0], '(U.S. regulator)', tp(A, 'commission0', '(U.S. regulator)'), 1, 600, SEC))
    }
    if (euT.i >= 0) {
      els.push(lab('le', LX, lbY[1], euT.text, euT.p))
      const rgO = P && b >= 1 ? fo(A, 'things1', 0.3) : 1
      if (A.on('regulator0') && rgO > 0.001) els.push(lab('lr', LX + boldW('Europe · ETSI', 19) + 8, lbY[1], '+ each country\'s regulator', tp(A, 'regulator0', '+ each country\'s regulator'), rgO, 600, SEC))
    }
  }
  // ---- the heading
  const hO = b === 0 ? fi(A, 'domain0', 0.3) : 1
  const head = 'regulatory domain = one set of rules'
  if (hO > 0.001) els.push(<Lt key="head" x={P ? 270 : 480} y={104} s={19} w={800} o={hO}>{b === 0 ? typ(head, tp(A, 'domain0', head)) : head}</Lt>)
  // ---- the domain card (b1)
  const cO = b === 1 ? fi(A, 'things1', 0.4) : b === 2 ? fo(A, 'differs2', 0.4) : 0
  if (cO > 0.001) {
    const box = P ? [24, 414, 516, 566] : [120, 408, 840, 500]
    const items = [['allowed1', 'channels', ChanGlyph], ['power1', 'power', PowerGlyph], ['duties1', 'duties', null]]
    const at = i => (P ? [40, 482 + 34 * i] : [160 + 240 * i, 476])
    const tt = 'a domain decides:'
    const g = [<Card key="c" box={box} />]
    g.push(<Lt key="t" x={P ? 40 : 140} y={P ? 444 : 436} s={19} w={800} anchor="start" fill={SEC}>{A.on('dec1b') ? typ(tt, tp(A, 'dec1b', tt)) : ''}</Lt>)
    items.forEach(([k, word, Gl], i) => {
      const [x, y] = at(i)
      const io = b === 1 ? fi(A, k, 0.3) : 1
      const pu = b === 1 ? pk(A, 'duties1b', 0.6, 0.3 * i) : 0
      const tw = boldW(word, 19)
      g.push(
        <g key={k}>
          {glowR(x - 6, y - 20, tw + 70, 28, pu, 8)}
          <circle cx={x - (P ? 0 : 0)} cy={y - 7} r="0" />
          <Lt x={x} y={y} s={19} w={800} anchor="start" o={io}>{typ(word, b === 1 ? tp(A, k, word) : 1)}</Lt>
          {Gl && <Gl x={x + tw + 12} y={y - 4} o={io} />}
          {i === 2 && <Radar x={x + tw + 30} y={y - 8} s={0.62} o={b === 1 ? fi(A, 'radar1', 0.3) : 1} />}
          {!A.on(k) && <line x1={x} y1={y + 2} x2={x + 80} y2={y + 2} stroke={SEC} strokeWidth="2" strokeDasharray="4 4" />}
        </g>,
      )
    })
    els.push(<g key="card" opacity={cO}>{g}</g>)
  }
  // ---- b2: 6 GHz bars
  const sixO = b === 2 ? fi(A, 'differs2', 0.4, 0.3) * fo(A, 'asks2', 0.4) : 0
  if (sixO > 0.001) {
    const box = P ? [24, 136, 516, 244] : [160, 136, 800, 264]
    const rowY = P ? [192, 226] : [196, 240]
    const bx0 = P ? 130 : 280, bx1 = P ? 380 : 640
    const fU = A.p('open2', 0.6, 0, easeInOut), fE = A.p('lower2', 0.6, 0, easeInOut)
    const mid = mix(bx0, bx1, 0.42)
    const g = [<Card key="c" box={box} />, <Lt key="t" x={P ? 40 : 180} y={P ? 162 : 164} s={19} w={800} anchor="start" fill={SEC}>6 GHz</Lt>]
    ;[['U.S.', fU, bx1], ['Europe', fE, mid]].forEach(([nm, f, end], r) => {
      const y = rowY[r]
      g.push(<Lt key={`n${r}`} x={P ? 40 : 180} y={y + 7} s={19} w={800} anchor="start">{nm}</Lt>)
      g.push(<rect key={`o${r}`} x={bx0} y={y - 10} width={bx1 - bx0} height="20" rx="5" fill="none" stroke={PRI} strokeWidth="2" strokeDasharray={r === 1 && A.on('lower2') ? '6 4' : undefined} opacity={r === 1 && A.on('lower2') ? 0.8 : 0.5} />)
      if (f > 0.001) g.push(<rect key={`f${r}`} x={bx0} y={y - 10} width={(end - bx0) * f} height="20" rx="5" fill={tint(PRI, 40)} stroke={PRI} strokeWidth="2" />)
      const tagO = r === 0 ? fi(A, 'open2', 0.3, 0.4) : fi(A, 'lower2', 0.3, 0.4)
      if (tagO > 0.001) g.push(<Lt key={`tg${r}`} x={bx1 + 14} y={y + 7} s={19} w={700} anchor="start" o={tagO}>{r === 0 ? 'all of it' : 'lower part'}</Lt>)
      if (r === 1 && tagO > 0.001) g.push(<XBadge key="x" x={(mid + bx1) / 2} y={y} s={0.6} o={tagO} tone="neutral" />)
    })
    els.push(<g key="six" opacity={sixO}>{g}</g>)
  }
  // ---- b2–b3: the access point, its setup field and the regional versions
  if (b >= 2) {
    const [ax, ay] = P ? [270, 300] : [480, 320]
    const apO = b === 2 ? fi(A, 'asks2', 0.4, 0.3) : 1
    const fieldO = b === 2 ? fi(A, 'code2', 0.3) : 1
    const wrong = b === 3 && A.on('wrong3') && !A.on('right3')
    const right = b === 3 && A.on('right3')
    let ftext, fp = 1, lines
    if (b === 2) {
      const full = A.on('rules2') ? 'Country: US → FCC rules' : 'Country: US'
      ftext = full
      fp = A.on('rules2') ? (11 + (full.length - 11) * tp(A, 'rules2', ' → FCC rules')) / full.length : tp(A, 'code2', 'Country: US')
      if (P && A.on('rules2')) { lines = ['Country: US', '→ FCC rules']; ftext = null }
    } else {
      ftext = wrong ? 'Country: JP' : right ? 'Country: US' : 'Country: US → FCC rules'
      fp = wrong ? tp(A, 'wrong3', ftext) : right ? tp(A, 'right3', ftext) : 1
      if (P && !wrong && !right) { lines = ['Country: US', '→ FCC rules']; ftext = null }
    }
    els.push(<ApCell key="ap" P={P} x={ax} y={ay} t={t} reduced={A.reduced} arcs={1} o={apO} />)
    // the arrow from the field to the heading (desktop)
    const arO = !P ? (b === 2 ? fi(A, 'rules2', 0.3) : fo(A, 'wrong3', 0.3)) : 0
    if (arO > 0.001) els.push(<Arw key="arr" pts={[[620, 298], [560, 118]]} p={b === 2 ? A.p('rules2', 0.6) : 1} o={arO} />)
    if (fieldO > 0.001) {
      els.push(<Field key="fld" x={P ? 228 : 530} y={ay} okLeft={P} text={ftext} lines={lines} p={fp} o={fieldO} warn={wrong ? 1 : 0} ok={right ? fi(A, 'right3', 0.3, 0.4) : 0} anchor={P ? 'end' : 'start'} />)
    }
    // the same model in regional versions
    const mO = b === 2 ? fi(A, 'model2', 0.3) : b === 3 ? fo(A, 'wrong3', 0.3) : 0
    if (mO > 0.001) {
      const xs = P ? [170, 270, 370] : [380, 480, 580]
      const yy = P ? 436 : 410
      const sl = b === 2 ? A.p('model2', 0.7, 0, easeInOut) : 1
      const rg = b === 2 ? fi(A, 'regional2', 0.3) : 1
      xs.forEach((x, i) => {
        els.push(<MiniAp key={`m${i}`} x={mix(ax, x, sl)} y={mix(ay, yy, sl)} s={P ? 0.55 : 0.6} o={mO} />)
        if (rg > 0.001) els.push(<TagPill key={`r${i}`} x={x} y={yy + (P ? 40 : 44)} text={['US', 'EU', 'JP'][i]} anchor="middle" o={mO * rg} />)
      })
    }
    if (b === 3) {
      // the wrong channel / power chip above the AP
      const chO = fi(A, 'ch3', 0.3) * fo(A, 'right3', 0.3)
      if (chO > 0.001) {
        const ct = growT(A, [['ch3', 'ch 13'], ['allowed3', 'ch 13 · more power']])
        els.push(<TagPill key="c13" x={ax} y={P ? 242 : 250} text={ct.text} p={ct.p} anchor="middle" warn={1} o={chO} />)
      }
      // a U.S. phone that won't connect on ch 13
      const phO = fi(A, 'connect3', 0.4)
      if (phO > 0.001) {
        const [px, py] = P ? [420, 470] : [720, 440]
        const xO = fo(A, 'right3', 0.3)
        els.push(<Client key="ph" P={P} kind="phone" x={px} y={py} t={t} reduced={A.reduced} o={phO} to={P ? [ax + 24, ay + 22] : [ax, ay + 26]} toPad={P ? 6 : 12} linkX={{ o: xO, at: 0.45 }} linkO={0.9} />)
        const fbO = fi(A, 'forbids3', 0.3)
        if (fbO > 0.001) els.push(<TagPill key="fb" x={P ? 516 : px} y={P ? 520 : 494} text="U.S. phone: no ch 13" p={tp(A, 'forbids3', 'U.S. phone: no ch 13')} anchor={P ? 'end' : 'middle'} o={fbO} />)
      }
    }
  }
  els.push(<Tracker key="tr" A={A} P={P} done={2} teach={2} teachKey={b === 0 ? 'dec11' : undefined} />)
  return <g>{els}</g>
}

// ====================================================================================================================
// 12 · dfs — Radar and DFS (dfs-radar)
// ====================================================================================================================
// a small tablet glyph (the log's tablets on the strip); warn = an amber blink
const MiniTab = ({ x, y, o = 1, s = 0.6, warn = 0 }) => (o > 0.001
  ? <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>{warn > 0.001 && <rect x="-17" y="-22" width="34" height="44" rx="8" fill={WARN} opacity={0.55 * clamp(warn)} />}<rect x="-12" y="-17" width="24" height="34" rx="4" fill={SURF} /><Glyph kind="tablet" c={warn > 0.5 ? WARN : PRI} /></g>
  : null)
// a reboot glyph (a circular arrow)
const Reboot = ({ x, y, o = 1, s = 1 }) => (o > 0.001
  ? <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><circle r="13" fill={SURF} stroke={PRI} strokeWidth="2" /><path d="M 6 -5 A 7 7 0 1 0 7 2" fill="none" stroke={PRI} strokeWidth="2.4" strokeLinecap="round" /><path d="M 3 -8 L 7 -4 L 2 -2" fill="none" stroke={PRI} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></g>
  : null)
// the AP log card (the open's log line, returned): desktop x 60–900, y 450–512; phone x 24–516, y 516–606 (below the
// quad tile grid, its legend and the story band)
const LOG_LINE = 'radar detected on channel 100, moving to channel 40'
function LogCard({ P, o = 1, glow100 = 0, badge, badgeO = 1, badgeGlow = 0 }) {
  if (o <= 0.001) return null
  const box = P ? [24, 516, 516, 606] : [60, 450, 900, 512]
  const cw = 19 * 0.6
  const lines = P ? ['radar detected on channel 100,', 'moving to channel 40'] : [LOG_LINE]
  const tx = P ? 40 : 76
  const ly = P ? [566, 592] : [500]
  const ix = lines[0].indexOf('100')
  return (
    <g opacity={o} data-obj="log window">
      <rect x={box[0]} y={box[1]} width={box[2] - box[0]} height={box[3] - box[1]} rx="10" fill={SURF} stroke={SEC} strokeWidth="2" />
      <Txt x={tx} y={P ? 540 : 474} s={19} w={800} anchor="start" fill={SEC}>AP log</Txt>
      {badge && badgeO > 0.001 && <TagPill x={P ? 500 : 890} y={P ? 526 : 468} text={badge.text} anchor="end" warn={badge.warn ? 1 : 0} glow={badgeGlow} o={badgeO} />}
      {glow100 > 0.001 && <rect x={tx + ix * cw - 4} y={ly[0] - 18} width={3 * cw + 8} height="25" rx="5" fill={WARN} opacity={0.4 * clamp(glow100)} />}
      {lines.map((l, i) => <Txt key={i} x={tx} y={ly[i]} s={19} w={700} anchor="start" mono>{l}</Txt>)}
    </g>
  )
}
// a radar wave: the quarter arc toward the upper left (where the access point's channels are), never through the label
const qArc = (x, y, r) => `M ${x - r} ${y} A ${r} ${r} 0 0 1 ${x} ${y - r}`
function DfsRadar({ A, P }) {
  const b = A.b, t = A.t
  const els = []
  // ---------- b0–b3: 802.11h, the DFS steps on a time bar, TPC
  const stO = b <= 3 ? 1 : b === 4 ? fo(A, 'channels4', 0.4) : 0
  if (stO > 0.001) {
    const g = []
    // the title
    const ttl = seqT(A, [['addon0', '802.11h'], ...(P ? [] : [['share0', '802.11h: share 5 GHz with radar']]), ['selection1', 'DFS = dynamic frequency selection'], ['control3', 'TPC = transmit power control']])
    if (ttl.i >= 0) {
      const prev = ttl.i > 0 && !P && ttl.text.startsWith('802.11h') ? 7 : 0
      const p = prev ? (prev + (ttl.text.length - prev) * ttl.p) / ttl.text.length : ttl.p
      g.push(<Lt key="ttl" x={P ? 132 : 300} y={100} s={19} w={800} anchor={P ? 'start' : 'middle'}>{typ(ttl.text, p)}</Lt>)
    }
    // DFS / TPC chips
    const dc = b === 0 ? fi(A, 'dfs0', 0.25) : 1, tc = b === 0 ? fi(A, 'tpc0', 0.25) : 1
    const tDim = b >= 1 && b < 3 ? mix(1, 0.4, b === 1 ? A.p('selection1', 0.4) : 1) : 1
    const dDim = b === 3 ? mix(1, 0.4, A.p('control3', 0.4)) : 1
    g.push(<TagPill key="dfs" x={P ? 40 : 240} y={P ? 140 : 136} text="DFS" anchor={P ? 'start' : 'middle'} o={dc * dDim} />)
    g.push(<TagPill key="tpc" x={P ? 120 : 320} y={P ? 140 : 136} text="TPC" anchor={P ? 'start' : 'middle'} o={tc * tDim} />)
    // the 5 GHz band bar, its middle shared with radar (b0 → b1 «order»)
    const bandO = b === 0 ? fi(A, 'five0b', 0.4) : b === 1 ? fo(A, 'order1', 0.4) : 0
    if (bandO > 0.001) {
      const [x0, x1, y0] = P ? [40, 280, 176] : [120, 480, 156]
      const hx0 = mix(x0, x1, 0.38), hx1 = mix(x0, x1, 0.78)
      const hO = b === 0 ? fi(A, 'shared0', 0.4) : 1
      g.push(
        <g key="band" opacity={bandO}>
          <rect x={x0} y={y0} width={(x1 - x0) * (b === 0 ? A.p('five0b', 0.6, 0, easeInOut) : 1)} height="28" rx="6" fill={SURF} stroke={PRI} strokeWidth="2.2" />
          {hO > 0.001 && <g opacity={hO}><path d={hatchD(hx0, y0 + 2, hx1 - hx0, 24, 8)} stroke={WARN} strokeWidth="2" /><rect x={hx0} y={y0} width={hx1 - hx0} height="28" fill="none" stroke={WARN} strokeWidth="2" /></g>}
          <Lt x={x0 + 10} y={y0 + 21} s={19} w={800} anchor="start">5 GHz</Lt>
          {hO > 0.001 && <Lt x={(hx0 + hx1) / 2} y={y0 + 56} s={19} w={700} o={hO}>shared with radar</Lt>}
        </g>,
      )
    }
    // the radar group: Wi-Fi, weather, military, airport, under a "share" bracket
    const rg = P ? { xs: [320, 370, 420, 470], y: 172, by: 146, bx: [300, 496] } : { xs: [560, 650, 740, 830], y: 186, by: 124, bx: [520, 874] }
    const radO = b <= 3 ? 1 : 0
    const rk = ['share0', 'weather0', 'military0', 'airport0']
    const rLab = ['Wi-Fi', 'weather', 'military', 'airport']
    rk.forEach((k, i) => {
      const o2 = (b === 0 ? fi(A, k, 0.3) : 1) * radO
      if (o2 <= 0.001) return
      const x = rg.xs[i], y = rg.y
      const sc = b === 0 ? pop(A, k) : 1
      g.push(
        <g key={`r${i}`} opacity={o2}>
          <g transform={`translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})`}>
            {i === 0 && <g transform={`translate(${x} ${y}) scale(${P ? 0.85 : 1})`}><rect x="-22" y="-20" width="44" height="40" rx="8" fill={SURF} stroke={PRI} strokeWidth="2" /><Glyph kind="wifi" c={PRI} /></g>}
            {(i === 1 || i === 2) && <Radar x={x} y={y} s={P ? 0.8 : 1} kind={i === 1 ? 'weather' : 'military'} />}
            {i === 3 && <StoryGlyph kind="airport" x={x} y={y} s={P ? 0.9 : 1.1} />}
          </g>
          {!P && <Lt x={x} y={y - 34} s={19} w={700}>{rLab[i]}</Lt>}
        </g>,
      )
    })
    const brO = b === 0 ? fi(A, 'share0', 0.3) : radO
    if (brO > 0.001) {
      const bp = b === 0 ? A.p('share0', 0.6) : 1
      g.push(<g key="br" opacity={brO}><path d={`M ${rg.bx[0]} ${rg.by + 8} L ${rg.bx[0]} ${rg.by} L ${mix(rg.bx[0], rg.bx[1], bp)} ${rg.by}${bp >= 0.999 ? ` L ${rg.bx[1]} ${rg.by + 8}` : ''}`} fill="none" stroke={PRI} strokeWidth="2.4" />{!P && <Lt x={(rg.bx[0] + rg.bx[1]) / 2} y={rg.by - 10} s={19} w={800} o={clamp(bp * 2 - 1)}>share</Lt>}</g>)
    }
    // ---- the DFS stage (from b1 «order»): AP, time bar, steps, tablets
    const sgO = b === 1 ? fi(A, 'order1', 0.4, 0.3) : b >= 2 ? 1 : 0
    if (sgO > 0.001) {
      const G = P
        ? { ap: [90, 230], bar: [160, 516, 226], segs: [160, 270, 420, 516], labY: [206, 258, 206], steps: [40, [330, 364, 398]], tabs: [[60, 470], [120, 470], [180, 470]], wait: [120, 520], note: [160, 284], pill: 78 }
        : { ap: [150, 250], bar: [240, 900, 250], segs: [240, 420, 700, 900], labY: [228, 228, 228], steps: [280, [320, 352, 384]], tabs: [[100, 400], [160, 400], [220, 400]], wait: [160, 452], note: [240, 288], pill: 84 }
      const [ax, ay] = G.ap
      const using = b >= 2 && A.on('uses2')
      const listening = b === 1 && A.on('listens1')
      const arcs = b === 1 ? (listening ? 0 : 1) : 1
      const flipped = b >= 2 && A.on('leave2')
      const chText = flipped ? 'ch 40' : 'ch 100'
      g.push(<ApCell key="ap" P={P} x={ax} y={ay} t={t} reduced={A.reduced} name="access point" arcs={arcs} ch={{ text: chText, warn: flipped ? 1 : 0 }} o={sgO} />)
      if (listening) g.push(<g key="ear" opacity={fi(A, 'listens1', 0.3)} transform={`translate(${ax + (P ? 34 : 40)} ${ay - (P ? 24 : 28)}) scale(0.85)`}><circle r="17" fill={SURF} stroke={PRI} strokeWidth="2" /><Glyph kind="ear" c={PRI} /></g>)
      // the time bar
      const [bx0, bx1, by] = G.bar
      const S = G.segs
      const f1 = b === 1 ? A.p('sixty1', 1.5, 0, lin) : 1
      const f2 = b === 2 ? A.p('uses2', 0.8, 0, lin) : b > 2 ? 1 : 0
      const f3 = b === 2 ? A.p('thirty2', 0.8, 0, lin) : b > 2 ? 1 : 0
      const blip = b === 2 ? pk(A, 'detects2', 0.8, 0.6) : 0
      const bg = []
      bg.push(<rect key="o" x={bx0} y={by - 12} width={bx1 - bx0} height="24" rx="6" fill={SURF} stroke={PRI} strokeWidth="2" />)
      bg.push(<line key="d1" x1={S[1]} y1={by - 12} x2={S[1]} y2={by + 12} stroke={SEC} strokeWidth="1.6" />, <line key="d2" x1={S[2]} y1={by - 12} x2={S[2]} y2={by + 12} stroke={SEC} strokeWidth="1.6" />)
      if (f1 > 0.001) bg.push(<rect key="f1" x={S[0] + 2} y={by - 10} width={(S[1] - S[0] - 4) * f1} height="20" rx="4" fill={tint(PRI, 35)} />)
      if (f2 > 0.001) bg.push(<rect key="f2" x={S[1] + 2} y={by - 10} width={(S[2] - S[1] - 4) * f2} height="20" rx="4" fill={tint(PRI, 55)} />)
      if (f3 > 0.001) bg.push(<rect key="f3" x={S[2] + 2} y={by - 10} width={(S[3] - S[2] - 4) * f3} height="20" rx="4" fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="6 4" />)
      if (blip > 0.001) bg.push(<circle key="blip" cx={S[2]} cy={by} r={8 + 14 * blip} fill="none" stroke={WARN} strokeWidth="3" opacity={blip} />)
      // the small radar glyph on segment 1
      const r1 = b === 1 ? fi(A, 'radar1', 0.3) : 1
      if (r1 > 0.001) bg.push(<Radar key="r1" x={S[0] + 18} y={by} s={0.42} o={r1} />)
      const segLab = (k, text, x, y, anchor, o) => (o > 0.001 ? <Lt key={k} x={x} y={y} s={19} w={700} anchor={anchor} o={o}>{text}</Lt> : null)
      bg.push(segLab('l1', 'listen 60 s', (S[0] + S[1]) / 2 + (P ? 0 : 10), G.labY[0], 'middle', b === 1 ? fi(A, 'sixty1', 0.3) : 1))
      bg.push(segLab('l2', 'using ch 100', (S[1] + S[2]) / 2, G.labY[1], 'middle', b === 2 ? fi(A, 'uses2', 0.3) : b > 2 ? 1 : 0))
      bg.push(segLab('l3', P ? 'avoid ≥ 30 min' : 'no ch 100 for ≥ 30 min', P ? S[3] : (S[2] + S[3]) / 2, G.labY[2], P ? 'end' : 'middle', b === 2 ? fi(A, 'thirty2', 0.3) : b > 2 ? 1 : 0))
      const nO = b === 1 ? fi(A, 'ten1', 0.3) : 1
      if (nO > 0.001) bg.push(<Lt key="note" x={G.note[0]} y={G.note[1]} s={19} w={600} anchor="start" fill={SEC} o={nO}>{typ('EU weather radar: 10 min', b === 1 ? tp(A, 'ten1', 'EU weather radar: 10 min') : 1)}</Lt>)
      g.push(<g key="bar" opacity={sgO} data-obj="time bar">{bg}</g>)
      // the radar ping (b2 «detects»)
      if (b === 2) {
        const pp = A.p('detects2', 0.6, 0, lin)
        if (A.on('detects2') && pp < 0.999) {
          const from = [rg.xs[2], rg.y + 18], to = [S[2], by - 14]
          g.push(<circle key="ping" cx={mix(from[0], to[0], pp)} cy={mix(from[1], to[1], pp)} r="7" fill={WARN} />)
        }
      }
      // the steps
      const stepTexts = ['listen first', 'radar? leave + tell clients', 'avoid it ≥ 30 min']
      const stepKeys = ['one1', 's2', 's3']
      const stDim = b === 3 ? mix(1, 0.4, A.p('control3', 0.4)) : 1
      G.steps[1].forEach((y, i) => {
        const k = stepKeys[i]
        const shown = A.on(k) ? typ(stepTexts[i], b === (i === 0 ? 1 : 2) ? tp(A, k, stepTexts[i]) : 1) : ''
        g.push(<Lt key={`st${i}`} x={G.steps[0]} y={y} s={19} w={800} anchor="start" o={sgO * stDim}>{`${i + 1} · ${shown}`}</Lt>)
      })
      // the tablets: waiting while the AP listens, then joined; the "moving to ch 40" chip
      const joined = using
      const linkP = b === 2 ? (A.on('tell2') ? A.p('tell2', 0.5, 0.8) : A.p('uses2', 0.5)) : b > 2 ? 1 : 0
      const linkO = b === 2 && A.on('leave2') && !A.on('tell2') ? 0.25 : 1
      G.tabs.forEach(([x, y], i) => {
        const bars = b === 1 ? (A.on('nothing1') ? 0 : undefined) : joined ? (b === 2 ? A.p('uses2', 0.5) : 1) : undefined
        g.push(<Client key={`tb${i}`} P={P} kind="tablet" x={x} y={y} t={t} reduced={A.reduced} o={sgO} bars={bars} to={joined && !P ? [ax, ay + G.pill] : undefined} toPad={4} linkP={linkP} linkO={linkO} flow={joined && !(b === 2 && A.on('leave2') && !A.on('tell2', 1.3)) ? 1 : 0} />)
      })
      const wO = b === 1 ? fi(A, 'nothing1', 0.3) : b === 2 ? fo(A, 'uses2', 0.3) : 0
      if (wO > 0.001) g.push(<Lt key="wait" x={G.wait[0]} y={G.wait[1]} s={19} w={700} o={wO * sgO}>waiting</Lt>)
      if (b === 2 && A.on('tell2')) {
        const mp = A.p('tell2', 0.8, 0, easeInOut)
        const mo = fi(A, 'tell2', 0.2) * (mp < 0.999 ? 1 : clamp(1 - (A.since('tell2') - 0.8) / 1.5))
        const to = [G.tabs[1][0], G.tabs[1][1] - (P ? 44 : 48)]
        if (mo > 0.001) g.push(<TagPill key="mv" x={mix(ax + (P ? 70 : 90), to[0], mp)} y={mix(ay + (P ? 20 : 30), to[1], mp)} text="moving to ch 40" anchor="middle" warn={1} o={mo} />)
      }
      // TPC: the power meter
      if (b === 3) {
        const box = P ? [260, 444, 516, 584] : [600, 300, 880, 440]
        const mO = fi(A, 'control3', 0.4)
        const lim = 0.75
        const v = A.on('down3') ? mix(0.7, 0.47, A.p('down3', 0.8, 0, easeInOut)) : A.on('under3') ? mix(0.25, 0.7, A.p('under3', 0.8, 0, easeInOut)) : 0.25
        const barO = fi(A, 'cl3', 0.3)
        g.push(<PowerMeter key="pm" P={P} box={box} o={mO} limit={{ text: typ('max allowed', tp(A, 'maximum3', 'max allowed')), hi: pk(A, 'maximum3', 1), at: lim }} bars={['AP', 'tab', 'tab'].map(l => ({ label: l, v, o: barO }))} />)
        // «maximum»: the announcement goes from the AP to each tablet (three dots), then shows under them
        if (A.on('maximum3')) {
          const mp = A.p('maximum3', 0.7, 0, easeInOut)
          if (mp < 0.999) G.tabs.forEach(([x, y], i) => g.push(<circle key={`an${i}`} cx={mix(ax, x, mp)} cy={mix(ay + G.pill + 6, y - 28, mp)} r="7" fill={PRI} stroke="var(--background)" strokeWidth="2" />))
          const mo = fi(A, 'maximum3', 0.3, 0.7) * fo(A, 'cl3', 0.4)
          if (mo > 0.001) g.push(<TagPill key="mx" x={G.tabs[1][0]} y={P ? 524 : 454} text="power limit" anchor="middle" o={mo} />)
        }
        // less interference: radar and a neighbor AP get ✓
        const nO = fi(A, 'neighbors3', 0.3)
        if (nO > 0.001) {
          const ny = P ? 614 : 474, nx = P ? [300, 400] : [660, 770]
          g.push(<g key="nb" opacity={nO}><Radar x={nx[0]} y={ny} s={0.7} /><OkDisc x={nx[0] + 30} y={ny} /><MiniAp x={nx[1]} y={ny} s={0.45} /><OkDisc x={nx[1] + 34} y={ny} /></g>)
        }
      }
    }
    els.push(<g key="stage" opacity={stO}>{g}</g>)
  }
  // ---------- b4–b8: the 5 GHz channels
  if (b >= 4) {
    // phone: the QUAD grid (rows 188 / 252 / 316 / 380), the legend at 424, a story band 440–510 (y 458 / 494) for every
    // pill and bar of the log's story, then the log card; nothing of the story sits on a tile
    const ys = P ? [188, 252, 316, 380] : [170, 250, 330]
    const BAND = [458, 494]
    const G = strip5Geo(P, ys)
    const sO = b === 4 ? fi(A, 'channels4', 0.5, 0.3) : 1
    const dA = b === 4 ? fi(A, 'sixtyfour4', 0.4) : 1, dB = b === 4 ? fi(A, 'fortyfour4', 0.4) : 1
    const okA = b === 4 ? fi(A, 'fortyeight4', 0.3) : 1, okC = b === 4 ? fi(A, 'sixtyfive4', 0.3) : 1
    const boxHi = {}
    const midHi = b === 4 ? Math.max(pk(A, 'mid4', 1.2), pk(A, 'worth4', 1.2)) : 0
    const planDim = b === 7 ? A.p('avoids7', 0.5) : 0
    if (b === 5) { boxHi[100] = pk(A, 'hundred5', 1.4); boxHi[40] = pk(A, 'forty5', 1.4) }
    if (b === 7) {
      ;[36, 40, 44, 48].forEach(c => { boxHi[c] = pk(A, 'fortyeight7', 1.2) })
      ;[149, 153, 157, 161, 165].forEach(c => { boxHi[c] = pk(A, 'sixtyfive7', 1.2) })
    }
    const dfsHi = b === 7 ? pk(A, 'fewer7', 1) * 0.6 : midHi
    const g = []
    const c165 = G.boxes[165]
    g.push(<ChannelStrip5 key="strip" P={P} ys={ys} o={sO} okAt={P ? { c: [c165.x + c165.w + 18, ys[3]] } : {}} dfs={{ o: 1, rows: [dA, dB], hi: dfsHi, hiCh: { 100: b === 5 ? pk(A, 'dfs5', 1.2) : 0 } }} okRows={{ a: okA, c: okC }} boxHi={boxHi} planDim={planDim} />)
    const B100 = G.boxes[100], B40 = G.boxes[40]
    // legend
    const lgO = b === 4 ? fi(A, 'checks4', 0.3) : 1
    if (lgO > 0.001) {
      g.push(<Lt key="lg" x={P ? 30 : 120} y={P ? 424 : 410} s={19} w={700} anchor="start" o={lgO}>{b === 4 ? typ('hatched = DFS · ✓ = no radar checks', tp(A, 'checks4', 'hatched = DFS · ✓ = no radar checks')) : 'hatched = DFS · ✓ = no radar checks'}</Lt>)
    }
    // the memory-aid tags (b4)
    if (b === 4 || b === 5) {
      const lo = (b === 4 ? 1 : fo(A, 'log5', 0.3))
      const tg = (k, text, x, y, anchor) => { const o2 = (b === 4 ? fi(A, k, 0.3) : 1) * lo; return o2 > 0.001 ? <TagPill key={k} x={x} y={y} text={text} anchor={anchor} o={o2} /> : null }
      g.push(tg('low4', 'lowest: free', (G.boxes[36].x + G.boxes[48].x + G.boxes[48].w) / 2, P ? 125 : 104, 'middle'))
      g.push(tg('high4', 'highest: free', P ? c165.x + c165.w + 36 : 420, P ? ys[3] : ys[2], 'start'))
      g.push(tg('mid4', 'middle = DFS', P ? G.boxes[120].x + G.boxes[120].w + 10 : 664, P ? (ys[1] + ys[2]) / 2 : ys[0], 'start'))
      // «worth»: the DFS list is the one to memorize (the DFS tiles pulse with it)
      const wO = (b === 4 ? fi(A, 'worth4', 0.3) : 1) * lo
      if (wO > 0.001) g.push(<TagPill key="worth" x={P ? G.boxes[120].x + G.boxes[120].w + 10 : 664} y={P ? (ys[1] + ys[2]) / 2 + 38 : 122} text={P ? 'memorize' : 'memorize this list'} anchor="start" glow={b === 4 ? pk(A, 'worth4', 1.2) : 0} o={wO} />)
      const mbO = !P ? (b === 4 ? fi(A, 'mid4', 0.3) : 1) * lo : 0
      if (mbO > 0.001) {
        const br = (a, z, yy, k) => <path key={k} d={`M ${a.x + 2} ${yy + 6} L ${a.x + 2} ${yy} L ${z.x + z.w - 2} ${yy} L ${z.x + z.w - 2} ${yy + 6}`} fill="none" stroke={PRI} strokeWidth="2.4" />
        g.push(<g key="mb" opacity={mbO}>{br(G.boxes[52], G.boxes[64], G.boxes[52].y - 10, 'a')}{br(G.boxes[100], G.boxes[144], G.boxes[100].y - 10, 'b')}</g>)
      }
    }
    // the log card (b5 «log» → b8 «listening»)
    const lgc = b === 5 ? fi(A, 'log5', 0.4) : b === 6 || b === 7 ? 1 : b === 8 ? fo(A, 'listening8', 0.4) : 0
    if (lgc > 0.001) {
      const notFault = b >= 7 || (b === 6 && A.on('fault6'))
      const badge = notFault ? { text: 'not a fault' } : { text: '×2 a day' }
      g.push(<LogCard key="log" P={P} o={lgc} glow100={b === 5 ? pk(A, 'hundred5', 1.4) : 0} badge={badge} badgeGlow={b === 6 ? pk(A, 'twice6', 1) : 0} badgeO={b === 6 && A.on('fault6') ? fi(A, 'fault6', 0.3) : 1} />)
    }
    // the arrows between box 100 and box 40
    const fwd = P ? [[50, 230], [86, 211]] : [[156, 228], [190, 192]]
    const back = P ? [[90, 210], [54, 230]] : [[214, 192], [178, 228]]
    const arrO = b === 8 ? fo(A, '#8', 0.01) : 1
    let fp = 0
    if (b === 5) fp = A.on('heard5') ? A.p('heard5', 0.6) : A.p('forty5', 0.6)
    if (b === 6) fp = A.on('again6') ? A.p('again6', 0.6) : 1
    if (b === 7) fp = A.on('leave7') ? A.p('leave7', 0.6) : 1
    if (b === 5 && A.on('heard5') && A.p('heard5', 0.6) < 0.05) fp = 0
    // phone: the two arrows share one narrow gap, so the way out steps aside while the way back is drawn
    const fwdO = !P ? 1 : b === 6 && !A.on('again6') ? fo(A, 'many6', 0.2) : b === 7 ? fo(A, 'back7', 0.2) : 1
    if (fp > 0.001 && arrO * fwdO > 0.001) g.push(<Arw key="fwd" pts={fwd} p={fp} o={arrO * fwdO} />)
    // the dashed amber way back (b6: half, then whole; b7: redrawn with a neutral ✕)
    let bp = 0, bO = 0
    if (b === 6) { bO = fi(A, 'many6', 0.2); const h = P ? 0.75 : 0.5; bp = A.on('clear6') ? mix(h, 1, A.p('clear6', 0.4)) : h * A.p('many6', 0.6); if (A.on('detects6')) bO *= fo(A, 'detects6', 0.4) }
    if (b === 7) { bO = fi(A, 'back7', 0.2); bp = A.p('back7', 0.6) }
    if (bO > 0.001) {
      g.push(<Arw key="back" pts={back} p={bp} o={bO} c={WARN} dash="5 4" w={2.6} />)
      if (b === 7) g.push(<XBadge key="bx" x={(back[0][0] + back[1][0]) / 2 + (P ? 14 : 18)} y={(back[0][1] + back[1][1]) / 2} s={0.55} o={fi(A, 'back7', 0.3, 0.5)} tone="neutral" />)
    }
    // the airport, two miles away (b5–b7)
    const apO = b === 5 ? fi(A, 'miles5', 0.3) : b === 6 || b === 7 ? 1 : b === 8 ? fo(A, '#8', 0.01) : 0
    if (apO > 0.001) {
      const c5 = G.boxes[165]
      const [ax, ay] = P ? [416, BAND[0]] : [c5.x + c5.w + 46, ys[2]]
      // b6: the airport radar sweeps (faint, every 1.4 s) from «fresh»; only the strong sweep on «detection» is amber
      const sw = []
      if (b === 6 && A.on('fresh6') && !A.reduced) {
        const u = ((A.since('fresh6') % 1.4) + 1.4) % 1.4 / 1.4
        if (!A.on('detects6') || A.since('detects6') > 1.6) sw.push(<path key="sw" d={qArc(ax, ay, 16 + 34 * u)} fill="none" stroke={SEC} strokeWidth="2.4" opacity={0.7 * (1 - u)} />)
      }
      const det = b === 6 ? pk(A, 'detects6', 1.2) : 0
      if (det > 0.001) sw.push(<path key="det" d={qArc(ax, ay, 16 + 40 * clamp(A.since('detects6') / 1.2))} fill="none" stroke={WARN} strokeWidth="3.4" opacity={det} />)
      g.push(<g key="air" opacity={apO}>{sw}<StoryGlyph kind="airport" x={ax} y={ay} s={P ? 0.9 : 1} /><Lt x={ax + 28} y={ay + 7} s={19} w={800} anchor="start">2 miles</Lt></g>)
    }
    // the tablets on the strip (b5 «told» → b6)
    const tabO = b === 5 ? fi(A, 'told5', 0.3) : b === 6 ? 1 : b === 7 ? fo(A, '#7', 0.01) : 0
    if (tabO > 0.001) {
      const home40 = P ? [[102, 220], [118, 220], [134, 220]] : [[248, 210], [270, 210], [292, 210]]
      const home100 = P ? [[34, 284], [50, 284], [66, 284]] : [[190, 290], [212, 290], [234, 290]]
      let k = 1
      if (b === 5) k = A.p('told5', 0.45, 0, easeInOut)
      if (b === 6) {
        if (A.on('again6')) k = A.p('again6', 0.45, 0, easeInOut)
        else if (A.on('clear6')) k = 1 - A.p('clear6', 0.45, 0.3, easeInOut)
      }
      const blink = b === 5 ? (A.on('moment5') && A.since('moment5') < 0.8 ? 1 : 0) : b === 6 ? Math.max(pk(A, 'dropping6', 0.6), 0.6 * pk(A, 'short6', 0.5)) : 0
      for (let i = 0; i < 3; i++) {
        const kk = clamp(k * 1.12 - 0.06 * i)
        const [x, y] = [mix(home100[i][0], home40[i][0], kk), mix(home100[i][1], home40[i][1], kk)]
        g.push(<MiniTab key={`mt${i}`} x={x} y={y} o={tabO} s={P ? 0.45 : 0.55} warn={blink} />)
      }
    }
    // b5: the "moving to ch 40" chip and "a few seconds"
    if (b === 5) {
      const cO = fi(A, 'warn5', 0.3)
      if (cO > 0.001) g.push(<TagPill key="mv" x={P ? 24 : 320} y={P ? BAND[0] : 210} text="moving to ch 40" anchor="start" warn={1} glow={pk(A, 'warn5', 1)} o={cO} />)
      const fO = fi(A, 'moment5', 0.3)
      if (fO > 0.001) g.push(<TagPill key="fs" x={P ? 217 : 518} y={P ? BAND[0] : 210} text="a few seconds" anchor="start" warn={1} o={fO} />)
    }
    // b6: configured pin, the 30-minute timer, the fresh radar check, the next radar ping
    if (b === 6) {
      const cfO = fi(A, 'configured6', 0.3)
      if (cfO > 0.001) g.push(P
        ? <Lt key="cfg" x={24} y={BAND[1] + 7} s={19} w={700} anchor="start" o={cfO}>configured: ch 100</Lt>
        : <g key="cfg" opacity={cfO}><line x1={B100.cx} y1={B100.y + B100.h} x2={B100.cx} y2={B100.y + B100.h + 10} stroke={PRI} strokeWidth="2" /><Lt x={64} y={B100.y + B100.h + 26} s={19} w={700} anchor="start">configured</Lt></g>)
      const tm = A.p('thirty6', 1, 0, lin)
      const tmO = fi(A, 'thirty6', 0.2) * fo(A, 'many6', 0.4)
      if (tmO > 0.001) {
        const R = P ? 26 : 34, a1 = -Math.PI / 2 + 2 * Math.PI * (1 - tm)
        g.push(<g key="tmr" opacity={tmO}><circle cx={B100.cx} cy={B100.cy} r={R} fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="3 4" />{tm < 0.999 && <path d={`M ${B100.cx} ${B100.cy - R} A ${R} ${R} 0 ${1 - tm > 0.5 ? 1 : 0} 1 ${B100.cx + R * Math.cos(a1)} ${B100.cy + R * Math.sin(a1)}`} fill="none" stroke={PRI} strokeWidth="3" />}{!P && <Lt x={B100.cx} y={B100.cy - R - 6} s={19} w={700}>30 min</Lt>}</g>)
      }
      const frO = fi(A, 'fresh6', 0.3)
      if (frO > 0.001) {
        const [fx, fy, fw] = P ? [244, BAND[1], 70] : [300, 290, 90]
        const fp2 = A.p('fresh6', 1.2, 0, lin)
        g.push(<g key="fr" opacity={frO}><rect x={fx} y={fy - 7} width={fw} height="14" rx="4" fill="none" stroke={PRI} strokeWidth="2" /><rect x={fx + 2} y={fy - 5} width={(fw - 4) * fp2} height="10" rx="3" fill={tint(PRI, 45)} /><Lt x={fx + fw + 10} y={fy + 7} s={19} w={700} anchor="start">listen 60 s</Lt><OkDisc x={fx + fw + 26 + boldW('listen 60 s', 19)} y={fy} o={fi(A, 'clear6', 0.3)} s={0.85} /></g>)
      }
      const rp = pk(A, 'detects6', 0.9)
      if (rp > 0.001) g.push(<circle key="rp" cx={B100.cx} cy={B100.cy} r={(P ? 20 : 26) + 18 * (1 - rp)} fill="none" stroke={WARN} strokeWidth="3" opacity={rp} />)
    }
    // b7: the open's three chips get their answers; 9 channels, not 25; the fix
    if (b === 7) {
      const cx0 = P ? 40 : 600
      const cy = P ? [BAND[0], BAND[1], BAND[0]] : [360, 394, 428]
      const helpO = fo(A, 'help7', 0.4)
      const c1 = fi(A, 'power7', 0.3) * helpO, c2 = fi(A, 'replace7', 0.3) * helpO
      const chip = (k, text, y, o, x2) => (o > 0.001 ? <g key={k} opacity={o}><TagPill x={cx0} y={y} text={text} anchor="start" warn={1} /><XBadge x={cx0 + boldW(text) + 24 + 20} y={y} s={0.6} o={x2} tone="neutral" /></g> : null)
      g.push(chip('p', 'raise the power?', cy[0], c1, fi(A, 'power7', 0.3, 0.4)))
      g.push(chip('r', 'replace the AP?', cy[1], c2, fi(A, 'replace7', 0.3, 0.4)))
      const c3 = fi(A, 'fix7', 0.3)
      if (c3 > 0.001) {
        const resolved = A.on('fix7', 1.2)
        const text = resolved ? 'change the channel plan ✓' : 'change something else?'
        const slide = A.p('stability7', 0.7, 0, easeInOut)
        const x = mix(cx0, 40, slide), y = mix(cy[2], P ? 86 : 80, slide)
        const fade = 1 - A.p('stability7', 0.2, 0.6)
        if (fade > 0.001) g.push(<TagPill key="c3" x={x} y={y} text={text} p={resolved ? (7 + (text.length - 7) * tp(A, 'fix7', text.slice(7), 1.2)) / text.length : 1} anchor="start" warn={resolved ? 0 : 1} o={c3 * fade} />)
      }
      const nO = fi(A, 'nine7', 0.3)
      if (nO > 0.001) g.push(<TagPill key="nine" x={P ? 500 : 900} y={P ? 630 : 140} text="9 channels, not 25" p={tp(A, 'nine7', '9 channels, not 25')} anchor="end" o={nO} />)
    }
    // b8: a reboot → listen 60 s before sending
    if (b === 8) {
      const rb = fi(A, 'notice8', 0.3)
      g.push(<Reboot key="rb" x={P ? B100.x + B100.w : B100.x} y={P ? B100.y : B100.y + B100.h} o={rb} s={(P ? 0.8 : 1) * pop(A, 'notice8')} />)
      const mO = fi(A, 'minute8', 0.3)
      if (mO > 0.001) {
        const [x0, x1, y] = P ? [24, 284, BAND[0]] : [150, 390, 210]
        const mp = A.p('minute8', 1.6, 0, lin)
        const lab = 'step 1: listen · 60 s'
        g.push(<g key="mb" opacity={mO}>
          <rect x={x0} y={y - 8} width={x1 - x0} height="16" rx="5" fill="none" stroke={PRI} strokeWidth="2" />
          <rect x={x0 + 2} y={y - 6} width={(x1 - x0 - 4) * mp} height="12" rx="4" fill={tint(PRI, 45)} />
          {A.on('listening8') && <Lt x={P ? 24 : x1 + 14} y={P ? BAND[1] + 7 : y + 7} s={19} w={800} anchor="start">{typ(lab, tp(A, 'listening8', lab))}</Lt>}
        </g>)
      }
    }
    els.push(<g key="chs">{g}</g>)
  }
  // ---------- the dock chip (the open's question) and its fix slot; the tracker
  const dockO = b === 0 ? fi(A, 'radar0', 0.4) : b === 8 ? fo(A, 'decision8', 0.4) : b > 8 ? 0 : 1
  if (dockO > 0.001) {
    const done = b > 6 || (b === 6 && A.on('job6'))
    const dt = done ? 'Radar on 100 → 40: DFS ✓' : 'Radar on 100 → 40: why?'
    const glow = (b === 0 ? pk(A, 'open0', 1.2) : 0) + (b === 6 ? pk(A, 'job6', 1) : 0)
    const pre = 'Radar on 100 → 40: '.length
    els.push(<TopChip key="dock" P={P} text={dt} p={b === 6 && done ? (pre + (dt.length - pre) * tp(A, 'job6', 'DFS ✓')) / dt.length : 1} o={dockO} dock={!done} glow={glow} x={P ? 40 : undefined} />)
    const fixed = b === 8 || (b === 7 && A.on('stability7', 0.6))
    const ft = fixed ? 'fix: non-DFS channels' : 'fix: ?'
    const slotO = b === 7 && A.on('stability7') ? (fixed ? fi(A, 'stability7', 0.15, 0.6) : fo(A, 'stability7', 0.2)) : 1
    els.push(<TagPill key="fix" x={40} y={P ? 86 : 80} text={ft} p={b === 7 && fixed ? (5 + 16 * tp(A, 'stability7', 'non-DFS channels', 0.6)) / ft.length : 1} anchor="start" dashed={!fixed} o={dockO * slotO} />)
  }
  const laneO = P ? (b === 8 ? A.p('decision8', 0.4) : b > 8 ? 1 : 0) : 1
  els.push(<Tracker key="tr" A={A} P={P} done={b > 8 ? 3 : 2} teach={2} fillKey={b === 8 ? 'decision8' : undefined} laneO={laneO} />)
  return <g>{els}</g>
}

// ====================================================================================================================
// 13 · ssid — SSID, BSSID, and ESSID (ssid-names)
// ====================================================================================================================
// a door (one network, two doors): drawn on a BSS hull's edge
const Door = ({ x, y, o = 1, s = 1 }) => (o > 0.001
  ? <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="door"><rect x="-13" y="-17" width="26" height="34" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.4" /><circle cx="6" cy="1" r="2.4" fill={PRI} /></g>
  : null)
// a mouse pointer
const Pointer = ({ x, y, o = 1 }) => (o > 0.001
  ? <g opacity={o} transform={`translate(${x} ${y})`}><path d="M 0 0 L 0 24 L 6 18 L 11 29 L 16 27 L 11 16 L 19 16 Z" fill={SURF} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" /></g>
  : null)
// a chip with a padlock glyph before its text
function LockChip({ x, y, text, o = 1, anchor = 'middle' }) {
  if (o <= 0.001) return null
  const W = (text ? boldW(text) + 16 : 0) + 44
  const x0 = anchor === 'middle' ? x - W / 2 : anchor === 'end' ? x - W : x
  return (
    <g opacity={o} data-obj="lock chip">
      <rect x={x0} y={y - 16} width={W} height="32" rx="16" fill={SURF} stroke={PRI} strokeWidth="2.2" />
      <StoryGlyph kind="padlock" x={x0 + 22} y={y - 3} s={0.75} />
      {text && <Txt x={x0 + 38} y={y + 7} s={19} w={800} anchor="start">{text}</Txt>}
    </g>
  )
}
// a "?" probe disc with an optional label (phone: "? device asks")
function ProbeChip({ x, y, text, o = 1 }) {
  if (o <= 0.001) return null
  if (!text) return <g opacity={o}><circle cx={x} cy={y} r="13" fill={SURF} stroke={PRI} strokeWidth="2.2" /><Txt x={x} y={y + 7} s={19} w={900}>?</Txt></g>
  return <TagPill x={x} y={y} text={text} anchor="middle" o={o} />
}
// the rooms' name cards (ClinicAir's `cards`, drawn here: inside ClinicAir a room's label and name card share the React key
// of their room, and React leaks the label's DOM node on every render once a null slot comes before them). Desktop lines
// start-anchored at (76 | 506, 252 / 276), the BSSID in mono 19 when it ends ≥ 8 left of the room's AP icon; phone two
// centred lines on --surface pills under the AP's ch pill.
function NameCard({ P, G, rid, c }) {
  const at = G.cards[rid]
  if (!c || !at || dflt(c.o) <= 0.001) return null
  const ap = G.aps[rid === 'waiting' ? 'WaitingAP' : 'ExamAP']
  return (
    <g opacity={dflt(c.o)} data-obj="name card">
      {[['ssid', c.ssid], ['bssid', c.bssid]].filter(([, v]) => v && v.text).map(([k, v]) => {
        const [x, y, an] = at[k]
        const mono = k === 'bssid' && !P && x + monoW(v.text, 19) + 6 <= ap.x - 38 * ap.s - 8
        const full = String(v.text)
        const W = (mono ? monoW(full, 19) : boldW(full, 19) * 0.88) + 12
        const x0 = an === 'middle' ? x - W / 2 : x - 6
        return (
          <g key={k}>
            {glowR(x0, y - 18, W, 25, dflt(v.hi, 0), 6)}
            <rect x={x0} y={y - 16.3} width={W} height="23.2" rx="9.5" fill={SURF} />
            <Txt x={x} y={y} s={19} w={700} anchor={an} mono={mono}>{typ(full, dflt(v.p))}</Txt>
          </g>
        )
      })}
    </g>
  )
}
// the phone's pings (ClinicAir's `pings`, drawn here as dots routed through the gap between the rooms, so they never cross
// an AP's stacked name / ch / SSID / BSSID labels): VetLaptop → the gap → the AP's side → its cable → SW1 → Records and
// back; `fail` = amber dots that stop just above the laptop, with a "timed out" tag left of it
function PhonePing({ G, t, reduced, k, fail, lapK, to }) {
  if (k <= 0.001) return null
  const ap = G.aps[to]
  const lap = [mix(G.laptop.exam[0], G.laptop.waiting[0], lapK), mix(G.laptop.exam[1], G.laptop.waiting[1], lapK)]
  const wait = to === 'WaitingAP'
  const gx = wait ? 287 : 269
  const cab = (wait ? G.links.fa7 : G.links.fa4).slice().reverse()
  const air = [[lap[0] + (wait ? -30 : 30), lap[1] - 12], [gx, lap[1] - 30], [gx, ap.y], [ap.x + (wait ? -30 : 30), ap.y]]
  const u = reduced ? 0.25 : (t % 1.6) / 1.6
  if (fail > 0.5) {
    const q = clamp(u / 0.4)
    const [px, py] = pointAlong(air.slice(0, 2), 0.7 * q)
    const stopped = u >= 0.4
    return (
      <g opacity={k}>
        <circle cx={px} cy={py} r="7" fill={WARN} />
        {stopped && <TagPill x={100} y={404} text="timed out" anchor="middle" warn={1} o={1 - clamp((u - 0.85) / 0.15)} />}
      </g>
    )
  }
  const full = [...air, ...cab, G.sw, ...G.links.rec, G.rec]
  const out = u < 0.5
  const [px, py] = pointAlong(full, out ? u * 2 : 2 - u * 2)
  return <circle cx={px} cy={py} r="7" fill={PRI} opacity={k} />
}
function SsidNames({ A, P }) {
  const b = A.b, t = A.t
  const els = []
  const G = clinicAirGeo(P, 'lab32')
  const exAp = G.aps.ExamAP, waAp = G.aps.WaitingAP
  // ---- map state
  const mapDim = b === 6 ? mix(1, 0.3, A.p('third6', 0.5)) : 1
  const waO = b < 3 ? 0 : b === 3 ? fi(A, 'waitingap3', 0.4) : 1
  const fa7P = b < 3 ? 0 : b === 3 ? A.p('waitingap3', 0.6, 0, easeInOut) : 1
  const offK = b === 5 ? A.p('off5', 0.4) : 0
  const lapK = b === 5 ? A.p('moves5', 1.2, 0, easeInOut) : 0
  const lapTo = b === 5 && A.on('moves5', 0.6) ? 'WaitingAP' : 'ExamAP'
  const lapLinkP = b === 5 && A.on('moves5') ? (A.on('moves5', 0.6) ? A.p('moves5', 0.6, 0.6) : 1 - A.p('moves5', 0.4)) : 1
  const beacon = b === 0 && A.on('sec0') ? 1 : 0
  const essTint = P && b >= 3 && (b > 3 || A.on('extended3'))
  const roomsO = P && b >= 3 ? (b === 3 ? fo(A, 'extended3', 0.4) : 0) : 1
  const ssidText = P ? 'Brightwater-Staff' : 'SSID: Brightwater-Staff'
  const bssidText = P ? 'BSSID: radio\'s MAC' : 'BSSID: radio\'s MAC'
  const bssidW = P ? 'BSSID: radio\'s MAC' : 'BSSID: its radio\'s MAC'
  const exCard = {
    o: 1,
    ssid: A.on('staff0') || b > 0 ? { text: ssidText, p: b === 0 ? tp(A, 'staff0', ssidText) : 1, hi: (b === 0 ? pk(A, 'ann0', 1.2) : 0) + (b === 3 ? pk(A, 'sharing3', 1.2) : 0) } : null,
    bssid: b > 1 || (b === 1 && A.on('fortyeight1')) ? { text: bssidText, p: b === 1 ? tp(A, 'fortyeight1', bssidText) : 1 } : null,
  }
  const waCard = {
    o: waO,
    ssid: b > 3 || (b === 3 && A.on('name3')) ? { text: ssidText, p: b === 3 ? tp(A, 'name3', ssidText) : 1, hi: b === 3 ? pk(A, 'sharing3', 1.2) : 0 } : null,
    bssid: b > 3 || (b === 3 && A.on('own3')) ? { text: bssidW, p: b === 3 ? tp(A, 'own3', bssidW) : 1 } : null,
  }
  // hulls (under the labels)
  const bss1 = b === 1 ? A.p('group1', 0.5) : b > 1 ? 1 : 0
  const bss2 = b === 3 ? A.p('own3', 0.5) : b > 3 ? 1 : 0
  const ess = b === 3 ? A.p('extended3', 0.6) : b > 3 ? 1 : 0
  const H1 = P ? [30, 244, 256, 480] : [194, 236, 462, 440]
  const H2 = P ? [284, 244, 510, 480] : [636, 236, 890, 440]
  const HE = P ? [24, 204, 516, 494] : [50, 192, 910, 448]
  const under = (
    <g>
      {ess > 0.001 && essTint && <rect x={HE[0]} y={HE[1]} width={HE[2] - HE[0]} height={HE[3] - HE[1]} rx="16" fill={PRI} opacity={0.06 * ess} />}
      {ess > 0.001 && (essTint
        ? <rect x={HE[0]} y={HE[1]} width={HE[2] - HE[0]} height={HE[3] - HE[1]} rx="16" fill="none" stroke={PRI} strokeWidth="1.5" opacity={ess} />
        : <Hull rect={HE} p={ess} />)}
      {bss1 > 0.001 && <Hull rect={H1} p={bss1} glow={b === 4 ? pk(A, 'doors4', 1) : 0} />}
      {bss2 > 0.001 && <Hull rect={H2} p={bss2} glow={b === 4 ? pk(A, 'doors4', 1) : 0} />}
    </g>
  )
  const pingsK = b === 5 ? fi(A, 'pings5', 0.3) * fo(A, 'self5', 0.4) : 0
  const pingFail = b === 5 && A.on('out5') && !A.on('again5') ? 1 : 0
  const children = []
  // the BSS / ESS tags, doors
  if (!P) {
    const st = b === 1 ? fi(A, 'set1', 0.2) * fo(A, 'basic1', 0.3) : 0
    if (st > 0.001) children.push(<Lt key="sset" x={H1[2] - 10} y={H1[1] - 10} s={19} w={800} anchor="end" o={st}>{typ('service set', tp(A, 'set1', 'service set'))}</Lt>)
  } else {
    const sText = b === 1 && !A.on('basic1') ? 'service set' : 'BSS'
    const so = b === 1 ? fi(A, 'set1', 0.2) : b > 1 ? 1 : 0
    if (so > 0.001) children.push(<Lt key="sset" x={44} y={262} s={19} w={800} anchor="start" o={so}>{typ(sText, b === 1 ? (A.on('basic1') ? tp(A, 'basic1', 'BSS') : tp(A, 'set1', 'service set')) : 1)}</Lt>)
  }
  const bssTag = (k, x, y, o, p) => (o > 0.001 ? <Lt key={k} x={x} y={y} s={19} w={800} anchor={P ? 'start' : 'end'} o={o}>{typ('BSS', p)}</Lt> : null)
  if (!P) children.push(bssTag('bt1', 452, 258, b === 1 ? fi(A, 'basic1', 0.2) : b > 1 ? 1 : 0, b === 1 ? tp(A, 'basic1', 'BSS') : 1))
  children.push(bssTag('bt2', P ? 298 : 882, P ? 262 : 258, b === 3 ? fi(A, 'own3', 0.3, 0.3) : b > 3 ? 1 : 0, 1))
  if (ess > 0.001) {
    const et = P && (b > 4 || (b === 4 && A.on('bssids4'))) ? 'ESS · 1 ESSID · 2 BSSIDs' : 'ESS'
    const ep = P && b === 4 && A.on('bssids4') ? (3 + (et.length - 3) * tp(A, 'bssids4', et.slice(3))) / et.length : 1
    children.push(<Lt key="ess" x={P ? 44 : 898} y={P ? 226 : 214} s={19} w={800} anchor={P ? 'start' : 'end'} o={b === 3 ? fi(A, 'extended3', 0.3, 0.4) : 1}>{typ(et, ep)}</Lt>)
  }
  const dO = b === 4 ? fi(A, 'doors4', 0.3) : b === 5 ? fo(A, 'three5', 0.3) : 0
  if (dO > 0.001) [H1, H2].forEach((h, i) => children.push(<Door key={`door${i}`} x={P ? h[0] + 40 : i === 0 ? h[2] - 40 : h[0] + 40} y={h[3]} o={dO} s={pop(A, 'doors4')} />))
  // beacons: the tag "AP calls out"; the probe from VetLaptop
  if (b === 0) {
    const ac = fi(A, 'beacons0', 0.3)
    if (ac > 0.001) children.push(<TagPill key="calls" x={P ? 400 : 560} y={P ? 262 : 284} text="AP calls out" anchor={P ? 'middle' : 'start'} o={ac} />)
    if (A.on('probe0')) {
      const lap = G.laptop.exam
      const q = ((A.since('probe0')) % 1.4) / 1.4
      const k = A.reduced ? 0.5 : clamp(q / 0.6)
      const pO = clamp(1 - (q - 0.6) / 0.4) * fi(A, 'probe0', 0.2)
      const to = [exAp.x, exAp.y + (P ? 40 : 46)]
      const [px, py] = P ? [mix(lap[0] + 60, 340, k), mix(lap[1] - 8, lap[1] - 24, k)] : [mix(lap[0], to[0], k * 0.7), mix(lap[1] - 20, to[1] + 20, k * 0.7)]
      children.push(<ProbeChip key="probe" x={px} y={py} text={P ? '? device asks' : null} o={pO} />)
      if (!P) children.push(<TagPill key="asks" x={200} y={352} text="device asks" anchor="end" o={fi(A, 'probe0', 0.3)} />)
    }
  }
  // b2: the hover pop-up in the empty waiting room
  if (b === 2) {
    const ptO = fi(A, 'hover2', 0.3)
    const pp = A.p('hover2', 0.5, 0, easeInOut)
    children.push(<Pointer key="ptr" x={mix(P ? 230 : 440, exAp.x + 6, pp)} y={mix(P ? 330 : 380, exAp.y + 4, pp)} o={ptO} />)
    const pu = fi(A, 'radio2', 0.3)
    if (pu > 0.001) {
      const box = P ? [288, 236, 508, 402] : [520, 236, 884, 362]
      const ln = P
        ? [['radio2', 'Port 0 · Ethernet', 258], ['radio2', 'MAC …', 284], ['different2', '≠', 310], ['different2', 'Port 1 · radio', 336], ['different2', 'MAC …', 362], ['networks2', 'survey app', 388]]
        : [['radio2', 'Port 0 · Ethernet · MAC …', 268], ['different2', '≠', 294], ['different2', 'Port 1 · radio · MAC …', 320], ['networks2', 'survey app', 350]]
      const g = [<rect key="bx" x={box[0]} y={box[1]} width={box[2] - box[0]} height={box[3] - box[1]} rx="12" fill={SURF} stroke={PRI} strokeWidth="2" />]
      ln.forEach(([k, text, y], i) => {
        const o2 = fi(A, k, 0.3, k === 'different2' && text !== '≠' ? 0.2 : 0)
        if (o2 <= 0.001) return
        const isMac2 = P ? i === 4 : i === 2
        const x = box[0] + 16
        const macX = x + boldW(P ? '' : 'Port 1 · radio · ', 19) * 0.95
        const glw = isMac2 ? pk(A, 'addr2', 1.2) + fi(A, 'addr2', 0.3) * 0.4 : 0
        if (text === 'survey app') {
          g.push(<g key={i} opacity={o2}><g transform={`translate(${x + 12} ${y - 6})`}><rect x="-11" y="-12" width="22" height="24" rx="3" fill="none" stroke={PRI} strokeWidth="2" />{[-5, 0, 5].map(d => <line key={d} x1="-6" y1={d} x2="6" y2={d} stroke={PRI} strokeWidth="1.8" />)}</g><Txt x={x + 32} y={y} s={19} w={700} anchor="start">survey app</Txt></g>)
          return
        }
        const full = isMac2 && A.on('survey2') ? `${text} = BSSID` : text
        g.push(<g key={i} opacity={o2}>{glw > 0.001 && <rect x={macX - 4} y={y - 19} width={boldW('MAC …', 19) + 8} height="26" rx="6" fill={WARN} opacity={0.35 * clamp(glw)} />}<Txt x={x} y={y} s={19} w={text === '≠' ? 900 : 700} anchor="start">{typ(full, isMac2 && A.on('survey2') ? (text.length + 8 * tp(A, 'survey2', ' = BSSID')) / full.length : 1)}</Txt></g>)
      })
      children.push(<g key="pop" opacity={pu} data-obj="pop-up">{g}</g>)
    }
  }
  // b3: the WPA2 padlock (desktop chip on the shared wall; phone a padlock beside each SSID pill)
  if (b === 3 || b === 4) {
    const lk = b === 3 ? fi(A, 'security3', 0.3) : fo(A, 'bssids4', 0.3)
    if (lk > 0.001) {
      if (!P) children.push(<LockChip key="lock" x={480} y={420} text="same WPA2 password" o={lk} />)
      else [150, 400].forEach((x, i) => children.push(<StoryGlyph key={`lk${i}`} kind="padlock" x={x + 104} y={348} s={0.7} o={lk} />))
    }
  }
  // b4: roaming tag and the dotted arrow
  if (b === 4 || b === 5) {
    const ro = b === 4 ? fi(A, 'roaming4', 0.3) : fo(A, 'three5', 0.3)
    if (ro > 0.001) children.push(<TagPill key="roam" x={P ? 302 : 480} y={P ? 404 : 372} text="roaming" anchor="middle" o={ro} />)
    const ao = b === 4 ? fi(A, 'moves4', 0.2) : fo(A, 'three5', 0.3)
    if (ao > 0.001) {
      const [a, z] = [G.laptop.exam, G.laptop.waiting]
      children.push(<Arw key="rarr" pts={[[a[0] + 40, a[1]], [z[0] - 40, z[1]]]} p={b === 4 ? A.p('moves4', 0.8) : 1} o={ao} dash="4 6" w={2.6} />)
    }
  }
  // b5: what stays the same, what changes; autonomous APs
  if (b === 5) {
    const ok1 = A.on('again5') ? clamp(1 - (A.since('again5') - 1.5) / 0.4) * fi(A, 'again5', 0.2) : 0
    const lp = [mix(G.laptop.exam[0], G.laptop.waiting[0], lapK), mix(G.laptop.exam[1], G.laptop.waiting[1], lapK)]
    if (ok1 > 0.001) children.push(<OkDisc key="ok1" x={lp[0] + 40} y={lp[1] - 26} o={ok1} />)
    // «autonomous»: the same / changes notes step aside (desktop and phone) for the autonomous note
    const chipsO = fo(A, 'auto5', 0.4)
    if (!P && chipsO > 0.001) {
      const rows = [['same5', 'SSID =', 316, 0], ['same5', 'IP =', 342, 0.3], ['same5', 'gateway =', 368, 0.6], ['bssid5', 'BSSID ≠', 394, 0], ['six5', 'ch 1 → 6', 420, 0]]
      rows.forEach(([k, text, y, d], i) => {
        const o2 = fi(A, k, 0.3, d)
        if (o2 <= 0.001) return
        const warn = i >= 3
        const w = boldW(text, 19) + 14
        children.push(<g key={`s${i}`} opacity={o2 * chipsO}>{warn && <rect x={503} y={y - 20} width={w} height="27" rx="7" fill={SURF} stroke={WARN} strokeWidth="2.2" />}<Lt x={510} y={y} s={19} w={800} anchor="start">{text}</Lt></g>)
      })
    } else if (chipsO > 0.001) {
      const l1 = 'same: SSID · IP · gateway'
      const l2 = A.on('six5') ? 'changes: BSSID · ch 1 → 6' : 'changes: BSSID'
      if (A.on('same5')) children.push(<Lt key="p1" x={40} y={516} s={19} w={800} anchor="start" o={chipsO}>{typ(l1, tp(A, 'same5', l1))}</Lt>)
      if (A.on('bssid5')) children.push(<Lt key="p2" x={40} y={542} s={19} w={800} anchor="start" o={chipsO}>{typ(l2, A.on('six5') ? (14 + 11 * tp(A, 'six5', ' · ch 1 → 6')) / l2.length : tp(A, 'bssid5', l2))}</Lt>)
    }
    // gears on each AP
    const gO = fi(A, 'self5', 0.3)
    if (gO > 0.001) [exAp, waAp].forEach((ap, i) => children.push(<g key={`gear${i}`} opacity={clamp(gO * 1.2 - 0.3 * i)}><circle cx={ap.x - (P ? 30 : 38)} cy={ap.y - (P ? 22 : 26)} r="13" fill={SURF} /><StoryGlyph kind="gear" x={ap.x - (P ? 30 : 38)} y={ap.y - (P ? 22 : 26)} s={0.65} /></g>))
    // the autonomous note: desktop ONE pill under the map (where the lab strip was), growing phrase by phrase
    const al = [['auto5', 'autonomous: set up one by one'], ['thirty5', 'fine for 3, painful for 30'], ['alt5', '(next class)']]
    if (!P) {
      const at = growT(A, [['auto5', 'autonomous: one by one'], ['thirty5', 'autonomous: one by one · fine for 3, painful for 30'], ['alt5', 'autonomous: one by one · fine for 3, painful for 30 · next class']])
      if (at.i >= 0) els.push(<TagPill key="auto" x={480} y={478} text={at.text} p={at.p} w={Math.round(boldW('autonomous: one by one · fine for 3, painful for 30 · next class')) + 24} anchor="middle" o={fi(A, 'auto5', 0.3, 0.2)} />)
    } else {
      if (A.on('auto5', 0.4)) children.push(<Lt key="al0" x={40} y={516} s={19} w={800} anchor="start">{typ(al[0][1], tp(A, 'auto5', al[0][1], 0.4))}</Lt>)
      const l2 = A.on('alt5') ? 'fine for 3, painful for 30 (next class)' : 'fine for 3, painful for 30'
      if (A.on('thirty5')) children.push(<Lt key="al1" x={40} y={540} s={19} w={800} anchor="start">{typ(l2, A.on('alt5') ? (26 + 13 * tp(A, 'alt5', ' (next class)')) / l2.length : tp(A, 'thirty5', l2))}</Lt>)
    }
  }
  if (b === 6 && !P) {
    const lo = fo(A, 'third6', 0.3)
    if (lo > 0.001) els.push(<TagPill key="auto" x={480} y={478} text="autonomous: one by one · fine for 3, painful for 30 · next class" anchor="middle" o={lo} />)
  }
  if (b === 6 && P) {
    const lo = fo(A, 'third6', 0.3)
    if (lo > 0.001) children.push(<g key="al" opacity={lo}><Lt x={40} y={516} s={19} w={800} anchor="start">autonomous: set up one by one</Lt><Lt x={40} y={540} s={19} w={800} anchor="start">fine for 3, painful for 30 (next class)</Lt></g>)
  }
  const portTags = { fa4: { o: 1 }, fa7: { o: waO, p: fa7P } }
  const chPulse = b === 5 ? pk(A, 'six5', 1) : 0
  els.push(
    <ClinicAir key="map" P={P} t={t} reduced={A.reduced} layout="lab32" o={mapDim} under={under}
      rooms={{ exam: { o: roomsO }, waiting: { o: roomsO } }}
      links={{ fa7: { o: waO, p: fa7P, hi: b === 3 ? pk(A, 'wired3', 1, 0.3) : b === 5 ? pk(A, 'self5', 0.8, 0.4) : 0, flow: b === 3 && A.on('wired3') ? fo(A, 'extended3', 0.3) : 0, dir: -1 }, fa4: { hi: b === 3 ? pk(A, 'wired3', 1) : b === 5 ? pk(A, 'self5', 0.8) : 0, flow: b === 3 && A.on('wired3') ? fo(A, 'extended3', 0.3) : 0, dir: -1 } }}
      portTags={portTags}
      aps={{
        ExamAP: { arcs: 1, cell: {}, ch: { text: 'ch 1' }, beacon, hi: b === 1 ? pk(A, 'radio1', 1) : 0, off: b === 6 ? 0 : offK },
        WaitingAP: { o: waO, arcs: 1, cell: { rx: P ? 116 : 146, p: b === 3 ? A.p('six3', 0.8, 0, easeInOut) : b > 3 ? 1 : 0 }, ch: { text: 'ch 6', o: b === 3 ? fi(A, 'six3', 0.3) : b > 3 ? 1 : 0, warn: chPulse > 0.3 ? 1 : 0, hi: chPulse } },
      }}
      nodes={{ VetLaptop: { hi: b === 0 ? pk(A, 'dev0', 1.2) : 0 } }}
      laptop={{ k: lapK, to: lapTo, linkO: 1, linkP: lapLinkP, bars: 1 }}
      pings={P ? 0 : pingsK} pingFail={pingFail}>
      <NameCard P={P} G={G} rid="exam" c={exCard} />
      <NameCard P={P} G={G} rid="waiting" c={waCard} />
      {P && <PhonePing G={G} t={t} reduced={A.reduced} k={pingsK} fail={pingFail} lapK={lapK} to={lapTo} />}
      {children}
    </ClinicAir>,
  )
  // ---- the definitions (desktop top-left; phone lower band)
  const defO = P ? (b <= 4 ? 1 : b === 5 ? fo(A, 'three5', 0.3) : 0) : (b === 6 ? 1 : 1)
  if (defO > 0.001) {
    const dl = growT(A, [['identifier0', 'SSID = the network\'s name'], ['thirtytwo0', 'SSID = the network\'s name (≤ 32)']])
    const at = i => (P ? [40, 516 + 24 * i] : [40, 96 + 26 * i])
    const g = []
    if (dl.i >= 0) {
      const ev = b === 3 ? pk(A, 'everyday3', 1.2) : 0
      g.push(<g key="d0">{glowR(at(0)[0] - 4, at(0)[1] - 19, boldW('SSID', 19) + 6, 26, ev, 6)}<Lt x={at(0)[0]} y={at(0)[1]} s={19} w={800} anchor="start">{typ(dl.text, b === 0 ? dl.p : 1)}</Lt></g>)
    }
    const slots = [['bssid1', 'BSSID = one radio\'s network'], ['essid3', 'ESSID = one name, many APs']]
    if (b > 1 || (b === 1 && A.on('identifiers1'))) slots.forEach(([k, text], i) => {
      const shown = A.on(k) ? typ(text, tp(A, k, text)) : '· ?'
      g.push(<Lt key={`d${i + 1}`} x={at(i + 1)[0]} y={at(i + 1)[1]} s={19} w={800} anchor="start" fill={A.on(k) ? PRI : SEC}>{shown}</Lt>)
    })
    els.push(<g key="defs" opacity={defO * mapDim}>{g}</g>)
  }
  // the count chip (desktop)
  if (!P && b >= 4) {
    const cO = b === 4 ? fi(A, 'bssids4', 0.3) : b === 5 ? 1 : fo(A, 'third6', 0.3)
    if (cO > 0.001) els.push(<TagPill key="cnt" x={40} y={174} text="1 ESSID · 2 BSSIDs" p={b === 4 ? tp(A, 'bssids4', '1 ESSID · 2 BSSIDs') : 1} anchor="start" o={cO} />)
  }
  // ---- the LabStrip (b2 step 1; b5 step 3)
  const lsO = b === 2 ? fi(A, 'lab2', 0.3) : b === 3 ? fo(A, 'waitingap3', 0.3) : b === 5 ? fi(A, 'three5', 0.3) * (P ? 1 : fo(A, 'auto5', 0.3)) : b === 6 && P ? fo(A, 'third6', 0.3) : 0
  if (lsO > 0.001) {
    const step3 = b >= 5
    const text = step3 ? 'step 3 · roam' : 'step 1 · name, channel, BSSID'
    const sub = step3 ? (P ? 'ping -t 192.168.10.10 · ExamAP radio off' : 'ping -t 192.168.10.10, ExamAP radio off') : 'hover ExamAP: Port 1 = the radio'
    const subP = step3 ? (b === 5 ? tp(A, 'off5', sub) : 1) : (b === 2 ? tp(A, 'radio2', sub) : 1)
    els.push(<LabStrip key="ls" P={P} y={P ? 576 : 452} lab={32} text={text} p={b === 2 ? tp(A, 'lab2', `Lab 32 · ${text}`) : b === 5 ? tp(A, 'three5', `Lab 32 · ${text}`) : 1} sub={sub} subP={subP} o={lsO} />)
  }
  // ---- b6: the IBSS card
  if (b === 6) {
    const cO = fi(A, 'third6', 0.4, 0.2)
    if (cO > 0.001) {
      const box = P ? [24, 466, 516, 640] : [560, 110, 900, 296]
      const g = [<Card key="c" box={box} />]
      const L = P ? { t: [40, 492], l1: [100, 560], l2: [250, 560], ib: [175, 526], ap: [380, 556], ch: [270, 616], nt: [500, 492] } : { t: [580, 138], l1: [630, 200], l2: [790, 200], ib: [710, 166], ap: [850, 200], ch: [730, 268], nt: [884, 138] }
      const ad = fi(A, 'ad6', 0.3)
      if (ad > 0.001) g.push(<Lt key="t" x={L.t[0]} y={L.t[1]} s={19} w={800} anchor="start" fill={SEC} o={ad}>ad hoc</Lt>)
      const ind = fi(A, 'independent6', 0.4)
      if (ind > 0.001) {
        const mx = (L.l1[0] + L.l2[0]) / 2
        g.push(<g key="ib" opacity={ind}>
          <Client P={P} kind="laptop" x={L.l1[0]} y={L.l1[1]} t={t} reduced={A.reduced} to={[L.l2[0], L.l2[1]]} toPad={36} fromPad={36} flow={1} />
          <Client P={P} kind="laptop" x={L.l2[0]} y={L.l2[1]} t={t} reduced={A.reduced} />
          <TagPill x={mx} y={L.ib[1]} text="IBSS" anchor="middle" />
        </g>)
      }
      const po = fi(A, 'point6', 0.3)
      if (po > 0.001) g.push(<g key="gap" opacity={po}><Dev type="ap" x={L.ap[0]} y={L.ap[1]} s={P ? 0.6 : 0.6} ghost={1} /><XBadge x={L.ap[0]} y={L.ap[1]} s={0.6} tone="neutral" /></g>)
      const rd = fi(A, 'random6', 0.3)
      if (rd > 0.001) g.push(<TagPill key="rnd" x={L.ch[0]} y={L.ch[1]} text="BSSID: random (first device)" p={tp(A, 'random6', 'BSSID: random (first device)')} anchor="middle" o={rd} />)
      const nt = fi(A, 'minutes6', 0.3)
      if (nt > 0.001) g.push(<Lt key="nt" x={L.nt[0]} y={L.nt[1]} s={19} w={700} anchor="end" o={nt}>→ network types</Lt>)
      els.push(<g key="ibss" opacity={cO}>{g}</g>)
    }
  }
  // ---- the top lane: "halfway"; the tracker
  const hw = b === 0 ? pass(A, 'halfway0', 2.5) : 0
  if (hw > 0.001) els.push(<TopChip key="half" P={P} text="halfway" o={hw} />)
  const pu = b === 0 ? [0, 1, 2].map(i => pk(A, 'num0', 0.6, 0.3 * i)) : []
  els.push(<Tracker key="tr" A={A} P={P} done={3} teach={3} teachKey={b === 0 ? 'dec13' : undefined} pulse={pu} laneO={P ? 1 - hw : 1} />)
  return <g>{els}</g>
}

// ====================================================================================================================
// 14 · multi — One access point, several names (multi-ssid)
// ====================================================================================================================
// BssidGrid: two SSIDs (columns) × two radios (rows) = four BSSID cells, and the formula under it
function bssidGeo(P) {
  return P
    ? { cx: [314, 438], headY: 150, rowY: [200, 250], rowX: 250, cw: 96, ch: 36, fs: 19, formula: [[270, 404], [270, 430]] }
    : { cx: [560, 760], headY: 170, rowY: [230, 300], rowX: 470, cw: 150, ch: 44, fs: 20, formula: [[660, 360]] }
}
function BssidGrid({ P, o = 1, heads = ['Staff', 'Guest'], headO = [1, 1], rowLabels = [], rowO = [1, 1], rowHi = [0, 0], cells = [], formula, dim = 0 }) {
  if (o <= 0.001) return null
  const G = bssidGeo(P)
  const els = []
  heads.forEach((h, i) => { if (dflt(headO[i]) > 0.001) els.push(<Txt key={`h${i}`} x={G.cx[i]} y={G.headY} s={P ? 19 : 20} w={800} o={headO[i]}>{h}</Txt>) })
  G.rowY.forEach((y, r) => {
    const hi = dflt(rowHi[r], 0)
    if (hi > 0.001) els.push(<rect key={`rh${r}`} x={G.cx[0] - G.cw / 2 - 8} y={y - G.ch / 2 - 6 - 7} width={G.cx[1] - G.cx[0] + G.cw + 16} height={G.ch + 12} rx="10" fill={WARN} opacity={0.3 * clamp(hi)} />)
    if (rowLabels[r] && dflt(rowO[r]) > 0.001) els.push(<Lt key={`rl${r}`} x={G.rowX} y={y} s={P ? 19 : 20} w={800} anchor="end" o={rowO[r]}>{rowLabels[r]}</Lt>)
    G.cx.forEach((x, c) => {
      const cell = cells[r * 2 + c] || {}
      const co = dflt(cell.o, 0)
      els.push(<rect key={`b${r}${c}`} x={x - G.cw / 2} y={y - G.ch / 2 - 7} width={G.cw} height={G.ch} rx="8" fill={SURF} stroke={co > 0.5 ? PRI : SEC} strokeWidth="2" strokeDasharray={co > 0.5 ? undefined : '6 5'} opacity={dflt(headO[c]) * dflt(rowO[r])} />)
      if (co > 0.001 && cell.text) els.push(<Txt key={`c${r}${c}`} x={x} y={y} s={G.fs} w={700} mono o={co}>{typ(cell.text, dflt(cell.p))}</Txt>)
    })
  })
  if (formula && dflt(formula.o) > 0.001) {
    const lines = P ? ['2 names × 2 radios', '= 4 BSSIDs'] : [formula.text]
    const total = lines.join('').length
    const shown = Math.round(total * clamp(dflt(formula.p)))
    lines.forEach((l, i) => {
      const before = lines.slice(0, i).join('').length
      const t = l.slice(0, Math.max(0, shown - before))
      if (t) els.push(<Txt key={`f${i}`} x={G.formula[i][0]} y={G.formula[i][1]} s={P ? 19 : 20} w={800} o={formula.o}>{t}</Txt>)
    })
  }
  return <g opacity={o * (1 - 0.6 * clamp(dim))} data-obj="bssid grid">{els}</g>
}
function MultiSsid({ A, P }) {
  const b = A.b, t = A.t
  const els = []
  const [ax, ay] = P ? [90, 170] : [200, 270]
  // ---- the dual-band AP
  const nameO = b === 2 ? fo(A, 'wired2', 0.4) : 1
  const rowGlow = r => (b === 1 ? (r === 0 ? pk(A, 'f24', 1.4) : pk(A, 'five1', 1.4)) : 0)
  els.push(<ApCell key="ap" P={P} x={ax} y={ay} t={t} reduced={A.reduced} arcs={b === 0 ? fi(A, 'several0', 0.4) : 1} radios={2} radiosDx={P ? 34 : 40}
    radioTabs={{ a: { hi: rowGlow(0) }, b: { hi: rowGlow(1) } }}
    name={P ? 'dual-band AP' : 'one dual-band AP'} nameAt={P ? [90, 208] : undefined} nameO={nameO} />)
  // ---- the base chip
  const baseO = b === 0 ? fi(A, 'base0', 0.3) : b === 1 ? 1 : b === 2 ? fo(A, 'wired2', 0.4) : 0
  if (baseO > 0.001) {
    const full = A.on('digits0') || b > 0 ? 'base 00:1a:2b:3c:4d:??' : 'base 00:1a:2b:3c:4d'
    const dp = b === 0 ? (A.on('digits0') ? 1 : tp(A, 'base0', full)) : 1
    const dg = b === 0 && A.on('digits0') ? fi(A, 'digits0', 0.3) * (0.5 + 0.5 * pk(A, 'digits0', 1)) + 0.2 : b === 1 ? 0.3 : 0
    const cw = 19 * 0.6
    if (!P) {
      const x0 = ax - monoW('base 00:1a:2b:3c:4d:??', 19) / 2
      els.push(<g key="base" opacity={baseO}>
        {A.on('digits0') && <rect x={x0 + 19 * cw - 3} y={360 - 18} width={3 * cw + 6} height="25" rx="5" fill={WARN} opacity={0.4 * clamp(dg)} />}
        <Lt x={x0} y={360} s={19} w={700} anchor="start" mono>{typ(full, dp)}</Lt>
      </g>)
    } else {
      const l2 = full.slice(5)
      els.push(<g key="base" opacity={baseO}>
        {A.on('digits0') && <rect x={30 + 14 * cw - 3} y={290 - 18} width={3 * cw + 6} height="25" rx="5" fill={WARN} opacity={0.4 * clamp(dg)} />}
        <Lt x={30} y={264} s={19} w={800} anchor="start">base</Lt>
        <Lt x={30} y={290} s={19} w={700} anchor="start" mono>{typ(l2, dp)}</Lt>
      </g>)
    }
  }
  // ---- the grid
  const cellsT = ['…:10', '…:11', '…:18', '…:19']
  const cells = cellsT.map((text, i) => ({ text, o: b === 1 ? fi(A, 'four1', 0.25, 0.3 * i) : b > 1 ? 1 : 0, p: b === 1 ? A.p('four1', 0.35, 0.3 * i, lin) : 1 }))
  const rowL = P ? ['2.4 GHz', '5 GHz'] : ['2.4 GHz radio', '5 GHz radio']
  const rO = b === 0 ? fi(A, 'radio0', 0.3) : 1
  els.push(<BssidGrid key="grid" P={P} headO={[b === 0 ? fi(A, 'staff0', 0.3) : 1, b === 0 ? fi(A, 'guest0', 0.3) : 1]} rowLabels={rowL} rowO={[rO, rO]} rowHi={[rowGlow(0), rowGlow(1)]} cells={cells}
    formula={{ text: '2 names × 2 radios = 4 BSSIDs', o: b === 1 ? fi(A, 'times1', 0.2) : b > 1 ? 1 : 0, p: b === 1 ? tp(A, 'times1', '2 names × 2 radios = 4 BSSIDs') : 1 }}
    dim={b === 2 ? A.p('beacons2', 0.5) : 0} />)
  const tagO = b === 0 ? fi(A, 'radio0', 0.3, 0.3) : b === 1 ? 1 : b === 2 ? fo(A, 'wired2', 0.4) : 0
  if (tagO > 0.001) els.push(<Lt key="per" x={P ? 270 : 660} y={P ? 326 : 334} s={19} w={700} fill={SEC} o={tagO}>one per SSID, per radio</Lt>)
  // ---- b2: the wired side (each SSID → its own VLAN)
  if (b === 2) {
    const wO = fi(A, 'wired2', 0.3, 0.2) * fo(A, 'beacons2', 0.4)
    if (wO > 0.001) {
      const [sx, sy] = P ? [90, 330] : [200, 440]
      const cy0 = P ? 280 : ay + 30
      const cp = A.p('wired2', 0.6, 0.2)
      const g = [<line key="cab" x1={sx} y1={cy0} x2={sx} y2={mix(cy0, sy - 16, cp)} stroke={SEC} strokeWidth="3" />]
      g.push(<Dev key="sw" type="switch" x={sx} y={sy} s={P ? 0.5 : 0.6} t={t} reduced={A.reduced} o={clamp(cp * 2 - 1)} />)
      const vO = fi(A, 'vlan2', 0.3)
      if (vO > 0.001) {
        if (!P) {
          ;[['Staff → staff VLAN', 430], ['Guest → guest VLAN', 470]].forEach(([text, y], i) => {
            g.push(<g key={`v${i}`} opacity={clamp(vO * 1.3 - 0.3 * i)}><line x1={sx + 34} y1={sy} x2={248} y2={y} stroke={SEC} strokeWidth="2" /><TagPill x={250} y={y} text={text} anchor="start" /></g>)
          })
          g.push(<XBadge key="vx" x={470} y={450} s={0.6} o={fi(A, 'apart2', 0.3)} tone="neutral" />)
          const nx = fi(A, 'next2', 0.3)
          if (nx > 0.001) g.push(<Lt key="nx" x={500} y={457} s={19} w={700} anchor="start" fill={SEC} o={nx}>(next class)</Lt>)
        } else {
          const G = bssidGeo(P)
          ;[['staff VLAN', G.cx[0], G.cx[0], 330], ['guest VLAN', G.cx[1], 428, 370]].forEach(([text, x, cx, y], i) => {
            g.push(<g key={`v${i}`} opacity={clamp(vO * 1.3 - 0.3 * i)}><line x1={x} y1={262} x2={x} y2={y - 16} stroke={SEC} strokeWidth="2" /><TagPill x={cx} y={y} text={text} anchor="middle" /></g>)
          })
          g.push(<XBadge key="vx" x={398} y={330} s={0.55} o={fi(A, 'apart2', 0.3)} tone="neutral" />)
          const nx = fi(A, 'next2', 0.3)
          if (nx > 0.001) g.push(<Lt key="nx" x={140} y={378} s={19} w={700} anchor="start" fill={SEC} o={nx}>(next class)</Lt>)
        }
      }
      els.push(<g key="wired" opacity={wO}>{g}</g>)
    }
    // the beacon airtime lane
    const lO = fi(A, 'beacons2', 0.4, 0.3)
    if (lO > 0.001) {
      const ln = P ? [40, 500] : [120, 840]
      const per = (ln[1] - ln[0]) / 3
      const n5 = A.p('five2', 0.6, 0, lin)
      const sw = P ? 6 : 10, gap = 2
      const blocks = []
      for (let k = 0; k < 3; k++) {
        const x0 = ln[0] + 3 + k * per
        for (let j = 0; j < 5; j++) {
          const o2 = j === 0 ? 1 : clamp(n5 * 5 - (j - 1))
          if (o2 > 0.001) blocks.push({ x: x0 + j * (sw + gap), dur: sw / 60, o: o2 * lO, hi: k === 0 ? pk(A, 'five2', 1, 0.6) : 0 })
        }
      }
      const chunk = 5 * sw + 4 * gap
      const brO = fi(A, 'five2', 0.3, 0.6)
      const air = A.on('airtime2')
      const bracket = brO > 0.001 ? { o: brO, from: ln[0] + 3, to: ln[0] + 3 + chunk, text: air && !P ? 'airtime spent on names' : 'beacons', tx: P || air ? ln[0] : undefined, tanchor: P || air ? 'start' : undefined } : undefined
      const leftO = fi(A, 'airtime2', 0.3)
      els.push(<AirtimeLane key="lane" P={P} layout="strip" o={lO} blocks={blocks} bracket={bracket}
        note={leftO > 0.001 ? (P ? { text: 'left for data', o: leftO, at: [500, 540, 'end'] } : { text: 'left for data', o: leftO, at: [ln[0] + 3 + chunk + (per - chunk) / 2, 472, 'middle'] }) : undefined}>
        {P && leftO > 0.001 && <Lt x={40} y={540} s={19} w={800} anchor="start" o={leftO}>airtime spent on names</Lt>}
        {!A.on('five2') && <Lt x={ln[0] + 3 + sw + 10} y={P ? 497 : 472} s={19} w={700} anchor="start" fill={SEC} o={lO}>beacon</Lt>}
      </AirtimeLane>)
    }
  }
  els.push(<Tracker key="tr" A={A} P={P} done={3} teach={3} />)
  return <g>{els}</g>
}

// ====================================================================================================================
// 15 · scan — Reading a scan (scan-read)
// ====================================================================================================================
const SCAN_ROWS = [
  { ssid: 'Brightwater-Staff', bssid: '00:1a:2b:3c:4d:10', ch: '1' },
  { ssid: 'Brightwater-Staff', bssid: '00:1a:2b:3c:4d:18', ch: '44' },
  { ssid: 'Brightwater-Guest', bssid: '00:1a:2b:3c:4d:11', ch: '1' },
  { ssid: 'Brightwater-Staff', bssid: '00:1a:2b:5e:6f:10', ch: '6' },
]
// a coffee cup (the café)
const Cafe = ({ x, y, o = 1 }) => (o > 0.001
  ? <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" data-obj="cafe"><path d="M -16 -6 L -14 16 L 10 16 L 12 -6 Z" fill={SURF} /><path d="M 12 0 A 6 6 0 0 1 12 12" /><path d="M -8 -12 Q -4 -17 -8 -22 M 0 -12 Q 4 -17 0 -22" strokeWidth="2" /><path d="M -22 20 L 18 20" /></g>
  : null)
function ScanRead({ A, P }) {
  const b = A.b, t = A.t
  const els = []
  const G = P ? null : { rowY: n => 184 + 52 * n }
  const cw = P ? 19 * 0.6 : 20 * 0.6
  const bx = P ? 40 : 390
  const l2 = n => 212 + 100 * n
  // ---- table state
  const tableO = b === 6 ? mix(1, 0.3, A.p('mistake6', 0.5)) : b === 7 ? 0.3 * fo(A, 'decision7', 0.4) + fi(A, 'decision7', 0.4, 0.2) : 1
  const rowsP = SCAN_ROWS.map((_, i) => (b === 0 ? A.p('four0', 0.5, 0.3 * i, lin) : 1))
  const rowsO = SCAN_ROWS.map((_, i) => (b === 0 ? fi(A, 'four0', 0.15, 0.3 * i) : 1))
  const rowHi = [0, 0, 0, 0]
  const add = (i, v) => { rowHi[i] = Math.max(rowHi[i], v) }
  if (b === 1) {
    ;[0, 1, 3].forEach((r, j) => add(r, pk(A, 'staff1', 0.7, 0.35 * j)))
    add(2, pk(A, 'guest1', 0.9))
    ;[0, 1, 3].forEach(r => add(r, pk(A, 'three1b', 1.2)))
  }
  if (b === 3) { [0, 1, 2].forEach(r => add(r, pk(A, 'three3', 1.2))); add(3, pk(A, 'fourth3', 1.2)) }
  if (b === 4) [0, 1, 2].forEach(r => add(r, pk(A, 'three4', 1.2)))
  const colHi = {}
  if (b === 0) colHi.ssid = fi(A, 'column0', 0.4)
  if (b === 1 || b === 2) colHi.ssid = 1
  if (b === 3) { colHi.ssid = fo(A, 'bssid3', 0.4); colHi.bssid = fi(A, 'bssid3', 0.4) * (0.6 + 0.4 * pk(A, 'str3', 1)) * fo(A, '#4', 0.01) }
  if (b === 4) colHi.ch = fi(A, 'channel4', 0.4) * fo(A, 'four4', 0.6, 0.6)
  const cellHi = []
  if (b === 4) {
    cellHi.push([2, 'band', 0])
  }
  if (b === 5) [0, 1, 3].forEach(r => cellHi.push([r, 'ssid', pk(A, 'essid5', 1.6)]))
  // prefixes (the first five pairs), suffixes (the last pair)
  let prefix, suffix
  if (b === 3) {
    const pO = Math.max(fi(A, 'pairs3', 0.3), pk(A, 'trick3', 1))
    prefix = { k: 'bssid', n: 14, o: pO, solid: A.on('base3') ? 1 : 0 }
  }
  if (b > 3) prefix = { k: 'bssid', n: 14, o: 0.6, solid: 1 }
  if (b === 4) suffix = { k: 'bssid', n: 2, o: fi(A, 'last4', 0.3), rows: [0, 1, 2] }
  // derived columns
  const bandVals = ['2.4', '5', '2.4', '2.4']
  const bandO = b < 4 ? [0, 0, 0, 0] : b === 4 ? [fi(A, 'four4', 0.3), fi(A, 'fortyfour4', 0.3), fi(A, 'again4', 0.3), 0] : [1, 1, 1, b === 5 ? fi(A, 'six5', 0.3) : 1]
  const bandHi = b === 4 ? [0, 0, pk(A, 'only4', 1.2), 0] : b === 5 ? [pk(A, 'radios5', 1.2), 0, 0, pk(A, 'radios5', 1.2)] : [0, 0, 0, 0]
  const apVals = ['AP 1', 'AP 1', 'AP 1', 'AP 2']
  let apO = [0, 0, 0, 0]
  if (P) {
    if (b === 3) apO = [fi(A, 'four3', 0.3), fi(A, 'four3', 0.3), fi(A, 'four3', 0.3), fi(A, 'second3', 0.3)]
    else if (b > 3) apO = [1, 1, 1, 1]
  } else {
    if (b === 3) apO = [0, 1, 2, 3].map(i => fi(A, 'habit3', 0.3, 0.2 * i))
    else if (b > 3) apO = [1, 1, 1, 1]
  }
  const apHi = P && b === 3 ? [0, 1, 2, 3].map(() => pk(A, 'habit3', 1.2)) : [0, 0, 0, 0]
  const derived = P
    ? [{ k: 'band', head: 'Band', vals: bandVals, valO: bandO, hi: bandHi }, { k: 'ap', head: 'AP', vals: apVals, valO: apO, hi: apHi }]
    : [{ k: 'band', head: 'Band', o: b >= 4 ? (b === 4 ? fi(A, 'four4', 0.3) : 1) : 0, vals: bandVals, valO: bandO, hi: bandHi }, { k: 'ap', head: 'AP', o: b >= 3 ? (b === 3 ? fi(A, 'habit3', 0.3) : 1) : 0, vals: apVals, valO: apO, hi: apHi }]
  // brackets (desktop "AP 1" / "AP 2"; phone "1 ESSID" on cards 1, 2 and 4 for 2.5 s)
  const brackets = []
  if (!P) {
    const b1 = b === 3 ? fi(A, 'four3', 0.3) : b > 3 ? 1 : 0
    if (b1 > 0.001) brackets.push({ rows: [0, 2], text: 'AP 1', o: b1, p: b === 3 ? A.p('four3', 0.5) : 1 })
    const b2 = b === 3 ? fi(A, 'second3', 0.3) : b > 3 ? 1 : 0
    if (b2 > 0.001) brackets.push({ rows: [3, 3], text: 'AP 2', o: b2, p: b === 3 ? A.p('second3', 0.5) : b === 5 && A.on('sec5') ? A.p('sec5', 0.4) : 1 })
  } else if (b === 5) {
    const eo = pass(A, 'essid5', 2.5)
    if (eo > 0.001) { brackets.push({ rows: [0, 1], text: '1 ESSID', o: eo }); brackets.push({ rows: [3, 3], text: '1 ESSID', o: eo }) }
  }
  const ghostO = b === 4 ? fi(A, 'both4', 0.4) : b === 5 ? (P ? fo(A, 'bssids5', 0.3) : 1) : b > 5 ? (P ? 0 : 1) : 0
  const rows = SCAN_ROWS.map((r, i) => ({ cells: r, o: rowsO[i], p: rowsP[i], hi: rowHi[i] }))
  // overlays drawn inside the table: the "5e:6f" outline, the last-pair boxes, the "(typical pattern)" tag
  const ov = []
  const lineY = i => (P ? l2(i) : G.rowY(i))
  if (b === 3 && A.on('five3')) {
    const y = lineY(3)
    const k56 = fi(A, 'five3', 0.3)
    ov.push(<g key="56" opacity={k56}><rect x={bx + 9 * cw - 3} y={y - 19} width={5 * cw + 6} height="26" rx="5" fill={WARN} opacity={0.22} /><rect x={bx + 9 * cw - 3} y={y - 19} width={5 * cw + 6} height="26" rx="5" fill="none" stroke={WARN} strokeWidth="2.2" /></g>)
  }
  if (b === 4) {
    // «last»: a box round the last pair of each of AP 1's three BSSIDs (10 / 18 / 11), one after another
    const ring = (r, k) => <rect key={`rg${r}`} x={bx + 15 * cw - 4} y={lineY(r) - 20} width={2 * cw + 8} height="28" rx="7" fill="none" stroke={PRI} strokeWidth="2.6" opacity={clamp(k)} />
    ;[0, 1, 2].forEach(r => { const k = fi(A, 'last4', 0.3, 0.2 * r); if (k > 0.001) ov.push(ring(r, k)) })
  }
  if (b >= 3 && !P) {
    const mo = b === 3 ? fi(A, 'most3', 0.3) : 1
    if (mo > 0.001) ov.push(<Lt key="most" x={460} y={132} s={19} w={600} anchor="start" fill={SEC} o={mo}>(typical pattern)</Lt>)
  }
  if (b === 0) {
    const g = pk(A, 'scan0', 1.2)
    if (g > 0.001) ov.push(<rect key="sg" x={P ? 24 : 120} y={P ? 70 : 82} width={P ? 160 : 140} height={P ? 24 : 26} rx="8" fill={WARN} opacity={0.3 * g} />)
  }
  // phone: the channel is its own column on line 1 (x 244), so both highlight boxes fit their own text in any font
  if (P) SCAN_ROWS.forEach((r, i) => {
    if (rowsO[i] <= 0.001) return
    const text = `ch ${r.ch}`, y = 186 + 100 * i, k = clamp(dflt(colHi.ch, 0))
    ov.push(<g key={`ch${i}`} opacity={rowsO[i]}>{k > 0.001 && <rect x={238} y={y - 19} width={boldW(text) + 10} height="26" rx="6" fill={WARN} opacity={0.25 * k} />}<Txt x={244} y={y} s={19} w={800} anchor="start">{typ(text, clamp(rowsP[i] * 2 - 1))}</Txt></g>)
  })
  els.push(
    <ScanTable key="tbl" P={P} o={tableO} title="survey app" frameO={1}
      cols={P ? [{ k: 'ssid', head: 'SSID · Channel' }, { k: 'bssid', head: 'BSSID', mono: true }] : [{ k: 'ssid', head: 'SSID' }, { k: 'bssid', head: 'BSSID', mono: true }, { k: 'ch', head: 'Channel' }]}
      rows={rows} colHi={colHi} cellHi={cellHi} prefix={prefix} suffix={suffix} brackets={brackets} derived={derived}
      ghostRow={ghostO > 0.001 ? { text: 'Guest · 5 GHz: not broadcast', pText: 'Guest on 5 GHz: not broadcast', o: ghostO } : undefined}>
      {ov}
    </ScanTable>,
  )
  if (b === 0) {
    const fg = pk(A, 'scan0', 1.2)
    if (fg > 0.001) els.push(<rect key="fg" x={P ? 20 : 116} y={P ? 160 : 104} width={P ? 500 : 788} height={P ? 420 : 260} rx="14" fill="none" stroke={WARN} strokeWidth="3" opacity={0.6 * fg} />)
  }
  // ---- the chip lane
  const lane = []
  if (b >= 1 && b <= 5) {
    const ly = P ? 112 : 90
    // desktop b5: «ESSID» replaces the AP chips
    if (!P) {
      const nO = b === 1 ? fi(A, 'names1', 0.3) : b === 2 ? 1 : b === 3 ? fo(A, 'count3', 0.4) : 0
      if (nO > 0.001) lane.push(<TagPill key="n" x={300} y={ly} text="2 names" anchor="start" o={nO} />)
      const x3 = b === 1 ? fi(A, 'three1b', 0.25) : b === 2 ? 1 : b === 3 ? fo(A, 'count3', 0.4) : 0
      if (x3 > 0.001) lane.push(<TagPill key="x3" x={406} y={ly} text="×3" anchor="start" o={x3} glow={b === 2 ? pk(A, 'question2', 1) : 0} />)
      const apGone = b === 5 ? fo(A, 'essid5', 0.3) : 1
      const apsO = b === 2 ? fi(A, 'many2', 0.3) : b >= 3 ? apGone : 0
      if (apsO > 0.001) {
        const txt = b >= 3 ? '2 APs' : '? APs'
        const slide = b === 3 ? A.p('count3', 0.6, 0.2, easeInOut) : b > 3 ? 1 : 0
        lane.push(<TagPill key="aps" x={mix(466, 300, slide)} y={ly} text={txt} anchor="start" warn={b === 2 ? 1 : 0} o={apsO} p={b === 3 ? (txt.length - 1 + A.p('two3', 0.2)) / txt.length : 1} glow={b === 3 ? pk(A, 'two3', 1) : 0} />)
      }
      if (b === 5) {
        const a2 = fi(A, 'sec5', 0.3) * apGone
        if (a2 > 0.001) lane.push(<TagPill key="ap2" x={mix(160, 396, A.p('sec5', 0.6, 0, easeInOut))} y={mix(G.rowY(3), ly, A.p('sec5', 0.6, 0, easeInOut))} text="AP 2" anchor="start" o={a2} />)
        const es = fi(A, 'essid5', 0.3, 0.3)
        if (es > 0.001) lane.push(<TagPill key="es" x={300} y={ly} text="1 ESSID" anchor="start" o={es} />)
      }
      if (b === 5) {
        const ov5 = fi(A, 'overlap5', 0.3)
        if (ov5 > 0.001) lane.push(<TagPill key="ov" x={900} y={ly} text="ch 1 · ch 6: 5 apart ✓" p={tp(A, 'overlap5', 'ch 1 · ch 6: 5 apart ✓')} anchor="end" o={ov5} />)
      }
    } else {
      const seq = [['names1', '2 names'], ['three1b', '×3'], ['many2', '? APs'], ['two3', '2 APs'], ['three4b', 'AP 1: 3 BSSIDs'], ['overlap5', 'ch 1 · ch 6: 5 apart ✓']]
      let cur = -1
      seq.forEach(([k], i) => { if (A.on(k)) cur = i })
      if (cur >= 0) {
        const [k, text] = seq[cur]
        lane.push(<TagPill key="pl" x={220} y={ly} text={text} p={A.since(k) < 1.5 ? tp(A, k, text) : 1} anchor="start" warn={text === '? APs' ? 1 : 0} glow={b === 2 ? pk(A, 'question2', 1) : 0} o={fi(A, k, 0.25)} />)
      }
    }
  }
  els.push(<g key="lane" opacity={b === 6 ? fo(A, 'mistake6', 0.4) : b > 6 ? 0 : 1}>{lane}</g>)
  // desktop: "AP 1: 3 BSSIDs" under the ghost row
  if (!P && b >= 4 && b <= 5) {
    const o3 = b === 4 ? fi(A, 'three4b', 0.3) : 1
    if (o3 > 0.001) els.push(<TagPill key="ap1" x={140} y={438} text="AP 1: 3 BSSIDs" p={b === 4 ? tp(A, 'three4b', 'AP 1: 3 BSSIDs') : 1} anchor="start" o={o3} />)
  }
  // b5: the summary chip
  if (b === 5 || (b === 6 && !A.on('mistake6', 0.4))) {
    const so = b === 5 ? fi(A, 'bssids5', 0.3) : fo(A, 'mistake6', 0.4)
    if (so > 0.001) {
      const txt = 'Brightwater-Staff: 1 ESSID · 2 APs · 3 BSSIDs'
      if (!P) els.push(<TagPill key="sum" x={P ? 270 : 520} y={P ? 600 : 476} text={txt} p={b === 5 ? tp(A, 'bssids5', txt) : 1} anchor="middle" o={so} />)
      else els.push(<g key="sum" opacity={so}><Lt x={40} y={592} s={19} w={800} anchor="start">Brightwater-Staff:</Lt><Lt x={40} y={618} s={19} w={800} anchor="start">{typ('1 ESSID · 2 APs · 3 BSSIDs', b === 5 ? tp(A, 'bssids5', '1 ESSID · 2 APs · 3 BSSIDs') : 1)}</Lt></g>)
    }
  }
  // ---- b6–b7: the hidden-SSID card
  if (b >= 6) {
    const cO = b === 6 ? fi(A, 'mistake6', 0.4, 0.2) : fo(A, 'decision7', 0.4)
    if (cO > 0.001) {
      const box = P ? [24, 150, 516, 470] : [160, 150, 800, 440]
      const L = P
        ? { ap: [110, 230], sec: [110, 306], ph0: [380, 400], ph1: [450, 400], join: [250, 352], mag: [380, 318], cafe: [450, 236], far: [500, 186], pEnd: [300, 292], pLab: [200, 392, 'start'], lock: [270, 440] }
        : { ap: [260, 250], sec: [260, 330], ph0: [560, 380], ph1: [720, 380], join: [500, 300], mag: [628, 266], cafe: [720, 236], far: [780, 186], pEnd: [520, 266], pLab: [680, 236, 'end'], lock: [480, 412] }
      const g = [<Card key="c" box={box} />]
      const worse = b === 7 ? A.p('worse7', 0.4) : 0
      const hO = b === 6 ? fi(A, 'hiding6', 0.3) : 1
      g.push(<ApCell key="ap" P={P} x={L.ap[0]} y={L.ap[1]} t={t} reduced={A.reduced} arcs={1} o={hO * mix(1, 0.35, worse)} beacon={b === 6 && A.on('hiding6') ? 1 : 0} beaconText="(hidden)" hi={b === 6 ? pk(A, 'bea6', 1) : 0} />)
      const so = b === 6 ? fi(A, 'sec6', 0.3) : 1
      if (so > 0.001) g.push(<TagPill key="sec" x={L.sec[0]} y={L.sec[1]} text="≠ security" anchor="middle" o={so * mix(1, 0.35, worse)} />)
      // the phone: joins (b6), then walks to the café (b7)
      const pO = b === 6 ? fi(A, 'connect6', 0.3) : 1
      if (pO > 0.001) {
        const wk = b === 7 ? A.p('everywhere7', 0.8, 0, easeInOut) : 0
        const px = mix(L.ph0[0], L.ph1[0], wk), py = mix(L.ph0[1], L.ph1[1], wk)
        g.push(<Client key="ph" P={P} kind="phone" x={px} y={py} t={t} reduced={A.reduced} o={pO} hi={b === 7 ? pk(A, 'worse7', 1.2) + 0.4 * fi(A, 'worse7', 0.3) : 0} />)
        if (b === 6) {
          const jp = A.p('connect6', 0.8, 0, easeInOut)
          const jx = mix(L.ph0[0], L.join[0], jp), jy = mix(L.ph0[1] - 40, L.join[1], jp)
          const glow = pk(A, 'capture6', 1.2) + 0.4 * fi(A, 'capture6', 0.3)
          g.push(<TagPill key="join" x={jx} y={jy} text="join: Brightwater-Staff" anchor="middle" glow={glow} o={fi(A, 'connect6', 0.2)} />)
          const mO = fi(A, 'capture6', 0.3)
          if (mO > 0.001) g.push(<StoryGlyph key="mag" kind="magnifier" x={L.mag[0]} y={L.mag[1]} s={1.1} o={mO} />)
        }
        if (b === 7) {
          const cf = fi(A, 'everywhere7', 0.3)
          if (cf > 0.001) g.push(<Cafe key="cafe" x={L.cafe[0]} y={L.cafe[1]} o={cf} />)
          // probe chips leaving the phone
          if (A.on('everywhere7', 0.8)) {
            const q = ((A.since('everywhere7') - 0.8) % 1.6) / 1.6
            const k = A.reduced ? 0.5 : q
            const from = [px - 10, py - 40], to = L.pEnd
            g.push(<TagPill key="pr" x={mix(from[0], to[0], k)} y={mix(from[1], to[1], k)} text="Brightwater-Staff?" anchor="middle" o={clamp(1 - (k - 0.7) / 0.3)} />)
          }
          const prO = fi(A, 'probe7', 0.3)
          if (prO > 0.001) g.push(<Lt key="prq" x={L.pLab[0]} y={L.pLab[1]} s={19} w={700} anchor={L.pLab[2]} fill={SEC} o={prO}>probe request</Lt>)
          const fO = fi(A, 'office7', 0.3)
          if (fO > 0.001) g.push(<TagPill key="far" x={L.far[0]} y={L.far[1]} text="far from the office" anchor="end" o={fO} />)
          const lk = fi(A, 'encryption7', 0.3)
          if (lk > 0.001) g.push(<LockChip key="lk" x={L.lock[0]} y={L.lock[1]} text="encryption + logins → next class" o={lk} />)
        }
      }
      els.push(<g key="hid" opacity={cO}>{g}</g>)
    }
  }
  els.push(<Tracker key="tr" A={A} P={P} done={b > 7 ? 4 : 3} teach={3} fillKey={b === 7 ? 'decision7' : undefined} />)
  return <g>{els}</g>
}

registerAnims({
  'chan-width': ChanWidth, // width
  'reg-domain': RegDomain, // regulatory
  'dfs-radar': DfsRadar, // dfs
  'ssid-names': SsidNames, // ssid
  'multi-ssid': MultiSsid, // multi
  'scan-read': ScanRead, // scan
})
