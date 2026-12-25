'use client'
// Chapter 2.4 Part 1 scenes, file a: open, path, rooms, limit, idf, backbone, post (7).
// Source of truth: docs/video-plans/network-plus-2-4.md (APPROVED), the scenes' said → shown tables and Phone lines, plus
// Part 1's shared sections (Conventions, "Shared drawings — np-2-4.js"). Cue keys come from ch-2-4-lesson.js. Shared
// drawings: np-2-4.js (Building, OrderSheet, OrderTracker, RackArt, ShopGlyph, OnPill), np-1-5.js (LinkPath, Optic),
// np-2-2.js (WallJack), np-2-1a.js (TagPill), np-2-3e.js (TLine, Pill, OkDot), np-1-6.js (Dev, StoryGlyph),
// np-1-4.js (LabStrip), np-1-2.js (Glyph), KIT.
// Scene components (registered at the bottom): hq-open, desk-path, main-room, copper-limit, floor-closet, backbone-fiber, post-office.
// Drawings that live here: BlankSheet (open), SolidZoom + PortZoom + PushPin (path), PhoneFrame + DemarcStrip (rooms), NumCard (limit),
// FloorStack (idf), GroundSign, GroundLevel, TwoClosets, PairHero (backbone), PostHouse, Truck, PostTown (post).
// Colours: red only for the broken backbone (post b3); amber = a trap / a what-if / past the limit; neutral ✕ = ruled out.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { LinkPath, linkPathGeo, Optic } from '@/components/guide/lessonAnims/np-1-5'
import { Dev, StoryGlyph, partialPts, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { TagPill } from '@/components/guide/lessonAnims/np-2-1a'
import { WallJack } from '@/components/guide/lessonAnims/np-2-2'
import { TLine, Pill, OkDot } from '@/components/guide/lessonAnims/np-2-3e'
import { Building, buildingGeo, OrderSheet, orderRowGeo, OrderTracker, ShopGlyph, OnPill, RackArt } from '@/components/guide/lessonAnims/np-2-4'

const { Txt, XBadge, Qmark, tint, clamp, mix, Arrow: KArrow } = KIT

const WARN = 'var(--warning)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)'
const lin = x => x
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const fi = (A, k, dur = 0.4, delay = 0) => A.p(k, dur, delay)
const fo = (A, k, dur = 0.4, delay = 0) => 1 - A.p(k, dur, delay)
const run = (A, k, dur = 0.8, delay = 0) => A.p(k, dur, delay, easeInOut)
const pop = (A, k, delay = 0) => A.p(k, 0.35, delay, backOut)
// typing progress (≈ 24 characters a second)
const tp = (A, k, text, delay = 0) => A.p(k, Math.max(0.3, String(text || '').length / 24), delay, lin)
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const pk = (A, k, dur = 1.2, delay = 0) => { const s = A.since(k) - delay; return Number.isFinite(s) && s >= 0 && s <= dur && !A.reduced ? Math.sin((Math.PI * s) / dur) : 0 }
// a value only while it is moving
const moving = v => (v > 0.001 && v < 0.999 ? v : 0)
const T0 = A => (A.reduced || !Number.isFinite(A.t) ? 0 : A.t)
const breathe = (A, f = 1.1) => (A.reduced ? 0.6 : 0.5 + 0.5 * Math.sin(T0(A) * Math.PI * 2 * f * 0.5))
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const lerpP = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]
const revPts = pts => [...pts].reverse()
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)
const Dot = ({ at, o = 1, r = 6, c = PRI }) => (o > 0.001 && at ? <circle cx={at[0]} cy={at[1]} r={r} fill={c} stroke={BG} strokeWidth="1.5" opacity={o} /> : null)
// a dot riding a polyline once (q 0..1; nothing at the ends)
const Rider = ({ pts, q, r = 6 }) => (q > 0.001 && q < 0.999 ? <Dot at={pointAlong(pts, q)} r={r} /> : null)
// the scene chip / dock chip in the top lane, start-anchored at (40, 46)
const LaneChip = ({ text, o = 1, p = 1, x = 40, anchor = 'start', hi = 0, warn = 0 }) => <TagPill x={x} y={46} text={text} o={o} p={p} anchor={anchor} glow={hi} warn={warn} />
const DOCK = '120 m: how?'
// the length fractions of a polyline's inner corners
const legFracs = pts => { const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); const S = L.reduce((a, b) => a + b, 0); let d = 0; return L.map(l => (d += l) / S) }


// ====================================================================================================================
// 1 · open — One long cable (hq-open)
// ====================================================================================================================
const Q_CHIPS = ['where does it live?', 'what holds it?', 'how is it cooled?', 'who can touch it?']
// a blank order sheet: six circles and six dashed lines
function BlankSheet({ x, y, w, h, o = 1, p = 1 }) {
  if (!(o > 0.001)) return null
  const pt = (h - 30) / 6
  return (
    <g opacity={o} data-obj="blank order sheet">
      <rect x={x} y={y} width={w} height={h} rx="16" fill={SURF} stroke={PRI} strokeWidth="2.8" />
      {[0, 1, 2, 3, 4, 5].map(i => {
        const cy = y + 15 + pt * (i + 0.5), k = clamp(p * 2.2 - i * 0.24)
        return <g key={i} opacity={k > 0.001 ? 1 : 0}><circle cx={x + 38} cy={cy} r="12" fill="none" stroke={SEC} strokeWidth="2.6" /><line x1={x + 70} y1={cy} x2={x + 70 + (w - 104) * k} y2={cy} stroke={SEC} strokeWidth="3" strokeDasharray="11 9" /></g>
      })}
    </g>
  )
}
function HqOpen({ A, P }) {
  const G = buildingGeo(P)
  const f = legFracs(G.long)
  const routeP = f[2] * run(A, 'up1', 0.9) + (f[3] - f[2]) * run(A, 'along1', 0.95) + (1 - f[3]) * run(A, 'inside1', 0.45)
  const ring = fi(A, 'farthest1') * fo(A, 'live3', 0.3)
  const L = G.rooms[7]
  const len = '≈ 120 m of cable route'
  const lk = P ? 0 : run(A, 'idea2', 0.6)
  const lw = 228
  const lx = P ? 270 - lw / 2 : mix(480 - lw / 2, 60, lk)
  // the order card, then its fold into the dock chip
  const C0 = P ? [24, 548, 492, 56] : [420, 440, 480, 60]
  const fold = run(A, 'first3', 0.6)
  const C1 = [40, 30, 140, 32]
  const C = C0.map((v, i) => mix(v, C1[i], fold))
  const sh = Number.isFinite(A.since('order2k2')) && A.since('order2k2') >= 0 ? KIT.shake(A.since('order2k2'), 6, 0.5) : 0
  const cardO = fi(A, 'long2', 0.3) * (1 - fi(A, 'first3', 0.15, 0.5))
  const ct = '1 × copper cable, 120 m', ctw = P ? 250 : 262
  const chips = ['live3', 'bolted3', 'cool3', 'touch3']
  const cPos = P ? [[36, 536], [284, 536], [36, 576], [284, 576]] : [[150, 480], [370, 480], [590, 480], [810, 480]]
  const up = 6 * fi(A, 'answer3', 0.4)
  const bo = fo(A, 'better3', 0.3)
  return (
    <g>
      <Building
        P={P} t={A.t} reduced={A.reduced} o={bo} dim={fi(A, 'live3', 0.5)} textO={fo(A, 'live3', 0.3)}
        outlineHi={pk(A, 'headquarters0', 1.6)}
        floors={{ f2: { o: mix(0.4, 1, fi(A, 'second0', 0.5)), hi: pk(A, 'second0', 1.8), tagO: fi(A, 'second0') * fo(A, 'first3', 0.3) }, f1: { hi: 0, tagO: fi(A, 'down0', 0.25) * fo(A, 'first3', 0.3) } }}
        rooms={{ o: G.rooms.map((_, i) => fi(A, 'eight0', 0.3, i * 0.12)), jacks: G.rooms.map((_, i) => fi(A, 'needs0', 0.25, i * 0.1)), hi: G.rooms.map((_, i) => (i === 7 ? 0.8 * ring : 0.7 * pk(A, 'eight0', 0.6, i * 0.12))), jackHi: G.rooms.map((_, i) => (i === 7 ? pk(A, 'farthest1', 1.6) : pk(A, 'needs0', 0.6, i * 0.1))) }}
        mdf={{ label: 'network room', gearO: fi(A, 'equipment0', 0.2), gearP: fi(A, 'equipment0', 0.8), hi: pk(A, 'down0', 1.7) }}
        ntsO={fi(A, 'installer1')}
        routes={[{ id: 'long', pts: 'long', p: routeP, dash: 1, hi: pk(A, 'hundred1', 1.8) }]}
        linkLight={{ o: fi(A, 'light2', 0.25), state: 'blink' }}
      >
        <g opacity={mix(1, 0.35, fi(A, 'live3', 0.5))}>
          {ring > 0.001 && <rect x={L.x0 - 3} y={G.roomY[0] - 3} width={L.x1 - L.x0 + 6} height={G.roomY[1] - G.roomY[0] + 6} rx="6" fill="none" stroke={PRI} strokeWidth="3" strokeDasharray="8 6" strokeDashoffset={-T0(A) * 14} opacity={ring} />}
          <ShopGlyph kind="tape" x={P ? 196 : 309} y={P ? 368 : 323} s={mix(0.5, P ? 0.85 : 0.95, pop(A, 'installer1'))} o={fi(A, 'installer1', 0.25)} rot={6 * pk(A, 'up1', 0.9)} />
        </g>
      </Building>
      <LaneChip text="headquarters" o={fi(A, 'headquarters0', 0.3) * fo(A, 'first3', 0.3)} />
      <TLine x={lx} y={P ? 528 : mix(462, 477, lk)} text={len} p={tp(A, 'hundred1', len)} s={P ? 19 : 20} w={800} hi={pk(A, 'idea2', 1)} o={fo(A, 'first3', 0.35)} />
      {cardO > 0.001 && (
        <g opacity={cardO} transform={`translate(${sh} 0)`} data-obj="order card">
          <rect x={C[0]} y={C[1]} width={C[2]} height={C[3]} rx={mix(10, 16, fold)} fill={SURF} stroke={PRI} strokeWidth="2.4" />
          <g opacity={fo(A, 'first3', 0.2)}>
            <Txt x={C0[0] + 24} y={C0[1] + C0[3] / 2 + 7} s={P ? 19 : 21} w={800} anchor="start">{typ(ct, tp(A, 'long2', ct))}</Txt>
            <line x1={C0[0] + 18} y1={C0[1] + C0[3] / 2} x2={mix(C0[0] + 18, C0[0] + 30 + ctw, run(A, 'cross2', 0.4))} y2={C0[1] + C0[3] / 2} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" opacity={fi(A, 'cross2', 0.1)} />
            <Qmark x={C0[0] + C0[2] - 34} y={C0[1] + C0[3] / 2} s={0.8 * mix(0.6, 1, pop(A, 'why2')) * (1 + 0.07 * breathe(A))} o={fi(A, 'why2', 0.2)} />
          </g>
        </g>
      )}
      <LaneChip text={DOCK} o={fi(A, 'first3', 0.25, 0.45)} hi={pk(A, 'first3', 1.4, 0.5)} />
      {chips.map((k, i) => (
        <TagPill key={k} x={cPos[i][0]} y={cPos[i][1] - up + 12 * (1 - pop(A, k))} text={Q_CHIPS[i]} o={fi(A, k, 0.25)} anchor={P ? 'start' : 'middle'} glow={Math.max(pk(A, k, 1), pk(A, 'answer3', 0.8, i * 0.2))} />
      ))}
      {P ? <BlankSheet x={78} y={150} w={384} h={330} o={fi(A, 'better3', 0.25, 0.25)} p={A.p('better3', 0.6, 0.3, lin)} />
        : <BlankSheet x={304} y={92} w={352} h={340} o={fi(A, 'better3', 0.25, 0.25)} p={A.p('better3', 0.6, 0.3, lin)} />}
    </g>
  )
}

