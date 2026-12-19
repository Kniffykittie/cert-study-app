'use client'
// Chapter 1.8 Part 1 scenes, file a: open, planes, city, apis, sdn, quarantine, sdn-nav, iac, playbook, drift, upgrades.
// Source of truth: docs/video-plans/network-plus-1-8.md (APPROVED v3), the scenes' SHOW / Phone lines,
// + Part 1's shared sections. Cue keys come from ch-1-8-lesson.js. Shared drawings: np-1-8.js (ClinicWan + clinicGeo, Laptop,
// FeatureTracker, WrapBar, HexTiles; read the scratchpad l18/shared_report.md for every prop as built), np-1-7.js, np-1-6.js,
// np-1-5.js, np-1-4.js, np-1-3.js, np-1-2.js, KIT (LessonAnims.js).
// EXPORTED for np-1-8b.js (Part 1's cross-file drawings, plan "Shared components (np-1-8.js) — reconciled"):
// - AlertCard (+ alertGeo, ALERT_DOCK): the infected-laptop alert card, docking into the top-lane chip, with its CLOSED stamp
// - PlaneStack (+ planeGeo, PlaneMini): the three planes as bands (management / control / data), `split`, `lift`, `mini`
// - CtrlMap (+ ctrlGeo, CtrlBox, RuleChip): SDN's devices, controller, apps, layer bands, API arrows, falling rules; `mini`
// - PolicyCard: a policy written once, typed row by row
// - Fleet (+ fleetGeo): many tiny routers / sites with per-cell states and a sweep
// Scene components (registered at the bottom): laptop-hunt, plane-stack, plane-city, api-call, sdn-layers, sdn-quarantine,
// sdn-nav, iac-files, playbook-read, drift-fleet, upgrade-steps. Scene-only drawings: HuntLog (mono log), CityGrid, NavApp,
// FileCard, YamlCard, ReportCard.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { StepList } from '@/components/guide/lessonAnims/np-1-7'
import { StoryGlyph, Lt, Dev, SiteBox } from '@/components/guide/lessonAnims/np-1-6'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LockBadge } from '@/components/guide/lessonAnims/np-1-3'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { textW, clinicGeo, ClinicWan } from '@/components/guide/lessonAnims/np-1-8'

