'use client'
// Chapter 2.4 Part 1 scenes, file c: panel, fpanel, locks, final (4).
// Source of truth: docs/video-plans/network-plus-2-4.md, the scenes' said → shown tables and Phone lines, plus Part 1's shared
// sections (Conventions, "Shared drawings — np-2-4.js"). Cue keys come from ch-2-4-lesson.js. Shared drawings: np-2-4.js
// (Building, RackElevation, RackArt, AirStream, ShopGlyph, OrderSheet, OrderTracker, OnPill), np-2-3e.js (Pill, TLine, OkDot,
// PersonGlyph), np-1-4.js (LabStrip), np-1-5.js (Plug), np-1-6.js (Dev, StoryGlyph).
// - `patch-panel` (panel): PanelStrip (24 ports, front and back), PunchZoom (a 110 block, then one contact cut open), the cable
//   test, rooms above the panel and the switch below it, the label taken apart, three "isn't" tiles, a rack slice with cords
// - `fiber-panel` (fpanel): FiberBox (a 1U enclosure from above: clamp, splice, tray, adapters, door, or an MPO cassette),
//   the switch's SFP, EndZoom (a fiber's end, dirty and clean), the two panels side by side
// - `lock-down` (locks): LockRack (a panel over a switch), the attacks, the recovery steps, LockLayers, DoorCuts, the storeroom
// - `closet-final` (final): OrderSheet, Building, PairCards
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Plug } from '@/components/guide/lessonAnims/np-1-5'
import { Dev, Lt, StoryGlyph, pointAlong, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { Laptop } from '@/components/guide/lessonAnims/np-1-8'
import { Pill as Pill0, TLine as TLine0, OkDot, PersonGlyph, bw } from '@/components/guide/lessonAnims/np-2-3e'
import { AirStream, Building, OnPill, OrderSheet, OrderTracker, RackArt, RackElevation, ShopGlyph, buildingGeo } from '@/components/guide/lessonAnims/np-2-4'

const { Txt, XBadge, Burst, tint, clamp, mix, bump } = KIT

const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)', OK = 'var(--success)', WARN = 'var(--warning)'
const SURF = 'var(--surface)', BG = 'var(--background)'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const lerpP = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
// a smooth line through points (quadratic through the midpoints)
const smooth = pts => {
  if (pts.length < 3) return dOf(pts)
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 1; i < pts.length - 1; i++) { const m = i === pts.length - 2 ? pts[i + 1] : lerpP(pts[i], pts[i + 1], 0.5); d += ` Q ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` }
  return d
}

// ---------------------------------------------------------------------------------------------------------------------
// cue helpers (a cue in another beat reads ±Infinity, so everything goes through these)
const on = (A, k, d = 0) => A.has(k) && A.on(k, d)
const pp = (A, k, dur = 0.45, delay = 0, ease) => (A.has(k) ? A.p(k, dur, delay, ease) : 0)
const since = (A, k) => { const s = A.has(k) ? A.since(k) : -Infinity; return s === Infinity ? 1e6 : s }
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = since(A, k) - delay; return Number.isFinite(s) && !A.reduced ? bump(s, dur) : 0 }
const tpc = (A, k, text, delay = 0, rate = 24) => pp(A, k, Math.max(0.3, String(text || '').length / rate), delay, lin)
const io = (A, a, b, dIn = 0.4, dOut = 0.35, dlIn = 0, dlOut = 0) => pp(A, a, dIn, dlIn) * (b ? 1 - pp(A, b, dOut, dlOut) : 1)
// a glow that rises on k and falls after `hold` seconds
const glowOn = (A, k, hold = 1.6) => { const s = since(A, k); return Number.isFinite(s) && s >= 0 && s < 1e5 ? clamp(Math.min(s / 0.3, (hold - s) / 0.4 + 1)) : 0 }
const burstAt = (A, k, x, y, r = 22, delay = 0, color) => { const s = since(A, k) - delay; return Number.isFinite(s) && s < 1e5 ? <Burst key={`bu-${k}`} x={x} y={y} s={s} r={r} reduced={A.reduced} color={color} /> : null }
const lanePill = (A, keys) => Math.max(0, ...keys.map(k => glowOn(A, k, 2.5)))
const beatIn = (A, a, b = 1e9) => A.b >= a && A.b <= b
const clk = A => (A.reduced || !Number.isFinite(A.t) ? 0 : A.t)
const glowBox = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <rect x={x - pad * (1 + 0.3 * k)} y={y - pad * (1 + 0.3 * k)} width={w + 2 * pad * (1 + 0.3 * k)} height={h + 2 * pad * (1 + 0.3 * k)} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)
// text widths: np-2-3e's bold estimate runs about 12% long, so glows and pills are sized here
const txW = (text, s = 19) => bw(text, s, 800) * 0.94
function TLine({ hi = 0, ...q }) {
  const s = q.s || 19, W = txW(q.text, s), x0 = q.anchor === 'middle' ? q.x - W / 2 : q.anchor === 'end' ? q.x - W : q.x
  return <g>{hi * dflt(q.o) > 0.001 && glowBox(x0 - 4, q.y - s + 1, W + 8, s + 5, hi * dflt(q.o), 6, WARN, 3)}<TLine0 {...q} /></g>
}
const Pill = q => <Pill0 w={txW(q.text, q.s || 19)} {...q} />
// a cable: a wall cable (solid, thick, grey body) or a patch cord (thinner)
function Cable({ pts, d, wall, o = 1, p = 1, hi = 0, dash, warn, w }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const path = d || dOf(partialPts(pts, p))
  const W = w || (wall ? 7 : 4.4)
  return (
    <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {hi > 0.001 && <path d={path} stroke={WARN} strokeWidth={W + 11} opacity={0.35 * clamp(hi)} />}
      <path d={path} stroke={BG} strokeWidth={W + 3} opacity={dash ? 0 : 1} />
      <path d={path} stroke={warn > 0.5 ? WARN : wall ? SEC : PRI} strokeWidth={W} strokeDasharray={dash} />
    </g>
  )
}

// ====================================================================================================================
// PanelStrip — a 24-port copper patch panel seen from the front (numbered RJ45 jacks) or, turned round, from the back (24 slot
// blocks, no numbers). Desktop: one row; phone: two rows of 12.
// ====================================================================================================================
function stripGeo(P) {
  const n = Array.from({ length: 24 }, (_, i) => i)
  return P
    ? { box: [28, 130, 512, 254], ports: n.map(i => [55 + 39 * (i % 12), i < 12 ? 168 : 232]), numY: -16, q: 20 }
    : { box: [68, 150, 892, 230], ports: n.map(i => [112 + 32 * i, 202]), numY: -20, q: 20 }
}
// flip 0..1 (front → back); lit(i), hi(i), dash(i), numHi(i): 0..1 per port (index 0–23)
function PanelStrip({ P, o = 1, flip = 0, glow = 0, lit = () => 0, hi = () => 0, dash = () => 0, numHi = () => 0, nums = 1 }) {
  if (!(o > 0.001)) return null
  const G = stripGeo(P), [x0, y0, x1, y1] = G.box, cx = (x0 + x1) / 2
  const sq = flip > 0.001 && flip < 0.999 ? Math.max(0.02, Math.abs(Math.cos(Math.PI * flip))) : 1
  const back = flip > 0.5, tO = clamp((sq - 0.6) * 2.5)
  const ear = P ? 8 : 24
  return (
    <g opacity={o} data-obj="patch panel">
      {glowBox(cx - ((x1 - x0) / 2) * sq, y0, (x1 - x0) * sq, y1 - y0, glow, 6)}
      <g transform={sq < 1 ? `translate(${cx} 0) scale(${sq.toFixed(3)} 1) translate(${-cx} 0)` : undefined}>
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
        {!P && [x0 + ear, x1 - ear].map(x => <line key={x} x1={x} y1={y0 + 1} x2={x} y2={y1 - 1} stroke={SEC} strokeWidth="1.4" />)}
        {!P && [x0 + ear / 2, x1 - ear / 2].flatMap(x => [y0 + 18, y1 - 18].map(y => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill={BG} stroke={SEC} strokeWidth="1.6" />))}
        {G.ports.map(([px, py], i) => {
          const q = G.q, h = hi(i), l = lit(i), d = dash(i)
          return (
            <g key={i}>
              {h > 0.001 && <rect x={px - q / 2 - 5} y={py - q / 2 - 5} width={q + 10} height={q + 10} rx="6" fill={WARN} opacity={0.45 * clamp(h)} />}
              {back
                ? <g fill="none" stroke={SEC} strokeWidth="1.8"><rect x={px - q / 2} y={py - q / 2 - 14} width={q} height={q + 14} rx="2" fill={BG} />{[-6, -2, 2, 6].map(dx => <line key={dx} x1={px + dx} y1={py - q / 2 - 10} x2={px + dx} y2={py + q / 2 - 4} strokeWidth="1.5" stroke={PRI} opacity="0.7" />)}</g>
                : (
                  <g>
                    <rect x={px - q / 2} y={py - q / 2} width={q} height={q} rx="3" fill={l > 0.5 ? tint(OK, 30) : BG} stroke={l > 0.5 ? OK : d > 0.5 ? SEC : PRI} strokeWidth="2" strokeDasharray={d > 0.5 ? '4 3' : undefined} />
                    <path d={`M ${px - 5} ${py - 4} L ${px + 5} ${py - 4} L ${px + 5} ${py + 2} L ${px + 2} ${py + 2} L ${px + 2} ${py + 5} L ${px - 2} ${py + 5} L ${px - 2} ${py + 2} L ${px - 5} ${py + 2} Z`} fill="none" stroke={SEC} strokeWidth="1.4" opacity={d > 0.5 ? 0.4 : 1} />
                    {numHi(i) > 0.001 && <rect x={px - 15} y={py + G.numY - 18} width="30" height="23" rx="5" fill={WARN} opacity={0.4 * clamp(numHi(i))} />}
                    {nums > 0.001 && <Txt x={px} y={py + G.numY} s={P ? 19 : 20} w={700} o={tO * nums}>{i + 1}</Txt>}
                  </g>
                )}
            </g>
          )
        })}
      </g>
    </g>
  )
}