// ====================================================================================================================
// 5 · path — From desk to core (desk-path)
// ====================================================================================================================
// desk-path's geometry: a cut-away of one floor (ceiling space, closet, office) with the main room beside it (desktop) or
// below it (phone). wall = the horizontal cable, jack → up the wall → along the ceiling → down to the panel's back.
function pathGeo(P) {
  return P
    ? { slab: 84, hung: 122, floor: 372, x0: 24, x1: 516, closet: [24, 122, 172, 250], closetT: [36, 146], strip: [494, 122, 22, 250], strip2: [200, 122, 12, 250], office: [212, 122, 282, 250],
      panel: [36, 178, 152, 28], sw: [36, 262, 152, 28], port1: 176, port2: 160, pc: [334, 292, 0.85], desk: [292, 384, 317], jack: [470, 312],
      cord: [[361, 298], [457, 312], 18], wall: [[482, 312], [505, 312], [505, 103], [176, 103], [176, 178]], lab: { pc: [334, 262], jack: [448, 284], c2: [430, 358], wall: [370, 148], panel: [36, 172, 'start'], sw: [36, 254, 'start'] },
      zoom: [256, 222, 34], zoomT: [298, 212, 'start'], lead: [[290, 222], [498, 222]], means: [['horizontal = on one floor,', 270, 450], ['at any angle', 270, 482]], q: [378, 262],
      fp: [[148, 338, 44, 22], [148, 424, 44, 20]], bb: [[170, 360], [170, 424]], swCord: [[170, 290], [170, 338]], stub: [[170, 290], [170, 392]], stubQ: [170, 408],
      bbL: [208, 403, 'start'], fpL: [374, 403, 'start'], room: [24, 416, 492, 132], roomT: [504, 446, 'end'], toCore: [[148, 434], [72, 434], [72, 473]], core: [72, 486, 0.56], coreL: [[112, 490, 'start'], [36, 524, 'start']],
      routers: [380, 484, 0.6, 380, 532, 'middle'], firewall: [468, 484, 0.62, 468, 532, 'middle'], cloud: [64, 602, 0.5], net: [[94, 602], [468, 602], [468, 548]], netL: [112, 592],
      pins: [[505, 208], [340, 103], [170, 393]], tagBox: [24, 566, 492, 90], tags: [[270, 592], [270, 618], [270, 644]],
      printer: [262, 338, 1.05], jack2: [228, 300], cord2: [[248, 330], [232, 308], 4], cable2: [[218, 300], [206, 300], [206, 113], [160, 113], [160, 178]], what: [[262, 316], [262, 113], [160, 113], [160, 178]], ladder: [226, 342],
      pz: [160, 436, 220, 116], pzT: [270, 424], ok: [286, 316] }
    : { slab: 106, hung: 150, floor: 440, x0: 60, x1: 932, closet: [340, 162, 180, 278], closetT: [352, 190], strip: [898, 150, 34, 290], strip2: [526, 150, 16, 290], office: [542, 150, 356, 290],
      panel: [352, 226, 156, 30], sw: [352, 326, 156, 30], port1: 498, port2: 478, pc: [708, 348, 0.95], desk: [658, 762, 375], jack: [878, 372],
      cord: [[738, 354], [862, 372], 24], wall: [[893, 372], [915, 372], [915, 128], [498, 128], [498, 226]], lab: { pc: [708, 314], jack: [842, 344], c2: [820, 424], wall: [740, 178], panel: [352, 218, 'start'], sw: [352, 318, 'start'] },
      zoom: [598, 254, 48], zoomT: [598, 328, 'middle'], lead: [[646, 254], [906, 254]], means: [['same floor = horizontal', 740, 208]], q: [766, 312],
      fp: [[352, 402, 62, 22], [246, 402, 44, 22]], bb: [[352, 413], [290, 413]], swCord: [[383, 356], [383, 402]], stub: [[383, 356], [383, 413], [326, 413]], stubQ: [310, 413],
      bbL: [376, 470, 'middle'], fpL: [376, 495, 'middle'], room: [96, 162, 194, 278], roomT: [193, 190, 'middle'], toCore: [[268, 402], [268, 222], [204, 222]], core: [168, 222, 0.66], coreL: [[176, 260, 'middle'], [176, 284, 'middle']],
      routers: [130, 342, 0.62, 160, 349, 'start'], firewall: [130, 394, 0.64, 160, 401, 'start'], cloud: [64, 496, 0.55], net: [[96, 496], [130, 496], [130, 412]], netL: [146, 500],
      pins: [[915, 250], [640, 128], [321, 413]], tagBox: [566, 192, 262, 100], tags: [[697, 220], [697, 249], [697, 278]],
      printer: [622, 404, 1.25], jack2: [560, 372], cord2: [[602, 398], [572, 376], 8], cable2: [[545, 372], [534, 372], [534, 140], [478, 140], [478, 226]], what: [[622, 378], [622, 140], [478, 140], [478, 226]], ladder: [570, 402],
      pz: [60, 200, 236, 160], pzT: [178, 188], ok: [660, 392] }
}
// a push pin, its tip on (x, y): "this part stays where it is"
const PushPin = ({ x, y, s = 1, o = 1, hi = 0, drop = 0 }) => (o > 0.001 ? (
  <g opacity={o} transform={`translate(${x} ${y - 14 * drop}) rotate(24) scale(${s})`} data-obj="push pin">
    {hi > 0.001 && <circle cy="-20" r="24" fill={WARN} opacity={0.36 * hi} />}
    <path d="M 0 -12 L 0 0" stroke={PRI} strokeWidth="3" strokeLinecap="round" />
    <path d="M -7 -36 L 7 -36 L 5 -24 L 10 -13 L -10 -13 L -5 -24 Z" fill={SURF} stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" />
  </g>
) : null)
// a wire seen through a magnifier: a jacket cut back to one thick solid conductor; `push` 0..1 = an arrow presses it and it stays straight
function SolidZoom({ at, o = 1, push = 0, id, solidHi = 0 }) {
  const [x, y, r] = at
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="solid copper wire">
      <defs><clipPath id={id}><circle cx={x} cy={y} r={r - 2} /></clipPath></defs>
      <circle cx={x} cy={y} r={r} fill={BG} stroke={PRI} strokeWidth="3" />
      <g clipPath={`url(#${id})`}>
        <rect x={x - r} y={y - 1} width={r * 0.9} height="24" fill={tint(SEC, 40)} stroke={SEC} strokeWidth="2" />
        <rect x={x - r - 6} y={y + 4} width={2 * r + 12} height="14" fill={PRI} opacity={0.88 + 0.12 * solidHi} />
      </g>
      {push > 0.001 && <g opacity={push}><path d={`M ${x + 16} ${y - 34} L ${x + 16} ${y - 7} M ${x + 8} ${y - 15} L ${x + 16} ${y - 6} L ${x + 24} ${y - 15}`} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></g>}
    </g>
  )
}
// the closet's patch panel from the front: jacks 1 and 2, a plug in each (p2 = the second one drops in from above)
function PortZoom({ box: [x, y, w, h], o = 1, hi2 = 0, p2 = 0, short }) {
  if (!(o > 0.001)) return null
  const jy = y + (short ? 62 : 92), xs = [x + w / 2 - 35, x + w / 2 + 35]
  const plug = (cx, k) => k > 0.001 && (
    <g transform={`translate(${cx} ${jy - 46 * (1 - k)})`} opacity={clamp(k * 4)} data-obj="plug">
      <path d={`M 0 -14 L 0 ${-(jy - y) + 6 + 46 * (1 - k)}`} stroke={PRI} strokeWidth="5" />
      <rect x="-9" y="-15" width="18" height="24" rx="3" fill={PRI} /><rect x="-4" y="-20" width="8" height="8" fill={PRI} />
    </g>
  )
  return (
    <g opacity={o} data-obj="patch panel close up">
      <rect x={x} y={y} width={w} height={h} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      {xs.map((cx, i) => (
        <g key={i}>
          {glowR(cx - 20, jy - 20, 40, 40, i ? hi2 : 0, 5)}
          <rect x={cx - 20} y={jy - 20} width="40" height="40" rx="5" fill={BG} stroke={SEC} strokeWidth="2.6" />
          <Txt x={cx + (short ? 0 : 0)} y={jy + (short ? 0 : 0) + 42 - (short ? 6 : 0)} s={19} w={800} o={short ? 0 : 1}>{i + 1}</Txt>
          {short && <Txt x={i ? cx + 32 : cx - 32} y={jy + 7} s={19} w={800}>{i + 1}</Txt>}
        </g>
      ))}
      {plug(xs[0], 1)}{plug(xs[1], p2)}
    </g>
  )
}
const PATH_LABELS = { pc: 'PC', jack: 'wall jack', c2: 'patch cord', wall: 'horizontal cable', panel: 'patch panel', sw: 'access switch' }
const PATH_CUE = { pc: 'desk0', jack: 'wall0', c2: 'patch0', wall: 'horizontal1', panel: 'back2', sw: 'access2' }
// a hanging cord between two points; wig swings it sideways
const hang = ([a, b, sag], wig = 0) => Array.from({ length: 13 }, (_, i) => { const q = i / 12; return [mix(a[0], b[0], q) + wig * Math.sin(Math.PI * q) * 0.4, mix(a[1], b[1], q) + (sag + wig) * Math.sin(Math.PI * q)] })
// the installer's camera: close on the desk, back along the ceiling, close on the closet, then the whole floor
const DESK_CAM = (A, P) => {
  const desk = P ? { x: 366, y: 236, z: 1.55 } : { x: 686, y: 346, z: 1.75 }
  const floor = P ? {} : { x: 640, y: 268, z: 1.3 }
  const c = KIT.camera(A, P, [['#0', desk, 0.01, 0], ['ceiling1', floor, 1.1], ['closet2', P ? { x: 142, y: 230, z: 1.88 } : { x: 390, y: 302, z: 1.8 }, 1], ['thats2', floor, 0.9, -0.5], ['main3', {}, 1.1, -0.5]])
  return c
}
function DeskPath({ A, P }) {
  const G = pathGeo(P), t = T0(A), fs = P ? 19 : 20
  const cid = `np24a-solid-${P ? 'p' : 'd'}`
  const po = fo(A, 'sheet6', 0.35)
  const wig = Number.isFinite(A.since('cord4')) && A.since('cord4') > 0 ? KIT.shake(A.since('cord4'), 9, 1.2) : 0
  const f = legFracs(G.wall)
  const wallP = f[1] * run(A, 'solid1', 1.3) + (f[2] - f[1]) * run(A, 'ceiling1', 1) + (1 - f[2]) * run(A, 'closet1', 0.7, 0.15)
  const c2 = run(A, 'patch0', 0.6), c1 = run(A, 'second2', 0.6)
  const c1Pts = (x, w = 0) => hang([[x, G.panel[1] + G.panel[3]], [x, G.sw[1]], 0], 0).map(([px, py], i) => [px + (P ? 9 : 12) * Math.sin((Math.PI * i) / 12) + w * Math.sin((Math.PI * i) / 12), py])
  const whole = [[G.pc[0], G.pc[1]], ...hang(G.cord), ...G.wall, ...c1Pts(G.port1), [G.port1 - 10, G.sw[1] + G.sw[3] / 2]]
  const ride = run(A, 'thats2', 1.8, 0.35)
  const labO = fo(A, 'room5', 0.3) * (1 - 0.35 * fi(A, 'move4', 0.4))
  const near = 1 - fi(A, 'closet2', 0.2) * fo(A, 'thats2', 0.4, 0.3) // off the frame while the camera is on the closet
  const cordHi = Math.max(pk(A, 'cord4', 1.4), pk(A, 'change4k2', 1.6))
  const flow = fi(A, 'closet1', 0.5, 0.9) * fo(A, 'wall1', 0.4)
  const wallHi = pk(A, 'horizontal1', 1.6)
  // ---- the main room
  const gone = mix(1, 0.22, fi(A, 'second5', 0.4)) * fo(A, 'waiting5', 0.3)
  const mainO = fi(A, 'main3', 0.4) * gone
  const bbO = fi(A, 'backbone3', 0.1) * gone
  const pulseQ = A.reduced ? 0.5 : (t * 0.8) % 1
  const bbPart = partialPts(G.bb, run(A, 'backbone3', 0.7))
  const meet = run(A, 'meets3', 0.6), netO = P ? fo(A, 'move4', 0.3) : 1
  const sheetBox = P ? [36, 100, 504, 520] : [280, 96, 740, 430]
  const RG = orderRowGeo(P, { box: sheetBox })
  // ---- the four chips landing on the sheet
  const foldK = run(A, 'six6', 0.65, 0.95)
  const sheetO = fi(A, 'sheet6', 0.4, 0.3) * fo(A, 'six6', 0.25, 0.95)
  const chipTo = [['closet6', 0], ['rack6', 2], ['airflow6', 3], ['lock6', 5]]
  const wait = P ? [[36, 556], [284, 556], [36, 596], [284, 596]] : [[28, 170], [28, 222], [28, 274], [28, 326]]
  const from = P ? [[36, 580], [284, 580], [36, 620], [284, 620]] : [[28, 194], [28, 246], [28, 298], [28, 350]]
  const count = i => pk(A, 'six6', 0.6, i * 0.1)
  const rows = [0, 1, 2, 3, 4, 5].map(i => {
    const c = chipTo.find(x => x[1] === i)
    if (c) return { p: A.p(c[0], 0.3, 0.5, lin), hi: Math.max(pk(A, c[0], 1.1, 0.45), count(i)) }
    const k = i === 1 ? 'backbone6' : 'panels6'
    return { p: tp(A, k, i === 1 ? 'The backbone' : 'The panels'), hi: Math.max(pk(A, 'adds6', 1.8), pk(A, k, 1), count(i)) }
  })
  const tb = P ? [186, 28, 168, 34] : [640, 28, 282, 36]
  const cardMorph = [0, 1, 2, 3].map(i => mix([sheetBox[0], sheetBox[1], sheetBox[2] - sheetBox[0], sheetBox[3] - sheetBox[1]][i], tb[i], foldK))
  const what = fi(A, 'pulls5', 0.2) * fo(A, 'spare5', 0.35)
  const cab2 = run(A, 'waiting5', 0.9)
  const tagIn = fo(A, 'room5', 0.3)
  const panelO = fi(A, 'closet2', 0.4), closetO = fi(A, 'closet1', 0.4), swO = fi(A, 'access2', 0.35)
  const wire = (pts, w, k = 1) => <path d={dOf(k >= 1 ? pts : partialPts(pts, k))} fill="none" stroke={PRI} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  const lit = (pts, k, w = 18) => (k > 0.001 ? <path d={dOf(pts)} fill="none" stroke={WARN} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={0.34 * k} /> : null)
  const icon = (k, type, [x, y, s, lx, ly, an], text) => (A.p(k, 0.2) > 0 ? (
    <g key={k} opacity={fi(A, k, 0.25)}>
      <Dev type={type} x={x} y={y} s={s * mix(0.7, 1, pop(A, k))} t={t} reduced={A.reduced} hi={pk(A, k, 1)} />
      <Txt x={lx} y={ly} s={fs} w={700} anchor={an} o={fo(A, 'second5', 0.3)}>{text}</Txt>
    </g>
  ) : null)
  const [cx, cy, cw, ch] = G.closet, [ox, oy, ow, oh] = G.office
  const floorHi = Math.max(pk(A, 'means1', 2))
  return (
    <g>
      {po > 0.001 && (
        <g opacity={po}>
          {/* the floor, cut open: the slab above, the ceiling space, the walls, the floor */}
          <g data-obj="floor">
            <rect x={G.x0} y={G.slab} width={G.x1 - G.x0} height={G.hung - G.slab} fill={tint(SEC, 9)} opacity={P ? 1 : mix(1, 1, mainO)} />
            {floorHi > 0.001 && <rect x={cx} y={G.slab} width={G.x1 - cx} height={G.floor - G.slab} fill={WARN} opacity={0.14 * floorHi} />}
            <line x1={G.x0} y1={G.slab} x2={G.x1} y2={G.slab} stroke={PRI} strokeWidth="4" strokeLinecap="round" />
            <line x1={G.x0} y1={G.hung} x2={G.x1} y2={G.hung} stroke={SEC} strokeWidth="2" strokeDasharray="10 6" />
            <line x1={G.x0} y1={G.floor} x2={G.x1} y2={G.floor} stroke={PRI} strokeWidth="4" strokeLinecap="round" />
            {[G.strip, G.strip2].map((r, i) => <rect key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} fill={tint(SEC, 22)} />)}
          </g>
          {/* where the cable will go, from «path» on */}
          <path d={dOf(partialPts(G.wall, run(A, 'path0', 1.4)))} fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="3 9" strokeLinecap="round" strokeDashoffset={A.reduced ? 0 : -t * 12} opacity={fi(A, 'path0', 0.2) * (1 - fi(A, 'closet1', 0.3, 0.8))} />
          {/* the office */}
          {fi(A, 'room5', 0.3) > 0.001 && <rect x={ox + 8} y={oy + 8} width={ow - 16} height={oh - 14} rx="8" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="9 7" strokeDashoffset={-t * 10} opacity={fi(A, 'room5', 0.4) * fo(A, 'pulls5', 0.4)} />}
          <g stroke={SEC} strokeWidth="4" strokeLinecap="round" fill="none"><path d={`M ${G.desk[0]} ${G.desk[2]} L ${G.desk[1]} ${G.desk[2]} M ${G.desk[0] + 10} ${G.desk[2]} L ${G.desk[0] + 10} ${G.floor - 3} M ${G.desk[1] - 10} ${G.desk[2]} L ${G.desk[1] - 10} ${G.floor - 3}`} /></g>
          <Dev type="pc" x={G.pc[0]} y={G.pc[1]} s={G.pc[2]} t={t} reduced={A.reduced} hi={Math.max(pk(A, 'follow0', 1.8), pk(A, 'desk0', 1.2))} />
          {/* the horizontal cable */}
          {lit(G.wall, wallHi)}{lit(G.wall.slice(1, 3), Math.max(pk(A, 'wall1', 1.9), pk(A, 'means1', 2, 0.3)), 22)}{lit(G.wall.slice(2, 4), Math.max(pk(A, 'angle1', 1.6), pk(A, 'means1', 2, 0.3)), 22)}
          {wallP > 0.001 && wire(G.wall, 7, wallP)}
          {flow > 0.001 && <path d={dOf(G.wall)} fill="none" stroke={BG} strokeWidth="2.6" strokeDasharray="7 11" strokeDashoffset={-t * 34} opacity={flow} />}
          {/* the desk's patch cord and the jack */}
          {lit(hang(G.cord), cordHi, 14)}
          {c2 > 0.001 && wire(hang(G.cord, wig), 4.4, c2)}
          <WallJack x={G.jack[0]} y={G.jack[1]} s={P ? 1.05 : 1.2} hi={Math.max(pk(A, 'wall0', 1), pk(A, 'jack1', 2))} />
          {/* the closet: its outline on its word, the rack parts in the next beat */}
          <g opacity={closetO} data-obj="closet">
            {glowR(cx, cy, cw, ch, Math.max(pk(A, 'closet1', 1.6), pk(A, 'closet2', 1.6)), 6)}
            <rect x={cx} y={cy} width={cw} height={ch} fill="none" stroke={PRI} strokeWidth="2.8" />
          </g>
          <TLine x={G.closetT[0]} y={G.closetT[1]} text="closet" p={tp(A, 'closet1', 'closet')} s={fs} w={900} halo={false} />
          <g opacity={panelO}>
            <RackArt kind="patch" x0={G.panel[0]} x1={G.panel[0] + G.panel[2]} y0={G.panel[1]} h={G.panel[3]} hi={pk(A, 'front2', 1.6)} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const k = pk(A, 'numbered2', 0.6, i * 0.16), px = G.panel[0] + 10 + ((G.panel[2] - 20) * (i + 0.5)) / 8; return k > 0.001 ? <rect key={i} x={px - 7} y={G.panel[1] + 5} width="14" height={G.panel[3] - 10} rx="2" fill={WARN} opacity={0.6 * k} /> : null })}
          </g>
          {pk(A, 'back2', 1.6) > 0.001 && <circle cx={G.port1} cy={G.panel[1]} r="16" fill={WARN} opacity={0.45 * pk(A, 'back2', 1.6)} />}
          <g opacity={swO}><RackArt kind="switch" x0={G.sw[0]} x1={G.sw[0] + G.sw[2]} y0={G.sw[1]} h={G.sw[3]} hi={Math.max(pk(A, 'access2', 1.4), pk(A, 'thats2', 1.2, 1.9))} lights={1} t={t} reduced={A.reduced} /></g>
          {lit(c1Pts(G.port1), cordHi, 14)}
          {c1 > 0.001 && wire(c1Pts(G.port1, wig), 4.4, c1)}
          {/* the names, each on its word */}
          {Object.keys(PATH_LABELS).map(k => { const [x, y, an] = G.lab[k], text = PATH_LABELS[k]; return <TLine key={k} x={x} y={y} text={text} p={tp(A, PATH_CUE[k], text)} o={labO * (k === 'panel' || k === 'sw' ? 1 : near)} anchor={an || 'middle'} s={fs} w={800} halo={false} /> })}
          {/* b0: the waiting dot */}
          {fi(A, 'follow0', 0.3) * fo(A, 'patch0', 0.3) > 0.001 && (() => { const c = [G.pc[0], G.pc[1] - (P ? 4 : 5)]; const q = A.reduced ? 0.4 : (t * 0.8) % 1; return <g opacity={fi(A, 'follow0', 0.3) * fo(A, 'patch0', 0.3)}><circle cx={c[0]} cy={c[1]} r={6 + 12 * q} fill="none" stroke={PRI} strokeWidth="2" opacity={1 - q} /><circle cx={c[0]} cy={c[1]} r="6" fill={PRI} /></g> })()}
          <Rider pts={whole} q={ride} r={8} />
          {/* b1: solid copper */}
          <path d={dOf(partialPts(G.lead, run(A, 'solid1', 0.5, 0.5)))} stroke={SEC} strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" opacity={fi(A, 'solid1', 0.2, 0.5) * fo(A, 'ceiling1', 0.25)} />
          <SolidZoom at={G.zoom} id={cid} o={fi(A, 'solid1', 0.35) * fo(A, 'ceiling1', 0.3)} solidHi={pk(A, 'solid1', 1.5)} push={fi(A, 'still1', 0.2)} />
          <TLine x={G.zoomT[0]} y={G.zoomT[1]} text="solid copper" anchor={G.zoomT[2]} s={fs} w={800} p={tp(A, 'solid1', 'solid copper', 0.15)} o={fo(A, 'ceiling1', 0.3)} />
          {(() => { const L = G.means, tot = L.reduce((a, l) => a + l[0].length, 0); let used = 0; return L.map(([text, x, y]) => { const p = clamp((A.p('means1', tot / 24, 0.1, lin) * tot - used) / text.length); used += text.length; return <TLine key={text} x={x} y={y} text={text} p={p} anchor="middle" s={P ? 24 : 20} w={800} o={fo(A, '#2', 0.3, 0.2)} /> }) })()}
          {/* b3: the backbone and the main room */}
          {(() => { const k = fi(A, 'needs3', 0.4) * fo(A, 'backbone3', 0.2); return k > 0.001 ? <g opacity={k}><path d={dOf(partialPts(G.stub, run(A, 'needs3', 0.7)))} fill="none" stroke={PRI} strokeWidth="3.4" strokeDasharray="7 6" /><Qmark x={G.stubQ[0]} y={G.stubQ[1]} s={0.66 * (1 + 0.08 * breathe(A))} /></g> : null })()}
          {mainO > 0.001 && (
            <g opacity={mainO} data-obj="main room">
              {glowR(...G.room, pk(A, 'main3', 1.4), 8)}
              <rect x={G.room[0]} y={G.room[1]} width={G.room[2]} height={G.room[3]} rx="6" fill={BG} stroke={PRI} strokeWidth="2.8" />
              <Txt x={G.roomT[0]} y={G.roomT[1]} s={fs} w={900} anchor={G.roomT[2]} o={fo(A, 'second5', 0.3)}>main room</Txt>
              {meet > 0.001 && <g>{lit(G.toCore, pk(A, 'meets3', 1.6), 16)}{wire(G.toCore, 4.4, meet)}</g>}
              {A.p('core3', 0.2) > 0 && <g opacity={fi(A, 'core3', 0.25)}><Dev type="switch" x={G.core[0]} y={G.core[1]} s={G.core[2] * mix(0.7, 1, pop(A, 'core3'))} t={t} reduced={A.reduced} hi={pk(A, 'core3', 1.6)} /></g>}
              <g opacity={fo(A, 'second5', 0.3)}>
                <TLine x={G.coreL[0][0]} y={G.coreL[0][1]} text="core switch" p={tp(A, 'core3', 'core switch')} anchor={G.coreL[0][2]} s={fs} w={800} halo={false} />
                {P ? <TLine x={G.coreL[1][0]} y={G.coreL[1][1]} text="all switches connect here" p={tp(A, 'core3', 'all switches connect here', 0.8)} anchor="start" s={19} halo={false} />
                  : <><TLine x={G.coreL[1][0]} y={G.coreL[1][1]} text="all switches" p={tp(A, 'core3', 'all switches', 0.8)} anchor="middle" s={19} halo={false} /><TLine x={G.coreL[1][0]} y={G.coreL[1][1] + 23} text="connect here" p={tp(A, 'core3', 'connect here', 1.35)} anchor="middle" s={19} halo={false} /></>}
              </g>
              {icon('routers3', 'router', G.routers, 'routers')}{icon('firewall3', 'firewall', G.firewall, 'firewall')}
              {/* the provider's line comes in from outside */}
              <g opacity={fi(A, 'internet3', 0.2) * netO}>
                {lit(G.net, pk(A, 'internet3', 1.6), 14)}
                {wire(G.net, 4, run(A, 'internet3', 0.9))}
                <Dev type="cloud" x={G.cloud[0]} y={G.cloud[1]} s={G.cloud[2]} t={t} reduced={A.reduced} hi={pk(A, 'internet3', 1.2)} />
              </g>
              <TLine x={G.netL[0]} y={G.netL[1]} text="provider's line" p={tp(A, 'internet3', "provider's line", 0.15)} o={netO * fo(A, 'second5', 0.3)} s={fs} w={700} />
            </g>
          )}
          {bbO > 0.001 && (
            <g opacity={bbO} data-obj="backbone">
              {lit(bbPart, Math.max(pk(A, 'backbone3', 1.5), pk(A, 'backbone4', 1.4)), 20)}
              <path d={dOf(bbPart)} stroke={PRI} strokeWidth="9" /><path d={dOf(bbPart)} stroke={BG} strokeWidth="3.6" />
              <g opacity={fi(A, 'end3', 0.2)}>{wire(G.swCord, 4)}</g>
              {G.fp.map((b, i) => <g key={i} opacity={fi(A, 'end3', 0.3, i * 0.3)}><RackArt kind="fpanel" x0={b[0]} x1={b[0] + b[2]} y0={b[1]} h={b[3]} art={[b[0] + 4, b[0] + b[2] - 4]} hi={Math.max(pk(A, 'end3', 1, i * 0.3), pk(A, 'glass3', 1.6))} /></g>)}
              {fi(A, 'fiber3', 0.2) > 0.001 && <g opacity={fi(A, 'fiber3', 0.2)}><Dot at={lerpP(G.bb[0], G.bb[1], pulseQ)} r={5} o={clamp(pulseQ * 8) * clamp((1 - pulseQ) * 8)} /></g>}
            </g>
          )}
          <TLine x={G.bbL[0]} y={G.bbL[1]} anchor={G.bbL[2]} text="backbone: fiber" p={0.533 * tp(A, 'backbone3', 'backbone') + 0.467 * tp(A, 'fiber3', ': fiber')} s={fs} w={800} o={labO * fi(A, 'backbone3', 0.1)} />
          <TLine x={G.fpL[0]} y={G.fpL[1]} anchor={G.fpL[2]} text="fiber panels" p={tp(A, 'glass3', 'fiber panels')} s={fs} w={700} o={labO} />
          {/* b4: what stays, what moves */}
          <Qmark x={G.q[0]} y={G.q[1]} s={(P ? 0.76 : 0.9) * mix(0.6, 1, pop(A, 'move4')) * (1 + 0.06 * breathe(A))} o={fi(A, 'move4', 0.25) * fo(A, 'cord4', 0.3)} />
          {G.pins.map(([x, y], i) => { const k = i < 2 ? 'wall4' : 'backbone4', d = i === 1 ? 0.3 : 0; return <PushPin key={i} x={x} y={y} s={P ? 0.9 : 1.1} o={fi(A, k, 0.2, d) * tagIn} drop={1 - pop(A, k, d)} hi={Math.max(pk(A, k, 1.2, d), pk(A, 'permanent4', 1.6))} /> })}
          {(() => {
            const k = fi(A, 'permanent4', 0.3) * tagIn, [x, y, w, h] = G.tagBox
            return <g>
              {k > 0.001 && <g opacity={k}>{glowR(x, y, w, h, Math.max(pk(A, 'structured4', 1.6), pk(A, 'underneath4', 1.4)), 12)}<rect x={x} y={y} width={w} height={h} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.2" /></g>}
              <TLine x={G.tags[0][0]} y={G.tags[0][1]} text="structured cabling" p={tp(A, 'structured4', 'structured cabling')} o={tagIn} anchor="middle" s={P ? 20 : 21} w={900} halo={false} />
              <TLine x={G.tags[1][0]} y={G.tags[1][1]} text="permanent: stays" p={tp(A, 'permanent4', 'permanent: stays')} o={tagIn} anchor="middle" s={fs} halo={false} />
              <TLine x={G.tags[2][0]} y={G.tags[2][1]} text="change: a patch cord" p={tp(A, 'change4k2', 'change: a patch cord')} o={tagIn} anchor="middle" s={fs} halo={false} />
            </g>
          })()}
          {/* b5: a second device */}
          {fi(A, 'printer5', 0.2) > 0.001 && <g opacity={fi(A, 'printer5', 0.25)} transform={`translate(${(1 - run(A, 'printer5', 0.5)) * 40} 0)`} data-obj="printer">
            <path d={`M ${G.printer[0] - 24} ${G.printer[1] + 18 * G.printer[2]} L ${G.printer[0] + 24} ${G.printer[1] + 18 * G.printer[2]} M ${G.printer[0] - 18} ${G.printer[1] + 18 * G.printer[2]} L ${G.printer[0] - 18} ${G.floor - 3} M ${G.printer[0] + 18} ${G.printer[1] + 18 * G.printer[2]} L ${G.printer[0] + 18} ${G.floor - 3}`} stroke={SEC} strokeWidth="3.4" strokeLinecap="round" />
            <g transform={`translate(${G.printer[0]} ${G.printer[1]}) scale(${G.printer[2]})`}><Glyph kind="printer" c={PRI} /></g>
          </g>}
          {what > 0.001 && <g opacity={what}><path d={dOf(partialPts(G.what, run(A, 'pulls5', 1.5)))} fill="none" stroke={WARN} strokeWidth="4.4" strokeDasharray="10 7" strokeLinejoin="round" /><g opacity={fi(A, 'ceiling5', 0.25)}><ShopGlyph kind="ladder" x={G.ladder[0]} y={G.ladder[1]} s={(P ? 1.6 : 2) * mix(0.6, 1, pop(A, 'ceiling5'))} c={WARN} /></g></g>}
          {fi(A, 'spare5', 0.2) > 0.001 && <g>
            {lit(G.cable2, pk(A, 'waiting5', 1.6, 0.6), 16)}
            {cab2 > 0.001 && wire(G.cable2, 6, cab2)}
            {run(A, 'spare5', 0.5, 0.4) > 0.001 && wire(hang(G.cord2), 4.4, run(A, 'spare5', 0.5, 0.4))}
            <WallJack x={G.jack2[0]} y={G.jack2[1]} s={P ? 1.05 : 1.2} o={fi(A, 'spare5', 0.3)} hi={Math.max(pk(A, 'spare5', 1.6), pk(A, 'connected5', 1.2))} />
          </g>}
          <PortZoom box={G.pz} short={P} o={fi(A, 'waiting5', 0.4, 0.4)} hi2={pk(A, 'waiting5', 1.2, 0.5)} p2={run(A, 'add5', 0.5)} />
          <TLine x={G.pzT[0]} y={G.pzT[1]} text="the patch panel, close up" p={fi(A, 'waiting5', 0.3, 0.4)} o={fi(A, 'waiting5', 0.3, 0.4)} anchor="middle" s={19} w={700} />
          {run(A, 'add5', 0.6, 0.45) > 0.001 && <g>{lit(c1Pts(G.port2), pk(A, 'add5', 1.4, 0.6), 14)}{wire(c1Pts(G.port2), 4.4, run(A, 'add5', 0.6, 0.45))}</g>}
          <OkDot x={G.ok[0]} y={G.ok[1]} r={13} o={fi(A, 'connected5', 0.2)} />
        </g>
      )}
      {/* b6: the order sheet, the four chips, the fold */}
      {foldK > 0.001 && foldK < 0.999 && <rect x={cardMorph[0]} y={cardMorph[1]} width={cardMorph[2]} height={cardMorph[3]} rx="14" fill={SURF} stroke={PRI} strokeWidth="2.4" opacity={1 - 0.6 * foldK} />}
      <OrderSheet P={P} box={sheetBox} o={sheetO} rows={rows} titleP={tp(A, 'sheet6', 'Order sheet: floor 2', 0.4)} />
      {chipTo.map(([k, row], i) => {
        const inn = run(A, 'four6', 0.6, i * 0.14), land = run(A, k, 0.5)
        const w0 = lerpP(from[i], wait[i], inn), e = [RG[row].x0 - 14, RG[row].text - 7]
        const at = lerpP(w0, e, land)
        return <TagPill key={k} x={at[0]} y={at[1]} text={Q_CHIPS[i]} anchor="start" o={clamp(inn * 3) * fo(A, k, 0.2, 0.42)} glow={pk(A, 'four6', 1, 0.5 + i * 0.12)} />
      })}
      <OrderTracker P={P} o={fi(A, 'six6', 0.3, 1.45)} teaching={A.on('finish6') ? 0 : undefined} pulse={[pk(A, 'finish6', 1)]} pPillO={P ? fi(A, 'finish6', 0.25) : 0} />
    </g>
  )
}
DeskPath.cam = DESK_CAM
DeskPath.hud = ({ A }) => (
  <g>
    <LaneChip text="the installer's view" o={fi(A, 'installer0', 0.3) * fo(A, 'five0', 0.2)} />
    <LaneChip text="chapter 1.5's path" o={fi(A, 'five0', 0.25, 0.15) * fo(A, 'five0', 0.3, 2.5)} />
  </g>
)

