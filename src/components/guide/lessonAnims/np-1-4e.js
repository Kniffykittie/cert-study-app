'use client'
// Chapter 1.4 video scenes, file e: Part 2, voice and tunnels. Source of truth: docs/video-plans/network-plus-1-4.md
// (APPROVED v3), scenes P2-8 voice (`sip-rtp`), P2-9 gre (`gre-wrap`) and P2-10 ipsec (`ipsec-parts`).
// - sip-rtp: two VoIP phones with two job lanes between them (signaling = SIP, media = RTP), SIP's two doors, the
//   restaurant analogy, then the EdgeStrip (phone provider · firewall · clinic phones) where RTP's high UDP ports are
//   stopped, the fix, and ticket one CLOSED + QoS.
// - gre-wrap: ticket two's tunnel, the three IP types with no ports, GRE's PacketBar (protocol 47, no encryption), why
//   GRE (routes to a group) inside IPsec, and PPTP.
// - ipsec-parts: the EdgeStrip R1 ↔ CloudGW, three piece cards (IKE, AH, ESP), tunnel vs transport mode, Dana's edge
//   policy (RuleRows) and ticket two CLOSED, the NAT close-up (AH's seal breaks; ESP + PAT → NAT traversal on UDP 4500),
//   and the final list.
// Shared drawings come from np-1-4.js (EdgeStrip, PacketBar, DoorGlyph), np-1-3.js (RuleRows, Tube, KeyIcon, Person,
// LockBadge), np-1-2.js (Glyph), np-1-2b.js (Stream) and KIT (TicketCard, ticketShot, Firewall, Device, …).
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Stream } from '@/components/guide/lessonAnims/np-1-2b'
import { RuleRows, Tube, KeyIcon, Person, LockBadge } from '@/components/guide/lessonAnims/np-1-3'
import { EdgeStrip, PacketBar, DoorGlyph, edgeSlots } from '@/components/guide/lessonAnims/np-1-4'

const { Txt, Device, Pill, Check, Arrow, Burst, XBadge, Qmark, TicketCard, ticketShot, tint, clamp, mix, bump, shake, along, typed } = KIT

// fade in on one cue, out on another (either may be a '#k' beat start)
const io = (A, a, b, d = 0.4) => A.p(a, d) * (b ? 1 - A.p(b, d) : 1)
const pulse = (A, k, d = 1.2, delay = 0) => (A.reduced ? 0 : bump(A.since(k) - delay, d))
const T = props => <Txt s={19} {...props} />
const MONO_W = 0.6 // mono glyph width in em
const pillW = (text, s = 19) => Math.round(String(text).length * s * 0.56 + 28)

// ---------- small shared bits (this file) ----------

// the help-desk ticket as a compact chip (number + optional title); done = a ✓ at its right end once closed
function TicketChip({ x, y, w, num, text, glow = 0, o = 1, done = 0, dx = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="ticket" transform={dx ? `translate(${dx} 0)` : undefined}>
      {glow > 0.001 && <rect x={x - 7} y={y - 7} width={w + 14} height="54" rx="14" fill="var(--warning)" opacity={0.35 * glow} />}
      <rect x={x} y={y} width={w} height="40" rx="8" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.5" />
      <rect x={x} y={y} width="8" height="40" rx="3" fill="var(--warning)" />
      <Txt x={x + 20} y={y + 27} s={20} w={900} anchor="start" fill="var(--warning)">{`Ticket #${num}`}</Txt>
      {text && <T x={x + 134} y={y + 27} w={700} anchor="start">{text}</T>}
      {done > 0.001 && <Check x={x + w - 24} y={y + 20} s={0.78} o={done} />}
    </g>
  )
}

// The composed CLOSED shot (motion S5): the ticket leaves its chip, goes to the centre at 1.6× while the stage dims to
// 30%, the CLOSED stamp lands across its bottom edge, then it returns on `outKey` (+ outDelay) and becomes the chip again.
function closeShot(A, P, { chip, inKey, outKey, outDelay = 0, num, lines }) {
  const W = P ? 250 : 370
  const longest = Math.max(...lines.map(l => String(l).length * 19 * 0.55)) + 48
  const Wc = Math.max(W, Math.ceil(longest))
  const H = 32 + 28 + Math.max(0, lines.length - 1) * 24 + 24
  const k = A.p(inKey, 0.6, 0, easeInOut) * (1 - A.p(outKey, 0.6, outDelay, easeInOut))
  const sh = ticketShot({ P, home: [chip.x, chip.y, chip.w / Wc], k, w: Wc, h: H })
  const stamp = A.p(inKey, 0.35, 0.55)
  const cardO = clamp(k * 4)
  const s = A.since(inKey) - 0.55
  const node = cardO > 0.001 && (
    <g>
      <TicketCard x={sh.x} y={sh.y} s={sh.s} o={cardO} stamp={stamp} title={`Ticket #${num}`} lines={lines} w={Wc} h={H} P={P} />
      {k > 0.95 && <Burst x={sh.x + Wc * 0.62 * sh.s} y={sh.y + (H + 22) * sh.s} s={s} r={40} reduced={A.reduced} />}
    </g>
  )
  return { dim: sh.dim, chipO: 1 - cardO, node, done: A.p(inKey, 0.3, 0.9) }
}

function Stopwatch({ x, y, o = 1, t = 0, reduced }) {
  if (o <= 0.001) return null
  const a = reduced ? 60 : (t * 240) % 360
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round">
      <circle r="14" fill="var(--surface)" />
      <path d="M -4 -19 L 4 -19 M 0 -19 L 0 -14" />
      <line x1="0" y1="0" x2={9 * Math.sin((a * Math.PI) / 180)} y2={-9 * Math.cos((a * Math.PI) / 180)} />
    </g>
  )
}

// a VoIP desk phone in a rounded box
function PhoneBox({ x, y, o = 1, glow = 0, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="phone" transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0.001 && <circle r="40" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x="-30" y="-23" width="60" height="46" rx="9" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      <Glyph kind="deskphone" c="var(--text-primary)" />
    </g>
  )
}

// sound coming out of a phone: three arcs (k 0..1 grows them in)
function Waves({ x, y, k = 1, o = 1, dir = 1, t = 0, reduced, r0 = 8, step = 7 }) {
  if (o <= 0.001 || k <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round">
      {[0, 1, 2].map(i => {
        const r = r0 + i * step
        const q = reduced ? 1 : 0.45 + 0.55 * Math.abs(Math.sin(t * 3 - i * 0.7))
        return <path key={i} opacity={clamp(k * 3 - i) * q} d={`M ${x + dir * r * 0.5} ${y - r} A ${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * r * 0.5} ${y + r}`} />
      })}
    </g>
  )
}

// a lock badge with a dashed rim (a setting that is NOT on by itself)
function DashedLock({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="lock">
      <circle r="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="4 3" />
      <g transform="translate(0 -2) scale(0.6)" opacity="0.7"><Glyph kind="lock" c="var(--text-primary)" /></g>
    </g>
  )
}

// a start-anchored pill (text grows to the right while typed)
function TagPill({ x, y, text, w, c = 'var(--text-primary)', o = 1, tc, fill = 'var(--surface)', dash }) {
  if (o <= 0.001) return null
  const W = w || pillW(text)
  return (
    <g opacity={o}>
      <rect x={x} y={y - 18} width={W} height="29" rx="14" fill={fill} stroke={c} strokeWidth="2" strokeDasharray={dash} />
      <T x={x + 14} y={y + 2} w={800} anchor="start" fill={tc}>{text}</T>
    </g>
  )
}

// the first fraction p of a polyline (for a lane that draws itself in)
function partialPts(pts, p) {
  if (p >= 0.999) return pts
  const seg = []
  let total = 0
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); total += d }
  let dist = clamp(p) * total
  const out = [pts[0]]
  for (let i = 0; i < seg.length; i++) {
    if (dist <= seg[i]) { const k = seg[i] ? dist / seg[i] : 1; out.push([mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)]); return out }
    out.push(pts[i + 1]); dist -= seg[i]
  }
  return out
}

// ====================================================================================================================
// voice — `sip-rtp`
// ====================================================================================================================
const VOICE = {
  D: {
    tk: { x: 32, y: 24, w: 404 },
    ph: [[170, 104], [790, 104]], phLab: 158, phNames: ['Clinic phone', 'Caller'],
    voip: [[214, 110, 'start'], [746, 110, 'end']],
    inset: { sw: [330, 104], pc: [420, 104], cap: [375, 156] },
    call: [212, 748, 104], callIcon: [480, 104],
    life: [168, 372],
    lane: [
      { x: 200, w: 560, y: 180, h: 80, hdr: 206, slot: [664, 186, 80, 32], chips: [[274, 241], [405, 241], [548, 241], [690, 241]], cw: 130, whom: [404, 206], lock: [640, 202] },
      { x: 200, w: 560, y: 268, h: 104, hdr: 294, slot: [664, 274, 80, 32], udp: [362, 294], high: [480, 327], track: 357, wave: [222, 357], s0: 250, s1: 744 },
    ],
    srtp: [214, 406],
    doors: { x: 640, y: 380, w: 280, rh: 57 },
    pill: [40, 474],
    rest: { box: [230, 176, 500, 244], host0: 330, host1: 500, hy: 300, table: [612, 330], plate: [612, 318], mealPill: [612, 256], hostPill: 370 },
    rule: { x: 210, y: 110, w: 350 },
    sipOk: [190, 404], aware: [318, 374], highPill: [480, 416], xRtp: [440, 258],
    watch: [706, 160], watchText: [730, 167], qLabel: [720, 214], q: { x: 720, y: 232, w: 196, h: 44 },
  },
  P: {
    tk: { x: 330, y: 24, w: 186 },
    ph: [[90, 106], [450, 106]], phLab: 158, phNames: ['Clinic phone', 'Caller'],
    voip: [[126, 112, 'start'], [414, 112, 'end']],
    inset: { sw: [236, 106], pc: [306, 106], cap: [270, 156] },
    call: [126, 414, 106], callIcon: [270, 106],
    life: [170, 470],
    lane: [
      { x: 32, w: 476, y: 180, h: 128, hdr: 206, slot: [404, 186, 76, 32], chips: [[150, 248], [390, 248], [150, 286], [390, 286]], cw: 210, whom: [220, 206], lock: [494, 202] },
      { x: 32, w: 476, y: 318, h: 146, hdr: 344, slot: [420, 324, 76, 32], udp: [184, 344], high: [48, 386], track: 436, wave: [62, 436], s0: 92, s1: 492 },
    ],
    srtp: [60, 494],
    doors: { x: 300, y: 508, w: 216, rh: 58 },
    pill: [40, 618],
    rest: { box: [40, 190, 460, 280], host0: 140, host1: 290, hy: 330, table: [400, 360], plate: [400, 348], mealPill: [400, 286], hostPill: 402 },
    rule: { x: 198, y: 330, w: 318 },
    sipOk: [196, 486], aware: [500, 356], highPill: [190, 296], xRtp: [174, 344],
    watch: [214, 536], watchText: [238, 543], qLabel: [200, 580], q: { x: 200, y: 596, w: 240, h: 40 },
  },
}

