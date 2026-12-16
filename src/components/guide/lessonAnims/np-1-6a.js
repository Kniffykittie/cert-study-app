'use client'
// Chapter 1.6 video scenes, file a: open … hub-spoke. Source of truth: docs/video-plans/network-plus-1-6.md (APPROVED v3).
// Cue keys come from ch-1-6-lesson.js. Shared drawings: np-1-6.js (BrightMap, FourQs, SiteBox, ShapeNet, StoryGlyph,
// WB_DECK_16, Lt, Dev, Link, Hull), np-1-5.js (Whiteboard with `deck`, DockChip, wbGeo), np-1-3.js
// (Person), np-1-2.js (Glyph), KIT (LessonAnims.js).
// - `shape-open` (scene open): the Saturday outage on the clinic map → Dana's whiteboard (four cards) → the four questions
// - `shape-views` (scene shape): LAN / WAN on the map, physical vs logical (cables, flows, the VPN tunnel), the VLAN star
// - `cdp-walk` (scene cdp): CDP / LLDP, the announcement chip, SW1's and R1's neighbor tables, the walk, the provider habit
// - `star-spof` (scene star): the star ring morph, grow / troubleshoot / breaks, the SPOF, the spare + UPS fix, "hub"
// - `hub-spoke` (scene hub-spoke): head office + four branches, the hairpin V, cost / breaks, the airline analogy
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Person } from '@/components/guide/lessonAnims/np-1-3'
import { Whiteboard, DockChip, wbGeo } from '@/components/guide/lessonAnims/np-1-5'
import { BrightMap, brightSlots, brightPoints, BRIGHT_LINKS, FourQs, FOUR_QS, QIcon4, ShapeNet, shapeLayouts, StoryGlyph, WB_DECK_16, Lt, Dev, Link, Hull, halfOf, partialPts, pointAlong, siteHalf } from '@/components/guide/lessonAnims/np-1-6'

const { Txt, Check, XBadge, Ring, tint, clamp, mix } = KIT

const FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', WARN = 'var(--warning)', PURPLE = 'var(--purple-text)'
const lin = x => x
const tw = (text, s, k = 0.62) => String(text ?? '').length * s * k
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const pulse = (s, dur) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
// typing progress for a text of n characters (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.max(0.35, String(text || '').length / 22), delay, lin)
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')

// ---------- small local drawings ----------

