'use client'
// Chapter 1.4 video scenes, file d: Part 2, the tickets and watching the network. Source of truth:
// docs/video-plans/network-plus-1-4.md (APPROVED v3), scenes P2-1, P2-5, P2-6, P2-7 and P2-14:
// - `two-tickets` (P2 open2 = visual.mode 'open', P2 final2 = visual.mode 'closing'): Dana's desk + two ticket cards
// - `snmp-ward` (P2 snmp): manager + agents, the MIB tree, polling on 161, the overnight-ward analogy, traps on 162,
//   community strings vs version 3, the Lab 13 pointer (phone restages as a two-actor MsgLadder from b3)
// - `syslog-sev` (P2 syslog): devices → syslog server on 514, the 0–7 severity ladder + mnemonic, reading
//   %LINK-3-UPDOWN, one failure seen by SNMP and syslog side by side, NTP-aligned logs
// - `ldap-sql` (P2 directory): a central directory, LDAP 389 / LDAPS 636 doors, the practice-management app login,
//   SQL Server 1433 and the "only the app server reaches the database" rule
// Shared drawings come from np-1-4.js (DoorGlyph, MsgLadder, LabStrip), np-1-3.js (Tube, KeyIcon, Person,
// ClockPill, LockBadge, walk), np-1-2.js (Glyph) and KIT (TicketCard, Device, Pill, Check, Arrow, XBadge, …).
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Tube, KeyIcon, Person, ClockPill, LockBadge } from '@/components/guide/lessonAnims/np-1-3'
import { DoorGlyph, MsgLadder, LabStrip } from '@/components/guide/lessonAnims/np-1-4'

const { Txt, Device, DevShape, Check, Arrow, Burst, XBadge, Qmark, Firewall, TicketCard, tint, clamp, mix, bump, typed } = KIT

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
// a thing shown in one beat that fades out when beat `end` starts
const until = (A, end, d = 0.4) => 1 - A.p('#' + end, d)
const pop = (A, k) => A.p(k, 0.4, 0, backOut)
const pulse = (A, k, dur = 0.9) => bump(A.since(k), dur)

function Mono({ x, y, s = 19, w = 700, fill = 'var(--text-primary)', anchor = 'start', o = 1, children }) {
  if (o <= 0.001) return null
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={anchor} opacity={o} fontFamily={MONO} style={{ whiteSpace: 'pre' }}>{children}</text>
}

// a small tag: rounded outline with text (left/centre/right anchored), optional colour
function Tag({ x, y, text, o = 1, s = 19, c = 'var(--text-primary)', fill = 'var(--surface)', anchor = 'middle', dash, tc, w: forceW }) {
  if (o <= 0.001) return null
  const w = forceW || Math.round(String(text).length * s * 0.56 + 26)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
  return (
    <g opacity={Math.min(1, o)}>
      <rect x={x0} y={y - s * 0.95} width={w} height={s * 1.55} rx={s * 0.5} fill={fill} stroke={c} strokeWidth="2" strokeDasharray={dash} />
      <Txt x={x0 + w / 2} y={y + s * 0.12} s={s} w={800} fill={tc || 'var(--text-primary)'}>{text}</Txt>
    </g>
  )
}

// a magnifying glass (clue / search)
function Magnifier({ x, y, r = 18, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="magnifier">
      <circle cx={x} cy={y} r={r} fill={tint('var(--accent-blue)', 10)} fillOpacity="0.35" stroke="var(--text-primary)" strokeWidth="3.5" />
      <line x1={x + r * 0.7} y1={y + r * 0.7} x2={x + r * 1.5} y2={y + r * 1.5} stroke="var(--text-primary)" strokeWidth="5" strokeLinecap="round" />
    </g>
  )
}

// a document with lines (a policy card's icon)
function DocIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round">
      <path d={`M ${x - 9} ${y - 12} L ${x + 4} ${y - 12} L ${x + 9} ${y - 7} L ${x + 9} ${y + 12} L ${x - 9} ${y + 12} Z`} />
      <path d={`M ${x - 5} ${y - 3} L ${x + 5} ${y - 3} M ${x - 5} ${y + 3} L ${x + 5} ${y + 3}`} strokeLinecap="round" />
    </g>
  )
}

// sound waves ")))" facing right (dir 1) or left (-1); k 0..1 animates the outer arcs
function Waves({ x, y, dir = 1, k = 0, c = 'var(--text-primary)', o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round">
      {[0, 1, 2].map(i => {
        const r = 8 + i * 8
        const a = 0.35 + 0.65 * clamp(1 - Math.abs(((k + i / 3) % 1) - 0.5) * 1.4)
        return <path key={i} d={`M ${x + dir * r * 0.5} ${y - r} A ${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * r * 0.5} ${y + r}`} opacity={a} />
      })}
    </g>
  )
}

