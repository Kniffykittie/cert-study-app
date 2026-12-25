'use client'
// Chapter 2.4 Part 2 scenes, file e: amps, volts, feeds, heat (4).
// Source of truth: docs/video-plans/network-plus-2-4b.md, the scenes' said → shown tables and Phone lines, plus Part 1's
// shared sections (Conventions, "Shared drawings — np-2-4.js"). Cue keys come from ch-2-4b-lesson.js.
// - `amps-rule` (amps): CircuitPic (panel, breaker, wire, outlets), CartHall (np-2-4d), AmpGauge
// - `volts-higher` (volts): AmpGauge × 2, OutletRow, CartHall `pair`, the input labels
// - `ab-feeds` (feeds): FeedPair's parts (breaker → UPS → PDU → PSU), forms one / two / no UPS / MDF
// - `heat-btu` (heat): HeatRows, the two plans, FacForm (np-2-4d)
// Colours: red only for a fault the narration names (a dead supply, a tripped breaker, the part past the limit); amber = a
// what-if, warming; dots = power arriving, always toward the equipment. Every flow has a fixed count, so nothing can hang.
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { Dev, StoryGlyph, pointAlong, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { TagPill, TopChip } from '@/components/guide/lessonAnims/np-2-1a'
import { CartHall, CartLane, Cart, FacForm, hallGeo } from '@/components/guide/lessonAnims/np-2-4d'
import { AirStream, OnPill, ShopGlyph, Thermo } from '@/components/guide/lessonAnims/np-2-4'

const { Txt, Qmark, XBadge, Burst, tint, clamp, mix, bump } = KIT

const SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)', OK = 'var(--success)', WARN = 'var(--warning)', FAULT = 'var(--error)'
const FAULT_TEXT = 'var(--error-text)', SURF = 'var(--surface)', BG = 'var(--background)'
const lin = x => x
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const bw = (text, s = 19) => textW(text, s) * 1.12
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const polyLen = pts => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0)

// ---------------------------------------------------------------------------------------------------------------------
// cue helpers that tolerate a cue the scene doesn't define (A.since is ±Infinity for a cue in another beat)
const has = (A, k) => !!k && (k[0] === '#' || A.has(k))
const pp = (A, k, dur = 0.45, delay = 0, ease) => (has(A, k) ? A.p(k, dur, delay, ease) : 0)
const since = (A, k) => (has(A, k) ? A.since(k) : -Infinity)
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = since(A, k) - delay; return Number.isFinite(s) && !A.reduced ? bump(s, dur) : 0 }
const tpc = (A, k, text, delay = 0, rate = 24) => pp(A, k, Math.max(0.3, String(text || '').length / rate), delay, lin)
const io = (A, a, b, dIn = 0.4, dOut = 0.4, dlIn = 0, dlOut = 0) => pp(A, a, dIn, dlIn) * (b ? 1 - pp(A, b, dOut, dlOut) : 1)
const burstAt = (A, k, x, y, opts = {}) => { const s = since(A, k); return Number.isFinite(s) ? <Burst key={`bu-${k}`} x={x} y={y} s={s - (opts.delay || 0)} r={opts.r || 22} reduced={A.reduced} color={opts.color} /> : null }
const clock = A => (A.reduced || !Number.isFinite(A.t) ? 0 : A.t)

// ---------------------------------------------------------------------------------------------------------------------
// small drawings
function Glow({ x, y, w, h, k, c = WARN, rx = 8, pad = 6 }) {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.03 * clamp(k), cx = x + w / 2, cy = y + h / 2, W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 4} fill={c} opacity={0.3 * clamp(k)} />
}
function OkDot({ x, y, r = 12, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y})`}>
      <circle r={r} fill={OK} stroke={BG} strokeWidth="1.5" />
      <path d={`M ${-r * 0.45} 0 L ${-r * 0.1} ${r * 0.38} L ${r * 0.5} ${-r * 0.38}`} fill="none" stroke={BG} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// np-1-2's Glyph draws at 0,0: this places it
const GlyphAt = ({ kind, x, y, s = 1, c = PRI, o = 1 }) => <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Glyph kind={kind} c={c} /></g>
// A power wire. on 0..1 = power flowing (dots toward the end of pts); warm 0..1 = amber heat; p = how much is drawn.
// Dots: a fixed count from the length, at most 40.
function Wire({ pts, t = 0, reduced, o = 1, p = 1, on = 1, warm = 0, gap = 26, speed = 62, phase = 0, w = 4, c = SEC, dots = true }) {
  if (!(o > 0.001) || !(p > 0.001)) return null
  const shown = p < 0.999 ? partialPts(pts, p) : pts
  const L = polyLen(pts), n = Math.min(40, Math.max(1, Math.round(L / gap)))
  const shift = reduced || !Number.isFinite(t) ? 0.4 : (((t * speed) / L + phase / n) * n) % 1
  return (
    <g opacity={o} aria-hidden="true">
      {warm > 0.001 && <path d={dOf(shown)} fill="none" stroke={WARN} strokeWidth={w + 9} strokeLinecap="round" strokeLinejoin="round" opacity={0.45 * clamp(warm)} />}
      <path d={dOf(shown)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
      {dots && on > 0.001 && Array.from({ length: n }, (_, i) => {
        const q = (i + shift) / n
        if (q > p) return null
        const [x, y] = pointAlong(pts, q)
        return <circle key={i} cx={x} cy={y} r="4.6" fill={PRI} stroke={BG} strokeWidth="1.2" opacity={clamp(on)} />
      })}
    </g>
  )
}
// A breaker, 40 × 54 at s 1: the handle is up when on, down when tripped (flip 0..1). warm = amber heat; red = its outline
// turns red once it has flipped (a trip the narration names).
function Breaker({ x, y, s = 1, o = 1, flip = 0, warm = 0, hi = 0, red = 1, dead = 0 }) {
  if (!(o > 0.001)) return null
  const f = clamp(flip), c = f > 0.5 && red ? FAULT : PRI
  return (
    <g opacity={o} data-obj="breaker">
      <Glow x={x - 20 * s} y={y - 27 * s} w={40 * s} h={54 * s} k={Math.max(hi, warm)} />
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - 0.45 * clamp(dead)}>
        <rect x="-20" y="-27" width="40" height="54" rx="6" fill={warm > 0.05 ? tint(WARN, 34 * clamp(warm)) : SURF} stroke={c} strokeWidth="3" />
        <rect x="-8" y="-18" width="16" height="36" rx="4" fill={BG} stroke={SEC} strokeWidth="1.8" />
        <rect x="-11" y={mix(-19, 3, f)} width="22" height="16" rx="4" fill={c} />
      </g>
    </g>
  )
}
// A UPS box, 76 × 50: a battery inside with its charge (0..1). batt 0..1 = running on its battery (the bolt lights).
function UpsBox({ x, y, o = 1, charge = 1, batt = 0, hi = 0, dead = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="UPS">
      <Glow x={x - 38} y={y - 25} w={76} h={50} k={hi} />
      <g transform={`translate(${x} ${y})`} opacity={1 - 0.6 * clamp(dead)}>
        <rect x="-38" y="-25" width="76" height="50" rx="7" fill={SURF} stroke={PRI} strokeWidth="3" />
        <rect x="-27" y="-11" width="42" height="22" rx="4" fill={BG} stroke={PRI} strokeWidth="2.2" />
        <rect x="16" y="-4.5" width="4.5" height="9" rx="1.5" fill={PRI} />
        <rect x="-24" y="-8" width={36 * clamp(charge)} height="16" rx="2" fill={charge < 0.35 ? WARN : OK} />
        {batt > 0.001 && <g opacity={clamp(batt)}><path d="M 31 -13 L 24 1 L 29 1 L 25 13 L 35 -3 L 30 -3 Z" fill={WARN} stroke={PRI} strokeWidth="1.2" strokeLinejoin="round" /></g>}
      </g>
    </g>
  )
}
// A PDU strip, 96 × 30: four outlets and a power lamp (lit = power).
function PduStrip({ x, y, o = 1, lit = 1, hi = 0, dead = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="PDU">
      <Glow x={x - 48} y={y - 15} w={96} h={30} k={hi} />
      <g transform={`translate(${x} ${y})`} opacity={1 - 0.6 * clamp(dead)}>
        <rect x="-48" y="-15" width="96" height="30" rx="6" fill={SURF} stroke={PRI} strokeWidth="3" />
        {[-22, -4, 14, 32].map(dx => <path key={dx} d={`M ${dx - 3.4} -4 L ${dx - 3.4} 4 M ${dx + 3.4} -4 L ${dx + 3.4} 4`} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />)}
        <circle cx="-38" cy="0" r="4" fill={SEC} opacity="0.4" />
        <circle cx="-38" cy="0" r="4" fill={OK} opacity={clamp(lit)} />
      </g>
    </g>
  )
}
// a small clock face whose hand turns with `turn` (in turns)
function ClockFace({ x, y, r = 15, o = 1, turn = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  const a = (Number.isFinite(turn) ? turn : 0) * Math.PI * 2 - Math.PI / 2, b = a / 12 - Math.PI / 2
  return (
    <g opacity={o} data-obj="clock">
      {hi > 0.001 && <circle cx={x} cy={y} r={r + 7} fill={WARN} opacity={0.3 * clamp(hi)} />}
      <circle cx={x} cy={y} r={r} fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <path d={`M ${x} ${y} L ${x + Math.cos(b) * r * 0.45} ${y + Math.sin(b) * r * 0.45}`} stroke={PRI} strokeWidth="2.8" strokeLinecap="round" />
      <path d={`M ${x} ${y} L ${x + Math.cos(a) * r * 0.7} ${y + Math.sin(a) * r * 0.7}`} stroke={PRI} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  )
}

// ====================================================================================================================
// AmpGauge (amps, volts): one breaker's rating as a bar. The rating is always the right end, the 80% line a full-height mark;
// limits are labelled ABOVE the bar, loads UNDER it (B4).
// ====================================================================================================================
const gaugeX = P => (P ? [40, 470] : [120, 840])
const gaugeH = P => (P ? 34 : 36)
const ampX = (P, max, a) => { const [x0, x1] = gaugeX(P); return mix(x0, x1, a / max) }
// { y (the bar's top), max, o, end (0..1 the rating's label), limP / limText / limHi, hatch 0..1, hatchHi, val (amps), tone 'warn',
//   red 0..1 (the part past the limit), ghost (amps, outline), ghostO, load (label under the fill's end), loadO, endHi, freeHi (the space up to the limit),
//   limRing / endRing 0..1 (b6: the limit ringed green, the rating ringed amber and dashed), sliver 0..1 (a thin hatched extra), br { o, warm, flip } — the breaker at the bar's end }
function AmpGauge({ P, y, max, o = 1, end = 1, endHi = 0, limP = 1, limText, limO = 1, limHi = 0, hatch = 1, hatchHi = 0, val = 0, tone, red = 0, ghost, ghostO = 0, load, loadO = 1, loadX, loadDy = 0, freeHi = 0, sliver = 0, warmEnd = 0, br, limRing = 0, endRing = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, x1] = gaugeX(P), h = gaugeH(P), lim = max * 0.8, X = a => ampX(P, max, a), fs = P ? 19 : 20
  const v = clamp(val, 0, max), blue = tint('var(--accent-blue)', 62)
  const n = 12, stripes = Array.from({ length: n }, (_, i) => X(lim) + ((x1 - X(lim)) * (i + 0.5)) / n)
  return (
    <g opacity={o} data-obj="amp gauge">
      <rect x={x0} y={y} width={x1 - x0} height={h} rx="7" fill={SURF} />
      {/* the space between the 80% line and the rating */}
      {hatch > 0.001 && (
        <g opacity={hatch}>
          <rect x={X(lim)} y={y} width={x1 - X(lim)} height={h} fill={hatchHi > 0.001 ? WARN : SEC} opacity={0.1 + 0.3 * clamp(hatchHi)} />
          {stripes.map((sx, i) => <line key={i} x1={sx - 5} y1={y + h - 3} x2={sx + 5} y2={y + 3} stroke={hatchHi > 0.3 ? WARN : SEC} strokeWidth="2" opacity="0.75" />)}
        </g>
      )}
      {freeHi > 0.001 && <rect x={X(v)} y={y + 3} width={Math.max(0, X(lim) - X(v))} height={h - 6} fill={OK} opacity={0.34 * clamp(freeHi)} />}
      {v > 0.001 && <rect x={x0 + 2} y={y + 3} width={Math.max(0, X(v) - x0 - 2)} height={h - 6} rx="4" fill={tone === 'warn' ? WARN : blue} opacity={tone === 'warn' ? 0.8 : 1} />}
      {red > 0.001 && v > lim && <rect x={X(lim)} y={y + 3} width={X(v) - X(lim)} height={h - 6} fill={FAULT} opacity={clamp(red)} />}
      {warmEnd > 0.001 && X(v) > x0 + (x1 - x0) * 0.6 && <rect x={x0 + (x1 - x0) * 0.6} y={y + 3} width={X(v) - x0 - (x1 - x0) * 0.6} height={h - 6} rx="4" fill={tint(WARN, 78)} opacity={clamp(warmEnd)} />}
      {sliver > 0.001 && <g opacity={sliver}><rect x={X(v)} y={y + 3} width={X(max * 0.035) - x0} height={h - 6} fill={BG} stroke={PRI} strokeWidth="1.6" />{[0.3, 0.7].map(f => <line key={f} x1={X(v) + (X(max * 0.035) - x0) * f - 4} y1={y + h - 5} x2={X(v) + (X(max * 0.035) - x0) * f + 4} y2={y + 5} stroke={PRI} strokeWidth="1.8" />)}</g>}
      {ghostO > 0.001 && <rect x={x0 + 2} y={y + 4} width={X(ghost) - x0 - 2} height={h - 8} rx="4" fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="6 5" opacity={ghostO} />}
      <rect x={x0} y={y} width={x1 - x0} height={h} rx="7" fill="none" stroke={PRI} strokeWidth="3" />
      {limP > 0.001 && (
        <g>
          {limHi > 0.001 && <rect x={X(lim) - 9} y={y - 12} width="18" height={h + 24} rx="8" fill={WARN} opacity={0.4 * clamp(limHi)} />}
          <line x1={X(lim)} y1={mix(y + h / 2, y - 7, limP)} x2={X(lim)} y2={mix(y + h / 2, y + h + 7, limP)} stroke={PRI} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {limText && <Txt x={X(lim)} y={y - 15} s={fs + 1} w={800} o={limO}>{limText}</Txt>}
      {limRing > 0.001 && limText && <rect x={X(lim) - bw(limText, fs + 1) / 2 - (P ? 3 : 7)} y={y - 36} width={bw(limText, fs + 1) + (P ? 6 : 14)} height="28" rx="14" fill="none" stroke={OK} strokeWidth="2.8" opacity={limRing} />}
      {endRing > 0.001 && <rect x={x1 - bw(`${max} A`, fs + 1) - (P ? 1 : 5)} y={y - 36} width={bw(`${max} A`, fs + 1) + (P ? 7 : 14)} height="28" rx="14" fill="none" stroke={WARN} strokeWidth="2.8" strokeDasharray="6 5" opacity={endRing} />}
      {end > 0.001 && (
        <g opacity={end}>
          <Glow x={x1 - bw(`${max} A`, fs + 1) - 2} y={y - 34} w={bw(`${max} A`, fs + 1) + 4} h={26} k={endHi} />
          <Txt x={x1} y={y - 15} s={fs + 1} w={800} anchor="end">{`${max} A`}</Txt>
        </g>
      )}
      {load && loadO > 0.001 && <Txt x={loadX ?? X(v)} y={y + h + 27 + loadDy} s={fs + 1} w={800} o={loadO}>{load}</Txt>}
      {br && <Breaker x={x1 + (P ? 26 : 36)} y={y + h / 2} s={P ? 0.6 : 0.86} o={br.o ?? 1} warm={br.warm} flip={br.flip} />}
    </g>
  )
}

// ====================================================================================================================
// amps — How many amps? (`amps-rule`)
// ====================================================================================================================
// the panel (six breakers), one circuit's wire, its outlets, and the devices that plug in one by one
function circuitGeo(P) {
  if (P) {
    const xs = [110, 270, 430]
    return { panel: [170, 90, 200, 180], brs: [0, 1, 2].flatMap(r => [226, 314].map(x => [x, 122 + r * 58])), live: 5, s: 0.84, outs: xs.map(x => [x, 470]), devs: xs.map(x => [x, 586]), bus: 390,
      trunk: x => [[314, 262], [314, 390], [x, 390], [x, 448]], lines: xs.map(x => [[314, 270], [314, 390], [x, 390], [x, 448]]) }
  }
  const xs = [500, 680, 860]
  return { panel: [60, 110, 160, 270], brs: [0, 1, 2].flatMap(r => [104, 176].map(x => [x, 162 + r * 84])), live: 1, s: 1, outs: xs.map(x => [x, 170]), devs: xs.map(x => [x, 340]), lines: xs.map(x => [[222, 162], [x, 162]]) }
}
const Outlet = ({ x, y, lit = 0, o = 1, s = 1, slots = 2 }) => (o > 0.001 ? (
  <g opacity={o} data-obj="outlet">
    <Glow x={x - 24 * s} y={y - 26 * s} w={48 * s} h={52 * s} k={lit} />
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-24" y="-26" width="48" height="52" rx="7" fill={SURF} stroke={PRI} strokeWidth="2.8" />
      {(slots === 2 ? [-11, 11] : [0]).map(dy => <path key={dy} d={`M -6 ${dy - 5} L -6 ${dy + 5} M 6 ${dy - 5} L 6 ${dy + 5}`} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />)}
    </g>
  </g>
) : null)
function CircuitPic({ A, P, t, o }) {
  if (!(o > 0.001)) return null
  const G = circuitGeo(P), fs = P ? 19 : 21, [px, py, pw, ph] = G.panel, reduced = A.reduced
  const wireP = pp(A, 'circuit0', 0.8), cut = pp(A, 'cuts0', 0.2, 0.15), plug = [0, 1, 2].map(i => pp(A, 'much0', 0.35, i * 0.42))
  const warm = pp(A, 'much0', 1.2, 0.5) * (1 - pp(A, 'overheat0', 1.1)), brHi = io(A, 'breaker0', 'much0', 0.3, 0.4)
  const wires = G.lines.map((l, i) => <Wire key={`w${i}`} pts={l} t={t} reduced={reduced} p={wireP} on={plug[i] * (1 - cut)} warm={i === 0 || P ? warm : 0} phase={i * 0.34} speed={84} gap={34} w={5} />)
  const last = G.lines[2]
  return (
    <g opacity={o}>
      {!P && warm > 0.001 && <Wire pts={last} on={0} warm={warm} w={5} dots={false} p={wireP} />}
      {wires}
      <Glow x={px} y={py} w={pw} h={ph} k={bmp(A, 'electrical0', 1.8)} rx={12} />
      <rect x={px} y={py} width={pw} height={ph} rx="10" fill={SURF} stroke={PRI} strokeWidth="3.2" />
      {G.brs.map(([x, y], i) => (i === G.live
        ? <Breaker key={i} x={x} y={y} s={G.s} hi={brHi} flip={pp(A, 'cuts0', 0.2)} warm={warm * 0.6} />
        : <g key={i} opacity={0.55}><Breaker x={x} y={y} s={G.s} /></g>))}
      <Txt x={P ? 392 : 140} y={P ? 128 : 412} s={fs} w={700} anchor={P ? 'start' : 'middle'} o={pp(A, 'electrical0', 0.3)}>panel</Txt>
      <Txt x={P ? 392 : 240} y={P ? 236 : 138} s={fs} w={800} anchor="start" o={pp(A, 'breaker0', 0.3)}>breaker</Txt>
      <Txt x={P ? 392 : 240} y={P ? 262 : 196} s={fs} w={800} anchor="start" fill={FAULT_TEXT} o={pp(A, 'trips0', 0.15)}>tripped</Txt>
      {G.outs.map(([x, y], i) => {
        const [dx, dy] = G.devs[i], type = ['server', 'switch', 'pc'][i], top = dy - (type === 'server' ? 36 : type === 'switch' ? 22 : 28), bot = y + 26
        return (
          <g key={i}>
            {plug[i] > 0.001 && <Wire pts={[[x, bot], [dx, top]]} t={t} reduced={reduced} p={plug[i]} on={plug[i] * (1 - cut)} gap={26} w={4} />}
            <Outlet x={x} y={y} o={0.5 + 0.5 * Math.max(wireP > 0.95 ? 1 : 0)} lit={bmp(A, 'outlets0', 1.6, i * 0.15)} />
            <Dev type={type} x={dx} y={dy} t={t} reduced={reduced} stroke={PRI} o={0.6 + 0.4 * plug[i]} />
            {plug[i] * (1 - cut) < 0.99 && <DevOff type={type} x={dx} y={dy} o={1 - plug[i] * (1 - cut)} />}
          </g>
        )
      })}
    </g>
  )
}
// a device with no power, and no fault of its own: its lights are covered (Dev's `offline` adds a red dot, which means a fault)
function DevOff({ type, x, y, o = 1 }) {
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y})`}>
      {type === 'switch' && [-36, -24, -12, 0, 12, 24, 36].map(dx => <rect key={dx} x={dx - 4} y="4.5" width="8" height="7" rx="1" fill={SURF} />)}
      {type === 'server' && [-22, -6, 10].map(dy => <circle key={dy} cx="11" cy={dy + 5} r="3.4" fill={SURF} />)}
      {type === 'pc' && <rect x="-27" y="-21" width="54" height="32" rx="2" fill={SURF} />}
    </g>
  )
}
// a short card: a heading and up to two lines, each typed on its own cue
function RuleCard({ x, y, w, h = 88, head, rows = [], o = 1, s = 20 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="card">
      <rect x={x} y={y} width={w} height={h} rx="10" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <Txt x={x + 16} y={y + 27} s={s} w={800} anchor="start" fill="var(--purple-text)">{head}</Txt>
      {rows.map(([text, p, dx], i) => <Txt key={i} x={x + 16 + (dx || 0)} y={y + (dx ? 27 : 27 + (h - 34) * 0.92)} s={s} w={700} anchor="start">{typ(text, p)}</Txt>)}
    </g>
  )
}
const CalcText = ({ x, y, s, parts, o = 1, anchor = 'middle' }) => (o > 0.001 ? (
  <text x={x} y={y} fontSize={s} fontWeight="800" textAnchor={anchor} opacity={o} fill={PRI}>{parts.map((q, i) => <tspan key={i} fill={q[1] || PRI}>{q[0]}</tspan>)}</text>
) : null)

