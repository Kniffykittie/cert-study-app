'use client'
// Chapter 1.3 (cloud concepts) video scenes, part A: the cold open (cloud-rush), the title (title-cloud), what the cloud
// is (cloud-what: on-prem vs cloud, then the five NIST characteristics as tiles) and shared responsibility
// (shared-resp: the electricity story, where it breaks, the two-band bar). Source of truth:
// docs/video-plans/network-plus-1-3.md (APPROVED v3), scenes 1, 2, 5 and 6. Cue keys come from ch-1-3-lesson.js.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Appl, Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { MiniChart, OutPill } from '@/components/guide/lessonAnims/np-1-3'

const { Txt, Device, DevShape, Pill, Arrow, Burst, XBadge, Qmark, Check, tint, clamp, mix, bump, typed, wrapText } = KIT

// rough text width (the house fonts run ≈ 0.55 em per character at weight 700–800)
const tw = (text, s) => String(text).length * s * 0.55

// ---------- small drawings used only in these scenes ----------

// a dollar sign drawn as a path (so the open scene's cloud tint never has to clear it as text)
function Dollar({ x, y, s = 1, c = 'var(--text-primary)' }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M 5 -6 Q 2 -10 -2 -9 Q -7 -7 -5 -3 Q -3 0 2 1 Q 7 3 5 7 Q 2 10 -3 9 Q -6 8 -6 6 M 0 -12 L 0 12" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
}

// a round dial with a needle (angle in degrees, 0 = pointing right, -90 = up)
function Dial({ x, y, r = 15, angle = -90, o = 1, money }) {
  if (o <= 0.001) return null
  const a = (angle * Math.PI) / 180
  return (
    <g opacity={o} data-obj="meter">
      <circle cx={x} cy={y} r={r} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      {money && <Dollar x={x - r * 0.42} y={y} s={r / 22} />}
      <line x1={x} y1={y} x2={x + Math.cos(a) * r * 0.78} y2={y + Math.sin(a) * r * 0.78} stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />
      <circle cx={x} cy={y} r="2.5" fill="var(--text-primary)" />
    </g>
  )
}

// a half-circle gauge (measured service)
function Gauge({ x, y, r = 28, p = 0, o = 1 }) {
  if (o <= 0.001) return null
  const ang = ((mix(-170, -40, p) + (p < 1 ? 14 * Math.sin(p * 14) * (1 - p) : 0)) * Math.PI) / 180
  return (
    <g opacity={o} data-obj="usage meter">
      <path d={`M ${x - r} ${y} A ${r} ${r} 0 0 1 ${x + r} ${y} Z`} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      {[-150, -120, -90, -60, -30].map(d => {
        const a = (d * Math.PI) / 180
        return <line key={d} x1={x + Math.cos(a) * r * 0.72} y1={y + Math.sin(a) * r * 0.72} x2={x + Math.cos(a) * r * 0.9} y2={y + Math.sin(a) * r * 0.9} stroke="var(--text-secondary)" strokeWidth="2" />
      })}
      <line x1={x} y1={y - 2} x2={x + Math.cos(ang) * r * 0.8} y2={y - 2 + Math.sin(ang) * r * 0.8} stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />
      <circle cx={x} cy={y - 2} r="3" fill="var(--text-primary)" />
    </g>
  )
}

function Moon({ x, y, s = 1 }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M 1.46 -11.91 A 12 12 0 1 0 10.41 5.99 A 10 10 0 0 1 1.46 -11.91 Z" fill="var(--warning)" />
}

function Mobile({ x, y, s = 1, o = 1, grey = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o * mix(1, 0.45, grey)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="phone">
      <rect x="-11" y="-18" width="22" height="36" rx="4" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <rect x="-7" y="-13" width="14" height="20" rx="1.5" fill={tint('var(--accent-blue)', 40)} />
      <circle cx="0" cy="12" r="1.8" fill="var(--text-primary)" />
      {grey > 0.001 && <line x1={-16} y1={16} x2={mix(-16, 16, grey)} y2={mix(16, -16, grey)} stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />}
    </g>
  )
}

function Laptop({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="laptop">
      <rect x="-17" y="-14" width="34" height="22" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <rect x="-13" y="-10" width="26" height="14" rx="1" fill={tint('var(--accent-blue)', 40)} />
      <path d="M -22 10 L 22 10 L 18 15 L -18 15 Z" fill="var(--text-primary)" />
    </g>
  )
}

function Bolt({ x, y, s = 1, c = 'var(--warning)' }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M 3 -16 L -9 3 L -1 3 L -4 16 L 9 -3 L 1 -3 Z" fill={c} stroke="var(--text-primary)" strokeWidth="1.5" strokeLinejoin="round" />
}

function PriceTag({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="price tag">
      <path d="M -18 -11 L 8 -11 L 18 0 L 8 11 L -18 11 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="9" cy="0" r="2.5" fill="var(--text-primary)" />
      <Dollar x={-5} y={0} s={0.7} />
    </g>
  )
}

