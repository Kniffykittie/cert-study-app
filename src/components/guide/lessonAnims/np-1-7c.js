'use client'
// Chapter 1.7 Part 2 video scenes, file c: open … classes. Source of truth: docs/video-plans/network-plus-1-7b.md
// (APPROVED v3); cue keys come from ch-1-7b-lesson.js. Shared drawings: np-1-7.js (BitCells, BlockLine / PlanBar,
// AddrTiles, PowLadder, BitStrip, StepList; see scratchpad l17/shared_report.md), np-1-5.js (Whiteboard with `deck`,
// DockChip), np-1-4.js (LabStrip), np-1-6.js (Lt, SiteBox, StoryGlyph), np-1-2.js (Glyph), KIT.
// - `carve-open` (open): FrontDesk's address → the new building's /24 → equal pieces fail → Dana's whiteboard (four jobs)
// - `split-why` (why-split): DotNet, one big network's three problems → four subnets and a router
// - `borrow-bits` (borrow): the clinic's /24 on paper, two borrowed bits, the four patterns, the four /26s
// - `size-two` (two-questions): hosts → /26 vs subnets → /27, then the 32-box strip (b + h share eight bits)
// - `vlsm-why` (vlsm-why): need cards to scale, short vs long prefix, the four-step method
// - `vlsm-build` (vlsm-build): the VLSM plan row by row on the bar (desktop + table; phone vertical bar), Lab 21
// - `vlsm-bound` (boundaries): the boundary rule, combs, smallest first leaves a hole, the parking lot, the imaging room
// - `class-bits` (classes): leading bits, the first-octet ruler, ranges, default masks, the chant, examples, the trap
// Part-2-only drawings here: DotNet, ParkingLot, and the whiteboard deck WB_DECK_17B (exported for np-1-7d's final).
import { useId } from 'react'
import { KIT, registerAnims, easeInOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Whiteboard, DockChip, wbGeo } from '@/components/guide/lessonAnims/np-1-5'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Lt, SiteBox, StoryGlyph } from '@/components/guide/lessonAnims/np-1-6'
import { BitCells, bitGeo, bitStripGeo, BlockLine, PlanBar, blockGeo, AddrTiles, addrTilesGeo, PowLadder, BitStrip, StepList, Mark, OkMark, NET, pow } from '@/components/guide/lessonAnims/np-1-7'

const { Txt, Burst, XBadge, tint, clamp, mix, supSpans } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', PURPLE = 'var(--purple-text)'
const lin = x => x
const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const pulse = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => pulse(A.since(key) - delay, dur)
// typing progress for a text (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.max(0.35, String(text || '').length / 22), delay, lin)
// fade out after a cue
const fo = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)
// a burst that respects reduced motion
const burst = (A, key, x, y, r = 22, color = PRI) => <Burst x={x} y={y} s={A.since(key)} r={r} color={color} reduced={A.reduced} />

// ---------- small local drawings ----------

