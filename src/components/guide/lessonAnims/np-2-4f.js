'use client'
// Chapter 2.4 Part 2 scenes, file f: temp, humidity, closet, detect, sprinklers, agents, lookalikes, final.
// Source of truth: docs/video-plans/network-plus-2-4b.md (APPROVED v2.1), the scenes' said → shown tables and Phone lines, plus
// Part 1's shared sections (docs/video-plans/network-plus-2-4.md). Cue keys come from ch-2-4b-lesson.js. Shared drawings:
// np-2-4.js (RackSide, AirStream, OnPill, ShopGlyph).
// - `temp-intake` (temp): RackSide, RangeBar (°C), the door and its thermostat outside both aisles
// - `humidity-range` (humidity): StaticPic, DewPic, the glass, RangeBar (% RH)
// - `summer-closet` (closet): ClosetView, two small RangeBars, the three devices of Lab 37's test
// - `fire-triangle` (detect): FireTri, Room `mdf`, the class tiles
// - `sprinkler-types` (sprinklers): PipeRig `four` and `test`
// - `clean-agents` (agents): Room `gas`, Room `mdf` / `idf2`, two question cards
// - `power-lookalikes` (lookalikes): PairCard pictures
// - `walk-room` (final): WalkTiles, Room `store`, FacForm
// Red = a real fault the narration names (a switch that shuts off, a soaked rack, the cut backbone); amber = out of range, a
// trap or a what-if; neutral ✕ = the wrong choice. Water = drops and a hatched fill, air in a pipe = loose dots, gas = haze.
// Every moving picture is a pure function of the beat's clock with a FIXED number of parts, so nothing can loop for ever.
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Dev, Link, StoryGlyph, pointAlong, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { TopChip } from '@/components/guide/lessonAnims/np-2-1a'
import { Glow, OkDot, PersonGlyph, Pill, RideChip, SensorGlyph, TLine, bw } from '@/components/guide/lessonAnims/np-2-3e'
import { AirStream, OnPill, RackSide, ShopGlyph, rackSideGeo } from '@/components/guide/lessonAnims/np-2-4'
import { FacForm } from '@/components/guide/lessonAnims/np-2-4d'

const { Txt, XBadge, Burst, tint, clamp, mix, bump } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)'
const lin = x => x
const ease = x => { const q = clamp(x); return q * q * (3 - 2 * q) }
const dflt = (v, d = 1) => (v == null ? d : v)
const fsOf = P => (P ? 19 : 20)
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const frac = x => x - Math.floor(x)

// ---------------------------------------------------------------------------------------------------------------------
// cue helpers that tolerate a cue the scene doesn't define (A.since is ±Infinity for a cue in another beat)
const has = (A, k) => !!k && (k[0] === '#' || A.has(k))
const pp = (A, k, dur = 0.45, delay = 0, e) => (has(A, k) ? A.p(k, dur, delay, e) : 0)
const since = (A, k) => { if (!has(A, k)) return -Infinity; const s = A.since(k); return s === Infinity ? 1e6 : s }
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = since(A, k) - delay; return Number.isFinite(s) && s >= 0 && s < dur && !A.reduced ? bump(s, dur) : 0 }
const tpc = (A, k, text, delay = 0, rate = 24) => pp(A, k, Math.max(0.3, String(text || '').length / rate), delay, lin)
const io = (A, a, b, dIn = 0.4, dOut = 0.35, dlIn = 0, dlOut = 0) => pp(A, a, dIn, dlIn) * (b ? 1 - pp(A, b, dOut, dlOut) : 1)
// a glow that rises on k and is gone `hold` seconds later
const glowOn = (A, k, hold = 1.6) => { const s = since(A, k); return Number.isFinite(s) && s >= 0 ? clamp(Math.min(s / 0.3, (hold - s) / 0.4 + 1)) : 0 }
const burstAt = (A, k, x, y, r = 22, delay = 0) => (has(A, k) && Number.isFinite(A.since(k)) ? <Burst key={`bu-${k}-${x}`} x={x} y={y} s={A.since(k) - delay} r={r} reduced={A.reduced} /> : null)
const inBeat = (A, k) => has(A, k) && Number.isFinite(A.since(k)) && A.since(k) >= 0

