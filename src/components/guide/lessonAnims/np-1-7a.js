'use client'
// Chapter 1.7 Part 1 scenes, file a: open … prefix. Source of truth: docs/video-plans/network-plus-1-7.md (APPROVED v3).
// Cue keys come from ch-1-7-lesson.js. Shared drawings: np-1-7.js (BitCells + bitGeo, MaskLine, AddressCard, LanMap,
// PowRow, MASK_NINE, tw / typ / pow / OkMark / Mark), np-1-6.js (StoryGlyph, Dev, Lt, Hull), np-1-5.js (DockChip),
// np-1-2.js (Glyph, Pkt), KIT (LessonAnims.js).
// - `ticket-open` (open): the centred clinic map → the ticket → the new PC's failed sends → its settings card → bits
// - `addr-bits` (octets): FrontDesk's address → four numbers → one 32-bit number → octets, dotted decimal, its real bits
// - `two-parts` (two-parts): network part | host part on the address panel, the "on my network?" decision, the line
// - `mask-line` (mask): the mask row, ones = network, /24, the phone-number picture (PhoneCard, local) and where it breaks
// - `bit-place` (place): one octet, the place values 128 … 1, the scratch-paper row, reading 192, 37 and 255
// - `to-binary` (to-binary): the subtraction method with a cursor, a "left" counter and a step log: 168, then 200
// - `mask-nine` (nine): the nine mask octets built bit by bit (a local ladder over BitCells), then powers of two (PowRow)
// - `prefix-mask` (prefix): /26 → 255.255.255.192, /20 → 255.255.240.0, 255.255.248.0 → /21, .192 → /26
// The dock chip ("Ticket · new PC", later "Ticket · mask .192") lives from open b2 on: desktop start-anchored (560, 30),
// phone centred in the top lane (y 30–62); on phones any other top-lane chip takes the lane and the dock chip fades out
// and back (plan "Dock-chip convention").
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph, Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { StoryGlyph, Dev, Lt, Hull } from '@/components/guide/lessonAnims/np-1-6'
import { bitGeo, BitCells, MaskLine, AddressCard, LanMap, lanGeo, powRowGeo, MASK_NINE, typ, pow, num, OkMark, Mark, NET } from '@/components/guide/lessonAnims/np-1-7'

const { Txt, Arrow, Burst, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)'
const lin = x => x
const tw = (text, s, k = 0.6) => String(text ?? '').length * s * k
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const pulse = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pl = (A, key, dur = 1, delay = 0) => pulse(A.since(key) - delay, dur)
// typing progress for a text (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0, cps = 22) => A.p(key, Math.max(0.35, String(text || '').length / cps), delay, lin)
const fin = (A, key, d = 0.4, delay = 0) => A.p(key, d, delay)
const fout = (A, key, d = 0.4, delay = 0) => 1 - A.p(key, d, delay)
const glowBox = (x, y, w, h, k, rx = 8, c = WARN) => (k > 0.001 ? <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)
// DOCK2 carries a "?" from mask b5 «sure» on: the mask is the suspect, not yet proven (and26 b3 «half» drops it, np-1-7b)
const DOCK1 = 'Ticket · new PC', DOCK2 = 'Ticket · mask .192?', DOCK2A = 'Ticket · mask .192'

// ---------- small local drawings ----------

// a rounded label pill, centred vertically on y. warn = amber outline + text; glow = a soft amber glow behind.
function Tag({ x, y, text = '', anchor = 'middle', s = 20, o = 1, p = 1, glow = 0, warn, mono, minW = 0, obj = 'tag' }) {
  if (o <= 0.001 || !text) return null
  const W = Math.max(minW, tw(text, s, mono ? 0.62 : 0.58) + 28), H = s + 14
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o} data-obj={obj}>
      {glow > 0.001 && <rect x={x0 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.3 * glow} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke={warn ? WARN : SEC} strokeWidth={warn ? 2.6 : 2} />
      <Txt x={x0 + W / 2} y={y + s * 0.36} s={s} w={800} mono={mono}>{typ(text, p)}</Txt>
    </g>
  )
}
// the dock chip at its home (desktop start (560, 30); phone centred)
const Dock = ({ P, text, o, hi = 0 }) => <DockChip P={P} text={text} mark="open" o={o} hi={hi} x={P ? 270 : 560} y={30} anchor={P ? 'middle' : 'start'} />
// a straight arrow drawn to progress p (KIT Arrow)
const Arr = ({ a, b, p = 1, o = 1, c = PRI, w = 2.6, dash }) => (o > 0.001 && p > 0.001 ? <g opacity={o}><Arrow x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} p={p} c={c} w={w} dash={dash} /></g> : null)
// a numbered (or "?") round badge
function NumBadge({ x, y, text, o = 1, q = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="number">
      <circle cx={x} cy={y} r="13" fill="var(--surface)" stroke={q > 0.5 ? WARN : SEC} strokeWidth="2" />
      <Txt x={x} y={y + 7} s={19} w={900} o={1 - q}>{text}</Txt>
      <Txt x={x} y={y + 7} s={19} w={900} o={q}>?</Txt>
    </g>
  )
}
// Dana's speech bubble with a small "D" avatar under its tail (text 21, never scaled)
function Bubble({ x0, y0, w, h, lines, o = 1, avatarAt }) {
  if (o <= 0.001) return null
  const tx = x0 + 36
  return (
    <g opacity={o} data-obj="dana bubble">
      <rect x={x0} y={y0} width={w} height={h} rx="16" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.6" />
      <path d={`M ${tx} ${y0 + h - 1} L ${tx - 8} ${y0 + h + 18} L ${tx + 18} ${y0 + h - 1} Z`} fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x={tx - 2} y={y0 + h - 4} width="22" height="5" fill="var(--surface)" />
      {lines.map((l, i) => <Txt key={l} x={x0 + w / 2} y={y0 + h / 2 + 8 + (i - (lines.length - 1) / 2) * 30} s={21} w={800}>{l}</Txt>)}
      {avatarAt && (
        <g transform={`translate(${avatarAt[0]} ${avatarAt[1]})`}>
          <circle r="16" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="2.4" />
          <Txt x={0} y={7} s={19} w={900}>D</Txt>
        </g>
      )}
    </g>
  )
}
// a sheet of scratch paper with one handwritten line (w × h independent; text 19 italic, not scaled)
function Paper({ x0, y0, w, h, text, o = 1, rot = 0, p = 1, ts = 20 }) {
  if (o <= 0.001) return null
  const f = 14
  return (
    <g opacity={o} transform={rot ? `rotate(${rot} ${x0 + w / 2} ${y0 + h / 2})` : undefined} data-obj="scratch paper">
      <path d={`M ${x0} ${y0} L ${x0 + w - f} ${y0} L ${x0 + w} ${y0 + f} L ${x0 + w} ${y0 + h} L ${x0} ${y0 + h} Z`} fill="var(--surface)" stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" />
      <path d={`M ${x0 + w - f} ${y0} L ${x0 + w - f} ${y0 + f} L ${x0 + w} ${y0 + f}`} fill="none" stroke={PRI} strokeWidth="1.8" />
      {text && <text x={x0 + w / 2} y={y0 + h / 2 + ts * 0.36} fontSize={ts} fontWeight="700" fontStyle="italic" fill={PRI} textAnchor="middle">{typ(text, p)}</text>}
    </g>
  )
}
// an outline around a group of cells (one octet), text colour unless warn
function CellsOutline({ G, from, to, o = 1, warn, pad = 4 }) {
  if (o <= 0.001) return null
  const a = G.cells[from], b = G.cells[to - 1]
  return <rect x={a.x - pad} y={a.y - pad} width={b.x + b.w - a.x + 2 * pad} height={b.y + b.h - a.y + 2 * pad} rx="8" fill="none" stroke={warn ? WARN : PRI} strokeWidth="2.6" opacity={o} />
}
// a curly brace on the right of a stack of rows (phone)
function Curly({ x, y0, y1, o = 1 }) {
  if (o <= 0.001) return null
  const m = (y0 + y1) / 2
  return <path d={`M ${x} ${y0} Q ${x + 8} ${y0} ${x + 8} ${y0 + 10} L ${x + 8} ${m - 8} Q ${x + 8} ${m} ${x + 14} ${m} Q ${x + 8} ${m} ${x + 8} ${m + 8} L ${x + 8} ${y1 - 10} Q ${x + 8} ${y1} ${x} ${y1}`} fill="none" stroke={PRI} strokeWidth="2.4" opacity={o} />
}
// a polyline shifted sideways by d (each point moved along the average normal of its segments)
function offsetPath(pts, d) {
  if (pts.length < 2) return pts
  const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
  return pts.map((q, i) => {
    const n0 = i > 0 ? nrm(pts[i - 1], q) : null, n1 = i < pts.length - 1 ? nrm(q, pts[i + 1]) : null
    const n = n0 && n1 ? [(n0[0] + n1[0]) / 2, (n0[1] + n1[1]) / 2] : n0 || n1
    return [q[0] + n[0] * d, q[1] + n[1] * d]
  })
}
const hash = (n) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x) }
// a phone-lane occupancy helper: the dock chip fades while any other top-lane chip shows
const laneFree = (...os) => clamp(1 - Math.max(0, ...os) * 1.6)

// ====================================================================================================================
// ticket-open (scene open)
// ====================================================================================================================
const CARD_ROWS = [['IPv4 Address', '192.168.10.70'], ['Subnet Mask', '255.255.255.192'], ['Default Gateway', '192.168.10.1']]

function TicketOpen({ A, P }) {
  const b = A.b, t = A.t, R = A.reduced
  // the centred map slides to its full position as the ticket slides in
  const slide = A.p('ticket', 0.6)
  const shift = P ? [0, 90 * (1 - slide)] : [220 * (1 - slide), 0]
  // b0: the hand-off chip
  const chipIn = A.p('promised', 0.45)
  const chipO = chipIn * fout(A, 'start', 0.4)
  // the chip grows with its typed text from «promised» (never an empty outline) and finishes on «thirties»
  const chipTxt = typ('/30 · /30 · /30', A.p('promised', Math.max(0.8, (cueGap(A, 'thirties', 'promised') ?? 1.9) + 0.2), 0, lin))
  // tags pulse left to right on «beginning», glow together on «ipv4»
  const sweep = id => pl(A, 'beginning', 0.7, { R1: 0, FrontDesk: 0.25, ExamRoom: 0.5, Records: 0.75 }[id])
  const together = pl(A, 'ipv4', 1.4)
  const tagHi = id => Math.max(sweep(id), together)
  // b1: the new PC
  const pcO = fin(A, 'new', 0.5)
  // ".70" is first spoken in b2: it types under the PC with the card's row 1 (same delay)
  const pcAddr = typ('.70', A.p('address', 0.4, 0.25, lin))
  const swGlow = pl(A, 'switch', 1.4)
  // b3: SW1's links to the new PC and FrontDesk glow; phone: cloud + WebHost fade for b3
  const sw3 = pl(A, 'sw3', 1.6)
  const inetO = P ? (b === 3 ? fout(A, '#3', 0.4) : b === 4 ? A.p('pencil', 0.4) : 1) : 1
  const wayHi = pl(A, 'way', 1.2)
  const L = lanGeo(P, 'full')
  const nodes = {
    R1: { hi: tagHi('R1') },
    FrontDesk: { addrHi: tagHi('FrontDesk'), hi: sw3 * 0.6 },
    ExamRoom: { addrHi: tagHi('ExamRoom') },
    Records: { addrHi: tagHi('Records') },
    newPC: { o: pcO, addr: pcAddr || ' ', addrO: pcAddr ? 1 : 0, hi: Math.max(wayHi, sw3 * 0.6) },
    SW1: { hi: Math.max(swGlow, sw3) },
    cloud: { o: inetO },
    WebHost: { o: inetO },
  }
  const links = { 'SW1-newPC': { hi: Math.max(swGlow, sw3) }, 'SW1-FrontDesk': { hi: sw3 } }

  // b1: the two failed sends, 30 units out from the PC along its link, side by side
  const [px, py] = L.nodes.newPC, [sx, sy] = L.nodes.SW1
  const len = Math.hypot(sx - px, sy - py), ux = (sx - px) / len, uy = (sy - py) / len, nx = -uy, ny = ux
  const send = (key, lane) => {
    const k = A.p(key, 0.6)
    const d = 30 + 34 * k
    return [px + ux * d + nx * lane, py + uy * d + ny * lane, k]
  }
  const sendO = b <= 1 ? 1 : b === 2 ? fout(A, 'settings', 0.4) : 0
  const s1 = send('web', 0), s2 = send('frontdesk', 38)

  // the ticket card, then the dock chip
  const cardW = P ? 460 : 360, cardH = 108
  const cardX = P ? 40 : 560, cardY = P ? 450 : 100
  const ticketIn = A.p('ticket', 0.6)
  const settle = pl(A, 'bit', 0.6)
  const dockK = A.p('settings', 0.5)
  const ticketO = ticketIn * (1 - dockK)
  const ticketDx = (1 - ticketIn) * (P ? 0 : 120), ticketDy = (1 - ticketIn) * (P ? 60 : 0) - dockK * (cardY - 30) * 0.6
  const dockO = clamp(dockK * 1.4 - 0.3)

  // b2: the settings card
  const cardO = fin(A, 'address', 0.4)
  const r0 = tp(A, 'address', CARD_ROWS[0][1], 0.25, 12)
  // the mask types as it is read: "255.255.255." between «mask» and «ninety-two#2», ".192" lands on its word
  const r1 = (12 / 15) * A.p('mask', Math.max(1, (cueGap(A, 'mask', 'm192') ?? 4) - 0.4), 0.3, lin) + (3 / 15) * A.p('m192', 0.3, 0, lin)
  const r2 = tp(A, 'gateway', CARD_ROWS[2][1], 0.3, 14)
  const rowHi = {
    0: Math.max(pl(A, 'normal', 0.9, 0), pl(A, 'address', 0.8, 0.2)),
    1: Math.max(pl(A, 'normal', 0.9, 0.5), pl(A, 'm192', 0.9)),
    2: Math.max(pl(A, 'normal', 0.9, 1.0), pl(A, 'r1', 1.0)),
  }
  const bitsOn = A.on('bits', 0.2)
  const rows = CARD_ROWS.map(([l, v], i) => {
    if (i === 0 && P && bitsOn) return [l, '…01000110']
    if (i === 2 && P) return [l, A.p('r1', 0.3) > 0.5 ? `${v} → R1` : v]
    return [l, v]
  })
  if (P && bitsOn) rowHi[0] = Math.max(rowHi[0], pl(A, 'bits', 1.0))
  const r1Arrow = !P ? A.p('r1', 0.6) : 0
  // b3: numbers 1–3 at the rows' left, "?" on «find»; the bubble; the question mark
  const numO = fin(A, 'three', 0.4)
  const numQ = A.p('find', 0.5)
  const bubO = fin(A, 'question', 0.45) * fout(A, 'pencil', 0.4)
  const qO = fin(A, 'wrong', 0.35)
  const qS = A.since('wrong') >= 0 && A.since('wrong') < 0.4 && !R ? 1 + 0.4 * (1 - A.since('wrong') / 0.4) : 1
  // b4: the pencil; the bits strip (desktop)
  const penO = fin(A, 'pencil', 0.4)
  const stripO = !P ? fin(A, 'bits', 0.3) : 0
  const rowY = P ? [508, 552, 596] : [180, 222, 264]
  const numX = P ? 278 : 552
  const G8 = bitGeo(P, { n: 8, mode: 'row8', x: 640, y: 308, cell: 34, cellH: 32, gap: 1 })
  return (
    <g>
      <LanMap P={P} t={t} reduced={R} layout="full" nodes={nodes} links={links} shift={shift} />
      {/* the hand-off chip */}
      <Tag x={P ? 270 : 40} y={46} anchor={P ? 'middle' : 'start'} text={chipTxt} o={chipO} mono obj="handoff chip" />
      {/* failed sends */}
      {[[s1, 'web'], [s2, 'ping']].map(([s, lbl]) => s[2] > 0.001 && (
        <g key={lbl} opacity={sendO}>
          <Pkt x={s[0]} y={s[1]} t={lbl} s={P ? 1 : 0.9} />
          <Mark kind="fault" x={s[0] + 44} y={s[1] - 4} s={0.8} o={clamp((s[2] - 0.8) * 5)} />
        </g>
      ))}
      {/* the ticket */}
      {ticketO > 0.001 && (
        <KIT.TicketCard x={cardX + ticketDx} y={cardY + ticketDy} rot={settle * (R ? 0 : 1.5)} o={ticketO} P={P} title="Ticket · new PC" lines={[typ('Can’t load any web page', A.p('web', 0.8, 0, lin)), typ('Can’t reach FrontDesk', A.p('frontdesk', 0.8, 0, lin))]} w={cardW} h={cardH} />
      )}
      <Dock P={P} text={DOCK1} o={dockO} />
      {/* the settings card */}
      <AddressCard P={P} title="new PC · IP configuration" rows={rows} rowO={[r0, r1, r2]} hi={rowHi} o={cardO} />
      {r1Arrow > 0.001 && <Arr a={[548, 258]} b={[316, 188]} p={r1Arrow} />}
      {P && <g opacity={pl(A, 'r1', 1.0)}>{/* R1 pulses on phones */}</g>}
      {[0, 1, 2].map(i => <NumBadge key={i} x={numX} y={rowY[i] - 6} text={String(i + 1)} o={numO * cardO} q={numQ} />)}
      <KIT.Qmark x={P ? 490 : 900} y={P ? 446 : 104} s={qS} o={qO} />
      <Bubble x0={P ? 40 : 560} y0={P ? 70 : 312} w={P ? 460 : 360} h={74} lines={['Same switch as FrontDesk.', 'Why can’t it reach it?']} o={bubO} avatarAt={P ? [62, 172] : [584, 414]} />
      <StoryGlyph kind="pencil" x={P ? 386 : 540} y={P ? 456 : 470} s={P ? 1.2 : 1.6} o={penO} rot={-8 * (1 - penO)} />
      {stripO > 0.001 && (
        <g opacity={stripO}>
          <Txt x={576} y={330} s={20} w={800} anchor="start" mono>70 =</Txt>
          <BitCells P={P} geo={G8} bits="01000110" typeP={A.p('bits', 0.5, 0, lin)} />
        </g>
      )}
      {/* phone: R1 pulses as " → R1" lands */}
      {P && pl(A, 'r1', 1.0) > 0.001 && <circle cx={L.nodes.R1[0]} cy={L.nodes.R1[1]} r={28} fill={WARN} opacity={0.3 * pl(A, 'r1', 1.0)} />}
    </g>
  )
}
// seconds between two cues of the same beat (null when either is elsewhere)
function cueGap(A, a, b) {
  const sa = A.since(a), sb = A.since(b)
  if (!Number.isFinite(sa) || !Number.isFinite(sb)) return null
  return sa - sb
}

