'use client'
// Chapter 2.3 Part 1 scenes, file a: open, air, bands, steering, channels, interference (6).
// Source of truth: docs/video-plans/network-plus-2-3.md (APPROVED v2.1), the scenes' said → shown tables and Phone lines,
// plus Part 1's shared sections (Conventions, "Shared drawings — np-2-3.js", "Scenes → files"). Cue keys come from
// ch-2-3-lesson.js. Shared drawings: np-2-3.js (ApCell, Client, ClinicAir, Spectrum, AirtimeLane), np-1-8.js
// (FeatureTracker, Laptop, OkDot), np-1-6.js (Dev, Lt, StoryGlyph), np-1-4.js (LogLines, LabStrip), np-1-7.js (StepList),
// np-1-2.js (Glyph), np-2-1a.js (TopChip), KIT.
// Scene components (registered at the bottom): north-open, air-share, bands-three, band-steer, chan-math, chan-interfere.
// Drawings that live here: the North site (open), WalkieTalkie, BandRings, BandTabs + BandPanel, the decisions tracker
// and the decisions card (EXPORTED: DECISION_SLOTS, Decisions, DecisionsCard, for np-2-3b / np-2-3c and final b0),
// MiniSpectrum (the plan cards), HexPlan, BridgeRoad. AirtimeLane lives in np-2-3.js (shared).
// Colours: red only for a fault the narration names (the colliding frames); amber = this changes / a trap / a what-if;
// neutral ✕ = blocked by design (a 2.4-only card, an ignored probe). Bands and channels are told apart by labels, never by
// hue. Never scale text: labels ≥ 20 desktop / ≥ 19 phone units, mono ≥ 19.
// Airtime blocks that must keep scrolling into the next beat are carried with the recorded beat lengths (D_*) and the
// cue times (AT_*) below: the narration is recorded and frozen, so these only matter if a beat is ever re-recorded (then
// a carried block would jump a little at the beat change).
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LogLines, LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Dev, Lt, StoryGlyph, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { StepList } from '@/components/guide/lessonAnims/np-1-7'
import { FeatureTracker, Laptop, OkDot, textW } from '@/components/guide/lessonAnims/np-1-8'
import { TopChip } from '@/components/guide/lessonAnims/np-2-1a'
import { ApCell, apGeo, Client, ClinicAir, clinicAirGeo, Spectrum, chX, chMHz, specX, AirtimeLane, apTabXY } from '@/components/guide/lessonAnims/np-2-3'

const { Txt, Check, XBadge, Burst, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', OK = 'var(--success)', FAULT = 'var(--error)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)'
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
const monoW = (text, s = 19) => String(text ?? '').length * s * 0.6
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const bumpK = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => bumpK(A.since(key) - delay, dur)
// typing progress (≈ 22 characters a second, at least 0.35 s, at most 1.2 s)
const tdur = text => Math.min(1.2, Math.max(0.35, String(text || '').length / 22))
const tp = (A, key, text, delay = 0) => A.p(key, tdur(text), delay, lin)
const fi = (A, key, dur = 0.4, delay = 0) => A.p(key, dur, delay)
const fo = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)
const run = (A, key, dur = 0.8, delay = 0) => A.p(key, dur, delay, easeInOut)
const popK = (A, key, delay = 0) => mix(0.6, 1, A.p(key, 0.35, delay, backOut))
// in on a cue, out `hold` seconds later
const win = (A, key, hold = 2.5, d = 0.3) => A.p(key, d) * (1 - A.p(key, d, hold))
// a progress value only while it is moving (a ring that runs once and then disappears)
const moving = v => (v > 0.001 && v < 0.999 ? v : 0)
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.04 * clamp(k)
  const cx = x + w / 2, cy = y + h / 2
  const W = Math.max(0, (w + 2 * pad) * sc), H = Math.max(0, (h + 2 * pad) * sc)
  return <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
const burst = (A, key, x, y, r = 22, color = PRI, up) => <Burst x={x} y={y} s={A.since(key)} r={r} color={color} reduced={A.reduced} up={up} />
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
// the SCENE clock (the recorded beat lengths D summed up to this beat, plus the beat's own time) and a cue's time on it:
// exact while the cue's beat plays (from A.since), else from AT { key: [beat, seconds] } (the recorded cue times), so a
// block spawned near a beat's end keeps scrolling after it
const sceneT = (A, D) => D.slice(0, A.b).reduce((s, d) => s + d, 0) + A.t
const cueT = (A, D, AT, key) => {
  const s = A.since(key)
  if (Number.isFinite(s)) return sceneT(A, D) - s
  const at = AT[key]
  return at ? D.slice(0, at[0]).reduce((x, d) => x + d, 0) + at[1] : null
}
// the text a line shows when it is retyped on successive cues: steps [[key, text]]; a step whose text starts with the
// previous one "finishes" it (types only the new part), otherwise it types from empty
function seqText(A, steps) {
  let k = -1
  steps.forEach(([key], i) => { if (A.on(key)) k = i })
  if (k < 0) return { text: '', i: -1 }
  const [key, text] = steps[k]
  const prev = k > 0 ? steps[k - 1][1] : ''
  const keep = prev && text.startsWith(prev) ? prev.length : 0
  const p = A.p(key, tdur(text.slice(keep)), 0, lin)
  return { text: text.slice(0, keep + Math.round((text.length - keep) * p)), i: k, full: text }
}

// ---------- small local pieces ----------
// a text line with an optional glow behind it, drawn with a halo (Lt); anchor start | middle | end; y = baseline
function Line({ x, y, text, p = 1, o = 1, s = 19, w = 700, anchor = 'start', fill = PRI, hi = 0, mono }) {
  if (o <= 0.001 || !text) return null
  const W = mono ? monoW(text, s) : boldW(text, s)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o}>
      {glowR(x0 - 3, y - s * 0.95, W + 6, s * 1.25, hi, 6)}
      <Lt x={x} y={y} s={s} w={w} anchor={anchor} mono={mono} fill={fill}>{typ(text, p)}</Lt>
    </g>
  )
}
// a rounded --surface chip with a 19 / 800 label; y = the text baseline (pill y − 20 … y + 8)
function Chip({ x, y, text, p = 1, o = 1, anchor = 'start', tone = 'neutral', hi = 0, dashed, glyph, s = 19, w: fw = 800, ring = 0 }) {
  if (o <= 0.001 || text == null) return null
  const full = String(text)
  const gw = glyph ? 26 : 0
  const W = boldW(full, s) + 22 + gw, H = 28
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const c = tone === 'warn' ? WARN : tone === 'ok' ? OK : tone === 'soft' ? SEC : PRI
  return (
    <g opacity={o} data-obj="chip">
      {glowR(x0, y - 20, W, H, hi, H / 2)}
      <rect x={x0} y={y - 20} width={W} height={H} rx={H / 2} fill={tone === 'warn' ? tint(WARN, 16) : SURF} stroke={c} strokeWidth="2" strokeDasharray={dashed ? '6 5' : undefined} />
      {glyph && <g transform={`translate(${x0 + 20} ${y - 6})`}>{glyph}</g>}
      <Txt x={x0 + 11 + gw} y={y} s={s} w={fw} anchor="start">{typ(full, p)}</Txt>
      {ring > 0.001 && ring < 0.999 && <rect x={x0 - 8 * ring} y={y - 20 - 8 * ring} width={W + 16 * ring} height={H + 16 * ring} rx={H / 2 + 8 * ring} fill="none" stroke={PRI} strokeWidth={2.5 * (1 - ring) + 0.4} opacity={1 - ring} />}
    </g>
  )
}
// a small card of up to three lines (19 / 700); y0 = the first baseline, pitch 26
function NoteCard({ x, y, lines = [], o = 1, pitch = 26, w, frame = true, hi = 0 }) {
  if (o <= 0.001) return null
  const shown = lines.filter(l => l && l.text)
  if (!shown.length) return null
  const W = w || Math.max(...shown.map(l => (l.mono ? monoW(l.text) : boldW(l.text)))) + 24
  const H = pitch * (shown.length - 1) + 34
  return (
    <g opacity={o} data-obj="note card">
      {frame && <rect x={x - 12} y={y - 23} width={W} height={H} rx="10" fill={SURF} stroke={SEC} strokeWidth="2" />}
      {glowR(x - 12, y - 23, W, H, hi, 10)}
      {shown.map((l, i) => <Txt key={i} x={x} y={y + i * pitch} s={19} w={l.w || 700} anchor="start" fill={l.fill || PRI} o={dflt(l.o)} mono={l.mono}>{typ(l.text, dflt(l.p))}</Txt>)}
    </g>
  )
}
// the amber "?" pill
function QPill({ x, y, o = 1, s = 1, tone = WARN }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="question">
      <rect x="-15" y="-15" width="30" height="30" rx="15" fill={SURF} stroke={tone} strokeWidth="2.4" />
      <text x="0" y="7" fontSize="20" fontWeight="900" textAnchor="middle" fill={PRI}>?</text>
    </g>
  )
}
// an expanding ring (k 0..1, one shot)
function Ripple({ x, y, k, r = 60, r0 = 10, c = PRI }) {
  if (!(k > 0.001 && k < 0.999)) return null
  return <circle cx={x} cy={y} r={mix(r0, r, k)} fill="none" stroke={c} strokeWidth="2.6" opacity={0.75 * (1 - k)} pointerEvents="none" />
}
// an arrow with a filled head (dash = dashed)
function Arw({ a, b, p = 1, o = 1, c = PRI, w = 2.6, dash }) {
  if (o <= 0.001 || p <= 0.001) return null
  const ex = mix(a[0], b[0], clamp(p)), ey = mix(a[1], b[1], clamp(p))
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
  const head = `M ${ex} ${ey} L ${ex - 11 * Math.cos(ang - 0.45)} ${ey - 11 * Math.sin(ang - 0.45)} L ${ex - 11 * Math.cos(ang + 0.45)} ${ey - 11 * Math.sin(ang + 0.45)} Z`
  return (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeDasharray={dash ? '7 6' : undefined} strokeLinecap="round" />
      {p > 0.95 && <path d={head} fill={c} />}
    </g>
  )
}
// a curved arrow from a to b bulging up by `lift`, drawn to p, with a label over its top
function ArcArw({ a, b, lift = 30, p = 1, o = 1, label, c = PRI }) {
  if (o <= 0.001 || p <= 0.001) return null
  const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - lift
  const N = 24, pts = []
  for (let i = 0; i <= N; i++) { const u = i / N; pts.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * mx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * (my - lift * 0.0) + u * u * b[1]]) }
  const n = Math.max(1, Math.round(N * clamp(p)))
  const sub = pts.slice(0, n + 1)
  const e = sub[sub.length - 1], q = sub[Math.max(0, sub.length - 3)]
  const ang = Math.atan2(e[1] - q[1], e[0] - q[0])
  const head = `M ${e[0]} ${e[1]} L ${e[0] - 11 * Math.cos(ang - 0.45)} ${e[1] - 11 * Math.sin(ang - 0.45)} L ${e[0] - 11 * Math.cos(ang + 0.45)} ${e[1] - 11 * Math.sin(ang + 0.45)} Z`
  const topY = 0.25 * a[1] + 0.5 * my + 0.25 * b[1]
  return (
    <g opacity={o} data-obj="arrow">
      <path d={dOf(sub)} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" />
      {p > 0.95 && <path d={head} fill={c} />}
      {label && p > 0.6 && <Lt x={mix(a[0], b[0], 0.5)} y={topY - 10} s={19} w={800}>{label}</Lt>}
    </g>
  )
}

// ====================================================================================================================
// The decisions tracker + the decisions card (exported: every Part 1 scene from bands to placements draws the tracker;
// final b0 grows the card)
// ====================================================================================================================
export const DECISION_SLOTS = ['Which band', 'Channel and width', 'What the law allows', 'The network\'s name', 'How devices connect', 'Where the signal goes']
// Decisions({ P, fill [0..1 × 6], teaching (slot index being taught), pPillO (phone: the pill IN the top lane, 2.5 s after
// a ring or tick), laneO (phone: fade the dots while a scene chip borrows the lane), pulse, o }) — FeatureTracker `line` on
// desktop (end-anchored at (920, 46)), six dots centred in the phone top lane with pPill 'lane'.
export function Decisions({ P, fill = [], teaching, pPillO = 0, laneO = 1, pulse = [], o = 1 }) {
  return <FeatureTracker P={P} n={6} slots={DECISION_SLOTS} fill={fill} noun="decisions" teaching={teaching} layout="line" pLayout="dots" pPill="lane" pPillO={pPillO} laneO={laneO} pulse={pulse} o={o} />
}
// DecisionsCard({ P, box [x0, y0, x1, y1], o, title, titleP, rows [{ p (the decision typed 0..1; 0 = not shown yet),
//   done (✓ 0..1), hi, aid, aidP, aidO }], pitch, aidX, slots }) — the opaque card of Part 1's six decisions. Each row
//   appears only on its word (p); its circle is drawn from the start (an empty circle until done). Desktop: the aid on
//   the same line, start-anchored at aidX (default 28 right of the longest decision); phone: the aid on its own line
//   under the decision (19 / 600, from x0 + 28), so a phone row is two lines when it has an aid.
//   Defaults: desktop box [200, 120, 760, 470], phone [24, 120, 516, 520] (air b6); final b0 passes its own box,
//   pitch (desktop 56, phone 64) and aidX 420.
export function DecisionsCard({ P, box, o = 1, title, titleP = 1, rows = [], pitch, aidX, slots = DECISION_SLOTS }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = box || (P ? [24, 120, 516, 520] : [200, 120, 760, 470])
  const head = title ? (P ? 44 : 50) : 14
  const N = slots.length
  const pt = pitch || (y1 - y0 - head - 14) / N
  const ax = aidX ?? x0 + 52 + Math.max(...slots.map(s => boldW(s))) + 28
  return (
    <g opacity={o} data-obj="decisions card">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="14" fill={SURF} stroke="var(--border)" strokeWidth="2" />
      {title && <Txt x={x0 + 20} y={y0 + (P ? 32 : 36)} s={P ? 20 : 22} w={900} anchor="start">{typ(title, titleP)}</Txt>}
      {slots.map((s, i) => {
        const r = rows[i] || {}
        const two = P && r.aid
        const y = y0 + head + pt * i + (two ? pt * 0.38 : pt * 0.5) + 7
        const f = clamp(dflt(r.done, 0)), rp = clamp(dflt(r.p, 0))
        const ao = clamp(dflt(r.aidO, r.aid ? 1 : 0))
        return (
          <g key={i}>
            {dflt(r.hi, 0) > 0.001 && <rect x={x0 + 10} y={y - 25} width={x1 - x0 - 20} height={two ? 58 : 34} rx="9" fill={WARN} opacity={0.3 * r.hi} />}
            {f > 0.001 ? <OkDot x={x0 + 28} y={y - 7} r={10} o={Math.min(1, f * 2)} /> : <circle cx={x0 + 28} cy={y - 7} r="9" fill="none" stroke={SEC} strokeWidth="2" />}
            {rp > 0.001 && <Txt x={x0 + 52} y={y} s={19} w={800} anchor="start">{typ(s, rp)}</Txt>}
            {r.aid && ao > 0.001 && <Txt x={P ? x0 + 52 : ax} y={P ? y + 26 : y} s={19} w={600} anchor="start" fill={SEC}>{typ(r.aid, dflt(r.aidP))}</Txt>}
          </g>
        )
      })}
    </g>
  )
}
// the phone tracker pill (in the lane) for 2.5 s after any of these cues
const lanePill = (A, keys) => Math.max(0, ...keys.map(k => win(A, k, 2.5)))