// ====================================================================================================================
// 6 · rooms — The main room: the MDF (main-room)
// ====================================================================================================================
// the telephone company's distribution frame: a tall metal rack with a fan of wires ending on it
function PhoneFrame({ x, y, s = 1, o = 1, p = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="phone company frame">
      {glowR(-28, -36, 56, 72, hi, 5)}
      {[0, 1, 2, 3, 4, 5].map(i => { const k = easeInOut(clamp(p * 2 - i * 0.18)), y1 = -26 + i * 10.4, e = [mix(-96, -20, k), mix(0, y1, k)]; return k > 0.001 ? <path key={i} d={`M -96 ${(i - 2.5) * 2.4} Q ${mix(-96, -52, k)} ${mix(0, y1, k)} ${e[0]} ${e[1]}`} fill="none" stroke={SEC} strokeWidth="2" /> : null })}
      <rect x="-22" y="-36" width="44" height="72" rx="2" fill={SURF} stroke={PRI} strokeWidth="3" />
      {[0, 1, 2, 3, 4, 5].map(i => <g key={i}><line x1="-22" y1={-26 + i * 10.4} x2="22" y2={-26 + i * 10.4} stroke={SEC} strokeWidth="1.8" />{[-12, 0, 12].map(d => <circle key={d} cx={d} cy={-26 + i * 10.4} r="2.2" fill={PRI} opacity={clamp(p * 2 - i * 0.18)} />)}</g>)}
    </g>
  )
}
// the provider's line, large, in the lower lane: a cloud, the wall box, the MDF's switch, and two halves
function DemarcStrip({ A, P }) {
  const o = fi(A, 'line1', 0.35) * fo(A, 'core3', 0.3)
  if (!(o > 0.001)) return null
  const L = P ? { y: 556, x0: 82, x1: 460, bx: 200, bw: 28, bh: 32, cl: [58, 0.5], sw: [476, 0.5] } : { y: 470, x0: 140, x1: 834, bx: 480, bw: 40, bh: 36, cl: [100, 0.78], sw: [860, 0.72] }
  const p = run(A, 'line1', 0.9, 0.1), t = T0(A)
  const down = fi(A, 'down2', 0.4) * fo(A, 'toolbox2', 0.3, 60)
  const up = fi(A, 'up1', 0.4), past = fi(A, 'past1', 0.4)
  const hiL = Math.max(pk(A, 'up1', 1.6), pk(A, 'providers2', 1.6), pk(A, 'call2', 1.4)), hiR = Math.max(pk(A, 'past1', 1.4), pk(A, 'toolbox2', 0.9))
  const e0 = L.bx - L.bw / 2, e1 = L.bx + L.bw / 2
  const half = (a, b, k, hi) => (k > 0.001 ? <g>{hi > 0.001 && <line x1={a} y1={L.y} x2={b} y2={L.y} stroke={WARN} strokeWidth="22" opacity={0.3 * hi} />}<line x1={a} y1={L.y} x2={b} y2={L.y} stroke={PRI} strokeWidth={mix(4, 9, k)} opacity={k} /></g> : null)
  const box = fi(A, 'demarc1', 0.25)
  const br = (a, b, k) => (k > 0.001 ? <path d={`M ${a} 570 L ${a} 576 L ${b} 576 L ${b} 570`} fill="none" stroke={SEC} strokeWidth="2.4" opacity={k} /> : null)
  const dt = 'demarc', dl = P ? '= demarcation point' : 'demarcation point'
  const side = k => Number.isFinite(A.since('side2')) && A.since('side2') >= k * 0.6 + 0.0 ? 1 : 0
  const s2 = Number.isFinite(A.since('side2')) ? A.since('side2') : -1
  const q1 = s2 >= 0 ? clamp(s2 / 0.2) * (1 - clamp((s2 - 0.95) / 0.2)) : 0, q2 = s2 >= 0 ? clamp((s2 - 1.1) / 0.2) * side(1) * (1 - clamp((s2 - 2.3) / 0.3)) : 0
  return (
    <g opacity={o}>
      <path d={dOf(partialPts([[L.x0, L.y], [L.x1, L.y]], p))} stroke={PRI} strokeWidth="4" strokeLinecap="round" />
      {half(L.x0, e0, up, hiL)}{half(e1, L.x1, past, hiR)}
      {p > 0.99 && [0, 1, 2].map(i => { const q = A.reduced ? (i + 0.5) / 3 : (t * 0.16 + i / 3) % 1; const x = mix(L.x0, L.x1, q); return Math.abs(x - L.bx) < 26 ? null : <circle key={i} cx={x} cy={L.y} r="6.5" fill={PRI} stroke={BG} strokeWidth="2" opacity={clamp(q * 10) * clamp((1 - q) * 10) * (1 - down)} /> })}
      <g opacity={1 - 0.6 * down}><Dev type="cloud" x={L.cl[0]} y={L.y} s={L.cl[1]} t={t} reduced={A.reduced} hi={pk(A, 'line1', 1.4)} /></g>
      <Dev type="switch" x={L.sw[0]} y={L.y} s={L.sw[1]} t={t} reduced={A.reduced} o={clamp(p * 5 - 4)} />
      {box > 0.001 && (
        <g opacity={box} data-obj="demarc box">
          {glowR(e0, L.y - L.bh / 2, L.bw, L.bh, Math.max(pk(A, 'demarc1', 1.4), pk(A, 'side2', 2.2), pk(A, 'hours2', 1.2)), 5)}
          <g transform={`translate(${L.bx} ${L.y}) scale(${mix(0.6, 1, pop(A, 'demarc1'))})`}><rect x={-L.bw / 2} y={-L.bh / 2} width={L.bw} height={L.bh} rx="5" fill={SURF} stroke={PRI} strokeWidth="2.8" /><path d="M -8 -6 L 8 -6 L 8 3 L 3.5 3 L 3.5 7 L -3.5 7 L -3.5 3 L -8 3 Z" fill={BG} stroke={SEC} strokeWidth="1.8" /></g>
        </g>
      )}
      <TLine x={P ? 228 : 480} y={P ? 536 : 446} text={dt} p={tp(A, 'demarc1', dt)} anchor={P ? 'start' : 'middle'} s={P ? 19 : 20} w={800} />
      <TLine x={P ? 302 : 480} y={P ? 536 : 508} text={dl} p={tp(A, 'demarcation1', dl)} o={fo(A, 'hours2', 0.3)} anchor={P ? 'start' : 'middle'} s={P ? 19 : 20} w={700} />
      {P && <TLine x={86} y={536} text="provider" anchor="middle" w={700} p={tp(A, 'line1', 'provider', 0.3)} o={fo(A, 'down2', 0.2)} />}
      <TLine x={P ? 36 : 110} y={P ? 536 : 508} text="internet: down" anchor={P ? 'start' : 'middle'} s={P ? 19 : 20} w={800} p={tp(A, 'down2', 'internet: down', 0.15)} hi={pk(A, 'down2', 1.4)} />
      {P && br(36, 186, up)}{P && br(214, 504, past)}
      <TLine x={P ? 112 : 290} y={P ? 602 : 508} text="provider fixes" anchor="middle" s={P ? 19 : 20} w={800} p={tp(A, 'up1', 'provider fixes')} hi={pk(A, 'providers2', 1.6)} />
      <TLine x={P ? 358 : 680} y={P ? 602 : 508} text="you fix" anchor="middle" s={P ? 19 : 20} w={800} p={tp(A, 'past1', 'you fix')} hi={pk(A, 'toolbox2', 0.9)} />
      <StoryGlyph kind="stopwatch" x={P ? 200 : 540} y={P ? 519 : 440} s={mix(0.5, P ? 0.72 : 0.82, pop(A, 'hours2'))} o={fi(A, 'hours2', 0.2) * fo(A, 'down2', 0.3)} rot={A.reduced ? 0 : 6 * Math.sin(t * 5)} />
      <Qmark x={P ? 134 : 280} y={P ? 556 : 444} s={P ? 0.62 : 0.72} o={q1} /><Qmark x={P ? 340 : 680} y={P ? 556 : 444} s={P ? 0.62 : 0.72} o={q2} />
      <g opacity={fi(A, 'call2', 0.2)} transform={`translate(${P ? 112 : 390} ${P ? 625 : 446}) scale(${mix(0.5, P ? 0.72 : 0.85, pop(A, 'call2'))}) rotate(${KIT.shake(Number.isFinite(A.since('call2')) ? A.since('call2') : -1, 10, 0.9)})`}><Glyph kind="phone" c={PRI} /></g>
      <ShopGlyph kind="toolbox" x={P ? 358 : 780} y={P ? 624 : 444} s={P ? 0.8 : 0.9} o={fi(A, 'toolbox2', 0.12)} />
    </g>
  )
}
function MainRoomScene({ A, P }) {
  const G = buildingGeo(P), t = T0(A)
  const isMdf = A.p('mdf0', 0.2) > 0.5
  const slotGhost = fi(A, 'core3', 0.4)
  const sl = (k, extra = 0, fade = 1) => ({ o: Math.max(0.0, slotGhost), ghost: 1 - fi(A, k, 0.3), labelO: fi(A, k, 0.3) * fade, hi: Math.max(pk(A, k, 1.2), extra) })
  const rest = P ? fo(A, 'line3', 0.3) : 1 // on a phone the clue line keeps only the three names it uses
  const full = 'main distribution frame'
  const lower0 = fo(A, 'groundfloor1', 0.3)
  const F = G.slots.fdp.box, bk = run(A, 'backbone3', 0.7, 0.15)
  const clue = [['line3', 'demarc'], ['core3k2', ' + core'], ['ends3k2', ' + backbone ends'], ['recognize3', ' = MDF']]
  const cl = P ? [[36, 534], [36, 562]] : [[60, 480]]
  const typedOf = parts => parts.map(([k, s]) => typ(s, tp(A, k, s))).join('')
  const frameQ = P ? [336, 366] : [396, 316]
  return (
    <g>
      <Building
        P={P} t={A.t} reduced={A.reduced} rooms={{ o: 0 }}
        mdf={{ label: isMdf ? 'MDF' : 'network room', labelO: isMdf ? fi(A, 'mdf0', 0.25, 0.12) : fo(A, 'mdf0', 0.1), full, fullO: 1, fullP: tp(A, 'distribution0', full), hi: Math.max(pk(A, 'mdf0', 1.4), pk(A, 'groundfloor1', 1.8), 0.8 * pk(A, 'one0', 1.6), pk(A, 'recognize3', 1.6)) }}
        slots={{
          demarc: { o: fi(A, 'demarc1', 0.25), hi: Math.max(pk(A, 'demarc1', 1.4), pk(A, 'line3', 1.4)), labelO: fi(A, 'demarc1', 0.3) },
          core: sl('coresw3', pk(A, 'core3k2', 1.4)), controller: sl('controller3', 0, rest), firewall: sl('firewall3', 0, rest), auth: sl('servers3', 0, rest),
          fdp: { o: slotGhost, ghost: 1 - fi(A, 'backbone3', 0.3), labelO: fi(A, 'backbone3', 0.3), hi: Math.max(pk(A, 'backbone3', 1.2), pk(A, 'ends3k2', 1.4)) },
        }}
        line={{ o: fi(A, 'line1', 0.1), p: run(A, 'line1', 0.6), hi: Math.max(pk(A, 'line1', 1.4), pk(A, 'line3', 1.4)) }}
      >
        {bk > 0.001 && [-1, 0, 1].map(i => {
          const x = (F[0] + F[2]) / 2 + i * (P ? 12 : 13), a = [x, G.f1.band[0] + 2], b = [x, F[1]], hi = pk(A, 'ends3k2', 1.4)
          return <g key={i}>{hi > 0.001 && <path d={dOf([a, b])} stroke={WARN} strokeWidth="13" opacity={0.3 * hi} />}<path d={dOf(partialPts([a, b], bk))} stroke={PRI} strokeWidth="6" /><path d={dOf(partialPts([a, b], bk))} stroke={BG} strokeWidth="2.2" />{bk > 0.99 && (() => { const q = A.reduced ? 0.5 : (t * 0.7 + i * 0.33 + 1) % 1; return <Dot at={lerpP(a, b, q)} r={3.6} o={clamp(q * 8) * clamp((1 - q) * 8)} /> })()}</g>
        })}
      </Building>
      {fi(A, 'odd0', 0.2) * lower0 > 0.001 && <g opacity={lower0}><path d={dOf(partialPts(P ? [[262, 379], [318, 379]] : [[321, 329], [379, 329]], run(A, 'odd0', 0.4)))} stroke={WARN} strokeWidth="3" strokeLinecap="round" /><Qmark x={frameQ[0]} y={frameQ[1]} s={0.66 * mix(0.6, 1, pop(A, 'odd0')) * (1 + 0.07 * breathe(A))} o={fi(A, 'odd0', 0.2)} /></g>}
      <TagPill x={P ? 110 : 200} y={P ? 532 : 470} text="main room" anchor="middle" o={fi(A, 'kinds0', 0.3) * lower0} glow={Math.max(pk(A, 'kinds0', 1.2), pk(A, 'mdf0', 1.2))} />
      <TagPill x={P ? 214 : 330} y={P ? 532 : 470} text="?" anchor="middle" w={64} dashed o={fi(A, 'kinds0', 0.3, 0.45) * lower0} />
      <PhoneFrame x={P ? 430 : 790} y={P ? 584 : 476} s={P ? 0.95 : 0.98} o={fi(A, 'telephone0', 0.3) * lower0} p={A.p('telephone0', 1.6, 0.2, lin)} hi={pk(A, 'frame0k2', 0.7)} />
      <TLine x={P ? 322 : 682} y={P ? 590 : 482} text="phone cables" anchor="end" s={P ? 19 : 20} w={700} p={tp(A, 'telephone0', 'phone cables', 0.3)} o={lower0} />
      <DemarcStrip A={A} P={P} />
      {P ? <g><TLine x={cl[0][0]} y={cl[0][1]} text={typedOf(clue.slice(0, 2)) || ' '} s={19} w={800} /><TLine x={cl[1][0]} y={cl[1][1]} text={typedOf(clue.slice(2)).trimStart() || ' '} s={19} w={800} /></g>
        : <TLine x={cl[0][0]} y={cl[0][1]} text={typedOf(clue) || ' '} s={22} w={800} hi={pk(A, 'recognize3', 1.8)} />}
    </g>
  )
}
// b3: close on the MDF while its shelves are named, home again for the backbones
MainRoomScene.cam = (A, P) => KIT.camera(A, P, P ? [] : [['core3', { x: 348, y: 356, z: 1.6 }, 0.9], ['backbone3', {}, 0.9, -0.3]])
MainRoomScene.hud = ({ A, P }) => <OrderTracker P={P} teaching={0} pulse={[pk(A, 'one0', 1.4)]} pPillO={P ? fi(A, 'one0', 0.25) * fo(A, 'one0', 0.3, 2.6) : 0} />