// a rounded label pill. warn = amber outline + amber text; dash = a dashed outline (an empty slot); glow 0..1.
function TagPill({ P = false, x, y, text = '', anchor = 'middle', s = 19, o = 1, p = 1, warn, dash, glow = 0, minW = 40, red, c, w = 800, mono }) {
  if (o <= 0.001) return null
  const shown = typ(text, p)
  const W = Math.max(minW, tw(text, s, mono ? 0.62 : 0.56) + 26), H = s + 13
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const k = red ? shown.indexOf(red) : -1
  const stroke = warn ? WARN : c || SEC
  return (
    <g opacity={o} data-obj="tag pill">
      {glow > 0.001 && <rect x={x0 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.3 * clamp(glow)} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke={stroke} strokeWidth={warn ? 2.4 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      <text x={x0 + W / 2} y={y + s * 0.36} fontSize={s} fontWeight={w} textAnchor="middle" fill={warn ? WARN : PRI} fontFamily={mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : undefined}>
        {k >= 0 ? <>{shown.slice(0, k)}<tspan fill={FAULT_TEXT}>{shown.slice(k, k + red.length)}</tspan>{shown.slice(k + red.length)}</> : supSpans(shown, s, P)}
      </text>
    </g>
  )
}
const pillW = (text, s = 19, mono) => Math.max(40, tw(text, s, mono ? 0.62 : 0.56) + 26)

// a diagonal hatch (a pattern def + a rect)
function Hatch({ x, y, w, h, c = SEC, o = 1, rx = 4, outline }) {
  const id = `hc${useId().replace(/:/g, '')}`
  if (o <= 0.001 || w <= 0.5 || h <= 0.5) return null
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

// a polyline leader
const Leader = ({ pts, o = 1, c = SEC, w = 1.8, dash }) => (o > 0.001 ? <path d={pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ')} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o} /> : null)

// ====================================================================================================================
// WB_DECK_17B — Part 2's whiteboard: four cards (np-1-5 Whiteboard `deck`), phone subs ≤ 19 characters. The dock texts
// and the answer lines are extra fields WbCard ignores (np-1-7d's final passes `answer: card.answerText` + answerP):
// `dock` (open), `dockHalf` (card 4 after classes), `dockDone` (ticked), `dockRed` (the red part of the dock text).
// ====================================================================================================================
export const WB_DECK_17B = [
  { id: 'building', title: 'New building', sub: 'one /24, four needs', dock: 'New building · one /24, four needs', dockDone: 'New building ✓ · VLSM', answerText: ['/25 /26 /27 /30', '28 free at .228'] },
  { id: 'north', title: 'North grows', sub: '4 nets → 1 route?', dock: 'North grows · 4 nets → 1 route?', dockDone: 'North ✓ · /22', answerText: ['10.1.0.0/22', 'one route at HQ'] },
  { id: 'tablet', title: 'Lobby tablet', sub: '169.254.37.12', fault: true, dock: 'Lobby tablet · 169.254.37.12', dockRed: '169.254.37.12', dockDone: 'Lobby tablet ✓ · APIPA', answerText: ['APIPA = no DHCP', 'turn on the pool'] },
  { id: 'labels', title: 'Label addresses', sub: 'private? class?', dock: 'Labels · class ? · private ?', dockHalf: 'Labels · class ✓ · private ?', dockDone: 'Labels ✓', answerText: ['private or doc', 'class A, B or C'] },
]

// ---------- the four needs (open, vlsm-why) ----------
const NEEDS = [
  { name: 'Staff', short: 'Staff', num: '100', hosts: 100 },
  { name: 'Exam rooms', short: 'Exam', num: '50', hosts: 50 },
  { name: 'Lab equipment', short: 'Lab', num: '20', hosts: 20 },
  { name: 'Link to clinic', short: 'Link', num: '2', hosts: 2 },
]
const needGeo = (P, dy = 0) => (P
  ? { w: 226, h: 60, xy: [[34, 262 + dy], [280, 262 + dy], [34, 334 + dy], [280, 334 + dy]], name: 24, num: 50, ns: 19, nn: 21 }
  : { w: 190, h: 64, xy: [[60, 280 + dy], [270, 280 + dy], [480, 280 + dy], [690, 280 + dy]], name: 26, num: 52, ns: 20, nn: 22 })
function NeedCard({ G, i, o = 1, hi = 0, name, num, numP = 1, children }) {
  if (o <= 0.001) return null
  const [x, y] = G.xy[i]
  return (
    <g opacity={o} data-obj={`need ${name}`}>
      {glowR(x, y, G.w, G.h, hi, 8)}
      <rect x={x} y={y} width={G.w} height={G.h} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Txt x={x + 14} y={y + G.name} s={G.ns} w={800} anchor="start">{name}</Txt>
      <Txt x={x + 14} y={y + G.num} s={G.nn} w={800} anchor="start" mono>{typ(num, numP)}</Txt>
      {children}
    </g>
  )
}

// ====================================================================================================================
// carve-open (scene open)
// ====================================================================================================================
const FD = ['192', '168', '10', '11']
const NB = ['172', '16', '40', '0']
function scaleMarks(P, G, vals, y, o = 1) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      {vals.map(v => <g key={v}><line x1={G.xOf(v)} y1={G.top - 7} x2={G.xOf(v)} y2={G.top} stroke={SEC} strokeWidth="2" /><Txt x={G.xOf(v)} y={y} s={P ? 19 : 20} w={700} mono>{v}</Txt></g>)}
    </g>
  )
}
function CarveOpen({ A, P }) {
  const b = A.b
  // ---- set geometry
  const TILE = P ? { x: 270, y: 100 } : { x: 480, y: 96 }
  const at = P ? { x0: 44, x1: 496, y: 216 } : { x0: 60, x1: 900, y: 216 }
  const thick = P ? 40 : 46
  const G = blockGeo({ P, at, thick, outline: true })
  const shift = P ? (A.on('neither') ? mix(60, 32, A.p('neither', 0.5, 0, easeInOut)) : 60 * A.p('quarters', 0.5, 0, easeInOut)) * fo(A, 'job', 0.25) : 0
  const NG = needGeo(P, shift)
  const lane = P ? 240 : 248
  const fs = P ? 19 : 20
  // the board takes over on «job»
  const jobK = A.p('job', 0.6, 0, easeInOut)
  const sceneO = fo(A, 'job', 0.25)
  // ---- tiles: FrontDesk's address, then the building's block typed as spoken
  const wholeK = A.p('whole', 0.4)
  const typed = ['t172', 'sixteen', 'forty', 't0'].map(k => A.p(k, 0.3))
  const octets = wholeK < 1 ? FD : NB.map((v, i) => (typed[i] > 0.001 ? v : null))
  const tileO = wholeK < 1 ? [1, 1, 1, 1].map(() => 1 - wholeK) : typed
  const readK = A.p('read', 0.5)
  const prefixO = wholeK < 1 ? 1 - wholeK : A.p('twentyfour', 0.3)
  const netOn = (wholeK < 1 && A.on('network')) || A.on('twentyfour')
  const tg = addrTilesGeo(P, { ...TILE, prefix: '/24' })
  const netGlow = pk(A, 'network', 1.2), hostGlow = pk(A, 'host', 1.2)
  // ---- bar
  const barO = mix(0.35, 1, A.p('block', 0.4))
  const wholeSeg = A.p('block', 0.8, 0, easeInOut)
  const blockLabel = A.on('forty') ? `172.16.40.0 – .255${A.on('twentyfour') ? ' · 256 addresses' : ''}` : '.0 – .255'
  const labelP = A.on('twentyfour') ? A.p('twentyfour', 0.6, 0, lin) : A.on('forty') ? 1 : 1
  const wholeO = fo(A, 'equal', 0.3)
  const carveK = A.p('carve', 1, 0, lin)
  // ---- attempts
  const halvesO = A.p('halves', 0.5) * fo(A, 'smaller', 0.4)
  const quartersK = [0, 1, 2, 3].map(i => A.p('quarters', 0.4, i * 0.3))
  const quartersO = fo(A, 'neither', 0.4)
  const cutEq = A.p('equal', 0.5) * fo(A, 'halves', 0.3)
  // segment helpers
  const segs = []
  if (wholeSeg > 0.001 && wholeO > 0.001) segs.push({ from: 0, to: 256 * wholeSeg, o: wholeO })
  if (halvesO > 0.001) { segs.push({ from: 0, to: 128, o: halvesO }); segs.push({ from: 128, to: 256, o: halvesO }) }
  if (A.on('quarters') && quartersO > 0.001) [0, 1, 2, 3].forEach(i => segs.push({ from: i * 64, to: i * 64 + 64, o: quartersK[i] * quartersO }))
  const fitK = A.p('fit4', 0.8)
  const ghostSegs = [[0, 128], [128, 192], [192, 224], [224, 228]]
  if (fitK > 0.001) ghostSegs.forEach(([f, t], i) => segs.push({ from: f, to: t, kind: 'ghost', p: clamp(fitK * 4 - i), o: 1 }))
  const roomK = A.p('room', 0.5)
  if (roomK > 0.001) segs.push({ from: 228, to: 256, kind: 'free', o: roomK })
  const X = v => G.xOf(v)
  const midY = G.top + G.thick / 2 + 7
  const segText = (a, c, text, o, p = 1) => (o > 0.001 ? <Lt key={`${a}-${text}`} x={(X(a) + X(c)) / 2} y={midY} s={fs} w={800} o={o}>{typ(text, p)}</Lt> : null)
  const wasteK = A.p('waste', 0.5)
  // ---- cards
  const cardKeys = ['hundred', 'fifty', 'twenty', 'link']
  const cardO = cardKeys.map(k => A.p(k, 0.4) * sceneO)
  const cardPulse = i => Math.max(pk(A, 'fit', 0.7, i * 0.35), pk(A, 'four', 0.7, (i - 1) * 0.3) * (i > 0 ? 1 : 0), pk(A, 'jobs', 0.6, i * 0.3))
  const cardCenter = i => [NG.xy[i][0] + NG.w / 2, NG.xy[i][1] + NG.h / 2]
  // ghosts: [card, cue, segment from, to, out cue]
  const ghostDefs = [[0, 'staff', 0, 128, 'smaller'], [1, 'only', 128, 256, 'smaller'], [1, 'enough', 64, 128, 'neither'], [2, 'enough', 128, 192, 'neither'], [3, 'enough', 192, 256, 'neither']]
  const ghostEls = ghostDefs.map(([ci, cue, f, t, out], j) => {
    const k = A.p(cue, 0.6, ci === 2 ? 0.2 : ci === 3 ? 0.4 : 0, easeInOut) * fo(A, out, 0.4)
    if (k <= 0.001) return null
    const [cx, cy] = cardCenter(ci)
    const tx = (X(f) + X(t)) / 2
    const text = P ? NEEDS[ci].short : NEEDS[ci].name
    const gl = P && cue === 'enough' ? 286 : lane
    return <g key={`gh${j}`}><TagPill x={mix(cx, tx, k)} y={mix(cy, gl, k)} text={text} dash o={Math.min(1, k * 2)} /><OkMark x={mix(cx, tx, k) + pillW(text) / 2 + 4} y={gl - 12} s={0.6} o={clamp(k * 3 - 2)} /></g>
  })
  // Staff too wide for a quarter (b3 «won't»)
  const wontK = A.p('wont', 0.6) * quartersO
  const staffHatch = wontK > 0.001 && <Hatch x={X(64)} y={G.top - 6} w={X(100) - X(64)} h={G.thick + 12} c={WARN} outline={WARN} o={wontK * 0.8} />
  const staffWide = wontK > 0.001 && (
    <g opacity={wontK}>
      {P
        ? <g><path d={`M ${X(0) + 2} ${G.y + 4} L ${X(0) + 2} ${G.y + 12} L ${X(100)} ${G.y + 12} L ${X(100)} ${G.y + 4}`} fill="none" stroke={PRI} strokeWidth="2.6" /><Mark kind="no" x={X(100) + 20} y={G.y + 14} s={0.7} /><TagPill x={(X(0) + X(100)) / 2} y={G.y + 36} text="100 > 62" warn /></g>
        : <g><rect x={X(0)} y={G.top - 6} width={X(100) - X(0)} height={G.thick + 12} rx="6" fill="none" stroke={PRI} strokeWidth="3" /><Mark kind="no" x={X(100)} y={G.top - 6} s={0.8} /><TagPill x={(X(0) + X(100)) / 2} y={lane} text="100 > 62" warn /></g>}
    </g>
  )
  // attempt tags
  const tagO = fo(A, 'end', 0.4)
  const attempts = b === 4 ? (P
    ? <g opacity={tagO}>
      <TagPill x={270} y={236} text="halves: 2 pieces ✕" o={A.p('neither', 0.4, 0.3)} />
      <TagPill x={270} y={266} text="quarters: 62 < 100 ✕" o={A.p('short', 0.4) * (1 - pk(A, 'waste2', 2.2))} />
      <TagPill x={270} y={266} text="small pieces waste" warn o={pk(A, 'waste2', 2.2)} />
    </g>
    : <g opacity={tagO}>
      <TagPill x={270} y={lane} text="halves: 2 pieces ✕" o={A.p('neither', 0.4, 0.3)} />
      <TagPill x={690} y={lane} text="quarters: 62 < 100 ✕" o={A.p('short', 0.4)} />
      <TagPill x={480} y={lane} text="small pieces waste" warn o={A.p('waste2', 0.4)} glow={pk(A, 'waste2', 1.2)} />
    </g>) : null
  const twoPieces = A.p('only', 0.4) * fo(A, 'smaller', 0.4)
  const qPill = A.p('end', 0.35) * sceneO
  // ---- the board
  const WG = wbGeo(P)
  const deckCards = [
    { o: A.p('job', 0.3, 0.35), titleP: tp(A, 'job', 'New building', 0.45), subP: tp(A, 'job', 'one /24, four needs', 0.9), hi: Math.max(pk(A, 'jobs', 0.6), pk(A, 'carving', 1.2)) },
    { o: A.p('north', 0.3), titleP: tp(A, 'north', 'North grows'), subP: A.on('routes') ? mix(6 / 17, 1, tp(A, 'routes', '→ 1 route?')) : 6 / 17 * tp(A, 'growing', '4 nets'), hi: Math.max(pk(A, 'jobs', 0.6, 0.3), pk(A, 'combining', 1.2)) },
    { o: A.p('tablet', 0.3), titleP: tp(A, 'tablet', 'Lobby tablet'), subP: tp(A, 'sixtynine', '169.254.37.12'), hi: Math.max(pk(A, 'jobs', 0.6, 0.6), pk(A, 'special', 1.2)) },
    { o: A.p('labeled', 0.3), titleP: tp(A, 'labeled', 'Label addresses'), subP: A.on('class') ? mix(8 / 15, 1, tp(A, 'class', ' class?')) : 8 / 15 * tp(A, 'public', 'private?'), hi: Math.max(pk(A, 'jobs', 0.6, 0.9), pk(A, 'special', 1.2)) },
  ]
  const dashedO = A.p('three', 0.4)
  const cardBox = i => ({ x: WG.cards[i][0], y: WG.cards[i][1], w: WG.cw, h: WG.ch })
  const words = [['carving', 'carving', 0], ['combining', 'combining', 1], ['special', 'special addresses', 2]]
  return (
    <g>
      {/* ---------------- the block (fades / shrinks into card 1 on «job») */}
      {jobK < 0.999 && (
        <g opacity={1 - jobK} transform={jobK > 0.001 ? (() => { const c = cardBox(0); const tx = c.x + c.w / 2, ty = c.y + c.h / 2; const s = mix(1, 0.3, jobK); const ox = P ? 270 : 480, oy = 150; return `translate(${mix(0, tx - ox, jobK)} ${mix(0, ty - oy, jobK)}) translate(${ox} ${oy}) scale(${s}) translate(${-ox} ${-oy})` })() : undefined}>
          <g opacity={mix(0.55, 1, readK)}>
            {glowR(tg.tiles[0].x, tg.tiles[0].y, tg.tiles[2].x + tg.T.w - tg.tiles[0].x, tg.T.h, netGlow, 8)}
            {glowR(tg.tiles[3].x, tg.tiles[3].y, tg.T.w, tg.T.h, hostGlow, 8, PRI)}
            <AddrTiles P={P} {...TILE} octets={octets} tileO={tileO} prefix="/24" prefixO={prefixO} netBits={netOn ? 24 : null} hi={hostGlow > 0.2 ? [3] : []} />
            {burst(A, 'twentyfour', tg.pill.x + tg.pill.w / 2, tg.y, 24)}
          </g>
          {/* the bar */}
          <g opacity={barO}>
            <PlanBar P={P} at={at} thick={thick} segs={segs} />
            {scaleMarks(P, G, P ? [0, 128, 256] : [0, 64, 128, 192, 256], P ? 164 : 158)}
            {staffHatch}
            {wasteK > 0.001 && <Hatch x={X(196) + 1} y={G.top + 1} w={X(256) - X(196) - 2} h={G.thick - 2} o={wasteK * quartersO * 0.7} />}
            {/* labels inside */}
            {wholeSeg >= 0.999 && segText(0, 256, blockLabel, wholeO, A.on('forty') && !A.on('twentyfour') ? tp(A, 'forty', blockLabel) : labelP)}
            {halvesO > 0.001 && <>{segText(0, 128, P ? '.0/25 · 126 usable' : '.0 /25 · 126 usable', halvesO)}{segText(128, 256, P ? '.128/25 · 126 usable' : '.128 /25 · 126 usable', halvesO)}</>}
            {A.on('quarters') && [0, 1, 2, 3].map(i => segText(i * 64, i * 64 + 64, i === 3 && wasteK > 0.5 ? (P ? '60 unused' : '2 used · 60 unused') : P ? `.${i * 64} · 62` : `.${i * 64} /26 · 62 usable`, quartersK[i] * quartersO * (i === 3 ? (wasteK > 0.5 ? clamp(wasteK * 2 - 1) : 1 - wasteK * 2) : 1)))}
            {fitK > 0.001 && ghostSegs.map(([f, t], i) => (X(t) - X(f) > 40 ? segText(f, t, '?', clamp(fitK * 4 - i)) : null))}
            {roomK > 0.001 && <TagPill x={Math.min((X(228) + X(256)) / 2, (P ? 516 : 936) - 40)} y={lane} text="free?" dash o={roomK} />}
            {/* the cut that drops at 128, and the carve sweep */}
            {cutEq > 0.001 && <line x1={X(128)} y1={mix(G.top - 40, G.top - 6, A.p('equal', 0.5))} x2={X(128)} y2={G.y + 6} stroke={PRI} strokeWidth="3" opacity={cutEq} strokeDasharray="7 5" />}
            {carveK > 0.001 && carveK < 0.999 && b === 0 && <line x1={mix(X(0), X(256), carveK)} y1={G.top - 10} x2={mix(X(0), X(256), carveK)} y2={G.y + 10} stroke={WARN} strokeWidth="3" strokeDasharray="6 4" opacity={pulse(carveK, 1) * 0.6 + 0.4} />}
          </g>
          {/* the building */}
          {!P && <SiteBox P={P} x={150} y={96} o={A.p('building', 0.4) * sceneO} />}
          <Txt x={P ? 270 : 150} y={P ? 54 : 54} s={19} w={800} o={A.p('building', 0.4) * sceneO * (P ? 1 - twoPieces : 1)}>new building</Txt>
          {/* need cards */}
          {NEEDS.map((n, i) => (
            <NeedCard key={i} G={NG} i={i} o={cardO[i]} hi={cardPulse(i)} name={n.name} num={n.num}>
              {i === 0 && <OkMark x={NG.xy[0][0] + NG.w - 4} y={NG.xy[0][1] + 4} s={0.6} o={A.p('staff', 0.3, 0.6) * fo(A, 'smaller', 0.4)} />}
              {i === 1 && <OkMark x={NG.xy[1][0] + NG.w - 4} y={NG.xy[1][1] + 4} s={0.6} o={A.p('only', 0.3, 0.6) * fo(A, 'smaller', 0.4)} />}
              {i >= 2 && <Mark kind="no" x={NG.xy[i][0] + NG.w - 4} y={NG.xy[i][1] + 4} s={0.6} o={twoPieces} />}
              {i === 3 && [0, 1].map(j => <g key={j} opacity={A.p('router', 0.3, j * 0.2)} transform={`translate(${NG.xy[3][0] + NG.w - (P ? 70 : 64) + j * 30} ${NG.xy[3][1] + NG.num - 7}) scale(0.62)`}><Glyph kind="router" c={PRI} /></g>)}
            </NeedCard>
          ))}
          {ghostEls}
          {staffWide}
          {/* "2 pieces for 4 needs" (b2): desktop in the lane, phone in the top lane */}
          {twoPieces > 0.001 && (P ? <TagPill x={270} y={46} text="2 pieces for 4 needs ✕" o={twoPieces} /> : <TagPill x={480} y={lane} text="2 pieces for 4 needs ✕" o={twoPieces} />)}
          {attempts}
          {qPill > 0.001 && <TagPill x={P ? 270 : 480} y={P ? 250 : lane} text="?" s={22} minW={50} o={qPill} />}
        </g>
      )}
      {/* ---------------- Dana's whiteboard */}
      {b >= 5 && (
        <g>
          {[1, 2, 3].map(i => { const c = cardBox(i); return <rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} rx="6" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 6" opacity={dashedO * (1 - deckCards[i].o)} /> })}
          <Whiteboard P={P} deck={WB_DECK_17B} frameO={jobK} cards={deckCards} />
          {/* HQ chip on card 2, the tablet glyph on card 3 */}
          {(() => { const c = cardBox(1); return <TagPill x={c.x + c.w - (P ? 30 : 34)} y={c.y + (P ? 24 : 28)} text="HQ" s={19} minW={44} o={A.p('office', 0.3) * deckCards[1].o} /> })()}
          {(() => { const c = cardBox(2); const gx = c.x + c.w - (P ? 34 : 40), gy = c.y + (P ? 56 : 64); return <g opacity={deckCards[2].o}><g transform={`translate(${gx} ${gy}) scale(1.1)`}><Glyph kind="tablet" c={PRI} /></g><XBadge x={gx} y={gy + (P ? 40 : 48)} s={0.6} o={A.p('anything', 0.3)} /></g> })()}
          {/* b7: the three big ideas */}
          {words.map(([cue, text, j]) => {
            const o = A.p(cue, 0.3)
            if (o <= 0.001) return null
            if (P) return <Txt key={cue} x={270} y={432 + j * 34} s={22} w={800} o={o}>{typ(text, tp(A, cue, text))}</Txt>
            const y = 160 + j * 40
            return <g key={cue} opacity={o}>{glowR(620, y - 24, tw(text, 22, 0.56) + 16, 32, pk(A, cue, 1.2), 8)}<Txt x={628} y={y} s={22} w={800} anchor="start">{typ(text, tp(A, cue, text))}</Txt></g>
          })}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// DotNet + split-why (scene why-split)
// ====================================================================================================================
// DotNet: a grid of PC dots in one dashed outline (desktop 8 × 5, phone 6 × 6) that regroups (`groups` 0..1) into four
// clusters with a router in the centre. Each dot: { x, y } in the grid and { gx, gy } in its cluster; `cl` = its cluster.
function dotGeo(P) {
  const cols = P ? 6 : 8, rows = P ? 6 : 5
  const x0 = P ? 70 : 120, x1 = P ? 470 : 600, y0 = 150, y1 = P ? 470 : 430
  const dots = []
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) dots.push({ r, c, x: x0 + ((x1 - x0) * c) / (cols - 1), y: y0 + ((y1 - y0) * r) / (rows - 1) })
  const centers = P ? [[150, 220], [390, 220], [150, 420], [390, 420]] : [[220, 210], [500, 210], [220, 390], [500, 390]]
  const per = dots.length / 4
  const side = [0, 1].map(s => dots.filter(d => (s === 0 ? d.c < cols / 2 : d.c >= cols / 2)))
  side.forEach((list, s) => list.forEach((d, k) => {
    const cl = s + (k < per ? 0 : 2)
    const j = k % per
    const gc = P ? 3 : 5, gr = P ? 3 : 2
    const px = P ? 36 : 38, py = P ? 36 : 40
    const [cx, cy] = centers[cl]
    d.cl = cl
    d.gx = cx + (j % gc - (gc - 1) / 2) * px
    d.gy = cy + (Math.floor(j / gc) - (gr - 1) / 2) * py
  }))
  const half = P ? [62, 62] : [106, 46]
  return { dots, cols, rows, centers, half, router: P ? [270, 320] : [360, 300], outline: P ? [34, 120, 506, 500] : [90, 120, 630, 460] }
}
function DotNet({ P, A, groups = 0, dotO = () => 1, flash = 0, fault = -1, faultO = 0, faultGlow = 0, ripples = [], children }) {
  const D = dotGeo(P)
  const id = `dn${useId().replace(/:/g, '')}`
  const k = easeInOut(clamp(groups))
  const pos = d => [mix(d.x, d.gx, k), mix(d.y, d.gy, k)]
  const [ox0, oy0, ox1, oy1] = D.outline
  const r = P ? 9 : 10
  return (
    <g data-obj="dot network">
      <defs>
        <clipPath id={`${id}-all`}><rect x={ox0} y={oy0} width={ox1 - ox0} height={oy1 - oy0} rx="18" /></clipPath>
        {D.centers.map(([cx, cy], i) => <clipPath key={i} id={`${id}-c${i}`}><rect x={cx - D.half[0]} y={cy - D.half[1]} width={2 * D.half[0]} height={2 * D.half[1]} rx="14" /></clipPath>)}
      </defs>
      {/* one big outline → four cluster outlines */}
      <rect x={ox0} y={oy0} width={ox1 - ox0} height={oy1 - oy0} rx="18" fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="9 7" opacity={1 - k} />
      {k > 0.001 && D.centers.map(([cx, cy], i) => (
        <g key={i} opacity={k}>
          <line x1={D.router[0]} y1={D.router[1]} x2={cx + Math.sign(D.router[0] - cx) * D.half[0]} y2={cy + Math.sign(D.router[1] - cy) * D.half[1] * 0.4} stroke={SEC} strokeWidth="2.4" />
          <rect x={cx - D.half[0]} y={cy - D.half[1]} width={2 * D.half[0]} height={2 * D.half[1]} rx="14" fill="var(--background)" stroke={SEC} strokeWidth="2.4" strokeDasharray="9 7" />
        </g>
      ))}
      {/* ripples: { at: dot index, p 0..1, clip: 'all' | 'cluster', label } */}
      {ripples.map((rp, j) => {
        if (!(rp.p > 0.001 && rp.p < 0.999)) return null
        const d = D.dots[rp.at]
        const [x, y] = pos(d)
        const R = rp.clip === 'cluster' ? 130 : P ? 360 : 380
        const rr = R * rp.p
        return (
          <g key={j}>
            <g clipPath={`url(#${id}-${rp.clip === 'cluster' ? `c${d.cl}` : 'all'})`}><circle cx={x} cy={y} r={rr} fill={tint('var(--accent-purple)', 10)} stroke={PURPLE} strokeWidth="3" opacity={1 - rp.p * 0.7} /></g>
            {rp.label && <TagPill x={x} y={oy0 - 20} text={rp.label} s={19} o={clamp(2 - rp.p * 2)} />}
          </g>
        )
      })}
      {D.dots.map((d, i) => {
        const [x, y] = pos(d)
        const o = dotO(d, i)
        if (o <= 0.001) return null
        const isF = i === fault && faultO > 0.001
        const fl = typeof flash === 'function' ? flash(d, i) : flash
        return (
          <g key={i} opacity={o}>
            {isF && faultGlow > 0.001 && <circle cx={x} cy={y} r={r + 9} fill={WARN} opacity={0.35 * faultGlow} />}
            <circle cx={x} cy={y} r={r * (1 + 0.35 * fl)} fill={fl > 0.05 ? tint('var(--accent-purple)', Math.round(20 + 50 * fl)) : 'var(--surface)'} stroke={PRI} strokeWidth="2.4" />
            {isF && <circle cx={x} cy={y} r={r * 0.55} fill={FAULT} opacity={faultO} />}
          </g>
        )
      })}
      {k > 0.001 && <g opacity={k} transform={`translate(${D.router[0]} ${D.router[1]}) scale(${P ? 1.2 : 1.35})`}><circle r="17" fill="var(--surface)" /><Glyph kind="router" c={PRI} /></g>}
      {children && children({ pos: i => pos(D.dots[i]), D })}
    </g>
  )
}
const FAULT_DOT = (P) => (P ? 27 : 29)
const READER_DOT = P => (P ? 31 : 33)
const WIFI_DOTS = P => (P ? [4, 5, 11] : [6, 7, 15])
function SplitWhy({ A, P }) {
  const D = dotGeo(P)
  const b = A.b
  const rowsP = A.p('picture', 0.8, 0, lin)
  const dotO = d => mix(0.35, 1, clamp(rowsP * D.rows - d.r))
  const groups = A.p('splitting', 1.2)
  const ring1 = A.p('broadcast', 1.2, 0, lin), ring2 = A.p('dhcp', 1.2, 0, lin)
  const ring4 = A.p('bc4', 1.0, 0, lin)
  const flash = (d, i) => pk(A, 'listeners', 0.6, (d.r + d.c) * 0.04)
  const center = P ? 14 : 19
  // b2: direct lines, the floating shield, the card reader and the guests' Wi-Fi
  const b2O = fo(A, 'splitting', 0.4)
  const lines = P ? [[0, 35], [5, 30], [12, 17]] : [[0, 39], [7, 32], [16, 23]]
  const shieldK = A.p('rule', 2.4, 0, lin) * fo(A, '#3', 0.4)
  const readerO = A.p('terminal', 0.4) * b2O
  const wifiO = A.p('wifi', 0.4) * b2O
  // b3: the faulty dot and the wandering magnifier
  const faultO = A.p('breaks', 0.4)
  const wander = A.p('anywhere', 1.6, 0, lin)
  const search = A.p('search', 1.0, 0, easeInOut)
  // slots
  const slotKeys = [['noise', '1 · noise', 'shout', 'every broadcast hits all', 'bc4'], ['walls', '2 · no walls', 'wifi', 'no spot for a rule', 'rules'], ['third', '3 · trouble anywhere', null, null, 'whole']]
  const slotsO = A.p('three', 0.4)
  return (
    <g>
      <DotNet P={P} A={A} groups={groups} dotO={dotO} flash={flash} fault={FAULT_DOT(P)} faultO={faultO} faultGlow={A.p('search', 0.4, 0.8)}
        ripples={[{ at: center, p: ring1, label: 'ARP' }, { at: center + 2, p: ring2, label: 'DHCP' }, { at: 0, p: ring4, clip: 'cluster' }]}>
        {({ pos, D: DD }) => {
          const els = []
          // direct lines (b2)
          lines.forEach(([a, c], j) => {
            const k = A.p('directly', 0.5, j * 0.45)
            if (k <= 0.001 || b2O <= 0.001) return
            const [x1, y1] = pos(a), [x2, y2] = pos(c)
            els.push(<line key={`l${j}`} x1={x1} y1={y1} x2={mix(x1, x2, k)} y2={mix(y1, y2, k)} stroke={SEC} strokeWidth="2.4" opacity={b2O} />)
          })
          // card reader + wifi (b2)
          if (readerO > 0.001) {
            const [x, y] = pos(READER_DOT(P))
            els.push(<g key="rd" opacity={readerO}><circle cx={x} cy={y} r="17" fill="var(--surface)" /><g transform={`translate(${x} ${y}) scale(0.7)`}><Glyph kind="cardreader" c={PRI} /></g><Lt x={x} y={y - (P ? 30 : 26)} s={19} w={800}>front desk</Lt></g>)
          }
          if (wifiO > 0.001) {
            const ws = WIFI_DOTS(P).map(pos)
            const [rx, ry] = pos(READER_DOT(P))
            els.push(<g key="wf" opacity={wifiO}>
              <line x1={rx} y1={ry} x2={ws[2][0]} y2={ws[2][1]} stroke={WARN} strokeWidth="2.4" strokeDasharray="7 6" opacity={A.p('wifi', 0.6, 0.3)} />
              {ws.map(([x, y], j) => <g key={j}><circle cx={x} cy={y} r="15" fill="var(--surface)" /><g transform={`translate(${x} ${y + 2}) scale(0.62)`}><Glyph kind="wifi" c={PRI} /></g></g>)}
              <Lt x={P ? ws[0][0] - 30 : (ws[0][0] + ws[1][0]) / 2} y={P ? ws[0][1] + 38 : ws[0][1] + 38} s={19} w={800}>guests</Lt>
            </g>)
          }
          // the floating shield that finds no spot (b2)
          if (shieldK > 0.001) {
            const [ox0, oy0, ox1, oy1] = DD.outline
            const sx = mix(ox0 + 80, ox1 - 80, 0.5 + 0.4 * Math.sin(shieldK * Math.PI * 2.2)), sy = mix(oy0 + 60, oy1 - 60, 0.5 + 0.35 * Math.cos(shieldK * Math.PI * 1.7))
            els.push(<g key="sh" opacity={Math.min(1, shieldK * 6) * (1 - wifiO * 0.6)}><g transform={`translate(${sx} ${sy}) scale(1.4)`}><path d="M 0 -13 L 11 -9 L 11 0 Q 11 9 0 14 Q -11 9 -11 0 L -11 -9 Z" fill="var(--surface)" stroke={PRI} strokeWidth="2" strokeDasharray="4 3" /></g><Txt x={sx} y={sy + 7} s={19} w={900}>?</Txt></g>)
          }
          // the router's shield (b4 «rules»)
          const rk = A.p('rules', 0.5)
          if (rk > 0.001) els.push(<g key="rs" opacity={rk} transform={`translate(${DD.router[0] + 28} ${DD.router[1] - 30 - 20 * (1 - rk)}) scale(1.2)`}><path d="M 0 -13 L 11 -9 L 11 0 Q 11 9 0 14 Q -11 9 -11 0 L -11 -9 Z" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" /><path d="M -5 0 L -1 4 L 6 -4" fill="none" stroke={OK} strokeWidth="2.4" strokeLinecap="round" /></g>)
          const rg = pk(A, 'router', 1.2)
          if (rg > 0.001) els.push(<circle key="rg" cx={DD.router[0]} cy={DD.router[1]} r="30" fill={WARN} opacity={0.3 * rg} />)
          // the magnifier: wanders (b3), then settles on the faulty dot's cluster (b4)
          const mo = A.p('anywhere', 0.3) * (b >= 3 ? 1 : 0)
          if (mo > 0.001) {
            const [fx, fy] = pos(FAULT_DOT(P))
            const path = P ? [[110, 170], [430, 200], [140, 440], [420, 330], [300, 470]] : [[160, 170], [560, 200], [200, 400], [470, 250], [330, 440]]
            const q = wander * (path.length - 1)
            const i0 = Math.min(path.length - 2, Math.floor(q)), f = easeInOut(q - i0)
            let mx = mix(path[i0][0], path[i0 + 1][0], f), my = mix(path[i0][1], path[i0 + 1][1], f)
            mx = mix(mx, fx + 18, search); my = mix(my, fy + 18, search)
            els.unshift(<g key="mg" opacity={mo}><StoryGlyph kind="magnifier" x={mx} y={my} s={1.6} c={PRI} /></g>)
          }
          return els
        }}
      </DotNet>
      {/* "?" over the outline, the tag */}
      <TagPill x={P ? 270 : 360} y={104} text="?" s={22} minW={46} o={A.p('question', 0.35) * fo(A, 'picture', 0.4, 1.5)} />
      <Txt x={P ? 270 : 104} y={P ? 524 : 484} s={19} w={800} anchor={P ? 'middle' : 'start'} o={A.p('thousand', 0.4) * fo(A, 'splitting', 0.4)}>{typ('one network · 1,000 devices', tp(A, 'thousand', 'one network · 1,000 devices'))}</Txt>
      <Txt x={P ? 270 : 104} y={P ? 524 : 484} s={19} w={800} anchor={P ? 'middle' : 'start'} o={A.p('splitting', 0.4, 0.8)}>{P ? 'four subnets + a router' : 'four subnets · one router between them'}</Txt>
      {/* the problem list */}
      {!P && slotKeys.map(([cue, title, subCue, sub, tick], j) => {
        const y = 170 + j * 90
        const tk = A.p(tick, 0.4)
        return (
          <g key={cue} opacity={slotsO}>
            <rect x={650} y={y - 30} width={270} height={sub ? 72 : 46} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray={A.on(cue) ? undefined : '7 6'} />
            <Txt x={666} y={y} s={20} w={800} anchor="start" o={A.p(cue, 0.3)}>{typ(title, tp(A, cue, title))}</Txt>
            {sub && <Txt x={666} y={y + 26} s={19} w={600} anchor="start" fill={SEC} o={A.p(subCue, 0.3)}>{typ(sub, tp(A, subCue, sub))}</Txt>}
            <OkMark x={898} y={y - 7} s={0.75} o={tk} />
            {burst(A, tick, 898, y - 7, 18, OK)}
          </g>
        )
      })}
      {P && (() => {
        // phone: one slot at a time, three small dots
        const stacked = A.on('splitting')
        const cur = stacked ? -1 : A.on('third') ? 2 : A.on('walls') ? 1 : A.on('noise') ? 0 : -1
        const els = []
        if (stacked) slotKeys.forEach(([cue, title, , , tick], j) => {
          const tk = A.p(tick, 0.4)
          const y = 552 + j * 28
          els.push(<g key={`s${cue}`} opacity={A.p('splitting', 0.4)}><Txt x={150} y={y} s={20} w={800} anchor="start">{title}</Txt>{tk > 0.001 && <OkMark x={130} y={y - 7} s={0.62} o={tk} />}{burst(A, tick, 130, y - 7, 14, OK)}</g>)
        })
        slotKeys.forEach(([cue, title, subCue, sub, tick], j) => {
          const o = cur === j ? 1 : 0
          if (o <= 0.001) return
          const tk = A.p(tick, 0.4)
          els.push(<g key={cue}>
            <Txt x={270} y={560} s={21} w={800}>{typ(title, tp(A, cue, title))}</Txt>
            {sub && <Txt x={270} y={590} s={19} w={600} fill={SEC} o={A.p(subCue, 0.3)}>{typ(sub, tp(A, subCue, sub))}</Txt>}
            {tk > 0.001 && <OkMark x={270 + tw(title, 21, 0.52) / 2 + 26} y={553} s={0.7} o={tk} />}
          </g>)
        })
        if (!stacked) [0, 1, 2].forEach(j => {
          const [cue, , , , tick] = slotKeys[j]
          const filled = A.on(cue)
          els.push(<circle key={`d${j}`} cx={240 + j * 30} cy={630} r="9" fill={A.on(tick) ? OK : filled ? PRI : 'none'} stroke={A.on(tick) ? OK : SEC} strokeWidth="2.2" opacity={slotsO} />)
        })
        return <g>{els}</g>
      })()}
    </g>
  )
}

// ---------- a small table (header + rows of typed cells with rings / glows) ----------
function MiniTable({ headerY, s = 20, hs, cols = [], headers = [], rows = [], o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="table">
      {headers.map((h, i) => (h && dflt(h.o) > 0.001 ? <g key={`h${i}`} opacity={dflt(h.o)}>{glowR(cols[i].x - 4, headerY - (hs || s) - 2, tw(h.text, hs || s, 0.56) + 8, (hs || s) + 8, h.glow || 0, 6)}<Txt x={cols[i].x} y={headerY} s={hs || s} w={800} anchor={cols[i].anchor || 'start'} fill={SEC}>{h.text}</Txt></g> : null))}
      {rows.map((r, ri) => (dflt(r.o) > 0.001 ? (
        <g key={ri} opacity={dflt(r.o)}>
          {(r.slot || 0) > 0.001 && <rect x={cols[0].x - 10} y={r.y - s - 6} width={(r.x1 || 900) - cols[0].x + 20} height={s + 16} rx="8" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" opacity={r.slot} />}
          {(r.cells || []).map((c, ci) => {
            if (!c) return null
            const cell = typeof c === 'string' ? { t: c } : c
            if (dflt(cell.o) <= 0.001 || !cell.t) return null
            const col = cols[ci]
            const cs = col.s || s
            const cw = tw(cell.t, cs, col.mono ? 0.6 : 0.56)
            const cx0 = col.anchor === 'end' ? col.x - cw : col.anchor === 'middle' ? col.x - cw / 2 : col.x
            return (
              <g key={ci} opacity={dflt(cell.o)}>
                {glowR(cx0 - 3, r.y - cs - 1, cw + 6, cs + 8, cell.glow || 0, 6)}
                {(cell.ring || 0) > 0.001 && <rect x={cx0 - 8} y={r.y - cs - 4} width={cw + 16} height={cs + 13} rx="8" fill="none" stroke={PRI} strokeWidth="2.4" opacity={cell.ring} />}
                <Txt x={col.x} y={r.y} s={cs} w={col.w || (ci === 0 ? 800 : 700)} anchor={col.anchor || 'start'} mono={col.mono} fill={cell.c || PRI}>{typ(cell.t, dflt(cell.p))}</Txt>
              </g>
            )
          })}
        </g>
      ) : null))}
    </g>
  )
}
const dflt = (v, d = 1) => (v == null ? d : v)
// a phone top-lane chip (centred at (270, 46))
const TopChip = ({ text, o = 1, p = 1, warn, glow }) => <TagPill x={270} y={46} text={text} o={o} p={p} warn={warn} glow={glow} />

// ====================================================================================================================
// borrow-bits (scene borrow)
// ====================================================================================================================
const PATTERNS = ['00', '01', '10', '11']
function BorrowBits({ A, P }) {
  const b = A.b
  const TL = P ? { x: 270, y: 96 } : { x: 480, y: 90 }
  const tg = addrTilesGeo(P, { ...TL, prefix: '/24' })
  const g = P ? bitGeo(P, { mode: 'big8', y: 200 }) : bitGeo(P, { mode: 'big8', x: 120, cell: 60, y: 210 })
  const restO = fo(A, 'rest', 0.4)
  // ---- tiles
  const typedK = ['ninetytwo', 'sixtyeight', 't10', 'zero'].map(k => A.p(k, 0.3))
  const octets = ['192', '168', '10', '0'].map((v, i) => (typedK[i] > 0.001 ? v : null))
  const netBits = A.on('clinics') ? 24 + 2 * A.p('net', 0.6) : null
  const prefixTxt = A.on('net') ? '/26' : '/24'
  const emptyPulse = pk(A, 'how', 1.2)
  const ruleO = A.p('line', 0.4) * fo(A, 'clinics', 0.4, 0.4)
  const ruleX = (tg.tiles[2].x + tg.T.w + tg.tiles[3].x) / 2 + 20 * pk(A, 'right', 1.2)
  // ---- the octet row
  const dropK = A.p('octet', 0.7, 0, easeInOut)
  const rowO = A.p('octet', 0.3, 0.5)
  const bp = A.p('borrow', 0.8, 0, easeInOut)
  // the borrowed bits' value: b2 cycles the four patterns, b5 lights them by place value
  const cyc = A.since('cnt')
  let pat = '00'
  if (b === 2 && Number.isFinite(cyc) && cyc >= 0 && !A.on('doubles')) pat = PATTERNS[Math.min(3, Math.floor(cyc / 0.7))]
  if (b === 5) pat = A.on('both') ? '11' : A.on('p10') ? '10' : A.on('p01') ? '01' : '00'
  const bits = A.on('octet') ? `${pat}000000` : null
  const state = {}
  ;[0, 1].forEach(i => { state[i] = { hi: b === 5 && pat[i] === '1' ? 1 : 0, warn: b === 5 ? A.p('bb5', 0.4) : 0, flip: undefined } })
  state[2] = { warn: Math.max(pk(A, 'doubles', 1.6), pk(A, 'sixteen', 1.4)) }
  state[3] = { warn: pk(A, 'sixteen', 1.4) }
  for (let i = 2; i < 8; i++) state[i] = { ...(state[i] || {}), hi: pk(A, 'left', 1.6, (i - 2) * 0.08) }
  const hostBr = A.on('borrow') ? { from: 2, to: 8, text: A.on('six') ? 'h = 6' : 'host bits', o: A.p('borrow', 0.4, 0.8) * fo(A, 'start', 0.4) } : { from: 0, to: 8, text: 'host bits', o: A.p('octet', 0.4, 0.8) * fo(A, 'borrow', 0.3) }
  const numBr = { from: 0, to: 2, text: '= subnet number', side: 'top', o: A.p('number', 0.4) * fo(A, 'start', 0.4) }
  const cellsO = restO
  // ---- pattern list (b2)
  const listO = fo(A, 'start', 0.4)
  const LX = P ? 50 : 300, LY = P ? [306, 332, 358, 384] : [330, 358, 386, 414], ls = P ? 21 : 22
  const curRow = b === 2 && Number.isFinite(cyc) && cyc >= 0 && cyc < 2.8 ? Math.floor(cyc / 0.7) : -1
  // tag beside the list
  const tagTxt = A.on('formula') ? '4 patterns = 4 subnets' : A.on('sixteen') ? '4 bits → 16' : A.on('doubles') ? '3 bits → 8' : A.on('subnets') ? '4 patterns = 4 subnets' : '4 patterns'
  const tagO = A.p('patterns', 0.3) * listO
  // ---- formula lane
  const FX = P ? 300 : 690, FY = P ? [316, 342, 368] : [220, 250, 280]
  const formO = fo(A, 'start', 0.4)
  const f1 = `subnets = ${pow(2, 'b')}`
  const f3a = `${pow(2, 6)} = 64`, f3 = `${pow(2, 6)} − 2 = 62 usable`
  const f3txt = A.on('sixtytwo') ? f3 : f3a
  const knowK = A.p('know', 0.6, 0, easeInOut) * fo(A, 'know', 0.5, 2.6)
  // ---- block chip (b4) + sum (b5)
  const blockTxt = A.on('eq64') ? '256 − 192 = 64' : '256 − 192'
  const blockO = A.p('block', 0.3) * fo(A, 'rest', 0.4)
  // ---- the bar
  const at = P ? { x0: 44, x1: 496, y: 470 } : { x0: 60, x1: 900, y: 476 }
  const thick = P ? 40 : 46
  const BG = blockGeo({ P, at, thick, outline: true })
  const segCues = ['seg0', 's64', 'twentyeight', 's192']
  const segs = segCues.map((k, i) => ({ from: i * 64, to: i * 64 + 64, p: A.p(k, 0.5), label: `.${i * 64}`, hi: Math.max(pk(A, 'why5', 0.8, i * 0.35), pk(A, 'blk', 1.4)) }))
  const barO = A.p('seg0', 0.3)
  const patLabK = i => A.p(segCues[i], 0.4, 0.3)
  const patGlowKey = ['p00', 'p01', 'p10', 'p11']
  const patPhase = b !== 5 ? -1 : A.on('both') ? 3 : A.on('p10') ? 2 : A.on('p01') ? 1 : A.on('p00') ? 0 : -1
  const patGlow = i => (i === patPhase ? A.p(i === 3 ? 'both' : patGlowKey[i], 0.3) : 0)
  // the place-value rings (b5)
  const placeRing = (i, key) => {
    const k = b === 5 ? A.p(key, 0.3) * (A.on('p00') ? fo(A, 'p00', 0.4) : 1) : 0
    if (k <= 0.001) return null
    const c = g.cells[i]
    const py = c.y - g.placeDy - g.placeS * 0.35
    return <ellipse key={key} cx={c.x + c.w / 2} cy={py} rx={g.placeS * 1.25} ry={g.placeS * 0.85} fill="none" stroke={PRI} strokeWidth="2.6" opacity={k} />
  }
  // the table (b6)
  const tabRows = [['.0 /26', '.1 – .62', '.63'], ['.64 /26', '.65 – .126', '.127'], ['.128 /26', '.129 – .190', '.191'], ['.192 /26', '.193 – .254', '.255']]
  const TCOLS = P ? [{ x: 40, mono: true, s: 19 }, { x: 196, mono: true, s: 19 }, { x: 400, mono: true, s: 19 }] : [{ x: 80, mono: true }, { x: 330, mono: true }, { x: 640, mono: true }]
  const TY = P ? [232, 258, 284, 310] : [250, 290, 330, 370]
  const ringK = key => (b === 6 ? A.p(key, 0.3) * (1 - clamp((A.since(key) - 2.2) / 0.4)) : 0)
  const tableRows = tabRows.map((r, i) => ({
    y: TY[i], o: i === 0 ? A.p('one', 0.3) : A.p('three', 0.4, (i - 1) * 0.6),
    cells: r.map((t, ci) => ({ t, p: i === 0 ? tp(A, 'one', r.join('   '), ci * 0.25) : 1, ring: i === 0 ? ringK(['names', 'usable', 'broadcast'][ci]) : 0 })),
  }))
  return (
    <g>
      {/* tiles */}
      {glowR(tg.tiles[0].x, tg.tiles[0].y, tg.tiles[3].x + tg.T.w - tg.tiles[0].x, tg.T.h, emptyPulse, 8, PRI)}
      <AddrTiles P={P} {...TL} octets={octets} tileO={typedK} prefix={prefixTxt} prefixO={A.p('twentyfour', 0.3)} netBits={netBits}
        mask={['255', '255', '255', '192']} maskP={[A.p('m1', 0.3), A.p('m2', 0.3), A.p('m3', 0.3), A.p('m192', 0.3)]} maskAmber={A.on('m192') ? [3] : []} />
      {burst(A, 'twentyfour', tg.pill.x + tg.pill.w / 2, tg.y, 24)}
      {burst(A, 'net', tg.pill.x + tg.pill.w / 2, tg.y, 24)}
      <Txt x={tg.pill.x + tg.pill.w / 2} y={tg.top - 8} s={19} w={800} fill={WARN} o={pk(A, 'net', 1.8)}>+2</Txt>
      {ruleO > 0.001 && <line x1={ruleX} y1={tg.top - 10} x2={ruleX} y2={tg.bottom + 10} stroke={WARN} strokeWidth="4" strokeLinecap="round" opacity={ruleO} />}
      {/* "on paper" */}
      {!P
        ? <g opacity={A.p('paper', 0.3) * fo(A, 'octet', 0.4)}><TagPill x={760} y={tg.y - 10} anchor="start" text="on paper" dash /><Txt x={760} y={tg.y + 28} s={19} w={700} anchor="start" fill={SEC} o={A.p('stays', 0.3)}>{typ('real: one /24', tp(A, 'stays', 'real: one /24'))}</Txt></g>
        : <TopChip text={A.on('stays') ? 'on paper · real: one /24' : 'on paper'} o={A.p('paper', 0.3) * fo(A, 'octet', 0.4)} />}
      {/* the tile dropping into the row */}
      {dropK > 0.001 && dropK < 0.999 && (() => { const t3 = tg.tiles[3]; const cx = mix(t3.cx, (g.x0 + g.x1) / 2, dropK), cy = mix(tg.y, (g.y0 + g.y1) / 2, dropK); return <g opacity={1 - dropK * 0.6}><rect x={cx - tg.T.w / 2} y={cy - tg.T.h / 2} width={tg.T.w} height={tg.T.h} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" /><Txt x={cx} y={cy + 10} s={tg.T.font} w={800} mono>0</Txt></g> })()}
      {/* the octet row */}
      <g opacity={cellsO}>
        <BitCells P={P} geo={g} bits={bits} typeP={A.p('octet', 0.5, 0.5, lin)} state={state} netTo={2 * A.p('borrow', 0.4, 0.8)} borrow={[0, 2, A.p('borrow', 0.4, 0.8)]}
          place={A.p('octet', 0.4, 0.6)} placeHi={b === 5 && A.on('bb5') ? [0, 1] : []} pulse={b === 1 ? A.p('eight', 0.8, 0, lin) : 0} brackets={[hostBr, numBr]} o={rowO} />
        {A.on('borrow') && <MaskLineLite g={g} k={2 * bp} o={A.p('borrow', 0.2) * fo(A, 'start', 0.4)} />}
        {placeRing(0, 'pl128')}{placeRing(1, 'pl64')}
      </g>
      {/* the pattern list */}
      {b >= 2 && listO > 0.001 && (
        <g opacity={listO * restO}>
          {PATTERNS.map((pt, i) => {
            const t = `${pt} xxxxxx = ${i}`
            const k = A.p('cnt', 0.35, i * 0.7, lin)
            if (k <= 0.001) return null
            const tx = LX, ty = LY[i]
            return <g key={i}>{glowR(tx - 6, ty - ls - 2, tw(t, ls, 0.6) + 12, ls + 9, curRow === i ? 1 : 0, 6)}<Txt x={tx} y={ty} s={ls} w={800} mono anchor="start">{typ(t, k)}</Txt></g>
          })}
          {!P && <TagPill x={500} y={LY[1] - 7} anchor="start" text={tagTxt} o={tagO} warn={A.on('doubles') && !A.on('formula')} />}
        </g>
      )}
      {P && b === 2 && <TopChip text={tagTxt} o={tagO} warn={A.on('doubles') && !A.on('formula')} />}
      {/* the formula lane */}
      {b >= 2 && (
        <g opacity={formO * restO}>
          {glowR(FX + tw(f1, P ? 22 : 24, 0.56) - 20, FY[0] - (P ? 22 : 24), 20, (P ? 22 : 24) + 6, pk(A, 'where', 1.6), 6)}
          <Txt x={FX} y={FY[0]} s={P ? 22 : 24} w={800} anchor="start" o={A.p('formula', 0.3)}>{typ(f1, tp(A, 'formula', f1))}</Txt>
          <Txt x={FX} y={FY[1]} s={19} w={600} anchor="start" fill={SEC} o={A.p('bdef', 0.3)}>{typ('b = bits borrowed', tp(A, 'bdef', 'b = bits borrowed'))}</Txt>
          <Txt x={FX} y={FY[2]} s={19} w={800} anchor="start" o={A.p('sixtyfour', 0.3)}>{typ(f3txt, A.on('sixtytwo') ? mix(f3a.length / f3.length, 1, tp(A, 'sixtytwo', f3)) : tp(A, 'sixtyfour', f3a))}</Txt>
          {knowK > 0.001 && <TagPill P={P} x={(P ? 400 : 790) + 50 * (1 - knowK)} y={P ? 404 : 318} text={`hosts = ${pow(2, 'h')} − 2`} o={Math.min(1, knowK * 3)} />}
        </g>
      )}
      {/* block size (b4) and the sum (b5) */}
      {blockO > 0.001 && <TagPill x={FX} y={FY[0] - 7} anchor="start" text={blockTxt} s={P ? 21 : 22} mono o={blockO} glow={pk(A, 'eq64', 1.4)} />}
      {!P && <Txt x={690} y={310} s={21} w={800} anchor="start" mono o={A.p('p11', 0.3) * restO}>{typ('128 + 64 = 192', tp(A, 'p11', '128 + 64 = 192'))}</Txt>}
      {P && <TopChip text="128 + 64 = 192" o={A.p('p11', 0.3) * fo(A, 'p11', 0.4, 2.5)} />}
      {/* the bar */}
      {barO > 0.001 && (
        <g opacity={barO}>
          <PlanBar P={P} at={at} thick={thick} block={64} ticks={A.p('seg0', 0.6, 0, lin) * fo(A, 'rest', 0.4)} labels={P ? 'none' : 'auto'} segs={segs} />
          {segCues.map((k, i) => {
            const o = patLabK(i)
            if (o <= 0.001) return null
            const x = (BG.xOf(i * 64) + BG.xOf(i * 64 + 64)) / 2
            const gl = patGlow(i)
            return <g key={k} opacity={o}>{glowR(x - 16, 418 - 19, 32, 26, gl, 6)}<Txt x={x} y={418} s={19} w={800} mono fill={gl > 0.3 ? PRI : SEC}>{PATTERNS[i]}</Txt><line x1={x} y1={421} x2={x} y2={BG.top - 1} stroke={SEC} strokeWidth="1.6" strokeDasharray="3 3" /></g>
          })}
        </g>
      )}
      {/* b5 leaders from the borrowed cells to the lit pattern */}
      {b === 5 && [0, 1, 2, 3].map(i => {
        const k = patGlow(i)
        if (k <= 0.001) return null
        const cx = (g.cells[0].x + g.cells[1].x + g.cells[1].w) / 2
        const x = (BG.xOf(i * 64) + BG.xOf(i * 64 + 64)) / 2
        return <Leader key={i} pts={[[cx, g.y1 + (P ? 42 : 46)], [x, 398]]} o={k * restO} c={WARN} w={2.2} dash="6 4" />
      })}
      {/* the table */}
      {b === 6 && <MiniTable headerY={P ? 200 : 214} s={P ? 19 : 20} hs={P ? 19 : 20} cols={TCOLS}
        headers={(P ? ['Subnet', 'Usable', 'Broadcast'] : ['Subnet (network)', 'Usable', 'Broadcast']).map(text => ({ text, o: A.p('rest', 0.4, 0.3) }))} rows={tableRows} />}
    </g>
  )
}
// the amber network | host line on a big8 row (MaskLine without its brackets)
function MaskLineLite({ g, k, o = 1 }) {
  if (o <= 0.001) return null
  const B = g.boundary(k)
  return <line x1={B[0]} y1={B[1] - 12} x2={B[0]} y2={B[2] + 12} stroke={WARN} strokeWidth="4.5" strokeLinecap="round" opacity={o} />
}

// ====================================================================================================================
// size-two (scene two-questions)
// ====================================================================================================================
function SizeTwo({ A, P }) {
  const b = A.b
  const cards = P ? [{ x0: 24, x1: 516, y0: 84, y1: 300 }, { x0: 24, x1: 516, y0: 316, y1: 532 }] : [{ x0: 40, x1: 460, y0: 90, y1: 350 }, { x0: 500, x1: 920, y0: 90, y1: 350 }]
  const sideK = A.p('side', 0.6, 0, easeInOut)
  const brightK = A.p('two', 0.4)
  const qs = 21
  const fadeQ = 1 - sideK
  const Q = [
    { l1: 'At least 50 hosts per subnet.', l2: 'Which mask?', k1: 'first', k2: 'mask' },
    { l1: 'Split a /24 into 5 subnets.', l2: 'Which prefix?', k1: 'other', k2: 'other' },
  ]
  const lad = (i, y) => (P ? { x: 44, y: cards[i].y0 + 92, w: 230, pitch: 34 } : { x: cards[i].x0 + 20, y: cards[i].y0 + 100, w: 220, pitch: 36 })
  const resY = i => (P ? [cards[i].y0 + 126, cards[i].y0 + 160] : [304, 334])
  const resX = i => (P ? 500 : cards[i].x0 + 20)
  const resAnchor = P ? 'end' : 'start'
  // Q1 ladder
  const l1 = lad(0), l2 = lad(1)
  const q1rows = [{ n: 5, val: '30', ok: false, tag: P ? null : 'too few', p: A.p('five', 0.4) }, { n: 6, val: '62', ok: true, p: A.p('six', 0.4) }]
  const q2rows = [{ n: 2, val: '4', ok: false, tag: P ? null : 'one short', p: A.p('two3', 0.4) }, { n: 3, val: '8', ok: true, p: A.p('three', 0.4) }]
  const r1 = A.on('twentysix') ? '32 − 6 = /26' : '32 − 6'
  const r2 = A.on('twentyseven') ? '24 + 3 = /27' : '24 + 3'
  // b4 bars and strip
  const barsO = fo(A, 'bor4', 0.5)
  const stripK = A.p('bor4', 0.5, 0.2)
  const e4 = A.since('eight4')
  const phase2 = Number.isFinite(e4) && e4 >= 0.35
  const k2 = phase2 ? 26 + clamp((e4 - 0.35) / 0.3) - clamp((e4 - 0.8) / 0.3) : 26
  const five2 = A.on('five2')
  return (
    <g>
      {/* the two cards */}
      {cards.map((c, i) => {
        const y0 = mix(c.y0, P ? c.y0 + 100 : 270, sideK)
        const co = i === 0 ? mix(0.35, 1, A.p('first', 0.4)) : A.p('other', 0.3)
        if (co <= 0.001) return null
        return (
          <g key={i} opacity={co}>
            <rect x={c.x0} y={y0} width={c.x1 - c.x0} height={c.y1 - y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          </g>
        )
      })}
      <Txt x={P ? 270 : 480} y={P ? 62 : 62} s={22} w={800} o={brightK * fo(A, 'host', 0.4)}>{typ('Two sizing questions', tp(A, 'two', 'Two sizing questions'))}</Txt>
      {/* questions */}
      {Q.map((q, i) => {
        const c = cards[i]
        const t1 = tp(A, q.k1, q.l1), t2 = tp(A, q.k2, q.l2, i === 1 ? 1.4 : 0)
        const x = c.x0 + 20, y1 = c.y0 + (P ? 32 : 34), y2 = c.y0 + (P ? 58 : 60)
        if (i === 1) {
          const s1 = typ(q.l1, t1)
          const k = s1.indexOf('5')
          return (
            <g key={i} opacity={fadeQ}>
              {five2 && k >= 0 && glowR(x + tw('Split a /24 into ', qs, 0.52) - 3, y1 - qs, 18, qs + 6, pk(A, 'five2', 1.4), 5)}
              <text x={x} y={y1} fontSize={qs} fontWeight={800} fill={PRI}>{k >= 0 ? <>{s1.slice(0, k)}<tspan fill={five2 ? WARN : PRI}>5</tspan>{s1.slice(k + 1)}</> : s1}</text>
              <Txt x={x} y={y2} s={qs} w={800} anchor="start" o={A.p(q.k2, 0.3, 1.4)}>{typ(q.l2, t2)}</Txt>
            </g>
          )
        }
        return <g key={i} opacity={fadeQ}><Txt x={x} y={y1} s={qs} w={800} anchor="start">{typ(q.l1, t1)}</Txt><Txt x={x} y={y2} s={qs} w={800} anchor="start">{typ(q.l2, t2)}</Txt></g>
      })}
      {/* ladders */}
      <g opacity={fadeQ}>
        {A.on('smallest') && !A.on('five') && <rect x={l1.x - 8} y={l1.y + 30 - 24} width={l1.w} height={32} rx="6" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" opacity={A.p('smallest', 0.3)} />}
        <PowLadder P={P} x={l1.x} y={l1.y} w={l1.w} pitch={l1.pitch} need={50} needO={A.p('fifty', 0.3)} headerO={A.p('host', 0.3)} rows={q1rows} />
        {A.on('borrow') && !A.on('two3') && <rect x={l2.x - 8} y={l2.y + 30 - 24} width={l2.w} height={32} rx="6" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" opacity={A.p('borrow', 0.3)} />}
        <PowLadder P={P} mode="subnets" x={l2.x} y={l2.y} w={l2.w} pitch={l2.pitch} headerO={A.p('borrow', 0.3)} rows={q2rows} />
      </g>
      {/* results */}
      {[0, 1].map(i => {
        const [ry, my] = resY(i)
        const key = i === 0 ? 'means' : 'plus'
        const fin = i === 0 ? 'twentysix' : 'twentyseven'
        const r = i === 0 ? r1 : r2
        const mask = i === 0 ? '255.255.255.192' : '255.255.255.224'
        const x = resX(i)
        const tx = x + (resAnchor === 'end' ? 0 : 0)
        return (
          <g key={i}>
            {i === 1 && <TagPill x={x} anchor={resAnchor} y={ry - 8} text="/?" dash o={A.p('which', 0.3) * fo(A, 'plus', 0.3)} />}
            <Txt x={tx} y={ry} s={P ? 22 : 24} w={800} mono anchor={resAnchor} o={A.p(key, 0.3)}>{typ(r, A.on(fin) ? 1 : tp(A, key, r))}</Txt>
            <Txt x={tx} y={my} s={P ? 19 : 20} w={700} mono anchor={resAnchor} fill={SEC} o={A.p(fin, 0.3, 0.3)}>{typ(mask, tp(A, fin, mask, 0.3))}</Txt>
            {burst(A, fin, resAnchor === 'end' ? x - 30 : x + tw(r, 24, 0.6) - 30, ry - 9, 24, OK)}
          </g>
        )
      })}
      <Txt x={P ? 500 : 900} y={P ? 506 : 304} s={19} w={800} anchor="end" o={A.p('spare', 0.3) * fadeQ}>{typ('8 − 5 = 3 spare', tp(A, 'spare', '8 − 5 = 3 spare'))}</Txt>
      {/* the double arrow */}
      {(() => { const o = A.p('other', 0.3) * fadeQ; if (o <= 0.001) return null; const [x1, y1, x2, y2] = P ? [500, 292, 500, 324] : [464, 210, 496, 210]; const a = Math.atan2(y2 - y1, x2 - x1), hx = 8 * Math.cos(a), hy = 8 * Math.sin(a); return <g opacity={o} stroke={PRI} strokeWidth="3" strokeLinecap="round" fill="none"><line x1={x1} y1={y1} x2={x2} y2={y2} /><path d={`M ${x1 + hx - hy} ${y1 + hy + hx} L ${x1} ${y1} L ${x1 + hx + hy} ${y1 + hy - hx}`} /><path d={`M ${x2 - hx - hy} ${y2 - hy + hx} L ${x2} ${y2} L ${x2 - hx + hy} ${y2 - hy - hx}`} /></g> })()}
      {/* praise */}
      {P ? <TopChip text="subnets → borrow bits ✓" o={A.p('instinct', 0.3) * fo(A, 'instinct', 0.4, 2.5)} />
        : <g opacity={A.p('counted', 0.3) * fo(A, 'side', 0.3)}><TagPill x={710} y={372} text={A.on('instinct') ? 'subnets → borrow bits ✓' : ''} minW={240} dash={!A.on('instinct')} p={tp(A, 'instinct', 'subnets → borrow bits ✓')} /></g>}
      {/* b4: two bars → one strip */}
      {b === 4 && (
        <g>
          <g opacity={barsO}>
            {(A.on('eight')) && <SplitBarLite P={P} at={P ? { x0: 44, x1: 496, y: 524 } : { x0: 500, x1: 920, y: 432 }} thick={P ? 36 : 40} n={8} p={A.p('eight', 0.8, 0, lin)} label="30" />}
            {(A.on('four')) && <SplitBarLite P={P} at={P ? { x0: 44, x1: 496, y: 292 } : { x0: 40, x1: 460, y: 432 }} thick={P ? 36 : 40} n={4} p={A.p('four', 0.6, 0, lin)} label="62" />}
          </g>
          {P ? <TopChip text="subnets ↑ · hosts ↓" o={A.p('fewer', 0.3)} />
            : <g opacity={A.p('fewer', 0.3)}><Seesaw x={360} y={372} /><Txt x={392} y={378} s={20} w={800} anchor="start">subnets ↑ · hosts ↓</Txt></g>}
          {stripK > 0.001 && <BitStrip P={P} layout={P ? 'row' : undefined} y={P ? 580 : 444} fill={24} brackets="none" o={stripK}
            dividers={[{ k: 24 }, ...(phase2 ? [{ k: k2 }] : [])]}
            outline={[{ from: 24, to: 32, tag: P ? '' : '8 host bits = b + h', o: A.p('eight4', 0.3) }]}
            shade={phase2 ? [{ from: 24, to: Math.round(k2) }] : []} />}
          {P && <Txt x={270} y={626} s={19} w={800} o={A.p('eight4', 0.3) * stripK}>8 host bits = b + h</Txt>}
          {stripK > 0.001 && phase2 && (() => { const bg = bitStripGeo(P, { layout: P ? 'row' : undefined, y: P ? 580 : 444 }); const kk = Math.round(k2); const mid = (a, c) => (bg.boxes[a].x + bg.boxes[c - 1].x + bg.boxes[c - 1].w) / 2; return <g opacity={A.p('eight4', 0.3, 0.35)}><Txt x={mid(24, kk)} y={bg.boxes[0].y - 10} s={19} w={800}>b</Txt><Txt x={mid(kk, 32)} y={bg.boxes[0].y - 10} s={19} w={800}>h</Txt></g> })()}
        </g>
      )}
    </g>
  )
}
// a SplitBar look-alike with one label in every piece (8 × "30" / 4 × "62")
function SplitBarLite({ at, thick, n, p, label }) {
  const w = (at.x1 - at.x0) / n
  return (
    <g data-obj="split bar">
      <rect x={at.x0} y={at.y - thick} width={at.x1 - at.x0} height={thick} rx="6" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {Array.from({ length: n }, (_, i) => {
        const k = clamp(p * n - i)
        if (k <= 0.001) return null
        return <g key={i} opacity={k}><rect x={at.x0 + i * w + 2} y={at.y - thick + 2} width={w - 4} height={thick - 4} rx="4" fill={NET} stroke={PRI} strokeWidth="1.6" /><Txt x={at.x0 + (i + 0.5) * w} y={at.y - thick / 2 + 7} s={19} w={800}>{label}</Txt></g>
      })}
    </g>
  )
}
function Seesaw({ x, y }) {
  return <g transform={`translate(${x} ${y})`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round"><line x1="-16" y1="-6" x2="16" y2="4" /><path d="M -4 6 L 0 -1 L 4 6 Z" fill={PRI} /><circle cx="-12" cy="-11" r="3.5" fill={PRI} /></g>
}

// ---------- the new building's block bar, as the open drew it (vlsm-why) ----------
function openBar(P) {
  const at = P ? { x0: 44, x1: 496, y: 216 } : { x0: 60, x1: 900, y: 216 }
  const thick = P ? 40 : 46
  return { at, thick, G: blockGeo({ P, at, thick, outline: true }) }
}

// ====================================================================================================================
// vlsm-why (scene vlsm-why)
// ====================================================================================================================
function VlsmWhy({ A, P }) {
  const b = A.b
  const { at, thick, G } = openBar(P)
  const X = v => G.xOf(v)
  const slide = A.p('back', 0.8, 0, easeInOut)
  const base = needGeo(P)
  const NG = { ...base, xy: base.xy.map(([x, y], i) => (P ? [mix(x, i % 2 ? 270 : 44, slide), mix(y, i >= 2 ? 322 : y, slide)] : [mix(x, 60 + i * 190, slide), y])) }
  const trapO = A.p('mix', 0.3) * fo(A, 'method', 0.4)
  const rowsO = A.p('staff', 0.4) * fo(A, 'method', 0.4)
  const pillsO = A.p('own', 0.3) * fo(A, 'method', 0.4)
  const flashK = pk(A, 'equalsized', 2.2)
  const scaleK = A.p('size', 0.8, 0, easeInOut)
  const ppu = 1.6
  // small BitCells rows (b1)
  const gs = P ? [bitGeo(P, { mode: 'row8', x: 110, y: 440, cell: 40, cellH: 40 }), bitGeo(P, { mode: 'row8', x: 110, y: 548, cell: 40, cellH: 40 })] : [bitGeo(P, { mode: 'row8', x: 120, y: 420, cell: 40, cellH: 40 }), bitGeo(P, { mode: 'row8', x: 540, y: 420, cell: 40, cellH: 40 })]
  const rowDefs = [{ key: 'staff', k: 1, label: 'Staff · /25', br: '7 host bits · big' }, { key: 'link', k: 6, label: 'Link · /30', br: '2 host bits · tiny' }]
  // the method card
  const steps = [
    { n: 1, text: 'list the needs', pn: A.p('one', 0.3), p: tp(A, 'one', 'list the needs') },
    { n: 2, text: 'sort largest first', pn: A.p('sort', 0.3), p: tp(A, 'sort', 'sort largest first') },
    { n: 3, text: P ? 'smallest that fits, + 1 router' : 'smallest subnet that fits, + 1 router', pn: A.p('three', 0.3), p: A.on('routers') ? mix(25 / 37, 1, tp(A, 'routers', ', + 1 router')) : (25 / 37) * tp(A, 'smallest', 'smallest subnet that fits') },
    { n: 4, text: 'back to back from .0', pn: A.p('four4', 0.3), p: tp(A, 'four4', 'back to back from .0') },
  ]
  if (P) steps[2].p = A.on('routers') ? mix(18 / 30, 1, tp(A, 'routers', ', + 1 router')) : (18 / 30) * tp(A, 'smallest', 'smallest that fits')
  const methodO = A.p('method', 0.4, 0.3)
  const dockO = P ? 1 - trapO : 1
  return (
    <g>
      <DockChip P={P} text={WB_DECK_17B[0].dock} p={A.p('danas', 0.5)} o={A.p('danas', 0.3) * dockO} x={P ? undefined : mix(300, 40, A.p('danas', 0.5, 0, easeInOut))} />
      {/* title */}
      <Txt x={P ? 270 : 480} y={96} s={30} w={900} o={A.p('vlsm', 0.3)}>VLSM</Txt>
      <Txt x={P ? 270 : 480} y={P ? 128 : 126} s={P ? 20 : 21} w={700} fill={SEC} o={A.p('variable', 0.3)}>{typ('Variable Length Subnet Mask', tp(A, 'variable', 'Variable Length Subnet Mask'))}</Txt>
      {/* the bar */}
      <PlanBar P={P} at={at} thick={thick} segs={[{ from: 0, to: 256, o: 1 - flashK * 0.8 }, ...(flashK > 0.001 ? [0, 1, 2, 3].map(i => ({ from: i * 64, to: i * 64 + 64, kind: 'ghost', o: flashK })) : [])]} />
      {scaleMarks(P, G, P ? [0, 128, 256] : [0, 64, 128, 192, 256], P ? 164 : 158)}
      <Lt x={(X(0) + X(256)) / 2} y={G.top + thick / 2 + 7} s={P ? 19 : 20} w={800} o={1 - flashK}>172.16.40.0 – .255 · 256 addresses</Lt>
      {flashK > 0.001 && <g opacity={flashK}><Hatch x={X(64)} y={G.top - 6} w={X(100) - X(64)} h={thick + 12} c={WARN} outline={WARN} /><rect x={X(0)} y={G.top - 6} width={X(100) - X(0)} height={thick + 12} rx="6" fill="none" stroke={PRI} strokeWidth="3" /><Mark kind="no" x={X(100)} y={G.top - 6} s={0.8} /></g>}
      {glowR(X(0) - 6, G.top, 14, thick, pk(A, 'block', 1.2), 4)}
      {/* need cards */}
      {NEEDS.map((n, i) => {
        const [x, y] = NG.xy[i]
        const pill = { x: P ? x + NG.w - 30 : x + NG.w - 30, y: P ? y + 20 : 254 }
        const chip = P ? (i === 3 ? '= 2' : '+1') : i === 3 ? '= 2 routers' : '+1 router'
        return (
          <g key={i}>
            <NeedCard G={NG} i={i} name={n.name} num={n.num} hi={pk(A, 'sized', 0.8, i * 0.2)}>
              {/* the to-scale bar: phone right of the number, desktop under it */}
              {(() => {
                const w = Math.max(3, n.hosts * (P ? ppu : 1.2)) * scaleK
                const bx = x + 60, by = y + (P ? 38 : 40)
                return scaleK > 0.001 && <g><rect x={bx} y={by} width={w} height={12} rx="2" fill={NET} stroke={PRI} strokeWidth="1.6" />{i === 3 && <Txt x={bx + 12} y={by + 11} s={19} w={800} anchor="start" mono o={scaleK}>2</Txt>}</g>
              })()}
            </NeedCard>
            <TagPill x={pill.x} y={pill.y} text="/?" dash o={pillsO} glow={pk(A, 'sized', 0.8, i * 0.2)} />
            <TagPill x={P ? x + NG.w - 30 : x + NG.w / 2} y={P ? y + 20 : 254} text={chip} o={A.p('routers', 0.3, i * 0.15)} />
          </g>
        )
      })}
      {/* trap + the two small rows */}
      {P ? <TopChip text="bigger /n = smaller subnet" warn o={trapO} /> : <TagPill x={480} y={370} text="bigger /n = smaller subnet" warn o={trapO} />}
      {rowDefs.map((r, j) => {
        const o = A.p(r.key, 0.4) * rowsO
        if (o <= 0.001) return null
        const g = gs[j]
        return (
          <g key={r.key} opacity={o}>
            <Txt x={g.x0} y={g.y0 - 14} s={19} w={800} anchor="start">{r.label}</Txt>
            <BitCells P={P} geo={g} bits={'        '} netTo={r.k} brackets={[{ from: r.k, to: 8, text: r.br }]} />
            <MaskLineLite g={g} k={r.k} />
          </g>
        )
      })}
      {/* "already largest first" */}
      <TagPill x={P ? 270 : 480} y={P ? 408 : 254} text="✓ already largest first" o={A.p('sort', 0.3, 0.6) * fo(A, 'three', 0.4)} />
      {/* the method card */}
      <StepList P={P} numStyle="dot" o={methodO} box={P ? { x0: 24, x1: 516, y0: 420, y1: 620 } : { x0: 60, x1: 900, y0: 370, y1: 510 }} lines={P ? [450, 490, 530, 570] : [396, 426, 456, 486]} x={P ? 44 : 84} steps={steps} />
    </g>
  )
}

// ====================================================================================================================
// vlsm-build (scene vlsm-build)
// ====================================================================================================================
const PLAN = [
  { key: 'staff', name: 'Staff', from: 0, to: 128, pre: '/25', hosts: '101', cap: '126', sub: '.0', use: '.1 – .126', bc: '.127', label: 'Staff /25' },
  { key: 'exam', name: 'Exam rooms', from: 128, to: 192, pre: '/26', hosts: '51', cap: '62', sub: '.128', use: '.129 – .190', bc: '.191', label: 'Exam /26' },
  { key: 'lab', name: 'Lab equipment', from: 192, to: 224, pre: '/27', hosts: '21', cap: '30', sub: '.192', use: '.193 – .222', bc: '.223', label: 'Lab /27' },
  { key: 'link', name: 'Link to clinic', from: 224, to: 228, pre: '/30', hosts: '2', cap: '2', sub: '.224', use: '.225 – .226', bc: '.227', label: 'Link /30' },
]
function VlsmBuild({ A, P }) {
  const b = A.b
  // ---- segment draw progress
  const segP = [
    A.p('zero', 0.2) * (A.on('twentyeight') ? 1 : 0.04) + 0 * 1,
    0, 0, 0,
  ]
  segP[0] = A.on('twentyeight') ? A.p('twentyeight', 1.0, 0, easeInOut) : A.on('zero') ? 0.06 : 0
  segP[1] = A.on('sixtyfour') ? A.p('sixtyfour', 0.9, 0, easeInOut) : A.on('s128') ? 0.06 : 0
  segP[2] = A.on('twentythree') ? A.p('twentythree', 0.8, 0, easeInOut) : A.on('ninetytwo') ? 0.08 : 0
  segP[3] = A.p('four', 0.5)
  const freeK = A.p('left', 0.6)
  const segHi = i => Math.max(pk(A, 'fit', 0.7, i * 0.3), A.on('build') && !A.on('lab21') ? 0.5 * pk(A, 'build', 1.4) : 0, i < 3 ? pk(A, 'rooms', 1.6, i * 0.2) : 0)
  const paper = A.p('paper', 0.4)
  const tableO = mix(1, 0.35, A.p('lab21', 0.4))
  // table cells
  const cell = (t, key, o = 1) => ({ t, o: A.p(key, 0.3) * o, p: tp(A, key, t) })
  const hostsTxt = A.on('h101') ? '101' : A.on('router') ? '100 + 1' : '100'
  const rows = [
    { y: 302, slot: A.p('tog0', 0.3) * fo(A, 'staff', 0.3), o: 1, cells: [cell('Staff', 'staff'), { t: hostsTxt, o: A.p('staff', 0.3, 0.3) }, cell('/25 (126)', 'twentyfive'), cell('.0', 'twentyseven'), cell('.1 – .126', 'broadcast'), cell('.127', 'twentyseven')] },
    { y: 342, cells: [cell('Exam rooms', 'exam'), cell('51', 'fiftyone'), cell('/26 (62)', 'p62'), cell('.128', 'ninetyone'), cell('.129 – .190', 'ninetyone'), cell('.191', 'ninetyone')] },
    { y: 382, cells: [cell('Lab equipment', 'lab'), cell('21', 'twentyone'), cell('/27 (30)', 'thirty'), cell('.192', 'twentythree'), cell('.193 – .222', 'twentythree'), cell('.223', 'twentythree')] },
    { y: 422, cells: [cell('Link to clinic', 'link'), cell('2', 'routers'), cell('/30 (2)', 'p30'), cell('.224', 'e227'), cell('.225 – .226', 'e227'), cell('.227', 'e227')] },
    { y: 462, o: fo(A, 'lab21', 0.3), cells: [{ t: 'free', o: A.p('fiftyfive', 0.3), c: SEC }, null, null, { t: '.228 – .255', o: A.p('fiftyfive', 0.3), p: tp(A, 'fiftyfive', '.228 – .255') }] },
  ]
  // prefix cells glow in turn (b6 «VLSM»)
  rows.slice(0, 4).forEach((r, i) => { if (r.cells[2]) r.cells[2].glow = pk(A, 'vlsm', 0.8, i * 0.35) })
  const ladderO = A.p('sixtytwo', 0.3) * fo(A, 'twentyfive', 0.4)
  const l1 = `h 6 → 62 ✕`, l2 = A.on('fits') ? 'h 7 → 126 ✓' : 'h 7 →'
  const dockDone = A.on('grow')
  const dockO = 1
  const equalO = pk(A, 'equal', 2.6)
  if (!P) {
    const at = { x0: 60, x1: 900, y: 166 }, thick = 46
    const G = blockGeo({ P, at, thick, outline: true })
    const X = v => G.xOf(v)
    const segs = PLAN.map((s, i) => ({ from: s.from, to: s.to, p: segP[i], label: i < 3 ? s.label : undefined, hi: segHi(i) }))
    segs.push({ from: 228, to: 256, kind: 'free', o: freeK, label: A.on('addresses') ? '28 free' : 'free', hi: A.on('together') ? 0.5 * pk(A, 'together', 1.6) + 0 : 0 })
    const linkX = (X(224) + X(228)) / 2
    return (
      <g>
        <DockChip P={P} text={dockDone ? WB_DECK_17B[0].dockDone : WB_DECK_17B[0].dock} mark={dockDone ? 'done' : 'open'} o={dockO} hi={pk(A, 'grow', 1.4)} />
        {burst(A, 'grow', 60, 47, 18, OK)}
        <TagPill x={920} y={48} anchor="end" text="halves ✕ · quarters ✕" o={equalO} />
        <Txt x={60} y={84} s={20} w={800} anchor="start" mono o={1}>172.16.40.</Txt>
        {glowR(56, 66, 120, 24, pk(A, 'pre0', 1.4), 6)}
        <PlanBar P={P} at={at} thick={thick} segs={segs} />
        {[[0, null], [256, null], [128, 'twentyeight'], [192, 'ninetyone'], [224, 'twentythree']].map(([v, k]) => <g key={v}>{scaleMarks(P, G, [v], 108, k ? A.p(k, 0.3) : 1)}</g>)}
        {glowR(X(0) - 6, G.top, 14, thick, pk(A, 'starts', 1.2), 4)}
        {/* the link's label in lane 1, with its leader */}
        {segP[3] > 0.99 && <g><Leader pts={[[linkX, G.y + 2], [linkX, 180]]} /><Lt x={linkX} y={196} s={19} w={800}>{A.on('paper') ? 'Link /30 · on paper' : 'Link /30'}</Lt></g>}
        {paper > 0.001 && <rect x={X(224)} y={G.top - 4} width={X(228) - X(224)} height={thick + 8} rx="3" fill="var(--background)" stroke={PRI} strokeWidth="2.4" strokeDasharray="4 3" opacity={paper} />}
                {/* the router's first address */}
        <g opacity={A.p('rtr', 0.3)}><g transform={`translate(${X(0) + 22} ${G.top + thick / 2}) scale(0.62)`}><circle r="16" fill="var(--surface)" /><Glyph kind="router" c={PRI} /></g><Txt x={X(0) + 44} y={G.top + thick / 2 + 7} s={19} w={800} anchor="start" mono>.1</Txt></g>
        {/* segment outlines glow on «build» */}
        {A.on('build') && PLAN.map((s, i) => <rect key={i} x={X(s.from)} y={G.top} width={X(s.to) - X(s.from)} height={thick} rx="4" fill="none" stroke={PRI} strokeWidth="3" opacity={0.8 * pk(A, 'build', 1.6, i * 0.2)} />)}
        {/* the table */}
        <MiniTable o={tableO} headerY={262} cols={[{ x: 60 }, { x: 236, mono: true }, { x: 330, mono: true }, { x: 468, mono: true }, { x: 586, mono: true }, { x: 790, mono: true }]}
          headers={['Need', 'Hosts', 'Prefix', 'Subnet', 'Usable', 'Broadcast'].map(text => ({ text, glow: pk(A, 'tog0', 1.2) }))} rows={rows.map(r => ({ ...r, x1: 900 }))} />
        {/* the link row's routers */}
        <g opacity={A.p('routers', 0.3) * tableO}>{[0, 1].map(j => <g key={j} transform={`translate(${262 + j * 26} ${415}) scale(0.5)`}><Glyph kind="router" c={PRI} /></g>)}</g>
        {/* the ladder chip */}
        {ladderO > 0.001 && <g opacity={ladderO}><Txt x={236} y={326} s={19} w={800} anchor="start" mono>{l1}</Txt><Txt x={236} y={350} s={19} w={800} anchor="start" mono o={A.p('seventh', 0.3)}>{typ(l2, A.on('fits') ? 1 : tp(A, 'seventh', l2))}</Txt></g>}
        {/* Lab 21 */}
        <LabStrip P={P} y={450} lab={21} text="Carve the Block" sub="new file · router .1 / .129 / .193" subP={A.p('rtr2', 0.6, 0, lin)} o={A.p('lab21', 0.4)} p={tp(A, 'lab21', 'Lab 21 · Carve the Block')} />
      </g>
    )
  }
  // ---------------- phone: the vertical bar with row text
  const VB = { x0: 34, x1: 82, y0: 120, y1: 632 }
  const Y = v => VB.y0 + v * 2
  const segs = PLAN.map((s, i) => ({ from: s.from, to: s.to, p: segP[i], hi: segHi(i) }))
  segs.push({ from: 228, to: 256, kind: 'free', o: freeK, hi: A.on('together') ? 0.5 * pk(A, 'together', 1.6) : 0 })
  const lowDim = 1
  const line = (x, y, text, o, p = 1, fill = PRI, s = 21, w = 800) => (o > 0.001 ? <Txt x={x} y={y} s={s} w={w} anchor="start" fill={fill} o={o}>{typ(text, p)}</Txt> : null)
  const staff1 = A.on('zero') ? '.0 /25 · Staff' : A.on('twentyfive') ? 'Staff · 101 hosts → /25' : A.on('h101') ? 'Staff · 101 hosts' : A.on('router') ? 'Staff · 100 + 1 router' : 'Staff · 100'
  const exam1 = A.on('s128') ? '.128 /26 · Exam rooms' : A.on('p62') ? 'Exam rooms · 51 → /26 (62)' : A.on('fiftyone') ? 'Exam rooms · 51' : 'Exam rooms'
  const lab1 = A.on('ninetytwo') ? '.192 /27 · Lab' : A.on('thirty') ? 'Lab · 21 → /27 (30)' : A.on('twentyone') ? 'Lab · 21' : 'Lab equipment'
  const freeT = A.on('addresses') ? 'free · .228–.255 · 28' : 'free · .228 – .255'
  const topChip = A.on('paper') ? ['/30: on paper', A.p('paper', 0.3) * fo(A, 'paper', 0.4, 2.5)] : A.on('equal') ? ['halves ✕ · quarters ✕', equalO] : null
  const chipO = topChip ? topChip[1] : 0
  return (
    <g>
      <DockChip P={P} text={dockDone ? WB_DECK_17B[0].dockDone : WB_DECK_17B[0].dock} mark={dockDone ? 'done' : 'open'} o={1 - chipO} hi={pk(A, 'grow', 1.4)} />
      {topChip && <TopChip text={topChip[0]} o={chipO} />}
      <Txt x={100} y={104} s={19} w={800} anchor="start" mono fill={SEC} o={1}>172.16.40.</Txt>
      {glowR(96, 87, 110, 24, pk(A, 'pre0', 1.4), 6)}
      <PlanBar P={P} orient="v" at={VB} segs={segs.map((s, i) => (i >= 3 ? { ...s, o: dflt(s.o) * lowDim } : s))} />
      {glowR(VB.x0, Y(0) - 6, VB.x1 - VB.x0, 12, pk(A, 'starts', 1.2), 4)}
      {paper > 0.001 && <rect x={VB.x0 - 3} y={Y(224)} width={VB.x1 - VB.x0 + 6} height={8} rx="2" fill="var(--background)" stroke={PRI} strokeWidth="2.2" strokeDasharray="4 3" opacity={paper * lowDim} />}
      <g opacity={A.p('rtr', 0.3)}><g transform={`translate(${(VB.x0 + VB.x1) / 2} ${Y(0) + 18}) scale(0.55)`}><circle r="16" fill="var(--surface)" /><Glyph kind="router" c={PRI} /></g></g>
      {/* row text */}
      {line(100, 150, staff1, A.p('staff', 0.3), A.on('zero') ? tp(A, 'zero', staff1) : 1)}
      {line(100, 176, A.on('broadcast') ? '.1–.126 · broadcast .127' : 'broadcast .127', A.p('twentyseven', 0.3), 1, SEC, 19, 600)}
      {line(100, 400, exam1, A.p('exam', 0.3), A.on('s128') ? tp(A, 's128', exam1) : 1)}
      {line(100, 426, '.129–.190 · broadcast .191', A.p('ninetyone', 0.3), tp(A, 'ninetyone', '.129–.190 · broadcast .191'), SEC, 19, 600)}
      {line(100, 528, lab1, A.p('lab', 0.3), A.on('ninetytwo') ? tp(A, 'ninetytwo', lab1) : 1)}
      {line(100, 554, '.193–.222 · broadcast .223', A.p('twentythree', 0.3), tp(A, 'twentythree', '.193–.222 · broadcast .223'), SEC, 19, 600)}
      <g opacity={lowDim}>
        {A.on('link') && <Leader pts={[[VB.x1 + 2, Y(226)], [92, Y(226)], [96, 574]]} o={A.p('four', 0.3)} />}
        {line(100, 580, A.on('four') ? '.224 /30 · Link · broadcast .227' : A.on('p30') ? 'Link · 2 routers → /30' : 'Link · 2 routers', A.p('link', 0.3), 1, PRI, 19, 800)}
        {line(100, 618, freeT, A.p('fiftyfive', 0.3), 1, PRI, 19, 800)}
      </g>
      {/* the ladder chip */}
      {ladderO > 0.001 && <g opacity={ladderO}><Txt x={500} y={204} s={19} w={800} anchor="end" mono>{l1}</Txt><Txt x={500} y={230} s={19} w={800} anchor="end" mono o={A.p('seventh', 0.3)}>{typ(l2, A.on('fits') ? 1 : tp(A, 'seventh', l2))}</Txt></g>}
      <LabStrip P={P} x={196} w={300} y={198} lab={21} text="Carve the Block" sub="router .1 / .129 / .193" subP={A.p('rtr2', 0.6, 0, lin)} o={A.p('lab21', 0.4, 0.3)} p={tp(A, 'lab21', 'Lab 21 · Carve the Block', 0.3)} />
    </g>
  )
}

// ====================================================================================================================
// ParkingLot (boundaries b6–b7): the plan bar redrawn as a parking lot of the same width. Lane markings every 8
// addresses, kerbs at the section edges, one car (a rounded box) per 16 addresses in used sections, the spare end left
// empty with its name under the lot. sections [{ from, to, name, fill 0..1, dx }]; spare { from, to, glow, o }.
// ====================================================================================================================
function ParkingLot({ P, x0, x1, y0, y1, o = 1, sections = [], spare, kerbs = 1, title, titleP = 1 }) {
  if (o <= 0.001) return null
  const ppu = (x1 - x0) / 256
  const X = v => x0 + v * ppu
  const H = y1 - y0
  const marks = []
  for (let v = 8; v < 256; v += 8) marks.push(v)
  const carW = P ? 22 : 30, carH = P ? 15 : 18
  return (
    <g opacity={o} data-obj="parking lot">
      <rect x={x0} y={y0} width={x1 - x0} height={H} rx="8" fill={tint('var(--text-secondary)', 10)} stroke={SEC} strokeWidth="2" />
      {title && <Txt x={x0 + 4} y={y0 - 14} s={P ? 20 : 21} w={800} anchor="start">{typ(title, titleP)}</Txt>}
      {Array.from({ length: 16 }, (_, k) => { const cx = X(k * 16 + 8), cy = y0 + H * 0.66; return <rect key={`sp${k}`} x={cx - carW / 2 - 2} y={cy - carH / 2 - 2} width={carW + 4} height={carH + 4} rx="5" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="4 3" opacity="0.6" /> })}
      {marks.map(v => <g key={v} stroke={SEC} strokeWidth="1.4" opacity="0.6"><line x1={X(v)} y1={y0} x2={X(v)} y2={y0 + 10} /><line x1={X(v)} y1={y1 - 10} x2={X(v)} y2={y1} /></g>)}
      {spare && (spare.glow || 0) > 0.001 && <rect x={X(spare.from)} y={y0 + 2} width={X(spare.to) - X(spare.from)} height={H - 4} rx="4" fill={WARN} opacity={0.3 * spare.glow} />}
      {spare && dflt(spare.o, 1) > 0.001 && (() => {
        const cx = (X(spare.from) + X(spare.to)) / 2
        const ly = y1 + 58
        return <g opacity={clamp(dflt(spare.o, 1))}><Leader pts={[[cx, y1 - 4], [cx, ly - 18]]} /><Lt x={cx} y={ly} s={19} w={800} fill={SEC}>spare</Lt></g>
      })()}
      {sections.map((sc, i) => {
        const dx = sc.dx || 0
        const a = X(sc.from) + dx, b = X(sc.to) + dx
        const n = Math.floor((sc.to - sc.from) / 16)
        const w = n ? (b - a) / n : 0
        const cars = []
        for (let k = 0; k < n; k++) {
          const ck = clamp((sc.fill || 0) * n - k)
          if (ck <= 0.001) continue
          const cx = a + (k + 0.5) * w, cy = y0 + H * 0.66
          cars.push(<rect key={k} x={cx - carW / 2} y={cy - carH / 2} width={carW} height={carH} rx="5" fill={tint('var(--text-primary)', 30)} stroke={PRI} strokeWidth="2" opacity={ck} />)
        }
        const narrow = b - a < 40
        return (
          <g key={i}>
            <g opacity={kerbs}><line x1={a} y1={y0 + 2} x2={a} y2={y1 - 2} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" /><line x1={b} y1={y0 + 2} x2={b} y2={y1 - 2} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" /></g>
            {cars}
            {sc.name && (sc.fill || 0) > 0.001 && (narrow
              ? <g opacity={clamp(sc.fill * 3)}><Leader pts={[[(a + b) / 2, y1 + 2], [(a + b) / 2, y1 + 14]]} /><Lt x={(a + b) / 2} y={y1 + 34} s={19} w={800}>{sc.name}</Lt></g>
              : <Lt x={(a + b) / 2} y={y0 + (P ? 34 : 30)} s={19} w={800} o={clamp(sc.fill * 3)}>{sc.name}</Lt>)}
          </g>
        )
      })}
    </g>
  )
}

// ---------- boundaries b8–b10: the imaging room on the zoomed .192–.256 strip (desktop: bar 1 zoomed; phone: its own strip)
// G = blockGeo of the zoomed strip; L = layout { pillY, lineY: [y1, y2], tickY, chipY240, aboveY }.
function ImagingLayer({ A, P, G, thick, L }) {
  const X = v => G.xOf(v)
  const c28 = A.p('blk8', 0.8, 0, lin)
  const imgV = A.on('at240') ? mix(224, 240, A.p('at240', 0.7, 0, easeInOut)) : A.on('hold9') ? mix(228, 224, A.p('hold9', 0.6, 0, easeInOut)) : 228
  const candO = A.p('mult9', 0.3)
  const placed = A.p('at240', 0.3, 0.7)
  const overlapK = A.on('link9') && !A.on('at240') ? A.p('link9', 0.3) : 0
  const ringK = A.p('st9', 0.3) * fo(A, 'hold9', 0.4)
  const lineO = fo(A, 'twelve', 0.4)
  const twelveK = A.p('twelve', 0.4)
  const els = []
  // the /28 comb (b8 «sixteen»)
  if (c28 > 0.001) {
    const labelled = P ? [192, 224, 240, 256] : [224, 240, 256]
    ;[192, 208, 224, 240, 256].forEach((v, j) => {
      const k = clamp(c28 * 5 - j)
      if (k <= 0.001) return
      const ring = (v === 224 || v === 240) ? pk(A, 'rule10', 1.4) : 0
      els.push(<g key={`t${v}`} opacity={k}>
        {ring > 0.001 && <circle cx={X(v)} cy={G.y + 16} r="15" fill={WARN} opacity={0.35 * ring} />}
        <line x1={X(v)} y1={G.y + 6} x2={X(v)} y2={G.y + 24} stroke={PRI} strokeWidth="2.4" />
        {labelled.includes(v) && <Txt x={X(v)} y={L.tickY} s={19} w={800} mono>{!P && v === 240 && A.on('nx240') ? '' : String(v)}</Txt>}
      </g>)
    })
    // "240 = 15 × 16"
    const k240 = A.p('nx240', 0.3)
    if (k240 > 0.001) {
      const t = '240 = 15 × 16'
      const gl = pk(A, 'nx240', 1.6)
      const cy = P ? L.chipY240 : L.tickY
      els.push(<g key="c240" opacity={k240}>{glowR(X(240) - tw(t, 19, 0.6) / 2 - 4, cy - 18, tw(t, 19, 0.6) + 8, 24, gl, 6)}<Txt x={Math.min(X(240), (P ? 516 : 936) - tw(t, 19, 0.6) / 2)} y={cy} s={19} w={800} mono>{t}</Txt></g>)
    }
  }
  // .228: ring + (desktop) label above
  if (ringK > 0.001) els.push(<g key="r228" opacity={ringK}><ellipse cx={X(228)} cy={G.top + thick / 2} rx="15" ry={thick / 2 + 10} fill="none" stroke={WARN} strokeWidth="3" /></g>)
  // the twelve free addresses (b10)
  if (twelveK > 0.001) {
    els.push(<g key="12g" opacity={twelveK}>{glowR(X(228), G.top, X(240) - X(228), thick, Math.max(0.5, pk(A, 'twelve', 1.2), pk(A, 'free10', 1.2)), 4)}</g>)
    const e239 = A.p('e239', 0.3)
    if (e239 > 0.001) els.push(<g key="239" opacity={e239}><line x1={X(239.5)} y1={G.top - 2} x2={X(239.5)} y2={G.top - 12} stroke={PRI} strokeWidth="2.2" /><Lt x={X(239.5)} y={L.aboveY} s={19} w={800} mono>.239</Lt></g>)
    // three /30 slots
    ;[228, 232, 236].forEach((v, j) => {
      const k = A.p('links', 0.3, j * 0.3)
      if (k <= 0.001) return
      const dim = mix(1, 0.35, A.p('links', 0.6, 1.6))
      const ins = P ? 4 : 6
      els.push(<rect key={`l${v}`} x={X(v) + ins} y={G.top + 4} width={X(v + 4) - X(v) - 2 * ins} height={thick - 8} rx="3" fill="none" stroke={PRI} strokeWidth="2.2" strokeDasharray="4 3" opacity={k * dim} />)
    })
    els.push(<Lt key="12t" x={(X(228) + X(240)) / 2} y={G.top + thick / 2 + 7} s={19} w={800} o={twelveK}>12 free</Lt>)
  }
  // the candidate /28 and the placed room (b9)
  if (candO > 0.001) {
    const a = X(imgV), c = X(imgV + 16)
    els.push(
      <g key="cand" opacity={candO}>
        {overlapK > 0.001 && <Hatch x={X(224)} y={G.top - 6} w={X(228) - X(224)} h={thick + 12} c={WARN} outline={WARN} o={overlapK} />}
        <rect x={a} y={G.top - 6} width={c - a} height={thick + 12} rx="6" fill="none" stroke={placed > 0.5 ? OK : PRI} strokeWidth="3" strokeDasharray={placed > 0.5 ? undefined : '8 5'} />
        {!A.on('at240') && <Mark kind="no" x={(a + c) / 2} y={G.top - 6} s={0.85} o={A.on('hold9') && !A.on('link9') ? 0 : 1} />}
        {placed > 0.001 && <g opacity={placed}><OkMark x={(a + c) / 2} y={G.top - 6} s={0.85} /><Txt x={(a + c) / 2} y={G.top + thick / 2 + 7} s={P ? 19 : 20} w={800}>{A.on('e255') ? (P ? '.240–.255' : 'imaging .240–.255') : (P ? 'imaging' : 'imaging /28')}</Txt></g>}
        {burst(A, 'at240', (a + c) / 2, G.top - 6, 20, OK)}
      </g>,
    )
  }
  // the working lines in the empty lower half (b9)
  const l1 = A.p('mult9', 0.3) * lineO, l2 = A.p('nx240', 0.3) * lineO
  const lx = P ? 270 : 480
  if (l1 > 0.001) els.push(<g key="w1" opacity={l1}><Txt x={lx - 14} y={L.lineY[0]} s={P ? 21 : 22} w={800} mono>228 ÷ 16 = 14.25</Txt><Mark kind="no" x={lx + (P ? 104 : 110)} y={L.lineY[0] - 8} s={0.7} /></g>)
  if (l2 > 0.001) els.push(<g key="w2" opacity={l2}><Txt x={lx - 14} y={L.lineY[1]} s={P ? 21 : 22} w={800} mono>240 ÷ 16 = 15</Txt><OkMark x={lx + (P ? 82 : 88)} y={L.lineY[1] - 8} s={0.7} /></g>)
  return <g>{els}</g>
}
// the pill text over the zoomed strip, b8 «imaging» … b10
function imagingPill(A) {
  if (A.on('links') && !A.on('rule10')) return { text: 'room for small /30 links', key: 'links', fast: true }
  if (A.on('rule10')) return { text: 'boundaries: 224 · 240', key: 'rule10', noType: true }
  if (A.on('twelve')) return null
  if (A.on('nx240')) return { text: 'next multiple of 16: 240', key: 'nx240', fade: 'at240' }
  if (A.on('link9')) return { text: 'overlaps the link', key: 'link9', warn: true }
  if (A.on('hold9')) return { text: 'the /28 it falls in starts at .224', key: 'hold9' }
  if (A.on('mult9')) return { text: '228: not a multiple of 16', key: 'mult9', warn: true }
  if (A.on('st9')) return { text: 'free starts at .228', key: 'st9' }
  if (A.on('imaging')) {
    const t = A.on('blk8') ? 'imaging room · 12 devices + 1 router = 13 → /28 (14) · block 16'
      : A.on('p28') ? 'imaging room · 12 devices + 1 router = 13 → /28 (14)' : A.on('thirteen') ? 'imaging room · 12 devices + 1 router = 13' : A.on('tw8') ? 'imaging room · 12 devices' : 'imaging room'
    const pt = A.on('blk8') ? '13 → /28 · block 16' : A.on('p28') ? '12 + 1 router = 13 → /28' : A.on('thirteen') ? '12 + 1 router = 13' : A.on('tw8') ? 'imaging room · 12 devices' : 'imaging room'
    return { text: t, pText: pt, key: 'imaging', noType: true }
  }
  return null
}

// ====================================================================================================================
// vlsm-bound (scene boundaries)
// ====================================================================================================================
const BOUND_SEGS = [{ from: 0, to: 128, name: 'Staff', label: 'Staff /25' }, { from: 128, to: 192, name: 'Exam', label: 'Exam /26' }, { from: 192, to: 224, name: 'Lab', label: 'Lab /27' }, { from: 224, to: 228, name: 'Link', label: 'Link /30' }]
function VlsmBound({ A, P }) {
  const b = A.b
  // ---- shared timing
  const ruleO = A.p('rule', 0.3) * fo(A, 'later8', 0.4)
  const ruleTxt = 'a subnet starts on a multiple of its block size'
  const flagK = i => A.p('boundary', 0.35, i * 0.25)
  const edgePulse = i => pk(A, 'multiple', 0.8, i * 0.35)
  // combs (b1): one at a time
  const comb = A.on('thirty') ? { every: 4, label: '/30 starts:', sub: 'block 4', p: A.p('thirty', 0.8, 0, lin), glow: pk(A, 'any', 1.4), nums: false }
    : A.on('twentysix') ? { every: 64, label: '/26 starts:', sub: 'block 64', p: A.p('only26', 1.6, 0, lin), glow: pk(A, 'ninetytwo', 1.4), nums: true, pre: A.on('only26') ? 1 : 0 }
      : A.on('twentyfive') ? { every: 128, label: '/25 starts:', sub: A.on('hundred') ? 'block 128' : '', p: A.on('t128') ? 1 : A.on('zero') ? 0.5 : 0, nums: true }
        : null
  const combO = b === 1 ? 1 : b === 2 ? fo(A, 'largest', 0.4) : 0
  // second bar (b3–b5)
  const bar2O = A.p('other', 0.4) * fo(A, 'picture', 0.4)
  const ghostK = A.p('start', 0.4)
  const jumpK = A.p('jump', 0.7, 0, easeInOut)
  const ghostV = mix(4, 32, jumpK)
  const holeK = A.p('hole', 0.4)
  const praiseRing = pk(A, 'praise', 1.8)
  const bar2segs = [
    { from: 0, to: 4, p: A.p('l30', 0.4), kind: 'used' },
    { from: 32, to: 64, p: 1, o: jumpK > 0.99 ? 1 : 0, label: 'Lab /27' },
    { from: 64, to: 128, p: A.p('l26', 0.6), label: 'Exam /26' },
    { from: 128, to: 256, p: A.p('l25', 0.8), label: 'Staff /25' },
  ]
  // the lot (b6–b7)
  const lotK = A.p('parking', 0.6) * fo(A, 'powers', 0.6)
  const barO = 1 - lotK
  const lotSecs = dxMax => BOUND_SEGS.map((s, i) => ({ ...s, name: i === 2 ? undefined : s.name, fill: i === 0 ? A.p('biggest', 0.8) : A.p('smaller', 0.6, (i - 1) * 0.6), dx: i === 2 ? dxMax * pk(A, 'anywhere', 1.6) : 0 }))
  const lotTitle = A.on('tenants') ? 'parking lot · 4 tenants' : 'parking lot'
  const lotTitleP = A.on('tenants') ? mix(11 / 23, 1, tp(A, 'tenants', lotTitle)) : tp(A, 'parking', 'parking lot')
  const lotSpare = { from: 228, to: 256, glow: pk(A, 'spare', 1.6) + (A.on('spare') ? 0.3 : 0), o: A.p('spare', 0.3) }
  // b8–b10: the zoom and the imaging room
  const zK = A.p('later8', 0.6, 0, easeInOut)
  const placed = A.p('at240', 0.3, 0.7)
  const pill = imagingPill(A)
  // b7 tags
  const b7O = fo(A, 'later8', 0.4)
  const freeGlow = Math.max(pk(A, 'end', 1.4), A.on('later8') && !A.on('mult9') ? 0.6 * A.p('later8', 0.4) : 0)

  if (!P) {
    // ---------------- desktop
    const win = [mix(0, 192, zK), 256]
    const at = { x0: 60, x1: 900, y: 196 }, thick = 46
    const G = blockGeo({ P, at, thick, outline: true, window: win })
    const X = v => G.xOf(v)
    const at2 = { x0: 60, x1: 900, y: 356 }
    const G2 = blockGeo({ P, at: at2, thick, outline: true })
    const X2 = v => G2.xOf(v)
    const freeTo = placed > 0.5 ? 240 : 256
    const segs = BOUND_SEGS.filter(s => s.to > win[0] + 0.5).map((s, i) => ({ from: s.from, to: s.to, label: s.to - s.from > 4 && s.from >= win[0] - 0.5 ? s.label : undefined, hi: b === 2 ? pk(A, 'largest', 0.8, i * 0.3) : 0 }))
    segs.push({ from: 228, to: freeTo, kind: 'free', label: placed > 0.5 || A.on('mult9') ? undefined : 'free', hi: freeGlow })
    if (placed > 0.001) segs.push({ from: 240, to: 256, o: placed, hi: pk(A, 'at240', 1.2) })
    const flags = BOUND_SEGS.map((s, i) => ({ at: s.from, text: `.${s.from}`, o: flagK(i) * (1 - lotK) }))
    const flagPulse = pk(A, 'bnd7', 1.4)
    const linkX = (X(224) + X(228)) / 2
    return (
      <g>
        {/* rule lane */}
        <Txt x={480} y={92} s={22} w={800} o={ruleO}>{typ(ruleTxt, tp(A, 'rule', ruleTxt))}</Txt>
        {pill && <TagPill x={480} y={84} text={pill.text} warn={pill.warn} p={pill.noType ? 1 : pill.fast ? A.p(pill.key, 0.5, 0, lin) : tp(A, pill.key, pill.text)} o={A.p(pill.key, 0.2) * (pill.fade ? fo(A, pill.fade, 0.4, 0.8) : 1)} />}
        <TagPill x={920} y={48} anchor="end" text="Lab 21 · step 6" o={A.p('lab8', 0.3) * fo(A, 'lab8', 0.4, 2.6)} />
        <TagPill x={920} y={48} anchor="end" text="boundary first ✓" o={A.p('praise', 0.3) * fo(A, 'praise', 0.4, 2.6)} />
        {/* bar 1 */}
        <g opacity={barO}>
          <PlanBar P={P} at={at} thick={thick} window={win} segs={segs} flags={flags} />
          {flagPulse > 0.001 && BOUND_SEGS.map((s, i) => <circle key={i} cx={X(s.from)} cy={G.top - 31} r="18" fill={WARN} opacity={0.3 * flagPulse} />)}
          {BOUND_SEGS.map((s, i) => <g key={i}>{glowR(X(s.from) - 4, G.top, 8, thick, edgePulse(i), 3)}</g>)}
          {/* the labels this scene draws itself */}
          <Txt x={900} y={102} s={19} w={800} anchor="end" fill={SEC} o={bar2O}>largest first</Txt>
          {b === 0 && <g><Leader pts={[[linkX, G.y + 2], [linkX, 210]]} /><Lt x={linkX} y={226} s={19} w={800}>Link /30</Lt></g>}
          {b >= 8 && <g opacity={zK}><Leader pts={[[linkX, G.y + 2], [linkX, 214], [530, 262]]} /><Lt x={536} y={280} s={19} w={800} anchor="start">Link /30</Lt></g>}
          {/* b5 "28 free" on the first bar */}
          <Txt x={(X(228) + X(256)) / 2} y={226} s={19} w={800} o={A.p('end', 0.3) * fo(A, 'picture', 0.4)}>28 free</Txt>
          {/* b7: net / broadcast ticks */}
          {A.on('broadcast') && b7O > 0.001 && <g opacity={A.p('broadcast', 0.4) * b7O}>
            {BOUND_SEGS.flatMap((s, i) => [s.from + 0.5, s.to - 0.5].map((v, j) => <g key={`${i}${j}`}><line x1={X(v)} y1={G.top + 4} x2={X(v)} y2={G.y - 4} stroke={PRI} strokeWidth="2.4" /><circle cx={X(v)} cy={G.top + 8} r="3.6" fill={SEC} /></g>))}
            <Txt x={X(0)} y={226} s={19} w={800} anchor="start">net</Txt>
            <Txt x={X(128)} y={226} s={19} w={800} anchor="end">broadcast</Txt>
          </g>}
          {b >= 8 && <ImagingLayer A={A} P={P} G={G} thick={thick} L={{ tickY: G.y + 48, aboveY: G.top - 18, lineY: [340, 376] }} />}
        </g>
        {/* b1 combs */}
        {comb && combO > 0.001 && (() => {
          const vs = []
          for (let v = 0; v <= 256; v += comb.every) vs.push(v)
          const cy = G.y + 20
          return (
            <g opacity={combO}>
              {vs.map((v, j) => { const k = comb.every === 128 ? (v === 0 ? (A.on('zero') ? 1 : 0) : v === 128 ? (A.on('t128') ? 1 : 0) : 0) : clamp(comb.p * (vs.length + 0.5) - j); return k > 0.001 && <g key={v} opacity={k}><line x1={X(v)} y1={cy - 8} x2={X(v)} y2={cy + 8} stroke={PRI} strokeWidth="2.4" />{comb.nums && v < 256 && <Txt x={X(v)} y={cy + 30} s={19} w={800} mono>{v}</Txt>}</g> })}
              {glowR(60, cy - 10, 840, 20, comb.glow || 0, 6)}
              <Txt x={60} y={cy + 62} s={19} w={800} anchor="start">{comb.label}</Txt>
              <Txt x={176} y={cy + 62} s={19} w={600} anchor="start" fill={SEC}>{comb.sub}</Txt>
            </g>
          )
        })()}
        {/* b2: hops + divides + ✓s */}
        {b === 2 && [[128, '127 → 128'], [192, '191 → 192'], [224, '223 → 224']].map(([v, t], j) => {
          const k = A.p('ended', 0.4, j * 0.4)
          if (k <= 0.001) return null
          const x = X(v)
          return <g key={v} opacity={k}><path d={`M ${x - 12} ${G.y + 4} Q ${x} ${G.y + 22} ${x + 12} ${G.y + 4}`} fill="none" stroke={WARN} strokeWidth="2.4" /><path d={`M ${x + 12} ${G.y + 4} l -7 2 M ${x + 12} ${G.y + 4} l -2 7`} stroke={WARN} strokeWidth="2.4" /><Txt x={v === 224 ? x + 44 : x} y={G.y + 42} s={19} w={800} mono>{t}</Txt></g>
        })}
        {b === 2 && <g>
          <TagPill x={480} y={262} text="64, 32 and 4 each divide 128" o={A.p('divides', 0.3)} />
          <g opacity={A.p('overlaps', 0.3)}><OkMark x={318} y={300} s={0.7} /><Txt x={340} y={307} s={20} w={800} anchor="start">no overlaps</Txt></g>
          <g opacity={A.p('wasted', 0.3)}><OkMark x={538} y={300} s={0.7} /><Txt x={560} y={307} s={20} w={800} anchor="start">no gaps</Txt></g>
        </g>}
        {/* bar 2: smallest first */}
        {bar2O > 0.001 && (
          <g opacity={bar2O}>
            <Txt x={60} y={290} s={19} w={800} anchor="start" fill={SEC}>smallest first</Txt>
            <PlanBar P={P} at={at2} thick={thick} segs={[...bar2segs, { from: 4, to: 32, kind: 'hole', o: holeK, hi: Math.max(pk(A, 'mid4', 1), pk(A, 'middle', 1.4)) }]} />
            {/* the /30's range, the ghost /27, its ✕ */}
            <g opacity={A.p('three', 0.3)}><Leader pts={[[X2(2), at2.y + 2], [X2(2), 382]]} /><Lt x={30} y={400} s={19} w={800} anchor="start">.0 – .3</Lt></g>
            {ghostK > 0.001 && jumpK < 0.99 && <g opacity={ghostK}><rect x={X2(ghostV)} y={G2.top - 4} width={X2(ghostV + 32) - X2(ghostV)} height={thick + 8} rx="5" fill="var(--background)" stroke={PRI} strokeWidth="2.4" strokeDasharray="7 5" /><Txt x={(X2(ghostV) + X2(ghostV + 32)) / 2} y={G2.top + thick / 2 + 7} s={20} w={900}>?</Txt></g>}
            <Mark kind="no" x={X2(4)} y={G2.top - 4} s={0.75} o={A.p('four', 0.3) * fo(A, 'jump', 0.3)} />
            {/* b4 «boundary»: ring the .32 boundary */}
            {praiseRing > 0.001 && <g opacity={praiseRing}><rect x={X2(32) - 9} y={G2.top - 12} width={18} height={thick + 24} rx="9" fill="none" stroke={WARN} strokeWidth="3" /><Lt x={X2(32) + 10} y={382} s={19} w={800} mono anchor="start">.32</Lt></g>}
            {/* /27 comb */}
            {(() => { const k = A.p('bnd3', 0.6, 0, lin) * fo(A, 'l26', 0.4); if (k <= 0.001) return null; const vs = [0, 32, 64, 96, 128, 160, 192, 224, 256]; return <g>{vs.map((v, j) => <line key={v} x1={X2(v)} y1={at2.y + 12} x2={X2(v)} y2={at2.y + 28} stroke={PRI} strokeWidth="2.4" opacity={clamp(k * 9 - j)} />)}<Txt x={900} y={at2.y + 48} s={19} w={800} anchor="end" o={k}>/27 starts every 32</Txt></g> })()}
            {/* the hole's tag */}
            <g opacity={holeK}>
              <Txt x={X2(18)} y={430} s={19} w={800} fill={WARN} anchor="start">{A.on('thirtyone') ? 'hole .4 – .31' : 'hole'}</Txt>
              <Txt x={X2(18)} y={454} s={19} w={800} anchor="start" o={A.p('stranded', 0.3)}>28 stranded</Txt>
              <Txt x={X2(18)} y={478} s={19} w={800} fill={WARN} anchor="start" o={A.p('scraps', 0.3)}>{typ('+ a hole per jump', tp(A, 'scraps', '+ a hole per jump'))}</Txt>
              <Leader pts={[[X2(18), at2.y + 2], [X2(18), 412]]} c={WARN} />
              <Hatch x={X2(18) + 140} y={441} w={36} h={16} c={WARN} outline={WARN} o={pk(A, 'jump5', 1.4)} />
            </g>
            <OkMark x={880} y={292} s={0.75} o={A.p('fits', 0.3)} />
          </g>
        )}
        {/* the parking lot */}
        <ParkingLot P={P} x0={60} x1={900} y0={140} y1={260} o={lotK} sections={lotSecs(70)} spare={lotSpare} kerbs={A.p('tenants', 0.4)} title={lotTitle} titleP={lotTitleP} />
        {/* b7 tags */}
        <g opacity={b7O}>
          <TagPill x={480} y={312} text="≠ subnets" warn o={A.p('breaks', 0.3)} />
          <Txt x={60} y={350} s={20} w={800} anchor="start" o={A.p('powers', 0.3, 0.4)}>{typ('sizes: 4, 8, 16 … 128', tp(A, 'powers', 'sizes: 4, 8, 16 … 128', 0.4))}</Txt>
          <Txt x={900} y={350} s={20} w={800} anchor="end" o={A.p('loses', 0.3)}>{typ('− 2 each', tp(A, 'loses', '− 2 each'))}</Txt>
        </g>
      </g>
    )
  }
  // ---------------- phone: vertical plan bar(s) with row text; b8 «lab» on: a horizontal .192–.256 strip
  const VB = { x0: 34, x1: 82, y0: 120, y1: 632 }
  const VB2 = { x0: 298, x1: 346, y0: 120, y1: 632 }
  const Y = v => VB.y0 + v * 2
  const short = A.on('other')
  const rowT = (x, y, t, o = 1, fill = PRI, s = 21, w = 800) => (o > 0.001 ? <Txt x={x} y={y} s={s} w={w} anchor="start" fill={fill} o={o}>{t}</Txt> : null)
  const vsegs = BOUND_SEGS.map((s, i) => ({ from: s.from, to: s.to, hi: b === 2 ? pk(A, 'largest', 0.8, i * 0.3) : 0 }))
  vsegs.push({ from: 228, to: 256, kind: 'free', hi: freeGlow })
  // top-lane chip: one at a time
  let chip = null
  const chipAt = (text, key, dur = 2.5, warn) => ({ text, o: A.p(key, 0.3) * (dur ? fo(A, key, 0.4, dur) : 1), warn })
  if (b === 0) chip = { text: A.on('multiple') ? 'starts on a multiple of its block size' : 'starts on a multiple', o: A.p('rule', 0.3) }
  if (b === 1 && comb) chip = { text: `${comb.label} ${comb.sub}`.trim(), o: 1 }
  if (b === 2) chip = A.on('wasted') ? { text: '✓ no overlaps · ✓ no gaps', o: 1 } : A.on('overlaps') ? { text: '✓ no overlaps', o: 1 } : A.on('divides') ? { text: '64, 32 and 4 each divide 128', o: 1 } : null
  if (b === 4 && A.on('praise')) chip = chipAt('boundary first ✓', 'praise')
  if (b === 5 && A.on('scraps')) chip = { ...chipAt('+ a hole per jump', 'scraps', 0), warn: true }
  if (b === 7) chip = A.on('loses') ? { text: '− 2 each', o: 1 } : A.on('powers') ? { text: 'sizes: 4, 8, 16 … 128', o: 1 } : A.on('breaks') ? { text: '≠ subnets', o: 1, warn: true } : null
  if (b === 8 && A.on('lab8') && !A.on('imaging')) chip = { text: 'Lab 21 · step 6', o: A.p('lab8', 0.3) }
  const lotP = lotK
  const stripK = A.p('lab8', 0.5)
  const barP = (1 - lotP) * (1 - stripK)
  const rowsLong = [['.0 /25 · Staff', 254], ['.128 /26 · Exam', 446], ['.192 /27 · Lab', 542]]
  const rowsShort = [['.0 /25', 254], ['.128 /26', 446], ['.192 /27', 542]]
  // the zoomed strip
  const sAt = { x0: 46, x1: 490, y: 344 }, sThick = 48
  const SG = blockGeo({ P, at: sAt, thick: sThick, outline: true, window: [192, 256] })
  const SX = v => SG.xOf(v)
  const ssegs = [{ from: 192, to: 224, label: 'Lab /27' }, { from: 224, to: 228 }, { from: 228, to: placed > 0.5 ? 240 : 256, kind: 'free', label: placed > 0.5 || A.on('mult9') ? undefined : 'free', hi: pk(A, 'later8', 1.2) }]
  if (placed > 0.001) ssegs.push({ from: 240, to: 256, o: placed, hi: pk(A, 'at240', 1.2) })
  const linkX = (SX(224) + SX(228)) / 2
  return (
    <g>
      {chip && <TopChip text={chip.text} o={chip.o} warn={chip.warn} />}
      <g opacity={barP}>
        <Txt x={34} y={104} s={19} w={800} anchor="start" fill={SEC} o={bar2O}>largest first</Txt>
        <PlanBar P={P} orient="v" at={VB} segs={vsegs} />
        {/* boundary ticks on the bar's right edge */}
        {BOUND_SEGS.map((s, i) => <line key={i} x1={VB.x1 + 2} y1={Y(s.from) + 1} x2={VB.x1 + 12} y2={Y(s.from) + 1} stroke={PRI} strokeWidth="3" opacity={flagK(i) * (1 - (comb ? combO : 0))} />)}
        {pk(A, 'bnd7', 1.4) > 0.001 && BOUND_SEGS.map((s, i) => <circle key={`p${i}`} cx={VB.x1 + 8} cy={Y(s.from) + 1} r="10" fill={WARN} opacity={0.35 * pk(A, 'bnd7', 1.4)} />)}
        <Txt x={100} y={390} s={19} w={800} anchor="start" fill={WARN} o={A.p('boundary', 0.3) * fo(A, '#1', 0.4)}>← boundary</Txt>
        {BOUND_SEGS.map((s, i) => <g key={i}>{glowR(VB.x0, Y(s.from) - 3, VB.x1 - VB.x0, 6, edgePulse(i), 3)}</g>)}
        {/* b1 combs on the bar's right edge */}
        {comb && combO > 0.001 && (() => { const vs = []; for (let v = 0; v <= 256; v += comb.every) vs.push(v); return <g opacity={combO}>{vs.map((v, j) => { const k = comb.every === 128 ? (v === 0 ? (A.on('zero') ? 1 : 0) : v === 128 ? (A.on('t128') ? 1 : 0) : 0) : clamp(comb.p * (vs.length + 0.5) - j); return k > 0.001 && <line key={v} x1={84} y1={Y(v)} x2={94} y2={Y(v)} stroke={PRI} strokeWidth="2.4" opacity={k} /> })}</g> })()}
        {/* row text */}
        {(short ? rowsShort : rowsLong).map(([t, y], i) => <g key={i}>{rowT(100, y, t)}</g>)}
        {rowT(100, 280, '.1–.126 · broadcast .127', A.p('broadcast', 0.3) * b7O, SEC, 19, 600)}
        {glowR(96, 262, 240, 24, pk(A, 'broadcast', 1.6) * b7O, 6)}
        <Leader pts={[[VB.x1 + 2, Y(226)], [92, Y(226)], [96, 574]]} />
        {rowT(100, 580, short ? '.224 /30' : '.224 /30 · Link', 1, PRI, 19)}
        {rowT(100, 614, short ? (A.on('end') ? '.228 free · 28' : '.228 free') : 'free .228–.255', 1, PRI, 19)}
        {/* b2 hops */}
        {b === 2 && [[128, '127 → 128'], [192, '191 → 192'], [224, '223 → 224']].map(([v, t], j) => <g key={v}>{rowT(300, v === 224 ? 566 : Y(v) + 6, t, A.p('ended', 0.4, j * 0.4), WARN, 19, 800)}</g>)}
      </g>
      {/* bar 2 */}
      {bar2O > 0.001 && (
        <g opacity={bar2O}>
          <Txt x={298} y={104} s={19} w={800} anchor="start" fill={SEC}>smallest first</Txt>
          <PlanBar P={P} orient="v" at={VB2} segs={[...bar2segs.map(s => ({ ...s, label: undefined })), { from: 4, to: 32, kind: 'hole', o: holeK, hi: Math.max(pk(A, 'mid4', 1), pk(A, 'middle', 1.4)) }]} />
          {ghostK > 0.001 && jumpK < 0.99 && <g opacity={ghostK}><rect x={VB2.x0 - 3} y={VB2.y0 + ghostV * 2} width={VB2.x1 - VB2.x0 + 6} height={64} rx="5" fill="var(--background)" stroke={PRI} strokeWidth="2.4" strokeDasharray="6 4" /><Txt x={(VB2.x0 + VB2.x1) / 2} y={VB2.y0 + ghostV * 2 + 39} s={20} w={900}>?</Txt></g>}
          <Mark kind="no" x={VB2.x1 + 4} y={VB2.y0 + 8} s={0.6} o={A.p('four', 0.3) * fo(A, 'jump', 0.3)} />
          {praiseRing > 0.001 && <rect x={VB2.x0 - 8} y={VB2.y0 + 64 - 8} width={VB2.x1 - VB2.x0 + 16} height={16} rx="8" fill="none" stroke={WARN} strokeWidth="3" opacity={praiseRing} />}
          {(() => { const k = A.p('bnd3', 0.6, 0, lin) * fo(A, 'l26', 0.4); return k > 0.001 && [0, 32, 64, 96, 128, 160, 192, 224, 256].map((v, j) => <line key={v} x1={VB2.x1 + 2} y1={VB2.y0 + v * 2} x2={VB2.x1 + 12} y2={VB2.y0 + v * 2} stroke={PRI} strokeWidth="2.4" opacity={clamp(k * 9 - j)} />) })()}
          {rowT(364, 126, '.0 /30', A.p('three', 0.3), PRI, 19)}
          <g opacity={holeK}>{rowT(364, 154, A.on('thirtyone') ? 'hole .4–.31' : 'hole', 1, WARN, 19)}{rowT(364, 178, '28 stranded', A.p('stranded', 0.3), PRI, 19)}</g>
          {rowT(364, 222, '.32 /27', jumpK > 0.99 ? 1 : 0, PRI, 19)}
          {rowT(364, 318, '.64 /26', A.p('l26', 0.3, 0.4), PRI, 19)}
          {rowT(364, 510, '.128 /25', A.p('l25', 0.3, 0.6), PRI, 19)}
          <OkMark x={470} y={98} s={0.65} o={A.p('fits', 0.3)} />
        </g>
      )}
      {/* the lot */}
      <ParkingLot P={P} x0={24} x1={516} y0={190} y1={370} o={lotP} sections={lotSecs(30)} spare={lotSpare} kerbs={A.p('tenants', 0.4)} title={lotTitle} titleP={lotTitleP} />
      {/* b8 «lab» → b10: the zoomed strip */}
      {stripK > 0.001 && (
        <g opacity={stripK}>
          {pill ? <TagPill x={270} y={236} text={pill.pText || pill.text} warn={pill.warn} p={pill.noType ? 1 : pill.fast ? A.p(pill.key, 0.5, 0, lin) : tp(A, pill.key, pill.text)} o={A.p(pill.key, 0.2) * (pill.fade ? fo(A, pill.fade, 0.4, 0.8) : 1)} /> : null}
          <PlanBar P={P} at={sAt} thick={sThick} window={[192, 256]} segs={ssegs} />
          <Leader pts={[[linkX, SG.top - 2], [linkX, SG.top - 12]]} />
          <Lt x={linkX - 4} y={SG.top - 18} s={19} w={800}>Link /30</Lt>
          <ImagingLayer A={A} P={P} G={SG} thick={sThick} L={{ tickY: SG.y + 46, chipY240: SG.y + 78, aboveY: SG.top - 18, lineY: [452, 488] }} />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// class-bits (scene classes)
// ====================================================================================================================
const CLASSES = [
  { k: 'A', from: 0, to: 128, bits: '0xxxxxxx', lead: '0', cue: 'ca', rcue: 'ra', range: '0 – 127', range2: '1 – 126', mask: '/8', count: '16.7 M', mcue: 'eight', ccue: 'huge' },
  { k: 'B', from: 128, to: 192, bits: '10xxxxxx', lead: '10', cue: 'cb', rcue: 'rb', range: '128 – 191', mask: '/16', count: '65,534', mcue: 'mb', ccue: 'cntb' },
  { k: 'C', from: 192, to: 224, bits: '110xxxxx', lead: '110', cue: 'cc', rcue: 'rc', range: '192 – 223', mask: '/24', count: '254', mcue: 'twentyfour', ccue: 'cntc' },
  { k: 'D', from: 224, to: 240, bits: '1110xxxx', lead: '1110', cue: 'cd', rcue: 'rd', range: '224 – 239', mask: '—', count: 'multicast', mcue: 'multicast', ccue: 'multicast' },
  { k: 'E', from: 240, to: 256, bits: '1111xxxx', lead: '1111', cue: 'ce', rcue: 're', range: '240 – 255', mask: '—', count: 'experimental', mcue: 'experimental', ccue: 'experimental' },
]
const CHANT = ['0', '10', '110', '1110', '1111']
function ClassBits({ A, P }) {
  const b = A.b
  const g = P ? bitGeo(P, { mode: 'big8', y: 140 }) : bitGeo(P, { mode: 'big8', x: 240, cell: 60, y: 120 })
  const at = P ? { x0: 44, x1: 496, y: 330 } : { x0: 60, x1: 900, y: 296 }
  const thick = P ? 40 : 46
  const G = blockGeo({ P, at, thick, outline: true })
  const X = v => G.xOf(v)
  const rulerO = mix(0.35, 1, A.p('network', 0.5))
  // the BitCells row: leading bits per class (b1), 01111111 (b2)
  const curClass = [...CLASSES].reverse().find(c => A.on(c.cue))
  let bits = null
  if (curClass) bits = curClass.bits
  if (A.on('ones')) bits = '01111111'
  if (A.on('rb')) bits = '01111111'
  const rowO = fo(A, 'bookingweb', 0.4)
  const state = {}
  for (let i = 0; i < 8; i++) state[i] = { hi: Math.max(i === 0 ? pk(A, 'bits', 1.4) : 0, i < 4 ? pk(A, 'leading', 1.4) : 0) }
  const typeK = curClass && !A.on('ones') ? A.p(curClass.cue, 0.4, 0, lin) : A.on('ones') ? A.p('ones', 0.8, 0, lin) : 1
  const segO = c => A.p(c.cue, 0.4)
  const segs = CLASSES.map(c => ({ from: c.from, to: c.to, p: A.p(c.cue, 0.5), hi: Math.max(c.k <= 'C' ? pk(A, 'first', 1.4) : 0, (c.k !== 'E' ? pk(A, 'b' + c.k.toLowerCase(), 1.2) : 0)) }))
  // b5 dock chip, b6 chips, b7 trap
  const dockK = A.p('fourth', 0.5, 0, easeInOut)
  const chipsO = fo(A, 'last', 0.4)
  const EX = [
    { text: '10.20.1.10', v: 10, cue: 'bookingweb', cls: 'ba', lane: 182, x: 60, anchor: 'start' },
    { text: '172.16.40.130', v: 172, cue: 'building', cls: 'bb', lane: 182, x: 600 },
    { text: '192.168.10.11', v: 192, cue: 'frontdesk', cls: 'bc', lane: 132, x: 730 },
    { text: '224.0.0.5', v: 224, cue: 'ospf', cls: 'bd', lane: 182, x: 840 },
  ]
  const tilesO = A.p('last', 0.4) * (b === 7 ? 1 : 0)
  const tilesTyped = A.p('seventyseven', 0.4)
  // the ★ chant
  const starO = A.p('memorize', 0.3) * fo(A, 'def7', 0.4) * (b <= 7 ? 1 : 1)
  const chantY = P ? 600 : 470
  const chant = (() => {
    if (starO <= 0.001) return null
    const s = 20, cw = s * 0.6
    const str = CHANT.join(' · ')
    const x0 = (P ? 270 : 480) - (str.length * cw) / 2 + 12
    let idx = 0
    const pos = CHANT.map(p => { const r = [idx, idx + p.length]; idx += p.length + 3; return r })
    const glows = []
    CHANT.forEach((p, j) => {
      const [i0, i1] = pos[j]
      const lit = j === 0 ? A.on('k0') && !A.on('k10') : j === 4 ? A.on('k1111') : A.on(['k0', 'k10', 'k110', 'k1110'][j]) && !A.on(['k10', 'k110', 'k1110', 'k1111'][j])
      if (lit) glows.push(<rect key={`l${j}`} x={x0 + i0 * cw - 4} y={chantY - s - 2} width={(i1 - i0) * cw + 8} height={s + 9} rx="6" fill={WARN} opacity="0.35" />)
      // the added 1s (b5 «adds») and the closing 0 (b5 «zero»)
      if (j >= 1 && j <= 3) { const k = pk(A, 'adds', 1.6); if (k > 0.001) glows.push(<rect key={`a${j}`} x={x0 + i0 * cw - 1} y={chantY - s} width={j * cw + 2} height={s + 5} rx="3" fill={PRI} opacity={0.3 * k} />) }
      if (j <= 3) { const k = pk(A, 'z5', 1.2); if (k > 0.001) glows.push(<rect key={`z${j}`} x={x0 + (i1 - 1) * cw - 1} y={chantY - s} width={cw + 2} height={s + 5} rx="3" fill={WARN} opacity={0.45 * k} />) }
    })
    return (
      <g opacity={starO}>
        {glows}
        <Txt x={x0 - 14} y={chantY} s={20} w={800} anchor="end">★</Txt>
        <Txt x={x0} y={chantY} s={20} w={800} mono anchor="start">{typ(str, tp(A, 'memorize', str))}</Txt>
        <Txt x={P ? 270 : 480} y={chantY + 26} s={19} w={800} o={A.p('bnd5', 0.3)}>{typ('128 · 192 · 224 · 240', tp(A, 'bnd5', '128 · 192 · 224 · 240'))}</Txt>
      </g>
    )
  })()
  // the trap chip (b7)
  const trapChip = A.on('real') ? 'class → default mask only ≠ real mask' : 'class → default mask only'
  const trapChipO = A.p('def7', 0.3)
  // b3 boundary flags pulse
  const bndPulse = pk(A, 'boundaries', 1.8)
  const scaleVals = P ? [0, 128, 192, 256] : [0, 128, 192, 224, 240, 256]
  // tiles (b7)
  const TL = P ? { x: 270, y: 170 } : { x: 480, y: 150 }
  const tg = addrTilesGeo(P, { ...TL, prefix: '/27' })
  const tiles = tilesO > 0.001 && (
    <g opacity={tilesO}>
      {glowR(tg.tiles[0].x, tg.tiles[0].y, tg.T.w, tg.T.h, Math.max(A.on('cl') ? 0.6 * fo(A, 'subnet', 0.4) : 0, pk(A, 'first7', 1.4)), 8)}
      {glowR(tg.pill.x, tg.y - 22, tg.pill.w, 44, Math.max(A.on('subnet') ? 0.6 : 0, pk(A, 'divided', 1.4)), 20)}
      {A.on('first7') && <ellipse cx={tg.tiles[0].cx} cy={tg.y} rx={tg.T.w / 2 + 12} ry={tg.T.h / 2 + 10} fill="none" stroke={PRI} strokeWidth="2.6" opacity={A.p('first7', 0.3)} pathLength="1" strokeDasharray={`${A.p('first7', 0.6)} 1`} />}
      {A.on('divided') && <line x1={tg.pill.x} y1={tg.y + (P ? 26 : 28)} x2={tg.pill.x + tg.pill.w * A.p('divided', 0.5)} y2={tg.y + (P ? 26 : 28)} stroke={PRI} strokeWidth="3" strokeLinecap="round" />}
      <AddrTiles P={P} {...TL} octets={tilesTyped > 0.001 ? ['192', '168', '10', '77'] : [null, null, null, null]} tileO={[0, 1, 2, 3].map(i => A.p('seventyseven', 0.3, i * 0.2))} prefix="/27" prefixO={A.p('seventyseven', 0.3, 0.8)}
        tags={P ? [] : [{ i: 0, text: 'class C → default /24', o: A.p('cl', 0.3), p: tp(A, 'cl', 'class C → default /24') }]} />
      {P && <Txt x={150} y={tg.bottom + 24} s={19} w={800} o={A.p('cl', 0.3)}>{typ('class C → default /24', tp(A, 'cl', 'class C → default /24'))}</Txt>}
      <Txt x={tg.pill.x + tg.pill.w / 2} y={tg.bottom + 24} s={19} w={800} anchor={P ? 'end' : 'middle'} o={A.p('subnet', 0.3)}>{typ('real: /27', tp(A, 'subnet', 'real: /27'))}</Txt>
    </g>
  )
  if (!P) {
    const dLine = `D: 224 – 239${A.on('fixed') ? ' · 224.0.0.0/4' : ''}${A.on('multicast') ? ' · multicast' : ''}`
    const eLine = `E: 240 – 255${A.on('experimental') ? ' · experimental' : ''}`
    const b4O = fo(A, 'memorize', 0.4)
    return (
      <g>
        {/* titles and tags */}
        {A.on('cidr') && !A.on('classes') && <rect x={330} y={50} width={300} height={34} rx="8" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 5" opacity={A.p('cidr', 0.3)} />}
        <TagPill x={920} y={44} anchor="end" text="→ CIDR: the modern system, next" o={A.p('nx0', 0.3) * fo(A, 'ninetythree', 0.4)} />
        <Txt x={480} y={74} s={26} w={900} o={A.p('classes', 0.3)}>{typ('Address classes', tp(A, 'classes', 'Address classes'))}</Txt>
        <TagPill x={604} y={66} anchor="start" text="before 1993" o={A.p('ninetythree', 0.3) * fo(A, 'numbers', 0.4)} />
        <TagPill x={736} y={66} anchor="start" text="on the exam" o={A.p('exam', 0.3) * fo(A, 'numbers', 0.4)} glow={pk(A, 'exam', 1.2)} />
        <DockChip P={P} text={WB_DECK_17B[3].dock} o={A.p('fourth', 0.3)} p={dockK} hi={pk(A, 'fourth', 1.4, 0.5)} />
        <TagPill x={920} y={48} anchor="end" text="counts: just for scale" o={A.p('scale', 0.3) * fo(A, 'scale', 0.4, 3)} />
        <TagPill x={920} y={48} anchor="end" text="trap" warn o={A.p('trap', 0.3)} />
        {/* the bit row */}
        <g opacity={rowO}>
          <BitCells P={P} geo={g} bits={bits} typeP={typeK} state={state} place={A.p('numbers', 0.4) || 0.5} sum="= 127" sumO={A.on('ones') && !A.on('rb') ? A.p('ones', 0.4, 0.6) : 0} sumAt="right" />
        </g>
        {/* the ruler */}
        <g opacity={rulerO}>
          <Txt x={60} y={210} s={19} w={700} anchor="start" fill={SEC} o={fo(A, 'bookingweb', 0.3)}>first octet</Txt>
          <PlanBar P={P} at={at} thick={thick} segs={segs} />
          {scaleMarks(P, G, scaleVals, 238, mix(1, 0.3, A.p('bookingweb', 0.4)))}
          {bndPulse > 0.001 && [128, 192, 224, 240].map(v => <circle key={v} cx={X(v)} cy={231} r="20" fill={WARN} opacity={0.3 * bndPulse} />)}
          {CLASSES.map(c => {
            const o = segO(c)
            if (o <= 0.001) return null
            const cx = (X(c.from) + X(c.to)) / 2
            if (c.k > 'C') return <Txt key={c.k} x={cx} y={G.top + 19} s={19} w={800} o={A.p(c.cue, 0.3, 0.3)}>{c.k}</Txt>
            return <Txt key={c.k} x={cx} y={G.top + thick / 2 + 7} s={20} w={800} o={A.p(c.cue, 0.3, 0.3)}>{`${c.k} · ${c.lead}…`}</Txt>
          })}
          {/* D and E bits inside their cells, under the letter */}
          {[['D', 'cd'], ['E', 'ce']].map(([k, cue]) => {
            const c = CLASSES.find(q => q.k === k)
            const cx = (X(c.from) + X(c.to)) / 2
            const gl = k === 'D' ? pk(A, 'fixed', 1.8) : 0
            return <g key={k} opacity={A.p(cue, 0.3, 0.3)}>{glowR(cx - 24, G.top + 24, 48, 20, gl, 5)}<Txt x={cx} y={G.top + 40} s={18} w={800} mono>{c.lead}</Txt></g>
          })}
          {/* ranges and masks for A, B, C */}
          {CLASSES.slice(0, 3).map(c => {
            const cx = (X(c.from) + X(c.to)) / 2
            const r = c.k === 'A' && A.on('twentysix') ? c.range2 : c.range
            return (
              <g key={c.k}>
                <Txt x={cx} y={330} s={20} w={800} mono o={A.p(c.rcue, 0.3)}>{typ(r, c.k === 'A' && A.on('twentysix') ? tp(A, 'twentysix', r) : tp(A, c.rcue, r))}</Txt>
                {(() => { const k = pk(A, 'twentyfour', 1.4, CLASSES.indexOf(c) * 0.45); const mw = tw(c.mask, 20, 0.6); return k > 0.001 && <rect x={cx - 6 - mw - 7} y={358 - 22} width={mw + 14} height={30} rx="8" fill="none" stroke={PRI} strokeWidth="2.4" opacity={k} /> })()}
                <Txt x={cx - 6} y={358} s={20} w={800} mono anchor="end" o={A.p(c.mcue, 0.3)}>{c.mask}</Txt>
                <Txt x={cx + 6} y={358} s={20} w={800} mono anchor="start" fill={SEC} o={A.p(c.ccue, 0.3)}>{typ(c.count, tp(A, c.ccue, c.count))}</Txt>
              </g>
            )
          })}
          <Txt x={920} y={386} s={20} w={800} mono anchor="end" o={A.p('rd', 0.3)}>{dLine}</Txt>
          <Txt x={920} y={410} s={20} w={800} mono anchor="end" o={A.p('re', 0.3)}>{eLine}</Txt>
          {/* b3 markers on A */}
          {[[0.5, '0 = this network · never on a device', 'zero', 'start', 386], [127.5, A.on('later') ? 'loopback → later today' : 'loopback', 'loopback', 'end', 410]].map(([v, t, cue, an, ty]) => (
            <g key={cue} opacity={A.p('taken', 0.3) * fo(A, 'bookingweb', 0.4)}>
              <line x1={X(v)} y1={G.top - 4} x2={X(v)} y2={G.y + 4} stroke={PRI} strokeWidth="3" />
              <circle cx={X(v)} cy={G.top - 6} r="5" fill={SEC} />
              <Txt x={an === 'start' ? 60 : X(127.5)} y={ty} s={19} w={800} anchor={an} o={A.p(cue, 0.3) * fo(A, 'first', 0.4)}>{t}</Txt>
            </g>
          ))}
          {/* b6: address chips dropping onto the ruler */}
          {EX.map((e, j) => {
            const k = A.p(e.cue, 0.5, 0, easeInOut) * chipsO
            if (k <= 0.001) return null
            const dy = -30 * (1 - k)
            const w = pillW(e.text, 20)
            const cx = e.anchor === 'start' ? e.x + w / 2 : e.x
            return (
              <g key={j} opacity={Math.min(1, k * 2)}>
                <Leader pts={[[cx, e.lane + dy + 16], [X(e.v), G.top - 2]]} c={PRI} w={2} />
                <circle cx={X(e.v)} cy={G.top - 2} r="5" fill={PRI} />
                <TagPill x={cx} y={e.lane + dy} text={e.text} s={20} mono />
                <OkMark x={cx + w / 2 + 6} y={e.lane + dy - 14} s={0.6} o={A.p(e.cls, 0.3)} />
              </g>
            )
          })}
        </g>
        <TagPill x={480} y={198} text="128 · 192 · 224 · 240 = mask octets" o={A.p('mask', 0.3) * fo(A, '#4', 0.4)} />
        {/* b4 tags */}
        <g opacity={b4O}>
          <Txt x={920} y={434} s={19} w={800} anchor="end" o={A.p('neither', 0.3)}>D, E: no default mask</Txt>
          <TagPill x={920} y={470} anchor="end" text="224.0.0.5 · OSPF" mono o={A.p('multicast', 0.3)} />
        </g>
        {chant}
        <TagPill x={480} y={470} text={trapChip} o={trapChipO} warn={A.on('real')} />
        {tiles}
      </g>
    )
  }
  // ---------------- phone
  let chip = null
  if (b === 0) chip = A.on('exam') ? 'on the exam' : A.on('ninetythree') ? 'before 1993' : A.on('nx0') ? '→ CIDR: the modern system' : null
  if (b === 2) chip = A.on('fixed') ? 'D = 224.0.0.0/4' : null
  if (b === 3) chip = A.on('mask') ? '128 · 192 · 224 · 240 = masks' : A.on('zero') && !A.on('loopback') ? '0 = this network · never on a device' : A.on('loopback') && A.since('loopback') < 4.5 ? (A.on('later') ? '127 = loopback → later today' : '127 = loopback') : null
  if (b === 4) chip = A.on('multicast') && A.since('multicast') < 3 ? '224.0.0.5 · OSPF' : A.on('scale') && A.since('scale') < 3 ? 'counts: just for scale' : null
  if (b === 6) chip = A.on('ospf') ? '224.0.0.5 → D' : A.on('frontdesk') ? '192.168.10.11 → C' : A.on('building') ? '172.16.40.130 → B' : A.on('bookingweb') ? '10.20.1.10 → A' : null
  if (b === 7) chip = A.on('trap') ? 'trap' : null
  const showDock = (b === 5 && A.on('fourth')) || (b === 6 && !chip)
  const ROWY = [384, 429, 474, 519, 564]
  return (
    <g>
      {chip && <TopChip text={chip} warn={chip === 'trap'} />}
      {showDock && <DockChip P={P} text={WB_DECK_17B[3].dock} p={dockK} hi={pk(A, 'fourth', 1.4, 0.5)} />}
      <Txt x={270} y={84} s={26} w={900} o={A.p('classes', 0.3)}>{typ('Address classes', tp(A, 'classes', 'Address classes'))}</Txt>
      {A.on('cidr') && !A.on('classes') && <rect x={120} y={60} width={300} height={34} rx="8" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 5" opacity={A.p('cidr', 0.3)} />}
      <g opacity={rowO}><BitCells P={P} geo={g} bits={bits} typeP={typeK} state={state} place={A.p('numbers', 0.4) || 0.5} sum="= 127" sumO={A.on('ones') && !A.on('rb') ? A.p('ones', 0.4, 0.6) : 0} /></g>
      <g opacity={rulerO}>
        <Txt x={44} y={252} s={19} w={700} anchor="start" fill={SEC}>first octet</Txt>
        <PlanBar P={P} at={at} thick={thick} segs={segs} />
        {scaleMarks(P, G, scaleVals, 278)}
        {bndPulse > 0.001 && [128, 192].map(v => <circle key={v} cx={X(v)} cy={272} r="18" fill={WARN} opacity={0.3 * bndPulse} />)}
        {CLASSES.map(c => <Txt key={c.k} x={(X(c.from) + X(c.to)) / 2} y={G.top + thick / 2 + 7} s={19} w={800} o={A.p(c.cue, 0.3, 0.3)}>{c.k}</Txt>)}
        {[0.5, 127.5].map((v, j) => <g key={j} opacity={A.p('taken', 0.3) * fo(A, 'bookingweb', 0.4)}><line x1={X(v)} y1={G.top - 4} x2={X(v)} y2={G.y + 4} stroke={PRI} strokeWidth="3" /></g>)}
        {EX.map((e, j) => <g key={j} opacity={A.p(e.cue, 0.4) * chipsO}><line x1={X(e.v)} y1={G.top - 12} x2={X(e.v)} y2={G.top} stroke={PRI} strokeWidth="2.4" /><circle cx={X(e.v)} cy={G.top - 12} r="5" fill={PRI} /></g>)}
      </g>
      {/* the class table */}
      {CLASSES.map((c, i) => {
        const y = ROWY[i]
        const o = A.p(c.cue, 0.3)
        if (o <= 0.001) return null
        const r = c.k === 'A' && A.on('twentysix') ? c.range2 : c.range
        const role = A.on(c.ccue) ? c.count : ''
        const maskShown = c.k <= 'C' ? (A.on(c.mcue) ? c.mask : '') : A.on('neither') ? '—' : ''
        return (
          <g key={c.k} opacity={o}>
            {c.k <= 'C' && pk(A, 'twentyfour', 1.4, i * 0.45) > 0.001 && <rect x={272} y={y - 21} width={tw(c.mask, 19, 0.6) + 16} height={28} rx="8" fill="none" stroke={PRI} strokeWidth="2.4" opacity={pk(A, 'twentyfour', 1.4, i * 0.45)} />}
            {glowR(30, y - 24, 480, 34, Math.max((c.k !== 'E' ? pk(A, 'b' + c.k.toLowerCase(), 1.2) : 0), 0), 8)}
            <Txt x={44} y={y} s={19} w={800} anchor="start">{c.k} ·</Txt>
            <Txt x={74} y={y} s={19} w={800} anchor="start" mono>{c.lead}</Txt>
            <Txt x={150} y={y} s={19} w={800} anchor="start" mono o={A.p(c.rcue, 0.3)}>{r}</Txt>
            <Txt x={280} y={y} s={19} w={800} anchor="start" mono o={maskShown ? 1 : 0}>{maskShown}</Txt>
            <Txt x={506} y={y} s={19} w={700} anchor="end" fill={SEC} o={role ? (c.k <= 'C' ? 0.6 : 1) * A.p(c.ccue, 0.3) : 0}>{role}</Txt>
          </g>
        )
      })}
      {chant}
      <TagPill x={270} y={610} text={A.on('real') ? 'class → default only ≠ real' : 'class → default mask only'} o={trapChipO} warn={A.on('real')} />
      {tiles}
    </g>
  )
}

registerAnims({
  'carve-open': CarveOpen,
  'split-why': SplitWhy,
  'borrow-bits': BorrowBits,
  'size-two': SizeTwo,
  'vlsm-why': VlsmWhy,
  'vlsm-build': VlsmBuild,
  'vlsm-bound': VlsmBound,
  'class-bits': ClassBits,
})
