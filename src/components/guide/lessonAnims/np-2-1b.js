'use client'
// Chapter 2.1 Part 1 scenes, file b: cost, heal, areas, eigrp, dual, bgp, bgp-bw, final.
// Source of truth: docs/video-plans/network-plus-2-1.md (APPROVED v3), each scene's SHOW / Phone lines, + Part 1's shared
// sections (Conventions, "Shared components (np-2-1.js) — reconciled"). Cue keys come from ch-2-1-lesson.js. Shared
// drawings: np-2-1.js (routerGeo + ClinicRouters, RouteTable, AdLadder), np-2-1a.js (CmdCard, R1Edge), np-1-6.js (Dev, Lt, StoryGlyph, Hull), np-1-5.js (DockChip), np-1-4.js (MsgLadder, LabStrip), np-1-2.js (Pkt),
// KIT (LessonAnims.js).
// Drawings that live here: CostCard (cost / heal: the formula + rows card and the sum card), AreaMap (areas: four hulls
// with router dots and ABR badges), TopoTable + CheckCard (dual), AsMap (bgp / bgp-bw: the Brightwater hull and the AS
// clouds), plus small local pieces (Chip, Fly, TermLine).
// - `ospf-cost` (cost): the formula, the reference, the gigabit trap, the costs on the map, the two sums, the /32
// - `ospf-heal` (heal, match cut from cost): the predict, the failure, [110/3], the payoff, traceroute, cost 10, two directions
// - `ospf-areas` (areas): the hulls, area 0 and ABRs, the 40-clinic what-if, the network command, wildcard masks
// - `eigrp-basics` (eigrp): the name, advanced distance vector, hellos and updates, the metric, the AD ladder
// - `eigrp-dual` (dual, match cut from eigrp): the twin link, the topology table, the feasibility check, failover, variance
// - `bgp-as` (bgp): ASes, TCP 179, announcements, the AS path, policy, scale
// - `bgp-brightwater` (bgp-bw): today vs grown, eBGP / iBGP, the ladder
// - `final-2-1` (final): the two lab files' routes, the AD ladder, the look-alikes
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Lt, StoryGlyph, Dev, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { LabStrip, MsgLadder } from '@/components/guide/lessonAnims/np-1-4'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { OkDot } from '@/components/guide/lessonAnims/np-1-8'
import { ClinicRouters, routerGeo, lanBox, RouteTable, routeTableGeo, AdLadder, CostCircle, boldW } from '@/components/guide/lessonAnims/np-2-1'
import { CmdCard, R1Edge } from '@/components/guide/lessonAnims/np-2-1a'

const { Txt, XBadge, Burst, Arrow, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', OK = 'var(--success)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const lin = x => x
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// a one-shot 0 → 1 → 0 bump; safe for since() = ±Infinity
const pulse = (s, dur = 0.9) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pz = (A, key, dur = 0.9, delay = 0) => pulse(A.since(key) - delay, dur)
// typing progress for a text (≈ 24 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0, rate = 24) => A.p(key, Math.max(0.35, String(text || '').length / rate), delay, lin)
// 0 before `inKey`, 1 after it, back to 0 after `outKey`
const win = (A, inKey, outKey, din = 0.4, dout = 0.4, dIn = 0, dOut = 0) => A.p(inKey, din, dIn) * (outKey ? 1 - A.p(outKey, dout, dOut) : 1)
const mw = (text, s = 19) => String(text ?? '').length * s * 0.6
// a 19-unit text width (bold 800 by default; 700 is ≈ 4% narrower)
const bw = (text, s = 19, w = 800) => boldW(String(text ?? ''), s) * (w >= 800 ? 1 : 0.96)

// ---------- small local drawings ----------

// a rounded label pill: 30 tall (19-unit text), warn = amber outline + text, dash = dashed outline, ghost = text at 35%
function Chip({ x, y, text = '', anchor = 'start', o = 1, p = 1, warn, glow = 0, dash, ghost = 0, s = 19, w = 800, minW = 40, mono, ok, fill = 'var(--surface)', pad = 12, pop = 0 }) {
  if (o <= 0.001) return null
  const shown = typ(text, p)
  const tw = mono ? mw(text, s) : bw(text, s, w)
  const W = Math.max(minW, tw + pad * 2 + (ok ? 26 : 0)), H = s + 11
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const k = clamp(pop)
  return (
    <g opacity={o} data-obj="chip">
      {glow > 0.001 && <rect x={x0 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={warn ? WARN : PRI} opacity={0.26 * clamp(glow)} />}
      {k > 0.001 && <rect x={x0 - 3 - 4 * k} y={y - H / 2 - 3 - 4 * k} width={W + 6 + 8 * k} height={H + 6 + 8 * k} rx={(H + 6) / 2} fill={warn ? WARN : PRI} opacity={0.18 * k} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={warn ? tint(WARN, 18) : fill} stroke={warn ? WARN : SEC} strokeWidth={warn ? 2.6 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      <text x={x0 + pad} y={y + s * 0.36} fontSize={s} fontWeight={w} fill={warn ? WARN : PRI} fontFamily={mono ? MONO : undefined} opacity={1 - 0.65 * clamp(ghost)}>{shown}</text>
      {ok && shown.length === String(text).length && <OkDot x={x0 + W - pad - 9} y={y} r={9} />}
    </g>
  )
}
const chipW = (text, s = 19, w = 800, ok) => Math.max(40, bw(text, s, w) + 24 + (ok ? 26 : 0))
// a plain text line (19 / 800), typed, with an optional soft glow behind it and an optional ✓ after it
function Line({ x, y, text, p = 1, o = 1, s = 19, w = 800, anchor = 'start', glow = 0, warn, ok = 0, fill, mono, dim = 0 }) {
  if (o <= 0.001) return null
  const W = mono ? mw(text, s) : bw(text, s, w)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o * (1 - 0.6 * clamp(dim))}>
      {glow > 0.001 && <rect x={x0 - 6} y={y - s * 0.95} width={W + 12} height={s * 1.35} rx="8" fill={warn ? WARN : PRI} opacity={0.24 * clamp(glow)} />}
      <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill || (warn ? WARN : PRI)} textAnchor={anchor} fontFamily={mono ? MONO : undefined} xmlSpace="preserve">{typ(text, p)}</text>
      {ok > 0.001 && <OkDot x={x0 + W + 16} y={y - s * 0.33} r={9} o={ok} />}
    </g>
  )
}
// a "+1" chip flying from a to b (p 0..1); shown only while flying
function Fly({ a, b, p, text = '+1', reduced }) {
  if (!(p > 0.001 && p < 0.999) || reduced) return null
  const e = easeInOut(p)
  const x = mix(a[0], b[0], e), y = mix(a[1], b[1], e) - 26 * Math.sin(Math.PI * e)
  return (
    <g data-obj="fly">
      <rect x={x - 22} y={y - 14} width="44" height="28" rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
      <Txt x={x} y={y + 7} s={19} w={800}>{text}</Txt>
    </g>
  )
}
// an opaque card
const Card = ({ x0, y0, x1, y1, o = 1, glow = 0, dash, c = SEC }) => (o > 0.001
  ? <g opacity={o}>
    {glow > 0.001 && <rect x={x0 - 5} y={y0 - 5} width={x1 - x0 + 10} height={y1 - y0 + 10} rx="16" fill={PRI} opacity={0.14 * clamp(glow)} />}
    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill="var(--surface)" stroke={c} strokeWidth="2" strokeDasharray={dash ? '7 6' : undefined} />
  </g>
  : null)
// a ring around a text span [x0, x1] on a baseline y
const SpanRing = ({ x0, x1, y, s = 19, o = 1, warn, pop = 0 }) => (o > 0.001
  ? <rect x={x0 - 4 - 3 * pop} y={y - s * 0.9 - 3 * pop} width={x1 - x0 + 8 + 6 * pop} height={s * 1.28 + 6 * pop} rx="7" fill="none" stroke={warn ? WARN : PRI} strokeWidth="2.4" opacity={o} />
  : null)
// a square bracket at x from y0 to y1 with a label to its right
function Bracket({ x, y0, y1, label, o = 1, warn = true, p = 1 }) {
  if (o <= 0.001) return null
  const c = warn ? WARN : PRI
  return (
    <g opacity={o}>
      <path d={`M ${x - 8} ${y0} L ${x} ${y0} L ${x} ${mix(y0, y1, clamp(p))} ${p >= 0.999 ? `L ${x - 8} ${y1}` : ''}`} fill="none" stroke={c} strokeWidth="2.6" strokeLinejoin="round" />
      {label && <Lt x={x + 10} y={(y0 + y1) / 2 + 7} s={19} w={800} anchor="start" fill={c} o={clamp(p * 2 - 1)}>{label}</Lt>}
    </g>
  )
}

// a soft text-colour halo behind a LAN chip (the shared `hi` is amber, which means "this changes")
function LanHalo({ G, id, text, cost, k }) {
  if (!(k > 0.001)) return null
  const b = lanBox(G, id, text, cost)
  return <rect x={b.x0 - 6 - 2 * k} y={b.y0 - 6 - 2 * k} width={b.w + 12 + 4 * k} height={b.h + 12 + 4 * k} rx="21" fill={PRI} opacity={0.2 * clamp(k)} />
}
// a soft halo behind a card or a route table
const Halo = ({ x0, y0, x1, y1, k, c = PRI, rx = 16 }) => (k > 0.001 ? <rect x={x0 - 6} y={y0 - 6} width={x1 - x0 + 12} height={y1 - y0 + 12} rx={rx} fill={c} opacity={0.2 * clamp(k)} /> : null)

// ====================================================================================================================
// The clinic set shared by cost and heal (heal is a match cut from cost's last frame)
// ====================================================================================================================
const IDS = { HQ: '1.1.1.1', North: '2.2.2.2', South: '3.3.3.3' }
const LAN_TXT = { HQ: '10.0.0.0/24', North: '10.1.0.0/22', South: '10.2.0.0/24' }
const ROUTE_TITLE = 'HQ\'s route to South'
// HQ's route card: desktop cardTL (`split`), phone the top lane (one `line` row)
function routeCard(P, row, { o = 1, glow = 0 } = {}) {
  if (P) return { P, form: 'line', x: 24, y: 28, w: 492, h: 36, tx: 36, rowsY: 53, rows: [{ ...row, hi: glow && 0 }], o }
  return { P, form: 'split', x: 40, y: 80, w: 290, title: ROUTE_TITLE, rows: [{ ...row, hi: glow && 0 }], o }
}
const ROUTE_ROW = { code: 'O', prefix: '10.2.0.1/32', ad: 110, metric: 2, via: '172.16.2.2' }

// ====================================================================================================================
// CostCard: desktop cardTR (x 630–920, y 80–230), phone the lower band (x 24–516, y 520–640)
// ====================================================================================================================
const costCardBox = P => (P ? { x0: 24, y0: 520, x1: 516, y1: 640, tx: 40 } : { x0: 630, y0: 80, x1: 920, y1: 230, tx: 646 })
// the sum card's two lines (cost b5 → heal): positions of each line's label and the start of its terms
function sumGeo(P) {
  if (P) return { d: { label: 'direct', lx: 40, y: 560, tx: 40 + bw('direct  ') + 8 }, n: { label: 'via North', lx: 40, y: 604, tx: 40 + bw('via North  ') + 8 } }
  return { d: { label: 'direct:', lx: 646, y: 110, ty: 138, tx: 646 }, n: { label: 'through North:', lx: 646, y: 174, ty: 202, tx: 646 } }
}
// where the next term of a sum line lands (for the flying "+1")
const sumAt = (P, g, text) => (P ? [g.tx + bw(text) + 14, g.y - 7] : [g.tx + bw(text) + 14, g.ty - 7])
function SumLines({ P, dText, nText, o = 1, dGlow = 0, nGlow = 0, dDim = 0, nDim = 0, dWarn, labelsO = 1, dOk = 0, nOk = 0, dRing = 0, labels }) {
  if (o <= 0.001) return null
  const G = sumGeo(P)
  const L = labels || {}
  const one = (g, text, glow, dim, warn, ok, lab) => (P
    ? <g opacity={1 - 0.6 * clamp(dim)}>
      <Line x={g.lx} y={g.y} text={lab ?? g.label} o={labelsO} w={700} fill={SEC} />
      <Line x={g.tx} y={g.y} text={text} glow={glow} warn={warn} ok={ok} />
    </g>
    : <g opacity={1 - 0.6 * clamp(dim)}>
      <Line x={g.lx} y={g.y} text={lab ?? g.label} o={labelsO} w={700} fill={SEC} />
      <Line x={g.tx} y={g.ty} text={text} glow={glow} warn={warn} ok={ok} />
    </g>)
  const gd = G.d
  // a ring on the direct line's total ("= 2")
  const eq = dText.lastIndexOf('=')
  let ring = null
  if (dRing > 0.001 && eq >= 0) {
    const x0 = gd.tx + bw(dText.slice(0, eq)) + 2, x1 = gd.tx + bw(dText) + 2
    ring = <SpanRing x0={x0} x1={x1} y={P ? gd.y : gd.ty} o={1} pop={dRing} />
  }
  return <g opacity={o} data-obj="sum card">{one(G.d, dText, dGlow, dDim, dWarn, dOk, L.d)}{one(G.n, nText, nGlow, nDim, false, nOk, L.n)}{ring}</g>
}
// the direct / through-North sum texts, built term by term from cue progress values
const sumText = (terms, total) => {
  const on = terms.filter(t => t.k >= 0.999)
  if (!on.length) return ''
  let s = on.map(t => t.v).join(' + ')
  if (total.k >= 0.999) s += ` = ${total.v}`
  return s
}

// ====================================================================================================================
// 13 · cost — ospf-cost
// ====================================================================================================================
function OspfCost({ A, P }) {
  const R = A.reduced, t = A.t
  const G = routerGeo(P, 'full')
  const box = costCardBox(P)
  // ---- the map: costs on the links and the LAN chips
  const slotO = A.p('leaves0', 0.4)
  const linkPop = id => A.p('link4', 0.3, { 'HQ-South': 0, 'HQ-North': 0.35, 'North-South': 0.7 }[id], backOut)
  const loPop = A.p('lo4', 0.4)
  const lanGlow = pz(A, 'lan4', 1.2)
  const glyphPulse = pz(A, 'pretend4', 0.7) + pz(A, 'pretend4', 0.7, 0.8)
  const destO = A.p('dest0', 0.4)
  // b5: chips pulse as their +1 leaves
  const srcPulse = { 'HQ-South': pz(A, 'one5', 0.6), 'HQ-North': pz(A, 'north5', 0.6), 'North-South': pz(A, 'north5b', 0.6) }
  const southLanPulse = pz(A, 'loopback5', 0.6) + pz(A, 'lo5', 0.6)
  // b7: South's LAN chip retypes to the /32
  const reType = A.p('loopback7', 0.7, 0, lin)
  const southTxt = reType >= 0.999 ? '10.2.0.1/32' : reType > 0.001 ? (reType < 0.4 ? typ(LAN_TXT.South, 1 - reType / 0.4) : typ('10.2.0.1/32', (reType - 0.4) / 0.6)) : LAN_TXT.South
  const cost = id => {
    const k = linkPop(id)
    if (id === 'HQ-South' && k < 0.999 && slotO > 0.001) return { text: k > 0.5 ? '1' : '', o: Math.max(slotO, k), dashed: k <= 0.5, pulse: srcPulse[id] }
    return k > 0.001 ? { text: '1', o: k, pulse: srcPulse[id] || 0 } : null
  }
  const lanCost = (id, dash) => {
    if (loPop > 0.001) return { text: '1', o: dash ? 1 : loPop, pulse: id === 'South' ? southLanPulse : 0 }
    if (dash) return { text: '', o: destO, dashed: true, pulse: pz(A, 'dest0', 0.8, 0.3) }
    return null
  }
  const lans = {
    HQ: { text: LAN_TXT.HQ, glyphPulse, costChip: lanCost('HQ') },
    North: { text: LAN_TXT.North, glyphPulse, costChip: lanCost('North') },
    South: { text: southTxt, glyphPulse, costChip: lanCost('South', destO > 0.001) },
  }
  const southHalo = lanGlow + A.p('lan7', 0.4) * (1 - A.p('network7', 0.6))
  const halos = ['HQ', 'North', 'South'].map(id => <LanHalo key={id} G={G} id={id} text={lans[id].text} cost={!!lans[id].costChip} k={id === 'South' ? southHalo : lanGlow} />)
  const links = {}
  for (const id of ['HQ-North', 'HQ-South', 'North-South']) links[id] = { cost: cost(id) }
  // traces (b5) and the packet (b6)
  const traces = []
  const dTr = A.p('directly5', 0.8, 0, lin)
  const nTr = A.p('through5', 1.0, 0, lin)
  if (dTr > 0.001) traces.push({ via: ['HQ', 'South', 'lan:South'], p: dTr, tone: 'ok', o: 1 })
  if (nTr > 0.001) traces.push({ via: ['HQ', 'North', 'South', 'lan:South'], p: nTr, tone: 'neutral', o: 1 - 0.6 * A.p('lowest6', 0.5) })
  const pk = A.p('direct6', 1.6, 0, lin)
  const pkts = pk > 0.001 ? [{ via: ['HQ', 'South', 'lan:South'], p: pk, tone: pk >= 0.999 ? 'ok' : undefined, o: 1 - A.p('direct6', 0.4, 1.7) }] : []
  // ---- b0: the outgoing arrow at HQ's G0/1
  const g = G.link('HQ', 'South')
  const ux = (g.b[0] - g.a[0]) / g.len, uy = (g.b[1] - g.a[1]) / g.len
  const ao = A.p('leaves0', 0.3) * (1 - A.p('default1', 0.4))
  const a0 = [g.a[0] + ux * (g.ra + 10) + g.out[0] * 22, g.a[1] + uy * (g.ra + 10) + g.out[1] * 22]
  const a1 = [a0[0] + ux * (P ? 60 : 80), a0[1] + uy * (P ? 60 : 80)]
  // ---- the route card
  const rcO = P ? 1 : 1
  const ringTwo = A.p('number0', 0.3) * (1 - A.p('cost0', 0.4))
  const ring = []
  const warnF = []
  if (ringTwo > 0.5) ring.push('metric')
  if (A.p('thirtytwo6', 0.3) > 0.5 && A.p('network7', 0.5) < 0.5 + (A.p('thirtytwo7', 0.2) > 0.5 ? 0 : 0)) ring.push('len')
  if (A.p('thirtytwo7', 0.3) > 0.5 && A.p('network7', 0.5) < 0.5) warnF.push('len')
  if (A.p('two6', 0.3) > 0.5 && A.p('thirtytwo7', 0.3) < 0.5) ring.push('metric')
  if (A.p('cost7', 0.3) > 0.5) ring.push('br')
  const rcGlow = pz(A, 'table6', 1.2) + pz(A, 'two6', 0.9) + pz(A, 'cost7', 1.0)
  const rc = routeCard(P, { ...ROUTE_ROW, ring, warn: warnF }, { o: rcO })
  const rcG = routeTableGeo(rc)
  // phone: the top lane lends itself to the "modern links" chip for 2.5 s in b3
  const modernO = P ? win(A, 'modern3', null, 0.3) * (1 - clamp((A.since('modern3') - 2.5) / 0.4)) : win(A, 'modern3', 'gigabit4')
  const modernOnPhone = P && Number.isFinite(A.since('modern3')) && A.since('modern3') >= 0 && A.since('modern3') < 2.9
  const rcLaneO = P ? 1 - (modernOnPhone ? modernO : 0) : 1
  // ---- the CostCard (b0–b4) and the sum card (b5–b7)
  const sumIn = A.p('add5', 0.5)
  const cardFade = A.p('default4', 0.6)
  const cardO = A.p('cost0', 0.4) * (1 - 0.7 * cardFade) * (1 - (P ? A.p('loopback4', 0.4) : 0))
  const formulaO = 1 - sumIn
  // b0 header chip
  const hdrO = A.p('cost0', 0.3) * (1 - A.p('default1', 0.4))
  const hdrTxt = `metric = cost${A.p('sum0', 0.3) > 0.5 ? ' · summed' : ''}`
  // formula
  const refRaised = A.p('raise3', 0.6) * (1 - A.p('gigabit4', 0.5))
  const f1 = refRaised > 0.5 ? 'cost = 10 Gbps' : 'cost = 100 Mbps'
  const f1P = refRaised > 0.5 ? clamp((refRaised - 0.5) * 2) : tp(A, 'default1', 'cost = 100 Mbps')
  const f2a = '÷ bandwidth', f2b = P ? ' (min 1)' : ' (minimum 1)'
  const f2 = `${A.p('divided1', 0.1) > 0.5 ? f2a : ''}${A.p('minimum1', 0.1) > 0.5 ? f2b : ''}`
  const f2P = A.p('minimum1', 0.1) > 0.5 ? clamp((f2a.length + f2b.length * tp(A, 'minimum1', f2b)) / (f2a.length + f2b.length)) : tp(A, 'divided1', f2a)
  // rows: [text, typing p, ok, warn, dim]
  const back4 = A.p('gigabit4', 0.5)
  const row1 = back4 > 0.5 ? '10 Mbps → 10'
    : A.p('one3', 0.1) > 0.5 ? '10 Gbps → 1'
      : A.p('thousand2', 0.1) > 0.5 ? `100 ÷ 1,000 = 0.1${A.p('minimum2', 0.1) > 0.5 ? ' < 1 → 1' : ''}`
        : '10 Mbps → 10'
  const row1P = back4 > 0.5 ? 1 : A.p('one3', 0.1) > 0.5 ? tp(A, 'one3', row1) : A.p('thousand2', 0.1) > 0.5 ? (A.p('minimum2', 0.1) > 0.5 ? mix(17 / 25, 1, tp(A, 'minimum2', ' < 1 → 1')) : tp(A, 'thousand2', '100 ÷ 1,000 = 0.1')) : tp(A, 'tenmegabit1', row1)
  const row1O = A.p('tenmegabit1', 0.2)
  const row2 = '100 Mbps → 1'
  const row2O = A.p('hundredmegabit1', 0.2)
  const row2Dim = A.p('raise3', 0.5) * (1 - back4)
  const row3 = back4 > 0.5 ? '1 Gbps → 1' : A.p('ten3', 0.1) > 0.5 ? '1 Gbps → 10' : A.p('too2', 0.1) > 0.5 ? '1 Gbps → 1' : '1 Gbps → ?'
  const row3P = back4 > 0.5 ? 1 : A.p('ten3', 0.1) > 0.5 ? tp(A, 'ten3', row3) : A.p('too2', 0.1) > 0.5 ? tp(A, 'too2', row3) : tp(A, 'gigabit2', row3)
  const row3O = A.p('gigabit2', 0.2)
  const row3Ok = A.p('too2', 0.4, 0.4) * (1 - A.p('raise3', 0.3)) + back4
  const row3Warn = A.p('ten3', 0.1) > 0.5 && back4 < 0.5
  const row1Warn = A.p('one3', 0.1) > 0.5 && back4 < 0.5
  // phone: two row slots (A, B); a new row replaces the oldest
  const on = k => A.p(k, 0.1) > 0.5
  const pA = back4 > 0.5 ? { t: '10 Mbps → 10', p: 1 }
    : on('ten3') ? { t: '1 Gbps → 10', p: tp(A, 'ten3', '1 Gbps → 10'), warn: true }
      : on('too2') ? { t: '1 Gbps → 1', p: tp(A, 'too2', '1 Gbps → 1'), ok: A.p('too2', 0.4, 0.4) * (1 - A.p('raise3', 0.3)) }
        : on('thousand2') ? { t: row1, p: row1P }
          : on('gigabit2') ? { t: '1 Gbps → ?', p: tp(A, 'gigabit2', '1 Gbps → ?') }
            : { t: '10 Mbps → 10', p: tp(A, 'tenmegabit1', '10 Mbps → 10') }
  const pB = back4 > 0.5 ? { t: '100 Mbps → 1', p: 1 }
    : on('one3') ? { t: '10 Gbps → 1', p: tp(A, 'one3', '10 Gbps → 1'), warn: true }
      : { t: '100 Mbps → 1', p: tp(A, 'hundredmegabit1', '100 Mbps → 1'), dim: row2Dim }
  const sameO = A.p('same2', 0.5) * (1 - A.p('reference3', 0.4))
  const refRing = win(A, 'reference3', 'raise3', 0.3, 0.3)
  const refGlow = pz(A, 'tengigabit3', 1.2)
  // ---- b5 sums
  const termK = (key, d = 0.4) => A.p(key, 0.01, d)
  const dTerms = [{ k: termK('one5'), v: 1 }, { k: termK('loopback5'), v: 1 }]
  const nTerms = [{ k: termK('north5'), v: 1 }, { k: termK('north5b'), v: 1 }, { k: termK('lo5'), v: 1 }]
  const dText = sumText(dTerms, { k: A.p('two5', 0.01), v: 2 })
  const nText = sumText(nTerms, { k: A.p('three5', 0.01), v: 3 })
  const SG = sumGeo(P)
  const fly = (key, from, line, before) => <Fly key={key} a={from} b={sumAt(P, line, before)} p={A.p(key, 0.4, 0, lin)} reduced={R} />
  const lanS = lanBox(G, 'South', '10.2.0.0/24', true)
  const lanSrc = [lanS.x0 + 13, lanS.cy]
  const flies = sumIn > 0.001 && A.b === 5
    ? [
      fly('one5', G.chipAt('HQ-South'), SG.d, ''),
      fly('loopback5', lanSrc, SG.d, '1 + '),
      fly('north5', G.chipAt('HQ-North'), SG.n, ''),
      fly('north5b', G.chipAt('North-South'), SG.n, '1 + '),
      fly('lo5', lanSrc, SG.n, '1 + 1 + '),
    ]
    : null
  const dGlow = A.p('lowest6', 0.4) * (1 - A.p('direct6', 0.6, 1.2)) + pz(A, 'two6', 0.9) + pz(A, 'same7', 0.9)
  const nDim = A.p('lowest6', 0.5)
  // b7 chips: the ghost /24 and the top-lane /32 chip
  const ghostO = A.p('twentyfour7', 0.4)
  const ghostTxt = A.p('earlier7', 0.1) > 0.5 ? '/24 (the line we read)' : '/24'
  const ghostP = A.p('earlier7', 0.1) > 0.5 ? mix(3 / 22, 1, tp(A, 'earlier7', ' (the line we read)')) : 1
  const ghostWarn = A.p('network7', 0.5) < 0.5
  const oneAddrO = win(A, 'singleaddress7', P ? null : 'cost7', 0.4, 0.3)
  // b7 «host»: "/32 = one address · lo0" retypes to "/32 = host route · lo0" in place
  const ONE_A = '/32 = one address · lo0', ONE_H = '/32 = host route · lo0'
  const hostK = A.p('host7', 0.4, 0, lin)
  const oneTxt = hostK > 0.001 ? ONE_H : ONE_A
  const oneP = hostK > 0.001 ? mix(6 / ONE_H.length, 1, hostK) : tp(A, 'singleaddress7', ONE_A)
  const labO = A.p('cost7', 0.4)
  // ---- the stand-in tag (b4)
  const standO = win(A, 'loopback4', 'add5', 0.4, 0.4)
  const sumO = sumIn * (P ? 1 - A.p('singleaddress7', 0.4) : 1)
  const el = []
  // b0 the outgoing arrow + its "G0/1" label
  if (ao > 0.001) el.push(<g key="arr" opacity={ao}><Arrow x1={a0[0]} y1={a0[1]} x2={a1[0]} y2={a1[1]} p={A.p('leaves0', 0.5)} c={PRI} w={3} /><Lt x={a0[0] + 4} y={a0[1] - 14} s={19} w={800} anchor="start" o={A.p('leaves0', 0.3, 0.3)}>out G0/1</Lt></g>)
  // the CostCard
  const cardEls = []
  const X = box.tx
  if (cardO > 0.001 && formulaO > 0.001) {
    const fy = P ? [548, 548] : [106, 130]
    const ry = P ? [580, 612] : [160, 186, 212]
    const f1Txt = typ(f1, f1P)
    // the phone formula is one line: line 1 then " " + line 2
    cardEls.push(<g key="cc" opacity={formulaO}>
      <Chip x={X} y={fy[0]} text={hdrTxt} o={hdrO} anchor="start" />
      <Line x={X} y={fy[0]} text={f1Txt} o={A.p('default1', 0.2)} warn={refRaised > 0.5} glow={refGlow} />
      {refRing > 0.001 && <SpanRing x0={X + bw('cost = ')} x1={X + bw(f1)} y={fy[0]} warn o={refRing} />}
      <Line x={P ? X + bw(f1) + 8 : X} y={fy[1]} text={typ(f2a + f2b, f2P)} o={A.p('divided1', 0.2)} />
      {P
        ? <>
          <Line x={X} y={ry[0]} text={typ(pA.t, pA.p)} o={row1O} warn={pA.warn} ok={pA.ok} />
          <Line x={X} y={ry[1]} text={typ(pB.t, pB.p)} o={row2O} warn={pB.warn} dim={pB.dim} />
          <Bracket x={330} y0={ry[0] - 20} y1={ry[1] + 4} label="same cost" o={sameO} p={A.p('same2', 0.5)} />
        </>
        : <>
          <Line x={X} y={ry[0]} text={typ(row1, row1P)} o={row1O} warn={row1Warn} />
          <Line x={X} y={ry[1]} text={row2} p={tp(A, 'hundredmegabit1', row2)} o={row2O} dim={row2Dim} />
          <Line x={X} y={ry[2]} text={typ(row3, row3P)} o={row3O} warn={row3Warn} ok={row3Warn ? 0 : row3Ok} />
          <Bracket x={800} y0={ry[1] - 18} y1={ry[2] + 4} label="same cost" o={sameO} p={A.p('same2', 0.5)} />
        </>}
    </g>)
  }
  el.push(<g key="card" opacity={Math.max(cardO * (1 - sumIn), sumO)}>
    <Card {...box} />
    {cardEls}
    {sumIn > 0.001 && <SumLines P={P} dText={dText} nText={nText} o={sumIn} dGlow={dGlow} nDim={nDim} dRing={pz(A, 'two6', 0.9)} />}
  </g>)
  // b4 the stand-in tag
  if (standO > 0.001) {
    el.push(P
      ? <Line key="stand" x={40} y={580} text="loopback = stand-in LAN" w={700} o={standO} p={tp(A, 'loopback4', 'loopback = stand-in LAN')} />
      : <Lt key="stand" x={678} y={492} s={19} w={700} anchor="end" o={standO}>{typ('loopback = stand-in LAN', tp(A, 'loopback4', 'loopback = stand-in LAN'))}</Lt>)
  }
  // top-lane chips: b3 "modern links" (desktop left half; phone the lane for 2.5 s), b7 the /32 chips
  if (modernO > 0.001) el.push(<Chip key="modern" x={P ? 270 : 40} y={46} anchor={P ? 'middle' : 'start'} text="1 Gbps, 10 Gbps links" o={modernO} p={tp(A, 'modern3', '1 Gbps, 10 Gbps links')} />)
  if (P) {
    el.push(<Line key="onea" x={40} y={580} text={labO > 0.5 ? 'lab: 10.2.0.1/32' : oneTxt} o={oneAddrO} p={labO > 0.5 ? tp(A, 'cost7', 'lab: 10.2.0.1/32') : oneP} ok={labO > 0.5 ? A.p('cost7', 0.3, 0.6) : 0} />)
  } else {
    el.push(<Chip key="onea" x={40} y={46} text={oneTxt} o={oneAddrO} p={oneP} />)
    el.push(<Chip key="lab" x={40} y={46} text="lab: 10.2.0.1/32" ok o={labO} pop={pz(A, 'cost7', 0.8, 0.4)} />)
  }
  // the ghost /24 chip beside the route card (desktop under it; phone under the top lane)
  if (ghostO > 0.001) el.push(<Chip key="ghost" x={P ? 24 : 40} y={P ? 82 : rcG.y + rcG.h + 26} text={ghostTxt} p={ghostP} o={ghostO} dash warn={ghostWarn && false} glow={ghostWarn ? 0 : pz(A, 'network7', 0.9)} />)
  return (
    <g>
      {halos}
      <ClinicRouters P={P} t={t} reduced={R} layout="full" routers={{ HQ: { sub: IDS.HQ, subO: 1 }, North: { sub: IDS.North, subO: 1 }, South: { sub: IDS.South, subO: 1 } }} lans={lans} links={links} traces={traces} pkts={pkts} />
      {pk >= 0.999 && <OkDot x={lanS.x1 + (P ? -12 : 14)} y={lanS.y0 - (P ? 6 : 0)} o={A.p('direct6', 0.3, 1.6)} />}
      <g opacity={rcLaneO}><Halo x0={rcG.x} y0={rcG.y} x1={rcG.x + rcG.w} y1={rcG.y + rcG.h} k={rcGlow} /><RouteTable {...rc} /></g>
      {el}
      {flies}
    </g>
  )
}

// a soft text-colour halo behind a router (the shared router `hi` is amber)
const RouterHalo = ({ G, id, k }) => (k > 0.001 ? <circle cx={G.at[id][0]} cy={G.at[id][1]} r={G.half[0] + 12 + 4 * k} fill={PRI} opacity={0.22 * clamp(k)} /> : null)
// a mono line (phone lower-band cards), typed
const MonoL = ({ x, y, text, p = 1, o = 1, warn, glow = 0, fill, dim = 0, s = 19 }) => (o > 0.001
  ? <g opacity={o * (1 - 0.6 * clamp(dim))}>
    {glow > 0.001 && <rect x={x - 6} y={y - s * 0.95} width={mw(text, s) + 12} height={s * 1.35} rx="7" fill={warn ? WARN : PRI} opacity={0.24 * clamp(glow)} />}
    <text x={x} y={y} fontSize={s} fontWeight="700" fontFamily={MONO} fill={fill || (warn ? WARN : PRI)} xmlSpace="preserve" style={{ whiteSpace: 'pre' }}>{typ(text, p)}</text>
  </g>
  : null)
// a small arrow head along a direction (for "each direction" arrows on a link)
function DirArrow({ a, b, o = 1 }) {
  if (o <= 0.001) return null
  return <g opacity={o}><Arrow x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} p={1} c={PRI} w={2.6} /></g>
}