// ====================================================================================================================
// 7 · limit — Ninety plus ten (copper-limit)
// ====================================================================================================================
const LIMIT_CARD = ['Cat 6a cable', 'longer cords', 'a closet upstairs']
// a number card: a big value and one line under it
function NumCard({ box: [x, y, w, h], v, vp, sub, subP, hi = 0, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="number card">
      {glowR(x, y, w, h, hi, 12)}
      <rect x={x} y={y} width={w} height={h} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.4" strokeDasharray={vp > 0.001 ? undefined : '8 7'} />
      <TLine x={x + w / 2} y={y + h * 0.46} text={v} p={vp} anchor="middle" s={28} w={900} halo={false} />
      <TLine x={x + w / 2} y={y + h * 0.84} text={sub} p={subP} anchor="middle" s={w < 200 ? 19 : 20} w={700} halo={false} />
    </g>
  )
}
function CopperLimit({ A, P }) {
  const G = buildingGeo(P), t = T0(A)
  const lp = P ? { px: 150, py: 110, scale: 1 } : { y: 230, x1: 900 }
  const S = linkPathGeo(P, lp).segs
  const pathO = fo(A, 'map3', 0.35)
  const c10 = fi(A, 'ten1', 0.35), tenText = '10 m for both cords together'
  const tenP = (4 * tp(A, 'ten1', '10 m') + (tenText.length - 4) * tp(A, 'both1', ' for both cords together')) / tenText.length
  const wallHi = Math.max(pk(A, 'ninety1', 1.6), pk(A, 'horizontal2', 1.6), pk(A, 'answer2', 1))
  const cords = Math.max(pk(A, 'ten1', 1.2), pk(A, 'both1', 1.2))
  const whole = Math.max(pk(A, 'number0', 1.6), pk(A, 'hundred0', 1.4), pk(A, 'whole2', 1.6))
  const cards = P ? [[362, 150, 154, 92], [362, 300, 154, 92]] : [[120, 388, 300, 84], [540, 388, 300, 84]]
  const tick = fi(A, 'parts1', 0.3)
  const split = [S.wall.a - (P ? 10 : 16), S.wall.b + (P ? 8 : 14)]
  // the building
  const bo = fi(A, 'map3', 0.4, 0.4)
  const near = P ? { dots: [[250, 346], [345, 244]], route: [[148, 346], [148, 327], [212, 327], [212, 114], [345.7, 114], [345.7, 241]], tag: [434, 200] } : { dots: [[330, 300], [541, 206]], route: [[212, 300], [212, 280], [384, 280], [384, 108], [545.5, 108], [545.5, 203]], tag: [650, 178] }
  const f = legFracs(near.route)
  const np = f[2] * run(A, 'ceiling3', 1) + (f[3] - f[2]) * run(A, 'corner3', 0.7) + (1 - f[3]) * run(A, 'corner3', 0.5, 1)
  const longIn = run(A, 'farthest4', 1.3, 0.25)
  const L7 = G.rooms[7]
  const listY = P ? [552, 588, 624] : [450, 450, 450], listX = P ? [36, 36, 36] : [340, 550, 780]
  const offers = ['better4', 'longer4', 'second4']
  const offO = [fo(A, 'limit5', 0.35), fo(A, 'limit5', 0.35), fo(A, 'light6', 0.35)]
  const x1 = fi(A, 'still5', 0.3), x2 = fi(A, 'same5', 0.3)
  const why = [['still5', 'same limit: 90 + 10'], ['same5', 'same 100 m']]
  const wv = A.on('strong6') ? mix(0.76, 1, A.p('strong6', 1.3, 0, lin)) : 0.76 * A.p('fades6', 4.2, 0, lin)
  const blink = Number.isFinite(A.since('shrink5')) && A.since('shrink5') >= 0 && A.since('shrink5') < 1.2 && !A.reduced ? Math.abs(Math.sin((A.since('shrink5') / 1.2) * Math.PI * 2)) : 0
  const ty = P ? 522 : 459
  const txt5 = fo(A, 'order5', 0.12)
  const fa = 'fiber to every desk:', fb = P ? 'most PCs use a copper jack' : 'but most PCs use a copper jack'
  const wLine = P ? [36, 522] : [60, 511]
  const fw = P ? 192 : 204
  return (
    <g>
      {pathO > 0.001 && (
        <g opacity={pathO}>
          <LinkPath P={P} {...lp} labels={{ wall: 'horizontal cable' }} glow={whole}
            hi={{ wall: wallHi, c1: Math.max(cords, pk(A, 'closet1', 0.9)), c2: Math.max(cords, pk(A, 'closet1', 0.9, 0.55)) }}
            o={{ jack: 0 }} sub={P ? { wall: '90 m' } : {}} subO={{ wall: fi(A, 'ninety1', 0.3) }}
            tier1={[{ seg: 'wall', label: P ? null : '90 m', o: fi(A, 'ninety1', 0.3) }, ...(P ? [{ seg: 'c1', o: c10 }, { seg: 'c2', o: c10 }] : [])]}
            tier2={{ label: '100 m, switch to PC', o: fi(A, 'hundred0', 0.25) }} />
          <WallJack x={P ? 150 : (S.jack.a + S.jack.b) / 2} y={P ? (S.jack.a + S.jack.b) / 2 : 230} s={P ? 0.8 : 1} />
          {/* the two cords share one 10 m */}
          {c10 > 0.001 && (P ? <path d="M 64 165 L 54 165 L 54 626 L 62 626 M 54 468 L 64 468" fill="none" stroke={SEC} strokeWidth="2.4" opacity={c10} />
            : <path d={`M ${S.c1.a} 146 L ${S.c1.a} 136 L ${S.c1.b} 136 L ${S.c1.b} 146 M ${(S.c1.a + S.c1.b) / 2} 136 L ${(S.c1.a + S.c1.b) / 2} 112 L 284 112 M ${S.c2.a} 146 L ${S.c2.a} 136 L ${S.c2.b} 136 L ${S.c2.b} 146 M ${(S.c2.a + S.c2.b) / 2} 136 L ${(S.c2.a + S.c2.b) / 2} 112 L 640 112`} fill="none" stroke={SEC} strokeWidth="2.6" opacity={c10} />)}
          <TLine x={P ? 68 : 462} y={P ? 632 : 119} text={tenText} p={tenP} anchor={P ? 'start' : 'middle'} s={P ? 19 : 20} w={800} hi={P ? 0 : pk(A, 'both1', 1.6)} />
          <Txt x={P ? 516 : 904} y={P ? 632 : 296} s={19} w={700} fill={SEC} anchor="end" o={fi(A, 'ninety1', 0.4)}>not to scale</Txt>
          {pk(A, 'whole2', 1.8) > 0.001 && (P ? <rect x="26" y="88" width="16" height="480" rx="8" fill={WARN} opacity={0.3 * pk(A, 'whole2', 1.8)} /> : <rect x="56" y="315" width="848" height="42" rx="10" fill={WARN} opacity={0.2 * pk(A, 'whole2', 1.8)} />)}
          {tick > 0.001 && split.map((v, i) => { const h = 9 + 7 * pk(A, 'parts1', 0.8, i * 0.15); return P ? <line key={i} x1={34 - h} y1={v} x2={34 + h} y2={v} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" opacity={tick} /> : <line key={i} x1={v} y1={326 - h} x2={v} y2={326 + h} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" opacity={tick} /> })}
          {(() => { const k = fi(A, 'twistedpair0', 0.25) * fo(A, 'twistedpair0', 0.4, 2.2); return k > 0.001 ? <g opacity={k} transform={`translate(${P ? 92 : 451} ${P ? 315 : 118}) scale(${1.85 * mix(0.6, 1, pop(A, 'twistedpair0'))})`}><Glyph kind="twist" c={PRI} /></g> : null })()}
          {/* a frame walks the link while the parts are named */}
          {(() => { const q = A.reduced ? 0 : (t * 0.22) % 1; const e = P ? [150, mix(S.pc.a, S.sw.b, q)] : [mix(S.pc.a, S.sw.b, q), 230]; return q > 0 ? <Dot at={e} r={5.5} o={clamp(q * 10) * clamp((1 - q) * 10)} /> : null })()}
          {/* the two numbers */}
          <NumCard box={cards[0]} o={fi(A, 'both2', 0.3)} v="100 m" vp={tp(A, 'hundred2', '100 m')} sub="whole link" subP={tp(A, 'whole2', 'whole link')} hi={Math.max(pk(A, 'both2', 1.2), pk(A, 'hundred2', 1.2))} />
          <NumCard box={cards[1]} o={fi(A, 'both2', 0.3, 0.2)} v="90 m" vp={tp(A, 'ninety2', '90 m')} sub={P ? 'in the walls' : 'horizontal, in the walls'} subP={tp(A, 'horizontal2', P ? 'in the walls' : 'horizontal, in the walls')} hi={Math.max(pk(A, 'both2', 1.2, 0.2), pk(A, 'ninety2', 1.2), pk(A, 'answer2', 1))} />
          {(() => { const [x, y, w, h] = cards[1], k = fi(A, 'says2', 0.25) * fo(A, 'answer2', 0.2), q = run(A, 'says2', 1.8); return k > 0.001 ? <StoryGlyph kind="magnifier" x={mix(x + 10, x + w - 14, q)} y={y + h + (P ? 24 : 22)} s={1.15} o={k} /> : null })()}
          <OkDot x={cards[1][0] + cards[1][2] - 4} y={cards[1][1] + 4} r={14} o={fi(A, 'answer2', 0.15)} />
        </g>
      )}
      {bo > 0.001 && (
        <Building
          P={P} t={A.t} reduced={A.reduced} o={bo}
          rooms={{ jackHi: G.rooms.map((_, i) => (i === 7 ? pk(A, 'farthest4', 1.6) : i === 4 ? pk(A, 'close3', 1.4) : 0)), hi: G.rooms.map((_, i) => (i === 7 ? 0.8 * fi(A, 'farthest4', 0.4) * fo(A, 'closer5', 0.4) : i === 4 ? 0.7 * fi(A, 'close3', 0.3) * fo(A, 'farthest4', 0.3) : 0)) }}
          mdf={{ label: 'MDF', fullO: 0, hi: pk(A, 'close3', 1.2) }}
          slots={Object.fromEntries(['demarc', 'core', 'controller', 'firewall', 'auth', 'fdp'].map(k => [k, { o: 0.45, labelO: 0 }]))}
          idf={{ slot: fi(A, 'closer5', 0.4) * fo(A, 'light6', 0.4), slotHi: Math.max(pk(A, 'closer5', 1.6), pk(A, 'limit5', 1.2)) }}
          routes={[
            { id: 'dots', pts: near.dots, dots: 1, w: 4.4, p: run(A, 'close3', 0.5), o: fo(A, 'counts3', 0.35) },
            { id: 'near', pts: near.route, p: np, hi: pk(A, 'counts3', 1.5), o: fo(A, 'farthest4', 0.25) },
            { id: 'long', pts: 'long', p: longIn, warnFrom: 0.75, blinkWarn: blink, hi: pk(A, 'twenty4', 1.2), wave: wv },
          ]}
          linkLight={{ o: fi(A, 'light6', 0.3), state: A.on('come6') ? 'blink' : 'on', warn: 0 }}
        >
          <OnPill x={near.tag[0]} y={near.tag[1] + 7} text="looks close" anchor="middle" s={P ? 19 : 20} o={fi(A, 'close3', 0.3, 0.3) * fo(A, 'counts3', 0.3)} />
          {fi(A, 'farthest4', 0.4) * fo(A, 'closer5', 0.4) > 0.001 && <rect x={L7.x0 - 3} y={G.roomY[0] - 3} width={L7.x1 - L7.x0 + 6} height={G.roomY[1] - G.roomY[0] + 6} rx="6" fill="none" stroke={PRI} strokeWidth="3" strokeDasharray="8 6" strokeDashoffset={-t * 14} opacity={fi(A, 'farthest4', 0.4) * fo(A, 'closer5', 0.4)} />}
          {/* where the 90 m and the 100 m end on the route */}
          {[[0.75, '90 m', fi(A, 'twenty4', 0.3, 1.1), P ? [440, 90, 'middle'] : [672, 155, 'middle']], [100 / 120, '100 m', fi(A, 'hundred6', 0.3), P ? [470, 160, 'end'] : [744, 155, 'middle']]].map(([q, text, k, [x, y, an]]) => {
            const e = pointAlong(G.long, q), side = P && q > 0.8
            return k > 0.001 ? <g key={text} opacity={k}><line x1={side ? e[0] - 13 : e[0]} y1={side ? e[1] : e[1] - 12} x2={side ? e[0] + 13 : e[0]} y2={side ? e[1] : e[1] + (P ? 12 : 26)} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" /><OnPill x={x} y={y} text={text} anchor={an} s={P ? 19 : 20} w={800} /></g> : null
          })}
          {/* frames that don't arrive */}
          {fi(A, 'lost6', 0.2) > 0.001 && !A.reduced && [0, 1, 2].map(i => { const q = (t * 0.3 + i / 3) % 1, die = i === 1 ? 0.86 : i === 2 ? 0.93 : 1, e = pointAlong(G.long, q); return q < die ? <Dot key={i} at={e} r={5} o={clamp(q * 10) * clamp((die - q) * 14) * fi(A, 'lost6', 0.3)} c={q > 0.75 ? WARN : PRI} /> : null })}
        </Building>
      )}
      <LaneChip text={DOCK} hi={pk(A, 'room0', 1.5)} />
      {/* the lower lane: the route tag, then 120 > 90 */}
      <TLine x={P ? 36 : 60} y={ty} text="count the route" p={tp(A, 'counts3', 'count the route')} o={fo(A, 'twenty4', 0.15)} s={P ? 19 : 22} w={800} />
      <TLine x={P ? 36 : 60} y={ty} text="120 m > 90 m" p={tp(A, 'twenty4', '120 m > 90 m', 0.15)} o={P ? fo(A, 'fiber5', 0.2) : fo(A, 'limit5', 0.3)} s={P ? 19 : 22} w={800} hi={pk(A, 'twenty4', 1.4)} />
      {offers.map((k, i) => (
        <g key={k}>
          <Pill x={listX[i]} y={listY[i] + 10 * (1 - pop(A, k))} text={LIMIT_CARD[i]} anchor={P ? 'start' : 'middle'} s={P ? 19 : 20} o={fi(A, k, 0.25) * offO[i] * (i < 2 ? mix(1, 0.82, i ? x2 : x1) : 1)}
            hi={Math.max(pk(A, k, 1.1), pk(A, 'which4', 0.8, i * 0.45), i === 1 ? pk(A, 'longer5', 1.1) : 0, i === 2 ? pk(A, 'closet5', 1.6) : 0)} strike={i === 0 ? x1 : i === 1 ? x2 : 0} check={i === 2 ? fi(A, 'closet5', 0.2) : 0} />
          {i < 2 && <TLine x={P ? 208 : listX[i]} y={P ? listY[i] + 7 : 485} text={why[i][1]} p={tp(A, why[i][0], why[i][1], 0.2)} o={offO[i]} anchor={P ? 'start' : 'middle'} s={P ? 19 : 20} w={700} />}
        </g>
      ))}
      <TLine x={wLine[0]} y={wLine[1]} text={fa} p={tp(A, 'fiber5', fa, 0.1)} o={P ? fo(A, 'copper5', 0.15) : txt5} s={P ? 19 : 20} />
      {fi(A, 'reach5', 0.2) > 0.001 && <g opacity={P ? fo(A, 'copper5', 0.15) : txt5}><OkDot x={wLine[0] + fw + 14} y={wLine[1] - 7} r={11} o={fi(A, 'reach5', 0.2)} /><TLine x={wLine[0] + fw + 32} y={wLine[1]} text="reaches" p={tp(A, 'reach5', 'reaches')} s={P ? 19 : 20} w={800} /></g>}
      <TLine x={P ? 36 : wLine[0] + fw + 126} y={wLine[1]} text={fb} p={tp(A, 'copper5', fb, P ? 0.15 : 0)} o={txt5} s={P ? 19 : 20} w={800} />
      <TLine x={wLine[0]} y={wLine[1]} text="limit first, then products" p={fi(A, 'order5', 0.2, 0.1)} o={fi(A, 'order5', 0.2, 0.1) * fo(A, 'light6', 0.3)} s={P ? 19 : 22} w={800} />
      <Pill x={P ? 36 : 60} y={P ? 526 : 462} anchor="start" text="lost frames" tone="warn" o={fi(A, 'lost6', 0.25)} hi={pk(A, 'lost6', 1)} s={P ? 19 : 20} />
      <Pill x={P ? 200 : 240} y={P ? 526 : 462} anchor="start" text="slower speed" tone="warn" o={fi(A, 'drops6', 0.25)} hi={pk(A, 'drops6', 1)} s={P ? 19 : 20} />
      <TLine x={P ? 36 : 60} y={P ? 576 : 508} text="light = a signal" p={tp(A, 'signal6k2', 'light = a signal')} s={P ? 19 : 22} w={800} />
      <TLine x={P ? 36 : 238} y={P ? 604 : 508} text={P ? 'not a good cable' : 'not a good cable'} p={tp(A, 'cable6', 'not a good cable')} s={P ? 19 : 22} w={800} hi={pk(A, 'cable6', 1)} />
      <OrderTracker P={P} teaching={0} laneO={0} />
    </g>
  )
}