// ====================================================================================================================
// addr-bits (scene octets)
// ====================================================================================================================
const FD_BITS = '11000000101010000000101000001011'
const FD_OCTS = ['192', '168', '10', '11']

function AddrBits({ A, P }) {
  const b = A.b, t = A.t
  // the big address, drawn as four numbers that can spread apart
  const fs = P ? 34 : 40, cw = fs * 0.6
  const ax = P ? 290 : 500, ay = 120
  const spread = A.p('four', 0.6) * (P ? 10 : 14)
  const x0 = ax - (13 * cw) / 2
  const offs = [-1.5, -0.5, 0.5, 1.5].map(k => k * spread)
  const starts = [0, 4, 8, 11]
  const octX = i => x0 + cw * starts[i] + offs[i] // left edge of octet i's text
  const octW = i => cw * FD_OCTS[i].length
  const eleven = pl(A, 'eleven', 1.2)
  const fdHi = pl(A, 'frontdesks', 1.4)
  // brackets 1–4 → one bar → cells
  const brO = fin(A, 'four', 0.4, 0.3) * (1 - A.p('thirtytwo', 0.5))
  const merge = A.p('onenum', 0.5)
  const numO = 1 - merge
  // the 32 cells
  const gapK = A.p('chopped', 0.6)
  const G = P
    ? bitGeo(P, { n: 32, mode: 'stack32', x: 150, y: 210, pitch: mix(40, 54, gapK) })
    : (() => { const og = mix(0, 18, gapK); const W = 32 * 22 + 3 * og; return bitGeo(P, { n: 32, mode: 'row32', x: 480 - W / 2, y: 250, octGap: og }) })()
  const unroll = A.p('thirtytwo', 0.9, 0.15, lin)
  // b1: flicker, the outline, tags
  const ns = A.since('noise')
  const flick = Number.isFinite(ns) && ns >= 0 && ns < 1.0
  const seed = Math.floor(t * 12)
  // «noise»: FrontDesk's REAL bits flicker at half strength for 1 s (the same pattern b2 then types at full)
  const real = A.p('real', 1.5, 0, lin)
  const bits = real > 0.001 || flick ? FD_BITS : null
  const typeP = real > 0.001 ? real : 1
  const dimK = A.p('yet', 0.4) * (1 - 0)
  const noticeK = A.p('notice', 0.4)
  const cellO = Array.from({ length: 32 }, (_, i) => (real <= 0.001 && flick ? (hash(i * 31 + seed) > 0.45 ? 0.5 : 0) : i < 8 ? mix(1 - 0.4 * dimK, 1, noticeK) : 1 - 0.4 * dimK))
  const outlineO = fin(A, 'eight', 0.4)
  const octTag = fin(A, 'octet', 0.4)
  const zeroTag = fin(A, 'zero', 0.4)
  const decO = FD_OCTS.map((_, i) => A.p('dots', 0.4, i * 0.25))
  const decTag = fin(A, 'decimal', 0.4)
  const labChip = fin(A, 'lab', 0.4) * fout(A, 'chopped', 0.4)
  const fwd = fin(A, 'minutes', 0.4)
  const state = {}
  const n1 = pl(A, 'notice', 1.6)
  // «above»: each octet's 8 bits pulse together with its number in the big address, left to right, 0.4 s apart
  const linkHi = k => pulse(A.since('above') - k * 0.4, 1.2)
  for (let i = 0; i < 32; i++) state[i] = { hi: Math.max(i < 8 ? n1 : 0, linkHi(Math.floor(i / 8))) }
  return (
    <g>
      {/* FrontDesk */}
      <Dev type="pc" x={P ? 80 : 250} y={112} s={P ? 0.85 : 1} hi={fdHi} t={t} reduced={A.reduced} />
      <Txt x={P ? 80 : 250} y={160} s={20} w={700}>FrontDesk</Txt>
      {/* the big address */}
      {glowBox(x0 - 6, ay - fs * 0.78, 13 * cw + 12 + 3 * spread, fs, eleven)}
      {FD_OCTS.map((v, i) => (
        <g key={v}>
          {glowBox(octX(i) - 2, ay - fs * 0.78, octW(i) + 4, fs, linkHi(i), 6)}
          <Txt x={octX(i)} y={ay} s={fs} w={800} mono anchor="start">{v}</Txt>
          {i < 3 && <Txt x={octX(i) + octW(i) + (cw + (offs[i + 1] - offs[i])) / 2} y={ay} s={fs} w={800} mono>.</Txt>}
        </g>
      ))}
      {/* brackets 1–4 merging into one bar */}
      {brO > 0.001 && FD_OCTS.map((v, i) => {
        const bx0 = mix(octX(i), octX(0), merge), bx1 = mix(octX(i) + octW(i), octX(3) + octW(3), merge)
        const by = ay + 14
        return (
          <g key={`br${i}`} opacity={brO}>
            <path d={`M ${bx0} ${by - 6} L ${bx0} ${by} L ${bx1} ${by} L ${bx1} ${by - 6}`} fill="none" stroke={PRI} strokeWidth="2.4" />
            <Txt x={(bx0 + bx1) / 2} y={by + 24} s={19} w={800} o={numO}>{String(i + 1)}</Txt>
          </g>
        )
      })}
      {/* since Lab 1 */}
      <Tag x={P ? 290 : 500} y={P ? 188 : 196} text="since Lab 1" o={labChip} s={19} />
      {/* phone: the octet's decimal (left of its row) pulses with it */}
      {P && FD_OCTS.map((v, k) => { const oc = G.octets[k]; return <g key={`l${k}`}>{glowBox(G.x0 - 20 - tw(v, 24, 0.62), oc.y + 6, tw(v, 24, 0.62) + 6, 28, linkHi(k), 6)}</g> })}
      {!P && FD_OCTS.map((v, k) => { const oc = G.octets[k]; return <g key={`l${k}`}>{glowBox(oc.cx - tw(v, 22, 0.62) / 2 - 3, oc.y - 32, tw(v, 22, 0.62) + 6, 26, linkHi(k), 6)}</g> })}
      {/* the cells */}
      {unroll > 0.001 && (b === 0
        ? G.cells.map(c => {
          const k = P ? clamp(unroll * 4.5 - c.row - (c.i % 8) / 8) : clamp(unroll * 34 - c.i)
          return k > 0.001 ? <rect key={`u${c.i}`} x={c.x} y={c.y} width={c.w} height={c.h} rx="4" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="5 4" opacity={k} /> : null
        })
        : <BitCells P={P} geo={G} bits={bits} typeP={typeP} cellO={cellO} state={state} dec={FD_OCTS} decO={decO} />)}
      {/* desktop: the dots between the decimals */}
      {!P && G.octets.slice(0, 3).map((oc, k) => <Txt key={`dt${k}`} x={(oc.x1 + G.octets[k + 1].x0) / 2} y={oc.y - 12} s={22} w={800} mono o={decO[k + 1] * gapK}>.</Txt>)}
      <CellsOutline G={G} from={0} to={8} o={outlineO} />
      {/* octet tags */}
      {!P && <Txt x={G.octets[0].cx} y={320} s={20} w={800} o={octTag}>octet = 8 bits</Txt>}
      {!P && <Txt x={G.octets[0].cx} y={346} s={20} w={800} o={zeroTag}>0–255</Txt>}
      {P && <Tag x={270} y={46} text={zeroTag > 0.5 ? 'octet = 8 bits · 0–255' : 'octet = 8 bits'} o={octTag} s={19} />}
      <Tag x={P ? 290 : 500} y={P ? 164 : 166} text="dotted decimal" o={decTag} s={19} />
      <Tag x={P ? 270 : 920} y={P ? 626 : 470} anchor={P ? 'middle' : 'end'} text="binary: coming up" o={fwd} s={19} />
    </g>
  )
}

