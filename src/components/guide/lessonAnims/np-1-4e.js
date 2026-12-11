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
import { EdgeStrip, PacketBar, DoorGlyph } from '@/components/guide/lessonAnims/np-1-4'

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
function Waves({ x, y, k = 1, o = 1, dir = 1, t = 0, reduced }) {
  if (o <= 0.001 || k <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round">
      {[0, 1, 2].map(i => {
        const r = 8 + i * 7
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
    watch: [706, 160], watchText: [730, 167], qLabel: [690, 214], q: { x: 690, y: 232, w: 220, h: 44 },
  },
  P: {
    tk: { x: 330, y: 24, w: 186 },
    ph: [[90, 106], [450, 106]], phLab: 158, phNames: ['Clinic phone', 'Caller'],
    voip: [[126, 112, 'start'], [414, 112, 'end']],
    inset: { sw: [236, 106], pc: [306, 106], cap: [270, 156] },
    call: [126, 414, 106], callIcon: [270, 106],
    life: [170, 470],
    lane: [
      { x: 32, w: 476, y: 180, h: 128, hdr: 206, slot: [420, 186, 76, 32], chips: [[150, 248], [390, 248], [150, 286], [390, 286]], cw: 210, whom: [228, 206], lock: [496, 188] },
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
    const pts = P ? { net: [100, 262], fw: [100, 400], ph: [100, 602] } : { net: [555, 300], fw: [330, 300], ph: [96, 300] }
    const slots = P
      ? { links: [[[100, 318], [100, 346]], [[100, 424], [100, 474]]] }
      : { links: [[[248, 300], [296, 300]], [[364, 300], [488, 300]]] }
    // SIP: one message crosses the firewall and reaches the phones
    const sipP = A.p('ring', 1.8, 0, easeInOut)
    const sipPos = along([pts.net, pts.fw, pts.ph], sipP)
    const sipO = A.p('ring', 0.3) * (1 - A.p('ring', 0.4, 1.9))
    // RTP: chips that stop at the firewall, then (after the fix) flow through
    const rtpStop = P ? [[70, 344], [134, 344]] : [[408, 300], [472, 300], [536, 300]]
    const rtpIn = A.p('silence', 1.0, 0, easeInOut)
    const flowO = A.p('call', 0.4)
    const blockedO = A.p('silence', 0.3) * (1 - flowO)
    const card = L.rule
    const row2 = A.p('fix', 0.4)
    const flowPts = P ? [[100, 336], pts.fw, [100, 466]] : [pts.net, pts.fw, [210, 300]]
    return (
      <g opacity={edgeO}>
        <EdgeStrip P={P} t={t} reduced={A.reduced} slots={slots} o={{ cloud: 0 }} lbl={{ fw: P ? 0 : 1 }} clinicKind="phones" names={{ net: edge.provider }} hi={{ fw: pulse(A, 'alone', 1.4) }} />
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
            <Pill x={P ? L.aware[0] - pillW(edge.badge) / 2 : L.aware[0]} y={P ? card.y + 22 : L.aware[1]} text={edge.badge} s={19} c="var(--text-primary)" o={A.p('understands', 0.4, 0, backOut)} />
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
        {/* … and, once allowed, flows through to the phones */}
        {flowO > 0.001 && [0, 1, 2].map(i => {
          const q = A.reduced ? (i + 0.5) / 3 : (((A.b === 4 ? A.since('call') : A.t + 2) * 0.45 + i / 3) % 1)
          const [x, y] = along(flowPts, q)
          return <Pill key={`f${i}`} x={x} y={y + 7} text="RTP" s={19} c="var(--text-primary)" o={flowO * clamp(Math.min(q, 1 - q) * 10)} />
        })}
        <Check x={P ? 160 : 420} y={P ? 440 : 344} s={0.85} o={flowO} />
        <Waves x={pts.ph[0] + (P ? 34 : 34)} y={pts.ph[1]} k={A.p('call', 0.8, 0.6)} t={t} reduced={A.reduced} />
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
    tk: { x: 40, y: 468, w: 150 },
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
    ipsecLab: [270, 198], greLab: [270, 384], sites: [[56, 285], [484, 285]], q: [270, 150],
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
  const tk = <TicketChip x={L.tk.x} y={L.tk.y} w={L.tk.w} num={V.ticket?.number ?? 2} glow={pulse(A, 'ticket', 1.4)} />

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

  // ----- b2: why GRE (routes to a group), GRE inside IPsec -----
  const why = () => {
    if (whyO <= 0.001) return null
    const basic = A.p('basic', 0.6, 0, easeInOut)
    const greTube = A.p('routes', 0.6, 0, easeInOut)
    // the one-to-one chip goes through the IPsec tunnel
    const oneP = A.p('ordinary', 1.6, 0, easeInOut)
    const onePos = along(L.ipsecT, oneP)
    const oneO = A.p('ordinary', 0.3) * (1 - A.p('ordinary', 0.4, 1.7))
    // the routes chip: waits, bumps into IPsec (✕), goes into GRE (✓), then into the IPsec envelope
    const rO = A.p('routes', 0.4)
    const bounce = A.reduced ? 0 : bump(A.since('group'), 0.7)
    const carryP = A.p('carry', 1.4, 0, easeInOut)
    const insideP = A.p('inside', 0.9, 0, easeInOut)
    let rx = L.park[0], ry = L.park[1] - (P ? 22 : 30) * bounce
    if (carryP > 0) {
      const pts = [L.park, [L.park[0], L.greT[1][1]], L.greEnd]
      ;[rx, ry] = along(pts, carryP)
    }
    const E = L.env
    const envC = [E.x + E.w / 2 + 34, E.y + E.h / 2]
    if (insideP > 0) { rx = mix(rx, envC[0], insideP); ry = mix(ry, envC[1], insideP) }
    const routesTxt = V.why?.chip || 'routes: to a group'
    const rw = pillW(routesTxt)
    const envO = A.p('inside', 0.4)
    const chipW = mix(rw, 220, insideP)
    return (
      <g opacity={whyO * dimB3}>
        <Qmark x={L.q[0]} y={L.q[1]} s={A.p('why', 0.35, 0, backOut)} o={1 - A.p('basic', 0.4)} />
        <Tube pts={L.ipsecT} p={basic} w={P ? 36 : 44} />
        <T x={L.ipsecLab[0]} y={L.ipsecLab[1]} w={800} o={basic}>basic IPsec tunnel</T>
        <Tube pts={L.greT} p={greTube} w={P ? 36 : 44} o={A.p('carry', 0.4)} />
        <T x={L.greLab[0]} y={L.greLab[1]} w={800} o={A.p('carry', 0.4)}>GRE tunnel</T>
        {L.sites.map(([x, y], k) => <Site key={k} x={x} y={y} o={A.p('sites', 0.4)} />)}
        {!P && L.rt.map(([x, y], k) => <Device key={k} type="router" x={x} y={y} s={0.7} />)}
        {P && L.sites.map(([x, y], k) => <circle key={`d${k}`} cx={x} cy={y} r="3" fill="none" />)}
        {oneO > 0.001 && <Pill x={onePos[0]} y={onePos[1] + 7} text="1 → 1" s={19} c="var(--text-primary)" o={oneO} />}
        <Check x={P ? 470 : 780} y={P ? 214 : 210} s={0.8} o={A.p('ordinary', 0.3, 1.6) * (1 - A.p('routes', 0.4))} />
        {/* the routes chip */}
        {rO > 0.001 && (
          <g opacity={rO}>
            <rect x={rx - chipW / 2} y={ry - 15} width={chipW} height="30" rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
            {insideP < 0.5
              ? <T x={rx} y={ry + 7} w={800}>{routesTxt}</T>
              : (
                <g>
                  <line x1={rx - 40} y1={ry - 15} x2={rx - 40} y2={ry + 15} stroke="var(--text-primary)" strokeWidth="2" />
                  <T x={rx - 75} y={ry + 7} w={900}>GRE</T>
                  <T x={rx + 35} y={ry + 7} w={800}>routes</T>
                </g>
              )}
          </g>
        )}
        <XBadge x={L.park[0] + (P ? 0 : 0)} y={L.park[1] - (P ? 40 : 52)} s={0.8} tone="neutral" o={A.p('group', 0.3, 0.3) * (1 - A.p('carry', 0.4))} />
        <Check x={L.greEnd[0] + (P ? 128 : 140)} y={L.greEnd[1]} s={0.8} o={A.p('carry', 0.3, 1.4) * (1 - A.p('inside', 0.3))} />
        {P
          ? <Pill x={L.design[0]} y={L.design[1] + 7} text={V.why?.design || 'common design'} s={19} c="var(--text-primary)" o={A.p('design', 0.4)} />
          : <Pill x={L.design[0]} y={L.design[1] + 7} text={V.why?.design || 'common design'} s={19} c="var(--text-primary)" o={A.p('design', 0.4) * (1 - A.p('inside', 0.3))} />}
        {/* the IPsec envelope (dashed = encrypted) */}
        {envO > 0.001 && (
          <g opacity={envO}>
            <rect x={E.x} y={E.y} width={E.w} height={E.h} rx="12" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="8 6" />
            <T x={E.x + 14} y={E.y + E.h / 2 + 7} w={900} anchor="start">IPsec</T>
          </g>
        )}
        <T x={L.carry[0]} y={L.carry[1]} w={800} anchor={L.carry[2]} o={A.p('carrying', 0.4)}>{V.why?.carries || 'GRE: carries'}</T>
        <T x={L.protect[0]} y={L.protect[1]} w={800} anchor={L.protect[2]} o={A.p('protecting', 0.4)}>{V.why?.protects || 'IPsec: protects'}</T>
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
      {tk}
    </g>
  )
}

registerAnims({ 'sip-rtp': SipRtp, 'gre-wrap': GreWrap })
