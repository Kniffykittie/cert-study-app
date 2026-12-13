'use client'
// Chapter 1.5 video scenes, file c: optics … plenum. Source of truth: docs/video-plans/network-plus-1-5.md (APPROVED v3),
// scenes 15–17. Cue keys and on-screen text come from ch-1-5-lesson.js (`visual`). Shared drawings: np-1-5.js (SwitchFace,
// Optic, RowTable, AnnexMap at scale 0.7 with full-size labels, CableEnd, Scope, Section, CableRun, FiveQs), LabStrip
// (np-1-4.js), Appl / Glyph (np-1-2.js), KIT (LessonAnims.js).
// - `optic-slots` (scene optics): the switch faceplate and its cages, an optic sliding in (electrical ↔ light), SR → LR
//   swap, Lab 14 strip, the SFP / QSFP family table (RowTable; desktop family tabs on the left, phone two columns), maker
//   A / B modules, the QSFP's four lanes and a breakout to four servers, the Fibre Channel look-alike (a red ✕: a fault),
//   the four-item match checklist, then the AnnexMap at 0.7 with the sale box → order slip and the "read the letters" pill
// - `dac-rack` (scene dac): a rack (switch, storage server, four servers), overkill optics, the DAC with a ghost optic pair,
//   twinax beside coax (2 vs 1 conductors) with a mini difference trace, the passive-DAC grid and the AOC, DAC sizes, a
//   QSFP → 4 × SFP+ breakout into the rack, the one-line annex strip with a DAC stub that stops short
// - `plenum-air` (scene plenum): the Section (floor 1 from frame 1), the contractor's quote card ↔ chip, return air +
//   fan + smoke, a burning PVC demo cable that becomes CMP, the three ratings (plenum / riser / wall), the one-way ladder,
//   OFNP fiber, and the quote's change to CMP + OFNP with the Lab 14 footer
import { KIT, registerAnims, backOut } from '@/components/guide/LessonAnims'
import { Glyph, Appl } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import {
  Optic, SwitchFace, switchFaceGeo, opticSeat, RowTable, AnnexMap, annexPoints, Plug, CableEnd, Section,
  CableRun, FiveQs,
} from '@/components/guide/lessonAnims/np-1-5'

const { Txt, Check, Arrow, Burst, XBadge, tint, clamp, mix, bump } = KIT

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// opacity of a thing that appears on `on` and leaves on `off` (either may be a '#beat' key)
const span = (A, on, off, d = 0.45, dOff = 0.4) => A.p(on, d) * (off ? 1 - A.p(off, dOff) : 1)
const pop = (A, k, d = 0.45) => A.p(k, d, 0, backOut)
const pulse = (A, k, dur = 0.9) => bump(A.since(k), dur)
const FAULT = 'var(--error)'

function Mono({ x, y, s = 20, w = 700, fill = 'var(--text-primary)', anchor = 'start', o = 1, children }) {
  if (o <= 0.001) return null
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={anchor} opacity={o} fontFamily={MONO} style={{ whiteSpace: 'pre' }}>{children}</text>
}

// a small rounded tag with text
function Tag({ x, y, text, o = 1, s = 19, c = 'var(--text-primary)', fill = 'var(--surface)', anchor = 'middle', dash, tc, glow = 0 }) {
  if (o <= 0.001 || !text) return null
  const w = Math.round(tw(text, s) + 26)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
  return (
    <g opacity={Math.min(1, o)}>
      {glow > 0.001 && <rect x={x0 - 6} y={y - s * 0.95 - 6} width={w + 12} height={s * 1.55 + 12} rx={s * 0.7} fill="var(--warning)" opacity={0.35 * glow} />}
      <rect x={x0} y={y - s * 0.95} width={w} height={s * 1.55} rx={s * 0.5} fill={fill} stroke={c} strokeWidth="2" strokeDasharray={dash} />
      <Txt x={x0 + w / 2} y={y + s * 0.12} s={s} w={800} fill={tc || 'var(--text-primary)'}>{text}</Txt>
    </g>
  )
}

// plain label with an optional warning glow behind it
function Lab({ x, y, text, s = 19, w = 700, anchor = 'middle', o = 1, fill, glow = 0 }) {
  if (o <= 0.001 || !text) return null
  const wd = tw(text, s, 0.55)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - wd : x - wd / 2
  return (
    <g opacity={Math.min(1, o)}>
      {glow > 0.001 && <rect x={x0 - 7} y={y - s - 2} width={wd + 14} height={s + 10} rx="7" fill="var(--warning)" opacity={0.35 * glow} />}
      <Txt x={x} y={y} s={s} w={w} anchor={anchor} fill={fill}>{text}</Txt>
    </g>
  )
}

// a magnifying glass, lens at (x, y), handle pointing down-right (fill none: no text is hidden under it)
function Magnifier({ x, y, r = 16, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="magnifier">
      <circle cx={x} cy={y} r={r} fill="none" stroke="var(--text-primary)" strokeWidth="3.5" />
      <line x1={x + r * 0.7} y1={y + r * 0.7} x2={x + r * 1.45} y2={y + r * 1.45} stroke="var(--text-primary)" strokeWidth="5" strokeLinecap="round" />
    </g>
  )
}