// ====================================================================================================================
// two-parts (scene two-parts)
// ====================================================================================================================
const TP = {
  d: { rows: [140, 250, 330], net: [580, 790], host: [810, 900], tagY: 186, mark: 556, cut: [716, 730] },
  p: { rows: [476, 568, 626], net: [70, 330], host: [360, 500], tagY: 514, mark: 46, cut: [210, 224] },
}
// one panel row: a network box and a host box (mono 28), typed by p
function SplitRow({ L, y, net, host, p = 1, o = 1, netHi = 0, hostHi = 0, netWarn = 0, split = 1, cut = 0 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const nt = typ(net, clamp(p * 1.25)), ht = typ(host, clamp(p * 1.25 - 0.25))
  const bh = 44
  const joined = 1 - clamp(split * 2)
  // cut 0..1: the network box splits at the last dot (the "wrong line" what-if)
  const ck = clamp(cut)
  const cutParts = [net.slice(0, net.lastIndexOf('.')), net.slice(net.lastIndexOf('.') + 1)]
  // before the split: one text centred over both boxes
  const full = `${net}.${host}`
  const cx = (L.net[0] + L.host[1]) / 2
  return (
    <g opacity={o} data-obj="address row">
      {glowBox(L.net[0], y - bh / 2, L.net[1] - L.net[0], bh, netHi)}
      {glowBox(L.host[0], y - bh / 2, L.host[1] - L.host[0], bh, hostHi)}
      <g opacity={clamp(split * 2 - 0.6)}>
        <rect x={L.net[0]} y={y - bh / 2} width={mix(L.net[1], L.cut[0], ck) - L.net[0]} height={bh} rx="8" fill={NET} stroke={SEC} strokeWidth="2" />
        {ck > 0.001 && <rect x={mix(L.net[1], L.cut[1], ck)} y={y - bh / 2} width={L.net[1] - mix(L.net[1], L.cut[1], ck)} height={bh} rx="8" fill={NET} stroke={SEC} strokeWidth="2" />}
        <rect x={L.host[0]} y={y - bh / 2} width={L.host[1] - L.host[0]} height={bh} rx="8" fill="none" stroke={SEC} strokeWidth="2" />
        {netWarn > 0.001 && <rect x={L.net[0] - 2} y={y - bh / 2 - 2} width={L.net[1] - L.net[0] + 4} height={bh + 4} rx="9" fill="none" stroke={WARN} strokeWidth="3" opacity={netWarn} />}
        <Txt x={(L.net[0] + L.net[1]) / 2} y={y + 10} s={28} w={800} mono o={1 - ck}>{nt}</Txt>
        {ck > 0.001 && <Txt x={(L.net[0] + L.cut[0]) / 2} y={y + 10} s={28} w={800} mono o={ck}>{cutParts[0]}</Txt>}
        {ck > 0.001 && <Txt x={(L.cut[1] + L.net[1]) / 2} y={y + 10} s={28} w={800} mono o={ck}>{cutParts[1]}</Txt>}
        <Txt x={(L.host[0] + L.host[1]) / 2} y={y + 10} s={28} w={800} mono>{ht}</Txt>
      </g>
      {joined > 0.001 && <Txt x={cx} y={y + 10} s={28} w={800} mono o={joined}>{full}</Txt>}
    </g>
  )
}

function TwoParts({ A, P }) {
  const b = A.b, t = A.t, R = A.reduced
  const L = P ? TP.p : TP.d
  const LG = lanGeo(P, 'full')
  // panel opacity: desktop dims to 50% on «decides», phone fades out; both come back on «depends»
  const dimK = A.p('decides', 0.4) * (1 - A.p('depends', 0.5))
  const panelO = P ? 1 - dimK : 1 - 0.5 * dimK
  const r1p = A.p('two', 0.5, 0, lin)
  const split = A.p('two', 0.3, 0.95)
  const glyphO = (k) => fin(A, k, 0.35) * fout(A, 'netp', 0.35)
  const netTag = fin(A, 'netp', 0.4), hostTag = fin(A, 'hostp', 0.4)
  const hullP = A.p('shares', 0.9, 0, lin)
  const diff = id => pl(A, 'different', 0.8, { R1: 0, FrontDesk: 0.3, ExamRoom: 0.6, Records: 0.9 }[id])
  const fdHi = Math.max(pl(A, 'device', 1.4), pl(A, 'frontdesk', 1.4))
  const nodes = {
    newPC: { o: 0 },
    R1: { hi: diff('R1'), nameO: 0 },
    FrontDesk: { hi: fdHi, addrHi: diff('FrontDesk') },
    ExamRoom: { hi: pl(A, 'examroom', 1.4), addrHi: diff('ExamRoom') },
    Records: { addrHi: diff('Records') },
    WebHost: { hi: pl(A, 'webhost', 1.4) },
    cloud: { hi: pl(A, 'inet', 1.2) },
  }
  const r2p = A.p('examroom', 0.7, 0.2, lin)
  const r3p = A.p('ninetyeight', 0.8, 0.2, lin)
  const eqO = fin(A, 'neighbor', 0.4)
  const neqO = fin(A, 'share', 0.4)
  // b2: the decision box
  const qO = fin(A, 'question', 0.4) * (P ? fout(A, 'depends', 0.4) : 1)
  const qHi = pl(A, 'dec', 1.0)
  const yesO = fin(A, 'yes', 0.4) * (P ? fout(A, 'depends', 0.4) : 1)
  const noO = fin(A, 'not', 0.4) * (P ? fout(A, 'depends', 0.4) : 1)
  const ping1 = A.p('yes', 1.2, 0.2, lin), ping2 = A.p('gateway', 1.6, 0.2, lin)
  const pingO = b === 2 ? 1 : b === 3 ? fout(A, '#3', 0.4) : 0
  // b3: the line, the what-ifs, the dock chip
  // «depends»: the divider grows top → bottom between the two boxes; «line»: it glows; «wrong»: the network box splits
  // "192.168 | 10" and the divider drops into that gap ("wrong line") through «router» and «directly»; «pc»: back
  const lineGrow = A.p('depends', 1.2, 0, lin)
  const lineGlow = pl(A, 'line', 1.0)
  const cutK = A.p('wrong', 0.4) * (1 - A.p('pc', 0.4))
  const lineX = mix((L.net[1] + L.host[0]) / 2, (L.cut[0] + L.cut[1]) / 2, cutK)
  const wiO = (k) => fin(A, k, 0.4) * fout(A, 'pc', 0.4) // the what-ifs leave with the wrong line on «pc»
  const routerP = A.p('router', 1.0, 0, lin), directP = A.p('directly', 0.9, 0, lin)
  const dockO = fin(A, 'pc', 0.5)
  const dockHi = pl(A, 'pc', 1.2)
  const pt = id => LG.nodes[id]
  const fd = pt('FrontDesk'), sw = pt('SW1'), r1 = pt('R1')
  const cloudEdge = P ? [250, 118] : [268, 100]
  const routerPath = [fd, sw, r1]
  const pathPt = (pts, p) => { const segs = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); tot += d } let d = tot * clamp(p); const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { if (d >= segs[i - 1]) { out.push(pts[i]); d -= segs[i - 1] } else { const k = d / segs[i - 1]; out.push([mix(pts[i - 1][0], pts[i][0], k), mix(pts[i - 1][1], pts[i][1], k)]); break } } return out }
  const dOf = pts => pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')
  const rp = pathPt(routerPath, routerP), dp = pathPt([fd, cloudEdge], directP)
  const hullPts = P
    ? [[232, 132], [308, 132], [308, 190], [388, 190], [388, 410], [28, 410], [28, 190], [232, 190]]
    : [[248, 126], [332, 126], [332, 200], [412, 200], [412, 484], [34, 484], [34, 200], [248, 200]]
  const decY = P ? [462, 500, 538] : [392, 428, 464]
  const decX = P ? 270 : 740
  return (
    <g>
      <Hull pts={hullPts} p={hullP} o={hullP > 0.001 ? 1 : 0} r={14} />
      <LanMap P={P} t={t} reduced={R} layout="full" nodes={nodes}
        pings={[
          { path: ['FrontDesk', 'SW1', 'ExamRoom'], p: ping1, ok: true, label: 'ping', o: pingO * (ping1 > 0.001 ? 1 : 0) },
          { path: ['FrontDesk', 'SW1', 'R1', 'cloud', 'WebHost'], p: ping2, ok: true, label: 'web', o: pingO * (ping2 > 0.001 ? 1 : 0) },
        ]} />
      <Lt x={P ? 36 : 48} y={P ? 442 : 508} s={19} w={800} anchor="start" o={hullP > 0.6 ? clamp((hullP - 0.6) * 3) : 0}>network 192.168.10</Lt>
      {/* R1's label moves under the router (LanMap's sits right of it, too close to WebHost's address for the hull's padding) */}
      <Lt x={P ? 282 : 304} y={P ? 224 : 234} s={19} w={800} anchor="start">R1 · .1</Lt>
      {/* what-if paths (dashed, neutral ✕) */}
      {routerP > 0.001 && <g opacity={wiO('router')}><path d={dOf(offsetPath(rp, -12))} fill="none" stroke={PRI} strokeWidth="2.6" strokeDasharray="8 7" strokeLinecap="round" /><Mark kind="no" x={r1[0] - 20} y={r1[1] - 20} s={0.8} o={clamp((routerP - 0.85) * 7)} /></g>}
      {directP > 0.001 && <g opacity={wiO('directly')}><path d={dOf(dp)} fill="none" stroke={PRI} strokeWidth="2.6" strokeDasharray="8 7" strokeLinecap="round" /><Mark kind="no" x={cloudEdge[0]} y={cloudEdge[1]} s={0.8} o={clamp((directP - 0.85) * 7)} /></g>}
      {/* the address panel */}
      <g opacity={panelO}>
        <StoryGlyph kind="street" x={(L.net[0] + L.net[1]) / 2} y={L.rows[0] - 46} s={1.3} o={glyphO('street')} />
        <StoryGlyph kind="house" x={(L.host[0] + L.host[1]) / 2} y={L.rows[0] - 46} s={1.5} o={glyphO('house')} />
        <SplitRow L={L} y={L.rows[0]} net="192.168.10" host="11" p={r1p} split={split} cut={cutK} netHi={pl(A, 'ten', 1.2)} hostHi={pl(A, 'eleven', 1.2)} />
        <Txt x={(L.net[0] + L.net[1]) / 2} y={L.tagY} s={19} w={800} o={netTag * (1 - cutK)}>network part</Txt>
        <Txt x={(L.host[0] + L.host[1]) / 2} y={L.tagY} s={19} w={800} o={hostTag * (1 - cutK)}>host part</Txt>
        <Txt x={lineX} y={L.tagY} s={19} w={800} fill={WARN} o={cutK}>wrong line</Txt>
        <SplitRow L={L} y={L.rows[1]} net="192.168.10" host="12" p={r2p} netHi={pl(A, 'neighbor', 1.0)} />
        <SplitRow L={L} y={L.rows[2]} net="198.51.100" host="10" p={r3p} netWarn={neqO} />
        <Txt x={L.mark} y={L.rows[1] + 9} s={26} w={900} o={eqO}>=</Txt>
        <Txt x={L.mark} y={L.rows[2] + 9} s={26} w={900} fill={WARN} o={neqO}>≠</Txt>
        {lineGrow > 0.001 && (
          <g data-obj="divider">
            {lineGlow > 0.001 && <line x1={lineX} y1={L.rows[0] - 32} x2={lineX} y2={L.rows[0] + 32} stroke={WARN} strokeWidth="14" strokeLinecap="round" opacity={0.3 * lineGlow} />}
            <line x1={lineX} y1={L.rows[0] - 32} x2={lineX} y2={L.rows[0] - 32 + 64 * lineGrow} stroke={WARN} strokeWidth="4.5" strokeLinecap="round" />
          </g>
        )}
      </g>
      {/* the decision box */}
      <Tag x={decX} y={decY[0]} text="on my network?" o={qO} glow={qHi} s={20} />
      <Txt x={decX} y={decY[1] + 7} s={20} w={800} o={yesO}>yes → local: direct</Txt>
      <Txt x={decX} y={decY[2] + 7} s={20} w={800} o={noO}>no → remote: via R1</Txt>
      {/* b1 «how»: a forward chip for the promise "I'll show you how we know where it splits in a minute" */}
      <Tag x={P ? 270 : 740} y={P ? 46 : 392} text="where’s the split? → next" o={fin(A, 'how', 0.4) * fout(A, 'decides', 0.4)} s={19} />
      <Dock P={P} text={DOCK1} o={dockO} hi={dockHi} />
    </g>
  )
}

// ====================================================================================================================
// mask-line (scene mask) + PhoneCard (the phone-number analogy, local)
// ====================================================================================================================
const MASK24 = '1'.repeat(24) + '0'.repeat(8)
const MASK26 = '1'.repeat(26) + '0'.repeat(6)

// The phone-number picture. o = whole; parts by opacity / progress. Desktop / phone positions from the plan.
function PhoneCard({ P, o = 1, numP = 1, areaO = 0, lineO = 0, localO = 0, longO = 0, splitO = 0, netArr = 0, hostArr = 0, ldHi = 0, gw = 0, breakO = 0, d3 = 0 }) {
  if (o <= 0.001) return null
  const num = '(555) 867-5309'
  const fs = P ? 30 : 34, cw = fs * 0.6
  const cx = P ? 270 : 480, ny = P ? 100 : 110
  const x0 = cx - (num.length * cw) / 2
  const areaB = [x0 - 6, x0 + 5 * cw + 6], lineB = [x0 + 6 * cw - 6, x0 + 14 * cw + 6]
  const boxY = ny - fs * 0.85, boxH = fs * 1.15
  const tagY = P ? 140 : 152
  const ph = P
    ? { a: [70, 300], b: [190, 300], tw: [330, 300], c: [470, 300], localTag: [130, 342], longTag: [400, 342], s: 1.3 }
    : { a: [200, 330], b: [360, 330], tw: [600, 330], c: [760, 330], localTag: [280, 374], longTag: [680, 374], s: 1.5 }
  const sp = P ? { y: 196, net: [86, 310], host: [326, 396] } : { y: 214, net: [346, 538], host: [554, 614] }
  const glyph = (kind, [x, y], k = 1, hi = 0) => (k > 0.001 ? (
    <g opacity={k}>
      {hi > 0.001 && <circle cx={x} cy={y} r={30} fill={WARN} opacity={0.3 * hi} />}
      <g transform={`translate(${x} ${y}) scale(${ph.s})`}><Glyph kind={kind} c={PRI} /></g>
    </g>
  ) : null)
  const lbl = ([x, y], text, k) => <Txt x={x} y={y + 40} s={19} w={700} mono o={k}>{text}</Txt>
  return (
    <g opacity={o} data-obj="phone card">
      <Txt x={x0} y={ny} s={fs} w={800} mono anchor="start">{typ(num, numP)}</Txt>
      {areaO > 0.001 && <g opacity={areaO}><rect x={areaB[0]} y={boxY} width={areaB[1] - areaB[0]} height={boxH} rx="7" fill="none" stroke={PRI} strokeWidth="2.4" /><Txt x={(areaB[0] + areaB[1]) / 2} y={tagY} s={19} w={800} o={1 - d3}>area code</Txt><Txt x={(areaB[0] + areaB[1]) / 2} y={tagY} s={19} w={800} fill={WARN} o={d3}>always 3 digits</Txt></g>}
      {lineO > 0.001 && <g opacity={lineO}><rect x={lineB[0]} y={boxY} width={lineB[1] - lineB[0]} height={boxH} rx="7" fill="none" stroke={PRI} strokeWidth="2.4" /><Txt x={(lineB[0] + lineB[1]) / 2} y={tagY} s={19} w={800}>line</Txt></g>}
      {/* local call: two phones joined directly */}
      {localO > 0.001 && (
        <g opacity={localO}>
          <line x1={ph.a[0] + 30} y1={ph.a[1]} x2={ph.b[0] - 30} y2={ph.b[1]} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
          {glyph('deskphone', ph.a)}{glyph('deskphone', ph.b)}
          {lbl(ph.a, '(555)', 1)}{lbl(ph.b, '(555)', 1)}
          <Txt x={ph.localTag[0]} y={ph.localTag[1] + (P ? 26 : 22)} s={19} w={800}>local call</Txt>
        </g>
      )}
      {/* long distance: through the exchange (tower → router = the default gateway) */}
      {longO > 0.001 && (
        <g opacity={longO}>
          <line x1={ph.b[0] + 34} y1={ph.b[1]} x2={ph.tw[0] - 28} y2={ph.tw[1]} stroke={SEC} strokeWidth="3" strokeDasharray="7 6" strokeLinecap="round" />
          <line x1={ph.tw[0] + 28} y1={ph.tw[1]} x2={ph.c[0] - 30} y2={ph.c[1]} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
          {glyph('tower', ph.tw, 1 - gw)}{glyph('router', ph.tw, gw)}
          {glyph('deskphone', ph.c, 1, ldHi)}
          {lbl(ph.c, '(556)', 1)}
          <Txt x={ph.longTag[0]} y={ph.longTag[1] + (P ? 26 : 22)} s={19} w={800} o={1 - gw}>long distance</Txt>
          <Txt x={ph.tw[0]} y={ph.tw[1] + (P ? 68 : 66)} s={19} w={800} o={gw}>default gateway</Txt>
        </g>
      )}
      {/* the address, split */}
      {splitO > 0.001 && (
        <g opacity={splitO}>
          <rect x={sp.net[0]} y={sp.y - 22} width={sp.net[1] - sp.net[0]} height={44} rx="8" fill={NET} stroke={SEC} strokeWidth="2" />
          <rect x={sp.host[0]} y={sp.y - 22} width={sp.host[1] - sp.host[0]} height={44} rx="8" fill="none" stroke={SEC} strokeWidth="2" />
          <Txt x={(sp.net[0] + sp.net[1]) / 2} y={sp.y + 10} s={28} w={800} mono>192.168.10</Txt>
          <Txt x={(sp.host[0] + sp.host[1]) / 2} y={sp.y + 10} s={28} w={800} mono>11</Txt>
        </g>
      )}
      <Arr a={[(areaB[0] + areaB[1]) / 2, tagY + 10]} b={[(sp.net[0] + sp.net[1]) / 2, sp.y - 26]} p={netArr} />
      <Arr a={[(lineB[0] + lineB[1]) / 2, tagY + 10]} b={[(sp.host[0] + sp.host[1]) / 2, sp.y - 26]} p={hostArr} />
      {breakO > 0.001 && <Txt x={P ? 456 : 660} y={P ? 206 : 226} s={P ? 30 : 36} w={900} fill={WARN} o={breakO}>≠</Txt>}
    </g>
  )
}

