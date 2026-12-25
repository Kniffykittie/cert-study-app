'use client'
// Chapter 2.4 Part 1 scenes, file b: rack, types, sizing, aisles, ports (5).
// Source of truth: docs/video-plans/network-plus-2-4.md, the scenes' said → shown tables and Phone lines, plus Part 1's shared
// sections (Conventions, "Shared drawings — np-2-4.js"). Cue keys come from ch-2-4-lesson.js.
// - `rack-basics` (rack): RackElevation at 6U and at 42U, PersonFull
// - `rack-types` (types): KindArt (each kind from the front, the side and above), DepthView
// - `rack-sizing` (sizing): RackElevation, the five-step column, DepthInset
// - `hot-cold` (aisles): RackSide, AisleView, the rule card
// - `port-side` (ports): RackSide, PairView (the two airflow versions), WallCloset (the 12U wall cabinet cut from the side)
// Drawings that live here: PersonFull, KindArt, DepthView, DepthInset, RuleCard, GapSide, PairView, WallCloset, FanModule.
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { StoryGlyph } from '@/components/guide/lessonAnims/np-1-6'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { AirStream, AisleView, OnPill, OrderTracker, RackArt, RackElevation, RackSide, ShopGlyph, SideDevice, Thermo, aisleGeo, rackGeo, rackSideGeo } from '@/components/guide/lessonAnims/np-2-4'

const { Txt, XBadge, Check, Burst, tint, clamp, mix, bump } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)'
const lin = x => x
const smooth = x => x * x * (3 - 2 * x)
const fsOf = P => (P ? 19 : 20)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }

// ---------------------------------------------------------------------------------------------------------------------
// cue helpers (A.since is ±Infinity for a cue in another beat)
const secs = (A, k) => { const s = A.since(k); return Number.isFinite(s) ? s : -1 } // seconds since a cue of THIS beat, else −1
const io = (A, a, b, dIn = 0.4, dOut = 0.35, dlIn = 0, dlOut = 0) => A.p(a, dIn, dlIn) * (b ? 1 - A.p(b, dOut, dlOut) : 1)
const bmp = (A, k, dur = 1.3, delay = 0) => { const s = secs(A, k) - delay; return s >= 0 && !A.reduced ? bump(s, dur) : 0 }
// a glow that rises on its cue and falls after `hold` seconds (0 in every other beat)
const glow = (A, k, hold = 1.8, delay = 0) => { const s = secs(A, k) - delay; return s >= 0 ? clamp(Math.min(s / 0.3, (hold - s) / 0.4 + 1)) : 0 }
const tp = (A, k, text, delay = 0, rate = 26) => A.p(k, Math.max(0.25, String(text).length / rate), delay, lin)
// the phone tracker's pill holds the lane for 2.5 s after a ring or a tick
const lane = (A, k) => { const s = secs(A, k); return s >= 0 ? clamp(Math.min(s / 0.25, (2.8 - s) / 0.3)) : 0 }

// a label that types in; `whole` draws it at once
function Say({ A, k, x, y, P, s, w = 800, anchor = 'start', o = 1, delay = 0, whole, fill, children }) {
  const p = whole ? 1 : tp(A, k, children, delay)
  const op = whole ? A.p(k, 0.25, delay) : p > 0 ? 1 : 0
  return op * o > 0.001 ? <Txt x={x} y={y} s={s || fsOf(P)} w={w} anchor={anchor} o={op * o} fill={fill}>{typ(children, p)}</Txt> : null
}
const Pop = ({ A, k, x, y, r = 22, up, delay = 0 }) => { const s = secs(A, k) - delay; return s >= 0 ? <Burst x={x} y={y} s={s} r={r} reduced={A.reduced} up={up} /> : null }
// a measuring line with end ticks, drawn from its middle outwards
function Dim({ x0, x1, y, p = 1, o = 1, c = PRI }) {
  if (!(p > 0.001) || !(o > 0.001)) return null
  const m = (x0 + x1) / 2, h = ((x1 - x0) / 2) * p
  return <path d={`M ${m - h} ${y} L ${m + h} ${y} M ${m - h} ${y - 6} L ${m - h} ${y + 6} M ${m + h} ${y - 6} L ${m + h} ${y + 6}`} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" opacity={o} />
}
// a push pin: "this stays put" (a padlock means a real lock in this chapter)
function PinGlyph({ x, y, s = 1, o = 1, c = PRI }) {
  return o > 0.001 ? <g opacity={o} transform={`translate(${x} ${y}) rotate(24) scale(${s})`} stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" data-obj="pin"><path d="M 0 4 L 0 15" fill="none" /><path d="M -5 -13 L 5 -13 L 4 -5 L 9 3 L -9 3 L -4 -5 Z" fill={c} /></g> : null
}
// a standing person, `h` tall, feet at (x, y)
function PersonFull({ x, y, h, o = 1, c = PRI }) {
  if (!(o > 0.001)) return null
  const q = v => (v * h).toFixed(1)
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} fill={SURF} stroke={c} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" data-obj="person">
      <path d={`M ${-q(0.095)} ${-q(0.8)} Q 0 ${-q(0.855)} ${q(0.095)} ${-q(0.8)} L ${q(0.115)} ${-q(0.5)} L ${q(0.085)} ${-q(0.5)} L ${q(0.068)} ${-q(0.72)} L ${q(0.066)} 0 L ${q(0.012)} 0 L 0 ${-q(0.44)} L ${-q(0.012)} 0 L ${-q(0.066)} 0 L ${-q(0.068)} ${-q(0.72)} L ${-q(0.085)} ${-q(0.5)} L ${-q(0.115)} ${-q(0.5)} Z`} />
      <circle cx="0" cy={-q(0.935)} r={q(0.062)} />
    </g>
  )
}