// the dashed "door 1 ✓" / "door 2 ?" line inside a ticket (DoorGlyph + text, optional "#?" plate)
function DoorNote({ x, y, text, o = 1, amber, plate, plateO = 0, s = 19, glow = 0 }) {
  if (o <= 0.001) return null
  const tw = String(text).length * s * 0.56
  return (
    <g opacity={Math.min(1, o)}>
      {glow > 0.001 && <rect x={x - 22} y={y - 24} width={tw + 54 + (plate ? 60 : 0)} height="40" rx="10" fill="var(--warning)" opacity={0.3 * glow} />}
      <DoorGlyph x={x} y={y - 6} w={18} h={28} swing={amber ? 0 : 0.6} />
      <Txt x={x + 18} y={y + 1} s={s} w={800} anchor="start" fill={amber ? 'var(--warning)' : 'var(--text-primary)'}>{text}</Txt>
      {plate && plateO > 0.001 && (
        <g opacity={plateO}>
          <rect x={x + 26 + tw} y={y - 19} width="44" height="26" rx="6" fill={tint('var(--warning)', 18)} stroke="var(--warning)" strokeWidth="2" />
          <Mono x={x + 48 + tw} y={y + 1} s={19} w={900} anchor="middle" fill="var(--warning)">{plate}</Mono>
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// two-tickets (open2 + final2)
// ====================================================================================================================
const TT = P => (P
  ? { strip: [24, 28, 492, 70], person: [56, 70], card: [84, 40, 240, 48], cardText: [122, 72], live: [384, 67], mag: [462, 60],
    tk: [[40, 118, 460, 262], [40, 398, 460, 252]], icy: 152, doorY: n => (n ? 220 : 228) }
  : { strip: [40, 36, 880, 70], person: [80, 78], card: [360, 48, 262, 46], cardText: [404, 78], live: [672, 75], mag: [318, 64],
    tk: [[60, 140, 390, 360], [510, 140, 390, 360]], icy: 200, doorY: () => 312 })

function DeskStrip({ P, L, glow = 0, liveO = 0, liveS = 1, clueO = 0, policy, live, o = 1 }) {
  if (o <= 0.001) return null
  const [x, y, w, h] = L.strip
  const [cx, cy, cw, ch] = L.card
  return (
    <g opacity={o} data-obj="desk">
      {glow > 0.001 && <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx="18" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x={x} y={y} width={w} height={h} rx="14" fill={tint('var(--text-secondary)', 8)} stroke="var(--border)" strokeWidth="2" />
      <Person x={L.person[0]} y={L.person[1]} />
      {!P && <Txt x={108} y={78} s={20} w={800} anchor="start" fill="var(--text-secondary)">{'Dana’s desk'}</Txt>}
      <rect x={cx} y={cy} width={cw} height={ch} rx="9" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      <DocIcon x={cx + 20} y={cy + ch / 2} />
      <Txt x={L.cardText[0]} y={L.cardText[1]} s={P ? 19 : 20} w={800} anchor="start">{policy}</Txt>
      {liveO > 0.001 && (
        <g transform={`translate(${L.live[0]} ${L.live[1]}) scale(${liveS}) translate(${-L.live[0]} ${-L.live[1]})`}>
          <Tag x={L.live[0]} y={L.live[1]} text={`● ${live}`} o={liveO} c="var(--success)" fill={tint('var(--success)', 16)} />
        </g>
      )}
      <Magnifier x={L.mag[0]} y={L.mag[1]} o={clueO} />
    </g>
  )
}

// inner geometry of the two ticket cards (local coordinates), open and closing layouts
function tkGeo(P, closing) {
  if (!closing) return P
    ? { t1: { timerY: 100, icy: 166, x1: 92, x2: 368, ps: 2.0 },
      t2: { cloud: [72, 104], cs: 0.6, cloudLbl: [112, 111, 'start'], chip0: [72, 112], chip1: [72, 172], icy: 172, m0: 142, m1: 352, r: [392, 172], rs: 0.6, rLbl: [392, 144], upY: 134, keysY: 200 },
      doorY: [234, 236], door2X: 300 }
    : { t1: { timerY: 118, icy: 216, x1: 84, x2: 306, ps: 2.2 },
      t2: { cloud: [72, 128], cs: 0.75, cloudLbl: [124, 135, 'start'], chip0: [72, 140], chip1: [72, 224], icy: 224, m0: 142, m1: 290, r: [338, 224], rs: 0.7, rLbl: [338, 270], upY: 182, keysY: 272 },
      doorY: [320, 320], door2X: 206 }
  return P
    ? { t1: { icy: 124, x1: 92, x2: 368, ps: 1.8 },
      t2: { cloud: [72, 124], cs: 0.6, cloudLbl: [72, 166], icy: 124, m0: 132, m1: 380, r: [420, 124], rs: 0.6, rLbl: [420, 166], noPortY: 166 },
      lines: [196, 230] }
    : { t1: { icy: 128, x1: 84, x2: 306, ps: 2.0 },
      t2: { cloud: [72, 128], cs: 0.75, cloudLbl: [72, 176], icy: 128, m0: 130, m1: 290, r: [338, 128], rs: 0.7, rLbl: [338, 176], noPortY: 174 },
      lines: [212, 252] }
}

// ticket 1's picture: two desk phones and the call between them
function PhonesPic({ g, o = 1, phonesO, timerO = 0, timerText, waveK, bad = 0, strike = 0, healed }) {
  if (o <= 0.001) return null
  const { x1, x2, icy, ps } = g
  const ax0 = x1 + 22 * ps, ax1 = x2 - 22 * ps, mx = (x1 + x2) / 2
  const c = bad > 0.5 ? 'var(--error)' : 'var(--text-primary)'
  return (
    <g opacity={o}>
      {timerO > 0.001 && (
        <g opacity={timerO}>
          <Tag x={mx - 18} y={g.timerY} text={`📞 ${timerText}`} s={19} c="var(--text-secondary)" />
          <Check x={mx + 50} y={g.timerY - 6} s={0.75} />
        </g>
      )}
      <g opacity={phonesO}>
        <g transform={`translate(${x1} ${icy}) scale(${ps})`}><Glyph kind="deskphone" c="var(--text-primary)" /></g>
        <g transform={`translate(${x2} ${icy}) scale(${ps})`}><Glyph kind="deskphone" c="var(--text-primary)" /></g>
        <Arrow x1={ax0} y1={icy - 28} x2={ax1} y2={icy - 28} c={c} w={3} dash={healed ? undefined : '8 6'} />
        <Arrow x1={ax1} y1={icy + 28} x2={ax0} y2={icy + 28} c={c} w={3} dash={healed ? undefined : '8 6'} />
        <Waves x={mx - 16} y={icy} dir={1} k={waveK} c={c} />
        <Waves x={mx + 16} y={icy} dir={-1} k={waveK + 0.5} c={c} />
        {bad > 0.001 && <line x1={mx - 34} y1={icy + 22} x2={mx + 34} y2={icy - 22} stroke="var(--error)" strokeWidth="4.5" strokeLinecap="round" opacity={bad} />}
        {strike > 0.001 && [[mx - 52, icy - 28], [mx + 52, icy + 28]].map(([xx, yy]) => (
          <line key={yy} x1={xx - 10 * strike} y1={yy + 13 * strike} x2={xx + 10 * strike} y2={yy - 13 * strike} stroke="var(--error)" strokeWidth="4" strokeLinecap="round" />
        ))}
      </g>
    </g>
  )
}

// ticket 2's picture: the cloud, the tunnel, the clinic, the keys and the stuck chip (or, healed, ESP passing through)
function TunnelPic({ g, A, o = 1, tubeP, upO = 0, flow, keysP = 0, keysOk = 0, chipP = 0, chipO = 0, stopX = 0, empty, healed, espP = 0, noPortO = 0 }) {
  if (o <= 0.001) return null
  const { icy, m0, m1 } = g
  const meet = (m0 + m1) / 2
  const [cx, cy] = healed ? g.cloud : [mix(g.chip0[0], g.chip1[0], chipP), mix(g.chip0[1], g.chip1[1], chipP)]
  return (
    <g opacity={o}>
      <g transform={`translate(${g.cloud[0]} ${g.cloud[1]}) scale(${g.cs})`}><DevShape type="cloud" /></g>
      <Txt x={g.cloudLbl[0]} y={g.cloudLbl[1]} s={19} w={700} anchor={g.cloudLbl[2] || 'middle'} fill="var(--text-secondary)">Cloud</Txt>
      <g transform={`translate(${g.r[0]} ${g.r[1]}) scale(${g.rs})`}><DevShape type="router" /></g>
      <Txt x={g.rLbl[0]} y={g.rLbl[1]} s={19} w={700} anchor={g.rLbl[2] || 'middle'} fill="var(--text-secondary)">Clinic</Txt>
      <Tube pts={[[m0, icy], [m1, icy]]} p={tubeP} w={30} />
      {tubeP > 0.99 && (
        <line x1={m0 + 6} y1={icy} x2={m1 - 6} y2={icy} stroke={empty ? 'var(--text-secondary)' : 'var(--text-primary)'} strokeWidth="3" strokeDasharray="6 10"
          strokeDashoffset={A.reduced ? 0 : -flow * 40} opacity={empty ? 0.35 : 0.8} />
      )}
      {healed && (
        <g>
          <Tag x={mix(m0 + 30, m1 - 30, espP)} y={icy + 7} text="ESP" s={19} c="var(--text-primary)" />
          <Tag x={meet} y={g.noPortY} text="no port" o={noPortO} s={19} c="var(--warning)" />
        </g>
      )}
      {!healed && <Tag x={meet} y={g.upY} text="● UP" o={upO} c="var(--success)" fill={tint('var(--success)', 16)} />}
      {keysP > 0.001 && (
        <g>
          <KeyIcon x={mix(m0 + 6, meet - 18, keysP)} y={g.keysY} c="var(--text-primary)" />
          <g transform={`translate(${mix(m1 - 6, meet + 18, keysP)} ${g.keysY}) scale(-1 1)`}><KeyIcon x={0} y={0} c="var(--text-primary)" /></g>
          <Check x={meet + 54} y={g.keysY} s={0.72} o={keysOk} />
        </g>
      )}
      {!healed && chipO > 0.001 && (
        <g opacity={chipO} data-obj="chip">
          <rect x={cx - 58} y={cy - 26} width="116" height="52" rx="9" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <Txt x={cx} y={cy - 5} s={19} w={800}>booking DB</Txt>
          <Txt x={cx} y={cy + 18} s={19} w={700}>→ Records</Txt>
        </g>
      )}
      {!healed && <XBadge x={m0 - 4} y={icy - 30} s={0.8} o={stopX} />}
    </g>
  )
}

function TwoTickets({ A, P, scene }) {
  const V = scene.visual
  const t = A.t, b = A.b
  const L = TT(P)
  const closing = V.mode === 'closing'
  const tk = V.tickets
  const G = tkGeo(P, closing)

  if (!closing) {
    // ---------- open2 ----------
    const glow = bump(A.since('welcome'), 1.6)
    const liveO = A.p('live', 0.4)
    const liveS = 1 + 0.25 * bump(A.since('live'), 0.5)
    const clueO = A.p('clue', 0.4)
    const slotPulse = pulse(A, 't2', 1.0)
    const c1 = A.p('t1', 0.4), c2 = A.p('tunnel', 0.4)
    const whichS = 1 + 0.25 * pulse(A, 'which', 0.7)
    const fixPulse = pulse(A, 'fix', 1.2)
    const cards = [0, 1].map(i => {
      const [x, y, w, h] = L.tk[i]
      const shown = i === 0 ? c1 : c2
      const title = typed(tk[i].title, i === 0 ? A.p('t1', 1.0, 0.15) : A.p('tunnel', 1.0, 0.15))
      const dY = G.doorY[i], d2 = G.door2X
      return (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth={2.5 + 2 * slotPulse} strokeDasharray="10 8" opacity={(1 - shown) * (0.6 + 0.4 * slotPulse)} />
          {slotPulse > 0.001 && <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx="12" fill="var(--warning)" opacity={0.18 * slotPulse * (1 - shown)} />}
          {fixPulse > 0.001 && <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx="12" fill="var(--warning)" opacity={0.22 * fixPulse} />}
          <TicketCard x={x} y={y} w={w} h={h} o={shown} number={tk[i].number} lines={[title]} obj={`ticket ${i + 1}`} />
          {shown > 0.001 && (
            <g transform={`translate(${x} ${y})`} opacity={shown}>
              {i === 0
                ? <PhonesPic g={G.t1} phonesO={A.p('phones', 0.4)} timerO={A.p('connects', 0.4)} timerText={V.callTimer}
                  waveK={A.reduced || A.on('nobody') || b > 0 ? 0 : t * 0.9} bad={A.p('nobody', 0.4)} strike={A.p('direction', 0.4)} />
                : <TunnelPic g={G.t2} A={A} tubeP={A.p('tunnel', 0.7)} upO={A.p('up', 0.4)}
                  flow={A.on('all') ? 0 : (A.on('up') ? t : 0)} keysP={A.p('keys', 0.8, 0, easeInOut)} keysOk={A.p('keys', 0.3, 0.8)}
                  chipP={A.p('booking', 1.0, 0, easeInOut)} chipO={A.p('booking', 0.4)} stopX={A.p('nothing', 0.35)} empty={A.on('all')} />}
              <DoorNote x={P ? 34 : 36} y={dY} text={V.doors.first} o={A.p('door', 0.4)} />
              <g transform={`translate(${d2} ${dY}) scale(${whichS}) translate(${-d2} ${-dY})`}>
                <DoorNote x={d2} y={dY} text={i === 1 && A.on('number') ? 'door 2' : V.doors.second} amber o={A.p('second', 0.4)}
                  plate={i === 1 ? V.doors.noNumber : null} plateO={A.p('number', 0.4)} />
              </g>
            </g>
          )}
        </g>
      )
    })
    return (
      <g>
        <DeskStrip P={P} L={L} glow={glow} liveO={liveO} liveS={liveS} clueO={clueO} policy={V.desk.policy} live={V.desk.live} />
        {cards}
        <Burst x={L.mag[0]} y={L.mag[1]} s={A.since('clue')} r={22} reduced={A.reduced} />
      </g>
    )
  }

  // ---------- final2 (closing): both tickets CLOSED from frame 1 ----------
  const slide = A.p('loop', 1.0, 0, easeInOut)
  const shrink = A.p('habit', 0.7, 0, easeInOut)
  const glowFix = A.on('fixed') ? 0.45 + 0.55 * bump(A.since('fixed'), 1.2) : 0
  const homes = P ? L.tk : [[mix(60, 76, slide), 140, 390, 344], [mix(510, 494, slide), 140, 390, 344]]
  const doorLines = [
    [[tk[0].doors[0], 'phones'], [tk[0].doors[1], 'voices']],
    [[tk[1].doors[0], 'tunnel'], [tk[1].doors[1], 'esp']],
  ]
  const chipBox = i => (P ? [24 + i * 252, 40, 240, 56] : [100 + i * 400, 40, 360, 56])
  const tickets = [0, 1].map(i => {
    const [x, y, w, h] = homes[i]
    const [bx, by, bw, bh] = chipBox(i)
    const s = mix(1, bw / w, shrink)
    const tx = mix(x, bx, shrink), ty = mix(y, by, shrink)
    return (
      <g key={i}>
        <g opacity={1 - shrink}>
          <TicketCard x={tx} y={ty} s={s} w={w} h={h} number={tk[i].number} lines={[tk[i].title]} stamp={1} stampX={w - (P ? 92 : 112)} stampY={P ? 34 : h - 6} obj={`ticket ${i + 1}`} />
          <g transform={`translate(${tx} ${ty}) scale(${s})`}>
            {i === 0
              ? <PhonesPic g={G.t1} phonesO={1} waveK={A.reduced ? 0 : t * 0.9} healed />
              : <TunnelPic g={G.t2} A={A} tubeP={1} flow={t} healed espP={A.reduced ? 0.5 : (t * 0.3) % 1} noPortO={A.p('port', 0.4)} />}
            {doorLines[i].map(([text, cue], k) => (
              <DoorNote key={k} x={P ? 34 : 36} y={G.lines[k]} text={text} s={P ? 19 : 18} o={A.p(cue, 0.4)} glow={glowFix} />
            ))}
          </g>
        </g>
        {shrink > 0.001 && (
          <g opacity={shrink}>
            <rect x={bx} y={by} width={bw} height={bh} rx="12" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.5" />
            <rect x={bx} y={by} width="9" height={bh} rx="3" fill="var(--warning)" />
            <Txt x={bx + bw / 2 + 4} y={by + bh / 2 + 7} s={P ? 19 : 21} w={800}>{tk[i].chip}</Txt>
          </g>
        )}
      </g>
    )
  })
  // b1: "How many doors?" + five service chips; they appear scattered and gather under the pill on «rarely»
  const gather = A.p('rarely', 0.9, 0, easeInOut)
  const pillY = P ? 150 : 170
  const fs = P ? 19 : 22
  const chipW = txt => (P ? 220 : Math.round(txt.length * fs * 0.56 + 70))
  const grid = P
    ? [[150, 230], [390, 230], [150, 300], [390, 300], [270, 370]]
    : [[220, 262], [480, 262], [740, 262], [340, 352], [610, 352]]
  const scatter = P
    ? [[150, 260], [390, 220], [160, 350], [380, 320], [270, 430]]
    : [[190, 320], [500, 260], [760, 330], [320, 450], [640, 430]]
  return (
    <g>
      <DeskStrip P={P} L={L} liveO={1} policy={V.desk?.policy || 'Firewall policy v1'} live="LIVE" o={1 - shrink} />
      {tickets}
      <Tag x={P ? 270 : 480} y={pillY} text={V.pill} s={P ? 22 : 26} o={A.p('habit', 0.4, 0.3)} c="var(--text-primary)" fill={tint('var(--accent-blue)', 14)} />
      {V.chips.map(([text, cue], i) => {
        const o = A.p(cue, 0.4)
        if (o <= 0.001) return null
        const x = mix(scatter[i][0], grid[i][0], gather), y = mix(scatter[i][1], grid[i][1], gather)
        const w = chipW(text), hh = P ? 48 : 56
        const isEsp = cue === 'esp1'
        const po = A.p('number', 0.4)
        return (
          <g key={cue} opacity={o} transform={`translate(${x} ${y}) scale(${mix(0.8, 1, pop(A, cue))}) translate(${-x} ${-y})`}>
            <rect x={x - w / 2} y={y - hh / 2} width={w} height={hh} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
            <DoorGlyph x={x - w / 2 + 26} y={y} w={P ? 18 : 22} h={P ? 28 : 34} swing={0.6} />
            <Txt x={x - w / 2 + (P ? 44 : 50)} y={y + fs * 0.36} s={fs} w={800} anchor="start">{text}</Txt>
            {isEsp && po > 0.001 && (
              <g opacity={po}>
                <rect x={x + w / 2 - 6} y={y - 18} width="50" height="32" rx="7" fill={tint('var(--warning)', 18)} stroke="var(--warning)" strokeWidth="2" />
                <Mono x={x + w / 2 + 19} y={y + 5} s={20} w={900} anchor="middle" fill="var(--warning)">{V.noNumber}</Mono>
              </g>
            )}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// snmp-ward (P2 snmp)
// ====================================================================================================================
function UpsIcon({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="UPS">
      <rect x="-26" y="-24" width="52" height="48" rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      <rect x="-14" y="-10" width="26" height="16" rx="2" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
      <rect x="12" y="-5" width="4" height="6" fill="var(--text-primary)" />
      <rect x="-11" y="-7" width="15" height="10" fill="var(--success)" opacity="0.7" />
      <line x1="-14" y1="15" x2="14" y2="15" stroke="var(--text-secondary)" strokeWidth="2" />
    </g>
  )
}
function PrinterIcon({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="printer" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" strokeLinejoin="round">
      <rect x="-16" y="-26" width="32" height="16" />
      <rect x="-28" y="-12" width="56" height="28" rx="5" />
      <rect x="-16" y="8" width="32" height="18" />
      <circle cx="18" cy="-2" r="2.5" fill="var(--success)" stroke="none" />
    </g>
  )
}
function Wrench({ x, y, o = 1, strike = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="wrench">
      <g transform={`translate(${x} ${y}) rotate(-45)`} fill="none" stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M -22 -6 L 24 -6 L 24 6 L -22 6 Z" />
        <path d="M 24 -12 A 14 14 0 1 1 24 12 L 32 6 L 32 -6 Z" />
        <path d="M -22 -12 A 14 14 0 1 0 -22 12 L -30 6 L -30 -6 Z" />
      </g>
      {strike > 0.001 && <line x1={x - 34 * strike} y1={y - 34 * strike} x2={x + 34 * strike} y2={y + 34 * strike} stroke="var(--error)" strokeWidth="5" strokeLinecap="round" />}
    </g>
  )
}
// a hospital bed with a bedside monitor; spike 0..1 = the line jumps; blank = monitor dark; alarm = bell
function Bed({ x, y, mon, t, reduced, spike = 0, blank = 0, alarm = 0, chart = 0, o = 1 }) {
  if (o <= 0.001) return null
  const [mx, my] = mon
  const pts = []
  for (let i = 0; i <= 20; i++) {
    const k = i / 20
    const ph = (k * 2 + (reduced ? 0 : t * 0.8)) % 1
    const beat = ph > 0.45 && ph < 0.55 ? (ph < 0.5 ? -1 : 1) * (8 + 10 * spike) : 0
    pts.push(`${(mx - 24 + k * 48).toFixed(1)},${(my + beat * (1 - blank)).toFixed(1)}`)
  }
  return (
    <g opacity={o} data-obj="bed">
      <rect x={mx - 30} y={my - 20} width="60" height="40" rx="6" fill={blank > 0.5 ? 'var(--background)' : 'var(--surface)'} stroke="var(--text-secondary)" strokeWidth="2.5" />
      {blank < 0.99 && <polyline points={pts.join(' ')} fill="none" stroke={spike > 0.3 ? 'var(--warning)' : 'var(--success)'} strokeWidth="2.5" opacity={1 - blank} />}
      <line x1={mx} y1={my + 20} x2={mx} y2={y - 18} stroke="var(--text-secondary)" strokeWidth="2" />
      <rect x={x - 52} y={y - 14} width="104" height="28" rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      <rect x={x - 46} y={y - 10} width="26" height="16" rx="5" fill={tint('var(--text-secondary)', 40)} />
      <circle cx={x - 33} cy={y - 18} r="9" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <line x1={x - 52} y1={y + 14} x2={x - 52} y2={y + 26} stroke="var(--text-secondary)" strokeWidth="3" />
      <line x1={x + 52} y1={y + 14} x2={x + 52} y2={y + 26} stroke="var(--text-secondary)" strokeWidth="3" />
      {chart > 0.001 && (
        <g opacity={chart}>
          <rect x={x + 22} y={y - 34} width="24" height="30" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <path d={`M ${x + 27} ${y - 24} L ${x + 41} ${y - 24} M ${x + 27} ${y - 17} L ${x + 41} ${y - 17} M ${x + 27} ${y - 10} L ${x + 37} ${y - 10}`} stroke="var(--text-primary)" strokeWidth="2" />
        </g>
      )}
      {alarm > 0.001 && (
        <g opacity={Math.min(1, alarm)} transform={`translate(${mx + 44} ${my - 12}) rotate(${reduced ? 0 : 14 * Math.sin(t * 22)})`}>
          <Glyph kind="bell" c="var(--warning)" />
        </g>
      )}
    </g>
  )
}
// the nurses' station (the manager in the analogy)
function Station({ x, y, o = 1, label = 'Nurses’ station', P }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="station">
      <rect x={x - 40} y={y - 8} width="80" height="30" rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      <rect x={x - 18} y={y - 34} width="36" height="24" rx="3" fill={tint('var(--accent-blue)', 20)} stroke="var(--text-secondary)" strokeWidth="2.5" />
      {P
        ? <Txt x={x + 52} y={y + 14} s={19} w={800} anchor="start">{label}</Txt>
        : <Txt x={x} y={y + 52} s={20} w={800}>{label}</Txt>}
    </g>
  )
}
// a polyline arrow drawn to progress p
function PolyArrow({ pts, p = 1, c = 'var(--text-primary)', w = 3, dash }) {
  if (p <= 0.001) return null
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]))
  let left = clamp(p) * seg.reduce((a, d) => a + d, 0)
  const out = [pts[0]]
  for (let i = 0; i < seg.length; i++) {
    if (left >= seg[i]) { out.push(pts[i + 1]); left -= seg[i]; continue }
    const k = seg[i] ? left / seg[i] : 0
    out.push([mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)]); break
  }
  const n = out.length
  const [a, b2] = [out[n - 2], out[n - 1]]
  return (
    <g>
      <polyline points={out.slice(0, -1).map(q => q.join(',')).join(' ') + ` ${b2[0]},${b2[1]}`} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinejoin="round" strokeLinecap="round" />
      <Arrow x1={a[0]} y1={a[1]} x2={b2[0]} y2={b2[1]} c={c} w={w} />
    </g>
  )
}
// a speech bubble with "!" (a device speaking up); ok = ✓ on it
function SpeakBubble({ x, y, o = 1, ok = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="speech">
      <path d={`M ${x - 24} ${y - 18} L ${x + 24} ${y - 18} Q ${x + 30} ${y - 18} ${x + 30} ${y - 12} L ${x + 30} ${y + 8} Q ${x + 30} ${y + 14} ${x + 24} ${y + 14} L ${x - 6} ${y + 14} L ${x - 16} ${y + 26} L ${x - 14} ${y + 14} L ${x - 24} ${y + 14} Q ${x - 30} ${y + 14} ${x - 30} ${y + 8} L ${x - 30} ${y - 12} Q ${x - 30} ${y - 18} ${x - 24} ${y - 18} Z`}
        fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <Txt x={x} y={y + 6} s={22} w={900} fill="var(--warning)">!</Txt>
      <Check x={x + 34} y={y - 20} s={0.62} o={ok} />
    </g>
  )
}
// a small app window (MIB Browser)
function AppWindow({ x, y, w, h, title, o = 1, children }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj={title}>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <rect x={x} y={y} width={w} height="34" rx="10" fill={tint('var(--accent-purple)', 22)} />
      <line x1={x} y1={y + 34} x2={x + w} y2={y + 34} stroke="var(--text-primary)" strokeWidth="1.5" />
      <Txt x={x + 16} y={y + 24} s={19} w={800} anchor="start">{title}</Txt>
      {children}
    </g>
  )
}

function SnmpWard({ A, P, scene }) {
  const V = scene.visual
  const t = A.t, b = A.b, R = A.reduced
  return P ? <SnmpPhone A={A} V={V} t={t} b={b} R={R} /> : <SnmpDesk A={A} V={V} t={t} b={b} R={R} />
}

// the overnight ward (b4), shared by both layouts with its own geometry
function WardScene({ A, P, V, t, R, o }) {
  if (o <= 0.001) return null
  const W = P
    ? { box: [30, 372, 480, 280], beds: [[120, 610], [270, 610], [420, 610]], mons: [[120, 520], [270, 520], [420, 520]], walkY: 440, st: [100, 140],
      tagA: [355, 236], tagB: [355, 286], clock: [355, 336], wardLbl: [48, 400] }
    : { box: [420, 220, 500, 270], beds: [[510, 440], [670, 440], [830, 440]], mons: [[510, 360], [670, 360], [830, 360]], walkY: 278, st: [150, 300],
      tagA: [670, 110], tagB: [670, 162], clock: [250, 170], wardLbl: [440, 250] }
  const nurseO = A.p('nurse', 0.4)
  // the nurse walks from the station to bed 1, 2, 3 and back, one round ≈ 10 s, starting on «nurse»
  const ts = Math.max(0, A.since('nurse'))
  const xs = [W.st[0] + (P ? 60 : 70), W.beds[0][0], W.beds[1][0], W.beds[2][0]]
  const ph = R ? 0.3 : (ts / 10) % 1
  const leg = ph * 6
  const route = [0, 1, 2, 3, 2, 1, 0]
  const i0 = Math.floor(leg), k = easeInOut(clamp((leg - i0) * 1.6))
  const nx = mix(xs[route[i0]], xs[route[Math.min(i0 + 1, 6)]], k)
  const ny = P ? (route[i0] === 0 && k < 0.5 ? mix(W.st[1] + 70, W.walkY, 0) : W.walkY) : W.walkY
  const morph = A.p('mgr4', 0.5) * (1 - A.p('mgr4', 0.5, 2.6))
  const breaks = A.p('breaks', 0.4)
  return (
    <g opacity={o}>
      <rect x={W.box[0]} y={W.box[1]} width={W.box[2]} height={W.box[3]} rx="18" fill={tint('var(--text-secondary)', 5)} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="10 7" />
      <Txt x={W.wardLbl[0]} y={W.wardLbl[1]} s={19} w={800} anchor="start" fill="var(--text-secondary)">Overnight ward</Txt>
      <Station x={W.st[0]} y={W.st[1]} P={P} />
      {W.beds.map((bd, i) => (
        <Bed key={i} x={bd[0]} y={bd[1]} mon={W.mons[i]} t={t + i * 0.37} reduced={R}
          chart={i === 0 ? A.p('chart', 0.4) : 0} spike={i === 1 ? A.p('worse', 0.3) : 0}
          alarm={i === 1 ? A.p('alarm', 0.3) : 0} blank={i === 2 ? A.p('silent', 0.5) : 0} />
      ))}
      {nurseO > 0.001 && (
        <g opacity={nurseO}>
          <g opacity={1 - morph}><Person x={nx} y={ny} /></g>
          {morph > 0.001 && (
            <g opacity={morph}>
              <Device type="server" x={nx} y={ny + 4} s={0.55} />
              <Qmark x={nx + 30} y={ny - 24} s={0.7} />
            </g>
          )}
        </g>
      )}
      <Tag x={W.tagA[0]} y={W.tagA[1]} text={V.ward.mib.replace('=', 'chart =')} o={A.p('chart', 0.4) * (1 - breaks)} />
      <Tag x={W.tagB[0]} y={W.tagB[1]} text={V.ward.polling.replace('=', 'rounds =')} o={A.p('poll4', 0.4) * (1 - breaks)} />
      <ClockPill x={W.clock[0]} y={W.clock[1]} w={P ? 214 : 222} s={19} text={V.ward.round} o={A.p('round', 0.4)} pop={bump(A.since('round'), 0.5)} />
      <Tag x={W.tagA[0]} y={W.tagA[1]} text={V.ward.breaks} o={breaks} c="var(--warning)" />
      <Tag x={W.tagB[0]} y={W.tagB[1]} text={V.ward.silent} o={A.p('silent', 0.4)} c="var(--warning)" />
    </g>
  )
}

function SnmpDesk({ A, V, t, b, R }) {
  const MG = [150, 300]
  const DV = { sw: [790, 140], r1: [790, 300], ups: [790, 440], pr: [640, 440] }
  // stage opacities
  const wardO = b === 4 ? A.p('ward', 0.5) : 0
  const devO = b < 4 ? 1 : b === 4 ? 1 - A.p('ward', 0.5) : b === 5 ? A.p('fan', 0.5) : 1
  const dimSee = b === 0 ? 1 - 0.7 * A.p('see', 0.4) * (1 - A.p('everything', 0.4)) : 1
  // b3 dims the switch and UPS; b5–b6 bring the switch back; b7 drops them
  const swO = b === 3 ? 1 - 0.7 * A.p('#3', 0.4) : b >= 7 ? 1 - A.p('#7', 0.4) : 1
  const upsO = b < 3 ? 1 : b === 3 ? 1 - 0.7 * A.p('#3', 0.4) : b < 7 ? 0.3 : 0.3 * (1 - A.p('#7', 0.4))
  const prO = b === 1 ? A.p('printer', 0.4) : b === 2 ? until(A, 3, 0.01) * (1 - A.p('#2', 0.4)) : 0
  const mgrLbl = A.p('manager', 0.4)
  const lit = b === 0 ? A.p('central', 0.4) : 1
  const collect = b === 1 ? A.p('collects', 0.6) : b > 1 ? 0.5 : 0
  const lineO = (b <= 1 ? 0.35 + 0.5 * collect : b === 2 ? 0.12 * (1 - A.p('mib', 0.4)) : 0.3) * dimSee
  const badge = k => (b === 1 ? pop(A, k) : b === 2 ? 1 : b === 3 ? until(A, 4) * (1 - A.p('#3', 0.4)) : 0)
  // b2 MIB tree (folds into R1 on b3)
  const treeO = b === 2 ? A.p('mib', 0.4) : b === 3 ? 1 - A.p('#3', 0.5) : 0
  const treeS = b === 3 ? 1 - A.p('#3', 0.5) : 1
  const leaves = V.mib.leaves
  const leafY = [252, 318, 358, 398]
  // b3 polling lanes (fade in b4 on «ward»; return dimmed in b5–b6; gone in b7)
  const laneO = (b === 3 ? A.p('directions', 0.5) : b === 4 ? 1 - A.p('ward', 0.4) : 0)
  const pollO = b === 3 ? 1 : b === 4 ? 1 - A.p('ward', 0.4) : 0
  // b5–b6 trap path: switch → along the top → down into the manager
  const trapPath = [[732, 140], [150, 140], [150, 250]]
  const trapP = b === 6 ? A.p('sixtytwo', 1.0, 0, easeInOut) : 0
  const trapO = b === 5 || b === 6 ? 1 : b === 7 ? 1 - A.p('#7', 0.4) : 0
  const sumO = k => (b === 6 ? A.p(k, 0.4) : b === 7 ? 1 - A.p('security', 0.4) : 0)
  // b7 security
  const s7 = k => (b === 7 ? A.p(k, 0.4) : 0)
  const b8 = b >= 8
  const getP = b === 7 ? A.p('community', 1.2, 0, easeInOut) : 0
  const tubeP = b === 7 ? A.p('encryption', 0.7) : 0
  const userK = b === 7 ? A.p('usernames', 0.4) : 0
  const encK = b === 7 ? A.p('encryption', 0.4) : 0
  const ringStill = b === 7 ? bump(A.since('still'), 0.9) : 0
  const lab = V.lab
  return (
    <g>
      {/* manager → device lines */}
      {devO > 0.001 && b < 7 && ['sw', 'r1', 'ups'].map(k => (
        <line key={k} x1={MG[0] + 38} y1={MG[1]} x2={DV[k][0] - 58} y2={DV[k][1]} stroke="var(--text-secondary)" strokeWidth="2.5" opacity={lineO * devO * (k === 'r1' ? 1 : (b >= 3 ? 0.4 : 1))} strokeDasharray={collect > 0.5 && b === 1 && !R ? '8 8' : undefined} strokeDashoffset={-t * 30} />
      ))}
      {prO > 0.001 && <line x1={MG[0] + 30} y1={MG[1]} x2={DV.pr[0] - 40} y2={DV.pr[1]} stroke="var(--text-secondary)" strokeWidth="2.5" opacity={lineO * prO} />}
      {(b >= 7 && b <= 9) && <line x1={MG[0] + 30} y1={MG[1]} x2={DV.r1[0] - 34} y2={DV.r1[1]} stroke="var(--text-secondary)" strokeWidth="2.5" opacity={0.35} />}
      {/* manager */}
      <g opacity={devO}>
        <Device type="server" x={MG[0]} y={MG[1]} s={1.3} glow={b === 0 ? lit * (0.6 + 0.4 * bump(A.since('central'), 0.8)) : 0} glowColor="var(--accent-blue)" t={t} reduced={R} />
        <Txt x={MG[0]} y={MG[1] + 72} s={22} w={800} o={1 - mgrLbl}>{V.manager.name}</Txt>
        <Txt x={MG[0]} y={MG[1] + 72} s={22} w={800} o={mgrLbl}>{V.manager.role}</Txt>
      </g>
      {/* devices */}
      <g opacity={devO * dimSee}>
        <g opacity={swO}>
          <Device type="switch" x={DV.sw[0]} y={DV.sw[1]} s={0.92} glow={b === 6 ? A.p('ag6', 0.4) : 0} t={t} reduced={R} />
          <Txt x={856} y={DV.sw[1] + 8} s={22} w={800} anchor="start">{V.devices[0]}</Txt>
        </g>
        <Device type="router" x={DV.r1[0]} y={DV.r1[1]} s={1.1} />
        <Txt x={856} y={DV.r1[1] + 8} s={22} w={800} anchor="start">{V.devices[1]}</Txt>
        <UpsIcon x={DV.ups[0]} y={DV.ups[1]} s={1.2} o={upsO} />
        <Txt x={856} y={DV.ups[1] + 8} s={22} w={800} anchor="start" o={upsO}>{V.devices[2]}</Txt>
        <Txt x={DV.ups[0]} y={DV.ups[1] + 56} s={19} w={700} fill="var(--text-secondary)" o={upsO}>{V.upsSub}</Txt>
        <PrinterIcon x={DV.pr[0]} y={DV.pr[1]} s={1.15} o={prO} />
        <Txt x={DV.pr[0]} y={DV.pr[1] + 60} s={22} w={800} o={prO}>{V.printer}</Txt>
        {[['sw', 'switch'], ['r1', 'router'], ['ups', 'battery'], ['pr', 'printer']].map(([k, cue]) => (
          <Tag key={k} x={DV[k][0]} y={DV[k][1] - 50} text="agent" s={20} o={badge(cue) * (k === 'pr' ? prO : k === 'ups' ? upsO : 1) * (k === 'r1' && b === 2 ? 1 - A.p('#2', 0.3) : 1)} c="var(--accent-blue)" fill={tint('var(--accent-blue)', 14)} />
        ))}
      </g>
      {/* b0 labels, wrench */}
      <Wrench x={470} y={300} o={b === 0 ? A.p('fix', 0.3) * (1 - A.p('central', 0.4)) : 0} strike={A.p('fix', 0.4, 0.3)} />
      <Tag x={480} y={70} text={V.labels.snmp} s={20} o={b === 0 ? A.p('snmp', 0.4) : 0} c={A.on('first') ? 'var(--text-primary)' : 'var(--border)'} />
      {b === 0 && A.on('first') && <rect x={480 - 190} y={70 - 25} width="380" height="40" rx="14" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={A.p('first', 0.4)} />}
      <Tag x={480} y={116} text={V.labels.syslog} s={20} o={b === 0 ? A.p('syslog', 0.4) * (1 - 0.6 * A.p('first', 0.4)) : 0} c="var(--border)" />
      {/* b1 role tags */}
      {b === 1 && (
        <g>
          <Tag x={400} y={80} text={V.roles[0]} s={20} o={A.p('roles', 0.4)} dash={A.on('agent') ? undefined : '6 5'} c={A.on('agent') ? 'var(--accent-blue)' : 'var(--text-secondary)'} fill={A.on('agent') ? tint('var(--accent-blue)', 14) : 'var(--surface)'} />
          <Tag x={560} y={80} text={V.roles[1]} s={20} o={A.p('roles', 0.4)} dash={A.on('manager') ? undefined : '6 5'} c={A.on('manager') ? 'var(--text-primary)' : 'var(--text-secondary)'} />
        </g>
      )}
      {/* b2 MIB tree */}
      {treeO > 0.001 && (
        <g opacity={treeO} transform={`translate(790 300) scale(${treeS}) translate(-790 -300)`} data-obj="MIB tree">
          <path d="M 716 282 L 748 300 L 716 318 Z" fill="var(--surface)" stroke="var(--purple-text)" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x={456} y={180} width="262" height="240" rx="12" fill="var(--surface)" stroke="var(--purple-text)" strokeWidth="2.5" />
          <line x1={716} y1={284} x2={716} y2={316} stroke="var(--surface)" strokeWidth="4" />
          <rect x={472} y={192} width="82" height="36" rx="8" fill={tint('var(--accent-purple)', 18)} stroke="var(--purple-text)" strokeWidth="2.5" />
          <Txt x={513} y={217} s={20} w={900}>MIB</Txt>
          <Txt x={566} y={217} s={19} w={700} anchor="start" fill="var(--text-secondary)">{V.mib.owner}</Txt>
          <line x1={490} y1={228} x2={490} y2={228 + (leafY[3] - 6 - 228) * A.p('tree', 0.8)} stroke="var(--text-secondary)" strokeWidth="2.5" />
          {leaves.map(([txt, cue], i) => {
            const lo = A.p(cue, 0.4)
            return (
              <g key={cue} opacity={lo}>
                <line x1={490} y1={leafY[i] - 6} x2={508} y2={leafY[i] - 6} stroke="var(--text-secondary)" strokeWidth="2.5" />
                <Txt x={514} y={leafY[i]} s={22} w={800} anchor="start">{txt}</Txt>
              </g>
            )
          })}
          <Mono x={514} y={280} s={19} w={700} fill="var(--purple-text)">{typed(V.mib.oid, A.p('oid', 0.6))}</Mono>
        </g>
      )}
      {/* b3 polling lanes */}
      {laneO > 0.001 && (
        <g opacity={laneO}>
          <line x1={186} y1={262} x2={754} y2={262} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="4 8" opacity="0.5" />
          <line x1={186} y1={324} x2={754} y2={324} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="4 8" opacity="0.5" />
          <Txt x={200} y={250} s={19} w={800} anchor="start" fill="var(--text-secondary)">→ to the agent</Txt>
          <Txt x={740} y={312} s={19} w={800} anchor="end" fill="var(--text-secondary)" o={1 - A.p('answers', 0.3)}>to the manager ←</Txt>
        </g>
      )}
      {pollO > 0.001 && (
        <g opacity={pollO}>
          <Tag x={300} y={204} text={V.poll.lane} s={20} o={A.p('polling', 0.4)} c="var(--text-primary)" fill={tint('var(--accent-blue)', 14)} />
          <g opacity={A.p('asks', 0.3)}>
            <Arrow x1={186} y1={262} x2={754} y2={262} p={A.p('asks', 1.0, 0, easeInOut)} />
            <Txt x={470} y={250} s={20} w={800} mono o={A.p('asks', 0.4, 0.5)}>{V.poll.get}</Txt>
          </g>
          <g opacity={A.p('answers', 0.3)}>
            <Arrow x1={754} y1={324} x2={186} y2={324} p={A.p('answers', 1.0, 0, easeInOut)} />
            <Txt x={470} y={312} s={20} w={800} mono o={A.p('answers', 0.4, 0.5)}>{V.poll.value}</Txt>
          </g>
          <Tag x={920} y={232} anchor="end" text={V.poll.agent} s={19} o={A.p('sixtyone', 0.4)} c="var(--text-primary)" />
          <g opacity={A.p('set', 0.3)}>
            <PolyArrow pts={[[186, 386], [790, 386], [790, 340]]} p={A.p('set', 1.0, 0, easeInOut)} />
            <Txt x={470} y={374} s={20} w={800} mono o={A.p('set', 0.4, 0.5)}>{V.poll.set}</Txt>
          </g>
        </g>
      )}
      {/* b4 ward */}
      <WardScene A={A} P={false} V={V} t={t} R={R} o={wardO} />
      {/* b5 fan + question; b6 trap */}
      {trapO > 0.001 && (
        <g opacity={trapO}>
          {(() => {
            const fo = b === 5 ? A.p('fan', 0.4) : 1
            const spin = b === 5 && !R ? (A.on('fan') ? Math.max(0, 1 - A.since('fan') / 1.2) : 1) * t * 540 : 0
            return (
              <g opacity={fo}>
                <circle cx={858} cy={186} r="20" fill="var(--background)" stroke="var(--error)" strokeWidth="2.5" />
                <g transform={`translate(858 186) scale(0.95) rotate(${spin})`}><Glyph kind="fan" c="var(--error)" /></g>
              </g>
            )
          })()}
          <ClockPill x={640} y={70} w={168} s={20} text={V.fan.clock} o={b === 5 ? A.p('three', 0.4) : 1} />
          <Qmark x={470} y={140} s={b === 5 ? pop(A, 'starts') : 1} o={b === 5 ? A.p('starts', 0.3) : 1 - A.p('sixtytwo', 0.3)} />
          <Tag x={250} y={230} text={V.fan.chip} s={20} c="var(--warning)" o={b === 5 ? A.p('port', 0.4) : 1 - A.p('sixtytwo', 0.3)} />
          {b >= 6 && (
            <g>
              <PolyArrow pts={trapPath} p={trapP} c="var(--text-primary)" w={3.5} />
              <Txt x={450} y={124} s={20} w={800} o={A.p('sixtytwo', 0.4, 0.6)}>{V.trap.arrow}</Txt>
              <Tag x={640} y={196} text={V.trap.own} s={20} o={A.p('own', 0.4)} />
              <g opacity={A.p('trap', 0.4)} transform={`translate(450 196) scale(${mix(0.7, 1, pop(A, 'trap'))}) translate(-450 -196)`}>
                <rect x={400} y={172} width="100" height="46" rx="10" fill={tint('var(--warning)', 16)} stroke="var(--warning)" strokeWidth="2.5" />
                <Txt x={450} y={203} s={24} w={900}>{V.trap.word}</Txt>
              </g>
              <g opacity={A.p('al6', 0.4)} transform={`translate(300 140) rotate(${R ? 0 : 12 * Math.sin(Math.max(0, A.since('al6')) * 20) * Math.max(0, 1 - A.since('al6') / 1.5)})`}>
                <circle r="20" fill="var(--background)" stroke="var(--warning)" strokeWidth="2.5" />
                <g transform="scale(0.85)"><Glyph kind="bell" c="var(--warning)" /></g>
              </g>
              <g opacity={0.5 * A.p('nu6', 0.4)}>
                <Person x={400} y={262} />
                <ClockPill x={520} y={262} w={210} s={19} text={V.ward.round} />
              </g>
              <SpeakBubble x={872} y={88} o={A.p('speak', 0.4)} ok={A.p('idea', 0.4)} />
            </g>
          )}
        </g>
      )}
      {/* b6 summary rows */}
      {V.summary.map((txt, i) => (
        <Tag key={i} x={40} y={428 + i * 50} anchor="start" w={350} text={txt} s={20} o={sumO(i ? 'traps' : 'polls')} c="var(--text-primary)" />
      ))}
      {/* b7 security */}
      {b === 7 && (
        <g>
          <g opacity={s7('security')}>
            <LockBadge x={402} y={68} s={1.1} />
            <Txt x={426} y={75} s={22} w={900} anchor="start">Security</Txt>
          </g>
          <Tube pts={[[212, 300], [724, 300]]} p={tubeP} w={54} />
          <Arrow x1={186} y1={300} x2={754} y2={300} p={getP} />
          {getP > 0.001 && (
            <g>
              <Tag x={mix(240, 560, getP)} y={294} text={V.security.community} s={19} c="var(--text-primary)" o={1 - userK} />
              <Tag x={560} y={294} text={V.security.user} s={19} c="var(--success)" o={userK * (1 - encK)} />
              <Tag x={560} y={294} text={V.security.scrambled} w={170} s={19} c="var(--text-secondary)" tc="var(--text-secondary)" dash="5 4" o={encK} />
            </g>
          )}
          <g opacity={s7('plain') * (1 - A.p('encryption', 0.4))}>
            <Person x={455} y={384} />
            <Txt x={482} y={392} s={20} w={800} anchor="start" fill="var(--error-text)">reads: public</Txt>
          </g>
          {V.security.defaults.map((d, i) => <Tag key={d} x={40} y={428 + i * 46} anchor="start" text={d} s={20} o={s7('defaults') * (1 - 0.65 * encK)} c="var(--warning)" />)}
          <g opacity={s7('attackers')}>
            <Person x={90} y={156} />
            <Txt x={90} y={118} s={20} w={800}>attacker</Txt>
            <Arrow x1={120} y1={162} x2={760} y2={276} p={A.p('attackers', 1.0, 0, easeInOut)} />
            <Txt x={360} y={180} s={20} w={800} o={A.p('attackers', 0.4, 0.6) * (1 - 0.5 * encK)}>GET · community: public</Txt>
            <XBadge x={742} y={273} s={0.9} o={encK} tone="neutral" />
            {(() => {
              const k = A.p('attackers', 1.0, 1.1, easeInOut)
              if (k <= 0.001 || k >= 0.999) return null
              return <circle cx={mix(756, 124, k)} cy={mix(276, 162, k) + 14} r="8" fill="var(--error)" />
            })()}
            <Tag x={60} y={210} anchor="start" text="answered!" s={20} c="var(--error)" tc="var(--error-text)" o={A.p('attackers', 0.4, 2.0) * (1 - encK)} />
            <Tag x={60} y={210} anchor="start" text={V.security.refused} s={20} c="var(--text-secondary)" o={encK} />
          </g>
          <g opacity={s7('v3')} data-obj="v3 card">
            <rect x={600} y={52} width={320} height="150" rx="12" fill="var(--surface)" stroke="var(--success)" strokeWidth="2.5" />
            <Txt x={620} y={86} s={22} w={900} anchor="start">SNMP version 3</Txt>
            <Txt x={620} y={124} s={20} w={800} anchor="start" o={s7('usernames')}>{`✓ ${V.security.v3[0]}`}</Txt>
            <Txt x={620} y={160} s={20} w={800} anchor="start" o={s7('encryption')}>{`✓ ${V.security.v3[1]}`}</Txt>
          </g>
          <g opacity={s7('notice')}>
            <Tag x={690} y={346} text="UDP 161" s={20} c="var(--text-primary)" />
            <Tag x={300} y={346} text="UDP 162" s={20} c="var(--text-primary)" />
            {ringStill > 0.001 && [[690, 346], [300, 346]].map(([x, y]) => <rect key={x} x={x - 62} y={y - 27} width="124" height="42" rx="14" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={ringStill} />)}
          </g>
          <Tag x={640} y={480} text={V.security.pill} s={22} o={s7('ver7')} c="var(--text-primary)" fill={tint('var(--accent-blue)', 14)} />
        </g>
      )}
      {/* b8–b9 lab pointer */}
      {b8 && (
        <g opacity={b === 8 ? A.p('#8', 0.4) : 1}>
          <Arrow x1={186} y1={300} x2={754} y2={300} p={b === 8 ? A.p('mgr8', 1.0, 0, easeInOut) : 1} />
          <Txt x={470} y={288} s={20} w={800} mono o={b === 8 ? A.p('mgr8', 0.4, 0.6) : 1}>GET sysName</Txt>
          <AppWindow x={560} y={336} w={340} h={104} title="MIB Browser" o={b === 8 ? A.p('mgr8', 0.4) : 1}>
            <Mono x={580} y={402} s={20} w={800}>{typed(lab.result, b === 8 ? A.p('nm8', 0.7) : 1)}</Mono>
            <Tag x={884} y={426} anchor="end" text={lab.port} s={19} o={b === 8 ? A.p('l161', 0.4) : 1} c="var(--text-primary)" />
          </AppWindow>
          <LabStrip P={false} x={40} y={462} w={880} h={50} lab={lab.lab} text={lab.text} p={b === 8 ? A.p('thirteen', 0.8) : 1} o={b === 8 ? A.p('thirteen', 0.3) : 1} />
        </g>
      )}
    </g>
  )
}

function SnmpPhone({ A, V, t, b, R }) {
  const MG = [100, 140]
  const row = { sw: [84, 560], r1: [196, 560], pr: [308, 560], ups: [426, 560] }
  const starO = b <= 2 ? 1 : b === 3 ? 1 - A.p('#3', 0.5) : 0
  const dimSee = b === 0 ? 1 - 0.7 * A.p('see', 0.4) * (1 - A.p('everything', 0.4)) : 1
  const prO = b === 1 ? A.p('printer', 0.4) : b === 2 ? 1 - A.p('#2', 0.4) : 0
  const mgrLbl = A.p('manager', 0.4)
  const lit = b === 0 ? A.p('central', 0.4) : 1
  const collect = b === 1 ? A.p('collects', 0.6) : b > 1 ? 0.5 : 0
  const badge = k => (b === 1 ? pop(A, k) : b === 2 ? 1 : 0)
  // ladder (b3, b5–b8)
  const ladO = b === 3 ? A.p('#3', 0.5) : b === 4 ? 1 - A.p('ward', 0.4) : b === 5 ? A.p('fan', 0.5) : b >= 6 ? 1 : 0
  const wardO = b === 4 ? A.p('ward', 0.5) : b === 5 ? 1 - A.p('fan', 0.5) : 0
  const nameK = b === 5 ? A.p('fan', 0.4) : b === 7 ? 1 - A.p('#7', 0.4) : b === 6 ? 1 : 0
  const pollDim = b === 3 || b === 4 ? 1 : b === 5 || b === 6 ? 0.3 : 0
  const s7 = k => (b === 7 ? A.p(k, 0.4) : 0)
  const e7 = s7('encryption')
  const rows = []
  if (pollDim > 0) {
    rows.push({ label: V.poll.get, dir: 1, p: b === 3 ? A.p('asks', 1.0, 0, easeInOut) : 1, o: pollDim * (b === 3 ? A.p('asks', 0.3) : 1), port: 'UDP 161 · agent', portO: b === 3 ? A.p('sixtyone', 0.4) : 1, y: 200 })
    rows.push({ label: V.poll.value, dir: -1, p: b === 3 ? A.p('answers', 1.0, 0, easeInOut) : 1, o: pollDim * (b === 3 ? A.p('answers', 0.3) : 1), y: 268 })
    rows.push({ label: V.poll.set, dir: 1, p: b === 3 ? A.p('set', 1.0, 0, easeInOut) : 1, o: pollDim * (b === 3 ? A.p('set', 0.3) : 1), port: 'UDP 161', y: 330 })
  }
  if (b === 6) rows.push({ label: 'TRAP: fan failed', dir: -1, p: A.p('sixtytwo', 1.0, 0, easeInOut), o: A.p('sixtytwo', 0.3), port: 'UDP 162 · manager', y: 400 })
  if (b === 7) {
    rows.push({ label: 'GET', labelO: 0, dir: 1, p: A.p('community', 1.0, 0, easeInOut), o: A.p('community', 0.3), y: 200 })
  }
  if (b >= 8) rows.push({ label: 'GET sysName', dir: 1, p: b === 8 ? A.p('mgr8', 1.0, 0, easeInOut) : 1, o: b === 8 ? A.p('mgr8', 0.3) : 1, port: 'UDP 161', portO: b === 8 ? A.p('l161', 0.4) : 1, y: 200 })
  const lab = V.lab
  return (
    <g>
      {/* b0–b2: the manager and the device row */}
      {starO > 0.001 && (
        <g opacity={starO}>
          {['sw', 'r1', 'ups'].map(k => (
            <line key={k} x1={MG[0]} y1={MG[1] + 40} x2={row[k][0]} y2={row[k][1] - 40} stroke="var(--text-secondary)" strokeWidth="2.5" opacity={(0.3 + 0.5 * collect) * dimSee * (b === 2 ? 0.25 * (1 - A.p('mib', 0.4)) : 1)} />
          ))}
          {prO > 0.001 && <line x1={MG[0]} y1={MG[1] + 40} x2={row.pr[0]} y2={row.pr[1] - 40} stroke="var(--text-secondary)" strokeWidth="2.5" opacity={(0.3 + 0.5 * collect) * prO} />}
          <Device type="server" x={MG[0]} y={MG[1]} glow={b === 0 ? lit * (0.6 + 0.4 * bump(A.since('central'), 0.8)) : 0} glowColor="var(--accent-blue)" t={t} reduced={R} />
          <Txt x={MG[0] + 40} y={MG[1] + 7} s={20} w={800} anchor="start" o={1 - mgrLbl}>{V.manager.name}</Txt>
          <Txt x={MG[0] + 40} y={MG[1] + 7} s={20} w={800} anchor="start" o={mgrLbl}>{V.manager.role}</Txt>
          <g opacity={dimSee}>
            <Device type="switch" x={row.sw[0]} y={row.sw[1]} s={0.6} t={t} reduced={R} />
            <Device type="router" x={row.r1[0]} y={row.r1[1]} s={0.75} />
            <UpsIcon x={row.ups[0]} y={row.ups[1]} s={0.85} />
            <PrinterIcon x={row.pr[0]} y={row.pr[1]} s={0.85} o={prO} />
            {[['sw', V.devices[0]], ['r1', V.devices[1]], ['ups', V.devices[2]], ['pr', V.printer]].map(([k, n]) => (
              <Txt key={k} x={row[k][0]} y={row[k][1] + 52} s={19} w={800} o={k === 'pr' ? prO : 1}>{n}</Txt>
            ))}
            <Txt x={row.ups[0]} y={row.ups[1] + 74} s={19} w={700} fill="var(--text-secondary)">{V.upsSub}</Txt>
            {[['sw', 'switch'], ['r1', 'router'], ['ups', 'battery'], ['pr', 'printer']].map(([k, cue]) => (
              <Tag key={k} x={row[k][0]} y={row[k][1] - 44} text="agent" s={19} o={badge(cue) * (k === 'pr' ? prO : 1)} c="var(--accent-blue)" fill={tint('var(--accent-blue)', 14)} />
            ))}
          </g>
          <Wrench x={270} y={430} o={b === 0 ? A.p('fix', 0.3) * (1 - A.p('central', 0.4)) : 0} strike={A.p('fix', 0.4, 0.3)} />
          <Tag x={270} y={300} text={V.labels.snmp} s={20} o={b === 0 ? A.p('snmp', 0.4) : 0} c={A.on('first') ? 'var(--text-primary)' : 'var(--border)'} />
          {b === 0 && A.on('first') && <rect x={270 - 190} y={300 - 25} width="380" height="40" rx="14" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={A.p('first', 0.4)} />}
          <Tag x={270} y={350} text={V.labels.syslog} s={20} o={b === 0 ? A.p('syslog', 0.4) * (1 - 0.6 * A.p('first', 0.4)) : 0} c="var(--border)" />
          {b === 1 && (
            <g>
              <Tag x={190} y={300} text={V.roles[0]} s={20} o={A.p('roles', 0.4)} dash={A.on('agent') ? undefined : '6 5'} c={A.on('agent') ? 'var(--accent-blue)' : 'var(--text-secondary)'} fill={A.on('agent') ? tint('var(--accent-blue)', 14) : 'var(--surface)'} />
              <Tag x={350} y={300} text={V.roles[1]} s={20} o={A.p('roles', 0.4)} dash={A.on('manager') ? undefined : '6 5'} c={A.on('manager') ? 'var(--text-primary)' : 'var(--text-secondary)'} />
            </g>
          )}
          {b >= 2 && (
            <g opacity={A.p('mib', 0.4)} data-obj="MIB tree">
              <rect x={60} y={256} width="82" height="36" rx="8" fill={tint('var(--accent-purple)', 18)} stroke="var(--purple-text)" strokeWidth="2.5" />
              <Txt x={101} y={281} s={20} w={900}>MIB</Txt>
              <line x1={80} y1={292} x2={80} y2={292 + (476 - 292) * A.p('tree', 0.8)} stroke="var(--text-secondary)" strokeWidth="2.5" />
              <line x1={row.r1[0]} y1={476} x2={row.r1[0]} y2={516} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 5" opacity={A.p('tree', 0.4)} />
              <line x1={80} y1={476} x2={row.r1[0]} y2={476} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 5" opacity={A.p('tree', 0.4)} />
              {V.mib.leaves.map(([txt, cue], i) => {
                const ly = [326, 392, 428, 464][i] - 8
                return (
                  <g key={cue} opacity={A.p(cue, 0.4)}>
                    <line x1={80} y1={ly - 6} x2={98} y2={ly - 6} stroke="var(--text-secondary)" strokeWidth="2.5" />
                    <Txt x={106} y={ly} s={20} w={800} anchor="start">{txt}</Txt>
                  </g>
                )
              })}
              <Mono x={106} y={346} s={19} w={700} fill="var(--purple-text)">{typed(V.mib.oid, A.p('oid', 0.6))}</Mono>
            </g>
          )}
        </g>
      )}
      {/* b3+: the two-actor ladder */}
      {ladO > 0.001 && (
        <g opacity={ladO}>
          {b === 7 && <Tube pts={[[98, 192], [442, 192]]} p={A.p('encryption', 0.7)} w={56} />}
          <MsgLadder P xs={[90, 450]} top={200} t={t} reduced={R} actors={[{ name: '' }, { name: '' }]} rows={rows} lifeTo={b === 7 ? 236 : b >= 8 ? 240 : b >= 5 ? 424 : 440} />
          {rows.filter(r => r.port).map(r => {
            const po = (r.o ?? 1) * (r.portO ?? 1) * clamp((r.p ?? 1) * 1.5 - 0.5)
            return <Txt key={r.port + r.y} x={r.dir > 0 ? 438 : 102} y={r.y + 24} s={19} w={700} mono anchor={r.dir > 0 ? 'end' : 'start'} o={po}>{r.port}</Txt>
          })}
          {b === 7 && (() => {
            const cp = clamp(A.p('community', 1.0, 0, easeInOut) * 2 - 0.4) * A.p('community', 0.3)
            const u = A.p('usernames', 0.4), e = A.p('encryption', 0.4)
            return (
              <g>
                <Txt x={270} y={189} s={19} w={800} o={cp * (1 - u)}>{`GET · ${V.security.community}`}</Txt>
                <Txt x={270} y={189} s={19} w={800} fill="var(--success)" o={cp * u * (1 - e)}>{`GET · ${V.security.user}`}</Txt>
                <Txt x={270} y={189} s={19} w={800} fill="var(--text-secondary)" o={cp * e}>{V.security.scrambled}</Txt>
              </g>
            )
          })()}
          <Txt x={26} y={138} s={20} w={800} anchor="start">{V.manager.role}</Txt>
          <Txt x={512} y={138} s={20} w={800} anchor="end" o={1 - nameK}>R1</Txt>
          <Txt x={512} y={138} s={20} w={800} anchor="end" o={nameK}>Switch</Txt>
          {b === 3 && (
            <g opacity={A.p('directions', 0.4)}>
              <Tag x={270} y={152} text={A.on('polling') ? V.poll.lane : '2 directions'} s={19} c={A.on('polling') ? 'var(--text-primary)' : 'var(--text-secondary)'} fill={A.on('polling') ? tint('var(--accent-blue)', 14) : 'var(--surface)'} />
            </g>
          )}
          {(b === 5 || b === 6) && (
            <g>
              <g opacity={b === 5 ? A.p('fan', 0.4) : 1}>
                <circle cx={400} cy={96} r="20" fill="var(--background)" stroke="var(--error)" strokeWidth="2.5" />
                <g transform={`translate(400 96) scale(0.95) rotate(${b === 5 && !R ? Math.max(0, 1 - Math.max(0, A.since('fan')) / 1.2) * t * 540 : 0})`}><Glyph kind="fan" c="var(--error)" /></g>
              </g>
              <ClockPill x={270} y={470} w={168} s={20} text={V.fan.clock} o={b === 5 ? A.p('three', 0.4) : 1 - A.p('#6', 0.4)} />
              <Qmark x={270} y={400} s={b === 5 ? pop(A, 'starts') : 1} o={b === 5 ? A.p('starts', 0.3) : 1 - A.p('sixtytwo', 0.3)} />
              <Tag x={110} y={444} text={V.fan.chip} s={20} c="var(--warning)" o={b === 5 ? A.p('port', 0.4) : 1 - A.p('sixtytwo', 0.3)} />
            </g>
          )}
          {b === 6 && (
            <g>
              <Tag x={430} y={450} text={V.trap.own} s={19} o={A.p('own', 0.4)} />
              <g opacity={A.p('trap', 0.4)}>
                <rect x={380} y={474} width="100" height="46" rx="10" fill={tint('var(--warning)', 16)} stroke="var(--warning)" strokeWidth="2.5" />
                <Txt x={430} y={505} s={24} w={900}>{V.trap.word}</Txt>
              </g>
              <g opacity={A.p('al6', 0.4)} transform={`translate(380 400) rotate(${R ? 0 : 12 * Math.sin(Math.max(0, A.since('al6')) * 20) * Math.max(0, 1 - A.since('al6') / 1.5)})`}>
                <circle r="20" fill="var(--background)" stroke="var(--warning)" strokeWidth="2.5" />
                <g transform="scale(0.85)"><Glyph kind="bell" c="var(--warning)" /></g>
              </g>
              <g opacity={0.5 * A.p('nu6', 0.4)}>
                <Person x={50} y={498} />
                <ClockPill x={180} y={498} w={204} s={19} text={V.ward.round} />
              </g>
              <SpeakBubble x={470} y={84} o={A.p('speak', 0.4)} ok={A.p('idea', 0.4)} />
              {V.summary.map((txt, i) => <Tag key={i} x={270} y={568 + i * 48} w={330} text={txt} s={20} o={A.p(i ? 'traps' : 'polls', 0.4)} c="var(--text-primary)" />)}
            </g>
          )}
          {b === 7 && (
            <g>
              <g opacity={s7('v3')} data-obj="v3 card">
                <rect x={30} y={24} width={480} height="84" rx="12" fill="var(--surface)" stroke="var(--success)" strokeWidth="2.5" />
                <Txt x={50} y={56} s={21} w={900} anchor="start">SNMP version 3</Txt>
                <Txt x={50} y={90} s={20} w={800} anchor="start" o={s7('usernames')}>{`✓ ${V.security.v3[0]}`}</Txt>
                <Txt x={150} y={90} s={20} w={800} anchor="start" o={s7('encryption')}>{`✓ ${V.security.v3[1]}`}</Txt>
              </g>
              <g opacity={s7('security') * (1 - s7('v3'))}>
                <LockBadge x={210} y={60} s={1.1} />
                <Txt x={234} y={67} s={22} w={900} anchor="start">Security</Txt>
              </g>
              <g opacity={s7('plain') * (1 - A.p('encryption', 0.4))}>
                <Person x={200} y={262} />
                <Txt x={228} y={270} s={20} w={800} anchor="start" fill="var(--error-text)">reads: public</Txt>
              </g>
              <g opacity={s7('attackers')}>
                <Person x={46} y={330} />
                <Arrow x1={74} y1={330} x2={442} y2={330} p={A.p('attackers', 1.0, 0, easeInOut)} />
                <Txt x={262} y={318} s={19} w={800} o={A.p('attackers', 0.4, 0.6) * (1 - 0.5 * e7)}>GET · community: public</Txt>
                <XBadge x={430} y={330} s={0.8} o={e7} tone="neutral" />
                <g opacity={1 - e7}>
                  <Arrow x1={442} y1={370} x2={74} y2={370} c="var(--error)" dash="8 6" p={A.p('attackers', 0.9, 1.2, easeInOut)} />
                  <Txt x={262} y={358} s={19} w={800} fill="var(--error-text)" o={A.p('attackers', 0.4, 1.8)}>answered!</Txt>
                </g>
                <Txt x={262} y={366} s={19} w={800} fill="var(--text-secondary)" o={e7}>{V.security.refused}</Txt>
              </g>
              <g opacity={s7('notice')}>
                {[[400, 440, 'UDP 161'], [140, 440, 'UDP 162']].map(([x, y, txt]) => (
                  <g key={txt}>
                    <Tag x={x} y={y} text={txt} s={20} c="var(--text-primary)" />
                    {A.since('still') >= 0 && <rect x={x - 62} y={y - 27} width="124" height="42" rx="14" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={bump(A.since('still'), 0.9)} />}
                  </g>
                ))}
              </g>
              {V.security.defaults.map((d, i) => <Tag key={d} x={270} y={520 + i * 46} text={d} s={20} o={s7('defaults') * (1 - 0.65 * e7)} c="var(--warning)" />)}
              <Tag x={270} y={628} text={V.security.pill} s={20} o={s7('ver7')} c="var(--text-primary)" fill={tint('var(--accent-blue)', 14)} />
            </g>
          )}
          {b >= 8 && (
            <g>
              <AppWindow x={60} y={300} w={420} h={130} title="MIB Browser" o={b === 8 ? A.p('mgr8', 0.4) : 1}>
                <Mono x={84} y={380} s={20} w={800}>{typed(lab.result, b === 8 ? A.p('nm8', 0.7) : 1)}</Mono>
                <Tag x={460} y={412} anchor="end" text={lab.port} s={19} o={b === 8 ? A.p('l161', 0.4) : 1} c="var(--text-primary)" />
              </AppWindow>
              <LabStrip P x={24} y={592} w={492} h={52} lab={lab.lab} text={lab.text} p={b === 8 ? A.p('thirteen', 0.8) : 1} o={b === 8 ? A.p('thirteen', 0.3) : 1} />
            </g>
          )}
        </g>
      )}
      <WardScene A={A} P V={V} t={t} R={R} o={wardO} />
    </g>
  )
}

// ====================================================================================================================
// syslog-sev (P2 syslog)
// ====================================================================================================================
// a speech bubble with a tail pointing at (tx, ty)
function Bubble({ x, y, text, tx, ty, o = 1, s = 20, w: forceW }) {
  if (o <= 0.001) return null
  const w = forceW || Math.round(String(text).length * s * 0.56 + 28), h = s * 1.7
  const x0 = x - w / 2, y0 = y - h / 2
  const bx = clamp(tx, x0 + 14, x0 + w - 14)
  const up = ty < y0, side = !up && ty <= y0 + h ? (tx < x0 ? -1 : 1) : 0
  return (
    <g opacity={o} data-obj="bubble">
      {side === 0
        ? <path d={`M ${bx - 9} ${up ? y0 + 1 : y0 + h - 1} L ${tx} ${ty} L ${bx + 9} ${up ? y0 + 1 : y0 + h - 1}`} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
        : <path d={`M ${side < 0 ? x0 + 1 : x0 + w - 1} ${y - 8} L ${tx} ${ty} L ${side < 0 ? x0 + 1 : x0 + w - 1} ${y + 8}`} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />}
      <rect x={x0} y={y0} width={w} height={h} rx={h / 2} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      <Txt x={x} y={y + s * 0.36} s={s} w={800}>{text}</Txt>
    </g>
  )
}
function PowerIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--warning)" strokeWidth="3.5" strokeLinecap="round">
      <path d={`M ${x - 9} ${y - 8} A 13 13 0 1 0 ${x + 9} ${y - 8}`} />
      <line x1={x} y1={y - 16} x2={x} y2={y - 2} />
    </g>
  )
}
function ApIcon({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="access point">
      <rect x="-34" y="-12" width="68" height="26" rx="13" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      <g transform="translate(0 -26) scale(0.85)"><Glyph kind="wifi" c="var(--text-secondary)" /></g>
      <circle cx="0" cy="1" r="3" fill="var(--success)" />
    </g>
  )
}
function MobilePhone({ x, y, buzz = 0, t, R, o = 1 }) {
  if (o <= 0.001) return null
  const dx = buzz > 0 && !R ? 3 * Math.sin(t * 70) * buzz : 0
  return (
    <g opacity={o} data-obj="phone">
      <g transform={`translate(${x + dx} ${y})`}>
        <rect x="-15" y="-26" width="30" height="52" rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="3" />
        <rect x="-10" y="-19" width="20" height="32" rx="2" fill={buzz > 0 ? tint('var(--warning)', 40) : tint('var(--accent-blue)', 20)} />
        <circle cx="0" cy="19" r="2.5" fill="var(--text-primary)" />
      </g>
      {buzz > 0 && [-1, 1].map(sd => (
        <g key={sd} opacity={buzz} stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d={`M ${x + sd * 24} ${y - 12} Q ${x + sd * 30} ${y} ${x + sd * 24} ${y + 12}`} />
          <path d={`M ${x + sd * 32} ${y - 18} Q ${x + sd * 40} ${y} ${x + sd * 32} ${y + 18}`} />
        </g>
      ))}
    </g>
  )
}
// a dashboard: a small screen with a grid of port squares; bad = the port that turns red
function Dashboard({ x, y, bad = 0, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="dashboard">
      <rect x={x - 62} y={y - 36} width="124" height="72" rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      {Array.from({ length: 12 }, (_, i) => {
        const cx = x - 46 + (i % 6) * 18, cy = y - 18 + Math.floor(i / 6) * 22
        const isBad = i === 3
        return <rect key={i} x={cx - 6} y={cy - 6} width="13" height="13" rx="2" fill={isBad && bad > 0.5 ? 'var(--error)' : 'var(--success)'} opacity={isBad && bad > 0.5 ? 1 : 0.6} />
      })}
      <line x1={x - 14} y1={y + 36} x2={x - 22} y2={y + 46} stroke="var(--text-secondary)" strokeWidth="3" />
      <line x1={x + 14} y1={y + 36} x2={x + 22} y2={y + 46} stroke="var(--text-secondary)" strokeWidth="3" />
    </g>
  )
}
// a tiny clock face whose hand points at angle a (degrees)
function MiniClock({ x, y, a, o = 1, r = 11 }) {
  if (o <= 0.001) return null
  const rad = ((a - 90) * Math.PI) / 180
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <line x1={x} y1={y} x2={x + (r - 3) * Math.cos(rad)} y2={y + (r - 3) * Math.sin(rad)} stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  )
}

function SyslogSev({ A, P, scene }) {
  const V = scene.visual
  const t = A.t, b = A.b, R = A.reduced
  const sev = V.severities
  const MSG = V.message
  // ---------- stage opacities ----------
  const b0O = b === 0 ? 1 : b === 1 ? 1 - A.p('#1', 0.5) : 0
  const ladO = b === 1 ? A.p('severity', 0.5) : b === 2 || b === 3 ? 1 : b === 4 ? 1 - A.p('now', 0.4) : 0
  const splitO = b === 4 ? A.p('now', 0.5) : b === 5 ? 1 : 0
  const stripO = !P && (b === 1 || b === 2 || b === 3) ? (b === 1 ? A.p('#1', 0.5) : 1) * 0.5 : 0

  // ---------- b0: devices → syslog server ----------
  const D = P
    ? { sw: [100, 150], r1: [270, 150], fw: [440, 150], lblY: 204, buf: [352, 150], srv: [100, 430], srvLbl: [148, 426], door: [168, 460],
      bub: [[150, 262], [290, 306], [390, 350]], rows: [[60, 538], [60, 578], [60, 618]], rowW: 440, mag: [480, 610] }
    : { sw: [110, 140], r1: [110, 276], fw: [110, 420], lbl: true, buf: [196, 312], srv: [800, 180], srvLbl: [800, 112], door: [640, 186],
      bub: [[310, 120], [330, 250], [310, 400]], rows: [[592, 318], [592, 360], [592, 402]], rowW: 330, mag: [892, 416] }
  const bubO = i => (b === 0 ? A.p(['interface', 'logged', 'blocked'][i], 0.4) : 0)
  const fly = b === 0 ? A.p('stored', 0.9, 0, easeInOut) : 1
  const devNames = V.devices
  const bufFill = b === 0 ? clamp(A.p('interface', 2.0) + A.p('logged', 2.0) + A.p('blocked', 2.0) + A.p('buffer', 1.0)) * (1 - A.p('wiped', 0.3)) : 0
  const wipeBlink = b === 0 && A.on('wiped') ? (R ? 1 : (Math.floor(A.since('wiped') * 4) % 2 === 0 ? 1 : 0.3)) * (1 - A.p('wiped', 0.5, 2.0)) : 0
  const centralO = b === 0 ? A.p('central', 0.5) : 1
  const devIcon = (k, x, y, s) => (k === 0
    ? <Device type="switch" x={x} y={y} s={s * 0.85} t={t} reduced={R} />
    : k === 1 ? <Device type="router" x={x} y={y} s={s} /> : <Firewall x={x} y={y} o={1} />)
  const stage0 = b0O > 0.001 && (
    <g opacity={b0O}>
      <Txt x={P ? 270 : 480} y={P ? 70 : 64} s={P ? 28 : 30} w={900} o={b === 0 ? A.p('syslog', 0.4) : 1}>Syslog</Txt>
      {/* device → server lines */}
      {[D.sw, D.r1, D.fw].map((p, i) => (
        <line key={i} x1={p[0] + (P ? 0 : 50)} y1={p[1] + (P ? 30 : 0)} x2={D.srv[0] - (P ? 0 : 40)} y2={D.srv[1] - (P ? 44 : 0)} stroke="var(--text-secondary)" strokeWidth="2.5" opacity={0.35 * centralO} strokeDasharray="8 8" strokeDashoffset={R ? 0 : -t * 30} />
      ))}
      {[D.sw, D.r1, D.fw].map((p, i) => (
        <g key={i}>
          {i === 2
            ? <g transform={`translate(${p[0]} ${p[1]}) scale(${P ? 0.8 : 1}) translate(${-p[0]} ${-p[1]})`}><Firewall x={p[0]} y={p[1]} /></g>
            : devIcon(i, p[0], p[1], P ? 0.8 : 1)}
          <Txt x={p[0]} y={P ? D.lblY : p[1] + (i === 2 ? 50 : 46)} s={P ? 19 : 20} w={800}>{devNames[i]}</Txt>
        </g>
      ))}
      {/* the buffer inside R1 */}
      <g data-obj="buffer">
        <rect x={D.buf[0] - 30} y={D.buf[1] - 13} width="60" height="26" rx="5" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" opacity={b === 0 ? A.p('buffer', 0.4) : 1} />
        <rect x={D.buf[0] - 27} y={D.buf[1] - 10} width={54 * bufFill} height="20" rx="3" fill="var(--accent-blue)" opacity={0.55 * (b === 0 ? A.p('buffer', 0.4) : 1)} />
        <Txt x={D.buf[0] + (P ? 0 : 42)} y={P ? D.buf[1] + 38 : D.buf[1] + 7} s={19} w={700} anchor={P ? 'middle' : 'start'} fill="var(--text-secondary)" o={b === 0 ? A.p('buffer', 0.4) : 1}>buffer</Txt>
        <PowerIcon x={D.buf[0] + (P ? 44 : 0)} y={P ? D.buf[1] - 28 : D.buf[1] + 36} o={wipeBlink} />
      </g>
      {/* server + door + table */}
      <g>
        <Device type="server" x={D.srv[0]} y={D.srv[1]} s={P ? 1.1 : 1.3} glow={b === 0 ? bump(A.since('central'), 1.2) : 0} glowColor="var(--accent-blue)" t={t} reduced={R} />
        <Txt x={D.srvLbl[0]} y={D.srvLbl[1]} s={P ? 20 : 22} w={800} anchor={P ? 'start' : 'middle'}>{V.server.name}</Txt>
        <DoorNote x={D.door[0]} y={D.door[1]} text={V.server.door} o={b === 0 ? A.p('fourteen', 0.4) : 1} s={20} />
        <rect x={D.rows[0][0] - 12} y={D.rows[0][1] - 30} width={D.rowW} height={P ? 124 : 128} rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" opacity={b === 0 ? A.p('stored', 0.4) : 1} />
      </g>
      {V.bubbles.map((txt, i) => {
        const o = bubO(i)
        if (o <= 0.001 && fly < 0.001) return null
        const dev = [D.sw, D.r1, D.fw][i]
        const [bx, by] = D.bub[i]
        const [rx, ry] = D.rows[i]
        const w = Math.round(txt.length * 20 * 0.56 + 28)
        const fx = mix(bx, rx + w / 2 - 14, fly), fy = mix(by, ry - 6, fly)
        return (
          <g key={i}>
            <Bubble x={bx} y={by} text={txt} tx={P ? dev[0] + 10 : dev[0] + 44} ty={P ? dev[1] + 62 : dev[1] - 6} o={o * (1 - fly)} s={20} />
            {fly > 0.001 && (
              <g opacity={fly}>
                <Txt x={fx - w / 2 + 14} y={fy + 7} s={20} w={800} anchor="start">{`${devNames[i]}: ${txt}`}</Txt>
              </g>
            )}
          </g>
        )
      })}
      <Magnifier x={D.mag[0]} y={D.mag[1]} r={20} o={b === 0 ? A.p('searched', 0.4) : 0} />
    </g>
  )

  // ---------- b1–b3: the severity ladder ----------
  const L = P
    ? (b === 3 ? { x: 30, w: 480, top: 262, rh: 47, sub: false } : { x: 30, w: 480, top: 136, rh: 60, sub: true })
    : (b === 3 ? { x: 300, w: 360, top: 180, rh: 42, sub: false } : { x: 300, w: 360, top: 80, rh: 52.5, sub: true })
  // b3 slides from the b2 geometry to the b3 one on «print»
  const L2 = P ? { x: 30, w: 480, top: 136, rh: 60 } : { x: 300, w: 360, top: 80, rh: 52.5 }
  const mv = b === 3 ? A.p('print', 0.8, 0, easeInOut) : 0
  const top = b === 3 ? mix(L2.top, L.top, mv) : L.top
  const rh = b === 3 ? mix(L2.rh, L.rh, mv) : L.rh
  const subO = b === 3 ? 1 - mv : 1
  const nameS = P ? 22 : (rh < 46 ? 20 : 22)
  const wordX = P ? 340 : 690
  const wordO = b === 2 ? 1 : b === 3 ? 1 - A.p('print', 0.4) : 0
  const sentO = b === 2 ? A.p('sentence', 0.4) : b === 3 ? 1 - A.p('print', 0.4) : 0
  const glow3 = b === 3 ? A.p('three', 0.4) : 0
  const wake = b === 3 ? A.p('wake', 0.5) : 0, later = b === 3 ? A.p('later', 0.5) : 0
  const rowNameO = r => {
    if (b === 3) return 1
    if (b !== 1 && b !== 2) return 0
    const cue = r.cue
    if (b === 1) return r.n === 0 || r.n === 7 ? A.p(cue, 0.4) : 0
    return r.n === 0 || r.n === 7 ? 1 : A.p(cue, 0.35)
  }
  const ladder = ladO > 0.001 && (
    <g opacity={ladO}>
      {!P && (
        <g opacity={b === 1 ? A.p('lower', 0.4) : b === 2 ? 1 : 1 - A.p('print', 0.4)}>
          <Arrow x1={272} y1={470} x2={272} y2={96} />
          <Txt x={258} y={110} s={20} w={800} anchor="end">more serious</Txt>
        </g>
      )}
      {P && <Tag x={270} y={108} text={V.serious} s={20} o={b === 1 ? A.p('lower', 0.4) : b === 2 ? 1 : 1 - A.p('print', 0.4)} c="var(--text-primary)" />}
      {sev.map((r, i) => {
        const y = top + i * rh
        const nm = rowNameO(r)
        const numO = b === 1 ? A.p('seven', 0.3, i * 0.12) : 1
        const tintC = i <= 3 && wake > 0.001 ? 'var(--warning)' : i >= 5 && later > 0.001 ? 'var(--accent-blue)' : null
        const tintA = i <= 3 ? wake : i >= 5 ? later : 0
        const wo = A.p(r.wordCue, 0.3) * wordO
        const ini = A.p('sentence', 0.3, i * 0.12) * sentO
        const rest = typed(r.word.slice(1), A.p(r.wordCue, 0.35))
        return (
          <g key={r.n} data-obj={`severity ${r.n}`}>
            {glow3 > 0.001 && i === 3 && <rect x={L.x - 6} y={y - 3} width={L.w + 12} height={rh + 2} rx="10" fill="var(--warning)" opacity={0.35 * glow3} />}
            <rect x={L.x} y={y + 2} width={L.w} height={rh - 6} rx="8" fill={tintC ? tint(tintC, Math.round(10 + 18 * tintA)) : 'var(--surface)'} stroke="var(--border)" strokeWidth="1.5" />
            <rect x={L.x + 6} y={y + 7} width={P ? 40 : 44} height={rh - 16} rx="6" fill={tint('var(--text-secondary)', 18)} opacity={numO} />
            <Txt x={L.x + (P ? 26 : 28)} y={y + rh / 2 + 7} s={nameS} w={900} o={numO}>{r.n}</Txt>
            {wo > 0.001 && <rect x={L.x + 58} y={y + rh / 2 - (L.sub && r.sub && subO > 0.5 ? 20 : 14)} width={nameS * 0.72} height={nameS + 4} rx="4" fill="var(--warning)" opacity={0.45 * wo} />}
            <Txt x={L.x + 60} y={y + (r.sub && subO > 0.01 && L2 ? mix(rh / 2 + 7, rh / 2 - 1, subO) : rh / 2 + 7)} s={nameS} w={800} anchor="start" o={nm}>{r.name}</Txt>
            {r.sub && subO > 0.01 && <Txt x={L.x + 60} y={y + rh / 2 + 20} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={subO * (r.n === 0 ? (b === 1 ? A.p('unusable', 0.4) : 1) : (b === 1 ? A.p('asked', 0.4) : 1))}>{r.sub}</Txt>}
            {ini > 0.001 && (
              <g opacity={ini}>
                <rect x={wordX - 3} y={y + rh / 2 - nameS * 0.72} width={nameS * 0.8} height={nameS + 4} rx="4" fill="var(--warning)" opacity={0.22 + 0.3 * bump(A.since(r.wordCue), 0.8)} />
                <Txt x={wordX} y={y + rh / 2 + 7} s={nameS} w={900} anchor="start" fill="var(--warning)">{r.word[0]}<tspan fill="var(--text-primary)">{rest}</tspan></Txt>
              </g>
            )}
          </g>
        )
      })}
      {/* b2: a bar steps down the ladder as each level is named */}
      {b === 2 && (() => {
        const o = A.p('r0', 0.3) * (1 - A.p('sentence', 0.4))
        if (o <= 0.001) return null
        const pos = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7'].reduce((a, k) => a + A.p(k, 0.25, 0, easeInOut), 0)
        const y = top + pos * rh
        return <rect x={L.x - 4} y={y - 1} width={L.w + 8} height={rh - 2} rx="10" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={o} />
      })()}
      {/* wake / later brackets */}
      {[[0, 3, V.tints.wake, wake], [5, 7, V.tints.later, later]].map(([a, z, txt, o]) => o > 0.001 && (
        <g key={txt} opacity={o}>
          {P
            ? <Tag x={496} y={top + ((a + z + 1) / 2) * rh + 1} anchor="end" text={txt} s={20} c={a === 0 ? 'var(--warning)' : 'var(--accent-blue)'} />
            : <path d={`M ${L.x + L.w + 10} ${top + a * rh + 6} L ${L.x + L.w + 20} ${top + a * rh + 6} L ${L.x + L.w + 20} ${top + (z + 1) * rh - 6} L ${L.x + L.w + 10} ${top + (z + 1) * rh - 6}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />}
          {!P && <Txt x={L.x + L.w + 30} y={top + ((a + z + 1) / 2) * rh + 7} s={20} w={800} anchor="start">{txt}</Txt>}
        </g>
      ))}
    </g>
  )
  // phone: the wake / later tags go inside the rows' right end (no room beside the ladder)
  // ---------- b3: the message line ----------
  const msgO = b === 3 ? A.p('print', 0.4) : b === 4 ? 1 - A.p('now', 0.4) : 0
  const cw = 19 * 0.6
  const msg = msgO > 0.001 && (P
    ? (() => {
      const cw1 = 30 * 0.6, X = 40
      const sp = (i0, i1) => [X + i0 * cw1, X + i1 * cw1]
      const LINK = sp(1, 5), THREE = sp(6, 7), UPD = sp(8, 14)
      const labels = [
        [V.brackets[2][2], UPD, 112, 'updown'],
        [V.brackets[1][2], THREE, 146, 'three'],
        [V.brackets[0][2], LINK, 180, 'link'],
      ]
      return (
        <g opacity={msgO}>
          <rect x={28} y={40} width={484} height={210} rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" opacity={A.p('print', 0.4)} />
          <Mono x={X} y={80} s={30} w={800}>{typed(V.phoneMessage[0], A.p('look', 0.6))}</Mono>
          {labels.map(([txt, [x0, x1], y, cue]) => {
            const o = A.p(cue, 0.4)
            const cx = (x0 + x1) / 2
            return (
              <g key={cue} opacity={o}>
                <line x1={x0} y1={88} x2={x1} y2={88} stroke="var(--warning)" strokeWidth="3" />
                <line x1={cx} y1={90} x2={cx} y2={y - 18} stroke="var(--text-primary)" strokeWidth="2" />
                <Txt x={cx - 6} y={y} s={19} w={800} anchor="start">{txt}</Txt>
              </g>
            )
          })}
          <Mono x={X} y={214} s={19} w={700}>{typed(V.phoneMessage[1], A.p('look', 0.6, 0.5))}</Mono>
          <Mono x={X} y={238} s={19} w={700}>{typed(V.phoneMessage[2], A.p('look', 0.6, 0.9))}</Mono>
          <line x1={X} y1={244} x2={X + V.phoneMessage[2].length * cw * A.p('down', 0.5)} y2={244} stroke="var(--warning)" strokeWidth="3" />
        </g>
      )
    })()
    : (() => {
      const X = 40
      const sp = (i0, i1) => [X + i0 * cw, X + i1 * cw]
      const LINK = sp(1, 5), THREE = sp(6, 7), UPD = sp(8, 14)
      const di = MSG.indexOf('changed state to down')
      const DOWN = sp(di, di + 'changed state to down'.length)
      return (
        <g opacity={msgO}>
          <rect x={28} y={40} width={796} height={40} rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" opacity={A.p('print', 0.4)} />
          <Mono x={X} y={66} s={19} w={800}>{typed(MSG, A.p('look', 1.0))}</Mono>
          <line x1={DOWN[0]} y1={72} x2={mix(DOWN[0], DOWN[1], A.p('down', 0.5))} y2={72} stroke="var(--warning)" strokeWidth="3" />
          {[[LINK, 'link', V.brackets[0][1], 112, 'middle'], [THREE, 'three', V.brackets[1][1], 150, 'start'], [UPD, 'updown', V.brackets[2][1], 112, 'start']].map(([[x0, x1], cue, txt, y, an]) => {
            const o = A.p(cue, 0.4)
            const cx = (x0 + x1) / 2
            return (
              <g key={cue} opacity={o}>
                <line x1={x0} y1={76} x2={x1} y2={76} stroke="var(--warning)" strokeWidth="3" />
                <line x1={cx} y1={78} x2={cx} y2={y - 18} stroke="var(--text-primary)" strokeWidth="2" />
                <Txt x={an === 'middle' ? cx : cx - 8} y={y} s={20} w={800} anchor={an}>{txt}</Txt>
              </g>
            )
          })}
        </g>
      )
    })())

  // ---------- b4–b5: one failure, two protocols ----------
  const F = P
    ? { snmpBox: [24, 24, 492, 252], sysBox: [24, 384, 492, 214], hdrS: [44, 58, 'start'], hdrY: [170, 418, 'start'], capS: [44, 88, 'start'], capY: [170, 446, 'start'],
      clock: [400, 56], sw: [120, 318], ap: [420, 318], cut: [285, 318], horiz: true, apLbl: [420, 366],
      mgr: [72, 160], mgrLbl: [104, 166, 'start'], dash: [290, 176], phone: [446, 176], trap: [[112, 298], [80, 200]], trapLbl: [128, 252],
      srv: [70, 500], srvLbl: [70, 560], slog: [[112, 340], [76, 462]], slogLbl: [128, 372],
      strips: [[160, 478], [160, 514], [160, 550]], stripW: 352, timeX: 384, nameX: 196, ms: [496, 418], lab: [24, 608, 492, 40] }
    : { snmpBox: [40, 40, 340, 420], sysBox: [580, 40, 340, 420], hdrS: [210, 78, 'middle'], hdrY: [750, 78, 'middle'], capS: [210, 110, 'middle'], capY: [750, 110, 'middle'],
      clock: [480, 70], sw: [480, 190], ap: [480, 380], cut: [480, 286], horiz: false, apLbl: [480, 432],
      mgr: [140, 200], mgrLbl: [140, 262], dash: [170, 360], phone: [310, 360], trap: [[430, 190], [176, 190]], trapLbl: [300, 176],
      srv: [820, 200], srvLbl: [820, 262], slog: [[530, 190], [784, 190]], slogLbl: [652, 176],
      strips: [[592, 300], [592, 346], [592, 392]], stripW: 320, timeX: 812, nameX: 628, ms: [800, 440], lab: [40, 476, 880, 50] }
  const fails = b === 4 ? A.p('fails', 0.4) : 1
  const sp = k => (b === 4 ? A.p(k, 0.4) : 1)
  const ntp = b === 5 ? A.p('ntp', 1.0, 0, easeInOut) : 0
  const align = b === 5 ? A.p('lines', 0.8, 0, easeInOut) : 0
  const stripNames = V.failure.strips
  const offs = [0, 26, -18], ang = [0, 140, 260]
  const split = splitO > 0.001 && (
    <g opacity={splitO}>
      {[F.snmpBox, F.sysBox].map((bx, i) => (
        <rect key={i} x={bx[0]} y={bx[1]} width={bx[2]} height={bx[3]} rx="16" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" opacity={0.35 + 0.65 * bump(A.since('both'), 1.0)} strokeDasharray="10 8" />
      ))}
      <Txt x={F.hdrS[0]} y={F.hdrS[1]} s={P ? 24 : 26} w={900} anchor={F.hdrS[2]}>SNMP</Txt>
      <Txt x={F.hdrY[0]} y={F.hdrY[1]} s={P ? 24 : 26} w={900} anchor={F.hdrY[2]}>Syslog</Txt>
      <ClockPill x={F.clock[0]} y={F.clock[1]} w={P ? 160 : 168} s={20} text={V.failure.clock} o={sp('morning')} />
      {/* the one failure */}
      <g opacity={sp('examroom')}>
        <Device type="switch" x={F.sw[0]} y={F.sw[1]} s={0.85} t={t} reduced={R} />
        <ApIcon x={F.ap[0]} y={F.ap[1]} />
        <Txt x={F.apLbl[0]} y={F.apLbl[1]} s={P ? 19 : 20} w={800}>Exam-room AP</Txt>
        {F.horiz
          ? <g>
            <line x1={F.sw[0] + 48} y1={F.sw[1]} x2={F.cut[0] - 10 * fails} y2={F.sw[1]} stroke={fails > 0.5 ? 'var(--error)' : 'var(--text-secondary)'} strokeWidth="4" />
            <line x1={F.cut[0] + 10 * fails} y1={F.sw[1]} x2={F.ap[0] - 36} y2={F.sw[1]} stroke={fails > 0.5 ? 'var(--error)' : 'var(--text-secondary)'} strokeWidth="4" />
          </g>
          : <g>
            <line x1={F.sw[0]} y1={F.sw[1] + 20} x2={F.sw[0]} y2={F.cut[1] - 10 * fails} stroke={fails > 0.5 ? 'var(--error)' : 'var(--text-secondary)'} strokeWidth="4" />
            <line x1={F.sw[0]} y1={F.cut[1] + 10 * fails} x2={F.sw[0]} y2={F.ap[1] - 14} stroke={fails > 0.5 ? 'var(--error)' : 'var(--text-secondary)'} strokeWidth="4" />
          </g>}
        <XBadge x={F.cut[0]} y={F.cut[1]} s={0.8} o={b === 4 ? A.p('fails', 0.3) : 1} />
      </g>
      {/* SNMP side */}
      <Device type="server" x={F.mgr[0]} y={F.mgr[1]} s={P ? 0.9 : 1.1} t={t} reduced={R} />
      <Txt x={F.mgrLbl[0]} y={F.mgrLbl[1]} s={P ? 19 : 20} w={800} anchor={F.mgrLbl[2] || 'middle'}>Manager</Txt>
      <Dashboard x={F.dash[0]} y={F.dash[1]} bad={b === 4 ? A.p('red', 0.3) : 1} />
      <MobilePhone x={F.phone[0]} y={F.phone[1]} buzz={b === 4 ? (A.on('buzzes') ? Math.max(0, 1 - Math.max(0, A.since('buzzes') - 1.6) / 0.6) : 0) : 0} t={t} R={R} />
      <g opacity={sp('trap')}>
        <Arrow x1={F.trap[0][0]} y1={F.trap[0][1]} x2={F.trap[1][0]} y2={F.trap[1][1]} p={b === 4 ? A.p('trap', 0.8, 0, easeInOut) : 1} w={3.5} />
        <Txt x={F.trapLbl[0]} y={F.trapLbl[1]} s={P ? 19 : 20} w={800} anchor={P ? 'start' : 'middle'} mono>{`trap → ${V.failure.trap}`}</Txt>
      </g>
      {/* syslog side */}
      <Device type="server" x={F.srv[0]} y={F.srv[1]} s={P ? 0.9 : 1.1} t={t} reduced={R} />
      <Txt x={F.srvLbl[0]} y={F.srvLbl[1]} s={P ? 19 : 20} w={800}>{P ? 'Server' : 'Syslog server'}</Txt>
      <g opacity={sp('sl4')}>
        <Arrow x1={F.slog[0][0]} y1={F.slog[0][1]} x2={F.slog[1][0]} y2={F.slog[1][1]} p={b === 4 ? A.p('sl4', 0.8, 0, easeInOut) : 1} w={3.5} />
        <Txt x={F.slogLbl[0]} y={F.slogLbl[1]} s={P ? 19 : 20} w={800} anchor={P ? 'start' : 'middle'} mono>{`msg → ${V.failure.syslog}`}</Txt>
      </g>
      {/* log strips: the switch's line in b4; the firewall's and the AP's join in b5 */}
      {F.strips.map(([x, y], i) => {
        const o = i === 0 ? sp('sl4') : b === 5 ? A.p('ntp', 0.4) : 0
        if (o <= 0.001) return null
        const off = i === 0 ? 0 : offs[i] * (1 - align)
        const timeT = i === 0 && b === 4 ? typed(V.failure.stamp, A.p('stamped', 0.6)) : V.failure.stamp
        return (
          <g key={i} opacity={o}>
            <rect x={x} y={y - 17} width={F.stripW} height="34" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
            <MiniClock x={x + 18} y={y} a={i === 0 ? 0 : mix(ang[i], 0, ntp)} />
            <Txt x={F.nameX} y={y + 7} s={19} w={800} anchor="start">{stripNames[i]}</Txt>
            <Mono x={F.timeX + off} y={y + 7} s={P ? 20 : 19} w={800}>{timeT}</Mono>
          </g>
        )
      })}
      {b === 5 && align > 0.001 && <line x1={F.timeX - 4} y1={F.strips[0][1] - 24} x2={F.timeX - 4} y2={F.strips[2][1] + 24} stroke="var(--warning)" strokeWidth="2.5" strokeDasharray="5 5" opacity={align} />}
      {b === 5 && (
        <g>
          <g opacity={A.p('millisecond', 0.4)}>
            <Check x={P ? F.ms[0] - 130 : F.ms[0] - 50} y={F.ms[1] - 6} s={0.8} />
            <Txt x={P ? F.ms[0] : F.ms[0] - 28} y={F.ms[1] + 1} s={20} w={800} anchor={P ? 'end' : 'start'}>{V.ms}</Txt>
          </g>
          <Txt x={F.capS[0]} y={F.capS[1]} s={20} w={800} anchor={F.capS[2]} fill="var(--text-secondary)" o={A.p('state', 0.4)}>{V.captions[0]}</Txt>
          <Txt x={F.capY[0]} y={F.capY[1]} s={20} w={800} anchor={F.capY[2]} fill="var(--text-secondary)" o={A.p('happened', 0.4)}>{V.captions[1]}</Txt>
          {[[F.hdrS, 1], [F.hdrY, -1]].map(([h, d], i) => (
            <Check key={i} x={P ? h[0] + (d > 0 ? 92 : 100) : h[0] + 68} y={h[1] - 9} s={0.75} o={A.p('bt5', 0.4, i * 0.15)} />
          ))}
          <g opacity={A.p('thirteen', 0.3)}>
            <LabStrip P={P} x={F.lab[0]} y={F.lab[1]} w={F.lab[2]} h={F.lab[3]} lab={13} text={V.lab.text.replace(/^Lab 13 · /, '')} p={A.p('thirteen', 0.8)} />
          </g>
          {(() => {
            const o = A.p('sev5', 0.4)
            if (o <= 0.001) return null
            const x = P ? 450 : 820, y = P ? 628 : 501
            return (
              <g opacity={o}>
                <rect x={x - 50} y={y - 17} width="100" height="32" rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
                {/* the severity digit is coloured and underlined (a ring round it cut through the neighbouring characters) */}
                {(() => {
                  const chip = V.lab.chip, k = chip.indexOf('5'), cw = 19 * 0.6
                  const ux = x + (k + 0.5 - chip.length / 2) * cw
                  return (
                    <>
                      <Mono x={x} y={y + 6} s={19} w={800} anchor="middle">{chip.slice(0, k)}<tspan fill="var(--warning)">{chip[k]}</tspan>{chip.slice(k + 1)}</Mono>
                      <line x1={ux - 7} y1={y + 11} x2={ux + 7} y2={y + 11} stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" opacity={0.6 + 0.4 * bump(A.since('sev5'), 0.8)} />
                    </>
                  )
                })()}
              </g>
            )
          })()}
        </g>
      )}
    </g>
  )
  // a compact device strip on desktop while the ladder is up
  const strip = stripO > 0.001 && (
    <g opacity={stripO}>
      <Device type="switch" x={80} y={200} s={0.5} t={t} reduced={R} />
      <Device type="router" x={80} y={262} s={0.55} />
      <g transform="translate(80 324) scale(0.55) translate(-80 -324)"><Firewall x={80} y={324} /></g>
      <Device type="server" x={80} y={396} s={0.6} t={t} reduced={R} />
    </g>
  )
  return (
    <g>
      {stage0}
      {strip}
      {ladder}
      {msg}
      {split}
    </g>
  )
}

// ====================================================================================================================
// ldap-sql (P2 directory)
// ====================================================================================================================
function BookIcon({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="var(--surface)" stroke="var(--purple-text)" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M -16 -13 Q -8 -17 0 -12 Q 8 -17 16 -13 L 16 13 Q 8 9 0 14 Q -8 9 -16 13 Z" />
      <line x1="0" y1="-12" x2="0" y2="14" />
    </g>
  )
}
// a PC with a tiny user list (three person rows), for the "accounts on every computer" picture
function PcWithList({ x, y, s = 1, o = 1, flick = 1, strike = 0 }) {
  if (o <= 0.001) return null
  const lx = x + 34 * s, ly = y - 20 * s
  return (
    <g opacity={o} data-obj="pc">
      <g transform={`translate(${x} ${y}) scale(${0.7 * s})`}><DevShape type="pc" /></g>
      <g opacity={flick}>
        <rect x={lx} y={ly} width={34 * s} height={40 * s} rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
        {[0, 1, 2].map(i => (
          <g key={i}>
            <circle cx={lx + 8 * s} cy={ly + (9 + i * 11) * s} r={2.8 * s} fill="var(--text-primary)" />
            <line x1={lx + 14 * s} y1={ly + (9 + i * 11) * s} x2={lx + 28 * s} y2={ly + (9 + i * 11) * s} stroke="var(--text-primary)" strokeWidth="2" />
          </g>
        ))}
      </g>
      {strike > 0.001 && <line x1={lx - 4} y1={ly + 44 * s} x2={lx - 4 + (34 * s + 8) * strike} y2={ly + 44 * s - (48 * s) * strike} stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" opacity={flick > 0 ? 1 : 0} />}
    </g>
  )
}
// the directory: a building with a book on its roof and up to two doors (plate + name)
function DirectoryBuilding({ P, G, name2, nameO = 1, activeO = 0, doors, doorO, plateGlow, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="directory">
      <rect x={G.x0} y={G.y0} width={G.x1 - G.x0} height={G.y1 - G.y0} rx="16" fill={tint('var(--text-secondary)', 6)} stroke="var(--text-secondary)" strokeWidth="2.5" />
      <line x1={G.x0 + 12} y1={G.roof} x2={G.x1 - 12} y2={G.roof} stroke="var(--border)" strokeWidth="2" />
      <BookIcon x={G.book[0]} y={G.book[1]} s={1.1} />
      {P
        ? <g>
          <Txt x={G.nameX} y={G.nameY} s={20} w={800} anchor="start" o={nameO * (1 - activeO)}>Directory</Txt>
          <Txt x={G.nameX} y={G.nameY - 12} s={19} w={800} anchor="start" o={activeO}>Active</Txt>
          <Txt x={G.nameX} y={G.nameY + 12} s={19} w={800} anchor="start" o={activeO}>Directory</Txt>
        </g>
        : <g>
          <Txt x={G.nameX} y={G.nameY} s={22} w={800} anchor="start" o={nameO * (1 - activeO)}>Directory</Txt>
          <Txt x={G.nameX} y={G.nameY} s={22} w={800} anchor="start" o={activeO}>{name2}</Txt>
        </g>}
      {doors.map((d, i) => {
        const dO = doorO[i]
        if (dO <= 0.001) return null
        const y0 = G.roof + i * G.pitch
        const gl = plateGlow[i] || 0
        const plate = `${d.tr} ${d.port}`
        return (
          <g key={d.id} opacity={dO}>
            {gl > 0.001 && <rect x={G.x0 + 6} y={y0 + 4} width={G.x1 - G.x0 - 12} height={G.pitch - 8} rx="10" fill="var(--warning)" opacity={0.3 * gl} />}
            <DoorGlyph x={G.glyphX} y={y0 + G.pitch / 2} w={24} h={38} swing={0.4} />
            {P
              ? <g>
                <Mono x={506} y={y0 + 28} s={20} w={800} anchor="end">{plate}</Mono>
                <Txt x={506} y={y0 + 52} s={19} w={800} anchor="end">{d.name}</Txt>
              </g>
              : <g>
                <rect x={G.plateX - 7} y={y0 + 12} width={plate.length * 12 + 14} height="28" rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.5" />
                <Mono x={G.plateX} y={y0 + 33} s={20} w={800}>{plate}</Mono>
                <Txt x={G.plateX + plate.length * 12 + 20} y={y0 + 33} s={20} w={800} anchor="start">{d.name}</Txt>
              </g>}
          </g>
        )
      })}
    </g>
  )
}

function LdapSql({ A, P, scene }) {
  const V = scene.visual
  const t = A.t, b = A.b, R = A.reduced
  const G = P
    ? { x0: 370, x1: 516, y0: 140, roof: 206, pitch: 64, y1: 334, book: [394, 173], nameX: 416, nameY: 180, glyphX: 392 }
    : { x0: 640, x1: 920, y0: 40, roof: 104, pitch: 66, y1: 236, book: [670, 72], nameX: 696, nameY: 80, glyphX: 668, plateX: 700 }
  const door = i => [G.x0, G.roof + i * G.pitch + G.pitch / 2]
  // positions
  const L = P
    ? { pcs: [[56, 230], [176, 230], [296, 230], [56, 340], [176, 340], [296, 340]], pcS: 1.0,
      groups: [[443, 380], [443, 422], [443, 464]], nurse: [80, 170], app: [236, 330], appLbl: [['Practice-management', 236, 382], ['app', 236, 406]],
      q: [[230, 252], [230, 294], [230, 336]], eaves: [90, 446], pattern: [30, 470, 480, 168], rule: [30, 588, 480, 62],
      db: [236, 500], dbLbl: [286, 494, 'start'], dbDoor: [292, 530], listTag: [430, 456], grey: [30, 556, 300, 80],
      cloud: [476, 470], only: [236, 268], priv: [140, 440, 264, 132] }
    : { pcs: [[90, 170], [230, 170], [370, 170], [90, 310], [230, 310], [370, 310]], pcS: 1.5,
      groups: [[700, 278], [830, 278], [764, 322]], nurse: [120, 300], app: [400, 300], appLbl: [['Practice-management app', 400, 368]],
      q: [[520, 128], [520, 170], [520, 212]], eaves: [440, 282], pattern: [40, 330, 340, 140], rule: [40, 60, 330, 92],
      db: [780, 412], dbLbl: [780, 352, 'middle'], dbDoor: [744, 496], listTag: [780, 316], grey: [452, 392, 180, 104],
      cloud: [120, 470], only: [400, 228], priv: [600, 290, 320, 234] }
  // ---------- b0: the PCs and their own user lists ----------
  const pcO = b === 0 ? 1 - A.p('active', 0.6, 0.6) : 0
  const flick = b === 0 && A.on('accounts') && !A.on('each') && !R ? 0.55 + 0.45 * Math.abs(Math.sin(A.since('accounts') * 9)) : 1
  const fly = b === 0 ? A.p('active', 0.9, 0, easeInOut) : 1
  const dirO = b === 0 ? A.p('directory', 0.5) : 1
  const grpO = k => (b === 0 ? pop(A, k) : 1 - A.p('#1', 0.4))
  const belongs = b === 0 ? A.p('belongs', 0.6) * (1 - fly) : 0
  // ---------- b1–b2: questions to the doors ----------
  const qs = V.questions
  const qO = i => (b === 1 ? A.p(['exist', 'password', 'nurses'][i], 0.4) : b === 2 ? 1 : 0) * (b === 2 ? 1 : 1)
  const qP = i => (b === 1 ? A.p(['exist', 'password', 'nurses'][i], 0.8, 0, easeInOut) : 1)
  const eavesO = b === 1 ? A.p('encrypted', 0.4) : b === 2 ? 1 - A.p('tls', 0.4) : 0
  const capO = b === 2 ? A.p('tls', 0.5) : 0
  const patO = b === 2 ? A.p('pattern', 0.4) : b === 3 ? 1 - A.p('#3', 0.4) : 0
  // ---------- b3: the app login ----------
  const appO = b === 3 ? A.p('practicemanagement', 0.4) : b > 3 ? 1 : 0
  const nurseO = b === 3 ? A.p('nurse', 0.4) : b > 3 ? 1 : 0
  const ruleO3 = b === 3 ? A.p('rule', 0.4) : b === 4 ? 1 - A.p('#4', 0.4) : 0
  // ---------- b4–b5: the database ----------
  const dbO = b === 4 ? A.p('databases', 0.4) : b > 4 ? 1 : 0
  const greyO = b === 4 ? A.p('other', 0.4) : b === 5 ? 1 - A.p('#5', 0.4) : 0
  const s5 = k => (b === 5 ? A.p(k, 0.4) : 0)
  const doorO = [b === 0 ? 0 : b === 1 ? A.p('ldap', 0.4) : 1, b <= 1 ? 0 : b === 2 ? A.p('ldaps', 0.4) : 1]
  const plateGlow = [b === 1 ? bump(A.since('eightynine'), 1.0) : 0, b === 2 ? bump(A.since('thirtysix'), 1.0) : 0]
  const d0 = door(0), d1 = door(1)
  const tubeEnd = [d1[0] - 4, d1[1]]
  const appR = [L.app[0] + (P ? 34 : 40), L.app[1] - (P ? 4 : 8)]
  return (
    <g>
      {/* b0 */}
      {pcO > 0.001 && L.pcs.map(([x, y], i) => (
        <PcWithList key={i} x={x} y={y} s={L.pcS} o={pcO} flick={flick * (1 - fly)} strike={b === 0 && fly < 0.05 ? A.p('each', 0.4, i * 0.05) : 0} />
      ))}
      {b === 0 && fly > 0.001 && fly < 0.999 && L.pcs.map(([x, y], i) => {
        const fx = mix(x + 50 * L.pcS, G.book[0], fly), fy = mix(y, G.book[1], fly)
        return <rect key={i} x={fx - 10} y={fy - 12} width="20" height="24" rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" opacity={1 - fly * 0.6} />
      })}
      {belongs > 0.001 && L.pcs.map(([x, y], i) => {
        const g = L.groups[i % 2]
        return <line key={i} x1={x + 50 * L.pcS} y1={y} x2={g[0]} y2={g[1]} stroke="var(--text-secondary)" strokeWidth="1.5" opacity={0.6 * belongs} />
      })}
      {b <= 1 && (V.groups || []).map((txt, i) => [txt, i === 2 ? 'printer' : 'group']).map(([txt, k], i) => (
        <Tag key={txt} x={L.groups[i][0]} y={L.groups[i][1]} text={txt} s={P ? 19 : 20} o={grpO(k) * (i === 1 ? (b === 0 ? A.p('group', 0.4, 0.3) : 1) : 1)} c={i === 2 ? 'var(--text-secondary)' : 'var(--purple-text)'} />
      ))}
      {(b === 0 || b === 1) && (
        <g opacity={(b === 0 ? A.p('active', 0.4, 0.8) : 1 - A.p('ldap', 0.3))}>
          {[0, 1, 2].map(i => (
            <g key={i}>
              <circle cx={(G.x0 + G.x1) / 2 - 30} cy={G.roof + 24 + i * 26} r="5" fill="var(--text-primary)" />
              <line x1={(G.x0 + G.x1) / 2 - 18} y1={G.roof + 24 + i * 26} x2={(G.x0 + G.x1) / 2 + 40} y2={G.roof + 24 + i * 26} stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}
      <DirectoryBuilding P={P} G={G} name2={V.directory.label} nameO={dirO} activeO={b === 0 ? A.p('active', 0.4) : 1} doors={V.directory.doors} doorO={doorO} plateGlow={plateGlow} o={dirO} />
      {/* b1: question bubble + chips; b2: TLS capsule */}
      {(b === 1 || b === 2) && (
        <g opacity={b === 2 ? 1 - A.p('#3', 0.4) : 1}>
          <g opacity={b === 1 ? A.p('ask', 0.4) * (1 - A.p('exist', 0.4)) : 0}>
            <Qmark x={d0[0] - 30} y={d0[1] - 26} s={0.8} />
          </g>
          {capO > 0.001 && (
            <g opacity={capO}>
              <rect x={L.q[0][0] - 118} y={L.q[0][1] - 28} width="236" height={L.q[2][1] - L.q[0][1] + 56} rx="26" fill={tint('var(--success)', 10)} stroke="var(--success)" strokeWidth="3" />
              <LockBadge x={L.q[0][0] + 118} y={L.q[0][1] - 26} s={1} />
              <Txt x={L.q[0][0] - 106} y={L.q[2][1] + 52} s={P ? 19 : 20} w={800} anchor="start" fill="var(--text-secondary)">TLS</Txt>
              <Arrow x1={L.q[1][0] + 120} y1={L.q[1][1] + (P ? 20 : 10)} x2={d1[0] - 6} y2={d1[1]} c="var(--success)" w={3} p={A.p('tls', 0.7, 0.2)} />
            </g>
          )}
          {qs.map((q, i) => {
            const o = qO(i)
            if (o <= 0.001) return null
            const k = qP(i)
            const [x, y] = L.q[i]
            const sx = P ? 90 : 200, sy = P ? 420 : 300
            const red = i === 1 ? eavesO : 0
            const w = Math.round(q.length * 19 * 0.56 + 26)
            const cx = mix(sx, x, k), cy = mix(sy, y, k)
            return (
              <g key={q} opacity={o}>
                <rect x={cx - w / 2} y={cy - 17} width={w} height="32" rx="16" fill="var(--surface)" stroke={red > 0.5 ? 'var(--error)' : 'var(--text-primary)'} strokeWidth="2.2" />
                <Txt x={cx} y={cy + 6} s={19} w={800} fill={red > 0.5 ? 'var(--error-text)' : 'var(--text-primary)'}>{q}</Txt>
              </g>
            )
          })}
          <g opacity={eavesO}>
            <Person x={L.eaves[0]} y={L.eaves[1]} />
            <Txt x={L.eaves[0] + 26} y={L.eaves[1] + 8} s={P ? 19 : 20} w={800} anchor="start" fill="var(--error-text)">reads the password</Txt>
          </g>
        </g>
      )}
      {/* b2: pattern card */}
      {patO > 0.001 && (
        <g opacity={patO} data-obj="pattern card">
          <rect x={L.pattern[0]} y={L.pattern[1]} width={L.pattern[2]} height={L.pattern[3]} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.2" />
          <Txt x={L.pattern[0] + 20} y={L.pattern[1] + 36} s={22} w={900} anchor="start">{V.pattern.title}</Txt>
          <Mono x={L.pattern[0] + 20} y={L.pattern[1] + 80} s={20} w={800} o={b === 2 ? A.p('https', 0.4) : 1}>{V.pattern.rows[0]}</Mono>
          <Mono x={L.pattern[0] + 20} y={L.pattern[1] + 116} s={20} w={800} o={b === 2 ? A.p('port', 0.4) : 1}>{V.pattern.rows[1]}</Mono>
        </g>
      )}
      {/* b3+: nurse PC, app server */}
      {nurseO > 0.001 && (
        <g opacity={nurseO}>
          <Device type="pc" x={L.nurse[0]} y={L.nurse[1]} s={P ? 0.85 : 1.05} glow={b === 3 ? bump(A.since('nurse'), 1.2) : 0} label="Nurse" fs={P ? 19 : 20} />
        </g>
      )}
      {appO > 0.001 && (
        <g opacity={appO}>
          {b === 5 && <circle cx={L.app[0]} cy={L.app[1] - 2} r={P ? 40 : 50} fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={A.p('only', 0.4)} />}
          <Device type="server" x={L.app[0]} y={L.app[1]} s={P ? 0.85 : 1.05} glow={b === 4 ? A.p('business', 0.4) * (1 - A.p('list', 0.4, 1.0)) : 0} t={t} reduced={R} />
          {L.appLbl.map(([txt, x, y]) => <Txt key={txt} x={x} y={y} s={P ? 19 : 20} w={800}>{txt}</Txt>)}
        </g>
      )}
      {b === 3 && (
        <g>
          {(() => {
            const k = A.p('types', 0.9, 0, easeInOut)
            if (A.p('types', 0.3) <= 0.001) return null
            const [x0, y0] = [L.nurse[0] + (P ? 70 : 40), L.nurse[1] + (P ? 10 : 0)]
            const x = mix(x0, L.app[0] - (P ? 60 : 80), k), y = mix(y0, L.app[1] - (P ? 40 : 30), k)
            return <Tag x={x} y={y} text="password" s={19} o={A.p('types', 0.3) * (1 - A.p('asks', 0.4))} />
          })()}
          <Tube pts={[appR, tubeEnd]} p={A.p('asks', 0.7)} w={34} />
          {A.p('asks', 0.7) > 0.99 && <Arrow x1={appR[0] + 4} y1={appR[1]} x2={tubeEnd[0]} y2={tubeEnd[1]} w={3} />}
          {A.on('asks') && <Tag x={P ? 330 : tubeEnd[0] - 70} y={P ? 272 : tubeEnd[1] - 34} text=":636" s={19} o={A.p('asks', 0.4, 0.4)} />}
          {(() => {
            const go = A.p('groups', 0.9, 0, easeInOut), back = A.p('valid', 0.9, 0, easeInOut)
            const out = []
            if (A.p('groups', 0.3) > 0.001 && back < 0.999) out.push(<Tag key="g" x={P ? mix(200, 260, go) : mix(appR[0] + 50, tubeEnd[0] - 50, go)} y={P ? 226 : mix(appR[1], tubeEnd[1], go) - 2} text={V.app.chip} s={19} o={A.p('groups', 0.3) * (1 - back)} />)
            if (back > 0.001) {
              const x = P ? mix(330, 300, back) : mix(tubeEnd[0] - 70, appR[0] + 70, back), y = P ? 448 : mix(tubeEnd[1], appR[1], back) - 2
              out.push(<Tag key="v" x={x} y={y} text={V.app.reply} s={19} c="var(--success)" />)
              out.push(<Check key="c" x={x + (P ? 88 : 90)} y={y - 6} s={0.7} o={A.p('valid', 0.3, 0.9)} />)
            }
            return out
          })()}
        </g>
      )}
      {ruleO3 > 0.001 && (
        <g opacity={ruleO3} data-obj="rule card">
          <rect x={L.rule[0]} y={L.rule[1]} width={L.rule[2]} height={L.rule[3]} rx="12" fill={tint('var(--accent-blue)', 12)} stroke="var(--text-primary)" strokeWidth="2.2" />
          {P
            ? <Txt x={L.rule[0] + L.rule[2] / 2} y={L.rule[1] + 40} s={20} w={800}>{V.app.pill}</Txt>
            : <g>
              <Txt x={L.rule[0] + 18} y={L.rule[1] + 38} s={21} w={900} anchor="start">Apps: LDAPS 636,</Txt>
              <Txt x={L.rule[0] + 18} y={L.rule[1] + 70} s={21} w={800} anchor="start">never LDAP 389</Txt>
            </g>}
        </g>
      )}
      {/* b4–b5: the database */}
      {dbO > 0.001 && (
        <g opacity={dbO}>
          {b === 5 && (
            <g opacity={s5('private')} data-obj="private subnet">
              <rect x={L.priv[0]} y={L.priv[1]} width={L.priv[2]} height={L.priv[3]} rx="14" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="10 7" />
              <Txt x={L.priv[0] + 14} y={P ? L.priv[1] + L.priv[3] - 12 : L.priv[1] + 26} s={19} w={800} anchor="start" fill="var(--text-secondary)">{V.rule.subnet}</Txt>
            </g>
          )}
          <Device type="db" x={L.db[0]} y={L.db[1]} s={P ? 0.95 : 1.25} />
          <Txt x={L.dbLbl[0]} y={L.dbLbl[1]} s={P ? 20 : 22} w={800} anchor={L.dbLbl[2]} o={b === 4 ? A.p('sql', 0.4) : 1}>{V.db.label}</Txt>
          <DoorNote x={L.dbDoor[0]} y={L.dbDoor[1]} text={V.db.door} s={20} o={b === 4 ? A.p('thirtythree', 0.4) : 1} glow={b === 4 ? bump(A.since('thirtythree'), 1.0) : 0} />
          <Tag x={L.listTag[0]} y={L.listTag[1]} text={V.db.tag} s={19} o={b === 4 ? A.p('list', 0.4) : 1 - A.p('#5', 0.4)} c="var(--accent-blue)" />
        </g>
      )}
      {greyO > 0.001 && (
        <g opacity={greyO} data-obj="other databases">
          <rect x={L.grey[0]} y={L.grey[1]} width={L.grey[2]} height={L.grey[3]} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 5" />
          <Txt x={L.grey[0] + 14} y={L.grey[1] + (P ? 25 : 28)} s={20} w={800} anchor="start" fill="var(--text-secondary)">{V.db.other[0]}</Txt>
          <Txt x={L.grey[0] + 14} y={L.grey[1] + (P ? 48 : 56)} s={19} w={700} anchor="start" fill="var(--text-secondary)" o={b === 4 ? A.p('booking', 0.4) : 1}>{V.db.other[1]}</Txt>
          <Mono x={L.grey[0] + 14} y={L.grey[1] + (P ? 70 : 86)} s={19} w={800} fill="var(--text-secondary)">{typed(V.db.other[2], b === 4 ? A.p('p5432', 0.6) : 1)}</Mono>
        </g>
      )}
      {b === 5 && (() => {
        const dbL = [L.db[0] - (P ? 34 : 44), L.db[1]]
        const userPath = P ? [[L.nurse[0] - 30, L.nurse[1] + 50], [L.nurse[0] - 30, 500], [dbL[0] - 10, 500]] : [[150, 330], [190, 412], [dbL[0] - 14, 412]]
        const netPath = P ? [[L.cloud[0] - 42, L.cloud[1]], [L.db[0] + 30, L.cloud[1]], [L.db[0] + 30, L.db[1] - 34]] : [[L.cloud[0] + 50, L.cloud[1]], [dbL[0] - 14, L.cloud[1]], [dbL[0] - 14, L.db[1] + 30]]
        const appPath = P ? [[L.app[0], L.app[1] + 86], [L.db[0], L.db[1] - 38]] : [[L.app[0] + 44, L.app[1] + 16], [dbL[0] - 6, L.db[1] - 8]]
        return (
          <g>
            <g opacity={s5('users')}>
              <PolyArrow pts={userPath} p={A.p('users', 0.9, 0, easeInOut)} c="var(--text-secondary)" w={3} dash="9 7" />
              <XBadge x={P ? 110 : 578} y={userPath[2][1]} s={0.8} tone="neutral" o={A.p('users', 0.3, 0.9)} />
            </g>
            <g opacity={s5('application')}>
              <PolyArrow pts={appPath} p={A.p('application', 0.8, 0, easeInOut)} w={3.5} />
              <Check x={mix(appPath[0][0], appPath[1][0], 0.5) + (P ? 26 : 0)} y={mix(appPath[0][1], appPath[1][1], 0.5) - (P ? 0 : 26)} s={0.8} o={A.p('application', 0.3, 0.8)} />
            </g>
            <Tag x={L.only[0]} y={L.only[1]} text={V.rule.only} s={19} o={s5('allowed')} />
            <g opacity={s5('internet')}>
              <Device type="cloud" x={L.cloud[0]} y={L.cloud[1]} s={P ? 0.7 : 0.85} />
              <Txt x={L.cloud[0]} y={L.cloud[1] + (P ? 6 : 6)} s={19} w={800}>Internet</Txt>
              <PolyArrow pts={netPath} p={A.p('internet', 0.9, 0, easeInOut)} c="var(--text-secondary)" w={3} dash="9 7" />
              <XBadge x={P ? 416 : 578} y={netPath[1][1]} s={0.8} tone="neutral" o={A.p('internet', 0.3, 0.9)} />
            </g>
            <g opacity={s5('rule5')} data-obj="rule card">
              <rect x={L.rule[0]} y={L.rule[1]} width={L.rule[2]} height={L.rule[3]} rx="12" fill={tint('var(--accent-blue)', 12)} stroke="var(--text-primary)" strokeWidth="2.5" />
              <Txt x={L.rule[0] + 18} y={L.rule[1] + (P ? 28 : 38)} s={P ? 20 : 21} w={900} anchor="start">{typed(V.rule.lines[0], A.p('allow', 0.6))}</Txt>
              <Txt x={L.rule[0] + 18} y={L.rule[1] + (P ? 54 : 70)} s={P ? 19 : 20} w={800} anchor="start">{typed(V.rule.lines[1], A.p('app', 0.8))}</Txt>
            </g>
          </g>
        )
      })()}
    </g>
  )
}

registerAnims({
  'two-tickets': TwoTickets,
  'snmp-ward': SnmpWard,
  'syslog-sev': SyslogSev,
  'ldap-sql': LdapSql,
})
