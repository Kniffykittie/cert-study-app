'use client'
// Chapter 1.5 video scenes, file a: open … budget. Source of truth: docs/video-plans/network-plus-1-5.md (APPROVED v3).
// Cue keys come from ch-1-5-lesson.js. Shared drawings: np-1-5.js (Whiteboard, FiveQs, LinkPath, PairRun, Scope, CableEnd,
// Plug, RowTable, DockChip), LabStrip (np-1-4.js), Glyph (np-1-2.js), ClockPill (np-1-3.js), KIT (LessonAnims.js).
// - `media-open` (scene open): Exam room four: the slow X-ray, the CLI card, Whiteboard (four cards), FiveQs
// - `pair-twist` (scene twist): why the wires twist: PairRun + Scope, CableEnd utp / stp, the ground wire
// - `cat-ladder` (scene categories): Cat 5 … Cat 8: RowTable, then LinkPath and exam room 4's payoff
// - `rj-plugs` (scene plugs): RJ45 and RJ11: Plug rj45 / rj11 / jack, the help-desk TicketCard
// - `name-decode` (scene names): reading 802.3 names: the name plate, the reach ruler, the reading list, LabStrip
// - `link-budget` (scene budget): 100 m = 90 + 10 (LinkPath brackets, stretch), autonegotiation, the duplex mismatch, LabStrip
// title-icons, part-map and class-plan are teach.js.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { ClockPill } from '@/components/guide/lessonAnims/np-1-3'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Whiteboard, dockChipBox, FiveQs, LinkPath, linkPathGeo, PairRun, pairGeo, Scope, CableEnd, Plug, RowTable } from '@/components/guide/lessonAnims/np-1-5'

const { Txt, Device, Pill, Check, Burst, XBadge, Qmark, TicketCard, MediaIcon, tint, clamp, mix } = KIT

const FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', WARN = 'var(--warning)'
const lin = x => x
const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const bump = (s, dur) => (s < 0 || s > dur ? 0 : Math.sin((Math.PI * s) / dur))
// in on one cue, out on another (either may be omitted)
// a since() value that stays finite: since() is +Infinity for an earlier beat's cue and -Infinity for a later one
const fin = (v, alt) => (Number.isFinite(v) ? v : alt)
const io = (A, a, b, d = 0.4, da = 0, db = 0) => (a ? A.p(a, d, da) : 1) * (b ? 1 - A.p(b, d, db) : 1)
// typing progress for a text of n characters (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.max(0.35, String(text || '').length / 22), delay, lin)

// ---------- small drawings ----------

function Magnifier({ x, y, o = 1, r = 18 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" data-obj="magnifier">
      <circle cx={x} cy={y} r={r} />
      <line x1={x + r * 0.72} y1={y + r * 0.72} x2={x + r * 1.4} y2={y + r * 1.4} strokeWidth="5" />
    </g>
  )
}

// a rounded tag (text in a pill-shaped outline); c = outline + text colour
function Tag({ x, y, text, p = 1, o = 1, s = 19, c = 'var(--text-primary)', anchor = 'middle', w = 800, fill = 'var(--surface)', glow = 0 }) {
  if (o <= 0.001 || !text) return null
  const W = tw(text, s) + 24, H = s + 12
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o}>
      {glow > 0.001 && <rect x={x0 - 5} y={y - s - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.3 * glow} />}
      <rect x={x0} y={y - s * 0.95 - 2} width={W} height={H} rx={H / 2} fill={fill} stroke={c} strokeWidth="2" />
      <Txt x={x0 + W / 2} y={y} s={s} w={w} fill={c === 'var(--text-secondary)' ? 'var(--text-primary)' : c === FAULT ? FAULT_TEXT : c}>{typ(text, p)}</Txt>
    </g>
  )
}

// a small printer
function Printer({ x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="printer">
      <rect x="-20" y="-30" width="40" height="18" rx="2" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      <rect x="-34" y="-14" width="68" height="34" rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="3" />
      <rect x="-22" y="10" width="44" height="16" rx="2" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      <circle cx="24" cy="-4" r="3" fill="var(--success)" />
    </g>
  )
}

// a desk phone / AP / pc icon in a small round badge (twist b0)
function DevBadge({ kind, x, y, o = 1, label, P }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj={label}>
      <circle cx={x} cy={y} r="24" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      {kind === 'pc'
        ? <g transform={`translate(${x} ${y + 1}) scale(0.48)`}><Device type="pc" x={0} y={0} s={1} /></g>
        : <g transform={`translate(${x} ${y}) scale(0.8)`}><Glyph kind={kind === 'phone' ? 'deskphone' : 'wifi'} c="var(--text-primary)" /></g>}
      {label && <Txt x={x} y={y + 46} s={19} w={700} fill="var(--text-secondary)">{label}</Txt>}
    </g>
  )
}