// ====================================================================================================================
// rack — what a rack is
// ====================================================================================================================
function RackBasics({ A, P }) {
  const t = A.t, fs = fsOf(P)
  const R = P ? { x: 60, w: 312, y1: 460, u: 60, n: 6 } : { x: 300, w: 360, y1: 436, u: 56, n: 6 }
  const G = rackGeo(R)
  const big = 1 - A.p('slip3', 0.35)
  const swap = A.p('vendor1', 0.3), swap2 = A.p('vendor1', 0.45, 0.35)
  const ballO = io(A, 'golf1', 'switch2', 0.3, 0.3)
  const items = [
    { id: 'a', at: 4, h: 1, kind: 'switch', text: 'switch: vendor A', p: A.p('bolts0', 0.6), bolts: A.p('bolts0', 0.3, 0.6), o: 1 - swap, earHi: glow(A, 'ears0', 2.2), lights: 1 },
    { id: 'b', at: 4, h: 1, kind: 'switch', text: 'switch: vendor B', p: swap2, hi: glow(A, 'switch2', 1.5), artX: [G.x0 + (P ? 200 : 204), G.x1 - (P ? 24 : 28)] },
    { id: 'p', at: 5, h: 1, kind: 'patch', text: 'patch panel', p: A.p('every0', 0.6) },
    { id: 'ball', at: 3, h: 1, kind: 'ball', p: 1, o: ballO },
    { id: 's', at: 6, h: 1, kind: 'server', text: 'server', p: A.p('server2', 0.6) },
    { id: 'u', at: 1, h: 2, kind: 'ups', text: 'UPS', p: A.p('ups2', 0.6), hi: glow(A, 'battery2', 1.5), artX: A.on('battery2') ? undefined : [0, 1] },
  ]
  const dimO = A.p('nineteen0', 0.5) * (1 - A.p('height1', 0.4))
  const earO = A.p('ears0', 0.3) * (1 - A.p('vendor1', 0.3))
  const three = secs(A, 'three2'), threeO = three >= 0 ? clamp(Math.min(three / 0.25, (1.7 - three) / 0.3)) : 0
  const noteX = P ? 394 : 690
  // the 42U rack (b3, b4)
  const F = P ? { x: 60, w: 160, y1: 478, u: 9, n: 42 } : { x: 164, w: 140, y1: 440, u: 8.33, n: 42 }
  const GF = rackGeo(F)
  const full = A.p('slip3', 0.4, 0.35)
  const sums = 1 - A.p('nineteen4', 0.35)
  const sx = P ? 250 : 354, px = P ? 446 : 754
  const mid = (P ? 38 : 142) * A.p('nineteen4', 0.7, 0.1, smooth) // b4: the rack moves to the middle
  const sl = secs(A, 'thats4')
  const topU = sl >= 0 && !A.reduced ? (sl < 0.6 ? mix(42, 12, smooth(sl / 0.6)) : sl < 0.8 ? 12 : mix(12, 42, smooth(clamp((sl - 0.8) / 0.6)))) : 42
  const waistY = GF.top(24)
  const arrowed = A.p('u4', 0.3)
  return (
    <g>
      <OrderTracker P={P} fill={[1, 1]} teaching={A.on('three0') ? 2 : undefined} pPillO={lane(A, 'three0')} />
      {big > 0.001 && (
        <RackElevation P={P} t={t} reduced={A.reduced} {...R} o={big} frameP={A.p('frame0', 0.7)} railHi={glow(A, 'rails0', 1.6)} holes={A.p('drilled0', 0.6, 0, lin)}
          boltTurn={A.p('brackets0', 1.1, 0, lin) * 360} numbers={{ o: 1, p: A.p('height1', 0.9, 0, lin), hi: secs(A, 'measure2') >= 0 ? clamp(secs(A, 'measure2') / 1.5) : 0 }} items={items}
          bracket={{ from: 4, to: 4, p: A.p('one1', 0.4), o: 1, hi: glow(A, 'one1', 1.6) }}>
          {threeO > 0.001 && <rect x={G.x0 - 4} y={G.top(3) - 2} width={G.x1 - G.x0 + 8} height={3 * R.u + 4} rx="6" fill="none" stroke={WARN} strokeWidth="3.4" strokeDasharray="9 7" opacity={threeO} />}
        </RackElevation>
      )}
      {big > 0.001 && (
        <g opacity={big}>
          <Dim x0={G.x0} x1={G.x1} y={P ? 90 : 90} p={A.p('nineteen0', 0.5)} o={dimO} />
          <Say A={A} k="nineteen0" x={G.cx} y={P ? 80 : 80} P={P} anchor="middle" o={dimO} whole>19 inches</Say>
          {earO > 0.001 && (P
            ? <g opacity={earO}><path d={`M 84 292 L ${G.x0 + 9} 276`} stroke={SEC} strokeWidth="2.2" fill="none" /><Txt x={90} y={308} s={fs} w={800} anchor="start">ear</Txt></g>
            : <g opacity={earO}><path d={`M 262 262 L ${G.x0 + 6} 248`} stroke={SEC} strokeWidth="2.2" fill="none" /><Txt x={256} y={272} s={fs} w={800} anchor="end">ear</Txt></g>)}
          {(() => { const o = io(A, 'capital1', 'one1', 0.3, 0.3); return o > 0.001 ? <Txt x={P ? 440 : 760} y={P ? 268 : 262} s={76} w={900} o={o}>U</Txt> : null })()}
          <Say A={A} k="one1" x={noteX} y={P ? 242 : 236} P={P} delay={0.2}>{P ? '1U =' : '1U = 1.75 in'}</Say>
          {P && <Say A={A} k="one1" x={noteX} y={268} P={P} delay={0.5}>1.75 in</Say>}
          <Say A={A} k="fortyfour1" x={noteX} y={P ? 294 : 264} P={P} w={700}>≈ 44 mm</Say>
          <Say A={A} k="switch2" x={P ? 60 : noteX} y={P ? 506 : 330} P={P}>switch 1U</Say>
          <Say A={A} k="server2" x={P ? 270 : noteX} y={P ? 506 : 362} P={P}>server 1–2U</Say>
          <Say A={A} k="ups2" x={P ? 60 : noteX} y={P ? 540 : 394} P={P}>UPS 2–3U</Say>
        </g>
      )}
      {full > 0.001 && (
        <g opacity={full} transform={mid ? `translate(${mid.toFixed(1)} 0)` : undefined}>
          <RackElevation P={P} t={t} reduced={A.reduced} {...F} topSlide={topU} numbers={{ o: 1, only: topU < 41.9 ? [1] : [1, 42] }}
            items={[{ id: 'one', at: 8, h: 1, kind: 'blank', p: 1, o: A.p('standard4', 0.3), hi: glow(A, 'standard4', 3) }]}
            bracket={arrowed > 0.001
              ? { from: 1, to: topU, arrow: 1, o: arrowed, hi: glow(A, 'u4', 1.4) }
              : { from: 1, to: 42, p: A.p('space3', 0.8), bar: A.p('space3', 0.8), o: sums }} />
          {/* 42 inches is only the waist */}
          <g opacity={sums}>
            <PersonFull x={px} y={F.y1} h={F.y1 - GF.y0} o={A.p('waist3', 0.4)} />
            {A.on('waist3') && <line x1={F.x - 4} y1={waistY} x2={mix(F.x, px + (P ? 58 : 80), A.p('waist3', 0.7, 0.2))} y2={waistY} stroke={PRI} strokeWidth="2.6" strokeDasharray="9 7" />}
            <OnPill x={P ? 312 : 554} y={waistY + 7} text="42 inches" s={fs} w={800} o={A.p('waist3', 0.3, 0.6)} />
            <Say A={A} k="common3" x={sx} y={P ? 134 : 130} P={P}>42U: full height</Say>
            <Say A={A} k="inches3" x={sx} y={P ? 176 : 180} P={P}>42 inches</Say>
            <XBadge x={sx + (P ? 108 : 114)} y={P ? 169 : 173} s={0.62} o={A.p('inches3', 0.25, 0.4)} tone="neutral" />
            {(() => {
              const y0 = P ? 508 : 270, w = P ? 252 : 260, x0 = P ? 144 : sx - 14
              const fo = A.p('multiply3', 0.35)
              return fo > 0.001 && <rect x={x0} y={y0} width={w} height={72} rx="10" fill={SURF} stroke={PRI} strokeWidth="2" strokeDasharray={A.on('seventythree3', 0.8) ? undefined : '7 6'} opacity={fo} />
            })()}
            <Say A={A} k="times3" x={P ? 160 : sx + 2} y={P ? 536 : 298} P={P}>42 × 1.75 in</Say>
            <Say A={A} k="seventythree3" x={P ? 160 : sx + 2} y={P ? 566 : 328} P={P} delay={0.2}>= 73.5 in ≈ 1.87 m</Say>
            {A.on('tall3') && <line x1={F.x + F.w} y1={GF.y0} x2={mix(F.x + F.w, px + (P ? 36 : 50), A.p('tall3', 0.6))} y2={GF.y0} stroke={PRI} strokeWidth="2.6" strokeDasharray="9 7" />}
          </g>
          {/* nineteen is the width, U is the height */}
          <Dim x0={F.x} x1={F.x + F.w} y={F.y1 + (P ? 16 : 16)} p={A.p('nineteen4', 0.5, 0.2)} />
          <Say A={A} k="nineteen4" x={F.x} y={P ? 526 : 484} P={P} delay={0.4}>gear: 19 in wide, fixed</Say>
          <PinGlyph x={P ? 288 : 402} y={P ? 519 : 477} o={A.p('never4', 0.25)} />
          <Pop A={A} k="never4" x={P ? 288 : 402} y={P ? 519 : 477} />
          <Say A={A} k="u4" x={sx} y={P ? 290 : 277} P={P} delay={0.2}>U tall: you choose</Say>
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// types — four kinds of rack
// ====================================================================================================================
// One kind of rack: its front view (left) and its side view (right, its front at the left), or a view from above. All of it is
// geometry in a box { fx0, fx1, sx0, sx1, y0, y1 } (y1 = the floor); no text. st = { p (drawn), gear, tilt, bend, held, ghostDoor,
// doors, lock, air, top (0..1: the side view gives way to the view from above), swing, arcs, wall, cab, bolts, hinge }.
function KindArt({ k, G, st, t, reduced }) {
  const { fx0, fx1, sx0, sx1, y0, y1 } = G, q = (y1 - y0) / 190, w = sx1 - sx0, H = y1 - y0, fw = fx1 - fx0
  const v = n => clamp(st[n] ?? 0)
  const side = 1 - clamp(v('top') * 2), top = clamp(v('top') * 2 - 1)
  const line = { fill: 'none', stroke: PRI, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const thin = { fill: 'none', stroke: SEC, strokeWidth: 2, strokeLinecap: 'round' }
  const gearY = [0.24, 0.42, 0.6].map(f => y0 + f * H), gh = 17 * q
  const floor = <path d={`M ${fx0 - 8} ${y1} L ${fx1 + 8} ${y1} `} {...thin} />
  const floorS = <path d={`M ${sx0 - 4} ${y1} L ${sx1 + 4} ${y1}`} {...thin} opacity={side} />
  const plates = (x0, x1, ys = gearY) => ys.map((y, i) => <rect key={i} x={x0} y={y - gh / 2} width={x1 - x0} height={gh} rx="2" fill={SURF} stroke={SEC} strokeWidth="1.8" />)
  if (k === 0) {
    const px = sx0 + 0.24 * w, hy = y0 + 0.34 * H, hv = v('gear2'), warn = v('tilt') > 0.02
    return (
      <g opacity={v('p')} data-obj="2-post">
        {floor}{floorS}
        {plates(fx0 + 3, fx1 - 3)}
        <path d={`M ${fx0 + 4} ${y1} L ${fx0 + 4} ${y0} L ${fx1 - 4} ${y0} L ${fx1 - 4} ${y1} M ${fx0 - 5} ${y1} L ${fx0 + 13} ${y1} M ${fx1 - 13} ${y1} L ${fx1 + 5} ${y1}`} {...line} />
        <path d={`M ${px} ${y1} L ${px} ${y0} M ${px - 20 * q} ${y1} L ${px + 20 * q} ${y1}`} {...line} strokeWidth="5" />
        {v('gear') > 0.001 && hv < 0.999 && <g opacity={v('gear') * (1 - hv)}><rect x={px + 3} y={hy - gh / 2} width={0.32 * w} height={gh} rx="2" fill={SURF} stroke={PRI} strokeWidth="2.6" /><path d={`M ${px - 5} ${hy - gh / 2} L ${px - 5} ${hy + gh / 2}`} {...line} strokeWidth="4" /></g>}
        {hv > 0.001 && (
          <g opacity={hv}>
            {v('pulse') > 0.001 && <circle cx={px} cy={hy} r={20 * q} fill={WARN} opacity={0.35 * v('pulse')} />}
            <g transform={`rotate(${(12 * v('tilt')).toFixed(2)} ${px} ${hy - 6 * q})`}>
              <rect x={px + 3} y={hy - 13 * q} width={0.68 * w} height={28 * q} rx="3" fill={SURF} stroke={warn ? WARN : PRI} strokeWidth="2.8" />
              {[0.16, 0.3, 0.44].map(f => <line key={f} x1={px + f * w} y1={hy - 6 * q} x2={px + f * w} y2={hy + 8 * q} {...thin} />)}
              <path d={`M ${px - 5} ${hy - 13 * q} L ${px - 5} ${hy + 15 * q}`} {...line} stroke={warn ? WARN : PRI} strokeWidth="4.4" />
            </g>
          </g>
        )}
      </g>
    )
  }
  const posts = (a, b, y = y0) => <path d={`M ${a} ${y1} L ${a} ${y} L ${b} ${y} L ${b} ${y1} L ${a} ${y1}`} {...line} />
  const a = sx0 + 0.1 * w, b = sx1 - 0.1 * w
  const held = (o, dim) => (
    <g opacity={o}>
      {[0.3, 0.62].map((f, i) => { const y = y0 + f * H, h = 28 * q; return (
        <g key={i} opacity={dim}>
          <rect x={a + 2} y={y - h / 2} width={b - a - 4} height={h} rx="3" fill={SURF} stroke={PRI} strokeWidth="2.6" />
          {[0.2, 0.34, 0.48].map(g => <line key={g} x1={a + g * (b - a)} y1={y - 7 * q} x2={a + g * (b - a)} y2={y + 7 * q} {...thin} />)}
          {[a, b].map(x => <circle key={x} cx={x} cy={y} r={4.6 * Math.sqrt(q)} fill={PRI} />)}
        </g>
      ) })}
    </g>
  )
  if (k === 1) return (
    <g opacity={v('p')} data-obj="4-post">
      {floor}{floorS}
      {plates(fx0 + 4, fx1 - 4)}
      <path d={`M ${fx0 + 13 * q} ${y1} L ${fx0 + 13 * q} ${y0 + 4} M ${fx1 - 13 * q} ${y1} L ${fx1 - 13 * q} ${y0 + 4}`} {...thin} opacity="0.7" />
      {posts(fx0 + 4, fx1 - 4)}{posts(a, b)}
      {held(v('held'), 1)}
      {v('ghostDoor') > 0.001 && <rect x={fx0 - 5} y={y0 - 5} width={fw + 10} height={H + 6} rx="4" fill={SURF} fillOpacity="0.5" stroke={PRI} strokeWidth="2.6" strokeDasharray="8 6" opacity={v('ghostDoor')} />}
    </g>
  )
  const cy = (y0 + y1) / 2
  if (k === 2) {
    const bw = 0.38 * w, bh = 0.29 * w, bx0 = (sx0 + sx1) / 2 - bw / 2, bx1 = bx0 + bw, by0 = cy - bh / 2, by1 = by0 + bh, th = (Math.PI / 2) * v('swing')
    const d = v('doors')
    return (
      <g opacity={v('p')} data-obj="cabinet kind">
        {floor}{floorS}
        {plates(fx0 + 4, fx1 - 4)}{posts(fx0 + 4, fx1 - 4)}
        {d > 0.001 && (
          <g opacity={Math.min(1, d * 2)}>
            <rect x={fx1 + 3 - (fw + 6) * d} y={y0 - 4} width={(fw + 6) * d} height={H + 4} rx="3" fill={SURF} stroke={PRI} strokeWidth="3" />
            {d > 0.9 && Array.from({ length: 6 }, (_, i) => <line key={i} x1={fx0 + 0.26 * fw} y1={y0 + (0.12 + i * 0.05) * H} x2={fx1 - 0.26 * fw} y2={y0 + (0.12 + i * 0.05) * H} {...thin} />)}
          </g>
        )}
        <StoryGlyph kind="padlock" x={fx1 - 0.24 * fw} y={cy + 8 * q} s={0.62 * q} o={v('lock')} />
        {side > 0.001 && (
          <g opacity={side}>
            {posts(a, b)}{held(1, 0.45)}
            {d > 0.001 && <path d={`M ${a - 9} ${y1 - H * d} L ${a - 9} ${y1} M ${b + 9} ${y1 - H * d} L ${b + 9} ${y1}`} {...line} strokeWidth="4.5" />}
            <AirStream pts={[[sx0 - 6, cy - 2 * q], [sx1 + 6, cy - 2 * q]]} o={v('air')} t={t} reduced={reduced} thick={0.6} />
          </g>
        )}
        {top > 0.001 && (
          <g opacity={top}>
            {v('arcs') > 0.001 && <g fill={WARN} opacity={0.32 * v('arcs')}><path d={`M ${bx0} ${by0} L ${bx0} ${by1} A ${bh} ${bh} 0 0 1 ${bx0 - bh} ${by0} Z`} /><path d={`M ${bx1} ${by0} L ${bx1} ${by1} A ${bh} ${bh} 0 0 0 ${bx1 + bh} ${by0} Z`} /></g>}
            <rect x={bx0} y={by0} width={bw} height={bh} rx="2" fill={SURF} stroke={PRI} strokeWidth="2.6" />
            <rect x={bx0 + bw * 0.14} y={by0 + bh * 0.16} width={bw * 0.6} height={bh * 0.68} rx="2" {...thin} />
            <path d={`M ${bx0} ${by1} A ${bh} ${bh} 0 0 1 ${bx0 - bh} ${by0} M ${bx1} ${by1} A ${bh} ${bh} 0 0 0 ${bx1 + bh} ${by0}`} {...thin} strokeDasharray="6 6" opacity={v('swing')} />
            <path d={`M ${bx0} ${by0} L ${bx0 - bh * Math.sin(th)} ${by0 + bh * Math.cos(th)} M ${bx1} ${by0} L ${bx1 + bh * Math.sin(th)} ${by0 + bh * Math.cos(th)}`} {...line} strokeWidth="5" />
          </g>
        )}
      </g>
    )
  }
  // the wall-mount
  const wx = sx1 - 8, cd = 0.5 * w, ch = 0.42 * H, c0 = y0 + 0.2 * H, wl = v('wall'), c = v('cab')
  const hatch = (o, a0, a1) => <g opacity={o}><path d={`M ${wx} ${a0} L ${wx} ${a1}`} {...line} strokeWidth="4" />{Array.from({ length: 7 }, (_, i) => { const y = mix(a0, a1, (i + 0.4) / 7); return <line key={i} x1={wx + 3} y1={y + 6 * q} x2={wx + 11} y2={y - 4 * q} {...thin} /> })}</g>
  const tw = 0.46 * w, td = 0.3 * w, hy = cy + tw * 0.42, ang = -60 * v('hinge')
  return (
    <g data-obj="wall-mount">
      {wl > 0.001 && <g opacity={wl}><rect x={fx0 - 8} y={y0} width={fw + 16} height={H} rx="3" fill={tint(SEC, 9)} stroke={SEC} strokeWidth="1.8" />{hatch(side, y0, y1)}</g>}
      {c > 0.001 && (
        <g opacity={c}>
          <rect x={fx0 + 3} y={c0} width={fw - 6} height={ch} rx="3" fill={SURF} stroke={PRI} strokeWidth="3" />
          {[0.2, 0.4, 0.6].map(f => <rect key={f} x={fx0 + 9} y={c0 + f * ch - 5 * q} width={fw - 18} height={10 * q} rx="1.5" {...thin} strokeWidth="1.8" />)}
          {side > 0.001 && <g opacity={side}><rect x={wx - cd} y={c0} width={cd - 2} height={ch} rx="3" fill={SURF} stroke={PRI} strokeWidth="3" />{[0.25, 0.5].map(f => <rect key={f} x={wx - cd + 6} y={c0 + f * ch - 6 * q} width={0.24 * w} height={12 * q} rx="1.5" {...thin} strokeWidth="1.8" />)}
            {[0.16, 0.84].map((f, i) => { const s = v('bolts'); return s > 0.001 && <g key={i} transform={`translate(${wx} ${c0 + f * ch}) scale(${s})`}><rect x={-13 * q} y={-4 * q} width={24 * q} height={8 * q} rx="2" fill={PRI} /><rect x={-17 * q} y={-7 * q} width={6 * q} height={14 * q} rx="1.5" fill={PRI} /></g> })}</g>}
        </g>
      )}
      {top > 0.001 && (
        <g opacity={top}>
          {hatch(1, y0 + 0.08 * H, y1 - 0.08 * H)}
          {v('hinge') > 0.05 && (() => { const r = (ang * Math.PI) / 180, bx = wx + tw * 0.55 * Math.sin(r), by = hy - tw * 0.55 * Math.cos(r); return <g opacity={v('hinge')}>{[-5, 0, 5].map(o => <path key={o} d={`M ${wx - 2} ${hy - tw * 0.95 + o} C ${wx - 0.12 * w} ${hy - tw * 0.95 + o} ${bx + 0.1 * w} ${by - 0.05 * w + o} ${bx} ${by + o * 0.8}`} {...thin} strokeWidth="2.6" />)}</g> })()}
          <g transform={`rotate(${ang.toFixed(1)} ${wx - 2} ${hy})`}><rect x={wx - 2 - td} y={hy - tw} width={td} height={tw} rx="3" fill={SURF} stroke={PRI} strokeWidth="3" /><rect x={wx - td + 4} y={hy - tw + 8} width={td * 0.5} height={tw - 16} rx="2" {...thin} /></g>
          <circle cx={wx - 2} cy={hy} r={5 * Math.sqrt(q)} fill={PRI} />
        </g>
      )}
    </g>
  )
}
const KINDS = [
  { name: '2-post', nameK: 'twopost0', inK: 'twopost0', n1: ['light gear', 'light0'], n2: ['not servers', 'weight0'] },
  { name: '4-post', nameK: 'fourpost1', inK: 'fourpost1', n1: ['servers', 'servers1'], n2: ['no doors, no lock', 'doors1'] },
  { name: 'cabinet', nameK: 'enclosed2', inK: 'doors2', n1: ['shared rooms', 'security2'], n2: ['space to open', 'swing2'] },
  { name: 'wall-mount', nameK: 'wallmount3', inK: 'tight3', n1: ['limits: weight, depth', 'limits3'], n2: ['small IDFs', 'small3'] },
]
// A cabinet's depth against what goes in it: a ruler in centimetres, a switch, a UPS, the cabinet's outline
function DepthView({ A, P, o }) {
  if (!(o > 0.001)) return null
  const x0 = P ? 40 : 160, u = P ? 5 : 7.5, X = cm => x0 + cm * u, fs = fsOf(P)
  const Y = P ? { c0: 216, c1: 384, s: [236, 270], l: [304, 348], r: 404, cl: 204 } : { c0: 166, c1: 366, s: [190, 234], l: [278, 332], r: 392, cl: 152 }
  const sw = A.p('shallow4', 0.5), lg = A.p('seventy4', 0.8), cab = A.p('cabinet4', 0.6), out = A.p('behind4', 0.7, 0, smooth)
  const deep = glow(A, 'deepest4', 9) * (1 - A.p('behind4', 0.3, 0.3)), edge = X(mix(60, P ? 92 : 94, out))
  const bar = (y, p, cm, ports, hot) => p > 0.001 && (
    <g>
      {hot > 0.001 && <rect x={x0 - 5} y={y[0] - 5} width={cm * u * p + 10} height={y[1] - y[0] + 10} rx="8" fill={WARN} opacity={0.3 * hot} />}
      <rect x={x0} y={y[0]} width={cm * u * p} height={y[1] - y[0]} rx="4" fill={SURF} stroke={hot > 0.3 ? WARN : PRI} strokeWidth="2.8" />
    </g>
  )
  return (
    <g opacity={o} data-obj="depth">
      {cab > 0.001 && <rect x={x0 - 8} y={Y.c0} width={(edge - x0 + 8) * cab} height={Y.c1 - Y.c0} rx="6" fill={tint(SEC, 9)} stroke={PRI} strokeWidth="3" strokeDasharray={cab < 1 ? '10 7' : undefined} />}
      {bar(Y.s, sw, 30, true, 0)}
      {bar(Y.l, lg, 80, false, deep)}
      <Txt x={x0 + 14} y={(Y.s[0] + Y.s[1]) / 2 + 7} s={fs} w={800} anchor="start" o={sw}>switch</Txt>
      <Say A={A} k="seventy4" x={x0 + 14} y={(Y.l[0] + Y.l[1]) / 2 + 7} P={P} delay={0.3}>server / UPS: 70–80 cm</Say>
      <Say A={A} k="inches4" x={X(80) - 14} y={(Y.l[0] + Y.l[1]) / 2 + 7} P={P} anchor="end" whole>≈ 30 in</Say>
      <path d={`M ${X(0)} ${Y.r} L ${X(P ? 92 : 94)} ${Y.r} ${[0, 30, 60, 80].map(c => `M ${X(c)} ${Y.r - 7} L ${X(c)} ${Y.r + 7}`).join(' ')}`} stroke={SEC} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {[0, 30, 60, 80].map(c => <Txt key={c} x={X(c)} y={Y.r + 32} s={fs} w={700} fill={SEC}>{c === 80 ? '80 cm' : c}</Txt>)}
      <Txt x={x0} y={Y.r + 58} s={fs} w={700} fill={SEC} anchor="start">front</Txt>
      {A.on('sixty4') && <line x1={X(60)} y1={Y.c1} x2={X(60)} y2={mix(Y.c1, Y.r, A.p('sixty4', 0.3))} stroke={PRI} strokeWidth="2.4" strokeDasharray="6 5" opacity={1 - out} />}
      <Say A={A} k="sixty4" x={x0} y={Y.cl} P={P} o={1 - A.p('behind4', 0.25)}>cabinet: 60 cm</Say>
      <Say A={A} k="behind4" x={x0} y={Y.cl} P={P} delay={0.3} whole>a deeper cabinet</Say>
{out > 0.6 && <g opacity={clamp((out - 0.6) * 3)}><Txt x={edge - 16} y={(Y.s[0] + Y.s[1]) / 2 + 7} s={fs} w={800} anchor="end">plugs + cables</Txt>{[0.3, 0.7].map(f => <path key={f} d={`M ${X(80)} ${mix(Y.l[0], Y.l[1], f)} q ${P ? 34 : 50} 0 ${P ? 34 : 50} ${mix(Y.s[1] + 6, 0, 1) - (Y.l[0] - Y.s[1]) * 0.6 - f * 34}`} fill="none" stroke={SEC} strokeWidth="3" strokeLinecap="round" />)}</g>}
    </g>
  )
}
function RackTypes({ A, P }) {
  const t = A.t, fs = fsOf(P)
  const goneK = A.p('depth4', 0.35)
  const st = [
    { p: A.p('twopost0', 0.5), gear: A.p('hangs0', 0.4), gear2: A.p('heavy0', 0.35), tilt: A.p('heavy0', 0.9, 0.45), pulse: Math.max(glow(A, 'pulls0', 1.8), 0) },
    { p: A.p('fourpost1', 0.5), held: A.p('back1', 0.5), ghostDoor: io(A, 'open1', 'doors1', 0.4, 0.5, 0, 0.4) },
    { p: A.p('doors2', 0.4), doors: A.p('doors2', 0.8, 0.5), lock: A.p('lock2', 0.3), air: io(A, 'airflow2', 'swing2', 0.3, 0.1), top: A.p('swing2', 0.45, -0.5), swing: A.p('swing2', 0.7, 0.1), arcs: glow(A, 'front2', 9) },
    { wall: A.p('tight3', 0.5), cab: A.p('wallmount3', 0.4), bolts: A.p('fixed3', 0.3), top: A.p('hinge3', 0.5, -0.2), hinge: A.p('hinge3', 1, 0.5, smooth) },
  ]
  const cur = A.on('tight3') ? 3 : A.on('doors2') ? 2 : A.on('fourpost1') ? 1 : 0
  return (
    <g>
      <OrderTracker P={P} fill={[1, 1]} teaching={2} />
      {goneK < 0.999 && (
        <g opacity={1 - goneK}>
          {KINDS.map((kd, i) => {
            const cx = P ? 270 : 150 + i * 220
            const G = P ? { fx0: 66, fx1: 176, sx0: 216, sx1: 474, y0: 126, y1: 440 } : { fx0: cx - 100, fx1: cx - 42, sx0: cx - 24, sx1: cx + 104, y0: 124, y1: 336 }
            // desktop: a finished rack steps back while the next one is taught; all four are back for "a small IDF"
            let dx = 0, o = i < 3 ? 1 - 0.58 * A.p(KINDS[i + 1].inK, 0.5) * (1 - A.p('small3', 0.5)) : 1
            if (P) {
              const inP = i === 0 ? 1 : A.p(kd.inK, 0.45), outP = i < 3 ? A.p(KINDS[i + 1].inK, 0.35) : 0
              o = (i === 0 ? 1 : inP) * (1 - outP); dx = (1 - inP) * 120 - outP * 120
              if (!(o > 0.001)) return null
            }
            const popO = A.p('four0', 0.3, i * 0.16), drawn = i === 3 ? st[3].wall : st[i].p
            const y = P ? [490, 524, 554] : [374, 406, 434], nx = P ? 270 : cx
            const seen = P ? Math.max(drawn, i === 0 ? A.p('twopost0', 0.4) : 0) : drawn
            const tp0 = st[i].top || 0
            return (
              <g key={i} opacity={o} transform={dx ? `translate(${dx.toFixed(1)} 0)` : undefined} data-obj={`kind ${i + 1}`}>
                {i === 3 && glow(A, 'pick3', 9) > 0.001 && <rect x={(P ? 40 : cx - 112)} y={P ? 82 : 80} width={P ? 460 : 226} height={P ? 484 : 372} rx="14" fill={WARN} opacity={0.2 * glow(A, 'pick3', 9)} />}
                {drawn < 0.999 && <rect x={G.fx0 - 4} y={G.y0 - 8} width={G.sx1 - G.fx0 + 8} height={G.y1 - G.y0 + 12} rx="10" fill={tint(SEC, 5)} stroke={popO > 0.5 ? PRI : SEC} strokeWidth="2.2" strokeDasharray="8 7" opacity={(0.45 + 0.55 * popO) * (1 - drawn)} />}
                <KindArt k={i} G={G} st={st[i]} t={t} reduced={A.reduced} />
                {seen > 0.001 && <g opacity={seen}>
                  <Txt x={(G.fx0 + G.fx1) / 2} y={P ? 110 : 106} s={fs} w={700} fill={SEC}>front</Txt>
                  <Txt x={(G.sx0 + G.sx1) / 2} y={P ? 110 : 106} s={fs} w={700} fill={SEC} o={1 - clamp(tp0 * 2)}>side</Txt>
                  <Txt x={(G.sx0 + G.sx1) / 2} y={P ? 110 : 106} s={fs} w={800} o={clamp(tp0 * 2 - 1)}>from above</Txt>
                </g>}
                <Say A={A} k={kd.nameK} x={nx} y={y[0]} P={P} s={P ? 24 : 24} w={900} anchor="middle">{kd.name}</Say>
                <Say A={A} k={kd.n1[1]} x={nx} y={y[1]} P={P} w={700} anchor="middle">{kd.n1[0]}</Say>
                <Say A={A} k={kd.n2[1]} x={nx} y={y[2]} P={P} w={700} anchor="middle" whole={i === 2 || i === 0}>{kd.n2[0]}</Say>
              </g>
            )
          })}
          {P && [0, 1, 2, 3].map(i => <circle key={i} cx={219 + i * 34} cy={604} r={(i === cur ? 8 : 6) * (1 + 0.5 * bmp(A, 'four0', 0.6, i * 0.16))} fill={i === cur ? PRI : 'none'} stroke={i === cur || A.on('four0', i * 0.16) ? PRI : SEC} strokeWidth="2.4" />)}
        </g>
      )}
      <DepthView A={A} P={P} o={A.p('depth4', 0.4, 0.35)} />
    </g>
  )
}

// ====================================================================================================================
// sizing — sizing IDF-2's rack
// ====================================================================================================================
// A small view from the side: a shallow wall cabinet, the wall behind it, and a UPS that is too deep, on the floor, or shallow
function DepthInset({ A, P }) {
  const o = io(A, 'weightlimit3', 'buy4', 0.4, 0.3, -0.3) // "On a wall, check the cabinet's weight limit too"
  if (!(o > 0.001)) return null
  const fs = fsOf(P)
  const G = P ? { x0: 352, wx: 484, y0: 382, y1: 432, fl: 484, cap: 510 } : { x0: 740, wx: 878, y0: 136, y1: 194, fl: 252, cap: 280 }
  const fit = A.p('shallow3k2', 0.6, 0, smooth), over = P ? 20 : 24
  const u0 = G.x0 + 8, u1 = mix(G.wx + over, G.wx - (P ? 44 : 50), fit), uy = (G.y0 + G.y1) / 2, uh = P ? 32 : 36
  const gO = io(A, 'floor3', 'idf23', 0.35, 0.35)
  const amber = fit < 0.5 ? 1 : 0, hi = glow(A, 'idf23', 9), ups = A.p('shallow3', 0.4), load = A.p('weightlimit3', 0.35) * (1 - A.p('shallow3', 0.25)), lx = (G.x0 + G.wx) / 2
  return (
    <g opacity={o} data-obj="depth inset">
      <path d={`M ${G.wx} ${G.y0 - 18} L ${G.wx} ${G.fl} M ${G.x0 - 6} ${G.fl} L ${G.wx + 26} ${G.fl}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map(i => { const y = mix(G.y0 - 8, G.fl - 12, i / 4); return <line key={i} x1={G.wx + 4} y1={y + 6} x2={G.wx + 12} y2={y - 4} stroke={SEC} strokeWidth="2" /> })}
      <rect x={G.x0} y={G.y0} width={G.wx - G.x0 - 2} height={G.y1 - G.y0} rx="4" fill={tint(SEC, 9)} stroke={PRI} strokeWidth="2.6" />
      {hi > 0.001 && <rect x={u0 - 5} y={uy - uh / 2 - 5} width={u1 - u0 + 10} height={uh + 10} rx="8" fill={WARN} opacity={0.3 * hi} />}
      {ups > 0.001 && <g opacity={ups}><rect x={u0} y={uy - uh / 2} width={u1 - u0} height={uh} rx="3" fill={SURF} stroke={amber ? WARN : PRI} strokeWidth="2.8" /><Txt x={u0 + 10} y={uy + 7} s={fs} w={800} anchor="start">UPS</Txt></g>}
      {load > 0.001 && <g opacity={load}><Txt x={lx} y={uy + 7} s={fs} w={800}>max weight</Txt><path d={`M ${lx} ${G.y1 + 5} l 0 ${(26 * load + 3 * bmp(A, 'weightlimit3', 1.6, 0.4)).toFixed(1)} m -8 -9 l 8 9 l 8 -9`} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></g>}
      <Check x={G.wx - (P ? 22 : 25)} y={uy} s={0.6} o={A.p('shallow3k2', 0.3, 0.6)} />
      {gO > 0.001 && <g opacity={gO}><rect x={G.x0 + 6} y={G.fl - 34} width={G.wx - G.x0 - 20} height="32" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.4" strokeDasharray="7 6" /><Txt x={G.x0 + 18} y={G.fl - 11} s={fs} w={700} anchor="start">or here</Txt></g>}
      <Txt x={(G.x0 + G.wx) / 2} y={G.cap} s={fs} w={700} fill={SEC}>from the side</Txt>
    </g>
  )
}
// b4 and b5: the three wall cabinets a supplier sells, at their true heights beside the 10U plan. A copy of the plan slides into
// each one: 9U can't hold it, 24U is far bigger, 12U is the next size up.
const cabGeo = P => (P ? { x: 36, w: 92, y1: 500, u: 15, cx: [232, 343, 454], end: 508 } : { x: 170, w: 140, y1: 436, u: 13.5, cx: [476, 646, 816], end: 896 })
const STACK = [['ups', 1, 2], ['fpanel', 3, 1], ['manager', 4, 1], ['switch', 5, 1], ['manager', 6, 1], ['patch', 7, 1], ['patch', 8, 1], ['manager', 9, 1], ['switch', 10, 1]]
function CabinetSizes({ A, P, o }) {
  if (!(o > 0.001)) return null
  const G = cabGeo(P), fs = fsOf(P), top = U => G.y1 - U * G.u, X = i => G.cx[i] - G.w / 2
  const sizes = [[9, 'nine4'], [12, 'twelve4'], [24, 'twentyfour4']]
  const out = [A.p('planned5', 0.25, 0.7), 0, A.p('bigger5', 0.25)]
  const won = A.p('twelve5', 0.3), lose = 0.5 * A.p('five5', 0.4)
  // the copy: out of the plan → 9U → 24U → 12U
  const go = [A.p('nine5', 0.6, 0, smooth), A.p('twentyfour5', 0.7, 0, smooth), A.p('plan5', 0.7, 0, smooth)]
  const sx = mix(mix(mix(G.x, X(0), go[0]), X(2), go[1]), X(1), go[2])
  const plan = A.p('planned5', 0.35), over = plan > 0.5 && go[1] < 0.35
  const line = A.p('ten4', 0.8, 0, smooth), empty = glow(A, 'bigger5', 1.9), spare = A.p('spare5', 0.3)
  const L = P ? { x: G.x, y: 130 } : { x: X(0), y: 134 }
  return (
    <g opacity={o} data-obj="cabinet sizes">
      <path d={`M ${G.x - 6} ${G.y1} L ${mix(G.x + G.w + 6, G.end, A.p('supplier4', 0.8))} ${G.y1}`} stroke={PRI} strokeWidth="3.4" strokeLinecap="round" />
      {sizes.map(([n, k], i) => {
        const p = A.p(k, 0.5, 0, smooth), h = n * G.u * p
        if (!(p > 0.001)) return null
        const hi = i === 1 ? glow(A, 'twelve5', 1.6) : 0
        return (
          <g key={n} opacity={i === 1 ? 1 : 1 - lose} data-obj={`${n}U cabinet`}>
            {hi > 0.001 && <rect x={X(i) - 11} y={G.y1 - h - 11} width={G.w + 22} height={h + 14} rx="10" fill={WARN} opacity={0.3 * hi} />}
            <rect x={X(i) - 4} y={G.y1 - h - 4} width={G.w + 8} height={h + 4} rx="4" fill={SURF} stroke={PRI} strokeWidth="3.4" />
            {Array.from({ length: Math.floor(n * p) }, (_, j) => j > 0 && <line key={j} x1={X(i) + 4} y1={top(j)} x2={X(i) + G.w - 4} y2={top(j)} stroke="var(--border)" strokeWidth="1.4" />)}
          </g>
        )
      })}
      {empty > 0.001 && <rect x={X(2)} y={top(24)} width={G.w} height={14 * G.u} fill={WARN} opacity={0.3 * empty} />}
      {spare > 0.001 && <rect x={X(1)} y={top(12)} width={G.w} height={2 * G.u} fill={WARN} opacity={0.45 * spare} />}
      {/* the plan's height, carried across */}
      {line > 0.001 && <path d={`M ${G.x - (P ? 0 : 14)} ${top(10)} L ${mix(G.x, G.end, line)} ${top(10)}`} stroke={PRI} strokeWidth="2.6" strokeDasharray="8 6" />}
      {!P && A.on('seven4') && <path d={`M ${G.x - 14} ${top(7)} L ${G.x + G.w * A.p('seven4', 0.4)} ${top(7)}`} stroke={PRI} strokeWidth="2.6" strokeDasharray="8 6" />}
      {go[0] > 0.001 && STACK.map(([kind, at, h]) => {
        const g = at > 7, po = g ? plan : 1
        return po > 0.001 && <g key={at} opacity={po} transform={g && plan < 1 ? `translate(0 ${(-18 * (1 - plan)).toFixed(1)})` : undefined}><RackArt kind={kind} x0={sx} x1={sx + G.w} y0={top(at + h - 1) + 0.8} h={h * G.u - 1.6} ear={6} ghost={g ? 1 : 0} warn={at === 10 && over ? 1 : 0} />{at === 10 && over && <rect x={sx} y={top(10)} width={G.w} height={G.u} rx="3" fill={WARN} opacity="0.5" />}</g>
      })}
      {sizes.map(([n, k], i) => {
        const p = A.p(k, 0.3), y = G.y1 + (P ? 34 : 38), tw = n > 9 ? 27 : 20
        return p > 0.001 && (
          <g key={n} opacity={i === 1 ? 1 : 1 - lose}>
            <OnPill x={G.cx[i]} y={y} text={`${n}U`} s={24} w={900} o={p} hi={Math.max(glow(A, k, 0.8), glow(A, 'which4', 1.4), glow(A, 'other4', 0.6, i * 0.35), i === 1 ? glow(A, 'plan5', 2) : 0)} />
            {i === 1 ? <Check x={G.cx[i] + tw + 18} y={y - 8} s={0.7} o={won} /> : <XBadge x={G.cx[i] + tw + 18} y={y - 8} s={0.7} o={out[i]} tone="neutral" />}
          </g>
        )
      })}
      <OnPill x={P ? G.x + G.w / 2 : G.x - 22} y={P ? G.y1 + 32 : top(7) + 7} text="today 7U" s={fs} w={800} anchor={P ? 'middle' : 'end'} o={A.p('buy4', 0.3, 0.4) * (1 - 0.6 * A.p('today5', 0.4))} hi={glow(A, 'seven4', 1.4)} />
      <OnPill x={P ? G.x + G.w / 2 : G.x - 22} y={P ? G.y1 + 62 : top(10) + 7} text="plan 10U" s={fs} w={800} anchor={P ? 'middle' : 'end'} o={A.p('buy4', 0.3, 0.4)} hi={Math.max(glow(A, 'ten4', 1.6), glow(A, 'planned5', 1.4), glow(A, 'plan5', 2))} />
      {/* step five, in the space above the small cabinets */}
      {glow(A, 'which4', 1.8) > 0.001 && <rect x={L.x - 10} y={L.y - 25} width="180" height="36" rx="10" fill={WARN} opacity={0.3 * glow(A, 'which4', 1.8)} />}
      <Txt x={L.x} y={L.y} s={22} w={900} anchor="start" o={io(A, 'which4', 'twelve5', 0.3, 0.3)}>5 · which size?</Txt>
      <Say A={A} k="five5" x={L.x} y={L.y} P={P} s={22} w={900}>5 · next size up</Say>
      <Check x={L.x + 184} y={L.y - 8} s={0.62} o={A.p('did5', 0.25)} />
      <Say A={A} k="plan5" x={L.x} y={L.y + 34} P={P} delay={0.2}>plan 10U → 12U</Say>
      <Txt x={G.cx[1]} y={top(12) - 18} s={fs} w={800} o={spare}>2U spare</Txt>
      <Pop A={A} k="spare5" x={G.cx[1]} y={top(11)} r={40} up />
    </g>
  )
}
function RackSizing({ A, P }) {
  const t = A.t, fs = fsOf(P)
  // b4 and b5: the rack shrinks to the 10U plan, at the same scale as the cabinets; b6 brings it back, in its 12U cabinet
  const sh = A.p('buy4', 0.7, 0, smooth) * (1 - A.p('same6', 0.6, 0.1, smooth)), sm = sh > 0.12, CG = cabGeo(P)
  const B = P ? { x: 62, w: 264, y1: 560, u: 37, n: 12 } : { x: 90, w: 320, y1: 440, u: 27, n: 12 }
  const R = { n: 12, ...Object.fromEntries(['x', 'w', 'y1', 'u'].map(k => [k, mix(B[k], CG[k], sh)])) }
  const G = rackGeo(R)
  const L = P ? 346 : 540, C = P ? 346 : 736 // the list column, the sums beside it
  const nm = P && !sm ? { textX: 82, artX: [232, 310] } : {}
  const which = io(A, 'which1', 'grow2', 0.35, 0.3)
  const four = k => Math.max(glow(A, 'four1k2', 2.2), glow(A, k, 1.6), glow(A, 'forget1', 9), k === 'ups1k2' ? Math.max(glow(A, 'ups1', 1.2), glow(A, 'ups3', 3), glow(A, 'heaviest7', 3)) : 0)
  const all = glow(A, 'add7', 2)
  const dev = [
    { id: 'patch', at: 7, h: 1, kind: 'patch', text: 'patch panel', p: A.p('patch0', 0.55), hi: glow(A, 'one1', 0.55), dim: which },
    { id: 'm1', at: 6, h: 1, kind: 'manager', text: 'cable manager', p: A.p('manager0', 0.55), hi: Math.max(glow(A, 'two1', 0.55), four('managers1')) },
    { id: 'sw', at: 5, h: 1, kind: 'switch', text: 'access switch', p: A.p('switch0', 0.55), hi: Math.max(glow(A, 'three1', 0.55), glow(A, 'one7', 2.4)), dim: which },
    { id: 'm2', at: 4, h: 1, kind: 'manager', text: 'cable manager', p: A.p('second0', 0.55), hi: Math.max(glow(A, 'four1', 0.55), four('managers1')) },
    { id: 'fp', at: 3, h: 1, kind: 'fpanel', text: 'fiber panel', p: A.p('fiber0', 0.55), hi: glow(A, 'five1', 0.7), dim: which },
    { id: 'ups', at: 1, h: 2, kind: 'ups', text: P ? 'UPS 2U' : 'UPS', p: A.p('bottom0', 0.55), hi: four('ups1k2') },
  ].map(d => ({ ...nm, ...d, hi: Math.max(d.hi, all) }))
  const planned = glow(A, 'grow7', 2)
  const grow = [
    { id: 'g8', at: 8, h: 1, kind: 'patch', text: 'patch panel', k: 'panel2' },
    { id: 'g9', at: 9, h: 1, kind: 'manager', text: 'cable manager', k: 'manager2' },
    { id: 'g10', at: 10, h: 1, kind: 'switch', text: 'switch', k: 'switch2' },
  ]
  const holds = grow.map(g => ({ id: `e${g.at}`, at: g.at, h: 1, kind: 'blank', ghost: 1, p: 1, o: A.p('real2', 0.4) * (1 - A.p(g.k, 0.3)) }))
  const ghosts = grow.map(g => ({ ...nm, ...g, ghost: 1, p: A.p(g.k, 0.5), hi: planned }))
  const to = mix(7, 10, A.p('plan2', 0.35)) // the bracket: 7U, then 10U
  const sag = P ? io(A, 'heaviest3', 'shallow3', 0.3, 0.3) : 0
  const brO = A.p('seven1', 0.1) * (1 - A.p('buy4', 0.25)) * (1 - sag)
  const sw = secs(A, 'stable3'), sway = sw > 0 && sw < 2.6 && !A.reduced ? 2 * Math.sin(sw * 7) * Math.exp(-sw * 1.5) : 0
  const buyO = 1 - A.p('buy4', 0.3) // the sums step aside when the buying starts
  const count = A.on('seven1') ? ': 7U' : A.on('ups1', 0.3) ? ': 7' : ['five1', 'four1', 'three1', 'two1', 'one1'].reduce((a, k, i) => a || (A.on(k) ? `: ${5 - i}` : ''), '')
  const y = P ? { list: 130, add: 164, four: 200, grow: 234, half: 256, plan: 282, chk: 340 } : { list: 112, add: 320, four: 320, grow: 352, half: 352, plan: 320, chk: 384 }
  const mark = (yy, x1, k) => k > 0.001 && <rect x={L - 8} y={yy - 21} width={x1 - L + 16} height="30" rx="8" fill={WARN} opacity={0.3 * k} />
  const three = A.on('three2k3')
  const heads = ['1 · list', '2 · add', '3 · grow', '4 · check', '5 · round up']
  const hk = ['list6', 'add6', 'grow6', 'check6', 'round6']
  const hO = A.p('same6', 0.35, 0.3)
  const listN = [['patch0', 'patch panel 1U'], ['manager0', 'cable manager 1U', 'managers1'], ['switch0', 'access switch 1U'], ['second0', 'cable manager 1U', 'managers1'], ['fiber0', 'fiber panel 1U'], ['bottom0', 'UPS 2U', 'ups1k2']]
  const tickO = k => A.p(k, 0.25) * (1 - A.p('grow2', 0.3))
  const nin = A.p('nineteen7', 0.5)
  return (
    <g>
      <OrderTracker P={P} fill={[1, 1, A.p('line5', 0.2)]} teaching={2} pPillO={lane(A, 'line5')} pulse={[0, 0, bmp(A, 'line5', 0.9)]} />
      <RackElevation P={P} t={t} reduced={A.reduced} {...R} topO={0} sway={sway} frameO={1 - sh} labels={sm ? 0 : 1} cabinetP={A.p('same6', 0.7, 0.4)} cabinetU={12} cabHi={Math.max(glow(A, 'round6', 9), glow(A, 'fortytwo7', 2))}
        railHi={glow(A, 'posts7', 9)} numbers={{ o: clamp(1 - sh * 4), x: P ? 50 : undefined }} items={[...dev, ...holds, ...ghosts]}
        bracket={{ from: 1, to, p: A.p('seven1', 0.5), o: brO, x: P ? 330 : 416, w: P ? 7 : 10, hi: glow(A, 'plan2', 2) }} />
      <CabinetSizes A={A} P={P} o={A.p('buy4', 0.35, 0.35) * (1 - A.p('same6', 0.3))} />
      {nin > 0.001 && <Dim x0={G.x0} x1={G.x1} y={G.y0 - 18} p={nin} />}
      {(() => { const k = P ? sag : io(A, 'heaviest3', 'shallow3', 0.4, 0.3); if (!(k > 0.001)) return null; const x = P ? 338 : 452, a = G.top(10) + 4, b = mix(a, G.y1 - 4, A.p('heaviest3', 0.9)); return <path d={`M ${x} ${a} L ${x} ${b} M ${x - 9} ${b - 12} L ${x} ${b} L ${x + 9} ${b - 12}`} fill="none" stroke={PRI} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" opacity={k} /> })()}
      {/* steps 1 to 5 */}
      {buyO > 0.001 && (
        <g opacity={buyO}>
          <Say A={A} k="list0" x={L} y={y.list} P={P}>1 · list</Say>
          {!P && listN.map(([k, text, tk], i) => (
            <g key={i}>
              <Say A={A} k={k} x={L} y={144 + i * 28} P={P} w={700} delay={0.15} o={1 - 0.55 * (tk ? 0 : which)}>{text}</Say>
              {tk && <Check x={L + 194} y={137 + i * 28} s={0.55} o={tickO(tk)} />}
            </g>
          ))}
          {P && [[6, 'managers1'], [4, 'managers1'], [1.5, 'ups1k2']].map(([U, k]) => <Check key={U} x={360} y={G.mid(U)} s={0.6} o={tickO(k)} />)}
          {A.on('add1') && <Txt x={L} y={y.add} s={fs} w={800} anchor="start">{count ? <>2 · add{count.length > 3 ? ':' : count}{count.length > 3 && <tspan> 7U</tspan>}</> : typ('2 · add', tp(A, 'add1', '2 · add'))}</Txt>}
          <OnPill x={C + (P ? 7 : 7)} y={y.four} text="4 of 7U" s={fs} w={800} anchor="start" o={io(A, 'four1k2', 'grow2', 0.3, 0.3)} hi={glow(A, 'four1k2', 2)} />
          {!three && <Say A={A} k="grow2" x={L} y={y.grow} P={P}>3 · grow</Say>}
          {!three && A.on('fifty2') && <Txt x={L + (P ? 80 : 86)} y={y.grow} s={fs} w={800} anchor="start">{typ('25–50%', tp(A, 'fifty2', '25–50%'))}</Txt>}
          {three && <Say A={A} k="three2k3" x={L} y={y.grow} P={P} rate={40}>3 · grow: + 3U</Say>}
          <Check x={L + (P ? 144 : 156)} y={y.grow - 7} s={0.55} o={A.p('range2', 0.25)} />
          <Say A={A} k="half2" x={C} y={y.half} P={P} w={700} o={(1 - 0.6 * A.p('real2', 0.4)) * (1 - A.p('check3', 0.3))}>half of 7 = 3.5</Say>
          {(() => {
            const o = io(A, 'buy2', 'real2', 0.3, 0.35)
            if (!(o > 0.001)) return null
            const x = P ? 380 : 754, yy = P ? 288 : 388
            return <g opacity={o} data-obj="half a switch"><path d={`M ${x} ${yy - 12} L ${x + 44} ${yy - 12} l -7 6 l 7 6 l -7 6 l 7 6 L ${x} ${yy + 12} Z`} fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />{[8, 18, 28].map(d => <rect key={d} x={x + d - 3} y={yy - 3} width="6" height="6" fill={PRI} opacity="0.8" />)}<XBadge x={x + 72} y={yy} s={0.66} tone="neutral" /></g>
          })()}
          <Say A={A} k="plan2" x={C} y={y.plan} P={P} whole>7U + 3U = 10U</Say>
          {mark(y.chk, L + (P ? 92 : 96), glow(A, 'weightlimit3', 2.2))}
          <Say A={A} k="check3" x={L} y={y.chk} P={P}>4 · weight, depth</Say>
        </g>
      )}
      <DepthInset A={A} P={P} />
      {/* the MDF: the same five steps */}
      {hO > 0.001 && (
        <g opacity={hO}>
          {heads.map((h, i) => { const yy = P ? 130 + i * 32 : 134 + i * 44, k = glow(A, hk[i], i > 2 ? 2 : 1.4); return <g key={h}>{k > 0.001 && <rect x={L - 10} y={yy - 22} width={P ? 142 : 150} height="32" rx="9" fill={WARN} opacity={0.3 * k} />}<Txt x={L} y={yy} s={fs} w={800} anchor="start">{h}</Txt></g> })}
          {[['server', 0], ['server', 1], ['switch', 2]].map(([kind, i]) => { const p = A.p('equipment6', 0.45, i * 0.22), X0 = P ? 346 : 736, W = P ? 166 : 184, yy = (P ? 300 : 130) + i * 34; return p > 0.001 && <g key={i} opacity={p} transform={`translate(${((1 - p) * 60).toFixed(1)} 0)`}><RackArt kind={kind} x0={X0} x1={X0 + W} y0={yy} h={28} ear={9} ghost={1} /></g> })}
          <Say A={A} k="total6" x={P ? 429 : 828} y={P ? 440 : 276} P={P} s={24} w={900} anchor="middle">= ? U</Say>
          <Say A={A} k="total6" x={P ? 429 : 828} y={P ? 470 : 308} P={P} w={700} anchor="middle" delay={0.3}>next class</Say>
        </g>
      )}
      <LabStrip P={P} y={P ? 582 : 460} h={P ? 48 : 52} lab={36} text="step 2 · size the MDF's rack" o={A.p('draw6', 0.3) * (1 - A.p('#7', 0.3))} p={1} hi={glow(A, 'draw6', 1.4)} />
    </g>
  )
}

// ====================================================================================================================
// aisles — hot aisle, cold aisle
// ====================================================================================================================
const zoneText = (P, side) => (P ? `${side}\naisle` : `${side} aisle`)
// The one rule, in the lower lane: in from the cold aisle, out into the hot aisle
function RuleCard({ A, P }) {
  const p = A.p('rule4', 0.4), fs = fsOf(P)
  if (!(p > 0.001)) return null
  const B = P ? [24, 580, 492, 62] : [60, 474, 840, 42]
  const hi = Math.max(glow(A, 'sentence4', 9), glow(A, 'block5', 9))
  const amber = A.on('empty5') && !A.on('block5')
  const y1 = P ? 605 : 502, y2 = P ? 631 : 502, x1 = P ? 232 : 330, x2 = P ? 232 : 620
  return (
    <g opacity={p} data-obj="rule card">
      {hi > 0.001 && <rect x={B[0] - 6} y={B[1] - 6} width={B[2] + 12} height={B[3] + 12} rx="16" fill={WARN} opacity={0.28 * hi} />}
      <rect x={B[0]} y={B[1]} width={B[2]} height={B[3]} rx="11" fill={SURF} stroke={amber ? WARN : PRI} strokeWidth={amber ? 3.4 : 2.4} />
      <Say A={A} k="rule4" x={P ? 48 : 84} y={P ? 618 : y1} P={P} delay={1.1}>every device</Say>
      <Txt x={x1} y={y1} s={fs} w={800} anchor="start">{typ('in: cold aisle', tp(A, 'in4', 'in: cold aisle'))}</Txt>
      <Txt x={x2} y={y2} s={fs} w={800} anchor="start">{typ('out: hot aisle', tp(A, 'out4', 'out: hot aisle'))}</Txt>
    </g>
  )
}
// Two servers with one empty slot between them: hot air slips through the gap until a blanking panel closes it
function GapSide({ A, P, o, closed }) {
  if (!(o > 0.001)) return null
  const G = rackSideGeo(P, {})
  const plate = closed ? 1 : A.p('blanking5', 0.5), on = closed || A.on('blanking5')
  const shut = closed || A.on('blanking5', 0.5)
  const row = G.rows[1], sizes = closed ? 0 : A.p('two5', 0.3), sx = P ? [44, 98] : [130, 206]
  return (
    <RackSide P={P} t={A.t} reduced={A.reduced} o={o}
      zones={{ cold: { text: zoneText(P, 'cold') }, hot: { text: zoneText(P, 'hot') } }}
      slots={[
        { id: 's1', kind: 'server', text: 'server' },
        { id: 'gap', kind: on ? 'blank' : 'empty', p: plate, text: on ? 'blanking panel' : 'empty slot', textO: closed ? 1 : on ? A.p('blanking5', 0.3, 0.3) : A.p('empty5', 0.3, 0.5), hi: closed ? glow(A, 'blanking10', 9) : Math.max(glow(A, 'empty5', 2.4, 0.4), glow(A, 'plain5', 1.6)) },
        { id: 's2', kind: 'server', text: 'server' },
      ]}
      air={{ in: 1, out: 1, gap: closed ? 1 : (A.on('slips5') ? 1 : 0) * (1 - A.p('blanking5', 0.4, 1.2)), gapSince: closed ? undefined : A.since('slips5'), split: shut ? 0 : A.p('breathes5', 0.3), stop: shut ? 1 : 0 }}>
      {sizes > 0.001 && [['1U', 18], ['2U', 36]].map(([text, h], i) => (
        <g key={text} opacity={A.p('two5', 0.3, i * 0.35)}>
          <rect x={sx[i] - 6} y={row.cy - h / 2} width="10" height={h} rx="2.5" fill={SEC} stroke={PRI} strokeWidth="2" />
          <Txt x={sx[i] + 11} y={row.cy + 7} s={fsOf(P)} w={800} anchor="start">{text}</Txt>
        </g>
      ))}
    </RackSide>
  )
}
function HotCold({ A, P }) {
  const t = A.t, G = rackSideGeo(P, {}), M = aisleGeo(P)
  const sideO = 1 - A.p('racks2', 0.35), topO = A.p('racks2', 0.5, 0.35) * (1 - A.p('empty5', 0.35)), gapO = A.p('empty5', 0.5, 0.35)
  const chip = io(A, 'slow0', 'four0', 0.3, 0.25)
  const offS = secs(A, 'shuts1'), fanS = secs(A, 'fans1')
  const run = offS >= 0 ? t - offS : t, fast = fanS >= 0 ? Math.max(0, offS >= 0 ? fanS - offS : fanS) : 0
  const dark = A.p('shuts1', 0.3), bolt = i => io(A, 'power0', 'heat0', 0.35, 0.3, i * 0.18)
  const srv = i => ({ id: `s${i}`, kind: 'server', text: 'server', bolt: bolt(i), heat: A.p('heat0', 0.8, i * 0.1) * (i === 0 ? 1 - dark : 1), textO: 1 - bolt(i) })
  const front = io(A, 'danger1', 'front1', 0.3, 0.4)
  // the room: which stream is being talked about in b4
  const rule = A.p('rule4', 0.3), coldO = 1 - 0.65 * rule * (1 - A.p('in4', 0.3)), hotO = 1 - 0.65 * rule * (1 - A.p('out4', 0.3))
  const arrows = io(A, 'theater2', 'turn3', 0.35, 0.25), ay = P ? 68 : 92
  const facing = io(A, 'front3k2', 'cold3', 0.3, 0.3), fy = M.racks[0].cy
  const tag = topO * A.p('racks2', 0.3, 0.6)
  return (
    <g>
      <OrderTracker P={P} fill={[1, 1, 1]} teaching={3} pPillO={lane(A, 'four0')} laneO={1 - chip} pulse={[0, 1, 2].map(i => bmp(A, 'halfway0', 1.2, i * 0.2))} />
      <OnPill x={P ? 40 : 40} y={P ? 52 : 53} text="worth playing twice" s={fsOf(P)} w={800} anchor="start" o={chip} stroke={WARN} hi={glow(A, 'slow0', 1.4)} />
      {sideO > 0.001 && (
        <RackSide P={P} t={t} reduced={A.reduced} o={sideO}
          slots={[{ ...srv(0), dark, fanTurn: run * 0.4 + fast * 1.5, air: { in: 1 - dark, out: 1 - dark } }, srv(1), srv(2)].map(s => ({ ...s, air: { in: A.on('cool0') ? s.air?.in ?? 1 : 0, out: A.on('hot0') ? s.air?.out ?? 1 : 0 } }))}
          air={{ inSince: A.since('cool0') * 2, outSince: A.since('hot0') * 2, curl: A.on('twice1') ? 1 : 0, curlSince: A.since('twice1') * 1.3 }}
          thermo={{ slot: 's0', o: A.p('hotter1', 0.3), k: 0.25 + 0.4 * A.p('hotter1', 0.9, 0.2) + 0.35 * A.p('cool1', 0.7), red: A.p('cool1', 0.2, 0.6) }}>
          {front > 0.001 && <rect x={G.rack[0] - 8} y={G.y0 - 6} width="34" height={G.y1 - G.y0 + 12} rx="10" fill="none" stroke={WARN} strokeWidth="3.6" opacity={front} />}
          <Say A={A} k="cool0" x={(G.cold[0] + G.cold[1]) / 2} y={P ? 500 : 460} P={P} s={22} anchor="middle">cool</Say>
          <Say A={A} k="hot0" x={(G.hot[0] + G.hot[1]) / 2} y={P ? 500 : 460} P={P} s={22} anchor="middle">hot</Say>
        </RackSide>
      )}
      {topO > 0.001 && (
        <AisleView P={P} t={t} reduced={A.reduced} o={topO} face={{ A: 'left', B: 'left' }} turnA={A.p('turn3', 0.6)} marksO={0}
          ghostRows={A.p('back3', 0.4)} warnB={A.p('breathes2', 0.3) * (1 - A.p('turn3', 0.3))} hi={{ B: glow(A, 'second2', 1.6) }} frontHi={glow(A, 'front3k2', 2)}
          names={{ middle: A.on('cold3') && { text: 'cold aisle', p: tp(A, 'cold3', 'cold aisle'), hi: glow(A, 'in4', 1.8) }, left: A.on('hot3') && { text: 'hot aisle', p: tp(A, 'hot3', 'hot aisle'), hi: glow(A, 'out4', 1.8) }, right: A.on('hot3') && { text: 'hot aisle', p: tp(A, 'hot3', 'hot aisle'), hi: glow(A, 'out4', 1.8) } }}
          ac={A.p('conditioning3', 0.3)} acHi={glow(A, 'conditioning3', 1.6)}
          air={{ theater: A.on('behind2') ? 1 - A.p('turn3', 0.25) : 0, theaterSince: A.since('behind2') * 1.8, cold: A.on('conditioning3') ? coldO : 0, coldSince: A.since('conditioning3') * 2.4, hot: A.on('hot3') ? hotO : 0, hotSince: A.since('hot3') * 2, back: A.on('goes3') ? hotO : 0, backSince: A.since('goes3') * 2.4, thick: glow(A, 'out4', 1.8) }}>
          {/* front and back, both on the SAME rack: each word at its own edge */}
          {A.on('same2') && ['A', 'B'].map(id => {
            const tk = id === 'A' ? A.p('turn3', 0.6) : 0, [x0, x1] = M[id], left = tk <= 0.5, d = left ? 1 : -1, r = M.racks[0], e = 22
            const mo = A.p('same2', 0.3) * clamp((Math.abs(Math.cos(Math.PI * tk)) - 0.6) * 2.5)
            if (P) return mo > 0.001 && <g key={id} opacity={mo}><Txt x={left ? x0 : x1} y={93} s={19} w={800}>front</Txt><Txt x={left ? x1 : x0} y={93} s={19} w={800} fill={SEC}>back</Txt></g> // a phone's rack is too narrow for both words: each stands over its own edge
            return mo > 0.001 && <g key={id} opacity={mo}><Txt x={(left ? x0 : x1) + d * e} y={r.cy - 12} s={fsOf(P)} w={800} anchor={left ? 'start' : 'end'}>front</Txt><Txt x={(left ? x1 : x0) - d * 22} y={r.cy + 26} s={fsOf(P)} w={800} anchor={left ? 'end' : 'start'} fill={SEC}>back</Txt></g>
          })}
          {arrows > 0.001 && [M.A, M.B].map(([x0, x1], i) => <path key={i} d={`M ${x1 - 6} ${ay} L ${mix(x1 - 6, x0 + 6, A.p('theater2', 0.4, i * 0.3))} ${ay} m 10 -8 l -10 8 l 10 8`} fill="none" stroke={PRI} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" opacity={arrows * A.p('theater2', 0.15, i * 0.3)} />)}
          {facing > 0.001 && <path d={`M ${M.mid[0] + 14} ${fy} L ${M.mid[1] - 14} ${fy} M ${M.mid[0] + 25} ${fy - 9} L ${M.mid[0] + 14} ${fy} L ${M.mid[0] + 25} ${fy + 9} M ${M.mid[1] - 25} ${fy - 9} L ${M.mid[1] - 14} ${fy} L ${M.mid[1] - 25} ${fy + 9}`} fill="none" stroke={PRI} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" opacity={facing} />}
        </AisleView>
      )}
      <Txt x={P ? 270 : 60} y={P ? 562 : 52} s={fsOf(P)} w={700} fill={SEC} anchor={P ? 'middle' : 'start'} o={tag}>from above</Txt>
      <GapSide A={A} P={P} o={gapO} />
      <RuleCard A={A} P={P} />
    </g>
  )
}

// ====================================================================================================================
// ports — which way does the switch breathe?
// ====================================================================================================================
// The two airflow versions, one above the other: ports in the cold aisle (intake) and ports in the hot aisle (exhaust).
// st: every value 0..1, except the since* clocks.
function PairView({ A, P, o, st }) {
  if (!(o > 0.001)) return null
  const t = A.t
  const G = P ? { x0: 166, x1: 374, y: [236, 420], h: 84, ly: [176, 360], z: [130, 480], cold: [24, 150], hot: [390, 516], zy: 322 } : { x0: 350, x1: 610, y: [186, 336], h: 72, ly: [138, 288], z: [112, 400], cold: [60, 330], hot: [630, 900], zy: 268 }
  const lx = P ? 262 : 496
  const zone = ([a, b], side, zo, hi) => zo > 0.001 && (
    <g opacity={zo} data-obj={`${side} zone`}>
      <rect x={a} y={G.z[0]} width={b - a} height={G.z[1] - G.z[0]} rx="10" fill={tint(SEC, 6)} stroke="var(--border)" strokeWidth="1.6" strokeDasharray="7 6" />
      {hi > 0.001 && <rect x={a} y={G.z[0]} width={b - a} height={G.z[1] - G.z[0]} rx="10" fill={PRI} opacity={0.13 * hi} />}
      {zoneText(P, side).split('\n').map((l, i) => <Txt key={i} x={(a + b) / 2} y={G.zy + i * 24} s={fsOf(P)} w={800}>{l}</Txt>)}
    </g>
  )
  const label = (i, word, p, tick) => p > 0.001 && (
    <g>
      {st.name > 0.001 && <rect x={lx - 104} y={G.ly[i] - 22} width="106" height="30" rx="8" fill={WARN} opacity={0.32 * st.name} />}
      <Txt x={lx} y={G.ly[i]} s={21} w={900} anchor="end" o={clamp(p * 4)}>port-side</Txt>
      <Txt x={lx + 7} y={G.ly[i]} s={21} w={900} anchor="start">{typ(word, (p - 0.4) / 0.6)}</Txt>
      <Check x={lx + (word === 'intake' ? 94 : 111)} y={G.ly[i] - 7} s={0.62} o={tick} />
    </g>
  )
  const air = (i, a, b, wavy, ao, since) => <AirStream pts={[[a, G.y[i]], [b, G.y[i]]]} wavy={wavy} o={ao} t={t + i * 0.3} since={since} reduced={A.reduced} />
  return (
    <g opacity={o}>
      {zone(G.cold, 'cold', st.coldO, st.coldHi)}
      {zone(G.hot, 'hot', st.hotO, st.hotHi)}
      {air(0, G.cold[0] + 10, G.x0 - 3, false, st.in1, st.in1S)}
      {air(0, G.x1 + 3, G.hot[1] - 10, true, st.out1, st.out1S)}
      {air(1, G.cold[0] + 10, G.x0 - 3, false, st.in2, st.in2S)}
      {air(1, G.x1 + 3, G.hot[1] - 10, true, st.out2, st.out2S)}
      <SideDevice P={P} x0={G.x0} x1={G.x1} y={G.y[0]} h={G.h} kind="switch" ports="left" text="switch" portsHi={st.ports1} t={t} reduced={A.reduced} />
      <SideDevice P={P} x0={G.x0} x1={G.x1} y={G.y[1]} h={G.h} kind="switch" ports="right" text="switch" portsHi={st.ports2} t={t} reduced={A.reduced} />
      {label(0, 'intake', st.l1, st.ok1)}
      {label(1, 'exhaust', st.l2, st.ok2)}
    </g>
  )
}
// IDF-2: the 12U wall cabinet cut from the side, in its closet. Air goes in at the front and out through a vent in the top.
const CLOSET_GEAR = [0.72, 0.72, 0.2, 0.3, 0.46, 0.3, 0.2] // how deep U1 … U7 reach
function WallCloset({ A, P, o }) {
  if (!(o > 0.001)) return null
  const t = A.t, fs = fsOf(P)
  const G = P ? { X0: 40, X1: 500, Y0: 110, Y1: 566, c0: 206, c1: 436, u: 26, cy1: 536, wall: 456, up: 382, th: [84, 176], ox: 412 } : { X0: 160, X1: 802, Y0: 92, Y1: 478, c0: 480, c1: 744, u: 21.5, cy1: 454, wall: 766, up: 664, th: [222, 166], ox: 694 }
  const cy0 = G.cy1 - 12 * G.u, yU = U => G.cy1 - U * G.u, iy = yU(4) + 2
  const vent = 26, inO = A.p('intake8', 0.3), outO = A.on('exhaust8') ? 1 : 0
  const drop = A.p('bundles8', 0.4), aside = A.p('cover8', 0.5, -0.3, smooth)
  const block = clamp((drop - 0.7) * 3.4) * (1 - aside), open = A.p('ventilation8', 0.6, 0, smooth)
  const bx = mix(G.up, G.up - (P ? 82 : 86), aside), by = mix(cy0 - (P ? 62 : 58), cy0 - 13, drop)
  const heat = 0.25 + 0.5 * A.p('intake8', 9.5, 0, lin) - 0.42 * A.p('ventilation8', 1.9, 0.5)
  const seven = glow(A, 'seven8', 2.4), gaps = A.p('gaps8', 0.3), five = glow(A, 'gaps8', 2)
  const outTop = open > 0.6 ? G.Y0 - (P ? 24 : 20) : G.Y0 + 12
  const line = { fill: 'none', stroke: PRI, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <g opacity={o} data-obj="closet">
      <path d={`M ${G.up - vent - 6} ${G.Y0} L ${G.X0} ${G.Y0} L ${G.X0} ${G.Y1} L ${G.X1} ${G.Y1} L ${G.X1} ${G.Y0} L ${G.up + vent + 6} ${G.Y0}`} {...line} stroke={SEC} />
      <path d={`M ${G.up - vent - 6} ${G.Y0} L ${mix(G.up, G.up - vent - 6, open)} ${G.Y0} M ${G.up + vent + 6} ${G.Y0} L ${mix(G.up, G.up + vent + 6, open)} ${G.Y0}`} {...line} stroke={SEC} />
      {glow(A, 'ventilation8', 1.8) > 0.001 && <rect x={G.up - vent - 10} y={G.Y0 - 9} width={2 * vent + 20} height="18" rx="8" fill={WARN} opacity={0.4 * glow(A, 'ventilation8', 1.8)} />}
      <path d={`M ${G.wall} ${G.Y0 + 14} L ${G.wall} ${G.Y1 - 6}`} {...line} strokeWidth="4" />
      {Array.from({ length: 9 }, (_, i) => { const y = mix(G.Y0 + 28, G.Y1 - 14, i / 8); return <line key={i} x1={G.wall + 4} y1={y + 6} x2={G.wall + 13} y2={y - 4} stroke={SEC} strokeWidth="2" /> })}
      <path d={`M ${G.c0} ${cy0} L ${G.c0} ${G.cy1} L ${G.c1} ${G.cy1} L ${G.c1} ${cy0} L ${G.up + vent} ${cy0} M ${G.up - vent} ${cy0} L ${G.c0} ${cy0}`} {...line} strokeWidth="3.4" />
      <path d={`M ${G.up - vent} ${cy0} L ${G.up + vent} ${cy0}`} {...line} strokeWidth="2.6" strokeDasharray="3 8" />
      <path d={`M ${G.c1} ${cy0 + 40} L ${G.wall} ${cy0 + 40} M ${G.c1} ${G.cy1 - 40} L ${G.wall} ${G.cy1 - 40}`} {...line} />
      {seven > 0.001 && <rect x={G.c0 + 2} y={yU(7) - 1} width={(G.c1 - G.c0) * 0.76} height={7 * G.u + 2} rx="6" fill={WARN} opacity={0.3 * seven} />}
      {CLOSET_GEAR.map((d, i) => (i === 1 ? null : <rect key={i} x={G.c0 + 6} y={yU(i === 0 ? 2 : i + 1) + 2} width={d * (G.c1 - G.c0)} height={(i === 0 ? 2 : 1) * G.u - 4} rx="2.5" fill={SURF} stroke={PRI} strokeWidth="2" />))}
      {[8, 9, 10, 11, 12].map((U, i) => { const p = A.p('cover8', 0.35, 0.35 + i * 0.32); return <g key={U}><rect x={G.c0 + 6} y={yU(U) + 2} width="10" height={G.u - 4} rx="2" fill="none" stroke={SEC} strokeWidth="1.4" strokeDasharray="3 3" opacity={1 - p} />{p > 0.001 && <rect x={G.c0 + 6 - (1 - p) * 50} y={yU(U) + 2} width="10" height={G.u - 4} rx="2" fill={five > 0.3 ? WARN : SEC} stroke={PRI} strokeWidth="2" opacity={clamp(p * 2)} />}</g> })}
      <AirStream pts={[[G.X0 + (P ? 26 : 50), iy], [G.c0 - 4, iy]]} o={inO} t={t} since={A.since('intake8') * 2} reduced={A.reduced} />
      <AirStream pts={[[G.c0 + 0.52 * (G.c1 - G.c0), iy], [G.up, iy], [G.up, cy0 + 8]]} wavy o={outO * 0.8} t={t} since={A.since('exhaust8') * 3} reduced={A.reduced} s={0.8} />
      <AirStream pts={[[G.up, cy0 - 2], [G.up, outTop]]} wavy o={A.on('exhaust8', 0.5) ? 1 - 0.9 * block : 0} t={t} reduced={A.reduced} s={0.8} gap={26} />
      <Say A={A} k="intake8" x={(G.X0 + G.c0) / 2 + (P ? 8 : 20)} y={iy - 20} P={P} s={22} anchor="middle">in</Say>
      <Say A={A} k="exhaust8" x={G.ox} y={cy0 - 30} P={P} s={22}>out</Say>
      {drop > 0.001 && (
        <g opacity={clamp(drop * 3)} transform={`translate(${bx.toFixed(1)} ${by.toFixed(1)})`} data-obj="cable bundle">
          <rect x="-33" y="-10" width="66" height="20" rx="10" fill={SURF} stroke={aside < 0.5 ? WARN : SEC} strokeWidth="2.8" />
          <path d="M -24 -4 L 24 -4 M -24 3 L 24 3 M -10 -10 L -10 10 M 10 -10 L 10 10" stroke={aside < 0.5 ? WARN : SEC} strokeWidth="2.2" fill="none" />
        </g>
      )}
      <OnPill x={(G.c0 + G.c1) / 2} y={P ? G.Y1 + 34 : G.Y1 + 27} text="IDF-2: 12U wall cabinet" s={fs} w={800} />
      {/* the growth of the plan: not bought yet */}
      {(() => { const go = io(A, 'growth8', 'seven8', 0.35, 0.35); return go > 0.001 && <g opacity={go}>{[8, 9, 10].map((U, i) => <rect key={U} x={G.c0 + 22} y={yU(U) + 2} width={[0.2, 0.3, 0.46][i] * (G.c1 - G.c0)} height={G.u - 4} rx="2.5" fill={tint(SEC, 7)} stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />)}<OnPill x={G.c0 - 16} y={yU(9) + 18} text="growth: later" s={fs} w={800} anchor="end" hi={glow(A, 'growth8', 1.2)} /></g> })()}
      {seven > 0.001 && <OnPill x={G.c0 - 16} y={yU(6)} text="7U" s={fs} w={800} anchor="end" o={seven} />}
      {gaps > 0.001 && <g opacity={gaps}><path d={`M ${G.c0 - 8} ${yU(12) + 3} L ${G.c0 - 16} ${yU(12) + 3} L ${G.c0 - 16} ${yU(7) - 3} L ${G.c0 - 8} ${yU(7) - 3}`} {...line} strokeWidth="2.4" /><Txt x={G.c0 - 26} y={(yU(12) + yU(7)) / 2 + 7} s={fs} w={800} anchor="end">5 gaps</Txt></g>}
      <Thermo x={G.th[0]} y={G.th[1]} k={heat} o={1} s={1.1} />
    </g>
  )
}
// b9: page 4's airflow checker, as the four combinations to try. No answers: that's the learner's job.
function CheckerGrid({ A, P, o }) {
  if (!(o > 0.001)) return null
  const fs = fsOf(P)
  const G = P ? { t: 150, h: 226, x: [262, 416], w: 138, y: [286, 392], c: 86, lx: 40 } : { t: 132, h: 192, x: [510, 710], w: 180, y: [248, 348], c: 82, lx: 200 }
  return (
    <g opacity={o} data-obj="airflow checker">
      <rect x={P ? 24 : 176} y={G.t - 44} width={P ? 492 : 648} height={P ? 368 : 318} rx="14" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <Txt x={P ? 270 : 500} y={G.t} s={24} w={900}>page 4: airflow checker</Txt>
      <Txt x={G.lx} y={G.h} s={fs} w={700} fill={SEC} anchor="start">ports in the</Txt>
      {['cold aisle', 'hot aisle'].map((l, i) => <Txt key={l} x={G.lx} y={G.y[i] + 7} s={fs} w={800} anchor="start">{l}</Txt>)}
      {['intake', 'exhaust'].map((l, i) => <Txt key={l} x={G.x[i]} y={G.h} s={fs} w={800}>{l}</Txt>)}
      {[0, 1, 2, 3].map(i => {
        const cx = G.x[i % 2], cy = G.y[i >> 1], k = A.p('combos9', 0.25, i * 0.32), g = glow(A, 'combos9', 0.5, i * 0.32)
        return (
          <g key={i}>
            {g > 0.001 && <rect x={cx - G.w / 2 - 6} y={cy - G.c / 2 - 6} width={G.w + 12} height={G.c + 12} rx="14" fill={WARN} opacity={0.35 * g} />}
            <rect x={cx - G.w / 2} y={cy - G.c / 2} width={G.w} height={G.c} rx="10" fill={tint(SEC, 7)} stroke={k > 0.5 ? PRI : SEC} strokeWidth="2.4" strokeDasharray={k > 0.5 ? undefined : '7 6'} />
            <Txt x={cx} y={cy + 11} s={32} w={900} o={k}>?</Txt>
          </g>
        )
      })}
    </g>
  )
}
// a loose fan module: a small box with a fan and a colored tab
function FanModule({ x, y, tab, t, reduced }) {
  return (
    <g transform={`translate(${x} ${y})`} data-obj="fan module">
      <rect x="-19" y="-15" width="38" height="34" rx="5" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <rect x="-9" y="-23" width="18" height="8" rx="2.5" fill={tab} stroke={PRI} strokeWidth="1.6" />
      <g transform={`translate(0 2) rotate(${reduced ? 0 : ((t * 0.3) % 1) * 360}) scale(0.62)`}><Glyph kind="fan" c={SEC} /></g>
    </g>
  )
}
function PortSide({ A, P }) {
  const t = A.t, fs = fsOf(P), G = rackSideGeo(P, {}), top = G.rows[0]
  const cold = zoneText(P, 'cold'), hot = zoneText(P, 'hot')
  const side1 = 1 - A.p('two2', 0.35)
  const pairA = A.p('two2', 0.45, 0.35) * (1 - A.p('server4', 0.3)), pairB = A.p('exam10', 0.4, 0.3) * (1 - A.p('blanking10', 0.3))
  const side2 = A.p('server4', 0.45, 0.3) * (1 - A.p('cabinet8', 0.35))
  const closet = A.p('cabinet8', 0.45, 0.35) * (1 - A.p('checker9', 0.35))
  const on = k => (A.on(k) ? 1 : 0)

  // the first rack: one switch, drawn large, turned round, and mounted at the top
  const has = A.on('ports0'), solo = has ? 1 - A.p('top1', 0.7, 0, smooth) : 0
  const lab = (1 - A.p('top1', 0.2)) * (1 - glow(A, 'either1', 0.4))
  const sBack = A.p('servers1', 0.3), dimS = 0.8 * A.p('switches0', 0.4) * (1 - sBack)
  // b0: the air goes straight through, first one way, then the other: which way isn't decided yet
  const ride = [0.05, 1.4].map(d => ({ p: A.p('air0', 1, d, smooth), o: A.p('air0', 0.2, d) * (1 - A.p('air0', 0.25, d + 1)) }))
  const S = G.solo, midY = (S[1] + S[3]) / 2, off = P ? 28 : 32
  const through = ({ p: q, o: ao }, i) => { // an arrow with a tail, riding the length of the switch
    if (!(ao > 0.001)) return null
    const d = i ? -1 : 1, a = i ? S[2] + 34 : S[0] - 34, b = i ? S[0] - 46 : S[2] + 46, x = mix(a, b, q), y = midY - off, tail = Math.min(90, Math.abs(x - a) + 14)
    return <path key={i} d={`M ${x - d * tail} ${y} L ${x} ${y} M ${x - d * 12} ${y - 11} L ${x} ${y} L ${x - d * 12} ${y + 11}`} fill="none" stroke={PRI} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" opacity={ao} data-obj="air" />
  }
  const look = io(A, 'look1', null, 0.4)

  // the server rack of b4 to b7. It steps out for the second order (b5) and comes back for "the wrong one" (b6)
  const away = A.p('turn5', 0.35) * (1 - A.p('#6', 0.4, 0.15, smooth)), again = A.on('#6'), bad = A.on('wrong6')
  const swAir = bad
    ? { in: A.p('wrong6', 0.3, 0.7), out: A.p('wrong6', 0.3, 0.7), rev: 1, inSince: undefined, outSince: undefined }
    : { in: on('supply5'), out: on('blow5'), inSince: A.since('supply5') * 2, outSince: A.since('blow5') * 2 }
  const next = A.p('turn5', 0.45, 0.18) * (1 - A.p('#6', 0.3)) // the other rack
  const lab36 = A.p('lab9', 0.45, 0.25) * (1 - A.p('exam10', 0.3)) // b9: the server rack again, for Lab 36
  const optO = A.p('version4', 0.3), won = A.on('exhaust5')
  const O = P ? { y: 566, a: 150, b: 390, m: 270, s: 604, s1: 40, s2: 160 } : { y: 494, a: 370, b: 590, m: 480, s: 494, s1: 60, s2: 170 }
  const L = P ? { y: 560, ty: 612, sl: 90, st: 90, f: [246, 294], ft: 270, m: 450, my: 567 } : { y: 496, ty: 503, sl: 92, st: 133, f: [420, 472], ft: 506, m: 800, my: 503 }
  const facts = 1 - A.p('cabinet8', 0.3)
  return (
    <g>
      <OrderTracker P={P} fill={[1, 1, 1, A.p('line9', 0.2)]} teaching={3} pPillO={lane(A, 'line9')} pulse={[0, 0, 0, bmp(A, 'line9', 0.9)]} />
      {side1 > 0.001 && (
        <RackSide P={P} t={t} reduced={A.reduced} o={side1} solo={solo} soloId="sw"
          zones={{ cold: { text: cold }, hot: { text: hot, hi: glow(A, 'hot1', 9) } }}
          soloLabels={{ ports: A.p('ports0', 0.3) * lab, fans: A.p('fans0', 0.3) * lab }}
          slots={[
            has
              ? { id: 'sw', kind: 'switch', ports: 'left', text: 'switch', o: A.p('ports0', 0.35), fansO: A.p('fans0', 0.35), fansHi: glow(A, 'fans0', 2), portsHi: Math.max(glow(A, 'ports0', 1.5), glow(A, 'back1', 1.4), glow(A, 'look1', 9)), hi: glow(A, 'switch1', 1.2), turn: A.p('either1', 0.6), air: { in: 0, out: 0 } }
              : { id: 'e0', kind: 'empty' },
            { id: 'e1', kind: 'empty', o: 1 - solo },
            { id: 'srv', kind: 'server', text: 'server', dim: dimS, portsO: sBack, portsHi: glow(A, 'network1', 2) },
          ]}
          air={{ in: on('front0') * (1 - 0.8 * dimS), out: on('front0') * (1 - 0.8 * dimS), inSince: A.since('front0') * 2.5, outSince: A.since('front0') * 2.5 - 2 }}
          cord={{ p: A.p('short1', 0.6), a: 'sw', b: 'srv' }}>
          <Txt x={(top.x0 + top.x1) / 2} y={top.cy + 12} s={36} w={900} o={io(A, 'backwards0', 'ports0', 0.3, 0.25)}>?</Txt>
          {ride.map(through)}
          {look > 0.001 && <path d={`M ${top.x1 + 8} ${top.cy} L ${mix(top.x1 + 8, G.hot[0] + (P ? 78 : 130), look)} ${top.cy} m -13 -10 l 13 10 l -13 10`} fill="none" stroke={PRI} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />}
        </RackSide>
      )}
      <PairView A={A} P={P} o={pairA} st={{
        l1: tp(A, 'intake2', 'port-side intake'), l2: tp(A, 'exhaust2', 'port-side exhaust'), name: glow(A, 'name2', 2.2),
        in1: on('in2k2'), in1S: A.since('in2k2') * 2, out2: on('out2'), out2S: A.since('out2') * 2,
        out1: on('breathe3'), out1S: A.since('breathe3') * 2, in2: on('blow3'), in2S: A.since('blow3') * 2,
        ports1: Math.max(glow(A, 'describes2', 9), glow(A, 'cold3', 3)), ports2: Math.max(glow(A, 'describes2', 9), glow(A, 'hot3', 3)),
        coldO: A.p('cold3', 0.4), hotO: A.p('hot3', 0.4), coldHi: glow(A, 'cold3', 2.4), hotHi: glow(A, 'hot3', 2.4), ok1: A.p('intake3', 0.25), ok2: A.p('exhaust3', 0.25),
      }} />
      {pairA > 0.001 && (P
        ? <g opacity={pairA}><Say A={A} k="question3" x={270} y={90} P={P} s={22} w={900} anchor="middle">Which aisle do</Say><Say A={A} k="question3" x={270} y={116} P={P} s={22} w={900} anchor="middle" delay={0.6}>the ports face?</Say></g>
        : <g opacity={pairA}><Say A={A} k="question3" x={480} y={98} P={P} s={22} w={900} anchor="middle">Which aisle do the ports face?</Say></g>)}
      {side2 * (1 - away) > 0.001 && (
        <g transform={away > 0.001 ? `translate(${(-70 * away).toFixed(1)} 0)` : undefined}>
        <RackSide P={P} t={t} reduced={A.reduced} o={side2 * (1 - away) * (1 - 0.55 * A.p('vendors7', 0.4))} soloId="none"
          zones={{ cold: { text: cold, hi: glow(A, 'cold4', 2) }, hot: { text: hot, q: 1 - A.p('hot5', 0.3), hi: Math.max(glow(A, 'hot5', 1.8), glow(A, 'breathing6', 1.4), glow(A, 'hottest6', 2)) } }}
          slots={[
            A.on(again ? 'wrong6' : 'top4')
              ? { id: 'sw', kind: 'switch', ports: 'right', p: A.p(again ? 'wrong6' : 'top4', again ? 0.6 : 0.7), text: bad ? 'intake' : 'switch', warn: bad ? 1 : 0, lights: A.p('work6', 0.3), portsHi: Math.max(glow(A, 'ports4', 1.4), glow(A, 'blow5', 1.2), glow(A, 'breathing6', 1.6)), fansHi: Math.max(glow(A, 'supply5', 2.4), glow(A, 'fans7', 2)), air: swAir }
              : { id: 'e0', kind: 'empty' },
            { id: 's1', kind: 'server', text: 'server', portsO: 1, frontHi: glow(A, 'cold4', 2), portsHi: glow(A, 'beside4', 1.8) },
            { id: 's2', kind: 'server', text: 'server', portsO: 1, frontHi: glow(A, 'cold4', 2), portsHi: glow(A, 'beside4', 1.8) },
          ]}
          air={{ in: 1, out: 1, thick: A.p('hottest6', 0.4) }}
          thermo={{ slot: 'sw', o: A.p('runs6', 0.3), k: 0.3 + 0.7 * A.p('runs6', 1.1, 0.1), red: A.p('runs6', 0.2, 1) }}>
          <OnPill x={(G.hot[0] + G.hot[1]) / 2} y={P ? 134 : 128} text="link ✓" s={fs} w={800} o={A.p('work6', 0.3)} />
          <OnPill x={P ? 270 : (G.cold[0] + G.cold[1]) / 2} y={P ? 234 : 220} text="overheating" s={fs} w={800} o={A.p('runs6', 0.3, 0.9)} fill={FAULT_TEXT} stroke={FAULT} />
          <Say A={A} k="server4" x={270 + (P ? 0 : 210)} y={G.nameY} P={P} anchor="middle" whole>server rack</Say>
          {/* the guess, then its answer: both leave with this rack */}
          <OnPill x={O.a} y={O.y} text="intake?" s={22} w={800} stroke={SEC} o={optO * (won ? 1 - A.p('exhaust5', 0.3) : 1)} hi={glow(A, 'intake4', 1.4)} />
          <OnPill x={O.b} y={O.y} text={won ? 'exhaust ✓' : 'exhaust?'} s={22} w={800} stroke={won ? PRI : SEC} o={optO * (again ? 0 : 1)} hi={Math.max(glow(A, 'exhaust4', 9), glow(A, 'exhaust5', 2))} />
          <Pop A={A} k="exhaust5" x={O.b} y={O.y - 8} r={46} />
        </RackSide>
        </g>
      )}
      {/* the second order: another rack, and another switch, its ports at the front beside the patch panels */}
      {next > 0.001 && (
        <g transform={next < 1 && !again ? `translate(${(70 * (1 - next)).toFixed(1)} 0)` : undefined}>
          <RackSide P={P} t={t} reduced={A.reduced} o={next} soloId="none"
            zones={{ cold: { text: cold, hi: glow(A, 'cold5k2', 9) }, hot: { text: hot } }}
            slots={[
              A.on('goes5')
                ? { id: 'sw2', kind: 'switch', ports: 'left', p: A.p('goes5', 0.7), text: 'switch', portsHi: Math.max(glow(A, 'front5', 1), glow(A, 'cold5k2', 9)), air: { in: on('air5'), out: on('air5'), inSince: A.since('air5') * 4, outSince: A.since('air5') * 4 - 2 } }
                : { id: 'e2', kind: 'empty' },
              { id: 'pp1', kind: 'empty', o: 0 }, { id: 'pp2', kind: 'empty', o: 0 },
            ]}>
            {[G.rows[1], G.rows[2]].map((q, i) => {
              const h = Math.min(q.h - 12, P ? 84 : 78), w = P ? 44 : 56
              return (
                <g key={i} data-obj="patch panel">
                  <rect x={q.x0} y={q.cy - h / 2} width={w} height={h} rx="5" fill={SURF} stroke={PRI} strokeWidth="2.6" />
                  {[0, 1, 2, 3, 4].map(j => <rect key={j} x={q.x0 + 4} y={q.cy - h / 2 + 7 + j * ((h - 6) / 5)} width="9" height="9" rx="1.5" fill="none" stroke={PRI} strokeWidth="2" />)}
                  <Txt x={q.x0 + w + 14} y={q.cy + 7} s={fs} w={800} anchor="start">patch panel</Txt>
                </g>
              )
            })}
            <Say A={A} k="rack5" x={P ? 270 : 480} y={G.nameY} P={P} anchor="middle" whole>another rack</Say>
            <OnPill x={O.a} y={O.y} text="intake ✓" s={22} w={800} stroke={PRI} o={A.p('intake5', 0.2)} hi={glow(A, 'intake5', 9)} />
            <Pop A={A} k="intake5" x={O.a} y={O.y - 8} r={46} />
          </RackSide>
        </g>
      )}
      {/* the method, for both orders */}
      {!again && A.on('first5') && (
        <g>
          <OnPill x={O.s1} y={O.s} text="1 · aisle" s={fs} w={800} anchor="start" o={A.p('first5', 0.3)} hi={Math.max(glow(A, 'first5', 1), glow(A, 'cold5k2', 1.6))} />
          <OnPill x={O.s2} y={O.s} text="2 · model" s={fs} w={800} anchor="start" o={A.p('model5', 0.3)} hi={Math.max(glow(A, 'model5', 1), glow(A, 'intake5', 9))} />
        </g>
      )}
      {/* no setting, not the color, read the model number */}
      {A.on('setting7') && facts > 0.001 && (
        <g opacity={facts}>
          <g opacity={A.p('setting7', 0.3)}>
            <ShopGlyph kind="slider" x={L.sl} y={L.y} s={1} />
            <XBadge x={L.sl + 22} y={L.y - 13} s={0.62} tone="neutral" />
            <Txt x={L.st} y={L.ty} s={fs} w={800} anchor={P ? 'middle' : 'start'}>no setting</Txt>
          </g>
          {L.f.map((x, i) => { const p = A.p('vendors7', 0.35, i * 0.25); return p > 0.001 && <g key={i} opacity={p} transform={`translate(0 ${((1 - p) * 14).toFixed(1)})`}><FanModule x={x} y={L.y} tab={i ? 'var(--accent-blue)' : 'var(--accent-purple)'} t={t} reduced={A.reduced} />{A.on('learn7') && <XBadge x={x + 13} y={L.y - 18} s={0.6 * A.p('learn7', 0.25, i * 0.12)} tone="neutral" />}</g> })}
          <Say A={A} k="learn7" x={L.ft} y={L.ty} P={P} anchor={P ? 'middle' : 'start'} delay={0.2}>not the color</Say>
          <OnPill x={L.m} y={L.my} text="model no." s={fs} w={800} stroke={PRI} o={A.p('model7', 0.25)} hi={glow(A, 'model7', 9)} />
        </g>
      )}
      <WallCloset A={A} P={P} o={closet} />
      <CheckerGrid A={A} P={P} o={A.p('checker9', 0.4, 0.3) * (1 - A.p('lab9', 0.3))} />
      {/* the same choice, in Lab 36 */}
      {lab36 > 0.001 && (
        <RackSide P={P} t={t} reduced={A.reduced} o={lab36} soloId="none" y1={P ? 440 : 376}
          zones={{ cold: { text: cold }, hot: { text: hot } }}
          slots={[
            { id: 'sw', kind: 'switch', ports: 'right', p: A.p('lab9', 0.7, 0.9), text: 'switch', portsHi: glow(A, 'choice9', 9), air: { in: 0, out: 0 } },
            { id: 's1', kind: 'server', text: 'server', portsO: 1 }, { id: 's2', kind: 'server', text: 'server', portsO: 1 },
          ]} air={{ in: 1, out: 1 }}>
          <Say A={A} k="lab9" x={P ? 270 : 480} y={P ? 470 : 406} P={P} anchor="middle" whole>server rack</Say>
          <OnPill x={P ? 190 : 400} y={P ? 540 : 438} text="intake?" s={22} w={800} stroke={SEC} o={A.p('choice9', 0.25)} hi={glow(A, 'choice9', 9)} />
          <OnPill x={P ? 350 : 560} y={P ? 540 : 438} text="exhaust?" s={22} w={800} stroke={SEC} o={A.p('choice9', 0.25, 0.25)} hi={glow(A, 'choice9', 9, 0.25)} />
        </RackSide>
      )}
      <LabStrip P={P} y={P ? 582 : 464} h={P ? 48 : 50} lab={36} text="step 5 · airflow" o={A.p('lab9', 0.3) * (1 - A.p('exam10', 0.3))} p={1} hi={glow(A, 'lab9', 1.6)} />
      {/* the exam card: the pair again, then the panel in the gap */}
      <PairView A={A} P={P} o={pairB} st={{
        l1: 1, l2: 1, name: 0, in1: 1, out1: 1, in2: 1, out2: 1, coldO: 1, hotO: 1, ports1: glow(A, 'cold10', 2.6), ports2: glow(A, 'hot10', 2.6),
        coldHi: glow(A, 'cold10', 2.6), hotHi: glow(A, 'hot10', 2.6), ok1: A.p('intake10', 0.25), ok2: A.p('exhaust10', 0.25),
      }} />
      <GapSide A={A} P={P} o={A.p('blanking10', 0.4, 0.3)} closed />
    </g>
  )
}

registerAnims({
  'rack-basics': RackBasics, // rack
  'rack-types': RackTypes, // types
  'rack-sizing': RackSizing, // sizing
  'hot-cold': HotCold, // aisles
  'port-side': PortSide, // ports
})