function AmpsRule({ A, P }) {
  const t = clock(A), els = [], fs = P ? 19 : 20, reduced = A.reduced
  // ---- the dock chip
  const done = pp(A, 'compared6', 0.2)
  els.push(<DockChip key="c0" P={P} text={'2 · how many amps?\u00a0\u00a0'} o={1 - done} hi={bmp(A, 'amps0', 1.2)} />)
  els.push(<DockChip key="c1" P={P} text="✓ 2 · 7.75 A of 12 A" mark="done" o={done} hi={bmp(A, 'compared6', 1.2)} />)
  // ---- b0
  els.push(<CircuitPic key="cp" A={A} P={P} t={t} o={1 - pp(A, 'load1', 0.4)} />)
  // ---- b1–b2: the hallway and the three words
  const hallO = pp(A, 'hallway1', 0.4) * (1 - pp(A, 'full3', 0.35)), slotO = pp(A, 'load1', 0.35, 0.4) * (1 - pp(A, 'full3', 0.35))
  const crowd = pp(A, 'carts2', 1.5)
  const vals = 1 - pp(A, 'carts2', 0.35) // the worked numbers are for four carts: they leave when more squeeze in
  if (slotO > 0.001) {
    const sx = P ? 40 : 80, ys = P ? [376, 426, 476] : [374, 414, 454], s = P ? 21 : 23
    els.push(<Txt key="pl" x={sx} y={P ? 94 : 112} s={P ? 22 : 24} w={800} anchor="start" o={slotO}>power load</Txt>)
    ;[['watts1', 'watts = boxes a minute: 12', 'watts'], ['volts1', 'volts = boxes per cart: 3', 'volts'], ['amps1', 'amps = carts a minute: 4', 'amps']].forEach(([k, text, word], i) => {
      const p = tpc(A, k, text, 0, 26)
      els.push(
        <g key={k} opacity={slotO * vals}>
          <Glow x={sx - 4} y={ys[i] - s} w={bw(text, s) + 4} h={s + 10} k={bmp(A, k, 1.6)} />
          <Txt x={sx} y={ys[i]} s={s} w={800} anchor="start" fill={SEC} o={0.6 * (p > 0.02 ? 0 : 1)}>{word}</Txt>
          <Txt x={sx} y={ys[i]} s={s} w={800} anchor="start">{typ(text, p)}</Txt>
        </g>,
      )
    })
  }
  if (hallO > 0.001) {
    const box = P ? [24, 114, 516, 330] : [80, 130, 880, 330], g = hallGeo(P, box), n = 4, xs = g.slots(n)
    const roll = pp(A, 'hallway1', 0.8, 0.25), one = io(A, 'volts1', 'amps1', 0.3, 0.3), many = bmp(A, 'carts1', 1.4) + bmp(A, 'amps1', 1.2)
    const carts = crowd > 0.001 ? undefined : xs.map((x, i) => ({ x: x - (1 - roll) * (70 + i * 20) + (reduced ? 0 : 5 * Math.sin(t * 1.1 + i)), per: 3, n: 3, o: roll, hi: i === 1 ? Math.max(one, many) : many, k: i }))
    els.push(<CartHall key="hall" P={P} box={box} o={hallO} p={pp(A, 'hallway1', 0.6)} n={crowd > 0.001 ? n : 0} carts={carts} crowd={crowd} extra={P ? 3 : 4} shelf={{ n: 12 * pp(A, 'watts1', 1.3, 0, lin), hi: bmp(A, 'watts1', 1.8) }}
      hi={bmp(A, 'hallway2', 1.4)} heat={pp(A, 'heat2', 0.9)} door={pp(A, 'door2', 0.5)} t={t} reduced={reduced} />)
    els.push(<OnPill key="wire" x={P ? 350 : 520} y={P ? 146 : 166} text="= the wire" s={P ? 20 : 22} w={800} stroke={PRI} o={hallO * pp(A, 'hallway2', 0.3, 0.2)} hi={bmp(A, 'hallway2', 1.4, 0.2)} />)
    els.push(<OnPill key="brk" x={P ? 146 : 212} y={P ? 146 : 166} text="= the breaker" s={P ? 20 : 22} w={800} stroke={WARN} o={hallO * pp(A, 'door2', 0.3, 0.35)} />)
  }
  const mt = 'more carts = more amps'
  els.push(<Txt key="more" x={P ? 270 : 480} y={P ? 446 : 418} s={P ? 26 : 32} w={800} fill={WARN} o={slotO}>{typ(mt, tpc(A, 'carts2', mt, 0.35, 26))}</Txt>)
  // ---- the formula: large in b2, small from b3
  const ft = 'amps = watts ÷ volts', fk = pp(A, 'full3', 0.4), fp = tpc(A, 'equals2', ft, 0, 26)
  const fO = pp(A, 'equals2', 0.1) * (1 - pp(A, 'print8', 0.3)) * (P ? 1 - io(A, 'ups4', 'mdf5', 0.3, 0.3) : 1)
  els.push(<Txt key="f" x={P ? 270 : mix(400, 480, 1 - vals)} y={P ? mix(mix(566, 520, 1 - vals), 638, fk) : mix(mix(508, 484, 1 - vals), 510, fk)} s={mix(P ? 27 : 32, P ? 20 : 22, fk)} w={800} fill={fk > 0.6 ? SEC : PRI} o={fO}>{typ(ft, fp)}</Txt>)
  els.push(<Txt key="fx" x={P ? 270 : 700} y={P ? 608 : 508} s={P ? 25 : 30} w={800} o={pp(A, 'divided2', 0.25, 0.35) * vals}>12 ÷ 3 = 4</Txt>)

  // ---- b3–b8: the gauges
  const g1O = pp(A, 'full3', 0.4, 0.35) * (1 - pp(A, 'mdf5', 0.35)), g1y = P ? 190 : 200
  const creep = pp(A, 'hours3', 3.2, 0.1, lin), back = pp(A, 'eighty3', 0.8, 0.3)
  const heat = pp(A, 'heat3', 1.6) * (1 - pp(A, 'eighty3', 0.9, 0.3))
  if (g1O > 0.001) {
    els.push(<AmpGauge key="g1" P={P} y={g1y} max={20} o={g1O} end={pp(A, 'twenty4', 0.25)} endHi={bmp(A, 'twenty4', 1.2)} limP={pp(A, 'eighty3', 0.4)} hatch={pp(A, 'eighty3', 0.4, 0.3)}
      limText={pp(A, 'sixteen4', 0.15) > 0.5 ? '16 A' : '80%'} limO={pp(A, 'eighty3', 0.3, 0.2)} limHi={bmp(A, 'sixteen4', 1.4)} val={mix(20 * creep, 16, back)} warmEnd={heat} br={{ warm: heat }} />)
  }
  const tagsO = 1 - pp(A, 'ups4', 0.3)
  const tx = P ? 40 : 120, ty = P ? [430, 466, 516] : [408, 444, 424]
  const tag = (key, k, text, y, x = tx) => els.push(<Txt key={key} x={x} y={y} s={P ? 20 : 21} w={700} anchor="start" o={tagsO * pp(A, k, 0.1)}>{typ(text, tpc(A, k, text, 0, 30))}</Txt>)
  tag('nec', 'code3', 'U.S.: National Electrical Code', ty[0])
  tag('cont', 'three3', '3 h or more = continuous', ty[1])
  const hs = since(A, 'hours3'), cs = since(A, 'clock3'), turn = (Number.isFinite(hs) ? hs * 0.35 : 5.25) + 1.2 * pp(A, 'clock3', 1.2)
  els.push(<ClockFace key="ck" x={P ? 60 : 620} y={P ? 508 : 418} r={P ? 17 : 20} o={pp(A, 'hours3', 0.3) * tagsO} turn={turn} hi={Number.isFinite(cs) ? bmp(A, 'clock3', 1.2) : 0} />)
  els.push(<Txt key="ng" x={P ? 90 : 652} y={P ? 515 : 425} s={P ? 20 : 21} w={800} anchor="start" o={pp(A, 'clock3', 0.15) * tagsO}>network gear</Txt>)
  // b4: the two cards
  const cardO = pp(A, 'ups4', 0.35, 0.2) * (1 - pp(A, 'mdf5', 0.35))
  const cw = P ? 460 : 344, cy = P ? 424 : 388, ch = P ? 82 : 84
  const l1 = 'good planning', l2 = 'load ÷ 0.8 = size to buy', r1 = 'electrical code', r2 = 'rating × 0.8 = limit'
  els.push(<RuleCard key="u" x={tx} y={cy} w={P ? 430 : cw} h={ch} head="UPS:" o={cardO} rows={[[l1, tpc(A, 'planning4', l1), 60], [l2, tpc(A, 'divided4', l2, 0, 26)]]} s={P ? 20 : 21} />)
  els.push(<RuleCard key="b" x={P ? 40 : 496} y={P ? cy + 94 : cy} w={P ? 430 : cw} h={ch} head="breaker:" o={cardO * pp(A, 'code4', 0.3)} rows={[[r1, tpc(A, 'code4', r1, 0.1), 102], [r2, tpc(A, 'multiply4', r2, 0, 26)]]} s={P ? 20 : 21} />)
  // gauge 2 = the 15 A circuit, then the MDF's
  const g2O = pp(A, 'fifteen4', 0.35), slide = pp(A, 'mdf5', 0.6, 0.25), g2y = mix(P ? 320 : 310, g1y, slide)
  const whatIf = pp(A, 'watch7', 0.4) * (1 - pp(A, 'print8', 0.4))
  const real = 12 * pp(A, 'twelve4', 0.6) * (1 - pp(A, 'mdf5', 0.4)) + 7.75 * pp(A, 'seven6', 1.0, 0.2)
  const wi = 13 * pp(A, 'thirteen7', 0.9), vis = whatIf > 0.5 ? wi : real
  if (g2O > 0.001) {
    els.push(<AmpGauge key="g2" P={P} y={g2y} max={15} o={g2O} endHi={bmp(A, 'under7k2', 1.6)} limText="12 A" limO={pp(A, 'twelve4', 0.3)} limP={pp(A, 'fifteen4', 0.4)} limHi={bmp(A, 'twelve4', 1.4) + bmp(A, 'twelve6', 2.0)}
      val={vis} tone={whatIf > 0.5 ? 'warn' : undefined} ghost={7.75} ghostO={whatIf} hatchHi={io(A, 'over7', 'print8', 0.3, 0.3)} limRing={io(A, 'compared6', 'watch7', 0.3, 0.3)} endRing={io(A, 'offer6', 'watch7', 0.25, 0.3)} load={whatIf > 0.5 ? '13 A' : '7.75 A'} loadX={whatIf > 0.5 ? ampX(P, 15, 13) : ampX(P, 15, 7.75)}
      loadO={whatIf > 0.5 ? pp(A, 'thirteen7', 0.3, 0.6) * (1 - pp(A, 'print8', 0.2)) : pp(A, 'seven6', 0.3, 0.7) * (A.b === 8 ? pp(A, 'print8', 0.3, 0.3) : 1)} freeHi={A.b === 8 ? bmp(A, 'margin8', 1.8) : bmp(A, 'fits6', 1.4)} sliver={pp(A, 'higher8', 0.35)} br={{}} />)
    const tg = 'MDF circuit', tg2 = ' · 120 V · 15 A'
    els.push(<Txt key="tg" x={tx} y={P ? 148 : 152} s={P ? 21 : 23} w={800} anchor="start" o={pp(A, 'mdf5', 0.3, 0.4)}>{tg + typ(tg2, tpc(A, 'volts5', tg2, 0, 22))}</Txt>)
    els.push(<Qmark key="q" x={P ? 332 : 480} y={P ? 140 : 146} s={P ? 0.8 : 0.9} o={io(A, 'fit5', 'fits6', 0.18, 0.3)} />)
  }
  // the calculation row
  const cY = P ? 338 : 336, cS = P ? 25 : 28, cx = P ? 270 : 330
  const hl = io(A, 'divided6', 'seven6', 0.25, 0.4)
  const watts = pp(A, 'thirty5', 0.25) * (1 - pp(A, 'many5', 0.2)), calc = pp(A, 'many5', 0.2, 0.1) * (1 - pp(A, 'watch7', 0.3)) + pp(A, 'print8', 0.3, 0.35)
  els.push(<Txt key="w" x={cx} y={cY} s={cS} w={800} o={watts}>930 W</Txt>)
  if (hl > 0.001) els.push(<Glow key="hl" x={cx - (P ? 124 : 138)} y={cY - cS} w={P ? 124 : 142} h={cS + 10} k={hl} />)
  els.push(<CalcText key="calc" x={cx - (P ? 118 : 132)} y={cY} s={cS} anchor="start" o={calc} parts={[['930 ÷ 120 = '], [pp(A, 'seven6', 0.15) > 0.5 ? '7.75 A' : '?', pp(A, 'seven6', 0.15) > 0.5 ? PRI : WARN]]} />)
  els.push(<CalcText key="calc7" x={cx - (P ? 118 : 132)} y={cY} s={cS} anchor="start" o={pp(A, 'sixty7', 0.3) * (1 - pp(A, 'print8', 0.3))} parts={[['1,560 ÷ 120'], [pp(A, 'thirteen7', 0.15) > 0.5 ? ' = 13 A' : '']]} />)
  const pct = pp(A, 'sixtyfive6', 0.1) * (1 - pp(A, 'watch7', 0.3)) + pp(A, 'print8', 0.3, 0.35), pt = '≈ 65% of 12 A'
  els.push(<Txt key="pct" x={P ? 262 : 660} y={P ? 380 : cY} s={P ? 22 : 26} w={800} o={pct}>{typ(pt, tpc(A, 'sixtyfive6', pt, 0, 22))}</Txt>)
  els.push(<OkDot key="ok" x={P ? 366 : 772} y={P ? 373 : cY - 9} r={P ? 12 : 14} o={pp(A, 'fits6', 0.2) * (1 - pp(A, 'watch7', 0.3)) + pp(A, 'print8', 0.3, 0.35)} />)
  els.push(burstAt(A, 'fits6', P ? 366 : 772, P ? 373 : cY - 9, { color: OK }))
  // b6: which number to compare with
  const cmpO = io(A, 'compared6', 'watch7', 0.3, 0.3), c6y = P ? 494 : 428, offer = pp(A, 'offer6', 0.3)
  if (cmpO > 0.001) {
    const choice = (key, x, text, c, k, dash) => (
      <g key={key} opacity={k}>
        <rect x={x - (P ? 62 : 74)} y={c6y - (P ? 27 : 31)} width={P ? 124 : 148} height={P ? 54 : 62} rx="12" fill={tint(c, 16)} stroke={c} strokeWidth="3" strokeDasharray={dash ? '8 6' : undefined} />
        <Txt x={x - (dash ? 0 : 14)} y={c6y + (P ? 10 : 12)} s={P ? 28 : 34} w={900}>{text}</Txt>
      </g>
    )
    els.push(
      <g key="cmp" opacity={cmpO}>
        <Txt x={P ? 270 : 180} y={P ? c6y - 46 : c6y + 9} s={P ? 22 : 24} w={800} anchor={P ? 'middle' : 'start'}>compare with</Txt>
        {choice('twelve', P ? 170 : 430, '12 A', OK, 1)}
        <OkDot x={P ? 214 : 484} y={c6y} r={P ? 12 : 14} o={pp(A, 'compared6', 0.2, 0.3)} />
        {choice('fifteen', P ? 370 : 640, '15 A', WARN, offer, true)}
        <Txt x={P ? 370 : 732} y={P ? c6y + 56 : c6y + 8} s={P ? 20 : 22} w={800} fill={WARN} anchor={P ? 'middle' : 'start'} o={offer}>tempting</Txt>
      </g>,
    )
  }
  // b7
  els.push(<TagPill key="wi" x={P ? 506 : 840} y={P ? 128 : 140} text="what if" anchor="end" warn={1} o={whatIf} />)
  const nx = P ? 500 : 840, ny = P ? 278 : 296
  els.push(<Txt key="lf" x={nx} y={ny} s={P ? 20 : 22} w={800} anchor="end" o={io(A, 'under7k2', 'over7', 0.25, 0.2)}>looks fine?</Txt>)
  els.push(<Txt key="ov" x={nx} y={ny} s={P ? 20 : 22} w={800} anchor="end" fill={WARN} o={io(A, 'over7', 'print8', 0.25, 0.3, 0.15)}>over the limit</Txt>)
  // b8: the band
  const st = 'strictly: VA ÷ volts', ex = 'exam: watts ÷ volts', by = P ? 596 : 446
  const sp = 'small print: it can wait'
  els.push(<Txt key="sp" x={P ? 270 : 480} y={by - 34} s={P ? 20 : 21} w={700} fill={SEC} o={io(A, 'print8', 'exam8', 0.2, 0.25)}>{typ(sp, tpc(A, 'print8', sp, 0, 18))}</Txt>)
  els.push(<TagPill key="st" x={P ? 270 : 480} y={by} text={st} anchor="middle" dashed s={P ? 21 : 23} w={P ? 280 : 300} p={tpc(A, 'va8', st, 0, 26)} o={io(A, 'va8', 'exam8', 0.2, 0.2)} />)
  els.push(<TagPill key="ex" x={P ? 270 : 480} y={by} text={ex} anchor="middle" s={P ? 21 : 23} w={P ? 280 : 300} p={tpc(A, 'exam8', ex, 0.1, 26)} o={pp(A, 'exam8', 0.25, 0.1)} glow={bmp(A, 'exam8', 1.6, 0.3)} />)
  return <g>{els}</g>
}