// ====================================================================================================================
// PunchZoom — a zoom on the panel's back: one cable's eight wires over a 110 block (press 0..1: the tool walks the slots and
// each closes behind it), then one contact cut open (one 0..1; drop 0..1 = the wire goes in, grip 0..1 = the metal closes on it)
// ====================================================================================================================
function PunchZoom({ P, box, o = 1, cableP = 1, fan = 0, press = 0, slotHi = 0, one = 0, drop = 0, grip = 0, coatO = 0, copperO = 0, toolO = 0, bob = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2
  const pitch = 26, sx = i => cx + (i - 3.5) * pitch
  const by = y0 + 72, bh = 44
  const done = i => clamp(press * 8.6 - i - 0.3)
  const many = 1 - clamp(one * 2), single = clamp(one * 2 - 1)
  const ti = clamp(press * 8.6 - 0.5, 0, 7)
  const ox = x0 + 84, oy = y0 + 98 // the single contact
  const wy = mix(oy - 62, oy + 24, drop), hw = mix(13.5, 11.5, grip)
  return (
    <g opacity={o} data-obj="zoom">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill={tint(SEC, 6)} stroke={SEC} strokeWidth="2" />
      {many > 0.001 && (
        <g opacity={many}>
          {glowBox(sx(0) - 14, by, 7 * pitch + 28, bh, slotHi, 4)}
          <rect x={sx(0) - 16} y={by} width={7 * pitch + 32} height={bh} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.2" />
          {cableP > 0.001 && <Cable wall w={16} pts={[[cx, y1 - 1], [cx, y1 - 28]]} p={cableP} />}
          {fan > 0.001 && Array.from({ length: 8 }, (_, i) => {
            const a = [cx + (i - 3.5) * 2, y1 - 28], ex = mix(a[0], sx(i), fan), ty = mix(a[1] - 8, mix(by - 10, by + 14, done(i)), fan)
            return <path key={i} d={`M ${a[0]} ${a[1]} C ${a[0]} ${a[1] - 16} ${ex} ${mix(a[1] - 6, by + bh + 26, fan)} ${ex} ${mix(a[1] - 8, by + bh, fan)} L ${ex} ${ty}`} fill="none" stroke={i % 2 ? SEC : PRI} strokeWidth="4" strokeDasharray={i % 2 ? '7 3' : undefined} strokeLinecap="round" />
          })}
          {Array.from({ length: 8 }, (_, i) => { const k = done(i), w = mix(8, 4, k); return <path key={`s${i}`} d={`M ${sx(i) - w - 2} ${by + 3} L ${sx(i) - 3.2} ${by + 18} L ${sx(i) - 3.2} ${by + bh - 5} M ${sx(i) + w + 2} ${by + 3} L ${sx(i) + 3.2} ${by + 18} L ${sx(i) + 3.2} ${by + bh - 5}`} fill="none" stroke={k > 0.5 ? OK : PRI} strokeWidth="2.6" strokeLinecap="round" /> })}
          <ShopGlyph kind="punch" x={sx(ti)} y={by - 34 - 8 * bob} s={1.45} o={toolO} />
        </g>
      )}
      {single > 0.001 && (
        <g opacity={single}>
          <circle cx={ox} cy={wy} r="27" fill={tint(SEC, 45)} stroke={SEC} strokeWidth="2.4" />
          {[-1, 1].map(sg => <path key={sg} d={`M ${ox + sg * 62} ${oy - 34} L ${ox + sg * 44} ${oy - 34} L ${ox + sg * hw} ${oy + 4} L ${ox + sg * hw} ${oy + 72} L ${ox + sg * 62} ${oy + 72} Z`} fill={tint(PRI, 16)} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />)}
          {grip > 0.001 && <circle cx={ox} cy={wy} r={12 + 8 * grip} fill={WARN} opacity={0.4 * grip} />}
          <circle cx={ox} cy={wy} r="12" fill={PRI} stroke={BG} strokeWidth="1.5" />
          <g stroke={SEC} strokeWidth="1.8" fill="none">
            {coatO > 0.001 && <path d={`M ${ox + 24} ${wy - 13} L ${x0 + 154} ${y0 + 54}`} opacity={coatO} />}
            {copperO > 0.001 && <path d={`M ${ox + 11} ${wy + 5} L ${x0 + 154} ${y0 + 130}`} opacity={copperO} />}
          </g>
          {copperO > 0.001 && <circle cx={ox + 11} cy={wy + 5} r="2.6" fill={SEC} opacity={copperO} />}
          <circle cx={ox} cy={wy} r="27" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="4 5" opacity={0.8 * clamp(drop * 3 - 2)} />
          <Txt x={x0 + 164} y={y0 + 60} s={P ? 19 : 20} anchor="start" o={coatO}>plastic coat</Txt>
          <Txt x={x0 + 164} y={y0 + 137} s={P ? 19 : 20} anchor="start" o={copperO}>copper</Txt>
        </g>
      )}
    </g>
  )
}

// a cable's end tested by bending: kind 'solid' (one thick wire: it cracks) or 'stranded' (thin wires: they flex). bend −1..1
function BendTest({ P, x, y, kind, o = 1, bend = 0, crack = 0, ok = 0, label }) {
  if (!(o > 0.001)) return null
  const L = P ? 62 : 72, j = P ? 58 : 66
  const tip = [x + 8 + L * Math.cos(bend * 0.9), y - L * Math.sin(bend * 0.9)]
  const mid = [x + 8 + L * 0.45, y]
  const wire = dy => `M ${x} ${y + dy} Q ${mid[0]} ${mid[1] + dy} ${tip[0].toFixed(1)} ${(tip[1] + dy).toFixed(1)}`
  return (
    <g opacity={o} data-obj={`${kind} cable`}>
      <rect x={x - j} y={y - 14} width={j} height="28" rx="6" fill={tint(SEC, 28)} stroke={SEC} strokeWidth="2.4" />
      {kind === 'solid'
        ? <path d={wire(0)} fill="none" stroke={PRI} strokeWidth="9" strokeLinecap="round" />
        : [-7.5, -5, -2.5, 0, 2.5, 5, 7.5].map(dy => <path key={dy} d={wire(dy)} fill="none" stroke={PRI} strokeWidth="1.9" strokeLinecap="round" />)}
      {crack > 0.001 && (() => { const qx = 0.25 * x + 0.5 * mid[0] + 0.25 * tip[0], qy = 0.25 * y + 0.5 * mid[1] + 0.25 * tip[1]; return <g opacity={crack}><path d={`M ${qx - 2} ${qy - 13} L ${qx + 5} ${qy - 4} L ${qx - 4} ${qy + 3} L ${qx + 3} ${qy + 13}`} fill="none" stroke={BG} strokeWidth="7" /><path d={`M ${qx - 2} ${qy - 13} L ${qx + 5} ${qy - 4} L ${qx - 4} ${qy + 3} L ${qx + 3} ${qy + 13}`} fill="none" stroke={WARN} strokeWidth="3.4" strokeLinejoin="round" /></g> })()}
      <OkDot x={x + 8 + L + 20} y={y + 24} o={ok} />
      <Lt x={x} y={y + 50} s={P ? 19 : 20} w={700}>{label}</Lt>
    </g>
  )
}

// the switch as a plain bar with its name
function SwitchBar({ P, box, o = 1, lit = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, fs = P ? 19 : 20, tx = x0 + 14
  return (
    <g opacity={o} data-obj="switch">
      <RackArt kind="switch" x0={x0} x1={x1} y0={y0} h={y1 - y0} art={[tx + bw('switch', fs, 800) + 14, x1 - 12]} hi={hi} lights={lit} />
      <Txt x={tx} y={(y0 + y1) / 2 + 7} s={fs} w={800} anchor="start">switch</Txt>
    </g>
  )
}

// ====================================================================================================================
// 16 · panel — The patch panel (`patch-panel`)
// ====================================================================================================================
// the middle of the switch bar's top-row port i (RackArt's own spacing for a two-row switch)
function swPort(P, box, i) {
  const [x0, y0, x1, y1] = box, a0 = x0 + 28 + bw('switch', P ? 19 : 20, 800), a1 = x1 - 12, aw = a1 - a0, up = Math.min(30, aw * 0.2)
  const q = Math.min(8, (y1 - y0) * 0.22), k = Math.min(24, Math.floor((aw - up) / Math.max(q * 1.4, 6)))
  return [a0 + ((aw - up) / k) * (i + 0.5), (y0 + y1) / 2 - q * 0.75]
}
function panelGeo(P) {
  const sw = P ? [120, 440, 420, 484] : [440, 320, 860, 364], [X, Y] = swPort(P, sw, 4)
  return P
    ? { count: [270, 294], zoom: [36, 332, 336, 520], punched: [40, 316], tool: [348, 380], contacts: [186, 546], pairs: [[36, 560, 504, 596], [36, 602, 504, 638]],
      reasons: [[40, 566], [40, 596], [40, 626]], sw, bypass: [[516, 290], [446, 290], [446, 410], [330, 410], [330, 440]], bypassQ: [446, 350], bypassL: [505, 316], ends: [[88, 344], [256, 344]],
      roomY: [76, 124], rooms: [[30, 116], [342, 428]], portTop: 144, cordA: [[55, 174], [55, 190], [16, 190], [16, 424], [X, 424], [X, Y]], cordB: [[367, 174], [367, 190], [387, 190], [387, 424], [X, 424], [X, Y]], okAt: [409, 276],
      patched: [270, 512], label: [270, 336], parts: [[150, 390], [270, 390], [390, 390]], count16: [36, 450], spare: [504, 450], strip: 568, isnt: [270, 316], tiles: [[36, 336, 504, 408], [36, 420, 504, 492], [36, 504, 504, 576]] }
    : { count: [480, 276], zoom: [60, 296, 360, 486], punched: [384, 330], tool: [384, 372], contacts: [210, 509], pairs: [[392, 300, 892, 380], [392, 398, 892, 478]],
      reasons: [[60, 330], [60, 390], [60, 450]], sw, bypass: [[912, 276], [650, 276], [650, 320]], bypassQ: [650, 292], bypassL: [890, 264], ends: [[530, 440], [742, 440]],
      roomY: [74, 132], rooms: [[74, 194], [330, 450]], portTop: 167, cordA: [[112, 208], [112, 262], [X, 262], [X, Y]], cordB: [[368, 208], [368, 262], [X, 262], [X, Y]], okAt: [390, 248],
      patched: [660, 440], label: [620, 324], parts: [[490, 378], [620, 378], [750, 378]], count16: [440, 424], spare: [880, 424], strip: 450, isnt: [480, 288], tiles: [[60, 312, 320, 456], [350, 312, 610, 456], [640, 312, 900, 456]] }
}
const REASONS = ['1 solid vs stranded', '2 moves = one cord', '3 labels']
function PanelScene({ A, P, t }) {
  const G = panelGeo(P), S = stripGeo(P), fs = P ? 19 : 20, b = A.b, T = clk(A)
  const stripO = 1 - pp(A, 'cords6', 0.35)
  // front → back (b0) → front (b2)
  const turned = pp(A, 'turn0', 0.6, 0, lin) * (1 - pp(A, 'straight2', 0.6, -0.9, lin))
  const zoomO = pp(A, 'punched0', 0.4) * (1 - pp(A, 'straight2', 0.35, -0.9))
  const press = pp(A, 'pressed0', 1.7, 0.05, lin)
  const one = pp(A, 'cuts1', 0.6, -2.2, lin), drop = pp(A, 'cuts1', 1.7, -1.1), grip = pp(A, 'grips1', 0.45)
  const pairO = pp(A, 'match1', 0.4) * (1 - pp(A, 'straight2', 0.35, -0.9))
  const swO = pp(A, 'straight2', 0.35, 0.15) * (1 - pp(A, 'order4', 0.35))
  const endsOut = 1 - pp(A, 'still2', 0.35)
  const reasonsO = 1 - pp(A, 'lab4', 0.3)
  const roomsO = pp(A, 'fourteen3', 0.4) * (1 - pp(A, 'order4', 0.35))
  const move = pp(A, 'move3', 0.8), pcK = pp(A, 'eighteen3', 0.9, 0.1)
  const labelO = pp(A, 'two4', 0.35) * (1 - pp(A, 'isnt5', 0.35))
  // ports
  const s24 = since(A, 'twentyfour0'), wave = i => (Number.isFinite(s24) && s24 >= 0 ? clamp((s24 - i * 0.045) / 0.1) : 0)
  const s16 = since(A, 'sixteen4'), s8 = since(A, 'eight4'), sp = since(A, 'eight4k2'), sT = since(A, 'tidy5')
  const inB4 = b === 4 || (b === 5)
  const lit = i => {
    if (b === 0) return wave(i) > 0.5 && !on(A, 'turn0') ? 1 : 0
    if (b === 3) return (i === 0 && on(A, 'fourteen3') && !on(A, 'move3', 0.2)) || (i === 8 && on(A, 'move3', 0.7)) ? 1 : 0
    if (inB4) return i < 16 && s16 - i * 0.04 >= 0 ? 1 : 0
    return 0
  }
  const dash = i => (inB4 && i >= 16 && sp - (i - 16) * 0.05 >= 0 ? 1 : 0)
  const hi = i => {
    if (b === 0) return Number.isFinite(s24) && s24 < 1e5 ? bump(s24 - i * 0.045, 0.5) : 0
    if (b === 3) return (i === 0 ? glowOn(A, 'fourteen3', 1.4) : 0) + (i === 8 ? Math.max(glowOn(A, 'own3', 2.4), bmp(A, 'move3', 1, 0.6)) : 0)
    if (b === 4) return i === 6 ? glowOn(A, 'port4k2', 1.8) : 0
    return 0
  }
  const numHi = i => (b === 5 && Number.isFinite(sT) && sT >= 0 ? bump(sT - i * 0.07, 0.55) : 0)
  // the wall cables behind the panel: port 1 (still2), port 9 (eighteen3), all 16 (end5)
  const wallO = i => {
    const p5 = b === 5 ? pp(A, 'end5', 0.4, -1.1 + i * 0.03) : 0
    if (i === 0) return Math.max(b <= 4 ? pp(A, 'still2', 0.35) * (1 - pp(A, 'order4', 0.35)) : 0, p5)
    if (i === 8) return Math.max(b <= 4 ? pp(A, 'eighteen3', 0.35, 0.2) * (1 - pp(A, 'order4', 0.35)) : 0, p5)
    return p5
  }
  const cordSway = b === 2 && on(A, 'moving2') && !A.reduced ? Math.sin(since(A, 'moving2') * 9) * 12 : 0
  const cordO = (b === 2 ? pp(A, 'moving2', 0.25, -0.5) : 1) * (b >= 2 ? 1 : 0) * (1 - pp(A, 'order4', 0.35))
  const mv = (a, c) => a.map((p, i) => { const q = lerpP(p, c[i], move); return i < 2 ? [q[0], q[1] + (P ? 0 : 26) * Math.sin(Math.PI * move)] : q })
  const cordPts = P
    ? move < 0.5 ? G.cordA.map((p, i) => (i < 2 && move > 0 ? [p[0], p[1] + 30 * move] : p)) : G.cordB
    : mv(G.cordA, G.cordB)
  const pBox = i => { const [a, , c] = [G.rooms[i][0], 0, G.rooms[i][1]]; return [a, G.roomY[0], c, G.roomY[1]] }
  const pcAt = i => [G.rooms[i][0] + (P ? 22 : 32), (G.roomY[0] + G.roomY[1]) / 2 + (P ? 2 : 0)]
  const pc = lerpP(pcAt(0), pcAt(1), pcK)
  const cordKey = P && move > 0 && move < 1
  const ch = P ? 24 * 0.6 * 1.7 : 24 // the big label's character width (mono 40)
  const LX = G.label[0], lp = [LX - 2 * ch, LX - ch, LX + 1.5 * ch]
  return (
    <g>
      {/* wall cables come down behind the panel */}
      {S.ports.slice(0, 16).map(([px], i) => { const o = wallO(i) * stripO, x = px + (P && i >= 12 ? 14 : 0); return o > 0.001 ? <Cable key={i} wall w={i === 0 || i === 8 || b === 5 ? 6 : 5} pts={[[x, b === 5 ? (P ? 84 : 82) : b === 2 || (b === 3 && roomsO < 0.5) ? (P ? 72 : 76) : G.roomY[1]], [x, S.box[1] + 4]]} o={o} hi={b === 3 && i === 8 ? glowOn(A, 'own3', 2.4) : b === 5 ? glowOn(A, 'end5', 2.2) : 0} /> : null })}
      <PanelStrip P={P} o={stripO} flip={turned} glow={glowOn(A, 'copper0', 1.4)} lit={lit} hi={hi} dash={dash} numHi={numHi} />
      {b === 0 && <TLine x={G.count[0]} y={G.count[1]} text="24 or 48 ports" p={tpc(A, 'twentyfour0', '24 or 48 ports')} o={1 - pp(A, 'turn0', 0.3)} anchor="middle" s={fs} w={800} />}
      {/* b0–b1: the punch-down */}
      {zoomO > 0.001 && (
        <g>
          <g opacity={zoomO}>
            <Cable wall w={P ? 6 : 7} pts={P ? [[S.ports[14][0], 640], [S.ports[14][0], 526], [350, 526], [350, 290], [172, 290], [172, 236]].slice(3) : [[176, 296], [176, 212]]} p={pp(A, 'punched0', 0.5)} o={P ? 0 : 1} />
            {P && <path d={`M 126 242 L 48 332 M 140 242 L 322 332`} stroke={SEC} strokeWidth="1.6" strokeDasharray="5 5" fill="none" />}
            {!P && <path d={`M 166 214 L 72 296 M 186 214 L 348 296`} stroke={SEC} strokeWidth="1.6" strokeDasharray="5 5" fill="none" />}
          </g>
          <PunchZoom P={P} box={G.zoom} o={zoomO} cableP={pp(A, 'punched0', 0.5, 0.2)} fan={pp(A, 'eight0', 0.6)} press={press} slotHi={glowOn(A, 'slots0', 1.2)} toolO={pp(A, 'pressed0', 0.25, -0.3)} bob={press > 0.01 && press < 0.99 && !A.reduced ? Math.abs(Math.sin(press * Math.PI * 8.6)) : 0} one={one} drop={drop} grip={grip} coatO={pp(A, 'cuts1', 0.3, 0.5)} copperO={pp(A, 'grips1', 0.3, 0.3)} />
          <TLine x={G.punched[0]} y={G.punched[1]} text="punched down" p={tpc(A, 'punched0', 'punched down')} s={fs} w={800} o={1 - pp(A, 'cuts1', 0.3, -2.4)} />
          <g opacity={(b === 0 ? pp(A, 'punchdown0', 0.2, -0.1) : 1) * (1 - pp(A, 'cuts1', 0.3, -2.4))}>
            {P ? <g><Lt x={G.tool[0]} y={G.tool[1]} s={fs} w={800} anchor="start">punch-down</Lt><Lt x={G.tool[0]} y={G.tool[1] + 26} s={fs} w={800} anchor="start">tool</Lt></g> : <Lt x={G.tool[0]} y={G.tool[1]} s={fs} w={800} anchor="start">punch-down tool</Lt>}
          </g>
          <TLine x={G.contacts[0]} y={G.contacts[1]} text="110 contacts" p={tpc(A, 'oneten1', '110 contacts')} o={zoomO} anchor="middle" s={fs} w={800} hi={glowOn(A, 'oneten1', 1.3)} />
          <OkDot x={G.zoom[0] + 254} y={G.zoom[1] + 130} o={pp(A, 'grips1', 0.3, 0.4) * zoomO} />
          {pairO > 0.001 && [['back1', 0], ['crimper1', 1]].map(([k, r]) => {
            const [x0, y0, x1, y1] = G.pairs[r], cy = (y0 + y1) / 2, ko = pp(A, k, 0.35), plug = pp(A, 'plug1', 0.2, -0.2)
            const lo = r ? plug : ko, to = r ? ko : pp(A, 'back1', 0.35, 0.9)
            const left = r ? 'plug on a cord' : 'back of a panel', right = r ? 'crimper' : 'punch-down tool'
            const mx = P ? x0 + 232 : x0 + 256
            return (
              <g key={k} opacity={pairO} data-obj="pair">
                {glowBox(x0, y0, x1 - x0, y1 - y0, glowOn(A, k, 1.4), 10)}
                <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill={SURF} stroke={ko > 0.5 ? PRI : SEC} strokeWidth="2" strokeDasharray={ko > 0.5 ? undefined : '7 6'} />
                <g opacity={lo}>
                  {r ? <Plug kind="rj45" x={x0 + (P ? 28 : 42)} y={cy} s={P ? 0.7 : 1.1} lit={8} /> : <RackArt kind="patch" x0={x0 + (P ? 10 : 12)} x1={x0 + (P ? 48 : 72)} y0={cy - 11} h={22} art={[x0 + (P ? 12 : 16), x0 + (P ? 46 : 68)]} />}
                  <Txt x={x0 + (P ? 56 : 82)} y={cy + 7} s={fs} w={800} anchor="start">{left}</Txt>
                </g>
                <path d={`M ${mx - 18} ${cy} L ${mx + 8} ${cy} M ${mx} ${cy - 7} L ${mx + 8} ${cy} L ${mx} ${cy + 7}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(lo, to)} />
                <g opacity={to}>
                  <ShopGlyph kind={r ? 'crimper' : 'punch'} x={mx + (P ? 30 : 34)} y={cy} s={P ? 0.8 : 1.3} />
                  <Txt x={mx + (P ? 48 : 56)} y={cy + 7} s={fs} w={800} anchor="start">{right}</Txt>
                </g>
              </g>
            )
          })}
        </g>
      )}
      {/* b2–b4: three reasons */}
      {b >= 2 && reasonsO > 0.001 && b < 5 && REASONS.map((r, i) => {
        const [x, y] = G.reasons[i], k = ['solid2', 'change3', 'order4'][i]
        return (
          <g key={i} opacity={reasonsO * pp(A, 'three2', 0.3, i * 0.18)}>
            {glowBox(x - 5, y - 20, 26, 26, glowOn(A, k, 1.4), 13)}<circle cx={x + 8} cy={y - 7} r="13" fill={SURF} stroke={on(A, k) ? PRI : SEC} strokeWidth="2.2" />
            <Txt x={x + 8} y={y} s={19} w={800}>{i + 1}</Txt>
            {on(A, k) ? <TLine x={x + 30} y={y} text={r.slice(2)} p={tpc(A, k, r.slice(2))} s={fs} w={800} /> : <line x1={x + 30} y1={y} x2={x + 150} y2={y} stroke={SEC} strokeWidth="2" strokeDasharray="7 6" />}
          </g>
        )
      })}
      {swO > 0.001 && b >= 2 && b < 5 && (
        <g>
          <Cable wall pts={G.bypass} p={pp(A, 'straight2', 0.7, 0.2)} o={endsOut * swO} dash="10 8" />
          <OnPill x={G.bypassL[0]} y={G.bypassL[1]} text="wall cable" anchor="end" s={fs} o={pp(A, 'straight2', 0.3, 0.5) * endsOut} />
          <Pill x={G.bypassQ[0]} y={G.bypassQ[1]} text="?" tone="warn" o={pp(A, 'straight2', 0.3, 0.8) * endsOut} />
          <SwitchBar P={P} box={G.sw} o={swO} lit={b === 3 ? 1 : 0} />
          <BendTest P={P} x={G.ends[0][0]} y={G.ends[0][1]} kind="solid" o={pp(A, 'solid2', 0.35) * endsOut} label="solid" bend={(() => { const s = since(A, 'cracks2') + 1.7; return s > 0 && s < 1e5 && !A.reduced ? (s < 2 ? Math.sin((s / 2) * Math.PI * 4) * 0.8 : 0.35 * clamp((s - 2) / 0.2)) : 0 })()} crack={pp(A, 'cracks2', 0.2, 0.1)} />
          <BendTest P={P} x={G.ends[1][0]} y={G.ends[1][1]} kind="stranded" o={pp(A, 'stranded2', 0.35) * endsOut} label="stranded" bend={(() => { const s = since(A, 'flex2') + 0.6; return s > 0 && s < 2.2 && !A.reduced ? Math.sin((s / 2.2) * Math.PI * 4) * 0.9 * (1 - s / 2.6) : 0 })()} ok={pp(A, 'flex2', 0.3, 0.9)} />
        </g>
      )}
      {/* the cord in front, the rooms behind */}
      {cordO > 0.001 && b < 5 && (
        <g>
          <Cable pts={cordPts} d={cordSway ? `M ${cordPts[0][0]} ${cordPts[0][1]} ${cordPts.slice(1, -1).map(p => `L ${(p[0] + (P ? cordSway * 0.4 : 0)).toFixed(1)} ${(p[1] + cordSway).toFixed(1)}`).join(' ')} L ${cordPts[cordPts.length - 1].join(' ')}` : undefined} o={cordO * (cordKey ? 0.6 + 0.4 * Math.abs(move * 2 - 1) : 1)} hi={b === 3 ? Math.max(glowOn(A, 'move3', 1.6), glowOn(A, 'already3', 2)) : 0} />
          <rect x={G.cordA[G.cordA.length - 1][0] - 5} y={G.cordA[G.cordA.length - 1][1] - 6} width="10" height="11" rx="2" fill={PRI} opacity={cordO} />
          {(b === 2 || (b === 3 && roomsO < 0.99)) && (
            <g opacity={pp(A, 'still2', 0.3, 0.1) * (1 - roomsO)}>
              {/* a pin through the wall cable: it stays put */}
              <g transform={`translate(${S.ports[0][0]} ${P ? 104 : 118})`} data-obj="pin"><path d="M 5 -5 L 17 -17" stroke={PRI} strokeWidth="3" strokeLinecap="round" /><circle cx="0" cy="0" r="3" fill={PRI} /><circle cx="20" cy="-20" r="8" fill={WARN} stroke={PRI} strokeWidth="2" /></g>
              <Lt x={S.ports[0][0] + 36} y={P ? 110 : 122} s={fs} w={800} anchor="start">held still</Lt>
            </g>
          )}
        </g>
      )}
      {roomsO > 0.001 && b < 5 && (
        <g opacity={roomsO}>
          {[0, 1].map(i => {
            const [x0, y0, x1, y1] = pBox(i), ko = i ? pp(A, 'eighteen3', 0.35) : 1
            return (
              <g key={i} opacity={ko} data-obj="room">
                {glowBox(x0, y0, x1 - x0, y1 - y0, glowOn(A, i ? 'eighteen3' : 'fourteen3', 1.4), 6)}
                <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="6" fill="none" stroke={SEC} strokeWidth="2" />
                <Txt x={x1 - (P ? 8 : 12)} y={(y0 + y1) / 2 + 7} s={fs} w={800} anchor="end">{i ? '218' : '214'}</Txt>
              </g>
            )
          })}
          <Dev type="pc" x={pc[0]} y={pc[1] - (P ? 22 : 34) * Math.sin(Math.PI * pcK) * 0} s={P ? 0.5 : 0.68} t={T} reduced={A.reduced} />
        </g>
      )}
      {/* the what-if: a cord from port 9 is already there, so nothing moves */}
      {b === 3 && on(A, 'already3') && (
        <g opacity={pp(A, 'already3', 0.25)}>
          <OkDot x={G.okAt[0]} y={G.okAt[1]} r={11} o={1} />
          <Pill x={G.patched[0]} y={G.patched[1]} text="already patched? move nothing" s={fs} tone="ok" />
        </g>
      )}
      {/* b4: the label taken apart */}
      {labelO > 0.001 && b >= 4 && (
        <g opacity={labelO}>
          <rect x={LX - 2.5 * ch - 16} y={G.label[1] - 40} width={5 * ch + 32} height="54" rx="8" fill={SURF} stroke={PRI} strokeWidth="2.4" />
          <Txt x={LX} y={G.label[1]} s={40} w={800} mono>2A-07</Txt>
          {[['floor4', 'floor 2', 1, 0], ['panel4', 'panel A', 1, 1], ['port4k2', 'port 7', 2, 2]].map(([k, text, n, i]) => {
            const [x, y] = G.parts[i], w = n * ch - 6, o = pp(A, k, 0.25)
            return o > 0.001 && (
              <g key={k} opacity={o}>
                <path d={`M ${lp[i] - w / 2} ${G.label[1] + 5} L ${lp[i] + w / 2} ${G.label[1] + 5}`} stroke={WARN} strokeWidth="4" strokeLinecap="round" />
                <path d={`M ${lp[i]} ${G.label[1] + 18} L ${x} ${y - 20}`} stroke={SEC} strokeWidth="2" />
                <TLine x={x} y={y} text={text} anchor="middle" s={fs} w={800} hi={glowOn(A, k, 1)} />
              </g>
            )
          })}
        </g>
      )}
      {b === 4 && S.ports.slice(0, 16).filter((_, i) => i % 2 === 0).map(([px, py], i) => { const k = Number.isFinite(s8) ? clamp((s8 - i * 0.12) / 0.2) : 0; return k > 0.001 ? <path key={i} d={`M ${px - 11} ${py + 13} L ${px - 11} ${py + 13 + 6 * k} L ${px + (P ? 50 : 43)} ${py + 13 + 6 * k} L ${px + (P ? 50 : 43)} ${py + 13}`} fill="none" stroke={WARN} strokeWidth="3" strokeLinejoin="round" opacity={k} /> : null })}
      {b >= 4 && b < 6 && (
        <g opacity={1 - pp(A, 'isnt5', 0.35)}>
          <TLine x={G.count16[0]} y={G.count16[1]} text={P ? '8 rooms × 2 = 16' : '8 rooms × 2 jacks = 16'} p={tpc(A, 'eight4', '8 rooms × 2 jacks = 16', 0, 9)} s={fs} w={800} hi={glowOn(A, 'sixteen4', 1.4)} />
          <TLine x={G.spare[0]} y={G.spare[1]} text="8 spare" anchor="end" p={tpc(A, 'eight4k2', '8 spare')} s={fs} w={800} hi={glowOn(A, 'eight4k2', 1.2)} />
          <LabStrip P={P} y={G.strip} lab={35} text="step 6 · label the panel" p={tpc(A, 'lab4', 'Lab 35 · step 6 · label the panel', 0.2, 30)} o={pp(A, 'lab4', 0.3, 0.2)} sub={P ? '24 rows: label, room, port' : '24 rows: label, room, switch port'} subP={on(A, 'map4', -0.3) ? 1 : 0} />
        </g>
      )}
      {/* b5: what it isn't */}
      {b === 5 && (
        <g>
          <TLine x={G.isnt[0]} y={G.isnt[1]} text="not a powered device" anchor="middle" p={tpc(A, 'isnt5', 'not a powered device', 0.1)} s={fs} w={800} />
          {['power5', 'boost5', 'turn5'].map((k, i) => {
            const [x0, y0, x1, y1] = G.tiles[i], ko = pp(A, k, 0.35), ix = P ? x0 + 72 : (x0 + x1) / 2, iy = P ? (y0 + y1) / 2 : y0 + 50, s = since(A, k)
            const lines = [['no power,', 'no electronics'], ['no boost'], ['copper in,', 'copper out']][i]
            const tx = P ? x0 + 172 : (x0 + x1) / 2, ty = P ? (y0 + y1) / 2 + 7 - (lines.length - 1) * 13 : y0 + (lines.length > 1 ? 104 : 116)
            const wv = `q 7 -14 14 0 t 14 0 t 14 0`
            const run = Number.isFinite(s) && s >= 0 && s < 1e5 && !A.reduced ? (s * 0.6) % 1 : 0.5
            return (
              <g key={k} opacity={pp(A, 'isnt5', 0.3, 0.2 + i * 0.1)} data-obj="tile">
                <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill={ko > 0.5 ? SURF : 'none'} stroke={ko > 0.5 ? PRI : SEC} strokeWidth="2" strokeDasharray={ko > 0.5 ? undefined : '7 6'} />
                <g opacity={ko}>
                  {i === 0 && <g><StoryGlyph kind="power" x={ix} y={iy} s={1.4} /><XBadge x={ix + 24} y={iy + 12} s={0.72} tone="neutral" /></g>}
                  {i > 0 && (
                    <g fill="none" strokeLinecap="round">
                      <rect x={ix - 13} y={iy - 24} width="26" height="48" rx="4" fill={tint(SEC, 14)} stroke={PRI} strokeWidth="2.4" />
                      {i === 1
                        ? <g stroke={PRI} strokeWidth="3"><path d={`M ${ix - 62} ${iy} ${wv}`} opacity={0.35 + 0.65 * (run < 0.5 ? 1 : 0.3)} /><path d={`M ${ix + 20} ${iy} ${wv}`} opacity={0.35 + 0.65 * (run >= 0.5 ? 1 : 0.3)} /></g>
                        : <g><path d={`M ${ix - 62} ${iy} L ${ix - 14} ${iy}`} stroke={PRI} strokeWidth="6" /><path d={`M ${ix + 14} ${iy} L ${ix + 62} ${iy}`} stroke={PRI} strokeWidth="6" /><circle cx={ix - 58 + 116 * run} cy={iy} r="5.5" fill={WARN} /></g>}
                    </g>
                  )}
                  {lines.map((l, j) => <Txt key={j} x={tx} y={ty + j * 26} s={fs} w={800} anchor={P ? 'start' : 'middle'}>{l}</Txt>)}
                </g>
              </g>
            )
          })}
        </g>
      )}
      {b === 6 && <CordSlice A={A} P={P} />}
      <OrderTracker P={P} fill={[1, 1, 1, 1, 0, 0]} teaching={4} pPillO={lanePill(A, ['five0'])} pulse={[0, 0, 0, 0, glowOn(A, 'five0', 1.6), 0]} />
    </g>
  )
}
// b6: a slice of the rack (panel, cable manager, switch) with its cords: gathered, then a tangle
function CordSlice({ A, P }) {
  const R = P ? { x: 36, w: 468, y1: 452, u: 74 } : { x: 220, w: 520, y1: 400, u: 82 }
  const a0 = R.x + 34, a1 = R.x + R.w - 34, fs = P ? 19 : 20
  const pY = R.y1 - 2.5 * R.u, mY = R.y1 - 1.5 * R.u, sY = R.y1 - 0.5 * R.u
  const pX = i => a0 + ((a1 - a0) / 24) * (i + 0.5), gap = (a1 - a0 - 30) / 24, sX = i => a0 + gap * (i + 0.5)
  const PORTS = [1, 4, 7, 11, 14, 18, 21]
  const gather = pp(A, 'manager6', 0.8), tan = pp(A, 'tangle6', 0.7), pull = pp(A, 'pull6', 0.7, 0.05), reach = pp(A, 'easy6', 0.45, -0.3)
  const o = pp(A, 'cords6', 0.35, 0.1)
  const tw = i => (i * 37) % 11
  const cord = (n, i) => {
    const a = [pX(n), pY + 4], z = [sX((n * 5 + 3) % 23), sY - 7]
    const loose = [a, [a[0] + 6, pY + 40], [mix(a[0], z[0], 0.4) + 14, mY + (i % 2 ? 18 : -8)], [z[0] - 10, sY - 44], z]
    const neat = [a, [a[0], mY - 6], [mix(a[0], z[0], 0.5), mY + 2], [z[0], mY + 8], z]
    const mess = [a, [a[0] + (i % 2 ? 46 : -34), mY + 4 + tw(i) * 2], [mix(a[0], z[0], 0.3) + (i % 3 - 1) * 60, R.y1 + 18 + tw(i) * 2.4], [z[0] + (i % 2 ? -52 : 44), sY + 26 - tw(i)], z]
    let pts = loose.map((p, j) => lerpP(lerpP(p, neat[j], gather), mess[j], tan))
    if (i === 3) { const to = [R.x + R.w + (P ? -52 : 50), R.y1 + (P ? 86 : 46)]; pts = pts.map((p, j) => (j < 3 ? p : lerpP(p, [to[0] - (j === 3 ? 60 : 0), to[1] + (j === 3 ? 6 : 0)], pull))) }
    return pts
  }
  const handAt = P ? lerpP([516, 560], [sX(12) + 26, sY + 22], reach) : lerpP([860, 470], [sX(12) + 34, sY + 20], reach)
  const hand = lerpP(handAt, [R.x + R.w + (P ? -36 : 66), R.y1 + (P ? 92 : 52)], pull)
  const bl = pp(A, 'blocks6', 0.35), yB = R.y1 + (P ? 48 : 46)
  const mir = P ? [270, 158] : [836, 220]
  return (
    <g>
      <RackElevation P={P} t={clk(A)} reduced={A.reduced} o={o} x={R.x} w={R.w} y1={R.y1} u={R.u} n={3} items={[
        { id: 'p', at: 3, h: 1, kind: 'patch', artX: [a0, a1] },
        { id: 'm', at: 2, h: 1, kind: 'manager', hi: glowOn(A, 'manager6', 2), artX: [a0, a1] },
        { id: 's', at: 1, h: 1, kind: 'switch', artX: [a0, a1] },
      ]} />
      <g opacity={o}>
        {PORTS.map((n, i) => <Cable key={n} d={smooth(cord(n, i))} warn={tan} w={4} hi={0} />)}
        {PORTS.map((n, i) => { const x = sX((n * 5 + 3) % 23), off = i === 3 ? pp(A, 'pull6', 0.15, 0.35) : 0; return <circle key={`l${n}`} cx={x} cy={sY - 21} r="4.2" fill={off > 0.5 ? BG : OK} stroke={off > 0.5 ? SEC : BG} strokeWidth="1.8" /> })}
      </g>
      <TLine x={P ? 270 : 480} y={R.y1 - 3 * R.u - 18} text="cable manager" anchor="middle" s={fs} w={800} p={tpc(A, 'manager6', 'cable manager')} o={1} hi={glowOn(A, 'manager6', 1.6)} />
      <g opacity={io(A, 'pretty6', 'easy6', 0.25, 0.3)}>
        <ShopGlyph kind="mirror" x={mir[0] - (P ? 0 : 0)} y={mir[1]} s={P ? 1.3 : 1.7} /><XBadge x={mir[0] + 26} y={mir[1] + 14} s={0.72} tone="neutral" />
      </g>
      {bl > 0.001 && [0.22, 0.5, 0.78].map((f, i) => <AirStream key={i} pts={[[R.x + R.w * f, P ? 610 : 516], [R.x + R.w * f, yB]]} o={bl * (P && i === 2 ? 1 - reach : 1)} t={clk(A) + i * 0.2} reduced={A.reduced} />)}
      <OnPill x={P ? 90 : 250} y={P ? 570 : 480} text={P ? 'no air' : 'air blocked'} anchor={P ? 'middle' : 'end'} s={fs} w={800} stroke={WARN} o={P ? 0 : bl} />
      {P && <OnPill x={270} y={636} text="air blocked" s={fs} w={800} stroke={WARN} o={bl} />}
      <ShopGlyph kind="hand" x={hand[0] + 16} y={hand[1]} s={-1.5} o={reach} rot={0} />
      <OnPill x={P ? 506 : 928} y={P ? 486 : 408} text="the wrong one" anchor="end" s={fs} w={800} stroke={WARN} o={pp(A, 'pull6', 0.2)} />
    </g>
  )
}


// ====================================================================================================================
// FiberBox — a 1U fiber enclosure seen from above with its lid open. Points are (u, v): u runs with the light (x on desktop,
// y on phones), v across the strands, so one set of rules draws both layouts.
// ====================================================================================================================
const LANES = [-54, -18, 18, 54], TIGHT = [-76, -60, -44, -28]
function fiberGeo(P) {
  return P
    ? { P, axis: 170, box: [40, 140, 500, 512], in0: 96, back: 140, front: 512, clamp: [154, 178], fan: 206, tray: [232, 396], trayV: [-100, 100], join: 314, coil: [274, 354], coilR: 38, lc: 470, cass: [400, 494], plug: [300, 386] }
    : { P, axis: 260, box: [110, 120, 620, 400], in0: 24, back: 110, front: 620, clamp: [126, 152], fan: 184, tray: [226, 434], trayV: [-94, 94], join: 330, coil: [278, 382], coilR: 46, lc: 572, cass: [452, 602], plug: [320, 438] }
}
const uv = (G, u, v) => (G.P ? [G.axis + v, u] : [u, G.axis + v])
const uvRect = (G, u0, v0, u1, v1) => { const a = uv(G, u0, v0), c = uv(G, u1, v1); return { x: Math.min(a[0], c[0]), y: Math.min(a[1], c[1]), width: Math.abs(a[0] - c[0]), height: Math.abs(a[1] - c[1]) } }
// lane i's middle line: from the fan, straight (tight = 0) or gathered through the tray's splice holder (tight = 1), to the LC end
function lanePts(G, i, tight) {
  const w = LANES[i], v = mix(w, TIGHT[i], tight), c = (i - 1.5) * 4
  return [[G.clamp[1], c], [G.fan, mix(c, v, 0.92)], [G.tray[0] + 12, v], [G.tray[1] - 12, v], [mix(G.tray[1], G.lc, 0.55), w], [G.lc, w]].map(([u, q]) => uv(G, u, q))
}
// how far along a lane (0..1 of its length) it passes u, so every splice sits in one column
function fracAt(G, pts, u) {
  const c = P2 => (G.P ? P2[1] : P2[0]), len = (a, z) => Math.hypot(a[0] - z[0], a[1] - z[1])
  let tot = 0, at = 0
  for (let i = 1; i < pts.length; i++) {
    const d = len(pts[i - 1], pts[i]), a = c(pts[i - 1]), z = c(pts[i])
    if (a <= u && z >= u) at = tot + d * ((u - a) / Math.max(1, z - a))
    tot += d
  }
  return at / tot
}
// a: every part's own 0..1
function FiberBox({ P, a, reduced }) {
  const G = fiberGeo(P), L = a, fs = P ? 19 : 20
  const [x0, y0, x1, y1] = G.box, k = (v, d = 0) => dflt(v, d)
  const lanes = LANES.map((_, i) => lanePts(G, i, k(L.tight)))
  const jaw = mix(24, 10, k(L.clamp)), jerk = k(L.jerk)
  const cable = [uv(G, G.in0 - jerk, 0), uv(G, mix(G.in0, G.clamp[1] - 6, k(L.inP, 1)), 0)]
  const strandsO = k(L.strandsO)
  return (
    <g data-obj="fiber panel">
      {glowBox(x0, y0, x1 - x0, y1 - y0, k(L.hi), 8)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="8" fill={tint(SEC, 5)} stroke={PRI} strokeWidth={2.6 + 2 * k(L.hi)} />
      {/* the backbone cable, outside and up to the clamp */}
      <g strokeLinecap="round"><path d={dOf(cable)} stroke={BG} strokeWidth="18" /><path d={dOf(cable)} stroke={SEC} strokeWidth="14" /><path d={dOf(cable)} stroke={tint(PRI, 60)} strokeWidth="2" /></g>
      {[-1, 1].map(sg => <rect key={sg} {...uvRect(G, G.clamp[0], sg * jaw, G.clamp[1], sg * (jaw + 18))} rx="3" fill={k(L.clamp) > 0.5 ? tint(PRI, 25) : SURF} stroke={PRI} strokeWidth="2.4" opacity={k(L.clampO)} />)}
      {/* everything the cassette route replaces */}
      <g opacity={1 - k(L.way)}>
      {/* splice tray */}
      {k(L.tray) > 0.001 && (
        <g opacity={k(L.tray)}>
          <rect {...uvRect(G, G.tray[0], G.trayV[0], G.tray[1], G.trayV[1])} rx="16" fill={tint(SEC, 10)} stroke={PRI} strokeWidth="2.2" />
        </g>
      )}
      {/* strands and pigtails */}
      {strandsO > 0.001 && lanes.map((pts, i) => {
        const inP = k(L.strand), pig = i ? k(L.others) : k(L.pigtail), join = i ? k(L.others) : k(L.join)
        const jf = fracAt(G, pts, G.join), gap = 0.024 * (1 - join), c0 = partialPts(pts, Math.max(0.001, (jf - gap) * inP))
        const c1 = [...partialPts([...pts].reverse(), 1 - jf - gap)].reverse()
        const e = pts[pts.length - 1], q = pointAlong(pts, jf), at = Array.isArray(q) ? q : [q.x, q.y]
        return (
          <g key={i} opacity={strandsO} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {!i && k(L.light) > 0.001 && <path d={dOf(pts)} stroke={WARN} strokeWidth="11" opacity={0.3 * k(L.light)} />}
            <path d={dOf(c0)} stroke={PRI} strokeWidth="3.4" />
            {pig > 0.001 && (
              <g opacity={pig}>
                <path d={dOf(c1)} stroke={PRI} strokeWidth="3.4" />
                {!i && k(L.lcHi) > 0.001 && <rect {...uvRect(G, G.lc - 8, LANES[i] - 18, G.lc + 34, LANES[i] + 18)} rx="8" fill={WARN} opacity={0.35 * k(L.lcHi)} />}
                <rect {...uvRect(G, G.lc, LANES[i] - 10, G.lc + 20, LANES[i] + 10)} rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" />
                <rect {...uvRect(G, G.lc + 20, LANES[i] - 4, G.lc + 29, LANES[i] + 4)} rx="1.5" fill={PRI} stroke="none" />
              </g>
            )}
            {join > 0.5 && k(L.sleeve) > 0.001 && <rect {...uvRect(G, (P ? at[1] : at[0]) - 14, (P ? at[0] : at[1]) - G.axis - 5.5, (P ? at[1] : at[0]) + 14, (P ? at[0] : at[1]) - G.axis + 5.5)} rx="5" fill={SURF} stroke={PRI} strokeWidth="2" opacity={k(L.sleeve)} />}
            {!i && k(L.spark) > 0.001 && <g transform={`translate(${at[0]} ${at[1]})`} opacity={k(L.spark)} stroke={WARN} strokeWidth="3"><circle r="11" fill={WARN} opacity="0.35" stroke="none" />{[0, 45, 90, 135, 180, 225, 270, 315].map(d => <path key={d} d="M 8 0 L 17 0" transform={`rotate(${d})`} />)}</g>}
            {!i && k(L.dot) > 0.001 && k(L.dot) < 1 && (() => { const z = pointAlong(pts, k(L.dot)), zz = Array.isArray(z) ? z : [z.x, z.y]; return <g><circle cx={zz[0]} cy={zz[1]} r="12" fill={WARN} opacity="0.35" /><circle cx={zz[0]} cy={zz[1]} r="6.5" fill={WARN} /></g> })()}
          </g>
        )
      })}
      {/* the spare length: the last strand runs into the tray, makes a wide loop on each side of its splice, and runs on. Each
          loop touches the strand's own line at one point. The second one is the what-if: it shrinks, leaks light, breaks */}
      {k(L.coil) > 0.001 && G.coil.map((u, i) => {
        const p = clamp(k(L.coil) * 2 - i), g = i ? k(L.ghost) : 0, br = i ? k(L.broken) : 0
        if (p <= 0.001) return null
        const r = mix(G.coilR, P ? 13 : 15, g), v0 = TIGHT[3], [cx, cy] = uv(G, u, v0 + r), C = 2 * Math.PI * r
        const turn = P ? 180 : -90, mir = P ? `matrix(1 0 0 -1 0 ${2 * cy}) ` : ''
        const c = g > 0.5 ? WARN : PRI
        return (
          <g key={`loop${i}`} fill="none" stroke={c} strokeWidth={g > 0.5 ? 4 : 3.4} strokeLinecap="round">
            {br > 0.5
              ? <circle cx={cx} cy={cy} r={r} strokeDasharray={`${(C * 0.36).toFixed(1)} ${(C * 0.14).toFixed(1)}`} transform={`rotate(24 ${cx} ${cy})`} />
              : <circle cx={cx} cy={cy} r={r} strokeDasharray={p < 0.999 ? `${(C * p).toFixed(1)} 999` : undefined} transform={`${mir}rotate(${turn} ${cx} ${cy})`} />}
            {i === 0 && k(L.radius) > 0.001 && <g opacity={k(L.radius)}><path d={`M ${cx} ${cy} L ${cx + (r - 1) * (P ? 1 : 0.55)} ${cy + (r - 1) * (P ? 0 : 0.83)}`} stroke={WARN} strokeWidth="3.4" /><circle cx={cx} cy={cy} r="3.6" fill={WARN} stroke="none" /></g>}
            {i === 1 && k(L.leak) > 0.001 && [0, 1, 2, 3, 4, 5, 6].map(q => { const run = reduced ? 0.5 : ((L.t || 0) * 1.1 + q * 0.17) % 1, r0 = r + 7 + 7 * run, d = (P ? -90 : 0) + q * 30; return <path key={q} d={`M ${r0} 0 L ${r0 + 9} 0`} stroke={WARN} strokeWidth="3" opacity={k(L.leak) * (0.4 + 0.6 * (1 - run))} transform={`translate(${cx} ${cy}) rotate(${d})`} /> })}
          </g>
        )
      })}
      </g>
      {/* the quick way: an MPO plug into a cassette */}
      {k(L.mpoO) > 0.001 && (() => {
        const pu = mix(G.plug[0], G.plug[1], k(L.click)), [px, py] = uv(G, pu, 0), N = [-50, -30, -10, 10, 30, 50]
        return (
          <g opacity={k(L.mpoO)}>
            <g strokeLinecap="round"><path d={dOf([uv(G, G.clamp[1], 0), uv(G, pu - 12, 0)])} stroke={SEC} strokeWidth="12" /></g>
            {k(L.cass) > 0.001 && (
              <g opacity={k(L.cass)}>
                {k(L.cassHi) > 0.001 && <rect {...uvRect(G, G.cass[0] - 7, -69, G.cass[1] + 7, 69)} rx="10" fill={WARN} opacity={0.35 * k(L.cassHi)} />}
                <rect {...uvRect(G, G.cass[0], -62, G.cass[1], 62)} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.4" />
                {k(L.split) > 0.001 && N.map((n, i) => [-1, 1].map(sg => <path key={`${i}${sg}`} d={dOf(partialPts([uv(G, G.cass[0] + 2, (i * 2 + (sg + 1) / 2 - 5.5) * 5), uv(G, G.cass[0] + 24, (i * 2 + (sg + 1) / 2 - 5.5) * 5), uv(G, G.cass[1] - 28, n + sg * 4), uv(G, G.cass[1] - 14, n + sg * 4)], k(L.split)))} fill="none" stroke={PRI} strokeWidth="1.8" />))}
                {N.map((n, i) => <g key={i} opacity={clamp(k(L.split) * 3 - i * 0.3)}><rect {...uvRect(G, G.cass[1] - 14, n - 8.5, G.cass[1] + 18, n + 8.5)} rx="2" fill={BG} stroke={PRI} strokeWidth="2" />{[-4, 4].map(dv => { const z = uv(G, G.cass[1] + 8, n + dv); return <circle key={dv} cx={z[0]} cy={z[1]} r="2.4" fill={k(L.split) > 0.95 ? WARN : SEC} /> })}</g>)}
              </g>
            )}
            <g transform={P ? undefined : `rotate(90 ${px} ${py})`}><Plug kind="mpo" x={px} y={py} s={1.05} hi={k(L.dots)} /></g>
          </g>
        )
      })()}
      {/* adapters on the front, and the door */}
      {LANES.map((v, i) => { const o = clamp(k(L.adapters) * 4 - i) * (1 - k(L.way)); return o > 0.001 ? <g key={i} opacity={o}>{k(L.adHi) > 0.001 && <rect {...uvRect(G, G.front - 20, v - 17, G.front + 6, v + 17)} rx="5" fill={WARN} opacity={0.4 * k(L.adHi)} />}<rect {...uvRect(G, G.front - 16, v - 12, G.front + 2, v + 12)} rx="3" fill={BG} stroke={PRI} strokeWidth="2.4" /></g> : null })}
      {k(L.door) > 0.001 && <rect {...uvRect(G, G.front - 20, -78, G.front + 8, mix(-78, 78, k(L.door)))} rx="4" fill={tint(SEC, 45)} fillOpacity="0.85" stroke={PRI} strokeWidth="2.4" opacity={1 - k(L.way)} />}
    </g>
  )
}
// a fiber's polished end, zoomed: glass with its core; speck 0..1 = dirt on it; scope 0..1 = seen on a fiber scope's screen
function EndZoom({ x, y, r, o = 1, speck = 0, scope = 0, wipe = 0, ok = 0, blocked = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="fiber end">
      {hi > 0.001 && <circle cx={x} cy={y} r={r + 8} fill={WARN} opacity={0.3 * hi} />}
      <circle cx={x} cy={y} r={r} fill={SURF} stroke={PRI} strokeWidth={2.4 + 4 * scope} />
      {scope > 0.001 && <g opacity={scope} stroke={PRI} strokeLinecap="round"><path d={`M ${x + r * 0.76} ${y + r * 0.76} L ${x + r * 1.2} ${y + r * 1.2}`} strokeWidth="11" /></g>}
      <circle cx={x} cy={y} r={r * 0.78} fill={tint(SEC, 16)} stroke={SEC} strokeWidth="1.6" />
      <circle cx={x} cy={y} r={r * 0.24} fill={blocked > 0.5 ? tint(WARN, 25) : WARN} stroke={WARN} strokeWidth="2" />
      {speck > 0.001 && <path d={`M ${x - r * 0.22} ${y - r * 0.1} l ${r * 0.16} ${-r * 0.16} l ${r * 0.24} ${r * 0.05} l ${r * 0.14} ${r * 0.2} l ${-r * 0.12} ${r * 0.22} l ${-r * 0.26} ${r * 0.02} Z`} fill={BG} stroke={PRI} strokeWidth="2" strokeLinejoin="round" opacity={speck} />}
      {wipe > 0.001 && wipe < 0.999 && <rect x={x - r * 0.6 + r * 1.1 * wipe - 8} y={y - r * 0.55} width="16" height={r * 1.1} rx="6" fill={tint(PRI, 70)} opacity="0.9" />}
      <OkDot x={x + r * 0.78} y={y - r * 0.78} o={ok} r={12} />
    </g>
  )
}
// the three things that hurt fiber, acted out (drawn round 0, 0, about 100 wide): p 0..1 = the act, t = the clock for its loop
function Danger({ kind, x, y, s = 1, o = 1, p = 0, t = 0, reduced }) {
  if (!(o > 0.001)) return null
  const wob = p > 0.99 && !reduced ? Math.sin(t * 9) : 0, st = { fill: 'none', stroke: PRI, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let q
  if (kind === 'pull') {
    const d = 13 * p + 2 * wob
    q = (
      <g>
        <rect x="34" y="-15" width="14" height="30" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.4" />
        <path d={`M ${-26 - d} 0 L ${4 - d * 0.6} 0 M ${4 + d * 0.3} 0 L 34 0`} {...st} />
        {p > 0.5 && <path d={`M -4 -15 L -1 -8 M 3 -17 L 3 -9 M 10 -15 L 7 -8`} {...st} stroke={WARN} strokeWidth="2.6" />}
        <g opacity={clamp(p * 3)}><path d={`M -10 26 L ${-34 - d} 26 M ${-24 - d} 17 L ${-34 - d} 26 L ${-24 - d} 35`} {...st} stroke={WARN} /></g>
      </g>
    )
  } else if (kind === 'bend') {
    const r = mix(26, 8, p)
    q = (
      <g>
        <path d={`M -46 ${r - 4} L 0 ${r - 4} A ${r} ${r} 0 0 0 0 ${-r - 4} L -46 ${-r - 4}`} {...st} />
        {p > 0.6 && [-60, -30, 0, 30, 60].map((d, i) => { const run = reduced ? 0.4 : (t * 1.3 + i * 0.2) % 1; return <path key={d} d={`M ${r + 8 + 8 * run} 0 L ${r + 19 + 8 * run} 0`} {...st} stroke={WARN} strokeWidth="3" opacity={1 - 0.6 * run} transform={`translate(0 -4) rotate(${d})`} /> })}
      </g>
    )
  } else {
    q = <g><circle r="34" fill={SURF} stroke={PRI} strokeWidth="2.4" /><circle r="26" fill={tint(SEC, 16)} stroke={SEC} strokeWidth="1.6" /><circle r="8" fill={WARN} />{p > 0.001 && <path d="M -9 -4 l 6 -7 l 9 2 l 5 8 l -5 9 l -10 1 Z" transform={`translate(${(20 * (1 - p)).toFixed(1)} ${(-44 * (1 - p)).toFixed(1)})`} fill={BG} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />}</g>
  }
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj={`danger ${kind}`}>{q}</g>
}
// the switch at the far end of the patch cord. slot 0..1 = the SFP slid in; link 'off' | 'on' | 'warn'
function FiberSwitch({ P, o = 1, slot = 0, link = 'off', hi = 0, slotO = 1 }) {
  if (!(o > 0.001)) return null
  const B = P ? [372, 604, 516, 646] : [784, 226, 916, 340], fs = P ? 19 : 20
  const S = P ? [470, mix(556, 592, slot), 28, 32] : [mix(716, 748, slot), 268, 56, 24]
  const lt = P ? [507, 624] : [896, 280]
  return (
    <g opacity={o} data-obj="switch">
      <rect x={B[0]} y={B[1]} width={B[2] - B[0]} height={B[3] - B[1]} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <Txt x={P ? 382 : 850} y={P ? 633 : 326} s={fs} w={800} anchor={P ? 'start' : 'middle'}>switch</Txt>
      {P ? <rect x="468" y="602" width="32" height="26" rx="2" fill={BG} stroke={SEC} strokeWidth="2" /> : <rect x="782" y="265" width="44" height="30" rx="2" fill={BG} stroke={SEC} strokeWidth="2" />}
      {slotO > 0.001 && (
        <g opacity={slotO}>
          {glowBox(S[0], S[1], S[2], S[3], hi, 3)}
          <rect x={S[0]} y={S[1]} width={S[2]} height={S[3]} rx="3" fill={tint(SEC, 35)} stroke={PRI} strokeWidth="2.2" />
        </g>
      )}
      <circle cx={lt[0]} cy={lt[1]} r="6" fill={link === 'on' ? OK : link === 'warn' ? WARN : BG} stroke={link === 'off' ? SEC : BG} strokeWidth="1.8" />
    </g>
  )
}
function FiberScene({ A, P }) {
  const G = fiberGeo(P), fs = P ? 19 : 20, b = A.b, T = clk(A)
  const s8 = pp(A, 'side8', 0.8, 0.1), big = b < 8 ? 1 : 1 - clamp(s8 * 2)
  const tug = since(A, 'tugs1'), jerk = Number.isFinite(tug) && tug >= 0 && tug < 1.6 && !A.reduced ? 14 * Math.abs(Math.sin(tug * Math.PI * 1.25)) : 0
  const others = pp(A, 'fusion2', 0.6, 0.5)
  const strandsO = b < 2 ? 0 : 1
  // b5 swaps the inside of the box for the quicker route; b6 swaps it back
  const way = b === 5 ? pp(A, 'quicker3', 0.5, 0.1) : b === 6 ? 1 - (A.reduced ? 1 : clamp(A.t / 0.4)) : 0
  const tight = pp(A, 'trays4', 0.6), coil = pp(A, 'loops4', 1.5, 0, lin)
  const tagO = k => pp(A, k, 0.35)
  const lbl = (k, text, x, y, anchor = 'start', extra = {}) => <TLine key={k} x={x} y={y} text={text} anchor={anchor} s={fs} w={800} p={tpc(A, k, text, 0, 26)} {...extra} />
  // a label typed on its cue in its own beat, then standing
  const tag = (bt, k, text, x, y, anchor, extra) => (b === bt ? lbl(k, text, x, y, anchor, extra) : <Txt key={k} x={x} y={y} s={fs} w={800} anchor={anchor}>{text}</Txt>)
  // the patch cord is duplex: two fibers from two neighbouring adapters, one to send and one to receive
  const CORDS = P
    ? [[[188, 526], [188, 541], [478, 541], [478, 592]], [[224, 526], [224, 532], [490, 532], [490, 592]]]
    : [[[632, 278], [650, 278], [690, 274], [748, 274]], [[632, 314], [650, 314], [690, 286], [748, 286]]]
  const outU = Math.max(io(A, 'unplugs6', 'back6', 0.4, 0.5), io(A, 'scope7', 'every7', 0.4, 0.6, -0.5))
  const cordP = pp(A, 'patch5', 0.8)
  const cords = CORDS.map(c => c.map((p, i) => (P ? (i ? p : [p[0], p[1] + 9 * outU]) : i < 2 ? [p[0] + 34 * outU, p[1]] : p)))
  const plugMid = P ? [206, cords[0][0][1]] : [cords[0][0][0], 296]
  const lightOn = b === 4 ? on(A, 'light5') : b === 5 ? true : b === 6 ? !(on(A, 'unplugs6') && !on(A, 'back6', 0.5)) : b === 7 ? !on(A, 'laser7') || on(A, 'every7', 0.6) : false
  const thin = b === 6 ? pp(A, 'loss6', 0.6) : b === 7 ? 1 - (on(A, 'every7', 0.6) ? 1 : 0) : 0
  const link = !lightOn ? 'off' : (b === 6 && on(A, 'back6', 0.5)) || (b === 7 && !on(A, 'every7')) ? 'warn' : 'on'
  const swO = (b < 4 ? 0 : b === 4 ? pp(A, 'patch5', 0.35, -0.4) : 1 - way) * big
  const zoomAt = P ? (b === 4 ? [110, 624, 32] : [110, 612, 34]) : [690, 404, 50]
  const zoomO = (b === 4 ? tagO('dirt5') : b === 5 ? 1 - pp(A, 'quicker3', 0.35) : b === 6 ? pp(A, 'suspect6', 0.35) : b === 7 ? 1 : 0) * big
  const chipO = b <= 5 ? 1 : 1 - pp(A, 'unplugs6', 0.3)
  const CH = P ? [[110, 563], [270, 563], [416, 563]] : [[170, 470], [345, 470], [500, 470]]
  const box = {
    t: T, inP: b === 0 ? pp(A, 'glass0', 0.7) : 1, hi: b === 9 ? 0 : glowOn(A, 'protection0', 1.8), clampO: b === 0 ? 0 : b === 1 ? pp(A, 'clamped1', 0.25, -0.5) : 1, clamp: pp(A, 'clamped1', 0.3), jerk,
    strandsO, strand: pp(A, 'strand2', 1.2), pigtail: pp(A, 'pigtail2', 0.4), lcHi: glowOn(A, 'connector2k2', 1.6), join: pp(A, 'melts2', 0.5), others, sleeve: b === 2 ? pp(A, 'fusion2', 0.35) : 1,
    spark: (() => { const s = since(A, 'arc2'); return s >= 0 && s < 0.6 ? (A.reduced ? 0.8 : 0.6 + 0.4 * Math.sin(s * 40)) : 0 })(), light: glowOn(A, 'continuous2', 1.4), dot: b === 2 ? pp(A, 'continuous2', 1.2, 0, lin) : 0,
    tray: b >= 3 ? tagO('trays4') : 0, tight: b >= 3 ? tight : 0, coil: b >= 3 ? coil : 0, radius: b === 3 ? tagO('radius4') : b === 4 ? 1 - pp(A, 'adapters5', 0.35, -0.6) : 0,
    ghost: b === 3 ? pp(A, 'tighter4', 0.7) : b === 4 ? 1 - pp(A, 'adapters5', 0.4, -0.6) : 0, leak: b === 3 ? pp(A, 'leaks4', 0.3) * (1 - pp(A, 'glass4', 0.2)) : 0, broken: b === 3 ? pp(A, 'glass4', 0.25) : b === 4 && !on(A, 'adapters5', -0.6) ? 1 : 0,
    way, mpoO: way, dots: glowOn(A, 'many3', 2), cass: pp(A, 'cassette3', 0.35, -0.35), click: pp(A, 'cassette3', 0.45, -0.15), split: pp(A, 'splits3', 1.4, 0, lin), cassHi: glowOn(A, 'know3', 1.8),
    adapters: b >= 4 ? pp(A, 'adapters5', 0.6) : 0, adHi: glowOn(A, 'lc5', 1.4), door: b === 4 ? pp(A, 'door5', 0.5) : b === 5 ? 1 : b === 6 ? 1 - pp(A, 'unplugs6', 0.4, -0.4) : 0,
  }
  // b8: the box shrinks beside a small copper panel
  const SM = P ? { box: [32, 366, 196, 498], strip: [32, 136, 196, 180] } : { box: [592, 168, 818, 292], strip: [66, 196, 444, 233] }
  const bw0 = G.box[2] - G.box[0], ks = (SM.box[2] - SM.box[0]) / bw0
  const tf = s8 > 0.001 || b > 8 ? (() => { const k = b > 8 ? 1 : s8, z = mix(1, ks, k); return `translate(${mix(0, SM.box[0] - G.box[0] * ks, k).toFixed(2)} ${mix(0, SM.box[1] - G.box[1] * ks, k).toFixed(2)}) scale(${z.toFixed(4)})` })() : undefined
  const SG = stripGeo(P), kst = (SM.strip[2] - SM.strip[0]) / (SG.box[2] - SG.box[0])
  const pairO = b >= 8 ? tagO('side8') : 0
  const wrap9 = k => glowOn(A, k, 2.2)
  return (
    <g>
      <g transform={tf}><FiberBox P={P} a={{ ...box, hi: Math.max(box.hi, glowOn(A, 'idf28', 1.6), wrap9('fiber9')) }} reduced={A.reduced} /></g>
      {b === 0 && <TLine x={P ? 270 : 365} y={P ? 84 : 100} text="fiber distribution panel (FDP)" anchor="middle" s={fs} w={800} p={tpc(A, 'distribution0', 'fiber distribution panel (FDP)')} />}
      {b >= 1 && b < 8 && <Txt x={P ? 270 : 365} y={P ? 84 : 100} s={fs} w={800}>fiber distribution panel (FDP)</Txt>}
      {/* "the same job": the copper panel, faded, stands in the still empty box until the three dangers arrive */}
      {b === 0 && (() => { const o = 0.45 * io(A, 'job0', 'three0', 0.4, 0.3), w = P ? 380 : 420, kj = w / (SG.box[2] - SG.box[0]), jx = P ? 80 : 155, jy = P ? 300 : 236; return o > 0.001 && <g opacity={o}><g transform={`translate(${(jx - SG.box[0] * kj).toFixed(2)} ${(jy - SG.box[1] * kj).toFixed(2)}) scale(${kj.toFixed(4)})`}><PanelStrip P={P} nums={0} /></g><Txt x={jx + w / 2} y={jy + (P ? 128 : 72)} s={fs} w={800}>copper patch panel</Txt></g> })()}
      {/* the three things that hurt fiber: acted out in the empty box, then each shrinks into its pill */}
      {b < 2 && [['pull', 'pulled0', 0.5], ['bend', 'bent0', 0.6], ['dust', 'dust0', 0.35]].map(([kind, k, dur], i) => {
        const go = b === 1 ? (A.reduced ? 1 : clamp(A.t / 0.5)) : 0, D = P ? [[110, 350], [270, 350], [416, 350]] : [[196, 318], [350, 318], [506, 318]]
        return <Danger key={kind} kind={kind} x={mix(D[i][0], CH[i][0], go)} y={mix(D[i][1], CH[i][1], go * go)} s={mix(1.25, 0.3, go)} o={(b ? 1 : pp(A, 'three0', 0.4, 0.15 * i)) * clamp((1 - go) * 3)} p={b ? 1 : pp(A, k, dur, 0, lin)} t={T} reduced={A.reduced} />
      })}
      {chipO > 0.001 && b < 7 && [['pulled0', 'pulling', 'stops1'], ['bent0', 'tight bends', 'adapters5'], ['dust0', 'dust', 'causes5']].map(([k, text, done], i) => {
        const o = b === 0 ? pp(A, k, 0.25) : 1, d = b > [1, 4, 4][i] ? 1 : pp(A, done, 0.3)
        return <Pill key={k} x={CH[i][0]} y={CH[i][1]} text={text} s={fs} tone={d > 0.5 ? 'ok' : 'warn'} o={o * chipO} hi={glowOn(A, k, 1)} check={d} />
      })}
      {/* b1: into the box, the clamp, the tug */}
      {b === 1 && (() => {
        const q = pp(A, 'follow1', 2.2, 0.1, lin), a = uv(G, mix(G.in0, G.clamp[0], q), 0), s1 = since(A, 'stops1')
        return (
          <g>
            {q > 0.001 && q < 0.999 && <g><circle cx={a[0]} cy={a[1]} r="13" fill={WARN} opacity="0.35" /><circle cx={a[0]} cy={a[1]} r="6.5" fill={WARN} /></g>}
            {lbl('clamped1', 'clamp', P ? 300 : 122, P ? 173 : 205, 'start', { hi: glowOn(A, 'stops1', 1.6) })}
            {P && <path d="M 212 166 L 292 166" stroke={SEC} strokeWidth="2" opacity={tagO('clamped1')} />}
            <g opacity={io(A, 'tugs1', 'stops1', 0.25, 0.4, 0, 0.9)} stroke={WARN} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">{P ? <path d={`M 204 ${134 - jerk} L 204 ${100 - jerk * 0.4} M 196 ${109 - jerk * 0.4} L 204 ${100 - jerk * 0.4} L 212 ${109 - jerk * 0.4}`} /> : <path d={`M ${92 - jerk} 226 L ${44 - jerk} 226 M ${54 - jerk} 217 L ${44 - jerk} 226 L ${54 - jerk} 235`} />}</g>
            {Number.isFinite(s1) && s1 >= 0 && <Burst x={uv(G, G.clamp[0], 0)[0]} y={uv(G, G.clamp[0], 0)[1]} s={s1} r={30} reduced={A.reduced} />}
          </g>
        )
      })()}
      {/* b2: strand, pigtail, fusion splice */}
      {(b === 2 || b === 3) && (
        <g opacity={b === 3 ? 1 - pp(A, 'trays4', 0.35, -0.45) : 1}>
          {tag(2, 'pigtail2', 'pigtail', P ? 300 : 352, P ? 380 : 188, 'start')}
          {P && <path d="M 122 374 L 292 374" stroke={SEC} strokeWidth="1.8" strokeDasharray="4 5" opacity={b === 2 ? tagO('pigtail2') : 1} />}
          <Pill x={P ? 288 : 610} y={P ? 420 : 172} text="factory-made" s={fs} anchor={P ? 'start' : 'end'} o={b === 2 ? tagO('factory2') : 1} />
          {b === 3 ? <TLine x={P ? 300 : 330} y={P ? 322 : 152} text="fusion splice" s={fs} w={800} anchor={P ? 'start' : 'middle'} hi={glowOn(A, 'splices4', 1.2)} /> : lbl('fusion2', 'fusion splice', P ? 300 : 330, P ? 322 : 152, P ? 'start' : 'middle', { hi: glowOn(A, 'fusion2', 1.6) })}
          <path d={P ? 'M 130 315 L 292 315' : 'M 330 160 L 330 196'} stroke={SEC} strokeWidth="1.8" opacity={b === 2 ? tagO('fusion2') : 1} />
        </g>
      )}
      {/* b3: tray, loops, bend radius, and a loop made too tight */}
      {(b === 3 || b === 4) && (
        <g opacity={b === 4 ? 1 - pp(A, 'adapters5', 0.35, -0.6) : 1}>
          {tag(3, 'trays4', 'splice tray', P ? 300 : 330, P ? 246 : 154, P ? 'start' : 'middle')}
          {tag(3, 'radius4', P ? 'min. bend radius' : 'minimum bend radius', P ? 300 : 330, P ? 281 : 382, P ? 'start' : 'middle', { hi: glowOn(A, 'radius4', 1.6) })}
          <path d={P ? 'M 222 274 L 292 274' : 'M 304 317 L 316 360'} stroke={SEC} strokeWidth="1.8" opacity={b === 3 ? tagO('radius4') : 1} />
          {b === 3
            ? <g><TLine x={P ? 300 : 379} y={P ? 344 : 306} text="light leaks" anchor={P ? 'start' : 'middle'} s={fs} w={800} p={tpc(A, 'leaks4', 'light leaks', 0, 26)} /><TLine x={P ? 300 : 379} y={P ? 372 : 334} text="or breaks" anchor={P ? 'start' : 'middle'} s={fs} w={800} o={pp(A, 'glass4', 0.2, -0.3)} /></g>
            : <g>{['light leaks', 'or breaks'].map((t, i) => <Txt key={t} x={P ? 300 : 379} y={(P ? 344 : 306) + 28 * i} s={fs} w={800} anchor={P ? 'start' : 'middle'}>{t}</Txt>)}</g>}
        </g>
      )}
      {/* b5: the other way to build it, MPO into a cassette */}
      {(b === 5 || (b === 6 && way > 0.001)) && (
        <g opacity={b === 6 ? way : 1}>
          {[['way 1: splices', 0], ['way 2: cassette', 1]].map(([text, i]) => <Pill key={text} x={P ? 292 : 770} y={P ? 176 + 42 * i : 190 + 44 * i} text={text} s={fs} anchor={P ? 'start' : 'middle'} tone={i ? undefined : 'sec'} hi={i ? glowOn(A, 'quicker3', 1.6) : 0} o={i ? way : way * 0.7} />)}
          {tag(5, 'mpo3', 'MPO: many fibers', P ? 296 : mix(320, 342, box.click), P ? mix(307, 372, box.click) : 206, P ? 'start' : 'middle', { hi: Math.max(glowOn(A, 'mpo3', 1.4), glowOn(A, 'many3', 1.4)) })}
          {tag(5, 'cassette3', 'cassette', P ? 296 : 527, P ? 446 : 184, P ? 'start' : 'middle', { hi: glowOn(A, 'know3', 2) })}
          {tag(5, 'splits3', 'LC ports', P ? 296 : 640, P ? 505 : 300, 'start')}
          <Pill x={P ? 400 : 770} y={P ? 440 : 356} text="page 5" s={fs} anchor={P ? 'start' : 'middle'} o={b === 5 ? pp(A, 'page3', 0.25) : 1} />
        </g>
      )}
      {/* b4–b7: adapters, the cord, the switch, the dirty end */}
      {b >= 4 && b <= 7 && <g opacity={1 - way}>{tag(4, 'lc5', 'LC / SC', P ? 300 : 606, P ? 505 : 176, P ? 'start' : 'end')}</g>}
      {swO > 0.001 && (
        <g>
          {cordP > 0.001 && (
            <g opacity={swO} fill="none" strokeLinecap="round" strokeLinejoin="round">
              {cords.map((cord, i) => (
                <g key={i}>
                  <path d={dOf(partialPts(cord, cordP))} stroke={PRI} strokeWidth="6.4" />
                  <path d={dOf(partialPts(cord, cordP))} stroke={BG} strokeWidth="3.4" />
                  {lightOn && <path d={dOf(cord)} stroke={WARN} strokeWidth={mix(3, 1.6, thin)} opacity={mix(0.95, 0.6, thin)} strokeDasharray={thin > 0.5 ? '5 7' : undefined} />}
                  {lightOn && !A.reduced && (() => { const z = pointAlong(i ? [...cord].reverse() : cord, (T * 0.7 + i * 0.4) % 1), zz = Array.isArray(z) ? z : [z.x, z.y]; return <circle cx={zz[0]} cy={zz[1]} r={mix(4.6, 2.6, thin)} fill={WARN} stroke="none" /> })()}
                  {b === 7 && !lightOn && glowOn(A, 'invisible7', 1.6) > 0.001 && <path d={dOf(cord)} stroke={WARN} strokeWidth="2.4" strokeDasharray="1 8" opacity={glowOn(A, 'invisible7', 1.6)} />}
                </g>
              ))}
              {/* the duplex LC plug: two plugs joined by one clip */}
              {cordP > 0.1 && (
                <g stroke={PRI} strokeWidth="2.2">
                  <rect x={P ? 182 : plugMid[0] + 6} y={P ? plugMid[1] - 6 : 272} width={P ? 48 : 9} height={P ? 9 : 48} rx="3" fill={tint(PRI, 35)} />
                  {cords.map((c, i) => <rect key={i} x={c[0][0] - (P ? 9 : 4)} y={c[0][1] - (P ? 14 : 9)} width={P ? 18 : 24} height={P ? 18 : 18} rx="3" fill={SURF} />)}
                </g>
              )}
            </g>
          )}
          <FiberSwitch P={P} o={swO} slot={pp(A, 'sfp5', 0.5)} slotO={b === 4 ? pp(A, 'sfp5', 0.2, -0.3) : 1} hi={glowOn(A, 'sfp5', 1.6)} link={link} />
          {cordP > 0.97 && CORDS.map((c, i) => <rect key={i} opacity={swO} x={P ? c[3][0] - 4.5 : c[3][0] - 14} y={P ? c[3][1] - 14 : c[3][1] - 4.5} width={P ? 9 : 17} height={P ? 17 : 9} rx="2" fill={SURF} stroke={PRI} strokeWidth="2" />)}
          <Txt x={P ? 460 : 758} y={P ? 597 : 318} s={fs} w={800} anchor={P ? 'end' : 'middle'} o={(b === 4 ? tagO('sfp5') : 1) * swO}>SFP</Txt>
        </g>
      )}
      {zoomO > 0.001 && (
        <g>
          <path d={P ? 'M 134 582 L 212 540' : `M ${zoomAt[0] - 24} ${zoomAt[1] - 46} L ${plugMid[0] + 12} ${plugMid[1] + 32}`} stroke={SEC} strokeWidth="1.8" strokeDasharray="5 5" opacity={P && b < 7 ? 0 : zoomO} />
          <EndZoom x={zoomAt[0]} y={zoomAt[1]} r={zoomAt[2]} o={zoomO} speck={b === 7 ? 1 - pp(A, 'clean7', 0.4, 0.3) : 1} blocked={b === 7 ? (on(A, 'clean7', 0.5) ? 0 : 1) : 1} scope={b === 7 ? tagO('scope7') : 0} wipe={b === 7 ? pp(A, 'clean7', 0.8, 0, lin) : 0} ok={pp(A, 'clean7', 0.3, 0.8)} hi={Math.max(glowOn(A, 'causes5', 1.4), glowOn(A, 'suspect6', 1.6))} />
        </g>
      )}
      {(b === 6 || b === 7) && (
        <g opacity={b === 7 ? 1 - pp(A, 'laser7', 0.3) : 1}>
          {(b === 6 ? [['loss6', 'high loss:'], ['disappears6', 'light goes missing']] : [[null, 'high loss:'], [null, 'light goes missing']]).map(([k, t], i) => (k ? lbl(k, t, P ? 36 : 770, P ? 562 : 168 + i * 27, P ? 'start' : 'middle', P && i ? { x: 146 } : {}) : <Txt key={i} x={P ? (i ? 146 : 36) : 770} y={P ? 562 : 168 + i * 27} s={fs} w={800} anchor={P ? 'start' : 'middle'}>{t}</Txt>))}
          <g opacity={b === 6 ? pp(A, 'swapping6', 0.25) * (P ? 1 - pp(A, 'suspect6', 0.25) : 1) : P ? 0 : 1}><Pill x={P ? 270 : 850} y={P ? 616 : 392} text="new SFP?" s={fs} xMark={b === 6 ? pp(A, 'swapping6', 0.25, 0.3) : 1} /></g>
        </g>
      )}
      {b === 7 && (
        <g>
          <g opacity={P ? 1 - pp(A, 'inspect7', 0.25) : 1}>{lbl('scope7', 'fiber scope', P ? 164 : 766, P ? 606 : 446)}</g>
          <g opacity={tagO('eye7')}><ShopGlyph kind="eye" x={P ? 372 : 850} y={P ? 558 : 392} s={P ? 0.95 : 1.15} /><XBadge x={P ? 392 : 874} y={P ? 570 : 408} s={0.66} tone="neutral" /></g>
          {lbl('inspect7', 'inspect, clean, connect', P ? 158 : 300, P ? 600 : 474, P ? 'start' : 'middle', { hi: P ? 0 : glowOn(A, 'every7', 1.4) })}
        </g>
      )}
      {/* b8–b9: the two panels side by side */}
      {pairO > 0.001 && (
        <g opacity={pairO}>
          <g transform={`translate(${(SM.strip[0] - SG.box[0] * kst).toFixed(2)} ${(SM.strip[1] - SG.box[1] * kst).toFixed(2)}) scale(${kst.toFixed(4)})`}><PanelStrip P={P} nums={0} glow={Math.max(glowOn(A, 'idf28', 1.6), wrap9('patch9'))} /></g>
          {[0, 1].map(c => {
            const x = P ? 216 : c ? 705 : 255, y = P ? (c ? 368 : 142) : 130, anchor = P ? 'start' : 'middle'
            const rows = c ? [['splices8', 'back: splices / cassette', 'splices9'], ['lc8', 'front: LC / SC', 'dirty9'], ['backbone8', 'for: the backbone', 'backbone9']] : [['punched8', 'back: punched down', 'punched9'], ['rj458', 'front: RJ45', null], ['horizontal8', 'for: horizontal copper', 'horizontal9']]
            return (
              <g key={c}>
                <Txt x={x} y={y} s={P ? 20 : 22} w={800} anchor={anchor}>{c ? 'fiber panel' : 'patch panel'}</Txt>
                <path d={P ? `M 216 ${y + 9} L 504 ${y + 9}` : `M ${x - 150} ${y + 12} L ${x + 150} ${y + 12}`} stroke={SEC} strokeWidth="1.6" />
                {rows.map(([k, t, k9], i) => <TLine key={k} x={x} y={P ? y + 40 + i * 32 : 336 + i * 36} text={t} anchor={anchor} s={fs} w={800} p={b === 8 ? tpc(A, k, t) : 1} hi={Math.max(glowOn(A, k, 1.2), k9 ? wrap9(k9) : 0)} />)}
              </g>
            )
          })}
          <path d={P ? 'M 40 312 L 500 312' : 'M 480 120 L 480 420'} stroke={SEC} strokeWidth="1.6" strokeDasharray="6 7" />
        </g>
      )}
      <OrderTracker P={P} fill={[1, 1, 1, 1, b > 8 ? 1 : pp(A, 'line8', 0.3), 0]} teaching={4} pPillO={b === 8 ? glowOn(A, 'line8', 2.5) : 0} pulse={[0, 0, 0, 0, glowOn(A, 'line8', 1.6), 0]} />
    </g>
  )
}

// ====================================================================================================================
// 18 · locks — Who can touch it? (`lock-down`)
// ====================================================================================================================
// LockRack — two rack rails with a patch panel over a switch whose console port, trunk port and uplink can be told apart
function lockGeo(P) {
  const [x0, y0, x1, y1] = P ? [90, 200, 450, 336] : [310, 196, 650, 332]
  const px = i => x0 + 44 + (i * (x1 - x0 - 88)) / 11, sx = i => x0 + 82 + (i * (x1 - x0 - 160)) / 7
  return { P, box: [x0, y0, x1, y1], px, patchY: y0 + 32, sx, sY: y0 + 98, con: [x0 + 40, y0 + 98], trunk: [sx(4), y0 + 98], spare: sx(5), between: (px(7) + px(8)) / 2, up: [x1 - 38, y0 + 98] }
}
const portBox = (x, y, q = 20, o = {}) => <rect x={x - q / 2} y={y - q / 2} width={q} height={q} rx="3" fill={o.fill || BG} stroke={o.c || SEC} strokeWidth={o.w || 2} />
function LockRack({ P, o = 1, lights = 1, upLit = 1, con = 0, conPulse = 0, trunkHi = 0, spareHi = 0 }) {
  if (!(o > 0.001)) return null
  const G = lockGeo(P), [x0, y0, x1, y1] = G.box
  const unit = (a, b) => <rect x={x0 + 18} y={a} width={x1 - x0 - 36} height={b - a} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" />
  return (
    <g opacity={o} data-obj="rack">
      {[x0, x1 - 14].map(x => <rect key={x} x={x} y={y0} width="14" height={y1 - y0} fill={tint(SEC, 18)} stroke={SEC} strokeWidth="2" />)}
      {unit(y0 + 6, y0 + 58)}{unit(y0 + 66, y1 - 6)}
      {Array.from({ length: 12 }, (_, i) => <g key={i}>{portBox(G.px(i), G.patchY, 16)}</g>)}
      {Math.max(con, conPulse) > 0.001 && <circle cx={G.con[0]} cy={G.con[1]} r={19 + 6 * conPulse} fill={WARN} opacity={0.4 * Math.max(con, conPulse)} />}
      <circle cx={G.con[0]} cy={G.con[1]} r="11" fill={BG} stroke={PRI} strokeWidth="2.6" /><circle cx={G.con[0]} cy={G.con[1]} r="4" fill={PRI} />
      {spareHi > 0.001 && <rect x={G.spare - 15} y={G.sY - 15} width="30" height="30" rx="6" fill={WARN} opacity={0.5 * spareHi} />}
      {trunkHi > 0.001 && <rect x={G.trunk[0] - 17} y={G.trunk[1] - 17} width="34" height="34" rx="6" fill={WARN} opacity={0.4 * trunkHi} />}
      {Array.from({ length: 8 }, (_, i) => <g key={`s${i}`}>{portBox(G.sx(i), G.sY)}<circle cx={G.sx(i)} cy={G.sY - 18} r="3.4" fill={lights > 0.5 && i % 3 !== 2 ? OK : 'none'} stroke={SEC} strokeWidth="1.4" /></g>)}
      <rect x={G.up[0] - 13} y={G.up[1] - 10} width="26" height="20" rx="3" fill={BG} stroke={PRI} strokeWidth="2.4" /><circle cx={G.up[0]} cy={G.up[1] - 18} r="4" fill={lights > 0.5 && upLit > 0.5 ? OK : 'none'} stroke={SEC} strokeWidth="1.4" />
    </g>
  )
}
const SHIELDS = ['passwords', 'VLANs', '802.1X']
const STEPS = [['power3', '1', 'power off, on'], ['interrupts3', '2', 'interrupt startup'], ['ignore3', '3', 'ignore saved config'], ['new3', '4', 'new passwords']]
const STEPS_D = [['power', 'off, on'], ['interrupt', 'the startup'], ['ignore the', 'saved config'], ['set new', 'passwords']]
// b0–b3: the attacks on an open rack
function LockAttack({ A, P }) {
  const G = lockGeo(P), b = A.b, fs = P ? 19 : 20, T = clk(A), [x0, , x1, y1] = G.box
  const out = 1 - (b > 3 ? pp(A, 'layers4', 0.35) : 0)
  if (!(out > 0.001)) return null
  const shO = b === 0 ? 1 : b === 1 ? 1 - pp(A, 'standing1', 0.4) : 0
  const walk = P ? [[270, 520], [44, 520], [44, 420], [56, 296]] : [[480, 480], [216, 480], [216, 380], [250, 290]]
  const at = b === 0 ? pointAlong(walk, pp(A, 'attacker0', 1.7, 0, undefined)) : walk[3], who = Array.isArray(at) ? at : [at.x, at.y]
  const whoO = b === 0 ? pp(A, 'attacker0', 0.3) : 1
  const drop = b === 0 ? 0 : b === 1 ? pp(A, 'unplug1', 0.6) : 1
  const gone2 = b === 1 ? 1 : b === 2 ? 1 - pp(A, 'console2', 0.35) : 0 // the b1 attacks leave
  const upA = P ? [480, 132] : [896, G.up[1]]
  const upPts = P ? [upA, [480, G.up[1]], [G.up[0] + 12, G.up[1]]] : [upA, [760, G.up[1]], [G.up[0] + 12, G.up[1]]]
  const upEnd = P ? [upA, [480, 250], [484, 340]] : [upA, [806, 304], [752, 346]]
  const up = upPts.map((p, i) => lerpP(p, upEnd[i], drop))
  const apAt = P ? [118, 118] : [800, 132]
  const apPts = P ? [[118, 140], [118, 168], [G.between, 168], [G.between, G.sY - 24], [G.spare, G.sY - 6]] : [[772, 140], [G.between, 140], [G.between, G.sY - 24], [G.spare, G.sY - 6]]
  const lap = P ? [110, 430] : [130, 396]
  const trPts = P ? [[146, 442], [G.trunk[0], 442], [G.trunk[0], G.sY + 4]] : [[172, 404], [G.trunk[0], 404], [G.trunk[0], G.sY + 4]]
  const coPts = P ? [[G.con[0], 408], [G.con[0], G.sY + 6]] : [[172, 396], [G.con[0], 396], [G.con[0], G.sY + 6]]
  const lapO = b === 1 ? pp(A, 'laptop1', 0.35, -0.3) : b >= 2 ? 1 : 0
  const s3 = since(A, 'power3'), dark = Number.isFinite(s3) && s3 > 0.5 && s3 < 1.9
  const rail = b === 3 ? pp(A, 'recovery3', 0.4) : b > 3 ? 1 : 0
  const alone = b === 3 ? pp(A, 'alone3', 0.4) : b > 3 ? 1 : 0
  const lockO = b === 3 ? pp(A, 'recovery3', 0.35, 0.5) : b > 3 ? 1 : 0
  const lk = P ? [196, 158] : [410, 152], opened = b > 3 || on(A, 'ignore3', 1.2)
  return (
    <g opacity={out}>
      {/* the uplink */}
      {(b === 0 || gone2 > 0.001) && (
        <g opacity={b === 0 ? 1 : gone2}>
          <Cable pts={up} w={6} />
          {drop > 0.5 && <rect x={up[2][0] - 7} y={up[2][1] - 7} width="14" height="14" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" />}
          <OnPill x={P ? 504 : 840} y={P ? 118 : G.up[1] - 16} text="backbone" anchor={P ? 'end' : 'middle'} s={fs} w={800} o={b === 0 ? 0 : b === 1 ? pp(A, 'backbone1', 0.3) : 1} hi={glowOn(A, 'backbone1', 1.4)} />
        </g>
      )}
      <LockRack P={P} lights={dark ? 0 : 1} upLit={b < 2 ? drop < 0.3 : 1} con={b === 2 ? glowOn(A, 'console2', 2.4) : 0} conPulse={b === 3 ? bmp(A, 'surprises3', 0.8) + bmp(A, 'surprises3', 0.8, 0.9) : 0} trunkHi={glowOn(A, 'trunk1', 4)} spareHi={glowOn(A, 'patch1', 1.6)} />
      {/* b0: the settings */}
      {shO > 0.001 && SHIELDS.map((t, i) => { const x = P ? [92, 270, 448][i] : [330, 480, 630][i], y = P ? 396 : 388, o = pp(A, 'settings0', 0.3, i * 0.45); return <g key={t} opacity={shO * (b === 0 ? o : 1)}>{glowOn(A, 'assume0', 1.8) > 0.001 && <circle cx={x} cy={y} r="32" fill={WARN} opacity={0.35 * glowOn(A, 'assume0', 1.8)} />}<StoryGlyph kind="shield" x={x} y={y} s={1.7} /><Txt x={x} y={y + 50} s={fs} w={800}>{t}</Txt></g> })}
      <g>
        {b === 3 && glowOn(A, 'standing3', 1.6) > 0.001 && <circle cx={who[0]} cy={who[1]} r="40" fill={WARN} opacity={0.35 * glowOn(A, 'standing3', 1.6)} />}
        <PersonGlyph x={who[0]} y={who[1]} s={P ? 1.7 : 1.9} o={whoO} />
      </g>
      {/* b1: a rogue AP, a laptop on the trunk */}
      {gone2 > 0.001 && b >= 1 && (
        <g opacity={gone2}>
          {/* the AP goes into a switch port nobody uses, and that port's light comes on */}
          <Cable pts={apPts} p={b === 1 ? pp(A, 'patch1', 0.7, -0.45) : 1} />
          <circle cx={P ? G.spare + 1 : G.spare + 1.6} cy={G.sY - 18} r="4" fill={OK} stroke={BG} strokeWidth="1.4" opacity={b === 1 ? pp(A, 'patch1', 0.2, 0.4) : 1} />
          <TLine x={G.between + 12} y={P ? 189 : 180} text={P ? 'spare port' : 'spare switch port'} s={fs} w={800} p={b === 1 ? tpc(A, 'patch1', 'spare switch port') : 1} />
          <rect x={G.spare - 6} y={G.sY - 6} width="12" height="12" rx="2" fill={PRI} opacity={b === 1 ? pp(A, 'patch1', 0.15, 0.2) : 1} />
          <g opacity={b === 1 ? pp(A, 'rogue1', 0.35) : 1}><Dev type="ap" x={apAt[0]} y={apAt[1]} s={P ? 0.8 : 0.95} t={T} reduced={A.reduced} /><Txt x={P ? 158 : 848} y={P ? 124 : 139} s={fs} w={800} anchor="start">{P ? 'rogue AP' : 'rogue'}</Txt>{!P && <Txt x={848} y={163} s={fs} w={800} anchor="start">AP</Txt>}</g>
          <Cable pts={trPts} p={b === 1 ? pp(A, 'laptop1', 0.7, 0.2) : 1} />
<rect x={G.trunk[0] - 6} y={G.sY - 6} width="12" height="12" rx="2" fill={PRI} opacity={b === 1 ? pp(A, 'laptop1', 0.15, 0.85) : 1} />
          <TLine x={G.trunk[0] + 14} y={386} text="trunk: many VLANs" anchor="start" s={fs} w={800} p={b === 1 ? tpc(A, 'trunk1', 'trunk: many VLANs') : 1} hi={glowOn(A, 'many1', 1.4)} />
          {/* the trunk carries every VLAN, so all of them reach the laptop */}
          {['10', '20', '50'].map((v, i) => { const x = P ? 178 + i * 40 : 276 + i * 62, k = b === 1 ? pp(A, 'trunk1', 0.25, 0.5 + i * 0.2) : 1, dx = 14 * (1 - k); return k > 0.001 && <g key={v} opacity={k} data-obj="vlan tag"><rect x={x - 17 + dx} y={(P ? 442 : 404) - 13} width="34" height="26" rx="6" fill={SURF} stroke={PRI} strokeWidth="2.2" /><Txt x={x + dx} y={(P ? 442 : 404) + 7} s={19} w={800}>{v}</Txt></g> })}
        </g>
      )}
      <Laptop x={lap[0]} y={lap[1]} s={P ? 1.25 : 1.4} o={lapO} />
      {/* b2: the console port */}
      {b >= 2 && (
        <g>
          <Cable pts={coPts} p={b === 2 ? pp(A, 'cable2', 0.9) : 1} w={4} hi={b === 3 ? glowOn(A, 'recovery3', 1.4) : 0} />
          <TLine x={G.con[0] + 16} y={P ? 370 : 372} text="console port" s={fs} w={800} p={b === 2 ? tpc(A, 'console2', 'console port') : 1} hi={glowOn(A, 'surprises3', 1.4)} />
          {b === 2 && (
            <g>
              <g opacity={pp(A, 'commands2', 0.3, -0.2)}>
                <rect x={P ? 206 : 60} y={P ? 408 : 444} width={P ? 140 : 140} height="42" rx="7" fill={BG} stroke={SEC} strokeWidth="2" />
                <Txt x={P ? 220 : 74} y={P ? 436 : 472} s={20} w={700} anchor="start" mono>{'Switch>'.slice(0, Math.round(7 * tpc(A, 'commands2', 'Switch>', 0, 12)))}</Txt>
                {(A.reduced || (T * 1.6) % 1 < 0.55) && <rect x={(P ? 222 : 76) + 12 * Math.round(7 * tpc(A, 'commands2', 'Switch>', 0, 12))} y={P ? 420 : 456} width="10" height="18" fill={PRI} opacity="0.8" />}
              </g>
              <g opacity={pp(A, 'network2', 0.35)}><Dev type="cloud" x={P ? 330 : 266} y={P ? 366 : 446} s={P ? 0.62 : 0.8} /><XBadge x={P ? 356 : 300} y={P ? 380 : 462} s={0.72} tone="neutral" /><Txt x={P ? 374 : 330} y={P ? 373 : 454} s={fs} w={800} anchor="start">{P ? 'no network' : 'no network needed'}</Txt></g>
              <Pill x={P ? 270 : 700} y={P ? 520 : 400} text="Packet Tracer: the CLI tab" s={fs} o={pp(A, 'packet2', 0.3)} hi={glowOn(A, 'packet2', 1.6)} />
            </g>
          )}
        </g>
      )}
      {/* b3: password recovery */}
      {lockO > 0.001 && (
        <g opacity={lockO * (1 - 0.45 * alone)}>
          <StoryGlyph kind={opened ? 'padlock-open' : 'padlock'} x={lk[0]} y={lk[1]} s={1.15} rot={0} />
          <Txt x={lk[0] + 22} y={lk[1] + 8} s={fs} w={800} anchor="start">passwords</Txt>
        </g>
      )}
      {alone > 0.001 && <XBadge x={lk[0] + 22 + txW('passwords', fs) + 30} y={lk[1] + 1} s={0.72} o={alone} tone="neutral" />}
      {rail > 0.001 && STEPS.map(([k, n, t], i) => {
        const ko = b === 3 ? pp(A, k, 0.35) : 1
        const [bx, by, w, h] = P ? [40, 482 + i * 42, 460, 36] : [196 + i * 182, 432, 176, 72]
        return (
          <g key={k} opacity={rail}>
            {glowBox(bx, by, w, h, glowOn(A, k, 1.4), 8, WARN, 3)}
            <rect x={bx} y={by} width={w} height={h} rx="8" fill={ko > 0.5 ? SURF : 'none'} stroke={ko > 0.5 ? PRI : SEC} strokeWidth="2" strokeDasharray={ko > 0.5 ? undefined : '7 6'} />
            <Txt x={bx + 18} y={by + h / 2 + 7} s={fs} w={800}>{n}</Txt>
            <g opacity={ko}>{P ? <Txt x={bx + 40} y={by + 25} s={fs} w={800} anchor="start">{t}</Txt> : STEPS_D[i].map((l, j) => <Txt key={j} x={bx + 36} y={by + 31 + j * 25} s={fs} w={800} anchor="start">{l}</Txt>)}</g>
          </g>
        )
      })}
      {b === 3 && Number.isFinite(s3) && s3 > 0.5 && s3 < 1.9 && <StoryGlyph kind="power" x={x1 - 60} y={y1 + (P ? 34 : 32)} s={1.2} />}
    </g>
  )
}
// b4: LockLayers — three nested outlines (room, cabinet, the ports)
function LockLayers({ A, P }) {
  const b = A.b, fs = P ? 19 : 20, o = pp(A, 'layers4', 0.4, 0.15) * (b > 4 ? 1 - pp(A, 'sealed5', 0.35, -0.5) : 1)
  if (!(o > 0.001)) return null
  const R = P ? { room: [30, 96, 510, 484], cab: [86, 164, 454, 458], sw: [112, 238, 428, 372] } : { room: [200, 92, 760, 430], cab: [286, 160, 674, 412], sw: [330, 226, 630, 346] }
  const K = k => (b > 4 ? 1 : pp(A, k, 0.4))
  const ring = (x, y, w, h, k, rx) => (b === 4 && glowOn(A, k, 1.4) > 0.001 ? <rect x={x} y={y} width={w} height={h} rx={rx} fill="none" stroke={WARN} strokeWidth="13" opacity={0.4 * glowOn(A, k, 1.4)} /> : null)
  const box = (r, k9) => <g>{ring(r[0], r[1], r[2] - r[0], r[3] - r[1], k9, 10)}<rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="10" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="8 7" /></g>
  const solid = (r, k) => k > 0.001 && <rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="10" fill="none" stroke={PRI} strokeWidth="4" opacity={k} />
  const [sx0, sy0, sx1, sy1] = R.sw, n = 10, jx = i => sx0 + 32 + (i * (sx1 - sx0 - 64)) / (n - 1), jy = sy0 + 42
  const used = [1, 3, 6, 8], tug = since(A, 'accident4'), pull = Number.isFinite(tug) && tug >= 0 && tug < 1.6 && b === 4 && !A.reduced ? 9 * Math.abs(Math.sin(tug * Math.PI * 1.25)) : 0
  const blank = i => clamp(K('blank4') * 4 - i * 0.4), clip = K('clips4')
  const rl = [R.room[0] + 20, R.room[1] + 34], cl = [R.cab[0] + 20, R.cab[1] + 36]
  const kx = rl[0] + (P ? 88 : 108), key = P ? kx + 178 : kx + 210
  return (
    <g opacity={o}>
      {box(R.room, 'room4')}{solid(R.room, K('room4'))}
      <g opacity={K('room4')}><rect x={R.room[0] - 5} y={P ? 280 : 300} width="10" height="80" fill={SURF} stroke={PRI} strokeWidth="2.4" /><circle cx={R.room[0] + 11} cy={P ? 322 : 342} r="3.4" fill={PRI} /></g>
      <TLine x={rl[0]} y={rl[1]} text="1 room" s={fs} w={800} p={b > 4 ? 1 : tpc(A, 'room4', '1 room')} />
      <g opacity={K('badge4')}><StoryGlyph kind="keycard" x={kx + 6} y={rl[1] - 7} s={0.95} /><Txt x={kx + 30} y={rl[1]} s={fs} w={800} anchor="start">who + when</Txt></g>
      <g opacity={K('shared4')}><ShopGlyph kind="key" x={key + 8} y={rl[1] - 9} s={1.05} /><XBadge x={key + 32} y={rl[1] + 2} s={0.66} tone="neutral" /></g>
      <g opacity={b > 4 ? 1 : pp(A, 'camera4', 0.25)}>{b === 4 && glowOn(A, 'camera4', 1.4) > 0.001 && <circle cx={R.room[2] - 34} cy={R.room[1] + 28} r="24" fill={WARN} opacity={0.35 * glowOn(A, 'camera4', 1.4)} />}<StoryGlyph kind="camera" x={R.room[2] - 34} y={R.room[1] + 28} s={-1.05} rot={180} /></g>
      {box(R.cab, 'cabinet4')}{solid(R.cab, K('cabinet4'))}
      <TLine x={cl[0]} y={cl[1]} text="2 cabinet" s={fs} w={800} p={b > 4 ? 1 : tpc(A, 'cabinet4', '2 cabinet')} />
      <StoryGlyph kind="padlock" x={cl[0] + 128} y={cl[1] - 8} s={1.05} o={K('cabinet4')} />
      {ring(sx0, sy0, sx1 - sx0, 66, 'blank4', 6)}
      <rect x={sx0} y={sy0} width={sx1 - sx0} height="66" rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      {Array.from({ length: n }, (_, i) => {
        const x = jx(i), u = used.includes(i)
        const c = u ? 0 : blank(i - used.filter(v => v < i).length)
        return (
          <g key={i}>
            {portBox(x, jy, 22)}
            <circle cx={x} cy={jy - 20} r="3.6" fill={u ? OK : 'none'} stroke={SEC} strokeWidth="1.4" />
            {u && <g><Cable pts={[[x, jy + 2], [x, sy1 - 4 + pull * (i === 6 ? 1 : 0)]]} />{i === 6 && clip > 0.001 && <g opacity={clip}><rect x={x - 15} y={jy + 13} width="30" height="13" rx="3" fill={PRI} stroke={BG} strokeWidth="2" /><path d={`M ${x - 10} ${jy + 13} L ${x - 10} ${jy + 3} M ${x + 10} ${jy + 13} L ${x + 10} ${jy + 3}`} stroke={PRI} strokeWidth="2.6" /></g>}</g>}
            {c > 0.001 && <g opacity={c}><rect x={x - 12} y={jy - 12} width="24" height="24" rx="3" fill={tint(PRI, 45)} stroke={PRI} strokeWidth="2" /></g>}
          </g>
        )
      })}
      {b === 4 && pull > 0.5 && <path d={`M ${jx(6)} ${sy1 + 2 + pull} L ${jx(6)} ${sy1 + 26 + pull} M ${jx(6) - 8} ${sy1 + 17 + pull} L ${jx(6)} ${sy1 + 26 + pull} L ${jx(6) + 8} ${sy1 + 17 + pull}`} fill="none" stroke={WARN} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />}
      <OkDot x={jx(6) + 32} y={sy1 - 18} o={b > 4 ? 1 : pp(A, 'accident4', 0.3, 1.4)} />
      <TLine x={sx1} y={sy0 - 9} text="3 ports" anchor="end" s={fs} w={800} p={b > 4 ? 1 : tpc(A, 'blank4', '3 ports')} />
    </g>
  )
}
// b5: DoorCuts — two cabinets cut from the side, a solid door and a perforated one; the room is on the left
function DoorCuts({ A, P }) {
  const b = A.b, fs = P ? 19 : 20, T = clk(A), o = pp(A, 'sealed5', 0.4, -0.1) * (b > 5 ? 1 - pp(A, 'matters6', 0.35, -0.8) : 1)
  if (!(o > 0.001) || b < 5) return null
  const K = k => (b > 5 ? 1 : pp(A, k, 0.4))
  const cut = (c, dx, y0, y1, w, k) => {
    const h = y1 - y0, perf = c === 1, gx = dx + w * 0.62, my = y0 + h * 0.62, sw = [dx - (P ? 134 : 140), y0 + 8, P ? 52 : 60, P ? 74 : 84]
    return (
      <g key={c}>
        <path d={`M ${dx} ${y0} L ${dx + w} ${y0} L ${dx + w} ${y1} L ${dx} ${y1}`} fill={tint(SEC, 5)} stroke={PRI} strokeWidth="2.6" />
        <rect x={gx - 34} y={my - 18} width={w * 0.38 + 14} height="36" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.2" />
        {[0, 1, 2].map(i => <circle key={i} cx={gx - 20 + i * 13} cy={my} r="3.6" fill={OK} />)}
        {k > 0.001 && (
          <g opacity={k}>
            <rect x={sw[0]} y={sw[1]} width={sw[2]} height={sw[3]} rx="4" fill={perf ? BG : tint(SEC, 32)} stroke={PRI} strokeWidth="2.2" />
            {perf && Array.from({ length: 28 }, (_, i) => <circle key={i} cx={sw[0] + 9 + (i % 4) * ((sw[2] - 18) / 3)} cy={sw[1] + 9 + Math.floor(i / 4) * ((sw[3] - 18) / 6)} r="3.1" fill={PRI} opacity={clamp(k * 3 - i * 0.05)} />)}
            <circle cx={sw[0] + sw[2] - (perf ? -8 : 9)} cy={sw[1] + sw[3] / 2} r={perf ? 0 : 3.4} fill={PRI} />
            <line x1={dx} y1={y0 + 1} x2={dx} y2={y1 - 1} stroke={PRI} strokeWidth="9" strokeDasharray={perf ? '13 11' : undefined} />
          </g>
        )}
      </g>
    )
  }
  const D = P ? [[196, 100, 296, 176], [196, 338, 534, 176]] : [[262, 130, 392, 190], [704, 130, 392, 190]]
  const heat = K('heat5'), air = K('air5'), g0 = D[0], g1 = D[1], hs = pp(A, 'reach5', 0.6), hx = g1[0] - 26
  const y2 = g1[1] + (g1[2] - g1[1]) * 0.62, wav = (x, y, k) => `M ${x} ${y} q 7 -9 14 0 t 14 0 t 14 0${k ? ' t 14 0' : ''}`
  return (
    <g opacity={o}>
      {cut(0, ...g0, K('solid5'))}{cut(1, ...g1, K('perforated5'))}
      {heat > 0.001 && [0, 1, 2, 3, 4].map(i => { const y = mix(g0[1] + (g0[2] - g0[1]) * 0.4, g0[1] + 16 + i * (P ? 13 : 19), clamp(heat * 1.4 - i * 0.05)), wob = A.reduced ? 0 : Math.sin(T * 2.4 + i) * 5; return <path key={i} d={wav(g0[0] + 22 + (i % 2) * 40 + wob, y, 1)} fill="none" stroke={WARN} strokeWidth="3.2" strokeLinecap="round" opacity={heat} /> })}
      {heat > 0.001 && [0, 1].map(i => <path key={`l${i}`} d={wav(g0[0] + 14 + (A.reduced ? 0 : Math.sin(T * 2 + i * 2) * 4), g0[2] - 44 + i * 20, 0)} fill="none" stroke={WARN} strokeWidth="3.2" strokeLinecap="round" opacity={heat} />)}
      <TLine x={P ? 386 : g0[0] + 95} y={P ? 204 : 428} text="solid: hot" anchor={P ? 'start' : 'middle'} s={fs} w={800} p={b > 5 ? 1 : tpc(A, 'heat5', 'solid: hot', 0.3)} />
      <g opacity={K('reach5')}><ShopGlyph kind="hand" x={mix(hx - 60, hx - 4, hs)} y={P ? 446 : 252} s={1.35} /><XBadge x={hx - 22} y={P ? 470 : 280} s={0.62} tone="neutral" /></g>
      {air > 0.001 && [y2 + (P ? 34 : 42), y2 + (P ? 56 : 68)].map((y, i) => <AirStream key={i} pts={[[g1[0] - 134, y], [g1[0] + g1[3] - 10, y]]} t={T} reduced={A.reduced} o={air} s={0.9} speed={70} />)}
      {P
        ? <g opacity={b > 5 ? 1 : pp(A, 'air5', 0.25)}><Txt x={386} y={424} s={fs} w={800} anchor="start">perforated:</Txt><Txt x={386} y={450} s={fs} w={800} anchor="start">air flows</Txt><OkDot x={488} y={444} /></g>
        : <g opacity={b > 5 ? 1 : pp(A, 'air5', 0.25)}><Txt x={g1[0] + 60} y={428} s={fs} w={800}>perforated: air flows</Txt><OkDot x={g1[0] + 178} y={421} /></g>}
    </g>
  )
}
// b6–b8: the storeroom with IDF-2's cabinet
function Storeroom({ A, P }) {
  const b = A.b, fs = P ? 19 : 20, T = clk(A)
  if (b < 6) return null
  const W = P ? [30, 104, 510, 484] : [180, 104, 840, 430], C = P ? [186, 150, 344, 336] : [404, 148, 580, 336]
  const fl = W[3], K = k => (b > 6 ? 1 : pp(A, k, 0.4))
  const strip = b === 6 ? pp(A, 'matters6', 0.5, 0.3) * (1 - pp(A, 'storeroom6', 0.35)) : 0, room = K('storeroom6')
  const dr = P ? [48, 292, 126, fl] : [212, 230, 296, fl], sh = P ? [380, 146, 496, 290] : [698, 146, 822, 300]
  const cab = K('twelve6'), perf = K('perforated6'), lock = K('locks6')
  const tipK = b === 7 ? pp(A, 'mop7', 0.55, 0.1, x => x * x) : b > 7 ? 1 : 0, mp = P ? [424, fl - 4, 186] : [676, fl - 4, 196]
  const vis = b === 7 ? pp(A, 'visitor7', 1.1) : b > 7 ? 1 : 0
  const ps = P ? 2.4 : 3.1, pEnd = P ? 160 : 352, pSt = P ? 87 : 254
  const small = b === 7 ? pp(A, 'console7k2', 0.35) : b > 7 ? 1 : 0, cp = [C[0] + (P ? 98 : 116), C[3] - 32]
  const keys = b === 6 ? 1 : b === 7 ? 1 - pp(A, 'mop7', 0.35, -0.35) : 0, arr = b === 7 ? pp(A, 'recovery7', 0.9) : 0
  const lockAt = [C[0] + 14, (C[1] + C[3]) / 2 - 4]
  const shelf = (y, items) => <g><path d={`M ${sh[0]} ${y} L ${sh[2]} ${y}`} stroke={PRI} strokeWidth="3.4" />{items.map(([k, dx], i) => (k === 'b' ? <path key={i} d={`M ${sh[0] + dx} ${y - 2} l 0 -22 l 5 -6 l 0 -7 l 8 0 l 0 7 l 5 6 l 0 22 Z`} fill={SURF} stroke={PRI} strokeWidth="2.2" /> : <rect key={i} x={sh[0] + dx} y={y - 26} width="34" height="24" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" />))}</g>
  const Kid = [0.2, 0.42, 0.62, 0.82]
  return (
    <g>
      <TLine x={P ? 40 : 60} y={P ? 92 : 92} text="IDF-2" s={P ? 20 : 22} w={800} p={b > 6 ? 1 : tpc(A, 'matters6', 'IDF-2')} />
      {strip > 0.001 && (() => {
        const [a, y0, c, y1] = P ? [70, 220, 470, 330] : [200, 200, 760, 320]
        return <g opacity={strip}><rect x={a} y={y0} width={c - a} height={y1 - y0} rx="4" fill={tint(SEC, 6)} stroke={PRI} strokeWidth="2.6" />{Kid.map(f => (Math.abs(f - 0.5) < 0.1 ? null : <line key={f} x1={mix(a, c, f)} y1={y0} x2={mix(a, c, f)} y2={y1} stroke={SEC} strokeWidth="2" />))}{glowBox((a + c) / 2 - 24, y0 + 30, 48, y1 - y0 - 60, glowOn(A, 'middle6', 1.6), 6)}<rect opacity={pp(A, 'middle6', 0.35)} x={(a + c) / 2 - 24} y={y0 + 30} width="48" height={y1 - y0 - 60} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.6" /><Txt x={(a + c) / 2} y={y1 + 30} s={fs} w={800}>{'middle of the floor'.slice(0, Math.round(19 * tpc(A, 'middle6', 'middle of the floor')))}</Txt></g>
      })()}
      {room > 0.001 && (
        <g opacity={room}>
          <path d={`M ${W[0]} ${fl} L ${W[0]} ${W[1]} L ${W[2]} ${W[1]} L ${W[2]} ${fl} Z`} fill={tint(SEC, 4)} stroke={PRI} strokeWidth="3" strokeLinejoin="round" />
          {b === 6 && <TLine x={P ? 116 : 142} y={92} text="a shared storeroom" s={fs} w={800} p={tpc(A, 'storeroom6', 'a shared storeroom')} />}
          <rect x={dr[0]} y={dr[1]} width={dr[2] - dr[0]} height={dr[3] - dr[1]} rx="3" fill={SURF} stroke={PRI} strokeWidth="2.6" /><circle cx={dr[2] - 12} cy={(dr[1] + dr[3]) / 2 + 24} r="4" fill={PRI} />
          <g opacity={K('cleaning6')}>
            {shelf(sh[1] + 52, [['b', 6], ['b', 34], ['x', 66]])}{shelf(sh[1] + 118, [['x', 8], ['b', 54], ['b', 82]])}
            <path d={`M ${sh[0]} ${sh[1]} L ${sh[0]} ${sh[3]} M ${sh[2]} ${sh[1]} L ${sh[2]} ${sh[3]}`} stroke={PRI} strokeWidth="2.6" />
            <path d={P ? `M 440 ${fl - 40} L 490 ${fl - 40} L 484 ${fl - 3} L 446 ${fl - 3} Z` : `M 746 ${fl - 44} L 800 ${fl - 44} L 793 ${fl - 3} L 753 ${fl - 3} Z`} fill={SURF} stroke={PRI} strokeWidth="2.4" /><path d={P ? `M 440 ${fl - 40} Q 465 ${fl - 72} 490 ${fl - 40}` : `M 746 ${fl - 44} Q 773 ${fl - 78} 800 ${fl - 44}`} fill="none" stroke={SEC} strokeWidth="2.2" />
            <g transform={`rotate(${(-(P ? 24.5 : 28.5) * tipK).toFixed(2)} ${mp[0]} ${mp[1]})`}><path d={`M ${mp[0]} ${mp[1] - 26} L ${mp[0]} ${mp[1] - mp[2]}`} stroke={PRI} strokeWidth="5" strokeLinecap="round" /><path d={`M ${mp[0] - 14} ${mp[1]} L ${mp[0] - 9} ${mp[1] - 26} L ${mp[0] + 9} ${mp[1] - 26} L ${mp[0] + 14} ${mp[1]} M ${mp[0] - 5} ${mp[1]} L ${mp[0] - 3} ${mp[1] - 22} M ${mp[0] + 5} ${mp[1]} L ${mp[0] + 3} ${mp[1] - 22}`} stroke={PRI} strokeWidth="2.6" fill="none" strokeLinecap="round" /></g>
          </g>
          {cab > 0.001 && (
            <g opacity={cab} data-obj="cabinet">
              {glowBox(C[0], C[1], C[2] - C[0], C[3] - C[1], Math.max(glowOn(A, 'twelve6', 1.6), glowOn(A, 'lockable8', 1.2), glowOn(A, 'perforated8', 1.2), bmp(A, 'mop7', 0.8, 0.6)), 5)}
              <rect x={C[0]} y={C[1]} width={C[2] - C[0]} height={C[3] - C[1]} rx="5" fill={SURF} stroke={PRI} strokeWidth="3.4" />
              {[0, 1, 2].map(i => <rect key={i} x={C[0] + 34} y={C[1] + 16 + i * ((C[3] - C[1] - 66) / 3)} width={C[2] - C[0] - 48} height="20" rx="2" fill={tint(SEC, 18)} stroke={SEC} strokeWidth="1.6" />)}
              <rect x={C[0] + 34} y={C[3] - 46} width={C[2] - C[0] - 48} height="30" rx="2" fill={tint(SEC, 18)} stroke={SEC} strokeWidth="1.8" /><circle cx={cp[0]} cy={C[3] - 31} r="6.5" fill={BG} stroke={PRI} strokeWidth="2.2" opacity={b >= 7 ? 1 : 0} />
              {perf > 0.001 && Array.from({ length: 63 }, (_, i) => { const cx = C[0] + 40 + (i % 7) * ((C[2] - C[0] - 60) / 6), cy = C[1] + 12 + Math.floor(i / 7) * ((C[3] - C[1] - 24) / 8); return Math.hypot(cx - cp[0], cy - (C[3] - 31)) < 22 * small ? null : <circle key={i} cx={cx} cy={cy} r="2.3" fill={PRI} opacity={0.75 * clamp(perf * 3 - i * 0.03)} /> })}
              <line x1={C[0] + 27} y1={C[1] + 3} x2={C[0] + 27} y2={C[3] - 3} stroke={PRI} strokeWidth="2" />
              {b === 6 && lock < 0.6 ? <StoryGlyph kind="padlock-open" x={lockAt[0]} y={lockAt[1]} s={0.95} /> : <g>{glowOn(A, b === 6 ? 'locks6' : b === 7 ? 'visitor7' : 'people8', 1.8) > 0.001 && <circle cx={lockAt[0]} cy={lockAt[1]} r="20" fill={WARN} opacity={0.4 * glowOn(A, b === 6 ? 'locks6' : b === 7 ? 'visitor7' : 'people8', 1.8)} />}<StoryGlyph kind="padlock" x={lockAt[0]} y={lockAt[1]} s={0.95} /></g>}
              {b === 6 && <TLine x={(C[0] + C[2]) / 2} y={C[1] - 12} text="12U, locked" anchor="middle" s={fs} w={800} p={Math.max(tpc(A, 'twelve6', '12U') * 0.25, pp(A, 'locks6', 0.4, 0, lin))} />}
              {small > 0.001 && <g><circle cx={cp[0]} cy={C[3] - 31} r="17" fill={SURF} opacity={0.9 * small} /><StoryGlyph kind="padlock" x={cp[0]} y={C[3] - 32} s={0.72} o={small} />{b === 7 && glowOn(A, 'console7k2', 1.6) > 0.001 && <circle cx={cp[0]} cy={C[3] - 31} r="20" fill="none" stroke={WARN} strokeWidth="3" opacity={glowOn(A, 'console7k2', 1.6)} />}</g>}
              {/* password recovery goes round the small padlock */}
              {arr > 0.001 && b === 7 && (() => { const c = [cp[0], C[3] - 31], r = 27, a = Math.PI * (1.15 + 1.45 * arr), pts = Array.from({ length: 22 }, (_, i) => { const t = mix(Math.PI * 1.15, a, i / 21); return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t) * 0.92] }), e = pts[21], d = a + Math.PI / 2; return <g fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d={dOf(pts)} stroke={BG} strokeWidth="8" /><path d={dOf(pts)} /><path d={`M ${e[0] - 11 * Math.cos(d - 0.6)} ${e[1] - 11 * Math.sin(d - 0.6)} L ${e[0]} ${e[1]} L ${e[0] - 11 * Math.cos(d + 0.6)} ${e[1] - 11 * Math.sin(d + 0.6)}`} /></g> })()}
            </g>
          )}
          {(b === 6 ? on(A, 'perforated6') : true) && [0, 1].map(i => <AirStream key={i} pts={[[C[0] - (P ? 50 : 78), C[1] + 18 + i * 26], [C[0] - 8, C[1] + 18 + i * 26]]} t={T} reduced={A.reduced} o={(b === 6 ? perf : 1) } s={0.85} thick={b === 8 ? glowOn(A, 'air8', 1.8) : 0} speed={34} />)}
          {keys > 0.001 && ['IT', 'practice manager'].map((t, i) => { const o = b === 6 ? pp(A, 'key6', 0.3, 0.1 + i * 0.5) : 1, y = P ? 368 + i * 34 : 366 + i * 32, x = P ? 190 : 420; return <g key={t} opacity={o * keys}><ShopGlyph kind="key" x={x + 4} y={y - 7} s={0.85} /><Txt x={x + 28} y={y} s={fs} w={800} anchor="start">{t}</Txt></g> })}
          <g opacity={K('signin6')}>{glowBox((dr[0] + dr[2]) / 2 - 17, dr[1] + 20, 34, 44, b === 6 ? glowOn(A, 'signin6', 1.8) : 0, 4)}<rect x={(dr[0] + dr[2]) / 2 - 17} y={dr[1] + 20} width="34" height="44" rx="2" fill={BG} stroke={PRI} strokeWidth="2.2" />{[0, 1, 2, 3].map(i => <line key={i} x1={(dr[0] + dr[2]) / 2 - 11} y1={dr[1] + 30 + i * 8} x2={(dr[0] + dr[2]) / 2 + (i % 2 ? 4 : 11)} y2={dr[1] + 30 + i * 8} stroke={SEC} strokeWidth="2" />)}<Txt x={(dr[0] + dr[2]) / 2} y={dr[1] - 12} s={fs} w={800}>{P ? 'sign in' : 'sign-in sheet'}</Txt></g>
          {vis > 0.001 && (
            <g>
              <PersonGlyph x={mix(pSt, pEnd, vis)} y={fl - 14.5 * ps} s={ps} o={clamp(vis * 5)} />
            </g>
          )}
          {b === 7 && <StoryGlyph kind="stopwatch" x={P ? 218 : 432} y={P ? 432 : 398} s={1.05} o={pp(A, 'slows7', 0.3)} rot={A.reduced ? 0 : 8 * Math.sin(since(A, 'slows7') * 6) * glowOn(A, 'slows7', 2)} />}
          {b === 7 && <TLine x={P ? 164 : 418} y={P ? 384 : 366} text="recovery: still works" s={fs} w={800} p={tpc(A, 'recovery7', 'recovery: still works')} />}
          {b === 7 && <TLine x={P ? 240 : 456} y={P ? 440 : 405} text="but it takes time" s={fs} w={800} p={tpc(A, 'slows7', 'but it takes time', 0.1)} />}
        </g>
      )}
      {b === 7 && <LabStrip P={P} y={P ? 576 : 452} lab={37} text="step 5 · console password" o={pp(A, 'lab7', 0.3)} p={tpc(A, 'lab7', 'Lab 37 · step 5 · console password', 0.1, 30)} />}
    </g>
  )
}
function LocksScene({ A, P }) {
  const b = A.b, six = b > 7 ? 1 : pp(A, 'six7', 0.3), all = b === 7 ? glowOn(A, 'order7', 2) : 0
  return (
    <g>
      {b <= 4 && <LockAttack A={A} P={P} />}
      {(b === 4 || b === 5) && <LockLayers A={A} P={P} />}
      {(b === 5 || b === 6) && <DoorCuts A={A} P={P} />}
      <Storeroom A={A} P={P} />
      <OrderTracker P={P} fill={[1, 1, 1, 1, 1, six]} teaching={5} pPillO={b === 0 ? lanePill(A, ['lock0']) : 0} pulse={[all, all, all, all, all, Math.max(all, glowOn(A, 'lock0', 1.6), glowOn(A, 'six7', 0.8))]} />
    </g>
  )
}

// ====================================================================================================================
// 19 · final — The finished order sheet (`closet-final`)
// ====================================================================================================================
const QUESTIONS = { 0: ['live0', 'closet0', 'where does it live?', 'IDF-2, mid-floor · jacks < 60 m'], 2: ['holds0', 'twelve0', 'what holds it?', '12U wall cabinet'], 3: ['cool0', 'clear0', 'how does it stay cool?', 'clear in + out · blanks · vent'], 5: ['touch0', 'key0', 'who can touch it?', 'locked · IT + manager'] }
const inkS = { fill: 'none', stroke: PRI, strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
const holes = (x, y, w, h, nx, ny, r = 1.7) => Array.from({ length: nx * ny }, (_, i) => <circle key={i} cx={x + (i % nx) * (w / (nx - 1))} cy={y + Math.floor(i / nx) * (h / (ny - 1))} r={r} fill={PRI} />)
// the six pictures at the rows' ends, ≤ 44 units round (0, 0)
function sheetPics(A, k) {
  const T = clk(A), b = A.b, R = A.reduced
  const st = (key, i, gap = 0.5) => (b > 0 ? 1 : pp(A, key, 0.35, 0.3 + i * gap))
  const panels = i => (b > 1 ? 1 : pp(A, 'panels1', 0.3, i * 0.3)), ph = i => (b === 1 ? bmp(A, 'copper1', 0.9, i * 0.95) : 0)
  return [
    <g key="0" opacity={k(0)}><rect x="-7" y="-13" width="14" height="26" rx="2" fill={SURF} stroke={PRI} strokeWidth="2.4" /><path {...inkS} d="M -11 0 L -21 0 M -16 -5 L -21 0 L -16 5 M 11 0 L 21 0 M 16 -5 L 21 0 L 16 5" /></g>,
    <g key="1" opacity={k(1)}>{[0, 1].map(i => { const p = b > 1 ? 1 : pp(A, 'backbone1', 0.6, 0.5 + i * 0.9), y = i ? 9 : -9; return <g key={i}>{[-3.5, 3.5].map(d => <line key={d} x1="-21" y1={y + d} x2={-21 + 42 * p} y2={y + d} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" opacity={p > 0.01 ? 1 : 0} />)}{p > 0.98 && !R && <circle cx={-19 + ((T * 26 + i * 19) % 38)} cy={y - 3.5} r="3.4" fill={PRI} />}</g> })}</g>,
    <g key="2" opacity={k(2)}><rect x="-14" y="-20" width="28" height="40" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.4" />{[-13, -4, 5].map(y => <rect key={y} x="-9" y={y} width="18" height="6" rx="1" fill={tint(SEC, 30)} stroke={PRI} strokeWidth="1.6" />)}</g>,
    <g key="3" opacity={k(3)}><rect x="-12" y="-17" width="24" height="34" rx="2" fill={SURF} stroke={PRI} strokeWidth="2.4" opacity={st('clear0', 0)} /><g opacity={st('clear0', 1)}><AirStream pts={[[-22, 6], [22, 6]]} t={T} reduced={R} s={0.6} speed={16} gap={11} /></g><path {...inkS} strokeWidth="2" d="M -6 -11 L 6 -11 M -6 -6 L 6 -6" opacity={st('clear0', 2)} /></g>,
    <g key="4" opacity={k(4)}>{[0, 1].map(i => <g key={i} opacity={panels(i)}>{glowBox(-21, i ? 3 : -15, 42, 13, ph(i), 2, WARN, 3)}<rect x="-21" y={i ? 3 : -15} width="42" height="13" rx="2" fill={SURF} stroke={PRI} strokeWidth="2.2" />{i ? [-13, -4, 5, 14].map(x => <g key={x}><circle cx={x - 2} cy="9.5" r="1.7" fill={PRI} /><circle cx={x + 3} cy="9.5" r="1.7" fill={PRI} /></g>) : [-15, -8, -1, 6, 13].map(x => <rect key={x} x={x - 2} y="-11" width="5" height="5" fill={PRI} />)}</g>)}</g>,
    <g key="5" opacity={k(5)}><rect x="-14" y="-20" width="28" height="40" rx="2" fill={SURF} stroke={PRI} strokeWidth="2.4" />{holes(-8, -14, 16, 28, 4, 6)}<circle cx="0" cy="3" r="12" fill={SURF} /><StoryGlyph kind="padlock" x={0} y={2} s={0.75} /></g>,
  ]
}
function FinalSheet({ A, P }) {
  const b = A.b
  if (b > 2) return null
  const o = b === 0 ? (A.reduced ? 1 : clamp(A.t / 0.5)) : b === 2 ? 1 - pp(A, 'first2', 0.4, -0.1) : 1
  if (!(o > 0.001)) return null
  const box = P ? [24, 96, 516, 606] : [120, 72, 840, 506], pitch = P ? 64 : 53
  const all = b === 1 ? glowOn(A, 'order1', 1.2) : 0
  const add = { 1: ['backbone1', '2 pairs, single-mode'], 4: ['panels1', '1 copper + 1 fiber'] }
  const ansO = i => (QUESTIONS[i] ? (b > 0 ? 1 : pp(A, QUESTIONS[i][1], 0.3)) : b > 1 ? 1 : b === 1 ? pp(A, add[i][0], 0.3) : 0)
  const rows = [0, 1, 2, 3, 4, 5].map(i => {
    const q = QUESTIONS[i]
    if (q) {
      const done = b > 0 || on(A, q[1])
      return { p: 1, done: 1, hi: 0.6 * Math.max(all, b === 0 ? Math.max(glowOn(A, 'four0', 1.8), glowOn(A, q[0], 1.4)) : 0), aid: done ? q[3] : q[2], aidP: done && b === 0 ? tpc(A, q[1], q[3], 0, 20) : 1, aidO: 1 }
    }
    return { p: 1, done: 1, hi: 0.6 * Math.max(all, b === 1 ? Math.max(glowOn(A, 'added1', 1), glowOn(A, add[i][0], 1.4)) : 0), aid: b > 1 || (b === 1 && on(A, add[i][0])) ? add[i][1] : undefined, aidP: b > 1 ? 1 : tpc(A, add[i][0], add[i][1]), aidO: 1 }
  })
  const k = i => (i === 0 && b === 0 ? pp(A, 'closet0', 0.4, 1.3) : ansO(i)), pics = sheetPics(A, k)
  const slotO = b === 0 ? pp(A, 'answered0', 0.4) : 1
  const z = b === 0 ? mix(0.94, 1, o) : 1, cx = (box[0] + box[2]) / 2, cy = (box[1] + box[3]) / 2
  return (
    <g opacity={o} transform={z < 0.999 ? `translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})` : undefined}>
      <OrderSheet P={P} box={box} pitch={pitch} aidX={360} rows={rows} pics={pics.map((pic, i) => (
        <g key={i}>{slotO * (1 - k(i)) > 0.01 && (QUESTIONS[i] || b === 1) && <rect x="-20" y="-20" width="40" height="40" rx="5" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 6" opacity={slotO * (1 - k(i))} />}{pic}</g>
      ))} />
      {/* the foot of the sheet: this time Dana signs it */}
      {(() => {
        const lx = P ? 186 : 480, ly = P ? 578 : 476, x1 = lx + 190, k = b > 1 ? 1 : b === 1 ? pp(A, 'dana1', 0.9, -0.15, lin) : 0
        return (
          <g>
            {b === 1 && glowBox(lx - 6, ly - 28, 202, 36, glowOn(A, 'cross1', 1.6), 8)}
            <Txt x={lx - 14} y={ly} s={P ? 19 : 20} w={800} anchor="end">approved by</Txt>
            <line x1={lx} y1={ly + 6} x2={x1} y2={ly + 6} stroke={SEC} strokeWidth="2" strokeDasharray={k > 0.98 ? undefined : '7 6'} />
            {k > 0.001 && <g transform={`translate(${lx + 14} ${ly - 1}) skewX(-14)`}><Txt x={0} y={0} s={26} w={700} anchor="start">{'Dana'.slice(0, Math.ceil(4 * k))}</Txt></g>}
            {b === 1 && k > 0.001 && k < 0.999 && <StoryGlyph kind="pencil" x={lx + 30 + 66 * k} y={ly - 14} s={0.9} />}
            <OkDot x={x1 - 22} y={ly - 10} r={12} o={b > 1 ? 1 : b === 1 ? pp(A, 'cross1', 0.3) : 0} />
          </g>
        )
      })()}
    </g>
  )
}
// b2: the long cable becomes the plan
function FinalPlan({ A, P }) {
  const b = A.b, fs = P ? 19 : 20
  if (b < 2 || b > 3) return null
  const o = b === 2 ? pp(A, 'first2', 0.45) : 1 - pp(A, 'pairs3', 0.35, -0.3)
  if (!(o > 0.001)) return null
  const G = buildingGeo(P), was = b === 2 ? 1 - pp(A, 'short2', 0.4, -0.2) : 0, now = b === 2 ? pp(A, 'short2', 0.4) : 1
  const drawn = b === 2 ? pp(A, 'long2', 1.1, 0.35, undefined) : 1
  const q = b === 2 ? pp(A, 'trust2', 0.3) * was : 0, hi = b === 2 ? pp(A, 'second2', 0.3) : 1
  return (
    <g opacity={o}>
      <Building
        P={P} t={clk(A)} reduced={A.reduced} floors={{ f2: { hi } }}
        idf={{ o: now, p: b === 2 ? pp(A, 'short2', 0.6) : 1, label: 'IDF-2', labelO: now, gear: [now, now, b === 2 ? pp(A, 'fiber2', 0.3) : 1], lights: now }}
        mdf={{ o: 1, label: 'MDF' }} slots={{ core: { o: 1 }, fdp: { o: b === 2 ? pp(A, 'fiber2', 0.4, 0.4) : 1 } }}
        routes={was > 0.001 ? [{ id: 'long', pts: 'long', p: drawn, o: was, warnFrom: b === 2 && on(A, 'twenty2') ? 0.75 : undefined, struck: b === 2 && drawn > 0.98 ? 1 : 0 }] : []}
        runs={Array.from({ length: 8 }, (_, i) => ({ o: now, p: b === 2 ? pp(A, 'short2', 0.6, 0.3 + i * 0.1) : 1 }))}
        bb={{ o: b === 2 ? pp(A, 'fiber2', 0.2) : 1, p: b === 2 ? pp(A, 'fiber2', 0.8) : 1, thick: 1, pulse: b === 2 ? pp(A, 'fiber2', 0.3, 0.8) : 1 }}
        linkLight={was > 0.001 && (b > 2 || on(A, 'light2')) ? { o: was * pp(A, 'light2', 0.3), state: 'blink' } : undefined}
      />
      {q > 0.001 && <g opacity={q}><circle cx={G.light[0] - 29} cy={G.light[1]} r="13" fill={BG} stroke={WARN} strokeWidth="2.6" /><Txt x={G.light[0] - 29} y={G.light[1] + 7} s={fs} w={800} fill={WARN}>?</Txt></g>}
      <g opacity={was}><TLine x={P ? 36 : 60} y={P ? 528 : 466} text="120 m > 90 m in the walls" s={P ? 20 : 22} w={800} p={Math.max(tpc(A, 'twenty2', '120 m') * 0.2, pp(A, 'ninety2', 0.7, 0, lin))} hi={glowOn(A, 'ninety2', 1.4)} /></g>
      {/* the first order line, crossed out, where the opening showed it */}
      {b === 2 && was > 0.001 && (() => {
        const [x, y, w, h] = P ? [24, 548, 492, 56] : [420, 440, 480, 60], text = '1 × copper cable, 120 m', x2 = x + 30 + txW(text, P ? 19 : 21) * 0.92
        return (
          <g opacity={was} data-obj="order card">
            <rect x={x} y={y} width={w} height={h} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.4" />
            <Txt x={x + 24} y={y + h / 2 + 7} s={P ? 19 : 21} w={800} anchor="start">{text}</Txt>
            <line x1={x + 18} y1={y + h / 2} x2={mix(x + 18, x2, pp(A, 'crossed2', 0.4))} y2={y + h / 2} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" opacity={pp(A, 'crossed2', 0.1)} />
          </g>
        )
      })()}
    </g>
  )
}
// b3: PairCards — four look-alike pairs, a small picture and two lines each
const swSide = (x, dir, o = 1) => <g opacity={o}><rect x={x} y="-17" width="22" height="34" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.4" />{[-10, 0, 10].map(y => <rect key={y} x={dir < 0 ? x - 5 : x + 21} y={y - 3} width="6" height="6" fill={PRI} />)}</g>
function pairPic(kind, T, R) {
  const cab = (x, w, h) => <g><rect x={x} y={-h / 2} width={w} height={h} rx="3" fill={SURF} stroke={PRI} strokeWidth="2.4" />{[-0.28, 0, 0.28].map(f => <rect key={f} x={x + 4} y={f * h - 3} width={w - 8} height="6" rx="1" fill={tint(SEC, 34)} />)}</g>
  if (kind === 'mdf') return <g><rect x="-30" y="-9" width="16" height="18" rx="2" fill={SURF} stroke={PRI} strokeWidth="2.4" /><line x1="-14" y1="0" x2="-4" y2="0" stroke={PRI} strokeWidth="3" />{cab(-4, 34, 50)}</g>
  if (kind === 'idf') return cab(-12, 24, 32)
  if (kind === 'horizontal') return <g>{cab(-31, 20, 34)}<line x1="-11" y1="0" x2="13" y2="0" stroke={PRI} strokeWidth="3" /><rect x="13" y="-11" width="18" height="22" rx="2" fill={SURF} stroke={PRI} strokeWidth="2.4" /><rect x="18" y="-4" width="8" height="8" fill={PRI} /></g>
  if (kind === 'backbone') return <g>{cab(-32, 18, 32)}{cab(8, 24, 48)}<path d="M -14 -3 L 8 -3 M -14 3 L 8 3" stroke={PRI} strokeWidth="2.4" /></g>
  if (kind === 'patch') return <g><rect x="-28" y="-6" width="56" height="18" rx="2" fill={SURF} stroke={PRI} strokeWidth="2.4" />{[-21, -12.6, -4.2, 4.2, 12.6, 21].map((x, i) => <g key={x}><path d={`M ${x} 6 L ${x} -20`} stroke={i % 2 ? SEC : PRI} strokeWidth="3" strokeLinecap="round" /><path d={`M ${x - 3} 1 L ${x} 6 L ${x + 3} 1`} fill="none" stroke={PRI} strokeWidth="1.8" /></g>)}</g>
  if (kind === 'fiber') return <g><rect x="-30" y="-22" width="60" height="44" rx="4" fill={SURF} stroke={SEC} strokeWidth="2" /><path d="M -30 12 L -8 12 A 13 13 0 1 1 8 12 L 30 12" {...inkS} strokeWidth="2.4" /><rect x="-9" y="8.5" width="18" height="7" rx="3" fill={BG} stroke={PRI} strokeWidth="2.2" /></g>
  if (kind === 'intake') return <g>{swSide(8, -1)}{[-9, 9].map((y, i) => <AirStream key={i} pts={[[-32, y], [2, y]]} t={T + i * 0.2} reduced={R} s={0.55} speed={18} gap={12} />)}</g>
  return <g>{swSide(-30, 1)}{[-10, 10].map((y, i) => <AirStream key={i} wavy pts={[[-8, y], [34, y]]} t={T + i * 0.5} reduced={R} s={0.6} speed={16} gap={21} />)}</g>
}
const PAIRS = [
  [['main3', 'mdf', 'MDF', 'main room'], ['closet3', 'idf', 'IDF', 'floor closet']],
  [['jack3', 'horizontal', 'horizontal', 'closet to jack'], ['closet3k4', 'backbone', 'backbone', 'closet to closet']],
  [['copper3', 'patch', 'patch panel', 'punched-down copper'], ['spliced3', 'fiber', 'fiber panel', 'spliced fiber']],
  [['in3', 'intake', 'intake', 'in at the ports'], ['out3', 'exhaust', 'exhaust', 'out at the ports']],
]
function PairCards({ A, P }) {
  if (A.b < 3) return null
  const T = clk(A), fs = P ? 19 : 20
  return (
    <g>
      {PAIRS.map((halves, c) => {
        const [x, y, w, h] = P ? [24, 84 + c * 140, 492, 128] : [120, 76 + c * 100, 720, 88]
        const f = pp(A, 'pairs3', 0.4, 0.1 + c * 0.12)
        return (
          <g key={c} opacity={f}>
            <rect x={x} y={y} width={w} height={h} rx="10" fill={tint(SEC, 5)} stroke={SEC} strokeWidth="2" />
            <line x1={P ? x + 14 : x + w / 2} y1={P ? y + h / 2 : y + 12} x2={P ? x + w - 14 : x + w / 2} y2={P ? y + h / 2 : y + h - 12} stroke={SEC} strokeWidth="1.8" />
            {halves.map(([k, pic, a, d], j) => {
              const hx = P ? x : x + (j * w) / 2, hy = P ? y + (j * h) / 2 : y, hh = P ? h / 2 : h, my = hy + hh / 2, last = k === 'out3'
              const o = pp(A, k, last ? 0.2 : 0.35, last ? -0.1 : 0)
              return o > 0.001 ? (
                <g key={k} opacity={o}>
                  {glowBox(hx + 5, hy + 5, (P ? w : w / 2) - 10, hh - 10, glowOn(A, k, 1.2) * 0.7, 7, WARN, 0)}
                  <g transform={`translate(${hx + 54} ${my})${P ? ' scale(0.94)' : ' scale(1.15)'}`}>{pairPic(pic, T, A.reduced)}</g>
                  <Txt x={hx + 108} y={my - 6} s={fs} w={800} anchor="start">{a}</Txt>
                  <Txt x={hx + 108} y={my + (P ? 19 : 21)} s={fs} w={600} anchor="start">{d}</Txt>
                </g>
              ) : null
            })}
          </g>
        )
      })}
    </g>
  )
}
function FinalScene({ A, P }) {
  const trk = A.b === 0 && !A.reduced ? 1 - clamp(A.t / 0.45) : 0
  return (
    <g>
      {trk > 0.001 && <OrderTracker P={P} fill={[1, 1, 1, 1, 1, 1]} teaching={5} o={trk} />}
      <FinalSheet A={A} P={P} />
      <FinalPlan A={A} P={P} />
      <PairCards A={A} P={P} />
    </g>
  )
}

registerAnims({
  'patch-panel': PanelScene, // panel
  'fiber-panel': FiberScene, // fpanel
  'lock-down': LocksScene, // locks
  'closet-final': FinalScene, // final
})