function MaskLineScene({ A, P }) {
  const b = A.b
  // desktop geometry: two row32 rows shifted right; phone: decimal address + the mask stack
  const DY = 50 // desktop: both rows sit 50 lower than the plan's y 112 / 208, so the frame's lower half isn't empty
  const GA = bitGeo(P, { n: 32, mode: 'row32', x: 150, y: 112 + DY })
  const GM = P ? bitGeo(P, { n: 32, mode: 'stack32', x: 150, y: 200 }) : bitGeo(P, { n: 32, mode: 'row32', x: 150, y: 208 + DY })
  // b4 «picture»: the rows fade, the phone picture draws; b5 «length»: back
  const picK = A.p('picture', 0.5) * (1 - A.p('length', 0.5))
  const rowsO = 1 - picK
  // b0
  const candO = fin(A, 'cand', 0.4) * fout(A, 'one', 0.4) * (0.55 + 0.45 * pl(A, 'alone', 1.0))
  const qmO = pl(A, 'alone', 1.4)
  const maskLbl = tp(A, 'mask', 'mask')
  const subTag = fin(A, 'sub0', 0.35) * fout(A, 'one', 0.35)
  const subTxt = A.p('piece', 0.5) > 0.001
    ? (P ? 'subnet = one network, or a piece' : 'subnet = one network, or a piece of one')
    : 'subnet = one network'
  const mrow = A.p('mrow', 0.6)
  // b1: the mask bits
  const one = A.p('one', 0.3), zero = A.p('zero', 0.3)
  const sw = A.p('first', 1.1, 0, lin)
  const moveK = A.p('move', 0.9)
  // «move»: the two new one bits flip one after the other (0.15 s each) and the prefix counts /24 → /25 → /26 with them
  const mk1 = A.p('move', 0.15, 0, lin), mk2 = A.p('move', 0.15, 0.15, lin)
  const prefN = 24 + (mk1 > 0.5 ? 1 : 0) + (mk2 > 0.5 ? 1 : 0)
  const bits = moveK > 0.001 ? MASK26 : MASK24
  const cellO = Array.from({ length: 32 }, (_, i) => {
    if (i === 0) return one
    if (i === 31) return zero
    return clamp(sw * 31 - (i - 1) + 1) * (i < 24 ? 1 : 1)
  })
  const netTo = Math.max(one, sw * 24) + mk1 + mk2
  const decTimes = [0.7, 1.95, 3.15]
  const mdecO = [0, 1, 2].map(i => A.p('clinics', 0.3, decTimes[i])).concat([A.p('d0', 0.3)])
  const m4 = moveK > 0.5 ? '192' : '0'
  const mstate = {}
  const unb = A.since('unbroken')
  for (let i = 0; i < 32; i++) {
    const st = {}
    if (Number.isFinite(unb) && unb >= 0 && unb < 1.6) st.hi = clamp(1 - Math.abs(unb / 1.2 * 26 - i) / 3) * (i < 24 ? 1 : 0)
    if (i < 8) st.ring = A.p('eight', 0.8, i * 0.04, lin)
    if (i >= 24 && i < 26) { const f = i === 24 ? mk1 : mk2; st.warn = moveK; if (f > 0.001 && f < 1) st.flip = f }
    mstate[i] = st
  }
  const n1Tag = fin(A, 'n1', 0.35) * fout(A, 'eight', 0.35)
  const h1Tag = fin(A, 'h1', 0.35) * fout(A, 'eight', 0.35)
  // b2
  const fwd = fin(A, 'few', 0.4) * fout(A, 'picture', 0.4)
  const netBr = fin(A, 'three', 0.4), hostBr = fin(A, 'last', 0.4)
  const lineIn = A.p('ml', 0.5)
  const lineK = 24 + mk1 + mk2
  const linePulse = Math.max(pl(A, 'go', 1.0), pl(A, 'moved', 1.0))
  const linePill = fin(A, 'ml', 0.4) * fout(A, 'old', 0.4)
  // b3: the counter, /24, prefix length
  const cnt = A.p('count', 1.5, 0, lin)
  const cntO = fin(A, 'count', 0.3) * fout(A, 'picture', 0.4)
  const cntTxt = A.p('slash', 0.3) > 0.5 ? '/24' : A.p('twentyfour', 0.3) > 0.5 ? '24 ones' : String(Math.max(1, Math.round(cnt * 24)))
  const cntSweep = A.since('count')
  const prefTag = fin(A, 'prefix', 0.4) * fout(A, 'picture', 0.4)
  const cidrO = fin(A, 'cidr', 0.4) * fout(A, 'picture', 0.4)
  const oldPulse = k => pl(A, 'old', 0.7, k * 0.45)
  const retype = A.p('ninetytwo', 2.6, 0, lin)
  const aDecO = [0, 1, 2, 3].map(k => (A.since('ninetytwo') > -Infinity && A.since('ninetytwo') !== Infinity && b === 3 ? clamp(retype * 4 - k) : 1))
  const s24 = A.p('s24', 0.4)
  // b5
  const subTag2 = fin(A, 'subnetting', 0.4)
  const dockText = A.on('sure', 0.15) ? DOCK2 : A.p('trouble', 0.6, 0.4) > 0.5 ? DOCK2A : DOCK1
  const dockHi = Math.max(pl(A, 'trouble', 1.4), pl(A, 'sure', 0.9))
  for (let i = 0; i < 24; i++) if (Number.isFinite(cntSweep) && cntSweep >= 0 && cntSweep < 1.7) mstate[i] = { ...mstate[i], hi: Math.max(mstate[i].hi || 0, clamp(1 - Math.abs(cntSweep / 1.5 * 24 - i) / 2.5)) }
  // phone top-lane chips
  const laneTxt = P ? (subTag > 0.001 ? subTxt : (n1Tag > 0.001 ? (h1Tag > 0.5 ? '1 = network · 0 = host' : '1 = network') : null)) : null
  const laneO = P ? Math.max(subTag, n1Tag) : 0
  const pCntO = P ? cntO : 0
  const dockO = laneFree(laneO, pCntO, P ? prefTag : 0)
  const aState = {}
  for (let i = 0; i < 32; i++) aState[i] = { ring: i === 0 ? A.p('position', 0.9, 0, lin) : undefined }
  const addr = P ? (s24 > 0.5 ? `192.168.10.11/${prefN}` : '192.168.10.11') : null
  return (
    <g>
      <g opacity={rowsO}>
        {/* the address */}
        {!P && (
          <g>
            <Txt x={40} y={133 + DY} s={20} w={800} anchor="start">address</Txt>
            <BitCells P={P} geo={GA} bits={FD_BITS} state={aState} dec={FD_OCTS} decO={aDecO} />
            <Tag x={40} y={166 + DY} anchor="start" text={`/${prefN}`} o={s24} s={19} warn={prefN === 26} glow={pl(A, 'move', 0.6, 0.3)} />
          </g>
        )}
        {P && (
          <g>
            {glowBox(270 - 120, 72, 240, 32, Math.max(pl(A, 'position', 1.2), 0))}
            {s24 > 0.5
              ? (() => {
                // "192.168.10.11" end-anchored + "/NN" start-anchored at one join point, so the amber outline sits on the prefix
                const cw = 16.8, jx = 270 + 5 * cw
                return (
                  <g>
                    {prefN === 26 && glowBox(jx - 2, 74, 3 * cw + 6, 28, pl(A, 'move', 0.6, 0.3), 6)}
                    <Txt x={jx} y={96} s={28} w={800} mono anchor="end">192.168.10.11</Txt>
                    <Txt x={jx} y={96} s={28} w={800} mono anchor="start">{`/${prefN}`}</Txt>
                    {prefN === 26 && <rect x={jx - 1} y={71} width={3 * cw + 8} height={32} rx="7" fill="none" stroke={WARN} strokeWidth="2.6" />}
                  </g>
                )
              })()
              : <Txt x={270} y={96} s={30} w={800} mono>{retype > 0.001 && b === 3 ? typ(addr, clamp(retype * 1.1)) || ' ' : addr}</Txt>}
          </g>
        )}
        {/* candidate lines */}
        {candO > 0.001 && [8, 16, 24].map(k => {
          if (P) {
            const cw = 18, x0 = 270 - (13 * cw) / 2
            const xs = { 8: x0 + 3.5 * cw, 16: x0 + 7.5 * cw, 24: x0 + 10.5 * cw }
            return <g key={k} opacity={candO}><line x1={xs[k]} y1={68} x2={xs[k]} y2={108} stroke={WARN} strokeWidth="2.4" strokeDasharray="5 5" /><Txt x={xs[k]} y={132} s={19} w={900} o={qmO}>?</Txt></g>
          }
          const [x] = GA.boundary(k)
          return <g key={k} opacity={candO}><line x1={x} y1={104 + DY} x2={x} y2={150 + DY} stroke={WARN} strokeWidth="2.4" strokeDasharray="5 5" /><Txt x={x} y={172 + DY} s={19} w={900} o={qmO}>?</Txt></g>
        })}
        {/* the mask */}
        <Txt x={P ? 270 : 40} y={P ? 182 : 229 + DY} s={20} w={800} anchor={P ? 'middle' : 'start'} o={P ? 1 - netBr : 1}>{typ('mask', maskLbl)}</Txt>
        {mrow > 0.001 && <BitCells P={P} geo={GM} bits={one > 0.001 || zero > 0.001 ? bits : null} cellO={cellO} netTo={netTo} state={mstate} dec={['255', '255', '255', m4]} decO={mdecO} o={mrow}
          brackets={!P ? [{ from: 0, to: 24 + 2 * moveK > 25 ? 26 : 24, text: 'network', o: netBr * (1 - picK) }, { from: moveK > 0.5 ? 26 : 24, to: 32, text: 'host', o: hostBr }] : [{ from: 24, to: 26, text: 'net', o: moveK }, { from: 26, to: 32, text: 'host', o: moveK }]} />}
        {/* the line */}
        {lineIn > 0.001 && !P && (() => {
          const [x] = GM.boundary(lineK)
          return (
            <g opacity={lineIn} data-obj="mask line">
              {linePulse > 0.001 && <line x1={x} y1={98 + DY} x2={x} y2={252 + DY} stroke={WARN} strokeWidth={14} opacity={0.3 * linePulse} strokeLinecap="round" />}
              <line x1={x} y1={100 + DY} x2={x} y2={250 + DY} stroke={WARN} strokeWidth="4.5" strokeLinecap="round" />
              <Tag x={x} y={300 + DY} text="the line" o={linePill} warn s={19} />
            </g>
          )
        })()}
        {lineIn > 0.001 && P && (
          <g opacity={lineIn}>
            <MaskLine P={P} geo={GM} k={lineK} bracketO={0} />
            {linePulse > 0.001 && (() => { const B = GM.boundary(lineK); return B.h ? <line x1={B.h.x0 - 22} y1={B.h.y} x2={B.h.x1 + 22} y2={B.h.y} stroke={WARN} strokeWidth={14} opacity={0.3 * linePulse} /> : <line x1={B[0]} y1={B[1] - 7} x2={B[0]} y2={B[2] + 7} stroke={WARN} strokeWidth={14} opacity={0.3 * linePulse} /> })()}
            <Tag x={410} y={432} text="the line" o={linePill * (1 - moveK)} warn s={19} />
          </g>
        )}
        {/* phone brackets: the curly brace + network pill, the host pill / mini brackets */}
        {P && (
          <g>
            <Curly x={478} y0={GM.cells[0].y} y1={GM.cells[23].y + GM.h} o={netBr} />
            <Tag x={270} y={176} text="network" o={netBr} s={19} />
            <Tag x={270} y={432} text="host" o={hostBr * (1 - moveK)} s={19} />
            {/* /26: the brace keeps rows 1–3, and row 4 gets its own net | host brackets (MaskLine's per-row "net" tags sat too near the right edge) */}
          </g>
        )}
        {/* desktop b1 tags */}
        {!P && <Txt x={180} y={272 + DY} s={20} w={800} o={n1Tag}>1 = network</Txt>}
        {!P && <Txt x={780} y={272 + DY} s={20} w={800} o={h1Tag}>0 = host</Txt>}
        {!P && <Tag x={529} y={290 + DY} text={subTxt} p={A.p('piece', 0.01) > 0 ? 1 : 1} o={subTag} s={20} />}
        {/* old: the three 255s pulse */}
        {[0, 1, 2].map(k => {
          const oc = GM.octets[k]
          const ok = oldPulse(k)
          if (ok <= 0.001) return null
          return P ? <g key={k}>{glowBox(GM.x0 - 62, oc.y + 4, 46, 32, ok)}</g> : <g key={k}>{glowBox(oc.cx - 24, oc.y - 32, 48, 24, ok)}</g>
        })}
        {/* the counter */}
        {!P && <Tag x={529} y={300 + DY} text={cntTxt} o={cntO} s={20} mono minW={80} />}
        {!P && <Txt x={600} y={307 + DY} s={20} w={800} anchor="start" o={prefTag}>prefix length</Txt>}
        {!P && <Txt x={600} y={333 + DY} s={19} w={700} anchor="start" fill={SEC} o={cidrO}>also: CIDR notation</Txt>}
      </g>
      {/* phone top lane */}
      {P && laneTxt && <Tag x={270} y={46} text={laneTxt} p={subTag > 0.001 ? (A.p('piece', 0.01) > 0 ? 1 : 1) : 1} o={laneO} s={19} />}
      {P && <Tag x={270} y={46} text={prefTag > 0.5 ? `${cntTxt} · prefix length${cidrO > 0.5 ? ' · CIDR' : ''}` : cntTxt} o={pCntO} s={19} mono={false} glow={pl(A, 'cidr', 1.0)} />}
      <Tag x={P ? 270 : 920} y={P ? 626 : 470} anchor={P ? 'middle' : 'end'} text="why: binary, in a few minutes" o={fwd} s={19} />
      <Tag x={P ? 270 : 920} y={P ? 626 : 470} anchor={P ? 'middle' : 'end'} text="subnetting = moving the line" o={subTag2} s={19} warn />
      {/* the phone picture */}
      <PhoneCard P={P} o={picK > 0 ? Math.max(picK, 0) : 0} numP={A.p('picture', 0.7, 0.2, lin)}
        areaO={fin(A, 'area', 0.35)} lineO={fin(A, 'ln', 0.35)} localO={fin(A, 'local', 0.45)} longO={fin(A, 'long', 0.45)}
        splitO={fin(A, 'network', 0.4)} netArr={A.p('network', 0.6, 0.2)} hostArr={A.p('host', 0.6)} ldHi={pl(A, 'ld', 1.4)} gw={A.p('gateway', 0.6)}
        breakO={fin(A, 'breaks', 0.4)} d3={A.p('d3', 0.4)} />
      <Dock P={P} text={dockText} o={dockO} hi={dockHi} />
    </g>
  )
}