function SipRtp({ A, P, scene }) {
  const b = A.b, t = A.t
  const V = scene?.visual || {}
  const L = P ? VOICE.P : VOICE.D
  const lanes = V.lanes || [
    { job: 'Job 1', label: 'Signaling', name: 'SIP', chips: [['Dialing', 'dialing'], ['ringing', 'ringing'], ['answering', 'answering'], ['hang up', 'hang']] },
    { job: 'Job 2', label: 'Media', name: 'RTP', tags: ['UDP', 'high ports, agreed in setup'] },
  ]
  const doors = V.doors || [{ port: '5060', tr: 'TCP/UDP', name: 'SIP' }, { port: '5061', tr: 'TCP', name: 'SIP + TLS' }]
  const edge = V.edge || { provider: 'Phone provider', sip: '5060', rtp: 'high UDP ports', rules: ['Allow UDP 5060 (SIP)', 'Allow the RTP port range'], badge: 'SIP-aware' }
  const tkText = V.ticket?.title || 'Phones ring, no sound'

  // ----- stage swaps -----
  const restO = A.p('restaurant', 0.5) * (1 - A.p('phones', 0.5))
  const ladderO = (1 - 0.85 * A.p('restaurant', 0.5)) * (1 - A.p('phones', 0.5))
  const edgeO = A.p('phones', 0.5)

  // ----- the CLOSED shot (b5) -----
  const shot = closeShot(A, P, { chip: L.tk, inKey: 'closed', outKey: 'second', outDelay: 1.0, num: V.ticket?.number ?? 1, lines: [tkText, typed(V.closed?.[0] || 'door 1: SIP 5060 ✓', A.p('clue', 0.8)), typed(V.closed?.[1] || 'door 2: RTP ✓', A.p('second', 0.6))] })

  // ticket chip
  const tkIn = A.p('time', 0.6, 0, easeInOut)
  const tkGlow = Math.max(pulse(A, 'ticket', 1.4), pulse(A, 'tk3', 1.4))
  const tkNode = <TicketChip x={L.tk.x} y={L.tk.y} w={L.tk.w} num={V.ticket?.number ?? 1} text={P ? null : tkText} glow={tkGlow} o={tkIn * shot.chipO} dx={(1 - tkIn) * (P ? 80 : -80)} done={shot.done} />

  // ----- ladder: phones, lanes, doors -----
  const ladder = () => {
    if (ladderO <= 0.001) return null
    const insetO = A.p('network', 0.5) * (1 - A.p('call0', 0.5))
    const callO = A.p('call0', 0.5)
    const jobsGlow = pulse(A, 'jobs', 1.4)
    const slotO = A.p('protocols', 0.4)
    const l0 = L.lane[0], l1 = L.lane[1]
    const laneBand = (l, k) => (
      <g key={`band${k}`}>
        {jobsGlow > 0.001 && <rect x={l.x - 5} y={l.y - 5} width={l.w + 10} height={l.h + 10} rx="16" fill="var(--warning)" opacity={0.25 * jobsGlow} />}
        {P && <rect x={l.x} y={l.y} width={l.w} height={l.h} rx="12" fill="var(--background)" />}
        <rect x={l.x} y={l.y} width={l.w} height={l.h} rx="12" fill="var(--text-secondary)" fillOpacity="0.07" stroke="var(--border)" strokeWidth="2" />
        <T x={l.x + 16} y={l.hdr} w={800} anchor="start" fill="var(--text-secondary)">{lanes[k].job}</T>
        <Txt x={l.x + 80} y={l.hdr} s={20} w={900} anchor="start" o={A.p(k ? 'media' : 'signaling', 0.4)}>{lanes[k].label}</Txt>
        {slotO > 0.001 && (
          <g opacity={slotO}>
            {(() => {
              const nameO = A.p(k ? 'rtp' : 'sip', 0.4)
              const [sx, sy, sw, sh] = l.slot
              return (
                <g>
                  <rect x={sx} y={sy} width={sw} height={sh} rx="8" fill={nameO > 0.5 ? 'var(--surface)' : 'none'} stroke="var(--text-primary)" strokeWidth="2" strokeDasharray={nameO > 0.5 ? undefined : '6 5'} />
                  <Txt x={sx + sw / 2} y={sy + sh / 2 + 7} s={20} w={900} o={nameO}>{lanes[k].name}</Txt>
                  {!A.reduced && <Burst x={sx + sw / 2} y={sy + sh / 2} s={A.since(k ? 'rtp' : 'sip')} r={22} />}
                </g>
              )
            })()}
          </g>
        )}
      </g>
    )
    // signaling chips: they slide from the sending phone's lifeline into their slot on the lane
    const chips = (lanes[0].chips || []).map(([label, key], i) => {
      const fromLeft = i === 0 || i === 3
      const [cx, cy] = l0.chips[i]
      const p = A.p(key, 0.55, 0, easeInOut)
      if (p <= 0.001) return null
      const x0 = fromLeft ? L.ph[0][0] : L.ph[1][0]
      const x = mix(x0, cx, p)
      const txt = `${label[0].toUpperCase()}${label.slice(1)}`
      const w = Math.min(l0.cw, pillW(txt, 19))
      return (
        <g key={key} opacity={clamp(p * 2)}>
          <rect x={x - w / 2} y={cy - 15} width={w} height="30" rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
          <T x={x} y={cy + 7} w={800}>{txt}</T>
        </g>
      )
    })
    // media lane
    const waveO = A.p('voices', 0.4)
    const streamO = A.p('stream', 0.5)
    // doors under the right phone
    const D = L.doors
    const doorsO = A.p('ports', 0.4)
    const doorRow = (i) => {
      const d = doors[i]
      const y0 = D.y + 4 + i * D.rh
      const cy = y0 + D.rh / 2
      const on = A.p(i ? 'sixtyone' : 'sixty', 0.4)
      const plate = `${d.tr} ${d.port}`
      const ring = i === 1 ? Math.max(pulse(A, 'notice', 1.6), 0.45 * A.p('notice', 0.3)) : 0
      return (
        <g key={i}>
          {ring > 0.001 && <rect x={D.x + 6} y={y0 + 2} width={D.w - 12} height={D.rh - 4} rx="10" fill="var(--warning)" opacity={0.28 * ring} />}
          <DoorGlyph x={D.x + 24} y={cy} w={24} h={40} swing={on} />
          <g opacity={on}>
            <rect x={D.x + 44} y={y0 + 6} width={plate.length * 20 * MONO_W + 14} height="26" rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.5" />
            <Txt x={D.x + 51} y={y0 + 26} s={20} w={800} mono anchor="start">{plate}</Txt>
            <T x={D.x + 51} y={y0 + 51} w={700} anchor="start">{d.name}</T>
          </g>
          {i === 1 && <LockBadge x={D.x + D.w - 26} y={cy} o={A.p('protected', 0.4)} />}
        </g>
      )
    }
    const pillTxt = P ? (V.pill?.phone || '2nd port = TLS') : (V.pill?.desktop || 'Same protocol, second port = TLS')
    return (
      <g opacity={ladderO}>
        {/* the clinic network inset: a phone on the same switch as a PC */}
        {insetO > 0.001 && (
          <g opacity={insetO}>
            <line x1={L.ph[0][0] + 30} y1={L.ph[0][1]} x2={L.inset.sw[0]} y2={L.inset.sw[1]} stroke="var(--text-secondary)" strokeWidth="3" strokeOpacity="0.6" />
            <line x1={L.inset.sw[0]} y1={L.inset.sw[1]} x2={L.inset.pc[0]} y2={L.inset.pc[1]} stroke="var(--text-secondary)" strokeWidth="3" strokeOpacity="0.6" />
            <Device type="switch" x={L.inset.sw[0]} y={L.inset.sw[1]} s={P ? 0.34 : 0.42} t={t} reduced={A.reduced} />
            <Device type="pc" x={L.inset.pc[0]} y={L.inset.pc[1]} s={P ? 0.44 : 0.5} />
            <T x={L.inset.cap[0]} y={L.inset.cap[1]} w={700}>same network</T>
          </g>
        )}
        {/* the call between the phones */}
        {callO > 0.001 && (
          <g opacity={callO}>
            <line x1={mix(L.callIcon[0], L.call[0], callO)} y1={L.call[2]} x2={mix(L.callIcon[0], L.call[1], callO)} y2={L.call[2]} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="7 6" />
            <circle cx={L.callIcon[0]} cy={L.callIcon[1]} r="20" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
            <g transform={`translate(${L.callIcon[0]} ${L.callIcon[1] + 2}) scale(0.62)`}><Glyph kind="deskphone" c="var(--text-primary)" /></g>
          </g>
        )}
        {/* lifelines */}
        {L.ph.map(([x], k) => <line key={k} x1={x} y1={L.life[0]} x2={x} y2={L.life[1]} stroke="var(--text-secondary)" strokeWidth="3" strokeOpacity="0.5" />)}
        {laneBand(l0, 0)}
        {laneBand(l1, 1)}
        {chips}
        {/* b2: the signaling lane gets a lock and "who calls whom" */}
        <TagPill x={l0.whom[0]} y={l0.whom[1]} text={V.whom || 'who calls whom'} o={A.p('whom', 0.4)} />
        <LockBadge x={l0.lock[0]} y={l0.lock[1]} s={0.9} o={A.p('sig2', 0.4, 0, backOut)} />
        {/* media lane: UDP, the high ports, a sound wave and the stream */}
        <TagPill x={l1.udp[0]} y={l1.udp[1]} text={lanes[1].tags?.[0] || 'UDP'} o={A.p('udp', 0.4)} />
        {P
          ? <TagPill x={l1.high[0]} y={l1.high[1]} text={lanes[1].tags?.[1] || 'high ports, agreed in setup'} o={A.p('high', 0.4)} />
          : <Pill x={l1.high[0]} y={l1.high[1]} text={lanes[1].tags?.[1] || 'high ports, agreed in setup'} s={19} c="var(--text-primary)" o={A.p('high', 0.4)} />}
        {waveO > 0.001 && (
          <path opacity={waveO} d={Array.from({ length: 13 }, (_, i) => `${i ? 'L' : 'M'} ${l1.wave[0] - 14 + i * 2.4} ${l1.wave[1] + Math.sin(i * 1.1 + (A.reduced ? 0 : t * 6)) * 8 * waveO}`).join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
        )}
        <Stream pts={[[l1.s0, l1.track - 5], [l1.s1, l1.track - 5]]} t={t} n={6} speed={0.35} r={4.5} c="var(--text-primary)" o={0.75 * streamO} reduced={A.reduced} />
        <Stream pts={[[l1.s1, l1.track + 6], [l1.s0, l1.track + 6]]} t={t + 0.4} n={6} speed={0.35} r={4.5} c="var(--text-primary)" o={0.75 * streamO} reduced={A.reduced} />
        {/* SRTP: a separate setting */}
        {A.p('vc2', 0.4) > 0.001 && (
          <g opacity={A.p('vc2', 0.4)}>
            <DashedLock x={L.srtp[0]} y={L.srtp[1] - 6} />
            <T x={L.srtp[0] + 22} y={L.srtp[1]} w={700} anchor="start">{V.srtp || 'SRTP: a separate setting'}</T>
          </g>
        )}
        {/* the phones */}
        {L.ph.map(([x, y], k) => (
          <g key={`ph${k}`}>
            <PhoneBox x={x} y={y} glow={pulse(A, 'voip', 1.2)} />
            <T x={x} y={L.phLab} w={800}>{L.phNames[k]}</T>
            <TagPill x={L.voip[k][2] === 'end' ? L.voip[k][0] - pillW(V.phones?.tag || 'VoIP') : L.voip[k][0]} y={L.voip[k][1]} text={V.phones?.tag || 'VoIP'} o={A.p('voip', 0.4)} />
          </g>
        ))}
        {/* SIP's two doors */}
        {doorsO > 0.001 && (
          <g opacity={doorsO} data-obj="doors">
            <rect x={D.x} y={D.y} width={D.w} height={D.rh * 2 + 8} rx="12" fill="var(--text-secondary)" fillOpacity="0.07" stroke="var(--text-secondary)" strokeWidth="2.5" />
            {doorRow(0)}{doorRow(1)}
          </g>
        )}
        {P
          ? <TagPill x={L.pill[0]} y={L.pill[1]} text={pillTxt} o={A.p('pattern', 0.4)} />
          : <TagPill x={L.pill[0]} y={L.pill[1]} text={pillTxt} o={A.p('pattern', 0.4)} />}
      </g>
    )
  }

  // ----- b3: the restaurant -----
  const restaurant = () => {
    if (restO <= 0.001) return null
    const R = L.rest
    const [bx, by, bw, bh] = R.box
    const walkP = A.p('table', 1.2, 0, easeInOut)
    const hx = mix(R.host0, R.host1, walkP)
    const hostO = A.p('restaurant', 0.4, 0.2)
    const plateO = A.p('meal', 0.4)
    const empty = A.p('food', 0.4)
    const [tx, ty] = R.table
    return (
      <g opacity={restO}>
        <rect x={bx} y={by} width={bw} height={bh} rx="16" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
        {/* table */}
        <g opacity={hostO} stroke="var(--text-secondary)" strokeWidth="4" strokeLinecap="round">
          <line x1={tx - 64} y1={ty} x2={tx + 64} y2={ty} />
          <line x1={tx - 50} y1={ty} x2={tx - 50} y2={ty + 44} />
          <line x1={tx + 50} y1={ty} x2={tx + 50} y2={ty + 44} />
        </g>
        {/* the host */}
        <g opacity={hostO}>
          <g transform={`translate(${hx} ${R.hy}) scale(1.5) translate(${-hx} ${-R.hy})`}><Person x={hx} y={R.hy} /></g>
          <Pill x={hx} y={R.hostPill} text={`Host ${V.restaurant?.host || '= SIP'}`} s={19} c="var(--text-primary)" o={A.p('host', 0.4)} />
          <Check x={hx - 40} y={R.hy - 28} s={0.85} o={A.p('perfect', 0.4, 0, backOut)} />
        </g>
        {/* the meal: the plate arrives empty */}
        {plateO > 0.001 && (
          <g opacity={plateO}>
            <ellipse cx={R.plate[0]} cy={R.plate[1]} rx="38" ry="10" fill="var(--surface)" stroke={empty > 0.5 ? 'var(--error)' : 'var(--text-primary)'} strokeWidth={empty > 0.5 ? 3.5 : 2.5} />
            <ellipse cx={R.plate[0]} cy={R.plate[1]} rx="22" ry="5" fill="none" stroke={empty > 0.5 ? 'var(--error)' : 'var(--text-secondary)'} strokeWidth="1.5" />
            <Pill x={R.mealPill[0]} y={R.mealPill[1]} text={`Meal ${V.restaurant?.meal || '= RTP'}`} s={19} c="var(--text-primary)" />
            <XBadge x={R.plate[0] + 58} y={R.plate[1] - 6} s={0.85} o={empty} />
          </g>
        )}
      </g>
    )
  }

  // ----- b4–b5: the EdgeStrip with the phone provider, Dana's firewall and the clinic's phones -----
  const strip = () => {
    if (edgeO <= 0.001) return null
    const pts = P ? { net: [100, 262], fw: [100, 400], ph: [100, 602] } : { net: [660, 300], fw: [330, 300], ph: [96, 300] }
    const slots = P
      ? { links: [[[100, 318], [100, 346]], [[100, 424], [100, 474]]] }
      : { links: [[[248, 300], [296, 300]], [[364, 300], [593, 300]]], net: [660, 300], netLabel: [660, 360] }
    // SIP: one message crosses the firewall and reaches the phones
    const sipP = A.p('ring', 1.8, 0, easeInOut)
    const sipPos = along([pts.net, pts.fw, pts.ph], sipP)
    const sipO = A.p('ring', 0.3) * (1 - A.p('ring', 0.4, 1.9))
    // RTP: chips that stop at the firewall, then (after the fix) flow through
    // desktop: the queue starts ~16 units right of the firewall and ends ~20 short of the cloud
    const rtpStop = P ? [[70, 344], [134, 344]] : [[412, 300], [479, 300], [546, 300]]
    const rtpIn = A.p('silence', 1.0, 0, easeInOut)
    const flowO = A.p('call', 0.4)
    const blockedO = A.p('silence', 0.3) * (1 - flowO)
    const card = L.rule
    const row2 = A.p('fix', 0.4)
    // once allowed, RTP runs as ONE continuous dashed stream on its own lane, ~24 units clear of the firewall icon
    // (desktop: under it; phone: right of it), then along the clinic's inner link to the phones
    const lane = P
      ? [[100, 318], [100, 326], [160, 352], [160, 598], [126, 602]]
      : [[580, 300], [480, 300], [446, 350], [292, 350], [264, 300], [126, 300]]
    const laneP = A.p('call', 1.0, 0, easeInOut)
    const laneD = partialPts(lane, laneP).map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ')
    const dashOff = A.reduced ? 0 : -((A.b === 4 ? A.since('call') : t + 4) * 34)
    const maskId = `np14e-rtp-${P ? 'p' : 'd'}`
    return (
      <g opacity={edgeO}>
        <EdgeStrip P={P} t={t} reduced={A.reduced} slots={P ? slots : { ...slots, clinic: { ...edgeSlots(false).clinic, pcLabel: [90, 343], swLabel: [168, 343] } }} o={{ cloud: 0 }} lbl={{ fw: P ? 0 : 1 }} clinicKind="phones" names={{ net: edge.provider }} hi={{ fw: pulse(A, 'alone', 1.4) }} />
        {P && <T x={140} y={407} w={800} anchor="start" o={1 - A.p('alone', 0.4)}>Firewall</T>}
        {/* the firewall's rule card */}
        {A.p('alone', 0.4) > 0.001 && (
          <g opacity={A.p('alone', 0.4)} data-obj="rule card">
            {!P && <line x1={330} y1={card.y + 116} x2={330} y2={262} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="4 4" />}
            {P && <line x1={card.x} y1={400} x2={134} y2={400} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="4 4" />}
            <rect x={card.x} y={card.y} width={card.w} height="118" rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
            <T x={card.x + 16} y={card.y + 26} w={800} anchor="start" fill="var(--text-secondary)">Firewall rules</T>
            <rect x={card.x + 10} y={card.y + 38} width={card.w - 20} height="32" rx="7" fill={tint('var(--text-secondary)', 12)} stroke="var(--border)" strokeWidth="1.5" />
            <T x={card.x + 22} y={card.y + 60} w={800} anchor="start">{edge.rules[0]}</T>
            {row2 > 0.001 && (
              <g opacity={row2}>
                <rect x={card.x + 10} y={card.y + 76} width={card.w - 20} height="32" rx="7" fill={A.p('range', 0.3) > 0.5 ? tint('var(--text-secondary)', 12) : 'none'} stroke="var(--text-primary)" strokeWidth="2" strokeDasharray={A.p('range', 0.3) > 0.5 ? undefined : '6 5'} />
                <T x={card.x + 22} y={card.y + 98} w={800} anchor="start">{typed(edge.rules[1], A.p('range', 1.0))}</T>
              </g>
            )}
            <Pill x={P ? L.aware[0] - pillW(edge.badge) / 2 : card.x + card.w - 14 - pillW(edge.badge) / 2} y={card.y + (P ? 22 : 25)} text={edge.badge} s={19} c="var(--text-primary)" o={A.p('understands', 0.4, 0, backOut)} />
          </g>
        )}
        {/* SIP passes */}
        {sipO > 0.001 && <Pill x={sipPos[0]} y={sipPos[1] + 7} text={`SIP ${edge.sip}`} s={19} c="var(--text-primary)" o={sipO} />}
        <TagPill x={L.sipOk[0] - (P ? 0 : 70)} y={L.sipOk[1]} text={`SIP ${edge.sip} ✓`} o={A.p('ring', 0.4, 1.7)} />
        {/* RTP stops at the firewall … */}
        {blockedO > 0.001 && rtpStop.map(([x, y], i) => {
          const from = pts.net
          const p = clamp(rtpIn * 1.3 - i * 0.15)
          return <Pill key={i} x={mix(from[0], x, p)} y={mix(from[1], y, p) + 7} text="RTP" s={19} c="var(--text-primary)" o={blockedO * clamp(p * 3)} />
        })}
        <XBadge x={L.xRtp[0]} y={L.xRtp[1]} s={0.85} o={A.p('silence', 0.3, 0.9) * (1 - flowO)} />
        {P
          ? <TagPill x={L.highPill[0]} y={L.highPill[1]} text={edge.rtp} o={A.p('high4', 0.4)} />
          : <Pill x={L.highPill[0]} y={L.highPill[1]} text={edge.rtp} s={19} c="var(--text-primary)" o={A.p('high4', 0.4)} />}
        {/* … and, once allowed, flows to the phones as one continuous stream (masked out where it passes R1 and the switch) */}
        {flowO > 0.001 && (
          <g opacity={flowO} data-obj="rtp stream">
            {!P && (
              <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="540">
                <rect x="0" y="0" width="960" height="540" fill="white" />
                <circle cx="226" cy="300" r="21" fill="black" />
                <rect x="134" y="288" width="60" height="24" rx="4" fill="black" />
              </mask>
            )}
            <path d={laneD} mask={P ? undefined : `url(#${maskId})`} fill="none" stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="12 9" strokeDashoffset={dashOff} />
            <Pill x={P ? 152 : 400} y={357} text="RTP ✓" s={19} c="var(--text-primary)" o={A.p('call', 0.4, 0.5)} />
          </g>
        )}
        <Waves x={pts.ph[0] - (P ? 28 : 32)} y={pts.ph[1]} dir={-1} r0={5} step={4} k={A.p('call', 0.8, 0.9)} t={t} reduced={A.reduced} />
        {/* b5: voice hates delay, and QoS puts it first */}
        {(() => {
          const wO = A.p('delay', 0.4)
          const qO = A.p('qos', 0.4)
          if (wO <= 0.001) return null
          const Q = L.q
          const lift = A.p('qos', 0.8, 0.5, easeInOut)
          // slot order (front = right): before QoS the voice chips wait behind data; after, they move to the front
          const before = ['d', 'v', 'd', 'v', 'd']
          const after = ['d', 'd', 'd', 'v', 'v']
          const sw = Q.w / 5
          const slotX = i => Q.x + sw * i + sw / 2
          const voiceIdx = { before: [1, 3], after: [3, 4] }
          return (
            <g>
              <g opacity={wO}>
                <Stopwatch x={L.watch[0]} y={L.watch[1]} t={t} reduced={A.reduced} />
                <T x={L.watchText[0]} y={L.watchText[1]} w={800} anchor="start">voice hates delay</T>
              </g>
              {qO > 0.001 && (
                <g opacity={qO} data-obj="queue">
                  <g transform={`translate(${L.qLabel[0] + 16} ${L.qLabel[1] - 6}) scale(0.7)`}><Glyph kind="queue" c="var(--text-primary)" /></g>
                  <T x={L.qLabel[0] + 36} y={L.qLabel[1]} w={800} anchor="start">{V.qos || 'QoS (1.2)'}</T>
                  <rect x={Q.x} y={Q.y} width={Q.w} height={Q.h} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
                  <Arrow x1={Q.x + Q.w + 4} y1={Q.y + Q.h / 2} x2={Q.x + Q.w + 24} y2={Q.y + Q.h / 2} c="var(--text-secondary)" w={2.5} />
                  {before.map((k, i) => {
                    if (k !== 'd') return null
                    const j = [0, 1, 2][[0, 2, 4].indexOf(i)]
                    const x = mix(slotX(i), slotX(j), lift)
                    return <rect key={`d${i}`} x={x - sw / 2 + 5} y={Q.y + 8} width={sw - 10} height={Q.h - 16} rx="5" fill={tint('var(--text-secondary)', 30)} />
                  })}
                  {voiceIdx.before.map((i, n) => {
                    const x = mix(slotX(i), slotX(voiceIdx.after[n]), lift)
                    const y = Q.y + Q.h / 2 - 14 * bump(lift, 1)
                    return (
                      <g key={`v${i}`}>
                        <rect x={x - sw / 2 + 5} y={y - Q.h / 2 + 8} width={sw - 10} height={Q.h - 16} rx="5" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
                        <g transform={`translate(${x} ${y + 1}) scale(0.5)`}><Glyph kind="deskphone" c="var(--text-primary)" /></g>
                      </g>
                    )
                  })}
                </g>
              )}
            </g>
          )
        })()}
      </g>
    )
  }

  return (
    <g>
      <g opacity={shot.dim}>
        {ladder()}
        {restaurant()}
        {strip()}
        {tkNode}
      </g>
      {shot.node}
    </g>
  )
}


// ====================================================================================================================
// gre — `gre-wrap`
// ====================================================================================================================
// a small "site" (an office building) for the tunnel ends
function Site({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M -18 16 L -18 -8 L 0 -18 L 18 -8 L 18 16 Z" fill="var(--surface)" />
      <rect x="-9" y="-4" width="7" height="7" /><rect x="3" y="-4" width="7" height="7" /><rect x="-4" y="7" width="8" height="9" />
    </g>
  )
}
// a broken padlock
function BrokenLock({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" fill="none">
      <rect x="-14" y="-2" width="28" height="22" rx="4" fill="var(--surface)" />
      <path d="M -8 -2 L -8 -12 A 8 8 0 0 1 6 -16" />
      <path d="M -2 4 L 3 10 L -1 14 L 3 20" strokeWidth="2.5" />
    </g>
  )
}

const GRE = {
  D: {
    tk: { x: 40, y: 468, w: 172 },
    rt: [[120, 300], [840, 300]], tube: [[150, 300], [810, 300]], tubeW: 80,
    pkt: { x: 335, y: 270, w: 290, h: 60, hdrW: 116 }, tubeTag: [720, 370],
    cloud: [480, 430], cloudS: 1.3, cloudLab: [480, 492],
    chips: [[230, 140], [480, 140], [760, 140]], tagY: 184, excY: 222,
    title: [480, 112], simplest: [480, 162],
    bar: { x: 175, y: 262, h: 60 }, noEnc: [700, 222], person: [150, 432], ghost: [250, 410], readable: [610, 372],
    ipsecT: [[150, 300], [230, 226], [730, 226], [810, 300]], greT: [[150, 300], [230, 374], [730, 374], [810, 300]],
    ipsecLab: [480, 192], greLab: [480, 424], sites: [[110, 236], [850, 236]], q: [480, 300],
    park: [330, 300], greEnd: [610, 374], design: [480, 300],
    env: { x: 400, y: 448, w: 320, h: 50 }, carry: [388, 480, 'end'], protect: [732, 480, 'start'],
    card: { x: 250, y: 196, w: 460, h: 168 },
  },
  P: {
    tk: { x: 330, y: 24, w: 186 },
    rt: [[110, 150], [110, 560]], tube: [[110, 180], [110, 530]], tubeW: 72,
    pkt: { x: 200, y: 176, w: 300, h: 60, hdrW: 116 }, tubeTag: [196, 560],
    cloud: [110, 355], cloudS: 1.5, cloudLab: null,
    chipRows: { gre: 296, ipsec: 356, exc: 394, icmp: 450 }, chipX: 200,
    title: [270, 104], simplest: [270, 140],
    bar: { x: 40, y: 172, bw: 220, h: 64 }, side: 276, person: [440, 582], ghost: [330, 548],
    ipsecT: [[80, 285], [120, 228], [420, 228], [460, 285]], greT: [[80, 285], [120, 342], [420, 342], [460, 285]],
    ipsecLab: [270, 198], greLab: [270, 384], sites: [[48, 232], [492, 232]], q: [270, 150],
    park: [270, 285], greEnd: [360, 342], design: [270, 432],
    env: { x: 110, y: 470, w: 320, h: 50 }, carry: [270, 562, 'middle'], protect: [270, 600, 'middle'],
    card: { x: 40, y: 220, w: 460, h: 190 },
  },
}

function GreWrap({ A, P, scene }) {
  const b = A.b, t = A.t
  const V = scene?.visual || {}
  const L = P ? GRE.P : GRE.D
  const tags = V.tags || {}
  const pk = V.packet || {}
  const chips = V.chips || { gre: 'GRE', ipsec: 'IPsec', icmp: 'ICMP: protocol 1' }
  // no ticket chip in this scene (teacher round 1: an on-screen ticket invites "allow GRE 47" as its answer); it
  // returns in ipsec b5 ("Time to close ticket two")

  // ----- phases -----
  const b0O = 1 - A.p('takes', 0.5)                       // tube, packet, cloud (b0 → b1)
  const chipsO = 1 - A.p('gre1', 0.4)                     // the three chips (the GRE chip morphs into the title)
  const routerO = (1 - (P ? 1 : 0.8) * A.p('takes', 0.5)) * (b >= 2 ? 0 : 1) + (b >= 2 ? A.p('#2', 0.5) * (P ? 0 : 1) : 0)
  const barO = A.p('takes', 0.4) * (1 - A.p('#2', 0.5))
  const whyO = A.p('#2', 0.5)
  const dimB3 = 1 - 0.85 * A.p('pptp', 0.5)

  // ----- b0: the tunnel and the wrapped packet -----
  const b0 = () => {
    if (b0O <= 0.001) return null
    const tubeP = A.p('tun0', 1.0, 0, easeInOut)
    const K = L.pkt
    const inner = A.p('wrapped', 0.4)
    const outer = A.p('inside0', 0.6, 0, easeInOut)
    const innerX = K.x + K.hdrW + 12
    const typesO = A.p('types', 0.4)
    return (
      <g opacity={b0O}>
        {A.p('network', 0.5) > 0.001 && (
          <g opacity={A.p('network', 0.5)}>
            <Device type="cloud" x={L.cloud[0]} y={L.cloud[1]} s={L.cloudS} />
            {L.cloudLab && <T x={L.cloudLab[0]} y={L.cloudLab[1]} w={800} fill="var(--text-secondary)">a network in between</T>}
          </g>
        )}
        <Tube pts={L.tube} p={tubeP} w={L.tubeW} glow={pulse(A, 'tun0', 1.2)} />
        {L.rt.map(([x, y], k) => <Device key={k} type="router" x={x} y={y} s={0.8} />)}
        <TagPill x={L.tubeTag[0] - (P ? 0 : 60)} y={L.tubeTag[1]} text={`Tunnel · ${V.tube?.tag || '1.2'}`} o={A.p('learned', 0.4)} />
        {/* the packet: an inner packet, then an outer packet wrapped around it */}
        {inner > 0.001 && (
          <g opacity={inner}>
            {outer > 0.001 && (
              <g opacity={outer} transform={`translate(${(1 - outer) * -60} 0)`}>
                <rect x={K.x} y={K.y} width={K.w} height={K.h} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
                <rect x={K.x + 6} y={K.y + 6} width={K.hdrW} height={K.h - 12} rx="7" fill={tint('var(--text-secondary)', 16)} stroke="var(--text-primary)" strokeWidth="2" />
                <T x={K.x + 6 + K.hdrW / 2} y={K.y + 25} w={900}>IP</T>
                <T x={K.x + 6 + K.hdrW / 2} y={K.y + 46} w={700} o={typesO}>protocol ?</T>
                {typesO > 0.001 && !A.reduced && <Burst x={K.x + 6 + K.hdrW / 2} y={K.y + 40} s={A.since('types')} r={18} />}
              </g>
            )}
            <rect x={innerX} y={K.y + 12} width="64" height={K.h - 24} rx="6" fill={tint('var(--text-secondary)', 16)} stroke="var(--text-primary)" strokeWidth="2" />
            <T x={innerX + 32} y={K.y + K.h / 2 + 7} w={800}>IP</T>
            <rect x={innerX + 68} y={K.y + 12} width={K.w - K.hdrW - 92} height={K.h - 24} rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            <T x={innerX + 68 + (K.w - K.hdrW - 92) / 2} y={K.y + K.h / 2 + 7} w={800}>data</T>
          </g>
        )}
      </g>
    )
  }

  // ----- the three IP types with no ports (b0), GRE morphs into the title (b1) -----
  const chipRow = () => {
    const gO = A.p('gre', 0.4)
    const iO = A.p('ipsec', 0.4)
    const cO = A.p('icmp', 0.4)
    const portO = A.p('port', 0.4)
    const excO = A.p('exception', 0.4)
    const ikeP = A.p('ike0', 0.8)
    const exText = `${tags.exception || '1 exception'}${typed(tags.ike || ': IKE · coming up', ikeP)}`
    // GRE chip → title
    const m = A.p('gre1', 0.8, 0, easeInOut)
    const g0 = P ? [L.chipX + pillW(chips.gre, 22) / 2, L.chipRows.gre] : L.chips[0]
    const gx = mix(g0[0], L.title[0], m), gy = mix(g0[1], L.title[1], m)
    const titleTxt = m > 0.5 ? 'GRE · Generic Routing Encapsulation' : chips.gre
    const titleO = (1 - A.p('#2', 0.5))
    const gTitle = gO > 0.001 && titleO > 0.001 && (
      <g opacity={gO * titleO}>
        <Pill x={gx} y={gy + 7} text={titleTxt} s={P ? 19 : 22} c="var(--text-primary)" />
        <Pill x={L.simplest[0]} y={L.simplest[1] + 7} text={tags.simplest || 'simplest tunnel'} s={19} c="var(--text-primary)" o={A.p('simplest', 0.4)} />
      </g>
    )
    if (P) {
      const X = L.chipX, R = L.chipRows
      return (
        <g>
          {gTitle}
          <g opacity={chipsO}>
            <TagPill x={X + pillW(chips.gre, 22) + 10} y={R.gre} text={tags.noPorts || 'no ports'} o={portO} />
            <TagPill x={X} y={R.ipsec} text={chips.ipsec} o={iO} />
            <TagPill x={X + pillW(chips.ipsec) + 10} y={R.ipsec} text={tags.mostly || 'mostly no ports'} o={portO} />
            <TagPill x={176} y={R.exc} text={exText} w={pillW((tags.exception || '1 exception') + (tags.ike || ': IKE · coming up'))} c="var(--warning)" o={excO} />
            <TagPill x={X} y={R.icmp} text={chips.icmp} o={cO} />
            <TagPill x={X + pillW(chips.icmp) + 10} y={R.icmp} text={tags.noPorts || 'no ports'} o={portO} />
          </g>
        </g>
      )
    }
    const [, iC, cC] = L.chips
    return (
      <g>
        {gTitle}
        <g opacity={chipsO}>
          <Pill x={iC[0]} y={iC[1] + 7} text={chips.ipsec} s={22} c="var(--text-primary)" o={iO} />
          <Pill x={cC[0]} y={cC[1] + 7} text={chips.icmp} s={22} c="var(--text-primary)" o={cO} />
          <Pill x={L.chips[0][0]} y={L.tagY} text={tags.noPorts || 'no ports'} s={19} c="var(--text-primary)" o={portO} />
          <Pill x={iC[0]} y={L.tagY} text={tags.mostly || 'mostly no ports'} s={19} c="var(--text-primary)" o={portO} />
          <Pill x={cC[0]} y={L.tagY} text={tags.noPorts || 'no ports'} s={19} c="var(--text-primary)" o={portO} />
          {excO > 0.001 && <TagPill x={iC[0] - pillW((tags.exception || '1 exception') + (tags.ike || ': IKE · coming up')) / 2} y={L.excY} text={exText} w={pillW((tags.exception || '1 exception') + (tags.ike || ': IKE · coming up'))} c="var(--warning)" o={excO} />}
        </g>
      </g>
    )
  }

  // ----- b1: GRE's packet -----
  const bar = () => {
    if (barO <= 0.001) return null
    const orig = A.p('takes', 0.4)
    const greP = A.p('adds', 0.5)
    const outP = A.p('new', 0.5)
    const strip = A.p('strips', 0.8, 0, easeInOut)
    const rd = A.p('read', 0.4)
    const hiRead = rd * (A.reduced ? 1 : 0.6 + 0.4 * Math.abs(Math.sin(t * 2)))
    const ip47 = A.p('fortyseven', 0.4)
    const original = pk.original || [['IP', 'hdr'], ['TCP', 'hdr'], ['data', 'data']]
    if (!P) {
      const blocks = [
        { label: pk.outer?.[0] || 'IP', w: 120, kind: 'new', p: outP, o: 1 - 0.8 * strip, sub: typed(pk.outerNote || 'to: far end', A.p('new', 0.6, 0.3)) },
        { label: pk.gre?.[0] || 'GRE', w: 110, kind: 'new', p: greP },
        ...original.map(([lb, k], i) => ({ label: lb, w: i === 2 ? 160 : 110, kind: k, o: orig, hi: hiRead, c: rd > 0.5 ? 'var(--warning)' : undefined })),
      ]
      const B = L.bar
      const ghost = strip > 0.001 && strip < 0.999 || (strip >= 0.999)
      const gx = mix(B.x, L.ghost[0] - 60, strip), gy = mix(B.y, L.ghost[1] - 30, strip)
      return (
        <g opacity={barO}>
          <PacketBar P={P} x={B.x} y={B.y} h={B.h} blocks={blocks} t={t} reduced={A.reduced}
            callouts={[{ at: 0, text: `Protocol: ${pk.protocol || '47'}`, o: ip47, side: 'below' }]} />
          <Pill x={L.noEnc[0]} y={L.noEnc[1]} text={tags.noEnc || 'no encryption'} s={19} c="var(--text-primary)" o={A.p('encrypt', 0.4)} />
          {A.p('strips', 0.3) > 0.001 && (
            <g opacity={A.p('strips', 0.3)}>
              <g transform={`translate(${L.person[0]} ${L.person[1]}) scale(1.4) translate(${-L.person[0]} ${-L.person[1]})`}><Person x={L.person[0]} y={L.person[1]} /></g>
              {ghost && (
                <g opacity={0.9}>
                  <rect x={gx + 2} y={gy} width="116" height={B.h} rx="7" fill={tint('var(--text-secondary)', 16)} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 5" />
                  <T x={gx + 60} y={gy + B.h / 2 + 7} w={800}>IP</T>
                </g>
              )}
            </g>
          )}
          <Pill x={L.readable[0]} y={L.readable[1]} text="original: still readable" s={19} c="var(--warning)" o={rd} />
        </g>
      )
    }
    // phone: a vertical bar (outer header on top), the notes in the column to its right
    const B = L.bar
    const blocks = [
      { label: pk.outer?.[0] || 'IP', w: B.h, kind: 'new', p: outP, o: 1 - 0.8 * strip },
      { label: pk.gre?.[0] || 'GRE', w: B.h, kind: 'new', p: greP },
      ...original.map(([lb, k]) => ({ label: lb, w: B.h, kind: k, o: orig, hi: hiRead, c: rd > 0.5 ? 'var(--warning)' : undefined })),
    ]
    const X = L.side
    const gx = mix(B.x, L.ghost[0] - 50, strip), gy = mix(B.y, L.ghost[1] - 30, strip)
    return (
      <g opacity={barO}>
        <PacketBar P={P} x={B.x} y={B.y} bw={B.bw} blocks={blocks} t={t} reduced={A.reduced} />
        <T x={X} y={B.y + 22} w={800} anchor="start" o={outP}>{typed(pk.outerNote || 'to: far end', A.p('new', 0.6, 0.3))}</T>
        <TagPill x={X} y={B.y + 50} text={`Protocol: ${pk.protocol || '47'}`} o={ip47} />
        <TagPill x={X} y={B.y + B.h + 34} text={tags.noEnc || 'no encryption'} o={A.p('encrypt', 0.4)} />
        <TagPill x={X} y={B.y + B.h * 3 + 34} text="still readable" c="var(--warning)" o={rd} />
        {A.p('strips', 0.3) > 0.001 && (
          <g opacity={A.p('strips', 0.3)}>
            <g transform={`translate(${L.person[0]} ${L.person[1]}) scale(1.4) translate(${-L.person[0]} ${-L.person[1]})`}><Person x={L.person[0]} y={L.person[1]} /></g>
            <rect x={gx} y={gy} width="100" height={B.h - 4} rx="7" fill={tint('var(--text-secondary)', 16)} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="6 5" />
            <T x={gx + 50} y={gy + B.h / 2 + 5} w={800}>IP</T>
          </g>
        )}
      </g>
    )
  }

  // ----- b2: why GRE (multicast routes), then GRE slides INSIDE the IPsec tunnel -----
  const why = () => {
    if (whyO <= 0.001) return null
    const basic = A.p('basic', 0.6, 0, easeInOut)
    const greTube = A.p('carry', 0.7, 0, easeInOut)
    // the one-to-one chip goes through the IPsec tunnel
    const oneP = A.p('ordinary', 1.6, 0, easeInOut)
    const onePos = along(L.ipsecT, oneP)
    const oneO = A.p('ordinary', 0.3) * (1 - A.p('ordinary', 0.4, 1.7))
    // the routes chip: appears, becomes "multicast", tries the IPsec tunnel and is refused (neutral ✕), rides the GRE
    // tunnel, then (inside) keeps travelling through the inner tube
    const rO = A.p('routes', 0.4)
    const mc = A.p('multicast', 0.4)
    const tryP = A.reduced ? 0 : bump(A.since('cant'), 0.9)
    const carryP = A.p('carry', 1.4, 0.3, easeInOut)
    const ins = A.p('inside', 0.9, 0, easeInOut)
    const refuseO = A.p('cant', 0.3, 0.35) * (1 - A.p('carry', 0.4))
    // tube geometry: the GRE tube shrinks and slides up into the IPsec tube, which widens and turns translucent
    const wI = P ? 36 : 44
    const greT = L.greT.map(([x, y], k) => [x, mix(y, L.ipsecT[k][1], ins)])
    const greW = mix(wI, P ? 18 : 22, ins)
    const ipsW = mix(wI, P ? 46 : 58, ins)
    const innerGlow = Math.max(pulse(A, 'carrying', 1.6), 0.6 * A.p('carrying', 0.4) * (1 - A.p('protecting', 0.4)))
    const outerGlow = Math.max(pulse(A, 'protecting', 1.6), 0.6 * A.p('protecting', 0.4))
    const chipTxt = mc > 0.5 ? 'multicast' : (V.why?.chip || 'routes: to a group')
    const chipW = pillW(chipTxt)
    let rx = L.park[0], ry = L.park[1] - (P ? 26 : 34) * tryP
    if (carryP > 0) [rx, ry] = along([L.park, [L.park[0], L.greT[1][1]], L.greEnd], carryP)
    let chipO = rO
    if (ins > 0.001) {
      // the chip rides up with the GRE tube, then loops left → right through the inner tube
      ry = mix(ry, L.ipsecT[1][1], ins)
      const cyc = A.reduced ? 0.5 : ((A.since('inside') * 0.16) % 1)
      const loop = 0.1 + 0.75 * cyc
      const [lx, ly] = along(greT, loop)
      const fadeEnds = A.reduced ? 1 : clamp(Math.min(cyc, 1 - cyc) * 8)
      const k = A.p('inside', 0.5, 0.9)
      rx = mix(rx, lx, k); ry = mix(ry, ly, k)
      chipO = rO * mix(1, fadeEnds, k)
    }
    const ipsLab = A.on('protecting') ? (V.why?.protects || 'IPsec: protects') : 'basic IPsec tunnel'
    const greLab = A.on('carrying') ? (V.why?.carries || 'GRE: carries') : 'GRE tunnel'
    const greLabY = mix(L.greLab[1], L.ipsecLab[1] + (P ? 92 : 104), ins)
    const lockAt = P ? [400, 228 - 23] : [650, 226 - 29]
    return (
      <g opacity={whyO * dimB3}>
        <Qmark x={L.q[0]} y={L.q[1]} s={A.p('why', 0.35, 0, backOut)} o={1 - A.p('basic', 0.4)} />
        <Tube pts={L.ipsecT} p={basic} w={ipsW} glow={outerGlow} o={1 - 0.45 * ins} />
        <Txt x={L.ipsecLab[0]} y={L.ipsecLab[1] - 10 * ins} s={19} w={800} o={basic * (A.on('protecting') ? A.p('protecting', 0.4) : 1)}>{ipsLab}</Txt>
        <Tube pts={greT} p={greTube} w={greW} glow={innerGlow} o={A.p('carry', 0.4)} />
        <Txt x={L.greLab[0]} y={greLabY} s={19} w={800} o={A.p('carry', 0.4) * (A.on('carrying') ? A.p('carrying', 0.4) : 1)}>{greLab}</Txt>
        <LockBadge x={lockAt[0]} y={lockAt[1]} o={A.p('inside', 0.4, 0.6, backOut)} />
        {L.sites.map(([x, y], k) => <Site key={k} x={x} y={y} o={A.p('sites', 0.4)} />)}
        {!P && L.rt.map(([x, y], k) => <Device key={k} type="router" x={x} y={y} s={0.7} />)}
        {P && [L.ipsecT[0], L.ipsecT[3]].map(([x, y], k) => <Device key={`pr${k}`} type="router" x={x} y={y} s={0.6} o={A.p('basic', 0.4)} />)}
        {oneO > 0.001 && <Pill x={onePos[0]} y={onePos[1] + 7} text="1 → 1" s={19} c="var(--text-primary)" o={oneO} />}
        <Check x={P ? 470 : 780} y={P ? 214 : 210} s={0.8} o={A.p('ordinary', 0.3, 1.6) * (1 - A.p('routes', 0.4))} />
        {/* the routes chip ("multicast" from its word on) */}
        {chipO > 0.001 && (
          <g opacity={chipO}>
            <rect x={rx - chipW / 2} y={ry - 15} width={chipW} height="30" rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
            <T x={rx} y={ry + 7} w={800}>{chipTxt}</T>
            {mc > 0.001 && mc < 0.999 && !A.reduced && <Burst x={rx} y={ry} s={A.since('multicast')} r={30} />}
          </g>
        )}
        {/* a basic IPsec tunnel can't carry it */}
        <XBadge x={L.park[0] + (P ? 0 : 0)} y={L.park[1] - (P ? 44 : 56)} s={0.8} tone="neutral" o={refuseO} />
        <Check x={L.greEnd[0] + (P ? 90 : 100)} y={L.greEnd[1]} s={0.8} o={A.p('carry', 0.3, 1.7) * (1 - A.p('inside', 0.3))} />
        <Pill x={P ? L.design[0] : 480} y={(P ? L.design[1] : 452) + 7} text={V.why?.design || 'common design'} s={19} c="var(--text-primary)" o={A.p('design', 0.4)} />
      </g>
    )
  }

  // ----- b3: PPTP -----
  const pptp = () => {
    const o = A.p('pptp', 0.5)
    if (o <= 0.001) return null
    const C = L.card
    const cx = C.x + C.w / 2
    const txt = V.pptp?.chip || 'PPTP (TCP 1723 + GRE) · page 10'
    const gO = A.p('gre3', 0.4)
    return (
      <g opacity={o} data-obj="pptp">
        <rect x={C.x} y={C.y} width={C.w} height={C.h} rx="14" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
        <Pill x={cx} y={C.y + 44} text={txt} s={19} c="var(--text-secondary)" fill={tint('var(--text-secondary)', 14)} />
        <g opacity={gO}>
          <rect x={cx - 130} y={C.y + 76} width="90" height="40" rx="7" fill={tint('var(--text-secondary)', 16)} stroke="var(--text-primary)" strokeWidth="2" />
          <T x={cx - 85} y={C.y + 103} w={900}>GRE</T>
          <rect x={cx - 36} y={C.y + 76} width="110" height="40" rx="7" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
          <T x={cx + 19} y={C.y + 103} w={800}>data</T>
        </g>
        <BrokenLock x={cx + 120} y={C.y + 88} o={A.p('broken', 0.4)} s={1.2} />
        <Pill x={cx} y={C.y + C.h - 20} text={V.pptp?.tag || 'obsolete'} s={19} c="var(--text-primary)" o={A.p('wrong', 0.4, 0, backOut)} />
      </g>
    )
  }

  return (
    <g>
      <g opacity={dimB3}>
        {L.rt.map(([x, y], k) => b <= 1 && <Device key={k} type="router" x={x} y={y} s={0.8} o={b === 1 ? routerO * (1 - A.p('#2', 0.3)) : 0} />)}
        {b0()}
        {chipRow()}
        {bar()}
      </g>
      {why()}
      {pptp()}
    </g>
  )
}

// ====================================================================================================================
// ipsec — `ipsec-parts`
// ====================================================================================================================
// a horizontal mini packet: blocks [{ label, w, kind: 'hdr'|'data'|'enc', amber, hi, o, p (enter from above, NEW) }]
function miniGeo(x, blocks) {
  let at = x
  return blocks.map(b => { const r = [at, at + b.w]; at += b.w; return r })
}
function MiniBar({ x, y, h = 44, blocks, o = 1, t = 0, reduced, fs = 19 }) {
  if (o <= 0.001) return null
  const G = miniGeo(x, blocks)
  return (
    <g opacity={o} data-obj="packet">
      {blocks.map((b, i) => {
        const bo = (b.o ?? 1) * clamp(b.p ?? 1)
        if (bo <= 0.001) return null
        const [x0, x1] = G[i]
        const dy = -(1 - clamp(b.p ?? 1)) * 24
        const enc = b.kind === 'enc'
        const fill = b.amber ? tint('var(--warning)', 30) : b.kind === 'hdr' ? tint('var(--text-secondary)', 16) : 'var(--surface)'
        const stroke = b.amber ? 'var(--warning)' : b.kind === 'data' ? 'var(--text-secondary)' : 'var(--text-primary)'
        const label = enc && (b.scr ?? 1) > 0.5 ? scrambleTxt(b.label, t, reduced) : b.label
        return (
          <g key={i} opacity={bo} transform={dy ? `translate(0 ${dy})` : undefined}>
            {(b.hi || 0) > 0.001 && <rect x={x0 - 3} y={y - 5} width={x1 - x0 + 6} height={h + 10} rx="10" fill="var(--warning)" opacity={0.35 * b.hi} />}
            <rect x={x0 + 2} y={y} width={x1 - x0 - 4} height={h} rx="7" fill={fill} stroke={stroke} strokeWidth="2.5" strokeDasharray={enc ? '7 5' : undefined} />
            <Txt x={(x0 + x1) / 2} y={y + h / 2 + fs * 0.36} s={fs} w={800} mono={enc && (b.scr ?? 1) > 0.5}>{label}</Txt>
          </g>
        )
      })}
    </g>
  )
}
const SCR2 = '#%&*@$?!+=~^'
function scrambleTxt(text, t, reduced) {
  const k = reduced ? 2 : Math.floor(t * 8)
  return String(text).split('').map((ch, i) => (ch === ' ' ? ' ' : SCR2[(i * 5 + k * 3 + ch.charCodeAt(0)) % SCR2.length])).join('')
}
// the integrity "seal": a bracket over part of a packet; broken 0..1 snaps it in two (red: a real failure)
function Seal({ x0, x1, y, o = 1, broken = 0, glowL = 0 }) {
  if (o <= 0.001) return null
  const c = broken > 0.001 ? 'var(--error)' : 'var(--text-primary)'
  const mid = (x0 + x1) / 2
  const a = broken * 22
  return (
    <g opacity={o} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {glowL > 0.001 && <rect x={x0 - 10} y={y - 10} width="40" height="22" rx="10" fill="var(--warning)" stroke="none" opacity={0.45 * glowL} />}
      <path d={`M ${x0} ${y + 10} L ${x0} ${y} L ${mid - 3 * broken} ${y}`} transform={`rotate(${-a} ${x0} ${y})`} />
      <path d={`M ${mid + 3 * broken} ${y} L ${x1} ${y} L ${x1} ${y + 10}`} transform={`rotate(${a} ${x1} ${y})`} />
    </g>
  )
}
// an ID badge (a card with a head), for "they prove who they are"
function IdBadge({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke="var(--text-primary)" strokeWidth="2.2">
      <rect x="-15" y="-11" width="30" height="22" rx="4" fill="var(--surface)" />
      <circle cx="-6" cy="-2" r="4" />
      <path d="M -12 8 Q -6 2 0 8 M 4 -4 L 11 -4 M 4 2 L 11 2" />
    </g>
  )
}
function CertIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke="var(--text-primary)" strokeWidth="2.2">
      <rect x="-13" y="-12" width="26" height="20" rx="3" fill="var(--surface)" />
      <path d="M -8 -6 L 8 -6 M -8 -1 L 4 -1" />
      <circle cx="6" cy="6" r="5" fill="var(--surface)" />
      <path d="M 3 10 L 2 16 L 6 13 L 10 16 L 9 10" />
    </g>
  )
}
// a waste bin (where a dropped packet goes); centre x, top y
function Bin({ x, y, o = 1, lid = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="bin" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d={`M ${x - 26} ${y + 6} L ${x - 21} ${y + 46} L ${x + 21} ${y + 46} L ${x + 26} ${y + 6} Z`} />
      <path d={`M ${x - 9} ${y + 14} L ${x - 7} ${y + 38} M ${x} ${y + 14} L ${x} ${y + 38} M ${x + 9} ${y + 14} L ${x + 7} ${y + 38}`} fill="none" strokeWidth="2" />
      <g transform={`rotate(${-28 * lid} ${x - 30} ${y + 2})`}>
        <path d={`M ${x - 31} ${y + 2} L ${x + 31} ${y + 2} M ${x - 7} ${y + 2} L ${x - 5} ${y - 4} L ${x + 5} ${y - 4} L ${x + 7} ${y + 2}`} fill="none" />
      </g>
    </g>
  )
}
function ProgressRing({ x, y, p, o = 1 }) {
  if (o <= 0.001) return null
  const r = 14, C = 2 * Math.PI * r
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill="none" stroke="var(--border)" strokeWidth="5" />
      <circle cx={x} cy={y} r={r} fill="none" stroke="var(--text-primary)" strokeWidth="5" strokeDasharray={`${C * p} ${C}`} transform={`rotate(-90 ${x} ${y})`} strokeLinecap="round" />
    </g>
  )
}

