'use client'
// Chapter 1.4 video scenes, file f: Part 2, traffic types and the whole list. Source of truth: docs/video-plans/network-plus-1-4.md (APPROVED v3).
// - `cast-types` (P2 traffic-types, plan P2-11): a small two-LAN sketch for unicast / broadcast / multicast, a world strip
//   for anycast, then the vet-hospital analogy table (row 3 expands for "where it breaks", rows 3 + 4 as look-alikes)
// - `secure-pairs` (P2 secure-pairs, plan P2-12): the plain → secure table, the audit card, then the booking server's
//   doors (DoorBuilding) with the EdgeStrip firewall that morphs into CloudGW + its ACL for the Lab 12 pointer
// - `port-memory` (P2 port-list, plan P2-13): desktop = two number rows + the "No ports" shelf; phone = a "learned so far"
//   strip + one group card per beat; then the look-alike card
// Shared drawings come from np-1-4.js (EdgeStrip, DoorBuilding, LabStrip) and np-1-3.js (Person, MapPin, LockBadge).
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Person, MapPin, partial, dOf } from '@/components/guide/lessonAnims/np-1-3'
import { EdgeStrip, DoorBuilding, doorGeo, LabStrip } from '@/components/guide/lessonAnims/np-1-4'

const { Txt, Device, Pill, Check, Arrow, Burst, XBadge, Qmark, tint, clamp, mix, bump, typed, along } = KIT

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const CW = 0.6 // mono character width (em)
// a thing shown in one beat that fades out when beat `end` starts
const until = (A, end, d = 0.4) => 1 - A.p('#' + end, d)
// visible from its cue until another cue (both may be in any beat)
const between = (A, from, to, d = 0.4) => A.p(from, d) * (1 - A.p(to, d))

function Mono({ x, y, s = 20, w = 700, fill = 'var(--text-primary)', anchor = 'start', o = 1, children }) {
  if (o <= 0.001) return null
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={anchor} opacity={o} fontFamily={MONO} style={{ whiteSpace: 'pre' }}>{children}</text>
}

// a packet: a hollow ring (never hides a label it passes over)
function Dot({ x, y, o = 1, r = 9 }) {
  if (o <= 0.001) return null
  return <circle cx={x} cy={y} r={r} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="4" opacity={o} data-obj="packet" />
}

// a dashed-outline pill (a "group" badge)
function DashPill({ x, y, text, s = 20, o = 1 }) {
  if (o <= 0.001) return null
  const w = Math.round(String(text).length * s * 0.56 + 28)
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - s * 0.95} width={w} height={s * 1.55} rx={s * 0.75} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 5" />
      <Txt x={x} y={y + s * 0.12} s={s} w={800}>{text}</Txt>
    </g>
  )
}

function Hospital({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="hospital">
      <path d="M -24 18 L -24 -8 L 0 -22 L 24 -8 L 24 18 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M -3 -12 L 3 -12 L 3 -6 L 9 -6 L 9 0 L 3 0 L 3 6 L -3 6 L -3 0 L -9 0 L -9 -6 L -3 -6 Z" fill="var(--text-primary)" />
      <rect x="-5" y="8" width="10" height="10" fill="var(--text-secondary)" opacity="0.6" />
    </g>
  )
}