// a rounded label pill (the LAN / WAN pills, the clock chip, the tabs, top-lane chips). red = a substring drawn red;
// lit 0..1 = a purple fill (a lit tab); warn = an amber outline + amber text; minW = the empty pill's width.
function TagPill({ x, y, text = '', anchor = 'middle', s, o = 1, p = 1, red, lit = 0, glow = 0, warn, minW = 64, c, dx = 0 }) {
  if (o <= 0.001) return null
  const fs = s || 20
  const shown = typ(text, p)
  const W = Math.max(minW, tw(text, fs, 0.6) + 30), H = fs + 14
  const ax = x + dx
  const x0 = anchor === 'start' ? ax : anchor === 'end' ? ax - W : ax - W / 2
  const k = red ? shown.indexOf(red) : -1
  const stroke = warn ? WARN : c || 'var(--text-secondary)'
  return (
    <g opacity={o} data-obj="tag pill">
      {glow > 0.001 && <rect x={x0 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.3 * glow} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={lit > 0.001 ? tint('var(--accent-purple)', Math.round(8 + 22 * clamp(lit))) : 'var(--surface)'} stroke={lit > 0.5 ? PURPLE : stroke} strokeWidth={lit > 0.5 ? 2.6 : 2} />
      <text x={x0 + W / 2} y={y + fs * 0.36} fontSize={fs} fontWeight={800} textAnchor="middle" fill={warn ? WARN : 'var(--text-primary)'}>
        {k >= 0 ? <>{shown.slice(0, k)}<tspan fill={FAULT_TEXT}>{shown.slice(k, k + red.length)}</tspan>{shown.slice(k + red.length)}</> : shown}
      </text>
    </g>
  )
}

// a ring outline around something (drawn under the map so haloed labels stay on top)
function RingMark({ x, y, rx, ry, o = 1, p = 1, c = 'var(--text-primary)', w = 2.6 }) {
  if (o <= 0.001 || p <= 0.001) return null
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={c} strokeWidth={w} opacity={o} pathLength="1" strokeDasharray={`${clamp(p)} 1`} />
}
// a rect outline around a table cell
function CellRing({ x0, y0, x1, y1, o = 1, c = 'var(--text-primary)' }) {
  if (o <= 0.001) return null
  return <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="8" fill="none" stroke={c} strokeWidth="2.4" opacity={o} />
}
// the walk's "you are here" marker: a small purple pin whose tip sits at (x, y)
function WalkPin({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="you are here">
      <path d="M 0 0 C -3 -7 -10 -11 -10 -19 A 10 10 0 1 1 10 -19 C 10 -11 3 -7 0 0 Z" fill="var(--accent-purple)" stroke="var(--text-primary)" strokeWidth="2" />
      <circle cx="0" cy="-19" r="3.6" fill="var(--surface)" />
    </g>
  )
}
// a one-sweep timer ring (cdp b1: "every minute or so")
function SweepTimer({ x, y, p = 0, o = 1 }) {
  if (o <= 0.001) return null
  const a = -Math.PI / 2 + clamp(p) * Math.PI * 2
  const r = 15
  return (
    <g opacity={o} data-obj="timer">
      <circle cx={x} cy={y} r={r} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.4" />
      {p > 0.001 && p < 0.999 && <path d={`M ${x} ${y - r} A ${r} ${r} 0 ${p > 0.5 ? 1 : 0} 1 ${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`} fill="none" stroke={PURPLE} strokeWidth="3.4" strokeLinecap="round" />}
      <line x1={x} y1={y} x2={x + (r - 4) * Math.cos(a)} y2={y + (r - 4) * Math.sin(a)} stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  )
}
// a CDP announcement chip: one rounded box; anchor start / end / middle at (x, y); ok / stop = a small ✓ / neutral ✕ at its end
function AnnChip({ x, y, text, anchor = 'middle', o = 1, ok = 0, stop = 0, s = 18, markLeft }) {
  if (o <= 0.001 || !text) return null
  const W = tw(text, s, 0.64) + 24, H = 32
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o} data-obj="announcement">
      <rect x={x0} y={y - H / 2} width={W} height={H} rx="8" fill={tint('var(--accent-purple)', 16)} stroke={PURPLE} strokeWidth="2.2" />
      <Txt x={x0 + W / 2} y={y + 6.5} s={s} w={800}>{text}</Txt>
      {ok > 0.001 && <Check x={markLeft ? x0 - 4 : x0 + W + 4} y={y - 14} s={0.62} o={ok} />}
      {stop > 0.001 && <XBadge x={x0 + W + 4} y={y - 14} s={0.62} o={stop} tone="neutral" />}
    </g>
  )
}
// a small amber bar that fills upward (hub-spoke b3: head office's bandwidth)
function FillBar({ x0, y0, x1, y1, p = 0, o = 1 }) {
  if (o <= 0.001) return null
  const h = (y1 - y0) * clamp(p)
  return (
    <g opacity={o} data-obj="bandwidth bar">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.8" />
      {h > 0.5 && <rect x={x0 + 1.5} y={y1 - h} width={x1 - x0 - 3} height={h - 1.5} rx="2" fill={WARN} />}
    </g>
  )
}
// a polyline with an optional arrowhead, drawn to progress p
function PathLine({ pts, p = 1, o = 1, c = WARN, w = 4, head = true, glow = 0, dash }) {
  if (o <= 0.001 || p <= 0.001) return null
  const q = partialPts(pts, clamp(p))
  const n = q.length
  const [ex, ey] = q[n - 1], [px, py] = q[n - 2] || q[0]
  const a = Math.atan2(ey - py, ex - px)
  return (
    <g opacity={o}>
      {glow > 0.001 && <path d={dOf(q)} fill="none" stroke={WARN} strokeWidth={w + 10} strokeLinecap="round" strokeLinejoin="round" opacity={0.3 * glow} />}
      <path d={dOf(q)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />
      {head && n >= 2 && <path d={`M ${ex + 4 * Math.cos(a)} ${ey + 4 * Math.sin(a)} L ${ex - 10 * Math.cos(a) - 7 * Math.sin(a)} ${ey - 10 * Math.sin(a) + 7 * Math.cos(a)} L ${ex - 10 * Math.cos(a) + 7 * Math.sin(a)} ${ey - 10 * Math.sin(a) - 7 * Math.cos(a)} Z`} fill={c} />}
    </g>
  )
}

const SW1_LINKS = ['R1-SW1', 'SW1-FrontDesk', 'SW1-ExamRoom', 'SW1-Records', 'SW1-ExamAP', 'SW1-ClinicFiber']
const MAP_LINKS = BRIGHT_LINKS.filter(([, c]) => c !== 'newPC').map(([a, c]) => `${a}-${c}`)
const MAP_IDS = ['BackupISP', 'ISP', 'Cloud', 'modem', 'R1', 'WebHost', 'SW1', 'ClinicFiber', 'AnnexSW', 'FrontDesk', 'ExamRoom', 'Records', 'ExamAP', 'KennelPC']
const allLbl = o => Object.fromEntries(MAP_IDS.map(id => [id, o]))

// ====================================================================================================================
// shape-open (scene open)
// ====================================================================================================================
// how far each link is from R1 (the b0 sweep lights them outward)
const LINK_DIST = { 'R1-SW1': 0, 'R1-ISP': 0, 'modem-R1': 0, 'ISP-Cloud': 1, 'ISP-WebHost': 1, 'BackupISP-modem': 1, 'SW1-FrontDesk': 1, 'SW1-ExamRoom': 1, 'SW1-Records': 1, 'SW1-ExamAP': 1, 'SW1-ClinicFiber': 1, 'ClinicFiber-AnnexSW': 2, 'AnnexSW-KennelPC': 3 }
const OPEN_MEDIA = [['Cat 6', 'cat6', 'cable', 0], ['fiber', 'fiber', 'cable', 0.18], ['coax', 'coax', 'cable', 0.36], ['1 Gbps', 'gbps', 'speed', 0], ['802.11n', 'wifi', 'standard', 0]]

function ShapeOpen({ A, P, scene }) {
  const v = scene.visual, t = A.t, b = A.b, R = A.reduced
  const S = brightSlots(P)
  const fs = P ? 19 : 20
  const G = wbGeo(P)
  // b3: the map leaves for card 1 (labels / tags first, then the shapes shrink toward the card and are gone)
  const wb = A.p('whiteboard', 1.0, 0, easeInOut)
  const textO = 1 - A.p('whiteboard', 0.25)
  const shapeO = 1 - A.p('whiteboard', 0.7, 0.15)
  const mapC = P ? [270, 360] : [485, 292]
  const card1 = G.cards[0]
  const cardC = [card1[0] + G.cw / 2, card1[1] + G.ch / 2]
  const sc = mix(1, P ? 0.4 : 0.3, wb)
  const mx = mix(mapC[0], cardC[0], wb), my = mix(mapC[1], cardC[1], wb)
  const mapT = `translate(${mx} ${my}) scale(${sc}) translate(${-mapC[0]} ${-mapC[1]})`

  // ----- links
  const links = {}
  for (const id of MAP_LINKS) {
    const sweep = pulse(A.since('mapped') - (LINK_DIST[id] ?? 1) * 0.22, 0.7)
    const all = pulse(A.since('shape'), 0.9)
    links[id] = { hi: Math.max(sweep, all) }
  }
  links['ClinicFiber-AnnexSW'].grey = A.p('parking', 0.5)
  ;(v.downLinks || []).forEach((id, i) => { links[`SW1-${id}`].red = pulse(A.since('hangs') - i * 0.35, 0.75) })

  // ----- nodes
  const nodes = {}
  // b1: each device drops on its word: a soft red flash behind it, its screen greys (offline) and its link dims
  const DROP_LINK = { FrontDesk: 'SW1-FrontDesk', ExamRoom: 'SW1-ExamRoom', Records: 'SW1-Records', ExamAP: 'SW1-ExamAP', ClinicFiber: 'SW1-ClinicFiber', KennelPC: 'AnnexSW-KennelPC' }
  ;(v.offline || []).forEach(([ids, cue]) => ids.forEach(id => {
    nodes[id] = { offline: A.p(cue, 0.4), hi: pulse(A.since(cue), 1.1), glowColor: FAULT }
    if (DROP_LINK[id]) links[DROP_LINK[id]].grey = Math.max(links[DROP_LINK[id]].grey || 0, A.p(cue, 0.6))
  }))
  if (!A.on('freezes')) nodes.FrontDesk = { ...nodes.FrontDesk, hi: A.p('booking', 0.4), glowColor: WARN }
  const dead = A.p('supply', 0.5)
  nodes.SW1 = { hi: pulse(A.since('morning'), 1.0), dark: dead, dead }

  // ----- tags on the map
  const tags = []
  OPEN_MEDIA.forEach(([text, slot, cue, d]) => {
    const [x, y, an] = S.media[slot]
    const o = A.p(cue, 0.3, d, backOut) * (1 - A.p('step', 0.4)) * textO
    if (o > 0.001) tags.push({ x, y, anchor: an, text, o: clamp(o), s: fs, c: 'var(--text-secondary)' })
  })
  const faultTag = v.fault || {}
  if (!P) tags.push({ slot: 'left', line: 0, text: faultTag.d, o: A.p('supply', 0.3) * textO, p: tp(A, 'supply', faultTag.d), c: FAULT_TEXT })

  const hulls = {
    all: { o: b === 0 ? 0.6 * (1 - A.p('together', 0.6, 1.3)) : 0, p: A.p('together', 1.1, 0, easeInOut) },
    down: { o: textO * (b >= 2 ? 1 : 0), p: A.p('hull', 1.2, 0, easeInOut), glow: pulse(A.since('desk'), 0.9) },
  }

  // ----- overlays (in map coordinates)
  const Q = brightPoints(P, 0)
  const sw = Q.SW1
  const [swHw, swHh] = halfOf('switch', S.nodes.SW1.s)
  const magK = A.p('cause', 1.3, 0, easeInOut)
  const magO = (b === 2 ? A.p('cause', 0.3) * (1 - A.p('supply', 0.4)) : 0)
  const magXY = [mix(Q.FrontDesk[0] + 30, sw[0] - 24, magK), mix(Q.FrontDesk[1] - 40, sw[1] - 30, magK)]
  const ringO = b === 2 ? A.p('box', 0.3) * (1 - A.p('hull', 0.4)) : 0
  const stillUp = (v.stillUp || []).map((id, i) => ({ id, o: A.p('nothing', 0.3, i * 0.15) * textO }))
  const slotR = S.noBackup
  const slotO = 0.85 * pulse(A.since('backup'), 1.1)

  // ----- the clock chip (dock lane)
  const clockXY = P ? [S.clock[0], 46] : [S.clock[0], 47]
  const clockIn = A.p('saturday', 0.5, 0, easeInOut)
  const down = (v.clockDown || [' · every desk down'])[0]
  let clockText = 'Saturday', clockP = 1
  if (A.on('nine')) { clockText = 'Sat 9:10'; clockP = mix(6 / 8, 1, tp(A, 'nine', '10')) }
  const downP = tp(A, 'once', down)
  if (A.on('once')) clockText = `Sat 9:10${typ(down, downP)}`
  const clockO = clockIn * textO * (P ? 1 - A.p('supply', 0.3) : 1)
  const phoneFault = P ? A.p('supply', 0.3, 0.1) * textO : 0

  // ----- the whiteboard (b3+)
  const cardsO = [
    { o: A.p('whiteboard', 0.3, 0.25), titleP: tp(A, 'whiteboard', 'Saturday outage', 0.35), subP: tp(A, 'whiteboard', 'all desks went dark', 0.85), hi: pulse(A.since('jobs'), 0.7) },
    { o: A.p('contractor', 0.3), titleP: tp(A, 'contractor', 'New contractor'), subP: tp(A, 'starts', P ? 'map by next week' : 'starts next week'), photo: A.p('photo', 0.4, 0, backOut), photoTag: { text: 'last year', o: A.p('year', 0.3), p: tp(A, 'year', 'last year') }, hi: pulse(A.since('jobs') - 0.35, 0.7) },
    { o: A.p('merging', 0.3), titleP: tp(A, 'merging', 'Merger'), subO: [A.p('north', 0.3), A.p('card3', 0.3)], hi: pulse(A.since('jobs') - 0.7, 0.7) },
    { o: A.p('riverside', 0.3), titleP: tp(A, 'riverside', 'Riverside'), subP: tp(A, 'spine', 'why spine and leaf?'), subO: [A.p('spine', 0.2)], film: A.p('xrays', 0.4), rack: A.p('data', 0.4), hi: pulse(A.since('jobs') - 1.05, 0.7) },
  ]
  const outlines = [1, 2, 3].map((i, k) => A.p('three', 0.4, k * 0.15) * (1 - clamp(cardsO[i].o * 1.5)))
  const boardO = b >= 3 ? 1 : 0
  const frameO = A.p('whiteboard', 0.6, 0.3)

  // ----- the four questions (b5–b6)
  const H = v.heading || [['The network’s shape', 'underneath'], ['= its topology', 'topology']]
  const full = `${H[0][0]} ${H[1][0]}`
  let heading
  if (A.on('decides')) heading = { text: 'What the shape decides', p: tp(A, 'decides', 'What the shape decides') }
  else if (P && A.on('topology')) heading = { text: full, p: mix(H[0][0].length / full.length, 1, tp(A, 'topology', H[1][0])) }
  else heading = { text: H[0][0], p: tp(A, 'underneath', H[0][0]), text2: P ? undefined : H[1][0], p2: tp(A, 'topology', H[1][0]) }
  heading.o = A.p('underneath', 0.2)
  const rowCues = v.rowCues || ['breaks', 'costs', 'grows', 'troubleshoot']
  const rows = rowCues.map((k, n) => ({ o: A.p(k, 0.3), p: tp(A, k, ['What breaks?', 'What does it cost?', 'How does it grow?', 'How to troubleshoot?'][n]) }))
  const compact = A.p('keep', 0.8, 0, easeInOut)
  const loop = A.on('again') ? 1 : Math.min(0.98, A.p('every', 2.0, 0, lin))

  return (
    <g>
      {shapeO > 0.001 && (
        <g transform={mapT}>
          <g opacity={shapeO}>
            <RingMark x={sw[0]} y={sw[1]} rx={swHw + 14} ry={swHh + 16} o={ringO} p={A.p('box', 0.5)} />
          </g>
          <BrightMap P={P} t={t} reduced={R} oAll={shapeO} nodes={nodes} links={links} lbl={allLbl(textO)} annexO={textO} hulls={hulls} tags={tags}>
            <g opacity={textO}>
              {slotO > 0.001 && <rect x={slotR[0]} y={slotR[1]} width={slotR[2] - slotR[0]} height={slotR[3] - slotR[1]} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 5" opacity={slotO} />}
              {stillUp.map(({ id, o }) => { const [hw, hh] = halfOf(S.nodes[id].type, S.nodes[id].s); return <Check key={id} x={Q[id][0] + hw + 4} y={Q[id][1] - hh + 2} s={0.62} o={o} /> })}
              {!R && <Ring x={sw[0] + swHw - 2} y={sw[1] - swHh - 2} s={A.since('failed')} r={16} color={FAULT} />}
              {magO > 0.001 && <StoryGlyph kind="magnifier" x={magXY[0]} y={magXY[1]} s={1.2} o={magO} />}
            </g>
          </BrightMap>
        </g>
      )}
      {/* the clock chip (dock lane) and the phone's fault tag (top lane) */}
      <g transform={`translate(${-30 * (1 - clockIn)} 0)`}>
        <TagPill x={clockXY[0]} y={clockXY[1]} anchor="start" s={fs} text={clockText} p={A.on('nine') && !A.on('once') ? clockP : 1} red={A.on('once') ? typ(down, downP).replace(/^ · /, '') : undefined} o={clockO} minW={P ? 120 : 130} />
      </g>
      {P && <TagPill x={270} y={46} s={19} text={faultTag.p} p={tp(A, 'supply', faultTag.p, 0.1)} red={faultTag.p ? typ(faultTag.p, tp(A, 'supply', faultTag.p, 0.1)).replace(/^SW1: /, '') : undefined} o={phoneFault} />}
      {boardO > 0 && (
        <g>
          <Whiteboard P={P} deck={WB_DECK_16} frameO={frameO} cards={cardsO} />
          {outlines.map((o, k) => {
            if (o <= 0.001) return null
            const [cx, cy] = G.cards[k + 1]
            return <rect key={k} x={cx} y={cy} width={G.cw} height={G.ch} rx="6" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" opacity={o} />
          })}
        </g>
      )}
      {b >= 5 && <FourQs P={P} heading={heading} slots={A.p('decides', 0.4)} rows={rows} compact={compact} loop={loop} />}
    </g>
  )
}

// ====================================================================================================================
// shape-views (scene shape)
// ====================================================================================================================
function ShapeViews({ A, P, scene }) {
  const v = scene.visual, t = A.t, b = A.b, R = A.reduced
  const S = brightSlots(P)
  const fs = P ? 19 : 20
  const mapO = b < 3 ? 1 : b === 3 ? 1 - A.p('second', 0.4) : 0
  const lay = P ? 'p' : 'd'
  // ---- b0: LAN / WAN
  const offT = 1 - A.p('topology', 0.35)
  const bndO = A.p('lan', 0.25) * offT
  const pills = v.pills || {}
  const pillText = (spec, k1, k2) => {
    const L = spec[lay]
    if (A.on(k2)) return { text: L[1][0], p: mix(L[0][0].length / L[1][0].length, 1, tp(A, k2, L[1][0].slice(L[0][0].length))) }
    if (A.on(k1)) return { text: L[0][0], p: tp(A, k1, L[0][0]) }
    return { text: '', p: 1 }
  }
  const lanP = pillText(pills.lan, 'lan', 'local'), wanP = pillText(pills.wan, 'wan', 'wide')
  const pillO = A.p('two', 0.3) * offT
  const lanGlow = 1 - A.p('wan', 0.4)
  const wanHi = A.p('wan', 0.4) * offT
  const nodes = {
    SW1: { hi: A.p('switch', 0.3) * lanGlow },
    FrontDesk: { hi: A.p('pcs', 0.3) * lanGlow }, ExamRoom: { hi: A.p('pcs', 0.3) * lanGlow },
    Records: { hi: A.p('servers', 0.3) * lanGlow },
    ISP: { hi: pulse(A.since('apart'), 1.0) }, Cloud: { hi: pulse(A.since('apart'), 1.0) }, BackupISP: { hi: pulse(A.since('apart'), 1.0) },
  }
  // ---- b1: physical vs logical
  const tabsO = (b >= 1 ? A.p('tabs', 0.4) : 0) * mapO
  const physLit = b === 1 ? A.p('phys', 0.3) * (1 - A.p('logic', 0.3)) : b >= 2 ? A.p('differ', 0.3) * (1 - A.p('logically', 0.3)) : 0
  const logLit = b === 1 ? A.p('logic', 0.3) : b >= 2 ? clamp(1 - A.p('differ', 0.3) + A.p('logically', 0.3)) : 0
  const thick = b === 1 ? A.p('cables', 0.5) * (1 - A.p('logic', 0.4)) : 0
  const flowO = b === 1 ? A.p('flows', 0.4) : b === 2 ? 1 - A.p('differ', 0.4) : 0
  const allPulse = pulse(A.since('topology'), 0.9)
  const links = {}
  // «cables»: the cables thicken and glow once (a highlight layer the eye and the stillness scan both see)
  const cableGlow = b === 1 ? pulse(A.since('cables'), 1.6) : 0
  for (const id of MAP_LINKS) links[id] = { hi: Math.max(allPulse, cableGlow), thick }
  ;['modem-R1', 'R1-ISP', 'BackupISP-modem', 'ISP-Cloud', 'ISP-WebHost'].forEach(id => { links[id].hi = Math.max(links[id].hi, wanHi) })
  // «port»: big plug dots pop in at both ends of SW1's six links (drawn here: the shared Link's dots are r 4.5)
  const Q1 = brightPoints(P, 0)
  const plugDots = b === 1 ? SW1_LINKS.flatMap((id, i) => {
    const [a, c] = id.split('-')
    const pa = Q1[a], pc = Q1[c]
    const len = Math.hypot(pc[0] - pa[0], pc[1] - pa[1]) || 1
    const rOf = n => { const nd = S.nodes[n]; const [hw, hh] = halfOf(nd.type, nd.s); return Math.max(hw, hh) * 0.8 }
    const k = A.p('port', 0.35, i * 0.12, backOut) * (1 - A.p('logic', 0.4))
    return [[pa, pc, rOf(a)], [pc, pa, rOf(c)]].map(([from, to, r], j) => ({ key: `${id}${j}`, x: from[0] + ((to[0] - from[0]) / len) * r, y: from[1] + ((to[1] - from[1]) / len) * r, k }))
  }) : []
  // «flows»: a packet chip travels FrontDesk → SW1 → R1 → ISP → WebHost (and keeps going round until «differ»)
  const flowPts = ['FrontDesk', 'SW1', 'R1', 'ISP', 'WebHost'].map(id => Q1[id])
  const fs1 = A.since('flows')
  const pktO = b === 1 ? A.p('flows', 0.3) : b === 2 ? 1 - A.p('differ', 0.3) : 0
  const pktK = b === 1 && Number.isFinite(fs1) && fs1 >= 0 ? (fs1 / 2.6) % 1 : b === 2 ? (((A.t + 3) / 2.6) % 1) : 0
  const pktXY = pointAlong(flowPts, pktK)
  // the lit tab's meaning, typed in empty space (desktop under the tabs; phone in the free band left of R1–SW1)
  const capD = ['Physical = cables and ports', 'Logical = how the data flows'], capP = [['Physical =', 'cables, ports'], ['Logical =', 'how data flows']]
  const caps = P ? capP : capD
  const capCue = [b === 1 ? 'phys' : 'differ', b === 1 ? 'logic' : 'logically']
  const capO = [b === 1 ? A.p('phys', 0.3) * (1 - A.p('logic', 0.3)) : b === 2 ? A.p('differ', 0.3) * (1 - A.p('logically', 0.3)) : 0,
    b === 1 ? A.p('logic', 0.3) : b === 2 ? (1 - A.p('differ', 0.3)) + A.p('logically', 0.3) : 0].map(o => clamp(o) * (b === 3 ? 0 : 1))
  const capXY = P ? [310, 282] : [40, 378]
  // the logical flow FrontDesk → SW1 → R1 → ISP → WebHost (moving dashes in the data's direction)
  ;[['SW1-FrontDesk', -1], ['R1-SW1', -1], ['R1-ISP', 1], ['ISP-WebHost', 1]].forEach(([id, dir]) => { links[id].flow = flowO; links[id].dir = dir })
  // ---- b2: the physical path vs the tunnel
  const pathHi = b === 2 ? A.p('physically', 0.4) * (1 - A.p('logically', 0.4)) : 0
  const pathGrey = b >= 2 ? A.p('logically', 0.4) : 0
  ;['R1-ISP', 'ISP-Cloud'].forEach(id => { links[id].hi = Math.max(links[id].hi, pathHi); links[id].grey = pathGrey })
  links['ISP-Cloud'].hi = Math.max(links['ISP-Cloud'].hi, pulse(A.since('internet'), 0.9))
  const hopO = i => (b === 2 ? A.p('physically', 0.3, 0.3 + i * 0.35) * (1 - A.p('logically', 0.3)) : 0)
  const tunnel = b >= 2 ? { o: 1, p: A.p('vpn', 1.3, 0, easeInOut), glow: b === 2 ? A.p('neighbors', 0.4) * (1 - A.p('logically', 0.5, 0.6)) : 0 } : null
  // the `tun` slot: each set fades in on its cue (whole words, no typing: the last one has ~1 s before the scene moves on)
  const tunSets = v.tun || []
  const tags = []
  tags.push({ slot: 'edge', text: (v.edgeTag || ['edge'])[0], o: A.p('wan', 0.3) * offT, p: tp(A, 'wan', 'edge') })
  tags.push({ slot: 'wanL', text: (v.rentedTag || ['rented line'])[0], o: A.p('rented', 0.3) * offT, p: tp(A, 'rented', 'rented line') })
  if (b === 2) tunSets.forEach(([lines, cue], k) => {
    const o = A.p(cue, 0.3) * (tunSets[k + 1] ? 1 - A.p(tunSets[k + 1][1], 0.2) : 1)
    if (o > 0.001) lines.forEach((txt, i) => { if (txt) tags.push({ slot: 'tun', line: i, text: txt, o }) })
  })
  // ---- b3: the VLAN star
  const L = shapeLayouts(P).vlanStar
  const starO = b === 3 ? A.p('second', 0.5, 0.3) : b > 3 ? 1 : 0
  const at = id => L.nodes.find(n => n.id === id).at
  const snNodes = {}
  const snLinks = { 'router-sw': { p: A.p('router', 0.5), hi: pulse(A.since('cable'), 0.9) } }
  for (let i = 1; i <= 6; i++) {
    snNodes[`pc${i}`] = { o: A.p('six', 0.3, (i - 1) * 0.28, backOut) }
    snLinks[`sw-pc${i}`] = { p: A.p('six', 0.4, (i - 1) * 0.28), hi: pulse(A.since('cable'), 0.9) }
  }
  const hullR = Object.fromEntries(L.hulls.map(h => [h.id, h]))
  const vs = v.vlanStar || {}
  const starHullO = A.p('star', 0.3) * (1 - A.p('staff', 0.4))
  const apart = pulse(A.since('twonets'), 1.2)
  const grpO = [A.p('staff', 0.3), A.p('guest', 0.3)]
  const vlanK = A.p('vlans', 0.4)
  // the "only through a router" path
  const sp = P ? at('pc1') : at('pc3'), gp = P ? at('pc4') : at('pc4')
  const swp = at('sw'), rtp = at('router')
  // up one side of the router link, through the router, down the other side: two wide lanes so the trip up and back down
  // reads; a packet chip rides it on a loop and the router glows as the packet passes through
  const pcH = P ? 17 : 20, swH = P ? 15 : 18, lane = P ? 18 : 26
  const rPath = [[sp[0] + (P ? 10 : 0), sp[1] - pcH], [swp[0] - lane, swp[1] + swH], [swp[0] - lane, rtp[1]], [swp[0] + lane, rtp[1]], [swp[0] + lane, swp[1] + swH], [gp[0] - (P ? 10 : 0), gp[1] - pcH]]
  const rP = A.p('router', 2.2, 0.5, lin)
  const legMid = [(swp[1] + rtp[1]) / 2, swp[0] - lane, swp[0] + lane]
  const rs = A.since('router') - 2.8
  const rLoop = b >= 3 && Number.isFinite(rs) && rs >= 0 ? (rs / 3.2) % 1 : b > 3 ? (A.t / 3.2) % 1 : -1
  const rPkt = rLoop >= 0 ? pointAlong(rPath, rLoop) : null
  const rtGlow = rLoop >= 0 ? clamp(1 - Math.abs(rLoop - 0.5) * 6) : 0
  const rtTag = vs.router || {}
  snNodes.router = { o: A.p('router', 0.4), hi: rtGlow }
  // the "physical star" tag → "cables unchanged ✓" → "→ check the logical setup"
  const tagA = A.on('cable') ? (vs.unchanged || ['cables unchanged ✓'])[0] : (vs.star || ['physical star'])[0]
  const tagAP = A.on('cable') ? tp(A, 'cable', tagA) : tp(A, 'star', tagA)
  const tagAO = A.p('star', 0.3) * (P ? 1 - A.p('check', 0.3) : 1 - A.p('check', 0.4))
  const chk = vs.check || {}
  const chkText = P ? chk.p : chk.d
  const starTagAt = hullR.star.tagAt
  const chkAt = P ? [270, 640] : [480, 506]
  return (
    <g>
      {mapO > 0.001 && (
        <BrightMap P={P} t={t} reduced={R} oAll={mapO} nodes={nodes} links={links} annexO={1 - bndO} boundary={{ o: bndO, p: A.p('lan', 1.3, 0, easeInOut) }} tunnel={tunnel} tags={tags}>
          {S.hops.map((h, i) => hopO(i) > 0.001 && <TagPill key={i} x={h[0]} y={h[1]} s={fs} text={String(i + 1)} warn o={hopO(i)} minW={34} />)}
          {plugDots.map(d => d.k > 0.001 && <circle key={d.key} cx={d.x} cy={d.y} r={7 * clamp(d.k, 0, 1.3)} fill="var(--text-primary)" stroke="var(--background)" strokeWidth="2" opacity={clamp(d.k)} />)}
          {pktO > 0.001 && <SmallPkt x={pktXY[0]} y={pktXY[1]} o={pktO} />}
          {caps.map((c, i) => capO[i] > 0.001 && (Array.isArray(c) ? c : [c]).map((ln, j) => <Lt key={`cap${i}${j}`} x={capXY[0]} y={capXY[1] + j * 24} s={fs} w={800} anchor="start" o={capO[i]}>{typ(ln, tp(A, capCue[i], ln, j * 0.4))}</Lt>))}
        </BrightMap>
      )}
      {/* LAN / WAN pills, then the Physical / Logical tabs */}
      {pillO > 0.001 && S.pills.map((pl, i) => {
        const tx = i === 0 ? lanP : wanP
        return <TagPill key={i} x={pl[0]} y={pl[1]} anchor={pl[2]} s={fs} text={tx.text} p={tx.p} o={pillO} minW={P ? 70 : 80} />
      })}
      {tabsO > 0.001 && S.tabs.map((tb, i) => (
        <TagPill key={`t${i}`} x={tb[0]} y={P ? tb[1] : tb[1] - 6} anchor={tb[2]} s={fs} text={(v.tabs || [['Physical'], ['Logical']])[i][0]} lit={i === 0 ? physLit : logLit} o={tabsO} c="var(--text-secondary)" />
      ))}
      {/* b3: the VLAN star */}
      {starO > 0.001 && (
        <g opacity={starO}>
          <Hull rect={hullR.star.rect} o={starHullO} p={A.p('star', 0.9, 0, easeInOut)} />
          {['staff', 'guest'].map((id, i) => (
            <g key={id} transform={`translate(${(i ? 1 : -1) * 14 * apart} 0)`}>
              <Hull rect={hullR[id].rect} o={grpO[i]} p={A.p(id, 0.8, 0, easeInOut)} glow={apart} r={P ? 30 : 16} />
            </g>
          ))}
          <PathLine pts={rPath} p={rP} o={A.p('router', 0.3, 0.4)} head={false} />
          <ShapeNet P={P} t={t} reduced={R} layout={L} nodes={snNodes} links={snLinks} />
          {/* ▲ on the way up, ▼ on the way down, ▼ into the guest PC */}
          {[[legMid[1], legMid[0], -1, 0.35], [legMid[2], legMid[0], 1, 0.6]].map(([x, y, d, at0], i) => {
            const o = clamp((rP - at0) * 8) * A.p('router', 0.3, 0.4)
            return o > 0.001 && <path key={`ah${i}`} d={`M ${x} ${y + d * 9} L ${x - 9} ${y - d * 7} L ${x + 9} ${y - d * 7} Z`} fill={WARN} opacity={o} />
          })}
          {rPkt && <SmallPkt x={rPkt[0]} y={rPkt[1]} />}
          {['staff', 'guest'].map((id, i) => {
            const h = hullR[id]
            const base = vs.groups ? vs.groups[i].tag : id, vl = vs.groups ? vs.groups[i].vlan : `${id} VLAN`
            const text = vlanK > 0.5 ? vl : base
            return <Lt key={`g${id}`} x={h.tagAt[0] + (i ? 1 : -1) * 14 * apart} y={h.tagAt[1]} s={fs} w={800} anchor={h.tagAt[2]} o={grpO[i]}>{vlanK > 0.5 ? typ(text, mix(base.length / vl.length, 1, A.p('vlans', 0.4, 0, lin))) : text}</Lt>
          })}
          {P
            ? (rtTag.p || []).map((ln, i) => <Lt key={`rt${i}`} x={300} y={132 + i * 24} s={19} w={800} anchor="start" o={A.p('router', 0.3, 0.3)}>{typ(ln, tp(A, 'router', ln, 0.3 + i * 0.4))}</Lt>)
            : <Lt x={520} y={100} s={20} w={800} anchor="start" o={A.p('router', 0.3, 0.3)}>{typ(rtTag.d, tp(A, 'router', rtTag.d, 0.3))}</Lt>}
          <Lt x={starTagAt[0]} y={starTagAt[1]} s={fs} w={800} anchor={starTagAt[2]} o={tagAO}>{typ(tagA, tagAP)}</Lt>
          <Lt x={chkAt[0]} y={chkAt[1]} s={fs} w={800} anchor="middle" o={A.p('check', 0.3, 0.2)}>{typ(chkText, tp(A, 'check', chkText, 0.2))}</Lt>
        </g>
      )}
    </g>
  )
}


// ====================================================================================================================
// cdp-walk (scene cdp)
// ====================================================================================================================
const DESKS = ['FrontDesk', 'ExamRoom', 'Records', 'ExamAP']
const ASIDE = ['BackupISP', 'modem', 'WebHost']
const CDP_COLS = [64, 250, 410, 560, 740]
// where the walk's pin stands beside each device ([x, y] of its tip)
const PIN_AT = {
  d: { SW1: [534, 331], R1: [508, 224], ISP: [508, 118], ClinicFiber: [632, 337] },
  p: { SW1: [292, 356], R1: [246, 232], ISP: [246, 116], ClinicFiber: [376, 372] },
}
const CELL_KEYS = ['dev', 'local', 'cap', 'plat', 'port']

// the neighbor table: desktop five columns (IOS / Packet Tracer header names); phone two lines a row, in the same order as
// its two header lines (line 1: Device ID · Local Intrfce · Cap; line 2: Platform · Port ID). b4's "mine" / "theirs" are
// amber tspans placed right after "Local Intrfce" and "Port ID" (the capability and platform columns are faded then).
function CdpTable({ P, o = 1, prompt, promptP = 1, headerP = 1, headersD = [], rows = [], hiRow = [], em = {}, gig = 0, colO = {}, hdRing = [0, 0], mine = 0, theirs = 0 }) {
  if (o <= 0.001) return null
  const box = P ? [24, 440, 516, 650] : [40, 400, 920, 512]
  const gigParts = text => {
    const w = gig > 0.5 && /^(Gig|Fas) /.test(text)
    return w ? <><tspan fill={WARN}>{text.slice(0, 3)}</tspan>{text.slice(3)}</> : text
  }
  const tag = (txt, k) => (k > 0.001 ? <tspan fill={WARN} fontWeight={800} fillOpacity={k}>{`  ← ${txt}`}</tspan> : null)
  if (!P) {
    return (
      <g opacity={o} data-obj="neighbor table">
        <rect x={box[0]} y={box[1]} width={box[2] - box[0]} height={box[3] - box[1]} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
        <Txt x={64} y={424} s={20} w={700} anchor="start" mono>{typ(prompt, promptP)}</Txt>
        {headersD.map((h, i) => {
          const co = i === 2 ? dflt1(colO.cap) : i === 3 ? dflt1(colO.plat) : 1
          return (
            <text key={i} x={CDP_COLS[i]} y={452} fontSize={19} fontWeight={700} textAnchor="start" fill="var(--text-secondary)" opacity={co}>
              {typ(h, clamp(headerP * 5 - i))}{i === 1 ? tag('mine', mine) : i === 4 ? tag('theirs', theirs) : null}
            </text>
          )
        })}
        {[0, 1].map(k => hdRing[k] > 0.001 && <CellRing key={`hr${k}`} x0={CDP_COLS[k ? 4 : 1] - 8} y0={433} x1={CDP_COLS[k ? 4 : 1] + tw(headersD[k ? 4 : 1], 19, 0.57) + 6} y1={460} o={hdRing[k]} />)}
        {rows.map((r, ri) => {
          if (dflt1(r.o) <= 0.001) return null
          const y = 478 + ri * 26
          const total = r.cells.join('').length
          let used = 0
          return (
            <g key={ri} opacity={r.o}>
              {(hiRow[ri] || 0) > 0.001 && <rect x={52} y={y - 21} width={856} height={28} rx="7" fill={tint('var(--accent-purple)', 16)} opacity={hiRow[ri]} />}
              {r.cells.map((c, i) => {
                const pc = clamp(((dflt1(r.p) * total) - used) / c.length); used += c.length
                const co = i === 2 ? dflt1(colO.cap) : i === 3 ? dflt1(colO.plat) : 1
                const ring = (em[ri] || {})[CELL_KEYS[i]] || 0
                return (
                  <g key={i} opacity={co}>
                    {ring > 0.001 && <CellRing x0={CDP_COLS[i] - 8} y0={y - 21} x1={CDP_COLS[i] + tw(c, 20, 0.6) + 8} y1={y + 7} o={ring} />}
                    <Txt x={CDP_COLS[i]} y={y} s={20} w={700} anchor="start">{pc >= 0.999 ? gigParts(c) : typ(c, pc)}</Txt>
                  </g>
                )
              })}
            </g>
          )
        })}
      </g>
    )
  }
  // phone
  const hd = (text, fo = 1) => <tspan fillOpacity={fo}>{text}</tspan>
  return (
    <g opacity={o} data-obj="neighbor table">
      <rect x={box[0]} y={box[1]} width={box[2] - box[0]} height={box[3] - box[1]} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      <Txt x={36} y={466} s={19} w={700} anchor="start" mono>{typ(prompt, promptP)}</Txt>
      <g opacity={clamp(headerP * 1.5)}>
        <text x={36} y={492} fontSize={19} fontWeight={700} fill="var(--text-secondary)">{hd('Device ID · ')}{hd('Local Intrfce')}{tag('mine', mine)}{hd(' · Cap', dflt1(colO.cap))}</text>
        <text x={36} y={514} fontSize={19} fontWeight={700} fill="var(--text-secondary)">{hd('Platform · ', dflt1(colO.plat))}{hd('Port ID')}{tag('theirs', theirs)}</text>
      </g>
      {rows.map((r, ri) => {
        if (dflt1(r.o) <= 0.001) return null
        const y = ri ? 600 : 542
        const c = r.cells
        const lines = [[[c[0], 'dev'], [' · ', null], [c[1], 'local'], [' · ', 'capSep'], [c[2], 'cap']], [[c[3], 'plat'], [' · ', 'platSep'], [c[4], 'port']]]
        return (
          <g key={ri} opacity={r.o * clamp(dflt1(r.p) * 1.4)}>
            {(hiRow[ri] || 0) > 0.001 && <rect x={30} y={y - 20} width={480} height={50} rx="7" fill={tint('var(--accent-purple)', 16)} opacity={hiRow[ri]} />}
            {lines.map((ln, li) => (
              <text key={li} x={36} y={y + li * 24} fontSize={19} fontWeight={700} fill="var(--text-primary)">
                {ln.map(([t1, k], i) => {
                  const ring = k ? (em[ri] || {})[k] || 0 : 0
                  const fo = k === 'cap' || k === 'capSep' ? dflt1(colO.cap) : k === 'plat' || k === 'platSep' ? dflt1(colO.plat) : 1
                  const g = gig > 0.5 && k && /^(Gig|Fas) /.test(t1)
                  return <tspan key={i} fill={ring > 0.5 ? WARN : undefined} fontWeight={ring > 0.5 ? 900 : undefined} fillOpacity={fo}>{g ? <><tspan fill={WARN}>{t1.slice(0, 3)}</tspan>{t1.slice(3)}</> : t1}</tspan>
                })}
              </text>
            ))}
          </g>
        )
      })}
    </g>
  )
}
const dflt1 = v => (v == null ? 1 : v)

function CdpWalk({ A, P, scene }) {
  const v = scene.visual, t = A.t, b = A.b, R = A.reduced
  const S = brightSlots(P)
  const fs = P ? 19 : 20
  const Q = brightPoints(P, 0)
  const lay = P ? 'p' : 'd'
  // ----- the map's state
  const diag = A.p('diagram', 0.6)
  const gone = A.p('guess', 0.5)
  // the phone's table spans the full width (real IOS column names), so the annex column steps out while it shows; the
  // walk then names AnnexSW once R1's table has gone (phone) or on the hop to ClinicFiber (desktop)
  const tblO = b === 2 ? A.p('type', 0.4) : b === 3 || b === 4 ? 1 : b === 5 ? 1 - A.p('missing', 0.4) : b === 6 ? A.p('again', 0.4) * (1 - A.p('drawn', 0.4)) : 0
  const annexCol = P ? 1 - tblO : 1
  const nodes = {}, lbl = {}
  // the end devices: unknown (25% + "?") → gone under the table → back at 25% (b5) → found by the MAC table
  DESKS.forEach((id, i) => {
    let o = 1, q = 0, l = null
    if (b === 0) { o = mix(1, 0.25, diag) * (1 - gone); q = diag }
    else if (b <= 4) o = 0
    else if (b === 5) { const f = A.p('mac', 0.4, i * 0.45); o = A.p('missing', 0.4) * mix(0.25, 1, f); q = 1 - f; l = f }
    else if (b === 6) o = clamp((1 - A.p('again', 0.4)) + A.p('drawn', 0.4))
    nodes[id] = { o: clamp(o), q, hi: 0.8 * pulse(A.since(i < 2 ? 'pcs' : 'access'), 0.9) + 0.6 * pulse(A.since('guess'), 0.7) }
    if (l != null) lbl[id] = l * nodes[id].o
  })
  // KennelPC: unknown, gone, back on «cables»
  {
    let o = 1, q = 0
    if (b === 0) { o = mix(1, 0.25, diag) * (1 - gone); q = diag }
    else if (b <= 4) o = 0
    else if (b === 5) o = A.p('cables', 0.4)
    else if (b === 6) o = clamp(1 - A.p('again', 0.4) + A.p('drawn', 0.4))
    nodes.KennelPC = { o: o * annexCol, q }
  }
  // AnnexSW: a switch the walk finds in b6 (25% + "?" until then)
  const annexFound = b < 6 ? 0 : P ? A.p('drawn', 0.4) : A.p('walking', 0.4, 1.5)
  nodes.AnnexSW = { o: (b === 0 ? mix(1, 0.25, diag) : b < 6 ? 0.25 : mix(0.25, 1, annexFound)) * annexCol, q: b === 0 ? diag : 1 - annexFound }
  lbl.AnnexSW = b === 0 ? 1 - diag : annexFound * nodes.AnnexSW.o
  // set aside: BackupISP, the modem and WebHost at 25% from b0's «diagram» to b5; WebHost back with ISP's hop, the rest «drawn»
  ASIDE.forEach(id => {
    let o = b === 0 ? mix(1, 0.25, diag) : b < 6 ? 0.25 : 1
    if (b === 6) o = id === 'WebHost' ? mix(0.25, 1, A.p('walking', 0.4)) : mix(0.25, 1, A.p('drawn', 0.4))
    nodes[id] = { o }
  })
  // SW1 glows: the announcement lands (b1), "on SW1" (b2)
  nodes.SW1 = { hi: Math.max(pulse(A.since('plugged'), 1.0), b === 2 ? A.p('sw1', 0.3) * (1 - A.p('type', 0.4, 0.8)) : 0) }
  // ----- links: faint dashes once unknown; drawn solid as CDP (or the MAC table) finds them
  const dash = A.p('diagram', 0.6) * (1 - A.p('drawn', 0.5, 0.4))
  const found = {
    'R1-SW1': A.p('r1row', 0.6), 'SW1-ClinicFiber': A.p('clinicfiber', 0.6),
    'SW1-FrontDesk': A.p('mac', 0.5, 0), 'SW1-ExamRoom': A.p('mac', 0.5, 0.45), 'SW1-Records': A.p('mac', 0.5, 0.9), 'SW1-ExamAP': A.p('mac', 0.5, 1.35),
    'AnnexSW-KennelPC': A.p('cables', 0.6), 'R1-ISP': A.p('again', 0.6), 'ISP-Cloud': A.p('walking', 0.6), 'ISP-WebHost': A.p('walking', 0.6),
    'ClinicFiber-AnnexSW': A.p('walking', 0.6, 1.5), 'BackupISP-modem': A.p('drawn', 0.6), 'modem-R1': A.p('drawn', 0.6),
  }
  const links = {}
  for (const id of MAP_LINKS) links[id] = { dash, solid: found[id] || 0 }
  // b7: R1's two provider links highlight; CDP is switched off on both (neutral ✕)
  ;['R1-ISP', 'modem-R1'].forEach(id => { links[id].hi = b === 7 ? A.p('habit', 0.4) * (1 - A.p('off', 0.4, 1.2)) : 0; links[id].stop = A.p('off', 0.3, 0.7) })
  const annexO = P ? annexCol : b === 0 ? 1 - A.p('guess', 0.4) : b < 6 ? 0 : b === 6 ? A.p('walking', 0.4, 1.5) : 1
  // ----- b0–b1: the CDP / LLDP tag lines in the cleared bottom band
  const tl = v.tagLines || {}
  const L1 = tl.cdp || [], L2 = tl.lldp || [], L2p = tl.lldpPhone || []
  const lineXY = S.cdpLines
  const anchorTL = P ? 'start' : 'middle'
  const pick = (list, timers) => {
    let text = '', p = 1
    for (const [tx, cue] of list) if (A.on(cue)) { const prev = text; text = tx; p = typeof tx === 'string' && prev && tx.startsWith(prev) ? mix(prev.length / tx.length, 1, tp(A, cue, tx.slice(prev.length))) : tp(A, cue, tx) }
    if (timers && A.on(timers[1])) { text = timers[0]; p = tp(A, timers[1], timers[0]) }
    return { text, p }
  }
  const tm = v.timers || [['CDP: every 60 s', 'sixty'], ['LLDP: every 30 s', 'thirty']]
  const la = pick(L1, tm[0])
  const l2list = P ? L2p.map(([tx, cue]) => [Array.isArray(tx) ? tx[0] : tx, cue]) : L2
  const lb = pick(l2list, tm[1])
  const l3 = P ? (L2p.find(([tx]) => Array.isArray(tx)) || [[null, '']])[0][1] : null
  const tagO = (b <= 1 ? 1 : b === 2 ? 1 - A.p('sw1', 0.3) : 0) * (1 - 0.4 * A.p('command', 0.4))
  const l3O = P && l3 ? A.p('link', 0.3) * (1 - A.p('minute', 0.3)) : 0
  // ----- b1: the timer and the announcement chip
  const timerO = b === 1 ? A.p('minute', 0.3) * (1 - A.p('announces', 0.4)) : 0
  const ann = v.announce || []
  let annText = '…'
  for (const [tx, cue] of ann) if (A.on(cue)) annText = tx
  const annK = A.p('announces', 4.2, 0, easeInOut)
  const land = A.p('plugged', 0.45, 0, easeInOut)
  const annO = b === 1 ? A.p('announces', 0.3) * (1 - A.p('plugged', 0.25, 0.25)) : 0
  const downChip = (k, lnd) => {
    const y = P ? mix(268, 298, k) : mix(258, 282, k)
    const x = P ? 282 : 466
    return { x: mix(x, Q.SW1[0] + (P ? -40 : 40), lnd), y: mix(y, Q.SW1[1] - 4, lnd), anchor: lnd > 0.5 ? 'middle' : P ? 'start' : 'end' }
  }
  const dc = downChip(annK, land)
  const promptO = b === 1 ? A.p('command', 0.3) : b === 2 ? 1 - A.p('type', 0.3) : 0
  // ----- the tables (SW1's in b2–b5, R1's in b6)
  const sw1T = v.sw1Table || {}, r1T = v.r1Table || {}
  const tableO = tblO
  const isR1 = b === 6
  const rows = isR1
    ? (r1T.rows || []).map((r, i) => ({ cells: r.cells, o: A.p('again', 0.3, 0.3 + i * 0.4), p: 1 }))
    : (sw1T.rows || []).map(r => ({ cells: r.cells, o: A.p(r.cue, 0.2), p: tp(A, r.cue, r.cells.join('')) }))
  const hiRow = b === 3 ? [A.p('sentence', 0.3) * (1 - A.p('clinicfiber', 0.3)), A.p('clinicfiber', 0.3)] : []
  const ring = (k, nxt, d = 0) => A.p(k, 0.3, d) * (nxt ? 1 - A.p(nxt, 0.3) : 1)
  const em = b === 3 ? {
    0: { dev: ring('r1row', 'router'), cap: ring('router', 'my'), plat: ring('router', 'my'), local: ring('my', 'own'), port: ring('own', 'clinicfiber') },
    1: { cap: ring('switch', 'fa05'), local: ring('fa05') },
  } : {}
  const gig = b === 2 ? A.p('gigfas', 0.3) : b === 3 ? 1 - A.p('sentence', 0.3) : 0
  const colO = b === 4 ? { cap: 1 - A.p('mixup', 0.4), plat: 1 - A.p('mixup', 0.4) } : {}
  const hdRing = b === 4 ? [A.p('mixup', 0.3), A.p('mixup', 0.3, 0.9)] : [0, 0]
  const mineO = b === 4 ? A.p('mine', 0.3) : 0, theirsO = b === 4 ? A.p('theirs', 0.3) : 0
  // ----- b2: the Gig / Fas key (desktop: the dock lane's right part; phone: the top lane, swapping with the dock chip)
  const key = (v.gigKey || {})[lay] || []
  const keyO = b === 2 ? A.p('gigabit', 0.3) : b === 3 ? 1 - A.p('sentence', 0.3) : 0
  const keyText = A.on('fast') ? key[0][0] + key[1][0] : key[0] ? key[0][0] : ''
  const keyP = A.on('fast') ? mix(key[0][0].length / keyText.length, 1, tp(A, 'fast', key[1][0])) : tp(A, 'gigabit', key[0] ? key[0][0] : '')
  // ----- b3–b4: port tags on the map
  // each port name sits at its owner's END of the link: SW1's ports near SW1, the neighbor's near the neighbor
  const ptags = [...(v.portTags || []), ['Fas 0/1', 'fa05', 0.7]]
  const PT_AT = P
    ? { 'Gig 0/1': [266, 328, 'start'], 'Gig 0/0': [282, 274, 'start'], 'Fas 0/5': [292, 386, 'start'], 'Fas 0/1': [378, 350, 'end'] }
    : { 'Gig 0/1': [490, 310, 'start'], 'Gig 0/0': [490, 266, 'start'], 'Fas 0/5': [532, 362, 'start'], 'Fas 0/1': [630, 326, 'end'] }
  const MINE_PT = ['Gig 0/1', 'Fas 0/5']
  const ptO = (k, d = 0) => (b === 3 ? A.p(k, 0.3, d) : b === 4 ? 1 : b === 5 ? 1 - A.p('missing', 0.3) : 0)
  const ptLit = tx => (b === 4 ? A.p(MINE_PT.includes(tx) ? 'mine' : 'theirs', 0.3) : 0)
  const speechO = b === 3 ? A.p('speaking', 0.3) * (1 - A.p('my', 0.3)) : 0
  const speechXY = P ? [140, 336] : [446, 284]
  // ----- b5 / b7 tags (desktop left slot; phone pLeft / wanL)
  const tags = []
  const noCdp = (v.noCdp || ['no CDP here'])[0]
  const t5 = b === 5 ? 1 : b === 6 ? 1 - A.p('hop', 0.3) : 0
  tags.push(P ? { slot: 'pLeft', line: 0, text: noCdp, o: A.p('nocdp', 0.3) * t5, p: tp(A, 'nocdp', noCdp) } : { slot: 'leftB', line: 0, text: noCdp, o: A.p('nocdp', 0.3) * t5, p: tp(A, 'nocdp', noCdp) })
  const mac = v.macTag || {}
  if (P) (mac.p || []).forEach((tx, i) => tags.push({ slot: 'pLeft', line: i + 1, text: tx, o: A.p('ch11', 0.3, i * 0.3) * t5, p: tp(A, 'ch11', tx, i * 0.3) }))
  else tags.push({ slot: 'leftB', line: 1, text: mac.d, o: A.p('ch11', 0.3) * t5, p: tp(A, 'ch11', mac.d) })
  const ins = v.insideTag || {}, off = v.offTag || {}
  if (b === 7) {
    if (P) {
      tags.push({ slot: 'pLeft', line: 0, text: ins.p, o: A.p('inside', 0.3, 0.8), p: tp(A, 'inside', ins.p, 0.8) })
      tags.push({ slot: 'wanL', text: off.p[0], o: A.p('cmd7', 0.3), p: tp(A, 'cmd7', off.p[0]) })
      off.p.slice(1).forEach((tx, i) => tags.push({ slot: 'pLeft', line: i + 1, text: tx, o: A.p('cmd7', 0.3, 0.8 + i * 0.4), p: tp(A, 'cmd7', tx, 0.8 + i * 0.4) }))
    } else {
      tags.push({ slot: 'left', line: 0, text: ins.d, o: A.p('inside', 0.3, 0.8), p: tp(A, 'inside', ins.d, 0.8) })
      off.d.forEach((tx, i) => tags.push({ slot: 'leftB', line: i, text: tx, o: A.p('cmd7', 0.3, i * 0.8), p: tp(A, 'cmd7', tx, i * 0.8) }))
    }
  }
  // ----- b6: the walk
  const PA = PIN_AT[lay]
  let pin = PA.SW1
  const hop1 = A.p('hop', 0.8, 0.2, easeInOut), hop2 = A.p('walking', 0.7, 0, easeInOut), hop3 = A.p('walking', 0.8, 1.5, easeInOut)
  pin = [mix(PA.SW1[0], PA.R1[0], hop1), mix(PA.SW1[1], PA.R1[1], hop1)]
  if (hop2 > 0) pin = [mix(PA.R1[0], PA.ISP[0], hop2), mix(PA.R1[1], PA.ISP[1], hop2)]
  if (hop3 > 0) pin = [mix(PA.ISP[0], PA.ClinicFiber[0], hop3), mix(PA.ISP[1], PA.ClinicFiber[1], hop3)]
  const hopLift = (k) => -18 * Math.sin(Math.PI * clamp(k))
  const lift = hop3 > 0 ? hopLift(hop3) : hop2 > 0 ? hopLift(hop2) : hopLift(hop1)
  const pinO = b === 6 ? A.p('hop', 0.3) * (1 - A.p('seventeen', 0.3)) : 0
  const lab = v.lab || {}
  // the Lab 17 pointer: a top-lane chip from «hop» to the end of the scene (it glows on «seventeen»)
  const labChipO = b === 6 ? A.p('hop', 0.3) : b === 7 ? 1 : 0
  // ----- b7: the announcements leaving R1
  const sw7 = v.softwareChip || ['R1 · 2911 · IOS 15', 'software']
  const upK = A.p('anyone', 6.0, 0.2, easeInOut)
  const upText = A.on('software') ? sw7[0] : 'R1 · 2911'
  const upO = b === 7 ? A.p('anyone', 0.3) * (1 - A.p('providers', 0.4, 0.4)) : 0
  const upXY = P ? [270, mix(214, 164, upK)] : [480, mix(200, 152, upK)]
  const inK = A.p('inside', 1.0, 0, easeInOut)
  const inO = b === 7 ? A.p('inside', 0.3) * (1 - A.p('off', 0.4)) : 0
  const ic = downChip(inK, 0)
  // the second chip: out through the modem, stopping on the provider's side of that link
  const outPath = P ? [[250, 214], [118, 214], [96, 186]] : [[456, 206], [334, 206], [268, 172]]
  const outK = A.p('providers', 1.6, 0, easeInOut)
  const outO = b === 7 ? A.p('providers', 0.3) * (1 - A.p('off', 0.4)) : 0
  const outXY = pointAlong(outPath, outK)
  const dockO = A.p('contractors', 0.4) * (P ? (1 - keyO) * (1 - labChipO) : 1)
  return (
    <g>
      <BrightMap P={P} t={t} reduced={R} nodes={nodes} links={links} lbl={lbl} annexO={annexO} tags={tags}>
        {/* CDP rings */}
        {!R && ['SW1', 'R1', 'ISP', 'ClinicFiber'].map((id, i) => [0, 0.4].map(d => <Ring key={id + d} x={Q[id][0]} y={Q[id][1]} s={A.since('cdp') - i * 0.15 - d} r={P ? 28 : 34} color="var(--purple-text)" />))}
        {!R && [0, 0.4].map(d => <Ring key={`v${d}`} x={Q.SW1[0]} y={Q.SW1[1]} s={A.since('vendors') - d} r={P ? 28 : 34} color="var(--purple-text)" />)}
        <SweepTimer x={S.timer[0]} y={S.timer[1]} p={A.p('minute', 1.6, 0, lin)} o={timerO} />
        {promptO > 0.001 && <StoryGlyph kind="prompt" x={S.prompt[0]} y={S.prompt[1]} s={1 + 0.15 * pulse(A.since('command'), 0.8)} o={promptO} />}
        {speechO > 0.001 && <StoryGlyph kind="speech" x={speechXY[0]} y={speechXY[1]} o={speechO} />}
        {ptags.map(([tx, cue, d]) => {
          const pos = PT_AT[tx]
          const o = ptO(cue, d || 0)
          if (!pos || o <= 0.001) return null
          const lit = ptLit(tx)
          const W = tw(tx, fs, 0.6) + 14
          const x0 = pos[2] === 'end' ? pos[0] - W + 7 : pos[0] - 7
          return (
            <g key={tx} opacity={o}>
              {lit > 0.001 && <rect x={x0} y={pos[1] - fs - 3} width={W} height={fs + 10} rx="8" fill={WARN} opacity={0.32 * lit} />}
              <Lt x={pos[0]} y={pos[1]} s={fs} w={800} anchor={pos[2]} fill={lit > 0.5 ? WARN : 'var(--text-primary)'}>{tx}</Lt>
            </g>
          )
        })}
        <AnnChip x={dc.x} y={dc.y} anchor={dc.anchor} text={annText} o={annO} />
        <AnnChip x={upXY[0]} y={upXY[1]} text={upText} o={upO} />
        <AnnChip x={ic.x} y={ic.y} anchor={ic.anchor} text={sw7[0]} o={inO} ok={A.p('inside', 0.3, 0.9)} markLeft={P} />
        <AnnChip x={outXY[0]} y={outXY[1]} text="R1 · 2911" o={outO} s={18} />
        {b === 7 && <Person x={S.person[0]} y={S.person[1]} o={A.p('attacker', 0.4)} />}
        {b === 7 && A.p('attacker', 0.4, 0.3) > 0.001 && <g opacity={A.p('attacker', 0.4, 0.3)} transform={`translate(${S.person[0] + (P ? 32 : -34)} ${S.person[1] + 2}) scale(0.8)`}><Glyph kind="eye" c="var(--text-primary)" /></g>}
        <g transform={`translate(0 ${lift})`}><WalkPin x={pin[0]} y={pin[1]} o={pinO} /></g>
      </BrightMap>
      {/* the bottom band: tag lines (b0–b1), then the neighbor tables */}
      {tagO > 0.001 && (
        <g opacity={tagO}>
          {la.text && <Lt x={lineXY[0][0]} y={lineXY[0][1]} s={fs} w={800} anchor={anchorTL}>{typ(la.text, la.p)}</Lt>}
          {lb.text && <Lt x={lineXY[1][0]} y={lineXY[1][1]} s={fs} w={800} anchor={anchorTL}>{typ(lb.text, lb.p)}</Lt>}
          {l3O > 0.001 && <Lt x={lineXY[2][0]} y={lineXY[2][1]} s={fs} w={800} anchor="start" o={l3O}>{typ(l3, tp(A, 'link', l3, 0.5))}</Lt>}
        </g>
      )}
      <CdpTable P={P} o={tableO} prompt={isR1 ? r1T.prompt : (sw1T.prompt || [''])[0]} promptP={isR1 ? 1 : tp(A, 'type', (sw1T.prompt || [''])[0], 0.3)} headerP={isR1 ? 1 : tp(A, 'lists', 'Device ID Local Intrfce Capability Platform Port ID')} headersD={sw1T.headers || []} rows={rows} hiRow={hiRow} em={em} gig={gig} colO={colO} hdRing={hdRing} mine={mineO} theirs={theirsO} />
      {/* the dock lane */}
      <g transform={`translate(${-30 * (1 - A.p('contractors', 0.5, 0, easeInOut))} 0)`}>
        <DockChip P={P} text="New contractor · next week" o={dockO} />
      </g>
      {keyO > 0.001 && (P
        ? <TagPill x={270} y={46} s={19} text={keyText} p={keyP} o={keyO} />
        : <Lt x={920} y={54} s={19} w={800} anchor="end" o={keyO}>{typ(keyText, keyP)}</Lt>)}
      {labChipO > 0.001 && (() => {
        const txt = P ? lab.phoneChip : `Lab 17 · ${lab.text}`
        return <TagPill x={P ? 270 : 920} y={P ? 46 : 47} anchor={P ? 'middle' : 'end'} s={P ? 19 : 20} text={txt} p={tp(A, 'hop', txt)} o={labChipO} c={PURPLE} glow={pulse(A.since('seventeen'), 1.2)} />
      })()}
    </g>
  )
}

// ====================================================================================================================
// star-spof (scene star)
// ====================================================================================================================
const RING_IDS = ['R1', 'ClinicFiber', 'ExamAP', 'Records', 'ExamRoom', 'FrontDesk']
const REST = ['BackupISP', 'ISP', 'Cloud', 'modem', 'WebHost', 'AnnexSW', 'KennelPC']
const OFF_IDS = ['FrontDesk', 'ExamRoom', 'Records', 'ExamAP', 'ClinicFiber', 'AnnexSW', 'KennelPC']

// one question chip (star b1–b3): the FourQs icon + text in a pill, lit = purple fill (the question being answered)
function QChip({ P, x, y, n, text, o = 1, lit = 0, hi = 0 }) {
  if (o <= 0.001) return null
  const s = 19
  const W = tw(text, s, 0.58) + (P ? 46 : 56), H = P ? 30 : 34
  const x0 = P ? x - W / 2 : x - W
  return (
    <g opacity={o} data-obj="question chip">
      {hi > 0.001 && <rect x={x0 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.3 * hi} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={lit > 0.5 ? tint('var(--accent-purple)', 24) : 'var(--surface)'} stroke="var(--purple-text)" strokeWidth={lit > 0.5 ? 2.6 : 2} />
      <QIcon4 n={n} x={x0 + (P ? 20 : 24)} y={y} s={P ? 0.7 : 0.8} />
      <Txt x={x0 + (P ? 36 : 44)} y={y + s * 0.36} s={s} w={800} anchor="start">{text}</Txt>
    </g>
  )
}

// the UPS beside SW1: a box with a battery that fills
function UpsBox({ x, y, o = 1, fill = 0, glow = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="ups">
      {glow > 0.001 && <rect x={x - 31} y={y - 24} width="62" height="48" rx="12" fill={WARN} opacity={0.3 * glow} />}
      <rect x={x - 25} y={y - 18} width="50" height="36" rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" />
      <rect x={x - 15} y={y - 8} width="26" height="16" rx="3" fill="none" stroke="var(--text-primary)" strokeWidth="2" />
      <rect x={x + 11} y={y - 3} width="4" height="6" fill="var(--text-primary)" />
      {fill > 0.001 && <rect x={x - 13} y={y - 6} width={22 * clamp(fill)} height="12" rx="1.5" fill="var(--success)" />}
    </g>
  )
}

function StarSpof({ A, P, scene }) {
  const v = scene.visual, t = A.t, b = A.b, R = A.reduced
  const S = brightSlots(P)
  const fs = P ? 19 : 20
  const k = b === 0 ? A.p('star', 1.4, 0, easeInOut) : b === 1 ? 1 : b === 2 ? 1 - A.p('breaks', 1.2, 0.3, easeInOut) : 0
  const Q = brightPoints(P, k)
  const restO = b === 0 ? 1 - A.p('shape', 0.5) : b === 1 ? 0 : b === 2 ? 0.25 * A.p('breaks', 0.5, 0.8) : 0.25
  const nodes = {}, links = {}
  REST.forEach(id => { nodes[id] = { o: restO } })
  // offline / dark / dead
  const failK = b === 2 ? A.p('fails', 0.4) : b === 3 ? 1 : 0
  const cutK = b === 2 ? A.p('cut', 0.5) : b === 3 ? 1 - A.p('impact', 0.5) : 0
  const relit = b === 3 ? A.p('ups', 0.5, 0.5) : 0
  const healed = b === 3 ? A.p('impact', 0.4) : 0
  OFF_IDS.forEach(id => { nodes[id] = { ...(nodes[id] || {}), offline: cutK } })
  // b1: a bad cable takes ExamRoom offline (healed on «breaks»)
  const badK = b === 1 ? A.p('bad', 0.4) : b === 2 ? 1 - A.p('breaks', 0.4) : 0
  nodes.ExamRoom.offline = Math.max(nodes.ExamRoom.offline, badK)
  links['SW1-ExamRoom'] = { cut: badK }
  nodes.SW1 = { hi: b === 0 ? A.p('central', 0.3) * (1 - A.p('else', 0.4)) : 0, dark: failK * (1 - relit), dead: failK * (1 - healed) }
  // flashes on the spoken device kinds (b0) and the desks pulse (b3)
  const fl = (ids, cue) => ids.forEach(id => { nodes[id].hi = Math.max(nodes[id].hi || 0, pulse(A.since(cue), 0.9)) })
  ;(v.flash || []).forEach(([ids, cue]) => fl(ids, cue))
  fl(['FrontDesk', 'ExamRoom', 'Records', 'ExamAP'], 'desks')
  // b0 «cable»: SW1's six links redraw one by one from each device
  SW1_LINKS.forEach((id, i) => {
    const s = A.since('cable') - i * 0.3
    const p = b === 0 && Number.isFinite(s) && s >= 0 ? clamp(s / 0.45) : 1
    links[id] = { ...(links[id] || {}), p, rev: id !== 'R1-SW1' }
  })
  const lbl = {}
  REST.forEach(id => { lbl[id] = restO })
  // ----- tags in the top lane / left slot
  const starTag = (v.starTag || ['star'])[0], closetTag = (v.closetTag || ['network closet'])[0]
  const starTagO = b === 0 ? A.p('star', 0.3, 0.6) * (P ? 1 - A.p('closet', 0.3) : 1) : b === 1 ? 1 - A.p('questions', 0.3) : 0
  const closetO = b === 0 ? A.p('closet', 0.3) : b === 1 ? 1 - A.p('questions', 0.3) : 0
  const hullStar = b <= 1 ? { o: A.p('star', 0.4, 0.8) * (b === 1 ? 1 : 1), p: A.p('star', 1.2, 0.8, easeInOut) } : b === 2 ? { o: 1 - A.p('breaks', 0.4) } : null
  // FourQs callback chips (b1–b2)
  // the "4 questions" badge, then one chip per question as it is asked: cost, grow, troubleshoot, breaks. They stack and
  // stay (all four by b2); the one being answered is lit. Desktop: full chips down the right of the top lane; phone: two
  // rows of short chips under the top lane.
  const QSEQ = [[1, 'cost', 'cost?'], [2, 'grow', 'grow?'], [3, 'troubleshoot', 'troubleshoot?'], [0, 'breaks', 'breaks?']]
  const qsOut = b === 3 ? 1 - A.p('no', 0.3) : b > 3 ? 0 : 1
  const badgeO = b === 1 ? A.p('questions', 0.3) * (P ? 1 : 1 - A.p('cost', 0.3)) : b === 2 && P ? 1 - A.p('saturday', 0.3) : 0
  let curQ = -1
  QSEQ.forEach(([, cue], i) => { if ((b === 1 || b === 2) && A.on(cue)) curQ = i })
  const qChips = QSEQ.map(([n, cue, short], i) => {
    const o = (b === 1 || b === 2 ? A.p(cue, 0.3) : b === 3 ? 1 : 0) * qsOut
    const xy = P ? [[150, 80], [390, 80], [150, 112], [390, 112]][i] : [920, 48 + i * 42]
    return { n, o, text: P ? short : FOUR_QS[n], x: xy[0], y: xy[1], lit: i === curQ ? 1 : 0, hi: pulse(A.since(cue), 0.7) }
  })
  const costA = v.costAnswer || { d: '1 port + 1 cable per device', p: '1 port + 1 cable each' }
  const costAO = b === 1 ? A.p('little', 0.3) * (P ? 1 - A.p('grow', 0.3) : 1) : b === 2 && !P ? 1 - A.p('breaks', 0.3) : 0
  // b1: the new PC slides into the ring's free spot
  const npRing = S.ring.newPC
  const npK = b === 1 ? A.p('grow', 0.8, 0.3, easeInOut) : 0
  const npO = b === 1 ? A.p('grow', 0.3, 0.3) : b === 2 ? 1 - A.p('breaks', 0.4) : 0
  const npXY = [mix(npRing.x - (P ? 60 : 80), npRing.x, npK), mix(npRing.y - (P ? 40 : 50), npRing.y, npK)]
  const npLabO = b === 1 ? A.p('pluscable', 0.3) : npO
  const okO = b === 1 ? A.p('only', 0.3) : 0
  // b0: no device-to-device links
  const elseO = b === 0 ? A.p('else', 0.3) * (1 - A.p('cable', 0.4)) : 0
  // ----- b2: the SPOF on the map
  const sw = Q.SW1
  const [swHw, swHh] = halfOf('switch', S.nodes.SW1.s)
  const ringO = (b === 2 ? A.p('center', 0.3) * (1 - A.p('fails', 0.3, 1.2)) : 0) + (b === 4 ? A.p('middle', 0.3) * (1 - A.p('switch', 0.3)) : 0)
  const ringP = b === 2 ? A.p('center', 0.5) : A.p('middle', 0.5)
  const depO = b === 2 ? 1 : b === 3 ? 1 - A.p('keep', 0.4) : 0
  const nb = S.noBackup
  const nbO = b === 2 ? A.p('backup', 0.4) : b === 3 ? 1 - A.p('spare', 0.4) : 0
  const spof = v.spofTag || [[['single point', 'of failure'], 'single'], ['(SPOF)', 'spof']]
  const spofO = b === 2 ? 1 : b === 3 ? 1 - A.p('no', 0.3) : 0
  const tags = []
  if (b === 0 || b === 1) { if (!P) tags.push({ slot: 'left', line: 0, text: closetTag, o: closetO, p: tp(A, 'closet', closetTag) }) }
  spof[0][0].forEach((tx, i) => tags.push({ slot: P ? 'pLeft' : 'left', line: i, text: tx, o: A.p('single', 0.3, i * 0.3) * spofO, p: tp(A, 'single', tx, i * 0.3) }))
  tags.push({ slot: P ? 'pLeft' : 'left', line: 2, text: spof[1][0], o: A.p('spof', 0.3) * spofO, p: tp(A, 'spof', spof[1][0]) })
  // the dock chip (card 1)
  const dockO = b === 2 ? A.p('saturday', 0.4) : b === 3 ? (P ? 1 - A.p('no', 0.3) * (1 - A.p('no', 0.3, 2.5)) : 1) : b === 4 ? (P ? 1 - A.p('caution', 0.3) : 1) : 0
  const dockDone = A.p('impact', 0.4)
  // ----- b3: Dana's fix
  const keepO = b === 3 ? A.p('keep', 0.4) : b === 4 ? 1 - A.p('caution', 0.4) : 0
  const keepGlow = pulse(A.since('keep'), 1.0)
  const keepTag = (v.keepTag || ['keep the star'])[0]
  const keepTagO = b === 3 ? A.p('no', 0.3) * (P ? 1 - A.p('no', 0.3, 2.5) : 1) : b === 4 ? (P ? 0 : 1 - A.p('caution', 0.3)) : 0
  const spareO = b === 3 ? A.p('spare', 0.4) : b === 4 ? 1 - A.p('caution', 0.4) : 0
  const swapK = pulse(A.since('swap'), 1.4)
  const nbC = [(nb[0] + nb[2]) / 2, (nb[1] + nb[3]) / 2 - (P ? 2 : 0)]
  const spareXY = [mix(nbC[0], sw[0] + (P ? 80 : 96), swapK), mix(nbC[1], sw[1] - (P ? 28 : 30), swapK)]
  const shelfO = b === 3 ? A.p('shelf', 0.3) : b === 4 ? 1 - A.p('caution', 0.4) : 0
  const upsO = b === 3 ? A.p('ups', 0.4) : b === 4 ? 1 - A.p('caution', 0.4) : 0
  const upsFill = A.p('uninterruptible', 1.4, 0, lin)
  const strike = b === 3 ? A.since('powercut') : -1
  const strikeO = pulse(strike, 1.2)
  // SW1 is still a single point of failure after the fix: an amber tag (not failed), never a ✓
  const stillT = (v.stillSpof || ['still a SPOF'])[0]
  const stillO = b === 3 ? A.p('stillspof', 0.3) : b === 4 ? 1 - A.p('caution', 0.4) : 0
  // ----- b4: the word "hub"
  const hubW = v.hubWarn || [['⚠ the word hub', 'caution'], ['hub = the device in the middle', 'name']]
  const warnText = A.on('name') ? hubW[1][0] : hubW[0][0]
  const warnP = A.on('name') ? tp(A, 'name', hubW[1][0]) : tp(A, 'caution', hubW[0][0])
  const warnO = b === 4 ? A.p('caution', 0.3) * (P ? 1 - A.p('switch', 0.3) : 1) : 0
  const hubO = b === 4 ? A.p('hub', 0.4) * (1 - A.p('name', 0.4)) : 0
  const swTag = (v.switchTag || ['star: a switch at the center'])[0]
  const swTagO = b === 4 ? A.p('switch', 0.3) : 0
  const hx = S.hub[0], hy = S.hub[1]
  const stub = P ? 22 : 26
  const hubHw = halfOf('hub', 0.8)[0], hubHh = halfOf('hub', 0.8)[1]
  const stubs = [[[hx - hubHw, hy], [hx - hubHw - stub, hy]], [[hx + hubHw, hy], [hx + hubHw + stub, hy]], [[hx, hy - hubHh], [hx, hy - hubHh - stub]], [[hx, hy + hubHh], [hx, hy + hubHh + stub]]]
  const sIn = A.since('repeats')
  const sigIn = Number.isFinite(sIn) && sIn >= 0 ? clamp(sIn / 0.5) : 0
  const sigOut = Number.isFinite(sIn) && sIn >= 0.5 ? clamp((sIn - 0.5) / 0.6) : 0
  const sigO = b === 4 && Number.isFinite(sIn) && sIn >= 0 && sIn < 1.6 ? 1 : 0
  // the top lane: one thing at a time on the phone
  const topXY = P ? [270, 46] : [920, 48]
  const topAn = P ? 'middle' : 'end'
  return (
    <g>
      <g>
        <RingMark x={sw[0]} y={sw[1]} rx={swHw + 14} ry={swHh + 16} o={ringO} p={ringP} />
      </g>
      <BrightMap P={P} t={t} reduced={R} layout="starRing" k={k} nodes={nodes} links={links} lbl={lbl} annexO={restO} closet={{ o: b === 0 ? A.p('closet', 0.4) : b === 1 ? 1 - A.p('questions', 0.4) : 0 }} hulls={{ ...(hullStar ? { star: hullStar } : {}), ...(keepO > 0.001 ? { sw1: { o: keepO, p: A.p('keep', 0.9, 0, easeInOut), glow: keepGlow } } : {}) }} tags={tags}>
        {elseO > 0.001 && <Link a={Q.FrontDesk} b={Q.ExamRoom} o={elseO} dashed stop={A.p('else', 0.3, 0.3)} ra={30} rb={30} />}
        {/* the new PC (b1) */}
        {npO > 0.001 && (
          <g opacity={npO}>
            <Link a={sw} b={npXY} p={A.p('grow', 0.4, 0.9)} ra={P ? 30 : 40} rb={P ? 18 : 22} />
            <Dev type="pc" x={npXY[0]} y={npXY[1]} s={S.nodes.newPC.s} t={t} reduced={R} />
            <Lt x={npRing.lbl[0]} y={npRing.lbl[1]} s={fs} w={700} anchor={npRing.lbl[2]} o={npLabO}>new PC</Lt>
            <Lt x={S.newPCSub[0]} y={S.newPCSub[1]} s={fs} w={800} anchor={S.newPCSub[2]} o={npLabO}>{typ('+1 cable', tp(A, 'pluscable', '+1 cable'))}</Lt>
          </g>
        )}
        {okO > 0.001 && ['R1', 'ClinicFiber', 'ExamAP', 'Records', 'FrontDesk'].map((id, i) => { const [hw, hh] = halfOf(S.nodes[id].type, S.nodes[id].s); return <Check key={id} x={Q[id][0] + hw + 2} y={Q[id][1] - hh} s={0.6} o={A.p('only', 0.3, i * 0.1)} /> })}
        {/* b2: the depends arrows and the empty "no backup" slot */}
        {depO > 0.001 && ['FrontDesk', 'ExamRoom', 'Records', 'ExamAP', 'ClinicFiber'].map((id, i) => {
          const a = Q[id], len = Math.hypot(sw[0] - a[0], sw[1] - a[1]) || 1
          const nx = -(sw[1] - a[1]) / len, ny = (sw[0] - a[0]) / len
          const ux = (sw[0] - a[0]) / len, uy = (sw[1] - a[1]) / len
          const lane = 13
          const p0 = [a[0] + ux * 34 + nx * lane, a[1] + uy * 34 + ny * lane], p1 = [sw[0] - ux * 52 + nx * lane, sw[1] - uy * 30 + ny * lane]
          return <PathLine key={id} pts={[p0, p1]} p={A.p('depends', 0.6, i * 0.12)} o={depO} c="var(--text-secondary)" w={2.2} />
        })}
        {nbO > 0.001 && (
          <g opacity={nbO}>
            <rect x={nb[0]} y={nb[1]} width={nb[2] - nb[0]} height={nb[3] - nb[1]} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 5" />
            <Txt x={S.noBackupText[0]} y={S.noBackupText[1]} s={P ? 19 : 20} w={P ? 600 : 700} fill="var(--text-secondary)">{typ((v.noBackup || ['no backup'])[0], tp(A, 'backup', 'no backup'))}</Txt>
          </g>
        )}
        {/* b3: the spare on its shelf, the UPS, the power cut */}
        {spareO > 0.001 && (
          <g>
            <g opacity={shelfO}>
              <line x1={nb[0] + 6} y1={nb[3] + 2} x2={nb[2] - 6} y2={nb[3] + 2} stroke="var(--text-secondary)" strokeWidth="3" strokeLinecap="round" />
              <Lt x={P ? 330 : S.spareTag[0]} y={P ? 276 : S.spareTag[1]} s={fs} w={800} anchor="middle">{typ((v.spare || ['spare'])[0], tp(A, 'shelf', 'spare'))}</Lt>
            </g>
            <g opacity={spareO}>
              {swapK > 0.001 && <rect x={spareXY[0] - 36} y={spareXY[1] - 18} width="72" height="36" rx="10" fill={WARN} opacity={0.3 * swapK} />}
              <Dev type="switch" x={spareXY[0]} y={spareXY[1]} s={P ? 0.5 : 0.6} t={t} reduced={R} />
            </g>
          </g>
        )}
        <UpsBox x={S.ups[0]} y={S.ups[1]} o={upsO} fill={upsFill} glow={strikeO} />
        {upsO > 0.001 && <Lt x={S.upsTag[0]} y={S.upsTag[1]} s={fs} w={800} anchor={S.upsTag[2]} o={upsO}>{typ((v.ups || ['UPS'])[0], tp(A, 'ups', 'UPS'))}</Lt>}
        {strikeO > 0.001 && <StoryGlyph kind="power" x={S.ups[0] + (P ? 2 : 0)} y={S.ups[1] - (P ? 46 : 50) + 14 * clamp(strike / 0.4)} s={1.2} o={strikeO} />}
        {stillO > 0.001 && <Lt x={P ? 206 : 424} y={P ? 366 : 344} s={fs} w={800} anchor="end" fill={WARN} o={stillO}>{typ(stillT, tp(A, 'stillspof', stillT))}</Lt>}
        {keepO > 0.001 && <Check x={P ? 300 : 600} y={P ? 400 : 372} s={0.75} o={keepO * A.p('no', 0.3)} />}
        {/* b4: the layer 1 hub, set aside */}
        {hubO > 0.001 && (
          <g opacity={hubO}>
            {stubs.map(([a, c], i) => <line key={i} x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke="var(--text-secondary)" strokeWidth="3" strokeLinecap="round" />)}
            <Dev type="hub" x={hx} y={hy} s={0.8} t={t} reduced={R} />
            {sigO > 0 && sigIn < 1 && <circle cx={mix(stubs[0][1][0], stubs[0][0][0], sigIn)} cy={hy} r="6" fill={WARN} />}
            {sigO > 0 && sigOut > 0 && [1, 2, 3].map(i => <circle key={i} cx={mix(stubs[i][0][0], stubs[i][1][0], sigOut)} cy={mix(stubs[i][0][1], stubs[i][1][1], sigOut)} r="6" fill={WARN} opacity={1 - 0.6 * sigOut} />)}
          </g>
        )}
        {swTagO > 0.001 && !P && <Lt x={40} y={300} s={fs} w={800} anchor="start" o={swTagO}>{swTag}</Lt>}
      </BrightMap>
      {/* the top lane */}
      {starTagO > 0.001 && <TagPill x={topXY[0]} y={topXY[1]} anchor={topAn} s={fs} text={starTag} p={tp(A, 'star', starTag, 0.6)} o={starTagO} />}
      {P && closetO > 0.001 && <TagPill x={270} y={46} s={19} text={closetTag} p={tp(A, 'closet', closetTag)} o={closetO} />}
      {badgeO > 0.001 && <FourQs P={P} chip="badge" chipO={badgeO} hi={pulse(A.since('questions'), 0.7)} />}
      {qChips.map(c => c.o > 0.001 && <QChip key={c.n} P={P} {...c} />)}
      {costAO > 0.001 && (P
        ? <Lt x={270} y={150} s={19} w={800} o={costAO}>{typ(costA.p, tp(A, 'little', costA.p))}</Lt>
        : <Lt x={636} y={54} s={20} w={800} anchor="end" o={costAO}>{typ(costA.d, tp(A, 'little', costA.d))}</Lt>)}
      {keepTagO > 0.001 && <TagPill x={topXY[0]} y={topXY[1]} anchor={topAn} s={fs} text={keepTag} p={tp(A, 'no', keepTag)} o={keepTagO} />}
      {warnO > 0.001 && <TagPill x={topXY[0]} y={topXY[1]} anchor={topAn} s={fs} text={warnText} p={warnP} warn o={warnO} />}
      {P && swTagO > 0.001 && <TagPill x={270} y={46} s={19} text={swTag} o={swTagO} />}
      <g transform={`translate(${(P ? 30 : -30) * (1 - A.p('saturday', 0.5, 0, easeInOut))} 0)`}>
        <DockChip P={P} text={dockDone > 0.5 ? 'Saturday outage ✓' : 'Saturday · all desks dark'} red={dockDone > 0.5 ? undefined : 'all desks dark'} mark={dockDone > 0.5 ? 'done' : 'fault'} o={dockO * (dockDone > 0.001 && dockDone < 1 ? 0.6 + 0.4 * Math.abs(1 - 2 * dockDone) : 1)} hi={pulse(A.since('impact'), 1.0)} />
      </g>
    </g>
  )
}

// ====================================================================================================================
// hub-spoke (scene hub-spoke)
// ====================================================================================================================
const BR = ['b1', 'b2', 'b3', 'b4']
function SmallPkt({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return <rect x={x - 13} y={y - 9} width="26" height="18" rx="4" fill={WARN} stroke="var(--text-primary)" strokeWidth="1.6" opacity={o} />
}
function HubSpoke({ A, P, scene }) {
  const v = scene.visual, t = A.t, b = A.b, R = A.reduced
  const fs = P ? 19 : 20
  const L = shapeLayouts(P).hubSpoke
  const at = id => L.nodes.find(n => n.id === id).at
  const hq = at('hq')
  const [hqHw, hqHh] = siteHalf(P, true)
  const [brHw, brHh] = siteHalf(P, false)
  const siteO = b === 0 ? mix(0.35, 1, A.p('company', 0.5)) : 1
  // b4–b5: the airline picture
  const air = b === 4 ? A.p('airlines', 0.7) : b === 5 ? 1 - A.p('analogy', 0.6, 0.3) : 0
  const snow = b === 4 ? A.p('snowstorm', 0.4) : b === 5 ? 1 - A.p('analogy', 0.3) : 0
  const stranded = b === 4 ? A.p('strands', 0.3) : b === 5 ? 1 - A.p('analogy', 0.3, 0.3) : 0
  const cities = b === 4 ? A.on('cities') : b === 5 ? !A.on('analogy', 0.4) : false
  const hubAir = b === 4 ? A.on('hubair') : b === 5 ? !A.on('analogy', 0.4) : false
  // labels
  const hqBase = 'Head office'
  const hqHub = (v.hqLabel || [['Head office = hub']])[0][0]
  const spofD = (v.hqSpof || {}).d || ' · SPOF'
  let hqText = hqBase, hqP = 1
  if (A.on('head')) { hqText = hqHub; hqP = mix(hqBase.length / hqHub.length, 1, tp(A, 'head', hqHub.slice(hqBase.length))) }
  if (!P && A.on('hubspof')) { hqText = hqHub + spofD; hqP = mix(hqHub.length / hqText.length, 1, tp(A, 'hubspof', spofD)) }
  if (hubAir) { hqText = (v.airline?.hub || ['hub airport'])[0]; hqP = 1 }
  const nodes = {
    hq: { o: siteO, hi: Math.max(b === 0 ? A.p('head', 0.3) * (1 - A.p('branch', 0.4)) : 0, pulse(A.since('star'), 0.9)), label: hqText, labelP: hqP, warn: !P && !hubAir ? 'SPOF' : undefined, airport: air, snow, dead: snow },
  }
  BR.forEach((id, i) => {
    const sites = v.sites?.branches || ['Branch 1', 'Branch 2', 'Branch 3', 'Branch 4']
    let label = sites[i]
    if (cities) label = (v.airline?.cities || ['small city'])[0]
    if (stranded > 0.5) label = (v.airline?.stranded || ['stranded'])[0]
    let hi = b === 0 ? A.p('branch', 0.3) * (1 - A.p('links', 0.4, 0.8)) : 0
    if (b === 1) hi = (i === 0 ? A.p('b1', 0.3) : i === 1 ? A.p('b2', 0.3) : 0) * (1 - A.p('hairpinning', 0.4))
    hi = Math.max(hi, pulse(A.since('co2') - i * 0.15, 0.8))
    nodes[id] = { o: siteO, hi, label, airport: air }
  })
  // the four spokes
  const links = {}
  BR.forEach((id, i) => {
    const p = b === 0 ? A.p('links', 0.5, i * 0.3) : 1
    links[`hq-${id}`] = { p, o: 1 - air, hi: pulse(A.since('link') - i * 0.15, 0.7) }
  })
  links['b1-b2'] = { o: 0 }
  // flight arcs (b4–b5)
  const arcs = BR.map(id => { const a = hq, c = at(id); const mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2, len = Math.hypot(c[0] - a[0], c[1] - a[1]); const bend = P ? 26 : 34; return { a, c, q: [mx - ((c[1] - a[1]) / len) * bend, my + ((c[0] - a[0]) / len) * bend] } })
  const arcGrey = stranded
  // the direct branch link (b0 «else» refused; b5 the partial-mesh link)
  const b1 = at('b1'), b2 = at('b2')
  const dA = [b1[0] + brHw + 8, b1[1]], dB = [b2[0] - brHw - 8, b2[1]]
  const elseO = b === 0 ? A.p('else', 0.3) : b === 1 ? 1 - A.p('directly', 0.3) : 0
  const dirO = b === 5 ? A.p('direct', 0.3) : 0
  const dirSolid = b === 5 ? A.p('adds', 0.6) : 0
  // packets (b1)
  const pk = (cue, from, to, dur = 1.0, d = 0) => {
    const s = A.since(cue) - d
    if (!(Number.isFinite(s) && s >= 0 && s <= dur + 0.3)) return null
    const k = easeInOut(clamp(s / dur))
    return [mix(from[0], to[0], k), mix(from[1], to[1], k)]
  }
  const b4p = b === 1 ? pk('directly', at('b4'), hq) : null
  const okHQ = b === 1 ? A.p('directly', 0.3, 1.0) * (1 - A.p('b1', 0.3)) : 0
  const upP = b === 1 ? pk('up', b1, hq, 0.8) : null
  const backP = b === 1 ? pk('back', hq, b2, 0.8) : null
  // the hairpin V (b1 → b3)
  const toward = (a, c, d) => { const len = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [a[0] + ((c[0] - a[0]) / len) * d, a[1] + ((c[1] - a[1]) / len) * d] }
  const vPts = [toward(b1, hq, P ? 30 : 40), [hq[0], hq[1] - hqHh * 0.2], toward(b2, hq, P ? 30 : 40)]
  const vO = b === 1 ? A.p('hairpinning', 0.3) : b === 2 || b === 3 ? 1 : b === 4 ? 1 - A.p('airlines', 0.4) : 0
  const vP = b === 1 ? A.p('hairpinning', 0.8, 0, easeInOut) : 1
  const vGlow = pulse(A.since('branchtobranch'), 1.0) + pulse(A.since('delay'), 1.6) * 0.5
  // the top lane
  const tt = (v.topTag || [['hub and spoke', 'hub']])[0][0]
  const pt = v.partialTag || [['hub and spoke →', 'turns'], ['hub and spoke → partial mesh', 'partial'], ['(page 4)', 'minutes']]
  let topText = tt, topP = tp(A, 'hub', tt)
  if (A.on('turns')) { topText = pt[0][0]; topP = 1 }
  if (A.on('partial')) { topText = pt[1][0]; topP = mix(pt[0][0].length / pt[1][0].length, 1, tp(A, 'partial', ' partial mesh')) }
  const change = (v.airline?.change || ['change planes'])[0]
  const changeO = b === 4 ? A.p('changing', 0.3) : b === 5 ? 1 - A.p('analogy', 0.3) : 0
  const chipCost = b === 2 && A.on('cost'), chipBreaks = b === 2 && A.on('breaks')
  const chipN = chipBreaks ? 0 : 1
  let qO = b === 2 ? A.p('cost', 0.3) : b === 3 ? 1 - A.p('matter', 0.3) : 0
  if (P) qO = b === 2 ? Math.max(A.p('cost', 0.3) * (1 - A.p('cost', 0.3, 2.5)), A.p('breaks', 0.3) * (1 - A.p('breaks', 0.3, 2.5))) : 0
  const topO = (b === 0 ? A.p('hub', 0.3) : 1) * (1 - changeO) * (P ? 1 - qO : 1)
  const topX = P ? 270 : mix(480, 420, b === 2 ? A.p('cost', 0.5, 0, easeInOut) : b === 3 ? 1 - A.p('matter', 0.5, 0, easeInOut) : 0)
  // the bottom lane
  const bt = v.bottomTags || [['hairpinning', 'hairpinning'], ['10 branches → 10 links', 'ten'], ['hairpin: 2 links, not 1', 'long']]
  let botText = '', botP = 1, botO = 0
  if (b === 1 && A.on('hairpinning')) { botText = bt[0][0]; botP = tp(A, 'hairpinning', botText, 0.3); botO = A.p('hairpinning', 0.3, 0.3) }
  if (b === 2) { botText = bt[0][0]; botO = 1 - A.p('ten', 0.3); if (A.on('ten')) { botText = bt[1][0]; botP = tp(A, 'ten', botText); botO = 1 } if (A.on('long')) { botText = bt[2][0]; botP = tp(A, 'long', botText) } }
  if (b === 3) { botText = bt[2][0]; botO = 1 - A.p('matter', 0.3) }
  const botXY = P ? [270, 604] : [480, 506]
  // b3: the cost of the long way
  const camO = b === 3 ? A.p('video', 0.3) : b === 4 ? 1 - A.p('airlines', 0.3) : 0
  const camXY = P ? [[54, 150], [486, 150]] : [[158, 126], [802, 126]]
  // "+ delay" rides the hairpin once, then settles above head office
  const delayK = A.p('delay', 2.0, 0, easeInOut)
  const settle = A.p('delay', 0.5, 2.0, easeInOut)
  const ride = pointAlong(vPts, delayK)
  const rest = [hq[0], hq[1] - (P ? 58 : 56)]
  const delayPos = [mix(ride[0], rest[0], settle), mix(ride[1], rest[1] + (P ? 26 : 28), settle)]
  const delayO = b === 3 ? A.p('delay', 0.3) : b === 4 ? 1 - A.p('airlines', 0.3) : 0
  const delayXY = [delayPos[0], delayPos[1] - (P ? 26 : 28)]
  const mid = (a, c, f = 0.5) => [mix(a[0], c[0], f), mix(a[1], c[1], f)]
  const inXY = mid(b1, hq, 0.55), outXY = mid(hq, b2, 0.45)
  const callO = b === 3 ? A.p('twice', 0.3) : b === 4 ? 1 - A.p('airlines', 0.3) : 0
  const bw = v.bandwidthTag || {}
  const bwL = P ? bw.p : bw.d
  const bwO = b === 3 ? A.p('bandwidth', 0.3) : b === 4 ? 1 - A.p('airlines', 0.3) : 0
  // the hub's bandwidth bar fills twice: half for the call coming in, half for it going out
  const barP = 0.5 * A.p('in', 0.6, 0, easeInOut) + 0.5 * A.p('out', 0.6, 0, easeInOut)
  const barO = b === 3 ? A.p('twice', 0.3) : b === 4 ? 1 - A.p('airlines', 0.3) : 0
  // b2 phone: an amber "SPOF" left of head office
  const pSpof = P && (b === 2 || b === 3) ? A.p('hubspof', 0.3) : P && b === 4 ? 1 - A.p('airlines', 0.3) : 0
  const ringHQ = b === 2 ? A.p('hubspof', 0.3) * (1 - A.p('co2', 0.3)) : 0
  // b4: the plane
  const s4 = A.since('changing')
  let plane = null
  if (b === 4 && Number.isFinite(s4) && s4 >= 0 && s4 < 2.8) {
    const leg1 = clamp(s4 / 1.0), leg2 = clamp((s4 - 1.5) / 1.0)
    const A0 = arcs[0], A1 = arcs[1]
    const qb = (a, q, c, u) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * q[0] + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * q[1] + u * u * c[1]]
    // arcs run hq → branch: leg 1 goes branch 1 → hq (reverse), leg 2 hq → branch 2
    const p1 = qb(A0.c, A0.q, A0.a, easeInOut(leg1)), p2 = qb(A1.a, A1.q, A1.c, easeInOut(leg2))
    const pos = s4 < 1.5 ? p1 : p2
    const dir = s4 < 1.5 ? [hq[0] - b1[0], hq[1] - b1[1]] : [b2[0] - hq[0], b2[1] - hq[1]]
    plane = { pos, rot: (Math.atan2(dir[1], dir[0]) * 180) / Math.PI, o: s4 > 2.5 ? 1 - (s4 - 2.5) / 0.3 : 1 }
  }
  const starO = pulse(A.since('star'), 1.0)
  return (
    <g>
      {/* the hairpin V under the sites */}
      <PathLine pts={vPts} p={vP} o={vO} head={false} w={5} glow={clamp(vGlow)} />
      {ringHQ > 0.001 && <RingMark x={hq[0]} y={hq[1] - 4} rx={hqHw + 16} ry={hqHh + 18} o={ringHQ} p={A.p('hubspof', 0.5)} />}
      {/* flight arcs */}
      {air > 0.001 && arcs.map((a, i) => <path key={i} d={`M ${a.a[0]} ${a.a[1]} Q ${a.q[0]} ${a.q[1]} ${a.c[0]} ${a.c[1]}`} fill="none" stroke={arcGrey > 0.5 ? 'var(--border)' : 'var(--text-secondary)'} strokeWidth="3" strokeDasharray="10 7" opacity={air} />)}
      {/* the direct branch link: refused in b0, added in b5 */}
      {elseO > 0.001 && <Link a={dA} b={dB} o={elseO} dashed stop={A.p('else', 0.3, 0.3)} ra={0} rb={0} />}
      {dirO > 0.001 && <Link a={dA} b={dB} o={dirO} p={A.p('direct', 0.8, 0, easeInOut)} dashed={dirSolid < 0.5} c={dirSolid > 0.5 ? WARN : undefined} w={dirSolid > 0.5 ? 4 : 3} stop={A.p('cant', 0.3) * (1 - A.p('adds', 0.3))} hi={pulse(A.since('adds'), 1.0)} ra={0} rb={0} />}
      <ShapeNet P={P} t={t} reduced={R} layout={L} nodes={nodes} links={links} />
      {starO > 0.001 && <g opacity={starO} transform={`translate(${hq[0] - (P ? 52 : 62)} ${hq[1] - (P ? 30 : 34)}) scale(0.8)`}><Glyph kind="star-topo" c="var(--text-primary)" /></g>}
      {/* packets */}
      {b4p && <SmallPkt x={b4p[0]} y={b4p[1]} />}
      {okHQ > 0.001 && <Check x={hq[0] - hqHw - 14} y={hq[1] - hqHh} s={0.62} o={okHQ} />}
      {upP && <SmallPkt x={upP[0]} y={upP[1]} />}
      {backP && <SmallPkt x={backP[0]} y={backP[1]} />}
      {/* b3 */}
      {camXY.map((c, i) => <StoryGlyph key={i} kind="camera" x={c[0]} y={c[1]} o={camO} />)}
      {delayO > 0.001 && <TagPill x={delayXY[0]} y={delayXY[1]} s={fs} text={(v.delayTag || ['+ delay'])[0]} warn o={delayO} minW={40} />}
      {callO > 0.001 && [[inXY, 'in', 'in'], [outXY, 'out', 'out']].map(([xy, tx, cue], i) => <TagPill key={i} x={xy[0] + (i ? 30 : -30)} y={xy[1] - 22} s={fs} text={A.on(cue) ? tx : ''} o={callO * A.p('twice', 0.3, i * 0.25)} minW={44} c={PURPLE} />)}
      {bwO > 0.001 && (P
        ? <g opacity={bwO}>
          <Lt x={270} y={604} s={19} w={800}>{typ(bwL[0][0], tp(A, 'bandwidth', bwL[0][0]))}</Lt>
          <Lt x={270} y={632} s={19} w={800} o={A.p('isnt', 0.3)}>{typ(bwL[1][0], tp(A, 'isnt', bwL[1][0]))}</Lt>
        </g>
        : <g opacity={bwO}>
          <Lt x={360} y={280} s={19} w={800} anchor="end">{typ(bwL[0][0], tp(A, 'bandwidth', bwL[0][0]))}</Lt>
          <Lt x={360} y={304} s={19} w={800} anchor="end" o={A.p('isnt', 0.3)}>{typ(bwL[1][0], tp(A, 'isnt', bwL[1][0]))}</Lt>
        </g>)}
      {!P && barO > 0.001 && <FillBar x0={375} y0={262} x1={385} y1={306} p={barP} o={barO} />}
      {pSpof > 0.001 && <Txt x={238} y={347} s={19} w={800} anchor="end" fill={WARN} o={pSpof}>SPOF</Txt>}
      {plane && <StoryGlyph kind="plane" x={plane.pos[0]} y={plane.pos[1]} rot={plane.rot} s={1.1} o={plane.o} />}
      {/* the lanes */}
      {topO > 0.001 && (
        <g opacity={topO}>
          <Lt x={topX} y={54} s={fs} w={800} anchor="middle">
            {typ(topText, topP)}{A.on('minutes') ? <tspan fill="var(--text-secondary)" fontWeight={600}>{typ(` ${pt[2][0]}`, tp(A, 'minutes', pt[2][0]))}</tspan> : null}
          </Lt>
        </g>
      )}
      {changeO > 0.001 && <TagPill x={P ? 270 : 480} y={46} s={fs} text={change} p={tp(A, 'changing', change)} o={changeO} />}
      {qO > 0.001 && <FourQs P={P} chip={chipCost || chipBreaks ? chipN : 1} chipO={qO} hi={pulse(A.since('breaks'), 0.6)} />}
      {botO > 0.001 && <Lt x={botXY[0]} y={botXY[1]} s={fs} w={800} o={botO}>{typ(botText, botP)}</Lt>}
    </g>
  )
}

registerAnims({ 'shape-open': ShapeOpen, 'shape-views': ShapeViews, 'cdp-walk': CdpWalk, 'star-spof': StarSpof, 'hub-spoke': HubSpoke })
