'use client'
// Chapter 1.4 video scenes, file a: Part 1, the opening and the first idea. Source of truth: docs/video-plans/network-plus-1-4.md
// (APPROVED v3), scenes P1-1, P1-5, P1-6, P1-7 and P1-16. Cue keys come from ch-1-4-lesson.js.
// - `log-open` (P1 open): Monday, the new firewall, the ticket, the log line, the contractor's rule, then the big idea
//   (a server is a building of numbered doors; a firewall says which doors are open, and to whom)
// - `port-doors` (P1 ports-map): service / protocol / port as three word cards, Records' doors, the IANA ranges strip, the
//   fixed-server / temporary-client pattern, 8080 ("a convention, not a law")
// - `pair-rule` (P1 port-pair): 1.1's header-fields table (np-1-1.js HeaderFields + hfLayout) with the socket outlines, the
//   spoken guess, the swap, then the rule card ("to port 443, not from it") and the stateful / stateless reply lane
// - `log-read` (P1 ticket, `visual.mode: 'ticket'`, and P1 log-final, `visual.mode: 'final'`): LogLines decoded on the words
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph, Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { ClockPill, Spinner, Person, partial, dOf } from '@/components/guide/lessonAnims/np-1-3'
import { HeaderFields, hfLayout } from '@/components/guide/lessonAnims/np-1-1'
import { EdgeStrip, edgeSlots, DoorBuilding, doorGeo, LogLines, logLayout, logSpanX, logPhoneLines, LabStrip } from '@/components/guide/lessonAnims/np-1-4'

const { Txt, Device, Pill, Check, Arrow, Burst, XBadge, Qmark, TicketCard, ticketShot, tint, clamp, mix, typed } = KIT

const lin = x => x
const MK = 0.6 // mono character width (em)
const bump = (s, dur) => (s < 0 || s > dur ? 0 : Math.sin((Math.PI * s) / dur))
// in on one cue, out on another (either may be omitted)
const io = (A, a, b, d = 0.4, da = 0) => (a ? A.p(a, d, da) : 1) * (b ? 1 - A.p(b, d) : 1)

// "DENY  TCP  192.168.10.11:51544 → 10.20.1.10:443": action and transport padded so the columns line up
export const entryText = e => `${e.action.padEnd(6)}${e.proto.padEnd(5)}${e.src} → ${e.dst}`

// ---------- small drawings ----------

function Stopwatch({ x, y, text = '10 s', o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="stopwatch">
      {glow > 0.001 && <rect x={x - 22} y={y - 24} width={96} height={44} rx="14" fill="var(--warning)" opacity={0.32 * glow} />}
      <g fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round">
        <circle cx={x} cy={y} r="12" fill="var(--surface)" />
        <line x1={x - 4} y1={y - 17} x2={x + 4} y2={y - 17} />
        <line x1={x} y1={y - 12} x2={x} y2={y - 16} />
        <path d={`M ${x} ${y} L ${x + 5} ${y - 6}`} />
      </g>
      <Txt x={x + 20} y={y + 7} s={19} w={800} anchor="start">{text}</Txt>
    </g>
  )
}

function Magnifier({ x, y, o = 1, r = 22 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" data-obj="magnifier">
      <circle cx={x} cy={y} r={r} />
      <line x1={x + r * 0.72} y1={y + r * 0.72} x2={x + r * 1.35} y2={y + r * 1.35} strokeWidth="5" />
    </g>
  )
}

function Dice({ x, y, rot = 0, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot})`} data-obj="dice">
      <rect x="-11" y="-11" width="22" height="22" rx="5" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.5" />
      {[[-5, -5], [0, 0], [5, 5]].map(([a, b2], i) => <circle key={i} cx={a} cy={b2} r="2.2" fill="var(--text-primary)" />)}
    </g>
  )
}

function StarMark({ x, y, r = 9, o = 1, fill = 'var(--warning)' }) {
  if (o <= 0.001) return null
  const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}` }).join(' ')
  return <polygon points={pts} fill={fill} stroke="var(--text-primary)" strokeWidth="1.5" opacity={o} />
}

// small line icons, drawn in a 40-unit box around (x, y)
function Icon({ kind, x, y, o = 1, s = 1, c = 'var(--text-primary)', rot = 0 }) {
  if (o <= 0.001) return null
  const st = { fill: 'none', stroke: c, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let g = null
  if (kind === 'handshake') g = <g {...st}><path d="M -16 2 L -7 -5 L 1 1 L -4 6 M 16 -2 L 7 -7 L -1 -1 M 4 4 L 9 0 M -9 9 L -3 4" /></g>
  if (kind === 'think') g = <g fill="var(--surface)" stroke={c} strokeWidth="2.2"><ellipse cx="2" cy="-6" rx="14" ry="10" /><circle cx="-10" cy="9" r="3.5" /><circle cx="-15" cy="15" r="2" /><Txt x={2} y={0} s={19} w={900}>?</Txt></g>
  if (kind === 'knock') g = <g {...st}><path d="M -10 14 L -10 -10 A 6 6 0 0 1 2 -10 L 2 14" /><path d="M 8 -8 Q 12 -2 8 4 M 13 -11 Q 19 -2 13 7" /></g>
  if (kind === 'worm') g = <g {...st}><path d="M -16 4 Q -12 -4 -8 4 T 0 4 T 8 4" /><circle cx="12" cy="1" r="4" fill={c} stroke="none" /></g>
  if (kind === 'postcard') g = <g {...st}><rect x="-16" y="-11" width="32" height="22" rx="2" /><rect x="5" y="-7" width="7" height="8" /><path d="M -12 -3 L 0 -3 M -12 3 L 0 3" /></g>
  if (kind === 'memory') g = <g {...st}><rect x="-10" y="-8" width="20" height="16" rx="2" /><path d="M -6 -8 L -6 -12 M 0 -8 L 0 -12 M 6 -8 L 6 -12 M -6 8 L -6 12 M 0 8 L 0 12 M 6 8 L 6 12" /></g>
  if (kind === 'reply') g = <g {...st}><path d="M 14 6 Q 14 -4 0 -4 L -12 -4 M -6 -10 L -12 -4 L -6 2" /></g>
  if (kind === 'folder' || kind === 'lock') g = <g transform="scale(0.8)"><Glyph kind={kind} c={c} /></g>
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{g}</g>
}

// a white card with a title (the firewall policy, the decode slot)
function Card({ x, y, w, h, o = 1, glow = 0, children, obj = 'card' }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj={obj}>
      {glow > 0.001 && <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx="16" fill="var(--warning)" opacity={0.28 * glow} />}
      <rect x={x} y={y} width={w} height={h} rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
      {children}
    </g>
  )
}

// a rule row in mono, with an optional outline, struck span and glowing span (by character index)
function RuleLine({ x, y, s, text, o = 1, glowSpan, glow = 0, strikeSpan, strike = 0, strikeC = 'var(--warning)' }) {
  if (o <= 0.001 || !text) return null
  const cw = s * MK
  return (
    <g opacity={o}>
      {glowSpan && glow > 0.001 && <rect x={x + glowSpan[0] * cw - 4} y={y - s * 0.9} width={(glowSpan[1] - glowSpan[0]) * cw + 8} height={s * 1.25} rx="5" fill="var(--warning)" opacity={0.4 * glow} />}
      <Txt x={x} y={y} s={s} w={700} anchor="start" mono>{text}</Txt>
      {strikeSpan && strike > 0.001 && <line x1={x + strikeSpan[0] * cw} y1={y - s * 0.32} x2={x + mix(strikeSpan[0], strikeSpan[1], clamp(strike)) * cw} y2={y - s * 0.32} stroke={strikeC} strokeWidth="3" strokeLinecap="round" />}
    </g>
  )
}

// numeric mix of two slot objects (EdgeStrip slots), strings taken from the nearer one
function mixSlots(a, b, k) {
  if (typeof a === 'number' && typeof b === 'number') return mix(a, b, k)
  if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => mixSlots(v, b[i], k))
  if (a && b && typeof a === 'object') { const o = {}; for (const key of Object.keys(a)) o[key] = key in b ? mixSlots(a[key], b[key], k) : a[key]; return o }
  return k < 0.5 ? a : b
}

// a dotted arrow that draws along a polyline
function PathArrow({ pts, p, o = 1, dash = '4 9' }) {
  if (p <= 0.001 || o <= 0.001) return null
  const pp = partial(pts, p)
  const n = pp.length
  const [x2, y2] = pp[n - 1], [x1, y1] = pp[n - 2] || pp[0]
  const a = Math.atan2(y2 - y1, x2 - x1)
  return (
    <g opacity={o}>
      <path d={dOf(pp)} fill="none" stroke="var(--text-primary)" strokeWidth="3.5" strokeDasharray={dash} strokeLinecap="round" />
      <path d={`M ${x2 + 6 * Math.cos(a)} ${y2 + 6 * Math.sin(a)} L ${x2 - 10 * Math.cos(a) - 8 * Math.sin(a)} ${y2 - 10 * Math.sin(a) + 8 * Math.cos(a)} L ${x2 - 10 * Math.cos(a) + 8 * Math.sin(a)} ${y2 - 10 * Math.sin(a) - 8 * Math.cos(a)} Z`} fill="var(--text-primary)" />
    </g>
  )
}

// a log entry's characters flickering once ("that might look like noise")
const NOISE = '#%&*@$?!=+~'
function noisy(text, amt) {
  if (amt <= 0.001) return text
  return String(text).split('').map((ch, i) => (ch === ' ' || ((i * 7 + 3) % 10) / 10 >= amt ? ch : NOISE[(i * 5 + ch.charCodeAt(0)) % NOISE.length])).join('')
}

// ====================================================================================================================
// log-open (P1-1)
// ====================================================================================================================
// Phone slots: the policy card takes the full width at y 146–274, so the clinic sits under it (x 24–516, y 380–642,
// FrontDesk at (420, 520)) with the firewall above R1; in b3 the clinic and firewall shrink into the left column (x 24–260)
// beside the booking server's building.
const OPEN_PA = {
  clinic: { box: [24, 380, 492, 262], title: [44, 406, 'start'], r1: [420, 424], sw: [420, 466], pc: [420, 522], r1s: 0.5, sws: 0.4, pcs: 0.55, pcLabel: [420, 570], r1Label: [452, 430, 'start'], swLabel: null, solo: [420, 440], soloLabel: [420, 490] },
  fw: [420, 328],
  net: [420, 262], netS: 0.6, netLabel: [420, 300],
  cloud: { box: [170, 36, 346, 100], tag: [214, 62], srv: [214, 104], srvS: 0.45, name: [384, 80], addr: [384, 110] },
  links: [], inner: [[[420, 424], [420, 466]], [[420, 466], [420, 522]]],
}
const OPEN_PB = {
  clinic: { box: [24, 384, 236, 226], title: [40, 408, 'start'], r1: [140, 430], sw: [140, 470], pc: [140, 524], r1s: 0.5, sws: 0.4, pcs: 0.55, pcLabel: [140, 572], r1Label: [172, 436, 'start'], swLabel: null, solo: [140, 440], soloLabel: [140, 490] },
  fw: [140, 334],
  net: [140, 262], netS: 0.6, netLabel: [140, 300],
  cloud: OPEN_PA.cloud,
  links: [], inner: [[[140, 430], [140, 470]], [[140, 470], [140, 524]]],
}

