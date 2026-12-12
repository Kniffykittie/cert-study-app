'use client'
// Chapter 1.4 video scenes, file c: Part 1, the everyday services. Source of truth: docs/video-plans/network-plus-1-4.md
// (APPROVED v3), sections P1-12 … P1-15:
// - `file-movers` (P1 file-transfer): four stages that dissolve into each other — A the FTP ladder (b0–b3b), B TFTP for
//   a booting phone (b4–b6), C SMB and the 443/445 door pair (b7–b8), D the comparison card (b9, the pin) — under a
//   tracker of four two-line chips that collects the protocols as they are taught
// - `web-mail` (P1 web-email): the browser and the booking server's two doors with the TLS bead tube and certificate
//   card (b0–b2), then the mail map (b3–b6) and the name-caveat card (b7)
// - `dora-ladder` (P1 dns-dhcp): the quiet-service strip, the DNS server's two doors (b0–b1), the DHCP ladder and DORA
//   (b2–b4), then the two-network sketch with the relay (b5)
// - `ntp-time` (P1 ntp): clocks that snap into sync, the strata pyramid, three reasons, and the laptop puzzle
// Shared drawings: MsgLadder, DoorBuilding, DoorGlyph, LabStrip (np-1-4.js); Tube, Spinner, Person, KeyIcon, LockBadge
// (np-1-3.js); Glyph, Appl (np-1-2.js); KIT.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph, Appl } from '@/components/guide/lessonAnims/np-1-2'
import { Tube, Spinner, Person, KeyIcon, LockBadge } from '@/components/guide/lessonAnims/np-1-3'
import { MsgLadder, DoorBuilding, DoorGlyph, doorGeo, LabStrip } from '@/components/guide/lessonAnims/np-1-4'

const { Txt, Device, Pill, Check, Arrow, Burst, Ring, XBadge, Qmark, Firewall, tint, clamp, mix, bump, shake, typed, along } = KIT

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const pw = (text, s = 19) => Math.round(String(text).length * s * 0.56 + 28)
// in on one cue, out on another (either may be undefined)
const io = (A, inK, outK, d = 0.4, dOut = 0.4) => (inK ? A.p(inK, d) : 1) * (outK ? 1 - A.p(outK, dOut) : 1)

// ---------- small drawings used only in this file ----------

// a coloured pill: text colour and stroke can differ from KIT Pill (red exposed password, amber trap, dim grey line)
function CPill({ x, y, text, s = 19, c = 'var(--text-primary)', tc = 'var(--text-primary)', fill = 'var(--surface)', anchor = 'middle', o = 1, w, mono, dash, sw = 2 }) {
  if (o <= 0.001 || !text) return null
  const width = w || (mono ? Math.round(String(text).length * s * 0.6 + 24) : pw(text, s))
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - width : x - width / 2
  return (
    <g opacity={Math.min(1, o)}>
      <rect x={x0} y={y - s * 0.95} width={width} height={s * 1.55} rx={s * 0.75} fill={fill} stroke={c} strokeWidth={sw} strokeDasharray={dash} />
      <Txt x={x0 + width / 2} y={y + s * 0.12} s={s} w={800} fill={tc} mono={mono}>{text}</Txt>
    </g>
  )
}

// a progress ring (the "halfway" ring)
function ProgressRing({ x, y, r, p, o = 1, label, s = 20 }) {
  if (o <= 0.001) return null
  const a = -Math.PI / 2 + 2 * Math.PI * clamp(p) * 0.999
  const large = p > 0.5 ? 1 : 0
  return (
    <g opacity={o} data-obj="progress ring">
      <circle cx={x} cy={y} r={r} fill="none" stroke="var(--border)" strokeWidth="12" />
      {p > 0.001 && <path d={`M ${x} ${y - r} A ${r} ${r} 0 ${large} 1 ${x + r * Math.cos(a)} ${y + r * Math.sin(a)}`} fill="none" stroke="var(--accent-blue)" strokeWidth="12" strokeLinecap="round" />}
      {label && <Txt x={x} y={y + r + 34} s={s} w={800}>{label}</Txt>}
    </g>
  )
}

// a document with a folded corner
function FileIcon({ x, y, s = 1, o = 1, c = 'var(--text-primary)', fill = 'var(--surface)' }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="file">
      <path d="M -12 -16 L 6 -16 L 13 -9 L 13 16 L -12 16 Z" fill={fill} stroke={c} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M 6 -16 L 6 -9 L 13 -9" fill="none" stroke={c} strokeWidth="2" />
      {[-3, 3, 9].map(dy => <line key={dy} x1="-7" y1={dy} x2="8" y2={dy} stroke={c} strokeWidth="1.8" opacity="0.6" />)}
    </g>
  )
}

// a postcard (anyone who handles it can read it)
function Postcard({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="postcard">
      <rect x="-18" y="-12" width="36" height="24" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.2" />
      <rect x="6" y="-8" width="8" height="9" fill="none" stroke="var(--text-primary)" strokeWidth="1.6" />
      <line x1="-13" y1="-2" x2="1" y2="-2" stroke="var(--text-primary)" strokeWidth="1.6" />
      <line x1="-13" y1="4" x2="1" y2="4" stroke="var(--text-primary)" strokeWidth="1.6" />
    </g>
  )
}

// an IP phone: KIT Appl with the deskphone glyph
const IpPhone = props => <Appl kind="deskphone" {...props} />

// a power / boot symbol
function BootIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" data-obj="boot">
      <circle r="13" fill="var(--surface)" />
      <path d="M -6 -5 A 8 8 0 1 0 6 -5" />
      <line x1="0" y1="-10" x2="0" y2="-1" />
    </g>
  )
}