// ====================================================================================================================
// 1 · open — The access point that keeps moving (north-open)
// ====================================================================================================================
const D_OPEN = [10, 9.43, 8.15, 13.4]
const OPEN_LOG = 'radar detected on channel 100, moving to channel 40'
function openGeo(P) {
  return P
    ? { box: [24, 96, 516, 390], name: [40, 122], ap: [270, 170], tabs: [[110, 300], [270, 316], [430, 300]], few: [270, 368], noCh: [316, 183, 'start'], apQ: [306, 140],
      port: { glyph: [420, 456], gs: 1.2, label: [420, 504], text: 'airport', sweep: [476, 436], sr: 26 }, dist: { a: [400, 390], b: [466, 420], text: [300, 456, 'start'] },
      log: { x: 24, y: 544, w: 492, pitch: 72 }, badge: [500, 534], radarQ: [478, 562],
      opts: [[40, 412], [40, 448], [40, 484]], fix: [40, 92], topics: [[40, 508], [280, 508], [40, 548], [280, 548]] }
    : { box: [60, 120, 520, 430], name: [76, 146], ap: [290, 200], tabs: [[150, 360], [290, 380], [430, 360]], few: [290, 418], noCh: [200, 207, 'end'], apQ: [330, 170],
      port: { glyph: [800, 270], gs: 1.6, label: [800, 330], text: 'regional airport', sweep: [800, 196], sr: 44 }, dist: { a: [540, 270], b: [740, 270], text: [640, 258, 'middle'] },
      log: { x: 60, y: 456, w: 840, pitch: 36 }, badge: [890, 484], radarQ: [105, 470],
      opts: [[600, 366], [600, 400], [600, 434]], fix: [40, 90], topics: [[200, 488], [420, 488], [560, 488], [700, 488]] }
}
// the radar sweep: a dashed circle with a line turning once every 2 s
function Sweep({ x, y, r, t, reduced, o = 1 }) {
  if (o <= 0.001) return null
  const a = reduced || !Number.isFinite(t) ? -Math.PI / 4 : (t / 2) * Math.PI * 2 - Math.PI / 2
  return (
    <g opacity={o} aria-hidden="true">
      <circle cx={x} cy={y} r={r} fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="5 5" />
      <line x1={x} y1={y} x2={x + r * Math.cos(a)} y2={y + r * Math.sin(a)} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={x} cy={y} r="3" fill={PRI} />
    </g>
  )
}
function NorthOpen({ A, P }) {
  const t = A.t, R = A.reduced
  const G = openGeo(P)
  const [bx0, by0, bx1, by1] = G.box
  const ap = G.ap
  const dim = mix(1, 0.3, A.p('air3', 0.6))
  // tablets drop off and come back
  const drop = fi(A, 'drop0', 0.3) * fo(A, 'back0', 0.5)
  // the airport group
  const portO = fi(A, 'airport0', 0.35)
  const groupOut = P ? fo(A, 'power2', 0.4) : 1
  const portLabelO = P ? 1 : fo(A, 'power2', 0.4)
  const distP = A.p('miles0', 0.6, 0, lin)
  // the log line, typed in three parts
  const typedChars = 18 * A.p('radar1', 0.6, 0, lin) + 13 * A.p('hundred1', 0.5, 0, lin) + 20 * A.p('moving1', 0.8, 0, lin)
  const pTyped = P ? (18 * A.p('radar1', 0.6, 0, lin) + 12 * A.p('hundred1', 0.5, 0, lin) + 20 * A.p('moving1', 0.8, 0, lin)) / 50 : typedChars / OPEN_LOG.length
  const logO = fi(A, 'log1', 0.35) * fo(A, 'air3', 0.4)
  // option chips fold into the dock chip on «Hold»
  const fold = run(A, 'hold2', 0.5)
  const dockAt = P ? [270, 46] : [40, 46]
  const optTexts = ['raise the power?', 'replace the AP?', 'change something else?']
  const optKeys = ['power2', 'replace2', 'else2']
  const stopwatch = <StoryGlyph kind="stopwatch" x={0} y={0} s={0.62} />
  return (
    <g>
      {/* the building, its AP and tablets (dim on «air») */}
      <g opacity={dim}>
        <g data-obj="site">
          {glowR(bx0, by0, bx1 - bx0, by1 - by0, pk(A, 'north0', 1.2), 14)}
          <rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} rx="16" fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="9 7" />
          <Line x={G.name[0]} y={G.name[1]} text="North clinic" s={P ? 19 : 20} w={800} hi={pk(A, 'north0', 1.2)} />
        </g>
        {G.tabs.map((p, i) => (
          <Client key={i} P={P} kind="tablet" x={p[0]} y={p[1]} t={t} reduced={R} bars={1} dropped={drop} to={ap} linkO={1 - drop} flow={1 - drop} hi={pk(A, 'tablets0', 1, i * 0.2)} />
        ))}
        <ApCell P={P} x={ap[0]} y={ap[1]} t={t} reduced={R} name="access point" arcs={1}
          ch={{ text: A.on('forty1') ? 'ch 40' : 'ch 100', o: fi(A, 'hundred1', 0.3), warn: A.on('forty1') ? 1 : 0, hi: pk(A, 'forty1', 0.8) }} />
        <Chip x={G.few[0]} y={G.few[1] + 7} anchor="middle" text="a few seconds" o={fi(A, 'seconds0', 0.3) * fo(A, 'back0', 0.4, 0.5)} p={tp(A, 'seconds0', 'a few seconds')} />
        <Chip x={G.noCh[0]} y={G.noCh[1]} anchor={G.noCh[2]} text="no changes" o={fi(A, 'changed1', 0.3)} p={tp(A, 'changed1', 'no changes')} />
        <QPill x={G.apQ[0]} y={G.apQ[1]} o={fi(A, 'broken2', 0.3)} s={popK(A, 'broken2')} />
      </g>
      {/* the airport, two miles away */}
      <g opacity={groupOut * (P ? 1 : dim)}>
        <g opacity={portO} transform={`translate(${G.port.glyph[0]} ${G.port.glyph[1]}) scale(${popK(A, 'airport0')}) translate(${-G.port.glyph[0]} ${-G.port.glyph[1]})`}>
          <StoryGlyph kind="airport" x={G.port.glyph[0]} y={G.port.glyph[1]} s={G.port.gs} />
        </g>
        <Line x={G.port.label[0]} y={G.port.label[1]} anchor="middle" text={G.port.text} o={portO * portLabelO} />
        <Sweep x={G.port.sweep[0]} y={G.port.sweep[1]} r={G.port.sr} t={sceneT(A, D_OPEN) - 3.5} reduced={R} o={portO} />
        {distP > 0.001 && (
          <g>
            <line x1={G.dist.a[0]} y1={G.dist.a[1]} x2={mix(G.dist.a[0], G.dist.b[0], distP)} y2={mix(G.dist.a[1], G.dist.b[1], distP)} stroke={PRI} strokeWidth="2.4" strokeDasharray={P ? '3 6' : undefined} strokeLinecap="round" />
            {!P && <><line x1={G.dist.a[0]} y1={262} x2={G.dist.a[0]} y2={278} stroke={PRI} strokeWidth="2.4" />{distP > 0.99 && <line x1={G.dist.b[0]} y1={262} x2={G.dist.b[0]} y2={278} stroke={PRI} strokeWidth="2.4" />}</>}
            <Line x={G.dist.text[0]} y={G.dist.text[1]} anchor={G.dist.text[2]} text="2 miles" s={19} w={800} o={clamp(distP * 2 - 0.6)} />
          </g>
        )}
      </g>
      {/* the AP log */}
      <LogLines P={P} x={G.log.x} y={G.log.y} w={G.log.w} s={19} pitch={G.log.pitch} title="AP log" o={logO}
        entries={[{ text: OPEN_LOG, lines: ['radar detected on channel 100,', 'moving to channel 40'], typed: pTyped, glow: pk(A, 'read3', 1.4) }]} />
      <Chip x={G.badge[0]} y={G.badge[1]} anchor="end" text="×2 a day" o={fi(A, 'same1', 0.3) * logO} hi={pk(A, 'same1', 1)} />
      <QPill x={G.radarQ[0]} y={G.radarQ[1]} s={0.8 * popK(A, 'radar2')} o={fi(A, 'radar2', 0.3) * logO} />
      {/* top lane: twice a day, then the dock chip */}
      {(() => {
        const o = fi(A, 'twice0', 0.3) * fo(A, 'hold2', 0.3)
        if (o <= 0.001) return null
        const text = 'twice a day'
        const W = boldW(text) + 22 + 26
        return <Chip x={P ? 270 - W / 2 : 40} y={53} text={text} glyph={stopwatch} o={o} p={tp(A, 'twice0', text)} />
      })()}
      {optTexts.map((tx, i) => {
        const o = fi(A, optKeys[i], 0.3) * (1 - clamp(fold * 1.4))
        const [ox, oy] = G.opts[i]
        const x = mix(ox, dockAt[0] - (P ? 60 : 0), fold), y = mix(oy, 53, fold)
        return <Chip key={tx} x={x} y={y} text={tx} o={o} p={tp(A, optKeys[i], tx)} tone="soft" />
      })}
      <TopChip P={P} text="Radar on 100 → 40: why?" dock o={fi(A, 'hold2', 0.3, 0.35)} p={tp(A, 'hold2', 'Radar on 100 → 40: why?', 0.35)} glow={pk(A, 'class3', 1.2)} />
      <Chip x={G.fix[0]} y={G.fix[1]} text="fix: ?" tone="soft" dashed o={fi(A, 'fix3', 0.3)} ring={A.p('fix3', 0.7)} />
      {/* b3: the four topics */}
      {['sharing the air', 'bands', 'channels', 'names'].map((tx, i) => {
        const key = ['share3', 'channels3', 'channels3', 'names3'][i]
        const d = i === 2 ? 0.35 : 0
        return <Chip key={tx} x={G.topics[i][0]} y={G.topics[i][1]} text={tx} o={fi(A, key, 0.3, d)} p={tp(A, key, tx, d)} />
      })}
    </g>
  )
}

// ====================================================================================================================
// 5 · air — One channel, one talker (air-share)
// ====================================================================================================================
const D_AIR = [23.69, 14.22, 25.9, 9.82, 21.02, 12.25, 20.7]
const AT_AIR = { random2: [2, 10.1], collision3: [3, 1.4], acknowledgment3: [3, 5.8], again3: [3, 9.2], shares4: [4, 7.3], slow5: [5, 0.4], data5: [5, 3.7], longer5: [5, 6.3] }
// the desktop card is taller than airtimeGeo's (lead: the expansion line takes two lines inside the card)
const AIR_GEO_D = { card: [500, 314, 920, 480], title: [516, 340], lines: [[516, 364], [516, 388]], lanes: [{ id: 0, x0: 516, x1: 904, y0: 398, y1: 438 }], ticks: [444, 456], bracketY: 392, rate: 60 }
// WalkieTalkie: a small handheld radio (≈ 30 × 52), for "ten people on one walkie-talkie frequency"
function WalkieTalkie({ x, y, s = 1, o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="walkie-talkie">
      {hi > 0.001 && <rect x="-24" y="-38" width="48" height="70" rx="12" fill={WARN} opacity={0.3 * hi} />}
      <line x1="8" y1="-18" x2="8" y2="-34" stroke={SEC} strokeWidth="3" strokeLinecap="round" />
      <rect x="-14" y="-20" width="28" height="46" rx="6" fill={SURF} stroke={SEC} strokeWidth="2.6" />
      <rect x="-9" y="-14" width="18" height="10" rx="2" fill={tint(PRI, 18)} stroke={SEC} strokeWidth="1.6" />
      {[2, 8, 14].map(dy => <line key={dy} x1="-8" y1={dy} x2="8" y2={dy} stroke={SEC} strokeWidth="2" strokeLinecap="round" />)}
    </g>
  )
}
// ten small laptops along the room's bottom (desktop) / a 5 × 2 grid (phone), each with its own 3-bar meter above it
const tenAt = P => Array.from({ length: 10 }, (_, i) => (P ? [60 + (i % 5) * 100, i < 5 ? 410 : 452] : [90 + i * 38.9, 420]))
function AirShare({ A, P }) {
  const t = A.t, R = A.reduced, b = A.b
  const G = clinicAirGeo(P, 'examWide')
  const ap = G.aps.ExamAP
  const apXY = [ap.x, ap.y]
  const lap = G.laptop.exam
  const mapO = fo(A, 'decisions6', 0.5)
  // who is in the room
  const tenIn = fi(A, 'ten4', 0.3), tenOut = fo(A, 'slow5', 0.4)
  const crowdOut = 1 - tenIn * tenOut
  const vlO = fi(A, 'vetlaptop0', 0.35) * crowdOut
  const t1O = fi(A, 'hears1', 0.35) * crowdOut
  const t2O = fi(A, 'hears1', 0.35) * (1 - tenIn) * (b >= 5 ? fo(A, 'slow5', 0.4) : 1)
  const readerO = fi(A, 'slow5', 0.4, 0.2)
  const waitGlow = b === 5 && A.on('waits5') ? 0.45 + 0.25 * Math.sin(A.since('waits5') * 3) : 0
  // the right-column tag (desktop) / chip lane (phone): retyped on its cues
  const tag = seqText(A, [['slice1', 'channel = a slice of frequency'], ['transmit1', '1 talker at a time'], ['duplex2', 'half duplex'], ['direction2', 'half duplex: one way at a time']])
  // desktop: the contrast card takes the pill's slot on «CSMA/CD», so the pill steps out
  const tagO = fi(A, 'slice1', 0.3) * fo(A, 'ten4', 0.3) * (P ? 1 : fo(A, 'csmacd2', 0.3))
  const tagAt = P ? [40, 377] : [540, 236]
  // b0 notes
  const learnO = fi(A, 'learned0', 0.3) * fo(A, 'bridge0', 0.3)
  const bridgeO = fi(A, 'bridge0', 0.3) * fo(A, 'air1', 0.3)
  const noteAt = P ? [40, 520] : [540, 236]
  // the frame chip's run on «cable»: laptop → ExamAP (air, 0.7 s) → up fa4 to SW1 (0.8 s)
  const frameRun = (() => {
    const s = A.since('cable0')
    if (!(Number.isFinite(s) && s >= 0 && s < 1.8)) return null
    const fa4 = G.links.fa4.slice().reverse()
    const pos = s < 0.7 ? pointAlong([lap, apXY], s / 0.7) : pointAlong([apXY, ...fa4, G.sw], clamp((s - 0.7) / 0.8))
    return <Chip x={pos[0]} y={pos[1] + 7} anchor="middle" text="frame" o={s > 1.5 ? (1.8 - s) / 0.3 : 1} />
  })()
  // ---- the airtime lane (a scene clock that stops on «shares» and runs again on «slow»)
  const laneO = fi(A, 'duplex2', 0.4) * mapO
  const now = sceneT(A, D_AIR)
  const at = key => cueT(A, D_AIR, AT_AIR, key)
  const Tf = at('shares4'), Tu = at('slow5')
  const E = T => (T <= Tf ? T : T <= Tu ? Tf : T - (Tu - Tf))
  const age = T0 => (T0 == null ? -1 : E(now) - E(T0))
  const blocks = []
  const ticks = []
  if (b >= 2 && b <= 5) {
    const T4 = D_AIR.slice(0, 4).reduce((x, y) => x + y, 0)
    const list = [
      { text: 'random wait', T: at('random2'), dur: 2.2, dashed: true },
      { text: 'tablet', T: at('random2') + 2.2, dur: 1.6 },
      { text: 'laptop', T: at('collision3'), dur: 1.6, hi: pk(A, 'collision3', 1) },
      { text: 'ACK', T: at('acknowledgment3'), dur: 0.9 },
      { text: 'phone', T: at('acknowledgment3') + 1.2, dur: 1.3 },
      // no ACK came back: an amber dashed gap where the ACK would be, then the same frame again
      { text: 'no ACK', T: at('acknowledgment3') + 2.6, dur: 1.4, dashed: true, warn: 1, o: b === 3 ? fi(A, 'again3', 0.3) : 1 },
      { text: 'resend', T: at('again3') + 0.7, dur: 1.3 },
      // the room's other traffic, still flowing until «shares» freezes it (its blocks glow in turn on «airtime»)
      { text: 'tablet', T: T4 + 1.4, dur: 1.4, hi: pk(A, 'airtime4', 0.8, 0) },
      { text: 'laptop', T: T4 + 3.0, dur: 1.6, hi: pk(A, 'airtime4', 0.8, 0.3) },
      { text: 'phone', T: T4 + 4.9, dur: 1.3 },
      { text: 'tablet', T: T4 + 6.4, dur: 1.4 },
      { text: 'laptop', T: at('data5'), dur: 1.6, key: 'same1' },
      { text: 'reader', T: at('longer5'), dur: 6.4, hi: pk(A, 'decision5', 1.2), key: 'same2' },
    ]
    list.forEach(bk => { const a = age(bk.T); if (a >= 0) blocks.push({ ...bk, age: a }) })
    if (b === 2) {
      const ls = A.since('listens2'), rd = A.since('random2')
      if (ls >= 0) ticks.push({ age: ls, w: Math.max(0, ls - Math.max(0, rd)) * 60 })
    }
    if (b === 5) {
      const lg = age(at('longer5'))
      if (lg >= 0 && A.on('waits5')) ticks.push({ age: lg, w: Math.min(lg, 6.4) * 60, o: fi(A, 'waits5', 0.3) })
    }
  }
  const laneGeo = P ? undefined : AIR_GEO_D
  const LG = P ? { lanes: [{ x0: 40, x1: 500 }], lines: [[40, 542], [40, 622]] } : AIR_GEO_D
  const lane = LG.lanes[0]
  // labels that ride on a block ("same data" over the laptop's and the reader's blocks, b5)
  const ride = (age, dur, text, o) => {
    if (!(age >= 0) || o <= 0.001) return null
    const x0 = lane.x1 - age * 60, x1 = x0 + dur * 60
    const v0 = Math.max(x0, lane.x0), v1 = Math.min(x1, lane.x1)
    const hw = (boldW(text) + 22) / 2
    if (v1 - v0 < 2 * hw - 10) return null
    return <Chip x={clamp((v0 + v1) / 2, lane.x0 + hw, lane.x1 - hw)} y={LG.lines[P ? 0 : 1][1] + 2} anchor="middle" text={text} o={o} />
  }
  const titleSeq = seqText(A, [['csmaca2', 'CSMA/CA · channel 1'], ['airtime4', 'channel 1 · airtime']])
  const expand = ['listen · share · wait at random', 'to avoid collisions']
  const expP = tp(A, 'avoidance2', expand.join(' '))
  const expO = fi(A, 'avoidance2', 0.2) * fo(A, 'shares4', 0.3)
  const lineObjs = P
    ? [
      { text: A.on('shares4') && !A.on('data5') ? typ('one channel\'s airtime', tp(A, 'shares4', 'one channel\'s airtime')) : typ(expand.join(' '), expP), o: A.on('shares4') ? fo(A, 'data5', 0.3) : expO },
      { text: 'CA = Wi-Fi avoids · CD = wired detects', p: tp(A, 'csmacd2', 'CA = Wi-Fi avoids · CD = wired detects'), o: fi(A, 'csmacd2', 0.2) * fo(A, 'collision3', 0.3), w: 700, fill: PRI },
    ]
    : [
      { text: typ(expand[0], clamp(expP * 1.6)), o: expO },
      { text: typ(expand[1], clamp(expP * 1.6 - 0.6) / 1), o: expO },
    ]
  const split = { n: 10, o: fi(A, 'part4', 0.4) * fo(A, P ? 'decision5' : 'waits5', 0.3), text: '1/10 each', at: P ? undefined : [710, 470] }
  // ---- b6: the decisions card, then the tracker
  const cardIn = fi(A, 'decisions6', 0.45, 0.3)
  const shrink = run(A, 'tick6', 0.6)
  const cardKeys = ['band6', 'wide6', 'law6', 'called6', 'connect6', 'goes6']
  const trackAt = P ? [270, 46] : [760, 46]
  const cbox = P ? [24, 120, 516, 520] : [200, 120, 760, 470]
  const ccx = (cbox[0] + cbox[2]) / 2, ccy = (cbox[1] + cbox[3]) / 2
  const sc = mix(1, 0.12, shrink)
  return (
    <g>
      <ClinicAir P={P} t={t} reduced={R} layout="examWide" o={mapO}
        nodes={{
          SW1: { hi: pk(A, 'view0', 1.2) },
          VetLaptop: { o: vlO, hi: pk(A, 'collision3', 1.2) + waitGlow },
          t1: { o: t1O, hi: pk(A, 'listens2', 1.2) + waitGlow, link: { o: 1, flow: 1 } },
          t2: { o: t2O, link: { o: 1, flow: 1 } },
        }}
        aps={{ ExamAP: { hi: pk(A, 'examap0', 1.2), arcs: fi(A, 'vetlaptop0', 0.4), cell: { p: A.p('air1', 0.8) }, ch: { text: 'ch 1', o: fi(A, 'channel1', 0.3), hi: pk(A, 'ch4', 1.2) } } }}
        links={{
          rec: { hi: pk(A, 'cable1', 1.2), flow: bumpK(A.since('wire1'), 1.2) },
          fa4: { hi: pk(A, 'cable1', 1.2), flow: bumpK(A.since('wire1') - 0.3, 1.2) },
        }}
        portTags={{ fa4: { o: fi(A, 'four0', 0.2), p: tp(A, 'four0', 'Fa0/4'), hi: pk(A, 'port0', 1.4) } }}
        laptop={{ linkO: fi(A, 'vetlaptop0', 0.2), linkP: A.p('vetlaptop0', 0.5), flow: A.on('vetlaptop0', 0.5) ? 1 : 0 }}
      >
        {/* the hearing ring (b1) and the can't-hear ring (b3) */}
        <Ripple x={lap[0]} y={lap[1]} k={A.p('hears1', 1.2, 0.3, lin)} r={P ? 270 : 220} />
        {(() => {
          const o = fi(A, 'sending3', 0.3) * fo(A, 'again3', 0.3)
          if (o <= 0.001) return null
          const r = P ? 38 : 44
          return (
            <g opacity={o} data-obj="cant hear">
              <circle cx={lap[0]} cy={lap[1]} r={r} fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="3 5" />
              <Line x={P ? lap[0] - r - 6 : lap[0]} y={P ? lap[1] + 7 : lap[1] - r - 10} anchor={P ? 'end' : 'middle'} text="can't hear" />
            </g>
          )
        })()}
        {/* the old card reader (b5) */}
        <Client P={P} kind="reader" x={P ? 420 : 420} y={P ? 432 : 392} s={P ? 0.72 : 0.85} t={t} reduced={R} o={readerO * mapO} to={apXY} flow={1}
          hi={pk(A, 'decision5', 1.2)} tag={{ text: '802.11g', at: P ? [420, 476] : [420, 440] }} />
        {/* the ten laptops (b4) */}
        {tenIn * tenOut > 0.001 && tenAt(P).map(([x, y], i) => {
          const o = A.p('ten4', 0.3, i * 0.08) * tenOut
          const barsK = fi(A, 'bars4', 0.3, i * 0.05)
          const L = Math.hypot(ap.x - x, ap.y - y)
          const ux = (ap.x - x) / L, uy = (ap.y - y) / L
          const lo = fi(A, 'ch4', 0.4, i * 0.05)
          return (
            <g key={i} opacity={o}>
              {lo > 0.001 && <line x1={x + ux * 16} y1={y + uy * 16} x2={ap.x - ux * 74} y2={ap.y - uy * 74} stroke={PRI} strokeWidth="1.8" strokeDasharray="3 6" opacity={0.55 * lo} />}
              <Laptop x={x} y={y} s={0.45} />
              {barsK > 0.001 && [0, 1, 2].map(j => <rect key={j} x={x - 8 + j * 6} y={y - 12 - (5 + 3 * j)} width="4" height={5 + 3 * j} rx="1" fill={PRI} opacity={barsK} />)}
            </g>
          )
        })}
      </ClinicAir>
      {/* top lane: Lab 6 */}
      <TopChip P={P} text="Lab 6 · Exam Room Wi-Fi" o={fi(A, 'six0', 0.3) * fo(A, 'air1', 0.3)} p={tp(A, 'six0', 'Lab 6 · Exam Room Wi-Fi')} />
      {frameRun}
      <g opacity={mapO}>
        <NoteCard x={noteAt[0]} y={noteAt[1]} o={learnO} lines={[{ text: 'SW1 learned:', p: tp(A, 'learned0', 'SW1 learned:') }, { text: 'laptop\'s MAC → Fa0/4', p: tp(A, 'learned0', 'laptop\'s MAC → Fa0/4', 0.5), w: 700 }]} />
        <NoteCard x={noteAt[0]} y={noteAt[1]} o={bridgeO} hi={pk(A, 'bridge0', 1)} lines={[{ text: 'bridge:', w: 800 }, { text: 'air ↔ cable', p: tp(A, 'bridge0', 'air ↔ cable', 0.3) }, !P && A.on('wap0') ? { text: 'AP = WAP (exam)', p: tp(A, 'wap0', 'AP = WAP (exam)') } : null]} />
        {P && <Chip x={316} y={305} text="AP = WAP (exam)" o={fi(A, 'wap0', 0.3) * fo(A, 'air1', 0.3)} p={tp(A, 'wap0', 'AP = WAP (exam)')} />}
        <Chip x={tagAt[0]} y={tagAt[1]} text={tag.full || ''} p={tag.full ? tag.text.length / tag.full.length : 0} o={tagO} hi={pk(A, 'transmit1', 1)} />
        {/* the CSMA/CA vs CSMA/CD contrast chip (desktop) */}
        {!P && (() => {
          const o = fi(A, 'csmacd2', 0.3) * fo(A, 'collision3', 0.3)
          if (o <= 0.001) return null
          const r1 = 'CSMA/CA · Wi-Fi · avoids', r2 = 'CSMA/CD · old wired · detects'
          const W = boldW(r2) + 62
          return (
            <g opacity={o} data-obj="contrast">
              <rect x={508} y={222} width={W} height={56} rx="10" fill={SURF} stroke={SEC} strokeWidth="2" />
              <Txt x={520} y={244} s={19} w={800} anchor="start">{typ(r1, tp(A, 'csmacd2', r1))}</Txt>
              <Txt x={520} y={269} s={19} w={700} anchor="start" o={0.6}>{typ(r2, tp(A, 'csmacd2', r2, 0.4))}</Txt>
              {/* the cable glyph on the CD row («Ethernet») */}
              <g opacity={fi(A, 'ethernet2', 0.3)} transform={`translate(${520 + boldW(r2) + 22} 262)`}>
                <path d="M -12 0 L 2 0" stroke={PRI} strokeWidth="3" strokeLinecap="round" />
                <rect x="2" y="-7" width="12" height="14" rx="2" fill={SURF} stroke={PRI} strokeWidth="2.2" />
              </g>
            </g>
          )
        })()}
        {P && glowR(232, 602, 182, 25, pk(A, 'ethernet2', 1.2), 6)}
        {/* the airtime lane */}
        <AirtimeLane P={P} geo={laneGeo} o={laneO}
          title={{ text: titleSeq.full || '', p: titleSeq.full ? titleSeq.text.length / titleSeq.full.length : 0, o: fi(A, 'csmaca2', 0.2), hi: pk(A, 'airtime4', 1) }}
          lines={lineObjs} blocks={blocks} ticks={ticks} split={split}
          bracket={P ? undefined : { o: fi(A, 'shares4', 0.3) * fo(A, 'data5', 0.3), text: 'one channel\'s airtime' }} />
        {laneO > 0.001 && b === 2 && (() => {
          // the "listen" label rides on its tick
          const ls = A.since('listens2')
          if (!(ls >= 0)) return null
          const x = lane.x1 - ls * 60
          if (x < lane.x0 + 60) return null
          return <Line x={x - 6} y={P ? 616 : 474} anchor="end" text="listen" o={fi(A, 'listens2', 0.3) * fo(A, 'csmaca2', 0.3)} />
        })()}
        {(b === 3 || b === 4) && A.on('again3') && (
          <Line x={P ? 40 : 516} y={P ? 616 : 474} text="no ACK → resend" o={b === 3 ? fi(A, 'again3', 0.3) : 1 - A.p('#4', 0.4, 1.6)} p={tp(A, 'again3', 'no ACK → resend')} />
        )}
        {b === 5 && <Line x={P ? 40 : 516} y={P ? 616 : 474} text="others wait" o={fi(A, 'waits5', 0.3) * fo(A, 'decision5', 0.3) * (P ? fo(A, 'waits5', 0.2) : 1)} p={tp(A, 'waits5', 'others wait')} />}
        {b === 5 && laneO > 0.001 && <>
          {ride(age(at('data5')), 1.6, 'same data', fi(A, 'data5', 0.3))}
          {ride(age(at('longer5')), 6.4, 'same data', fi(A, 'longer5', 0.3))}
        </>}
        {/* the walkie-talkie and the crowded tag (b4) */}
        <WalkieTalkie x={P ? 460 : 700} y={P ? 236 : 250} s={P ? 0.8 : 1} o={fi(A, 'walkietalkie4', 0.35) * fo(A, 'decision5', 0.3)} hi={pk(A, 'walkietalkie4', 1)} />
        {!P && <Line x={700} y={300} anchor="middle" text="one frequency" o={fi(A, 'walkietalkie4', 0.35, 0.2) * fo(A, 'decision5', 0.3)} />}
        <Chip x={P ? 40 : 540} y={P ? 377 : 196} text="crowded room = slow" o={fi(A, 'crowded4', 0.3) * fo(A, 'decision5', 0.3)} p={tp(A, 'crowded4', 'crowded room = slow')} />
      </g>
      {/* b6: the decisions card shrinks into the tracker */}
      {cardIn > 0.001 && (
        <g opacity={cardIn * (1 - shrink)} transform={`translate(${mix(ccx, trackAt[0], shrink)} ${mix(ccy, trackAt[1], shrink)}) scale(${sc}) translate(${-ccx} ${-ccy})`}>
          {/* «list»: a glow runs down the six empty rows before each is named */}
          <DecisionsCard P={P} box={cbox} title="Today's decisions" rows={cardKeys.map((k, i) => ({ p: tp(A, k, DECISION_SLOTS[i]), hi: pk(A, 'list6', 0.7, i * 0.22) }))} />
        </g>
      )}
      <Decisions P={P} o={fi(A, 'tick6', 0.4, 0.3)} pPillO={win(A, 'tick6', 2.8)} />
    </g>
  )
}

