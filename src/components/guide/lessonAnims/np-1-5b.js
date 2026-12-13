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
// since(A, ) is +Infinity for an earlier beat's cue and -Infinity for a later one: keep every use finite
const since = (A, k) => { const s = A.since(k); return Number.isFinite(s) ? s : s > 0 ? 1e6 : -1e6 }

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
  const v = scene.visual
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
  // b0: a faint 35% preview of the layers b1 builds, so the disc reads as "this cable" from the first word
  const pv = 0.35 * filled
  const xsec = {
    jacket: filled, conductor: Math.max(pv, L('conductor')), insulation: Math.max(pv, L('insulation')), foil: Math.max(pv, L('shield')), braid: Math.max(pv, L('braid')),
    axis: A.p('axis', 0.5) * labO,
  }
  const glowShield = A.p('completely', 0.5) * labO
  const hi = { foil: glowShield, braid: glowShield, conductor: bump(since(A, 'conductor'), 1), insulation: bump(since(A, 'insulation'), 1), jacket: bump(since(A, 'jacket'), 1) }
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
  const dipK = bump(since(A, 'dip'), 1.4)

  return (
    <g>
      {/* ---------- b0–b2: the cross-section ---------- */}
      {xsO > 0.001 && (
        <g opacity={xsO}>
          {filled < 0.999 && <circle cx={cx} cy={cy} r={cr} fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="8 7" opacity={1 - filled} />}
          <CableEnd P={P} x={cx} y={cy} r={cr} kind="coax" o={xsec} hi={hi} labels={labels} labelSide="right" labelX={P ? 330 : cx + cr + 40} />
          <NoiseBounce x={cx - cr} y={cy} k={A.reduced ? 0 : clamp(since(A, 'noise') / 1.1)} o={labO} gap={P ? 30 : 36} len={P ? 50 : 80} />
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
          <Plug kind="bnc" x={pb[0]} y={pb[1]} s={pb[2]} o={bO} rot={bncRot} slide={bump(since(A, 'pushes'), 0.7)} flash={clamp(since(A, 'quarter') / 0.6 - 0.3)} />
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
      <DockChip P={P} text={v.board.cards[2].dock} red="main line cut" mark="fault" o={chainO} hi={bump(since(A, 'backup'), 1)} />
      <LabStrip P={P} y={P ? 570 : 456} lab={v.lab.lab} text={v.lab.text} o={A.p('fifteen', 0.45)} p={A.p('fifteen', 1.0, 0, lin)}
        sub={`${v.lab.sub}${A.on('labco') ? v.lab.subAdd : ''}`} subP={A.on('labco') ? mix(v.lab.sub.length / (v.lab.sub.length + v.lab.subAdd.length), 1, A.p('labco', 0.45, 0, lin)) : A.p('labmodem', 0.8, 0, lin)} />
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
  const pulsesOn = A.p('flashes', 0.4)
  const pulses = pulseTrain(t, { speed: 1, n: 3, reduced: A.reduced })
  // ---------- b0: the strand ----------
  const strandO = 1 - A.p('inside', 0.6)
  const bright = A.p('glass', 0.6)
  const thick = A.p('strand', 0.5)
  const nk = A.reduced ? 0 : clamp(since(A, 'noise') / 1.4)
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
  const runY = P ? 250 : 260
  const runO = zoom * (1 - toArc)
  const G = fiberGeo(P, 'multi', runY)
  const b1Tags = 1 - A.p('units', 0.4)
  // ---------- b2 ----------
  // b2: the micron trio leaves when the wavelength starts, so the wave, the nm strip and the safety rule get the frame
  const trio = P ? { xs: [100, 270, 440], y: 250, R: 50, ly: 334 } : { xs: [280, 480, 680], y: 240, R: 60, ly: 334 }
  const trioOut = 1 - A.p('wavelength', 0.5)
  const trioL = P ? v.trio.p : v.trio.d
  const wave = P ? { x0: 60, x1: 480, y: 214, lx: 440 } : { x0: 180, x1: 780, y: 196, lx: 750 }
  const strip = P ? { x0: 60, x1: 480, y: 262, h: 38, ly: 332 } : { x0: 180, x1: 780, y: 244, h: 40, ly: 318 }
  const optic = P ? { x: 140, y: 440, eye: [420, 440], tag: [270, 500] } : { x: 330, y: 410, eye: [700, 410], tag: [330, 462] }
  const waveO = A.p('wavelength', 0.5)
  return (
    <g>
      {/* ---------- b0 ---------- */}
      {strandO > 0.001 && (
        <g opacity={strandO}>
          {/* the set from frame 1: the strand inside its cladding outline (it firms up on "strand") */}
          <rect x={W0} y={SY - 8} width={W1 - W0} height="16" rx="8" fill={tint('var(--text-secondary)', 10)} stroke={thick > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={mix(1.6, 2.2, thick)} opacity={mix(0.6, 1, thick)} data-obj="glass strand" />
          <circle cx={W0 + 8} cy={SY} r="5" fill="var(--text-primary)" opacity={mix(0.5, 1, bright)} />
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
          <Txt x={(bars.x0 + bars.x1) / 2} y={bars.y[1] + 34} s={19} w={700} fill="var(--text-secondary)" o={A.p('slowly', 0.4, 1.0)}>{v.fadeCaption}</Txt>
          {places.map(pl => {
            const o = A.p(pl.cue, 0.25)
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
      <Txt x={P ? 270 : 480} y={mix(P ? 142 : 184, P ? 112 : 96, toArc)} s={P ? 20 : 22} w={800} o={A.p('reflection', 0.4) * (1 - A.p('microns', 0.5))}>{v.tir}</Txt>
      <FiberArc P={P} kind="multi" o={toArc * (1 - A.p('microns', 0.5))} p={A.p('bends', 2.0, 0.3, lin)} bounces={P ? 9 : 7} />
      {/* ---------- b2: units ---------- */}
      <Txt x={P ? 270 : 480} y={P ? 150 : 132} s={P ? 19 : 20} w={800} o={A.p('microns', 0.4) * trioOut}>{v.micron}</Txt>
      {/* three empty end-view slots wait from "microns" until each circle draws */}
      {[0, 1, 2].map(i => { const o = A.p('microns', 0.4) * (1 - A.p('seventy', 0.4, i * 0.35)) * trioOut; return o > 0.001 && <circle key={`s${i}`} cx={trio.xs[i]} cy={trio.y} r={trio.R} fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" opacity={o} /> })}
      {[0, 1, 2].map(i => {
        const o = A.p('seventy', 0.4, i * 0.35) * trioOut
        return o > 0.001 && (
          <g key={i} opacity={o}>
            <EndView x={trio.xs[i]} y={trio.y} R={trio.R} hair={i === 0} core={i === 1 ? 9 : 50} light={1} />
            <Txt x={trio.xs[i]} y={trio.ly} s={19} w={700}>{trioL[i]}</Txt>
          </g>
        )
      })}
      {waveO > 0.001 && (() => {
        const n = 60, amp = 13, lam = P ? 72 : 60
        const pts = Array.from({ length: n + 1 }, (_, i) => { const x = mix(wave.x0, wave.x1, i / n); return `${x.toFixed(1)},${(wave.y + amp * Math.sin(((x - wave.x0) / lam) * 2 * Math.PI - (A.reduced ? 0 : t * 3))).toFixed(1)}` }).join(' ')
        const bx = wave.x0 + lam * 0.25, by = wave.y - amp - 10
        return (
          <g opacity={waveO}>
            <polyline points={pts} fill="none" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinejoin="round" opacity={mix(0.3, 1, A.p('wavelength', 1.2, 0, lin))} />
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
            <Txt x={optic.x} y={optic.y - 28} s={19} w={800} o={o}>{v.opticLabel}</Txt>
            <g transform={`translate(${ex} ${ey}) scale(${1 + 0.25 * bump(since(A, 'damage'), 0.6)})`}><Icon kind="eye-no" x={0} y={0} s={1.2} o={A.p('never', 0.4)} /></g>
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

// the received pulses for the bit pattern "1 0 1": a flash only where the bit is 1. As `smear` grows the flashes widen
// and spill into the empty 0 slot, which turns red with `blur` (the receiver can't tell them apart). Used full width
// on phones (with a label) and as the small receiver strip at the end of each run on desktop (bits above it).
function PulseStrip({ x0, x1, y, h, pattern = ['1', '0', '1'], smear = 0, blur = 0, o = 1, label, bits, bitsQ = 0, sharp = 0, bitsY }) {
  if (o <= 0.001) return null
  const n = pattern.length
  const w = x1 - x0, base = y + h - 8, top = y + 10
  const sig = mix(Math.max(2.5, w / 60), w / n, clamp(smear))
  const cs = Array.from({ length: n }, (_, i) => x0 + (w * (i + 0.5)) / n)
  const on = cs.filter((_, i) => pattern[i] === '1')
  const pts = Array.from({ length: 81 }, (_, j) => {
    const xx = x0 + (w * j) / 80
    const val = on.reduce((a, c) => a + Math.exp(-(((xx - c) / sig) ** 2)), 0)
    return `${xx.toFixed(1)},${(base - Math.min(1.25, val) * (base - top) * mix(1, 0.6, clamp(smear))).toFixed(1)}`
  }).join(' ')
  return (
    <g opacity={o} data-obj="received pulses">
      {label && <Txt x={x0} y={y - 10} s={19} w={800} anchor="start">{label}</Txt>}
      <rect x={x0} y={y} width={w} height={h} rx="8" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      {/* the 0 slot: dashed while empty, red once the neighbours' light fills it */}
      {cs.map((c, i) => pattern[i] === '0' && <rect key={i} x={c - w / n / 2 + 3} y={top - 4} width={w / n - 6} height={base - top + 4} rx="4" fill={blur > 0.001 ? FAULT : 'none'} fillOpacity={0.35 * blur} stroke="var(--border)" strokeWidth="1.5" strokeDasharray="4 4" />)}
      <polyline points={pts} fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinejoin="round" />
      {bits && bits.map((b2, i) => <Txt key={i} x={cs[i]} y={bitsY ?? y + h + 24} s={19} w={800} fill={bitsQ > 0.5 ? FAULT_TEXT : 'var(--text-primary)'}>{bitsQ > 0.5 ? '?' : b2}</Txt>)}
      {sharp > 0.001 && <Check x={label ? x1 - 20 : (x0 + x1) / 2} y={label ? y + 18 : y - 16} s={0.6} o={sharp} />}
    </g>
  )
}
// runner glyphs for the hallway analogy (Hallway's own dots hidden): same positions as Hallway's runners
function hallGeo(P, wide, y) {
  const X0 = P ? 30 : 80, X1 = P ? 440 : 800
  const h = wide ? (P ? 100 : 120) : P ? 36 : 40
  const fin = X1 - 20, start = X0 + (P ? 60 : 80), rr = P ? 9 : 10
  return { X0, X1, Y: y, h, fin, start, L: fin - start, amp: h / 2 - rr - 4 }
}
function Runners({ P, wide, y, run, count, t = 0, reduced }) {
  const G = hallGeo(P, wide, y)
  const out = []
  for (let i = 0; i < 3; i++) {
    const ro = clamp(count - i)
    if (ro <= 0.001) continue
    let x, yy, ang = 0
    if (!wide) { x = G.start - 30 * i + clamp(run) * G.L; yy = y }
    else {
      const f = [1, 0.8, 0.66][i], q = clamp(run) * f, k = i === 1 ? 3 : 4, sg = i === 1 ? 1 : -1
      x = G.start + q * G.L
      yy = i === 0 ? y : y + G.amp * Math.sin(2 * Math.PI * k * q) * sg
      if (i > 0) ang = Math.atan((G.amp * Math.cos(2 * Math.PI * k * q) * sg * 2 * Math.PI * k) / G.L) * (180 / Math.PI)
    }
    if (x < G.X0 + 6) continue
    const moving = run > 0.001 && run < 0.999 && !reduced
    const leg = moving ? Math.sin(t * 14 + i) * 5 : 0
    out.push(
      <g key={i} opacity={ro} transform={`translate(${x} ${yy}) rotate(${ang})`}>
        <path d={`M -2 -5 L ${-9 + leg} -9 M -2 5 L ${-9 - leg} 9`} stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="-2" cy="0" rx="7" ry="6" fill="var(--text-primary)" />
        <circle cx="8" cy="0" r="4.6" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.2" />
      </g>,
    )
  }
  return <g data-obj="runners">{out}</g>
}

function FiberModes({ A, P, scene }) {
  const v = scene.visual, t = A.t
  // ---------- stages ----------
  const endsO = 1 - A.p('tiny', 0.6)
  const runsIn = A.p('tiny', 0.7, 0.2)
  const hall = A.p('hallway', 0.7, 0, easeInOut)
  const runsO = runsIn * (1 - A.p('tradeoff', 0.6))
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
  // ---------- b4–b7: the compare picture (two optic + cable rows), then the jacket shelf ----------
  const trade = A.p('tradeoff', 0.6)
  const tell = A.p('tell6', 0.5)
  const rule = A.p('rule', 0.5)
  const pinOut = 1 - A.p('#9', 0.3)
  const cmpO = trade * (1 - rule)
  const aux = 1 - tell // beams, rulers, cost marks, building, city: the b4 picture's extras leave on "tell"
  const jack = A.p('jacket', 0.6, 0, easeInOut)
  const K = P
    ? { lx: 32, smL: 140, mmL: 320, sub: 24, sm: 200, mm: 400, ox: 54, os: 0.45, x0: 96, endSm: [300, 430], endMm: 300, mmShort: 170, rul: 30, rulL: 56,
      tag: [[270, 62], [270, 88]], beamX: 32, chipX: 0, bld: [252, 400], bldL: [[280, 394], [280, 418]], city: [492, 160], nts: [506, 282],
      stub: { x1: 300, mm: [380, 420, 460], name: 316, print: 256 }, br: null, flag: 172, srX: 60, trap: [270, 590], note: [270, 624], mem: [520, 548], letters: [300, 600] }
    : { lx: 40, smL: 140, mmL: 300, sub: 26, sm: 190, mm: 380, ox: 100, os: 0.6, x0: 150, endSm: [460, 780], endMm: 460, mmShort: 300, rul: 34, rulL: 62,
      tag: [[480, 64]], beamX: 200, chipX: 480, bld: [422, 380], bldL: [[448, 386]], city: [892, 190], nts: [916, 278],
      stub: { x1: 460, mm: [320, 360, 400], name: 480, print: 404 }, br: 690, flag: 330, srX: 108, note: [480, 470], letters: [520, 490] }
  const reach = opticReach(K.os)
  const beyond = A.p('beyond', 1.2, 0, easeInOut)
  const smEnd = mix(K.endSm[0], K.endSm[1], beyond * (1 - jack)) // the stub shrinks back for the shelf
  // the multimode reach is drawn in proportion (about a quarter of the frame); the stub length returns for the shelf
  const mmEnd = mix(K.endMm, K.mmShort, A.p('hundreds', 1.0, 0, easeInOut) * (1 - jack))
  const mmY = jack > 0 ? mix(K.mm, K.stub.mm[1], jack) : K.mm
  const nearO = A.p('optic', 0.5) * (1 - jack)
  const farO = A.p('detector', 0.5) * (1 - jack)
  const tagParts = v.opticTag
  const tagO = A.p('optic', 0.4) * (1 - A.p('cheap', 0.5))
  // b5 letters
  const lettersO = A.p('letters', 0.5) * (1 - tell)
  const headPulse = bump(since(A, 'letters'), 0.9)
  const smHead = P && A.on('l') ? (A.on('e5') ? v.headersPhone[0] : 'Single-mode · L') : v.columns[0]
  const mmHead = P && A.on('s') ? v.headersPhone[1] : v.columns[1]
  // b6–b7 jackets: SM stub = the single-mode cable; MM stubs orange / aqua (the multimode cable) / lime
  const stubs = v.swatches.map((sw, i) => ({ ...sw, y: i === 0 ? K.sm : K.stub.mm[i - 1], print: v.prints[i] }))
  // b8 demo rows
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
            label={{ text: v.runs[0], o: 1, glow: bump(since(A, 'names'), 1.0) }} nts={A.p('tiny', 0.4, 0.6) * (1 - hall)}
            rays={[{ angle: 0, p: A.p('one', 1.6, 0, lin), o: rayO * raysDim }]} pulses={pulses}
            receiver={{ o: 0 }} />
          <FiberRun P={P} kind="multi" y={MY} cladO={1 - hall} coreO={1 - hall} hi={0.6 * A.p('limits', 0.5) * (1 - hall)}
            label={{ text: v.runs[1], o: 1, glow: bump(since(A, 'names'), 1.0) }}
            rays={[
              { angle: 0, p: A.p('many', 1.6, 0, lin), o: A.p('many', 0.3) * rayO * raysDim },
              { angle: P ? 11 : 9, p: mix(0.04, 1, A.p('zigzag', 2.2, 0, lin)), o: A.p('many', 0.3, 0.2) * rayO * raysDim, bright: farther },
              { angle: P ? 20 : 17, p: mix(0.04, 1, A.p('zigzag', 2.6, 0.2, lin)), o: A.p('many', 0.3, 0.4) * rayO * raysDim, bright: farther },
            ]}
            pulses={pulses}
            receiver={{ o: 0 }} />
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
          {/* the three rays' dots arriving one after another at the multimode receiver (phone: at the inset's left) */}
          {later > 0.001 && [0, 1, 2].map(i => {
            const o = A.p('later', 0.2, i * 0.55) * (1 - A.p('smeared', 0.4)) * (1 - hall)
            return o > 0.001 && <circle key={i} cx={P ? 70 + i * 30 : Gm.xr + 14 + i * 22} cy={P ? 576 : MY - 18 + i * 18} r="6" fill="var(--text-primary)" opacity={o} />
          })}
          {/* phone: the received pulses, full width in the empty lower half */}
          {P && <PulseStrip x0={32} x1={508} y={460} h={56} label={v.inset[0]} sharp={A.p('sharp', 0.4)} o={recvO} />}
          {P && <PulseStrip x0={32} x1={508} y={556} h={56} label={v.inset[1]} smear={A.p('smeared', 1.2)} blur={A.p('blur', 0.8)} bits={['1', '0', '1']} bitsQ={A.p('apart', 0.3)} o={recvO} />}
          {/* desktop: the receiver strip at the end of each run */}
          {!P && <PulseStrip x0={Gs.xr + 6} x1={Gs.x1} y={SY - Gs.band / 2} h={Gs.band} sharp={A.p('sharp', 0.4)} o={recvO} />}
          {!P && <PulseStrip x0={Gm.xr + 6} x1={Gm.x1} y={MY - Gm.band / 2} h={Gm.band} smear={A.p('smeared', 1.2)} blur={A.p('blur', 0.8)} bits={['1', '0', '1']} bitsQ={A.p('apart', 0.3)} bitsY={MY - Gm.band / 2 - 10} o={recvO} />}
          <Pill x={Gm.x0 + tw(v.runs[1], 20) + 18} y={MY - Gm.band / 2 - 20} text={v.keyIdea} s={19} anchor="start" c="var(--text-primary)" o={A.p('idea', 0.4) * (1 - hall)} />
          <Pill x={P ? 270 : 440} y={MY + Gm.band / 2 + 36} text={v.dispersion} s={19} c="var(--text-primary)" o={A.p('dispersion', 0.4) * (1 - hall)} />
          {/* the hallways */}
          <Hallway P={P} y={MY} wide o={hall} mode="abreast" runners={0} run={0}
            weavePath={0.8 * A.p('lengths', 0.5)} brackets={A.p('lengths', 0.5)} bracketY={P ? 410 : undefined} />
          <Hallway P={P} y={SY} o={hall} mode="file" runners={0} run={0} />
          {hall > 0.001 && (() => {
            const gn = hallGeo(P, false, SY), gw = hallGeo(P, true, MY)
            return (
              <g opacity={hall}>
                {[gn, gw].map((g, i) => <line key={i} x1={g.start} y1={g.Y - g.h / 2} x2={g.start} y2={g.Y + g.h / 2} stroke="var(--text-primary)" strokeWidth="3" />)}
                <Txt x={gn.start} y={gn.Y - gn.h / 2 - 10} s={19} w={700}>{v.track[0]}</Txt>
                <Txt x={gn.fin} y={gn.Y - gn.h / 2 - 10} s={19} w={700}>{v.track[1]}</Txt>
                <Runners P={P} wide y={MY} count={A.p('straight', 0.3) + 2 * A.p('weave', 0.4)} run={A.p('weave', 3.4, 0, lin)} t={t} reduced={A.reduced} />
                <Runners P={P} y={SY} count={3 * A.p('narrowhall', 0.5)} run={A.p('line', 2.3, 0, lin)} t={t} reduced={A.reduced} />
              </g>
            )
          })()}
          <Txt x={P ? 240 : 440} y={P ? 222 : 230} s={19} w={800} o={A.p('started', 0.4) * (1 - trade)}>{`${v.sameSpacing} ✓`}</Txt>
          <Txt x={P ? 270 : 900} y={P ? 480 : 56} s={19} w={700} anchor={P ? 'middle' : 'end'} o={A.p('breaks', 0.4)}>{v.breaks}</Txt>
          <Txt x={P ? 270 : 900} y={P ? 508 : 84} s={19} w={800} anchor={P ? 'middle' : 'end'} o={A.p('tired', 0.4)}>{v.tired}</Txt>
        </g>
      )}
      {/* ---------- b4–b7: the compare picture, then the jacket shelf ---------- */}
      {cmpO > 0.001 && (
        <g opacity={cmpO}>
          {/* row labels (b5: the letters join them) */}
          {[smHead, mmHead].map((h, i) => {
            const y = i === 0 ? K.smL : K.mmL
            const glow = headPulse + bump(since(A, i === 0 ? 'l' : 's'), 1.0) + (i === 0 ? bump(since(A, 'memorize'), 1.2) : bump(since(A, 'colors'), 1.2))
            const w = tw(h, 22)
            return (
              <g key={i}>
                {glow > 0.001 && <rect x={K.lx - 8} y={y - 24} width={w + 16} height="32" rx="8" fill="var(--warning)" opacity={0.3 * Math.min(1, glow)} />}
                <Txt x={K.lx} y={y} s={22} w={900} anchor="start">{h}</Txt>
                {!P && <Pill x={K.chipX} y={y - 6} text={i === 0 ? (A.on('e5') ? v.chips.sm : 'L') : v.chips.mm} s={19} anchor="start" c="var(--text-primary)" o={A.p(i === 0 ? 'l' : 's', 0.4) * aux} />}
              </g>
            )
          })}
          {/* the optic definition, typed over the two rows */}
          {tagO > 0.001 && (P
            ? <g opacity={tagO}>
              <Txt x={K.tag[0][0]} y={K.tag[0][1]} s={19} w={700}>{typ(tagParts[0][0], A.p('optic', 0.7, 0, lin))}</Txt>
              <Txt x={K.tag[1][0]} y={K.tag[1][1]} s={19} w={700}>{typ(tagParts[1][0].replace(/^ · /, ''), A.p('laser', 0.5, 0, lin)) + typ(tagParts[2][0], A.p('detector', 0.4, 0, lin))}</Txt>
            </g>
            : <Txt x={K.tag[0][0]} y={K.tag[0][1]} s={20} w={700} o={tagO}>{typ(tagParts[0][0], A.p('optic', 0.7, 0, lin)) + typ(tagParts[1][0], A.p('laser', 0.6, 0, lin)) + typ(tagParts[2][0], A.p('detector', 0.4, 0, lin))}</Txt>)}
          {/* the cables (neutral until the jackets get their colours in b6) */}
          {[0, 1].map(i => {
            const y = i === 0 ? K.sm : mmY
            const x1 = i === 0 ? smEnd : mmEnd
            const sw = stubs[i === 0 ? 0 : 2]
            const fillK = A.p(sw.cue, 0.5)
            const w = mix(5, P ? 14 : 16, jack)
            return (
              <g key={i}>
                <line x1={K.x0} y1={y} x2={i === 0 ? mix(x1, K.stub.x1, jack) : x1} y2={y} stroke="var(--text-secondary)" strokeWidth={w} strokeLinecap="round" />
                {fillK > 0.001 && <line x1={K.x0} y1={y} x2={i === 0 ? mix(x1, K.stub.x1, jack) : x1} y2={y} stroke={sw.fill} strokeWidth={w - 4} strokeLinecap="round" opacity={fillK} />}
                <OpticSide x={K.ox} y={y} dir={1} s={K.os} o={nearO} />
                <OpticSide x={x1 + reach} y={y} dir={-1} s={K.os} o={farO} />
              </g>
            )
          })}
          {/* b4 extras: beams, labels, rulers, cost marks, building and region */}
          {aux > 0.001 && (
            <g opacity={aux}>
              {/* single-mode: a narrow laser beam; multimode: a wide cone */}
              {(() => {
                const o = A.p('lasers', 0.4) * (1 - jack)
                const px = K.ox + reach + 2
                return o > 0.001 && <path d={`M ${px} ${K.sm - 2} L ${px + (P ? 70 : 110)} ${K.sm - 3.5} L ${px + (P ? 70 : 110)} ${K.sm + 3.5} L ${px} ${K.sm + 2} Z`} fill="var(--text-primary)" opacity={0.85 * o} />
              })()}
              {(() => {
                const o = A.p('cheaper', 0.4) * (1 - jack)
                const px = K.ox + reach + 2
                return o > 0.001 && <path d={`M ${px} ${K.mm - 3} L ${px + (P ? 70 : 110)} ${K.mm - 22} L ${px + (P ? 70 : 110)} ${K.mm + 22} L ${px} ${K.mm + 3} Z`} fill={tint('var(--text-primary)', 35)} stroke="var(--text-primary)" strokeWidth="1.5" opacity={0.8 * o} />
              })()}
              <Txt x={K.beamX} y={K.smL + (P ? K.sub : 0)} s={19} w={700} anchor="start" o={A.p('lasers', 0.4)}>{P ? (A.on('thirteen') ? v.smRowsPhone[1][0] : v.smRowsPhone[0][0]) : v.smRows[0][0] + (A.on('thirteen') ? typ(v.smRows[1][0], A.p('thirteen', 0.6, 0, lin)) : '')}</Txt>
              <Txt x={K.beamX} y={K.mmL + K.sub} s={19} w={700} anchor="start" o={A.p('cheaper', 0.4)}>{P ? v.mmRowsPhone[0][0] : v.mmRows[0][0]}</Txt>
              <Txt x={K.beamX} y={K.mmL + K.sub * 2} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={A.p('leds', 0.4)}>{P ? v.mmRowsPhone[1][0] : v.mmRows[1][0]}</Txt>
              {/* reach rulers */}
              {[0, 1].map(i => {
                const y = (i === 0 ? K.sm : K.mm) + K.rul
                // single-mode runs off the right edge (10 km+); multimode stops at a flag a quarter of the way
                const x1 = i === 0 ? (P ? 560 : 980) : mmEnd + reach * 2
                const o = i === 0 ? A.p('beyond', 0.4) : A.p('hundreds', 0.4)
                const draw = i === 0 ? A.p('beyond', 1.0, 0, easeInOut) : 1
                const xe = mix(K.x0, x1, draw)
                return o > 0.001 && (
                  <g key={i} opacity={o}>
                    <path d={`M ${K.x0 - reach * 0.6} ${y - 6} L ${K.x0 - reach * 0.6} ${y} L ${xe} ${y}${i === 1 ? ` L ${xe} ${y - 6}` : ''}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.2" />
                    <Txt x={i === 0 ? (P ? 506 : 916) : P ? K.x0 : x1} y={(i === 0 ? K.sm : K.mm) + K.rulL} s={19} w={800} anchor={P && i === 1 ? 'start' : 'end'}>{i === 0 ? v.reachFlags.sm : v.reachFlags.mm}</Txt>
                  </g>
                )
              })}
              <Txt x={K.ox} y={K.sm + K.rulL} s={20} w={900} o={A.p('costmore', 0.4)}>{v.cost[1]}</Txt>
              <Txt x={P ? 190 : 300} y={K.sm + K.rulL} s={20} w={900} o={A.p('cheap', 0.4)}>{v.cost[0]}</Txt>
              <Txt x={K.ox} y={K.mm + K.rulL} s={20} w={900} o={A.p('cheaper', 0.4, 0.4)}>{v.cost[2]}</Txt>
              <g opacity={A.p('building', 0.4)}>
                <Icon kind="building" x={K.bld[0]} y={K.bld[1]} s={1.2} />
                {(P ? v.mmRowsPhone[3][0].split('\n') : [v.mmRows[3][0]]).map((ln, j) => <Txt key={j} x={K.bldL[j][0]} y={K.bldL[j][1]} s={19} w={700} anchor="start">{ln}</Txt>)}
              </g>
              <Icon kind="city" x={K.city[0]} y={K.city[1]} s={P ? 0.8 : 1} o={A.p('beyond', 0.4, 0.8)} />
              <Txt x={K.nts[0]} y={K.nts[1]} s={19} w={600} anchor="end" fill="var(--text-secondary)" o={A.p('beyond', 0.4, 1.0)}>{v.reachFlags.nts}</Txt>
            </g>
          )}
          {/* b6: the jacket shelf (stubs printed with their grade, colour names printed beside them) */}
          {[0, 1].map(i => <Txt key={i} x={P ? K.lx : K.beamX} y={(i === 0 ? K.smL : K.mmL) + (P ? K.sub : 0)} s={19} w={800} anchor="start" o={A.p(v.grades[i][1], 0.4)}>{v.grades[i][0]}</Txt>)}
          {stubs.map((sb, i) => {
            const o = i === 0 || i === 2 ? jack : A.p(sb.cue, 0.4)
            if (o <= 0.001) return null
            const fillK = A.p(sb.cue, 0.5)
            const isOrange = sb.name === 'orange'
            const warn = isOrange ? A.p('fails', 0.3) : 0
            const pulse = isOrange ? bump(since(A, 'classic'), 1.0) : 0
            const w = P ? 14 : 16
            const pw = tw(sb.print, 19, 0.6) + 14
            return (
              <g key={sb.name} opacity={o}>
                {i !== 0 && i !== 2 && (
                  <>
                    {pulse > 0.001 && <line x1={K.x0} y1={sb.y} x2={K.stub.x1} y2={sb.y} stroke="var(--warning)" strokeWidth={w + 12} strokeLinecap="round" opacity={0.35 * pulse} />}
                    <line x1={K.x0} y1={sb.y} x2={K.stub.x1} y2={sb.y} stroke={warn > 0.5 ? 'var(--warning)' : 'var(--text-secondary)'} strokeWidth={w} strokeLinecap="round" />
                    <line x1={K.x0} y1={sb.y} x2={K.stub.x1} y2={sb.y} stroke={sb.fill} strokeWidth={w - 4} strokeLinecap="round" opacity={fillK} />
                  </>
                )}
                {/* the printed grade on the jacket */}
                <g opacity={fillK}>
                  <rect x={K.stub.print - pw / 2} y={sb.y - 12} width={pw} height="24" rx="5" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth={isOrange && A.p('classic', 0.4) > 0.5 ? 3 : 1.5} />
                  <Txt x={K.stub.print} y={sb.y + 7} s={19} w={800}>{sb.print}</Txt>
                  <Txt x={K.stub.name} y={sb.y + 7} s={19} w={(i === 0 && A.on('memorize')) || (i > 0 && A.on('colors')) ? 800 : 700} anchor="start">{sb.label}</Txt>
                </g>
              </g>
            )
          })}
          {/* b7: single-mode vs the other colours */}
          {!P && v.brackets.map(([text, cue], i) => {
            const o = A.p(cue, 0.4)
            if (o <= 0.001) return null
            const y0 = i === 0 ? K.sm - 14 : K.stub.mm[0] - 14, y1 = i === 0 ? K.sm + 14 : K.stub.mm[2] + 14
            return (
              <g key={cue} opacity={o}>
                <path d={`M ${K.br - 8} ${y0} L ${K.br} ${y0} L ${K.br} ${y1} L ${K.br - 8} ${y1}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.6" />
                <Txt x={K.br + 12} y={(y0 + y1) / 2 + 7} s={19} w={800} anchor="start">{text}</Txt>
              </g>
            )
          })}
          {P && v.memorizePhone.map((text, i) => <Txt key={i} x={K.lx} y={K.mem[i]} s={19} w={800} anchor="start" o={A.p(i === 0 ? 'memorize' : 'colors', 0.4)}>{text}</Txt>)}
          {/* b7: an SR link on OM1 stops at 33 m */}
          {(() => {
            const o = A.p('thirtythree', 0.4)
            if (o <= 0.001) return null
            const y = K.stub.mm[0]
            const k = A.p('thirtythree', 0.9, 0, easeInOut)
            const fx = mix(K.x0, K.flag, k)
            return (
              <g opacity={o}>
                <OpticSide x={K.x0 - opticReach(0.4)} y={y} dir={1} s={0.4} />
                <line x1={K.x0} y1={y} x2={fx} y2={y} stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" />
                {k > 0.95 && <><line x1={K.flag} y1={y - 8} x2={K.flag} y2={y - 34} stroke="var(--text-primary)" strokeWidth="2.5" /><path d={`M ${K.flag} ${y - 34} L ${K.flag + 18} ${y - 28} L ${K.flag} ${y - 22} Z`} fill="var(--warning)" stroke="var(--text-primary)" strokeWidth="1.5" /><Txt x={K.flag + 24} y={y - 24} s={19} w={900} anchor="start">{v.srFlag}</Txt></>}
              </g>
            )
          })()}
          {P
            ? <>
              <Pill x={K.trap[0]} y={K.trap[1]} text={v.trap.tag} s={19} c="var(--warning)" o={A.p('fails', 0.4)} />
              <Txt x={K.note[0]} y={K.note[1]} s={19} w={700} o={A.p('thirtythree', 0.4)}>{typ(v.trap.p, A.p('thirtythree', 0.5, 0, lin))}</Txt>
            </>
            : <Txt x={K.note[0]} y={K.note[1]} s={20} w={800} o={A.p('fails', 0.4)}>{A.on('thirtythree') ? v.trap.tag + typ(v.trap.d.slice(v.trap.tag.length), A.p('thirtythree', 0.5, 0, lin)) : typ(v.trap.tag, A.p('fails', 0.6, 0, lin))}</Txt>}
        </g>
      )}
      {lettersO > 0.001 && (() => {
        // drawn as "from the 802.3 names:" (end-anchored) + " S · L · E" (start-anchored) so the S's place is exact
        const text = v.lettersTag
        const cut = text.indexOf(':') + 1
        const pre = text.slice(0, cut), post = text.slice(cut).trimStart()
        const [lx, ly] = K.letters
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
      {/* ---------- b8: fiber and optics must match (the pill leaves under the b9 exam pin) ---------- */}
      {rule > 0.001 && (
        <g opacity={rule}>
          <Pill x={P ? 270 : 480} y={P ? 116 : 126} text={pillText} s={P ? 20 : 22} c="var(--text-primary)" o={pinOut} />
          {v.demos.map((d, i) => {
            const o = A.p(d.cue, 0.4)
            if (o <= 0.001) return null
            const y = D.ys[i]
            const ox = mix(D.o0, D.o1, A.p(d.cue, 1.0, 0.2, easeInOut))
            const xO = A.p(d.cue, 0.3, 1.1)
            const xs = 0.8 * (1 + 0.3 * bump(since(A, 'reliable'), 0.6))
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
  const scale = mix(1, 0.75, shrink), top = P ? mix(80, 64, shrink) : undefined
  const pts = annexPoints(P, scale, undefined, top)
  const map = pts.T.map
  const bandO = A.p('multimode', 0.4) * (1 - A.p('bonus', 0.5))
  const bonus = A.p('bonus', 0.5)
  // the cable lane's evolving label
  const sm = A.on('singlemode')
  const cableD = sm ? N.cable[1] : A.on('#1') ? N.cable[0] : A.on('pipe') ? `${N.cable[0]} ${v.pipe}` : N.cable[0]
  const names = P
    ? { ruler: N.ruler, tick100: A.on('h100') ? v.tpTag.p : N.rulerTick, conduit: A.on('metal') ? v.noMetal : N.cablePhone.conduit, cable: sm ? N.cablePhone.l1 : v.pipe }
    : { ruler: N.ruler, tick100: N.rulerTick, cable: cableD }
  const lbl = P
    ? { ruler: A.p('fifty', 0.4), tick100: A.p('h100', 0.4) * (1 - A.p('puzzle', 0.4)), conduit: A.p('conduit', 0.4) * (1 - A.p('bonus', 0.4)) + A.p('metal', 0.4), cable: sm ? A.p('singlemode', 0.4) : A.p('pipe', 0.4) * (1 - A.p('#1', 0.4)) }
    : { ruler: A.p('fifty', 0.4), tick100: A.p('h100', 0.4) * (1 - A.p('puzzle', 0.4)), cable: A.p('conduit', 0.4) }
  const glowThink = A.p('think', 0.5) * (1 - A.p('#2', 0.6))
  // the twisted-pair runner (b0): starts at the clinic and stops at the 100 m mark
  const runK = A.p('out', 1.4, 0, easeInOut)
  const tpO = A.p('out', 0.3) * (1 - A.p('puzzle', 0.4))
  const run = P ? { a: map(125, 236), b: map(125, 326) } : { a: [290, 196], b: [410, 196] }
  const rx = mix(run.a[0], run.b[0], runK), ry = mix(run.a[1], run.b[1], runK)
  // the comparison band
  const B = P
    ? { box: [24, 490, 492, 118], div: 270, x: [36, 282], head: 512, rows: [538, 562, 586], anchor: 'start', s: 19 }
    : { box: [320, 24, 600, 72], div: 630, x: [475, 775], head: 45, rows: [68, 90], anchor: 'middle', s: 19 }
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
        hi={{ conduit: Math.max(glowThink, bump(since(A, 'conduit'), 0.9)), cable: bump(since(A, 'planner'), 1.0) }}
        link={{ o: A.p('puzzle', 0.4), state: A.on('planner') ? 'ok' : 'q' }} />
      {/* the "?" pulses on "why" */}
      {(() => { const k = bump(since(A, 'why'), 0.8); if (k <= 0.001) return null; const [lx, ly] = pts.link; return <circle cx={lx} cy={ly} r={18 + 12 * k} fill="none" stroke="var(--warning)" strokeWidth="3" opacity={k} /> })()}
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
          <Txt x={B.x[0]} y={B.rows[1]} s={B.s} w={700} anchor={B.anchor} o={A.p('cheaper', 0.4) * (1 - (P ? 0 : A.p('forty', 0.3)))}>{L.rows[1][0]}</Txt>
          <Txt x={B.x[1]} y={B.head} s={20} w={900} anchor={B.anchor} o={A.p('singlemode', 0.4)}>{R.head}</Txt>
          <Txt x={B.x[1]} y={B.rows[0]} s={B.s} w={800} anchor={B.anchor} o={A.p('singlemode', 0.4, 0.3)}>{R.rows[0]}</Txt>
          <Txt x={B.x[1]} y={B.rows[1]} s={B.s} w={700} anchor={B.anchor} o={A.p('singlemode', 0.4, 0.6) * (1 - (P ? 0 : A.p('same', 0.3)))}>{R.rows[1]}</Txt>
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
          {/* phone: the single-mode choice as its own full-width pill under the table (never across the columns) */}
          {P && pillK > 0.001 && (() => {
            const cut = pill.indexOf(',') + 1
            const shown = A.on('decades') ? pill.slice(0, cut) + typ(pill.slice(cut), A.p('decades', 0.7, 0, lin)) : typ(pill.slice(0, cut), A.p('opt2', 0.8, 0, lin))
            const glow = Math.max(A.p('upgrade', 0.4) * 0.6, bump(since(A, 'planner'), 1.2))
            return (
              <g opacity={pillK}>
                <rect x={24} y={614} width={492} height={34} rx="17" fill={tint('var(--warning)', Math.round(35 * glow))} stroke="var(--text-primary)" strokeWidth="2" />
                <Txt x={270} y={637} s={19} w={800}>{shown}</Txt>
              </g>
            )
          })()}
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
        const [dx, dy] = P ? [205, 250] : [330, 326]
        const dig = A.reduced ? 0 : 3 * Math.sin(t * 9)
        return (
          <g opacity={o}>
            <Icon kind="digger" x={dx} y={dy + dig * A.p('digging', 0.3) * (1 - A.p('expensive', 0.3, 1.5))} s={1.4} />
            {!P && <Txt x={dx} y={dy - 34} s={20} w={900} o={A.p('expensive', 0.4)}>{v.digger.cost}</Txt>}
            {P && <Txt x={map(320, 0)[0] + 24} y={334} s={19} w={800} anchor="start" o={A.p('expensive', 0.4)}>{typ(v.digOnce.slice(0, v.digOnce.indexOf(v.digger.cost)), A.p('twice', 0.5, 0, lin)) + v.digger.cost}</Txt>}
            <g opacity={P ? 0 : A.p('twice', 0.4)}>
              <Txt x={P ? dx + 22 : dx + 60} y={P ? dy + 46 : dy - 34} s={20} w={800}>{v.digger.twice}</Txt>
              <line x1={(P ? dx + 22 : dx + 60) - 18} y1={(P ? dy + 46 : dy - 34) - 7} x2={(P ? dx + 22 : dx + 60) - 18 + 36 * A.p('twice', 0.5, 0.3)} y2={(P ? dy + 46 : dy - 34) - 7} stroke="var(--text-primary)" strokeWidth="3" />
            </g>
          </g>
        )
      })()}
      {/* on "planner" the conduit's "?" turns into the ✓ (AnnexMap's link state); a burst marks the change */}
      <Burst x={pts.link[0]} y={pts.link[1]} s={since(A, 'planner')} r={18} reduced={A.reduced} />
      {/* b3: no metal, lightning, the copper ghost */}
      {!P && <Pill x={460} y={238} text={v.noMetal} s={20} c="var(--text-primary)" o={A.p('metal', 0.4)} />}
      {(() => {
        const o = A.p('lightning', 0.25)
        if (o <= 0.001) return null
        const [bx, by] = P ? [212, 300] : [628, 84]
        const drop = 1 - A.p('lightning', 0.35, 0, backOut)
        const flash = bump(since(A, 'lightning'), 0.5)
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
        const k = A.reduced ? 1 : clamp(since(A, 'copper') / 1.4)
        const px = mix(a[0], z[0], k), py = mix(a[1], z[1], k)
        return (
          <g opacity={o}>
            {/* a "what if": amber, not red (red is kept for real faults) */}
            <line x1={a[0]} y1={a[1]} x2={z[0]} y2={z[1]} stroke="var(--warning)" strokeWidth="3.5" strokeDasharray="8 7" />
            {k < 0.999 && <circle cx={px} cy={py} r="8" fill="var(--warning)" stroke="var(--text-primary)" strokeWidth="1.5" />}
            <Txt x={P ? a[0] : 380} y={P ? a[1] - 16 : 288} s={19} w={800} anchor="middle">copper</Txt>
          </g>
        )
      })()}
      <LabStrip P={P} y={P ? 570 : 456} lab={v.lab.lab} text={v.lab.text} o={A.p('fourteen', 0.45)} p={A.p('fourteen', 0.9, 0, lin)}
        sub={`${v.lab.sub}${A.on('list') ? v.lab.subAdd : ''}`} subP={A.on('list') ? mix(v.lab.sub.length / (v.lab.sub.length + v.lab.subAdd.length), 1, A.p('list', 0.5, 0, lin)) : A.p('build', 0.6, 0, lin)} />
      <DockChip P={P} text={v.board.cards[1].dock} mark="open" hi={bump(since(A, 'whiteboard'), 1.0)} />
      <FiveQs P={P} chip={0} o={A.p('far', 0.3) * (1 - A.p('far', 0.4, 2.0))} />
    </g>
  )
}


// ====================================================================================================================
// fiber-plugs (scene connectors)
// ====================================================================================================================
// a bare fiber seen from the side, from x0 to x1 (the end at x1 when dir 1, at x0 when dir -1); dy offsets the core
function BareFiber({ x0, x1, y, dy = 0, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={Math.min(x0, x1)} y={y - 16} width={Math.abs(x1 - x0)} height="32" fill={tint('var(--text-secondary)', 14)} stroke="var(--text-secondary)" strokeWidth="2" />
      <rect x={Math.min(x0, x1)} y={y + dy - 3} width={Math.abs(x1 - x0)} height="6" fill="var(--text-primary)" />
    </g>
  )
}
// a ferrule tip seen from the side: body from x - len to x (dir 1, tip on the right) or x to x + len (dir -1);
// kind 'upc' (almost flat, slightly domed) | 'apc' (an 8° angled face)
function FerruleTip({ x, y, len = 120, h = 56, dir = 1, kind = 'upc', o = 1, dim = 0 }) {
  if (o <= 0.001) return null
  const hh = h / 2
  const off = kind === 'apc' ? h * Math.tan((8 * Math.PI) / 180) : 0
  const bx = dir > 0 ? x - len : x + len
  const d = kind === 'apc'
    ? `M ${bx} ${y - hh} L ${x} ${y - hh} L ${x + dir * off} ${y + hh} L ${bx} ${y + hh} Z`
    : `M ${bx} ${y - hh} L ${x} ${y - hh} Q ${x + dir * 6} ${y} ${x} ${y + hh} L ${bx} ${y + hh} Z`
  return (
    <g opacity={o * (1 - 0.5 * dim)}>
      <path d={d} fill={tint('var(--text-secondary)', 18)} stroke="var(--text-primary)" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1={bx} y1={y} x2={x + (kind === 'apc' ? (dir * off) / 2 : dir * 4)} y2={y} stroke="var(--text-primary)" strokeWidth="3" opacity="0.8" />
    </g>
  )
}
// an optic box with two ports on its front face (polarity diagram)
function PortBox({ x0, y0, w, h, side = 'right', o = 1, led = 'off', ports }) {
  if (o <= 0.001) return null
  const fx = side === 'right' ? x0 + w : x0
  return (
    <g opacity={o}>
      <rect x={x0} y={y0} width={w} height={h} rx="10" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.5" />
      {ports.map((py, i) => <rect key={i} x={fx - 8} y={py - 8} width="16" height="16" rx="3" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2" />)}
      <circle cx={side === 'right' ? x0 + w - 16 : x0 + 16} cy={y0 - 12} r="7" fill={led === 'on' ? 'var(--success)' : 'var(--background)'} stroke={led === 'dark' ? FAULT : led === 'on' ? 'var(--success)' : 'var(--text-secondary)'} strokeWidth="2.2" />
    </g>
  )
}

// a connector seen from the side, doing its latch motion: k 0..1 = the motion; flash 0..1 (SC click); n fibers (MPO)
function SideConn({ kind, x, y, k = 0, flash = 0, n = 12, o = 1, s: sc = 1 }) {
  if (o <= 0.001) return null
  const ln = 'var(--text-secondary)', pr = 'var(--text-primary)'
  let g = null
  if (kind === 'sc') {
    const dx = 14 * k
    g = (
      <g>
        <rect x={20} y={-22} width={44} height={44} rx="4" fill="none" stroke={ln} strokeWidth="2.4" strokeDasharray="5 4" />
        <line x1={-84} y1={0} x2={-60 + dx} y2={0} stroke={pr} strokeWidth="3" />
        <rect x={-60 + dx} y={-16} width={64} height={32} rx="4" fill="var(--surface)" stroke={pr} strokeWidth="2.4" />
        {flash > 0.001 && flash < 0.999 && [-1, 1].map(sg => <path key={sg} d={`M ${12 + dx} ${sg * 20} l 8 ${sg * 10} M ${18 + dx} ${sg * 16} l 12 ${sg * 4}`} stroke={pr} strokeWidth="2.4" strokeLinecap="round" opacity={1 - flash} />)}
      </g>
    )
  } else if (kind === 'lc') {
    const press = clamp(k * 2), dx = 14 * clamp(k * 2 - 1)
    const a = mix(-24, -8, press)
    g = (
      <g>
        <rect x={20} y={-18} width={40} height={36} rx="4" fill="none" stroke={ln} strokeWidth="2.4" strokeDasharray="5 4" />
        <line x1={-76} y1={0} x2={-44 + dx} y2={0} stroke={pr} strokeWidth="3" />
        <rect x={-44 + dx} y={-11} width={48} height={22} rx="3" fill="var(--surface)" stroke={pr} strokeWidth="2.4" />
        <path d={`M ${dx} -11 L ${-30 + dx} ${-11 + a}`} stroke={pr} strokeWidth="3" strokeLinecap="round" fill="none" />
        {press > 0.05 && press < 0.95 && <path d={`M ${-26 + dx} ${-11 + a - 14} l 0 10 m -5 -5 l 5 5 l 5 -5`} stroke="var(--warning)" strokeWidth="2.4" strokeLinecap="round" fill="none" />}
      </g>
    )
  } else if (kind === 'st') {
    const off = 14 * k
    g = (
      <g>
        <line x1={-80} y1={0} x2={-50} y2={0} stroke={pr} strokeWidth="3" />
        <rect x={-50} y={-14} width={46} height={28} rx="4" fill="var(--surface)" stroke={pr} strokeWidth="2.4" />
        <rect x={-6} y={-20} width={20} height={40} rx="3" fill="var(--surface)" stroke={pr} strokeWidth="2.4" />
        {[-14, 0, 14].map(d => { const yy = ((d + off + 21) % 42) - 21; return <line key={d} x1={-4} y1={yy} x2={12} y2={yy} stroke={ln} strokeWidth="2" opacity={1 - Math.abs(yy) / 24} /> })}
        <path d="M 30 -22 A 22 22 0 0 1 30 22" fill="none" stroke={k > 0.001 ? 'var(--warning)' : ln} strokeWidth="2.4" opacity={0.3 + 0.7 * clamp(k * 3)} />
        <path d="M 30 22 l -8 -2 m 8 2 l -2 -8" stroke={k > 0.001 ? 'var(--warning)' : ln} strokeWidth="2.4" strokeLinecap="round" opacity={0.3 + 0.7 * clamp(k * 3)} />
      </g>
    )
  } else if (kind === 'mpo') {
    g = (
      <g>
        {Array.from({ length: n }, (_, i) => { const yy = -11 + (22 * (i + 0.5)) / n; return <line key={i} x1={-84} y1={yy * 2.4} x2={-46} y2={yy} stroke={pr} strokeWidth={n > 12 ? 1.2 : 1.8} opacity="0.85" /> })}
        <rect x={-46} y={-14} width={86} height={28} rx="4" fill="var(--surface)" stroke={pr} strokeWidth="2.4" />
        <line x1={40} y1={-10} x2={40} y2={10} stroke={pr} strokeWidth="3" />
      </g>
    )
  }
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${sc})`} data-obj={`${kind} side view`}>{g}</g>
}

function FiberPlugs({ A, P, scene }) {
  const v = scene.visual, t = A.t
  // ---------- b0: two fiber ends, ferrules, a coupler ----------
  const b0O = 1 - A.p('four', 0.5)
  const Y0 = P ? 230 : 250
  const close = A.p('joining', 1.4, 0, easeInOut)
  const meet = A.p('coupler', 1.0, 0.2, easeInOut)
  const gap0 = P ? 80 : 160, gap1 = P ? 22 : 24
  const gap = mix(mix(gap0, gap1, close), 2, meet)
  const cx = P ? 270 : 480
  const xL = cx - gap / 2, xR = cx + gap / 2
  const align = A.p('line', 0.6)
  const fLen = P ? 90 : 130
  const sleeve = A.p('ceramic', 0.5), ferr = A.p('ferrule', 0.5)
  const coup = A.p('coupler', 0.8, 0, easeInOut)
  const cpw = P ? 260 : 330
  // light dots: before the cores line up they reach the gap and scatter; after, they pass through
  const lightO = A.p('light', 0.4)
  const passK = A.p('line', 0.3, 0.4)
  const dots = A.reduced ? [0.5] : [0, 0.33, 0.66].map(ph => (t * 0.45 + ph) % 1)
  const x0F = P ? 30 : 80, x1F = P ? 510 : 880
  // halfway pill + the three ticked icons
  const hwO = A.p('halfway', 0.4) * (1 - A.p('four', 0.4))
  const icons = [['twist', 'cu'], ['coax', 'cu'], ['fiber', 'cu']]
  const icX = P ? [404, 448, 492] : [800, 846, 892]
  // ---------- b1–b2: the four plugs ----------
  const plugsO = A.p('four', 0.5) * (1 - A.p('strands', 0.5))
  const PG = P ? { pos: [[140, 170], [400, 170], [140, 400], [400, 400]], s: 1.75, l: 70, t1: 98, t2: 126 } : { pos: [[150, 210], [370, 210], [590, 210], [810, 210]], s: 2.5, l: 100, t1: 126, t2: 152 }
  const b1TagO = 1 - A.p('m1', 0.3)
  // ---------- b3: polarity ----------
  const polO = A.p('strands', 0.5) * (1 - A.p('annex', 0.5))
  const PB = P
    ? { L: [30, 220, 120, 80], R: [390, 220, 120, 80], top: 242, bot: 280, xl: 158, xr: 382, panel: [245, 296], pol: [270, 360], clock: [216, 402], err: [270, 452], panelL: [270, 330] }
    : { L: [80, 220, 140, 80], R: [740, 220, 140, 80], top: 242, bot: 280, xl: 228, xr: 732, panel: [455, 505], pol: [480, 192], clock: [398, 140], err: [480, 388], panelL: [480, 334] }
  const cross = A.p('reverse', 0.8, 0, easeInOut)
  const f1p = A.p('transmit', 1.8, 0, lin), f2p = A.p('other', 1.6, 0, lin)
  const linkOn = A.p('other', 0.3, 1.6) * (1 - A.p('reverse', 0.3))
  const led = A.on('dark') ? 'dark' : linkOn > 0.5 ? 'on' : 'off'
  const mx = (PB.panel[0] + PB.panel[1]) / 2
  const f1pts = [[PB.xl, PB.top], [PB.panel[0], PB.top], [PB.panel[1], mix(PB.top, PB.bot, cross)], [PB.xr, mix(PB.top, PB.bot, cross)]]
  const f2pts = [[PB.xr, mix(PB.bot, PB.top, cross)], [PB.panel[1], mix(PB.bot, PB.top, cross)], [PB.panel[0], PB.bot], [PB.xl, PB.bot]]
  // ---------- b4: the closet close-up ----------
  const closeO = A.p('annex', 0.6) * (1 - A.p('habits', 0.5))
  const CQ = P
    ? { box: [24, 110, 492, 310], title: [40, 140], sw: [160, 156, 220, 40], swL: [270, 146], led: [184, 176], pl: [240, 300], py: 292, s: 1.5, panel: [60, 292, 420, 48], panelL: [70, 370], inY: [420, 340], inL: [[230, 404, 'end'], [310, 404, 'start']], cordL: [312, 246], tx: [[212, 288, 'end'], [328, 288, 'start']] }
    : { box: [200, 110, 560, 320], title: [220, 142], sw: [370, 168, 220, 44], swL: [604, 196], led: [394, 190], pl: [450, 510], py: 300, s: 1.8, panel: [260, 300, 440, 54], panelL: [270, 386], inY: [430, 354], inL: [[440, 418, 'end'], [520, 418, 'start']], cordL: [532, 256], tx: [[424, 296, 'end'], [536, 296, 'start']] }
  const swapK = A.p('swaps', 1.0, 0, easeInOut)
  const plugX = i => mix(CQ.pl[i], CQ.pl[1 - i], swapK)
  const plugY = CQ.py - 24 * Math.sin(Math.PI * swapK)
  const comes = A.p('comes', 0.4)
  // ---------- b5: polish + cleaning ----------
  const tipsO = A.p('habits', 0.5)
  const TP = P
    ? { a: [150, 230], b: [390, 230], len: 160, h: 76, sw: 300, mate: [270, 444], mlen: 120, mx: [270, 394], cap: [150, 520], ev: [380, 520], R: 36, dirty: [270, 628] }
    : { a: [330, 200], b: [630, 200], len: 130, h: 56, sw: 262, mate: [480, 360], mlen: 140, mx: [480, 312], cap: [290, 440], ev: [520, 440], R: 40, dirty: [760, 446] }
  const mateK = A.p('mate', 0.9, 0, easeInOut)
  return (
    <g>
      {/* ---------- b0 ---------- */}
      {b0O > 0.001 && (
        <g opacity={b0O}>
          <BareFiber x0={x0F} x1={xL} y={Y0} />
          <BareFiber x0={xR} x1={x1F} y={Y0} dy={7 * (1 - align)} />
          {/* ferrules: an outline on "ceramic", filled on "ferrule" */}
          {[0, 1].map(i => {
            const x = i === 0 ? xL - fLen : xR
            return sleeve > 0.001 && (
              <g key={i} opacity={sleeve}>
                <rect x={x} y={Y0 - 24} width={fLen} height="48" rx="8" fill={ferr > 0.001 ? tint('var(--text-secondary)', Math.round(22 * ferr)) : 'none'} stroke="var(--text-primary)" strokeWidth="2.2" strokeDasharray={ferr > 0.5 ? undefined : '6 5'} />
                <Txt x={x + fLen / 2} y={Y0 + (P ? 56 : 60)} s={19} w={700} o={ferr}>{v.ferrule}</Txt>
              </g>
            )
          })}
          {/* the fiber cores redrawn over the ferrules so the light path stays visible */}
          {sleeve > 0.001 && <><rect x={xL - fLen} y={Y0 - 3} width={fLen} height="6" fill="var(--text-primary)" /><rect x={xR} y={Y0 + 7 * (1 - align) - 3} width={fLen} height="6" fill="var(--text-primary)" /></>}
          {coup > 0.001 && (
            <g opacity={coup}>
              <rect x={cx - cpw / 2} y={Y0 - mix(80, 36, coup)} width={cpw} height={2 * mix(80, 36, coup)} rx="12" fill="none" stroke="var(--text-primary)" strokeWidth="3" />
              <Txt x={cx} y={Y0 + (P ? 90 : 96)} s={19} w={800}>coupler</Txt>
            </g>
          )}
          {/* light */}
          {lightO > 0.001 && dots.map((q, i) => {
            const across = passK > 0.5
            const x = across ? mix(x0F + 10, x1F - 10, q) : mix(x0F + 10, xL + 30, q)
            if (!across && x > xL) {
              const k = (x - xL) / 30
              return [-1, 1].map(sg => <circle key={`${i}${sg}`} cx={xL + 14 * k} cy={Y0 + sg * 20 * k} r="4" fill="var(--text-primary)" opacity={lightO * (1 - k)} />)
            }
            return <circle key={i} cx={x} cy={Y0} r="6" fill="var(--text-primary)" opacity={lightO * clamp(Math.min(q, 1 - q) * 10)} />
          })}
          <Txt x={cx} y={P ? 160 : 176} s={20} w={800} o={A.p('work', 0.4) * (1 - A.p('ceramic', 0.4))}>{v.precise}</Txt>
          <Check x={cx} y={P ? 170 : 186} s={0.8} o={A.p('line', 0.4, 0.4)} />
        </g>
      )}
      {hwO > 0.001 && (
        <g opacity={hwO}>
          <Pill x={P ? 506 : 900} y={46} text={v.halfway} s={20} anchor="end" c="var(--purple-text)" />
          {icons.map(([kind, cue], i) => {
            const o = A.p(cue, 0.3, i * 0.25)
            const k = 1 + 0.25 * bump(since(A, 'behind') - i * 0.15, 0.4)
            return o > 0.001 && (
              <g key={kind} opacity={o} transform={`translate(${icX[i]} 92) scale(${0.85 * k})`}>
                <Glyph kind={kind} c="var(--text-primary)" />
                <Txt x={16} y={-10} s={19} w={900}>✓</Txt>
              </g>
            )
          })}
        </g>
      )}
      {/* ---------- b1–b2: SC, LC, ST, MPO ---------- */}
      {plugsO > 0.001 && (
        <g opacity={plugsO}>
          {v.plugs.map((pl, i) => {
            const [x, y] = PG.pos[i]
            const shown = A.p(pl.cue, 0.4)
            const sil = A.p('shape', 0.5)
            const lt = A.p('latch1', 0.3, i * 0.15)
            const lineY = k => y + (k === 0 ? PG.l : k === 1 ? PG.t1 : PG.t2)
            const isLc = pl.k === 'lc', isSt = pl.k === 'st', isSc = pl.k === 'sc', isMpo = pl.k === 'mpo'
            return (
              <g key={pl.k}>
                <Slot x={x} y={y} w={P ? 170 : 200} h={P ? 104 : 136} o={1 - sil * 0.6} />
                <Plug kind={pl.k} x={x} y={y} s={PG.s} o={Math.max(sil, shown)} silhouette={1 - shown}
                  n={isLc ? 1 + A.p('pairs', 0.4) : 1} rows={isMpo ? 1 + A.p('twentyfour', 0.4) : 1}
                  rot={isSt ? 90 * A.p('twist', 0.5, 0, backOut) : 0}
                  slide={isSc ? bump(since(A, 'clicks'), 0.6) : 0} flash={isSc ? clamp(since(A, 'clicks') / 0.6 - 0.2) : 0}
                  latch={isLc ? bump(since(A, 'latch'), 1.0) : 0} />
                {/* the latch tick */}
                <path d={`M ${x - 8} ${y - (P ? 50 : 66)} L ${x} ${y - (P ? 42 : 58)} L ${x + 8} ${y - (P ? 50 : 66)}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.4" strokeLinecap="round" opacity={lt * (1 - shown)} />
                <Txt x={x} y={lineY(0)} s={P ? 21 : 22} w={900} o={shown}>{pl.label}</Txt>
                {pl.extra && <Txt x={x} y={lineY(1)} s={19} w={700} o={A.p(pl.extra[1], 0.4) * b1TagO}>{pl.extra[0]}</Txt>}
                {pl.trick && <Txt x={x} y={lineY(1)} s={19} w={800} o={A.p(pl.trick[1], 0.4, 0.15)}>{pl.trick[0]}</Txt>}
                <Txt x={x} y={lineY(isMpo && P ? 1 : 2)} s={19} w={600} fill="var(--text-secondary)" o={A.p(pl.official[1], 0.4, isMpo && P ? 0.15 : 0)}>{pl.official[0]}</Txt>
                {isLc && pl.size && (() => {
                  const o = A.p(pl.size[1], 0.4)
                  const bx = x - 23 * A.p('pairs', 0.4) * (PG.s / 2)
                  const half = 10 * PG.s
                  const by = y - (P ? 46 : 62)
                  return o > 0.001 && (
                    <g opacity={o}>
                      <path d={`M ${bx - half} ${by + 6} L ${bx - half} ${by} L ${bx + half} ${by} L ${bx + half} ${by + 6}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.2" />
                      <Txt x={bx} y={by - 10} s={19} w={800}>{pl.size[0]}</Txt>
                    </g>
                  )
                })()}
                {isLc && <g opacity={A.p('modules', 0.4) * b1TagO} transform={`translate(${x - (P ? 112 : 118)} ${lineY(1) - 7}) scale(0.7)`}><Glyph kind="optic" c="var(--text-primary)" /></g>}
              </g>
            )
          })}
        </g>
      )}
      {/* ---------- b1–b2: each connector's latch motion, seen from the side (desktop: under each; phone: the latest one) ---------- */}
      {plugsO > 0.001 && (() => {
        const SV = [
          { k: 'sc', cue: 'sc', cues: ['sc', 'clicks', 'm1', 'subscriber'], mo: A.p('clicks', 0.5), flash: clamp(since(A, 'clicks') / 0.5 - 0.6) },
          { k: 'lc', cue: 'lc', cues: ['lc', 'latch', 'little', 'local'], mo: A.p('latch', 1.0, 0, lin) },
          { k: 'st', cue: 'st', cues: ['st', 'twist', 'm2', 'straight'], mo: A.p('twist', 0.7) },
          { k: 'mpo', cue: 'mpo', cues: ['mpo', 'twentyfour', 'forty', 'multifiber'], mo: 0, n: A.on('twentyfour') ? 24 : 12 },
        ]
        if (!P) {
          return (
            <g opacity={plugsO}>
              {SV.map((sv, i) => {
                const o = A.p(sv.cue, 0.4)
                const x = PG.pos[i][0] + (sv.k === 'mpo' ? 4 : 14)
                return o > 0.001 && (
                  <g key={sv.k} opacity={o}>
                    <SideConn kind={sv.k} x={x} y={442} s={1.3} k={sv.mo} flash={sv.flash || 0} n={sv.n || 12} />
                    <Txt x={PG.pos[i][0]} y={500} s={19} w={700} fill="var(--text-secondary)">{v.sideCaptions[i]}</Txt>
                  </g>
                )
              })}
            </g>
          )
        }
        // phone: the connector whose word came last
        let best = -1, bestS = Infinity
        SV.forEach((sv, i) => sv.cues.forEach(c => { const sn = since(A, c); if (sn >= 0 && sn < bestS) { bestS = sn; best = i } }))
        if (best < 0) return null
        const sv = SV[best]
        const o = clamp(bestS / 0.3)
        return (
          <g opacity={plugsO}>
            <g key={sv.k} opacity={o}>
              <SideConn kind={sv.k} x={280} y={578} s={1.25} k={sv.mo} flash={sv.flash || 0} n={sv.n || 12} />
              <Txt x={270} y={628} s={19} w={700} fill="var(--text-secondary)">{`${v.plugs[best].label}: ${v.sideCaptions[best]}`}</Txt>
            </g>
          </g>
        )
      })()}
      {/* ---------- b3: polarity ---------- */}
      {polO > 0.001 && (
        <g opacity={polO}>
          <PortBox x0={PB.L[0]} y0={PB.L[1]} w={PB.L[2]} h={PB.L[3]} side="right" ports={[PB.top, PB.bot]} led={led} />
          <PortBox x0={PB.R[0]} y0={PB.R[1]} w={PB.R[2]} h={PB.R[3]} side="left" ports={[PB.top, PB.bot]} led={led} />
          {/* TX / RX and the A / B positions, inside each box */}
          {(() => {
            const Lx = PB.L[0], Lw = PB.L[2], Rx = PB.R[0], Rw = PB.R[2]
            const tag = (x, y, text, o, an, hi = 0) => o > 0.001 && (
              <g key={`${text}${x}${y}`} opacity={o}>
                {hi > 0.001 && <rect x={an === 'start' ? x - 5 : x - 25} y={y - 21} width="30" height="28" rx="6" fill="var(--warning)" opacity={0.4 * hi} />}
                <Txt x={x} y={y} s={20} w={800} anchor={an}>{text}</Txt>
              </g>
            )
            const abO = A.p('atob', 0.4)
            const P1 = v.polarity
            return (
              <>
                {tag(Lx + Lw - 16, PB.top + 7, P1.tx, A.p('send', 0.4), 'end')}
                {tag(Lx + Lw - 16, PB.bot + 7, P1.rx, A.p('receive', 0.4), 'end')}
                {tag(Rx + 16, PB.top + 7, P1.rx, A.p('arrive', 0.4), 'start')}
                {tag(Rx + 16, PB.bot + 7, P1.tx, A.p('other', 0.4), 'start')}
                {tag(Lx + 14, PB.top + 7, P1.positions[0], abO, 'start', A.p('leaves', 0.4))}
                {tag(Lx + 14, PB.bot + 7, P1.positions[1], abO, 'start')}
                {tag(Rx + Rw - 14, PB.top + 7, P1.positions[1], abO, 'end', A.p('posb', 0.4))}
                {tag(Rx + Rw - 14, PB.bot + 7, P1.positions[0], abO, 'end')}
              </>
            )
          })()}
          {/* the two fibers (straight; crossed by a patch panel on "reverse") */}
          <Line pts={f1pts} p={f1p} w={3.5} />
          <Line pts={f2pts} p={f2p} w={3.5} c="var(--text-secondary)" />
          <Check x={PB.xr - 2} y={PB.top - 30} s={0.65} o={A.p('arrive', 0.4) * (1 - A.p('reverse', 0.3))} />
          {cross > 0.001 && (
            <g opacity={A.p('reverse', 0.4)}>
              <rect x={PB.panel[0]} y={PB.top - 22} width={PB.panel[1] - PB.panel[0]} height={PB.bot - PB.top + 44} rx="6" fill="none" stroke="var(--text-secondary)" strokeWidth="2.5" />
              <Txt x={PB.panelL[0]} y={PB.panelL[1]} s={19} w={700}>patch panel</Txt>
              <XBadge x={mx} y={(PB.top + PB.bot) / 2} s={0.65} o={A.p('reverse', 0.3, 0.8)} />
            </g>
          )}
          <Txt x={PB.pol[0]} y={PB.pol[1]} s={P ? 21 : 22} w={900} o={A.p('polarity', 0.4)}>{v.polarity.label}{A.on('atob') ? ' · A-to-B' : ''}</Txt>
          <Icon kind="clock" x={PB.clock[0]} y={PB.clock[1]} s={1.1} k={A.p('afternoon', 1.4, 0, easeInOut)} o={A.p('afternoon', 0.4)} />
          <Txt x={PB.clock[0] + 26} y={PB.clock[1] + 7} s={19} w={700} anchor="start" o={A.p('afternoon', 0.4)}>{v.polarity.clock}</Txt>
          <Txt x={PB.err[0]} y={PB.err[1]} s={20} w={800} o={A.p('error', 0.4)}>{v.polarity.noError}</Txt>
          {/* the dark state in words, not only the red lights */}
          <Txt x={PB.R[0] + 34} y={PB.R[1] - 6} s={19} w={800} anchor="start" o={A.p('dark', 0.4)}>{v.noLight}</Txt>
          {/* light dots on a lit link */}
          {linkOn > 0.001 && !A.reduced && [0, 0.5].map(ph => { const q = (t * 0.5 + ph) % 1; return <circle key={ph} cx={mix(PB.xl, PB.xr, q)} cy={PB.top} r="5" fill="var(--text-primary)" opacity={linkOn} /> })}
        </g>
      )}
      {/* ---------- b4: the annex link, close-up on the clinic closet ---------- */}
      {closeO > 0.001 && (
        <g opacity={closeO}>
          <g opacity={0.3}>
            <AnnexMap P={P} t={t} reduced={A.reduced} o={{ conduit: 1, fiber: 1, clinic: P ? 0 : 1 }} lbl={{ clinicName: 0, annexName: 0, lot: 0, closet: 0, desk: 0, clinicPanel: A.p('panel', 0.4) }} names={{ clinicPanel: P ? v.annex.panel.p : v.annex.panel.d }} />
          </g>
          <rect x={CQ.box[0]} y={CQ.box[1]} width={CQ.box[2]} height={CQ.box[3]} rx="16" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
          <Txt x={CQ.title[0]} y={CQ.title[1]} s={20} w={900} anchor="start">clinic closet</Txt>
          {/* the switch with its link light */}
          <rect x={CQ.sw[0]} y={CQ.sw[1]} width={CQ.sw[2]} height={CQ.sw[3]} rx="6" fill="var(--background)" stroke="var(--text-secondary)" strokeWidth="2.5" />
          <Txt x={CQ.swL[0]} y={CQ.swL[1]} s={19} w={700} anchor={P ? 'middle' : 'start'}>{v.annex.closetSwitch}</Txt>
          {(() => {
            const dark = A.p('dark4', 0.3) * (1 - comes)
            const [lx, ly] = CQ.led
            return (
              <g>
                {comes > 0.001 && <circle cx={lx} cy={ly} r="16" fill="var(--success)" opacity={0.3 * comes} />}
                <circle cx={lx} cy={ly} r="8" fill={comes > 0.5 ? 'var(--success)' : 'var(--background)'} stroke={dark > 0.5 ? FAULT : comes > 0.5 ? 'var(--success)' : 'var(--text-secondary)'} strokeWidth="2.5" />
                <Check x={lx} y={ly - 34} s={0.6} o={comes} />
                <Burst x={lx} y={ly} s={since(A, 'comes')} r={16} reduced={A.reduced} />
              </g>
            )
          })()}
          {/* the incoming fiber pair from the annex */}
          {[0, 1].map(i => <line key={i} x1={CQ.pl[i]} y1={CQ.inY[0]} x2={CQ.pl[i]} y2={CQ.inY[1]} stroke="var(--text-primary)" strokeWidth="3" />)}
          <Txt x={CQ.inL[0][0]} y={CQ.inL[0][1]} s={19} w={700} anchor={CQ.inL[0][2]}>annex TX</Txt>
          <Txt x={CQ.inL[1][0]} y={CQ.inL[1][1]} s={19} w={700} anchor={CQ.inL[1][2]}>annex RX</Txt>
          {/* the LC patch panel */}
          <g opacity={A.p('panel', 0.5)}>
            <rect x={CQ.panel[0]} y={CQ.panel[1]} width={CQ.panel[2]} height={CQ.panel[3]} rx="6" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2.5" />
            {[0.12, 0.24, 0.76, 0.88].map(f => <rect key={f} x={CQ.panel[0] + CQ.panel[2] * f - 12} y={CQ.panel[1] + CQ.panel[3] / 2 - 8} width="24" height="16" rx="3" fill="none" stroke="var(--text-secondary)" strokeWidth="1.6" />)}
            <Txt x={CQ.panelL[0]} y={CQ.panelL[1]} s={19} w={700} anchor="start">LC patch panel</Txt>
          </g>
          {/* the patch cord up to the switch */}
          {(() => {
            const o = A.p('cord', 0.4)
            if (o <= 0.001) return null
            const swY = CQ.sw[1] + CQ.sw[3]
            return (
              <g opacity={o}>
                {[0, 1].map(i => <path key={i} d={`M ${plugX(i)} ${plugY - 16} C ${plugX(i)} ${plugY - 50}, ${CQ.sw[0] + CQ.sw[2] / 2 + (i ? 12 : -12)} ${swY + 40}, ${CQ.sw[0] + CQ.sw[2] / 2 + (i ? 12 : -12)} ${swY}`} fill="none" stroke="var(--text-secondary)" strokeWidth="3" />)}
                <Txt x={CQ.cordL[0]} y={CQ.cordL[1]} s={19} w={700} anchor="start">patch cord</Txt>
              </g>
            )
          })()}
          {/* the two LC plugs at the panel: TX meets TX until the swap */}
          {[0, 1].map(i => (
            <g key={i} opacity={A.p('panel', 0.4, 0.3)}>
              <Plug kind="lc" x={plugX(i)} y={plugY} s={CQ.s} />
              <Txt x={plugX(i) + (i === 0 ? -1 : 1) * (mix(1, -1, swapK) * (P ? 18 : 24))} y={plugY - 4} s={19} w={800} anchor={(i === 0) === (swapK < 0.5) ? 'end' : 'start'}>{i === 0 ? 'TX' : 'RX'}</Txt>
            </g>
          ))}
          <XBadge x={(CQ.pl[0] + CQ.pl[1]) / 2} y={CQ.py + 30} s={0.6} o={A.p('dark4', 0.3) * (1 - A.p('swaps', 0.3))} />
          {[0, 1].map(i => <KIT.Arrow key={i} x1={CQ.pl[i]} y1={CQ.inY[0] - 6} x2={CQ.pl[i]} y2={CQ.py + 18} p={A.p('meets', 0.7, i * 0.2, lin)} w={3.5} />)}
        </g>
      )}
      {/* ---------- b5: polish types and dust ---------- */}
      {tipsO > 0.001 && (
        <g opacity={tipsO}>
          {v.tips.map((tp, i) => {
            const [x, y] = i === 0 ? TP.a : TP.b
            const o = A.p(i === 0 ? 'upc' : 'eightdegree', 0.4)
            const glow = A.p('colors', 0.4) * (1 - A.p('clean', 0.4))
            return (
              <g key={tp.name}>
                <FerruleTip x={x + TP.len / 2} y={y} len={TP.len} h={TP.h} kind={tp.name.toLowerCase()} o={mix(0.45, 1, o)} />
                {/* where a reflection goes: UPC straight back at the laser, APC off the 8° face into the cladding */}
                {(() => {
                  const inc = A.p('reflect', 0.7, 0, lin)
                  if (inc <= 0.001) return null
                  const tipX = x + TP.len / 2, x0 = x - TP.len / 2
                  const isApc = i === 1
                  const rk = isApc ? A.p('clad', 0.8, 0, lin) : A.p('reflect', 0.8, 0.7, lin)
                  const hh = TP.h / 2
                  const end = isApc ? [tipX - 64, y - hh + 5] : [x0 + 8, y - 5]
                  const rx = mix(tipX - 3, end[0], rk), ry = mix(y - (isApc ? 0 : 5), end[1], rk)
                  const ang = Math.atan2(end[1] - (y - (isApc ? 0 : 5)), end[0] - (tipX - 3))
                  const fade = 1 - A.p('mate', 0.4)
                  return (
                    <g opacity={fade}>
                      <line x1={x0} y1={y} x2={mix(x0, tipX - 3, inc)} y2={y} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinecap="round" />
                      {rk > 0.001 && (
                        <g>
                          <line x1={tipX - 3} y1={y - (isApc ? 0 : 5)} x2={rx} y2={ry} stroke="var(--warning)" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" />
                          <path d={`M ${rx} ${ry} l ${(-9 * Math.cos(ang) + 5 * Math.sin(ang)).toFixed(1)} ${(-9 * Math.sin(ang) - 5 * Math.cos(ang)).toFixed(1)} M ${rx} ${ry} l ${(-9 * Math.cos(ang) - 5 * Math.sin(ang)).toFixed(1)} ${(-9 * Math.sin(ang) + 5 * Math.cos(ang)).toFixed(1)}`} stroke="var(--warning)" strokeWidth="3" strokeLinecap="round" />
                          {isApc && rk > 0.6 && <circle cx={end[0]} cy={end[1]} r="9" fill="var(--warning)" opacity="0.3" />}
                        </g>
                      )}
                      <Txt x={isApc ? x - 20 : x} y={P ? 176 : 146} s={19} w={800} o={rk}>{isApc ? v.reflect.apc : v.reflect.upc}</Txt>
                    </g>
                  )
                })()}
                <Swatch x={x - (P ? 80 : 90)} y={TP.sw} name={tp.label} fill={tp.fill} o={A.p(tp.cue, 0.4)} pulse={glow} nameW={glow > 0.3 ? 800 : 700} />
                {tp.angle && (() => {
                  const ax = x + TP.len / 2, top = y - TP.h / 2
                  const ao = A.p(tp.angle[1], 0.4)
                  return ao > 0.001 && (
                    <g opacity={ao}>
                      <line x1={ax} y1={top - 6} x2={ax} y2={y + TP.h / 2 + 6} stroke="var(--text-secondary)" strokeWidth="1.8" strokeDasharray="4 4" />
                      <Txt x={ax + 16} y={top - 8} s={19} w={800} anchor="start">{tp.angle[0]}</Txt>
                    </g>
                  )
                })()}
              </g>
            )
          })}
          <Txt x={P ? 270 : TP.b[0]} y={P ? 372 : 326} s={19} w={700} o={A.p('provider', 0.4) * (1 - A.p('mate', 0.4))}>{v.reflect.provider}</Txt>
          {/* mating UPC to APC leaves a wedge gap (a fault) */}
          {mateK > 0.001 && (
            <g opacity={A.p('mate', 0.4)}>
              <FerruleTip x={TP.mate[0] - mix(40, 4, mateK)} y={TP.mate[1]} len={TP.mlen} h={TP.h * 0.8} kind="upc" />
              <FerruleTip x={TP.mate[0] + mix(40, 4, mateK)} y={TP.mate[1]} len={TP.mlen} h={TP.h * 0.8} kind="apc" dir={-1} />
              <XBadge x={TP.mx[0]} y={TP.mx[1]} s={0.7} o={A.p('mate', 0.3, 0.8)} />
            </g>
          )}
          {/* a dust cap snaps on */}
          {(() => {
            const o = A.p('clean', 0.4)
            if (o <= 0.001) return null
            const [x, y] = TP.cap
            const k = A.p('clean', 0.6, 0.2, backOut)
            return (
              <g opacity={o}>
                <FerruleTip x={x + 30} y={y} len={P ? 80 : 100} h={30} kind="upc" />
                <rect x={mix(x + 90, x + 22, k)} y={y - 22} width="40" height="44" rx="10" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
                <Txt x={x} y={y + 50} s={19} w={700}>dust cap</Txt>
              </g>
            )
          })()}
          {/* a speck of dust on a 9 µm core */}
          {(() => {
            const o = A.p('speck', 0.4)
            if (o <= 0.001) return null
            const [x, y] = TP.ev
            const fall = A.p('speck', 0.7, 0.2, easeInOut)
            const dim = A.p('speck', 0.5, 0.9)
            return (
              <g opacity={o}>
                <EndView x={x} y={y} R={TP.R} core={9} light={1} dim={dim} />
                <circle cx={x + 2} cy={mix(y - TP.R - 30, y, fall)} r="5" fill="var(--text-secondary)" stroke="var(--background)" strokeWidth="1.5" />
                <Txt x={x} y={y + TP.R + 30} s={19} w={700}>9 µm core</Txt>
              </g>
            )
          })()}
          <Pill x={TP.dirty[0]} y={TP.dirty[1]} text={v.dirty} s={20} c="var(--text-primary)" o={A.p('dirty', 0.4)} />
        </g>
      )}
    </g>
  )
}

registerAnims({ 'coax-line': CoaxLine, 'fiber-core': FiberCore, 'fiber-modes': FiberModes, 'annex-fiber': AnnexFiber, 'fiber-plugs': FiberPlugs })
