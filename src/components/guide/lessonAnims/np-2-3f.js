'use client'
// Chapter 2.3 Part 2 scenes, file f: autonomous, lightweight, join, local, ap-compare, design, lookalikes, final (8).
// Source of truth: docs/video-plans/network-plus-2-3b.md (APPROVED v2.1), the scenes' said → shown tables and Phone lines,
// plus Part 1's shared sections (docs/video-plans/network-plus-2-3.md: Conventions, "Shared drawings — np-2-3.js"). Cue
// keys come from ch-2-3b-lesson.js (one cue added for the build: design b3 `forty3` on «forty», so the 3.2 → 9.3 s gap
// has a typed reason). Shared drawings: np-2-3.js (ApCell, Client), np-1-6 (Dev, Link, Lt, Hull, StoryGlyph), np-1-5
// (DockChip), np-1-4 (LabStrip), np-2-1c (Board21B).
// - `ap-autonomous` (autonomous): the main clinic's two APs with their own config cards, ApGrid30 (thirty APs visited one by
//   one, channels picked blind), Lab 32's debrief: fine for three, painful for thirty, headquarters heads for a dozen
// - `ap-split` (lightweight): SplitCard (the AP's radio work vs the controller's thinking, "split MAC"), ChainStore (corner
//   shops vs a chain, mapped, and where it breaks), the controller going dark and its pair
// - `ap-join` (join): headquarters' compact `join` map, the five join steps (DHCP in VLAN 60, the three ways to find a
//   controller, the DHCP offer card, CAPWAP 5246/5247, the downloaded config, keep managing incl. rogue / evil twin), the
//   payoff (one change on WLC1) and what didn't change (laptops by hand)
// - `ap-local` (local): the `local` map (match cut from join), local mode's tunnel trip, the trunk, the guest detour, then
//   the `branch` map: the WAN round trip, FlexConnect, cloud-managed
// - `ap-compare` (ap-compare): Autonomous vs Lightweight, six rows (phone: stacked cards)
// - `wifi-design` (design): the nine-chip rail, the school drill, the wrong answers, the need → choice table
// - `wifi-lookalikes` (lookalikes): six look-alike cards (phone: four at once, page turn on «Two»)
// - `wifi-final` (final): Dana's whiteboard answered, then "one idea"
// HEADQUARTERS: join, local and branch are np-2-3e's HqAir layouts (the same device drawings, names and wires as every
// other Part 2 headquarters scene); this file only passes their states. Rail (design) and VsRows (ap-compare, design
// `need`) are np-2-3e's too; WB_DECK_23B comes from np-2-3d.
// Local drawings: ApGrid30, ConfigCard, SplitCard, ChainStore (shops, head office, tills), OptionCards, LookCards.
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Lt, StoryGlyph, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Board21B, board21Geo } from '@/components/guide/lessonAnims/np-2-1c'
import { ApCell, Client } from '@/components/guide/lessonAnims/np-2-3'
import { WB_DECK_23B } from '@/components/guide/lessonAnims/np-2-3d'
import { HqAir, hqGeo, hqPoint, hqPath, WlcBox, Rail, VsRows, Pill, TLine, RideChip, OkDot, Glow, KeyGlyph, bw } from '@/components/guide/lessonAnims/np-2-3e'

const { Txt, Check, XBadge, Burst, tint, clamp, mix, bump } = KIT

const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)', OK = 'var(--success)', WARN = 'var(--warning)', FAULT = 'var(--error)'
const FAULT_TEXT = 'var(--error-text)', SURF = 'var(--surface)', BG = 'var(--background)', PURPLE = 'var(--purple-text)'
const lin = x => x
const smooth = x => x * x * (3 - 2 * x)
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// cue helpers that tolerate a cue the scene doesn't define
const has = (A, k) => !!k && A.has(k)
const on = (A, k, d = 0) => has(A, k) && A.on(k, d)
const pp = (A, k, dur = 0.45, delay = 0, ease) => (has(A, k) ? A.p(k, dur, delay, ease) : 0)
const since = (A, k) => (has(A, k) ? A.since(k) : -Infinity)
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = since(A, k) - delay; return Number.isFinite(s) && !A.reduced ? bump(s, dur) : 0 }
// typing progress of a text on its cue (≈ 22 characters a second, at least 0.35 s)
const tpc = (A, k, text, delay = 0, rate = 22) => pp(A, k, Math.max(0.35, String(text || '').length / rate), delay, lin)
// fade in on `a`, out on `b`
const io = (A, a, b, dIn = 0.4, dOut = 0.4, dlIn = 0, dlOut = 0) => (a ? pp(A, a, dIn, dlIn) : 1) * (b ? 1 - pp(A, b, dOut, dlOut) : 1)
const burstAt = (A, k, x, y, opts = {}) => (has(A, k) && Number.isFinite(A.since(k)) ? <Burst key={`bu-${k}-${x}-${y}`} x={x} y={y} s={A.since(k) - (opts.delay || 0)} r={opts.r || 22} reduced={A.reduced} color={opts.color} up={opts.up} /> : null)
const lerpP = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const x0Of = (x, w, anchor) => (anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x)
// a value that loops (0..1) on a period, frozen at 0.5 with reduced motion
const loop = (A, per, ph = 0) => (A.reduced ? 0.5 : ((((A.t + ph) % per) + per) % per) / per)

// ---------------------------------------------------------------------------------------------------------------------
// small local drawings (Pill, TLine, RideChip, OkDot, Glow, KeyGlyph come from np-2-3e so tags look the same everywhere)
// a card frame (opaque) with an optional glow
function Card({ x, y, w, h, o = 1, hi = 0, dash, stroke = SEC, rx = 12, fill = SURF }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o}>
      <Glow x={x} y={y} w={w} h={h} k={hi} rx={rx} />
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={dash ? 'none' : fill} stroke={stroke} strokeWidth="2" strokeDasharray={dash ? '7 6' : undefined} />
    </g>
  )
}
// a point and the remaining path along a polyline
const along = (pts, k) => {
  const a = pointAlong(pts, clamp(k))
  return Array.isArray(a) ? a : [a.x, a.y]
}
// a browser window glyph
function BrowserGlyph({ x, y, s = 1, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      <rect x="-20" y="-15" width="40" height="30" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <line x1="-20" y1="-7" x2="20" y2="-7" stroke={PRI} strokeWidth="2" />
      {[-15, -10, -5].map(cx => <circle key={cx} cx={cx} cy="-11" r="1.6" fill={PRI} />)}
      <path d="M -13 2 L 13 2 M -13 8 L 5 8" stroke={SEC} strokeWidth="2" strokeLinecap="round" />
    </g>
  )
}
// a small ↻ arrow
function CycleGlyph({ x, y, s = 1, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M 8 -6 A 9 9 0 1 0 9 4" />
      <path d="M 3 -10 L 9 -6 L 4 -1" />
    </g>
  )
}
// small ascending power bars
function PowerBars({ x, y, o = 1, k = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} aria-hidden="true">
      {[0, 1, 2].map(i => <rect key={i} x={x + i * 8} y={y - 6 - i * 5} width="5" height={(6 + i * 5) * clamp(k * 3 - i)} rx="1" fill={PRI} />)}
    </g>
  )
}
// a flag (rules) glyph
function FlagGlyph({ x, y, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} aria-hidden="true">
      <line x1={x - 6} y1={y - 9} x2={x - 6} y2={y + 9} stroke={PRI} strokeWidth="2.2" strokeLinecap="round" />
      <path d={`M ${x - 6} ${y - 9} L ${x + 8} ${y - 6} L ${x - 6} ${y - 1} Z`} fill={PRI} />
    </g>
  )
}
// an arrow with a head
function Arrow2({ a, b, p = 1, o = 1, c = PRI, w = 2.6, dash }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const e = lerpP(a, b, clamp(p))
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
  const hx = e[0] - 11 * Math.cos(ang), hy = e[1] - 11 * Math.sin(ang)
  return (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={hx} y2={hy} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <path d={`M ${e[0]} ${e[1]} L ${hx - 6 * Math.sin(ang)} ${hy + 6 * Math.cos(ang)} L ${hx + 6 * Math.sin(ang)} ${hy - 6 * Math.cos(ang)} Z`} fill={c} />
    </g>
  )
}
// expanding ripples (a broadcast): dashed arcs aimed `toward` a point (±spread degrees), so they never leave the frame
function Ripples({ x, y, A, o = 1, r0 = 20, r1 = 200, per = 1.4, toward, spread = 30 }) {
  if (!(o > 0.001)) return null
  const mid = toward ? Math.atan2(toward[1] - y, toward[0] - x) : -Math.PI / 2
  const sp = (spread * Math.PI) / 180
  return (
    <g opacity={o} aria-hidden="true">
      {[0, 1, 2].map(i => {
        const k = A.reduced ? (i + 1) / 3 : loop(A, per, (i * per) / 3)
        const r = mix(r0, r1, k)
        const a0 = mid - sp, a1 = mid + sp
        const d = `M ${(x + r * Math.cos(a0)).toFixed(1)} ${(y + r * Math.sin(a0)).toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(x + r * Math.cos(a1)).toFixed(1)} ${(y + r * Math.sin(a1)).toFixed(1)}`
        return <path key={i} d={d} fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="6 6" strokeLinecap="round" opacity={(1 - k) * 0.85} />
      })}
    </g>
  )
}
// a padlock (a protected link)
function Lock({ x, y, o = 1, s = 0.8 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={15} fill={BG} stroke={PURPLE} strokeWidth="2" />
      <StoryGlyph kind="padlock" x={x} y={y - 1} s={s} c={PURPLE} />
    </g>
  )
}
// a little "?" disc
function QDisc({ x, y, o = 1, s = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="14" fill={SURF} stroke={WARN} strokeWidth="2.4" />
      <Txt x={0} y={7} s={20} w={900}>?</Txt>
    </g>
  )
}