const IPS = {
  D: {
    tk: { x: 40, y: 468, w: 172 },
    r1: [145, 292], fw: [330, 300], net: [555, 300], gw: [810, 302],
    cards: { y: 40, h: 122, xs: [60, 345, 630], w: 270, union: [330, 64, 300, 74] },
    lab: [555, 232], term: [50, 199],
    hs: { y: [286, 314], x: [178, 784], tags: [[145, 412], [810, 412]] },
    badges: [[214, 258], [852, 258]], certs: [[246, 258], [884, 258]], keysMeet: [555, 194],
    noPorts: [430, 342],
    ah: { x: 230, y: 424, lab: [230, 410], note: [230, 496], ws: [60, 60, 160], seal: [520, 422] },
    esp: { x: 590, y: 424, lab: [590, 410], note: [590, 496], ws: [60, 70, 160], lock: [902, 446] },
    conf: [555, 194],
    fold: [480, 56], much: [480, 100], ring: [906, 56], ringTxt: [884, 62],
    fr: [{ x: 40, y: 116, w: 880, h: 148 }, { x: 40, y: 292, w: 880, h: 148 }],
    card: { x: 200, y: 92, w: 360, h: 158 }, RL: { x: 210, w: 340, numX: 236, txtX: 262, pitch: 30, rh: 27 }, rowsTop: 126,
    espStop: [272, 300], xEsp: [272, 262], noPort: [290, 378], door: [262, 434], chain: [600, 440],
    nat: { box: { x: 370, y: 176, w: 220, h: 234 }, lab: 204, pill: 246, hdr: 284, rows: [312, 338, 364, 390], laneY: 268, dock: 326, exit: 604, dropY: 360, bin: [702, 420], pcs: [[150, 166], [230, 166], [310, 166]], intg: [228, 196], sealY: 258, noPort: [226, 344], trav: [480, 452], step: [480, 104], ff7: [480, 144] },
    noNat: [430, 342],
  },
  P: {
    tk: { x: 330, y: 30, w: 186 },
    slots: {
      clinic: { box: [24, 532, 152, 124], title: [100, 554], solo: [100, 588], soloLabel: [100, 624], r1: [100, 588], sw: [100, 610], pc: [100, 630], r1s: 0.5, sws: 0.4, pcs: 0.55, pcLabel: [100, 640], r1Label: [124, 536, 'start'], swLabel: null },
      fw: [100, 478],
      net: [100, 352], netS: 0.7, netLabel: [100, 394],
      cloud: { box: [24, 190, 152, 120], tag: [100, 210], srv: [100, 232], srvS: 0.5, name: [100, 274], addr: [100, 298] },
      links: [[[100, 250], [100, 330]], [[100, 374], [100, 452]], [[100, 504], [100, 532]]],
      inner: [],
    },
    r1: [100, 588], fw: [100, 478], net: [100, 352], gw: [100, 232], gwLab: [128, 228], gwAddr: [128, 252],
    band: { x: 24, y: 30, w: 292, h: 116 },
    lab: [196, 186], term: [190, 600],
    hs: { x: [184, 204], y: [566, 274], tags: [[216, 292], [216, 548]] },
    badges: [[352, 292], [352, 548]], certs: [[390, 292], [390, 548]], keysMeet: [380, 420],
    noPorts: [196, 330],
    ah: { x: 210, y: 462, lab: [210, 452], note: [210, 528], ws: [44, 48, 140], seal: [462, 466] },
    esp: { x: 210, y: 566, lab: [210, 556], ws: [44, 52, 140], lock: [462, 585] },
    fold: [24, 52], much: [270, 204], ring: [496, 104], ringTxt: [474, 110],
    tabs: [[30, 248], [204, 248]], fr: { x: 24, y: 270, w: 492, h: 220 },
    card: { x: 184, y: 420, w: 332, h: 164 }, RL: { x: 190, w: 320, numX: 214, txtX: 236, pitch: 32, rh: 28 }, rowsTop: 454,
    espStop: [100, 518], xEsp: [148, 518], noPort: [190, 616], door: [334, 616], chain: [190, 616],
    nat: { box: { x: 150, y: 296, w: 240, h: 156 }, lab: 324, pill: 354, laneY: 230, dockC: 270, inY: 400, exitY: 486, dropY: 508, bin: [270, 574], pcs: [[70, 342], [70, 384], [70, 426]], tbl: { x: 400, hdr: 318, rows: [349, 391, 433, 472] }, intg: [270, 174], sealY: 220, noPort: [362, 252], trav: [270, 560], step: [270, 104], ff7: [270, 140] },
    noNat: [196, 330],
  },
}