// ====================================================================================================================
// 6 · bands — Three bands (bands-three)
// ====================================================================================================================
// small panel glyphs (≈ 26 units wide): devices, the crowders of 2.4 GHz, a radar dish, a padlock, a room
function PanelGlyph({ kind, x, y, o = 1, cross = 0 }) {
  if (o <= 0.001) return null
  const st = { fill: 'none', stroke: PRI, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let el
  if (kind === 'laptop' || kind === 'oldlaptop') el = <Laptop x={x} y={y + 1} s={0.46} />
  else if (kind === 'phone' || kind === 'tablet' || kind === 'printer') el = <g transform={`translate(${x} ${y}) scale(0.62)`}><Glyph kind={kind} c={PRI} /></g>
  else if (kind === 'reader') el = <g transform={`translate(${x} ${y}) scale(0.58)`}><Glyph kind="cardreader" c={PRI} /></g>
  else if (kind === 'microwave') el = <g {...st}><rect x={x - 13} y={y - 9} width="26" height="18" rx="2.5" /><rect x={x - 9} y={y - 5} width="13" height="10" rx="1.5" /><line x1={x + 8} y1={y - 4} x2={x + 8} y2={y + 4} /></g>
  else if (kind === 'bluetooth') el = <path d={`M ${x - 6} ${y - 5} L ${x + 6} ${y + 5} L ${x} ${y + 11} L ${x} ${y - 11} L ${x + 6} ${y - 5} L ${x - 6} ${y + 5}`} {...st} />
  else if (kind === 'monitor') el = <g {...st}><rect x={x - 8} y={y - 4} width="16" height="15" rx="3" /><circle cx={x} cy={y + 4} r="3" /><line x1={x + 4} y1={y - 4} x2={x + 7} y2={y - 12} /><circle cx={x + 7} cy={y - 12} r="1.6" fill={PRI} /></g>
  else if (kind === 'radar') el = <g {...st}><path d={`M ${x - 11} ${y - 4} A 12 12 0 0 0 ${x + 7} ${y + 8} Z`} /><line x1={x - 2} y1={y + 2} x2={x + 6} y2={y - 6} /><path d={`M ${x + 8} ${y - 11} A 6 6 0 0 1 ${x + 12} ${y - 7}`} /><line x1={x - 2} y1={y + 6} x2={x - 2} y2={y + 12} /></g>
  else if (kind === 'padlock') el = <StoryGlyph kind="padlock" x={x} y={y - 2} s={0.9} />
  else if (kind === 'room') el = <g {...st}><rect x={x - 12} y={y - 10} width="24" height="20" rx="2" /><line x1={x - 12} y1={y - 2} x2={x + 12} y2={y - 2} />{[-6, 0, 6].map(d => <circle key={d} cx={x + d} cy={y + 5} r="1.8" fill={PRI} stroke="none" />)}</g>
  return (
    <g opacity={o} data-obj="glyph">
      {el}
      {cross > 0.001 && <XBadge x={x + 11} y={y - 9} s={0.48} o={cross} tone="neutral" />}
    </g>
  )
}
// a count bar: n thin ticks across [x0, x1] (y0 … y1), filled to p
function CountBar({ x0, x1, y0, y1, n, p = 1, o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  const k = Math.round(n * clamp(p))
  const step = (x1 - x0) / Math.max(1, n - 1)
  return (
    <g opacity={o} data-obj="count bar">
      {glowR(x0 - 3, y0 - 2, x1 - x0 + 6, y1 - y0 + 4, hi, 4)}
      {Array.from({ length: k }, (_, i) => <line key={i} x1={n === 1 ? x0 : x0 + i * step} y1={y0} x2={n === 1 ? x0 : x0 + i * step} y2={y1} stroke={PRI} strokeWidth={n > 30 ? 1.3 : n > 5 ? 2 : 4} strokeLinecap="round" />)}
    </g>
  )
}
const BANDS = ['2.4', '5', '6']
const BAND_N = [3, 25, 59]
function bandsGeo(P) {
  return P
    ? {
      wave: [40, 500, 135, 25], notes: [[40, 548], [40, 578]], axisY: 168,
      rows: { label: [40, -26, 'start'], x0: 40, x1: 500, ys: [272, 350, 428], amp: 13 }, blocks: [[90, 130], [270, 130], [450, 130]], blockY: [172, 200], labelY: 192,
      strip: [40, 502], stripLabel: [40, 160], aps: [[251, 142], [291, 142]], bar: [251, 212], slot6: 271, slot11: 481,
      ring: [270, 320], rr: [130, 100, 76], ringLabel: [[250, 212], [250, 242], [250, 266]], wall: [330, 190, 436], wallLabel: [342, 452, 'start'],
      tradeoff: [500, 156, 'end'], decides: [270, 172], card: [24, 470, 516, 640],
    }
    : {
      wave: [80, 600, 115, 25], notes: [[630, 116], [630, 144]], axisY: 152,
      rows: { label: [176, 7, 'end'], x0: 200, x1: 872, ys: [270, 346, 422], amp: 18 }, blocks: [[160, 150], [340, 150], [520, 150]], blockY: [156, 186], labelY: 177,
      strip: [80, 872], stripLabel: [80, 142], aps: [[456, 126], [496, 126]], bar: [476, 206], slot6: 476, slot11: 836,
      ring: [210, 330], rr: [150, 115, 85], ringLabel: [[210, 187], [210, 222], [210, 252]], wall: [280, 190, 470],
      tradeoff: [880, 146, 'end'], decides: [690, 172], tabs: [460, 200, 150, 5], panel: [460, 270, 920, 470],
    }
}
// the three range rings with the dashed wall; the part of a ring beyond the wall can be dimmed (beyond[i])
function BandRings({ P, G, o = 1, apO = 1, r = [], beyond = [], ringHi = [], labelO = [], edgeHi = 0, wallO = 1 }) {
  const id = `br${P ? 'p' : 'd'}`
  if (o <= 0.001) return null
  const [cx, cy] = G.ring
  const [wx, wy0, wy1] = G.wall
  return (
    <g opacity={o} data-obj="band rings">
      <defs>
        <clipPath id={`${id}in`}><rect x={0} y={0} width={wx} height={675} /></clipPath>
        <clipPath id={`${id}out`}><rect x={wx} y={0} width={960} height={675} /></clipPath>
      </defs>
      <g opacity={wallO}>
        <line x1={wx} y1={wy0} x2={wx} y2={wy1} stroke={SEC} strokeWidth="4" strokeDasharray="10 6" />
        <Lt x={G.wallLabel ? G.wallLabel[0] : wx} y={G.wallLabel ? G.wallLabel[1] : wy1 + 22} s={19} w={700} anchor={G.wallLabel ? G.wallLabel[2] : 'middle'} fill={SEC}>wall</Lt>
      </g>
      {[0, 1, 2].map(i => {
        const rad = r[i] || 0
        if (rad <= 1) return null
        const hi = clamp(dflt(ringHi[i], 0))
        const ring = (op, clip) => (
          <g clipPath={`url(#${id}${clip})`} opacity={op}>
            {hi > 0.001 && <circle cx={cx} cy={cy} r={rad} fill="none" stroke={WARN} strokeWidth="9" opacity={0.35 * hi} />}
            {i === 0 && edgeHi > 0.001 && <circle cx={cx} cy={cy} r={rad} fill="none" stroke={WARN} strokeWidth="14" opacity={0.35 * edgeHi} />}
            <circle cx={cx} cy={cy} r={rad} fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="9 7" />
          </g>
        )
        return <g key={i}>{ring(1, 'in')}{ring(dflt(beyond[i]), 'out')}</g>
      })}
      <g opacity={apO}><Dev type="ap" x={cx} y={cy} s={P ? 0.7 : 0.85} /></g>
      {[0, 1, 2].map(i => {
        const lo = clamp(dflt(labelO[i], 0))
        if (lo <= 0.001) return null
        const [lx, ly] = G.ringLabel[i]
        return <Chip key={i} x={lx} y={ly} text={BANDS[i]} anchor={P ? 'end' : 'middle'} o={lo} hi={dflt(ringHi[i], 0)} />
      })}
    </g>
  )
}
// a sine wave drawn to p across [x0, x1] around yc
function Wave({ x0, x1, yc, amp, p = 1, o = 1, cycles = 6 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const N = 120, pts = []
  for (let i = 0; i <= Math.round(N * clamp(p)); i++) { const u = i / N; pts.push([x0 + (x1 - x0) * u, yc - amp * Math.sin(u * cycles * Math.PI * 2)]) }
  return <path d={dOf(pts)} fill="none" stroke={PRI} strokeWidth="2.8" strokeLinecap="round" opacity={o} />
}
// bands b0: one band's wave, scrolling left at the same speed in every row (so a denser wave sends more peaks past a point
// each second); cycles ∝ the band's frequency
function DenseWave({ x0, x1, yc, amp, cycles, p = 1, o = 1, shift = 0 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const N = Math.max(120, Math.round(cycles * 16)), pts = []
  const per = (x1 - x0) / cycles
  for (let i = 0; i <= Math.round(N * clamp(p)); i++) { const u = i / N; const x = x0 + (x1 - x0) * u; pts.push([x, yc - amp * Math.sin(((x - x0 + shift) / per) * Math.PI * 2)]) }
  return <path d={dOf(pts)} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity={o} />
}
const ROW_CYCLES = [7.2, 15, 18]
// the panel rows of one band: [glyphs, text steps [[key, text]], cross key?]
const PANEL_ROWS = {
  0: [
    { g: ['laptop', 'phone', 'reader'], ok: 'supports3', steps: [['supports3', 'almost every device']] },
    { steps: [['three3', '3 non-overlapping (U.S.)']], tag: ['why3', '→ channels'] },
    { g: ['microwave', 'bluetooth', 'monitor'], gKeys: ['microwave3', 'bluetooth3', 'monitors3'], steps: [['monitors3', 'crowded']] },
    { g: ['printer'], gKeys: ['printers3'], steps: [['printers3', 'printers, sensors, plugs']] },
  ],
  1: [
    { steps: [['twentyfive4', '~25 at 20 MHz (U.S.)']] },
    { steps: [['interference4', 'less interference · faster']] },
    { g: ['radar'], gKeys: ['radar4'], steps: [['radar4', 'some: radar checks']] },
    { g: ['laptop', 'phone', 'tablet'], gKeys: ['laptops4', 'laptops4', 'laptops4'], steps: [] },
  ],
  2: [
    { steps: [['fiftynine5', 'up to 59 at 20 MHz (U.S.)']] },
    { g: ['oldlaptop'], gKeys: ['only5'], cross: 'only5', steps: [['only5', 'Wi-Fi 6E'], ['w7', 'Wi-Fi 6E / 7 devices only']] },
    { g: ['padlock'], gKeys: ['wpa35'], steps: [['wpa35', 'WPA3'], ['enhanced5', 'WPA3 or Enhanced Open']], tag: ['next5', '(next class)'] },
    { g: ['room'], gKeys: ['conference5'], steps: [['conference5', 'dense, high-speed rooms']] },
  ],
}
const PHONE_TITLE = [
  [['farthest3', '2.4 GHz'], ['three3', '2.4 GHz · 3 non-overlapping (U.S.)']],
  [['five4', '5 GHz'], ['twentyfive4', '5 GHz · ~25 at 20 MHz (U.S.)']],
  [['newest5', '6 GHz'], ['fiftynine5', '6 GHz · up to 59 at 20 MHz (U.S.)']],
]
const BAND_KEYS = ['farthest3', 'five4', 'newest5']
function BandsThree({ A, P }) {
  const t = A.t, R = A.reduced, b = A.b
  const G = bandsGeo(P)
  const teach = A.on('dec0') ? 0 : undefined
  // which band the panel shows (b3 2.4, b4 5, b5 6)
  const band = b === 3 ? 0 : b === 4 ? 1 : b >= 5 ? 2 : -1
  const sceneOut = fo(A, 'older6', 0.45)
  // ---- the wave strip (b0, leaves on «physics»; the wave and notes leave on «channels»)
  const stripO = fo(A, 'physics2', 0.4)
  const waveO = fo(A, 'channels1', 0.4)
  const [wx0, wx1, wyc, amp] = G.wave
  const period = (wx1 - wx0) / 6
  const note1 = seqText(A, [['hertz0', 'Hz = waves per second'], ['billions0', 'GHz = billions per second'], ['thousand0', '1 GHz = 1,000 MHz']])
  const note2O = fi(A, 'megahertz0', 0.3) * fo(A, 'thousand0', 0.3)
  // b1: block 1 widens into eleven slices
  const widen = run(A, 'channels1', 0.7)
  const dimStrip = mix(1, 0.5, A.p('tradeoff2', 0.4))
  const blockKeys = ['four0', 'five0', 'six0']
  const blockEls = [2, 1, 0].map(i => {
    const [bc, bw] = G.blocks[i]
    let x0 = bc - bw / 2, x1 = bc + bw / 2
    if (i === 0) { x0 = mix(x0, G.strip[0], widen); x1 = mix(x1, G.strip[1], widen) }
    const o = fi(A, 'bands0', 0.4) * (i === 0 ? 1 : mix(1, 0.3, A.p('channels1', 0.4)) * fo(A, 'channels1', 0.3, 0.4))
    const lo = fi(A, blockKeys[i], 0.25) * (i === 0 ? fo(A, 'channels1', 0.2) : 1)
    return (
      <g key={i} opacity={o} data-obj="band block">
        <rect x={x0} y={G.blockY[0]} width={Math.max(0, x1 - x0)} height={G.blockY[1] - G.blockY[0]} rx="6" fill={SURF} stroke={PRI} strokeWidth="2.2" />
        <Txt x={bc} y={G.labelY + (P ? 0 : 0)} s={19} w={800} o={lo}>{`${BANDS[i]} GHz`}</Txt>
      </g>
    )
  })
  const nSl = 11, slW = (G.strip[1] - G.strip[0]) / nSl
  const slX = i => G.strip[0] + slW * (i + 0.5)
  // the two small APs on slice 6, then the second on slice 11
  const apsO = fi(A, 'same1', 0.35) * dimStrip
  const move = run(A, 'sep1', 0.7)
  const ap2x = mix(G.aps[1][0], G.slot11, move)
  const alt = !R && Math.floor(A.t / 0.6) % 2 === 1
  // ---- rings (from «physics»)
  const ringsO = fi(A, 'physics2', 0.4) * sceneOut
  const grow = [A.p('farther2', 0.6), A.p('faster2', 0.6), A.p('faster2', 0.6, 0.15)]
  const shrinkPulse = i => 1 - 0.07 * (i === 1 ? pk(A, 'shorter4', 1) : i === 2 ? pk(A, 'shortest5', 1) : 0)
  const radii = G.rr.map((rr, i) => rr * grow[i] * shrinkPulse(i))
  const beyond = [mix(1, 0.65, A.p('walls2', 0.5)), mix(1, 0.15, A.p('faster2', 0.5, 0.6)), mix(1, 0.15, A.p('faster2', 0.5, 0.75))]
  const ringHi = [pk(A, 'reaches2', 1.2) + pk(A, 'farthest3', 1.2), pk(A, 'reaches2', 1.2) + pk(A, 'five4', 1.2), pk(A, 'reaches2', 1.2) + pk(A, 'newest5', 1.2)]
  // ---- tabs + panel (desktop) / count bars + one card (phone)
  const tabsO = fi(A, 'room2', 0.4) * sceneOut
  const barP = [A.p('room2', 0.8, 0.2, lin), A.p('room2', 0.8, 0.35, lin), A.p('room2', 0.8, 0.5, lin)]
  const numKeys = ['three3', 'twentyfive4', 'fiftynine5']
  const numText = ['3', '~25', '59']
  const roomHi = pk(A, 'roomk2b', 1.2)
  const els = []
  // the decides chip
  const decO = fi(A, 'decides2', 0.3) * fo(A, 'farthest3', 0.4) * sceneOut
  const decEl = decO > 0.001 && (() => {
    const [dx, dy] = G.decides
    const W1 = boldW('reach') + 22, W2 = boldW('room') + 22
    const x0 = dx - (W1 + W2 + 6) / 2
    return (
      <g opacity={decO} data-obj="decides">
        {glowR(x0, dy - 20, W1, 28, pk(A, 'reaches2', 1.2), 14)}
        {glowR(x0 + W1 + 6, dy - 20, W2, 28, pk(A, 'roomk2b', 1.2), 14)}
        <rect x={x0} y={dy - 20} width={W1} height="28" rx="14" fill={SURF} stroke={PRI} strokeWidth="2" />
        <rect x={x0 + W1 + 6} y={dy - 20} width={W2} height="28" rx="14" fill={SURF} stroke={PRI} strokeWidth="2" />
        <Txt x={x0 + W1 / 2} y={dy} s={19} w={800} o={A.on('reaches2') ? 1 : 0.55}>reach</Txt>
        <Txt x={x0 + W1 + 6 + W2 / 2} y={dy} s={19} w={800} o={A.on('roomk2b') ? 1 : 0.55}>room</Txt>
      </g>
    )
  })()
  // the panel rows of the current band (fade out as the next band is named)
  const rowEls = (bi, x0, ys, phone) => PANEL_ROWS[bi].map((row, ri) => {
    const y = ys[ri]
    if (y == null) return null
    const gl = row.g || []
    const glyphs = gl.map((g, gi) => {
      const k = row.gKeys ? row.gKeys[gi] : row.ok || row.steps[0]?.[0]
      return <PanelGlyph key={gi} kind={g} x={x0 + 14 + gi * 32} y={y - 7} o={fi(A, k, 0.3, row.gKeys && row.gKeys[gi] === row.gKeys[0] && gi > 0 && row.gKeys[0] === row.gKeys[gi] ? gi * 0.15 : 0)} cross={row.cross ? fi(A, row.cross, 0.3, 0.3) : 0} />
    })
    const tx = x0 + (gl.length ? gl.length * 32 + (row.ok ? 26 : 4) : 0)
    const sq = seqText(A, row.steps)
    const tagO = row.tag ? fi(A, row.tag[0], 0.3) : 0
    const tagX = tx + boldW(sq.full || '') + 10
    return (
      <g key={ri}>
        {glyphs}
        {row.ok && <Check x={x0 + gl.length * 32 + 8} y={y - 7} s={0.5} o={fi(A, row.ok, 0.3, 0.3)} />}
        {sq.text && <Txt x={tx} y={y} s={19} w={700} anchor="start">{sq.text}</Txt>}
        {tagO > 0.001 && !phone && <Line x={tagX} y={y} text={row.tag[1]} fill={SEC} o={tagO} hi={row.tag[0] === 'next5' ? pk(A, 'next5', 1.2) : 0} />}
      </g>
    )
  })
  return (
    <g>
      {/* ---- b0–b1: the wave, the band axis, the slices */}
      <g opacity={stripO * sceneOut}>
        <g opacity={waveO}>
          <Wave x0={wx0} x1={wx1} yc={wyc} amp={amp} p={A.p('frequency0', 0.8, 0, lin)} />
          {[0, 1, 2].map(i => <Line key={i} x={wx0 + period * (i + 0.25)} y={wyc - amp - 10} anchor="middle" text={String(i + 1)} s={19} w={800} o={fi(A, 'repeats0', 0.25, i * 0.25)} />)}
          <Line x={G.notes[0][0]} y={G.notes[0][1]} text={note1.text} />
          <Line x={G.notes[1][0]} y={G.notes[1][1]} text="MHz = millions per second" p={tp(A, 'megahertz0', 'MHz = millions per second')} o={note2O} />
          {/* one wave per band, each on its spoken number: the higher the band, the denser the wave */}
          {[0, 1, 2].map(i => {
            const k = blockKeys[i]
            const o = fi(A, k, 0.3)
            if (o <= 0.001) return null
            const { label, x0, x1, ys, amp } = G.rows
            const yc = ys[i]
            const shift = R ? 0 : t * 36
            return (
              <g key={i} data-obj="band wave">
                <Txt x={label[0]} y={yc + label[1]} s={19} w={800} anchor={label[2]} o={o}>{`${BANDS[i]} GHz`}</Txt>
                <DenseWave x0={x0} x1={x1} yc={yc} amp={amp} cycles={ROW_CYCLES[i]} p={A.p(k, 0.6, 0, lin)} o={o} shift={shift} />
              </g>
            )
          })}
          <Line x={P ? 270 : 536} y={P ? 476 : 474} anchor="middle" text="higher band = more waves per second" fill={SEC} o={fi(A, 'billions0', 0.4)} p={tp(A, 'billions0', 'higher band = more waves per second')} />
        </g>
        <line x1={G.strip[0]} y1={G.axisY} x2={mix(G.blocks[2][0] + G.blocks[2][1] / 2, G.strip[1], widen)} y2={G.axisY} stroke={PRI} strokeWidth="2.4" opacity={fi(A, 'bands0', 0.4) * mix(1, 0, widen)} />
        <g opacity={dimStrip}>
          {blockEls}
          <Line x={G.stripLabel[0]} y={G.stripLabel[1]} text="2.4 GHz band" w={800} o={fi(A, 'channels1', 0.3, 0.5)} />
          {widen > 0.001 && Array.from({ length: nSl }, (_, i) => (
            <g key={i} opacity={A.p('channels1', 0.25, 0.5 + i * 0.05)}>
              {i > 0 && <line x1={G.strip[0] + slW * i} y1={G.blockY[0] + 4} x2={G.strip[0] + slW * i} y2={G.blockY[1] - 4} stroke={SEC} strokeWidth="1.6" />}
              <Txt x={slX(i)} y={G.labelY} s={19} w={800}>{String(i + 1)}</Txt>
            </g>
          ))}
        </g>
        {/* two small APs: one channel shared, then well separated */}
        <g opacity={apsO} data-obj="two aps">
          <Dev type="ap" x={G.aps[0][0]} y={G.aps[0][1]} s={0.5} />
          <Dev type="ap" x={ap2x} y={G.aps[1][1]} s={0.5} />
          {(() => {
            const [bx, by] = G.bar
            const W = 80, H = 16
            const two = A.on('sep1') && move > 0.6
            if (!two) {
              return (
                <g>
                  <rect x={bx - W / 2} y={by - H / 2} width={W} height={H} rx="4" fill="none" stroke={PRI} strokeWidth="2" />
                  <rect x={alt ? bx : bx - W / 2} y={by - H / 2} width={W / 2} height={H} rx="4" fill={tint(PRI, 45)} />
                  <Line x={bx} y={by + 32} anchor="middle" text="airtime" o={1 - fi(A, 'airtime1', 0.2)} />
                  <Line x={bx} y={by + 32} anchor="middle" text="½ + ½" w={800} o={fi(A, 'airtime1', 0.3)} />
                </g>
              )
            }
            const o2 = fi(A, 'sep1', 0.3, 0.45)
            return (
              <g opacity={o2}>
                {[G.aps[0][0] + 20, G.slot11].map((x, i) => <rect key={i} x={x - W / 2} y={by - H / 2} width={W} height={H} rx="4" fill={tint(PRI, 45)} stroke={PRI} strokeWidth="2" />)}
                <Line x={P ? 270 : 656} y={by + 32} anchor="middle" text="both at once ✓" w={800} />
              </g>
            )
          })()}
        </g>
        <Chip x={G.tradeoff[0]} y={G.tradeoff[1]} anchor="end" text="trade-off" o={fi(A, 'tradeoff2', 0.3)} p={tp(A, 'tradeoff2', 'trade-off')} />
      </g>
      {/* ---- b2–b5: the rings */}
      <BandRings P={P} G={G} o={ringsO} apO={1} r={radii} beyond={beyond} ringHi={ringHi} edgeHi={pk(A, 'edges3', 1.4)}
        labelO={[fi(A, 'farther2', 0.3, 0.4), fi(A, 'faster2', 0.3, 0.5), fi(A, 'faster2', 0.3, 0.65)]} />
      {decEl}
      {/* ---- desktop: tabs + one panel */}
      {!P && tabsO > 0.001 && (
        <g opacity={tabsO}>
          {[0, 1, 2].map(i => {
            const [tx0, ty0, tw, gap] = G.tabs
            const x0 = tx0 + i * (tw + gap)
            const active = band === i
            return (
              <g key={i} data-obj="band tab">
                {glowR(x0, ty0, tw, 50, pk(A, BAND_KEYS[i], 1.2), 8)}
                <rect x={x0} y={ty0} width={tw} height="50" rx="8" fill={SURF} stroke={PRI} strokeWidth={active ? 3.4 : 1.8} opacity={active ? 1 : 0.9} />
                <Txt x={x0 + 12} y={ty0 + 22} s={19} w={800} anchor="start">{`${BANDS[i]} GHz`}</Txt>
                <Txt x={x0 + tw - 12} y={ty0 + 22} s={19} w={800} anchor="end">{typ(numText[i], tp(A, numKeys[i], numText[i]))}</Txt>
                <CountBar x0={x0 + 12} x1={x0 + tw - 12} y0={ty0 + 32} y1={ty0 + 43} n={BAND_N[i]} p={barP[i]} hi={roomHi} />
                {A.on(BAND_KEYS[i]) && <rect x={x0 - 6 * pk(A, BAND_KEYS[i], 0.8)} y={ty0 - 6 * pk(A, BAND_KEYS[i], 0.8)} width={tw + 12 * pk(A, BAND_KEYS[i], 0.8)} height={50 + 12 * pk(A, BAND_KEYS[i], 0.8)} rx="10" fill="none" stroke={PRI} strokeWidth="2" opacity={pk(A, BAND_KEYS[i], 0.8)} />}
              </g>
            )
          })}
          {band >= 0 && (() => {
            const [px0, py0, px1, py1] = G.panel
            const title = `${BANDS[band]} GHz`
            return (
              <g data-obj="band panel" opacity={fi(A, BAND_KEYS[band], 0.3)}>
                <rect x={px0} y={py0} width={px1 - px0} height={py1 - py0} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" />
                <Txt x={px0 + 16} y={py0 + 32} s={20} w={900} anchor="start">{typ(title, tp(A, BAND_KEYS[band], title))}</Txt>
                {rowEls(band, px0 + 16, [py0 + 72, py0 + 108, py0 + 144, py0 + 180], false)}
              </g>
            )
          })()}
        </g>
      )}
      {/* ---- phone: three unlabelled count bars, then one card per band */}
      {P && tabsO > 0.001 && (() => {
        const [cx0, cy0, cx1, cy1] = G.card
        const toCard = A.p('farthest3', 0.5)
        const bars = [0, 1, 2].map(i => {
          const keep = i === band
          const o = band < 0 ? 1 : keep ? 1 : 1 - toCard
          if (band >= 0 && !keep && toCard >= 0.999) return null
          const xa = [40, 200, 360][i]
          const y0 = band >= 0 && keep ? mix(486, 512, b === 3 ? toCard : 1) : 486
          return <CountBar key={i} x0={band >= 0 && keep ? 40 : xa} x1={band >= 0 && keep ? 220 : xa + 140} y0={y0} y1={y0 + 12} n={BAND_N[i]} p={barP[i]} o={o} hi={roomHi} />
        })
        const ttl = band >= 0 ? seqText(A, PHONE_TITLE[band]) : { text: '' }
        return (
          <g>
            {band >= 0 && <rect x={cx0} y={cy0} width={cx1 - cx0} height={cy1 - cy0} rx="12" fill={SURF} stroke={SEC} strokeWidth="2" opacity={fi(A, BAND_KEYS[band], 0.3)} />}
            {bars}
            {band >= 0 && <g opacity={fi(A, BAND_KEYS[band], 0.3)}>
              <Txt x={40} y={494} s={19} w={800} anchor="start">{ttl.text}</Txt>
              {band === 0 && <Line x={500} y={494} anchor="end" text="→ channels" fill={SEC} o={fi(A, 'why3', 0.3)} />}
              {rowEls(band, 40, band === 0 ? [556, null, 592, 628] : band === 1 ? [null, 556, 592, 628] : [null, 556, 592, 628], true)}
              {band === 2 && <Line x={40 + 32 + 4 + boldW('WPA3 or Enhanced Open') + 8} y={592} text="(next class)" fill={SEC} o={fi(A, 'enhanced5', 0.3, 0.5)} hi={pk(A, 'next5', 1.2)} />}
            </g>}
          </g>
        )
      })()}
      {/* ---- b6: Lab 32's world */}
      {b >= 6 && (() => {
        // desktop: ExamAP5 in the exam room's top-left corner, clear of VetLaptop's labels
        const ov = P ? undefined : { aps: { ExamAP5: { x: 120, y: 284, nameAt: [120, 326], chAt: [120, 352] } } }
        const CG = clinicAirGeo(P, 'lab32', ov)
        const vl = CG.laptop.exam
        const a5 = CG.aps.ExamAP5
        const worldO = fi(A, 'older6', 0.5, 0.35)
        // the old b/g device in the waiting room: desktop reader left, its "5 / 6 GHz" target right on the same line; phone
        // stacked (the family chips leave on «speaks» first)
        const readerAt = P ? [400, 400] : [596, 398]
        const chipAt = P ? [400, 300] : [826, 398]
        const oldO = fi(A, 'speaks6', 0.35) * fo(A, 'vetlaptops6', 0.35)
        const lineP = A.p('see6', 0.6)
        const lineA = P ? [readerAt[0], readerAt[1] - 28] : [readerAt[0] + 34, readerAt[1]]
        const lineB = P ? [chipAt[0], chipAt[1] + 20] : [chipAt[0] - 58, chipAt[1]]
        const xMid = [mix(lineA[0], lineB[0], 0.5), mix(lineA[1], lineB[1], 0.5)]
        const a5ghost = fi(A, 'five6', 0.3) * fo(A, 'invisible6', 0.4)
        const a5full = fi(A, 'invisible6', 0.4)
        const xq = P ? 0.45 : 0.3
        const xAt = [mix(vl[0], a5.x, xq), mix(vl[1], a5.y, xq)]
        // «family» / «generation»: the 802.11 family and its letters (b and g glow on «speaks»)
        const famO = fi(A, 'family6', 0.3) * (P ? fo(A, 'speaks6', 0.35) : fo(A, 'vetlaptops6', 0.35))
        const gens = ['b', 'g', 'n', 'ac', 'ax (Wi-Fi 6)']
        const genEls = (() => {
          if (famO <= 0.001) return null
          let x = P ? 290 : 506, y = P ? 300 : 300
          return gens.map((g, i) => {
            const W = boldW(g) + 22
            if (P && i === 4) { x = 290; y = 338 }
            const el = <Chip key={g} x={x} y={y} text={g} o={fi(A, 'gen6', 0.3, i * 0.3)} hi={i < 2 ? pk(A, 'speaks6', 1.6) : 0} />
            x += W + 8
            return el
          })
        })()
        // phone: under the room, centred under VetLaptop with a short leader up to its name
        const pw = P ? [vl[0] - (boldW('2.4 only') + 22) / 2, 542] : [282, 380]
        return (
          <g opacity={worldO}>
            <ClinicAir P={P} t={t} reduced={R} layout="lab32" overrides={ov}
              aps={{
                ExamAP: { arcs: 1, cell: {} },
                WaitingAP: { o: 0 },
                ExamAP5: { o: a5ghost + a5full, ghost: a5ghost > 0.001 && a5full < 0.5 ? 1 : 0, nameO: a5full, ch: P ? undefined : { text: 'ch 36', o: a5full }, arcs: a5full },
              }}
              links={{ fa7: { o: 0 } }}
              nodes={{ VetLaptop: { hi: pk(A, 'vetlaptops6', 1.4) } }}
              laptop={{ linkO: 1, flow: 1 }}
            >
              {/* the 802.11 family and its generations */}
              <Chip x={P ? 290 : 506} y={262} text="802.11 = family" o={famO} p={tp(A, 'family6', '802.11 = family')} />
              <g opacity={famO}>{genEls}</g>
              {/* the old device in the empty waiting room */}
              <g opacity={oldO}>
                <Client P={P} kind="reader" x={readerAt[0]} y={readerAt[1]} s={P ? 0.8 : 1} t={t} reduced={R} tag={{ text: '802.11b/g only', at: P ? [400, 452] : [596, 352, 'middle'] }} />
                {lineP > 0.001 && <line x1={lineA[0]} y1={lineA[1]} x2={mix(lineA[0], lineB[0], lineP)} y2={mix(lineA[1], lineB[1], lineP)} stroke={PRI} strokeWidth="2.4" strokeDasharray="6 6" />}
                <XBadge x={xMid[0]} y={xMid[1] - (P ? 6 : 0)} s={0.62} o={fi(A, 'see6', 0.3, 0.5)} tone="neutral" />
                <Chip x={chipAt[0]} y={chipAt[1] + 7} anchor="middle" text="5 / 6 GHz" o={fi(A, 'see6', 0.3)} />
              </g>
              {/* VetLaptop: 2.4 only, and the right password beside it; ExamAP5 invisible to it */}
              {P && <line x1={vl[0]} y1={vl[1] + 46} x2={vl[0]} y2={518} stroke={SEC} strokeWidth="2" opacity={fi(A, 'card6', 0.3)} />}
              <Chip x={P ? pw[0] : 280} y={P ? 542 : 411} text="2.4 only" o={fi(A, 'card6', 0.3)} p={tp(A, 'card6', '2.4 only')} />
              {a5full > 0.001 && <line x1={vl[0]} y1={vl[1]} x2={mix(vl[0], a5.x, (P ? 0.7 : 0.55) * a5full)} y2={mix(vl[1], a5.y, (P ? 0.7 : 0.55) * a5full)} stroke={PRI} strokeWidth="2.2" strokeDasharray="5 6" opacity={0.8} />}
              <XBadge x={xAt[0]} y={xAt[1]} s={0.62} o={fi(A, 'invisible6', 0.3, 0.4)} tone="neutral" />
              {(() => {
                const x0 = P ? pw[0] + boldW('2.4 only') + 22 + 14 : pw[0]
                return (
                  <g opacity={fi(A, 'password6', 0.3)} data-obj="password">
                    <StoryGlyph kind="padlock" x={x0 + 10} y={pw[1] - 8} s={0.8} />
                    <Line x={x0 + 26} y={pw[1]} text="right password" />
                  </g>
                )
              })()}
            </ClinicAir>
            <LabStrip P={P} y={P ? 576 : 452} lab={32} text="step 5 · a 5 GHz access point" p={tp(A, 'lab6', 'Lab 32 · step 5 · a 5 GHz access point')} o={fi(A, 'lab6', 0.35)}
              sub="VetLaptop's card: 2.4 GHz only" subP={tp(A, 'card6', 'VetLaptop\'s card: 2.4 GHz only')} />
          </g>
        )
      })()}
      {/* b6 «chapter»: a short recap tag in the top lane */}
      <TopChip P={P} text="recap · chapter 1.5" o={win(A, 'rem6', 3.6)} p={tp(A, 'rem6', 'recap · chapter 1.5')} />
      <Decisions P={P} teaching={teach} pPillO={lanePill(A, ['dec0'])} laneO={P ? 1 - win(A, 'rem6', 3.6) : 1} />
    </g>
  )
}

// ====================================================================================================================
// 7 · steering — Band steering (band-steer)
// ====================================================================================================================
const D_STEER = [28.91, 15.42, 20.3, 21.8, 14.55, 21.7, 17.32]
const AT_STEER = { crowd0: [0, 25.3], slow0: [0, 27.9], slows3: [3, 11.8] }
// a dotted air link from a to b (drawn to p) with a moving dot; c = its colour
function AirLink({ a, b, p = 1, o = 1, c = PRI, t = 0, reduced, flow = 1, dash = '3 6', w = 2.4 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const e = [mix(a[0], b[0], clamp(p)), mix(a[1], b[1], clamp(p))]
  const ph = reduced ? 0.5 : (t / 0.9) % 1
  return (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" opacity="0.85" />
      {flow > 0.001 && p >= 0.999 && <circle cx={mix(a[0], b[0], ph)} cy={mix(a[1], b[1], ph)} r="4" fill={c} opacity={flow} />}
    </g>
  )
}
// a small "?" probe / "reply" chip moving along a polyline (k 0..1), o
function Mover({ pts, k, text = '?', o = 1, cross = 0, hi = 0, glyph }) {
  if (o <= 0.001 || !(k >= 0)) return null
  const [x, y] = pointAlong(pts, clamp(k))
  if (text === '?') {
    return (
      <g opacity={o} data-obj="probe">
        {hi > 0.001 && <circle cx={x} cy={y} r={20 + 4 * hi} fill={WARN} opacity={0.3 * hi} />}
        <circle cx={x} cy={y} r="13" fill={SURF} stroke={PRI} strokeWidth="2.2" />
        <Txt x={x} y={y + 7} s={19} w={900}>?</Txt>
        {cross > 0.001 && <XBadge x={x + 13} y={y - 12} s={0.5} o={cross} tone="neutral" />}
      </g>
    )
  }
  return <Chip x={x} y={y + 7} anchor="middle" text={text} o={o} hi={hi} glyph={glyph} />
}
function steerGeo(P) {
  if (P) {
    return {
      ap: [270, 112], dx: 34, frame: [190, 80, 350, 134], name: [270, 154], whatIf: [270, 182],
      lanes: [{ x0: 24, x1: 250, y0: 196, y1: 246, label: [36, 214] }, { x0: 290, x1: 516, y0: 196, y1: 246, label: [302, 214] }],
      airGeo: { card: null, title: null, lines: [], lanes: [{ id: 0, x0: 120, x1: 246, y0: 224, y1: 244 }, { id: 1, x0: 386, x1: 512, y0: 224, y1: 244 }], ticks: null, bracketY: null, rate: 60 },
      ssid: [[137, 277], [396, 277]], crowd: [122, 217, 'start'],
      dev: { reader: [70, 370], tablets: [[170, 370], [240, 370]], phones: [[320, 370], [390, 370], [460, 370]] }, probe: 1, phonesTag: [390, 419],
      t24: x => [clamp(x - 40, 40, 236), 248], t5: x => [clamp(x + 40, 304, 500), 248], tabStop: [[172, 112], [368, 112]], mac: [384, 94], replyAt: [174, 156, 'end'],
      steps: { x: 40, box: { x0: 24, x1: 516, y0: 468, y1: 644 }, lines: [496, 530, 564, 598] }, ok: [40, 632],
      hides: [270, 318], netBracket: 300, controller: [40, 560], asks: [40, 596], vet: [270, 480], vetTag: [310, 493, 'start'],
      dualTag: [390, 336], sugg: [240, 316], radioOff: [182, 160, 'end'],
    }
  }
  return {
    ap: [480, 200], dx: 40, frame: [392, 158, 568, 250], name: [480, 242], whatIf: [480, 150],
    lanes: [{ x0: 60, x1: 400, y0: 258, y1: 318, label: [70, 250] }, { x0: 560, x1: 900, y0: 258, y1: 318, label: [582, 250] }],
    airGeo: { card: null, title: null, lines: [], lanes: [{ id: 0, x0: 66, x1: 394, y0: 292, y1: 314 }, { id: 1, x0: 566, x1: 894, y0: 292, y1: 314 }], ticks: null, bracketY: null, rate: 60 },
    ssid: [[230, 281], [730, 281]], crowd: [160, 252, 'start'],
    dev: { reader: [120, 452], tablets: [[260, 452], [340, 452]], phones: [[460, 452], [540, 452], [620, 452], [700, 452]] }, probe: 1, phonesTag: [724, 460],
    t24: x => [clamp(x - 90, 90, 380), 320], t5: x => [clamp(x + 90, 580, 880), 320], tabStop: [[372, 206], [588, 206]], mac: [650, 230], replyAt: [380, 180, 'end'],
    steps: { x: 600, box: { x0: 588, x1: 920, y0: 80, y1: 202 }, lines: [106, 134, 162, 190] }, ok: [600, 228],
    hides: [480, 347], netBracket: 330, controller: [480, 120], asks: null, vet: [820, 440], vetTag: [820, 500, 'middle'],
    dualTag: [540, 408], sugg: [340, 396], radioOff: [380, 180, 'end'],
  }
}
const STEER_STEPS = ['Hears its probe on 5 GHz', 'Holds its 2.4 GHz reply', '5 GHz answer arrives first', '2.4-only? It soon answers']
function BandSteer({ A, P }) {
  const t = A.t, R = A.reduced, b = A.b
  const G = steerGeo(P)
  const [ax, ay] = G.ap
  const tabs = apTabXY(ax, ay, G.dx)
  const lanesO = fi(A, 'waiting0', 0.6)
  const apO = fi(A, 'dualband0', 0.4)
  // devices
  const half = kind => (kind === 'reader' ? 31 : kind === 'tablet' ? 27.2 : kind === 'laptop' ? 17 : 27.2) * (P ? 0.85 : 1)
  const devs = []
  devs.push({ id: 'reader', kind: 'reader', at: G.dev.reader, o: fi(A, 'reader0', 0.35) })
  G.dev.tablets.forEach((at, i) => devs.push({ id: `tab${i}`, kind: 'tablet', at, o: fi(A, 'tablets0', 0.35, i * 0.15) }))
  G.dev.phones.forEach((at, i) => devs.push({ id: `ph${i}`, kind: 'phone', at, o: fi(A, 'phones0', 0.35, i * 0.12), probe: i === G.probe }))
  const probeDev = devs.find(d => d.probe)
  const top = d => [d.at[0], d.at[1] - half(d.kind) - 4]
  // where a link meets its band: under the lane box; phone: under the network-name pill once it's there («same»), so no
  // link or moving dot crosses a name
  const portY = P ? mix(248, 290, A.p('same1', 0.3)) : 320
  const t24 = x => [G.t24(x)[0], portY], t5 = x => [G.t5(x)[0], portY]
  // who swings to 5 GHz on «connects»: every phone and the first tablet (0.15 s apart, the probing phone first)
  const swingOrder = ['ph1', 'ph0', 'ph2', 'ph3', 'tab0']
  const swing = d => { const i = swingOrder.indexOf(d.id); return i < 0 ? 0 : run(A, 'connects2', 0.5, i * 0.15) }
  const dimReader = mix(1, 0.4, A.p('dualband5', 0.4))
  const phonesTagO = fi(A, 'phones0', 0.3, 0.4) * fo(A, 'dualband5', 0.4)
  // the "2.4 radio off" what-if (b3)
  const offK = fi(A, 'off3', 0.3) * fo(A, 'delays3', 0.4)
  // ---- the lanes' traffic (a scene clock)
  const now = sceneT(A, D_STEER)
  const at = key => cueT(A, D_STEER, AT_STEER, key)
  const blocks = []
  const tCrowd = at('crowd0'), tSlow = at('slow0'), tCalm = at('slows3')
  const push = (lane, text, T, dur, extra = {}) => { const a = now - T; if (a >= 0 && a < 7 + dur) blocks.push({ lane, text, age: a, dur, ...extra }) }
  if (tCrowd != null && now >= tCrowd) {
    // crowded 2.4: phones, then the reader's long block (4× a phone's) on «slow», then the cycle repeats until «slows»
    const calm = tCalm != null && now >= tCalm ? tCalm : Infinity
    let lastEnd = tCrowd + 2.4
    push(0, 'phone', tCrowd, 1.1)
    push(0, 'phone', tCrowd + 1.3, 1.1)
    if (tSlow != null) {
      for (let c = 0; ; c++) {
        const base = tSlow + c * 10.2
        if (base >= calm || base > now) break
        push(0, 'reader', base, 4.8)
        lastEnd = Math.max(lastEnd, base + 4.8)
        ;[['phone', 5.0], ['phone', 6.3], ['tablet', 7.6], ['phone', 8.9]].forEach(([tx, d]) => { if (base + d < calm) { push(0, tx, base + d, 1.1); lastEnd = Math.max(lastEnd, base + d + 1.1) } })
      }
    }
    if (calm < Infinity) {
      // after steering: the reader and the second tablet on 2.4 (once the crowded blocks have played out), the phones'
      // short blocks on 5
      const start = Math.max(calm + 0.3, lastEnd + 0.2)
      for (let c = 0; ; c++) { const base = start + c * 6.6; if (base > now) break; push(0, 'reader', base, 4.8); push(0, 'tablet', base + 5.1, 1.2) }
      for (let c = 0; ; c++) { const base = calm + 0.2 + c * 1.3; if (base > now) break; push(1, 'phone', base, 1.1) }
    }
  }
  // ---- probes and replies
  const pTop = probeDev ? top(probeDev) : [0, 0]
  const via24 = [pTop, t24(pTop[0]), G.tabStop[0]]
  const via5 = [pTop, t5(pTop[0]), G.tabStop[1]]
  // phone: a reply stops just above its device (which is drawn over it) instead of on the device's top edge
  const above = pt => (P ? [pt[0], pt[1] - 17] : pt)
  const via5In = [G.tabStop[1], t5(pTop[0]), above(pTop)]
  const replyO = fi(A, 'answer2', 0.2) * fo(A, 'connects2', 0.3, 0.4)
  const probeO1 = fo(A, 'four1', 0.3)
  const readerTop = top(devs[0])
  const r24 = [readerTop, [P ? 62 : t24(readerTop[0])[0], t24(readerTop[0])[1] + (P ? 12 : 6)]]
  // the step list
  const stepsO = fi(A, 'four1', 0.35) * mix(1, 0.4, A.p('politer4', 0.4)) * fo(A, 'controller5', 0.4)
  const stepKeys = ['one2', 'two2', 'three2', 'four3']
  // tags
  const steerTag = seqText(A, [['steering1', 'band steering'], ['controller5', 'decided at the AP / controller']])
  const vetO = fi(A, 'dualband5', 0.4)
  const vetX = mix(P ? 600 : 980, G.vet[0], run(A, 'dualband5', 0.7))
  // VetLaptop's link towards 5 GHz, crossed out (phone: drawn behind the "1 network" chip)
  const vetLink = (() => {
    const from = [G.vet[0] - 10, G.vet[1] - 22]
    const to = t5(G.vet[0] - 120)
    const p = A.p('steered5', 0.5)
    return <g opacity={vetO}>
      <AirLink a={from} b={[to[0], to[1] + 4]} p={p} o={fi(A, 'steered5', 0.2)} t={t} reduced={R} flow={0} dash="6 6" />
      <XBadge x={mix(from[0], to[0], 0.5)} y={mix(from[1], to[1], 0.5)} s={0.6} o={fi(A, 'steered5', 0.3, 0.4)} tone="neutral" />
    </g>
  })()
  const sugg = seqText(A, [['suggestion4', 'move to 5 GHz?'], ['v4', '802.11v · move to 5 GHz?']])
  const suggO = fi(A, 'suggestion4', 0.3) * (b >= 5 ? fo(A, '#5', 0.4) : 1)
  const tab1 = devs.find(d => d.id === 'tab1')
  const bandLanes = (
    <>
      {/* the two band lanes, side by side */}
      <g opacity={lanesO}>
        {G.lanes.map((ln, i) => (
          <g key={i} data-obj="band lane">
            {i === 0 && glowR(ln.x0, ln.y0, ln.x1 - ln.x0, ln.y1 - ln.y0, 0.6 * fi(A, 'crowd0', 0.3) * fo(A, 'slows3', 0.4), 10)}
            <rect x={ln.x0} y={ln.y0} width={ln.x1 - ln.x0} height={ln.y1 - ln.y0} rx="10" fill={SURF} stroke={i === 0 && A.on('crowd0') && !A.on('slows3') ? WARN : SEC} strokeWidth="2" strokeDasharray={i === 0 && A.on('crowd0') && !A.on('slows3') ? '7 5' : undefined} />
            <Txt x={ln.label[0]} y={ln.label[1]} s={19} w={800} anchor="start">{i === 0 ? '2.4 GHz' : '5 GHz'}</Txt>
          </g>
        ))}
        <AirtimeLane P={P} geo={G.airGeo} blocks={blocks} />
      </g>
      <Chip x={G.crowd[0]} y={G.crowd[1]} anchor={G.crowd[2]} text="crowded" tone="warn" o={fi(A, 'crowd0', 0.3) * fo(A, 'slows3', 0.4)} />
      {/* the SSID chips (with a padlock each on «security») */}
      {[0, 1].map(i => {
        const [sx, sy] = G.ssid[i]
        const o = fi(A, 'same1', 0.3)
        const lockO = fi(A, 'security5', 0.3)
        const W = boldW('Brightwater-Staff') + 22
        return (
          <g key={i}>
            <Chip x={sx} y={sy} anchor="middle" text="Brightwater-Staff" o={o} p={tp(A, 'same1', 'Brightwater-Staff')} hi={pk(A, 'same5', 1.2)} />
            {/* desktop: a padlock disc right of the chip; phone: a corner badge on the chip (the 5 GHz chip runs to the frame edge) */}
            {lockO > 0.001 && (P
              ? <g opacity={lockO}><circle cx={sx + W / 2 - 12} cy={sy - 21} r="12" fill={SURF} stroke={PRI} strokeWidth="2" /><StoryGlyph kind="padlock" x={sx + W / 2 - 12} y={sy - 22} s={0.6} /></g>
              : <g opacity={lockO}><circle cx={sx + W / 2 + 18} cy={sy - 6} r="14" fill={SURF} stroke={PRI} strokeWidth="2" /><StoryGlyph kind="padlock" x={sx + W / 2 + 18} y={sy - 8} s={0.75} /></g>)}
          </g>
        )
      })}
    </>
  )
  const movers = (
    <>
      {/* b1: two probes, then b2's probe / reply chips */}
      <Mover pts={via24} k={A.p('probe1', 0.7, 0, lin)} o={fi(A, 'probe1', 0.2) * probeO1} hi={pk(A, 'anyone1', 1.2)} />
      <Mover pts={via5} k={A.p('probe1', 0.7, 0, lin)} o={fi(A, 'probe1', 0.2) * probeO1} hi={pk(A, 'anyone1', 1.2)} />
      <Mover pts={via5} k={A.p('hears2', 0.7, 0, lin)} o={fi(A, 'hears2', 0.2) * fo(A, 'three2', 0.3)} />
      <Mover pts={via24} k={A.p('probes2', 0.7, 0, lin)} o={fi(A, 'probes2', 0.2) * fo(A, 'three2', 0.3)} />
      <Mover pts={via24} k={A.p('ignores2', 0.5, 0, lin) * (P ? 0.35 : 0.42)} o={fi(A, 'ignores2', 0.2) * fo(A, 'three2', 0.3)} cross={fi(A, 'ignores2', 0.3, 0.6)} />
      <Mover pts={via5In} k={A.p('answer2', 0.7, 0, lin)} text="reply" o={replyO} />
      {/* b3: the reader keeps asking; the AP soon answers */}
      {[0, 1, 2].map(i => <Mover key={i} pts={r24} k={A.p('asking3', 0.7, i * 0.4, lin)} o={A.p('asking3', 0.2, i * 0.4) * fo(A, 'answers3', 0.3, 0.3)} />)}
      <Mover pts={[r24[1], above(readerTop)]} k={A.p('answers3', 0.7, 0, lin)} text="reply" o={fi(A, 'answers3', 0.2) * fo(A, 'locked3', 0.3, 0.6)} />
    </>
  )
  return (
    <g>
      {!P && bandLanes}
      {!P && <Line x={480} y={287} anchor="middle" text="same security" o={fi(A, 'security5', 0.3, 0.2) * fo(A, 'one5', 0.3)} />}
      {/* the association lines (behind the devices) */}
      {devs.map(d => {
        const k = swing(d)
        const isReader = d.id === 'reader'
        const from = top(d)
        const to = [mix(t24(from[0])[0], t5(from[0])[0], k), mix(t24(from[0])[1], t5(from[0])[1], k)]
        const p = A.p('join0', 0.5, 0.05 * devs.indexOf(d))
        const amberK = isReader ? offK : 0
        const solid = d.id === 'tab1' && A.on('conn4')
        return <AirLink key={d.id} a={from} b={to} p={p} o={d.o * (isReader ? dimReader * mix(1, 0.5, amberK) : 1)} c={amberK > 0.5 ? WARN : PRI} t={t + devs.indexOf(d) * 0.13} reduced={R} dash={solid ? undefined : '3 6'} />
      })}
      {/* phone: the probes and the band boxes + name pills go over the links, so a passing probe slides behind them */}
      {P && movers}
      {P && bandLanes}
      {/* the AP: a dual-band what-if */}
      <g opacity={apO}>
        <ApCell P={P} x={ax} y={ay} t={t} reduced={R} name="waiting room AP" nameAt={G.name} arcs={1} radios={2} radiosDx={G.dx}
          radioTabs={{
            a: { o: fi(A, 'radio0', 0.3), hi: pk(A, 'sw3', 1.2) + pk(A, 'probes2', 1, 0.7), dim: offK, warn: offK, ring: moving(A.p('probes2', 0.6, 0.7)) },
            b: { o: fi(A, 'radio0', 0.3, 0.15), hi: pk(A, 'hears2', 1.2), ring: moving(A.p('hears2', 0.6, 0.7)) },
          }}
          whatIf={1} whatIfFrame={G.frame} whatIfText="what if: dual-band" whatIfTag={G.whatIf} hi={pk(A, 'controller5', 1.2)} />
        <Ripple x={ax} y={ay} k={A.p('controller5', 1, 0, lin)} r={70} r0={30} />
        <Chip x={G.radioOff[0]} y={G.radioOff[1]} anchor={G.radioOff[2]} text="2.4 radio off" tone="warn" dashed o={offK} />
      </g>
      {/* the devices */}
      {devs.map(d => {
        const isReader = d.id === 'reader'
        const o = d.o * (isReader ? dimReader : 1)
        const bars = d.kind === 'phone' ? mix(0.66, 1, A.p('stronger0', 0.4)) : undefined
        return <Client key={d.id} P={P} kind={d.kind} x={d.at[0]} y={d.at[1]} t={t} reduced={R} o={o} bars={bars}
          hi={(d.probe ? pk(A, 'looks1', 1.2) : 0) + (isReader ? pk(A, 'reader3', 1.2) + pk(A, 'need3', 1.2) : 0) + (d.id === 'tab1' ? pk(A, 'politer4', 1.2) : 0)}
          tag={isReader ? { text: '802.11g only', at: P ? [30, 419, 'start'] : [120, 507] } : d.probe ? { text: A.on('asks5') && !P ? 'no phone setting' : 'dual-band', o: A.on('asks5') ? (P ? 0 : fi(A, 'asks5', 0.3)) : fi(A, 'dualband2', 0.3) * fo(A, 'politer4', 0.3) * (P ? 1 - replyO : 1), at: [G.dualTag[0], G.dualTag[1], 'middle'] } : undefined} />
      })}
      <Line x={G.phonesTag[0]} y={G.phonesTag[1]} anchor={P ? 'middle' : 'start'} text="phones ×12" o={phonesTagO} />
      {!P && movers}
      <Chip x={G.mac[0]} y={G.mac[1]} text="MAC" o={fi(A, 'mac2', 0.3) * fo(A, 'three2', 0.3)} p={tp(A, 'mac2', 'MAC')} />
      <Chip x={G.replyAt[0]} y={G.replyAt[1]} anchor={G.replyAt[2]} text="reply" o={fi(A, 'delays2', 0.3) * fo(A, 'answer2', 0.3)} glyph={<StoryGlyph kind="stopwatch" x={0} y={0} s={0.62} />} />
      {/* steps */}
      <g opacity={P ? fi(A, 'steering1', 0.3) * fo(A, 'controller5', 0.4) : 1}>
        <StepList P={P} x={G.steps.x} o={P ? mix(1, 0.4, A.p('politer4', 0.4)) * (A.on('four1') ? 1 : 0.999) : stepsO}
          title={P ? typ('band steering · 4 steps', tp(A, 'steering1', 'band steering · 4 steps')) : undefined}
          box={P ? G.steps.box : (stepsO > 0.001 ? G.steps.box : undefined)} lines={G.steps.lines} numStyle="dot"
          steps={STEER_STEPS.map((tx, i) => ({ text: tx, pn: fi(A, 'four1', 0.3, 0.1 * i), p: tp(A, stepKeys[i], tx) }))} />
      </g>
      <g opacity={fi(A, 'locked3', 0.3) * (P ? fo(A, 'delays3', 0.25) : mix(1, 0.4, A.p('politer4', 0.4)) * fo(A, 'controller5', 0.4))}>
        <Check x={G.ok[0] + 10} y={G.ok[1] - 7} s={0.6} />
        <Line x={G.ok[0] + 28} y={G.ok[1]} text="nobody locked out" p={tp(A, 'locked3', 'nobody locked out')} />
      </g>
      {/* desktop tag above the AP; phone: the controller tag in the lower band */}
      {!P && <Chip x={G.controller[0]} y={G.controller[1]} anchor="middle" text={steerTag.full || ''} p={steerTag.full ? steerTag.text.length / steerTag.full.length : 0} o={fi(A, 'steering1', 0.3)} />}
      {P && <Chip x={G.controller[0]} y={G.controller[1]} text="decided at the AP / controller" o={fi(A, 'controller5', 0.3)} p={tp(A, 'controller5', 'decided at the AP / controller')} />}
      {P && <Chip x={G.asks[0]} y={G.asks[1]} text="no phone setting" o={fi(A, 'asks5', 0.3)} p={tp(A, 'asks5', 'no phone setting')} />}
      {/* b3: steering delays, never hides; b5: one network */}
      {/* desktop: a chip under the AP; phone: it takes the step box's last row from "nobody locked out" */}
      {P
        ? <Line x={G.ok[0]} y={G.ok[1]} text="steering delays, never hides" w={800} o={fi(A, 'delays3', 0.3, 0.2) * fo(A, 'controller5', 0.4) * mix(1, 0.4, A.p('politer4', 0.4))} p={tp(A, 'delays3', 'steering delays, never hides', 0.2)} />
        : <Chip x={G.hides[0]} y={G.hides[1]} anchor="middle" text="steering delays, never hides" o={fi(A, 'delays3', 0.3) * fo(A, 'politer4', 0.3)} p={tp(A, 'delays3', 'steering delays, never hides')} />}
      {P && vetLink}
      {(() => {
        const o = fi(A, 'one5', 0.35)
        if (o <= 0.001) return null
        const [s1, s2] = G.ssid
        const yb = G.netBracket
        return (
          <g opacity={o} data-obj="one network">
            <path d={`M ${s1[0]} ${yb - 12} L ${s1[0]} ${yb} L ${s2[0]} ${yb} L ${s2[0]} ${yb - 12}`} fill="none" stroke={PRI} strokeWidth="2.4" />
            <Chip x={G.hides[0]} y={G.hides[1]} anchor="middle" text="1 network ✓" hi={pk(A, 'one5', 1.2)} />
          </g>
        )
      })()}
      {/* b4: the 802.11v suggestion to the second tablet */}
      {tab1 && (() => {
        const from = [ax, ay + 30]
        const to = G.sugg
        const k = A.p('suggestion4', 0.7, 0, easeInOut)
        const pos = [mix(from[0], to[0], k), mix(from[1], to[1], k)]
        const tTop = top(tab1)
        return (
          <g>
            <Arw a={[tTop[0] + 14, tTop[1] - 4]} b={[t5(tTop[0])[0], t5(tTop[0])[1] + 4]} p={A.p('band4', 0.6)} o={fi(A, 'band4', 0.2) * fo(A, 'ignore4', 0.4)} dash />
            <Chip x={pos[0]} y={pos[1] + 7} anchor="middle" text={sugg.full || ''} p={sugg.full ? sugg.text.length / sugg.full.length : 0} o={suggO} />
            <XBadge x={pos[0] + (boldW(sugg.full || '') + 22) / 2 + 6} y={pos[1] - 4} s={0.6} o={fi(A, 'ignore4', 0.3) * suggO} tone="neutral" />
            <Line x={pos[0] + (boldW(sugg.full || '') + 22) / 2 + 28} y={pos[1] + 7} text="ignored" o={fi(A, 'ignore4', 0.3, 0.2) * suggO * (P ? 0 : 1)} />
          </g>
        )
      })()}
      {/* b5: VetLaptop's 2.4 card can never be steered */}
      <g opacity={vetO}>
        <Client P={P} kind="laptop" x={vetX} y={G.vet[1]} t={t} reduced={R} name="VetLaptop" tag={{ text: '2.4 only', at: G.vetTag }} />
        {!P && vetLink}
      </g>
      {/* top lane: Lab 32's real AP (2.5 s) */}
      <TopChip P={P} text="Lab 32: one 2.4 GHz AP" o={win(A, 'simple0', 2.5)} p={tp(A, 'simple0', 'Lab 32: one 2.4 GHz AP')} />
      <Decisions P={P} teaching={0} fill={[A.p('decision5', 0.9, 0, lin)]} pPillO={lanePill(A, ['decision5'])} laneO={1 - win(A, 'simple0', 2.5)} o={P ? 1 : 1 - win(A, 'simple0', 2.5) * 0} />
    </g>
  )
}

// ====================================================================================================================
// 8 · channels — Why one, six, and eleven (chan-math)
// ====================================================================================================================
// a big chip whose text can be larger than 19 (the "1 · 6 · 11" memory chip): centred at (x, y = baseline)
function BigChip({ x, y, text, s = 20, o = 1, hi = 0, ring = 0 }) {
  if (o <= 0.001) return null
  const W = boldW(text, s) + 30, H = s + 16
  return (
    <g opacity={o} data-obj="chip">
      {glowR(x - W / 2, y - s - 4, W, H, hi, H / 2)}
      <rect x={x - W / 2} y={y - s - 4} width={W} height={H} rx={H / 2} fill={SURF} stroke={PRI} strokeWidth="2.4" />
      <Txt x={x} y={y} s={s} w={900}>{text}</Txt>
      {ring > 0.001 && ring < 0.999 && <rect x={x - W / 2 - 10 * ring} y={y - s - 4 - 10 * ring} width={W + 20 * ring} height={H + 20 * ring} rx={H / 2 + 10 * ring} fill="none" stroke={PRI} strokeWidth={2.5 * (1 - ring) + 0.4} opacity={1 - ring} />}
    </g>
  )
}
// the page card (desktop x 300–660, y 452–508; phone x 24–516, y 560–620)
function PageCard({ P, o = 1, p = 1, hi = 0 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = P ? [24, 560, 516, 620] : [270, 452, 690, 508]
  const parts = ['p3 · channel ', 'planner', ' · Read this page ▸']
  const full = parts.join('')
  const n = Math.round(full.length * clamp(p))
  const tx = x0 + 20, ty = (y0 + y1) / 2 + 7
  const pw = boldW(parts[0])
  return (
    <g opacity={o} data-obj="page card">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill={tint('var(--accent-blue)', 14)} stroke="var(--accent-blue)" strokeWidth="2" />
      {glowR(tx + pw - 2, ty - 19, boldW('planner') + 4, 25, hi, 6)}
      <Txt x={tx} y={ty} s={19} w={800} anchor="start">{full.slice(0, n)}</Txt>
    </g>
  )
}
function ChanMath({ A, P }) {
  const Y = P ? 300 : 330
  const teach = A.on('dec8') ? 1 : undefined
  const x = ch => chX(P, ch)
  // ---- ticks: glow in a run, ring on their words
  const hi = {}
  for (let c = 1; c <= 11; c++) {
    let v = pk(A, 'num0', 0.5, 0.08 * (c - 1))
    if (c === 1) v += pk(A, 'centered0', 1.2)
    if (c === 2) v += pk(A, 'ch2b0', 1.0) + pk(A, 'seven0', 1.0) + pk(A, 'covers2', 1.4)
    if (c >= 3 && c <= 10) v += pk(A, 'so0', 0.6, 0.12 * (c - 3))
    if (c === 3) v += pk(A, 'reach2', 1.4)
    if (c === 11) v += pk(A, 'eleven0', 1.2)
    hi[c] = clamp(v)
  }
  // ---- MHz labels (desktop under the ticks; phone lines in the lower band)
  const mhz = {
    o: 1,
    chs: [
      { ch: 1, o: fi(A, 'centered0', 0.2) * (P ? fo(A, 'megahertz3', 0.3) : 1), p: tp(A, 'centered0', P ? 'ch 1 = 2.412 GHz' : '2.412') },
      { ch: 2, o: fi(A, 'seven0', 0.2) * fo(A, 'catch1', 0.3), p: tp(A, 'seven0', P ? 'ch 2 = 2.417 GHz' : '2.417') },
      { ch: 11, o: fi(A, 'eleven0', 0.2) * fo(A, 'catch1', 0.3), p: tp(A, 'eleven0', P ? 'ch 11 = 2.462 GHz' : '2.462') },
    ],
  }
  // ---- arches
  const recede = A.on('overlap5') ? mix(0.3, 1, A.p('overlap5', 0.4)) : mix(1, 0.3, A.p('crowds5', 0.4))
  const glow3 = pk(A, 'exactly4', 1.4)
  const arches = [
    { id: 'n5', ch: 1, w: 5, ghost: 1, p: 1, o: win(A, 'wide1', 1.2, 0.25) * fo(A, 'twenty1', 0.2) },
    { id: 'a1', ch: 1, p: A.p('twenty1', 0.8), hi: pk(A, 'watch2', 1.4) + pk(A, 'sig3', 1.0) + glow3 + pk(A, 'o4', 0.8), o: recede },
    { id: 'a4', ch: 4, p: A.p('runs2', 0.6), dashed: true, o: fo(A, 'megahertz3', 0.4) },
    { id: 'a5', ch: 5, p: A.p('touches2', 0.6), dashed: true, hi: pk(A, 'sig3', 1.0, 0.5), o: fo(A, 'twentyfive3', 0.4) },
    { id: 'a6', ch: 6, p: A.p('twentyfive3', 0.6), dashed: !A.on('six4'), hi: glow3 + pk(A, 's4', 0.8), o: recede },
    { id: 'a11', ch: 11, p: A.p('eleven4', 0.6), hi: glow3 + pk(A, 'e4', 0.8), o: recede },
    // the what-if set 1 · 5 · 9 (b5)
    ...[1, 5, 9].map((c, i) => ({ id: `w${c}`, ch: c, ghost: 1, p: A.p('nine5', 0.6, i * 0.15), o: mix(1, 0.4, A.p('slip5', 0.4)) * fo(A, 'overlap5', 0.4) })),
  ]
  // ---- spans (phone: the two bracket rows 36 apart, each text start-anchored just right of its bracket, so no end tick
  // runs through a word)
  const sY = P ? [Y + 78, Y + 114] : [Y + 84, Y + 120]
  const tx = P ? { tx: 40, tanchor: 'start' } : {}
  const txR = to => (P ? { tx: specX(P, to) + 12, tanchor: 'start' } : {})
  // the two brackets that stay up together ("4 apart" / "5 apart"): label right of the bracket on both layouts
  const endR = to => ({ tx: specX(P, to) + 12, tanchor: 'start' })
  const s20 = seqText(A, [['twenty1', '≈ 20 MHz'], ['spacing1', '≈ 20 MHz = 4 × 5 MHz']])
  const span20O = fi(A, 'twenty1', 0.3, 0.3) * fo(A, 'either1', 0.3)
  const halvesB1 = fi(A, 'either1', 0.3) * fo(A, 'covers2', 0.3)
  const s4 = seqText(A, [['four3', '4 apart'], ['tw3', '4 apart = 20 MHz']])
  const spansGone = fo(A, 'exactly4', 0.4)
  const halves3 = fi(A, 'ten3', 0.3) * fo(A, 'twentyfive3', 0.3)
  const tenTxt = A.on('plus3') ? '' : '10'
  const spans = [
    { from: 2402, to: 2422, text: s20.text, o: span20O, ...txR(2422), ...(P ? { y: sY[0] } : {}) },
    { from: 2402, to: 2412, text: '10', o: halvesB1, ...(P ? { tx: 62, tanchor: 'middle', y: sY[0] } : {}) },
    { from: 2412, to: 2422, text: '10', o: halvesB1, ...(P ? { tx: 128, tanchor: 'middle', y: sY[0] } : {}) },
    { from: 2412, to: 2432, text: s4.text, o: fi(A, 'four3', 0.3) * spansGone, p: A.p('four3', 0.5), ...endR(2432), y: sY[0] },
    { from: 2412, to: 2422, text: tenTxt, o: halves3, y: sY[1] },
    { from: 2422, to: 2432, text: tenTxt, o: halves3, y: sY[1] },
    { from: 2412, to: 2437, text: '5 apart = 25 MHz', o: fi(A, 'twentyfive3', 0.3, 0.3) * spansGone, p: A.p('twentyfive3', 0.5, 0.3), y: sY[1], ...endR(2437) },
  ]
  const plusO = fi(A, 'plus3', 0.3) * fo(A, 'twentyfive3', 0.3)
  // ---- the jumps
  const arrY = P ? 160 : 160
  const arrO = fo(A, 'exactly4', 0.4)
  // ---- the memory chip
  const memO = fi(A, 'e4', 0.3)
  const grow = run(A, 'memorize5', 0.6)
  const memAt = P ? [mix(230, 270, grow), mix(130, 110, grow)] : [mix(393, 480, grow), mix(120, 100, grow)]
  const memS = mix(20, P ? 24 : 28, grow)
  // phone: the whole chart (spectrum, brackets, arrows, labels) scaled up × PK and centred: x' = 24 + PK (x − 30), y' = PYC +
  // PK (y − 300), clipped at x 516 (the axis runs on past the U.S. end); the memory chip, rule chip, page card and tracker
  // stay in frame coordinates
  const PK = 1.18, PYC = 352
  const chart = kids => (P
    ? (
      <g clipPath="url(#chm-clip-p)">
        <defs><clipPath id="chm-clip-p"><rect x="0" y="0" width="516" height="675" /></clipPath></defs>
        <g transform={`translate(24 ${PYC}) scale(${PK}) translate(-30 -300)`}>{kids}</g>
      </g>
    )
    : kids)
  const xbP = 30 + 492 / PK
  return (
    <g>
      {chart(<>
      {glowR(x(1) - (P ? 60 : 110), Y - 4, x(11) - x(1) + (P ? 120 : 220), 8, pk(A, 'slowest0', 1.4), 4)}
      <Spectrum P={P} arches={arches}
        ticks={{ hi, mark: {} }}
        mhz={mhz}
        steps={[{ a: 1, b: 2, text: '5 MHz', o: fi(A, 'steps0', 0.3) * fo(A, 'twenty1', 0.3) }]}
        spans={spans}
        overlaps={[{ a: 'a1', b: 'a4', o: fi(A, 'runs2', 0.4, 0.3) * fo(A, 'megahertz3', 0.4) }]}
        touch={[
          { a: 'a1', b: 'a5', o: fi(A, 'touches2', 0.3, 0.4) * fo(A, 'twentyfive3', 0.4), warn: A.on('touch3') },
          { a: 'w1', b: 'w5', o: fi(A, 'touches5', 0.3) * fo(A, 'overlap5', 0.4), warn: true },
          { a: 'w5', b: 'w9', o: fi(A, 'touches5', 0.3, 0.2) * fo(A, 'overlap5', 0.4), warn: true },
        ]}
        gaps={[{ a: 'a1', b: 'a6', o: fi(A, 'gap3', 0.3) * spansGone * (P ? fo(A, 'far4', 0.3) : 1), text: '5 MHz gap', ...(P ? { tx: specX(P, 2424.5), tanchor: 'middle', y: Y + 48 } : {}) }]}
      >
        {/* the touching ring's pulse (b3) */}
        <Ripple x={specX(P, 2422)} y={Y} k={A.p('touch3', 0.9, 0, lin)} r={34} r0={10} c={WARN} />
        {[0, 1].map(i => <Ripple key={i} x={specX(P, i ? 2442 : 2422)} y={Y} k={A.p('touches5', 0.9, i * 0.2, lin)} r={30} r0={10} c={WARN} />)}
      </Spectrum>
      {/* the band bracket (b0) */}
      {(() => {
        const o = fi(A, 'band0', 0.3) * fo(A, 'catch1', 0.3)
        if (o <= 0.001) return null
        const yb = P ? 284 : 314
        const xa = P ? 30 : 60, xb = P ? xbP : 870
        return (
          <g opacity={o} data-obj="bracket">
            <path d={`M ${xa} ${yb + 8} L ${xa} ${yb} L ${xb} ${yb} L ${xb} ${yb + 8}`} fill="none" stroke={PRI} strokeWidth="2.2" />
            <Chip x={P ? (xa + xb) / 2 : 465} y={yb + 6} anchor="middle" text="2.4 GHz band" p={tp(A, 'band0', '2.4 GHz band')} />
          </g>
        )
      })()}
      {/* edge: 2.422 (b2) */}
      <Line x={P ? 149 : x(3)} y={P ? 352 : Y + 76} anchor="middle" text="edge: 2.422" o={fi(A, 'reach2', 0.3) * fo(A, 'megahertz3', 0.3)} p={tp(A, 'reach2', 'edge: 2.422')} />
      {/* 10 + 10 = 20 (b3) */}
      <Line x={P ? specX(P, 2432) + 12 : specX(P, 2422)} y={sY[1] - 8} anchor={P ? 'start' : 'middle'} text="10 + 10 = 20" o={plusO} p={tp(A, 'plus3', '10 + 10 = 20')} />
      {/* the jumps */}
      <ArcArw a={[x(1), arrY]} b={[x(6), arrY]} lift={26} p={A.p('jump4', 0.6)} o={arrO} label="+5" />
      <ArcArw a={[x(6), arrY]} b={[x(11), arrY]} lift={26} p={A.p('again4', 0.6)} o={arrO} label="+5" />
      {/* the U.S. end of the band */}
      <g opacity={fi(A, 'far4', 0.3)}>
        <line x1={specX(P, 2472)} y1={Y - 14} x2={specX(P, 2472)} y2={Y + 14} stroke={PRI} strokeWidth="3.4" />
        <Line x={P ? xbP - 6 : specX(P, 2472) + 8} y={P ? Y + 48 : Y - 30} anchor={P ? 'end' : 'start'} text="U.S. ends at 11" p={tp(A, 'far4', 'U.S. ends at 11')} />
      </g>
      {/* the what-if frame (b5) */}
      {(() => {
        const o = fi(A, 'nine5', 0.3) * mix(1, 0.4, A.p('slip5', 0.4)) * fo(A, 'overlap5', 0.4)
        if (o <= 0.001) return null
        const [x0, y0, x1, y1] = P ? [34, 162, 382, Y - 4] : [70, 150, 640, Y - 4]
        return (
          <g opacity={o} data-obj="what-if">
            {/* top and sides only, ending at the axis: a bottom edge would run through the channel numbers */}
            <path d={`M ${x0} ${y1} L ${x0} ${y0 + 12} Q ${x0} ${y0} ${x0 + 12} ${y0} L ${x1 - 12} ${y0} Q ${x1} ${y0} ${x1} ${y0 + 12} L ${x1} ${y1}`} fill="none" stroke={WARN} strokeWidth="2.4" strokeDasharray="8 6" />
            <Chip x={(x0 + x1) / 2} y={y0 + 7} anchor="middle" text="1 · 5 · 9?" tone="warn" />
          </g>
        )
      })()}
      </>)}
      {/* the memory chip */}
      <BigChip x={memAt[0]} y={memAt[1]} text="1 · 6 · 11" s={memS} o={memO} hi={pk(A, 'slip5', 1.4)} ring={A.p('e4', 0.7)} />
      {/* the rule chip */}
      <Chip x={40} y={P ? 527 : 104} text="≥ 5 channel numbers apart" o={fi(A, 'least3', 0.3)} p={tp(A, 'least3', '≥ 5 channel numbers apart')} hi={pk(A, 'least3', 1.2)} />
      <PageCard P={P} o={fi(A, 'page5', 0.35)} p={A.p('page5', 1.0, 0, lin)} hi={pk(A, 'planner5', 1.4)} />
      <Decisions P={P} teaching={teach} fill={[1]} pPillO={lanePill(A, ['dec8'])} />
    </g>
  )
}

// ====================================================================================================================
// 9 · interference — Same channel, or overlapping? (chan-interfere)
// ====================================================================================================================
const D_INT = [10.91, 12.38, 20.87, 11.69, 23.62, 19.54, 31.77, 17.34]
const AT_INT = { turn1: [1, 3.0], half1: [1, 9.4], tuned2: [2, 10.6], wait2: [2, 15.4], wait2b: [2, 17.4], collide2: [2, 18.6], resend2: [2, 20.1] }
// a small spectrum inside a plan card: x0 … x1 maps 2400 … 2475 MHz, axis y, arch height h; chs [{ ch, p, o, dashed, hi }]
function MiniSpectrum({ x0, x1, y, h, chs = [], overlaps = [], touch = [], nums = [], numY, o = 1 }) {
  if (o <= 0.001) return null
  const k = (x1 - x0) / 75
  const X = mhz => x0 + (mhz - 2400) * k
  const dome = u => (Math.abs(u) >= 1 ? 0 : Math.pow(1 - u * u, 0.75))
  const pts = (c, p) => { const out = []; for (let i = 0; i <= 24; i++) { const u = -1 + i / 12; out.push([X(chMHz(c) + u * 10), y - h * p * dome(u)]) } return out }
  return (
    <g opacity={o} data-obj="mini spectrum">
      {chs.map((a, i) => {
        if (dflt(a.o) <= 0.001 || dflt(a.p) <= 0.001) return null
        const d = dOf(pts(a.ch, dflt(a.p))) + ' Z'
        const hk = clamp(dflt(a.hi, 0))
        return (
          <g key={i} opacity={dflt(a.o)}>
            {hk > 0.001 && <path d={d} fill={WARN} opacity={0.3 * hk} />}
            <path d={d} fill={tint(PRI, a.dashed ? 3 : 8)} stroke={PRI} strokeWidth="2.2" strokeDasharray={a.dashed ? '6 5' : undefined} />
          </g>
        )
      })}
      {overlaps.map(([i, j, oo], n) => {
        if (!(oo > 0.001)) return null
        const a = chs[i], b = chs[j]
        const L = Math.max(chMHz(a.ch), chMHz(b.ch)) - 10, R = Math.min(chMHz(a.ch), chMHz(b.ch)) + 10
        if (R <= L) return null
        const top = []
        for (let q = 0; q <= 16; q++) { const m = L + ((R - L) * q) / 16; top.push([X(m), y - h * Math.min(dome((m - chMHz(a.ch)) / 10), dome((m - chMHz(b.ch)) / 10))]) }
        return <path key={`o${n}`} d={dOf([[X(L), y], ...top, [X(R), y]]) + ' Z'} fill={WARN} opacity={0.55 * oo} />
      })}
      <line x1={x0} y1={y} x2={x1} y2={y} stroke={PRI} strokeWidth="2.2" />
      {/* a touch: amber ring, or 'soft' = a thin neutral ring (edges that only meet, no collision) */}
      {touch.map(([i, j, oo, tone], n) => (oo > 0.001 ? <circle key={`t${n}`} cx={X((chMHz(chs[i].ch) + chMHz(chs[j].ch)) / 2)} cy={y} r={tone === 'soft' ? 7 : 8} fill="none" stroke={tone === 'soft' ? PRI : WARN} strokeWidth={tone === 'soft' ? 2 : 2.6} strokeDasharray={tone === 'soft' ? '3 3' : undefined} opacity={oo} /> : null))}
      {nums.map(([c, oo], n) => (oo > 0.001 ? <Txt key={`n${n}`} x={X(chMHz(c))} y={numY} s={19} w={800} o={oo}>{String(c)}</Txt> : null))}
    </g>
  )
}
// three small APs in a triangle (all hear each other)
function ApTriangle({ x, y, d = 26, s = 0.36, o = 1 }) {
  if (o <= 0.001) return null
  const pts = [[x, y - d * 0.8], [x - d, y + d * 0.55], [x + d, y + d * 0.55]]
  return (
    <g opacity={o} data-obj="three aps">
      {pts.map((a, i) => { const b = pts[(i + 1) % 3]; return <line key={`l${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={SEC} strokeWidth="1.8" strokeDasharray="3 5" /> })}
      {pts.map(([px, py], i) => <Dev key={i} type="ap" x={px} y={py} s={s} />)}
    </g>
  )
}
// one plan card: box, title, the triangle of APs, its mini spectrum (+ card 2's mini lane)
function PlanCard({ P, box, title, titleP = 1, o = 1, hi = 0, tag, chs, overlaps, touch, nums, lane, xs = [], children }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = box
  const compact = P || y1 - y0 < 170
  const sp = compact ? { x0: x0 + 110, x1: x1 - 16, y: y0 + 98, h: 44, numY: y0 + 122 } : { x0: x0 + 130, x1: x1 - 16, y: y0 + 146, h: 62, numY: y0 + 170 }
  return (
    <g opacity={o} data-obj="plan card">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 14)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="14" fill={SURF} stroke="var(--border)" strokeWidth="2" />
      <Txt x={x0 + 16} y={y0 + (P ? 27 : 30)} s={19} w={800} anchor="start">{typ(title, titleP)}</Txt>
      {tag}
      <ApTriangle x={x0 + (compact ? 52 : 64)} y={y0 + (compact ? 82 : 112)} d={compact ? 24 : 28} />
      <MiniSpectrum x0={sp.x0} x1={sp.x1} y={sp.y} h={sp.h} chs={chs} overlaps={overlaps} touch={touch} nums={nums} numY={sp.numY} />
      {xs.map(([mhz, oo], i) => (oo > 0.001 ? <XBadge key={i} x={sp.x0 + (mhz - 2400) * ((sp.x1 - sp.x0) / 75)} y={sp.y - sp.h * 0.42} s={0.5} o={oo} /> : null))}
      {lane}
      {children}
    </g>
  )
}
// HexPlan: seven pointy-top hex cells (centre + six neighbours) with channel labels
function HexPlan({ cx, cy, r, o = 1, labelO = [], glow = [], rings = [] }) {
  if (o <= 0.001) return null
  const d = Math.sqrt(3) * r
  const centres = [[cx, cy], ...Array.from({ length: 6 }, (_, k) => [cx + d * Math.cos((k * Math.PI) / 3), cy + d * Math.sin((k * Math.PI) / 3)])]
  const labels = ['1', '6', '11', '6', '11', '6', '11']
  const hex = (x, y) => dOf(Array.from({ length: 6 }, (_, k) => [x + r * Math.cos(((60 * k - 90) * Math.PI) / 180), y + r * Math.sin(((60 * k - 90) * Math.PI) / 180)])) + ' Z'
  return (
    <g opacity={o} data-obj="hex plan">
      {centres.map(([x, y], i) => (
        <g key={i}>
          <path d={hex(x, y)} fill={dflt(glow[i], 0) > 0.001 ? tint(WARN, Math.round(30 * glow[i])) : SURF} stroke={PRI} strokeWidth="2.2" />
          {dflt(rings[i], 0) > 0.001 && dflt(rings[i], 0) < 0.999 && <circle cx={x} cy={y} r={r * mix(0.5, 1.05, rings[i])} fill="none" stroke={PRI} strokeWidth="2.4" opacity={1 - rings[i]} />}
          <Txt x={x} y={y + 9} s={26} w={900} o={dflt(labelO[i], 0)}>{labels[i]}</Txt>
        </g>
      ))}
    </g>
  )
}
// TollRoad: three unlabelled lanes (traffic left → right), each ending at a toll booth whose gate lets one car through at a
// time. gates [0..1 open per lane], boothO; split 0..1 morphs the two lane lines into nine thin ones (ten lanes, one per
// channel number: "a real signal is about four lanes wide")
const THIN = 10
function TollRoad({ G, o = 1, hi = 0, boothO = 0, gates = [], split = 0, children }) {
  if (o <= 0.001) return null
  const { x0, x1, y0, lh, bx } = G
  const H = lh * 3, th = H / THIN
  return (
    <g opacity={o} data-obj="road">
      {glowR(x0, y0, x1 - x0, H, hi, 12)}
      <rect x={x0} y={y0} width={x1 - x0} height={H} rx="10" fill={tint(SEC, 14)} stroke={SEC} strokeWidth="2" />
      {[1, 2].map(i => <line key={i} x1={x0 + 6} y1={y0 + lh * i} x2={x1 - 6} y2={y0 + lh * i} stroke={PRI} strokeWidth="2" strokeDasharray="14 10" opacity={0.75 * (1 - split)} />)}
      {split > 0.001 && Array.from({ length: THIN - 1 }, (_, i) => <line key={`t${i}`} x1={x0 + 6} y1={y0 + th * (i + 1)} x2={x1 - 6} y2={y0 + th * (i + 1)} stroke={PRI} strokeWidth="1.4" strokeDasharray="8 8" opacity={0.6 * split} />)}
      {boothO > 0.001 && [0, 1, 2].map(i => {
        const yt = y0 + lh * i, yb = yt + lh
        const g = clamp(dflt(gates[i], 0))
        // the gate arm pivots at the booth: closed = across the lane, open = folded back along the lane's lower edge
        const L = lh - 26, ang = (Math.PI / 2) * g
        const px = bx, py = yb - 5
        return (
          <g key={i} opacity={boothO} data-obj="toll booth">
            <line x1={px} y1={py} x2={px - L * Math.sin(ang)} y2={py - L * Math.cos(ang)} stroke={WARN} strokeWidth="4" strokeLinecap="round" />
            <rect x={px + 4} y={yb - 13} width="30" height="26" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.2" />
            <rect x={px + 10} y={yb - 8} width="18" height="9" rx="2" fill="none" stroke={PRI} strokeWidth="1.8" />
          </g>
        )
      })}
      {children}
    </g>
  )
}
// a label on an opaque --surface pill, start-anchored (y = baseline)
function OnLabel({ x, y, text, o = 1 }) {
  if (o <= 0.001) return null
  const W = boldW(text) + 12
  return <g opacity={o}><rect x={x - 6} y={y - 17} width={W} height="23" rx="11" fill={SURF} /><Txt x={x} y={y} s={19} w={800} anchor="start">{text}</Txt></g>
}
function Car({ x, y, o = 1, s = 1.6, spark = 0, xEnd }) {
  if (x == null) return null
  if (xEnd != null) o *= clamp((xEnd - x) / 40)
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x - 17 * s} y={y - 10 * s} width={34 * s} height={19 * s} rx="5" fill={tint(SEC, 14)} />
      <StoryGlyph kind="car" x={x} y={y} s={s} />
      {spark > 0.001 && <g opacity={spark}>{[0, 60, 120, 180, 240, 300].map(a => <line key={a} x1={x + 6 * Math.cos((a * Math.PI) / 180)} y1={y + 6 * Math.sin((a * Math.PI) / 180)} x2={x + 16 * Math.cos((a * Math.PI) / 180)} y2={y + 16 * Math.sin((a * Math.PI) / 180)} stroke={WARN} strokeWidth="3" strokeLinecap="round" />)}</g>}
    </g>
  )
}
// position along waypoints [[t, x]] (piecewise linear, eased)
const along = (pts, s) => {
  if (!(s >= pts[0][0])) return null
  for (let i = 1; i < pts.length; i++) if (s <= pts[i][0]) { const [t0, x0] = pts[i - 1], [t1, x1] = pts[i]; return mix(x0, x1, easeInOut(clamp((s - t0) / (t1 - t0 || 1)))) }
  return pts[pts.length - 1][1]
}
function intGeo(P) {
  return P
    ? {
      specY: 250, specH: 80, slots: [[40, 100], [40, 128]], verdict: [[40, 566], [40, 566]], alike: [256, 84, 134],
      ap: [[150, 336], [390, 336]], cell: [150, 56], q: [270, 300],
      cards: [[24, 250, 516, 390], [24, 410, 516, 550]], card3: [24, 104, 516, 236], qBetween: [270, 400], hear: [270, 400],
      hex: [270, 300, 56], hexUp: [216, 46], icons: [[100, 400], [270, 400], [420, 400]], strip: 576,
      road: { x0: 24, x1: 516, y0: 172, lh: 90, bx: 432 }, breaks: [270, 156], tags: [[40, 486], [40, 520], [40, 554]], five: 44,
      sig: [170, 470], drift: 300,
    }
    : {
      specY: 210, specH: 110, slots: [[600, 100], [600, 160]], verdict: [[620, 124], [620, 184]], alike: [586, 84, 172],
      ap: [[300, 330], [660, 330]], cell: [200, 62], q: [480, 330],
      cards: [[60, 300, 460, 500], [500, 300, 900, 500]], card3: [340, 120, 620, 260], qBetween: [480, 400], hear: [480, 284],
      hex: [480, 300, 70], hexUp: [206, 48], icons: [[280, 380], [480, 380], [690, 380]], strip: 452,
      road: { x0: 80, x1: 880, y0: 180, lh: 80, bx: 790 }, breaks: [480, 164], tags: [[80, 452], [80, 480], [80, 508]], five: 160,
      sig: [300, 640], drift: 520,
    }
}
function ChanInterfere({ A, P }) {
  const t = A.t, R = A.reduced, b = A.b
  const G = intGeo(P)
  const [a1, a2] = G.ap
  // dims on «question», then leaves completely as the plan cards come in («three»), so nothing peeks out around them
  const dimQ = A.on('rule5') ? 0 : mix(1, 0.3, A.p('question3', 0.4)) * fo(A, 'three3', 0.4)
  const gone = fo(A, 'rule5', 0.4)
  const stageO = dimQ * gone
  const slotsO = (P ? fo(A, 'question3', 0.4) : mix(1, 0.3, A.p('question3', 0.4)) * fo(A, 'best4', 0.3)) * gone
  // channels on the two APs
  const coO = fi(A, 'same0', 0.3) * fo(A, 'second2', 0.3)
  const adjO = fi(A, 'three2', 0.3)
  const chText = i => (A.on('three2') ? (i ? 'ch 3' : 'ch 1') : 'ch 6')
  const chO = A.on('three2') ? adjO : coO
  // «one»: the dashed "= one AP" box. Desktop: it ends between the icons and the names (the APs sit 10 higher than their
  // labels for that); phone: it encloses the names and the channel pills. The radio arcs step out while it is up.
  const oneO = fi(A, 'one1b', 0.35) * fo(A, 'second2', 0.3)
  const lab0 = i => apGeo({ P, x: G.ap[i][0], y: G.ap[i][1] + (P ? 0 : 10) })
  const overlapGlow = pk(A, 'wrong0', 1.4) + pk(A, 'nearby0', 1.2)
  // the slots
  const slot1 = seqText(A, [['kinds0', '1 · ?'], ['cochannel0', '1 · co-channel']])
  const slot2 = seqText(A, [['kinds0', '2 · ?'], ['adjacent2', '2 · adjacent-channel']])
  // ---- the airtime lanes (scene clock; frozen on «half»)
  const now = sceneT(A, D_INT)
  const at = key => cueT(A, D_INT, AT_INT, key)
  const Tf = at('half1')
  const E = T => (Tf != null && T > Tf ? Tf : T)
  const blocks = []
  const tTurn = at('turn1')
  const oldO = fo(A, 'second2', 0.4)
  if (tTurn != null && b <= 2) {
    for (let k = 0; k < 6; k++) {
      const T = tTurn + k * 1.3
      if (Tf != null && T > Tf) break
      const ag = E(now) - E(T)
      if (ag >= 0) blocks.push({ lane: k % 2, age: ag, dur: 1.1, o: oldO })
    }
  }
  if (b >= 2) {
    const ag = T0 => (T0 == null ? -1 : now - T0)
    const tTu = at('tuned2'), tW = at('wait2b'), tR = at('resend2')
    blocks.push({ lane: 0, text: 'AP 1', age: ag(tTu), dur: 1.6 })
    blocks.push({ lane: 1, text: 'noise', age: ag(tTu), dur: 1.6, dashed: true, warn: 1, o: A.on('wait2') || b > 2 ? (b === 2 ? fi(A, 'wait2', 0.3) : 1) : 0 })
    const f = b === 2 ? fi(A, 'collide2', 0.2) : 1
    blocks.push({ lane: 0, age: ag(tW), dur: 1.4, fault: A.on('collide2') || b > 2 ? f : 0, text: 'AP 1' })
    blocks.push({ lane: 1, age: ag(tW), dur: 1.4, fault: A.on('collide2') || b > 2 ? f : 0, text: 'AP 2' })
    blocks.push({ lane: 0, age: ag(tR), dur: 1.4, text: 'resend' })
    blocks.push({ lane: 1, age: ag(tR), dur: 1.4, text: 'resend' })
  }
  const laneTitle = seqText(A, [['#0', 'airtime'], ['air1', 'one channel\'s airtime'], ['second2', 'airtime']])
  // ---- plan cards (b3–b4)
  const cardsO = fi(A, 'three3', 0.4) * fo(A, 'rule5', 0.4)
  const qO = fi(A, 'worse3', 0.3) * fo(A, 'worse4', 0.3)
  const praise = pk(A, 'reasoned4', 1.4)
  const card3In = run(A, 'best4', 0.6)
  const lane2 = (() => {
    // card 2's mini lane: three APs take turns (on «turns»)
    const s = A.since('turns4')
    const [x0, y0, x1] = P ? [262, cardsBox(P, 1)[1] + 12, 500] : [cardsBox(P, 1)[0] + 130, cardsBox(P, 1)[1] + 178, cardsBox(P, 1)[2] - 16]
    const h = P ? 20 : 18
    const show = fi(A, 'turns4', 0.3)
    if (show <= 0.001) return null
    const w = (x1 - x0) / 3
    const k = Number.isFinite(s) ? clamp(s / 1.8) : 1
    return (
      <g opacity={show} data-obj="mini lane">
        <rect x={x0} y={y0} width={x1 - x0} height={h} rx="4" fill="var(--background)" stroke={SEC} strokeWidth="1.6" />
        {[0, 1, 2].map(i => (k * 3 > i ? <rect key={i} x={x0 + 2 + i * w} y={y0 + 2} width={Math.max(0, w - 4)} height={h - 4} rx="3" fill={tint(PRI, 30)} stroke={PRI} strokeWidth="1.6" opacity={clamp(k * 3 - i)} /> : null))}
      </g>
    )
  })()
  // ---- hex plan and Lab 32's three APs (b5)
  // on «lab» the honeycomb shrinks into the empty band above the AP row and stays there, dimmed
  const hexUp = run(A, 'lab5', 0.6)
  const hexO = fi(A, 'rule5', 0.4, 0.3) * mix(1, 0.4, hexUp) * fo(A, 'picture6', 0.4)
  const labO = fi(A, 'lab5', 0.35, 0.5) * fo(A, 'picture6', 0.4)
  // ---- the road (b6): toll booths, two cars taking turns, a car drifting across a lane line; then the thin lanes
  // the empty road crossfades with the Lab 32 picture («picture»), so the frame is never bare; it glows on «road»
  const roadO = fi(A, 'picture6', 0.4, 0.15)
  const RG = G.road
  const laneY = i => RG.y0 + RG.lh * i + RG.lh / 2
  const bx = RG.bx
  const stopX = bx - 46
  const sinceK = key => A.since(key)
  const sT = sinceK('turns6')
  const onTurns = Number.isFinite(sT) && sT >= 0
  // lane A: car 1 queues at its booth on «car», car 2 behind it; on «turns» the gate lets them through one at a time
  const carA1 = onTurns ? along([[0.4, stopX], [1.8, RG.x1 + 40]], sT) ?? stopX : along([[0, RG.x0 + 40], [1.4, stopX]], sinceK('car6'))
  const carA2 = onTurns ? along([[1.6, stopX - 84], [2.4, stopX], [3.0, stopX], [4.4, RG.x1 + 40]], sT) ?? stopX - 84 : along([[0.8, RG.x0 + 40], [2.2, stopX - 84]], sinceK('car6'))
  const gateA = onTurns ? clamp(sT / 0.4) * (1 - clamp((sT - 1.8) / 0.3)) + clamp((sT - 2.6) / 0.4) * (1 - clamp((sT - 4.4) / 0.3)) : 0
  // «drifting»: one car in lane B, one in lane C, and a third that drifts onto the B/C line and stops between them
  const sD = sinceK('straddling6')
  const lineY = RG.y0 + RG.lh * 2
  const carsOut = fo(A, 'breaks6', 0.4)
  const carB = along([[0, RG.x0 + 40], [1.6, G.drift - 30]], sD)
  const carC = along([[0.2, RG.x0 + 40], [1.8, G.drift + 30]], sD)
  const carDx = along([[0.6, RG.x0 + 40], [2.6, G.drift]], sD)
  const carDy = carDx == null ? null : mix(laneY(1), lineY, clamp((carDx - (RG.x0 + 40)) / Math.max(1, G.drift - 120 - RG.x0)))
  const scrape = A.on('scrape6') ? (pk(A, 'scrape6', 1.2) > 0 ? 0.6 + 0.4 * pk(A, 'scrape6', 1.2) : 0.6) : 0
  // the thin lanes (one per channel number) on «four»; the signal grows from one lane to four on «four» → «wide»
  const split = A.p('waits6', 0.5)
  const th = (RG.lh * 3) / THIN
  const sigGrow = A.on('waits6') ? mix(1, 4, A.p('waits6', 1.1, 0.2, easeInOut)) : 0
  const spill = fi(A, 'leak6', 0.5)
  const roadTags = [['turns6', 'same lane = co-channel: take turns'], ['scrape6', 'across the line = overlapping'], ['waits6', 'a real signal ≈ 4 lanes wide']]
  return (
    <g>
      {/* ---- b0–b2: the compact spectrum, the two APs, the slots, the lanes */}
      <g opacity={stageO}>
        <Spectrum P={P} y={G.specY} h={G.specH} o={fo(A, 'question3', 0.4)}
          arches={[
            { id: 's6a', ch: 6, p: A.p('same0', 0.6), o: coO },
            { id: 's6b', ch: 6, p: A.p('same0', 0.6, 0.2), dashed: true, o: coO },
            { id: 'c1', ch: 1, p: A.p('three2', 0.6), hi: pk(A, 'tuned2', 1.2) },
            { id: 'c3', ch: 3, p: A.p('three2', 0.6, 0.2), dashed: true },
          ]}
          overlaps={[{ a: 'c1', b: 'c3', o: fi(A, 'three2', 0.4, 0.6) }]} />
        {/* the two cells' overlap glows */}
        {overlapGlow > 0.001 && (
          <g>
            <defs><clipPath id={`ov${P ? 'p' : 'd'}`}><ellipse cx={a1[0]} cy={a1[1]} rx={G.cell[0]} ry={G.cell[1]} /></clipPath></defs>
            <ellipse cx={a2[0]} cy={a2[1]} rx={G.cell[0]} ry={G.cell[1]} fill={WARN} opacity={0.4 * clamp(overlapGlow)} clipPath={`url(#ov${P ? 'p' : 'd'})`} />
          </g>
        )}
        {[a1, a2].map(([x, y], i) => (
          <ApCell key={i} P={P} x={x} y={y} t={t} reduced={R} name={`AP ${i + 1}`} nameAt={lab0(i).name} arcs={(1 - oneO) * (P ? fo(A, 'noise2', 0.3) : 1)}
            hi={pk(A, 'nearby0', 1.2) + (i === 0 ? pk(A, 'hears1', 1, 0) : pk(A, 'hears1', 1, 0.8))}
            cell={{ rx: G.cell[0], ry: G.cell[1], hi: pk(A, 'nearby0', 1.2) }}
            ch={{ text: chText(i), at: lab0(i).ch, o: chO, hi: i === 0 ? pk(A, 'tuned2', 1.2) : 0 }} />
        ))}
        {/* hearing ring: AP 1 → AP 2 → back */}
        {(() => {
          const s = A.since('hears1')
          if (!(Number.isFinite(s) && s >= 0 && s <= 1.8)) return null
          const u = s / 1.8
          const xx = u < 0.5 ? mix(a1[0], a2[0], u * 2) : mix(a2[0], a1[0], u * 2 - 1)
          return <circle cx={xx} cy={a1[1]} r={P ? 20 : 26} fill="none" stroke={PRI} strokeWidth="2.6" opacity={0.85} />
        })()}
        {/* = one AP */}
        {(() => {
          if (oneO <= 0.001) return null
          const pad = P ? 44 : 46
          return (
            <g opacity={oneO} data-obj="one ap">
              <rect x={a1[0] - pad} y={a1[1] - (P ? 30 : 31)} width={a2[0] - a1[0] + 2 * pad} height={P ? 108 : 60} rx="14" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="8 6" />
              <Chip x={(a1[0] + a2[0]) / 2} y={a1[1] + 7} anchor="middle" text="= one AP" />
            </g>
          )
        })()}
        {/* decode? / noise, not a neighbor */}
        {(() => {
          const sq = seqText(A, [['decode2', '?'], ['noise2', 'noise, not a neighbor']])
          const o = fi(A, 'decode2', 0.3) * fo(A, 'question3', 0.3)
          if (o <= 0.001) return null
          return sq.full === '?' ? <QPill x={G.q[0]} y={G.q[1]} o={o} s={popK(A, 'decode2')} /> : <Chip x={G.q[0]} y={G.q[1] + 7} anchor="middle" text={sq.full} p={sq.text.length / sq.full.length} tone="warn" />
        })()}
        <AirtimeLane P={P} layout="two" laneLabels={['AP 1', 'AP 2']} blocks={blocks}
          title={P ? { text: laneTitle.full || 'airtime', p: laneTitle.full ? laneTitle.text.length / laneTitle.full.length : 1 } : undefined}
          bracket={P ? undefined : { o: fi(A, 'air1', 0.3) * fo(A, 'second2', 0.3), text: 'one channel\'s airtime', y: 419, ty: 411 }}
          note={{ text: '≈ ½ each', o: fi(A, 'half1', 0.3) * fo(A, 'second2', 0.3), at: P ? [500, 452, 'end'] : [188, 474, 'end'] }} />
      </g>
      {/* the slots (right column desktop / top-left phone) */}
      <g opacity={slotsO}>
        <Line x={G.slots[0][0]} y={G.slots[0][1]} text={slot1.text} w={800} hi={pk(A, 'cochannel0', 1)} />
        <Line x={G.slots[1][0]} y={G.slots[1][1]} text={slot2.text} w={800} hi={pk(A, 'adjacent2', 1)} />
        <Line x={G.verdict[0][0]} y={G.verdict[0][1]} text="✓ slower, but works" o={fi(A, 'works1', 0.3) * (P ? fo(A, 'second2', 0.3) : 1)} p={tp(A, 'works1', '✓ slower, but works')} />
        <Line x={G.verdict[1][0]} y={G.verdict[1][1]} text="✕ collisions + resends" o={fi(A, 'collide2', 0.3)} />
        {(() => {
          const o = fi(A, 'mix0', 0.3)
          if (o <= 0.001) return null
          const [xb, y0, y1] = G.alike
          return (
            <g opacity={o} data-obj="look-alikes">
              <path d={P ? `M ${xb - 8} ${y0} L ${xb} ${y0} L ${xb} ${y1} L ${xb - 8} ${y1}` : `M ${xb + 8} ${y0} L ${xb} ${y0} L ${xb} ${y1} L ${xb + 8} ${y1}`} fill="none" stroke={PRI} strokeWidth="2.2" />
              <Line x={P ? xb + 10 : xb - 10} y={(y0 + y1) / 2 + 7} anchor={P ? 'start' : 'end'} text="look-alikes" p={tp(A, 'mix0', 'look-alikes')} />
            </g>
          )
        })()}
      </g>
      {/* ---- b3–b4: the plan cards */}
      {cardsO > 0.001 && (
        <g opacity={cardsO}>
          <PlanCard P={P} box={G.cards[0]} title="Plan 1: 1 · 3 · 5" titleP={tp(A, 'plan3', 'Plan 1: 1 · 3 · 5')} o={fi(A, 'three3', 0.35)} hi={praise}
            tag={<Chip x={G.cards[0][2] - 16} y={G.cards[0][1] + (P ? 28 : 31)} anchor="end" text="worse" tone="warn" o={fi(A, 'worse4', 0.3)} />}
            chs={[1, 3, 5].map((c, i) => ({ ch: c, p: A.p('plan3', 0.5, i * 0.2), dashed: i > 0 }))}
            overlaps={[[0, 1, fi(A, 'three4', 0.3)], [1, 2, fi(A, 'five4', 0.3)]]} touch={[[0, 2, fi(A, 'edges4', 0.3), 'soft']]}
            nums={[1, 3, 5].map((c, i) => [c, A.p('plan3', 0.3, i * 0.2)])}
            xs={[[2417, fi(A, 'colliding4', 0.3)], [2427, fi(A, 'colliding4', 0.3, 0.3)]]} />
          <PlanCard P={P} box={G.cards[1]} title="Plan 2: 6 · 6 · 6" titleP={tp(A, 'plan3b', 'Plan 2: 6 · 6 · 6')} o={fi(A, 'plan3b', 0.35)} hi={praise}
            tag={<Line x={P ? 500 : G.cards[1][2] - 16} y={P ? G.cards[1][3] - 10 : G.cards[1][1] + 30} anchor="end" text="slow, clean" o={fi(A, 'clean4', 0.3)} p={tp(A, 'clean4', 'slow, clean')} />}
            chs={[0, 1, 2].map(i => ({ ch: 6, p: A.p('plan3b', 0.5, i * 0.2), dashed: i > 0 }))}
            nums={[[6, A.p('plan3b', 0.3)]]} lane={lane2} />
          <QPill x={G.qBetween[0]} y={G.qBetween[1]} o={qO} s={popK(A, 'worse3')} />
          {(() => {
            const o = fi(A, 'dec4b', 0.3) * fo(A, 'best4', 0.3)
            if (o <= 0.001) return null
            const text = 'hear? decode?'
            return (
              <g opacity={o}>
                <Chip x={G.hear[0]} y={G.hear[1] + 7} anchor="middle" text={A.on('think4') ? `${text} ✓` : text} hi={pk(A, 'think4', 1)} />
              </g>
            )
          })()}
          {card3In > 0.001 && (
            <g opacity={card3In} transform={`translate(0 ${(1 - card3In) * -30})`}>
              <PlanCard P={P} box={G.card3} title="Plan 3: 1 · 6 · 11"
                tag={<Check x={G.card3[2] - 30} y={G.card3[1] + (P ? 20 : 24)} s={0.7} o={fi(A, 'e4', 0.3, 0.6)} />}
                chs={[1, 6, 11].map((c, i) => ({ ch: c, p: A.p('e4', 0.4, i * 0.2, backOut) }))}
                nums={[1, 6, 11].map((c, i) => [c, A.p('e4', 0.3, i * 0.2)])} />
            </g>
          )}
        </g>
      )}
      {/* ---- b5: the hex pattern, then Lab 32's three APs */}
      <HexPlan cx={G.hex[0]} cy={mix(G.hex[1], G.hexUp[0], hexUp)} r={mix(G.hex[2], G.hexUp[1], hexUp)} o={hexO}
        labelO={[0, 1, 2, 3, 4, 5, 6].map(i => A.p('pattern5', 0.25, i * 0.18))}
        glow={[pk(A, 'neighbors5', 1.2), 0, 0, 0, 0, 0, 0]}
        rings={[0, 1, 2, 3, 4, 5, 6].map(i => (i ? moving(A.p('neighbors5', 0.6, 0.6 + (i - 1) * 0.15)) : 0))} />
      <g opacity={labO}>
        {/* the three APs: outlines from «lab» (so the frame isn't empty after the hexes leave), each named on its word, and
            each channel SET on its spoken number («one» / «six» / «eleven»): "ch ?" → the number, with a pop */}
        {['ExamAP', 'WaitingAP', 'AnnexAP'].map((nm, i) => {
          const key = ['examap5', 'waitingap5', 'paper5'][i]
          const setKey = ['set15', 'set65', 'e5'][i]
          const named = fi(A, key, 0.35)
          const o = Math.max(0.3 * fi(A, 'lab5', 0.4, 0.3), named)
          if (o <= 0.001) return null
          const [x, y] = G.icons[i]
          const set = A.on(setKey)
          const chT = set ? ['1', '6', '11'][i] : '?'
          const pop = pk(A, setKey, 0.8)
          const chLabel = i === 2 ? (set ? 'ch 11 · plan' : 'ch ? · plan') : `ch ${chT}`
          return (
            <g key={nm} opacity={o}>
              <Dev type="ap" x={x} y={y} s={P ? 0.7 : 0.85} ghost={i === 2 ? 1 : 0} hi={pop} />
              {P
                ? <>
                  <Line x={x} y={y + 42} anchor="middle" text={nm} w={800} o={named} />
                  <Line x={x} y={y + 66} anchor="middle" text={chLabel} hi={pop} o={named} />
                </>
                : <Line x={x} y={428} anchor="middle" text={i === 2 ? `AnnexAP · ${set ? '11' : '?'} (plan)` : `${nm} · ${chT}`} w={800} hi={pop} o={named} />}
              {named > 0.001 && burst(A, setKey, x + (P ? 30 : 34), y - (P ? 24 : 28), 18)}
            </g>
          )
        })}
        <LabStrip P={P} y={G.strip} lab={32} text="steps 2 + 4 · 1, 6, 11" p={tp(A, 'lab5', 'Lab 32 · steps 2 + 4 · 1, 6, 11')} sub="AnnexAP: planned on paper only" subP={tp(A, 'paper5', 'AnnexAP: planned on paper only')} />
      </g>
      {/* ---- b6: the toll road */}
      {roadO > 0.001 && (
        <g opacity={roadO}>
          <TollRoad G={RG} hi={pk(A, 'road6', 1.4)} boothO={fi(A, 'bridge6', 0.4) * carsOut} gates={[gateA, 0, 0]} split={split}>
            <g opacity={carsOut}>
              <Car x={carA2} y={laneY(0)} xEnd={RG.x1} s={2} />
              <Car x={carA1} y={laneY(0)} xEnd={RG.x1} s={2} />
              <Car x={carB} y={laneY(1)} s={2} />
              <Car x={carC} y={laneY(2)} s={2} />
              <Car x={carDx} y={carDy} s={2} />
              {/* scrapes on both sides of the drifting car */}
              {scrape > 0.001 && carDx != null && [-1, 1].map(sg => (
                <g key={sg} opacity={scrape} data-obj="scrape">
                  <circle cx={carDx + sg * 16} cy={carDy + sg * 19} r="13" fill={WARN} opacity="0.3" />
                  {[-40, -15, 15, 40].map(a => <line key={a} x1={carDx + sg * 16 + 4 * Math.sin((a * Math.PI) / 180)} y1={carDy + sg * 19} x2={carDx + sg * 16 + 16 * Math.sin((a * Math.PI) / 180)} y2={carDy + sg * (19 + 9 * Math.cos((a * Math.PI) / 180))} stroke={WARN} strokeWidth="2.6" strokeLinecap="round" />)}
                </g>
              ))}
            </g>
            {/* where the picture breaks: a real signal is about four lanes wide and spills into its neighbours */}
            {sigGrow > 0.001 && (() => {
              const [sx0, sx1] = G.sig
              const cy = RG.y0 + th * 2.5, hh = (th * sigGrow) / 2
              const lane0 = RG.y0 + th * 2, lane1 = lane0 + th
              return (
                <g data-obj="signal">
                  <rect x={sx0} y={cy - hh} width={sx1 - sx0} height={2 * hh} rx="10" fill={tint(PRI, 10)} stroke={PRI} strokeWidth="2.6" />
                  {/* «spills»: the parts outside its own lane, in the lanes beside it */}
                  {spill > 0.001 && <g opacity={spill}>
                    <rect x={sx0 + 2} y={cy - hh + 2} width={sx1 - sx0 - 4} height={Math.max(0, lane0 - (cy - hh) - 2)} rx="8" fill={WARN} opacity="0.35" />
                    <rect x={sx0 + 2} y={lane1} width={sx1 - sx0 - 4} height={Math.max(0, cy + hh - lane1 - 2)} rx="8" fill={WARN} opacity="0.35" />
                  </g>}
                  {/* the car itself, four lanes tall */}
                  <g opacity={clamp((sigGrow - 1) / 3)}><StoryGlyph kind="car" x={sx1 - 17 * ((th * 2.6) / 19) - 16} y={cy + 2} s={(th * 2.6) / 19} /></g>
                  <OnLabel x={sx0 + 14} y={cy + 7} text="ch 1 signal" o={fi(A, 'frame6', 0.3, 0.6)} />
                </g>
              )
            })()}
            {(() => {
              const o = fi(A, 'five6', 0.35)
              if (o <= 0.001) return null
              const [sx0, sx1] = G.sig
              const c1 = RG.y0 + th * 2.5, c2 = RG.y0 + th * 7.5
              const xb = G.five
              return (
                <g opacity={o}>
                  <rect x={sx0} y={c2 - 2 * th} width={sx1 - sx0} height={4 * th} rx="10" fill={tint(PRI, 6)} stroke={PRI} strokeWidth="2.4" strokeDasharray="8 6" />
                  <OnLabel x={sx0 + 14} y={c2 + 7} text="ch 6 signal" />
                  <Check x={sx1 + 22} y={(c1 + c2) / 2} s={0.55} />
                  <path d={`M ${xb + 8} ${c1} L ${xb} ${c1} L ${xb} ${c2} L ${xb + 8} ${c2}`} fill="none" stroke={PRI} strokeWidth="2.6" />
                  <Chip x={xb + 14} y={(c1 + c2) / 2 + 7} text="5 apart" />
                </g>
              )
            })()}
          </TollRoad>
          <Chip x={G.breaks[0]} y={G.breaks[1]} anchor="middle" text="where it breaks" tone="warn" o={fi(A, 'breaks6', 0.3)} p={tp(A, 'breaks6', 'where it breaks')} />
          {roadTags.map(([key, text], i) => <Line key={key} x={G.tags[i][0]} y={G.tags[i][1]} text={text} o={fi(A, key, 0.3, i === 2 ? 0 : 0.8)} p={tp(A, key, text, i === 2 ? 0 : 0.8)} />)}
        </g>
      )}
      <Decisions P={P} teaching={1} fill={[1]} />
    </g>
  )
}
const cardsBox = (P, i) => intGeo(P).cards[i]

registerAnims({
  'north-open': NorthOpen,
  'air-share': AirShare,
  'bands-three': BandsThree,
  'band-steer': BandSteer,
  'chan-math': ChanMath,
  'chan-interfere': ChanInterfere,
})