// =====================================================================================================================
// 16 · autonomous — Access points that stand alone (`ap-autonomous`)
// =====================================================================================================================
const DOCK4 = '4 · A dozen APs'
// the main clinic's own picture: SW1 and the two APs (desktop left half; phone top)
function autoGeo(P) {
  return P
    ? { sw: [270, 116], swName: [270, 88], aps: [[150, 220], [390, 220]], cell: { rx: 100, ry: 60 }, tag: [150, 290], web: [52, 206], cmd: [52, 252], webTo: [112, 218],
      card: { x: 24, y: 314, w: 452, h: 158, title: 342, rows: [374, 402, 430, 458], tx: 40 }, back: { dx: 40, dy: 40 }, ideal: [270, 556], hand: [270, 600] }
    : { sw: [290, 130], swName: [290, 100], aps: [[180, 270], [400, 270]], cell: { rx: 104, ry: 62 }, tag: [180, 344], web: [66, 230], cmd: [66, 290], webTo: [140, 262],
      card: { x: 580, y: 112, w: 300, h: 212, title: 144, rows: [186, 226, 266, 306], tx: 600 }, back: { dx: 30, dy: 48 }, ideal: [290, 412], hand: [290, 460] }
}
const CFG_ROWS = [['ssids0', 'SSID: Brightwater-Staff'], ['security0', 'security: WPA2-PSK'], ['channel0', 'channel: 1'], ['power0', 'power: set by hand']]
// ConfigCard: a titled card whose rows type in (np-1-7 StepList's look without numbers)
function ConfigCard({ g, title, rows = [], o = 1, hi = 0, backText, backO = 0, backHi = 0, back }) {
  if (!(o > 0.001)) return null
  const { x, y, w, h } = g
  return (
    <g opacity={o} data-obj="config card">
      {backO > 0.001 && (
        <g opacity={backO} data-obj="config card 2">
          <Card x={x + back.dx} y={y + back.dy} w={w} h={h} hi={backHi} />
          <TLine x={g.tx + back.dx} y={y + h + back.dy - 12} text={backText} s={19} w={800} halo={false} />
        </g>
      )}
      <Card x={x} y={y} w={w} h={h} hi={hi} />
      <TLine x={g.tx} y={g.title} text={title} s={20} w={800} halo={false} />
      <line x1={g.tx} y1={g.title + 12} x2={x + w - 16} y2={g.title + 12} stroke="var(--border)" strokeWidth="1.5" />
      {rows.map((r, i) => <TLine key={i} x={g.tx} y={g.rows[i]} text={r.text} p={r.p} o={dflt(r.o)} s={19} w={700} halo={false} hi={dflt(r.hi, 0)} />)}
    </g>
  )
}
// ApGrid30: 30 small APs (desktop 6 × 5, phone 5 × 6), a channel number under each
function gridGeo(P) {
  const cols = P ? 5 : 6
  const pts = Array.from({ length: 30 }, (_, i) => {
    const c = i % cols, r = Math.floor(i / cols)
    return P ? [60 + c * 105, 116 + r * 68] : [360 + c * 108, 104 + r * 72]
  })
  return { cols, pts, s: P ? 0.55 : 0.55, numDy: P ? 32 : 34, pair: P ? [0, 1] : [26, 27] }
}
const CHS = ['1', '6', '11']
function gridCh(P, i) {
  const G = gridGeo(P)
  if (G.pair.includes(i)) return '6'
  const c = i % G.cols, r = Math.floor(i / G.cols)
  return CHS[(c + r) % 3]
}
function ApGrid30({ P, o = 1, lit = [], cursor = -1, chP = 0, warn = 0, dimOthers = 0, visited = -1 }) {
  if (!(o > 0.001)) return null
  const G = gridGeo(P)
  return (
    <g opacity={o} data-obj="ap grid">
      {G.pts.map(([x, y], i) => {
        const isLit = lit.includes(i)
        const w = G.pair.includes(i) ? warn : 0
        const io_ = mix(1, isLit ? 1 : 0.3, dimOthers) * (visited >= 0 && i >= visited ? 0.45 : 1)
        const chK = clamp(chP * 30 - i * 0.7)
        return (
          <g key={i} opacity={io_}>
            {w > 0.001 && <rect x={x - 30} y={y - 22} width="60" height="64" rx="10" fill={WARN} opacity={0.18 * w} />}
            {w > 0.001 && <rect x={x - 30} y={y - 22} width="60" height="64" rx="10" fill="none" stroke={WARN} strokeWidth="2.4" opacity={w} />}
            <Dev type="ap" x={x} y={y} s={G.s} hi={cursor === i ? 1 : 0} />
            {chK > 0.001 && <Txt x={x} y={y + G.numDy} s={19} w={800} o={chK}>{gridCh(P, i)}</Txt>}
          </g>
        )
      })}
      {cursor >= 0 && cursor < 30 && (() => {
        const [x, y] = G.pts[cursor]
        return <g aria-hidden="true"><circle cx={x} cy={y} r={P ? 30 : 26} fill="none" stroke={PRI} strokeWidth="2.6" /><path d={`M ${x + 14} ${y + 10} l 0 22 l 6 -6 l 8 10 l 4 -3 l -8 -10 l 8 -2 Z`} fill={PRI} stroke={BG} strokeWidth="1.5" /></g>
      })()}
    </g>
  )
}
function ApAutonomous({ A, P }) {
  const b = A.b
  const g = autoGeo(P)
  const t = A.t
  // the clinic picture: until «thirty» (b2)
  const clinicO = b < 2 ? 1 : b === 2 ? 1 - pp(A, 'thirty2', 0.4) : 0
  const gridO = b < 2 ? 0 : b === 2 ? pp(A, 'thirty2', 0.6, 0.35) : 1
  const els = []
  // dock chip
  const dockO = b === 0 ? pp(A, 'job0', 0.4) : 1
  els.push(<DockChip key="dock" P={P} text={DOCK4} o={dockO} p={b === 0 ? tpc(A, 'job0', DOCK4) : 1} hi={b === 3 ? Math.max(bmp(A, 'controller3', 1.4), 0) : 0} />)
  if (clinicO > 0.001) {
    const [ex, ey] = g.aps[0], [wx, wy] = g.aps[1]
    const [sx, sy] = g.sw
    const examHi = b === 0 ? pp(A, 'autonomous0', 0.4) * (1 - pp(A, 'configuration0', 0.5, 1.2)) : 0
    const cardHi = b === 0 ? bmp(A, 'decisions0', 1.4) : 0
    // «time»: the two cards glow in turn
    const tSince = since(A, 'time1')
    const turn1 = b === 1 && Number.isFinite(tSince) && tSince >= 0 && !A.reduced ? bump(tSince, 0.6) : 0
    const turn2 = b === 1 && Number.isFinite(tSince) && tSince >= 0.6 && !A.reduced ? bump(tSince - 0.6, 0.6) : 0
    const rowsP = CFG_ROWS.map(([k, text]) => ({ text, p: b === 0 ? tpc(A, k, text) : 1 }))
    const cardO = b === 0 ? pp(A, 'configuration0', 0.4) : 1
    const uplink = (ax, ay) => [[sx + (ax < sx ? -20 : 20), sy + 14], [sx + (ax < sx ? -20 : 20), (sy + ay) / 2 + 6], [ax, (sy + ay) / 2 + 6], [ax, ay - 24]]
    els.push(
      <g key="clinic" opacity={clinicO}>
        {[g.aps[0], g.aps[1]].map(([ax, ay], i) => <ApCell key={`c${i}`} P={P} x={ax} y={ay} cell={{ ...g.cell, o: 0.35 }} layer="cell" />)}
        {[g.aps[0], g.aps[1]].map(([ax, ay], i) => <path key={`u${i}`} d={dOf(uplink(ax, ay))} fill="none" stroke={SEC} strokeWidth="3" strokeLinejoin="round" />)}
        <Dev type="switch" x={sx} y={sy} s={P ? 0.62 : 0.75} />
        <Lt x={g.swName[0]} y={g.swName[1]} s={P ? 19 : 20} w={800}>SW1</Lt>
        <ApCell P={P} t={t} reduced={A.reduced} x={ex} y={ey} name="ExamAP" hi={examHi} arcs={1} arcsDx={16} layer="body" />
        <ApCell P={P} t={t} reduced={A.reduced} x={wx} y={wy} name="WaitingAP" hi={b === 1 ? pp(A, 'waitingap1', 0.3) * (1 - pp(A, 'hand1', 0.4)) : 0} arcs={1} arcsDx={16} layer="body" />
        <Pill x={g.tag[0]} y={g.tag[1]} text="autonomous" o={b === 0 ? pp(A, 'autonomous0', 0.4) : 1} p={b === 0 ? tpc(A, 'autonomous0', 'autonomous') : 1} />
        {/* b1: web page + command line */}
        {b >= 1 && (() => {
          const wO = b === 1 ? pp(A, 'web1', 0.4) : 1, cO = b === 1 ? pp(A, 'command1', 0.4) : 1
          return (
            <g>
              <BrowserGlyph x={g.web[0]} y={g.web[1]} s={P ? 0.8 : 0.95} o={wO} />
              <Arrow2 a={[g.web[0] + 24, g.web[1] + 4]} b={g.webTo} p={b === 1 ? pp(A, 'web1', 0.5, 0.2) : 1} o={wO} c={SEC} />
              <g opacity={cO}><StoryGlyph kind="prompt" x={g.cmd[0]} y={g.cmd[1]} s={P ? 0.85 : 1} /></g>
              <Arrow2 a={[g.cmd[0] + 24, g.cmd[1] - 4]} b={[g.webTo[0], g.webTo[1] + 14]} p={b === 1 ? pp(A, 'command1', 0.5, 0.2) : 1} o={cO} c={SEC} />
              <Pill x={g.ideal[0]} y={g.ideal[1]} text="1 or 2 APs: ideal" check={b === 1 ? pp(A, 'ideal1', 0.4, 0.4) : 1} o={b === 1 ? pp(A, 'ideal1', 0.4) : 1} p={b === 1 ? tpc(A, 'ideal1', '1 or 2 APs: ideal') : 1} hi={b === 1 ? bmp(A, 'office1', 1.4) : 0} tone="ok" />
              <Pill x={g.hand[0]} y={g.hand[1]} text="each set up by hand · Labs 6, 32" o={b === 1 ? pp(A, 'hand1', 0.4) : 1} p={b === 1 ? tpc(A, 'hand1', 'each set up by hand · Labs 6, 32') : 1} />
            </g>
          )
        })()}
        <ConfigCard g={g.card} title="ExamAP’s own config" rows={rowsP} o={cardO} hi={Math.max(cardHi, turn1)} back={g.back}
          backText="WaitingAP’s own config · ch 6" backO={b === 1 ? pp(A, 'waitingap1', 0.5) : b > 1 ? 1 : 0} backHi={turn2} />
      </g>,
    )
  }
  if (gridO > 0.001) {
    const G = gridGeo(P)
    // «log»: a cursor visits the 30 APs over 3.5 s
    const logK = b === 2 ? pp(A, 'log2', 3.5, 0, lin) : b > 2 ? 1 : 0
    const visiting = b === 2 && on(A, 'log2') && logK < 1
    const n = Math.min(30, Math.floor(logK * 30) + (on(A, 'log2') ? 1 : 0))
    const cursor = visiting ? n - 1 : -1
    const chP = b === 2 ? pp(A, 'channel2', 1.4, 0, lin) : b > 2 ? 1 : 0
    const warn = b === 2 ? pp(A, 'neighbors2', 0.3) : b === 3 ? 1 - pp(A, 'fair3', 0.4) : 0
    // b3: few / thirty / dozen
    const three = b === 3 && on(A, 'three3') && !on(A, 'thirty3')
    const dozen = b === 3 && on(A, 'dozen3')
    const dimK = b === 3 ? (three ? pp(A, 'three3', 0.4) : dozen ? pp(A, 'dozen3', 0.4) : on(A, 'thirty3') ? 1 - pp(A, 'thirty3', 0.4) : 0) : 0
    const lit = three ? [0, 1, 2] : dozen ? Array.from({ length: 12 }, (_, i) => i) : []
    els.push(<ApGrid30 key="grid" P={P} visited={b === 2 && on(A, 'log2') && logK < 1 ? n : -1} o={gridO} lit={lit} cursor={cursor} chP={chP} warn={warn} dimOthers={dimK} />)
    // the pair's tag (desktop under the bottom row's pair, phone above the top row's)
    const [p1, p2] = [G.pts[G.pair[0]], G.pts[G.pair[1]]]
    const tagAt = P ? [(p1[0] + p2[0]) / 2 + 20, 82] : [(p1[0] + p2[0]) / 2, 462]
    els.push(<Pill key="same" x={tagAt[0]} y={tagAt[1]} text="same channel" tone="warn" o={warn} />)
    // the passphrase key chip and the visit counter (left column on desktop, under the grid on phones)
    const kO = b === 2 ? pp(A, 'passphrase2', 0.4) : b === 3 ? 1 - pp(A, 'fair3', 0.4) : 0
    const keyAt = P ? [270, 524] : [150, 250]
    const cntAt = P ? [270, 566] : [150, 316]
    els.push(
      <g key="key" opacity={kO}>
        <Pill x={keyAt[0]} y={keyAt[1]} text="new passphrase" iconW={30} icon={<KeyGlyph x={0} y={0} s={0.9} />} />
      </g>,
      <Pill key="cnt" x={cntAt[0]} y={cntAt[1]} text={`logged into ${Math.max(1, n)} of 30`} o={kO * (b === 2 ? pp(A, 'log2', 0.3) : 1)} hi={visiting ? 0.5 : 0} />,
    )
    if (b === 3) {
      // the debrief quote card
      const qO = pp(A, 'debrief3', 0.4)
      const qa = P ? { x: 24, y: 588, w: 492, h: 64 } : { x: 120, y: 456, w: 720, h: 56 }
      const quote = '“every setting on each AP”'
      els.push(
        <g key="quote" opacity={qO}>
          <Card x={qa.x} y={qa.y} w={qa.w} h={qa.h} />
          <TLine x={qa.x + 18} y={P ? qa.y + 26 : qa.y + 35} text="Lab 32 debrief" s={19} w={800} fill={SEC} halo={false} />
          <TLine x={P ? qa.x + 18 : qa.x + 180} y={P ? qa.y + 52 : qa.y + 35} text={quote} p={tpc(A, 'separately3', quote)} s={19} w={700} halo={false} />
        </g>,
      )
      // few / thirty / dozen tags (each replacing the last)
      const tagO = (k, nk) => pp(A, k, 0.3) * (nk ? 1 - pp(A, nk, 0.3) : 1)
      const at = P ? [270, 540] : [40, 230]
      const an = P ? 'middle' : 'start'
      els.push(
        <Pill key="t3" x={at[0]} y={at[1]} anchor={an} text="3: fine" check={pp(A, 'three3', 0.3, 0.3)} tone="ok" o={tagO('three3', 'thirty3')} />,
        <Pill key="t30" x={at[0]} y={at[1]} anchor={an} text="30: painful" o={tagO('thirty3', 'dozen3')} />,
        <Pill key="t12" x={at[0]} y={at[1]} anchor={an} text="headquarters: a dozen" o={pp(A, 'dozen3', 0.3)} hi={bmp(A, 'controller3', 1.4)} />,
      )
    }
  }
  return <g>{els}</g>
}