const { Txt, XBadge, Burst, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', OK = 'var(--success)'
const FAULT = 'var(--error)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const dflt = (v, d = 1) => (v == null ? d : v)
const mw = (text, s) => String(text ?? '').length * s * 0.6
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const BAND_FILL = tint('var(--text-secondary)', 12)
// a bold label's width (textW runs ≈ 10% short for the bold UI font)
const boldW = (t, s) => textW(t, s) * 1.12

// ====================================================================================================================
// AlertCard
// ====================================================================================================================
// AlertCard({ P, x, y, w, h, title, lines, lineO, dotO, stamp, stampO, dock, dockText, dockHi, hi, o }) — the infected-laptop
// alert (the KIT TicketCard look: amber stripe, title 22 / 900). Desktop default x 460–900, y 84–196; phone x 40–500,
// y 486–590. lines: [{ text, mono }] (default "Infected laptop" / "MAC 00:1b:63:84:45:e6"); lineO[i] types line i (0..1);
// dotO = the red dot after line 1 (the fault). dock 0 → 1: the card fades and the top-lane chip `dockText` types in its
// place (desktop start-anchored (40, 46); phone centred (270, 46)), the MAC part in mono. stampO 0..1 lands a "CLOSED ✓"
// stamp: across the card's bottom edge, or across the chip's CENTRE once docked (quarantine b4). The text never scales:
// the stamp lands from 1.8× to 1× (its own text ≥ 20).
export const ALERT_MAC = '00:1b:63:84:45:e6'
export const ALERT_DOCK = ['Alert · ', 'MAC …84:45:e6']
export const alertGeo = P => (P ? { x: 40, y: 486, w: 460, h: 104 } : { x: 460, y: 84, w: 440, h: 112 })
export function alertChipGeo(P, text = ALERT_DOCK) {
  const w = textW(text[0], 19) + mw(text[1], 19) + 30
  return P ? { x: 270 - w / 2, y: 46 - 17, w, h: 34 } : { x: 40, y: 46 - 17, w, h: 34 }
}
function Stamp({ x, y, k, small }) {
  if (k <= 0.001) return null
  const W = small ? 132 : 150, H = small ? 34 : 42
  return (
    <g opacity={clamp(k * 2)} transform={`translate(${x} ${y}) rotate(-8) scale(${mix(1.8, 1, clamp(k))})`} data-obj="stamp">
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx="6" fill="color-mix(in srgb, var(--background) 88%, transparent)" stroke={PRI} strokeWidth="3.5" />
      <Txt x={0} y={small ? 7 : 8} s={small ? 20 : 22} w={900}>CLOSED ✓</Txt>
    </g>
  )
}
export function AlertCard({ P, x, y, w, h, title = 'Security alert', lines, lineO = [], dotO = 0, stampO = 0, dock = 0, dockText = ALERT_DOCK, dockHi = 0, hi = 0, o = 1 }) {
  if (o <= 0.001) return null
  const G = alertGeo(P)
  const X = x ?? G.x, Y = y ?? G.y, W = w ?? G.w, H = h ?? G.h
  const ls = lines || [{ text: 'Infected laptop' }, { text: `MAC ${ALERT_MAC}`, mono: true }]
  const cardO = 1 - clamp(dock * 2)
  const chipO = clamp(dock * 3 - 0.3)
  const fs = P ? 19 : 20
  const C = alertChipGeo(P, dockText)
  const chipP = clamp(dock * 1.4 - 0.2)
  const full = dockText[0] + dockText[1]
  const shown = typ(full, chipP)
  const head = shown.slice(0, dockText[0].length), tail = shown.slice(dockText[0].length)
  return (
    <g opacity={o} data-obj="alert">
      {cardO > 0.001 && (
        <g opacity={cardO}>
          {hi > 0.001 && <rect x={X - 6} y={Y - 6} width={W + 12} height={H + 12} rx="12" fill={WARN} opacity={0.3 * clamp(hi)} />}
          <rect x={X + 4} y={Y + 5} width={W} height={H} rx="7" fill="var(--background)" opacity="0.5" />
          <rect x={X} y={Y} width={W} height={H} rx="7" fill="var(--surface)" stroke={WARN} strokeWidth="2.5" />
          <rect x={X} y={Y} width="9" height={H} rx="3" fill={WARN} />
          <Txt x={X + 26} y={Y + (P ? 32 : 34)} s={P ? 21 : 22} w={900} anchor="start">{title}</Txt>
          {ls.map((l, i) => {
            const p = dflt(lineO[i], 1)
            if (p <= 0.001) return null
            const ly = Y + (P ? 64 : 68) + i * (P ? 28 : 30)
            const txt = typ(l.text, p)
            const tx = X + 26 + (l.mono ? mw(l.text, fs) : textW(l.text, fs))
            return (
              <g key={i}>
                <Txt x={X + 26} y={ly} s={fs} w={l.mono ? 700 : 700} anchor="start" mono={l.mono}>{txt}</Txt>
                {i === 0 && dotO > 0.001 && <circle cx={tx + 16} cy={ly - fs * 0.34} r="7" fill={FAULT} stroke="var(--background)" strokeWidth="2" opacity={clamp(dotO)} />}
              </g>
            )
          })}
          {stampO > 0.001 && dock < 0.5 && <Stamp x={X + W * 0.68} y={Y + H} k={stampO} />}
        </g>
      )}
      {chipO > 0.001 && (
        <g opacity={chipO} data-obj="alert chip">
          {dockHi > 0.001 && <rect x={C.x - 5} y={C.y - 5} width={C.w + 10} height={C.h + 10} rx={(C.h + 10) / 2} fill={WARN} opacity={0.32 * clamp(dockHi)} />}
          <rect x={C.x} y={C.y} width={C.w} height={C.h} rx={C.h / 2} fill="var(--surface)" stroke={WARN} strokeWidth="2.4" />
          <text x={C.x + 15} y={46 + 7} fontSize="19" fontWeight="800" fill={PRI} textAnchor="start" opacity={dock >= 0.5 ? 1 - clamp(stampO * 2) : 1}>
            <tspan>{head}</tspan>
            {tail && <tspan fontFamily={MONO} fontWeight="700">{tail}</tspan>}
          </text>
          {stampO > 0.001 && dock >= 0.5 && <Stamp x={C.x + C.w / 2} y={46} k={stampO} small />}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// PlaneStack
// ====================================================================================================================
// PlaneStack({ P, x, y, w, h, gap, rows, frame, split, lift, liftTo, liftSize, liftO, liftLabel, dim, mini, o, children }) —
// the three planes as stacked bands, top to bottom management, control, data. Bands are NEUTRAL (never layer colours):
// --surface-ish fill, --text-secondary outline; told apart by labels and glyphs (prompt / gear / arrows).
// rows.mgmt | rows.ctrl | rows.data: { o (filled 0..1; else a dashed empty outline at `frame`), labelP (typing 0..1), hi
// (glow), x (red ✕ at the right end: a fault), ok (✓ at the right end), num (a number badge: desktop left of the band,
// phone inside it), numText, chips: [{ t, o, hi, mono }] (19-unit chips; desktop one line right of the label, phone the
// band's second line), chipsAt [x, y] override, spin (gear turn 0..1), blink (prompt cursor 0..1) }.
// Defaults (v2): desktop x 440–900, y 110 (h 50, gap 14); phone x 24–516, y 100 (h 72, gap 12; label line top + 26,
// chips line top + 56). split 0..1 opens the gaps to 28. lift 0..1 moves the control band to a dashed box `liftSize`
// (default 200 × 56) centred on `liftTo`, labelled `liftLabel` ("control"), leaving a dashed outline where it was.
// mini: a 120 × 54 (or `miniW` × `miniH`) three-line badge centred on (x, y), glyph marks only (PlaneMini).
export const PLANE_IDS = ['mgmt', 'ctrl', 'data']
export const PLANE_LABEL = { mgmt: 'Management plane', ctrl: 'Control plane', data: 'Data plane' }
export function planeGeo(P, { x, y, w, h, gap, split = 0 } = {}) {
  const X = x ?? (P ? 24 : 440), Y = y ?? (P ? 100 : 110), W = w ?? (P ? 492 : 460), H = h ?? (P ? 72 : 50)
  const G = mix(gap ?? (P ? 12 : 14), 28, clamp(split))
  const rects = {}
  PLANE_IDS.forEach((id, i) => { rects[id] = [X, Y + i * (H + G), W, H] })
  return { x: X, y: Y, w: W, h: H, gap: G, rects, bottom: Y + 3 * H + 2 * G }
}
// a small plane glyph: mgmt = a prompt, ctrl = a gear, data = two arrows
function PlaneGlyph({ id, x, y, s = 1, o = 1, spin = 0 }) {
  if (o <= 0.001) return null
  if (id === 'mgmt') return <StoryGlyph kind="prompt" x={x} y={y} s={s} o={o} />
  if (id === 'ctrl') return <StoryGlyph kind="gear" x={x} y={y} s={s} o={o} rot={360 * spin} />
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M -15 -6 L 13 -6 M 7 -11 L 13 -6 L 7 -1" />
      <path d="M -15 6 L 13 6 M 7 1 L 13 6 L 7 11" />
    </g>
  )
}
export function chipW(t, s = 19, mono) { return (mono ? mw(t, s) : textW(t, s)) + 22 }
function BandChip({ x, y, t, o = 1, hi = 0, mono, s = 19, c = SEC }) {
  if (o <= 0.001) return null
  const W = chipW(t, s, mono), H = s + 10
  return (
    <g opacity={o}>
      {hi > 0.001 && <rect x={x - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.32 * clamp(hi)} />}
      <rect x={x} y={y - H / 2} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke={c} strokeWidth="1.8" />
      <Txt x={x + W / 2} y={y + s * 0.35} s={s} w={mono ? 700 : 800} mono={mono}>{t}</Txt>
    </g>
  )
}
export function PlaneMini({ x, y, w = 120, h = 54, rows = {}, o = 1, hi = 0, liftTo, liftO = 1 }) {
  if (o <= 0.001) return null
  const pad = 6, g = 4, bh = (h - 2 * pad - 2 * g) / 3
  const x0 = x - w / 2, y0 = y - h / 2
  const els = []
  PLANE_IDS.forEach((id, i) => {
    const R = rows[id] || {}
    const ro = dflt(R.o)
    const by = y0 + pad + i * (bh + g)
    const lift = clamp(dflt(R.lift, 0))
    const mark = (cx, cy, k) => (id === 'mgmt'
      ? <path d={`M ${cx - 4} ${cy - 4} L ${cx + 1} ${cy} L ${cx - 4} ${cy + 4} M ${cx + 3} ${cy + 4} L ${cx + 9} ${cy + 4}`} fill="none" stroke={PRI} strokeWidth="2" strokeLinecap="round" opacity={k} />
      : id === 'ctrl'
        ? <g opacity={k}><circle cx={cx + 2} cy={cy} r="4.5" fill="none" stroke={PRI} strokeWidth="2.2" /><circle cx={cx + 2} cy={cy} r="7" fill="none" stroke={PRI} strokeWidth="1.4" strokeDasharray="2.4 2.2" /></g>
        : <path d={`M ${cx - 5} ${cy} L ${cx + 8} ${cy} M ${cx + 4} ${cy - 4} L ${cx + 8} ${cy} L ${cx + 4} ${cy + 4}`} fill="none" stroke={PRI} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity={k} />)
    const bar = (bx, byy, k, dash) => (
      <g key={`${id}${dash ? 'd' : ''}`}>
        {dflt(R.hi, 0) > 0.001 && !dash && <rect x={bx - 4} y={byy - 4} width={w - 2 * pad + 8} height={bh + 8} rx="6" fill={WARN} opacity={0.4 * clamp(R.hi) * k} />}
        <rect x={bx} y={byy} width={w - 2 * pad} height={bh} rx="3" fill={dash ? 'none' : BAND_FILL} stroke={SEC} strokeWidth={dash ? 1.4 : 1.8} strokeDasharray={dash ? '4 3' : undefined} opacity={k} />
        {!dash && mark(bx + 10, byy + bh / 2, k)}
      </g>
    )
    if (lift > 0.001 && liftTo) {
      els.push(bar(x0 + pad, by, 1, true))
      const e = easeInOut(lift)
      els.push(<g key={`${id}lift`} opacity={liftO}>{bar(mix(x0 + pad, liftTo[0] - (w - 2 * pad) / 2, e), mix(by, liftTo[1] - bh / 2, e), ro)}</g>)
    } else els.push(bar(x0 + pad, by, ro))
  })
  return (
    <g opacity={o} data-obj="plane badge">
      {hi > 0.001 && <rect x={x0 - 6} y={y0 - 6} width={w + 12} height={h + 12} rx="12" fill={WARN} opacity={0.3 * clamp(hi)} />}
      <rect x={x0} y={y0} width={w} height={h} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
      {els}
    </g>
  )
}
export function PlaneStack(props) {
  const { P, inline, twoLine, rows = {}, frame = 1, split = 0, lift = 0, liftTo, liftSize = [200, 56], liftO = 1, liftLabel = 'control', dim = 0, mini, o = 1, children } = props
  if (o <= 0.001) return null
  if (mini) return <PlaneMini {...props} w={props.miniW ?? 120} h={props.miniH ?? 54} />
  const G = planeGeo(P, { ...props, split })
  const fs = 20
  const els = []
  PLANE_IDS.forEach(id => {
    const R = rows[id] || {}
    let [bx, by, bw, bh] = G.rects[id]
    const ro = clamp(dflt(R.o, 0))
    const lifted = id === 'ctrl' && lift > 0.001 && liftTo
    if (lifted) {
      els.push(<rect key="ctrlghost" x={bx} y={by} width={bw} height={bh} rx="10" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 6" opacity={0.8} />)
      const e = easeInOut(clamp(lift))
      const tx = liftTo[0] - liftSize[0] / 2, ty = liftTo[1] - liftSize[1] / 2
      bx = mix(bx, tx, e); by = mix(by, ty, e); bw = mix(bw, liftSize[0], e); bh = mix(bh, liftSize[1], e)
    }
    const k = 1 - 0.4 * clamp(dim)
    const lo = lifted ? liftO : 1
    const two = (P && !inline) || twoLine
    const labelY = two ? by + 30 : by + bh / 2 + 7
    const gx = bx + 26, gy = two ? by + 24 : by + bh / 2
    const lblX = bx + 52
    const label = R.label ?? PLANE_LABEL[id]
    const lifting = lifted ? easeInOut(clamp(lift)) : 0
    els.push(
      <g key={id} opacity={lo} data-obj={`plane ${id}`}>
        {dflt(R.hi, 0) > 0.001 && <rect x={bx - 6} y={by - 6} width={bw + 12} height={bh + 12} rx="14" fill={WARN} opacity={0.3 * clamp(R.hi)} />}
        {(ro < 0.999 || lifting > 0.001) && <rect x={bx} y={by} width={bw} height={bh} rx="10" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 6" opacity={frame * (1 - ro) + (lifting > 0.5 ? 1 : 0)} />}
        {ro > 0.001 && (
          <g opacity={ro * k * (lifted ? 1 - lifting : 1) + (lifted ? 0 : 0)}>
            <rect x={bx} y={by} width={bw} height={bh} rx="10" fill={BAND_FILL} stroke={SEC} strokeWidth="2.2" />
            <PlaneGlyph id={id} x={gx} y={gy} s={P ? 0.9 : 0.85} spin={dflt(R.spin, 0)} />
            {dflt(R.blink, 0) > 0.001 && <rect x={gx + 1} y={gy + 3} width="9" height="3" fill={WARN} opacity={clamp(R.blink)} />}
            <Txt x={lblX} y={labelY} s={fs} w={800} anchor="start">{typ(label, dflt(R.labelP, 1))}</Txt>
            {(R.chips || []).map((c, i) => {
              const cs = R.chips.slice(0, i)
              let cx
              let cy
              if (R.chipsAt) { cx = R.chipsAt[0] + cs.reduce((a, q) => a + chipW(q.t, 19, q.mono) + 10, 0); cy = R.chipsAt[1] }
              else if (two) { cx = bx + 16 + cs.reduce((a, q) => a + chipW(q.t, 19, q.mono) + 10, 0); cy = by + 54 }
              else { cx = lblX + boldW(label, fs) + 18 + cs.reduce((a, q) => a + chipW(q.t, 19, q.mono) + 10, 0); cy = by + bh / 2 }
              if (c.at) { cx = c.at[0]; cy = c.at[1] }
              return <BandChip key={i} x={cx} y={cy} t={c.t} o={dflt(c.o)} hi={dflt(c.hi, 0)} mono={c.mono} />
            })}
            {dflt(R.x, 0) > 0.001 && <XBadge x={bx + bw - 26} y={by + bh / 2} s={P ? 0.8 : 0.75} o={clamp(R.x)} />}
            {dflt(R.ok, 0) > 0.001 && (
              <g opacity={clamp(R.ok)} transform={`translate(${bx + bw - 26} ${by + bh / 2})`}>
                <circle r="14" fill={OK} stroke="var(--background)" strokeWidth="2" />
                <path d="M -6 0 L -2 5 L 7 -5" fill="none" stroke="var(--background)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </g>
        )}
        {lifted && lifting > 0.001 && (
          <g opacity={lifting}>
            <rect x={bx} y={by} width={bw} height={bh} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" strokeDasharray="7 6" />
            <Txt x={bx + bw / 2} y={by + bh / 2 + 7} s={20} w={800}>{liftLabel}</Txt>
          </g>
        )}
        {dflt(R.num, 0) > 0.001 && (
          <g opacity={clamp(R.num)}>
            <circle cx={P ? gx : bx - 22} cy={P ? gy : by + bh / 2} r="14" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
            <Txt x={P ? gx : bx - 22} y={(P ? gy : by + bh / 2) + 7} s={19} w={900}>{R.numText}</Txt>
          </g>
        )}
      </g>,
    )
  })
  return <g opacity={o} data-obj="plane stack">{els}{children}</g>
}

// ====================================================================================================================
// CtrlMap
// ====================================================================================================================
// ctrlGeo(P) → every CtrlMap position (v2 geometry, motion M17 / phone S4; adjusted at build so the API labels fit):
// desktop devices y 430 at x 340 / 480 / 620 / 760 (switch / router alternating, s 0.7), badges 120 × 54 centred y 360,
// controller (550, 267) 200 × 60, apps y 108 at x 450 / 650 (labels under them), bands app y 70–166, control y 228–308,
// infrastructure y 318–472 (names start-anchored at x 72: 92 / 250 / and bottom-left 462, so no name touches badge 1);
// the northbound arrow x 550 y 170–234 (label right of it at (566, 196 / 218)); southbound arrows from the controller's
// bottom to each badge's top, the label in the control band's left part (72, 276 / 299: "southbound API" /
// "OpenFlow · NETCONF · vendor's own"), under the "control layer" name.
// Phone: devices y 560 at x 90 / 210 / 330 / 450, badges 100 × 46 at y 490, controller (270, 326), apps y 196 at x 56 /
// 296 (labels right of the glyphs), bands app y 166–226, control 292–366, infrastructure 462–616, names at x 32 six above
// each band (infrastructure's under the devices at y 608); ONE southbound arrow x 270 from 358 to a bracket over the badge
// row (y 462), its label at x 300 (y 392 / 414 / 436); the northbound label at x 300 (y 262 / 284).
export function ctrlGeo(P) {
  return P
    ? {
      devs: [[90, 560], [210, 560], [330, 560], [450, 560]], types: ['switch', 'router', 'switch', 'router'], devS: 0.7,
      badgeY: 490, badgeW: 100, badgeH: 46, ctrl: [270, 326], ctrlW: 200, ctrlH: 60,
      apps: [[56, 196], [296, 196]], appLbl: 'right',
      bands: { app: [24, 166, 516, 226], ctrl: [24, 292, 516, 366], infra: [24, 462, 516, 616] },
      names: { app: [32, 160], ctrl: [32, 286], infra: [32, 608] },
      north: { x: 270, y0: 228, y1: 294, lx: 300, ly: [262, 284] },
      south: { x: 270, y0: 358, y1: 458, lx: 300, ly: [392, 414, 436], bracket: [40, 500, 462] },
    }
    : {
      devs: [[340, 430], [480, 430], [620, 430], [760, 430]], types: ['switch', 'router', 'switch', 'router'], devS: 0.7,
      badgeY: 360, badgeW: 120, badgeH: 54, ctrl: [550, 267], ctrlW: 200, ctrlH: 60,
      apps: [[450, 108], [650, 108]], appLbl: 'below',
      bands: { app: [60, 70, 900, 166], ctrl: [60, 228, 900, 308], infra: [60, 318, 900, 472] },
      names: { app: [72, 92], ctrl: [72, 250], infra: [72, 462] },
      north: { x: 550, y0: 170, y1: 234, lx: 566, ly: [196, 218] },
      south: { lx: 72, ly: [276, 299], one: true },
    }
}
// the top-centre of badge i (where the southbound arrows and the rule chips end)
export function badgeTop(P, i) { const G = ctrlGeo(P); return [G.devs[i][0], G.badgeY - G.badgeH / 2] }
// a falling rule chip: a small card with three dashes
export function RuleChip({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="rule">
      <rect x="-15" y="-11" width="30" height="22" rx="4" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
      <path d="M -9 -4 L 9 -4 M -9 1 L 9 1 M -9 6 L 3 6" stroke={PRI} strokeWidth="1.8" strokeLinecap="round" />
    </g>
  )
}
// CtrlBox({ x, y (centre), w = 200, h = 60, label = 'controller', labelP, cluster, dark, hi, o, dash }) — the SDN controller
// box (also used alone: quarantine, final). cluster 0..1 = three stacked server glyphs inside (the label moves right);
// dark 0..1 = offline (dim + a red dot: a fault); dash = a dashed outline (city's lifted "control" box).
export function CtrlBox({ x, y, w = 200, h = 60, label = 'controller', labelP = 1, cluster = 0, dark = 0, hi = 0, o = 1, dash, fs = 20 }) {
  if (o <= 0.001) return null
  const x0 = x - w / 2, y0 = y - h / 2
  const cl = clamp(cluster)
  const fade = 1 - 0.6 * clamp(dark)
  const lx = x + 24 * cl
  return (
    <g opacity={o} data-obj="controller">
      {hi > 0.001 && <rect x={x0 - 7} y={y0 - 7} width={w + 14} height={h + 14} rx="14" fill={WARN} opacity={0.3 * clamp(hi)} />}
      <g opacity={fade}>
        <rect x={x0} y={y0} width={w} height={h} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.6" strokeDasharray={dash ? '7 6' : undefined} />
        {cl > 0.001 && [0, 1, 2].map(i => (
          <g key={i} opacity={clamp(cl * 3 - i)}>
            <rect x={x0 + 14} y={y0 + 8 + i * 15} width="38" height="12" rx="3" fill={BAND_FILL} stroke={SEC} strokeWidth="1.6" />
            <circle cx={x0 + 45} cy={y0 + 14 + i * 15} r="2" fill={PRI} />
          </g>
        ))}
        <Txt x={lx} y={y + 7} s={fs} w={800}>{typ(label, labelP)}</Txt>
      </g>
      {dark > 0.001 && <circle cx={x0 + w - 4} cy={y0 + 4} r="7" fill={FAULT} stroke="var(--background)" strokeWidth="2" opacity={clamp(dark)} />}
    </g>
  )
}
function ApiArrow({ x1, y1, x2, y2, p = 1, o = 1, c = PRI, w = 2.8, hi = 0 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const a = Math.atan2(y2 - y1, x2 - x1)
  const ex = mix(x1, x2, p), ey = mix(y1, y2, p)
  const head = (hx, hy, ang) => <path d={`M ${hx} ${hy} L ${hx - 11 * Math.cos(ang) + 6 * Math.sin(ang)} ${hy - 11 * Math.sin(ang) - 6 * Math.cos(ang)} L ${hx - 11 * Math.cos(ang) - 6 * Math.sin(ang)} ${hy - 11 * Math.sin(ang) + 6 * Math.cos(ang)} Z`} fill={c} />
  return (
    <g opacity={o}>
      {hi > 0.001 && <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={WARN} strokeWidth="10" strokeLinecap="round" opacity={0.35 * clamp(hi)} />}
      <line x1={x1 + 9 * Math.cos(a)} y1={y1 + 9 * Math.sin(a)} x2={ex - 9 * Math.cos(a)} y2={ey - 9 * Math.sin(a)} stroke={c} strokeWidth={w} strokeLinecap="round" />
      {head(x1, y1, a + Math.PI)}
      {p > 0.98 && head(ex, ey, a)}
    </g>
  )
}
// CtrlMap({ P, devO, devHi[], ctrl, ctrlLabelP, cluster, dark, ctrlHi, ctrlAt, absorb, layers, layerNames [app, ctrl,
// infra], layerHi, north, northLabel, northSub, south, southLabel, southSub, southSub2, apiHi, apps [{ glyph, label, o, hi }],
// badges (0..1 or per-device { o, rows, hi }), links (controller → devices, 0..1), rules [{ dev, p, o }], devGlow, o,
// children, mini …}). Every value is 0..1 from the scene's cues. `mini: 1` draws CtrlMini instead.
export function CtrlMap(props) {
  const { P, t = 0, reduced, devO = 1, devHi = [], ctrl = 0, ctrlLabelP = 1, cluster = 0, dark = 0, ctrlHi = 0, ctrlAt, layers = 0, layerNames = [0, 0, 0], layerHi = [], north = 0, northLabel = 1, northSub = 0, south = 0, southLabel = 1, southSub = 0, southSub2 = 0, apiHi = 0, apps = [], badges = 0, badgeRows, links = 0, rules = [], o = 1, mini, children } = props
  if (o <= 0.001) return null
  if (mini) return <CtrlMini {...props} />
  const G = ctrlGeo(P)
  const C = ctrlAt || G.ctrl
  const els = []
  // the layer bands (neutral; never layer colours)
  const L = clamp(layers)
  if (L > 0.001) {
    ;['app', 'ctrl', 'infra'].forEach((k, i) => {
      const [x0, y0, x1, y1] = G.bands[k]
      const ko = clamp(L * 3 - i)
      if (ko <= 0.001) return
      els.push(
        <g key={`band${k}`} opacity={ko}>
          {dflt(layerHi[i], 0) > 0.001 && <rect x={x0 - 5} y={y0 - 5} width={x1 - x0 + 10} height={y1 - y0 + 10} rx="16" fill={WARN} opacity={0.25 * clamp(layerHi[i])} />}
          <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill={tint('var(--text-secondary)', 7)} stroke={SEC} strokeWidth="1.6" />
        </g>,
      )
    })
  }
  ;['application layer', 'control layer', 'infrastructure layer'].forEach((n, i) => {
    const k = ['app', 'ctrl', 'infra'][i]
    const lp = clamp(layerNames[i] || 0)
    if (lp <= 0.001) return
    els.push(<Lt key={`name${k}`} x={G.names[k][0]} y={G.names[k][1]} s={19} w={800} anchor="start">{typ(n, lp)}</Lt>)
  })
  // controller → device thin lines
  const badgeTopY = G.badgeY - G.badgeH / 2
  const bOf = i => (typeof badges === 'number' ? badges : dflt(badges[i]?.o, 0))
  const endY = i => (bOf(i) > 0.5 ? badgeTopY : G.devs[i][1] - 18)
  const startPt = i => [C[0] + (G.devs[i][0] - C[0]) * 0.25, C[1] + G.ctrlH / 2]
  G.devs.forEach((d, i) => {
    const lk = typeof links === 'number' ? links : dflt(links[i], 0)
    if (lk <= 0.001) return
    const [sx, sy] = startPt(i)
    els.push(<line key={`ln${i}`} x1={sx} y1={sy} x2={mix(sx, d[0], lk)} y2={mix(sy, endY(i), lk)} stroke={SEC} strokeWidth="1.6" opacity={0.8} />)
  })
  // southbound arrows (desktop: one per badge; phone: one arrow to a bracket)
  const so = clamp(south)
  if (so > 0.001) {
    if (P) {
      const S = G.south
      els.push(<ApiArrow key="s" x1={S.x} y1={S.y0} x2={S.x} y2={S.y1} p={so} hi={apiHi} />)
      const [bx0, bx1, by] = S.bracket
      els.push(<path key="sbr" d={`M ${bx0} ${by + 8} L ${bx0} ${by} L ${bx1} ${by} L ${bx1} ${by + 8}`} fill="none" stroke={PRI} strokeWidth="2.6" opacity={clamp(so * 2 - 1)} />)
    } else {
      G.devs.forEach((d, i) => { const [sx, sy] = startPt(i); els.push(<ApiArrow key={`s${i}`} x1={sx} y1={sy + 2} x2={d[0]} y2={badgeTopY - 2} p={so} hi={apiHi} />) })
    }
    const S = G.south
    els.push(<Lt key="sl" x={S.lx} y={S.ly[0]} s={19} w={800} anchor="start" o={clamp(southLabel) * clamp(so * 2 - 1)}>southbound API</Lt>)
    if (S.one) els.push(<Lt key="ss" x={S.lx} y={S.ly[1]} s={19} w={700} anchor="start" fill={SEC}>{typ('OpenFlow · NETCONF', southSub) + typ(" · vendor's own", southSub2)}</Lt>)
    else {
      els.push(<Lt key="ss" x={S.lx} y={S.ly[1]} s={19} w={700} anchor="start" fill={SEC}>{typ('OpenFlow · NETCONF', southSub)}</Lt>)
      els.push(<Lt key="ss2" x={S.lx} y={S.ly[2]} s={19} w={700} anchor="start" fill={SEC}>{typ("vendor's own", southSub2)}</Lt>)
    }
  }
  // northbound
  const no = clamp(north)
  if (no > 0.001) {
    const N = G.north
    els.push(<ApiArrow key="n" x1={N.x} y1={N.y0} x2={N.x} y2={N.y1} p={no} hi={apiHi} />)
    els.push(<Lt key="nl" x={N.lx} y={N.ly[0]} s={19} w={800} anchor="start" o={clamp(northLabel) * clamp(no * 2 - 1)}>northbound API</Lt>)
    els.push(<Lt key="ns" x={N.lx} y={N.ly[1]} s={19} w={700} anchor="start" fill={SEC}>{typ('REST / HTTPS', northSub)}</Lt>)
  }
  // apps
  apps.forEach((a, i) => {
    const ao = dflt(a.o, 0)
    if (ao <= 0.001 || !G.apps[i]) return
    const [ax, ay] = G.apps[i]
    els.push(
      <g key={`app${i}`} opacity={ao} data-obj="app">
        {dflt(a.hi, 0) > 0.001 && <circle cx={ax} cy={ay} r="26" fill={WARN} opacity={0.3 * clamp(a.hi)} />}
        <StoryGlyph kind={a.glyph || 'shield'} x={ax} y={ay} s={1.2} />
        {a.label && (G.appLbl === 'below'
          ? <Lt x={ax} y={ay + 44} s={19} w={800}>{a.label}</Lt>
          : <Lt x={ax + 28} y={ay + 7} s={19} w={800} anchor="start">{a.label}</Lt>)}
      </g>,
    )
  })
  // badges + devices
  G.devs.forEach((d, i) => {
    const dO = typeof devO === 'number' ? devO : dflt(devO[i])
    if (dO <= 0.001) return
    const bo = bOf(i)
    const rowsI = badgeRows ? (typeof badgeRows === 'function' ? badgeRows(i) : badgeRows) : {}
    els.push(
      <g key={`dev${i}`} opacity={dO}>
        {bo > 0.001 && <line x1={d[0]} y1={G.badgeY + G.badgeH / 2} x2={d[0]} y2={d[1] - 16} stroke={SEC} strokeWidth="1.6" opacity={bo} />}
        <PlaneMini x={d[0]} y={G.badgeY} w={G.badgeW} h={G.badgeH} rows={rowsI} o={bo} hi={dflt(badges[i]?.hi, 0)} liftTo={rowsI.liftTo} liftO={rowsI.liftO ?? 1} />
        <Dev type={G.types[i]} x={d[0]} y={d[1]} s={G.devS} t={t} reduced={reduced} hi={dflt(devHi[i], 0)} />
      </g>,
    )
  })
  // controller
  if (ctrl > 0.001) els.push(<CtrlBox key="ctrl" x={C[0]} y={C[1]} w={G.ctrlW} h={G.ctrlH} labelP={ctrlLabelP} cluster={cluster} dark={dark} hi={ctrlHi} o={clamp(ctrl)} />)
  // falling rules
  rules.forEach((r, k) => {
    const p = clamp(r.p)
    if (p <= 0.001 || dflt(r.o) <= 0.001) return
    const i = r.dev
    const [sx, sy] = P ? [G.south.x, C[1] + G.ctrlH / 2] : startPt(i)
    const [ex, ey] = [G.devs[i][0], endY(i) - 12]
    const e = easeInOut(p)
    els.push(<RuleChip key={`r${k}`} x={mix(sx, ex, e)} y={mix(sy + 10, ey, e)} o={dflt(r.o) * (p >= 0.999 ? dflt(r.land, 1) : 1)} />)
  })
  return <g opacity={o} data-obj="ctrl map">{els}{children}</g>
}
// CtrlMini({ P, x, y (centre), w = 280, h = 120, dark, trio, trioDark, ctrlHi, devHi, devOk, rules, pkts, o }) — the
// controller over four small devices in one box (sdn-nav, final). trio 0..1 turns the controller into three linked boxes
// (a redundant cluster): `trioDark` = the index that stays dark; devOk 0..1 = small ✓ on the devices.
export function CtrlMini({ x, y, w = 280, h = 120, dark = 0, trio = 0, trioDark = 0, ctrlHi = 0, devHi = 0, rules = 0, o = 1, children, devGlyph }) {
  if (o <= 0.001) return null
  const x0 = x - w / 2, y0 = y - h / 2
  const cy = y0 + 28
  const dy = y0 + h - 30
  const dxs = [-0.36, -0.12, 0.12, 0.36].map(f => x + f * w)
  const tr = clamp(trio)
  return (
    <g opacity={o} data-obj="ctrl mini">
      <rect x={x0} y={y0} width={w} height={h} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
      {dxs.map((dx, i) => <line key={i} x1={x + (dx - x) * 0.3} y1={cy + 15} x2={dx} y2={dy - 12} stroke={SEC} strokeWidth="1.6" />)}
      {tr < 0.999 && <CtrlBox x={x} y={cy} w={140} h={32} fs={19} dark={dark} hi={ctrlHi} o={1 - tr} />}
      {tr > 0.001 && [-1, 0, 1].map((k, i) => (
        <g key={i} opacity={tr}>
          {i < 2 && <line x1={x + k * 66 + 26} y1={cy} x2={x + (k + 1) * 66 - 26} y2={cy} stroke={SEC} strokeWidth="2" />}
          <rect x={x + k * 66 - 26} y={cy - 15} width="52" height="30" rx="6" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" opacity={i === trioDark ? 0.4 : 1} />
          {i === trioDark
            ? <circle cx={x + k * 66 + 22} cy={cy - 12} r="6" fill={FAULT} stroke="var(--background)" strokeWidth="2" />
            : <g transform={`translate(${x + k * 66} ${cy})`}><circle r="9" fill={OK} /><path d="M -4 0 L -1 3.5 L 5 -3.5" fill="none" stroke="var(--background)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></g>}
        </g>
      ))}
      {dxs.map((dx, i) => (
        <g key={`d${i}`}>
          {devHi > 0.001 && <circle cx={dx} cy={dy} r="20" fill={WARN} opacity={0.3 * clamp(devHi)} />}
          {devGlyph ? devGlyph(dx, dy, i) : <SmallDev x={dx} y={dy} kind={i % 2 ? 'router' : 'switch'} />}
          <RuleChip x={dx + 16} y={dy - 18} s={0.6} o={clamp(rules)} />
        </g>
      ))}
      {children}
    </g>
  )
}
// a small device glyph (no label): router = circle with arrows, switch = a flat box with ports
export function SmallDev({ x, y, kind = 'router', s = 1, o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      {hi > 0.001 && <circle r="20" fill={WARN} opacity={0.3 * clamp(hi)} />}
      {kind === 'router'
        ? <g><circle r="12" fill="var(--surface)" stroke={SEC} strokeWidth="2.4" /><path d="M -6 -3 L 6 -3 M 3 -6 L 6 -3 L 3 0 M 6 3 L -6 3 M -3 0 L -6 3 L -3 6" fill="none" stroke={PRI} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></g>
        : <g><rect x="-17" y="-8" width="34" height="16" rx="3" fill="var(--surface)" stroke={SEC} strokeWidth="2.4" />{[-10, -4, 2, 8].map(px => <rect key={px} x={px} y="-2" width="3.5" height="4" fill={PRI} />)}</g>}
    </g>
  )
}

// ====================================================================================================================
// PolicyCard
// ====================================================================================================================
// PolicyCard({ P, x, y, w, title, titleHi, rows, rowO, rowFade, hi, pitch, oneRow, h, o }) — a policy written once: a card
// with a header and rows of mono 19 text. rows[i]: a string or { d, p } (desktop / phone text). rowO[i] types row i
// (0..1); rowFade[i] its opacity (default 1); hi[i] glows row i; titleHi glows the header. oneRow: every row draws in row
// 0's slot (the phone's "one row visible at a time"). Desktop width 420 (≤ 38 characters at mono 19), phone 460.
export function PolicyCard({ P, x, y, w, h, title = 'Policy', titleHi = 0, rows = [], rowO = [], rowFade = [], hi = [], pitch, oneRow, o = 1, children }) {
  if (o <= 0.001) return null
  const W = w ?? (P ? 460 : 420)
  const pt = pitch ?? 28
  const n = oneRow ? 1 : Math.max(1, rows.length)
  const H = h ?? 40 + n * pt + 8
  const rowY = i => y + 40 + (oneRow ? 0 : i) * pt + 16
  return (
    <g opacity={o} data-obj="policy card">
      <rect x={x} y={y} width={W} height={H} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" />
      {titleHi > 0.001 && <rect x={x + 6} y={y + 6} width={W - 12} height="30" rx="7" fill={WARN} opacity={0.32 * clamp(titleHi)} />}
      <line x1={x} y1={y + 40} x2={x + W} y2={y + 40} stroke={SEC} strokeWidth="1.6" />
      <Txt x={x + 16} y={y + 28} s={20} w={800} anchor="start">{title}</Txt>
      {rows.map((r, i) => {
        const p = clamp(dflt(rowO[i], 0))
        const f = dflt(rowFade[i], 1)
        if (p <= 0.001 || f <= 0.001) return null
        const text = typeof r === 'string' ? r : P ? r.p : r.d
        const ry = rowY(i)
        return (
          <g key={i} opacity={f}>
            {dflt(hi[i], 0) > 0.001 && <rect x={x + 8} y={ry - 20} width={W - 16} height="28" rx="6" fill={WARN} opacity={0.32 * clamp(hi[i])} />}
            <Txt x={x + 16} y={ry} s={19} w={700} anchor="start" mono>{typ(text, p)}</Txt>
          </g>
        )
      })}
      {children}
    </g>
  )
}

// ====================================================================================================================
// Fleet
// ====================================================================================================================
// fleetGeo(P, { cols, rows, box }) → { cols, rows, cw, ch, at(i) → [cx, cy] }. Defaults: desktop 20 × 15 in x 60–520,
// y 96–440; phone 15 × 20 in x 40–340, y 96–496. Cells are numbered row by row (i = row × cols + col).
// Fleet({ P, n, cols, rows, box, kind 'router' | 'site', reveal, states, sweep, hi, ring, o }) — many devices at once.
// reveal 0..1 = cells appear in order (open b4: the grid fills); states { [i]: 'ok' | 'warn' | 'off' | 'flag' | 'typo' |
// 'q' | 'hi' } (✓ fill, amber outline, dashed grey (offline, never red), a small flag, an amber flash, a grey "?", a glow);
// sweep { p, from, to, tone, skip } applies `tone` to cells from..to in order up to p; ring [i] = an amber ring; dim 0..1.
export function fleetGeo(P, { cols, rows, box } = {}) {
  const C = cols ?? (P ? 15 : 20), R = rows ?? (P ? 20 : 15)
  const [x0, y0, x1, y1] = box ?? (P ? [40, 96, 340, 496] : [60, 96, 520, 440])
  const cw = (x1 - x0) / C, ch = (y1 - y0) / R
  return { cols: C, rows: R, cw, ch, box: [x0, y0, x1, y1], at: i => [x0 + (i % C + 0.5) * cw, y0 + (Math.floor(i / C) + 0.5) * ch] }
}
export function Fleet({ P, n = 300, cols, rows, box, kind = 'router', reveal = 1, states = {}, sweep, ring = [], o = 1, dim = 0 }) {
  if (o <= 0.001) return null
  const G = fleetGeo(P, { cols, rows, box })
  const sz = Math.min(G.cw, G.ch)
  const r = Math.max(4.5, sz * 0.3)
  const shown = Math.round(n * clamp(reveal))
  const skip = new Set(sweep?.skip || [])
  const swN = sweep ? Math.floor(mix(sweep.from ?? 0, sweep.to ?? n, clamp(sweep.p))) : -1
  const els = []
  for (let i = 0; i < shown; i++) {
    const [cx, cy] = G.at(i)
    let st = states[i]
    if (sweep && i >= (sweep.from ?? 0) && i < swN && !skip.has(i) && (!st || sweep.over)) st = sweep.tone || 'ok'
    const stK = st && typeof st === 'object' ? st : { s: st, k: 1 }
    const s = stK.s, k = dflt(stK.k)
    const okF = s === 'ok' ? k : 0
    const warn = s === 'warn' || s === 'typo' ? k : 0
    const off = s === 'off' || s === 'q'
    const fault = s === 'fault' ? k : 0
    const stroke = fault > 0.5 ? FAULT : warn > 0.5 ? WARN : SEC
    const sw = warn > 0.5 || fault > 0.5 ? 2.4 : 1.6
    els.push(
      <g key={i}>
        {(s === 'hi' || s === 'typo') && <circle cx={cx} cy={cy} r={r + 5} fill={WARN} opacity={0.4 * k} />}
        {kind === 'site'
          ? <path d={`M ${cx - r} ${cy + r * 0.8} L ${cx - r} ${cy - r * 0.1} L ${cx} ${cy - r} L ${cx + r} ${cy - r * 0.1} L ${cx + r} ${cy + r * 0.8} Z`} fill={okF > 0.001 ? tint(OK, 55 * okF) : 'none'} stroke={stroke} strokeWidth={sw} strokeDasharray={off ? '2.5 2.5' : undefined} strokeLinejoin="round" />
          : <g>
            <circle cx={cx} cy={cy} r={r} fill={okF > 0.001 ? tint(OK, 60 * okF) : fault > 0.001 ? tint(FAULT, 55 * fault) : off ? 'var(--background)' : 'var(--surface)'} stroke={okF > 0.5 ? OK : off ? PRI : stroke} strokeWidth={off ? 2.2 : sw} strokeDasharray={off ? '2.6 2.2' : undefined} />
            {!off && <path d={`M ${cx - r * 0.55} ${cy} L ${cx + r * 0.55} ${cy} M ${cx} ${cy - r * 0.55} L ${cx} ${cy + r * 0.55}`} stroke={okF > 0.5 ? 'var(--background)' : SEC} strokeWidth="1.3" />}
          </g>}
        {s === 'flag' && (
          <g opacity={k}>
            <path d={`M ${cx + r * 0.4} ${cy - r * 0.2} L ${cx + r * 0.4} ${cy - r - 9} L ${cx + r + 8} ${cy - r - 5} L ${cx + r * 0.4} ${cy - r - 1}`} fill={WARN} stroke={WARN} strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        )}
        {s === 'q' && <Txt x={cx + r + 6} y={cy - r + 2} s={19} w={900} fill={SEC} o={k}>?</Txt>}
        {ring.includes(i) && <circle cx={cx} cy={cy} r={r + 6} fill="none" stroke={WARN} strokeWidth="2.6" />}
      </g>,
    )
  }
  return <g opacity={o * (1 - 0.85 * clamp(dim))} data-obj="fleet">{els}</g>
}

// ====================================================================================================================
// Scene helpers
// ====================================================================================================================
const lin = x => x
// a one-shot 0 → 1 → 0 bump; safe for since() = ±Infinity
const pulse = (s, dur = 0.9) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
// typing progress for a text (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0, rate = 22) => A.p(key, Math.max(0.35, String(text || '').length / rate), delay, lin)
// a phone top-lane chip held for `hold` seconds after its cue (fades in 0.3, out 0.3)
const lane = (A, key, hold = 2.5) => { const s = A.since(key); return Number.isFinite(s) && s >= 0 ? clamp(s / 0.3) * clamp((hold - s) / 0.3) : 0 }
const tagW = (text, s, mono) => (mono ? mw(text, s) : textW(text, s)) + 28
// a rounded label pill. warn = amber outline + text; dash = a dashed outline; neutral strike = a struck line through it
function Tag({ x, y, text = '', anchor = 'middle', s = 20, o = 1, p = 1, warn, glow = 0, mono, dash, c, fill = 'var(--surface)', strike = 0, tcol, w }) {
  if (o <= 0.001) return null
  const shown = typ(text, p)
  const W = w ?? Math.max(44, tagW(text, s, mono)), H = s + 14
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const parts = shown.split('✓')
  return (
    <g opacity={o} data-obj="tag">
      {glow > 0.001 && <rect x={x0 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={(H + 10) / 2} fill={WARN} opacity={0.32 * clamp(glow)} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={fill} stroke={warn ? WARN : c || SEC} strokeWidth={warn ? 2.6 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      <text x={x0 + W / 2} y={y + s * 0.36} fontSize={s} fontWeight={mono ? 700 : 800} textAnchor="middle" fill={tcol || (warn ? WARN : PRI)} fontFamily={mono ? MONO : undefined}>
        {parts.map((t, i) => <tspan key={i}>{i > 0 && <tspan fill={OK}>✓</tspan>}{t}</tspan>)}
      </text>
      {strike > 0.001 && <line x1={x0 + 12} y1={y} x2={mix(x0 + 12, x0 + W - 12, clamp(strike))} y2={y} stroke={PRI} strokeWidth="3" strokeLinecap="round" />}
    </g>
  )
}
// a soft amber glow box
const Glow = ({ x0, y0, w, h, k, c = WARN, rx = 7 }) => (k > 0.001 ? <rect x={x0} y={y0} width={w} height={h} rx={rx} fill={c} opacity={0.32 * clamp(k)} /> : null)
// a ✓ disc
function OkMark({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="12" fill={OK} stroke="var(--background)" strokeWidth="2" />
      <path d="M -5 0 L -1.5 4 L 6 -4.5" fill="none" stroke="var(--background)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// a mono text line (typed by p)
// spaces are kept (SVG collapses runs of spaces, so they become no-break spaces): YAML indentation must survive
const nbsp = t => String(t).replace(/ /g, '\u00a0')
const Mono = ({ x, y, text, p = 1, s = 20, o = 1, anchor = 'start', fill = PRI, w = 700 }) => (o > 0.001 && p > 0.001 ? <Txt x={x} y={y} s={s} w={w} anchor={anchor} mono fill={fill} o={o}>{nbsp(typ(text, p))}</Txt> : null)
// an arrow along a quadratic curve (p draws it)
function CurveArrow({ a, b, bend = 0, p = 1, o = 1, c = PRI, w = 2.6, dash, head = true }) {
  if (o <= 0.001 || p <= 0.001) return null
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1
  const cx = mx - (dy / L) * bend, cy = my + (dx / L) * bend
  const N = 24, pts = []
  for (let i = 0; i <= N * clamp(p); i++) { const u = i / N; pts.push([(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * cx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * cy + u * u * b[1]]) }
  if (pts.length < 2) return null
  const [ex, ey] = pts[pts.length - 1], [qx, qy] = pts[pts.length - 2]
  const ang = Math.atan2(ey - qy, ex - qx)
  return (
    <g opacity={o}>
      <path d={pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      {head && p > 0.97 && <path d={`M ${ex + 2 * Math.cos(ang)} ${ey + 2 * Math.sin(ang)} L ${ex - 11 * Math.cos(ang) + 6 * Math.sin(ang)} ${ey - 11 * Math.sin(ang) - 6 * Math.cos(ang)} L ${ex - 11 * Math.cos(ang) - 6 * Math.sin(ang)} ${ey - 11 * Math.sin(ang) + 6 * Math.cos(ang)} Z`} fill={c} />}
    </g>
  )
}
// a point on a quadratic hop arc from a to b (height h), progress k
const hopAt = (a, b, k, h = 40) => [mix(a[0], b[0], k), mix(a[1], b[1], k) - h * Math.sin(Math.PI * clamp(k))]
// a little packet chip (KIT Pkt look, label optional)
function MiniPkt({ x, y, o = 1, label, c = 'var(--accent-blue)' }) {
  if (o <= 0.001) return null
  const W = label ? textW(label, 19) + 22 : 26
  return (
    <g opacity={o} data-obj="packet">
      <rect x={x - W / 2} y={y - 13} width={W} height={26} rx="8" fill={tint(c, 22)} stroke={c} strokeWidth="2.2" />
      {label && <Txt x={x} y={y + 7} s={19} w={800}>{label}</Txt>}
    </g>
  )
}

// ====================================================================================================================
// 1 · open — the infected laptop (`laptop-hunt`)
// ====================================================================================================================
// HuntLog: a mono log window (desktop x 460–900, y 230–420, mono 20, 6 lines at 30; phone x 24–516, y 476–640, mono 19,
// 5 lines at 30). lines [{ text, p, verdict, vp, x (neutral ✕ 0..1), found, o }]
function HuntLog({ P, lines = [], o = 1, frameO = 1 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = P ? [24, 476, 516, 640] : [460, 230, 900, 420]
  const fs = P ? 19 : 20, cw = fs * 0.6
  return (
    <g opacity={o} data-obj="hunt log">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill={tint('var(--text-secondary)', 8)} stroke={SEC} strokeWidth="2" opacity={frameO} />
      {lines.map((l, i) => {
        const lo = dflt(l.o)
        if (lo <= 0.001 || dflt(l.p) <= 0.001) return null
        const by = y0 + (P ? 28 : 32) + i * 30
        const vx = x0 + 16 + (l.text.length + 1) * cw
        return (
          <g key={i} opacity={lo}>
            <Mono x={x0 + 16} y={by} text={l.text} p={l.p} s={fs} />
            {l.verdict && dflt(l.vp, 0) > 0.001 && <Mono x={vx} y={by} text={l.verdict} p={l.vp} s={fs} w={l.found ? 900 : 700} fill={l.found ? PRI : SEC} />}
            {dflt(l.x, 0) > 0.001 && <XBadge x={vx + l.verdict.length * cw + 20} y={by - 7} s={0.55} o={clamp(l.x)} tone="neutral" />}
          </g>
        )
      })}
    </g>
  )
}
function LaptopHunt({ A, P }) {
  const t = A.t, R = A.reduced
  const G = clinicGeo(P, 'rooms')
  // rooms: 35% → 70% («few») → 100% («three1») → 0 in place («three4»)
  const roomsO = (0.35 + 0.35 * A.p('few0', 0.6) + 0.3 * A.p('three1', 0.5)) * (1 - A.p('three4', 0.5))
  // b0: the chip, the four CLI lines, the pile
  const chip0 = A.p('twentytwo0', 0.4) * (1 - A.p('three1', 0.4))
  const cli = [['hostnames0', 'hostname R1'], ['addresses0', 'ip address 192.168.10.1 …'], ['routes0', 'ip route 0.0.0.0 0.0.0.0 …'], ['lists0', 'access-list 10 permit …']]
  const pile = A.p('isnt0', 0.6, 0, easeInOut)
  const pileO = 1 - A.p('three1', 0.4)
  const [lx0, ly0] = P ? [24, 476] : [460, 230]
  const fs = P ? 19 : 20
  // b1: labels pulse, LEDs, the card
  const roomPulse = { HQ: pulse(A.since('hq1'), 0.8), North: pulse(A.since('north1'), 0.8), South: pulse(A.since('south1'), 0.8) }
  const ledK = name => { const k = ['HQ1', 'HQ2', 'North1', 'North2', 'South1', 'South2'].indexOf(name); return pulse(A.since('switches1') - k * 0.15, 0.5) }
  const cardIn = A.p('alert1', 0.5, 0, easeInOut)
  const dock = P ? A.p('hand2', 0.6) : A.p('pic4', 0.6)
  // the hunt: the magnifier's stops and the log
  const hop = (key, d = 0.6) => A.p(key, d, 0, easeInOut)
  const stops = [['HQ1', null], ['HQ2', 'next2'], ['North1', 'first3'], ['North2', 'second3']]
  const magAt = () => {
    let cur = G.sw.HQ1
    for (let i = 1; i < stops.length; i++) {
      const k = hop(stops[i][1])
      if (k <= 0) break
      cur = hopAt(G.sw[stops[i - 1][0]], G.sw[stops[i][0]], k, 36)
    }
    // b4 «again»: back to HQ1 from North2
    const back = hop('again4', 0.8)
    if (back > 0) cur = hopAt(G.sw.North2, G.sw.HQ1, back, 50)
    return cur
  }
  const magO = A.p('log2', 0.4) * (1 - A.p('pic4', 0.4))
  const [mx, my] = magAt()
  const tableO = A.p('table2', 0.4) * (1 - A.p('next2', 0.3))
  const sweep = A.since('look2')
  // log lines (first hunt b2–b3, then the retyped line in b4)
  const clear = A.p('again4', 0.3)
  const L1 = [
    { text: 'HQ switch 1:', p: tp(A, 'log2', 'HQ switch 1:'), verdict: 'not here', vp: tp(A, 'here2', 'not here'), x: A.p('here2', 0.3, 0.3) },
    { text: 'HQ switch 2:', p: tp(A, 'next2', 'HQ switch 2:', 0.3), verdict: 'not here', vp: tp(A, 'either2', 'not here'), x: A.p('either2', 0.3, 0.3) },
    { text: 'North switch 1:', p: tp(A, 'first3', 'North switch 1:', 0.2), verdict: 'not here', vp: tp(A, 'first3', 'not here', 1.0), x: A.p('first3', 0.3, 1.4) },
    { text: 'North switch 2:', p: tp(A, 'second3', 'North switch 2:', 0.2), verdict: 'found', vp: tp(A, 'there3', 'found'), found: true },
    { text: 'shutdown', p: tp(A, 'shut3', 'shutdown') },
  ].map(l => ({ ...l, o: 1 - clear }))
  const L2 = [{ text: 'HQ switch 1:', p: tp(A, 'again4', 'HQ switch 1:', 0.3) }]
  const logO = A.p('log2', 0.4) * (1 - A.p('pic4', 0.4))
  // the laptop + ports
  const lapO = A.p('there3', 0.4)
  const move = A.p('carries4', 1, 0, easeInOut)
  const n2port = { o: A.p('port3', 0.3), tone: 'warn', x: A.p('shut3', 0.4) }
  const n1port = { o: A.p('plugs4', 0.3), tone: 'warn' }
  // the counter + the promise
  const cntO = (P ? lane(A, 'four3', 2.5) : A.p('four3', 0.4) * (1 - A.p('again4', 0.4)))
  const cntGlow = pulse(A.since('small3'), 0.9)
  const fleetR = A.p('hundred4', 1.5, 0, lin)
  const oneO = A.p('one4', 0.4, 0, backOut)
  const oneGlow = pulse(A.since('seconds4'), 0.8)
  const dockLaneO = P ? 1 - cntO : 1
  return (
    <g data-obj="laptop hunt">
      <ClinicWan P={P} t={t} reduced={R} layout="rooms" o={roomsO}
        rooms={{ HQ: { pulse: roomPulse.HQ }, North: { pulse: roomPulse.North }, South: { pulse: roomPulse.South } }}
        switches={{ HQ1: { hi: ledK('HQ1') }, HQ2: { hi: ledK('HQ2') }, North1: { hi: ledK('North1'), port: n1port }, North2: { hi: ledK('North2'), port: n2port }, South1: { hi: ledK('South1') }, South2: { hi: ledK('South2') } }}
        laptop={{ at: 'North2', toAt: 'North1', move, o: lapO, infected: lapO }} />
      {/* the magnifier and its tiny MAC table */}
      {magO * roomsO > 0.001 && (
        <g opacity={magO * Math.min(1, roomsO / 0.7)}>
          {tableO > 0.001 && [0, 1, 2].map(i => {
            const k = pulse(sweep - i * 0.25, 0.5)
            return <rect key={i} x={mx + 24} y={my - 34 + i * 9} width="48" height="6" rx="2" fill={k > 0.01 ? tint(WARN, 60 * k) : 'none'} stroke={SEC} strokeWidth="1.4" strokeDasharray="4 3" opacity={tableO} />
          })}
          <StoryGlyph kind="magnifier" x={mx + 2} y={my - 30} s={P ? 1.1 : 1.15} />
        </g>
      )}
      {/* b0: the CLI lines, then the pile */}
      {chip0 > 0.001 && (P
        ? <Tag x={270} y={46} s={19} text="22 labs · every command by hand" o={chip0} />
        : <Tag x={460} y={46} s={20} anchor="start" text="22 labs · every command by hand" o={chip0} />)}
      {pileO > 0.001 && cli.map(([k, text], i) => {
        const p = A.p(k, 0.6, 0, lin)
        if (p <= 0.001) return null
        const by = ly0 + (P ? 30 : 34) + i * 30
        const py = (P ? 600 : 392) - i * 7
        const yy = mix(by, py, pile)
        const textO = 1 - clamp(pile * 2)
        const barO = clamp(pile * 2 - 0.4) * (1 - 0.6 * pile)
        return (
          <g key={i} opacity={pileO}>
            <Mono x={lx0 + 16} y={yy} text={text} p={p} s={fs} o={textO} />
            {barO > 0.001 && <rect x={lx0 + 16 + i * 4} y={yy - 14} width={P ? 260 : 300} height="18" rx="4" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" opacity={barO} />}
          </g>
        )
      })}
      {/* the alert card (docks to the top-lane chip: phone on «hand», desktop on «picture») */}
      <g transform={`translate(${(1 - cardIn) * 40} 0)`}>
        <AlertCard P={P} o={cardIn * (dock > 0.5 ? dockLaneO : 1)} lineO={[1, tp(A, 'mac1', `MAC ${ALERT_MAC}`, 0, 24)]} dotO={A.p('infected1', 0.3)} dock={dock} />
      </g>
      <HuntLog P={P} o={logO} lines={L1} />
      {clear > 0.001 && <HuntLog P={P} o={logO * clear} frameO={0} lines={L2} />}
      {/* the counter */}
      {P
        ? <Tag x={270} y={46} s={19} text="switches checked: 4" o={cntO} glow={cntGlow} />
        : <Tag x={680} y={456} s={20} text="switches checked: 4" o={cntO} glow={cntGlow} />}
      {/* three hundred clinics, then the promise */}
      <Fleet P={P} kind="site" n={300} cols={20} rows={15} box={P ? [24, 76, 516, 460] : [40, 76, 420, 472]} reveal={fleetR} o={fleetR > 0 ? 1 : 0} />
      <Tag x={P ? 270 : 680} y={P ? 560 : 300} s={22} text="1 action · 1 place · seconds" o={oneO} glow={oneGlow} />
    </g>
  )
}

// ====================================================================================================================
// 5 · planes — three jobs, three planes (`plane-stack`)
// ====================================================================================================================
// a stream of packets along a lane (looping): xs [x0, x1], y, n, speed (units / s), o
function Stream({ x0, x1, y, t, n = 4, speed = 160, o = 1, dash, fadeEnd = 60 }) {
  if (o <= 0.001) return null
  const L = x1 - x0
  return (
    <g opacity={o} data-obj="stream">
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + ((t * speed + (i * L) / n) % L)
        const k = clamp((x1 - x) / fadeEnd) * clamp((x - x0) / 30)
        return <rect key={i} x={x - 13} y={y - 9} width="26" height="18" rx="6" fill={tint('var(--accent-blue)', 25)} stroke="var(--accent-blue)" strokeWidth="2" opacity={k} strokeDasharray={dash ? '4 3' : undefined} />
      })}
    </g>
  )
}
// the mini routing table: rows of dashes; row 0 can type a route (mono 19). x0..x1, y top; hi [k…]; amber row index
function MiniTable({ x0, x1, y, o = 1, rowP = 0, rowText = '', hi = [], amber = -1, amberK = 0, glowAll = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="mini table">
      <rect x={x0} y={y} width={x1 - x0} height="60" rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {glowAll > 0.001 && <rect x={x0 - 5} y={y - 5} width={x1 - x0 + 10} height="70" rx="11" fill={WARN} opacity={0.3 * glowAll} />}
      {[0, 1, 2].map(i => {
        const ry = y + 13 + i * 17
        const k = dflt(hi[i], 0)
        const am = i === amber ? amberK : 0
        return (
          <g key={i}>
            {k > 0.001 && <rect x={x0 + 6} y={ry - 7} width={x1 - x0 - 12} height="15" rx="4" fill={WARN} opacity={0.4 * k} />}
            {i === 0 && rowP > 0.001
              ? null
              : <line x1={x0 + 14} y1={ry} x2={x1 - 14} y2={ry} stroke={am > 0.01 ? WARN : SEC} strokeWidth={am > 0.01 ? 3 : 2} strokeDasharray="7 5" />}
          </g>
        )
      })}
      {rowP > 0.001 && <Mono x={x0 + 12} y={y + 20} text={rowText} p={rowP} s={19} />}
    </g>
  )
}
function PlaneStackScene({ A, P }) {
  const t = A.t, R = A.reduced
  const fd = P ? [76, 540] : [110, 440], r1 = P ? [270, 540] : [300, 440], isp = P ? [470, 540] : [760, 440]
  const laneY = fd[1]
  // desktop bands are two lines tall (label line + chips line) so no spoken chip ever has to leave (round 1, A1)
  const SG = P ? {} : { twoLine: true, h: 70, gap: 10 }
  const G = planeGeo(P, SG)
  const [, mgY, , bh] = G.rects.mgmt
  const ctY = G.rects.ctrl[1], dtY = G.rects.data[1]
  // b0
  const dockO = 1 - A.p('#0', 0.6, 0.5)
    const threeK = id => pulse(A.since('three0') - ['mgmt', 'ctrl', 'data'].indexOf(id) * 0.3, 0.7)
  const numO = A.p('jobs0', 0.4)
  const planeTag = P ? lane(A, 'plane0', 2.5) : A.p('plane0', 0.4) * (1 - A.p('data1', 0.4))
  // fills
  const dataO = A.p('data1', 0.5), ctrlO = A.p('control2', 0.5), mgmtO = A.p('management3', 0.5)
  // b4 dim, then each band back on its word
  const dimAll = A.p('watch4', 0.5)
  const back = { mgmt: A.p('m4', 0.4), ctrl: A.p('checks5', 0.4), data: A.p('d5', 0.4) }
  const bandK = id => 1 - 0.4 * dimAll * (1 - back[id])
  // stream
  const streamO = A.p('moves1', 0.4) * (1 - A.p('watch4', 0.5))
  const fast = A.p('millions1', 0.6)
  // the mini table
  const tblO = A.p('table1', 0.4)
  const wide = P ? 0 : A.p('adds5', 0.5, 0, easeInOut)
  const [tx0, tx1, ty] = P ? [380, 500, 276] : [mix(740, 560, wide), 900, G.bottom + 10]
  const routeText = 'S* 0.0.0.0/0 via 203.0.113.2'
  const routeP = tp(A, 'adds5', routeText, P ? 0.35 : 0.4, 24)
  const tblHi = [Math.max(pulse(A.since('port1'), 1), A.p('matches5', 0.3) * (1 - A.p('g015', 0.4, 1.2))), 0, 0]
  // control-band chips (desktop: routing + two tiny routers, replaced by spanning tree + ARP)
  const routO = A.p('routing2', 0.4)
  const treeO = A.p('tree2', 0.4)
  const shareK = A.p('share2', 0.6, 0, easeInOut)
  const shareO = A.p('share2', 0.3) * (P ? 1 : 1 - treeO)
  const spin = A.p('thinking2', 1.2, 0, easeInOut)
  const stubO = A.p('something2', 0.3)
  const flick = Number.isFinite(A.since('something2')) && A.since('something2') > 0 && A.since('something2') < 1.2 ? (Math.floor(A.since('something2') * 8) % 2) : 0
  const chgK = pulse(A.since('chg'), 0.9)
  // management chips (all four stay once spoken; desktop on the band's second line)
  const mChips = [{ t: 'SSH', o: A.p('ssh3', 0.3) }, { t: 'SNMP', o: A.p('snmp3', 0.3) }, { t: 'syslog', o: A.p('syslog3', 0.3) }, { t: 'web', o: A.p('pages3', 0.3) }]
  const mChips2 = []
  // data chips (desktop adds table + port on their words)
  const dChipsO = 1
  const dChips = [...(P ? [] : [{ t: 'table', o: A.p('table1', 0.3) }, { t: 'port', o: A.p('port1', 0.3) }]), { t: 'millions / sec', o: A.p('millions1', 0.3) * dChipsO }, { t: 'hardware', o: A.p('hardware1', 0.3) * dChipsO }]
  const cChips = [{ t: 'routing', o: routO }, { t: 'spanning tree', o: treeO }, { t: 'ARP', o: A.p('arp2', 0.3) }]
  const cChips2 = []
  // the spoken glosses (b1 "forwarding plane", b2 "stops loops" / "finds hardware addresses")
  const fwdO = P ? 0 : A.p('fwd1', 0.4)
  const loopsO = A.p('loops2', 0.3) * (1 - A.p('arp2', 0.3, 0.3))
  const macO = A.p('mac2', 0.3) * (1 - A.p('thinking2', 0.3, 0.4))
  const labelEnd = id => G.rects[id][0] + 52 + boldW(PLANE_LABEL[id], 20) + 18
  const rows = {
    mgmt: { o: mgmtO * bandK('mgmt'), labelP: tp(A, 'management3', 'Management plane'), hi: threeK('mgmt') + A.p('m4', 0.3) * (1 - A.p('checks5', 0.4)), num: numO * (1 - mgmtO), numText: '3', blink: A.since('configure3') > 0 && A.since('configure3') < 2 && Math.floor(A.since('configure3') * 3) % 2 === 0 ? 1 : 0, chips: [...mChips, ...mChips2.map((c, i) => ({ ...c, at: [labelEnd('mgmt') + [0, 95][i], mgY + bh / 2] }))] },
    ctrl: { o: ctrlO * bandK('ctrl'), labelP: tp(A, 'control2', 'Control plane'), hi: threeK('ctrl') + A.p('checks5', 0.3) * (1 - A.p('frontdesk5', 0.4)) + pulse(A.since('c5'), 0.9), num: numO * (1 - ctrlO), numText: '2', spin, chips: [...cChips, ...cChips2.map((c, i) => ({ ...c, at: [labelEnd('ctrl') + [0, 162][i], ctY + bh / 2] }))] },
    data: { o: dataO * bandK('data'), labelP: tp(A, 'data1', 'Data plane'), hi: threeK('data') + A.p('d5', 0.3) * (1 - A.p('every5', 0.5, 0.6)), num: numO * (1 - dataO), numText: '1', chips: dChips },
  }
  // b3 people + tools; b4 the CLI card
  const personO = A.p('people3', 0.4)
  const toolO = A.p('tools3', 0.4)
  const person = P ? [470, 46] : [420, 236]
  const sshArrow = A.p('ssh4', 0.6, 0, easeInOut)
  const cliO = A.p('type4', 0.3) * (1 - A.p('checks5', 0.4))
  const cli1 = 'R1(config)# ip route 0.0.0.0', cli2 = '0.0.0.0 203.0.113.2'
  const cliP1 = A.p('type4', 0.7, 0, lin), cliP2 = A.p('type4', 0.5, 0.7, lin)
  const ispO = A.p('isp4', 0.5)
  const gotIn = A.p('gotin', 0.4)
  const cardPulse = P ? pulse(A.since('ssh4'), 1) : 0
  // b5 the packet run
  const pk1 = A.p('frontdesk5', 1.1, 0, easeInOut)
  const pk2 = A.p('g015', 1.2, 0, easeInOut)
  const pkO = A.p('frontdesk5', 0.2) * (1 - A.p('g015', 0.3, 1.2))
  const pkx = pk2 > 0 ? mix(r1[0] + 30, isp[0] - 30, pk2) : mix(fd[0] + 30, r1[0] - 6, pk1)
  const g01P = tp(A, 'g015', 'G0/1', 0.1)
  const followO = A.p('every5', 0.3)
  const r1Glow = pulse(A.since('idea0'), 1.2) + pulse(A.since('port1'), 0.9) + pulse(A.since('matches5'), 0.9) * 0.6
  return (
    <g data-obj="plane stack scene">
      {/* the bracket (desktop) / the heading (phone) */}
      {P
        ? <Txt x={270} y={86} s={19} w={800}>R1&apos;s three jobs</Txt>
        : <g>
          <path d={`M ${r1[0]} ${r1[1] - 34} L ${r1[0]} ${G.bottom + 8} L 436 ${G.bottom + 8} L 436 ${G.bottom}`} fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />
          <Txt x={318} y={400} s={19} w={800} anchor="start">R1&apos;s three jobs</Txt>
        </g>}
      {P && <line x1={270} y1={512} x2={270} y2={G.bottom} stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />}
      {/* the packet lane */}
      <line x1={fd[0] + 30} y1={laneY} x2={r1[0] - 30} y2={laneY} stroke={SEC} strokeWidth="3" />
      <line x1={r1[0] + 30} y1={laneY} x2={P ? 516 : isp[0] - 24} y2={laneY} stroke={SEC} strokeWidth="3" opacity={P ? 0.5 + 0.5 * ispO : 1} />
      {ispO > 0.001 && <line x1={isp[0] + 24} y1={laneY} x2={P ? 516 : 880} y2={laneY} stroke={SEC} strokeWidth="3" strokeDasharray="4 6" opacity={ispO} />}
      <Stream x0={fd[0] + 34} x1={P ? 500 : 700} y={laneY} t={t * (1 + 1.6 * fast)} n={P ? 4 : 5} speed={P ? 120 : 150} o={streamO} />
      <Dev type="pc" x={fd[0]} y={fd[1]} s={P ? 0.55 : 0.6} t={t} reduced={R} />
      <Dev type="router" x={r1[0]} y={r1[1]} s={P ? 1 : 1.1} t={t} reduced={R} hi={clamp(r1Glow)} />
      {pulse(A.since('port1'), 0.9) > 0.01 && <circle cx={r1[0] + (P ? 30 : 33)} cy={laneY} r="9" fill={WARN} opacity={0.7 * pulse(A.since('port1'), 0.9)} />}
      <Dev type="router" x={isp[0]} y={isp[1]} s={0.7} t={t} reduced={R} o={ispO} />
      <Txt x={fd[0]} y={P ? 588 : 482} s={P ? 19 : 20} w={800}>FrontDesk</Txt>
      <Txt x={r1[0]} y={P ? 588 : 498} s={P ? 19 : 20} w={800}>R1</Txt>
      <Txt x={isp[0]} y={P ? 588 : 486} s={P ? 19 : 20} w={800} o={ispO}>ISP</Txt>
      {/* R1's neighbour stub («something») */}
      {stubO > 0.001 && (
        <g opacity={stubO}>
          {P
            ? <><line x1={252} y1={522} x2={200} y2={484} stroke={flick ? WARN : SEC} strokeWidth="3" /><SmallDev x={188} y={474} kind="router" s={0.8} /></>
            : <><line x1={282} y1={466} x2={250} y2={500} stroke={flick ? WARN : SEC} strokeWidth="3" /><SmallDev x={240} y={508} kind="router" s={0.8} /></>}
        </g>
      )}
      {/* the planes */}
      <PlaneStack P={P} rows={rows} {...SG} />
      {fwdO > 0.001 && <Txt x={G.rects.data[0] + 52 + boldW('Data plane', 20) + 12} y={dtY + 30} s={19} w={700} anchor="start" fill={SEC} o={fwdO * bandK('data')}>= forwarding plane</Txt>}
      {[[loopsO, 'spanning tree: stops loops'], [macO, 'ARP: finds MACs']].map(([k, txt]) => (k > 0.001 ? <Txt key={txt} x={G.rects.ctrl[0] + G.rects.ctrl[2] - 16} y={ctY + 30} s={19} w={700} anchor="end" fill={SEC} o={k * bandK('ctrl')}>{txt}</Txt> : null))}
      {/* control band extras: the two tiny routers trading a route */}
      {shareO > 0.001 && (() => {
        const [ra, rb] = P ? [[430, ctY + 54], [490, ctY + 54]] : [[labelEnd('ctrl') + 40, ctY + 30], [labelEnd('ctrl') + 130, ctY + 30]]
        const k = shareK
        return (
          <g opacity={shareO}>
            <line x1={ra[0] + 10} y1={ra[1]} x2={rb[0] - 10} y2={rb[1]} stroke={SEC} strokeWidth="2" />
            <SmallDev x={ra[0]} y={ra[1]} kind="router" s={0.8} />
            <SmallDev x={rb[0]} y={rb[1]} kind="router" s={0.8} />
            {k > 0.001 && k < 0.999 && <rect x={mix(ra[0], rb[0], k) - 7} y={ra[1] - 20} width="14" height="10" rx="2" fill={tint(WARN, 50)} stroke={WARN} strokeWidth="1.6" />}
          </g>
        )
      })()}
      {/* the mini table (+ leader) */}
      {tblO > 0.001 && !P && <line x1={(tx0 + tx1) / 2} y1={dtY + bh} x2={(tx0 + tx1) / 2} y2={ty} stroke={SEC} strokeWidth="2" opacity={tblO} />}
      <MiniTable x0={tx0} x1={tx1} y={ty} o={tblO * (P ? 1 - A.p('adds5', 0.3) : 1)} rowP={P ? 0 : routeP} rowText={routeText} hi={tblHi} amber={1} amberK={chgK} />
      {/* phone: the new route gets its own table card under the data band, so the band keeps its chips */}
      {P && routeP > 0.001 && <g opacity={clamp(routeP * 4)}><rect x={28} y={dtY + bh + 14} width={484} height={42} rx="9" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" /><Mono x={42} y={dtY + bh + 42} text={routeText} p={routeP} s={19} /></g>}
      {P && tblHi[0] > 0.01 && routeP > 0.5 && <Glow x0={34} y0={dtY + bh + 22} w={346} h={26} k={tblHi[0]} />}
      {/* «decides» / «control» arrow: control band → table */}
      {(() => {
        const k = A.p('decides2', 0.5)
        const pk = pulse(A.since('c5'), 1)
        if (k <= 0.001) return null
        return P
          ? <CurveArrow a={[440, ctY + G.h - 4]} b={[440, ty - 2]} p={k} o={0.9} w={2.6 + 2 * pk} c={pk > 0.1 ? WARN : PRI} />
          : <CurveArrow a={[902, ctY + bh / 2]} b={[902, ty + 26]} bend={-18} p={k} o={0.9} w={2.6 + 2 * pk} c={pk > 0.1 ? WARN : PRI} />
      })()}
      {/* people + tools */}
      {personO > 0.001 && <g opacity={personO}><circle cx={person[0]} cy={person[1]} r="22" fill="var(--background)" opacity={P ? 0.9 : 0} /><g transform={`translate(${person[0]} ${person[1]}) scale(${P ? 0.8 : 1}) translate(${-person[0]} ${-person[1]})`}><PersonGlyph x={person[0]} y={person[1]} /></g></g>}
      <StoryGlyph kind="gear" x={P ? 420 : 382} y={P ? 46 : 236} s={P ? 0.8 : 0.9} o={toolO} />
      {sshArrow > 0.001 && (P
        ? <CurveArrow a={[470, 66]} b={[470, mgY - 2]} p={sshArrow} />
        : <CurveArrow a={[432, 214]} b={[452, mgY + bh + 2]} p={sshArrow} bend={-10} />)}
      {/* the CLI card */}
      {cliO > 0.001 && (
        <g opacity={cliO} data-obj="cli card">
          {cardPulse > 0.01 && <rect x={P ? 18 : 34} y={(P ? 352 : 110) - 6} width={P ? 504 : 368} height={P ? 76 : 92} rx="12" fill={WARN} opacity={0.3 * cardPulse} />}
          <rect x={P ? 24 : 40} y={P ? 352 : 110} width={P ? 492 : 356} height={P ? 64 : 80} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <Mono x={P ? 38 : 54} y={P ? 378 : 142} text={cli1} p={cliP1} s={19} />
          <Mono x={P ? 38 : 54} y={P ? 404 : 172} text={cli2} p={cliP2} s={19} />
        </g>
      )}
      {!P && <CurveArrow a={[398, 135]} b={[438, 135]} p={gotIn} o={cliO > 0.001 ? 1 : 0} />}
      {/* b5 the packet */}
      {pkO > 0.001 && <MiniPkt x={pkx} y={laneY} o={pkO} label="to WebHost" />}
      {g01P > 0.001 && <Txt x={P ? 370 : 520} y={P ? 520 : 424} s={19} w={800} mono>{typ('G0/1', g01P)}</Txt>}
      {followO > 0.001 && [0, 1, 2].map(i => {
        const s0 = A.since('every5') - i * 0.5
        if (!(s0 >= 0)) return null
        const k = clamp(s0 / 1.6)
        const x = mix(fd[0] + 30, isp[0] - 30, k)
        return <MiniPkt key={i} x={x} y={laneY} o={followO * clamp((1 - k) * 6)} />
      })}
      {/* top lane: the alert dock chip leaving, the plane tag */}
      <AlertCard P={P} dock={1} o={dockO} />
      {P ? <Tag x={270} y={46} s={19} text="plane = one job" o={planeTag} /> : <Tag x={40} y={46} s={20} anchor="start" text="plane = one job" o={planeTag} />}
    </g>
  )
}
// a person, head and shoulders (np-1-3's Person look)
function PersonGlyph({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="person">
      <circle cx={x} cy={y - 8} r="8" fill="none" stroke={PRI} strokeWidth="3" />
      <path d={`M ${x - 15} ${y + 16} Q ${x - 15} ${y + 2} ${x} ${y + 2} Q ${x + 15} ${y + 2} ${x + 15} ${y + 16}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

// ====================================================================================================================
// 6 · city — a city, and a locked door (`plane-city`)
// ====================================================================================================================
// CityGrid: a four-way intersection (desktop centre (330, 300), roads 70 wide over x 60–600 / y 100–500; phone centre
// (270, 250), roads 60 wide over x 24–516 / y 80–420), with dashed centre lines drawn by `dash` 0..1
function CityGrid({ P, o = 1, dash = 1 }) {
  if (o <= 0.001) return null
  const [cx, cy, W, x0, x1, y0, y1] = P ? [270, 250, 60, 24, 516, 80, 420] : [330, 300, 70, 60, 600, 100, 500]
  const road = tint('var(--text-secondary)', 16)
  return (
    <g opacity={o} data-obj="city">
      <rect x={x0} y={cy - W / 2} width={x1 - x0} height={W} fill={road} />
      <rect x={cx - W / 2} y={y0} width={W} height={y1 - y0} fill={road} />
      {[[x0, cy - W / 2, x1, cy - W / 2], [x0, cy + W / 2, x1, cy + W / 2], [cx - W / 2, y0, cx - W / 2, y1], [cx + W / 2, y0, cx + W / 2, y1]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={SEC} strokeWidth="1.6" opacity="0.6" />)}
      <g opacity={dash}>
        <line x1={x0} y1={cy} x2={cx - W / 2} y2={cy} stroke={SEC} strokeWidth="2" strokeDasharray="10 9" />
        <line x1={cx + W / 2} y1={cy} x2={x1} y2={cy} stroke={SEC} strokeWidth="2" strokeDasharray="10 9" />
        <line x1={cx} y1={y0} x2={cx} y2={cy - W / 2} stroke={SEC} strokeWidth="2" strokeDasharray="10 9" />
        <line x1={cx} y1={cy + W / 2} x2={cx} y2={y1} stroke={SEC} strokeWidth="2" strokeDasharray="10 9" />
      </g>
    </g>
  )
}
// a small intersection (centrally: the city's other crossings)
const SmallCross = ({ x, y, o = 1 }) => (o > 0.001 ? <g opacity={o}><rect x={x - 34} y={y - 9} width="68" height="18" fill={tint('var(--text-secondary)', 16)} stroke={SEC} strokeWidth="1.4" /><rect x={x - 9} y={y - 34} width="18" height="68" fill={tint('var(--text-secondary)', 16)} stroke={SEC} strokeWidth="1.4" /><StoryGlyph kind="trafficlight" x={x + 20} y={y - 22} s={0.8} /></g> : null)
function PlaneCity({ A, P }) {
  const t = A.t, R = A.reduced
  const [cx, cy] = P ? [270, 250] : [330, 300]
  const W = P ? 60 : 70
  const cityO = 1 - A.p('traditional2', 0.6)
  const dash = A.p('roads0', 0.6)
  // cars loop (b0–b2), faster after «traffic»
  const carO = A.p('cars0', 0.4)
  const sp = 1 + 0.9 * A.p('traffic0', 0.8)
  const tt = A.b === 0 ? A.t * sp : A.t * 1.9 + 30
  const [X0, X1, Y0, Y1] = P ? [24, 516, 80, 420] : [60, 600, 100, 500]
  const loopPos = (a, b, v, ph) => { const L = b - a; return a + ((tt * v + ph * L) % L) }
  const edgeK = (v, a, b) => clamp((v - a) / 30) * clamp((b - v) / 30)
  // cars stay ≥ 24 units inside the frame (their path stops short of the road ends)
  const [cX0, cX1, cY0, cY1] = [X0 + 46, X1 - 46, Y0 + 36, Y1 - 36]
  const carA = [loopPos(cX0, cX1, 70, 0.1), cy + W / 4]
  const carB = [cX1 - (loopPos(cX0, cX1, 60, 0.5) - cX0), cy - W / 4]
  const carC = [cx + W / 4, loopPos(cY0, cY1, 55, 0.3)]
  // tags (right column / lower band); slot 3 = data at the bottom
  const slotO = A.p('jobs0', 0.4) * (1 - A.p('angle3', 0.5))
  const tags = [['management1', 'office = management plane'], ['control1', 'engineers = control plane'], ['data0', 'cars = data plane']]
  const slotY = P ? [480, 530, 580] : [160, 260, 360]
  const tagX = P ? 270 : 776
  // b1 pieces
  const eng = P ? [60, 110] : [110, 140]
  const engO = A.p('engineers1', 0.4)
  const lightK = A.since('timings1')
  const lightI = Number.isFinite(lightK) && lightK > 0 ? Math.floor(lightK * 2.5) % 3 : 0
  const light = P ? [cx + W / 2 + 14, cy - W / 2 - 20] : [cx + W / 2 + 16, cy - W / 2 - 22]
  const detP = A.p('detours1', 0.9, 0, easeInOut)
  const office = P ? [470, 400] : [560, 460]
  const officeO = A.p('office1', 0.4)
  const sign = P ? [cx + W / 2 + 22, cy + W / 2 + 26] : [cx + W / 2 + 26, cy + W / 2 + 30]
  const signK = A.p('sign1', 0.4, 0, backOut)
  // b2
  const neqO = A.p('breaks2', 0.4) * (1 - A.p('angle3', 0.5))
  const sdnO = A.p('key2', 0.4) * (1 - A.p('angle3', 0.5))
  const crosses = P ? [[460, 120], [84, 380]] : [[520, 150], [150, 450]]
  const crossO = A.p('centrally2', 0.5)
  const rts = P ? [110, 270, 430] : [160, 330, 500]
  const rtO = A.p('traditional2', 0.6, 0.3) * (1 - A.p('angle3', 0.5))
  const ownK = i => pulse(A.since('own2') - i * 0.45, 0.6)
  const decK = i => { const s0 = A.since('decides2'); return Number.isFinite(s0) && s0 > 0 && s0 < 1.6 ? 0.5 + 0.5 * Math.sin(s0 * (7 + i * 3.1) + i * 2) : 0 }
  // b3: the switch, its PCs and a full plane stack
  const swO = A.p('angle3', 0.6, 0.3)
  const sw = P ? [90, 215] : [300, 260]
  const pcs = (P ? [50, 95, 140] : [220, 300, 380]).map(x => [x, P ? 340 : 380])
  const outO = P ? A.p('outage3', 0.4) * (1 - A.p('live4', 0.3)) : A.p('outage3', 0.4) * (1 - A.p('live4', 0.3))
  const lockP = A.p('locks3', 1.6, 0, easeInOut)
  const lockO = A.p('locks3', 0.3)
  const [ca, cb] = P ? [[80, 104], [200, 108]] : [[150, 150], [398, 195]]
  const failO = A.p('answering3', 0.3)
  const pingO = A.p('pcs3', 0.3)
  const brokenK = pulse(A.since('broken3'), 0.9)
  const okO = A.p('noticed3', 0.4)
  // b4
  const bandPulse = pulse(A.since('planes4'), 0.9)
  const split = A.p('fail4', 0.8, 0, easeInOut)
  const lift = A.p('live4', 0.8, 0, easeInOut)
  const stackG = P ? { x: 160, y: 130, w: 356, h: 50, gap: 10 } : { x: 520, y: 170, w: 340, h: 50, gap: 14 }
  return (
    <g data-obj="plane city">
      <CityGrid P={P} o={cityO} dash={dash} />
      {cityO > 0.001 && (
        <g opacity={cityO}>
          {/* the other intersections, joined to the one engineer */}
          {crosses.map(([x, y], i) => <g key={i}><line x1={eng[0]} y1={eng[1]} x2={x} y2={y} stroke={SEC} strokeWidth="1.6" strokeDasharray="5 5" opacity={crossO} /><SmallCross x={x} y={y} o={crossO} /></g>)}
          {crossO > 0.001 && <line x1={eng[0]} y1={eng[1]} x2={cx} y2={cy} stroke={SEC} strokeWidth="1.6" strokeDasharray="5 5" opacity={crossO} />}
          {/* the traffic light */}
          <g>
            <StoryGlyph kind="trafficlight" x={light[0]} y={light[1]} s={1.2} />
            {lightK > 0 && <circle cx={light[0]} cy={light[1] + [-7, 0, 7][lightI] * 1.2} r="5.5" fill={PRI} stroke="var(--background)" strokeWidth="1.5" />}
          </g>
          {/* cars */}
          {carO > 0.001 && [[carA, 0, cX0, cX1, 0], [carB, 0, cX0, cX1, 0, 1], [carC, 90, cY0, cY1, 1]].map(([c, rot, a, b2, vert, flip], i) => (
            <g key={i} transform={flip ? `translate(${2 * c[0]} 0) scale(-1 1)` : undefined}><StoryGlyph kind="car" x={c[0]} y={c[1]} s={1.1} rot={rot} o={carO * edgeK(vert ? c[1] : c[0], a, b2)} /></g>
          ))}
          <CurveArrow a={P ? [40, cy + W / 4] : [90, cy + W / 4]} b={P ? [cx - W / 4, Y0 + 30] : [cx - W / 4, Y0 + 40]} bend={P ? 60 : 90} p={detP} dash="8 6" o={A.p('detours1', 0.2) * (1 - A.p('centrally2', 0.4))} />
          {/* the engineer, the office, the stop sign */}
          {engO > 0.001 && <g opacity={engO}><StoryGlyph kind="person2" x={eng[0] - 8} y={eng[1]} s={1.1} /><StoryGlyph kind="paper" x={eng[0] + 40} y={eng[1] + 6} s={0.35} /></g>}
          <SiteBox P={P} x={office[0]} y={office[1]} s={1.2} o={officeO} />
          {signK > 0.001 && <g opacity={clamp(signK)} transform={`translate(${sign[0]} ${sign[1]}) scale(${0.9 * signK})`}><Glyph kind="stop" c={PRI} /></g>}
        </g>
      )}
      {/* the mapping tags */}
      {slotO > 0.001 && slotY.map((y, i) => {
        const [k, text] = tags[i]
        const p = tp(A, k, text)
        return (
          <g key={i} opacity={slotO}>
            {p < 0.999 && <rect x={tagX - (P ? 150 : 140)} y={y - 17} width={P ? 300 : 280} height="34" rx="17" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" />}
            {p > 0.001 && <Tag x={tagX} y={y} s={19} text={text} p={p} w={P ? 300 : 280} />}
          </g>
        )
      })}
      {neqO > 0.001 && <Txt x={P ? 270 : 620} y={P ? 456 : 312} s={36} w={900} fill={WARN} o={neqO}>≠</Txt>}
      <Tag x={P ? 270 : 780} y={P ? 624 : 470} s={20} text="→ SDN" o={sdnO} />
      {/* traditional: three routers, each with its own control plane */}
      {rtO > 0.001 && rts.map((x, i) => (
        <g key={i} opacity={rtO}>
          <line x1={x} y1={274} x2={x} y2={298} stroke={SEC} strokeWidth="1.6" />
          <PlaneMini x={x} y={247} rows={{ ctrl: { hi: ownK(i) + decK(i) } }} />
          <Dev type="router" x={x} y={320} s={0.8} t={t} reduced={R} />
        </g>
      ))}
      {/* the lockout */}
      {swO > 0.001 && (
        <g opacity={swO}>
          {pcs.map(([x, y], i) => <line key={i} x1={sw[0] + (i - 1) * 14} y1={sw[1] + 12} x2={x} y2={y - 14} stroke={SEC} strokeWidth="1.6" />)}
          <Dev type="switch" x={sw[0]} y={sw[1]} s={P ? 1 : 1.2} t={t} reduced={R} />
          {pcs.map(([x, y], i) => <Dev key={i} type="pc" x={x} y={y} s={P ? 0.5 : 0.6} t={t} reduced={R} />)}
          <Txt x={P ? sw[0] : sw[0]} y={P ? sw[1] - 30 : sw[1] - 36} s={P ? 19 : 20} w={800}>SW</Txt>
        </g>
      )}
      <PlaneStack P={P} inline {...stackG} o={swO} split={split} lift={lift} liftTo={P ? [270, 90] : [480, 90]}
        rows={{
          mgmt: { o: 1, hi: bandPulse + brokenK, x: failO },
          ctrl: { o: 1, hi: bandPulse },
          data: { o: 1, hi: bandPulse, ok: okO },
        }} />
      {lockO > 0.001 && (() => {
        const x = mix(ca[0], cb[0], lockP), y = mix(ca[1], cb[1], lockP)
        return (
          <g opacity={lockO * (1 - A.p('angle3', 0) * A.p('live4', 0.3))}>
            <Tag x={x} y={y} s={19} mono text="ssh SW → …" />
            {failO > 0.001 && <XBadge x={x + mw('ssh SW → …', 19) / 2 + 30} y={y} s={0.7} o={failO} />}
          </g>
        )
      })()}
      {pingO > 0.001 && [0, 1].map(i => {
        const sp0 = A.since('pcs3')
        const s0 = (Number.isFinite(sp0) ? sp0 : A.t + 20) - i * 0.8
        if (!(s0 >= 0)) return null
        const ph = (s0 % 2.4) / 2.4
        const [a, b2] = i ? [pcs[2], pcs[0]] : [pcs[0], pcs[2]]
        const up = ph < 0.5
        const k = up ? ph * 2 : (ph - 0.5) * 2
        const p0 = up ? [a[0], a[1] - 18] : [sw[0], sw[1] + 14]
        const p1 = up ? [sw[0], sw[1] + 14] : [b2[0], b2[1] - 18]
        return <MiniPkt key={i} x={mix(p0[0], p1[0], k)} y={mix(p0[1], p1[1], k)} o={pingO} />
      })}
      {pingO > 0.001 && pcs.map(([x, y], i) => <OkMark key={i} x={x + (P ? 18 : 22)} y={y - (P ? 18 : 22)} s={0.7} o={A.p('pcs3', 0.3, 1.2 + i * 0.3)} />)}
      {P ? <Tag x={270} y={46} s={19} text="real outage" o={outO} /> : <Tag x={40} y={46} s={20} anchor="start" text="real outage" o={outO} />}
    </g>
  )
}

// ====================================================================================================================
// 7 · apis — why typing doesn't scale (`api-call`)
// ====================================================================================================================
// a small card with mono lines (config cards, CLI lines). lines [{ t, p, amber: [from, to] | 'all', strike, o, hi }]
function MonoCard({ x0, y0, w, lines = [], title, pitch = 28, s = 19, o = 1, pad = 14, opaque = true, frame = 1 }) {
  if (o <= 0.001) return null
  const top = title ? 34 : 6
  const h = top + lines.length * pitch + 12
  return (
    <g opacity={o} data-obj="mono card">
      <rect x={x0} y={y0} width={w} height={h} rx="10" fill={opaque ? 'var(--surface)' : 'none'} stroke={SEC} strokeWidth="2" opacity={frame} />
      {title && <Txt x={x0 + pad} y={y0 + 25} s={19} w={800} anchor="start" fill={SEC}>{title}</Txt>}
      {lines.map((l, i) => {
        const lo = dflt(l.o)
        if (lo <= 0.001) return null
        const by = y0 + top + (i + 1) * pitch - 6
        const p = dflt(l.p)
        const shown = typ(l.t, p)
        const am = l.amber
        return (
          <g key={i} opacity={lo}>
            {dflt(l.hi, 0) > 0.001 && <rect x={x0 + 6} y={by - s - 1} width={w - 12} height={s + 10} rx="5" fill={WARN} opacity={0.32 * clamp(l.hi)} />}
            {am
              ? <text x={x0 + pad} y={by} fontSize={s} fontWeight="700" fontFamily={MONO} fill={PRI}>
                <tspan>{am === 'all' ? '' : shown.slice(0, am[0])}</tspan>
                <tspan fill={WARN}>{am === 'all' ? shown : shown.slice(am[0], am[1])}</tspan>
                <tspan>{am === 'all' ? '' : shown.slice(am[1])}</tspan>
              </text>
              : <Mono x={x0 + pad} y={by} text={l.t} p={p} s={s} />}
            {dflt(l.strike, 0) > 0.001 && <line x1={x0 + pad - 2} y1={by - s * 0.33} x2={x0 + pad - 2 + mw(l.t, s) * clamp(l.strike) + 4} y2={by - s * 0.33} stroke={WARN} strokeWidth="3" strokeLinecap="round" />}
          </g>
        )
      })}
    </g>
  )
}
// one ladder arrow (left → right when dir 1) with a label above it
function LadderRow({ xa, xb, y, dir = 1, p = 1, o = 1, label, labelP = 1, mono, hi = 0 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const [x1, x2] = dir > 0 ? [xa + 8, xb - 8] : [xb - 8, xa + 8]
  return (
    <g opacity={o}>
      {hi > 0.001 && <rect x={Math.min(xa, xb) + 4} y={y - 34} width={Math.abs(xb - xa) - 8} height={44} rx="8" fill={WARN} opacity={0.28 * clamp(hi)} />}
      <CurveArrow a={[x1, y]} b={[x2, y]} p={p} />
      {label && <Txt x={(xa + xb) / 2} y={y - 10} s={19} w={mono ? 700 : 800} mono={mono}>{typ(label, labelP)}</Txt>}
    </g>
  )
}
function ApiCall({ A, P }) {
  const t = A.t, R = A.reduced
  // the clinic tile + the cloud (b0–b1)
  const tileC = P ? [270, 150] : [250, 170]
  const sceneO = 1 - A.p('software2', 0.5)
  const tileO = (0.35 + 0.65 * A.p('scale0', 0.5)) * sceneO
  const x300 = A.p('hundred0', 0.4, 0, backOut)
  const partK = k => pulse(A.since(k), 0.9)
  const cloudC = P ? [400, 262] : [250, 380]
  const cloudO = A.p('thousands0', 0.5) * sceneO
  const blinkS = A.since('disappear0')
  const hourO = A.p('hour0', 0.3) * sceneO
  // b1: the CLI line, stopwatch, typo, outage; then two config cards
  const cliO = A.p('typing1', 0.3) * (1 - A.p('identical1', 0.4))
  const cliT = 'ntp server 192.168.10.10'
  const typoK = A.p('typo1', 0.2)
  const cliP = typoK > 0 ? tp(A, 'typo1', cliT + '0', 0.2, 30) : tp(A, 'typing1', cliT, 0.1, 16)
  const swO = A.p('slow1', 0.3) * (1 - A.p('identical1', 0.4))
  const outO = A.p('outage1', 0.3) * (1 - A.p('identical1', 0.4))
  const cfgO = A.p('identical1', 0.5, 0.2) * sceneO
  const cfg = n => ['hostname ' + n, 'ntp server .10', 'logging host .10', 'banner motd', 'ip ssh version 2', 'line vty 0 4']
  const stopK = A.p('stop1', 0.6)
  // b2: actors, the prose and the field grid
  const actO = A.p('software2', 0.5, 0.3)
  const routerO = A.p('talk2', 0.4)
  const xs = P ? [80, 460] : [560, 860]
  const headY = P ? 312 : 126
  const lifeTop = P ? 332 : 150
  const rowsY = P ? [360, 400, 440, 480, 520, 560] : [192, 242, 292, 342, 392, 442]
  const persO = A.p('people2', 0.4) * (1 - A.p('rest4', 0.4))
  const persHi = pulse(A.since('human2'), 0.9)
  const proseO = A.p('people2', 0.4) * (1 - A.p('structured2', 0.4))
  const gridO = A.p('structured2', 0.5, 0.25) * (1 - A.p('rest4', 0.4))
  const prose = ['Cisco IOS Software, …', 'R1 uptime is 3 weeks…', 'System image file is…', '512K bytes of NVRAM.']
  // b3–b4 ladder
  const apiO = A.p('api3', 0.4)
  const restP = A.p('rest4', 0.4)
  const r1 = A.p('ask3', 0.5), r1lab = A.p('change3', 0.3)
  const r2 = A.p('replies3', 0.5)
  const r3 = A.p('get4', 0.4), r4 = A.p('read4', 0.4), r5 = A.p('post4', 0.5), r6 = A.p('chg4', 0.4)
  const rowFade = P ? 1 - A.p('json5', 0.4) : 1
  const devO = A.p('dev4', 0.4), polO = A.p('pol4', 0.4)
  const urlO = A.p('address4', 0.4)
  const lockO = A.p('https4', 0.3)
  const putTag = A.p('post4', 0.3)
  // b5 JSON
  const jsonO = A.p('json5', 0.5)
  const j1 = '{"hostname": "R1",', j2 = '"ntp_server": "192.168.10.10"}'
  const jx = P ? 40 : 60, jy = P ? 336 : 300, jw = P ? 460 : 380
  const pairsK = A.p('pairs5', 0.4)
  const hostK = pulse(A.since('hostname5'), 1.4) + (A.on('hostname5') && !A.on('ntp5') ? 0.5 : 0)
  const ntpK = pulse(A.since('ntp5'), 1.4)
  const ctlO = A.p('controller5', 0.4), autoO = A.p('automation5', 0.4)
  const howK = pulse(A.since('how5'), 0.9)
  const howO = A.p('how5', 0.5)
  const fsCh = 19
  return (
    <g data-obj="api call">
      {/* the clinic tile */}
      {tileO > 0.001 && (
        <g opacity={tileO} data-obj="clinic tile">
          <rect x={tileC[0] - 110} y={tileC[1] - 55} width="220" height="110" rx="14" fill="none" stroke={SEC} strokeWidth="2.2" />
          <Dev type="router" x={tileC[0] - 70} y={tileC[1] - 8} s={0.65} t={t} reduced={R} hi={partK('router0')} />
          <Dev type="switch" x={tileC[0] + 10} y={tileC[1] - 22} s={0.5} t={t} reduced={R} hi={partK('switches0')} />
          <Dev type="switch" x={tileC[0] + 10} y={tileC[1] + 14} s={0.5} t={t} reduced={R} hi={partK('switches0')} />
          <Dev type="firewall" x={tileC[0] + 78} y={tileC[1] - 4} s={0.7} t={t} reduced={R} hi={partK('firewall0')} />
          <Tag x={tileC[0] + 110} y={tileC[1] - 55} s={22} text="× 300" o={x300} />
        </g>
      )}
      {cloudO > 0.001 && (
        <g opacity={cloudO} data-obj="cloud servers">
          <Dev type="cloud" x={cloudC[0]} y={cloudC[1]} s={P ? 1.5 : 1.7} t={t} reduced={R} />
          {[0, 1, 2, 3, 4, 5].map(i => {
            const on = Number.isFinite(blinkS) && blinkS > 0 ? ((Math.floor((blinkS + i * 0.37) * 3.1) + i) % 3 !== 0 ? 1 : 0.15) : 1
            const sx = cloudC[0] - (P ? 50 : 56) + (i % 3) * (P ? 50 : 56), sy = cloudC[1] - 12 + Math.floor(i / 3) * 22
            return <g key={i} opacity={on}><rect x={sx - 12} y={sy - 7} width="24" height="14" rx="3" fill={BAND_FILL} stroke={PRI} strokeWidth="1.8" /><circle cx={sx + 6} cy={sy} r="2" fill={PRI} /></g>
          })}
        </g>
      )}
      <Tag x={P ? 120 : 250} y={P ? 262 : 466} s={19} text="every hour" o={hourO} />
      {hourO > 0.001 && <StoryGlyph kind="stopwatch" x={P ? 120 - 72 : 250 - 80} y={P ? 262 : 466} s={0.9} o={hourO} />}
      {/* b1 */}
      {cliO > 0.001 && (
        <g opacity={cliO} data-obj="cli line">
          <rect x={P ? 24 : 490} y={P ? 334 : 112} width={P ? 430 : 360} height="46" rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <text x={P ? 38 : 504} y={P ? 364 : 142} fontSize={P ? 19 : 20} fontWeight="700" fontFamily={MONO} fill={PRI}>
            <tspan>{typ(cliT + (typoK > 0 ? '0' : ''), cliP).slice(0, cliT.length)}</tspan>
            {typoK > 0 && cliP > 0.98 && <tspan fill={WARN}>0</tspan>}
          </text>
          <StoryGlyph kind="stopwatch" x={P ? 486 : 882} y={P ? 357 : 137} s={1.1} o={swO} />
          {swO > 0.001 && <line x1={P ? 486 : 882} y1={(P ? 357 : 137) + 3} x2={(P ? 486 : 882) + 8 * Math.sin(A.t * 4)} y2={(P ? 357 : 137) + 3 - 8 * Math.cos(A.t * 4)} stroke={WARN} strokeWidth="2.4" strokeLinecap="round" opacity={swO} />}
        </g>
      )}
      <Tag x={P ? 270 : 680} y={P ? 420 : 210} s={20} text="possible outage" warn o={outO} />
      {cfgO > 0.001 && (P
        ? <g>
          <MonoCard x0={24} y0={334} w={236} o={cfgO} lines={cfg('R1').map(t2 => ({ t: t2 }))} />
          <MonoCard x0={280} y0={334} w={236} o={cfgO} lines={cfg('R2').map((t2, i) => ({ t: t2, amber: i === 2 && stopK > 0 ? 'all' : undefined, strike: i === 2 ? stopK : 0 }))} />
        </g>
        : <g>
          <MonoCard x0={482} y0={112} w={210} o={cfgO} lines={cfg('R1').map(t2 => ({ t: t2 }))} />
          <MonoCard x0={708} y0={112} w={210} o={cfgO} lines={cfg('R2').map((t2, i) => ({ t: t2, amber: i === 2 && stopK > 0 ? 'all' : undefined, strike: i === 2 ? stopK : 0 }))} />
        </g>)}
      {/* b2: the person and the prose / the field grid (left lane; phone the top lane area) */}
      {persO > 0.001 && (
        <g opacity={persO}>
          {persHi > 0.01 && <circle cx={P ? 50 : 96} cy={P ? 176 : 206} r="28" fill={WARN} opacity={0.3 * persHi} />}
          <PersonGlyph x={P ? 50 : 96} y={P ? 180 : 210} />
        </g>
      )}
      <MonoCard x0={P ? 90 : 136} y0={P ? 104 : 140} w={P ? 426 : 300} o={proseO} lines={prose.map(l => ({ t: l }))} pitch={28} />
      {gridO > 0.001 && (
        <g opacity={gridO} data-obj="field grid">
          {[['hostname', 'R1'], ['uptime', '3 weeks']].map(([k, v], i) => {
            const gx = P ? 90 : 136, gy = (P ? 120 : 156) + i * 44, gw = P ? 300 : 300
            return (
              <g key={i}>
                <rect x={gx} y={gy} width={gw} height="38" rx="6" fill="var(--surface)" stroke={SEC} strokeWidth="1.8" />
                <line x1={gx + 130} y1={gy} x2={gx + 130} y2={gy + 38} stroke={SEC} strokeWidth="1.6" />
                <Txt x={gx + 14} y={gy + 26} s={19} w={800} anchor="start" fill={SEC}>{k}</Txt>
                <Txt x={gx + 146} y={gy + 26} s={19} w={800} anchor="start">{v}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {/* the actors */}
      {actO > 0.001 && (
        <g opacity={actO} data-obj="actors">
          <line x1={xs[0]} y1={lifeTop} x2={xs[0]} y2={P ? 580 : 470} stroke={SEC} strokeWidth="2" strokeDasharray="6 6" />
          <StoryGlyph kind="gear" x={xs[0]} y={headY} s={1.3} rot={360 * A.p('talk2', 1.2, 0, easeInOut)} />
          <Txt x={P ? xs[0] + 26 : xs[0] - 28} y={headY + 7} s={19} w={800} anchor={P ? 'start' : 'end'}>program</Txt>
          <g opacity={routerO}>
            <line x1={xs[1]} y1={lifeTop} x2={xs[1]} y2={P ? 580 : 470} stroke={SEC} strokeWidth="2" strokeDasharray="6 6" />
            <Dev type="router" x={xs[1]} y={headY} s={0.7} t={t} reduced={R} />
            <Txt x={P ? xs[1] - 30 : xs[1] + 30} y={headY + 7} s={19} w={800} anchor={P ? 'end' : 'start'}>R1</Txt>
          </g>
        </g>
      )}
      <Tag x={P ? 270 : 710} y={P ? headY : headY} s={20} text={restP > 0.5 ? 'REST API' : 'API'} o={apiO} glow={pulse(A.since('rest4'), 0.8)} />
      <Txt x={P ? 270 : 710} y={P ? 262 : 98} s={19} w={700} fill={SEC} o={1 - A.p('rest4', 0.4)}>{typ('application programming interface', A.p('api3', 2.6, 0.9, lin))}</Txt>
      <g opacity={rowFade}>
        <LadderRow xa={xs[0]} xb={xs[1]} y={rowsY[0]} p={r1} label={r1lab > 0.5 ? 'request or change' : 'request'} />
        <LadderRow xa={xs[0]} xb={xs[1]} y={rowsY[1]} p={r2} dir={-1} label="reply" />
      </g>
      <LadderRow xa={xs[0]} xb={xs[1]} y={rowsY[2]} p={r3} label="GET /devices/R1" mono hi={howK} />
      <LadderRow xa={xs[0]} xb={xs[1]} y={rowsY[3]} p={r4} dir={-1} label="200 OK · data" mono hi={P ? 0 : pulse(A.since('json5'), 0.9)} o={P ? 1 - A.p('json5', 0.4) : 1} />
      <LadderRow xa={xs[0]} xb={xs[1]} y={rowsY[4]} p={r5} label="PUT /devices/R1/ntp" mono />
      <LadderRow xa={xs[0]} xb={xs[1]} y={rowsY[5]} p={r6} dir={-1} label="200 OK · done" mono />
      {/* b4 chips: device, policy, the URL (+ lock), POST or PUT */}
      {P
        ? <g>
          <Tag x={150} y={150} s={19} text="device" o={devO * (1 - A.p('json5', 0.4))} />
          <Tag x={390} y={150} s={19} text="policy" o={polO * (1 - A.p('json5', 0.4))} />
          <Tag x={270} y={46} s={19} mono text="https://…/devices/R1" o={urlO} />
          <LockBadge x={270 + mw('https://…/devices/R1', 19) / 2 + 30} y={46} o={lockO} />
          <Tag x={270} y={230} s={19} text="POST or PUT" o={putTag * (1 - A.p('json5', 0.4))} />
        </g>
        : <g>
          {devO > 0.001 && <g opacity={devO}><Dev type="router" x={150} y={200} s={0.6} t={t} reduced={R} /><Txt x={190} y={207} s={19} w={800} anchor="start">device</Txt></g>}
          {polO > 0.001 && <g opacity={polO}><StoryGlyph kind="shield" x={150} y={262} s={1.2} /><Txt x={190} y={269} s={19} w={800} anchor="start">policy</Txt></g>}
          <Tag x={710} y={70} s={20} mono text="https://…/devices/R1" o={urlO} />
          <LockBadge x={710 + mw('https://…/devices/R1', 20) / 2 + 32} y={70} o={lockO} />
          <Tag x={546} y={rowsY[4] - 2} s={19} anchor="end" text="POST or PUT" o={putTag} />
        </g>}
      {/* b5: the JSON card */}
      {jsonO > 0.001 && (
        <g opacity={jsonO} data-obj="json card">
          {!P && <CurveArrow a={[xs[0] - 4, rowsY[3] + 6]} b={[440, jy + 20]} bend={-20} p={A.p('json5', 0.6)} />}
          <rect x={jx} y={jy} width={jw} height={P ? 70 : 76} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
          {[[j1, 0, 'hostname', hostK], [j2, 1, 'ntp_server', ntpK]].map(([line, i, key, k]) => {
            const by = jy + (P ? 28 : 30) + i * 30
            const kx = jx + 20 + (line.indexOf('"' + key) + 0) * fsCh * 0.6
            const kw = (key.length + 2) * fsCh * 0.6
            return (
              <g key={i}>
                {k > 0.01 && <rect x={kx - 3} y={by - 18} width={kw + 6} height="24" rx="5" fill={WARN} opacity={0.4 * clamp(k)} />}
                {pairsK > 0.001 && <rect x={kx - 3} y={by - 18} width={kw + 6} height="24" rx="5" fill="none" stroke={PRI} strokeWidth="1.8" opacity={pairsK} />}
                <Mono x={jx + 20} y={by} text={line} p={A.p('json5', 0.8, 0.3 + i * 0.4, lin)} s={fsCh} />
              </g>
            )
          })}
        </g>
      )}
      {(ctlO > 0.001) && (P
        ? <g>
          <Tag x={24} y={600} s={19} anchor="start" text="controller" o={ctlO} glow={howK} />
          <Tag x={24} y={634} s={19} anchor="start" text="automation tool" o={autoO} glow={howK} />
          <CurveArrow a={[60, 584]} b={[xs[0] - 4, rowsY[5] + 4]} bend={0} p={ctlO} o={0.8} />
        </g>
        : <g>
          <Tag x={540} y={182} s={19} anchor="end" text="controller" o={ctlO} glow={howK} />
          <Tag x={540} y={220} s={19} anchor="end" text="automation tool" o={autoO} glow={howK} />
        </g>)}
      {howO > 0.001 && (P
        ? <CurveArrow a={[200, 600]} b={[200, rowsY[2] + 8]} bend={-30} p={howO} c={WARN} />
        : <CurveArrow a={[470, 240]} b={[xs[0] + 40, rowsY[2] + 6]} bend={-30} p={howO} c={WARN} />)}
    </g>
  )
}

// ====================================================================================================================
// 8 · sdn — software-defined networking (`sdn-layers`, match cut from city)
// ====================================================================================================================
function SdnLayers({ A, P }) {
  const t = A.t, R = A.reduced
  const G = ctrlGeo(P)
  const C = G.ctrl
  // b0
  const ownK = i => pulse(A.since('own0') - i * 0.4, 0.6)
  const polO = A.p('policy0', 0.4) * (1 - A.p('separates1', 0.4))
  const recK = pulse(A.since('records0'), 0.9)
  const hopS = A.since('hop')
  const hopI = Number.isFinite(hopS) && hopS >= 0 ? Math.min(3, Math.floor(hopS / 0.5)) : 0
  const hopK = Number.isFinite(hopS) && hopS >= 0 ? clamp((hopS - hopI * 0.5) / 0.5) : 0
  const personO = A.p('hop', 0.3) * (1 - A.p('separates1', 0.4))
  const py = G.badgeY - G.badgeH / 2 - 34
  const pPos = hopI >= 3 ? [G.devs[3][0], py] : hopAt([G.devs[hopI][0], py], [G.devs[Math.min(3, hopI + 1)][0], py], hopS >= 0 ? (hopI < 3 ? clamp((hopS - hopI * 0.5 - 0.25) / 0.25) : 1) : 0, 26)
  // b1: the control lines lift off, float, merge
  const lift = A.p('separates1', 1.0, 0, easeInOut)
  const central = A.p('central1', 0.8, 0, easeInOut)
  const decK = A.p('decisions1', 0.4) * (1 - central)
  const ctrlO = A.p('central1', 0.4, 0.5)
  const labP = tp(A, 'controller1', 'controller')
  const cluster = A.p('cluster1', 0.8)
  const links = A.p('whole1', 0.8, 0, lin) * (1 - A.p('three3', 0.5))
  const floatY = P ? 430 : 306
  const cityBox = P ? [270, 90] : [480, 90]
  const boxP = central
  const boxO = 0.4 * (1 - A.p('central1', 0.4, 0.6))
  // b2
  const dataK = A.p('data2', 0.4) * (1 - A.p('forwarding2', 0.4, 1))
  const pktO = A.p('forwarding2', 0.3) * (1 - A.p('three3', 0.4))
  const rules = [0, 1, 2, 3].map(i => ({ dev: i, p: A.p('rules2', 0.7, i * 0.3, lin), o: 1 - A.p('three3', 0.4) }))
  // b3
  const layers = A.p('three3', 1.0, 0, lin)
  const names = [tp(A, 'application3', 'application layer'), tp(A, 'control3', 'control layer'), tp(A, 'infrastructure3', 'infrastructure layer')]
  const appHi = A.p('above5', 0.3) * (1 - A.p('below5', 0.4))
  const apps = [{ glyph: 'shield', label: 'security tool', o: A.p('security3', 0.4, 0, backOut), hi: appHi }, { glyph: 'dashboard', label: 'dashboard', o: A.p('dashboard3', 0.4, 0, backOut), hi: appHi }]
  // b4
  const slotsO = A.p('two4', 0.4)
  const north = A.p('northbound4', 0.6), south = A.p('southbound4', 0.7)
  const apiHi = pulse(A.since('drawing5'), 1.2)
  const devHiK = A.p('below5', 0.3) * (1 - A.p('northsouth5', 0.4))
  // b5
  const warnO = P ? A.p('warning5', 0.3) * (1 - A.p('northsouth5', 0.3)) : A.p('warning5', 0.3)
  const nsO = A.p('northsouth5', 0.4)
  const badgeRows = i => ({
    ctrl: { hi: ownK(i) + decK, lift, o: 1 },
    data: { hi: dataK },
    liftTo: [mix(G.devs[i][0], C[0] + (i - 1.5) * 24, central), mix(floatY, C[1], central)],
    liftO: 1 - A.p('central1', 0.3, 0.6),
  })
  const N = G.north
  return (
    <g data-obj="sdn layers">
      {/* the city's lifted "control" box (match cut), absorbed by the controller */}
      {boxO > 0.001 && <CtrlBox x={mix(cityBox[0], C[0], boxP)} y={mix(cityBox[1], C[1], boxP)} w={200} h={56} label="control" dash o={boxO} />}
      <CtrlMap P={P} t={t} reduced={R} badges={1} badgeRows={badgeRows} ctrl={ctrlO} ctrlLabelP={labP} cluster={cluster} links={links}
        rules={rules} layers={layers} layerNames={names} apps={apps} north={north} northSub={tp(A, 'rest4', 'REST / HTTPS')} south={south}
        southSub={tp(A, 'openflow4', 'OpenFlow · NETCONF')} southSub2={tp(A, 'vendors4', "· vendor's own")} apiHi={apiHi}
        devHi={[0, 1, 2, 3].map(() => devHiK)} />
      {/* «two»: the two arrow slots */}
      {slotsO * (1 - north) > 0.001 && <rect x={P ? N.x - 14 : N.x - 14} y={N.y0} width="28" height={N.y1 - N.y0} rx="8" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 4" opacity={slotsO * (1 - north)} />}
      {slotsO * (1 - south) > 0.001 && (P
        ? <rect x={G.south.x - 14} y={G.south.y0} width="28" height={G.south.y1 - G.south.y0} rx="8" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 4" opacity={slotsO * (1 - south)} />
        : <rect x={440} y={C[1] + G.ctrlH / 2 + 4} width="360" height={G.badgeY - G.badgeH / 2 - C[1] - G.ctrlH / 2 - 8} rx="8" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 4" opacity={slotsO * (1 - south)} />)}
      {/* b0: the policy chip and the hopping admin */}
      <Tag x={P ? 270 : 480} y={200} s={20} text="guests ✕ Records" o={polO} glow={recK} />
      {personO > 0.001 && (
        <g opacity={personO}>
          <PersonGlyph x={pPos[0]} y={pPos[1]} />
          {[0, 1, 2, 3].map(i => {
            const k = hopI === i ? pulse(hopK, 0.5) + (i === 3 && hopI === 3 ? 0.6 : 0) : 0
            return k > 0.01 && <line key={i} x1={G.devs[i][0] - 30} y1={G.badgeY - G.badgeH / 2 - 8} x2={G.devs[i][0] + 30} y2={G.badgeY - G.badgeH / 2 - 8} stroke={WARN} strokeWidth="2.4" strokeDasharray="3 4" opacity={clamp(k)} />
          })}
        </g>
      )}
      {/* b2: packets forwarding along the device row */}
      {pktO > 0.001 && [0, 1].map(i => {
        const L = G.devs[3][0] - G.devs[0][0]
        const x = G.devs[0][0] + ((A.t * 110 + i * L / 2) % L)
        return <MiniPkt key={i} x={x} y={G.devs[0][1] + (P ? 34 : 36)} o={pktO} />
      })}
      {/* b4 «recognize» */}
      {P ? <Tag x={270} y={46} s={19} text="recognize the names only" o={lane(A, 'recog4', 3)} /> : <g opacity={A.p('recog4', 0.4)}><Txt x={668} y={262} s={19} w={700} anchor="start" fill={SEC}>recognize the</Txt><Txt x={668} y={285} s={19} w={700} anchor="start" fill={SEC}>names only</Txt></g>}
      {/* b5 */}
      {P
        ? <g>
          <Tag x={270} y={46} s={20} text="!" warn o={warnO} w={44} />
          <Tag x={270} y={46} s={19} text="1.6: north-south traffic" o={nsO} />
          <Txt x={270} y={104} s={30} w={900} fill={WARN} o={nsO}>≠</Txt>
        </g>
        : <g>
          <Tag x={40} y={46} s={20} anchor="start" text="!" warn o={warnO} w={44} />
          <Tag x={920} y={42} s={19} anchor="end" text="1.6: north-south traffic" o={nsO} />
          <Txt x={640} y={53} s={30} w={900} fill={WARN} o={nsO}>≠</Txt>
        </g>}
    </g>
  )
}

// ====================================================================================================================
// 9 · quarantine — one policy, every switch (`sdn-quarantine`)
// ====================================================================================================================
const SW6 = ['HQ1', 'HQ2', 'North1', 'North2', 'South1', 'South2']
function SdnQuarantine({ A, P }) {
  const t = A.t, R = A.reduced
  const G = clinicGeo(P, 'rooms')
  const C = P ? [270, 520] : [680, 110]
  const cBot = P ? [C[0], C[1] - 30] : [C[0], C[1] + 30]
  // a switch's end of its southbound line (right edge)
  const swEnd = n => { const [x, y] = G.sw[n]; return P ? [x, y + 14] : [x + 36, y] }
  const along = (n, k) => { const e = swEnd(n); return [mix(cBot[0], e[0], k), mix(cBot[1], e[1], k)] }
  // b5: the clinics dim to 50% about 1 s into the beat (the CLOSED frame holds first)
  const dimFlow = A.p('#5', 0.6, 1.0)
  const roomsO = 1 - 0.5 * dimFlow
  // b0
  const cardO = A.p('policy0', 0.4) * (1 - A.p('share5', 0.4))
  const row1 = tp(A, 'once0', 'guests ✕ Records')
  const appO = A.p('application0', 0.4) * (1 - A.p('pushes1', 0.4))
  const reqP = A.p('application0', 0.6, 0.3)
  const nbO = tp(A, 'northbound0', 'northbound')
  // b1
  const blink = A.since('works1')
  const servHi = Number.isFinite(blink) && blink > 0 && blink < 1.6 ? 0.5 + 0.5 * Math.sin(blink * 12) : 0
  const affected = ['HQ1', 'HQ2', 'North1', 'South1']
  const affK = A.p('affected1', 0.4) * (1 - A.p('back1', 0.5, 0.8))
  const sbLabel = tp(A, 'southbound1', 'southbound')
  const changeS = A.since('changes1')
  const flick = Number.isFinite(changeS) && changeS > 0 && changeS < 1.4 ? Math.floor(changeS * 8) % 2 : 0
  // which lines show (desktop: all six faint from frame 1; phone: only under a travelling chip)
  const chips = []
  const ticks = []
  affected.forEach((n, i) => chips.push({ n, p: A.p('pushes1', 0.9, i * 0.15, easeInOut) }))
  chips.push({ n: 'North2', p: A.p('again1', 0.6, 0, easeInOut) })
  affected.forEach((n, i) => ticks.push({ n, p: A.p('back1', 0.8, i * 0.1, easeInOut) }))
  SW6.forEach((n, i) => ticks.push({ n, p: A.p('reports3', 0.8, i * 0.08, easeInOut) }))
  chips.push({ n: 'North2', p: A.p('programs3', 0.7, 0, easeInOut) })
  chips.push({ n: 'North1', p: A.p('applies4', 0.6, 0, easeInOut) })
  // b2
  const centralO = P ? lane(A, 'central2', 2.5) : A.p('central2', 0.4) * (1 - A.p('share5', 0.4))
  const titleHi = pulse(A.since('describe2'), 1)
  const rowHi = pulse(A.since('once2'), 0.9)
  const ctrlHi = pulse(A.since('place2'), 1) + servHi * 0.6
  const okO = A.p('everywhere2', 0.4) * (1 - A.p('laptop3', 0.4))
  const okPulse = pulse(A.since('same2'), 0.8)
  // b3–b4 the laptop
  const dockO = A.p('laptop3', 0.5) * (1 - A.p('share5', 0.4))
  const lapO = A.p('laptop3', 0.4)
  const row2 = tp(A, 'quarantine3', P ? 'quarantine …45:e6' : `quarantine ${ALERT_MAC}`, 0, 26)
  const knowP = A.p('knows3', 0.8, 0, easeInOut)
  const knowO = A.p('knows3', 0.2) * (1 - A.p('reports3', 0.4))
  const quarO = A.p('programs3', 0.4, 0.6)
  const move = A.p('plugs4', 1, 0, easeInOut)
  const elseK = A.p('else4', 0.3)
  const n1x = A.p('applies4', 0.4, 0.5)
  const n2x = A.b < 4 ? 0 : quarO * (1 - A.p('there4', 0.4))
  const stampO = A.p('hunt', 0.5)
  const struckO = A.p('hunt', 0.4) * (1 - A.p('share5', 0.4))
  const strike = A.p('hunt', 0.5, 0.3)
  // b5: the shared SDN + SD-WAN list, feature 1 (central policy management) and feature 2 (application aware)
  const featO = A.p('share5', 0.4) * (1 - A.p('flow6', 0.4))
  const featP = typ('1 list: SDN + SD-WAN', tp(A, 'share5', '1 list: SDN + SD-WAN', 0, 26))
  const fourP = typ('· 4 features', tp(A, 'four5', '· 4 features', 0, 20))
  const dotsO = A.p('four5', 0.4)
  const d1 = A.p('first5', 0.4, 0, backOut)
  const c1 = A.p('central5', 0.4)
  const d2 = A.p('second5', 0.4)
  const awP = typ('application aware', tp(A, 'aware5', 'application aware', 0, 30))
  const ctrlO = P ? 1 - A.p('share5', 0.4) + A.p('flow6', 0.4) : 1
  // b6: two app-labelled flows from North; the apps' northbound line; by application; priority / less busy
  const awareO = A.p('flow6', 0.4) * (P ? 1 - A.p('sdwan6', 0.3) : 1)
  const flowO = A.p('flow6', 0.5)
  const apps2 = A.p('apis6', 0.4, 0, backOut)
  const nbLine = A.p('apis6', 0.6, 0.3)
  const treatK = pulse(A.since('treat6'), 1.2)
  const addrO = A.p('address6', 0.4)
  const byAppP = typ('by application', tp(A, 'address6', 'by application', 1.0))
  const prio = A.p('priority6', 0.6)
  const bk = A.p('backups6', 0.6)
  const fwdO = A.p('sdwan6', 0.4)
  const lap = { at: 'North2', toAt: 'North1', move, o: lapO, infected: lapO, quarantined: A.b < 4 ? quarO : n1x }
  // flows (b6): from North's room out to the internet; video = short solid path, backup = longer dashed path
  // (pills are centred on their point; on phones they keep to North's empty header band and left column, off the switches)
  const fStart = P ? [360, 226] : [520, 262], bStart = P ? [86, 264] : [520, 302]
  const out = P ? null : [880, 282]
  const vEnd = P ? [430, 226] : [760, 262], bEnd = P ? [86, 302] : [760, 302]
  const bCtrl = P ? [98, 283] : [640, 470]
  const bAt = k => [(1 - k) * (1 - k) * bStart[0] + 2 * (1 - k) * k * bCtrl[0] + k * k * bEnd[0], (1 - k) * (1 - k) * bStart[1] + 2 * (1 - k) * k * bCtrl[1] + k * k * bEnd[1]]
  const loopK = (key, per, off = 0) => { const s0 = A.since(key); return Number.isFinite(s0) && s0 > 0 ? ((s0 + off) % per) / per : Number.isFinite(s0) ? 0 : ((A.t + off) % per) / per }
  const vK = prio > 0.5 ? loopK('priority6', 2.0) : 0
  const bK = bk > 0.5 ? loopK('backups6', 4.0) : 0
  const vPos = prio > 0.5 ? [mix(fStart[0], vEnd[0], vK), mix(fStart[1], vEnd[1], vK)] : fStart
  const bPos = bk > 0.5 ? bAt(bK) : bStart
  const fwdAt = P ? [270, 46] : [820, 488]
  return (
    <g data-obj="sdn quarantine">
      {/* desktop: the faint southbound lines to all six switches */}
      {!P && SW6.map(n => { const e = swEnd(n); return <line key={n} x1={cBot[0]} y1={cBot[1]} x2={e[0]} y2={e[1]} stroke={n === 'North2' && flick ? WARN : SEC} strokeWidth={n === 'North2' && flick ? 2.6 : 1.4} opacity={(n === 'North2' && flick ? 1 : 0.4) * roomsO} /> })}
      {/* phone: a line only under a travelling chip / tick */}
      {P && [...chips, ...ticks].map((c, i) => { const k = c.p > 0.001 && c.p < 0.999 ? 1 : 0; const e = swEnd(c.n); return k ? <line key={`pl${i}`} x1={cBot[0]} y1={cBot[1]} x2={e[0]} y2={e[1]} stroke={SEC} strokeWidth="1.6" opacity={0.7} /> : null })}
      <ClinicWan P={P} t={t} reduced={R} layout="rooms" o={roomsO}
        rooms={{ HQ: { o: P ? 1 - 0.8 * struckO : 1 } }}
        switches={Object.fromEntries(SW6.map(n => [n, {
          hi: (affected.includes(n) ? affK : 0) + (n === 'North2' ? pulse(A.since('knows3') - 0.6, 0.9) : 0),
          port: n === 'North2' ? { o: quarO, tone: 'neutral', x: n2x } : n === 'North1' ? { o: elseK, tone: 'warn' } : undefined,
        }]))}
        laptop={lap} />
      {/* ✓ on all six switches (b2) */}
      {okO > 0.001 && SW6.map(n => { const [x, y] = G.sw[n]; return <OkMark key={n} x={x - (P ? 44 : 46)} y={y - 2} s={0.8 + 0.25 * okPulse} o={okO * roomsO} /> })}
      {/* travelling rule chips + ✓ ticks */}
      {chips.map((c, i) => (c.p > 0.001 && c.p < 0.999 ? <RuleChip key={`c${i}`} x={along(c.n, c.p)[0]} y={along(c.n, c.p)[1]} s={0.8} /> : null))}
      {ticks.map((c, i) => (c.p > 0.001 && c.p < 0.999 ? <OkMark key={`k${i}`} x={along(c.n, 1 - c.p)[0]} y={along(c.n, 1 - c.p)[1]} s={0.6} /> : null))}
      {/* «knows»: a line from the controller finds North2 */}
      {knowO > 0.001 && (() => { const e = swEnd('North2'); const q = along('North2', knowP); return <g opacity={knowO}><line x1={cBot[0]} y1={cBot[1]} x2={q[0]} y2={q[1]} stroke={PRI} strokeWidth="2.4" />{knowP > 0.98 && <circle cx={e[0]} cy={e[1]} r={14 + 16 * clamp((A.since('knows3') - 0.8) / 0.8)} fill="none" stroke={PRI} strokeWidth="2.4" opacity={1 - clamp((A.since('knows3') - 0.8) / 0.8)} />}</g> })()}
      {!P && quarO > 0.001 && <Lt x={432} y={G.laptopAt.North2[1] + 8} s={19} w={800} anchor="start" o={quarO * (1 - A.p('there4', 0.4)) * roomsO}>quarantined</Lt>}
      {/* the controller (+ the app's request, the labels) */}
      <CtrlBox x={C[0]} y={C[1]} cluster={1} hi={clamp(ctrlHi)} o={clamp(ctrlO)} />
      {!P && <Lt x={800} y={154} s={19} w={800} anchor="start" o={1}>{typ('southbound', sbLabel)}</Lt>}
      {P && <Lt x={384} y={512} s={19} w={800} anchor="start" o={clamp(ctrlO) * (1 - A.p('apis6', 0.3))}>{typ('southbound', sbLabel)}</Lt>}
      {appO > 0.001 && (P
        ? <g opacity={appO}>
          <StoryGlyph kind="dashboard" x={84} y={520} s={1.1} />
          <CurveArrow a={[106, 520]} b={[168, 520]} p={reqP} />
          <Lt x={40} y={482} s={19} w={800} anchor="start">{typ('northbound', nbO)}</Lt>
        </g>
        : <g opacity={appO}>
          <StoryGlyph kind="dashboard" x={C[0]} y={40} s={1.0} />
          <CurveArrow a={[C[0], 56]} b={[C[0], 78]} p={reqP} />
          <Lt x={C[0] + 28} y={66} s={19} w={800} anchor="start">{typ('northbound', nbO)}</Lt>
        </g>)}
      {/* the policy card */}
      <PolicyCard P={P} x={P ? 24 : 470} y={P ? 560 : 330} w={P ? 492 : 450} title="Controller policy" titleHi={titleHi} oneRow={P}
        rows={['guests ✕ Records', P ? 'quarantine …45:e6' : `quarantine ${ALERT_MAC}`]} rowO={[row1, row2]} rowFade={[P ? 1 - A.p('quarantine3', 0.3) : 1, 1]} hi={[rowHi, 0]} o={cardO} />
      {/* the alert dock chip + its stamp */}
      <AlertCard P={P} dock={1} o={dockO} stampO={stampO} />
      {struckO > 0.001 && (
        <g opacity={struckO}>
          {P && <rect x={150} y={118} width={240} height={34} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="1.6" />}
          <Mono x={P ? 270 : 470} y={P ? 141 : 476} text="hunt log: 4 switches checked" s={19} anchor={P ? 'middle' : 'start'} fill={SEC} />
          {(() => { const w = mw('hunt log: 4 switches checked', 19); const x0 = P ? 270 - w / 2 : 470; return <line x1={x0 - 4} y1={(P ? 141 : 476) - 6} x2={x0 - 4 + (w + 8) * strike} y2={(P ? 141 : 476) - 6} stroke={PRI} strokeWidth="2.6" /> })()}
        </g>
      )}
      {/* b2's tag */}
      {P ? <Tag x={270} y={46} s={19} text="central policy management" o={centralO} /> : <Tag x={920} y={46} s={19} anchor="end" text="central policy management" o={centralO} />}
      {/* b5: one list for SDN + SD-WAN; feature 1 and feature 2 */}
      {featO > 0.001 && (() => {
        const [x0, y0, x1] = P ? [24, 474, 516] : [470, 330, 920]
        const H = P ? 168 : 150
        const dx = [0, 1, 2, 3].map(i => x0 + 28 + i * 28)
        return (
          <g opacity={featO} data-obj="feature list">
            <rect x={x0} y={y0} width={x1 - x0} height={H} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            <text x={x0 + 16} y={y0 + 30} fontSize="19" fontWeight="800" fill={PRI}><tspan>{featP}</tspan><tspan fill={SEC}>{fourP ? ' ' + fourP : ''}</tspan></text>
            {dotsO > 0.001 && dx.map((x, i) => (
              <g key={i} opacity={clamp(dotsO * 3 - i * 0.5)}>
                {i === 0 && d1 > 0.001
                  ? <OkMark x={x} y={y0 + 60} s={0.85 + 0.15 * pulse(A.since('first5'), 0.5)} o={clamp(d1)} />
                  : <circle cx={x} cy={y0 + 60} r="9" fill="var(--background)" stroke={i === 1 && d2 > 0.5 ? PRI : SEC} strokeWidth={i === 1 && d2 > 0.5 ? 3 : 2} />}
              </g>
            ))}
            {c1 > 0.001 && <g opacity={c1}><OkMark x={x0 + 28} y={y0 + 96} s={0.75} /><Txt x={x0 + 48} y={y0 + 103} s={19} w={800} anchor="start">central policy management</Txt></g>}
            {awP && <g><circle cx={x0 + 28} cy={y0 + (P ? 134 : 128)} r="9" fill="var(--background)" stroke={PRI} strokeWidth="3" /><Txt x={x0 + 48} y={y0 + (P ? 141 : 135)} s={19} w={800} anchor="start">{awP}</Txt></g>}
          </g>
        )
      })()}
      {P ? <Tag x={270} y={46} s={19} text="2 · application aware" o={awareO} /> : <Tag x={40} y={46} s={19} anchor="start" text="2 · application aware" o={awareO} />}
      {/* b6: the flows */}
      {flowO > 0.001 && (
        <g opacity={flowO} data-obj="flows">
          {out && <Dev type="cloud" x={out[0]} y={out[1]} s={0.5} t={t} reduced={R} />}
          {prio > 0.001 && <line x1={fStart[0]} y1={fStart[1]} x2={mix(fStart[0], vEnd[0], prio)} y2={mix(fStart[1], vEnd[1], prio)} stroke={PRI} strokeWidth="4" strokeLinecap="round" />}
          {bk > 0.001 && <path d={`M ${bStart[0]} ${bStart[1]} Q ${bCtrl[0]} ${bCtrl[1]} ${bEnd[0]} ${bEnd[1]}`} fill="none" stroke={PRI} strokeWidth="2.6" strokeDasharray="8 7" opacity={bk} />}
          <Tag x={P ? 270 : 640} y={P ? 590 : 228} s={19} text={P ? 'video call: priority' : 'priority'} o={prio} />
          <Tag x={P ? 270 : 640} y={P ? 628 : 410} s={19} text={P ? 'backup: less busy path' : 'less busy'} o={bk} />
          {[[vPos, 'video call', 'camera'], [bPos, 'backup', 'disks']].map(([pos, lbl, g], i) => {
            const W = boldW(lbl, 19) + 52
            return (
              <g key={lbl} transform={`translate(${pos[0] - W / 2} ${pos[1]})`} opacity={clamp(flowO * 2 - i * 0.4)}>
                {treatK > 0.01 && <rect x={-6} y={-21} width={W + 12} height={42} rx={21} fill={WARN} opacity={0.32 * treatK} />}
                <rect x={0} y={-16} width={W} height={32} rx={16} fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
                {g === 'camera' ? <StoryGlyph kind="camera" x={22} y={0} s={0.75} /> : <g transform="translate(22 0) scale(0.55)"><Glyph kind="disks" c={PRI} /></g>}
                <Txt x={40} y={7} s={19} w={800} anchor="start">{lbl}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {apps2 > 0.001 && (P
        ? <g>
          {[210, 330].map((x, i) => <g key={i}><line x1={x} y1={478} x2={mix(x, 270, 0.6)} y2={489} stroke={PRI} strokeWidth="2" opacity={nbLine} /><StoryGlyph kind={i ? 'camera' : 'dashboard'} x={x} y={462} s={1.1} o={clamp(apps2)} /></g>)}
          <Lt x={374} y={470} s={19} w={800} anchor="start" o={nbLine}>northbound</Lt>
        </g>
        : <g>
          {[600, 760].map((x, i) => <g key={i}><line x1={x + (i ? -12 : 12)} y1={62} x2={mix(x, 680, 0.55)} y2={79} stroke={PRI} strokeWidth="2" opacity={nbLine} /><StoryGlyph kind={i ? 'camera' : 'dashboard'} x={x} y={46} s={1.1} o={clamp(apps2)} /></g>)}
          <Lt x={800} y={114} s={19} w={800} anchor="start" o={nbLine}>northbound</Lt>
        </g>)}
      <Tag x={P ? 270 : 820} y={P ? 590 : 400} s={19} text="address : port only" o={addrO * (P ? 1 - A.p('priority6', 0.3) : 1)} strike={A.p('address6', 0.5, 0.3)} />
      {byAppP && <Tag x={P ? 270 : 820} y={P ? 628 : 438} s={19} text={byAppP} o={P ? 1 - A.p('priority6', 0.3) : 1} />}
      <Tag x={fwdAt[0]} y={fwdAt[1]} s={19} text="more in SD-WAN →" o={fwdO} />
    </g>
  )
}

// ====================================================================================================================
// 10 · sdn-nav — a navigation app (`sdn-nav`)
// ====================================================================================================================
// the road grid: 3 × 3 blocks; node (i, j) → [x, y]
const navGeo = P => { const [x0, y0, x1, y1] = P ? [44, 80, 496, 420] : [60, 90, 600, 500]; return { box: [x0, y0, x1, y1], at: (i, j) => [x0 + (i * (x1 - x0)) / 3, y0 + (j * (y1 - y0)) / 3] } }
function RoadGrid({ P, o = 1, jam = 0, jamSeg, lit = 0 }) {
  if (o <= 0.001) return null
  const G = navGeo(P)
  const els = []
  for (let k = 0; k < 4; k++) {
    const [ax, ay] = G.at(k, 0), [bx, by] = G.at(k, 3)
    els.push(<line key={`v${k}`} x1={ax} y1={ay} x2={bx} y2={by} stroke={tint('var(--text-secondary)', 30 + 20 * lit)} strokeWidth="14" strokeLinecap="round" />)
    const [cx, cy] = G.at(0, k), [dx, dy] = G.at(3, k)
    els.push(<line key={`h${k}`} x1={cx} y1={cy} x2={dx} y2={dy} stroke={tint('var(--text-secondary)', 30 + 20 * lit)} strokeWidth="14" strokeLinecap="round" />)
  }
  if (jam > 0.001 && jamSeg) {
    const a = G.at(...jamSeg[0]), b = G.at(...jamSeg[1])
    els.push(<line key="jam" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={WARN} strokeWidth="14" strokeLinecap="round" opacity={jam} />)
    for (let q = 0; q < 6; q++) els.push(<circle key={`q${q}`} cx={mix(a[0], b[0], 0.15 + q * 0.14)} cy={a[1]} r="4" fill="var(--background)" opacity={jam} />)
  }
  return <g opacity={o} data-obj="road grid">{els}</g>
}
// a point along a polyline (grid nodes) at k 0..1, and its heading
function routeAt(G, nodes, k) {
  const pts = nodes.map(n => G.at(...n))
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]))
  const L = segs.reduce((a, b) => a + b, 0)
  let d = clamp(k) * L
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) { const u = segs[i] ? clamp(d / segs[i]) : 0; const a = pts[i], b = pts[i + 1]; return { p: [mix(a[0], b[0], u), mix(a[1], b[1], u)], ang: Math.atan2(b[1] - a[1], b[0] - a[0]) } }
    d -= segs[i]
  }
  return { p: pts[pts.length - 1], ang: 0 }
}
function RouteLine({ G, nodes, p = 1, o = 1, c = PRI, dash = '8 6', w = 3 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const pts = nodes.map(n => G.at(...n))
  const end = routeAt(G, nodes, p)
  const L = []
  for (let i = 0; i < pts.length; i++) { L.push(pts[i]); if (i + 1 < pts.length) { const r0 = routeAt(G, nodes.slice(0, i + 2), 1); if (Math.hypot(r0.p[0] - end.p[0], r0.p[1] - end.p[1]) < 1 && false) break } }
  // cut at p
  const out = []
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]))
  let left = segs.reduce((a, b) => a + b, 0) * clamp(p)
  out.push(pts[0])
  for (let i = 0; i < segs.length && left > 0; i++) { const k = Math.min(1, left / segs[i]); out.push([mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)]); left -= segs[i] }
  return <path d={out.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
}
const CAR_ROUTES = [[[0, 1], [2, 1], [2, 3]], [[3, 0], [1, 0], [1, 2], [0, 2]], [[1, 3], [3, 3], [3, 1]]]
const CAR_NEW = [[[0, 1], [1, 1], [1, 2], [2, 2], [2, 3]], [[3, 0], [1, 0], [1, 2], [0, 2]], [[1, 3], [3, 3], [3, 1]]]
const JAM = [[1, 1], [2, 1]]
// the SDN picture: a controller box over three small devices (sdn-nav b5–b6)
function SdnPic({ x, y, o = 1, ctrlHi = 0, rules = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="sdn picture">
      {[-1, 0, 1].map(k => <line key={k} x1={x + k * 30} y1={y - 22} x2={x + k * 70} y2={y + 36} stroke={SEC} strokeWidth="1.8" />)}
      <CtrlBox x={x} y={y - 40} w={150} h={36} fs={19} hi={ctrlHi} />
      {[-1, 0, 1].map(k => <g key={k}><SmallDev x={x + k * 70} y={y + 50} kind={k ? 'switch' : 'router'} /><RuleChip x={x + k * 70 + 22} y={y + 28} s={0.6} o={rules} /></g>)}
    </g>
  )
}
function SdnNav({ A, P }) {
  const R = A.reduced
  const G = navGeo(P)
  // b0–b4 the road grid and cars (fade on «look-alike»)
  const gridO = 1 - A.p('lookalike5', 0.5)
  const carsGo = A.on('picture0') || A.b > 0
  const routeP = A.p('own0', 0.9, 0, lin)
  const newRoutes = A.p('directions1', 0.5)
  const paperO = A.p('drivers0', 0.4) * (1 - A.p('navigation1', 0.4))
  const seeO = A.p('see0', 0.4) * (1 - A.p('navigation1', 0.4))
  const jam = A.p('jam1', 0.4)
  const arrowsP = A.p('directions1', 0.6)
  const carK = i => {
    if (!carsGo) return 0
    const T = A.b === 0 ? A.since('picture0') : A.t + 20
    return ((T * 0.12 + i * 0.31) % 1)
  }
  const signK = A.p('signs4', 0.4, 0, backOut)
  // a car's view circle (r 60), shrunk near the frame so it stays ≥ 26 units inside (the capture lint's objCut)
  const seeR = q => Math.min(60, q[0] - 26, (P ? 540 : 960) - 26 - q[0], q[1] - 26, (P ? 675 : 540) - 26 - q[1])
  // b1 the app panel (desktop a phone outline at (780, 220); phone a landscape outline x 120–420, y 440–560)
  const panelO = A.p('navigation1', 0.5) * (P ? 1 - A.p('controller2', 0.4) : 1) * gridO
  const panel = P ? [120, 440, 420, 560] : [680, 100, 880, 340]
  const roadLit = A.p('road1', 0.5)
  const destP = tp(A, 'destination1', 'To: Records')
  const nbO = (P ? A.p('northbound1', 0.3) : A.p('northbound1', 0.4)) * (1 - A.p('question2', 0.3))
  // b2
  const turnO = A.p('question2', 0.3) * (1 - A.p('no3', 0.3))
  const miniO = A.p('controller2', 0.5) * gridO
  const mini = P ? [270, 542, 460, 156] : [780, 435, 280, 124]
  const dark = A.p('offline2', 0.4) * (1 - A.p('clusters4', 0.4))
  const qO = A.p('stop2', 0.3) * (1 - A.p('no3', 0.3))
  // b3
  const okO = A.p('no3', 0.3) * (1 - A.p('breaks4', 0.4))
  const pktO = A.p('no3', 0.3) * gridO
  const rulesHi = A.p('rules3', 0.4)
  const polP = A.p('change3', 0.9, 0, easeInOut)
  const polO = A.p('change3', 0.2) * (1 - A.p('reroute3', 0.4, 1))
  const rerouteO = pulse(A.since('reroute3'), 1.6)
  const backO = A.p('back3', 0.4) * (1 - A.p('cant4', 0.4))
  const planeK = A.p('plane3', 0.4) * (1 - A.p('breaks4', 0.4))
  const decK = pulse(A.since('deciding3'), 0.9)
  const rightS = A.since('right3')
  // b4
  const neqO = A.p('breaks4', 0.4) * gridO
  const cantO = A.p('cant4', 0.4) * gridO
  const trio = A.p('clusters4', 0.6)
  const my0 = mini[1] - mini[3] / 2
  const devPts = [-0.36, -0.12, 0.12, 0.36].map(f => [mini[0] + f * mini[2], my0 + mini[3] - 30])
  const ctrlPt = [mini[0], my0 + 28]
  // b5 the card
  const cardO = A.p('lookalike5', 0.5, 0.3) * (1 - A.p('day6', 0.5))
  const card = P ? [24, 100, 516, 430] : [140, 120, 820, 420]
  const colX = P ? [147, 393] : [305, 655]
  const nfvO = A.p('nfv5', 0.4)
  const funcO = A.p('functions5', 0.4)
  const softO = A.p('software5', 0.4)
  const cenO = A.p('centralizes5', 0.4)
  const togO = A.p('together5', 0.4)
  // b6
  const picMove = A.p('day6', 0.8, 0, easeInOut)
  const picFrom = P ? [colX[0], 290] : [colX[0], 296]
  const picTo = P ? [270, 300] : [480, 280]
  const picO = A.b < 5 ? 0 : A.b === 5 ? cenO : 1
  const dayO = A.p('day6', 0.4)
  const dayStrike = A.p('day6', 0.5, 0.6)
  const oneO = A.p('day6', 0.4, 1.2)
  const consO = A.p('consistent6', 0.5)
  const placeK = pulse(A.since('place6'), 1) + A.p('place6', 0.3) * 0.3
  const chips6 = [['data6', 'data centers'], ['campus6', 'campus'], ['cloud6', 'cloud (SDN under the hood)']]
  return (
    <g data-obj="sdn nav">
      <RoadGrid P={P} o={gridO} jam={jam} jamSeg={JAM} lit={roadLit} />
      {gridO > 0.001 && (
        <g opacity={gridO}>
          {[0, 1, 2].map(i => {
            const nodes = newRoutes > 0.5 ? CAR_NEW[i] : CAR_ROUTES[i]
            return <RouteLine key={`r${i}`} G={G} nodes={nodes} p={newRoutes > 0.5 ? arrowsP : routeP} o={(newRoutes > 0.5 ? 1 : routeP > 0 ? 1 : 0) * (1 - A.p('question2', 0.4) * 0.6)} c={i === 0 && newRoutes > 0.5 ? 'var(--accent-blue)' : PRI} />
          })}
          {[0, 1, 2].map(i => {
            const nodes = newRoutes > 0.5 ? CAR_NEW[i] : CAR_ROUTES[i]
            const { p, ang } = routeAt(G, nodes, carK(i))
            const flip = Math.cos(ang) < -0.1
            const rot = flip ? 0 : (ang * 180) / Math.PI
            const turnSelf = i === 2 && signK > 0.5
            return (
              <g key={`c${i}`}>
                {seeO > 0.001 && seeR(p) > 18 && <circle cx={p[0]} cy={p[1]} r={seeR(p)} fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 5" opacity={seeO} />}
                <g transform={flip ? `translate(${2 * p[0]} 0) scale(-1 1)` : undefined}><StoryGlyph kind="car" x={p[0]} y={p[1]} s={1.1} rot={turnSelf ? rot + 20 : rot} /></g>
                {paperO > 0.001 && <StoryGlyph kind="paper" x={p[0] + 26} y={p[1] - 24} s={0.28} o={paperO} />}
                {arrowsP > 0.001 && arrowsP < 0.999 && <CurveArrow a={[p[0], p[1] - 46]} b={[p[0], p[1] - 18]} p={arrowsP} c={'var(--accent-blue)'} />}
              </g>
            )
          })}
          {signK > 0.001 && <g transform={`translate(${G.at(3, 3)[0] - 30} ${G.at(3, 3)[1] - 30}) scale(${0.9 * signK})`} opacity={clamp(signK)}><Glyph kind="stop" c={PRI} /></g>}
        </g>
      )}
      {/* the app panel */}
      {panelO > 0.001 && (
        <g opacity={panelO} data-obj="nav app">
          <rect x={panel[0]} y={panel[1]} width={panel[2] - panel[0]} height={panel[3] - panel[1]} rx="22" fill="var(--surface)" stroke={PRI} strokeWidth="2.6" />
          {(() => {
            const [px0, py0, px1, py1] = P ? [136, 456, 290, 544] : [700, 160, 860, 300]
            const els = []
            for (let k = 0; k < 4; k++) {
              const x = mix(px0, px1, k / 3), y = mix(py0, py1, k / 3)
              els.push(<line key={`a${k}`} x1={x} y1={py0} x2={x} y2={py1} stroke={roadLit > 0.5 ? PRI : SEC} strokeWidth="3" opacity={0.4 + 0.6 * roadLit} />)
              els.push(<line key={`b${k}`} x1={px0} y1={y} x2={px1} y2={y} stroke={roadLit > 0.5 ? PRI : SEC} strokeWidth="3" opacity={0.4 + 0.6 * roadLit} />)
            }
            if (jam > 0.001) els.push(<line key="j" x1={mix(px0, px1, 1 / 3)} y1={mix(py0, py1, 1 / 3)} x2={mix(px0, px1, 2 / 3)} y2={mix(py0, py1, 1 / 3)} stroke={WARN} strokeWidth="5" opacity={jam} />)
            return els
          })()}
          {destP > 0.001 && (P
            ? <Txt x={302} y={507} s={19} w={800} anchor="start">{typ('To: Records', destP)}</Txt>
            : <Txt x={780} y={136} s={19} w={800}>{typ('To: Records', destP)}</Txt>)}
        </g>
      )}
      {P ? <Tag x={270} y={46} s={19} text="app = application · northbound API" o={nbO} /> : <Tag x={920} y={48} s={19} anchor="end" text="app = application · northbound API" o={nbO} />}
      {P ? <Tag x={270} y={46} s={19} text="your turn" o={turnO} /> : <Tag x={920} y={48} s={19} anchor="end" text="your turn" o={turnO} />}
      {/* the controller mini */}
      {miniO > 0.001 && (
        <g opacity={miniO}>
          <CtrlMini x={mini[0]} y={mini[1]} w={mini[2]} h={mini[3]} dark={dark} trio={trio} ctrlHi={planeK * 0.8 + decK} devHi={planeK} rules={1} />
          {rulesHi > 0.001 && devPts.map(([x, y], i) => <rect key={i} x={x + 16 - 13} y={y - 18 - 10} width="26" height="20" rx="5" fill={WARN} opacity={0.35 * rulesHi * (1 - A.p('breaks4', 0.4))} />)}
          {qO > 0.001 && <Tag x={mini[0]} y={devPts[0][1] - 32} s={22} text="?" o={qO} w={44} />}
          {okO > 0.001 && <OkMark x={mini[0]} y={devPts[0][1] - 32} o={okO} />}
          {pktO > 0.001 && [0, 1].map(i => {
            const L = devPts[3][0] - devPts[0][0]
            const x = devPts[0][0] + ((A.t * 70 + i * L / 2) % L)
            return <rect key={i} x={x - 8} y={devPts[0][1] + 16} width="16" height="11" rx="3" fill={tint('var(--accent-blue)', 30)} stroke="var(--accent-blue)" strokeWidth="1.8" opacity={pktO} />
          })}
          {polO > 0.001 && (() => {
            const y = mix(P ? 440 : 352, ctrlPt[1] - 24, polP)
            return <g opacity={polO}><RuleChip x={ctrlPt[0] - 90} y={y} />{polP > 0.98 && <XBadge x={ctrlPt[0] - 64} y={y} s={0.55} tone="neutral" />}</g>
          })()}
          {rerouteO > 0.01 && <CurveArrow a={[devPts[0][0], devPts[0][1] + 18]} b={[devPts[2][0], devPts[2][1] + 18]} bend={-22} dash="6 5" o={rerouteO} c={SEC} />}
          {Number.isFinite(rightS) && rightS >= 0 && devPts.map(([x, y], i) => <Burst key={i} x={x} y={y} s={rightS} r={14} reduced={R} />)}
          {cantO > 0.001 && (P ? <Tag x={270} y={46} s={19} text="no new decisions" o={cantO * (1 - trio)} /> : <Tag x={780} y={356} s={19} text="no new decisions" o={cantO * (1 - trio)} />)}
        </g>
      )}
      {(() => {
        const o = A.p('brain3', 0.4) * (1 - A.p('breaks4', 0.4))
        if (o <= 0.001) return null
        return <Tag x={P ? 420 : 780} y={P ? 492 : 352} s={19} text="the brain?" dash tcol={SEC} o={o} strike={A.p('deciding3', 0.5)} />
      })()}
      {P ? <Tag x={270} y={46} s={19} text="when it's back: changes resume" dash o={backO} /> : <Tag x={920} y={48} s={19} anchor="end" text="when it's back: changes resume" dash o={backO} />}
      {neqO > 0.001 && <Txt x={P ? 270 : 620} y={P ? 452 : 446} s={P ? 30 : 34} w={900} fill={WARN} o={neqO}>≠</Txt>}
      {/* b5 the card */}
      {cardO > 0.001 && (
        <g opacity={cardO} data-obj="sdn nfv card">
          {/* two separate boxes (SDN | NFV) with ≠ between them: NFV is not part of SDN */}
          {(() => { const mid = (card[0] + card[2]) / 2, bh = card[3] - card[1] - 52; return (
            <g>
              <rect x={card[0]} y={card[1]} width={mid - 22 - card[0]} height={bh} rx="14" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
              <rect x={mid + 22} y={card[1]} width={card[2] - mid - 22} height={bh} rx="14" fill="var(--surface)" stroke={nfvO > 0.5 && A.p('centralizes5', 0.4) < 0.5 ? PRI : SEC} strokeWidth={nfvO > 0.5 && A.p('centralizes5', 0.4) < 0.5 ? 2.8 : 2} />
              <Txt x={mid} y={card[1] + bh / 2 + 10} s={30} w={900} fill={WARN}>≠</Txt>
            </g>
          ) })()}
          <Txt x={colX[0]} y={card[1] + 40} s={24} w={900}>SDN</Txt>
          <Txt x={colX[1]} y={card[1] + 40} s={24} w={900}>NFV</Txt>
          <Tag x={colX[1]} y={card[1] + 76} s={19} text={typ('from ch 1.3', tp(A, 'nfv5', 'from ch 1.3', 0.9))} w={tagW('from ch 1.3', 19) * 1.08} dash o={A.p('nfv5', 0.4, 0.9) * (1 - A.p('functions5', 0.4))} />
          {funcO > 0.001 && (
            <g opacity={funcO}>
              <Dev type="server" x={colX[1] - (P ? 86 : 96)} y={card[1] + 150} s={0.9} />
              {[['firewall', 0], ['router', 1]].map(([lbl, k]) => {
                const bx = colX[1] - (P ? 58 : 62)
                return (
                  <g key={lbl}>
                    <rect x={bx} y={card[1] + 112 + k * 46} width={P ? 154 : 170} height="38" rx="7" fill={BAND_FILL} stroke={SEC} strokeWidth="1.8" />
                    <Txt x={bx + 10} y={card[1] + 138 + k * 46} s={19} w={900} anchor="start" fill={SEC}>VM</Txt>
                    <Txt x={bx + 48} y={card[1] + 138 + k * 46} s={19} w={800} anchor="start">{lbl}</Txt>
                  </g>
                )
              })}
            </g>
          )}
          <Txt x={colX[1]} y={card[1] + 230} s={20} w={800} o={softO}>as software</Txt>
          <Txt x={colX[0]} y={card[1] + 230} s={20} w={800} o={cenO}>central decisions</Txt>
          <Tag x={(card[0] + card[2]) / 2} y={card[3] - 26} s={19} text="+ often together" o={togO} />
          {togO > 0.001 && <path d={`M ${colX[0]} ${card[3] - 52} L ${colX[0]} ${card[3] - 26} L ${(card[0] + card[2]) / 2 - 90} ${card[3] - 26} M ${colX[1]} ${card[3] - 52} L ${colX[1]} ${card[3] - 26} L ${(card[0] + card[2]) / 2 + 90} ${card[3] - 26}`} fill="none" stroke={SEC} strokeWidth="1.8" opacity={togO} />}
        </g>
      )}
      <SdnPic x={mix(picFrom[0], picTo[0], picMove)} y={mix(picFrom[1] - 34, picTo[1], picMove)} o={picO} ctrlHi={placeK} rules={consO} />
      {/* b6 */}
      {dayO > 0.001 && (P
        ? <g><Tag x={270} y={150} s={19} text="1 day of logins" o={dayO} strike={dayStrike} /><Tag x={270} y={196} s={20} text="1 change" o={oneO} /></g>
        : <g><Tag x={380} y={130} s={20} text="1 day of logins" o={dayO} strike={dayStrike} /><Tag x={600} y={130} s={20} text="→ 1 change" o={oneO} /></g>)}
      {chips6.map(([k, text], i) => {
        const o = A.p(k, 0.4, 0, backOut)
        if (o <= 0.001) return null
        if (P) return <Tag key={k} x={270} y={470 + i * 50} s={19} text={text} o={clamp(o)} />
        const ws = chips6.map(c => tagW(c[1], 19) * 1.08)
        const total = ws.reduce((a, b) => a + b, 0) + 24
        const x0 = 480 - total / 2 + ws.slice(0, i).reduce((a, b) => a + b + 12, 0)
        return <Tag key={k} x={x0} y={470} s={19} anchor="start" text={text} o={clamp(o)} w={ws[i]} />
      })}
      {/* desktop: three scene tiles (data center / campus / cloud) above the chips, lit on their words */}
      {!P && A.b >= 6 && chips6.map(([k], i) => {
        const ws = chips6.map(c => tagW(c[1], 19) * 1.08)
        const total = ws.reduce((a, b) => a + b, 0) + 24
        const cx = 480 - total / 2 + ws.slice(0, i).reduce((a, b) => a + b + 12, 0) + ws[i] / 2
        const lit = A.p(k, 0.4)
        const o = A.p('day6', 0.5, 1)
        return (
          <g key={`tile${k}`} opacity={o * (0.4 + 0.6 * lit)}>
            {pulse(A.since(k), 0.9) > 0.01 && <rect x={cx - 60} y={338} width="120" height="84" rx="12" fill={WARN} opacity={0.3 * pulse(A.since(k), 0.9)} />}
            <rect x={cx - 54} y={344} width="108" height="72" rx="10" fill="var(--surface)" stroke={lit > 0.5 ? PRI : SEC} strokeWidth={lit > 0.5 ? 2.6 : 1.8} />
            {i === 0 && <g transform={`translate(${cx} 380) scale(0.9)`}><Glyph kind="rack" c={PRI} /></g>}
            {i === 1 && <g>{[-26, 0, 26].map(dx => <StoryGlyph key={dx} kind="house" x={cx + dx} y={382} s={1.1} />)}</g>}
            {i === 2 && <Dev type="cloud" x={cx} y={384} s={0.6} />}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// 11 · iac — infrastructure as code (`iac-files`)
// ====================================================================================================================
// FileCard: a page outline with a folded corner, a title (typed by titleP) and mono 19 lines [{ t, p, amber, o, hi, strike }]
function FileCard({ x0, y0, w, h, title, titleP = 1, lines = [], o = 1, hi = 0, dim = 0, pitch = 30, titleFill = PRI }) {
  if (o <= 0.001) return null
  const f = 18
  return (
    <g opacity={o * (1 - 0.6 * clamp(dim))} data-obj="file card">
      {hi > 0.001 && <rect x={x0 - 7} y={y0 - 7} width={w + 14} height={h + 14} rx="14" fill={WARN} opacity={0.28 * clamp(hi)} />}
      <path d={`M ${x0} ${y0} L ${x0 + w - f} ${y0} L ${x0 + w} ${y0 + f} L ${x0 + w} ${y0 + h} L ${x0} ${y0 + h} Z`} fill="var(--surface)" stroke={SEC} strokeWidth="2.2" strokeLinejoin="round" />
      <path d={`M ${x0 + w - f} ${y0} L ${x0 + w - f} ${y0 + f} L ${x0 + w} ${y0 + f}`} fill="none" stroke={SEC} strokeWidth="1.8" />
      {title && titleP > 0.001 && <Txt x={x0 + 16} y={y0 + 28} s={20} w={800} anchor="start" fill={titleFill}>{typ(title, titleP)}</Txt>}
      {lines.map((l, i) => {
        const lo = dflt(l.o)
        if (lo <= 0.001 || dflt(l.p) <= 0.001) return null
        const by = y0 + (title ? 64 : 34) + i * pitch
        return (
          <g key={i} opacity={lo}>
            {dflt(l.hi, 0) > 0.001 && <rect x={x0 + 8} y={by - 20} width={w - 16} height="28" rx="6" fill={WARN} opacity={0.32 * clamp(l.hi)} />}
            {l.amber
              ? <text x={x0 + 16} y={by} fontSize="19" fontWeight="700" fontFamily={MONO} fill={PRI}><tspan>{l.t.slice(0, l.amber[0])}</tspan><tspan fill={WARN}>{typ(l.t.slice(l.amber[0]), dflt(l.p))}</tspan></text>
              : <Mono x={x0 + 16} y={by} text={l.t} p={dflt(l.p)} s={19} />}
            {dflt(l.strike, 0) > 0.001 && <line x1={x0 + 14} y1={by - 6} x2={x0 + 14 + (mw(l.t, 19) + 4) * clamp(l.strike)} y2={by - 6} stroke={PRI} strokeWidth="2.6" />}
          </g>
        )
      })}
    </g>
  )
}
function IacFiles({ A, P }) {
  const t = A.t, R = A.reduced
  const rts = P ? [[110, 470], [270, 470], [430, 470]] : [[860, 150], [860, 270], [860, 390]]
  const names = ['HQ', 'North', 'South']
  const rtO = 0.4 + 0.6 * A.p('applies0', 0.5)
  const rtPulse = pulse(A.since('router3'), 0.9)
  // b2: the declarative card names switches, so two switches take HQ's and North's slots until b3's playbook
  const swO = A.p('declarative2', 0.5) * (1 - A.p('playbook3', 0.5))
  // b0 (round 1): the quick check before IaC
  const qcO = A.p('check0', 0.4) * (1 - A.p('typing0', 0.4))
  const qcCtl = A.p('ctl0', 0.4) * (1 - A.p('typing0', 0.4))
  const qcWork = A.p('working0', 0.4) * (1 - A.p('typing0', 0.4))
  const iacP = A.on('iac0') ? 1 : 0
  const cliX = A.p('typing0', 0.4) * (1 - A.p('two2', 0.4))
  const tagO = P ? lane(A, 'infrastructure0', 3.6) : A.p('infrastructure0', 0.4) * (1 - A.p('two2', 0.4))
  const penO = A.p('describe0', 0.4) * (1 - A.p('text0', 0.4, 1.2))
  const fileO = A.p('text0', 0.4) * (1 - A.p('two2', 0.4))
  const file = P ? [24, 90, 492, 150] : [100, 110, 380, 190]
  const l1 = tp(A, 'text0', 'router: HQ', 0.2), l2 = tp(A, 'text0', 'ntp: 192.168.10.10', 0.6), l3 = tp(A, 'text0', 'banner: …', 1.2)
  const gearAt = A.p('two2', 0.6, 0, easeInOut)
  const gear = P ? [270, 390] : [mix(640, 760, gearAt), 270]
  const gearO = A.p('tool0', 0.4)
  const gearSpin = A.p('tool0', 1, 0, easeInOut) + A.p('run1', 1, 0, easeInOut) + A.p('works2', 1.2, 0, easeInOut) + A.p('finishes3', 1, 0, easeInOut) + A.p('again3', 1, 0, easeInOut)
  const arrowK = Math.max(A.p('applies0', 0.6) * (1 - A.p('record1', 0.3)), pulse(A.since('run1'), 1.4), pulse(A.since('works2'), 1.6), pulse(A.since('again3'), 1.2), pulse(A.since('finishes3') + 1.2, 1.4))
  // b1
  const recP = tp(A, 'record1', 'intended state')
  const chg = A.p('chg', 0.2)
  const chgP = tp(A, 'chg', 'new', 0.15)
  const runK = pulse(A.since('run1'), 1)
  const insteadO = A.p('instead1', 0.4) * (1 - A.p('two2', 0.4))
  // b2: two cards
  const two = A.p('two2', 0.5)
  const cardsO = two * (1 - A.p('playbook3', 0.4))
  const L = P ? [24, 90, 492, 128] : [60, 120, 300, 156]
  const Rr = P ? [24, 236, 492, 128] : [390, 120, 310, 156]
  const leanDim = A.p('lean3', 0.5)
  const propHi = A.p('property3', 0.4) * (1 - A.p('playbook3', 0.3))
  // b3–b4 the playbook
  const pbO = A.p('playbook3', 0.4, 0.3)
  const pb = P ? [24, 90, 492, 110] : [100, 120, 380, 110]
  const taskP = tp(A, 'tasks3', 'set NTP server')
  const turnO = A.p('question3', 0.3) * (1 - A.p('nothing4', 0.3))
  const cntO = A.p('finishes3', 0.4) * (1 - A.p('ansible6', 0.4))
  // the run counter: run 1 ✓ → run 2 … → (b4 «says») run 2 · changed: 0 → (b5 «ten») flips to run 10 · changed: 0
  const s10 = A.since('ten5')
  const runN = Number.isFinite(s10) && s10 >= 0 ? Math.min(10, 2 + Math.floor(s10 / 0.22)) : A.b > 5 ? 10 : 2
  const cntText = A.b < 3 || !A.on('again3') && A.b === 3 ? 'run 1 ✓' : A.on('says4') || A.b > 4 ? `run ${runN} · changed: 0` : 'run 2 …'
  const okO = A.p('finishes3', 0.3, 0.3) * (1 - A.p('again3', 0.3))
  const qO = A.p('second3', 0.3) * (1 - A.p('matches4', 0.3))
  const ok2O = A.p('matches4', 0.4) * (1 - A.p('ansible6', 0.4))
  const matchK = A.p('matches4', 0.3) * (1 - A.p('says4', 0.4))
  const stateO = A.p('state4', 0.4) * (1 - A.p('ansible6', 0.4))
  // b4: the keystroke picture: ghost lines above the gear, struck on «state»
  const ghostO = A.p('pictured4', 0.5) * (1 - 0.7 * A.p('state4', 0.5, 0.6)) * (1 - A.p('idempotent5', 0.4))
  const ghostX = A.p('state4', 0.6)
  // b5: idempotent, no duplicates, no needless changes, end state
  const endK = pulse(A.since('end5'), 1.2)
  const idemO = A.p('idempotent5', 0.4, 0, backOut) * (1 - A.p('ansible6', 0.4))
  const dupO = A.p('duplicates5', 0.4, 0, backOut) * (1 - A.p('ansible6', 0.4))
  const need = A.p('needless5', 0.4, 0, backOut) * (1 - A.p('ansible6', 0.4))
  const endO = A.p('end5', 0.4, 0, backOut) * (1 - A.p('ansible6', 0.4))
  // b6
  const ansO = A.p('ansible6', 0.4, 0.3)
  const sshO = A.p('ssh6', 0.5)
  const terO = A.p('terraform6', 0.4)
  const ideas = A.p('ideas6', 0.4)
  const settle = 1 - 0.4 * ideas
  const stateTag = 'a state, not keystrokes'
  return (
    <g data-obj="iac files">
      {/* the routers */}
      {rts.map(([x, y], i) => (
        <g key={i} opacity={rtO * (i < 2 ? 1 - swO : 1 - 0.65 * swO)}>
          <Dev type="router" x={x} y={y} s={0.8} t={t} reduced={R} hi={rtPulse + matchK} />
          <Txt x={x} y={y + 40} s={P ? 19 : 20} w={800}>{names[i]}</Txt>
          <OkMark x={x + (P ? 26 : -34)} y={y - 20} o={Math.max(okO, ok2O)} s={1 + 0.3 * pulse(A.since('nothing4'), 0.6)} />
          {qO > 0.001 && <Tag x={x + (P ? 26 : -34)} y={y - 22} s={19} text="?" w={30} o={qO} />}
        </g>
      ))}
      {/* b2: SW1, SW2 in HQ's and North's slots */}
      {swO > 0.001 && [0, 1].map(i => (
        <g key={`sw${i}`} opacity={swO}>
          <Dev type="switch" x={rts[i][0]} y={rts[i][1]} s={0.6} t={t} reduced={R} />
          <Txt x={rts[i][0]} y={rts[i][1] + 40} s={P ? 19 : 20} w={800}>{`SW${i + 1}`}</Txt>
        </g>
      ))}
      {/* the gear (the tool) and its arrows */}
      {gearO > 0.001 && (
        <g opacity={gearO}>
          {arrowK > 0.01 && rts.map(([x, y], i) => (swO > 0.5 && i === 2) ? null : <CurveArrow key={i} a={[gear[0] + (P ? (i - 1) * 16 : 22), gear[1] + (P ? 22 : (i - 1) * 14)]} b={[x - (P ? 0 : 34), y - (P ? 28 : 0)]} p={clamp(arrowK * 1.4)} o={clamp(arrowK * 1.6)} />)}
          {runK > 0.01 && <circle cx={gear[0]} cy={gear[1]} r={26 + 8 * runK} fill={WARN} opacity={0.35 * runK} />}
          <StoryGlyph kind="gear" x={gear[0]} y={gear[1]} s={1.5} rot={120 * gearSpin} />
          {runK > 0.01 && <path d={`M ${gear[0] + 24} ${gear[1] - 30} L ${gear[0] + 36} ${gear[1] - 23} L ${gear[0] + 24} ${gear[1] - 16} Z`} fill={PRI} opacity={clamp(runK * 2)} />}
        </g>
      )}
      {/* b0 */}
      {cliX > 0.001 && <g opacity={cliX}><StoryGlyph kind="prompt" x={P ? 40 : 60} y={P ? 46 : 52} s={1} /><XBadge x={(P ? 40 : 60) + 20} y={(P ? 46 : 52) + 12} s={0.5} tone="neutral" /></g>}
      {P ? <Tag x={270} y={46} s={19} text={iacP ? 'infrastructure as code (IaC)' : 'infrastructure as code'} o={tagO} /> : <Tag x={290} y={70} s={20} text={iacP ? 'infrastructure as code (IaC)' : 'infrastructure as code'} o={tagO} />}
      {/* b0 quick check: a pill, the controller decides, the devices keep forwarding */}
      {qcO > 0.001 && (P ? <Tag x={270} y={46} s={19} text="quick check" o={qcO} /> : <Tag x={480} y={110} s={20} text="quick check" o={qcO} />)}
      {qcCtl > 0.001 && <g opacity={qcCtl}><CtrlBox x={P ? 270 : 480} y={P ? 180 : 210} w={150} h={36} fs={19} /><Txt x={P ? 270 : 480} y={P ? 226 : 256} s={19} w={800} fill={SEC}>decides</Txt></g>}
      {qcWork > 0.001 && (
        <g opacity={qcWork}>
          {[-1, 0, 1].map(k => <SmallDev key={k} x={(P ? 270 : 480) + k * 70} y={P ? 280 : 316} kind={k ? 'switch' : 'router'} />)}
          <Tag x={P ? 270 : 480} y={P ? 326 : 362} s={19} text="keep forwarding ✓" />
        </g>
      )}
      {penO > 0.001 && <StoryGlyph kind="pencil" x={file[0] + file[2] - 30} y={file[1] - 6} s={1.1} o={penO} rot={8 * Math.sin(A.t * 6)} />}
      <FileCard x0={file[0]} y0={file[1]} w={file[2]} h={file[3]} title="intended state" titleP={recP} o={fileO}
        lines={[{ t: 'router: HQ', p: l1 }, chg > 0 ? { t: 'ntp: new', p: chgP, amber: [5, 8] } : { t: 'ntp: 192.168.10.10', p: l2 }, { t: 'banner: …', p: l3 }]} />
      {insteadO > 0.001 && (
        <g opacity={insteadO}>
          <PersonGlyph x={P ? 238 : 740} y={P ? 572 : 410} />
          <StoryGlyph kind="prompt" x={P ? 288 : 790} y={P ? 576 : 414} s={1} />
          <XBadge x={P ? 316 : 818} y={P ? 562 : 400} s={0.6} tone="neutral" />
        </g>
      )}
      {/* b2 two styles */}
      <FileCard x0={L[0]} y0={L[1]} w={L[2]} h={L[3]} title="imperative" titleP={tp(A, 'imperative2', 'imperative')} o={cardsO} dim={leanDim} pitch={P ? 26 : 30}
        lines={[{ t: '1 log in', p: tp(A, 'steps2', '1 log in') }, { t: '2 configure terminal', p: tp(A, 'mode2', '2 configure terminal') }, { t: '3 vlan 20', p: tp(A, 'twenty2', '3 vlan 20') }]} />
      <FileCard x0={Rr[0]} y0={Rr[1]} w={Rr[2]} h={Rr[3]} title="declarative" titleP={tp(A, 'declarative2', 'declarative')} o={cardsO * A.p('declarative2', 0.3)} hi={propHi} pitch={P ? 26 : 30}
        lines={[{ t: "VLAN 20 'Exam'", p: tp(A, 'state2', "VLAN 20 'Exam'") }, { t: 'exists on: SW1, SW2', p: tp(A, 'state2', 'exists on: SW1, SW2', 1.4), hi: pulse(A.since('switches2'), 1) }]} />
      {/* b3–b4 the playbook */}
      <FileCard x0={pb[0]} y0={pb[1]} w={pb[2]} h={pb[3]} title="playbook" o={pbO * (1 - 0.4 * ideas)}
        lines={[{ t: 'set NTP server', p: taskP, hi: endK }]} />
      {P ? <Tag x={270} y={46} s={19} text="your turn" o={turnO} /> : <Tag x={920} y={48} s={19} anchor="end" text="your turn" o={turnO} />}
      {P
        ? <Tag x={270} y={46} s={19} text={stateTag} o={stateO} glow={endK} />
        : <Tag x={290} y={262} s={19} text={stateTag} o={stateO} glow={endK} />}
      {(() => { const s0 = A.since('instinct5'); return Number.isFinite(s0) && s0 >= 0 ? <Burst x={P ? 270 : 290} y={P ? 46 : 262} s={s0} r={30} reduced={R} /> : null })()}
      <Tag x={P ? 270 : 290} y={P ? 240 : 330} s={22} text="idempotent" o={clamp(idemO)} />
      {cntO > 0.001 && <Tag x={P ? 270 : 440} y={P ? 600 : 486} s={20} text={cntText} o={cntO} />}
      {/* b4: the keystroke picture (ghost lines above the gear), struck on «state» */}
      {ghostO > 0.001 && (() => {
        const gx = P ? 270 : 736, gy = P ? [272, 296, 320] : [180, 204, 228]
        return (
          <g opacity={ghostO}>
            <Tag x={gx} y={P ? 240 : 146} s={19} text="(added again?)" dash />
            {gy.map((y, i) => <g key={i}><Mono x={gx} y={y} text="ntp server …" s={19} anchor="middle" fill={PRI} o={0.7} />{ghostX > 0.001 && <line x1={gx - 72} y1={y - 6} x2={gx - 72 + 144 * ghostX} y2={y - 6} stroke={PRI} strokeWidth="2.6" />}</g>)}
          </g>
        )
      })()}
      {/* b5: no duplicates / no needless changes / end state */}
      {P
        ? <g>
          <Tag x={150} y={556} s={19} text="no duplicates" o={clamp(dupO)} />
          <Tag x={372} y={556} s={19} text="no needless changes" o={clamp(need)} />
          <Tag x={270} y={292} s={20} text="end state ✓" o={clamp(endO)} glow={endK} />
        </g>
        : <g>
          <Tag x={690} y={418} s={19} text="no duplicates" o={clamp(dupO)} />
          <Tag x={690} y={456} s={19} text="no needless changes" o={clamp(need)} />
          <Tag x={290} y={398} s={20} text="end state ✓" o={clamp(endO)} glow={endK} />
        </g>}
      {/* b5 the tools */}
      <Tag x={P ? 270 : 290} y={P ? 560 : 380} s={19} text="Ansible: SSH / APIs · nothing installed" o={ansO * settle} />
      {sshO > 0.001 && (
        <g opacity={sshO * settle}>
          {P
            ? <CurveArrow a={[270, 542]} b={[rts[1][0], rts[1][1] + 46]} p={sshO} />
            : <CurveArrow a={[500, 380]} b={[rts[2][0] - 34, rts[2][1]]} bend={-20} p={sshO} />}
          <Lt x={P ? 306 : 680} y={P ? 532 : 372} s={19} w={800} anchor="start">SSH</Lt>
        </g>
      )}
      <Tag x={P ? 270 : 290} y={P ? 600 : 420} s={19} text="Terraform: cloud resources" o={terO * settle} />
      {P ? <Tag x={270} y={46} s={19} text="ideas, not tools" o={ideas} /> : <Tag x={290} y={470} s={20} text="ideas, not tools" o={ideas} />}
    </g>
  )
}

// ====================================================================================================================
// Tracker4 — the automation features' tracker (playbook, drift, upgrades). The shared FeatureTracker fills a slot's text
// and its ✓ together (`fill`); the plan types the slot's pill on its name and pops the ✓ later (playbook b0 → b5, drift
// b3 → b4, upgrades b0 → b4, b4 → b6), so this local copy of its 'line' / phone 'dots' look takes the two apart:
// typed[i] (the pill text) and done[i] (the dot's ✓). Desktop: dots + the current pill end-anchored at (920, 46). Phone: the
// dots centred in the top lane (× laneO) and the pill at (270, 86) while pPillO > 0.
// ====================================================================================================================
const AUTO_SLOTS = ['Playbooks · templates · tasks', 'Configuration drift · compliance', 'Upgrades', 'Dynamic inventories']
function Tracker4({ P, slots = AUTO_SLOTS, typed = [], done = [], dotO = [], pulseI = -1, pulseK = 0, pPillO = 0, laneO = 1, o = 1 }) {
  if (o <= 0.001) return null
  const N = slots.length
  let cur = -1
  for (let i = 0; i < N; i++) if (dflt(typed[i], 0) > 0.001) cur = i
  const text = cur >= 0 ? typ(slots[cur], typed[cur]) : `${N} features`
  const dot = (x, i) => {
    const d = clamp(dflt(done[i], 0))
    const hi = i === pulseI ? pulseK : 0
    return (
      <g key={i} opacity={dflt(dotO[i], 1)}>
        {hi > 0.001 && <circle cx={x} cy={46} r="15" fill={WARN} opacity={0.35 * hi} />}
        {d > 0.001
          ? <g transform={`translate(${x} 46) scale(${1 + 0.25 * Math.sin(Math.PI * clamp(d * 1.4))})`}><circle r="9" fill={OK} stroke="var(--background)" strokeWidth="1.5" /><path d="M -4 0 L -1 3.4 L 4.5 -3.4" fill="none" stroke="var(--background)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></g>
          : <circle cx={x} cy={46} r="8" fill="var(--background)" stroke={i === cur ? PRI : SEC} strokeWidth="2" />}
      </g>
    )
  }
  // the pill hugs its text (text centred), so it never reads as text pushed to one end
  const pw = textW(text, 19) * 1.04 + 28
  if (!P) {
    const px = 920 - pw
    return (
      <g opacity={o} data-obj="feature tracker">
        {Array.from({ length: N }, (_, i) => dot(px - 23 - (N - 1 - i) * 26, i))}
        <rect x={px} y={32} width={pw} height="28" rx="14" fill="var(--surface)" stroke={cur >= 0 ? PRI : SEC} strokeWidth="2" />
        <Txt x={px + pw / 2} y={53} s={19} w={700}>{text}</Txt>
      </g>
    )
  }
  // phone: dots + a short "N · name" pill side by side in the top lane, on screen whenever the tracker is
  const L = tracker4Phone(cur, slots)
  const ptext = cur >= 0 ? typ(L.full, typed[cur]) : L.full
  return (
    <g opacity={o} data-obj="feature tracker">
      {Array.from({ length: N }, (_, i) => dot(L.dx[i], i))}
      <rect x={L.px} y={32} width={L.pw} height="28" rx="14" fill="var(--surface)" stroke={cur >= 0 ? PRI : SEC} strokeWidth="2" />
      <Txt x={L.px + L.pw / 2} y={53} s={19} w={700}>{ptext}</Txt>
    </g>
  )
}
const PHONE_SLOTS = ['Playbooks · templates · tasks', 'Drift + compliance', 'Upgrades', 'Dynamic inventories']
// the phone row's geometry for the current slot (dot centres dx[], pill x/width), laid out on the full text so nothing slides
function tracker4Phone(cur, slots = AUTO_SLOTS) {
  const N = slots.length
  const full = cur >= 0 ? `${cur + 1} · ${PHONE_SLOTS[cur] || slots[cur]}` : `${N} features`
  const pw = textW(full, 19) * 1.04 + 28
  const dotsW = (N - 1) * 26 + 18
  const x0 = 270 - (dotsW + 14 + pw) / 2
  return { full, pw, px: x0 + dotsW + 14, dx: Array.from({ length: N }, (_, i) => x0 + 9 + i * 26) }
}

// ====================================================================================================================
// 12 · playbook — a playbook, line by line (`playbook-read`)
// ====================================================================================================================
const YAML_D = [
  '- name: Clinic router baseline',
  '  hosts: clinic_routers',
  '  tasks:',
  '    - name: Set the NTP server',
  '      ios_config: { lines: ["ntp server {{ ntp_server }}"] }',
  '    - name: Set the login banner',
  '      ios_banner:',
  '        banner: motd',
  '        text: "Brightwater Veterinary network.',
  '          Authorized staff only."',
]
const YAML_P = [
  '- name: Clinic router baseline',
  '  hosts: clinic_routers',
  '  tasks:',
  '    - name: Set the NTP server',
  '      ios_config:',
  '        lines: ["ntp server',
  '          {{ ntp_server }}"]',
  '    - name: Set the login banner',
  '      ios_banner:',
  '        banner: motd',
  '        text: "Brightwater Veterinary',
  '         network. Authorized staff only."',
]
// desktop line index → phone line indices
const YAML_MAP = [[0], [1], [2], [3], [4, 5, 6], [7], [8], [9], [10], [11]]
const CONT_P = [6, 11]
// the YAML card geometry
function yamlGeo(P) {
  return P
    ? { x0: 24, y0: 110, x1: 516, y1: 478, tx: 40, base: i => 136 + i * 30, cw: 19 * 0.6, s: 19, lines: YAML_P }
    : { x0: 40, y0: 84, x1: 920, y1: 372, tx: 76, base: i => 112 + i * 28, cw: 12, s: 20, lines: YAML_D }
}
// x range of `sub` in line i (mono)
const ySpan = (G, i, sub) => { const k = G.lines[i].indexOf(sub); return k < 0 ? null : [G.tx + k * G.cw, G.tx + (k + sub.length) * G.cw] }
function YamlCard({ P, lineP = [], guides = 0, numbersO = 1, o = 1, dim = 0, title, titleP = 1, hiLine = [], boxes = [], swap }) {
  if (o <= 0.001) return null
  const G = yamlGeo(P)
  const ind = l => l.length - l.trimStart().length
  const shown = G.lines.map((l, i) => dflt(lineP[i], 0))
  const els = []
  // indent guides: a guide at every even column below a line's indentation, on typed lines only
  if (guides > 0.001) {
    for (let c = 0; c < 10; c += 2) {
      G.lines.forEach((l, i) => {
        if (shown[i] <= 0.001 || ind(l) <= c) return
        const x = G.tx + c * G.cw + 3
        els.push(<line key={`g${c}-${i}`} x1={x} y1={G.base(i) - G.s - 2} x2={x} y2={G.base(i) + 8} stroke={SEC} strokeWidth="1.6" opacity={0.6 * guides} />)
      })
    }
  }
  G.lines.forEach((l, i) => {
    const p = shown[i]
    if (p <= 0.001) return
    const by = G.base(i)
    const h = dflt(hiLine[i], 0)
    if (h > 0.001) els.push(<rect key={`h${i}`} x={G.tx - 6} y={by - G.s - 2} width={mw(l, G.s) + 12} height={G.s + 10} rx="5" fill={WARN} opacity={0.3 * h} />)
    if (!P) els.push(<Txt key={`n${i}`} x={66} y={by} s={19} w={600} anchor="end" mono fill={SEC} o={numbersO}>{String(i + 1)}</Txt>)
    if (P && CONT_P.includes(i)) els.push(<Lt key={`c${i}`} x={G.tx + (ind(l) - 3) * G.cw} y={by} s={19} w={700} anchor="start" fill={SEC}>↳</Lt>)
    let txt = typ(l, p)
    if (swap && swap.line === i && swap.k > 0.001) txt = txt.replace(swap.from, swap.to)
    const lead = txt.length - txt.trimStart().length
    if (txt.trim()) els.push(<Txt key={`t${i}`} x={G.tx + lead * G.cw} y={by} s={G.s} w={700} anchor="start" mono>{nbsp(txt.slice(lead))}</Txt>)
  })
  boxes.forEach((b, k) => {
    if (dflt(b.o, 1) <= 0.001) return
    const r = ySpan(G, b.line, b.sub)
    if (!r) return
    const by = G.base(b.line)
    els.push(<rect key={`b${k}`} x={r[0] - 4} y={by - G.s - 1} width={r[1] - r[0] + 8} height={G.s + 9} rx="5" fill="none" stroke={b.c || PRI} strokeWidth="2.2" opacity={dflt(b.o, 1)} />)
  })
  return (
    <g opacity={o * (1 - (P ? 1 : 0.95) * clamp(dim))} data-obj="yaml card">
      <rect x={G.x0} y={G.y0} width={G.x1 - G.x0} height={G.y1 - G.y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" />
      {!P && <line x1={70} y1={G.y0 + 8} x2={70} y2={G.y1 - 8} stroke="var(--border)" strokeWidth="1.4" />}
      {title && titleP > 0.001 && (
        <g>
          <rect x={G.x0} y={G.y0 - 24} width={boldW(title, 19) + 30} height="24" rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <Txt x={G.x0 + 14} y={G.y0 - 6} s={19} w={800} anchor="start" mono>{typ(title, titleP)}</Txt>
        </g>
      )}
      {els}
    </g>
  )
}
function PlaybookRead({ A, P }) {
  const R = A.reduced
  const G = yamlGeo(P)
  // the tracker
  const typed0 = tp(A, 'playbooks0', AUTO_SLOTS[0], 0, 24)
  const done0 = A.p('pb5', 0.5)
  const pill = Math.max(lane(A, 'playbooks0', 2.5), lane(A, 'pb5', 2.5))
  const tagLane = 0
  // b1
  const titleP = tp(A, 'playbooks0', 'baseline.yml', 0.3)
  const tabPulse = pulse(A.since('file1'), 1)
  const indK = A.p('indentation1', 0.7, 0, easeInOut)
  const readO = A.p('read2', 0.4) * (1 - A.p('first2', 0.4, 1.5))
  const slotsO = A.p('order1', 0.4)
  const invO = A.p('inventory1', 0.4) * (P ? 1 - A.p('variables1', 0.3) + A.p('group2', 0.3) * (1 - A.p('declarative3', 0.3)) : 1) * (1 - A.p('template5', 0.4))
  const invP1 = tp(A, 'inventory1', 'clinic_routers:', 0.2), invP2 = tp(A, 'inventory1', '  HQ · North · South', 0.9)
  const grpK = A.p('groups1', 0.4) * (1 - A.p('variables1', 0.4)) + pulse(A.since('group2'), 1.2)
  const varO = A.p('variables1', 0.4) * (P ? (1 - A.p('group2', 0.3)) * 1 + A.p('braces3', 0.3) * (1 - A.p('warning4', 0.3)) : 1) * (1 - A.p('template5', 0.4))
  const varO2 = P ? Math.min(1, varO) : varO
  const varP = tp(A, 'line1', 'ntp_server: 192.168.10.10')
  const yamlTag = A.p('yaml1', 0.4, 0, backOut)
  const guides = A.p('indentation1', 0.8)
  // b2
  const dl = i => {
    if (i === 0) return tp(A, 'first2', YAML_D[0])
    if (i === 1) return tp(A, 'hosts2', YAML_D[1])
    if (i === 2) return tp(A, 'tasks2', YAML_D[2])
    if (i === 3) return A.p('one3', 0.6, 0, lin)
    if (i === 4) return A.p('one3', 1.0, 0.6, lin)
    return A.p('two4', 0.4, (i - 5) * 0.35, lin)
  }
  const lineP = []
  if (P) YAML_MAP.forEach((ps, i) => { const p = dl(i); ps.forEach((pi, k) => { lineP[pi] = clamp(p * ps.length - k) }) })
  else YAML_D.forEach((l, i) => { lineP[i] = dl(i) })
  const playO = A.p('play2', 0.4)
  const grpArrow = A.p('group2', 0.6)
  const orderO = A.p('order2', 0.4)
  const order3 = pulse(A.since('order3'), 0.8)
  const slot1O = slotsO * (1 - A.p('one3', 0.3)), slot2O = slotsO * (1 - A.p('two4', 0.3)), slot3O = slotsO * (1 - A.p('order2', 0.4))
  // b3
  const ln5 = P ? 6 : 4
  const sureK = A.p('sure3', 0.4) * (1 - A.p('declarative3', 0.4, 1.5))
  const resO = A.p('declarative3', 0.4) * (1 - A.p('braces3', 0.4))
  const resText = A.on('keystrokes3') ? 'a result, not keystrokes' : 'a result'
  const bracesO = A.p('braces3', 0.4) * (1 - A.p('two4', 0.4))
  const fly = A.p('filled3', 0.8, 0, easeInOut)
  const flyS = A.since('filled3')
  const swapK = Number.isFinite(flyS) && flyS > 0.8 && flyS < 2.3 ? 1 : 0
  // b4
  const banO = A.p('warning4', 0.4) * (1 - A.p('nothing4', 0.4))
  const banX = (1 - A.p('warning4', 0.5, 0, easeInOut)) * 40
  const nothingO = A.p('nothing4', 0.4) * (1 - A.p('template5', 0.4))
  const modO = A.p('modules4', 0.4) * (1 - A.p('template5', 0.4))
  const blkO = A.p('blocks4', 0.4) * (1 - A.p('template5', 0.4))
  // b5
  const dim = A.p('template5', 0.5)
  const tplO = A.p('template5', 0.4, 0.3)
  const copies = [0, 1, 2].map(i => A.p('device5', 0.5, i * 0.25, easeInOut))
  const letO = A.p('letter5', 0.4) * (1 - A.p('reusable5', 0.4))
  const ls = A.since('letter5')
  const nameI = Number.isFinite(ls) && ls >= 0.4 ? Math.min(2, Math.floor((ls - 0.4) / 0.4)) : -1
  const blkTask = A.p('reusable5', 0.4, 0.2)
  const sysP = tp(A, 'syslog5', 'set syslog server')
  const onceP = A.p('once5', 0.8, 0, easeInOut)
  const routers3 = ['HQ', 'North', 'South']
  const tplCard = P ? [40, 112, 460, 78] : [220, 104, 360, 80]
  // positions
  const r5 = ySpan(G, ln5, '{{ ntp_server }}') || [0, 0]
  const varCard = P ? [24, 486, 492, 84] : [490, 392, 430, 120]
  const invCard = P ? [24, 486, 492, 84] : [40, 392, 430, 120]
  const slotY = P ? [G.base(3) - 22, G.base(7) - 22, G.base(10) - 22] : [178, 234, 290]
  return (
    <g data-obj="playbook">
      <YamlCard P={P} lineP={lineP} guides={guides} dim={dim} title="baseline.yml" titleP={titleP}
        hiLine={{ [P ? 4 : 4]: sureK, ...(P ? { 5: sureK, 6: sureK } : {}) }}
        boxes={[
          { line: 1, sub: 'clinic_routers', o: pulse(A.since('group2'), 1.4) },
          { line: ln5, sub: '{{ ntp_server }}', o: bracesO * (1 - swapK), c: WARN },
          { line: P ? 4 : 4, sub: 'ios_config', o: modO },
          { line: P ? 8 : 6, sub: 'ios_banner', o: modO },
        ]}
        swap={{ line: ln5, from: '{{ ntp_server }}', to: '192.168.10.10', k: swapK }} />
      {/* b1: the three empty task slots, b2's numbers */}
      {/* b1: three slots; on «indentation» they become one parent bar and two indented children (+ a guide) */}
      {[slot1O, slot2O, slot3O].map((so, i) => so > 0.001 && <rect key={i} x={(P ? 40 : 100) + (i ? (P ? 40 : 48) * indK : 0)} y={slotY[i]} width={(P ? 300 : 370) - (i ? (P ? 40 : 48) * indK : 0)} height={P ? 28 : 40} rx="8" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" opacity={so * (1 - dim)} />)}
      {indK > 0.001 && slot2O > 0.001 && <line x1={(P ? 40 : 100) + (P ? 18 : 22)} y1={slotY[0] + (P ? 28 : 40)} x2={(P ? 40 : 100) + (P ? 18 : 22)} y2={slotY[2] + (P ? 14 : 20)} stroke={PRI} strokeWidth="2" opacity={indK * slot2O * (1 - dim)} />}
      {tabPulse > 0.01 && <rect x={G.x0 - 4} y={G.y0 - 28} width={boldW('baseline.yml', 19) + 38} height="32" rx="10" fill={WARN} opacity={0.3 * tabPulse} />}
      {P ? <Tag x={300} y={98} s={19} text="read, don't write" o={readO} /> : <Tag x={820} y={G.y0 - 4} s={19} anchor="end" text="read, don't write" o={readO} />}
      {orderO > 0.001 && [P ? 3 : 3, P ? 7 : 5].map((li, k) => {
        const x = P ? 480 : 500, y = G.base(li) - 7
        return <g key={k} opacity={orderO * (1 - dim)}><circle cx={x} cy={y} r={13 + 3 * order3} fill="var(--surface)" stroke={PRI} strokeWidth="2.2" /><Txt x={x} y={y + 7} s={19} w={900}>{k + 1}</Txt></g>
      })}
      {/* the play bracket */}
      {playO > 0.001 && (P
        ? <g opacity={playO * (1 - dim)}><path d={`M 470 ${G.base(0) - 18} L 482 ${G.base(0) - 18} L 482 ${G.base(2) + 6} L 470 ${G.base(2) + 6}`} fill="none" stroke={PRI} strokeWidth="2.4" /><Txt x={462} y={G.base(1) - 2} s={19} w={800} anchor="end">play</Txt></g>
        : <g opacity={playO * (1 - dim)}><path d={`M 884 ${G.base(0) - 18} L 898 ${G.base(0) - 18} L 898 ${G.base(2) + 6} L 884 ${G.base(2) + 6}`} fill="none" stroke={PRI} strokeWidth="2.4" /><Txt x={874} y={G.base(1) + 6} s={19} w={800} anchor="end">play</Txt></g>)}
      {!P && <Tag x={904} y={G.y0 - 4} s={19} anchor="end" text="YAML" o={clamp(yamlTag) * (1 - dim)} />}
      {P && <Tag x={500} y={G.y0 - 4} s={19} anchor="end" text="YAML" o={clamp(yamlTag) * (1 - dim)} />}
      {/* the side cards */}
      <FileCard x0={invCard[0]} y0={invCard[1]} w={invCard[2]} h={invCard[3]} title="inventory" o={invO} pitch={26}
        lines={[{ t: 'clinic_routers:', p: invP1, hi: grpK }, { t: '  HQ · North · South', p: invP2 }]} />
      <FileCard x0={varCard[0]} y0={varCard[1]} w={varCard[2]} h={varCard[3]} title="variables" o={varO2}
        lines={[{ t: 'ntp_server: 192.168.10.10', p: varP, hi: pulse(A.since('filled3'), 1) }]} />
      {grpArrow > 0.001 && !P && <CurveArrow a={[G.tx + 9 * 12 + 40, G.base(1) + 8]} b={[160, invCard[1] + 54]} bend={40} p={grpArrow} o={1 - A.p('tasks2', 0.4)} />}
      {grpArrow > 0.001 && P && <CurveArrow a={[G.tx + 9 * G.cw + 60, G.base(1) + 8]} b={[150, invCard[1] + 50]} bend={-60} p={grpArrow} o={1 - A.p('tasks2', 0.4)} />}
      {/* «declarative»: "a result, not keystrokes" */}
      {P
        ? <Tag x={270} y={528} s={19} text={resText} o={resO} />
        : <Tag x={900} y={272} s={19} anchor="end" text={resText} o={resO} />}
      {/* «filled»: the value flies from the variables card into the blank */}
      {fly > 0.001 && fly < 0.999 && (() => {
        const a = [varCard[0] + 16 + 12 * (P ? 11.4 : 11.4), varCard[1] + 58]
        const b = [r5[0], G.base(ln5)]
        return <Mono x={mix(a[0], b[0], fly)} y={mix(a[1], b[1], fly)} text="192.168.10.10" s={19} fill={WARN} />
      })()}
      {/* b4 the banner strip, "already there", module tags */}
      {banO > 0.001 && (P
        ? <g opacity={banO} transform={`translate(${banX} 0)`}>
          <StoryGlyph kind="prompt" x={52} y={514} s={1} />
          <rect x={84} y={490} width={420} height={56} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <Txt x={98} y={512} s={19} w={800} anchor="start">Brightwater Veterinary network.</Txt>
          <Txt x={98} y={536} s={19} w={800} anchor="start">Authorized staff only.</Txt>
        </g>
        : <g opacity={banO} transform={`translate(${banX} 0)`}>
          <StoryGlyph kind="prompt" x={556} y={290} s={1} />
          <rect x={584} y={262} width={316} height={56} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <Txt x={596} y={284} s={19} w={800} anchor="start">Brightwater Veterinary network.</Txt>
          <Txt x={596} y={308} s={19} w={800} anchor="start">Authorized staff only.</Txt>
        </g>)}
      {P ? <Tag x={270} y={518} s={19} text="already there → no change" o={nothingO} /> : <Tag x={900} y={356} s={19} anchor="end" text="already there → no change" o={nothingO} />}
      {blkO > 0.001 && (() => {
        const b = ySpan(G, P ? 8 : 6, 'ios_banner')
        return <g opacity={blkO}>
          <Tag x={P ? 300 : 908} y={G.base(4) - 7} s={19} anchor={P ? 'start' : 'end'} text="module" />
          <Tag x={b[1] + 30} y={G.base(P ? 8 : 6) - 7} s={19} anchor="start" text="module" />
        </g>
      })()}
      {/* b5 template, copies, the letter, the task block, the playbooks */}
      {tplO > 0.001 && (
        <g opacity={tplO}>
          <rect x={tplCard[0]} y={tplCard[1]} width={tplCard[2]} height={tplCard[3]} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
          <Mono x={tplCard[0] + 14} y={tplCard[1] + 30} text="hostname {{ hostname }}" s={19} />
          <Mono x={tplCard[0] + 14} y={tplCard[1] + 60} text="ntp server {{ ntp_server }}" s={19} />
        </g>
      )}
      {copies.map((k, i) => {
        if (k <= 0.001) return null
        if (P) {
          const y = 236 + i * 40
          return (
            <g key={i} opacity={k}>
              <rect x={100} y={y - 24} width={340} height="34" rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
              <text x={116} y={y} fontSize="19" fontFamily={MONO}><tspan fontWeight="900" fill={PRI}>{routers3[i]}</tspan><tspan fontWeight="700" fill={PRI}>{' · ntp 192.168.10.10'}</tspan></text>
            </g>
          )
        }
        const x0 = [40, 335, 630][i]
        const y0 = mix(144, 220, k)
        return (
          <g key={i} opacity={k}>
            <rect x={x0} y={y0} width="290" height="70" rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            <text x={x0 + 8} y={y0 + 28} fontSize="19" fontFamily={MONO}><tspan fontWeight="700" fill={PRI}>hostname </tspan><tspan fontWeight="900" fill={PRI}>{routers3[i]}</tspan></text>
            <Mono x={x0 + 8} y={y0 + 56} text="ntp server 192.168.10.10" s={19} />
          </g>
        )
      })}
      {letO > 0.001 && (() => {
        const [x0, y0, w] = P ? [120, 352, 300] : [640, 104, 280]
        const nm = nameI >= 0 ? ['Dana', 'Sam', 'Dr. Patel'][nameI] : '{{ name }}'
        return (
          <g opacity={letO}>
            <rect x={x0} y={y0} width={w} height="80" rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            <StoryGlyph kind="envelope" x={x0 + 30} y={y0 + 26} s={0.9} />
            <text x={x0 + 60} y={y0 + 33} fontSize="19" fontFamily={MONO} fontWeight="700" fill={PRI}><tspan>Dear </tspan><tspan fill={nameI >= 0 ? WARN : PRI}>{nm}</tspan><tspan>,</tspan></text>
            <line x1={x0 + 20} y1={y0 + 56} x2={x0 + w - 30} y2={y0 + 56} stroke={SEC} strokeWidth="2" strokeDasharray="10 6" />
          </g>
        )
      })()}
      {blkTask > 0.001 && (() => {
        const [cx, cy] = P ? [270, 404] : [480, 372]
        return (
          <g opacity={blkTask}>
            <rect x={cx - 150} y={cy - 40} width="300" height="88" rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
            <Txt x={cx - 134} y={cy - 14} s={19} w={800} anchor="start">task: NTP + syslog</Txt>
            <Mono x={cx - 134} y={cy + 14} text="set NTP server" s={19} />
            <Mono x={cx - 134} y={cy + 34} text="set syslog server" p={sysP} s={19} />
          </g>
        )
      })()}
      {A.p('once5', 0.3) > 0.001 && (P ? [140, 400] : [240, 720]).map((x, i) => {
        const y = P ? 505 : 470
        const [cx, cy] = P ? [270, 404] : [480, 372]
        return (
          <g key={i} opacity={A.p('once5', 0.3)}>
            <rect x={x - 100 * (P ? 0.9 : 1)} y={y - 30} width={200 * (P ? 0.9 : 1)} height="66" rx="10" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 5" />
            <Txt x={x - 100 * (P ? 0.9 : 1) + 10} y={y - 10} s={19} w={800} anchor="start" fill={SEC}>playbook</Txt>
            {onceP > 0.001 && <g transform={`translate(${mix(cx, x, onceP)} ${mix(cy, y + 16, onceP)})`}><Tag x={0} y={0} s={19} text="NTP + syslog" /></g>}
          </g>
        )
      })}
      <Tracker4 P={P} typed={[typed0]} done={[done0]} dotO={[0, 1, 2, 3].map(i => A.p('four0', 0.3, i * 0.25, backOut))} pPillO={pill} laneO={1 - tagLane} o={A.p('four0', 0.3)} />
      {(() => { const s0 = A.since('pb5'); return Number.isFinite(s0) && s0 >= 0 ? <Burst x={P ? tracker4Phone(0).dx[0] : 466 + 0} y={46} s={s0} r={14} reduced={R} /> : null })()}
    </g>
  )
}

// ====================================================================================================================
// 13 · drift — three hundred routers (`drift-fleet`)
// ====================================================================================================================
const OFF2 = [97, 226] // the two offline routers (row 4 col 17, row 11 col 6 of the desktop grid)
const SOUTH_CELL = 192 // row 9, col 12
// a two-column compare card: should be | really is, three lines each
function CompareCard({ P, box, title, titleP = 1, rows = [], o = 1, site = 0 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = box
  const mid = (x0 + x1) / 2
  const fs = 19
  return (
    <g opacity={o} data-obj="compare card">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Txt x={x0 + 14} y={y0 + 24} s={19} w={800} anchor="start">{typ(title, titleP)}</Txt>
      {site > 0.001 && <SiteBox P x={x1 - 30} y={y0 + 18} s={0.6} o={site} />}
      <line x1={mid} y1={y0 + 34} x2={mid} y2={y1 - 8} stroke="var(--border)" strokeWidth="1.6" />
      <Txt x={x0 + 14} y={y0 + 52} s={fs} w={700} anchor="start" fill={SEC}>should be</Txt>
      <Txt x={mid + 12} y={y0 + 52} s={fs} w={700} anchor="start" fill={SEC}>really is</Txt>
      {rows.map((r, i) => {
        const by = y0 + 78 + i * 24
        return (
          <g key={i}>
            <Txt x={x0 + 14} y={by} s={fs} w={800} anchor="start">{r.a}</Txt>
            <Txt x={mid + 12} y={by} s={fs} w={800} anchor="start" fill={r.amber ? WARN : PRI}>{typ(r.b, dflt(r.bp))}</Txt>
            {dflt(r.strike, 0) > 0.001 && <line x1={mid + 10} y1={by - 6} x2={mid + 10 + (boldW(r.b, fs) + 6) * clamp(r.strike)} y2={by - 6} stroke={WARN} strokeWidth="2.6" />}
            {dflt(r.neq, 0) > 0.001 && <Txt x={mid} y={by + 1} s={20} w={900} fill={WARN} o={r.neq}>≠</Txt>}
          </g>
        )
      })}
    </g>
  )
}
function DriftFleet({ A, P }) {
  const R = A.reduced
  const FG = fleetGeo(P, P ? { box: [40, 108, 325, 488] } : {})
  const fbox = P ? [40, 108, 325, 488] : undefined
  const RX = P ? 438 : 740
  const rowY = P ? [120, 156, 186, 216] : [110, 170, 204, 250]
  // b0: by hand
  const pulseAll = pulse(A.since('scale0'), 0.9)
  const cntO = A.p('hundred0', 0.4) * (1 - A.p(P ? 'differences4' : 'compliance4', 0.4))
  const timerO = A.p('five0', 0.4) * (1 - A.p('variable2', 0.4))
  const steps = [['log0', 'log in'], ['configure0', '→ configure'], ['check0', '→ check'], ['save0', '→ save']]
  const tfO = A.p('twentyfive0', 0.4)
  const slowS = A.since('configure0')
  const slowN = A.b === 0 ? (Number.isFinite(slowS) && slowS > 0 ? Math.min(20, Math.floor(slowS * 3.4)) : 0) : A.b === 1 ? (A.on('remembers1') ? 20 : 20) : 0
  const typoK = pulse(A.since('mistype0'), 1.2)
  // b1
  const offO = A.p('two1', 0.4)
  const legO = A.p('old1', 0.4) * (1 - A.p('report2', 0.4))
  // b2
  const varO = A.p('variable2', 0.4) * (1 - A.p('compliance4', 0.4))
  const runK = pulse(A.since('run2'), 0.9)
  const sweep = A.p('minutes2', 1.5, 0, lin)
  const repO = A.p('report2', 0.4) * (1 - A.p('differences4', 0.4)) * (P ? 1 - A.p('gap3', 0.3) : 1)
  const r1 = A.p('ninetyeight2', 0.4), r2 = A.p('unreachable2', 0.4)
  const unrK = pulse(A.since('unreachable2'), 1)
  // b3
  const driftTag = P ? lane(A, 'drift3', 2.5) : A.p('drift3', 0.4) * (1 - A.p('lab25', 0.4))
  const typed2 = tp(A, 'second3', AUTO_SLOTS[1], 0, 24)
  const done2 = A.p('compliance4', 0.5)
  const pillO = P ? Math.max(Number.isFinite(A.since('drift3')) && A.since('drift3') > 2.5 && A.since('drift3') < 5.3 ? clamp((A.since('drift3') - 2.5) / 0.3) * clamp((5.3 - A.since('drift3')) / 0.3) : 0, lane(A, 'compliance4', 2.5)) : 0
  const cmpO = A.p('gap3', 0.4) * (P ? 1 - A.p('standard4', 0.3) + A.p('remediate5', 0.3) * (1 - A.p('lab25', 0.3)) : 1 - A.p('lab25', 0.4))
  const reallyK = A.p('really3', 0.3)
  const southK = A.p('south3', 0.3)
  const fixO = A.p('emergency3', 0.4) * (1 - A.p('lab25', 0.4))
  const southO = A.p('south3', 0.4) * (1 - A.p('lab25', 0.4))
  const logStrike = A.p('logging3', 0.5) * (1 - A.p('remediate5', 0.4, 0.6))
  const backK = pulse(A.since('back3'), 0.8)
  const reallyRing = pulse(A.since('really3') - 1.6, 1.2) + pulse(A.since('really3') - 3.0, 1.2)
  const cmpSweep = A.p('compare', 3.6, 0.6, lin)
  // b4
  const neqK = A.p('compare', 0.4) * (1 - A.p('remediate5', 0.4))
  const chipsO = A.p('differences4', 0.4) * (1 - A.p('lab25', 0.4))
  const failsMerged = A.p('fails4', 0.4)
  const compTag = A.p('compliance4', 0.4, 0, backOut) * (1 - A.p('standard4', 0.3))
  const stdO = A.p('standard4', 0.4) * (P ? 1 - A.p('remediate5', 0.3) : 1 - A.p('lab25', 0.4))
  const stdRows = [['ssh4', 'SSH only (no Telnet)'], ['ntp4', 'NTP set'], ['log4', 'logging on'], ['banner4', 'banner present']]
  const southFlag = A.p('fails4', 0.4)
  // b5
  const remArrow = A.p('remediate5', 0.6)
  const flagK = A.p('flag5', 0.4)
  const weekO = (P ? lane(A, 'week5', 3) : A.p('week5', 0.4)) * (1 - A.p('lab25', 0.4))
  const online = A.p('online5', 0.4)
  const flags2 = A.p('flags5', 0.4)
  const fixes = A.p('fixes5', 0.4)
  // b6
  const labO = A.p('lab25', 0.4)
  const dim = A.p('lab25', 0.5)
  const nsO = A.p('nightshift6', 0.4), rtP = tp(A, 'route6', '+ ip route … (no record)'), s6O = A.p('south6', 0.4), cmpP = tp(A, 'comparing6', 'south-v1.cfg ≠ running')
  // fleet states
  const states = {}
  for (let i = 0; i < slowN; i++) states[i] = 'ok'
  if (typoK > 0.01) [3, 11, 17].forEach(i => { states[i] = { s: 'typo', k: typoK } })
  const reset = A.p('variable2', 0.3)
  if (reset > 0.5) for (let i = 0; i < 20; i++) delete states[i]
  // the two offline routers: dashed (offline) → "?" (not checked) → amber (back online, not checked yet) → flagged →
  // fixed one after the other on «fixes» (round 1, A4)
  const fixK = k => A.p('fixes5', 0.3, k * 0.35)
  OFF2.forEach((i, k) => {
    if (offO <= 0.5) return
    if (online < 0.5) states[i] = A.on('differences4') ? 'q' : 'off'
    else if (fixK(k) > 0.5) states[i] = 'ok'
    else if (flags2 > 0.5) states[i] = 'flag'
    else states[i] = 'warn'
  })
  const swp = reset > 0.5 ? { p: sweep, tone: 'ok', skip: OFF2, over: true } : undefined
  if (southFlag > 0.5 && !A.on('remediate5', 0.6)) states[SOUTH_CELL] = 'flag'
  const ring = southO > 0.5 ? [SOUTH_CELL] : []
  const offPulse = unrK
  const southCell = FG.at(SOUTH_CELL)
  const nFail = fixK(1) > 0.5 ? 0 : fixK(0) > 0.5 ? 1 : flags2 > 0.5 ? 2 : A.on('remediate5', 0.6) ? 0 : 1
  const chipT = failsMerged > 0.5 ? (fixK(1) > 0.5 && !P ? 'fails: 0 · all checked' : flags2 > 0.5 || P ? `fails: ${nFail}` : `fails: ${nFail} · not checked: 2`) : P ? 'diffs: South' : 'differences: South'
  const flagsPulse = pulse(A.since('flags5'), 1)
  const stdBox = P ? [24, 500, 516, 640] : [560, 90, 920, 222]
  const cmpBox = P ? [24, 500, 516, 640] : [560, 360, 920, 500]
  const cmpRows = [
    { a: 'ntp server NEW', b: reallyK > 0.5 && southK < 0.5 ? 'ntp server OLD' : 'ntp server NEW', amber: reallyK > 0.5 && southK < 0.5, bp: 1 },
    { a: 'logging host on', b: 'logging host on', strike: logStrike, amber: logStrike > 0.5, neq: neqK },
    { a: 'banner present', b: 'banner present' },
  ]
  return (
    <g data-obj="drift">
      <Fleet P={P} box={fbox} kind="router" states={states} sweep={swp} ring={ring} dim={dim} o={1} />
      {pulseAll > 0.01 && <rect x={(fbox || [60, 96, 520, 440])[0] - 6} y={(fbox || [60, 96, 520, 440])[1] - 6} width={(fbox || [60, 96, 520, 440])[2] - (fbox || [60, 96, 520, 440])[0] + 12} height={(fbox || [60, 96, 520, 440])[3] - (fbox || [60, 96, 520, 440])[1] + 12} rx="10" fill={WARN} opacity={0.15 * pulseAll} />}
      {Math.max(offPulse, reallyRing) > 0.01 && OFF2.map(i => { const [x, y] = FG.at(i); return <circle key={i} cx={x} cy={y} r={14} fill="none" stroke={reallyRing > offPulse ? WARN : SEC} strokeWidth="2.4" opacity={Math.max(offPulse, reallyRing)} /> })}
      {cmpSweep > 0.001 && cmpSweep < 0.999 && (() => { const [bx0, by0, bx1, by1] = fbox || [60, 96, 520, 440]; const x = mix(bx0, bx1, cmpSweep); return <rect x={x - 10} y={by0 - 6} width="20" height={by1 - by0 + 12} rx="8" fill={PRI} opacity={0.18} /> })()}
      {/* right lane */}
      <Tag x={RX} y={rowY[0]} s={19} text="300 routers" o={cntO} />
      <Tag x={RX} y={rowY[1]} s={19} text="5 min × 300" o={timerO * (P ? 1 : 1 - tfO)} />
      {!P && <Tag x={RX} y={rowY[1]} s={19} text="5 min × 300 = 1,500 min = 25 h" o={timerO * tfO} />}
      {P && <Tag x={RX} y={rowY[2]} s={19} text="= 1,500 min" o={tfO * (1 - A.p('differences4', 0.4))} />}
      {P && <Tag x={RX} y={rowY[3]} s={19} text="= 25 h" o={tfO * (1 - A.p('differences4', 0.4))} />}
      {timerO > 0.001 && (P
        ? steps.map(([k, w], i) => <Txt key={k} x={RX} y={268 + i * 26} s={19} w={800} o={A.p(k, 0.3) * timerO}>{w}</Txt>)
        : <Txt x={RX} y={210} s={19} w={800} o={timerO}>{steps.filter(([k]) => A.on(k)).map(([, w]) => w).join(' ')}</Txt>)}
      {legO > 0.001 && (() => {
        const [lx, ly] = P ? [270, 530] : [740, 262]
        return (
          <g opacity={legO}>
            {OFF2.map(i => { const [x, y] = FG.at(i); return <line key={i} x1={x + 8} y1={y} x2={lx - (P ? 0 : 150)} y2={ly - (P ? 16 : 0)} stroke={SEC} strokeWidth="1.4" /> })}
            <Tag x={lx} y={ly} s={19} text="dashed = offline · old setting" />
          </g>
        )
      })()}
      {varO > 0.001 && (() => {
        const t1 = P ? 'ntp: ' : 'ntp_server: '
        const [vx, vy] = P ? [RX, 268] : [740, 170]
        const W = boldW(t1 + 'new', 19) + 28
        const x0 = vx - W / 2
        return (
          <g opacity={varO}>
            {runK > 0.01 && <rect x={x0 - 5} y={vy - 22} width={W + 10} height={44} rx={22} fill={WARN} opacity={0.3 * runK} />}
            <rect x={x0} y={vy - 17} width={W} height={34} rx={17} fill="var(--surface)" stroke={PRI} strokeWidth="2" />
            <Txt x={x0 + 14} y={vy + 7} s={19} w={800} anchor="start">{t1 + 'new'}</Txt>
            <Txt x={x0 - 10} y={vy + 7} s={19} w={700} anchor="end" fill={SEC}>old</Txt>
            <line x1={x0 - 46} y1={vy} x2={x0 - 6} y2={vy} stroke={PRI} strokeWidth="2.4" />
            {!P && <g transform={`translate(${x0 + W + 22} ${vy})`}><circle r="14" fill="var(--surface)" stroke={PRI} strokeWidth="2" /><path d="M -4 -7 L 7 0 L -4 7 Z" fill={PRI} /></g>}
          </g>
        )
      })()}
      {repO > 0.001 && (() => {
        const [x0, y0, w] = P ? [24, 520, 492] : [560, 230, 360]
        return (
          <g opacity={repO} data-obj="report card">
            <rect x={x0} y={y0} width={w} height={P ? 60 : 80} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            {P
              ? <g><Txt x={x0 + 16} y={y0 + 37} s={19} w={800} anchor="start" o={r1}>298 changed</Txt><OkMark x={x0 + 160} y={y0 + 30} s={0.8} o={r1} /><Txt x={x0 + 220} y={y0 + 37} s={19} w={800} anchor="start" o={r2}>2 unreachable</Txt></g>
              : <g><Txt x={x0 + 46} y={y0 + 32} s={20} w={800} anchor="start" o={r1}>298 changed</Txt><OkMark x={x0 + 24} y={y0 + 25} s={0.8} o={r1} /><Txt x={x0 + 46} y={y0 + 64} s={20} w={800} anchor="start" o={r2}>2 unreachable</Txt></g>}
          </g>
        )
      })()}
      {/* b3 */}
      {P ? <Tag x={270} y={92} s={19} text="configuration drift" o={driftTag} /> : <Tag x={920} y={340} s={19} anchor="end" text="configuration drift" o={driftTag} />}
      <CompareCard P={P} box={cmpBox} title={southK > 0.5 ? 'South' : 'offline router (dashed)'} titleP={southK > 0.5 ? clamp(southK * 2 - 1) : 1} rows={cmpRows} o={cmpO} site={P ? 0 : southO} />
      {fixO > 0.001 && (P
        ? <g opacity={fixO}><Tag x={RX + 12} y={380} s={19} text="2 a.m. fix" /><StoryGlyph kind="stopwatch" x={RX - 66} y={382} s={0.8} /></g>
        : <g opacity={fixO}><Tag x={579} y={340} s={19} anchor="start" text="2 a.m. fix" /><StoryGlyph kind="stopwatch" x={563} y={341} s={0.8} /></g>)}
      {P && <SiteBox P x={RX} y={440} s={1} o={southO} name="South" nameAt={[RX, 482, 'middle']} />}
      {southO > 0.001 && <line x1={P ? RX - 30 : 560} y1={P ? 440 : 380} x2={southCell[0] + 10} y2={southCell[1]} stroke={WARN} strokeWidth="1.6" opacity={southO * (1 - A.p('compare', 0.4))} />}
      {backK > 0.01 && <rect x={cmpBox[0] + (cmpBox[2] - cmpBox[0]) / 2 + 4} y={cmpBox[1] + 84} width={(cmpBox[2] - cmpBox[0]) / 2 - 12} height="28" rx="6" fill={WARN} opacity={0.3 * backK} />}
      {/* b4 */}
      <Tag x={RX} y={P ? 120 : 252} s={19} text={chipT} o={chipsO} glow={flagsPulse} />
      {!P && <Tag x={RX} y={286} s={19} text="2 unreachable: not checked" tcol={SEC} o={chipsO * (1 - failsMerged)} />}
      {P && <Tag x={RX} y={156} s={19} text="2 unchecked" tcol={SEC} o={chipsO * (1 - A.p('flags5', 0.4))} />}
      {P && <Tag x={RX} y={156} s={19} text="all 300 ✓" o={A.p('fixes5', 0.4, 0.7, backOut) * (1 - A.p('lab25', 0.4))} />}
      {chipsO > 0.001 && flagK > 0.001 && <g opacity={flagK * chipsO}><path d={`M ${RX + (P ? 70 : 150)} ${(P ? 120 : 252) + 10} L ${RX + (P ? 70 : 150)} ${(P ? 120 : 252) - 14} L ${RX + (P ? 86 : 166)} ${(P ? 120 : 252) - 9} L ${RX + (P ? 70 : 150)} ${(P ? 120 : 252) - 4}`} fill={WARN} stroke={WARN} strokeWidth="1.8" strokeLinejoin="round" /></g>}
      <Tag x={P ? RX : 740} y={P ? 216 : 120} s={20} text="compliance" o={clamp(compTag)} />
      {stdO > 0.001 && (
        <g opacity={stdO} data-obj="standard">
          <rect x={stdBox[0]} y={stdBox[1]} width={stdBox[2] - stdBox[0]} height={stdBox[3] - stdBox[1]} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <Txt x={stdBox[0] + 14} y={stdBox[1] + 24} s={19} w={800} anchor="start" fill={SEC}>standard</Txt>
          {stdRows.map(([k, text], i) => {
            const [x, y] = P ? [stdBox[0] + 14 + (i % 2) * 246, stdBox[1] + 62 + Math.floor(i / 2) * 40] : [stdBox[0] + 14, stdBox[1] + 50 + i * 24]
            return <Txt key={k} x={x} y={y} s={19} w={800} anchor="start">{typ(text, tp(A, k, text))}</Txt>
          })}
        </g>
      )}
      {/* b5 */}
      {remArrow > 0.001 && <CurveArrow a={[cmpBox[0] + 112, cmpBox[1] + 46]} b={[(cmpBox[0] + cmpBox[2]) / 2 + 6, cmpBox[1] + 46]} p={remArrow} o={cmpO} c={PRI} />}
      {P ? <Tag x={270} y={92} s={19} text="next week" o={weekO} /> : <Tag x={760} y={290} s={19} text="next week" o={weekO} />}
      {weekO > 0.001 && <StoryGlyph kind="calendar" x={P ? 196 : 684} y={P ? 92 : 290} s={0.9} o={weekO} />}
      {!P && A.on('fixes5', 0.7) && <Tag x={P ? 182 : 290} y={P ? 500 : 470} s={20} text="300 ✓" o={A.p('fixes5', 0.4, 0.7, backOut) * (1 - A.p('lab25', 0.4))} />}
      {/* b6 */}
      <LabStrip P={P} x={P ? 24 : 40} y={P ? 576 : 452} lab="25" text={P ? 'catch drift, after class 2' : 'catch drift on South'} sub={P ? 'opens brightwater-1-8-tunnel.pkt' : 'after class 2 · opens brightwater-1-8-tunnel.pkt'} subP={A.p('lab25', 0.8, 0.6, lin)} o={labO} p={A.p('lab25', 0.6, 0, lin)} />
      {nsO > 0.001 && <g opacity={nsO}><Tag x={P ? 190 : 740} y={P ? 180 : 140} s={19} text="night shift" /><StoryGlyph kind="moon" x={(P ? 190 : 740) - 86} y={P ? 180 : 140} s={0.9} /></g>}
      {rtP > 0.001 && <Tag x={P ? 190 : 740} y={P ? 230 : 200} s={19} mono text="+ ip route … (no record)" p={rtP} />}
      {s6O > 0.001 && <g opacity={s6O}><SiteBox P={P} x={(P ? 190 : 740) - 50} y={P ? 300 : 280} s={1} name="South" nameAt={[(P ? 190 : 740) - 50, (P ? 300 : 280) + 40, 'middle']} /><Tag x={(P ? 190 : 740) + 40} y={P ? 300 : 280} s={19} text="+ route" warn /></g>}
      {cmpP > 0.001 && <Tag x={P ? 190 : 740} y={P ? 370 : 360} s={19} mono text="south-v1.cfg ≠ running" p={cmpP} />}
      <Tracker4 P={P} typed={[1, typed2]} done={[1, done2]} pPillO={pillO} laneO={1 - driftTag - weekO} />
      {(() => { const s0 = A.since('compliance4'); return Number.isFinite(s0) && s0 >= 0 && !R ? <Burst x={P ? tracker4Phone(1).dx[1] : 492} y={46} s={s0} r={14} /> : null })()}
    </g>
  )
}

// ====================================================================================================================
// 14 · upgrades — upgrades and inventories (`upgrade-steps`)
// ====================================================================================================================
const UP_STEPS = [
  ['check1', 'Check version + free space'],
  ['back1', 'Back up the configuration'],
  ['copy1', 'Copy the new image'],
  ['checksum1', 'Verify its checksum'],
  ['boot2', 'Set boot image · reload in window'],
  ['confirm2', 'Confirm interfaces, neighbors, routes', 'Confirm links, neighbors, routes'],
  ['roll2', 'Roll back if not'],
]
// a simple list card: title + rows [{ t, o, strike, grey, pop, mono }]
function ListCard({ box, title, titleP = 1, rows = [], o = 1, pitch = 34, hi = 0 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = box
  const tl = Array.isArray(title) ? title : [title]
  const top = 20 + tl.length * 24
  return (
    <g opacity={o} data-obj="list card">
      {hi > 0.001 && <rect x={x0 - 6} y={y0 - 6} width={x1 - x0 + 12} height={y1 - y0 + 12} rx="14" fill={WARN} opacity={0.28 * hi} />}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {tl.map((t, i) => <Txt key={i} x={x0 + 14} y={y0 + 28 + i * 24} s={19} w={800} anchor="start">{typ(t, clamp(titleP * tl.length - i))}</Txt>)}
      <line x1={x0} y1={y0 + top} x2={x1} y2={y0 + top} stroke="var(--border)" strokeWidth="1.4" />
      {rows.map((r, i) => {
        const ro = dflt(r.o)
        if (ro <= 0.001) return null
        const by = y0 + top + 28 + i * pitch
        const k = dflt(r.pop, 1)
        return (
          <g key={i} opacity={ro} transform={k < 1 ? `translate(${x0 + 30} ${by - 7}) scale(${mix(0.6, 1, k)}) translate(${-x0 - 30} ${-by + 7})` : undefined}>
            {r.glyph === 'server' ? <g><rect x={x0 + 16} y={by - 16} width="26" height="16" rx="3" fill={BAND_FILL} stroke={PRI} strokeWidth="1.8" /><circle cx={x0 + 36} cy={by - 8} r="2" fill={PRI} /></g> : <SmallDev x={x0 + 28} y={by - 7} kind="router" s={0.7} o={r.grey ? 0.5 : 1} />}
            <Txt x={x0 + 52} y={by} s={19} w={800} anchor="start" fill={r.grey ? SEC : PRI}>{r.t}</Txt>
            {dflt(r.strike, 0) > 0.001 && <line x1={x0 + 50} y1={by - 6} x2={x0 + 50 + (boldW(r.t, 19) + 4) * clamp(r.strike)} y2={by - 6} stroke={PRI} strokeWidth="2.6" />}
          </g>
        )
      })}
    </g>
  )
}
function UpgradeSteps({ A, P }) {
  const R = A.reduced
  const typed3 = tp(A, 'three0', 'Upgrades'), done3 = A.p('four5', 0.5)
  const typed4 = tp(A, 'four5', 'Dynamic inventories'), done4 = A.p('next7', 0.5)
  const pill = P ? Math.max(lane(A, 'three0', 2.5), lane(A, 'four5', 2.5), lane(A, 'next7', 2.5)) : 0
  const labLane = 0
  // the fleet strip (60 cells in one band); it leaves when the Lab 25 card takes the band (b4)
  const stripBox = P ? [24, 450, 516, 520] : [60, 440, 660, 500]
  const stripO = 1 - A.p('lab4', 0.4)
  const stripPulse = pulse(A.since('hundreds0'), 1)
  const mistK = pulse(A.since('mistakes0'), 1.4)
  // b3 (round 1, A2): ten first, one doesn't get its routes back and rolls back, the other cells wait
  const tenK = i => A.p('staged3', 0.3, 0.3 + i * 0.22)
  const FAILED = 6
  const failO = A.p('routes3', 0.3) * (1 - A.p('rolls3', 0.3))
  const rolled = A.p('rolls3', 0.3)
  const waitO = A.p('rest3', 0.4)
  const healthy = pulse(A.since('healthy3'), 1.2)
  const sstates = {}
  if (mistK > 0.01) sstates[31] = { s: 'fault', k: mistK }
  for (let i = 0; i < 10; i++) if (tenK(i) > 0.5) sstates[i] = i === FAILED && (failO > 0.5 || rolled > 0.5) ? (failO > 0.5 ? 'fault' : null) : 'ok'
  if (waitO > 0.5) for (let i = 10; i < 60; i++) sstates[i] = 'off'
  const failCell = fleetGeo(P, { cols: 20, rows: 3, box: stripBox }).at(FAILED)
    // the step list
  const listO = 1 - A.p('inventory5', 0.4)
  const slotsO = A.p('careful0', 0.5)
  const base = i => (P ? 136 : 120) + i * (P ? 46 : 44)
  const lx = P ? 24 : 60
  const stepsPulse = i => pulse(A.since('steps4') - i * 0.1, 0.5)
  const steps = UP_STEPS.map(([k, d, ph], i) => ({ n: i + 1, text: d, ph: ph || d, pn: slotsO, p: tp(A, k, d, 0.1) }))
  // b0 weeks chip
  const weeksO = A.p('weeks0', 0.4) * (1 - A.p('careful0', 0.4))
  // b1 extras
  const imgTag = P ? A.p('system1', 0.3) * (1 - A.p('checksum1', 0.3)) : A.p('system1', 0.4) * (1 - A.p('reload2', 0.4))
  const fpO = A.p('fingerprint1', 0.4) * listO
  // the checksum: two matching hashes on «checksum», one character flips on «bit» (a real fault: red) and is caught
  const hashO = A.p('checksum1', 0.4, 0.3) * (1 - A.p('boot2', 0.4)) * listO
  const flip = A.p('bit1', 0.3)
  const caught = A.p('bit1', 0.4, 0.6)
  const bootTag = (P ? lane(A, 'boot2', 2.6) : A.p('boot2', 0.4, 1.0)) * listO
  const moonO = A.p('reload2', 0.4, 0.4) * listO
  const reloadDim = pulse(A.since('reload2'), 1.6)
  const backP = A.p('roll2', 0.8, 0.6)
  // b3 lab chip
  const labO = A.p('lab4', 0.4) * (1 - A.p('four5', 0.4))
  // b4–b5 inventory cards
  const invO = A.p('inventory5', 0.4, 0.3) * (1 - A.p('mist7', 0.4))
  const sBox = P ? [24, 110, 260, 360] : [60, 120, 380, 360]
  const dBox = P ? [280, 110, 516, 360] : [420, 120, 660, 360]
  const statP = tp(A, 'static5', 'static (by hand)')
  const stale = A.p('stale5', 0.5)
  const stalePulse = pulse(A.since('disappear6'), 1)
  const newRt = A.p('stale5', 0.4, 0.2) * (1 - A.p('moment6', 0.4))
  const dynO = A.p('dynamic6', 0.4) * (1 - A.p('mist7', 0.4))
  const dynP = A.p('dynamic6', 0.8, 0, lin)
  const momentO = A.p('moment6', 0.4) * (1 - A.p('mist7', 0.4))
  const srcs = [['cloud6', 'cloud API'], ['address6', 'IPAM'], ['controller6', 'SDN controller'], ['database6', 'asset database']]
  const srcAt = P ? [[147, 400], [393, 400], [147, 446], [393, 446]] : [[800, 150], [800, 200], [800, 250], [800, 300]]
  const srv = [0, 1, 2].map(i => A.p('servers6', 0.4, i * 0.3, backOut))
  // b6
  const typoO = A.p('mist7', 0.4, 0.3)
  const fleet6 = A.p('hundred7', 0.4)
  const flood = A.p('hundred7', 1.2, 0.2, lin)
  const good = A.p('correct7', 1.2, 0, lin)
  const fleetBox = P ? [40, 200, 500, 450] : [60, 220, 520, 440]
  const states6 = {}
  for (let i = 0; i < 300; i++) { if (i < 300 * good) states6[i] = 'ok'; else if (i < 300 * flood) states6[i] = 'warn' }
  const chips6 = [['tested7', 'tested'], ['reviewed7', 'reviewed'], ['source7', 'source control →']]
  const pinList = P && A.b === 8
  return (
    <g data-obj="upgrades">
      {/* the strip */}
      <g opacity={stripO}>
        {stripPulse > 0.01 && <rect x={stripBox[0] - 6} y={stripBox[1] - 6} width={stripBox[2] - stripBox[0] + 12} height={stripBox[3] - stripBox[1] + 12} rx="10" fill={WARN} opacity={0.2 * (stripPulse + healthy)} />}
        {healthy > 0.01 && <rect x={stripBox[0] - 6} y={stripBox[1] - 6} width={stripBox[2] - stripBox[0] + 12} height={stripBox[3] - stripBox[1] + 12} rx="10" fill={OK} opacity={0.18 * healthy} />}
        <Fleet P={P} n={60} cols={20} rows={3} box={stripBox} states={sstates} />
        {failO > 0.001 && <Tag x={failCell[0] + (P ? 30 : 0)} y={P ? 436 : 420} s={19} text="routes missing" c={FAULT} tcol="var(--error-text)" o={failO} />}
        {rolled > 0.001 && <Tag x={failCell[0] + (P ? 30 : 0)} y={P ? 436 : 420} s={19} text="↺ old image" o={rolled * (1 - A.p('why3', 0.3))} />}
        {A.p('why3', 0.3) > 0.001 && <Tag x={failCell[0] + (P ? 30 : 0)} y={P ? 436 : 420} s={19} text="? why" o={A.p('why3', 0.3)} />}
        <Tag x={P ? 140 : 790} y={P ? 552 : 452} s={19} text="10 first" o={A.p('ten3', 0.4)} />
        <Tag x={P ? 380 : 790} y={P ? 552 : 490} s={19} text="290 waiting" tcol={SEC} o={A.p('ninety3', 0.4)} />
      </g>
      {/* the step list */}
      {listO > 0.001 && slotsO > 0.001 && UP_STEPS.map((_, i) => <rect key={i} x={lx + 30} y={base(i) - 22} width={P ? 462 : 560} height="32" rx="8" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" opacity={slotsO * listO * (1 - clamp(steps[i].p * 3))} />)}
      {listO > 0.001 && UP_STEPS.map((_, i) => stepsPulse(i) > 0.01 && <rect key={`p${i}`} x={lx - 4} y={base(i) - 26} width={P ? 496 : 600} height="38" rx="9" fill={WARN} opacity={0.3 * stepsPulse(i) * listO} />)}
      <StepList P={P} x={lx} steps={steps} lines={UP_STEPS.map((_, i) => base(i))} o={listO} />
      {weeksO > 0.001 && <g opacity={weeksO}><Tag x={P ? 290 : 380} y={P ? 300 : 250} s={22} text="by hand: weeks" /><StoryGlyph kind="calendar" x={(P ? 290 : 380) - 116} y={P ? 300 : 250} s={1.2} /></g>}
      {P
        ? <Tag x={270} y={base(2) + 24} s={19} text="image = the OS file" o={imgTag} />
        : <Tag x={420} y={base(2) - 7} s={19} anchor="start" text="image = the OS file" o={imgTag} />}
      {fpO > 0.001 && <g transform={`translate(${P ? 330 : 356} ${base(3) - 7}) scale(0.7)`} opacity={fpO}><Glyph kind="fingerprint" c={PRI} /></g>}
      {hashO > 0.001 && (() => {
        const hx = P ? 64 : 400, hy = P ? base(3) + 24 : base(3)
        const h1 = 'a3f9…c21', h2 = flip > 0.5 ? 'a3f8…c21' : 'a3f9…c21'
        const cw = 19 * 0.6
        return (
          <g opacity={hashO}>
            <Mono x={hx} y={hy} text={h1} s={19} />
            <Txt x={hx + cw * 8 + 18} y={hy} s={20} w={900} fill={flip > 0.5 ? FAULT : PRI}>{flip > 0.5 ? '≠' : '='}</Txt>
            <Mono x={hx + cw * 8 + 36} y={hy} text={h2} s={19} fill={flip > 0.5 ? 'var(--error-text)' : PRI} />
            {flip <= 0.5 && <OkMark x={hx + cw * 16 + 54} y={hy - 7} s={0.8} />}
            <Tag x={hx + cw * 16 + 54} y={hy - 7} s={19} anchor="start" text="caught" c={FAULT} tcol="var(--error-text)" o={caught} />
          </g>
        )
      })()}
      {bootTag > 0.001 && (P ? <Tag x={270} y={92} s={19} text="boot → new image" o={bootTag} /> : <Tag x={470} y={base(4) - 7} s={19} anchor="start" text="boot → new image" o={bootTag} />)}
      {!P && moonO > 0.001 && <SmallDev x={740} y={base(4) - 7} kind="router" o={listO * (1 - 0.7 * reloadDim)} />}
      {moonO > 0.001 && <StoryGlyph kind="moon" x={P ? 486 : 690} y={base(4) - 8} s={0.9} o={moonO} />}
      {backP > 0.001 && listO > 0.001 && (() => {
        const fs = P ? 19 : 20, tx = lx + 40
        const e7 = tx + boldW(`${UP_STEPS[6][1]}`, fs) + 14, e3 = tx + boldW(UP_STEPS[2][1], fs) + 14
        const rx = P ? 500 : 860
        const y7 = base(6) - 7, y3 = base(2) - 7
        const pts = [[e7, y7], [rx, y7], [rx, y3], [e3, y3]]
        const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]))
        let left = segs.reduce((a2, b2) => a2 + b2, 0) * backP
        const out = [pts[0]]
        for (let i = 0; i < segs.length && left > 0; i++) { const k = Math.min(1, left / segs[i]); out.push([mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)]); left -= segs[i] }
        const [ex, ey] = out[out.length - 1]
        return (
          <g opacity={listO}>
            <path d={out.map((q, i) => `${i ? 'L' : 'M'} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ')} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
            {backP > 0.97 && <path d={`M ${ex - 2} ${ey} L ${ex + 11} ${ey - 6} L ${ex + 11} ${ey + 6} Z`} fill={PRI} />}
          </g>
        )
      })()}
      {/* b4 the Lab 25 card (the same strip as drift b6) + three routers */}
      <g transform={`translate(0 ${(1 - A.p('lab4', 0.5, 0, easeInOut)) * 30})`}>
        <LabStrip P={P} x={P ? 24 : 40} y={P ? 576 : 452} lab="25" text="The Golden Config" sub="write the upgrade runbook · 3 routers" subP={A.p('lab4', 0.8, 0.6, lin)} o={labO} p={A.p('lab4', 0.6, 0, lin)} />
      </g>
      {[0, 1, 2].map(i => <SmallDev key={i} x={P ? 400 + i * 40 : 800 + i * 40} y={P ? 552 : 484} kind="router" s={1.1} o={A.p('routers4', 0.3, i * 0.2, backOut) * labO} />)}
      {/* b4–b5 the two inventories */}
      <ListCard box={sBox} title="static (by hand)" titleP={statP > 0 ? statP : 0} o={invO} hi={0}
        rows={[{ t: 'HQ' }, { t: 'North' }, { t: 'South' }, { t: 'router-07', grey: stale > 0.5, strike: Math.max(stale, stalePulse > 0.01 ? 1 : 0) }]} />
      {invO > 0.001 && statP <= 0.001 && <Txt x={sBox[0] + 14} y={sBox[1] + 28} s={19} w={800} anchor="start" fill={SEC} o={invO}>inventory</Txt>}
      {stalePulse > 0.01 && <rect x={sBox[0] + 8} y={sBox[1] + 44 + 28 + 3 * 34 - 22} width={sBox[2] - sBox[0] - 16} height="30" rx="6" fill={WARN} opacity={0.3 * stalePulse} />}
      {newRt > 0.001 && <g opacity={newRt}><Dev type="router" x={P ? 140 : 300} y={P ? 400 : 420} s={0.6} /><Tag x={(P ? 140 : 300) + 70} y={P ? 400 : 420} s={19} text="no entry" tcol={SEC} /></g>}
      <ListCard box={dBox} title={['dynamic', '(built at run time)']} titleP={dynP} o={dynO}
        rows={[{ t: 'HQ' }, { t: 'North' }, { t: 'South' }, ...[0, 1, 2].map(i => ({ t: `web-${i + 1}`, glyph: 'server', o: clamp(srv[i]), pop: clamp(srv[i]) }))]} pitch={P ? 28 : 26} />
      {momentO > 0.001 && <g opacity={momentO}><Tag x={P ? 300 : 540} y={P ? 494 : 392} s={19} text="at run time" /><StoryGlyph kind="stopwatch" x={(P ? 300 : 540) - 84} y={P ? 494 : 392} s={0.9} /></g>}
      {srcs.map(([k, text], i) => {
        const o = A.p(k, 0.4) * (1 - A.p('mist7', 0.4))
        if (o <= 0.001) return null
        const [x, y] = srcAt[i]
        return (
          <g key={k} opacity={o}>
            {P
              ? <CurveArrow a={i < 2 ? [x, y - 18] : [x + (i === 2 ? 1 : -1) * (tagW(text, 19) * 0.54 + 4), y]} b={[[300, 364], [420, 364], [330, 364], [372, 364]][i]} p={A.p(k, 0.5, 0.2)} o={0.7} />
              : <CurveArrow a={[x - tagW(text, 19) / 2 - 4, y]} b={[664, 160 + i * 40]} p={A.p(k, 0.5, 0.2)} o={0.7} />}
            <Tag x={x} y={y} s={19} text={typ(text, tp(A, k, text))} w={tagW(text, 19) * 1.08} />
          </g>
        )
      })}
      {(() => {
        const t = 'autoscaling ↑ when busy', o = A.p('auto6', 0.4) * (1 - A.p('mist7', 0.4))
        if (o <= 0.001) return null
        const x = P ? 270 : 790, y = P ? 548 : 400
        return <g opacity={o}><Tag x={x} y={y} s={19} text={typ(t, tp(A, 'auto6', t))} w={tagW(t, 19) * 1.08} />{pulse(A.since('servers6'), 1) > 0.01 && <rect x={x - tagW(t, 19) * 0.54 - 6} y={y - 22} width={tagW(t, 19) * 1.08 + 12} height="44" rx="14" fill={WARN} opacity={0.25 * pulse(A.since('servers6'), 1)} />}</g>
      })()}
      {/* b6 mistakes scale too */}
      {typoO > 0.001 && (
        <g opacity={typoO}>
          <rect x={P ? 24 : 60} y={110} width={P ? 492 : 460} height={P ? 78 : 90} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <text x={(P ? 24 : 60) + 14} y={110 + 30} fontSize="19" fontWeight="700" fontFamily={MONO} fill={PRI}><tspan>{'ntp server 192.168.10.10'}</tspan><tspan fill={WARN}>0</tspan></text>
          {good > 0.001 && <g opacity={clamp(good * 3)}><Mono x={(P ? 24 : 60) + 14} y={110 + (P ? 62 : 68)} text="ntp server 192.168.10.10" s={19} /><OkMark x={(P ? 24 : 60) + 300} y={110 + (P ? 55 : 61)} s={0.8} /></g>}
        </g>
      )}
      <Fleet P={P} box={fleetBox} cols={20} rows={15} o={fleet6 * (pinList ? 0 : 1)} states={states6} />
      {chips6.map(([k, text], i) => {
        const o = A.p(k, 0.4, 0, backOut) * (pinList ? 0 : 1)
        if (o <= 0.001) return null
        if (P) {
          const ws = chips6.map(c => tagW(c[1], 19) * 1.08)
          const total = ws.reduce((a, b) => a + b, 0) + 20
          const x0 = 270 - total / 2 + ws.slice(0, i).reduce((a, b) => a + b + 10, 0)
          return <Tag key={k} x={x0} y={490} s={19} anchor="start" text={text} w={ws[i]} o={clamp(o)} />
        }
        return <Tag key={k} x={730} y={280 + i * 50} s={20} text={text} o={clamp(o)} />
      })}
      {pinList && AUTO_SLOTS.map((t, i) => <Tag key={i} x={270} y={460 + i * 40} s={19} text={`${i + 1} ${t} ✓`} />)}
      <Tracker4 P={P} typed={[1, 1, typed3, typed4]} done={[1, 1, done3, done4]} pPillO={pill} laneO={1 - labLane} />
      {(() => { const s0 = A.since('next7'); return Number.isFinite(s0) && s0 >= 0 && !R ? <Burst x={P ? tracker4Phone(3).dx[3] : 600} y={46} s={s0} r={14} /> : null })()}
    </g>
  )
}

// ====================================================================================================================
// Scenes (to be built below)
// ====================================================================================================================

registerAnims({
  'laptop-hunt': LaptopHunt,
  'plane-stack': PlaneStackScene,
  'plane-city': PlaneCity,
  'api-call': ApiCall,
  'sdn-layers': SdnLayers,
  'sdn-quarantine': SdnQuarantine,
  'sdn-nav': SdnNav,
  'iac-files': IacFiles,
  'playbook-read': PlaybookRead,
  'drift-fleet': DriftFleet,
  'upgrade-steps': UpgradeSteps,
})