function LogOpen({ A, P, scene }) {
  const v = scene.visual, t = A.t
  const pol = v.policy
  const log = v.log
  const text = entryText(log)
  // stage changes
  const dim = A.p('log', 0.5) * (1 - A.p('idea', 0.6))
  const sf = 1 - 0.75 * dim
  const idea = A.p('idea', 0.8, 0, easeInOut)
  const svc = A.p('service', 0.8, 0, easeInOut)
  const drop = A.p('brandnew', 0.55, 0, backOut)
  // slots
  let S = P ? mixSlots(OPEN_PA, OPEN_PB, svc) : { ...edgeSlots(false) }
  S = { ...S, fw: [S.fw[0], S.fw[1] - 70 * (1 - clamp(drop))] }
  const C = S.clinic
  // links (drawn here so the internet / cloud legs can fade on their own)
  const links = P
    ? [[[S.fw[0], 136], [S.fw[0], S.fw[1] - 24], sf * (1 - A.p('idea', 0.4)) * (1 - svc)], [[S.fw[0], S.fw[1] + 24], [C.r1[0], C.r1[1] - 16], sf]]
    : [[S.links[0][0], S.links[0][1], sf], [S.links[1][0], S.links[1][1], sf * (1 - A.p('service', 0.5))], [S.links[2][0], S.links[2][1], sf * (1 - A.p('service', 0.5))]]
  // FrontDesk: spinner, then a red ✕ (a real fault)
  const spinO = A.on('load') && !A.on('load', 1.6) ? 1 : 0
  const xO = A.p('load', 0.3, 1.6) * (1 - A.p('idea', 0.4))
  // the clock, Dana, the card, the ticket
  const clockO = A.p('monday', 0.4) * (1 - 0.75 * A.p('log', 0.5)) * (1 - A.p('idea', 0.4))
  const danaO = A.p('danas', 0.4) * (1 - A.p('policy', 0.4))
  const cardIn = A.p('policy', 0.6, 0, easeInOut)
  const cardO = cardIn * (1 - 0.75 * A.p('log', 0.5) * (1 - A.p('mistake', 0.4))) * (1 - A.p('idea', 0.5))
  const tkO = A.p('ticket', 0.4) * (P ? 1 - A.p('log', 0.4) : (1 - 0.5 * dim) * (1 - A.p('idea', 0.5)))
  const chipO = P ? A.p('log', 0.4, 0.2) * (1 - A.p('idea', 0.4)) : 0
  // the log window
  const logY = P ? mix(400, 40, idea) : mix(230, 30, idea)
  const logO = A.p('log', 0.4)
  const nz = bump(A.since('noise'), 0.6)
  const lines = logPhoneLines(text).map(l => noisy(l, nz))
  const entry = { text: noisy(text, nz), lines, typed: A.p('finds', 1.8, 0, lin), glow: bump(A.since('line'), 0.9) }
  const brO = 1 - A.p('idea', 0.4)
  const brackets = [
    { sub: log.src, label: v.decode[0], o: A.p('who', 0.35) * brO, p: A.p('who', 0.4) },
    { sub: log.dst, label: v.decode[1], o: A.p('what', 0.35) * brO, p: A.p('what', 0.4) },
    { sub: log.action, label: v.decode[2], o: A.p('no', 0.35) * brO, p: A.p('no', 0.4) },
  ]
  // the building (b3)
  const G = doorGeo(P, { y_top: P ? v.building.yTop : 120 })
  const bO = A.p('service', 0.5, 0.2)
  const pulse = bump(A.since('learn'), 0.7)
  const doors = v.building.doors.map((d, i) => ({
    id: d.id, state: 'shut',
    o: A.p('service', 0.4, 0.35 + i * 0.25),
    swing: i === 0 ? A.p('door', 0.6) : i === 1 ? A.p('open', 0.6) : 0,
    plate: A.on('number') ? '?' : null, plateO: A.p('number', 0.35, i * 0.15),
    glow: pulse,
  }))
  const tagFrom = P ? [400, 62] : [810, 242]
  const tagTo = [G.cx, G.top - 4]
  const tagPos = [mix(tagFrom[0], tagTo[0], svc), mix(tagFrom[1], tagTo[1], svc)]
  const tagO = A.p('idea', 0.4, 0.3)
  // the dotted arrow clinic → firewall → door 1 (b3)
  const d1 = G.door(0)
  const arrowPts = P
    ? [[C.r1[0], C.r1[1] - 18], [S.fw[0], S.fw[1] + 26], [S.fw[0] + 36, S.fw[1] + 8], [d1.enter[0] - 6, d1.cy]]
    : [[C.r1[0] + 20, C.r1[1]], [S.fw[0] - 36, S.fw[1]], [S.fw[0] + 36, S.fw[1]], [d1.enter[0] - 6, d1.cy]]
  // policy card geometry
  const K = P
    ? { x: 24, y: 146, w: 492, h: 128, title: [40, 172], psst: [500, 170], row: k => [40, 184 + k * 30, 460, 26], tx: 76, slot: [492, 0], q: 54, s: 19, tag: [30, 296, 'start'] }
    : { x: 540, y: 60, w: 380, h: 150, title: [556, 90], psst: [904, 88], row: k => [552, 106 + k * 34, 356, 28], tx: 562, slot: [896, 0], q: 518, s: 18, tag: [490, 0, 'end'] }
  const cx = 60 * (1 - cardIn)
  const r0 = K.row(0)
  const badT = typed(pol.bad, A.p('allow', 1.6, 0, lin))
  return (
    <g>
      {/* links, then the strip */}
      {links.map(([a, b2, o], i) => o > 0.001 && <line key={i} x1={a[0]} y1={a[1]} x2={b2[0]} y2={b2[1]} stroke="var(--text-secondary)" strokeWidth="4" strokeOpacity={0.55 * o} />)}
      <EdgeStrip P={P} t={t} reduced={A.reduced} slots={S}
        o={{
          clinic: sf, links: 0,
          fw: A.p('brandnew', 0.25) * sf,
          fwSlot: 0.9 * (1 - A.p('brandnew', 0.3)),
          net: P ? 0 : sf * (1 - A.p('service', 0.5)),
          cloud: sf * (P ? 1 - A.p('idea', 0.4) : 1 - A.p('service', 0.5)),
        }}
        lbl={{ fw: P ? 0 : 1, cloudTag: 1 - A.p('idea', 0.3) }}
        hi={{ fw: A.p('firewall', 0.4) * (1 - A.p('open', 0.8)) }}
        fwNew={P ? 0 : A.p('brandnew', 0.3, 0.4) * (1 - A.p('nine', 0.4))}
      >
        {P && <Txt x={S.fw[0] - 46} y={S.fw[1] + 7} s={19} w={800} anchor="end" o={A.p('brandnew', 0.25) * sf * (1 - svc)}>Firewall</Txt>}
        {P && <Txt x={S.fw[0]} y={S.fw[1] - 36} s={19} w={800} o={svc}>Firewall</Txt>}
        {P && <Pill x={S.fw[0] - 136} y={S.fw[1] + 6} text="NEW" s={19} anchor="end" c="var(--text-primary)" o={A.p('brandnew', 0.3, 0.4) * (1 - A.p('nine', 0.4))} />}
        <g opacity={sf}>
          <Spinner x={C.pc[0]} y={C.pc[1] - 5} t={t} reduced={A.reduced} r={8} o={spinO} />
          <XBadge x={C.pc[0] + 26} y={C.pc[1] - 24} s={0.6} o={xO} />
        </g>
      </EdgeStrip>
      {/* the clock */}
      <ClockPill x={P ? 92 : 124} y={P ? 54 : 56} w={P ? 138 : 160} s={P ? 19 : 20} text={A.on('nine') ? v.clock[1] : v.clock[0]} o={clockO} pop={bump(A.since('nine'), 0.5)} />
      {/* Dana */}
      {danaO > 0.001 && (
        <g opacity={danaO}>
          {(() => {
            const [bx, by] = P ? [270, 206] : [330, 132]
            const w = 250
            return (
              <>
                <rect x={bx - w / 2} y={by - 26} width={w} height={52} rx="16" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="3" />
                <circle cx={bx - w / 2 - 30} cy={by + 8} r="22" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="3" />
                <Txt x={bx - w / 2 - 30} y={by + 15} s={20} w={900}>D</Txt>
                <path d={`M ${bx - w / 2 + 2} ${by + 2} L ${bx - w / 2 - 8} ${by + 10} L ${bx - w / 2 + 2} ${by + 14}`} fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="3" strokeLinejoin="round" />
                <Txt x={bx} y={by + 7} s={20} w={800}>{v.dana}</Txt>
              </>
            )
          })()}
        </g>
      )}
      {/* the policy card */}
      {cardO > 0.001 && (
        <g transform={`translate(${cx} 0)`}>
          <Card x={K.x} y={K.y} w={K.w} h={K.h} o={cardO} obj="policy">
            <Txt x={K.title[0]} y={K.title[1]} s={20} w={900} anchor="start">{pol.title}</Txt>
            <Pill x={K.psst[0]} y={K.psst[1]} text={pol.psst} s={19} anchor="end" c="var(--text-secondary)" o={A.p('secret', 0.3) * (1 - A.p('nine', 0.4))} />
            {[0, 1, 2].map(k => {
              const [rx, ry, rw, rh] = K.row(k)
              const ro = A.p('lists', 0.35, k * 0.2)
              if (ro <= 0.001) return null
              const bad = k === 0 ? A.p('mistake', 0.4) : 0
              return (
                <g key={k} opacity={ro}>
                  <rect x={rx} y={ry} width={rw} height={rh} rx="6" fill={bad > 0.001 ? tint('var(--warning)', Math.round(12 * bad)) : 'none'} stroke={bad > 0.5 ? 'var(--warning)' : 'var(--text-secondary)'} strokeWidth={bad > 0.5 ? 2.5 : 1.5} strokeDasharray={bad > 0.5 ? undefined : '6 5'} />
                  <Txt x={rx + rw - 12} y={ry + rh / 2 + 7} s={K.s} w={700} anchor="end" mono fill="var(--text-secondary)" o={A.p('numbers', 0.3, k * 0.15) * (k === 0 ? 1 - A.p('allow', 0.3) : 1)}>{pol.slot}</Txt>
                </g>
              )
            })}
            <RuleLine x={P ? K.tx : K.tx} y={r0[1] + r0[3] / 2 + 7} s={K.s} text={badT} glowSpan={[27, 30]} glow={A.p('fortythree', 0.3)} />
          </Card>
          <Qmark x={P ? 54 : K.q} y={r0[1] + r0[3] / 2} s={P ? 0.55 : 0.75} o={A.p('mistake', 0.4) * cardO} />
          <Pill x={K.tag[0] + (P ? 0 : -14)} y={P ? K.tag[1] : r0[1] + r0[3] / 2 + 6} text={pol.tag} s={19} anchor={K.tag[2]} c="var(--warning)" o={A.p('contractor', 0.4) * cardO} />
        </g>
      )}
      {/* the ticket */}
      {P
        ? <TicketCard x={24} y={412} P title="Ticket · 9:05" lines={['Front desk can’t load', 'the booking site']} w={292} o={tkO} />
        : <TicketCard x={40} y={430} title="Ticket · 9:05" lines={[typed(v.ticket.replace("'", '’'), A.p('ticket', 1.2, 0.2, lin))]} w={470} h={84} o={tkO} />}
      {chipO > 0.001 && <Pill x={24} y={622} text="Ticket · booking site won’t load" s={19} anchor="start" c="var(--warning)" o={chipO * (1 - 0.4 * dim)} />}
      {/* the log window */}
      <LogLines P={P} y={logY} entries={[entry]} brackets={brackets} o={logO} />
      {(() => {
        const so = A.p('ten', 0.4) * (1 - A.p('idea', 0.4))
        return P ? <Stopwatch x={450} y={logY + 20} o={so} text={v.stopwatch} /> : <Stopwatch x={826} y={logY + 36} o={so} text={v.stopwatch} />
      })()}
      {/* b3: the booking server as a building of doors */}
      {bO > 0.001 && (
        <DoorBuilding P={P} y_top={G.top} doors={doors} name={v.building.name} addr={v.building.addr} o={bO} />
      )}
      {tagO > 0.001 && <Pill x={tagPos[0]} y={tagPos[1]} text={v.building.roofTag} s={19} c="var(--text-primary)" o={tagO} />}
      <PathArrow pts={arrowPts} p={A.p('whom', 1.1, 0, easeInOut)} />
    </g>
  )
}