// ====================================================================================================================
// volts — Higher voltage, fewer amps (`volts-higher`)
// ====================================================================================================================
// rising heat: n amber squiggles from x, their feet at y, h tall; a fixed count, moving with the clock only
function HeatWaves({ x, y, n = 4, dx = 24, h = 26, o = 1, t = 0, reduced, s = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="heat">
      {Array.from({ length: n }, (_, i) => {
        const q = reduced ? 0.4 : (t * 0.45 + i * 0.37) % 1, yy = y - q * h * 0.55, a = Math.sin(Math.PI * clamp(q)) * 0.75 + 0.25
        return <path key={i} d={`M ${x + i * dx} ${yy} q ${4.5 * s} ${-5 * s} 0 ${-10 * s} q ${-4.5 * s} ${-5 * s} 0 ${-10 * s}`} fill="none" stroke={WARN} strokeWidth="3" strokeLinecap="round" opacity={a} />
      })}
    </g>
  )
}
// one column of OutletRow: a plain wall plate (not a real socket shape) with a glyph, its voltage, who uses it, and a cart
function VoltPlate({ P, x, glyph, volts, vP = 0, sub = [], subO = [1], o = 1, hi = 0, per, cartP = 0, slot = 1 }) {
  if (!(o > 0.001)) return null
  const y = P ? 160 : 196, w = P ? 92 : 104, h = P ? 88 : 96, fs = P ? 19 : 20, fl = P ? 452 : 436
  const on = clamp(subO[0] ?? 1)
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="12" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="7 6" opacity={0.6 * slot * (1 - on)} />
      <g opacity={on} data-obj="outlet plate">
        <Glow x={x - w / 2} y={y - h / 2} w={w} h={h} k={hi} rx={12} />
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="12" fill={SURF} stroke={PRI} strokeWidth="3" />
        {glyph(x, y)}
      </g>
      <Txt x={x} y={P ? 246 : 288} s={P ? 23 : 30} w={900}>{typ(volts, vP)}</Txt>
      {sub.map((q, i) => <Txt key={i} x={x} y={(P ? 276 : 322) + i * 24} s={fs} w={700} fill={SEC} o={clamp(subO[Math.min(i + 1, subO.length - 1)] ?? 1)}>{q}</Txt>)}
      {cartP > 0.001 && <Cart x={x - (1 - cartP) * 30} y={fl} u={P ? 15 : 21} per={per} o={cartP} />}
      {cartP > 0.001 && <path d={`M ${x - (P ? 62 : 92)} ${fl + 1} L ${x + (P ? 62 : 92)} ${fl + 1}`} stroke={SEC} strokeWidth="2.4" strokeLinecap="round" opacity={cartP} />}
    </g>
  )
}
// a power supply's label: INPUT line, an optional tag, a magnifier over the line
function InputLabel({ x, y, w, h, head, input, inputP = 1, tag, tagO = 0, o = 1, warn, hi = 0, mag = 0, s = 20 }) {
  if (!(o > 0.001)) return null
  const c = warn ? WARN : PRI
  return (
    <g opacity={o} data-obj="label card">
      <rect x={x} y={y} width={w} height={h} rx="9" fill={SURF} stroke={c} strokeWidth="2.8" />
      <Txt x={x + 18} y={y + 29} s={s} w={700} anchor="start" fill={SEC}>{head}</Txt>
      {tag && <OnPill x={x + w - 82} y={y + 29} text={tag} s={s - 1} w={800} stroke={OK} o={tagO} />}
      <Glow x={x + 14} y={y + h - 38} w={bw(input, s + 3) + 8} h={30} k={hi} />
      <Txt x={x + 18} y={y + h - 16} s={s + 3} w={900} anchor="start" fill={warn ? WARN : PRI}>{typ(input, inputP)}</Txt>
      {mag > 0.001 && <StoryGlyph kind="magnifier" x={x + w - 34} y={y + h - 24} s={0.95} o={mag} />}
    </g>
  )
}