// the tracker chip: name on line 1, port on line 2 (typed by portP); blank slots show a small door
function TrackChip({ x, y, w, h = 52, name, port, nameO = 0, portP = 0, portO = 1, slotO = 1, doorO = 0, glow = 0, dim = 0, s = 19 }) {
  if (slotO <= 0.001) return null
  const filled = nameO > 0.001
  return (
    <g opacity={slotO * (1 - 0.55 * dim)} data-obj={name ? `tracker ${name}` : 'tracker slot'}>
      {glow > 0.001 && <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx="14" fill="var(--warning)" opacity={0.35 * glow} />}
      <rect x={x} y={y} width={w} height={h} rx="10" fill={filled ? 'var(--surface)' : 'none'} stroke={filled ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={filled ? 2.5 : 2} strokeDasharray={filled ? undefined : '6 5'} />
      {doorO > 0.001 && <DoorGlyph x={x + w / 2} y={y + h / 2} w={16} h={26} o={doorO * (1 - nameO)} />}
      {filled && <Txt x={x + w / 2} y={y + 22 + 10 * (1 - portO)} s={s} w={900} o={nameO}>{name}</Txt>}
      {portP > 0.001 && <Txt x={x + w / 2} y={y + 44} s={s} w={700} o={portO}>{typed(port, portP)}</Txt>}
    </g>
  )
}

// ---------- file-movers ----------

const FT_STAGES = { A: ['files', 'quick'], B: ['quick', 'last'], C: ['last', 'here'], D: ['here', null] }

function ftGeo(P) {
  if (P) {
    return {
      ring: [270, 300, 62],
      trk: { x0: 24, w: 110, gap: 17.3, y: 36 },
      q: { y: 622, x: 270 },
      lad: { xs: [90, 450], headY: 140, lifeTo: 490 },
      rows: { control: 192, chip: 218, active: 304, names: 398, passive: 456 },
      lanes: [[152, 248], [258, 494]],
      fw: [152, 304], fwS: 0.55,
      cards: [[24, 200, 492, 118], [24, 330, 492, 118]],
      pill: [270, 530], door: [430, 527],
    }
  }
  return {
    ring: [480, 280, 64],
    trk: { x0: 470, w: 108, gap: 6, y: 36 },
    q: { y: 64, x: 40 },
    lad: { xs: [210, 800], headY: 132, lifeTo: 434 },
    rows: { control: 178, chip: 206, active: 306, names: 360, passive: 410 },
    lanes: [[148, 240], [252, 436]],
    fw: [292, 300], fwS: 0.62,
    cards: [[40, 254, 424, 180], [496, 254, 424, 180]],
    pill: [450, 484], door: [590, 480],
  }
}

function FileMovers({ A, P, scene }) {
  const v = scene.visual
  const b = A.b, t = A.t
  const G = ftGeo(P)
  const so = k => io(A, FT_STAGES[k][0], FT_STAGES[k][1], 0.5, 0.5)
  const sA = so('A'), sB = so('B'), sC = so('C'), sD = so('D')
  const W = P ? 540 : 960

  // halfway ring: drawn from the first frame, fills on «halfway», leaves as stage A dissolves in
  const ringO = 1 - A.p('files', 0.5)
  // tracker
  const trk = v.tracker
  const chipX = i => G.trk.x0 + i * (G.trk.w + G.trk.gap)
  const slotO = A.p('four', 0.4) * (1 - A.p('here', 0.6, 0.5))
  const doorO = A.p('list0', 0.4)
  const named = [A.p('ftp', 0.4), A.p('twentytwo', 0.4), A.p('tftp', 0.4), A.p('smb', 0.4)]
  const ported = [A.p('twentyone', 0.6), A.p('twentytwo', 0.6), A.p('sixtynine', 0.6), A.p('fortyfive', 0.6)]
  // b4 «protocol»: FTP then SFTP pulse and get "login" tags; b5 «ruling» they dim
  const pulse = [bump(A.since('fp'), 0.8), bump(A.since('fp') - 0.7, 0.8), bump(A.since('tftp'), 0.8), bump(A.since('smb'), 0.8)]
  const dimAB = A.p('ruling', 0.5) * (1 - A.p('last', 0.4))
  const loginTag = [A.p('fp', 0.35), A.p('fp', 0.35, 0.7)].map(x => x * (1 - A.p('last', 0.4)))
  const ch3Tags = [A.p('nologin', 0.35), A.p('encryption', 0.35)].map(x => x * (1 - A.p('last', 0.4)))
  const oldO = A.p('old', 0.35) * (1 - A.p('#2', 0.4)), oddO = A.p('odd', 0.35) * (1 - A.p('#2', 0.4))
  // stage D: the chips fly into the card's column headers (desktop) or row starts (phone)
  const fly = A.p('here', 0.8, 0, easeInOut)

  // ---------- stage A: questions row + FTP ladder ----------
  const qs = v.questions
  const qSlot = A.p('three', 0.4) * (P ? 1 - A.p('quick', 0.4) : 1)
  const qText = [A.p('login', 0.4), A.p('encrypted', 0.4), A.p('udp', 0.4)]
  const qW = qs.map(q => pw(q, 19))
  const qGap = 12
  const qTot = qW.reduce((a, w) => a + w, 0) + qGap * 2
  const qX = i => (P ? G.q.x - qTot / 2 : G.q.x) + qW.slice(0, i).reduce((a, w) => a + w + qGap, 0)

  const R = G.rows
  const L = v.ladder
  const ctrlP = A.p('control', 0.8)
  const laneO = A.p('two', 0.4)
  const lane1Lit = A.p('open', 0.4)
  const lane2Lit = A.p('separate', 0.4)
  const lowerO = 1 - A.p('cousins', 0.5) // the data lane clears for the two name cards
  const ladderAllO = P ? 1 - A.p('cousins', 0.5) : 1 // on the phone the cards take the whole ladder area
  // chips that ride the control arrow: desktop park side by side under it; phone ride on it one after another
  const rideKeys = ['log', 'list', 'get1']
  const parkX = P ? [270, 270, 270] : [350, 500, 630]
  const ride = rideKeys.map(k => A.p(k, 0.9, 0, easeInOut))
  const xs = G.lad.xs
  const chipPos = i => [mix(xs[0] + 40, parkX[i], ride[i]) + (!P && i > 0 ? 40 * A.p('weakness', 0.5) : 0), R.chip]
  const phoneChipO = i => (P ? A.p(rideKeys[i], 0.3) * (i < 2 ? 1 - A.p(rideKeys[i + 1], 0.3) : 1) : A.p(rideKeys[i], 0.3))
  // b3 «weakness»: the password shows, in red
  const exposed = A.p('weakness', 0.5)
  const postO = A.p('telnet', 0.4)
  // the session bar runs along lane 1
  const sessP = A.p('session', 1.4, 0, easeInOut)
  // data lane
  const fileO = A.p('file', 0.4)
  const activeLbl = A.p('active', 0.4)
  const actP = A.p('twenty', 1.1, 0, easeInOut)
  const fwO = A.p('twenty', 0.4, 0.4)
  const stopP = Math.min(actP, P ? 0.79 : 0.83)
  const blockO = A.p('stranger', 0.35)
  const replyO = A.p('reply', 0.35)
  const passLbl = A.p('passive', 0.4)
  const namesP = A.p('names', 0.9, 0, easeInOut)
  const connP = A.p('connects', 0.9, 0, easeInOut)

  const rows = [
    { label: P ? 'TCP 21' : 'TCP 21', labelO: A.p('twentyone', 0.4), p: ctrlP, dir: 1, to: ':21', toO: A.p('twentyone', 0.4), y: R.control },
    { p: namesP, dir: -1, y: R.names, o: lowerO, from: P ? null : 'server', fromO: 0 },
    { p: connP, dir: 1, y: R.passive, o: lowerO, to: 'high port', ok: A.p('connects', 0.4, 0.8) },
  ]

  // ---------- b3: the two cousins ----------
  const cardsO = A.p('cousins', 0.5) * (1 - A.p('quick', 0.4))
  const c1Hi = bump(A.since('sftp'), 1.2), c2Hi = bump(A.since('ftps'), 1.2)
  const c1Out = A.p('sftp', 0.35), c2Out = A.p('ftps', 0.35)
  const boltO = A.p('bolted', 0.4)
  const runsO = A.p('runs', 0.4)
  const sshP = A.p('ssh', 0.8)
  const secondO = A.p('second', 0.4)
  const tlsO = A.p('tls', 0.4)
  const webO = A.p('web', 0.4)
  const objO = A.p('objectives', 0.4)
  const pillO = A.p('line', 0.4) * (1 - A.p('quick', 0.4))
  const doorRing = A.since('door')

  // ---------- stage B: TFTP ----------
  const B = P
    ? { ph: [92, 236], srv: [450, 236], file: [452, 172], acct: [26, 182], get: 320, put: 368, list: [212, 236], dev: [[60, 446], [60, 492], [60, 538]], lab: 594, zone: [290, 154, 226, 142], stranger: [478, 420], srvL: [420, 243, 'end'] }
    : { ph: [170, 214], srv: [700, 214], file: [770, 204], acct: [170, 164], get: 300, put: 346, list: [440, 214], dev: [[300, 384], [500, 384], [700, 384]], lab: 448, zone: [620, 150, 180, 184], stranger: [880, 236], srvL: [700, 270, 'middle'] }
  const tft = v.tftp
  const phoneO = A.p('phone', 0.4)
  const spinO = A.p('phone', 0.4) * (1 - A.p('set5', 0.3))
  const phoneOk = A.p('set5', 0.4, 0.2)
  const cfgO = A.p('settings', 0.4)
  const acctO = A.p('account', 0.35) * (1 - A.p('get5', 0.4))
  const listO = A.p('listings', 0.4)
  const getP = A.p('get5', 1.0, 0, easeInOut)
  const putP = A.p('put', 0.9, 0, easeInOut)
  const bootO = A.p('booting', 0.4)
  const devO = [A.p('firmware', 0.4), A.p('network', 0.4), A.p('configurations', 0.4)]
  const strangerO = A.p('anyone', 0.4)
  const stealP = A.p('anyone', 1.2, 0.3, easeInOut)
  // phone: the dashed "inside only" box says its piece and leaves after ~3 s (it crowds the busiest frame)
  const zoneO = A.p('trusted', 0.5) * (P ? 1 - A.p('trusted', 0.6, 3.0) : 1)
  const devDim = P ? 1 - 0.6 * A.p('anyone', 0.5) : 1 // phone: the booting rows step back for the stranger
  const labO = A.p('eleven', 0.4)
  const labP = A.p('eleven', 1.0)
  const bakO = A.p('backup', 0.4)
  const worryO = A.p('worry', 0.35)

  // ---------- stage C: SMB ----------
  // the SMB picture uses the whole frame while it is taught, then packs up on «Never» for the deny rule and WannaCry
  const Cc = P
    ? { pc: [46, 150], folder: [150, 150], door: [306, 150], nas: [460, 150], lblY: 198, doc: [250, 254], user: [340, 254], ro: [440, 260], sc: 1, rule: [270, 258], world: [24, 284, 492, 136], doors: [[170, 470], [370, 470]], points: [270, 412], pill: [270, 612] }
    : { pc: [76, 176], folder: [196, 176], door: [300, 176], nas: [430, 176], lblY: 232, doc: [130, 320], user: [300, 322], ro: [300, 372], sc: 1, rule: [700, 138], world: [480, 168, 440, 180], doors: [[320, 408], [530, 408]], points: [440, 352], pill: [780, 420] }
  const Cw = P
    ? { pc: [58, 226], folder: [176, 226], door: [322, 226], nas: [464, 226], lblY: 278, doc: [160, 372], user: [360, 362], ro: [360, 414], sc: 1.25 }
    : { pc: [120, 210], folder: [330, 210], door: [560, 210], nas: [790, 210], lblY: 270, doc: [220, 360], user: [470, 362], ro: [470, 414], sc: 1.25 }
  const packK = A.p('never', 0.8, 0, easeInOut)
  const C = { ...Cc }
  for (const k of ['pc', 'folder', 'door', 'nas', 'doc', 'user', 'ro']) C[k] = [mix(Cw[k][0], Cc[k][0], packK), mix(Cw[k][1], Cc[k][1], packK)]
  C.lblY = mix(Cw.lblY, Cc.lblY, packK)
  C.sc = mix(Cw.sc, Cc.sc, packK)
  const smb = v.smb
  const winO = A.p('windows', 0.4), nasO = A.p('nas', 0.4), editO = A.p('edit', 0.4), lockO = A.p('locks', 0.4)
  // b8: PC → S: drive → TCP 445 door → NAS, built on «forty-five» (the door), «Windows» (the PC), «mapped» (the drive), «NAS»
  const doorSmbO = A.p('fortyfive', 0.4), mapO = A.p('mapped', 0.4)
  const linkP = [A.p('mapped', 0.6), A.p('nas', 0.8, 0, easeInOut)]
  const row2O = (P ? 1 - A.p('never', 0.4) : 1) * (1 - A.p('pair', 0.4)) // the edit / lock row makes room (phone: the deny rule; both: the door pair)
  const neverO = A.p('never', 0.4)
  const worldO = A.p('wannacry', 0.5) * (1 - A.p('pair', 0.5))
  const wormT = Math.max(0, A.since('wannacry'))
  const leftDim = 1 - 0.65 * A.p('pair', 0.5)
  const pairO = A.p('pair', 0.5)
  const pointsO = A.p('points', 0.35)
  const d443 = A.p('d443', 0.4), d445 = A.p('d445', 0.4)
  const padO = A.p('padlock', 0.4), foldO = A.p('folder', 0.4)
  const pad2 = bump(A.since('pad2'), 0.7), fold2 = bump(A.since('fold2'), 0.7)
  const loudO = A.p('loud', 0.4)

  // ---------- stage D: the comparison card ----------
  const cmp = v.compare
  const cellKeys = [['c1', 'l1', 'e1'], ['c2', 'l2', 'e2'], ['c3', 'l3', 'e3'], ['c4', 'l4', 'e4']]
  const cell = (i, k) => A.p(cellKeys[i][k], 0.45, k === 0 ? 0.5 : 0)
  const Dd = { x: 60, y: 108, w: 840, h: 368, colX: i => 340 + i * 160, rowY: [160, 248, 330, 412], lblX: 84 }

  return (
    <g>
      {/* halfway ring */}
      <ProgressRing x={G.ring[0]} y={G.ring[1]} r={G.ring[2]} p={0.5 * A.p('halfway', 1.2, 0, easeInOut)} o={ringO} label={A.on('halfway') ? 'about halfway' : ''} s={P ? 21 : 22} />

      {/* ---------- stage A ---------- */}
      <g opacity={sA}>
        <g opacity={ladderAllO}>
          {/* lanes */}
          {G.lanes.map(([y0, y1], i) => {
            const lit = i === 0 ? lane1Lit : lane2Lit
            const lo = laneO * (i === 1 ? lowerO : 1)
            if (lo <= 0.001) return null
            return (
              <g key={i} opacity={lo}>
                <rect x={P ? 24 : 40} y={y0} width={P ? 492 : 880} height={y1 - y0} rx="12" fill={lit > 0.001 ? tint('var(--accent-blue)', 10 + 8 * lit) : 'none'} stroke="var(--border)" strokeWidth="2" strokeDasharray="8 6" />
                <Txt x={P ? 440 : 52} y={y0 + 22} s={19} w={800} anchor={P ? 'end' : 'start'} fill="var(--text-secondary)">{L.lanes[i]}</Txt>
              </g>
            )
          })}
          <MsgLadder P={P} t={t} reduced={A.reduced} xs={xs} headY={G.lad.headY} lifeTo={G.lad.lifeTo}
            actors={[{ name: L.actors[0] }, { name: L.actors[1] }]} rows={rows} />
          {/* session bar along lane 1 */}
          {sessP > 0.001 && (
            <g>
              <rect x={xs[0] + 8} y={G.lanes[0][1] - (P ? 12 : 14)} width={(xs[1] - xs[0] - 16) * sessP} height="7" rx="3.5" fill="var(--accent-blue)" opacity="0.8" />
              <Txt x={P ? 104 : 52} y={P ? G.lanes[0][0] + 22 : G.lanes[0][0] + 48} s={19} w={700} anchor="start" fill="var(--text-primary)" o={clamp(sessP * 3)}>{P ? 'session' : '· session'}</Txt>
            </g>
          )}
          {/* chips riding the control arrow */}
          {rideKeys.map((k, i) => {
            const o = phoneChipO(i)
            if (o <= 0.001) return null
            const [x, y] = chipPos(i)
            const isPass = i === 0
            const label = isPass && exposed > 0.5 ? L.exposed : L.chips[i]
            const red = isPass ? exposed : 0
            const dimOthers = !isPass && !P ? 1 - 0.6 * exposed : 1
            return (
              <g key={k} opacity={dimOthers}>
                <CPill x={x} y={y + 7} text={label} s={19} mono o={o} c={red > 0.5 ? 'var(--error)' : 'var(--text-primary)'} tc={red > 0.5 ? 'var(--error-text)' : 'var(--text-primary)'} fill={red > 0.5 ? tint('var(--error)', 16) : 'var(--surface)'} sw={red > 0.5 ? 3 : 2} />
                {isPass && postO > 0.001 && <Postcard x={x + (P ? 122 : 122)} y={y - 2} o={postO * o} />}
              </g>
            )
          })}
          {/* data lane */}
          <g opacity={lowerO}>
            <FileIcon x={P ? xs[1] + 38 : xs[1] + 48} y={R.active - (P ? 22 : 4)} o={fileO} />
            <Txt x={P ? 104 : 52} y={R.active + (P ? -16 : 6)} s={19} w={800} anchor="start" o={activeLbl}>{L.active.label}</Txt>
            {actP > 0.001 && (
              <g>
                <Arrow x1={xs[1] - 8} y1={R.active} x2={xs[0] + 8} y2={R.active} p={stopP} dash="9 7" />
                <Txt x={P ? 512 : xs[1] - 12} y={R.active + 22} s={19} w={700} mono anchor="end">{L.active.from}</Txt>
              </g>
            )}
            {fwO > 0.001 && <g transform={`translate(${G.fw[0]} ${G.fw[1]}) scale(${G.fwS}) translate(${-G.fw[0]} ${-G.fw[1]})`} opacity={fwO}><Firewall x={G.fw[0]} y={G.fw[1]} /></g>}
            <XBadge x={G.fw[0] + (P ? 40 : 44)} y={R.active} s={0.72} o={blockO} tone="neutral" />
            {/* phone: "not a reply" sits under the ✕; "use a high port" rides the right end of the client → server arrow */}
            <CPill x={P ? 165 : G.fw[0] + 150} y={R.active + (P ? 38 : -24)} text={L.active.tag} s={19} o={replyO} />
            <Txt x={P ? 104 : 52} y={R.names + (P ? -20 : 30)} s={19} w={800} anchor="start" o={passLbl}>{L.passive.label}</Txt>
            <CPill x={P ? 410 : 500} y={P ? R.passive - 24 : R.names - 20} anchor={P ? 'end' : 'middle'} text={L.passive.chip} s={19} o={A.p('names', 0.35, 0.5)} />
          </g>
        </g>
        {/* the two cousins */}
        {cardsO > 0.001 && G.cards.map(([x, y, w, h], i) => {
          const hi = i === 0 ? c1Hi : c2Hi
          const out = i === 0 ? c1Out : c2Out
          const c = v.cousins[i]
          const big = P ? 24 : 28
          const l1 = y + (P ? 32 : 40), l2 = y + (P ? 82 : 92)
          return (
            <g key={i} opacity={cardsO} data-obj={`card ${c.name}`}>
              {hi > 0.001 && <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx="16" fill="var(--warning)" opacity={0.25 * hi} />}
              <rect x={x} y={y} width={w} height={h} rx="12" fill="var(--surface)" stroke={out > 0.5 ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={out > 0.5 ? 3 : 2} />
              <Txt x={x + 20} y={l1 + (P ? 2 : 0)} s={big} w={900} anchor="start">{c.name}</Txt>
              {i === 0 ? (
                <g>
                  <Txt x={x + (P ? 104 : 120)} y={l1} s={P ? 19 : 21} w={800} anchor="start" o={runsO}>{c.fill}</Txt>
                  {boltO > 0.001 && (
                    <g opacity={boltO} data-obj="ftp plus lock">
                      <CPill x={x + w - 20} y={l1 - 4} text="FTP + lock" s={19} anchor="end" c="var(--text-secondary)" />
                      <line x1={x + w - 20 - pw('FTP + lock') - 4} y1={l1 - 16} x2={x + w - 16} y2={l1 + 4} stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
                    </g>
                  )}
                  <Tube pts={[[x + 34, l2 - 6], [x + (P ? 236 : 280), l2 - 6]]} p={sshP} w={30} />
                  {sshP > 0.6 && <Txt x={x + (P ? 135 : 157)} y={l2 + 1} s={19} w={800} o={clamp(sshP * 2.5 - 1.5)}>SSH · {c.tube}</Txt>}
                  <CPill x={x + w - 20} y={P ? l2 : l2 + 50} text={c.tag} s={19} anchor="end" o={secondO} />
                </g>
              ) : (
                <g>
                  <Txt x={x + (P ? 104 : 120)} y={l1} s={P ? 19 : 21} w={800} anchor="start" o={tlsO}>{c.fill}</Txt>
                  <CPill x={x + 20} y={l2} text={c.tags[0]} s={19} anchor="start" o={webO} />
                  <CPill x={x + w - 20} y={P ? l2 : l2 + 50} text={c.tags[1]} s={19} anchor="end" o={objO} c="var(--warning)" />
                </g>
              )}
            </g>
          )
        })}
        {/* b3b: the one line */}
        <g opacity={pillO}>
          <CPill x={G.pill[0]} y={G.pill[1]} text={v.pill} s={P ? 21 : 22} sw={2.5} />
          {A.on('door') && (
            <g>
              <DoorGlyph x={G.door[0]} y={G.door[1] - 8} w={24} h={36} lit={bump(doorRing, 1.2)} />
              <Txt x={G.door[0] + 36} y={G.door[1]} s={19} w={800} mono anchor="start">22</Txt>
              <Ring x={G.door[0]} y={G.door[1] - 8} s={doorRing} r={26} reduced={A.reduced} />
            </g>
          )}
        </g>
      </g>

      {/* questions row (desktop header all through A–C; phone bottom line in stage A only) */}
      {qs.map((q, i) => {
        const o = qSlot * (P ? sA : 1 - fly)
        if (o <= 0.001) return null
        const x = qX(i)
        return (
          <g key={q} opacity={o}>
            <rect x={x} y={G.q.y - 19 * 0.95} width={qW[i]} height={19 * 1.55} rx={14} fill={qText[i] > 0.5 ? 'var(--surface)' : 'none'} stroke={qText[i] > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth="2" strokeDasharray={qText[i] > 0.5 ? undefined : '6 5'} />
            <Txt x={x + qW[i] / 2} y={G.q.y + 2} s={19} w={800} o={qText[i]}>{q}</Txt>
          </g>
        )
      })}

      {/* ---------- stage B: TFTP ---------- */}
      <g opacity={sB}>
        {zoneO > 0.001 && (
          <g opacity={zoneO}>
            <rect x={B.zone[0]} y={B.zone[1]} width={B.zone[2]} height={B.zone[3]} rx="16" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="9 7" />
            <Txt x={P ? B.zone[0] + 12 : B.zone[0] + B.zone[2] - 12} y={P ? B.zone[1] + 22 : B.zone[1] + B.zone[3] - 10} s={19} w={800} anchor={P ? 'start' : 'end'} fill="var(--text-secondary)">{tft.zone}</Txt>
          </g>
        )}
        <IpPhone x={B.ph[0]} y={B.ph[1]} o={phoneO} />
        <Txt x={B.ph[0]} y={B.ph[1] + 50} s={19} w={800} o={phoneO}>{tft.phone}</Txt>
        <Spinner x={B.ph[0] + 52} y={B.ph[1] - 26} t={t} o={spinO} reduced={A.reduced} />
        <Check x={B.ph[0] + 52} y={B.ph[1] - 26} o={phoneOk} s={0.85} />
        <BootIcon x={B.ph[0] - 54} y={B.ph[1] - 26} o={bootO} />
        <CPill x={B.acct[0]} y={B.acct[1]} text={tft.tags.account} anchor={P ? 'start' : 'middle'} o={acctO} />
        <Device type="server" x={B.srv[0]} y={B.srv[1]} s={0.85} t={t} reduced={A.reduced} />
        <Txt x={B.srvL[0]} y={B.srvL[1]} s={19} w={800} anchor={B.srvL[2]}>{tft.server}</Txt>
        <FileIcon x={B.file[0]} y={B.file[1]} o={cfgO} />
        <Txt x={P ? B.file[0] - 22 : B.file[0]} y={P ? B.file[1] + 7 : B.file[1] - 30} s={19} w={700} mono anchor={P ? 'end' : 'middle'} o={cfgO * (1 - A.p('get5', 0.3))}>{tft.file}</Txt>
        {listO > 0.001 && (
          <g opacity={listO}>
            <CPill x={B.list[0]} y={B.list[1] + 7} text="LIST" mono c="var(--text-secondary)" />
            <line x1={B.list[0] - 40} y1={B.list[1] + 12} x2={B.list[0] + 40} y2={B.list[1] - 12} stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        {getP > 0.001 && (
          <g>
            <Arrow x1={B.srv[0] - 34} y1={B.get} x2={B.ph[0] + 44} y2={B.get} p={getP} />
            <Txt x={(B.srv[0] + B.ph[0]) / 2} y={B.get - 12} s={19} w={800} mono o={clamp(getP * 2 - 0.5)}>{tft.arrows[0]}</Txt>
            <FileIcon x={mix(B.srv[0] - 40, B.ph[0] + 60, getP)} y={B.get} s={0.8} o={1 - A.p('put', 0.3)} />
            <Check x={B.ph[0] + 26} y={B.get} s={0.8} o={A.p('get5', 0.35, 1.0)} />
          </g>
        )}
        {putP > 0.001 && (
          <g>
            <Arrow x1={B.ph[0] + 44} y1={B.put} x2={B.srv[0] - 34} y2={B.put} p={putP} />
            <Txt x={(B.srv[0] + B.ph[0]) / 2} y={B.put - 12} s={19} w={800} mono o={clamp(putP * 2 - 0.5)}>{tft.arrows[1]}</Txt>
          </g>
        )}
        {/* booting devices */}
        {[['switch', tft.devices[0]], ['pc', tft.devices[1]], ['router', tft.devices[2]]].map(([type, lab], i) => {
          const o = devO[i] * devDim
          if (o <= 0.001) return null
          const [x, y] = B.dev[i]
          const sc = type === 'switch' ? 0.42 : 0.62
          return (
            <g key={type} opacity={o}>
              <Device type={type} x={x} y={y} s={sc} t={t} reduced={A.reduced} />
              <FileIcon x={x + (type === 'switch' ? 34 : 30)} y={y - 16} s={0.7} o={A.p(['firmware', 'network', 'configurations'][i], 0.4, 0.4)} />
              {P
                ? <Txt x={x + 56} y={y + 7} s={19} w={800} anchor="start">{lab}</Txt>
                : <Txt x={x} y={y + 50} s={19} w={800}>{lab}</Txt>}
            </g>
          )
        })}
        {/* the stranger fetches the router backup */}
        {strangerO > 0.001 && (
          <g opacity={strangerO}>
            <Person x={B.stranger[0]} y={B.stranger[1]} />
            {(() => {
              const from = P ? [B.srv[0] + 22, B.srv[1] + 30] : [B.srv[0] + 30, B.srv[1] + 20]
              const to = P ? [B.stranger[0], B.stranger[1] - 30] : [B.stranger[0] - 24, B.stranger[1] - 6]
              const [fx, fy] = along([from, to], stealP)
              return (
                <g>
                  <Arrow x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} p={stealP} c="var(--warning)" dash="7 6" />
                  {stealP > 0.05 && <FileIcon x={fx} y={fy} s={0.7} c="var(--warning)" />}
                </g>
              )
            })()}
            <CPill x={P ? B.stranger[0] - 26 : 916} y={B.stranger[1] + (P ? 8 : 54)} text="R1-confg" s={19} c="var(--warning)" anchor="end" o={A.p('anyone', 0.35, 1.2)} />
          </g>
        )}
        <LabStrip P={P} x={P ? 24 : 40} y={B.lab} w={P ? 492 : 880} lab={v.labTftp.lab} text={v.labTftp.text} o={labO} p={labP}
          items={[{ text: v.labTftp.item, o: bakO }]} hi={bump(A.since('worry'), 1.2)} />
        {worryO > 0.001 && (
          <g opacity={worryO}>
            <circle cx={(P ? 516 : 920) - 22} cy={B.lab - 2} r="15" fill={tint('var(--warning)', 40)} stroke="var(--warning)" strokeWidth="2.5" />
            <Txt x={(P ? 516 : 920) - 22} y={B.lab + 5} s={20} w={900}>!</Txt>
          </g>
        )}
      </g>

      {/* ---------- stage C: SMB ---------- */}
      <g opacity={sC}>
        <g opacity={leftDim}>
          {/* the chain: PC → S: drive → TCP 445 → NAS */}
          {linkP[0] > 0.001 && <Arrow x1={C.pc[0] + 30 * C.sc} y1={C.pc[1]} x2={C.folder[0] - 30 * C.sc} y2={C.folder[1]} p={linkP[0]} />}
          {linkP[1] > 0.001 && <Arrow x1={C.folder[0] + 30} y1={C.folder[1]} x2={C.nas[0] - (P ? 30 : 40) * C.sc} y2={C.nas[1]} p={linkP[1]} />}
          {winO > 0.001 && (
            <g opacity={winO}>
              <Device type="pc" x={C.pc[0]} y={C.pc[1]} s={(P ? 0.6 : 0.75) * C.sc} />
              <Txt x={C.pc[0]} y={C.lblY} s={19} w={800}>PC</Txt>
            </g>
          )}
          {mapO > 0.001 && (
            <g opacity={mapO}>
              <rect x={C.folder[0] - 26} y={C.folder[1] - 24} width="52" height="46" rx="8" fill="var(--background)" />
              <g transform={`translate(${C.folder[0]} ${C.folder[1]}) scale(${1.2 * C.sc})`}><Glyph kind="folder" c="var(--text-primary)" /></g>
              <Txt x={C.folder[0]} y={C.lblY} s={19} w={800}>{smb.share}</Txt>
            </g>
          )}
          <DoorTag x={C.door[0]} y={C.door[1]} text={v.tracker[3].port} o={doorSmbO} />
          {nasO > 0.001 && (
            <g opacity={nasO}>
              <Appl x={C.nas[0]} y={C.nas[1]} kind="disks" s={(P ? 0.8 : 1) * C.sc} />
              <Txt x={C.nas[0]} y={C.lblY} s={19} w={800}>NAS</Txt>
            </g>
          )}
          {editO * row2O > 0.001 && (
            <g opacity={editO * row2O}>
              <FileIcon x={C.doc[0]} y={C.doc[1]} s={(P ? 1.2 : 1.8) * C.sc} />
              <Txt x={C.doc[0]} y={C.doc[1] + (P ? 44 : 56) * C.sc} s={19} w={800} o={P ? 1 - packK : 1}>edit in place</Txt>
              <LockBadge x={C.doc[0] + (P ? 18 : 28) * C.sc} y={C.doc[1] - (P ? 18 : 28) * C.sc} o={lockO} />
            </g>
          )}
          {lockO * row2O > 0.001 && (
            <g opacity={A.p('locks', 0.4, 0.6) * row2O}>
              <Person x={C.user[0]} y={C.user[1]} />
              <CPill x={C.ro[0]} y={C.ro[1]} text={smb.readOnly} s={19} />
            </g>
          )}
        </g>
        <CPill x={C.rule[0]} y={C.rule[1]} text={smb.rule} s={19} o={neverO} sw={2.5} />
        {worldO > 0.001 && <WormStrip x={C.world[0]} y={C.world[1]} w={C.world[2]} h={C.world[3]} T={wormT} reduced={A.reduced} o={worldO} P={P} />}
        {/* b8: the door pair */}
        {pairO > 0.001 && (
          <g opacity={pairO}>
            <CPill x={C.points[0]} y={C.points[1]} text={v.pair.tag} s={19} c="var(--warning)" o={pointsO} />
            {[[d443, v.pair.left.port, 'lock', padO, pad2], [d445, v.pair.right.port, 'folder', foldO, fold2]].map(([o, port, g, gO, pulse], i) => {
              const [x, y] = C.doors[i]
              return (
                <g key={port} data-obj={`door ${port}`}>
                  {pulse > 0.001 && <rect x={x - 64} y={y - 50} width="168" height="140" rx="16" fill="var(--warning)" opacity={0.25 * pulse} />}
                  <rect x={x - 30} y={y - 40} width="60" height="84" rx="6" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 5" opacity={1 - o} />
                  <DoorGlyph x={x} y={y} w={40} h={70} o={o} />
                  <CPill x={x} y={y + 74} text={port} s={P ? 20 : 22} mono o={o} />
                  {gO > 0.001 && (
                    <g opacity={gO}>
                      <circle cx={x + 62} cy={y} r="24" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
                      <g transform={`translate(${x + 62} ${y + (g === 'lock' ? -3 : 0)}) scale(0.85)`}><Glyph kind={g} c="var(--text-primary)" /></g>
                    </g>
                  )}
                </g>
              )
            })}
            <Txt x={(C.doors[0][0] + C.doors[1][0]) / 2 + 20} y={C.doors[0][1] + 14} s={P ? 34 : 40} w={900} fill="var(--warning)" o={d445}>≠</Txt>
            <CPill x={C.pill[0]} y={C.pill[1]} text={v.pair.pill} s={P ? 20 : 21} sw={2.5} o={loudO} />
          </g>
        )}
      </g>

      {/* ---------- stage D: the comparison card ---------- */}
      {sD > 0.001 && (P ? (
        <g opacity={sD}>
          {cmp.map((c, i) => {
            const y0 = 118 + i * 128
            const l1 = A.p(cellKeys[i][0], 0.4), lp = cell(i, 0), lg = cell(i, 1), en = cell(i, 2)
            return (
              <g key={c.name} data-obj={`row ${c.name}`}>
                <rect x={24} y={y0} width={492} height={112} rx="12" fill="var(--surface)" stroke={l1 > 0.5 ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={l1 > 0.5 ? 2.5 : 1.5} />
                <Txt x={44} y={y0 + 42} s={24} w={900} anchor="start" o={Math.max(fly, 0)}>{c.name}</Txt>
                <Txt x={44 + c.name.length * 15 + 16} y={y0 + 42} s={22} w={800} anchor="start" mono o={lp}>· {c.port}</Txt>
                <Txt x={44} y={y0 + 84} s={20} w={700} anchor="start" o={lg}>{`Login: ${c.login}`}</Txt>
                <Txt x={44 + 156} y={y0 + 84} s={20} w={700} anchor="start" o={en}>{`· Encrypted: ${c.encrypted}`}</Txt>
              </g>
            )
          })}
        </g>
      ) : (
        <g opacity={sD} data-obj="comparison card">
          <rect x={Dd.x} y={Dd.y} width={Dd.w} height={Dd.h} rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          {[0, 1, 2].map(r => <line key={r} x1={Dd.x + 16} y1={Dd.rowY[r] + 34} x2={Dd.x + Dd.w - 16} y2={Dd.rowY[r] + 34} stroke="var(--border)" strokeWidth="1.5" />)}
          {['TCP or UDP?', 'Login?', 'Encrypted?'].map((q, r) => {
            const from = [qX(qs.indexOf(q)) + qW[qs.indexOf(q)] / 2, G.q.y]
            const to = [Dd.lblX + qW[qs.indexOf(q)] / 2, Dd.rowY[r + 1]]
            const x = mix(from[0], to[0], fly), y = mix(from[1], to[1], fly)
            return <CPill key={q} x={x} y={y} text={q} s={19} c="var(--text-secondary)" />
          })}
          {cmp.map((c, i) => {
            const x = Dd.colX(i)
            const hi = A.p(cellKeys[i][0], 0.4)
            const vals = [c.port, c.login, c.encrypted]
            return (
              <g key={c.name}>
                {hi > 0.001 && <rect x={x - 74} y={Dd.y + 14} width="148" height={Dd.h - 28} rx="12" fill={tint('var(--accent-blue)', 10)} opacity={hi * (1 - (i < 3 ? A.p(cellKeys[i + 1][0], 0.4) : 0) * 0.6)} />}
                {vals.map((val, r) => <Txt key={r} x={x} y={Dd.rowY[r + 1] + 7} s={r === 0 ? 20 : 21} w={800} mono={r === 0} o={cell(i, r)}>{val}</Txt>)}
              </g>
            )
          })}
        </g>
      ))}

      {/* tracker chips (on top; in stage D they fly into the card) */}
      {trk.map((c, i) => {
        const x0 = chipX(i), y0 = G.trk.y
        const toX = P ? 30 : Dd.colX(i) - G.trk.w / 2
        const toY = P ? 118 + i * 128 + 8 : Dd.y + 26
        const x = mix(x0, toX, fly), y = mix(G.trk.y, toY, fly)
        const o = (P ? 1 - fly : 1)
        if (slotO * o <= 0.001 && fly < 0.001) return null
        if (o <= 0.001) return null
        const dim = i < 2 ? dimAB : 0
        return (
          <g key={c.name} opacity={o}>
            <TrackChip x={x} y={y} w={G.trk.w} name={c.name} port={c.port} nameO={named[i]} portP={ported[i]} portO={1 - fly} slotO={Math.max(slotO, fly > 0.001 ? 1 : 0)} doorO={doorO} glow={pulse[i]} dim={dim} />
            {i < 2 && loginTag[i] > 0.001 && <CPill x={x0 + G.trk.w / 2} y={y0 + 72} text={v.tftp.tags.login} s={19} o={loginTag[i] * (1 - 0.55 * dim)} />}
            {i === 2 && <CPill x={x0 + G.trk.w / 2} y={y0 + 72} text={v.tftp.tags.noLogin} s={19} o={ch3Tags[0]} />}
            {i === 2 && <CPill x={x0 + G.trk.w / 2} y={y0 + 104} text={v.tftp.tags.noEnc} s={19} o={ch3Tags[1]} />}
            {i === 0 && <CPill x={x0 + (P ? 24 : 24)} y={y0 + 72} text="old" s={19} c="var(--text-secondary)" o={oldO} dash="4 3" />}
            {i === 0 && <CPill x={x0 + (P ? 86 : 86)} y={y0 + 72} text="odd" s={19} c="var(--warning)" o={oddO} />}
          </g>
        )
      })}
    </g>
  )
}

// the WannaCry strip: exposed machines across the world; the worm hops from one to the next and each turns red
function WormStrip({ x, y, w, h, T, reduced, o = 1, P }) {
  if (o <= 0.001) return null
  const pts = P
    ? [[0.12, 0.34], [0.32, 0.7], [0.5, 0.3], [0.68, 0.72], [0.86, 0.36]]
    : [[0.1, 0.36], [0.28, 0.66], [0.46, 0.32], [0.62, 0.7], [0.78, 0.34], [0.92, 0.66]]
  const P2 = pts.map(([a, c]) => [x + a * w, y + 18 + c * (h - 40)])
  const hop = 0.75
  const n = reduced ? P2.length : Math.min(P2.length, Math.floor(T / hop) + 1)
  const k = reduced ? 1 : clamp((T % hop) / hop * 1.4)
  return (
    <g opacity={o} data-obj="wannacry strip">
      <rect x={x} y={y} width={w} height={h} rx="14" fill={tint('var(--text-secondary)', 6)} stroke="var(--border)" strokeWidth="2" />
      <Txt x={x + 16} y={y + 26} s={19} w={800} anchor="start">WannaCry · 2017</Txt>
      {P2.slice(1).map((p, i) => <line key={i} x1={P2[i][0]} y1={P2[i][1]} x2={p[0]} y2={p[1]} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="4 6" opacity="0.6" />)}
      {P2.map(([px, py], i) => {
        const inf = i < n - (reduced ? 0 : 1) || (i === n - 1 && (reduced || k >= 1))
        return (
          <g key={i}>
            <g transform={`translate(${px} ${py}) scale(0.5)`}>
              <rect x="-32" y="-26" width="64" height="42" rx="5" fill={inf ? tint('var(--error)', 40) : 'var(--surface)'} stroke={inf ? 'var(--error)' : 'var(--text-secondary)'} strokeWidth="4" />
              <line x1="0" y1="16" x2="0" y2="24" stroke="var(--text-secondary)" strokeWidth="4" />
            </g>
            <Txt x={px} y={py + 34} s={19} w={800} mono fill={inf ? 'var(--error-text)' : 'var(--text-secondary)'}>445</Txt>
          </g>
        )
      })}
      {!reduced && n < P2.length + 1 && n >= 1 && n < P2.length && (() => {
        const [wx, wy] = along([P2[n - 1], P2[n]], clamp((T % hop) / hop))
        return <circle cx={wx} cy={wy} r="7" fill="var(--error)" />
      })()}
    </g>
  )
}


// ---------- web-mail ----------

// a browser window; `bar` = draw the address bar inside (desktop); the phone draws its address bar in the top band
function Browser({ x, y, w, h, o = 1, bar = true, barH = 24, page, pageO = 0, warn = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="browser">
      <rect x={x} y={y} width={w} height={h} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      {bar && <rect x={x + (barH > 24 ? 7 : 10)} y={y + 9} width={w - (barH > 24 ? 14 : 20)} height={barH} rx={barH / 2} fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" />}
      {[0, 1, 2].map(i => <rect key={i} x={x + 16} y={y + (bar ? barH + 22 : 18) + i * 16} width={w - 32 - i * 18} height="7" rx="3" fill="var(--text-secondary)" opacity="0.3" />)}
      {warn > 0.001 && <rect x={x + 4} y={y + (bar ? 38 : 4)} width={w - 8} height={h - (bar ? 42 : 8)} rx="6" fill={tint('var(--error)', 30)} opacity={warn} />}
      {page && <Txt x={x + w / 2} y={y + h - 14} s={19} w={800} o={pageO}>{page}</Txt>}
    </g>
  )
}

// an address bar: typed text + optional padlock
function AddrBar({ x, y, w, text, lock = 0, o = 1, burst }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="address bar">
      <rect x={x} y={y - 18} width={w} height="36" rx="18" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2" />
      {lock > 0.001 && <g opacity={lock} transform={`translate(${x + 22} ${y - 2}) scale(0.62)`}><Glyph kind="lock" c="var(--text-primary)" /></g>}
      <Txt x={x + (lock > 0.001 ? 40 : 16)} y={y + 7} s={19} w={700} mono anchor="start">{text}</Txt>
      {burst}
    </g>
  )
}

// a small mobile phone
function Mobile({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="mobile">
      <rect x="-17" y="-30" width="34" height="60" rx="7" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      <rect x="-12" y="-22" width="24" height="38" rx="2" fill="var(--accent-blue)" fillOpacity="0.2" />
      <circle cx="0" cy="23" r="2.5" fill="var(--text-secondary)" />
    </g>
  )
}

// an envelope (an email); open = the flap folds up
function Envelope({ x, y, s = 1, o = 1, open = 0, c = 'var(--text-primary)' }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="email">
      <rect x="-20" y="-13" width="40" height="27" rx="3" fill="var(--surface)" stroke={c} strokeWidth="2.5" />
      <path d={`M -20 -13 L 0 ${mix(3, -27, open)} L 20 -13`} fill="var(--surface)" stroke={c} strokeWidth="2.5" strokeLinejoin="round" />
    </g>
  )
}

// an inbox tray
function Inbox({ x, y, o = 1, open = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="inbox">
      <path d={`M ${x - 30} ${y - 4} L ${x - 20} ${y - 26} L ${x + 20} ${y - 26} L ${x + 30} ${y - 4} L ${x + 30} ${y + 22} L ${x - 30} ${y + 22} Z`} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" strokeLinejoin="round" />
      <path d={`M ${x - 30} ${y - 4} L ${x - 12} ${y - 4} L ${x - 8} ${y + 4} L ${x + 8} ${y + 4} L ${x + 12} ${y - 4} L ${x + 30} ${y - 4}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" />
      <Envelope x={x} y={y - 14 - 12 * open} s={0.6} o={open} />
    </g>
  )
}

// a spam bot (a little robot head)
function Bot({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="spam bot" fill="none" stroke="var(--text-primary)" strokeWidth="2.5">
      <rect x="-16" y="-12" width="32" height="26" rx="6" fill="var(--surface)" />
      <circle cx="-6" cy="0" r="3" fill="var(--text-primary)" />
      <circle cx="6" cy="0" r="3" fill="var(--text-primary)" />
      <line x1="0" y1="-12" x2="0" y2="-20" />
      <circle cx="0" cy="-22" r="2.5" fill="var(--text-primary)" />
    </g>
  )
}

// a door plate pill with a tiny door glyph: "TCP 587"
function DoorTag({ x, y, text, o = 1, anchor = 'middle', dash }) {
  if (o <= 0.001) return null
  const w = Math.round(text.length * 19 * 0.6 + 52)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
  return (
    <g opacity={Math.min(1, o)} data-obj={`door ${text}`}>
      <rect x={x0} y={y - 17} width={w} height="34" rx="9" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" strokeDasharray={dash} />
      <DoorGlyph x={x0 + 17} y={y} w={14} h={22} />
      <Txt x={x0 + 34} y={y + 7} s={19} w={800} mono anchor="start">{text}</Txt>
    </g>
  )
}

function WebMail({ A, P, scene }) {
  const v = scene.visual
  const t = A.t
  const web = 1 - A.p('email', 0.6)
  const mailIn = A.p('email', 0.6)
  // ---- stage 1: web ----
  const Wg = P
    ? { br: [24, 232, 160, 176], bld: [320, 516, 220], tubeY: 360, beads: [204, 234, 264, 294], card: [120, 430, 220, 136], certChip: [26, 440], visitor: [90, 490], sign: [300, 176], getY: 308, legend: [24, 424, 492, 204] }
    : { br: [60, 262, 200, 120], bld: [700, 900, 169], tubeY: 322, beads: [300, 405, 510, 615], card: [300, 358, 380, 134], certChip: [405, 382], visitor: [150, 434], sign: [640, 260], getY: 260 }
  const DG = doorGeo(P, { y_top: Wg.bld[2], x0: Wg.bld[0], x1: Wg.bld[1] })
  const d1 = DG.door(0), d2 = DG.door(1)
  const brR = Wg.br[0] + Wg.br[2]
  const doors = v.building.doors.map((d, i) => ({ ...d, state: 'shut', o: A.p(i ? 'https' : 'http', 0.4), glow: i === 1 ? bump(A.since('ft0'), 1.4) + bump(A.since('https2'), 1.6) + (A.p('then', 0.3) * bump(A.since('then') - 0.5, 1.2)) : bump(A.since('first') - 0.4, 1.2) }))
  // b0: GET / and the readable page
  const getP = A.p('asks', 1.0, 0, easeInOut)
  const getO = A.p('asks', 0.3) * (1 - A.p('back', 0.3))
  const backP = A.p('back', 0.9, 0, easeInOut)
  const pageO = A.p('back', 0.3) * (1 - A.p('https', 0.4))
  const plainO = A.p('plain', 0.4)
  const changeO = A.p('change', 0.4)
  const midX = P ? 252 : 470
  const pageX = mix(d1.enter[0] - 30, midX, backP)
  // b0: «same» HTTP is carried down into the tube («carried») and turns encrypted («encrypted»), so the stretch
  // between «https» and «connect» keeps moving
  const sameO = A.p('same', 0.4) * (1 - A.p('connect', 0.4))
  const carryP = A.p('carried', 0.8, 0, easeInOut)
  const encO = A.p('encrypted0', 0.4)
  // the tube and beads
  const tubeO = A.p('tls', 0.5)
  const slotO = A.p('connect', 0.4)
  const beadKeys = ['s1', 's2', 's3', 's4']
  const beadLblKeys = ['connects', 'certificate', 'keys', 'ordinary']
  const b2dim = 1 - 0.6 * A.p('https2', 0.5)
  // certificate card
  const cardIn = A.p('certificate', 0.5, 0.2)
  const cardShrink = A.p('s3', 0.6, 0, easeInOut)
  const cert = v.cert
  const certLines = [
    [cert.lines[0], A.p('certificate', 0.4, 0.3)],
    [P ? cert.phoneName : cert.lines[1], A.p('booking', 0.9)],
    [cert.lines[2], A.p('authority', 0.4)],
    [cert.lines[3], A.p('expired', 0.4)],
  ]
  const certTicks = [0, A.p('matches', 0.35), A.p('authority', 0.35, 0.3), A.p('expired', 0.35, 0.3)]
  const idO = A.p('id', 0.35)
  const keysP = A.p('keys', 1.0, 0, easeInOut)
  const keysO = A.p('keys', 0.3) * (1 - A.p('ordinary', 0.4))
  const ordP = A.p('ordinary', 1.6, 0, easeInOut)
  // phone: the tube is only as wide as the chip, so GET /book sits in its middle instead of sliding past the browser's edge
  const ordX = P ? (brR + Wg.bld[0]) / 2 : mix(brR + 50, Wg.bld[0] - 50, ordP)
  const lockO = A.p('padlock', 0.4)
  // b2: the redirect
  const visO = A.p('visitor', 0.4)
  const signO = A.p('instead', 0.4)
  const sendP = A.p('send', 0.8)
  const typedP = A.p('types', 1.2)
  const firstP = A.p('first', 0.5, 0, easeInOut)
  const thenP = A.p('then', 0.7, 0, easeInOut)
  const d1Ring = A.p('eighty', 0.4) * (1 - A.p('email', 0.4))
  // phone: the address bar sits inside the browser card and always shows the address (http://booking → 🔒 booking)
  const addr = P
    ? (A.on('types') ? (thenP > 0.9 ? 'booking' : typed(v.redirect.phoneTyped, typedP)) : (lockO > 0.5 ? 'booking' : v.redirect.phoneTyped))
    : (A.on('types') ? typed(v.redirect.typed, typedP) : (A.on('padlock') ? 'booking…' : typed(v.redirect.phoneTyped, A.p('http', 0.9))))
  const addrLock = A.on('types') ? (thenP > 0.9 ? 1 : 0) : lockO
  // phone: the numbered TLS legend card (rows on s1…s4; an earlier row steps back to 60% as the next arrives)
  const legO = P ? A.p('s1', 0.4) * (1 - A.p('https2', 0.5)) : 0
  const legRow = beadKeys.map((k, i) => A.p(k, 0.35) * (i < 3 ? 1 - 0.4 * A.p(beadKeys[i + 1], 0.35) : 1))
  const legChk = [A.p('matches', 0.35), A.p('authority', 0.35), A.p('expired', 0.35)]

  // ---- stage 2: mail map ----
  const mail = v.mail
  // phone: a column; b6 compresses it to make room
  const comp = P ? A.p('phone', 0.8, 0, easeInOut) : 0
  const nodeY = P ? [mix(120, 76, comp), mix(280, 148, comp), mix(440, 220, comp), mix(590, 292, comp)] : [300, 300, 300, 300]
  const nodeX = P ? [92, 92, 92, 92] : [100, 380, 640, 860]
  const ns = P ? mix(1, 0.62, comp) : 1
  const nodeLbl = (i) => P ? [150, nodeY[i] + 7, 'start'] : [nodeX[i], 362, 'middle']
  const dimMap = 1 - 0.55 * A.p('headsup', 0.5)
  const b6Out = 1 - A.p('headsup', 0.5) // b7: the port-25 path and the summary card leave for the small caveat card
  // b4: the protocol's name on its words (SMTP, then the full name), then SMTPS = SMTP + login + encryption
  const nameO = A.p('smtp4', 0.35) * (1 - A.p('dns', 0.4))
  const fullP = A.p('simple', 1.2)
  const securedO = A.p('smtps', 0.4)
  const sendingO = A.p('sending', 0.4) * (1 - A.p('hands', 0.4))
  const readO = A.p('reading', 0.4)
  const remO = A.p('reminder', 0.4)
  const maxP = A.p('max', 1.4)
  const bubbleO = A.p('max', 0.3) * (1 - A.p('hands', 0.4))
  const lift = A.p('sendit', 0.5, 0, backOut)
  const hop1P = A.p('hands', 1.0, 0, easeInOut)
  const hop2P = A.p('over', 1.0, 0, easeInOut)
  const env = (() => {
    const a = P ? [46, nodeY[0]] : [nodeX[0], nodeY[0] - 62 - 14 * lift]
    const b1 = P ? [46, nodeY[1]] : [nodeX[1] - 56, nodeY[1]]
    const b2 = P ? [46, nodeY[2]] : [nodeX[2] - 56, nodeY[2]]
    if (!A.on('hands')) return P ? [a[0], a[1] - 14 * lift] : a
    if (hop2P <= 0) return along([a, b1], hop1P)
    return along([b1, b2], hop2P)
  })()
  const h87 = A.p('eightyseven', 0.4)
  const loginO = A.p('log', 0.4)
  const loginPulse = bump(A.since('login'), 1.0)
  const tube1 = A.p('encrypted', 0.6)
  const smtpsO = A.p('smtps', 0.4)
  const dnsO = A.p('dns', 0.4) * (P ? 1 - A.p('phone', 0.4) : 1)
  const dnsAns = A.p('dns', 0.4, 1.4)
  const h25 = A.p('twentyfive', 0.4)
  const smtpO = A.p('smtp', 0.4)
  const talkO = A.p('talking', 0.4)
  const pFade = P ? 1 - A.p('phone', 0.4) : 1 // phone: the hop labels step back while the column compresses
  const pathP = A.p('phone', 1.0, 0.3)
  const blockO = A.p('block', 0.35)
  const spamO = A.p('spam', 0.4)
  const soO = A.p('so', 0.4)
  const sum1 = A.p('so', 1.0, 0.3), sum2 = A.p('e87', 1.2)
  // b7 caveat
  const cavO = A.p('headsup', 0.5)
  const cav = v.caveat
  const l465 = A.p('sixtyfive', 0.4), examO = A.p('exam', 0.4), ansGlow = bump(A.since('answer'), 1.4)
  const readsO = A.p('reads', 0.6)
  const imapO = A.p('imap', 0.4)
  const readArrP = A.p('imap', 0.8, 0, easeInOut)

  const hop = (i) => P
    ? [[nodeX[0], nodeY[i] + 30 * ns], [nodeX[0], nodeY[i + 1] - 32 * ns]]
    : [[nodeX[i] + 40, nodeY[0]], [nodeX[i + 1] - 40, nodeY[0]]]

  return (
    <g>
      {/* ---------- web ---------- */}
      <g opacity={web}>
        <Browser x={Wg.br[0]} y={Wg.br[1]} w={Wg.br[2]} h={Wg.br[3]} barH={P ? 34 : 24} />
        {P
          ? (
            <g data-obj="address bar">
              {addrLock > 0.001 && <g opacity={addrLock} transform={`translate(${Wg.br[0] + 24} ${Wg.br[1] + 25}) scale(0.6)`}><Glyph kind="lock" c="var(--text-primary)" /></g>}
              <Txt x={Wg.br[0] + (addrLock > 0.5 ? 40 : 18)} y={Wg.br[1] + 33} s={19} w={700} anchor="start">{addr}</Txt>
              <Burst x={Wg.br[0] + 24} y={Wg.br[1] + 25} s={A.since('worked')} r={22} reduced={A.reduced} />
            </g>
          )
          : (
            <g>
              {addrLock > 0.001 && <g opacity={addrLock} transform={`translate(${Wg.br[0] + 26} ${Wg.br[1] + 21}) scale(0.55)`}><Glyph kind="lock" c="var(--text-primary)" /></g>}
              <Txt x={Wg.br[0] + Wg.br[2] / 2} y={Wg.br[1] - 14} s={19} w={800}>{v.browser}</Txt>
              <Txt x={Wg.br[0] + (addrLock > 0.001 ? 42 : 20)} y={Wg.br[1] + 27} s={18} w={700} mono anchor="start">{addr}</Txt>
              <Burst x={Wg.br[0] + 26} y={Wg.br[1] + 21} s={A.since('worked')} r={20} reduced={A.reduced} />
            </g>
          )}
        <DoorBuilding P={P} y_top={Wg.bld[2]} x0={Wg.bld[0]} x1={Wg.bld[1]} doors={doors} name={v.building.name} />
        {d1Ring > 0.001 && <rect x={Wg.bld[0] + 6} y={d1.y0 + 3} width={Wg.bld[1] - Wg.bld[0] - 12} height={DG.pitch - 6} rx="10" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" opacity={d1Ring} />}
        {/* b0: GET / out, the page back */}
        {getO > 0.001 && <CPill x={mix(brR + 40, d1.enter[0] - 40, getP)} y={Wg.getY + 7} text={v.chips.get} mono o={getO} />}
        {getP > 0.001 && <line x1={brR + 4} y1={Wg.getY} x2={d1.enter[0] - 4} y2={Wg.getY} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="4 6" opacity={0.6 * (1 - A.p('https', 0.4))} />}
        {pageO > 0.001 && (
          <g opacity={pageO}>
            <CPill x={pageX} y={Wg.getY + 7} text={plainO > 0.5 ? (changeO > 0.5 ? 'Pay here →' : (P ? 'Book now' : 'Book a visit')) : 'page'} c={changeO > 0.5 ? 'var(--warning)' : 'var(--text-primary)'} fill={changeO > 0.5 ? tint('var(--warning)', 18) : 'var(--surface)'} />
            {changeO > 0.001 && (
              <g opacity={changeO} transform={`translate(${pageX + (P ? 50 : 76)} ${Wg.getY - 28}) rotate(-30)`}>
                <rect x="-4" y="-18" width="8" height="28" rx="2" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.5" />
                <path d="M -4 10 L 0 18 L 4 10" fill="var(--warning)" />
              </g>
            )}
          </g>
        )}
        {/* the TLS tube and its beads */}
        <g opacity={b2dim}>
          <Tube pts={[[brR + 4, Wg.tubeY], [Wg.bld[0] - 4, Wg.tubeY]]} p={A.p('tls', 0.8)} o={tubeO} w={30} />
          {sameO > 0.001 && <CPill x={midX} y={mix(Wg.getY + 7, Wg.tubeY + 4, carryP)} text="HTTP" mono o={sameO} c={encO > 0.5 ? 'var(--accent-blue)' : 'var(--text-primary)'} fill={encO > 0.5 ? tint('var(--accent-blue)', 22) : 'var(--surface)'} />}
          {/* keys meet in the tube */}
          {keysO > 0.001 && (
            <g opacity={keysO}>
              <KeyIcon x={mix(brR + 20, Wg.beads[2] - 20, keysP)} y={Wg.tubeY - 1} c="var(--warning)" />
              <g transform={`translate(${mix(Wg.bld[0] - 20, Wg.beads[2] + 20, keysP)} ${Wg.tubeY - 1}) scale(-1 1)`}><KeyIcon x={0} y={0} c="var(--warning)" /></g>
            </g>
          )}
          {Wg.beads.map((bx, i) => {
            const on = A.p(beadKeys[i], 0.35, 0, backOut)
            const so = slotO
            if (so <= 0.001) return null
            const lblO = P ? 0 : A.p(beadLblKeys[i], 0.35) // phone: the legend card names the steps
            const under = ordP > 0 && ordP < 1 && Math.abs(ordX - bx) < (P ? 70 : 80)
            return (
              <g key={i} opacity={so}>
                <circle cx={bx} cy={Wg.tubeY} r={P ? 13 : 16} fill={on > 0.5 ? 'var(--accent-blue)' : 'var(--background)'} stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray={on > 0.5 ? undefined : '4 3'} />
                {on > 0.001 && <Txt x={bx} y={Wg.tubeY + 7} s={19} w={900} o={under ? 0.2 : on} fill="var(--on-accent)">{i + 1}</Txt>}
                {lblO > 0.001 && <Txt x={bx} y={Wg.tubeY - 28} s={19} w={800} o={lblO}>{v.beads[i]}</Txt>}
              </g>
            )
          })}
          {/* GET /book inside the tube */}
          {ordP > 0.001 && ordP < 1 && <CPill x={ordX} y={Wg.tubeY + 7} text={v.chips.getBook} mono s={19} o={clamp(ordP * 6) * clamp((1 - ordP) * 8)} />}
        </g>
        {/* certificate card (shrinks to a chip on «Three») */}
        {!P && cardIn > 0.001 && (cardShrink < 1 ? (
          <g opacity={cardIn * (1 - cardShrink)} transform={`translate(${Wg.card[0]} ${Wg.card[1]}) scale(${1 - 0.5 * cardShrink}) translate(${-Wg.card[0]} ${-Wg.card[1]})`} data-obj="certificate">
            <line x1={Wg.beads[1]} y1={Wg.tubeY + 18} x2={Wg.beads[1]} y2={Wg.card[1]} stroke="var(--text-secondary)" strokeWidth="2" />
            <rect x={Wg.card[0]} y={Wg.card[1]} width={Wg.card[2]} height={Wg.card[3]} rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
            {certLines.map(([txt, o], i) => (
              <g key={i}>
                <Txt x={Wg.card[0] + 18} y={Wg.card[1] + 28 + i * 31} s={19} w={i === 0 ? 900 : 700} anchor="start" o={i === 1 ? 1 : o}>{i === 1 ? typed(txt, o) : txt}</Txt>
                {i > 0 && <Check x={Wg.card[0] + Wg.card[2] - 22} y={Wg.card[1] + 21 + i * 31} s={0.7} o={certTicks[i]} />}
              </g>
            ))}
            {idO > 0.001 && (
              <g opacity={idO} transform={`translate(${Wg.card[0] + Wg.card[2] - 30} ${Wg.card[1] + 20})`}>
                <rect x="-16" y="-11" width="32" height="22" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
                <circle cx="-7" cy="-1" r="4" fill="none" stroke="var(--text-primary)" strokeWidth="1.8" />
                <line x1="1" y1="-3" x2="11" y2="-3" stroke="var(--text-primary)" strokeWidth="1.8" />
                <line x1="1" y1="3" x2="9" y2="3" stroke="var(--text-primary)" strokeWidth="1.8" />
              </g>
            )}
          </g>
        ) : null)}
        {!P && <CPill x={Wg.certChip[0]} y={Wg.certChip[1]} text={cert.chip} o={cardShrink * b2dim} />}
        {/* phone: the numbered legend for the four TLS steps (row 2 carries the certificate's three checks) */}
        {legO > 0.001 && (() => {
          const [lx, ly, lw, lh] = Wg.legend
          const rowY = [ly + 34, ly + 76, ly + 146, ly + 186]
          return (
            <g opacity={legO} data-obj="TLS steps">
              <rect x={lx} y={ly} width={lw} height={lh} rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
              {v.legend.map((txt, i) => legRow[i] > 0.001 && (
                <g key={i} opacity={legRow[i]}>
                  <circle cx={lx + 28} cy={rowY[i] - 7} r="14" fill="var(--accent-blue)" />
                  <Txt x={lx + 28} y={rowY[i]} s={19} w={900} fill="var(--on-accent)">{i + 1}</Txt>
                  <Txt x={lx + 54} y={rowY[i]} s={19} w={800} anchor="start">{txt}</Txt>
                </g>
              ))}
              {legRow[1] > 0.001 && (
                <g opacity={legRow[1]}>
                  {idO > 0.001 && (
                    <g opacity={idO} transform={`translate(${lx + lw - 36} ${rowY[1] - 7})`}>
                      <rect x="-16" y="-11" width="32" height="22" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
                      <circle cx="-7" cy="-1" r="4" fill="none" stroke="var(--text-primary)" strokeWidth="1.8" />
                      <line x1="1" y1="-3" x2="11" y2="-3" stroke="var(--text-primary)" strokeWidth="1.8" />
                      <line x1="1" y1="3" x2="9" y2="3" stroke="var(--text-primary)" strokeWidth="1.8" />
                    </g>
                  )}
                  {v.legendChecks.map((c, k) => {
                    const cx = [lx + 54, lx + 172, lx + 340][k]
                    const tw = [54, 104, 108][k]
                    return (
                      <g key={c} opacity={legChk[k]}>
                        <Txt x={cx} y={rowY[1] + 34} s={19} w={700} anchor="start" fill="var(--text-secondary)">{c}</Txt>
                        <Check x={cx + tw + 16} y={rowY[1] + 27} s={0.6} o={legChk[k]} />
                      </g>
                    )
                  })}
                </g>
              )}
            </g>
          )
        })()}
        {/* b2: the visitor and the redirect */}
        {visO > 0.001 && <g opacity={visO}><Person x={Wg.visitor[0]} y={Wg.visitor[1]} /><Txt x={Wg.visitor[0] + 26} y={Wg.visitor[1] + 13} s={19} w={700} anchor="start">visitor</Txt></g>}
        <CPill x={Wg.sign[0]} y={Wg.sign[1] + 7} text={v.redirect.sign} anchor={P ? 'end' : 'end'} o={signO} c="var(--warning)" />
        {sendP > 0.001 && (
          <path d={`M ${Wg.bld[0] + 4} ${d1.cy + 10} C ${Wg.bld[0] - 40} ${d1.cy + 20} ${Wg.bld[0] - 40} ${d2.cy - 20} ${Wg.bld[0] - 4} ${d2.cy - 10}`} fill="none" stroke="var(--warning)" strokeWidth="3" strokeDasharray={`${180 * sendP} 400`} />
        )}
        {firstP > 0.001 && (() => {
          const at = thenP > 0 ? along([[d1.enter[0] - 24, d1.cy], [Wg.bld[0] - 30, (d1.cy + d2.cy) / 2], [d2.enter[0] - 24, d2.cy]], thenP) : [mix(brR + 30, d1.enter[0] - 24, firstP), d1.cy]
          return (
            <g>
              <Envelope x={at[0]} y={at[1]} s={0} o={0} />
              <circle cx={at[0]} cy={at[1]} r="11" fill="var(--accent-blue)" stroke="var(--text-primary)" strokeWidth="2" />
              <Check x={d2.enter[0] - 44} y={d2.cy - 30} s={0.75} o={A.p('then', 0.3, 0.7)} />
            </g>
          )
        })()}
      </g>

      {/* ---------- email ---------- */}
      {mailIn > 0.001 && (
        <g opacity={mailIn}>
          <g opacity={dimMap}>
            {/* send arrow (b3) */}
            {sendingO > 0.001 && (P
              ? <g opacity={sendingO}><Arrow x1={46} y1={nodeY[0] + 50} x2={46} y2={nodeY[2] - 10} /><Txt x={50} y={nodeY[0] + 36} s={19} w={800}>{mail.labels.send}</Txt></g>
              : <g opacity={sendingO}><Arrow x1={150} y1={224} x2={600} y2={224} /><Txt x={375} y={212} s={19} w={800}>{mail.labels.send}</Txt></g>)}
            {/* hops */}
            {[0, 1].map(i => {
              const [a, bb] = hop(i)
              const p = i === 0 ? hop1P : hop2P
              return p > 0.001 && <line key={i} x1={a[0]} y1={a[1]} x2={mix(a[0], bb[0], p)} y2={mix(a[1], bb[1], p)} stroke="var(--text-primary)" strokeWidth="3" />
            })}
            {tube1 > 0.001 && <Tube pts={hop(0)} p={tube1} w={30} />}
            {/* nodes */}
            <Mobile x={nodeX[0]} y={nodeY[0]} s={ns} />
            <Device type="server" x={nodeX[1]} y={nodeY[1]} s={0.85 * ns} t={t} reduced={A.reduced} />
            <Device type="server" x={nodeX[2]} y={nodeY[2]} s={0.85 * ns} t={t} reduced={A.reduced} />
            <Inbox x={nodeX[3]} y={nodeY[3]} />
            {mail.nodes.map((n, i) => {
              const [x, y, an] = nodeLbl(i)
              return <Txt key={n} x={x} y={y} s={19} w={800} anchor={an}>{n}</Txt>
            })}
            <Txt x={P ? 150 : 918} y={P ? nodeY[3] + 37 : 244} s={19} w={700} anchor={P ? 'start' : 'end'} fill="var(--text-secondary)" o={readO * pFade * (1 - imapO)}>{mail.labels.read}</Txt>
            {/* the reminder */}
            {bubbleO > 0.001 && (
              <g opacity={bubbleO}>
                <rect x={P ? 140 : 40} y={P ? 36 : 134} width={P ? 376 : 360} height="40" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
                <Txt x={P ? 152 : 54} y={P ? 63 : 161} s={19} w={700} anchor="start">{typed(mail.message, maxP)}</Txt>
              </g>
            )}
            {/* b4: the name card */}
            {nameO > 0.001 && (
              <CPill x={P ? 270 : 480} y={P ? 60 : 150} text={securedO > 0.5 ? mail.name.secured : `SMTP${fullP > 0.001 ? typed(mail.name.full, fullP) : ''}`}
                s={P ? 19 : 20} o={nameO} c={securedO > 0.5 ? 'var(--accent-blue)' : 'var(--text-primary)'} fill={securedO > 0.5 ? tint('var(--accent-blue)', 16) : 'var(--surface)'} />
            )}
            <g opacity={pFade}>
              <DoorTag x={P ? 512 : nodeX[1]} y={P ? nodeY[1] : 232} text={mail.submission.door} o={h87} anchor={P ? 'end' : 'middle'} />
              <DoorTag x={P ? 512 : nodeX[2]} y={P ? nodeY[2] : 232} text={mail.relay.door} o={h25} anchor={P ? 'end' : 'middle'} />
              <Txt x={P ? 150 : 240} y={P ? (nodeY[0] + nodeY[1]) / 2 + 7 : 270} s={19} w={800} anchor={P ? 'start' : 'middle'} o={smtpsO}>{mail.submission.label}</Txt>
              <Txt x={P ? 150 : 510} y={P ? (nodeY[1] + nodeY[2]) / 2 + 26 : 284} s={19} w={800} anchor={P ? 'start' : 'middle'} o={smtpO}>{mail.relay.label}</Txt>
              <CPill x={P ? 410 : 510} y={P ? (nodeY[1] + nodeY[2]) / 2 + 22 : 196} text={mail.relay.tag} o={talkO} />
              {dnsO > 0.001 && (
                <g opacity={dnsO}>
                  <CPill x={P ? 330 : 510} y={P ? (nodeY[1] + nodeY[2]) / 2 - 14 : 148} text={dnsAns > 0.5 ? 'DNS: their mail server is…' : `DNS: ${mail.relay.dns}`} c="var(--text-secondary)" />
                </g>
              )}
            </g>
            <g opacity={P ? 1 : 1}>
              <CPill x={P ? 340 : 240} y={P ? (nodeY[0] + nodeY[1]) / 2 + 7 : 343} text="login" o={loginO} c={loginPulse > 0.05 ? 'var(--warning)' : 'var(--text-primary)'} sw={2 + 2 * loginPulse} />
            </g>
            {/* the email */}
            {remO > 0.001 && hop2P < 1 && <Envelope x={env[0]} y={env[1]} s={0.9} o={remO * (1 - A.p('over', 0.3, 0.8))} c="var(--accent-blue)" />}
            {/* b6: port 25 from a phone is blocked */}
            {pathP > 0.001 && b6Out > 0.001 && (() => {
              const pts = P ? [[70, 380], [400, 380]] : [[100, 384], [100, 440], [330, 440]]
              const end = pts[pts.length - 1]
              const wall = P ? [250, 380] : [230, 440]
              const hd = along(pts, pathP)
              return (
                <g opacity={b6Out}>
                  {P && <Mobile x={56} y={380} s={0.6} />}
                  <polyline points={pts.map(q => q.join(',')).join(' ')} fill="none" stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray="8 7" opacity="0.8" />
                  <circle cx={hd[0]} cy={hd[1]} r="6" fill="var(--text-primary)" opacity={1 - blockO} />
                  {!P && <Mobile x={60} y={440} s={0.55} />}
                  <DoorTag x={end[0] + 10} y={end[1]} text="TCP 25" anchor="start" o={pathP} />
                  {blockO > 0.001 && (
                    <g opacity={blockO}>
                      <rect x={wall[0] - 8} y={wall[1] - 30} width="16" height="60" rx="3" fill={tint('var(--text-secondary)', 40)} stroke="var(--text-primary)" strokeWidth="2" />
                      <Txt x={wall[0]} y={wall[1] - 38} s={19} w={800}>ISP</Txt>
                      <XBadge x={wall[0] + 30} y={wall[1]} s={0.72} tone="neutral" />
                    </g>
                  )}
                  {spamO > 0.001 && (
                    <g opacity={spamO}>
                      <Bot x={P ? 56 : 120} y={P ? 448 : 484} />
                      <XBadge x={P ? 92 : 156} y={P ? 448 : 484} s={0.62} tone="neutral" />
                      <Txt x={P ? 120 : 182} y={P ? 455 : 491} s={19} w={700} anchor="start" fill="var(--text-secondary)">spam</Txt>
                    </g>
                  )}
                </g>
              )
            })()}
            {soO * b6Out > 0.001 && (
              <g opacity={soO * b6Out} data-obj="summary card">
                <rect x={P ? 24 : 470} y={P ? 494 : 398} width={P ? 492 : 450} height="98" rx="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
                <Txt x={P ? 44 : 490} y={P ? 532 : 436} s={20} w={800} anchor="start">{typed(mail.summary[0], sum1)}</Txt>
                <Txt x={P ? 44 : 490} y={P ? 570 : 474} s={20} w={800} anchor="start">{typed(mail.summary[1], sum2)}</Txt>
              </g>
            )}
          </g>
          {/* b7: the 465 door under 587 on the clinic server, the read arrow to Max's inbox, and a small caveat card */}
          {cavO > 0.001 && (
            <g opacity={cavO}>
              {P && <DoorTag x={512} y={nodeY[1]} text={mail.submission.door} anchor="end" />}
              <DoorTag x={P ? 512 : nodeX[1] - 14} y={P ? nodeY[1] + 40 : 408} text={cav.door} anchor={P ? 'end' : 'middle'} o={l465} dash="6 5" />
              <Txt x={P ? 360 : nodeX[1] - 14} y={P ? nodeY[1] + 47 : 450} s={19} w={700} anchor={P ? 'end' : 'middle'} fill="var(--text-secondary)" o={l465}>{P ? cav.alsoShort : cav.also}</Txt>
              {readArrP > 0.001 && (P
                ? <Arrow x1={44} y1={nodeY[2] + 4} x2={44} y2={nodeY[3] + 2} p={readArrP} dash="6 5" />
                : <Arrow x1={nodeX[2] + 40} y1={nodeY[2]} x2={nodeX[3] - 40} y2={nodeY[3]} p={readArrP} dash="6 5" />)}
              {P
                ? <Txt x={150} y={nodeY[3] + 37} s={19} w={800} anchor="start" o={imapO}>{cav.arrow}</Txt>
                : cav.arrow.split(', ').map((ln, i) => <Txt key={ln} x={918} y={222 + 24 * i} s={19} w={800} anchor="end" o={imapO}>{ln}</Txt>)}
              <g data-obj="caveat card">
                <rect x={P ? 24 : 470} y={P ? 380 : 396} width={P ? 492 : 450} height={P ? 110 : 104} rx="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
                <Txt x={P ? 44 : 490} y={P ? 414 : 430} s={P ? 21 : 22} w={900} anchor="start">Heads-up: the name SMTPS</Txt>
                <CPill x={P ? 44 : 490} y={P ? 464 : 476} text={cav.pill} s={21} anchor="start" o={examO} sw={2 + 2 * ansGlow} c={ansGlow > 0.05 ? 'var(--warning)' : 'var(--text-primary)'} fill={tint('var(--accent-blue)', 10 + 20 * ansGlow)} />
              </g>
            </g>
          )}
          {/* the inbox stays bright to open on «reads» */}
          {readsO > 0.001 && <Inbox x={nodeX[3]} y={nodeY[3]} open={readsO} />}
        </g>
      )}
    </g>
  )
}


// ---------- the quiet-service strip (dora-ladder and ntp-time) ----------

// a small clock face (hands at h:m)
function ClockFace({ x, y, r = 30, h = 10, m = 10, o = 1, c = 'var(--text-primary)', fill = 'var(--surface)', sw = 3, sec }) {
  if (o <= 0.001) return null
  const ma = (m / 60) * 2 * Math.PI - Math.PI / 2
  const ha = (((h % 12) + m / 60) / 12) * 2 * Math.PI - Math.PI / 2
  return (
    <g opacity={o} data-obj="clock">
      <circle cx={x} cy={y} r={r} fill={fill} stroke={c} strokeWidth={sw} />
      {[0, 3, 6, 9].map(k => {
        const a = (k / 12) * 2 * Math.PI
        return <line key={k} x1={x + (r - 7) * Math.sin(a)} y1={y - (r - 7) * Math.cos(a)} x2={x + (r - 3) * Math.sin(a)} y2={y - (r - 3) * Math.cos(a)} stroke={c} strokeWidth="2" />
      })}
      <line x1={x} y1={y} x2={x + r * 0.5 * Math.cos(ha)} y2={y + r * 0.5 * Math.sin(ha)} stroke={c} strokeWidth="3.5" strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + r * 0.78 * Math.cos(ma)} y2={y + r * 0.78 * Math.sin(ma)} stroke={c} strokeWidth="2.5" strokeLinecap="round" />
      {sec != null && <line x1={x} y1={y} x2={x + r * 0.84 * Math.cos(sec * Math.PI / 30 - Math.PI / 2)} y2={y + r * 0.84 * Math.sin(sec * Math.PI / 30 - Math.PI / 2)} stroke="var(--warning)" strokeWidth="1.8" strokeLinecap="round" />}
      <circle cx={x} cy={y} r="2.5" fill={c} />
    </g>
  )
}

// DNS / DHCP / NTP cards across the top. st[i] = { lit, glow, tick, flick, q } (0..1 each)
function ServiceStrip({ P, names, st, t, reduced, o = 1 }) {
  if (o <= 0.001) return null
  const xs = P ? [110, 270, 430] : [330, 480, 630]
  const y = P ? 70 : 80, w = P ? 140 : 128, h = 50
  return (
    <g opacity={o} data-obj="service strip">
      {names.map((n, i) => {
        const s = st[i] || {}
        const flick = s.flick > 0 && !reduced ? 0.45 + 0.55 * Math.abs(Math.cos(t * 23 + i * 2)) : 1
        const lit = s.lit || 0
        const x0 = xs[i] - w / 2
        return (
          <g key={n} opacity={flick * (0.55 + 0.45 * lit)}>
            {(s.glow || 0) > 0.001 && <rect x={x0 - 6} y={y - h / 2 - 6} width={w + 12} height={h + 12} rx="16" fill="var(--warning)" opacity={0.35 * s.glow} />}
            <rect x={x0} y={y - h / 2} width={w} height={h} rx="12" fill={lit > 0.5 ? tint('var(--accent-blue)', 18) : 'var(--surface)'} stroke={lit > 0.5 ? 'var(--text-primary)' : 'var(--border)'} strokeWidth={lit > 0.5 ? 2.5 : 2} />
            {i === 0 && <g transform={`translate(${x0 + 26} ${y}) scale(0.62)`}><Glyph kind="globe" c="var(--text-primary)" /></g>}
            {i === 1 && <Txt x={x0 + 26} y={y + 6} s={18} w={900} mono>IP</Txt>}
            {i === 2 && <ClockFace x={x0 + 26} y={y} r={12} h={10} m={10} sw={2.2} />}
            <Txt x={x0 + 50} y={y + 7} s={20} w={900} anchor="start">{n}</Txt>
            {(s.tick || 0) > 0.001 && <Check x={x0 + w - 4} y={y - h / 2 + 2} s={0.62} o={s.tick} />}
            {(s.q || 0) > 0.001 && <Qmark x={xs[i]} y={y + h / 2 + 34} s={0.7 * s.q} o={s.q} />}
          </g>
        )
      })}
    </g>
  )
}

// expanding broadcast ripples from a point, clipped to radius rMax (stop = a wall the ripple doesn't cross)
function Ripple({ x, y, rMax, t, reduced, o = 1, c = 'var(--text-primary)' }) {
  if (o <= 0.001) return null
  if (reduced) return <circle cx={x} cy={y} r={rMax * 0.8} fill="none" stroke={c} strokeWidth="2.5" opacity={0.4 * o} />
  return (
    <g opacity={o}>
      {[0, 1, 2].map(k => {
        const q = (t * 0.8 + k / 3) % 1
        return <circle key={k} cx={x} cy={y} r={14 + (rMax - 14) * q} fill="none" stroke={c} strokeWidth="2.5" opacity={0.6 * (1 - q)} />
      })}
    </g>
  )
}

// ---------- dora-ladder ----------

function DoraLadder({ A, P, scene }) {
  const v = scene.visual
  const t = A.t
  const dns = v.dns, dh = v.dhcp, sk = v.sketch
  // strip
  const threeO = A.p('three', 0.4)
  const flick = A.since('breaks') >= 0 && A.since('breaks') < 1.4 ? 1 : 0
  const strip = [
    { lit: threeO, flick, glow: A.p('dns', 0.4) * (1 - A.p('second', 0.4)) },
    { lit: threeO, flick, glow: A.p('dhcp', 0.4) * (1 - A.p('keep', 0.4)) },
    { lit: threeO, flick },
  ]
  // ---- DNS (b0–b1) ----
  const dnsO = A.p('dns', 0.6, 0, easeInOut) * (1 - A.p('second', 0.5))
  const grow = A.p('dns', 0.7, 0, easeInOut)
  const Dg = P
    ? { bx: [300, 516], top: 150, pc: [80, 238], name: [26, 380], addr: [26, 420], cardX: 110, retry: [176, 190], zone: [270, 398], stack: [120, 470], main: [120, 560], backup: [430, 560], tcpTag: [275, 520], bigY: 290 }
    : { bx: [400, 600], top: 160, pc: [110, 251], name: [260, 220], addr: [260, 296], cardX: 330, retry: [178, 196], zone: [790, 196], stack: [720, 248], main: [720, 330], backup: [880, 330], tcpTag: [800, 400], bigY: 313 }
  const DG = doorGeo(P, { y_top: Dg.top, x0: Dg.bx[0], x1: Dg.bx[1] })
  const both = A.p('both', 0.6, 0, easeInOut)
  const rows = 1 + both
  const doors = [
    { id: 'u', plate: A.on('both') ? 'UDP 53' : 'port 53', name: A.on('lookups') ? 'lookups' : '', state: 'shut', o: A.p('fiftythree', 0.4), glow: A.p('lookups', 0.4) * (1 - A.p('zone', 0.4)) },
    { id: 't', plate: 'TCP 53', name: A.on('zone') ? 'zone transfer' : '', state: 'shut', o: both, glow: A.p('backup', 0.4) * (1 - A.p('big', 0.3, 1.2)) + bump(A.since('big'), 1.4) },
  ]
  const d1 = DG.door(0), d2 = DG.door(1)
  const badgeO = A.p('fiftythree', 0.4) * (1 - A.p('both', 0.3))
  const nameO = A.p('names', 0.4) * (1 - A.p('both', 0.4))
  const addrO = A.p('addresses', 0.4) * (1 - A.p('both', 0.4))
  const qP = A.p('question', 0.8, 0, easeInOut), aP = A.p('answer', 0.8, 0, easeInOut)
  const qaO = (1 - A.p('zone', 0.4))
  const againO = A.p('again', 0.4) * (1 - A.p('zone', 0.4))
  const zoneO = A.p('zone', 0.4)
  const copiesO = A.p('copies', 0.4), mainO = A.p('main', 0.4)
  const flowP = A.p('backup', 1.2, 0, easeInOut)
  const completeO = A.p('complete', 0.35)
  const bigP = A.p('big', 1.2, 0, easeInOut)
  const pcEdge = Dg.pc[0] + (P ? 40 : 44)
  const doorX = Dg.bx[0] - 6
  // ---- DHCP ladder (b2–b4) ----
  const ladO = A.p('dhcp', 0.6) * (1 - A.p('keep', 0.5))
  const Lg = P
    ? { xs: [90, 450], headY: 150, rows: { disc: 254, f1: 284, f2: 310, offer: 360, req: 420, ack: 480 }, lifeTo: 500, stay: [270, 118], mini: 380, gives: [[210, 262], [330, 262], [210, 304], [330, 304]], ans: 400, others: [[210, 446], [330, 446]], ghost: [440, 574], leased: [26, 540], dora: [26, 600], q: [400, 236] }
    : { xs: [210, 750], headY: 156, rows: { disc: 236, f1: 266, f2: 266, offer: 314, req: 366, ack: 418 }, lifeTo: 440, stay: [480, 150], mini: 290, gives: [[850, 226], [850, 262], [850, 298], [850, 334]], ans: 360, others: [[70, 230], [70, 300]], ghost: [890, 360], leased: [210, 476], dora: [480, 494], q: [590, 222] }
  const R = Lg.rows
  const stayO = A.p('stay', 0.4) * (1 - A.p('#3', 0.4))
  // «UDP, fixed ports, and a broadcast»: one chip per spoken word; they stay until the port tags take over
  // they ride a faint first message (client → server), drawn on «everything», so they read as properties of DHCP's exchange
  const miniO = ['udp2', 'fixed', 'bcast2'].map(k => A.p(k, 0.3) * (1 - A.p('both2', 0.4)))
  const bcPulse = bump(A.since('bcast2'), 1.0)
  const msgO = A.p('everything', 0.4) * (1 - A.p('both2', 0.4))
  const msgP = A.p('everything', 0.9, 0, easeInOut)
  const fixedHi = bump(A.since('fixed'), 1.4)
  const bcRip = A.since('bcast2') >= 0 && A.since('bcast2') < 2.6 ? 1 - A.p('both2', 0.3) : 0
  const givesK = ['address', 'mask', 'gateway', 'dns2']
  const givesO = givesK.map(k => A.p(k, 0.35) * (1 - A.p('why2', 0.4)))
  // «why fix the client's door too?»: no address yet, no temporary port, so the answer goes to :68, which every client agreed on
  const whyQ = [A.p('yet', 0.35), A.p('temporary', 0.35)].map(x => x * (1 - A.p('#3', 0.4)))
  const everyO = A.p('everyone', 0.4) * (1 - A.p('#3', 0.4))
  const agreedHi = bump(A.since('agreed'), 1.2)
  const tagSlot = A.p('both2', 0.4)
  const tagSrv = A.p('sixtyseven', 0.4), tagPc = A.p('sixtyeight', 0.4)
  const ansP = A.p('ans2', 0.6) * (1 - A.p('#3', 0.4))
  const pcGlow = A.p('examroom', 0.4) * (1 - A.p('discover', 0.4))
  const othersO = A.p('broadcast', 0.4) * (P ? 1 - A.p('offer', 0.4) : 1) // phone: they sit in the ladder's empty band until the Offer row needs it
  const othersFlash = bump(A.since('every'), 1.0)
  const discP = A.p('discover', 0.8)
  const f1 = A.p('zeros', 0.4), f2 = A.p('fiftyfives', 0.4)
  const hereO = A.p('here', 0.35) * (1 - A.p('offer', 0.3))
  const offP = A.p('offer', 0.8), reqP = A.p('request', 0.8), ackP = A.p('acknowledge', 0.8)
  const ghostO = A.p('other', 0.5)
  const chosenO = A.p('chosen', 0.4)
  const leasedO = A.p('using', 0.4)
  const doraO = A.p('dora', 0.4)
  const doraHi = bump(A.since('dora'), 1.6)
  const tagTxt = (txt, n) => (P ? txt.split(' · ')[n] : txt)
  const ladderRows = [
    { label: 'Discover', dir: 1, p: discP, broadcast: A.on('discover'), y: R.disc, labelO: 1 },
    { label: A.on('hundred') && !P ? `Offer: ${dh.messages[1].addr}` : 'Offer', dir: -1, p: offP, to: ':68', toO: A.p('o68', 0.4), y: R.offer },
    { label: P ? 'Request' : dh.messages[2].label, dir: 1, p: reqP, broadcast: A.on('broadcasts'), y: R.req },
    { label: 'Acknowledge', dir: -1, p: ackP, y: R.ack },
  ]
  // ---- sketch (b5–b6) ----
  const skO = A.p('keep', 0.6)
  const Sg = P
    ? { lan: [24, 128, 492, 124], pc: [100, 196], sw: [270, 196], other: [440, 196], rt: [270, 330], rem: [24, 416, 492, 130], srv: [270, 486], bc: [26, 300, 'start'], uc: [516, 300, 'end'], relay: [304, 344, 'start'], four: [270, 576], lab: 604 }
    : { lan: [40, 200, 400, 220], pc: [120, 330], sw: [260, 330], other: [380, 260], other2: [380, 400], rt: [530, 330], rem: [620, 230, 300, 190], srv: [770, 320], bc: [170, 164, 'middle'], uc: [330, 164, 'middle'], relay: [530, 262, 'middle'], four: [760, 164], lab: 450 }
  const bcO = A.p('bc5', 0.4), ucO = A.p('unicast', 0.4)
  const ucP = A.p('unicast', 0.8)
  const rtWall = A.p('routers', 0.4)
  const anotherO = A.p('another', 0.5)
  const relayO = A.p('relay', 0.4)
  const passP = A.p('passes', 0.9)
  const fourO = A.p('four', 0.4)
  const labO = A.p('eleven', 0.4), labP = A.p('eleven', 1.0)
  const rippleO = (A.since('routers') >= 0 && A.since('routers') < 3.2 ? 1 : 0) + (A.since('flood') >= 0 ? 1 : 0)
  const rMax = P ? 420 : Sg.lan[0] + Sg.lan[2] - Sg.pc[0] + 10

  return (
    <g>
      <ServiceStrip P={P} names={v.strip} st={strip} t={t} reduced={A.reduced} />

      {/* ---------- DNS ---------- */}
      {dnsO > 0.001 && (
        <g opacity={dnsO} transform={`translate(${mix(P ? 110 : 330, 0, grow)} ${mix(P ? 70 : 80, 0, grow)}) scale(${mix(0.2, 1, grow)})`}>
          <Device type="pc" x={Dg.pc[0]} y={Dg.pc[1]} s={P ? 0.75 : 0.85} />
          <DoorBuilding P={P} y_top={Dg.top} x0={Dg.bx[0]} x1={Dg.bx[1]} rows={rows} doors={doors} name="DNS server" />
          {badgeO > 0.001 && <rect x={d1.plateX + 98} y={d1.plateY - 20} width="54" height="26" rx="6" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 4" opacity={badgeO} />}
          {/* b0: name → address */}
          <CPill x={Dg.name[0]} y={Dg.name[1]} text={dns.name} mono anchor={P ? 'start' : 'middle'} o={nameO} />
          {addrO > 0.001 && <CPill x={Dg.addr[0]} y={Dg.addr[1]} text={`→ ${dns.addr}`} mono anchor={P ? 'start' : 'middle'} o={addrO} c="var(--accent-blue)" />}
          {/* b1: lookups over UDP */}
          {qaO > 0.001 && (
            <g opacity={qaO}>
              {qP > 0.001 && aP < 0.05 && <CPill x={mix(pcEdge + 26, doorX - 26, qP)} y={d1.cy + 7} text="Q" s={19} w={40} />}
              {aP > 0.001 && <CPill x={mix(doorX - 26, pcEdge + 26, aP)} y={d1.cy + 7} text="A" s={19} w={40} c="var(--accent-blue)" />}
              {againO > 0.001 && (
                <g opacity={againO}>
                  <path d={`M ${Dg.retry[0] - 16} ${Dg.retry[1]} A 16 16 0 1 1 ${Dg.retry[0]} ${Dg.retry[1] + 16}`} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
                  <path d={`M ${Dg.retry[0] - 22} ${Dg.retry[1] - 6} L ${Dg.retry[0] - 16} ${Dg.retry[1] + 3} L ${Dg.retry[0] - 8} ${Dg.retry[1] - 5}`} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
                  <Txt x={Dg.retry[0] + 26} y={Dg.retry[1] + 7} s={19} w={700} anchor="start">ask again</Txt>
                </g>
              )}
            </g>
          )}
          {/* b1: zone transfer over TCP */}
          <Txt x={Dg.zone[0]} y={Dg.zone[1]} s={20} w={900} o={zoneO}>{dns.zone}</Txt>
          {copiesO > 0.001 && (() => {
            const [sx, sy] = Dg.stack
            const k = flowP
            const to = [Dg.backup[0], Dg.backup[1] - 70]
            return (
              <g>
                {[0, 1, 2].map(i => (
                  <g key={i} opacity={copiesO} transform={`translate(${mix(sx, to[0], k) + i * 6} ${mix(sy, to[1], k) - i * 6})`}>
                    <rect x="-26" y="-17" width="52" height="34" rx="5" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
                    <line x1="-16" y1="-5" x2="16" y2="-5" stroke="var(--text-secondary)" strokeWidth="2" />
                    <line x1="-16" y1="5" x2="10" y2="5" stroke="var(--text-secondary)" strokeWidth="2" />
                  </g>
                ))}
                {k > 0.5 && <g opacity={0.4}>{[0, 1, 2].map(i => <rect key={i} x={sx - 26 + i * 6} y={sy - 17 - i * 6} width="52" height="34" rx="5" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" strokeDasharray="4 4" />)}</g>}
              </g>
            )
          })()}
          {mainO > 0.001 && (
            <g opacity={mainO}>
              <Device type="server" x={Dg.main[0]} y={Dg.main[1]} s={0.75} t={t} reduced={A.reduced} />
              <Txt x={Dg.main[0]} y={Dg.main[1] + 50} s={19} w={800}>{dns.servers[0]}</Txt>
            </g>
          )}
          {flowP > 0.001 && (
            <g>
              <Arrow x1={Dg.main[0] + 30} y1={Dg.main[1]} x2={Dg.backup[0] - 30} y2={Dg.backup[1]} p={flowP} />
              <DoorTag x={Dg.tcpTag[0]} y={Dg.tcpTag[1]} text="TCP 53" o={flowP} />
              <Device type="server" x={Dg.backup[0]} y={Dg.backup[1]} s={0.75} t={t} reduced={A.reduced} />
              <Txt x={Dg.backup[0]} y={Dg.backup[1] + 50} s={19} w={800}>{dns.servers[1]}</Txt>
              <Check x={Dg.backup[0] + 34} y={Dg.backup[1] - 30} s={0.75} o={completeO} />
            </g>
          )}
          {bigP > 0.001 && bigP < 1 && <CPill x={mix(doorX - 70, pcEdge + 70, bigP)} y={Dg.bigY + 7} text="big answer" s={22} c="var(--accent-blue)" o={clamp(bigP * 6) * clamp((1 - bigP) * 6)} />}
          {bigP >= 1 && <Check x={pcEdge + 16} y={Dg.pc[1] - 36} s={0.75} />}
        </g>
      )}

      {/* ---------- DHCP ladder ---------- */}
      {ladO > 0.001 && (
        <g opacity={ladO}>
          {/* the other PCs on the local network */}
          {othersO > 0.001 && Lg.others.map(([x, y], i) => (
            <g key={i} opacity={othersO}>
              {othersFlash > 0.001 && <circle cx={x} cy={y - 4} r="26" fill="var(--warning)" opacity={0.35 * othersFlash} />}
              <Device type="pc" x={x} y={y} s={P ? 0.45 : 0.55} />
            </g>
          ))}
          <MsgLadder P={P} t={t} reduced={A.reduced} xs={Lg.xs} headY={Lg.headY} lifeTo={Lg.lifeTo}
            actors={[
              { name: dh.actors[0], glow: pcGlow, tag: P ? { text: '', o: 0 } : { text: tagPc > 0.5 ? dh.ports.client : '        ', o: tagSlot } },
              { name: dh.actors[1], tag: P ? { text: '', o: 0 } : { text: tagSrv > 0.5 ? dh.ports.server : '        ', o: tagSlot } },
            ]}
            rows={ladderRows} />
          {/* phone: two-line port tags */}
          {P && tagSlot > 0.001 && [[0, tagPc, dh.ports.client], [1, tagSrv, dh.ports.server]].map(([k, on, txt]) => {
            const [a, bb] = txt.split(' · ')
            const x = k === 0 ? 26 : 512, an = k === 0 ? 'start' : 'end'
            return (
              <g key={k} opacity={tagSlot}>
                <CPill x={x} y={Lg.headY + 26} text={on > 0.5 ? a : '      '} s={19} mono anchor={an} dash={on > 0.5 ? undefined : '5 4'} />
                <Txt x={k === 0 ? 30 : 508} y={Lg.headY + 54} s={19} w={700} anchor={an} fill="var(--text-secondary)" o={on}>{bb}</Txt>
              </g>
            )
          })}
          <CPill x={Lg.stay[0]} y={Lg.stay[1]} text={dh.stay} c="var(--warning)" o={stayO} />
          {msgO > 0.001 && (
            <g opacity={msgO}>
              <Ripple x={Lg.xs[0]} y={Lg.mini} rMax={P ? 60 : 70} t={t} reduced={A.reduced} o={bcRip} />
              <Arrow x1={Lg.xs[0] + 8} y1={Lg.mini} x2={Lg.xs[1] - 8} y2={Lg.mini} p={msgP} dash="9 7" />
              {[Lg.xs[0] + 24, Lg.xs[1] - 24].map(x => <DoorGlyph key={x} x={x} y={Lg.mini - 26} w={16} h={26} o={miniO[1]} lit={fixedHi} />)}
            </g>
          )}
          {/* broadcast above the message, UDP riding it, fixed ports under it (beside the doors at both ends) */}
          {dh.mini.map((m, i) => <CPill key={m} x={(Lg.xs[0] + Lg.xs[1]) / 2} y={Lg.mini + [7, 52, -38][i]} text={m} o={miniO[i]} sw={i === 2 ? 2 + 2 * bcPulse : 2} />)}
          {/* the client has no address and no temporary port yet */}
          {[dh.why.addr, dh.why.port].map((txt, i) => (
            <CPill key={txt} x={Lg.xs[0] + 14} y={(P ? 250 : 236) + i * (P ? 46 : 48)} text={txt} mono anchor="start" c="var(--text-secondary)" o={whyQ[i]} />
          ))}
          {dh.gives.map((g, i) => <CPill key={g} x={Lg.gives[i][0]} y={Lg.gives[i][1]} text={g} c="var(--accent-blue)" o={givesO[i]} />)}
          {ansP > 0.001 && (
            <g opacity={ansP}>
              <Arrow x1={Lg.xs[1] - 8} y1={Lg.ans} x2={Lg.xs[0] + 8} y2={Lg.ans} p={A.p('ans2', 0.8)} dash="8 6" />
              <Txt x={(Lg.xs[0] + Lg.xs[1]) / 2} y={Lg.ans - 11} s={19} w={800}>{dh.why.answer}</Txt>
              <Txt x={P ? 26 : Lg.xs[0] + 12} y={Lg.ans + 24} s={19} w={700} mono anchor="start">:68</Txt>
            </g>
          )}
          {everyO > 0.001 && (
            <g>
              <Ripple x={Lg.xs[0]} y={Lg.ans} rMax={P ? 56 : 64} t={t} reduced={A.reduced} o={everyO} />
              <CPill x={(Lg.xs[0] + Lg.xs[1]) / 2} y={Lg.ans + (P ? 56 : 54)} text={P ? dh.why.bcastShort : dh.why.bcast} o={everyO}
                sw={2 + 2 * agreedHi} c={agreedHi > 0.05 ? 'var(--accent-blue)' : 'var(--text-primary)'} />
            </g>
          )}
          {/* Discover's fields */}
          <CPill x={P ? 270 : Lg.xs[0] + 14} y={R.f1 + 4} text={dh.messages[0].fields[0]} mono anchor={P ? 'middle' : 'start'} o={f1} />
          <CPill x={P ? 270 : Lg.xs[1] - 14} y={R.f2 + 4} text={dh.messages[0].fields[1]} mono anchor={P ? 'middle' : 'end'} o={f2} />
          {hereO > 0.001 && <Qmark x={Lg.q[0]} y={Lg.q[1]} s={0.6 * hereO} o={hereO} />}
          {/* the address on the Offer (phone shows it under the arrow) */}
          {P && <Txt x={270} y={R.offer + 26} s={19} w={700} mono o={A.p('hundred', 0.4)}>{dh.messages[1].addr}</Txt>}
          {/* ghost second server */}
          {ghostO > 0.001 && (
            <g opacity={ghostO}>
              <g opacity={0.45}><Device type="server" x={Lg.ghost[0]} y={Lg.ghost[1]} s={0.7} t={t} reduced={A.reduced} /></g>
              <Txt x={P ? Lg.ghost[0] : 920} y={Lg.ghost[1] + 54} s={19} w={800} anchor={P ? 'middle' : 'end'} fill="var(--text-secondary)" o={chosenO}>{dh.ghost}</Txt>
            </g>
          )}
          {leasedO > 0.001 && (
            <g opacity={leasedO}>
              <CPill x={Lg.leased[0]} y={Lg.leased[1]} text={dh.leased} mono anchor={P ? 'start' : 'middle'} c="var(--accent-blue)" />
              <Check x={P ? Lg.leased[0] + 206 : Lg.leased[0] + 116} y={Lg.leased[1] - 6} s={0.75} />
            </g>
          )}
          {doraO > 0.001 && <CPill x={Lg.dora[0]} y={Lg.dora[1]} text={dh.dora} s={22} anchor={P ? 'start' : 'middle'} o={doraO} sw={2 + 2 * doraHi} c={doraHi > 0.05 ? 'var(--warning)' : 'var(--text-primary)'} />}
          {doraHi > 0.001 && ladderRows.map((r, i) => <rect key={i} x={(Lg.xs[0] + Lg.xs[1]) / 2 - (P ? 70 : 90)} y={r.y - 32} width={P ? 140 : 180} height="26" rx="8" fill="var(--warning)" opacity={0.3 * doraHi} />)}
        </g>
      )}

      {/* ---------- broadcast vs unicast, the relay ---------- */}
      {skO > 0.001 && (
        <g opacity={skO}>
          <rect x={Sg.lan[0]} y={Sg.lan[1]} width={Sg.lan[2]} height={Sg.lan[3]} rx="14" fill={tint('var(--text-secondary)', 6)} stroke="var(--border)" strokeWidth="2" />
          <Txt x={Sg.lan[0] + 14} y={Sg.lan[1] + 24} s={19} w={800} anchor="start" fill="var(--text-secondary)">exam-room network</Txt>
          {anotherO > 0.001 && <rect x={Sg.rem[0] - 6} y={Sg.rem[1] - 6} width={Sg.rem[2] + 12} height={Sg.rem[3] + 12} rx="18" fill="var(--warning)" opacity={0.22 * anotherO} />}
          <rect x={Sg.rem[0]} y={Sg.rem[1]} width={Sg.rem[2]} height={Sg.rem[3]} rx="14" fill={tint('var(--text-secondary)', 6)} stroke="var(--border)" strokeWidth="2" />
          <Txt x={Sg.rem[0] + 14} y={Sg.rem[1] + 24} s={19} w={800} anchor="start" fill="var(--text-secondary)">another network</Txt>
          <clipPath id={`dora-lan-${P ? 'p' : 'd'}`}><rect x={Sg.lan[0]} y={Sg.lan[1]} width={Sg.lan[2]} height={Sg.lan[3]} rx="14" /></clipPath>
          <g clipPath={`url(#dora-lan-${P ? 'p' : 'd'})`}><Ripple x={Sg.pc[0]} y={Sg.pc[1]} rMax={rMax} t={t} reduced={A.reduced} o={Math.min(1, rippleO)} /></g>
          <line x1={Sg.pc[0] + 30} y1={Sg.pc[1]} x2={Sg.sw[0] - 50} y2={Sg.sw[1]} stroke="var(--text-secondary)" strokeWidth="3" />
          <line x1={Sg.sw[0] + 50} y1={Sg.sw[1]} x2={P ? Sg.other[0] - 30 : Sg.other[0] - 30} y2={Sg.other[1]} stroke="var(--text-secondary)" strokeWidth="3" />
          {!P && <line x1={Sg.sw[0] + 50} y1={Sg.sw[1]} x2={Sg.other2[0] - 30} y2={Sg.other2[1]} stroke="var(--text-secondary)" strokeWidth="3" />}
          <line x1={P ? Sg.sw[0] : Sg.sw[0] + 54} y1={P ? Sg.sw[1] + 20 : Sg.sw[1]} x2={P ? Sg.rt[0] : Sg.rt[0] - 30} y2={P ? Sg.rt[1] - 30 : Sg.rt[1]} stroke="var(--text-secondary)" strokeWidth="3" />
          <line x1={P ? Sg.rt[0] : Sg.rt[0] + 30} y1={P ? Sg.rt[1] + 30 : Sg.rt[1]} x2={P ? Sg.srv[0] : Sg.srv[0] - 30} y2={P ? Sg.srv[1] - 36 : Sg.srv[1]} stroke="var(--text-secondary)" strokeWidth="3" />
          <Device type="pc" x={Sg.pc[0]} y={Sg.pc[1]} s={0.7} glow={bump(A.since('flood'), 1)} />
          <Txt x={Sg.pc[0]} y={Sg.pc[1] + 44} s={19} w={800}>exam PC</Txt>
          <Device type="switch" x={Sg.sw[0]} y={Sg.sw[1]} s={0.55} t={t} reduced={A.reduced} />
          <Device type="pc" x={Sg.other[0]} y={Sg.other[1]} s={0.6} glow={bump(A.since('unicast') - 0.6, 1)} />
          {!P && <Device type="pc" x={Sg.other2[0]} y={Sg.other2[1]} s={0.6} />}
          <Device type="router" x={Sg.rt[0]} y={Sg.rt[1]} s={0.8} />
          <Txt x={P ? Sg.rt[0] - 44 : Sg.rt[0]} y={P ? Sg.rt[1] + 7 : Sg.rt[1] + 50} s={19} w={800} anchor={P ? 'end' : 'middle'}>R1</Txt>
          <Device type="server" x={Sg.srv[0]} y={Sg.srv[1]} s={0.75} t={t} reduced={A.reduced} />
          <Txt x={P ? Sg.srv[0] + 40 : Sg.srv[0]} y={P ? Sg.srv[1] + 7 : Sg.srv[1] + 52} s={19} w={800} anchor={P ? 'start' : 'middle'}>DHCP server</Txt>
          {/* the router stops the broadcast */}
          <XBadge x={P ? Sg.rt[0] + 42 : Sg.rt[0] - 46} y={P ? Sg.rt[1] - 24 : Sg.rt[1] - 34} s={0.7} o={rtWall} tone="neutral" />
          {/* unicast: one sender, one receiver */}
          {ucP > 0.001 && <Arrow x1={Sg.pc[0] + 20} y1={Sg.pc[1] - 26} x2={Sg.other[0] - 24} y2={Sg.other[1] - (P ? 26 : 10)} p={ucP} c="var(--accent-blue)" />}
          <CPill x={Sg.bc[0]} y={Sg.bc[1]} text={sk.words[0]} s={21} anchor={Sg.bc[2]} o={bcO} />
          <CPill x={Sg.uc[0]} y={Sg.uc[1]} text={sk.words[1]} s={21} anchor={Sg.uc[2]} c="var(--accent-blue)" o={ucO} />
          <CPill x={Sg.relay[0]} y={Sg.relay[1]} text={sk.relay} anchor={Sg.relay[2]} c="var(--warning)" o={relayO} />
          {passP > 0.001 && (P
            ? <Arrow x1={Sg.rt[0] + 18} y1={Sg.rt[1] + 34} x2={Sg.srv[0] + 18} y2={Sg.srv[1] - 40} p={passP} c="var(--accent-blue)" />
            : <Arrow x1={Sg.rt[0] + 34} y1={Sg.rt[1] - 14} x2={Sg.srv[0] - 34} y2={Sg.srv[1] - 14} p={passP} c="var(--accent-blue)" />)}
          <CPill x={Sg.four[0]} y={Sg.four[1]} text={sk.chip} o={fourO} />
          <LabStrip P={P} x={P ? 24 : 40} y={Sg.lab} w={P ? 492 : 880} lab={v.lab.lab} text={v.lab.text} o={labO} p={labP} />
        </g>
      )}
    </g>
  )
}


// ---------- ntp-time ----------

// a laptop: screen (x, y = top-left, w × h) + base
function Laptop({ x, y, w, h, o = 1, children }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="laptop">
      <rect x={x} y={y} width={w} height={h} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      <path d={`M ${x - 22} ${y + h + 16} L ${x + 6} ${y + h + 2} L ${x + w - 6} ${y + h + 2} L ${x + w + 22} ${y + h + 16} Z`} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" strokeLinejoin="round" />
      {children}
    </g>
  )
}

function Battery({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="battery">
      <rect x="-14" y="-9" width="26" height="18" rx="3" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.5" />
      <rect x="12" y="-4" width="4" height="8" rx="1" fill="var(--warning)" />
      <rect x="-11" y="-6" width="6" height="12" rx="1" fill="var(--warning)" />
    </g>
  )
}

function Wrench({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(-40)`} data-obj="wrench">
      <circle r="15" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" transform="rotate(40)" />
      <path d="M -2 -9 L -2 6 M 2 -9 L 2 6" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
      <path d="M -6 -12 A 6 6 0 0 0 6 -12" fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

function WinIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="windows login">
      {[[-12, -12], [1, -12], [-12, 1], [1, 1]].map(([a, c], i) => <rect key={i} x={a} y={c} width="11" height="11" rx="1.5" fill={tint('var(--accent-blue)', 60)} stroke="var(--text-primary)" strokeWidth="1.5" />)}
    </g>
  )
}

const NTP_TIMES = [[10, 10], [9, 47], [10, 32], [3, 5]]

function NtpTime({ A, P, scene }) {
  const v = scene.visual
  const t = A.t
  const strip = [
    { lit: 1, tick: 1 },
    { lit: 1, tick: 1 },
    { lit: A.p('time', 0.4), glow: bump(A.since('time'), 1.4) + A.p('time4', 0.4) * (1 - A.p('sync4', 0.4, 1.0)), tick: A.p('works', 0.4) },
  ]
  // b0: four clocks snap into sync
  const clocksO = 1 - A.p('strata', 0.5)
  const syncK = A.p('sync', 0.9, 0, easeInOut)
  const C0 = P
    ? { at: [[160, 206], [380, 206], [160, 336], [380, 336]], r: 38, door: [270, 446], ms: [270, 500], pill: [270, 566] }
    : { at: [[240, 236], [400, 236], [560, 236], [720, 236]], r: 42, door: [400, 380], ms: [620, 380], pill: [480, 452] }
  const devs = ['firewall', 'switch', 'server', 'laptop']
  const doorO = A.p('ntp', 0.4) * clocksO
  const msO = A.p('milliseconds', 0.4) * clocksO
  const memO = A.p('memory', 0.4) * clocksO
  // b1: strata pyramid
  const pyrIn = A.p('strata', 0.6)
  const shrink = A.p('care', 0.7, 0, easeInOut)
  const pyrO = pyrIn * (P ? 1 - A.p('care', 0.5) : 1) * (1 - A.p('#3', 0.5))
  const Py = P
    ? { cx: 127, ys: [150, 222, 300, 378, 446], w0: 50, dw: 40, lblX: 250 }
    : { cx: 250, ys: [140, 210, 280, 350, 420], w0: 90, dw: 80, lblX: 470 }
  const half = y => (Py.w0 + ((y - Py.ys[0]) / (Py.ys[4] - Py.ys[0])) * Py.dw * 4) / 2
  const tierKeys = ['zero', 'st1', 'st2', 'down']
  const tierO = tierKeys.map(k => A.p(k, 0.4))
  const lblO = 1 - shrink
  const labO = A.p('thirteen', 0.4) * (1 - shrink)
  const recO = A.p('records', 0.4)
  const r1O = A.p('r1', 0.4)
  const learnP = A.p('learning', 0.8)
  const stepK = A.p('step', 0.8, 0, easeInOut)
  const plusO = A.p('step', 0.4, 0.6) * (1 - shrink)
  const band = i => (Py.ys[i] + Py.ys[i + 1]) / 2
  const recPos = [Py.cx - (P ? 30 : 40), band(1)]
  const r1Pos = [Py.cx + (P ? 34 : 50), mix(band(1), band(2), stepK)]
  const pyrT = P ? '' : `translate(${mix(0, 40, shrink)} ${mix(0, 140, shrink)}) scale(${mix(1, 0.4, shrink)}) translate(0 0)`
  // b2: three reasons
  const cards = P
    ? [[24, 128, 492, 150], [24, 296, 492, 150], [24, 464, 492, 150]]
    : [[230, 140, 220, 280], [470, 140, 220, 280], [710, 140, 220, 280]]
  const slotO = A.p('three', 0.4)
  const titleKeys = ['logs', 'logins', 'certificates']
  const titleO = titleKeys.map(k => A.p(k, 0.4))
  const c12O = 1 - A.p('#3', 0.5)
  const stripsO = A.p('incident', 0.4)
  const align = A.p('line', 0.8, 0, easeInOut)
  const scr = A.p('scramble', 0.6, 0, backOut)
  const winO = A.p('windows', 0.4), fiveO = A.p('five', 0.4), puzO = A.p('puzzle', 0.35)
  // b3–b4: the laptop puzzle
  const pz = v.puzzle
  const card3To = P ? [[24, 122, 492, 100], [24, 500, 492, 140]] : [[710, 140, 210, 110], [540, 250, 380, 150]]
  const c3a = A.p('#3', 0.6, 0, easeInOut), c3b = A.p('dates', 0.7, 0, easeInOut)
  const lerpR = (r0, r1, k) => r0.map((q, i) => mix(q, r1[i], k))
  const card3 = c3b > 0 ? lerpR(card3To[0], card3To[1], c3b) : lerpR(cards[2], card3To[0], c3a)
  const Lp = P ? { x: 160, y: 236, w: 220, h: 140, chips: 446 } : { x: 170, y: 180, w: 300, h: 180, chips: 0 }
  const lapO = A.p('repair', 0.5)
  const wrenchO = A.p('repair', 0.4, 0.3)
  const warnO = A.p('private', 0.5) * (1 - A.p('works', 0.4))
  const okPage = A.p('works', 0.5)
  const chipKeys = ['plain', 'other', 'dns']
  const chipO = chipKeys.map(k => A.p(k, 0.4) * (1 - A.p('dates', 0.4)))
  const brokenO = A.p('broken', 0.4) * (1 - A.p('time4', 0.4))
  const battO = A.p('battery', 0.4)
  const janO = A.p('january', 0.4)
  const syncO = A.p('sync4', 0.5)
  const certFill = A.p('dates', 0.5, 0.5)
  const neqO = A.p('dates', 0.4, 1.2)
  // b4 «sync»: the card's clock line retypes to "today" and its ≠ turns into a ✓
  const fixP = A.p('sync4', 0.8, 0.3)
  const notValidO = A.p('valid', 0.4) * (1 - A.p('sync4', 0.4))
  const spottedO = A.p('spotted', 0.4), shareO = A.p('share', 0.4), tsO = A.p('troubleshooting', 0.35)
  const clockTxt = syncO > 0.5 ? 'today' : pz.clock
  const desk = !P

  return (
    <g>
      <ServiceStrip P={P} names={['DNS', 'DHCP', 'NTP']} st={strip} t={t} reduced={A.reduced} />
      {brokenO > 0.001 && <Qmark x={P ? 270 : 480} y={P ? 106 : 136} s={0.65 * brokenO} o={brokenO} />}

      {/* b0: clocks */}
      {clocksO > 0.001 && (
        <g opacity={clocksO}>
          {C0.at.map(([x, y], i) => {
            const [h0, m0] = NTP_TIMES[i]
            const [h1, m1] = NTP_TIMES[0]
            const mm = mix(h0 * 60 + m0, h1 * 60 + m1, syncK)
            return (
              <g key={i}>
                <ClockFace x={x} y={y} r={C0.r} h={Math.floor(mm / 60)} m={mm % 60} c={syncK > 0.98 ? 'var(--accent-blue)' : 'var(--text-primary)'} sec={A.reduced ? null : mix([12, 41, 27, 5][i], 0, syncK) + t} />
                <Txt x={x} y={y + C0.r + 28} s={19} w={800}>{devs[i]}</Txt>
              </g>
            )
          })}
          {syncK >= 1 && <Ring x={P ? 270 : 480} y={P ? 271 : 236} s={A.since('sync') - 0.9} r={P ? 90 : 120} reduced={A.reduced} />}
        </g>
      )}
      <DoorTag x={C0.door[0]} y={C0.door[1]} text={v.door} o={doorO} />
      <CPill x={C0.ms[0]} y={C0.ms[1] + 7} text={v.ms} o={msO} />
      <CPill x={C0.pill[0]} y={C0.pill[1]} text={v.pill} s={22} sw={2.5} o={memO} />

      {/* b1: the strata ladder */}
      {pyrO > 0.001 && (
        <g opacity={pyrO}>
          <g transform={pyrT}>
            {[0, 1, 2, 3].map(i => {
              const y0 = Py.ys[i], y1 = Py.ys[i + 1]
              const o = Math.max(0.35, tierO[i])
              return (
                <g key={i} opacity={pyrIn * o}>
                  <path d={`M ${Py.cx - half(y0)} ${y0} L ${Py.cx + half(y0)} ${y0} L ${Py.cx + half(y1)} ${y1} L ${Py.cx - half(y1)} ${y1} Z`} fill={tierO[i] > 0.5 ? tint('var(--accent-blue)', 10 + 6 * (3 - i)) : 'none'} stroke="var(--text-secondary)" strokeWidth="2.5" strokeLinejoin="round" />
                  {i === 3 && tierO[3] > 0.001 && [-30, -10, 10, 30].map(dx => <circle key={dx} cx={Py.cx + dx * (P ? 1.4 : 2)} cy={band(3)} r="5" fill="var(--text-secondary)" />)}
                </g>
              )
            })}
            {tierO[0] > 0.001 && <ClockFace x={Py.cx} y={band(0) + 6} r={P ? 18 : 22} o={tierO[0]} c="var(--accent-blue)" />}
            {recO > 0.001 && (
              <g opacity={recO}>
                <Device type="server" x={recPos[0]} y={recPos[1]} s={P ? 0.5 : 0.6} t={t} reduced={A.reduced} />
              </g>
            )}
            {r1O > 0.001 && (
              <g opacity={r1O}>
                {learnP > 0.001 && <Arrow x1={recPos[0] + (P ? 16 : 20)} y1={recPos[1]} x2={r1Pos[0] - (P ? 18 : 24)} y2={r1Pos[1]} p={learnP} c="var(--accent-blue)" />}
                <Device type="router" x={r1Pos[0]} y={r1Pos[1]} s={P ? 0.5 : 0.62} />
                <Txt x={r1Pos[0] + (P ? 0 : 34)} y={r1Pos[1] + (P ? 33 : 7)} s={19} w={800} anchor={P ? 'middle' : 'start'} o={1 - shrink}>R1</Txt>
                <CPill x={r1Pos[0] + (P ? 44 : 84)} y={r1Pos[1] - (P ? 14 : 8)} text="+1" s={19} c="var(--warning)" o={plusO} w={44} />
              </g>
            )}
          </g>
          {lblO > 0.001 && (
            <g opacity={lblO}>
              {v.strata.map((l, i) => <Txt key={l} x={Py.lblX} y={band(i) + 7} s={P ? 19 : 21} w={800} anchor="start" o={tierO[i]}>{l}</Txt>)}
              <Txt x={Py.lblX + (P ? 0 : 28)} y={band(1) + 31} s={19} w={700} anchor="start" fill="var(--purple-text)" o={recO}>{`Records: ${v.lab.records}`}</Txt>
              <Txt x={Py.lblX} y={band(3) + 7} s={19} w={700} anchor="start" fill="var(--text-secondary)" o={tierO[3]}>3 · and so on down</Txt>
              <CPill x={P ? 270 : 860} y={P ? 500 : 150} text={v.lab.text} c="var(--purple-text)" fill={tint('var(--accent-purple)', 14)} o={labO} />
            </g>
          )}
        </g>
      )}

      {/* b2: three reasons */}
      {slotO > 0.001 && cards.map((cd, i) => {
        const [x, y, w, h] = i === 2 ? card3 : cd
        const o = slotO * (i < 2 ? c12O : 1)
        if (o <= 0.001) return null
        const filled = titleO[i] > 0.5
        return (
          <g key={i} opacity={o} data-obj={`reason ${i + 1}`}>
            <rect x={x} y={y} width={w} height={h} rx="14" fill={filled ? 'var(--surface)' : 'none'} stroke={filled ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={filled ? 2.5 : 2} strokeDasharray={filled ? undefined : '7 6'} />
            <Txt x={x + 18} y={y + 32} s={P ? 22 : 22} w={900} anchor="start" o={titleO[i]}>{v.reasons[i]}</Txt>
            {i === 0 && stripsO > 0.001 && v.logs.map((lg, k) => {
              const off = (P ? [-40, 30, -16] : [-22, 18, -10])[k]
              const scramble = (P ? [40, -36, 24] : [18, -22, 12])[k]
              const dx = (1 - align) * off + scr * scramble
              const sy = y + (P ? 64 : 76) + k * (P ? 28 : 58)
              const sx = x + (P ? 170 : 34), sw = P ? 220 : 150
              return (
                <g key={lg} opacity={stripsO}>
                  {!P && <Txt x={sx} y={sy - 6} s={19} w={700} anchor="start" fill="var(--text-secondary)">{lg}</Txt>}
                  {P && <Txt x={x + 18} y={sy + 13} s={19} w={700} anchor="start" fill="var(--text-secondary)">{lg}</Txt>}
                  <rect x={sx + dx} y={sy} width={sw} height={P ? 18 : 20} rx="4" fill={scr > 0.5 ? tint('var(--warning)', 30) : tint('var(--accent-blue)', 24)} stroke={scr > 0.5 ? 'var(--warning)' : 'var(--text-secondary)'} strokeWidth="1.8" />
                  <line x1={sx + dx + sw * 0.5} y1={sy} x2={sx + dx + sw * 0.5} y2={sy + (P ? 18 : 20)} stroke="var(--text-primary)" strokeWidth="3" />
                </g>
              )
            })}
            {i === 0 && align > 0.001 && <line x1={x + (P ? 280 : 109)} y1={y + (P ? 54 : 60)} x2={x + (P ? 260 : 110)} y2={y + (P ? 142 : 210)} stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="5 5" opacity={align * (1 - scr * 0.5)} />}
            {i === 1 && (
              <g>
                <WinIcon x={x + (P ? 60 : 50)} y={y + (P ? 92 : 104)} o={winO} />
                <Txt x={x + (P ? 90 : 18)} y={y + (P ? 99 : 160)} s={19} w={700} anchor="start" o={winO}>work-account login</Txt>
                <CPill x={x + (P ? 400 : w / 2)} y={y + (P ? 99 : 220)} text={v.skew} s={22} c="var(--warning)" o={fiveO} />
              </g>
            )}
            {i === 2 && <Qmark x={x + w - 40} y={y + (P ? 40 : 30)} s={0.7 * puzO} o={puzO * (1 - A.p('dates', 0.3))} />}
            {i === 2 && certFill > 0.001 && (
              <g opacity={certFill}>
                <Txt x={x + 18} y={y + (P ? 76 : 80)} s={P ? 20 : 21} w={800} anchor="start">{pz.cert[0]}</Txt>
                <Txt x={x + 18} y={y + (P ? 112 : 120)} s={P ? 20 : 21} w={800} anchor="start">{fixP > 0.001 ? `${pz.fixed[0]}${typed(pz.fixed[1], fixP)}` : pz.cert[1].replace(' ≠', '')}</Txt>
                <Txt x={x + w - 34} y={y + (P ? 100 : 106)} s={36} w={900} fill="var(--warning)" o={neqO * (1 - clamp(fixP * 4))}>≠</Txt>
                <Check x={x + w - 34} y={y + (P ? 88 : 94)} s={0.75} o={clamp(fixP * 1.5 - 0.5)} />
              </g>
            )}
          </g>
        )
      })}
      {notValidO > 0.001 && <CPill x={P ? 500 : 730} y={P ? 534 : 432} anchor={P ? 'end' : 'middle'} text={pz.notValid} c="var(--error)" tc="var(--error-text)" fill={tint('var(--error)', 16)} o={notValidO} />}

      {/* b3–b4: the laptop */}
      {lapO > 0.001 && (
        <Laptop x={Lp.x} y={Lp.y} w={Lp.w} h={Lp.h} o={lapO}>
          {warnO > 0.001 && (
            <g opacity={warnO}>
              <rect x={Lp.x + 8} y={Lp.y + 8} width={Lp.w - 16} height={Lp.h - 16} rx="6" fill={tint('var(--error)', 22)} stroke="var(--error)" strokeWidth="2" />
              <Txt x={Lp.x + Lp.w / 2} y={Lp.y + Lp.h / 2 + (P ? -2 : 0)} s={P ? 19 : 21} w={800} fill="var(--error-text)">Your connection</Txt>
              <Txt x={Lp.x + Lp.w / 2} y={Lp.y + Lp.h / 2 + (P ? 22 : 26)} s={P ? 19 : 21} w={800} fill="var(--error-text)">is not private</Txt>
            </g>
          )}
          {okPage > 0.001 && (
            <g opacity={okPage}>
              <AddrBar x={Lp.x + 16} y={Lp.y + Lp.h / 2 + 10} w={Lp.w - 32} text="booking…" lock={1} />
              <Check x={Lp.x + Lp.w - 22} y={Lp.y + Lp.h - 26} s={0.75} />
              <Burst x={Lp.x + 38} y={Lp.y + Lp.h / 2 + 8} s={A.since('works')} r={24} reduced={A.reduced} />
            </g>
          )}
          <Wrench x={Lp.x - 6} y={Lp.y + 4} o={wrenchO} />
          <Battery x={Lp.x + 30} y={Lp.y + Lp.h + 30} o={battO} />
          {janO > 0.001 && <CPill x={Lp.x + Lp.w - 10} y={Lp.y + 30} text={clockTxt} anchor="end" c={syncO > 0.5 ? 'var(--accent-blue)' : 'var(--warning)'} o={janO} />}
          {syncO > 0.001 && <Check x={Lp.x + Lp.w + 14} y={Lp.y + 24} s={0.7} o={syncO} />}
        </Laptop>
      )}
      {pz.chips.map((c, i) => {
        const o = chipO[i]
        if (o <= 0.001) return null
        const pos = P ? [[98, Lp.chips], [264, Lp.chips], [420, Lp.chips]][i] : [[620, 300], [620, 352], [620, 404]][i]
        return <CPill key={c} x={pos[0]} y={pos[1]} text={c} o={o} anchor={desk ? 'start' : 'middle'} />
      })}
      {spottedO > 0.001 && (
        <g>
          <CPill x={P ? 270 : 730} y={P ? 140 : 148} text={pz.spotted} o={spottedO} />
          <CPill x={P ? 270 : 730} y={P ? 196 : 204} text={pz.share} o={shareO} c="var(--accent-blue)" />
          <Check x={P ? 270 + pw(pz.share) / 2 + 22 : 730 + pw(pz.share) / 2 + 22} y={P ? 190 : 198} s={0.75} o={tsO} />
        </g>
      )}
    </g>
  )
}

registerAnims({ 'file-movers': FileMovers, 'web-mail': WebMail, 'dora-ladder': DoraLadder, 'ntp-time': NtpTime })
