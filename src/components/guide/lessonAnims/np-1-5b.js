'use client'
// Chapter 1.5 video scenes, file b: coax … connectors. Source of truth: docs/video-plans/network-plus-1-5.md (APPROVED v3).
// Cue keys come from ch-1-5-lesson.js. Shared drawings: np-1-5.js (CableEnd, FiberRun, Hallway, FiberArc, Plug, Swatch,
// AnnexMap, DockChip, FiveQs), LabStrip (np-1-4.js), Glyph (np-1-2.js), KIT (LessonAnims.js).
// - `coax-line` (scene coax): coax: CableEnd coax, RG-6 vs RG-59, Plug ftype / bnc, the backup chain, LabStrip
// - `fiber-core` (scene fiber-light): light in glass: the strand, FiberRun, FiberArc, to-scale end views, the wavelength strip
// - `fiber-modes` (scene fiber-modes): single-mode vs multimode: end views, two FiberRuns, Hallway, the columns, Swatch
// - `annex-fiber` (scene annex): which fiber for the annex: AnnexMap, the comparison band, the surge ghost, LabStrip
// - `fiber-plugs` (scene connectors): ferrule + coupler, SC / LC / ST / MPO, polarity, the closet close-up, polish tips
// Small local drawings (icons, the end views, the optic boxes) live at the top of this file.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { CableEnd, FiberRun, Hallway, FiberArc, Plug, Swatch, AnnexMap, annexPoints, DockChip, FiveQs, pulseTrain, fiberGeo } from '@/components/guide/lessonAnims/np-1-5'

const { Txt, Device, Pill, Check, Burst, XBadge, tint, clamp, mix, bump } = KIT

const lin = x => x
const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// in on one cue, out on another (either may be omitted)
const io = (A, a, b, d = 0.4, da = 0) => (a ? A.p(a, d, da) : 1) * (b ? 1 - A.p(b, d) : 1)
const FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)'

// ====================================================================================================================
// small local drawings
// ====================================================================================================================
// line icons in a ~40-unit box around (x, y)
function Icon({ kind, x, y, s = 1, o = 1, c = 'var(--text-primary)', rot = 0, k = 0 }) {
  if (o <= 0.001) return null
  const st = { fill: 'none', stroke: c, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let g = null
  if (kind === 'tv') g = <g {...st}><rect x="-19" y="-15" width="38" height="25" rx="3" fill="var(--surface)" /><path d="M -8 16 L 8 16 M 0 10 L 0 16" /></g>
  if (kind === 'modem') g = <g {...st}><rect x="-20" y="-11" width="40" height="22" rx="4" fill="var(--surface)" /><path d="M -13 1 Q -9 -6 -5 1 T 3 1" strokeWidth="2.2" /><circle cx="10" cy="1" r="1.8" fill={c} stroke="none" /><circle cx="15" cy="1" r="1.8" fill={c} stroke="none" /></g>
  if (kind === 'camera') g = <g {...st}><path d="M -18 -10 L 10 -4 L 8 6 L -20 0 Z" fill="var(--surface)" /><path d="M 10 -2 L 16 -1 M 2 4 L 4 14 L 14 14" /></g>
  if (kind === 'dish') g = <g transform="scale(0.95)"><Glyph kind="dish" c={c} /></g>
  if (kind === 'house') g = <g {...st}><path d="M -15 2 L 0 -12 L 15 2 M -11 -1 L -11 14 L 11 14 L 11 -1" fill="var(--surface)" /><rect x="-4" y="5" width="8" height="9" /></g>
  if (kind === 'pole') g = <g {...st}><path d="M 0 -20 L 0 20 M -14 -13 L 14 -13 M -10 -6 L 10 -6" /><circle cx="-11" cy="-16" r="2" fill={c} stroke="none" /><circle cx="11" cy="-16" r="2" fill={c} stroke="none" /></g>
  if (kind === 'digger') g = <g {...st}><rect x="-20" y="0" width="22" height="11" rx="2" fill="var(--surface)" /><path d="M -14 0 L -14 -7 L -4 -7 L -4 0" /><path d="M 2 4 L 12 -12 L 18 -4" /><path d="M 18 -4 L 22 2 L 14 4 Z" fill={c} /><circle cx="-14" cy="14" r="3" /><circle cx="-4" cy="14" r="3" /></g>
  if (kind === 'meter') g = <g {...st}><rect x="-12" y="-17" width="24" height="34" rx="4" fill="var(--surface)" /><rect x="-7" y="-12" width="14" height="9" rx="1.5" /><circle cx="0" cy="7" r="4.5" /><path d="M 0 7 L 2.5 4" strokeWidth="1.8" /></g>
  if (kind === 'building') g = <g {...st}><rect x="-12" y="-16" width="24" height="32" fill="var(--surface)" />{[-9, -1, 7].map(yy => <path key={yy} d={`M -6 ${yy} L -2 ${yy} M 2 ${yy} L 6 ${yy}`} strokeWidth="2" />)}</g>
  if (kind === 'city') g = <g {...st}><path d="M -22 16 L -22 -2 L -12 -2 L -12 -14 L -2 -14 L -2 -6 L 6 -6 L 6 -20 L 14 -20 L 14 4 L 22 4 L 22 16 Z" fill="var(--surface)" /></g>
  if (kind === 'wave') g = <g {...st}><path d="M -22 -4 Q -16 -12 -11 -4 T 0 -4 T 11 -4 T 22 -4" /><path d="M -22 7 Q -16 -1 -11 7 T 0 7 T 11 7 T 22 7" /></g>
  if (kind === 'bolt') g = <path d="M -4 -22 L -14 2 L -3 2 L -9 22 L 12 -6 L 1 -6 L 7 -22 Z" fill="var(--warning)" stroke="var(--text-primary)" strokeWidth="1.6" strokeLinejoin="round" />
  if (kind === 'clock') g = <g {...st}><circle r="15" fill="var(--surface)" /><path d={`M 0 0 L ${(9 * Math.sin(k * 2 * Math.PI)).toFixed(2)} ${(-9 * Math.cos(k * 2 * Math.PI)).toFixed(2)}`} /><path d="M 0 0 L 6 3" strokeWidth="2" /></g>
  if (kind === 'eye-no') g = <g><g transform="scale(0.9)"><Glyph kind="eye" c="var(--warning)" /></g><line x1="-19" y1="15" x2="19" y2="-15" stroke="var(--warning)" strokeWidth="3.5" strokeLinecap="round" /></g>
  if (kind === 'gauge') g = <g {...st}><path d="M -20 6 A 20 20 0 0 1 20 6" /><path d={`M 0 6 L ${(15 * Math.cos(Math.PI - k * Math.PI)).toFixed(2)} ${(6 - 15 * Math.sin(Math.PI - k * Math.PI)).toFixed(2)}`} /><circle cx="0" cy="6" r="2.6" fill={c} stroke="none" /></g>
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{g}</g>
}

// a dashed placeholder box
function Slot({ x, y, w, h, o = 1, rx = 10 }) {
  if (o <= 0.001) return null
  return <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={rx} fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" opacity={o} />
}

// noise strokes (EMI) arriving from the left and bouncing back: k 0..1 = time through the bounce
function NoiseBounce({ x, y, k, n = 3, gap = 26, len = 70, o = 1 }) {
  if (o <= 0.001 || k <= 0.001 || k >= 0.999) return null
  const inK = clamp(k / 0.5), outK = clamp((k - 0.5) / 0.5)
  return (
    <g opacity={o * (1 - outK)} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const yy = y + (i - (n - 1) / 2) * gap
        const tip = outK > 0 ? x - 6 - 40 * outK : x - 6 - len * (1 - inK)
        const d = `M ${tip - len} ${yy} l 10 -7 l 10 14 l 10 -14 l 10 14 l 10 -14 l ${len - 50} 7`
        return <path key={i} d={d} fill="none" stroke="var(--text-secondary)" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
      })}
    </g>
  )
}

// a polyline drawn up to fraction p of its length
function partialPts(pts, p) {
  const L = pts.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0)
  let left = L * clamp(p)
  const out = [pts[0]]
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i]
    const seg = Math.hypot(bx - ax, by - ay)
    if (left >= seg) { out.push(pts[i]); left -= seg; continue }
    const f = seg ? left / seg : 0
    out.push([ax + (bx - ax) * f, ay + (by - ay) * f])
    break
  }
  return out
}
const ptsD = pts => pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')
function Line({ pts, p = 1, o = 1, c = 'var(--text-primary)', w = 3, dash }) {
  if (o <= 0.001 || p <= 0.001) return null
  return <path d={ptsD(partialPts(pts, p))} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
}