function VoltsHigher({ A, P }) {
  const t = clock(A), reduced = A.reduced, els = [], fs = P ? 19 : 20
  const X = a => ampX(P, 20, a), lift = pp(A, 'eight3', 0.6) * (1 - pp(A, 'stays6', 0.5)), y1 = P ? mix(192, 142, lift) : mix(204, 134, lift), y2 = P ? mix(322, 258, lift) : mix(324, 250, lift), gh = gaugeH(P), cs = P ? 21 : 26, cx = P ? 40 : 120
  // ---- b0: amps' gauge, half-time, the formula
  const b0 = 1 - pp(A, 'outlet1', 0.4)
  if (b0 > 0.001) {
    // the MDF's own gauge from amps (7.75 A of 12 A on a 15 A circuit); from «more» it stands for a rack that needs too much
    const over = pp(A, 'more0', 0.9), down = pp(A, 'down0', 0.9), g0y = P ? 232 : 240
    els.push(<AmpGauge key="g0" P={P} y={g0y} max={15} o={b0} limText="12 A" val={7.75 + 6.5 * over - 7 * down} tone={over > 0.6 && down < 0.4 ? 'warn' : undefined} hatchHi={io(A, 'more0', 'down0', 0.5, 0.4, 0.3)} br={{}} />)
    els.push(<OnPill key="ht" x={P ? 270 : 480} y={P ? 66 : 62} text="half-time ✓" s={P ? 24 : 27} w={900} stroke={OK} fill={PRI} o={b0 * io(A, 'half0', 'more0', 0.3, 0.4)} hi={bmp(A, 'half0', 1.2)} />)
    // the list → watts → UPS → amps, each on its word
    const chain = [['list0', null, P ? 46 : 160], ['turned0', '930 W', P ? 142 : 340], ['ups0', '1,500 VA UPS', P ? 298 : 560], ['amps0', '7.75 A', P ? 460 : 780]], cS0 = P ? 20 : 25, cy0 = P ? 132 : 134, chO = b0 * (1 - pp(A, 'more0', 0.4))
    chain.forEach(([k, text, x], i) => {
      const o = chO * pp(A, k, 0.3), half = q => (q[1] ? (bw(q[1], cS0) * 0.98) / 2 + 9 : 18)
      if (i) {
        const pr = chain[i - 1], xa = pr[2] + half(pr) + 5, xb = x - half(chain[i]) - 6
        els.push(<path key={`ca${i}`} d={`M ${xa} ${cy0} L ${xb} ${cy0} M ${xb - 7} ${cy0 - 6} L ${xb} ${cy0} L ${xb - 7} ${cy0 + 6}`} fill="none" stroke={SEC} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" opacity={o} />)
      }
      els.push(text
        ? <OnPill key={`ch${i}`} x={x} y={cy0 + cS0 * 0.36} text={text} s={cS0} w={800} stroke={PRI} o={o} hi={bmp(A, k, 1.2)} />
        : (
          <g key="chl" opacity={o} transform={`translate(${x} ${cy0}) scale(${P ? 0.95 : 1.15})`} data-obj="device list">
            <rect x="-17" y="-22" width="34" height="44" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.6" />
            {[-12, -2, 8].map(dy => <path key={dy} d={`M -10 ${dy} L -8 ${dy} M -3 ${dy} L 10 ${dy}`} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />)}
          </g>
        ))
    })
    const s = P ? 29 : 42, fy = P ? 386 : 384, k1 = down, k2 = pp(A, 'raise0', 0.6)
    els.push(<Glow key="fg" x={(P ? 270 : 480) - (P ? 160 : 232)} y={fy - s} w={P ? 320 : 464} h={s * 1.45} k={b0 * bmp(A, 'divided0', 1.8)} />)
    els.push(
      <text key="f0" x={P ? 270 : 480} y={fy} fontWeight="800" textAnchor="middle" opacity={b0} fill={PRI} fontSize={s}>
        <tspan fontSize={mix(s, s * 0.72, k1)} fill={k1 > 0.4 ? OK : PRI}>amps</tspan>{' = watts ÷ '}<tspan fontSize={mix(s, s * 1.25, k2)}>volts</tspan>
      </text>,
    )
  }
  // ---- b1: three plates
  const b1 = pp(A, 'outlet1', 0.35, 0.3) * (1 - pp(A, 'bigger2', 0.35))
  if (b1 > 0.001) {
    const xs = P ? [100, 270, 440] : [200, 480, 760], gs = P ? 1.25 : 1.4
    els.push(<VoltPlate key="p1" P={P} x={xs[0]} o={b1} volts="120 V" vP={pp(A, 'twenty1', 0.1)} sub={['U.S. offices']} subO={[pp(A, 'outlet1', 0.3, 0.3)]} per={3} cartP={pp(A, 'twenty1', 0.5, 0.25)} hi={bmp(A, 'outlet1', 1.4, 0.3)}
      glyph={(x, y) => <Dev type="pc" x={x} y={y} s={P ? 0.95 : 1.05} t={t} reduced={reduced} stroke={PRI} />} />)
    els.push(<VoltPlate key="p2" P={P} x={xs[1]} o={b1} volts="208 V" vP={pp(A, 'eight1', 0.1)} sub={P ? ['U.S.', 'commercial'] : ['U.S. commercial']} subO={[pp(A, 'data1', 0.3), pp(A, 'commercial1', 0.25)]} per={5} cartP={pp(A, 'eight1', 0.5, 0.25)} hi={bmp(A, 'data1', 1.4)}
      glyph={(x, y) => <GlyphAt kind="rack" x={x} y={y} s={gs} c={PRI} />} />)
    els.push(<VoltPlate key="p3" P={P} x={xs[2]} o={b1} volts={'230–240 V'} vP={pp(A, 'thirty1', 0.1)} sub={P ? ['most of', 'the world'] : ['most of the world']} subO={[pp(A, 'world1', 0.3), pp(A, 'world1', 0.25, 0.15)]} per={6} cartP={pp(A, 'thirty1', 0.5, 0.25)} hi={bmp(A, 'world1', 1.4)}
      glyph={(x, y) => <GlyphAt kind="globe" x={x} y={y} s={gs} c={PRI} />} />)
  }
  // ---- b2–b6: the bigger rack
  const tagO = pp(A, 'bigger2', 0.3, 0.2), w2 = ' · 2,400 W', tx = P ? 72 : 104, ty = P ? mix(96, 66, lift) : mix(110, 64, lift)
  if (tagO > 0.001) {
    els.push(<GlyphAt key="rk" kind="rack" x={P ? 44 : 72} y={ty - 7} s={P ? 0.85 : 0.95} c={SEC} />)
    els.push(<Txt key="rt" x={tx} y={ty} s={P ? 21 : 24} w={800} anchor="start" o={tagO}>{`bigger rack${typ(w2, tpc(A, 'twentyfour2', w2))}`}</Txt>)
  }
  // the breaker trips at the end of b2; b3 starts over with it back on, so the two circuits can be compared running
  const stays = pp(A, 'stays6', 0.4), back3 = pp(A, 'eight3', 0.4), trip = pp(A, 'trip2', 0.2) * (1 - back3), cut = pp(A, 'trip2', 0.45, 0.1) * (1 - back3)
  const split = pp(A, 'split6', 0.8), run1 = 20 * pp(A, 'amps2', 1.2) * (1 - cut)
  const v1 = A.b < 6 ? run1 : mix(20, 10, split)
  const pastRed = pp(A, 'over2', 0.35) * (1 - cut) * (1 - back3)
  const hours = io(A, 'hours2', 'eight3', 0.3, 0.3)
  const warm = pp(A, 'hours2', 1.6) * (1 - pp(A, 'trip2', 0.8, 0.6))
  const g1O = pp(A, 'twentyfour2', 0.4, 0.3)
  if (g1O > 0.001) {
    els.push(<AmpGauge key="g1" P={P} y={y1} max={20} o={g1O} endHi={bmp(A, 'circuit2', 1.2)} limText="16 A" limO={pp(A, 'sixteen2', 0.2)} limP={pp(A, 'circuit2', 0.4)} limHi={bmp(A, 'sixteen2', 1.6)} val={v1} tone={v1 > 16.2 ? 'warn' : undefined} red={pastRed} hatchHi={back3 * (1 - stays)}
      ghost={20} ghostO={cut} br={{ warm, flip: trip }} />)
    els.push(<ClockFace key="ck" x={P ? 496 : 900} y={P ? 158 : 160} r={P ? 15 : 17} o={hours} turn={Number.isFinite(since(A, 'hours2')) ? since(A, 'hours2') * 0.8 : 0} />)
  }
  const g2O = pp(A, 'eight3', 0.4)
  const v2 = A.b < 6 ? 11.54 * pp(A, 'eleven3', 1.0) : mix(11.54 * (1 - stays), 10, split)
  if (g2O > 0.001) {
    els.push(<AmpGauge key="g2" P={P} y={y2} max={20} o={g2O} limText="16 A" val={v2} freeHi={pp(A, 'more4', 0.6) * (1 - pp(A, 'plug5', 0.4))} br={{}} />)
  }
  const ol = 'over the limit'
  els.push(<Txt key="ol" x={gaugeX(P)[1]} y={y1 + gh + 27} s={P ? 20 : 22} w={800} anchor="end" fill={WARN} o={pp(A, 'eight3', 0.3, 0.4) * (1 - stays)}>{ol}</Txt>)
  // voltage tags over each gauge
  const vx = P ? 318 : 560
  els.push(<OnPill key="v1" x={vx} y={y1 - 16} text="120 V" s={P ? 20 : 22} w={800} stroke={SEC} o={pp(A, 'volts2', 0.25)} hi={bmp(A, 'volts2', 1.2)} />)
  els.push(<OnPill key="v2" x={vx} y={y2 - 16} text="208 V" s={P ? 20 : 22} w={800} stroke={SEC} o={pp(A, 'eight3', 0.25, 0.1) * (1 - stays)} hi={bmp(A, 'eight3', 1.4)} />)
  els.push(<OnPill key="v3" x={vx} y={y2 - 16} text="120 V" s={P ? 20 : 22} w={800} stroke={SEC} o={pp(A, 'stays6', 0.3, 0.3)} hi={bmp(A, 'stays6', 1.4, 0.3)} />)
  // calculations
  const cO = 1 - stays, w4 = bmp(A, 'watts4', 1.8)
  const wattsW = bw('2,400', cs)
  if (w4 > 0.001) [y1, y2].forEach((y, i) => els.push(<Glow key={`wg${i}`} x={cx - 3} y={y - 15 - cs} w={wattsW} h={cs + 9} k={w4} />))
  els.push(<CalcText key="c1" x={cx} y={y1 - 15} s={cs} anchor="start" o={cO * pp(A, 'volts2', 0.25, 0.3)} parts={[['2,400 ÷ 120'], [pp(A, 'amps2', 0.1, 0.4) > 0.5 ? ' = 20 A' : '']]} />)
  els.push(<CalcText key="c2" x={cx} y={y2 - 15} s={cs} anchor="start" o={cO * pp(A, 'divided3', 0.25)} parts={[['2,400 ÷ 208'], [pp(A, 'eleven3', 0.1) > 0.5 ? ' ≈ 11.5 A' : '']]} />)
  const ten = '1,200 ÷ 120 = 10 A'
  ;[y1, y2].forEach((y, i) => {
    els.push(<CalcText key={`t${i}`} x={cx} y={y - 15} s={cs} anchor="start" o={pp(A, 'ten6', 0.3, i * 0.25)} parts={[[ten]]} />)
    els.push(<OkDot key={`to${i}`} x={P ? 254 : 396} y={y - (P ? 22 : 24)} r={P ? 11 : 14} o={pp(A, 'fits6', 0.2, i * 0.15)} />)
  })
  // readings under gauge 2
  const rO = (1 - stays) * (P ? 1 - pp(A, 'amps4', 0.25) + pp(A, 'plug5', 0.3, 0.3) : 1), ry = y2 + gh + 27
  const p72 = '≈ 72% of 16 A'
  els.push(<Txt key="r2" x={P ? 332 : 634} y={ry} s={P ? 20 : 22} w={800} anchor="start" o={rO}>{typ(p72, tpc(A, 'seventytwo3', p72))}</Txt>)
  els.push(<OkDot key="r3" x={P ? 492 : 812} y={ry - 7} r={P ? 11 : 13} o={rO * pp(A, 'fits3', 0.2)} />)
  if (rO > 0.99) els.push(burstAt(A, 'fits3', P ? 492 : 812, ry - 7, { color: OK }))
  // b3: the same sixty boxes, twice
  const laneO = 1 - pp(A, 'plug5', 0.35)
  if (laneO > 0.001) {
    // four rows of carts against three, big enough to count: side by side on desktop, stacked on phones
    const p1 = pp(A, 'carts3', 0.6, 0, lin), p2 = pp(A, 'same3', 1.5, 0.1, lin), l1 = '120 V: 20 carts, 3 boxes each', l2 = '208 V: 12 carts, 5 boxes each'
    const cap = 'the same 60 boxes', lo = laneO * (1 - 0.55 * pp(A, 'heat4', 0.5))
    const x2 = P ? 40 : 480, ly1 = P ? 354 : 358, ly2 = P ? 510 : 358, u = P ? 17 : 18, rh = P ? 29 : 31
    els.push(<Txt key="l1" x={P ? 40 : 72} y={ly1} s={P ? 20 : 21} w={800} anchor="start" o={lo}>{typ(l1, tpc(A, 'carts3', l1, 0, 40))}</Txt>)
    els.push(<Txt key="l2" x={x2} y={ly2} s={P ? 20 : 21} w={800} anchor="start" o={lo}>{typ(l2, tpc(A, 'same3', l2, 0, 40))}</Txt>)
    if (p1 > 0.001) els.push(<CartLane key="cl1" x={P ? 40 : 72} y={ly1 + 38} n={20} per={3} u={u} pitch={P ? 70 : 74} cols={5} rowH={rh} p={p1} o={lo} />)
    if (p2 > 0.001) els.push(<CartLane key="cl2" x={x2} y={ly2 + 38} n={12} per={5} u={u} pitch={P ? 116 : 112} cols={4} rowH={rh} p={p2} o={lo} />)
    els.push(<Txt key="cap" x={P ? 270 : 700} y={P ? 640 : 503} s={P ? 20 : 23} w={800} o={lo * pp(A, 'same3', 0.3, 1.4)}>{cap}</Txt>)
  }
  // b4: equal heat, fewer amps
  const hO = pp(A, 'heat4', 0.5) * (1 - pp(A, 'plug5', 0.35)), hx = P ? 56 : 132
  if (hO > 0.001) {
    ;[y1, y2].forEach((y, i) => els.push(<HeatWaves key={`hw${i}`} x={hx} y={y + gh + 32} n={P ? 3 : 4} dx={24} h={P ? 14 : 18} s={P ? 0.8 : 0.9} o={hO} t={t} reduced={reduced} />))
    const ht = P ? 'same heat' : 'same heat in the room'
    ;[y1, y2].forEach((y, i) => els.push(<Txt key={`ht${i}`} x={P ? 130 : 236} y={y + gh + 27} s={P ? 20 : 22} w={700} anchor="start" o={hO}>{typ(ht, tpc(A, 'heat4', ht, 0.2 + i * 0.5, 30))}</Txt>))
  }
  // the amps that went away: inside the 208 V bar, from 20 A back to 11.5 A
  const bO = pp(A, 'amps4', 0.4) * (1 - pp(A, 'plug5', 0.35)), by = y2 + gh / 2
  if (bO > 0.001) {
    const a = gaugeX(P)[1] - 10, z = mix(a, X(11.54) + 8, pp(A, 'amps4', 0.8))
    els.push(<g key="br" opacity={bO}><path d={`M ${a} ${by} L ${z} ${by} M ${z + 10} ${by - 7} L ${z} ${by} L ${z + 10} ${by + 7}`} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></g>)
    if (P) els.push(<Txt key="fa" x={gaugeX(P)[1]} y={y2 + gh + 27} s={20} w={800} anchor="end" o={bO}>fewer amps</Txt>)
    else els.push(<OnPill key="fa" x={(X(11.54) + X(16)) / 2 + 4} y={by + 7} text="fewer amps" s={19} w={800} o={bO} pad={5} />)
  }
  // b5: read the label
  const lO = pp(A, 'plug5', 0.4, 0.3) * (1 - stays), sl = (1 - pp(A, 'plug5', 0.5, 0.3)) * 40
  if (lO > 0.001) {
    const in1 = 'INPUT 100–240 V', c1 = P ? [40, 366 + sl, 460, 104] : [120, 356 + sl, 380, 108], c2 = P ? [40, 490, 460, 100] : [530, 356, 310, 108]
    els.push(<InputLabel key="i1" x={c1[0]} y={c1[1]} w={c1[2]} h={c1[3]} head="power supply" input={in1} inputP={tpc(A, 'hundred5k2', in1)} tag="auto-ranging" tagO={pp(A, 'autoranging5', 0.3)} o={lO} mag={pp(A, 'label5', 0.35)} hi={bmp(A, 'label5', 1.4)} s={P ? 20 : 21} />)
    els.push(<InputLabel key="i2" x={c2[0]} y={c2[1]} w={c2[2]} h={c2[3]} head="another one" input="INPUT 115 V" warn o={lO * pp(A, 'most5k2', 0.35)} mag={pp(A, 'label5', 0.35, 0.2)} s={P ? 20 : 21} />)
  }
  // b6
  ;[y1, y2].forEach((y, i) => els.push(<Txt key={`cn${i}`} x={cx} y={y + gh + 27} s={P ? 20 : 22} w={700} fill={SEC} anchor="start" o={pp(A, 'split6', 0.3, i * 0.2)}>{`circuit ${i + 1}`}</Txt>))
  els.push(<TagPill key="bk" x={P ? 270 : 480} y={P ? 251 : 262} text="backup?" anchor="middle" warn={1} s={P ? 21 : 24} o={pp(A, 'backup6', 0.2)} glow={bmp(A, 'backup6', 1.4)} />)
  return <g>{els}</g>
}

// ====================================================================================================================
// heat — The third number: BTUs (`heat-btu`)
// ====================================================================================================================
// An air conditioner, 116 × 54, centre (x, y): dashed while it waits, solid once it is on; hi = working hard
function Aircon({ x, y, on = 0, hi = 0, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="air conditioner">
      <Glow x={x - 58} y={y - 27} w={116} h={54} k={hi} />
      <rect x={x - 58} y={y - 27} width="116" height="54" rx="9" fill={SURF} stroke={on > 0.5 ? PRI : SEC} strokeWidth="3" strokeDasharray={on > 0.5 ? undefined : '7 6'} />
      <GlyphAt kind="fan" x={x - 30} y={y} s={0.9} c={on > 0.5 ? PRI : SEC} />
      {[-10, 0, 10].map(dy => <path key={dy} d={`M ${x - 4} ${y + dy} L ${x + 46} ${y + dy}`} stroke={on > 0.5 ? PRI : SEC} strokeWidth="2.6" strokeLinecap="round" />)}
    </g>
  )
}
// a plan sheet: folded corner, a title, faint lines
function PlanSheet({ x, y, w, h, title, tp = 1, o = 1, s = 21, children }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="sheet">
      <path d={`M ${x} ${y} L ${x + w - 26} ${y} L ${x + w} ${y + 26} L ${x + w} ${y + h} L ${x} ${y + h} Z M ${x + w - 26} ${y} L ${x + w - 26} ${y + 26} L ${x + w} ${y + 26}`} fill={SURF} stroke={PRI} strokeWidth="2.8" strokeLinejoin="round" />
      <Txt x={x + 20} y={y + 38} s={s} w={800} anchor="start">{typ(title, tp)}</Txt>
      {children}
    </g>
  )
}
function HeatBtu({ A, P }) {
  const t = clock(A), reduced = A.reduced, els = []
  const done = pp(A, 'done3', 0.15)
  els.push(<DockChip key="c0" P={P} text={'3 · how many BTU/h?\u00a0\u00a0'} o={1 - done} hi={bmp(A, 'heat0', 1.2)} />)
  els.push(<DockChip key="c1" P={P} text="✓ 3 · ≈ 3,200 BTU/h" mark="done" o={done} hi={bmp(A, 'done3', 0.9)} />)
  const picO = 1 - pp(A, 'power4', 0.4)
  if (picO > 0.001) {
    // b0 is the picture alone, large in the middle; it moves aside, and its heat dims, when the rows start
    const hero = 1 - pp(A, 'one1', 0.6), calm = 1 - 0.6 * pp(A, 'one1', 0.8) * (1 - io(A, 'cooling2', 'mdf3', 0.5, 0.5)), PC = P ? { from: [278, 130], to: [270, 330], z: 1.02 } : { from: [230, 200], to: [480, 290], z: 1.5 }
    const hz = mix(1, PC.z, hero), hx = mix(PC.from[0], PC.to[0], hero) - PC.from[0] * hz, hy = mix(PC.from[1], PC.to[1], hero) - PC.from[1] * hz
    // ---- the picture: watts in, heat out, the air conditioner carries it off
    const core = P ? [390, 130] : [110, 290], ac = P ? [130, 120] : [320, 140], plate = P ? [496, 130] : [256, 290]
    const cord = P ? [[474, 130], [448, 130]] : [[232, 290], [168, 290]]
    const flow = pp(A, 'watt0', 0.4), rise = pp(A, 'ends0', 0.9), cool = pp(A, 'cooling0', 0.5), big = pp(A, 'remove2', 0.8)
    const up = P ? [[336, 122], [300, 104], [252, 104], [200, 118]] : [[110, 262], [110, 200], [170, 150], [254, 142]]
    const local = P ? [[336, 122], [306, 108]] : [[110, 262], [110, 194]]
    const g = []
    g.push(<Wire key="cord" pts={cord} t={t} reduced={reduced} on={flow} gap={20} speed={44} w={4.5} />)
    g.push(<Outlet key="plate" x={plate[0]} y={plate[1]} s={P ? 0.76 : 0.95} lit={bmp(A, 'watt0', 1.4)} />)
    g.push(<AirStream key="heat" pts={cool > 0.5 ? up : local} wavy o={rise * calm} p={cool > 0.5 ? Math.max(P ? 0.3 : 0.4, cool) : rise} t={t} reduced={reduced} thick={0.8} c={WARN} speed={36} />)
    if (!P) g.push(<AirStream key="heat2" pts={cool > 0.5 ? [[142, 262], [142, 212], [190, 172], [254, 160]] : [[142, 262], [142, 194]]} wavy o={rise * calm} p={cool > 0.5 ? Math.max(0.4, cool) : rise} t={t + 0.6} reduced={reduced} thick={0.8} c={WARN} speed={36} />)
    g.push(<Dev key="core" type="switch" x={core[0]} y={core[1]} t={t} reduced={reduced} stroke={PRI} />)
    g.push(<Txt key="cn" x={core[0]} y={core[1] + 48} s={P ? 19 : 20} w={800}>CoreSW</Txt>)
    // the heat leaves the room, bigger on «remove»
    if (cool > 0.5) {
      const out = P ? [[100, 88], [100, 40]] : [[336, 108], [336, 52]], out2 = P ? [[150, 88], [150, 40]] : [[368, 108], [368, 52]]
      g.push(<AirStream key="out" pts={out} wavy o={pp(A, 'cooling0', 0.5, 1) * calm} t={t} reduced={reduced} speed={34} thick={big} c={WARN} />)
      g.push(<AirStream key="out2" pts={out2} wavy o={big * calm} t={t + 0.4} reduced={reduced} speed={34} thick={1} c={WARN} />)
    }
    g.push(<Aircon key="ac" x={ac[0]} y={ac[1]} on={cool} hi={bmp(A, 'cooling0', 1.4) + bmp(A, 'cooling2', 1.8) + bmp(A, 'remove2', 1.4)} />)
    const lx = P ? 130 : 320, ly = P ? 172 : 194, u2 = 'British thermal unit'
    g.push(<Txt key="u1" x={lx} y={ly} s={P ? 22 : 24} w={900} o={pp(A, 'btus0', 0.2)}>BTU/h</Txt>)
    g.push(<Txt key="u2" x={lx} y={ly + 27} s={P ? 19 : 20} w={700} fill={SEC}>{typ(u2, tpc(A, 'thermal0', u2))}</Txt>)
    // PoE: heat out at the phone and the access points
    const poe = pp(A, 'poe3', 0.7), ph = pp(A, 'phone3', 0.35), out = pp(A, 'phone3', 0.5, 0.3)
    if (poe > 0.001) {
      const ends = P ? [[318, 238], [440, 238]] : [[72, 456], [196, 456]]
      ends.forEach(([ex, ey], i) => {
        const sx = core[0] + (i ? 52 : -52), y0 = core[1] + (P ? 20 : 20), midY = P ? 200 : 372
        const pts = [[sx, y0], [sx, P ? 204 : midY], [ex, P ? 204 : midY], [ex, ey - (i ? 28 : 24)]]
        g.push(<Wire key={`p${i}`} pts={pts} t={t} reduced={reduced} p={poe} on={poe} gap={24} speed={52} w={3.6} />)
        if (i) g.push(<Dev key="ap" type="ap" x={ex} y={ey} s={P ? 0.72 : 0.86} t={t} reduced={reduced} stroke={PRI} o={0.35 + 0.65 * ph} />)
        else g.push(<g key="ph" opacity={0.35 + 0.65 * ph}><GlyphAt kind="deskphone" x={ex} y={ey} s={P ? 1.05 : 1.25} c={PRI} /></g>)
        g.push(<Txt key={`pn${i}`} x={P ? (i ? ex - 32 : ex - 62) : ex} y={P ? ey + 7 : ey + 46} s={P ? 19 : 20} w={700} fill={SEC} anchor={P ? 'end' : 'middle'} o={ph}>{i ? (P ? 'APs' : 'access points') : 'phone'}</Txt>)
        g.push(<HeatWaves key={`hw${i}`} x={ex + (P ? (i ? 38 : -48) : 46)} y={ey + 14} n={2} dx={16} h={20} o={out} t={t} reduced={reduced} />)
      })
    }
    const pic = g.splice(0)
    // ---- the rows, under one × 3.4 for the arrow column
    const ys = P ? [334, 394, 454, 524] : [160, 220, 280, 340], x0 = P ? 40 : 460, ax = P ? 274 : 706, vx = P ? 308 : 740, s = P ? 21 : 22
    const rows = [
      ['1 W', 'one1', 0, '3.41 BTU/h', 'point1'], ['1,000 W', 'thousand1', 0, '≈ 3,400 BTU/h', 'thirtyfour1'],
      ['bigger rack: 2,400 W', 'bigger2', 1, '≈ 8,200 BTU/h', 'eightytwo2'], ['MDF: 930 W', 'mdf3', 0, '≈ 3,200 BTU/h', 'thirtytwo3'],
    ]
    rows.forEach(([a, ka, grey, b, kb], i) => {
      const y = ys[i], on = pp(A, ka, 0.2), k = pp(A, kb, 0.3), w = P ? 474 : 480, c = PRI, ro = grey ? 1 - 0.45 * pp(A, 'mdf3', 0.4) : 1 // the bigger rack steps back once ours is the subject
      if (i === 3) g.push(<rect key="ours" x={x0 - 12} y={y - 29} width={w} height="42" rx="9" fill={SURF} stroke={PRI} strokeWidth="2.6" opacity={on} />)
      g.push(<Glow key={`g${i}`} x={vx - 6} y={y - 24} w={bw(b, s) + 8} h={32} k={bmp(A, kb, 1.4) + (i === 2 ? bmp(A, 'remove2', 1.4) : 0)} />)
      g.push(<Txt key={`a${i}`} x={x0} y={y} s={s} w={800} anchor="start" fill={c} o={ro}>{typ(a, tpc(A, ka, a, 0, 34))}</Txt>)
      g.push(<path key={`r${i}`} d={`M ${ax} ${y - 7} L ${ax + 22} ${y - 7} M ${ax + 14} ${y - 14} L ${ax + 22} ${y - 7} L ${ax + 14} ${y}`} fill="none" stroke={c} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" opacity={k * ro} />)
      g.push(<Txt key={`v${i}`} x={vx} y={y} s={s} w={900} anchor="start" fill={c} o={k * ro}>{b}</Txt>)
    })
    const mx = ax + 11, my = P ? 292 : 112, ms = P ? 32 : 38
    g.push(<Glow key="mg" x={mx - ms * 1.6} y={my - ms * 0.92} w={ms * 3.2} h={ms * 1.2} k={bmp(A, 'remember1', 1.6, 0.2) + bmp(A, 'times2', 1.8)} />)
    g.push(<Txt key="m" x={mx} y={my} s={ms} w={900} o={pp(A, 'remember1', 0.35)}>× 3.4</Txt>)
    const os = 'overestimate = safe', oy = ys[3] + (P ? 42 : 46)
    g.push(<Txt key="os" x={x0} y={oy} s={P ? 20 : 21} w={700} anchor="start">{typ(os, tpc(A, 'overestimate3', os, 0, 30))}</Txt>)
    g.push(<OkDot key="ok" x={x0 + bw(os, P ? 20 : 21) + 18} y={oy - 7} r={P ? 11 : 13} o={pp(A, 'safe3', 0.2)} />)
    els.push(<g key="pic" opacity={picO}><g transform={`translate(${hx} ${hy}) scale(${hz})`}>{pic}</g>{g}</g>)
  }
  // ---- b4: two plans, one clip
  const shO = 1 - pp(A, 'form4', 0.35), S1 = P ? [90, 92, 330, 214] : [180, 110, 290, 300], S2 = P ? [90, 350, 330, 214] : [494, 110, 290, 300]
  if (A.b >= 4 && shO > 0.001) {
    const dev = pp(A, 'device4', 0.45), ad = pp(A, 'added4', 0.5)
    const p1 = [P ? 170 : 325, P ? 234 : 290], p2 = [P ? 170 : 639, P ? 488 : 290]
    els.push(
      <g key="plans" opacity={shO}>
        <PlanSheet x={S1[0]} y={S1[1]} w={S1[2]} h={S1[3]} title="power plan" tp={pp(A, 'power4', 0.3, 0.4)} o={pp(A, 'power4', 0.35, 0.3)} s={P ? 21 : 23}>
          <StoryGlyph kind="power" x={P ? 352 : 325} y={P ? 236 : 210} s={P ? 1.3 : 1.4} />
          <Dev type="switch" x={p1[0] + (P ? 10 : 0)} y={p1[1] - (1 - dev) * 34 + (P ? 0 : 20)} t={t} reduced={reduced} stroke={PRI} o={dev} />
        </PlanSheet>
        <PlanSheet x={S2[0]} y={S2[1]} w={S2[2]} h={S2[3]} title="cooling plan" tp={pp(A, 'cooling4', 0.3, 0.15)} o={pp(A, 'cooling4', 0.35)} s={P ? 21 : 23}>
          <Aircon x={P ? 340 : 639} y={P ? 494 : 212} on={1} />
          <HeatWaves x={p2[0] - (P ? 20 : 44)} y={p2[1] + (P ? 22 : 46)} n={P ? 4 : 5} dx={22} h={30} s={1.25} o={ad} t={t} reduced={reduced} />
        </PlanSheet>
        <ShopGlyph kind="clip" x={P ? 255 : 480} y={P ? 329 : 262} s={P ? 1.7 : 1.9} rot={P ? 90 : 0} o={pp(A, 'together4', 0.3)} />
      </g>,
    )
  }
  // the form
  const fO = pp(A, 'form4', 0.35, 0.3)
  if (fO > 0.001) {
    const dim = pp(A, 'healthy4', 0.5), v = i => pp(A, 'form4', 0.25, 0.55 + i * 0.3)
    const row = (value, i) => ({ value: `${value} ✓`, valueO: v(i), glossO: 1 })
    els.push(<g key="form" opacity={1 - 0.6 * dim}><FacForm P={P} o={fO} rows={[row('15U → 24U cabinet', 0), row('7.75 A of 12 A', 1), row('≈ 3,200 BTU/h', 2)]} dana={{ value: 'keeps running ✓', valueO: v(3) }} hi={bmp(A, 'form4', 1.6, 1.8)} /></g>)
    const lv = 0.4 + 0.35 * pp(A, 'air4', 0.5)
    if (P) els.push(<g key="th" transform="translate(270 618) rotate(90)"><Thermo x={0} y={0} s={1.9} k={lv} o={dim} /></g>)
    else els.push(<Thermo key="th" x={846} y={270 + 40 * (1 - dim)} s={3.4} k={lv} o={dim} />)
  }
  return <g>{els}</g>
}

// ====================================================================================================================
// feeds — A and B feeds (`ab-feeds`)
// ====================================================================================================================
// FeedPair geometry. Desktop: lanes run left → right into the device; phone: columns run top → bottom.
function feedGeo(P) {
  if (P) {
    const col = x => ({ br: [x, 130], ups: [x, 214], pdu: [x, 296] })
    return {
      srv: { x: 106, y: 440, w: 328, h: 104 }, psu: [[150, 464], [390, 464]], psuIn: [[150, 446], [390, 446]], psuName: [[150, 504], [390, 504]], core: [236, 468, 68, 50],
      inner: [[[172, 460], [252, 460], [252, 468]], [[368, 460], [288, 460], [288, 468]]],
      A: col(150), B: col(390), one: col(270), src: 104, half: { br: 27, ups: 25, pdu: 15 },
    }
  }
  const row = y => ({ br: [130, y], ups: [320, y], pdu: [510, y] })
  return {
    srv: { x: 700, y: 196, w: 190, h: 128 }, psu: [[724, 230], [724, 290]], psuIn: [[702, 230], [702, 290]], psuName: [[752, 235], [752, 299]], core: [838, 234, 40, 52],
    inner: [[[746, 247], [838, 247]], [[746, 273], [838, 273]]],
    A: row(170), B: row(350), one: row(260), half: { br: 20, ups: 38, pdu: 48 },
  }
}
// the wire segments of one lane. cords = PSU indexes this lane's PDU feeds; ups false = breaker straight to the PDU.
function laneSegs(P, G, L, cords, noUps) {
  const h = G.half, a = (n, d) => (P ? [L[n][0], L[n][1] + d * h[n]] : [L[n][0] + d * h[n], L[n][1]])
  const inn = P ? [[L.br[0], L.br[1] - h.br - 1], a('br', -1)] : [[L.br[0] - 66, L.br[1]], a('br', -1)]
  const cord = i => {
    const s = a('pdu', 1), e = G.psuIn[i], same = P ? Math.abs(s[0] - e[0]) < 4 : Math.abs(s[1] - e[1]) < 4
    if (same) return [s, e]
    if (P) { const my = (s[1] + e[1]) / 2; return [[s[0] + (i ? 14 : -14), s[1]], [s[0] + (i ? 14 : -14), my], [e[0], my], e] }
    const mx = 620, off = L.br[1] === 260 ? (i ? 8 : -8) : 0
    return [[s[0], s[1] + off], [mx, s[1] + off], [mx, e[1]], e]
  }
  return { inn, bu: [a('br', 1), a('ups', -1)], up: [a('ups', 1), a('pdu', -1)], bp: [a('br', 1), a('pdu', -1)], cords: cords.map(i => [i, cord(i)]), noUps }
}
// one lane: st = { o, pduO, brO, upsO, live (power from the building), flip, charge, batt, pduDead, upsDead, brDead, out (power leaves the PDU), hi, warm }
function Lane({ P, G, L, cords, st = {}, t, reduced, cordP = 1 }) {
  const o = st.o ?? 1
  if (!(o > 0.001)) return null
  const S = laneSegs(P, G, L, cords)
  const brO = st.brO ?? 1, upsO = st.upsO ?? 1, pduO = st.pduO ?? 1
  const live = st.live ?? 1, mid = st.mid ?? live, out = st.out ?? mid
  return (
    <g opacity={o}>
      <Wire pts={S.inn} t={t} reduced={reduced} o={brO * (P ? 0 : 1)} on={1} gap={22} />
      <Wire pts={S.bp} t={t} reduced={reduced} o={brO * (1 - upsO)} on={live} warm={st.warm} />
      <Wire pts={S.bu} t={t} reduced={reduced} o={brO * upsO} on={live} />
      <Wire pts={S.up} t={t} reduced={reduced} o={upsO} on={mid} />
      {S.cords.map(([i, pts]) => <Wire key={i} pts={pts} t={t} reduced={reduced} o={pduO} p={cordP} on={Array.isArray(out) ? out[i] : out} />)}
      <Breaker x={L.br[0]} y={L.br[1]} o={brO} flip={st.flip} warm={st.warm} hi={st.brHi} dead={st.brDead} />
      <UpsBox x={L.ups[0]} y={L.ups[1]} o={upsO} charge={st.charge ?? 1} batt={st.batt} hi={st.upsHi} dead={st.upsDead} />
      <PduStrip x={L.pdu[0]} y={L.pdu[1]} o={pduO} lit={st.pduLit ?? mid} hi={st.pduHi} dead={st.pduDead} />
    </g>
  )
}
// the server with two power supplies. psu [2] = 0..1 lit; dead [2] = a red ✕; in [2] = power flows from the supply inside;
// lit = the server itself; stack = ghost devices behind it ("the whole rack")
function TwoPsuServer({ P, G, o = 1, lit = 1, psu = [1, 1], psuHi = [0, 0], dead = [0, 0], inFlow = [0.6, 0.6], names = [1, 1], stack = 0, name = 1, t, reduced, off = 0 }) {
  if (!(o > 0.001)) return null
  const { x, y, w, h } = G.srv, [cx, cy, cw, ch] = G.core
  const k = 0.35 + 0.65 * clamp(lit)
  const leds = P ? [0, 1, 2, 3] : [0, 1, 2]
  return (
    <g opacity={o} data-obj="server">
      {stack > 0.001 && [2, 1].map(i => <rect key={i} x={x + i * (P ? 0 : 9)} y={y + i * (P ? 9 : 9)} width={w} height={h} rx="10" fill={SURF} stroke={SEC} strokeWidth="2.2" opacity={stack * k} />)}
      <rect x={x} y={y} width={w} height={h} rx="10" fill={SURF} stroke={PRI} strokeWidth="3" strokeOpacity={k} />
      {[0, 1].map(i => <Wire key={i} pts={G.inner[i]} t={t} reduced={reduced} on={inFlow[i]} gap={20} speed={40} w={3} />)}
      <g opacity={k}>
        <rect x={cx} y={cy} width={cw} height={ch} rx="5" fill={lit > 0.5 ? tint(OK, 22) : BG} stroke={PRI} strokeWidth="2.4" />
        {leds.map(i => <rect key={i} x={P ? cx + 9 + i * 14 : cx + 9} y={P ? cy + 20 : cy + 9 + i * 14} width={P ? 8 : 22} height={P ? 10 : 6} rx="2" fill={OK} opacity={lit > 0.5 ? (reduced ? 0.9 : 0.4 + 0.6 * Math.abs(Math.sin(t * (2 + i * 0.7) + i))) : 0} />)}
      </g>
      {[0, 1].map(i => {
        const [px, py] = G.psu[i], [nx, ny] = G.psuName[i], on = clamp(psu[i])
        return (
          <g key={i}>
            <Glow x={px - 22} y={py - 18} w={44} h={36} k={psuHi[i]} c={OK} />
            <g opacity={0.4 + 0.6 * on}>
              <rect x={px - 22} y={py - 18} width="44" height="36" rx="5" fill={on > 0.5 ? tint(OK, 26) : BG} stroke={PRI} strokeWidth="2.6" />
              <path d={`M ${px - 5} ${py - 8} L ${px - 5} ${py + 8} M ${px + 5} ${py - 8} L ${px + 5} ${py + 8}`} stroke={PRI} strokeWidth="3" strokeLinecap="round" />
            </g>
            {names[i] > 0.001 && <Txt x={nx} y={ny} s={P ? 19 : 20} w={800} anchor={P ? 'middle' : 'start'}>{typ(`PSU ${i + 1}`, names[i])}</Txt>}
            {dead[i] > 0.001 && <XBadge x={px + (P ? (i ? 22 : -22) : -20)} y={py - 18} s={0.72} o={dead[i]} />}
          </g>
        )
      })}
      {name > 0.001 && <Txt x={x + w / 2} y={P ? y + h - 8 : y - 14} s={P ? 19 : 20} w={700} fill={SEC} o={name}>server</Txt>}
      {off > 0.001 && <TagPill x={P ? 270 : x + w / 2} y={P ? y - 30 : y - 26} text="everything is off" anchor="middle" fault={1} o={off} />}
    </g>
  )
}
function AbFeeds({ A, P }) {
  const G = feedGeo(P), t = clock(A), reduced = A.reduced, fs = P ? 19 : 20
  const els = []
  // ---- b6 recap takes the stage under the exam card
  const recapIn = pp(A, 'amps6', 0.4, 0.35), oldO = 1 - pp(A, '#6', 0.35)
  // ---- b0: the server alone, large in the middle; it moves to its place when the first PDU is named
  const same = pp(A, 'same1', 0.35), big = 1 - pp(A, 'same1', 0.55)
  const C = P ? { from: [270, 492], to: [270, 372], z: 1.28 } : { from: [795, 260], to: [510, 272], z: 1.8 }
  const hz = mix(1, C.z, big), hx = mix(C.from[0], C.to[0], big) - C.from[0] * hz, hy = mix(C.from[1], C.to[1], big) - C.from[1] * hz
  const hero = kids => <g transform={`translate(${hx} ${hy}) scale(${hz})`}>{kids}</g>
  const heroEls = []

  // ---- power states
  const dies = pp(A, 'dies0', 0.25), revive = pp(A, 'same1', 0.3)
  const dead1 = dies * (1 - revive)
  const dark1 = pp(A, 'dark1', 0.3), relight2 = pp(A, 'circuit2', 0.3, 0.75)
  const oneDark = dark1 * (1 - pp(A, 'different2', 0.01, 0.35))
  // b2: lane A fails piece by piece
  const loseP = pp(A, 'lose2', 0.25, 0.25), loseU = pp(A, 'ups2k2', 0.25), loseC = pp(A, 'circuit2k2', 0.25), heal3 = pp(A, 'split3', 0.35)
  const upsGone = pp(A, 'noups3', 0.4)
  // b3: A trips, B climbs, B trips
  const aFlip = pp(A, 'trips3', 0.25), climb = pp(A, 'twenty3', 0.6), bFlip = pp(A, 'trips3k2', 0.25, 0.1)
  const bDark = pp(A, 'trips3k2', 0.3, 0.55), fix4 = pp(A, 'true4', 0.35)
  // b4: one feed alone, then the other
  const a4 = pp(A, 'eleven4', 0.25), swapA = pp(A, 'either4', 0.25, 1.1), swapB = pp(A, 'either4', 0.25, 1.45)
  const m5 = pp(A, 'mdf5', 0.4), two = pp(A, 'different2', 0.35, 0.35) * (1 - m5)

  // ---- the server
  const aLive = pp(A, 'circuit2', 0.25, 0.5) // both circuits come up
  const aOut2 = 1 - loseP * (1 - heal3)
  const aOut = aLive * aOut2 * (1 - aFlip * (1 - fix4)) * (1 - a4 * (1 - swapA))
  const bOut = aLive * (1 - bFlip * (1 - fix4)) * (1 - swapB)
  const early = 1 - pp(A, 'different2', 0.01, 0.3)
  const psu1 = early > 0.5 ? (1 - dead1) * (1 - oneDark) : aOut
  const psu2 = early > 0.5 ? 1 - oneDark : bOut
  const lit = early > 0.5 ? 1 - oneDark : Math.max(aOut, clamp(bOut)) * (relight2 > 0.02 ? 1 : 0) * (1 - (bDark > 0.4 ? bDark * (1 - fix4) : 0))
  const flowIn = [psu1 * (pp(A, 'carries0', 0.3) > 0 || A.b > 0 ? 1 : 0.001), psu2 * Math.max(pp(A, 'carries0', 0.3), A.b > 0 ? 1 : 0)]
  // cords' stubs in b0: the supplies have power from somewhere off the picture
  const stubO = 1 - same
  const stub = i => (P ? [[G.psuIn[i][0], 388], G.psuIn[i]] : [[628, G.psuIn[i][1]], G.psuIn[i]])
  if (stubO > 0.001) [0, 1].forEach(i => heroEls.push(<Wire key={`stub${i}`} pts={stub(i)} t={t} reduced={reduced} o={stubO} on={1} gap={20} />))
  const plugQ = pp(A, 'plug0', 0.18) * stubO
  if (plugQ > 0.001) [0, 1].forEach(i => { const [x, y] = stub(i)[0]; heroEls.push(<Qmark key={`q${i}`} x={x - (P ? 0 : 14)} y={y - (P ? 14 : 0)} s={0.86} o={plugQ} />) })

  // ---- b1: both cords in one PDU
  const oneO = pp(A, 'same1', 0.4, 0.4) * (1 - pp(A, 'different2', 0.35))
  if (oneO > 0.001) {
    const flip = pp(A, 'breaker1', 0.25, 0.15), drain = pp(A, 'minutes1', 1.35, 0, lin)
    els.push(<Lane key="one" P={P} G={G} L={G.one} cords={[0, 1]} t={t} reduced={reduced} cordP={pp(A, 'same1', 0.6, 0.55)}
      st={{ o: oneO, flip, live: 1 - flip, mid: 1 - dark1, charge: 1 - 0.18 * pp(A, 'breaker1', 2.4, 0.4, lin) - 0.82 * drain, batt: flip * (1 - dark1), pduHi: io(A, 'itself1', 'breaker1', 0.3, 0.3), upsHi: io(A, 'ups1', 'breaker1', 0.3, 0.3), upsDead: dark1, pduDead: dark1 }} />)
    const nm = (n, text, k, d) => { const [x, y] = G.one[n]; return P ? <Txt key={`n${n}`} x={x - (n === 'br' ? 34 : n === 'ups' ? 52 : 62)} y={y + 7} s={fs} w={700} anchor="end" fill={SEC} o={oneO * pp(A, k, 0.3, d)}>{text}</Txt> : <Txt key={`n${n}`} x={x} y={y + 54} s={fs} w={700} fill={SEC} o={oneO * pp(A, k, 0.3, d)}>{text}</Txt> }
    els.push(nm('br', 'breaker', 'same1', 0.6), nm('ups', 'UPS', 'same1', 0.7), nm('pdu', 'PDU', 'same1', 0.8))
    const tripO = oneO * pp(A, 'breaker1', 0.25, 0.3)
    els.push(<Txt key="trip1" x={P ? 306 : 130} y={P ? 137 : 214} s={fs} w={800} anchor={P ? 'start' : 'middle'} fill={FAULT_TEXT} o={tripO}>tripped</Txt>)
    const minO = oneO * io(A, 'minutes1', 'dark1', 0.3, 0.25)
    els.push(<Txt key="min1" x={P ? 322 : 320} y={P ? 221 : 220} s={fs} w={800} anchor={P ? 'start' : 'middle'} o={minO}>minutes left</Txt>)
  }
  const okO = io(A, 'covers1', 'itself1', 0.25, 0.3)

  // ---- b2–b4: two lanes
  if (two > 0.001) {
    const upsO = pp(A, 'ups2', 0.4) * (1 - upsGone)
    const brO = pp(A, 'circuit2', 0.35)
    const each = i => bmp(A, 'each4', 0.9, i * 0.75) + bmp(A, 'paths2', 1.0, 0)
    const failA = 1 - heal3
    els.push(<Lane key="A" P={P} G={G} L={G.A} cords={[0]} t={t} reduced={reduced} st={{
      o: two, brO, upsO, flip: Math.max(loseC * failA, aFlip * (1 - fix4), a4 * (1 - swapA)),
      live: aLive * (1 - loseC * failA) * (1 - aFlip * (1 - fix4)) * (1 - a4 * (1 - swapA)), mid: aLive * (1 - Math.max(loseU, loseC) * failA) * (1 - aFlip * (1 - fix4)) * (1 - a4 * (1 - swapA)), out: aOut, pduLit: aOut,
      pduDead: 1 - (brO > 0.5 ? aOut : 1), upsDead: loseU * failA, brDead: loseC * failA * 0.4, brHi: each(0), pduHi: each(0), upsHi: each(0) * upsO,
    }} />)
    els.push(<Lane key="B" P={P} G={G} L={G.B} cords={[1]} t={t} reduced={reduced} st={{
      o: two, brO, upsO, flip: Math.max(bFlip * (1 - fix4), swapB), live: aLive * bOut, out: aLive * bOut, pduLit: aLive * bOut, pduDead: aLive > 0.5 ? 1 - bOut : 0,
      warm: pp(A, 'heats3', 1.0) * (1 - pp(A, 'trips3k2', 1.2, 0.5)) * (1 - fix4), brHi: each(1), pduHi: each(1), upsHi: each(1) * upsO,
    }} />)
    // red ✕ on each lost part of lane A (b2)
    const lx = (k, n) => k * two * (1 - heal3) > 0.001 && els.push(<XBadge key={`lx${n}`} x={G.A[n][0] + (n === 'pdu' ? 44 : 34)} y={G.A[n][1] - (n === 'pdu' ? 16 : 24)} s={0.68} o={k * two * (1 - heal3)} />)
    lx(loseP, 'pdu'); lx(loseU, 'ups')
    // the shared names between the lanes
    const nm = (n, text, o) => o > 0.001 && els.push(<Txt key={`mid-${n}`} x={P ? 270 : G.A[n][0]} y={P ? G.A[n][1] + 7 : 258} s={fs} w={700} fill={SEC} o={o * two}>{text}</Txt>)
    nm('pdu', P ? 'PDU' : 'PDUs', 1); nm('br', P ? 'breaker' : 'breakers', brO * (1 - pp(A, P ? 'ten3' : 'eleven4', 0.3))); nm('ups', P ? 'UPS' : 'UPSs', upsO)
    els.push(<Txt key="ideally" x={P ? 270 : 320} y={P ? 245 : 284} s={fs} w={800} o={upsO * two * pp(A, 'ups2', 0.3, 0.3)}>ideally</Txt>)
    els.push(<Txt key="fa" x={P ? 150 : 50} y={P ? 90 : 122} s={P ? 20 : 22} w={800} anchor={P ? 'middle' : 'start'} o={pp(A, 'feed2', 0.25) * two}>A feed</Txt>)
    els.push(<Txt key="fb" x={P ? 390 : 50} y={P ? 90 : 312} s={P ? 20 : 22} w={800} anchor={P ? 'middle' : 'start'} o={pp(A, 'feed2k2', 0.25) * two}>B feed</Txt>)
    // readings
    const rd = (key, L, text, o, tone, dy = 0, hi = 0) => o > 0.001 && els.push(<OnPill key={key} x={P ? L.br[0] + 32 : L.br[0]} y={P ? L.br[1] + (dy ? 22 : -6) : L.br[1] + 56 + dy} text={text} s={fs} w={800} anchor={P ? 'start' : 'middle'} fill={tone ? FAULT_TEXT : PRI} o={o * two} hi={hi} pad={5} />)
    const ten = pp(A, 'ten3', 0.3) * (1 - fix4), overB = pp(A, 'sixteen3', 0.3)
    rd('ra', G.A, '10 A', ten * (1 - aFlip), 0)
    const bA = Math.round(mix(10, 20, climb))
    rd('rb', G.B, `${bA} A`, ten * (1 - bFlip), overB > 0.5 && bFlip < 0.5, 0, bmp(A, 'twenty3', 1.2))
    rd('mx', G.B, 'max 16 A', overB * (1 - bFlip) * (1 - fix4), 0, 26)
    els.push(<Txt key="can" x={P ? 420 : 130} y={P ? 137 : 406} s={fs} w={800} anchor={P ? 'start' : 'middle'} fill={FAULT_TEXT} o={io(A, 'trips3k2', 'true4', 0.25, 0.25, 0.25) * two}>can trip</Txt>)
    rd('ra4', G.A, '≈ 11.5 A', swapA)
    rd('rb4', G.B, '≈ 11.5 A', a4 * (1 - swapB), 0, 0, bmp(A, 'eleven4', 1.0, 0.2))
    rd('mb4', G.B, 'max 16 A', a4 * (1 - swapB), 0, 26); rd('ma4', G.A, 'max 16 A', swapA, 0, 26)
    const okx = L => (P ? [L.br[0] + 32 + 66, L.br[1] - 34] : [L.br[0] + 62, L.br[1] + 49])
    els.push(<OkDot key="okb" x={okx(G.B)[0]} y={okx(G.B)[1]} r={11} o={pp(A, 'either4', 0.2) * (1 - swapB) * two} />)
    els.push(<OkDot key="oka" x={okx(G.A)[0]} y={okx(G.A)[1]} r={11} o={pp(A, 'either4', 0.2, 1.45) * two} />)
    // the clock while breaker B heats
    const hs = since(A, 'heats3')
    els.push(<ClockFace key="clk" x={P ? 480 : 230} y={P ? 90 : 312} r={P ? 15 : 17} o={io(A, 'heats3', 'dark3', 0.3, 0.3)} turn={Number.isFinite(hs) ? hs * 0.9 : 3} />)
  }
  // ---- the server (b0–b4)
  const srvO = 1 - m5
  heroEls.push(<TwoPsuServer key="srv" P={P} G={G} o={srvO} t={t} reduced={reduced} lit={lit} psu={[psu1, psu2]} dead={[dead1, 0]} psuHi={[bmp(A, 'two0', 1.4), bmp(A, 'two0', 1.4, 0.15)]}
    names={[tpc(A, 'psus0', 'PSU 1'), tpc(A, 'psus0', 'PSU 2', 0.2)]} inFlow={flowIn} name={1 - pp(A, 'every3', 0.3)} stack={pp(A, 'every3', 0.5)} off={io(A, 'dark3', 'true4', 0.25, 0.25)} />)
  els.push(<g key="hero">{hero(heroEls)}</g>)
  if (okO > 0.001) [0, 1].forEach(i => els.push(<OkDot key={`ok${i}`} x={P ? (i ? 412 : 128) : 822} y={P ? 446 : (i ? 292 : 228)} o={okO} r={11} />))
  els.push(<OkDot key="run" x={P ? 270 : 890} y={P ? 440 : 196} r={14} o={io(A, 'running2', 'split3', 0.2, 0.25)} />)
  const tag = pp(A, 'every3', 0.35, 0.2) * srvO
  if (tag > 0.001) {
    if (P) els.push(<Txt key="tag" x={270} y={586} s={19} w={700} o={tag}>the whole rack, two cords each</Txt>)
    else els.push(<Txt key="tag1" x={804} y={372} s={20} w={700} o={tag}>the whole rack,</Txt>, <Txt key="tag2" x={804} y={398} s={20} w={700} o={tag}>two cords each</Txt>)
  }
  // ---- top chip
  const c120 = 'bigger rack at 120 V, no UPS', c208 = 'bigger rack at 208 V, no UPS'
  els.push(<TopChip key="c1" P={P} text={c120} p={mix(20 / c120.length, 1, tpc(A, 'noups3', ', no UPS', 0, 22))} o={io(A, 'split3', 'eight4', 0.3, 0.2)} />)
  els.push(<TopChip key="c2" P={P} text={c208} o={io(A, 'eight4', 'mdf5', 0.3, 0.3, 0.2)} glow={bmp(A, 'eight4', 1.2, 0.2)} />)
  els.push(<TopChip key="c3" P={P} text="MDF: one circuit" o={pp(A, 'mdf5', 0.3, 0.4)} />)
  // ---- band
  const rx = P ? 270 : 480, ry = P ? 628 : 482
  els.push(<TagPill key="ls" x={rx} y={ry} text="load sharing ≠ redundancy" anchor="middle" warn={1} s={P ? 20 : 22} w={P ? 320 : 350} p={tpc(A, 'sharing3', 'load sharing ≠ redundancy', 0, 30)} o={io(A, 'sharing3', 'true4', 0.2, 0.25)} />)
  els.push(<TagPill key="rule" x={rx} y={ry} text="each feed: the whole load, alone" anchor="middle" s={P ? 20 : 22} w={P ? 370 : 410} p={tpc(A, 'whole4', 'each feed: the whole load, alone', 0, 26)} o={io(A, 'whole4', 'mdf5', 0.2, 0.25)} />)

  // ---- b5: the MDF, one lane with its UPS
  const from5 = els.length
  const mO = pp(A, 'mdf5', 0.4, 0.35)
  if (mO > 0.001) {
    const L = G.A, cs = P ? [150, 404] : [790, 170]
    const cv = since(A, 'covers5'), blip = Number.isFinite(cv) && !reduced ? clamp(cv / 0.2) * (1 - clamp((cv - 1.5) / 0.2)) : 0
    const flip = pp(A, 'trips5', 0.25, 0.1), out5 = Math.max(blip, flip)
    const cord = P ? [[150, 311], [150, 384]] : [[558, 170], [736, 170]]
    els.push(
      <g key="mdf" opacity={mO}>
        <Wire pts={cord} t={t} reduced={reduced} on={1} />
        <Lane P={P} G={G} L={L} cords={[]} t={t} reduced={reduced} st={{ live: 1 - out5, mid: 1, flip, batt: out5, charge: 1 - 0.08 * blip - 0.3 * pp(A, 'trips5', 2.4, 0.4, lin) - 0.48 * pp(A, 'minutes5', 2.6, 0, lin), upsHi: Math.max(blip * 0.8, bmp(A, 'minutes5', 1.2)), pduLit: 1 }} />
        <Dev type="switch" x={cs[0]} y={cs[1]} t={t} reduced={reduced} stroke={PRI} />
        {['br', 'ups', 'pdu'].map(n => <Txt key={n} x={P ? L[n][0] + (n === 'br' ? 32 : n === 'ups' ? 50 : 60) : L[n][0]} y={P ? L[n][1] + 7 : 222} s={fs} w={700} fill={SEC} anchor={P ? 'start' : 'middle'}>{{ br: 'breaker', ups: 'UPS', pdu: 'PDU' }[n]}</Txt>)}
        <Txt x={cs[0]} y={cs[1] + 46} s={fs} w={800}>CoreSW</Txt>
      </g>,
    )
    // the supply's own state, above the lane
    els.push(<Txt key="t5" x={P ? 182 : 130} y={P ? 161 : 130} s={fs} w={800} fill={FAULT_TEXT} anchor={P ? 'start' : 'middle'} o={pp(A, 'trips5', 0.25, 0.25) * mO}>tripped</Txt>)
    els.push(<Txt key="blk" x={P ? 200 : 320} y={P ? 247 : 130} s={fs} w={800} anchor={P ? 'start' : 'middle'} o={io(A, 'covers5', 'trips5', 0.25, 0.3) * mO}>{P ? 'on battery' : 'short outage: on battery'}</Txt>)
    els.push(<OkDot key="cvok" x={P ? 206 : 846} y={P ? 384 : 148} r={12} o={io(A, 'covers5', 'minutes5', 0.25, 0.3, 0.6)} />)
    els.push(<Txt key="min5" x={P ? 200 : 320} y={P ? 247 : 130} s={fs} w={800} anchor={P ? 'start' : 'middle'} o={pp(A, 'minutes5', 0.25) * mO}>minutes</Txt>)
    // lane B's place: a dashed outline, then the question
    const box = P ? { x: 326, y: 96, w: 180, h: 340 } : { x: 64, y: 304, w: 780, h: 92 }
    const nB = pp(A, 'no5', 0.4) * (1 - pp(A, 'second5', 0.35))
    els.push(<rect key="ghostB" {...{ x: box.x, y: box.y, width: box.w, height: box.h }} rx="14" fill="none" stroke={SEC} strokeWidth="2.6" strokeDasharray="9 7" opacity={nB * mO} />)
    els.push(<Txt key="noB" x={box.x + box.w / 2} y={box.y + box.h / 2 + 7} s={P ? 20 : 22} w={700} fill={SEC} o={nB * mO}>no B feed</Txt>)
    // what Dana will ask for, dashed because none of it exists yet: a second circuit, then a device with two power supplies
    const rq = pp(A, 'second5', 0.9, 0.1), rqO = pp(A, 'second5', 0.3) * mO, sup = pp(A, 'supplies5', 0.4), ask5 = pp(A, 'dana5', 0.3)
    const D = P ? [416, 414] : [790, 350], dash = { fill: SURF, stroke: WARN, strokeWidth: 2.8, strokeDasharray: '7 5' }
    const wB = P ? [[[416, 158], [416, 280]], [[416, 312], [416, 330], [438, 330], [438, 386]]] : [[[64, 350], [109, 350]], [[151, 350], [461, 350]], [[559, 350], [736, 350]]]
    const wA = P ? [[164, 312], [164, 344], [394, 344], [394, 386]] : [[560, 179], [640, 179], [640, 262], [772, 262], [772, 322]]
    if (rqO > 0.001) {
      const n = wB.length
      els.push(
        <g key="ask" opacity={rqO}>
          {wB.slice(0, n - 1).map((pts, i) => <path key={i} d={dOf(partialPts(pts, clamp(rq * (n - 1) - i)))} fill="none" stroke={WARN} strokeWidth="3.4" strokeDasharray="8 7" strokeLinecap="round" />)}
          <g opacity={pp(A, 'second5', 0.3, 0.2)}>
            <rect x={P ? 396 : 110} y={P ? 103 : 323} width="40" height="54" rx="6" {...dash} />
            <rect x={P ? 408 : 122} y={P ? 114 : 334} width="16" height="16" rx="4" fill={WARN} />
          </g>
          <g opacity={pp(A, 'second5', 0.3, 0.7)}>
            <rect x={P ? 368 : 462} y={P ? 281 : 335} width="96" height="30" rx="6" {...dash} />
            {[-22, -4, 14, 32].map(dx => <path key={dx} d={`M ${(P ? 416 : 510) + dx - 8} ${(P ? 296 : 350) - 4} l 0 8 m 6 -8 l 0 8`} stroke={WARN} strokeWidth="2.6" strokeLinecap="round" />)}
          </g>
          <OnPill x={P ? 416 : 306} y={P ? 226 : 357} text={P ? 'second circuit' : 'a second circuit'} s={P ? 20 : 23} w={800} o={pp(A, 'second5', 0.15)} pad={P ? 5 : 9} />
        </g>,
      )
      if (sup > 0.001) els.push(
        <g key="ask2" opacity={sup * mO}>
          {[wA, wB[n - 1]].map((pts, i) => <path key={i} d={dOf(partialPts(pts, pp(A, 'supplies5', 0.7, 0.15)))} fill="none" stroke={WARN} strokeWidth="3.4" strokeDasharray="8 7" strokeLinecap="round" />)}
          <rect x={D[0] - 54} y={D[1] - 28} width="108" height="56" rx="8" {...dash} />
          {[-22, 22].map(dx => (
            <g key={dx}>
              <rect x={D[0] + dx - 16} y={D[1] - 15} width="32" height="30" rx="4" fill={tint(WARN, 26)} stroke={PRI} strokeWidth="2.4" />
              <path d={`M ${D[0] + dx - 4} ${D[1] - 6} l 0 12 M ${D[0] + dx + 4} ${D[1] - 6} l 0 12`} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />
            </g>
          ))}
          <Txt x={P ? 510 : 790} y={D[1] + 54} s={P ? 20 : 21} w={800} anchor={P ? 'end' : 'middle'}>two power supplies</Txt>
        </g>,
      )
      els.push(<TagPill key="dn" x={P ? 270 : 480} y={P ? 526 : 472} text="Dana's next request" anchor="middle" warn={1} s={P ? 21 : 23} o={ask5 * mO} glow={bmp(A, 'dana5', 1.4)} />)
    }
  }
  if (P && els.length > from5) { const b5 = els.splice(from5); els.push(<g key="b5" transform="translate(0 62)">{b5}</g>) }
  // ---- b6: the recap above the exam card
  const out = [<g key="old" opacity={oldO}>{els}</g>]
  if (recapIn > 0.001) out.push(<FeedsRecap key="rec" A={A} P={P} o={recapIn} t={t} />)
  return <g>{out}</g>
}
// Three small pictures in the band above the exam card (the card covers y ≥ 296 on desktop, ≥ 170 on phones): the formula,
// the two limits, the two paths. Phones show one at a time in the same place.
function FeedsRecap({ A, P, o, t }) {
  const f = pp(A, 'amps6', 0.4, 0.3) * (P ? 1 - pp(A, 'eighty6', 0.3) : 1)
  const g = pp(A, 'eighty6', 0.35, P ? 0.3 : 0) * (P ? 1 - pp(A, 'supplies6', 0.3) : 1)
  const s = pp(A, 'supplies6', 0.35, P ? 0.3 : 0)
  const bar = (x0, x1, y, max, key) => {
    const lx = mix(x0, x1, 0.8), k = pp(A, key, 0.7)
    return (
      <g key={key}>
        <rect x={x0} y={y} width={x1 - x0} height="24" rx="5" fill={SURF} stroke={PRI} strokeWidth="2.4" />
        <rect x={x0 + 2} y={y + 2} width={Math.max(0, (lx - x0 - 2) * k)} height="20" rx="3" fill={tint('var(--accent-blue)', 60)} />
        <line x1={lx} y1={y - 6} x2={lx} y2={y + 30} stroke={PRI} strokeWidth="3" />
        <Txt x={x0 + 10} y={y - 9} s={19} w={800} anchor="start" o={1}>{`${max} A circuit`}</Txt>
        <Txt x={lx} y={y - 11} s={19} w={800} o={k}>{`${max * 0.8} A`}</Txt>
      </g>
    )
  }
  const sx = P ? 80 : 650, sy = P ? 72 : 100, dx = P ? 130 : 84
  const lane = (y, i, l) => {
    const k = pp(A, 'pdus6', 0.35, i * 0.2), c = pp(A, 'circuits6', 0.35, i * 0.2), X = [sx, sx + dx, sx + 2 * dx + (P ? 40 : 14)]
    return (
      <g key={l}>
        <Wire pts={[[X[0] + 16, y], [X[1] - 34, y]]} t={t} reduced={A.reduced} o={c} gap={18} />
        <Wire pts={[[X[1] + 34, y], [X[2] - 14, y]]} t={t} reduced={A.reduced} o={k} on={c} gap={18} />
        <Breaker x={X[0]} y={y} s={0.7} o={c} />
        <g opacity={k} transform={`translate(${X[1]} ${y}) scale(0.7)`}><PduStrip x={0} y={0} lit={c} /></g>
        <rect x={X[2] - 14} y={y - 14} width="28" height="28" rx="5" fill={tint(OK, 26)} stroke={PRI} strokeWidth="2.4" />
        <path d={`M ${X[2] - 4} ${y - 6} L ${X[2] - 4} ${y + 6} M ${X[2] + 4} ${y - 6} L ${X[2] + 4} ${y + 6}`} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />
      </g>
    )
  }
  return (
    <g opacity={o}>
      <g opacity={f}>
        <Txt x={P ? 270 : 165} y={P ? 100 : 130} s={26} w={800}>{P ? 'amps = watts ÷ volts' : 'amps ='}</Txt>
        {!P && <Txt x={165} y={166} s={26} w={800}>watts ÷ volts</Txt>}
      </g>
      <g opacity={g}>
        {P ? [bar(60, 250, 90, 20, 'sixteen6'), bar(290, 480, 90, 15, 'twelve6')] : [bar(330, 590, 100, 20, 'sixteen6'), bar(330, 590, 180, 15, 'twelve6')]}
      </g>
      <g opacity={s}>{lane(sy, 0, 'a')}{lane(sy + (P ? 56 : 80), 1, 'b')}</g>
    </g>
  )
}

registerAnims({
  'amps-rule': AmpsRule, // amps
  'volts-higher': VoltsHigher, // volts
  'ab-feeds': AbFeeds, // feeds
  'heat-btu': HeatBtu, // heat
})