// ====================================================================================================================
// 8 · idf — The floor closet: the IDF (floor-closet)
// ====================================================================================================================
const ALL_SLOTS = ['demarc', 'core', 'controller', 'firewall', 'auth', 'fdp']
// FloorStack: a taller building (four floors, the MDF at the bottom, a closet per floor on one shaft) and one very long floor
function FloorStack({ A, P }) {
  const X = P ? [120, 380] : [110, 390], Y = P ? [86, 336] : [100, 420], h = (Y[1] - Y[0]) / 4
  const sx = P ? [336, 352] : [328, 346], bw = P ? 56 : 62, bh = P ? 40 : 46
  const o = fi(A, 'taller3', 0.35, 0.3), t = T0(A)
  const fy = i => Y[1] - h * (i + 1) // floor i's top (0 = ground)
  const cx = sx[0] - 8 - bw / 2, cyOf = i => fy(i) + h / 2 + 3
  const climb = run(A, 'climbs3', 1.1), mid = (sx[0] + sx[1]) / 2
  const bbPts = [[mid, cyOf(0)], [mid, cyOf(3)]]
  // the long floor: one closet a quarter of the way along, then a second one for the far half
  const L = P ? [30, 510, 402, 486] : [470, 916, 226, 326], ly = L[2] + (P ? 38 : 44), q = (L[1] - L[0]) / 4
  const cs = [L[0] + q, L[0] + 3 * q], reach = q - (P ? 20 : 24)
  const lo = fi(A, 'long3', 0.3), two = pop(A, 'two3'), cover = run(A, 'two3', 0.6, 0.25), near = run(A, 'long3', 0.6, 0.5)
  const box = (x, y, k, hi = 0, text = 'IDF') => (k > 0.001 ? (
    <g opacity={clamp(k * 2)} data-obj="closet">
      {glowR(x - bw / 2, y - bh / 2, bw, bh, hi, 4)}
      <rect x={x - bw / 2} y={y - bh / 2 + 10 * (1 - k)} width={bw} height={bh} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <Txt x={x} y={y + 7 + 10 * (1 - k)} s={P ? 19 : 20} w={800}>{text}</Txt>
    </g>
  ) : null)
  if (!(o > 0.001)) return null
  return (
    <g opacity={o}>
      <rect x={X[0]} y={Y[0]} width={X[1] - X[0]} height={Y[1] - Y[0]} fill={tint(SEC, 4)} stroke={PRI} strokeWidth="3" />
      {[1, 2, 3].map(i => <line key={i} x1={X[0]} y1={fy(i - 1)} x2={X[1]} y2={fy(i - 1)} stroke={SEC} strokeWidth="5" opacity="0.6" />)}
      {[0, 1, 2, 3].flatMap(i => (P ? [142, 178, 214] : [130, 166, 202]).map(x => <rect key={`${i}-${x}`} x={x} y={cyOf(i) - 14} width={P ? 20 : 24} height="26" rx="2" fill="none" stroke={SEC} strokeWidth="1.8" opacity="0.55" />))}
      {glowR(sx[0], Y[0] + 6, sx[1] - sx[0], Y[1] - Y[0] - 12, pk(A, 'climbs3', 2), 3)}
      <rect x={sx[0]} y={Y[0]} width={sx[1] - sx[0]} height={Y[1] - Y[0]} fill={BG} stroke={SEC} strokeWidth="1.8" strokeDasharray="5 5" />
      <line x1={X[0] - 16} y1={Y[1]} x2={X[1] + 16} y2={Y[1]} stroke={PRI} strokeWidth="4" strokeLinecap="round" />
      {climb > 0.001 && <path d={dOf(partialPts(bbPts, climb))} fill="none" stroke={PRI} strokeWidth="5" strokeLinecap="round" />}
      {[0, 1, 2, 3].map(i => { const k = clamp(climb * 3.4 - i * 0.8); return k > 0.001 ? <line key={i} x1={mid} y1={cyOf(i)} x2={mix(mid, cx + bw / 2, k)} y2={cyOf(i)} stroke={PRI} strokeWidth="4" /> : null })}
      {climb > 0.99 && !A.reduced && [0, 0.5].map(d => <Dot key={d} at={pointAlong(bbPts, 1 - ((t * 0.45 + d) % 1))} r={5} />)}
      {box(cx, cyOf(0), 1, 0, 'MDF')}
      {[1, 2, 3].map(i => <g key={i}>{box(cx, cyOf(i), pop(A, 'each3', (i - 1) * 0.35), pk(A, 'each3', 1.2, (i - 1) * 0.35))}</g>)}
      <TLine x={P ? 398 : 408} y={P ? 216 : 160} text="one shaft" p={tp(A, 'climbs3', 'one shaft', 0.5)} s={P ? 19 : 20} w={800} />
      {lo > 0.001 && (
        <g opacity={lo}>
          <TLine x={(L[0] + L[1]) / 2} y={L[2] - 14} text="a very long floor" p={tp(A, 'long3', 'a very long floor')} anchor="middle" s={P ? 19 : 20} w={700} />
          <rect x={L[0]} y={L[2]} width={L[1] - L[0]} height={L[3] - L[2]} fill={tint(SEC, 4)} stroke={PRI} strokeWidth="3" />
          {cs.map((c, i) => {
            const k = i ? cover : near
            return (
              <g key={i}>
                {[-1, 1].map(d => <g key={d}>
                  <WallJack x={c + d * reach} y={ly} s={P ? 0.7 : 0.9} o={i ? mix(0.45, 1, k) : 1} hi={k > 0.98 ? pk(A, i ? 'two3' : 'long3', 1.2, 0.8) : 0} />
                  <KArrow x1={c + d * (bw / 2 + 3)} y1={ly} x2={c + d * (reach - (P ? 12 : 17))} y2={ly} p={k} />
                </g>)}
                {box(c, ly, i ? two : pop(A, 'long3', 0.25), i ? pk(A, 'two3', 1.2) : 0)}
                <TLine x={c} y={L[3] - (P ? 8 : 10)} text="≤ 90 m each way" p={tp(A, i ? 'two3' : 'long3', '≤ 90 m each way', 0.5)} anchor="middle" s={P ? 19 : 20} w={700} halo={false} />
              </g>
            )
          })}
        </g>
      )}
    </g>
  )
}
function FloorCloset({ A, P }) {
  const G = buildingGeo(P), t = T0(A), I = G.idf.box, M = G.mdf.box
  const bo = fo(A, 'taller3', 0.35)
  const side = ['patch0', 'access0', 'backbone0'].map(k => fi(A, k, 0.3) * fo(A, 'second1', 0.3))
  const sideOn = fi(A, 'access0', 0.3) * fo(A, 'second1', 0.3)
  const named = A.on('idf21')
  const runO = fi(A, 'every1', 0.2)
  const runHi = pk(A, 'distances3', 2.2)
  // the chain MDF → closet → desk
  const ck = fi(A, 'between0k2', 0.2) * fo(A, 'smaller0', 0.3), cx = (I[0] + I[2]) / 2
  const chain = P ? [[[306, M[1] - 2], [306, 268]], [[304, 250], [331, 250]]] : [[[486, M[1] - 2], [486, I[3] - 12]], [[I[2] - 2, 214], [524, 214]]]
  const cq = run(A, 'between0k2', 0.9)
  // the two equal arrows
  const ao = fi(A, 'middle1', 0.2) * fo(A, 'every1', 0.25), ap = run(A, 'middle1', 0.8), ay = P ? 114 : 108, ends = [G.rooms[0].cx, G.rooms[7].cx]
  // the lower lane
  const LY = P ? 532 : 470, X = P ? 36 : 60, fs = P ? 19 : 22
  const full = 'intermediate distribution frame'
  const ans = fi(A, 'answers1', 0.25), dockO = fo(A, 'trap2', 0.3)
  const dockX = P ? mix(40, 90, run(A, 'answers1', 0.5)) : 40, dw = 146
  const judge = [['bigger2', 'bigger?'], ['colder2', 'colder?'], ['lock2', 'locked?']], jx = P ? [86, 200, 314] : [300, 430, 560], jy = P ? 574 : 463
  const trapO = fo(A, 'many3', 0.25)
  return (
    <g>
      <Building
        P={P} t={A.t} reduced={A.reduced} o={bo}
        floors={{ f2: { hi: Math.max(pk(A, 'floor0', 1.8), pk(A, 'second1', 1.8), pk(A, 'one2', 1.8)) } }}
        rooms={{ o: G.rooms.map((_, i) => (i > 3 ? mix(1, 0.3, sideOn) : 1)), hi: G.rooms.map((_, i) => ((i === 0 || i === 7) ? Math.max(0.8 * pk(A, 'longest1', 1.6)) : 0)), jackHi: G.rooms.map((_, i) => Math.max(pk(A, 'every1', 0.9, 0.35 + i * 0.09), pk(A, 'sixty1', 1.2), i === 4 ? pk(A, 'between0k2', 0.9, 0.7) : 0)) }}
        mdf={{ label: 'MDF', fullO: 0, hi: Math.max(pk(A, 'smaller0', 1.6), pk(A, 'core2', 1.4), pk(A, 'one3', 1.4)) }}
        slots={Object.fromEntries(ALL_SLOTS.map(k => [k, { o: k === 'demarc' || k === 'core' ? mix(0.45, 1, fi(A, 'core2', 0.3)) : 0.45, labelO: k === 'demarc' || k === 'core' ? fi(A, 'core2', 0.3) : 0, hi: k === 'demarc' ? pk(A, 'core2', 1.8, 0) : k === 'core' ? Math.max(pk(A, 'core2', 1.8, 0.2)) : 0 }]))}
        idf={{
          slot: fo(A, 'idf0', 0.3, 0.7), o: fi(A, 'idf0', 0.15), p: run(A, 'idf0', 0.8, 0.35), hi: Math.max(pk(A, 'smaller0', 1.6), pk(A, 'idf21', 1.2)),
          newSwitch: run(A, 'idf0', 0.5), label: named ? 'IDF-2' : 'IDF', labelO: fi(A, 'idf0', 0.2, 0.7), labelP: named ? mix(0.6, 1, A.p('idf21', 0.3, 0, lin)) : 1,
          gear: [fi(A, 'patch0', 0.3), fi(A, 'access0', 0.3), fi(A, 'backbone0', 0.3)], gearHi: [Math.max(pk(A, 'patch0', 1.2), pk(A, 'access2', 1.8, 0.3)), Math.max(pk(A, 'access0', 1.2), pk(A, 'access2', 1.8)), pk(A, 'backbone0', 1.2)], gearLabels: side, lights: 1,
        }}
        bb={{ o: 1, fiber: 0, p: run(A, 'backbone0', 0.8, 0.1), hi: pk(A, 'backbone0', 1.6) }}
        runs={G.rooms.map((_, i) => ({ p: run(A, 'every1', 0.6, 0.1 + Math.abs(i - 3.5) * 0.08), o: runO * mix(1, 0.4, fi(A, 'trap2', 0.4) * (1 - fi(A, 'distances3', 0.3))), hi: Math.max(runHi, pk(A, 'sixty1', 1.2)), dot: moving(run(A, 'distances3', 1.3, 0.2)) }))}
      >
        {ck > 0.001 && (
          <g opacity={ck}>
            {chain.map((c, i) => <KArrow key={i} x1={c[0][0]} y1={c[0][1]} x2={c[1][0]} y2={c[1][1]} p={clamp(cq * 2 - i)} w={4} />)}
            {!A.reduced && cq > 0.99 && <Dot at={pointAlong([...chain[0], ...chain[1]], (t * 0.6) % 1)} r={5} />}
          </g>
        )}
        {ao > 0.001 && (
          <g opacity={ao}>
            {ends.map((e, i) => <g key={i}>{pk(A, 'longest1', 1.6) > 0.001 && <circle cx={e} cy={ay} r="15" fill={WARN} opacity={0.4 * pk(A, 'longest1', 1.6)} />}<KArrow x1={cx + (i ? 5 : -5)} y1={ay} x2={e} y2={ay} p={ap} w={4} /></g>)}
            <circle cx={cx} cy={ay} r="6" fill={PRI} />
          </g>
        )}
      </Building>
      <FloorStack A={A} P={P} />
      <TLine x={P ? 516 : 840} y={P ? 92 : 470} text="8 rooms, 2 jacks each" p={tp(A, 'every1', '8 rooms, 2 jacks each', 0.2)} o={fo(A, 'trap2', 0.3)} anchor="end" s={P ? 19 : 20} w={700} />
      {/* the dock chip, answered in b1 */}
      <LaneChip text={DOCK} x={dockX} o={dockO} hi={pk(A, 'answers1', 1.4)} />
      <g opacity={dockO}>
        <OkDot x={dockX + dw + 14} y={46} r={12} o={ans} />
        <TLine x={dockX + dw + 34} y={53} text="a closet on the floor" p={tp(A, 'answers1', 'a closet on the floor', 0.15)} s={P ? 19 : 20} w={800} />
      </g>
      {/* lower lane */}
      <TLine x={X} y={LY} text={full} p={tp(A, 'intermediate0', full)} o={fo(A, 'second1', 0.3)} s={fs} w={800} />
      <g opacity={fo(A, 'trap2', 0.2)}>
        <TLine x={X} y={LY} text="every jack < 60 m" p={tp(A, 'sixty1', 'every jack < 60 m')} s={fs} w={800} />
        <OkDot x={X + (P ? 186 : 214)} y={LY - 7} r={11} o={fi(A, 'ninety1', 0.2)} />
        <TLine x={X + (P ? 204 : 234)} y={LY} text="under 90 m" p={tp(A, 'ninety1', 'under 90 m')} s={fs} w={800} />
      </g>
      <g opacity={trapO}>
        <TLine x={X} y={LY} text="don't judge by:" p={tp(A, 'trap2', "don't judge by:", 0.15)} s={fs} w={800} />
        {judge.map(([k, text], i) => <Pill key={k} x={jx[i]} y={jy} text={text} anchor="middle" s={P ? 19 : 20} o={fi(A, k, 0.2) * mix(1, 0.6, fi(A, 'lock2', 0.3, 0.6 + i * 0.3))} hi={pk(A, k, 0.9)} strike={fi(A, 'lock2', 0.25, 0.6 + i * 0.3)} />)}
        <g transform={`translate(0 ${12 * (1 - pop(A, 'holds2'))})`}><Pill x={P ? 36 : 632} y={P ? 616 : 463} text="ask: what's inside?" anchor="start" s={P ? 19 : 20} o={fi(A, 'holds2', 0.2)} hi={Math.max(pk(A, 'holds2', 1.2), pk(A, 'core2', 1), pk(A, 'access2', 1))} check={fi(A, 'holds2', 0.2, 0.2)} /></g>
      </g>
      <TLine x={X} y={LY} text="as many IDFs as needed" p={tp(A, 'many3', 'as many IDFs as needed', 0.15)} s={fs} w={800} hi={pk(A, 'distances3', 1.4)} />
      <TLine x={X + (P ? 232 : 266)} y={LY} text="· 1 MDF" p={tp(A, 'one3', '· 1 MDF')} s={fs} w={800} />
      <OrderTracker P={P} fill={[A.p('line3', 0.4, 0, lin)]} teaching={0} laneO={P ? fi(A, 'trap2', 0.3, 0.3) * (1 - fi(A, 'line3', 0.2)) : 1} pPillO={fi(A, 'line3', 0.2)} pulse={[pk(A, 'line3', 1.4)]} />
    </g>
  )
}