// ====================================================================================================================
// port-doors (P1-5)
// ====================================================================================================================
function PortDoors({ A, P, scene }) {
  const v = scene.visual, b = A.b, t = A.t
  const B = v.building
  const yTop = P ? B.yTop : 80
  // the fourth door grows the building in b5
  const grow = A.p('eightyeighty', 0.6, 0, easeInOut)
  const rows = 3 + grow
  const G = doorGeo(P, { y_top: yTop, rows })
  // phone b3: the building and FrontDesk leave so the ranges strip has the stage; they return on «pattern»
  const away = P ? A.p('three', 0.5) * (1 - A.p('pattern', 0.5, 0.3)) : 0
  const bO = 1 - away
  const fd = P ? [90, 556] : [120, 190]
  const d1 = G.door(0)
  // doors
  const plateFor = (k, cue, full) => (A.on(cue) ? typed(full, A.p(cue, 0.5, 0, lin)) : A.on('numbers') ? '' : null)
  const doors = B.doors.map((d, i) => {
    const full = `${d.tr} ${d.port}`
    if (i === 0) return { id: d.id, state: 'shut', swing: A.p('listens', 0.5), lit: A.p('listens', 0.5), plate: plateFor(i, 'eighty', full), plateO: A.p('numbers', 0.3), trRing: A.p('transport', 0.4) * (1 - A.p('fiftythree', 0.4)), glow: Math.max(A.p('e80b5', 0.4) * (1 - A.p('admin', 0.5)), bump(A.since('agree'), 0.9) * 0.5) }
    if (i === 1) return { id: d.id, state: 'shut', plate: plateFor(i, 'fiftythree', full), plateO: A.p('numbers', 0.3, 0.12) }
    if (i === 2) return { id: d.id, state: 'shut', plate: plateFor(i, 'udp', full), plateO: A.p('numbers', 0.3, 0.24) }
    return { id: d.id, state: 'lit', o: grow, plate: typed(full, A.p('eightyeighty', 0.5, 0.3, lin)), name: P ? d.name : undefined, nameO: A.p('eightyeighty', 0.4, 0.5) }
  })
  // rooms (the program behind each door): web beside door 1, DNS across doors 2–3
  const roomX = P ? [G.x0 + 136, G.x1 - 10] : [G.x0 + 180, G.x1 - 14]
  const roomRect = (i0, i1) => { const a = G.door(i0), z = G.door(i1); return { x: roomX[0], y: a.y0 + 6, w: roomX[1] - roomX[0], h: z.y1 - a.y0 - 12 } }
  const roomO = A.p('program', 0.4)
  const webLit = Math.max(A.p('serving', 0.5) * (1 - A.p('sentence', 0.5)), A.p('program', 0.4) * 0.35)
  const dnsLit = A.p('dns', 0.5) * (1 - A.p('always', 0.6))
  // b0 chips: the letter, b1 GET / 200 OK
  const fdOut = P ? [fd[0] + 34, fd[1] - 26] : [fd[0] + 44, fd[1] - 12]
  const doorIn = [d1.enter[0] - 4, d1.cy]
  const chip = (cue, label, back, c) => {
    if (!A.on(cue) || A.on(cue, 1.6)) return null
    const k = A.p(cue, 1.3, 0, easeInOut)
    const [a, z] = back ? [doorIn, fdOut] : [fdOut, doorIn]
    const x = mix(a[0], z[0], k), y = mix(a[1], z[1], k) - 26 * Math.sin(Math.PI * k)
    const shrink = back ? 1 : 1 - 0.7 * clamp((k - 0.85) / 0.15)
    return <Pkt x={x} y={y} t={label} c={c} s={shrink} o={k > 0.98 && !back ? 0 : 1} />
  }
  // word cards
  const cardsO = 1 - A.p('sentence', 0.5)
  const cards = v.cards
  const DC = P
    ? [{ y: 40, h: 52 }, { y: 100, h: 72 }, { y: 180, h: 52 }]
    : [{ y: 286, h: 42 }, { y: 336, h: 72 }, { y: 416, h: 42 }]
  const cardCue = ['w1', 'w2', 'w3']
  const serv = cards[0].lines[0] + (A.on('serving') ? ' ' + typed(cards[0].lines[1], A.p('serving', 0.7, 0, lin)) : '')
  const p2a = (A.on('rules') ? typed(cards[1].lines[0], A.p('rules', 0.4, 0, lin)) : '') + (A.on('http') ? ' · ' + typed(cards[1].lines[2], A.p('http', 0.4, 0, lin)) : '')
  const p2b = A.on('order') ? typed(cards[1].lines[1], A.p('order', 0.8, 0, lin)) : ''
  const cardText = i => (i === 0 ? (A.on('job') ? serv : '') : i === 1 ? p2a : A.on('door') ? typed(cards[2].lines[0], A.p('door', 0.5, 0, lin)) : '')
  // merged sentence (b2)
  const merged = v.merged
  const mS = P ? 21 : 22
  const mX = (P ? 270 : 290) - (merged.length * mS * MK) / 2
  const mY = P ? 88 : 300
  const mO = A.p('sentence', 0.5, 0.2) * (P ? 1 : 1 - A.p('iana', 0.4))
  const tcpAt = merged.indexOf('TCP')
  // the IANA ranges strip (b3), shrinking down in b4
  const st = v.strip
  const down = A.p('pattern', 0.7, 0, easeInOut)
  const stripO = A.p('three', 0.4) * (1 - A.p('forced', 0.5))
  const SB = P
    ? { x0: 40, x1: 500, y: mix(334, 214, down), h: mix(40, 30, down) }
    : { x0: 60, x1: 900, y: mix(398, 440, down), h: mix(34, 26, down) }
  const segW = [0.3, 0.33, 0.37]
  const segX = [SB.x0, SB.x0 + (SB.x1 - SB.x0) * segW[0], SB.x0 + (SB.x1 - SB.x0) * (segW[0] + segW[1]), SB.x1]
  const segCue = ['wellknown', 'registered', 'dynamic']
  const rangeCue = ['twentythree', 'fiftyone', 'dynamic']
  const labelsO = 1 - A.p('pattern', 0.4)
  // b4: the edges dim on «edge»; on «ten twenty-three» only the well-known edge (0–1023) comes back, lit, and stays
  const edgesDim = 1 - 0.65 * A.p('edges', 0.4)
  const wk = A.p('wk1023', 0.4)
  const rangeO = i => A.p(rangeCue[i], 0.4) * (i === 0 ? mix(edgesDim, 1, wk) : edgesDim * labelsO * (1 - wk))
  const dotX = [segX[1] + (P ? 44 : 52), segX[2] + (P ? 56 : 64)]
  const dotCue = ['thirtythree', 'temporary']
  // tags under the strip, one at a time on phones
  const tagRowY = P ? 452 : 496
  const tags = [
    { text: st.segments[0].tag, x: P ? 40 : (segX[0] + segX[1]) / 2, o: io(A, 'standard', P ? 'temporary' : 'pattern') },
    { text: st.dots[1].tag, x: P ? 40 : (segX[2] + segX[3]) / 2, o: io(A, 'temporary', 'systems') },
    { text: st.segments[2].tag, x: P ? 40 : (segX[2] + segX[3]) / 2, o: io(A, 'systems', P ? 'ephemeral' : 'pattern') },
    ...(P ? [{ text: `51544 ${st.dots[1].alt}`, x: 40, o: io(A, 'ephemeral', 'pattern') }] : []),
  ]
  // the conversation link: the 51544 dot ↔ door 1 (TCP 80); on phones door 1 is away, so a "TCP 80" pill stands in
  const convP = A.p('conversation', 0.9, 0, easeInOut)
  const convO = 1 - A.p('pattern', 0.4)
  const conv80 = P ? [130, 512] : null
  // b4–b5 pieces
  const starO = A.p('srv4', 0.4) * (1 - A.p('forced', 0.4))
  const srvGlow = A.p('srv4', 0.5) * (1 - A.p('forced', 0.5))
  const fdGlow = A.p('client', 0.4) * (1 - A.p('forced', 0.5))
  const chip51 = A.p('client', 0.4)
  const diceRot = A.reduced ? 0 : 360 * A.p('picked', 0.7, 0, easeInOut)
  const lowerY = P ? [200, 234, 268] : [404, 446, 488]
  // b5 «checks … fooled»: a number-only gate in front of door 1 waves a non-web chip through because it says :80
  const fool = v.fool
  const gx = P ? 130 : 330, gy = d1.cy
  const gateO = A.p('checks', 0.4) * (1 - A.p('std5', 0.5))
  const gapF = A.since('checks') - A.since('fooled')
  const leg1 = A.p('checks', Number.isFinite(gapF) ? Math.max(0.8, gapF - 0.4) : 1.2, 0.3, easeInOut)
  const leg2 = A.p('fooled', 0.6, 0, easeInOut)
  const fStart = P ? [gx, fd[1] - 70] : [232, gy]
  const fStop = P ? [210, gy] : [440, gy]
  const fWait = gx
  const fChip = leg2 > 0 ? [mix(fWait, fStop[0], leg2), gy] : [mix(fStart[0], fWait, leg1), mix(fStart[1], gy, leg1)]
  const lowerX = P ? 270 : 290
  return (
    <g>
      {/* FrontDesk */}
      <g opacity={bO}>
        {fdGlow > 0.001 && <circle cx={fd[0]} cy={fd[1] - 4} r="44" fill="var(--warning)" opacity={0.3 * fdGlow} />}
        <Device type="pc" x={fd[0]} y={fd[1]} label={v.client} fs={P ? 19 : 20} t={t} reduced={A.reduced} />
        <Pill x={40} y={fd[1] - 54} text={v.tag11} s={19} anchor="start" c="var(--text-primary)" o={io(A, 'ch11', 'job')} />
        {chip51 > 0.001 && (
          <g opacity={chip51}>
            <Pill x={fd[0] - 14} y={fd[1] - 56} text={v.chips.client} s={19} c="var(--warning)" />
            <Dice x={fd[0] + 62} y={fd[1] - 60} rot={diceRot} />
          </g>
        )}
      </g>
      {/* the building */}
      <g opacity={bO}>
        {srvGlow > 0.001 && <rect x={G.x0 - 8} y={G.top - 8} width={G.x1 - G.x0 + 16} height={G.height(rows) + 16} rx="22" fill="var(--warning)" opacity={0.22 * srvGlow} />}
        <DoorBuilding P={P} y_top={yTop} rows={rows} doors={doors} name={B.name} addr={B.addr}>
          {roomO > 0.001 && (() => {
            const r1 = roomRect(0, 0), r2 = roomRect(1, 2)
            return (
              <g opacity={roomO}>
                <rect x={r1.x} y={r1.y} width={r1.w} height={r1.h} rx="8" fill={tint('var(--warning)', Math.round(10 + 30 * webLit))} stroke="var(--border)" strokeWidth="1.5" />
                <rect x={r2.x} y={r2.y} width={r2.w} height={r2.h} rx="8" fill={tint('var(--warning)', Math.round(10 + 30 * dnsLit))} stroke="var(--border)" strokeWidth="1.5" />
                <Txt x={r1.x + r1.w / 2} y={r1.y + r1.h / 2 + 7} s={19} w={800}>{B.rooms[0].name}</Txt>
                <Txt x={r2.x + r2.w / 2} y={r2.y + r2.h / 2 + 7} s={19} w={800}>{B.rooms[1].name}</Txt>
                {!P && grow > 0.001 && (() => { const r4 = roomRect(3, 3); return <g opacity={A.p('eightyeighty', 0.4, 0.5)}><rect x={r4.x} y={r4.y} width={r4.w} height={r4.h} rx="8" fill={tint('var(--warning)', 30)} stroke="var(--border)" strokeWidth="1.5" /><Txt x={r4.x + r4.w / 2} y={r4.y + r4.h / 2 + 7} s={19} w={800}>{B.doors[3].name}</Txt></g> })()}
              </g>
            )
          })()}
          {/* ≠ between doors 2 and 3 */}
          {(() => {
            const o = A.p('different', 0.4) * (1 - A.p('always', 0.5))
            if (o <= 0.001) return null
            const y = G.door(1).y1
            const x = P ? G.x0 - 18 : G.x0 + 162
            return <g opacity={o}><circle cx={x} cy={y} r="15" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.5" /><Txt x={x} y={y + 8} s={22} w={900} fill="var(--warning)">≠</Txt></g>
          })()}
          {/* ✓ on both web doors */}
          {[0, 3].map(i => i < Math.ceil(rows - 0.01) && <Check key={i} x={P ? G.x0 - 20 : G.x1 - 30} y={G.door(i).cy} s={0.75} o={A.p('same', 0.35, i ? 0.2 : 0) * (i === 3 ? grow : 1) * (P ? 1 - A.p('checks', 0.4) : 1)} />)}
          {/* handshake on door 1's plate */}
          <Icon kind="handshake" x={P ? G.x0 - 20 : d1.plateX + 104} y={P ? d1.cy : d1.cy} o={A.p('agree', 0.4) * (P ? 1 - A.p('same', 0.3) : 1)} />
        </DoorBuilding>
        {/* "fixed, famous" star badge beside door 1 */}
        {starO > 0.001 && (
          <g opacity={starO}>
            <Pill x={G.x0 - 14} y={d1.cy + 7} text={`★ ${v.star}`} s={19} anchor="end" c="var(--warning)" />
          </g>
        )}
        <Person x={P ? 262 : 522} y={P ? 482 : 356} o={A.p('admin', 0.4)} />
      </g>
      {/* chips: the letter (b0), GET and 200 OK (b1) */}
      {chip('letter', v.letter, false, 'var(--warning)')}
      {chip('asks', v.chips.get, false, 'var(--accent-blue)')}
      {chip('answers', v.chips.ok, true, 'var(--success)')}
      {/* "often mixed up": the frame the three word cards fill, its title tab on the frame's edge */}
      {(() => {
        const o = io(A, 'untangle', 'sentence')
        if (o <= 0.001) return null
        const F = P ? { x: 14, y: 30, w: 512, h: 218 } : { x: 28, y: 268, w: 524, h: 202 }
        const tabY = P ? F.y + F.h + 3 : F.y + 3
        return (
          <g opacity={o} data-obj="word frame">
            <rect x={F.x} y={F.y} width={F.w} height={F.h} rx="14" fill="none" stroke="var(--warning)" strokeWidth="2" strokeDasharray="8 6" opacity="0.8" />
            <Pill x={F.x + F.w - 16} y={tabY} text={v.mixup} s={19} anchor="end" c="var(--warning)" />
          </g>
        )
      })()}
      {/* the three word cards */}
      {cardsO > 0.001 && cards.map((c, i) => {
        const o = A.p(cardCue[i], 0.4) * cardsO
        if (o <= 0.001) return null
        const D = DC[i]
        const x0 = P ? 24 : 40, w = P ? 492 : 500
        const hl = i === 1 ? A.p('protocol', 0.4) * (1 - A.p('http', 0.6)) : 0
        const titleX = x0 + 16
        const contentX = P ? titleX + c.title.length * 19 * 0.55 + 22 : x0 + 130
        const l1 = cardText(i)
        return (
          <g key={i} opacity={o} data-obj={`${c.title} card`}>
            <rect x={x0} y={D.y} width={w} height={D.h} rx="10" fill="var(--surface)" stroke={hl > 0.5 ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={hl > 0.5 ? 3 : 2} />
            <Txt x={titleX} y={D.y + 30} s={20} w={900} anchor="start" fill="var(--purple-text)">{c.title}</Txt>
            {l1 && <Txt x={contentX} y={D.y + 30} s={19} w={700} anchor="start">{P ? `· ${l1}` : l1}</Txt>}
            {i === 1 && p2b && <Txt x={P ? titleX : contentX} y={D.y + 60} s={19} w={700} anchor="start">{p2b}</Txt>}
            {i === 1 && <Icon kind="reply" x={x0 + w - 30} y={D.y + 54} o={A.p('replies', 0.4)} />}
          </g>
        )
      })}
      {/* one sentence: web service · HTTP · TCP 80 */}
      {mO > 0.001 && (
        <g opacity={mO}>
          {A.p('tcp2', 0.3) > 0.001 && <rect x={mX + tcpAt * mS * MK - 5} y={mY - mS * 0.95} width={3 * mS * MK + 10} height={mS * 1.3} rx="7" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" opacity={A.p('tcp2', 0.3) * (1 - A.p('fiftythree', 0.6))} />}
          {[[0, merged.indexOf(' ·'), 'svc2'], [merged.indexOf(' ·'), tcpAt - 2, 'http2'], [tcpAt - 2, merged.length, 'e80s']].map(([a, z, cue]) => (
            <Txt key={cue} x={mX + (a + merged.slice(a, z).search(/\S/)) * mS * MK} y={mY} s={mS} w={800} anchor="start" mono o={0.35 + 0.65 * A.p(cue, 0.4)}>{merged.slice(a, z).trim()}</Txt>
          ))}
        </g>
      )}
      <Pill x={P ? 270 : 290} y={P ? 142 : 346} text={v.pill} s={19} c="var(--text-primary)" o={A.p('always', 0.4) * (P ? 1 : 1 - A.p('iana', 0.4))} />
      {/* IANA */}
      <Pill x={P ? 270 : 290} y={P ? 250 : 300} text={v.iana} s={19} c="var(--text-primary)" o={A.p('iana', 0.4) * (1 - A.p('pattern', 0.4))} />
      {/* the ranges strip */}
      {stripO > 0.001 && (
        <g opacity={stripO} data-obj="port ranges">
          <Txt x={P ? 500 : 900} y={P ? 566 : 364} s={19} w={700} anchor="end" fill="var(--text-secondary)" o={A.p('three', 0.4, 0.3) * labelsO}>{st.scale}</Txt>
          <rect x={SB.x0} y={SB.y} width={SB.x1 - SB.x0} height={SB.h} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 5" />
          {[0, 1, 2].map(i => {
            const f = A.p(segCue[i], 0.5)
            const rO = rangeO(i)
            return (
              <g key={i}>
                {f > 0.001 && <rect x={segX[i] + 2} y={SB.y + 2} width={(segX[i + 1] - segX[i] - 4) * f} height={SB.h - 4} rx="6" fill={tint(i === 2 ? 'var(--accent-blue)' : 'var(--text-secondary)', i === 0 ? 30 : i === 1 ? 18 : 24)} />}
                {i > 0 && <line x1={segX[i]} y1={SB.y - 4} x2={segX[i]} y2={SB.y + SB.h + 4} stroke={i === 1 && wk > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={i === 1 ? 2 + 2 * wk : 2} opacity={A.p(segCue[i - 1], 0.3)} />}
                <Txt x={(segX[i] + segX[i + 1]) / 2} y={SB.y - 12} s={19} w={800} o={f}>{st.segments[i].name}</Txt>
                {i === 0 && wk > 0.001 && (() => {
                  const cxr = (segX[0] + segX[1]) / 2, rw = st.segments[0].range.length * 19 * MK + 22
                  return <rect x={cxr - rw / 2} y={SB.y + SB.h + 6} width={rw} height={28} rx="8" fill={tint('var(--warning)', 22)} stroke="var(--warning)" strokeWidth="2" opacity={wk} />
                })()}
                <Txt x={(segX[i] + segX[i + 1]) / 2} y={SB.y + SB.h + 26} s={19} w={i === 0 && wk > 0.5 ? 800 : 700} mono fill={i === 0 && wk > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} o={rO}>{st.segments[i].range}</Txt>
                {i === 0 && <Burst x={(segX[0] + segX[1]) / 2} y={SB.y + SB.h + 20} s={A.since('wk1023')} r={22} reduced={A.reduced} />}
              </g>
            )
          })}
          {st.dots.map((d, k) => {
            const o = A.p(dotCue[k], 0.4)
            return o > 0.001 && <Pill key={k} x={dotX[k]} y={SB.y + SB.h / 2 + 7} text={d.n} s={19} c={k === 1 ? 'var(--warning)' : 'var(--text-primary)'} o={o} />
          })}
          {!P && <Pill x={dotX[1] + 52} y={SB.y + SB.h / 2 + 7} text={st.dots[1].alt} s={19} anchor="start" c="var(--warning)" o={A.p('ephemeral', 0.4)} />}
          {P && <Pill x={dotX[1]} y={SB.y + SB.h + 32} text={st.dots[1].alt} s={19} c="var(--warning)" o={A.p('pattern', 0.4, 0.4)} />}
          {tags.map((tg, k) => tg.o > 0.001 && <Txt key={k} x={tg.x} y={tagRowY} s={19} w={800} anchor={P ? 'start' : 'middle'} fill={k === 2 ? 'var(--text-secondary)' : 'var(--text-primary)'} o={tg.o * labelsO}>{tg.text}</Txt>)}
          <Txt x={P ? 270 : 420} y={P ? 196 + 0 : 364} s={19} w={800} fill="var(--text-secondary)" o={A.p('edges', 0.4) * (1 - A.p('pattern', 0.3))}>{`→ ${st.page}`}</Txt>
          {/* the conversation: 51544 ↔ door 1 */}
          {convP > 0.001 && convO > 0.001 && (
            <g opacity={convO}>
              {P
                ? <>
                    <PathArrow pts={[[segX[2] + 4, SB.y + SB.h + 6], [segX[2] + 4, conv80[1] - 6], [conv80[0] + 72, conv80[1] - 6]]} p={convP} dash="6 7" />
                    <Pill x={conv80[0]} y={conv80[1]} text="TCP 80 · web" s={19} c="var(--text-primary)" o={clamp(convP * 2 - 1)} />
                  </>
                : <PathArrow pts={[[dotX[1] - 34, SB.y - 4], [544, 330], [544, d1.cy + 12], [d1.enter[0] - 4, d1.cy + 12]]} p={convP} dash="6 7" />}
            </g>
          )}
        </g>
      )}
      {/* b5: convention, NGFW, the exam */}
      {fool && gateO > 0.001 && (
        <g opacity={gateO} data-obj="number check">
          <rect x={gx - 6} y={gy - 32} width="12" height="64" rx="4" fill="var(--text-secondary)" />
          <Pill x={P ? 144 : gx} y={P ? gy - 58 : gy + 62} text={fool.gate} s={19} c="var(--text-primary)" />
          {A.on('checks', 0.3) && <Pkt x={fChip[0]} y={fChip[1]} t={P ? fool.chipP : fool.chip} c="var(--warning)" o={A.p('checks', 0.3, 0.3)} />}
          <Check x={P ? gx - 36 : gx} y={P ? gy : gy - 50} s={0.75} o={A.p('fooled', 0.3, 0.3)} />
          <Burst x={P ? gx - 36 : gx} y={P ? gy : gy - 50} s={A.since('fooled') - 0.3} r={20} reduced={A.reduced} />
          <Magnifier x={fStop[0]} y={P ? gy + 46 : gy - 50} r={P ? 16 : 20} o={A.p('nextgeneration', 0.4, 0.3)} />
        </g>
      )}
      <Pill x={lowerX} y={lowerY[0]} text={v.convention} s={19} c="var(--warning)" o={A.p('convention', 0.4)} />
      <Pill x={lowerX} y={lowerY[1]} text={v.ngfw} s={19} c="var(--text-primary)" o={A.p('nextgeneration', 0.4)} />
      <Pill x={lowerX} y={lowerY[2]} text={v.exam} s={19} c="var(--accent-blue)" o={A.p('std5', 0.4)} />
    </g>
  )
}

// ====================================================================================================================
// pair-rule (P1-6)
// ====================================================================================================================
function PairRule({ A, P, scene }) {
  const v = scene.visual
  const L = hfLayout(P, v.fields)
  const idx = k => v.fields.findIndex(f => f.k === k)
  const rowOf = k => L.row(idx(k))
  // the table: dims to 15% under the rule card (desktop); on phones it fades on «firewall» and the mini table takes over
  const tableO = P ? 1 - A.p('firewall', 0.4) : 1 - 0.85 * A.p('allow', 0.5)
  const c1x = L.colX[0], c2x = L.colX[1]
  // b1: the socket outlines
  const sock = [['sa', 'sp', 'socket'], ['da', 'dp', 'sockets']]
  const sockO = A.b >= 3 ? 1 - A.p('allow', 0.4) : 1
  // b1: the guess
  const qO = k => A.p(k, 0.35) * (1 - A.p('swaps', 0.3))
  // b2
  const was = v.cols[1].was
  const chipO = A.p('worked', 0.4) * (1 - A.p('eleven', 0.4))
  const labO = A.p('eleven', 0.4) * (1 - A.p('lock', 0.4))
  // b3–b4: the rule card
  const R = v.rule
  const cardO = A.p('allow', 0.5)
  const K = P ? { x: 24, y: 320, w: 492, h: 320, tx: 44, l1: 364, l2: 400, s: 19, lane: 516, laneX: [44, 496], gate: 270, line2: 606 }
    : { x: 120, y: 170, w: 720, h: 260, tx: 150, l1: 222, l2: 264, s: 24, lane: 354, laneX: [170, 790], gate: 480, line2: 404 }
  const cw = K.s * MK
  // the reply lane (b4): run 1 (stateful) passes; run 2 (stateless) waits at the gate until rule line 2 exists
  const laneO = A.p('replies', 0.4)
  const run1 = A.p('replies', 1.6, 0, easeInOut)
  const pass1 = A.p('reply', 0.9, 0, easeInOut)
  const run2 = A.p('stateless', 1.4, 0.4, easeInOut)
  const pass2 = A.p('second', 0.9, 1.4, easeInOut)
  const xR = K.laneX[1] - 40, xG = K.gate + 70, xL = K.laneX[0] + 70
  let chipX = null
  if (A.on('stateless', 0.4)) chipX = pass2 > 0 ? mix(xG, xL, pass2) : mix(xR, xG, run2)
  else if (A.on('replies')) chipX = pass1 > 0 ? mix(xG, xL, pass1) : mix(xR, xG, run1)
  const chipFade = A.on('stateless') && !A.on('stateless', 0.4) ? 1 - A.p('stateless', 0.3) : 1
  const leftT = A.p('stateful', 0.4) * (1 - 0.6 * A.p('stateless', 0.4))
  const rightT = A.p('stateless', 0.4)
  const memO = A.p('remembers', 0.4) * (1 - A.p('stateless', 0.4))
  const ok1 = A.p('automatically', 0.3) * (1 - A.p('stateless', 0.3))
  const ok2 = A.p('second', 0.3, 2.3)
  // b2: the two port numbers fly into the reply's rows on «swaps» and land on «forty-three» (desktop: column 1 → column 2;
  // phone: within the one column), crossing on the way in the empty lane right of the values
  const gapS = A.since('swaps') - A.since('fortythree')
  const flyT = Number.isFinite(gapS) ? Math.max(0.9, gapS - 0.1) : 1.4
  const flyK = A.p('swaps', flyT, 0.1, easeInOut)
  const flyO = A.on('swaps', 0.1) ? 1 - A.p('fortythree', 0.25) : 0
  const yS = rowOf('sp').valY, yD = rowOf('dp').valY
  const fx0 = c1x + 12, fx1 = c2x + 12
  const lane = P ? [416, 456] : [478, 528]
  const flights = [
    { t: v.cols[0].vals.dp, pts: [[fx0, yD], [lane[0], yD], [lane[1], yS], [fx1, yS]] },
    { t: v.cols[0].vals.sp, pts: [[fx0, yS], [lane[0], yS], [lane[1], yD], [fx1, yD]] },
  ]
  return (
    <g>
      <g opacity={tableO}>
        {P && sock.map(([a, z, cue], i) => {
          const o = A.p(cue, 0.4) * (1 - A.p('swaps', 0.4))
          if (o <= 0.001) return null
          const ra = rowOf(a), rz = rowOf(z)
          return <rect key={i} x={ra.x - 6} y={ra.y - 5} width={ra.w + 12} height={rz.y + rz.h - ra.y + 10} rx="14" fill={tint('var(--accent-blue)', 30)} stroke="var(--accent-blue)" strokeWidth="2" opacity={o} />
        })}
        <HeaderFields A={A} P={P} scene={scene} />
        <Txt x={L.lx} y={P ? 98 : 102} s={19} w={700} anchor="start" fill="var(--text-secondary)" o={A.p('https', 0.4)}>{v.sub}</Txt>
        {/* sockets */}
        {sock.map(([a, z, cue], i) => {
          const o = A.p(cue, 0.4) * sockO * (P ? 1 - A.p('swaps', 0.4) : 1)
          if (o <= 0.001) return null
          const ra = rowOf(a), rz = rowOf(z)
          if (P) return <Pill key={i} x={510} y={ra.valY} text={v.socket} s={19} anchor="end" c="var(--accent-blue)" o={o} />
          return (
            <g key={i} opacity={o}>
              <rect x={c1x + 2} y={ra.y + 2} width={306} height={rz.y + rz.h - ra.y - 4} rx="12" fill="none" stroke="var(--accent-blue)" strokeWidth="2.5" />
              <Pill x={c1x + 300} y={(ra.y + ra.h + rz.y) / 2 + 6} text={v.socket} s={19} anchor="end" c="var(--accent-blue)" />
            </g>
          )
        })}
        {/* the guess */}
        {!P && <Icon kind="think" x={c2x + 110} y={L.top - 26} o={A.p('think', 0.4) * (1 - A.p('swaps', 0.3))} />}
        {P && <Pill x={510} y={L.top - 22} text={v.guess.header} s={19} anchor="end" c="var(--text-primary)" o={A.p('answers', 0.4) * (1 - A.p('swaps', 0.3))} />}
        {P && <Icon kind="think" x={380} y={L.top - 30} o={A.p('think', 0.4) * (1 - A.p('swaps', 0.3))} />}
        {[['sp', 'qs'], ['dp', 'qd']].map(([k, cue]) => {
          const r = rowOf(k), o = qO(cue)
          if (o <= 0.001) return null
          return P
            ? <Pill key={k} x={512} y={r.valY} text={v.guess.phone} s={19} anchor="end" c="var(--warning)" o={o} />
            : <Qmark key={k} x={c2x + 60} y={r.y + r.h / 2} s={0.65} o={o} />
        })}
        {/* b2: pops on landing, the desktop "was" notes */}
        {!P && <Burst x={c2x + 34} y={rowOf('sp').y + rowOf('sp').h / 2} s={A.since('fortythree')} r={20} reduced={A.reduced} />}
        {!P && <Burst x={c2x + 50} y={rowOf('dp').y + rowOf('dp').h / 2} s={A.since('back')} r={20} reduced={A.reduced} />}
        {!P && ['sp', 'dp'].map(k => <Txt key={k} x={c2x + 280 - 40} y={rowOf(k).valY} s={18} w={700} anchor="end" fill="var(--text-secondary)" o={A.p('waiting', 0.4)}>{was[k]}</Txt>)}
        {/* b3: the one you know, the random one */}
        {!P && (() => {
          const r = rowOf('dp'), o = A.p('advance', 0.4)
          return o > 0.001 && <rect x={c1x + 4} y={r.y + 6} width={3 * L.sz * MK + 18} height={r.h - 12} rx="8" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={o} />
        })()}
        {!P && (() => {
          const r = rowOf('sp'), o = A.p('random', 0.4)
          return o > 0.001 && <g opacity={o}><rect x={c1x + 4} y={r.y + 6} width={5 * L.sz * MK + 18} height={r.h - 12} rx="8" fill="none" stroke="var(--warning)" strokeWidth="2.5" /><Dice x={c1x + 5 * L.sz * MK + 44} y={r.y + r.h / 2} rot={A.reduced ? 0 : 360 * A.p('random', 0.7, 0, easeInOut)} /></g>
        })()}
      </g>
      {flyO > 0.001 && flights.map((f, i) => {
        const pp = partial(f.pts, flyK)
        const [x, y] = pp[pp.length - 1]
        return <Txt key={i} x={x} y={y} s={L.sz} w={900} anchor="start" mono fill="var(--warning)" o={flyO}>{f.t}</Txt>
      })}
      {/* b2: who answers whom? → Lab 11 */}
      {chipO > 0.001 && (
        <g opacity={chipO}>
          <Pill x={P ? 270 : 480} y={P ? 548 : 476} text={v.chip} s={19} c="var(--text-primary)" />
          <Check x={P ? 270 + 120 : 480 + 122} y={P ? 541 : 469} s={0.7} o={A.p('whom', 0.3)} />
        </g>
      )}
      <LabStrip P={P} y={P ? 600 : 452} lab={v.lab.lab} text={v.lab.text} o={labO} p={A.p('eleven', 0.8, 0, lin)}
        items={[{ dev: 'server', o: A.p('records', 0.4) }, { glyph: 'swap', o: A.p('eleven', 0.4, 0.6), rot: A.reduced ? 0 : 180 * A.p('swap2', 0.6, 0, easeInOut) }]} />
      {/* b3: a small firewall beside the table */}
      {!P && <g opacity={A.p('firewall', 0.4) * (1 - A.p('allow', 0.4))}><KIT.Firewall x={872} y={88} label="" /></g>}
      {/* phone b3: the two-row mini table */}
      {P && (() => {
        const o = A.p('firewall', 0.4, 0.2)
        if (o <= 0.001) return null
        return [<Txt key="cap" x={L.lx} y={60} s={24} w={900} anchor="start" o={o}>{v.caption}</Txt>, ...v.phoneMini.map(([lab, val], i) => {
          const r = L.row(i)
          const ring = i === 0 ? A.p('advance', 0.4) : A.p('random', 0.4)
          return (
            <g key={i} opacity={o}>
              <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="10" fill={i === 1 && ring > 0.5 ? tint('var(--warning)', 16) : 'var(--surface)'} stroke={ring > 0.5 ? (i ? 'var(--warning)' : 'var(--text-primary)') : 'var(--border)'} strokeWidth={ring > 0.5 ? 2.5 : 1.5} />
              <Txt x={L.lx + 4} y={r.valY} s={19} w={800} anchor="start">{lab}</Txt>
              <Txt x={c1x + 12} y={r.valY} s={19} w={800} anchor="start" mono>{val}</Txt>
              {i === 1 && <Dice x={496} y={r.y + r.h / 2} rot={A.reduced ? 0 : 360 * A.p('random', 0.7, 0, easeInOut)} o={ring} />}
            </g>
          )
        })]
      })()}
      {/* the rule card */}
      {cardO > 0.001 && (
        <Card x={K.x} y={K.y} w={K.w} h={K.h} o={cardO} obj="rule card">
          <RuleLine x={K.tx} y={K.l1} s={K.s} text={typed(R.line1, A.p('allow', 1.0, 0.2, lin))} glowSpan={[10, 12]} glow={A.p('to3', 0.3)} />
          <RuleLine x={K.tx} y={K.l2} s={K.s - 2} text={R.struck} o={A.p('not', 0.4)} strikeSpan={[0, R.struck.length]} strike={A.p('not', 0.5, 0.3)} />
          {laneO > 0.001 && (
            <g opacity={laneO}>
              <line x1={K.laneX[0]} y1={K.lane} x2={K.laneX[1]} y2={K.lane} stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="8 7" />
              <rect x={K.gate - 6} y={K.lane - 26} width="12" height="52" rx="4" fill="var(--text-secondary)" />
              {/* tags at the lane's ends */}
              {P
                ? <>
                    <Txt x={K.laneX[0]} y={K.lane - 50} s={19} w={800} anchor="start" o={leftT}>stateful</Txt>
                    <Txt x={K.laneX[0]} y={K.lane - 28} s={19} w={700} anchor="start" fill="var(--text-secondary)" o={leftT}>(1.2)</Txt>
                    <Txt x={K.laneX[1]} y={K.lane - 50} s={19} w={800} anchor="end" o={rightT}>stateless filter</Txt>
                    <Txt x={K.laneX[1]} y={K.lane - 28} s={19} w={700} anchor="end" fill="var(--text-secondary)" o={rightT}>1.3 security list</Txt>
                  </>
                : <>
                    <Txt x={K.laneX[0] + 70} y={K.lane - 26} s={19} w={800} o={leftT}>{v.lane.left}</Txt>
                    <Txt x={K.laneX[1] - 100} y={K.lane - 48} s={19} w={800} o={rightT}>stateless filter</Txt>
                    <Txt x={K.laneX[1] - 100} y={K.lane - 26} s={19} w={700} fill="var(--text-secondary)" o={rightT}>1.3 security list</Txt>
                  </>}
              <Icon kind="memory" x={K.gate} y={K.lane - 44} o={memO} />
              {chipX != null && <Pkt x={chipX} y={K.lane} t={v.lane.chip} c="var(--success)" o={chipFade} />}
              <Check x={xL + 84} y={K.lane} s={0.7} o={Math.max(ok1, ok2)} />
              <Burst x={xL + 84} y={K.lane} s={A.since('automatically')} r={18} reduced={A.reduced} />
            </g>
          )}
          <RuleLine x={K.tx} y={K.line2} s={K.s - (P ? 0 : 2)} text={typed(R.line2, A.p('second', 1.2, 0, lin))} />
        </Card>
      )}
    </g>
  )
}

// ====================================================================================================================
// log-read (P1-7 ticket, P1-16 log-final)
// ====================================================================================================================
function LogRead(props) {
  return props.scene.visual.mode === 'final' ? <LogFinal {...props} /> : <LogTicket {...props} />
}

function LogTicket({ A, P, scene }) {
  const v = scene.visual, t = A.t
  const e = v.entries[0]
  const text = entryText(e)
  const logY = P ? 40 : 120
  const Lg = logLayout(P, { y: logY })
  const lines = logPhoneLines(text)
  // the composed CLOSED shot (dims the stage)
  const tkW = P ? 292 : 300, tkH = 108
  const home = P ? [24, 600, 0.42] : [40, 402, 1]
  const shot = ticketShot({ P, home, k: A.p('closed', 0.9, 0, easeInOut), w: tkW, h: tkH, zoom: P ? 1.55 : 1.35, center: P ? [270, 440] : [720, 356] })
  const dimAll = shot.dim
  const tenLift = A.p('ten', 0.4)
  const decoDim = mix(dimAll, 1, tenLift)
  // log: glow, magnifier, colons
  const entry = {
    text, lines, glow: Math.max(bump(A.since('log'), 1.0), 0.6 * bump(A.since('ten'), 0.9)),
    marks: [
      { sub: ':', nth: 0, kind: 'ring', o: bump(A.since('colon'), 1.0) },
      { sub: ':', nth: 1, kind: 'ring', o: bump(A.since('colon'), 1.0) },
      { sub: e.action, kind: 'ring', o: A.p('deny', 0.3) * (1 - A.p('rule', 0.4)), c: 'var(--text-primary)' },
      { sub: e.src.split(':')[1], kind: 'hl', o: A.p('tmp', 0.4) },
      { sub: e.dst.split(':')[1], nth: P ? 0 : 0, kind: 'under', o: A.p('fortythree', 0.3), c: 'var(--text-primary)' },
    ],
  }
  const srcIp = e.src.split(':')[0]
  const brackets = P
    ? [
        { sub: srcIp, line: 1, label: v.brackets.src, o: A.p('frontdesk', 0.35), p: A.p('frontdesk', 0.4) },
        { sub: e.dst, line: 2, label: A.on('fortythree') ? v.brackets.port : v.brackets.dst, o: A.p('booking', 0.35), p: A.p('booking', 0.4) },
      ]
    : [
        { sub: e.src, label: v.brackets.src, o: A.p('frontdesk', 0.35), p: A.p('frontdesk', 0.4) },
        { sub: e.dst, label: v.brackets.dst, o: A.p('booking', 0.35), p: A.p('booking', 0.4) },
      ]
  const magX = P ? mix(60, 220, A.p('tech', 1.4, 0, easeInOut)) : mix(90, 640, A.p('tech', 1.6, 0, easeInOut))
  const magO = A.p('tech', 0.3) * (1 - A.p('colon', 0.4))
  // the "temporary" tag on 51544
  const tmpSpan = logSpanX(P, Lg, { text, lines }, { sub: e.src.split(':')[1] })
  // decode slot
  const D = P ? { x: 24, y: 150, w: 492, h: 150, rows: [186, 230, 274], tx: 40 } : { x: 40, y: 236, w: 470, h: 146, rows: [272, 314, 356], tx: 56 }
  const dec = v.decode
  const rowsT = [
    A.on('client') ? typed(dec.who, A.p('client', 0.8, 0, lin)) : 'Who ?',
    A.on('secure') ? typed(dec.what, A.p('secure', 0.8, 0, lin)) : 'What ?',
    A.on('implicit') ? typed(dec.why, A.p('implicit', 0.9, 0, lin)) : A.on('dropped') ? typed(dec.whyQ, A.p('dropped', 0.6, 0, lin)) : 'Why ?',
  ]
  const rowDone = [A.p('client', 0.3), A.p('secure', 0.3), A.p('implicit', 0.3)]
  const rowGlow = bump(A.since('ten'), 1.2) * 0 + A.p('ten', 0.4)
  // policy card
  const K = P
    ? { x: 24, y: 316, w: 492, h: 204, title: [40, 344], badge: [500, 342], row: [36, 356, 468, 36], tx: 48, s: 19, tag: [40, 420], tag2: [40, 444], lane: 458, laneX: [60, 480], deny: [36, 476, 468, 34] }
    : { x: 536, y: 250, w: 384, h: 230, title: [552, 278], badge: [904, 276], row: [546, 294, 364, 36], tx: 556, s: 18, tag: [552, 352], tag2: [552, 374], lane: 398, laneX: [570, 880], deny: [546, 430, 364, 34] }
  const cwR = K.s * MK
  const rowY = K.row[1] + K.row[3] / 2 + 7
  const P0 = v.policy
  // b3 rewrite: "Allow TCP from source port 443" → "Allow TCP to port 443" → "Allow TCP to 10.20.1.10 port 443"
  const toIn = A.p('to3', 0.45, 0, backOut)
  const ipIn = A.p('allow3', 0.6, 0, easeInOut)
  const oldO = 1 - A.p('to3', 0.3)
  // chips on the lane (b2)
  const replyK = A.p('replies', 1.2, 0, easeInOut)
  const replyO = A.on('replies') ? 1 - A.p('stateless', 0.4) : 0
  const reqK = A.p('request', 1.4, 0, easeInOut)
  const reqDrop = A.p('drops', 0.6, 0, easeInOut)
  const reqO = A.on('request') ? 1 - A.p('fix', 0.4) : 0
  const laneMid = mix(K.laneX[0], K.laneX[1], 0.55)
  const denyY = K.deny[1] + K.deny[3] / 2
  const tagStateless = A.p('stateless', 0.4) * (1 - A.p('stateful', 0.4))
  const tagStateful = A.p('stateful', 0.4)
  return (
    <g>
      <g opacity={dimAll}>
        {/* the log */}
        <LogLines P={P} y={logY} entries={[entry]} brackets={brackets} />
        {!P && <Txt x={(Lg.cx(text.indexOf(e.dst)) + Lg.cx(text.indexOf(e.dst) + e.dst.length)) / 2} y={Lg.base(0) + 68} s={19} w={800} o={A.p('fortythree', 0.4)}>{v.brackets.port}</Txt>}
        {!P && <g transform={`translate(${(Lg.cx(text.indexOf(e.dst)) + Lg.cx(text.indexOf(e.dst) + e.dst.length)) / 2 + 76} ${Lg.base(0) + 62})`}><Icon kind="lock" x={0} y={0} o={A.p('secure', 0.4)} /></g>}
        {P && <Icon kind="lock" x={490} y={Lg.base(0, 2) - 7} o={A.p('secure', 0.4)} />}
        {tmpSpan && (
          <g opacity={A.p('tmp', 0.4)}>
            {P
              ? <Pill x={280} y={Lg.base(0, 0)} text={v.brackets.tmp} s={19} anchor="start" c="var(--warning)" />
              : <Pill x={(tmpSpan.x0 + tmpSpan.x1) / 2} y={logY - 14} text={v.brackets.tmp} s={19} c="var(--warning)" />}
          </g>
        )}
        <Magnifier x={magX} y={P ? Lg.base(0, 1) - 6 : Lg.base(0) - 8} o={magO} />
      </g>
      <g opacity={decoDim}>
        <Stopwatch x={P ? 430 : 826} y={P ? logY + 20 : logY + 36} text={A.on('ten') ? `${v.stopwatch} ✓` : v.stopwatch} glow={A.p('ten', 0.4)} />
        {/* decode slot */}
        <Card x={D.x} y={D.y} w={D.w} h={D.h} glow={rowGlow} obj="decode">
          {rowsT.map((r, i) => {
            const done = rowDone[i]
            const [head, ...rest] = r.split(' ')
            return (
              <g key={i}>
                <Txt x={D.tx} y={D.rows[i]} s={19} w={900} anchor="start" fill="var(--purple-text)">{head}</Txt>
                <Txt x={D.tx + (P ? 62 : 62)} y={D.rows[i]} s={19} w={done > 0.5 ? 800 : 700} anchor="start" fill={done > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'}>{rest.join(' ')}</Txt>
              </g>
            )
          })}
        </Card>
      </g>
      <g opacity={dimAll}>
        {/* the policy card */}
        <Card x={K.x} y={K.y} w={K.w} h={K.h} obj="policy" glow={0}>
          <Txt x={K.title[0]} y={K.title[1]} s={20} w={900} anchor="start">{P0.title}</Txt>
          <Pill x={K.badge[0]} y={K.badge[1]} text={v.tags.only} s={19} anchor="end" c="var(--warning)" o={A.p('only2', 0.4) * (1 - A.p('fix', 0.4))} />
          {(() => {
            const glow = Math.max(A.p('rule', 0.4) * (1 - A.p('source', 0.4)), bump(A.since('fix'), 1.0))
            const nm = A.p('match', 0.4) * (1 - A.p('fix', 0.4))
            const [rx, ry, rw, rh] = K.row
            return (
              <g>
                {glow > 0.001 && <rect x={rx - 4} y={ry - 4} width={rw + 8} height={rh + 8} rx="9" fill="var(--warning)" opacity={0.28 * glow} />}
                <rect x={rx} y={ry} width={rw} height={rh} rx="7" fill="none" stroke={nm > 0.5 ? 'var(--text-secondary)' : 'var(--border)'} strokeWidth={nm > 0.5 ? 2.5 : 1.5} strokeDasharray={nm > 0.5 ? '7 5' : undefined} />
              </g>
            )
          })()}
          {/* the rule text, rewritten in b3 */}
          <RuleLine x={K.tx} y={rowY} s={K.s} text={P0.rule} o={oldO} strikeSpan={[10, 21]} strike={A.p('word', 0.5)} glowSpan={[10, 26]} glow={0} />
          {(() => {
            const o = A.p('source', 0.4) * (1 - A.p('word', 0.4))
            return o > 0.001 && <rect x={K.tx + 10 * cwR - 4} y={rowY - K.s * 0.9} width={16 * cwR + 8} height={K.s * 1.25} rx="5" fill="none" stroke="var(--warning)" strokeWidth="2.5" opacity={o} />
          })()}
          {A.on('to3') && (
            <g>
              <Txt x={K.tx} y={rowY} s={K.s} w={700} anchor="start" mono>{'Allow TCP '}</Txt>
              <g opacity={toIn} transform={`translate(0 ${-18 * (1 - clamp(toIn))})`}>
                {A.p('to3', 0.3) > 0 && <rect x={K.tx + 10 * cwR - 3} y={rowY - K.s * 0.9} width={2 * cwR + 6} height={K.s * 1.25} rx="5" fill="var(--success)" opacity={0.3 * (1 - A.p('allow3', 0.8, 0.4))} />}
                <Txt x={K.tx + 10 * cwR} y={rowY} s={K.s} w={800} anchor="start" mono>to</Txt>
              </g>
              <Txt x={K.tx + mix(13, 24, ipIn) * cwR} y={rowY} s={K.s} w={700} anchor="start" mono>port 443</Txt>
              <Txt x={K.tx + 13 * cwR} y={rowY} s={K.s} w={800} anchor="start" mono o={A.p('allow3', 0.3, 0.5)}>10.20.1.10</Txt>
            </g>
          )}
          {/* tags under the row */}
          <Txt x={K.tag[0]} y={K.tag[1]} s={K.s} w={800} anchor="start" fill="var(--warning)" o={tagStateless}>{v.tags.stateless}</Txt>
          {tagStateful > 0.001 && (
            <g opacity={tagStateful}>
              <Txt x={K.tag[0]} y={K.tag[1]} s={K.s} w={800} anchor="start">stateful (1.2): replies allowed</Txt>
              <Txt x={K.tag2[0]} y={K.tag2[1]} s={K.s} w={800} anchor="start">automatically</Txt>
              <Check x={K.tag2[0] + 'automatically'.length * K.s * 0.55 + 24} y={K.tag2[1] - 6} s={0.62} />
            </g>
          )}
          {/* the implicit deny row */}
          {(() => {
            const o = A.p('implicit', 0.4)
            const [rx, ry, rw, rh] = K.deny
            return o > 0.001 && (
              <g opacity={o}>
                <rect x={rx} y={ry} width={rw} height={rh} rx="7" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 5" />
                <Txt x={K.tx} y={ry + rh / 2 + 7} s={K.s} w={700} anchor="start" mono fill="var(--text-secondary)">{P0.deny}</Txt>
              </g>
            )
          })()}
        </Card>
        {/* chips: the reply passes, the request falls to the implicit deny */}
        {replyO > 0.001 && (
          <g opacity={replyO}>
            <Pkt x={mix(K.laneX[0], K.laneX[1], replyK)} y={K.lane} t={v.chips.reply} c="var(--success)" />
            <Check x={K.laneX[1] + (P ? 0 : 6)} y={K.lane - (P ? 30 : 0)} s={0.62} o={A.p('replies', 0.3, 1.2)} />
          </g>
        )}
        {reqO > 0.001 && (
          <g opacity={reqO}>
            <Pkt x={mix(mix(K.laneX[0], laneMid, reqK), K.laneX[1] - 60, reqDrop)} y={mix(K.lane, denyY, reqDrop)} t={v.chips.request} c="var(--warning)" o={1 - A.p('drops', 0.3, 0.45)} />
            <Txt x={laneMid + 84} y={K.lane + 7} s={19} w={800} anchor="start" fill="var(--text-secondary)" o={A.p('match', 0.4) * (1 - A.p('drops', 0.3))}>{v.tags.noMatch}</Txt>
            <XBadge x={K.laneX[1] - 4} y={denyY} s={0.7} o={A.p('drops', 0.3, 0.5)} />
          </g>
        )}
      </g>
      {/* the ticket: a chip on phones, a card on desktop; CLOSED is the composed payoff */}
      {P && !A.on('closed') && <Pill x={24} y={622} text="Ticket · booking site won’t load" s={19} anchor="start" c="var(--warning)" />}
      {(!P || A.on('closed')) && (
        <TicketCard x={shot.x} y={shot.y} s={shot.s} P={P} title="Ticket · 9:05" lines={['Front desk can’t load', 'the booking site']} w={tkW} h={tkH} stamp={A.p('closed', 0.35, 0.55)} stampX={tkW * 0.62} stampY={tkH + 22} />
      )}
    </g>
  )
}

function LogFinal({ A, P, scene }) {
  const v = scene.visual, b = A.b, t = A.t
  const E = v.entries
  const texts = E.map(entryText)
  const active = b >= 1 && b <= 4 ? b : b === 0 ? 0 : -1
  const lcue = ['finish', 'l1', 'l2', 'l3', 'l4']
  // beat-local helpers: decode pieces of entry k show while k is active
  // the decode band is never empty: the previous line's words dim on the new line's cue and leave only as the new
  // line's first band word arrives (desktop: its first bracket label; phone: its band row)
  const firstD = ['read', 'stranger', 'fortyfive', 'temporary', 'examroom', 'look']
  const actO = k => (b === k ? (k === 0 ? 1 : A.p(lcue[k], 0.35)) : b === k + 1 ? (1 - 0.6 * A.p(lcue[b] || 'look', 0.35)) * (1 - A.p(firstD[b], 0.2)) : 0)
  const verdict = [
    { text: 'allowed', tone: 'ok', cue: 'finish' },
    { text: E[1].verdict, tone: 'blocked', cue: 'denied' },
    { text: E[2].verdict, tone: 'blocked', cue: 'good' },
    { text: E[3].verdict, tone: 'ok', cue: 'allowed' },
    { text: E[4].verdict, tone: 'blocked', cue: 'blocks' },
  ]
  const vO = k => A.p(verdict[k].cue, 0.35)
  const look = bump(A.since('look'), 0.9)
  const glowTurn = k => bump(A.since('log') - k * 0.35, 0.6)
  // entries appear: 0 from frame 1, 1–4 type on «four»
  const entryO = k => (k === 0 ? 1 : A.p('four', 0.3, (k - 1) * 0.3))
  const entryTyped = k => (k === 0 ? 1 : A.p('four', 0.4, (k - 1) * 0.3, lin))
  if (!P) {
    const logY = 78, pitch = 60
    const Lg = logLayout(false, { y: logY, pitch })
    const spanX = (k, sp) => logSpanX(false, Lg, { text: texts[k] }, sp)
    const entries = E.map((e, k) => ({
      text: texts[k], o: entryO(k), typed: entryTyped(k),
      glow: Math.max(k === active ? 0.55 * actO(k) : 0, k === 0 ? bump(A.since('finish'), 1.2) : 0, glowTurn(k)),
    }))
    // brackets (bracket lines only; their words sit in the decode band, x-aligned under the span)
    const br = []
    const lab = []
    const add = (k, sub, text, cue, row = 0, extra) => {
      const o = A.p(cue, 0.35, 0.15) * actO(k)
      br.push({ entry: k, sub, o, p: A.p(cue, 0.4, 0.15) })
      const r = spanX(k, { sub })
      if (r && text) lab.push({ x: (r.x0 + r.x1) / 2, row, text, o, extra })
    }
    const ip = s => s.split(':')[0], port = s => ':' + s.split(':')[1]
    add(1, ip(E[1].src), E[1].brackets.src, 'stranger')
    add(1, ip(E[1].dst), E[1].brackets.dst, 'inet')
    add(1, port(E[1].dst), E[1].brackets.port, 'thirtythree', 1)
    add(2, port(E[2].dst), A.on('fold2') ? E[2].brackets.win : E[2].brackets.port, 'fortyfive', 1)
    add(3, port(E[3].src), E[3].brackets.src, 'temporary')
    add(3, port(E[3].dst), E[3].brackets.port, 'fiftythree', 1)
    add(4, ip(E[4].src), E[4].brackets.src, 'examroom')
    add(4, port(E[4].dst), E[4].brackets.port, 'twentythree', 1)
    const bandY = [457, 501]
    const BS = 24
    const slotX = 714
    const xBad = k => {
      const r = spanX(k, { sub: port(E[k].dst) })
      return r ? (r.x0 + r.x1) / 2 : 0
    }
    // icons in the band (row 2, right of the port label)
    const iconAt = (k, dx) => xBad(k) + dx
    const ipSpan = spanX(3, { sub: '1.1.1.1' })
    const exSpan = spanX(4, { sub: ip(E[4].src) })
    const bandClear = 1 - A.p('look', 0.4)
    const trayO = A.p('name', 0.3)
    const ports = v.tray.ports
    const cwid = n => n.length * 19 * MK + 18
    const chips = ports.map((n, i) => ({ n, w: cwid(n), x: 60 + ports.slice(0, i).reduce((a, m) => a + cwid(m) + 8, 0) }))
    return (
      <g>
        <LogLines P={false} y={logY} pitch={pitch} entries={entries} brackets={br} />
        {/* b0: line 1 is the ticket's fix */}
        <Pill x={60} y={54} text={v.fixedTag} s={19} anchor="start" c="var(--success)" o={A.p('finish', 0.4, 0.4) * actO(0)} />
        <Burst x={60 + v.fixedTag.length * 19 * 0.56 + 14} y={50} s={A.since('finish') - 0.4} r={18} up reduced={A.reduced} />
        {/* the decode slot per entry, at the entry's right end */}
        {E.map((e, k) => {
          const by = Lg.base(k)
          const slotO = k === 0 ? 1 : A.p('four', 0.3, 0.2 + (k - 1) * 0.3)
          const vo = vO(k)
          const pul = look
          if (slotO <= 0.001) return null
          return (
            <g key={k} opacity={slotO}>
              {pul > 0.001 && <rect x={slotX - 6} y={by - 30} width={210} height={40} rx="10" fill="var(--warning)" opacity={0.28 * pul} />}
              <rect x={slotX} y={by - 26} width={203} height={34} rx="8" fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray={vo > 0.5 ? undefined : '6 5'} />
              {verdict[k].tone === 'ok'
                ? <Check x={slotX + 17} y={by - 9} s={0.62} o={vo} />
                : <XBadge x={slotX + 17} y={by - 9} s={0.62} o={vo} tone="neutral" />}
              <Txt x={slotX + 33} y={by - 2} s={19} w={800} anchor="start" o={vo}>{verdict[k].text}</Txt>
            </g>
          )
        })}
        {/* «Good.» on line two's verdict, clear of its text */}
        <Check x={slotX + 192} y={Lg.base(2) - 9} s={0.55} o={b === 2 ? A.p('good', 0.3, 0.3) : b > 2 ? 1 : 0} />
        {/* the decode band */}
        <g opacity={bandClear * A.p('read', 0.4)}>
          <rect x={40} y={416} width={880} height={100} rx="10" fill="none" stroke="var(--border)" strokeWidth="1.5" opacity={0.8} />
          {lab.map((l, i) => l.o > 0.001 && <Txt key={i} x={l.x} y={bandY[l.row]} s={BS} w={800} o={l.o}>{l.text}</Txt>)}
          {/* entry 0 (the fixed booking line), until line one's first label */}
          <Txt x={60} y={bandY[0]} s={BS} w={800} anchor="start" o={A.p('read', 0.4) * actO(0)}>{v.band0}</Txt>
          {/* entry 1: someone knocking */}
          <Icon kind="knock" x={iconAt(1, 102)} y={bandY[1] - 8} s={1.2} o={A.p('knocking', 0.4) * actO(1)} />
          {/* entry 2: padlock or folder? */}
          {(b === 2 || b === 3) && (() => {
            const pq = A.p('padlock', 0.35), fw = A.p('fold2', 0.4)
            const x = iconAt(2, 94)
            return (
              <g opacity={actO(2)}>
                <Icon kind="lock" x={x} y={bandY[1] - 9} s={1.2} o={pq * (1 - fw)} />
                <Txt x={x + 36} y={bandY[1]} s={22} w={800} o={pq * (1 - fw)}>or</Txt>
                <Icon kind="folder" x={x + 72 - 72 * fw} y={bandY[1] - 9} s={1.2} o={pq} />
                <Icon kind="worm" x={x + 48} y={bandY[1] - 9} s={1.2} o={A.p('wannacry', 0.4)} />
              </g>
            )
          })()}
          {/* entry 3: 1.1.1.1 is special */}
          {ipSpan && <StarMark x={ipSpan.x1 + 10} y={Lg.base(3) - 31} o={A.p('special', 0.4)} />}
          {ipSpan && <Txt x={900} y={bandY[0]} s={BS} w={800} anchor="end" fill="var(--warning)" o={A.p('pt2', 0.4) * actO(3)}>{`★ 1.1.1.1 · ${E[3].tag}`}</Txt>}
          {/* entry 4: plain text, find who, move to SSH */}
          <Icon kind="postcard" x={iconAt(4, 106)} y={bandY[1] - 8} s={1.2} o={A.p('plaintext', 0.4) * actO(4)} />
          {exSpan && <Magnifier x={(exSpan.x0 + exSpan.x1) / 2 + 100} y={bandY[0] - 9} r={18} o={A.p('find', 0.4) * actO(4)} />}
          {exSpan && <Pill x={900} y={bandY[0] + 2} text={E[4].chip} s={22} anchor="end" c="var(--text-primary)" o={A.p('ssh', 0.4) * actO(4)} />}
        </g>
        {/* b5: the fixed rule, the tray */}
        <Pill x={60} y={450} text={v.rule} s={19} anchor="start" c="var(--success)" o={A.p('rule', 0.4)} />
        {A.p('rule', 0.4) > 0.001 && <rect x={54} y={424} width={v.rule.length * 19 * 0.56 + 40} height={42} rx="20" fill="var(--success)" opacity={0.22 * bump(A.since('rule'), 1.2)} />}
        {trayO > 0.001 && (
          <g opacity={trayO} data-obj="tray">
            <Txt x={900} y={456} s={19} w={800} anchor="end" fill="var(--text-secondary)">{v.tray.title}</Txt>
            {chips.map((c, i) => {
              const k = A.p('name', 0.45, 0.1 + i * 0.08, backOut)
              return k > 0.001 && (
                <g key={i} opacity={clamp(k * 2)} transform={`translate(0 ${-36 * (1 - Math.min(1, k))})`}>
                  <rect x={c.x} y={480} width={c.w} height={30} rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
                  <Txt x={c.x + c.w / 2} y={501} s={19} w={800} mono>{c.n}</Txt>
                </g>
              )
            })}
          </g>
        )}
      </g>
    )
  }
  // ---------- phone ----------
  const logY = 40
  const Lg = logLayout(true, { y: logY })
  // the active entry swaps in at the top (crossfade on the line cue)
  const show = b === 5 ? 4 : Math.max(0, active)
  const prev = show - 1
  const swap = show === 0 ? 1 : A.p(lcue[show], 0.4)
  const lineObj = k => ({ text: texts[k], lines: logPhoneLines(texts[k]) })
  const ip = s => s.split(':')[0], port = s => ':' + s.split(':')[1]
  const labels = {
    1: [[1, ip(E[1].src), E[1].brackets.src, 'stranger'], [2, ip(E[1].dst), E[1].brackets.dst, 'inet']],
    2: [[2, port(E[2].dst), '', 'fortyfive']],
    3: [[1, port(E[3].src), E[3].brackets.src, 'temporary'], [2, port(E[3].dst), E[3].tag, 'pt2']],
    4: [[1, ip(E[4].src), E[4].brackets.src, 'examroom']],
  }
  const br = (labels[show] || []).map(([line, sub, label, cue]) => ({ entry: 0, line, sub, label, o: A.p(cue, 0.35), p: A.p(cue, 0.4) }))
  const bandRows = { 1: [E[1].brackets.port, 'thirtythree', 'knock', 'knocking'], 2: [A.on('fold2') ? E[2].brackets.win : E[2].brackets.port, 'fortyfive', 'worm', 'wannacry'], 3: [E[3].brackets.port, 'fiftythree', null, null], 4: [E[4].brackets.port, 'twentythree', 'postcard', 'plaintext'] }
  const sumY = k => 284 + k * 42
  const compact = k => `${E[k].action} ${E[k].proto} → :${E[k].dst.split(':')[1]}`
  const bandO = b === 5 ? 1 - A.p('look', 0.4) : 1
  // one entry's band content; the previous entry's stays (dimmed on the new line's cue) until the new band row arrives
  const bandFor = (k, f) => {
    if (f <= 0.001) return null
    const band = bandRows[k]
    return (
      <g key={k} opacity={f}>
        {k === 0 && <Txt x={40} y={190} s={19} w={800} anchor="start" o={A.p('read', 0.4)}>HTTPS to the booking server</Txt>}
        {band && (
          <g>
            <Txt x={40} y={190} s={19} w={800} anchor="start" o={A.p(band[1], 0.35, 0.15)}>{band[0]}</Txt>
            {band[2] && <Icon kind={band[2]} x={470} y={183} o={A.p(band[3], 0.4)} />}
            {k === 2 && <Icon kind="lock" x={300} y={182} o={A.p('padlock', 0.35) * (1 - A.p('fold2', 0.4))} />}
            {k === 2 && <Icon kind="folder" x={mix(352, 300, A.p('fold2', 0.4))} y={182} o={A.p('padlock', 0.35) * (1 - A.p('wannacry', 0.3))} />}
            {k === 4 && <Pill x={500} y={234} text={E[4].chip} s={19} anchor="end" c="var(--text-primary)" o={A.p('ssh', 0.4)} />}
          </g>
        )}
        {k > 0 && (
          <g opacity={vO(k)}>
            {verdict[k].tone === 'ok' ? <Check x={52} y={227} s={0.62} /> : <XBadge x={52} y={227} s={0.62} tone="neutral" />}
            <Txt x={74} y={234} s={19} w={800} anchor="start">{verdict[k].text}</Txt>
          </g>
        )}
        {k === 0 && <g opacity={vO(0)}><Check x={52} y={227} s={0.62} /><Txt x={74} y={234} s={19} w={800} anchor="start">allowed</Txt></g>}
        {k === 0 && <Pill x={500} y={234} text={v.fixedTag} s={19} anchor="end" c="var(--success)" o={A.p('finish', 0.4, 0.4)} />}
      </g>
    )
  }
  const bandIn = show > 0 && b === show ? A.p(bandRows[show][1], 0.2) : 1
  const prevBand = b === show && show > 0 ? (1 - 0.6 * A.p(lcue[show], 0.35)) * (1 - bandIn) : 0
  const trayO = A.p('name', 0.3)
  const ports = v.tray.ports
  const chipPos = i => { const row = i < 8 ? 0 : 1, j = row ? i - 8 : i; return { x: 30 + j * 61, y: row ? 618 : 572, w: 54 } }
  return (
    <g>
      {/* the top window: the active entry */}
      {prev >= 0 && swap < 1 && <LogLines P y={logY} entries={[{ ...lineObj(prev) }]} o={1 - swap} />}
      <LogLines P y={logY} o={swap} brackets={br} entries={[{ ...lineObj(show), glow: Math.max(show === 0 ? bump(A.since('finish'), 1.2) : 0.3, b === 5 ? glowTurn(4) : 0) }]} />
      {show === 3 && <StarMark x={36 + logPhoneLines(texts[3])[2].length * 19 * MK + 22} y={Lg.base(0, 2) - 7} o={A.p('special', 0.4) * swap} />}
      {show === 4 && <Magnifier x={474} y={Lg.base(0, 1) - 7} r={17} o={A.p('find', 0.4) * (1 - A.p('look', 0.3))} />}
      {/* the decode band */}
      <g opacity={bandO}>
        <rect x={24} y={150} width={492} height={104} rx="10" fill="none" stroke="var(--border)" strokeWidth="1.5" />
        {prevBand > 0.001 && bandFor(show - 1, prevBand)}
        {bandFor(show, 1)}
      </g>
      {b === 5 && <Pill x={40} y={200} text={v.rule} s={19} anchor="start" c="var(--success)" o={A.p('rule', 0.4)} />}
      {/* the summary list */}
      {E.map((e, k) => {
        const slotO = k === 0 ? A.p('read', 0.4) : A.p('four', 0.3, (k - 1) * 0.3)
        if (slotO <= 0.001) return null
        const done = k === 0 ? A.p('read', 0.4) : vO(k)
        const isAct = k === show && b >= 1 && b <= 4
        const glow = Math.max(isAct ? 0.6 : 0, glowTurn(k), look)
        const y = sumY(k)
        return (
          <g key={k} opacity={slotO}>
            {glow > 0.001 && <rect x={24} y={y - 26} width={492} height={36} rx="9" fill="var(--warning)" opacity={0.26 * glow} />}
            <rect x={24} y={y - 26} width={492} height={36} rx="9" fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray={done > 0.5 ? undefined : '6 5'} />
            <Txt x={40} y={y} s={19} w={700} anchor="start" mono fill="var(--text-secondary)" o={(1 - done) * entryTyped(k) * (k === 0 ? 0 : 1)}>{compact(k)}</Txt>
            <Txt x={40} y={y} s={19} w={800} anchor="start" o={done}>{v.summaries[k]}</Txt>
          </g>
        )
      })}
      {/* the tray */}
      {trayO > 0.001 && (
        <g opacity={trayO} data-obj="tray">
          <Txt x={30} y={530} s={19} w={800} anchor="start" fill="var(--text-secondary)">{v.tray.title}</Txt>
          {ports.map((n, i) => {
            const c = chipPos(i)
            const k = A.p('name', 0.45, 0.1 + i * 0.08, backOut)
            return k > 0.001 && (
              <g key={i} opacity={clamp(k * 2)} transform={`translate(0 ${-34 * (1 - Math.min(1, k))})`}>
                <rect x={c.x} y={c.y - 22} width={c.w} height={30} rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
                <Txt x={c.x + c.w / 2} y={c.y} s={19} w={800} mono>{n}</Txt>
              </g>
            )
          })}
        </g>
      )}
    </g>
  )
}

registerAnims({
  'log-open': LogOpen,
  'port-doors': PortDoors,
  'pair-rule': PairRule,
  'log-read': LogRead,
})