// a play triangle on a PC screen (the training video)
function Play({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return <path d={`M ${x - 5} ${y - 7} L ${x + 8} ${y} L ${x - 5} ${y + 7} Z`} fill="var(--text-primary)" opacity={o} />
}

// broadcast waves (struck when `strike` > 0)
function Waves({ x, y, o = 1, strike = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round">
      <circle cx={x} cy={y} r="3" fill="var(--text-primary)" />
      <path d={`M ${x - 9} ${y - 9} A 13 13 0 0 0 ${x - 9} ${y + 9} M ${x + 9} ${y - 9} A 13 13 0 0 1 ${x + 9} ${y + 9}`} />
      <path d={`M ${x - 15} ${y - 15} A 21 21 0 0 0 ${x - 15} ${y + 15} M ${x + 15} ${y - 15} A 21 21 0 0 1 ${x + 15} ${y + 15}`} />
      {strike > 0.001 && <line x1={x - 18} y1={y + 18} x2={x - 18 + 36 * strike} y2={y + 18 - 36 * strike} stroke="var(--text-primary)" strokeWidth="3.5" />}
    </g>
  )
}

// ======================================================================================================================
// P2-11 · traffic-types — Who gets the packet (`cast-types`)
// ======================================================================================================================

function castGeo(P) {
  return P ? {
    tabs: [[150, 48], [390, 48], [150, 86], [390, 86]], tabW: 220, tabH: 32, tabS: 20,
    lanA: [30, 116, 480, 200], lanB: [30, 386, 480, 180],
    S: [96, 178], sLabel: [96, 220], swA: [280, 178], pcA: [[150, 262], [240, 262], [330, 262], [420, 262]],
    R: [270, 350], swB: [270, 424], pcB: [[170, 506], [270, 506], [370, 506]],
    pcS: 0.7, swS: 0.8, rS: 0.75, badgeDy: 40,
    chip: [116, 140], mac: [212, 140], normal: [404, 140], qm: [150, 150],
    domain: [270, 116], igmp: [300, 356], snoop: [290, 138], ear: [180, 138],
    wall: { x1: 210, y1: 380, x2: 330, y2: 380, x: [350, 380] },
    band: [270, 620],
  } : {
    tabs: [[165, 50], [375, 50], [585, 50], [795, 50]], tabW: 190, tabH: 40, tabS: 21,
    lanA: [40, 200, 380, 296], lanB: [580, 200, 340, 296],
    S: [100, 296], sLabel: [100, 340], swA: [250, 296], pcA: [[100, 424], [180, 424], [260, 424], [340, 424]],
    R: [500, 296], swB: [750, 296], pcB: [[670, 424], [750, 424], [830, 424]],
    pcS: 0.8, swS: 0.9, rS: 0.85, badgeDy: 48,
    chip: [112, 242], mac: [250, 242], normal: [165, 122], qm: [158, 254],
    domain: [230, 200], igmp: [500, 246], snoop: [270, 250], ear: [170, 250],
    wall: { x1: 532, y1: 262, x2: 532, y2: 330, x: [556, 336] },
  }
}

// member PCs in the multicast group: LAN A 1 and 3, LAN B 1
const MEM_A = [1, 3], MEM_B = [1]

function Tabs({ G, A, names }) {
  const tabsO = A.p('four', 0.5)
  if (tabsO <= 0.001) return null
  const lit = [
    A.p('unicast', 0.35) * until(A, 2),
    A.p('broadcast', 0.35) * until(A, 4),
    A.p('multicast', 0.35) * until(A, 6),
    A.p('anycast', 0.35) * until(A, 8),
  ]
  const done = [A.p('#2'), A.p('#4'), A.p('#6'), A.p('#8')]
  return (
    <g opacity={tabsO}>
      {names.map((n, i) => {
        const [x, y] = G.tabs[i]
        const k = lit[i], on = Math.max(k, done[i])
        return (
          <g key={n} opacity={0.45 + 0.55 * on}>
            {k > 0.001 && <rect x={x - G.tabW / 2 - 5} y={y - G.tabH / 2 - 5} width={G.tabW + 10} height={G.tabH + 10} rx="14" fill="var(--warning)" opacity={0.25 * k} />}
            <rect x={x - G.tabW / 2} y={y - G.tabH / 2} width={G.tabW} height={G.tabH} rx="10" fill={k > 0.5 ? tint('var(--accent-blue)', 30) : 'var(--surface)'} stroke={k > 0.5 ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={k > 0.5 ? 3 : 2} />
            <Txt x={x} y={y + G.tabS * 0.36} s={G.tabS} w={800}>{n}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// the world strip for anycast: pins with the same address, routes from the clinic, the failover
function World({ P, A, V, o }) {
  if (o <= 0.001) return null
  const W = P
    ? { box: [30, 124, 480, 400], clinic: [230, 372], n: [[330, 290], [110, 254], [420, 476]], faint: [[180, 172], [420, 180], [470, 330], [80, 420], [312, 486], [148, 486]], tag: [300, 170] }
    : { box: [40, 108, 880, 322], clinic: [330, 316], n: [[470, 236], [170, 226], [760, 346]], faint: [[620, 176], [860, 226], [250, 396], [560, 400], [110, 336], [700, 266]], tag: [800, 140] }
  const fs = 19
  const pinsO = A.p('places', 0.4)
  const faintO = A.p('world', 0.6)
  const failed = A.p('fails', 0.35)
  const nearO = A.p('nearest', 0.5) * (1 - failed)
  const nextO = A.p('next', 0.6)
  const shortP = A.p('shortest', 1.0, 0, easeInOut)
  // pseudo-random city dots, the same on every frame
  // the "Clinic" label sits on a background plate; city dots keep ≥ 30 units clear of it and of the house
  const [hx, hy] = W.clinic
  const plate = [hx - 37, hy + 22, hx + 37, hy + 48]
  const away = ([x, y], [x0, y0, x1, y1], d) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1)) >= d
  const dots = Array.from({ length: 34 }, (_, i) => {
    const rx = ((i * 73) % 97) / 97, ry = ((i * 41 + 17) % 89) / 89
    return [W.box[0] + 30 + rx * (W.box[2] - 60), W.box[1] + 30 + ry * (W.box[3] - 60)]
  }).filter(d => away(d, plate, 30) && away(d, [hx - 24, hy - 34, hx + 24, hy + 16], 14))
  const citiesO = A.p('cities', 0.8)
  const route = (to, p, glow, dash) => {
    if (p <= 0.001) return null
    // from the house's roof to the pin's tip; the (filled) house is drawn on top, so a path never reaches the label below it
    const [cx, cy] = [hx, hy - 20], [x2, y2] = to
    const d = Math.hypot(x2 - cx, y2 - cy) || 1
    const x1 = cx + (x2 - cx) / d * 18, y1 = cy + (y2 - cy) / d * 18
    const ex = mix(x1, x2, p), ey = mix(y1, y2, p)
    return (
      <g>
        {glow > 0.001 && <line x1={x1} y1={y1} x2={ex} y2={ey} stroke="var(--warning)" strokeWidth="12" strokeLinecap="round" opacity={0.35 * glow} />}
        <line x1={x1} y1={y1} x2={ex} y2={ey} stroke="var(--text-primary)" strokeWidth={glow > 0.5 ? 3.5 : 2.5} strokeDasharray={dash ? '7 6' : undefined} strokeLinecap="round" opacity={glow > 0.5 ? 1 : 0.6} />
      </g>
    )
  }
  return (
    <g opacity={o} data-obj="world">
      <rect x={W.box[0]} y={W.box[1]} width={W.box[2]} height={W.box[3]} rx="18" fill={tint('var(--text-secondary)', 6)} stroke="var(--border)" strokeWidth="2" />
      {/* continents, faint */}
      <g fill={tint('var(--text-secondary)', 16)} stroke="none">
        {(P
          ? [[150, 220, 90, 60], [360, 230, 110, 70], [210, 430, 100, 60], [420, 440, 70, 50]]
          : [[190, 220, 120, 70], [470, 220, 140, 80], [300, 380, 110, 50], [760, 300, 120, 80], [620, 400, 80, 30]]
        ).map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} />)}
      </g>
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.5" fill="var(--text-primary)" opacity={0.15 + 0.6 * citiesO * clamp(A.since('cities') * 3 - (i % 10) * 0.25)} />)}
      {W.faint.map(([x, y], i) => <MapPin key={i} x={x} y={y} o={0.4 * faintO} />)}
      {/* routes: nearest first, then the others on «shortest», then the failover */}
      {route(W.n[0], A.p('nearest', 0.8, 0, easeInOut), nearO, failed > 0.5)}
      {route(W.n[1], Math.max(shortP, nextO), nextO, nextO < 0.5)}
      {route(W.n[2], shortP, 0, true)}
      <g data-obj="clinic">
        <path d={`M ${hx - 24} ${hy - 16} L ${hx} ${hy - 34} L ${hx + 24} ${hy - 16} Z`} fill="var(--surface)" stroke="none" />
        <rect x={hx - 20} y={hy - 18} width="40" height="34" rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
        <path d={`M ${hx - 24} ${hy - 16} L ${hx} ${hy - 34} L ${hx + 24} ${hy - 16}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x={plate[0]} y={plate[1]} width={plate[2] - plate[0]} height={plate[3] - plate[1]} rx="6" fill="var(--background)" />
        <Txt x={hx} y={hy + 40} s={fs} w={800}>Clinic</Txt>
      </g>
      {W.n.map(([x, y], i) => {
        const po = pinsO * clamp(A.since('places') * 3 - i * 0.4)
        return (
          <g key={i} opacity={po}>
            <MapPin x={x} y={y} chosen={(i === 0 && nearO > 0.5) || (i === 1 && nextO > 0.5) ? 1 : 0} />
            <Txt x={x} y={y - 44} s={fs} w={800} mono>{V.addr}</Txt>
          </g>
        )
      })}
      <Check x={W.n[0][0] + 30} y={W.n[0][1] - 14} o={A.p('closest', 0.4) * (1 - failed)} />
      <Burst x={W.n[0][0] + 30} y={W.n[0][1] - 14} s={A.since('closest')} r={18} reduced={A.reduced} />
      <XBadge x={W.n[0][0] + 30} y={W.n[0][1] - 14} o={failed} />
      <Check x={W.n[1][0] + 30} y={W.n[1][1] - 14} o={A.p('next', 0.4, 0.6)} />
      <Pill x={W.tag[0]} y={W.tag[1]} text={V.resilience} s={fs} c="var(--text-primary)" o={A.p('resilience', 0.4)} />
    </g>
  )
}

// ---------------- the vet-hospital analogy (b8–b9): one mini-picture per type, drawn in a 240 × 120 box centred on 0,0 ----
// unicast: a page that goes to one exam room
function PicPage({ A }) {
  const go = A.p('paging', 0.9, 0.3, easeInOut)
  const show = A.p('paging', 0.3, 0.2)
  const lit = A.p('paging', 0.4, 1.1)
  const rooms = [-22, 34, 90]
  const [bx, by] = [mix(-66, 90, go), mix(-34, -40, go) - 26 * Math.sin(Math.PI * go)]
  return (
    <g>
      <Person x={-94} y={10} />
      {rooms.map((x, i) => {
        const on = i === 2 ? lit : 0
        return (
          <g key={i}>
            <rect x={x - 22} y={-20} width="44" height="58" rx="6" fill={on > 0.5 ? tint('var(--warning)', 30) : 'var(--surface)'} stroke={on > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={on > 0.5 ? 3 : 2} />
            <Txt x={x} y={20} s={28} w={800} fill={on > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'}>{i + 1}</Txt>
          </g>
        )
      })}
      {show > 0.001 && (
        <g opacity={show} transform={`translate(${bx} ${by})`}>
          <path d="M -18 -12 L 18 -12 Q 22 -12 22 -8 L 22 6 Q 22 10 18 10 L 4 10 L -2 18 L -4 10 L -18 10 Q -22 10 -22 6 L -22 -8 Q -22 -12 -18 -12 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
          {[-5, 2].map(dy => <line key={dy} x1="-12" y1={dy} x2="12" y2={dy} stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />)}
        </g>
      )}
      <Burst x={90} y={-30} s={A.since('paging') - 1.1} r={16} reduced={A.reduced} />
    </g>
  )
}

// broadcast: the fire alarm; its rings stop at the building's walls
function PicAlarm({ A, id }) {
  const s = A.since('alarm')
  const base = Number.isFinite(s) ? Math.max(0, s) : A.t + 10 // a cue from an earlier beat reads as Infinity
  const ringsO = A.p('alarm', 0.4)
  const hear = A.p('every8', 0.4)
  const wall = A.p('walls', 0.4)
  const wallBump = bump(A.since('walls'), 0.9)
  const rings = [0, 1, 2].map(j => {
    const ph = A.reduced ? (j + 1) / 4 : ((base * 0.8 + j / 3) % 1)
    return <circle key={j} cx={-10} cy={-4} r={10 + 96 * ph} fill="none" stroke="var(--warning)" strokeWidth="3" opacity={ringsO * (1 - ph) * 0.9} />
  })
  const inside = [[-48, 26], [30, 26]]
  return (
    <g>
      <defs><clipPath id={id}><rect x={-76} y={-28} width="132" height="72" /></clipPath></defs>
      <g clipPath={`url(#${id})`}>{rings}</g>
      {wallBump > 0.001 && <rect x={-80} y={-32} width="140" height="80" rx="4" fill="none" stroke="var(--warning)" strokeWidth="9" opacity={0.45 * wallBump} />}
      <rect x={-76} y={-28} width="132" height="72" rx="3" fill="none" stroke="var(--text-primary)" strokeWidth={2.5 + 2 * wall} />
      <path d="M -82 -28 L -10 -58 L 62 -28" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      <g transform="translate(-10 -6) scale(0.9)"><Glyph kind="bell" c="var(--text-primary)" /></g>
      {inside.map(([x, y], i) => (
        <g key={i}>
          {hear > 0.001 && <circle cx={x} cy={y} r="20" fill="var(--warning)" opacity={0.3 * hear} />}
          <Person x={x} y={y} />
        </g>
      ))}
      <Person x={96} y={26} o={0.45} />
    </g>
  )
}

// multicast: a group text that reaches only the three members who signed up
function PicGroup({ A }) {
  const people = [[10, -26], [78, -26], [10, 30], [78, 30]]
  const member = [true, true, false, true]
  const send = (key, k, delay) => {
    const p = A.p(key, 0.6, delay + k * 0.18, easeInOut)
    const s = A.since(key) - delay - k * 0.18
    if (!(s >= 0) || s > 1.2) return null
    const to = people[[0, 1, 3][k]]
    const [x, y] = along([[-78, 0], [to[0] - 22, to[1]]], p)
    return <Dot key={key + k} x={x} y={y} r={7} o={1 - clamp((s - 0.6) / 0.4)} />
  }
  const lit = i => (member[i] ? Math.max(A.p('text', 0.3, 0.9 + [0, 1, 0, 2][i] * 0.18), 0) : 0)
  const signed = bump(A.since('signed'), 0.9)
  return (
    <g>
      <rect x={-110} y={-24} width="30" height="50" rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <rect x={-104} y={-17} width="18" height="30" rx="2" fill="var(--accent-blue)" fillOpacity="0.25" />
      {people.map(([x, y], i) => (
        <g key={i} opacity={member[i] ? 1 : 0.4}>
          {lit(i) > 0.001 && <circle cx={x} cy={y} r="20" fill="var(--warning)" opacity={0.3 * lit(i)} />}
          <Person x={x} y={y} />
          {member[i] && <circle cx={x + 17} cy={y - 14} r={7 + 3 * signed} fill="var(--accent-purple)" stroke="var(--text-primary)" strokeWidth="2" />}
        </g>
      ))}
      {[0, 1, 2].map(k => send('text', k, 0.3))}
      {[0, 1, 2].map(k => send('copy', k, 0))}
    </g>
  )
}

// anycast: one hotline number; the call goes to the nearest clinic
function PicHotline({ A }) {
  const caller = [-86, 16]
  const pins = [[-14, 10], [58, -10], [100, 44]]
  const snap = A.p('near8', 0.5, 0, easeInOut)
  const near9 = bump(A.since('near9'), 1.0)
  const callO = A.p('hotline', 0.4)
  return (
    <g>
      <rect x={-116} y={-54} width="232" height="108" rx="14" fill={tint('var(--text-secondary)', 8)} stroke="var(--border)" strokeWidth="2" />
      {pins.map(([x, y], i) => {
        const near = i === 0
        const o = near ? 1 : 1 - 0.7 * snap
        return (
          <g key={i}>
            {near && snap > 0.001 && <line x1={caller[0] + 16} y1={caller[1]} x2={x} y2={y} stroke="var(--warning)" strokeWidth="9" strokeLinecap="round" opacity={0.35 * snap + 0.3 * near9} />}
            <line x1={caller[0] + 16} y1={caller[1]} x2={x} y2={y} stroke="var(--text-primary)" strokeWidth={near && snap > 0.5 ? 3.5 : 2} strokeDasharray={near && snap > 0.5 ? undefined : '6 6'} opacity={callO * o * (near ? 1 : 0.7)} />
          </g>
        )
      })}
      {pins.map(([x, y], i) => <MapPin key={i} x={x} y={y} o={i === 0 ? 1 : 1 - 0.55 * snap} chosen={i === 0 && snap > 0.5 ? 1 : 0} />)}
      <Person x={caller[0]} y={caller[1]} />
      <Check x={pins[0][0] + 26} y={pins[0][1] - 30} o={A.p('near8', 0.4, 0.4)} />
    </g>
  )
}

const ANALOGY_PICS = [PicPage, PicAlarm, PicGroup, PicHotline]

function Analogy({ A, P, V }) {
  const rows = V.analogy.rows
  // the 2 × 2 picture grid (phone: four rows) stays put; for "where it breaks" only the multicast cell grows over the others
  const gridR = i => (P
    ? { x: 24, y: 120 + i * 128, w: 492, h: 118 }
    : { x: 60 + (i % 2) * 428, y: 108 + Math.floor(i / 2) * 208, w: 412, h: 184 })
  const E = P ? { x: 24, y: 120, w: 492, h: 502 } : { x: 60, y: 108, w: 840, h: 392 }
  // b8 opens on the four empty slots, so the frame is never empty while the narrator gets to «picture»
  const slotO = A.p('#8', 0.4)
  const tableO = A.p('picture', 0.5)
  if (slotO <= 0.001 && tableO <= 0.001) return null
  const ex = A.p('breaks', 0.7, 0, easeInOut) * (1 - A.p('confuse', 0.7, 0, easeInOut))
  const look = A.p('confuse', 0.5, 0.4)
  const rect = i => {
    const g = gridR(i)
    return i === 2 ? { x: mix(g.x, E.x, ex), y: mix(g.y, E.y, ex), w: mix(g.w, E.w, ex), h: mix(g.h, E.h, ex) } : g
  }
  const exDim = clamp(ex * 2)
  const rowDim = i => (i === 2 ? 1 : i === 3 ? 1 - 0.8 * exDim : 1 - Math.max(0.8 * exDim, 0.65 * look))
  const gridK = 1 - clamp(ex * 2.5)
  const pic = P
    ? { sx: 110, sy: 450, gx: 380, gy: 420, lx: 40, ly: 236, qx: 162, qy: 426, gr: 70, glx: 380, gly: 520, ga: 'middle' }
    : { sx: 300, sy: 370, gx: 620, gy: 360, lx: 340, ly: 312, qx: 300, qy: 324, gr: 62, glx: 696, gly: 366, ga: 'start' }
  const picO = A.p('breaks', 0.5, 0.45) * (1 - A.p('confuse', 0.4))
  return (
    <g>
      {rows.map((r, i) => {
        const o = slotO * (1 - A.p(r.cue, 0.4))
        if (o <= 0.001) return null
        const g = gridR(i)
        return <rect key={'slot' + i} x={g.x} y={g.y} width={g.w} height={g.h} rx="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 7" opacity={0.7 * o} />
      })}
      {tableO > 0.001 && (
        <g opacity={tableO}>
          {!P && <Txt x={60} y={96} s={20} w={800} anchor="start" fill="var(--text-secondary)" o={A.p('hospital', 0.4)}>A vet hospital</Txt>}
          <Hospital x={P ? 270 : 232} y={P ? 300 : 88} s={P ? 1.5 : 0.65} o={A.p('hospital', 0.4, 0, backOut) * (P ? 1 - A.p('paging', 0.4) : 1)} />
          {[0, 1, 3, 2].map(i => {
            const r = rows[i]
            const o = A.p(r.cue, 0.4)
            if (o <= 0.001) return null
            const R = rect(i)
            const lit = i >= 2 ? look : 0
            const add = P && r.addP ? r.addP : r.add
            const line2 = r.more
              ? [[add, A.p(r.addCue, 0.4) * (1 - A.p(r.moreCue, 0.3))], [r.more, A.p(r.moreCue, 0.4)]]
              : add ? [[add, A.p(r.addCue, 0.4)]] : []
            const Pic = ANALOGY_PICS[i]
            const picC = P ? [R.x + 98, R.y + 59, 0.72] : [R.x + R.w / 2, R.y + 128, 0.8]
            const k2 = i === 2 ? gridK : 1
            return (
              <g key={r.type} opacity={rowDim(i)}>
                <g opacity={o}>
                  {lit > 0.001 && <rect x={R.x - 5} y={R.y - 5} width={R.w + 10} height={R.h + 10} rx="14" fill="var(--warning)" opacity={0.2 * lit} />}
                  <rect x={R.x} y={R.y} width={R.w} height={R.h} rx="12" fill="var(--surface)" stroke={lit > 0.5 ? 'var(--warning)' : i === 2 && ex > 0.05 ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={lit > 0.5 || (i === 2 && ex > 0.05) ? 3 : 2} />
                  {P
                    ? <>
                      <Txt x={R.x + 196} y={R.y + 34} s={20} w={800} anchor="start" o={k2}>{r.type}</Txt>
                      <Txt x={R.x + 196} y={R.y + 62} s={19} w={600} anchor="start" o={k2}>{r.pic}</Txt>
                      {line2.map(([txt, lo], k) => <Txt key={k} x={R.x + 196} y={R.y + 90} s={19} w={700} anchor="start" o={lo * k2}>{txt}</Txt>)}
                      {i === 2 && <Txt x={R.x + 16} y={R.y + 34} s={20} w={600} anchor="start" o={1 - k2}><tspan fontWeight="800">{r.type}</tspan>{` · ${r.pic}`}</Txt>}
                    </>
                    : <>
                      <Txt x={R.x + 20} y={R.y + 36} s={21} w={600} anchor="start"><tspan fontWeight="800">{r.type}</tspan>{` · ${r.pic}`}</Txt>
                      {line2.map(([txt, lo], k) => <Txt key={k} x={R.x + 20} y={R.y + 66} s={19} w={700} anchor="start" o={lo * k2}>{txt}</Txt>)}
                    </>}
                  {P && i >= 2 && <Pill x={R.x + R.w - 14} y={R.y + 34} text={V.analogy.lookAlike} s={19} c="var(--warning)" anchor="end" o={look * gridK} />}
                  {k2 > 0.001 && (
                    <g opacity={k2} transform={`translate(${picC[0]} ${picC[1]}) scale(${picC[2]})`}>
                      <Pic A={A} id={`tt-alarm-${P ? 'p' : 'd'}`} />
                    </g>
                  )}
                </g>
              </g>
            )
          })}
          {!P && <Pill x={480} y={304} text={V.analogy.lookAlike} s={19} c="var(--warning)" o={look * gridK} />}
          {/* b9: "Where it breaks", inside the grown multicast cell */}
          <Pill x={E.x + E.w - 16} y={E.y + 34} text={V.analogy.breaks} s={P ? 19 : 20} c="var(--warning)" anchor="end" o={picO} />
          {picO > 0.001 && (
            <g opacity={picO}>
              {/* the sender with the recipient list it picks (struck: not how multicast works) */}
              <Person x={pic.sx} y={pic.sy} />
              <Txt x={pic.sx} y={pic.sy + 42} s={19} w={800}>sender</Txt>
              {(() => {
                const lo = A.p('picks', 0.4), st = A.p('join9', 0.5)
                return (
                  <g opacity={lo}>
                    <rect x={pic.lx} y={pic.ly} width="160" height="56" rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
                    <Txt x={pic.lx + 12} y={pic.ly + 23} s={19} w={700} anchor="start">To: Ana, Ben,</Txt>
                    <Txt x={pic.lx + 12} y={pic.ly + 46} s={19} w={700} anchor="start">Cy (picked)</Txt>
                    {st > 0.001 && <line x1={pic.lx + 6} y1={pic.ly + 50} x2={pic.lx + 6 + 148 * st} y2={pic.ly + 6} stroke="var(--warning)" strokeWidth="3.5" strokeLinecap="round" />}
                  </g>
                )
              })()}
              <Qmark x={pic.qx} y={pic.qy} s={0.8} o={A.p('know', 0.4)} />
              {/* the group: members walk in on their own */}
              <circle cx={pic.gx} cy={pic.gy} r={pic.gr} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="7 6" />
              <Txt x={pic.glx} y={pic.gly} s={19} w={800} anchor={pic.ga}>the group</Txt>
              {[[-26, -14], [24, -18], [0, 22]].map(([dx, dy], i) => {
                const k = A.p('join9', 0.8, i * 0.3, easeInOut)
                const fx = pic.gx + dx * 3.2 + (i === 2 ? 90 : 0), fy = pic.gy + dy * 3
                return <Person key={i} x={mix(fx, pic.gx + dx, k)} y={mix(fy, pic.gy + dy, k)} o={A.p('join9', 0.3, i * 0.3)} />
              })}
            </g>
          )}
        </g>
      )}
    </g>
  )
}

function CastTypes({ A, P, scene }) {
  const b = A.b, t = A.t, R = A.reduced
  const V = scene.visual, C = V.chips
  const G = castGeo(P)
  const fs = P ? 19 : 20

  // ---------------- the two-LAN set (b0–b5) ----------------
  const setO = until(A, 6, 0.45)
  const lanBDim = 1 - 0.55 * A.p('rt3', 0.5) * until(A, 4)
  const memberGrey = A.p('ignores', 0.5) * until(A, 6)
  const memO = (lan, i) => (lan === 'a' ? MEM_A : MEM_B).includes(i) ? 1 : 1 - 0.6 * memberGrey
  const S = G.S, SW = G.swA, RT = G.R, SWB = G.swB
  const pcTop = p => [p[0], p[1] - (P ? 16 : 18)]
  // links: which are highlighted
  const uniLink = A.p('port', 0.3) * until(A, 2)
  const floodLink = A.p('floods', 0.3, 0.5) * until(A, 4)
  const mcLink = A.p('copies', 0.3) * until(A, 5) + A.p('ports', 0.3) * until(A, 6)
  const linkHi = (kind, i) => {
    if (kind === 'a') return Math.max(i === 1 ? uniLink : 0, floodLink, MEM_A.includes(i) ? mcLink : 0)
    if (kind === 'r') return Math.max(floodLink, mcLink)
    if (kind === 'b') return MEM_B.includes(i) ? mcLink : 0
    if (kind === 'rb') return mcLink
    return 0
  }
  const link = (a, c, hi, key, o = 1) => (
    <g key={key} opacity={o}>
      {hi > 0.001 && <line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke="var(--warning)" strokeWidth="9" strokeLinecap="round" opacity={0.28 * clamp(hi)} />}
      <line x1={a[0]} y1={a[1]} x2={c[0]} y2={c[1]} stroke="var(--text-secondary)" strokeWidth="3" strokeOpacity="0.6" />
    </g>
  )
  // glows
  const swGlow = bump(A.since('switches'), 0.9) + bump(A.since('snooping'), 0.9)
  const rGlow = bump(A.since('routers'), 0.9) + bump(A.since('rt3'), 0.9)
  const sGlow = A.p('one1', 0.4) * until(A, 2) + bump(A.since('once'), 0.8)
  const pcAGlow = i => (i === 1 ? A.p('receiver', 0.4) * until(A, 2) : 0) + bump(A.since('floods') - 1.0, 0.8)
  // packets
  const dots = []
  const go = (key, path, dur, delay = 0, endBeat) => {
    const s = A.since(key) - delay
    if (!(s >= 0) || s === Infinity || (endBeat != null && b >= endBeat)) return
    const p = clamp(s / dur)
    if (p >= 1 && s > dur + 0.35) return
    const [x, y] = along(path, R ? 1 : p)
    dots.push(<Dot key={dots.length} x={x} y={y} o={1 - clamp((s - dur) / 0.35)} r={P ? 8 : 9} />)
  }
  if (b === 1) { go('learned', [S, SW], 1.0); go('port', [SW, pcTop(G.pcA[1])], 0.6) }
  if (b === 2) {
    go('floods', [S, SW], 0.6)
    G.pcA.forEach((pc, i) => go('floods', [SW, pcTop(pc)], 0.5, 0.6))
    go('floods', [SW, RT], 0.6, 0.6)
  }
  if (b === 3) go('rt3', [SW, [RT[0] + (P ? 0 : 6), RT[1] + (P ? 6 : 0)]], 0.6)
  if (b === 4) {
    go('once', [S, SW], 0.7)
    MEM_A.forEach(i => go('copies', [SW, pcTop(G.pcA[i])], 0.5))
    go('copies', [SW, RT], 0.6)
    go('copies', [RT, SWB], 0.5, 0.6)
    MEM_B.forEach(i => go('copies', [SWB, pcTop(G.pcB[i])], 0.5, 1.1))
  }
  // the IGMP join chip travels member A1 → switch → router, then rests by the router
  const igP = A.p('igmp', 1.1, 0, easeInOut)
  const igPos = igP < 1 ? along([pcTop(G.pcA[1]), SW, RT], igP) : G.igmp
  const igO = b === 5 ? A.p('igmp', 0.3) : 0
  const igRest = A.p('igmp', 0.4, 1.1)

  const swAt = (pos, s, glow, key) => <Device key={key} type="switch" x={pos[0]} y={pos[1]} s={s} glow={clamp(glow)} t={t} reduced={R} />
  const lanBox = (r, glow, o = 1) => (
    <g opacity={o}>
      {glow > 0.001 && <rect x={r[0] - 6} y={r[1] - 6} width={r[2] + 12} height={r[3] + 12} rx="20" fill="var(--warning)" opacity={0.07 * glow} />}
      <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="16" fill="none" stroke={glow > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={glow > 0.5 ? 3 : 2} />
    </g>
  )
  const everyoneGlow = A.p('everyone', 0.5) * until(A, 4)

  // the address chip at S: "HTTP" → "To: ?" (b0); "To:" + the group badge (b4)
  const chip0 = b === 0 ? A.p('carries', 0.4) : 0
  const flip = A.p('who', 0.35)
  const chip4 = b === 4 ? A.p('group', 0.4) : 0
  const pulse = bump(A.since('destination'), 0.7)
  const badgeFly = A.p('device', 0.8, 0, easeInOut)
  const badgeFrom = P ? [270, 620] : [585, 122]
  const badgeTo = [G.chip[0] + (P ? 26 : 28), G.chip[1]]
  const badgePos = [mix(badgeFrom[0], badgeTo[0], badgeFly), mix(badgeFrom[1], badgeTo[1], badgeFly)]

  // ---------------- chips: desktop band rows (y 122 / 168); phone one band chip at a time (y 620) ----------------
  const D = !P
  const ospfEnd = '#5'
  // phone band sequence: each replaces the last
  const bandSeq = [
    ['web', C.unicast, 'arp'], ['arp', C.arp, 'discover'], ['discover', C.discover, 'mac'], ['mac', `MAC ${C.mac}`, 'fiftyfives'],
    ['fiftyfives', `IPv4 ${C.everyone}`, 'ipv6'], ['ipv6', null, 'multicast'], ['rt4', C.ospf, 'range'],
  ]
  const ipv6Text = A.p('mc3', 0.3) > 0.5 ? `${C.ipv6} ${C.ipv6Add}` : C.ipv6

  // range bar (b5): desktop under the tabs; phone in the band with labels below
  const rangeO = A.p('range', 0.5) * until(A, 6)
  const RB = P ? { x0: 60, x1: 480, y: 598, h: 18, lab: 646 } : { x0: 300, x1: 660, y: 132, h: 18 }
  const r0 = A.p('twentyfour', 0.4), r1 = A.p('thirtynine', 0.4)

  // ---------------- anycast world (b6–b7) ----------------
  const worldO = A.p('#6', 0.45) * until(A, 8, 0.45)
  const AC = V.anycast


  return (
    <g>
      <Tabs G={G} A={A} names={V.tabs} />
      {/* b1: the Part 1 callback (unicast + broadcast were met with DHCP) */}
      {(() => {
        const o = A.p('part1', 0.4) * (1 - A.p('unicast', 0.4))
        if (o <= 0.001) return null
        const text = A.p('dhcp1', 0.3) > 0.5 ? 'Part 1 · DHCP' : 'Part 1'
        return P
          ? <Pill x={270} y={620} text={text} s={19} c="var(--text-primary)" o={o} />
          : (
            <g opacity={o}>
              <path d="M 76 78 L 76 86 L 464 86 L 464 78" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
              <Pill x={270} y={116} text={text} s={20} c="var(--text-primary)" />
            </g>
          )
      })()}

      {/* ======== the two LANs ======== */}
      {setO > 0.001 && (
        <g opacity={setO}>
          {lanBox(G.lanA, everyoneGlow)}
          {lanBox(G.lanB, 0, lanBDim)}
          {/* links */}
          {link([S[0] + (P ? 20 : 22), S[1]], [SW[0] - (P ? 36 : 42), SW[1]], Math.max(uniLink, floodLink, A.p('once', 0.3) * until(A, 5)), 'ls')}
          {G.pcA.map((pc, i) => link([SW[0] + (pc[0] - SW[0]) * 0.12, SW[1] + 14], pcTop(pc), linkHi('a', i), 'la' + i))}
          {link(P ? [SW[0], SW[1] + 14] : [SW[0] + 42, SW[1]], P ? [RT[0], RT[1] - 18] : [RT[0] - 20, RT[1]], linkHi('r'), 'lr')}
          {link(P ? [RT[0], RT[1] + 18] : [RT[0] + 20, RT[1]], P ? [SWB[0], SWB[1] - 14] : [SWB[0] - 42, SWB[1]], linkHi('rb'), 'lrb', lanBDim)}
          {G.pcB.map((pc, i) => link([SWB[0] + (pc[0] - SWB[0]) * 0.12, SWB[1] + 14], pcTop(pc), linkHi('b', i), 'lb' + i, lanBDim))}
          {/* devices */}
          <Device type="pc" x={S[0]} y={S[1]} s={G.pcS} glow={clamp(sGlow)} />
          <Txt x={G.sLabel[0]} y={G.sLabel[1]} s={fs} w={800}>{V.lans.sender}</Txt>
          {swAt(SW, G.swS, swGlow, 'swA')}
          <g opacity={lanBDim}>{swAt(SWB, G.swS, bump(A.since('switches'), 0.9), 'swB')}</g>
          <Device type="router" x={RT[0]} y={RT[1]} s={G.rS} glow={clamp(rGlow)} />
          {G.pcA.map((pc, i) => (
            <g key={'pa' + i} opacity={memO('a', i)}>
              <Device type="pc" x={pc[0]} y={pc[1]} s={G.pcS} glow={clamp(pcAGlow(i))} />
              {MEM_A.includes(i) && <Play x={pc[0]} y={pc[1] - 3} o={A.p('training', 0.4) * until(A, 6)} />}
              {MEM_A.includes(i) && <Pill x={pc[0]} y={pc[1] + G.badgeDy} text={C.joined} s={P ? 19 : 18} c="var(--text-primary)" o={A.p('join', 0.4, i === 1 ? 0 : 0.25, backOut) * until(A, 6)} />}
            </g>
          ))}
          {G.pcB.map((pc, i) => (
            <g key={'pb' + i} opacity={memO('b', i) * lanBDim}>
              <Device type="pc" x={pc[0]} y={pc[1]} s={G.pcS} />
              {MEM_B.includes(i) && <Play x={pc[0]} y={pc[1] - 3} o={A.p('training', 0.4) * until(A, 6)} />}
              {MEM_B.includes(i) && <Pill x={pc[0]} y={pc[1] + G.badgeDy} text={C.joined} s={P ? 19 : 18} c="var(--text-primary)" o={A.p('join', 0.4, 0.5, backOut) * until(A, 6)} />}
            </g>
          ))}
          {/* b3: the router stops the broadcast */}
          {(() => {
            const w = A.p('rt3', 0.4, 0.5) * until(A, 4)
            if (w <= 0.001) return null
            return (
              <g opacity={w}>
                <line x1={G.wall.x1} y1={G.wall.y1} x2={G.wall.x2} y2={G.wall.y2} stroke="var(--text-primary)" strokeWidth="7" strokeLinecap="round" />
                <XBadge x={G.wall.x[0]} y={G.wall.x[1]} tone="neutral" s={0.9} />
              </g>
            )
          })()}
          <Pill x={G.domain[0]} y={G.domain[1] + 6} text={C.domain} s={fs} c="var(--text-primary)" o={A.p('domain', 0.4) * until(A, 4)} />
          {/* b1: MAC table, normal case */}
          <Pill x={G.mac[0]} y={G.mac[1]} text="MAC table" s={P ? 19 : 18} c="var(--text-primary)" o={A.p('learned', 0.4) * until(A, 2)} />
          <Pill x={G.normal[0]} y={G.normal[1]} text={C.normal} s={fs} c="var(--text-primary)" o={A.p('normal', 0.4) * until(A, 2)} />
          {/* b2: the "?" by S */}
          <Qmark x={G.qm[0]} y={G.qm[1]} s={0.8} o={A.p('needs', 0.4) * until(A, 3)} />
          {/* b5: IGMP join + snooping */}
          {igO > 0.001 && igP < 1 && <Dot x={igPos[0]} y={igPos[1]} r={P ? 8 : 9} />}
          {(() => {
            const k = 1 + 0.12 * bump(A.since('join5'), 0.7) + 0.12 * bump(A.since('joins'), 0.7)
            return (
              <g transform={`translate(${G.igmp[0]} ${G.igmp[1]}) scale(${k}) translate(${-G.igmp[0]} ${-G.igmp[1]})`}>
                <Pill x={G.igmp[0]} y={G.igmp[1]} text={V.igmp.join} s={fs} c="var(--text-primary)" o={igRest * until(A, 6)} anchor={P ? 'start' : 'middle'} />
              </g>
            )
          })()}
          {(() => {
            const o = A.p('snooping', 0.4) * until(A, 6)
            if (o <= 0.001) return null
            return (
              <g opacity={o}>
                <g transform={`translate(${G.ear[0]} ${G.ear[1]}) scale(0.8)`}><Glyph kind="ear" c="var(--text-primary)" /></g>
                <Pill x={G.snoop[0]} y={G.snoop[1]} text={V.igmp.snooping} s={P ? 19 : 18} c="var(--text-primary)" />
              </g>
            )
          })()}
          {/* the address chip at S */}
          {(chip0 > 0.001 || chip4 > 0.001) && (
            <g opacity={chip0 * until(A, 1) + chip4 * until(A, 5)} transform={`translate(${G.chip[0]} ${G.chip[1]}) scale(${1 + 0.12 * pulse}) translate(${-G.chip[0]} ${-G.chip[1]})`}>
              <rect x={G.chip[0] - (b === 4 ? 70 : 52)} y={G.chip[1] - 16} width={b === 4 ? 140 : 104} height="32" rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
              {b === 0 && <Txt x={G.chip[0]} y={G.chip[1] + 7} s={fs} w={800} mono o={1 - flip}>{C.cargo}</Txt>}
              {b === 0 && <Txt x={G.chip[0]} y={G.chip[1] + 7} s={fs} w={800} o={flip}>{C.to}</Txt>}
              {b === 4 && <Txt x={G.chip[0] - 58} y={G.chip[1] + 7} s={fs} w={800} anchor="start">To:</Txt>}
            </g>
          )}
          {dots}
        </g>
      )}
      {/* b4: the group badge, then it lands on the address chip */}
      {b === 4 && <DashPill x={badgePos[0]} y={badgePos[1]} text={C.group} s={P ? 19 : 19} o={A.p('group', 0.4)} />}

      {/* ======== chips ======== */}
      {D && (
        <g>
          <Pill x={165} y={168} text={C.unicast} s={20} c="var(--text-primary)" o={A.p('web', 0.4) * until(A, 2)} />
          <Pill x={270} y={122} text={C.arp} s={20} c="var(--text-primary)" o={A.p('arp', 0.4) * until(A, 3)} />
          <Pill x={500} y={122} text={C.discover} s={20} c="var(--text-primary)" o={A.p('discover', 0.4) * until(A, 3)} />
          <Pill x={270} y={168} text={`MAC ${C.mac}`} s={20} c="var(--text-primary)" o={A.p('mac', 0.4) * until(A, 3)} />
          <Pill x={560} y={168} text={`IPv4 ${C.everyone}`} s={20} c="var(--text-primary)" o={A.p('fiftyfives', 0.4) * until(A, 3)} />
          <Waves x={552} y={118} o={A.p('ipv6', 0.4) * until(A, 4)} strike={A.p('ipv6', 0.5, 0.3)} />
          <Pill x={590} y={122} text={C.ipv6} s={20} c="var(--text-primary)" anchor="start" o={A.p('ipv6', 0.4) * until(A, 4)} />
          <Pill x={590} y={168} text={C.ipv6Add} s={20} c="var(--text-primary)" anchor="start" o={A.p('mc3', 0.4) * until(A, 4)} />
          <Pill x={585} y={168} text={C.ospf} s={20} c="var(--text-primary)" o={A.p('rt4', 0.4) * (1 - A.p(ospfEnd, 0.4))} />
        </g>
      )}
      {P && bandSeq.map(([k, text, next]) => {
        const o = A.p(k, 0.4) * (1 - A.p(next, 0.3))
        if (o <= 0.001) return null
        return <Pill key={k} x={G.band[0]} y={G.band[1]} text={text || ipv6Text} s={19} c="var(--text-primary)" o={o} />
      })}
      {P && <Waves x={60} y={612} o={A.p('ipv6', 0.4) * (1 - A.p('multicast', 0.3))} strike={A.p('ipv6', 0.5, 0.3)} />}
      {rangeO > 0.001 && (
        <g opacity={rangeO}>
          <rect x={RB.x0} y={RB.y} width={(RB.x1 - RB.x0) * A.p('range', 0.8, 0, easeInOut)} height={RB.h} rx="9" fill={tint('var(--accent-purple)', 40)} stroke="var(--purple-text)" strokeWidth="2" />
          {P
            ? <>
              <Txt x={RB.x0} y={RB.lab} s={19} w={800} mono anchor="start" o={r0}>{V.range[0]}</Txt>
              <Txt x={RB.x1} y={RB.lab} s={19} w={800} mono anchor="end" o={r1}>{V.range[1]}</Txt>
            </>
            : <>
              <Txt x={RB.x0 - 12} y={RB.y + 15} s={20} w={800} mono anchor="end" o={r0}>{V.range[0]}</Txt>
              <Txt x={RB.x1 + 12} y={RB.y + 15} s={20} w={800} mono anchor="start" o={r1}>{V.range[1]}</Txt>
            </>}
        </g>
      )}

      {/* ======== anycast ======== */}
      <World P={P} A={A} V={AC} o={worldO} />
      {worldO > 0.001 && (
        <g opacity={worldO}>
          <Pill x={P ? 270 : 270} y={P ? 562 : 470} text={AC.callback} s={fs} c="var(--text-primary)" o={A.p('log', 0.4) * until(A, 7)} />
          <Pill x={P ? 270 : 680} y={P ? 618 : 470} text={AC.tag} s={fs} c="var(--text-primary)" o={A.p('public', 0.4) * until(A, 7)} />
          <Pill x={P ? 270 : 330} y={P ? 562 : 470} text={AC.root} s={fs} c="var(--text-primary)" o={A.p('root', 0.4)} />
          <Pill x={P ? 270 : 620} y={P ? 618 : 470} text={AC.cdn} s={fs} c="var(--text-primary)" o={A.p('content', 0.4)} />
        </g>
      )}

      {/* ======== the analogy ======== */}
      <Analogy A={A} P={P} V={V} />
    </g>
  )
}

// ======================================================================================================================
// P2-12 · secure-pairs — The secure version of everything (`secure-pairs`)
// ======================================================================================================================

function Clipboard({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="clipboard">
      <rect x="-14" y="-16" width="28" height="34" rx="4" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <rect x="-7" y="-20" width="14" height="8" rx="2" fill="var(--text-primary)" />
      {[-4, 3, 10].map(dy => <line key={dy} x1="-8" y1={dy} x2="8" y2={dy} stroke="var(--text-secondary)" strokeWidth="2" />)}
    </g>
  )
}
function MailIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round">
      <rect x={x - 14} y={y - 10} width="28" height="20" rx="3" fill="var(--surface)" />
      <path d={`M ${x - 14} ${y - 9} L ${x} ${y + 2} L ${x + 14} ${y - 9}`} />
    </g>
  )
}
// a postcard: anyone handling it can read it (plain text)
function Postcard({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="postcard">
      <rect x={x - 26} y={y - 17} width="52" height="34" rx="4" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <line x1={x + 2} y1={y - 12} x2={x + 2} y2={y + 12} stroke="var(--text-secondary)" strokeWidth="2" />
      {[-7, 0, 7].map(dy => <line key={dy} x1={x - 20} y1={y + dy} x2={x - 5} y2={y + dy} stroke="var(--text-secondary)" strokeWidth="2" />)}
      <rect x={x + 10} y={y - 12} width="10" height="10" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
    </g>
  )
}
// knock marks beside a door
function Knock({ x, y, s, o = 1 }) {
  if (o <= 0.001) return null
  const k = s > 0 ? 0.5 + 0.5 * Math.abs(Math.sin(s * 7)) : 1
  return (
    <g opacity={o * k} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round">
      <path d={`M ${x - 4} ${y - 9} A 11 11 0 0 1 ${x - 4} ${y + 9}`} />
      <path d={`M ${x - 11} ${y - 14} A 17 17 0 0 1 ${x - 11} ${y + 14}`} />
    </g>
  )
}
function NumChip({ x, y, n, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r="16" fill={tint('var(--accent-purple)', 30)} stroke="var(--purple-text)" strokeWidth="2.5" />
      <Txt x={x} y={y + 7} s={20} w={900}>{n}</Txt>
    </g>
  )
}

function SecurePairs({ A, P, scene }) {
  const b = A.b, t = A.t, R = A.reduced
  const V = scene.visual, TB = V.table, AU = V.audit, BL = V.building, AL = V.allow, LB = V.lab
  const fs = P ? 19 : 20
  const ms = P ? 19 : 20, cw = ms * CW

  // ---------------- the table (b0–b4) ----------------
  const tbl = P
    ? { x0: 24, x1: 516, y0: 70, y1: 620, hy: 96, top: i => 112 + 50 * i, h: 50, px: 40, sx: 40, l1: 21, l2: 44 }
    : { x0: 56, x1: 904, y0: 64, y1: 488, hy: 90, top: i => 100 + 36 * i + (i > 6 ? 24 : 0), h: 36, px: 76, sx: 470, l1: 25, l2: 25 }
  // desktop: the server ↔ server row (6) is two lines tall, so its STARTTLS note gets its own line clear of the trap pill
  const rowH = i => (!P && rows[i].amber ? 60 : tbl.h)
  const dimTo = P ? 0.25 : 0.4
  const rows = TB.rows
  const tableO = (1 - (1 - dimTo) * A.p('finding', 0.6) + (P ? 0.35 : 0.4) * A.p('pairs', 0.5)) * until(A, 5, 0.5) * (b >= 5 ? 0 : 1)
  const frameGlow = 0.8 * A.p('pairs', 0.5) * until(A, 5)
  // where text starts on each line (phone line 2 carries "→ " before the secure text)
  const secX = P ? tbl.sx + 2 * cw : tbl.sx
  const secY = i => tbl.top(i) + (P ? tbl.l2 : tbl.l1)
  const plY = i => tbl.top(i) + tbl.l1
  const ring = (x0, y, n, o, key, c = 'var(--text-primary)') => o > 0.001 && <rect key={key} x={x0 - 4} y={y - ms * 0.82} width={n * cw + 8} height={ms * 1.12} rx="6" fill="none" stroke={c} strokeWidth="2.5" opacity={o} />
  const cardO = A.p('finding', 0.5) * until(A, 5, 0.5)
  const tableEls = rows.map((r, i) => {
    const lo = A.p(r.cue, 0.4), lt = A.p(r.cue, 0.6)
    const rc = r.rcue || r.cue
    const ro = A.p(rc, 0.4, r.rcue ? 0 : 0.35), rt = A.p(rc, 0.6, r.rcue ? 0 : 0.35)
    const y0 = tbl.top(i), rh = rowH(i)
    const slotIcon = r.slotCue ? A.p(r.slotCue, 0.4) * (1 - lo) : 0
    const slotNote = r.slotNote ? A.p(r.slotNoteCue, 0.4) * (1 - lo) : 0
    const trapO = r.trap ? A.p(r.trapCue || r.cue, 0.4) : 0
    const amb = r.amber ? A.p(r.trapCue, 0.4) : 0
    const rowGlow = r.amber ? bump(A.since(r.trapCue), 1.0) : 0
    const addO = r.addCue ? A.p(r.addCue, 0.4) : 0
    const lockO = r.lockCue ? A.p(r.lockCue, 0.4) : 0
    // rings
    const rings = []
    if (r.ring === 'secure' || r.cue === 'telnet') {
      const k = r.secure.lastIndexOf('22')
      rings.push(ring(secX + k * cw, secY(i), 2, A.p('shares', 0.4) * (A.b >= 4 ? until(A, 5) : 1), 'r22'))
    }
    if (r.ring === 'both') {
      const kp = r.plain.indexOf('161/162'), ks = r.secure.indexOf('161/162')
      rings.push(ring(tbl.px + kp * cw, plY(i), 7, A.p('keeps', 0.4, 0.4), 'rp'))
      rings.push(ring(secX + ks * cw, secY(i), 7, A.p('keeps', 0.4, 0.4), 'rs'))
    }
    // where the add / lock go
    const plW = r.plain.length * cw, seW = r.secure.length * cw
    const addAt = P
      ? (r.lockCue ? [secX + seW + 36, secY(i)] : r.addSec ? [secX + seW + 14, secY(i)] : [tbl.px + plW + 14, plY(i)])
      : (r.lockCue ? [secX, y0 + 50] : [secX + seW + 14, secY(i)])
    const lockAt = [secX + seW + (P ? 16 : 18), secY(i) - 6]
    // the audit card covers the secure column (desktop) or the lower rows (phone): hide what it covers
    const under = P ? (y0 + rh > 400 ? 1 - cardO : 1) : 1
    const secF = P ? 1 : 1 - cardO
    return (
      <g key={i} opacity={under}>
        <MailIcon x={tbl.x0 + 40} y={y0 + rh / 2} o={slotIcon} />
        <Txt x={tbl.x0 + 66} y={y0 + rh / 2 + 7} s={19} w={700} anchor="start" fill="var(--text-secondary)" o={slotNote}>{r.slotNote}</Txt>
        {lo > 0.001 && (
          <g opacity={lo}>
            {rowGlow > 0.001 && <rect x={tbl.x0 + 3} y={y0 - 2} width={tbl.x1 - tbl.x0 - 6} height={rh + 4} rx="10" fill="var(--warning)" opacity={0.3 * rowGlow} />}
            <rect x={tbl.x0 + 8} y={y0 + 3} width={tbl.x1 - tbl.x0 - 16} height={rh - 6} rx="7" fill={amb > 0.5 ? tint('var(--warning)', 22) : 'var(--surface)'} stroke={amb > 0.5 ? 'var(--warning)' : 'var(--border)'} strokeWidth={amb > 0.5 ? 2.5 : 1.5} />
            <Mono x={tbl.px} y={plY(i)} s={ms}>{typed(r.plain, lt)}</Mono>
            {P && <Mono x={tbl.sx} y={secY(i)} s={ms} fill="var(--text-secondary)" o={ro}>→</Mono>}
            {P && r.add && <Txt x={addAt[0]} y={addAt[1]} s={19} w={700} anchor="start" o={addO}>{r.add}</Txt>}
            {P && rings[0]}
            {P && r.trap && <Pill x={tbl.x1 - 14} y={tbl.top(i) + tbl.l1 - 1} text={TB.trap} s={19} c="var(--warning)" anchor="end" o={trapO} />}
            <g opacity={secF}>
              {!P && <Mono x={440} y={plY(i)} s={ms} fill="var(--text-secondary)" o={ro}>→</Mono>}
              <Mono x={secX} y={secY(i)} s={ms} o={ro}>{typed(r.secure, rt)}</Mono>
              {P ? rings.slice(1) : rings}
              {!P && r.add && <Txt x={addAt[0]} y={addAt[1]} s={18} w={700} anchor="start" o={addO}>{r.add}</Txt>}
              {r.lockCue && lockO > 0.001 && <g opacity={lockO} transform={`translate(${lockAt[0]} ${lockAt[1]}) scale(0.62)`}><Glyph kind="lock" c="var(--text-primary)" /></g>}
              {!P && r.trap && <Pill x={tbl.x1 - 14} y={tbl.top(i) + 24} text={TB.trap} s={18} c="var(--warning)" anchor="end" o={trapO} />}
            </g>
          </g>
        )}
      </g>
    )
  })

  // ---------------- the audit card (b3–b4) ----------------
  const CD = P
    ? { x0: 24, x1: 516, y0: 400, y1: 644, title: [76, 434], l1: 472, l2: 512, fx: [230, 340], ck: [418, 486], strike: 556, post: [360, 552], pill: [256, 606], q: [478, 436] }
    : { x0: 480, x1: 920, y0: 110, y1: 440, title: [544, 152], l1: 202, l2: 286, fx: [520, 520], fdy: 32, ck: [860, 860], strike: 368, post: [860, 362], pill: [690, 414], q: [880, 152] }
  const slide = A.p('finding', 0.6, 0, easeInOut)
  const cdx = P ? 0 : (1 - slide) * 60, cdy = P ? (1 - slide) * 60 : 0
  const strip = s => String(s).replace(/\s*✓$/, '')
  const cardEls = cardO > 0.001 && (
    <g opacity={cardO} transform={`translate(${cdx} ${cdy})`}>
      <rect x={CD.x0} y={CD.y0} width={CD.x1 - CD.x0} height={CD.y1 - CD.y0} rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <Clipboard x={CD.title[0] - 30} y={CD.title[1] - 7} s={0.9} />
      <Txt x={CD.title[0]} y={CD.title[1]} s={P ? 20 : 22} w={800} anchor="start">Audit finding</Txt>
      {AU.lines.map(([orig, fix], k) => {
        const y = k ? CD.l2 : CD.l1
        const lo = A.p(k ? 'public' : 'tel3', 0.4)
        const fo = A.p(k ? 'three' : 'ssh', 0.4)
        const fxX = P ? CD.fx[k] : CD.fx[0]
        const fy = P ? y : y + CD.fdy
        const ow = orig.length * fs * 0.5
        return (
          <g key={k}>
            <Txt x={P ? 40 : 510} y={y} s={fs} w={700} anchor="start" o={lo}>{orig}</Txt>
            {fo > 0.001 && <line x1={P ? 40 : 510} y1={y - 6} x2={(P ? 40 : 510) + ow * fo} y2={y - 6} stroke="var(--text-secondary)" strokeWidth="2" opacity={0.7} />}
            <Mono x={fxX} y={fy} s={ms} o={fo}>{`→ ${strip(fix)}`}</Mono>
            <Check x={P ? CD.ck[k] : CD.ck[0]} y={fy - 7} o={A.p(k ? 'three' : 'ssh', 0.4, 0.3)} />
          </g>
        )
      })}
      <Qmark x={CD.q[0]} y={CD.q[1]} s={0.8} o={A.p('both', 0.4) * (1 - A.p('ssh', 0.3))} />
      {(() => {
        const so = A.p('port4', 0.4), sw = A.p('port4', 0.5, 0.4)
        const x0 = P ? 40 : 510, w = AU.struck.length * fs * 0.52
        return (
          <g opacity={so}>
            <Txt x={x0} y={CD.strike} s={fs} w={700} anchor="start" fill="var(--text-secondary)">{AU.struck}</Txt>
            {sw > 0.001 && <line x1={x0 - 4} y1={CD.strike - 6} x2={x0 - 4 + (w + 8) * sw} y2={CD.strike - 6} stroke="var(--warning)" strokeWidth="3.5" strokeLinecap="round" />}
          </g>
        )
      })()}
      <Postcard x={CD.post[0]} y={CD.post[1]} o={A.p('plain', 0.4)} />
      <Pill x={CD.pill[0]} y={CD.pill[1]} text={AU.pill} s={fs} c="var(--text-primary)" o={A.p('number', 0.4)} />
      <Check x={CD.pill[0] + AU.pill.length * fs * 0.28 + 30} y={CD.pill[1] - 6} o={A.p('habit', 0.4)} />
      <Burst x={CD.pill[0] + AU.pill.length * fs * 0.28 + 30} y={CD.pill[1] - 6} s={A.since('habit')} r={16} reduced={R} />
    </g>
  )

  // ---------------- b0: the pattern (postcard → lock), then it becomes the table's header on «line them up» ----------------
  const m = A.p('line', 0.9, 0, easeInOut)
  const at = (from, to) => [mix(from[0], to[0], m), mix(from[1], to[1], m)]
  const HD = P
    ? { plain: [[56, 352], [40, 96]], sec: [[316, 352], [172, 96]], post: [130, 270], lock: [400, 270], arr: [196, 336, 270], exam: [[190, 450], [392, 94]], clip: [[330, 444], [478, 88]] }
    : { plain: [[220, 352], [76, 90]], sec: [[620, 352], [470, 90]], post: [290, 270], lock: [670, 270], arr: [360, 600, 270], exam: [[420, 440], [744, 88]], clip: [[560, 434], [860, 82]] }
  const hs = mix(P ? 24 : 26, P ? 20 : 21, m)
  const faint = A.p('pattern', 0.5)
  // the pattern picture leaves quickly so no faint ghost of it lingers while the header slides up
  const introO = 1 - A.p('line', 0.4)
  const [pl, se, ex, cb] = [at(...HD.plain), at(...HD.sec), at(...HD.exam), at(...HD.clip)]
  const hdr = (
    <g opacity={tableO}>
      <rect x={tbl.x0} y={tbl.y0} width={tbl.x1 - tbl.x0} height={tbl.y1 - tbl.y0} rx="16" fill="none" stroke="var(--border)" strokeWidth="2" opacity={A.p('line', 0.6, 0.3)} />
      {frameGlow > 0.001 && <rect x={tbl.x0 - 4} y={tbl.y0 - 4} width={tbl.x1 - tbl.x0 + 8} height={tbl.y1 - tbl.y0 + 8} rx="18" fill="none" stroke="var(--warning)" strokeWidth="5" opacity={0.6 * clamp(frameGlow)} />}
      {introO > 0.001 && (
        <g opacity={introO}>
          <g transform={`translate(${HD.post[0]} ${HD.post[1]}) scale(2.4)`}><Postcard x={0} y={0} o={Math.max(0.35 * faint, A.p('old', 0.4))} /></g>
          <g opacity={Math.max(0.35 * faint, A.p('newer', 0.4))}><Arrow x1={HD.arr[0]} y1={HD.arr[2]} x2={HD.arr[1]} y2={HD.arr[2]} /></g>
          <g opacity={Math.max(0.35 * faint, A.p('newer', 0.4, 0.3))} transform={`translate(${HD.lock[0]} ${HD.lock[1]}) scale(2.2)`}><Glyph kind="lock" c="var(--text-primary)" /></g>
        </g>
      )}
      <Txt x={pl[0]} y={pl[1]} s={hs} w={800} anchor="start" fill="var(--text-secondary)" o={A.p('old', 0.4)}>{TB.head[0]}</Txt>
      <Txt x={se[0]} y={se[1]} s={hs} w={800} anchor="start" o={A.p('securely', 0.4)}>{P ? `→ ${TB.head[1]}` : TB.head[1]}</Txt>
      <Pill x={ex[0]} y={ex[1] - 2} text="exam" s={19} c="var(--text-primary)" o={A.p('exam', 0.4, 0, backOut)} />
      <g transform={`translate(${cb[0]} ${cb[1] - 8}) scale(${mix(1.3, 0.8, m)})`}><Clipboard x={0} y={0} o={A.p('audit', 0.4, 0, backOut)} /></g>
    </g>
  )

  // ---------------- b5–b7: the booking server's doors ----------------
  const bO = A.p('#5', 0.5)
  const yTop = P ? BL.yTop : 60
  const G = doorGeo(P, { y_top: yTop })
  const lit = A.p('listening', 0.4)
  const offK = A.p('off', 0.5)
  const ftpO = b === 5 ? 1 - offK : b === 6 ? 0 : A.p('default', 0.5) * (1 - A.p('switch', 0.5)) + A.p('mistake', 0.5)
  const doors = BL.doors.map(d => {
    let o = 1, state = lit > 0.5 ? 'lit' : 'shut', glow = 0, name = d.name, nameO = 1
    if (d.off) o = d.id === 'ftp' ? ftpO : 1 - offK
    if (d.id === 'ftp' && b === 7) {
      state = A.p('mistake', 0.3) > 0.5 ? 'open' : 'shut'
      glow = A.p('mistake', 0.4)
      if (P) nameO = 1 - A.p('default', 0.4) * (1 - A.p('switch', 0.3))
    }
    if (d.id === 'http' && A.p('redirect', 0.3) > 0.5) name = `${d.name} → 443`
    return { ...d, o, state, glow, name, nameO }
  })
  const knockO = between(A, 'knock', 'first', 0.3)
  const fwX = P ? 150 : 480, fwY = P ? 460 : 150
  const fwIn = A.p('fw5', 0.7, 0, easeInOut)
  const morph = A.p('access', 0.7, 0, easeInOut)
  const fwO = fwIn * (1 - morph)
  const roofTag = !P ? { text: LB.layer1, o: A.p('switch', 0.4, 0.5) } : undefined

  // allow list
  const L = P
    ? { x0: 24, x1: 516, y0: 76, y1: 258, title: 100, head: 130, cols: [40, 200, 340], r1: 162, red: 184, r2: 214, r3: 244, imp: null }
    : { x0: 40, x1: 430, y0: 186, y1: 418, title: 214, head: 246, cols: [56, 200, 306], r1: 282, red: 306, r2: 340, r3: 376, imp: 400 }
  const listO = A.p('needed', 0.5) * until(A, 7, 0.5)
  const rowCells = (cells, y, o, key) => o > 0.001 && (
    <g key={key} opacity={o}>
      {cells.map((c, k) => <Txt key={k} x={L.cols[k]} y={y} s={19} w={k === 0 ? 800 : 700} anchor="start" mono={k === 1}>{c}</Txt>)}
    </g>
  )
  const crossed = AL.crossed
  const crossPos = P
    ? [[40, 300], [170, 300], [40, 342], [40, 384]]
    : (() => { let x = 40; return crossed.map(([n]) => { const p = [x, 452]; x += Math.round((n.length + 2) * 18 * 0.56 + 28) + 10; return p }) })()
  // chips "1" / "2" and the tag
  const chipsO = P ? until(A, 6, 0.4) : until(A, 7, 0.4)
  const C1 = P ? { one: [52, 300], tag: [40, 342], two: [52, 392] } : { one: [56, 112], tag: [84, 112], two: [56, 160] }

  // lab strip etc. (b7)
  const labO = A.p('twelve', 0.5)
  const LS = P ? { x: 24, y: 56, w: 492 } : { x: 40, y: 462, w: 500 }
  const echo = P ? [40, 146] : [40, 436]
  const l1At = [40, 190]
  const card = P ? { x0: 24, x1: 284, y0: 542, y1: 626, h: 564, n: 592, l: 618 } : { x0: 40, x1: 430, y0: 300, y1: 410, h: 328, n: 362, l: 394 }
  const cardO2 = A.p('access', 0.5, 0.3)
  const sepO = A.p('separate', 0.4) * (1 - A.p('plays', 0.4))
  const sepAt = P ? [40, 234] : [40, 262]
  const l2At = P ? [40, 234, 'start'] : [540, 100, 'end']
  // the login probe (b7 «stops»)
  const prP = A.p('mistake', 1.2, 0.8, easeInOut)
  const prPos = P ? [150, mix(270, 330, prP)] : [mix(90, 320, prP), 150]
  const prO = b === 7 ? A.p('mistake', 0.3, 0.8) : 0
  const stopO = A.p('stops', 0.3)
  const xAt = P ? [150, 374] : [410, 150]

  return (
    <g>
      {/* ---- table + audit ---- */}
      {b <= 5 && hdr}
      {b <= 5 && <g opacity={tableO}>{tableEls}</g>}
      {cardEls}

      {/* ---- doors ---- */}
      {bO > 0.001 && (
        <g opacity={bO}>
          <Txt x={40} y={P ? 60 : 62} s={P ? 20 : 22} w={800} anchor="start" o={A.p('closing', 0.4) * (P ? 1 - A.p('twelve', 0.4) : 1)}>{V.closeTitle}</Txt>
          <DoorBuilding P={P} y_top={yTop} doors={doors} name={BL.name} addr={BL.addr} roofTag={roofTag} />
          {BL.doors.map((d, i) => {
            const g = G.door(i)
            const o = knockO * (d.off ? 1 - offK : 1)
            return <Knock key={d.id} x={G.x0 - 8} y={g.cy} s={A.since('knock') - i * 0.12} o={o} />
          })}
          {P && b === 7 && (() => {
            const g = G.door(2)
            const o = A.p('default', 0.4) * (1 - A.p('switch', 0.3))
            return <Txt x={g.nameX} y={g.nameY} s={19} w={800} anchor="start" fill="var(--warning)" o={o}>{LB.defaultLogin}</Txt>
          })()}
          {!P && <Pill x={548} y={G.door(2).cy + 7} text={LB.defaultLogin} s={19} c="var(--warning)" anchor="end" o={A.p('default', 0.4) * (1 - A.p('switch', 0.3))} />}
          {/* 1 / 2 + the tag */}
          <g opacity={chipsO}>
            <NumChip x={C1.one[0]} y={C1.one[1]} n="1" o={A.p('first', 0.4, 0, backOut)} />
            <Pill x={C1.tag[0]} y={C1.tag[1] + 7} text={V.noService} s={19} c="var(--text-primary)" anchor="start" o={A.p('running', 0.4)} />
            <NumChip x={C1.two[0]} y={C1.two[1]} n="2" o={A.p('second', 0.4, 0, backOut)} />
          </g>
          {/* the firewall (EdgeStrip's), sliding in front of the building */}
          <EdgeStrip P={P} t={t} reduced={R} slots={{ fw: [fwX - (1 - fwIn) * 60, fwY] }} o={{ clinic: 0, net: 0, cloud: 0, links: 0, fw: fwO }} />
          {/* … and CloudGW in its place */}
          {morph > 0.001 && (
            <g>
              <Device type="router" x={fwX} y={fwY} s={(P ? 0.75 : 0.85) * (0.6 + 0.4 * morph)} o={morph} />
              <Txt x={fwX} y={P ? 506 : 200} s={P ? 20 : 21} w={800} o={A.p('cloudgw', 0.4)}>{LB.router}</Txt>
              <Txt x={P ? fwX : 520} y={P ? 530 : 226} s={19} w={600} anchor={P ? 'middle' : 'end'} fill="var(--text-secondary)" o={A.p('gateway', 0.4)}>{LB.routerSub}</Txt>
            </g>
          )}
          {/* the allow list */}
          {listO > 0.001 && (
            <g opacity={listO}>
              <rect x={L.x0} y={L.y0} width={L.x1 - L.x0} height={L.y1 - L.y0} rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
              <Txt x={L.cols[0]} y={L.title} s={20} w={800} anchor="start" o={A.p('list', 0.4)}>{AL.title}</Txt>
              {['who', 'port', 'from'].map((h, k) => <Txt key={h} x={L.cols[k]} y={L.head} s={19} w={700} anchor="start" fill="var(--text-secondary)">{h}</Txt>)}
              {(() => {
                const o = A.p('sources', 0.4)
                if (o <= 0.001) return null
                return <rect x={L.cols[2] - 10} y={L.head - 24} width={L.x1 - L.cols[2] + 2} height={L.r2 - L.head + 34} rx="8" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" opacity={o} />
              })()}
              {rowCells(['Customers', 'TCP 443', 'anywhere'], L.r1, A.p('customers', 0.4), 'r1')}
              {P
                ? <Txt x={L.cols[1]} y={L.red} s={19} w={700} anchor="start" mono o={A.p('redirect', 0.4)}>TCP 80→443</Txt>
                : <Txt x={L.cols[0] + 16} y={L.red} s={18} w={700} anchor="start" o={A.p('redirect', 0.4)}>{AL.redirect}</Txt>}
              {rowCells(['IT staff', 'TCP 22', 'clinic only'], L.r2, A.p('staff', 0.4), 'r2')}
              <Txt x={L.cols[0]} y={L.r3} s={19} w={700} anchor="start" mono o={A.p('dn5', 0.4) * (1 - A.p('everyone', 0.3))}>{AL.deny}</Txt>
              {rowCells(P ? ['Everyone else', 'nothing', '(implicit deny)'] : ['Everyone else', 'nothing'], L.r3, A.p('everyone', 0.4), 'r3')}
              {!P && <Txt x={L.cols[1]} y={L.imp} s={18} w={700} anchor="start" fill="var(--text-secondary)" o={A.p('everyone', 0.4, 0.2)}>(implicit deny)</Txt>}
            </g>
          )}
          {crossed.map(([n, cue], k) => {
            const o = A.p(cue, 0.35, 0, backOut) * until(A, 7, 0.4)
            if (o <= 0.001) return null
            return <Pill key={cue} x={crossPos[k][0]} y={crossPos[k][1]} text={`✕ ${n}`} s={P ? 19 : 18} c="var(--text-primary)" anchor="start" o={o} />
          })}
          {/* b7: the lab pointer, one layer at a time */}
          <LabStrip P={P} x={LS.x} y={LS.y} w={LS.w} lab={LB.lab} text={LB.text} p={A.p('twelve', 1.0)} o={labO} items={[{ dev: 'router', o: A.p('packet', 0.4) }]} />
          <Pill x={echo[0]} y={echo[1]} text={LB.customers} s={19} c="var(--text-primary)" anchor="start" o={A.p('cust7', 0.4)} />
          {cardO2 > 0.001 && (
            <g opacity={cardO2}>
              <rect x={card.x0} y={card.y0} width={card.x1 - card.x0} height={card.y1 - card.y0} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
              <Txt x={card.x0 + 14} y={card.h} s={19} w={700} anchor="start" fill="var(--text-secondary)" o={A.p('rules', 0.4) * (1 - A.p('stops', 0.3))}>{LB.acl.header}</Txt>
              {/* b7 «stops»: the verdict sits on the access list, the login itself only gets the ✕ */}
              <Txt x={card.x0 + 14} y={card.h} s={19} w={800} anchor="start" o={A.p('stops', 0.4, 0.3)}>still stops it</Txt>
              <Check x={card.x0 + 186} y={card.h - 7} o={A.p('stops', 0.4, 0.4)} />
              <Burst x={card.x0 + 186} y={card.h - 7} s={A.since('stops') - 0.4} r={16} reduced={R} />
              <Txt x={card.x0 + 14} y={card.n} s={19} w={800} anchor="start" mono>{LB.acl.name}</Txt>
              {(() => { const o = A.p('web', 0.4); return o > 0.001 && <rect x={card.x0 + 9} y={card.l - 18} width={P ? 80 : 8 * 19 * CW + 10} height="25" rx="6" fill="var(--warning)" opacity={0.3 * o} /> })()}
              <Txt x={card.x0 + 14} y={card.l} s={19} w={700} anchor="start" mono={!P}>{LB.acl.lines}</Txt>
            </g>
          )}
          <Pill x={sepAt[0]} y={sepAt[1]} text={LB.noFirewall} s={19} c="var(--text-primary)" anchor="start" o={sepO} />
          <Pill x={l2At[0]} y={l2At[1]} text={LB.layer2} s={19} c="var(--text-primary)" anchor={l2At[2]} o={A.p('plays', 0.4)} />
          {P && <Pill x={l1At[0]} y={l1At[1]} text={LB.layer1} s={19} c="var(--text-primary)" anchor="start" o={A.p('switch', 0.4, 0.5)} />}
          {prO > 0.001 && <Pill x={prPos[0]} y={prPos[1] + 7} text="FTP login" s={19} c="var(--text-primary)" o={prO} />}
          <XBadge x={xAt[0]} y={xAt[1]} tone="neutral" o={stopO} />
        </g>
      )}
    </g>
  )
}

registerAnims({ 'secure-pairs': SecurePairs })

registerAnims({ 'cast-types': CastTypes })

// ======================================================================================================================
// P2-13 · port-list — The whole list in one place (`port-memory`)
// ======================================================================================================================

// the five spoken groups (by the beat each number is named in)
const PM_GROUPS = [['20', '21', '22', '23', '25'], ['53', '67', '68', '69'], ['80', '123', '161', '162'], ['389', '636', '443', '5060', '5061'], ['514', '587', '445', '1433', '3389']]
const groupOf = n => PM_GROUPS.findIndex(g => g.includes(n))
// names that appear later than their number (b1: the numbers count up first, then the names)
const NAME_CUE = { 20: 'ftp', 21: 'ftp', 22: 'ssh', 23: 'telnet' }

function HookIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="3.5" strokeLinecap="round">
      <path d={`M ${x} ${y - 22} L ${x} ${y + 6} A 10 10 0 0 1 ${x - 20} ${y + 6} L ${x - 20} ${y}`} />
      <circle cx={x} cy={y - 26} r="4" />
    </g>
  )
}
function ClockIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round">
      <circle cx={x} cy={y} r="13" fill="var(--surface)" />
      <path d={`M ${x} ${y - 8} L ${x} ${y} L ${x + 6} ${y + 4}`} />
    </g>
  )
}
function Badge({ x, y, kind, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y})`}>
      <circle r="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      <g transform={kind === 'lock' ? 'translate(0 -2) scale(0.62)' : 'scale(0.55)'}><Glyph kind={kind} c="var(--text-primary)" /></g>
    </g>
  )
}

function PortMemory({ A, P, scene }) {
  const b = A.b, R = A.reduced
  const V = scene.visual
  const ent = V.rows.flatMap((row, r) => row.map(([num, name, tr, cue], i) => ({ num, name, tr, cue, r, i, g: groupOf(num) })))
  const byNum = Object.fromEntries(ent.map(e => [e.num, e]))
  const numO = e => A.p(e.cue, 0.35, 0, backOut)
  const nameO = e => A.p(NAME_CUE[e.num] || e.cue, 0.4, NAME_CUE[e.num] ? 0 : 0.15)

  // ---------------- desktop: two number rows ----------------
  const slot = e => (e.r === 0 ? { x: 90 + 78 * e.i, y: 146, w: 72, ny: 172 } : { x: 84 + 72 * e.i, y: 326, w: 66, ny: 352 })
  const pulse = bump(A.since('list'), 1.0)
  const gapO = until(A, 1)
  const clusterK = A.p('groups', 0.9, 0, easeInOut)
  const dotsShown = A.p('twenty', 0.5)

  if (!P) {
    const arcO = until(A, 6)
    const arc = (a, c, depth, p, color, key, above) => {
      if (p <= 0.001) return null
      const sa = slot(byNum[a]), sc = slot(byNum[c])
      const y0 = above ? sa.y + 4 : sa.y + 108, sgn = above ? -1 : 1
      const pts = Array.from({ length: 25 }, (_, k) => { const u = k / 24; return [mix(sa.x, sc.x, u), y0 + sgn * depth * Math.sin(Math.PI * u)] })
      const pp = partial(pts, p)
      const last = pp[pp.length - 1], prev = pp[Math.max(0, pp.length - 2)]
      const ang = Math.atan2(last[1] - prev[1], last[0] - prev[0])
      return (
        <g key={key}>
          <path d={dOf(pp)} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
          {p > 0.95 && <path d={`M ${last[0]} ${last[1]} L ${last[0] - 11 * Math.cos(ang) + 6 * Math.sin(ang)} ${last[1] - 11 * Math.sin(ang) - 6 * Math.cos(ang)} L ${last[0] - 11 * Math.cos(ang) - 6 * Math.sin(ang)} ${last[1] - 11 * Math.sin(ang) + 6 * Math.cos(ang)} Z`} fill={color} />}
        </g>
      )
    }
    const elbowP = A.p('fortythree', 0.9, 0, easeInOut)
    const s80 = slot(byNum['80']), s443 = slot(byNum['443'])
    const elbow = [[s80.x, 250], [s80.x, 272], [s443.x, 272], [s443.x, 322]]
    const ep = partial(elbow, elbowP)
    const shelfO = A.p('port', 0.5)
    const shelfItems = V.shelf.items
    const shelfPos = shelfItems.map((_, k) => 56 + shelfItems.slice(0, k).reduce((acc, [txt]) => acc + Math.round(txt.length * 19 * 0.56 + 28) + 12, 0))
    const ikeText = A.p('fortyfive', 0.3) > 0.5 ? `${V.shelf.ike} ${V.shelf.ikeAdd}` : V.shelf.ike
    const sipGlow = A.p('sip5', 0.4)
    const cardO = A.p('finally', 0.5)
    // b7: which look-alike pair is lit (from its first cue until the next pair's), and the pairs already shown
    const LA = V.lookAlikes
    const act = k => A.p(LA[k][2], 0.3, 0.2) * (k + 1 < LA.length ? 1 - A.p(LA[k + 1][2], 0.2) : 1)
    const tileHi = n => Math.max(0, ...LA.map((p, k) => (p[4].includes(n) ? act(k) : 0)))
    const tileDone = n => Math.max(0, ...LA.map((p, k) => (p[4].includes(n) && k + 1 < LA.length ? A.p(LA[k + 1][2], 0.35) : 0)))
    return (
      <g>
        <g>
          <Txt x={40} y={60} s={21} w={800} anchor="start" fill="var(--text-secondary)" o={1 - cardO}>{V.title}</Txt>
          <Txt x={40} y={60} s={21} w={800} anchor="start" o={cardO}>Look-alikes that cost points</Txt>
          {/* slots and entries */}
          {ent.map(e => {
            const s = slot(e), no = numO(e), nmo = nameO(e)
            const lines = e.name.includes(' ') ? e.name.split(' ') : [e.name]
            const glow = (e.num === '5060' || e.num === '5061' ? sipGlow * until(A, 6) : 0) + tileHi(e.num)
            return (
              <g key={e.num} opacity={1 - 0.5 * cardO * (1 - clamp(tileHi(e.num) + 0.5 * tileDone(e.num)))}>
                {/* only the spoken pair is full yellow; pairs already spoken step back to a 35% outline */}
                {(tileHi(e.num) > 0.001 || tileDone(e.num) > 0.001) && <rect x={s.x - s.w / 2 - 3} y={s.y - 3} width={s.w + 6} height="110" rx="11" fill="none" stroke="var(--warning)" strokeWidth={2 + tileHi(e.num)} opacity={Math.max(tileHi(e.num), 0.35 * tileDone(e.num))} />}
                {glow > 0.001 && <rect x={s.x - s.w / 2 - 4} y={s.y - 4} width={s.w + 8} height="112" rx="12" fill="var(--warning)" opacity={0.28 * glow} />}
                <rect x={s.x - s.w / 2} y={s.y} width={s.w} height="104" rx="10" fill={no > 0.5 ? 'var(--surface)' : 'none'} stroke={pulse > 0.01 ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={1.5 + 1.5 * pulse} strokeDasharray={no > 0.5 ? undefined : '5 5'} />
                <Mono x={s.x} y={s.ny} s={20} w={800} anchor="middle" o={no}>{e.num}</Mono>
                {lines.map((l, k) => <Txt key={k} x={s.x} y={s.ny + 26 + k * 21} s={19} w={700} o={nmo}>{l}</Txt>)}
                <Txt x={s.x} y={s.ny + 70} s={18} w={700} fill="var(--text-secondary)" o={no}>{e.tr}</Txt>
              </g>
            )
          })}
          {/* b0: one dot per port, scattered («twenty entries cold»), then in five small groups */}
          {dotsShown * gapO > 0.001 && (
            <g opacity={dotsShown * gapO}>
              {ent.map((e, k) => {
                const sc = [400 + ((k * 137) % 480), 92 + ((k * 53) % 36)]
                const cl = [420 + 110 * e.g + ((k % 3) - 1) * 14, 110 + ((k % 2) * 2 - 1) * 8]
                return <circle key={k} cx={mix(sc[0], cl[0], clusterK)} cy={mix(sc[1], cl[1], clusterK)} r="6" fill="var(--accent-purple)" />
              })}
              <Txt x={380} y={117} s={19} w={700} anchor="end" fill="var(--text-secondary)" o={1 - clusterK}>one dot = one port</Txt>
              <Txt x={380} y={117} s={19} w={700} anchor="end" fill="var(--text-secondary)" o={clusterK}>five small groups</Txt>
            </g>
          )}
          {/* b0 */}
          <g opacity={gapO}>
            <HookIcon x={140} y={300} o={A.p('hooks', 0.4, 0, backOut)} />
            <Pill x={380} y={300} text={V.tags.both[0]} s={20} c="var(--text-primary)" o={A.p('both', 0.4)} />
            <Pill x={660} y={300} text={V.tags.both[1]} s={20} c="var(--text-primary)" o={A.p('svc', 0.4)} />
          </g>
          {/* b1–b3 hooks in the gap */}
          <Pill x={slot(byNum['25']).x} y={278} text={V.tags.servers} s={18} c="var(--text-primary)" o={A.p('servers', 0.4) * until(A, 2)} />
          {(() => {
            const o = until(A, 3), s67 = slot(byNum['67']), s68 = slot(byNum['68']), s69 = slot(byNum['69'])
            const mid = (s67.x + s68.x) / 2
            return (
              <g opacity={o}>
                <Pill x={mid} y={278} text={V.tags.pair} s={18} c="var(--text-primary)" o={A.p('sixtyeight', 0.4, 0.3)} />
                <Arrow x1={mid + 80} y1={272} x2={s69.x} y2={256} p={A.p('booting', 0.5)} />
                <Txt x={s69.x + 24} y={286} s={18} w={800} anchor="start" o={A.p('booting', 0.4, 0.3)}>{V.tags.then}</Txt>
              </g>
            )
          })()}
          {(() => {
            const o = until(A, 4), s123 = slot(byNum['123']), s161 = slot(byNum['161']), s162 = slot(byNum['162'])
            return (
              <g opacity={o}>
                <ClockIcon x={s123.x} y={276} o={A.p('keep', 0.4, 0, backOut)} />
                <Txt x={s161.x} y={284} s={18} w={800} o={A.p('asks', 0.4)}>{V.tags.poll}</Txt>
                <Arrow x1={s161.x} y1={292} x2={s161.x} y2={322} p={A.p('asks', 0.5)} />
                <g opacity={A.p('alarm', 0.4, 0, backOut)} transform={`translate(${s162.x} ${302}) scale(0.8)`}><Glyph kind="bell" c="var(--text-primary)" /></g>
              </g>
            )
          })()}
          {/* b4: secure sits higher */}
          <g opacity={arcO}>
            <Pill x={880} y={306} text={`↑ ${V.tags.up}`} s={19} c="var(--text-primary)" o={A.p('higher', 0.4) * until(A, 5)} />
            {arc('389', '636', 30, A.p('thirtysix', 0.7, 0, easeInOut), 'var(--text-primary)', 'a1')}
            {elbowP > 0.001 && <path d={dOf(ep)} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />}
            {elbowP > 0.95 && <path d={`M ${s443.x} 324 L ${s443.x - 6} 313 L ${s443.x + 6} 313 Z`} fill="var(--text-primary)" />}
            {arc('5060', '5061', 22, A.p('sixtyone', 0.6, 0, easeInOut), 'var(--text-primary)', 'a3')}
            {arc('23', '22', 22, A.p('exception', 0.7, 0, easeInOut), 'var(--warning)', 'a4', true)}
            <Txt x={(slot(byNum['22']).x + slot(byNum['23']).x) / 2} y={112} s={18} w={800} fill="var(--warning)" o={A.p('exception', 0.4, 0.4)}>{V.arcs[3][2]}</Txt>
          </g>
          {/* b5 */}
          <Badge x={s443.x + 30} y={314} kind="lock" o={A.p('padlock', 0.4, 0, backOut) * until(A, 7)} />
          <Badge x={slot(byNum['445']).x + 30} y={314} kind="folder" o={A.p('folder', 0.4, 0, backOut) * until(A, 7)} />
          {(() => {
            const o = A.p('fourdigit', 0.5)
            if (o <= 0.001) return null
            const x0 = slot(byNum['1433']).x - 33, x1 = slot(byNum['5061']).x + 33
            return (
              <g opacity={o * until(A, 6)}>
                <path d={`M ${x0} 318 L ${x0} 306 L ${x1} 306 L ${x1} 318`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
                <Pill x={(slot(byNum['1433']).x + slot(byNum['3389']).x) / 2} y={292} text={V.tags.microsoft} s={18} c="var(--text-primary)" o={A.p('microsoft', 0.4)} />
                <Pill x={(slot(byNum['5060']).x + slot(byNum['5061']).x) / 2} y={292} text="voice" s={18} c="var(--text-primary)" o={A.p('microsoft', 0.4, 0.3)} />
              </g>
            )
          })()}
          {/* b6: the No ports shelf */}
          {shelfO > 0.001 && (
            <g opacity={shelfO}>
              <rect x={40} y={444} width={530} height={70} rx="12" fill={tint('var(--accent-purple)', 10)} stroke="var(--purple-text)" strokeWidth="2" />
              <Txt x={56} y={468} s={19} w={800} anchor="start">{V.shelf.title}</Txt>
              {shelfItems.map(([txt, cue], k) => {
                const hi = tileHi(txt), w = Math.round(txt.length * 19 * 0.56 + 28)
                return (
                  <g key={cue}>
                    {hi > 0.001 && <rect x={shelfPos[k] - 5} y={500 - 24} width={w + 10} height={39} rx="18" fill="var(--warning)" opacity={0.35 * hi} />}
                    <Pill x={shelfPos[k]} y={500} text={txt} s={19} c="var(--text-primary)" anchor="start" o={A.p(cue, 0.4, 0, backOut)} />
                  </g>
                )
              })}
              <Pill x={910} y={490} text={ikeText} s={19} c="var(--text-primary)" anchor="end" o={A.p('ike', 0.4) * (1 - A.p(V.lookAlikes[5][2], 0.4))} />
            </g>
          )}
        </g>
        {/* b7: each look-alike pair lights up in the grid, with its caption between the rows (AH / ESP beside the shelf) */}
        {cardO > 0.001 && V.lookAlikes.map(([l, r, lc, rc, tiles], k) => {
          const o = act(k)
          if (o <= 0.001) return null
          const last = k === V.lookAlikes.length - 1
          const ro = A.p(rc, 0.4)
          if (last) {
            return (
              <g key={k} opacity={o}>
                <rect x={600} y={444} width={320} height={70} rx="12" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.5" />
                <Txt x={616} y={472} s={20} w={700} anchor="start">{l}</Txt>
                <Txt x={616} y={501} s={20} w={700} anchor="start" o={ro}><tspan fill="var(--text-secondary)" fontWeight="800">vs </tspan>{r}</Txt>
                <Check x={890} y={490} o={A.p('encrypts', 0.4)} />
                <Burst x={890} y={490} s={A.since('encrypts')} r={16} reduced={R} />
              </g>
            )
          }
          const lw = l.length * 20 * 0.57, rw = (r.length + 3) * 20 * 0.57
          const w = lw + rw + 36, x0 = 480 - w / 2
          return (
            <g key={k} opacity={o}>
              {tiles.map(n => {
                const sl = slot(byNum[n])
                const tx = clamp(sl.x, x0 + 14, x0 + w - 14)
                return byNum[n].r === 0
                  ? <line key={n} x1={sl.x} y1={250} x2={tx} y2={264} stroke="var(--warning)" strokeWidth="2.5" />
                  : <line key={n} x1={sl.x} y1={326} x2={tx} y2={300} stroke="var(--warning)" strokeWidth="2.5" />
              })}
              <rect x={x0} y={264} width={w} height={36} rx="12" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.5" />
              <Txt x={x0 + 16} y={289} s={20} w={700} anchor="start">{l}</Txt>
              <Txt x={x0 + 22 + lw} y={289} s={20} w={700} anchor="start" o={ro}><tspan fill="var(--text-secondary)" fontWeight="800">vs </tspan>{r}</Txt>
            </g>
          )
        })}
      </g>
    )
  }

  // ---------------- phone: "learned so far" strip + one group card per beat ----------------
  const ms = 19, cw = ms * CW
  // strip tokens, wrapped at 40 characters, each group fading in when its beat ends
  const tokens = PM_GROUPS.flatMap((g, gi) => g.map(n => ({ n, gi })))
  const placed = tokens.reduce((acc, tk) => {
    const prev = acc[acc.length - 1]
    let line = prev ? prev.line : 0, col = prev ? prev.col + prev.n.length + 1 : 0
    if (col + tk.n.length > 40) { line += 1; col = 0 }
    acc.push({ ...tk, line, col, x: 40 + col * cw, y: 66 + line * 25 })
    return acc
  }, [])
  const groupDone = gi => A.p('#' + (gi + 2), 0.5)
  const emptyO = 1 - groupDone(0)
  const stripPulse = bump(A.since('list'), 1.0)
  // group cards
  const CARD = { x0: 24, x1: 516, y0: 136, y1: 636, title: 170, first: 214, pitch: 52 }
  const cardOf = k => A.p('#' + k, 0.4) * until(A, k + 1, 0.4)
  const rowLine = (txt, y, o, key, fill) => <Mono key={key} x={40} y={y} s={ms} o={o} fill={fill}>{txt}</Mono>
  const entryRow = (num, k, nameOverride) => {
    const e = byNum[num]
    const y = CARD.first + k * CARD.pitch
    const pre = `${e.num} · ${e.tr}`
    return (
      <g key={num}>
        {rowLine(pre, y, numO(e), 'a')}
        <Mono x={40 + pre.length * cw} y={y} s={ms} o={nameO(e)}>{` · ${nameOverride || e.name}`}</Mono>
      </g>
    )
  }
  const cardFrame = (k, title, titleO = 1) => (
    <>
      <rect x={CARD.x0} y={CARD.y0} width={CARD.x1 - CARD.x0} height={CARD.y1 - CARD.y0} rx="16" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
      <Txt x={40} y={CARD.title} s={20} w={800} anchor="start" o={titleO}>{title}</Txt>
    </>
  )
  const rowY = k => CARD.first + k * CARD.pitch
  const lookO = A.p('finally', 0.5)
  return (
    <g>
      {/* the strip */}
      <g opacity={1 - 0.85 * lookO}>
        <rect x={24} y={36} width={492} height={88} rx="12" fill={tint('var(--accent-purple)', 8)} stroke={stripPulse > 0.01 ? 'var(--text-primary)' : 'var(--purple-text)'} strokeWidth={2 + 1.5 * stripPulse} />
        <Txt x={270} y={88} s={19} w={700} fill="var(--text-secondary)" o={emptyO}>learned so far</Txt>
        {placed.map((p, i) => <Mono key={i} x={p.x} y={p.y} s={ms} w={800} o={groupDone(p.gi)}>{p.n}</Mono>)}
      </g>
      {/* b0: hooks, both ways, the dots */}
      {b === 0 && (
        <g>
          <HookIcon x={280} y={236} o={A.p('hooks', 0.4, 0, backOut)} />
          <Pill x={270} y={306} text={V.tags.both[0]} s={19} c="var(--text-primary)" o={A.p('both', 0.4)} />
          <Pill x={270} y={356} text={V.tags.both[1]} s={19} c="var(--text-primary)" o={A.p('svc', 0.4)} />
          {dotsShown > 0.001 && ent.map((e, k) => {
            const sc = [60 + ((k * 137) % 420), 440 + ((k * 53) % 170)]
            const cl = [80 + 95 * e.g + ((k % 3) - 1) * 16, 530 + ((k % 2) * 2 - 1) * 12 + ((k % 4) - 1.5) * 6]
            return <circle key={k} cx={mix(sc[0], cl[0], clusterK)} cy={mix(sc[1], cl[1], clusterK)} r="7" fill="var(--accent-purple)" opacity={dotsShown} />
          })}
          <Txt x={270} y={420} s={19} w={700} fill="var(--text-secondary)" o={dotsShown * (1 - clusterK)}>one dot = one port</Txt>
          <Txt x={270} y={420} s={19} w={700} fill="var(--text-secondary)" o={clusterK}>five small groups</Txt>
        </g>
      )}
      {/* b1 */}
      {cardOf(1) > 0.001 && (
        <g opacity={cardOf(1)}>
          {cardFrame(1, 'Group 1 · counts up')}
          {['20', '21', '22', '23'].map((n, k) => entryRow(n, k))}
          {entryRow('25', 4)}
          <Mono x={40 + '25 · TCP · SMTP'.length * cw} y={rowY(4)} s={ms} o={A.p('servers', 0.4)}>,</Mono>
          <Txt x={40} y={rowY(5)} s={19} w={700} anchor="start" o={A.p('servers', 0.4)}>{`↳ ${V.tags.servers}`}</Txt>
        </g>
      )}
      {/* b2 */}
      {cardOf(2) > 0.001 && (
        <g opacity={cardOf(2)}>
          {cardFrame(2, 'Group 2 · names and addresses')}
          {['53', '67', '68', '69'].map((n, k) => entryRow(n, k))}
          <Txt x={260} y={rowY(1)} s={19} w={700} anchor="start" fill="var(--text-secondary)" o={A.p('sixtyeight', 0.4, 0.3)}>server</Txt>
          <Txt x={260} y={rowY(2)} s={19} w={700} anchor="start" fill="var(--text-secondary)" o={A.p('sixtyeight', 0.4, 0.3)}>client</Txt>
          <Arrow x1={360} y1={rowY(2) - 6} x2={360} y2={rowY(3) - 12} p={A.p('booting', 0.5)} />
          <Txt x={378} y={rowY(3) - 20} s={19} w={800} anchor="start" o={A.p('booting', 0.4, 0.3)}>{V.tags.then}</Txt>
        </g>
      )}
      {/* b3 */}
      {cardOf(3) > 0.001 && (
        <g opacity={cardOf(3)}>
          {cardFrame(3, 'Web, time, and SNMP')}
          {['80', '123', '161', '162'].map((n, k) => entryRow(n, k))}
          <ClockIcon x={330} y={rowY(1) - 7} o={A.p('keep', 0.4, 0, backOut)} />
          <Pill x={330} y={rowY(2)} text={V.tags.poll} s={19} c="var(--text-primary)" o={A.p('asks', 0.4)} />
          <g opacity={A.p('alarm', 0.4, 0, backOut)} transform={`translate(${330} ${rowY(3) - 7}) scale(0.8)`}><Glyph kind="bell" c="var(--text-primary)" /></g>
        </g>
      )}
      {/* b4 */}
      {cardOf(4) > 0.001 && (
        <g opacity={cardOf(4)}>
          {cardFrame(4, '↑ Secure versions sit higher', A.p('higher', 0.4))}
          {[['389', 'eightynine', ' → 636 · LDAP → LDAPS', 'thirtysix'], ['80', 'fortythree', ' → 443 · HTTP → HTTPS', 'fortythree'], ['5060', 'sip', ' → 5061 · SIP → SIP + TLS', 'sixtyone']].map(([a, c1, rest, c2], k) => (
            <g key={a}>
              {rowLine(a, rowY(k), A.p(c1, 0.4), 'a')}
              <Mono x={40 + a.length * cw} y={rowY(k)} s={ms} o={A.p(c2, 0.4, c1 === c2 ? 0.2 : 0)}>{rest}</Mono>
            </g>
          ))}
          {(() => {
            const o = A.p('exception', 0.4)
            return o > 0.001 && (
              <g opacity={o}>
                <rect x={32} y={rowY(3) - 26} width={476} height={36} rx="8" fill={tint('var(--warning)', 20)} stroke="var(--warning)" strokeWidth="2" />
                <Mono x={40} y={rowY(3)} s={ms}>{`23 → 22 · ${V.arcs[3][2]}`}</Mono>
              </g>
            )
          })()}
        </g>
      )}
      {/* b5 */}
      {cardOf(5) > 0.001 && (
        <g opacity={cardOf(5)}>
          {cardFrame(5, 'The 400s, 500s, and big numbers')}
          {entryRow('514', 0)}{entryRow('587', 1)}{entryRow('443', 2)}{entryRow('445', 3)}{entryRow('1433', 4)}{entryRow('3389', 5)}
          <Badge x={300} y={rowY(2) - 7} kind="lock" o={A.p('padlock', 0.4, 0, backOut)} />
          <Badge x={300} y={rowY(3) - 7} kind="folder" o={A.p('folder', 0.4, 0, backOut)} />
          {(() => {
            const o = A.p('sip5', 0.4)
            return o > 0.001 && (
              <g opacity={o}>
                <rect x={32} y={rowY(6) - 26} width={300} height={36} rx="8" fill="var(--warning)" opacity={0.25} />
                <Mono x={40} y={rowY(6)} s={ms}>5060 / 5061 · SIP</Mono>
              </g>
            )
          })()}
          {(() => {
            const o = A.p('fourdigit', 0.5)
            if (o <= 0.001) return null
            const x = 370, y0 = rowY(4) - 24, y1 = rowY(6) + 6
            return (
              <g opacity={o}>
                <path d={`M ${x - 10} ${y0} L ${x} ${y0} L ${x} ${y1} L ${x - 10} ${y1}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
                <Pill x={502} y={(rowY(4) + rowY(5)) / 2 - 4} text={V.tags.microsoft} s={19} c="var(--text-primary)" anchor="end" o={A.p('microsoft', 0.4)} />
                <Pill x={502} y={rowY(6) - 4} text="voice" s={19} c="var(--text-primary)" anchor="end" o={A.p('microsoft', 0.4, 0.3)} />
              </g>
            )
          })()}
        </g>
      )}
      {/* b6: the shelf replaces the card */}
      {cardOf(6) > 0.001 && (
        <g opacity={cardOf(6) * (1 - 0.85 * lookO)}>
          <rect x={CARD.x0} y={CARD.y0} width={CARD.x1 - CARD.x0} height={CARD.y1 - CARD.y0} rx="16" fill={tint('var(--accent-purple)', 10)} stroke="var(--purple-text)" strokeWidth="2" />
          <Txt x={40} y={CARD.title} s={20} w={800} anchor="start" o={A.p('port', 0.4)}>{V.shelf.title}</Txt>
          {V.shelf.items.map(([txt, cue], k) => <Mono key={cue} x={40} y={rowY(k)} s={ms} o={A.p(cue, 0.4)}>{txt}</Mono>)}
          <Mono x={40} y={rowY(4)} s={ms} o={A.p('ike', 0.4)}>{V.shelf.ike}</Mono>
          <Mono x={40} y={rowY(5) - 16} s={ms} o={A.p('fortyfive', 0.4)}>{`  ${V.shelf.ikeAdd}`}</Mono>
        </g>
      )}
      {/* b7: the look-alike card */}
      {lookO > 0.001 && (
        <g opacity={lookO}>
          <rect x={CARD.x0} y={130} width={CARD.x1 - CARD.x0} height={500} rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          {V.lookAlikes.map(([l, r, lc, rc], k) => {
            const y = 130 + 82 * k
            return (
              <g key={k}>
                {k > 0 && <line x1={40} y1={y + 4} x2={500} y2={y + 4} stroke="var(--border)" strokeWidth="1.5" />}
                <Txt x={44} y={y + 36} s={20} w={700} anchor="start" o={A.p(lc, 0.4)}>{l}</Txt>
                <Txt x={44} y={y + 66} s={20} w={700} anchor="start" o={A.p(rc, 0.4)}><tspan fill="var(--text-secondary)" fontWeight="800">vs </tspan>{r}</Txt>
              </g>
            )
          })}
          <Check x={480} y={130 + 82 * 5 + 50} o={A.p('encrypts', 0.4)} />
          <Burst x={480} y={130 + 82 * 5 + 50} s={A.since('encrypts')} r={16} reduced={R} />
        </g>
      )}
    </g>
  )
}

registerAnims({ 'port-memory': PortMemory })