// ====================================================================================================================
// 9 · backbone — Why the backbone is fiber (backbone-fiber)
// ====================================================================================================================
// the ground sign: three shorter and shorter lines
const GroundSign = ({ x, y, from, o = 1, hi = 0 }) => (o > 0.001 ? (
  <g opacity={o} data-obj="ground sign">
    {hi > 0.001 && <circle cx={x} cy={y + 9} r="26" fill={WARN} opacity={0.3 * hi} />}
    <g stroke={PRI} strokeWidth="3" strokeLinecap="round">
      <line x1={x} y1={from ?? y - 12} x2={x} y2={y} />
      {[17, 11, 5].map((w, i) => <line key={w} x1={x - w} y1={y + i * 8} x2={x + w} y2={y + i * 8} />)}
    </g>
  </g>
) : null)
// how high one floor's ground sits: a column filled to `level` (0..1); over = the part above the other floor, in amber
const GroundLevel = ({ x, base, h, level, over = 0, o = 1, hi = 0 }) => (o > 0.001 ? (
  <g opacity={o} data-obj="ground level">
    {glowR(x - 11, base - h, 22, h, hi, 4)}
    <rect x={x - 11} y={base - h} width="22" height={h} rx="4" fill={BG} stroke={PRI} strokeWidth="2.4" />
    <rect x={x - 7} y={base - 4 - (h - 8) * level} width="14" height={(h - 8) * level} fill={PRI} opacity="0.75" />
    {over > 0.001 && <rect x={x - 7} y={base - 4 - (h - 8) * (level + over)} width="14" height={(h - 8) * over} fill={WARN} />}
  </g>
) : null)
// TwoClosets: the two closets close up, one copper and one fiber cable between them
function TwoClosets({ A, P, o }) {
  if (!(o > 0.001)) return null
  const t = T0(A)
  const B = P ? [[60, 90, 420, 60], [60, 420, 420, 60]] : [[70, 140, 160, 200], [730, 140, 160, 200]]
  // a point on a cable: k 0..1 from IDF-2 to the MDF, d = sideways offset
  const cu = (k, d = 0) => (P ? [170 + d, mix(150, 420, k)] : [mix(230, 730, k), 200 + d])
  const fb = (k, d = 0) => (P ? [370 + d, mix(150, 420, k)] : [mix(230, 730, k), 290 + d])
  const drawn = run(A, 'electricity2', 0.7, 0.45)
  const half = fo(A, 'half3', 0.35)
  const noise = fi(A, 'noise2', 0.35) * half
  const [n0, n1] = P ? [0.27, 0.73] : [0.3, 0.7]
  const jag = Array.from({ length: 41 }, (_, i) => { const k = i / 40; const e = Math.sin(Math.PI * k); return cu(mix(n0, n1, k), e * 12 * (Math.sin(i * 2.4 + t * 9) * 0.65 + Math.sin(i * 1.37 - t * 13) * 0.45)) })
  const M = P ? [76, 280] : [480, 112]
  const mo = pop(A, 'motor2') * half
  const shield = fi(A, 'shielded3', 0.35), cur = fi(A, 'current3', 0.3) * fo(A, 'glass3', 0.3)
  const cuO = mix(1, 0.18, fi(A, 'glass3', 0.4))
  const G1 = P ? [450, 112] : [150, 372], G2 = P ? [450, 442] : [810, 372]
  const old = fo(A, 'two4', 0.35, 0.3) // the single cables step out for the four strands
  const go = fi(A, 'floors3', 0.3, 0.2) * old
  const lvO = fi(A, 'different3', 0.25) * old, lv = 0.42 * run(A, 'different3', 0.6, 0.15), ov = 0.26 * run(A, 'different3', 0.5, 0.75)
  const LV = P ? [[400, 142, 46], [400, 472, 46]] : [[214, 406, 60], [746, 406, 60]]
  const nc = P ? [382, 312, 98, 76] : [360, 301, 240, 31]
  const light = Math.max(fi(A, 'light2', 0.3), 0)
  return (
    <g opacity={o}>
      {/* the copper cable */}
      <g opacity={cuO * old}>
        {pk(A, 'join3', 1.8) > 0.001 && <path d={dOf([cu(0), cu(1)])} stroke={WARN} strokeWidth="24" fill="none" opacity={0.36 * pk(A, 'join3', 1.8)} />}
        {shield > 0.001 && [-8, 8].map(d => <path key={d} d={dOf([cu(0, d), cu(shield, d)])} stroke={WARN} strokeWidth="3" fill="none" />)}
        {noise < 0.999 && <path d={dOf([cu(0), cu(drawn)])} stroke={PRI} strokeWidth="5" fill="none" strokeLinecap="round" opacity={1 - noise} />}
        {noise > 0.001 && <g opacity={noise} fill="none" stroke={PRI} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><path d={dOf([cu(0), cu(n0)])} /><path d={dOf([cu(n1), cu(1)])} /><path d={dOf(jag)} stroke={WARN} strokeWidth="3.6" /></g>}
        {cur > 0.001 && [0, 1, 2, 3, 4, 5].map(i => { const q = A.reduced ? (i + 0.5) / 6 : (t * 0.16 + i / 6) % 1, d = i % 2 ? 8 : -8; const e = cu(1 - q, d); return <circle key={i} cx={e[0]} cy={e[1]} r="6" fill={WARN} stroke={BG} strokeWidth="1.5" opacity={cur * clamp(q * 14) * clamp((1 - q) * 14)} /> })}
        <TLine x={P ? 188 : 300} y={P ? 190 : 184} text="copper" p={tp(A, 'electricity2', 'copper', 0.7)} anchor={P ? 'start' : 'middle'} s={P ? 19 : 20} w={800} hi={pk(A, 'shielded3', 1.3)} />
      </g>
      {/* the fiber cable */}
      <g opacity={old}>
      {glowR(...(P ? [364, 154, 12, 262] : [234, 284, 492, 12]), Math.max(pk(A, 'light2', 1.6), pk(A, 'glass3', 1.6)), 5)}
      <path d={dOf([fb(0), fb(drawn)])} stroke={PRI} strokeWidth="9" fill="none" /><path d={dOf([fb(0), fb(drawn)])} stroke={BG} strokeWidth="4" fill="none" />
      {drawn > 0.99 && [0, 0.5].map(d => { const q = A.reduced ? 0.3 + d : (t * 0.42 + d) % 1; const e = fb(q); return <g key={d} opacity={mix(0.45, 1, light) * clamp(q * 14) * clamp((1 - q) * 14)}><circle cx={e[0]} cy={e[1]} r="11" fill={PRI} opacity="0.25" /><circle cx={e[0]} cy={e[1]} r="5.5" fill={PRI} /></g> })}
      <TLine x={P ? 388 : 300} y={P ? 190 : 274} text="fiber" p={tp(A, 'electricity2', 'fiber', 1)} anchor={P ? 'start' : 'middle'} s={P ? 19 : 20} w={800} />
      <OkDot x={P ? 400 : 690} y={P ? 285 : 266} r={14} o={fi(A, 'light2', 0.2, 0.5)} />
      {fi(A, 'keep3', 0.3) > 0.001 && <rect x={nc[0]} y={nc[1]} width={nc[2]} height={nc[3]} rx="9" fill={tint(WARN, 12)} stroke={WARN} strokeWidth="2.8" opacity={fi(A, 'keep3', 0.3)} />}
      {P ? <g>{['glass', "doesn't", 'conduct'].map((w, i) => <TLine key={w} x={393} y={334 + i * 23} text={w} p={tp(A, 'glass3', w, i * 0.3)} s={19} w={800} halo={false} />)}</g>
        : <TLine x={480} y={323} text="glass doesn't conduct" p={tp(A, 'glass3', "glass doesn't conduct")} anchor="middle" s={20} w={800} halo={false} />}
      </g>
      <PairHero A={A} P={P} />
      {/* the closets */}
      {B.map(([x, y, w, h], i) => (
        <g key={i} data-obj="closet">
          {glowR(x, y, w, h, pk(A, 'floors3', 1.8, i * 0.3), 6)}
          <rect x={x} y={y} width={w} height={h} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
          <Txt x={P ? x + 16 : x + w / 2} y={P ? y + 37 : y + 30} s={P ? 19 : 20} w={800} anchor={P ? 'start' : 'middle'}>{i ? 'MDF' : 'IDF-2'}</Txt>
          {!P && old > 0.001 && <g opacity={old}><RackArt kind={i ? 'core' : 'switch'} x0={x + 16} x1={x + w - 16} y0={y + 48} h={26} art={[x + 24, x + w - 24]} lights={1} t={t} reduced={A.reduced} /></g>}
          {!P && old < 0.999 && <g opacity={1 - old}><RackArt kind="fpanel" x0={x + 16} x1={x + w - 16} y0={y + 47} h={26} art={[x + 24, x + w - 24]} /></g>}
          {!P && <RackArt kind="fpanel" x0={x + 16} x1={x + w - 16} y0={y + 137} h={26} art={[x + 24, x + w - 24]} />}
        </g>
      ))}
      {/* the elevator motor and its noise */}
      {mo > 0.001 && (
        <g opacity={clamp(mo)}>
          <g transform={`translate(${M[0]} ${M[1]}) scale(${(P ? 1.6 : 1.9) * mix(0.6, 1, mo)})`}><Glyph kind="motor" c={PRI} /></g>
          {[0, 1, 2].map(i => { const q = A.reduced ? 0.6 : (t * 0.9 + i / 3) % 1, r = mix(P ? 34 : 34, P ? 78 : 74, q); const a0 = P ? -0.42 : Math.PI / 2 - 0.55, a1 = P ? 0.42 : Math.PI / 2 + 0.55; return <path key={i} d={`M ${M[0] + r * Math.cos(a0)} ${M[1] + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${M[0] + r * Math.cos(a1)} ${M[1] + r * Math.sin(a1)}`} fill="none" stroke={WARN} strokeWidth="3" strokeLinecap="round" opacity={fi(A, 'motor2', 0.3, 0.3) * clamp(q * 5) * (1 - q)} /> })}
          {!P && <TLine x={532} y={118} text="elevator motor" p={tp(A, 'motor2', 'elevator motor')} s={20} w={700} />}
        </g>
      )}
      {/* each floor's ground, and the two not quite at the same level */}
      <GroundSign x={G1[0]} y={G1[1]} from={P ? 98 : 340} o={go} hi={Math.max(pk(A, 'floors3', 1.4, 0.3), pk(A, 'ground3', 1.4))} />
      <GroundSign x={G2[0]} y={G2[1]} from={P ? 428 : 340} o={go} hi={Math.max(pk(A, 'floors3', 1.4, 0.6), pk(A, 'ground3', 1.4))} />
      {LV.map(([x, base, h], i) => <GroundLevel key={i} x={x} base={base} h={h} level={lv} over={i ? ov : 0} o={lvO} hi={Math.max(pk(A, 'voltage3', 1.4), pk(A, 'ground3', 1.6))} />)}
      {!P && lvO > 0.001 && (() => { const y = 402 - 52 * lv, y2 = y - 52 * ov; return <g opacity={lvO} fill="none"><path d={dOf(partialPts([[227, y], [733, y]], run(A, 'different3', 0.6, 0.5)))} stroke={SEC} strokeWidth="2.2" strokeDasharray="6 6" />{ov > 0.02 && <path d={`M 733 ${y2} L 724 ${y2} L 724 ${y}`} stroke={WARN} strokeWidth="3" />}</g> })()}
      {[0, 1].map(i => <TLine key={i} x={P ? 380 : LV[i][0]} y={P ? LV[i][1] - 14 : 427} text="voltage" p={tp(A, 'voltage3', 'voltage')} o={old} anchor={P ? 'end' : 'middle'} s={P ? 19 : 20} w={700} halo={false} />)}
      <TLine x={P ? 270 : 480} y={P ? 250 : 372} text="not quite equal" p={tp(A, 'different3', 'not quite equal', 0.4)} o={old} anchor="middle" s={P ? 19 : 20} w={700} />
      <TLine x={P ? 270 : 480} y={P ? 278 : 404} text="ground difference" p={tp(A, 'ground3', 'ground difference')} o={old} anchor="middle" s={P ? 19 : 20} w={800} hi={P ? 0 : pk(A, 'ground3', 1.6)} />
    </g>
  )
}
// PairHero: the riser close up, with two pairs of fiber strands between the closets
function PairHero({ A, P }) {
  const t = T0(A), o = fi(A, 'two4', 0.3, 0.45)
  if (!(o > 0.001)) return null
  const rst = 1 - A.p('#5', 0.3) // a new beat: both pairs healthy again
  const hop = run(A, 'case4', 0.5, 0.1) * rst, draw = run(A, 'two4', 0.8, 0.5)
  const s1 = fi(A, 'sends4', 0.2), s2 = fi(A, 'receives4', 0.2), named = fo(A, 'case4', 0.2)
  const c = P ? [[152, 180], [330, 358]] : [[187, 215], [276, 304]], [e0, e1] = P ? [152, 418] : [232, 728]
  const at = (q, d) => (P ? [d, mix(e0, e1, q)] : [mix(e0, e1, q), d])
  const both = pk(A, 'glass5', 1.8), fast = A.on('faster5')
  const glow = [Math.max(pk(A, 'two4', 1.4, 0.8), pk(A, 'two4k2', 1.4), pk(A, 'faster5', 1.8), both), Math.max(pk(A, 'two4', 1.4, 1.1), pk(A, 'spare4', 1.4), pk(A, 'case4', 1.2), pk(A, 'faster5', 1.8), both)]
  const S = P ? [100, 158, 338, 254] : [252, 150, 456, 180], ro = fi(A, 'riser4', 0.3)
  const L = P ? [[194, 262], [372, 262]] : [[480, 177], [480, 266]]
  const an = P ? 'start' : 'middle', fs = P ? 19 : 20
  return (
    <g opacity={o} data-obj="fiber pairs">
      {ro > 0.001 && <g opacity={ro}>{glowR(...S, pk(A, 'riser4', 1.8), 6)}<rect x={S[0]} y={S[1]} width={S[2]} height={S[3]} rx="6" fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="8 7" /></g>}
      <TLine x={P ? 254 : 480} y={P ? 188 : 139} text="riser" p={tp(A, 'riser4', 'riser')} anchor="middle" s={fs} w={800} halo={false} />
      {c.map(([d0, d1], j) => {
        const lit = j ? 1 : 1 - 0.55 * hop, live = j ? hop : 1 - hop
        return (
          <g key={j}>
            {P ? glowR(d0 - 5, e0, d1 - d0 + 10, e1 - e0, glow[j], 6) : glowR(e0, d0 - 5, e1 - e0, d1 - d0 + 10, glow[j], 6)}
            {[d0, d1].map((d, i) => {
              const send = i === 0, on = (send ? s1 : s2) * live
              return (
                <g key={i} opacity={lit}>
                  <path d={dOf([at(0, d), at(draw, d)])} stroke={PRI} strokeWidth="9" fill="none" /><path d={dOf([at(0, d), at(draw, d)])} stroke={BG} strokeWidth="4" fill="none" />
                  {on > 0.001 && (A.reduced ? [0.4] : [0, 0.34, 0.67]).map(f => { const q = (t * (fast ? 0.85 : 0.36) + f) % 1, e = at(send ? q : 1 - q, d), rot = (P ? 90 : 0) + (send ? 0 : 180); return <path key={f} d="M 12 0 L -8 -10 L -8 10 Z" transform={`translate(${e[0]} ${e[1]}) rotate(${rot})`} fill={PRI} stroke={BG} strokeWidth="2" opacity={on * clamp(q * 14) * clamp((1 - q) * 14)} /> })}
                </g>
              )
            })}
          </g>
        )
      })}
      <TLine x={P ? 194 : 330} y={P ? 312 : 177} text="one sends" p={tp(A, 'sends4', 'one sends')} o={named} anchor={an} s={fs} w={700} />
      <TLine x={P ? 194 : 330} y={P ? 338 : 242} text="one receives" p={tp(A, 'receives4', 'one receives')} o={named} anchor={an} s={fs} w={700} />
      <TLine x={mix(L[0][0], L[1][0], hop)} y={mix(L[0][1], L[1][1], hop)} text="link 1" p={tp(A, 'two4k2', 'link 1')} anchor={an} s={fs} w={800} />
      <TLine x={L[1][0]} y={L[1][1]} text="spare" p={tp(A, 'spare4', 'spare')} o={Math.max(fo(A, 'case4', 0.15), 1 - rst)} anchor={an} s={fs} w={800} />
      {hop > 0.001 && <XBadge x={P ? 166 : 480} y={P ? 285 : 201} s={1} o={hop} tone="neutral" />}
    </g>
  )
}
function BackboneFiber({ A, P }) {
  const G = buildingGeo(P), t = T0(A), fs = P ? 19 : 22
  const back = fi(A, 'climbs5', 0.4, 0.3)
  const bo = Math.max(fo(A, 'electricity2', 0.35), back)
  const close = fi(A, 'electricity2', 0.35, 0.3) * fo(A, 'climbs5', 0.35)
  const rowsO = fo(A, 'two4', 0.3)
  const rx = P ? [36, 36, 36] : [60, 360, 590], ry = P ? [528, 558, 588] : [456, 456, 456]
  const rowT = ['distance', 'speed', 'electricity'], rowK = ['distance0', 'speed1', 'electricity2']
  const more = ': noise, ground'
  const bars = fo(A, 'two1', 0.3)
  const bx = P ? 108 : 140, cuX = P ? 230 : 310, fbX = P ? 500 : 640, by = P ? [612, 635] : [479, 506]
  const cuP = run(A, 'longer0', 0.6), fbP = run(A, 'light0', 0.9), bx0 = P ? 36 : 60
  const four = [0, 1].map(d => moving(run(A, 'whole1', 0.75, d * 1.5)))
  const ride = [0, 1].map(d => run(A, 'whole1', 1, 0.7 + d * 1.5))
  const swap = run(A, 'modules1', 0.9, 0.3), modO = fi(A, 'modules1', 0.25)
  const ends = P ? [[358, 279, 1], [421, 372, -1]] : [[545, 238, 1], [664, 324, 1]]
  const flameK = fi(A, 'fire5', 0.2) * (1 - A.p('fire5', 0.7, 0.8)), fl = P ? [184, 322] : [355, 276]
  const riserText = 'riser rated', plenumText = 'plenum: stricter, for air spaces above ceilings'
  const b5 = fi(A, 'multimode5', 0.2)
  return (
    <g>
      <Building
        P={P} t={A.t} reduced={A.reduced} o={bo}
        mdf={{ label: 'MDF', fullO: 0 }}
        slots={Object.fromEntries(ALL_SLOTS.map(k => [k, { o: k === 'fdp' ? 1 : 0.45, labelO: 0, hi: k === 'fdp' ? Math.max(pk(A, 'link0', 1.4, 0.7), pk(A, 'modules1', 1.6)) : 0 }]))}
        idf={{ o: 1, label: 'IDF-2', gear: [1, 1, 1], gearHi: [0, pk(A, 'whole1', 1.6, 0.6), Math.max(pk(A, 'link0', 1.2), pk(A, 'modules1', 1.6))], lights: 1 }}
        riser={{ hi: Math.max(pk(A, 'climbs5', 2), pk(A, 'riser5', 1.4), pk(A, 'fire5', 1.6)) }}
        rooms={{ jackHi: G.rooms.map((_, i) => (i === 1 ? pk(A, 'desk1', 1.6) : 0)) }}
        runs={G.rooms.map((_, i) => ({ p: 1, o: mix(0.4, 1, Math.max(i === 1 ? fi(A, 'desk1', 0.25) : 0, fi(A, 'whole1', 0.25)) * fo(A, 'faster1', 0.4)), hi: Math.max(i === 1 ? pk(A, 'desk1', 1.8) : 0, pk(A, 'whole1', 1.6)), dot: Math.max(i === 1 ? moving(run(A, 'desk1', 1.4, 0.2)) : 0, four[0], four[1]) }))}
        bb={{
          o: 1, p: run(A, 'link0', 0.9), fiber: fi(A, 'fiber0', 0.4), thick: fi(A, 'faster1', 0.4),
          hi: Math.max(pk(A, 'link0', 1.8), pk(A, 'fiber0', 1.4), pk(A, 'faster1', 1.8), pk(A, 'glass1', 2.2), pk(A, 'climbs5', 1.8)),
          pulse: fi(A, 'fiber0', 0.3), pulse2: fi(A, 'fiber1', 0.3), wait: fi(A, 'grow1', 0.3) * fo(A, 'electricity2', 0.3),
        }}
      >
        {ride.map((q, i) => (q > 0.001 && q < 0.999 ? <Dot key={i} at={pointAlong(G.bb, q)} r={9} /> : null))}
        {modO > 0.001 && fo(A, 'electricity2', 0.2) > 0.001 && ends.map(([x, y, d], i) => {
          const old = 1 - clamp(swap * 2), nw = clamp(swap * 2 - 1)
          return (
            <g key={i} opacity={modO}>
              <Optic x={x + d * 34 * (1 - old)} y={y} rot={d > 0 ? 90 : -90} s={P ? 1 : 0.6} o={old} hi={pk(A, 'modules1', 0.6)} />
              <Optic x={x + d * 34 * (1 - nw)} y={y} rot={d > 0 ? 90 : -90} s={P ? 1 : 0.6} o={nw} hi={pk(A, 'modules1', 1.2, 1)} />
            </g>
          )
        })}
        {flameK > 0.001 && <g transform={`translate(${fl[0]} ${fl[1] + 10 * (1 - flameK)}) scale(${(P ? 0.75 : 0.95) * mix(0.4, 1, flameK) * (1 + (A.reduced ? 0 : 0.06 * Math.sin(t * 14)))})`} opacity={clamp(flameK * 1.5)}><Glyph kind="fire24" c={WARN} /></g>}
        {fi(A, 'fire5', 0.2, 1.4) > 0.001 && !A.reduced && [0, 1, 2].map(i => { const q = clamp(A.since('fire5') - 1.3 - i * 0.22); return q > 0 && q < 1 ? <circle key={i} cx={fl[0] + Math.sin(q * 5 + i) * 5} cy={fl[1] - 2 - 26 * q} r={4 + 4 * q} fill="none" stroke={SEC} strokeWidth="2" opacity={1 - q} /> : null })}
        {/* the riser's name */}
        {P && fi(A, 'riser5', 0.2) > 0.001 && <line x1="193" y1="200" x2="204" y2="200" stroke={SEC} strokeWidth="2.4" opacity={fi(A, 'riser5', 0.2)} />}
        {P ? <OnPill x={186} y={206} text={riserText} anchor="end" s={19} w={800} p={tp(A, 'riser5', riserText)} o={fi(A, 'riser5', 0.2)} hi={pk(A, 'riser5', 1.4)} />
          : <TLine x={384} y={82} text={riserText} anchor="middle" s={20} w={800} p={fi(A, 'riser5', 0.2)} o={fi(A, 'riser5', 0.2)} />}
        <TLine x={P ? 270 : 466} y={P ? 87 : 82} text={plenumText} anchor={P ? 'middle' : 'start'} s={P ? 19 : 20} w={800} p={tp(A, 'plenum5', plenumText)} />
        {/* the air spaces above the ceilings */}
        {[G.f2, G.f1].map((f, i) => { const k = Math.max(0.8 * pk(A, 'plenum5', 1.6), pk(A, 'ceilings5', 1.9)); return k > 0.001 ? <rect key={i} x={f.x0 ?? (P ? 24 : 60)} y={f.band[0]} width={P ? 492 : 780} height={f.band[1] - f.band[0]} fill={WARN} opacity={0.34 * k} /> : null })}
      </Building>
      <TwoClosets A={A} P={P} o={close} />
      {/* the three reasons */}
      {rowsO > 0.001 && (
        <g opacity={rowsO}>
          {rowT.map((word, i) => {
            const text = i === 2 ? word + more : word, k = fi(A, 'three0', 0.25, i * 0.2), x = rx[i], y = ry[i]
            const tl = i === 2 ? (tp(A, rowK[i], word) * word.length + tp(A, 'half3', more) * more.length) / text.length : tp(A, rowK[i], word)
            return k > 0.001 ? (
              <g key={text} opacity={k}>
                {i === 1 && pk(A, 'two1', 1.2) > 0.001 && <circle cx={x + 6} cy={y - 7} r="16" fill={WARN} opacity={0.35 * pk(A, 'two1', 1.2)} />}
                <Txt x={x} y={y} s={fs} w={900} anchor="start">{String(i + 1)}</Txt>
                {tl < 0.01 && <line x1={x + 24} y1={y} x2={x + 134} y2={y} stroke={SEC} strokeWidth="2" strokeDasharray="7 6" />}
                <TLine x={x + 24} y={y} text={text} p={tl} s={fs} w={800} />
              </g>
            ) : null
          })}
          <OkDot x={rx[2] + (P ? 278 : 312)} y={ry[2] - 7} r={12} o={fi(A, 'glass3', 0.2)} />
        </g>
      )}
      {/* copper against fiber */}
      {bars > 0.001 && fi(A, 'longer0', 0.2) > 0.001 && (
        <g opacity={bars}>
          <TLine x={bx0} y={by[0] + 6} text="copper" p={tp(A, 'longer0', 'copper')} s={P ? 19 : 20} w={700} />
          <line x1={bx} y1={by[0]} x2={mix(bx, cuX, cuP)} y2={by[0]} stroke={PRI} strokeWidth="6" strokeLinecap="round" />
          {cuP > 0.98 && <line x1={cuX} y1={by[0] - 9} x2={cuX} y2={by[0] + 9} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />}
          <TLine x={cuX + 12} y={by[0] + 6} text="100 m" p={tp(A, 'longer0', '100 m', 0.6)} s={P ? 19 : 20} w={800} />
          {fbP > 0.001 && (
            <g>
              <TLine x={bx0} y={by[1] + (P ? 5 : 4)} text="fiber" p={fi(A, 'light0', 0.15)} o={fi(A, 'light0', 0.15)} s={P ? 19 : 20} w={700} />
              <line x1={bx} y1={by[1]} x2={mix(bx, fbX, fbP)} y2={by[1]} stroke={PRI} strokeWidth="8" /><line x1={bx} y1={by[1]} x2={mix(bx, fbX, fbP)} y2={by[1]} stroke={BG} strokeWidth="3.4" />
              {fbP > 0.98 && <path d={`M ${fbX + (P ? 12 : 16)} ${by[1]} l -11 -7 l 0 14 Z`} fill={PRI} />}
              {!A.reduced && (() => { const q = (t * 0.8) % 1; return fbP > 0.98 ? <Dot at={[mix(bx, fbX, q), by[1]]} r={5} o={clamp(q * 12) * clamp((1 - q) * 12)} /> : null })()}
            </g>
          )}
        </g>
      )}
      <TLine x={P ? 60 : 384} y={P ? 620 : 494} text="new modules, same glass" p={tp(A, 'modules1', 'new modules,') * 0.522 + tp(A, 'glass1', 'same glass') * 0.478} o={fo(A, 'electricity2', 0.2)} s={P ? 19 : 20} w={800} />
      <TLine x={P ? 40 : 60} y={P ? 548 : 480} text="2 pairs, single-mode" p={tp(A, 'two4', '2 pairs, single-mode', 0.4)} o={fo(A, 'multimode5', 0.12)} s={P ? 19 : 22} w={800} />
      {b5 > 0.001 && (
        <g>
          <TLine x={P ? 40 : 60} y={P ? 536 : 468} text="multimode: reaches" p={tp(A, 'multimode5', 'multimode: reaches')} s={P ? 19 : 22} w={700} />
          <OkDot x={P ? 40 + 200 : 60 + 234} y={P ? 529 : 460} r={11} o={fi(A, 'multimode5', 0.2, 0.8)} />
          <TLine x={P ? 40 : 60} y={P ? 562 : 500} text="single-mode: room to grow" p={tp(A, 'singlemode5', 'single-mode: room to grow')} s={P ? 19 : 22} w={800} hi={P ? 0 : pk(A, 'faster5', 1.4)} />
        </g>
      )}
      <OrderTracker P={P} fill={[1, A.p('line5', 0.3, 0, lin)]} teaching={1} pulse={[0, Math.max(pk(A, 'two0', 1.6), pk(A, 'line5', 1))]} pPillO={P ? Math.max(fi(A, 'two0', 0.25) * fo(A, 'two0', 0.3, 2.5), fi(A, 'line5', 0.2)) : 0} />
    </g>
  )
}