// a small chip carrying a square wave (the switch's electrical signal)
function WaveChip({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="electrical signal">
      <rect x={x - 26} y={y - 13} width="52" height="26" rx="7" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
      <path d={`M ${x - 18} ${y + 5} L ${x - 10} ${y + 5} L ${x - 10} ${y - 5} L ${x - 2} ${y - 5} L ${x - 2} ${y + 5} L ${x + 6} ${y + 5} L ${x + 6} ${y - 5} L ${x + 14} ${y - 5} L ${x + 14} ${y + 5} L ${x + 18} ${y + 5}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.2" strokeLinejoin="round" />
    </g>
  )
}

// a tiny ruler icon
function RulerIcon({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="2">
      <rect x={x} y={y - 7} width="34" height="12" rx="2" />
      {[6, 12, 18, 24, 30].map(d => <line key={d} x1={x + d} y1={y - 7} x2={x + d} y2={y - (d % 12 === 0 ? 0 : 3)} />)}
    </g>
  )
}

// a small rack server (1U) with a status LED; lit 0..1
function MiniServer({ x, y, w = 40, h = 20, lit = 0, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="server">
      {glow > 0.001 && <rect x={x - w / 2 - 6} y={y - h / 2 - 6} width={w + 12} height={h + 12} rx="7" fill="var(--warning)" opacity={0.3 * glow} />}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      <line x1={x - w / 2 + 6} y1={y} x2={x + w / 2 - 16} y2={y} stroke="var(--text-secondary)" strokeWidth="1.5" />
      <circle cx={x + w / 2 - 8} cy={y} r="3.5" fill={lit > 0.5 ? 'var(--success)' : 'var(--border)'} />
    </g>
  )
}

// a fan-out cable (twinax look) from one front point to several, each leaving `a` downward and arriving at b from above
// (dir 1) or from the side (dir 'x')
function FanCable({ a, ends, p = 1, o = 1, sag = 60, horiz = false, fiber = false }) {
  if (o <= 0.001 || p <= 0.001) return null
  return (
    <g opacity={o} data-obj="breakout cable">
      {ends.map((b, i) => {
        const d = horiz
          ? `M ${a[0]} ${a[1]} C ${a[0] + sag * a[2]} ${a[1]}, ${b[0] + sag * b[2]} ${b[1]}, ${b[0]} ${b[1]}`
          : `M ${a[0]} ${a[1]} C ${a[0]} ${a[1] + sag}, ${b[0]} ${b[1] - sag}, ${b[0]} ${b[1]}`
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]) + 2 * sag
        const dash = p < 0.999 ? { strokeDasharray: `${len * p} ${len}` } : {}
        return fiber
          ? <path key={i} d={d} fill="none" stroke="var(--text-primary)" strokeWidth="3" {...dash} />
          : <g key={i}><path d={d} fill="none" stroke="var(--text-secondary)" strokeWidth="8" strokeLinecap="round" {...dash} /><path d={d} fill="none" stroke="var(--surface)" strokeWidth="3" strokeLinecap="round" {...dash} /></g>
      })}
    </g>
  )
}

// ====================================================================================================================
// optic-slots (scene optics)
// ====================================================================================================================
function opticsGeo(P) {
  const G = switchFaceGeo(P)
  return P ? {
    G, cage: G.sfp[2],
    tagX: 340, tagY: [240, 268, 296], lab: 570, laser: [370, 92], run: [340, 198], cordY: 520,
    // b2–b3 table (two columns)
    tabs: [[32, 250], [278, 506]], tabY: 244, rowsL: [288, 324, 360], rowsR: [288, 342], pHead: [270, 206],
    makers: [[200, 'Maker A', 176, 'end'], [340, 'Maker B', 364, 'start']], makerY: 482, mcage: 424,
    sfps: [150, 230, 310], sfpY: 474, sfpLbl: 552, jack: [410, 478], s: 0.8,
    qsfp: [270, 446], lanesTag: [314, 452, 'start'], ends: [120, 220, 320, 420], endY: 580, endS: 0.4, srvY: 628,
    // b4
    eth: [200, 272], fc: [340, 272], ethTag: [200, 362], fcTag: [340, 392], seat: G.sfp[1], fcTagSeat: [331, 292],
    x: [372, 220], mag: [246, 284],
    san: [150, 492], fcsw: [360, 492], sanLbl: [150, 548], fcLbl: [360, 548], cap: [[270, 592], [270, 618]], fcKind: [360, 440],
    // b5
    face: [[110, 300], [430, 300]], box: [34, 380, 472, 230], lines: [418, 458, 498, 538], lx: 54, chk: 486, coded: [270, 584],
    // b6–b7
    top: 40, sale: [270, 500], saleW: 260, mm: [270, 552], slip: [24, 452, 492, 114], slipX: 40, slipLines: [480, 512, 544], pill: [270, 612], ls: 19,
  } : {
    G, cage: G.sfp[1],
    tagX: 580, tagY: [236, 272, 308], lab: 456, laser: [568, 100], run: [496, 214], cordY: 470,
    tabs: [[124, 308, 418], [124, 428, 498]], headY: 290, rows: [334, 370, 406, 452, 488], ffX: 214, spX: 330,
    makers: [[G.sfp[2], 'Maker A', G.sfp[2].cx - 30, 'end'], [G.sfp[3], 'Maker B', G.sfp[3].cx + 30, 'start']], makerY: 232,
    sfps: [580, 650, 720], sfpY: 284, sfpLbl: 362, jack: [794, 300], s: 0.8,
    qsfp: [800, 280], lanesTag: [842, 286, 'start'], ends: [630, 710, 790, 870], endY: 438, endS: 0.45, srvY: 488,
    eth: [300, 300], fc: [420, 300], ethTag: [300, 402], fcTag: [420, 432], seat: G.sfp[0], fcTagSeat: [487, 298],
    x: [530, 224], mag: [392, 286],
    san: [680, 296], fcsw: [830, 296], sanLbl: [680, 352], fcLbl: null, cap: [[738, 390], [738, 452]], group: [584, 244, 316, 228], fcKind: [738, 420],
    face: [[170, 330], [790, 330]], box: [300, 260, 380, 180], lines: [300, 340, 380, 420], lx: 322, chk: 656, coded: [490, 474],
    top: undefined, sale: [480, 420], saleW: 290, mm: [480, 476], slip: [220, 372, 520, 126], slipX: 244, slipLines: [402, 434, 466], pill: [480, 340], ls: 20,
  }
}

function OpticSlots({ A, P, scene }) {
  const V = scene.visual
  const t = A.t, b = A.b, R = A.reduced
  const L = opticsGeo(P)
  const { G, cage } = L
  const fs = P ? 19 : 20

  // ---------- stage opacities ----------
  const faceO = 1 - A.p('annex', 0.5)
  const s01 = 1 - A.p('ff0', 0.45) // b0–b1 things leave on b2's first word
  const tableO = A.p('form', 0.45) * (1 - A.p('protocol', 0.5))
  const famO = 1 - A.p('protocol', 0.5)
  const b4O = A.p('protocol', 0.5) * (1 - A.p('match', 0.5))
  const b5O = A.p('match', 0.5) * (1 - A.p('annex', 0.5))
  const mapO = A.p('annex', 0.6)

  // ---------- b0–b1: the optic in the highlighted cage ----------
  // b1: the SR module slides out, then the LR one slides in ("today … tomorrow"); on "hot-swappable" the LR module is
  // pulled and pushed back in while the copper port lights keep blinking
  const k1 = b === 0 ? A.p('transceiver', 0.6) : b === 1 ? 1 - A.p('longreach', 0.7) : 0
  const k2 = (b === 1 ? A.p('longreach', 0.7, 0.75) * (1 - 0.85 * bump(A.since('hotswappable') - 0.2, 1.4)) : b === 2 ? 1 - A.p('ff0', 0.5) : 0)
  const seat1 = opticSeat(cage, 'sfp', k1), seat2 = opticSeat(cage, 'sfp', k2)
  const seated = Math.max(k1, k2) > 0.98
  const slotHi = b === 0 ? A.p('slot', 0.4) * (1 - A.p('transceiver', 0.4, 0.6)) : 0
  const lightK = b === 0 ? bump(A.since('light'), 0.8) : 0
  const ys = seat1.y
  // the electrical signal enters from the switch side (the cage, at the top) and later comes back up
  const sE = A.since('electrical')
  const waveIn = b === 0 && sE >= 0 && sE < 1.25 ? { y: mix(cage.y + 4, ys - 10, clamp(sE / 0.9)), o: clamp(Math.min(sE * 5, (1.25 - sE) * 4)) } : null
  const sL = A.since('light')
  const sB = A.since('back')
  const frontY = ys + 56 + 15
  const cordO = A.p('light', 0.3) * (1 - A.p('shortreach', 0.35))
  const dotsOut = b === 0 && sL >= 0 && sL < 0.75 && !(sB >= 0) ? sL / 0.75 : null
  const dotsBack = b === 0 && sB >= 0 && sB < 0.5 ? sB / 0.5 : null
  const s1 = A.since('#1')
  const waveUp = b === 1 && s1 >= 0 && s1 < 1.0 ? { y: mix(ys - 10, cage.y + 4, clamp(s1 / 0.8)), o: clamp(Math.min(1, (1.0 - s1) * 4)) } : null

  // tags beside the module
  const tagT = typ(V.tag[0][0], A.p('transceiver', 0.5, 0.2))
  const tagO = A.p('transceiver', 0.4, 0.2) * (1 - A.p('shortreach', 0.3))
  const tagO2 = A.p('optic', 0.4)
  const srO = A.p('shortreach', 0.4) * (1 - A.p('longreach', 0.5, 0.3))
  const lrO = A.p('longreach', 0.4, 0.8) * s01
  // each tag rides with its module, so the swap reads as two modules, not one relabelled
  const seatY = opticSeat(cage, 'sfp', 1).y
  const srDy = b === 1 ? seat1.y - seatY : 0
  // (the LR tag rides only while the module first slides in, not during the hot-swap pull)
  const lrDy = b === 1 ? opticSeat(cage, 'sfp', A.p('longreach', 0.7, 0.75)).y - seatY : 0
  const distO = A.p('distance', 0.4) * s01
  const hotO = A.p('hotswappable', 0.4) * s01
  const runO = A.p('running', 0.4) * s01
  const labO = A.p('fourteen', 0.45) * s01
  const subTxt = A.on('ptoff') ? V.lab.sub2 : A.on('module') ? V.lab.sub : ''
  const subP = A.on('ptoff') ? A.p('ptoff', 1.0) : A.p('module', 0.9)

  // cage lights: the seated optic's cage is on; b4's Fibre Channel optic stays dark
  const sfpCages = G.sfp.map(() => ({}))
  const cageIdx = G.sfp.indexOf(cage)
  if (b <= 1) sfpCages[cageIdx] = { hi: slotHi, light: seated && b <= 1 ? 'on' : 'off' }

  // ---------- b2–b3: makers, family table, modules ----------
  const ffGlow = b === 2 ? A.p('ff0', 0.4) * (1 - A.p('form', 0.6)) : 0
  const makK = i => (b === 2 ? A.p('makers', 0.6, i * 0.35) * (1 - A.p('sfp', 0.45)) : 0)
  const makO = i => (b === 2 ? A.p('makers', 0.3, i * 0.35) * (1 - A.p('sfp', 0.4)) : 0)
  const sfpDim = A.p('qsfp', 0.5)
  const sfpMods = [['sfp', 'SFP'], ['sfpplus', 'SFP+'], ['sfp28', 'SFP28']]
  const lineUp = A.p('same', 0.6)
  const sameHi = pulse(A, 'same', 1.0)
  const qO = A.p('qsfp', 0.5)
  const lanes = 4 * A.p('quad', 1.0)
  const brkP = A.p('breakout', 0.9)
  const brkEndO = A.p('breakout', 0.4, 0.5)
  const sepLit = A.on('separate', 0.2)

  // table rows (skip the family-level "QSFP" row: the family tab carries it)
  const rowsD = V.table.rows.filter(r => r.speed)
  // "the plain name is one gig" lights the SFP row; "the plus or the twenty-eight" lights SFP+ and SFP28
  const sfpRowHi = i => (b === 2 ? (i === 0 ? pulse(A, 'plain', 1.8) : pulse(A, 'plus', 2.2)) : 0)
  const famTab = (i, x0, y0, x1, y1, text, cue) => {
    const o = A.p('families', 0.45, i * 0.25)
    if (o <= 0.001) return null
    const lit = A.p(cue, 0.4)
    return (
      <g key={`tab${i}`} opacity={o} data-obj="family tab">
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="8" fill={lit > 0.5 ? tint('var(--text-secondary)', 10) : 'none'} stroke="var(--text-primary)" strokeWidth="2" strokeDasharray={lit > 0.5 ? undefined : '6 5'} />
        {lit > 0.001 && <Txt x={P ? x0 + 14 : (x0 + x1) / 2} y={P ? y0 + 24 : (y0 + y1) / 2 + 7} s={fs} w={800} anchor={P ? 'start' : 'middle'} o={lit}>{text}</Txt>}
      </g>
    )
  }

  // ---------- b4: protocol ----------
  const fitK = A.p('fit', 0.7)
  const fcPos = [mix(L.fc[0] + 50 * (1 - A.p('identical', 0.5)), L.seat.cx, fitK), mix(L.fc[1], opticSeat(L.seat, 'sfp', 1).y, fitK)]
  const fcTagPos = [mix(L.fcTag[0], L.fcTagSeat[0], fitK), mix(L.fcTag[1], L.fcTagSeat[1], fitK)]
  const workO = A.p('work', 0.4)
  if (b === 4) sfpCages[G.sfp.indexOf(L.seat)] = { light: 'off', hi: fitK > 0.99 ? pulse(A, 'work', 0.8) : 0 }

  // ---------- b6–b7: the annex map, the sale box → order slip ----------
  const morph = A.p('10gbaselr', 0.6)
  const linkState = A.on('instead', 0.2) ? 'ok' : A.on('reliably') ? 'down' : 'q'
  const linkO = A.p('come', 0.4)
  const opticsOn = A.p('10gbaselr', 0.5)
  const lcK = A.p('lc', 0.4)
  const pts = annexPoints(P, V.annexScale, undefined, L.top)

  // order slip line 1 in mono so the "LR" glow lands on the letters
  const [sx0, sy0, sw0, sh0] = L.slip
  const saleW = L.saleW, saleH = 52
  const boxX = mix(L.sale[0] - saleW / 2, sx0, morph), boxY = mix(L.sale[1] - saleH / 2 - 24 * (1 - pop(A, 'sale', 0.5)), sy0, morph)
  const boxW = mix(saleW, sw0, morph), boxH = mix(saleH, sh0, morph)
  const saleO = A.p('sale', 0.35)
  const cw = L.ls * 0.602
  const line1 = V.order[0][0]
  const lrAt = line1.indexOf('LR')
  const lettersK = A.p('letters', 0.4)
  const flyK = A.p('fastest', 0.7)
  const lrX = L.slipX + lrAt * cw, lrY = L.slipLines[0]

  const fsT = P ? 19 : 20
  return (
    <g data-obj="optics scene">
      {/* faceplate (the set) */}
      <SwitchFace P={P} o={faceO} t={t} reduced={R} bright={pulse(A, 'switch', 1.1)} glowCages={ffGlow} cages={{ sfp: sfpCages }} />
      <Txt x={L.laser[0]} y={L.laser[1]} s={19} w={700} o={span(A, 'laser', 'ff0')} fill="var(--text-secondary)">{V.noLaser}</Txt>
      <Check x={L.run[0]} y={L.run[1]} s={0.9} o={runO * faceO} />

      {/* b0–b1: the optic */}
      {b <= 2 && <Optic x={seat1.x} y={seat1.y} o={clamp(k1 * 2)} light={lightK} />}
      {b <= 2 && <Optic x={seat2.x} y={seat2.y} o={clamp(k2 * 2)} />}
      {waveIn && <WaveChip x={cage.cx} y={waveIn.y} o={waveIn.o} />}
      {waveUp && <WaveChip x={cage.cx} y={waveUp.y} o={waveUp.o} />}
      {/* the fiber patch cord: light leaves along it and comes back */}
      {cordO > 0.001 && <g opacity={cordO} data-obj="fiber cord">{[-9, 9].map(dx => <line key={dx} x1={cage.cx + dx} y1={frontY} x2={cage.cx + dx} y2={L.cordY} stroke="var(--text-secondary)" strokeWidth="3" />)}</g>}
      {dotsOut != null && [0, 1].map(i => <circle key={i} cx={cage.cx + (i ? 9 : -9)} cy={mix(frontY + 8, L.cordY - 6, dotsOut)} r="6" fill="var(--text-primary)" opacity={0.9 * clamp((1 - dotsOut) * 4)} />)}
      {dotsBack != null && [0, 1].map(i => <circle key={i} cx={cage.cx + (i ? 9 : -9)} cy={mix(L.cordY - 6, frontY + 8, dotsBack)} r="6" fill="var(--text-primary)" opacity={0.9} />)}
      {P
        ? <>
          <Txt x={L.tagX} y={L.tagY[0]} s={19} w={800} anchor="end" o={tagO}>{tagT}</Txt>
          <Txt x={L.tagX} y={L.tagY[1]} s={19} w={700} anchor="end" o={tagO * tagO2} fill="var(--text-secondary)">{typ(V.tag[1][0].replace(/^ /, ''), A.p('optic', 0.6))}</Txt>
        </>
        : <Txt x={L.tagX} y={L.tagY[0]} s={20} w={800} anchor="start" o={tagO}>{tagT + typ(V.tag[1][0], A.p('optic', 0.6))}</Txt>}
      <Txt x={L.tagX} y={L.tagY[0] + srDy} s={fsT} w={800} anchor={P ? 'end' : 'start'} o={srO}>{V.sr}</Txt>
      <Txt x={L.tagX} y={L.tagY[0] + lrDy} s={fsT} w={800} anchor={P ? 'end' : 'start'} o={lrO}>{V.lr}</Txt>
      {P
        ? <Txt x={L.tagX} y={L.tagY[1]} s={19} w={700} anchor="end" o={distO}>{`↔ ${V.everyDistance}`}</Txt>
        : <g opacity={distO}><RulerIcon x={L.tagX} y={L.tagY[1] - 6} /><Txt x={L.tagX + 44} y={L.tagY[1]} s={19} w={700} anchor="start">{V.everyDistance}</Txt></g>}
      <Tag x={L.tagX} y={L.tagY[2]} text={V.hotSwap} anchor={P ? 'end' : 'start'} o={hotO} glow={pulse(A, 'hotswappable')} />
      <LabStrip P={P} y={L.lab} lab={V.lab.lab} text={V.lab.text} o={labO} p={A.p('fourteen', 1.0)} sub={subTxt || ' '} subP={subP} hi={pulse(A, 'ptoff', 1.0) * 0.6} />

      {/* b2: maker A / B modules fit the same kind of slot */}
      {L.makers.map(([c, name, lx, an], i) => {
        if (b !== 2) return null
        if (P) {
          const top = L.mcage
          const k = makK(i)
          const y = top + 18 + 56 * L.s + 4 + (1 - k) * 60
          return (
            <g key={i} opacity={makO(i)}>
              <rect x={c - 23} y={top} width="46" height="18" rx="3" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2.2" />
              <Optic x={c} y={y} s={L.s} mark={i ? 'B' : 'A'} />
              <Txt x={lx} y={L.makerY} s={19} w={800} anchor={an}>{name}</Txt>
            </g>
          )
        }
        const seat = opticSeat(c, 'sfp', makK(i))
        return (
          <g key={i} opacity={makO(i)}>
            <Optic x={seat.x} y={seat.y} mark={i ? 'B' : 'A'} />
            <Txt x={lx} y={L.makerY} s={19} w={800} anchor={an}>{name}</Txt>
          </g>
        )
      })}

      {/* b2–b3: the family table */}
      <g opacity={tableO}>
        {P
          ? <>
            <Txt x={L.pHead[0]} y={L.pHead[1]} s={19} w={800} fill="var(--text-secondary)">{typ(`${V.table.headers[0]} · ${V.table.headers[1]}`, A.p('form', 0.7))}</Txt>
            {famTab(0, L.tabs[0][0], L.tabY - 24, L.tabs[0][1], L.tabY + 10, V.table.families[0][0], 'sfp')}
            {famTab(1, L.tabs[1][0], L.tabY - 24, L.tabs[1][1], L.tabY + 10, V.table.families[1][0], 'qsfp')}
            <RowTable P x0={32} x1={250} rows={rowsD.slice(0, 3).map((r, i) => ({ y: L.rowsL[i], o: A.p(r.cue, 0.4), hi: sfpRowHi(i), cells: [r.ff, r.speed] }))} pcols={[{ x: 40, line: 0, s: 19, w: 700 }, { x: 40, line: 0, s: 19, w: 700 }]} />
            <RowTable P x0={278} x1={506} lineGap={22} rows={rowsD.slice(3).map((r, i) => ({ y: L.rowsR[i], o: A.p(r.cue, 0.4), hi: r.cue === 'qsfp28' ? pulse(A, 'hundred', 1.0) : r.cue === 'qplus' ? pulse(A, 'fortygig', 1.2) : 0, cells: [r.ff, r.speed.replace(/ \(.*\)$/, '')], psub: r.phone[1] }))} pcols={[{ x: 286, line: 0, s: 19, w: 700 }, { x: 286, line: 0, s: 19, w: 700 }, { x: 286, line: 1 }]} />
          </>
          : <>
            {famTab(0, L.tabs[0][0], L.tabs[0][1], L.tabs[0][0] + 74, L.tabs[0][2], V.table.families[0][0], 'sfp')}
            {famTab(1, L.tabs[1][0], L.tabs[1][1], L.tabs[1][0] + 74, L.tabs[1][2], V.table.families[1][0], 'qsfp')}
            <RowTable x0={206} x1={548} headerY={L.headY}
              headers={[{ text: V.table.headers[0], x: L.ffX, p: A.p('form', 0.6) }, { text: V.table.headers[1], x: L.spX + 36, p: A.p('form', 0.6, 0.3) }]}
              cols={[{ x: L.ffX }, { x: L.spX + 36 }]}
              rows={rowsD.map((r, i) => ({ y: L.rows[i], o: A.p(r.cue, 0.4), hi: r.cue === 'qplus' ? pulse(A, 'fortygig', 1.2) : i < 3 ? sfpRowHi(i) : 0, cells: [r.ff, { t: r.speed, glow: r.cue === 'qsfp28' ? pulse(A, 'hundred', 1.0) : 0 }] }))} />
          </>}
      </g>

      {/* b2: SFP / SFP+ / SFP28 modules and the RJ45 jack for size; b3: QSFP + breakout */}
      <g opacity={famO}>
        {sfpMods.map(([cue, name], i) => {
          const o = A.p(cue, 0.4) * (P ? 1 - A.p('qsfp', 0.4) : 1)
          if (o <= 0.001) return null
          // they arrive slightly askew and square up on "same"
          const rot = (i === 1 ? 9 : i === 2 ? -8 : 0) * (1 - lineUp)
          const y = L.sfpY + 10 * (1 - pop(A, cue))
          return (
            <g key={cue} opacity={o}>
              <Optic x={L.sfps[i]} y={y} s={L.s} rot={rot} hi={Math.max(sameHi, sfpRowHi(i))} dim={P ? 0 : sfpDim} />
              <Txt x={L.sfps[i]} y={L.sfpLbl} s={19} w={800} o={1 - 0.55 * sfpDim}>{name}</Txt>
            </g>
          )
        })}
        {(() => {
          const o = A.p('rj45', 0.4) * (1 - A.p('qsfp', 0.4))
          if (o <= 0.001) return null
          return (
            <g opacity={o}>
              <Plug kind="rj45" jack x={L.jack[0]} y={L.jack[1]} s={0.8} hi={pulse(A, 'rj45')} />
              <Txt x={L.jack[0]} y={L.sfpLbl} s={19} w={800} fill="var(--text-secondary)">RJ45</Txt>
            </g>
          )
        })()}
        {qO > 0.001 && (
          <g opacity={qO}>
            <Optic x={L.qsfp[0] + 50 * (1 - qO)} y={L.qsfp[1]} kind="qsfp" face="mpo" lanes={lanes} hi={pulse(A, 'quad', 1.0)} />
            <Txt x={L.lanesTag[0]} y={L.lanesTag[1]} s={19} w={800} anchor={L.lanesTag[2]} o={A.p('lanes', 0.4)}>{V.lanesTag}</Txt>
          </g>
        )}
        {brkP > 0.001 && (() => {
          const a = [L.qsfp[0], L.qsfp[1] + 64]
          const ends = L.ends.map(x => [x, L.endY - (56 + 4) * L.endS])
          return (
            <g>
              <FanCable a={a} ends={ends} p={brkP} sag={P ? 30 : 34} />
              {L.ends.map((x, i) => (
                <g key={i} opacity={brkEndO}>
                  <Optic x={x} y={L.endY} rot={180} s={L.endS} face="none" />
                  <MiniServer x={x} y={L.srvY} lit={sepLit ? 1 : 0} glow={pulse(A, 'separate', 1.0)} />
                </g>
              ))}
            </g>
          )
        })()}
      </g>

      {/* b4: one protocol per optic; Fibre Channel looks identical */}
      {b4O > 0.001 && (
        <g opacity={b4O}>
          <Optic x={L.eth[0]} y={L.eth[1]} />
          <Txt x={L.ethTag[0]} y={L.ethTag[1]} s={fsT} w={800}>{typ(V.protocol, A.p('protocol', 0.7, 0.2))}</Txt>
          {A.p('identical', 0.4) > 0.001 && (
            <g opacity={A.p('identical', 0.4)}>
              <Optic x={fcPos[0]} y={fcPos[1]} />
              <Lab x={fcTagPos[0]} y={fcTagPos[1]} text={V.fcOptic} s={fsT} w={800} glow={pulse(A, 'label', 1.2)} />
            </g>
          )}
          <XBadge x={L.x[0]} y={L.x[1]} o={workO} />
          <Magnifier x={L.mag[0]} y={L.mag[1]} o={A.p('label', 0.4)} />
          {/* the SAN group: a separate network */}
          {!P && <rect x={L.group[0]} y={L.group[1]} width={L.group[2]} height={L.group[3]} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" opacity={A.p('fibre', 0.5)} />}
          <line x1={L.san[0] + 42} y1={L.san[1]} x2={L.fcsw[0] - 54} y2={L.fcsw[1]} stroke="var(--text-secondary)" strokeWidth="3" opacity={A.p('fibre', 0.5, 0.2)} />
          <Appl x={L.san[0]} y={L.san[1]} kind="disks" o={A.p('sans', 0.45)} glow={pulse(A, 'sans')} />
          <Txt x={L.sanLbl[0]} y={L.sanLbl[1]} s={19} w={800} o={A.p('sans', 0.45)}>{V.san}</Txt>
          <Tag x={L.fcKind[0]} y={L.fcKind[1]} text={V.fcKind} o={A.p('fckind', 0.4)} c="var(--warning)" glow={pulse(A, 'fckind', 1.2) * 0.6} />
          <g opacity={A.p('fibre', 0.45)}>
            <rect x={L.fcsw[0] - 50} y={L.fcsw[1] - 17} width="100" height="34" rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
            {[0, 1, 2, 3].map(i => <rect key={i} x={L.fcsw[0] - 38 + i * 20} y={L.fcsw[1] - 6} width="14" height="12" rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.6" />)}
          </g>
          {P
            ? <>
              <Txt x={L.fcLbl[0]} y={L.fcLbl[1]} s={19} w={800} o={A.p('fibre', 0.45)}>{V.fc[0]}</Txt>
              <Txt x={L.cap[0][0]} y={L.cap[0][1]} s={19} w={700} o={A.p('adapters', 0.45)} fill="var(--text-secondary)">{typ(V.fcPhone[0], A.p('adapters', 0.6))}</Txt>
              <Txt x={L.cap[1][0]} y={L.cap[1][1]} s={19} w={700} o={A.p('adapters', 0.45)} fill="var(--text-secondary)">{typ(V.fcPhone[1], A.p('adapters', 0.4, 0.5))}</Txt>
            </>
            : <>
              <Txt x={L.cap[0][0]} y={L.cap[0][1]} s={20} w={800} o={A.p('fibre', 0.45)}>{V.fc[0]}</Txt>
              <Txt x={L.cap[1][0]} y={L.cap[1][1]} s={19} w={700} o={A.p('adapters', 0.45)} fill="var(--text-secondary)">{typ(V.fc[1], A.p('adapters', 0.7))}</Txt>
            </>}
        </g>
      )}

      {/* b5: both ends must match */}
      {b5O > 0.001 && (
        <g opacity={b5O}>
          <Optic x={L.face[0][0] - 60 * (1 - A.p('match', 0.6))} y={L.face[0][1]} rot={-90} hi={pulse(A, 'buy', 1.0)} />
          <Optic x={L.face[1][0] + 60 * (1 - A.p('match', 0.6))} y={L.face[1][1]} rot={90} hi={pulse(A, 'buy', 1.0)} />
          <rect x={L.box[0]} y={L.box[1]} width={L.box[2]} height={L.box[3]} rx="14" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" opacity={A.p('match', 0.5)} />
          {V.checklist.map(([text, cue], i) => {
            const o = A.p(cue, 0.4)
            if (o <= 0.001) return null
            const label = text.replace(/ ✓$/, '')
            const y = L.lines[i]
            const hb = pulse(A, 'buy', 1.0)
            return (
              <g key={cue} opacity={o}>
                {hb > 0.001 && <rect x={L.box[0] + 8} y={y - 26} width={L.box[2] - 16} height="36" rx="8" fill="var(--warning)" opacity={0.28 * hb} />}
                <Txt x={L.lx} y={y} s={19} w={800} anchor="start">{typ(label, A.p(cue, 0.6))}</Txt>
                <Check x={L.chk} y={y - 7} s={0.8 * (1 + 0.25 * hb)} o={A.p(cue, 0.4, 0.4)} />
              </g>
            )
          })}
          <Tag x={L.coded[0]} y={L.coded[1]} text={V.coded} o={A.p('coded', 0.45)} c="var(--text-secondary)" />
        </g>
      )}

      {/* b6–b7: the annex map at 0.7 (shapes scaled; labels full size) */}
      {mapO > 0.001 && (
        <g>
          <AnnexMap P={P} t={t} reduced={R} scale={V.annexScale} top={L.top} oAll={mapO}
            o={{ conduit: 1, fiber: 1, ruler: 1, optics: opticsOn }}
            lbl={{ ruler: 1, cable: 1, clinicPanel: 1, annexPanel: lcK, clinicCage: A.p('slots', 0.4) * (1 - opticsOn), annexCage: A.p('slots', 0.4) * (1 - opticsOn), clinicOptic: opticsOn, annexOptic: opticsOn }}
            names={{ cable: V.cable, clinicOptic: P ? V.annex.optic.p : V.annex.optic.d, annexOptic: P ? V.annex.optic.p : V.annex.optic.d, clinicCage: V.cage, annexCage: V.cage, annexPanel: P ? V.annex.panel.p : V.annex.panel.d, clinicPanel: V.annex.panel.d }}
            hi={{ sw: pulse(A, 'slots', 1.0), asw: pulse(A, 'slots', 1.0), cable: pulse(A, 'singlemode', 1.2), clinicCage: pulse(A, 'slots', 1.0), annexCage: pulse(A, 'slots', 1.0), clinicOptic: pulse(A, 'letters', 1.0), annexOptic: pulse(A, 'letters', 1.0), panel: pulse(A, 'lc', 1.0), apanel: pulse(A, 'lc', 1.0) }}
            link={{ o: linkO, state: linkState }} />
          {lcK > 0.001 && [pts.sw, pts.asw].map((p, i) => <Plug key={i} kind="lc" n={2} x={p[0] + 12} y={p[1] + 19} s={0.55} o={lcK} />)}
          <Burst x={pts.link[0]} y={pts.link[1]} s={A.since('instead') - 0.2} r={20} reduced={R} />
        </g>
      )}
      {/* the sale box → the order slip */}
      {saleO > 0.001 && (
        <g opacity={saleO * mapO}>
          <rect x={boxX} y={boxY} width={boxW} height={boxH} rx="12" fill="var(--surface)" stroke={morph > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth="2.5" strokeDasharray={morph > 0.5 ? undefined : '8 5'} />
          <Mono x={L.sale[0]} y={L.sale[1] + 7} s={L.ls} w={800} anchor="middle" o={1 - morph}>{V.sale}</Mono>
          <XBadge x={L.sale[0] + saleW / 2 - 6} y={L.sale[1] - saleH / 2 + 2} o={A.p('no', 0.4) * (1 - morph)} tone="neutral" />
          <Txt x={L.mm[0]} y={L.mm[1]} s={19} w={700} o={A.p('multimode', 0.4) * (1 - morph)} fill="var(--text-secondary)">{typ(V.saleTag, A.p('multimode', 0.6))}</Txt>
          {morph > 0.001 && (
            <g opacity={A.p('10gbaselr', 0.4, 0.3)}>
              {lettersK > 0.001 && <rect x={lrX - 4} y={lrY - L.ls - 2} width={cw * 2 + 8} height={L.ls + 10} rx="6" fill="var(--warning)" opacity={0.45 * lettersK} />}
              <Mono x={L.slipX} y={L.slipLines[0]} s={L.ls} w={800}>{typ(line1, A.p('10gbaselr', 0.9, 0.3))}</Mono>
              <Txt x={L.slipX} y={L.slipLines[1]} s={L.ls} w={700} anchor="start">{typ(V.order[1][0], A.p('thirteen', 0.7)) + typ(V.order[2][0], A.p('ethernet', 0.5))}</Txt>
              <Txt x={L.slipX} y={L.slipLines[2]} s={L.ls} w={700} anchor="start">{typ(V.order[3][0], A.p('lc', 0.3)) + typ(V.order[4][0], A.p('brand', 0.8))}</Txt>
              <Burst x={lrX + cw} y={lrY - 7} s={A.since('letters')} r={18} reduced={R} />
            </g>
          )}
        </g>
      )}
      {/* "read the letters": the glowing letters fly into the shortcut pill */}
      {flyK > 0.001 && flyK < 0.999 && <Mono x={mix(lrX, L.pill[0] - 10, flyK)} y={mix(lrY, L.pill[1] + 7, flyK)} s={L.ls} w={900} o={1 - flyK * 0.6}>LR</Mono>}
      <Tag x={L.pill[0]} y={L.pill[1]} text={typ(V.shortcut, A.p('fastest', 0.8, 0.5))} o={A.p('fastest', 0.4, 0.5) * mapO * (1 - A.p('#8', 0.3))} s={P ? 19 : 20} c="var(--purple-text)" glow={pulse(A, 'fastest', 1.4) * 0.5} />
    </g>
  )
}

registerAnims({ 'optic-slots': OpticSlots })

// ====================================================================================================================
// dac-rack (scene dac)
// ====================================================================================================================
// The rack is drawn in rack-local coordinates (the desktop's: x 80–320, top 60); phones translate it to x 150–390 and,
// from b2's "twinax", shrink its SHAPES to 0.8 at x 64–256 (labels are drawn outside the group, full size, at mapped points).
// The plan's phone x 24–220 leaves no room at the left for b5's breakout cables, so the shrunk rack sits at x 64.
const RACK = { x0: 80, x1: 320, top: 60, sw: 100, srv: 210, servers: [290, 335, 380, 425], inner: [100, 300] }

function House({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.2" strokeLinejoin="round" data-obj="building">
      <path d={`M ${x - 15} ${y - 6} L ${x} ${y - 20} L ${x + 15} ${y - 6} Z`} />
      <rect x={x - 12} y={y - 6} width="24" height="22" rx="2" />
    </g>
  )
}

// the noise-cancelling difference trace (the twist scene's lane 3, drawn small): a double line that steps up, ✓
function MiniTrace({ x, y, w, h, p = 1, ok = 0, o = 1 }) {
  if (o <= 0.001) return null
  const N = 40, base = y + h * 0.72, up = y + h * 0.3
  const pts = []
  for (let i = 0; i <= N * clamp(p); i++) {
    const q = i / N
    const v = q > 0.35 ? 1 : q > 0.3 ? (q - 0.3) / 0.05 : 0
    pts.push(`${(x + 14 + q * (w - 64)).toFixed(1)},${mix(base, up, v).toFixed(1)}`)
  }
  return (
    <g opacity={o} data-obj="difference trace">
      <rect x={x} y={y} width={w} height={h} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      <line x1={x + 14} y1={base} x2={x + w - 50} y2={base} stroke="var(--border)" strokeWidth="1.5" />
      {pts.length > 1 && <><polyline points={pts.join(' ')} fill="none" stroke="var(--text-primary)" strokeWidth="5" strokeLinejoin="round" /><polyline points={pts.join(' ')} fill="none" stroke="var(--surface)" strokeWidth="1.6" strokeLinejoin="round" /></>}
      <Check x={x + w - 26} y={y + h / 2} s={0.75} o={ok} />
    </g>
  )
}

// a lightning bolt (power)
function Bolt() {
  return <path d="M 4 -16 L -8 2 L 0 2 L -4 16 L 9 -3 L 1 -3 Z" fill="var(--warning)" stroke="var(--text-primary)" strokeWidth="1.8" strokeLinejoin="round" />
}
// a stopwatch whose hand has swept k of a turn
function Stopwatch({ x, y, k = 0, o = 1 }) {
  if (o <= 0.001) return null
  const a = -Math.PI / 2 + 2 * Math.PI * k
  return (
    <g opacity={o} data-obj="stopwatch">
      <rect x={x - 4} y={y - 24} width="8" height="6" rx="2" fill="var(--text-primary)" />
      <circle cx={x} cy={y} r="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" />
      {k > 0.005 && <path d={`M ${x} ${y} L ${x} ${y - 13} A 13 13 0 ${k > 0.5 ? 1 : 0} 1 ${x + 13 * Math.cos(a)} ${y + 13 * Math.sin(a)} Z`} fill="var(--warning)" opacity="0.5" />}
      <line x1={x} y1={y} x2={x + 12 * Math.cos(a)} y2={y + 12 * Math.sin(a)} stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )
}

function RackBody({ h, bright = 0, storeK = 0, storeO = 1, cageHi = 0, slotO = 1 }) {
  const { x0, x1, top, inner } = RACK
  const [ix0, ix1] = inner
  const box = (y0, hh, k) => <rect key={k} x={ix0} y={y0} width={ix1 - ix0} height={hh} rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.2" />
  const cage = (x, y, w, hh, k, hi = 0) => (
    <g key={k}>
      {hi > 0.001 && <rect x={x - 5} y={y - 5} width={w + 10} height={hh + 10} rx="5" fill="var(--warning)" opacity={0.35 * hi} />}
      <rect x={x} y={y} width={w} height={hh} rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.8" />
    </g>
  )
  const sx = 120 * (1 - storeK)
  return (
    <g data-obj="rack">
      {bright > 0.001 && <rect x={x0 - 8} y={top - 8} width={x1 - x0 + 16} height={h + 16} rx="14" fill="var(--warning)" opacity={0.25 * bright} />}
      <rect x={x0} y={top} width={x1 - x0} height={h} rx="8" fill={tint('var(--text-secondary)', 6)} stroke="var(--text-primary)" strokeWidth="2.5" />
      {[x0 + 10, x1 - 10].map(x => <g key={x}><line x1={x} y1={top + 6} x2={x} y2={top + h - 6} stroke="var(--text-secondary)" strokeWidth="2" />{Array.from({ length: Math.floor((h - 12) / 22) }, (_, i) => <line key={i} x1={x - 3} y1={top + 14 + i * 22} x2={x + 3} y2={top + 14 + i * 22} stroke="var(--text-secondary)" strokeWidth="1.5" />)}</g>)}
      {/* switch: QSFP cage left, copper ports, SFP+ cage right */}
      {box(RACK.sw - 20, 40, 'sw')}
      {cage(106, RACK.sw - 12, 40, 24, 'q')}
      {[0, 1, 2, 3, 4].map(i => <rect key={i} x={166 + i * 18} y={RACK.sw - 6} width="13" height="12" rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.5" />)}
      {cage(262, RACK.sw - 10, 34, 20, 'c1', cageHi)}
      {/* the storage server's slot (empty at first) */}
      <rect x={ix0} y={RACK.srv - 28} width={ix1 - ix0} height="56" rx="4" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" strokeDasharray="7 5" opacity={slotO * (1 - storeK)} />
      {storeK > 0.001 && (
        <g transform={`translate(${sx} 0)`} opacity={storeO * clamp(storeK * 2)} data-obj="storage server">
          {box(RACK.srv - 28, 56, 'st')}
          <g transform={`translate(140 ${RACK.srv}) scale(0.9)`}><Glyph kind="disks" c="var(--text-secondary)" /></g>
          {cage(262, RACK.srv - 10, 34, 20, 'c2', cageHi)}
        </g>
      )}
      {/* four servers lower in the rack (left cages for the breakout) */}
      {RACK.servers.map((y, i) => (
        <g key={i} data-obj="server">
          {box(y - 16, 32, `s${i}`)}
          {cage(106, y - 9, 34, 18, `sc${i}`)}
          <line x1={156} y1={y} x2={250} y2={y} stroke="var(--text-secondary)" strokeWidth="1.5" />
          <circle cx={284} cy={y} r="4" fill="var(--success)" opacity="0.6" />
        </g>
      ))}
    </g>
  )
}

function DacRack({ A, P, scene }) {
  const V = scene.visual
  const t = A.t, b = A.b, R = A.reduced
  const fs = P ? 19 : 20
  const rackH = P ? 400 : 410
  // phone: the rack shrinks on "twinax" (shapes only)
  const kS = P ? A.p('twinax', 0.6) : 0
  const s = 1 - 0.2 * kS
  const X0 = P ? mix(150, 64, kS) : 80
  const M = (x, y) => [X0 + (x - 80) * s, 60 + (y - 60) * s]
  const rackT = `translate(${X0 - 80 * s} ${60 - 60 * s}) scale(${s})`

  // ---------- b0 ----------
  const storeK = A.p('storage', 0.7)
  const b0O = A.p('#0', 0.1) * (1 - A.p('dac', 0.4))
  const meterO = A.p('meter', 0.4) * (1 - A.p('dac', 0.4))
  const slotsO = A.p('slots', 0.4) * (1 - A.p('dac', 0.4))
  const storeLblO = A.p('storage', 0.4, 0.4) * (1 - A.p('twinax', 0.4))
  const optO = A.p('optics', 0.45) * (1 - A.p('cheaper', 0.4))
  const overO = A.p('wasteful', 0.4) * (1 - A.p('cheaper', 0.4))

  // ---------- b1: the DAC (local rack coordinates) ----------
  const dacO = A.p('dac', 0.45)
  const plugK = A.p('plugs', 0.7)
  const beside = P ? [[370, 180], [370, 300]] : [[470, 170], [470, 290]]
  const seat = [[290, RACK.sw], [290, RACK.srv]]
  const ends = [0, 1].map(i => [mix(beside[i][0], seat[i][0], plugK), mix(beside[i][1], seat[i][1], plugK)])
  const front = e => [e[0] + 30, e[1]]
  const ghostO = A.p('ghost', 0.45) * (1 - A.p('twinax', 0.4))
  const ghostX = P ? 400 : 440
  const builtO = A.p('permanently', 0.4) * (1 - A.p('plugs', 0.4))
  const noLasO = A.p('lasers', 0.4) * (1 - A.p('twinax', 0.4))

  // ---------- b2–b3: twinax beside coax ----------
  const endsO = A.p('twinax', 0.5) * (1 - A.p('passive', 0.4))
  const tw0 = M(357, 155)
  const twK = A.p('twinax', 0.7)
  const TW = P ? [380, 200, 64] : [560, 190, 70]
  const CX = P ? [380, 380, 64] : [560, 390, 70]
  const twX = mix(tw0[0], TW[0], twK), twY = mix(tw0[1], TW[1], twK)
  const coaxO = A.p('coax', 0.45) * endsO
  const condHi = Math.max(pulse(A, 'two', 1.2), pulse(A, 'pair', 0.6), pulse(A, 'pair', 1.2) * 0.8, b === 3 ? pulse(A, 'two3', 1.2) : 0)
  const traceO = A.p('noisecancelling', 0.4) * endsO
  const speedsO = A.p('ten', 0.4) * (1 - A.p('lookalike', 0.4))
  const speedT = A.on('hundred') ? typ(V.speeds[1][0], A.p('hundred', 0.9)) : V.speeds[0][0]
  const lookO = A.p('lookalike', 0.4) * (1 - A.p('passive', 0.4))

  // ---------- b4: passive DAC, then a picture comparing it with b0's "two optics + fiber" ----------
  const b4O = A.p('passive', 0.4) * (1 - A.p('size', 0.4))
  const passO = A.p('passive', 0.4) * (1 - A.p('cheapest', 0.4))
  const brkO4 = A.p('five', 0.4) * (1 - A.p('cheapest', 0.4)) + A.p('long', 0.4) * (b === 4 ? 1 : 0)
  const longK = A.p('long', 0.8)
  const cmpO = A.p('cheapest', 0.45) * (1 - A.p('long', 0.45))
  const fibO = A.p('fiber', 0.45)
  const aocO = A.p('aoc', 0.45)
  const endsHi = pulse(A, 'ends', 1.2)
  // "its length is fixed": the server end pulls toward a server one rack unit lower and stops short (red ✕);
  // "replace the whole cable": the whole DAC lifts out and a new one drops in
  const stretchK = b === 4 ? A.p('fixed', 0.7) * (1 - A.p('whole', 0.3)) : 0
  const liftK = b === 4 ? A.p('whole', 0.6) : 0
  const dropK = b === 4 ? A.p('whole', 0.6, 0.6) : 1
  const swapped = b === 4 && A.on('whole', 0.6)

  // ---------- b5: sizes, the breakout (drawn to the right of the rack), the annex strip ----------
  const sizeO = A.p('size', 0.45)
  const dac2O = A.p('sfp28', 0.45)
  const brkO = A.p('breakout', 0.45)
  const qK = A.p('qsfp', 0.6)
  const sK = A.p('srv5', 0.6)
  const srvLit = A.on('srv5', 0.5) ? 1 : 0
  const stripO = A.p('annex', 0.45)

  const G = P ? {
    tags: [140, 106, 216], meter: [136, 128, 157], store: [270, 496], opt: [[440, 202], [440, 244]], cord: [440, 300], $x: 494, over: [458, 500],
    built: [270, 530], nolas: [270, 530], twLbl: [380, 294], cxLbl: [380, 474], trace: [260, 494, 240, 60], speeds: [270, 600, 'middle'],
    badge2: [446, 144], badge1: [446, 324], look: [270, 600],
    passive: [[300, 104], [300, 130]], brk: [300, 210, 390, 474], tooLong: [420, 246], aoc: [[300, 330], [470, 330]], aocS: 0.45,
    cmp: { xd: 170, xo: 390, head: 420, lbl: 464, rows: [512, 562, 612], dacEnds: [130, 210], s: 0.4, cap: 34 }, aocLbl: [270, 616],
    size: [304, 140], dac2: [[440, 222], [440, 302]], dac2Lbl: [440, 352],
    brk5: { sw: [40, 450, 48, 60], q: [130, 480], qs: 0.7, port: [130, 532], ends: [330, [420, 460, 500, 540]], es: 0.45, srv: 390, g: 424 },
    strip: { b: [40, 330], y: 616, x: [70, 300], lbl: [185, 600], stub: [632, 70, 120], x$: 126, few: [140, 638] },
  } : {
    tags: [336, 106, 216], meter: [330, 342, 157], store: [336, 252], opt: [[540, 206], [540, 248]], cord: [660, 228], $x: 594, over: [580, 330],
    built: [560, 238], nolas: [500, 166], twLbl: [476, 196], cxLbl: [476, 396], trace: [652, 300, 256, 70], speeds: [912, 492, 'end'],
    badge2: [634, 130], badge1: [634, 330], look: [560, 291],
    passive: [[380, 100]], brk: [400, 166, 520, 640], tooLong: [590, 200], aoc: [[440, 330], [640, 330]], aocS: 0.5,
    cmp: { xd: 540, xo: 780, head: 250, lbl: 300, rows: [352, 408, 462], dacEnds: [490, 590], s: 0.45, cap: 470 }, aocLbl: [540, 384],
    size: [380, 160], dac2: [[560, 100], [560, 210]], dac2Lbl: [640, 160],
    brk5: { sw: [372, 300, 54, 70], q: [476, 335], qs: 0.8, port: [476, 394], ends: [686, [275, 315, 355, 395]], es: 0.5, srv: 746, g: 782 },
    strip: { b: [655, 905], y: 470, x: [675, 885], lbl: [780, 456], stub: [486, 675, 710], x$: 716, few: [730, 492] },
  }

  // the rack DAC's ends in b4 (stretch toward the next server, lift out, drop in new)
  const liftDx = 70 * liftK, liftDy = -30 * liftK
  const dacEnds = swapped
    ? ends.map(e => [e[0], e[1] - 60 * (1 - dropK)])
    : [[ends[0][0] + liftDx, ends[0][1] + liftDy], [ends[1][0] + liftDx, ends[1][1] + liftDy + 36 * stretchK]]
  const dacAlpha = swapped ? dropK : 1 - liftK

  return (
    <g data-obj="dac scene">
      {/* the rack (shapes; phone shrinks it from "twinax") */}
      <g transform={rackT}>
        <RackBody h={rackH} bright={pulse(A, 'rack', 1.1)} storeK={storeK} cageHi={pulse(A, 'slots', 1.1) + 0.6 * pulse(A, 'plugs', 1.0)} />
        {/* b4 "length is fixed": the cage one rack unit lower that the DAC can't reach */}
        {b === 4 && stretchK > 0.001 && <rect x={250} y={RACK.servers[0] - 14} width="58" height="28" rx="4" fill="none" stroke="var(--text-primary)" strokeWidth="2.6" strokeDasharray="6 4" opacity={stretchK} />}
        {/* the DAC: two module ends, the cable loops out to the right */}
        {dacO > 0.001 && (
          <g opacity={dacO * dacAlpha}>
            <FanCable a={[...front(dacEnds[0]), 1]} ends={[[...front(dacEnds[1]), 1]]} horiz sag={50 - 30 * stretchK} p={A.p('dac', 0.6)} />
            {dacEnds.map((e, i) => <Optic key={i} x={e[0]} y={e[1]} rot={-90} s={0.5} face="none" />)}
            {[0, 1].map(i => { const f = front(dacEnds[i]); const k = pulse(A, 'permanently', 1.2); return k > 0.001 && <circle key={`j${i}`} cx={f[0]} cy={f[1]} r="11" fill="var(--warning)" opacity={0.45 * k} /> })}
          </g>
        )}
        {b === 4 && <XBadge x={330} y={(RACK.srv + 36 + RACK.servers[0] - 14) / 2 + 2} s={1.1} o={stretchK} />}
        {[0, 1].map(i => <Optic key={`g${i}`} x={ghostX} y={seat[i][1]} rot={-90} s={0.5} dashed o={ghostO} />)}
      </g>

      {/* b0: Dana's fifth question, "What does it cost?" (a FiveQs callback chip, ~3 s), lit on "cost" */}
      {(() => {
        const o = A.p('fifth', 0.3) * (1 - A.p('rack', 0.4, 0.3))
        if (o <= 0.001) return null
        const [cx, cy, an] = P ? [270, 520, 'middle'] : [920, 50, 'end']
        const W = tw('What does it cost?', fs) + 70, H = P ? 34 : 36
        const x0 = an === 'end' ? cx - W : cx - W / 2
        const g = pulse(A, 'cost5', 1.2)
        return (
          <g>
            {g > 0.001 && <rect x={x0 - 6} y={cy - H / 2 - 6} width={W + 12} height={H + 12} rx={H / 2 + 6} fill="var(--warning)" opacity={0.35 * g * o} />}
            <FiveQs P={P} chip={4} chipAt={[cx, cy, an]} chipO={o} />
          </g>
        )
      })()}
      {/* b0: tags, the overkill optics */}
      <g opacity={b0O}>
        {[['sw', G.tags[1]], ['srv', G.tags[2]]].map(([k, y]) => <Txt key={k} x={G.tags[0]} y={y} s={19} w={800} anchor={P ? 'end' : 'start'} o={slotsO}>{V.cage}</Txt>)}
        <g opacity={meterO}>
          <path d={`M ${G.meter[0] + (P ? 6 : -6)} 120 L ${G.meter[0]} 120 L ${G.meter[0]} 180 L ${G.meter[0] + (P ? 6 : -6)} 180`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
          <Txt x={G.meter[1]} y={G.meter[2]} s={fs} w={800} anchor={P ? 'end' : 'start'}>{V.oneMeter}</Txt>
        </g>
      </g>
      <Txt x={G.store[0]} y={G.store[1]} s={19} w={700} anchor={P ? 'middle' : 'start'} o={storeLblO} fill="var(--text-secondary)">{V.server}</Txt>
      <g opacity={optO} data-obj="optics and cord">
        {G.opt.map(([x, y], i) => <g key={i}><Optic x={x} y={y} rot={-90} s={P ? 0.5 : 0.6} /><Txt x={G.$x} y={y + 7} s={fs} w={900} anchor="start">{V.price}</Txt></g>)}
        <circle cx={G.cord[0]} cy={G.cord[1]} r={P ? 20 : 26} fill="none" stroke="var(--text-primary)" strokeWidth="3" />
        <circle cx={G.cord[0]} cy={G.cord[1]} r={P ? 13 : 18} fill="none" stroke="var(--text-primary)" strokeWidth="2" />
        <Txt x={P ? G.$x : G.cord[0] + 40} y={G.cord[1] + 7} s={fs} w={900} anchor="start">{V.price}</Txt>
      </g>
      <Tag x={G.over[0]} y={G.over[1]} text={V.overkill} o={overO} c="var(--warning)" tc="var(--text-primary)" fill={tint('var(--warning)', 16)} />

      {/* b1 tags */}
      <Tag x={G.built[0]} y={G.built[1]} text={V.builtIn} o={builtO} anchor={P ? 'middle' : 'start'} />
      <Txt x={G.nolas[0]} y={G.nolas[1]} s={fs} w={800} anchor={P ? 'middle' : 'start'} o={noLasO}>{`${V.noLasers} ✓`}</Txt>

      {/* b2–b3: twinax and coax end views */}
      {endsO > 0.001 && (
        <g opacity={endsO}>
          <CableEnd P={P} x={twX} y={twY} r={TW[2]} scaleShapes={Math.max(0.05, twK)} kind="twinax" hi={{ conductor: condHi, shield: pulse(A, 'shield', 1.2) }}
            labelSide={P ? 'none' : 'right'} labels={[['conductor', 'two conductors', A.p('two', 0.4)], ['shield', 'shared shield', A.p('shield', 0.4)]]} />
          <Txt x={P ? G.twLbl[0] : G.twLbl[0]} y={G.twLbl[1]} s={fs} w={800} anchor={P ? 'middle' : 'end'} o={A.p('twinax', 0.4, 0.4)}>{V.ends.twinax}</Txt>
          <g opacity={coaxO}>
            <CableEnd P={P} x={CX[0]} y={CX[1]} r={CX[2]} kind="coax" labelSide="none" hi={{ conductor: pulse(A, 'one', 1.2) }} />
            <Txt x={G.cxLbl[0]} y={G.cxLbl[1]} s={fs} w={800} anchor={P ? 'middle' : 'end'}>{V.ends.coax}</Txt>
          </g>
          {/* conductor counts (b3) */}
          {[[G.badge1, V.counts[0]], [G.badge2, V.counts[1]]].map(([[x, y], [n, cue]]) => {
            const o = pop(A, cue)
            return o > 0.001 && (
              <g key={cue} opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * o})`}>
                <circle r="17" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2.5" />
                <Txt x={0} y={8} s={22} w={900}>{n}</Txt>
              </g>
            )
          })}
          <MiniTrace x={G.trace[0]} y={G.trace[1]} w={G.trace[2]} h={G.trace[3]} p={A.p('noisecancelling', 1.0)} ok={A.p('noisecancelling', 0.4, 0.9)} o={traceO} />
        </g>
      )}
      <Txt x={G.speeds[0]} y={G.speeds[1]} s={fs} w={800} anchor={G.speeds[2]} o={speedsO}>{speedT}</Txt>
      <Tag x={G.look[0]} y={G.look[1]} text={V.lookAlike} o={lookO} c="var(--warning)" fill={tint('var(--warning)', 16)} glow={pulse(A, 'lookalike', 1.0) * 0.5} />

      {/* b4: passive DAC, its reach, then DAC vs "two optics + fiber" as pictures (cost, power, delay); then the AOC */}
      {b4O > 0.001 && (
        <g opacity={b4O}>
          {P
            ? <g opacity={passO}><Txt x={G.passive[0][0]} y={G.passive[0][1]} s={19} w={800} anchor="start">passive:</Txt><Txt x={G.passive[1][0]} y={G.passive[1][1]} s={19} w={700} anchor="start" o={A.p('passive', 0.4, 0.3)} fill="var(--text-secondary)">no electronics</Txt></g>
            : <Tag x={G.passive[0][0]} y={G.passive[0][1]} text={V.passive} anchor="start" o={passO} />}
          {/* the DAC's reach: a short bracket (on "five"); on "long" it stretches and stops */}
          {brkO4 > 0.001 && (() => {
            const [x0, y, x1, x2] = G.brk
            const xe = mix(x1, x2, longK)
            return (
              <g opacity={Math.min(1, brkO4)} data-obj="reach bracket">
                <path d={`M ${x0} ${y - 8} L ${x0} ${y + 8} M ${x0} ${y} L ${x1} ${y} M ${x1} ${y - 8} L ${x1} ${y + 8}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" />
                {longK > 0.001 && <line x1={x1} y1={y} x2={xe} y2={y} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="6 5" />}
                {longK > 0.001 && <XBadge x={xe + 18} y={y} s={0.6} tone="neutral" o={A.p('long', 0.3, 0.7)} />}
                <Txt x={(x0 + x1) / 2} y={y - 14} s={19} w={700} fill="var(--text-secondary)">5–7 m</Txt>
                <Txt x={G.tooLong[0]} y={G.tooLong[1]} s={19} w={800} o={A.p('long', 0.4, 0.6)}>{V.tooLong}</Txt>
              </g>
            )
          })()}
          {cmpO > 0.001 && (() => {
            const C = G.cmp
            const [r0, r1, r2] = C.rows
            const coin = (x, y, i, o, top) => o > 0.001 && (
              <g key={i} opacity={o}>
                <path d={`M ${x - 21} ${y - i * 12} L ${x - 21} ${y - i * 12 + 6} A 21 10 0 0 0 ${x + 21} ${y - i * 12 + 6} L ${x + 21} ${y - i * 12}`} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.2" />
                <ellipse cx={x} cy={y - i * 12} rx="21" ry="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.2" />
                {top && <Txt x={x} y={y - i * 12 + 6} s={18} w={900}>$</Txt>}
              </g>
            )
            const hop = b === 4 ? bump(A.since('whole') - 0.3, 1.0) : 0
            return (
              <g opacity={cmpO} data-obj="dac vs optics">
                {/* heads: a DAC, and b0's pair of optics + a fiber coil */}
                <FanCable a={[C.dacEnds[0] + 28 * C.s * 2, C.head, 1]} ends={[[C.dacEnds[1] - 28 * C.s * 2, C.head, -1]]} horiz sag={0} />
                <Optic x={C.dacEnds[0]} y={C.head} rot={-90} s={C.s} face="none" />
                <Optic x={C.dacEnds[1]} y={C.head} rot={90} s={C.s} face="none" />
                <Optic x={C.xo - 40 + 28 * hop} y={C.head - 14 - 22 * hop} rot={-90} s={C.s} hi={hop} />
                <Optic x={C.xo - 40} y={C.head + 14} rot={-90} s={C.s} />
                <circle cx={C.xo + 44} cy={C.head} r={P ? 15 : 18} fill="none" stroke="var(--text-primary)" strokeWidth="2.6" />
                <circle cx={C.xo + 44} cy={C.head} r={P ? 9 : 11} fill="none" stroke="var(--text-primary)" strokeWidth="2" />
                <Txt x={C.xd} y={C.lbl} s={19} w={800}>DAC</Txt>
                <Txt x={C.xo} y={C.lbl} s={19} w={800}>optics + fiber</Txt>
                {/* cheapest: one coin vs three */}
                {/* row captions (row headers, left of the DAC column) */}
                {['cost', 'power', 'delay'].map((w, i) => <Txt key={w} x={C.cap} y={C.rows[i] + 7} s={19} w={700} anchor={P ? 'start' : 'end'} fill="var(--text-secondary)" o={A.p(['cheapest', 'power', 'delay'][i], 0.4)}>{w}</Txt>)}
                {coin(C.xd, r0, 0, A.p('cheapest', 0.3, 0.1), true)}
                {[0, 1, 2].map(i => coin(C.xo, r0, i, A.p('cheapest', 0.3, 0.25 + i * 0.2), i === 2))}
                {/* power: both bolts appear, the DAC's dims */}
                <g transform={`translate(${C.xd} ${r1})`} opacity={A.p('power', 0.3) * (1 - 0.72 * A.p('power', 0.8, 0.4))}><Bolt /></g>
                <g transform={`translate(${C.xo} ${r1})`} opacity={A.p('power', 0.3)}><Bolt /></g>
                {/* delay: two stopwatches, the DAC's hand barely moves */}
                <Stopwatch x={C.xd} y={r2} k={0.06 * A.p('delay', 0.8)} o={A.p('delay', 0.3)} />
                <Stopwatch x={C.xo} y={r2} k={0.3 * A.p('delay', 1.2)} o={A.p('delay', 0.3)} />
              </g>
            )
          })()}
          {fibO > 0.001 && (() => {
            const [[ax, ay], [bx, by]] = G.aoc
            const f0 = ax + 60 * G.aocS + 4, f1 = bx - 60 * G.aocS - 4
            const ph = R ? 0.5 : (t * 0.6) % 1
            return (
              <g data-obj="aoc">
                <line x1={mix((f0 + f1) / 2, f0, A.p('fiber', 0.5))} y1={ay} x2={mix((f0 + f1) / 2, f1, A.p('fiber', 0.5))} y2={by} stroke="var(--text-primary)" strokeWidth="3" opacity={fibO} />
                <circle cx={mix(f0, f1, ph)} cy={ay} r="4.5" fill="var(--text-primary)" opacity={0.6 * fibO} />
                <Optic x={ax} y={ay} rot={-90} s={G.aocS} face="none" o={aocO} hi={endsHi} />
                <Optic x={bx} y={by} rot={90} s={G.aocS} face="none" o={aocO} hi={endsHi} />
              </g>
            )
          })()}
          {!P && <Txt x={G.aocLbl[0]} y={G.aocLbl[1]} s={19} w={800} o={aocO}>{V.aoc.d}</Txt>}
        </g>
      )}
      {P && <Txt x={G.aocLbl[0]} y={G.aocLbl[1]} s={19} w={800} o={aocO * (1 - A.p('size', 0.4))}>{typ(V.aoc.p, A.p('aoc', 0.9))}</Txt>}

      {/* b5: sizes, the 25G DAC, the breakout (to the right of the rack), the annex strip */}
      {(() => {
        const [x, y] = M(...(P ? [430, 200] : [380, 160]))
        return <Txt x={P ? G.size[0] : x} y={P ? G.size[1] : y} s={19} w={800} anchor="start" o={sizeO}>{typ(V.sizes[0][0], A.p('size', 0.6))}</Txt>
      })()}
      {dac2O > 0.001 && (
        <g opacity={dac2O}>
          <FanCable a={[G.dac2[0][0] + 30 * (P ? 0.9 : 1), G.dac2[0][1], 1]} ends={[[G.dac2[1][0] + 30 * (P ? 0.9 : 1), G.dac2[1][1], 1]]} horiz sag={P ? 40 : 50} />
          {G.dac2.map(([x, y], i) => <Optic key={i} x={x} y={y} rot={-90} s={P ? 0.45 : 0.5} face="none" />)}
          <Txt x={G.dac2Lbl[0]} y={G.dac2Lbl[1]} s={19} w={800} anchor={P ? 'middle' : 'start'}>{V.sizes[1][0]}</Txt>
        </g>
      )}
      {brkO > 0.001 && (() => {
        const B = G.brk5
        const [sx, sy, sw, sh] = B.sw
        const qx = B.q[0] + 30 * (1 - qK)
        const qFront = qx + (60 + 4) * B.qs
        const ex = B.ends[0] - 22 * (1 - sK)
        const eF = B.ends[1].map(y => [ex - (56 + 4) * B.es, y, -1])
        return (
          <g opacity={brkO} data-obj="breakout dac">
            {/* the switch's 40 Gbps port */}
            <rect x={sx} y={sy} width={sw} height={sh} rx="6" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.2" />
            <rect x={sx + sw - 14} y={sy + sh / 2 - 16} width="12" height="32" rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="1.8" />
            <FanCable a={[qFront, B.q[1], 1]} ends={eF} horiz sag={P ? 40 : 50} p={A.p('breakout', 0.8)} />
            <Optic x={qx} y={B.q[1]} rot={-90} s={B.qs} kind="qsfp" face="none" hi={pulse(A, 'qsfp', 1.0) + pulse(A, 'fortygig', 1.0)} />
            <Txt x={B.port[0]} y={B.port[1]} s={19} w={800} o={A.p('fortygig', 0.4)}>{V.port}</Txt>
            {B.ends[1].map((y, i) => (
              <g key={i}>
                <Optic x={ex} y={y} rot={90} s={B.es} face="none" />
                <MiniServer x={B.srv} y={y} lit={srvLit} glow={pulse(A, 'srv5', 1.0)} o={A.p('breakout', 0.4, 0.3)} />
                <Txt x={B.g} y={y + 7} s={19} w={800} anchor="start" o={A.p('breakout', 0.4, 0.5)}>10G</Txt>
              </g>
            ))}
          </g>
        )
      })()}
      {stripO > 0.001 && (() => {
        const S = G.strip
        // the DAC stub starts growing on "single-mode" (so it reads before the scene ends) and gets its ✕ on "far"
        const stubK = A.p('singlemode', 1.2, 0.6)
        const lbl = typ(V.strip.dist[0], A.p('fifty', 0.4)) + (A.on('singlemode') ? typ(` · ${V.strip.fiber[0]}`, A.p('singlemode', 0.6)) : '')
        return (
          <g opacity={stripO} data-obj="annex strip">
            <House x={S.b[0]} y={S.y} />
            <House x={S.b[1]} y={S.y} />
            {pulse(A, 'singlemode', 1.2) > 0.001 && <line x1={S.x[0]} y1={S.y} x2={S.x[1]} y2={S.y} stroke="var(--warning)" strokeWidth="10" strokeLinecap="round" opacity={0.35 * pulse(A, 'singlemode', 1.2)} />}
            <line x1={S.x[0]} y1={S.y} x2={mix(S.x[0], S.x[1], A.p('annex', 0.7))} y2={S.y} stroke="var(--text-primary)" strokeWidth="3" />
            <Txt x={S.lbl[0]} y={S.lbl[1]} s={P ? 19 : 20} w={800}>{lbl}</Txt>
            {stubK > 0.001 && (
              <g>
                <line x1={S.stub[1]} y1={S.stub[0]} x2={mix(S.stub[1], S.stub[2], stubK)} y2={S.stub[0]} stroke="var(--text-secondary)" strokeWidth="7" strokeLinecap="round" />
                <XBadge x={S.x$} y={S.stub[0]} s={0.55} tone="neutral" o={pop(A, 'far', 0.35)} />
                <Txt x={S.few[0]} y={S.few[1]} s={19} w={700} anchor="start" o={A.p('singlemode', 0.4, 1.4)} fill="var(--text-secondary)">{V.strip.stub}</Txt>
              </g>
            )}
          </g>
        )
      })()}
    </g>
  )
}

registerAnims({ 'dac-rack': DacRack })

// ====================================================================================================================
// plenum-air (scene plenum)
// ====================================================================================================================
// Floor 1 (the annex's kennel office) is drawn from frame 1 at its final place; floor 2, the wall cavities, the riser and
// the air handler draw on b1's first word. The plenum band labels are drawn here (not with Section's bandLabels) so they
// sit above the cables that run through the bands. The burning cable of b1–b2 is a generic demo cable in floor 2's
// plenum; the quote's desk run (floor 1) keeps its CM print until b5 changes the quote.
function plenumGeo(P) {
  return P ? {
    desk: [380, 612], deskLbl: [380, 572, 'middle'], run: [[356, 604], [300, 604], [300, 444], [60, 444]],
    card: [24, 24, 376, 126], card5: [24, 20, 376, 134], cardLines: [52, 88, 124], cardX: 40, chip: [24, 30, 376, 32], chipAt: [506, 176, 'end'],
    tile: [[40, 500], [40, 524]], bandLbl: [[40, 184], [40, 424]],
    demo: [[60, 196], [455, 196]], flame: [257, 196], pvc: [[300, 252], [300, 276]], code: [60, 112],
    cmpTag: [300, 246], riserCable: [[485, 636], [485, 166]], riserLbl: [506, 152, 'end'], arrow: [455, 630, 410, 402], runSeg: 2,
    podium: { x: [44, 200, 356], w: 140, base: 420, h: [200, 135, 70], verdict: [[270, 454], [270, 480]], cost: [114, 204], slots: { y: 534, h: 40, lbl: 598 }, line: [40, 56], backdrop: [24, 176, 492, 436] },
    bad: [[290, 444], [410, 444]], badX: [430, 444], wall: [[250, 222], [250, 374]], cmTag: [274, 304],
    cmOk: [[60, 610], [200, 610]], cmOkTag: [130, 584],
    pills: { plenum: [350, 444, 'middle'], riser: [460, 492, 'end'], wall: [300, 340, 'start'] },
    fiber: [[60, 414], [440, 414]], check: [470, 116],
  } : {
    desk: [120, 446], deskLbl: [152, 458, 'start'], run: [[100, 434], [100, 318], [460, 318]],
    card: [60, 90, 460, 150], card5: [60, 142, 600, 114], cardLines: [126, 168, 208], cardX: 84, chip: [40, 30, 320, 34], chipAt: [920, 50, 'end'],
    tile: [[330, 370]], bandLbl: [[76, 100], [76, 300]],
    demo: [[360, 108], [720, 108]], flame: [540, 108], pvc: [[540, 170]], code: [360, 214],
    cmpTag: [540, 150], riserCable: [[778, 466], [778, 84]], riserLbl: [790, 66, 'middle'], arrow: [808, 452, 292, 284], runSeg: 1,
    podium: { x: [250, 410, 570], w: 140, base: 340, h: [200, 135, 70], verdict: [[480, 374]], cost: [320, 122], slots: { y: 408, h: 40, lbl: 474 }, line: [40, 56], backdrop: [226, 96, 512, 392] },
    bad: [[500, 318], [700, 318]], badX: [725, 318], wall: [[300, 142], [300, 254]], cmTag: [322, 196],
    cmOk: [[560, 452], [700, 452]], cmOkTag: [630, 422],
    pills: { plenum: [600, 318, 'middle'], riser: [748, 200, 'end'], wall: [322, 238, 'start'] },
    fiber: [[330, 290], [740, 290]], check: [690, 170],
  }
}

// ONE jacket print per cable run (panel round 1: repeated prints were unreadable on phones), centred on segment `seg`
function RunPrint({ pts, seg = 0, text, o = 1, glow = 0, show = true }) {
  if (!show || o <= 0.001 || !text) return null
  const [a, q] = [pts[seg], pts[seg + 1]]
  const cx = (a[0] + q[0]) / 2, cy = (a[1] + q[1]) / 2
  const unit = `… ${text} …`
  const w = tw(unit, 19, 0.55)
  return (
    <g opacity={o}>
      {glow > 0.001 && <rect x={cx - w / 2 - 6} y={cy - 11} width={w + 12} height="22" rx="5" fill="var(--warning)" opacity={0.45 * glow} />}
      <Txt x={cx} y={cy + 7} s={19} w={800}>{unit}</Txt>
    </g>
  )
}

// a conduit seen end-on with water lying in it and the fiber above the water (plenum b5's "wet conduit")
function WetConduit({ x, y, o = 1, t = 0, reduced }) {
  if (o <= 0.001) return null
  const ph = reduced ? 0 : t * 3
  const wave = Array.from({ length: 9 }, (_, i) => `${(x - 12 + i * 3).toFixed(1)},${(y + 4 + 1.6 * Math.sin(ph + i)).toFixed(1)}`).join(' ')
  return (
    <g opacity={o} data-obj="wet conduit">
      <clipPath id={`wc${Math.round(x)}`}><circle cx={x} cy={y} r="12" /></clipPath>
      <g clipPath={`url(#wc${Math.round(x)})`}><rect x={x - 13} y={y + 4} width="26" height="10" fill="var(--accent-blue)" opacity="0.55" /></g>
      <polyline points={wave} fill="none" stroke="var(--accent-blue)" strokeWidth="1.8" />
      <circle cx={x} cy={y} r="13" fill="none" stroke="var(--text-primary)" strokeWidth="2.4" />
      <circle cx={x} cy={y - 4} r="3" fill="var(--text-primary)" />
    </g>
  )
}

function Flame({ x, y, s = 1, o = 1, t = 0, reduced }) {
  if (o <= 0.001 || s <= 0.02) return null
  const f = reduced ? 1 : 1 + 0.08 * Math.sin(t * 13)
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s * f} ${s})`} data-obj="flame">
      <path d="M 0 -30 C 10 -18 16 -10 12 0 C 9 7 -9 7 -12 0 C -15 -9 -6 -14 -4 -24 C -2 -17 2 -16 0 -30 Z" fill={FAULT} opacity="0.85" />
      <path d="M 0 -14 C 5 -8 6 -3 4 1 C 2 4 -2 4 -4 1 C -5 -3 -2 -7 0 -14 Z" fill="var(--warning)" />
    </g>
  )
}

function CodeBook({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="2.3" strokeLinejoin="round" data-obj="code book">
      <path d={`M ${x - 13} ${y - 14} L ${x + 11} ${y - 14} L ${x + 11} ${y + 14} L ${x - 13} ${y + 14} Z`} />
      <path d={`M ${x - 8} ${y - 14} L ${x - 8} ${y + 14}`} />
      <path d={`M ${x - 3} ${y - 5} L ${x + 6} ${y - 5} M ${x - 3} ${y + 1} L ${x + 6} ${y + 1}`} strokeLinecap="round" />
    </g>
  )
}

function OneWay({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="one-way sign">
      <rect x={x - 22} y={y - 11} width="44" height="22" rx="4" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.2" />
      <path d={`M ${x - 13} ${y} L ${x + 9} ${y} M ${x + 3} ${y - 6} L ${x + 10} ${y} L ${x + 3} ${y + 6}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function OfficeDesk({ x, y, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="office desk">
      {glow > 0.001 && <circle cx={x} cy={y - 6} r="34" fill="var(--warning)" opacity={0.3 * glow} />}
      <path d={`M ${x - 30} ${y - 6} L ${x + 30} ${y - 6} M ${x - 24} ${y - 6} L ${x - 24} ${y + 18} M ${x + 24} ${y - 6} L ${x + 24} ${y + 18}`} fill="none" stroke="var(--text-secondary)" strokeWidth="3" strokeLinecap="round" />
      <rect x={x - 12} y={y - 26} width="24" height="16" rx="2" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
    </g>
  )
}

function PlenumAir({ A, P, scene }) {
  const V = scene.visual
  const t = A.t, b = A.b, R = A.reduced
  const L = plenumGeo(P)
  const fs = P ? 19 : 20
  const Q = V.quote

  // ---------- stage ----------
  const upK = A.p('buildings', 0.6)
  const sec = { f2: upK, wall: upK, riser: upK, handler: upK }
  const air = A.p('return', 0.5)
  const fan = A.on('fan')
  const officeHi = pulse(A, 'annex', 1.1)

  // ---------- the quote card (b0), the chip (b1–b3), the ladder (b4), the card again (b5) ----------
  const foldK = A.p('buildings', 0.6)
  const cardBack = A.p('q5', 0.6)
  const cardO0 = A.p('quote', 0.45)
  const [cx0, cy0, cw0, ch0] = L.card, [hx0, hy0, hw0, hh0] = L.chip
  const cardRect = b === 0 || (b === 1 && foldK < 0.999)
    ? [mix(cx0, hx0, foldK), mix(cy0, hy0, foldK), mix(cw0, hw0, foldK), mix(ch0, hh0, foldK)]
    : b === 5 ? [mix(hx0, L.card5[0], cardBack), mix(hy0, L.card5[1], cardBack), mix(hw0, L.card5[2], cardBack), mix(hh0, L.card5[3], cardBack)] : null
  const chipO = b >= 1 && b <= 3 ? A.p('buildings', 0.3, 0.4) : 0
  // b4 (round 2): on "rule" the building dims to 30% and the rank podium builds centre-frame; on "fiber" the podium
  // leaves (a one-line "CMP > CMR > CM" stays in the corner) and the building returns for OFNP
  const podO = b === 4 ? A.p('rule', 0.45) * (1 - A.p('fiber', 0.5)) : 0
  const bldO = 1 - 0.7 * podO
  const lineO = b === 4 ? A.p('fiber', 0.5, 0.3) : b === 5 ? 1 - A.p('q5', 0.4) : 0
  const line2 = A.on('cm') ? Q.line2[1][0] : Q.line2[0][0]
  const line2P = A.on('cm') ? 1 : A.p('desk', 0.6)

  // ---------- the desk run (floor 1, the quote's cable) ----------
  const runP = A.p('ceiling', 1.0)
  const runPrint = A.on('cmp5') ? V.printCmp.replace(/^… | …$/g, '') : V.print.replace(/^… | …$/g, '')

  // ---------- b1–b2: the demo cable that burns ----------
  const demoP = A.p('burns', 0.4)
  const demoPrint = b >= 3 && A.on('printed') ? 'CMP' : A.on('plenumrated') ? 'CAT 6 · CMP' : 'CAT 6 · CM'
  const flameS = A.p('burns', 0.4, 0.3) * (1 - 0.75 * A.p('resists', 1.2))
  const flameO = 1 - A.p('#3', 0.5)
  const smokeK = A.p('smoke', 2.4)
  const smoke = b >= 1 && b <= 2 ? { o: A.p('smoke', 0.4) * (0.65 + 0.35 * A.p('toxic', 0.6)), k: smokeK, vents: A.p('smoke', 0.6, 1.4), thin: A.p('less', 1.0) } : null

  // ---------- b3: the three ratings ----------
  const cmrP = A.p('cmr', 0.9)
  const othersDim = 1 - 0.6 * A.p('others', 0.5)
  const tagsOut = 1 - A.p('q5', 0.4)
  const badO = A.p('never', 0.4) * (1 - A.p('anywhere', 0.5))
  // the PVC label leaves when the demo cable turns plenum-rated (it would contradict the new print)
  const pvcO = A.p('pvc', 0.4) * (1 - A.p('plenumrated', 0.4))

  // ---------- b5 ----------
  const strikeK = A.p('changes', 0.6)

  return (
    <g data-obj="plenum scene">
      <g opacity={bldO}>
      <Section P={P} t={t} reduced={R} o={sec} air={air} fan={fan} handlerHi={pulse(A, 'handler', 1.2)} riserHi={pulse(A, 'shafts', 1.4)} wallHi={pulse(A, 'cmwall', 1.2)} smoke={smoke}>
        {/* the office desk and the quote's desk run */}
        <OfficeDesk x={L.desk[0]} y={L.desk[1]} glow={officeHi + pulse(A, 'desk', 1.0)} />
        <Txt x={L.deskLbl[0]} y={L.deskLbl[1]} s={19} w={700} anchor={L.deskLbl[2]} fill="var(--text-secondary)">{V.desk}</Txt>
        <CableRun P={P} pts={L.run} p={runP} o={A.p('ceiling', 0.2)} glow={pulse(A, 'run', 0.9)} />
        <RunPrint pts={L.run} seg={L.runSeg} text={runPrint} show={runP > 0.98} glow={pulse(A, 'cmp5', 1.4)} />
        {/* b4: the OFNP fiber in the annex ceiling */}
        <CableRun P={P} pts={L.fiber} w={20} p={A.p('fiber', 0.9)} o={A.p('fiber', 0.2)} />
        <RunPrint pts={L.fiber} text="OFNP" show={A.on('ofnp')} glow={pulse(A, 'ofnp', 1.2) + pulse(A, 'ofnp5', 1.4)} />
        {/* b1–b3: the demo cable in floor 2's plenum */}
        <CableRun P={P} pts={L.demo} p={demoP} o={A.p('burns', 0.2)} />
        <RunPrint pts={L.demo} text={demoPrint} show={demoP > 0.98} glow={pulse(A, 'plenumrated', 1.2) + pulse(A, 'printed', 1.4)} />
        <Flame x={mix(L.demo[0][0], L.demo[1][0], 0.18)} y={L.flame[1] - (P ? 10 : 12)} s={flameS * (P ? 0.9 : 1)} o={flameO} t={t} reduced={R} />
        {/* b3: riser, plenum, wall, ordinary */}
        <CableRun P={P} pts={L.riserCable} p={cmrP} o={A.p('cmr', 0.2)} />
        <CableRun P={P} pts={L.bad} o={badO} bad={1} />
        <RunPrint pts={L.bad} text="CMR" o={badO} />
        <XBadge x={L.badX[0]} y={L.badX[1]} o={badO} />
        <CableRun P={P} pts={L.wall} o={A.p('cmwall', 0.4) * tagsOut} p={A.p('cmwall', 0.6)} />
        <CableRun P={P} pts={L.cmOk} o={A.p('ordinary', 0.4) * tagsOut} p={A.p('ordinary', 0.6)} />
      </Section>

      {/* plenum band labels (own labels so they never sit on a cable) */}
      <Txt x={L.bandLbl[0][0]} y={L.bandLbl[0][1]} s={19} w={700} anchor="start" o={A.p('floor', 0.4) * (P ? 1 - A.p('burns', 0.3) : 1)} fill="var(--text-secondary)">{V.raised}</Txt>
      <Txt x={L.bandLbl[1][0]} y={L.bandLbl[1][1]} s={19} w={800} anchor="start" o={A.p('plenum', 0.4) * (P ? 1 - A.p('fiber', 0.3) : 1)}>{typ(V.plenumLabel, A.p('plenum', 0.7))}</Txt>
      {P
        ? L.tile.map((p, i) => <Txt key={i} x={p[0]} y={p[1]} s={19} w={700} anchor="start" o={A.p('tile', 0.4, i * 0.3) * (1 - A.p('return', 0.4))}>{i ? 'hanging tiles' : 'drop ceiling ='}</Txt>)
        : <Tag x={L.tile[0][0]} y={L.tile[0][1]} text={V.tile} anchor="start" o={A.p('tile', 0.4) * (1 - A.p('return', 0.4))} />}

      {/* b2: PVC, fire code; b3: CMP ✓ */}
      {P
        ? <>
          <Txt x={L.pvc[0][0]} y={L.pvc[0][1]} s={19} w={800} anchor="start" o={pvcO}>PVC jacket</Txt>
          <Txt x={L.pvc[1][0]} y={L.pvc[1][1]} s={19} w={700} anchor="start" o={pvcO * A.p('pvc', 0.4, 0.3)} fill="var(--text-secondary)">non-plenum</Txt>
        </>
        : <Tag x={L.pvc[0][0]} y={L.pvc[0][1]} text={V.pvc} o={pvcO} c="var(--text-secondary)" />}
      <g opacity={A.p('codes', 0.45) * (1 - A.p('#3', 0.4))}>
        <CodeBook x={L.code[0]} y={L.code[1]} />
        <Txt x={L.code[0] + 26} y={L.code[1] + 7} s={19} w={800} anchor="start">{typ(V.code, A.p('codes', 0.8))}</Txt>
      </g>
      <Check x={L.check[0]} y={L.check[1]} o={A.p('less', 0.4) * (1 - A.p('#3', 0.4))} s={0.85} />
      {/* b3: CMP in the plenum ✓ (its print already says CMP: no second "CMP" label) */}
      <Check x={L.cmpTag[0]} y={L.cmpTag[1]} s={0.85} o={A.p('cmp', 0.4) * tagsOut} />
      <Burst x={L.cmpTag[0]} y={L.cmpTag[1]} s={A.since('cmp')} r={14} reduced={R} />

      {/* b3: one horizontal label for the riser run */}
      <Txt x={L.riserLbl[0]} y={L.riserLbl[1]} s={19} w={800} anchor={L.riserLbl[2]} o={A.p('cmr', 0.4, 0.5) * othersDim * tagsOut}>{typ(V.riserLabel, A.p('cmr', 0.8, 0.5))}</Txt>
      {(() => {
        const [x, y0, y1, ys] = L.arrow
        const k = A.p('climb', 0.8)
        if (k <= 0.001) return null
        const o = 1 - A.p('#4', 0.4)
        return (
          <g opacity={o} data-obj="fire climbing">
            <Arrow x1={x} y1={y0} x2={x} y2={y1} p={k} c={FAULT} w={4} />
            <line x1={x - 14} y1={ys} x2={x + 14} y2={ys} stroke="var(--text-primary)" strokeWidth="5" strokeLinecap="round" opacity={A.p('climb', 0.3, 0.7)} />
            <Flame x={x} y={y0 + 6} s={0.55} t={t} reduced={R} />
          </g>
        )
      })()}
      <Txt x={L.cmTag[0]} y={L.cmTag[1]} s={19} w={800} anchor="start" o={A.p('cmwall', 0.4, 0.4) * othersDim * tagsOut}>{V.ratings.cm}</Txt>
      <Txt x={L.cmOkTag[0]} y={L.cmOkTag[1]} s={19} w={800} o={A.p('ordinary', 0.4, 0.4) * othersDim * tagsOut}>{V.ratings.cmOk}</Txt>

      </g>

      {/* the quote: card → chip → (b4) ladder → card */}
      {cardRect && (
        <g data-obj="quote card">
          <rect x={cardRect[0]} y={cardRect[1]} width={cardRect[2]} height={cardRect[3]} rx={mix(14, 17, b === 0 ? foldK : 1 - cardBack)} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.2" opacity={b === 0 ? cardO0 : 1} />
          {b === 0 && (
            <g opacity={cardO0 * (1 - foldK)}>
              <Txt x={L.cardX} y={L.cardLines[0]} s={19} w={800} anchor="start" fill="var(--text-secondary)">Quote</Txt>
              <Txt x={L.cardX} y={L.cardLines[1]} s={fs} w={800} anchor="start">{typ(Q.line1, A.p('quote', 0.7, 0.2))}</Txt>
              <Txt x={L.cardX} y={L.cardLines[2]} s={fs} w={800} anchor="start" o={A.p('desk', 0.3)}>{typ(line2, line2P)}</Txt>
              {(() => {
                const x = L.cardX + tw(Q.line2[1][0], fs) + 22
                return (
                  <>
                    <Txt x={x} y={L.cardLines[2]} s={fs} w={900} anchor="start" o={A.p('cheaper', 0.4)}>{Q.price}</Txt>
                    <Tag x={x + 46} y={L.cardLines[2] - 6} text="?" anchor="start" o={A.p('run', 0.4)} c="var(--warning)" glow={pulse(A, 'run', 1.0)} />
                  </>
                )
              })()}
            </g>
          )}
          {b === 5 && (
            <g opacity={A.p('q5', 0.4, 0.3)}>
              {P
                ? <>
                  <Txt x={L.cardX} y={44} s={19} w={800} anchor="start">{Q.line1}</Txt>
                  <Txt x={L.cardX} y={70} s={19} w={800} anchor="start" o={A.p('wet', 0.3)}>{typ(Q.line1AddPhone[0][0], A.p('wet', 0.7)) + typ(Q.line1AddPhone[1][0], A.p('ofnp5', 0.5))}</Txt>
                </>
                : <Txt x={L.cardX} y={176} s={fs} w={800} anchor="start">{Q.line1 + typ(Q.line1Add[0][0], A.p('wet', 0.7)) + typ(Q.line1Add[1][0], A.p('ofnp5', 0.5))}</Txt>}
              {/* "a wet conduit": a conduit end view with water in it */}
              <WetConduit x={P ? 370 : 630} y={P ? 64 : 170} o={A.p('wet', 0.4)} t={t} reduced={R} />
              {(() => {
                const y2 = P ? 100 : 210
                const pre = 'Desk run: Cat 6 · '
                const xCM = L.cardX + tw(pre, fs, 0.55) + 4
                const wCM = tw('CM', fs, 0.62)
                return (
                  <>
                    <Txt x={L.cardX} y={y2} s={fs} w={800} anchor="start">{pre}</Txt>
                    <Txt x={xCM} y={y2} s={fs} w={800} anchor="start" fill={strikeK > 0.5 ? 'var(--warning)' : 'var(--text-primary)'}>CM</Txt>
                    {strikeK > 0.001 && <line x1={xCM - 2} y1={y2 - fs * 0.33} x2={xCM - 2 + (wCM + 6) * strikeK} y2={y2 - fs * 0.33} stroke="var(--warning)" strokeWidth="3" />}
                    <Txt x={xCM + wCM + 12} y={y2} s={fs} w={900} anchor="start">{typ(Q.cmp, A.p('cmp5', 0.5))}</Txt>
                    <Check x={P ? 372 : 590} y={y2 - 7} o={A.p('legal', 0.4)} s={0.85} />
                    <Burst x={P ? 372 : 590} y={y2 - 7} s={A.since('legal')} r={16} reduced={R} />
                  </>
                )
              })()}
              <Txt x={L.cardX} y={P ? 132 : 244} s={19} w={800} anchor="start" o={A.p('fourteen', 0.4)} fill="var(--purple-text)">{typ(Q.footer, A.p('fourteen', 0.7))}</Txt>
            </g>
          )}
        </g>
      )}
      {/* the folded quote chip (b1–b3) */}
      {chipO > 0.001 && (
        <g opacity={chipO * (1 - A.p('rule', 0.4))}>
          <rect x={hx0} y={hy0} width={hw0} height={hh0} rx={hh0 / 2} fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.2" />
          <Txt x={hx0 + 18} y={hy0 + hh0 / 2 + 7} s={19} w={800} anchor="start">{Q.chip}</Txt>
        </g>
      )}
      <FiveQs P={P} chip={2} chipAt={L.chipAt} chipO={A.p('nearby', 0.3) * (1 - A.p('nearby', 0.4, 2.0))} />

      {/* b4: the rank rule, centre-frame over the dimmed building: three steps (CMP / CMR / CM with "plenum / riser /
          general"); "replace" drops a CMP block onto CM ✓; "reverse" sends a CM block toward CMP, it bounces (neutral ✕);
          the verdict is a line under the podium; "anywhere" slides one CMP block into each of three slots */}
      {podO > 0.001 && (() => {
        const Pd = L.podium
        const names = ['CMP', 'CMR', 'CM']
        const W = Pd.w
        const top = i => Pd.base - Pd.h[i]
        const cx = i => Pd.x[i] + W / 2
        const block = (x, y, w, h, text, o, k, glow = 0) => o > 0.001 && (
          <g key={k} opacity={Math.min(1, o)}>
            {glow > 0.001 && <rect x={x - 7} y={y - 7} width={w + 14} height={h + 14} rx="10" fill="var(--warning)" opacity={0.35 * glow} />}
            <rect x={x} y={y} width={w} height={h} rx="7" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.6" />
            <Txt x={x + w / 2} y={y + h / 2 + 8} s={22} w={900}>{text}</Txt>
          </g>
        )
        // replace: a CMP block drops onto CM
        const repK = A.p('replace', 0.8, 0, backOut)
        const repO = A.p('replace', 0.2) * (1 - A.p('anywhere', 0.4))
        const repY = mix(top(0) - 60, top(2) - 46, clamp(repK))
        // reverse: a CM block heads for CMP's top and bounces back halfway
        const sv = A.since('reverse')
        const revK = sv >= 0 ? (sv < 0.6 ? sv / 0.6 : Math.max(0.6, 1 - (sv - 0.6) * 0.8)) * 0.5 : 0
        const revO = A.p('reverse', 0.2) * (1 - A.p('anywhere', 0.4))
        const rv = [mix(cx(2), cx(0), revK), mix(top(2) - 30, top(0) - 30, revK)]
        const slotXs = [0, 1, 2].map(i => cx(i))
        return (
          <g opacity={podO} data-obj="ratings podium">
            {/* a backdrop so the dimmed building's words never show through the podium */}
            <rect x={Pd.backdrop[0]} y={Pd.backdrop[1]} width={Pd.backdrop[2]} height={Pd.backdrop[3]} rx="18" fill="var(--background)" opacity="0.92" />
            {names.map((n, i) => {
              const k = A.p('rule', 0.5, i * 0.35)
              if (k <= 0.001) return null
              const h = Pd.h[i] * k
              const dim = i > 0 ? 1 - 0.55 * A.p('others', 0.5) : 1
              const glow = i === 0 ? pulse(A, 'costs', 1.4) : 0
              const ring = i === 0 ? A.p('anywhere', 0.4) * (1 - A.p('others', 0.6)) : 0
              return (
                <g key={n} opacity={dim}>
                  {glow > 0.001 && <rect x={Pd.x[i] - 8} y={Pd.base - h - 8} width={W + 16} height={h + 16} rx="12" fill="var(--warning)" opacity={0.35 * glow} />}
                  <rect x={Pd.x[i]} y={Pd.base - h} width={W} height={h} rx="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.6" />
                  {ring > 0.001 && <rect x={Pd.x[i] - 6} y={Pd.base - h - 6} width={W + 12} height={h + 12} rx="12" fill="none" stroke="var(--text-primary)" strokeWidth="3" opacity={ring} />}
                  <Txt x={cx(i)} y={Pd.base - h + 32} s={22} w={900} o={clamp(k * 2 - 1)}>{n}</Txt>
                  <Txt x={cx(i)} y={Pd.base - h + 58} s={19} w={700} o={clamp(k * 2 - 1)} fill="var(--text-secondary)">{V.rankWords[i]}</Txt>
                </g>
              )
            })}
            {/* one way: an arrow down the steps */}
            {(() => {
              const k = A.p('way', 0.7)
              if (k <= 0.001) return null
              const x0 = Pd.x[0] + W + 5, y0 = top(0) + 10, x1 = cx(2), y1 = top(2) - 60
              return <Arrow x1={x0} y1={y0} x2={x1} y2={y1} p={k} c="var(--text-secondary)" w={3} dash="8 6" />
            })()}
            {block(cx(2) - 50, repY, 100, 40, 'CMP', repO, 'rep')}
            <Check x={cx(2) + 70} y={top(2) - 26} o={A.p('replace', 0.3, 0.8) * (1 - A.p('anywhere', 0.4))} />
            {block(rv[0] - 50, rv[1] - 20, 100, 40, 'CM', revO, 'rev')}
            <XBadge x={rv[0] + 70} y={rv[1]} tone="neutral" o={A.p('reverse', 0.3, 0.6) * (1 - A.p('anywhere', 0.4))} />
            {/* the verdict: one line under the podium (two on phones) */}
            {Pd.verdict.length === 1
              ? <Txt x={Pd.verdict[0][0]} y={Pd.verdict[0][1]} s={19} w={800} o={A.p('replace', 0.4)}>{typ(V.verdict[0][0], A.p('replace', 0.7)) + (A.on('reverse') ? typ(` · ${V.verdict[1][0]}`, A.p('reverse', 0.7)) : '')}</Txt>
              : V.verdict.map(([text, cue], i) => <Txt key={cue} x={Pd.verdict[i][0]} y={Pd.verdict[i][1]} s={19} w={800} o={A.p(cue, 0.4)}>{typ(text, A.p(cue, 0.7))}</Txt>)}
            {/* costs */}
            <Txt x={Pd.cost[0]} y={Pd.cost[1]} s={P ? 19 : 20} w={800} o={A.p('costs', 0.4)}>{typ(V.rankCaps[2][0], A.p('costs', 0.6))}</Txt>
            {/* anywhere: three slots, one CMP block slides into each */}
            {slotXs.map((sx, i) => {
              const o = A.p('anywhere', 0.4, i * 0.15)
              if (o <= 0.001) return null
              const k = A.p('anywhere', 0.6, 0.3 + i * 0.3)
              const S = Pd.slots
              return (
                <g key={i} opacity={o}>
                  <rect x={sx - 55} y={S.y} width="110" height={S.h} rx="7" fill="none" stroke="var(--text-secondary)" strokeWidth="2.2" strokeDasharray="7 5" />
                  <Txt x={sx} y={S.lbl} s={19} w={700} fill="var(--text-secondary)">{V.slots[i]}</Txt>
                  {k > 0.001 && block(sx - 50, S.y - 18 * (1 - k), 100, S.h, 'CMP', clamp(k * 2), `s${i}`)}
                </g>
              )
            })}
          </g>
        )
      })()}
      {/* after the podium leaves: the rule in one line in the corner */}
      <Txt x={L.podium.line[0]} y={L.podium.line[1]} s={P ? 19 : 20} w={900} anchor="start" o={lineO}>{V.rankLine}</Txt>
    </g>
  )
}

registerAnims({ 'plenum-air': PlenumAir })