// jagged noise strokes from (x0, y0) toward (x1, y1); p = travel 0..1
function Noise({ x0, y0, x1, y1, p = 1, o = 1, n = 3, spread = 18, c = FAULT, phase = 0 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const a = Math.atan2(y1 - y0, x1 - x0)
  const nx = -Math.sin(a), ny = Math.cos(a)
  return (
    <g opacity={o} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      {Array.from({ length: n }, (_, i) => {
        const off = (i - (n - 1) / 2) * spread
        const sx = x0 + nx * off, sy = y0 + ny * off
        const ex = mix(sx, x1 + nx * off * 0.6, p), ey = mix(sy, y1 + ny * off * 0.6, p)
        const pts = Array.from({ length: 7 }, (_, j) => {
          const q = j / 6
          const zz = (j % 2 ? 6 : -6) * (1 + 0.3 * Math.sin(phase + i))
          return `${(mix(sx, ex, q) + nx * zz).toFixed(1)},${(mix(sy, ey, q) + ny * zz).toFixed(1)}`
        }).join(' ')
        return <polyline key={i} points={pts} />
      })}
    </g>
  )
}

// the motor's EMI rays, drawn here in amber (noise is a hazard, not a fault); same targets as PairRun's own strokes
// (the crossings when twisted, the near wire when straight)
function EmiRays({ P, x0, x1, y, twist = 1, tight = 1, o = 1, p = 1 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const G = pairGeo(P)
  const per = mix(G.period, P ? 34 : 36, clamp(tight - 1))
  const sep = P ? 9 : 10
  const xs = []
  for (let x = x0 + per / 2; x < x1 - 4; x += per / 2) xs.push(x)
  const targets = twist > 0.5 ? [0.12, 0.3, 0.5, 0.7, 0.88].map(f => xs[Math.round(f * (xs.length - 1))]) : [x0 + (x1 - x0) * 0.3, x0 + (x1 - x0) * 0.5, x0 + (x1 - x0) * 0.7]
  const ty = twist > 0.5 ? y : y - sep
  const [mx, my] = G.motor
  const k = clamp(p)
  return (
    <g opacity={o} fill="none" stroke={WARN} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      {targets.map((tx, i) => {
        const ex = mix(mx, tx, k), ey = mix(my + 24, ty - 4, k)
        const pts = Array.from({ length: 7 }, (_, j) => { const q = j / 6; return `${(mix(mx, ex, q) + (j % 2 ? 6 : -6)).toFixed(1)},${mix(my + 24, ey, q).toFixed(1)}` }).join(' ')
        return <polyline key={i} points={pts} />
      })}
    </g>
  )
}

// a small X-ray machine power supply (a box with a lightning mark)
function PowerBox({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="x-ray power supply">
      <rect x={x - 30} y={y - 24} width="60" height="48" rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      <path d={`M ${x + 3} ${y - 16} L ${x - 9} ${y + 2} L ${x} ${y + 2} L ${x - 4} ${y + 16} L ${x + 10} ${y - 4} L ${x + 1} ${y - 4} Z`} fill="var(--text-primary)" />
    </g>
  )
}

// a ground symbol (three bars)
function Ground({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round">
      <line x1={x} y1={y - 10} x2={x} y2={y} />
      <line x1={x - 12} y1={y} x2={x + 12} y2={y} /><line x1={x - 8} y1={y + 6} x2={x + 8} y2={y + 6} /><line x1={x - 4} y1={y + 12} x2={x + 4} y2={y + 12} />
    </g>
  )
}

// ====================================================================================================================
// media-open (scene open)
// ====================================================================================================================
const OPEN_G = {
  d: { tag: [480, 60, 'middle'], clock: [115, 58, 150], win: [60, 92, 240, 108], pc: [170, 250], jack: [440, 250], sw: [760, 250], badgeY: 330, cli: [560, 380, 360, 90], room: [60, 90, 840, 260] },
  p: { tag: [506, 64, 'end'], clock: [97, 58, 146], win: [24, 100, 492, 70], pc: [110, 230], jack: [270, 230], sw: [430, 230], badgeY: 300, cli: [24, 380, 492, 90], room: [24, 100, 492, 210] },
}

function MediaOpen({ A, P, scene }) {
  const v = scene.visual, t = A.t
  const G = P ? OPEN_G.p : OPEN_G.d
  const wb = A.p('whiteboard', 1.0, 0, easeInOut)
  const textO = 1 - A.p('whiteboard', 0.3)
  const shapeO = 1 - A.p('whiteboard', 0.7, 0.25)
  // the room shrinks toward card 1
  const card1 = P ? [34, 96, 234, 136] : [56, 104, 262, 170]
  const [rx, ry, rw, rh] = G.room
  const sc = mix(1, card1[2] / rw, wb)
  const tx = mix(0, card1[0] + 6 - rx * (card1[2] / rw), wb), ty = mix(0, card1[1] + 30 - ry * (card1[2] / rw), wb)
  // the X-ray bar: steps on the cues, a slow creep in between, then 9 → 12 % across b1
  const steps = [['xray', 0], ['waits', 3], ['waits2', 5], ['twenty', 9]]
  let pct = 0
  steps.forEach(([k, val], i) => {
    const nxt = steps[i + 1] ? steps[i + 1][1] : 9
    const s0 = A.since(k)
    if (s0 >= 0) pct = Math.max(pct, val + Math.min(Math.max(0, nxt - val - 0.6), s0 === Infinity ? 0 : 0.35 * s0))
  })
  if (A.b === 0 && A.on('twenty')) pct = 9 + Math.min(0.6, 0.3 * A.since('twenty'))
  if (A.b >= 1) pct = 9.6 + 2.4 * clamp(A.since('#1') / 15)
  const pctTxt = `${Math.floor(pct)}%`
  const winO = A.p('xray', 0.4)
  const slowO = A.p('crawl', 0.35)
  // the CLI card (b1)
  const cliIn = A.p('checks', 0.6, 0, easeInOut)
  const cliO = cliIn * (1 - A.p('whiteboard', 0.4))
  const clockO = A.p('monday', 0.4) * (1 - A.p('whiteboard', 0.4))
  const leads = A.p('leads', 0.5) * (1 - A.p('between', 0.3))
  const dashed = A.on('between')
  const qO = A.p('between', 0.35)
  const qPulse = bump(A.since('hold'), 0.8)
  const magO = A.p('early', 0.5, 0, backOut)
  // value slot text
  const slot = A.on('hundred') ? v.cli.value : A.on('gigabit') ? v.cli.guess : ''
  const slotRed = A.on('hundred')
  const slotPop = bump(A.since('hundred'), 0.5)
  // board (b2+)
  const frameO = A.p('whiteboard', 0.6, 0.3)
  const cards = (v.board.cards || []).map(c => ({ title: c.title, sub: c.sub, fault: c.fault }))
  const pulse = i => bump(A.since('jobs') - i * 0.45, 0.6)
  cards[0] = { ...cards[0], o: A.p('whiteboard', 0.5, 0.45), hi: pulse(0) }
  cards[1] = { ...cards[1], o: A.p('annex', 0.4), titleP: tp(A, 'annex', cards[1].title), subP: tp(A, 'fifty', cards[1].sub), icons: { car: A.p('parking', 0.4) }, hi: pulse(1) }
  cards[2] = { ...cards[2], o: A.p('backup', 0.4), titleP: tp(A, 'backup', cards[2].title), subP: tp(A, 'cut', cards[2].sub), icons: { cutLine: A.p('cut', 0.4, 0.4), calendar: A.p('bookings', 0.4) }, hi: pulse(2) }
  cards[3] = { ...cards[3], o: A.p('wifi', 0.4), titleP: tp(A, 'wifi', cards[3].title), subP: tp(A, 'wifi', cards[3].sub, 0.7), hi: pulse(3) }
  // the medium question (b3)
  const headO = A.p('underneath', 0.4) * (1 - A.p('five', 0.4))
  const head = v.headingLines.join(' ')
  const headP = A.p('underneath', 1.4, 0, lin)
  const iconO = k => A.p(k, 0.4) * (1 - A.p('five', 0.4))
  const medO = A.p('medium', 0.4) * (1 - A.p('five', 0.4))
  // FiveQs
  const fq = v.fiveQs
  const N = v.notes
  // a note that grows: each step keeps the text already typed and types only its new part
  const noteOf = list => {
    let txt = null, p = 1, prev = ''
    list.forEach(([text, key]) => {
      if (!A.on(key)) return
      const keep = text.startsWith(prev) ? prev.length : 0
      const k = tp(A, key, text.slice(keep))
      txt = text; p = (keep + (text.length - keep) * k) / text.length; prev = text
    })
    return [txt, p]
  }
  const [farNote, farP] = noteOf(P ? N.farPhone : N.far.slice(0, 1))
  const [far2, far2P] = P ? [null, 1] : noteOf(N.far.slice(1))
  const [nearNote, nearP] = noteOf(P ? N.nearbyPhone : N.nearby)
  const walk = A.p('walks', 2.4, 0, easeInOut)
  const rows = [
    { o: A.p('far', 0.3), p: tp(A, 'far', fq.rows[0].text), note: farNote, noteP: farP, note2: far2, note2P: far2P },
    { o: A.p('fast', 0.3), p: tp(A, 'fast', fq.rows[1].text) },
    { o: A.p('nearby', 0.3), p: tp(A, 'nearby', fq.rows[2].text), note: nearNote, noteP: nearP, iconO: [A.p('noise', 0.4), A.p('fire', 0.4)] },
    { o: A.p('move', 0.3), p: tp(A, 'move', fq.rows[3].text), walk: P ? walk : 0 },
    { o: A.p('cost', 0.3), p: tp(A, 'cost', fq.rows[4].text), iconO: [A.p('parts', 0.4), A.p('labor', 0.4)] },
  ]
  const compact = A.p('pocket', 0.9, 0, easeInOut)
  const flip = A.p('disguise', 0.9, 0, easeInOut)
  const slots = A.p('five', 0.6, 0.2)
  const fqHeading = { text: v.heading5, o: A.p('five', 0.4, 0.15), p: tp(A, 'five', v.heading5, 0.15) }
  const icons = P ? [[150, 470], [270, 470], [390, 470]] : [[680, 166], [780, 166], [880, 166]]
  const medY = P ? 530 : 232
  const [wx, wy, ww, wh] = G.win
  const [cx0, cy0, cw, ch] = G.cli
  const pcX = G.pc[0], jx = G.jack[0], sx = G.sw[0], ly = G.pc[1]
  const ds = P ? 1.15 : 1.4
  const cable = [[pcX + 34 * ds, ly + 8], [jx - 16, ly + 8], [jx + 16, ly + 8], [sx - 44 * ds, ly + 8]]
  return (
    <g>
      <ClockPill x={G.clock[0]} y={G.clock[1]} w={G.clock[2]} text={v.clock} o={clockO} pop={bump(A.since('monday'), 0.5)} />
      {/* the room: shapes shrink into card 1, texts fade */}
      {shapeO > 0.001 && (
        <g opacity={shapeO} transform={`translate(${tx} ${ty}) scale(${sc})`}>
          {leads > 0.001 && <path d={`M ${cable[0][0]} ${cable[0][1]} L ${cable[3][0]} ${cable[3][1]}`} stroke={WARN} strokeWidth="14" opacity={0.35 * leads} strokeLinecap="round" />}
          <line x1={cable[0][0]} y1={cable[0][1]} x2={cable[1][0]} y2={cable[1][1]} stroke="var(--text-primary)" strokeWidth="4" strokeDasharray={dashed ? '9 7' : undefined} />
          <line x1={cable[2][0]} y1={cable[2][1]} x2={cable[3][0]} y2={cable[3][1]} stroke="var(--text-primary)" strokeWidth="4" strokeDasharray={dashed ? '9 7' : undefined} />
          <Device type="pc" x={pcX} y={ly} s={ds} />
          {/* the network card: a small tab under the PC */}
          <rect x={pcX + 18 * ds} y={ly + 2} width="22" height="12" rx="2" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
          <rect x={jx - 16} y={ly - 14} width="32" height="44" rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" data-obj="wall jack" />
          <rect x={jx - 7} y={ly + 2} width="14" height="12" rx="2" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
          <Device type="switch" x={sx} y={ly} s={ds} t={t} reduced={A.reduced} />
          {winO > 0.001 && (
            <g opacity={winO} data-obj="x-ray viewer">
              <rect x={wx} y={wy} width={ww} height={wh} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
              {/* thumbnail: a dark tile with a faint bone */}
              <rect x={wx + 16} y={wy + (P ? 10 : 18)} width={P ? 60 : 60} height={P ? 50 : 72} rx="6" fill={tint('var(--text-secondary)', 30)} />
              <path d={P ? `M ${wx + 34} ${wy + 20} L ${wx + 58} ${wy + 50}` : `M ${wx + 34} ${wy + 32} L ${wx + 58} ${wy + 76}`} stroke="var(--surface)" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
              {/* progress bar */}
              {(() => {
                const bx = P ? 120 : wx + 92, bw = P ? 260 : 132, by = P ? wy + 30 : wy + 40
                return (
                  <g>
                    <rect x={bx} y={by} width={bw} height="14" rx="7" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2" />
                    <rect x={bx} y={by} width={Math.max(4, (bw * pct) / 100)} height="14" rx="7" fill={slowO > 0.5 ? FAULT : 'var(--text-primary)'} />
                  </g>
                )
              })()}
            </g>
          )}
        </g>
      )}
      {textO > 0.001 && (
        <g opacity={textO}>
          <Txt x={G.tag[0]} y={G.tag[1]} s={P ? 22 : 24} w={800} anchor={G.tag[2]}>{typ(v.roomTag, tp(A, 'four', v.roomTag))}</Txt>
          {winO > 0.001 && (
            <g opacity={winO}>
              <Txt x={P ? 396 : wx + 92} y={P ? wy + 44 : wy + 88} s={20} w={800} anchor="start">{pctTxt}</Txt>
              {slowO > 0.001 && <Txt x={P ? 506 : wx + 224} y={P ? wy + 44 : wy + 88} s={20} w={800} anchor="end" fill={FAULT_TEXT} o={slowO}>{v.xray.slow}</Txt>}
              {!P && <Txt x={wx + 92} y={wy + 28} s={19} w={700} anchor="start" fill="var(--text-secondary)">X-ray</Txt>}
            </g>
          )}
          <Pill x={pcX} y={G.badgeY} text={v.badges.pc} s={19} c="var(--text-primary)" o={A.p('card', 0.4)} />
          <Pill x={sx} y={G.badgeY} text={v.badges.switch} s={19} c="var(--text-primary)" o={A.p('too', 0.4)} />
          {qO > 0.001 && <Qmark x={jx} y={ly - 44} s={mix(0.8, 1.1, qPulse)} o={qO * shapeO} />}
          <Magnifier x={jx + 44} y={ly - 48} o={magO * shapeO} />
        </g>
      )}
      {/* the CLI card */}
      {cliO > 0.001 && (
        <g opacity={cliO} transform={`translate(0 ${30 * (1 - cliIn)})`} data-obj="cli card">
          <rect x={cx0} y={cy0} width={cw} height={ch} rx="12" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
          <Txt x={cx0 + 20} y={cy0 + 32} s={20} w={800} anchor="start" mono>{v.cli.title}</Txt>
          <Txt x={cx0 + 20} y={cy0 + 68} s={20} w={700} anchor="start" fill="var(--text-secondary)" mono>speed:</Txt>
          {slot && <g transform={`translate(${cx0 + 112} ${cy0 + 68}) scale(${1 + 0.12 * slotPop})`}><Txt x={0} y={0} s={22} w={900} anchor="start" mono fill={slotRed ? FAULT_TEXT : 'var(--text-primary)'}>{slot}</Txt></g>}
          {A.on('tenth') && <Txt x={cx0 + cw - 20} y={cy0 + 68} s={20} w={800} anchor="end" o={A.p('tenth', 0.4)}>{v.cli.tenth}</Txt>}
        </g>
      )}
      {/* Dana's whiteboard */}
      <Whiteboard P={P} o={1} frameO={frameO} tabO={frameO} tab={v.board.tab} cards={cards} />
      {/* the medium question */}
      {headO > 0.001 && (P
        ? <Txt x={34} y={414} s={21} w={800} anchor="start" o={headO}>{typ(head, headP)}</Txt>
        : <g opacity={headO}>
          <Txt x={640} y={92} s={22} w={800} anchor="start">{typ(v.headingLines[0], headP * 2)}</Txt>
          <Txt x={640} y={118} s={22} w={800} anchor="start">{typ(v.headingLines[1], headP * 2 - 1)}</Txt>
        </g>)}
      {v.media.map(([kind, key, label], i) => {
        const o = iconO(key)
        if (o <= 0.001) return null
        const [ix, iy] = icons[i]
        return (
          <g key={kind} opacity={o} transform={`translate(${ix} ${iy}) scale(${mix(0.6, 1, A.p(key, 0.4, 0, backOut))}) translate(${-ix} ${-iy})`}>
            <g transform={`translate(${ix} ${iy})`}>
              {kind === 'copper' ? <MediaIcon kind="copper" mono /> : <g transform="scale(1.1)"><Glyph kind={kind === 'fiber' ? 'fiber' : 'wifi'} c="var(--text-primary)" /></g>}
            </g>
            <Txt x={ix} y={iy + 36} s={19} w={700} fill="var(--text-secondary)">{label || key}</Txt>
          </g>
        )
      })}
      {medO > 0.001 && <Txt x={P ? 270 : 780} y={medY} s={19} w={700} anchor="middle" o={medO}>{typ(v.mediumLine, tp(A, 'medium', v.mediumLine))}</Txt>}
      {/* desktop: a second tablet walks the row's empty note line (round 2: never over the "Does it move?" label) */}
      {!P && walk > 0.001 && walk < 0.999 && (() => {
        const k = Math.sin(Math.PI * walk)
        return <g opacity={Math.min(1, k * 4) * (1 - compact)} transform={`translate(${712 + 180 * k} 395) scale(0.7)`}><Glyph kind="tablet" c="var(--text-primary)" /></g>
      })()}
      <FiveQs P={P} rows={rows} heading={fqHeading} slots={slots} compact={compact} flip={flip} badgeTag={{ text: v.badgeTag, o: A.p('scenario', 0.4), p: tp(A, 'scenario', v.badgeTag) }} />
    </g>
  )
}


// ====================================================================================================================
// pair-twist (scene twist)
// ====================================================================================================================
// The shared PairRun draws the dashed wire on top when the pair is straight; the plan wants the SOLID wire ("Wire 1")
// nearer the motor, so the wires are drawn flipped about the pair's axis (a twisted pair is symmetric) and the motor +
// EMI strokes come from a second, wire-less PairRun.
function PairTwist({ A, P, scene }) {
  const v = scene.visual, t = A.t
  const G = P ? { y: 200, x1: 500 } : { y: 250, x1: 700 }
  const Y = G.y
  // b0 set: the jacket, the devices, the cut end
  const trick = A.p('trick', 0.5)
  const x0 = P ? 40 : mix(150, 100, A.p('trick', 0.8, 0, easeInOut))
  const jacketO = 1 - trick
  const tagO = A.p('twisted', 0.4) * (1 - A.p('difference', 0.4))
  const devs = v.devices
  const devPos = P ? [[60, 76], [190, 76], [320, 76]] : [[62, 160], [62, 250], [62, 340]]
  const devLabels = { pc: 'desk', phone: 'phone', ap: 'AP' }
  const endIn = A.p('cut', 0.5, 0, backOut)
  const endO = A.p('cut', 0.3) * (1 - trick)
  // wires and twist
  const itself = A.p('itself', 1.0, 0, easeInOut)
  const untw = A.p('untwist', 0.8, 0, easeInOut)
  const retw = A.p('tighter', 1.0, 0, easeInOut)
  const twist = A.b === 0 ? itself : A.b < 3 ? 1 : A.b === 3 ? (A.on('tighter') ? retw : 1 - untw) : 1
  const tight = A.on('tighter') ? 1 + retw : 1
  const wiresO = (A.b === 0 ? A.p('itself', 0.4) : 1) * (1 - A.p('utp', 0.4))
  const crossings = A.b === 2 ? 18 * A.p('trading', 3.0, 0, lin) : 0
  const motorO = A.p('motor', 0.5) * (1 - A.p('utp', 0.4))
  const emiS = A.since('emi')
  const emiK = Number.isFinite(emiS) ? emiS : A.t + 100
  const emiP = A.b < 2 ? 0 : A.on('emi') ? (A.reduced ? 1 : Math.min(1, emiK / 0.8) < 1 ? emiK / 0.8 : 0.35 + 0.65 * ((emiK * 0.9) % 1)) : 0
  const emiO = A.p('emi', 0.3) * (1 - A.p('utp', 0.4)) * (A.on('untwist') && !A.on('closer') ? 1 : 1)
  const pulse = A.b === 1 && A.on('difference') ? { o: 1 - A.p('difference', 0.3, 1.1), p: A.p('difference', 1.2, 0, lin) } : null
  // the scope
  // (the panel arrives with the idea it shows: "a difference between its two wires")
  const scopeO = A.p('difference', 0.5) * (1 - A.p('utp', 0.4))
  const lanesO = [0, 1, 2].map(i => A.p('difference', 0.4, 0.2 * i))
  const tighterK = A.p('tighter', 0.4)
  const s1 = A.p('jump', 0.5), sCl = A.p('closer', 0.6) * (1 - tighterK)
  const leftover = A.p('cancel', 0.6) * (1 - tighterK)
  const traces = [
    { p: A.p('up', 0.9, 0, lin), step: 1, spike: 1.0 * s1 + 0.6 * sCl, spikeAt: 0.62 },
    { p: A.p('down', 0.9, 0, lin), step: -1, spike: 1.0 * s1 - 0.5 * sCl, spikeAt: 0.62 },
    { p: A.p('cares', 0.9, 0, lin), step: 2, spike: 1.1 * leftover, noise: leftover, spikeAt: 0.62, ok: A.p('cares', 0.4, 0.8) * (1 - leftover) },
  ]
  const minus = A.p('rx', 0.4)
  // b4–b6: UTP alone, then UTP and STP side by side (before / after), then the ground wire on the STP
  const big = A.p('utp', 0.6, 0.2, easeInOut)
  const sh = A.p('shielded', 0.8, 0, easeInOut)
  const catchK = A.p('catch', 0.5)
  const U = P
    ? { x: mix(270, 140, sh), y: mix(290, 300, sh), r: mix(90, 70, sh) }
    : { x: mix(300, 180, sh), y: mix(230, 200, sh), r: mix(100, 80, sh) }
  const CE = P ? { x: 390, y: 300, r: 70 } : { x: 420, y: 200, r: 80 }
  const stpO = A.p('shielded', 0.5, 0.3)
  const uO = big * (P ? 1 - catchK : 1)
  const foilO = A.p('foil', 0.5), braidO = A.p('braided', 0.5)
  const stpName = A.on('stp') && !P ? typ(v.stpName, tp(A, 'stp', v.stpName)) : typ(v.stp, tp(A, 'shielded', v.stp, 0.3))
  const labels = [['pairs', stpName, 1], ['foil', typ(v.foil, tp(A, 'foil', v.foil)), A.p('foil', 0.3)], ['braid', typ(v.braid, tp(A, 'braided', v.braid)), A.p('braided', 0.3)]]
  if (P) labels.push(['braid', `${typ('STP', A.p('stp', 0.3, 0, lin))}${A.on('ftp') ? typ(' · FTP', A.p('ftp', 0.4, 0, lin)) : ''}`, A.p('stp', 0.3)])
  // the X-ray machine's power supply and its noise, aimed at the STP ring
  const PB = P ? [470, 170] : [300, 76]
  const src = P ? [452, 196] : [322, 102]
  const dirN = Math.hypot(src[0] - CE.x, src[1] - CE.y)
  const edge = [CE.x + ((src[0] - CE.x) / dirN) * CE.r * 0.98, CE.y + ((src[1] - CE.y) / dirN) * CE.r * 0.98]
  const bounceO = A.p('electrical', 0.4) * (1 - A.p('grounded', 0.3)) * (A.b >= 6 && A.on('blocking') ? 0 : 1)
  const qT = A.b === 4 ? Math.max(0, fin(A.since('electrical'), 0)) : A.t + 3 * A.b
  const q = A.reduced ? 0.4 : (qT * 0.7) % 1
  const stickO = A.p('grounded', 0.5) * (1 - A.p('blocking', 0.6))
  const fall = A.p('blocking', 0.9)
  const wireBroken = A.on('grounded') && !A.on('blocking')
  // b5 amber tag
  const notO = A.p('nothing', 0.3) * (1 - A.p('catch', 0.4))
  const notParts = v.notTag.parts.map(([text, key]) => (A.on(key) ? typ(text, tp(A, key, text)) : '')).join('')
  // b6 ground, panel, closet
  const gnd = A.p('ground', 0.7, 0, lin)
  const PN = P ? { x: 140, y: 470 } : { x: 420, y: 410 }
  const wireFrom = P ? [340, 339] : [CE.x, CE.y + CE.r * 0.95]
  const wireTo = P ? [PN.x + 32, PN.y - 4] : [PN.x, PN.y - 11]
  const wx = mix(wireFrom[0], wireTo[0], gnd), wy = mix(wireFrom[1], wireTo[1], gnd)
  const GS = P ? [PN.x - 50, PN.y] : [PN.x, PN.y + 26]
  const bondedHi = 0
  const drainsO = A.p('drains', 0.4) * (1 - A.p('blocking', 0.4))
  const flowK = A.on('blocking', 0.4) && !A.reduced ? (fin(A.since('blocking'), A.t) * 0.8) % 1 : 0
  const fibO = A.p('fib', 0.4) * (P ? 1 - catchK : 1)
  const okO = A.p('blocking', 0.4)
  const okAt = P ? [390, 210] : [CE.x + CE.r * 0.72 + 6, CE.y - CE.r * 0.72 - 6]
  return (
    <g>
      {/* b0: the jacket, the tag, the devices */}
      {tagO > 0.001 && <Txt x={P ? 506 : 400} y={P ? 160 : 206} s={P ? 22 : 24} w={800} anchor={P ? 'end' : 'middle'} o={tagO}>{typ(v.jacketTag, tp(A, 'twisted', v.jacketTag))}</Txt>}
      {devs.map(([kind, key], i) => {
        const o = A.p(key, 0.35) * (1 - trick)
        if (o <= 0.001) return null
        const [bx, by] = devPos[i]
        const lp = P ? [bx, by + 24, mix(bx, 46, 0.4), 150, 46, Y - 22] : [bx + 24, by, 110, by, x0 - 14, Y]
        const plug = A.p(key, 0.5, 0.1)
        return (
          <g key={kind}>
            {P
              ? <path d={`M ${lp[0]} ${lp[1]} Q ${lp[2]} ${lp[3]} ${mix(lp[0], lp[4], plug)} ${mix(lp[1], lp[5], plug)}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" opacity={o} />
              : <path d={`M ${lp[0]} ${lp[1]} Q ${lp[2]} ${lp[3]} ${mix(lp[0], lp[4], plug)} ${mix(lp[1], lp[5], plug)}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" opacity={o} />}
            {P
              ? <g opacity={o}><DevBadge kind={kind} x={bx} y={by} /><Txt x={bx + 30} y={by + 7} s={19} w={700} anchor="start" fill="var(--text-secondary)">{devLabels[kind]}</Txt></g>
              : <DevBadge kind={kind} x={bx} y={by} o={o} label={devLabels[kind]} />}
          </g>
        )
      })}
      {/* the pair: jacket + wires (flipped, see above) */}
      <g transform={`translate(0 ${2 * Y}) scale(1 -1)`}>
        <PairRun P={P} x0={x0} x1={G.x1} y={Y} twist={twist} tight={tight} jacket={jacketO} wires={wiresO} crossings={crossings} pulse={pulse} />
      </g>
      <PairRun P={P} x0={x0} x1={G.x1} y={Y} twist={twist} tight={tight} wires={0} motor={motorO} emiTag={A.p('emi', 0.4)} />
      <EmiRays P={P} x0={x0} x1={G.x1} y={Y} twist={twist} tight={tight} o={emiO} p={emiP} />
      {motorO > 0.001 && <Txt x={(P ? 160 : 400) - 42} y={(P ? 104 : 118) + 7} s={20} w={800} anchor="end" o={motorO}>motor</Txt>}
      {/* tags under the pair (b3) */}
      {A.on('faster') && <Txt x={P ? 270 : 400} y={P ? 640 : 320} s={20} w={800} o={A.p('faster', 0.4) * (1 - A.p('utp', 0.4))}>{typ(v.tighter, tp(A, 'faster', v.tighter))}</Txt>}
      {/* the cut end (b0) */}
      {endO > 0.001 && (
        <g opacity={endO} transform={`translate(${P ? 270 : 560} ${P ? 400 : 400}) scale(${mix(0.6, 1, endIn)}) translate(${P ? -270 : -560} -400)`}>
          <CableEnd P={P} x={P ? 270 : 560} y={400} r={P ? 80 : 70} kind="utp" o={{ pairs: A.p('four', 0.3), pairsN: A.on('four') ? 4 * A.p('four', 1.2, 0, lin) + 0.001 : 0, fill: A.p('copper', 0.3) }} labelSide="none" />
        </g>
      )}
      {/* the scope */}
      <Scope P={P} o={scopeO} lanesO={lanesO} headP={tp(A, 'rxhead', 'Receiver')} headO={A.p('rxhead', 0.3)} traces={traces} minus={minus} />
      {A.b >= 2 && A.on('cancels') && !A.on('untwist') && <Burst x={P ? 470 : 880} y={P ? 470 : 360} s={A.since('cancels')} r={22} reduced={A.reduced} />}
      {leftover > 0.001 && <Tag x={P ? 270 : 825} y={P ? 600 : 440} text={v.noiseLeft} c={FAULT} o={leftover * (1 - A.p('utp', 0.4))} />}
      {/* b4–b6: UTP, then STP beside it */}
      {uO > 0.001 && (
        <g>
          <CableEnd P={P} x={U.x} y={U.y} r={U.r} kind="utp" oAll={uO} hi={{ pairs: bump(A.since('only'), 1.4) }} labelSide="none" />
          <Txt x={U.x} y={U.y + U.r + 32} s={P ? 19 : 20} w={700} o={uO}>{typ(v.utp, tp(A, 'utp', v.utp))}</Txt>
        </g>
      )}
      {stpO > 0.001 && (
        <CableEnd P={P} x={CE.x} y={CE.y} r={CE.r} kind="stp" oAll={stpO} o={{ foil: foilO, braid: braidO }}
          labels={labels} labelSide={P ? 'below' : 'right'} labelX={P ? 390 : 540} labelY={P ? 400 : 170} />
      )}
      {!P && A.on('ftp') && <Txt x={540} y={264} s={20} w={700} anchor="start" o={A.p('ftp', 0.4)}>{typ(v.ftpName.replace('· ', 'or '), tp(A, 'ftp', v.ftpName))}</Txt>}
      {/* noise bouncing off the shield (b4–b5) */}
      {bounceO > 0.001 && (
        <g opacity={bounceO * big}>
          <Noise x0={src[0]} y0={src[1]} x1={edge[0]} y1={edge[1]} p={Math.min(1, q * 2)} o={1 - Math.max(0, (q - 0.5) * 2)} n={3} phase={t * 3} c={WARN} />
          {q > 0.5 && <Noise x0={edge[0]} y0={edge[1]} x1={edge[0] + (P ? 40 : 50)} y1={edge[1] + (P ? 10 : -70)} p={(q - 0.5) * 2} o={1 - (q - 0.5) * 2} n={2} spread={14} phase={t * 3} c={WARN} />}
        </g>
      )}
      <PowerBox x={PB[0]} y={PB[1]} o={A.p('xray', 0.4) * big} />
      {fibO > 0.001 && (P
        ? <g opacity={fibO}><g transform="translate(190 548) scale(0.8)"><Glyph kind="fiber" c="var(--text-primary)" /></g><Txt x={214} y={555} s={19} w={700} anchor="start">{typ(v.fiberTag.p, tp(A, 'fib', v.fiberTag.p))}</Txt></g>
        : <g opacity={fibO}><g transform="translate(560 318) scale(0.9)"><Glyph kind="fiber" c="var(--text-primary)" /></g><Txt x={590} y={325} s={19} w={700} anchor="start">{typ(v.fiberTag.p, tp(A, 'fib', v.fiberTag.p))}</Txt></g>)}
      {/* b5: the amber "≠" tag */}
      {notO > 0.001 && (P
        ? <g opacity={notO}>
          <Txt x={270} y={590} s={19} w={800} fill={WARN}>{typ(v.notTag.p[0], A.on('transfer') ? 1 : A.p('nothing', 0.2))}</Txt>
          {A.on('spanning') && <Txt x={270} y={618} s={19} w={800} fill={WARN}>{A.on('chapter') ? v.notTag.p[1] : typ('≠ Spanning Tree', tp(A, 'spanning', '≠ Spanning Tree'))}</Txt>}
        </g>
        : <Txt x={480} y={372} s={19} w={800} fill={WARN} o={notO}>{notParts}</Txt>)}
      {/* b6: the ground wire, the patch panel, the closet */}
      {gnd > 0.001 && (
        <g>
          <line x1={wireFrom[0]} y1={wireFrom[1]} x2={wx} y2={wy} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={wireBroken ? '7 9' : undefined} />
          {wireBroken && <path d={`M ${mix(wireFrom[0], wireTo[0], 0.5) - 8} ${mix(wireFrom[1], wireTo[1], 0.5) - 8} l 16 16 m 0 -16 l -16 16`} stroke={FAULT} strokeWidth="3.2" strokeLinecap="round" />}
          {flowK > 0 && [0, 0.33, 0.66].map(d => { const k = (flowK + d) % 1; return <circle key={d} cx={mix(wireFrom[0], wireTo[0], k)} cy={mix(wireFrom[1], wireTo[1], k)} r="4.5" fill={FAULT} opacity={1 - k} /> })}
          <g opacity={A.p('ground', 0.4, 0.4)} data-obj="patch panel">
            <rect x={PN.x - 32} y={PN.y - 11} width="64" height="22" rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
            {[-20, -7, 6, 19].map(d => <rect key={d} x={PN.x + d - 4} y={PN.y - 4} width="8" height="8" rx="1" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />)}
            {!P && <line x1={PN.x} y1={PN.y + 11} x2={PN.x} y2={GS[1] - 10} stroke="var(--text-primary)" strokeWidth="2.6" />}
            {P && <line x1={PN.x - 32} y1={PN.y} x2={GS[0]} y2={GS[1] - 10} stroke="var(--text-primary)" strokeWidth="2.6" />}
            {bondedHi > 0.001 && <circle cx={GS[0]} cy={GS[1] + 2} r="18" fill={WARN} opacity={0.35 * Math.min(1, bondedHi)} />}
            <Ground x={GS[0]} y={GS[1]} />
          </g>
        </g>
      )}
      {drainsO > 0.001 && (
        <g opacity={drainsO}>
          <Txt x={P ? 236 : 434} y={P ? 404 : 362} s={19} w={700} anchor={P ? 'end' : 'start'} fill="var(--text-secondary)">{typ('drains noise to ground', tp(A, 'drains', 'drains noise to ground'))}</Txt>
        </g>
      )}
      {A.on('blocking') && <Txt x={P ? 236 : 434} y={P ? 404 : 362} s={19} w={800} anchor={P ? 'end' : 'start'} o={A.p('blocking', 0.3)}>{typ('bonded: blocks noise', A.p('blocking', 0.4, 0, lin))}</Txt>}
      {A.on('panel') && <Txt x={P ? PN.x : 470} y={P ? 510 : 416} s={19} w={700} anchor={P ? 'middle' : 'start'} o={A.p('panel', 0.3)}>{typ(v.panel, tp(A, 'panel', v.panel))}</Txt>}
      {A.on('closet') && (
        <g opacity={A.p('closet', 0.4)}>
          <rect x={P ? 64 : 368} y={P ? 444 : 384} width={P ? 176 : 224} height={P ? 78 : 82} rx="10" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 5" />
          <Txt x={P ? 270 : 368} y={P ? 570 : 494} s={19} w={700} anchor={P ? 'middle' : 'start'} fill="var(--text-secondary)">{typ(v.closet, tp(A, 'closet', v.closet))}</Txt>
        </g>
      )}
      {/* noise stuck on the shield, then falling away */}
      {stickO > 0.001 && (
        <g opacity={stickO} fill="none" stroke={FAULT} strokeWidth="2.6" strokeLinecap="round">
          {(P ? [300, 330, 270, 0, 240] : [225, 250, 200, 270, 180]).map((a, i) => {
            const rr = CE.r * 0.95 + 8 + 30 * fall
            const ax = CE.x + rr * Math.cos((a * Math.PI) / 180), ay = CE.y + rr * Math.sin((a * Math.PI) / 180) - 30 * fall
            return <path key={i} d={`M ${ax - 8} ${ay - 4} l 5 8 l 5 -8 l 5 8`} opacity={A.on('grounded', 0.3 * i) ? 1 : 0} />
          })}
        </g>
      )}
      {A.on('collect') && <Txt x={P ? 270 : 770} y={P ? 610 : 424} s={19} w={800} fill={FAULT_TEXT} o={A.p('collect', 0.3) * (1 - A.p('blocking', 0.4))}>{typ(v.noGround, tp(A, 'collect', v.noGround))}</Txt>}
      {okO > 0.001 && <Check x={okAt[0]} y={okAt[1]} o={okO} />}
      {A.on('blocking', 0.5) && <Burst x={okAt[0]} y={okAt[1]} s={fin(A.since('blocking'), 9) - 0.5} r={18} reduced={A.reduced} />}
    </g>
  )
}

// ====================================================================================================================
// cat-ladder (scene categories)
// ====================================================================================================================
// cell [text, cue] → { t, o, p }
const cellOn = (A, pair, extra = {}) => (pair ? { t: pair[0], o: A.p(pair[1], 0.3), p: tp(A, pair[1], pair[0]), ...extra } : { t: '' })
// a row's sub-line: the parts typed on their cues
const subText = (A, subs = []) => subs.map(([text, key]) => (A.on(key) ? typ(text, tp(A, key, text)) : '')).join('')

function SineSample({ P, A, t }) {
  const freqO = A.p('freq', 0.4) * (1 - A.p('ladder', 0.4))
  if (freqO <= 0.001) return null
  const [x0, x1, cy, amp] = P ? [40, 500, 240, 30] : [300, 860, 245, 44]
  const draw = A.p('freq', 1.4, 0, lin)
  const cyc = mix(4, 8, A.p('bits', 0.9, 0, easeInOut))
  const N = 160
  const ph = A.reduced ? 0 : t * 1.2
  const pts = []
  for (let i = 0; i <= N * draw; i++) {
    const q = i / N
    pts.push(`${mix(x0, x1, q).toFixed(1)},${(cy - amp * Math.sin(2 * Math.PI * cyc * q + ph)).toFixed(1)}`)
  }
  const dotsO = A.p('change', 0.4)
  const dots = []
  for (let k = 0; k < 2 * cyc; k++) {
    const q = ((k + 0.5) / 2 - ph / (2 * Math.PI)) / cyc
    const qq = ((q % (1 / cyc)) + 1 / cyc) % (1 / cyc) + Math.floor(q * cyc) / cyc
    if (qq < 0 || qq > draw) continue
    dots.push([mix(x0, x1, qq), cy - amp * Math.sin(2 * Math.PI * cyc * qq + ph)])
  }
  const bitsO = A.p('bits', 0.4, 0.4)
  const bits = ['1', '0', '1', '1', '0', '…']
  return (
    <g opacity={freqO} data-obj="sine sample">
      <line x1={x0} y1={cy} x2={x1} y2={cy} stroke="var(--border)" strokeWidth="1.5" />
      {pts.length > 1 && <polyline points={pts.join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="3.5" strokeLinejoin="round" />}
      {dotsO > 0.001 && dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={WARN} opacity={dotsO} />)}
      {bitsO > 0.001 && bits.map((b, i) => <Txt key={i} x={mix(x0 + 30, x1 - 30, i / (bits.length - 1))} y={cy - amp - 14} s={20} w={800} o={bitsO * A.p('bits', 0.3, 0.4 + i * 0.12)}>{b}</Txt>)}
    </g>
  )
}

function CatLadder({ A, P, scene }) {
  const v = scene.visual, t = A.t
  const R = Object.fromEntries(v.rows.map(r => [r.id, r]))
  const tableO = 1 - A.p('habit', 0.5)
  const ins7 = A.p('7', 0.7, 0, easeInOut)
  const order = ['cat5', 'cat5e', 'cat6', 'cat6a', 'cat7', 'cat8']
  const yOf = id => {
    const n = id === 'cat8' ? 4 + ins7 : order.indexOf(id)
    return P ? 150 + 62 * n : 138 + 54 * n
  }
  const distGlow = bump(A.since('h100'), 1.6) + 0.35 * A.p('h100', 0.4) * (1 - A.p('min10', 0.4))
  const rowO = r => (r.ghost ? Math.max(A.p(r.cue, 0.3), A.p(r.ghost[1], 0.3)) : A.p(r.cue, 0.3))
  const lettersGlow = bump(A.since('letters'), 1.8)
  const hi6a = A.p('min10', 0.4) * 0.8
  const sixAGhost = A.on('full') && !A.on('r6a')
  // ---- desktop table rows
  const rows = order.map(id => {
    const r = R[id]
    const cells = [
      { t: r.cat, o: A.p(r.cue, 0.3), p: tp(A, r.cue, r.cat), glow: 0 },
      cellOn(A, r.mhz),
      cellOn(A, r.speed),
      r.ghost && sixAGhost ? { t: r.ghost[0], o: A.p(r.ghost[1], 0.3), ghost: 1, c: 'var(--text-secondary)' } : cellOn(A, r.dist, { glow: id !== 'cat7' && id !== 'cat8' ? distGlow : 0, ring: r.ring && r.ring[1] === 't30' ? A.p('t30', 0.4) : 0 }),
    ]
    // the marks' legends live in the rows' sub-lines (round 2): Cat 5e's sub becomes "e = enhanced · ★ minimum…" on
    // «minimum»; Cat 6a's becomes "☆ 10 Gbps at 100 m: Cat 6a minimum" on «6a» (b4), clear of the Distance band
    const starOn = r.star && A.on(r.star[1])
    const subT = id === 'cat5e' && starOn ? r.subs[0][0] + ' · ' + typ(r.star[0], tp(A, r.star[1], r.star[0]))
      : id === 'cat6a' && starOn ? typ(r.star[0], tp(A, r.star[1], r.star[0]))
        : subText(A, r.subs)
    const tag = r.tag && A.on(r.tag[1]) ? { t: typ(r.tag[0], tp(A, r.tag[1], r.tag[0])), o: A.p(r.tag[1], 0.3), c: WARN } : null
    return {
      id, y: yOf(id), o: rowO(r) * (id === 'cat7' ? ins7 : 1), dx: id === 'cat7' ? 120 * (1 - ins7) : 0,
      c: r.secondary ? 'var(--text-secondary)' : undefined, hi: id === 'cat6a' ? hi6a : 0,
      cells, sub: subT ? { t: subT, c: r.subTone === 'warn' ? WARN : undefined } : null, tag,
    }
  })
  const colO = A.p('trick', 0.5) * (1 - A.p('habit', 0.4))
  const headers = [
    { text: v.headers[0], x: 80, tag: { text: v.catTag, o: A.p('cat', 0.4) * (1 - A.p('ladder', 0.4)), p: tp(A, 'cat', v.catTag), x: 80, dy: 28, anchor: 'start' } },
    { text: v.headers[1], x: 270, glow: bump(A.since('tested'), 1.6), dim: A.p('megahertz', 0.5) },
    { text: v.headers[2], x: 450, outline: A.p('watch', 0.4) * (1 - A.p('mix', 0.5)) },
    { text: v.headers[3], x: 690, outline: Math.max(A.p('watch', 0.4) * (1 - A.p('mix', 0.5)), colO) },
  ].map(h => ({ ...h, o: 0.35 + 0.65 * A.p('categories', 0.4) }))
  const lastY = yOf('cat8') + 34
  const outlines = []
  // ---- b5–b6: the link path
  const lpO = A.p('habit', 0.6, 0.3)
  const room = A.p('room4', 0.8, 0, easeInOut)
  const lpParts = ['sw', 'c1', 'panel', 'wall', 'jack', 'c2', 'pc']
  const lpo = Object.fromEntries(lpParts.map((k, i) => [k, A.p('habit', 0.35, 0.3 + i * 0.12)]))
  const lbl = { wall: A.p('wall', 0.3), panel: A.p('panel', 0.3), jack: A.p('jack', 0.3), c1: A.p('cords', 0.3), c2: A.p('cords', 0.3, 0.3), sw: A.p('everything', 0.3), pc: A.p('everything', 0.3) }
  const weak = A.on('weakest') && !A.on('everything', 0.3)
  const lpGlow = bump(A.since('everything'), 1.4)
  const LP = P ? { px: mix(150, 90, room), py: mix(110, 120, room), scale: mix(1, 0.8, room) } : { y: 340 }
  const LG = linkPathGeo(P, { y: 340, px: LP.px, py: LP.py, scale: LP.scale })
  // ---- b6: the payoff
  const pay = v.payoff
  const fixed = A.on('fixed')
  const dockK = A.p('room4', 0.9, 0, easeInOut)
  const card0 = (v.board.cards || [])[0]
  const recab = A.on('recables')
  const wallTag = recab ? pay.wallTagNew : pay.wallTag
  const swSpeed = fixed ? pay.speedFixed : pay.speed
  const blink = A.on('comes') && !A.reduced ? (Math.floor(fin(A.since('comes'), A.t) * 4) % 2 === 0 ? 1 : 0.25) : A.on('comes') ? 1 : 0
  const ceX = P ? 330 : 780, ceY = P ? 430 : 150
    const testerO = A.p('designed', 0.4)
  const testLine = A.p('tests', 0.5)
  const brokenO = A.p('broken', 0.4)
  const pairPos = i => { const a = ([45, 135, 225, 315][i] * Math.PI) / 180; return [ceX + 18 * Math.cos(a), ceY + 18 * Math.sin(a)] }
  const fellK = bump(A.since('fellback'), 1.4)
  const jackC = P ? [LP.px, LG.segs.jack.mid] : [(LG.segs.jack.a + LG.segs.jack.b) / 2, 340]
  // ---- phone rows
  const phoneRow = id => {
    const r = R[id]
    const y = yOf(id)
    const o = rowO(r) * (id === 'cat7' ? ins7 : 1)
    if (o <= 0.001) return null
    const rc = r.secondary ? 'var(--text-secondary)' : 'var(--text-primary)'
    const star = r.star && A.on(r.star[1])
    const catT = typ(r.cat, tp(A, r.cue, r.cat)) + (star ? (id === 'cat5e' ? ' ★' : ' ☆') : '')
    const sp = cellOn(A, r.speed)
    const ds = r.ghost && sixAGhost ? { t: r.ghost[0], o: A.p(r.ghost[1], 0.3), ghost: 1 } : cellOn(A, r.dist)
    const mh = cellOn(A, r.mhz)
    const subT = subText(A, id === 'cat5e' ? r.subs.slice(0, 1) : r.subs)
    const apT = r.ap && A.on(r.ap[1]) ? ' · AP 85 m' : ''
    const line2a = mh.o > 0.001 ? typ(mh.t, mh.p) : ''
    const line2b = subT + (id === 'cat6a' ? apT : '')
    const sep = line2a && line2b ? ' · ' : ''
    const dW = tw(ds.t, 21)
    return (
      <g key={id} opacity={o} transform={id === 'cat7' ? `translate(${120 * (1 - ins7)} 0)` : undefined}>
        {id === 'cat6a' && hi6a > 0.001 && <rect x={18} y={y - 26} width={504} height={60} rx="10" fill={WARN} opacity={0.25 * hi6a} />}
        <Txt x={32} y={y} s={22} w={800} anchor="start" fill={rc}>{catT}</Txt>
        {sp.o > 0.001 && <Txt x={300} y={y} s={21} w={700} anchor="start" fill={rc} o={sp.o}>{typ(sp.t, sp.p)}</Txt>}
        {ds.o > 0.001 && (
          <g opacity={ds.o}>
            {ds.ghost && <rect x={506 - dW - 8} y={y - 22} width={dW + 16} height={32} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="5 4" />}
            {id !== 'cat7' && id !== 'cat8' && distGlow > 0.001 && !ds.ghost && <rect x={506 - dW - 6} y={y - 20} width={dW + 12} height={28} rx="6" fill={WARN} opacity={0.35 * distGlow} />}
            {id === 'cat8' && A.p('t30', 0.4) > 0.001 && <rect x={506 - dW - 8} y={y - 22} width={dW + 16} height={32} rx="8" fill="none" stroke="var(--text-primary)" strokeWidth="2.4" opacity={A.p('t30', 0.4)} />}
            <Txt x={506} y={y} s={21} w={700} anchor="end" fill={ds.ghost ? 'var(--text-secondary)' : rc}>{typ(ds.t, ds.p ?? 1)}</Txt>
          </g>
        )}
        {(line2a || line2b) && (
          <text x={32} y={y + 26} fontSize={19} fontWeight={600} fill="var(--text-secondary)" textAnchor="start">
            {line2a}{sep}<tspan fill={r.subTone === 'warn' ? WARN : 'var(--text-secondary)'}>{line2b}</tspan>
          </text>
        )}
        {id === 'cat6' && A.p('fiftyfive', 0.4) > 0.001 && <line x1={32 + tw('250 MHz · 10 Gbps ', 19, 0.52)} y1={y + 33} x2={32 + tw('250 MHz · 10 Gbps ', 19, 0.52) + (tw('only to 55 m', 19, 0.52) + 6) * A.p('fiftyfive', 0.5, 0, lin)} y2={y + 33} stroke={WARN} strokeWidth="3" strokeLinecap="round" />}
        {id === 'cat6' && A.on('mix') && <Txt x={506} y={y + 26} s={19} w={800} anchor="end" fill={WARN} o={A.p('mix', 0.4) * (1 - A.p('trick', 0.4))}>{typ(r.tag[0], tp(A, 'mix', r.tag[0]))}</Txt>}
        {id === 'cat5e' && A.on(v.phoneStricter[1]) && <Txt x={32} y={y + 50} s={19} w={700} anchor="start" o={A.p(v.phoneStricter[1], 0.4) * (1 - A.p('r6', 0.3))}>{typ(v.phoneStricter[0], tp(A, v.phoneStricter[1], v.phoneStricter[0]))}</Txt>}
        {(id === 'cat5e' || id === 'cat6a') && lettersGlow > 0.001 && <rect x={32 + tw(line2a + sep, 19) - 4} y={y + 9} width={tw(id === 'cat5e' ? 'e = enhanced' : 'a = augmented', 19) + 8} height={24} rx="6" fill={WARN} opacity={0.35 * lettersGlow} />}
        {id === 'cat6a' && apT && <g transform={`translate(490 ${y + 18}) scale(0.6)`} opacity={A.p(r.ap[1], 0.4)}><Glyph kind="wifi" c="var(--text-primary)" /></g>}
      </g>
    )
  }
  // phone note lane (y 600): the latest note
  // phone footer under the table: one legend line per mark (★, then ☆), each typed on its word
  // desktop sub glows (letters) and the 55 m ring
  const subGlow = id => {
    const r = R[id]
    const y = yOf(id) + 24
    const w = tw(r.subs[0][0], 19)
    return <rect key={`sg${id}`} x={74} y={y - 18} width={w + 12} height={24} rx="6" fill={WARN} opacity={0.35 * lettersGlow} />
  }
  return (
    <g>
      {/* the ladder */}
      {tableO > 0.001 && (
        <g opacity={tableO}>
          <SineSample P={P} A={A} t={t} />
          {A.on('hertz') && <Txt x={P ? 270 : 580} y={P ? 310 : 340} s={20} w={700} o={A.p('hertz', 0.4) * (1 - A.p('ladder', 0.4))}>{typ(v.wave.tags[0][0], tp(A, 'hertz', v.wave.tags[0][0]))}</Txt>}
          {A.on('million') && <Txt x={P ? 270 : 580} y={P ? 340 : 372} s={20} w={700} o={A.p('million', 0.4) * (1 - A.p('ladder', 0.4))}>{typ(v.wave.tags[1][0], tp(A, 'million', v.wave.tags[1][0]))}</Txt>}
          {P
            ? <g>
              {(() => {
                const ho = 0.35 + 0.65 * A.p('categories', 0.4)
                if (ho <= 0.001) return null
                const hx = k => 32 + tw(v.headerPhone.slice(0, k), 19, 0.49)
                const seg = (a, b) => [hx(a), hx(b) - hx(a)]
                const mhz = seg(6, 9), spd = seg(12, 17), rch = seg(20, 25)
                const g1 = bump(A.since('tested'), 1.6), ol = A.p('watch', 0.4) * (1 - A.p('mix', 0.5))
                return (
                  <g opacity={ho}>
                    {g1 > 0.001 && <rect x={mhz[0] - 5} y={84} width={mhz[1] + 10} height={28} rx="6" fill={WARN} opacity={0.35 * g1} />}
                    {ol > 0.001 && [spd, rch].map((q, i) => <rect key={i} x={q[0] - 6} y={82} width={q[1] + 12} height={32} rx="7" fill="none" stroke="var(--text-primary)" strokeWidth="2" opacity={ol} />)}
                    <Txt x={32} y={104} s={19} w={800} anchor="start" fill="var(--text-secondary)">{v.headerPhone}</Txt>
                    {A.on('cat') && <Txt x={32} y={134} s={19} w={700} anchor="start" o={A.p('cat', 0.4) * (1 - A.p('ladder', 0.4))}>{typ(v.catTag, tp(A, 'cat', v.catTag))}</Txt>}
                    {A.p('trick', 0.5) > 0.001 && <rect x={444} y={80} width={72} height={lastY - 50 + 30} rx="10" fill={WARN} opacity={0.12 * A.p('trick', 0.5) * (1 - A.p('habit', 0.4))} />}
                    {A.p('trick', 0.5) > 0.001 && <rect x={rch[0] - 6} y={82} width={rch[1] + 12} height={32} rx="7" fill="none" stroke="var(--text-primary)" strokeWidth="2" opacity={A.p('trick', 0.5)} />}
                  </g>
                )
              })()}
              {order.filter(id => id !== 'cat7').map(id => {
                const so = 0.55 * (1 - rowO(R[id])) * (1 - A.p('freq', 0.4) * (1 - A.p('ladder', 0.4))) * (id === 'cat5' ? 1 - A.p('cat', 0.3) * (1 - A.p('ladder', 0.4)) : 1) * (id === 'cat6' ? 1 - A.p(v.phoneStricter[1], 0.3) : 1)
                return so > 0.001 && <rect key={`slot${id}`} x={24} y={yOf(id) - 26} width={492} height={52} rx="10" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" strokeDasharray="6 5" opacity={so} />
              })}
              {order.map(phoneRow)}
              {v.phoneNotes.map(([text, key], i) => A.on(key) && <Txt key={key} x={32} y={586 + 30 * i} s={19} w={700} anchor="start" o={A.p(key, 0.35)}>{typ(text, tp(A, key, text))}</Txt>)}
            </g>
            : <g>
              {order.filter(id => id !== 'cat7').map(id => {
                const so = 0.55 * (1 - rowO(R[id])) * (1 - A.p('freq', 0.4) * (1 - A.p('ladder', 0.4))) * (id === 'cat5' ? 1 - A.p('cat', 0.3) * (1 - A.p('ladder', 0.4)) : 1)
                return so > 0.001 && <rect key={`slot${id}`} x={60} y={yOf(id) - 30} width={840} height={48} rx="10" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" strokeDasharray="6 5" opacity={so} />
              })}
              {colO > 0.001 && <rect x={672} y={104} width={124} height={lastY - 104} rx="10" fill={WARN} opacity={0.12 * colO} />}
              <RowTable P={false} x0={60} x1={900} headerY={92} headers={headers} cols={[{ x: 80, s: 24, w: 800 }, { x: 270 }, { x: 450 }, { x: 690 }]} rows={rows} subX={80} outlines={outlines} />
              {lettersGlow > 0.001 && ['cat5e', 'cat6a'].map(subGlow)}
              {A.p('fiftyfive', 0.4) > 0.001 && <line x1={80 + tw('10 Gbps ', 19, 0.52)} y1={yOf('cat6') + 31} x2={80 + tw('10 Gbps ', 19, 0.52) + (tw('only to 55 m', 19, 0.52) + 6) * A.p('fiftyfive', 0.5, 0, lin)} y2={yOf('cat6') + 31} stroke={WARN} strokeWidth="3" strokeLinecap="round" />}
              {A.on('eightyfive') && (
                <g opacity={A.p('eightyfive', 0.4) * (1 - A.p('star6a', 0.3))}>
                  <g transform={`translate(${250} ${yOf('cat6a') + 18}) scale(0.6)`}><Glyph kind="wifi" c="var(--text-primary)" /></g>
                  <Txt x={272} y={yOf('cat6a') + 24} s={19} w={700} anchor="start">{typ(R.cat6a.ap[0], tp(A, 'eightyfive', R.cat6a.ap[0]))}</Txt>
                </g>
              )}
            </g>}
        </g>
      )}
      {/* the link path */}
      {lpO > 0.001 && (
        <LinkPath P={P} y={340} px={LP.px} py={LP.py} scale={LP.scale} oAll={lpO} o={lpo} lbl={lbl} lblAll={P ? 1 - room : 1}
          labels={{ pc: A.on('room4') && !P ? pay.pc : 'PC', sw: A.on('room4') && !P ? null : 'switch' }} state={weak ? { c2: 'weak' } : {}} glow={lpGlow} closet={A.p('cl4', 0.5)} />
      )}
      {/* b6 */}
      {A.b >= 6 && (
        <g>
          <Whiteboard P={P} frameO={0} cards={[{ ...card0, o: A.p('room4', 0.3) }, { o: 0 }, { o: 0 }, { o: 0 }]}
            dock={{ card: 0, k: dockK, text: fixed ? card0.dockDone : card0.dock, red: fixed ? null : card0.dockFault, mark: fixed ? 'done' : 'fault', hi: bump(A.since('fixed'), 0.9) }} />
          {fixed && (() => { const bx = dockChipBox(P, card0.dockDone); return <Burst x={bx.x0 + bx.W - 18} y={30 + bx.H / 2} s={fin(A.since('fixed'), 9)} r={13} up reduced={A.reduced} /> })()}
          {/* the switch end's speed and (phone) the PC's name */}
          {(() => {
            const o = A.p('room4', 0.4)
            const c = fixed ? 'var(--text-primary)' : FAULT_TEXT
            if (P) return (
              <g opacity={o}>
                {fellK > 0.001 && <rect x={LG.lab.sw[0] - 6} y={LG.lab.sw[1] - 20} width={tw(swSpeed, 19) + 12} height={28} rx="8" fill={FAULT} opacity={0.25 * fellK} />}
                <Txt x={LG.lab.sw[0]} y={LG.lab.sw[1]} s={19} w={800} anchor="start" fill={c}>{swSpeed}</Txt>
                <Txt x={LG.lab.pc[0]} y={LG.lab.pc[1]} s={19} w={700} anchor="start">{pay.pc}</Txt>
              </g>
            )
            return (
              <g opacity={o}>
                {fellK > 0.001 && <rect x={LG.segs.sw.a - 6} y={284} width={LG.segs.sw.b - LG.segs.sw.a + 12} height={30} rx="8" fill={FAULT} opacity={0.25 * fellK} />}
                <Txt x={(LG.segs.sw.a + LG.segs.sw.b) / 2} y={306} s={20} w={800} fill={c}>{swSpeed}</Txt>
              </g>
            )
          })()}
          {/* link light */}
          {blink > 0.001 && (P
            ? <circle cx={LP.px - 22 * LP.scale} cy={LG.segs.sw.mid - 6} r="5" fill="var(--success)" opacity={blink} />
            : <g opacity={blink}><circle cx={LG.segs.sw.a + 14} cy={330} r="5" fill="var(--success)" /><circle cx={LG.segs.sw.a + 14} cy={330} r="10" fill="none" stroke="var(--success)" strokeWidth="2" /></g>)}
          {/* the wall tag */}
          {A.on('label') && (() => {
            const o = A.p('label', 0.4)
            const tg = bump(A.since('recables'), 1.4)
            const [x, y, an] = P ? [127, 286, 'start'] : [451, 384, 'middle']
            const w = tw(wallTag, 20) + 20
            const bx = an === 'start' ? x - 8 : x - w / 2
            return (
              <g opacity={o}>
                {!P && <line x1={x + w / 2 + 4} y1={y - 8} x2={jackC[0] - 6} y2={362} stroke="var(--text-secondary)" strokeWidth="2" />}
                {P && <line x1={x - 10} y1={y - 6} x2={LP.px + 14} y2={jackC[1]} stroke="var(--text-secondary)" strokeWidth="2" opacity="0" />}
                <rect x={bx} y={y - 22} width={w} height={30} rx="6" fill={tg > 0.001 ? tint('var(--warning)', 30 * tg) : 'var(--surface)'} stroke={recab ? WARN : 'var(--text-secondary)'} strokeWidth="2" />
                <Txt x={an === 'start' ? x + 2 : x} y={y} s={20} w={800} anchor={an === 'start' ? 'start' : 'middle'}>{wallTag}</Txt>
                {A.on('twenty') && <Txt x={an === 'start' ? x - 8 : x} y={P ? y + 26 : y + 28} s={19} w={600} anchor={an === 'start' ? 'start' : 'middle'} fill="var(--text-secondary)" o={A.p('twenty', 0.4) * (1 - A.p('recables', 0.5))}>{typ(pay.age, tp(A, 'twenty', pay.age))}</Txt>}
              </g>
            )
          })()}
          {/* Dana's second question, the exam rule, then the field */}
          <FiveQs P={P} chip={1} chipO={A.p('howfast', 0.4)} />
          {A.on('examrule') && <Pill x={P ? 160 : 60} y={P ? 190 : 110} anchor="start" s={P ? 19 : 20} c="var(--text-primary)" text={typ(pay.exam, tp(A, 'examrule', pay.exam))} o={A.p('examrule', 0.3)} />}
          {A.on('real') && <Txt x={ceX} y={P ? 376 : 92} s={20} w={800} o={A.p('real', 0.4)}>{typ(pay.fieldTag, tp(A, 'real', pay.fieldTag))}</Txt>}
          {/* the cable tester at the jack */}
          {testerO > 0.001 && <g opacity={1 - 0.65 * A.p('recables', 0.5)}>{(() => {
            const [tx0, ty0] = P ? [196, 356] : [620, 400]
            const from = P ? [tx0, ty0 + 18] : [tx0 + 34, ty0]
            const to = P ? [LP.px + 14, jackC[1]] : [jackC[0], 362]
            return (
              <g opacity={testerO} data-obj="cable tester">
                <line x1={from[0]} y1={from[1]} x2={mix(from[0], to[0], testLine)} y2={mix(from[1], to[1], testLine)} stroke="var(--text-primary)" strokeWidth="2.5" />
                <rect x={tx0} y={ty0} width="68" height="40" rx="7" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
                <rect x={tx0 + 8} y={ty0 + 8} width="34" height="16" rx="2" fill={tint('var(--text-secondary)', 25)} />
                <circle cx={tx0 + 54} cy={ty0 + 16} r="4" fill={brokenO > 0.5 && !A.on('comes') ? FAULT : 'var(--text-secondary)'} />
              </g>
            )
          })()}</g>}
          {brokenO > 0.001 && (
            <g opacity={brokenO * (1 - 0.65 * A.p('recables', 0.5))}>
              <CableEnd P={P} x={ceX} y={ceY} r={40} kind="utp" labelSide="none" />
              {[0, 1, 2].map(i => {
                const ok = i < 2 ? A.p('two', 0.4) : A.p('all', 0.4)
                const [px, py] = pairPos(i)
                return ok > 0.001 && <circle key={i} cx={px} cy={py} r="11" fill="none" stroke="var(--text-primary)" strokeWidth="2.4" opacity={ok} />
              })}
              <circle cx={pairPos(3)[0]} cy={pairPos(3)[1]} r="11" fill="none" stroke={FAULT} strokeWidth="2.6" />
              <XBadge x={ceX + 40} y={ceY - 38} s={0.6} />
              <Txt x={P ? ceX : 728} y={P ? 496 : 157} s={19} w={800} anchor={P ? 'middle' : 'end'} fill={FAULT_TEXT}>{typ(pay.tester.pair, tp(A, 'broken', pay.tester.pair))}</Txt>
              {pay.tester.lines.map(([text, key], i) => A.on(key) && <Txt key={i} x={ceX} y={P ? 520 + 28 * i : 214 + 24 * i} s={19} w={700} o={A.p(key, 0.3)}>{typ(text, tp(A, key, text))}</Txt>)}
            </g>
          )}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// rj-plugs (scene plugs)
// ====================================================================================================================
function RjPlugs({ A, P, scene }) {
  const v = scene.visual
  const L = P ? { a: [140, 330], b: [396, 330], s: 3.6, lab: 454, pitch: 32 } : { a: [300, 252], b: [660, 252], s: 4.4, lab: 376, pitch: 32 }
  const bright = mix(0.45, 1, A.p('plugs', 0.5))
  const slideK = A.p('fits', 2.2, 0, easeInOut)
  const bx = mix(L.b[0], L.a[0], slideK)
  const jackK = A.p('jack', 0.6)
  const rLabO = 1 - A.p('fits', 0.4)
  const brO = A.p('narrower', 0.5) * (1 - A.p('helpdesk', 0.4))
  const tk = P ? { x: 24, y: 36, w: 492 } : { x: 40, y: 36, w: 380 }
  const ansP = A.p('culprit', 0.5, 0, lin)
  const xO = A.p('nothing', 0.3) * (1 - A.p('culprit', 0.3))
  const okO = A.p('culprit', 0.4)
  const magK = A.p('culprit', 0.7, 0, backOut)
  const ok11 = P ? [bx, L.b[1]] : [bx, L.b[1]]
  const w45 = 48 * L.s, w11 = 34 * L.s
  const js = L.s * 0.8
  const tagX = L.a[0] + 30 * js + 16
  return (
    <g>
      {/* RJ45, which becomes the wall jack */}
      <Plug kind="rj45" x={L.a[0]} y={L.a[1]} s={L.s} o={bright * (1 - jackK)} silhouette={1 - A.p('rj45', 0.5)} slots={A.p('positions', 0.4)} contacts={A.p('contacts', 0.3)} lit={8 * A.p('contacts', 1.6, 0, lin)} />
      <Plug jack x={L.a[0]} y={L.a[1]} s={js} o={jackK} touch={A.on('middle') ? [2, 3, 4, 5] : []} tilt={A.p('bend', 0.6)} />
      {/* RJ11, which slides into the jack */}
      <Plug kind="rj11" x={bx} y={L.b[1]} s={mix(L.s, js, slideK)} o={bright * (1 - 0.35 * A.p('click', 0.4))} silhouette={1 - A.p('rj11', 0.5)} slots={A.p('six', 0.4)} contactsN={A.on('four') ? 4 : 2} contacts={A.p('two', 0.3)} lit={A.on('four') ? 2 + 2 * A.p('four', 0.5, 0, lin) : 2 * A.p('two', 0.5, 0, lin)} flash={A.on('click') && !A.on('click', 0.5) ? A.p('click', 0.5, 0, lin) : 0} />
      {/* the middle pins touched (drawn over the plug, which is see-through once in) */}
      {A.on('middle') && (
        <g transform={`translate(${L.a[0]} ${L.a[1]}) scale(${js})`} opacity={A.p('middle', 0.4)}>
          {[2, 3, 4, 5].map(i => <rect key={i} x={-18.5 + i * 5 + 1 - 2.2} y="-19" width="4.4" height="14" rx="1.4" fill={WARN} opacity="0.55" />)}
        </g>
      )}
      {/* labels */}
      {A.on('rj45') && <Txt x={L.a[0]} y={L.lab} s={P ? 20 : 22} w={800} o={A.p('rj45', 0.4)}>{typ(v.rj45.label, tp(A, 'rj45', v.rj45.label))}</Txt>}
      {A.on('p') && <Txt x={L.a[0]} y={L.lab + L.pitch} s={20} w={800} mono o={A.p('p', 0.4)}>{v.rj45.tag}</Txt>}
      {rLabO > 0.001 && (
        <g opacity={rLabO}>
          {A.on('rj11') && <Txt x={L.b[0]} y={L.lab} s={P ? 20 : 22} w={800} o={A.p('rj11', 0.4)}>{v.rj11.label}</Txt>}
          {A.on('phone') && <g opacity={A.p('phone', 0.4)} transform={`translate(${L.b[0] + (P ? 50 : 56)} ${L.lab - 8}) scale(0.75)`}><Glyph kind="deskphone" c="var(--text-primary)" /></g>}
          {A.on('dsl') && <Txt x={L.b[0]} y={L.lab + L.pitch} s={19} w={700} o={A.p('dsl', 0.4)}>{typ(v.rj11.dsl, tp(A, 'dsl', v.rj11.dsl))}</Txt>}
          {A.on('two') && <Txt x={L.b[0]} y={L.lab + 2 * L.pitch} s={20} w={800} mono o={A.p('two', 0.4)}>{A.on('four') ? typ(v.rj11.tag, 0.5 + 0.5 * A.p('four', 0.4, 0, lin)) : v.rj11.tag.split(' / ')[0]}</Txt>}
        </g>
      )}
      {/* width brackets */}
      {brO > 0.001 && (
        <g opacity={brO} stroke="var(--text-secondary)" strokeWidth="2.5" fill="none">
          {[[L.a[0], w45, v.widths[0]], [L.b[0], w11, v.widths[1]]].map(([cx, w, label], i) => {
            const y = L.a[1] - 18 * L.s - 16
            return (
              <g key={i}>
                <path d={`M ${cx - w / 2} ${y + 8} L ${cx - w / 2} ${y} L ${cx + w / 2} ${y} L ${cx + w / 2} ${y + 8}`} />
                <Txt x={cx} y={y - 10} s={19} w={800}>{label}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {/* the help-desk ticket */}
      {A.on('helpdesk') && (
        <g opacity={A.p('helpdesk', 0.4)}>
          <TicketCard x={tk.x} y={tk.y} w={tk.w} h={84} title={v.ticket.title} lines={[typ(v.ticket.answer, ansP)]} />
          <XBadge x={tk.x + tk.w - 28} y={tk.y + 26} s={0.8} o={xO} />
          <Check x={tk.x + tk.w - 28} y={tk.y + 26} s={0.9} o={okO} />
        </g>
      )}
      {/* the phone cord tag and the magnifier */}
      {A.on('cord') && (
        <g opacity={A.p('cord', 0.4)}>
          <line x1={tagX - 12} y1={L.a[1] + 2} x2={L.a[0] + 17 * js} y2={L.a[1] + 2} stroke="var(--text-secondary)" strokeWidth="2" />
          <Txt x={tagX} y={L.a[1] + 9} s={20} w={800} anchor="start">{typ(v.cordTag, tp(A, 'cord', v.cordTag))}</Txt>
        </g>
      )}
      <Magnifier x={mix(ok11[0] + 90, ok11[0] + 6, magK)} y={mix(ok11[1] - 90, ok11[1] - 4, magK)} r={P ? 40 : 54} o={A.p('culprit', 0.4)} />
    </g>
  )
}

// ====================================================================================================================
// name-decode (scene names)
// ====================================================================================================================
const MONO = 0.6
function NameDecode({ A, P, scene }) {
  const v = scene.visual
  const fs = P ? 44 : 56
  const cw = fs * MONO
  const plate = P ? [40, 130, 460, 70] : [180, 120, 600, 80]
  const pcx = plate[0] + plate[2] / 2, pcy = plate[1] + plate[3] / 2
  const base = pcy + fs * 0.36
  const together = A.p('together', 0.6, 0, easeInOut)
  const back = P ? A.p('t', 0.6, 0, easeInOut) : 0 // phone: the stacked blocks go back into the plate on b2
  const apart = A.p('apart', 0.7, 0, easeInOut)
  const lanesK = A.p('lanes', 0.4)
  const texts = ['10G', 'BASE', A.on('lanes') ? '-SR4' : '-SR']
  const full = '10GBASE-SR'
  // block centres: inside the whole name → split (desktop row; phone stack) → (phone) back into the plate
  const inName = [0, 3, 7].map((st, i) => [pcx - (full.length * cw) / 2 + (st + texts[i].replace('4', '').length / 2) * cw, pcy])
  const split = P ? [[130, 240], [130, 330], [130, 420]] : [[290, pcy], [480, pcy], [670, pcy]]
  const plateRow = P ? [[90, pcy], [225, pcy], [370, pcy]] : split
  const ctr = i => {
    const a = inName[i], b = split[i], c = plateRow[i]
    const k1 = [mix(a[0], b[0], apart), mix(a[1], b[1], apart)]
    return [mix(k1[0], c[0], back), mix(k1[1], c[1], back)]
  }
  const blockW = i => texts[i].length * cw + (P ? 24 : 40)
  const blockH = P ? 60 : 70
  const nameO = 1 - together
  // b0 (panel round 2): no empty placeholder. The plate's space holds a large "802.3" (35% from frame 1, full on
  // «802.3»), then "IEEE = the engineering group behind Ethernet and Wi-Fi" on «IEEE», then the amendment names on
  // «letters», struck through and slid off the frame on «nobody», then "What you need to read:" on «read»; the plate and
  // "10GBASE-SR" draw in one move on «name» (the "short name")
  const solidK = A.p('name', 0.5)
  const plateO = solidK * (1 - apart) * nameO
  const numO = (0.35 + 0.65 * A.p('8023', 0.4)) * (1 - A.p('ieee', 0.4))
  const ieeeO = A.p('ieee', 0.4) * (1 - A.p('letters', 0.4))
  const hintO = A.p('what', 0.4, 0.3) * (1 - A.p('name', 0.4))
  const titleO = (0.35 + 0.65 * A.p('8023', 0.4)) * (1 - together)
  const amds = v.amendments.split(' · ')
  const amdPos = P ? [[150, 154], [390, 154], [150, 200], [390, 200]] : [[330, 152], [630, 152], [330, 204], [630, 204]]
  const amdStrike = A.p('nobody', 0.5, 0, lin)
  const amdSlide = A.p('nobody', 1.7, 0.3, lin)
  const blkPulse = bump(A.since('details'), 0.9)
  const labels = v.blocks.map(b => b.label)
  const labelP = P ? ['speed', 'baseband', 'medium'] : labels.map(l => l[0])
  // lane pictures (b1)
  const lanesO = 1 - A.p('t', 0.4)
  const one = A.p('capacity', 0.5) * lanesO, many = A.p('channels', 0.5) * lanesO
  const LN = P ? { a: [40, 480, 200, 60], b: [300, 480, 200, 60], ty: 570 } : { a: [400, 270, 160, 44], b: [600, 270, 140, 44], ty: 342 }
  // ruler
  const rulerUp = together
  const RY = P ? mix(470, 110, rulerUp) : mix(420, 130, rulerUp)
  const RX = P ? [40, 500] : [120, 860]
  const ticks = P ? [210, 385, 454] : [394, 675, 786]
  const rulerO = A.p('reach', 0.4)
  const rulerP = A.p('reach', 0.8, 0, lin)
  const mk = v.markers
  const sxGlow = bump(A.since('sxlx'), 1.4) + 0.4 * A.p('sxlx', 0.3)
  const markerGlow = k => (k === 'L' ? bump(A.since('10gbaselr'), 1.4) + 0.4 * A.p('10gbaselr', 0.3) * (1 - A.p('10gbaseer', 0.3)) + sxGlow : k === 'E' ? bump(A.since('10gbaseer'), 1.4) + 0.4 * A.p('10gbaseer', 0.3) * (1 - A.p('sxlx', 0.3)) : k === 'S' ? sxGlow : 0)
  const rowsO = 1 - together
  // C row, T row
  const tRow = A.on('t') ? typ(v.tRow[0], tp(A, 't', v.tRow[0])) + (A.on('eg1') ? ' ' + typ(v.tRow[1], tp(A, 'eg1', v.tRow[1])) : '') : ''
  const cRow = A.on('c') ? typ(v.cRow[0], tp(A, 'c', v.cRow[0])) + (A.on('later') ? ' ' + typ(v.cRow[1], tp(A, 'later', v.cRow[1])) : '') : ''
  // lanes arrows (b3)
  const arrowsO = A.p('lanes', 0.4) * (1 - together)
  const AR = P ? { x0: 446, y0: 146, dy: 12, len: 24 } : { x0: 774, y0: 134, dy: 16, len: 46 }
  return (
    <g>
      {titleO > 0.001 && (
        <g opacity={titleO}>
          {(() => {
            const s = P ? 21 : 22
            const w = tw(v.title, s, 0.52)
            const g = A.p('ieee', 0.4) * (1 - A.p('letters', 0.4))
            return <>
              {g > 0.001 && <rect x={(P ? 270 : 480) - w / 2 - 5} y={(P ? 100 : 96) - s} width={tw('IEEE', s, 0.62) + 10} height={s + 8} rx="6" fill={WARN} opacity={0.4 * g} />}
              <Txt x={P ? 270 : 480} y={P ? 100 : 96} s={s} w={800}>{v.title}</Txt>
            </>
          })()}
        </g>
      )}
      {numO > 0.001 && <Txt x={pcx} y={base} s={fs} w={800} mono o={numO}>802.3</Txt>}
      {ieeeO > 0.001 && (
        <g opacity={ieeeO}>
          <Txt x={pcx} y={P ? 158 : 152} s={P ? 24 : 30} w={800}>{typ(v.ieeeBig[0], tp(A, 'ieee', v.ieeeBig[0]))}</Txt>
          <Txt x={pcx} y={P ? 190 : 192} s={P ? 24 : 30} w={800}>{typ(v.ieeeBig[1], tp(A, 'ieee', v.ieeeBig[1], 0.9))}</Txt>
        </g>
      )}
      {A.on('letters') && amdSlide < 0.999 && amds.map((am, i) => {
        const o = A.p('letters', 0.35, 0.45 * i)
        if (o <= 0.001) return null
        const [x, y] = amdPos[i]
        const sz = P ? 28 : 34
        const w = am.length * sz * MONO
        const dx = -280 * amdSlide
        return (
          <g key={i} opacity={o * (1 - amdSlide * amdSlide) * clamp((x + dx - w / 2 - 24) / 40)} transform={`translate(${dx} 0)`}>
            <Txt x={x} y={y} s={sz} w={800} mono>{typ(am, A.p('letters', 0.35, 0.45 * i, lin))}</Txt>
            {amdStrike > 0.001 && <line x1={x - w / 2 - 4} y1={y - sz * 0.32} x2={x - w / 2 - 4 + (w + 8) * amdStrike} y2={y - sz * 0.32} stroke="var(--text-secondary)" strokeWidth="3" strokeLinecap="round" />}
          </g>
        )
      })}
      {hintO > 0.001 && <Txt x={pcx} y={pcy + 9} s={P ? 22 : 26} w={700} fill="var(--text-secondary)" o={hintO}>{typ(v.readHint, tp(A, 'what', v.readHint, 0.3))}</Txt>}
      {/* the plate */}
      {plateO > 0.001 && (
        <g opacity={plateO} data-obj="name plate">
          <rect x={plate[0]} y={plate[1]} width={plate[2]} height={plate[3]} rx="18" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
          {A.on('name') && apart < 0.001 && <Txt x={pcx} y={base} s={fs} w={800} mono>{full}</Txt>}
        </g>
      )}
      {/* the three blocks */}
      {apart > 0.001 && nameO > 0.001 && texts.map((tx, i) => {
        const [cx, cy] = ctr(i)
        const w = blockW(i)
        const glow = (i === 2 ? A.p('dash', 0.4) * (1 - A.p('t', 0.4)) * 0.6 + bump(A.since('dash'), 1) * 0.4 : 0) + blkPulse
        return (
          <g key={i} opacity={nameO}>
            {glow > 0.001 && <rect x={cx - w / 2 - 6} y={cy - blockH / 2 - 6} width={w + 12} height={blockH + 12} rx="18" fill={WARN} opacity={0.3 * Math.min(1, glow)} />}
            <rect x={cx - w / 2} y={cy - blockH / 2} width={w} height={blockH} rx="14" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" opacity={apart} />
            <Txt x={cx} y={cy + fs * 0.36} s={fs} w={800} mono>{tx}</Txt>
          </g>
        )
      })}
      {/* block labels */}
      {apart > 0.001 && nameO > 0.001 && v.blocks.map((b, i) => {
        const key = b.label[1]
        if (!A.on(key)) return null
        const [cx, cy] = ctr(i)
        const stacked = P && back < 0.5
        const txt = P ? (stacked ? labels[i][0] : labelP[i]) : labels[i][0]
        const o = A.p(key, 0.4) * nameO * (P ? (stacked ? 1 - clamp(back * 2) : clamp(back * 2 - 1)) : 1)
        return <Txt key={i} x={stacked ? 230 : cx} y={stacked ? cy + 7 : P ? 228 : 236} s={P ? 19 : 20} w={700} anchor={stacked ? 'start' : 'middle'} o={o}>{typ(txt, tp(A, key, txt))}</Txt>
      })}
      {/* baseband vs broadband lanes */}
      {one > 0.001 && (
        <g opacity={one}>
          <rect x={LN.a[0]} y={LN.a[1]} width={LN.a[2]} height={LN.a[3]} rx="8" fill={tint('var(--text-primary)', 35)} stroke="var(--text-primary)" strokeWidth="2" />
          <Txt x={LN.a[0] + LN.a[2] / 2} y={LN.ty} s={19} w={700}>{v.lanes.one}</Txt>
        </g>
      )}
      {many > 0.001 && (
        <g opacity={many}>
          {[0, 1, 2, 3, 4].map(k => <rect key={k} x={LN.b[0]} y={LN.b[1] + (k * LN.b[3]) / 5 + 1} width={LN.b[2]} height={LN.b[3] / 5 - 3} rx="2" fill={tint('var(--text-primary)', 35)} stroke="var(--text-primary)" strokeWidth="1.5" />)}
          {A.on('tv') && <Txt x={LN.b[0] + LN.b[2] / 2} y={LN.ty} s={19} w={700} o={A.p('tv', 0.4)}>{typ(v.lanes.many, tp(A, 'tv', v.lanes.many))}</Txt>}
        </g>
      )}
      {/* rows: T, on fiber, C */}
      {rowsO > 0.001 && (
        <g opacity={rowsO}>
          {tRow && <Txt x={P ? 40 : 120} y={P ? 268 : 300} s={20} w={800} anchor="start">{tRow}</Txt>}
          {A.on('fiber') && <Txt x={P ? 40 : 120} y={P ? 340 : 360} s={20} w={800} anchor="start" fill="var(--text-secondary)" o={A.p('fiber', 0.4)}>{typ(v.onFiber, tp(A, 'fiber', v.onFiber))}</Txt>}
          {cRow && <Txt x={P ? 40 : 520} y={P ? 300 : 300} s={20} w={800} anchor="start">{cRow}</Txt>}
        </g>
      )}
      {/* lanes arrows on -SR4 */}
      {arrowsO > 0.001 && (
        <g opacity={arrowsO}>
          {[0, 1, 2, 3].map(k => {
            const y = AR.y0 + k * AR.dy
            const litR = A.p('four', 0.25, k * 0.3), litL = A.p('four', 0.25, k * 0.3 + 0.15)
            const c = o => (o > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)')
            return (
              <g key={k} strokeWidth="2.4" strokeLinecap="round" fill="none">
                <path d={`M ${AR.x0} ${y} L ${AR.x0 + AR.len} ${y} M ${AR.x0 + AR.len - 6} ${y - 4} L ${AR.x0 + AR.len} ${y} L ${AR.x0 + AR.len - 6} ${y + 4}`} stroke={c(litR)} opacity={0.5 + 0.5 * litR} />
                <path d={`M ${AR.x0 + AR.len + 10} ${y} L ${AR.x0 + 2 * AR.len + 10} ${y} M ${AR.x0 + AR.len + 16} ${y - 4} L ${AR.x0 + AR.len + 10} ${y} L ${AR.x0 + AR.len + 16} ${y + 4}`} stroke={c(litL)} opacity={0.5 + 0.5 * litL} />
              </g>
            )
          })}
          <Txt x={AR.x0 + AR.len + 5} y={P ? 228 : 222} s={19} w={800}>{v.lanesTag}</Txt>
        </g>
      )}
      {/* the reach ruler */}
      {rulerO > 0.001 && (
        <g opacity={rulerO} data-obj="reach ruler">
          <line x1={RX[0]} y1={RY} x2={mix(RX[0], RX[1], rulerP)} y2={RY} stroke="var(--text-secondary)" strokeWidth="3" strokeLinecap="round" />
          {[0, 0.25, 0.5, 0.75, 1].map(f => f <= rulerP && <line key={f} x1={mix(RX[0], RX[1], f)} y1={RY - 6} x2={mix(RX[0], RX[1], f)} y2={RY + 6} stroke="var(--text-secondary)" strokeWidth="2" />)}
          {(!P || rulerUp < 0.5) && <Txt x={RX[0]} y={P ? RY - 30 : RY + 32} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={P ? 1 - clamp(rulerUp * 2) : 1}>{v.rulerTag}</Txt>}
          {mk.map((m, i) => {
            if (!A.on(m.cue)) return null
            const o = A.p(m.cue, 0.4)
            const x = ticks[i]
            const g = markerGlow(m.k)
            return (
              <g key={m.k} opacity={o}>
                {g > 0.001 && <circle cx={x} cy={RY} r="16" fill={WARN} opacity={0.4 * Math.min(1, g)} />}
                <circle cx={x} cy={RY} r="7" fill="var(--text-primary)" />
                {P
                  ? <>
                    <Txt x={x} y={RY - 18} s={22} w={800}>{m.k}</Txt>
                    <Txt x={x} y={RY + 30} s={19} w={700}>{m.short}</Txt>
                  </>
                  : <Txt x={i === 2 ? 900 : x - (i === 0 ? 8 : 0)} y={i === 1 ? RY + 32 : RY - 18} s={20} w={800} anchor={i === 0 ? 'start' : i === 2 ? 'end' : 'middle'}>{typ(m.text, tp(A, m.cue, m.text))}</Txt>}
              </g>
            )
          })}
          {P && mk.map((m, i) => A.on(m.cue) && <Txt key={`lg${i}`} x={40} y={530 + 30 * i} s={19} w={700} anchor="start" o={A.p(m.cue, 0.4) * (1 - together)}>{typ(m.legend, tp(A, m.cue, m.legend))}</Txt>)}
        </g>
      )}
      {/* the "kinds" tag + clock */}
      {A.on('kinds') && (() => {
        const [x, y] = P ? [270, 630] : [420, 490]
        const w = tw(v.kindsTag, 19, 0.52)
        const o = A.p('kinds', 0.4) * (1 - together)
        const co = A.p('minutes', 0.4)
        return (
          <g opacity={o}>
            <Txt x={x} y={y} s={19} w={700}>{typ(v.kindsTag, tp(A, 'kinds', v.kindsTag))}</Txt>
            {co > 0.001 && <g opacity={co} fill="none" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round"><circle cx={x + w / 2 + 22} cy={y - 7} r="10" /><path d={`M ${x + w / 2 + 22} ${y - 13} L ${x + w / 2 + 22} ${y - 7} L ${x + w / 2 + 27} ${y - 4}`} /></g>}
          </g>
        )
      })()}
      {/* b4: the reading list */}
      {v.reading.map((r, i) => {
        if (!A.on(r.cue)) return null
        const o = A.p(r.cue, 0.4)
        const meaning = (P ? r.phone : r.text) + (!P && r.add && A.on(r.add[1]) ? ' ' + typ(r.add[0], tp(A, r.add[1], r.add[0])) : '')
        const mp = r.meanCue ? tp(A, r.meanCue, P ? r.phone : r.text) : tp(A, r.cue, P ? r.phone : r.text, 0.3)
        const baseLen = (P ? r.phone : r.text).length
        const shown = typ(meaning.slice(0, baseLen), mp) + meaning.slice(baseLen)
        if (P) {
          const y = 210 + 70 * i
          return (
            <g key={r.cue} opacity={o}>
              <Txt x={40} y={y} s={22} w={800} anchor="start" mono>{r.name}</Txt>
              <Txt x={40} y={y + 27} s={19} w={600} anchor="start" fill="var(--text-secondary)">{shown}</Txt>
            </g>
          )
        }
        const y = 212 + 48 * i
        return (
          <g key={r.cue} opacity={o}>
            <Txt x={60} y={y} s={24} w={800} anchor="start" mono>{r.name}</Txt>
            <Txt x={312} y={y} s={22} w={800} anchor="start" fill="var(--text-secondary)">→</Txt>
            <Txt x={350} y={y} s={22} w={700} anchor="start">{shown}</Txt>
          </g>
        )
      })}
      {A.on('sixteen') && <LabStrip P={P} y={P ? 570 : 456} lab={v.lab.lab} text={v.lab.text} o={A.p('sixteen', 0.4)} p={tp(A, 'sixteen', `Lab ${v.lab.lab} · ${v.lab.text}`)} sub={v.lab.sub} subP={A.p('clinic', 0.35, 0, lin)} />}
    </g>
  )
}

// ====================================================================================================================
// link-budget (scene budget)
// ====================================================================================================================
// a card with one or more lines (the advertisement cards)
function Card({ x, y, lines, anchor = 'start', o = 1, s = 19, dim = 0, glow = 0, w, lineH = 26 }) {
  if (o <= 0.001) return null
  const W = w ?? Math.max(...lines.map(l => tw(l.t, s, 0.52))) + 32
  const H = lines.length * lineH + 18
  const x0 = anchor === 'end' ? x - W : anchor === 'middle' ? x - W / 2 : x
  return (
    <g opacity={o} data-obj="card">
      {glow > 0.001 && <rect x={x0 - 5} y={y - 5} width={W + 10} height={H + 10} rx="14" fill={WARN} opacity={0.3 * glow} />}
      <rect x={x0} y={y} width={W} height={H} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" opacity={1 - 0.5 * dim} />
      {lines.map((l, i) => <Txt key={i} x={x0 + 16} y={y + 30 + i * lineH} s={s} w={l.w ?? 700} anchor="start" fill={l.c || 'var(--text-primary)'} o={(l.o ?? 1) * (1 - 0.5 * dim)}>{l.t}</Txt>)}
    </g>
  )
}

function DuplexArrow({ x1, x2, y, dir, o = 1 }) {
  if (o <= 0.001) return null
  const [a, b] = dir > 0 ? [x1, x2] : [x2, x1]
  const h = dir > 0 ? -1 : 1
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <line x1={a} y1={y} x2={b} y2={y} />
      <path d={`M ${b + h * 10} ${y - 7} L ${b} ${y} L ${b + h * 10} ${y + 7}`} />
    </g>
  )
}

function LinkBudget({ A, P, scene }) {
  const v = scene.visual, t = A.t
  // ---- b0–b1: the link path
  const lpOut = A.p('duplex', 0.6, 0, easeInOut)
  const stretch = P ? 0 : 60 * A.p('ninetyfive', 1.0, 0, easeInOut)
  const LG = linkPathGeo(P, { y: 220, x1: 840, stretch })
  const wallBr = A.on('ninetyfive') ? v.over.length : A.on('permanent') ? v.wall.permanent : A.on('ninety') ? v.wall.bracket : ''
  const wallBrP = A.on('ninetyfive') ? tp(A, 'ninetyfive', v.over.length) : A.on('permanent') ? 1 : tp(A, 'ninety', v.wall.bracket)
  const permP = A.on('permanent') && !A.on('ninetyfive') ? 0.3 + 0.7 * A.p('permanent', 0.9, 0, lin) : 1
  const over = A.on('budget')
  const split = A.p('split', 0.5)
  const togetherHi = bump(A.since('together'), 1.6) + 0.3 * A.p('together', 0.4) * (1 - A.p('ninetyfive', 0.4))
  const cordLabel = A.on('flexible') ? v.cords.label : 'patch cord'
  const tier1 = P
    ? [{ seg: 'c1', o: split }, { seg: 'wall', o: split, red: over }, { seg: 'c2', o: split }]
    : [
      { seg: 'c1', o: split },
      { seg: 'wall', o: split, label: wallBr ? typ(wallBr, wallBrP * permP) : '', red: over },
      { seg: 'c2', o: split, label: A.on('ten') ? typ(v.cords.bracket, tp(A, 'ten', v.cords.bracket)) : '' },
    ]
  const sub = P ? {
    c1: A.on('ten') ? typ(v.cords.phone, tp(A, 'ten', v.cords.phone)) : '',
    wall: wallBr ? (A.on('ninetyfive') ? v.over.length : typ(wallBr, wallBrP * permP)) : '',
    c2: A.on('ten') ? typ(v.cords.phone, tp(A, 'ten', v.cords.phone)) : '',
  } : {}
  const labels = { wall: A.on('stiff') ? typ(v.wall.label, 0.45 + 0.55 * A.p('stiff', 0.6, 0, lin)) : 'wall cable', c1: cordLabel, c2: cordLabel }
  const tier2 = { label: P ? (A.on('closet') ? '' : v.whole.p) : v.whole.d, o: A.p('hundred', 0.4) }
  const lpO = 1 - lpOut
  const fixO = 1 - A.p('duplex', 0.4)
  const xb = P ? [150, 384] : [LG.mark90 + 30, 220]
  // ---- b2–b4: the two ports
  const portsIn = A.p('duplex', 0.6, 0.3)
  const D = P
    ? { sw: [130, 300], pr: [410, 300], cy: 300, ax: [200, 340], ar: [318, 332], arLbl: 362, best: 232, autoneg: 420, noconf: 448, swLbl: [130, 258], prLbl: [410, 258] }
    : { sw: [200, 316], pr: [760, 316], cy: 330, ax: [280, 680], ar: [282, 300], arLbl: 236, best: 172, autoneg: 200, noconf: 430, swLbl: [200, 380], prLbl: [760, 380] }
  const trap = A.p('trap', 0.4)
  const ruleK = A.p('rule', 0.5)
  const fullO = A.p('full', 0.4) * (1 - trap)
  const halfOn = A.on('half')
  const ph = A.reduced ? 0 : Math.floor(Math.max(0, fin(A.since('half'), A.t)) * 1.25) % 2
  // after «best» the link has settled on full duplex: both arrows stay on, and the half label steps back
  const settled = A.p('best', 0.5)
  const rightO = fullO * (halfOn ? mix(ph === 0 ? 1 : 0.15, 1, settled) : 1)
  const leftO = fullO * (halfOn ? mix(ph === 1 ? 1 : 0.15, 1, settled) : 1)
  const halfLblO = mix(1, 0.35, settled)
  const cableP = A.p('plug', 0.6)
  const flash = A.on('plug') && !A.on('plug', 0.6) ? A.p('plug', 0.6, 0, lin) : 0
  // cards
  const adv = A.p('advertise', 0.8, 0, easeInOut)
  const cardY = P ? [mix(300, 100, adv), mix(300, 146, adv)] : [mix(316, 60, adv), mix(316, 60, adv)]
  const cardO = A.p('advertise', 0.4) * (1 - ruleK)
  const swCardText = A.on('setfull') ? v.trap.setByHand : v.adverts.switch
  const stops = A.p('stops', 0.5)
  const prLines = []
  if (A.on('automatic')) {
    prLines.push({ t: A.on('speed') ? typ(v.trap.sensed, tp(A, 'speed', v.trap.sensed)) : typ(v.trap.auto, tp(A, 'automatic', v.trap.auto)) })
    if (A.on('assume')) prLines.push({ t: typ(v.trap.halfQ, tp(A, 'assume', v.trap.halfQ)), c: WARN, w: 800 })
  } else prLines.push({ t: v.adverts.printer })
  const bestK = A.p('best', 0.7, 0, easeInOut)
  const bestO = A.p('best', 0.4) * (1 - trap)
  // b3 frames meeting in the middle
  const bothO = A.p('bothsend', 0.4) * (1 - ruleK)
  const fk = A.reduced ? 0.8 : (Math.max(0, fin(A.since('bothsend'), A.t)) * 0.8) % 1
  const mid = (D.ax[0] + D.ax[1]) / 2
  const errN = A.on('errors') ? 3 + Math.floor((A.reduced ? 2 : fin(A.since('errors'), 2.6)) * 7) : 0
  const tagsO = 1 - ruleK
  return (
    <g>
      {/* the link path and its brackets */}
      {lpO > 0.001 && (
        <g transform={`translate(0 ${-50 * lpOut})`}>
          <LinkPath P={P} y={220} x1={840} stretch={stretch} oAll={lpO} labels={labels} sub={sub} glow={bump(A.since('whole'), 1.6)} hi={{ c1: togetherHi, c2: togetherHi, wall: bump(A.since('walls'), 1.6) }} tier1={tier1} tier2={tier2} />
          {over && (
            <g opacity={A.p('budget', 0.3) * fixO}>
              <XBadge x={xb[0]} y={xb[1]} s={0.8} />
              <Txt x={P ? 196 : xb[0]} y={P ? 374 : 128} s={20} w={800} anchor={P ? 'start' : 'middle'} fill={FAULT_TEXT}>{typ(v.over.tag, tp(A, 'budget', v.over.tag))}</Txt>
            </g>
          )}
          {A.on('closet') && (
            <g opacity={A.p('closet', 0.4) * fixO}>
              {/* a closet switch midway, drawn dashed (a proposal) */}
              <g transform={P ? 'translate(150 262)' : `translate(${(LG.segs.wall.a + LG.mark90) / 2} 220)`}>
                <rect x="-26" y="-14" width="52" height="28" rx="5" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" strokeDasharray="5 4" />
                {[-13, 0, 13].map(d => <rect key={d} x={d - 4} y="-2" width="8" height="7" rx="1" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" />)}
              </g>
              {P
                ? <Txt x={270} y={600} s={19} w={800}>{typ(v.over.phone, A.on('fiber') ? 1 : tp(A, 'closet', 'fix: closet closer') * (18 / v.over.phone.length))}</Txt>
                : <Tag x={200} y={408} text={v.over.fixes[0][0]} p={tp(A, 'closet', v.over.fixes[0][0])} />}
            </g>
          )}
          {!P && A.on('fiber') && <g opacity={A.p('fiber', 0.4) * fixO}><Txt x={420} y={408} s={19} w={700} fill="var(--text-secondary)">or</Txt><Tag x={500} y={408} text={v.over.fixes[1][0]} /></g>}
        </g>
      )}
      {/* the two ports */}
      {portsIn > 0.001 && (
        <g opacity={portsIn}>
          {cableP > 0.001 && <line x1={D.ax[0] - 20} y1={D.cy} x2={mix(D.ax[0] - 20, D.ax[1] + 20, cableP)} y2={D.cy} stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" />}
          {flash > 0.001 && [D.ax[0] - 20, D.ax[1] + 20].map((x, i) => <circle key={i} cx={x} cy={D.cy} r={8 + 20 * flash} fill="none" stroke="var(--text-primary)" strokeWidth="2" opacity={1 - flash} />)}
          <Device type="switch" x={D.sw[0]} y={D.sw[1]} s={P ? 1 : 1.3} t={t} reduced={A.reduced} />
          <Printer x={D.pr[0]} y={D.pr[1]} s={P ? 1 : 1.3} />
          <Txt x={D.swLbl[0]} y={D.swLbl[1]} s={19} w={700} fill="var(--text-secondary)">{v.ports.switch}</Txt>
          {A.on('printer') && <Txt x={D.prLbl[0]} y={D.prLbl[1]} s={19} w={700} fill="var(--text-secondary)" o={A.p('printer', 0.4)}>{v.ports.printer}</Txt>}
          {A.on('hardsets') && <g opacity={A.p('hardsets', 0.4) * (1 - A.p('auto4', 0.3)) + A.p('same', 0.4)} transform={`translate(${P ? 130 : 128} ${P ? 342 : 268}) scale(0.8)`}><Glyph kind="lock" c="var(--text-primary)" /></g>}
          {A.on('same') && <g opacity={A.p('same', 0.4)} transform={`translate(${P ? 410 : 832} ${P ? 342 : 268}) scale(0.8)`}><Glyph kind="lock" c="var(--text-primary)" /></g>}
        </g>
      )}
      {/* full / half duplex arrows and labels */}
      <DuplexArrow x1={D.ax[0]} x2={D.ax[1]} y={D.ar[0]} dir={1} o={rightO} />
      <DuplexArrow x1={D.ax[0]} x2={D.ax[1]} y={D.ar[1]} dir={-1} o={leftO} />
      {fullO > 0.001 && (
        <g opacity={fullO}>
          <Txt x={P ? 270 : 480} y={D.arLbl} s={P ? 19 : 20} w={700}>{typ(v.duplex.full, tp(A, 'full', v.duplex.full))}</Txt>
          {halfOn && <Txt x={P ? 270 : 480} y={D.arLbl + 26} s={P ? 19 : 20} w={700} fill="var(--text-secondary)" o={halfLblO}>{typ(v.duplex.half, tp(A, 'half', v.duplex.half))}</Txt>}
        </g>
      )}
      {/* advertisement cards */}
      {cardO > 0.001 && (
        <g>
          <Card x={P ? 24 : 50} y={cardY[0]} o={cardO} dim={stops} w={tw(v.adverts.switch, 19, 0.52) + 32}
            lines={[{ t: A.on('stops') ? typ(v.trap.notAdvertising, tp(A, 'stops', v.trap.notAdvertising)) : A.on('setfull') ? typ(swCardText, tp(A, 'setfull', swCardText)) : swCardText, c: A.on('stops') ? 'var(--text-secondary)' : undefined }]} />
          {A.on('stops') && <XBadge tone="neutral" x={(P ? 24 : 50) + tw(v.adverts.switch, 19, 0.52) + 32} y={cardY[0] + 4} s={0.7} o={A.p('stops', 0.4) * cardO} />}
          <Card x={P ? 516 : 910} y={P && A.on('automatic') ? 148 : cardY[1]} anchor="end" o={cardO} lines={prLines} w={P ? 252 : 300} />
        </g>
      )}
      {/* the common best */}
      {bestO > 0.001 && (
        <g opacity={bestO}>
          <Txt x={P ? 262 : 472} y={mix(D.cy - 20, D.best, bestK)} s={22} w={900}>{v.best}</Txt>
          <Check x={(P ? 262 : 472) + 74} y={mix(D.cy - 20, D.best, bestK) - 8} s={0.8} o={A.p('best', 0.4, 0.4)} />
          {A.on('autonegotiation') && <Txt x={P ? 270 : 480} y={D.autoneg} s={20} w={800} fill="var(--purple-text)" o={A.p('autonegotiation', 0.4)}>{typ(v.autoneg, tp(A, 'autonegotiation', v.autoneg))}</Txt>}
        </g>
      )}
      {A.on('nobody') && <Txt x={P ? 270 : 480} y={D.noconf} s={20} w={700} o={A.p('nobody', 0.4) * (1 - trap)}>{typ(v.noConfig, tp(A, 'nobody', v.noConfig))}</Txt>}
      {/* b3: the trap */}
      {A.on('trap') && <Tag x={P ? 270 : 510} y={P ? 250 : 98} text={v.trap.tag} c={WARN} o={A.p('trap', 0.4) * tagsO} />}
      {A.on('turns') && <Txt x={P ? 270 : 480} y={P ? 356 : 212} s={19} w={700} fill={WARN} o={A.p('turns', 0.4) * tagsO}>{typ(v.trap.turns, tp(A, 'turns', v.trap.turns))}</Txt>}
      {A.on('collision') && <Txt x={P ? 270 : 480} y={P ? 380 : 238} s={19} w={800} fill={FAULT_TEXT} o={A.p('collision', 0.4) * tagsO}>{typ(v.trap.collision[0], tp(A, 'collision', v.trap.collision[0])) + (A.on('garble', 2.0) ? typ(v.trap.collision[1], A.p('garble', 0.6, 2.0, lin)) : '')}</Txt>}
      {A.on('garble') && <Txt x={P ? 270 : 480} y={P ? 404 : 264} s={19} w={600} fill="var(--text-secondary)" o={A.p('garble', 0.4) * tagsO}>{typ(v.trap.garble, tp(A, 'garble', v.trap.garble))}</Txt>}
      {bothO > 0.001 && (
        <g opacity={bothO}>
          {[0, 1].map(i => {
            const x = i === 0 ? mix(D.ax[0], mid - 14, fk) : mix(D.ax[1], mid + 14, fk)
            return <rect key={i} x={x - 11} y={D.cy - 22} width="22" height="14" rx="3" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" opacity={fk > 0.9 ? 1 - (fk - 0.9) * 10 : 1} />
          })}
          {fk > 0.8 && <g stroke={FAULT} strokeWidth="2.6" strokeLinecap="round">{[0, 60, 120, 180, 240, 300].map(a => <line key={a} x1={mid + 8 * Math.cos(a * Math.PI / 180)} y1={D.cy - 15 + 8 * Math.sin(a * Math.PI / 180)} x2={mid + 18 * Math.cos(a * Math.PI / 180)} y2={D.cy - 15 + 18 * Math.sin(a * Math.PI / 180)} />)}</g>}
        </g>
      )}
      {errN > 0 && <Txt x={P ? 270 : 480} y={P ? 432 : 384} s={20} w={800} fill={FAULT_TEXT} o={A.p('errors', 0.4) * tagsO}>{`errors: ${errN}`}</Txt>}
      {A.on('mismatch') && <Txt x={P ? 270 : 480} y={P ? 468 : 430} s={24} w={900} fill={FAULT_TEXT} o={A.p('mismatch', 0.4) * tagsO}>{typ(v.trap.mismatch, tp(A, 'mismatch', v.trap.mismatch))}</Txt>}
      {/* b4: the fix on both ends, the rule and the lab */}
      {A.on('auto4') && (() => {
        const o = A.p('auto4', 0.4)
        const txt = A.on('same') ? v.fixCards.same : v.fixCards.auto
        const tk = A.on('same') ? tp(A, 'same', txt) : tp(A, 'auto4', txt)
        const w = tw(v.fixCards.same, 19, 0.52) + 32
        const glow = bump(A.since('same'), 1.2)
        return (
          <g>
            <Card x={P ? 24 : 50} y={P ? 100 : 60} w={w} o={o} glow={glow} lines={[{ t: typ(txt, tk), w: 800 }]} />
            <Card x={P ? 516 : 910} y={P ? 148 : 60} w={w} anchor="end" o={o} glow={glow} lines={[{ t: typ(txt, tk), w: 800 }]} />
            {!P && A.on('same') && <Txt x={480} y={98} s={26} w={900} o={A.p('same', 0.4)}>=</Txt>}
          </g>
        )
      })()}
      {A.on('rule') && <Pill x={P ? 270 : 480} y={P ? 404 : 236} s={P ? 20 : 22} c="var(--text-primary)" o={A.p('rule', 0.4)} text={A.on('same') ? v.rule[0] + typ(v.rule[1].slice(v.rule[0].length), tp(A, 'same', v.rule[1].slice(v.rule[0].length))) : typ(v.rule[0], tp(A, 'rule', v.rule[0]))} />}
      {A.on('sixteen') && (() => {
        let sub = '', subP = 1
        if (P) v.labSubPhone.forEach(([text, key]) => { if (A.on(key)) { sub = text; subP = tp(A, key, text) } })
        else {
          v.labSub.forEach(([text, key]) => { if (A.on(key)) sub += typ(text, tp(A, key, text)) })
        }
        return <LabStrip P={P} y={P ? 570 : 456} lab={v.lab.lab} text={v.lab.text} o={A.p('sixteen', 0.4)} p={tp(A, 'sixteen', `Lab ${v.lab.lab} · ${v.lab.text}`)} sub={sub || ' '} subP={subP} />
      })()}
    </g>
  )
}

registerAnims({
  'media-open': MediaOpen,
  'pair-twist': PairTwist,
  'cat-ladder': CatLadder,
  'rj-plugs': RjPlugs,
  'name-decode': NameDecode,
  'link-budget': LinkBudget,
})