// ---------------------------------------------------------------------------------------------------------------------
// small drawings
// a water drop (24 high at s 1)
function Drop({ x, y, s = 1, o = 1, c = PRI, fill, dash }) {
  if (!(o > 0.001)) return null
  return <path d="M 0 -13 Q 9 0 9 5 A 9 9 0 0 1 -9 5 Q -9 0 0 -13 Z" transform={`translate(${x} ${y}) scale(${s})`} fill={fill || tint(SEC, 26)} stroke={c} strokeWidth={2.2 / Math.max(0.5, s)} strokeLinejoin="round" strokeDasharray={dash ? '4 3' : undefined} opacity={o} />
}
// a flame: an amber fill under the shared outline; `t` makes it flicker; k 0..1 = its size
function Flame({ x, y, s = 1, o = 1, k = 1, t = 0, reduced }) {
  if (!(o > 0.001) || !(k > 0.02)) return null
  const fl = reduced || !Number.isFinite(t) ? 1 : 1 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 14.3)
  return (
    <g opacity={o} transform={`translate(${x} ${y + 17 * s * (1 - k)}) scale(${s * k} ${s * k * fl})`} data-obj="flame">
      <path d="M 1 -18 Q 3 -9 9 -4 Q 14 1 12 8 Q 9 17 0 17 Q -9 17 -12 8 Q -13 1 -7 -5 Q -6 0 -3 1 Q -5 -10 1 -18 Z" fill={tint(WARN, 55)} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 0 5 Q 5 9 3 13 Q 0 16 -3 13 Q -5 9 0 5 Z" fill={PRI} />
    </g>
  )
}
// an ice crystal
function Flake({ x, y, s = 1, o = 1, c = PRI }) {
  if (!(o > 0.001)) return null
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round">{[0, 60, 120].map(a => <path key={a} transform={`rotate(${a})`} d="M 0 -15 L 0 15 M -5 -12 L 0 -7 L 5 -12 M -5 12 L 0 7 L 5 12" />)}</g>
}
function Sun({ x, y, s = 1, o = 1, t = 0 }) {
  if (!(o > 0.001)) return null
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s}) rotate(${Number.isFinite(t) ? (t * 8) % 45 : 0})`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round"><circle r="8" fill={tint(WARN, 60)} />{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <line key={a} x1="0" y1="-12.5" x2="0" y2="-17.5" transform={`rotate(${a})`} />)}</g>
}
function Sweater({ x, y, s = 1, o = 1 }) {
  if (!(o > 0.001)) return null
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round"><path d="M -6 -14 L -13 -10 L -20 9 L -14 11 L -10 2 L -10 15 L 10 15 L 10 2 L 14 11 L 20 9 L 13 -10 L 6 -14 Q 0 -8 -6 -14 Z" /><path d="M -10 10 L 10 10 M -7 0 L -3.5 4 L 0 0 L 3.5 4 L 7 0" fill="none" strokeWidth="1.8" /></g>
}
// a bell; ring 0..1 = the swing right now
function Bell({ x, y, s = 1, o = 1, ring = 0, t = 0, disc = 1 }) {
  if (!(o > 0.001)) return null
  const sw = ring > 0.001 && Number.isFinite(t) ? Math.sin(t * 26) * 14 * ring : 0
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="bell">
      {ring > 0.001 && <circle r={24 * s + 5} fill={WARN} opacity={0.3 * clamp(ring)} />}
      {disc > 0.001 && <circle r={24 * s} fill={SURF} stroke={PRI} strokeWidth="2.4" />}
      <g transform={`rotate(${sw.toFixed(1)}) scale(${s * 0.95})`}><Glyph kind="bell" c={PRI} /></g>
    </g>
  )
}
// a door seen from inside the room: k 0..1 = open
function Door({ x0, y0, x1, y1, o = 1, open = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  const k = clamp(open), w = x1 - x0, sk = 14 * k, xe = mix(x1, x0 + w * 0.34, k)
  return (
    <g opacity={o} data-obj="door">
      {hi > 0.001 && <rect x={x0 - 6} y={y0 - 6} width={w + 12} height={y1 - y0 + 6} rx="6" fill={WARN} opacity={0.3 * hi} />}
      <rect x={x0} y={y0} width={w} height={y1 - y0} fill={k > 0.05 ? BG : SURF} stroke={SEC} strokeWidth="2.6" />
      <path d={`M ${x0} ${y0} L ${xe} ${y0 + sk} L ${xe} ${y1 + sk * 0.5} L ${x0} ${y1} Z`} fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx={mix(x1 - 10, xe - 6, k)} cy={(y0 + y1) / 2 + 6} r="3.4" fill={PRI} />
    </g>
  )
}
// N drops falling from (x, y0) to y1, spread `w` wide; `s` = seconds since the water started (the stream's front travels)
function Falling({ x, y0, y1, w = 26, n = 9, s = 1e6, o = 1, t = 0, speed = 150, reduced, size = 0.55 }) {
  if (!(o > 0.001) || !(s > 0)) return null
  const H = Math.max(1, y1 - y0), T = Number.isFinite(t) ? t : 0
  return (
    <g opacity={o} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const q = reduced ? (i + 0.5) / n : frac((T * speed) / H + i / n)
        if (Number.isFinite(s) && q * H > s * speed) return null
        const fan = frac(i * 0.618 + 0.3) - 0.5
        return <Drop key={i} x={x + fan * w * (0.35 + 0.65 * q)} y={y0 + q * H} s={size} o={clamp(q * 8) * clamp((1 - q) * 6 + 0.3)} />
      })}
    </g>
  )
}
// haze: soft wisps spread over a box (x0..x1, y0..y1), growing from `from` [x, y]; k 0..1
function Haze({ x0, y0, x1, y1, from, k = 1, o = 1, t = 0, n = 26, c = SEC, reduced }) {
  if (!(o > 0.001) || !(k > 0.001)) return null
  const T = reduced || !Number.isFinite(t) ? 0 : t, f = from || [(x0 + x1) / 2, y0]
  const R = Math.hypot(Math.max(f[0] - x0, x1 - f[0]), Math.max(f[1] - y0, y1 - f[1]))
  return (
    <g opacity={o} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const gx = x0 + 22 + frac(i * 0.7549 + 0.2) * (x1 - x0 - 44), gy = y0 + 14 + frac(i * 0.5698 + 0.17) * (y1 - y0 - 28)
        const d = Math.hypot(gx - f[0], gy - f[1]) / R, a = clamp((k * 1.25 - d) * 5)
        if (a <= 0.01) return null
        const dx = Math.sin(T * 0.9 + i * 1.7) * 6, dy = Math.cos(T * 0.7 + i * 2.3) * 3
        return <path key={i} d={`M ${gx - 17 + dx} ${gy + dy} q 8 -8 16 0 t 16 0`} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" opacity={a * 0.75} />
      })}
    </g>
  )
}

// ====================================================================================================================
// RangeBar: one scale with a good band, a pointer and flags (°C in temp, % RH in humidity, two small ones in closet)
// ====================================================================================================================
// RangeBar({ P, x0, x1, y0, y1, v0, v1 (the scale), scaleP (0..1: the ticks draw), step, band [lo, hi], bandP, bandO, lo, hi: { text, p, o,
//   hi (glow) }, ly (labels' baseline), ptr { v, text, tone, o, p, ty, anchor, tx }, ghost { v, text, o, ty }, zone { from, to, o } (hatched), wide [lo, hi, o] })
const barX = (B, v) => mix(B.x0, B.x1, (v - B.v0) / (B.v1 - B.v0))
function Pointer({ B, v, text, tone, o = 1, p = 1, ty, anchor = 'middle', tx, dashed, P }) {
  if (!(o > 0.001)) return null
  const x = barX(B, v), c = tone === 'warn' ? WARN : dashed ? SEC : PRI
  return (
    <g opacity={o} data-obj="pointer">
      <path d={`M ${x - 9} ${B.y0 - 17} L ${x + 9} ${B.y0 - 17} L ${x} ${B.y0 - 2} Z`} fill={dashed ? 'none' : c} stroke={c} strokeWidth="2" strokeLinejoin="round" strokeDasharray={dashed ? '4 3' : undefined} />
      <line x1={x} y1={B.y0 - 2} x2={x} y2={B.y1} stroke={c} strokeWidth="3.4" strokeDasharray={dashed ? '4 4' : undefined} />
      {text && <TLine x={tx ?? x} y={ty ?? B.y0 - 24} text={text} p={p} s={fsOf(P)} w={800} anchor={anchor} fill={dashed ? SEC : PRI} />}
    </g>
  )
}
function RangeBar({ P, x0, x1, y0, y1, v0, v1, scaleP = 1, step = 5, band, bandP = 1, bandO = 1, lo = {}, hi = {}, ly, ptr, ghost, zone, wide, o = 1, id = 'rb' }) {
  if (!(o > 0.001)) return null
  const B = { x0, x1, y0, y1, v0, v1 }
  const LY = ly ?? y1 + 24, s = fsOf(P), n = Math.round((v1 - v0) / step)
  const bx0 = barX(B, band[0]), bx1 = barX(B, band[1])
  return (
    <g opacity={o} data-obj="range bar">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={Math.min(8, (y1 - y0) / 2)} fill={SURF} stroke={SEC} strokeWidth="2.2" />
      {bandO * bandP > 0.001 && <rect x={bx0} y={y0 + 2} width={(bx1 - bx0) * clamp(bandP)} height={y1 - y0 - 4} fill={tint(OK, 48)} opacity={bandO} />}
      {bandP > 0.001 && <line x1={bx0} y1={y0} x2={bx0} y2={y1} stroke={PRI} strokeWidth="2.6" opacity={bandO * clamp(bandP * 4)} />}
      {bandP > 0.95 && <line x1={bx1} y1={y0} x2={bx1} y2={y1} stroke={PRI} strokeWidth="2.6" opacity={bandO} />}
      {Array.from({ length: Math.max(0, n - 1) }, (_, i) => { const x = mix(x0, x1, (i + 1) / n); return (i + 1) / n <= scaleP + 0.001 ? <line key={i} x1={x} y1={y1 - 8} x2={x} y2={y1 - 1} stroke={SEC} strokeWidth="2" /> : null })}
      {zone && dflt(zone.o) > 0.001 && (() => {
        const a = barX(B, zone.from), b = barX(B, zone.to), H = y1 - y0 - 4
        return <g opacity={zone.o}><rect x={a} y={y0 + 2} width={b - a - 2} height={H} fill={tint(WARN, 22)} />{Array.from({ length: Math.min(30, Math.max(1, Math.floor((b - a - H) / 11) + 1)) }, (_, i) => <line key={i} x1={a + i * 11 + 1} y1={y1 - 2} x2={a + i * 11 + H + 1} y2={y0 + 2} stroke={PRI} strokeWidth="2" />)}<line x1={a} y1={y0} x2={a} y2={y1} stroke={PRI} strokeWidth="2.6" /></g>
      })()}
      {wide && wide[2] > 0.001 && <rect x={barX(B, wide[0])} y={y0 - 5} width={barX(B, wide[1]) - barX(B, wide[0])} height={y1 - y0 + 10} rx="6" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="8 6" opacity={wide[2]} />}
      {[[lo, bx0, 'lo'], [hi, bx1, 'hi']].map(([l, x, k]) => (l.text && dflt(l.p) > 0.001 ? <TLine key={`${id}${k}`} x={l.x ?? x} y={LY} text={l.text} p={l.p} o={dflt(l.o)} s={s} w={800} anchor={l.anchor || 'middle'} hi={dflt(l.hi, 0)} /> : null))}
      {ghost && <Pointer B={B} P={P} {...ghost} dashed />}
      {ptr && <Pointer B={B} P={P} {...ptr} />}
    </g>
  )
}

// ====================================================================================================================
// temp — temp-intake
// ====================================================================================================================
function TempIntake({ A, P }) {
  const t = A.t, R = A.reduced, s = fsOf(P)
  // b0–b1 have no scale yet, so the rack is tall; it makes room when the scale is named, and again for the water sensor
  const up = pp(A, 'range2', 0.6, 0, ease), lift = pp(A, 'water5', 0.5, 0, ease)
  const box = P ? { x0: 24, x1: 516, y0: 150, y1: mix(mix(480, 340, up), 322, lift) } : { x0: 60, x1: 680, y0: mix(112, 84, up), y1: mix(mix(430, 330, up), 296, lift), rackX: [236, 484] }
  const failing = pp(A, 'failing5', 0.7), inK = mix(0.5, 1, pp(A, 'breathe0', 0.4)) * (1 - failing), early = pp(A, 'early4', 0.5)
  const off = pp(A, 'shuts3', 0.18) * (1 - early)
  const torO = pp(A, 'switch1', 0.35) * (1 - pp(A, 'range2', 0.35))
  const slots = [
    { id: 'tor', h: Math.max(0.02, pp(A, 'switch1', 0.5, -0.4, ease) * (1 - up)), kind: 'switch', ports: 'right', text: 'switch', o: torO, p: pp(A, 'switch1', 0.6), portsHi: glowOn(A, 'ports1', 2.4), air: { out: pp(A, 'ports1', 0.3), outSince: since(A, 'ports1') } },
    { id: 'core', kind: 'switch', ports: 'left', text: 'CoreSW', dark: off, lights: 1 - off, spin: off > 0.5 ? 0 : 0.4, portsHi: glowOn(A, 'front1', 2.2), air: { out: 1 - off } },
    { id: 'auth', kind: 'server', text: 'AuthServer', frontHi: glowOn(A, 'front1', 2.2) },
  ]
  const G = rackSideGeo(P, { ...box, slots })
  const hotGlow = pp(A, 'hot1', 0.4) * (1 - pp(A, 'switch1', 0.5))
  // the bar
  const bar = P ? { x0: 40, x1: 500, y0: 450, y1: 478 } : { x0: 100, x1: 860, y0: 430, y1: 460 }
  const B = { ...bar, v0: 10, v1: 45 }
  const v3 = [22, 29, 36, 43.5]
  const pv = (() => {
    let v = mix(v3[0], v3[1], pp(A, 'warmer3', 0.7)); v = mix(v, v3[2], pp(A, 'shortens3', 1.8)); v = mix(v, v3[3], pp(A, 'limit3', 0.6))
    v = mix(v, 20, pp(A, 'early4', 0.7)); return mix(v, 28, pp(A, 'failing5', 2.4, 0.2, lin))
  })()
  const caught = pp(A, 'twentyeight5', 0.3)
  // the sensor of b0–b1
  const thermo = P ? [430, 106] : [740, 246], hover = P ? [170, 114] : [360, 72]
  const seat = [G.cold[1] - (P ? 14 : 22), G.rows[1].cy]
  const k1 = pp(A, 'thermostat0', 0.6, 0.1, ease), k2 = pp(A, 'intake1', 0.8, 0.1, ease)
  let sx = mix(hover[0], thermo[0], k1), sy = mix(hover[1], thermo[1], k1)
  sx = mix(sx, seat[0], k2); sy = mix(sy, seat[1], k2) - 26 * Math.sin(Math.PI * k2)
  const sO = io(A, 'measure0', 'range2')
  const wallO = 1 - pp(A, 'range2', 0.4)
  // b4: two sensors on the intakes, and the bell
  const seats = [1, 2].map(i => [G.cold[1] - (P ? 14 : 22), G.rows[i].cy])
  const loose = P ? [[120, 112], [160, 112]] : [[320, 56], [364, 56]]
  const put = pp(A, 'put4', 0.7, 0, ease)
  const pos = [0, 1].map(i => [mix(loose[i][0], seats[i][0], put), mix(loose[i][1], seats[i][1], put)])
  const bell = P ? [470, 108] : [790, 150]
  const bellO = pp(A, 'report4', 0.3)
  const ride = P ? [seats[0], [G.cold[1] - 14, 132], [bell[0] - 30, 132], [bell[0] - 24, 118]] : [seats[0], [seats[0][0], 58], [720, 58], [bell[0] - 26, bell[1] - 14]]
  // the air going in: it stops short of a sensor that hangs in it
  const airEnd = i => mix(G.sx0 - 3, G.cold[1] - (P ? 32 : 42), i === 0 ? 0 : clamp(put + (i === 1 ? k2 * sO : 0)))
  const airIn = [torO * pp(A, 'switch1', 0.3, 0.6), (1 - off) * inK, inK]
  const rk = pp(A, 'report4', 1, 0.25, ease), rk2 = pp(A, 'snmp4', 0.9, 0, ease)
  const q1 = pointAlong(ride, rk), q2 = pointAlong(ride, rk2 * (P ? 0.52 : 0.6))
  const snmpO = pp(A, 'snmp4', 0.2) * (1 - pp(A, 'thirtyseven4', 0.4))
  // b3: the traffic leaving CoreSW
  const slowS = inBeat(A, 'slows3') ? since(A, 'slows3') : 0
  const flow = (t - slowS) * 95 + slowS * 13
  const wy = G.rows[1].cy - (P ? 20 : 24), wx = G.cold[1] - (P ? 10 : 24), wt = G.y0 - (P ? 18 : 20)
  const wire = [[G.sx0 - 2, wy], [wx, wy], [wx, wt], [P ? 510 : 900, wt]], wireL = wire.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - wire[i][0], q[1] - wire[i][1]), 0)
  const wireO = pp(A, 'warmer3', 0.4) * (1 - pp(A, 'sensors4', 0.35))
  const water = P ? [270, 356] : [290, 342]
  const waterO = pp(A, 'water5', 0.35), leak = pp(A, 'leak5', 0.55)
  const flagY = P ? 418 : 392
  return (
    <g>
      {/* the door, outside both aisles */}
      <g opacity={wallO}>
        <Door x0={P ? 454 : 810} x1={P ? 486 : 880} y0={P ? 78 : 216} y1={P ? 136 : 430} />
        <g data-obj="thermostat" transform={`translate(${thermo[0]} ${thermo[1]})`}>
          <rect x="-15" y="-19" width="30" height="38" rx="6" fill={SURF} stroke={PRI} strokeWidth="2.4" />
          <circle cx="0" cy="-4" r="8" fill="none" stroke={SEC} strokeWidth="2" /><path d="M 0 -4 L 4 -9 M -7 12 L 7 12" stroke={SEC} strokeWidth="2" strokeLinecap="round" />
        </g>
        {P ? <Txt x={404} y={112} s={19} w={700} anchor="end" >{pp(A, 'thermostat0', 0.01) || A.b > 0 ? 'thermostat by the door' : ''}</Txt>
          : <TLine x={740} y={296} text="thermostat" p={tpc(A, 'thermostat0', 'thermostat')} s={20} anchor="middle" />}
      </g>
      <RackSide P={P} t={t} reduced={R} {...box} slots={slots}
        zones={{ cold: { text: 'cold', y: P ? box.y1 - 8 : undefined, hi: clamp(0.8 * glowOn(A, 'gets1', 1.6) + 0.8 * glowOn(A, 'breathe0', 1.4)) }, hot: { text: 'hot', y: P ? box.y1 - 8 : undefined, hi: hotGlow * 1.6, hiColor: WARN } }}
        air={{ in: 0, out: 1 }} />
      {airIn.map((k, i) => <AirStream key={i} pts={[[G.cold[0] + 10, G.rows[i].cy], [airEnd(i), G.rows[i].cy]]} o={k} t={t + i * 0.13} reduced={R} />)}
      {/* b1: what the hot zone is for */}
      {['supposed', 'to be hot'].map((l, i) => <OnPill key={l} x={(G.hot[0] + G.hot[1]) / 2} y={G.y0 + 28 + i * 25} text={l} s={s} w={800} o={pp(A, 'supposed1', 0.3, 0.1 * i) * (1 - pp(A, 'switch1', 0.4))} />)}
      <OnPill x={(G.cold[0] + G.cold[1]) / 2 - (P ? 6 : 14)} y={(G.rows[1].cy + G.rows[2].cy) / 2 + 7} text="intake" s={s} w={800} o={pp(A, 'front1', 0.25) * (1 - pp(A, 'range2', 0.35))} p={tpc(A, 'front1', 'intake')} hi={glowOn(A, 'gets1', 1.6)} />
      <Pill x={P ? 270 : 896} y={P ? 508 : G.rows[0].cy} anchor={P ? 'middle' : 'end'} text="port-side exhaust" check={1} o={pp(A, 'exhaust1', 0.18) * (1 - pp(A, 'range2', 0.3))} s={s} />
      {/* b0–b1: the loose sensor */}
      <SensorGlyph x={sx} y={sy} s={0.8} o={sO} hi={k1 * (1 - k2) * 0.9} />
      <Txt x={sx - (P ? 24 : 26)} y={sy + 8} s={24} w={900} o={sO * (1 - k1)}>?</Txt>
      <XBadge x={thermo[0] + 14} y={thermo[1] - 18} s={0.7} tone="neutral" o={pp(A, 'door0k2', 0.15) * wallO * (1 - 0.5 * k2)} />
      <OkDot x={sx + 11} y={sy - 12} r={10} o={pp(A, 'intake1', 0.2, 0.9) * (1 - pp(A, 'range2', 0.35))} />
      {burstAt(A, 'intake1', seat[0], seat[1], 18, 0.9)}
      {/* b3: traffic out of CoreSW */}
      {wireO > 0.001 && (
        <g opacity={wireO}>
          <path d={dOf(wire)} fill="none" stroke={SEC} strokeWidth="3" strokeLinejoin="round" />
          {off < 0.5 && Array.from({ length: P ? 11 : 18 }, (_, i) => { const n = P ? 11 : 18, d = (Math.max(0, flow) + (i * wireL) / n) % wireL, q = pointAlong(wire, d / wireL); return <circle key={i} cx={q[0]} cy={q[1]} r="5" fill={PRI} opacity={clamp(d / 8) * clamp((wireL - d) / 8)} /> })}
          <TLine x={P ? 453 : 800} y={wt + (P ? -13 : 30)} text="traffic" p={tpc(A, 'warmer3', 'traffic', 0.2)} s={s} anchor="middle" />
        </g>
      )}
      {/* b4: sensors → bell */}
      {[0, 1].map(i => <SensorGlyph key={i} x={pos[i][0]} y={pos[i][1]} s={0.8} o={pp(A, 'sensors4', 0.3, i * 0.15)} hi={0.9 * bmp(A, 'put4', 0.9, 0.7)} />)}
      {bellO > 0.001 && (
        <g opacity={bellO}>
          <Bell x={bell[0]} y={bell[1]} s={P ? 0.85 : 1} t={t} ring={clamp(bmp(A, 'report4', 0.7, 1.2) + bmp(A, 'snmp4', 0.6, 1.0) + bmp(A, 'twentyeight5', 1, 0.2) + glowOn(A, 'leak5', 1.6) * clamp((since(A, 'leak5') - 0.35) * 8))} />
          <TLine x={P ? 434 : bell[0]} y={P ? 114 : bell[1] + 50} text="monitoring" p={tpc(A, 'report4', 'monitoring', 0.1)} s={s} anchor={P ? 'end' : 'middle'} />
        </g>
      )}
      {rk > 0.001 && rk < 0.999 && <RideChip x={q1[0]} y={q1[1]} text="" />}
      {snmpO > 0.001 && <RideChip x={q2[0]} y={q2[1]} text="SNMP" o={snmpO} />}
      {/* b5: the failing AC, then the water sensor */}
      <g opacity={pp(A, 'failing5', 0.35) * (1 - pp(A, 'water5', 0.4))} transform={P ? 'translate(87 112)' : 'translate(150 52)'} data-obj="AC">
        <rect x="-46" y="-17" width="92" height="34" rx="7" fill={SURF} stroke={WARN} strokeWidth="2.6" />
        <g transform={`translate(-26 0) rotate(${R ? 0 : (60 * (1 - Math.exp(-Math.min(20, t) * 1.2)) * 8).toFixed(1)}) scale(0.72)`}><Glyph kind="fan" c={SEC} /></g>
        <Txt x={12} y={7} s={s} w={800}>AC</Txt>
      </g>
      {waterO > 0.001 && (
        <g opacity={waterO} data-obj="water sensor">
          <ellipse cx={P ? mix(water[0] + 118, water[0] + 48, leak) : mix(water[0] - 110, water[0] - 44, leak)} cy={water[1] + 11} rx={mix(0, 62, leak)} ry={mix(0, 7, leak)} fill={tint(SEC, 40)} stroke={PRI} strokeWidth="2" />
          <rect x={water[0] - 17} y={water[1] - 18} width="34" height="30" rx="8" fill={SURF} stroke={PRI} strokeWidth="2.4" />
          <Drop x={water[0]} y={water[1] - 1} s={0.8} />
          <TLine x={P ? water[0] - 28 : water[0] + 27} y={water[1] + (P ? 4 : 5)} text="water sensor" p={tpc(A, 'water5', 'water sensor')} s={s} anchor={P ? 'end' : 'start'} />
        </g>
      )}
      {/* the bar */}
      <RangeBar P={P} {...B} o={pp(A, 'range2', 0.4)} scaleP={pp(A, 'range2', 0.8)} band={[18, 27]} bandO={pp(A, 'eighteen2', 0.2)} bandP={mix(0.02, 1, pp(A, 'twentyseven2', 0.5))}
        lo={{ text: '18 °C', p: pp(A, 'eighteen2', 0.25) }} hi={{ text: '27 °C', p: pp(A, 'twentyseven2', 0.25, 0.3) }}
        zone={{ from: 41, to: 45, o: pp(A, 'limit3', 0.25) * (1 - early) }}
        ghost={{ v: 40, text: '40 °C', o: pp(A, 'forty5', 0.35) * 0.9, ty: P ? 426 : 404 }}
        ptr={{ v: pv, o: pp(A, 'warmer3', 0.3), tone: pv > 27.3 ? 'warn' : undefined }} />
      <TLine x={barX(B, 45)} y={P ? 502 : 484} text="device limit" p={pp(A, 'limit3', 0.3)} o={1 - early} s={s} w={800} anchor="end" />
      <TLine x={barX(B, 22.5)} y={P ? 530 : 511} text="64–81 °F" p={tpc(A, 'sixtyfour2', '64–81 °F')} o={1 - pp(A, 'warmer3', 0.35)} s={s} anchor="middle" fill={SEC} />
      <TLine x={P ? 40 : 860} y={P ? 366 : 484} text="ASHRAE guideline" p={tpc(A, 'ashrae2', 'ASHRAE guideline')} o={1 - pp(A, 'warmer3', 0.35)} s={s} anchor={P ? 'start' : 'end'} />
      <Sweater x={barX(B, 18)} y={B.y0 - 26} o={io(A, 'cool2', 'warmer3')} />
      <Sun x={barX(B, 27)} y={B.y0 - 26} o={io(A, 'warm2', 'warmer3')} t={t} />
      {/* b4–b5 flags */}
      <TLine x={P ? 40 : 100} y={P ? 412 : 406} text="Lab 37" p={tpc(A, 'thirtyseven4', 'Lab 37')} o={1 - pp(A, 'failing5', 0.35)} s={s} w={800} hi={glowOn(A, 'thirtyseven4', 1.4)} />
      <Flag x={barX(B, 27)} y0={B.y0} y1={B.y0 - 40} text="warning" ax={-7} anchor="end" ty={P ? 426 : 406} p={pp(A, 'warn27', 0.35)} hi={clamp(glowOn(A, 'warn27', 1.4) + glowOn(A, 'twentyeight5', 1.6))} s={s} />
      <Flag x={barX(B, 32)} y0={B.y0} y1={P ? B.y0 - 52 : B.y0 - 40} text="critical ≈ 32 °C" ax={7} anchor="start" ty={P ? 412 : 406} p={pp(A, 'critical4', 0.35)} o={1 - pp(A, 'failing5', 0.35)} hi={glowOn(A, 'critical4', 1.4)} s={s} />
      <TLine x={P ? 277 : barX(B, 28) + 14} y={P ? 534 : flagY + 6} text="28 °C: caught ✓" p={pp(A, 'twentyeight5', 0.35)} s={s} w={800} anchor={P ? 'middle' : 'start'} />
      {caught > 0 && burstAt(A, 'twentyeight5', barX(B, 28), B.y0 - 8, 16)}
    </g>
  )
}
// a flag planted on a bar: a pole and a label beside its top
function Flag({ x, y0, y1, text, ax, anchor, ty, p = 1, o = 1, hi = 0, s = 19 }) {
  if (!(o * p > 0.001)) return null
  return (
    <g opacity={o} data-obj="flag">
      <line x1={x} y1={y0} x2={x} y2={mix(y0, y1, clamp(p * 1.6))} stroke={WARN} strokeWidth="3.4" strokeLinecap="round" />
      <TLine x={x + ax} y={ty} text={text} p={clamp(p * 1.4 - 0.4)} s={s} w={800} anchor={anchor} hi={hi} />
    </g>
  )
}

// ====================================================================================================================
// humidity — humidity-range
// ====================================================================================================================
// one static charge (a small disc with a minus)
const Charge = ({ x, y, o = 1, r = 7 }) => (o > 0.001 ? <g opacity={o}><circle cx={x} cy={y} r={r} fill={SURF} stroke={PRI} strokeWidth="1.8" /><line x1={x - r * 0.5} y1={y} x2={x + r * 0.5} y2={y} stroke={PRI} strokeWidth="2" /></g> : null)
const CHARGES = [[-30, -24], [-12, -30], [8, -26], [-40, 2], [-26, 28], [-4, 27], [16, 22], [-48, -14], [-44, 20], [24, -22]]
// a jagged spark from a to b, k 0..1
function Spark({ a, b, k = 1, o = 1 }) {
  if (!(o > 0.001) || !(k > 0.001)) return null
  const n = 6, dx = b[0] - a[0], dy = b[1] - a[1]
  const pts = Array.from({ length: n + 1 }, (_, i) => { const q = i / n, j = i === 0 || i === n ? 0 : i % 2 ? 9 : -9; return [a[0] + dx * q - (dy ? 0.2 * j : 0), a[1] + dy * q + j] })
  return <g opacity={o} data-obj="spark"><path d={dOf(partialPts(pts, clamp(k)))} fill="none" stroke={WARN} strokeWidth="7" strokeLinejoin="round" opacity="0.45" /><path d={dOf(partialPts(pts, clamp(k)))} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" /></g>
}
// an electronic module: a small board with chips and an edge connector; crack 0..1 (amber)
function Module({ x, y, w = 70, h = 92, o = 1, crack = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj="module">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="5" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      {[-0.26, 0.04].map(k => <rect key={k} x={-w * 0.3} y={k * h} width={w * 0.6} height={h * 0.2} rx="2" fill="none" stroke={SEC} strokeWidth="2.2" />)}
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-w * 0.32 + (i * w * 0.64) / 5} y1={h * 0.34} x2={-w * 0.32 + (i * w * 0.64) / 5} y2={h * 0.46} stroke={SEC} strokeWidth="2.6" />)}
      {crack > 0.001 && <path d={dOf(partialPts([[-w * 0.5, -h * 0.16], [-w * 0.2, -h * 0.02], [-w * 0.06, -h * 0.2], [w * 0.16, h * 0.1], [w * 0.3, 0]], clamp(crack)))} fill="none" stroke={WARN} strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round" />}
    </g>
  )
}
// StaticPic: a hand gathers charge, touches a module, and it jumps (F = the frame box)
function StaticPic({ P, F, build = 1, touch = 0, spark = 0, crack = 0, puff = 0, t = 0, reduced }) {
  const cy = (F[1] + F[3]) / 2, hx = mix(F[0] + (P ? 72 : 100), F[2] - (P ? 150 : 178), touch), mx = F[2] - (P ? 50 : 66)
  const tip = [hx + 32, cy - 12], edge = [mx - 35, cy - 12]
  return (
    <g>
      <Module x={mx} y={cy} crack={crack} />
      <ShopGlyph kind="hand" x={hx} y={cy} s={P ? 1.7 : 1.9} />
      {CHARGES.map(([dx, dy], i) => { const k = clamp(build * 1.9 - i * 0.09), f = 1 + 1.3 * (1 - k); const jig = reduced || !Number.isFinite(t) ? 0 : Math.sin(t * 5 + i * 2) * 1.6; return <Charge key={i} x={hx - 8 + dx * f * (P ? 0.94 : 1.1)} y={cy + dy * f * 1.1 + jig} o={k * (1 - clamp(spark * 1.4) * (i % 3 === 0 ? 0.35 : 1)) * (1 - puff)} /> })}
      <Spark a={tip} b={edge} k={clamp(spark * 3)} o={spark > 0 ? 1 - clamp((spark - 0.75) * 4) * 0.6 : 0} />
      {puff > 0.001 && (
        <g opacity={puff} data-obj="humidifier">
          <rect x={F[0] + 16} y={F[3] - 46} width="44" height="34" rx="7" fill={SURF} stroke={PRI} strokeWidth="2.6" />
          <path d={`M ${F[0] + 30} ${F[3] - 46} l 3 -8 l 10 0 l 3 8 Z`} fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
          <Drop x={F[0] + 38} y={F[3] - 27} s={0.6} />
          {Array.from({ length: 6 }, (_, i) => { const q = reduced ? i / 6 : frac((Number.isFinite(t) ? t : 0) * 0.45 + i / 6); return <path key={i} d={`M ${F[0] + 32 + q * (P ? 70 : 110) + (i % 2) * 8} ${F[3] - 60 - q * 78} q 6 -7 12 0 t 12 0`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round" opacity={Math.sin(Math.PI * q) * 0.9} /> })}
        </g>
      )}
    </g>
  )
}
// DewPic: drops form on a cool metal panel; a cold glass beside it; later rust, and the dew point's thermometer
const DEW = [[0.16, 0.18], [0.5, 0.12], [0.82, 0.22], [0.3, 0.42], [0.66, 0.4], [0.88, 0.6], [0.14, 0.66], [0.46, 0.7], [0.72, 0.84], [0.28, 0.9]]
function DewPic({ P, F, haze = 0, drops = 0, glass = 0, rust = 0, dew = 0, t = 0, reduced }) {
  const px0 = F[0] + (P ? 16 : 34), pw = P ? 104 : 140, py0 = F[1] + 38, ph = F[3] - F[1] - 66
  const gx = P ? F[2] - 58 : F[2] - 88, gy = (F[1] + F[3]) / 2 + 6, T = reduced || !Number.isFinite(t) ? 0.4 : t
  return (
    <g>
      <Haze x0={F[0] + 6} y0={F[1] + 6} x1={F[2] - 6} y1={F[3] - 6} from={[F[2], F[1]]} k={haze > 0 ? 1 : 0} o={haze * 0.8} t={t} n={P ? 16 : 22} reduced={reduced} />
      <rect x={px0} y={py0} width={pw} height={ph} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" data-obj="metal panel" />
      {[[10, 10], [pw - 10, 10], [10, ph - 10], [pw - 10, ph - 10]].map(([a, b], i) => <circle key={i} cx={px0 + a} cy={py0 + b} r="3.2" fill="none" stroke={SEC} strokeWidth="1.8" />)}
      {rust > 0.001 && [[0.34, 0.6, 30, 20], [0.52, 0.72, 34, 18], [0.24, 0.74, 20, 14], [0.62, 0.55, 16, 11]].map(([a, b, rx, ry], i) => <ellipse key={i} cx={px0 + pw * a} cy={py0 + ph * b} rx={rx * clamp(rust * 1.4 - i * 0.12) * (P ? 0.8 : 1)} ry={ry * clamp(rust * 1.4 - i * 0.12)} fill={tint(WARN, 45)} />)}
      {rust > 0.001 && [[0.3, 0.55], [0.46, 0.68], [0.58, 0.6], [0.36, 0.78], [0.62, 0.76]].map(([a, b], i) => <circle key={`r${i}`} cx={px0 + pw * a} cy={py0 + ph * b} r="3" fill={WARN} opacity={clamp(rust * 2 - 0.6 - i * 0.12)} />)}
      {DEW.map(([a, b], i) => <Drop key={i} x={px0 + 10 + a * (pw - 20)} y={py0 + 12 + b * (ph - 26) + (i % 3 === 0 ? frac(T * 0.12 + i * 0.3) * 8 : 0)} s={0.62 * clamp(drops * 2 - i * 0.1)} o={clamp(drops * 2 - i * 0.1)} />)}
      {glass > 0.001 && (
        <g opacity={glass} data-obj="cold glass">
          <path d={`M ${gx - 26} ${gy - 50} L ${gx - 20} ${gy + 50} L ${gx + 20} ${gy + 50} L ${gx + 26} ${gy - 50} Z`} fill={SURF} stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" />
          <path d={`M ${gx - 24} ${gy - 26} L ${gx - 19} ${gy + 46} L ${gx + 19} ${gy + 46} L ${gx + 24} ${gy - 26} Z`} fill={tint(SEC, 26)} />
          <rect x={gx - 14} y={gy - 34} width="15" height="15" rx="2" fill={SURF} stroke={SEC} strokeWidth="2" transform={`rotate(14 ${gx - 7} ${gy - 27})`} /><rect x={gx + 1} y={gy - 30} width="14" height="14" rx="2" fill={SURF} stroke={SEC} strokeWidth="2" transform={`rotate(-10 ${gx + 8} ${gy - 23})`} />
          {[[-29, 0], [28, 0.45], [-26, 0.7], [25, 0.15]].map(([dx, ph0], i) => { const q = frac(T * 0.35 + ph0); return <Drop key={i} x={gx + dx - Math.sign(dx) * q * 5} y={gy - 34 + q * 80} s={0.5} o={clamp(q * 6) * clamp((1 - q) * 5)} /> })}
        </g>
      )}
      {dew > 0.001 && (
        <g opacity={dew}>
          <g transform={`translate(${gx} ${gy - 26}) scale(1.7)`}><Glyph kind="thermo24" c={PRI} /></g>
          <Txt x={gx} y={gy + 38} s={fsOf(P)} w={800}>dew point</Txt>
        </g>
      )}
    </g>
  )
}
// a short arrow in the lane above a bar, from the scale's value a to b
function LaneArrow({ x0, x1, y, p = 1, o = 1, text, tx, ty, s, anchor = 'middle' }) {
  if (!(o * p > 0.001)) return null
  const x = mix(x0, x1, clamp(p)), d = Math.sign(x1 - x0)
  return (
    <g opacity={o}>
      <path d={`M ${x0} ${y} L ${x} ${y} M ${x - d * 9} ${y - 7} L ${x} ${y} L ${x - d * 9} ${y + 7}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {text && <TLine x={tx ?? (x0 + x1) / 2} y={ty ?? y - 12} text={text} p={clamp(p * 1.6)} s={s} w={800} anchor={anchor} />}
    </g>
  )
}
function HumidityRange({ A, P }) {
  const t = A.t, R = A.reduced, s = fsOf(P), b = A.b
  const F1 = P ? [24, 90, 262, 296] : [80, 90, 420, 330], F2 = P ? [278, 90, 516, 296] : [540, 90, 880, 330]
  const B = P ? { x0: 40, x1: 500, y0: 450, y1: 478, v0: 0, v1: 100 } : { x0: 120, x1: 840, y0: 430, y1: 460, v0: 0, v1: 100 }
  const X = v => barX(B, v)
  // the pointer's whole journey
  let v = mix(50, 4, pp(A, 'instinct0', 1.6, 0, ease))
  v = mix(v, 10, pp(A, 'isnt1', 0.6)); v = mix(v, 95, pp(A, 'moist2', 1, 0, ease)); v = mix(v, 50, pp(A, 'middle3', 0.9, 0, ease))
  v = mix(v, 22, pp(A, 'twentytwo4', 0.6)); v = mix(v, 45, pp(A, 'humidifier4', 1.5, 0.2)); v = mix(v, 85, pp(A, 'eightyfive4', 0.6)); v = mix(v, 57, pp(A, 'condensation4', 1.6))
  const bad = v < 39 || v > 61
  const ptrText = b === 4 ? (since(A, 'eightyfive4') >= 0 ? (since(A, 'condensation4') >= 0.2 ? '' : '85%') : since(A, 'twentytwo4') >= 0 && since(A, 'humidifier4') < 0.2 ? '22%' : '') : ''
  // the glass
  const gO = pp(A, '#0', 0.3) * (1 - pp(A, 'instinct0', 0.4)), gx = P ? 250 : 456, gy0 = P ? 118 : 104, gy1 = P ? 360 : 340, gw = P ? 66 : 62
  const lv = mix(gy1, mix(gy1, gy0, 0.5), pp(A, 'full0', 1.4, 0, ease))
  const tagO = pp(A, 'drier0', 0.18) * (1 - pp(A, 'builds1', 0.4))
  const spark = Math.max(pp(A, 'discharges1', 1.4, 0, lin) * (1 - pp(A, 'moist2', 0.3)), inBeat(A, 'shocks4') ? pp(A, 'shocks4', 1.4, 0, lin) * (1 - pp(A, 'raise4', 0.4)) : 0)
  const p1 = pp(A, 'builds1', 0.4), p2 = pp(A, 'moist2', 0.4)
  // picture 1 stands in the middle until picture 2 needs its half; before it, "electronics hate water": the module alone
  const sl1 = (P ? 270 : 480) - (F1[0] + F1[2]) / 2, dx1 = sl1 * (1 - pp(A, 'moist2', 0.6, 0, ease))
  const hate = pp(A, 'instinct0', 0.4, 0.1), join = pp(A, 'builds1', 0.6, 0, ease), hateO = hate * (1 - pp(A, 'builds1', 0.25, 0.6))
  const mod = [mix(P ? 270 : 480, F1[2] - (P ? 50 : 66) + sl1, join), mix(P ? 236 : 222, (F1[1] + F1[3]) / 2, join)], modS = mix(1.7, 1, join), wetO = hateO * (1 - pp(A, 'isnt1', 0.4, 0.6))
  const o1 = p1 * mix(1, 0.45, clamp(pp(A, 'moist2', 0.4) - pp(A, 'january4', 0.4) + pp(A, 'eightyfive4', 0.4)))
  const o2 = p2 * mix(1, 0.45, clamp(pp(A, 'middle3', 0.4) - pp(A, 'eightyfive4', 0.4)))
  const dryOut = pp(A, 'condensation4', 1.1)
  return (
    <g>
      {[[F1, glowOn(A, 'builds1', 1.2) + glowOn(A, 'shocks4', 1.4)], [F2, glowOn(A, 'moist2', 1.2) + glowOn(A, 'eightyfive4', 1.4)]].map(([F, k], i) => (
        <g key={i} opacity={i ? p2 : p1} transform={i ? undefined : `translate(${dx1.toFixed(1)} 0)`}>
          <Glow x={F[0]} y={F[1]} w={F[2] - F[0]} h={F[3] - F[1]} k={clamp(k) * 0.9} rx={12} pad={4} c={PRI} />
          <rect x={F[0]} y={F[1]} width={F[2] - F[0]} height={F[3] - F[1]} rx="12" fill={tint(SEC, 5)} stroke={SEC} strokeWidth="2" />
        </g>
      ))}
      {/* b0: the glass that stands for the air */}
      {gO > 0.001 && (
        <g opacity={gO} data-obj="glass">
          <rect x={gx - gw} y={lv} width={gw * 2} height={gy1 - lv} fill={tint(SEC, 32)} />
          <path d={`M ${gx - gw} ${lv} q ${gw / 2} -5 ${gw} 0 t ${gw} 0`} fill="none" stroke={PRI} strokeWidth="2.2" opacity={pp(A, 'full0', 0.3)} />
          <path d={`M ${gx - gw} ${gy0} L ${gx - gw} ${gy1} L ${gx + gw} ${gy1} L ${gx + gw} ${gy0}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinejoin="round" />
          <line x1={gx - gw - 5} y1={gy0} x2={gx + gw + 5} y2={gy0} stroke={WARN} strokeWidth="6" strokeLinecap="round" opacity={pp(A, 'most0', 0.35)} />
          <TLine x={P ? gx - gw - 12 : gx + 1} y={P ? gy0 + 8 : gy0 - 12} text="100%" p={tpc(A, 'most0', '100%')} s={s} w={800} anchor={P ? 'end' : 'middle'} />
          <TLine x={P ? gx - gw - 12 : gx} y={gy1 - (P ? 18 : -30)} text="the air" p={tpc(A, 'full0', 'the air')} s={s} anchor={P ? 'end' : 'middle'} />
          <g opacity={pp(A, 'temperature0', 0.35)} transform={`translate(${P ? 372 : 580} ${P ? 240 : 222}) scale(${2.4 + 0.25 * bmp(A, 'temperature0', 1)})`}><Glyph kind="thermo24" c={PRI} /></g>
        </g>
      )}
      {hateO > 0.001 && (
        <g opacity={hateO}>
          <g transform={`translate(${mod[0].toFixed(1)} ${mod[1].toFixed(1)}) scale(${modS.toFixed(3)})`}><Module x={0} y={0} /></g>
          <g opacity={wetO / Math.max(0.01, hateO)}><Drop x={mod[0] - (P ? 112 : 124)} y={mod[1]} s={2.4} /><LineArrow a={[mod[0] - 88, mod[1] + 2]} b={[mod[0] - 68, mod[1] + 2]} p={hate} /><XBadge x={mod[0] - (P ? 92 : 104)} y={mod[1] - 26} s={0.8} tone="neutral" /></g>
        </g>
      )}
      <g opacity={o1} transform={dx1 > 0.05 ? `translate(${dx1.toFixed(1)} 0)` : undefined}><StaticPic P={P} F={F1} t={t} reduced={R} build={b === 1 ? pp(A, 'builds1', 3.2, 0.2, lin) : b > 1 ? 1 : 0} touch={b === 4 ? mix(1, 0.55, pp(A, 'january4', 0.5)) + 0.45 * pp(A, 'shocks4', 0.4, -0.35) * (since(A, 'shocks4') > -0.35 ? 1 : 0) : pp(A, 'touch1', 0.7, 0, ease)} spark={spark} crack={b === 1 ? pp(A, 'damage1', 0.18) : b < 4 ? (b > 1 ? 1 : 0) : 1 - pp(A, 'january4', 0.4)} puff={pp(A, 'humidifier4', 0.5)} /></g>
      <g opacity={o2}><DewPic P={P} F={F2} t={t} reduced={R} haze={p2 * (1 - dryOut) * mix(1, 0.6, pp(A, 'middle3', 0.4) - pp(A, 'eightyfive4', 0.4))} drops={pp(A, 'water2', 1.6, 0, lin) * (1 - dryOut)} glass={io(A, 'glass2', 'corrodes2')} rust={pp(A, 'corrodes2', 1.8, 0.2) * (1 - pp(A, 'january4', 0.4))} dew={pp(A, 'called2', 0.2) * (1 - pp(A, 'january4', 0.4))} /></g>
      {/* names under the pictures */}
      <TLine x={(F1[0] + F1[2]) / 2 + dx1} y={P ? 326 : 355} text="ESD" p={tpc(A, 'esd1', 'ESD')} s={P ? 21 : 23} w={900} anchor="middle" o={mix(1, 0.6, p2)} />
      {(P ? ['electrostatic', 'discharge'] : ['electrostatic discharge']).map((l, i) => <TLine key={l} x={(F1[0] + F1[2]) / 2 + dx1} y={(P ? 350 : 379) + i * 24} text={l} p={tpc(A, 'electrostatic1', l, i * 0.45)} s={s} anchor="middle" o={mix(1, 0.6, p2)} />)}
      <TLine x={(F2[0] + F2[2]) / 2} y={P ? 326 : 355} text="condensation" p={tpc(A, 'condensation2', 'condensation')} s={P ? 21 : 23} w={900} anchor="middle" o={mix(1, 0.6, pp(A, 'middle3', 0.4))} />
      {/* the bar */}
      <RangeBar P={P} {...B} step={10} scaleP={pp(A, '#0', 1.4)} band={[40, 60]} bandO={pp(A, 'forty3', 0.2)} bandP={mix(0.02, 1, pp(A, 'sixty3', 0.5))} id="rh"
        lo={{ text: '40%', p: pp(A, 'forty3', 0.25) }} hi={{ text: '60%', p: pp(A, 'sixty3', 0.25, 0.2) }}
        wide={[10, 70, pp(A, 'wider3', 0.5) * (1 - pp(A, 'wait3', 0.5))]}
        ptr={{ v, o: pp(A, 'instinct0', 0.3), tone: bad ? 'warn' : undefined, text: ptrText }} />
      <TLine x={(B.x0 + B.x1) / 2} y={P ? 532 : 511} text="relative humidity" p={tpc(A, 'full0', 'relative humidity')} s={s} anchor="middle" fill={SEC} />
      <TLine x={B.x0} y={P ? 502 : 484} text="ESD" p={pp(A, 'dry3', 0.18)} s={s} w={800} hi={glowOn(A, 'dry3', 1.4)} />
      <TLine x={B.x1} y={P ? 502 : 484} text="condensation" p={pp(A, 'damp3', 0.12)} s={s} w={800} anchor="end" hi={glowOn(A, 'damp3', 1.4)} />
      {tagO > 0.001 && <Pill x={B.x0 - (P ? 0 : 20)} y={P ? 408 : 390} text="drier = better?" o={tagO} anchor="start" tone="warn" xMark={pp(A, 'isnt1', 0.25)} s={s} />}
      <Flake x={P ? 62 : 84} y={P ? 414 : 445} s={P ? 0.95 : 1.1} o={io(A, 'january4', 'eightyfive4')} />
      <LaneArrow x0={X(22) + 14} x1={X(44)} y={B.y0 - 11} p={pp(A, 'raise4', 0.6)} o={1 - pp(A, 'eightyfive4', 0.3)} text="raise it" tx={P ? 212 : undefined} ty={P ? 420 : 404} s={s} />
      <LaneArrow x0={X(85) - 14} x1={X(56)} y={B.y0 - 11} p={pp(A, 'air4', 0.5)} text="dry it" tx={P ? 366 : undefined} ty={P ? 420 : 404} s={s} />
    </g>
  )
}

// ====================================================================================================================
// closet — summer-closet
// ====================================================================================================================
// where everything in the closet picture is (the sunny room, the shared wall, the closet with IDF-2's cabinet)
const closetGeo = P => (P
  ? { room: [24, 140], wall: [140, 152], closet: [152, 480], y0: 80, y1: 340, win: [44, 116, 116, 190], cab: [214, 352, 108, 322], sw: [118, 154], bay: [164, 236], ups: [248, 296], fan: [430, 80], fanUp: true, vent: [292, 326] }
  : { room: [60, 170], wall: [170, 182], closet: [182, 500], y0: 90, y1: 440, win: [80, 150, 140, 236], cab: [262, 402, 172, 404], sw: [184, 222], bay: [234, 312], ups: [328, 378], fan: [500, 132], vent: [378, 418] })
// ClosetView({ P, sun, west, wallHot, name, nameHi, ventHi, o, t, reduced })
function ClosetView({ P, sun = 0, west = 0, wallHot = 0, name = 1, nameHi = 0, ventHi = 0, o = 1, t = 0, reduced }) {
  const G = closetGeo(P), s = fsOf(P), T = reduced || !Number.isFinite(t) ? 0 : t, [wx0, wx1, wy0, wy1] = G.win
  const cx = (G.cab[0] + G.cab[1]) / 2, cw = G.cab[1] - G.cab[0]
  return (
    <g opacity={o} data-obj="closet view">
      <rect x={G.room[0]} y={G.y0} width={G.room[1] - G.room[0]} height={G.y1 - G.y0} fill={tint(SEC, 6)} />
      {sun > 0.001 && <path d={`M ${wx0} ${wy1} L ${wx1} ${wy0} L ${G.wall[0]} ${wy0 + 30} L ${G.wall[0]} ${G.y1 - 8} L ${wx0 + 26} ${G.y1 - 8} Z`} fill={WARN} opacity={0.16 * sun} />}
      <rect x={wx0} y={wy0} width={wx1 - wx0} height={wy1 - wy0} fill={sun > 0.01 ? tint(WARN, 14 * sun) : SURF} stroke={SEC} strokeWidth="2.6" />
      <Sun x={(wx0 + wx1) / 2} y={(wy0 + wy1) / 2} s={1.15} o={sun} t={t} />
      <path d={`M ${(wx0 + wx1) / 2} ${wy0} L ${(wx0 + wx1) / 2} ${wy1}`} stroke={SEC} strokeWidth="2" opacity={1 - sun} />
      <OnPill x={(wx0 + wx1) / 2} y={wy1 + 28} text="west" s={s} w={800} o={west} />
      <rect x={G.closet[0]} y={G.y0} width={G.closet[1] - G.closet[0]} height={G.y1 - G.y0} fill={tint(SEC, 3)} />
      <rect x={G.room[0]} y={G.y0} width={G.closet[1] - G.room[0]} height={G.y1 - G.y0} fill="none" stroke={SEC} strokeWidth="2.6" />
      <rect x={G.wall[0]} y={G.y0} width={G.wall[1] - G.wall[0]} height={G.y1 - G.y0} fill={tint(SEC, 30)} stroke={SEC} strokeWidth="1.8" />
      {wallHot > 0.001 && <rect x={G.wall[0]} y={G.y0} width={G.wall[1] - G.wall[0]} height={G.y1 - G.y0} fill={tint(WARN, 60)} stroke={WARN} strokeWidth="2" opacity={wallHot} />}
      {/* the vent, low in the closet's right wall */}
      {ventHi > 0.001 && <rect x={G.closet[1] - 12} y={G.vent[0] - 6} width="24" height={G.vent[1] - G.vent[0] + 12} rx="6" fill={WARN} opacity={0.35 * ventHi} />}
      <rect x={G.closet[1] - 6} y={G.vent[0]} width="12" height={G.vent[1] - G.vent[0]} fill={BG} stroke={PRI} strokeWidth="2.2" data-obj="vent" />
      {[0.25, 0.5, 0.75].map(k => <line key={k} x1={G.closet[1] - 4} y1={mix(G.vent[0], G.vent[1], k) + 3} x2={G.closet[1] + 4} y2={mix(G.vent[0], G.vent[1], k) - 3} stroke={PRI} strokeWidth="2" />)}
      {/* the locked cabinet with its switch, a free bay and the UPS */}
      <rect x={G.cab[0]} y={G.cab[2]} width={cw} height={G.cab[3] - G.cab[2]} rx="6" fill={BG} stroke={PRI} strokeWidth="2.8" data-obj="cabinet" />
      <rect x={G.cab[0] + 8} y={G.sw[0]} width={cw - 16} height={G.sw[1] - G.sw[0]} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={G.cab[0] + 18 + (i * (cw - 46)) / 9.4} y={(G.sw[0] + G.sw[1]) / 2 - 5} width="7" height="10" rx="1.5" fill={i % 3 && frac(T * 1.1 + i * 0.37) > 0.35 ? OK : SEC} />)}
      <rect x={G.cab[0] + 8} y={G.ups[0]} width={cw - 16} height={G.ups[1] - G.ups[0]} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <Txt x={cx} y={(G.ups[0] + G.ups[1]) / 2 + 7} s={s} w={800}>UPS</Txt>
      {name > 0.001 && <TLine x={P ? 364 : 416} y={P ? 330 : 430} text="IDF-2" s={s} w={900} p={name} hi={nameHi} />}
    </g>
  )
}
// a reading card: a small RangeBar in a box; dashed, with only its glyph, until its numbers are read
function ReadCard({ P, box, k = 0, o = 1, hi = 0, glyph, bar, ok = 0, tag, tagP = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, by = y0 + (P ? 62 : 66)
  return (
    <g opacity={o} data-obj="reading card">
      <Glow x={x0} y={y0} w={x1 - x0} h={y1 - y0} k={hi} rx={12} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill={tint(SEC, 5)} stroke={SEC} strokeWidth="2.2" strokeDasharray={k > 0.5 ? undefined : '8 7'} />
      <g opacity={mix(0.55, 1, k)} transform={`translate(${mix((x0 + x1) / 2, x0 + 30, ease(k)).toFixed(1)} ${mix((y0 + y1) / 2, y0 + 32, ease(k)).toFixed(1)}) scale(${mix(1.9, 1.05, ease(k)).toFixed(3)})`}>{glyph === 'drop' ? <Drop x={0} y={0} s={1.1} /> : <Glyph kind="thermo24" c={PRI} />}</g>
      {k > 0.001 && (
        <g opacity={k}>
          <RangeBar P={P} x0={x0 + 24} x1={x1 - 24} y0={by} y1={by + 22} {...bar} ptr={{ ...bar.ptr, ty: y0 + 36 }} />
          {tag && <TLine x={x1 - 22} y={y0 + 36} text={tag} p={tagP} s={fsOf(P)} w={800} anchor="end" />}
        </g>
      )}
      <OkDot x={x1 - 2} y={y0 + 2} r={13} o={ok} />
    </g>
  )
}
function SummerCloset({ A, P }) {
  const t = A.t, R = A.reduced, b = A.b, s = fsOf(P), G = closetGeo(P)
  const silent = pp(A, 'silent4', 0.5)
  const c1 = P ? [24, 360, 516, 480] : [560, 110, 900, 240], c2 = P ? [24, 496, 516, 616] : [560, 270, 900, 400]
  const cx = (G.cab[0] + G.cab[1]) / 2, cr = G.cab[1], cl = G.cab[0], swy = (G.sw[0] + G.sw[1]) / 2, uy = (G.ups[0] + G.ups[1]) / 2
  const both = pp(A, 'both1', 0.3)
  // heat: through the wall, then (b2) out through the fan
  const inO = pp(A, 'hot0', 0.3) * (1 - pp(A, 'dry3', 0.5)), fanK = pp(A, 'fan2', 0.4)
  const hx0 = G.wall[0] - 2, lanes = P ? [200, 262] : [262, 366]
  const top = P ? [[hx0, 94], [G.fan[0] - 26, 94]] : [[hx0, 132], [G.fan[0] - 24, 132]], out = P ? [[430, 58], [430, 26]] : [[526, 132], [556, 132]]
  const inEnd = P ? 204 : 254
  const joinX = P ? 418 : 450
  const swS = P ? [[cr + 4, swy], [joinX, swy], [joinX, 106]] : [[cr + 4, swy], [joinX, swy], [joinX, 140]]
  const upS = P ? [[cr + 4, uy], [joinX, uy], [joinX, swy + 18]] : [[cr + 4, uy], [joinX, uy], [joinX, swy + 22]]
  const ventMid = (G.vent[0] + G.vent[1]) / 2
  // card 1's pointer: 31 °C, then back into the band once the fan runs
  const t1 = mix(31, 24, pp(A, 'fan2', 3.4, 0.4, ease))
  const rh = mix(25, 46, b === 3 ? clamp((since(A, 'until3')) / 7) : b > 3 ? 1 : 0)
  const ok1 = pp(A, 'alert2', 0.15, 0.25), ok2 = pp(A, 'touch3', 0.15, 0.2)
  const cardO = pp(A, 'both0', 0.4) * (1 - silent)
  const fixHi = glowOn(A, 'fixes4', 1.4), hearHi = glowOn(A, 'hearing4', 2.6)
  // b3: the hand, its strap and the cord to ground
  const strap = pp(A, 'strap3', 0.45) * (1 - silent), reach = pp(A, 'touch3', 0.35, 0, ease)
  const hs = P ? 1.25 : 1.5, hx = mix(cl - (P ? 26 : 38), cl - (P ? 6 : 6), reach), hy = (G.bay[0] + G.bay[1]) / 2
  const wrist = [hx - 13 * hs, hy], gnd = P ? [176, 300] : [214, 396]
  const cord = [wrist, [gnd[0], hy + 26], [gnd[0], gnd[1] - 16]]
  const bell = P ? [404, 136] : [446, 176]
  const bellO = pp(A, 'warning0', 0.12) * (1 - pp(A, 'vent2', 0.4))
  // b4: the three devices
  const D = P ? [[80, 470], [260, 470], [440, 466]] : [[640, 124], [640, 274], [640, 408]]
  const dv = i => pp(A, 'silent4', 0.35, i * 0.12)
  const mid = [(D[0][0] + D[1][0]) / 2, (D[0][1] + D[1][1]) / 2]
  const cut = pp(A, 'cut4', 0.25)
  const mk = pp(A, 'messages4', 0.8, 0, ease), rp = pp(A, 'reports4', 0.9, 0, ease)
  const lblY = P ? 50 : 8
  return (
    <g>
      <ClosetView P={P} t={t} reduced={R} o={mix(1, 0.42, silent)} sun={pp(A, 'sunny0', 0.5) * mix(1, 0.4, pp(A, 'dry3', 0.5))} west={pp(A, 'west0', 0.3)} wallHot={pp(A, 'west0', 0.9, 0.2) * mix(1, 0.4, pp(A, 'dry3', 0.5))}
        name={tpc(A, 'idf0', 'IDF-2')} nameHi={glowOn(A, 'idf0', 1.4)} ventHi={clamp(glowOn(A, 'vent2', 1.8) + fixHi)} />
      <AirStream pts={fanK > 0 ? top : [top[0], [cr + 14, top[0][1]]]} wavy t={t} since={since(A, 'hot0')} o={inO} reduced={R} s={0.85} c={WARN} />
      {lanes.map(y => <AirStream key={y} pts={[[hx0, y], [inEnd, y]]} wavy t={t} since={since(A, 'hot0')} o={inO * (1 - fanK)} reduced={R} s={0.85} c={WARN} />)}
      <AirStream pts={[[G.closet[1] - 44, ventMid], [G.closet[1] + 46, ventMid]]} wavy t={t} since={since(A, 'vent2')} o={io(A, 'vent2', 'switch2') * 0.8} reduced={R} s={0.8} gap={70} c={WARN} />
      {[swS, upS].map((q, i) => <AirStream key={i} pts={q} wavy t={t} since={since(A, 'switch2') - i * 0.35} o={pp(A, 'switch2', 0.3) * (1 - pp(A, 'dry3', 0.5))} reduced={R} s={0.8} c={WARN} />)}
      {fanK > 0.001 && (
        <g opacity={(1 - 0.58 * silent)}>
          <AirStream pts={out} wavy t={t} since={since(A, 'fan2') - 0.8} o={inO} reduced={R} s={0.75} speed={30} gap={26} c={WARN} />
          <g opacity={fanK} transform={`translate(${G.fan[0]} ${G.fan[1]})`} data-obj="extraction fan"><circle r="24" fill={SURF} stroke={PRI} strokeWidth="2.6" /><g transform={`rotate(${R ? 0 : ((t * 420) % 360).toFixed(0)}) scale(1.05)`}><Glyph kind="fan" c={PRI} /></g></g>
        </g>
      )}
      <Bell x={bell[0]} y={bell[1]} s={0.9} o={bellO} t={t} ring={bmp(A, 'warning0', 1)} />
      <SensorGlyph x={cl - (P ? 20 : 24)} y={swy} s={0.85} o={pp(A, 'sensor2', 0.25) * (1 - silent)} hi={clamp(glowOn(A, 'sensor2', 1.6) + hearHi)} />
      <Bell x={bell[0]} y={bell[1]} s={0.9} o={pp(A, 'hearing4', 0.15) * (1 - silent)} t={t} ring={bmp(A, 'hearing4', 1.4, 0.2)} />
      {/* b3 */}
      {strap > 0.001 && (
        <g opacity={strap}>
          <Module x={(cl + cr) / 2} y={hy} w={P ? 80 : 84} h={G.bay[1] - G.bay[0] - 8} />
          <line x1={cl + 12} y1={hy} x2={cx - 42} y2={hy} stroke={PRI} strokeWidth="2.6" opacity={reach} />
          <path d={dOf(partialPts(cord, pp(A, 'strap3', 0.8, 0.2)))} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
          <ShopGlyph kind="hand" x={hx} y={hy} s={hs} />
          <rect x={wrist[0] - 6} y={hy - 13 * hs} width="12" height={26 * hs} rx="4" fill={WARN} stroke={PRI} strokeWidth="2.2" data-obj="wrist strap" />
          {inBeat(A, 'drains3') && Array.from({ length: 5 }, (_, i) => { const k = clamp((since(A, 'drains3') - i * 0.36) / 1.1); if (k <= 0 || k >= 1) return null; const q = pointAlong(cord, k); return <Charge key={i} x={q[0]} y={q[1]} /> })}
          <g opacity={pp(A, 'strap3', 0.3, 0.5)}>
            {glowOn(A, 'ground3', 2) > 0 && <circle cx={gnd[0]} cy={gnd[1]} r="21" fill={WARN} opacity={0.35 * glowOn(A, 'ground3', 2)} />}
            <ShopGlyph kind="ground" x={gnd[0]} y={gnd[1]} s={0.95} />
          </g>
        </g>
      )}
      {/* the two readings */}
      <ReadCard P={P} box={c1} o={cardO} k={pp(A, 'thirtyone1', 0.3)} hi={clamp(glowOn(A, 'both1', 1.2) + glowOn(A, 'alert2', 1.4) + glowOn(A, 'both0', 1) + fixHi + hearHi)} ok={ok1} tag="alert: 27 °C" tagP={pp(A, 'alert2', 0.15)}
        bar={{ id: 'c1', v0: 10, v1: 45, band: [18, 27], bandP: 1, lo: { text: '18 °C' }, hi: { text: '27 °C', hi: clamp(glowOn(A, 'over1', 1.8) + glowOn(A, 'alert2', 1.6)) }, ptr: { v: t1, text: t1 > 30.6 ? '31 °C' : '', tone: both > 0.5 && t1 > 27 ? 'warn' : undefined } }} />
      <ReadCard P={P} box={c2} o={cardO} k={pp(A, 'twentyfive1', 0.3)} glyph="drop" hi={clamp(glowOn(A, 'both1', 1.2) + glowOn(A, 'dry3', 1.6) + glowOn(A, 'both0', 1) + fixHi)} ok={ok2}
        bar={{ id: 'c2', v0: 0, v1: 100, step: 10, band: [40, 60], bandP: 1, lo: { text: '40%', hi: glowOn(A, 'under1', 1.8) }, hi: { text: '60%' }, ptr: { v: rh, text: rh < 25.6 ? '25%' : '', anchor: 'end', tx: c2[0] + 24 + (c2[2] - c2[0] - 48) * 0.25 - (P ? 12 : 1), tone: both > 0.5 && rh < 40 ? 'warn' : undefined } }} />
      {(() => { const x0 = c2[0] + 24, w = c2[2] - c2[0] - 48; return <LaneArrow x0={x0 + w * 0.27} x1={x0 + w * 0.47} y={c2[1] + (P ? 36 : 40)} p={pp(A, 'raise3', 0.6)} o={cardO * (1 - ok2)} text="raise it" tx={x0 + w * 0.47 + 14} ty={c2[1] + (P ? 42 : 46)} anchor="start" s={s} /> })()}
      {/* b4 */}
      {silent > 0.001 && (
        <g>
          <Link a={D[0]} b={D[1]} t={t} reduced={R} p={dv(1)} cut={cut} red={cut * 0.9} ra={P ? 44 : 24} rb={P ? 44 : 24} flow={dv(1) * (1 - cut) * 0.7} />
          <Link a={D[1]} b={D[2]} t={t} reduced={R} p={dv(2)} flow={dv(2) * 0.7} />
          <TLine x={P ? 504 : 605} y={P ? 384 : 78} text="Lab 37" p={tpc(A, 'thirtyseven4', 'Lab 37')} s={s} w={900} anchor={P ? 'end' : 'start'} hi={glowOn(A, 'thirtyseven4', 1.6)} />
          {mk > 0.001 && <RideChip x={P ? mix(D[0][0], mid[0] - 40, mk) : D[0][0]} y={P ? D[0][1] - 48 : mix(D[0][1], mid[1] - 34, mk)} text="log" tone="warn" o={clamp(mk * 4) * (1 - 0.5 * pp(A, 'reports4', 0.4))} />}
          <TLine x={P ? 40 : 672} y={P ? 394 : mid[1] + 7} text={'can\'t get out'} p={tpc(A, 'messages4', 'can\'t get out', 0.4)} s={s} o={1 - 0.4 * pp(A, 'reports4', 0.4)} />
          {[['switch', 'IDF2SW'], ['switch', 'CoreSW'], ['server', 'MonitorServer']].map(([k, n], i) => (
            <g key={n}>
              <Dev type={k} x={D[i][0]} y={D[i][1]} s={P ? 0.86 : 0.9} t={t} reduced={R} o={dv(i)} hi={i === 2 ? glowOn(A, 'find4', 1.4) : i === 1 ? glowOn(A, 'reports4', 1) : 0} />
              <Txt x={P ? D[i][0] : D[i][0] + 60} y={P ? 520 : D[i][1] + lblY} s={s} w={800} anchor={P ? 'middle' : 'start'} o={dv(i)}>{n}</Txt>
            </g>
          ))}
          {rp > 0.001 && <RideChip x={P ? mix(D[1][0], D[2][0] - 88, rp) : mix(D[1][0] + 0, D[2][0], rp)} y={P ? 423 : mix(D[1][1] + 34, (D[1][1] + D[2][1]) / 2 - 4, rp)} text="Gi0/2 down" o={clamp(rp * 5)} />}
          <Bell x={P ? 440 : 886} y={P ? 572 : 408} s={0.95} o={pp(A, 'find4', 0.2)} t={t} ring={bmp(A, 'find4', 1.2)} />
          <OkDot x={D[2][0] + 22} y={D[2][1] - 26} r={11} o={pp(A, 'find4', 0.2)} />
          <DeskPic x={P ? 330 : 860} y={P ? 572 : 320} o={pp(A, 'desk4', 0.12)} />
        </g>
      )}
    </g>
  )
}
// someone at a desk with a laptop (68 wide)
function DeskPic({ x, y, s = 1, o = 1 }) {
  if (!(o > 0.001)) return null
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" data-obj="desk"><circle cx="-14" cy="-20" r="8" fill={SURF} /><path d="M -28 8 L -28 2 A 14 13 0 0 1 0 2 L 0 8" fill={SURF} /><path d="M 10 8 L 18 -10 L 32 -10 M 4 8 L 10 8" /><path d="M -36 9 L 36 9 M -30 9 L -30 26 M 30 9 L 30 26" /></g>
}

// ====================================================================================================================
// Room: one room with parts that can be switched on (detect `mdf`, agents `gas` / `mdf` / `idf2`, final `store`)
// ====================================================================================================================
// RoomRack({ x0, x1, y0, y1, kind: 'rack' | 'cabinet', dark, upsDark, warm (an overheating cable), flame, text, textO, lights, t, reduced })
// — a rack from the front: a server, a switch, a server and a UPS. dark = no power (by design: neutral, no red).
function RoomRack({ x0, x1, y0, y1, kind = 'rack', dark = 0, upsDark = 0, warm = 0, text, textO = 1, ups = 1, o = 1, t = 0, reduced }) {
  if (!(o > 0.001)) return null
  const w = x1 - x0, H = y1 - y0, m = 8, T = reduced || !Number.isFinite(t) ? 0 : t, fade = 1 - 0.62 * dark
  const n = ups ? 4 : 3, gap = 8, h = (H - 16 - gap * (n - 1)) / n
  const row = i => y0 + 8 + i * (h + gap)
  const box = (i, f = fade) => <rect x={x0 + m} y={row(i)} width={w - m * 2} height={h} rx="4" fill={SURF} stroke={PRI} strokeWidth="2.2" opacity={f} />
  const led = (i, k) => (dark > 0.5 ? BG : frac(T * 1.2 + i * 0.37 + k) > 0.3 ? OK : SEC)
  return (
    <g opacity={o} data-obj={kind}>
      {kind === 'cabinet' ? <rect x={x0} y={y0} width={w} height={H} rx="6" fill={BG} stroke={PRI} strokeWidth="2.8" />
        : <g><rect x={x0} y={y0} width={w} height={H} fill={BG} opacity="0.7" /><path d={`M ${x0} ${y0} L ${x0} ${y1} M ${x1} ${y0} L ${x1} ${y1} M ${x0} ${y0} L ${x1} ${y0} M ${x0} ${y1} L ${x1} ${y1}`} stroke={PRI} strokeWidth="2.8" /></g>}
      {[0, 2].filter(i => i < n - ups).map(i => <g key={i}>{box(i)}{[0, 1, 2].map(k => <rect key={k} x={x0 + m + 8} y={row(i) + (h * (k + 1)) / 4 - 2} width={w * 0.34} height="4" rx="2" fill={SEC} opacity={fade * 0.8} />)}<circle cx={x1 - m - 11} cy={row(i) + h / 2} r="4" fill={led(i, 0.2)} stroke={SEC} strokeWidth="1.4" /></g>)}
      {box(1)}
      {text && textO > 0.001 ? <Txt x={(x0 + x1) / 2} y={row(1) + h / 2 + 7} s={text.s || 19} w={800} o={textO * fade}>{text.t}</Txt>
        : Array.from({ length: 6 }, (_, k) => <rect key={k} x={x0 + m + 9 + (k * (w - m * 2 - 26)) / 5} y={row(1) + h / 2 - 5} width="8" height="10" rx="1.5" fill={led(k, 0.6)} stroke={SEC} strokeWidth="1" />)}
      {ups > 0 && <g>{box(3, 1 - 0.62 * upsDark)}<g opacity={1 - 0.62 * upsDark}><StoryGlyph kind="battery" x={(x0 + x1) / 2} y={row(3) + h / 2} s={Math.min(0.8, h / 34)} c={upsDark > 0.5 ? SEC : PRI} /></g></g>}
      {warm > 0.001 && (
        <g opacity={warm}>
          {[7, 3.4].map((sw, k) => <path key={k} d={`M ${x1 - m} ${row(0) + h / 2} Q ${x1 + 22} ${row(0) + h / 2} ${x1 + 20} ${row(1)} T ${x1 - m} ${row(2) + h * 0.4}`} fill="none" stroke={k ? WARN : PRI} strokeWidth={sw} strokeLinecap="round" opacity={k ? 1 : 0.35} />)}
        </g>
      )}
    </g>
  )
}
// a detector on the ceiling (its base on y); ring 0..1 = it sounds right now
const CeilDetector = ({ x, y, o = 1, ring = 0, hi = 0 }) => (o > 0.001 ? (
  <g opacity={o} data-obj="detector">
    {(ring > 0.001 || hi > 0.001) && <circle cx={x} cy={y + 9} r={24 + 7 * ring} fill={WARN} opacity={0.4 * Math.max(ring, hi)} />}
    <path d={`M ${x - 18} ${y} L ${x + 18} ${y} L ${x + 14} ${y + 9} A 15 11 0 0 1 ${x - 14} ${y + 9} Z`} fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" /><circle cx={x} cy={y + 9} r="3.4" fill={ring > 0.2 ? WARN : PRI} />
  </g>
) : null)
// the aspirating detector: a box on the wall and a thin pipe with holes along the ceiling; air drifts up into the holes
function SamplePipes({ box, y, x1, holes, boxO = 1, p = 1, air = 1, ring = 0, wisp, t = 0, reduced }) {
  const T = reduced || !Number.isFinite(t) ? 0.4 : t, [bx, by] = box
  const pipe = [[bx, by - 18], [bx, y], [x1, y]]
  return (
    <g data-obj="sampling pipes">
      {p > 0.001 && [7, 3].map((sw, i) => <path key={i} d={dOf(partialPts(pipe, clamp(p)))} fill="none" stroke={i ? BG : PRI} strokeWidth={sw} strokeLinejoin="round" />)}
      {holes.map((hx, i) => { const k = clamp((p - (hx - bx) / (x1 - bx)) * 12 + (p >= 1 ? 1 : 0)); return k > 0.01 ? <circle key={i} cx={hx} cy={y + 4} r="3.4" fill={BG} stroke={PRI} strokeWidth="1.8" opacity={k} /> : null })}
      {air > 0.001 && holes.flatMap((hx, i) => [0, 0.5].map(ph => { const q = frac(T * 0.42 + ph + i * 0.23); return <circle key={`${i}-${ph}`} cx={hx + Math.sin(q * 5 + i) * 9 * (1 - q)} cy={y + 46 - 40 * q} r="3" fill={SEC} opacity={air * Math.sin(Math.PI * q)} /> }))}
      {air > 0.001 && Array.from({ length: 5 }, (_, i) => { const q = frac(T * 0.16 + i / 5), pt = pointAlong([...pipe].reverse(), q); return <circle key={`p${i}`} cx={pt[0]} cy={pt[1]} r="2.6" fill={SEC} opacity={air} /> })}
      {wisp && wisp.o > 0.001 && <path d={`M ${wisp.x} ${wisp.y} q 9 -12 0 -24 t 0 -24 t 0 -24`} transform={`translate(0 ${-3 * Math.sin(T * 2)})`} fill="none" stroke={WARN} strokeWidth="3" strokeLinecap="round" strokeDasharray="140" strokeDashoffset={140 * (1 - wisp.o)} />}
      {boxO > 0.001 && (
        <g opacity={boxO}>
          {ring > 0.001 && <rect x={bx - 27} y={by - 25} width="54" height="50" rx="11" fill={WARN} opacity={0.38 * ring} />}
          <rect x={bx - 20} y={by - 18} width="40" height="36" rx="7" fill={SURF} stroke={PRI} strokeWidth="2.6" />
          <circle cx={bx - 6} cy={by} r="6.5" fill="none" stroke={PRI} strokeWidth="2.2" /><path d={`M ${bx + 6} ${by - 6} L ${bx + 13} ${by - 6} M ${bx + 6} ${by} L ${bx + 13} ${by} M ${bx + 6} ${by + 6} L ${bx + 13} ${by + 6}`} stroke={SEC} strokeWidth="2" />
        </g>
      )}
    </g>
  )
}
// a handheld extinguisher (46 × 80 at s 1); label = the letter on it
function Extinguisher({ x, y, s = 1, o = 1, label, labelO = 1, hi = 0, fs = 20 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="extinguisher">
      {hi > 0.001 && <rect x={x - 32 * s} y={y - 46 * s} width={64 * s} height={92 * s} rx="16" fill={WARN} opacity={0.32 * hi} />}
      <g transform={`translate(${x} ${y}) scale(${s})`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M -15 38 L -15 -10 Q -15 -22 -5 -23 L 5 -23 Q 15 -22 15 -10 L 15 38 Z" /><path d="M -4 -23 L -4 -31 L 4 -31 L 4 -23" /><path d="M 4 -30 L 15 -36 M 4 -27 L 15 -29" fill="none" /><path d="M -4 -29 Q -24 -29 -23 -8 L -23 6" fill="none" /><path d="M -26 6 L -20 6 L -19 13 L -27 13 Z" />
        <rect x="-12" y="-4" width="24" height="27" rx="3" fill={BG} strokeWidth="2" />
      </g>
      {label && labelO > 0.001 && <Txt x={x} y={y + 9.5 * s + 7} s={fs} w={900} o={labelO}>{label}</Txt>}
    </g>
  )
}
// the covered EPO button
const Epo = ({ x, y, s = 1, o = 1, press = 0, hi = 0 }) => (o > 0.001 ? (
  <g opacity={o} data-obj="EPO button" transform={`translate(${x} ${y}) scale(${s})`}>
    {hi > 0.001 && <rect x="-26" y="-28" width="52" height="56" rx="12" fill={WARN} opacity={0.35 * hi} />}
    <rect x="-18" y="-20" width="36" height="40" rx="7" fill={SURF} stroke={PRI} strokeWidth="2.6" /><circle r={mix(11, 8.5, press)} fill={PRI} /><circle r={mix(11, 8.5, press)} fill="none" stroke={SEC} strokeWidth="2" /><path d="M -14 -16 L 14 -16" stroke={SEC} strokeWidth="2" />
  </g>
) : null)
// the shell of a room: walls, ceiling and floor; solid 0..1 = a heavy sealed outline
function RoomShell({ x0, x1, y0, y1, o = 1, solid = 0, hi = 0, children }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="room">
      <Glow x={x0} y={y0} w={x1 - x0} h={y1 - y0} k={hi} rx={6} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="4" fill={tint(SEC, 5)} stroke={SEC} strokeWidth="2.4" />
      {solid > 0.001 && <path d={dOf(partialPts([[x0, y1], [x0, y0], [x1, y0], [x1, y1], [x0, y1]], clamp(solid)))} fill="none" stroke={PRI} strokeWidth="5" strokeLinejoin="round" />}
      {children}
    </g>
  )
}
// a round badge with a number (pre-action's two triggers)
const Badge = ({ x, y, n, o = 1, on = 1, s = 19 }) => (o > 0.001 ? <g opacity={o}><circle cx={x} cy={y} r="14" fill={on > 0.5 ? tint(WARN, 30) : SURF} stroke={on > 0.5 ? WARN : SEC} strokeWidth="2.6" /><Txt x={x} y={y + 7} s={s} w={900}>{n}</Txt></g> : null)

// ====================================================================================================================
// detect — fire-triangle
// ====================================================================================================================
// FireTri({ cx, cy, S, sides: { oxygen, heat, fuel: { p, o, off (slid away), hi, dim } }, flame, s }) — oxygen left, heat right, fuel below
function FireTri({ cx, cy, S, sides, flame = 0, flameHint = 1, s, t, reduced }) {
  const h = S * 0.866, top = [cx, cy - (h * 2) / 3], bl = [cx - S / 2, cy + h / 3], br = [cx + S / 2, cy + h / 3]
  const L = { heat: [top, br, [1, -0.577], 'start'], fuel: [br, bl, [0, 1.15], 'middle'], oxygen: [bl, top, [-1, -0.577], 'end'] }
  return (
    <g data-obj="fire triangle">
      <path d={`${dOf([top, br, bl])} Z`} fill={tint(SEC, 5)} stroke={SEC} strokeWidth="2.4" strokeDasharray="8 7" strokeLinejoin="round" />
      <g opacity={flameHint * (1 - flame)}><path transform={`translate(${cx} ${cy + 4}) scale(2.1)`} d="M 1 -18 Q 3 -9 9 -4 Q 14 1 12 8 Q 9 17 0 17 Q -9 17 -12 8 Q -13 1 -7 -5 Q -6 0 -3 1 Q -5 -10 1 -18 Z" fill="none" stroke={SEC} strokeWidth="1.2" strokeDasharray="3 2.6" /></g>
      <Flame x={cx} y={cy + 4} s={2.1} k={flame} t={t} reduced={reduced} />
      {Object.entries(L).map(([k, [a, b, d, anchor]]) => {
        const q = sides[k] || {}, p = dflt(q.p, 0), off = dflt(q.off, 0) * 54, o = dflt(q.o) * (1 - 0.5 * dflt(q.off, 0))
        if (!(p > 0.001)) return null
        const m = [(a[0] + b[0]) / 2 + d[0] * off, (a[1] + b[1]) / 2 + d[1] * off]
        const pts = partialPts([a, b], p).map(v => [v[0] + d[0] * off, v[1] + d[1] * off])
        return (
          <g key={k} opacity={o}>
            {dflt(q.hi, 0) > 0.001 && <path d={dOf(pts)} stroke={WARN} strokeWidth="19" strokeLinecap="round" opacity={0.4 * q.hi} />}
            <path d={dOf(pts)} stroke={PRI} strokeWidth="9" strokeLinecap="round" />
            <TLine x={m[0] + (k === 'fuel' ? 0 : d[0] * 17)} y={m[1] + (k === 'fuel' ? 34 : 2)} text={k} p={clamp(p * 1.5)} s={s + 2} w={800} anchor={anchor} />
          </g>
        )
      })}
    </g>
  )
}
const REST_CLASSES = [['A', 'paper, wood', 'paper4'], ['B', 'liquids', 'liquids4'], ['D', 'metals', 'metals4'], ['K', 'cooking oil', 'cooking4']]
function FireTriangle({ A, P }) {
  const t = A.t, R = A.reduced, s = fsOf(P)
  const S = P ? 220 : 260, slide = pp(A, 'water1', 0.6, 0, ease)
  const cx = P ? 270 : mix(480, 270, slide), cy = P ? 230 : 270
  const gone = pp(A, 'noticing2', 0.4), triO = 1 - gone
  const off = pp(A, 'away0', 0.6, 0, ease) * (1 - pp(A, '#1', 0.4, 0, ease))
  // b1: whatever the water or the gas takes away fades out, and the flame with it; the next one starts from a burning triangle
  const act = (k, next) => pp(A, k, 0.35, 0.85) * (next ? 1 - pp(A, next, 0.3) : 1)
  const wA = act('water1', 'gases1'), gA = act('gases1', 'others1'), oA = act('others1')
  const h = S * 0.866, hr = [cx + S / 4 + 8, cy - h / 6], ol = [cx - S / 4 - 8, cy - h / 6]
  const dim = 1 - 0.65 * pp(A, 'both1', 0.4)
  const drop = P ? [470, 326] : [660, 150], c1 = P ? [92, 424] : [92, 400], c2 = P ? [394, 424] : [660, 350]
  const heatEnd = P ? [hr[0] + 32, hr[1] + 22] : [hr[0] + 82, hr[1] - 6]
  // the room
  const g = P ? { x0: 24, x1: 516, y0: 84, y1: 380, rack: [150, 256, 176], door: [440, 506, 210], box: [66, 164], pipeY: 108, holes: [150, 268, 370], pipeX: 420, det: 322, epo: [408, 166], ext: [413, 316] }
    : { x0: 60, x1: 900, y0: 84, y1: 420, rack: [280, 440, 190], door: [818, 886, 200], box: [116, 180], pipeY: 116, holes: [230, 340, 461, 580], pipeX: 640, det: 700, epo: [776, 220], ext: [776, 330] }
  const roomO = pp(A, 'noticing2', 0.4, 0.15)
  const relit = pp(A, '#4', 0.4), cut = pp(A, 'cuts3', 0.2) * (1 - relit), upsCut = pp(A, 'included3', 0.2) * (1 - relit) // b4 is about LIVE equipment, so the power is back
  const helmet = pp(A, 'firefighters3', 0.7, 0, ease) * (1 - relit)
  const here = pp(A, 'here4', 0.4)
  const tiles = REST_CLASSES.map((_, i) => (P ? [[24, 146], [176, 102], [284, 102], [392, 124]].map(([x, w]) => [x, 524, w, 86])[i] : [214 + i * 174, 434, 164, 78])), cb = P ? [24, 422, 492, 86] : [474, 200, 204, 122]
  const cCard = pp(A, 'memorize4', 0.35), rest = pp(A, 'rest4', 0.35)
  return (
    <g>
      {triO > 0.001 && (
        <g opacity={triO}>
          <TLine x={P ? 270 : 480} y={P ? 58 : 62} text="fire suppression" p={tpc(A, 'suppression0', 'fire suppression')} s={P ? 22 : 24} w={900} anchor="middle" />
          <FireTri cx={cx} cy={cy} S={S} s={s} t={t} reduced={R} flame={pp(A, 'fire0', 0.5) * (1 - pp(A, 'away0', 0.5, 0.35) * (1 - pp(A, '#1', 0.35, 0.15))) * (1 - Math.max(wA, gA, oA))}
            sides={{ heat: { p: pp(A, 'heat0', 0.4), o: 1 - 0.7 * Math.max(wA, oA), hi: Math.max(glowOn(A, 'water1', 2), glowOn(A, 'others1', 1.8)) }, fuel: { p: pp(A, 'fuel0', 0.35), off }, oxygen: { p: pp(A, 'oxygen0', 0.4), o: 1 - 0.7 * gA, hi: glowOn(A, 'gases1', 1.6) } }} />
          {/* b1: what takes a side away */}
          <g opacity={pp(A, 'water1', 0.3, 0.3) * (1 - 0.65 * pp(A, 'without1', 0.4))}>
            <Drop x={drop[0]} y={drop[1]} s={P ? 1.9 : 2.3} />
            <LineArrow a={P ? [drop[0] - 14, drop[1] - 32] : [drop[0] - 34, drop[1] + 4]} b={P ? [heatEnd[0] + 46, heatEnd[1] - 8] : heatEnd} p={pp(A, 'water1', 0.5, 0.5)} />
            <Txt x={drop[0]} y={drop[1] + (P ? 48 : 54)} s={s} w={800}>water</Txt>
          </g>
          <g opacity={pp(A, 'gases1', 0.3) * dim}>
            <Cylinder x={c1[0]} y={c1[1]} s={0.9} />
            <LineArrow a={[c1[0] + 14, c1[1] - 46]} b={P ? [ol[0] - 38, ol[1] + 22] : [ol[0] - 60, ol[1] + 22]} p={pp(A, 'gases1', 0.5, 0.15)} />
            <Txt x={c1[0]} y={c1[1] + (P ? 66 : 68)} s={s} w={800}>some gases</Txt>
          </g>
          <g opacity={pp(A, 'others1', 0.3) * dim}>
            <Cylinder x={c2[0]} y={c2[1]} s={0.9} />
            <LineArrow a={P ? [c2[0], c2[1] - 52] : [c2[0] - 30, c2[1] - 20]} b={P ? [heatEnd[0] + 20, heatEnd[1] + 6] : [heatEnd[0], heatEnd[1] + 18]} p={pp(A, 'others1', 0.5, 0.15)} />
            <Txt x={c2[0]} y={c2[1] + (P ? 66 : 68)} s={s} w={800}>others</Txt>
          </g>
        </g>
      )}
      {roomO > 0.001 && (
        <g opacity={roomO}>
          <RoomShell {...g}>
            <RoomRack x0={g.rack[0]} x1={g.rack[1]} y0={g.rack[2]} y1={g.y1 - 3} dark={cut} upsDark={upsCut} warm={io(A, 'overheating2', 'cuts3', 0.5, 0.8)} t={t} reduced={R} />
            <Door x0={g.door[0]} x1={g.door[1]} y0={g.door[2]} y1={g.y1 - 1} open={helmet > 0 ? clamp(helmet * 2) : 0} />
            <CeilDetector x={g.det} y={g.y0 + 1} o={pp(A, 'smoke2', 0.3)} hi={glowOn(A, 'smoke2', 1.4)} />
            <SamplePipes box={g.box} y={g.pipeY} x1={g.pipeX} holes={g.holes} boxO={pp(A, 'aspirating2', 0.35)} p={pp(A, 'pipes2', 1, 0, lin)} air={pp(A, 'pipes2', 0.5, 0.7)} ring={Math.max(bmp(A, 'long2', 1.6), glowOn(A, 'long2', 1.8) * 0.7)} wisp={{ x: g.holes[P ? 1 : 2], y: g.rack[2] + 10, o: io(A, 'overheating2', 'cuts3', 1, 0.8, 0.3) }} t={t} reduced={R} />
          </RoomShell>
          <TLine x={P ? 32 : g.box[0]} y={g.box[1] + 44} text="aspirating" p={tpc(A, 'aspirating2', 'aspirating')} s={s} w={800} anchor={P ? 'start' : 'middle'} />
          <Epo x={g.epo[0]} y={g.epo[1]} o={pp(A, 'epo3', 0.3)} press={cut} hi={Math.max(glowOn(A, 'epo3', 1.4), glowOn(A, 'cuts3', 1.2))} />
          <TLine x={P ? 382 : 750} y={P ? 166 : 216} text="EPO" p={tpc(A, 'epo3', 'EPO')} s={s + 1} w={900} anchor="end" />
          {(P ? ['emergency', 'power off'] : ['emergency power off']).map((l, i) => <TLine key={l} x={P ? 382 : 750} y={P ? 190 + 22 * i : 240} text={l} p={tpc(A, 'emergency3', l, i * 0.4)} s={s} o={1 - relit} anchor="end" />)}
          {/* the firefighter at the door */}
          <g opacity={helmet}><Firefighter x={mix(g.door[1] - 6, g.door[0] + (g.door[1] - g.door[0]) * 0.67, helmet)} y={g.y1 - 3} s={P ? 0.95 : 1.05} /></g>
          <Extinguisher x={g.ext[0]} y={g.ext[1]} s={P ? 0.85 : 0.95} o={pp(A, 'handheld3', 0.3)} hi={Math.max(glowOn(A, 'handheld3', 1.6), glowOn(A, 'american4', 1.8), glowOn(A, 'here4', 1.6))} label="C" labelO={pp(A, 'here4', 0.2)} fs={s} />
          {/* b4: the one class to memorize, then the four to recognize */}
          <TLine x={P ? 24 : 60} y={P ? 408 : 480} text="U.S. classes" p={tpc(A, 'classes4', 'U.S. classes')} s={s} w={800} />
          {cCard > 0.001 && (
            <g opacity={cCard} data-obj="class C card">
              <Glow x={cb[0]} y={cb[1]} w={cb[2]} h={cb[3]} k={cCard * 0.95} rx={12} pad={4} />
              <rect x={cb[0]} y={cb[1]} width={cb[2]} height={cb[3]} rx="12" fill={SURF} stroke={PRI} strokeWidth="2.8" />
              <Txt x={cb[0] + (P ? 42 : 36)} y={cb[1] + (P ? 57 : 50)} s={P ? 44 : 40} w={900}>C</Txt>
              <ClassPic k="C" x={cb[0] + (P ? 110 : 88)} y={cb[1] + (P ? 42 : 36)} s={P ? 1.7 : 1.5} o={pp(A, 'electrical4', 0.25)} glow={pp(A, 'electrical4', 0.3)} />
              <TLine x={cb[0] + (P ? 160 : 20)} y={cb[1] + (P ? 36 : 82)} text="live electrical" p={tpc(A, 'electrical4', 'live electrical')} s={P ? 22 : 21} w={900} halo={false} />
              <TLine x={cb[0] + (P ? 160 : 20)} y={cb[1] + (P ? 65 : 108)} text="C = current" p={tpc(A, 'current4', 'C = current')} s={P ? 21 : 20} w={800} hi={glowOn(A, 'current4', 1.2)} halo={false} />
            </g>
          )}
          {rest > 0.001 && REST_CLASSES.map(([L, words, cue], i) => {
            const [x, y, w, hh] = tiles[i], k = pp(A, cue, 0.3)
            return (
              <g key={L} opacity={rest * mix(0.75, 0.5, here)}>
                <rect x={x} y={y} width={w} height={hh} rx="10" fill={k > 0.5 ? SURF : 'none'} stroke={SEC} strokeWidth="2" strokeDasharray={k > 0.5 ? undefined : '7 6'} />
                <Txt x={x + (P ? 24 : 26)} y={y + (P ? 36 : 32)} s={22} w={900} o={mix(0.5, 1, k)}>{L}</Txt>
                <ClassPic k={L} x={x + (P ? 76 : 100)} y={y + (P ? 30 : 25)} s={0.82} o={k} />
                <TLine x={x + w / 2} y={y + (P ? 72 : 66)} text={words} p={tpc(A, cue, words)} s={s} w={700} anchor="middle" halo={false} />
              </g>
            )
          })}
          {P ? ['CO₂ or', 'clean agent'].map((l, i) => <TLine key={l} x={376} y={300 + 24 * i} text={l} p={tpc(A, 'dioxide4', l, i * 0.6)} s={s} w={800} anchor="end" />)
            : <TLine x={738} y={352} text="CO₂ / clean agent" p={tpc(A, 'dioxide4', 'CO₂ / clean agent')} s={s} w={800} anchor="end" />}
          <g opacity={pp(A, 'never4', 0.15)}><Drop x={P ? 300 : 494} y={P ? 356 : 384} s={P ? 1 : 1.4} /><LineArrow a={P ? [286, 358] : [474, 387]} b={P ? [264, 358] : [450, 387]} p={pp(A, 'never4', 0.3, 0.1)} /><XBadge x={P ? 322 : 520} y={P ? 350 : 372} s={0.7} tone="neutral" /></g>
        </g>
      )}
    </g>
  )
}
// a short arrow from a to b, drawn by p
function LineArrow({ a, b, p = 1, c = PRI, w = 3, dash }) {
  if (!(p > 0.001)) return null
  const e = [mix(a[0], b[0], p), mix(a[1], b[1], p)], an = Math.atan2(b[1] - a[1], b[0] - a[0]), hd = d => `${(e[0] - 11 * Math.cos(an + d)).toFixed(1)} ${(e[1] - 11 * Math.sin(an + d)).toFixed(1)}`
  return <g fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d={`M ${a[0]} ${a[1]} L ${e[0]} ${e[1]}`} strokeDasharray={dash} /><path d={`M ${hd(0.5)} L ${e[0]} ${e[1]} L ${hd(-0.5)}`} /></g>
}
// a gas cylinder (44 × 92 at s 1)
// family 'chemical' (solid) | 'inert' (stripes), drawn in by famK, so a cylinder can be matched with its card
const Cylinder = ({ x, y, s = 1, o = 1, hi = 0, family, famK = 0 }) => (o > 0.001 ? (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="gas cylinder">
    {hi > 0.001 && <rect x="-29" y="-56" width="58" height="112" rx="18" fill={WARN} opacity={0.34 * hi} />}
    <path d="M -20 46 L -20 -20 Q -20 -36 0 -38 Q 20 -36 20 -20 L 20 46 Z" fill={SURF} stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" /><path d="M -5 -38 L -5 -48 L 5 -48 L 5 -38 M -11 -48 L 11 -48" fill="none" stroke={PRI} strokeWidth="2.8" strokeLinecap="round" /><path d="M -20 -10 L 20 -10" stroke={SEC} strokeWidth="2" />
    {family && famK > 0.001 && <g opacity={famK}>{family === 'chemical' ? <rect x="-14" y="-3" width="28" height="42" rx="3" fill={PRI} /> : [0, 1, 2, 3].map(i => <rect key={i} x="-14" y={-3 + i * 12} width="28" height="5.5" rx="2" fill={PRI} />)}</g>}
  </g>
) : null)
// a small fire triangle for the family cards: the side this agent takes away fades to a dashed amber line, and the flame goes with it
function MiniTri({ x, y, S = 66, side, k = 0, o = 1, t = 0, reduced }) {
  if (!(o > 0.001)) return null
  const h = S * 0.866, top = [x, y - (h * 2) / 3], bl = [x - S / 2, y + h / 3], br = [x + S / 2, y + h / 3], q = clamp(k)
  return (
    <g opacity={o} data-obj="small fire triangle">
      {[['heat', top, br], ['fuel', br, bl], ['oxygen', bl, top]].map(([n, a, b]) => (
        <g key={n} strokeLinecap="round">
          {n === side && <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={WARN} strokeWidth="4.5" strokeDasharray="6 9" opacity={q} />}
          <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={PRI} strokeWidth="5" opacity={n === side ? 1 - q : 1} />
        </g>
      ))}
      <Flame x={x} y={y + 2} s={S / 82} k={1 - q} t={t} reduced={reduced} />
    </g>
  )
}
const Firefighter = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y - 44 * s}) scale(${s})`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" data-obj="firefighter">
    <path d="M -16 42 L -16 8 Q -16 -8 0 -8 Q 16 -8 16 8 L 16 42 Z" /><circle cy="-21" r="10" /><path d="M -17 -25 Q -13 -41 0 -41 Q 13 -41 17 -25 Z" fill={tint(WARN, 40)} /><path d="M -16 12 L 16 12" stroke={WARN} />
  </g>
)
// the small pictures on the class tiles
function ClassPic({ k, x, y, s = 1, o = 1, glow = 0 }) {
  if (!(o > 0.001)) return null
  const st = { fill: 'none', stroke: PRI, strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      {k === 'A' && <g {...st}><path d="M -22 14 L -22 -13 L -11 -13 L -5 -7 L -5 14 Z M -17 0 L -10 0 M -17 6 L -10 6" /><path d="M 4 12 L 24 12 M 4 5 L 24 5 M 7 -2 L 21 -2" strokeWidth="4.6" /></g>}
      {k === 'B' && <g {...st}><path d="M -9 -13 L 9 -13 L 9 -6 M -13 14 L -13 -6 L 13 -6 L 13 14 Z M -5 1 L -5 9 M 5 1 L 5 9" /></g>}
      {k === 'C' && <g>{glow > 0.001 && <circle r="17" fill={WARN} opacity={0.35 * glow} />}<path d="M 3 -16 L -9 3 L -1 3 L -4 16 L 9 -4 L 1 -4 Z" fill={tint(WARN, 50)} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" /></g>}
      {k === 'D' && <g {...st}><path d="M -20 12 L -14 -4 L 6 -4 L 12 12 Z M -2 -4 L 3 -14 L 17 -14 L 22 2 L 9 2" /></g>}
      {k === 'K' && <g {...st}><path d="M -20 -5 L 10 -5 Q 9 11 -5 11 Q -19 11 -20 -5 Z M 10 -4 L 27 -9" /></g>}
    </g>
  )
}

// ====================================================================================================================
// sprinklers — sprinkler-types
// ====================================================================================================================
// PipeRig({ P, x, y, w, h, … }) — a ceiling pipe with two heads (head 1 over free floor, head 2 over a rack). The same
// drawing is used at every size; only the frame changes. Props (0..1 unless said):
// - pipeP (it draws), fill (water, from the left), air, airOut (the air streams out of head `airAt`), valve: null | 0 closed … 1 open,
//   supply (water waits left of the valve), full (glow along the pipe), crack
// - open [h1, h2] (the bulb is gone), bulbHi [h1, h2], flame, wet [s, s] = seconds since water started to fall from each head
//   (undefined = none), wetO, ladder (0 = not there, 1 = leaning on head 2), ladderX, soak { o, tone }, noFire, ask (a drop with a "?")
// - detector, ring, badge1 / badge2 { o, on, at }, snow { o, ok }, factory, person, ok2 (✓ at head 2), rackText, rackOk, hi, o
const rigGeo = (P, x, y, w, h) => {
  const py = y + (h < 200 ? 34 : P ? 40 : 46), floor = y + h - 8, rh = h < 200 ? 76 : P ? 80 : 104
  return { py, floor, hx: [x + w * 0.205, x + w * 0.62], hy: py + 28, rack: [x + w * 0.62 - 45, floor - rh, x + w * 0.62 + 45, floor], vx: x + 22, x1: x + w - 10, x0: x }
}
function Pipe({ G, p = 1, fill = 0, air = 0, airOut = 0, airAt = 0, valve = null, full = 0, crack = 0, t = 0, reduced }) {
  const x0 = G.x0, x1 = mix(x0, G.x1, clamp(p)), y0 = G.py - 9, y1 = G.py + 9, T = reduced || !Number.isFinite(t) ? 0 : t
  const from = valve == null ? x0 : G.vx, fx = mix(from, G.x1, clamp(fill)), n = Math.min(40, Math.floor((fx - x0) / 10))
  const wet = fill > 0.001 || valve != null
  return (
    <g data-obj="pipe">
      {full > 0.001 && <rect x={x0 - 3} y={y0 - 6} width={x1 - x0 + 6} height="30" rx="8" fill={WARN} opacity={0.32 * full} />}
      <rect x={x0} y={y0} width={Math.max(0, x1 - x0)} height="18" fill={BG} />
      {wet && p > 0.99 && <rect x={x0} y={y0} width={Math.max(0, fx - x0)} height="18" fill={tint(SEC, 42)} />}
      {wet && p > 0.99 && Array.from({ length: Math.max(0, n) }, (_, i) => { const hx = x0 + 2 + i * 10 + ((T * 9) % 10); return hx + 9 < fx ? <line key={i} x1={hx} y1={y1 - 2} x2={hx + 9} y2={y0 + 2} stroke={PRI} strokeWidth="2" /> : null })}
      {air > 0.001 && Array.from({ length: 13 }, (_, i) => {
        const bx = mix(from + 12, G.x1 - 8, (i + 0.5) / 13), ax = G.hx[airAt], q = clamp(airOut * 1.6 - (Math.abs(bx - ax) / (G.x1 - x0)) * 0.8)
        const jx = Math.sin(T * 1.5 + i * 1.9) * 3, jy = Math.sin(T * 1.9 + i * 2.7) * 4
        if (bx < fx) return null
        const X = q > 0 ? mix(bx, ax + ((i % 3) - 1) * 9 * q, clamp(q * 1.8)) : bx + jx, Y = q > 0.45 ? G.hy + 8 + (q - 0.45) * 90 : G.py + jy
        return <circle key={i} cx={X} cy={Y} r="2.8" fill={PRI} opacity={air * (q > 0.6 ? clamp((1 - q) * 2.5) : 1)} />
      })}
      <path d={`M ${x0} ${y0} L ${x1} ${y0} M ${x0} ${y1} L ${x1} ${y1}`} stroke={PRI} strokeWidth="2.6" />
      {p > 0.99 && <line x1={G.x1} y1={y0} x2={G.x1} y2={y1} stroke={PRI} strokeWidth="4" strokeLinecap="round" />}
      {crack > 0.001 && <path d={dOf(partialPts([[mix(G.hx[0], G.hx[1], 0.5) - 8, y0 - 3], [mix(G.hx[0], G.hx[1], 0.5) + 3, G.py - 3], [mix(G.hx[0], G.hx[1], 0.5) - 4, G.py + 3], [mix(G.hx[0], G.hx[1], 0.5) + 7, y1 + 4]], clamp(crack)))} fill="none" stroke={WARN} strokeWidth="4.4" strokeLinejoin="round" strokeLinecap="round" />}
      {valve != null && p > 0.99 && (
        <g transform={`translate(${G.vx} ${G.py})`} data-obj="valve">
          <path d="M -12 -14 L 12 14 L 12 -14 L -12 14 Z" fill={valve > 0.5 ? SURF : PRI} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
          <g transform={`rotate(${mix(90, 0, clamp(valve))})`}><line x1="0" y1="-1" x2="0" y2="-19" stroke={PRI} strokeWidth="2.6" /><line x1="-7" y1="-20" x2="7" y2="-20" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" /></g>
        </g>
      )}
    </g>
  )
}
function PipeRig({ P, x, y, w, h, t = 0, reduced, o = 1, hi = 0, on = 1, pipeP = 1, fill, air, airOut, airAt = 0, valve = null, full, crack, open = [0, 0], bulbHi = [0, 0], flame = 0, wet = [], wetO = 1, ladder = 0, ladderX = 0, soak, noFire = 0, ask = 0, detector = 0, ring = 0, badge1, badge2, snow, factory = 0, person = 0, ok2 = 0, rackText, rackOk = 0, rackX = 0 }) {
  if (!(o > 0.001)) return null
  const G = rigGeo(P, x, y, w, h), s = fsOf(P), [rx0, ry0, rx1, ry1] = G.rack, rh = (ry1 - ry0 - 12) / 3
  const soaked = soak && soak.o > 0.001, faultC = WARN // every soaking here is a "what if", so all of them are amber
  const lk = clamp(ladder), base = [x + w - (P ? 8 : 9), G.floor], tip = [mix(x + w - 16, G.hx[1] + 13, ease(lk)), G.hy - 2], lay = Math.hypot(tip[0] - base[0], tip[1] - base[1]), la = (Math.atan2(tip[1] - base[1], tip[0] - base[0]) * 180) / Math.PI + 90
  return (
    <g opacity={o} data-obj="sprinkler rig">
      <Glow x={x} y={y} w={w} h={h} k={hi} rx={10} />
      <rect x={x} y={y} width={w} height={h} rx="10" fill={tint(SEC, 5)} stroke={SEC} strokeWidth="2.2" strokeDasharray={on > 0.5 ? undefined : '8 7'} />
      <line x1={x + 8} y1={G.floor} x2={x + w - 8} y2={G.floor} stroke={SEC} strokeWidth="2.4" />
      {/* the rack */}
      <rect x={rx0} y={ry0} width={rx1 - rx0} height={ry1 - ry0} rx="4" fill={BG} stroke={soaked ? faultC : PRI} strokeWidth="2.6" />
      {[0, 1, 2].map(i => <g key={i}><rect x={rx0 + 6} y={ry0 + 4 + i * (rh + 2)} width={rx1 - rx0 - 12} height={rh} rx="3" fill={SURF} stroke={SEC} strokeWidth="1.8" />{!(rackText && rackText.o > 0.5 && i === 1) && [0, 1, 2, 3].map(k => <circle key={k} cx={rx0 + 18 + k * 9} cy={ry0 + 4 + i * (rh + 2) + rh / 2} r="2.8" fill={soaked ? SEC : OK} />)}</g>)}
      {rackText && <Txt x={(rx0 + rx1) / 2} y={ry0 + 6 + rh * 1.5 + 7} s={s} w={800} o={rackText.o}>{rackText.t}</Txt>}
      <OkDot x={rx0} y={ry0} r={11} o={rackOk} />
      <XBadge x={rx0} y={ry0} s={0.8} tone="neutral" o={rackX} />
      {person > 0.001 && <PersonGlyph x={G.hx[0] + 2} y={G.floor - 24} s={1.05} o={person} />}
      {factory > 0.001 && <g opacity={factory} transform={`translate(${G.hx[0] + 3} ${G.floor - 22})`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" data-obj="factory"><path d="M -30 21 L -30 -4 L -14 6 L -14 -4 L 2 6 L 2 -26 L 13 -26 L 13 21 Z" /><path d="M 13 21 L 28 21 L 28 2 L 13 2 M -22 12 L -16 12 M -8 12 L -2 12" fill="none" /></g>}
      {flame > 0.001 && <Flame x={G.hx[0]} y={G.floor - 22} s={h < 200 ? 0.95 : 1.15} k={flame} t={t} reduced={reduced} />}
      {/* the water in the air */}
      {[0, 1].map(i => (wet[i] != null && wet[i] > 0 ? <Falling key={i} x={G.hx[i]} y0={G.hy + 12} y1={i ? ry0 - 2 : G.floor - (factory > 0.5 ? 48 : flame > 0.1 ? 38 : 6)} w={i ? 62 : 48} n={Math.max(4, Math.round(((i ? ry0 : G.floor - 30) - G.hy) / 15))} s={wet[i]} o={wetO} t={t} speed={170} reduced={reduced} /> : null))}
      <Pipe G={G} p={pipeP} fill={fill} air={air} airOut={airOut} airAt={airAt} valve={valve} full={full} crack={crack} t={t} reduced={reduced} />
      {/* the heads */}
      {pipeP > 0.99 && G.hx.map((hx, i) => (
        <g key={i} transform={`translate(${hx} ${G.py + 9})${i === 1 && lk > 0.9 ? ` rotate(-14)` : ''}`} data-obj="sprinkler head">
          {bulbHi[i] > 0.001 && <circle cy="10" r="16" fill={WARN} opacity={0.5 * bulbHi[i]} />}
          <path d="M 0 0 L 0 4 M -7 4 L 7 4 L 7 15 L -7 15 Z" fill={SURF} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cy="9.5" rx="3.4" ry="4.6" fill={bulbHi[i] > 0.3 ? WARN : PRI} opacity={1 - clamp(open[i])} />
          <line x1="-10" y1="18" x2="10" y2="18" stroke={PRI} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      ))}
      {ask > 0.001 && G.hx.map((hx, i) => <g key={i} opacity={ask}><Drop x={hx} y={G.hy + 34} s={1.75} fill={SURF} /><Txt x={hx} y={G.hy + 46} s={19} w={900}>?</Txt></g>)}
      <OkDot x={G.hx[1] + 24} y={G.hy} r={10} o={ok2} />
      {detector > 0.001 && <CeilDetector x={x + w * 0.45} y={y + 1} o={detector} ring={ring} />}
      {badge1 && <Badge n="1" x={x + w * 0.45 + 34} y={y + (h < 200 ? 13 : 15)} o={badge1.o} on={badge1.on} />}
      {badge2 && <Badge n="2" x={G.hx[dflt(badge2.at, 0)] + (badge2.at ? -30 : 30)} y={G.hy + 2} o={badge2.o} on={badge2.on} />}
      {lk > 0.001 && (
        <g opacity={clamp(lk * 4)} transform={`translate(${base[0]} ${base[1]}) rotate(${la.toFixed(2)})`} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinecap="round" data-obj="ladder">
          <path d={`M -6 0 L -6 ${-lay} M 6 0 L 6 ${-lay}`} />{Array.from({ length: Math.min(12, Math.floor(lay / 18)) }, (_, i) => <line key={i} x1="-6" y1={-12 - i * 18} x2="6" y2={-12 - i * 18} strokeWidth="2.2" />)}
        </g>
      )}
      <XBadge x={(base[0] + tip[0]) / 2 + 2} y={(base[1] + tip[1]) / 2 - 8} s={0.75} tone="neutral" o={ladderX} />
      {snow && snow.o > 0.001 && <g><Flake x={G.hx[0] + 2} y={(G.hy + G.floor) / 2 + 12} s={h < 230 ? 1.25 : 1.6} o={snow.o} /><OkDot x={G.hx[0] + 26} y={(G.hy + G.floor) / 2 - 10} r={10} o={snow.ok} /></g>}
      {soaked && <Pill x={(rx0 + rx1) / 2} y={(ry0 + ry1) / 2} text="soaked" o={soak.o} tone="warn" anchor="middle" s={s} />}
      <OnPill x={G.hx[0] + 4} y={G.floor - 14} text="no fire" s={s} w={800} o={noFire} />
    </g>
  )
}
function SprinklerTypes({ A, P }) {
  const t = A.t, R = A.reduced, s = fsOf(P), b = A.b
  const box = P ? [0, 1, 2, 3].map(i => ({ x: 24 + (i % 2) * 254, y: 76 + (i > 1 ? 292 : 0), w: 238, h: 208 })) : [40, 265, 490, 715].map(x => ({ x, y: 90, w: 205, h: 340 }))
  const testO = pp(A, 'two6', 0.4, 0.3) * (1 - pp(A, 'deluge7', 0.35)), fourO = 1 - pp(A, 'two6', 0.35) + pp(A, 'deluge7', 0.4, 0.3)
  const idle = b >= 7
  const S = k => (inBeat(A, k) ? since(A, k) : undefined)
  const pipeP = i => pp(A, 'sprinklers0', 0.7, i * 0.12)
  const ask = pp(A, 'before0', 0.18) * (1 - pp(A, 'wet1', 0.35))
  const person = pp(A, 'people0', 0.35) * (1 - pp(A, 'enough0', 0.35))
  const turn = i => { const q = since(A, 'four0') - i * 0.55; return Number.isFinite(q) && q >= 0 ? clamp(Math.min(q / 0.2, (0.95 - q) / 0.4)) : 0 }
  // who is being taught
  const lit = [
    b === 0 ? 1 : b === 1 || b === 2 ? 1 : b < 7 ? mix(1, 0.5, pp(A, 'dry3', 0.4)) : mix(0.5, 1, pp(A, 'wet8', 0.35)) * mix(1, 0.7, pp(A, 'mdf8', 0.35)),
    b === 0 ? 1 : b < 3 ? mix(1, 0.5, pp(A, 'wet1', 0.4)) : b < 7 ? mix(mix(0.5, 1, pp(A, 'dry3', 0.4)), 0.5, pp(A, 'preaction5', 0.4)) : 0.5,
    b === 0 ? 1 : b < 5 ? mix(1, 0.5, pp(A, 'wet1', 0.4)) : b < 7 ? mix(0.5, 1, pp(A, 'preaction5', 0.4)) : mix(0.5, 1, pp(A, 'mdf8', 0.35)),
    b === 0 ? 1 : b < 7 ? mix(1, 0.5, pp(A, 'wet1', 0.4)) : mix(mix(0.5, 1, pp(A, 'deluge7', 0.4)), 0.5, pp(A, 'wet8', 0.35)),
  ]
  const r2 = 1 - pp(A, '#2', 0.4), r4 = 1 - pp(A, '#4', 0.4)
  const rigs = [
    idle ? { fill: 1, rackX: 1 } : {
      fill: pp(A, 'full1', 0.8, 0, lin), full: glowOn(A, 'full1', 1.8),
      open: [pp(A, 'opens1', 0.1) * r2, pp(A, 'straight2', 0.1)], bulbHi: [io(A, 'bulb1', 'opens1', 0.4, 0.3), 0], flame: pp(A, 'bulb1', 0.4) * (1 - pp(A, 'opens1', 2.4, 0.7, lin)),
      wet: [b === 1 ? S('opens1') : undefined, b === 2 ? S('straight2') : b === 3 ? 99 : undefined], wetO: b === 1 ? 1 : 1 - pp(A, 'dry3', 0.4), ok2: pp(A, 'just1', 0.25) * r2,
      ladder: pp(A, 'ladder2', 0.6, 0, ease), crack: pp(A, 'cracks2', 0.3), soak: { o: pp(A, 'straight2', 0.2, 0.55) }, noFire: pp(A, 'fire2', 0.15),
    },
    idle ? { air: 1, rackX: 1 } : {
      air: pp(A, 'air3', 0.6), full: glowOn(A, 'air3', 1.6), airOut: b === 3 ? pp(A, 'escapes3', 0.9, 0, lin) : pp(A, 'escapes4', 0.9, 0, lin), airAt: b === 3 ? 0 : 1,
      open: [pp(A, 'opens3', 0.1, 0.3) * r4, pp(A, 'escapes4', 0.1)], bulbHi: [glowOn(A, 'opens3', 1.2), 0],
      flame: pp(A, 'opens3', 0.3) * (1 - pp(A, 'flows3', 1.8, 0.9, lin)) * r4,
      fill: b === 3 ? pp(A, 'flows3', 0.7, 0, lin) : b === 4 ? Math.max(1 - pp(A, '#4', 0.3), pp(A, 'still4', 0.6, 0, lin)) : b > 4 ? 1 : 0,
      wet: [b === 3 && inBeat(A, 'flows3') ? since(A, 'flows3') - 0.45 : undefined, b === 4 && inBeat(A, 'still4') ? since(A, 'still4') - 0.35 : b === 5 ? 99 : undefined], wetO: b === 3 ? 1 - pp(A, 'freeze3', 0.35) : 1 - pp(A, 'preaction5', 0.4),
      snow: { o: pp(A, 'freeze3', 0.35) * mix(1, 0.4, clamp(pp(A, 'trap4', 0.3) - pp(A, 'guards4', 0.3))), ok: pp(A, 'guards4', 0.2) },
      ladder: pp(A, 'knock4', 0.6, 0, ease), ladderX: pp(A, 'mistakes4', 0.12), soak: { o: pp(A, 'still4', 0.2, 0.6) },
    },
    idle ? { valve: 0, detector: 1, badge1: { o: 1, on: 0 }, badge2: { o: 1, on: 0, at: 0 }, ladder: pp(A, 'bump8', 0.6, 0, ease), rackText: { t: 'CoreSW', o: pp(A, 'core8', 0.2) }, rackOk: pp(A, 'core8', 0.2, 0.2) } : {
      valve: pp(A, 'fill5', 0.35), detector: pp(A, 'preaction5', 0.3), ring: b === 5 ? Math.max(0, glowOn(A, 'detector5', 3)) * (0.55 + 0.45 * Math.abs(Math.sin(t * 7))) : 0,
      full: Math.max(glowOn(A, 'dry5', 1.8), glowOn(A, 'even5', 1)), badge1: { o: pp(A, 'detector5', 0.25) }, badge2: { o: pp(A, 'head5', 0.12), at: 0 },
      fill: pp(A, 'fill5', 0.9, 0.2, lin), flame: pp(A, 'comes5', 0.35) * (1 - 0.35 * pp(A, 'opened5', 0.6, 0.2)), bulbHi: [io(A, 'comes5', 'head5', 0.4, 0.1), 0], open: [pp(A, 'head5', 0.08), 0], wet: [b === 5 ? (S('opened5') === undefined ? undefined : since(A, 'opened5') + 0.9) : undefined],
    },
    idle ? {
      valve: pp(A, 'sprays7', 0.25, -0.5) * (1 - pp(A, 'wet8', 0.3)), open: [pp(A, 'open7', 0.2), pp(A, 'open7', 0.2)], bulbHi: [glowOn(A, 'open7', 1.4), glowOn(A, 'open7', 1.4)],
      fill: pp(A, 'sprays7', 0.4, -0.45, lin) * (1 - pp(A, 'wet8', 0.3)), wet: b === 7 && inBeat(A, 'sprays7') ? [since(A, 'sprays7') + 0.01, since(A, 'sprays7') + 0.01] : b === 8 ? [99, 99] : [], wetO: 1 - pp(A, 'wet8', 0.35),
      factory: pp(A, 'industrial7', 0.35), soak: { o: pp(A, 'soak7', 0.12) },
    } : { valve: 0 },
  ]
  if (!idle && b < 5) rigs[2] = { valve: 0 }
  // before a type is taught its pipe has no valve, no water and no air: nothing is given away
  if (!idle && b < 5) rigs[2] = {}
  if (!idle) rigs[3] = {}
  const names = [['wet pipe', 'wet1'], ['dry pipe', 'dry3'], ['pre-action', 'preaction5'], ['deluge', 'deluge7']]
  const subs = [
    { k: 'fastest2', lines: ['fast, simple'], out: 'wet8' }, { k: 'price3', lines: ['freezing spaces', 'short delay'] }, { k: 'two6', lines: ['two triggers'], out: 'mdf8' }, { k: 'industrial7', lines: ['industrial'] },
  ]
  const last = [null, null, null, null]
  last[0] = { text: 'the building', k: 'wet8' }; last[2] = { text: 'the MDF', k: 'mdf8' }
  // the test
  const tb = P ? [0, 1, 2].map(i => ({ x: 24, y: 80 + i * 186, w: 266, h: 170 })) : [50, 350, 650].map(x => ({ x, y: 90, w: 260, h: 320 }))
  const tests = [
    { ring: glowOn(A, 'false6', 3.4) * (0.55 + 0.45 * Math.abs(Math.sin(t * 7))), badge1: { o: 1, on: pp(A, 'false6', 0.15) }, badge2: { o: 1, on: 0, at: 0 }, valve: pp(A, 'fill6', 0.3), fill: pp(A, 'fill6', 0.8, 0.1, lin), full: glowOn(A, 'fill6', 1.4), ok2: 0 },
    { ladder: pp(A, 'knocked6', 0.6, 0, ease), open: [0, pp(A, 'knocked6', 0.1, 0.55)], badge1: { o: 1, on: 0 }, badge2: { o: 1, on: pp(A, 'knocked6', 0.15, 0.5), at: 1 }, valve: 0, full: glowOn(A, 'behind6', 1.4) },
    { flame: pp(A, 'real6', 0.35) * (1 - 0.3 * pp(A, 'water6k2', 0.5)), badge1: { o: 1, on: pp(A, 'both6', 0.12) }, badge2: { o: 1, on: pp(A, 'both6', 0.12), at: 0 }, ring: glowOn(A, 'both6', 1.8), open: [pp(A, 'both6', 0.1), 0], bulbHi: [glowOn(A, 'both6', 1.2), 0], valve: pp(A, 'both6', 0.2), fill: pp(A, 'both6', 0.5, 0.05, lin), wet: [inBeat(A, 'water6k2') ? since(A, 'water6k2') + 0.8 : undefined] },
  ]
  const tags = [[P ? ['alarm only'] : ['alarm only'], 'false6', 'no water out', 'nothing6'], [P ? ['knocked', 'head only'] : ['knocked head only'], 'knocked6', 'no water out', 'behind6'], [['a real fire'], 'real6', 'water', 'water6k2']]
  const chip = pp(A, 'enough0', 0.3, 0.25), done = pp(A, 'points8', 0.15), early = 1 - pp(A, 'enough0', 0.3), lane = P ? 43 : 50
  const saveO = pp(A, 'save0', 0.5) * early
  return (
    <g>
      {/* b0: why a sprinkler at all */}
      <g opacity={pp(A, 'never0', 0.3) * early}><Drop x={P ? 40 : 58} y={lane} s={1.35} /><XBadge x={P ? 54 : 72} y={lane - 10} s={0.6} tone="neutral" /></g>
      <TLine x={P ? 72 : 92} y={lane + 7} text="by hand: never" p={tpc(A, 'never0', 'by hand: never')} o={early} s={s} w={800} />
      <Pill x={P ? 516 : 480} y={lane} text={P ? 'last line' : 'last line of defense'} o={pp(A, 'last0', 0.3) * early} anchor={P ? 'end' : 'middle'} s={s} />
      {saveO > 0.001 && [8, 3].map((sw, i) => <rect key={i} x={P ? 15 : 28} y={P ? 67 : 78} width={P ? 510 : 904} height={P ? 518 : 364} rx="14" fill="none" stroke={i ? PRI : WARN} strokeWidth={sw} opacity={saveO * (i ? 1 : 0.35)} />)}
      {chip > 0.001 && done < 0.5 && <TopChip P={P} text="Dana: good enough for the MDF?" p={1} o={chip * (1 - done)} />}
      {done > 0.001 && <TopChip P={P} text="✓ MDF: pre-action" p={1} o={done} glow={glowOn(A, 'points8', 2)} />}
      {fourO > 0.001 && (
        <g opacity={clamp(fourO)}>
          {box.map((q, i) => (
            <g key={i}>
              <PipeRig P={P} {...q} t={t} reduced={R} o={lit[i]} on={b > 0 ? 1 : pipeP(i)} pipeP={pipeP(i)} hi={Math.max(turn(i), i === 0 ? glowOn(A, 'wet8', 1.4) : 0, i === 2 ? glowOn(A, 'mdf8', 1.4) : 0)} ask={ask} person={i % 2 === 0 ? person : 0} {...rigs[i]} />
              <TLine x={q.x + q.w / 2} y={q.y + q.h + (P ? 28 : 33)} text={names[i][0]} p={tpc(A, names[i][1], names[i][0])} o={lit[i]} s={P ? 21 : 23} w={900} anchor="middle" />
              {subs[i].lines.map((l, k) => <TLine key={l} x={q.x + q.w / 2} y={q.y + q.h + (P ? 49 : 58) + k * (P ? 21 : 23)} text={l} p={i === 2 ? (b >= 7 ? 1 : 0) : tpc(A, subs[i].k, l, k * 0.6)} o={lit[i] * (subs[i].out ? 1 - pp(A, subs[i].out, 0.25) : 1)} s={s} anchor="middle" fill={SEC} />)}
              {last[i] && <TLine x={q.x + q.w / 2} y={q.y + q.h + (P ? 49 : 58)} text={last[i].text} p={tpc(A, last[i].k, last[i].text, 0.25)} o={lit[i]} s={s} w={800} anchor="middle" />}
            </g>
          ))}
        </g>
      )}
      {testO > 0.001 && (
        <g opacity={testO}>
          {tb.map((q, i) => {
            const [who, k1, res, k2] = tags[i], tx = P ? 306 : q.x + q.w / 2, an = P ? 'start' : 'middle', y0 = P ? q.y + (who.length > 1 ? 58 : 70) : q.y + q.h + 30
            return (
              <g key={i}>
                <PipeRig P={P} {...q} t={t} reduced={R} detector={1} hi={glowOn(A, k1, 1.2)} {...tests[i]} />
                {who.map((l, k) => <TLine key={l} x={tx} y={y0 + k * 24} text={l} p={tpc(A, k1, l, k * 0.35)} s={s + 1} w={800} anchor={an} />)}
                {P ? <TLine x={tx} y={y0 + who.length * 24 + 8} text={i < 2 ? `${res} ✓` : res} p={pp(A, k2, 0.25)} s={s} anchor="start" /> : <TLine x={tx} y={y0 + 28} text={i < 2 ? `${res} ✓` : res} p={pp(A, k2, 0.25)} s={s} anchor="middle" />}
              </g>
            )
          })}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// agents — clean-agents
// ====================================================================================================================
// a card of text lines that type in: box = [x0, y0, x1, y1]
function TextCard({ box: [x0, y0, x1, y1], k = 0, o = 1, hi = 0, children }) {
  if (!(o > 0.001)) return null
  return <g opacity={o} data-obj="card"><Glow x={x0} y={y0} w={x1 - x0} h={y1 - y0} k={hi} rx={12} /><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill={k > 0.5 ? SURF : tint(SEC, 5)} stroke={k > 0.5 ? PRI : SEC} strokeWidth="2.4" strokeDasharray={k > 0.5 ? undefined : '8 7'} />{children}</g>
}
// a room's water pipe with two heads (Pipe with its own geometry); heads may carry pre-action's badges
function RoomPipe({ x0, x1, py, hx, fill = 0, valve = null, o = 1, full = 0, badges = 0, det, s, t, reduced }) {
  if (!(o > 0.001)) return null
  const G = { x0, x1, py, hx, hy: py + 28, vx: x0 + 26 }
  return (
    <g opacity={o}>
      <Pipe G={G} p={1} fill={fill} valve={valve} full={full} t={t} reduced={reduced} />
      {hx.map((x, i) => <g key={i} transform={`translate(${x} ${py + 9})`} data-obj="sprinkler head"><path d="M 0 0 L 0 4 M -7 4 L 7 4 L 7 15 L -7 15 Z" fill={SURF} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" /><ellipse cy="9.5" rx="3.4" ry="4.6" fill={PRI} /><line x1="-10" y1="18" x2="10" y2="18" stroke={PRI} strokeWidth="3.2" strokeLinecap="round" /></g>)}
      {badges > 0.001 && <g><Badge n="1" x={det} y={py - 27} o={badges} on={0} s={s} /><Badge n="2" x={hx[1] + 28} y={py + 25} o={badges} on={0} s={s} /></g>}
    </g>
  )
}
// a cardboard box, w wide and h high, standing on y
const Carton = ({ x, y, w = 56, h = 44, o = 1, warn = 0 }) => (o > 0.001 ? <g opacity={o} data-obj="box"><rect x={x} y={y - h} width={w} height={h} rx="3" fill={warn > 0.5 ? tint(WARN, 24) : SURF} stroke={warn > 0.5 ? WARN : PRI} strokeWidth="2.6" /><path d={`M ${x + w / 2 - 6} ${y - h} L ${x + w / 2 - 6} ${y - h + 11} L ${x + w / 2 + 6} ${y - h + 11} L ${x + w / 2 + 6} ${y - h}`} fill="none" stroke={SEC} strokeWidth="2" /></g> : null)
// a countdown ring
const CountRing = ({ x, y, r = 17, k = 0, o = 1 }) => (o > 0.001 ? <g opacity={o}><circle cx={x} cy={y} r={r} fill={BG} stroke={SEC} strokeWidth="3" /><circle cx={x} cy={y} r={r} fill="none" stroke={WARN} strokeWidth="5" pathLength="100" strokeDasharray={`${(100 * clamp(k)).toFixed(1)} 100`} transform={`rotate(-90 ${x} ${y})`} /></g> : null)
// pre-action's two triggers: a detector (1) and an open head (2)
function TwoTriggers({ x, y, s }) {
  return (
    <g data-obj="two triggers">
      <CeilDetector x={x - 44} y={y - 34} /><Badge n="1" x={x - 44} y={y + 18} s={s} />
      <g transform={`translate(${x + 44} ${y - 36}) scale(1.3)`}><path d="M 0 0 L 0 4 M -7 4 L 7 4 L 7 15 L -7 15 Z" fill={SURF} stroke={PRI} strokeWidth="2" strokeLinejoin="round" /><line x1="-10" y1="18" x2="10" y2="18" stroke={PRI} strokeWidth="2.8" strokeLinecap="round" /></g>
      <Badge n="2" x={x + 44} y={y + 18} s={s} /><Txt x={x} y={y + 25} s={s + 2} w={900}>+</Txt>
    </g>
  )
}
function CleanAgents({ A, P }) {
  const t = A.t, R = A.reduced, s = fsOf(P), b = A.b
  // the gas room (coordinates before it slides)
  const X0 = P ? 24 : 230, Y0 = P ? 80 : 90, Y1 = P ? 330 : 430, X1 = X0 + (P ? 492 : 500)
  const dx = P ? 0 : -170 * pp(A, 'residue0', 0.6, 0, ease)
  const gasO = 1 - pp(A, 'headquarters4', 0.4)
  const rack = [X0 + 118, X0 + 226], ry0 = P ? 168 : 216, noz = [X0 + 282, Y0 + 22], door = [X0 + 396, X0 + 460], dy0 = P ? 196 : 250
  const cyl = [X0 + 34, X0 + 80], cyY = Y1 - (P ? 50 : 56)
  const flameO = b === 0 ? 1 - pp(A, 'puts0', 0.9, 0.1) : b === 1 ? (pp(A, 'inert1', 0.01) > 0 ? pp(A, 'inert1', 0.4, 0.2) * (1 - pp(A, 'lower1', 1.1, 0.6)) : pp(A, 'chemical1', 0.4) * (1 - pp(A, 'soak1', 1.1, 0.6))) : b === 2 ? io(A, 'leaks2', 'release2', 0.5, 0.9, 0.9, 1.3) : 0
  const lightsOff = b === 0 ? pp(A, 'floods0', 0.3) * (1 - pp(A, 'run0', 0.3)) : 0
  // haze: b0 floods and clears; b1 a thin one with the lower oxygen; b2 out through the gap, then the release; b3 the CO₂ flood
  const hz = b === 0 ? pp(A, 'floods0', 1.3, 0, lin) : b === 1 ? (pp(A, 'inert1', 0.4) >= 1 ? pp(A, 'lower1', 1.6, 0, lin) : pp(A, 'soak1', 1.4, 0, lin)) : b === 2 ? (has(A, 'release2') && pp(A, 'alarm2', 0.01) > 0 ? pp(A, 'release2', 1.4, 1.3, lin) : 1) : b === 3 ? pp(A, 'harm3', 1.1, 0, lin) : 0
  const hzO = b === 0 ? 1 - pp(A, 'run0', 0.9) : b === 1 ? 0.7 * (pp(A, 'inert1', 0.4) >= 1 ? 1 : 1 - Math.max(pp(A, 'fk51121', 1.5), pp(A, 'inert1', 0.3))) : b === 2 ? mix(pp(A, 'leaks2', 0.2) * (1 - pp(A, 'leaks2', 1.5, 0.4, lin)), 1, pp(A, 'release2', 0.4, 1.3)) : b === 3 ? 1 : 0
  const gap = io(A, 'leaks2', 'alarm2', 0.35, 0.4), gx = [X0 + 336, X0 + 396]
  // the person
  const again = b === 2 ? since(A, '#2') : 0 // b2: the one who left fades at the door; somebody is inside again only when the alarm sounds
  const walk = b === 1 || again < 0.35 ? (b === 1 ? pp(A, 'people1', 1.3, 0, ease) : b === 2 ? 1 : 0) : b === 2 ? 0.75 * pp(A, 'alarm2', 1.1, 0.3, ease) + 0.25 * pp(A, 'release2', 0.8, 0.2, ease) : 0
  const perX = mix(X0 + 310, X0 + 440, clamp(walk)), perO = b === 1 ? pp(A, 'people1', 0.3) : b === 2 ? (again < 0.35 ? 1 - again / 0.35 : pp(A, 'alarm2', 0.3)) - pp(A, 'release2', 0.25, 0.85) : b === 3 ? pp(A, 'handheld3', 0.3) * (1 - pp(A, 'kept3', 0.12)) : 0
  const perS = P ? 2 : 2.3, perY = Y1 - 13 * perS - 4, harm = b === 3 ? pp(A, 'harm3', 0.3, 0.3) : 0
  const dOpen = b === 1 ? pp(A, 'people1', 0.4, 0.15) : b === 2 ? (1 - clamp(again / 0.35)) + pp(A, 'alarm2', 0.4, 0.5) * (1 - pp(A, 'release2', 0.3, 0.95)) : 0
  // the O₂ bar
  const o2O = pp(A, 'lower1', 0.3) * (1 - pp(A, 'conditions2', 0.35)), o2 = mix(0.92, 0.55, pp(A, 'lower1', 1.6, 0.2, ease)), oy0 = P ? 152 : 164, oy1 = P ? 300 : 370, ox = X0 + 246
  // the cylinders: the clean agent's, then halon wheeled out, then CO₂
  const out = pp(A, 'replaced3', 0.8, 0, ease), co2 = pp(A, 'dioxide3', 0.4)
  const cylTag = b < 3 ? null : co2 > 0.01 ? ['CO₂', co2] : ['Halon', pp(A, 'halon3', 0.25) * (1 - out)]
  const ozK = pp(A, 'ozone3', 0.4) * (1 - pp(A, 'dioxide3', 0.4)), broken = pp(A, 'ozone3', 1.6, 0.4, lin)
  // the text beside it
  const c1 = P ? [24, 350, 516, 460] : [600, 100, 920, 246], c2 = P ? [24, 474, 516, 584] : [600, 262, 920, 408]
  const fam = pp(A, 'families1', 0.35) * (1 - pp(A, 'conditions2', 0.35)), rec = pp(A, 'names1', 0.12)
  const sl = P ? [[24, 366, 516, 426], [24, 444, 516, 504]] : [[600, 150, 920, 216], [600, 240, 920, 306]]
  const h1 = P ? [24, 384, 516, 440] : [600, 146, 920, 206], h2 = P ? [24, 456, 516, 538] : [600, 226, 920, 318]
  const slO = pp(A, 'conditions2', 0.35, 0.2) * (1 - pp(A, 'wrong3', 0.35)), wrO = pp(A, 'wrong3', 0.35, 0.2) * gasO
  // a name shown faintly before its word, then typed over
  const faint = (text, x, y, k, extra = {}) => <Txt key={`f-${text}`} x={x} y={y} s={s} w={800} o={0.35 * (1 - pp(A, k, 0.2))} anchor="start" {...extra}>{text}</Txt>
  const line = (text, x, y, k, extra = {}) => <TLine key={text} x={x} y={y} text={text} p={typeof k === 'number' ? k : tpc(A, k, text)} s={s} w={700} halo={false} {...extra} />
  // headquarters: the two real rooms
  const hqO = pp(A, 'headquarters4', 0.4, 0.2) * (1 - pp(A, 'which5', 0.4))
  const M = P ? { x0: 24, x1: 516, y0: 80, y1: 330, py: 124, hx: [186, 330], samp: 164, box: [58, 208], rack: [108, 208, 206], door: [452, 500, 212], epo: [408, 200], ext: [408, 276], tx: 226, ty: [216, 245, 274, 303], det: 270, holes: [120, 215, 300], sx: 340 }
    : { x0: 40, x1: 500, y0: 90, y1: 430, py: 138, hx: [180, 330], samp: 186, box: [76, 242], rack: [122, 230, 254], door: [434, 486, 262], epo: [396, 252], ext: [396, 348], tx: 248, ty: [284, 316, 348, 380], det: 256, holes: [140, 215, 290], sx: 330 }
  const I = P ? { x0: 24, x1: 516, y0: 398, y1: 612, py: 434, hx: [110, 330], cab: [58, 158, 478, 578], det: 226, tx: 214, ty: [492, 522], bx: [166, 390], floor: 610 }
    : { x0: 540, x1: 920, y0: 90, y1: 430, py: 138, hx: [620, 800], cab: [566, 676, 220, 360], det: 712, tx: 712, ty: [252, 284], bx: [650, 786], floor: 428 }
  const away = pp(A, 'boxes4', 1, 0.1, ease)
  // which one?
  const qO = pp(A, 'which5', 0.4, 0.2)
  const q1 = P ? [24, 76, 516, 316] : [60, 90, 460, 410], q2 = P ? [24, 336, 516, 576] : [500, 90, 900, 410]
  const mid = q => (q[0] + q[2]) / 2
  const mdf = pp(A, 'either5', 0.3)
  return (
    <g>
      {gasO > 0.001 && (
        <g opacity={gasO} transform={`translate(${dx.toFixed(2)} 0)`}>
          <RoomShell x0={X0} x1={X1} y0={Y0} y1={Y1} solid={pp(A, 'sealed2', 0.8, 0, lin)} hi={glowOn(A, 'sealed2', 1.2) * 0.8}>
            <RoomRack x0={rack[0]} x1={rack[1]} y0={ry0} y1={Y1 - 3} dark={lightsOff} upsDark={lightsOff} t={t} reduced={R} />
            <Door x0={door[0]} x1={door[1]} y0={dy0} y1={Y1 - 1} open={dOpen} />
            {[8, 3.4].map((sw, i) => <path key={i} d={`M ${cyl[0]} ${cyY - 46} L ${cyl[0]} ${Y0 + 14} L ${noz[0]} ${Y0 + 14} L ${noz[0]} ${Y0 + 20} M ${cyl[1]} ${cyY - 46} L ${cyl[1]} ${Y0 + 14}`} fill="none" stroke={i ? BG : PRI} strokeWidth={sw} strokeLinejoin="round" />)}
            <path d={`M ${noz[0] - 8} ${noz[1] - 2} L ${noz[0] + 8} ${noz[1] - 2} L ${noz[0] + 14} ${noz[1] + 11} L ${noz[0] - 14} ${noz[1] + 11} Z`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" data-obj="nozzle" />
            {flameO > 0.001 && <Flame x={rack[1] - 18} y={ry0 + 30} s={P ? 1.35 : 1.6} k={flameO} t={t} reduced={R} />}
            <g opacity={hzO}><Haze x0={X0 + 6} y0={Y0 + 30} x1={X1 - 6} y1={Y1 - 6} from={noz} k={hz} t={t} n={P ? 34 : 42} reduced={R} c={PRI} o={0.6} /></g>
            {[0, 1].map(i => <Cylinder key={i} x={cyl[i] - 34 * out * (co2 > 0.01 ? 0 : 1)} y={cyY} s={0.96} o={out > 0.001 ? Math.max(1 - out * 1.2, co2) : 1} family={i ? 'inert' : 'chemical'} famK={pp(A, i ? 'inert1' : 'chemical1', 0.3) * (1 - pp(A, 'wrong3', 0.3))} hi={Math.max(glowOn(A, 'families1', 1.6), glowOn(A, i ? 'inert1' : 'chemical1', 2), glowOn(A, i ? 'lower1' : 'soak1', 1.6), glowOn(A, 'cleanagent0', 2), glowOn(A, 'halon3', 1.6), glowOn(A, 'dioxide3', 1.6))} />)}
          </RoomShell>
          <OnPill x={X0 + 100} y={P ? 132 : 164} text="clean agent" anchor="start" p={tpc(A, 'cleanagent0', 'clean agent')} o={pp(A, 'cleanagent0', 0.2) * (1 - pp(A, 'residue0', 0.4))} s={s} w={800} />
          {cylTag && <Pill x={(cyl[0] + cyl[1]) / 2 + (P ? 0 : 2)} y={P ? 176 : 232} text={cylTag[0]} o={cylTag[1]} s={s} anchor="middle" xMark={cylTag[0] === 'Halon' ? 1 : harm} />}
          {gap > 0.001 && (
            <g opacity={gap}>
              <rect x={gx[0]} y={Y0 - 5} width={gx[1] - gx[0]} height="10" fill={BG} />{gx.map(x => <line key={x} x1={x} y1={Y0 - 9} x2={x} y2={Y0 + 9} stroke={WARN} strokeWidth="4" strokeLinecap="round" />)}
              {Array.from({ length: 4 }, (_, i) => { const q = R ? 0.5 : frac(t * 0.6 + i / 4); return <path key={i} d={`M ${gx[0] + 4 + (i % 2) * 24} ${Y0 + 18 - 46 * q} q 7 -7 14 0 t 14 0`} fill="none" stroke={WARN} strokeWidth="3" strokeLinecap="round" opacity={Math.sin(Math.PI * q)} /> })}
            </g>
          )}
          <Bell x={X0 + 352} y={Y0 + 38} s={0.85} o={io(A, 'alarm2', 'wrong3', 0.25)} t={t} ring={glowOn(A, 'alarm2', 2.6)} />
          <CountRing x={noz[0]} y={Y0 + 58} k={pp(A, 'release2', 1.2, 0, lin)} o={pp(A, 'release2', 0.2) * (1 - pp(A, 'release2', 0.3, 1.25))} />
          {perO > 0.001 && <PersonGlyph x={perX} y={perY} s={perS} o={perO} dashed={harm > 0.5} />}
          <Extinguisher x={X0 + 354} y={Y1 - 40} s={0.8} o={b === 3 ? pp(A, 'handheld3', 0.3) * (1 - harm) : 0} />
          <OkDot x={X0 + 382} y={Y1 - 82} r={12} o={b === 3 ? pp(A, 'handheld3', 0.3, 0.2) * (1 - harm) : 0} />
          <XBadge x={perX + 26} y={perY - 30} s={0.9} tone="neutral" o={harm * perO} />
          <OnPill x={X1 - 14} y={P ? 154 : 190} text="CO₂: too much to breathe" s={s} w={800} anchor="end" o={harm * (1 - pp(A, 'kept3', 0.12))} />
          <OnPill x={X1 - 14} y={dy0 - 12} text="✓ can still get out" s={s} w={800} anchor="end" o={pp(A, 'people1', 0.3, 0.6) * (1 - pp(A, 'conditions2', 0.3))} />
          {o2O > 0.001 && <g opacity={o2O} data-obj="oxygen bar"><rect x={ox} y={oy0} width="18" height={oy1 - oy0} rx="5" fill={BG} stroke={PRI} strokeWidth="2.4" /><rect x={ox + 3} y={mix(oy1 - 3, oy0 + 3, o2)} width="12" height={(oy1 - oy0 - 6) * o2} rx="3" fill={OK} /><OnPill x={ox + 9} y={oy0 - 10} text="O₂" s={s} w={800} /></g>}
          {ozK > 0.001 && <path d={`M ${X0 + 60} ${Y0 - 12} Q ${(X0 + X1) / 2} ${Y0 - 62} ${X1 - 60} ${Y0 - 12}`} fill="none" stroke={PRI} strokeWidth="4" strokeLinecap="round" strokeDasharray={broken > 0.01 ? `${mix(40, 8, broken).toFixed(1)} ${mix(2, 26, broken).toFixed(1)}` : undefined} opacity={ozK * mix(1, 0.55, broken)} />}
        </g>
      )}
      {['no water', 'no residue'].map((l, i) => <Pill key={l} x={P ? (i ? 290 : 60) : 640} y={P ? 378 : 224 + i * 56} text={l} anchor="start" check={1} o={pp(A, 'residue0', 0.35, 0.25 + i * 0.45) * (1 - pp(A, 'families1', 0.3))} s={s} />)}
      {fam > 0.001 && (
        <g opacity={fam}>
          {[[c1, 'chemical1', 'Chemical', [['soaks up the heat', 'soak1', 0], ['FM-200', 'fm2001', 0], ['FK-5-1-12 (Novec 1230)', 'fk51121', 0]], 'heat', 'soak1'],
            [c2, 'inert1', 'Inert gas', [['lowers the oxygen', 'lower1', 0], ['nitrogen + argon', 'nitrogen1', 0], ["doesn't burn or react", 'inert1', 1]], 'oxygen', 'lower1']].map(([c, k, name, lines, side, act], i) => {
            const ly = j => c[1] + (P ? 27 : 33) + j * (P ? 25 : 30)
            return (
              <TextCard key={k} box={c} k={1} o={pp(A, k, 0.3)} hi={glowOn(A, k, 1.4)}>
                <Cylinder x={c[0] + 26} y={ly(0) - 10} s={0.27} family={i ? 'inert' : 'chemical'} famK={1} />
                {line(name, c[0] + 44, ly(0), k, { w: 900, s: s + 1 })}
                {lines.map(([l, q, d], j) => line(l, c[0] + 20, ly(j + 1), tpc(A, q, l, d), j ? {} : { w: 800, hi: glowOn(A, q, 1.4) }))}
                <MiniTri x={c[2] - (P ? 72 : 54)} y={c[1] + (P ? 64 : 58)} S={P ? 78 : 66} side={side} k={pp(A, act, 1, 0.5)} t={t + i} reduced={R} />
              </TextCard>
            )
          })}
          <Pill x={(c1[0] + c1[2]) / 2} y={c2[3] + (P ? 36 : 32)} text="recognize the names" anchor="middle" o={rec} s={s} hi={glowOn(A, 'names1', 1.4) * 0.7} />
        </g>
      )}
      {slO > 0.001 && [['sealed room', 'sealed2'], ['alarm, then gas', 'alarm2']].map(([l, k], i) => (
        <TextCard key={k} box={sl[i]} k={pp(A, k, 0.2)} o={slO} hi={glowOn(A, k, 1.4)}>
          <Badge n={i + 1} x={sl[i][0] + 34} y={(sl[i][1] + sl[i][3]) / 2} on={0} s={s} />
          {faint(l, sl[i][0] + 64, (sl[i][1] + sl[i][3]) / 2 + 7, k)}
          {line(l, sl[i][0] + 64, (sl[i][1] + sl[i][3]) / 2 + 7, k, { w: 800 })}
        </TextCard>
      ))}
      {wrO > 0.001 && (
        <g opacity={wrO}>
          <Pill x={(sl[0][0] + sl[0][2]) / 2} y={P ? 360 : 116} text="wrong for flooding a room" anchor="middle" s={s} hi={glowOn(A, 'wrong3', 1.4) * 0.7} />
          <TextCard box={h1} k={1} o={pp(A, 'halon3', 0.3)} hi={glowOn(A, 'ozone3', 1.4)}>{line('Halon: ozone, not made', h1[0] + 20, (h1[1] + h1[3]) / 2 + 7, (pp(A, 'halon3', 0.25, 0, lin) * 6 + pp(A, 'ozone3', 0.7, 0, lin) * 16) / 22, { w: 800 })}</TextCard>
          <TextCard box={h2} k={1} o={pp(A, 'handheld3', 0.3)} hi={glowOn(A, 'kept3', 1.4)}>
            {line('CO₂ handheld: fine ✓', h2[0] + 20, h2[1] + (P ? 34 : 38), 'handheld3', { w: 800 })}
            {line('flooding: unoccupied only', h2[0] + 20, h2[1] + (P ? 63 : 70), pp(A, 'kept3', 0.15), { w: 800 })}
          </TextCard>
        </g>
      )}
      {hqO > 0.001 && (
        <g opacity={hqO}>
          <Txt x={M.x0 + 4} y={M.y0 - 12} s={s + 2} w={900} anchor="start">MDF</Txt>
          <RoomShell {...M}>
            <RoomPipe x0={M.x0} x1={M.x1 - 40} py={M.py} hx={M.hx} valve={0} o={pp(A, 'preaction4', 0.35)} full={glowOn(A, 'preaction4', 1.4)} badges={pp(A, 'preaction4', 0.3, 0.3)} det={M.det} s={s} t={t} reduced={R} />
            <CeilDetector x={M.det - 36} y={M.y0 + 1} o={pp(A, 'preaction4', 0.35)} />
            <RoomRack x0={M.rack[0]} x1={M.rack[1]} y0={M.rack[2]} y1={M.y1 - 3} t={t} reduced={R} />
            <SamplePipes box={M.box} y={M.samp} x1={M.sx} holes={M.holes} boxO={pp(A, 'aspirating4', 0.3)} p={pp(A, 'aspirating4', 0.7)} air={pp(A, 'aspirating4', 0.4, 0.5)} ring={glowOn(A, 'aspirating4', 1.4)} t={t} reduced={R} />
            <Door x0={M.door[0]} x1={M.door[1]} y0={M.door[2]} y1={M.y1 - 1} />
            <Extinguisher x={M.ext[0]} y={M.ext[1]} s={0.85} label="C" fs={s} o={pp(A, 'class4', 0.3)} hi={glowOn(A, 'class4', 1.4)} />
            <Epo x={M.epo[0]} y={M.epo[1]} o={pp(A, 'epo4', 0.3)} hi={glowOn(A, 'epo4', 1.4)} />
          </RoomShell>
          {[['pre-action', 'preaction4'], ['aspirating', 'aspirating4'], ['Class C', 'class4'], ['EPO', 'epo4']].map(([l, k], i) => <TLine key={k} x={M.tx} y={M.ty[i]} text={l} p={tpc(A, k, l)} s={s} w={800} hi={glowOn(A, k, 1.2)} />)}
          <Txt x={I.x0 + 4} y={I.y0 - 10} s={s + 2} w={900} anchor="start">IDF-2</Txt>
          <RoomShell {...I}>
            <RoomPipe x0={I.x0} x1={I.x1 - 30} py={I.py} hx={I.hx} fill={pp(A, 'wet4', 0.8, 0.1, lin)} o={pp(A, 'wet4', 0.3)} full={glowOn(A, 'wet4', 1.6)} s={s} t={t} reduced={R} />
            <RoomRack x0={I.cab[0]} x1={I.cab[1]} y0={I.cab[2]} y1={I.cab[3]} kind="cabinet" t={t} reduced={R} />
            <CeilDetector x={I.det} y={I.y0 + 1} o={pp(A, 'smoke4', 0.3)} hi={glowOn(A, 'smoke4', 1.4)} />
            {[0, 1].map(i => <Carton key={i} x={mix(I.bx[0], I.bx[1], clamp(away * 1.15 - i * 0.15)) + i * 60} y={I.floor} w={i ? 50 : 56} h={i ? 38 : 48} warn={pp(A, 'fuel4', 0.1)} />)}
          </RoomShell>
          {[['wet pipe', 'wet4'], ['smoke detector', 'smoke4']].map(([l, k], i) => <TLine key={k} x={I.tx} y={I.ty[i]} text={l} p={tpc(A, k, l)} s={s} w={800} hi={glowOn(A, k, 1.2)} />)}
          <Txt x={I.bx[1] + 55} y={I.floor - 60} s={s + 1} w={900} o={pp(A, 'fuel4', 0.12)}>fuel</Txt>
        </g>
      )}
      {qO > 0.001 && (
        <g opacity={qO}>
          <TextCard box={q1} k={pp(A, 'no5', 0.2)} hi={Math.max(glowOn(A, 'no5', 1.4), glowOn(A, 'clean5', 1.2), glowOn(A, 'clean6', 2))}>
            <TLine x={mid(q1)} y={q1[1] + (P ? 48 : 66)} text="no water at all" p={tpc(A, 'no5', 'no water at all')} s={s + 1} w={800} anchor="middle" halo={false} />
            <line x1={q1[0] + 30} y1={q1[1] + (P ? 84 : 116)} x2={q1[2] - 30} y2={q1[1] + (P ? 84 : 116)} stroke={SEC} strokeWidth="2" strokeDasharray="6 6" />
            <g opacity={mix(0.35, 1, pp(A, 'clean5', 0.35))}><Cylinder x={mid(q1)} y={q1[1] + (P ? 142 : 180)} s={P ? 0.95 : 1.05} /></g>
            {faint('clean agent', mid(q1), q1[1] + (P ? 216 : 262), 'clean5', { s: s + 3, w: 900, anchor: 'middle' })}
            <TLine x={mid(q1)} y={q1[1] + (P ? 216 : 262)} text="clean agent" p={tpc(A, 'clean5', 'clean agent')} s={s + 3} w={900} anchor="middle" halo={false} />
            <Pill x={P ? q1[2] - 24 : mid(q1)} y={P ? q1[1] + 142 : q1[3] - 26} text="✓ MDF" anchor={P ? 'end' : 'middle'} o={mdf} s={s} tone="ok" />
          </TextCard>
          <TextCard box={q2} k={pp(A, 'sprinklers5', 0.2)} hi={Math.max(glowOn(A, 'sprinklers5', 1.4), glowOn(A, 'preaction5', 1.2), glowOn(A, 'triggers6', 2.4))}>
            <TLine x={mid(q2)} y={q2[1] + (P ? 34 : 50)} text="sprinklers required" p={tpc(A, 'sprinklers5', 'sprinklers required')} s={s + 1} w={800} anchor="middle" halo={false} />
            <TLine x={mid(q2)} y={q2[1] + (P ? 63 : 84)} text="accidental release unlikely" p={tpc(A, 'accident5', 'accidental release unlikely')} s={s + 1} w={800} anchor="middle" halo={false} />
            <line x1={q2[0] + 30} y1={q2[1] + (P ? 84 : 116)} x2={q2[2] - 30} y2={q2[1] + (P ? 84 : 116)} stroke={SEC} strokeWidth="2" strokeDasharray="6 6" />
            <g opacity={mix(0.35, 1, pp(A, 'preaction5', 0.35))}><TwoTriggers x={mid(q2)} y={q2[1] + (P ? 142 : 180)} s={s} /></g>
            {faint('pre-action', mid(q2), q2[1] + (P ? 216 : 262), 'preaction5', { s: s + 3, w: 900, anchor: 'middle' })}
            <TLine x={mid(q2)} y={q2[1] + (P ? 216 : 262)} text="pre-action" p={tpc(A, 'preaction5', 'pre-action')} s={s + 3} w={900} anchor="middle" halo={false} />
            <Pill x={P ? q2[2] - 24 : mid(q2)} y={P ? q2[1] + 142 : q2[3] - 26} text="✓ MDF" anchor={P ? 'end' : 'middle'} o={mdf} s={s} tone="ok" />
          </TextCard>
          <LabStrip P={P} x={P ? 24 : 210} w={P ? 492 : 540} y={P ? 598 : 436} h={P ? 46 : 54} lab={37} text="fire plan for both closets" o={pp(A, 'thirtyseven5', 0.3)} p={tpc(A, 'thirtyseven5', 'Lab 37 · fire plan for both closets')} hi={glowOn(A, 'thirtyseven5', 1.6)} />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// lookalikes — power-lookalikes
// ====================================================================================================================
const PAIRS = [
  { a: ['UPS', 'ups0'], b: ['PDU', 'pdu0'], subs: [['keeps power on', 'keeps0'], ['shares it out', 'shares0']] },
  { a: ['VA', 'va0'], b: ['watts', 'watts0'], sub: [['size it by the watts', 'size0', 1]] },
  { a: ['line-interactive', 'lineinteractive1'], b: ['online', 'online1'], subs: [['a very small gap', 'switches1'], ['never has a gap', 'always1']] },
  { a: ['dry pipe', 'dry1'], b: ['pre-action', 'preaction1'], subs: [['against freezing', 'freezing1'], ['against accidents', 'accidents1', 1]] },
  { a: ['shared load', 'sharing2'], b: ['A and B feeds', 'feeds2'], sub: [['can one circuit carry it all?', 'ask2']] },
  { a: ['too dry', 'low2'], b: ['too damp', 'high2', 1], subs: [['static (ESD)', 'static2'], ['condensation', 'high2', 1]] },
]
// the half pictures, each drawn around (0, 0) in about 110 × 48
function PairPic({ A, i, half, t, s }) {
  const R = A.reduced, st = { fill: 'none', stroke: PRI, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const loop = v => (R ? 0.5 : frac(t * v))
  if (i === 0) return half ? <g transform="scale(1.5)"><Glyph kind="pdu24" c={PRI} /></g> : <g transform="scale(1.45)"><Glyph kind="ups24" c={PRI} /></g>
  if (i === 1) {
    return (
      <g>
        <rect x="-52" y="-12" width="78" height="24" fill={tint(OK, 55)} />
        {!half && <g stroke={SEC} strokeWidth="2">{[0, 1, 2].map(k => <line key={k} x1={29 + k * 8} y1="10" x2={35 + k * 8} y2="-10" />)}</g>}
        <rect x="-52" y="-12" width="104" height="24" rx="3" {...st} strokeDasharray={half ? '5 5' : undefined} stroke={half ? SEC : PRI} />
        {half && <rect x="-52" y="-12" width="78" height="24" rx="3" {...st} />}
      </g>
    )
  }
  if (i === 2) {
    if (!half) {
      const k = pp(A, 'switches1', 0.45, 0, ease)
      return (
        <g>
          <path d="M -54 -14 L 6 -14 M -30 14 L 6 14 M 34 0 L 54 0" {...st} />
          <path d={`M 34 0 L 10 ${mix(-13, 13, k).toFixed(1)}`} {...st} strokeWidth="3.6" stroke={WARN} />
          {[-14, 14].map(y => <circle key={y} cx="6" cy={y} r="4" fill={SURF} stroke={PRI} strokeWidth="2.2" />)}<circle cx="34" cy="0" r="4" fill={PRI} />
          <g transform="translate(-42 14) scale(0.62)"><StoryGlyph kind="battery" c={PRI} /></g>
        </g>
      )
    }
    const run = pp(A, 'always1', 0.4)
    return (
      <g>
        <path d="M -54 0 L 54 0" {...st} />
        {run > 0.001 && [0, 1, 2, 3].map(k => { const q = frac(loop(0.45) + k / 4); return <circle key={k} cx={mix(-52, 52, q)} cy="0" r="4.6" fill={OK} opacity={run * clamp(Math.min(q, 1 - q) * 9)} /> })}
        <rect x="-17" y="-16" width="34" height="32" rx="5" fill={SURF} stroke={PRI} strokeWidth="2.6" /><path d="M -10 0 Q -5 -10 0 0 T 10 0" {...st} />
      </g>
    )
  }
  if (i === 3) {
    if (!half) return <g><rect x="-54" y="-7" width="62" height="14" fill={BG} stroke={PRI} strokeWidth="2.6" />{[-44, -32, -21, -8, 0].map((x, k) => <circle key={x} cx={x} cy={k % 2 ? 2.4 : -2.4} r="1.8" fill={SEC} />)}<Flake x={36} y={0} s={1.2} /></g>
    return <g><Badge n="1" x={-26} y={0} s={s} /><Txt x={0} y={7} s={s} w={900}>+</Txt><Badge n="2" x={26} y={0} s={s} /></g>
  }
  if (i === 4) {
    const k = pp(A, 'alone2', 0.9, 0.15, ease)
    if (!half) {
      const v = [0.5 * (1 - k), 0.5 + 0.5 * k]
      return <g>{[-13, 13].map((y, j) => <g key={y}><rect x="-48" y={y - 8} width={96 * v[j]} height="16" fill={v[j] > 0.8 ? tint(WARN, 60) : tint(OK, 55)} /><rect x="-48" y={y - 8} width="96" height="16" rx="3" {...st} /><line x1={-48 + 96 * 0.8} y1={y - 8} x2={-48 + 96 * 0.8} y2={y + 8} stroke={PRI} strokeWidth="2" strokeDasharray="3 3" /></g>)}</g>
    }
    return (
      <g>
        {[-13, 13].map((y, j) => (
          <g key={y}>
            <path d={`M -54 ${y} L 14 ${y}`} {...st} stroke={j ? PRI : SEC} strokeDasharray={!j && k > 0.3 ? '5 6' : undefined} />
            {[0, 1, 2].map(m => { const q = frac(loop(0.55) + m / 3); return <circle key={m} cx={mix(-50, 12, q)} cy={y} r="4" fill={OK} opacity={(j ? 1 : 1 - k) * clamp(Math.min(q, 1 - q) * 8)} /> })}
          </g>
        ))}
        <rect x="16" y="-23" width="36" height="46" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.6" />{[-11, 0, 11].map(y => <g key={y}><line x1="23" y1={y} x2="36" y2={y} stroke={SEC} strokeWidth="2.4" strokeLinecap="round" /><circle cx="44" cy={y} r="2.6" fill={OK} /></g>)}
      </g>
    )
  }
  if (!half) return <g><g transform="translate(-34 0) scale(0.95)"><ShopGlyph kind="hand" x={0} y={0} s={1.2} /></g><Module x={38} y={0} w={30} h={46} /><g transform="translate(-9 -5) scale(0.62)"><Spark a={[0, 0]} b={[46, 0]} k={pp(A, 'low2', 0.2, 0.15)} o={R ? 1 : 0.8 + 0.2 * Math.sin(t * 7)} /></g></g>
  return <g>{[[-28, -8, 0.8], [0, 6, 1], [27, -6, 0.85]].map(([x, y, q]) => <Drop key={x} x={x} y={y} s={q} />)}</g>
}
function PowerLookalikes({ A, P }) {
  const t = A.t, s = fsOf(P), W = P ? 492 : 420, H = P ? 176 : 128
  const turn = P ? pp(A, 'dry1', 0.35, 0, ease) : 0
  const pos = i => (P ? [24, 86 + (i % 3) * 186] : [50 + (i % 2) * 440, 100 + Math.floor(i / 2) * 138])
  const hx = P ? [123, 369] : [105, 315], py = P ? 92 : 68, sy = P ? 162 : 114
  return (
    <g>
      <Txt x={P ? 24 : 50} y={P ? 62 : 72} s={s + 5} w={900} anchor="start">Look-alikes</Txt>
      {P && [0, 1].map(i => <circle key={i} cx={488 + i * 20} cy={55} r="5.5" fill={(turn > 0.5) === (i === 1) ? PRI : 'none'} stroke={i ? SEC : SEC} strokeWidth="2" />)}
      {PAIRS.map((c, i) => {
        const o = P ? (i < 3 ? 1 - turn : turn) : 1
        if (!(o > 0.001)) return null
        const [x, y] = pos(i), dx = P ? (i < 3 ? -40 * turn : 40 * (1 - turn)) : 0
        const halves = [c.a, c.b].map(([, k, whole]) => pp(A, k, whole ? 0.2 : 0.35))
        const later = Math.max(...PAIRS.slice(i + 1).map(n => pp(A, n.a[1], 0.4)), 0)
        const hot = Math.max(...[c.a[1], c.b[1], ...(c.sub || c.subs).map(q => q[1])].map(k => glowOn(A, k, 1.1)))
        return (
          <g key={i} opacity={o * mix(1, 0.62, later)} transform={dx ? `translate(${dx.toFixed(1)} 0)` : undefined}>
            <TextCard box={[x, y, x + W, y + H]} k={halves[0]} hi={hot}>
              <line x1={x + W / 2} y1={y + 14} x2={x + W / 2} y2={c.subs ? y + H - 14 : sy + y - 24} stroke={SEC} strokeWidth="2" strokeDasharray="5 6" />
              {[c.a, c.b].map(([name, k, whole], j) => (
                <g key={k}>
                  <Txt x={x + hx[j]} y={y + 29} s={s} w={900} o={0.35 * (1 - pp(A, k, 0.2))}>{name}</Txt>
                  <TLine x={x + hx[j]} y={y + 29} text={name} p={whole ? pp(A, k, 0.2) : tpc(A, k, name, 0, 30)} s={s} w={900} anchor="middle" halo={false} />
                  {halves[j] > 0.001 && <g opacity={halves[j]} transform={`translate(${x + hx[j]} ${y + py}) scale(${P ? 1.4 : 1})`}><PairPic A={A} i={i} half={j} t={t} s={P ? 19 : s} /></g>}
                </g>
              ))}
              {c.sub && <TLine x={x + W / 2} y={y + sy} text={c.sub[0][0]} p={c.sub[0][2] ? pp(A, c.sub[0][1], 0.15) : tpc(A, c.sub[0][1], c.sub[0][0])} s={s} w={800} anchor="middle" halo={false} />}
              {c.subs && c.subs.map(([text, k, whole], j) => <TLine key={text} x={x + hx[j]} y={y + sy} text={text} p={whole ? pp(A, k, 0.15) : tpc(A, k, text)} s={s} w={800} anchor="middle" halo={false} />)}
            </TextCard>
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// final — walk-room
// ====================================================================================================================
// the eight stops: [name, cue of the name, line, cue of the line, drawn whole]
const STOPS = [
  ['Location', 'location0', '≤ 90 m of cable', 'ninety0'], ['Rack', 'rack0', 'U + growth', 'grow0'], ['Airflow', 'airflow0', 'in: cold side', 'cold0', 1], ['Cabling', 'cabling1', 'patch panels', 'cabling1'],
  ['Locks', 'locks1', 'room + cabinet', 'cabinet1'], ['Power', 'power1', 'UPS · ≤ 80%', 'eighty1'], ['Environment', 'environment1', '18–27 °C · 40–60%', 'degrees1'], ['Fire', 'fire1', ['pre-action or', 'clean agent'], 'clean1', 1],
]
// a stop's picture around (0, 0), about 44 high
function StopPic({ i, t, reduced }) {
  const st = { fill: 'none', stroke: PRI, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (i === 0) return <g {...st}><path d="M -34 -20 L 34 -20 L 34 20 L -34 20 Z M -4 -20 L -4 -4 M -4 8 L -4 20 M 12 -20 L 12 -2 L 34 -2" /><path d="M -22 8 L 22 8" stroke={WARN} strokeDasharray="5 5" /><circle cx="-22" cy="8" r="4" fill={PRI} /><circle cx="22" cy="8" r="4" fill={PRI} /></g>
  if (i === 1) return <g transform="scale(1.35)"><Glyph kind="rack" c={PRI} /></g>
  if (i === 2) return <g><rect x="-13" y="-21" width="26" height="42" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.6" />{[-10, 0, 10].map(y => <line key={y} x1="-6" y1={y} x2="6" y2={y} stroke={SEC} strokeWidth="2.4" strokeLinecap="round" />)}<AirStream pts={[[-62, 0], [-15, 0]]} t={t} reduced={reduced} s={0.9} /><AirStream pts={[[17, 0], [66, 0]]} wavy t={t} reduced={reduced} s={0.75} /></g>
  if (i === 3) return <g><rect x="-46" y="-13" width="92" height="26" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.6" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-40 + k * 13.6} y="-5" width="9" height="10" rx="1.5" fill="none" stroke={SEC} strokeWidth="2" />)}</g>
  if (i === 4) return <StoryGlyph kind="padlock" s={1.7} x={0} y={2} />
  return <g transform="scale(1.25)"><Glyph kind={['ups24', 'thermo24', 'fire24'][i - 5]} c={PRI} /></g>
}
// b0–b1: the eight stops in two groups, five from last class and three from today. Desktop = a row per group, phone = a list
function WalkTiles({ A, P, o, t }) {
  if (!(o > 0.001)) return null
  const s = fsOf(P), ordS = since(A, 'order0'), H = P ? 58 : 156
  const place = i => (P ? [24, (i < 5 ? 58 : 94) + i * 64, 492] : i < 5 ? [40 + i * 178, 90, 168] : [40 + (i - 5) * 297, 304, 286])
  const heads = [['last class', 'lastclass0', P ? [24, 48] : [42, 76]], ['today', 'today1', P ? [24, 404] : [42, 290]]]
  return (
    <g opacity={o}>
      {heads.map(([name, k, [x, y]]) => (
        <g key={name}>
          <Txt x={x} y={y} s={s + 1} w={900} anchor="start" fill={SEC} o={0.35 * (1 - pp(A, k, 0.25))}>{name}</Txt>
          <TLine x={x} y={y} text={name} p={pp(A, k, 0.25)} s={s + 1} w={900} halo={false} />
        </g>
      ))}
      {[[0, 4, 'lastclass0', 1.1], [5, 7, 'today1', 0.6]].map(([a, b, k, hold]) => { const p0 = place(a), p1 = place(b); const g = glowOn(A, k, hold); return g > 0.001 && <rect key={k} x={p0[0] - 6} y={p0[1] - 5} width={p1[0] + p1[2] - p0[0] + 12} height={p1[1] + H - p0[1] + 11} rx="15" fill={tint(WARN, 10)} stroke={WARN} strokeWidth="2.6" opacity={g} /> })}
      {STOPS.map(([name, k, line, lk, whole], i) => {
        const [x, y, W] = place(i)
        const num = mix(0.35, 1, pp(A, 'order0', 0.2, i * 0.1)), lit = pp(A, k, 0.3), full = Array.isArray(line) ? line : [line], ls = P ? full : [full.join(' ')]
        const wave = Number.isFinite(ordS) && ordS >= 0 ? clamp(1 - Math.abs(ordS - 0.15 - i * 0.1) / 0.35) : 0
        return (
          <TextCard key={name} box={[x, y, x + W, y + H]} k={lit} hi={Math.max(wave * (A.reduced ? 0 : 1), glowOn(A, k, 1.4), glowOn(A, lk, 1.2))}>
            <Txt x={x + 14} y={y + (P ? 36 : 29)} s={s} w={900} anchor="start" fill={lit > 0.5 ? PRI : SEC} o={num}>{i + 1}</Txt>
            <Txt x={x + 34} y={y + (P ? 36 : 29)} s={s} w={900} anchor="start" o={0.35 * (1 - pp(A, k, 0.2))}>{name}</Txt>
            <TLine x={x + 34} y={y + (P ? 36 : 29)} text={name} p={tpc(A, k, name)} s={s} w={900} halo={false} />
            {lit > 0.001 && <g opacity={lit} transform={P ? `translate(${x + 232} ${y + H / 2}) scale(0.8)` : `translate(${x + W / 2} ${y + 84})`}><StopPic i={i} t={t} reduced={A.reduced} /></g>}
            {ls.map((l, j) => <TLine key={l} x={P ? x + W - 14 : x + W / 2} y={P ? y + 36 + (j - (ls.length - 1) / 2) * 24 : y + H - 16} text={l} p={whole ? pp(A, lk, 0.2) : tpc(A, lk, l, lk === k ? 0.4 : 0)} s={s} w={700} anchor={P ? 'end' : 'middle'} halo={false} />)}
          </TextCard>
        )
      })}
    </g>
  )
}
// b2's strip of the eight stops, five and three: state per stop { lit (amber 0..1), ok 0..1, skip 0..1 (passed over: nothing said) }
function StopStrip({ P, o, state, s, skipped = 0 }) {
  if (!(o > 0.001)) return null
  const chip = (i, x, y, w, h) => {
    const q = state[i] || {}, lit = dflt(q.lit, 0), skip = dflt(q.skip, 0)
    return (
      <g key={i} data-obj="stop">
        <Glow x={x} y={y} w={w} h={h} k={Math.max(lit * (1 - dflt(q.ok, 0)), dflt(q.pass, 0))} rx={9} />
        <rect x={x} y={y} width={w} height={h} rx="9" fill={lit > 0.5 && !(q.ok > 0.5) ? tint(WARN, 24) : SURF} stroke={q.ok > 0.5 ? OK : lit > 0.5 ? WARN : SEC} strokeWidth="2.4" />
        <g opacity={1 - 0.45 * skip}>
          <Txt x={P ? x + 9 : x + w / 2} y={y + h / 2 + 7} s={s} w={900} anchor={P ? 'start' : 'middle'}>{P ? i + 1 : `${i + 1} ${STOPS[i][0]}`}</Txt>
          {P && <g transform={`translate(${x + w - 38} ${y + h / 2}) scale(${i === 2 || i === 3 ? 0.46 : 0.6})`}><StopPic i={i} t={0} reduced /></g>}
        </g>
        {skip > 0.001 && <g opacity={skip}><circle cx={x + w - 9} cy={y + 2} r="9" fill={SURF} stroke={SEC} strokeWidth="2.2" /><line x1={x + w - 13.5} y1={y + 2} x2={x + w - 4.5} y2={y + 2} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" /></g>}
        <OkDot x={x + w - 4} y={y + 2} r={11} o={dflt(q.ok, 0)} />
      </g>
    )
  }
  const head = (text, x, y) => <Txt x={x} y={y} s={s} w={800} anchor="start" fill={SEC}>{text}</Txt>
  if (P) {
    const on = state.findIndex(q => q && q.lit > 0.5 && !(q.gone > 0.5))
    return (
      <g opacity={o}>
        {head('last class', 24, 46)}{head('today', 24, 132)}
        <Txt x={516} y={46} s={s} w={800} anchor="end" o={on < 0 ? skipped : 0}>1–4: not mentioned</Txt>
        {STOPS.map((_, i) => chip(i, 24 + (i < 5 ? i : i - 5) * 100, i < 5 ? 58 : 144, 92, 42))}
        {on >= 0 && <Txt x={on < 5 ? 516 : 330} y={on < 5 ? 47 : 172} s={on < 5 ? s : s + 1} w={900} anchor={on < 5 ? 'end' : 'start'}>{`${on + 1} ${STOPS[on][0]}`}</Txt>}
      </g>
    )
  }
  const ws = STOPS.map((q, i) => bw(`${i + 1} ${q[0]}`, s, 800) + 26), at = (from, i) => 178 + ws.slice(from, i).reduce((a, b) => a + b + 14, 0)
  return (
    <g opacity={o}>
      {head('last class', 62, 57)}{head('today', 62, 109)}
      {ws.map((w, i) => chip(i, at(i < 5 ? 0 : 5, i), i < 5 ? 32 : 84, w, 36))}
      <Txt x={at(5, 8) + 16} y={109} s={s} w={800} anchor="start" o={skipped}>1–4: not mentioned</Txt>
    </g>
  )
}
// b2's shared storeroom: an open rack, a switch, boxes; then the three fixes
function StoreRoom({ A, P, o, t }) {
  if (!(o > 0.001)) return null
  const R = A.reduced, s = fsOf(P)
  const G = P ? { x0: 24, x1: 516, y0: 214, y1: 596, rk: [206, 334, 300], cab: [194, 346, 288], sw: 346, bl: [58, 118], br: [356, 416], rd: 118, fan: [76, 262], door: [462, 504, 440], nm: [270, 246] }
    : { x0: 140, x1: 820, y0: 150, y1: 444, rk: [410, 550, 216], cab: [398, 562, 204], sw: 264, bl: [236, 312], br: [572, 634], rd: 312, fan: [200, 204], door: [752, 802, 290], nm: [690, 184] }
  const cabK = pp(A, 'cabinet2', 0.8, 0, ease), vent = pp(A, 'ventilation2', 0.35), cool = pp(A, 'ventilation2', 1.1, 0.35, ease), perf = pp(A, 'perforated2', 0.9, 0, lin), out = pp(A, 'out2', 0.45, 0, ease)
  const deg = Math.round(mix(31, 24, cool)), warn = cool < 0.6
  const bx = (x, y, i) => ({ x: x + out * (P ? 150 : 210), y, o: pp(A, 'boxes2', 0.25, i * 0.22) * (1 - pp(A, 'out2', 0.4, 0.1)) })
  const [cx0, cx1, cy0] = G.cab, floor = G.y1 - 2
  const boxes = [[G.bl[0], floor, 0], [G.br[0], floor, 1], [G.br[1], floor, 2], [G.br[0] + 6, floor - 46, 3], [G.bl[0] + (P ? 62 : 62), floor, 4]]
  return (
    <g opacity={o}>
      <RoomShell x0={G.x0} x1={G.x1} y0={G.y0} y1={G.y1}>
        <OnPill x={G.nm[0]} y={G.nm[1]} text="shared storeroom" s={s} w={700} fill={SEC} o={pp(A, 'rack2', 0.3, 0.6)} />
        <Door x0={G.door[0]} x1={G.door[1]} y0={G.door[2]} y1={G.y1 - 1} open={pp(A, 'out2', 0.2)} />
        {boxes.map(([x, y, i]) => { const b = bx(x, y, i); return <Carton key={i} x={b.x} y={b.y} w={P ? 46 : 54} h={P ? 42 : 46} o={b.o} warn={pp(A, 'fire2', 0.15)} /> })}
        <g opacity={pp(A, 'rack2', 0.35)} data-obj="open rack">
          {[G.rk[0], G.rk[1]].map(x => <line key={x} x1={x} y1={G.rk[2]} x2={x} y2={floor} stroke={PRI} strokeWidth="5" strokeLinecap="round" />)}
          <path d={`M ${G.rk[0]} ${G.rk[2]} L ${G.rk[1]} ${G.rk[2]} M ${G.rk[0] - 8} ${floor - 2} L ${G.rk[1] + 8} ${floor - 2}`} stroke={PRI} strokeWidth="4" strokeLinecap="round" />
          <rect x={G.rk[0] + 5} y={G.sw - 16} width={G.rk[1] - G.rk[0] - 10} height="32" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.6" />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={G.rk[0] + 18 + i * 13} y={G.sw - 6} width="8" height="12" rx="1.5" fill={OK} opacity={R ? 0.9 : 0.45 + 0.5 * (Math.sin(t * (2.1 + i * 0.7) + i * 2) > -0.2 ? 1 : 0)} />)}
          <circle cx={G.rk[1] - 18} cy={G.sw} r="3.4" fill={OK} />
        </g>
        <OnPill x={G.br[0] + (P ? 32 : 32)} y={floor - 106} text="fuel" s={s} w={900} o={pp(A, 'fire2', 0.3, 0.2) * (1 - pp(A, 'out2', 0.2))} />
        {cabK > 0.001 && (
          <g data-obj="lockable cabinet">
            <path d={dOf(partialPts([[cx0, floor], [cx0, cy0], [cx1, cy0], [cx1, floor], [cx0, floor]], cabK))} fill="none" stroke={PRI} strokeWidth="4" strokeLinejoin="round" />
            {perf > 0.001 && (() => {
              // the front door in place, full of holes: rows of holes from the top down, clear of the switch and the lock
              const step = 14, nx = Math.floor((cx1 - cx0 - 24) / step), ny = Math.floor((floor - cy0 - 24) / step), mx = (cx0 + cx1) / 2
              return (
                <g fill="none" stroke={PRI}>
                  <rect x={cx0 + 7} y={cy0 + 7} width={cx1 - cx0 - 14} height={floor - cy0 - 12} rx="3" strokeWidth="2.2" opacity={clamp(perf * 4)} />
                  {Array.from({ length: (nx + 1) * (ny + 1) }, (_, n) => {
                    const c = n % (nx + 1), r = Math.floor(n / (nx + 1)), x = mx + (c - nx / 2) * step, y = cy0 + 16 + r * step
                    if (Math.abs(y - G.sw) < 25 || Math.hypot(x - mx, y - G.sw - 74) < 27) return null
                    const k = clamp(perf * (ny + 4) - r)
                    return k > 0.001 ? <circle key={n} cx={x} cy={y} r="3" strokeWidth="1.6" opacity={0.8 * k} /> : null
                  })}
                </g>
              )
            })()}
            <OnPill x={(cx0 + cx1) / 2} y={cy0 - 13} text="perforated door" anchor="middle" s={s} w={800} o={pp(A, 'perforated2', 0.25)} />
            <g opacity={pp(A, 'cabinet2', 0.25, 0.7)} transform={`translate(${(cx0 + cx1) / 2} ${G.sw + 74})`}><circle r="19" fill={SURF} stroke={PRI} strokeWidth="2.4" /><StoryGlyph kind="padlock" s={1} x={0} y={0} /></g>
          </g>
        )}
        {/* the intake reading, its sensor and the fan */}
        <Pill x={G.rd + (P ? 58 : 60)} y={G.sw} text={`${deg} °C`} anchor="end" o={pp(A, 'thirtyone2', 0.3)} s={s} hi={Math.max(glowOn(A, 'thirtyone2', 1.6), glowOn(A, 'environment2', 1.6))} tone={warn ? 'warn' : 'ok'} />
        <SensorGlyph x={cx0 - (P ? 2 : 6)} y={G.sw + (P ? 34 : 36)} s={0.75} o={pp(A, 'ventilation2', 0.25, 0.5)} hi={glowOn(A, 'ventilation2', 1.8) * 0.8} />
        {vent > 0.001 && <g opacity={vent} transform={`translate(${G.fan[0]} ${G.fan[1]})`} data-obj="fan"><circle r="26" fill={SURF} stroke={PRI} strokeWidth="2.6" /><g transform={`rotate(${R ? 0 : ((t * 420) % 360).toFixed(0)}) scale(1.1)`}><Glyph kind="fan" c={PRI} /></g></g>}
      </RoomShell>
    </g>
  )
}
function WalkRoom({ A, P }) {
  const t = A.t, s = fsOf(P)
  const tiles = 1 - pp(A, 'try2', 0.4), strip = pp(A, 'try2', 0.4, 0.2) * (1 - pp(A, 'form3', 0.4)), form = pp(A, 'form3', 0.4, 0.2)
  const state = Array(8).fill(null)
  const stop = (i, on, ok, d) => { const k = pp(A, ok, 0.25, d); state[i] = { lit: pp(A, on, 0.2), ok: k } }
  for (let i = 0; i < 4; i++) { const d = Number.isFinite(since(A, 'first2')) ? since(A, 'first2') - i * 0.3 : -1; state[i] = { lit: 0, skip: pp(A, 'first2', 0.25, 0.1 + i * 0.3), pass: d >= 0 ? clamp(1 - Math.abs(d - 0.2) / 0.3) : 0 } }
  stop(4, 'locks2', 'cabinet2', 0.8); stop(6, 'environment2', 'ventilation2', 1.2); stop(7, 'fire2', 'out2', 0.4)
  state[4].gone = pp(A, 'environment2', 0.1); state[6].gone = pp(A, 'fire2', 0.1)
  const val = (k, value) => ({ value, valueP: tpc(A, k, value), valueO: pp(A, k, 0.05), slotHi: glowOn(A, k, 1.4), glossO: 0 })
  const okX = P ? 488 : 740, okY = P ? [183, 265, 347, 485] : [165, 237, 309, 381]
  const keys = [['fifteen3', '15U → 24U cabinet'], ['seven3', '7.75 A of 12 A'], ['about3', '≈ 3,200 BTU/h'], ['nobody4', 'keeps running']]
  const rows = keys.slice(0, 3).map(([k, v]) => val(k, v))
  rows[1].hi = glowOn(A, 'allows3', 1.6)
  const dark = Number.isFinite(since(A, 'blinks4')) && since(A, 'blinks4') >= 0.15 && since(A, 'blinks4') < 1.5 ? 1 : 0
  const lamp = P ? [420, 480] : [790, 382], bat = P ? [474, 480] : [850, 382], lampO = pp(A, 'blinks4', 0.12), batO = pp(A, 'battery4', 0.3)
  return (
    <g>
      <WalkTiles A={A} P={P} o={tiles} t={t} />
      <StopStrip P={P} o={strip} state={state} s={s} skipped={pp(A, 'first2', 0.3, 0.3)} />
      <StoreRoom A={A} P={P} o={strip} t={t} />
      {form > 0.001 && (
        <g opacity={form}>
          <FacForm P={P} rows={rows} dana={{ ...val('nobody4', 'keeps running'), hi: glowOn(A, 'blinks4', 2.6) }} hi={pp(A, 'planned4', 0.3)} />
          {keys.map(([k, v], i) => <OkDot key={k} x={okX} y={okY[i]} r={12} o={pp(A, k, 0.25, Math.min(0.7, v.length / 24))} />)}
          {lampO > 0.001 && !P && <g opacity={lampO} transform={`translate(${lamp[0]} ${lamp[1]})`}><WallLamp dark={dark} /></g>}
          {batO > 0.001 && !P && <g opacity={batO} transform={`translate(${bat[0]} ${bat[1]}) scale(1.35)`}><StoryGlyph kind="battery" c={OK} /></g>}
          {P && <g><g opacity={lampO * (1 - pp(A, 'nobody4', 0.2))} transform={`translate(${lamp[0]} ${lamp[1]})`}><WallLamp dark={dark} /></g><g opacity={batO * (1 - pp(A, 'nobody4', 0.2))} transform={`translate(${bat[0]} ${bat[1]}) scale(1.15)`}><StoryGlyph kind="battery" c={OK} /></g></g>}
        </g>
      )}
    </g>
  )
}
// a small wall lamp: lit, or dark while the power is out
const WallLamp = ({ dark }) => (
  <g data-obj="wall lamp">
    {!dark && <g stroke={WARN} strokeWidth="2.4" strokeLinecap="round">{[-50, 0, 50].map(a => <line key={a} x1="0" y1="17" x2="0" y2="24" transform={`rotate(${a})`} />)}</g>}
    <path d="M -15 6 L -8 -12 L 8 -12 L 15 6 Z" fill={dark ? BG : tint(WARN, 55)} stroke={dark ? SEC : PRI} strokeWidth="2.6" strokeLinejoin="round" /><path d="M 0 -12 L 0 -20 M -8 -20 L 8 -20" stroke={dark ? SEC : PRI} strokeWidth="2.6" strokeLinecap="round" />
  </g>
)

registerAnims({
  'temp-intake': TempIntake,
  'humidity-range': HumidityRange,
  'summer-closet': SummerCloset,
  'fire-triangle': FireTriangle,
  'sprinkler-types': SprinklerTypes,
  'clean-agents': CleanAgents,
  'power-lookalikes': PowerLookalikes,
  'walk-room': WalkRoom,
})