// ====================================================================================================================
// bit-place (scene place)
// ====================================================================================================================
const PLACES = [128, 64, 32, 16, 8, 4, 2, 1]

function BitPlace({ A, P }) {
  const b = A.b, R = A.reduced
  const G = bitGeo(P, P ? { n: 8, mode: 'big8', y: 260 } : { n: 8, mode: 'big8', y: 270 }) // desktop 40 lower than the plan's 230: fills the frame
  const placeY = G.cells[0].y - G.placeDy // baseline of the place values
  // b0
  const shiver = (() => { const s = A.since('dread'); return Number.isFinite(s) && s >= 0 && s < 0.6 && !R ? Math.sin(s * 50) * 3 * (1 - s / 0.6) : 0 })()
  const octBr = fin(A, 'octet', 0.4) * fout(A, 'method', 0.4)
  const lightK = A.p('eight', 1.0, 0, lin)
  const lightPulse = A.since('eight') >= 0 && A.since('eight') < 1.4 ? lightK : 0
  const slots = fin(A, 'method', 0.5)
  // b1
  const exO = fin(A, 'decimal', 0.4) * fout(A, 'bin', 0.4)
  const x10 = A.p('ten', 0.6)
  const hundreds = A.p('hundreds', 0.6, 0, lin)
  const x2 = fin(A, 'two', 0.5) * fout(A, 'pv', 0.4)
  const valKeys = ['v128', 'sixtyfour', 'thirtytwo', 'sixteen', 'v8', 'four', 'v2', 'start']
  const placeO = PLACES.map((_, i) => A.p(valKeys[i], 0.3))
  // b2
  const pvPulse = i => pl(A, 'pv', 0.7, i * 0.12)
  const dnRing = A.p('dn', 0.8, 0, lin)
  const starO = fin(A, 'every', 0.4)
  const penK = A.p('write', 1.4, 0, lin)
  const penO = A.since('write') >= 0 && A.since('write') < 1.8 ? 1 : 0
  const paperIn = A.p('scratch', 0.6)
  const paperO = paperIn * (P ? fout(A, 'adding', 0.4) : 1)
  const tilt = A.p('question', 0.5)
  const starAt = P ? [270, 184] : [mix(480, 300, paperIn), 140]
  // b3
  const plusO = fin(A, 'adds', 0.3) * fout(A, 'take', 0.3) // only with the "+128" / "+0" chips; the sum line brings its own "+"
  const add128 = fin(A, 'adds', 0.35) * fout(A, 'take', 0.3)
  const add0 = fin(A, 'nothing', 0.35) * (1 - A.p('nothing', 0.6, 0.9)) * fout(A, 'take', 0.3)
  const takeP = A.p('take', 0.9, 0, lin)
  // b4 / b5
  const clearK = A.p('another', 0.3)
  const allK = A.p('all', 0.8, 0, lin)
  let bits = null, typeP = 1
  const cellO = Array(8).fill(1)
  const state = {}
  if (b < 3 || (b === 3 && A.since('adds') < 0)) bits = null
  else if (b === 3 || (b === 4 && clearK < 0.5)) {
    if (takeP > 0.001) { bits = '11000000'; typeP = takeP } else {
      bits = '1      0'
      cellO[0] = A.p('adds', 0.3); cellO[7] = A.p('nothing', 0.3)
    }
  } else if (b === 4) {
    bits = '00100101'
    const on = [A.p('c32', 0.3), A.p('c4', 0.3), A.p('b1', 0.3)]
    for (let i = 0; i < 8; i++) {
      const k = i === 2 ? on[0] : i === 5 ? on[1] : i === 7 ? on[2] : A.p('b1', 0.3)
      cellO[i] = k
    }
  } else {
    bits = allK > 0.001 ? '11111111' : '00100101'
    if (allK > 0.001) for (let i = 0; i < 8; i++) state[i] = { flip: '00100101'[i] === '0' ? clamp(allK * 8 - i) : 1 }
  }
  if (b === 3) {
    state[0] = { ...(state[0] || {}), hi: Math.max(pl(A, 'ones', 1.0), A.p('twentyeight', 0.4) * fout(A, 'plus', 0.6, 1.2)) }
    state[1] = { hi: Math.max(pl(A, 'ones', 1.0), A.p('s64', 0.4) * fout(A, 'plus', 0.6, 1.2)) }
    for (let i = 2; i < 8; i++) state[i] = { hi: pl(A, 'zeros', 1.0, (i - 2) * 0.06) }
  }
  const placeHi = []
  if (b === 3 && A.on('twentyeight') && !A.on('plus', 1.2)) placeHi.push(0)
  if (b === 3 && A.on('s64') && !A.on('plus', 1.2)) placeHi.push(1)
  if (b === 4) { if (A.on('c32')) placeHi.push(2); if (A.on('c4')) placeHi.push(5); if (A.on('b1')) placeHi.push(7) }
  if (b === 0 && lightPulse > 0) for (let i = 0; i < 8; i++) state[i] = { hi: clamp(1 - Math.abs(lightK * 9 - 0.5 - i) / 1.4) }
  for (let i = 0; i < 8; i++) if (b === 2 && pvPulse(i) > 0.001) placeHi.push(i)
  // sums
  let sum = null, sumO = 0
  if (b === 3) { sum = A.on('ninetytwo') ? '128 + 64 = 192' : '128 + 64'; sumO = A.on('ninetytwo') ? clamp(8 / 14 + A.p('ninetytwo', 0.4, 0, lin) * 6 / 14) : A.p('plus', 0.6, 0, lin) * 8 / 14 }
  if (b === 4) {
    const parts = ['32', ' + 4', ' + 1', ' = 37']
    const ks = [A.p('c32', 0.3), A.p('c4', 0.3), A.p('b1', 0.3), A.p('thirtyseven', 0.4)]
    let s = ''
    ks.forEach((k, i) => { if (k > 0.001) s += typ(parts[i], k) })
    sum = s || null; sumO = 1
  }
  if (b === 5) {
    const full = '128 + 64 + 32 + 16 + 8 + 4 + 2 + 1'
    const eq = ' = 255'
    sum = A.on('fiftyfive') ? full + eq : full
    sumO = A.on('fiftyfive') ? clamp(full.length / (full.length + eq.length) + A.p('fiftyfive', 0.4, 0, lin) * eq.length / (full.length + eq.length)) : A.p('sum', 1.4, 0, lin) * (A.on('fiftyfive') ? 1 : 1)
  }
  const chipO = fin(A, 'st4', 0.4) * fout(A, 'another', 0.6, 1.5)
  const maxTag = fin(A, 'biggest', 0.4)
  const ghost = fin(A, 'hundred', 0.4)
  const decEx = P ? { x: [190, 270, 350], y: 140, ly: 176 } : { x: [380, 480, 580], y: 150, ly: 188 }
  const sumBase = G.y1 + (P ? 40 : 46)
  const sumLines = P && b === 5 ? 2 : 1
  return (
    <g>
      {/* the decimal example */}
      {exO > 0.001 && (
        <g opacity={exO} data-obj="decimal example">
          {['3', '6', '5'].map((d, i) => <Txt key={d} x={decEx.x[i]} y={decEx.y} s={P ? 36 : 40} w={800} mono>{d}</Txt>)}
          {['hundreds', 'tens', 'ones'].map((w, i) => <Txt key={w} x={decEx.x[i]} y={decEx.ly} s={19} w={700} fill={SEC}>{typ(w, clamp(hundreds * 3 - i))}</Txt>)}
          {[0, 1].map(i => x10 > 0.001 && (
            <g key={i} opacity={x10}>
              <path d={`M ${decEx.x[i + 1] - 8} ${decEx.y - 36} Q ${(decEx.x[i] + decEx.x[i + 1]) / 2} ${decEx.y - 58} ${decEx.x[i] + 8} ${decEx.y - 36}`} fill="none" stroke={WARN} strokeWidth="2.4" />
              <Txt x={(decEx.x[i] + decEx.x[i + 1]) / 2} y={decEx.y - 56} s={19} w={800}>×10</Txt>
            </g>
          ))}
        </g>
      )}
      {/* the octet */}
      <g transform={shiver ? `translate(${shiver} 0)` : undefined}>
        <BitCells P={P} geo={G} bits={bits} typeP={typeP} cellO={cellO} state={state} place={placeO[0] >= 0.999 ? 1 : 0} placeHi={placeHi} sum={sumLines === 1 ? sum : null} sumO={sumO}
          brackets={[{ from: 0, to: 8, text: '1 octet', side: 'top', o: octBr }]} />
      </g>
      {/* the place-value slots: dashed until each value types (BitCells draws the values; these cover the empty state) */}
      {slots > 0.001 && G.cells.map((c, i) => (
        <g key={`sl${i}`} opacity={slots * (1 - placeO[i])}>
          <rect x={c.x + c.w / 2 - 26} y={placeY - G.placeS - 4} width={52} height={G.placeS + 12} rx="6" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 4" />
        </g>
      ))}
      {/* the place values type one by one on their words (BitCells draws them all once every one is in) */}
      {placeO[0] < 0.999 && G.cells.map((c, i) => placeO[i] > 0.001 && <Txt key={`pv${i}`} x={c.x + c.w / 2} y={placeY} s={G.placeS} w={700} fill={SEC} o={placeO[i]}>{PLACES[i]}</Txt>)}
      {/* ×2 arrows between the slots (right to left) */}
      {x2 > 0.001 && G.cells.slice(0, 7).map((c, i) => {
        const d = G.cells[i + 1]
        const k = clamp(x2 * 8 - (6 - i))
        const ay = placeY - G.placeS - 10
        return (
          <g key={`x2${i}`} opacity={k}>
            <path d={`M ${d.x + d.w / 2 - 8} ${ay} Q ${(c.x + c.w + d.x) / 2} ${ay - 16} ${c.x + c.w / 2 + 8} ${ay}`} fill="none" stroke={WARN} strokeWidth="2.2" />
            <Txt x={(c.x + c.w + d.x) / 2} y={ay - 18} s={19} w={800}>×2</Txt>
          </g>
        )
      })}
      {/* the "1" at the right end rings */}
      {dnRing > 0.001 && dnRing < 0.999 && <circle cx={G.cells[7].x + G.cells[7].w / 2} cy={placeY - G.placeS * 0.35} r={mix(16, 30, dnRing)} fill="none" stroke={PRI} strokeWidth="2.4" opacity={1 - dnRing} />}
      {/* the pencil tracing along the place values */}
      {penO > 0.001 && <StoryGlyph kind="pencil" x={mix(G.cells[0].x + 10, G.cells[7].x + G.cells[7].w, penK) + 10} y={placeY - G.placeS - 16} s={1.3} o={penO} />}
      {/* memorize tag + paper */}
      <Tag x={starAt[0]} y={starAt[1]} text="★ memorize these eight" o={starO} s={19} />
      <Paper x0={P ? 60 : 600} y0={P ? 90 : 100} w={P ? 420 : 320} h={60} text="128 64 32 16 8 4 2 1" p={A.p('scratch', 1.2, 0.3, lin)} o={paperO} rot={(P ? 0 : -1) - 2 * tilt} />
      {/* b3: + and the +128 / +0 */}
      <Txt x={(G.x0 + G.x1) / 2} y={sumBase} s={P ? 24 : 26} w={800} o={plusO}>+</Txt>
      <Txt x={G.cells[0].x + G.cells[0].w / 2} y={P ? 336 : 362} s={20} w={800} mono o={add128}>+128</Txt>
      <Txt x={G.cells[7].x + G.cells[7].w / 2} y={P ? 336 : 362} s={20} w={800} mono o={add0} fill={SEC}>+0</Txt>
      {/* phone b5: the sum on two lines */}
      {P && b === 5 && sum && (() => {
        const l1 = '128 + 64 + 32 + 16', l2 = A.on('fiftyfive') ? '+ 8 + 4 + 2 + 1 = 255' : '+ 8 + 4 + 2 + 1'
        const k = A.p('sum', 1.4, 0, lin)
        return (
          <g>
            <Txt x={270} y={sumBase} s={24} w={800} mono>{typ(l1, clamp(k * 2))}</Txt>
            <Txt x={270} y={sumBase + 30} s={24} w={800} mono>{A.on('fiftyfive') ? typ(l2, clamp(15 / 21 + A.p('fiftyfive', 0.4, 0, lin) * 6 / 21)) : typ(l2, clamp(k * 2 - 1))}</Txt>
          </g>
        )
      })()}
      <Tag x={P ? 270 : 920} y={P ? 110 : 196} anchor={P ? 'middle' : 'end'} text="192.168.10.x" o={chipO} glow={pl(A, 'st4', 1.4)} s={19} mono />
      <Txt x={P ? 270 : 480} y={P ? 416 : 430} s={20} w={800} o={maxTag}>an octet’s maximum</Txt>
      <Dock P={P} text={DOCK2} o={1} />
      {ghost > 0.001 && (
        <g opacity={ghost} data-obj="ghost 300">
          <rect x={(P ? 270 : 850) - 46} y={(P ? 470 : 302) - 26} width={92} height={52} rx="8" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />
          <Txt x={P ? 270 : 850} y={(P ? 470 : 302) + 11} s={30} w={800} mono fill={SEC}>300</Txt>
          <Mark kind="no" x={(P ? 270 : 850) + 46} y={(P ? 470 : 302) - 26} s={0.8} />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// to-binary (scene to-binary)
// ====================================================================================================================
function ToBinary({ A, P }) {
  const b = A.b, R = A.reduced
  const G = bitGeo(P, P ? { n: 8, mode: 'big8', y: 260 } : { n: 8, mode: 'big8', y: 270 }) // desktop 40 lower than the plan (as place)
  // the cursor: where it sits per beat (a cell index), moving 0.35 s after each cue
  const step = (pairs, base) => pairs.reduce((v, [key, to]) => mix(v, to, A.p(key, 0.35)), base)
  let cur = null, curO = 0
  if (b === 0) { cur = mix(0, 1, pl(A, 'move', 1.2)); curO = fin(A, 'left', 0.3) }
  if (b === 1) { cur = 0; curO = 1 }
  if (b === 2) { cur = step([['sixtyfour', 1], ['thirtytwo', 2], ['sixteen', 3], ['e8', 4], ['zeros', 6]], 0); curO = fout(A, 'zeros', 0.5, 0.6) }
  if (b === 5) { cur = step([['f64', 1], ['z16', 3], ['exactly', 4], ['z5', 6]], 0); curO = fin(A, 'f128', 0.3) * fout(A, 'res', 0.4) }
  // bits per beat
  let bits = null
  const cellO = Array(8).fill(0)
  const state = {}
  if (b === 1 || b === 2 || b === 3) {
    bits = '10101000'
    const show = b === 1 ? [A.p('yes', 0.3)] : b === 2 ? [1, A.p('no', 0.3), A.p('y32', 0.3), A.p('sixteen', 0.3, 0.3), A.p('e8', 0.3, 0.3), A.p('zeros', 0.3), A.p('zeros', 0.3, 0.12), A.p('zeros', 0.3, 0.24)] : Array(8).fill(1)
    show.forEach((k, i) => { cellO[i] = k })
  }
  if (b === 5) {
    bits = '11001000'
    const show = [A.p('f128', 0.3, 0.2), A.p('f64', 0.3, 0.2), A.p('z16', 0.3), A.p('z16', 0.3, 0.15), A.p('exactly', 0.3), A.p('z5', 0.3), A.p('z5', 0.3, 0.12), A.p('z5', 0.3, 0.24)]
    show.forEach((k, i) => { cellO[i] = k })
  }
  if (b === 3) {
    const g = pl(A, 'done', 1.6)
    for (let i = 0; i < 8; i++) state[i] = { hi: g * 0.8 }
    ;[1, 3, 5, 6, 7].forEach((i, j) => { state[i] = { hi: Math.max(state[i].hi, pl(A, 'zs3', 0.9, j * 0.1)) } })
  }
  if (b === 4) for (let i = 0; i < 8; i++) state[i] = { hi: pl(A, 'binary', 1.2, i * 0.06) }
  if (b === 5) {
    const g = pl(A, 'res', 1.8)
    for (let i = 0; i < 8; i++) state[i] = { hi: g * 0.7 }
    ;[0, 1, 4].forEach((i, j) => { state[i] = { hi: Math.max(state[i].hi, pl(A, 'o5', 0.9, j * 0.2)) } })
  }
  // the counter
  let left = '–'
  if (b === 1) left = A.p('forty', 0.3) > 0.5 ? '40' : A.on('sixtyeight') ? '168' : '–'
  if (b === 2) left = A.p('nothing', 0.3) > 0.5 ? '0' : A.p('l8', 0.3) > 0.5 ? '8' : '40'
  if (b === 3) left = '0'
  if (b === 4) left = A.on('turn', 0.3) ? '200' : '0'
  if (b === 5) left = A.p('exactly', 0.3, 0.3) > 0.5 ? '0' : A.p('l8b', 0.3) > 0.5 ? '8' : A.p('seventytwo', 0.3) > 0.5 ? '72' : '200'
  const leftChange = Math.max(pl(A, 'sixtyeight', 0.6), pl(A, 'forty', 0.6), pl(A, 'l8', 0.6), pl(A, 'nothing', 0.6), pl(A, 'turn', 0.6, 0.3), pl(A, 'seventytwo', 0.6), pl(A, 'l8b', 0.6), pl(A, 'exactly', 0.6, 0.3))
  const ctrGlow = Math.max(pl(A, 'subtraction', 1.4), leftChange * 0.7)
  // the step log
  const logRows = b <= 3
    ? [['168 − 128 = 40', 'forty'], ['40 − 32 = 8', 'l8'], ['8 − 8 = 0', 'nothing']]
    : [['200 − 128 = 72', 'seventytwo'], ['72 − 64 = 8', 'l8b'], ['8 − 8 = 0', 'exactly']]
  const logO = b <= 2 ? 1 : b === 3 ? fout(A, 'check', 0.4) : b === 5 ? 1 : 0
  const logY = P ? [432, 460, 488] : [380, 406, 432]
  // hints / pills
  const fitsO = (b === 0 ? fin(A, 'fit', 0.35) : b === 1 || b === 2 ? 1 : 0) * (b === 2 ? fout(A, 'zeros', 0.3, 0.6) : 1)
  // the question changes only when the cursor moves to the next slot (each slot keeps its own question until its digit lands);
  // once nothing is left there is no question: the rest are zeros
  const fitsTxt = b === 0 ? 'fits?' : b === 1 ? (A.on('fit1') ? '128 fits in 168?' : 'fits?') : (() => {
    const steps = [['nothing', 'left: 0 → the rest are 0'], ['e8', '8 fits in 8?'], ['sixteen', '16 fits in 8?'], ['thirtytwo', '32 fits in 40?'], ['sixtyfour', '64 fits in 40?']]
    for (const [k, txt] of steps) if (A.on(k)) return txt
    return '128 fits in 168?'
  })()
  const curCell = G.cells[Math.min(7, Math.max(0, Math.round(cur ?? 0)))]
  const fitsW = tw(fitsTxt, 19, 0.58) + 28
  const fitsX = clamp(curCell ? curCell.x + curCell.w / 2 : G.cells[0].x, 26 + fitsW / 2, (P ? 514 : 934) - fitsW / 2)
  const hint1 = b === 0 ? fin(A, 'one', 0.35) : b <= 2 ? 1 : 0
  const hint2 = b === 0 ? fin(A, 'zero', 0.35) : b <= 2 ? 1 : 0
  const hintO = b <= 2 ? 1 : b === 3 ? fout(A, '#3', 0.4) : 0
  const pHintO = P ? (b === 0 ? hint1 : b === 1 ? fout(A, 'sixtyeight', 0.4) : 0) : 0
  const chipO = (b === 1 ? fin(A, 'sixtyeight', 0.4) : b === 2 || b === 3 ? 1 : 0) * (b === 3 ? fout(A, 'check', 0.4) : 1)
  // b3 check
  const plusO = b === 3 ? fin(A, 'check', 0.35) : 0
  const sum3 = b === 3 ? (A.on('ok') ? '128 + 32 + 8 = 168' : typ('128 + 32 + 8', A.p('adding', 1.2, 0, lin))) : ''
  const ok3 = b === 3 ? fin(A, 'ok', 0.35) : 0
  // b4: your turn
  const turnO = b === 4 ? fin(A, 'turn', 0.4) : b === 5 ? fout(A, 'res', 0.4) : 0
  const thinkP = b === 4 ? A.p('moment', 2.0, 0, lin) : 0
  // b5
  const resO = b === 5 ? fin(A, 'res', 0.4) : 0
  const logPulse = i => (b === 5 ? pl(A, 'subtracted', 0.8, i * 0.4) : 0)
  const okO = b === 5 ? fin(A, 'method', 0.35) : 0
  const ctr = P ? { x: 270, y: 374, w: 170 } : { x: 855, y: 302, w: 130 }
  const ctrTxt = `left: ${left}`
  const resAt = P ? [270, 186] : [480, 176]
  const dockO = laneFree(pHintO)
  return (
    <g>
      <BitCells P={P} geo={G} bits={bits} cellO={cellO} state={state} place={1} placeHi={cur != null && curO > 0.5 ? [Math.round(cur)] : []} cursor={cur} cursorO={curO} />
      {/* + under each 1 (b3) */}
      {plusO > 0.001 && [0, 2, 4].map(i => <Txt key={i} x={G.cells[i].x + G.cells[i].w / 2} y={G.y1 + (P ? 26 : 28)} s={22} w={900} o={plusO}>+</Txt>)}
      {/* fits? */}
      <Tag x={fitsX} y={P ? 204 : 210} text={fitsTxt} o={fitsO} s={19} warn />
      {/* the counter */}
      <g data-obj="counter">
        {glowBox(ctr.x - ctr.w / 2, ctr.y - 24, ctr.w, 48, ctrGlow)}
        <rect x={ctr.x - ctr.w / 2} y={ctr.y - 24} width={ctr.w} height={48} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
        <Txt x={ctr.x} y={ctr.y + 8} s={22} w={800} mono>{ctrTxt}</Txt>
        {thinkP > 0.001 && thinkP < 0.999 && (() => {
          const r = ctr.w / 2 + 14
          const a = -Math.PI / 2 + thinkP * Math.PI * 2
          return <path d={`M ${ctr.x} ${ctr.y - r} A ${r} ${r} 0 ${thinkP > 0.5 ? 1 : 0} 1 ${(ctr.x + r * Math.cos(a)).toFixed(1)} ${(ctr.y + r * Math.sin(a)).toFixed(1)}`} fill="none" stroke={WARN} strokeWidth="3" strokeLinecap="round" opacity={0.8} />
        })()}
      </g>
      {/* the step log */}
      {logO > 0.001 && logRows.map(([txt, key], i) => {
        const k = A.p(key, 0.5, b === 5 && key === 'exactly' ? 0.3 : 0, lin)
        if (k <= 0.001) return null
        const pk = logPulse(i)
        return <g key={txt} opacity={logO}>{glowBox((P ? 270 : 480) - 90, logY[i] - 19, 180, 26, pk, 6)}<Txt x={P ? 270 : 480} y={logY[i]} s={20} w={700} mono>{typ(txt, k)}</Txt></g>
      })}
      {/* b3: the check sum in the log's place */}
      {b === 3 && sum3 && <Txt x={P ? 270 : 480} y={logY[1]} s={P ? 24 : 26} w={800} mono>{sum3}</Txt>}
      {b === 3 && <OkMark x={(P ? 270 : 480) + tw('128 + 32 + 8 = 168', P ? 24 : 26) / 2 + 26} y={logY[1] - 8} o={ok3} s={0.85} />}
      {/* hints */}
      {!P && <g opacity={hintO}><Tag x={920} y={362} anchor="end" text="yes → 1, subtract" o={hint1} s={19} /><Tag x={920} y={398} anchor="end" text="no → 0" o={hint2} s={19} /></g>}
      {P && <Tag x={270} y={46} text={hint2 > 0.5 ? 'yes → 1, subtract · no → 0' : 'yes → 1, subtract'} o={pHintO} s={19} />}
      {/* the address chip with 168 underlined */}
      {chipO > 0.001 && (() => {
        const x = P ? 270 : 480, y = P ? 110 : 136
        const txt = '192.168.10.11', s = 22, cw = s * 0.6
        const x0 = x - (txt.length * cw) / 2
        return (
          <g opacity={chipO} data-obj="address chip">
            <rect x={x0 - 14} y={y - 22} width={txt.length * cw + 28} height={36} rx="18" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            <Txt x={x0} y={y + 4} s={s} w={800} mono anchor="start">{txt}</Txt>
            <line x1={x0 + 4 * cw} y1={y + 10} x2={x0 + 7 * cw} y2={y + 10} stroke={WARN} strokeWidth="3" strokeLinecap="round" />
          </g>
        )
      })()}
      {/* your turn */}
      {turnO > 0.001 && (
        <g opacity={turnO}>
          <StoryGlyph kind="pencil" x={P ? 196 : 390} y={P ? 176 : 166} s={1.3} />
          <Tag x={P ? 270 : 480} y={P ? 180 : 170} text="your turn" s={20} />
        </g>
      )}
      {/* b5 result */}
      {resO > 0.001 && (
        <g>
          <Tag x={resAt[0]} y={resAt[1]} text="11001000 = 200" o={resO} s={22} mono />
          <OkMark x={resAt[0] + 124} y={resAt[1]} o={okO} s={0.9} />
          <Burst x={resAt[0] + 124} y={resAt[1]} s={A.since('method')} r={20} reduced={R} />
        </g>
      )}
      <Dock P={P} text={DOCK2} o={dockO} />
    </g>
  )
}

// PowRow (np-1-7.js) drawn locally so its exponent labels read on phones: text colour (not secondary) at 20 units
// (the shared one draws them 19 / secondary). Same geometry as the shared powRowGeo; no arrows or strip (not used here).
function PowRowL({ P, n0 = 0, n1 = 11, fill = 1, hi = [], at }) {
  const G = powRowGeo(P, { n0, n1, at })
  const cnt = G.boxes.length
  return (
    <g data-obj="power row">
      {G.boxes.map((b, i) => {
        const k = clamp(fill * cnt - i)
        return (
          <g key={b.n}>
            {glowBox(b.x, b.y, b.w, b.h, hi.includes(i) ? 1 : 0, 8)}
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" strokeDasharray={k > 0.001 ? undefined : '5 4'} />
            <g opacity={k}>
              <Txt x={b.x + b.w / 2} y={b.y + 22} s={20} w={800}>{pow(2, b.n)}</Txt>
              <Txt x={b.x + b.w / 2} y={b.y + b.h - 8} s={20} w={800} mono>{num(2 ** b.n)}</Txt>
            </g>
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// mask-nine (scene nine)
// ====================================================================================================================
// The nine-row ladder (col layout of the shared MaskLadder, drawn here so rows can start empty and fill on their words).
const NINE = {
  d: { y0: 116, pitch: 42, countX: 120, cellX: 170, cell: 40, cellH: 30, gap: 3, valX: 600, headY: 84 },
  p: { y0: 128, pitch: 46, countX: 48, cellX: 80, cell: 36, cellH: 34, gap: 4, valX: 500, headY: 94 },
}
function Ladder9({ P, rows, o = 1, frameGlow = 0, valHi = 0, headO = 1, sweep = -1 }) {
  if (o <= 0.001) return null
  const L = P ? NINE.p : NINE.d
  const G0 = bitGeo(P, { n: 8, mode: 'row8', x: L.cellX, y: L.y0 - L.cellH / 2, cell: L.cell, cellH: L.cellH, gap: L.gap })
  const fx0 = (P ? 26 : 92), fx1 = L.valX + 14
  const fy0 = L.y0 - L.pitch / 2 - 4, fy1 = L.y0 + 8 * L.pitch + L.pitch / 2 + 4
  return (
    <g opacity={o} data-obj="mask ladder">
      {frameGlow > 0.001 && <rect x={fx0 - 3} y={fy0 - 3} width={fx1 - fx0 + 6} height={fy1 - fy0 + 6} rx="14" fill="none" stroke={WARN} strokeWidth="8" opacity={0.45 * frameGlow} />}
      <rect x={fx0} y={fy0} width={fx1 - fx0} height={fy1 - fy0} rx="12" fill="none" stroke={tint('var(--text-secondary)', 50)} strokeWidth="1.6" />
      <g opacity={headO}>
        <Txt x={P ? 28 : L.countX} y={L.headY} s={19} w={800} fill={SEC} anchor={P ? 'start' : 'middle'}>ones</Txt>
        <Txt x={(G0.x0 + G0.x1) / 2} y={L.headY} s={19} w={800} fill={SEC}>bits</Txt>
        {glowBox(L.valX - 60, L.headY - 20, 62, 26, valHi, 6)}
        <Txt x={L.valX} y={L.headY} s={19} w={800} fill={SEC} anchor="end">value</Txt>
      </g>
      {rows.map((r, i) => {
        const cy = L.y0 + i * L.pitch
        const G = bitGeo(P, { n: 8, mode: 'row8', x: L.cellX, y: cy - L.cellH / 2, cell: L.cell, cellH: L.cellH, gap: L.gap })
        const bits = r.bits
        const sw = clamp(1 - Math.abs(sweep * 9 - i - 0.5) / 0.9)
        return (
          <g key={i} data-obj="ladder row">
            {glowBox(G.x0, G.y0, G.x1 - G.x0, G.h, r.glow || 0, 6)}
            <Txt x={L.countX} y={cy + 7} s={P ? 19 : 20} w={700} o={r.countO ?? 0}>{i}</Txt>
            <BitCells P={P} geo={G} bits={bits} typeP={r.typeP ?? 1} netTo={r.netTo ?? 0} state={r.state || {}} />
            {glowBox(L.valX - 56, cy - 17, 58, 32, Math.max(sweep >= 0 ? sw : 0, r.valHi || 0), 6)}
            <Txt x={L.valX} y={cy + 8} s={P ? 22 : 24} w={800} mono anchor="end" o={r.valO ?? 0}>{MASK_NINE[i]}</Txt>
            {!P && i > 0 && (r.incO ?? 0) > 0.001 && <Txt x={640} y={cy - L.pitch / 2 + 7} s={19} w={700} anchor="start" fill={SEC} o={r.incO}>{`+${MASK_NINE[i] - MASK_NINE[i - 1]}`}</Txt>}
          </g>
        )
      })}
    </g>
  )
}

function MaskNine({ A, P }) {
  const b = A.b
  const fillKeys = ['no', 'twentyeight', 'ninetytwo', 'twentyfour', 'forty', 'fortyeight', 'fiftytwo', 'fiftyfour', 'fiftyfive']
  const ladderO = fout(A, 'powers', 0.5)
  const runS = A.since('run')
  const runK = Number.isFinite(runS) && runS >= 0 && runS < 2.2 ? (runS < 1.0 ? clamp(runS / 0.8) : runS < 1.7 ? 1 : clamp(1 - (runS - 1.7) / 0.5)) : 0
  const leftS = A.since('left')
  const rows = MASK_NINE.map((v, i) => {
    const k = A.p(fillKeys[i], 0.35)
    const r = { bits: null, countO: A.p('nine', 0.25, i * 0.22), valO: k, netTo: 0, typeP: 1, state: {} }
    if (k > 0.001) { r.bits = '1'.repeat(i) + '0'.repeat(8 - i); r.netTo = i * k; r.typeP = k }
    if (i === 4 && runK > 0.001 && k < 0.001) { r.bits = '11110000'; r.netTo = 4 * runK; r.typeP = runK }
    if (i === 1) {
      r.glow = Math.max(pl(A, 'fill', 1.2), 0)
      if (k < 0.001 && Number.isFinite(leftS) && leftS >= 0 && leftS < 1.6) for (let j = 0; j < 8; j++) r.state[j] = { hi: clamp(1 - Math.abs(leftS / 1.2 * 9 - 0.5 - j) / 1.4) }
    }
    r.valHi = pl(A, fillKeys[i], 0.8)
    r.incO = A.p('rebuild', 0.3, i * 0.22) * (1 - 0)
    if (P) r.valHi = Math.max(r.valHi, pl(A, 'rebuild', 0.6, i * 0.22))
    return r
  })
  const colSweep = b === 2 ? A.p('column', 3.0, 0, lin) : -1
  const exTag = fin(A, 'exam', 0.4) * fout(A, 'column', 0.4)
  const mixO = fin(A, 'mixed', 0.4) * fout(A, 'fill', 0.4)
  const memO = fin(A, 'column', 0.4) * fout(A, 'powers', 0.4)
  const paperO = fin(A, 'forget', 0.5) * fout(A, 'powers', 0.4)
  const watchO = fin(A, 'thirty', 0.4) * fout(A, 'powers', 0.4)
  // b3: powers of two
  const powIn = A.p('powers', 0.9, 0.3, lin)
  const placeHi = A.on('place') && !A.on('sixth') ? [0, 1, 2, 3, 4, 5, 6, 7] : []
  const hi = [...placeHi]
  if (A.on('sixth')) hi.push(6)
  if (A.on('seventh', 0.2)) hi.push(7)
  if (A.on('eighth', 0.2)) hi.push(8)
  const counts = pl(A, 'counts', 1.4)
  const brO = fin(A, 'place', 0.4) * fout(A, 'sixth', 0.4)
  const mult = A.p('multiplied', 1.0, 0, lin)
  const eq64 = fin(A, 'sixtyfour', 0.3)
  const chev7 = A.p('seventh', 0.6), chev8 = A.p('eighth', 0.6)
  const powAt = P ? undefined : { y: 230 } // desktop 30 lower than the plan's 200 (centres the row)
  const PG = powRowGeo(P, { n0: 0, n1: 11, at: powAt })
  const bx = i => PG.boxes[i]
  const chevron = (i, k) => {
    if (k <= 0.001) return null
    const a = bx(i), c = bx(i + 1)
    if (a.y !== c.y) {
      // phone: row break between 2⁵ and 2⁶ does not happen for 6 → 7 / 7 → 8 (boxes 6–11 are row 2)
      return null
    }
    const mx = (a.x + a.w + c.x) / 2
    // phone: row 1 sits right above row 2, so the chevrons go under the boxes
    if (P) { const yb = a.y + a.h; return <g key={`cv${i}`} opacity={k}><path d={`M ${a.x + a.w / 2 + 6} ${yb + 4} Q ${mx} ${yb + 24} ${c.x + c.w / 2 - 6} ${yb + 4}`} fill="none" stroke={WARN} strokeWidth="2.4" /><Txt x={mx} y={yb + 40} s={19} w={800}>×2</Txt></g> }
    return <g key={`cv${i}`} opacity={k}><path d={`M ${a.x + a.w / 2 + 6} ${a.y - 4} Q ${mx} ${a.y - 24} ${c.x + c.w / 2 - 6} ${c.y - 4}`} fill="none" stroke={WARN} strokeWidth="2.4" /><Txt x={mx} y={a.y - 26} s={19} w={800}>×2</Txt></g>
  }
  const multY = P ? 384 : 340
  const multX = P ? 270 : bx(6).x + bx(6).w / 2
  const multTxt = '2 × 2 × 2 × 2 × 2 × 2'
  const multFull = eq64 > 0.5 ? `${multTxt} = 64` : multTxt
  // phone lane
  const pLane = P ? Math.max(exTag, memO, brO) : 0
  const laneTxt = brO > 0.001 ? 'the place values: 2⁰ … 2⁷' : memO > 0.001 ? '★ memorize this column' : 'saves binary on the exam'
  const dockO = laneFree(pLane)
  return (
    <g>
      <Ladder9 P={P} rows={rows} o={ladderO} frameGlow={pl(A, 'shortcut', 1.4)} valHi={pl(A, 'total', 1.2)} sweep={colSweep} />
      {/* exam tag (desktop) */}
      {!P && <Tag x={920} y={96} anchor="end" text="saves binary on the exam" o={exTag} s={19} />}
      {/* the mixed ghost */}
      {mixO > 0.001 && (() => {
        const G = bitGeo(P, P ? { n: 8, mode: 'row8', x: 110, y: 542, cell: 36, cellH: 34, gap: 4 } : { n: 8, mode: 'row8', x: 624, y: 186, cell: 30, cellH: 30, gap: 3 })
        return (
          <g opacity={mixO} data-obj="mixed ghost">
            <BitCells P={P} geo={G} bits="10100000" netTo={0} state={{ 0: { dim: 0 } }} />
            <Mark kind="no" x={G.x1 + 22} y={G.y0 + G.h / 2} s={0.85} />
            <Txt x={(G.x0 + G.x1) / 2} y={G.y1 + 26} s={19} w={700} fill={SEC}>mixed: never a mask</Txt>
          </g>
        )
      })()}
      {!P && <Tag x={540} y={46} anchor="end" text="★ memorize this column" o={memO} s={19} />}
      <Paper x0={P ? 60 : 730} y0={P ? 560 : 190} w={P ? 280 : 180} h={P ? 56 : 60} text={P ? '128 64 32 …' : '128 64 32 …'} o={paperO} p={A.p('forget', 0.9, 0.3, lin)} rot={-2} />
      {watchO > 0.001 && (
        <g opacity={watchO}>
          <StoryGlyph kind="stopwatch" x={P ? 392 : 760} y={P ? 588 : 300} s={1.5} />
          <Txt x={P ? 420 : 788} y={P ? 596 : 308} s={20} w={800} anchor="start">≈ 30 s</Txt>
        </g>
      )}
      {/* powers of two */}
      {powIn > 0.001 && (
        <g>
          <PowRowL P={P} n0={0} n1={11} fill={powIn} hi={hi} at={powAt} />
          {/* «place»: the row reads the other way round from the place values everywhere else */}
          <Txt x={P ? 270 : (bx(0).x + bx(7).x + bx(7).w) / 2} y={P ? 346 : bx(0).y + bx(0).h + 34} s={19} w={700} o={brO}>same values as 128 … 1, read right to left</Txt>
          {counts > 0.001 && PG.boxes.map((bb, i) => <rect key={`cp${i}`} x={bb.x - 3} y={bb.y - 3} width={bb.w + 6} height={bb.h + 6} rx="10" fill="none" stroke={PRI} strokeWidth="2.4" opacity={pulse(A.since('counts') - i * 0.06, 0.8)} />)}
          {!P && brO > 0.001 && (() => {
            const a = bx(0), c = bx(7)
            const y = a.y - 16
            return <g opacity={brO}><path d={`M ${a.x + 2} ${y + 6} L ${a.x + 2} ${y} L ${c.x + c.w - 2} ${y} L ${c.x + c.w - 2} ${y + 6}`} fill="none" stroke={PRI} strokeWidth="2.2" /><Txt x={(a.x + c.x + c.w) / 2} y={y - 8} s={19} w={800}>the place values</Txt></g>
          })()}
          {P && brO > 0.001 && [0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={`pb${i}`} x={bx(i).x - 3} y={bx(i).y - 3} width={bx(i).w + 6} height={bx(i).h + 6} rx="10" fill="none" stroke={PRI} strokeWidth="2.2" opacity={brO} />)}
          {chevron(6, chev7)}{chevron(7, chev8)}
          <Txt x={multX} y={multY} s={22} w={800} mono>{mult > 0.001 ? (eq64 > 0.5 ? multFull : typ(multTxt, mult)) : ''}</Txt>
        </g>
      )}
      {P && <Tag x={270} y={46} text={laneTxt} o={pLane} s={19} />}
      <Dock P={P} text={DOCK2} o={dockO} />
    </g>
  )
}

// ====================================================================================================================
// prefix-mask (scene prefix)
// ====================================================================================================================
const maskBits = n => '1'.repeat(n) + '0'.repeat(32 - n)

function PrefixMask({ A, P }) {
  const b = A.b, R = A.reduced
  const G = P ? bitGeo(P, { n: 32, mode: 'stack32', x: 150, y: 210 }) : bitGeo(P, { n: 32, mode: 'row32', y: 230 })
  // which prefix the cells hold, and how far the fill sweep has run
  let n = 0, fillP = 0
  if (b === 0) { n = 26; fillP = A.p('twentysix', 1.2, 0, lin) }
  if (b === 1) { n = 26; fillP = 1 }
  if (b === 2) { n = 20; fillP = A.p('twenty', 1.0, 0.3, lin) }
  if (b === 3) { n = 21; fillP = A.p('m248', 1.0, 0.3, lin) }
  if (b === 4) { n = 26; fillP = A.p('mt', 3.6, 0.3, lin) }
  // each beat first shows the previous beat's mask, clears it on its first cue, then fills its own
  const prevN = { 2: 26, 3: 20, 4: 21 }[b]
  const clearKey = { 2: 'twenty', 3: 'back', 4: 'pq' }[b]
  const clearK = prevN ? 1 - A.p(clearKey, 0.3) : 1
  let bits, filledTo, cellO
  if (fillP > 0.001) { bits = maskBits(n); filledTo = fillP * n; cellO = Array.from({ length: 32 }, (_, i) => clamp(fillP * 32 - i + 1)) }
  else if (b === 1) { bits = maskBits(26); filledTo = 26; cellO = Array(32).fill(1) }
  else if (prevN && clearK > 0.001) { bits = maskBits(prevN); filledTo = prevN; cellO = Array(32).fill(clearK) }
  else { bits = null; filledTo = 0; cellO = [] }
  // the pill
  let pill = '/?'
  if (b === 0) pill = A.on('twentysix') ? '/26' : '/?'
  if (b === 1) pill = '/26'
  if (b === 2) pill = A.on('twenty') ? '/20' : '/26'
  if (b === 3) pill = A.on('slash') ? '/21' : A.on('back') ? 'mask → /?' : '/20'
  if (b === 4) pill = A.on('p26') ? '/26' : A.on('pq') ? '/?' : '/21'
  const pillGlow = Math.max(pl(A, 'prefix', 1.0), pl(A, 'twentysix', 1.0), pl(A, 'twenty', 1.0), pl(A, 'back', 1.0), pl(A, 'slash', 1.0), pl(A, 'pq', 1.0), pl(A, 'p26', 1.0))
  const pillOk = b === 4 ? fin(A, 'p26', 0.35) : 0
  // decimals
  let dec = ['', '', '', ''], decO = [0, 0, 0, 0]
  if (b === 0) { dec = ['255', '', '', '']; decO = [0, 0, 0, 0] }
  if (b === 1) { dec = ['255', '255', '255', '192']; decO = [A.p('three', 0.3), A.p('three', 0.3, 0.15), A.p('three', 0.3, 0.3), A.p('ninetytwo', 0.35)] }
  if (b === 2) {
    const k = A.p('twenty', 0.3)
    dec = k > 0.5 ? ['255', '255', '240', '0'] : ['255', '255', '255', '192']
    decO = k > 0.5 ? [A.p('twenty', 0.3, 0.6), A.p('twenty', 0.3, 0.75), A.p('forty', 0.35), A.p('zero', 0.35)] : [1 - k, 1 - k, 1 - k, 1 - k]
  }
  if (b === 3) {
    const k = A.p('back', 0.3)
    dec = k > 0.5 ? ['255', '255', '248', '0'] : ['255', '255', '240', '0']
    decO = k > 0.5 ? [0, 1, 2, 3].map(i => A.p('m248', 0.3, i * 0.15)) : [1 - k, 1 - k, 1 - k, 1 - k]
  }
  if (b === 4) {
    const k = A.p('pq', 0.3)
    dec = k > 0.5 ? ['255', '255', '255', '192'] : ['255', '255', '248', '0']
    decO = k > 0.5 ? [A.p('mt', 0.3, 0.6), A.p('mt', 0.3, 1.8), A.p('mt', 0.3, 3.0), A.p('q192', 0.35)] : [1 - k, 1 - k, 1 - k, 1 - k]
  }
  // states: rings, glows, flashes
  const state = {}
  const setHi = (from, to, k, key = 'hi') => { if (k <= 0.001) return; for (let i = from; i < to; i++) state[i] = { ...(state[i] || {}), [key]: Math.max((state[i] || {})[key] || 0, k) } }
  const eqS = A.since('eq')
  if (b === 0 && Number.isFinite(eqS)) [0, 1, 2, 3].forEach(k => setHi(k * 8, k === 3 ? 26 : k * 8 + 8, pulse(eqS - 0.5 - k * 0.55, 0.7)))
  if (b === 1) { setHi(24, 26, Math.max(pl(A, 'tw', 1.2), pl(A, 'twentyeight', 0.8), pl(A, 'sixtyfour', 0.8))) }
  if (b === 2) setHi(16, 20, pl(A, 'four', 1.2))
  if (b === 3) {
    const ring = (key, from, to) => { const p = A.p(key, 0.8, 0, lin); if (p > 0.001 && p < 0.999) for (let i = from; i < to; i++) state[i] = { ...(state[i] || {}), ring: p } }
    ring('c8', 0, 8); ring('sixteen', 8, 16)
    setHi(16, 21, pl(A, 'f48', 1.4))
  }
  if (b === 4) {
    const ring = (key, from, to) => { const p = A.p(key, 0.8, 0, lin); if (p > 0.001 && p < 0.999) for (let i = from; i < to; i++) state[i] = { ...(state[i] || {}), ring: p } }
    ring('twentyfour', 0, 24); ring('tw4', 24, 26)
    setHi(24, 26, pl(A, 'tw4', 1.2))
  }
  // b0: counter during the sweep, the group bracket, the equation
  const cnt = b === 0 ? Math.round(fillP * 26) : 0
  const cntO = b === 0 ? fin(A, 'twentysix', 0.3) * fout(A, 'group', 0.4) : 0
  const groupO = b === 0 ? fin(A, 'group', 0.4) : b === 1 ? fout(A, 'three', 0.4) : 0
  const eqTerms = ['26 = ', '8', ' + 8', ' + 8', ' + 2']
  const eqP = b === 0 ? A.p('eq', 2.5, 0, lin) : b === 1 ? 1 : b === 2 ? 1 - A.p('twenty', 0.3) : 0
  const eqTxt = b === 0 ? (() => { let s = ''; eqTerms.forEach((t0, i) => { const k = clamp(eqP * 5 - i); if (k > 0.001) s += typ(t0, k) }); return s })() : '26 = 8 + 8 + 8 + 2'
  const eqO = b === 0 ? (eqP > 0.001 ? 1 : 0) : eqP
  // b1: 128 / 64 labels, ghost chip, job tag, full mask
  const l128 = b === 1 ? fin(A, 'twentyeight', 0.3) : b === 2 ? fout(A, 'twenty', 0.3) : 0
  const l64 = b === 1 ? fin(A, 'sixtyfour', 0.3) : b === 2 ? fout(A, 'twenty', 0.3) : 0
  const ghostO = b === 1 ? fin(A, 'clinics', 0.4) * fout(A, 'full', 0.4) : 0
  const jobO = b === 1 ? fin(A, 'job', 0.4) * fout(A, 'full', 0.4) : 0
  let full = '', fullO = 0, fullHi = 0
  if (b === 1) {
    const t1 = '255.', rest = '255.255', last = '.192'
    const k1 = A.p('d1', 0.3, 0, lin), k2 = A.p('d1', Math.max(0.6, (cueGap(A, 'f192', 'd1') ?? 2) - 0.6), 0.4, lin), k3 = A.p('f192', 0.3, 0, lin)
    full = A.on('full') ? 'mask: ' + typ(t1, Math.max(k1, A.p('full', 1.2, 0, lin) * 0.6)) + typ(rest, k2) + typ(last, k3) : ''
    fullO = A.on('full') ? 1 : 0; fullHi = pl(A, 'f192', 1.2)
  }
  if (b === 2) {
    full = A.on('dot') ? 'mask: ' + typ('255.255.240.0', A.p('dot', 2.2, 0, lin)) : 'mask: 255.255.255.192'
    fullO = A.on('dot') ? 1 : fout(A, 'twenty', 0.3)
  }
  if (b === 3) { full = A.on('m248') ? 'mask: ' + typ('255.255.248.0', A.p('m248', 0.8, 0, lin)) : 'mask: 255.255.240.0'; fullO = A.on('m248') ? 1 : fout(A, 'back', 0.3) }
  if (b === 4) {
    const k = A.p('mt', Math.max(1, (cueGap(A, 'q192', 'mt') ?? 3.6) - 0.3), 0, lin)
    full = A.on('mt') ? 'mask: ' + typ('255.255.255', k) + (A.on('q192') ? typ('.192', A.p('q192', 0.3, 0, lin)) : '') : ''
    fullO = A.on('mt') ? 1 : 0; fullHi = pl(A, 'q192', 1.2)
  }
  const dockHi = pl(A, 'pc', 1.4)
  // b2 chips / tags
  const colO = b === 2 ? fin(A, 'column', 0.4) * fout(A, 'odd', 0.4) : 0
  const oddO = b === 2 ? fin(A, 'odd', 0.4) : b === 3 ? fout(A, 'back', 0.3) : 0
  const oddTxt = A.on('third') || b === 3 ? 'in-between octet: the 3rd' : 'in-between octet'
  // «name»: the chip pulses and a forward tag promises the octet's name (and b5 names it: the interesting octet)
  const nameO = b === 2 ? fin(A, 'name', 0.4) : b === 3 ? fout(A, 'back', 0.3) : 0
  const nameHi = b === 2 ? pl(A, 'name', 0.8) : 0
  const oddOutline = b === 2 ? fin(A, 'odd', 0.4) : b === 3 ? fout(A, 'back', 0.3) : 0
  // b3 counter
  let cnt3 = '', cnt3O = 0
  if (b === 3) {
    cnt3O = fin(A, 'count', 0.4)
    cnt3 = A.on('twentyone') ? '21' : A.on('f48') ? (P ? '16 + 5 ones' : '16') : A.on('sixteen') ? '16' : A.on('c8') ? '8' : '0'
  }
  if (b === 4) { cnt3O = A.on('twentyfour') ? 1 : 0; cnt3 = A.on('tw4') ? '24 + 2 = 26' : '24 ones' }
  const fiveO = b === 3 ? fin(A, 'f48', 0.4) : b === 4 ? fout(A, 'pq', 0.3) : 0
  const lovesO = b === 4 ? fin(A, 'loves', 0.4) : 0
  // layout
  const pillAt = P ? [270, 120] : [480, 110]
  const eqAt = P ? [270, 470] : [480, 320]
  const fullAt = P ? [270, 510] : [480, 370]
  // the phone top lane: one chip at a time
  let laneTxt = null, laneO = 0
  if (P) {
    const cands = [
      [groupO * (b === 0 ? 1 : 0), '8 ones = 255'],
      [ghostO, '192.168.10.x'],
      [jobO, '192 here: a mask octet'],
      [colO, '4 ones = 240'],
      [oddO * (b === 2 ? 1 : 0), oddTxt],
      [cnt3O * (b === 3 ? 1 : 0), cnt3 ? `count the ones: ${cnt3}` : 'count the ones'],
      [lovesO * (1 - (b === 4 && A.on('twentyfour') ? A.p('twentyfour', 0.3) : 0)), 'exam favorite'],
      [b === 4 ? cnt3O : 0, cnt3],
    ]
    cands.forEach(([o, tx]) => { if (o > laneO) { laneO = o; laneTxt = tx } })
  }
  const dockO = laneFree(laneO)
  return (
    <g>
      {/* the pill */}
      <Tag x={pillAt[0]} y={pillAt[1]} text={pill} s={24} mono glow={pillGlow} minW={90} />
      {pillOk > 0.001 && <OkMark x={pillAt[0] + 72} y={pillAt[1]} o={pillOk} s={0.85} />}
      {b === 4 && <Burst x={pillAt[0] + 72} y={pillAt[1]} s={A.since('p26')} r={18} reduced={R} />}
      {/* the counter during the /26 sweep */}
      {!P && cntO > 0.001 && <Txt x={pillAt[0]} y={pillAt[1] + 50} s={20} w={800} mono o={cntO}>{`${cnt} ones`}</Txt>}
      {P && cntO > 0.001 && <Txt x={pillAt[0]} y={pillAt[1] + 46} s={20} w={800} mono o={cntO}>{`${cnt} ones`}</Txt>}
      {/* the mask */}
      <BitCells P={P} geo={G} bits={bits} cellO={cellO} netTo={filledTo} state={state} dec={dec} decO={decO}
        brackets={[
          ...(!P ? [{ from: 0, to: 8, text: '8 ones = 255', o: groupO }] : []),
          ...(!P ? [{ from: 16, to: 21, text: '5 ones', o: fiveO }] : []),
        ]} />
      {P && <Curly x={478} y0={G.cells[0].y} y1={G.cells[0].y + G.h} o={groupO} />}
      <CellsOutline G={G} from={16} to={24} o={oddOutline} warn />
      {/* 128 / 64 under cells 25 and 26 */}
      {(() => {
        const c24 = G.cells[24], c25 = G.cells[25]
        const y1 = c24.y + G.h + 22, y2 = P ? y1 : y1 + 22
        return (
          <g>
            <Txt x={c24.x + c24.w / 2} y={y1} s={19} w={800} mono o={l128}>128</Txt>
            <Txt x={c25.x + c25.w / 2} y={y2} s={19} w={800} mono o={l64}>64</Txt>
          </g>
        )
      })()}
      {/* ghost chip + job tag (desktop) */}
      {!P && ghostO > 0.001 && (() => {
        const txt = '192.168.10.x', s = 20, cw = s * 0.6, x = 800, y = 110
        const x0 = x - (txt.length * cw) / 2
        return <g opacity={ghostO * 0.85}><rect x={x0 - 14} y={y - 20} width={txt.length * cw + 28} height={34} rx="17" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" /><Txt x={x0} y={y + 4} s={s} w={800} mono anchor="start">{txt}</Txt><line x1={x0} y1={y + 9} x2={x0 + 3 * cw} y2={y + 9} stroke={WARN} strokeWidth="3" strokeLinecap="round" /></g>
      })()}
      {!P && <Txt x={784} y={150} s={19} w={800} o={jobO}>mask octet, not address</Txt>}
      {/* the equation */}
      <Txt x={eqAt[0]} y={eqAt[1]} s={P ? 24 : 26} w={800} mono o={eqO}>{eqTxt}</Txt>
      {/* the full mask */}
      {fullO > 0.001 && full && (
        <g>
          {glowBox(fullAt[0] - tw('mask: 255.255.255.192', P ? 26 : 28) / 2 - 4, fullAt[1] - (P ? 22 : 24), tw('mask: 255.255.255.192', P ? 26 : 28) + 8, P ? 28 : 30, fullHi, 6)}
          <Txt x={fullAt[0]} y={fullAt[1]} s={P ? 26 : 28} w={800} mono o={fullO}>{full}</Txt>
        </g>
      )}
      {/* desktop chips and tags in the top band / equation slot */}
      {!P && <Tag x={800} y={110} text="4 ones = 240" o={colO} s={20} mono />}
      {!P && <Tag x={eqAt[0]} y={eqAt[1] + 2} text={oddTxt} o={oddO} s={20} warn glow={nameHi} />}
      {!P && <Txt x={eqAt[0] + (tw(oddTxt, 20, 0.58) + 28) / 2 + 14} y={eqAt[1] + 9} s={19} w={700} anchor="start" fill={SEC} o={nameO}>name: coming up</Txt>}
      {P && <Txt x={270} y={86} s={19} w={700} fill={SEC} o={nameO}>name: coming up</Txt>}
      {!P && b === 3 && <Tag x={eqAt[0]} y={eqAt[1] + 2} text={cnt3 ? `count the ones: ${cnt3}` : 'count the ones'} o={cnt3O} s={20} />}
      {!P && b === 4 && <Tag x={eqAt[0]} y={eqAt[1] + 2} text={cnt3} o={cnt3O} s={20} mono />}
      {!P && <Tag x={760} y={110} text="exam favorite" o={lovesO} s={20} />}
      {P && <Tag x={270} y={46} text={laneTxt} o={laneO} s={19} glow={laneTxt === oddTxt ? nameHi : 0} />}
      <Dock P={P} text={DOCK2} o={dockO} hi={dockHi} />
    </g>
  )
}

registerAnims({
  'ticket-open': TicketOpen,
  'addr-bits': AddrBits,
  'two-parts': TwoParts,
  'mask-line': MaskLineScene,
  'bit-place': BitPlace,
  'to-binary': ToBinary,
  'mask-nine': MaskNine,
  'prefix-mask': PrefixMask,
})