// ====================================================================================================================
// 14 · heal — ospf-heal (match cut from cost)
// ====================================================================================================================
function OspfHeal({ A, P }) {
  const R = A.reduced, t = A.t
  const G = routerGeo(P, 'full')
  const on = (k, d = 0) => A.p(k, 0.1, d) > 0.5
  // ---- the link's state
  const isDown = on('answer1') && !on('up4')
  const isWhatif = on('shuts0') && !on('answer1')
  const idle = A.p('up6', 0.5)
  const hsState = isDown ? 'down' : isWhatif ? 'whatif' : idle > 0.5 ? 'idle' : 'up'
  const hsCost = on('ten5') ? { text: '10', warn: true, pop: 0, pulse: pz(A, 'ten5', 0.8) } : { text: '1', pulse: pz(A, 'costs0', 0.6) }
  const linkPulse = { 'HQ-North': pz(A, 'costs0', 0.6, 0.35) + pz(A, 'costs2', 0.6), 'North-South': pz(A, 'costs0', 0.6, 0.7) + pz(A, 'costs2', 0.6, 0.3) }
  const links = {
    'HQ-South': { state: hsState, cost: hsCost, hi: pz(A, 'longer3', 0) },
    'HQ-North': { cost: { text: '1', pulse: linkPulse['HQ-North'] }, addr: { b: '.2', o: A.p('norths2', 0.4) * (1 - A.p('payoff3', 0.4)), hiB: A.p('norths2', 0.4) * (1 - A.p('costs2', 0.5)) } },
    'North-South': { cost: { text: '1', pulse: linkPulse['North-South'] } },
  }
  // ---- traces
  const viaOk = on('left1') && !on('back4') ? 1 : on('three5') ? 1 : 0
  const viaTone = viaOk ? 'ok' : 'neutral'
  const viaO = viaOk ? 1 : 0.4
  const directO = (on('shuts0') && !on('back4')) ? 0 : on('ten5') ? 1 - A.p('three5', 0.5) : 1
  const longer = Number.isFinite(A.since('longer3')) ? clamp(A.since('longer3') / 0.8) : 0
  const traces = [
    { via: ['HQ', 'South', 'lan:South'], tone: 'ok', o: directO * (isDown ? 0 : 1) },
    { via: ['HQ', 'North', 'South', 'lan:South'], tone: viaTone, o: viaO, p: on('left1') && !on('back4') ? (A.b === 1 ? A.p('left1', 0.9, 0, lin) : 1) : 1 },
  ]
  if (longer > 0.001 && longer < 0.999) traces.push({ via: ['HQ', 'North', 'South', 'lan:South'], tone: 'ok', p: longer, o: 1 })
  // ---- LSAs, gears, packets
  const lsaP = A.p('lsas1', 0.9, 0, lin)
  const lsas = A.b === 1 ? [{ from: 'HQ', to: 'North', p: lsaP }, { from: 'South', to: 'North', p: lsaP }] : []
  const gear = win(A, 'reruns1', 'left1', 0.3, 0.4, 0, 0.6)
  const pkts = []
  const pk4 = A.p('direct4', 1.0, 0, lin)
  if (A.b === 4 && pk4 > 0.001) pkts.push({ via: ['HQ', 'South'], p: pk4, o: 1 - A.p('direct4', 0.3, 1.1) })
  const pk6 = A.p('north6', 1.6, 0, lin)
  if (A.b === 6 && pk6 > 0.001) pkts.push({ via: ['HQ', 'North', 'South'], p: pk6, o: 1 - A.p('north6', 0.3, 1.7) })
  const pk6b = A.p('hq6', 0.9, 0, lin)
  if (A.b === 6 && pk6b > 0.001) pkts.push({ via: ['South', 'HQ'], p: pk6b, tone: pk6b >= 0.999 ? 'ok' : undefined })
  // ---- b6: North's and South's subs and LAN chips fade (desktop: the LabStrip takes the band)
  const labIn = A.p('twentysix6', 0.5)
  const sideO = P ? 1 : 1 - labIn
  const routers = { HQ: { sub: IDS.HQ, subO: 1, gear }, North: { sub: IDS.North, subO: sideO, gear }, South: { sub: IDS.South, subO: sideO, gear } }
  const lans = {
    HQ: { text: LAN_TXT.HQ, costChip: { text: '1' } },
    North: { text: LAN_TXT.North, costChip: { text: '1' }, o: sideO },
    South: { text: '10.2.0.1/32', costChip: { text: '1', pulse: pz(A, 'costs2', 0.6, 0.6) }, o: sideO },
  }
  // ---- the route card
  const qMode = on('become0') && !on('three2')
  // b5–b6: once the direct link costs 11 (eleven5) the route is through North again: [110/3] via 172.16.1.2
  const steered = on('eleven5')
  const fixed = (on('three2') && !on('back4')) || steered
  const row = { ...ROUTE_ROW }
  const ring = [], warn = []
  if (qMode) { row.metric = '?'; row.via = '?'; warn.push('metric', 'via') }
  if (fixed) {
    row.metric = 3; row.via = on('via2') ? '172.16.1.2' : '?'; warn.push('metric', 'via')
    if (on('stayed3') && !on('traceroute4')) ring.push('ad')
    if (on('brackets3') && !on('traceroute4')) ring.push('br')
    if (on('metric3') && !on('traceroute4')) ring.push('metric')
    if (steered && on('three5')) ring.push('metric')
  }
  row.ok = fixed && on('exactly2') && !on('traceroute4') ? 1 : 0
  const rc = routeCard(P, { ...row, ring, warn })
  const rcG = routeTableGeo(rc)
  const rcGlow = pz(A, 'route0', 1.0) + pz(A, 'becomes2', 0.8) + pz(A, 'three2', 0.7) + pz(A, 'back4', 0.8) + pz(A, 'eleven5', 0.8) + pz(A, 'three5', 0.8)
  // ---- the sum card (desktop cardTR; phone lines 2–3 of the lower card)
  const dText = on('eleven5') ? '10 + 1 = 11' : '1 + 1 = 2'
  const nText = '1 + 1 + 1 = 3'
  const nDim = on('costs1') ? 0 : 1
  const nGlow = pz(A, 'three1', 0.9) + pz(A, 'map0', 0.8, 0.2) + pz(A, 'three5', 0.9)
  const dGlow = pz(A, 'map0', 0.8) + pz(A, 'eleven5', 0.9)
  const dDim = on('left1') && !on('back4') ? 1 : on('three5') ? 1 : 0
  // ---- top lane: "guess first" → the answer chip → the dock chip → "steer with cost"
  const turnO = win(A, 'question0', 'answer1', 0.3, 0.3)
  const deadO = win(A, 'dead1', 'payoff3', 0.3, 0.3)
  const dockO = win(A, 'payoff3', 'up4', 0.4, 0.4)
  const dockDone = on('two3')
  const steerO = A.p('steer5', 0.4) * (1 - A.p('twentysix6', 0.4))
  // ---- b3 tag ("same source · OSPF")
  const srcTxt = `110 = same source${on('ospf3') ? ' · OSPF' : ''}`
  const srcO = win(A, 'stayed3', 'traceroute4', 0.3, 0.3)
  // ---- b4 traceroute, b5 command
  const trO = win(A, 'traceroute4', 'up4', 0.3, 0.4)
  const cmdO = win(A, 'command5', 'twentysix6', 0.3, 0.4)
  const fullO = win(A, 'full4', 'steer5', 0.3, 0.3)
  // ---- b6 extras
  const coinO = A.p('pay5', 0.3, 0, backOut) * (1 - A.p('twentysix6', 0.4))
  const upTagO = A.p('up6', 0.4)
  const dirO = A.p('direction6', 0.4)
  const sCostO = A.p('costs6', 0.4)
  const g = G.link('HQ', 'South')
  const along = (q, off) => [mix(g.a[0], g.b[0], q) + g.out[0] * off, mix(g.a[1], g.b[1], q) + g.out[1] * off]
  const el = []
  // HQ "knows at once"
  const hqHalo = pz(A, 'once1', 1.2)
  // desktop: inner-slot traceroute + bottom-band command; phone: one lower card
  if (!P) {
    el.push(<g key="sum"><Card {...costCardBox(false)} /><SumLines P={false} dText={dText} nText={nText} dDim={dDim} nDim={nDim} nGlow={nGlow} dGlow={dGlow} dWarn={on('eleven5')} nOk={A.p('three5', 0.3, 0.3)} /></g>)
    if (trO > 0.001) {
      el.push(<CmdCard key="tr" P={false} x={336} y={256} w={288} h={110} o={trO} lines={[
        { text: 'HQ# traceroute 10.2.0.1', y: 282, typed: tp(A, 'traceroute4', 'HQ# traceroute 10.2.0.1') },
        { text: '1 172.16.1.2', y: 308, typed: tp(A, 'north4', '1 172.16.1.2'), o: A.p('north4', 0.1) },
        { text: '2 172.16.3.2', y: 334, typed: tp(A, 'south4', '2 172.16.3.2'), o: A.p('south4', 0.1) },
      ]} />)
      el.push(<Line key="hedge" x={352} y={358} text="or 10.2.0.1, some versions" w={600} fill={SEC} o={trO * A.p('south4', 0.4, 0.5)} />)
    }
    if (cmdO > 0.001) {
      el.push(<CmdCard key="cmd" P={false} x={270} y={444} w={420} h={68} o={cmdO} lines={[
        { text: 'interface GigabitEthernet0/1', y: 470, typed: tp(A, 'command5', 'interface GigabitEthernet0/1', 0, 36) },
        { text: 'ip ospf cost 10', y: 498, typed: tp(A, 'command5', 'ip ospf cost 10', 0.8, 30), marks: [{ sub: '10', kind: 'ring', warn: true, o: A.p('eleven5', 0.3) }] },
      ]} />)
    }
    if (srcO > 0.001) el.push(<Chip key="src" x={40} y={rcG.y + rcG.h + 28} text={srcTxt} o={srcO} p={on('ospf3') ? 1 : tp(A, 'stayed3', srcTxt)} />)
    if (turnO > 0.001) el.push(<Chip key="turn" x={40} y={46} text="guess first" o={turnO} />)
    if (deadO > 0.001) el.push(<Chip key="dead" x={40} y={46} text="interface down → no 40 s wait" o={deadO} p={tp(A, 'dead1', 'interface down → no 40 s wait')} />)
    if (steerO > 0.001) el.push(<Chip key="steer" x={40} y={46} text="steer with cost" o={steerO} />)
  } else {
    // phone: the lower card (line 1 = the route, lines 2–4 change)
    const cardBot = mix(650, 562, labIn)
    el.push(<g key="pc"><rect x={24} y={518} width={492} height={cardBot - 518} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" /></g>)
    const sumO = clamp(1 - A.p('traceroute4', 0.3) + A.p('up4', 0.3, 0.3)) * (1 - A.p('steer5', 0.3))
    const sumO2 = A.p('eleven5', 0.3)
    const L = [574, 604, 634]
    el.push(<g key="psum" opacity={sumO}>
      <MonoL x={40} y={L[0]} text="direct 1 + 1 = 2" glow={dGlow} dim={dDim} />
      <MonoL x={40} y={L[1]} text="via North 1 + 1 + 1 = 3" glow={nGlow} dim={nDim} />
      <MonoL x={40} y={L[2]} text="interface down → no 40 s wait" o={deadO} p={tp(A, 'dead1', 'interface down → no 40 s wait')} />
      <MonoL x={40} y={L[2]} text={srcTxt} o={srcO} p={on('ospf3') ? 1 : tp(A, 'stayed3', srcTxt)} />
    </g>)
    el.push(<g key="ptr" opacity={trO}>
      <MonoL x={40} y={L[0]} text="HQ# traceroute 10.2.0.1" p={tp(A, 'traceroute4', 'HQ# traceroute 10.2.0.1')} />
      <MonoL x={40} y={L[1]} text="1 172.16.1.2" o={A.p('north4', 0.1)} p={tp(A, 'north4', '1 172.16.1.2')} />
      <MonoL x={40} y={L[2]} text="2 172.16.3.2 (or 10.2.0.1)" o={A.p('south4', 0.1)} p={tp(A, 'south4', '2 172.16.3.2 (or 10.2.0.1)')} />
    </g>)
    el.push(<g key="pcmd" opacity={cmdO}>
      <MonoL x={40} y={L[0]} text="G0/1 · ip ospf cost 10" p={tp(A, 'command5', 'G0/1 · ip ospf cost 10', 0, 30)} />
      <MonoL x={40} y={L[1]} text="direct 10 + 1 = 11" o={sumO2} p={tp(A, 'eleven5', 'direct 10 + 1 = 11', 0, 40)} warn />
      <MonoL x={40} y={L[2]} text="via North 1 + 1 + 1 = 3 ✓" o={A.p('three5', 0.3)} p={tp(A, 'three5', 'via North 1 + 1 + 1 = 3 ✓', 0, 40)} glow={pz(A, 'three5', 0.9)} />
    </g>)
    if (turnO > 0.001) el.push(<Chip key="turn" x={270} y={46} anchor="middle" text="guess first" o={turnO} />)
    if (steerO > 0.001) el.push(<Chip key="steer" x={270} y={46} anchor="middle" text="steer with cost" o={steerO} />)
  }
  // the dock chip (both layouts: the top lane)
  if (dockO > 0.001) el.push(<g key="dock"><DockChip P={P} text="Why did 2 become 3?" mark={dockDone ? 'done' : 'open'} o={dockO} hi={pz(A, 'two3', 0.9)} /></g>)
  // b4 FULL chip (under the HQ–South cost circle)
  const cc = G.chipAt('HQ-South')
  if (fullO > 0.001) el.push(<Chip key="full" x={P ? cc[0] + 22 : cc[0] - 6} y={cc[1] + (P ? 0 : 36)} text="FULL" ok o={fullO} pop={pz(A, 'full4', 0.7)} />)
  // b5 the coin (money, not OSPF cost) on HQ–South, outside the triangle
  if (coinO > 0.001) { const q = along(0.62, P ? -30 : -36); el.push(<g key="coin" opacity={coinO}><StoryGlyph kind="coin" x={q[0]} y={q[1]} s={P ? 0.8 : 0.9} /></g>) }
  // b6 "up" tag, the two direction arrows, South's own cost
  if (upTagO > 0.001) { const q = P ? along(0.3, 30) : along(0.2, 30); el.push(<Chip key="up" x={q[0]} y={q[1]} anchor="start" text="up" ok o={upTagO} />) }
  if (dirO > 0.001) {
    const [q0, q1] = P ? [0.45, 0.63] : [0.3, 0.48]
    el.push(<g key="dirs" opacity={dirO}><DirArrow a={along(q0, -22)} b={along(q1, -22)} /><DirArrow a={along(q1 + 0.14, -40)} b={along(q0 + 0.14, -40)} /></g>)
  }
  if (sCostO > 0.001) { const q = along(0.8, P ? -40 : -44); el.push(<g key="sc" opacity={sCostO}><CostCircle x={q[0]} y={q[1]} text="1" pulse={pz(A, 'costs6', 0.8)} /><Lt x={q[0] - 22} y={q[1] + 7} s={19} w={700} anchor="end">South:</Lt></g>) }
  // b6 LabStrip
  const lab = P
    ? <LabStrip key="lab" P y={576} lab={26} text="cut a link, steer with cost" sub="homework · opens …1-8-golden.pkt" p={tp(A, 'twentysix6', 'Lab 26 · cut a link, steer with cost', 0.3)} o={labIn} />
    : <LabStrip key="lab" P={false} y={452} lab={26} text="cut a link, then steer with cost" sub="homework · opens brightwater-1-8-golden.pkt" p={tp(A, 'twentysix6', 'Lab 26 · cut a link, then steer with cost', 0.3)} o={labIn} />
  const rcProps = P ? { ...rc, x: 24, y: 520, w: 492, h: 36, tx: 40, rowsY: 544, box: false } : rc
  const rcG2 = routeTableGeo(rcProps)
  return (
    <g>
      <RouterHalo G={G} id="HQ" k={hqHalo} />
      <ClinicRouters P={P} t={t} reduced={R} layout="full" routers={routers} lans={lans} links={links} traces={traces} lsas={lsas} pkts={pkts} />
      {el}
      <Halo x0={rcG2.x} y0={rcG2.y} x1={rcG2.x + rcG2.w} y1={rcG2.y + rcG2.h} k={P ? 0 : rcGlow} />
      <RouteTable {...rcProps} />
      {P && rcGlow > 0.001 && <rect x={30} y={524} width={480} height={30} rx="8" fill={PRI} opacity={0.16 * clamp(rcGlow)} />}
      {lab}
    </g>
  )
}

// ====================================================================================================================
// AreaMap (areas b0–b2): four rounded hulls of router dots; the three outer hulls overlap the backbone by 40 units and
// each ABR dot sits inside its overlap
// ====================================================================================================================
const AREA_GEO = {
  d: {
    hulls: { bb: [360, 160, 600, 360], a1: [60, 120, 400, 300], a2: [560, 120, 900, 300], a3: [360, 330, 600, 510] },
    abr: { a1: [380, 232], a2: [580, 232], a3: [480, 345] },
    core: [[440, 232], [520, 232], [480, 290]],
    dots: { a1: [[110, 170], [190, 250], [250, 165], [300, 262]], a2: [[660, 262], [770, 250], [850, 170], [710, 165]], a3: [[410, 420], [480, 470], [550, 420], [480, 400]] },
    label: { a1: [80, 150, 'start'], a2: [880, 150, 'end'], a3: [480, 498, 'middle'], bb: [480, 190, 'middle'] },
    big: [100, 330], tri: [50, 64, 440, 440],
  },
  p: {
    hulls: { bb: [170, 220, 370, 380], a1: [150, 80, 390, 240], a2: [24, 360, 200, 560], a3: [340, 360, 516, 560] },
    abr: { a1: [270, 230], a2: [185, 370], a3: [355, 370] },
    core: [[230, 290], [310, 290], [270, 340]],
    dots: { a1: [[190, 150], [270, 120], [350, 150], [300, 190]], a2: [[60, 420], [120, 470], [70, 520], [150, 420]], a3: [[480, 420], [420, 470], [470, 520], [390, 420]] },
    label: { a1: [170, 106, 'start'], a2: [40, 548, 'start'], a3: [500, 548, 'end'], bb: [270, 262, 'middle'] },
    big: [134, 566], tri: [28, 72, 512, 384],
  },
}
const areaLinks = (G, id) => {
  const d = G.dots[id], a = G.abr[id]
  const near = G.core.reduce((b, c) => (Math.hypot(c[0] - a[0], c[1] - a[1]) < Math.hypot(b[0] - a[0], b[1] - a[1]) ? c : b))
  return { inner: [a, near], outer: [d[d.length - 1], a], chain: d.map((q, i) => (i ? [d[i - 1], q] : null)).filter(Boolean) }
}
function HullRect({ r, o = 1, glow = 0, warn, rx = 26 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = r
  return (
    <g opacity={o}>
      {glow > 0.001 && <rect x={x0 - 6} y={y0 - 6} width={x1 - x0 + 12} height={y1 - y0 + 12} rx={rx + 6} fill={warn ? WARN : PRI} opacity={0.14 * clamp(glow)} />}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={rx} fill={tint('var(--text-secondary)', 6)} stroke={warn ? WARN : SEC} strokeWidth="2.4" strokeDasharray="9 7" />
    </g>
  )
}
// a database card of n tiles (a fresh drawing per size: never a scaled copy)
function DbCard({ x, y, n, o = 1, pop = 0, P }) {
  if (o <= 0.001) return null
  const cols = Math.min(4, n), rows = Math.ceil(n / cols)
  const tw = 30, th = 22, gap = 6
  const W = cols * tw + (cols - 1) * gap + 20, H = rows * th + (rows - 1) * gap + 20
  const k = 1 + 0.04 * clamp(pop)
  void P
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`} data-obj="db card">
      <rect x={x} y={y} width={W} height={H} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
      {Array.from({ length: n }, (_, i) => <rect key={i} x={x + 10 + (i % cols) * (tw + gap)} y={y + 10 + Math.floor(i / cols) * (th + gap)} width={tw} height={th} rx="3" fill={tint('var(--text-secondary)', 30)} stroke={SEC} strokeWidth="1.4" />)}
    </g>
  )
}
const dbSize = n => { const cols = Math.min(4, n), rows = Math.ceil(n / cols); return [cols * 30 + (cols - 1) * 6 + 20, rows * 22 + (rows - 1) * 6 + 20] }
// a row of 8 bit cells (one octet), typed; tags over ranges of cells
function OctetCells({ x, y, bits, p = 1, o = 1, cw = 46, gap = 6, h = 46, tags = [], hi = [] }) {
  if (o <= 0.001) return null
  const n = Math.round(8 * clamp(p) + 0.001)
  const cx = i => x + i * (cw + gap)
  return (
    <g opacity={o} data-obj="octet">
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          {(hi[i] || 0) > 0.001 && <rect x={cx(i) - 4} y={y - 4} width={cw + 8} height={h + 8} rx="9" fill={PRI} opacity={0.22 * clamp(hi[i])} />}
          <rect x={cx(i)} y={y} width={cw} height={h} rx="6" fill={bits[i] === '1' && i < n ? tint('var(--text-primary)', 14) : 'var(--surface)'} stroke={SEC} strokeWidth="2" />
          {i < n && <text x={cx(i) + cw / 2} y={y + h / 2 + 9} fontSize="24" fontWeight="800" fontFamily={MONO} textAnchor="middle" fill={PRI}>{bits[i]}</text>}
        </g>
      ))}
      {tags.map((tg, k) => {
        if (!(tg.o > 0.001)) return null
        const x0 = cx(tg.from), x1 = cx(tg.to) + cw
        return (
          <g key={k} opacity={tg.o}>
            <path d={`M ${x0} ${y + h + 8} L ${x0} ${y + h + 16} L ${x1} ${y + h + 16} L ${x1} ${y + h + 8}`} fill="none" stroke={PRI} strokeWidth="2.2" />
            <Txt x={(x0 + x1) / 2} y={y + h + 40} s={19} w={800}>{tg.text}</Txt>
          </g>
        )
      })}
    </g>
  )
}
// address tiles (".0 .1 .2 .3")
function AddrTiles({ x, y, items, o = 1, glow = 0, w = 64, gap = 10, p = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="tiles">
      {items.map((t2, i) => {
        const k = clamp(p * items.length - i)
        if (k <= 0.001) return null
        const x0 = x + i * (w + gap)
        return (
          <g key={i} opacity={k}>
            {glow > 0.001 && <rect x={x0 - 4} y={y - 4} width={w + 8} height={44} rx="10" fill={PRI} opacity={0.22 * glow} />}
            <rect x={x0} y={y} width={w} height={36} rx="7" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
            <Txt x={x0 + w / 2} y={y + 25} s={20} w={800} mono>{t2}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// 15 · areas — ospf-areas
// ====================================================================================================================
function OspfAreas({ A, P }) {
  const R = A.reduced, t = A.t
  const G = AREA_GEO[P ? 'p' : 'd']
  const on = (k, d = 0) => A.p(k, 0.1, d) > 0.5
  // ---- b0–b2 the area hulls
  const hullsO = 1 - A.p('three2', 0.5)
  const netPulse = pz(A, 'network0', 0.9)
  const bbGlow = pz(A, 'backbone1', 1.2) + pz(A, 'forty2', 1.0)
  const outGlow = pz(A, 'forty2', 1.0)
  const lab = id => {
    if (id === 'bb') return on('hq2') ? 'area 0 · HQ' : 'area 0 · backbone'
    const n = { a1: 1, a2: 2, a3: 3 }[id]
    return `${on('region2') ? 'region' : 'area'} ${n}`
  }
  const labP = id => (id === 'bb' ? (on('hq2') ? tp(A, 'hq2', 'area 0 · HQ') : tp(A, 'zero1', 'area 0 · backbone')) : on('region2') ? tp(A, 'region2', 'region 1', { a1: 0, a2: 0.3, a3: 0.6 }[id]) : 1)
  const labO = id => (id === 'bb' ? A.p('zero1', 0.2) : A.p('areas0', 0.3, { a1: 0, a2: 0.3, a3: 0.6 }[id]))
  const abrO = id => A.p('abr1', 0.3, { a1: 0, a2: 0.4, a3: 0.8 }[id], backOut)
  const ifLight = pz(A, 'interfaces1', 1.4)
  const sumP = A.p('summaries1', 0.8, 0, lin)
  const hullEls = []
  if (hullsO > 0.001) {
    for (const id of ['a1', 'a2', 'a3', 'bb']) hullEls.push(<HullRect key={id} r={G.hulls[id]} glow={id === 'bb' ? bbGlow : outGlow} warn={id !== 'bb' && outGlow > 0.001} />)
    const lines = []
    for (const id of ['a1', 'a2', 'a3']) {
      const L = areaLinks(G, id)
      for (const [a, b] of [...L.chain, L.outer, L.inner]) lines.push(<line key={`${id}${a}${b}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={SEC} strokeWidth="2" />)
      if (id === 'a1' && ifLight > 0.001) for (const [a, b] of [L.outer, L.inner]) lines.push(<line key={`hl${a}${b}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={PRI} strokeWidth="5" opacity={ifLight} strokeLinecap="round" />)
    }
    lines.push(<line key="c1" x1={G.core[0][0]} y1={G.core[0][1]} x2={G.core[1][0]} y2={G.core[1][1]} stroke={SEC} strokeWidth="2" />)
    lines.push(<line key="c2" x1={G.core[1][0]} y1={G.core[1][1]} x2={G.core[2][0]} y2={G.core[2][1]} stroke={SEC} strokeWidth="2" />)
    lines.push(<line key="c3" x1={G.core[2][0]} y1={G.core[2][1]} x2={G.core[0][0]} y2={G.core[0][1]} stroke={SEC} strokeWidth="2" />)
    hullEls.push(<g key="ln">{lines}</g>)
    const dot = (q, k, abr) => <g key={k}>{netPulse > 0.001 && <circle cx={q[0]} cy={q[1]} r={10 + 6 * netPulse} fill={PRI} opacity={0.2 * netPulse} />}<circle cx={q[0]} cy={q[1]} r={abr ? 9 : 7} fill={abr ? PRI : SEC} stroke="var(--background)" strokeWidth="1.5" /></g>
    const dots = []
    for (const id of ['a1', 'a2', 'a3']) { G.dots[id].forEach((q, i) => dots.push(dot(q, `${id}${i}`))); dots.push(dot(G.abr[id], `abr${id}`, true)) }
    G.core.forEach((q, i) => dots.push(dot(q, `core${i}`)))
    hullEls.push(<g key="dots">{dots}</g>)
    // summary chips crossing each ABR into area 0
    if (sumP > 0.001 && sumP < 0.999 && A.b === 1) {
      for (const id of ['a1', 'a2', 'a3']) {
        const L = areaLinks(G, id)
        const q = pointAlong([L.outer[0], L.outer[1], L.inner[1]], sumP)
        hullEls.push(<g key={`sm${id}`}><rect x={q[0] - 15} y={q[1] - 11} width="30" height="22" rx="5" fill="var(--surface)" stroke={PRI} strokeWidth="2" /><path d={`M ${q[0] - 8} ${q[1] - 3} L ${q[0] + 8} ${q[1] - 3} M ${q[0] - 8} ${q[1] + 4} L ${q[0] + 4} ${q[1] + 4}`} stroke={PRI} strokeWidth="2" /></g>)
      }
    }
    // ABR badges (desktop: above-right of the dot; phone: left of / right of the dot)
    for (const id of ['a1', 'a2', 'a3']) {
      const o = abrO(id)
      if (o <= 0.001) continue
      const [x, y] = G.abr[id]
      const bx = P ? (id === 'a2' ? x + 14 : id === 'a3' ? x - 74 : x + 14) : (id === 'a3' ? x + 14 : id === 'a1' ? x - 64 : x + 4)
      const by = P ? y - 22 : (id === 'a3' ? y - 22 : y - 36)
      hullEls.push(<g key={`b${id}`} opacity={o}><rect x={bx} y={by - 14} width="60" height="26" rx="13" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" /><Txt x={bx + 30} y={by + 6} s={19} w={800}>ABR</Txt></g>)
    }
    for (const id of ['a1', 'a2', 'a3', 'bb']) {
      const [x, y, an] = G.label[id]
      hullEls.push(<Lt key={`l${id}`} x={x} y={y} s={19} w={800} anchor={an} o={labO(id)}>{typ(lab(id), labP(id))}</Lt>)
    }
    // b0 the database cards
    const bigO = win(A, 'heavy0', 'own0', 0.3, 0.3)
    const smallO = A.p('own0', 0.3) * (1 - A.p('forty2', 0.4))
    const [bx, by] = G.big
    const [bw2] = dbSize(8)
    const bigX = P ? 270 - bw2 / 2 : bx
    hullEls.push(<DbCard key="big" x={bigX} y={by} n={8} o={bigO} pop={pz(A, 'heavy0', 0.5)} />)
    hullEls.push(<DbCard key="small" x={P ? 270 - dbSize(2)[0] / 2 : bx} y={by + (P ? 18 : 0)} n={2} o={smallO} pop={pz(A, 'own0', 0.5)} />)
  }
  // ---- b2 on: the clinic triangle inside one hull, then the right column / lower band
  const triO = A.p('three2', 0.6, 0.2)
  const tri = G.tri
  const hqLan = A.p('lan5', 0.3, 0, backOut)
  const nLan = A.p('norths6', 0.3, 0, backOut)
  const linkGlow = A.p('link4', 0.4) * (1 - A.p('try5', 0.4))
  const lans = {}
  if (hqLan > 0.001) lans.HQ = { text: '10.0.0.0/24', o: hqLan }
  if (nLan > 0.001) lans.North = { text: '10.1.0.0/22', o: nLan }
  const triEls = triO > 0.001
    ? <g opacity={triO}>
      <HullRect r={tri} rx={30} />
      <Lt x={tri[2] - 18} y={tri[1] + 30} s={19} w={800} anchor="end" o={A.p('alone2', 0.3)}>{typ('area 0', tp(A, 'alone2', 'area 0'))}</Lt>
      {linkGlow > 0.001 && (() => { const g2 = routerGeo(P, 'left').link('HQ', 'North'); return <line x1={g2.a[0]} y1={g2.a[1]} x2={g2.b[0]} y2={g2.b[1]} stroke={PRI} strokeWidth="12" opacity={0.2 * linkGlow} strokeLinecap="round" /> })()}
      <ClinicRouters P={P} t={t} reduced={R} layout={P ? 'top' : 'left'} lans={lans} links={{ 'HQ-North': { addr: { a: '.1', b: '.2', o: linkGlow } } }} />
    </g>
    : null
  // top lane
  const ideasO = win(A, 'ideas0', 'forty2', 0.3, 0.3)
  const whatO = win(A, 'forty2', 'lab2', 0.3, 0.3)
  const labO2 = A.p('lab2', 0.3)
  const topX = P ? 270 : 40, topAn = P ? 'middle' : 'start'
  const top = <g>
    <Chip x={topX} y={46} anchor={topAn} text="OSPF: 2 more" o={ideasO} />
    <Chip x={topX} y={46} anchor={topAn} text="Brightwater, 40 clinics?" warn o={whatO} />
    <Chip x={topX} y={46} anchor={topAn} text="Lab 26: area 0" o={labO2 * (P ? 1 - A.p('cisco3', 0.3) : 1)} pop={pz(A, 'lab2', 0.6)} />
  </g>
  // ---- b3–b6: the command card and the wildcard block
  const colO = A.p('cisco3', 0.4)
  const CMD = 'network 172.16.1.0 0.0.0.3 area 0'
  const cm = P ? { x: 24, y: 392, w: 492, lineY: 452 } : { x: 480, y: 90, w: 440, lineY: 152 }
  const cmdGlow = pz(A, 'command4', 1.0)
  const cmd = colO > 0.001
    ? <g opacity={colO}>
      <Halo x0={cm.x} y0={cm.y} x1={cm.x + cm.w} y1={cm.y + 76} k={cmdGlow} />
      <CmdCard P={P} x={cm.x} y={cm.y} w={cm.w} h={76} prompt="HQ(config-router)#" lines={[{
        text: CMD, y: cm.lineY, typed: tp(A, 'network3', CMD, 0, 30), o: A.p('network3', 0.1),
        marks: [{ sub: '0.0.0.3', kind: 'ring', o: A.p('wildcard3', 0.3) }, { sub: 'area 0', kind: 'hl', c: PRI, o: pz(A, 'area4', 1.0) + 0 }],
      }]} />
    </g>
    : null
  // the block under the command (desktop a card x 480–920 from y 182; phone y 476–640)
  const bk = P ? { x0: 24, y0: 478, x1: 516, y1: 646, tx: 40 } : { x0: 480, y0: 184, x1: 920, y1: 420, tx: 500 }
  const maskO = A.p('inverse3', 0.3) * (1 - A.p('zero4', 0.4))
  const bitsO = A.p('zero4', 0.4, 0.2) * (1 - A.p('try5', 0.4))
  const rowsO = A.p('try5', 0.4, 0.2)
  const my = P ? [512, 540, 572] : [216, 244, 280]
  const wcP = A.p('subtract3', 0.8, 0, lin)
  const cells = P ? { x: 62, y: 494, cw: 46, gap: 6 } : { x: 500, y: 204, cw: 44, gap: 8 }
  const tilesY = P ? 594 : 316
  const rows = P ? [512, 546, 572, 610] : [222, 258, 286, 326]
  const r2 = on('w31') ? '/27 = 255.255.255.224 → 0.0.0.31' : '/27 = 255.255.255.224'
  const r2P = on('w31') ? mix(21 / 32, 1, tp(A, 'w31', ' → 0.0.0.31')) : tp(A, 'twentyseven5', '/27 = 255.255.255.224')
  const r3 = on('wildcard6') ? '/22 = 255.255.252.0 → 0.0.3.255' : '/22 = 255.255.252.0'
  const r3P = on('wildcard6') ? mix(19 / 31, 1, tp(A, 'wildcard6', ' → 0.0.3.255')) : tp(A, 'twentytwo6', '/22 = 255.255.252.0')
  const ruleO = A.p('rule6', 0.3)
  const ruleK = pz(A, 'octet6', 0.8)
  const blockO = Math.max(maskO, bitsO, rowsO)
  const block = blockO > 0.001
    ? <g>
      <Card x0={bk.x0} y0={bk.y0} x1={bk.x1} y1={bk.y1} o={blockO} />
      <g opacity={maskO}>
        <MonoL x={bk.tx} y={my[0]} text="255.255.255.252" p={tp(A, 'inverse3', '255.255.255.252')} glow={pz(A, 'subtract3', 0.9)} />
        <MonoL x={bk.tx} y={my[1]} text="  0.  0.  0.  3" p={wcP} />
        <Line x={bk.tx} y={my[2]} text="255 − 252 = 3" o={A.p('minus3', 0.3)} p={tp(A, 'minus3', '255 − 252 = 3')} />
        <Line x={bk.tx} y={my[2] + 34} text="feels backwards? normal" w={700} fill={SEC} o={A.p('backwards3', 0.3)} p={tp(A, 'backwards3', 'feels backwards? normal')} />
        <Lt x={bk.tx + mw('255.255.255.252') + 16} y={my[0]} s={19} w={700} anchor="start" fill={SEC} o={A.p('inverse3', 0.3, 0.5)}>mask</Lt>
        <Lt x={bk.tx + mw('255.255.255.252') + 16} y={my[1]} s={19} w={700} anchor="start" fill={SEC} o={A.p('minus3', 0.3, 0.8)}>wildcard</Lt>
      </g>
      <g opacity={bitsO}>
        <OctetCells x={cells.x} y={cells.y} cw={cells.cw} gap={cells.gap} bits="00000011" p={A.p('zero4', 0.8, 0.2, lin)}
          tags={[{ from: 0, to: 5, text: 'must match', o: A.p('match4', 0.3) }, { from: 6, to: 7, text: 'any', o: A.p('one4', 0.3) }]}
          hi={[0, 0, 0, 0, 0, 0, pz(A, 'one4', 0.9) + pz(A, 'anybits4', 0.9), pz(A, 'one4', 0.9) + pz(A, 'anybits4', 0.9)]} />
        <AddrTiles x={P ? 122 : 556} y={tilesY} items={['.0', '.1', '.2', '.3']} o={A.p('three4', 0.2)} p={A.p('three4', 0.8, 0, lin)} glow={pz(A, 'range4', 1.0)} />
      </g>
      <g opacity={rowsO}>
        <MonoL x={bk.tx} y={rows[0]} text="/24 → 0.0.0.255" p={tp(A, 'fiftyfive5', '/24 → 0.0.0.255')} o={A.p('fiftyfive5', 0.1)} />
        <MonoL x={bk.tx} y={rows[1]} text={r2} p={r2P} o={A.p('twentyseven5', 0.1)} />
        <Line x={bk.tx + 24} y={rows[2]} text="255 − 224 = 31" w={700} fill={SEC} o={A.p('minus5', 0.3)} p={tp(A, 'minus5', '255 − 224 = 31')} />
        <MonoL x={bk.tx} y={rows[3]} text={r3} p={r3P} o={A.p('twentytwo6', 0.1)} />
        {ruleO > 0.001 && <g opacity={ruleO}>
          <SpanRing x0={bk.tx + mw('/22 = 255.255.')} x1={bk.tx + mw('/22 = 255.255.252')} y={rows[3]} pop={ruleK} />
          {on('wildcard6') && <SpanRing x0={bk.tx + mw('/22 = 255.255.252.0 → 0.0.')} x1={bk.tx + mw('/22 = 255.255.252.0 → 0.0.3')} y={rows[3]} pop={ruleK} />}
        </g>}
      </g>
    </g>
    : null
  return <g>{hullEls}{triEls}{top}{cmd}{block}</g>
}

// ====================================================================================================================
// eigrp + dual shared: the `left` / `top` map inside the amber "what if: EIGRP" frame
// ====================================================================================================================
const LAN_LEFT = { HQ: { text: '10.0.0.0/24' }, North: { text: '10.1.0.0/22' }, South: { text: '10.2.0.0/24' } }
const whatIfBox = P => (P ? [28, 66, 512, 398] : [28, 72, 456, 462])
function WhatIfFrame({ P, o = 1, p = 1, labelAt, glow = 0 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = whatIfBox(P)
  const la = labelAt || (P ? [270, 390, 'middle'] : [440, 96, 'end'])
  // fades in already dashed (drawing it as a growing solid stroke flickered to dashed at the end)
  return (
    <g opacity={o * clamp(p)} data-obj="what-if frame">
      {glow > 0.001 && <rect x={x0 - 5} y={y0 - 5} width={x1 - x0 + 10} height={y1 - y0 + 10} rx="22" fill="none" stroke={WARN} strokeWidth="10" opacity={0.25 * clamp(glow)} />}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="18" fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="10 7" />
      <Lt x={la[0]} y={la[1]} s={19} w={800} anchor={la[2]} fill={WARN} o={clamp(p * 2 - 1)}>what if: EIGRP</Lt>
    </g>
  )
}
// three router icons in three outline styles (mixed vendors)
function VendorIcons({ x, y, o = 1, gap = 70, ok = 0 }) {
  if (o <= 0.001) return null
  const st = [{}, { dash: '5 4' }, { double: true }]
  return (
    <g opacity={o} data-obj="vendors">
      {st.map((v, i) => {
        const cx = x + i * gap
        return (
          <g key={i}>
            <circle cx={cx} cy={y} r="20" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" strokeDasharray={v.dash} />
            {v.double && <circle cx={cx} cy={y} r="14" fill="none" stroke={PRI} strokeWidth="1.6" />}
            <path d={`M ${cx - 9} ${y} L ${cx + 9} ${y} M ${cx} ${y - 9} L ${cx} ${y + 9}`} stroke={PRI} strokeWidth="2.2" />
          </g>
        )
      })}
      {ok > 0.001 && <OkDot x={x + 2 * gap + 34} y={y} r={10} o={ok} />}
    </g>
  )
}
// a "table" chip (a small grid) — EIGRP's full table swap
function TableChip({ x, y, o = 1, label }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="table chip">
      <rect x={x - 22} y={y - 18} width="44" height="36" rx="5" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
      <path d={`M ${x - 22} ${y - 6} L ${x + 22} ${y - 6} M ${x - 22} ${y + 6} L ${x + 22} ${y + 6} M ${x - 4} ${y - 18} L ${x - 4} ${y + 18}`} stroke={SEC} strokeWidth="1.6" />
      {label && <Lt x={x + 30} y={y + 7} s={19} w={800} anchor="start">{label}</Lt>}
    </g>
  )
}

// ====================================================================================================================
// 16 · eigrp — eigrp-basics
// ====================================================================================================================
function EigrpBasics({ A, P }) {
  const R = A.reduced, t = A.t
  const G = routerGeo(P, P ? 'top' : 'left')
  const on = k => A.p(k, 0.1) > 0.5
  const X = P ? 40 : 500
  // ---- b0 (column / lower band)
  const b0O = 1 - A.p('advanced1', 0.4)
  const NAME = 'Enhanced Interior Gateway Routing Protocol'
  const ciscoTxt = `Cisco-created${on('published0') ? ' · published later' : ''}`
  const ciscoP = on('published0') ? mix(13 / 31, 1, tp(A, 'published0', ' · published later')) : tp(A, 'cisco0', 'Cisco-created')
  const ospfTxt = `→ OSPF${on('standard0') ? ' · the open standard' : ''}`
  const ospfP = on('standard0') ? mix(6 / 26, 1, tp(A, 'standard0', ' · the open standard')) : 1
  const Y0 = P ? { name: 420, cisco: 456, only: 492, vend: 540, ospf: 590 } : { title: 110, name: 138, cisco: 186, only: 230, vend: 290, ospf: 350 }
  const b0 = b0O > 0.001
    ? <g opacity={b0O}>
      {!P && <Line x={X} y={Y0.title} text="EIGRP" s={22} w={900} o={A.p('eigrp0', 0.3)} />}
      <Line x={X} y={Y0.name} text={NAME} o={A.p('eigrp0', 0.2)} p={tp(A, 'eigrp0', NAME, 0.2, 40)} />
      <Chip x={X - 12 + (P ? 0 : 0)} y={Y0.cisco} text={ciscoTxt} p={ciscoP} o={A.p('cisco0', 0.3)} />
      <Chip x={X - 12} y={Y0.only} text="≈ only on Cisco" o={A.p('almost0', 0.3)} pop={pz(A, 'almost0', 0.6)} />
      <VendorIcons x={X + 10} y={Y0.vend} o={A.p('vendors0', 0.3)} ok={A.p('ospf0', 0.3, 0.3)} />
      <Chip x={X - 12} y={Y0.ospf} text={ospfTxt} p={ospfP} o={A.p('ospf0', 0.3)} ok={false} />
    </g>
    : null
  // phone: the top-lane title chip
  const topTitle = P ? <Chip x={270} y={46} anchor="middle" text="EIGRP" o={A.p('eigrp0', 0.3) * (1 - A.p('instead2', 0.3))} /> : null
  // ---- b1
  const b1O = A.p('advanced1', 0.4, 0.2) * (1 - A.p('instead2', 0.4))
  const Y1 = P ? [430, 470, 512] : [130, 176, 222]
  const b1 = b1O > 0.001
    ? <g opacity={b1O}>
      <Chip x={X - 12} y={Y1[0]} text="advanced distance vector" p={tp(A, 'advanced1', 'advanced distance vector', 0.2)} />
      <Line x={X} y={Y1[1] + 7} text="(some books: hybrid)" w={700} fill={SEC} o={A.p('hybrid1', 0.3)} p={tp(A, 'hybrid1', '(some books: hybrid)')} />
      <Chip x={X - 12} y={Y1[2]} text="fast" o={A.p('fast1', 0.3)} pop={pz(A, 'fast1', 0.6)} />
      <Chip x={X - 12 + 84} y={Y1[2]} text="loop-free" ok o={A.p('loopfree1', 0.3)} pop={pz(A, 'loopfree1', 0.6)} />
    </g>
    : null
  // report chips on the map (b1)
  const rp = A.p('reports1', 1.0, 0, lin)
  const lsas = A.b === 1 ? [{ from: 'North', to: 'HQ', p: rp, text: 'report' }, { from: 'South', to: 'HQ', p: A.p('reports1', 1.0, 0.25, lin), text: 'report' }] : []
  // ---- b2: the what-if frame, hellos, the table swap, changes
  const frameP = A.p('instead2', 0.8, 0, lin)
  const hello = A.p('hellos2', 0.4) * (1 - A.p('full2', 0.4))
  const hellos = hello > 0.001 ? { 'HQ-North': hello, 'HQ-South': hello, 'North-South': hello } : null
  const b2O = A.p('ten2', 0.3) * (1 - A.p('metric3', 0.4))
  const Y2 = P ? [430, 486, 530] : [130, 200, 250]
  const gHN = G.link('HQ', 'North')
  const swap = A.p('full2', 0.8, 0, easeInOut)
  const swapO = A.b === 2 && swap > 0.001 ? 1 - A.p('changes2', 0.4) : 0
  const sw1 = [mix(gHN.a[0], gHN.b[0], swap), mix(gHN.a[1], gHN.b[1], swap)]
  const sw2 = [mix(gHN.b[0], gHN.a[0], swap), mix(gHN.b[1], gHN.a[1], swap)]
  const onceO = A.p('once2', 0.3) * (1 - A.p('changes2', 0.4))
  const chP = A.p('changes2', 1.0, 0, lin)
  const lsas2 = A.b === 2 && chP > 0.001 ? [{ from: 'South', to: 'HQ', p: chP, text: 'change' }] : []
  const timerO = A.p('timer2', 0.3)
  const b2 = b2O > 0.001
    ? <g opacity={b2O}>
      <Chip x={X - 12} y={Y2[0]} text="hellos to 224.0.0.10" p={tp(A, 'ten2', 'hellos to 224.0.0.10')} />
      <g opacity={timerO}>
        <StoryGlyph kind="stopwatch" x={X + 14} y={Y2[1]} s={P ? 0.9 : 1} o={0.5} />
        <TableChip x={X + 64} y={Y2[1]} o={0.5} />
        <TableChip x={X + 74} y={Y2[1] - 8} o={0.5} />
        <XBadge x={X + 110} y={Y2[1] - 14} s={0.6} tone="neutral" o={A.p('timer2', 0.3, 0.2)} />
        <Line x={X - 6} y={Y2[2] + 7} text={P ? 'older: whole table, on a timer' : 'older protocols: the whole table, on a timer'} w={700} fill={SEC} p={tp(A, 'timer2', 'older protocols: the whole table, on a timer', 0.2, 40)} />
      </g>
    </g>
    : null
  // ---- b3–b4: the metric card
  const mcO = A.p('metric3', 0.4) * (1 - A.p('ninety5', 0.5))
  const mc = P ? { x0: 24, y0: 404, x1: 516, y1: 640, ty: [432, 466, 498, 530, 566, 604] } : { x0: 480, y0: 178, x1: 920, y1: 392, ty: [208, 244, 276, 308, 344, 376] }
  const MX = mc.x0 + 16
  const timesX = A.p('calculate4', 0.3)
  const bdGlow = pz(A, 'bandwidth4', 1.2)
  const lowerO = A.p('lower4', 0.3)
  const card = mcO > 0.001
    ? <g opacity={mcO}>
      <Card x0={mc.x0} y0={mc.y0} x1={mc.x1} y1={mc.y1} />
      <Line x={MX} y={mc.ty[0]} text="EIGRP metric" s={20} w={900} />
      <Line x={MX} y={mc.ty[1]} text="slowest bandwidth" o={A.p('slowest3', 0.3)} p={tp(A, 'slowest3', 'slowest bandwidth')} glow={bdGlow} />
      <Line x={MX} y={mc.ty[2]} text="+ total delay" o={A.p('delay3', 0.3)} p={tp(A, 'delay3', '+ total delay', 0.8)} glow={bdGlow} />
      <Chip x={MX - 4} y={mc.ty[3] - 6} text="faster + shorter → smaller" o={A.p('smaller3', 0.3) * (1 - lowerO)} p={tp(A, 'smaller3', 'faster + shorter → smaller')} />
      <Chip x={MX - 4} y={mc.ty[3] - 6} text="lower = better" o={lowerO} pop={pz(A, 'lower4', 0.7)} />
      <g opacity={A.p('fiftysix3', 0.3)}>
        <Line x={MX} y={mc.ty[4]} text="× 256" dim={timesX} />
        <XBadge x={MX + 78} y={mc.ty[4] - 7} s={0.6} tone="neutral" o={timesX} />
        <Lt x={MX + 100} y={mc.ty[4]} s={19} w={700} anchor="start" fill={SEC} o={timesX}>not on the exam</Lt>
      </g>
      <Line x={MX} y={mc.ty[5]} text="e.g. 130,816" mono o={A.p('big3', 0.3) * (1 - 0.6 * timesX)} p={tp(A, 'big3', 'e.g. 130,816')} />
    </g>
    : null
  // the traced path + slowest link ring + delay ticks (b3)
  const trP = A.p('slowest3', 0.9, 0, lin)
  const trO = 1 - A.p('ninety5', 0.4)
  const traces = trP > 0.001 ? [{ via: ['HQ', 'North', 'lan:North'], p: trP, tone: 'ok', o: trO * (1 - 0.5 * A.p('bandwidth4', 0.3)) }] : []
  const ringO = A.p('slowest3', 0.3, 0.6) * (1 - A.p('ninety5', 0.4))
  const ticksP = A.p('delay3', 1.0, 0, lin)
  const decor = []
  if (ringO > 0.001) {
    const m = gHN.mid
    decor.push(<g key="slow" opacity={ringO}><ellipse cx={m[0]} cy={m[1]} rx={P ? 30 : 34} ry={P ? 30 : 34} fill="none" stroke={PRI} strokeWidth="2.4" /><Lt x={m[0] + gHN.out[0] * 56} y={m[1] + gHN.out[1] * 56 + 7} s={19} w={700} anchor="end">slowest</Lt></g>)
  }
  if (ticksP > 0.001 && trO > 0.001) {
    const path = [G.at.HQ, G.at.North]
    for (let i = 0; i < 4; i++) {
      const k = clamp(ticksP * 4 - i)
      if (k <= 0.001) continue
      const q = pointAlong(path, 0.2 + i * 0.2)
      decor.push(<g key={`tk${i}`} opacity={k * trO}><circle cx={q[0] - gHN.out[0] * 18} cy={q[1] - gHN.out[1] * 18} r="6" fill={PRI} /></g>)
    }
  }
  // ---- b5: the AdLadder and the external route chip
  const ladO = A.p('ninety5', 0.4)
  const lad = P ? { x0: 50, x1: 490, y: 560, arrowAt: [50, 632] } : { x0: 520, x1: 900, y: 410, arrowAt: [520, 500] }
  const chips = [
    { ad: 90, text: 'EIGRP 90', lane: 0, o: A.p('ninety5', 0.3, 0.2), hi: pz(A, 'trusts5', 0.9) },
    { ad: 110, text: 'OSPF 110', lane: 1, o: A.p('ten5', 0.3) },
    { ad: 170, text: 'EIGRP ext 170', lane: 2, o: A.p('seventy5', 0.3) },
  ]
  const slide = A.p('copied5', 0.9, 0, easeInOut)
  const cIn = P ? [[560, 230], [270, 226]] : [[520, 250], [240, 250]]
  const rcX = mix(cIn[0][0], cIn[1][0], slide), rcY = mix(cIn[0][1], cIn[1][1], slide)
  const rcTxt = on('static5') ? 'S → EIGRP' : 'route'
  const extO = A.p('external5', 0.3)
  const ladder = ladO > 0.001
    ? <g>
      <AdLadder P={P} layout="h" x0={lad.x0} x1={lad.x1} y={lad.y} ticks={[0, 255]} chips={chips} arrowO={A.p('trusts5', 0.3)} arrowP={tp(A, 'trusts5', '← lower = more trusted', 0, 40)} arrowAt={lad.arrowAt} o={ladO} />
      {slide > 0.001 && <Chip x={rcX} y={rcY} anchor="middle" text={rcTxt} pop={pz(A, 'static5', 0.6)} />}
      <Chip x={P ? 270 : 240} y={P ? 264 : 290} anchor="middle" text="external" o={extO} pop={pz(A, 'external5', 0.6)} />
    </g>
    : null
  return (
    <g>
      <WhatIfFrame P={P} p={frameP} o={frameP > 0.001 ? 1 : 0} />
      <ClinicRouters P={P} t={t} reduced={R} layout={P ? 'top' : 'left'} lans={LAN_LEFT} traces={traces} lsas={[...lsas, ...lsas2]} hellos={hellos} />
      {decor}
      {swapO > 0.001 && <g opacity={swapO}><TableChip x={sw1[0] - 14} y={sw1[1]} /><TableChip x={sw2[0] + 14} y={sw2[1]} /></g>}
      {onceO > 0.001 && <Chip x={gHN.mid[0] + gHN.out[0] * 50} y={gHN.mid[1] + gHN.out[1] * 50} anchor="middle" text="×1" o={onceO} />}
      {topTitle}{b0}{b1}{b2}{card}{ladder}
    </g>
  )
}

// ====================================================================================================================
// TopoTable + CheckCard (dual)
// ====================================================================================================================
// desktop: the table x 480–920, y 84–318 (title, header, three rows with a tag line under each); phone y 350–560, no title
const TOPO = {
  d: { box: [480, 84, 920, 320], titleY: 112, headY: 146, cols: [496, 616, 750], rows: [180, 234, 288], tagDy: 22, tagX: 496 },
  p: { box: [24, 350, 516, 560], titleY: 374, headY: 400, cols: [40, 190, 340], rows: [428, 478, 528], tagDy: 22, tagX: 60 },
}
function TopoTable({ P, o = 1, titleO = 1, titleGlow = 0, headGlow = 0, rows = [], dual }) {
  if (o <= 0.001) return null
  const T = TOPO[P ? 'p' : 'd']
  const [x0, y0, x1, y1] = T.box
  const head = P ? ['path', 'HQ total', 'neighbor reports'] : ['path', 'HQ\'s total', 'neighbor reports']
  return (
    <g opacity={o} data-obj="topology table">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Line x={T.cols[0]} y={T.titleY} text={P ? 'HQ\'s topology table' : 'HQ\'s topology table · North\'s LANs'} o={titleO} glow={titleGlow} />
      {dual && dual.o > 0.001 && <Chip x={834} y={T.titleY - 7} text="DUAL" o={dual.o} pop={dual.pop} />}
      {head.map((h, i) => <g key={h}>
        {i === 2 && headGlow > 0.001 && <rect x={T.cols[2] - 6} y={T.headY - 20} width={162} height={28} rx="8" fill={PRI} opacity={0.22 * headGlow} />}
        <Txt x={T.cols[i]} y={T.headY} s={19} w={700} anchor="start" fill={SEC}>{h}</Txt>
      </g>)}
      <line x1={x0 + 12} y1={T.headY + 10} x2={x1 - 12} y2={T.headY + 10} stroke={SEC} strokeWidth="1.5" />
      {rows.map((r, i) => {
        if (!(r.o > 0.001)) return null
        const y = T.rows[i]
        const cells = [r.path, r.total, r.reports]
        return (
          <g key={i} opacity={r.o * (1 - 0.6 * clamp(r.dim || 0))}>
            {(r.glow || 0) > 0.001 && <rect x={x0 + 8} y={y - 22} width={x1 - x0 - 16} height={30} rx="8" fill={PRI} opacity={0.18 * clamp(r.glow)} />}
            {cells.map((c, k) => {
              if (!c || !(c.o > 0.001)) return null
              const mono = k > 0
              const W = mono ? mw(c.t) : bw(c.t, 19, 800)
              return (
                <g key={k} opacity={c.o * (1 - 0.6 * clamp(c.dim || 0))}>
                  {(c.glow || 0) > 0.001 && <rect x={T.cols[k] - 5} y={y - 20} width={W + 10} height={27} rx="7" fill={PRI} opacity={0.24 * clamp(c.glow)} />}
                  <text x={T.cols[k]} y={y} fontSize="19" fontWeight={mono ? 700 : 800} fontFamily={mono ? MONO : undefined} fill={PRI}>{typ(c.t, c.p ?? 1)}</text>
                  {(c.ring || 0) > 0.001 && <SpanRing x0={T.cols[k]} x1={T.cols[k] + W} y={y} warn={c.warn} o={clamp(c.ring)} pop={c.pop || 0} />}
                </g>
              )
            })}
            {r.tag && r.tag.o > 0.001 && (
              <g opacity={r.tag.o}>
                <Line x={T.tagX} y={y + T.tagDy} text={r.tag.t} w={700} warn={r.tag.warn} fill={r.tag.warn ? WARN : r.tag.neutral ? SEC : PRI} p={r.tag.p ?? 1} ok={r.tag.ok || 0} glow={r.tag.glow || 0} />
              </g>
            )}
            {r.extra}
          </g>
        )
      })}
    </g>
  )
}
const checkBox = P => (P ? [24, 566, 516, 646] : [480, 326, 920, 448])

// ====================================================================================================================
// 17 · dual — eigrp-dual (match cut from eigrp)
// ====================================================================================================================
function EigrpDual({ A, P }) {
  const R = A.reduced, t = A.t
  const G = routerGeo(P, P ? 'top' : 'left')
  const on = (k, d = 0) => A.p(k, 0.1, d) > 0.5
  const T = TOPO[P ? 'p' : 'd']
  // ---- links
  const fiberDown = on('cut7') && !on('back8')
  const fiberFlicker = A.b === 9 && Number.isFinite(A.since('fails9')) && A.since('fails9') >= 0 && A.since('fails9') < 1.6 && Math.floor(A.since('fails9') / 0.4) % 2 === 0
  const twinP = A.p('twin0', 0.8, 0, lin)
  const lbAt = P ? { fiber: [196, 200, 'start'], twin: [150, 200, 'end'] } : { fiber: [175, 280, 'start'], twin: [175, 156, 'end'] }
  const flowF = on('successor1') && !fiberDown && !on('unequalcost10') ? 1 : (on('both11') ? 1 : 0)
  const flowT = (fiberDown ? 1 : 0) + (on('both11') ? 1 : 0)
  const links = {
    'HQ-North': {
      state: fiberDown ? 'down' : fiberFlicker ? 'whatif' : 'up', flow: flowF,
      label: { text: '1 Gbps fiber', o: A.p('fiber0', 0.3) * (A.b === 4 ? 1 - A.p('cost4', 0.3) : 1), at: lbAt.fiber },
      twin: { o: twinP > 0.001 ? 1 : 0, p: twinP, flow: Math.min(1, flowT), hi: pz(A, 'north0b', 1.0), label: { text: '100 Mbps', at: lbAt.twin, pAt: lbAt.twin, o: A.p('backup0', 0.3) } },
      // b0 «Fast Ethernet»: the backup link's second label line (phone above the "100 Mbps" line, where the twin clears it)
    },
  }
  // ---- traces / packets / queries
  const traces = []
  const sp = A.p('south8', 1.0, 0, lin)
  if (sp > 0.001 && !on('unequalcost10')) traces.push({ via: ['HQ', 'South', 'North'], p: sp, tone: 'neutral', o: 1 - A.p('stored9', 0.5) * 0.5 })
  const lsas = []
  const askP = A.p('ask9', 0.6, 0, lin)
  if (A.b === 9 && askP > 0.001) lsas.push({ from: 'HQ', to: 'North', p: askP, text: '?' }, { from: 'HQ', to: 'South', p: askP, text: '?' })
  const gearO = win(A, 'recalculate9', 'longer9', 0.3, 0.4, 0, 0.6)
  // b11 packet streams: the fiber carries two for every one on the 100 Mbps link
  const gl = G.link('HQ', 'North')
  const tw = q => [q[0] + gl.out[0] * 16, q[1] + gl.out[1] * 16]
  const streams = []
  if (A.b === 11 && on('both11') && !R) {
    const fast = on('faster11')
    const tt = A.since('both11')
    const nF = fast ? 4 : 2
    for (let i = 0; i < nF; i++) { const q = ((tt * 0.55 + i / nF) % 1 + 1) % 1; const pt = pointAlong([gl.a, gl.b], q); streams.push(<g key={`f${i}`}><rect x={pt[0] - 9} y={pt[1] - 7} width="18" height="14" rx="3" fill="var(--accent-blue)" /></g>) }
    for (let i = 0; i < 2; i++) { const q = ((tt * 0.55 + i / 2 + 0.25) % 1 + 1) % 1; const pt = pointAlong([tw(gl.a), tw(gl.b)], q); streams.push(<g key={`t${i}`}><rect x={pt[0] - 9} y={pt[1] - 7} width="18" height="14" rx="3" fill="var(--accent-blue)" /></g>) }
  }
  // ---- the topology table
  const tabO = A.p('topology0', 0.4) * (P ? 1 - A.p('unequalcost10', 0.4) : 1)
  const r2Feas = on('feasible6')
  const rows = [
    {
      o: A.p('topology0', 0.3), glow: pz(A, 'stored6', 0), dim: fiberDown ? A.p('cut7', 0.4) : A.b === 8 ? 1 - A.p('back8', 0.4) : 0,
      path: { t: 'fiber', o: A.p('fiber1', 0.3), p: tp(A, 'fiber1', 'fiber') },
      total: { t: '130,816', o: A.p('sixteen1', 0.2), p: tp(A, 'sixteen1', '130,816'), glow: pz(A, 'best3', 1.0) + pz(A, 'best5', 0.9) + pz(A, 'sixteen5', 0.8) + pz(A, 'compared6', 1.0) },
      reports: { t: '128,256', o: A.p('reports5', 0.3, 0.4), p: tp(A, 'reports5', '128,256', 0.4), glow: pz(A, 'either5', 0.9) },
      tag: fiberDown
        ? { t: 'down', o: A.p('cut7', 0.3, 0.2), p: tp(A, 'cut7', 'down', 0.2), neutral: true }
        : { t: 'successor', o: A.p('successor1', 0.3) * (A.b === 8 ? A.p('back8', 0.3) : 1), ok: A.p('successor1', 0.3, 0.4) },
    },
    {
      o: A.p('topology0', 0.3), glow: pz(A, 'backup2', 0.9) + pz(A, 'stored6', 1.0),
      path: { t: '100 Mbps', o: A.p('backup1', 0.3), p: tp(A, 'backup1', '100 Mbps') },
      total: { t: '156,160', o: A.p('sixty1', 0.2), p: tp(A, 'sixty1', '156,160'), dim: A.p('ignored6', 0.4), ring: A.p('total6', 0.3) * (1 - A.p('unequalcost10', 0.3)), warn: true, pop: pz(A, 'matter6', 0.8) },
      reports: { t: '128,256', o: A.p('reports5', 0.3), p: tp(A, 'reports5', '128,256'), glow: pz(A, 'fiftysix5', 0.9) + pz(A, 'compared6', 1.0) + pz(A, 'either5', 0.9) },
      tag: fiberDown && on('once7')
        ? { t: 'successor', o: 1, p: tp(A, 'once7', 'successor'), ok: A.p('once7', 0.3, 0.4), glow: pz(A, 'once7', 1.0) }
        : r2Feas
          ? { t: 'feasible successor', o: 1, p: tp(A, 'feasible6', 'feasible successor'), glow: pz(A, 'feasible6', 1.0) }
          : { t: on('prove3') ? 'spare? · loop-free?' : 'spare?', o: A.p('spare2', 0.3), warn: true, glow: pz(A, 'ready3', 0.8) + pz(A, 'prove3', 0.9), p: on('prove3') ? mix(6 / 19, 1, tp(A, 'prove3', ' · loop-free?')) : 1 },
    },
    {
      o: A.p('south8', 0.3, 0.5),
      path: { t: 'via South', o: 1, p: tp(A, 'south8', 'via South', 0.5) },
      total: { t: '—', o: A.p('south8', 0.3, 0.8) },
      reports: { t: '130,816', o: A.p('reports8', 0.2), p: tp(A, 'reports8', '130,816') },
      tag: { t: 'not a feasible successor', o: A.p('feasible9', 0.3), p: tp(A, 'feasible9', 'not a feasible successor'), neutral: true },
    },
  ]
  // ---- the check card / failover row / load-balancing card (one slot)
  const [cx0, cy0, cx1, cy1] = checkBox(P)
  const CX = cx0 + 16
  const cOn = A.p('check3', 0.4) * (1 - A.p('cut7', 0.3)) + A.p('fails8', 0.4) * (1 - A.p('unequalcost10', 0.4))
  const failO = A.p('cut7', 0.3, 0.2) * (1 - A.p('fails8', 0.4))
  const lbO = A.p('unequalcost10', 0.4, 0.2)
  const cY = P ? { rule: 588, rule2: 612, q: 600, q2: 632, bars: [586, 618] } : { rule: 352, rule2: 376, q: 404, q2: 430, bars: [400, 430] }
  const ruleDim = A.b === 4 ? A.p('why4', 0.3) * (1 - A.p('total4', 0.3)) : 0
  const repGlow = pz(A, 'reported3', 1.2)
  const barsO = A.p('closer4', 0.3) * (1 - A.p('question5', 0.3))
  const barW = P ? [170, 400] : [180, 380]
  const qLine = A.b >= 8 ? '130,816 < 130,816' : '128,256 < 130,816'
  const qO = A.b >= 8 ? A.p('equal8', 0.3) : A.p('pass5', 0.3) * (1 - A.p('fails8', 0.2))
  const okO = A.b >= 8 ? 0 : A.p('yes6', 0.3)
  const ltGlow = pz(A, 'less3', 0.8) + pz(A, 'less6', 0.9)
  const ltX = CX + bw('130,816 ') + 3
  const check = cOn > 0.001 || failO > 0.001 || lbO > 0.001
    ? <g>
      <Card x0={cx0} y0={cy0} x1={cx1} y1={cy1} o={Math.max(cOn, failO)} />
      <g opacity={cOn}>
        <g opacity={(P ? 1 - barsO : 1) * (1 - 0.6 * ruleDim) * (A.b >= 5 && P ? 0 : 1)}>
          {repGlow > 0.001 && <rect x={CX + bw('neighbor\'s ') - 5} y={cY.rule - 20} width={bw('reported distance') + 10} height={27} rx="7" fill={PRI} opacity={0.24 * clamp(repGlow)} />}
          <Line x={CX} y={cY.rule} text="neighbor's reported distance" p={tp(A, 'check3', 'neighbor\'s reported distance')} />
          <Line x={CX} y={cY.rule2} text="< HQ's best total" o={A.p('less3', 0.2)} p={tp(A, 'less3', '< HQ\'s best total')} glow={pz(A, 'less3', 0.8, 0.4)} />
          {A.b === 3 && <Line x={CX} y={cY.q} text="AD ≠ reported distance" w={700} fill={SEC} o={P ? 0 : A.p('admin3', 0.3)} p={tp(A, 'admin3', 'AD ≠ reported distance')} />}
        </g>
        {barsO > 0.001 && <g opacity={barsO}>
          {[['North → LANs', barW[0], 0], ['HQ → LANs', barW[1], pz(A, 'total4', 1.2)]].map(([lab, w, g], i) => <g key={i}>
            {g > 0.001 && <rect x={CX - 4} y={cY.bars[i] - 22} width={w + 8} height={34} rx="8" fill={PRI} opacity={0.22 * g} />}
            <rect x={CX} y={cY.bars[i] - 18} width={w * A.p('closer4', 0.6, i * 0.2)} height={26} rx="6" fill={tint('var(--text-primary)', 16)} stroke={SEC} strokeWidth="1.6" />
            <Txt x={CX + 10} y={cY.bars[i] + 2} s={19} w={800} anchor="start">{lab}</Txt>
          </g>)}
        </g>}
        {qO > 0.001 && <g opacity={qO}>
          {ltGlow > 0.001 && <rect x={ltX - 4} y={cY.q - 20} width={22} height={28} rx="6" fill={PRI} opacity={0.24 * clamp(ltGlow)} />}
          <Line x={CX} y={cY.q} text={qLine} glow={pz(A, 'compared6', 1.0)} />
          {okO < 0.999 && <Txt x={CX + bw(qLine) + 12} y={cY.q} s={19} w={900} anchor="start" fill={WARN} o={1 - okO}>?</Txt>}
          {okO > 0.001 && <OkDot x={CX + bw(qLine) + 18} y={cY.q - 7} o={okO} />}
          {A.b >= 8 && <Chip x={CX + bw(qLine) + 36} y={cY.q - 7} text="= equal" warn o={A.p('equal8', 0.3, 0.3)} />}
          {A.b >= 8 && <XBadge x={ltX + 7} y={cY.q + 16} s={0.5} tone="neutral" o={A.p('less8', 0.3) * (1 - A.p('loops9', 0.3))} />}
          {A.b < 8 && <Line x={CX} y={P ? cY.q2 - 0 : cY.q2} text={P ? '156,160: not part of it' : '156,160: not part of the check'} w={700} warn o={A.p('total6', 0.3)} p={tp(A, 'total6', '156,160: not part of the check')} />}
        </g>}
      </g>
      <g opacity={failO}>
        <g opacity={P ? 1 - A.p('ospf7', 0.2) : 1}>
        {[['hellos', 'hellos7'], ['ask', 'asking7'], ['gear', 'recalculating7']].map(([k, key], i) => {
          const x = CX + 24 + i * 62, y = P ? 594 : 362
          const o = A.p(key, 0.3)
          return <g key={k} opacity={o}>
            {k === 'hellos' && <g><circle cx={x - 8} cy={y} r="6" fill={PRI} /><circle cx={x + 8} cy={y} r="6" fill={PRI} /></g>}
            {k === 'ask' && <g><circle cx={x} cy={y} r="15" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" /><Txt x={x} y={y + 7} s={19} w={900}>?</Txt></g>}
            {k === 'gear' && <StoryGlyph kind="gear" x={x} y={y} s={0.8} />}
            <XBadge x={x + 16} y={y - 14} s={0.5} tone="neutral" o={A.p(key, 0.3, 0.2)} />
          </g>
        })}
        <g opacity={A.p('fast7', 0.3)}><StoryGlyph kind="stopwatch" x={CX + 222} y={P ? 594 : 362} s={0.9} /><Txt x={CX + 246} y={(P ? 594 : 362) + 7} s={19} w={800} anchor="start">instant</Txt></g>
        </g>
        {/* phone: the words slide up into the icon row as it fades on «OSPF», and the OSPF line takes their place */}
        <Line x={CX} y={P ? mix(632, 600, A.p('ospf7', 0.4, 0.15)) : 396} text="no hellos · no asking · no recalc" w={700} fill={SEC} o={A.p('recalculating7', 0.3, 0.3)} />
        <Line x={CX} y={P ? 632 : 428} text={on('rerun7') ? 'OSPF: rerun SPF' : 'OSPF'} o={A.p('ospf7', 0.3, P ? 0.45 : 0)} w={700} fill={SEC} p={on('rerun7') ? mix(4 / 15, 1, tp(A, 'rerun7', ': rerun SPF')) : 1} />
      </g>
      {A.b === 9 && <Chip x={CX - 4} y={cY.q2 - (P ? 9 : 7)} text={on('bet9') ? 'can\'t prove ≠ loops' : 'can\'t prove'} o={A.p('loops9', 0.3)} p={on('bet9') ? mix(11 / 19, 1, tp(A, 'bet9', ' ≠ loops')) : tp(A, 'loops9', 'can\'t prove')} />}
      {/* b9: the slow path */}
      {A.b === 9 && !P && <g opacity={A.p('longer9', 0.3)}><StoryGlyph kind="stopwatch" x={CX + 300} y={cY.q2 - 7} s={0.9} /><Txt x={CX + 324} y={cY.q2} s={19} w={800} anchor="start">slower</Txt></g>}
      {A.b === 9 && P && <g opacity={A.p('longer9', 0.3)}><StoryGlyph kind="stopwatch" x={CX + 300} y={cY.q2 - 7} s={0.9} /><Txt x={CX + 324} y={cY.q2} s={19} w={800} anchor="start">slower</Txt></g>}
    </g>
    : null
  // ---- the load-balancing card (b10–b11): desktop x 480–920, y 330–516; phone y 350–640
  const LB = P ? { x0: 24, y0: 350, x1: 516, y1: 640, bars: [392, 430], chips: [490, 530], sums: [576, 610] } : { x0: 480, y0: 330, x1: 920, y1: 516, bars: [370, 402], chips: [446, 446], sums: [476, 506] }
  const LX = LB.x0 + 16
  const eqO = A.p('equal10', 0.3) * (1 - A.p('unequal10', 0.3))
  const eqPulse = pz(A, 'also10', 1.0)
  const uneqO = A.p('unequal10', 0.3)
  const varTxt = on('variance11') ? 'variance 2' : 'variance'
  const sumTxt = on('sixteen11') ? `2 × 130,816${on('thirtytwo11') ? ' = 261,632' : ''}` : '2 × the best'
  const lbCard = lbO > 0.001
    ? <g opacity={lbO}>
      <Card x0={LB.x0} y0={LB.y0} x1={LB.x1} y1={LB.y1} />
      <Line x={LX} y={LB.y0 + 28} text="load balancing" s={20} w={900} />
      <g opacity={eqO}>
        {eqPulse > 0.001 && <rect x={LX - 6} y={LB.bars[0] - 8} width={212 + 30 * eqPulse} height={LB.bars[1] - LB.bars[0] + 34} rx="9" fill={PRI} opacity={0.16 * eqPulse} />}
        {[0, 1].map(i => <rect key={i} x={LX} y={LB.bars[i] - 2} width={200} height={22} rx="5" fill={tint('var(--text-primary)', 16)} stroke={SEC} strokeWidth="1.6" />)}
        <Txt x={LX + 222} y={(LB.bars[0] + LB.bars[1]) / 2 + 16} s={24} w={900} anchor="start">=</Txt>
      </g>
      <g opacity={uneqO}>
        <rect x={LX} y={LB.bars[0] - 2} width={240} height={22} rx="5" fill={tint('var(--text-primary)', 16)} stroke={SEC} strokeWidth="1.6" />
        <rect x={LX} y={LB.bars[1] - 2} width={120} height={22} rx="5" fill={tint('var(--text-primary)', 16)} stroke={SEC} strokeWidth="1.6" />
        <Txt x={LX + 252} y={LB.bars[0] + 15} s={19} w={700} anchor="start" fill={SEC}>fiber</Txt>
        <Txt x={LX + 132} y={LB.bars[1] + 15} s={19} w={700} anchor="start" fill={SEC}>100 Mbps</Txt>
      </g>
      <Chip x={P ? LX + 180 : 790} y={P ? LB.chips[0] : LB.y0 + 22} text={on('six10') ? 'ECMP · 1.6' : 'ECMP'} p={on('six10') ? mix(4 / 10, 1, tp(A, 'six10', ' · 1.6')) : 1} o={A.p('ecmp10', 0.3) * (1 - A.p('variance11', 0.3))} />
      <Chip x={LX - 4} y={LB.chips[0]} text={varTxt} o={A.p('variance10', 0.3)} pop={pz(A, 'variance11', 0.6)} />
      <Line x={P ? LX : LX + 150} y={P ? LB.chips[1] + 7 : LB.chips[0] + 7} text="loop-free paths · used too" w={700} o={A.p('used11', 0.3)} fill={SEC} p={tp(A, 'used11', 'loop-free paths · used too')} />
      <Line x={LX} y={LB.sums[0]} text={sumTxt} o={A.p('times11', 0.3)} p={on('sixteen11') ? (on('thirtytwo11') ? mix(11 / 21, 1, tp(A, 'thirtytwo11', ' = 261,632')) : tp(A, 'sixteen11', '2 × 130,816')) : tp(A, 'times11', '2 × the best')} />
      <Line x={LX} y={LB.sums[1]} text="156,160 < 261,632" o={A.p('under11', 0.3)} p={tp(A, 'under11', '156,160 < 261,632')} ok={A.p('under11', 0.3, 0.6)} />
    </g>
    : null
  // ---- the route card: desktop bottom lane, phone the top lane (2.5-s chips borrow it)
  const rtO = A.p('table2', 0.3)
  const metric = fiberDown ? 156160 : 130816
  const rtRow = { code: 'D', prefix: '10.1.0.0/22', ad: 90, metric, ring: [], warn: fiberDown ? ['metric'] : [] }
  if (on('ninety2') && A.b === 2) rtRow.ring.push('ad')
  if (on('metric2') && A.b === 2) rtRow.ring.push('metric')
  // b3 «administrative»: the 90 in the brackets is AD, not the reported distance
  const adS = A.since('admin3')
  if (A.b === 3 && Number.isFinite(adS) && adS >= 0 && adS < 1.5) rtRow.ring.push('ad')
  const rcp = P ? { P, form: 'line', x: 24, y: 28, w: 492, h: 36, tx: 40, rowsY: 53 } : { P, form: 'line', x: 40, y: 466, w: 410, h: 50, tx: 58, rowsY: 498 }
  const rtTyped = A.b === 2 ? tp(A, 'table2', 'D 10.1.0.0/22 [90/130816]') : on('once7') && A.b === 7 ? 1 : 1
  const passing = (key, d = 2.5) => { const sN = A.since(key); return Number.isFinite(sN) && sN >= 0 && sN < d + 0.4 ? clamp(sN / 0.3) * (1 - clamp((sN - d) / 0.4)) : 0 }
  const trickO = P ? win(A, 'trick0', 'table2', 0.3, 0.3) : win(A, 'trick0', 'question5', 0.3, 0.3)
  const turnO = P ? passing('question5') : win(A, 'question5', 'yes6', 0.3, 0.3)
  const failsO = P ? passing('fails8') : win(A, 'fails8', 'unequalcost10', 0.3, 0.3)
  const adChipO = P ? passing('admin3') : 0
  // b1 «summary»: North's four LANs are one /22 (desktop a dashed pill above North's LAN chip; phone the top lane)
  const sumTagO = win(A, 'summary1', 'successor1', 0.3, 0.3)
  const laneBusy = P ? Math.max(turnO, failsO, adChipO) : 0
  const topX = P ? 270 : 40, an = P ? 'middle' : 'start'
  // ---- b4 map: the dashed "back through HQ" arrow, the ✕, the two-line tag
  const backP = A.p('back4', 0.8, 0, lin)
  const backO = A.b === 4 ? 1 : 0
  const nl = P ? [G.at.North[0] + 10, G.at.North[1] - 40] : [G.at.North[0] + 40, G.at.North[1] - 20]
  const backPts = [G.at.North, G.at.HQ, nl]
  const tagO = A.b === 4 ? A.p('cost4', 0.3) : 0
  const tagC = P ? [270, 206] : [240, 262]
  const decor = []
  if (backO && backP > 0.001) {
    const pts = []
    const N = 24
    for (let i = 0; i <= N * backP; i++) pts.push(pointAlong(backPts, i / N))
    decor.push(<path key="back" d={pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={SEC} strokeWidth="2.6" strokeDasharray="7 6" />)
    decor.push(<XBadge key="bx" x={G.at.HQ[0] + (P ? -34 : 34)} y={G.at.HQ[1] + 24} s={0.6} tone="neutral" o={A.p('hq4b', 0.3)} />)
  }
  if (tagO > 0.001) decor.push(<g key="tag" opacity={tagO}><rect x={tagC[0] - 84} y={tagC[1] - 22} width="168" height="58" rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" /><Txt x={tagC[0]} y={tagC[1]} s={19} w={800}>costs more than</Txt><Txt x={tagC[0]} y={tagC[1] + 24} s={19} w={800}>{'HQ\'s total'}</Txt></g>)
  // North's LANs pulse (desktop: the LAN chip; phone: North's name)
  const nPulse = pz(A, 'lans1', 1.0) + pz(A, 'lans3', 1.0) + pz(A, 'summary1', 1.0)
  // b0: the check-in line, "go slowly", "compare, never calculate", the backup's second label line
  const TRICK = 'EIGRP\'s trick', TRICK2 = 'EIGRP\'s trick · go slowly'
  const trickTxt = on('slowly0') ? TRICK2 : TRICK
  const trickP = on('slowly0') ? mix(TRICK.length / TRICK2.length, 1, tp(A, 'slowly0', ' · go slowly')) : 1
  const compareO = win(A, 'compare0', 'fiber0', 0.3, 0.4)
  const feO = A.p('fastethernet0', 0.3)
  const feAt = P ? [150, 178] : [175, 178]
  const lans = P ? {} : LAN_LEFT
  return (
    <g>
      <WhatIfFrame P={P} labelAt={P ? [270, 338, 'middle'] : undefined} />
      {!P && <LanHalo G={G} id="North" text={LAN_LEFT.North.text} k={nPulse} />}
      {P && nPulse > 0.001 && <rect x={G.nameAt.North[0] - 40} y={G.nameAt.North[1] - 22} width="80" height="30" rx="10" fill={PRI} opacity={0.22 * nPulse} />}
      <ClinicRouters P={P} t={t} reduced={R} layout={P ? 'top' : 'left'} lans={lans} links={links} traces={traces} lsas={lsas} routers={{ HQ: { gear: gearO } }} />
      {streams}
      {decor}
      <TopoTable P={P} o={tabO} titleGlow={pz(A, 'lans1', 1.0)} headGlow={pz(A, 'reports3', 1.2) + pz(A, 'reported3', 1.2)} rows={rows} dual={{ o: A.p('dual1', 0.3) * (P ? 0 : 1), pop: pz(A, 'dual1', 0.6) }} />
      {check}
      {lbCard}
      <g opacity={rtO * (1 - laneBusy)}><RouteTable {...rcp} rows={[{ ...rtRow, p: rtTyped }]} /></g>
      <Chip x={topX} y={46} anchor={an} text={trickTxt} p={trickP} o={trickO * (P ? 1 - sumTagO : 1)} />
      {compareO > 0.001 && <Lt x={40} y={P ? 84 : 80} s={19} w={700} anchor="start" fill={SEC} o={compareO}>{typ('compare, never calculate', tp(A, 'compare0', 'compare, never calculate'))}</Lt>}
      {feO > 0.001 && <Lt x={feAt[0]} y={feAt[1]} s={19} w={700} anchor="end" o={feO}>{typ('Fast Ethernet', tp(A, 'fastethernet0', 'Fast Ethernet'))}</Lt>}
      {sumTagO > 0.001 && <Chip x={P ? 270 : 40} y={P ? 46 : 401} anchor={P ? 'middle' : 'start'} text="one /22 summary" dash o={sumTagO} />}
      <Chip x={topX} y={46} anchor={an} text="AD ≠ reported distance" o={adChipO} />
      <Chip x={topX} y={46} anchor={an} text="guess first" o={turnO} />
      <Chip x={topX} y={46} anchor={an} text="a path that fails" o={failsO} />
    </g>
  )
}

// ====================================================================================================================
// AsMap (bgp, bgp-bw): the Brightwater hull with a small clinic triangle, AS clouds (np-1-6 Dev cloud at s 1.0) with the AS
// number inside and the role under it, and a field of faint cloud outlines for "the internet"
// ====================================================================================================================
const AS_GEO = {
  d: {
    hull: [40, 200, 260, 380], hullLabel: [40, 188], tri: [[150, 262], [96, 342], [204, 342]],
    clouds: [[400, 160], [640, 120], [840, 260], [620, 380]], gate: [260, 262],
  },
  p: {
    hull: [24, 92, 250, 230], hullLabel: [30, 82], tri: [[136, 146], [86, 206], [186, 206]],
    clouds: [[130, 330], [400, 330], [130, 520], [400, 520]], gate: [196, 230],
  },
}
const AS_NUM = ['AS 64500', 'AS 64510', 'AS 64511', 'AS 64501']
const AS_ROLE = ['provider', 'cloud company', 'enterprise', null]
const AS_LINKS = [[0, 1], [1, 2], [0, 3], [2, 3], [0, 2], [1, 3]]
function MiniClinic({ pts, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      {glow > 0.001 && <circle cx={(pts[0][0] + pts[1][0] + pts[2][0]) / 3} cy={(pts[0][1] + pts[1][1] + pts[2][1]) / 3} r="62" fill={PRI} opacity={0.16 * clamp(glow)} />}
      <path d={`M ${pts[0][0]} ${pts[0][1]} L ${pts[1][0]} ${pts[1][1]} L ${pts[2][0]} ${pts[2][1]} Z`} fill="none" stroke={SEC} strokeWidth="2.2" />
      {pts.map((q, i) => <Dev key={i} type="router" x={q[0]} y={q[1]} s={0.56} />)}
    </g>
  )
}
// a small cloud outline (for the faint field)
const cloudPath = (x, y, k = 1) => `M ${x - 26 * k} ${y + 10 * k} Q ${x - 34 * k} ${y - 4 * k} ${x - 18 * k} ${y - 8 * k} Q ${x - 12 * k} ${y - 22 * k} ${x + 2 * k} ${y - 16 * k} Q ${x + 14 * k} ${y - 26 * k} ${x + 22 * k} ${y - 10 * k} Q ${x + 36 * k} ${y - 6 * k} ${x + 28 * k} ${y + 10 * k} Z`
function FaintField({ P, o = 1, p = 1, flash = 0 }) {
  if (o <= 0.001) return null
  const pts = []
  const [x0, y0, x1, y1] = P ? [44, 270, 500, 630] : [320, 96, 900, 450]
  const cols = P ? 5 : 7, rows = P ? 6 : 5
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const jx = ((r * 37 + c * 53) % 17) - 8, jy = ((r * 29 + c * 41) % 13) - 6
    pts.push([x0 + (c + 0.5 + (r % 2) * 0.3) * (x1 - x0) / (cols + 0.3) + jx, y0 + (r + 0.5) * (y1 - y0) / rows + jy])
  }
  const n = Math.round(pts.length * clamp(p))
  return (
    <g opacity={o} data-obj="faint clouds">
      {flash > 0.001 && pts.slice(0, n).map((q, i) => (i % 3 === 0 && pts[i + 1] ? <line key={`l${i}`} x1={q[0]} y1={q[1]} x2={pts[i + 1][0]} y2={pts[i + 1][1]} stroke={PRI} strokeWidth="1.6" opacity={0.5 * flash} /> : null))}
      {pts.slice(0, n).map((q, i) => <path key={i} d={cloudPath(q[0], q[1], P ? 0.62 : 0.68)} fill="none" stroke={SEC} strokeWidth="1.6" opacity="0.55" />)}
    </g>
  )
}
function AsCloud({ x, y, o = 1, num, numO = 0, role, roleP = 0, ring = 0, glow = 0, t = 0, reduced, pulseN = 0, warnRing = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="as cloud">
      {glow > 0.001 && <ellipse cx={x} cy={y} rx="74" ry="44" fill={PRI} opacity={0.16 * clamp(glow)} />}
      <Dev type="cloud" x={x} y={y} s={1} t={t} reduced={reduced} />
      {ring > 0.001 && <ellipse cx={x} cy={y} rx={70 + 6 * ring} ry={40 + 4 * ring} fill="none" stroke={warnRing ? WARN : PRI} strokeWidth="2.4" opacity={clamp(ring)} />}
      {numO > 0.001 && <g opacity={numO}>{pulseN > 0.001 && <rect x={x - 48} y={y - 12} width="96" height="28" rx="8" fill={PRI} opacity={0.2 * pulseN} />}<Txt x={x} y={y + 9} s={19} w={800}>{num}</Txt></g>}
      {role && roleP > 0.001 && <Lt x={x} y={y + 50} s={19} w={700}>{typ(role, roleP)}</Lt>}
    </g>
  )
}
// a block chip ("a block") travelling between two points
function BlockChip({ a, b, p, text = 'a block', o = 1, tag, P, dy = 0 }) {
  if (!(p > 0.001) || o <= 0.001) return null
  const w = bw(text) + 20
  const lo = (P ? 24 : 40) + w / 2, hi = (P ? 516 : 920) - w / 2
  const q = [clamp((mix(a[0], b[0], easeInOut(clamp(p))) - lo) / Math.max(1, hi - lo)) * (hi - lo) + lo, mix(a[1], b[1], easeInOut(clamp(p))) + dy]
  return (
    <g opacity={o} data-obj="block chip">
      <rect x={q[0] - w / 2} y={q[1] - 14} width={w} height={28} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      <Txt x={q[0]} y={q[1] + 7} s={19} w={800}>{text}</Txt>
      {tag}
    </g>
  )
}
// a slider glyph (policy you can tune) and a slow dial
const Slider = ({ x, y, o = 1, k = 0.4 }) => (o > 0.001 ? <g opacity={o}><line x1={x} y1={y} x2={x + 60} y2={y} stroke={SEC} strokeWidth="3" strokeLinecap="round" /><circle cx={x + 60 * k} cy={y} r="8" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" /></g> : null)
function Dial({ x, y, a = 0, o = 1 }) {
  if (o <= 0.001) return null
  return <g opacity={o}><circle cx={x} cy={y} r="18" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" /><line x1={x} y1={y} x2={x + 13 * Math.cos(a)} y2={y + 13 * Math.sin(a)} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" /></g>
}

// ====================================================================================================================
// 18 · bgp — bgp-as
// ====================================================================================================================
function BgpAs({ A, P }) {
  const R = A.reduced, t = A.t
  const G = AS_GEO[P ? 'p' : 'd']
  const on = k => A.p(k, 0.1) > 0.5
  const C = G.clouds
  // ---- b0
  const hullGlow = pz(A, 'inside0', 1.2)
  const igpO = A.p('inside0', 0.3)
  const faintP = A.p('internet0', 0.8, 0, lin)
  const faintO = A.p('internet0', 0.2) * (1 - 0.85 * A.p('independent1', 0.5))
  const flash = pz(A, 'between0', 1.2)
  const thouO = win(A, 'thousands0', 'independent1', 0.3, 0.4)
  const titleTxt = `BGP · Border Gateway Protocol${on('only0') ? ' · the only EGP' : ''}`
  const titleP = on('only0') ? mix(29 / 45, 1, tp(A, 'only0', ' · the only EGP')) : tp(A, 'bgp0', 'BGP · Border Gateway Protocol')
  // ---- b1 clouds
  const cO = i => A.p('independent1', 0.4, i * 0.15)
  const roleK = [A.p('provider1', 0.5, 0, lin), A.p('cloud1', 0.5, 0, lin), A.p('enterprise1', 0.5, 0, lin), 0]
  const ringK = pz(A, 'autonomous1', 1.2)
  const numO = i => A.p('as1b', 0.3, i * 0.12)
  const numPulse = pz(A, 'number1', 0.9)
  // ---- b2
  const helloX = A.p('discover2', 0.4)
  const peerO = A.p('names2', 0.3) * (1 - A.p('tcp2', 0.3))
  const peerGlow = pz(A, 'hand2', 1.0)
  const ladO = A.p('tcp2', 0.4, 0.3) * (1 - A.p('session3', 0.4))
  const rowP = k => A.p('tcp2', 0.5, 0.3 + k * 0.55, lin)
  const tagGlow = pz(A, 'seventynine2', 1.0) + pz(A, 'relies2', 1.0)
  const upO = A.p('unlike2', 0.3)
  // ---- b3 announcements
  const ann = k => A.p(k, 0.8, 0, lin)
  const annO = A.b === 3 ? 1 : 0
  // ---- b4 the AS path
  // legs: 64511 (2) → 64510 (1) on «path» … «list»; 64510 → 64500 (0) on «passed» … «out»; 64500 → 64511 on «loops» … «own»
  const leg1 = A.p('path4', 0.6, 0, lin)
  const leg2 = A.p('passed4', 1.2, 0, lin)
  const leg3 = A.p('loops4', 1.4, 0, lin)
  const rej = A.p('rejects4', 0.4)
  const pathTxt = leg3 > 0.001 ? '64500 64510 64511' : leg2 > 0.001 ? '64510 64511' : '64511'
  const pathTyp = leg3 > 0.001 ? mix(5 / 17, 1, clamp(leg3 * 3)) : leg2 > 0.001 ? mix(5 / 11, 1, clamp(leg2 * 3)) : 1
  const routeAt = leg3 > 0.001 ? [C[0], C[2], leg3] : leg2 > 0.001 ? [C[1], C[0], leg2] : [C[2], C[1], leg1]
  const routeO = A.b === 4 && leg1 > 0.001 ? 1 - rej * A.p('rejects4', 0.5, 0.8) : 0
  const ownGlow = A.p('own4', 0.3) * (1 - A.p('rejects4', 0.4, 0.9))
  const plusO = A.b === 4 ? win(A, 'out4', 'vector4', 0.3, 0.4) : 0
  const vecO = A.p('vector4', 0.3) * (1 - A.p('policy5', 0.4))
  // ---- b5 policy, b6 scale
  const polO = A.p('policy5', 0.4, 0.3) * (1 - A.p('scale6', 0.4))
  const pol = P ? { x0: 24, y0: 470, x1: 516, y1: 640, ty: 498, rows: [530, 560, 590], sp: 626 } : { x0: 300, y0: 300, x1: 620, y1: 460, ty: 328, rows: [358, 386, 414], sp: 446 }
  const PX = pol.x0 + 16
  const tabO = A.p('scale6', 0.3, 0.3)
  const speed = on('carry6') ? 3.2 : 1
  const sc = Number.isFinite(A.since('scale6')) ? Math.max(0, A.since('scale6')) : 0
  const carryS = Number.isFinite(A.since('carry6')) ? Math.max(0, A.since('carry6')) : 0
  const offset = R ? 0 : (A.b === 6 ? (Math.min(sc, sc - carryS) * 24 + carryS * 24 * speed) : 0)
  const tab = P ? { x0: 24, y0: 470, x1: 270, y1: 640 } : { x0: 640, y0: 80, x1: 900, y1: 460 }
  const dialA = A.b === 6 ? (-Math.PI / 2 + (R ? 0.5 : Math.max(0, A.since('slowly6')) * 0.25)) : -Math.PI / 2
  const el = []
  // clouds under an opaque card step back first (the ladder: all; the policy card: 64501 (phone: the lower row);
  // the scrolling table: desktop 64510 + 64511, phone the lower row)
  const ladK = A.p('tcp2', 0.3) * (1 - A.p('session3', 0.4))
  const polK = A.p('policy5', 0.3) * (1 - A.p('scale6', 0.3))
  const tabK = A.p('scale6', 0.3)
  // every card covers its clouds completely, so those clouds (and their links) go all the way to 0 and lead the card by 0.3 s
  const under = i => Math.max(ladK, (P ? i >= 2 : i === 3) ? polK : 0, (P ? i >= 2 : i >= 1) ? tabK : 0)
  // links between the AS clouds (b1 on) and Brightwater → its provider
  const linkO = A.p('independent1', 0.4, 0.5)
  if (linkO > 0.001) {
    el.push(<g key="aslinks" opacity={linkO}>{AS_LINKS.map(([i, j], k) => <line key={k} x1={C[i][0]} y1={C[i][1]} x2={C[j][0]} y2={C[j][1]} stroke={SEC} strokeWidth="2" opacity={0.7 * (1 - Math.max(under(i), under(j)))} />)}<line x1={G.gate[0]} y1={G.gate[1]} x2={C[0][0]} y2={C[0][1]} stroke={SEC} strokeWidth="2" opacity={0.7 * (1 - under(0))} /></g>)
  }
  for (let i = 0; i < 4; i++) {
    el.push(<AsCloud key={`c${i}`} x={C[i][0]} y={C[i][1]} t={t} reduced={R} o={cO(i) * (1 - under(i))} num={AS_NUM[i]} numO={numO(i)} role={AS_ROLE[i]} roleP={roleK[i]} ring={ringK + (i === 2 ? ownGlow : 0)} warnRing={i === 2 && ownGlow > 0.001} pulseN={numPulse} />)
  }
  // b2 "no hellos" on the 64510–64500 link
  if (helloX > 0.001 && A.b === 2) {
    const m = [(C[0][0] + C[1][0]) / 2, (C[0][1] + C[1][1]) / 2]
    el.push(<g key="nohello" opacity={helloX * (1 - A.p('tcp2', 0.3))}><circle cx={m[0] - 14} cy={m[1]} r="6" fill={PRI} /><circle cx={m[0] + 14} cy={m[1]} r="6" fill={PRI} /><XBadge x={m[0]} y={m[1] - 22} s={0.55} tone="neutral" /><Lt x={m[0]} y={m[1] + 30} s={19} w={700}>no hellos</Lt></g>)
  }
  // the peer chip beside cloud 2
  if (peerO > 0.001 && A.p('tcp2', 0.3) < 0.999) el.push(<g key="peer"><Chip x={P ? C[1][0] : C[1][0] + 70} y={P ? C[1][1] - 54 : C[1][1] - 34} anchor={P ? 'middle' : 'start'} text="peer: AS 64500" o={peerO} p={tp(A, 'names2', 'peer: AS 64500')} glow={peerGlow} /><StoryGlyph kind="pencil" x={P ? C[1][0] + 100 : C[1][0] + 60} y={P ? C[1][1] - 74 : C[1][1] - 54} s={0.7} o={peerO * (1 - A.p('hand2', 0.3, 0.6))} /></g>)
  // b3 block chips
  if (annO) {
    const pairs = [[0, 1], [1, 2], [2, 3], [3, 0]]
    pairs.forEach(([i, j], k) => el.push(<BlockChip key={`a${k}`} P={P} dy={-46} a={C[i]} b={C[j]} p={ann('announces3')} o={1 - A.p('announces3', 0.3, 0.9)} />))
    ;[[1, 0], [2, 1], [3, 2], [0, 3]].forEach(([i, j], k) => el.push(<BlockChip key={`r${k}`} P={P} dy={-46} a={C[i]} b={C[j]} p={ann('reach3')} o={1 - A.p('reach3', 0.3, 0.9)} />))
    el.push(<BlockChip key="cust" P={P} dy={-46} a={C[0]} b={C[1]} p={ann('customers3')} text="customer's block" />)
  }
  // b4 the route chip with its AS path tag
  if (routeO > 0.001) {
    const [a, b, k] = routeAt
    const ownX = clamp(rej)
    el.push(<g key="route" opacity={routeO}>
      <BlockChip P={P} dy={-46} a={a} b={b} p={k} text={`path: ${typ(pathTxt, pathTyp)}`} />
      {ownGlow > 0.001 && (() => { const w = bw(`path: ${pathTxt}`) + 20; const lo = (P ? 24 : 40) + w / 2, hi = (P ? 516 : 920) - w / 2; const q = [Math.min(hi, Math.max(lo, mix(a[0], b[0], easeInOut(k)))), mix(a[1], b[1], easeInOut(k)) - 46]; return <g><rect x={q[0] + w / 2 - bw('64511') - 14} y={q[1] - 15} width={bw('64511') + 8} height={30} rx="6" fill={WARN} opacity={0.4 * ownGlow} />{ownX > 0.001 && <XBadge x={q[0]} y={q[1] - 30} s={0.6} tone="neutral" o={ownX} />}</g> })()}
    </g>)
  }
  if (plusO > 0.001) el.push(<Chip key="plus" x={P ? C[1][0] : 900} y={P ? C[1][1] + 88 : 200} anchor={P ? 'middle' : 'end'} text="+ own AS, on the way out" o={plusO} />)
  // top lane: the title chip, then "path vector"
  el.push(<Chip key="title" x={P ? 270 : 40} y={46} anchor={P ? 'middle' : 'start'} text={titleTxt} p={titleP} o={A.p('bgp0', 0.3) * (1 - A.p('vector4', 0.3))} />)
  el.push(<Chip key="vec" x={P ? 270 : 40} y={46} anchor={P ? 'middle' : 'start'} text="BGP = path vector" o={vecO} pop={pz(A, 'vector4', 0.6)} />)
  // b2 the TCP session (MsgLadder on an opaque card)
  if (ladO > 0.001) {
    const card = P ? [24, 244, 516, 640] : [300, 100, 920, 440]
    const lg = P ? { xs: [90, 450], top: 362, pitch: 56, headY: 316 } : { xs: [400, 820], top: 214, pitch: 56, headY: 160 }
    const mk = (label, dir, k) => ({ label, dir, p: rowP(k), from: '179', to: '179', fromO: 1, toO: 1, o: 1 - 0.5 * upO * (k < 3 ? 1 : 0) })
    const rows = [mk('SYN →', 1, 0), mk('← SYN-ACK', -1, 1), mk('ACK →', 1, 2)]
    rows.push({ label: 'BGP messages ⇄', dir: 1, p: A.p('deliver2', 0.6, 0, lin), ok: A.p('reliably2', 0.3) })
    el.push(<g key="ladder" opacity={ladO}>
      <Card x0={card[0]} y0={card[1]} x1={card[2]} y1={card[3]} />
      {tagGlow > 0.001 && <rect x={card[0] + 10} y={lg.top + 4} width={card[2] - card[0] - 20} height={3 * lg.pitch - 10} rx="10" fill={PRI} opacity={0.08 * tagGlow} />}
      <MsgLadder P={P} t={t} reduced={R} xs={lg.xs} top={lg.top} pitch={lg.pitch} headY={lg.headY} actors={[{ name: 'AS 64510 router' }, { name: 'AS 64500 router' }]} rows={rows} />
      <Chip x={card[0] + 16} y={card[1] + (P ? 22 : 24)} anchor="start" text="TCP 179" o={A.p('seventynine2', 0.3)} glow={tagGlow} />
      <Chip x={card[2] - 16} y={card[1] + (P ? 22 : 24)} anchor="end" text="session up" ok o={upO} pop={pz(A, 'unlike2', 0.6)} />
    </g>)
  }
  // b5 the policy card
  if (polO > 0.001) {
    el.push(<g key="pol" opacity={polO}>
      <Card x0={pol.x0} y0={pol.y0} x1={pol.x1} y1={pol.y1} />
      <Line x={PX} y={pol.ty} text="policy" s={20} w={900} />
      <Slider x={PX + 90} y={pol.ty - 7} o={A.p('tune5', 0.3)} k={0.3 + 0.4 * A.p('tune5', 1.0, 0.2)} />
      <Line x={PX} y={pol.rows[0]} text="prefer provider A" o={A.p('provider5', 0.2)} p={tp(A, 'provider5', 'prefer provider A')} />
      <Line x={PX} y={pol.rows[1]} text="avoid one network" o={A.p('avoid5', 0.2)} p={tp(A, 'avoid5', 'avoid one network')} />
      <Line x={PX} y={pol.rows[2]} text="all else equal: shortest AS path" o={A.p('shortest5', 0.2)} p={tp(A, 'shortest5', 'all else equal: shortest AS path')} />
      <g opacity={A.p('speed5', 0.3)}><StoryGlyph kind="dashboard" x={PX + 14} y={pol.sp - 7} s={0.8} /><XBadge x={PX + 32} y={pol.sp - 22} s={0.45} tone="neutral" o={A.p('speed5', 0.3, 0.3)} /></g>
      <Line x={PX + 48} y={pol.sp} text="link speed: not by default" w={700} fill={SEC} o={A.p('default5', 0.3)} />
    </g>)
  }
  // b6 the scrolling table
  if (tabO > 0.001) {
    const rowsN = 14, pitch = 26
    const rowEls = []
    for (let i = 0; i < rowsN; i++) {
      const y = tab.y0 + 30 + ((i * pitch - offset) % (rowsN * pitch) + rowsN * pitch) % (rowsN * pitch)
      if (y > tab.y1 - 12 || y < tab.y0 + 18) continue
      const w = 70 + ((i * 47) % 60)
      rowEls.push(<g key={i}><Txt x={tab.x0 + 18} y={y + 6} s={19} w={800} mono anchor="start">B</Txt><rect x={tab.x0 + 42} y={y - 8} width={w} height={12} rx="4" fill={SEC} opacity="0.5" /><rect x={tab.x0 + 52 + w} y={y - 8} width={40} height={12} rx="4" fill={SEC} opacity="0.3" /></g>)
    }
    const chipX = P ? 282 : 40
    el.push(<g key="tab" opacity={tabO}>
      {P && <rect x={24} y={470} width={492} height={170} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />}
      {!P && <Card x0={tab.x0} y0={tab.y0} x1={tab.x1} y1={tab.y1} />}
      {rowEls}
      {P
        ? <g>
          <Line x={chipX} y={506} text="≈ 1,000,000" o={A.p('million6', 0.3)} glow={pz(A, 'million6', 0.8)} />
          <Line x={chipX} y={532} text="IPv4 prefixes" w={700} o={A.p('million6', 0.3, 0.2)} />
          <Dial x={chipX + 20} y={580} a={dialA} o={A.p('slowly6', 0.3)} />
          <Chip x={chipX + 48} y={580} text="not seconds" warn o={A.p('seconds6', 0.3)} />
        </g>
        : <g>
          <Chip x={chipX} y={430} text="≈ 1,000,000 IPv4 prefixes" o={A.p('million6', 0.3)} pop={pz(A, 'million6', 0.6)} />
          <Dial x={chipX + 360} y={430} a={dialA} o={A.p('slowly6', 0.3)} />
          <Chip x={chipX + 392} y={430} text="not seconds" warn o={A.p('seconds6', 0.3)} />
        </g>}
    </g>)
  }
  // the Brightwater hull (b0 on)
  const [hx0, hy0, hx1, hy1] = G.hull
  const thou = <Chip key="thou" x={P ? 270 : 610} y={P ? 250 : 478} anchor="middle" text="tens of thousands" o={thouO} pop={pz(A, 'thousands0', 0.6)} />
  return (
    <g>
      <FaintField P={P} o={faintO} p={faintP} flash={flash} />
      <g>
        <Halo x0={hx0} y0={hy0} x1={hx1} y1={hy1} k={hullGlow} rx={30} />
        <rect x={hx0} y={hy0} width={hx1 - hx0} height={hy1 - hy0} rx="28" fill={tint('var(--text-secondary)', 6)} stroke={SEC} strokeWidth="2.4" strokeDasharray="9 7" />
        <Lt x={G.hullLabel[0]} y={G.hullLabel[1]} s={19} w={800} anchor="start">Brightwater · OSPF inside</Lt>
        <MiniClinic pts={G.tri} />
        <Chip x={P ? hx1 - 10 : hx1 - 16} y={P ? hy1 - 26 : hy0 + 26} anchor="end" text="IGP" o={igpO} pop={pz(A, 'inside0', 0.6)} />
      </g>
      {thou}
      {el}
    </g>
  )
}

// ====================================================================================================================
// 19 · bgp-bw — bgp-brightwater
// ====================================================================================================================
function BgpBrightwater({ A, P }) {
  const R = A.reduced, t = A.t
  const on = k => A.p(k, 0.1) > 0.5
  const E = P
    ? { at: { R1: [100, 230], ISP: [300, 130], modem: [240, 330], BackupISP: [400, 330], cloud: [450, 160] }, today: [30, 150, 'start'], no: [30, 188], sChips: [[30, 334], [30, 368]], frame: [24, 70, 516, 500], outline: [32, 146, 200, 480], olab: [[100, 170], [100, 192]], block: [129, 420], clinic: [100, 440], ghost: [160, 330], tcp: [[250, 200], [300, 384]], ebgp: [[250, 236], [300, 418]], pol: [300, 270], speed: [430, 270] }
    : { at: { R1: [300, 180], ISP: [600, 110], modem: [520, 240], BackupISP: [700, 240], cloud: [850, 175] }, today: [300, 128, 'middle'], no: [300, 290], sChips: [[262, 166], [262, 202]], frame: [40, 66, 920, 388], outline: [150, 120, 450, 388], olab: [[300, 146]], block: [300, 268], clinic: [210, 300], ghost: [392, 300], tcp: [[450, 170], [596, 262]], ebgp: [[450, 114], [596, 296]], pol: [760, 300], speed: [880, 300] }
  // ---- b0
  const todayO = 1 - A.p('grows1', 0.4)
  const todayGlow = pz(A, 'brightwater0', 1.2)
  const noO = A.p('no0', 0.3) * (1 - A.p('grows1', 0.4))
  const mainFlow = win(A, 'main0', 'backup0', 0.3, 0.3)
  const backFlow = win(A, 'backup0', 'floating0', 0.3, 0.3)
  const sO = A.p('floating0', 0.3) * (1 - A.p('grows1', 0.4))
  const sOk = A.p('needs0', 0.3)
  const sPulse = pz(A, 'needs0', 0.8)
  // ---- b1
  const frameP = A.p('grows1', 0.8, 0, lin)
  const olO = A.p('grows1', 0.5, 0.3)
  const olLabel = P ? ['Brightwater', 'AS 64496'] : ['Brightwater · AS 64496']
  const olLabP = tp(A, 'as1', 'Brightwater · AS 64496')
  const blockO = A.p('block1', 0.3) * (1 - A.p('announces2', 0.3)) * (1 - A.p('inside3', 0.3))
  const asK = A.p('providers1', 0.5)
  const tcpO = A.p('bgp1', 0.3)
  const ebgpO = A.p('external1', 0.3)
  const ebgpTxt = on('ebgp4') ? 'eBGP · AD 20' : 'eBGP'
  const ebgpGlow = pz(A, 'outside3', 1.2) + pz(A, 'different4', 1.2)
  // ---- b2
  const annP = A.p('announces2', 1.0, 0, lin)
  const intP = A.p('internet2', 1.0, 0, lin)
  const eitherP = A.p('either2', 1.2, 0, lin)
  const outWait = A.p('outbound2', 0.3)
  const polO = A.p('policy2', 0.3) * (1 - A.p('inside3', 0.4))
  const outP = A.p('policy2', 1.4, 0.3, lin)
  const speedO = A.p('faster2', 0.3) * (1 - A.p('inside3', 0.4))
  // ---- b3
  const clinicO = A.p('inside3', 0.4)
  const ospfChipO = A.p('ospf3', 0.3)
  const ownGlow = pz(A, 'own3', 1.2) + pz(A, 'destinations5', 1.2)
  // ---- b4 / b5
  const ghostO = A.p('inside4', 0.4)
  const lineDim = A.p('merely5', 0.4)
  const spreadP = A.p('spreading4', 1.0, 0, lin)
  const laddO = A.p('twenty4', 0.4)
  const lad = P ? { x0: 50, x1: 490, y: 560, arrowAt: [50, 632] } : { x0: 80, x1: 880, y: 440, arrowAt: [560, 500] }
  const chips = [
    { ad: 20, text: 'eBGP 20', lane: 0, o: A.p('twenty4', 0.3, 0.3) },
    { ad: 90, text: 'EIGRP 90', lane: 1, o: A.p('trust5', 0.3, 0.4), hi: pz(A, 'ninety5', 0.9) },
    { ad: 110, text: 'OSPF 110', lane: 0, o: A.p('trust5', 0.3) },
    { ad: 200, text: 'iBGP 200', lane: P ? 1 : 0, o: A.p('hundred4', 0.3), warn: on('low5') },
  ]
  const losesO = A.p('loses5', 0.3)
  // ---- edge state
  const providersAs = asK > 0.001
  const nodes = {
    ISP: { o: 1 - asK, nameO: 1 - asK },
    BackupISP: { o: 1 - asK, nameO: 1 - asK },
  }
  const segs = {
    'R1-ISP': { flow: Math.max(mainFlow, on('different4') && A.b === 4 ? 1 : 0, pz(A, 'outside3', 1.2)) },
    'ISP-cloud': { flow: mainFlow },
    'R1-modem': { flow: Math.max(backFlow, on('different4') && A.b === 4 ? 1 : 0) },
    'modem-BackupISP': { flow: Math.max(backFlow, on('different4') && A.b === 4 ? 1 : 0, pz(A, 'outside3', 1.2)) },
    'BackupISP-cloud': { flow: backFlow },
  }
  const pk = []
  if (A.b === 2) {
    if (annP > 0.001 && annP < 0.999) { pk.push({ via: ['R1', 'ISP'], p: annP }); pk.push({ via: ['R1', 'modem', 'BackupISP'], p: annP }) }
    if (intP > 0.001 && intP < 0.999) { pk.push({ via: ['ISP', 'cloud'], p: intP }); pk.push({ via: ['BackupISP', 'cloud'], p: intP }) }
    if (eitherP > 0.001 && eitherP < 0.999) { pk.push({ via: ['cloud', 'ISP', 'R1'], p: eitherP, tone: 'ok' }); pk.push({ via: ['cloud', 'BackupISP', 'modem', 'R1'], p: eitherP, tone: 'ok' }) }
    if (outWait > 0.001 && outP < 0.999) pk.push({ via: ['R1', 'ISP', 'cloud'], p: Math.max(0.02, outP), o: outWait })
  }
  const G1 = E.at.R1
  const el = []
  // the what-if frame + the Brightwater outline
  if (frameP > 0.001) {
    const [x0, y0, x1, y1] = E.frame
    el.push(<g key="frame" opacity={frameP}><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="18" fill="none" stroke={WARN} strokeWidth="2.4" strokeDasharray="10 7" /><Lt x={x1 - 16} y={y0 + 26} s={19} w={800} anchor="end" fill={WARN} o={clamp(frameP * 2 - 1)}>what if</Lt></g>)
  }
  const under = []
  if (olO > 0.001) {
    const [x0, y0, x1, y1] = E.outline
    under.push(<g key="ol" opacity={olO}>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="28" fill={tint('var(--text-secondary)', 6)} stroke={PRI} strokeWidth="2.2" />
      {P
        ? <g><Lt x={E.olab[0][0]} y={E.olab[0][1]} s={19} w={800}>Brightwater</Lt><Lt x={E.olab[1][0]} y={E.olab[1][1]} s={19} w={800} o={A.p('as1', 0.3)}>{typ('AS 64496', tp(A, 'as1', 'AS 64496'))}</Lt></g>
        : <Lt x={E.olab[0][0]} y={E.olab[0][1]} s={19} w={800}>{on('as1') ? typ(olLabel[0], mix(11 / 22, 1, olLabP)) : 'Brightwater'}</Lt>}
    </g>)
  }
  // b0 labels and chips
  if (todayO > 0.001) el.push(<g key="today" opacity={todayO}>{todayGlow > 0.001 && <rect x={E.today[0] - (P ? 6 : 96)} y={E.today[1] - 22} width={184} height={30} rx="10" fill={PRI} opacity={0.2 * todayGlow} />}<Lt x={E.today[0]} y={E.today[1]} s={19} w={800} anchor={E.today[2]}>Brightwater today</Lt></g>)
  el.push(<Chip key="no" x={E.no[0]} y={E.no[1]} anchor={P ? 'start' : 'middle'} text="no BGP today" o={noO} pop={pz(A, 'no0', 0.6)} />)
  if (sO > 0.001) {
    el.push(<g key="s" opacity={sO}>
      <Chip x={E.sChips[0][0]} y={E.sChips[0][1]} anchor={P ? 'start' : 'end'} text="S* [1/0]" mono ok={sOk > 0.5} pop={sPulse} />
      <Chip x={E.sChips[1][0]} y={E.sChips[1][1]} anchor={P ? 'start' : 'end'} text="S* [250/0]" mono dash ghost={sOk > 0.5 ? 0 : 0.6} ok={sOk > 0.5} pop={sPulse} />
    </g>)
  }
  // b1 the AS clouds over the providers, the block chip, the session tags
  if (providersAs) {
    el.push(<AsCloud key="isp" x={E.at.ISP[0]} y={E.at.ISP[1]} o={asK} num="AS 64500" numO={1} t={t} reduced={R} glow={A.b === 2 ? pz(A, 'policy2', 1.0, 0.2) : 0} />)
    el.push(<AsCloud key="bisp" x={E.at.BackupISP[0]} y={E.at.BackupISP[1]} o={asK} num="AS 64501" numO={1} t={t} reduced={R} />)
  }
  if (blockO > 0.001) el.push(<Chip key="block" x={E.block[0]} y={E.block[1]} anchor="middle" text="own address block" o={blockO} pop={pz(A, 'block1', 0.6)} />)
  // the TCP 179 pills were spoken in b1; they step out on «Inside» (b3) so the inside of the outline stays clear
  const tcpO2 = tcpO * (1 - A.p('inside3', 0.3))
  if (tcpO2 > 0.001) E.tcp.forEach((q, i) => el.push(<Chip key={`tcp${i}`} x={q[0]} y={q[1]} anchor="middle" text="TCP 179" o={tcpO2} />))
  if (ebgpO > 0.001) E.ebgp.forEach((q, i) => el.push(<Chip key={`eb${i}`} x={q[0]} y={q[1]} anchor="middle" text={ebgpTxt} o={ebgpO} glow={ebgpGlow} />))
  // b2 policy + speed
  if (polO > 0.001) el.push(<Chip key="pol" x={E.pol[0]} y={E.pol[1]} anchor="middle" text="prefer AS 64500" o={polO} pop={pz(A, 'policy2', 0.6)} />)
  if (speedO > 0.001) el.push(<g key="spd" opacity={speedO}><StoryGlyph kind="dashboard" x={E.speed[0]} y={E.speed[1] + (P ? 34 : 0)} s={0.8} /><XBadge x={E.speed[0] + 18} y={E.speed[1] + (P ? 34 : 0) - 16} s={0.45} tone="neutral" /></g>)
  // b3 the clinics (a fresh small drawing) + OSPF chip
  if (clinicO > 0.001) {
    const [cx, cy] = E.clinic
    const r = P ? 34 : 36
    const pts = [[cx, cy - r], [cx - r * 1.1, cy + r * 0.6], [cx + r * 1.1, cy + r * 0.6]]
    el.push(<g key="clin" opacity={clinicO}><MiniClinic pts={pts} glow={ownGlow} /><Chip x={cx} y={cy + r * 0.6 + (P ? -1000 : 32)} anchor="middle" text="OSPF" o={P ? 0 : ospfChipO} glow={pz(A, 'own3', 1.2)} /></g>)
    if (P) el.push(<Chip key="ospfp" x={cx + r * 1.1 + 14} y={cy} anchor="start" text="OSPF" o={ospfChipO * clinicO} glow={pz(A, 'own3', 1.2)} />)
  }
  // b4 the ghost 2nd BGP router + the inside line
  if (ghostO > 0.001) {
    const [gx, gy] = E.ghost
    const dashP = A.p('inside4', 0.6, 0.2, lin)
    // phone: the line leaves R1's lower-right rim, clear of its label
    const g0 = P ? [G1[0] + 34, G1[1] + 14] : G1
    const ex = mix(g0[0], gx, dashP), ey = mix(g0[1], gy, dashP)
    const sq = spreadP > 0.001 && spreadP < 0.999 ? [mix(g0[0], gx, spreadP), mix(g0[1], gy, spreadP)] : null
    el.push(<g key="ghost" opacity={ghostO}>
      <g opacity={1 - 0.6 * lineDim}><line x1={g0[0]} y1={g0[1]} x2={ex} y2={ey} stroke={PRI} strokeWidth="2.4" strokeDasharray="7 6" /></g>
      {P && <Txt x={(g0[0] + gx) / 2 - 18} y={(g0[1] + gy) / 2 + 6} s={19} w={800} anchor="end" fill={SEC} o={A.p('inside4', 0.3, 0.6) * (1 - 0.6 * lineDim)}>iBGP</Txt>}
      <Dev type="router" x={gx} y={gy} s={P ? 0.62 : 0.7} ghost={1} />
      {!P && <g><Lt x={gx} y={gy + 44} s={19} w={700}>2nd BGP router</Lt><Lt x={gx} y={gy + 66} s={19} w={700} fill={SEC}>(if added)</Lt></g>}
      {sq && <rect x={sq[0] - 10} y={sq[1] - 8} width="20" height="16" rx="3" fill="var(--accent-blue)" />}
    </g>)
  }
  // top lane (both layouts): the iBGP chip (b4) → "200 > 110 > 90" (b5)
  {
    const ib = A.p('inside4', 0.3) * (1 - losesO)
    el.push(<Chip key="ibp" x={P ? 270 : 40} y={46} anchor={P ? 'middle' : 'start'} text={on('ibgp4') ? 'iBGP · AD 200' : 'iBGP: R1 ↔ a 2nd BGP router, if added'} warn={on('low5')} o={ib} p={on('ibgp4') ? tp(A, 'ibgp4', 'iBGP · AD 200') : tp(A, 'inside4', 'iBGP: R1 ↔ a 2nd BGP router, if added', 0.3, 40)} />)
  }
  el.push(<Chip key="loses" x={P ? 270 : 40} y={P ? 46 : 46} anchor={P ? 'middle' : 'start'} text="200 > 110 > 90" o={losesO} pop={pz(A, 'loses5', 0.6)} />)
  return (
    <g>
      {under}
      <R1Edge P={P} t={t} reduced={R} tag={{ o: 1 - A.p('inside4', 0.4) }} nodes={nodes} segs={segs} pkts={pk} />
      {el}
      <AdLadder P={P} layout="h" x0={lad.x0} x1={lad.x1} y={lad.y} ticks={[0, 255]} chips={chips} axisP={A.p('twenty4', 0.6, 0, lin)} arrowO={A.p('trust5', 0.3)} arrowAt={lad.arrowAt} o={laddO} />
    </g>
  )
}

// ====================================================================================================================
// 20 · final — final-2-1
// ====================================================================================================================
// a tiny route-code chip ("C", "L", "O", …): 19 / 800 in a 28 × 26 rounded box (dashed = a what-if ghost)
function CodeChip({ x, y, text, o = 1, glow = 0, dash, ghost, warn, pop = 0 }) {
  if (o <= 0.001) return null
  const W = Math.max(28, bw(text) + 14), H = 26
  const k = clamp(pop)
  return (
    <g opacity={o * (ghost ? 0.85 : 1)} data-obj="code chip">
      {glow > 0.001 && <rect x={x - W / 2 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx="10" fill={PRI} opacity={0.22 * clamp(glow)} />}
      <rect x={x - W / 2 - 2 * k} y={y - H / 2 - 2 * k} width={W + 4 * k} height={H + 4 * k} rx="7" fill="var(--surface)" stroke={warn ? WARN : ghost ? SEC : PRI} strokeWidth="2" strokeDasharray={dash ? '5 4' : undefined} />
      <Txt x={x} y={y + 7} s={19} w={800} fill={warn ? WARN : PRI} o={ghost ? 0.6 : 1}>{text}</Txt>
    </g>
  )
}
const FINAL = {
  d: {
    r1: { R1: [150, 260], ISP: [300, 150], cloud: [400, 250], modem: [280, 370], BackupISP: [390, 370] }, lan: [74, 260],
    left: [40, 60, 450, 440], right: [480, 60, 920, 440], t1: [56, 86], t2: [496, 86], t2txt: 'HQ · North · South · three-clinic file',
    clin: { layout: 'left', at: { HQ: [700, 120], North: [560, 330], South: [840, 330] }, s: 0.7 }, lanCL: [[110, 234], [110, 286]],
    bChip: [56, 410], pencil: [400, 100], three: [700, 266], dx: [700, 412, 'middle'],
  },
  p: {
    r1: { R1: [90, 190], ISP: [300, 120], cloud: [440, 150], modem: [230, 240], BackupISP: [420, 240] }, lan: [44, 190],
    left: [24, 66, 516, 282], right: [24, 290, 516, 640], t1: [40, 96], t2: [40, 316], t2txt: 'three-clinic file',
    clin: { layout: 'top', shift: [0, 230] }, lanCL: [[44, 160], [44, 220]],
    bChip: [186, 190], pencil: [470, 96], three: [270, 440], dx: [270, 612, 'middle'],
  },
}
function FinalScene({ A, P }) {
  const R = A.reduced, t = A.t
  const on = k => A.p(k, 0.1) > 0.5
  const F = FINAL[P ? 'p' : 'd']
  const GE = { at: F.r1, s: P ? 0.6 : 0.6 }
  const CG = routerGeo(P, F.clin.layout, { at: F.clin.at, s: F.clin.s, shift: F.clin.shift })
  // ---- panels step back to 25% on «trusts» (b3) and leave as the first ladder marker lands (b4)
  const panO = 1 - 0.75 * A.p('trusts3', 0.5) - 0.25 * A.p('connected4', 0.4)
  // the panels' titles and text chips leave with the step back, so the ladder's numbers and legend never sit on text
  const labO = 1 - A.p('trusts3', 0.4)
  const titleGlow = pz(A, 'together0', 1.2)
  // interface chips: [x, y] points along each link from its router
  const along = (a, b, d) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L] }
  const ra1 = 28 * 0.6 * 1.05
  const d1 = P ? 30 : 22, d2 = P ? 60 : 52
  const r1Pts = [
    [along(F.r1.R1, F.r1.ISP, ra1 + d1), along(F.r1.R1, F.r1.ISP, ra1 + d2)],
    [along(F.r1.R1, F.r1.modem, ra1 + d1), along(F.r1.R1, F.r1.modem, ra1 + d2)],
    F.lanCL,
  ]
  const raC = CG.half[0] * 1.05
  const cPts = []
  for (const id of ['HQ-North', 'HQ-South', 'North-South']) {
    const [a, b] = id.split('-')
    const A0 = CG.at[a], B0 = CG.at[b]
    cPts.push([along(A0, B0, raC + 38), along(A0, B0, raC + 68)], [along(B0, A0, raC + 38), along(B0, A0, raC + 68)])
  }
  const allPts = [...r1Pts, ...cPts]
  const cO = i => A.p('themselves0', 0.25, i * 0.1, backOut)
  const lO = i => A.p('address0', 0.25, i * 0.06, backOut)
  const cGlow = pz(A, 'network0', 1.0)
  const chipEls = allPts.map(([c, l], i) => <g key={`cl${i}`}><CodeChip x={c[0]} y={c[1]} text="C" o={cO(i)} glow={cGlow} /><CodeChip x={l[0]} y={l[1]} text="L" o={lO(i)} /></g>)
  // ---- b1: static routes on R1
  const sO = A.p('default1', 0.3)
  const fO = A.p('floating1', 0.3)
  const sPt = along(F.r1.R1, F.r1.ISP, P ? 128 : 120)
  const fPt = (() => { const q = along(F.r1.R1, F.r1.modem, P ? 100 : 96); const g = [F.r1.modem[0] - F.r1.R1[0], F.r1.modem[1] - F.r1.R1[1]]; const L2 = Math.hypot(g[0], g[1]); return [q[0] - (g[1] / L2) * 26, q[1] + (g[0] / L2) * 26] })()
  const flick = A.b === 1 && Number.isFinite(A.since('backhoes1')) && A.since('backhoes1') >= 0 && A.since('backhoes1') < 0.9 && Math.floor(A.since('backhoes1') / 0.3) % 2 === 0
  const pencilO = win(A, 'type1', 'teach2', 0.3, 0.4)
  // ---- b2: OSPF, the heal, the EIGRP and BGP ghosts
  const oO = A.p('teach2', 0.3)
  const hs = A.since('healing2')
  const failing = A.b === 2 && Number.isFinite(hs) && hs >= 0 && !on('cost2')
  const healed = A.p('cost2', 0.4, 0.8)
  const viaP = A.p('healing2', 0.9, 0.3, lin) * (1 - A.p('cost2', 0.5, 1.2))
  const threeO = A.p('healing2', 0.3, 1.0) * (1 - A.p('cost2', 0.4, 1.0))
  const dO = A.p('eigrp2', 0.3)
  const gHN = CG.link('HQ', 'North')
  const dPt = [mix(gHN.a[0], gHN.b[0], 0.72) + gHN.out[0] * 30, mix(gHN.a[1], gHN.b[1], 0.72) + gHN.out[1] * 30]
  const ciscoO = A.p('allcisco2', 0.3), fsO = A.p('spare2', 0.3)
  const bO = A.p('bgp2', 0.3)
  const bTxt = 'B · 2 providers · own AS'
  const bP = tp(A, 'bgp2', bTxt, 0, 12)
  const links = {
    'HQ-North': { cost: { text: 'O', o: oO } },
    'HQ-South': { cost: { text: 'O', o: oO * (failing ? 0.4 : 1) }, state: failing ? 'down' : 'up', p: 1 },
    'North-South': { cost: { text: 'O', o: oO } },
  }
  const traces = viaP > 0.001 ? [{ via: ['HQ', 'North', 'South'], p: viaP, tone: 'ok' }] : []
  void healed
  // ---- the panels
  const [lx0, ly0, lx1, ly1] = F.left, [rx0, ry0, rx1, ry1] = F.right
  const panels = panO > 0.001
    ? <g opacity={panO}>
      <rect x={lx0} y={ly0} width={lx1 - lx0} height={ly1 - ly0} rx="16" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="8 6" />
      <rect x={rx0} y={ry0} width={rx1 - rx0} height={ry1 - ry0} rx="16" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="8 6" />
      <Line x={F.t1[0]} y={F.t1[1]} text="R1 · clinic file" glow={titleGlow} o={labO} />
      <Line x={F.t2[0]} y={F.t2[1]} text={F.t2txt} glow={titleGlow} o={labO} />
      <rect x={F.lan[0] - 22} y={F.lan[1] - 15} width="44" height="30" rx="7" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Txt x={F.lan[0]} y={F.lan[1] + 7} s={19} w={800}>LAN</Txt>
      <line x1={F.lan[0] + 22} y1={F.lan[1]} x2={F.r1.R1[0] - ra1} y2={F.r1.R1[1]} stroke={SEC} strokeWidth="3" />
      <R1Edge P={P} t={t} reduced={R} at={GE.at} s={GE.s} nodes={{ R1: { name: 'R1' }, modem: { name: 'modem' } }} segs={{ 'R1-ISP': { state: flick ? 'whatif' : 'up' }, 'ISP-cloud': { state: flick ? 'whatif' : 'up' } }} />
      <ClinicRouters P={P} t={t} reduced={R} layout={F.clin.layout} at={F.clin.at} s={F.clin.s} shift={F.clin.shift} links={links} traces={traces} />
      {chipEls}
      <CodeChip x={sPt[0]} y={sPt[1]} text="S*" o={sO} pop={pz(A, 'default1', 0.5)} />
      <CodeChip x={fPt[0]} y={fPt[1]} text={on('fifty1') ? 'S* 250' : 'S*'} o={fO} dash ghost glow={pz(A, 'fifty1', 0.9)} />
      <g opacity={pencilO}><StoryGlyph kind="pencil" x={F.pencil[0]} y={F.pencil[1]} s={0.8} /></g>
      <CostCircle x={F.three[0]} y={F.three[1]} text="3" o={threeO} pulse={pz(A, 'cost2', 0.7)} />
      <CodeChip x={dPt[0]} y={dPt[1]} text="D" o={dO} dash ghost />
      <Chip x={F.dx[0]} y={F.dx[1]} anchor={F.dx[2]} text={fsO > 0.001 ? 'Cisco only · ready spare' : 'Cisco only'} p={fsO > 0.001 ? mix(10 / 24, 1, tp(A, 'spare2', ' · ready spare')) : 1} o={ciscoO * labO} dash />
      <Chip x={F.bChip[0]} y={F.bChip[1]} text={bTxt} p={bP} o={bO * labO} dash glow={pz(A, 'providers2', 0.9)} />
    </g>
    : null
  // ---- b3–b4: the AD ladder
  const ladO = A.p('trusts3', 0.5, 0.3) * (1 - A.p('#5', 0.4))
  // each marker slides in on the protocol's NAME and its number pops on the spoken number
  const L = ['connected4', 'static4', 'ebgp4', 'eigrp4', 'ospf4', 'rip4', 'exteigrp4', 'internal4', 'floating4']
  const NK = ['zero4', 'static4', 'twenty4', 'ninety4', 'ten4', 'onetwenty4', 'seventy4', 'internal4', 'fifty4']
  const CH = [[0, 'connected 0'], [1, 'static 1'], [20, 'eBGP 20'], [90, 'EIGRP 90'], [110, 'OSPF 110'], [120, 'RIP 120'], [170, 'EIGRP ext 170'], [200, 'iBGP 200'], [250, 'floating 250']]
  // desktop lanes keep same-lane chips apart (0 / 1 / 20 and 110 / 120 sit close); phone: dy offsets on the vertical axis
  const LANE = [2, 1, 0, 1, 0, 3, 0, 1, 0]
  const PDY = [-16, 18, 28, 0, -6, 12, 0, 0, 0]
  const chips = CH.map(([ad, text], i) => ({ ad, text, lane: LANE[i], dy: P ? PDY[i] : 0, o: A.p(L[i], 0.3), warn: i === 8, hi: pz(A, NK[i], 0.7, 0.2) }))
  const ladder = ladO > 0.001
    ? <AdLadder P={P} layout={P ? 'v' : 'h'} y={300} y0={140} y1={620} chips={chips} arrowAt={P ? [88, 98] : undefined} tickNumO={P ? 1 : 1 - A.p('twenty4', 0.4)} axisP={A.p('trusts3', 0.8, 0.3, lin)} arrowO={A.p('place3', 0.3)} arrowP={tp(A, 'place3', '← lower = more trusted', 0, 40)} arrowHi={A.p('lower4', 0.4)} o={ladO} />
    : null
  const axisPulse = pz(A, 'heart3', 1.0)
  const pulseBar = ladO > 0.001 && axisPulse > 0.001
    ? (P ? <rect x={56} y={134} width={16} height={492} rx="8" fill={PRI} opacity={0.2 * axisPulse} /> : <rect x={74} y={292} width={812} height={16} rx="8" fill={PRI} opacity={0.2 * axisPulse} />)
    : null
  // top lane: "[AD / metric]" (b3), phone: the "next class" tag (b4)
  const brO = A.p('brackets3', 0.3) * (1 - A.p('#5', 0.4)) * (P ? 1 - A.p('decides4', 0.3) : 1)
  const adGlow = pz(A, 'first3', 1.2)
  const brX = P ? 270 - (bw('[AD / metric]') + 24) / 2 : 40
  const top = <g>
    {brO > 0.001 && adGlow > 0.001 && <rect x={brX + 12 + bw('[') - 4} y={30} width={bw('AD') + 8} height={32} rx="8" fill={PRI} opacity={0.3 * adGlow} />}
    <Chip x={brX} y={46} text="[AD / metric]" o={brO} />
    <Chip x={P ? 270 : 880} y={P ? 46 : 384} anchor={P ? 'middle' : 'end'} text="next class: route selection" o={A.p('decides4', 0.3) * (1 - A.p('#5', 0.4))} />
  </g>
  // ---- b5–b7: the look-alikes, a local grid (np-1-7 LookAlikes is shared with chapter 1.7, so it isn't changed)
  const lkO = A.p('#5', 0.4, 0.3)
  const T = (key, text, d = 0) => tp(A, key, text, d)
  // each card: two terms (a, b), each with a small callback glyph; a sub split at "↔" into its two halves
  const cards = [
    { a: 'IGP', b: 'EGP', ga: 'org', gb: 'clouds', on: A.p('igp5', 0.3), s1: 'inside one org ↔', s2: 'between orgs', p1: T('between5', 'inside one org ↔'), p2: T('between5', 'between orgs', 0.6) },
    { a: 'link state', b: 'distance vector', ga: 'map', gb: 'sign', on: A.p('link5', 0.3), s1: 'own full map ↔', s2: 'neighbors\' summaries', p1: T('map5', 'own full map ↔'), p2: T('summaries5', 'neighbors\' summaries') },
    { a: 'OSPF · cost', b: 'EIGRP · bw + delay', ga: 'cost', gb: 'ring', on: A.p('ospf6', 0.3), bOn: A.p('delay6', 0.3), s1: 'open, link state ↔', s2: 'Cisco, advanced DV', p1: T('cost6', 'open, link state ↔'), p2: T('delay6', 'Cisco, advanced DV') },
    { a: 'eBGP', b: 'iBGP', ga: 'clouds', gb: 'inbox', on: A.p('external6', 0.3), s1: 'between ASes · 20 ↔', s2: 'inside one · 200', p1: T('twenty6', 'between ASes · 20 ↔'), p2: T('hundred6', 'inside one · 200') },
    { a: 'default', b: 'floating static', ga: 'sstar', gb: 'sfloat', on: A.p('default7', 0.3), s1: 'catches the rest ↔', s2: 'hidden backup', p1: T('specific7', 'catches the rest ↔'), p2: T('hidden7', 'hidden backup') },
  ]
  const leftK = pz(A, 'catches7', 1.2) + pz(A, 'too7', 1.2)
  const rightK = pz(A, 'disappears7', 1.2) + pz(A, 'too7', 1.2)
  const r1sO = A.b === 7 ? A.p('r1s7', 0.3) : 0
  const glyph = (kind, x, y) => {
    if (kind === 'org') return <rect x={x - 14} y={y - 10} width="28" height="20" rx="5" fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="4 3" />
    if (kind === 'clouds') return <g><path d={cloudPath(x - 4, y + 2, 0.42)} fill="none" stroke={PRI} strokeWidth="1.8" /><path d={cloudPath(x + 7, y - 4, 0.34)} fill="var(--surface)" stroke={PRI} strokeWidth="1.8" /></g>
    if (kind === 'map') return <g><path d={`M ${x} ${y - 10} L ${x - 11} ${y + 8} L ${x + 11} ${y + 8} Z`} fill="none" stroke={PRI} strokeWidth="1.8" />{[[x, y - 10], [x - 11, y + 8], [x + 11, y + 8]].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r="3.5" fill={PRI} />)}</g>
    if (kind === 'sign') return <g><path d={`M ${x - 2} ${y + 12} L ${x - 2} ${y - 10}`} stroke={PRI} strokeWidth="2" /><path d={`M ${x - 2} ${y - 10} L ${x + 10} ${y - 10} L ${x + 15} ${y - 5} L ${x + 10} ${y} L ${x - 2} ${y} Z`} fill="var(--surface)" stroke={PRI} strokeWidth="1.8" /></g>
    if (kind === 'cost') return <CostCircle x={x} y={y} r={12} text="1" />
    if (kind === 'ring') return <g><circle cx={x} cy={y} r="11" fill="none" stroke={PRI} strokeWidth="2.2" /><line x1={x - 6} y1={y} x2={x + 6} y2={y} stroke={PRI} strokeWidth="2" /></g>
    if (kind === 'inbox') return <g><rect x={x - 14} y={y - 11} width="28" height="22" rx="5" fill="none" stroke={PRI} strokeWidth="1.8" strokeDasharray="4 3" /><circle cx={x} cy={y} r="5" fill="none" stroke={PRI} strokeWidth="1.8" /></g>
    if (kind === 'sstar') return <rect x={x - 13} y={y - 9} width="26" height="18" rx="5" fill="none" stroke={PRI} strokeWidth="2" />
    if (kind === 'sfloat') return <rect x={x - 13} y={y - 9} width="26" height="18" rx="5" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="4 3" />
    return null
  }
  const cardEls = cards.map((c, i) => {
    const D = P
      ? { x0: 24, y0: 110 + i * 106, w: 492, h: 96 }
      : { x0: [40, 340, 640, 40, 340][i], y0: i < 3 ? 118 : 304, w: 280, h: 150 }
    const { x0, y0, w, h } = D
    if (!(c.on > 0.001)) return <rect key={i} x={x0} y={y0} width={w} height={h} rx="12" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" />
    const bOn = c.bOn ?? c.on
    const lk = i === 4 ? leftK : 0, rk = i === 4 ? rightK : 0
    // desktop: glyph + term per line (a, then "↔ b"), the sub's halves on two lines; phone: "a ↔ b" on one line, the sub on one
    const tA = P ? [x0 + 76, y0 + 34] : [x0 + 52, y0 + 40]
    const tB = P ? [x0 + 76 + bw(`${c.a} ↔ `, 19), y0 + 34] : [x0 + 52, y0 + 72]
    const gA = P ? [x0 + 22, y0 + 28] : [x0 + 26, y0 + 34]
    const gB = P ? [x0 + 54, y0 + 28] : [x0 + 26, y0 + 66]
    return (
      <g key={i} opacity={c.on} data-obj="look-alike card">
        <rect x={x0} y={y0} width={w} height={h} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
        {lk > 0.001 && <rect x={tA[0] - 5} y={tA[1] - 20} width={bw(c.a, 20) + 10} height={28} rx="7" fill={PRI} opacity={0.24 * clamp(lk)} />}
        {rk > 0.001 && <rect x={tB[0] - 5 + (P ? 0 : bw('↔ ', 20))} y={tB[1] - 20} width={bw(c.b, 20) + 10} height={28} rx="7" fill={PRI} opacity={0.24 * clamp(rk)} />}
        {glyph(c.ga, gA[0], gA[1])}
        <g opacity={bOn}>{glyph(c.gb, gB[0], gB[1])}</g>
        {P
          ? <text x={tA[0]} y={tA[1]} fontSize="19" fontWeight="800" fill={PRI}>{`${c.a} ↔ `}<tspan opacity={bOn}>{c.b}</tspan></text>
          : <g>
            <Txt x={tA[0]} y={tA[1]} s={20} w={800} anchor="start">{c.a}</Txt>
            <Txt x={tB[0]} y={tB[1]} s={20} w={800} anchor="start" o={bOn}>{`↔ ${c.b}`}</Txt>
          </g>}
        {P
          ? <Txt x={x0 + 16} y={y0 + 72} s={19} w={700} anchor="start" fill={SEC}>{`${typ(c.s1, c.p1)}${c.p2 > 0.001 ? ` ${typ(c.s2, c.p2)}` : ''}`}</Txt>
          : <g>
            <Txt x={x0 + 16} y={y0 + 110} s={19} w={700} anchor="start" fill={SEC}>{typ(c.s1, c.p1)}</Txt>
            <Txt x={x0 + 16} y={y0 + 134} s={19} w={700} anchor="start" fill={SEC}>{typ(c.s2, c.p2)}</Txt>
          </g>}
      </g>
    )
  })
  // b7 «R1's»: R1's default route is also a floating static (desktop the free sixth slot; phone inside card 5)
  const r1Card = r1sO > 0.001
    ? (P
      ? <g opacity={r1sO}><Chip x={500} y={110 + 4 * 106 + 30} anchor="end" text="R1: both" pop={pz(A, 'r1s7', 0.6)} /><CodeChip x={460} y={110 + 4 * 106 + 68} text="S* 250" dash ghost /></g>
      : <g opacity={r1sO}>
        <rect x={640} y={304} width={280} height={150} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
        <Txt x={656} y={344} s={20} w={800} anchor="start">R1: both</Txt>
        <Txt x={656} y={414} s={19} w={700} anchor="start" fill={SEC}>a default route that floats</Txt>
        <CodeChip x={700} y={378} text="S* 250" dash ghost />
      </g>)
    : null
  const look = lkO > 0.001
    ? <g opacity={lkO}>
      <Txt x={40} y={P ? 86 : 94} s={20} w={900} anchor="start" o={A.p('lookalikes5', 0.3)}>Look-alikes that cost points</Txt>
      {cardEls}
      {r1Card}
    </g>
    : null
  return <g>{panels}{pulseBar}{ladder}{top}{look}</g>
}

registerAnims({
  'ospf-cost': OspfCost,
  'ospf-heal': OspfHeal,
  'ospf-areas': OspfAreas,
  'eigrp-basics': EigrpBasics,
  'eigrp-dual': EigrpDual,
  'bgp-as': BgpAs,
  'bgp-brightwater': BgpBrightwater,
  'final-2-1': FinalScene,
})