// ====================================================================================================================
// coax-line (scene coax)
// ====================================================================================================================
const COAX_LAYER_KEY = { conductor: 'conductor', insulation: 'insulation', shield: 'foil', braid: 'braid', jacket: 'jacket' }
function CoaxLine({ A, P, scene }) {
  const v = scene.visual, b = A.b
  // stages
  const grow = A.p('#1', 0.9, 0.15, easeInOut) // b1: the cross-section grows, the icons move to the corner row
  const split = A.p('rg6', 0.8, 0, easeInOut) // b2: it shrinks into RG-6's place
  const lockK = A.p('lock', 0.8, 0, easeInOut) // b3: the plugs grow
  const chainO = A.p('backup', 0.5) // b4
  const xsO = 1 - A.p('lock', 0.5)

  // ---------- the cross-section ----------
  const G0 = P ? [150, 220, 80] : [200, 260, 100]
  const G1 = P ? [190, 300, 120] : [300, 280, 140]
  const G2 = P ? [100, 190, 56] : [190, 200, 64]
  const cx = split > 0 ? mix(G1[0], G2[0], split) : mix(G0[0], G1[0], grow)
  const cy = split > 0 ? mix(G1[1], G2[1], split) : mix(G0[1], G1[1], grow)
  const cr = split > 0 ? mix(G1[2], G2[2], split) : mix(G0[2], G1[2], grow)
  const filled = A.p('coax', 0.5)
  const L = k => A.p(k, 0.4)
  const labO = 1 - A.p('rg6', 0.35)
  const labels = v.layers.map(([k, text]) => [COAX_LAYER_KEY[k], text, L(k) * labO])
  const xsec = {
    jacket: filled, conductor: L('conductor'), insulation: L('insulation'), foil: L('shield'), braid: L('braid'),
    axis: A.p('axis', 0.5) * labO,
  }
  const glowShield = A.p('completely', 0.5) * labO
  const hi = { foil: glowShield, braid: glowShield, conductor: bump(A.since('conductor'), 1), insulation: bump(A.since('insulation'), 1), jacket: bump(A.since('jacket'), 1) }
  // RG-59 (b2), thinner
  const G59 = P ? [100, 450, 40] : [590, 200, 46]
  const rg59O = A.p('rg59', 0.5)

  // ---------- b0 icons: slot 1 (TV + modem, one bracket), slot 2 (camera) → the corner row in b1 → gone in b2 ----------
  const S1 = P ? [330, 220, 130, 90] : [560, 260, 150, 100]
  const S2 = P ? [450, 220, 90, 90] : [780, 260, 100, 100]
  const slotsO = 1 - A.p('#1', 0.4)
  const iconS = P ? 1.1 : 1.3
  const iconsB0 = P ? [[302, 220], [358, 220], [450, 220]] : [[527, 260], [593, 260], [780, 260]]
  const iconsB1 = P ? [[48, 60], [100, 60], [150, 60]] : [[70, 60], [130, 60], [190, 60]]
  const iconsO = [A.p('tv', 0.4), A.p('internet', 0.4), A.p('cameras', 0.4)].map(o => o * (1 - A.p('rg6', 0.4)))
  const icPos = i => [mix(iconsB0[i][0], iconsB1[i][0], grow), mix(iconsB0[i][1], iconsB1[i][1], grow)]
  const icS = mix(iconS, P ? 0.8 : 0.85, grow)

  // ---------- b2 columns ----------
  const rgIcons = P
    ? { tv: [200, 222], modem: [252, 222], dish: [304, 222], camera: [212, 472] }
    : { tv: [180, 340], modem: [250, 340], dish: [320, 340], camera: [640, 340] }
  const plugB2 = P ? { f: [430, 180, 1.4], bnc: [430, 440, 1.4], lf: 248, lb: 508 } : { f: [400, 204, 1.6], bnc: [810, 204, 1.6], lf: 278, lb: 278 }
  const plugB3 = P ? { f: [150, 200, 2.4], bnc: [390, 200, 2.4], ly: 296 } : { f: [250, 220, 3], bnc: [690, 220, 3], ly: 350 }
  const pf = [mix(plugB2.f[0], plugB3.f[0], lockK), mix(plugB2.f[1], plugB3.f[1], lockK), mix(plugB2.f[2], plugB3.f[2], lockK)]
  const pb = [mix(plugB2.bnc[0], plugB3.bnc[0], lockK), mix(plugB2.bnc[1], plugB3.bnc[1], lockK), mix(plugB2.bnc[2], plugB3.bnc[2], lockK)]
  const lfy = mix(plugB2.lf, plugB3.ly, lockK), lby = mix(plugB2.lb, plugB3.ly, lockK)
  const plugsO = 1 - A.p('backup', 0.5)
  const fO = A.p('ftype', 0.45) * plugsO, bO = A.p('bnc', 0.45) * plugsO
  const rot = 360 * A.p('screws', 2.6, 0, lin)
  const bncRot = 90 * A.p('quarter', 0.5, 0, backOut)
  const tagO = k => A.p(k, 0.4) * plugsO
  const rgTitle = P ? [[176, 152], [176, 418]] : [[272, 190], [652, 190]]

  // ---------- b4 / b5 the backup chain ----------
  const ch = v.chain
  const dslO = A.p('dsl', 0.45) * (1 - A.p('picks', 0.5))
  const splitK = A.p('street', 0.6)
  const chainLblO = P ? 1 - A.p('dsl', 0.4) : 1
  const C = P
    ? { coax: [[150, 100], [150, 270]], modem: [150, 320], eth: [[150, 344], [150, 512]], r1: [150, 540], houses: [[70, 150], [70, 220]], gauge: [440, 230] }
    : { coax: [[60, 300], [372, 300]], modem: [420, 300], eth: [[474, 300], [722, 300]], r1: [772, 300], houses: [[100, 214], [290, 214]], gauge: [590, 196] }
  const fiberPts = P ? [[80, 100], [80, 500], [124, 536]] : [[60, 240], [700, 240], [746, 286]]
  const dslPts = P ? { pole: [330, 130], line: [[330, 154], [330, 298]], modem: [330, 320], toR1: [[330, 342], [330, 470], [178, 534]] } : { pole: [100, 420], line: [[124, 420], [384, 420]], modem: [420, 420], toR1: [[456, 420], [700, 420], [748, 318]] }
  const houseO = A.p('neighbors', 0.4) * (1 - A.p('dsl', 0.4))
  const gaugeO = A.p('dip', 0.4) * (1 - A.p('dsl', 0.4))
  const dipK = bump(A.since('dip'), 1.4)

  return (
    <g>
      {/* ---------- b0–b2: the cross-section ---------- */}
      {xsO > 0.001 && (
        <g opacity={xsO}>
          {filled < 0.999 && <circle cx={cx} cy={cy} r={cr} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="8 7" opacity={1 - filled} />}
          <CableEnd P={P} x={cx} y={cy} r={cr} kind="coax" o={xsec} hi={hi} labels={labels} labelSide="right" labelX={P ? 330 : cx + cr + 40} />
          <NoiseBounce x={cx - cr} y={cy} k={clamp(A.since('noise') / 1.1)} o={labO} gap={P ? 30 : 36} len={P ? 50 : 80} />
          <Txt x={cx} y={(P ? 336 : 400)} s={19} w={700} o={A.p('eighties', 0.4) * (1 - A.p('#1', 0.4))}>{v.era}</Txt>
          <Txt x={P ? 270 : 300} y={P ? 470 : 470} s={P ? 19 : 20} w={800} o={A.p('coaxial', 0.4) * labO}>{v.axis}</Txt>
          {/* RG titles + RG-59 */}
          <Txt x={rgTitle[0][0]} y={rgTitle[0][1]} s={P ? 22 : 24} w={900} anchor="start" o={A.p('rg6', 0.4, 0.4)}>{v.rg[0].name}</Txt>
          {rg59O > 0.001 && <CableEnd P={P} x={G59[0]} y={G59[1]} r={G59[2] * mix(0.6, 1, rg59O)} kind="coax" oAll={rg59O} labelSide="none" />}
          <Txt x={rgTitle[1][0]} y={rgTitle[1][1]} s={P ? 22 : 24} w={900} anchor="start" o={rg59O}>{v.rg[1].name}</Txt>
          {!P && <Txt x={rgTitle[0][0]} y={rgTitle[0][1] + 28} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={A.p('rg6', 0.4, 0.6)}>thicker</Txt>}
          {!P && <Txt x={rgTitle[1][0]} y={rgTitle[1][1] + 28} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={rg59O}>thinner</Txt>}
          {!P && <line x1="480" y1="130" x2="480" y2="380" stroke="var(--border)" strokeWidth="2" opacity={A.p('rg59', 0.4)} />}
          {/* the b2 icons */}
          <Icon kind="tv" x={rgIcons.tv[0]} y={rgIcons.tv[1]} s={P ? 0.95 : 1.1} o={A.p('satellite', 0.4)} />
          <Icon kind="modem" x={rgIcons.modem[0]} y={rgIcons.modem[1]} s={P ? 0.95 : 1.1} o={A.p('satellite', 0.4, 0.25)} />
          <Icon kind="dish" x={rgIcons.dish[0]} y={rgIcons.dish[1]} s={P ? 0.95 : 1.1} o={A.p('satellite', 0.4, 0.5)} />
          <Icon kind="camera" x={rgIcons.camera[0]} y={rgIcons.camera[1]} s={P ? 0.95 : 1.1} o={A.p('cam2', 0.4)} />
        </g>
      )}
      {/* ---------- b0 slots + icons (→ corner row in b1) ---------- */}
      <Slot x={S1[0]} y={S1[1]} w={S1[2]} h={S1[3]} o={slotsO * (1 - 0.6 * A.p('tv', 0.4))} />
      <Slot x={S2[0]} y={S2[1]} w={S2[2]} h={S2[3]} o={slotsO * (1 - 0.6 * A.p('cameras', 0.4))} />
      {['tv', 'modem', 'camera'].map((k, i) => { const [x, y] = icPos(i); return <Icon key={k} kind={k} x={x} y={y} s={icS} o={iconsO[i]} /> })}
      {(() => {
        const o = A.p('internet', 0.4) * slotsO
        if (o <= 0.001) return null
        const by = S1[1] + S1[3] / 2 + 8
        return (
          <g opacity={o}>
            <path d={`M ${S1[0] - S1[2] / 2 + 8} ${by - 6} L ${S1[0] - S1[2] / 2 + 8} ${by} L ${S1[0] + S1[2] / 2 - 8} ${by} L ${S1[0] + S1[2] / 2 - 8} ${by - 6}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.2" />
            <Txt x={S1[0]} y={by + 26} s={19} w={700}>{v.uses.tvBracket}</Txt>
          </g>
        )
      })()}
      <Txt x={P ? 506 : S2[0]} y={P ? 336 : S2[1] + S2[3] / 2 + 34} s={19} w={700} anchor={P ? 'end' : 'middle'} o={A.p('cameras', 0.4) * slotsO}>security cameras</Txt>

      {/* ---------- b2–b3 the two plugs ---------- */}
      {fO > 0.001 && (
        <g>
          <circle cx={pf[0]} cy={pf[1]} r={30 * pf[2]} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="6 5" opacity={A.p('screws', 0.4) * plugsO} />
          <Plug kind="ftype" x={pf[0]} y={pf[1]} s={pf[2]} o={fO} rot={rot} pin={A.p('pin', 0.4) * (1 - A.p('bayonet', 0.5) * 0.5)} />
          <Txt x={pf[0]} y={lfy} s={P ? 20 : 22} w={800} o={fO}>{v.rg[0].plugLabel}</Txt>
        </g>
      )}
      {bO > 0.001 && (
        <g>
          <circle cx={pb[0]} cy={pb[1]} r={28 * pb[2]} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="6 5" opacity={A.p('pushes', 0.4) * plugsO} />
          <Plug kind="bnc" x={pb[0]} y={pb[1]} s={pb[2]} o={bO} rot={bncRot} slide={bump(A.since('pushes'), 0.7)} flash={clamp(A.since('quarter') / 0.6 - 0.3)} />
          <Txt x={pb[0]} y={lby} s={P ? 20 : 22} w={800} o={bO}>{v.rg[1].plugLabel}</Txt>
        </g>
      )}
      <Txt x={pf[0]} y={P ? 334 : 390} s={19} w={700} o={tagO('pin')}>{v.pinTag}</Txt>
      {(() => {
        const X = P ? 270 : 690
        const ys = P ? [392, 420, 466] : [392, 418, 452]
        return (
          <g>
            <Txt x={X} y={ys[0]} s={19} w={700} o={tagO('bayonet')}>{v.bncName[0]}</Txt>
            <Txt x={X} y={ys[1]} s={19} w={600} fill="var(--text-secondary)" o={tagO('inventors')}>{v.bncName[1]}</Txt>
            <Txt x={X} y={ys[2]} s={19} w={800} o={tagO('bay2')}>{v.bayonet}</Txt>
          </g>
        )
      })()}
      <Icon kind="meter" x={P ? 226 : 592} y={P ? 520 : 490} s={0.9} o={tagO('test')} />
      <Txt x={P ? 248 : 614} y={P ? 527 : 497} s={19} w={700} anchor="start" o={tagO('test')}>{v.testGear}</Txt>

      {/* ---------- b4–b5 the backup chain ---------- */}
      {chainO > 0.001 && (
        <g opacity={chainO}>
          {/* neighbours tap the street coax */}
          {houseO > 0.001 && C.houses.map(([x, y], i) => (
            <g key={i} opacity={A.p('neighbors', 0.4, i * 0.3) * (1 - A.p('dsl', 0.4))}>
              <Icon kind="house" x={x} y={y} s={1.1} />
              <Line pts={P ? [[x + 20, y], [C.coax[0][0] - 3, y]] : [[x, y + 20], [x, C.coax[0][1] - 3]]} c="var(--text-secondary)" w={2.5} />
            </g>
          ))}
          {/* the main fiber route (b5 street split) */}
          {splitK > 0.001 && <Line pts={fiberPts} p={A.p('street', 1.2, 0, lin)} w={3.5} />}
          <Txt x={P ? 80 : 60} y={P ? 88 : 222} s={19} w={700} anchor={P ? 'middle' : 'start'} o={splitK}>{P ? v.routes.short[0] : v.routes.main}</Txt>
          {P && <Txt x={220} y={150} s={19} w={700} anchor="start" o={splitK}>{v.routes.main}</Txt>}
          {P && <Txt x={220} y={190} s={19} w={700} anchor="start" o={splitK}>{v.routes.backup}</Txt>}
          {P && <Txt x={150} y={88} s={19} w={700} o={splitK}>{v.routes.short[1]}</Txt>}
          {!P && <Txt x={60} y={334} s={19} w={700} anchor="start" o={splitK}>{v.routes.backup}</Txt>}
          {/* the street coax */}
          <Line pts={C.coax} p={A.p('net4', 1.2, 0, lin)} w={8} c="var(--text-secondary)" />
          <Txt x={P ? 180 : 214} y={P ? 140 : 282} s={19} w={700} anchor={P ? 'start' : 'middle'} o={A.p('net4', 0.4, 0.4) * chainLblO * (1 - splitK)}>{ch.street}</Txt>
          <Pill x={P ? 214 : 214} y={P ? 196 : 344} text={ch.docsis} s={19} c="var(--text-primary)" o={A.p('docsis', 0.4) * chainLblO * (1 - splitK)} />
          {/* the modem */}
          {(() => {
            const o = A.p('modem', 0.4)
            if (o <= 0.001) return null
            const [mx, my] = C.modem
            return (
              <g opacity={o}>
                <rect x={mx - 36} y={my - 25} width="72" height="50" rx="9" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
                <g transform={`translate(${mx} ${my}) scale(1.2)`}><Glyph kind="modem" c="var(--text-primary)" /></g>
                <Txt x={P ? 194 : mx} y={P ? my + 7 : my + 50} s={19} w={700} anchor={P ? 'start' : 'middle'} o={chainLblO}>{ch.modem}</Txt>
                <Check x={P ? 194 : mx + 34} y={P ? my - 30 : my - 34} s={0.7} o={A.p('picks', 0.4)} />
              </g>
            )
          })()}
          {/* the F-type end screws in */}
          {(() => {
            const o = A.p('f4', 0.4)
            if (o <= 0.001) return null
            const [fx, fy] = P ? [150, 282] : [372, 300]
            return (
              <g opacity={o}>
                <Plug kind="ftype" x={fx} y={fy} s={0.75} rot={360 * A.p('f4', 1.6, 0, lin)} />
                <Txt x={P ? 180 : fx} y={P ? fy + 6 : fy - 30} s={19} w={700} anchor={P ? 'start' : 'middle'} o={chainLblO * (1 - splitK * (P ? 0 : 1))}>{ch.ftype}</Txt>
              </g>
            )
          })()}
          {/* Ethernet with RJ45 plugs to R1 */}
          {(() => {
            const o = A.p('rj45', 0.4)
            if (o <= 0.001) return null
            const [a, z] = C.eth
            return (
              <g opacity={o}>
                <Line pts={C.eth} p={A.p('rj45', 0.8, 0, lin)} w={3} />
                <Plug kind="rj45" x={a[0]} y={a[1]} s={0.5} rot={0} />
                <Plug kind="rj45" x={z[0]} y={z[1]} s={0.5} o={A.p('rj45', 0.3, 0.6)} />
                <Txt x={P ? 180 : (a[0] + z[0]) / 2} y={P ? 432 : 284} s={19} w={700} anchor={P ? 'start' : 'middle'} o={chainLblO * (1 - (P ? 0 : splitK))}>{ch.rj45}</Txt>
              </g>
            )
          })()}
          {/* the set for b4: R1 waits at the end of a dashed ghost path; the chain fills it in on its words */}
          <Line pts={P ? [[150, 100], [150, 512]] : [[60, 300], [740, 300]]} o={0.55 * (1 - A.p('rj45', 0.4))} c="var(--text-secondary)" w={2} dash="5 8" />
          <Slot x={C.modem[0]} y={C.modem[1]} w={72} h={50} o={1 - A.p('modem', 0.4)} />
          <Device type="router" x={C.r1[0]} y={C.r1[1]} s={0.9} />
          <Txt x={P ? C.r1[0] + 46 : C.r1[0]} y={P ? C.r1[1] + 7 : C.r1[1] + 50} s={20} w={800} anchor={P ? 'start' : 'middle'}>{ch.router}</Txt>
          {/* the speed gauge dips at busy times */}
          <Icon kind="gauge" x={C.gauge[0]} y={C.gauge[1]} s={1.2} o={gaugeO} k={0.8 - 0.55 * dipK} />
          <Txt x={C.gauge[0]} y={C.gauge[1] + 34} s={19} w={600} fill="var(--text-secondary)" o={gaugeO}>speed</Txt>
          {/* b5: the DSL alternative */}
          {dslO > 0.001 && (
            <g opacity={dslO}>
              <Icon kind="pole" x={dslPts.pole[0]} y={dslPts.pole[1]} s={1.1} />
              {(() => {
                const [[x0, y0], [x1, y1]] = dslPts.line
                const fadeK = A.p('dsldist', 1.2)
                const N = 12
                return Array.from({ length: N }, (_, i) => {
                  const q0 = i / N, q1 = (i + 1) / N
                  const op = 1 - fadeK * 0.85 * q1
                  const dp = A.p('dsl', 1.0, 0.1, lin)
                  if (q0 >= dp) return null
                  const qe = Math.min(q1, dp)
                  return <line key={i} x1={mix(x0, x1, q0)} y1={mix(y0, y1, q0)} x2={mix(x0, x1, qe)} y2={mix(y0, y1, qe)} stroke="var(--text-primary)" strokeWidth="3" strokeDasharray="7 6" opacity={op} />
                })
              })()}
              <g opacity={A.p('dsl', 0.4, 0.8)}>
                <rect x={dslPts.modem[0] - 30} y={dslPts.modem[1] - 22} width="60" height="44" rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="6 4" />
                <g transform={`translate(${dslPts.modem[0]} ${dslPts.modem[1]})`}><Glyph kind="modem" c="var(--text-secondary)" /></g>
                <Line pts={dslPts.toR1} p={A.p('dsl', 1, 0.9, lin)} c="var(--text-secondary)" w={2.5} dash="7 6" />
                <Txt x={P ? 368 : dslPts.modem[0]} y={P ? dslPts.modem[1] + 7 : dslPts.modem[1] + 48} s={19} w={700} anchor={P ? 'start' : 'middle'}>{v.dsl.modem}</Txt>
              </g>
              <Txt x={P ? 352 : 254} y={P ? 224 : 404} s={19} w={800} anchor={P ? 'start' : 'middle'} o={A.p('rj11', 0.4)}>{v.dsl.rj11}</Txt>
              <Pill x={P ? 352 : 600} y={P ? 266 : 446} text={v.dsl.slow} s={19} anchor={P ? 'start' : 'middle'} c="var(--text-primary)" o={A.p('slow', 0.4)} />
            </g>
          )}
          {/* the digger cuts the main line (a real fault); the coax route stays up */}
          <Icon kind="digger" x={P ? 80 : 180} y={P ? 228 : 266} s={1.4} o={A.p('digger', 0.4)} />
          <XBadge x={P ? 80 : 250} y={P ? 186 : 240} s={0.75} o={A.p('digger', 0.3, 0.3)} />
          <Txt x={P ? 170 : 60} y={P ? 236 : 372} s={19} w={700} anchor="start" o={A.p('unlikely', 0.4)}>{v.separate}</Txt>
        </g>
      )}
      <DockChip P={P} text={v.board.cards[2].dock} red="main line cut" mark="fault" o={chainO} hi={bump(A.since('backup'), 1)} />
      <LabStrip P={P} y={P ? 570 : 456} lab={v.lab.lab} text={v.lab.text} o={A.p('fifteen', 0.45)} p={A.p('fifteen', 1.0, 0, lin)}
        sub={`${v.lab.sub}${A.on('labco') ? v.lab.subAdd : ''}`} subP={A.on('labco') ? mix(v.lab.sub.length / (v.lab.sub.length + v.lab.subAdd.length), 1, A.p('labco', 0.45, 0, lin)) : A.p('labmodem', 0.8, 0, lin)} />
      {b < 0 && <Burst x={0} y={0} s={0} />}
    </g>
  )
}


// ====================================================================================================================
// fiber-core (scene fiber-light)
// ====================================================================================================================
// a fiber end view drawn to scale: cladding radius R = 125 µm; core (µm) or a plain disc (the hair)
function EndView({ x, y, R, core, hair, o = 1, light = 0, dim = 0 }) {
  if (o <= 0.001) return null
  if (hair) return <circle cx={x} cy={y} r={(R * 70) / 125} fill={tint('var(--text-secondary)', 40)} stroke="var(--text-primary)" strokeWidth="2" opacity={o} />
  const rc = Math.max(2.5, (R * core) / 125)
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={R} fill={tint('var(--text-secondary)', 16)} stroke="var(--text-secondary)" strokeWidth="2.2" />
      {light > 0.001 && <circle cx={x} cy={y} r={rc * 2.6 + 4} fill="var(--text-primary)" opacity={0.2 * light * (1 - dim)} />}
      <circle cx={x} cy={y} r={rc} fill={light > 0.5 && dim < 0.5 ? 'var(--text-primary)' : 'var(--background)'} stroke="var(--text-primary)" strokeWidth="2" />
    </g>
  )
}

function FiberCore({ A, P, scene }) {
  const v = scene.visual, t = A.t
  const W0 = P ? 30 : 60, W1 = P ? 510 : 900, SY = P ? 200 : 230
  const b0Out = 1 - A.p('inside', 0.5)
  const zoom = A.p('inside', 0.9, 0.1, easeInOut)
  const toArc = A.p('bends', 0.8, 0, easeInOut)
  const up = A.p('units', 0.9, 0, easeInOut)
  const pulsesOn = A.p('flashes', 0.4)
  const pulses = pulseTrain(t, { speed: 1, n: 3, reduced: A.reduced })
  // ---------- b0: the strand ----------
  const strandO = 1 - A.p('inside', 0.6)
  const bright = A.p('glass', 0.6)
  const thick = A.p('strand', 0.5)
  const nk = clamp(A.since('noise') / 1.4)
  const noiseX = P ? 190 : 430
  const ring = P ? [270, SY, 70, 26] : [680, SY, 80, 30]
  const tg = P
    ? { strand: [506, 170, 'end'], hair: [506, 250, 'end'], emi: [30, 150, 'start'], rad: [30, 296, 'start'], ear: [300, 288] }
    : { strand: [60, 196, 'start'], hair: [196, 196, 'start'], emi: [noiseX, 166, 'middle'], rad: [ring[0], 290, 'middle'], ear: [850, 202] }
  const bars = P ? { x0: 130, x1: 500, y: [346, 396], lx: 40 } : { x0: 170, x1: 620, y: [318, 362], lx: 60 }
  const barP = A.p('slowly', 1.4, 0, lin)
  const places = v.places.map(([text, cue], i) => ({ text, cue, kind: ['building', 'city', 'wave'][i], x: P ? [100, 270, 440][i] : [200, 480, 760][i] }))
  const placeY = P ? 560 : 440
  // ---------- b1: the run, then the bend ----------
  const runY = mix(P ? 250 : 260, P ? 110 : 120, up)
  const runO = zoom * (1 - toArc) + up
  const G = fiberGeo(P, 'multi', runY)
  const b1Tags = 1 - A.p('units', 0.4)
  // ---------- b2 ----------
  const trio = P ? { xs: [100, 270, 440], y: 290, R: 50, ly: 372 } : { xs: [200, 360, 520], y: 326, R: 55, ly: 410 }
  const trioL = P ? v.trio.p : v.trio.d
  const wave = P ? { x0: 60, x1: 420, y: 454, lx: 440 } : { x0: 600, x1: 900, y: 298, lx: 750 }
  const strip = P ? { x0: 60, x1: 480, y: 484, h: 38, ly: 550 } : { x0: 600, x1: 900, y: 352, h: 38, ly: 424 }
  const optic = P ? { x: 120, y: 628, eye: [430, 628], tag: [270, 590] } : { x: 620, y: 470, eye: [850, 470], tag: [620, 510] }
  const waveO = A.p('wavelength', 0.5)
  return (
    <g>
      {/* ---------- b0 ---------- */}
      {strandO > 0.001 && (
        <g opacity={strandO}>
          {thick > 0.001 && <rect x={W0} y={SY - 8} width={W1 - W0} height="16" rx="8" fill="none" stroke="var(--text-primary)" strokeWidth="2" opacity={thick} />}
          <line x1={W0} y1={SY} x2={W1} y2={SY} stroke="var(--text-primary)" strokeWidth={mix(2.5, 4, bright)} strokeLinecap="round" opacity={mix(0.45, 1, bright)} />
          {pulsesOn > 0.001 && pulses.map((q, i) => <g key={i} opacity={q.o * pulsesOn}><circle cx={mix(W0 + 8, W1 - 8, q.p)} cy={SY} r="11" fill="var(--text-primary)" opacity="0.22" /><circle cx={mix(W0 + 8, W1 - 8, q.p)} cy={SY} r="5" fill="var(--text-primary)" /></g>)}
          <Txt x={tg.strand[0]} y={tg.strand[1]} s={19} w={700} anchor={tg.strand[2]} o={A.p('strand', 0.4)}>{v.strand}</Txt>
          <Txt x={tg.hair[0]} y={tg.hair[1]} s={19} w={700} anchor={tg.hair[2]} o={A.p('hair', 0.4)}>{v.hair}</Txt>
          {/* noise strokes come down onto the strand and fall away */}
          {nk > 0.001 && nk < 0.999 && [0, 1, 2].map(i => {
            const x = noiseX - 36 + i * 36
            const yy = nk < 0.45 ? mix(SY - 90, SY - 14, nk / 0.45) : mix(SY - 14, SY - 60, (nk - 0.45) / 0.55)
            return <path key={i} d={`M ${x} ${yy - 34} l -6 8 l 12 8 l -12 8 l 12 8 l -6 6`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" opacity={nk < 0.45 ? 1 : 1 - (nk - 0.45) / 0.55} />
          })}
          <Txt x={tg.emi[0]} y={tg.emi[1]} s={19} w={800} anchor={tg.emi[2]} o={A.p('noise', 0.4, 0.7)}>{`${v.noEmi} ✓`}</Txt>
          {/* nothing radiates */}
          <ellipse cx={ring[0]} cy={ring[1]} rx={ring[2]} ry={ring[3]} fill="none" stroke="var(--text-secondary)" strokeWidth="2.2" strokeDasharray="7 6" opacity={A.p('gives', 0.5)} />
          <Txt x={tg.rad[0]} y={tg.rad[1]} s={19} w={700} anchor={tg.rad[2]} o={A.p('gives', 0.4, 0.3)}>{v.noRadiated}</Txt>
          <g opacity={A.p('nearby', 0.4)}>
            <g transform={`translate(${tg.ear[0]} ${tg.ear[1]})`}><Glyph kind="ear" c="var(--text-primary)" /></g>
            <XBadge x={tg.ear[0] + 26} y={tg.ear[1] - 18} s={0.6} tone="neutral" o={A.p('nearby', 0.3, 0.4)} />
          </g>
          {/* fade bars: copper fades fast, fiber barely */}
          {['copper', 'fiber'].map((k, j) => {
            const o = A.p('slowly', 0.4, j * 0.3)
            if (o <= 0.001) return null
            const y = bars.y[j]
            const N = 24
            return (
              <g key={k} opacity={o}>
                <Txt x={bars.lx} y={y + 7} s={19} w={700} anchor="start">{v.fade[j]}</Txt>
                {Array.from({ length: N }, (_, i) => {
                  const q = (i + 0.5) / N
                  if (q > barP) return null
                  const op = j === 0 ? Math.exp(-q * 4.2) : 1 - 0.18 * q
                  return <rect key={i} x={mix(bars.x0, bars.x1, i / N)} y={y - 8} width={(bars.x1 - bars.x0) / N + 0.5} height="16" fill="var(--text-primary)" opacity={op} />
                })}
                <rect x={bars.x0} y={y - 8} width={bars.x1 - bars.x0} height="16" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />
              </g>
            )
          })}
          {places.map(pl => {
            const o = A.p(pl.cue, 0.4)
            return o > 0.001 && (
              <g key={pl.cue} opacity={o}>
                <Icon kind={pl.kind} x={pl.kind === 'building' ? pl.x - 18 : pl.x} y={placeY} s={1.2} />
                {pl.kind === 'building' && <Icon kind="building" x={pl.x + 18} y={placeY} s={1.2} />}
                <Txt x={pl.x} y={placeY + 48} s={19} w={700}>{pl.text}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {/* ---------- b1–b2: the run ---------- */}
      {runO > 0.001 && (
        <g opacity={Math.min(1, runO)} transform={`translate(0 ${runY}) scale(1 ${mix(0.15, 1, zoom)}) translate(0 ${-runY})`}>
          <FiberRun P={P} kind="multi" y={runY} boundary={A.p('boundary', 0.4) * (1 - 0.5 * A.p('bounces', 0.6)) * b1Tags}
            nts={A.p('core', 0.4) * b1Tags}
            tags={[{ text: v.core, at: 'core', x: G.x0 + (G.xr - G.x0) * 0.22, o: A.p('core', 0.4) * b1Tags }, { text: v.cladding, at: 'cladding', x: G.x0 + (G.xr - G.x0) * 0.62, o: A.p('cladding', 0.4) * b1Tags }]}
            rays={[
              { stray: true, p: A.p('differently', 1.4, 0, lin), o: (1 - A.p('bounces', 0.5)) * b1Tags },
              { angle: P ? 16 : 14, p: A.p('bounces', 2.6, 0, lin), o: A.p('bounces', 0.2) * b1Tags, bright: 1 },
            ]}
            pulses={pulses.map(q => ({ ...q, o: q.o * pulsesOn }))} />
        </g>
      )}
      <Txt x={P ? 270 : 480} y={mix(P ? 142 : 184, P ? 112 : 96, toArc)} s={P ? 20 : 22} w={800} o={A.p('reflection', 0.4) * (1 - A.p('units', 0.4))}>{v.tir}</Txt>
      <FiberArc P={P} kind="multi" o={toArc * (1 - A.p('units', 0.5))} p={A.p('bends', 2.0, 0.3, lin)} bounces={P ? 9 : 7} />
      {/* ---------- b2: units ---------- */}
      <Txt x={P ? 270 : 480} y={P ? 204 : 218} s={P ? 19 : 20} w={800} o={A.p('microns', 0.4)}>{v.micron}</Txt>
      {[0, 1, 2].map(i => {
        const o = A.p('seventy', 0.4, i * 0.35)
        return o > 0.001 && (
          <g key={i} opacity={o}>
            <EndView x={trio.xs[i]} y={trio.y} R={trio.R} hair={i === 0} core={i === 1 ? 9 : 50} light={1} />
            <Txt x={trio.xs[i]} y={trio.ly} s={19} w={700}>{trioL[i]}</Txt>
          </g>
        )
      })}
      {waveO > 0.001 && (() => {
        const n = 60, amp = 13, lam = P ? 72 : 60
        const pts = Array.from({ length: n + 1 }, (_, i) => { const x = mix(wave.x0, wave.x1, i / n); return `${x.toFixed(1)},${(wave.y + amp * Math.sin(((x - wave.x0) / lam) * 2 * Math.PI - t * 3)).toFixed(1)}` }).join(' ')
        const bx = wave.x0 + lam * 0.25, by = wave.y - amp - 10
        return (
          <g opacity={waveO}>
            <polyline points={pts} fill="none" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinejoin="round" clipPath={undefined} opacity={mix(0.3, 1, A.p('wavelength', 1.2, 0, lin))} />
            <path d={`M ${bx} ${by + 6} L ${bx} ${by} L ${bx + lam} ${by} L ${bx + lam} ${by + 6}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.2" />
            <Txt x={bx + lam / 2} y={by - 8} s={20} w={800}>{A.on('nanometers') ? `λ (${v.nm})` : 'λ'}</Txt>
          </g>
        )
      })()}
      {v.wavelengths.map(([text, cue], i) => {
        const o = A.p(cue, 0.35)
        const cw = (strip.x1 - strip.x0) / 3
        const x = strip.x0 + i * cw
        return (
          <g key={cue}>
            <rect x={x + 3} y={strip.y} width={cw - 6} height={strip.h} rx="8" fill={tint('var(--text-secondary)', 10)} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray={o < 0.5 ? '6 5' : undefined} opacity={A.p('w850', 0.4)} />
            <Txt x={x + cw / 2} y={strip.y + strip.h / 2 + 7} s={19} w={800} o={o}>{`${text} nm`}</Txt>
          </g>
        )
      })}
      <Txt x={(strip.x0 + strip.x1) / 2} y={strip.ly} s={19} w={700} o={A.p('infrared', 0.4)}>{v.band}</Txt>
      {/* the safety rule */}
      {(() => {
        const o = A.p('optic', 0.4)
        const [ex, ey] = optic.eye
        const cone = A.p('beam', 0.8)
        const fx = optic.x + (P ? 44 : 50)
        return (
          <g>
            {cone > 0.001 && <path d={`M ${fx} ${optic.y - 5} L ${mix(fx, ex - 30, cone)} ${optic.y - 5 - 22 * cone} L ${mix(fx, ex - 30, cone)} ${optic.y + 5 + 22 * cone} L ${fx} ${optic.y + 5} Z`} fill={tint('var(--warning)', 18)} stroke="var(--warning)" strokeWidth="2" strokeDasharray="6 5" opacity={0.9} />}
            <g opacity={o}><g transform={`translate(${optic.x} ${optic.y}) rotate(-90) scale(${P ? 0.6 : 0.7})`}><rect x="-20" y="-56" width="40" height="112" rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="4" /><path d="M -15 56 L -15 71 L 15 71 L 15 56" fill="none" stroke="var(--text-secondary)" strokeWidth="4" /></g></g>
            <Txt x={optic.tag[0]} y={optic.tag[1]} s={19} w={700} o={A.p('module', 0.4)}>{v.opticTag}</Txt>
            <g transform={`translate(${ex} ${ey}) scale(${1 + 0.25 * bump(A.since('damage'), 0.6)})`}><Icon kind="eye-no" x={0} y={0} s={1.2} o={A.p('never', 0.4)} /></g>
          </g>
        )
      })()}
    </g>
  )
}


// ====================================================================================================================
// fiber-modes (scene fiber-modes)
// ====================================================================================================================
// an optic seen from above, pointing right (dir 1) or left (dir -1); s scales the shape only
function OpticSide({ x, y, dir = 1, s = 0.7, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${dir > 0 ? -90 : 90}) scale(${s})`}>
      <rect x="-20" y="-56" width="40" height="112" rx="4" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth={2.5 / s} />
      {[-9, 9].map(dx => <rect key={dx} x={dx - 5} y="34" width="10" height="12" rx="2" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth={1.8 / s} />)}
      <path d="M -15 56 L -15 70 L 15 70 L 15 56" fill="none" stroke="var(--text-secondary)" strokeWidth={2.5 / s} />
    </g>
  )
}
const opticReach = s => 70 * s // centre → bail tip

function FiberModes({ A, P, scene }) {
  const v = scene.visual, t = A.t
  // ---------- stages ----------
  const endsO = 1 - A.p('tiny', 0.6)
  const runsIn = A.p('tiny', 0.7, 0.2)
  const hall = A.p('hallway', 0.7, 0, easeInOut)
  const trade = A.p('tradeoff', 0.6)
  const runsO = runsIn * (1 - trade)
  // ---------- b0 end views ----------
  const E = P ? { xs: [150, 390], y: 200, R: 70, rc: 82, name: 98, br: 300, coreL: 338, alt: 366 } : { xs: [300, 660], y: 228, R: 80, rc: 92, name: 112, br: 332, coreL: 372, alt: 400 }
  const shrinkK = A.p('tiny', 0.6, 0, easeInOut)
  const ends = v.ends.map((e, i) => ({ ...e, um: i === 0 ? 9 : 50 }))
  // ---------- runs ----------
  const SY = 170, MY = 330
  const Gs = fiberGeo(P, 'single', SY), Gm = fiberGeo(P, 'multi', MY)
  const pulsesK = A.p('slowdown', 0.6) * (1 - hall)
  const pulses = pulseTrain(t, { speed: 0.5, n: 3, reduced: A.reduced }).map(q => ({ ...q, o: q.o * pulsesK }))
  const rayO = 1 - hall
  const raysDim = 1 - 0.45 * A.p('slowdown', 0.6)
  const farther = A.p('farther', 0.5)
  const later = A.p('later', 0.5)
  const recvO = later * (1 - hall)
  const showNum = A.on('mode')
  // ---------- b4 columns ----------
  const C = P ? { x: [32, 278], hy: 220, row: 264, pitch: 44, anchor: 'start' } : { x: [260, 680], hy: 230, row: 280, pitch: 46, anchor: 'middle' }
  const tell = A.p('tell6', 0.5)
  const rule = A.p('rule', 0.5)
  const headO = trade * (1 - rule)
  const rowsO = 1 - tell
  const smRows = P ? v.smRowsPhone : v.smRows
  const mmRows = P ? v.mmRowsPhone : v.mmRows
  // single-mode rows: row 0 = "lasers" (+ " · 1310 / 1550 nm" on desktop; replaced by "lasers 1310/1550" on phones)
  const smLines = P
    ? [[A.on('thirteen') ? smRows[1][0] : smRows[0][0], A.p('lasers', 0.4)], [smRows[2][0], A.p(smRows[2][1], 0.4)], [smRows[3][0], A.p(smRows[3][1], 0.4)], [smRows[4][0], A.p(smRows[4][1], 0.4)]]
    : [[smRows[0][0] + (A.on('thirteen') ? typ(smRows[1][0], A.p('thirteen', 0.8, 0, lin)) : ''), A.p('lasers', 0.4)], [smRows[2][0], A.p(smRows[2][1], 0.4)], [smRows[3][0], A.p(smRows[3][1], 0.4)], [smRows[4][0], A.p(smRows[4][1], 0.4)]]
  const opticO = A.p('optic', 0.5) * (1 - A.p('cheap', 0.5))
  const OI = P ? { y: 556, x0: 150, x1: 390, s: 0.5, tag: [270, 604], tag2: 630 } : { y: 128, x0: 380, x1: 580, s: 0.75, tag: [480, 184] }
  const tagParts = v.opticTag
  // b5 letters
  const lettersO = A.p('letters', 0.5) * (1 - tell)
  const headPulse = bump(A.since('letters'), 0.9)
  const smHead = P && A.on('l') ? v.headersPhone[0] : v.columns[0]
  const mmHead = P && A.on('s') ? v.headersPhone[1] : v.columns[1]
  // b6 swatches
  const bandO = A.p('closet', 0.5) * (1 - rule)
  const SW = P
    ? { sm: { x: 44, ys: [300] }, mm: { x: 278, ys: [300, 350, 400] }, grade: [[32, 270], [278, 270]], br: [[34, 296, 340], [268, 296, 440]], brL: [[32, 372, 'start'], [278, 466, 'start']], trap: [270, 506], note: [270, 540] }
    : { sm: { x: 200, ys: [330] }, mm: { x: 560, ys: [330, 380, 430] }, grade: [[260, 308], [680, 308]], br: [[186, 326, 370], [546, 326, 470]], brL: [[176, 354, 'end'], [536, 404, 'end']], note: [680, 506] }
  const swatchPos = v.swatches.map((sw, i) => (sw.side === 'sm' ? [SW.sm.x, SW.sm.ys[0]] : [SW.mm.x, SW.mm.ys[i - 1]]))
  // b7 demo rows
  const D = P ? { ys: [280, 420], o0: 70, o1: 106, s: 0.6, f0: 160, f1: 480 } : { ys: [250, 380], o0: 180, o1: 262, s: 0.8, f0: 330, f1: 600 }
  const pillText = A.on('match') ? v.rule[0] + typ(v.rule[1].slice(v.rule[0].length), A.p('match', 0.7, 0, lin)) : v.rule[0]
  return (
    <g>
      {/* ---------- b0: the two end views ---------- */}
      {endsO > 0.001 && ends.map((e, i) => {
        const x = E.xs[i]
        const sc = mix(1, 0.35, shrinkK)
        const tx = mix(x, (P ? Gs : Gs).x0 + 60, shrinkK), ty = mix(E.y, i === 0 ? SY : MY, shrinkK)
        const bright = mix(0.55, 1, A.p('two', 0.5))
        const coreO = A.p(i === 0 ? 'nine' : 'fifty', 0.5)
        const rc = (E.R * e.um) / 125
        const wb = Math.max(rc, 14) + 4
        return (
          <g key={i} opacity={endsO}>
            <g transform={`translate(${tx} ${ty}) scale(${sc}) translate(${-x} ${-E.y})`} opacity={bright}>
              <circle cx={x} cy={E.y} r={E.rc} fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="3 5" />
              <circle cx={x} cy={E.y} r={E.R} fill={tint('var(--text-secondary)', 16)} stroke="var(--text-secondary)" strokeWidth="2.4" />
              {coreO > 0.001 && <circle cx={x} cy={E.y} r={Math.max(3, rc * mix(0.3, 1, coreO))} fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2.4" opacity={coreO} />}
              {i === 1 && A.p('half', 0.4) > 0.001 && <circle cx={x} cy={E.y} r={(E.R * 62.5) / 125} fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="5 5" opacity={A.p('half', 0.4)} />}
              {/* the width bracket across the still-empty core space */}
              <g opacity={A.p('width', 0.4) * (1 - coreO * 0.7)} stroke="var(--text-primary)" strokeWidth="2.2" strokeLinecap="round">
                <line x1={x - wb} y1={E.y} x2={x + wb} y2={E.y} />
                <line x1={x - wb} y1={E.y - 7} x2={x - wb} y2={E.y + 7} /><line x1={x + wb} y1={E.y - 7} x2={x + wb} y2={E.y + 7} />
              </g>
            </g>
            {shrinkK < 0.5 && (
              <g opacity={1 - shrinkK * 2}>
                <Txt x={x} y={E.name} s={P ? 21 : 22} w={800} o={A.p(i === 0 ? 'singlemode' : 'multimode', 0.4)}>{e.label}</Txt>
                <Txt x={x} y={E.coreL} s={P ? 19 : 20} w={700} o={A.p(e.core[1], 0.4)}>{e.core[0]}</Txt>
                {e.alt && <Txt x={x} y={E.alt} s={19} w={600} fill="var(--text-secondary)" o={A.p(e.alt[1], 0.4)}>{e.alt[0]}</Txt>}
                {/* the 125 µm cladding bracket under each cladding */}
                <path d={`M ${x - E.R} ${E.br - 7} L ${x - E.R} ${E.br} L ${x + E.R} ${E.br} L ${x + E.R} ${E.br - 7}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.2" opacity={A.p('cladding', 0.4)} />
              </g>
            )}
          </g>
        )
      })}
      <Txt x={(E.xs[0] + E.xs[1]) / 2} y={E.br + 7} s={P ? 19 : 20} w={800} o={A.p('cladding', 0.4) * endsO}>{v.cladding}</Txt>
      {/* ---------- b1–b2: the two runs; b3: they become hallways ---------- */}
      {runsO > 0.001 && (
        <g opacity={runsO}>
          <FiberRun P={P} kind="single" y={SY} cladO={1 - hall} coreO={1 - hall}
            label={{ text: v.runs[0], o: 1, glow: bump(A.since('names'), 1.0) }} nts={A.p('tiny', 0.4, 0.6) * (1 - hall)}
            rays={[{ angle: 0, p: A.p('one', 1.6, 0, lin), o: rayO * raysDim }]} pulses={pulses}
            receiver={{ o: recvO, n: 3, sharp: A.p('sharp', 0.4) }} />
          <FiberRun P={P} kind="multi" y={MY} cladO={1 - hall} coreO={1 - hall} hi={0.6 * A.p('limits', 0.5) * (1 - hall)}
            label={{ text: v.runs[1], o: 1, glow: bump(A.since('names'), 1.0) }}
            rays={[
              { angle: 0, p: A.p('many', 1.6, 0, lin), o: A.p('many', 0.3) * rayO * raysDim },
              { angle: P ? 11 : 9, p: mix(0.04, 1, A.p('zigzag', 2.2, 0, lin)), o: A.p('many', 0.3, 0.2) * rayO * raysDim, bright: farther },
              { angle: P ? 20 : 17, p: mix(0.04, 1, A.p('zigzag', 2.6, 0.2, lin)), o: A.p('many', 0.3, 0.4) * rayO * raysDim, bright: farther },
            ]}
            pulses={pulses}
            receiver={{ o: recvO, n: 3, smear: A.p('smeared', 1.2), blur: A.p('blur', 0.8), bits: ['1', '0', '1'], bitsQ: A.p('apart', 0.3) }} />
          {/* mode numbers: a small numbered badge sitting on each multimode ray */}
          {showNum && [0, 1, 2].map(i => {
            const ang = [0, P ? 11 : 9, P ? 20 : 17][i]
            const x0 = Gm.x0 + 4, hc = Gm.core / 2 - 2, kk = Math.tan((ang * Math.PI) / 180)
            // ray 1 (straight) mid-run; ray 2 at its first peak; ray 3 at its second (lower) turn: three distinct spots
            const x = i === 0 ? mix(Gm.x0, Gm.xr, 0.5) : x0 + (i === 1 ? hc / kk : (3 * hc) / kk)
            const yy = i === 0 ? 0 : i === 1 ? -hc : hc
            const o = A.p('mode', 0.35, i * 0.25) * (1 - hall)
            return o > 0.001 && (
              <g key={i} opacity={o}>
                <circle cx={x} cy={MY + yy} r="12" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2" />
                <Txt x={x} y={MY + yy + 6} s={P ? 19 : 18} w={900}>{v.modeTags[i]}</Txt>
              </g>
            )
          })}
          {/* the three rays' dots arriving one after another at the multimode receiver */}
          {later > 0.001 && [0, 1, 2].map(i => {
            const o = A.p('later', 0.2, i * 0.55) * (1 - A.p('smeared', 0.4)) * (1 - hall)
            return o > 0.001 && <circle key={i} cx={Gm.xr + 14 + i * 22} cy={MY - 18 + i * 18} r="6" fill="var(--text-primary)" opacity={o} />
          })}
          <Pill x={Gm.x0 + tw(v.runs[1], 20) + 18} y={MY - Gm.band / 2 - 20} text={v.keyIdea} s={19} anchor="start" c="var(--text-primary)" o={A.p('idea', 0.4) * (1 - hall)} />
          <Pill x={P ? 270 : 440} y={MY + Gm.band / 2 + 36} text={v.dispersion} s={19} c="var(--text-primary)" o={A.p('dispersion', 0.4) * (1 - hall)} />
          {/* the hallways */}
          <Hallway P={P} y={MY} wide o={hall} mode="abreast" runners={A.p('straight', 0.3) + 2 * A.p('weave', 0.4)} run={A.p('weave', 3.4, 0, lin)}
            weavePath={0.8 * A.p('lengths', 0.5)} brackets={A.p('lengths', 0.5)} bracketY={P ? 410 : undefined} />
          <Hallway P={P} y={SY} o={hall} mode="file" runners={3 * A.p('narrowhall', 0.5)} run={A.p('line', 2.3, 0, lin)} />
          <Txt x={P ? 240 : 440} y={P ? 222 : 230} s={19} w={800} o={A.p('started', 0.4) * (1 - trade)}>{`${v.sameSpacing} ✓`}</Txt>
          <Txt x={P ? 270 : 900} y={P ? 480 : 56} s={19} w={700} anchor={P ? 'middle' : 'end'} o={A.p('breaks', 0.4)}>{v.breaks}</Txt>
          <Txt x={P ? 270 : 900} y={P ? 508 : 84} s={19} w={800} anchor={P ? 'middle' : 'end'} o={A.p('tired', 0.4)}>{v.tired}</Txt>
        </g>
      )}
      {/* ---------- b4: the trade-off columns ---------- */}
      {headO > 0.001 && (
        <g opacity={headO}>
          {!P && <line x1="470" y1="204" x2="470" y2={mix(440, 480, A.p('closet', 0.5))} stroke="var(--border)" strokeWidth="2" />}
          {[smHead, mmHead].map((h, i) => {
            const glow = headPulse + 0.6 * A.p(i === 0 ? 'l' : 's', 0.4) * bump(A.since(i === 0 ? 'l' : 's'), 1.2)
            const w = tw(h, 22)
            const x0 = C.anchor === 'start' ? C.x[i] : C.x[i] - w / 2
            return (
              <g key={i}>
                {glow > 0.001 && <rect x={x0 - 8} y={C.hy - 24} width={w + 16} height="32" rx="8" fill="var(--warning)" opacity={0.3 * glow} />}
                <Txt x={C.x[i]} y={C.hy + mix(10, 0, trade)} s={22} w={900} anchor={C.anchor}>{h}</Txt>
                {!P && <Pill x={x0 + w + 12} y={C.hy - 6} text={i === 0 ? v.chips.sm : v.chips.mm} s={19} anchor="start" c="var(--text-primary)" o={A.p(i === 0 ? 'l' : 's', 0.4)} />}
              </g>
            )
          })}
        </g>
      )}
      {rowsO > 0.001 && trade > 0.001 && (
        <g opacity={rowsO}>
          {smLines.map(([text, o], i) => <Txt key={`s${i}`} x={C.x[0]} y={C.row + i * C.pitch} s={P ? 19 : 20} w={700} anchor={C.anchor} o={o}>{text}</Txt>)}
          {mmRows.map(([text, cue], i) => String(text).split('\n').map((ln, j) => <Txt key={`m${i}${j}`} x={C.x[1]} y={C.row + i * C.pitch + j * 24} s={P ? 19 : 20} w={700} anchor={C.anchor} o={A.p(cue, 0.4)}>{ln}</Txt>))}
        </g>
      )}
      {opticO > 0.001 && (
        <g opacity={opticO}>
          <line x1={OI.x0} y1={OI.y} x2={OI.x1} y2={OI.y} stroke="var(--text-primary)" strokeWidth="3" />
          <OpticSide x={OI.x0 - opticReach(OI.s)} y={OI.y} dir={1} s={OI.s} />
          <OpticSide x={OI.x1 + opticReach(OI.s)} y={OI.y} dir={-1} s={OI.s} />
          {P
            ? <>
              <Txt x={OI.tag[0]} y={OI.tag[1]} s={19} w={700}>{typ(tagParts[0][0], A.p('optic', 0.8, 0, lin))}</Txt>
              <Txt x={OI.tag[0]} y={OI.tag2} s={19} w={700}>{typ(tagParts[1][0].replace(/^ · /, ''), A.p('laser', 0.8, 0, lin)) + typ(tagParts[2][0], A.p('detector', 0.5, 0, lin))}</Txt>
            </>
            : <Txt x={OI.tag[0]} y={OI.tag[1]} s={20} w={700}>{typ(tagParts[0][0], A.p('optic', 0.8, 0, lin)) + typ(tagParts[1][0], A.p('laser', 0.8, 0, lin)) + typ(tagParts[2][0], A.p('detector', 0.5, 0, lin))}</Txt>}
        </g>
      )}
      {lettersO > 0.001 && (() => {
        // drawn as "from the 802.3 names:" (end-anchored) + " S · L · E" (start-anchored) so the S's place is exact
        const text = v.lettersTag
        const cut = text.indexOf(':') + 1
        const pre = text.slice(0, cut), post = text.slice(cut).trimStart()
        const [lx, ly] = P ? [300, 600] : [520, 490]
        const s = P ? 19 : 20
        const tp = A.p('letters', 1.0, 0, lin)
        const k = Math.round(text.length * tp)
        const g = A.p('short', 0.4)
        const sx = lx + 7
        return (
          <g opacity={lettersO}>
            {g > 0.001 && <rect x={sx - 4} y={ly - s - 1} width={s * 0.7 + 8} height={s + 8} rx="5" fill="var(--warning)" opacity={0.4 * g} />}
            <Txt x={lx} y={ly} s={s} w={800} anchor="end">{pre.slice(0, k)}</Txt>
            <Txt x={sx} y={ly} s={s} w={800} anchor="start">{post.slice(0, Math.max(0, k - cut - 1))}</Txt>
          </g>
        )
      })()}
      {/* ---------- b6: jacket colours ---------- */}
      {bandO > 0.001 && (
        <g opacity={bandO}>
          {!P && <rect x={100} y={282} width={760} height={198} rx="14" fill="none" stroke="var(--border)" strokeWidth="2" strokeDasharray="8 6" />}
          {P && <rect x={24} y={246} width={492} height={232} rx="14" fill="none" stroke="var(--border)" strokeWidth="2" strokeDasharray="8 6" />}
          {v.grades.map(([text, cue], i) => <Txt key={cue} x={SW.grade[i][0]} y={SW.grade[i][1]} s={20} w={800} anchor={P ? 'start' : 'middle'} o={A.p(cue, 0.4)}>{text}</Txt>)}
          {v.swatches.map((sw, i) => {
            const [x, y] = swatchPos[i]
            const o = A.p(sw.cue, 0.4)
            const isOrange = sw.name === 'orange'
            return (
              <g key={sw.name}>
                <Slot x={x + 18} y={y + 18} w={36} h={36} rx={6} o={A.p('jacket', 0.4) * (1 - o)} />
                <Swatch x={x} y={y} name={sw.label} fill={sw.fill} o={o}
                  pulse={isOrange ? bump(A.since('classic'), 1.0) : 0} warn={isOrange ? A.p('fails', 0.3) : 0}
                  nameW={(i === 0 && A.p('memorize', 0.4) > 0) || (i > 0 && A.p('colors', 0.4) > 0) ? 800 : 700} />
              </g>
            )
          })}
          {v.brackets.map(([text, cue], i) => {
            const o = A.p(cue, 0.4)
            if (o <= 0.001) return null
            const [bx, y0, y1] = SW.br[i]
            const [tx, ty, an] = SW.brL[i]
            return (
              <g key={cue} opacity={o}>
                <path d={`M ${bx + 8} ${y0} L ${bx} ${y0} L ${bx} ${y1} L ${bx + 8} ${y1}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.6" />
                <Txt x={tx} y={ty} s={19} w={800} anchor={an}>{text}</Txt>
              </g>
            )
          })}
          {P
            ? <>
              <Pill x={SW.trap[0]} y={SW.trap[1]} text={v.trap.tag} s={19} c="var(--warning)" o={A.p('fails', 0.4)} />
              <Txt x={SW.note[0]} y={SW.note[1]} s={19} w={700} o={A.p('thirtythree', 0.4)}>{typ(v.trap.p, A.p('thirtythree', 0.5, 0, lin))}</Txt>
            </>
            : <Txt x={SW.note[0]} y={SW.note[1]} s={20} w={800} o={A.p('fails', 0.4)}>{A.on('thirtythree') ? v.trap.tag + typ(v.trap.d.slice(v.trap.tag.length), A.p('thirtythree', 0.5, 0, lin)) : typ(v.trap.tag, A.p('fails', 0.6, 0, lin))}</Txt>}
        </g>
      )}
      {/* ---------- b7: fiber and optics must match ---------- */}
      {rule > 0.001 && (
        <g opacity={rule}>
          <Pill x={P ? 270 : 480} y={P ? 116 : 126} text={pillText} s={P ? 20 : 22} c="var(--text-primary)" />
          {v.demos.map((d, i) => {
            const o = A.p(d.cue, 0.4)
            if (o <= 0.001) return null
            const y = D.ys[i]
            const ox = mix(D.o0, D.o1, A.p(d.cue, 1.0, 0.2, easeInOut))
            const xO = A.p(d.cue, 0.3, 1.1)
            const xs = 0.8 * (1 + 0.3 * bump(A.since('reliable'), 0.6))
            return (
              <g key={i} opacity={o}>
                <line x1={D.f0} y1={y} x2={D.f1} y2={y} stroke="var(--text-secondary)" strokeWidth="8" strokeLinecap="round" />
                <OpticSide x={ox} y={y} dir={1} s={D.s} />
                {P
                  ? <>
                    <Txt x={40} y={y + 50} s={19} w={700} anchor="start">{d.phone[0]}</Txt>
                    <Swatch x={40} y={y + 62} w={26} h={26} name={d.phone[1]} fill={d.fill} />
                  </>
                  : <>
                    <Txt x={D.o1} y={y - 34} s={20} w={700}>{d.optic}</Txt>
                    <Swatch x={D.f1 + 20} y={y - 18} name={d.fiber} fill={d.fill} s={20} />
                  </>}
                <XBadge x={D.f0 - 2} y={y} s={xs} o={xO} />
              </g>
            )
          })}
        </g>
      )}
    </g>
  )
}


// ====================================================================================================================
// annex-fiber (scene annex)
// ====================================================================================================================
function AnnexFiber({ A, P, scene }) {
  const v = scene.visual, t = A.t
  const N = v.annex
  const shrink = P ? A.p('puzzle', 0.8, 0, easeInOut) : 0
  const scale = mix(1, 0.8, shrink), top = P ? mix(80, 64, shrink) : undefined
  const pts = annexPoints(P, scale, undefined, top)
  const map = pts.T.map
  const bandO = A.p('multimode', 0.4) * (1 - A.p('bonus', 0.5))
  const bonus = A.p('bonus', 0.5)
  // the cable lane's evolving label
  const sm = A.on('singlemode')
  const cableD = sm ? N.cable[1] : A.on('#1') ? N.cable[0] : A.on('pipe') ? `${N.cable[0]} ${v.pipe}` : N.cable[0]
  const names = P
    ? { ruler: N.ruler, tick100: A.on('h100') ? v.tpTag.p : N.rulerTick, conduit: N.cablePhone.conduit, cable: sm ? N.cablePhone.l1 : v.pipe, cable2: v.noMetal }
    : { ruler: N.ruler, tick100: N.rulerTick, cable: cableD }
  const lbl = P
    ? { ruler: A.p('fifty', 0.4), tick100: A.p('h100', 0.4) * (1 - A.p('puzzle', 0.4)), conduit: A.p('conduit', 0.4), cable: sm ? A.p('singlemode', 0.4) : A.p('pipe', 0.4) * (1 - A.p('#1', 0.4)), cable2: A.p('metal', 0.4) }
    : { ruler: A.p('fifty', 0.4), tick100: A.p('h100', 0.4) * (1 - A.p('puzzle', 0.4)), cable: A.p('conduit', 0.4) }
  const glowThink = A.p('think', 0.5) * (1 - A.p('#2', 0.6))
  // the twisted-pair runner (b0): starts at the clinic and stops at the 100 m mark
  const runK = A.p('out', 1.4, 0, easeInOut)
  const tpO = A.p('out', 0.3) * (1 - A.p('puzzle', 0.4))
  const run = P ? { a: map(125, 236), b: map(125, 326) } : { a: [290, 196], b: [410, 196] }
  const rx = mix(run.a[0], run.b[0], runK), ry = mix(run.a[1], run.b[1], runK)
  // the comparison band
  const B = P
    ? { box: [24, 518, 492, 126], div: 270, x: [36, 282], head: 540, rows: [568, 596, 624], anchor: 'start', s: 19 }
    : { box: [320, 26, 600, 76], div: 630, x: [475, 775], head: 46, rows: [70, 94], anchor: 'middle', s: 19 }
  const L = v.band.left, R = v.band.right
  const leftHead = L.head + (A.on('om3') ? typ(` · ${L.add}`, A.p('om3', 0.5, 0, lin)) : '')
  const pillK = A.p('opt2', 0.4)
  const pill = P ? v.pill.p : v.pill.d
  const futureRow = P ? 2 : 1
  const cableRow = P ? 2 : 1
  return (
    <g>
      <AnnexMap P={P} t={t} reduced={A.reduced} scale={scale} top={top}
        o={{ conduit: A.p('fiber', 0.6), fiber: A.p('singlemode', 0.5), ruler: A.p('fifty', 0.5), tick100: A.p('fifty', 0.4, 0.3) }}
        fiberP={A.p('singlemode', 1.2, 0, lin)} names={names} lbl={lbl}
        hi={{ conduit: Math.max(glowThink, bump(A.since('conduit'), 0.9)), cable: bump(A.since('planner'), 1.0) }}
        link={{ o: A.p('puzzle', 0.4) * (1 - A.p('bonus', 0.4)) + A.p('copper', 0.4, 0.8), state: A.on('bonus') ? 'ok' : 'q' }} />
      {/* the "?" pulses on "why" */}
      {(() => { const k = bump(A.since('why'), 0.8); if (k <= 0.001) return null; const [lx, ly] = pts.link; return <circle cx={lx} cy={ly} r={18 + 12 * k} fill="none" stroke="var(--warning)" strokeWidth="3" opacity={k} /> })()}
      {/* b0: the twisted-pair runner and its limit */}
      {tpO > 0.001 && (
        <g opacity={tpO}>
          <line x1={run.a[0]} y1={run.a[1]} x2={rx} y2={ry} stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="6 6" />
          <g transform={`translate(${rx} ${ry})`}><Glyph kind="twist" c="var(--text-primary)" /></g>
          <XBadge x={P ? rx + 30 : rx + 34} y={ry} s={0.65} tone="neutral" o={A.p('h100', 0.3)} />
          {!P && <Txt x={422} y={236} s={19} w={700} o={A.p('h100', 0.4)}>{v.tpTag.d}</Txt>}
        </g>
      )}
      {/* b1–b2: the comparison band */}
      {bandO > 0.001 && (
        <g opacity={bandO}>
          <rect x={B.box[0]} y={B.box[1]} width={B.box[2]} height={B.box[3]} rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
          <line x1={B.div} y1={B.box[1] + 10} x2={B.div} y2={B.box[1] + B.box[3] - 10} stroke="var(--border)" strokeWidth="2" opacity={A.p('singlemode', 0.4)} />
          <Txt x={B.x[0]} y={B.head} s={20} w={900} anchor={B.anchor}>{leftHead}</Txt>
          <Txt x={B.x[0]} y={B.rows[0]} s={B.s} w={700} anchor={B.anchor} o={A.p('fine', 0.4)}>{L.rows[0][0]}</Txt>
          <Txt x={B.x[0]} y={B.rows[1]} s={B.s} w={700} anchor={B.anchor} o={A.p('cheaper', 0.4) * (1 - (P ? pillK : A.p('forty', 0.3)))}>{L.rows[1][0]}</Txt>
          <Txt x={B.x[1]} y={B.head} s={20} w={900} anchor={B.anchor} o={A.p('singlemode', 0.4)}>{R.head}</Txt>
          <Txt x={B.x[1]} y={B.rows[0]} s={B.s} w={800} anchor={B.anchor} o={A.p('singlemode', 0.4, 0.3)}>{R.rows[0]}</Txt>
          <Txt x={B.x[1]} y={B.rows[1]} s={B.s} w={700} anchor={B.anchor} o={A.p('singlemode', 0.4, 0.6) * (1 - (P ? pillK : A.p('same', 0.3)))}>{R.rows[1]}</Txt>
          {/* b2: the future row and the cable row */}
          {(() => {
            const text = P ? L.future.p : L.future.d
            const shown = typ(P ? text.replace(' ✕', '') : text, A.p('forty', 0.9, 0, lin))
            const y = B.rows[futureRow]
            const w = tw(P ? text.replace(' ✕', '') : text, B.s, 0.53)
            const xEnd = B.anchor === 'start' ? B.x[0] + w : B.x[0] + w / 2
            return (
              <g opacity={A.p('forty', 0.3)}>
                <Txt x={B.x[0]} y={y} s={B.s} w={700} anchor={B.anchor}>{shown}</Txt>
                <XBadge x={xEnd + 20} y={y - 6} s={0.6} tone="neutral" o={A.p('reach', 0.3)} />
              </g>
            )
          })()}
          <Txt x={B.x[1]} y={B.rows[cableRow]} s={B.s} w={800} anchor={B.anchor} o={A.p('same', 0.4)}>{R.cable}</Txt>
          {P && pillK > 0.001 && (
            <g opacity={pillK}>
              <rect x={30} y={B.rows[1] - 21} width={480} height={30} rx="15" fill={tint('var(--warning)', Math.round(30 * A.p('upgrade', 0.4)))} stroke="var(--text-primary)" strokeWidth="2" />
              <Txt x={B.x[0]} y={B.rows[1]} s={B.s} w={800} anchor="start">{typ(pill[0], A.p('opt2', 0.7, 0, lin))}</Txt>
              <Txt x={B.x[1]} y={B.rows[1]} s={B.s} w={800} anchor="start">{typ(pill[1], A.p('decades', 0.7, 0, lin))}</Txt>
            </g>
          )}
        </g>
      )}
      {!P && pillK > 0.001 && (
        <g opacity={pillK * (1 - bonus)}>
          <rect x={300} y={194} width={320} height={66} rx="20" fill={tint('var(--warning)', Math.round(30 * A.p('upgrade', 0.4)))} stroke="var(--text-primary)" strokeWidth="2.2" />
          <Txt x={460} y={221} s={20} w={800}>{typ(pill[0], A.p('opt2', 0.7, 0, lin))}</Txt>
          <Txt x={460} y={247} s={20} w={800}>{typ(pill[1], A.p('decades', 0.7, 0, lin))}</Txt>
        </g>
      )}
      {/* b2: digging is the expensive part */}
      {(() => {
        const o = A.p('digging', 0.4) * (1 - bonus)
        if (o <= 0.001) return null
        const [dx, dy] = P ? [205, 285] : [330, 326]
        const dig = A.reduced ? 0 : 3 * Math.sin(t * 9)
        return (
          <g opacity={o}>
            <Icon kind="digger" x={dx} y={dy + dig * A.p('digging', 0.3) * (1 - A.p('expensive', 0.3, 1.5))} s={1.4} />
            <Txt x={P ? dx - 24 : dx} y={P ? dy + 46 : dy - 34} s={20} w={900} o={A.p('expensive', 0.4)}>{v.digger.cost}</Txt>
            <g opacity={A.p('twice', 0.4)}>
              <Txt x={P ? dx + 22 : dx + 60} y={P ? dy + 46 : dy - 34} s={20} w={800}>{v.digger.twice}</Txt>
              <line x1={(P ? dx + 22 : dx + 60) - 18} y1={(P ? dy + 46 : dy - 34) - 7} x2={(P ? dx + 22 : dx + 60) - 18 + 36 * A.p('twice', 0.5, 0.3)} y2={(P ? dy + 46 : dy - 34) - 7} stroke="var(--text-primary)" strokeWidth="3" />
            </g>
          </g>
        )
      })()}
      {/* the planner ✓ on the cable label */}
      {(() => {
        const [cx, cy] = P ? map(320, 411) : [456, 440]
        const x = P ? cx + tw(N.cablePhone.l1, 19, 0.53) + 18 : cx + tw(N.cable[1], 20, 0.53) / 2 + 20
        return <><Check x={x} y={cy - 7} s={0.6} o={A.p('planner', 0.4) * (1 - bonus)} /><Burst x={x} y={cy - 7} s={A.since('planner')} r={14} reduced={A.reduced} /></>
      })()}
      {/* b3: no metal, lightning, the copper ghost */}
      {!P && <Pill x={460} y={238} text={v.noMetal} s={20} c="var(--text-primary)" o={A.p('metal', 0.4)} />}
      {(() => {
        const o = A.p('lightning', 0.25)
        if (o <= 0.001) return null
        const [bx, by] = P ? [212, 300] : [628, 84]
        const drop = 1 - A.p('lightning', 0.35, 0, backOut)
        const flash = bump(A.since('lightning'), 0.5)
        return (
          <g opacity={o}>
            {flash > 0.001 && <circle cx={bx} cy={by + 20} r={40} fill="var(--warning)" opacity={0.3 * flash} />}
            <Icon kind="bolt" x={bx} y={by - 30 * drop} s={P ? 1.3 : 1.8} o={1} />
          </g>
        )
      })()}
      {(() => {
        const o = A.p('copper', 0.4)
        if (o <= 0.001) return null
        const a = P ? map(100, 470) : [650, 300], z = P ? map(100, 230) : [270, 300]
        const k = A.reduced ? 1 : clamp(A.since('copper') / 1.4)
        const px = mix(a[0], z[0], k), py = mix(a[1], z[1], k)
        return (
          <g opacity={o}>
            <line x1={a[0]} y1={a[1]} x2={z[0]} y2={z[1]} stroke={FAULT} strokeWidth="3" strokeDasharray="8 7" />
            {k < 0.999 && <circle cx={px} cy={py} r="8" fill={FAULT} />}
            <Txt x={P ? a[0] : 380} y={P ? a[1] - 16 : 288} s={19} w={800} fill={FAULT_TEXT} anchor="middle">copper</Txt>
          </g>
        )
      })()}
      <LabStrip P={P} y={P ? 570 : 456} lab={v.lab.lab} text={v.lab.text} o={A.p('fourteen', 0.45)} p={A.p('fourteen', 0.9, 0, lin)}
        sub={`${v.lab.sub}${A.on('list') ? v.lab.subAdd : ''}`} subP={A.on('list') ? mix(v.lab.sub.length / (v.lab.sub.length + v.lab.subAdd.length), 1, A.p('list', 0.5, 0, lin)) : A.p('build', 0.6, 0, lin)} />
      <DockChip P={P} text={v.board.cards[1].dock} mark="open" hi={bump(A.since('whiteboard'), 1.0)} />
      <FiveQs P={P} chip={0} o={A.p('far', 0.3) * (1 - A.p('far', 0.4, 2.0))} />
    </g>
  )
}

registerAnims({ 'coax-line': CoaxLine, 'fiber-core': FiberCore, 'fiber-modes': FiberModes, 'annex-fiber': AnnexFiber })