// =====================================================================================================================
// 17 · lightweight — Split MAC (`ap-split`)
// =====================================================================================================================
function splitGeo(P) {
  return P
    ? { ap: [140, 190], apS: 1.0, wlc: [400, 190], wlcS: 1.15, apName: [140, 244], wlcName: [[400, 238], [400, 262]], lists: [140, 400], card: [232, 278, 410], title: 306, rows: [338, 366, 394],
      div: [270, 156, 412], splitT: [270, 142], careful: [270, 100], duties: [[270, 446], [270, 470]], addr: [270, 512], pair: [400, 300], pairTag: [400, 350],
      cell: { rx: 112, ry: 84 }, clientsAt: [[46, 170], [234, 170], [234, 236]], localTag: [140, 96] }
    : { ap: [220, 180], apS: 1.3, wlc: [740, 180], wlcS: 1.6, apName: [220, 240], wlcName: [[740, 236]], lists: [220, 740], card: [300, 266, 424], title: 298, rows: [334, 366, 398],
      div: [480, 120, 430], splitT: [480, 104], careful: [480, 150], duties: [[480, 462]], addr: [480, 502], pair: [740, 306], pairTag: [826, 306],
      cell: { rx: 160, ry: 92 }, clientsAt: [[88, 170], [352, 170], [352, 234]], localTag: [220, 96] }
}
const AP_DUTIES = [['beacons0', 'send beacons'], ['encrypting0', 'encrypt frames'], ['acknowledging0', 'acknowledge frames']]
const WLC_DUTIES = [['config0', 'configuration'], ['channels0', 'channels + power'], ['roaming0', 'roaming']]
// SplitCard: the lightweight AP (left) and the controller (right), their duty lists, the split divider, a second controller
function SplitCard({ P, A, o = 1, apName, apNameP = 1, wlcName, wlcNameP = 1, lists = 1, ap = {}, wlc = {}, pairO = 0, children }) {
  if (!(o > 0.001)) return null
  const g = splitGeo(P)
  const [ax, ay] = g.ap, [wx, wy] = g.wlc
  const hw = 38 * g.wlcS
  const wlcDark = clamp(dflt(wlc.dark, 0))
  return (
    <g opacity={o} data-obj="split card">
      <line x1={ax + (P ? 46 : 60)} y1={ay} x2={wx - hw - 8} y2={wy} stroke={SEC} strokeWidth="2.4" strokeDasharray="8 7" opacity={dflt(ap.lineO)} />
      {ap.cell && <ApCell P={P} x={ax} y={ay} cell={ap.cell} layer="cell" />}
      <ApCell P={P} t={A.t} reduced={A.reduced} x={ax} y={ay} s={g.apS} kind="lap" arcs={dflt(ap.arcs)} arcsDx={0} hi={dflt(ap.hi, 0)} name={typ(apName, apNameP)} nameAt={[g.apName[0], g.apName[1], 'middle']}
        cell={ap.cell} clients={ap.clients} layer="body" />
      <g opacity={1 - 0.65 * wlcDark}><WlcBox x={wx} y={wy} s={g.wlcS} hi={dflt(wlc.hi, 0)} t={A.t} reduced={A.reduced || wlcDark > 0.5} /></g>
      {wlcDark > 0.001 && <circle cx={wx + hw - 4} cy={wy - 17 * g.wlcS + 4} r="7" fill={FAULT} stroke={BG} strokeWidth="2" opacity={wlcDark} />}
      {(Array.isArray(wlcName) ? wlcName : [wlcName]).map((l, i) => g.wlcName[i] && <TLine key={i} x={g.wlcName[i][0]} y={g.wlcName[i][1]} text={l} p={wlcNameP} s={P ? 19 : 20} w={800} anchor="middle" />)}
      {pairO > 0.001 && <g opacity={pairO}><WlcBox x={g.pair[0]} y={g.pair[1]} s={g.wlcS} t={A.t + 0.7} reduced={A.reduced} /></g>}
      {lists > 0.001 && children}
    </g>
  )
}
function DutyList({ P, x, title, titleP = 1, rows = [], hi = 0, o = 1 }) {
  if (!(o > 0.001)) return null
  const g = splitGeo(P)
  const [cw, cy0, cy1] = g.card
  const fs = P ? 19 : 20
  return (
    <g opacity={o}>
      <Card x={x - cw / 2} y={cy0} w={cw} h={cy1 - cy0} hi={hi} />
      <TLine x={x} y={g.title} text={title} p={titleP} s={fs} w={800} anchor="middle" fill={SEC} halo={false} />
      {rows.map((r, i) => <TLine key={i} x={x} y={g.rows[i]} text={r.text} p={r.p} s={fs} w={700} anchor="middle" halo={false} />)}
    </g>
  )
}
// ChainStore pieces: a shop front with a sign board (text retypes), a till, a head office
function Shop({ x, y, w = 120, h = 70, sign, signP = 1, o = 1, ghost = 0, hi = 0, till = 0, tillHi = 0, check = 0 }) {
  if (!(o > 0.001)) return null
  const dash = ghost > 0.5 ? '6 5' : undefined
  const st = ghost > 0.5 ? WARN : PRI
  return (
    <g opacity={o} data-obj="shop">
      <Glow x={x - w / 2} y={y - h / 2 - 36} w={w} h={h + 36} k={hi} rx={8} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="4" fill={ghost > 0.5 ? 'none' : SURF} stroke={st} strokeWidth="2.4" strokeDasharray={dash} />
      {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M ${x - w / 2 + (i * w) / 5} ${y - h / 2} q ${w / 10} 14 ${w / 5} 0`} fill="none" stroke={st} strokeWidth="2" strokeDasharray={dash} />)}
      <rect x={x - w / 2 + 12} y={y - 2} width={w * 0.24} height={h / 2 + 2} rx="2" fill="none" stroke={st} strokeWidth="2" strokeDasharray={dash} />
      {sign && (
        <g>
          <rect x={x - w / 2 + 4} y={y - h / 2 - 34} width={w - 8} height="28" rx="5" fill={SURF} stroke={st} strokeWidth="2" strokeDasharray={dash} />
          <Txt x={x} y={y - h / 2 - 13} s={19} w={800}>{typ(sign, signP)}</Txt>
        </g>
      )}
      {till > 0.001 && (
        <g opacity={till} transform={`translate(${x + w / 2 - 30} ${y + 12})`}>
          {tillHi > 0.001 && <circle r="20" fill={WARN} opacity={0.3 * tillHi} />}
          <rect x="-14" y="-6" width="28" height="16" rx="2" fill={SURF} stroke={PRI} strokeWidth="2" />
          <rect x="-9" y="-16" width="18" height="9" rx="2" fill="none" stroke={PRI} strokeWidth="2" />
          <path d="M -8 2 L 8 2" stroke={PRI} strokeWidth="1.8" />
        </g>
      )}
      {check > 0.001 && <OkDot x={x + w / 2 - 2} y={y - h / 2 - 34} o={check} />}
    </g>
  )
}
function HeadOffice({ x, y, w = 130, h = 80, o = 1, dim = 0, hi = 0, label = 'head office' }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o * (1 - 0.6 * clamp(dim))} data-obj="head office">
      <Glow x={x - w / 2} y={y - h / 2 - 36} w={w} h={h + 36} k={hi} rx={8} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      {[0, 1].map(r => [0, 1, 2, 3].map(c => <rect key={`${r}${c}`} x={x - w / 2 + 14 + c * ((w - 28) / 4)} y={y - h / 2 + 12 + r * 30} width={(w - 28) / 4 - 8} height="18" rx="2" fill="none" stroke={SEC} strokeWidth="1.8" />))}
      <rect x={x - w / 2 + 4} y={y - h / 2 - 34} width={w - 8} height="28" rx="5" fill={SURF} stroke={PRI} strokeWidth="2" />
      <Txt x={x} y={y - h / 2 - 13} s={19} w={800}>{label}</Txt>
    </g>
  )
}
function chainGeo(P) {
  return P
    ? { shops: [100, 270, 440], y: 390, w: 120, h: 64, street: 428, tags: 458, office: [270, 170], ghost: [72, 254], ghostTag: [24, 470], staffTag: [24, 500], bracket: 446,
      wlcTag: [346, 176], push: [270, 562], pushAnchor: 'middle', breaks: [24, 96] }
    : { shops: [200, 480, 760], y: 330, w: 130, h: 70, street: 372, tags: 404, office: [480, 140], ghost: [90, 166], ghostTag: [40, 222], staffTag: [480, 452], bracket: 396,
      wlcTag: [558, 146], push: [700, 206], pushAnchor: 'start', breaks: [40, 108] }
}
function ApSplit({ A, P }) {
  const b = A.b
  const g = splitGeo(P), c = chainGeo(P)
  const els = [<DockChip key="dock" P={P} text={DOCK4} />]
  // SplitCard: b0–b1; returns at b4 «local»
  const splitO = b <= 1 ? 1 : b === 2 ? 1 - pp(A, 'picture2', 0.4) : b === 4 ? pp(A, 'local4', 0.5, 0.45) : 0
  const chainO = b === 2 ? pp(A, 'picture2', 0.5, 0.45) : b === 3 ? 1 : b === 4 ? 1 - pp(A, 'local4', 0.4) : 0
  if (splitO > 0.001) {
    const lists = b <= 2 ? 1 : 0
    const listsHi = b === 1 ? bmp(A, 'controller1', 1.6) : 0
    const apRows = AP_DUTIES.map(([k, t]) => ({ text: t, p: b === 0 ? tpc(A, k, t) : 1 }))
    const wlcRows = WLC_DUTIES.map(([k, t], i) => ({ text: t, p: b === 0 ? (i === 2 ? (on(A, k) ? 1 : 0) : tpc(A, k, t)) : 1 }))
    const loc = b === 4
    const dark = loc ? pp(A, 'loses4', 0.5) : 0
    const apState = loc
      ? { cell: { ...g.cell, o: 0.6 }, arcs: 1 - dark, clients: { n: 3, o: 1, dim: dark, breaks: pp(A, 'loses4', 0.4, 0.3), at: g.clientsAt }, hi: 0 }
      : { arcs: 1 }
    els.push(
      <SplitCard key="split" P={P} A={A} o={splitO} lists={lists}
        apName={loc ? 'lightweight AP' : 'lightweight AP'} apNameP={b === 0 ? tpc(A, 'lightweight0', 'lightweight AP') : 1}
        wlcName={loc ? ['WLC'] : P ? ['wireless LAN', 'controller (WLC)'] : ['wireless LAN controller (WLC)']} wlcNameP={b === 0 ? tpc(A, 'controller0', 'wireless LAN controller (WLC)') : 1}
        ap={apState} wlc={{ dark, hi: 0 }} pairO={loc ? pp(A, 'pairs4', 0.5) : 0}>
        <DutyList P={P} x={g.lists[0]} title="radio work" titleP={b === 0 ? tpc(A, 'radio0', 'radio work') : 1} rows={apRows} hi={listsHi} />
        <DutyList P={P} x={g.lists[1]} title="the thinking" titleP={b === 0 ? tpc(A, 'thinking0', 'the thinking') : 1} rows={wlcRows} hi={listsHi} />
      </SplitCard>,
    )
    if (b === 1 || (b === 2 && splitO > 0.001)) {
      const k = b === 1 ? pp(A, 'split1', 0.6) : 1
      const [dx, dy0, dy1] = g.div
      els.push(
        <g key="div" opacity={splitO}>
          <line x1={dx} y1={dy0} x2={dx} y2={mix(dy0, dy1, k)} stroke={PRI} strokeWidth="2.4" strokeDasharray="10 7" />
          <TLine x={g.splitT[0]} y={g.splitT[1]} text="split MAC" p={b === 1 ? tpc(A, 'split1', 'split MAC') : 1} s={20} w={800} anchor="middle" />
          <Pill x={g.careful[0]} y={g.careful[1]} text="careful" tone="warn" o={b === 1 ? pp(A, 'careful1', 0.3) : 1} />
          {(P ? ['MAC = Wi-Fi’s', 'layer 2 duties'] : ['MAC = Wi-Fi’s layer 2 duties']).map((l, i) => <TLine key={i} x={g.duties[i][0]} y={g.duties[i][1]} text={l} p={b === 1 ? tpc(A, 'duties1', l, i * 0.5) : 1} s={20} w={800} anchor="middle" />)}
          <Pill x={g.addr[0]} y={g.addr[1]} text="≠ a MAC address" tone="sec" strike={b === 1 ? pp(A, 'address1', 0.5, 0.5) : 1} o={b === 1 ? pp(A, 'address1', 0.3) : 1} />
        </g>,
      )
    }
    if (loc) {
      els.push(
        <Pill key="local" x={g.localTag[0]} y={g.localTag[1]} text="local mode" o={pp(A, 'local4', 0.4, 0.6)} />,
        !P && <TLine key="next" x={g.localTag[0] + 82} y={g.localTag[1] + 7} text="next scenes" s={19} w={600} fill={SEC} o={pp(A, 'minute4', 0.4)} />,
        <Pill key="pair" x={g.pairTag[0]} y={g.pairTag[1]} anchor={P ? 'middle' : 'start'} text="a pair" o={pp(A, 'pairs4', 0.4, 0.3)} />,
      )
      // «serving»: the client dots pulse (a ring per dot)
      const sv = since(A, 'serving4')
      if (Number.isFinite(sv) && sv >= 0 && sv < 1.2 && !A.reduced) {
        const pts = g.clientsAt
        const k = sv / 1.2
        els.push(<g key="pulse">{pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8 + 14 * k} fill="none" stroke={PRI} strokeWidth={2.6 * (1 - k)} />)}</g>)
      }
    }
  }
  if (chainO > 0.001) {
    const two = b === 2
    const isBranch = b > 2 || on(A, 'chain2')
    const signP = two ? tpc(A, 'chain2', 'branch') : 1
    const ownO = two ? pp(A, 'corner2', 0.4) * (1 - pp(A, 'chain2', 0.4)) : 0
    const ownHi = two ? bmp(A, 'alone2', 1.4) : 0
    const tillO = two ? pp(A, 'till2', 0.4) : 1
    const officeO = two ? pp(A, 'office2', 0.5) : 1
    const arrowP = two ? pp(A, 'once2', 0.6) : 1
    const tillHi = b === 3 ? bmp(A, 'radio3', 1.6) : 0
    const map3 = b === 3 ? 1 : b === 4 ? 1 - pp(A, 'breaks4', 0.4) : 0
    const dimOffice = b === 4 ? pp(A, 'trading4', 0.5) : 0
    const checks = b === 4 ? pp(A, 'trading4', 0.4, 0.3) : 0
    const chainLine = two ? pp(A, 'chain2', 0.6, 0.3) : 1
    const [ox, oy] = c.office
    els.push(
      <g key="chain" opacity={chainO}>
        <line x1={P ? 24 : 60} y1={c.street} x2={P ? 516 : 900} y2={c.street} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
        {isBranch && <line x1={c.shops[0]} y1={c.y - c.h / 2 - 20} x2={c.shops[2]} y2={c.y - c.h / 2 - 20} stroke={PRI} strokeWidth="2.2" strokeDasharray="6 6" opacity={chainLine} />}
        {c.shops.map((x, i) => (
          <g key={i}>
            <Shop x={x} y={c.y} w={c.w} h={c.h} sign={isBranch ? 'branch' : 'shop'} signP={isBranch ? signP : 1} till={tillO * (isBranch ? 1 : 0)} tillHi={tillHi} check={checks} />
            <Pill x={x} y={c.tags} text="own prices" o={ownO} hi={ownHi} />
          </g>
        ))}
        <HeadOffice x={ox} y={oy} o={officeO} dim={dimOffice} hi={b === 3 ? bmp(A, 'controller3', 1.4) : 0} />
        {c.shops.map((x, i) => <Arrow2 key={`ar${i}`} a={[ox + (i - 1) * 30, oy + 44]} b={[x, c.y - c.h / 2 - 40]} p={arrowP} o={officeO} c={PRI} />)}
        {b === 4 && <Pill x={ox} y={oy + 4} text="closed" tone="warn" o={pp(A, 'day4', 0.4)} />}
        {map3 > 0.001 && (
          <g opacity={map3}>
            <Shop x={c.ghost[0]} y={c.ghost[1]} w={P ? 84 : 90} h={P ? 48 : 54} sign="own shop" ghost={1} o={b === 3 ? pp(A, 'owner3', 0.4) : 1} />
            <Pill x={c.ghostTag[0]} y={c.ghostTag[1]} anchor="start" text="= autonomous AP" o={b === 3 ? pp(A, 'owner3', 0.4, 0.2) : 1} hi={b === 3 ? bmp(A, 'autonomous3', 1.4) : 0} />
            {(() => {
              const k = b === 3 ? pp(A, 'staff3', 0.5) : 1
              const x0 = c.shops[0] - c.w / 2, x1 = c.shops[2] + c.w / 2
              const label = b === 3 && !on(A, 'radio3') ? '= lightweight AP' : '= lightweight AP · radio'
              return (
                <g opacity={k}>
                  {!P && <path d={`M ${x0} ${c.bracket - 10} L ${x0} ${c.bracket} L ${x1} ${c.bracket} L ${x1} ${c.bracket - 10}`} fill="none" stroke={PRI} strokeWidth="2.2" />}
                  {P && <path d={`M ${x0} ${c.bracket - 8} L ${x0} ${c.bracket} L ${x1} ${c.bracket} L ${x1} ${c.bracket - 8}`} fill="none" stroke={PRI} strokeWidth="2.2" />}
                  <Pill x={c.staffTag[0]} y={c.staffTag[1] + (P ? 12 : 0)} anchor={P ? 'start' : 'middle'} text={label} p={b === 3 ? (on(A, 'radio3') ? mix(16 / 24, 1, tpc(A, 'radio3', ' · radio')) : tpc(A, 'staff3', label)) : 1} hi={tillHi} />
                </g>
              )
            })()}
            <Pill x={c.wlcTag[0]} y={c.wlcTag[1]} anchor="start" text="= WLC" o={b === 3 ? pp(A, 'controller3', 0.4) : 1} />
            <TLine x={c.push[0]} y={c.push[1]} anchor={c.pushAnchor} text="= configuration, pushed" p={b === 3 ? (on(A, 'pushes3') ? 1 : 0) : 1} o={b === 3 ? pp(A, 'pushes3', 0.3) : 1} s={19} w={800} />
          </g>
        )}
      </g>,
    )
  }
  if (b === 4) els.push(<Pill key="breaks" x={c.breaks[0]} y={c.breaks[1]} anchor="start" text="where it breaks" tone="warn" o={pp(A, 'breaks4', 0.4) * (1 - pp(A, 'local4', 0.3))} />)
  return <g>{els}</g>
}

// =====================================================================================================================
// 18 · join — How a lightweight access point joins (`ap-join`), on np-2-3e's HqAir `join` layout
// =====================================================================================================================
const JOIN_STEPS = ['DHCP: an address', 'find a controller', 'secured CAPWAP tunnel', 'download config', 'keep managing']
const JOIN_KEYS = [['one0', 0], ['two1', 1], ['three4', 4], ['four5', 5], ['five6', 6]]
// the step list (desktop right column; phone the band, folding to its title)
function StepRail({ P, steps = [], o = 1, fold = 0, gone = 0, chips }) {
  if (!(o > 0.001)) return null
  const g = P ? { x: 24, title: 476, rows: [508, 538, 568, 598, 628] } : { x: 600, title: 120, rows: [172, 232, 292, 352, 412] }
  const rowsO = 1 - clamp(fold)
  return (
    <g opacity={o * (1 - clamp(gone))} data-obj="join steps">
      <TLine x={g.x} y={g.title} text="How a lightweight AP joins" s={20} w={800} fill={SEC} halo={false} />
      {rowsO > 0.001 && steps.map((st, i) => (st.n > 0.001 &&
        <g key={i} opacity={rowsO * clamp(st.n)}>
          <circle cx={g.x + 14} cy={g.rows[i] - 7} r="14" fill={SURF} stroke={PRI} strokeWidth="2.2" />
          <Txt x={g.x + 14} y={g.rows[i]} s={19} w={900}>{i + 1}</Txt>
          <TLine x={g.x + 40} y={g.rows[i]} text={JOIN_STEPS[i]} p={st.p} s={P ? 19 : 20} w={700} hi={dflt(st.hi, 0)} halo={false} />
        </g>
      ))}
      {rowsO > 0.001 && chips && <g opacity={rowsO}>{chips(g)}</g>}
    </g>
  )
}
const ptAlong = (G, path, k) => { const pts = hqPath(G, path); return pts.length > 1 ? along(pts, k) : pts[0] }
function ApJoin({ A, P }) {
  const b = A.b
  const t = A.t
  const G = hqGeo(P, 'join')
  const N = G.nodes
  const els = []
  // ---- step list state
  const steps = JOIN_STEPS.map((text, i) => {
    const [k, bi] = JOIN_KEYS[i]
    if (b < bi) return { n: 0, p: 0 }
    if (b > bi) return { n: 1, p: 1 }
    return { n: pp(A, k, 0.3), p: tpc(A, k, text) }
  })
  // phone: the list folds to its title whenever the band holds something
  const fold = !P || b < 2 ? 0 : b === 2 ? pp(A, 'numbered2', 0.3)
    : b === 3 ? Math.max(1 - pp(A, 'share3', 0.3), pp(A, 'thirtythree3', 0.3))
    : b === 4 ? pp(A, 'fortysix4', 0.3)
    : b === 5 ? (1 - pp(A, 'four5', 0.3)) * 0 + pp(A, 'downloads5', 0.3)
    : b === 6 ? 1 - pp(A, 'five6', 0.3)
    : b === 7 ? pp(A, 'one7', 0.3) : 1
  const gone = !P ? 0 : b === 8 ? pp(A, 'notice8', 0.3) : b === 6 ? pp(A, 'twins6', 0.3) : b === 7 ? 1 - pp(A, 'payoff7', 0.3) : 0
  // ---- the map
  const lap1O = b === 0 ? mix(0.35, 1, pp(A, 'lap10', 0.5)) : 1
  const lap2O = b < 6 ? 0.35 : b === 6 ? mix(0.35, 1, pp(A, 'five6', 0.5)) : 1
  const cellK = b < 6 ? 0 : b === 6 ? pp(A, 'five6', 0.6, 0.3) : 1
  const hullO = b === 0 ? pp(A, 'sixty0', 0.5) : b <= 3 ? 1 : b === 4 ? 1 - pp(A, 'three4', 0.4) : 0
  const hullGlow = b === 3 ? bmp(A, 'share3', 1.6) : 0
  const configured = b > 6 || (b === 6 && on(A, 'five6'))
  // StaffLaptop: appears in LAP2's cell on «roaming» and slides into LAP1's
  const roamK = b < 6 ? 0 : b === 6 ? pp(A, 'roaming6', 1.2, 0.4) : 1
  const laptopO = b < 6 ? 0 : b === 6 ? pp(A, 'roaming6', 0.4) : 1
  const lapHome = [N.StaffLaptop.x, N.StaffLaptop.y]
  const lapFrom = P ? [330, 392] : [402, 352]
  const lapAt = lerpP(lapFrom, lapHome, smooth(roamK))
  // b7 payoff: SSIDs on both LAPs (above the icons), ✓ on both
  const ssidP = b < 7 ? 0 : b === 7 ? tpc(A, 'every7', 'Brightwater-Staff') : 1 - pp(A, 'notice8', 0.4)
  const lapOk = b < 7 ? 0 : b === 7 ? pp(A, 'both7', 0.4, 0.8) : 1
  const sideHi = b === 8 ? bmp(A, 'side8', 1.6) : 0
  const chO = b < 6 ? 0 : b === 6 ? pp(A, 'channels6', 0.4) : b === 7 ? 1 - pp(A, 'payoff7', 0.4) : 0
  const chAt = (id) => P ? [N[id].nameAt[0], N[id].nameAt[1] + 26, 'start'] : [N[id].nameAt[0], N[id].nameAt[1] + 28, 'start']
  const lapNode = (id, o, extra = {}) => ({
    o, arcs: configured ? 1 : 0,
    cell: cellK > 0.001 ? { p: cellK, o: 0.8 } : undefined,
    ssid: ssidP > 0.001 ? { text: 'Brightwater-Staff', p: b === 7 ? ssidP : 1, o: b === 8 ? ssidP : 1, at: [N[id].x, N[id].y - (P ? 44 : 46), 'middle'] } : undefined,
    ch: chO > 0.001 ? { text: id === 'LAP1' ? 'ch 1' : 'ch 6', o: chO, at: chAt(id) } : undefined,
    ...extra,
  })
  const laptopDrop = b === 8 ? pp(A, 'laptop8', 0.4) : 0
  const nodes = {
    WLC1: { hi: b === 7 ? pp(A, 'payoff7', 0.4) * (1 - pp(A, 'one7', 0.6, 1.2)) : 0, subO: b < 3 ? 0 : b === 3 ? pp(A, 'share3', 0.3) : 1, subP: b === 3 ? tpc(A, 'share3', '10.61.60.2') : 1 },
    LAP1: lapNode('LAP1', lap1O),
    LAP2: lapNode('LAP2', lap2O),
    StaffLaptop: {
      o: laptopO, at: lapAt, hi: b === 8 ? Math.max(pp(A, 'notice8', 0.4) * (1 - pp(A, 'laptop8', 0.4, 1.5)), 0) : 0,
      dropped: laptopDrop,
      air: { to: roamK < 0.5 ? 'LAP2' : 'LAP1', o: roamK > 0.35 && roamK < 0.65 ? 0 : 1, style: laptopDrop > 0.5 ? 'warn' : 'dotted' },
    },
  }
  // CAPWAP tubes: LAP1's from «CAPWAP» (b4), LAP2's on «five» (b6)
  const tube1 = b < 4 ? 0 : b === 4 ? pp(A, 'capwap4', 1.0, 0, lin) : 1
  const tube2 = b < 6 ? 0 : b === 6 ? pp(A, 'five6', 0.6, 0, lin) : 1
  const tubes = { lap1: { p: tube1, o: tube1 > 0 ? 1 : 0 }, lap2: { p: tube2, o: tube2 > 0 ? 1 : 0 } }
  const tlO = b < 4 ? 0 : 1
  const tubeLabels = P
    ? { above: { text: 'CAPWAP', o: b === 4 ? pp(A, 'capwap4', 0.4, 0.6) : tlO } }
    : {
      above: { text: 'UDP 5246 · control', o: b === 4 ? pp(A, 'fortysix4', 0.3) : tlO, p: b === 4 ? tpc(A, 'fortysix4', 'UDP 5246 · control') : 1 },
      below: { text: 'UDP 5247 · data', o: b === 4 ? pp(A, 'fortyseven4', 0.3) : tlO, p: b === 4 ? tpc(A, 'fortyseven4', 'UDP 5247 · data') : 1 },
    }
  const ports = {
    'CoreSW-LAP1': { o: b === 0 ? pp(A, 'five0', 0.3) : b <= 3 ? 1 : b === 4 ? 1 - pp(A, 'three4', 0.3) : 0, at: 0.5 },
    gi01: { o: b < 3 ? 1 : b === 3 ? 1 - pp(A, 'broadcast3', 0.2, 0.45) * (1 - pp(A, 'broadcast3', 0.3, 1.4)) : 0, at: 0.45 },
  }
  const hulls = { v60: { o: hullO, glow: 0.6 * hullGlow, label: 'VLAN 60', labelO: P ? 1 : b === 2 ? 1 - pp(A, 'numbered2', 0.3) : b === 3 ? pp(A, 'share3', 0.4, 0.3) : 1, ...(P ? { labelAt: [500, 110, 'end'] } : {}) } }
  // ---- chips riding the map
  const chips = []
  if (b === 0) {
    // «DHCP»: the address rides CoreSW → LAP1, then settles under LAP1's name
    const k = pp(A, 'dhcp0', 0.8, 0, lin)
    if (on(A, 'dhcp0')) chips.push({ path: ['CoreSW', 'LAP1'], p: Math.min(k * 1.25, 1) * 0.86, text: '', o: k < 0.8 ? 1 : 0 })
  }
  if (b === 5) {
    ;[['ssids5', 'SSID'], ['security5', 'WPA2'], ['maps5', 'VLAN']].forEach(([k]) => {
      const kk = pp(A, k, 0.8, 0, lin)
      if (on(A, k) && kk < 1) chips.push({ path: ['WLC1', 'CoreSW', 'LAP1'], p: kk * 0.9, text: '' })
    })
  }
  if (b === 7) {
    const kk = pp(A, 'both7', 0.8, 0, lin)
    if (on(A, 'both7') && kk < 1) {
      chips.push({ path: ['WLC1', 'CoreSW', 'LAP1'], p: kk * 0.9, text: '' })
      chips.push({ path: ['WLC1', 'CoreSW', 'LAP2'], p: kk * 0.9, text: '' })
    }
  }
  // ---- overlays (children)
  const kids = []
  const L1 = [N.LAP1.x, N.LAP1.y], CS = [N.CoreSW.x, N.CoreSW.y], W1 = [N.WLC1.x, N.WLC1.y]
  const nm1 = N.LAP1.nameAt
  // b0: "LAP = lightweight AP" (until b1 «two»)
  const lapTagO = b === 0 ? pp(A, 'stands0', 0.3) : b === 1 ? 1 - pp(A, 'two1', 0.3) : 0
  kids.push(<TLine key="laptag" x={nm1[0]} y={nm1[1] + (P ? 24 : 26)} text="LAP = lightweight AP" o={lapTagO} p={b === 0 ? tpc(A, 'stands0', 'LAP = lightweight AP') : 1} s={19} w={600} fill={SEC} />)
  // b0: PoE bolt down the link
  if (b === 0 && on(A, 'poe0')) {
    const k = pp(A, 'poe0', 0.6, 0, lin)
    const [bx, by] = along([CS, L1], mix(0.1, 0.8, k))
    kids.push(<g key="poe" opacity={1 - pp(A, 'poe0', 0.3, 0.9)}><StoryGlyph kind="power" x={bx} y={by} s={0.8} /></g>)
  }
  // the address chip (b0 «DHCP» → b2 «numbered»), resting under LAP1's tag
  const addrAt = P ? [118, 404] : [300, 370]
  const addrO = b === 0 ? pp(A, 'dhcp0', 0.3, 0.75) : b === 1 ? 1 : b === 2 ? 1 - pp(A, 'numbered2', 0.3) : 0
  kids.push(<RideChip key="addr" x={addrAt[0]} y={addrAt[1]} text="10.61.60.21" o={addrO} />)
  kids.push(<TLine key="addrsub" x={P ? addrAt[0] : addrAt[0] + 72} y={P ? addrAt[1] + 32 : addrAt[1] + 7} text="from .21 up" o={addrO * (b === 0 ? pp(A, 'dhcp0', 0.3, 1) : 1)} s={19} w={600} fill={SEC} anchor={P ? 'middle' : 'start'} />)
  // "(empty)" → b5 opens into a card → b6 "config ✓"
  const emptyAt = P ? [74, 276] : [100, 300]
  const emptyO = b === 0 ? pp(A, 'configuration0', 0.3) : b < 5 ? 1 : b === 5 ? 1 - pp(A, 'downloads5', 0.3) : 0
  kids.push(<Pill key="empty" x={emptyAt[0]} y={emptyAt[1]} text="(empty)" dash o={emptyO} />)
  const cfgO = b < 6 ? 0 : b === 6 ? pp(A, 'five6', 0.4, 0.3) : b === 7 ? (P ? 1 - pp(A, 'every7', 0.3) : 1) : P ? 0 : 1 - pp(A, 'notice8', 0.3)
  kids.push(<Pill key="cfgok" x={emptyAt[0]} y={emptyAt[1]} text="config ✓" o={cfgO} />)
  // b1: "?" over LAP1; ripples (b1 «broadcasting», b3 «broadcast»)
  const qO = b === 1 ? pp(A, 'finds1', 0.3) : b === 2 ? 1 - pp(A, 'numbered2', 0.3) : b === 3 ? 1 - pp(A, 'broadcast3', 0.3, 0.8) : 0
  kids.push(<QDisc key="q" x={L1[0] + (P ? 32 : 40)} y={L1[1] - (P ? 34 : 40)} o={qO} />)
  const ripO = b === 1 ? pp(A, 'broadcasting1', 0.3) * (1 - pp(A, 'option1', 0.4, 1.2)) : b === 3 ? pp(A, 'broadcast3', 0.3) * (1 - pp(A, 'thirtythree3', 0.4)) : 0
  kids.push(<Ripples key="rip" A={A} x={L1[0]} y={L1[1]} o={ripO} r1={P ? 190 : 200} toward={W1} spread={P ? 20 : 30} />)
  // b2: the DHCP offer card (desktop under the map, phone in the band)
  if (b === 2 || (b === 3 && !on(A, 'share3', 0.4))) {
    const cO = b === 2 ? pp(A, 'numbered2', 0.4) : 1 - pp(A, 'share3', 0.4)
    const c = P ? { x: 24, y: 494, w: 492, h: 148, title: 520, rows: [550, 576, 602], val: 628, tx: 40 } : { x: 40, y: 360, w: 540, h: 152, title: 386, rows: [414, 442, 470], val: 496, tx: 60 }
    const rows = [['three2', 'option 3 · default gateway'], ['six2', 'option 6 · DNS'], ['fortythree2', 'option 43 · vendor-specific']]
    const val = P ? '→ controller (other subnet)' : '(when it’s on another subnet)'
    kids.push(
      <g key="offer" opacity={cO}>
        <Card x={c.x} y={c.y} w={c.w} h={c.h} />
        <TLine x={c.tx} y={c.title} text="a DHCP offer (example)" s={19} w={800} fill={SEC} halo={false} />
        {rows.map(([k, tx], i) => <TLine key={i} x={c.tx} y={c.rows[i]} text={tx} p={b === 2 ? tpc(A, k, tx) : 1} s={19} w={700} halo={false} hi={b === 2 && i === 2 ? bmp(A, 'ctrladdr', 1.4) : 0} />)}
        {!P && <TLine x={c.tx + bw(rows[2][1], 19, 700) + 14} y={c.rows[2]} text="→ controller’s address" p={b === 2 ? (on(A, 'ctrladdr') ? 1 : 0) : 1} o={b === 2 ? pp(A, 'ctrladdr', 0.3) : 1} s={19} w={800} halo={false} />}
        <TLine x={c.tx + 20} y={c.val} text={val} p={b === 2 ? (on(A, 'ctrladdr') ? 1 : 0) : 1} o={b === 2 ? pp(A, 'ctrladdr', 0.3) : 1} s={19} w={P ? 700 : 600} fill={P ? PRI : SEC} halo={false} />
      </g>,
    )
  }
  // b3: WLC1 answers "here: 10.61.60.2" (rides WLC1 → CoreSW → LAP1, settles under LAP1)
  if (b === 3) {
    const k = pp(A, 'broadcast3', 1.2, 0.5, lin)
    const hereO = pp(A, 'broadcast3', 0.3, 0.5)
    // starts just right of WLC1, so the wide chip never crosses the frame's left edge
    const path = [[Math.max(W1[0], P ? 130 : 124), W1[1]], ...hqPath(G, ['CoreSW', 'LAP1']), addrAt]
    const at = along(path, k)
    if (hereO > 0.001) kids.push(<g key="here" opacity={hereO}><RideChip x={at[0]} y={at[1]} text="here: 10.61.60.2" tone="ok" /><OkDot x={at[0] + bw('here: 10.61.60.2', 19, 800) / 2 + 22} y={at[1]} o={k > 0.98 ? 1 : 0} /></g>)
    const ls = P ? { y: 576 } : { y: 452 }
    kids.push(<LabStrip key="lab" P={P} y={ls.y} lab={33} text={P ? 'LAP1 and LAP2 find WLC1' : 'LAP1 and LAP2 find WLC1 by broadcast'} sub={P ? 'by broadcast' : undefined} o={pp(A, 'thirtythree3', 0.3)} p={tpc(A, 'thirtythree3', 'Lab 33 · LAP1 and LAP2 find WLC1 by broadcast')} />)
  }
  if (b === 4 && !on(A, 'three4', 0.4)) kids.push(<LabStrip key="lab" P={P} y={P ? 576 : 452} lab={33} text={P ? 'LAP1 and LAP2 find WLC1' : 'LAP1 and LAP2 find WLC1 by broadcast'} sub={P ? 'by broadcast' : undefined} o={1 - pp(A, 'three4', 0.4)} />)
  // b4: the lock on the span, "CAPWAP (secured)" (desktop), the legend (phone) and the aid tag
  if (b >= 4) {
    const lockO = b === 4 ? pp(A, 'secured4', 0.3) : 1
    const mid = lerpP(W1, CS, 0.5)
    kids.push(<Lock key="lock" x={mid[0]} y={mid[1]} o={lockO * (P ? 1 : 1)} />)
    if (!P) {
      const lbO = b === 4 ? pp(A, 'capwap4', 0.4, 0.6) : b === 5 ? 1 : b === 6 ? 1 - pp(A, 'five6', 0.4) : 0
      const at = along([L1, CS], 0.35)
      kids.push(<TLine key="capwap" x={at[0] - 18} y={at[1] + 6} text="CAPWAP (secured)" anchor="end" o={lbO} s={19} w={800} />)
    }
    if (b === 4) {
      const aidO = pp(A, 'ctl4', 0.3)
      const aidHi = bmp(A, 'fortyseven4k2', 1.4)
      if (P) {
        kids.push(
          <TLine key="lg1" x={270} y={548} anchor="middle" text="UDP 5246 = control" o={pp(A, 'fortysix4', 0.3)} p={tpc(A, 'fortysix4', 'UDP 5246 = control')} s={19} w={800} />,
          <TLine key="lg2" x={270} y={576} anchor="middle" text="UDP 5247 = data" o={pp(A, 'fortyseven4', 0.3)} p={tpc(A, 'fortyseven4', 'UDP 5247 = data')} s={19} w={800} />,
          <Pill key="aid" x={270} y={614} text="control 46 → data 47" o={aidO} hi={aidHi} />,
        )
      } else kids.push(<Pill key="aid" x={300} y={486} text="control 46 → data 47" o={aidO} hi={aidHi} />)
    }
    if (b === 5 && !on(A, 'four5', 0.3)) kids.push(<Pill key="aid" x={P ? 270 : 300} y={P ? 614 : 486} text="control 46 → data 47" o={1 - pp(A, 'four5', 0.3)} />)
  }
  // b5: LAP1's config card (desktop under LAP1, phone the band)
  if (b === 5 || (b === 6 && !on(A, 'five6', 0.4))) {
    const cO = b === 5 ? pp(A, 'downloads5', 0.4) : 1 - pp(A, 'five6', 0.4)
    const c = P ? { x: 24, y: 494, w: 492, h: 148, title: 518, rows: [546, 572, 598, 624], tx: 40 } : { x: 40, y: 360, w: 330, h: 156, title: 386, rows: [416, 444, 472, 500], tx: 58 }
    const rows = [['ssids5', 'SSID: Brightwater-Staff'], ['security5', 'WPA2 · AES'], ['maps5', '→ VLAN 10'], ['software5', 'software']]
    kids.push(
      <g key="cfg" opacity={cO}>
        <Card x={c.x} y={c.y} w={c.w} h={c.h} />
        <TLine x={c.tx} y={c.title} text="LAP1’s config" s={19} w={800} fill={SEC} halo={false} />
        {rows.map(([k, tx], i) => {
          const last = i === 3
          const ro = b === 5 ? (last ? pp(A, k, 0.3) : pp(A, k, 0.3, 0.8)) : 1
          return (
            <g key={i} opacity={ro}>
              {last && <CycleGlyph x={c.tx + 10} y={c.rows[i] - 7} s={0.8} />}
              <TLine x={c.tx + (last ? 28 : 0)} y={c.rows[i]} text={tx} p={b === 5 ? (last ? (on(A, k) ? 1 : 0) : tpc(A, k, tx, 0.8)) : 1} s={19} w={700} halo={false} />
            </g>
          )
        })}
      </g>,
    )
  }
  // b6: power bars, "example", the rogue and the evil twin, the lure, "ch 4.2"
  if (b === 6 || (b === 7 && !on(A, 'payoff7', 0.5))) {
    const out = b === 7 ? 1 - pp(A, 'payoff7', 0.4) : 1
    const pwO = b === 6 ? pp(A, 'power6', 0.3) : 1
    ;['LAP1', 'LAP2'].forEach(id => {
      const c = chAt(id)
      kids.push(<PowerBars key={`pw${id}`} x={c[0] + 66} y={c[1] + 2} o={pwO * chO} k={b === 6 ? pp(A, 'power6', 0.6) : 1} />)
    })
    kids.push(<TLine key="ex" x={P ? 300 : 380} y={P ? 430 : 372} text="example" anchor="middle" o={chO} s={19} w={600} fill={SEC} />)
    const rogueAt = P ? [450, 150] : [530, 160]
    const rO = (b === 6 ? pp(A, 'rogue6', 0.4) : 1) * out
    kids.push(<g key="rogue" opacity={rO}>
      <path d={dOf(P ? [[CS[0] + 32, CS[1]], [rogueAt[0] - 30, rogueAt[1]]] : [[CS[0] + 48, CS[1] + 6], [rogueAt[0] - 36, rogueAt[1]]])} fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="7 6" />
      <ApCell P={P} x={rogueAt[0]} y={rogueAt[1]} ghost={1} whatIf={1} whatIfText="rogue" whatIfTag={P ? [rogueAt[0], 202] : undefined} />
    </g>)
    const twinAt = P ? [400, 556] : [860, 372]
    const tO = (b === 6 ? pp(A, 'twins6', 0.4) : 1) * out
    kids.push(<g key="twin" opacity={tO}>
      <ApCell P={P} x={twinAt[0]} y={twinAt[1]} ghost={1} whatIf={1} whatIfText="evil twin" />
      <TLine x={P ? twinAt[0] : 920} y={P ? 604 : 432} anchor={P ? 'middle' : 'end'} text="Brightwater-Staff" s={19} w={700} />
    </g>)
    // the lure: an amber dashed curve from StaffLaptop toward the twin
    const lk = b === 6 ? pp(A, 'lure6', 0.8, 0, lin) : 1
    if (lk > 0.001) {
      const a = [lapAt[0] + (P ? 22 : 30), lapAt[1] + 8], e = [twinAt[0] - (P ? 40 : 44), twinAt[1] + (P ? 0 : 20)]
      const ctl = P ? [200, 560] : [480, 480]
      const pts = Array.from({ length: 21 }, (_, i) => { const u = (i / 20) * lk; return [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * ctl[0] + u * u * e[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * ctl[1] + u * u * e[1]] })
      kids.push(<path key="lure" d={dOf(pts)} fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="8 6" opacity={out} />)
    }
    kids.push(<Pill key="ch42" x={P ? 150 : 860} y={P ? 556 : 474} text="ch 4.2" o={(b === 6 ? pp(A, 'four6', 0.3) : 1) * out} />)
  }
  // b7–b8: the WLAN card + passphrase chip (band), LAPs ✓, the laptop's lines, the LabStrip
  if (b >= 7) {
    const bandO = b === 7 ? pp(A, 'one7', 0.4) : 1 - pp(A, 'thirtythree8', 0.4)
    const c = P ? { x: 24, y: 494, w: 492, h: 52 } : { x: 40, y: 456, w: 330, h: 52 }
    const pass = b === 7 && !on(A, 'once7') ? 'passphrase' : 'new passphrase'
    const passP = b === 7 && on(A, 'once7') ? tpc(A, 'once7', 'new passphrase') : 1
    const chipAt = P ? [24, 588] : [390, 482]
    kids.push(<g key="wlan" opacity={bandO}>
      <Card x={c.x} y={c.y} w={c.w} h={c.h} hi={b === 7 ? bmp(A, 'every7', 1.4) : 0} />
      <TLine x={c.x + 16} y={c.y + 33} text="WLC1 · WLAN: Brightwater-Staff" p={b === 7 ? tpc(A, 'one7', 'WLC1 · WLAN: Brightwater-Staff') : 1} s={19} w={800} halo={false} />
      <Pill x={chipAt[0]} y={chipAt[1]} anchor="start" text={pass} p={passP} iconW={30} icon={<KeyGlyph x={0} y={0} s={0.9} />} o={b === 7 ? pp(A, 'one7', 0.3, 0.6) : 1} hi={b === 7 ? bmp(A, 'once7', 1.2) : 0} />
      {b === 8 && <Pill x={chipAt[0] + bw('new passphrase', 19, 800) + 70} y={chipAt[1]} anchor="start" text="leaked" tone="warn" o={pp(A, 'leaks8', 0.3)} />}
    </g>)
    // ✓ on both LAPs
    ;['LAP1', 'LAP2'].forEach(id => {
      const n = N[id]
      kids.push(<g key={`ok${id}`}><Glow x={n.x - 34} y={n.y - 26} w={68} h={52} k={sideHi} rx={10} /><Check x={n.x + (P ? 24 : 30)} y={n.y - (P ? 22 : 26)} s={0.7} o={lapOk} /></g>)
      if (b === 7) kids.push(<g key={`bu${id}`}>{burstAt(A, 'both7', n.x + (P ? 24 : 30), n.y - (P ? 22 : 26), { r: 16, delay: 0.8 })}</g>)
    })
    if (b === 8) {
      const ny = lapAt[1] + (P ? 38 : 36)
      const l1 = 'PSK: every laptop,', l2 = 'by hand ', l3 = '→ Lab 34'
      const hO = pp(A, 'hand8', 0.3)
      const costHi = bmp(A, 'cost8', 1.4)
      const x0 = Math.max(P ? 28 : 40, lapAt[0] - bw(l1, 19, 700) / 2)
      kids.push(<g key="psk" opacity={hO}>
        <TLine x={x0} y={ny + 26} text={l1} p={tpc(A, 'hand8', l1)} s={19} w={700} hi={costHi} />
        <TLine x={x0} y={ny + 50} text={l2} p={tpc(A, 'hand8', l2, 0.8)} s={19} w={700} hi={costHi} />
        <TLine x={x0 + bw(l2, 19, 700)} y={ny + 50} text={l3} p={tpc(A, 'hand8', l3, 1.1)} s={19} w={800} hi={Math.max(costHi, bmp(A, 'l34fix', 1.6))} />
      </g>)
      kids.push(<LabStrip key="lab8" P={P} y={P ? 576 : 452} lab={33} text="step 5 · laptops by hand" o={pp(A, 'thirtythree8', 0.3, 0.3)} p={tpc(A, 'thirtythree8', 'Lab 33 · step 5 · laptops by hand', 0.3)} />)
    }
  }
  // the b1 "DHCP option" / "DNS" chips under step 2 (desktop) or beside it (phone); gone on «three» (b4)
  const optO = b < 1 ? 0 : b === 1 ? pp(A, 'option1', 0.3) : b < 4 ? 1 : b === 4 ? 1 - pp(A, 'three4', 0.3) : 0
  const dnsO = b === 1 ? pp(A, 'dns1', 0.3) : optO
  const stepChips = g => {
    const y = P ? g.rows[1] - 7 : g.rows[1] + 30
    const x = P ? 230 : g.x + 40
    return (
      <g>
        <Pill x={x} y={y} anchor="start" text="DHCP option" o={optO} />
        <Pill x={x + bw('DHCP option', 19, 800) + 36} y={y} anchor="start" text="DNS" o={dnsO} />
      </g>
    )
  }
  els.push(<DockChip key="dock" P={P} text={DOCK4} />)
  els.push(
    <HqAir key="hq" P={P} t={t} reduced={A.reduced} layout="join" nodes={nodes} tubes={tubes} tubeLabels={tubeLabels} ports={ports} hulls={hulls} chips={chips}>
      {kids}
    </HqAir>,
  )
  els.push(<StepRail key="steps" P={P} steps={steps} fold={fold} gone={gone} chips={stepChips} />)
  return <g>{els}</g>
}

// =====================================================================================================================
// 19 · local — Where the data goes (`ap-local`, match cut from join), on np-2-3e's HqAir `local` and `branch` layouts
// =====================================================================================================================
// a chip in a dashed wrapper that opens (the CAPWAP wrapper, «unwraps»)
function WrapChip({ x, y, text, o = 1, open = 0 }) {
  if (!(o > 0.001)) return null
  const W = bw(text, 19, 800) + 22, H = 28
  const k = clamp(open)
  return (
    <g opacity={o}>
      {k < 0.999 && (
        <g opacity={1 - k}>
          <path d={`M ${x - W / 2 - 8} ${y - H / 2 - 8 - 10 * k} L ${x + W / 2 + 8} ${y - H / 2 - 8 - 10 * k}`} stroke={PURPLE} strokeWidth="2.4" strokeDasharray="5 4" />
          <path d={`M ${x - W / 2 - 8} ${y + H / 2 + 8 + 10 * k} L ${x + W / 2 + 8} ${y + H / 2 + 8 + 10 * k}`} stroke={PURPLE} strokeWidth="2.4" strokeDasharray="5 4" />
          <rect x={x - W / 2 - 8} y={y - H / 2 - 8} width={W + 16} height={H + 16} rx="10" fill="none" stroke={PURPLE} strokeWidth="2.4" strokeDasharray="5 4" opacity={1 - k} />
        </g>
      )}
      <RideChip x={x} y={y} text={text} />
    </g>
  )
}
function ApLocal({ A, P }) {
  const b = A.b
  const t = A.t
  const els = []
  // ---- the local map (b0–b4 «branch»)
  const localO = b < 4 ? 1 : b === 4 ? 1 - pp(A, 'branch4', 0.4) : 0
  const branchO = b < 4 ? 0 : b === 4 ? pp(A, 'branch4', 0.45, 0.4) : 1
  const morphK = b === 0 ? (A.reduced ? 1 : smooth(clamp(t / 0.6))) : 1
  const G = hqGeo(P, 'local', morphK < 1 ? { from: 'join', k: morphK } : undefined)
  const GL = hqGeo(P, 'local')
  const N = GL.nodes
  // the "?" (b0 «question» → b1 «thinking» ✓)
  const qO = b === 0 ? pp(A, 'question0', 0.3) : b === 1 ? 1 : 0
  const qDone = b === 1 ? pp(A, 'thinking1', 0.4) : 0
  const dockO = !P ? 1 : b === 0 ? 1 - pp(A, 'question0', 0.3) : b === 1 ? pp(A, 'thinking1', 0.4, 1.2) : 1
  els.push(<DockChip key="dock" P={P} text={DOCK4} o={dockO} />)
  if (qO > 0.001) {
    const qx = P ? 506 : 262
    els.push(<Pill key="qpill" x={qx} y={47} anchor={P ? 'end' : 'start'} text={qDone > 0.5 ? 'tunnel ✓' : '?'} tone={qDone > 0.5 ? 'ok' : 'warn'} o={qO * (P && b === 1 ? 1 - pp(A, 'thinking1', 0.3, 1.0) : 1)} hi={b === 1 ? bmp(A, 'thinking1', 1.2) : 0} />)
  }
  if (localO > 0.001) {
    // laptop: LAP1's cell, then (b2 «roaming») LAP2's
    const roamK = b < 2 ? 0 : b === 2 ? pp(A, 'roaming2', 1.0, 0.2) : 1
    const lapTo = P ? [330, 400] : [550, 352]
    const lapAt = morphK < 1 ? null : lerpP([N.StaffLaptop.x, N.StaffLaptop.y], lapTo, smooth(roamK))
    const guestO = b < 3 ? 0 : pp(A, 'detour3', 0.4)
    const nodes = {
      WLC1: { subO: 1, hi: b === 2 ? Math.max(pp(A, 'central2', 0.4) * (1 - pp(A, 'roaming2', 0.4, 1)), bmp(A, 'place2', 1.4)) : 0 },
      StaffPC2: { subO: 1, hi: b === 0 ? pp(A, 'meters0', 0.4) * (1 - pp(A, 'where0', 0.4)) : 0 },
      LAP1: { cell: {}, arcs: 1 },
      LAP2: { cell: {}, arcs: 1 },
      StaffLaptop: { at: lapAt || undefined, hi: b === 0 ? pp(A, 'stafflaptop0', 0.3) * (1 - pp(A, 'pings0', 0.4, 0.8)) : 0, air: { to: roamK < 0.5 ? 'LAP1' : 'LAP2', o: roamK > 0.3 && roamK < 0.7 ? 0 : 1 } },
      GuestPhone: { o: guestO },
    }
    const tubes = { lap1: { p: 1, hi: b === 2 ? bmp(A, 'tunnels2', 1.4) : 0 }, lap2: { p: 1, hi: b === 2 ? bmp(A, 'tunnels2', 1.4) : 0 } }
    const tlO = b < 2 ? 1 : b === 2 ? 1 - pp(A, 'port2', 0.4) : 0
    const tubeLabels = P
      ? { above: { text: 'CAPWAP', o: tlO } }
      : { above: { text: 'UDP 5246 · control', o: tlO }, below: { text: 'UDP 5247 · data', o: tlO } }
    const portO = b < 2 ? 0 : b === 2 ? pp(A, 'port2', 0.4) : P ? 1 - pp(A, 'detour3', 0.3) : 1
    const ports = { gi01: { o: portO, hi: b === 2 ? bmp(A, 'port2', 1.4) : 0, at: P ? 0.5 : 0.3 } }
    const links = { gi01: { hi: b === 3 ? Math.max(bmp(A, 'trunk3', 1.6), 0) : 0 } }
    // the GUEST-IN gate (b3), placed on the WLC1 → CoreSW span just before CoreSW
    const CS = [N.CoreSW.x, N.CoreSW.y], W1 = [N.WLC1.x, N.WLC1.y], PC = [N.StaffPC2.x, N.StaffPC2.y]
    const gateAt = P ? [206, CS[1]] : [CS[0] - 66, CS[1]]
    const gateO = b === 3 ? pp(A, 'detour3', 0.4) : 0
    const gates = { guestIn: { o: gateO, at: gateAt, hi: b === 3 ? bmp(A, 'gateway3', 1.6) : 0 } }
    const chips = []
    const kids = []
    // the secured tunnel's padlock on the span stays from join
    const gN = G.nodes
    if (!P) kids.push(<Lock key="lock" x={(gN.WLC1.x + gN.CoreSW.x) / 2} y={gN.CoreSW.y} />)
    // b0: the ping stops at LAP1; "?"; the ghost path
    if (b === 0 && on(A, 'pings0')) {
      const k = pp(A, 'pings0', 0.5, 0, lin)
      const LA = [N.StaffLaptop.x, N.StaffLaptop.y], L1 = [N.LAP1.x, N.LAP1.y]
      const at = lerpP(LA, L1, 0.15 + 0.5 * k)
      kids.push(<RideChip key="ping" x={at[0]} y={at[1]} text="ping" />)
      kids.push(<QDisc key="pq" x={at[0] + 34} y={at[1] - 20} o={pp(A, 'where0', 0.3)} s={1 + 0.15 * bmp(A, 'where0', 1)} />)
    }
    if (b === 0) {
      const gO = pp(A, 'straight0', 0.5)
      const L1 = [N.LAP1.x, N.LAP1.y]
      const off = P ? 12 : 16
      const gp = [[L1[0] + off, L1[1] - 26], [CS[0] + off, CS[1] + 14], [PC[0] - (P ? 30 : 40), CS[1] + 14]]
      const gk = pp(A, 'straight0', 0.7, 0, lin)
      kids.push(<g key="ghost" opacity={gO}>
        <path d={dOf(gk < 1 ? partialPts2(gp, gk) : gp)} fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="8 6" />
        <QDisc x={gp[2][0] - 14} y={gp[2][1] - 28} o={pp(A, 'straight0', 0.3, 0.7)} />
      </g>)
      kids.push(<Pill key="most" x={P ? 24 : 590} y={P ? 256 : 118} anchor="start" text="most say:" tone="warn" dash o={pp(A, 'most0', 0.3)} />)
      kids.push(<Pill key="same" x={PC[0]} y={P ? 248 : 240} text="same switch" o={pp(A, 'meters0', 0.3)} />)
    }
    if (b === 1) {
      const fadeO = 1 - pp(A, 'local1', 0.4)
      kids.push(<Pill key="same" x={PC[0]} y={P ? 248 : 240} text="same switch" o={fadeO} />)
      kids.push(<Pill key="local" x={P ? 24 : N.LAP1.x} y={P ? 452 : 236} anchor={P ? 'start' : 'middle'} text="local mode" o={pp(A, 'local1', 0.3)} />)
      // the ping: LAP1 → CoreSW → WLC1 in the tunnel, unwrapped, then WLC1 → CoreSW → StaffPC2 as VLAN 10
      const k1 = pp(A, 'tunnel1', 1.0, 0, lin), k2 = pp(A, 'ten1', 1.0, 0, lin)
      if (on(A, 'tunnel1') && !on(A, 'ten1')) {
        const at = along(hqPath(GL, ['LAP1', 'CoreSW', 'WLC1']), mix(0.1, 0.86, k1))
        kids.push(<WrapChip key="ping1" x={at[0]} y={at[1]} text="ping" open={pp(A, 'unwraps1', 0.6)} />)
      }
      if (on(A, 'ten1')) {
        const at = along([W1, CS, PC], mix(0.08, 0.9, k2))
        kids.push(<RideChip key="ping2" x={at[0]} y={at[1]} text="ping · VLAN 10" o={k2 < 1 || !on(A, 'staffpc21', 0.6) ? 1 : 1 - pp(A, 'staffpc21', 0.4, 0.6)} />)
      }
      kids.push(<OkDot key="pcok" x={PC[0] + (P ? 30 : 38)} y={PC[1] - (P ? 22 : 26)} o={pp(A, 'staffpc21', 0.3)} />)
      kids.push(<g key="pcbu">{burstAt(A, 'staffpc21', PC[0] + (P ? 30 : 38), PC[1] - (P ? 22 : 26), { r: 14 })}</g>)
    }
    if (b === 2) {
      kids.push(<Pill key="one" x={W1[0]} y={P ? 244 : 238} text="one place" o={pp(A, 'central2', 0.3)} hi={bmp(A, 'place2', 1.4)} />)
      // roaming: the laptop's traffic still arrives at WLC1 (a dot rides LAP2's tube)
      const k = pp(A, 'roaming2', 1.0, 1.2, lin)
      if (on(A, 'roaming2', 1.2) && k < 1) chips.push({ path: ['LAP2', 'CoreSW', 'WLC1'], p: mix(0.08, 0.92, k), text: '' })
      const trunkO = pp(A, 'trunk2', 0.3), unO = pp(A, 'untagged2', 0.3), tgO = pp(A, 'tagged2', 0.3)
      const stHi = bmp(A, 'staff2', 1.2)
      if (!P) {
        kids.push(
          <TLine key="tr" x={W1[0] + 120} y={114} anchor="middle" text="Gi0/1 · trunk" p={tpc(A, 'trunk2', 'Gi0/1 · trunk')} o={trunkO} s={19} w={800} />,
          <TLine key="v60" x={W1[0] + 46} y={172} text="VLAN 60 · untagged (native)" p={tpc(A, 'untagged2', 'VLAN 60 · untagged (native)')} o={unO} s={19} w={700} hi={bmp(A, 'tunnels2', 1.2)} />,
          <TLine key="v10" x={W1[0] + 60} y={198} text="VLAN 10 · tagged" p={on(A, 'tagged2') ? 1 : 0} o={tgO} s={19} w={700} hi={stHi} />,
        )
      } else {
        const gp = pointAlong(GL.links.gi01.pts, 0.5)
        kids.push(
          <path key="lead" d={`M ${gp[0]} ${gp[1] + 16} L ${gp[0]} ${480}`} stroke={SEC} strokeWidth="1.8" strokeDasharray="4 4" opacity={trunkO} />,
          <TLine key="tr" x={24} y={500} text="Gi0/1 to WLC1: a trunk" p={tpc(A, 'trunk2', 'Gi0/1 to WLC1: a trunk')} o={trunkO} s={19} w={800} />,
          <TLine key="v60" x={24} y={528} text="VLAN 60 · native (untagged) · tunnels" p={tpc(A, 'untagged2', 'VLAN 60 · native (untagged) · tunnels')} o={unO} s={19} w={700} hi={bmp(A, 'tunnels2', 1.2)} />,
          <TLine key="v10" x={24} y={556} text="VLAN 10 · tagged · staff" p={on(A, 'tagged2') ? 1 : 0} o={tgO} s={19} w={700} hi={stHi} />,
        )
      }
    }
    if (b === 3) {
      if (!P) {
        kids.push(
          <TLine key="tr" x={W1[0] + 120} y={114} anchor="middle" text="Gi0/1 · trunk" s={19} w={800} o={1 - pp(A, 'earlier3', 0.4)} />,
          <TLine key="v60" x={W1[0] + 46} y={172} text="VLAN 60 · untagged (native)" s={19} w={700} o={1 - pp(A, 'earlier3', 0.4)} />,
          <TLine key="v10" x={W1[0] + 60} y={198} text="VLAN 10 · tagged" s={19} w={700} o={1 - pp(A, 'earlier3', 0.4)} />,
        )
      }
      const labO = pp(A, 'l33first', 0.3) * (1 - pp(A, 'earlier3', 0.4))
      const text = P ? 'step 1 the trunk' : 'step 1 the trunk · step 6 this ping in Simulation'
      const ly = P ? 576 : 452
      const f1 = bmp(A, 'first3', 1.6), f6 = bmp(A, 'ping3', 1.6)
      const tx = (P ? 24 : 40) + 54
      const full = `Lab 33 · ${text}`
      const seg = (part, k) => {
        if (!(k > 0.001)) return null
        const i = full.indexOf(part)
        return <Glow x={tx + 0.86 * bw(full.slice(0, i), P ? 19 : 20, 800) - 2} y={ly + (P ? 10 : 15)} w={0.86 * bw(part, P ? 19 : 20, 800) + 4} h={P ? 24 : 28} k={k} rx={6} pad={2} />
      }
      kids.push(<g key="lab" opacity={labO}>
        <LabStrip P={P} y={ly} lab={33} text={text} sub={P ? 'step 6: this ping in Simulation' : undefined} p={tpc(A, 'l33first', full)} />
        {seg('step 1', f1)}
        {P ? (f6 > 0.001 && <Glow x={tx - 2} y={ly + 40} w={bw('step 6', 19, 600) + 4} h={24} k={f6} rx={6} pad={2} />) : seg('step 6', f6)}
      </g>)
      // the guest scene's straight path (a ghost), then the detour
      const gO = pp(A, 'earlier3', 0.4) * (1 - pp(A, 'headquarters3', 0.4))
      const L2 = [N.LAP2.x, N.LAP2.y]
      kids.push(<g key="gh" opacity={gO}><HqWireGhost a={[L2[0] + 10, L2[1] - 30]} b={[CS[0] + 42, CS[1] + 14]} hi={bmp(A, 'straight3', 1.6)} /></g>)
      if (on(A, 'detour3')) {
        const k1 = pp(A, 'detour3', 1.0, 0.3, lin), k2 = pp(A, 'thirty3', 0.9, 0, lin)
        const stopX = gateAt[0] - (P ? 60 : 70)
        if (!on(A, 'thirty3')) {
          const at = along(hqPath(GL, ['GuestPhone', 'LAP2', 'CoreSW', 'WLC1']), mix(0.05, 0.94, k1))
          kids.push(<WrapChip key="g1" x={at[0]} y={at[1]} text="→ StaffPC2" o={pp(A, 'detour3', 0.3, 0.3)} open={0} />)
        } else {
          const x = mix(W1[0] + (P ? 26 : 40), stopX, smooth(k2))
          kids.push(<RideChip key="g2" x={x} y={CS[1] - (P ? 30 : 0)} text="VLAN 30" />)
          kids.push(<XBadge key="gx" x={P ? x + 62 : x} y={P ? CS[1] - 30 : CS[1] + 30} s={0.6} o={pp(A, 'stops3', 0.3)} tone="neutral" />)
        }
      }
      kids.push(<TLine key="gl" x={P ? 200 : gateAt[0] - 8} y={P ? 104 : 96} anchor={P ? 'middle' : 'end'} text="GUEST-IN" o={gateO} s={19} w={800} hi={bmp(A, 'gateway3', 1.6)} />)
    }
    els.push(
      <g key="local" opacity={localO}>
        <HqAir P={P} t={t} reduced={A.reduced} layout="local" geo={G} nodes={nodes} tubes={tubes} tubeLabels={tubeLabels} ports={ports} links={links} gates={gates} chips={chips}>
          {kids}
        </HqAir>
      </g>,
    )
  }
  if (branchO > 0.001) {
    const GB = hqGeo(P, 'branch')
    const NB = GB.nodes
    const AP = [NB.bAP.x, NB.bAP.y], SW = [NB.bSW.x, NB.bSW.y], PR = [NB.bPrinter.x, NB.bPrinter.y], W1 = [NB.WLC1.x, NB.WLC1.y], CS = [NB.CoreSW.x, NB.CoreSW.y]
    const wanPts = GB.wan.pts
    const wanBusy = b === 4 ? pp(A, 'wastes4', 0.3) : b === 5 ? 1 - pp(A, 'straight5', 0.3) : 0
    const wanDrop = b === 5 ? pp(A, 'drops5', 0.3) : 0
    const wan = {
      o: 1, p: b === 4 ? pp(A, 'wan4', 0.6) : 1, label: 'WAN link', labelO: b === 4 ? pp(A, 'wan4', 0.3, 0.3) : P && b === 6 ? 1 - pp(A, 'cloudmanaged6', 0.3) : 1,
      warn: wanBusy > 0.5 || (wanDrop > 0.5 && b === 5), dash: wanDrop > 0.5 && b === 5,
      sub: wanDrop > 0.5 ? 'down' : 'busy', subO: wanBusy > 0.001 ? wanBusy : b === 5 ? wanDrop : 0,
    }
    const kids = []
    const chips = []
    // the round trip: AP → switch → WAN → CoreSW → WLC1 → back → printer (1.6 s)
    if (b === 4 && on(A, 'printer4')) {
      const k = pp(A, 'printer4', 1.6, 0, lin)
      const trip = [AP, SW, ...[...wanPts].reverse(), W1, CS, ...wanPts, SW, PR]
      if (k < 1) kids.push(<RideChip key="trip" x={along(trip, k)[0]} y={along(trip, k)[1]} text="" />)
    }
    // the local shortcut (b5 «straight», b5 «working», b6 «locally»)
    const local = key => {
      if (!on(A, key)) return
      const k = pp(A, key, 0.6, 0, lin)
      if (k < 1) chips.push({ path: ['bAP', 'bSW', 'bPrinter'], p: mix(0.1, 0.9, k), text: '' })
    }
    if (b === 5) { local('straight5'); local('working5') }
    if (b === 6) local('locally6')
    const okO = b === 5 ? pp(A, 'straight5', 0.3, 0.6) * (on(A, 'drops5') ? (on(A, 'working5', 0.6) ? 1 : 0.35) : 1) : b === 6 ? 1 : 0
    kids.push(<OkDot key="prok" x={PR[0] + (P ? 30 : 36)} y={PR[1] - (P ? 26 : 30)} o={okO} />)
    if (b === 5) kids.push(<g key="bu">{burstAt(A, 'working5', PR[0] + (P ? 30 : 36), PR[1] - (P ? 26 : 30), { r: 14, delay: 0.6 })}</g>)
    // FlexConnect tag + sub
    const fxO = b < 5 ? 0 : b === 5 ? pp(A, 'flexconnect5', 0.3) : 1
    const fxAt = P ? [40, 528, 'start'] : [AP[0], 384, 'middle']
    kids.push(<Pill key="fx" x={fxAt[0]} y={fxAt[1] - 7} anchor={fxAt[2]} text="FlexConnect" o={fxO} p={b === 5 ? tpc(A, 'flexconnect5', 'FlexConnect') : 1} />)
    kids.push(<TLine key="fxs" x={P ? 40 : AP[0]} y={P ? 562 : 414} anchor={fxAt[2]} text="(local switching)" o={b < 5 ? 0 : b === 5 ? pp(A, 'switching5', 0.3) : 1} s={19} w={600} fill={SEC} />)
    // management to WLC1 (b5), to the cloud (b6)
    const mgO = b === 5 ? pp(A, 'manages5', 0.4) : b === 6 ? 1 - pp(A, 'cloudmanaged6', 0.4) : 0
    const mgPts = P ? [[AP[0] - 26, AP[1] - 22], [60, AP[1] - 50], [60, 200], [W1[0] - 30, W1[1] + 8]] : [[AP[0] - 20, AP[1] - 26], [AP[0] - 60, 184], [W1[0] + 30, 184], [W1[0] + 10, W1[1] - 18]]
    kids.push(<g key="mg" opacity={mgO}>
      <path d={dOf(mgPts)} fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="5 5" />
      <TLine x={P ? 70 : 460} y={P ? 330 : 176} anchor={P ? 'start' : 'middle'} text="management" s={19} w={700} />
    </g>)
    const cloudO = b < 6 ? 0 : pp(A, 'cloudmanaged6', 0.4)
    const cloud = { o: cloudO, dashed: false, glyph: 'dashboard', label: 'vendor’s cloud dashboard', labelO: b === 6 ? pp(A, 'dashboard6', 0.3) : 1, labelP: b === 6 ? tpc(A, 'dashboard6', 'vendor’s cloud dashboard') : 1 }
    if (b === 6) {
      const c = GB.cloud.at
      const mk = pp(A, 'management6', 0.6)
      const a = P ? [AP[0] + 24, AP[1] - 20] : [AP[0] + 14, AP[1] - 28], e = P ? [c[0] - 50, c[1] + 10] : [c[0] - 20, c[1] + 22]
      kids.push(<g key="mgc" opacity={pp(A, 'management6', 0.3)}><path d={dOf([a, lerpP(a, e, mk)])} fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="5 5" />
        <TLine x={P ? 150 : lerpP(a, e, 0.5)[0] + 14} y={P ? 400 : lerpP(a, e, 0.5)[1]} text="management" s={19} w={700} o={mk} /></g>)
      const ex = 'exam: autonomous vs lightweight'
      kids.push(<Pill key="exam" x={P ? 270 : 480} y={P ? 632 : 470} text={on(A, 'two6') ? ex : 'exam:'} o={pp(A, 'exam6', 0.3)} p={on(A, 'two6') ? 1 : 1} />)
    }
    const nodes = { WLC1: { subO: 0, hi: b === 4 ? pp(A, 'controller4', 0.4) * (1 - pp(A, 'wan4', 0.4, 1.4)) : 0 }, bAP: { arcs: 0 } }
    els.push(
      <g key="branch" opacity={branchO}>
        <HqAir P={P} t={t} reduced={A.reduced} layout="branch" nodes={nodes} wan={wan} cloud={cloud} chips={chips}>
          {kids}
        </HqAir>
      </g>,
    )
  }
  return <g>{els}</g>
}
// a ghost wired path (the guest scene's straight path): amber dashed
function HqWireGhost({ a, b, hi = 0 }) {
  return (
    <g>
      {hi > 0.001 && <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={WARN} strokeWidth="10" strokeLinecap="round" opacity={0.3 * hi} />}
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={WARN} strokeWidth="2.6" strokeDasharray="8 6" strokeLinecap="round" />
    </g>
  )
}
// the first k (0..1) of a polyline
function partialPts2(pts, k) {
  const L = pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0)
  let d = L * clamp(k)
  const out = [pts[0]]
  for (let i = 1; i < pts.length; i++) {
    const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
    if (d >= s) { out.push(pts[i]); d -= s; continue }
    out.push(lerpP(pts[i - 1], pts[i], s ? d / s : 0))
    break
  }
  return out
}

// =====================================================================================================================
// 20 · ap-compare — Autonomous vs lightweight (`ap-compare`, np-2-3e VsRows)
// =====================================================================================================================
const CMP_ROWS = [
  { label: 'Configuration', k: 'configuration0', b: 0, a: ['each0', 'on each AP'], bb: ['once0', 'once, on the controller'], pb: 'Light: once, on the WLC' },
  { label: 'Needs', k: 'needs0', b: 0, a: ['else0', 'nothing else'], bb: ['hardware0', ['a controller: hardware,', 'virtual, cloud']], pb: 'Light: WLC: hardware, virtual or cloud' },
  { label: 'Channels + power', k: 'channel1', b: 1, a: ['manual1', 'manual, per AP'], bb: ['automatic1', 'automatic, across all'] },
  { label: 'Roaming', k: 'roaming1', b: 1, a: ['rejoins1', 'each AP alone; client rejoins'], bb: ['faster1', ['coordinated, faster', 'WLC holds the login + keys']], pb: 'Light: faster: WLC holds login + keys' },
  { label: 'Typical site', k: 'typical2', b: 2, a: ['office2', 'home, small office'], bb: ['school2', 'campus, hospital, school'] },
  { label: 'Exam clue', k: 'clues2', b: 2, a: ['individually2', '“each AP individually”'], bb: ['central2', ['“central management” · “controller”', '“CAPWAP” · “LWAP”']], pb: ['Light: “central management” ·', '“controller” · “CAPWAP” · “LWAP”'] },
]
function ApCompare({ A, P }) {
  const b = Math.min(A.b, 3)
  const els = []
  const done = b === 3 && on(A, 'done3')
  const dockText = done ? '✓ 4 · controller' : DOCK4
  els.push(<DockChip key="dock" P={P} text={dockText} mark={done ? 'done' : 'open'} p={b === 3 && done ? tpc(A, 'done3', dockText) : 1} />)
  if (b === 3) els.push(<g key="bu">{burstAt(A, 'done3', P ? 420 : 130, 47, { r: 20 })}</g>)
  const cell = (key, text, rowB, partial) => {
    if (b < rowB) return { text, p: 0, o: 0 }
    if (b > rowB) return { text, p: 1 }
    if (partial) return { text, p: partial, o: 1 }
    return { text, p: tpc(A, key, Array.isArray(text) ? text.join(' ') : text), o: on(A, key) ? 1 : 0 }
  }
  const rows = CMP_ROWS.map((r, i) => {
    let bText = r.bb[1]
    let bCell
    if (i === 3 && b === 1) {
      // «faster» types line 1, «keys» line 2
      const l1 = r.bb[1][0], l2 = r.bb[1][1]
      const k1 = tpc(A, 'faster1', l1), k2 = tpc(A, 'keys1', l2)
      bCell = { text: bText, p: on(A, 'keys1') ? (l1.length + k2 * l2.length) / (l1.length + l2.length) : (k1 * l1.length) / (l1.length + l2.length), o: on(A, 'faster1') ? 1 : 0 }
    } else if (i === 5 && b === 2) {
      // «central» types line 1, «LWAP» line 2 (whole)
      const l1 = r.bb[1][0], l2 = r.bb[1][1]
      bCell = { text: bText, p: on(A, 'lwap2') ? 1 : (tpc(A, 'central2', l1) * l1.length) / (l1.length + l2.length), o: on(A, 'central2') ? 1 : 0 }
    } else bCell = cell(r.bb[0], bText, r.b)
    const aCell = cell(r.a[0], r.a[1], r.b)
    const hi = (i === 3 && b === 1) ? bmp(A, 'repeat1', 1.6) : 0
    const colA = b === 3 ? pp(A, 'small3', 0.4) * (1 - pp(A, 'dozen3', 0.4)) : 0
    const colB = b === 3 ? pp(A, 'dozen3', 0.4) * (1 - pp(A, 'done3', 0.4)) : 0
    return {
      label: r.label, labelO: b < r.b ? 0 : b > r.b ? 1 : pp(A, r.k, 0.3), labelP: b === r.b ? tpc(A, r.k, r.label) : 1,
      a: { ...aCell, hi: colA }, b: { ...bCell, hi: Math.max(colB, hi) },
      pa: P ? `Auto: ${r.a[1]}` : undefined, pb: P ? (r.pb || `Light: ${Array.isArray(bText) ? bText.join(' ') : bText}`) : undefined,
    }
  })
  const fold = P && b === 3 ? pp(A, 'small3', 0.4) : 0
  const headHi = b === 0 ? bmp(A, 'side0', 1.6) : 0
  els.push(<VsRows key="vs" P={P} heads={['Autonomous', 'Lightweight']} short={['Auto', 'Light']} headHi={headHi} rows={rows} fold={fold} pY0={72} />)
  // desktop: "LWAP = lightweight AP" under the Lightweight clue (b2 «point», whole)
  if (!P && b === 2) els.push(<TLine key="lwap" x={760} y={492} anchor="middle" text="LWAP = lightweight AP" s={19} w={600} fill={SEC} o={pp(A, 'point2', 0.3)} />)
  // desktop b1: a mini roam inset in the band («keys»), gone at «Typical»
  if (!P && b === 1) {
    const iO = pp(A, 'keys1', 0.4)
    if (iO > 0.001) {
      const k = pp(A, 'keys1', 1.4, 0.3)
      const ax = [580, 720], ay = 448
      els.push(<g key="inset" opacity={iO}>
        <Card x={520} y={418} w={400} h={100} />
        {ax.map((x, i) => <ApCell key={i} P={P} x={x} y={ay} s={0.55} kind="lap" cell={{ rx: 64, ry: 30, o: 0.6 }} arcs={0} />)}
        <Client P={P} kind="laptop" x={mix(ax[0], ax[1], smooth(k))} y={492} s={0.75} />
        <Pill x={830} y={468} text="no new login" o={pp(A, 'keys1', 0.3, 1.5)} check={pp(A, 'keys1', 0.3, 1.7)} />
      </g>)
    }
  }
  // b3: the two ✓ tags in the band
  if (b === 3) {
    const t1 = '1 AP, no IT → autonomous', t2 = 'a dozen → controller + LAPs'
    els.push(
      <Pill key="c1" x={P ? 270 : 300} y={P ? 560 : 498} text={t1} tone="ok" check={pp(A, 'autonomous3', 0.3, 0.5)} o={pp(A, 'autonomous3', 0.3)} p={tpc(A, 'autonomous3', t1)} />,
      <Pill key="c2" x={P ? 270 : 680} y={P ? 604 : 498} text={t2} tone="ok" check={pp(A, 'controller3', 0.3, 0.5)} o={pp(A, 'controller3', 0.3)} p={tpc(A, 'controller3', t2)} />,
    )
  }
  return <g>{els}</g>
}

// =====================================================================================================================
// 21 · design — Designing for a site (`wifi-design`, np-2-3e Rail `design` + VsRows `need`)
// =====================================================================================================================
const RAIL9 = [['band0', 'band'], ['channels0', 'channels'], ['rules0', 'rules'], ['names0', 'names'], ['layout0', 'layout'], ['antennas0', 'antennas'], ['security0', 'security'], ['guests0', 'guests'], ['management0', 'management']]
const SCHOOL = { d: [['forty1', '40 APs'], ['term1', 'passwords change each term'], ['teachers1', 'remove one teacher’s access'], ['nobody1', 'no one else touched']], p: [['forty1', '40 APs'], ['term1', 'passwords: each term'], ['teachers1', 'remove one teacher'], ['nobody1', 'no one else touched']] }
const NEEDS = [['buildings4', 'link two buildings', 'p2p4', 'point-to-point bridge'], ['yard4', 'a yard, no cabling', 'mesh4', 'mesh APs'], ['logins4', 'per-user staff logins', 'radius4', '802.1X + RADIUS'], ['visitors4', 'visitors accept terms first', 'portal4', 'captive portal']]
function OptionCard({ P, x, y, w, letter, title, titleP = 1, reason, reasonP = 1, o = 1, strike = 0 }) {
  if (!(o > 0.001)) return null
  const h = P ? 48 : 56
  return (
    <g opacity={o} data-obj="option card">
      <rect x={x} y={y} width={w} height={h} rx="10" fill={SURF} stroke={SEC} strokeWidth="1.8" />
      <circle cx={x + 20} cy={y + (P ? 22 : 20)} r="12" fill="none" stroke={SEC} strokeWidth="2" />
      <Txt x={x + 20} y={y + (P ? 29 : 27)} s={19} w={900} fill={SEC}>{letter}</Txt>
      <TLine x={x + 42} y={y + (P ? 20 : 26)} text={title} p={titleP} s={19} w={800} halo={false} strike={strike} />
      {reason && <TLine x={x + 42} y={y + (P ? 41 : 50)} text={reason} p={reasonP} s={19} w={600} fill={SEC} halo={false} />}
    </g>
  )
}
function WifiDesign({ A, P }) {
  const b = A.b
  const els = []
  // ---- the rail: nine dashed chips, brighten at «order», fill on their words
  const chips = RAIL9.map(([k, text], i) => {
    const filled = b > 0 || on(A, k)
    const base = b === 0 ? mix(0.6, 1, pp(A, 'order0', 0.4)) : 1
    const hi = b === 2 ? (i === 8 ? bmp(A, 'management2', 1.6) : i === 6 ? bmp(A, 'login2', 1.6) : 0) : b === 4 && i === 4 ? bmp(A, 'p2p4', 1.6) : 0
    return { text: filled ? text : '', o: base, p: b === 0 && on(A, k) ? tpc(A, k, text) : 1, solid: filled ? 1 : 0, hi }
  })
  const tags = [
    { text: 'last class', o: b === 0 ? pp(A, 'antennas0', 0.3) : 1, row: P ? 1 : 0 },
    { text: 'today', o: b === 0 ? pp(A, 'management0', 0.3) : 1, row: P ? 2 : 1 },
  ]
  const frameHi = b === 0 ? bmp(A, 'together0', 1.6) : 0
  const fr = P ? [16, 74, 524, 196] : [44, 76, 900, 172]
  els.push(<Glow key="rf" x={fr[0]} y={fr[1]} w={fr[2] - fr[0]} h={fr[3] - fr[1]} k={frameHi} rx={14} />)
  els.push(<Rail key="rail" P={P} form="design" chips={chips} tags={tags} />)
  // «rules»: a small flag beside chip 3 (desktop after its text, phone the same)
  if (b > 0 || on(A, 'rules0')) {
    // the chip 3's right edge: approximate from the rail geometry by measuring the first three chips
    const xs = P ? 24 : 60
    let x = xs
    for (let i = 0; i < 2; i++) x += Math.max(P ? 100 : 88, bw(RAIL9[i][1], 19, 800) + 22) + (P ? 10 : 12)
    const w3 = Math.max(P ? 100 : 88, bw('rules', 19, 800) + 22)
    els.push(<FlagGlyph key="flag" x={x + w3 / 2 + 34} y={P ? 94 : 98} o={b === 0 ? pp(A, 'rules0', 0.3, 0.2) : 1} />)
  }
  // ---- the site card (b0–b3)
  const mainO = b < 4 ? 1 : 1 - pp(A, 'table4', 0.4)
  if (mainO > 0.001) {
    const card = P ? { x: 24, y: 220, w: 280, h: 190, hx: 40, hy: 252, rows: [288, 320, 352, 384] } : { x: 220, y: 196, w: 400, h: 184, hx: 240, hy: 228, rows: [264, 296, 328, 360] }
    const moveK = b === 0 ? pp(A, 'order0', 0.6) : 1
    const growK = b === 0 ? 0 : b === 1 ? pp(A, 'drill1', 0.5) : 1
    const c0 = P ? { x: 70, y: 292, w: 400, h: 56 } : { x: 330, y: 272, w: 300, h: 56 }
    const cx = mix(c0.x, card.x, moveK), cy = mix(c0.y, card.y, moveK), cw = mix(c0.w, card.w, moveK), ch = mix(c0.h, mix(56, card.h, growK), moveK)
    const siteO = b === 0 ? pp(A, 'site0', 0.4) : 1
    const head = b === 0 || !on(A, 'drill1') ? 'a site → a choice' : 'School'
    const headP = b === 1 && on(A, 'drill1') ? tpc(A, 'drill1', 'School') : b === 0 ? tpc(A, 'site0', head) : 1
    const lines = (P ? SCHOOL.p : SCHOOL.d)
    const lineHi = i => (b === 2 ? (i === 0 ? bmp(A, 'management2', 1.6) : i === 2 ? Math.max(bmp(A, 'removing2', 1.6), bmp(A, 'term2', 1.6)) : i === 1 ? bmp(A, 'term2', 1.6) : 0) : 0)
    els.push(<g key="site" opacity={siteO * mainO}>
      <Card x={cx} y={cy} w={cw} h={ch} />
      <TLine x={head === 'School' ? card.hx : cx + cw / 2} y={head === 'School' ? card.hy : cy + 35} anchor={head === 'School' ? 'start' : 'middle'} text={head} p={headP} s={20} w={800} halo={false} />
      {b >= 1 && lines.map(([k, tx], i) => <TLine key={i} x={card.hx} y={card.rows[i]} text={tx} p={b === 1 ? tpc(A, k, tx) : 1} o={b === 1 ? (on(A, k) ? 1 : 0) : 1} s={19} w={700} halo={false} hi={lineHi(i)} />)}
    </g>)
    // b2: arrows + tags, the answer
    if (b >= 2) {
      const tx = P ? 320 : 660
      const arrow = (fromI, ty, k) => {
        const lx = card.hx + bw(lines[fromI][1], 19, 700) * 0.9 + 10
        const a = [lx, card.rows[fromI] - 6], e = [tx - 8, ty - 6]
        return <Arrow2 key={`ar${fromI}${k}`} a={a} b={e} p={b === 2 ? pp(A, k, 0.5) : 1} c={SEC} w={2.2} />
      }
      const tO = (k, k2) => (b === 2 ? pp(A, k, 0.3) * (k2 ? 1 : 1) : 1)
      if (!P) {
        els.push(<g key="arrows" opacity={mainO}>
          {arrow(0, 210, 'management2')}
          {arrow(1, 290, 'login2')}
          {arrow(2, 290, 'login2')}
          <TLine x={tx} y={210} text="→ lightweight + controller" p={b === 2 ? tpc(A, 'lightweight2', '→ lightweight + controller') : 1} o={tO('lightweight2')} s={19} w={800} halo={false} />
          <TLine x={tx} y={290} text="→ Enterprise + RADIUS" p={b === 2 ? tpc(A, 'enterprise2', '→ Enterprise + RADIUS') : 1} o={tO('enterprise2')} s={19} w={800} halo={false} />
          <TLine x={tx} y={340} text="→ WPA3" p={b === 2 ? tpc(A, 'protection2', '→ WPA3') : 1} o={tO('protection2')} s={19} w={800} halo={false} />
        </g>)
      } else {
        els.push(<g key="arrows" opacity={mainO}>
          {[['lightweight2', ['→ lightweight', '+ controller'], 276], ['enterprise2', ['→ Enterprise', '+ RADIUS'], 336]].map(([k, ls, y]) => (
            <g key={k} opacity={tO(k)}>{ls.map((l, i) => <TLine key={i} x={tx} y={y + i * 24} text={l} p={b === 2 ? tpc(A, k, l, i * 0.4) : 1} s={19} w={800} halo={false} />)}</g>
          ))}
          <TLine x={tx} y={396} text="→ WPA3" p={b === 2 ? tpc(A, 'protection2', '→ WPA3') : 1} o={tO('protection2')} s={19} w={800} halo={false} />
        </g>)
      }
      const ansO = b === 2 ? pp(A, 'so2', 0.4) : 1
      const ansHi = b === 2 ? bmp(A, 'radius2k2', 1.4) : 0
      const ans = 'B ✓ Lightweight APs · WPA3-Enterprise · RADIUS'
      if (!P) els.push(<Pill key="ans" x={480} y={420} text={ans} tone="ok" o={ansO * mainO} p={b === 2 ? tpc(A, 'so2', ans) : 1} hi={ansHi} />)
      else {
        els.push(<g key="ans" opacity={ansO * mainO}>
          <Glow x={34} y={424} w={472} h={54} k={ansHi} rx={12} c={OK} />
          <rect x={34} y={424} width={472} height={54} rx="12" fill={SURF} stroke={OK} strokeWidth="2" />
          <TLine x={270} y={445} anchor="middle" text="B ✓ Lightweight APs" p={b === 2 ? tpc(A, 'so2', 'B ✓ Lightweight APs') : 1} s={19} w={800} halo={false} />
          <TLine x={270} y={469} anchor="middle" text="WPA3-Enterprise · RADIUS" p={b === 2 ? tpc(A, 'so2', 'WPA3-Enterprise · RADIUS', 0.8) : 1} s={19} w={800} halo={false} />
        </g>)
      }
    }
    // b3: the wrong answers
    if (b === 3 || (b === 4 && mainO > 0.001)) {
      const cards = P
        ? [{ x: 24, y: 488, w: 492 }, { x: 24, y: 541, w: 492 }, { x: 24, y: 594, w: 492 }]
        : [{ x: 40, y: 456, w: 364 }, { x: 414, y: 456, w: 226 }, { x: 650, y: 456, w: 270 }]
      const A3 = b === 3
      const tA = 'Autonomous + WPA2-Personal', rA1 = '40 configs', rA2 = '40 configs, 1 passphrase'
      const rA = A3 && !on(A, 'passphrase3') ? rA1 : rA2
      const rAP = A3 ? (on(A, 'passphrase3') ? mix(rA1.length / rA2.length, 1, tpc(A, 'passphrase3', ', 1 passphrase')) : tpc(A, 'forty3', rA1)) : 1
      els.push(<g key="opts" opacity={mainO}>
        <OptionCard P={P} {...cards[0]} letter="A" title={tA} titleP={A3 ? pp(A, 'autonomous3', 2.2, 0, lin) : 1} reason={A3 && !on(A, 'forty3') ? '' : rA} reasonP={rAP}
          o={A3 ? pp(A, 'wrong3', 0.3) : 1} strike={A3 ? pp(A, 'passphrase3', 0.5, 0.3) : 1} />
        <OptionCard P={P} {...cards[1]} letter="C" title="Hidden SSID" titleP={A3 ? tpc(A, 'hidden3', 'Hidden SSID') : 1} reason={A3 && !on(A, 'hidden3', 1.2) ? '' : 'no security'} reasonP={A3 ? tpc(A, 'hidden3', 'no security', 1.2) : 1}
          o={A3 ? pp(A, 'wrong3', 0.3, 0.15) : 1} strike={A3 ? pp(A, 'hidden3', 0.5, 1.2) : 1} />
        <OptionCard P={P} {...cards[2]} letter="D" title="Open SSID + portal" titleP={A3 ? tpc(A, 'portal3', 'Open SSID + portal') : 1} reason={A3 && !on(A, 'staff3') ? '' : 'guests, not staff'} reasonP={1}
          o={A3 ? pp(A, 'wrong3', 0.3, 0.3) : 1} strike={A3 ? pp(A, 'staff3', 0.5) : 1} />
      </g>)
    }
  }
  // ---- b4: the need → choice table
  if (b === 4) {
    const rows = NEEDS.map(([k1, need, k2, choice]) => ({
      label: '', ph: need, labelO: pp(A, 'four4', 0.3) > 0 ? 1 : 0,
      hi: bmp(A, 'four4', 1.2),
      a: { text: need, p: tpc(A, k1, need), o: on(A, k1) ? 1 : 0 },
      b: { text: choice, p: tpc(A, k2, choice), o: on(A, k2) ? 1 : 0 },
      pa: `need: ${need}`, pb: `→ ${choice}`,
    }))
    const phoneRows = rows.map(r => ({ ...r, label: r.a.o > 0 ? r.ph : '', labelO: r.a.o, labelP: r.a.p, a: r.b, b: undefined, pa: r.pb, pb: undefined }))
    els.push(<g key="need" opacity={pp(A, 'table4', 0.4, 0.4)}>
      {P
        ? <VsRows P={P} mode="need" heads={['Need', 'Choice']} rows={phoneRows} pY0={220} pPitch={86} />
        : <g transform="translate(-115 0)">
          {NEEDS.map((_, i) => <Glow key={i} x={190} y={274 + i * 56 - 24} w={720} h={36} k={bmp(A, 'four4', 1.2, i * 0.12)} rx={10} />)}
          <VsRows P={P} mode="need" heads={['Need', 'Choice']} rows={rows.map(r => ({ ...r, labelO: 0 }))} y0={274} />
        </g>}
    </g>)
  }
  return <g>{els}</g>
}

// =====================================================================================================================
// 22 · lookalikes — The look-alikes (`wifi-lookalikes`): six cards (np-1-7 LookAlikes' look, with two-line titles and subs)
// =====================================================================================================================
const LOOKS = [
  { a: ['wpa30', 'WPA3'], b: ['enterprise0', 'Enterprise'], sub: [['generation0', 'generation vs login method'], ['both0', '· WPA3-Enterprise ✓']] },
  { a: ['captive1', 'Captive portal'], b: ['encryption1', 'Encryption'], sub: [['frames1', 'who gets in vs who can read']] },
  { a: ['autonomous1', 'Autonomous AP'], b: ['lightweight1', 'Lightweight AP'], sub: [['capwap1', 'each AP vs a controller (CAPWAP)', 'whole']] },
  { a: ['steering2', 'Band steering'], b: ['roaming2', 'Roaming'], sub: [['bandk3', 'a band on one AP'], ['essid2', 'vs AP to AP, same ESSID']], arrow: 'moving2', hi: 'thirtytwo2' },
  { a: ['ssid3', 'SSID'], b: ['bssid3', 'BSSID'], sub: [['bssid3', 'the name vs one radio’s address']] },
  { a: ['overlapping3', 'Overlapping channels'], b: ['sharing3', 'One shared channel'], sub: [['sharing3', 'overlap is worse', 'whole']] },
]
function lookBeat(i) { return [0, 1, 1, 2, 3, 3][i] }
function WifiLookalikes({ A, P }) {
  const b = A.b
  const els = []
  const headO = b === 0 ? mix(0.35, 1, pp(A, 'lookalikes0', 0.4)) : 1
  els.push(<TLine key="h" x={P ? 24 : 50} y={P ? 82 : 86} text="Look-alikes" s={20} w={900} o={headO} halo={false} />)
  // a cue's progress in this card's own beat
  const typed = (i, key, text, whole) => {
    const cb = lookBeat(i)
    if (b > cb) return 1
    if (b < cb) return 0
    return whole ? (on(A, key) ? 1 : 0) : tpc(A, key, text)
  }
  const cards = LOOKS.map((c, i) => {
    const pa = typed(i, c.a[0], c.a[1]), pb = typed(i, c.b[0], c.b[1])
    const subs = c.sub.map(([k, t, wh]) => ({ text: t, p: typed(i, k, t, wh === 'whole') }))
    const hi = c.hi && b === lookBeat(i) ? bmp(A, c.hi, 1.6) : 0
    const arrow = c.arrow ? typed(i, c.arrow, '→', true) : 0
    return { ...c, pa, pb, subs, hi, arrow }
  })
  const W = P ? 492 : 420
  const titleLines = c => {
    const full = `${c.a[1]} ↔ ${c.b[1]}`
    if (P || bw(full, 20, 800) * 0.9 <= W - 40) return [{ text: full, p: c.pb > 0.001 ? (c.a[1].length + 3 + c.pb * c.b[1].length) / full.length : (c.pa * c.a[1].length) / full.length }]
    return [{ text: c.a[1], p: c.pa }, { text: `↔ ${c.b[1]}`, p: c.pb }]
  }
  const drawCard = (c, x, y, o = 1) => {
    if (!(o > 0.001)) return null
    const vis = Math.max(c.pa, c.pb)
    const H = P ? 110 : 120
    if (vis <= 0.001) return <rect key={`s${x}${y}`} x={x} y={y} width={W} height={H} rx="12" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" opacity={o} />
    const tl = titleLines(c)
    // phone subs: one line when it fits in 40 characters, else the card's two lines
    const subs = P && c.subs.length > 1 && c.subs.map(q => q.text).join(' ').length <= 40
      ? [{ text: c.subs.map(q => q.text).join(' '), p: (c.subs[0].p * c.subs[0].text.length + c.subs[1].p * (c.subs[1].text.length + 1)) / (c.subs.map(q => q.text).join(' ').length) }]
      : c.subs
    let ly = y + (P ? 30 : 34)
    const lines = []
    tl.forEach((l, j) => { lines.push(<TLine key={`t${j}`} x={x + 18} y={ly} text={l.text} p={l.p} s={P ? 19 : 20} w={800} halo={false} />); ly += P ? 26 : 27 })
    ly += 2
    subs.forEach((q, j) => { lines.push(<TLine key={`u${j}`} x={x + 18} y={ly} text={q.text} p={q.p} s={19} w={700} fill={SEC} halo={false} />); ly += 24 })
    return (
      <g key={`c${x}${y}`} opacity={o} data-obj="look-alike card">
        <Glow x={x} y={y} w={W} h={H} k={c.hi} rx={12} />
        <rect x={x} y={y} width={W} height={H} rx="12" fill={SURF} stroke={SEC} strokeWidth="1.8" />
        {lines}
        {c.arrow > 0.001 && <Arrow2 a={[x + W - 70, y + 30]} b={[x + W - 24, y + 30]} o={c.arrow} c={PRI} w={2.6} />}
      </g>
    )
  }
  if (!P) {
    cards.forEach((c, i) => els.push(drawCard(c, 50 + (i % 2) * 440, 100 + Math.floor(i / 2) * 136)))
  } else {
    // phone: four at once; on «Two» the page turns from [0, 4) to [2, 6) (cards 3–4 move up, 5–6 fill the lower slots)
    const turn = b < 3 ? 0 : pp(A, 'two3', 0.6)
    const slotY = k => 100 + k * 128
    cards.forEach((c, i) => {
      if (i < 2) els.push(drawCard(c, 24, slotY(i) - 60 * turn, 1 - turn))
      else if (i < 4) els.push(drawCard(c, 24, mix(slotY(i), slotY(i - 2), smooth(turn))))
      else els.push(drawCard(c, 24, slotY(i - 2), turn))
    })
  }
  return <g>{els}</g>
}

// =====================================================================================================================
// 23 · final — Dana's whiteboard, done (`wifi-final`, np-2-1c Board21B + np-2-3d WB_DECK_23B)
// =====================================================================================================================
const IDEA_TAGS = { d: ['know who logs in', 'protect the frames', 'keep visitors apart', 'manage from one place'], p: ['know who logs in', 'protect the frames', 'keep visitors apart', 'one place for APs'] }
function WifiFinal({ A, P }) {
  const b = A.b
  const deck = WB_DECK_23B
  const G = board21Geo(P)
  const bx = P ? 0 : 160
  // per card: [lines-fade cue, answer line cues, ✓ cue, beat]
  const plan = [
    { fade: 'vet0', ans: ['vet0', 'disabled0'], done: 'disabled0', b: 0, doneDelay: 0.6 },
    { fade: 'tablets0', ans: ['network0', 'transition0'], done: 'gone0', b: 0, doneDelay: 0 },
    { fade: 'waiting1', ans: ['acl1', 'portal1'], done: 'portal1', b: 1, doneDelay: 0.6 },
    { fade: 'dozen1', ans: ['dozen1', 'dozen1'], done: 'dozen1', b: 1, doneDelay: 1.2 },
  ]
  const boardHi = b === 0 ? bmp(A, 'whiteboard0', 1.6) : b === 1 ? bmp(A, 'controller1', 1.6) : 0
  const ideaK = b === 2 ? pp(A, 'idea2', 0.6) : 0
  const tagKeys = ['logging2', 'frames2', 'apart2', 'place2']
  const cards = deck.map((d, i) => {
    const pl = plan[i]
    const n = ((P && d.pLines) || d.lines || []).length
    const st = k => (b > pl.b ? 1 : b < pl.b ? 0 : null)
    const fadeK = st() ?? pp(A, pl.fade, 0.5)
    const ansP = d.answer.map((l, j) => {
      const s0 = st()
      if (s0 != null) return s0
      const k = pl.ans[j]
      const delay = i === 3 && j === 1 ? 0.6 : i === 0 && j === 0 ? 0.5 : 0
      return tpc(A, k, l, delay)
    })
    const done = st() ?? pp(A, pl.done, 0.4, pl.doneDelay)
    const subFade = mix(1, 0.4, fadeK) * (b === 2 && !P ? 1 - pp(A, tagKeys[i], 0.3) : 1)
    return {
      o: 1, done, hi: boardHi, subO: Array.from({ length: n }, () => subFade),
      ...(P ? { answer: d.answer, answerP: ansP } : {}),
      _ansP: ansP,
    }
  })
  const els = []
  els.push(<Board21B key="wb" P={P} deck={deck} cards={cards} />)
  // desktop answers (below the sub lines: card y 136 / 160)
  if (!P) cards.forEach((c, i) => {
    const [cx, cy] = G.cards[i]
    deck[i].answer.forEach((l, j) => els.push(<TLine key={`a${i}${j}`} x={cx + G.tx} y={cy + 136 + j * 24} text={l} p={c._ansP[j]} s={19} w={800} halo={false} />))
  })
  // the ✓ bursts
  plan.forEach((pl, i) => {
    if (b !== pl.b) return
    const [cx, cy] = G.cards[i]
    els.push(<g key={`bu${i}`}>{burstAt(A, pl.done, cx + G.check[0], cy + G.check[1], { r: P ? 16 : 20, delay: pl.doneDelay })}</g>)
  })
  // b2: "one idea" frame + one tag per card
  if (b === 2) {
    const [x0, y0] = G.cards[0], [x3, y3] = G.cards[3]
    const fx0 = x0 - 10, fy0 = y0 - 10, fx1 = x3 + G.cw + 10, fy1 = y3 + G.ch + 10
    const per = 2 * (fx1 - fx0 + fy1 - fy0)
    els.push(<g key="idea" opacity={clamp(ideaK * 2)}>
      <rect x={fx0} y={fy0} width={fx1 - fx0} height={fy1 - fy0} rx="14" fill="none" stroke={PURPLE} strokeWidth="2.4" strokeDasharray="9 7" />
      <rect x={fx0} y={fy0} width={fx1 - fx0} height={fy1 - fy0} rx="14" fill="none" stroke={BG} strokeWidth="4" strokeDasharray={`${per} ${per}`} strokeDashoffset={-per * ideaK} opacity={ideaK < 1 ? 1 : 0} />
      <TLine x={P ? 506 : G.board[0] + G.board[2] - 12} y={P ? 62 : 62} anchor="end" text="one idea" p={tpc(A, 'idea2', 'one idea')} s={19} w={800} fill={PURPLE} halo={false} />
    </g>)
    const tags = P ? IDEA_TAGS.p : IDEA_TAGS.d
    tags.forEach((tx, i) => {
      const [cx, cy] = G.cards[i]
      const k = tagKeys[i]
      const whole = i === 3
      els.push(<TLine key={`tg${i}`} x={cx + G.tx} y={cy + (P ? 186 : 62)} text={tx} p={whole ? (on(A, k) ? 1 : 0) : tpc(A, k, tx)} o={pp(A, k, 0.3)} s={19} w={800} fill={PURPLE} halo={false} />)
    })
  }
  return <g>{bx ? <g transform={`translate(${bx} 0)`}>{els}</g> : els}</g>
}

registerAnims({
  'ap-autonomous': ApAutonomous,
  'ap-split': ApSplit,
  'ap-join': ApJoin,
  'ap-local': ApLocal,
  'ap-compare': ApCompare,
  'wifi-design': WifiDesign,
  'wifi-lookalikes': WifiLookalikes,
  'wifi-final': WifiFinal,
})