function IpsecParts({ A, P, scene }) {
  const b = A.b, t = A.t
  const V = scene?.visual || {}
  const L = P ? IPS.P : IPS.D
  const cards = V.cards || [
    { title: 'IKE · Internet Key Exchange', port: 'UDP 500' },
    { title: 'AH · Authentication Header', port: 'protocol 51' },
    { title: 'ESP · Encapsulating Security Payload', port: 'protocol 50' },
  ]
  const R = V.rules || {}
  const N = V.nat || {}
  const lab10 = V.lab10 || { tag: 'Lab 10', uses: 'uses ESP ✓', terminal: 'crypto isakmp …' }

  // ----- what is on stage when -----
  let stripO = 1 - A.p('distinction', 0.5)
  stripO += (1 - stripO) * A.p('halfway', 0.6)
  stripO *= 1 - A.p('nat', 0.6)
  stripO += (1 - stripO) * A.p('nat9', 0.6)
  const cardsO = 1 - A.p('distinction', 0.5)
  const framesO = A.p('distinction', 0.5) * (1 - A.p('halfway', 0.6))
  const natO = A.p('nat', 0.6) * (1 - A.p('nat9', 0.6))
  const policyO = A.p('policy', 0.5) * (1 - A.p('nat', 0.6) * (1 - A.p('nat9', 0.6)))
  const foldO = A.p('distinction', 0.5)

  // ----- ticket two -----
  const shot = closeShot(A, P, { chip: L.tk, inKey: 'closed', outKey: 'reasoned', outDelay: 0.3, num: V.ticket?.number ?? 2, lines: [V.ticket?.title || 'VPN up, nothing passes'] })
  // the ticket chip stays off screen until b5 ("Time to close ticket two"; it is hidden in gre too)
  const tkIn = A.p('ticket', 0.6, 0, easeInOut)
  const tkNode = <TicketChip x={L.tk.x} y={L.tk.y} w={L.tk.w} num={V.ticket?.number ?? 2} glow={pulse(A, 'ticket', 1.4, 0.3)} o={tkIn * shot.chipO} dx={(1 - tkIn) * (P ? 80 : -80)} done={shot.done} />

  // path points on the strip, R1 → CloudGW (phone: a lane just right of the column, clear of its labels)
  const path = P ? [[156, 580], [156, 272]] : [L.r1, L.fw, L.net, L.gw]

  // ----- the EdgeStrip with its labels -----
  const strip = () => {
    if (stripO <= 0.001) return null
    return (
      <g opacity={stripO}>
        {P
          ? <EdgeStrip P t={t} reduced={A.reduced} slots={L.slots} clinicKind="router" cloudKind="router" lbl={{ fw: 0 }} names={{ r1: 'R1 · 203.0.113.1', srv: ' ', addr: '' }} />
          : <EdgeStrip P={false} t={t} reduced={A.reduced} clinicKind="router" cloudKind="router" lbl={{ fw: 1 - A.p('policy', 0.4) }} names={{ r1: V.strip?.r1 || 'R1 · 203.0.113.1' }} />}
        {P && (
          <g>
            {/* the firewall's own label sits a little left so the ESP lane (x 160) clears its last letter */}
            <Txt x={84} y={L.fw[1] - 36} s={20}>Firewall</Txt>
            <T x={L.gwLab[0]} y={L.gwLab[1]} w={800} anchor="start">CloudGW</T>
            <T x={L.gwAddr[0]} y={L.gwAddr[1]} w={600} mono anchor="start">203.0.113.6</T>
          </g>
        )}
        {!P && policyO > 0.001 && <line x1={L.fw[0]} y1={L.card.y + L.card.h} x2={L.fw[0]} y2={L.fw[1] - 28} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="4 4" opacity={policyO} />}
        {P && policyO > 0.001 && <line x1={L.card.x} y1={L.fw[1]} x2={L.fw[0] + 36} y2={L.fw[1]} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="4 4" opacity={policyO} />}
      </g>
    )
  }

  // ----- b0–b3: the three piece cards -----
  const cardBody = (i, x, y, w, h, o) => {
    const keys = [['ike', 'five'], ['ah', 'fiftyone'], ['esp', 'p50']][i]
    const tO = A.p(keys[0], 0.4), pO = A.p(keys[1], 0.4)
    const [acr, name] = cards[i].title.split(' · ')
    const nameLines = (P ? w - 32 : w - 32) < String(name).length * 19 * 0.56 ? [name.split(' ').slice(0, 2).join(' '), name.split(' ').slice(2).join(' ')] : [name]
    const slotGlow = pulse(A, 'names', 1.4)
    return (
      <g opacity={o}>
        <rect x={x} y={y} width={w} height={h} rx="12" fill="var(--surface)" stroke={tO > 0.5 ? 'var(--text-primary)' : 'var(--border)'} strokeWidth="2" />
        <circle cx={x + 24} cy={y + 28} r="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
        <T x={x + 24} y={y + 35} w={900} fill="var(--text-secondary)">{i + 1}</T>
        {tO < 0.999 && <rect x={x + 48} y={y + 12} width={Math.min(120, w - 60)} height="32" rx="7" fill={slotGlow > 0.001 ? 'var(--warning)' : 'none'} fillOpacity={0.3 * slotGlow} stroke="var(--text-secondary)" strokeWidth="1.5" strokeDasharray="5 4" opacity={1 - tO} />}
        <g opacity={tO}>
          <Txt x={x + 48} y={y + 37} s={24} w={900} anchor="start">{acr}</Txt>
          {nameLines.map((l, k) => <T key={k} x={x + 16} y={y + 64 + k * 22} w={700} anchor="start">{l}</T>)}
        </g>
        <TagPill x={x + w - 12 - pillW(cards[i].port)} y={y + 30} text={cards[i].port} o={pO} />
      </g>
    )
  }
  const pieceCards = () => {
    if (cardsO <= 0.001) return null
    const split = A.p('three', 0.7, 0, easeInOut)
    const joinO = A.p('together', 0.4) * (1 - (P ? A.p('ike', 0.4) : 0))
    if (!P) {
      const C = L.cards
      const [ux, uy, uw, uh] = C.union
      const boxO = 1 - split
      return (
        <g opacity={cardsO}>
          {boxO > 0.001 && (
            <g opacity={boxO}>
              <rect x={ux} y={uy} width={uw} height={uh} rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
              <Txt x={ux + uw / 2} y={uy + uh / 2 + 9} s={26} w={900}>IPsec</Txt>
              {!A.reduced && <Burst x={ux + uw / 2} y={uy + uh / 2} s={A.since('protocol')} r={40} />}
            </g>
          )}
          {split > 0.001 && C.xs.map((cx, i) => {
            const x = mix(ux + (uw - C.w * 0.4) / 2, cx, split), w = mix(C.w * 0.4, C.w, split)
            return <g key={i}>{cardBody(i, x, C.y, w, C.h, split)}</g>
          })}
          {joinO > 0.001 && [0, 1].map(i => <line key={i} x1={C.xs[i] + C.w + 2} y1={C.y + C.h / 2} x2={C.xs[i + 1] - 2} y2={C.y + C.h / 2} stroke="var(--text-primary)" strokeWidth="3" opacity={joinO} />)}
        </g>
      )
    }
    // phone: one card at a time in the band (three numbered slots in b0)
    const B = L.band
    const sw = (B.w - 16) / 3
    const which = A.on('esp') ? 2 : A.on('ah') ? 1 : A.on('ike') ? 0 : -1
    const sumO = A.p('ah3', 0.4)
    return (
      <g opacity={cardsO}>
        {1 - split > 0.001 && (
          <g opacity={1 - split}>
            <rect x={B.x + 40} y={B.y + 20} width={B.w - 80} height="70" rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
            <Txt x={B.x + B.w / 2} y={B.y + 64} s={24} w={900}>IPsec</Txt>
          </g>
        )}
        {split > 0.001 && which < 0 && [0, 1, 2].map(i => (
          <g key={i} opacity={split}>
            <rect x={B.x + i * (sw + 8)} y={B.y + 10} width={sw} height={B.h - 20} rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
            <circle cx={B.x + i * (sw + 8) + sw / 2} cy={B.y + B.h / 2} r="16" fill={pulse(A, 'names', 1.4) > 0.001 ? 'var(--warning)' : 'none'} fillOpacity={0.3 * pulse(A, 'names', 1.4)} stroke="var(--text-secondary)" strokeWidth="2" />
            <T x={B.x + i * (sw + 8) + sw / 2} y={B.y + B.h / 2 + 7} w={900} fill="var(--text-secondary)">{i + 1}</T>
          </g>
        ))}
        {joinO > 0.001 && which < 0 && [0, 1].map(i => <line key={`j${i}`} x1={B.x + (i + 1) * sw + i * 8 + 1} y1={B.y + B.h / 2} x2={B.x + (i + 1) * (sw + 8) - 1} y2={B.y + B.h / 2} stroke="var(--text-primary)" strokeWidth="3" opacity={joinO} />)}
        {which >= 0 && sumO < 0.999 && (
          <g opacity={1 - sumO}>
            {cardBody(which, B.x, B.y, B.w, B.h, A.p(['ike', 'ah', 'esp'][which], 0.4))}
          </g>
        )}
        {sumO > 0.001 && (
          <g>
            <T x={B.x + 4} y={B.y + 26} w={800} anchor="start" o={sumO}>{V.summary?.[0] || 'AH: authenticates'}</T>
            <T x={B.x + 4} y={B.y + 58} w={800} anchor="start" o={A.p('esp3', 0.4)}>{V.summary?.[1] || 'ESP: authenticates + encrypts'}</T>
            <TagPill x={B.x} y={B.y + 92} text={V.pill || 'Confidentiality → ESP'} o={A.p('confidentiality', 0.4)} />
          </g>
        )}
      </g>
    )
  }

  // ----- b0–b3 overlays on the strip -----
  const early = () => {
    const o = cardsO * stripO
    if (o <= 0.001) return null
    const hsO = A.p('handshake', 0.3) * (1 - A.p('#2', 0.4))
    const hsP = A.p('handshake', 0.8, 0, easeInOut)
    const agreeP = A.p('agree', 0.9, 0, easeInOut)
    const keysO = A.p('agree', 0.3) * (1 - A.p('#2', 0.4))
    const labTxt = A.on('ten3') ? `${lab10.tag} · ${typed(lab10.uses, A.p('ten3', 0.6))}` : lab10.tag
    // b2: a stream of data packets along the strip
    const dataO = A.p('data', 0.4)
    const H = L.hs
    return (
      <g opacity={o}>
        {/* Lab 10 and the commands */}
        {P
          ? <TagPill x={L.lab[0]} y={L.lab[1]} text={labTxt} w={pillW(`${lab10.tag} · ${lab10.uses}`)} o={A.p('ten', 0.4)} />
          : <TagPill x={L.lab[0] - pillW(`${lab10.tag} · ${lab10.uses}`) / 2} y={L.lab[1]} text={labTxt} w={pillW(`${lab10.tag} · ${lab10.uses}`)} o={A.p('ten', 0.4)} />}
        {A.p('commands', 0.4) * (1 - A.p('#2', 0.4)) > 0.001 && (
          <g opacity={A.p('commands', 0.4) * (1 - A.p('#2', 0.4))}>
            <rect x={L.term[0]} y={L.term[1] - 20} width={lab10.terminal.length * 19 * MONO_W + 22} height="30" rx="6" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2" />
            <Txt x={L.term[0] + 11} y={L.term[1] + 1} s={19} w={700} mono anchor="start">{lab10.terminal}</Txt>
          </g>
        )}
        {/* b1: the IKE handshake on UDP 500 */}
        {hsO > 0.001 && (
          <g opacity={hsO}>
            {P ? (
              <g>
                <Arrow x1={H.x[0]} y1={H.y[0]} x2={H.x[0]} y2={mix(H.y[0], H.y[1], hsP)} c="var(--text-primary)" w={3} />
                <Arrow x1={H.x[1]} y1={H.y[1]} x2={H.x[1]} y2={mix(H.y[1], H.y[0], clamp(hsP * 1.4 - 0.4))} c="var(--text-primary)" w={3} />
              </g>
            ) : (
              <g>
                <Arrow x1={H.x[0]} y1={H.y[0]} x2={mix(H.x[0], H.x[1], hsP)} y2={H.y[0]} c="var(--text-primary)" w={3} />
                <Arrow x1={H.x[1]} y1={H.y[1]} x2={mix(H.x[1], H.x[0], clamp(hsP * 1.4 - 0.4))} y2={H.y[1]} c="var(--text-primary)" w={3} />
              </g>
            )}
            {H.tags.map(([x, y], k) => P
              ? <TagPill key={k} x={x} y={y} text={cards[0].port} o={A.p('five', 0.4)} />
              : <Pill key={k} x={x} y={y} text={cards[0].port} s={19} c="var(--text-primary)" o={A.p('five', 0.4)} />)}
            {L.badges.map(([x, y], k) => (
              <g key={`b${k}`}>
                <IdBadge x={x} y={y} o={A.p('prove', 0.4)} />
                <Check x={x + 14} y={y - 14} s={0.55} o={A.p('prove', 0.3, 0.4)} />
              </g>
            ))}
            {L.certs.map(([x, y], k) => <CertIcon key={`c${k}`} x={x} y={y} o={A.p('certificates', 0.4)} />)}
          </g>
        )}
        {keysO > 0.001 && L.badges.map(([x, y], k) => (
          <KeyIcon key={`k${k}`} x={mix(x, L.keysMeet[0] + (k ? 14 : -14), agreeP)} y={mix(y, L.keysMeet[1] - (P ? 34 : 0), agreeP)} c="var(--text-primary)" o={keysO * (1 - A.p('agree', 0.3, 1.0))} />
        ))}
        {P
          ? <TagPill x={L.keysMeet[0] - 84} y={L.keysMeet[1]} text="keys agreed ✓" o={A.p('agree', 0.4, 0.9) * (1 - A.p('#2', 0.4))} />
          : <Pill x={L.keysMeet[0]} y={L.keysMeet[1]} text="keys agreed ✓" s={19} c="var(--text-primary)" o={A.p('agree', 0.4, 0.9) * (1 - A.p('#2', 0.4))} />}
        {/* b2: data flows, protected by AH or ESP */}
        {dataO > 0.001 && [0, 1, 2, 3].map(i => {
          const q = A.reduced ? (i + 0.5) / 4 : ((t * 0.3 + i / 4) % 1)
          const [x, y] = along(path, q)
          return <rect key={`d${i}`} x={x - 11} y={y - 7} width="22" height="14" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" opacity={dataO * clamp(Math.min(q, 1 - q) * 8)} />
        })}
        {P
          ? <TagPill x={L.noPorts[0]} y={L.noPorts[1]} text={V.noPorts || 'no ports'} o={A.p('neither', 0.4)} />
          : <Pill x={L.noPorts[0]} y={L.noPorts[1]} text={V.noPorts || 'no ports'} s={19} c="var(--text-primary)" o={A.p('neither', 0.4)} />}
        {sample('ah')}
        {sample('esp')}
        {!P && <Pill x={L.conf[0]} y={L.conf[1]} text={V.pill || 'Confidentiality → ESP'} s={19} c="var(--text-primary)" o={A.p('confidentiality', 0.4, 0, backOut)} />}
      </g>
    )
  }
  // the two sample packets (b2–b3)
  function sample(kind) {
    const S = L[kind]
    const o = A.p(kind, 0.4)
    if (o <= 0.001) return null
    const isAh = kind === 'ah'
    const rd = A.p('read', 0.4)
    const enc = A.p('encrypts', 0.3)
    const blocks = [
      { label: 'IP', w: S.ws[0], kind: 'hdr' },
      { label: isAh ? 'AH' : 'ESP', w: S.ws[1], kind: 'hdr' },
      isAh ? { label: 'booking data', w: S.ws[2], kind: 'data', amber: rd > 0.5, hi: rd * 0.6 } : { label: 'booking data', w: S.ws[2], kind: enc > 0.5 ? 'enc' : 'data' },
    ]
    const endX = S.x + S.ws.reduce((a, w) => a + w, 0)
    return (
      <g opacity={o}>
        <T x={S.lab[0]} y={S.lab[1]} w={800} anchor="start" fill="var(--text-secondary)">{isAh ? 'AH packet' : 'ESP packet'}</T>
        <MiniBar x={S.x} y={S.y} h={P ? 38 : 44} blocks={blocks} t={t} reduced={A.reduced} />
        {isAh && <Check x={endX + 18} y={S.y + (P ? 19 : 22)} s={0.8} o={A.p('changed', 0.4, 0, backOut)} />}
        {isAh && <Txt x={endX + 18} y={S.y - 4} s={19} w={800} o={A.p('changed', 0.4)}>seal</Txt>}
        {!isAh && <LockBadge x={endX + 18} y={S.y + (P ? 19 : 22)} o={enc} />}
        {isAh && S.note && <T x={(S.readNote || S.note)[0]} y={(S.readNote || S.note)[1]} w={800} anchor="start" fill={P || A.p('ah3', 0.4) < 0.5 ? 'var(--warning)' : undefined} o={rd * (P ? 1 : 1 - A.p('ah3', 0.3))}>anyone can still read it</T>}
        {!P && isAh && <T x={S.note[0]} y={S.note[1]} w={800} anchor="start" o={A.p('ah3', 0.4)}>{V.summary?.[0] || 'AH: authenticates'}</T>}
        {!P && !isAh && <T x={S.note[0]} y={S.note[1]} w={800} anchor="start" o={A.p('esp3', 0.4)}>{V.summary?.[1] || 'ESP: authenticates + encrypts'}</T>}
      </g>
    )
  }

  // ----- b4: tunnel mode vs transport mode -----
  const modes = () => {
    if (framesO <= 0.001) return null
    const M = V.modes || {}
    const whole = A.p('whole', 0.5), outer = A.p('outer', 0.5, 0, backOut)
    const s2s = A.p('sitetosite', 0.5)
    const tp2 = A.p('tp2', 0.5), pay = A.p('payload', 0.5), stays = A.p('stays', 0.4), hosts = A.p('hosts', 0.5)
    const after = A.p('after', 0.4)
    const payHi = Math.max(pulse(A, 'payload', 1.4), pulse(A, 'after', 1.4), 0.35 * after * (1 - A.p('hosts', 0.4)))
    const rtr = A.p('routers4', 0.5)
    const gre = A.p('gre4', 0.6, 0, easeInOut)
    const h = P ? 40 : 44
    // one packet: [IP][ESP ⟨inner⟩]
    const packet = (mode, x, y, ws) => {
      const tunnel = mode === 'tunnel'
      const ipX = x, boxX = x + ws[0] + 6
      const innerW = tunnel ? ws[1] + ws[2] + ws[3] : ws[2] + ws[3]
      const boxW = innerW + 16
      const inner = tunnel ? [['IP', ws[1], 'hdr'], ['TCP', ws[2], 'hdr'], ['data', ws[3], 'data']] : [['TCP', ws[2], 'hdr'], ['data', ws[3], 'data']]
      const inO = tunnel ? whole : pay
      const boxO = tunnel ? whole : tp2
      const ipO = tunnel ? outer : tp2
      return (
        <g>
          {ipO > 0.001 && (
            <g opacity={clamp(ipO)} transform={tunnel ? `translate(0 ${(1 - clamp(ipO)) * -20})` : undefined}>
              {(!tunnel && stays > 0.001) && <rect x={ipX - 5} y={y - 5} width={ws[0] + 10} height={h + 10} rx="10" fill="var(--warning)" opacity={0.3 * stays} />}
              <rect x={ipX} y={y} width={ws[0]} height={h} rx="7" fill={tint('var(--text-secondary)', 16)} stroke="var(--text-primary)" strokeWidth="2.5" />
              <T x={ipX + ws[0] / 2} y={y + h / 2 + 7} w={800}>{tunnel ? (M.tunnel?.outer || 'IP') : (M.transport?.stays || 'IP')}</T>
              {tunnel && <Pill x={ipX + ws[0] / 2} y={y - 14} text="NEW" s={19} c="var(--text-primary)" />}
            </g>
          )}
          {boxO > 0.001 && (
            <g opacity={boxO}>
              <rect x={boxX} y={y - 6} width={boxW} height={h + 12} rx="10" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="8 6" />
              <Pill x={boxX + boxW - 30} y={y - 4} text="ESP" s={19} c="var(--text-primary)" />
              <MiniBar x={boxX + 8} y={y} h={h} blocks={inner.map(([label, w, kind]) => ({ label, w, kind, hi: tunnel ? 0 : payHi }))} o={inO} />
            </g>
          )}
        </g>
      )
    }
    if (!P) {
      const [f1, f2] = L.fr
      const ws = [80, 80, 80, 118]
      const ds = [0.55, 0.4]
      const tY = f1.y + 58, pY = f2.y + 58
      const devX = [720, 870], dY1 = f1.y + 64, dY2 = f2.y + 80
      const boxX2 = 250 + ws[0] + 6, boxW2 = ws[2] + ws[3] + 16
      return (
        <g opacity={framesO}>
          <Pill x={L.much[0]} y={L.much[1]} text={M.tag || 'how much?'} s={19} c="var(--text-primary)" o={A.p('much', 0.4)} />
          {[f1, f2].map((f, k) => (
            <g key={k}>
              <rect x={f.x} y={f.y} width={f.w} height={f.h} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
              <Txt x={f.x + 24} y={f.y + 36} s={22} w={900} anchor="start" o={0.3 + 0.7 * A.p(k ? 'transport' : 'tunnel', 0.4)}>{k ? (M.transport?.title || 'Transport mode') : (M.tunnel?.title || 'Tunnel mode')}</Txt>
            </g>
          ))}
          {packet('tunnel', 250, tY, ws)}
          {packet('transport', 250, pY, ws)}
          {/* tunnel mode: two gateways with devices behind them */}
          {s2s > 0.001 && (
            <g opacity={s2s}>
              <line x1={devX[0]} y1={dY1} x2={devX[1]} y2={dY1} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="7 6" />
              {devX.map((dx, k) => (
                <g key={k}>
                  <line x1={dx} y1={dY1} x2={dx} y2={dY1 + 48} stroke="var(--text-secondary)" strokeWidth="2.5" />
                  <Device type="router" x={dx} y={dY1} s={ds[0]} />
                  <Device type="pc" x={dx} y={dY1 + 48} s={ds[1]} />
                </g>
              ))}
              <T x={(devX[0] + devX[1]) / 2} y={f1.y + 140}>site-to-site</T>
            </g>
          )}
          {/* transport mode: the original header stays where it is; the payload = the data after the header */}
          <Pill x={150} y={pY + h / 2 + 10} text="stays in place" s={19} c="var(--text-primary)" o={stays} />
          {pay > 0.001 && (
            <g opacity={pay}>
              <path d={`M ${boxX2 + 8} ${pY + h + 8} L ${boxX2 + 8} ${pY + h + 13} L ${boxX2 + boxW2 - 8} ${pY + h + 13} L ${boxX2 + boxW2 - 8} ${pY + h + 8}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
              <T x={boxX2 + boxW2 / 2} y={pY + h + 36} w={800}>{after > 0.001 ? `payload = ${typed('data after the header', A.p('after', 0.7))}` : 'payload'}</T>
            </g>
          )}
          {/* two hosts, then: or two routers protecting a GRE tunnel between them */}
          {hosts > 0.001 && (
            <g opacity={hosts}>
              <line x1={devX[0]} y1={dY2} x2={devX[1]} y2={dY2} stroke="var(--text-primary)" strokeWidth="2.5" opacity={1 - gre} />
              {gre > 0.001 && <Tube pts={[[devX[0] + 18, dY2], [devX[1] - 18, dY2]]} p={gre} w={20} />}
              {gre > 0.5 && <Txt x={(devX[0] + devX[1]) / 2} y={dY2 - 20} s={19} w={900}>GRE</Txt>}
              {devX.map((dx, k) => (
                <g key={k}>
                  <g opacity={1 - rtr}><Device type="pc" x={dx} y={dY2} s={0.5} /></g>
                  <g opacity={rtr}><Device type="router" x={dx} y={dY2} s={ds[0]} /></g>
                </g>
              ))}
              <T x={(devX[0] + devX[1]) / 2} y={f2.y + 136} o={1 - rtr}>two hosts</T>
              <T x={(devX[0] + devX[1]) / 2} y={f2.y + 136} o={rtr}>two routers, GRE</T>
            </g>
          )}
        </g>
      )
    }
    // phone: ONE tall panel with both rows stacked (tunnel on top stays at full strength while transport builds)
    const F = { x: 24, y: 226, w: 492 }
    const ws = [50, 50, 58, 66]
    const r1 = { title: F.y + 32, pk: F.y + 76 }
    const div = F.y + 140
    const r2 = { title: div + 32, pk: div + 76 }
    const bottom = r2.pk + h + 92
    const boxX2 = 40 + ws[0] + 6, boxW2 = ws[2] + ws[3] + 16
    return (
      <g opacity={framesO}>
        <Pill x={L.much[0]} y={L.much[1]} text={M.tag || 'how much?'} s={19} c="var(--text-primary)" o={A.p('much', 0.4)} />
        <rect x={F.x} y={F.y} width={F.w} height={bottom - F.y} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
        <line x1={F.x + 14} y1={div} x2={F.x + F.w - 14} y2={div} stroke="var(--border)" strokeWidth="2" opacity={0.3 + 0.7 * A.p('transport', 0.4)} />
        {/* row 1: tunnel mode */}
        <Txt x={40} y={r1.title} s={20} w={900} anchor="start" o={0.3 + 0.7 * A.p('tunnel', 0.4)}>{M.tunnel?.title || 'Tunnel mode'}</Txt>
        {packet('tunnel', 40, r1.pk, ws)}
        <T x={312} y={r1.pk + 27} w={800} anchor="start" o={A.p('outer', 0.4, 0.8)}>gateway ↔ gateway</T>
        {/* row 2: transport mode */}
        <Txt x={40} y={r2.title} s={20} w={900} anchor="start" o={0.3 + 0.7 * A.p('transport', 0.4)}>{M.transport?.title || 'Transport mode'}</Txt>
        {packet('transport', 40, r2.pk, ws)}
        {pay > 0.001 && (
          <g opacity={pay}>
            <path d={`M ${boxX2 + 8} ${r2.pk + h + 10} L ${boxX2 + 8} ${r2.pk + h + 16} L ${boxX2 + boxW2 - 8} ${r2.pk + h + 16} L ${boxX2 + boxW2 - 8} ${r2.pk + h + 10}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
            <T x={boxX2 + boxW2 / 2} y={r2.pk + h + 40} w={800}>payload</T>
          </g>
        )}
        <T x={262} y={r2.pk + 18} w={700} anchor="start" o={after}>← data after</T>
        <T x={262} y={r2.pk + 40} w={700} anchor="start" o={after}>the header</T>
        <TagPill x={40} y={r2.pk + h + 72} text="IP stays in place" o={stays} />
        <T x={262} y={r2.pk + h + 40} w={800} anchor="start" o={hosts * (1 - rtr)}>host ↔ host</T>
        <T x={262} y={r2.pk + h + 40} w={800} anchor="start" o={rtr}>router ↔ router</T>
        <T x={262} y={r2.pk + h + 64} w={800} anchor="start" o={gre}>+ a GRE tunnel</T>
      </g>
    )
  }

  // ----- b5–b9: Dana's edge policy -----
  const policy = () => {
    if (policyO <= 0.001) return null
    const C = L.card, RL = L.RL
    const fixP = A.p('fix', 0.6, 0, easeInOut)
    const miss = A.p('matches', 0.3) * (1 - A.p('fix', 0.3))
    const denyM = A.p('deny', 0.3) * (1 - A.p('fix', 0.3))
    const match15 = A.p('pr6', 0.3) * (1 - A.p('#7', 0.2))
    const list = A.p('list', 0.4)
    const used = A.p('used', 0.4) * (1 - A.p('r2', 0.4))
    const rows = R.rows || [{ seq: '10', what: 'UDP 500' }, { seq: '20', what: 'UDP 4500' }, { seq: '*', action: 'Deny', what: 'everything else' }]
    const fix = R.fix || { seq: '15', action: 'Allow', what: 'protocol 50 (ESP)' }
    const fin = R.final || [['UDP 500 · IKE', 'r1'], ['UDP 4500 · NAT traversal', 'r2'], ['Protocol 50 · ESP', 'r3']]
    const rowText = r => `${r.action || 'Allow'} · ${r.what}`
    const y = idx => L.rowsTop + idx * RL.pitch
    const row = (key, idx, r, dx = 0) => r.o > 0.001 && (
      <g key={key} transform={dx ? `translate(${dx} 0)` : undefined}><RuleRows L={RL} top={y(idx)} rows={[r]} /></g>
    )
    const r10 = { n: rows[0].seq, t1: A.on('r1') ? fin[0][0] : rowText(rows[0]), o: A.p('r10', 0.4), st: miss > 0.5 ? 'miss' : undefined, nm: miss, glow: Math.max(pulse(A, 'works', 1.4, 0.4), pulse(A, 'r1', 1.6)) }
    const r20 = { n: rows[1].seq, t1: A.on('r2') ? fin[1][0] : rowText(rows[1]), o: A.p('fortyfive', 0.4) * (1 - 0.55 * used), st: miss > 0.5 ? 'miss' : undefined, nm: miss, glow: pulse(A, 'r2', 1.6) }
    const r15 = { n: fix.seq, t1: A.on('r3') ? fin[2][0] : rowText(fix), o: A.p('fix', 0.4), st: match15 > 0.5 ? 'match' : undefined, glow: Math.max(pulse(A, 'pr6', 1.2), pulse(A, 'r3', 1.6)) }
    const rS = { n: rows[2].seq, t1: rowText(rows[2]), o: A.p('explain', 0.4), st: denyM > 0.5 ? 'match' : undefined }
    const starIdx = 2 + A.p('missing', 0.5, 0, easeInOut)
    const r20Idx = 1 + fixP
    const slotO = A.p('missing', 0.4) * (1 - A.p('fix', 0.3))
    const slotPulse = pulse(A, 'missing', 1.6)
    const tagW = pillW(R.rows?.[1]?.tag || 'later')
    // b7 «forty-five»: rule 20 is outlined and its "later" tag comes back with a pulse (gone again when b9's card returns)
    const ffO = A.p('ff7', 0.4) * (1 - A.p('nat9', 0.3))
    const laterO = Math.max(A.p('explain', 0.4) * (1 - A.p('matches', 0.3)), ffO)
    const laterGlow = pulse(A, 'ff7', 1.6, 0.2) * (1 - A.p('nat9', 0.3))
    const unusedGlow = pulse(A, 'nothing', 1.4)
    const unusedTxt = R.unused || 'unused'
    const title = list > 0.5 ? (R.retitle || 'IPsec through a firewall') : (R.title || 'Dana\'s edge policy')
    return (
      <g opacity={policyO} data-obj="policy card">
        <rect x={C.x} y={C.y} width={C.w} height={C.h} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
        <T x={C.x + 16} y={C.y + 23} w={800} anchor="start" fill="var(--text-secondary)" o={list > 0.5 ? list : 1 - list * 2}>{title}</T>
        {slotO > 0.001 && (
          <g opacity={slotO}>
            {slotPulse > 0.001 && <rect x={RL.x - 5} y={y(2) - 5} width={RL.w + 10} height={RL.rh + 10} rx="10" fill="var(--warning)" opacity={0.35 * slotPulse} />}
            <rect x={RL.x} y={y(2)} width={RL.w} height={RL.rh} rx="8" fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="6 5" />
            <T x={RL.x + RL.w / 2} y={y(2) + 20} w={900}>?</T>
          </g>
        )}
        {row('10', 0, r10)}
        {row('20', r20Idx, r20)}
        {row('15', 1, r15, -40 * (1 - A.p('fix', 0.5, 0, easeInOut)))}
        {row('*', starIdx, rS)}
        <Check x={RL.x + RL.w - 22} y={y(0) + RL.rh / 2} s={0.62} o={A.p('works', 0.3, 0.6) * (1 - A.p('#6', 0.3))} />
        {/* row 20's notes: "later" (b5), "unused" and ≈ 0 (b9) */}
        {ffO > 0.001 && <rect x={RL.x - 4} y={y(r20Idx) - 4} width={RL.w + 8} height={RL.rh + 8} rx="10" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" opacity={ffO} />}
        {laterGlow > 0.001 && <rect x={RL.x + RL.w - 12 - tagW} y={y(r20Idx) - 1} width={tagW + 12} height={RL.rh + 2} rx="14" fill="var(--warning)" opacity={0.4 * laterGlow} />}
        <TagPill x={RL.x + RL.w - 6 - tagW} y={y(r20Idx) + 19} text={R.rows?.[1]?.tag || 'later'} o={laterO} />
        {unusedGlow > 0.001 && <rect x={RL.x + RL.w - 12 - pillW(unusedTxt)} y={y(r20Idx) - 1} width={pillW(unusedTxt) + 12} height={RL.rh + 2} rx="14" fill="var(--warning)" opacity={0.4 * unusedGlow} />}
        <TagPill x={RL.x + RL.w - 6 - pillW(unusedTxt)} y={y(r20Idx) + 19} text={unusedTxt} o={used} />
      </g>
    )
  }

  // ----- b5–b6: the handshake works, ESP stops at the firewall, the fix -----
  const traffic = () => {
    const o = stripO * (1 - A.p('trickiest', 0.4))
    if (o <= 0.001 || b < 5) return null
    const ikeO = A.p('works', 0.3) * (1 - A.p('works', 0.4, 2.2))
    const ikeP = A.p('works', 2.0, 0, easeInOut)
    const espIn = A.p('data5', 1.0, 0, easeInOut)
    const stopO = A.p('data5', 0.3) * (1 - A.p('fix', 0.4))
    const sp = L.espStop
    const espPos = [mix(L.r1[0], sp[0], espIn), mix(L.r1[1], sp[1], espIn)]
    const fault = A.p('deny', 0.3)
    const flowO = A.p('pr6', 0.4, 0.3) * (1 - A.p('#7', 0.3))
    const sh = shake(A.since('deny'), 5)
    const chip = (x, y, text, oo, glow = 0, red = 0) => (
      <g opacity={oo} transform={`translate(${sh * (red ? 1 : 0)} 0)`}>
        {glow > 0.001 && <rect x={x - 34} y={y - 22} width="68" height="44" rx="12" fill="var(--warning)" opacity={0.35 * glow} />}
        <rect x={x - (P ? 22 : 26)} y={y - 14} width={P ? 44 : 52} height="28" rx="7" fill="var(--surface)" stroke={red > 0.5 ? 'var(--error)' : 'var(--text-primary)'} strokeWidth={red > 0.5 ? 3 : 2.5} />
        <T x={x} y={y + 7} w={800}>{text}</T>
      </g>
    )
    const doorO = A.p('number', 0.4) * (1 - A.p('fix', 0.4))
    const portO = A.p('port', 0.4) * (1 - A.p('fix', 0.4))
    return (
      <g opacity={o}>
        {ikeO > 0.001 && [0, 0.32].map((d, i) => {
          const q = clamp(ikeP * 1.2 - d)
          const [x, y] = along(path, q)
          return <g key={i}>{chip(x, y, 'IKE', ikeO)}</g>
        })}
        {stopO > 0.001 && chip(espPos[0], espPos[1], 'ESP', stopO, Math.max(pulse(A, 'esp6', 1.4), 0.5 * A.p('esp6', 0.3) * (1 - fault)), fault)}
        <XBadge x={L.xEsp[0]} y={L.xEsp[1]} s={0.8} o={fault * stopO} />
        {P
          ? <TagPill x={L.noPort[0]} y={L.noPort[1]} text="no port" o={portO} />
          : <Pill x={L.noPort[0]} y={L.noPort[1]} text="no port" s={19} c="var(--text-primary)" o={portO} />}
        {doorO > 0.001 && (
          <g opacity={doorO}>
            <DoorGlyph x={L.door[0]} y={L.door[1] - (P ? 6 : 0)} w={24} h={38} />
            <rect x={L.door[0] + 20} y={L.door[1] - (P ? 22 : 16)} width="44" height="28" rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.5" />
            <Txt x={L.door[0] + 42} y={L.door[1] - (P ? 1 : 5)} s={20} w={900} mono>{V.noNumber || '#?'}</Txt>
          </g>
        )}
        {/* after the fix: ESP flows */}
        {flowO > 0.001 && [0, 1, 2].map(i => {
          const q = A.reduced ? (i + 0.5) / 3 : (((A.b === 6 ? A.since('pr6') : A.t + 3) * 0.3 + i / 3) % 1)
          const [x, y] = along(path, q)
          return <g key={`f${i}`}>{chip(x, y, 'ESP', flowO * clamp(Math.min(q, 1 - q) * 10))}</g>
        })}
        {/* the reasoning chain */}
        {P
          ? <TagPill x={L.chain[0]} y={L.chain[1]} text={V.chain || 'data = ESP → no port'} o={A.p('reasoned', 0.4, 0.8) * (1 - A.p('#7', 0.3))} />
          : <Pill x={L.chain[0]} y={L.chain[1]} text={V.chain || 'data = ESP → no port'} s={19} c="var(--text-primary)" o={A.p('reasoned', 0.4, 0.8) * (1 - A.p('#7', 0.3))} />}
        <Check x={P ? L.chain[0] + pillW(V.chain || 'data = ESP → no port') + 22 : L.chain[0] + 150} y={L.chain[1] - 6} s={0.8} o={A.p('chain', 0.4, 0, backOut) * (1 - A.p('#7', 0.3))} />
      </g>
    )
  }

  // ----- b7–b8: the NAT close-up -----
  const natClose = () => {
    if (natO <= 0.001) return null
    const X = L.nat, Bx = X.box
    const boxLab = A.on('pat') ? (N.boxPat || 'NAT / PAT (1.3)') : (N.box || 'NAT (1.3)')
    const labO = A.p('nat', 0.4)
    const swapO = A.p('swapping', 0.4) * (1 - A.p('shares', 0.3))
    const sharesO = A.p('shares', 0.4)
    const many = A.p('many', 0.5)
    const h = P ? 40 : 44
    // which packet is on stage and where
    const pk = []
    if (b === 7 && A.on('seal')) {
      const ws = P ? [50, 50, 64] : [56, 60, 80]
      const W = ws.reduce((a, w) => a + w, 0)
      const dock = P ? [X.dockC - W / 2, X.laneY] : [X.dock - W, X.laneY]
      const into = A.p('rewrites', 0.7, 0, easeInOut)
      const out = A.p('breaks', 0.6, 0, easeInOut)
      const drop = A.p('breaks', 0.6, 0.6, easeInOut)
      let x = dock[0], y = dock[1]
      if (P) { y = mix(y, X.inY, into); y = mix(y, X.exitY, out); y += (X.dropY - X.exitY) * drop }
      else { x = mix(x, Bx.x + (Bx.w - W) / 2, into); x = mix(x, X.exit, out); y += (X.dropY - X.laneY) * drop }
      const amber = A.p('rewrites', 0.3, 0.5)
      const th = A.p('thrown', 0.7, 0, easeInOut)
      y = mix(y, X.bin[1] + 18 - h / 2, th)
      x = mix(x, X.bin[0] - W / 2, th)
      pk.push({ key: 'ah', x, y, W, sc: 1 - 0.75 * th, o: A.p('seal', 0.4) * (1 - A.p('thrown', 0.25, 0.5)), blocks: [{ label: 'IP', w: ws[0], kind: 'hdr', amber: amber > 0.5, hi: A.p('outer7', 0.3) * (1 - amber) }, { label: 'AH', w: ws[1], kind: 'hdr' }, { label: 'data', w: ws[2], kind: 'data' }], seal: [0, W], broken: A.p('breaks', 0.4), glowL: pulse(A, 'outer7', 1.6), x2: A.p('breaks', 0.3, 0.9), over: true })
    }
    if (b === 8) {
      const udp = A.p('wrap', 0.5, 0, backOut)
      const ws = P ? [44 - 4 * clamp(udp), 52 * clamp(udp), 52, 56] : [56 - 6 * clamp(udp), 112 * clamp(udp), 64 - 8 * clamp(udp), 80 - 8 * clamp(udp)]
      const W = ws.reduce((a, w) => a + w, 0)
      const dock = P ? [X.dockC - W / 2, X.laneY] : [X.dock - W, X.laneY]
      // first pass (the rewrite doesn't hurt ESP), then the packet waits for its port
      const pass1 = A.p('rewrite', 1.0, 0, easeInOut)
      const first = A.p('esp8', 0.4) * (1 - A.p('pat', 0.4))
      const second = A.p('none8', 0.4)
      const pass2 = A.p('track', 1.0, 0, easeInOut)
      const ff = Math.max(pulse(A, 'ff8', 1.6), 0.5 * A.p('ff8', 0.3))
      const blocks = (amber) => [
        { label: 'IP', w: ws[0], kind: 'hdr', amber },
        { label: P ? 'UDP' : 'UDP :4500', w: ws[1], kind: 'hdr', o: clamp(udp), hi: ff },
        { label: 'ESP', w: ws[2], kind: 'hdr' },
        { label: 'data', w: ws[3], kind: 'data' },
      ]
      const sealX = [ws[0] + ws[1], W]
      if (first > 0.001) {
        const x = P ? dock[0] : mix(dock[0], X.exit, pass1)
        const y = P ? mix(dock[1], X.exitY, pass1) : dock[1]
        pk.push({ key: 'esp1', x, y, W, o: first, blocks: blocks(A.p('rewrite', 0.3, 0.5) > 0.5), seal: sealX, ok: A.p('rewrite', 0.3, 1.0), over: !P })
      }
      if (second > 0.001) {
        const x = P ? dock[0] : mix(dock[0], X.exit, pass2)
        const y = P ? mix(dock[1], X.exitY, pass2) : dock[1]
        pk.push({ key: 'esp2', x, y, W, o: second, blocks: blocks(false), seal: sealX, ok: A.p('track', 0.3, 1.0), over: !P, newO: clamp(udp) * (1 - A.p('ff8', 0.3)) })
      }
    }
    const pkNode = (p, over) => p.over === over && (
      <g key={p.key} opacity={p.o} transform={p.sc && p.sc < 0.999 ? `translate(${p.x + p.W / 2} ${p.y + h / 2}) scale(${p.sc}) translate(${-(p.x + p.W / 2)} ${-(p.y + h / 2)})` : undefined}>
        <MiniBar x={p.x} y={p.y} h={h} blocks={p.blocks} t={t} reduced={A.reduced} />
        <Seal x0={p.x + p.seal[0] + 4} x1={p.x + p.seal[1] - 4} y={p.y - 10} broken={p.broken || 0} glowL={p.glowL || 0} />
        {p.x2 > 0.001 && <XBadge x={p.x + p.W / 2} y={p.y + h / 2} s={0.85} o={p.x2} />}
        {(p.ok || 0) > 0.001 && <Check x={p.x + p.W + 22} y={p.y + h / 2} s={0.8} o={p.ok} />}
        {(p.newO || 0) > 0.001 && <Pill x={p.x + p.blocks[0].w + p.blocks[1].w / 2} y={p.y - 30} text="NEW" s={19} c="var(--text-primary)" o={p.newO} />}
        {P && p.key === 'esp2' && <Pill x={p.x + p.blocks[0].w + p.blocks[1].w / 2} y={p.y - 30} text=":4500" s={19} c="var(--text-primary)" o={A.p('ff8', 0.3) * (1 - A.p('track', 0.3))} />}
      </g>
    )
    const intO = A.p('integrity', 0.4) * (1 - A.p('#8', 0.4))
    const tbl = P ? X.tbl : null
    const ports = N.ports || [':50211', ':50290', ':51544']
    const row4O = A.p('track', 0.4, 0.8)
    return (
      <g opacity={natO}>
        <Pill x={X.ff7[0]} y={X.ff7[1]} text={N.chip || 'UDP 4500?'} s={19} c="var(--text-primary)" o={A.p('ff7', 0.4) * (1 - A.p('#8', 0.4))} />
        {/* the integrity label over the seal */}
        {intO > 0.001 && (P
          ? (N.integrityPhone || ['integrity check =', 'proof nothing changed']).map((l, k) => <T key={k} x={X.intg[0]} y={X.intg[1] + k * 24} w={800} o={intO}>{l}</T>)
          : (N.integrityPhone || ['integrity check =', 'proof nothing changed']).map((l, k) => <T key={k} x={X.intg[0]} y={X.intg[1] + k * 24} w={800} o={intO}>{l}</T>))}
        {/* the PCs that share the public address */}
        {many > 0.001 && X.pcs.map(([x, y], k) => (
          <g key={k} opacity={many}>
            {P && <line x1={x + 20} y1={y} x2={X.box.x - 2} y2={y} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 5" />}
            <Device type="pc" x={x} y={y} s={P ? 0.4 : 0.48} />
            {!P && <T x={x} y={y + 40} w={700}>{`PC ${k + 1}`}</T>}
          </g>
        ))}
        {pk.map(p => pkNode(p, false))}
        {/* the NAT box */}
        <g data-obj="nat box" opacity={labO} transform={labO < 0.999 ? `translate(${Bx.x + Bx.w / 2} ${Bx.y + Bx.h / 2}) scale(${0.9 + 0.1 * labO}) translate(${-(Bx.x + Bx.w / 2)} ${-(Bx.y + Bx.h / 2)})` : undefined}>
          <rect x={Bx.x} y={Bx.y} width={Bx.w} height={Bx.h} rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <g transform={`translate(${Bx.x + 28} ${Bx.y + 28}) scale(0.8)`} opacity={labO}><Glyph kind="nat" c="var(--text-secondary)" /></g>
          <Txt x={Bx.x + Bx.w / 2 + 12} y={X.lab} s={20} w={900} o={labO}>{boxLab}</Txt>
          <Pill x={Bx.x + Bx.w / 2} y={X.pill} text={N.swap || 'private → public'} s={19} c="var(--warning)" o={swapO} />
          <Pill x={Bx.x + Bx.w / 2} y={X.pill} text={N.shares || 'one public address'} s={19} c="var(--text-primary)" o={sharesO} />
          {!P && many > 0.001 && (
            <g>
              <T x={Bx.x + Bx.w / 2} y={X.hdr} w={800} fill="var(--text-secondary)" o={A.p('port8', 0.4)}>{N.byPort || 'by port'}</T>
              {ports.map((pt, k) => <Txt key={k} x={Bx.x + Bx.w / 2} y={X.rows[k]} s={19} w={700} mono o={many}>{`${pt} → PC ${k + 1}`}</Txt>)}
              {row4O > 0.001 && (
                <g opacity={row4O}>
                  <rect x={Bx.x + 30} y={X.rows[3] - 19} width={Bx.w - 60} height="26" rx="6" fill="none" stroke="var(--text-primary)" strokeWidth="2" />
                  <Txt x={Bx.x + Bx.w / 2 - 8} y={X.rows[3]} s={19} w={800} mono>{N.row || '4500 ↔ R1'}</Txt>
                  <Check x={Bx.x + Bx.w - 16} y={X.rows[3] - 6} s={0.6} />
                </g>
              )}
            </g>
          )}
        </g>
        {P && many > 0.001 && (
          <g>
            <T x={tbl.x} y={tbl.hdr} w={800} anchor="start" fill="var(--text-secondary)" o={A.p('port8', 0.4)}>{N.byPort || 'by port'}</T>
            {ports.map((pt, k) => <Txt key={k} x={tbl.x} y={tbl.rows[k]} s={19} w={700} mono anchor="start" o={many}>{pt}</Txt>)}
            {row4O > 0.001 && (
              <g opacity={row4O}>
                <Txt x={tbl.x} y={tbl.rows[3]} s={19} w={800} mono anchor="start">4500→R1</Txt>
                <Check x={tbl.x + 102} y={tbl.rows[3] - 6} s={0.6} />
              </g>
            )}
          </g>
        )}
        {pk.map(p => pkNode(p, true))}
        <Bin x={X.bin[0]} y={X.bin[1]} o={A.p('breaks', 0.4, 0.7) * (1 - A.p('#8', 0.4))} lid={A.p('thrown', 0.3) * (1 - A.p('thrown', 0.4, 0.8))} />
        {/* "no port" on the waiting ESP packet */}
        {P
          ? <TagPill x={X.noPort[0]} y={X.noPort[1]} text={N.noPort || 'no port'} c="var(--warning)" o={A.p('none8', 0.4) * (1 - A.p('wrap', 0.3))} />
          : <Pill x={X.noPort[0]} y={X.noPort[1]} text={N.noPort || 'no port'} s={19} c="var(--warning)" o={A.p('none8', 0.4) * (1 - A.p('wrap', 0.3))} />}
        <Pill x={X.trav[0]} y={X.trav[1]} text={N.traversal || 'NAT traversal'} s={P ? 19 : 22} c="var(--text-primary)" o={A.p('traversal', 0.4, 0, backOut)} />
      </g>
    )
  }

  // ----- b9: no NAT here -----
  const noNat = A.p('nat9', 0.4)

  return (
    <g>
      <g opacity={shot.dim}>
        {strip()}
        {pieceCards()}
        {early()}
        {modes()}
        {policy()}
        {traffic()}
        {natClose()}
        {P
          ? <TagPill x={L.noNat[0]} y={L.noNat[1]} text={N.none || 'no NAT here'} o={noNat} />
          : <Pill x={L.noNat[0]} y={L.noNat[1]} text={N.none || 'no NAT here'} s={19} c="var(--text-primary)" o={noNat} />}
        {foldO > 0.001 && (P
          ? <TagPill x={L.fold[0]} y={L.fold[1]} text={V.foldStrip || 'IKE · AH · ESP'} o={foldO} />
          : <Pill x={L.fold[0]} y={L.fold[1]} text={V.foldStrip || 'IKE · AH · ESP'} s={20} c="var(--text-primary)" o={foldO} />)}
        {(() => {
          const o = A.p('halfway', 0.4) * (1 - A.p('#7', 0.4))
          if (o <= 0.001) return null
          return (
            <g opacity={o}>
              <ProgressRing x={L.ring[0]} y={L.ring[1]} p={0.52 * A.p('halfway', 1.2, 0.2, easeInOut)} />
              <T x={L.ringTxt[0]} y={L.ringTxt[1]} w={800} anchor="end">halfway</T>
            </g>
          )
        })()}
        {tkNode}
      </g>
      {shot.node}
    </g>
  )
}

registerAnims({ 'sip-rtp': SipRtp, 'gre-wrap': GreWrap, 'ipsec-parts': IpsecParts })