// ====================================================================================================================
// 10 · post — The post office (post-office): PostTown above, NetRow below, the same shape twice
// ====================================================================================================================
const postGeo = P => (P
  ? { mx: 90, bx: 270, hx: [376, 416, 456, 496], ground: 212, label: 236, mw: 100, mh: 78, bw: 72, bh: 56, roadY: 212, lane: 262, ny: 400, mdf: [34, 360, 146, 444], idf: [218, 360, 322, 444], jy: 400, js: 0.72, wire: [423, 428, 433, 438], pair: [392, 412], in0: 6, hs: 1.45, edge: 24 }
  : { mx: 150, bx: 480, hx: [680, 747, 813, 880], ground: 218, label: 244, mw: 134, mh: 92, bw: 84, bh: 66, roadY: 218, lane: 270, ny: 350, mdf: [85, 312, 215, 398], idf: [425, 312, 535, 398], jy: 350, js: 1, wire: [372, 378, 384, 390], pair: [345, 368], in0: 30, hs: 2, edge: 40 })
const postWire = (G, i) => [[G.idf[2], G.wire[i]], [G.hx[i], G.wire[i]], [G.hx[i], G.jy + 11 * G.js]]
const postHub = G => [(G.idf[0] + G.idf[2]) / 2, G.pair[1]]
const postBB = (G, j = 0) => [[G.idf[0], G.pair[j]], [G.mdf[2], G.pair[j]]]
const Envelope = ({ at, s = 0.8, o = 1 }) => (at && o > 0.001 ? <StoryGlyph kind="envelope" x={at[0]} y={at[1]} s={s} o={o} /> : null)
// a post office: walls, a roof, an envelope sign; k grows it out of the ground
function PostHouse({ x, base, w, h, k, hi = 0, sign = 0.8, amber = 0, door = 0, dock = 0, dockHi = 0 }) {
  if (!(k > 0.001)) return null
  const hh = h * clamp(k), y = base - hh, roof = 16 * clamp(k)
  return (
    <g opacity={clamp(k * 2)} data-obj="post office">
      {glowR(x - w / 2, y - roof, w, hh + roof, hi, 6)}
      <path d={`M ${x - w / 2} ${base} L ${x - w / 2} ${y} L ${x} ${y - roof} L ${x + w / 2} ${y} L ${x + w / 2} ${base} Z`} fill={SURF} stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" />
      {k > 0.7 && <Envelope at={[x, y + 22]} s={sign} o={clamp((k - 0.7) * 4)} />}
      {door > 0 && k > 0.7 && <rect x={x - 9} y={base - 24} width="18" height="24" rx="2" fill="none" stroke={SEC} strokeWidth="2" />}
      {dock > 0.001 && <g opacity={dock}>{glowR(x - w / 2 - 7, base - 34, 24, 32, dockHi, 3)}<rect x={x - w / 2 - 7} y={base - 34} width="24" height="32" rx="2" fill={BG} stroke={PRI} strokeWidth="2.6" />{[0, 1, 2].map(i => <line key={i} x1={x - w / 2 - 3} y1={base - 27 + i * 8} x2={x - w / 2 + 13} y2={base - 27 + i * 8} stroke={SEC} strokeWidth="2" />)}</g>}
      {amber > 0.001 && <path d={`M ${x - w / 2 - 8} ${base + 4} L ${x - w / 2 - 8} ${y - 6} L ${x} ${y - roof - 10} L ${x + w / 2 + 8} ${y - 6} L ${x + w / 2 + 8} ${base + 4} Z`} fill="none" stroke={WARN} strokeWidth="3.4" strokeDasharray="9 6" strokeLinejoin="round" opacity={amber} />}
    </g>
  )
}
const Truck = ({ x, y, s = 1, left = 1, o = 1, load = 0 }) => (o > 0.001 ? (
  <g opacity={o}>
    <g transform={`translate(${x} ${y}) scale(${left ? -s : s} ${s})`}><ShopGlyph kind="truck" /></g>
    {load > 0 && Array.from({ length: load }, (_, i) => <Envelope key={i} at={[x + (left ? 1 : -1) * 8 * s + ((i % 2) * 2 - 1) * 5 * s, y - (4 - 7 * (i > 1 ? 0 : 1)) * s - 3 * s]} s={0.22 * s} />)}
  </g>
) : null)
function PostTown({ A, P, G, o }) {
  if (!(o > 0.001)) return null
  const t = T0(A), pin = A.b >= 5
  const wall = G.mx - G.mw / 2, by = G.ground - 18
  const dk = fi(A, 'dock0', 0.3)
  const road = [[G.bx - G.bw / 2, G.roadY], [G.mx + G.mw / 2, G.roadY]], ty = G.roadY - 15 * (P ? 1 : 1.3)
  // the truck: out on «truck», back, then loaded on «one road»
  const d1 = run(A, 'truck1', 1.1, 0.15), back = run(A, 'backbone1', 0.8, -0.95), d2 = run(A, 'one1k2', 1, 0.75)
  const cyc = A.reduced ? 0.4 : (t * 0.22) % 1
  const loop = pin ? (cyc < 0.45 ? easeInOut(cyc / 0.45) : cyc < 0.55 ? 1 : cyc < 0.95 ? 1 - easeInOut((cyc - 0.55) / 0.4) : 0) : null
  const pos = loop ?? (d1 - back + d2), left = pin ? cyc < 0.55 : !(back > 0.02 && d2 < 0.001)
  const tx0 = road[0][0] - (P ? 20 : 30), tx1 = road[1][0] + (P ? 20 : 30)
  const loadK = A.p('one1k2', 0.6, 0.05)
  const walkP = i => run(A, 'walk1', 0.55, i * 0.22)
  const wy = G.ground + (P ? 8 : 10)
  const walk = i => [[G.bx + G.bw / 2 + (P ? 6 : 10), wy], [G.hx[i], wy]]
  // the branch sorting on its own: house 1 → branch → house 2
  const al = [...revPts(walk(0)), [G.bx, wy - 32], ...walk(1)], as = A.since('alone2')
  const aq = Number.isFinite(as) && as >= 0 && !A.reduced ? (as / 2.2) % 1 : 0
  const step = Number.isFinite(A.since('walk1')) && !A.reduced ? (t * 0.4) % 1 : 0
  return (
    <g opacity={o}>
      {/* the first envelope, then mail riding in from outside */}
      {(() => { const q = run(A, 'post0', 0.8), k = fi(A, 'post0', 0.2) * fo(A, 'sorting0', 0.3); return k > 0.001 ? <Envelope at={[mix(G.edge + 20, G.mx, q), by - 26 + 14 * Math.sin(q * Math.PI) * -1]} s={1.3} o={k} /> : null })()}
      {fi(A, 'outside0', 0.2) > 0.001 && [0, 1].map(i => { const q = A.reduced ? 0.4 + i * 0.4 : (t * 0.5 + i / 2) % 1; return <Envelope key={i} at={[mix(G.edge, wall - 4, q), by]} s={P ? 0.55 : 0.75} o={clamp(q * 6) * clamp((1 - q) * 5) * fi(A, 'outside0', 0.3) * (P ? 0 : 1)} /> })}
      {P && fi(A, 'outside0', 0.2) > 0.001 && [0, 1].map(i => { const q = A.reduced ? 0.4 + i * 0.4 : (t * 0.5 + i / 2) % 1; return <Envelope key={i} at={[24, mix(by - 80, by - 4, q)]} s={0.55} o={clamp(q * 6) * clamp((1 - q) * 5) * fi(A, 'outside0', 0.3)} /> })}
      {/* the road and the walks */}
      {fi(A, 'truck1', 0.2) > 0.001 && (
        <g opacity={fi(A, 'truck1', 0.25)}>
          {glowR(road[1][0], G.roadY - 5, road[0][0] - road[1][0], 14, Math.max(pk(A, 'backbone1', 1.8), pk(A, 'one1k2', 1.4), pk(A, 'backbone5', 1.6)), 4)}
          <rect x={road[1][0]} y={G.roadY - 3} width={road[0][0] - road[1][0]} height="10" rx="2" fill={tint(SEC, 34)} />
          <line x1={road[1][0] + 8} y1={G.roadY + 2} x2={road[0][0] - 6} y2={G.roadY + 2} stroke={BG} strokeWidth="2" strokeDasharray="9 8" />
        </g>
      )}
      {G.hx.map((x, i) => {
        const k = walkP(i)
        return k > 0.001 ? (
          <g key={i}>
            <path d={dOf(partialPts(walk(i), k))} fill="none" stroke={PRI} strokeWidth="2.6" strokeDasharray="1 7" strokeLinecap="round" opacity={i === 3 || k < 0.99 ? 0.9 : 0} />
            <StoryGlyph kind="house" x={x} y={G.ground - 10 * G.hs} s={G.hs * mix(0.6, 1, clamp(k * 1.4))} o={clamp(k * 1.6)} />
          </g>
        ) : null
      })}
      {step > 0 && A.b < 2 && <Envelope at={pointAlong(walk(3), step)} s={P ? 0.5 : 0.7} o={clamp(step * 8) * clamp((1 - step) * 8) * fi(A, 'horizontal1', 0.3)} />}
      <PostHouse x={G.mx} base={G.ground} w={G.mw} h={G.mh} k={pop(A, 'sorting0')} hi={Math.max(pk(A, 'mdf0', 1.4), pk(A, 'main5', 1.6))} sign={P ? 0.8 : 1} door={1} dock={dk} dockHi={Math.max(pk(A, 'dock0', 1.8), pk(A, 'demarc0', 1.4), pk(A, 'demarc5', 1.6))} />
      <PostHouse x={G.bx} base={G.ground} w={G.bw} h={G.bh} k={pop(A, 'branch0')} hi={Math.max(pk(A, 'idf0', 1.2), pk(A, 'idf5', 1.6))} sign={P ? 0.7 : 0.8} amber={fi(A, 'breaks2', 0.3) * fo(A, 'same2', 0.3)} />
      <TLine x={G.mx} y={G.label} text="main office" p={tp(A, 'sorting0', 'main office', 0.2)} anchor="middle" s={P ? 19 : 20} w={800} />
      <TLine x={G.bx} y={G.label} text="branch" p={tp(A, 'branch0', 'branch', 0.2)} anchor="middle" s={P ? 19 : 20} w={800} />
      {fi(A, 'truck1', 0.2) > 0.001 && <Truck x={mix(tx0, tx1, clamp(pos))} y={ty} s={P ? 1 : 1.3} left={left ? 1 : 0} o={fi(A, 'truck1', 0.25)} load={pin ? (cyc < 0.5 ? 4 : 0) : d2 > 0.001 || loadK > 0.95 ? 4 : 0} />}
      {loadK > 0.001 && loadK < 0.95 && [0, 1, 2, 3].map(i => <Envelope key={i} at={lerpP([G.bx - 24 + i * 16, G.ground - (P ? 74 : 92)], [tx0, ty - 4], clamp(loadK * 1.5 - i * 0.12))} s={0.5} />)}
      {aq > 0 && fo(A, 'same2', 0.3) > 0.001 && <Envelope at={pointAlong(al, aq)} s={P ? 0.55 : 0.75} o={fo(A, 'same2', 0.3)} />}
      <TagPill x={G.bx} y={P ? 88 : 98} text="the comparison stops here" anchor="middle" warn={1} o={fi(A, 'breaks2', 0.25) * fo(A, 'same2', 0.3)} />
    </g>
  )
}
function PostOffice({ A, P }) {
  const G = postGeo(P), t = T0(A), pin = A.b >= 5, pinK = A.p('#5', 0.5)
  const S = P ? 19 : 20
  const town = mix(1, 0.3, fi(A, 'same2', 0.4) * (1 - pinK))
  const on = (k, d) => fi(A, k, d ?? 0.3)
  const M = G.mdf, I = G.idf, hub = postHub(G)
  // what is broken, and when
  const broken = fi(A, 'breaks3', 0.25) * fo(A, 'lab4', 0.3)
  const hop = run(A, 'cords3', 0.6, 0.25) * fo(A, 'lab4', 0.3)
  const back = fi(A, 'cords3', 0.3, 0.95)
  const cutK = fi(A, 'cut3', 0.3) * fo(A, 'protect3', 0.3)
  const lost = Math.max(broken * (1 - back), cutK)
  const far = mix(1, 0.32, lost)
  const pair2 = fi(A, 'breaks3', 0.3), cond = run(A, 'protect3', 0.6, 0.1)
  const bbP = run(A, 'backbone1', 0.7)
  const jackHi = i => Math.max(pk(A, 'horizontal1', 1.4, i * 0.12), i < 2 ? Math.max(pk(A, 'staff2', 1.6), pk(A, 'ten4', 1.6)) : 0, i === 3 ? pk(A, 'exam2', 1.6) : 0)
  const w01 = [...revPts(postWire(G, 0)), hub, ...postWire(G, 1)]
  const loopOn = (fi(A, 'talk2', 0.2) * fo(A, 'exam2', 0.2)) + (fi(A, 'breaks3', 0.4) * fo(A, 'cords3', 0.3)) + pinK
  const down = [...revPts(postWire(G, 0)), hub, ...postBB(G)], up = [...revPts(postBB(G)), hub, ...postWire(G, 3)]
  const tags = Math.max(fo(A, 'breaks3', 0.3), fi(A, 'ten4', 0.3) * fo(A, 'sends4', 0.3))
  const pcK = fi(A, 'floor2pc4', 0.35)
  // the lab's DHCP request and its answer
  const wordY = P ? 346 : 304, wordX = x => clamp(x, P ? 96 : 150, P ? 440 : 760)
  const reqIn = run(A, 'dhcp4', 2.4, 0.2), reqDown = run(A, 'down4', 0.9, 0.1)
  const reqAt = reqDown > 0.001 ? lerpP(hub, [M[2] - (P ? 40 : 55), G.pair[0]], reqDown) : pointAlong([[G.hx[0], G.jy + 11 * G.js], [G.hx[0], G.wire[0]], [I[2], G.wire[0]], hub], reqIn)
  const ans = run(A, 'sends4', 1, 0.15)
  const ansPts = [[M[2] - 20, G.pair[0]], [I[0], G.pair[0]], hub, [I[2], G.wire[0]], [G.hx[0], G.wire[0]]]
  const chips = [['servers3', 'servers', P ? 36 : 60], ['internet3', 'internet', P ? 160 : 196], ['every3', 'other VLANs', P ? 290 : 340]]
  const chipO = fo(A, 'cords3', 0.4, 0.9)
  const cordX = P ? 14 : 26
  const pairLine = (j, k, c, dash, o) => (k > 0.001 ? (
    <g opacity={o}>
      <line x1={I[0] - cordX} y1={G.pair[j]} x2={mix(I[0] - cordX, M[2] + cordX, k)} y2={G.pair[j]} stroke={c} strokeWidth="8" strokeDasharray={dash} />
      <line x1={I[0] - cordX} y1={G.pair[j]} x2={mix(I[0] - cordX, M[2] + cordX, k)} y2={G.pair[j]} stroke={BG} strokeWidth="3.4" />
    </g>
  ) : null)
  const cordTo = mix(G.pair[0], G.pair[1], hop)
  const live = hop > 0.5 ? 1 : 0
  const bx = (I[0] + M[2]) / 2
  return (
    <g>
      {/* the two lanes, from the first frame */}
      <line x1={G.edge} y1={G.ground} x2={P ? 516 : 920} y2={G.ground} stroke={SEC} strokeWidth="2" opacity={0.7 * town} />
      <line x1={G.edge} y1={P ? 300 : 274} x2={P ? 516 : 920} y2={P ? 300 : 274} stroke={SEC} strokeWidth="1.8" strokeDasharray="4 8" opacity="0.6" />
      <PostTown A={A} P={P} G={G} o={town} />
      {/* same thing, twice: the dashed links */}
      {[[G.mx, 'mdf0', M[1], (M[0] + M[2]) / 2], [G.bx, 'idf0', I[1], (I[0] + I[2]) / 2]].map(([x, k, y1, x1]) => { const q = run(A, k, 0.4), o = Math.max(fo(A, 'breaks2', 0.3), pinK); return q > 0.001 && o > 0.001 ? <line key={k} x1={x} y1={G.label + 8} x2={mix(x, x1, q)} y2={mix(G.label + 8, y1 - 3, q)} stroke={PRI} strokeWidth="2.4" strokeDasharray="6 6" opacity={0.85 * o} /> : null })}
      {/* the network row */}
      <g opacity={far}>
        {on('mdf0') > 0.001 && (
          <g opacity={on('mdf0')} data-obj="MDF">
            {glowR(M[0], M[1], M[2] - M[0], M[3] - M[1], Math.max(pk(A, 'mdf0', 1.4), pk(A, 'coresw2', 1.6), pk(A, 'sends4', 1.4), pk(A, 'main5', 1.8)), 6)}
            <rect x={M[0]} y={M[1]} width={M[2] - M[0]} height={M[3] - M[1]} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
            <Txt x={(M[0] + M[2]) / 2} y={M[1] + 26} s={S} w={800}>MDF</Txt>
            <RackArt kind="core" x0={M[0] + 14} x1={M[2] - 14} y0={M[1] + 40} h={30} art={[M[0] + 20, M[2] - 20]} lights={1} t={t} reduced={A.reduced} hi={Math.max(pk(A, 'coresw2', 1.6), pk(A, 'sends4', 1.4))} />
          </g>
        )}
        {on('demarc0') > 0.001 && (
          <g opacity={on('demarc0')}>
            {!P && <line x1="40" y1={M[1] + 56} x2={M[0]} y2={M[1] + 56} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />}
            {glowR(M[0] - 9, M[1] + 45, 18, 22, Math.max(pk(A, 'demarc0', 1.6), pk(A, 'demarc5', 1.6)), 3)}
            <rect x={M[0] - 9} y={M[1] + 45} width="18" height="22" rx="3" fill={BG} stroke={PRI} strokeWidth="2.6" />
          </g>
        )}
        <TLine x={P ? 34 : 60} y={P ? 470 : 422} text="demarc" p={tp(A, 'demarc0', 'demarc')} s={S} w={800} />
      </g>
      {/* the backbone: pair 1, then the spare pair, the cords, the conduit */}
      {cond > 0.001 && (() => { const a = M[2] + cordX + 2, b = I[0] - cordX - 2, w = (b - a) * cond, y0 = G.pair[0] - 13, h = G.pair[1] - G.pair[0] + 26; return (
        <g opacity={clamp(cond * 2)} data-obj="conduit">
          {glowR(b - w, y0, w, h, pk(A, 'protect3', 1.8), 8)}
          <rect x={b - w} y={y0} width={w} height={h} rx="9" fill={tint(SEC, 26)} stroke={PRI} strokeWidth="3" />
        </g>
      ) })()}
      {pair2 > 0.001 && <g>{glowR(M[2] + cordX, G.pair[1] - 5, I[0] - M[2] - 2 * cordX, 10, Math.max(pk(A, 'spare3', 2.2), pk(A, 'cords3', 1.4, 0.8)), 4)}{pairLine(1, pair2, PRI, cutK > 0.5 ? '16 10' : undefined, mix(0.4, 1, hop * (1 - cutK)))}</g>}
      {bbP > 0.001 && glowR(M[2] + cordX, G.pair[0] - 5, I[0] - M[2] - 2 * cordX, 10, Math.max(pk(A, 'backbone1', 1.8), pk(A, 'down2', 1.4), pk(A, 'down4', 1.4), pk(A, 'backbone5', 1.8)), 4)}
      {pairLine(0, bbP, PRI, cutK > 0.5 ? '16 10' : undefined, mix(1, 0.4, broken))}
      {bbP > 0.001 && [[I[0], I[0] - cordX], [M[2] + cordX, M[2]]].map(([a, b], i) => { const inn = i ? b : a, out = i ? a : b, k = i ? clamp(bbP * 6 - 5) : clamp(bbP * 6); return <path key={i} d={`M ${inn} ${(G.pair[0] + G.pair[1]) / 2} C ${mix(inn, out, 0.6)} ${(G.pair[0] + G.pair[1]) / 2} ${mix(inn, out, 0.4)} ${cordTo} ${out} ${cordTo}`} fill="none" stroke={hop > 0.001 && hop < 0.999 ? WARN : PRI} strokeWidth="3.4" opacity={k * mix(1, 0.6, lost)} /> })}
      {bbP > 0.99 && lost < 0.5 && !A.reduced && [0, 0.5].map(d => { const q = (t * 0.45 + d) % 1; return <Dot key={d} at={pointAlong(postBB(G, live), q)} r={4.5} o={0.9 * clamp((q - 0.12) * 14) * clamp((0.88 - q) * 14)} /> })}
      <TLine x={P ? 180 : 320} y={P ? 470 : 321} text="backbone" p={tp(A, 'backbone1', 'backbone')} anchor="middle" s={S} w={800} />
      <TLine x={P ? 180 : 320} y={P ? 494 : 408} text="conduit" p={tp(A, 'protect3', 'conduit', 0.5)} o={fo(A, 'lab4', 0.3)} anchor="middle" s={S} w={700} />
      {broken > 0.001 && cond < 0.999 && <XBadge x={bx} y={G.pair[0]} s={P ? 0.72 : 0.9} o={broken * fo(A, 'protect3', 0.3)} tone={back > 0.5 ? 'neutral' : undefined} />}
      {cutK > 0.001 && (() => { const x = bx + (P ? 18 : 60), y0 = G.pair[0] - 17, y1 = G.pair[1] + 17, h = (y1 - y0) / 4; return <path d={`M ${x - 5} ${y0} L ${x + 6} ${y0 + h} L ${x - 6} ${y0 + 2 * h} L ${x + 6} ${y0 + 3 * h} L ${x - 5} ${y1}`} fill="none" stroke={WARN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={cutK} /> })()}
      {/* IDF-2 */}
      {on('idf0', 0.25) > 0.001 && (
        <g opacity={on('idf0', 0.25)} data-obj="IDF-2">
          {glowR(I[0], I[1], I[2] - I[0], I[3] - I[1], Math.max(pk(A, 'idf0', 1.2), pk(A, 'access2', 1.8), pk(A, 'blink3', 1.6), pk(A, 'idf5', 1.8)), 6)}
          <rect x={I[0]} y={I[1]} width={I[2] - I[0]} height={I[3] - I[1]} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
          <Txt x={(I[0] + I[2]) / 2} y={I[1] + 26} s={S} w={800}>IDF-2</Txt>
          <RackArt kind="switch" x0={I[0] + 12} x1={I[2] - 12} y0={I[1] + 42} h={24} art={[I[0] + 18, I[2] - 18]} lights={1} t={t} reduced={A.reduced} hi={Math.max(pk(A, 'access2', 1.8), pk(A, 'group2', 1.8), pk(A, 'blink3', 1.6), pk(A, 'access5', 1.6))} />
          {fi(A, 'blink3', 0.2) * fo(A, 'lab4', 0.3) > 0.001 && [0, 1, 2, 3].map(i => <circle key={i} cx={I[0] + 24 + i * ((I[2] - I[0] - 48) / 3)} cy={I[1] + 75} r="4.5" fill={OK} opacity={fi(A, 'blink3', 0.2) * fo(A, 'lab4', 0.3) * (A.reduced || Math.floor(t * 3 + i * 1.7) % 2 ? 1 : 0.25)} />)}
        </g>
      )}
      {/* the copper to the jacks */}
      {G.hx.map((x, i) => {
        const k = run(A, 'horizontal1', 0.5, i * 0.12), dim = i === 3 ? mix(1, 0.3, lost) : 1
        return k > 0.001 ? (
          <g key={i} opacity={dim}>
            {i < 2 && pk(A, 'talk2', 1.6) > 0.001 && <path d={dOf(postWire(G, i))} fill="none" stroke={WARN} strokeWidth="9" opacity={0.3 * pk(A, 'talk2', 1.6)} />}
            {pk(A, 'ninety5', 1.8) > 0.001 && <path d={dOf(postWire(G, i))} fill="none" stroke={WARN} strokeWidth="9" opacity={0.3 * pk(A, 'ninety5', 1.8)} />}
            <path d={dOf(partialPts(postWire(G, i), k))} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" />
            <WallJack x={x} y={G.jy} s={G.js} o={clamp(k * 2) * (i ? 1 : 1 - pcK)} hi={jackHi(i)} />
            {i === 0 && pcK > 0.001 && <Dev type="pc" x={x} y={G.jy - (P ? 2 : 4)} s={P ? 0.42 : 0.6} o={pcK} hi={Math.max(pk(A, 'floor2pc4', 1.4), pk(A, 'sends4', 1.2, 1))} t={t} reduced={A.reduced} />}
          </g>
        ) : null
      })}
      {/* one VLAN: some of the switch's ports, set apart as a group */}
      {fi(A, 'group2', 0.25) * fo(A, 'staff2', 0.3) > 0.001 && (() => { const x0 = G.hx[0] - 26 * G.js, x1 = G.hx[1] + 26 * G.js, y0 = G.jy - 24 * G.js, y1 = G.jy + 24 * G.js; return (
        <g opacity={fi(A, 'group2', 0.25) * fo(A, 'staff2', 0.3)}>
          {[0, 1].map(i => <path key={i} d={dOf(postWire(G, i))} fill="none" stroke={WARN} strokeWidth="9" opacity="0.3" />)}
          <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="none" stroke={PRI} strokeWidth="2.8" strokeDasharray="8 6" strokeDashoffset={-t * 14} />
        </g>
      ) })()}
      <TLine x={P ? 436 : 780} y={P ? 470 : 422} text="horizontal" p={tp(A, 'horizontal1', 'horizontal')} o={Math.max(fo(A, 'same2', 0.3), pinK)} anchor="middle" s={S} w={800} />
      {/* VLANs */}
      {fi(A, 'staff2', 0.2) * tags > 0.001 && (
        <g opacity={tags}>
          {(() => { const xa = G.hx[0] - 14 * G.js, xb = G.hx[1] + 14 * G.js, y = G.jy - (P ? 20 : 22); return <path d={`M ${xa} ${y + 6} L ${xa} ${y} L ${xb} ${y} L ${xb} ${y + 6}`} fill="none" stroke={SEC} strokeWidth="2.2" opacity={fi(A, 'staff2', 0.3)} /> })()}
          <TLine x={(G.hx[0] + G.hx[1]) / 2} y={P ? 346 : 298} text="staff" p={tp(A, 'staff2', 'staff')} anchor="middle" s={S} w={800} />
          <TLine x={(G.hx[0] + G.hx[1]) / 2} y={P ? 370 : 321} text="VLAN 10" p={tp(A, 'staff2', 'VLAN 10', 0.25)} anchor="middle" s={S} w={700} />
          {A.b >= 4 ? null : P ? <TLine x={514} y={470} text="exam VLAN 20" p={tp(A, 'exam2', 'exam VLAN 20')} anchor="end" s={19} w={800} />
            : <g><TLine x={G.hx[3]} y={298} text="exam" p={tp(A, 'exam2', 'exam')} anchor="middle" s={S} w={800} /><TLine x={G.hx[3]} y={321} text="VLAN 20" p={tp(A, 'exam2', 'VLAN 20', 0.2)} anchor="middle" s={S} w={700} /></g>}
        </g>
      )}
      {/* frames */}
      {loopOn > 0.001 && !A.reduced && [0, 0.5].slice(0, pin ? 2 : 1).map(d => <Dot key={d} at={pointAlong(w01, (t * 0.62 + d) % 1)} r={6.5} o={clamp(loopOn)} />)}
      <Rider pts={down} q={run(A, 'down2', 0.95)} r={7} />
      {A.on('down2') && !A.on('coresw2') && run(A, 'down2', 0.95) > 0.99 && <Dot at={[M[2] - 6, G.pair[0]]} r={7} />}
      <Rider pts={up} q={run(A, 'coresw2', 1, 0.5)} r={7} />
      <Rider pts={[...revPts(postWire(G, 3)), hub, ...postBB(G, 1)]} q={run(A, 'cords3', 0.9, 1.15) * (A.on('cut3') ? 0 : 1)} r={6.5} />
      <TLine x={P ? 34 : 150} y={P ? 352 : 302} text="CoreSW routes" p={tp(A, 'coresw2', 'CoreSW routes')} o={fo(A, 'breaks3', 0.3)} anchor={P ? 'start' : 'middle'} s={S} w={800} />
      <Pill x={P ? 286 : 480} y={P ? 467 : 420} text="power" s={S} o={fi(A, 'blink3', 0.25) * fo(A, 'lab4', 0.3)} check={fi(A, 'blink3', 0.2, 0.2)} hi={pk(A, 'blink3', 1.2)} />
      {/* what the floor lost */}
      {chips.map(([k, text, x]) => <Pill key={k} x={x} y={P ? 542 : 470} text={text} anchor="start" s={S} o={fi(A, k, 0.2) * chipO * mix(1, 0.62, fi(A, k, 0.2, 0.45))} strike={fi(A, k, 0.25, 0.35)} />)}
      {/* Lab 35 */}
      <LabStrip P={P} y={P ? 576 : 448} lab="35" text={P ? "step 3 · floor 2's switch" : 'step 3 · the second-floor switch'} o={fi(A, 'lab4', 0.3) * (1 - pinK)} p={tp(A, 'lab4', 'Lab 35 · step 3 · the second-floor switch')} hi={pk(A, 'lab4', 1.4)}
        sub={P ? 'DHCP crosses the trunk' : 'DHCP crosses the backbone trunk'} subP={tp(A, 'down4', 'DHCP crosses the backbone trunk')} />
      <TLine x={P ? 392 : G.hx[0]} y={P ? 470 : 422} text="Floor2PC" p={tp(A, 'floor2pc4', 'Floor2PC')} o={1 - pinK} anchor="middle" s={S} w={800} />
      {/* one dot on the wire, its word riding above it */}
      {fi(A, 'dhcp4', 0.2) * fo(A, 'sends4', 0.3) > 0.001 && (
        <g opacity={fi(A, 'dhcp4', 0.2) * fo(A, 'sends4', 0.3)}>
          {pk(A, 'dhcp4', 1.4) > 0.001 && <circle cx={reqAt[0]} cy={reqAt[1]} r="18" fill={WARN} opacity={0.4 * pk(A, 'dhcp4', 1.4)} />}
          <Dot at={reqAt} r={8.5} /><Txt x={wordX(reqAt[0])} y={wordY} s={S} w={800}>DHCP request</Txt>
        </g>
      )}
      {ans > 0.001 && !pin && (() => { const e = pointAlong(ansPts, ans); return <g opacity={fi(A, 'sends4', 0.2, 0.15)}>{pk(A, 'sends4', 1.4, 0.3) > 0.001 && <circle cx={e[0]} cy={e[1]} r="18" fill={WARN} opacity={0.4 * pk(A, 'sends4', 1.4, 0.3)} />}<Dot at={e} r={8.5} /><Txt x={wordX(e[0])} y={wordY} s={S} w={800}>address</Txt></g> })()}
      <OrderTracker P={P} fill={[1, 1]} />
    </g>
  )
}

registerAnims({
  'hq-open': HqOpen, // open
  'desk-path': DeskPath, // path
  'main-room': MainRoomScene, // rooms
  'copper-limit': CopperLimit, // limit
  'floor-closet': FloorCloset, // idf
  'backbone-fiber': BackboneFiber, // backbone
  'post-office': PostOffice, // post
})