function Wrench({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s}) rotate(-40)`} data-obj="wrench">
      <rect x="-3.5" y="-4" width="7" height="22" rx="3" fill="var(--text-primary)" />
      <path d="M -9 -14 A 9 9 0 1 0 9 -14 L 4 -9 L 4 -16 L -4 -16 L -4 -9 Z" fill="var(--text-primary)" />
    </g>
  )
}

function Pylon({ x, y0, y1, o = 1 }) {
  if (o <= 0.001) return null
  const h = y1 - y0
  const at = f => y0 + h * f
  const half = f => mix(6, 22, f)
  return (
    <g opacity={o} data-obj="pylon" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round">
      <path d={`M ${x - 22} ${y1} L ${x - 6} ${y0} L ${x + 6} ${y0} L ${x + 22} ${y1}`} />
      {[0.12, 0.4, 0.7].map(f => <line key={f} x1={x - 28 - 6 * (f === 0.12)} y1={at(f)} x2={x + 28 + 6 * (f === 0.12)} y2={at(f)} />)}
      {[[0.12, 0.4], [0.4, 0.7], [0.7, 1]].map(([a, c]) => <path key={a} d={`M ${x - half(a)} ${at(a)} L ${x + half(c)} ${at(c)} M ${x + half(a)} ${at(a)} L ${x - half(c)} ${at(c)}`} strokeWidth="1.5" />)}
    </g>
  )
}

function Factory({ x, y, o = 1 }) {
  // x, y = top-left of the walls; walls 140 × 130, a sawtooth roof above, a chimney at the left
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="factory">
      <rect x={x + 10} y={y - 60} width="14" height="40" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      <path d={`M ${x} ${y + 130} L ${x} ${y - 28} L ${x + 46} ${y - 4} L ${x + 46} ${y - 28} L ${x + 93} ${y - 4} L ${x + 93} ${y - 28} L ${x + 140} ${y - 4} L ${x + 140} ${y + 130} Z`} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" strokeLinejoin="round" />
      {[16, 58, 100].map(dx => <rect key={dx} x={x + dx} y={y + 30} width="24" height="20" rx="2" fill={tint('var(--accent-blue)', 30)} stroke="var(--text-secondary)" strokeWidth="1.5" />)}
      <rect x={x + 58} y={y + 88} width="24" height="42" rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.5" />
    </g>
  )
}

function Generator({ x, y, o = 1 }) {
  // centred box 76 × 46
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="generator">
      <rect x={x - 38} y={y - 23} width="76" height="46" rx="6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <circle cx={x - 18} cy={y} r="11" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
      <line x1={x - 18} y1={y - 11} x2={x - 18} y2={y + 11} stroke="var(--text-secondary)" strokeWidth="2" />
      <Bolt x={x + 16} y={y} s={0.85} />
    </g>
  )
}

function Bill({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="bill">
      <path d="M -15 -20 L 15 -20 L 15 18 L 10 14 L 5 18 L 0 14 L -5 18 L -10 14 L -15 18 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="-9" y1="-12" x2="9" y2="-12" stroke="var(--text-secondary)" strokeWidth="2" />
      <line x1="-9" y1="-5" x2="3" y2="-5" stroke="var(--text-secondary)" strokeWidth="2" />
      <Dollar x={2} y={6} s={0.55} />
    </g>
  )
}

// a plain door (the remote-login port left open) — not the internet gateway's arched door glyph
function OpenDoor({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="open port">
      <rect x="-12" y="-17" width="24" height="34" rx="2" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2.5" />
      <path d="M -12 -17 L 4 -12 L 4 21 L -12 17 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="0" cy="3" r="1.8" fill="var(--text-primary)" />
    </g>
  )
}

// a tiny lock badge (surface disc + lock glyph)
function LockBadge({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="lock">
      <circle r="14" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      <g transform="translate(0 -2) scale(0.6)"><Glyph kind="lock" c="var(--text-primary)" /></g>
    </g>
  )
}

const popScale = (p, k = 0.8) => (p >= 1 ? 1 : mix(k, 1, p))
// a group that pops in (backOut progress) around its own centre; it stays faint until it is nearly full size, so a
// label is never readable while it is still small
const Pop = ({ x, y, p, children }) => p > 0.001 && (
  <g opacity={clamp(p * 1.6 - 0.2)} transform={`translate(${x} ${y}) scale(${popScale(p)}) translate(${-x} ${-y})`}>{children}</g>
)

// ---------- 1 · open: two problems for Dana (cloud-rush) ----------

// Dana's badge (the D disc from DanaBubble) + one line of text in a pill, centred on x
function DanaTag({ x, y, w, text, o = 1, fs = 20 }) {
  if (o <= 0.001) return null
  const l = x - w / 2
  return (
    <g opacity={Math.min(1, o)} data-obj="dana">
      <rect x={l} y={y - 20} width={w} height={40} rx="20" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.5" />
      <circle cx={l + 22} cy={y} r={13} fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="2" />
      <Txt x={l + 22} y={y + 7} s={19} w={900}>D</Txt>
      <Txt x={l + 44} y={y + 7} s={fs} w={800} anchor="start">{text}</Txt>
    </g>
  )
}

const SPIKE_I = 12 // the tallest vaccination-season week in MiniChart's data
const SPIKE_V = 0.852 // its height at 3× (fraction of the chart height)
const PEAK_V = 0.86 // MiniChart's flat capacity line
function rushChart(P, k) {
  const c = P ? { x: 110, y: mix(100, 70, k), w: 406, h: mix(410, 140, k) } : { x: mix(60, 40, k), y: 130, w: mix(560, 520, k), h: 310 }
  c.bw = c.w / 52
  c.base = c.y + c.h
  c.peakY = c.y + c.h * (1 - PEAK_V)
  c.bar = i => c.x + (i + 0.5) * c.bw
  return c
}

// the problem-2 panel's contents (desktop: after the panel has grown to x 590–924)
const SEC = {
  D: { db: [690, 268], dbS: 1, lock: [716, 292], chips: [[690, 350], [690, 391]], upd: [866, 130], updS: 0.75, updLbl: [866, 180],
    out: [716, 238, 826, 152], moon: [630, 132], am: [706, 132], wall: [785, 256, 10, 84], inA: [905, 298, 802, 298], net: [905, 278, 'end'],
    x: [790, 298], noway: [862, 326], pill: [757, 450], q2: [730, 37] },
  P: { db: [270, 425], dbS: 0.85, lock: [292, 446], chips: [[270, 500], [270, 540]], upd: [440, 405], updS: 0.6, updLbl: [440, 450],
    out: [298, 410, 398, 404], moon: [342, 326], am: [420, 326], wall: [170, 393, 10, 64], inA: [44, 425, 163, 425], net: [44, 405, 'start'],
    x: [175, 425], noway: [110, 470], pill: [270, 604], q2: [190, 323] },
}

// the big cloud tint behind both problems (desktop b3): its body runs past the frame on three sides, so the only edge
// on screen is the scalloped top, kept in the empty band between the headers (y ≤ 51) and the panels (y ≥ 115)
const CLOUD_TINT = (() => {
  let d = 'M -20 600 L -20 84'
  for (let x = -20; x < 980; x += 100) d += ` Q ${x + 50} 68 ${x + 100} 84`
  return d + ' L 980 600 Z'
})()

function CloudRush({ A, P }) {
  const t = A.t
  const k = A.p('second', 0.8, 0, easeInOut)
  const C = rushChart(P, k)
  const S = P ? SEC.P : SEC.D
  const fs = P ? 19 : 20
  // ---- b0: the year chart ----
  const hdr1 = A.p('two', 0.45)
  const mentor = A.p('mentor', 0.45, 0, backOut)
  const mentorOut = A.p('calendar', 0.5)
  const grow = A.p('calendar', 1.2, 0, easeInOut)
  const axis = A.p('calendar', 1.0)
  const spike = A.p('spring', 1.0, 0, easeInOut)
  const x3 = A.p('triple', 0.45, 0, backOut)
  const six = A.p('six', 0.5)
  const sc = A.since('calms')
  const bounce = !A.reduced && sc >= 0 && sc < 1.3 ? 0.1 * Math.sin(sc * 10) * Math.exp(-sc * 3) : 0
  // ---- b1: the server sized for the peak ----
  const srv = A.p('server', 0.45, 0, backOut)
  const room = A.p('office', 0.8)
  const cap = A.p('busiest', 1.0, 0, easeInOut)
  const peakLbl = A.p('year', 0.4)
  const band = A.p('fortysix', 0.6)
  const meter = A.p('paid', 0.35, 0, backOut)
  const ps = A.since('paid')
  const meterAng = -90 + (Math.min(Math.floor(Math.max(0, ps) / 0.3), 40) * 36)
  const led = A.since('powered')
  const ledOn = led < 0 ? 0 : led > 1.5 ? 1 : (Math.floor(led / 0.25) % 2 === 0 ? 1 : 0.15)
  const zs = A.since('bored')
  // ---- b2: the security problem ----
  const sec = A.p('second', 0.45)
  const db = A.p('database', 0.45, 0, backOut)
  const chip1 = A.p('phone', 0.4, 0, backOut), chip2 = A.p('phone', 0.4, 1.2, backOut)
  const upd = A.p('updates', 0.4)
  const outArr = A.p('updates', 1.0, 0.2, easeInOut)
  const am = A.p('am', 0.45, 0, backOut)
  const wall = A.p('nobody', 0.3)
  const inArr = A.p('nobody', 0.8, 0.15, easeInOut)
  const xo = A.p('nobody', 0.35, 0.95, backOut)
  const noway = A.p('nobody', 0.4, 1.2)
  const pillP = A.p('out', 1.0, 0, t => t)
  const pillO = A.p('out', 0.25)
  // ---- b3: both, today's class, Dana, the cloud ----
  const q1 = A.p('both', 0.45, 0, backOut), q2 = A.p('both', 0.45, 0.2, backOut)
  const cls = A.p('class', 0.45, 0, backOut)
  const dana = A.p('dana', 0.5, 0, backOut)
  const cloud = A.p('cloud', 0.9, 0, easeInOut)

  const chartProps = { y: C.y, w: C.w, h: C.h, grow, spike, cap, band, axis, P, label: 'idle: 46 weeks' }
  const splitX = C.x + 15 * C.bw
  // server + back office: desktop above the chart's top-left, phone in the left gutter at peak height
  const sv = P ? { x: 62, y: C.peakY, s: 0.5, room: [32, C.peakY - 36, 60, 72] } : { x: C.x + 38, y: 97, s: 0.55, room: [C.x + 4, 62, 68, 66] }
  const mt = P ? [62, C.peakY + 80] : [C.x + 42, 150]
  const roomLen = 2 * (sv.room[2] + sv.room[3])
  const spikeTop = C.base - SPIKE_V * C.h * (spike >= 1 ? 1 : (1 + 2 * spike) / 3)
  const x9 = C.x + 9 * C.bw, x15 = C.x + 15 * C.bw
  const brY = C.base + (P ? 34 : 36)
  // desktop problem-2 panel grows on «second»; phone's appears then
  const pnl = P ? [28, 298, 484, 346] : [mix(660, 590, k), 70, mix(260, 334, k), mix(370, 414, k)]
  const pnlO = P ? sec : A.p('two', 0.5)
  const qBig = P ? 0 : 0.28 * (1 - k) * A.p('two', 0.5)

  return (
    <g>
      {/* the cloud tint sits behind everything (desktop) */}
      {!P && cloud > 0.001 && <path d={CLOUD_TINT} fill={tint('var(--accent-blue)', 40)} opacity={0.35 * cloud} transform={`translate(0 ${12 * (1 - cloud)})`} data-obj="cloud tint" />}

      {/* ---- problem 1: the chart ---- */}
      <g data-obj="problem 1">
        <Txt x={P ? 24 : C.x} y={P ? 42 : 44} s={22} w={900} anchor="start" o={hdr1}>Problem 1</Txt>
        <line x1={C.x} y1={C.y} x2={C.x} y2={C.base} stroke="var(--border)" strokeWidth="2" opacity="0.7" />
        {bounce === 0 ? <MiniChart x={C.x} {...chartProps} /> : (
          <>
            {/* «calms»: only the bars after the rush bounce; the month labels and baseline stay put (drawn once) */}
            <defs>
              <clipPath id="cr-left"><rect x={0} y={0} width={splitX} height={P ? 675 : 540} /></clipPath>
              <clipPath id="cr-right"><rect x={splitX} y={0} width={P ? 540 : 960} height={P ? 675 : 540} /></clipPath>
            </defs>
            <MiniChart x={C.x} {...chartProps} grow={0} />
            <g clipPath="url(#cr-left)"><MiniChart x={C.x} {...chartProps} axis={0} /></g>
            <g clipPath="url(#cr-right)"><g transform={`translate(0 ${C.base}) scale(1 ${1 - bounce}) translate(0 ${-C.base})`}><MiniChart x={C.x} {...chartProps} axis={0} /></g></g>
          </>
        )}
        {/* ×3 on the tallest spring week, "6 weeks" under the rush */}
        <Pop x={C.bar(SPIKE_I)} y={spikeTop - 30} p={x3}><Pill x={C.bar(SPIKE_I)} y={spikeTop - 24} text="×3" s={fs} c="var(--text-primary)" /></Pop>
        {six > 0.001 && (
          <g opacity={six * (P ? 1 - k : 1)}>
            <path d={`M ${x9} ${brY} L ${x9} ${brY + 6} L ${x15} ${brY + 6} L ${x15} ${brY}`} fill="none" stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />
            <Txt x={(x9 + x15) / 2} y={brY + 30} s={19} w={800}>6 weeks</Txt>
          </g>
        )}
        <Txt x={C.x + C.w - 4} y={C.peakY - 10} s={fs} w={800} anchor="end" o={peakLbl}>peak</Txt>
        {/* the back-office server, sized for the busiest week */}
        {room > 0.001 && <rect x={sv.room[0]} y={sv.room[1]} width={sv.room[2]} height={sv.room[3]} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray={`${roomLen * room} ${roomLen}`} data-obj="back office" />}
        <Pop x={sv.x} y={sv.y} p={srv}>
          <Device type="server" x={sv.x} y={sv.y} s={sv.s} t={t} reduced={A.reduced} />
          <circle cx={sv.x - 12 * sv.s} cy={sv.y - 26 * sv.s} r={4} fill={ledOn > 0 ? 'var(--success)' : 'var(--text-secondary)'} opacity={ledOn > 0 ? ledOn : 0.5} />
          {led >= 0 && led < 0.6 && !A.reduced && <circle cx={sv.x - 12 * sv.s} cy={sv.y - 26 * sv.s} r={4 + 14 * (led / 0.6)} fill="none" stroke="var(--success)" strokeWidth="2" opacity={1 - led / 0.6} />}
        </Pop>
        <Dial x={mt[0]} y={mt[1]} r={15} angle={meterAng} o={meter} money />
        {zs >= 0 && zs < 2.4 && !A.reduced && ['z', 'z', 'z'].map((z, i) => {
          const s = zs - i * 0.35
          if (s < 0) return null
          const f = clamp(s / 1.6)
          // desktop drifts right (the "Problem 1" header sits right above the server); phone drifts up the gutter
          const zx = P ? sv.x + 16 + i * 16 + f * 14 : sv.x + 22 + i * 28 + f * 50
          const zy = P ? sv.y - 24 - i * 14 - f * 20 : 84 - i * 3 - f * 12
          return <Txt key={i} x={zx} y={zy} s={19 + i * 2} w={900} o={f < 0.75 ? 1 : (1 - f) * 4}>{z}</Txt>
        })}
      </g>

      {/* ---- problem 2: the security panel ---- */}
      {pnlO > 0.001 && (
        <g data-obj="problem 2">
          <rect x={pnl[0]} y={pnl[1]} width={pnl[2]} height={pnl[3]} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" opacity={pnlO} />
          <Txt x={P ? 48 : pnl[0]} y={P ? 330 : 44} s={22} w={900} anchor="start" fill={P || k > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} o={pnlO * (P ? 1 : mix(0.75, 1, k))}>Problem 2</Txt>
          {qBig > 0.001 && <Txt x={pnl[0] + pnl[2] / 2} y={pnl[1] + pnl[3] / 2 + 40} s={120} w={900} fill="var(--text-secondary)" o={qBig}>?</Txt>}
        </g>
      )}
      {upd > 0.001 && (
        <g opacity={upd} data-obj="updates">
          <Device type="cloud" x={S.upd[0]} y={S.upd[1]} s={S.updS} />
          <Txt x={S.updLbl[0]} y={S.updLbl[1]} s={fs} w={800}>Updates</Txt>
        </g>
      )}
      <Arrow x1={S.out[0]} y1={S.out[1]} x2={S.out[2]} y2={S.out[3]} p={outArr} c="var(--success)" w={4} label="out" ls={fs} />
      <Pop x={S.db[0]} y={S.db[1]} p={db}>
        <Device type="db" x={S.db[0]} y={S.db[1]} s={S.dbS} />
        <LockBadge x={S.lock[0]} y={S.lock[1]} s={P ? 0.9 : 1} o={clamp(db * 2 - 1)} />
      </Pop>
      <Pop x={S.chips[0][0]} y={S.chips[0][1]} p={chip1}><Pill x={S.chips[0][0]} y={S.chips[0][1]} text="phone numbers" s={19} c="var(--text-primary)" /></Pop>
      <Pop x={S.chips[1][0]} y={S.chips[1][1]} p={chip2}><Pill x={S.chips[1][0]} y={S.chips[1][1]} text="pet records" s={19} c="var(--text-primary)" /></Pop>
      <Pop x={S.am[0]} y={S.am[1]} p={am}>
        <Moon x={S.moon[0]} y={S.moon[1]} />
        <Pill x={S.am[0]} y={S.am[1] + 6} text="2:00 a.m." s={fs} c="var(--text-primary)" />
      </Pop>
      {wall > 0.001 && (
        <g opacity={wall} data-obj="wall">
          <rect x={S.wall[0]} y={S.wall[1]} width={S.wall[2]} height={S.wall[3]} rx="2" fill="var(--text-secondary)" />
          {[0.25, 0.5, 0.75].map(f => <line key={f} x1={S.wall[0]} y1={S.wall[1] + S.wall[3] * f} x2={S.wall[0] + S.wall[2]} y2={S.wall[1] + S.wall[3] * f} stroke="var(--background)" strokeWidth="1.5" />)}
          <Txt x={S.net[0]} y={S.net[1]} s={19} w={800} anchor={S.net[2]}>Internet</Txt>
        </g>
      )}
      <Arrow x1={S.inA[0]} y1={S.inA[1]} x2={S.inA[2]} y2={S.inA[3]} p={inArr} c="var(--text-primary)" w={4} dash="10 6" />
      <XBadge x={S.x[0]} y={S.x[1]} o={Math.min(1, xo)} s={popScale(xo)} tone="neutral" />
      <Burst x={S.x[0]} y={S.x[1]} s={A.since('nobody') - 0.95} r={20} reduced={A.reduced} />
      <Txt x={S.noway[0]} y={S.noway[1]} s={19} w={800} o={noway}>no way in</Txt>
      <OutPill x={S.pill[0]} y={S.pill[1]} o={pillO} p={pillP} s={21} P={P} />

      {/* ---- b0: who Dana is (gone again as the chart grows) ---- */}
      {mentorOut < 1 && <g opacity={1 - mentorOut}><Pop x={P ? 384 : 400} y={P ? 42 : 44} p={mentor}><DanaTag x={P ? 384 : 400} y={P ? 42 : 44} w={256} text="Dana · your mentor" /></Pop></g>}

      {/* ---- b3 ---- */}
      <Qmark x={P ? 162 : C.x + 140} y={P ? 38 : 37} s={0.6 * popScale(q1)} o={Math.min(1, q1)} />
      <Qmark x={S.q2[0]} y={S.q2[1]} s={0.6 * popScale(q2)} o={Math.min(1, q2)} />
      <Pop x={P ? 322 : 420} y={44} p={cls}><Pill x={P ? 322 : 420} y={44} text="Today's class" s={P ? 19 : 20} c="var(--accent-blue)" /></Pop>
      {/* desktop: in the empty band under the headers, above the chart; phone: centred between the two panels */}
      <Pop x={P ? 270 : 360} y={P ? 265 : 100} p={dana}><DanaTag x={P ? 270 : 360} y={P ? 265 : 100} w={P ? 370 : 380} text="Dana: how do I solve both?" fs={P ? 20 : 22} /></Pop>
      {P && cloud > 0.001 && (
        <g opacity={cloud} data-obj="cloud badge">
          <rect x={410} y={26} width={102} height={34} rx="12" fill={tint('var(--accent-blue)', 30)} stroke="var(--accent-blue)" strokeWidth="2" />
          <g transform="translate(428 43) scale(0.28)"><DevShape type="cloud" stroke="var(--text-primary)" /></g>
          <Txt x={448} y={50} s={19} w={800} anchor="start">Cloud</Txt>
        </g>
      )}
    </g>
  )
}

// ---------- 2 · title (title-cloud): 1.2's title pattern with the chapter's own icons, no OSI bars ----------

function TitleCloud({ A, P, scene }) {
  const v = scene.visual
  const W = P ? 540 : 960, H = P ? 675 : 540
  const icons = v.icons || ['cloud', 'server', 'fork', 'door', 'lock', 'vm']
  const n = icons.length
  const x0 = P ? 70 : 150, x1 = P ? 470 : 810, iy = P ? 120 : 110, sc = P ? 0.6 : 0.8
  const subLines = wrapText(v.sub || '', P ? 32 : 56)
  const subO = A.has('almost') ? A.p('almost', 0.6) : A.p('#0', 0.6, 1.5)
  return (
    <g>
      {icons.map((k, i) => {
        const x = mix(x0, x1, n > 1 ? i / (n - 1) : 0.5)
        const o = 0.22 * A.p('#0', 0.6, 0.2 + i * 0.35)
        if (k === 'cloud' || k === 'server' || k === 'pc' || k === 'router' || k === 'db') return <g key={i} opacity={o}><g transform={`translate(${x} ${iy}) scale(${sc})`}><DevShape type={k} /></g></g>
        return <g key={i} opacity={o}><Appl x={x} y={iy} kind={k} s={sc} /></g>
      })}
      <line x1={x0} y1={iy} x2={x1} y2={iy} stroke="var(--text-secondary)" strokeWidth="3" opacity={0.12 * A.p('#0', 0.8)} />
      <Txt x={W / 2} y={H * 0.4} s={P ? 20 : 22} w={800} fill="var(--purple-text)" o={A.p('#0', 0.4)}>{v.kicker}</Txt>
      <g transform={`translate(0 ${18 * (1 - A.p('#0', 0.7, 0.1))})`} opacity={A.p('#0', 0.5, 0.1)}>
        <Txt x={W / 2} y={H * 0.4 + (P ? 70 : 84)} s={P ? 54 : 72} w={900}>{v.title}</Txt>
      </g>
      {subLines.map((l, i) => <Txt key={l} x={W / 2} y={H * 0.4 + (P ? 125 : 140) + i * (P ? 32 : 34)} s={P ? 23 : 25} w={600} o={subO}>{l}</Txt>)}
    </g>
  )
}

// ---------- 5 · cloud-why (cloud-what) and 6 · shared (shared-resp) share the five NIST tiles ----------

const TILE_NAMES = [['On-demand', 'self-service'], ['Broad network', 'access'], ['Resource', 'pooling'], ['Rapid', 'elasticity'], ['Measured', 'service']]
const STRIP_NAMES = ['Self-service', 'Network access', 'Pooling', 'Elasticity', 'Measured']
function tileRect(P, i) {
  return P ? { x: 28, y: 173 + i * 70, w: 484, h: 64 } : { x: 48 + i * 176, y: 180, w: 160, h: 272 }
}
function stripRect(P, i) {
  return P ? { x: 34 + i * 96, y: 28, w: 88, h: 40 } : { x: 48 + i * 176, y: 28, w: 160, h: 40 }
}

// the tiles' state at the end of cloud-why: shared-resp's first frame draws exactly this (its match cut)
const TILES_DONE = {
  slot: [1, 1, 1, 1, 1], first: 1, name: [1, 1, 1, 1, 1], cur: 4,
  button: 1, cursor: 1, click: 0, pressed: 1, yourself: 1, phone: 1, grey: 1,
  cloud2: 1, reach: 1, manage: 1,
  pooling: 1, shared: 1, machine: 1, stranger: 1,
  elastic: Infinity, spring: 1, later: 1,
  gauge: 1, needle: 1, hour: [1, 1, 1], bill: 1,
}

function tileState(A) {
  const cur = A.on('measured') ? 4 : A.on('elasticity') ? 3 : A.on('pooling') ? 2 : A.on('broad') ? 1 : A.on('time') ? 0 : -1
  return {
    slot: [0, 1, 2, 3, 4].map(i => A.p('five', 0.4, i * 0.12, backOut)),
    first: A.p('time', 0.4),
    name: ['selfservice', 'broad', 'pooling', 'elasticity', 'measured'].map(c => A.p(c, 0.45)),
    cur,
    button: A.p('create', 0.3), cursor: A.p('create', 0.6, 0.2, easeInOut), click: bump(A.since('create') - 0.8, 0.3), pressed: A.p('create', 0.2, 0.85),
    yourself: A.p('yourself', 0.45, 0, backOut), phone: A.p('phoning', 0.3), grey: A.p('phoning', 0.6, 0.4),
    cloud2: A.p('broad', 0.45), reach: A.p('reach', 0.7, 0, easeInOut), manage: A.p('manage', 0.7, 0, easeInOut),
    pooling: A.p('pooling', 0.45), shared: A.p('shared', 0.5), machine: A.p('machine', 0.45), stranger: A.p('strangers', 0.45),
    elastic: A.since('elasticity'), spring: A.p('spring', 0.5), later: A.p('later', 0.45),
    gauge: A.p('measured', 0.45), needle: A.p('measured', 2.0, 0.3, easeInOut),
    hour: [0, 0.7, 1.4].map(d => A.p('hour', 0.45, d)), bill: A.p('electricity', 0.45, 0, backOut),
  }
}

// three servers appear, then the outer two vanish once (rapid elasticity)
function elasticServers(es, xs, y, s, t, reduced) {
  return xs.map((x, i) => {
    const inP = clamp((es - i * 0.15) / 0.3)
    const out = i === 1 ? 0 : clamp((es - 1.4) / 0.4)
    const o = es === Infinity ? (i === 1 ? 1 : 0) : inP * (1 - out)
    return o > 0.001 && <g key={i} opacity={o}><Device type="server" x={x} y={y} s={s} t={t} reduced={reduced} /></g>
  })
}

const CURSOR = 'M 0 0 L 0 22 L 6 16 L 11 27 L 15 25 L 10 14 L 18 14 Z'

function TileBody({ P, i, R, st, t, reduced }) {
  const x = R.x, y = R.y
  if (!P) {
    const cx = x + R.w / 2
    if (i === 0) {
      const cur = [mix(x + 152, x + 122, st.cursor), mix(y + 198, y + 150, st.cursor)]
      return (
        <g>
          {st.button > 0.001 && (
            <g opacity={st.button}>
              <rect x={x + 25} y={y + 108} width={110} height={54} rx="10" fill={tint('var(--accent-blue)', 10 + 40 * st.pressed)} stroke="var(--text-primary)" strokeWidth={2.5 + 2 * st.click} />
              <Txt x={cx} y={y + 131} s={19} w={800}>Create</Txt>
              <Txt x={cx} y={y + 153} s={19} w={800}>server</Txt>
              <path d={CURSOR} transform={`translate(${cur[0]} ${cur[1]}) scale(${1 - 0.15 * st.click})`} fill="var(--text-primary)" stroke="var(--surface)" strokeWidth="1.5" />
            </g>
          )}
          <Pop x={x + 52} y={y + 224} p={st.yourself}><Device type="server" x={x + 52} y={y + 224} s={0.5} t={t} reduced={reduced} /></Pop>
          <Mobile x={x + 114} y={y + 224} o={st.phone} grey={st.grey} />
        </g>
      )
    }
    if (i === 1) {
      return (
        <g>
          {st.cloud2 > 0.001 && <g opacity={st.cloud2} transform={`translate(${cx} ${y + 136}) scale(0.55)`}><DevShape type="cloud" stroke="var(--text-primary)" /></g>}
          {st.reach > 0.001 && <line x1={x + 40} y1={y + 210} x2={mix(x + 40, x + 66, st.reach)} y2={mix(y + 210, y + 154, st.reach)} stroke="var(--accent-blue)" strokeWidth="3" strokeDasharray="6 4" />}
          {st.manage > 0.001 && <line x1={x + 120} y1={y + 206} x2={mix(x + 120, x + 96, st.manage)} y2={mix(y + 206, y + 154, st.manage)} stroke="var(--accent-blue)" strokeWidth="3" strokeDasharray="6 4" />}
          <Laptop x={x + 40} y={y + 226} o={Math.min(1, st.reach * 3)} />
          <Mobile x={x + 120} y={y + 226} s={0.85} o={Math.min(1, st.manage * 3)} />
        </g>
      )
    }
    if (i === 2) {
      return st.pooling > 0.001 && (
        <g opacity={st.pooling} data-obj="host">
          <rect x={x + 16} y={y + 108} width={128} height={150} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" />
          {[0, 1, 2].map(j => {
            const sy = y + 118 + j * 44
            const you = j === 0
            const fill = you ? tint('var(--accent-blue)', 12 + 30 * st.machine) : st.shared > 0.001 ? tint('var(--text-secondary)', 30 * st.shared) : 'none'
            return (
              <g key={j}>
                {you && st.machine > 0.001 && <rect x={x + 20} y={sy - 4} width={120} height={42} rx="8" fill="var(--accent-blue)" opacity={0.25 * st.machine} />}
                <rect x={x + 26} y={sy} width={108} height={34} rx="6" fill={fill} stroke={you ? (st.machine > 0.5 ? 'var(--accent-blue)' : 'var(--text-primary)') : 'var(--text-secondary)'} strokeWidth={you ? 2.5 : 2} strokeDasharray={you || st.shared > 0.5 ? undefined : '5 4'} />
                {you && <Txt x={x + 80} y={sy + 24} s={19} w={900}>You</Txt>}
                {j === 1 && <Txt x={x + 80} y={sy + 24} s={19} w={800} o={st.stranger}>Stranger</Txt>}
              </g>
            )
          })}
        </g>
      )
    }
    if (i === 3) {
      return (
        <g>
          {elasticServers(st.elastic, [x + 40, x + 80, x + 120], y + 138, 0.42, t, reduced)}
          {st.spring > 0.001 && <MiniChart x={x + 14} y={y + 172} w={132} h={52} cap={1} band={1} o={st.spring} />}
          <Txt x={cx} y={y + 254} s={19} w={800} o={st.later}>→ later today</Txt>
        </g>
      )
    }
    return (
      <g>
        <Gauge x={x + 58} y={y + 156} r={30} p={st.needle} o={st.gauge} />
        <Pop x={x + 124} y={y + 140} p={st.bill}><Bill x={x + 124} y={y + 140} /></Pop>
        {['per hour', 'per GB', 'per request'].map((l, k) => <Txt key={l} x={cx} y={y + 204 + k * 24} s={19} w={800} o={Math.min(1, st.hour[k] * 2)}>{typed(l, st.hour[k])}</Txt>)}
      </g>
    )
  }
  // phone: a 64-tall row; name on line 1 (drawn by Tiles), the animation on line 2 (y + 36 … y + 62)
  const gx = 100, gy = y + 32, ly = y + 49
  if (i === 0) {
    const cur = [mix(318, 290, st.cursor), mix(y + 66, y + 46, st.cursor)]
    return (
      <g>
        {st.name[0] > 0.001 && <g opacity={st.name[0]}><rect x={gx - 14} y={gy - 14} width="28" height="28" rx="6" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" /><path d={`M ${gx - 7} ${gy} L ${gx + 7} ${gy} M ${gx} ${gy - 7} L ${gx} ${gy + 7}`} stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" /></g>}
        {st.button > 0.001 && (
          <g opacity={st.button}>
            <rect x={138} y={y + 35} width={162} height={26} rx="8" fill={tint('var(--accent-blue)', 10 + 40 * st.pressed)} stroke="var(--text-primary)" strokeWidth={2 + 2 * st.click} />
            <Txt x={211} y={y + 54} s={19} w={800}>Create server</Txt>
            <path d={CURSOR} transform={`translate(${cur[0]} ${cur[1]}) scale(${0.75 - 0.1 * st.click})`} fill="var(--text-primary)" stroke="var(--surface)" strokeWidth="1.5" />
          </g>
        )}
        <Pop x={332} y={ly} p={st.yourself}><Device type="server" x={332} y={ly} s={0.33} t={t} reduced={reduced} /></Pop>
        <Mobile x={376} y={ly} s={0.65} o={st.phone} grey={st.grey} />
      </g>
    )
  }
  if (i === 1) {
    return (
      <g>
        {st.name[1] > 0.001 && <g opacity={st.name[1]} transform={`translate(${gx} ${gy}) scale(0.8)`}><Glyph kind="globe" c="var(--text-primary)" /></g>}
        {st.cloud2 > 0.001 && <g opacity={st.cloud2} transform={`translate(266 ${ly}) scale(0.3)`}><DevShape type="cloud" stroke="var(--text-primary)" /></g>}
        {st.reach > 0.001 && <line x1={176} y1={ly} x2={mix(176, 242, st.reach)} y2={ly} stroke="var(--accent-blue)" strokeWidth="3" strokeDasharray="6 4" />}
        {st.manage > 0.001 && <line x1={346} y1={ly} x2={mix(346, 290, st.manage)} y2={ly} stroke="var(--accent-blue)" strokeWidth="3" strokeDasharray="6 4" />}
        <Laptop x={158} y={ly + 2} s={0.75} o={Math.min(1, st.reach * 3)} />
        <Mobile x={360} y={ly} s={0.65} o={Math.min(1, st.manage * 3)} />
      </g>
    )
  }
  if (i === 2) {
    return (
      <g>
        {st.name[2] > 0.001 && <g opacity={st.name[2]}>{[-9, 0, 9].map(d => <rect key={d} x={gx - 15} y={gy + d - 3.5} width="30" height="7" rx="2" fill="none" stroke="var(--text-primary)" strokeWidth="2" />)}</g>}
        {st.pooling > 0.001 && [0, 1, 2].map(j => {
          const bx = 138 + j * 108, you = j === 0
          const fill = you ? tint('var(--accent-blue)', 12 + 30 * st.machine) : st.shared > 0.001 ? tint('var(--text-secondary)', 30 * st.shared) : 'none'
          return (
            <g key={j} opacity={st.pooling}>
              <rect x={bx} y={y + 36} width={100} height={26} rx="6" fill={fill} stroke={you ? (st.machine > 0.5 ? 'var(--accent-blue)' : 'var(--text-primary)') : 'var(--text-secondary)'} strokeWidth={you ? 2.5 + st.machine : 2} strokeDasharray={you || st.shared > 0.5 ? undefined : '5 4'} />
              {you && <Txt x={bx + 50} y={y + 55} s={19} w={900}>You</Txt>}
              {j === 1 && <Txt x={bx + 50} y={y + 55} s={19} w={800} o={st.stranger}>Stranger</Txt>}
            </g>
          )
        })}
      </g>
    )
  }
  if (i === 3) {
    return (
      <g>
        {elasticServers(st.elastic, [84, 100, 116], gy, 0.3, t, reduced)}
        {/* no mini chart on phones: at row height it can't be read */}
        <Txt x={138} y={y + 56} s={19} w={800} anchor="start" o={st.spring}>{"Dana's spring rush"}</Txt>
        <Txt x={326} y={y + 56} s={19} w={800} anchor="start" o={st.later}>→ later today</Txt>
      </g>
    )
  }
  const per = st.hour[2] > 0 ? 'per hour · per GB · per request' : st.hour[1] > 0 ? 'per hour · per GB' : 'per hour'
  const perP = st.hour[2] > 0 ? mix(17 / 31, 1, st.hour[2]) : st.hour[1] > 0 ? mix(8 / 17, 1, st.hour[1]) : st.hour[0]
  return (
    <g>
      <Gauge x={gx} y={gy + 9} r={18} p={st.needle} o={st.gauge} />
      <Txt x={138} y={y + 56} s={19} w={800} anchor="start" o={Math.min(1, st.hour[0] * 2)}>{typed(per, perP)}</Txt>
      <Pop x={484} y={ly - 2} p={st.bill}><Bill x={484} y={ly - 2} s={0.62} /></Pop>
    </g>
  )
}

// k: 0 = full tiles, 1 = the strip at the top (shared-resp b0); pulse: highlight per strip box
function Tiles({ P, st, t, reduced, k = 0, pulse = [] }) {
  return (
    <g data-obj="five characteristics">
      {[0, 1, 2, 3, 4].map(i => {
        const slot = st.slot[i]
        if (slot <= 0.001) return null
        const R0 = tileRect(P, i), R1 = stripRect(P, i)
        const R = { x: mix(R0.x, R1.x, k), y: mix(R0.y, R1.y, k), w: mix(R0.w, R1.w, k), h: mix(R0.h, R1.h, k) }
        const named = st.name[i] > 0.5
        const isCur = st.cur === i && k < 0.5
        const outlined = named || (i === 0 && st.first > 0.5)
        const stroke = isCur ? 'var(--text-primary)' : outlined ? 'var(--text-secondary)' : 'var(--border)'
        const inner = 1 - clamp(k * 5)
        const stripO = clamp(k * 2 - 1)
        const zs = Math.min(R1.w / R0.w, R1.h / R0.h)
        const scale = mix(1, zs, k)
        const c0 = [R0.x + R0.w / 2, R0.y + R0.h / 2], c = [R.x + R.w / 2, R.y + R.h / 2]
        const pl = pulse[i] || 0
        const disc = P ? [52, R0.y + 32] : [R0.x + R0.w / 2, R0.y + 28]
        return (
          <g key={i} opacity={Math.min(1, slot)}>
            {pl > 0.001 && <rect x={R.x - 6} y={R.y - 6} width={R.w + 12} height={R.h + 12} rx="14" fill="var(--warning)" opacity={0.3 * pl} />}
            <rect x={R.x} y={R.y} width={R.w} height={R.h} rx="12" fill={isCur ? tint('var(--accent-blue)', 10) : 'var(--surface)'} stroke={pl > 0.3 ? 'var(--text-primary)' : stroke} strokeWidth={isCur || pl > 0.3 ? 3 : 2} strokeDasharray={outlined || k > 0 ? undefined : '7 6'} />
            {inner > 0.001 && (
              <g opacity={inner} transform={`translate(${c[0]} ${c[1]}) scale(${scale}) translate(${-c0[0]} ${-c0[1]})`}>
                <circle cx={disc[0]} cy={disc[1]} r={P ? 14 : 16} fill="var(--surface)" stroke={isCur ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth="2.5" />
                <Txt x={disc[0]} y={disc[1] + 7} s={19} w={900}>{i + 1}</Txt>
                {P
                  ? <Txt x={138} y={R0.y + 25} s={20} w={800} anchor="start" o={st.name[i]}>{TILE_NAMES[i].join(' ')}</Txt>
                  : TILE_NAMES[i].map((l, j) => <Txt key={l} x={R0.x + R0.w / 2} y={R0.y + 68 + j * 24} s={20} w={800} o={st.name[i]}>{l}</Txt>)}
                <TileBody P={P} i={i} R={R0} st={st} t={t} reduced={reduced} />
              </g>
            )}
            {stripO > 0.001 && <Txt x={R1.x + R1.w / 2} y={R1.y + 27} s={19} w={800} o={stripO}>{P ? String(i + 1) : STRIP_NAMES[i]}</Txt>}
          </g>
        )
      })}
    </g>
  )
}

// on-prem room (left/top) and the provider's data center (right/bottom)
function cwLayout(P) {
  return P ? {
    room: { x: 40, y: 80, w: 460, h: 220 }, roomTitle: [270, 112], rack: { x: 85, y: 130, w: 80, h: 160 }, srv: [125, 214], srvS: 0.6, records: [180, 220],
    door: { x: 430, y: 212, w: 46, h: 86 }, lock: [453, 248],
    dc: { x: 40, y: 330, w: 460, h: 230 }, dcTitle: [86, 362], dcIcon: [62, 354], racks: [[80, 375], [190, 375], [300, 375], [410, 375]], rackW: 60, rackH: 40,
    book: [270, 468], bookS: 0.6, bookLbl: [270, 526], fence: { x: 170, y: 428, w: 200, h: 112 },
    week: [150, 606], net: [370, 606], pay: [270, 592], chips: [[137, 632, 'AWS'], [221, 632, 'Azure'], [354, 632, 'Google Cloud']],
    cloud0: [270, 300], cloudS0: 1.9, cloud1: [270, 445], cloudS1: 1.3,
    buzz: [[120, 186, 'infinite'], [420, 196, 'magic'], [270, 420, 'serverless']],
    q: [270, 400], qLbl: [[270, 404], [270, 428]], band: { on: [90, 82], mid: [270, 76], cloud: [450, 82], lblY: 134, midLbl: [124, 146] },
    slotsNist: [270, 548],
  } : {
    room: { x: 60, y: 100, w: 340, h: 300 }, roomTitle: [230, 136], rack: { x: 175, y: 160, w: 90, h: 220 }, srv: [220, 262], srvS: 0.8, records: [280, 268],
    door: { x: 322, y: 300, w: 50, h: 98 }, lock: [347, 340],
    dc: { x: 560, y: 100, w: 340, h: 300 }, dcTitle: [628, 136], dcIcon: [602, 128], racks: [[590, 155], [660, 155], [730, 155], [800, 155]], rackW: 50, rackH: 50,
    book: [730, 268], bookS: 0.8, bookLbl: [730, 326], fence: { x: 650, y: 222, w: 160, h: 118 },
    week: [636, 372], net: [792, 372], pay: [730, 430], chips: [[593, 474, 'AWS'], [680, 474, 'Azure'], [817, 474, 'Google Cloud']],
    cloud0: [480, 268], cloudS0: 2.6, cloud1: [730, 250], cloudS1: 1.7,
    buzz: [[230, 200, 'infinite'], [735, 160, 'magic'], [480, 430, 'serverless']],
    q: [480, 230], qLbl: [[480, 292], [480, 314]], band: { on: [280, 84], mid: [480, 80], cloud: [680, 84], lblY: 148, midLbl: [480, 148] },
    slotsNist: [480, 486],
  }
}

function RackCol({ x, y, w, h, t, reduced, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx="4" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2" />
      {[0.25, 0.5, 0.75].map((f, i) => (
        <g key={f}>
          <line x1={x + 6} y1={y + h * f} x2={x + w - 14} y2={y + h * f} stroke="var(--border)" strokeWidth="2" />
          <circle cx={x + w - 8} cy={y + h * f} r="2.2" fill="var(--success)" opacity={reduced ? 0.9 : 0.35 + 0.6 * Math.abs(Math.sin(t * (1.3 + i * 0.5) + x))} />
        </g>
      ))}
    </g>
  )
}

function CloudWhat({ A, P }) {
  const t = A.t
  const L = cwLayout(P)
  // ---- b0 ----
  const buzzIn = i => A.p('marketing', 0.45, i * 0.35, backOut)
  const buzzOut = A.p('plain', 0.6, 0, easeInOut)
  const buy = A.p('buying', 0.9, 0, easeInOut)
  const roomDraw = A.p('buying', 0.8, 0.1)
  const drop = A.p('buying', 0.5, 0.8, backOut)
  const rent = A.p('rent', 0.8, 0, easeInOut)
  const dcO = A.p('rent', 0.6, 0.15)
  const pay = A.p('pay', 0.45, 0, backOut)
  const prov = A.p('provider', 0.45)
  const cos = [0, 1, 2].map(i => A.p('amazon', 0.4, i * 0.45, backOut))
  // ---- b1 ----
  const onprem = A.p('onpremises', 1.0, 0, x => x)
  const lock = A.p('control', 0.45, 0, backOut)
  const records = A.p('records', 0.45)
  const book = A.p('booking', 0.45, 0, backOut)
  const week = A.p('week', 0.45, 0, backOut)
  const fence = A.p('network', 0.9)
  const netTag = A.p('network', 0.45, 0.5, backOut)
  const tagsGone = P ? A.p('onpremises', 0.4) : 0
  // ---- b2: somebody else's server, then everything folds into a band and the five tiles appear ----
  const pop = A.p('somebody', 0.45, P ? 0.3 : 0, backOut)
  const col = A.p('somebody', 0.8, P ? 0 : 1.1, easeInOut)
  const panelO = 1 - clamp(col * 4)
  const bandO = clamp(col * 1.6 - 0.6)
  const nist = A.p('nist', 0.45, 0, backOut)
  const st = tileState(A)
  // all five tiles done (b5, before «electricity»): the header's "?" resolves, the cloud gets its tick
  const solved = A.p('hour', 0.45, 2.2, backOut)
  const qDim = 1 - 0.65 * clamp(solved)

  const cPos = [mix(mix(L.cloud0[0], L.cloud1[0], buy), L.dcIcon[0], rent), mix(mix(L.cloud0[1], L.cloud1[1], buy), L.dcIcon[1], rent)]
  const cS = mix(mix(L.cloudS0, L.cloudS1, buy), P ? 0.28 : 0.32, rent)
  const R = L.room, D = L.dc
  const roomLen = 2 * (R.w + R.h)
  const fenceLen = 2 * (L.fence.w + L.fence.h)
  const toBand = (box, to) => {
    const cx = box.x + box.w / 2, cy = box.y + box.h / 2, s = mix(1, 0.22, col)
    return `translate(${mix(cx, to[0], col)} ${mix(cy, to[1], col)}) scale(${s}) translate(${-cx} ${-cy})`
  }
  const typedTitle = onprem > 0 ? typed('On-premises (on-prem)', onprem) : 'Your own building'
  // the "?" server: desktop pops between the panels then rides up into the band; phone pops straight into the strip
  const mid = P ? L.band.mid : [mix(L.q[0], L.band.mid[0], col), mix(L.q[1], L.band.mid[1], col)]
  const midS = P ? 0.45 : mix(0.7, 0.55, col)

  return (
    <g>
      {/* ---- the on-prem room ---- */}
      {panelO > 0.001 && (
        <g opacity={panelO} transform={col > 0 ? toBand(R, L.band.on) : undefined} data-obj="on-prem room">
          {roomDraw > 0.001 && <rect x={R.x} y={R.y} width={R.w} height={R.h} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="3" strokeDasharray={`${roomLen * roomDraw} ${roomLen}`} />}
          {roomDraw > 0.001 && <Txt x={L.roomTitle[0]} y={L.roomTitle[1]} s={P ? 20 : 22} w={900} o={clamp(roomDraw * 2 - 0.6)} fill={onprem > 0 ? 'var(--text-primary)' : 'var(--text-secondary)'}>{typedTitle}</Txt>}
          {roomDraw > 0.001 && <RackCol x={L.rack.x} y={L.rack.y} w={L.rack.w} h={L.rack.h} t={t} reduced={A.reduced} o={clamp(roomDraw * 2 - 0.5) * 0.6} />}
          {drop > 0.001 && (
            <g opacity={Math.min(1, drop * 2)} transform={`translate(0 ${-50 * (1 - Math.min(1, drop))})`}>
              <Device type="server" x={L.srv[0]} y={L.srv[1]} s={L.srvS} t={t} reduced={A.reduced} glow={bump(A.since('records'), 1.2)} />
            </g>
          )}
          <Txt x={L.records[0]} y={L.records[1]} s={P ? 20 : 21} w={800} anchor="start" o={records}>Records</Txt>
          {roomDraw > 0.001 && <rect x={L.door.x} y={L.door.y} width={L.door.w} height={L.door.h} rx="3" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2.5" opacity={clamp(roomDraw * 2 - 0.8)} />}
          <LockBadge x={L.lock[0]} y={L.lock[1]} s={popScale(lock) * (P ? 1 : 1.15)} o={lock} />
        </g>
      )}

      {/* ---- the provider's data center ---- */}
      {panelO > 0.001 && dcO > 0.001 && (
        <g opacity={panelO * dcO} transform={col > 0 ? toBand(D, L.band.cloud) : undefined} data-obj="data center">
          <rect x={D.x} y={D.y} width={D.w} height={D.h} rx="14" fill={tint('var(--accent-blue)', 8)} stroke="var(--text-primary)" strokeWidth="3" />
          {P
            ? <Txt x={L.dcTitle[0]} y={L.dcTitle[1]} s={20} w={900} anchor="start" fill={prov > 0 ? 'var(--text-primary)' : 'var(--text-secondary)'} o={clamp(dcO * 2 - 0.5)}>{prov > 0 ? typed("Cloud provider's data center", mix(12 / 28, 1, prov)) : 'Data center'}</Txt>
            : <>
                <Txt x={L.dcTitle[0]} y={L.dcTitle[1]} s={22} w={900} anchor="start" fill="var(--text-secondary)" o={clamp(dcO * 2 - 0.5)}>Data center</Txt>
                <Txt x={D.x + D.w / 2} y={86} s={24} w={900} o={prov}>Cloud provider</Txt>
              </>}
          {L.racks.map(([x, y], i) => <RackCol key={i} x={x} y={y} w={L.rackW} h={L.rackH} t={t} reduced={A.reduced} o={clamp(dcO * 2 - 0.4 - i * 0.15)} />)}
          {fence > 0.001 && <rect x={L.fence.x} y={L.fence.y} width={L.fence.w} height={L.fence.h} rx="10" fill="none" stroke="var(--warning)" strokeWidth="3" strokeDasharray={fence < 1 ? `${fenceLen * fence} ${fenceLen}` : '9 6'} />}
          <Pop x={L.book[0]} y={L.book[1]} p={book}><Device type="server" x={L.book[0]} y={L.book[1]} s={L.bookS} t={t} reduced={A.reduced} /></Pop>
          <Txt x={L.bookLbl[0]} y={L.bookLbl[1]} s={P ? 19 : 20} w={800} o={book}>Booking site</Txt>
          <Pop x={L.week[0]} y={L.week[1]} p={week}><Pill x={L.week[0]} y={L.week[1] + 6} text="this week" s={19} c="var(--text-primary)" /></Pop>
          <Pop x={L.net[0]} y={L.net[1]} p={netTag}><Pill x={L.net[0]} y={L.net[1] + 6} text="Dana's network" s={19} c="var(--warning)" /></Pop>
        </g>
      )}
      {/* the cloud: a big "?" cloud, then it slides aside and becomes the provider's badge */}
      {panelO > 0.001 && (
        <g opacity={panelO} transform={col > 0 ? toBand(D, L.band.cloud) : undefined} data-obj="cloud">
          <g transform={`translate(${cPos[0]} ${cPos[1]}) scale(${cS})`}><DevShape type="cloud" stroke={rent > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} /></g>
          <Qmark x={cPos[0]} y={cPos[1] - 4} s={P ? 1.5 : 1.8} o={1 - A.p('buying', 0.4)} />
        </g>
      )}
      {/* buzzwords float in, then sweep off */}
      {L.buzz.map(([x, y, w], i) => {
        const pin = buzzIn(i)
        if (pin <= 0.001 || buzzOut >= 1) return null
        const dir = x < (P ? 270 : 480) ? -1 : x > (P ? 270 : 480) ? 1 : 0
        return <Pop key={w} x={x} y={y} p={pin}><g opacity={(1 - buzzOut) ** 2} transform={`translate(${dir * 80 * buzzOut} ${(dir === 0 ? 60 : -12) * buzzOut})`}><Pill x={x} y={y} text={w} s={P ? 19 : 21} c="var(--text-secondary)" /></g></Pop>
      })}
      {/* b0 tags under the data center (phone: cleared at the start of b1 to make room for b1's tags) */}
      {panelO > 0.001 && (
        <g opacity={panelO * (1 - tagsGone)}>
          <Pop x={L.pay[0]} y={L.pay[1]} p={pay}><Pill x={L.pay[0]} y={L.pay[1] + 6} text="pay for what you use" s={P ? 19 : 20} c="var(--text-primary)" /></Pop>
          {L.chips.map(([x, y, w], i) => <Pop key={w} x={x} y={y} p={cos[i]}><Pill x={x} y={y + 6} text={w} s={P ? 19 : 20} c="var(--accent-blue)" /></Pop>)}
        </g>
      )}

      {/* ---- b2 ---- */}
      {pop > 0.001 && (
        <g data-obj="somebody else's server" opacity={qDim}>
          <Pop x={mid[0]} y={mid[1]} p={pop}>
            <Device type="server" x={mid[0]} y={mid[1]} s={midS} t={t} reduced={A.reduced} />
            <Qmark x={mid[0] + 26 * midS / 0.7} y={mid[1] - 34 * midS / 0.7} s={0.55} />
          </Pop>
          {P
            ? ['Somebody', "else's server?"].map((l, i) => <Txt key={l} x={270} y={L.band.midLbl[1] - 22 + i * 22} s={19} w={800} o={pop}>{l}</Txt>)
            : <>
                {['Somebody', "else's server?"].map((l, i) => <Txt key={l} x={L.qLbl[i][0]} y={L.qLbl[i][1]} s={19} w={800} o={Math.min(1, pop) * (1 - clamp(col * 2))}>{l}</Txt>)}
                <Txt x={L.band.midLbl[0]} y={L.band.midLbl[1]} s={19} w={800} o={bandO}>{"Somebody else's server?"}</Txt>
              </>}
        </g>
      )}
      {bandO > 0.001 && (
        <g opacity={bandO} data-obj="on-prem vs cloud">
          <g data-obj="on-prem icon">
            <rect x={L.band.on[0] - 34} y={L.band.on[1] - 26} width="68" height="50" rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" />
            <Device type="server" x={L.band.on[0]} y={L.band.on[1]} s={0.5} t={t} reduced={A.reduced} />
          </g>
          <Txt x={L.band.on[0]} y={L.band.lblY} s={19} w={800}>On-prem</Txt>
          <g data-obj="cloud icon">
            <rect x={L.band.cloud[0] - 34} y={L.band.cloud[1] - 22} width="68" height="46" rx="8" fill={tint('var(--accent-blue)', 10)} stroke="var(--text-primary)" strokeWidth="2.5" />
            <g transform={`translate(${L.band.cloud[0]} ${L.band.cloud[1]}) scale(0.4)`}><DevShape type="cloud" stroke="var(--text-primary)" /></g>
          </g>
          <Txt x={L.band.cloud[0]} y={L.band.lblY} s={19} w={800}>Cloud</Txt>
          <Pop x={L.band.cloud[0] + 34} y={L.band.cloud[1] - 22} p={solved}><Check x={L.band.cloud[0] + 34} y={L.band.cloud[1] - 22} /></Pop>
          <Burst x={L.band.cloud[0] + 34} y={L.band.cloud[1] - 22} s={A.since('hour') - 2.2} r={18} reduced={A.reduced} />
        </g>
      )}
      <Tiles P={P} st={st} t={t} reduced={A.reduced} />
      <Pop x={L.slotsNist[0]} y={L.slotsNist[1]} p={nist}><Pill x={L.slotsNist[0]} y={L.slotsNist[1] + 6} text="NIST definition" s={P ? 19 : 20} c="var(--text-primary)" /></Pop>
    </g>
  )
}

// ---------- 6 · shared: whose job is it? (shared-resp) ----------

const ROWS = [
  { l: 'Your own generator', r: 'On-prem servers', lc: 'generator', rc: 'onprem' },
  { l: 'The power company', r: 'The cloud provider', lc: 'grid', rc: 'provider' },
  { l: 'The meter', r: 'Measured service', lc: 'pays', rc: 'measured' },
]
const BREAKS = [['same', 'Electricity: the same everywhere'], ['choose', 'Cloud: you choose + configure'], ['mistake', 'Your settings = your mistakes']]

function SharedResp({ A, P }) {
  const t = A.t
  // ---- b0 ----
  const k = A.p('holding', 0.8, 0, easeInOut)
  const fac = A.p('factory', 0.5, 0, backOut)
  const gen = A.p(P ? 'factory' : 'generator', 0.45, 0, backOut) // phone has no factory art, so its generator arrives on «factory»
  const tag = A.p('bought', 0.5, 0, backOut), wr = A.p('fixed', 0.5, 0, backOut)
  const grid = A.p('grid', 0.7, 0, easeInOut)
  const flash = A.p('busiest', 0.3) * (1 - A.p('grid', 0.4))
  const fam = bump(A.since('familiar'), 0.7)
  const meter = A.p('pays', 0.45, 0, backOut)
  const mts = A.since('pays')
  const meterAng = -120 + 60 * Math.sin(clamp(mts, 0, 3) * 2)
  const hdrL = A.p('generator', 0.4), hdrR = A.p('onprem', 0.4)
  const pulse5 = bump(A.since('measured'), 1.0)
  // ---- b1 ----
  const brk = A.p('breaks', 0.45)
  const brkLines = BREAKS.map(([c]) => A.p(c, 0.45))
  // ---- b2 / b3 ----
  const gone = 1 - A.p('shared', 0.5)
  const bar = A.p('shared', 0.9, 0.3)
  const title = A.p('shared', 0.5, 0.3)
  const prov = A.p('secures', 0.45)
  const ex = ['buildings', 'hardware', 'software'].map(c => A.p(c, 0.4, 0, x => x))
  const you = A.p('secure', 0.45)
  const bolt = A.p('power', 0.5, 0, backOut)
  const door = A.p('remotelogin', 0.5, 0, backOut)
  const doorTxt = A.p('remotelogin', 0.4, 0.2)
  const xo = A.p('remotelogin', 0.35, 0.7, backOut)
  const ls = A.since('line')
  const amp = P ? 12 : 18
  const lineOff = !A.reduced && ls >= 0 && ls <= 2.4 ? -amp * Math.sin((2 * Math.PI * ls) / 2.4) : 0
  const linePulse = bump(ls, 2.4)

  const B = P ? { x: 40, y: 160, w: 460, h: 152, div: 236 } : { x: 140, y: 150, w: 680, h: 250, div: 275 }
  const div = B.div + lineOff
  const barLen = 2 * (B.w + B.h)

  // b0 left picture (desktop): factory, generator → pylon, the meter; phone: a band at the top swaps generator → pylon
  const G = P ? { gen: [180, 140], tag: [262, 118], wr: [306, 118], pyl: [180, 84, 196], meter: [360, 140] } : { gen: [260, 307], tag: [240, 258], wr: [286, 258], pyl: [262, 160, 330], meter: [88, 300] }
  const chart = P ? { x: 120, y: 470, w: 300, h: 80 } : { x: 70, y: 400, w: 230, h: 70 }
  const spikeX = chart.x + (SPIKE_I + 0.5) * (chart.w / 52), spikeY = chart.y + chart.h - SPIKE_V * chart.h - 20
  const cellW = 240
  const rowY = i => (P ? 212 + i * 78 : 104 + i * 78)

  return (
    <g>
      <Tiles P={P} st={TILES_DONE} t={t} reduced={A.reduced} k={k} pulse={[0, 0, 0, 0, pulse5]} />

      {gone > 0.001 && (
        <g opacity={gone}>
          {/* ---- the electricity story ---- */}
          {!P && <Pop x={130} y={265} p={fac}><Factory x={60} y={200} /><Txt x={130} y={356} s={19} w={800}>Factory</Txt></Pop>}
          {gen > 0.001 && (
            <g opacity={Math.min(1, gen) * (1 - grid)}>
              {!P && <line x1={200} y1={307} x2={222} y2={307} stroke="var(--text-secondary)" strokeWidth="3" />}
              <Pop x={G.gen[0]} y={G.gen[1]} p={gen}><g transform={P ? `translate(${G.gen[0]} ${G.gen[1]}) scale(1.3) translate(${-G.gen[0]} ${-G.gen[1]})` : undefined}><Generator x={G.gen[0]} y={G.gen[1]} /></g></Pop>
              <PriceTag x={G.tag[0]} y={G.tag[1]} o={tag} s={popScale(tag)} />
              <Wrench x={G.wr[0]} y={G.wr[1]} o={wr} s={popScale(wr)} />
            </g>
          )}
          {grid > 0.001 && (
            <g opacity={grid}>
              <Pylon x={G.pyl[0]} y0={G.pyl[1]} y1={G.pyl[2]} />
              {P
                ? <path d={`M ${G.pyl[0] + 28} ${G.pyl[1] + 12} Q 270 ${G.pyl[1] + 30} ${mix(G.pyl[0] + 28, 330, grid)} ${G.pyl[1] + 22}`} fill="none" stroke="var(--text-primary)" strokeWidth="2" />
                : <>
                    <path d={`M 234 181 Q 217 ${200} ${mix(234, 200, grid)} ${mix(181, 214, grid)}`} fill="none" stroke="var(--text-primary)" strokeWidth="2" />
                    <path d={`M 290 181 Q 318 172 ${mix(290, 345, grid)} ${mix(181, 150, grid)}`} fill="none" stroke="var(--text-primary)" strokeWidth="2" />
                  </>}
            </g>
          )}
          <Dial x={G.meter[0]} y={G.meter[1]} r={P ? 20 : 15} angle={meterAng} o={meter} />
          {flash > 0.001 && (
            <g opacity={flash}>
              <MiniChart x={chart.x} y={chart.y} w={chart.w} h={chart.h} cap={1} band={1} />
              <g transform={`translate(${spikeX} ${spikeY}) scale(${1 + 0.25 * fam}) translate(${-spikeX} ${-spikeY})`}>
                <Pill x={spikeX} y={spikeY + 6} text="×3" s={19} c={fam > 0.05 ? 'var(--warning)' : 'var(--text-primary)'} />
              </g>
            </g>
          )}

          {/* ---- the mapping table (desktop) / three cards (phone) ---- */}
          {!P && <Txt x={480} y={92} s={19} w={800} fill="var(--text-secondary)" o={hdrL}>Electricity</Txt>}
          {!P && <Txt x={780} y={92} s={19} w={800} fill="var(--text-secondary)" o={hdrR}>Cloud</Txt>}
          {ROWS.map((r, i) => {
            const lo = A.p(r.lc, 0.45, 0, backOut), rp = A.p(r.rc, 0.7, 0, x => x), ro = A.p(r.rc, 0.25)
            if (lo <= 0.001) return null
            const y = rowY(i)
            if (P) {
              return (
                <g key={i} data-obj={`card ${i + 1}`}>
                  <Pop x={270} y={y + 35} p={lo}>
                    <rect x={40} y={y} width={460} height={70} rx="12" fill="var(--surface)" stroke={ro > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth="2.5" />
                    <Txt x={270} y={y + 29} s={20} w={800}>{r.l}</Txt>
                  </Pop>
                  <Txt x={270} y={y + 56} s={20} w={800} fill="var(--accent-blue)" o={ro}>{typed(`→ ${r.r}`, rp)}</Txt>
                </g>
              )
            }
            return (
              <g key={i} data-obj={`row ${i + 1}`}>
                <Pop x={480} y={y + 31} p={lo}>
                  <rect x={360} y={y} width={cellW} height={62} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
                  <Txt x={480} y={y + 39} s={21} w={800}>{r.l}</Txt>
                </Pop>
                {ro > 0.001 && (
                  <g opacity={ro}>
                    <Arrow x1={606} y1={y + 31} x2={654} y2={y + 31} p={Math.min(1, rp * 2)} />
                    <rect x={660} y={y} width={cellW} height={62} rx="10" fill={tint('var(--accent-blue)', 12)} stroke="var(--text-primary)" strokeWidth="2.5" />
                    <Txt x={780} y={y + 39} s={21} w={800}>{typed(r.r, rp)}</Txt>
                  </g>
                )}
              </g>
            )
          })}
          {/* ---- b1: where it breaks ---- */}
          {brk > 0.001 && (() => {
            const bx = P ? 40 : 360, by = P ? 446 : 340, bw = P ? 460 : 540, bh = P ? 140 : 154, cx = bx + bw / 2
            const ly = P ? [504, 532, 569] : [400, 430, 470]
            const aw = tw(BREAKS[2][1], P ? 19 : 20) + 30
            return (
              <g data-obj="where it breaks">
                <g opacity={brk}>
                  <rect x={bx} y={by} width={bw} height={bh} rx="12" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="8 5" />
                  <Txt x={cx} y={by + 28} s={P ? 20 : 21} w={900}>Where it breaks</Txt>
                </g>
                {brkLines[2] > 0.001 && <rect x={cx - aw / 2} y={ly[2] - (P ? 22 : 24)} width={aw} height={P ? 32 : 36} rx="8" fill={tint('var(--warning)', 18)} stroke="var(--warning)" strokeWidth="3" opacity={brkLines[2]} />}
                {BREAKS.map(([c, text], i) => <Txt key={c} x={cx} y={ly[i]} s={P ? 19 : 20} w={i === 2 ? 900 : 800} o={brkLines[i]}>{text}</Txt>)}
              </g>
            )
          })()}
        </g>
      )}

      {/* ---- b2: the shared responsibility bar ---- */}
      {bar > 0.001 && (
        <g data-obj="shared responsibility">
          <Txt x={P ? 270 : 480} y={P ? 132 : 122} s={P ? 24 : 28} w={900} o={title}>Shared responsibility</Txt>
          {you > 0.001 && <rect x={B.x} y={B.y} width={B.w} height={div - B.y} rx="0" fill={tint('var(--accent-blue)', 16)} opacity={you} />}
          {prov > 0.001 && <rect x={B.x} y={div} width={B.w} height={B.y + B.h - div} fill={tint('var(--text-secondary)', 14)} opacity={prov} />}
          <rect x={B.x} y={B.y} width={B.w} height={B.h} rx="14" fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeDasharray={bar < 1 ? `${barLen * bar} ${barLen}` : undefined} />
          {bar > 0.6 && <line x1={B.x} y1={div} x2={mix(B.x, B.x + B.w, clamp((bar - 0.6) / 0.4))} y2={div} stroke="var(--warning)" strokeWidth={4 + 3 * linePulse} strokeLinecap="round" data-obj="responsibility line" />}
          {/* the "You" band (top) */}
          {P
            ? ['You: what you build', 'and configure'].map((l, i) => <Txt key={l} x={60} y={190 + i * 25} s={20} w={i === 0 ? 900 : 800} anchor="start" o={you}>{l}</Txt>)
            : <Txt x={160} y={186} s={22} w={900} anchor="start" o={you}>You: what you build and configure</Txt>}
          {/* the provider band (bottom), its examples typed on their words */}
          {P
            ? <>
                <Txt x={60} y={268} s={20} w={900} anchor="start" o={prov}>{`Provider:${ex[0] > 0 ? ' ' + typed('buildings,', ex[0]) : ''}`}</Txt>
                <Txt x={60} y={294} s={20} w={800} anchor="start" o={Math.min(1, ex[1] * 3)}>{`${typed('hardware,', ex[1])}${ex[2] > 0 ? ' ' + typed('their software', ex[2]) : ''}`}</Txt>
              </>
            : <>
                <Txt x={160} y={320} s={22} w={900} anchor="start" o={prov}>Provider</Txt>
                <Txt x={160} y={362} s={20} w={800} anchor="start" o={Math.min(1, ex[0] * 3)}>{`${typed('buildings', ex[0])}${ex[1] > 0 ? ' · ' + typed('hardware', ex[1]) : ''}${ex[2] > 0 ? ' · ' + typed('their software', ex[2]) : ''}`}</Txt>
              </>}
          {/* the two examples: a power failure (provider's), an open remote-login port (yours: a real misconfiguration) */}
          {bolt > 0.001 && (
            <g opacity={Math.min(1, bolt)} transform={`translate(0 ${-30 * (1 - Math.min(1, bolt))})`} data-obj="power failure">
              {P && <rect x={40} y={350} width={460} height={64} rx="12" fill={tint('var(--text-secondary)', 10)} stroke="var(--text-secondary)" strokeWidth="2" />}
              <Bolt x={P ? 72 : 640} y={P ? 382 : 356} s={1.2} />
              <Txt x={P ? 100 : 664} y={P ? 389 : 363} s={P ? 20 : 19} w={800} anchor="start">{P ? "Power fails: provider's job" : 'power fails'}</Txt>
            </g>
          )}
          {door > 0.001 && (
            <g data-obj="open remote-login port">
              {P && <rect x={40} y={430} width={460} height={78} rx="12" fill={tint('var(--accent-blue)', 12)} stroke="var(--accent-blue)" strokeWidth="2" opacity={Math.min(1, door)} />}
              <g transform={`translate(0 ${-30 * (1 - Math.min(1, door))})`}><OpenDoor x={P ? 72 : 178} y={P ? 469 : 226} s={P ? 1 : 0.9} o={door} /></g>
              {P
                ? ['Remote-login port open', 'to everyone: yours'].map((l, i) => <Txt key={l} x={100} y={463 + i * 25} s={20} w={800} anchor="start" o={doorTxt}>{l}</Txt>)
                : <Txt x={204} y={233} s={20} w={800} anchor="start" o={doorTxt}>Remote-login port open to everyone</Txt>}
              <XBadge x={P ? 448 : 612} y={P ? 469 : 226} o={Math.min(1, xo)} s={popScale(xo)} />
              <Burst x={P ? 448 : 612} y={P ? 469 : 226} s={A.since('remotelogin') - 0.7} r={20} color="var(--error)" reduced={A.reduced} />
            </g>
          )}
        </g>
      )}
    </g>
  )
}

registerAnims({
  'cloud-rush': CloudRush,
  'title-cloud': TitleCloud,
  'cloud-what': CloudWhat,
  'shared-resp': SharedResp,
})
