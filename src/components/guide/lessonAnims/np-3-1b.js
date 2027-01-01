'use client'
// Chapter 3.1 Part 1 scenes, file b: layers, commands, record, license, flaw, ipam, ddi (7).
// Source of truth: docs/video-plans/network-plus-3-1.md (APPROVED v2), the scenes' said → shown tables and Phone lines, plus
// its shared sections. Cue keys come from ch-3-1-lesson.js. Shared drawings: np-3-1.js (positions always from its geometry).
// Scene components (registered at the bottom): layer-three-views, ask-switches, asset-record, license-support, flaw-search,
// ipam-duplicate, ddi-tool.
// Colours: red only for the two devices on one address and the laptop with no lease; amber = a what-if, a trap, "changed";
// neutral ✕ = ruled out by design; ✓ = --success. Serial, contract and dates nobody has given are gray bars (▮).
// Never scale text: labels ≥ 20 desktop / ≥ 19 phone units.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Dev, Hull, L3Badge, Lt, SiteBox, StoryGlyph, lerpPt, partialPts, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { Laptop, textW } from '@/components/guide/lessonAnims/np-1-8'
import { OkDot, PersonGlyph } from '@/components/guide/lessonAnims/np-2-3e'
import { RackArt, ShopGlyph } from '@/components/guide/lessonAnims/np-2-4'
import { Binder, BinderTracker, ConfigCard, DocIcon, DocSheet, NightBoard, SmallNet, docGeo, nightGeo, smallGeo } from '@/components/guide/lessonAnims/np-3-1'

const { Txt, Burst, XBadge, Arrow, Firewall, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', OK = 'var(--success)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', PURPLE = 'var(--purple-text)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)'
const lin = x => x
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.03
const fsOf = P => (P ? 19 : 20)
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const clock = (t, reduced) => (reduced || !Number.isFinite(t) ? 0 : t)
const secs = s => (Number.isFinite(s) && s > 0 ? s : 0) // a since() that is safe in arithmetic
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const bumpK = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => bumpK(A.since(key) - delay, dur)
// a glow that comes up at once, holds, and leaves: `hold` seconds in all
const glow = (A, key, hold = 1.8, delay = 0) => { const s = A.since(key) - delay; return Number.isFinite(s) && s >= 0 && s <= hold ? clamp(s / 0.2) * clamp((hold - s) / 0.35) : 0 }
// typing progress: 16 characters or fewer appear complete on their cue; a longer label types in at most 0.7 s
const tp = (A, key, text, delay = 0) => {
  const n = String(text || '').length
  if (n <= 16) return A.p(key, 0.01, delay) > 0 ? 1 : 0
  return A.p(key, n <= 30 ? Math.min(0.5, n / 48) : 0.7, delay, lin)
}
const fi = (A, key, dur = 0.35, delay = 0) => A.p(key, dur, delay)
const fo = (A, key, dur = 0.35, delay = 0) => 1 - A.p(key, dur, delay)
const io = (A, inKey, outKey, d = 0.35) => A.p(inKey, d) * (outKey ? 1 - A.p(outKey, d) : 1)
const pop = (A, key, delay = 0) => A.p(key, 0.3, delay, backOut)

const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const q = clamp(k), e = pad + 0.02 * Math.min(w, 200) * q
  return (
    <g opacity={q}>
      <rect x={x - e} y={y - e} width={w + 2 * e} height={h + 2 * e} rx={rx + pad} fill={c} opacity="0.2" />
      <rect x={x - e} y={y - e} width={w + 2 * e} height={h + 2 * e} rx={rx + pad} fill="none" stroke={c} strokeWidth="2" opacity="0.85" />
    </g>
  )
}
// A label on an opaque pill (y = its BASELINE): tone warn | ok | fault; dash = a slot or a what-if
function Tag({ x, y, text, s = 19, w = 700, anchor = 'middle', o = 1, p = 1, hi = 0, tone, dash, mono, pad = 8, fw, hiC = WARN }) {
  if (!(o > 0.001) || !text) return null
  const W = fw || (mono ? String(text).length * s * 0.6 : boldW(text, s)) + 2 * pad
  const x0 = anchor === 'end' ? x - W + pad : anchor === 'middle' ? x - W / 2 : x - pad
  const c = tone === 'warn' ? WARN : tone === 'ok' ? OK : tone === 'fault' ? FAULT : SEC
  const cy = y - s * 0.34, h = s + 9
  return (
    <g opacity={clamp(o)} data-obj="tag">
      {glowR(x0, cy - h / 2, W, h, hi, 7, hiC, 3)}
      <rect x={x0} y={cy - h / 2} width={W} height={h} rx="7" fill={tone === 'warn' ? tint(WARN, 14) : tone === 'fault' ? tint(FAULT, 14) : SURF} stroke={c} strokeWidth="1.9" strokeDasharray={dash ? '6 5' : undefined} />
      <Txt x={anchor === 'middle' ? x0 + W / 2 : x0 + pad} y={y} s={s} w={w} anchor={anchor === 'middle' ? 'middle' : 'start'} mono={mono} fill={tone === 'fault' ? FAULT_TEXT : PRI}>{typ(text, p)}</Txt>
    </g>
  )
}
// a "?" (or "!") in a ring; tone: amber by default, fault = red
function Mark({ x, y, ch = '?', o = 1, s = 1, tone = WARN }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="mark">
      <circle r="15" fill={SURF} stroke={tone} strokeWidth="2.6" />
      <Txt x={0} y={7} s={20} w={900}>{ch}</Txt>
    </g>
  )
}
function Dot({ x, y, o = 1, tone = PRI, r = 7 }) {
  if (!(o > 0.001)) return null
  return <g opacity={clamp(o)} data-obj="packet"><circle cx={x} cy={y} r={r + 6} fill={tone} opacity="0.22" /><circle cx={x} cy={y} r={r} fill={tone} stroke={BG} strokeWidth="2" /></g>
}
const Wire = ({ pts, o = 1, p = 1, w = 3, c = SEC, dash, hi = 0, hiC = WARN }) => (o > 0.001 && p > 0.001 ? (
  <g opacity={clamp(o)} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {hi > 0.001 && <path d={dOf(partialPts(pts, p))} stroke={hiC} strokeWidth={w + 10} opacity={0.32 * clamp(hi)} />}
    <path d={dOf(partialPts(pts, p))} stroke={c} strokeWidth={w} strokeDasharray={dash ? '7 6' : undefined} />
  </g>
) : null)
// the tracker of every scene here; on phones its pill holds the lane for 2.5 s after `show`
function Track({ A, P, teaching, done, fillKey, showKey, o = 1, laneO = 1 }) {
  const f = fillKey ? A.p(fillKey, 0.5, 0, lin) : 0
  const pill = Math.max(showKey ? glow(A, showKey, 2.5) : 0, fillKey ? glow(A, fillKey, 2.8) : 0)
  return <BinderTracker P={P} teaching={teaching} fill={Array.from({ length: 6 }, (_, i) => (i < done ? 1 : i === teaching ? f : 0))} pulse={Array.from({ length: 6 }, (_, i) => (fillKey && i === teaching ? glow(A, fillKey, 1.4) : 0))} pPillO={pill} laneO={laneO} o={o} />
}

// a small lab pointer: "Lab 38" with the strip's monitor
function LabPill({ x, y, o = 1, hi = 0, text = 'Lab 38' }) {
  if (!(o > 0.001)) return null
  const W = boldW(text, 19) + 48, x0 = x - W / 2
  return (
    <g opacity={clamp(o)} data-obj="lab pill">
      {glowR(x0, y - 15, W, 30, hi, 9, WARN, 3)}
      <rect x={x0} y={y - 15} width={W} height="30" rx="9" fill={tint('var(--accent-purple)', 12)} stroke={PURPLE} strokeWidth="2" />
      <g fill="none" stroke={PURPLE} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><rect x={x0 + 11} y={y - 8} width="19" height="12" rx="2.5" /><path d={`M ${x0 + 16} ${y + 8} h 9 M ${x0 + 20.5} ${y + 4} v 4`} /></g>
      <Txt x={x0 + 38} y={y + 7} s={19} w={800} anchor="start">{text}</Txt>
    </g>
  )
}
// Floor2PC's own line in the layer 2 dress: the desk phone sits BETWEEN the switch and the PC, which plugs into the phone
function PhoneLeg({ P, x, o = 1, tagO = 1, tagHi = 0, extraP = 1, phoneO = 1, phoneHi = 0 }) {
  if (!(o > 0.001)) return null
  const ty = P ? 294 : 264, py = P ? 329 : 307, W = mix(boldW('VLAN 10', 19), boldW('VLAN 10 + 50', 19), clamp(extraP)) + 16
  return (
    <g opacity={clamp(o)}>
      <g opacity={clamp(tagO)} data-obj="tag">
        {glowR(x - W / 2, ty - 21, W, 28, tagHi, 7, WARN, 3)}
        <rect x={x - W / 2} y={ty - 21} width={W} height="28" rx="7" fill={SURF} stroke={SEC} strokeWidth="1.9" />
        <Txt x={x - W / 2 + 8} y={ty} s={19} w={800} anchor="start">{`VLAN 10${extraP > 0.5 ? ' + 50' : ''}`}</Txt>
      </g>
      {phoneO > 0.001 && (
        <g opacity={clamp(phoneO)} data-obj="desk phone">
          {glowR(x - 27, py - 19, 54, 38, phoneHi, 8, WARN, 3)}
          <rect x={x - 27} y={py - 19} width="54" height="38" rx="8" fill={BG} stroke={PRI} strokeWidth="2.2" />
          <g transform={`translate(${x} ${py})`}><Glyph kind="deskphone" c={PRI} /></g>
          <Txt x={x + 36} y={py + 7} s={19} w={700} anchor="start">phone</Txt>
        </g>
      )}
    </g>
  )
}
// a what-if of its own, off the real network: two links between two switches, bundled, or one of them blocked
function SecondCable({ P, t, reduced, o = 1, ring = 0, root = 0, block = 0, blockHi = 0, loop = 0, loopO = 0 }) {
  if (!(o > 0.001)) return null
  const B = P ? [28, 446, 512, 524] : [584, 430, 920, 514]
  const ax = P ? 166 : 668, bx = P ? 366 : 788, y = P ? 500 : 489, hw = 23, d = 8
  const up = y - d, lo = y + d, x0 = ax + hw, x1 = bx - hw
  const dot = pointAlong([[x0, lo], [x1, lo], [x1, up], [x0, up], [x0, lo]], loop)
  return (
    <g opacity={clamp(o)} data-obj="what if">
      <rect x={B[0]} y={B[1]} width={B[2] - B[0]} height={B[3] - B[1]} rx="10" fill={BG} stroke={WARN} strokeWidth="1.8" strokeDasharray="7 6" />
      <Txt x={(B[0] + B[2]) / 2} y={B[1] + 24} s={19} w={700} fill={SEC}>if there were a second cable</Txt>
      <line x1={x0} y1={lo} x2={x1} y2={lo} stroke={SEC} strokeWidth="3.4" />
      <line x1={x0} y1={up} x2={x1} y2={up} stroke={SEC} strokeWidth="3.4" strokeDasharray={block > 0.5 ? '7 6' : undefined} opacity={mix(1, 0.6, block)} />
      {ring > 0.001 && <g opacity={ring}><ellipse cx={(x0 + x1) / 2} cy={y} rx="9" ry="18" fill="none" stroke={PRI} strokeWidth="2.6" /></g>}
      <Dev type="switch" x={ax} y={y} s={0.5} t={t} reduced={reduced} />
      <Dev type="switch" x={bx} y={y} s={0.5} t={t} reduced={reduced} />
      <Txt x={ax - hw - 10} y={y + 7} s={19} w={800} anchor="end" o={root}>root</Txt>
      {block > 0.001 && <g opacity={block}>{glowR(x1 - 19, up - 9, 18, 18, blockHi, 3, WARN, 3)}<rect x={x1 - 19} y={up - 9} width="18" height="18" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" /><path d={`M ${x1 - 15} ${up + 5} l 10 -10`} stroke={PRI} strokeWidth="2.4" /><Txt x={bx + hw + 8} y={y + 7} s={19} w={800} anchor="start">blocked</Txt></g>}
      {loopO > 0.001 && <Dot x={dot[0]} y={dot[1]} r={6} o={loopO} tone={WARN} />}
    </g>
  )
}
// "Cat 6 · 100 Mbps": one pill per cable, which grows as the speed is named
function CablePill({ x, y, o = 1, speed = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  const a = 'Cat 6', z = 'Cat 6 · 100 Mbps', W = mix(boldW(a, 19), boldW(z, 19), clamp(speed)) + 12
  return (
    <g opacity={clamp(o)} data-obj="tag">
      {glowR(x - W / 2, y - 21, W, 28, hi, 7, WARN, 3)}
      <rect x={x - W / 2} y={y - 21} width={W} height="28" rx="7" fill={SURF} stroke={SEC} strokeWidth="1.9" />
      <Txt x={x - W / 2 + 6} y={y} s={19} w={700} anchor="start">{speed > 0.9 ? z : a}</Txt>
    </g>
  )
}

// ====================================================================================================================
// layers: the same network, three times
// ====================================================================================================================
const tabGeo = P => ({ xs: P ? [78, 250, 422] : [95, 245, 395], y: P ? 96 : 100, w: 94, h: P ? 32 : 34 })
function LayerTab({ P, i, o = 1, fill = 0, seen, hi = 0 }) {
  const G = tabGeo(P), x = G.xs[i], x0 = x - G.w / 2, y0 = G.y - G.h / 2
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj={`tab ${i + 1}`}>
      {glowR(x0, y0, G.w, G.h, hi, 8, WARN, 3)}
      <path d={`M ${x0} ${y0 + G.h} L ${x0} ${y0 + 8} Q ${x0} ${y0} ${x0 + 8} ${y0} L ${x0 + G.w - 8} ${y0} Q ${x0 + G.w} ${y0} ${x0 + G.w} ${y0 + 8} L ${x0 + G.w} ${y0 + G.h} Z`} fill={fill > 0.5 ? tint(PURPLE, 24) : SURF} stroke={fill > 0.5 ? PURPLE : SEC} strokeWidth={fill > 0.5 ? 2.6 : 2} strokeDasharray={fill > 0.5 || seen ? undefined : '6 5'} strokeLinejoin="round" />
      <Txt x={x} y={G.y + 7} s={fsOf(P)} w={800}>{`layer ${i + 1}`}</Txt>
    </g>
  )
}
// one finished page, seen small: a title and a sketch of what that page shows
function MiniPage({ x, y, w, h, n, hi = 0, o = 1, k = 1, P }) {
  if (!(o > 0.001)) return null
  const cx = x + w / 2, a = [x + w * 0.24, y + h * 0.42], b = [x + w * 0.76, y + h * 0.42], c = [x + w * 0.24, y + h * 0.78], d = [x + w * 0.76, y + h * 0.78]
  const box = (q, key, dash) => <rect key={key} x={q[0] - 17} y={q[1] - 9} width="34" height="18" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.2" strokeDasharray={dash} />
  const ln = (p, q, key, st) => <line key={key} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={SEC} strokeWidth="2.6" {...st} />
  const chip = (q, key, W = 24) => <rect key={key} x={q[0] - W / 2} y={q[1] - 7} width={W} height="14" rx="5" fill={tint(PURPLE, 45)} stroke={PURPLE} strokeWidth="1.8" />
  return (
    <g opacity={o} data-obj={`page ${n}`}>
      {glowR(x, y, w, h, hi, 8, WARN, 4)}
      <path d={`M ${x} ${y} L ${x + w - 20} ${y} L ${x + w} ${y + 20} L ${x + w} ${y + h} L ${x} ${y + h} Z M ${x + w - 20} ${y} L ${x + w - 20} ${y + 20} L ${x + w} ${y + 20}`} fill={SURF} stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" />
      <Txt x={cx - 6} y={y + 26} s={P ? 19 : 21} w={800}>{`layer ${n}`}</Txt>
      <g opacity={k}>
        {n === 1 && <g>{ln(a, b, 'u', { strokeWidth: 6 })}{ln(a, b, 'u2', { strokeWidth: 2, stroke: BG })}{ln(a, c, 'l')}{ln(b, d, 'r')}{[a, b, c, d].map((q, i) => box(q, i))}{[[a[0] + 26, a[1]], [b[0] - 26, b[1]], [d[0], d[1] - 16]].map((q, i) => <rect key={`p${i}`} x={q[0] - 5} y={q[1] - 5} width="10" height="10" rx="2" fill={WARN} stroke={BG} strokeWidth="1.5" />)}</g>}
        {n === 2 && <g>{ln(a, b, 'u', { strokeWidth: 5 })}{ln(a, c, 'l')}{ln(b, d, 'r')}{[a, b, c, d].map((q, i) => box(q, i))}{chip([cx, a[1]], 't', 44)}{chip([a[0], (a[1] + c[1]) / 2], 'v1')}{chip([b[0], (b[1] + d[1]) / 2], 'v2')}</g>}
        {n === 3 && <g>{ln([cx, a[1]], [x + w * 0.27, y + h * 0.64], 'l')}{ln([cx, a[1]], [x + w * 0.73, y + h * 0.64], 'r')}{box([cx, a[1]], 'c')}{[0.27, 0.73].map((f, i) => <rect key={i} x={x + w * f - w * 0.2} y={y + h * 0.64} width={w * 0.4} height={h * 0.26} rx="10" fill={tint(PURPLE, 14)} stroke={PRI} strokeWidth="2" strokeDasharray="6 5" />)}{[0.19, 0.35, 0.73].map((f, i) => <rect key={`h${i}`} x={x + w * f - 7} y={y + h * 0.77 - 6} width="14" height="11" rx="2" fill={SURF} stroke={PRI} strokeWidth="1.8" />)}</g>}
      </g>
    </g>
  )
}
function LayerThreeViews({ A, P }) {
  const t = A.t, b = A.b, reduced = A.reduced
  const G = smallGeo(P, 'full'), L = smallGeo(P, 'l3')
  const n = G.nodes
  const back = b === 8 ? 1 - A.p('#8', 0.9, 0.1, easeInOut) : 1
  const k1 = b < 5 ? A.p('layer1', 0.4) : 0
  const k2 = b < 5 ? A.p('layer3', 0.5) : b === 5 ? fo(A, 'layer5', 0.35) : 0
  const k3 = (b >= 5 ? A.p('apart5', 1.3, 0, easeInOut) : 0) * back
  const all = k => ({ CoreSW: { hi: k }, IDF2SW: { hi: k }, StaffPC2: { hi: k }, ExamPC2: { hi: k }, Floor2PC: { hi: k } })
  const nodes = all(0)
  const add = (ids, k) => ids.forEach(id => { nodes[id].hi = Math.max(nodes[id].hi, k) })
  add(['CoreSW', 'IDF2SW'], glow(A, 'switches0', 1.6))
  ;['StaffPC2', 'ExamPC2', 'Floor2PC'].forEach((id, i) => add([id], glow(A, 'computers0', 1.5, i * 0.12)))
  add(['CoreSW'], glow(A, 'gig1', 2.2)); add(['IDF2SW'], glow(A, 'idf2sw1', 2.5))
  add(Object.keys(nodes), glow(A, 'boxes3', 1.3))
  add(['StaffPC2'], glow(A, 'staffpc23', 1.4)); add(['ExamPC2'], glow(A, 'exampc23', 1.4)); add(['Floor2PC'], glow(A, 'floor2pc3', 1.4))
  // VLAN 10's reach (b4)
  const reach = b === 4 ? A.p('reaches4', 0.9, 0, lin) * fo(A, 'loop4', 0.3) : 0
  add(['StaffPC2'], clamp(reach * 6)); add(['CoreSW'], clamp(reach * 6 - 1.6)); add(['IDF2SW'], clamp(reach * 6 - 3.4)); add(['Floor2PC'], clamp(reach * 6 - 5))
  add(['CoreSW'], glow(A, 'coresw5', 2)); add(['CoreSW'], glow(A, 'core6', 1.6))
  // ---- links
  const linkO = b === 5 ? fo(A, 'layer5', 0.35) : b > 5 && b < 8 ? 0 : 1
  const links = {
    up: { o: linkO, hi: Math.max(glow(A, 'fiber1', 1.6), glow(A, 'line3', 2), clamp(reach * 6 - 2.4)) },
    staff: { o: linkO, blink: glow(A, 'missing2', 1.1), hi: clamp(reach * 6 - 0.8) },
    exam: { o: linkO },
    floor: { o: linkO, hi: Math.max(glow(A, 'floor2pc1', 1.6), glow(A, 'perfect2', 1.6), clamp(reach * 6 - 4.2)), ok: b === 2 ? fi(A, 'perfect2') : 0, okAt: 0.93 },
  }
  // ---- layer 1 labels
  const pt = (d = 0) => pop(A, 'ports1', d)
  const whatif = b === 2 ? fi(A, 'thirty2') : b === 3 ? fo(A, 'layer3', 0.3) : 0
  const noThirty = b === 2 ? fi(A, 'carry2') : b === 3 ? fo(A, 'layer3', 0.3) : 0
  const ports = {
    core: { o: clamp(pt()), hi: glow(A, 'gig1', 2.4) }, idf: { o: clamp(pt(0.1)), hi: glow(A, 'idf2sw1', 2.5) },
    staff: { o: clamp(pt(0.2)) }, exam: { o: clamp(pt(0.3)) },
    floor: { o: clamp(pt(0.4)), hi: Math.max(glow(A, 'floor2pc1', 2), glow(A, 'port2', 1.6)) },
  }
  const e1 = k1 * clamp(1 - 2 * k2), e2 = b < 5 ? (k1 > 0 ? clamp(k2 * 2 - 1) : k2) : k2 * clamp(1 - 5 * k3) // the dresses' own labels, as SmallNet fades them
  const cables = (P ? [['floor', 410, 314]] : [['staff', 232, 312], ['exam', 424, 312], ['floor', 680, 312]]).map(([k, x, y], i) => ({ k, x, y, o: e1 * fi(A, 'cable1', 0.3, i * 0.12), speed: fi(A, 'speed1', 0.35, i * 0.12), hi: k === 'floor' ? glow(A, 'cat1', 2) : 0 }))
  const uplink = {
    fiber: b < 1 ? 0 : k1 * (b === 1 ? A.p('fiber1', 0.4) : 1) * (1 - clamp(k2 * 2)),
    l1: { o: fi(A, 'fiber1'), p: tp(A, 'fiber1', 'fiber · 1 Gbps'), warn: glow(A, 'slower2', 1.5) > 0.5 ? 1 : 0, hi: glow(A, 'slower2', 1.5) },
    l2: { o: fi(A, 'trunk3', 0.3), hi: glow(A, 'trunk3', 1.4) },
  }
  // ---- layer 2 labels
  const vlans = {
    staff: { o: fi(A, 'staffpc23', 0.3), hi: Math.max(glow(A, 'ten4', 1.6), clamp(reach * 6 - 0.8) * 0.9) },
    exam: { o: fi(A, 'exampc23', 0.3), hi: glow(A, 'twenty4', 1.6) },
    floor: 0, phone: 0,
  }
  const leg = { o: e2, tagO: fi(A, 'floor2pc3', 0.3), extraP: fi(A, 'fifty3', 0.3), tagHi: Math.max(glow(A, 'fifty3', 1.3), glow(A, 'ten4', 1.6), clamp(reach * 6 - 4.6) * 0.9), phoneO: fi(A, 'fifty3', 0.35, 0.2), phoneHi: glow(A, 'fifty3', 1.6, 0.2) }
  const trunk = { allowed: ['10', '20', '50'], o: b >= 3 ? 1 : 0, os: [0, 0.22, 0.44].map(d => fi(A, 'carrying3', 0.25, d)), his: [clamp(reach * 6 - 2.4), 0, 0] }
  const inset = b === 4 ? { o: io(A, 'channels4', 'lv4', 0.35), ring: fi(A, 'channels4', 0.3, 0.9) * fo(A, 'root4', 0.3), root: io(A, 'root4', 'reaches4', 0.25), block: io(A, 'blocked4', 'reaches4', 0.25), blockHi: glow(A, 'blocked4', 1.6), loop: A.p('loop4', 1.6, 0.1, lin), loopO: fi(A, 'loop4', 0.1) * fo(A, 'loop4', 0.3, 1.8) } : null
  // ---- layer 3
  const l3In = b < 8
  const hulls = b < 5 || !l3In ? [0, 0] : [0, 0.25].map(d => A.p('subnets5', 0.9, d, easeInOut)) // whole outlines at once; each lights on its own words
  const gws = b < 5 || !l3In ? [0, 0] : [0, 0.2].map(d => A.p('gateway5', 0.5, d))
  const reach3 = b === 5 ? [0, 0.15].map(d => A.p('between5', 0.5, d, easeInOut)) : [0, 0] // CoreSW's lines run all the way to both boxes before the gateways are named
  const subnets = b < 5 || !l3In ? [0, 0] : [A.p('holds5', 0.45, 0.1, lin), A.p('twenty5', 0.45, 0.1, lin)]
  const l3Vlan = b < 5 || !l3In ? [0, 0] : [0, 0.25].map(d => fi(A, 'matches5', 0.3, d))
  const holeO = b === 6 ? fi(A, 'missing6', 0.3) : b === 7 ? 1 : 0
  const ghost = b === 6 ? 0.55 * fi(A, 'missing6', 0.3) + 0.35 * glow(A, 'first6', 2) : 0.55
  const hole = holeO > 0.001 ? { o: holeO, hi: Math.max(glow(A, 'missing6', 2), glow(A, 'working6', 1.6), glow(A, 'route7', 1.2)), ghost } : undefined
  // IDF2SW as one more host of the .10 subnet: a dot, then its name and address, then an icon like the PCs'
  const hostO = b === 7 ? fi(A, 'address7', 0.3) : 0, drawn = b === 7 ? A.p('draw7', 0.5, 0, easeInOut) : 0
  const HO = P ? [162, 338] : [204, 322]
  const why7 = b === 6 ? fi(A, 'for6', 0.3) : b === 7 ? 1 : 0
  // ---- dots
  const travel = []
  if (b === 2) travel.push({ pts: [[n.Floor2PC.x, n.Floor2PC.y - 20], [n.IDF2SW.x, n.IDF2SW.y], [n.IDF2SW.x - n.IDF2SW.half[0] - 7, n.IDF2SW.y]], q: A.p('cut2', 0.7, 0, lin), o: fi(A, 'cut2', 0.1), tone: 'warn' })
  if (b === 4) {
    travel.push({ pts: [[n.ExamPC2.x, n.ExamPC2.y - 20], lerpPt([n.ExamPC2.x, n.ExamPC2.y], [n.CoreSW.x, n.CoreSW.y], P ? 0.87 : 0.85)], q: A.p('one4', 0.55, 0, lin), o: fi(A, 'one4', 0.1), qMark: fi(A, 'one4', 0.2, 0.55), qAt: [P ? 40 : 46, -2] })
  }
  if (b === 7) {
    travel.push({ ids: ['ExamPC2', 'CoreSW', 'StaffPC2'], q: A.p('packets7', 1.6, 0, lin), o: fi(A, 'packets7', 0.1) * fo(A, 'packets7', 0.3, 2) })
    const s = L.nodes.StaffPC2, f = L.nodes.Floor2PC
    travel.push({ pts: [[s.x + s.half[0] + 8, s.y], [f.x - f.half[0] - 8, f.y], [s.x + s.half[0] + 8, s.y]], q: A.p('frames7', 1.5, 0, lin), o: fi(A, 'frames7', 0.1) * fo(A, 'frames7', 0.3, 1.7) })
  }
  const netO = b === 8 ? 1 - A.p('split8', 0.4) : 1
  // ---- the tabs and the strip
  const cur = b < 1 ? 0 : b < 3 ? (A.on('layer1') ? 1 : 0) : b < 5 ? (A.on('layer3') ? 2 : 1) : b === 5 && !A.on('layer5') ? 2 : 3
  const tabHi = i => Math.max(glow(A, 'layer0', 0.8, i * 0.4), i === 0 ? glow(A, 'one0', 1.4) : glow(A, 'two0', 1.6), i < 2 ? glow(A, 'first6', 1.6) : glow(A, 'dia5', 2), i === 0 ? glow(A, 'layer1', 1) : i === 1 ? glow(A, 'layer3', 1) : Math.max(glow(A, 'layer5', 1), glow(A, 'for6', 2.6)))
  const tabO = b === 8 ? fo(A, 'split8', 0.35) : 1
  const T = tabGeo(P)
  const stripO = b === 8 ? fo(A, 'big8', 0.3) : fi(A, 'disappears0', 0.3)
  const sx = P ? 44 : 60, S = P ? [28, 534, 512, 606] : [44, 458, 560, 500]
  const wx = P ? sx : sx + 114, wy = P ? 592 : 486
  const words = [
    ['VLANs · IP addresses', b === 2 ? 1 : b === 3 ? fo(A, 'layer3', 0.3) : 0, (5 * fi(A, 'vlans2', 0.01) + 15 * A.p('addresses2', 0.3, 0, lin)) / 20, 0],
    ['routing between subnets', b === 4 ? 1 : b === 5 ? fo(A, 'layer5', 0.3) : 0, tp(A, 'routing4', 'routing between subnets'), 0],
    ['switch ports, cables', b === 5 ? fi(A, 'ports5', 0.25) : b > 5 ? 1 : 0, 1, 0],
  ]
  // ---- b0's docking icons, b0's pages
  const ico = io(A, 'one0', 'switches0', 0.3), ico2 = io(A, 'two0', 'switches0', 0.3)
  const is = P ? 0.62 : 0.74, ix = i => T.xs[i] + (P ? 66 : 70)
  const splitK = A.p('two0', 0.6, 0.15, easeInOut)
  const peek = b === 0 ? fi(A, 'page0', 0.35) : b === 1 ? fo(A, 'layer1', 0.35) : 0
  const page = P ? [28, 122, 498, 466] : [120, 128, 846, 432]
  const tagAt = P ? [270, 484] : [748, 138]
  const tag5 = b === 5 ? fi(A, 'phones5', 0.3) : b === 6 ? 0.75 * fo(A, 'for6', 0.3) : 0, tag5K = b === 5 ? A.p('two5', 0.4, 0, easeInOut) : 1
  const tag5W = mix(60, 82 + boldW('a subnet too, left off here', 19), tag5K)
  // ---- b8: the pile, then the fan
  const pile = b === 8 ? fo(A, 'split8', 0.3) : 0
  const PG = P ? { w: 150, h: 160, y: 200, xs: [28, 195, 362] } : { w: 260, h: 180, y: 170, xs: [60, 350, 640] }
  const fan = b === 8 ? A.p('split8', 0.7, 0.1, easeInOut) : 0
  const mid = P ? 195 : 350
  const noNames = Object.fromEntries(Object.keys(nodes).map(id => [id, { nameO: 0 }]))
  return (
    <g>
      <Track A={A} P={P} teaching={1} done={1} showKey="layer0" />
      {peek > 0.001 && <g opacity={peek} fill="none" stroke={SEC} strokeWidth="2">{[2, 1, 0].map(i => { const d = i * (P ? 7 : 10); return <rect key={i} x={page[0] + d} y={page[1] + d} width={page[2] - page[0]} height={page[3] - page[1]} rx="8" fill={BG} stroke={i ? SEC : PRI} /> })}</g>}
      {[0, 1, 2].map(i => <LayerTab key={i} P={P} i={i} o={tabO} seen={cur > i} fill={cur === i + 1 || (b === 8 && A.on('big8')) ? 1 : 0} hi={tabHi(i)} />)}
      <DocIcon kind="physical" x={ix(0)} y={T.y} s={is} o={ico * fo(A, 'walls0', 0.4)} />
      <DocIcon kind="logical" x={mix(ix(1), ix(2), 0)} y={T.y} s={is} o={ico2} hi={glow(A, 'log0', 1.5)} />
      <DocIcon kind="logical" x={mix(ix(1), ix(2), splitK)} y={T.y} s={is} o={ico2 * clamp(splitK * 5)} hi={glow(A, 'log0', 1.5)} />
      {/* layer 1's page without its walls: the devices stay */}
      <DocIcon kind="cablemap" x={ix(0)} y={T.y} s={is} o={ico * fi(A, 'walls0', 0.4)} />

      {reach3.map((p, i) => <Wire key={i} pts={L.hullLink[i]} p={p} />)}
      <SmallNet P={P} t={t} reduced={reduced} o={netO} geo="full" k1={k1} k2={k2} k3={k3} nodes={nodes} links={links} uplink={uplink} ports={ports} media={{ staff: 0, exam: 0, floor: 0 }} vlans={vlans} trunk={trunk} hulls={hulls} hullHi={[Math.max(glow(A, 'holds5', 1.6), glow(A, 'sub6', 1.8)), glow(A, 'twenty5', 1.6)]} gws={gws} subnets={subnets} badge={b === 5 ? fi(A, 'routes5') : b > 5 && b < 8 ? 1 : 0} hole={hole} travel={travel}>
        {cables.map(c => <CablePill key={c.k} {...c} />)}
        {P && [['Fa0/1', 104, 0.2], ['Fa0/2', 196, 0.3]].map(([w, x, d]) => <Tag key={w} x={x} y={302} text={w} w={800} pad={5} o={e1 * clamp(pt(d))} />)}
        {b > 2 && b < 6 && <PhoneLeg P={P} x={n.Floor2PC.x} {...leg} />}
      </SmallNet>
      {inset && <SecondCable P={P} t={t} reduced={reduced} {...inset} />}
      {b === 2 && <Mark x={n.Floor2PC.x + (P ? 50 : 58)} y={n.Floor2PC.y - 4} o={fi(A, 'why2', 0.2)} />}
      {/* each subnet is one VLAN (b5) */}
      {[0, 1].map(i => <Tag key={i} x={P ? [90, 426][i] : [98, 882][i]} y={P ? [267, 344][i] : 290} text={['VLAN 10', 'VLAN 20'][i]} w={800} o={l3Vlan[i]} hi={glow(A, 'matches5', 1.5, i * 0.25)} />)}
      {/* IDF2SW on this page, if at all: one more host */}
      {hostO > 0.001 && (
        <g opacity={hostO} data-obj="host">
          {glowR(HO[0] - 24, HO[1] - 12, boldW('IDF2SW .3', 19) + 58, 24, Math.max(glow(A, 'dot7', 1.2, 0.15), glow(A, 'draw7', 1.6), glow(A, 'host7', 2)), 6, WARN, 2)}
          <circle cx={HO[0]} cy={HO[1]} r="7" fill={PRI} opacity={1 - drawn} />
          <Dev type="switch" x={HO[0]} y={HO[1]} s={mix(0.2, 0.46, drawn)} t={t} reduced={reduced} o={drawn} stroke={PRI} />
          <Lt x={HO[0] + 32} y={HO[1] + 7} s={19} w={700} anchor="start">{A.on('dot7') ? 'IDF2SW .3' : 'IDF2SW'}</Lt>
          <Burst x={HO[0]} y={HO[1]} s={A.since('got6')} r={34} color={PURPLE} reduced={reduced} />
        </g>
      )}
      {b === 7 && <LabPill x={P ? 440 : 490} y={P ? 478 : 378} o={fi(A, 'got6', 0.15)} hi={glow(A, 'got6', 1.6)} />}
      {/* the what-if of b2: one port in VLAN 30, a trunk that doesn't carry it */}
      <Tag x={P ? 430 : 742} y={P ? 275 : 259} text="VLAN 30" anchor="start" tone="warn" dash o={whatif} hi={glow(A, 'thirty2', 1.4)} />
      <Tag x={P ? 280 : 505} y={P ? 162 : 182} text="no VLAN 30" tone="warn" dash o={noThirty} hi={glow(A, 'carry2', 1.4)} />
      {/* IDF2SW's ghost: its link light blinks */}
      {b === 6 && A.on('working6') && <circle cx={L.hole[0] + (P ? 24 : 30)} cy={L.hole[1] - (P ? 9 : 11)} r="4.5" fill={OK} stroke={BG} strokeWidth="1.5" opacity={reduced || Math.floor(clock(t) * 3) % 2 ? 1 : 0.25} />}
      {b > 5 && b < 8 && <Mark x={L.hole[0] + (P ? 56 : 66)} y={L.hole[1]} o={b === 6 ? fi(A, 'why6', 0.25) : fo(A, 'route7', 0.2)} s={0.9} />}
      {/* its name stands above the empty place, away from the exam rooms' subnet; on phones it moves up a line for "doesn't route" */}
      {holeO > 0.001 && <Lt x={L.hole[0]} y={L.hole[1] - (P ? 27 + 24 * (b === 7 ? A.p('route7', 0.3) : 0) : 31)} s={19} w={700} o={0.65 * holeO}>IDF2SW</Lt>}
      {b === 7 && <Txt x={P ? L.hole[0] : L.hole[0] + 50} y={P ? L.hole[1] - 27 : L.hole[1] + 7} s={fsOf(P)} w={800} anchor={P ? 'middle' : 'start'} o={fi(A, 'route7', 0.3)}>{"doesn't route"}</Txt>}
      {/* the phones' subnet: named, and left off */}
      {tag5 > 0.001 && (
        <g opacity={tag5} data-obj="phones subnet">
          {glowR(tagAt[0] - tag5W / 2, tagAt[1] - 23, tag5W, 33, b === 5 ? glow(A, 'phones5', 1.6) : 0, 9)}
          <rect x={tagAt[0] - tag5W / 2} y={tagAt[1] - 23} width={tag5W} height="33" rx="9" fill={SURF} stroke={SEC} strokeWidth="1.9" strokeDasharray="7 6" />
          <g transform={`translate(${tagAt[0] - tag5W / 2 + 30} ${tagAt[1] - 7}) scale(0.84)`}><Glyph kind="deskphone" c={PRI} /></g>
          {tag5K > 0.834 && <Txt x={tagAt[0] - tag5W / 2 + 58} y={tagAt[1]} s={19} w={700} anchor="start" o={clamp(tag5K * 6 - 5)}>a subnet too, left off here</Txt>}
        </g>
      )}
      {/* what this page is for: asked in b6, answered in b7 */}
      {why7 > 0.001 && (() => { const a = b === 7 && A.on('packets7'), w = a ? 'layer 3: subnet to subnet' : 'layer 3 is for … ?'; return <Tag x={P && b === 7 ? 190 : tagAt[0]} y={tagAt[1]} text={w} s={19} w={800} o={why7} tone={a ? 'ok' : 'warn'} dash={!a} hi={Math.max(glow(A, 'for6', 2), glow(A, 'packets7', 1.6))} /> })()}

      {stripO > 0.001 && (
        <g opacity={stripO} data-obj="leaves out">
          {glowR(S[0], S[1], S[2] - S[0], S[3] - S[1], Math.max(glow(A, 'leave2', 1.6), glow(A, 'lv4', 1.6), glow(A, 'out4', 1.4)), 10, WARN, 3)}
          <rect x={S[0]} y={S[1]} width={S[2] - S[0]} height={S[3] - S[1]} rx="10" fill={SURF} stroke={SEC} strokeWidth="2" strokeDasharray="7 6" />
          <Txt x={sx} y={P ? 562 : 486} s={fsOf(P)} w={700} anchor="start" fill={SEC}>leaves out:</Txt>
          {words.map(([w, o, p, dx], i) => (o > 0.001 && p > 0 ? <Txt key={i} x={wx + dx} y={wy} s={fsOf(P)} w={800} anchor="start" o={o}>{typ(w, p)}</Txt> : null))}
        </g>
      )}

      {/* b8: everything on one page (overlapping on purpose), then three pages */}
      {pile > 0.001 && (
        <g opacity={pile} data-obj="clutter">
          <Hull rect={P ? [26, 340, 482, 452] : [150, 322, 752, 432]} p={fi(A, 'pile8', 0.5)} c={PRI} r={18} />
          <SmallNet P={P} t={t} reduced={reduced} o={fi(A, 'big8', 0.35)} geo="full" k1={1} nodes={noNames} />
          <SmallNet P={P} t={t} reduced={reduced} o={fi(A, 'pile7', 0.35)} geo="full" k2={1} nodes={noNames} trunk={{ allowed: ['10', '20', '50'], o: 1 }} vlans={{ staff: 1, exam: 1, floor: 0, phone: 0 }}><PhoneLeg P={P} x={n.Floor2PC.x} /></SmallNet>
          {(() => {
            const q = fi(A, 'pile8', 0.5)
            if (!(q > 0.001)) return null
            return <g><Hull rect={P ? [158, 324, 282, 466] : [370, 300, 510, 448]} p={q} c={PRI} r={18} /><Lt x={P ? 410 : 230} y={P ? 478 : 458} s={fsOf(P)} w={800} o={q}>10.61.10.0/24</Lt><Lt x={P ? 220 : 440} y={P ? 492 : 474} s={fsOf(P)} w={800} o={q}>10.61.20.0/24</Lt><Tag x={P ? 200 : 400} y={P ? 268 : 282} text="10.61.10.1" o={q} /><Tag x={P ? 330 : 560} y={P ? 286 : 296} text="10.61.20.1" o={q} /></g>
          })()}
          <XBadge x={P ? 280 : 505} y={P ? 300 : 300} s={P ? 2.2 : 2.6} o={fi(A, 'read8', 0.25)} tone="neutral" />
        </g>
      )}
      {fan > 0.001 && [0, 1, 2].map(i => <MiniPage key={i} P={P} n={i + 1} x={mix(mid, PG.xs[i], fan)} y={PG.y} w={PG.w} h={PG.h} o={clamp(fan * 4)} hi={glow(A, 'flips8', 0.7, i * 0.35)} />)}
      {b === 8 && fi(A, 'three8') > 0.001 && (
        <g opacity={fi(A, 'three8')} transform={`translate(0 ${(1 - fi(A, 'three8')) * 12})`} data-obj="page card">
          <rect x={P ? 120 : 330} y={P ? 412 : 400} width="300" height="60" rx="12" fill={SURF} stroke={PURPLE} strokeWidth="2.2" />
          <DocIcon kind="layers" x={P ? 156 : 366} y={P ? 442 : 430} s={0.9} hi={glow(A, 'flips8', 1.6)} />
          <Txt x={P ? 190 : 400} y={P ? 449 : 437} s={20} w={800} anchor="start">page 3 · layer views</Txt>
        </g>
      )}

    </g>
  )
}

// ====================================================================================================================
// commands: ask the switches
// ====================================================================================================================
// A terminal card: header `head`, then lines [{ text, p, hi, cmd }] in a fixed-width font; only the last `rows` typed lines show
function Term({ x0, y0, x1, y1, head, lines = [], rows = 6, pitch = 27, o = 1, cursor = 0, hi = 0, right, rightO = 0, rightTone, icon }) {
  if (!(o > 0.001)) return null
  lines = lines.map(l => ({ ...l, text: l.text.replace(/ /g, '\u00a0') })) // keep the columns: SVG text folds runs of spaces
  const used = lines.reduce((a, l, i) => ((l.p ?? 1) > 0.001 ? Math.max(a, i + clamp((l.p ?? 1) * 3)) : a), 0)
  const shift = Math.max(0, used - rows)
  const first = y0 + 62
  const last = lines.reduce((a, l, i) => ((l.p ?? 1) > 0.001 ? i : a), -1)
  const cx = last < 0 ? x0 + 18 : x0 + 18 + typ(lines[last].text, lines[last].p ?? 1).length * 11.4 + 4, cy = first + Math.max(0, last - shift) * pitch
  return (
    <g opacity={o} data-obj="terminal">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 10, WARN, 3)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill={BG} stroke={PRI} strokeWidth="2.2" />
      <path d={`M ${x0} ${y0 + 34} L ${x0} ${y0 + 10} Q ${x0} ${y0} ${x0 + 10} ${y0} L ${x1 - 10} ${y0} Q ${x1} ${y0} ${x1} ${y0 + 10} L ${x1} ${y0 + 34} Z`} fill={tint(SEC, 16)} stroke={PRI} strokeWidth="1.6" />
      {icon}
      <Txt x={x0 + (icon ? 46 : 18)} y={y0 + 24} s={19} w={800} anchor="start">{head}</Txt>
      {right && <Tag x={x1 - 18} y={y0 + 24} text={right} anchor="end" o={rightO} tone={rightTone} />}
      {lines.map((l, i) => {
        const p = l.p ?? 1, y = first + (i - shift) * pitch, lo = shift > 0 ? clamp(1 + (i - shift) * 3.4) : 1
        if (!(p > 0.001) || !(lo > 0.001)) return null
        const W = l.text.length * 11.4
        return <g key={i} opacity={lo * (l.o ?? 1)}>{glowR(x0 + 14, y - 17, W + 8, 23, l.hi || 0, 5, WARN, 1)}<Txt x={x0 + 18} y={y} s={19} w={l.cmd ? 800 : 600} anchor="start" mono fill={l.cmd ? PRI : SEC}>{typ(l.text, p)}</Txt></g>
      })}
      {cursor > 0.001 && <rect x={cx} y={cy - 15} width="10" height="18" fill={PRI} opacity={cursor} />}
    </g>
  )
}
const LANES = [
  [['show cdp neighbors', 'cdp1'], ['show interfaces status', 'status1'], ['show lldp neighbors', 'lldp1']],
  [['show vlan brief', 'vlan2'], ['show interfaces trunk', 'trunk2']],
  [['show ip route', 'route2'], ['show ip interface brief', 'interface2']],
] // per layer: the one to learn, then its helpers
function AskSwitches({ A, P }) {
  const t = A.t, b = A.b, reduced = A.reduced
  const G = smallGeo(P, 'flat'), n = G.nodes
  const blink = (o = 1) => o * (reduced || Math.floor(clock(t) * 2.2) % 2 === 0 ? 1 : 0)
  // ---- the drawing's one dress at a time
  const k1 = b === 1 ? fi(A, 'lists1', 0.4) : b === 2 ? fo(A, '#2', 0.5) : b === 3 ? fi(A, 'discovery3', 0.4, 0.6) : b === 4 ? 1 : 0
  const k2 = b === 2 ? fi(A, 'vlan2', 0.3) * fo(A, 'three2', 0.35) : b === 4 ? fi(A, 'vlans4', 0.5) : 0
  const k3 = b === 2 ? A.p('route2', 1.1, 0, easeInOut) : b === 3 ? 1 - A.p('#3', 0.9, 0.05, easeInOut) : b === 4 ? A.p('subnets4', 1, 0, easeInOut) : 0
  const K1 = b === 4 && A.on('subnets4') ? 0 : k1
  const found = b > 1 || (b === 1 && A.on('lists1'))
  const sweep = b === 3 ? A.p('discovery3', 1.6, 0.1, lin) : 0
  const lab1 = b === 3 ? d => clamp((sweep - d) * 6) : () => 1
  const tell = Math.max(glow(A, 'tell1', 2), glow(A, 'cable4', 1.8))
  const pI = d => (b === 1 ? pop(A, 'port1', d) : lab1(0.35 + d))
  const ports = { core: { o: clamp(pI(0)), hi: Math.max(tell, glow(A, 'port1', 1.4)) }, idf: { o: clamp(pI(0.15)), hi: Math.max(tell, glow(A, 'port1', 1.4)) } }
  const spd = b === 1 ? fi(A, 'speed1', 0.3) : 1
  const cat = b === 3 ? fi(A, 'cat3', 0.3) : b > 3 ? 1 : 0
  const media = b < 3 ? { staff: { o: spd, text: '100 Mbps', hi: Math.max(tell, glow(A, 'speed1', 1.4)) }, exam: 0, floor: 0 } : { staff: { o: lab1(0), hi: tell, text: '100 Mbps' }, exam: { o: lab1(0.2), hi: tell, text: '100 Mbps' }, floor: { o: lab1(0.6), hi: Math.max(tell, glow(A, 'cat3', 1.6)), text: cat > 0.5 ? 'Cat 6 · 100 Mbps' : '100 Mbps' } }
  const vl = (i, d) => ({ o: b === 2 ? fi(A, 'por2', 0.3, d) : 1, hi: b === 2 ? glow(A, 'por2', 1.4, d) : glow(A, 'vlans4', 1.6, 0.3) })
  const uplink = { fiber: 0, l1: { o: b > 2 ? lab1(0.45) : 0, text: b > 2 ? 'fiber · 1 Gbps' : undefined }, l2: { o: b === 2 ? fi(A, 'trunk2', 0.3, 0.3) : 1, hi: b === 2 ? glow(A, 'trunk2', 1.6, 0.3) : glow(A, 'vlans4', 1.4, 2) } }
  const late = b === 2 ? { gws: [fi(A, 'interface2', 0.4, 0.3), fi(A, 'interface2', 0.4, 0.5)], hulls: [A.p('route2', 0.6, 0.9), A.p('route2', 0.6, 1.05)], badge: 0 } : b === 3 ? { gws: [0, 0], hulls: [0, 0], badge: 0 } : {}
  const nodes = {
    CoreSW: { hi: Math.max(glow(A, 'switches0', 1.8), glow(A, 'cdp1', 1.2), glow(A, 'check3', 0.6, 0.2)) }, IDF2SW: { hi: Math.max(glow(A, 'switches0', 1.8, 0.15), glow(A, 'lists1', 1.6), glow(A, 'check3', 0.6, 0.7)) }, StaffPC2: {}, ExamPC2: {}, Floor2PC: { hi: glow(A, 'check3', 0.6, 1.2) },
  }
  const links = { up: { dash: found ? 0 : 1, p: b === 1 && found ? A.p('lists1', 0.5) : 1, hi: Math.max(glow(A, 'cab1', 1.8), glow(A, 'lists1', 1)) } }
  // ---- the terminal
  const TB = P ? [28, 280, 512, 420] : [470, 90, 920, 290], TD = P ? [28, 299, 512, 424] : TB
  const L1 = [
    { text: 'CoreSW# show cdp neighbors', p: tp(A, 'cdp1', 'show cdp neighbors, typed'), cmd: 1, hi: glow(A, 'prot1', 2.2) },
    { text: 'IDF2SW   Gig 0/2   Gig 0/1', p: tp(A, 'lists1', 'IDF2SW Gig 0/2 Gig 0/1'), hi: glow(A, 'port1', 1.6) },
    { text: 'CoreSW# show interfaces status', p: tp(A, 'status1', 'show interfaces status'), cmd: 1 },
    { text: 'Fa0/1   connected   a-100', p: tp(A, 'status1', 'Fa0/1 connected a-100', 0.55), hi: glow(A, 'speed1', 1.6) },
  ]
  const L2 = [
    { text: 'CoreSW# show vlan brief', p: tp(A, 'vlan2', 'show vlan brief, typed'), cmd: 1 },
    { text: 'VLAN 10  Fa0/1', p: tp(A, 'vlan2', 'x', 0.6), hi: glow(A, 'por2', 1.4) },
    { text: 'VLAN 20  Fa0/2', p: tp(A, 'vlan2', 'x', 0.8), hi: glow(A, 'por2', 1.4) },
    { text: 'CoreSW# show interfaces trunk', p: tp(A, 'trunk2', 'show interfaces trunk'), cmd: 1 },
    { text: 'Gi0/2    10,20,50', p: tp(A, 'trunk2', 'x', 0.5) },
  ]
  const L3 = [
    { text: 'CoreSW# show ip route', p: tp(A, 'route2', 'show ip route, typed'), cmd: 1 },
    { text: 'C  10.61.10.0/24   Vlan10', p: tp(A, 'route2', 'x', 0.6) },
    { text: 'C  10.61.20.0/24   Vlan20', p: tp(A, 'route2', 'x', 0.8) },
    { text: 'CoreSW# show ip interface brief', p: tp(A, 'interface2', 'show ip interface brief'), cmd: 1 },
    { text: 'Vlan10   10.61.10.1', p: tp(A, 'interface2', 'x', 0.6) },
    { text: 'Vlan20   10.61.20.1', p: tp(A, 'interface2', 'x', 0.8) },
  ]
  const tool = [
    { text: 'asking CoreSW ...  done', p: tp(A, 'discovery3', 'asking CoreSW ... 5 devices', 0.3) },
    { text: 'asking IDF2SW ...  done', p: tp(A, 'discovery3', 'asking IDF2SW ... ports, speeds', 0.9) },
    { text: 'drawing: first version', p: tp(A, 'first3', 'drawing: first version') },
  ]

  const lines = b === 0 ? [{ text: 'CoreSW#', p: 1, cmd: 1 }] : b === 1 ? L1 : b === 2 ? (A.on('three2', 0.25) ? L3 : L2) : []
  const termO = b === 2 ? (P ? fo(A, 'thirtyeight2', 0.3) : 1) : b < 2 ? 1 : 0
  const lineO = b === 2 ? (A.on('three2', 0.25) ? 1 : fo(A, 'three2', 0.2)) : 1
  const toolO = b === 3 ? fi(A, P ? '#3' : 'discovery3', 0.35, P ? 0.4 : 0) : 0
  // ---- the lanes
  const up = P ? (b === 2 ? A.p('thirtyeight2', 0.5, 0.1, easeInOut) : b === 3 ? 1 - A.p('#3', 0.5, 0, easeInOut) : 0) : 0
  const laneH = i => (P ? [86, 60, 60][i] : 32), laneTop = i => (P ? [428, 520, 586][i] - 142 * up : 336 + 38 * i)
  const laneO = b === 4 ? fo(A, '#4', 0.3) : 1
  const choice = i => (b === 2 ? [A.since('cdp2'), A.since('vb2'), A.since('rt2')][i] >= 0 ? 1 : 0 : 0)
  const only = b === 2 ? fi(A, 'one2', 0.3) * fo(A, 'thirtyeight2', 0.3) : 0
  const noLldp = b === 2 ? fi(A, 'lldp2', 0.25) : b === 3 ? fo(A, '#3', 0.3) : 0

  const segP = (i, j) => { const at = i ? 2 : 1; return b > at ? 1 : b < at ? 0 : tp(A, LANES[i][j][1], LANES[i][j][0]) }
  const fs = fsOf(P), cX = P ? 118 : 146, slotX = P ? 486 : 890
  const segX = j => (P ? cX : [cX, 378, 622][j]), segY = (i, j) => laneTop(i) + (P ? 25 + 26 * j : 23)
  const slotY = i => laneTop(i) + (P ? 30 : 16)
  const park = [b > 1 ? 1 : b === 1 ? A.p('pg1b', 0.45, 0, easeInOut) : 0, b > 2 ? 1 : b === 2 ? A.p('three2', 0.6, 0, easeInOut) : 0, b > 2 ? 1 : b === 2 ? A.p('one2', 0.6, 0, easeInOut) : 0]
  const src = P ? [280, 160] : [255, 200]
  // ---- b3's check
  const draft = P ? [256, 94] : [232, 118], roomX = n.Floor2PC.x, roomY = P ? 285 : 321
  const pen = lerpPt([roomX + (P ? 84 : -99), P ? 166 : 226], [roomX + 66, roomY - 6], b === 3 ? A.p('room3', 0.3, -0.1, easeInOut) : 0)
  const pinTag = b === 4 ? (A.on('subnets4') ? 3 : A.on('vlans4') ? 2 : A.on('cable4') ? 1 : 0) : 0
  return (
    <g>
      <Track A={A} P={P} teaching={1} done={b > 3 ? 2 : 1} fillKey={b === 3 ? 'room3' : undefined} laneO={P && b === 4 ? 1 - fi(A, 'cable4', 0.2) : 1} />
      <SmallNet P={P} t={t} reduced={reduced} geo="flat" k1={K1} k2={b === 4 && A.on('subnets4') ? 0 : k2} k3={k3} nodes={nodes} links={links} uplink={uplink} ports={ports} media={media} vlans={{ staff: vl(0, 0), exam: vl(1, 0.2), floor: { ...vl(2, 0.4), o: b === 2 ? 0 : 1 } }} {...late} />
      {b === 0 && <Mark x={P ? 280 : 255} y={P ? 196 : 212} s={1.5} o={io(A, 'remembers0', 'switches0', 0.25)} />}
      {b === 0 && (() => { const q = A.p('write0', 1.5, 0, lin), o = fi(A, 'write0', 0.25); const x = mix(G.up[0] + 14, G.up[2] - 14, q); return o > 0.001 ? <g opacity={o}><Wire pts={[[G.up[0] + 14, G.up[1] + 14], [G.up[2] - 14, G.up[1] + 14]]} p={q} c={PRI} w={2.4} dash /><StoryGlyph kind="pencil" x={x + 13} y={G.up[1] + 1} s={0.95} /></g> : null })()}

      <Term x0={TB[0]} y0={TB[1]} x1={TB[2]} y1={TB[3]} head="CoreSW" lines={lines.map(l => ({ ...l, o: lineO }))} rows={P ? 3 : 5} o={termO} pitch={P ? 26 : 27} cursor={b === 0 ? blink(1) : b < 3 ? blink(0.8) : 0} hi={glow(A, 'switches0', 1.6)} right="works at layer 2" rightO={b === 1 ? fi(A, 'prot1', 0.25) : 0} rightTone="warn" />
      {b === 1 && [0, 1].map(i => { const q = A.p('cab1', 1.1, 0.15 + i * 0.5, easeInOut), [x0, y, x1] = G.up; return <Dot key={i} x={i ? mix(x1, x0, q) : mix(x0, x1, q)} y={y + (i ? 8 : -8)} r={6} o={clamp(q * 8) * clamp((1 - q) * 8)} /> })}
      <Term x0={TD[0]} y0={TD[1]} x1={TD[2]} y1={TD[3]} head="discovery tool" icon={<StoryGlyph kind="gear" x={TD[0] + 25} y={TD[1] + 17} s={0.75} rot={reduced ? 0 : (clock(t) * 40) % 360} />} lines={tool} rows={P ? 3 : 5} o={toolO} pitch={P ? 26 : 27} />
      {b === 3 && sweep > 0 && sweep < 1 && (() => { const x = mix(P ? 40 : 60, P ? 480 : 420, sweep), y0 = P ? 74 : 98, y1 = P ? 264 : 304; return <g data-obj="sweep"><line x1={x} y1={y0 + 26} x2={x} y2={y1} stroke={PURPLE} strokeWidth="3" opacity="0.7" /><StoryGlyph kind="gear" x={x} y={y0 + 12} s={0.9} rot={sweep * 300} /></g> })()}

      {/* the three lanes */}
      <g opacity={laneO}>

        {[0, 1, 2].map(i => {
          const y0 = laneTop(i), h = laneH(i), lit = Math.max(glow(A, 'commands0', 0.9, i * 0.4), glow(A, 'learn1', 0.9, 0.2 + i * 0.3))
          return (
            <g key={i} data-obj={`lane ${i + 1}`}>
              {glowR(P ? 28 : 44, y0, P ? 484 : 872, h, lit, 8, WARN, 2)}
              <rect x={P ? 28 : 44} y={y0} width={P ? 484 : 872} height={h} rx="8" fill={SURF} stroke={SEC} strokeWidth="1.8" strokeDasharray={park[i] > 0.9 ? undefined : '6 5'} />
              <Txt x={P ? 38 : 60} y={segY(i, 0)} s={fs} w={800} anchor="start" fill={PURPLE}>{`layer ${i + 1}`}</Txt>
              {LANES[i].map((sg, j) => {
                const p = segP(i, j), x = segX(j), y = segY(i, j), s = j ? 19 : 21
                if (!(p > 0)) return null
                const k = j ? 0 : choice(i), off = i === 0 && j === 2 ? noLldp : 0
                return (
                  <g key={j}>
                    <g opacity={mix(1, k ? 1 : 0.35, only) * mix(1, 0.45, off)}>{glowR(x - 4, y - 19, boldW(sg[0], s) + 8, 26, k * only, 6, WARN, 2)}<Txt x={x} y={y} s={s} w={j ? 600 : 800} anchor="start" fill={j ? SEC : PRI}>{typ(sg[0], p)}</Txt></g>
                    {off > 0.001 && <Tag x={P ? x + boldW(sg[0], 19) + 12 : x + boldW(sg[0], 19) / 2} y={P ? y : 322} text="not in Lab 38" anchor={P ? 'start' : 'middle'} pad={6} o={off} dash />}
                  </g>
                )
              })}
              <rect x={slotX - 13} y={slotY(i) - 15} width="26" height="30" rx="3" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="4 4" opacity={1 - clamp(park[i] * 2 - 1)} />
            </g>
          )
        })}
        {[0, 1, 2].map(i => { const q = park[i]; if (!(q > 0.001)) return null; const p0 = lerpPt(src, [slotX, slotY(i)], q); return <DocIcon key={i} kind={['cablemap', 'logical', 'ipam'][i]} x={p0[0]} y={p0[1]} s={mix(2.2, 0.66, q)} o={clamp(q * 5)} hi={q > 0.98 && b < 3 ? glow(A, ['pg1b', 'three2', 'one2'][i], 1.6) : 0} /> })}
        {b === 1 && <Mark x={P ? 446 : 850} y={slotY(0)} ch="!" o={fi(A, 'trap1', 0.25)} s={P ? 0.8 : 0.95} />}
      </g>
      {b === 2 && fi(A, 'thirtyeight2') > 0.001 && <LabStrip P={P} y={P ? 580 : 452} h={P ? 54 : 58} lab="38" text="you run these" o={fi(A, 'thirtyeight2', 0.3)} hi={glow(A, 'thirtyeight2', 1.4)} />}
      {b === 3 && fo(A, 'discovery3', 0.3) > 0.001 && <LabStrip P={P} y={P ? 580 : 452} h={P ? 54 : 58} lab="38" text="you run these" o={P ? fo(A, '#3', 0.25) : fo(A, 'discovery3', 0.3)} />}

      {/* b3: a first version, checked by a person */}
      {b === 3 && <g>
        <Tag x={draft[0]} y={draft[1]} text="draft" tone="warn" dash o={fi(A, 'first3', 0.3)} hi={glow(A, 'first3', 1.2)} />
        {A.on('check3') && <g opacity={fi(A, 'check3', 0.2)} data-obj="eye"><circle cx={draft[0] + 56} cy={draft[1] - 7} r="17" fill={SURF} stroke={PRI} strokeWidth="2.2" /><g transform={`translate(${draft[0] + 56} ${draft[1] - 7}) scale(0.62)`}><Glyph kind="eye" c={PRI} /></g></g>}
        <Mark x={n.Floor2PC.x + n.Floor2PC.half[0] + 20} y={n.Floor2PC.y} o={fi(A, 'see3', 0.25) * fo(A, 'room3', 0.2)} />
        <Tag x={roomX} y={roomY} text="room 214" o={fi(A, 'room3', 0.2)} hi={glow(A, 'room3', 1.6)} />
        <StoryGlyph kind="pencil" x={pen[0]} y={pen[1]} s={0.85} o={fi(A, 'cat3', 0.2)} />
      </g>}
      {b === 4 && (P
        ? pinTag > 0 && <Tag x={270} y={52} s={20} w={800} text={`layer ${pinTag}`} tone="ok" />
        : [0, 1, 2].map(i => <MiniPage key={i} n={i + 1} x={470 + 154 * i} y={112} w={142} h={150} o={fi(A, '#4', 0.4, 0.1)} hi={glow(A, ['cable4', 'vlans4', 'subnets4'][i], i === 2 ? 4 : 2.4)} k={1} />))}
    </g>
  )
}

// ====================================================================================================================
// record: one line in the inventory
// ====================================================================================================================
// text whose ▮ runs are gray bars: values nobody has given
const barsX = 6 // a gap before a run of bars
const barsW = (text, s) => String(text).split(/(▮+)/).reduce((a, q) => a + (q[0] === '▮' ? q.length * 12 + barsX : boldW(q, s)), 0)
function BTxt({ x, y, text, s = 20, w = 700, anchor = 'start', p = 1, o = 1, fill = PRI }) {
  if (!(o > 0.001) || !(p > 0)) return null
  const shown = typ(text, p), W = barsW(text, s)
  const parts = shown.split(/(▮+)/).filter(Boolean)
  const x0 = anchor === 'middle' ? x - W / 2 : anchor === 'end' ? x - W : x
  const at = parts.map((_, i) => x0 + parts.slice(0, i).reduce((a, q) => a + (q[0] === '▮' ? q.length * 12 + barsX : boldW(q, s)), 0))
  return <g opacity={o}>{parts.map((q, i) => (q[0] === '▮' ? <rect key={i} x={at[i] + barsX} y={y - s * 0.72} width={q.length * 12} height={s * 0.76} rx="3" fill={tint(SEC, 50)} /> : <Txt key={i} x={at[i]} y={y} s={s} w={w} anchor="start" fill={fill}>{q}</Txt>))}</g>
}
// IDF2SW's front, large: a logo plate, a serial plate, ports, and room for our own sticker
function BigSwitch({ box, t, reduced, hi = 0, logoHi = 0, serialHi = 0, sticker = 0, stickerFrom, stickerHi = 0, q = 0, o = 1, dark = 0 }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, h = y1 - y0, W = x1 - x0
  const px = x0 + 12, pw = W * 0.22, sx = x1 - 30, sy = (y0 + y1) / 2
  const [ax, ay] = lerpPt(stickerFrom || [sx, sy], [sx, sy], clamp(sticker))
  return (
    <g opacity={o} data-obj="IDF2SW">
      <RackArt kind="switch" x0={x0} x1={x1} y0={y0} h={h} art={[x0 + pw + 26, x1 - 58]} lights={1 - dark} t={t} reduced={reduced} hi={hi} dim={dark * 0.6} />
      {glowR(px, y0 + 8, pw, h * 0.32, logoHi, 4, WARN, 3)}
      <rect x={px} y={y0 + 8} width={pw} height={h * 0.32} rx="3" fill={tint(SEC, 40)} stroke={PRI} strokeWidth="1.8" />
      {glowR(px, y0 + h - 8 - h * 0.26, pw, h * 0.26, serialHi, 3, WARN, 3)}
      <rect x={px} y={y0 + h - 8 - h * 0.26} width={pw} height={h * 0.26} rx="2" fill={BG} stroke={SEC} strokeWidth="1.8" />
      {[0.12, 0.24, 0.3, 0.44, 0.56, 0.62, 0.76, 0.86].map((f, i) => <rect key={f} x={px + pw * f} y={y0 + h - 5 - h * 0.26} width={i % 3 ? 2 : 3.4} height={h * 0.26 - 6} fill={SEC} />)}
      <rect x={sx - 17} y={sy - 12} width="34" height="24" rx="3" fill="none" stroke={SEC} strokeWidth="1.4" strokeDasharray="4 4" opacity={1 - clamp(sticker * 1.2)} />
      {sticker > 0.001 && <g opacity={clamp(sticker * 4)}>{glowR(ax - 17, ay - 12, 34, 24, stickerHi, 3, WARN, 3)}<rect x={ax - 17} y={ay - 12} width="34" height="24" rx="3" fill={PURPLE} stroke={BG} strokeWidth="1.8" /><path d={`M ${ax - 11} ${ay - 3} L ${ax + 11} ${ay - 3} M ${ax - 11} ${ay + 4} L ${ax + 5} ${ay + 4}`} stroke={BG} strokeWidth="2.4" /></g>}
      <Mark x={px + pw / 2} y={y0 - 4} o={q} s={0.95} />
    </g>
  )
}
// a meter whose needle wiggles
function Meter({ x, y, t, fast = 0, o = 1, reduced }) {
  if (!(o > 0.001)) return null
  const a = -90 + (reduced ? 20 : 42 * Math.sin(clock(t) * (4 + 7 * fast)) + 12 * Math.sin(clock(t) * 9.7)), r = (a * Math.PI) / 180
  return (
    <g opacity={o} data-obj="meter">
      <rect x={x - 36} y={y - 26} width="72" height="50" rx="8" fill={SURF} stroke={PRI} strokeWidth="2.2" />
      <path d={`M ${x - 25} ${y + 13} A 25 25 0 0 1 ${x + 25} ${y + 13}`} fill="none" stroke={SEC} strokeWidth="4" />
      <line x1={x} y1={y + 13} x2={x + 23 * Math.cos(r)} y2={y + 13 + 23 * Math.sin(r)} stroke={WARN} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx={x} cy={y + 13} r="4" fill={PRI} />
    </g>
  )
}
function AssetRecord({ A, P }) {
  const t = A.t, b = A.b, reduced = A.reduced, fs = fsOf(P)
  const SW = P ? [120, 96, 420, 150] : [60, 190, 320, 250], box = P ? [28, 200, 512, 560] : [350, 90, 910, 440]
  const setO = b === 3 ? fo(A, 'lng3', 0.5, 0.7) : b === 4 ? fi(A, '#4', 0.4, 0.1) : 1
  const R = (k, v, cue, bi, extra = {}) => ({ k, v, p: b > bi ? 1 : b === bi ? tp(A, cue, k + v + 'xxxx') : 0, kP: b > bi ? 1 : b === bi ? fi(A, cue, 0.01) : 0, hi: glow(A, cue, 1.6), ...extra })
  const mon = d => glow(A, 'months4', 3, d * 0.1)
  const costly = glow(A, 'money2', 2.4)
  const rows = [
    R('model', 'Cisco 2960', 'model1', 1), R('serial', '▮▮▮▮▮▮', 'serial1', 1), R('asset tag', '▮▮▮▮', 'tag1', 1), R('place', 'HQ, IDF-2, U5', 'position1', 1), R('owner', 'IT', 'owns1', 1), R('bought', '▮▮▮▮', 'bought1', 1),
    R('software', 'IOS ▮▮▮▮', 'version2', 2, { hi: Math.max(glow(A, 'version2', 1.6), glow(A, 'gives2', 1.8), mon(0.15)) }),
    R('installed on', 'IDF2SW, …', 'installed2', 2, { hi: Math.max(glow(A, 'installed2', 1.6), mon(0.3)) }),
    R('licenses', '?', 'licenses2', 2, { hi: Math.max(glow(A, 'licenses2', 1.4), costly, mon(0.45)) }), R('warranty', '?', 'warranty2', 2, { hi: Math.max(glow(A, 'warranty2', 1.4), costly, mon(0.6)) }), R('support', '?', 'support2', 2, { hi: Math.max(glow(A, 'support2', 1.4), costly, mon(0.75)) }),
  ]
  const f = b < 2 ? 0 : b === 2 ? A.p('software2', 0.8, 0, easeInOut) : 1
  const fold = f > 0 ? { at: 0, rows: 6, text: 'hardware ✓ 6 facts', p: f, hi: Math.max(glow(A, 'software2', 1.6, 0.6), glow(A, 'gives2', 1.8), mon(0)) } : undefined
  const last = ['model1', 'serial1', 'tag1', 'position1', 'owns1', 'bought1'].reduce((a, c, i) => (b === 1 && A.on(c) ? i : a), -1)
  const G = docGeo(P, { box, rows: 7 })
  const tag = b === 1 ? ['hardware', fi(A, 'hardware1', 0.3)] : b === 2 ? (A.on('software2') ? ['software', fo(A, 'licenses2', 0.3)] : ['hardware', 1]) : null
  const pageO = b === 0 ? fo(A, 'inventory0', 0.35) : 0
  const pg = P ? [60, 124] : [190, 130]
  const cable = P ? [[142, 150], [142, 176], [112, 176]] : [[84, 250], [84, 398]]
  const nb = P ? [470, 124, 38, 25] : [190, 330, 58, 32]
  const newO = b === 0 ? fi(A, 'new0', 0.3) : b === 1 ? fo(A, 'page1', 0.35) : 0
  const ringer = b === 1 ? glow(A, 'ven1', 1.8) : 0
  const stackK = b === 0 ? clamp(A.p('everything0', 0.7) - A.p('net0', 0.6)) * 2 : 0
  // ---- b3: how the pieces fit together
  const D = P ? [[220, 306], [220, 448], [220, 590]] : [[200, 404], [480, 404], [760, 404]]
  const pc = i => fi(A, 'plus3', 0.35, i * 0.25)
  // the places of three devices, empty, while the long name is explained (on phones they make room for the settings card)
  const slot3 = i => (b === 3 ? fi(A, 'database3', 0.4, 0.15 + i * 0.3) * (1 - pc(i)) * (P ? fo(A, 'settings3', 0.25) : 1) : 0)
  const eq = P ? [118, 350, 196, 246] : [346, 572, 425, 246] // "inventory" + "what depends on what"
  const down = b === 3 ? A.p('fails3', 0.4) : 0, down2 = b === 3 ? A.p('fails3', 0.4, 0.8) : 0
  const ln = i => (P ? [[D[i][0], D[i][1] + 38], [D[i + 1][0], D[i + 1][1] - (i ? 36 : 40)]] : [[D[i][0] + 80, D[i][1]], [D[i + 1][0] - 80, D[i + 1][1]]])
  const cg = P ? [120, 320] : [380, 190], cgIn = b === 3 ? fi(A, 'settings3', 0.3) * fo(A, 'plus3', 0.25) : 0
  // ---- b4: two things turned away
  const door = P ? [472, 166] : [318, 340], from = P ? [462, 118] : [190, 340]
  const chipM = P ? [270, 594] : [650, 487], chipS = P ? [270, 634] : [190, 487]
  const tryA = A.p('busy4', 0.7, 0.15, easeInOut), goA = A.p('monitoring4', 0.8, 0, easeInOut)
  const tryB = A.p('set4', 0.7, 0.1, easeInOut), goB = A.p('backup4', 0.8, 0, easeInOut)
  const mAt = goA > 0 ? lerpPt(door, chipM, goA) : lerpPt(from, door, tryA), cAt = goB > 0 ? lerpPt(door, chipS, goB) : lerpPt(from, door, tryB)
  const stock = b === 0 ? d => fi(A, 'everything0', 0.3, d) : b === 1 ? () => fo(A, 'page1', 0.35, 0.2) : () => 0 // the whole list, before one page of it
  // a blank form shows its lines from the first frame; a line goes when its row (or the list) is written
  const ruled = i => (b === 0 ? 1 - stock(i * 0.22) : b === 1 && i > last && i < 6 ? fi(A, 'page1', 0.35, 0.3) : 0)
  const cfW = 0.9 * boldW('configuration', P ? 27 : 26), cfX = 270 - boldW('configuration management', 27) / 2, cfXd = 480 - boldW('configuration management database', 26) / 2
  return (
    <g>
      <Track A={A} P={P} teaching={2} done={2} showKey="inventory0" />
      {setO > 0.001 && (
        <g opacity={setO}>
          <Wire pts={cable} hi={b === 0 ? glow(A, 'plugged0', 1.8) : 0} />
          <Tag x={P ? 68 : 84} y={P ? 183 : 412} text="CoreSW" s={19} hi={b === 0 ? glow(A, 'plugged0', 1.8) : 0} />
          <DocIcon kind="physical" x={pg[0]} y={pg[1]} s={P ? 1.05 : 1.7} o={pageO} hi={glow(A, 'where0', 1.8)} />
          {newO > 0.001 && <g opacity={newO} data-obj="new box"><rect x={nb[0] - nb[2]} y={nb[1] - nb[3]} width={nb[2] * 2} height={nb[3] * 2} rx="8" fill="none" stroke={PRI} strokeWidth="2.2" strokeDasharray="7 6" /><Txt x={nb[0]} y={nb[1] + 7} s={fs} w={800}>new?</Txt></g>}
          <DocSheet P={P} box={box} kind="inventory" title="Asset inventory" titleP={b > 0 ? 1 : tp(A, 'inventory0', 'Asset inventory')} rows={rows} fold={fold} feature="inventory" featureP={b > 0 ? 1 : fi(A, 'inventory0', 0.5, 0.2)} stack={stackK} focus={P && last >= 0 ? last : undefined} hi={Math.max(glow(A, 'page1', 1.4), b === 0 ? glow(A, 'inventory0', 1.6) : 0, b === 0 ? glow(A, 'net0', 0.9, 0.4) : 0)}>
            {b < 2 && Array.from({ length: 6 }, (_, i) => { const o = ruled(i), y = G.y(i) + 3; return o > 0.001 ? <path key={`r${i}`} d={`M ${G.kx} ${y} L ${G.vx - 34} ${y} M ${G.vx} ${y} L ${G.x1in - 40} ${y}`} stroke={SEC} strokeWidth="2" opacity={0.45 * o} /> : null })}
            {b < 2 && ['switch', 'switch', 'router', 'ap', 'server', 'pc'].map((ty, i) => { const o = stock(i * 0.22), y = G.y(i) - 7; return o > 0.001 ? <g key={i} opacity={o} data-obj="stock"><Dev type={ty} x={G.kx + 26} y={y} s={0.42} reduced={reduced} t={t} /><rect x={G.kx + 66} y={y - 7} width={[92, 92, 74, 84, 110, 96][i]} height="14" rx="3" fill={tint(SEC, 50)} /><rect x={G.vx + 40} y={y - 7} width={[130, 110, 140, 96, 120, 104][i]} height="14" rx="3" fill={tint(SEC, 32)} /></g> : null })}
            {tag && <Tag x={P ? 318 : 690} y={G.y0 + 28} text={tag[0]} o={tag[1]} s={19} />}
            {ringer > 0.001 && <g opacity={ringer} transform={`translate(${G.x1in - 24} ${G.y(1) - 7}) scale(0.72) rotate(${reduced ? 0 : 9 * Math.sin(clock(t) * 22)})`}><Glyph kind="phone" c={PRI} /></g>}
            {b === 2 && fi(A, 'installed2') > 0.001 && [0, 1].map(i => <g key={i} opacity={fi(A, 'installed2', 0.3, i * 0.2)} transform={`translate(${G.x1in - 34 - 58 * i} ${G.y(2) - 7}) scale(0.5)`}><Dev type="switch" x={0} y={0} s={1} reduced={reduced} t={t} /></g>)}
            {b === 2 && [0, 1, 2].map(i => <StoryGlyph key={i} kind="coin" x={G.x1in - 24} y={G.y(3 + i) - 7} s={0.8} o={pop(A, 'money2', i * 0.18)} />)}
          </DocSheet>
          <BigSwitch box={SW} t={t} reduced={reduced} hi={glow(A, 'model1', 1.6)} q={b === 0 ? fi(A, 'made0', 0.25) * fo(A, 'inventory0', 0.3) : 0} logoHi={Math.max(glow(A, 'made0', 1.4), glow(A, 'mod2', 2))} serialHi={Math.max(glow(A, 'serial1', 1.8), glow(A, 'mod2', 2, 0.6))} sticker={b < 1 ? 0 : b > 1 ? 1 : A.p('tag1', 0.6, 0.15, easeInOut)} stickerFrom={[G.vx, G.y(2) - 7]} stickerHi={glow(A, 'label1', 1.8)} />
          <Txt x={P ? 420 : 320} y={P ? 176 : 276} s={fs} w={800} anchor="end">IDF2SW</Txt>
          {b === 2 && fi(A, 'show2') > 0.001 && <g opacity={fi(A, 'show2', 0.25)} data-obj="command"><rect x={P ? 162 : 104} y={P ? 158 : 312} width={P ? 168 : 172} height="34" rx="7" fill={BG} stroke={PRI} strokeWidth="2" /><Txt x={P ? 174 : 116} y={P ? 181 : 335} s={19} w={800} anchor="start" mono>{typ('show version', A.p('show2', 0.5, 0, lin))}</Txt></g>}
        </g>
      )}
      {b === 2 && <LabPill x={P ? 270 : 190} y={P ? 604 : 374} o={fi(A, 'show2', 0.3, 0.7)} hi={glow(A, 'show2', 1.4, 0.7)} />}
      {!P && b === 2 && A.on('gives2') && !reduced && [0, 1, 2].map(i => { const q = A.p('gives2', 0.8, i * 0.2, easeInOut), [x, y] = pointAlong([[284, 340], [338, 340], [338, G.y(i === 1 ? 1 : 0) - 7]], q); return q > 0 && q < 1 ? <Dot key={i} x={x} y={y} r={5} tone={PURPLE} /> : null })}

      {b === 3 && (
        <g>
          {P ? glowR(cfX - 5, 88, cfW + 10, 32, glow(A, 'conf3', 2.2), 6, WARN, 2) : glowR(cfXd - 5, 87, cfW + 10, 31, glow(A, 'conf3', 2.2), 6, WARN, 2)}
          {P
            ? [['configuration management', 112, 0, 24], ['database', 146, 24, 32]].map(([w, y, a, z]) => <Txt key={w} x={270} y={y} s={27} w={800}>{typ(w, (A.p('database3', 0.7, 0, lin) * 32 - a) / (z - a))}</Txt>)
            : <Txt x={480} y={110} s={26} w={800}>{typ('configuration management database', A.p('database3', 0.7, 0, lin))}</Txt>}
          <Tag x={270 + (P ? 0 : 210)} y={P ? 198 : 152} text="CMDB" s={P ? 26 : 24} w={900} o={fi(A, 'cmdb3', 0.2)} hi={glow(A, 'cmdb3', 1.6)} />
          <ConfigCard P={P} x={cg[0]} y={cg[1]} w={P ? 300 : 200} h={P ? 124 : 120} name="settings" n={3} bars={[1, 1, 1]} o={cgIn} />
          <Txt x={P ? 270 : 480} y={cg[1] + (P ? 160 : 152)} s={P ? 22 : 21} w={800} o={cgIn * fi(A, 'settings3', 0.25, 0.4)}>more than this</Txt>
          <Tag x={eq[0]} y={eq[3]} text="inventory" s={fs} w={800} o={fi(A, 'plus3', 0.25)} hi={glow(A, 'plus3', 1.4)} />
          <Txt x={eq[2]} y={eq[3]} s={24} w={800} o={fi(A, 'pieces3', 0.25)}>+</Txt>
          <Tag x={eq[1]} y={eq[3]} text="what depends on what" s={fs} w={800} pad={13} o={fi(A, 'pieces3', 0.25)} hi={glow(A, 'pieces3', 1.6)} />
          {[0, 1].map(i => <Wire key={`d${i}`} pts={ln(i)} p={A.p('pieces3', 0.5, 0.2 + i * 0.3)} w={2.2} dash o={1 - A.p(i ? 'phones3' : 'hangs3', 0.4)} />)}
          {[0, 1].map(i => <Wire key={i} pts={ln(i)} p={A.p(i ? 'phones3' : 'hangs3', 0.6)} w={3.4} hi={glow(A, i ? 'phones3' : 'hangs3', 1.8)} o={mix(1, 0.4, i ? down2 : 0)} dash={i === 1 && down2 > 0.5} />)}
          {/* the two ends of each link light up as it is named */}
          {glowR(D[0][0] - (P ? 95 : 78), D[0][1] - (P ? 36 : 30), P ? 190 : 156, P ? 72 : 60, glow(A, 'hangs3', 1.6, 0.5), 10, WARN, 3)}
          {glowR(D[1][0] - (P ? 95 : 78), D[1][1] - (P ? 36 : 30), P ? 190 : 156, P ? 72 : 60, Math.max(glow(A, 'hangs3', 1), glow(A, 'phones3', 1.6, 0.9)), 10, WARN, 3)}
          {glowR(D[2][0] - (P ? 100 : 74), D[2][1] - (P ? 36 : 28), P ? 200 : 148, P ? 72 : 56, glow(A, 'phones3', 1.4), 10, WARN, 3)}
          {[0, 1, 2].map(i => { const w = P ? 76 : 63, h = P ? 27 : 22, o = slot3(i); return o > 0.001 ? <rect key={`s${i}`} x={D[i][0] - w} y={D[i][1] - h} width={2 * w} height={2 * h} rx="9" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="7 6" opacity={0.85 * o} data-obj="empty place" /> : null })}
          <Dev type="switch" x={D[0][0]} y={D[0][1]} s={P ? 1.7 : 1.4} t={t} reduced={reduced} o={pc(0)} />
          <g opacity={pc(1)}>
            <g opacity={mix(1, 0.4, down)}><Dev type="switch" x={D[1][0]} y={D[1][1]} s={P ? 1.7 : 1.4} t={down > 0.5 ? 0 : t} reduced={reduced || down > 0.5} /></g>
            <XBadge x={D[1][0] + (P ? 90 : 74)} y={D[1][1] - (P ? 38 : 30)} s={P ? 1.3 : 1.1} o={down} />
          </g>
          <g opacity={pc(2) * mix(1, 0.4, down2)}>{(P ? [-64, 0, 64] : [-44, 0, 44]).map(dx => <g key={dx} transform={`translate(${D[2][0] + dx} ${D[2][1]}) scale(${P ? 1.4 : 1.05})`}><Glyph kind="deskphone" c={PRI} /></g>)}</g>
          {['CoreSW', 'IDF2SW', 'phones, floor 2'].map((w, i) => <Txt key={w} x={P ? D[i][0] + 116 : D[i][0]} y={P ? D[i][1] + 8 : D[i][1] + 54} s={P ? 24 : fs} w={800} anchor={P ? 'start' : 'middle'} o={pc(i)}>{P && i === 2 ? 'phones' : w}</Txt>)}
          {fi(A, 'call3') > 0.001 && [-1, 0, 1].map(i => <StoryGlyph key={i} kind="speech" x={D[2][0] + i * (P ? 64 : 46)} y={D[2][1] - (P ? 54 : 52) - (i ? 0 : 10)} s={P ? 1.35 : 1.25} o={pop(A, 'call3', Math.abs(i) * 0.12)} />)}
        </g>
      )}

      {b === 4 && (
        <g>
          <Tag x={chipM[0]} y={chipM[1] + 7} text="monitoring · chapter 3.2" o={fi(A, 'monitoring4', 0.25)} hi={glow(A, 'monitoring4', 1.4, 0.7)} s={fs} />
          <Tag x={chipS[0]} y={chipS[1] + 7} text="backup · next class" o={fi(A, 'backup4', 0.25)} hi={Math.max(glow(A, 'backup4', 1, 0.7), glow(A, 'class4', 1.8))} s={fs} />
          <Meter x={mAt[0]} y={mAt[1]} t={t} fast={fi(A, 'sec4')} reduced={reduced} o={fi(A, 'busy4', 0.25) * (1 - clamp((goA - 0.75) * 4))} />
          <XBadge x={door[0] + (P ? 26 : 34)} y={door[1] - 26} s={0.95} o={fi(A, 'busy4', 0.25, 0.8) * fo(A, 'monitoring4', 0.25)} tone="neutral" />
          <ConfigCard P={P} x={cAt[0] - 36} y={cAt[1] - 30} w={72} h={60} n={3} o={fi(A, 'set4', 0.25) * (1 - clamp((goB - 0.75) * 4))} />
          <XBadge x={door[0] + (P ? 26 : 34)} y={door[1] - 28} s={0.95} o={fi(A, 'set4', 0.25, 0.75) * fo(A, 'backup4', 0.25)} tone="neutral" />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// license: licenses, warranty, support
// ====================================================================================================================
const Coin = ({ x, y, s = 1, o = 1 }) => <g><circle cx={x} cy={y} r={11 * s} fill={SURF} opacity={o} /><StoryGlyph kind="coin" x={x} y={y} s={s} o={o} /></g>
const Chair = ({ x, y, c = PRI, dash, o = 1 }) => (o > 0.001 ? <path d={`M ${x - 9} ${y - 16} L ${x - 9} ${y + 3} L ${x + 9} ${y + 3} M ${x - 9} ${y + 3} L ${x - 9} ${y + 13} M ${x + 9} ${y + 3} L ${x + 9} ${y + 13}`} fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? '3 4' : undefined} opacity={o} /> : null)
// a see-through shield, so what it protects stays visible; its name sits in its point
function BigShield({ x, y, w, h, label, o = 1, hi = 0, dx = 0 }) {
  if (!(o > 0.001)) return null
  const a = x - w / 2 + dx, c = x + w / 2 + dx, t0 = y - h / 2, bt = y + h / 2, m = x + dx
  const d = `M ${m} ${t0} Q ${m + w * 0.28} ${t0 + h * 0.09} ${c} ${t0 + h * 0.08} L ${c} ${t0 + h * 0.52} Q ${c - w * 0.03} ${t0 + h * 0.84} ${m} ${bt} Q ${a + w * 0.03} ${t0 + h * 0.84} ${a} ${t0 + h * 0.52} L ${a} ${t0 + h * 0.08} Q ${m - w * 0.28} ${t0 + h * 0.09} ${m} ${t0} Z`
  return <g opacity={o} data-obj={`shield ${label}`}>{hi > 0.001 && <path d={d} fill="none" stroke={WARN} strokeWidth="11" opacity={0.3 * hi} strokeLinejoin="round" />}<path d={d} fill={tint(PURPLE, 7)} stroke={PURPLE} strokeWidth="2.8" strokeLinejoin="round" /></g>
}
function LicenseSupport({ A, P }) {
  const t = A.t, b = A.b, reduced = A.reduced, fs = fsOf(P)
  const page = P ? [28, 90, 512, 560] : [120, 84, 840, 440]
  const pageO = b < 2 ? 1 : b === 2 ? fo(A, '#2', 0.4, 0.1) : 0
  const cx = P ? 270 : 480
  const X0 = P ? 50 : 160, X1 = P ? 490 : 800
  const b0o = b === 0 ? 1 : b === 1 ? fo(A, '#1', 0.4, 0.2) : 0
  const yPer = P ? 252 : 236, nB = P ? 4 : 5, bw = (X1 - X0 - 10 * (nB - 1)) / nB, yB = P ? 404 : 330, hB = P ? 66 : 56
  const blockP = i => (i === 0 ? fi(A, 'subscription0', 0.35, 0.1) : i < nB - 1 ? fi(A, 'renew0', 0.35, (i - 1) * 0.35) : fi(A, 'stop0', 0.35))
  // ---- b1: seats
  const seat = i => (P ? [62 + 46.2 * (i % 10), i < 10 ? 300 : 356] : [180 + (600 / 19) * i, 298])
  const extra = i => (P ? [388 + 34 * i, 426] : [690 + 34 * i, 372])
  const seatO = i => (b === 1 ? fi(A, 'twenty1', 0.25, i * 0.03) : 0)
  const sit = i => (b === 1 ? A.p('twentythree1', 0.35, i * 0.035, easeInOut) : 0)
  const less = b === 1 ? A.p('twelve1', 0.4) : 0
  const mag = b === 1 ? A.p('audit1', 0.7, 0, easeInOut) : 0
  const magAt = lerpPt(P ? [80, 420] : [220, 372], [extra(1)[0], extra(1)[1] + (P ? 10 : 2)], mag), mr = P ? 62 : 57
  // ---- b2: the firewall
  const fw = P ? [270, 280] : [480, 250], lane = P ? [44, 496] : [150, 810]
  const b2o = b === 2 ? fi(A, '#2', 0.4, 0.5) : b === 3 ? fo(A, '#3', 0.4) : 0
  const ago = secs(A.since('#2')), speed = P ? 130 : 180, span = lane[1] - lane[0]
  const tEnd = b === 2 ? t : 0
  const dots = b === 2 ? Array.from({ length: 5 }, (_, i) => { const q = (((reduced ? 0 : tEnd * speed) + (i * span) / 5) % span) / span; return [lane[0] + span * q, q] }) : []
  const learnS = A.since('learns2'), stopS = secs(A.since('renews2'))
  const cards = b === 2 && Number.isFinite(learnS) && learnS > 0 ? Array.from({ length: 12 }, (_, i) => ({ i, q: (learnS - i * 0.95) / 0.8, born: i * 0.95 })).filter(c => c.q > 0 && c.q < 1 && !(A.on('renews2') && c.born > learnS - stopS)) : []
  const walk = b === 2 ? A.p('walk2', 1.7, 0.1, lin) : 0
  const calY = P ? 118 : 104
  // ---- b3: warranty and contract
  const hw = P ? [270, 180] : [300, 236]
  const unbox = b === 3 ? A.p('hardware3', 0.9, 0.1, easeInOut) : 0
  const b3o = b === 3 ? fi(A, '#3', 0.4, 0.3) : b === 4 ? fo(A, 'business4', 0.3, -0.5) : 0
  const failK = b === 3 ? clamp(A.p('fai3', 0.3) - A.p('fai3', 0.4, 1.5)) : 0
  const w1 = P ? [212, 176] : [240, 212], w2 = P ? [304, 226] : [336, 290]
  const ex = P ? [[100, 336], [270, 336], [440, 336]] : [[570, 160], [570, 240], [570, 320]]
  const b3at = P ? 'translate(270 336) scale(1.15) translate(-270 -236)' : `translate(${mix(180, 0, A.p('updates3', 0.6, -0.3, easeInOut))} 18)` // desktop: in the middle until the extras need the room
  // ---- b4: how fast
  const wk = P ? [28, 172, 512, 264] : [80, 142, 880, 228], cw = (wk[2] - wk[0]) / 4
  const cellX = i => wk[0] + cw * (i + 0.5)
  const roll = b === 4 ? A.p('monday4', 1.1, -0.35, easeInOut) : 0
  const ck = P ? [270, 464] : [480, 388], cr = P ? 84 : 78, lev2 = P ? 350 : 296
  const b4y = (P ? 116 : 96) * (1 - (b === 4 ? A.p('clock4', 0.5, -0.45, easeInOut) : 0)) // one level: in the middle; two: one above the other
  const run = b === 4 ? A.p('three4', 0.8, 0, easeInOut) : 0
  const arc = b === 4 ? A.p('fr4', 0.7) : 0
  const hand = h => { const a = ((h / 12) * 360 - 90) * (Math.PI / 180); return [Math.cos(a), Math.sin(a)] }
  const sector = k => { const a = hand(3), e = 3 + 4 * k, z = hand(e); return `M ${ck[0]} ${ck[1]} L ${ck[0] + cr * a[0]} ${ck[1] + cr * a[1]} A ${cr} ${cr} 0 ${k > 1.5 ? 1 : 0} 1 ${ck[0] + cr * z[0]} ${ck[1] + cr * z[1]} Z` }
  // ---- b5: the call
  const bub = P ? [44, 172, 496, 246] : [280, 158, 680, 232]
  const blanks = P ? [[146, 218], [372, 218]] : [[386, 204], [574, 204]]
  const src5 = P ? [[214, 114], [214, 142]] : [[400, 120], [650, 120]]
  const fly = i => A.p(i ? 'contract5' : 'serial5', 0.6, 0.1, easeInOut)
  const form = P ? [72, 262, 468, 346] : [270, 246, 690, 338]
  const ship = b === 5 ? A.p('ship5', 1.1, 0, easeInOut) : 0
  const shipY = P ? 412 : 396
  const b5y = mix(P ? 150 : 110, P ? 56 : 0, b === 5 ? A.p('rma5', 0.5, -0.3, easeInOut) : 0)
  return (
    <g>
      <Track A={A} P={P} teaching={2} done={2} />
      <DocSheet P={P} box={page} kind="blank" title="licenses" o={pageO}>
        <rect x={page[0] + 12} y={page[1] + 4} width="30" height="35" fill={SURF} /><ShopGlyph kind="key" x={page[0] + 27} y={page[1] + 21} s={0.72} />
      </DocSheet>
      {b0o > 0.001 && (
        <g opacity={b0o}>
          <g opacity={fi(A, 'permission0')} transform={`translate(${cx - 96} ${P ? 168 : 158})`}><ShopGlyph kind="key" x={0} y={0} s={1.1} /></g>
          <Txt x={cx - 60} y={P ? 175 : 165} s={fs} w={800} anchor="start">{typ('permission to use', tp(A, 'permission0', 'permission to use'))}</Txt>
          <Txt x={X0} y={yPer - 22} s={fs} w={800} anchor="start">{typ('perpetual', tp(A, 'perpetual0', 'perpetual'))}</Txt>
          <Wire pts={[[X0 + 16, yPer], [X1 - 8, yPer]]} p={A.p('perpetual0', 1.2, 0.1, easeInOut)} w={8} c={PURPLE} hi={glow(A, 'perpetual0', 1.8)} />
          {A.p('perpetual0', 1.2, 0.1) > 0.98 && <path d={`M ${X1 - 16} ${yPer - 12} L ${X1 - 2} ${yPer} L ${X1 - 16} ${yPer + 12}`} fill="none" stroke={PURPLE} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />}
          <Coin x={X0 + 16} y={mix(yPer - 46, yPer, A.p('buy0', 0.4, 0, x => x * x))} s={1.15} o={fi(A, 'buy0', 0.12)} />
          <Tag x={cx} y={yPer + (P ? 38 : 36)} text="+ support" dash o={fi(A, 'extra0', 0.25)} hi={glow(A, 'extra0', 1.6)} s={fs} />
          <Coin x={cx + 72} y={yPer + (P ? 32 : 30)} s={0.85} o={pop(A, 'extra0', 0.2)} />
          <Txt x={X0} y={yB - 14} s={fs} w={800} anchor="start">{typ('subscription', tp(A, 'subscription0', 'subscription'))}</Txt>
          {Array.from({ length: nB }, (_, i) => {
            const p = blockP(i), x = X0 + i * (bw + 10), end = i === nB - 1
            if (!(p > 0.001)) return null
            return <g key={i} opacity={p}><rect x={x} y={yB} width={bw} height={hB} rx="8" fill={end ? tint(WARN, 10) : tint(PURPLE, 22)} stroke={end ? WARN : PURPLE} strokeWidth="2.4" strokeDasharray={end ? '7 6' : undefined} />
              <Txt x={x + bw / 2} y={yB + hB - (end && !P ? 9 : 14)} s={fs} w={700}>{end ? 'stop' : `year ${i + 1}`}</Txt>
              {!end && <Coin x={x + bw / 2} y={mix(yB - 34, yB + (P ? 19 : 14), A.p(i ? 'renew0' : 'subscription0', 0.35, (i ? (i - 1) * 0.35 : 0.1) + 0.15, x => x * x))} s={0.85} />}
              {end && <Txt x={x + bw / 2} y={yB + (P ? 28 : 20)} s={fs} w={900}>features</Txt>}</g>
          })}
        </g>
      )}
      {b === 1 && (
        <g>
          {[['per device', 'device1'], ['per user', 'user1'], ['per feature', 'feature1']].map(([w, c], i) => {
            const x = P ? [108, 270, 432][i] : [260, 480, 700][i], y = P ? 170 : 166, o = fi(A, c, 0.3)
            return <g key={c} opacity={o}>{glowR(x - 48, y - 26, 96, 50, glow(A, c, 1.3), 10)}{i === 0 ? <Dev type="switch" x={x} y={y} s={0.95} t={t} reduced={reduced} /> : i === 1 ? <PersonGlyph x={x} y={y} s={1.35} /> : <StoryGlyph kind="gear" x={x} y={y} s={1.35} />}<Txt x={x} y={y + 50} s={fs} w={700}>{w}</Txt></g>
          })}
          <Txt x={X0 + (P ? 0 : 10)} y={P ? 266 : 262} s={fs + 1} w={800} anchor="start" o={fi(A, 'twenty1', 0.2)}>paid: 20</Txt>
          <Txt x={X1 - (P ? 0 : 10)} y={P ? 266 : 262} s={fs + 1} w={800} anchor="end" o={fi(A, 'twentythree1', 0.2) * (1 - clamp(less * 3))}>used: 23</Txt>
          <Txt x={X1 - (P ? 0 : 10)} y={P ? 266 : 262} s={fs + 1} w={800} anchor="end" o={clamp(less * 3 - 1.5)}>used: 12</Txt>
          {(() => { const o = fi(A, 'seat1', 0.25) * (P ? 1 : fo(A, 'audit1', 0.25)), x = P ? 96 : 188, y = P ? 522 : 384; return o > 0.001 ? <g opacity={o} data-obj="one seat">{glowR(x - 20, y - 24, boldW('= one user, or one device', fs) + 52, 46, glow(A, 'seat1', 1.8), 9)}<Chair x={x} y={y} /><Txt x={x + 22} y={y + 7} s={fs} w={800} anchor="start">= one user, or one device</Txt></g> : null })()}
          {Array.from({ length: 20 }, (_, i) => { const [x, y] = seat(i), q = sit(i), gone = i >= 12 ? less : 0; return <g key={i}><Chair x={x} y={y} o={seatO(i)} c={gone > 0.5 ? SEC : PRI} dash={gone > 0.5} />{q > 0.001 && gone < 1 && <circle cx={x + 2} cy={mix(y - 40, y - 7, q)} r="8" fill={PRI} opacity={clamp(q * 3) * (1 - gone)} />}</g> })}
          {[0, 1, 2].map(i => { const q = sit(20 + i), [x, y] = extra(i); return q > 0.001 && less < 1 ? <g key={i} opacity={clamp(q * 3) * (1 - less)}>{glowR(x - 12, mix(y - 40, y, q) - 12, 24, 24, glow(A, 'audit1', 2.2, 0.7), 12, WARN, 3)}<circle cx={x} cy={mix(y - 40, y, q)} r="8" fill={WARN} /></g> : null })}
          {!P && <Txt x={612} y={379} s={fs} w={700} anchor="end" o={sit(22) * (1 - less)}>3 with no seat</Txt>}
          {P && <Txt x={318} y={433} s={fs} w={700} anchor="end" o={sit(22) * (1 - less)}>3 with no seat</Txt>}
          {mag > 0.001 && <g opacity={clamp(mag * 5) * (1 - less)} fill="none" stroke={PRI} strokeWidth="3.4" strokeLinecap="round" data-obj="magnifier"><circle cx={magAt[0]} cy={magAt[1]} r={mr} strokeWidth="3" fill="none" /><path d={`M ${magAt[0] - mr * 0.72} ${magAt[1] + mr * 0.72} L ${magAt[0] - mr} ${magAt[1] + mr * 0.97}`} strokeWidth="6" /></g>}
          {Array.from({ length: 8 }, (_, k) => { const q = A.p('wasting1', 0.6, k * 0.09, x => x * x), [x, y] = seat(12 + k); return q > 0.001 ? <Coin key={k} x={x} y={mix(y, P ? 440 : 396, q)} s={P ? 1 : 0.92} o={clamp(q * 4)} /> : null })}
        </g>
      )}

      {b2o > 0.001 && (
        <g opacity={b2o} transform={P ? 'translate(0 40)' : 'translate(0 14)'}>
          <Wire pts={[[lane[0], fw[1]], [lane[1], fw[1]]]} w={2.4} dash />
          <Txt x={lane[0] - (P ? 14 : 30)} y={fw[1] + (P ? 64 : 58)} s={fs} w={700} anchor="start">internet</Txt>
          <Txt x={lane[1] + (P ? 14 : 30)} y={fw[1] + (P ? 64 : 58)} s={fs} w={700} anchor="end">clinic</Txt>
          {dots.map(([x], i) => <Dot key={i} x={x} y={fw[1]} o={clamp(ago * 2)} r={6} tone={PRI} />)}
          <g transform={`translate(${fw[0]} ${fw[1]}) scale(1.7) translate(${-fw[0]} ${-fw[1]})`}><Firewall x={fw[0]} y={fw[1]} /></g>
          {glowR(fw[0] - 58, fw[1] - 41, 116, 82, glow(A, 'firewall2', 1.6), 8)}
          <Txt x={fw[0]} y={fw[1] + 66} s={fs} w={800}>firewall</Txt>
          <Tag x={fw[0]} y={calY} text="signature subscription" s={fs} o={fi(A, 'sub2', 0.25)} hi={glow(A, 'sub2', 1.6)} tone={A.on('renews2') ? 'warn' : undefined} dash={A.on('renews2')} />
          {['one signature =', 'a known attack,', 'described'].map((w, i) => <Txt key={w} x={fw[0] - 36} y={calY + 40 + 24 * i} s={fs} w={i ? 700 : 800} fill={i ? PRI : PURPLE} anchor="end" o={fi(A, 'learns2', 0.3, 0.2 + i * 0.25) * fo(A, 'renews2', 0.3)}>{w}</Txt>)}
          {fi(A, 'nosig2') > 0.001 && (() => { const y = mix(calY + 22, calY + 44, A.p('nosig2', 0.4, 0, easeInOut)); return <g opacity={fi(A, 'nosig2', 0.2)} data-obj="signature"><g transform={`translate(${fw[0]} ${y})`}><rect x="-22" y="-13" width="44" height="26" rx="4" fill={SURF} stroke={SEC} strokeWidth="2.2" strokeDasharray="5 4" /><path d="M -14 -4 L 2 -4 M -14 4 L 8 4" stroke={SEC} strokeWidth="2.6" /></g><XBadge x={fw[0] + 24} y={y + 12} s={0.72} tone="neutral" /></g> })()}
          {A.on('sub2') && <Wire pts={[[fw[0], calY + 12], [fw[0], fw[1] - 46]]} w={2.2} dash o={fi(A, 'sub2') * mix(1, 0.35, fi(A, 'renews2'))} />}
          {cards.map(({ i, q }) => <g key={i} opacity={clamp(q * 5) * clamp((1 - q) * 5)} transform={`translate(${fw[0]} ${mix(calY + 22, fw[1] - 48, q)})`} data-obj="signature"><rect x="-22" y="-13" width="44" height="26" rx="4" fill={SURF} stroke={PURPLE} strokeWidth="2.2" /><path d="M -14 -4 L 2 -4 M -14 4 L 8 4" stroke={SEC} strokeWidth="2.6" /><circle cx="13" cy="-3" r="4" fill={PURPLE} /></g>)}
          {fi(A, 'renews2') > 0.001 && <g opacity={fi(A, 'renews2')}><Tag x={fw[0] + (P ? 138 : 148)} y={calY} text="expired" tone="warn" anchor="start" hi={glow(A, 'renews2', 1.6)} s={fs} /></g>}
          <g opacity={fi(A, 'fine2') * (1 - clamp((walk - 0.6) * 5))}><OkDot x={lane[1] - (P ? 52 : 90)} y={fw[1] - 34} r={14} o={1} /><Burst x={lane[1] - (P ? 52 : 90)} y={fw[1] - 34} s={A.since('fine2')} r={24} color={OK} reduced={reduced} /></g>
          {walk > 0.001 && (() => { const x = mix(lane[0], lane[1] - 10, walk); return <g data-obj="new attack"><circle cx={x} cy={fw[1]} r="19" fill={WARN} opacity="0.25" /><circle cx={x} cy={fw[1]} r="12" fill={BG} stroke={WARN} strokeWidth="3" /><path d={`M ${x - 7} ${fw[1] + 6} L ${x + 6} ${fw[1] - 7} M ${x - 2} ${fw[1] + 9} L ${x + 9} ${fw[1] - 2}`} stroke={WARN} strokeWidth="3" /></g> })()}
          <Tag x={lane[1] - (P ? 40 : 60)} y={fw[1] - (P ? 78 : 72)} text="new attack" tone="warn" o={clamp((walk - 0.85) * 8)} s={fs} anchor={P ? 'end' : 'middle'} />
          {fi(A, 'date2') > 0.001 && (() => { const q = fi(A, 'date2', 0.35), W = 300, x0 = cx - W / 2, y0 = (P ? 480 : 414) + (1 - q) * 16; return <g opacity={q} data-obj="inventory strip">{glowR(x0, y0, W, 52, Math.max(glow(A, 'date2', 4) * 0.8), 10)}<rect x={x0} y={y0} width={W} height="52" rx="10" fill={SURF} stroke={PRI} strokeWidth="2.2" /><DocIcon kind="inventory" x={x0 + 32} y={y0 + 26} s={0.8} /><BTxt x={x0 + 64} y={y0 + 33} text="renew by ▮▮▮▮▮▮" s={fs + 1} w={800} /></g> })()}
        </g>
      )}

      {b3o > 0.001 && (
        <g opacity={b3o} transform={b3at}>
          <BigShield x={hw[0]} y={hw[1] + (P ? 2 : 8)} w={w2[0]} h={w2[1]} label="contract" o={fi(A, 'contract3', 0.4)} dx={(1 - A.p('contract3', 0.6, 0, easeInOut)) * -50} hi={glow(A, 'contract3', 1.8)} />
          <BigShield x={hw[0]} y={hw[1]} w={w1[0]} h={w1[1]} label="warranty" o={fi(A, 'warranty3', 0.4)} dx={(1 - A.p('warranty3', 0.6, 0, easeInOut)) * -50} hi={glow(A, 'warranty3', 1.8)} />
          {(() => { const W = P ? 150 : 176, H = 38, y0 = hw[1] - 34 + (1 - unbox) * 46, bx = P ? 88 : 102, by = hw[1] + 8, bo = 1 - A.p('warranty3', 0.35); return <g><g opacity={clamp(unbox * 5)}><RackArt kind="switch" x0={hw[0] - W / 2} x1={hw[0] + W / 2} y0={y0} h={H} lights={1 - failK} dim={failK * 0.8} t={t} reduced={reduced} />{glowR(hw[0] - W / 2, y0, W, H, failK * 0.9, 4)}</g>
            {bo > 0.001 && <g opacity={bo} data-obj="box"><path d={`M ${hw[0] - bx} ${by} L ${hw[0] - bx} ${by + 56} L ${hw[0] + bx} ${by + 56} L ${hw[0] + bx} ${by} Z`} fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" /><path d={`M ${hw[0] - bx} ${by} L ${hw[0] - bx - 20} ${by - 14} M ${hw[0] + bx} ${by} L ${hw[0] + bx + 20} ${by - 14}`} stroke={PRI} strokeWidth="2.4" strokeLinecap="round" /><Txt x={hw[0]} y={by + 36} s={fs} w={800}>new</Txt></g>}</g> })()}
          <Burst x={hw[0]} y={hw[1] - 15} s={A.since('fai3') - 1.6} r={70} color={OK} reduced={reduced} />
          <Txt x={hw[0]} y={hw[1] + (P ? 32 : 38)} s={fs} w={800} o={fi(A, 'warranty3', 0.3, 0.2)}>warranty</Txt>
          {fi(A, 'dat3') > 0.001 && <g opacity={fi(A, 'dat3')} data-obj="until">{(() => { const y = hw[1] - (P ? 62 : 70), W = 130; return <g>{glowR(hw[0] - W / 2, y - 14, W, 28, glow(A, 'dat3', 1.6), 7, WARN, 2)}<rect x={hw[0] - W / 2} y={y - 14} width={W} height="28" rx="7" fill={SURF} stroke={PRI} strokeWidth="1.9" /><BTxt x={hw[0]} y={y + 6} text="until ▮▮▮▮" s={19} anchor="middle" /></g> })()}</g>}
          <Tag x={hw[0]} y={hw[1] + (P ? 100 : 128)} text="support contract" s={fs} o={fi(A, 'contract3', 0.3, 0.3)} hi={b === 4 ? glow(A, 'level4', 1.6) : 0} />
          <Coin x={hw[0] + (P ? 112 : 118)} y={hw[1] + (P ? 93 : 121)} s={1} o={pop(A, 'contract3', 0.5)} />
          {[['updates', 'updates3'], ['engineers', 'engineers3'], ['faster', 'faster3']].map(([w, c], i) => {
            const [x, y] = ex[i], o = fi(A, c, 0.3)
            return o > 0.001 ? <g key={c} opacity={o} data-obj={w}>{glowR(x - 26, y - 24, 52, 48, Math.max(glow(A, c, 1.5), i === 2 && b === 4 ? glow(A, '#4', 1.6, 0.3) : 0), 10)}{i === 0 ? <g transform={`translate(${x} ${y}) scale(1.05)`}><Glyph kind="update31" c={PRI} /></g> : i === 1 ? <g><PersonGlyph x={x} y={y + 2} s={1.3} /><path d={`M ${x - 11} ${y - 7} A 11 12 0 0 1 ${x + 11} ${y - 7} M ${x + 11} ${y - 7} L ${x + 11} ${y - 1} L ${x + 4} ${y + 1}`} fill="none" stroke={PURPLE} strokeWidth="3" strokeLinecap="round" /></g> : <ShopGlyph kind="truck" x={x} y={y} s={1.2} />}<Txt x={P ? x : x + 40} y={P ? y + 46 : y + 7} s={fs} w={800} anchor={P ? 'middle' : 'start'}>{w}</Txt></g> : null
          })}
        </g>
      )}
      {b === 4 && (
        <g transform={`translate(0 ${b4y})`}>
          <g opacity={fi(A, 'business4', 0.3, -0.25)}>
            <Tag x={wk[2] - 8} y={wk[1] - 20} text="IDF2SW's level" anchor="end" s={fs} w={800} o={fi(A, 'ours4', 0.25)} hi={glow(A, 'ours4', 1.8)} />
            <Txt x={wk[0]} y={wk[1] - 18} s={fs + 2} w={800} anchor="start">{typ('next business day', tp(A, 'business4', 'next business day'))}</Txt>
            {['Fri', 'Sat', 'Sun', 'Mon'].map((d, i) => <g key={d}>{glowR(cellX(i) - cw / 2 + 4, wk[1] + 3, cw - 8, wk[3] - wk[1] - 6, i === 0 ? glow(A, 'friday4', 1.4) : i === 3 ? glow(A, 'monday4', 1.6, 0.6) : 0, 6, WARN, 0)}<rect x={wk[0] + cw * i} y={wk[1]} width={cw} height={wk[3] - wk[1]} fill={i === 1 || i === 2 ? tint(SEC, 14) : SURF} stroke={PRI} strokeWidth="2" /><Txt x={wk[0] + cw * i + 12} y={wk[1] + 24} s={fs} w={700} anchor="start" fill={i === 1 || i === 2 ? SEC : PRI}>{d}</Txt></g>)}
            <g opacity={fi(A, 'friday4', 0.25)} transform={`translate(${cellX(0) + cw * 0.3} ${wk[1] + 34}) scale(0.95)`}><Glyph kind="phone" c={PRI} /></g>
            {roll > 0.001 && <g><Wire pts={[[cellX(0) + 6, wk[3] - 10], [mix(cellX(0), cellX(3), roll), wk[3] - 10]]} w={2} dash /><ShopGlyph kind="truck" x={mix(cellX(0), cellX(3), roll)} y={wk[3] - 28} s={1.15} /></g>}
            <OkDot x={cellX(3) + cw * 0.36} y={wk[1] + 20} r={11} o={fi(A, 'monday4', 0.25, 0.7)} />
          </g>
          {fi(A, 'clock4') > 0.001 && (
            <g opacity={fi(A, 'clock4', 0.3)}>
              <Txt x={wk[0]} y={lev2} s={fs + 2} w={800} anchor="start">{typ('24×7 · 4 hours', tp(A, 'clock4', '24×7 · 4 hours'))}</Txt>
              {[0, 1].map(i => <Coin key={i} x={wk[0] + 178 + i * 30} y={lev2 - 7} s={1.05} o={pop(A, 'more4', i * 0.2)} />)}
              <circle cx={ck[0]} cy={ck[1]} r={cr} fill={SURF} stroke={PRI} strokeWidth="2.8" />
              {arc > 0.001 && <path d={sector(arc)} fill={tint(PURPLE, 40)} stroke={PURPLE} strokeWidth="2.4" />}
              {Array.from({ length: 12 }, (_, i) => { const [a, c] = hand(i); return <line key={i} x1={ck[0] + a * (cr - 9)} y1={ck[1] + c * (cr - 9)} x2={ck[0] + a * (cr - 3)} y2={ck[1] + c * (cr - 3)} stroke={PRI} strokeWidth={i % 3 ? 2 : 3.4} /> })}
              {(() => { const [a, c] = hand(mix(3, 7, run)), m = run * 4 * 2 * Math.PI - Math.PI / 2; return <g stroke={PRI} strokeLinecap="round"><line x1={ck[0]} y1={ck[1]} x2={ck[0] + a * cr * 0.52} y2={ck[1] + c * cr * 0.52} strokeWidth="5" /><line x1={ck[0]} y1={ck[1]} x2={ck[0] + Math.cos(m) * cr * 0.72} y2={ck[1] + Math.sin(m) * cr * 0.72} strokeWidth="3" /></g> })()}
              <circle cx={ck[0]} cy={ck[1]} r="4.5" fill={PRI} />
              {A.on('three4') && <g><StoryGlyph kind="moon" x={ck[0] - cr - (P ? 96 : 104)} y={ck[1] - 6} s={0.95} o={fi(A, 'three4', 0.2)} /><Txt x={ck[0] - cr - 16} y={ck[1] + 2} s={fs} w={800} anchor="end" o={fi(A, 'three4', 0.2)}>3 a.m.</Txt></g>}
              {run > 0.001 && (() => { const x = ck[0] + cr + (P ? 78 : 130), q = A.p('three4', 0.4, 0.3, x => x * x), y = mix(ck[1] - 60, ck[1] + 6, q); return <g opacity={clamp(q * 5)} data-obj="new switch"><rect x={x - 46} y={y - 22} width="92" height="46" rx="4" fill={SURF} stroke={PRI} strokeWidth="2.4" /><path d={`M ${x - 46} ${y - 8} L ${x + 46} ${y - 8}`} stroke={PRI} strokeWidth="1.8" /><Txt x={x} y={y + 15} s={fs} w={800}>new</Txt><OkDot x={x + 44} y={y - 22} r={11} o={A.p('three4', 0.2, 0.7)} /></g> })()}
            </g>
          )}
        </g>
      )}

      {b === 5 && (
        <g>
          <g transform={`translate(0 ${b5y})`}>
          {(() => { const q = fi(A, 'vendor5', 0.35), dx = (1 - q) * -40; return q > 0.001 ? <g opacity={q} transform={`translate(${dx} 0)`} data-obj="record strip"><rect x={P ? 28 : 120} y="88" width={P ? 484 : 720} height={P ? 66 : 48} rx="9" fill={SURF} stroke={PRI} strokeWidth="2.2" /><DocIcon kind="inventory" x={P ? 54 : 148} y={P ? 121 : 112} s={0.76} /><Txt x={P ? 80 : 174} y={P ? 127 : 119} s={fs} w={800} anchor="start">IDF2SW</Txt>
            <Txt x={P ? 180 : 278} y={P ? 113 : 119} s={fs} w={600} anchor="start" fill={SEC}>serial</Txt><BTxt x={P ? 276 : 346} y={P ? 113 : 119} text="▮▮▮▮▮▮▮▮" s={fs} />
            <Txt x={P ? 180 : 500} y={P ? 142 : 119} s={fs} w={600} anchor="start" fill={SEC}>contract</Txt><BTxt x={P ? 276 : 594} y={P ? 142 : 119} text="▮▮▮▮▮▮" s={fs} /></g> : null })()}
          {fi(A, 'vendor5', 0.35, 0.35) > 0.001 && (
            <g opacity={fi(A, 'vendor5', 0.35, 0.35)} data-obj="vendor asks">
              <path d={`M ${bub[0] + 12} ${bub[1]} L ${bub[2] - 12} ${bub[1]} Q ${bub[2]} ${bub[1]} ${bub[2]} ${bub[1] + 12} L ${bub[2]} ${bub[3] - 12} Q ${bub[2]} ${bub[3]} ${bub[2] - 12} ${bub[3]} L ${bub[0] + 12} ${bub[3]} Q ${bub[0]} ${bub[3]} ${bub[0]} ${bub[3] - 12} L ${bub[0]} ${bub[1] + 12} Q ${bub[0]} ${bub[1]} ${bub[0] + 12} ${bub[1]} Z`} fill={SURF} stroke={PURPLE} strokeWidth="2.4" />
              {!P && <g><path d={`M ${bub[0]} ${bub[1] + 26} L ${bub[0] - 18} ${bub[1] + 36} L ${bub[0]} ${bub[1] + 46}`} fill={SURF} stroke={PURPLE} strokeWidth="2.4" strokeLinejoin="round" /><PersonGlyph x={bub[0] - 54} y={bub[1] + 32} s={1.4} /><Txt x={bub[0] - 54} y={bub[1] + 74} s={fs} w={700}>vendor</Txt></g>}
              {blanks.map(([x, y], i) => <g key={i}><Txt x={x} y={bub[1] + 26} s={fs} w={800}>{i ? 'contract?' : 'serial?'}</Txt><rect x={x - 66} y={y - 8} width="132" height="28" rx="6" fill={BG} stroke={fly(i) > 0.98 ? OK : SEC} strokeWidth="2" strokeDasharray={fly(i) > 0.98 ? undefined : '6 5'} />{fly(i) > 0.001 && (() => { const [fx, fy] = lerpPt([src5[i][0] + (P ? 100 : 0), src5[i][1] - 7], [x, y + 6], fly(i)); return <rect x={fx - 46} y={fy - 7} width="92" height="15" rx="3" fill={tint(PRI, 62)} /> })()}<OkDot x={x + 66} y={y - 8} r={10} o={A.p(i ? 'contract5' : 'serial5', 0.2, 0.7)} /></g>)}
            </g>
          )}
          {fi(A, 'rma5') > 0.001 && (
            <g opacity={fi(A, 'rma5')} data-obj="RMA form">
              {glowR(form[0], form[1], form[2] - form[0], form[3] - form[1], glow(A, 'rma5', 1.5), 10)}
              <rect x={form[0]} y={form[1]} width={form[2] - form[0]} height={form[3] - form[1]} rx="8" fill={SURF} stroke={PRI} strokeWidth="2.4" />
              <Txt x={form[0] + 24} y={form[1] + 38} s={P ? 26 : 28} w={900} anchor="start">RMA</Txt>
              <Txt x={form[0] + 24} y={form[1] + (P ? 70 : 74)} s={fs} w={700} anchor="start">{typ('return merchandise authorization', A.p('return5', 0.7, 0, lin))}</Txt>
              {fi(A, 'appr4', 0.15) > 0.001 && <g opacity={fi(A, 'appr4', 0.15)} transform={`rotate(-5 ${form[2] - 90} ${form[1] + 30})`}><rect x={form[2] - 154} y={form[1] + 12} width="128" height="34" rx="6" fill={tint(OK, 12)} stroke={OK} strokeWidth="3" /><Txt x={form[2] - 90} y={form[1] + 36} s={fs + 1} w={900}>approved</Txt></g>}
            </g>
          )}
          <Burst x={form[2] - 90} y={form[1] + 28} s={A.since('appr4')} r={60} color={OK} reduced={reduced} />
          {ship > 0.001 && [0, 1].map(i => {
            const W = P ? 128 : 150, x = i ? mix(P ? 440 : 800, cx, ship) : mix(cx, P ? 100 : 160, ship), o = i ? clamp(ship * 3) : 1 - clamp((ship - 0.6) * 2.5)
            return o > 0.001 ? <g key={i} opacity={o}><RackArt kind="switch" x0={x - W / 2} x1={x + W / 2} y0={shipY - 18} h={34} lights={i} dim={i ? 0 : 0.8} t={t} reduced={reduced} /><Txt x={x} y={shipY - 26} s={fs} w={800}>{i ? 'new' : 'old'}</Txt></g> : null
          })}
          </g>
          <NightBoard P={P} form="single" cards={[null, null, { p: fi(A, 'short5', 0.35), ok: fi(A, 'short5', 0.25, 0.3), hi: glow(A, 'short5', 1.8, 0.3) }]} />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// flaw: are we affected?
// ====================================================================================================================
// a version in three boxed parts; `eq` = an "=" on the seam with the tile below
function VersionTile({ x, y, w, parts, h = 30, o = 1, hi = [], P }) {
  if (!(o > 0.001)) return null
  return <g opacity={o} data-obj="version">{parts.map((q, i) => { const x0 = x + i * (w + 12); return <g key={i}>{glowR(x0, y - h / 2, w, h, hi[i] || 0, 6, WARN, 2)}<rect x={x0} y={y - h / 2} width={w} height={h} rx="6" fill={SURF} stroke={PRI} strokeWidth="2" /><Txt x={x0 + w / 2} y={y + 7} s={P ? 21 : 22} w={900}>{q}</Txt>{i < parts.length - 1 && <circle cx={x0 + w + 6} cy={y + 9} r="2.6" fill={PRI} />}</g> })}</g>
}
// the exam pin's picture: the record that answers, and the two kinds of license
function FlawRecap({ A, P, t, reduced, o }) {
  if (!(o > 0.001)) return null
  const fs = fsOf(P), box = P ? [28, 84, 512, 232] : [40, 92, 560, 250]
  const cols = P ? [46, 150, 288] : [60, 170, 340], hy = box[1] + 66, ry = [hy + 32, hy + 64].map(y => y + (P ? -2 : 2))
  const bx = P ? 186 : 600, ex = P ? 496 : 900, py = P ? 270 : 160, sy = P ? 322 : 234, bw = (ex - bx - 20) / 3
  const verHi = glow(A, 'run4', 2), supHi = glow(A, 'replaced4', 2), perHi = glow(A, 'perpetual4', 3), subHi = Math.max(glow(A, 'renew4', 2.6))
  const name = (w, y, hi) => <g>{glowR(P ? 24 : bx - 6, P ? y - 21 : y - 50, boldW(w, fs) + 12, 28, hi, 6, WARN, 2)}<Txt x={P ? 30 : bx} y={P ? y : y - 29} s={fs} w={800} anchor="start">{w}</Txt></g>
  return (
    <g opacity={o}>
      <DocSheet P={P} box={box} kind="inventory" title="Asset inventory" feature="inventory" hi={glow(A, 'inventory4', 2)}>
        {['device', 'version', 'replacement'].map((w, i) => <Txt key={w} x={cols[i]} y={hy} s={19} w={600} anchor="start" fill={SEC}>{w}</Txt>)}
        {glowR(cols[1] - 8, ry[0] - 21, P ? 122 : 132, 60, verHi, 7, WARN, 0)}
        {glowR(cols[2] - 8, ry[0] - 21, P ? 204 : 200, 60, supHi, 7, WARN, 0)}
        {[['CoreSW', 'older 12.2', '▮▮▮▮▮▮'], ['IDF2SW', '▮▮▮▮', 'next business day']].map((r, i) => r.map((w, c) => <BTxt key={`${i}${c}`} x={cols[c]} y={ry[i]} text={w} s={fs} w={c ? 700 : 800} />))}
      </DocSheet>
      {name('perpetual', py + (P ? 7 : 0), perHi)}
      <Wire pts={[[bx + 14, py], [ex - 6, py]]} w={8} c={PURPLE} hi={perHi} />
      <path d={`M ${ex - 14} ${py - 12} L ${ex} ${py} L ${ex - 14} ${py + 12}`} fill="none" stroke={PURPLE} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Coin x={bx + 14} y={py} s={1.05 + 0.25 * glow(A, 'perpetual4', 1)} />
      {name('subscription', sy + (P ? 7 : 0), subHi)}
      {[0, 1, 2].map(i => { const x = bx + i * (bw + 10), hop = reduced ? 0 : bumpK(A.since('renew4') - i * 0.3, 0.5); return <g key={i}>{glowR(x, sy - 17, bw, 34, glow(A, 'renew4', 1.6, i * 0.3), 8, WARN, 3)}<rect x={x} y={sy - 17} width={bw} height="34" rx="8" fill={tint(PURPLE, 22)} stroke={PURPLE} strokeWidth="2.2" /><Coin x={x + bw / 2} y={sy - 9 * hop} s={0.95} /></g> })}
    </g>
  )
}
function FlawSearch({ A, P }) {
  const t = A.t, b = A.b, reduced = A.reduced, fs = fsOf(P)
  const SX = P ? [95, 270, 445] : [160, 480, 800], SY = P ? 152 : 158, nameY = P ? 206 : 216, dy = P ? 232 : 242
  const dw = P ? 46 : 60
  const devs = [[-1, 0, 1], [-0.5, 0.5], [-0.5, 0.5]].map((l, i) => l.map((k, j) => ({ x: SX[i] + k * dw, more: j === l.length - 1 })))
  // ---- the letter, then its chip
  const LB = P ? [90, 350, 450, 480] : [300, 336, 660, 466], CB = P ? [262, 72, 452, 102] : [40, 32, 226, 62]
  const inP = b === 0 ? A.p('announces0', 0.45, 0, backOut) : 1
  const dock = b === 0 ? 0 : b === 1 ? A.p('logs1', 0.7, 0, easeInOut) : 1
  const lb = LB.map((v, i) => mix(v, CB[i], dock))
  // ---- the crawl of b1
  const flat = [...devs[0].map(d => [d.x, dy]), ...devs[1].map(d => [d.x, dy]), ...devs[2].map(d => [d.x, dy])]
  const at = [['logs1', 0.1], ['logs1', 0.9], ['logs1', 1.7], ['three1', 0], ['three1', 0.8], ['another1', 0.3]]
  const seen = i => (b === 1 && at[i] ? fi(A, at[i][0], 0.2, at[i][1] + 0.4) : 0)
  let cur = [P ? 150 : 250, SY]
  if (b === 1) at.forEach(([c, d], i) => { cur = lerpPt(cur, flat[i], A.p(c, 0.35, d, easeInOut)) })
  const curO = b === 1 ? fi(A, 'logs1', 0.2) : b === 2 ? fo(A, '#2', 0.3) : 0
  const lost = b === 1 ? fi(A, 'forget1', 0.25) : b === 2 ? fo(A, 'filter2', 0.3) : 0
  const hrs = b === 1 ? 8 + 0.8 * A.p('logs1', 2.4, 0.2, lin) + 1.4 * A.p('three1', 1.4, 0, lin) + 0.8 * A.p('another1', 1.4, 0, lin) + 1 * A.p('forget1', 1, 0, lin) : 12
  const clockO = b === 1 ? fi(A, 'logs1', 0.3) : b === 2 ? fo(A, 'filter2', 0.3) : 0
  const ck = P ? [220, 440] : [440, 414]
  // ---- the inventory grid
  const open = b < 2 ? 0 : b === 2 ? A.p('filter2', 0.6, 0, easeInOut) : 1
  const S0 = P ? [28, 288, 512, 600] : [120, 274, 840, 516]
  const sheet = [S0[0], S0[1], S0[2], mix(S0[1] + 46, S0[3], open)]
  const cols = P ? [44, 176, 262, 424] : [150, 330, 460, 712]
  const headY = S0[1] + 66, rowY = S0[1] + (P ? 98 : 96)
  const fall = b < 2 ? 0 : b === 2 ? A.p('fall2', 0.7, 0, easeInOut) : 1
  const keep = 2
  const barY = i => rowY + (P ? 34 : 24) * i
  const gone = i => (i === keep ? 0 : clamp(fall * 1.6 - (i % 3) * 0.2))
  const oneY = mix(barY(keep), rowY, fall)
  const know = b === 3 ? 1 : 0
  const fw = P ? [248, S0[1] + 7, 470, S0[1] + 36] : [560, S0[1] + 7, 800, S0[1] + 36]
  const tilesO = b === 2 ? 1 : b === 3 ? fo(A, 'one3', 0.35) : 0
  const down = b === 2 ? A.p('v1', 0.5, 0, easeInOut) : 1
  const TX = P ? 48 : 250, tw = P ? 62 : 74, tp0 = P ? 54 : 44, ty = i => (P ? 424 : 402) + tp0 * i
  const [y44, y55] = [ty(0 + down), ty(1 + down)]
  const tO = d => (b === 2 ? fi(A, 'part2', 0.3, d) : 1)
  const less = b === 2 ? glow(A, 'less2', 2.4) : 0, mid = b === 2 ? glow(A, 'v2', 4) : 0
  const lx = TX + 3 * tw + 24 + (P ? 18 : 20)
  const eq = (i, o) => (o > 0.001 ? <g key={i} opacity={o} data-obj="equal"><circle cx={TX + i * (tw + 12) + tw / 2} cy={(y44 + y55) / 2} r={P ? 12 : 9.5} fill={SURF} stroke={OK} strokeWidth="2.2" /><path d={`M ${TX + i * (tw + 12) + tw / 2 - 5} ${(y44 + y55) / 2 - 2.6} h 10 m -10 5.2 h 10`} stroke={PRI} strokeWidth="2.4" strokeLinecap="round" /></g> : null)
  const q3 = i => (b === 0 ? fi(A, 'affected0', 0.2, i * 0.05) : b < 3 ? 1 : i === 0 ? fo(A, 'aff3', 0.2) : fo(A, 'coresw3', 0.3))
  const core = Math.max(glow(A, 'coresw3', 2.4), glow(A, 'aff3', 2))
  const pack = P ? [104, 480] : [194, 436]
  const pk0 = b === 3 ? A.p('download3', 0.5, 0, backOut) : 0
  const relText = 'older 12.2 release'
  // the comparison has the frame to itself; b4 draws its own small picture
  const cmp = b === 2 ? A.p('part2', 0.45, -0.2, easeInOut) : b === 3 ? 1 - A.p('one3', 0.4, -0.15, easeInOut) : 0
  const room = b === 4 ? fo(A, '#4', 0.35) : 1 - cmp
  const tiles = P ? 'translate(270 338) scale(1.5) translate(-199 -478)' : 'translate(480 296) scale(1.75) translate(-432 -446)'
  return (
    <g>
      <Track A={A} P={P} teaching={2} done={b === 4 ? 3 : 2} fillKey={b === 3 ? 'download3' : undefined} laneO={1} />
      <g opacity={room}>
      {SX.map((x, i) => (
        <g key={i}>
          <SiteBox P={P} x={x} y={SY} hq={i === 0} s={P ? 1.35 : 1.45} name={['HQ', 'North', 'South'][i]} nameAt={[x, nameY, 'middle']} hi={i === 0 ? Math.max(glow(A, 'man0', 1.6), core * 0.6) : 0} />
          {devs[i].map((d, j) => {
            const k = [0, 3, 5][i] + j, isLost = k === 6 ? lost : 0, c = k === 0 ? core : 0, v = b === 1 ? seen(k) : 0
            return <g key={j} opacity={1 - 0.55 * isLost}>{glowR(d.x - (P ? 18 : 22), dy - 10, P ? 36 : 44, 20, Math.max(c, v > 0 ? v * (1 - clamp(A.since(at[k][0]) - at[k][1] - 1.2)) : 0), 5, WARN, 3)}
              {d.more && [2, 1].map(m => <rect key={m} x={d.x - (P ? 15 : 19) + m * 4} y={dy - 9 - m * 4} width={P ? 30 : 38} height="17" rx="4" fill={SURF} stroke={SEC} strokeWidth="1.6" />)}
              <rect x={d.x - (P ? 15 : 19)} y={dy - 9} width={P ? 30 : 38} height="18" rx="4" fill={SURF} stroke={isLost > 0.5 ? SEC : PRI} strokeWidth="2" strokeDasharray={isLost > 0.5 ? '4 4' : undefined} />
              {[0, 1, 2, 3].map(m => <rect key={m} x={d.x - (P ? 11 : 14) + m * (P ? 6 : 7.4)} y={dy} width="4" height="4" fill={v > 0.5 ? OK : SEC} />)}</g>
          })}
          {b < 4 && <Mark x={x + (P ? 34 : 44)} y={SY - (P ? 24 : 32)} o={q3(i)} s={P ? 0.9 : 1.05} />}
        </g>
      ))}
      <Mark x={devs[2][1].x + (P ? 24 : 34)} y={dy - 10} o={lost} s={0.85} />
      <Mark x={SX[0] + (P ? 34 : 44)} y={SY - (P ? 24 : 32)} ch="!" o={b === 3 ? fi(A, 'aff3', 0.2) : 0} s={P ? 0.95 : 1.1} />
      {b === 0 && <g><PersonGlyph x={SX[0] + (P ? 58 : 74)} y={SY + 14} s={1.25} o={fi(A, 'man0', 0.3)} /></g>}

      </g>
      {b === 4 && <FlawRecap A={A} P={P} t={t} reduced={reduced} o={fi(A, '#4', 0.4, 0.2)} />}

      {/* the inventory: folded shut, then filtered down to one row */}
      <DocSheet P={P} box={sheet} kind="inventory" title="inventory" o={room} hi={glow(A, 'filter2', 1.2)}>
        <g opacity={open} data-obj="filter"><rect x={fw[0]} y={fw[1]} width={fw[2] - fw[0]} height={fw[3] - fw[1]} rx="7" fill={BG} stroke={PRI} strokeWidth="2" /><StoryGlyph kind="magnifier" x={fw[0] + 18} y={fw[1] + 15} s={0.72} /><Txt x={fw[0] + 38} y={fw[1] + 21} s={19} w={800} anchor="start">{b > 2 ? 'model: 3560' : typ('model: 3560', A.p('model2', 0.4, 0, lin))}</Txt></g>
        {open > 0.9 && <g opacity={clamp((open - 0.9) * 10)}>{['device', 'model', 'version', 'support'].map((w, i) => <Txt key={w} x={cols[i]} y={headY} s={19} w={600} anchor="start" fill={SEC}>{w}</Txt>)}
          {[0, 1, 2, 3, 4, 5].map(i => {
            const g = gone(i), y = i === keep ? oneY : barY(i) - g * 14
            if (g > 0.99 || (know && i === keep)) return null
            return <g key={i} opacity={1 - g}>{i === keep && glowR(S0[0] + 14, y - 19, S0[2] - S0[0] - 28, 26, glow(A, 'fall2', 1.4, 0.6), 6, WARN, 0)}{cols.map((x, c) => <g key={c}>{i === keep && c === 2 && glowR(x - 6, y - 18, 100, 24, glow(A, 'version2', 1.8), 5, WARN, 0)}{i === keep && c === 1 && fall > 0.6 ? <Txt x={x} y={y} s={fs} w={800} anchor="start">3560</Txt> : <rect x={x} y={y - 14} width={[90, 56, 82, 52][c] - (i % 3) * 7} height="13" rx="3" fill={tint(SEC, 42)} />}</g>)}</g>
          })}
          {know > 0 && (
            <g data-obj="the one row">
              {glowR(S0[0] + 12, rowY - 20, S0[2] - S0[0] - 24, P ? 58 : 28, glow(A, 'one3', 1.6), 6, WARN, 0)}
              {fi(A, 'coresw3') > 0 ? <Txt x={cols[0]} y={rowY} s={fs} w={800} anchor="start">CoreSW</Txt> : <rect x={cols[0]} y={rowY - 14} width="76" height="13" rx="3" fill={tint(SEC, 42)} />}
              {glowR(cols[1] - 8, rowY - 19, 62, 27, glow(A, 'onl3', 1.8), 5, WARN, 0)}<Txt x={cols[1]} y={rowY} s={fs} w={800} anchor="start">3560</Txt>
              {fi(A, 'release3') > 0
                ? <g>{glowR((P ? cols[1] : cols[2]) - 8, rowY + (P ? 28 : 0) - 19, boldW(relText, fs) + 44, 27, glow(A, 'release3', 1.8), 5, WARN, 0)}<Txt x={P ? cols[1] : cols[2]} y={rowY + (P ? 28 : 0)} s={fs} w={800} anchor="start">{typ(relText, A.p('release3', 0.4, 0, lin))}</Txt><Mark x={(P ? cols[1] : cols[2]) + boldW(relText, fs) + 20} y={rowY + (P ? 21 : -7)} ch="!" s={0.78} o={fi(A, 'release3', 0.2, 0.4)} /></g>
                : <rect x={cols[2]} y={rowY - 14} width="68" height="13" rx="3" fill={tint(SEC, 42)} />}
              {fi(A, 'contract3') > 0 ? <g>{glowR(cols[3] - 8, rowY - 20, 84, 28, glow(A, 'contract3', 1.8), 5, WARN, 0)}<OkDot x={cols[3] + 26} y={rowY - 7} r={12} o={fi(A, 'contract3', 0.2)} /></g> : <rect x={cols[3]} y={rowY - 14} width="38" height="13" rx="3" fill={tint(SEC, 42)} />}
            </g>
          )}
        </g>}
      </DocSheet>
      {tilesO > 0.001 && A.on('part2') !== false && b >= 2 && (
        <g opacity={tilesO} transform={tiles}>
          <VersionTile P={P} x={TX} y={y44} w={tw} parts={['12', '2', '44']} o={tO(0)} hi={[glow(A, 'v44', 1.6), Math.max(glow(A, 'v44', 1.6), mid), Math.max(glow(A, 'v44', 1.6), less)]} />
          <VersionTile P={P} x={TX} y={y55} w={tw} parts={['12', '2', '55']} o={tO(0.25)} hi={[glow(A, 'v55', 1.6), Math.max(glow(A, 'v55', 1.6), mid), Math.max(glow(A, 'v55', 1.6), less)]} />
          {b === 2 && [0, 1].map(i => eq(i, fi(A, 'v55', 0.25, 0.5 + i * 0.2)))}
          <Tag x={lx} y={y44 + 7} text="older" s={fs} anchor="start" tone="warn" o={b === 2 ? fi(A, 'less2', 0.25) : 1} />
          <VersionTile P={P} x={TX - (1 - down) * 40} y={ty(0)} w={tw} parts={['12', '1']} o={b === 2 ? fi(A, 'v1', 0.35, 0.15) : 1} hi={[0, mid]} />
          <Tag x={lx} y={ty(0) + 7} text="oldest" s={fs} anchor="start" tone="warn" o={b === 2 ? fi(A, 'both2', 0.25) : 1} />
        </g>
      )}

      {/* b1: a cursor from device to device, and the morning going by */}
      {curO > 0.001 && <path d={`M ${cur[0]} ${cur[1]} l 0 25 l 6.5 -6 l 5 11 l 5 -2.4 l -5 -10.6 l 9 -0.6 Z`} fill={PRI} stroke={BG} strokeWidth="2" strokeLinejoin="round" opacity={curO} data-obj="cursor" />}
      {clockO > 0.001 && (
        <g opacity={clockO} data-obj="clock">
          <circle cx={ck[0]} cy={ck[1]} r="46" fill={SURF} stroke={PRI} strokeWidth="2.6" />
          {Array.from({ length: 12 }, (_, i) => { const a = (i / 6) * Math.PI; return <line key={i} x1={ck[0] + 38 * Math.sin(a)} y1={ck[1] - 38 * Math.cos(a)} x2={ck[0] + 42 * Math.sin(a)} y2={ck[1] - 42 * Math.cos(a)} stroke={PRI} strokeWidth={i % 3 ? 1.8 : 3} /> })}
          {(() => { const a = (hrs / 6) * Math.PI, m = hrs * 2 * Math.PI; return <g stroke={PRI} strokeLinecap="round"><line x1={ck[0]} y1={ck[1]} x2={ck[0] + 24 * Math.sin(a)} y2={ck[1] - 24 * Math.cos(a)} strokeWidth="4.6" /><line x1={ck[0]} y1={ck[1]} x2={ck[0] + 35 * Math.sin(m)} y2={ck[1] - 35 * Math.cos(m)} strokeWidth="2.8" /></g> })()}
          <Txt x={ck[0] + 66} y={ck[1] + 9} s={26} w={900} anchor="start">{`${Math.floor(hrs + 0.001)}:${String(Math.floor(((hrs + 0.001) % 1) * 12) * 5).padStart(2, '0')}`}</Txt>
          {glowR(ck[0] + 58, ck[1] - 18, 78, 34, glow(A, 'morning1', 3), 7)}
        </g>
      )}

      {/* the vendor's letter; from b1 a chip */}
      {(b > 0 || inP > 0.001) && (
        <g opacity={clamp(inP * 2) * (b === 4 ? fo(A, '#4', 0.35) : 1)} transform={`translate(0 ${(1 - inP) * -26})`} data-obj="letter">
          <rect x={lb[0]} y={lb[1]} width={lb[2] - lb[0]} height={lb[3] - lb[1]} rx="8" fill={SURF} stroke={WARN} strokeWidth="2.6" />
          {dock < 0.5 && (
            <g opacity={1 - clamp(dock * 3)}>
              <Mark x={LB[0] + 36} y={LB[1] + 34} ch="!" s={1.2} />
              <Txt x={LB[0] + 64} y={LB[1] + 42} s={22} w={900} anchor="start">switch flaw</Txt>
              {glowR(LB[0] + 56, LB[1] + 58, 160, 28, glow(A, 'thirtyfive0', 1.5), 6, WARN, 0)}<Txt x={LB[0] + 64} y={LB[1] + 79} s={fs + 1} w={800} anchor="start">{typ('Catalyst 3560', tp(A, 'thirtyfive0', 'Catalyst 3560'))}</Txt>
              {glowR(LB[0] + 56, LB[1] + 90, 218, 28, glow(A, 'older0', 1.8), 6, WARN, 0)}<Txt x={LB[0] + 64} y={LB[1] + 111} s={fs + 1} w={800} anchor="start">{typ('older than 12.2(55)', tp(A, 'older0', 'older than 12.2(55)'))}</Txt>
            </g>
          )}
          {dock > 0.9 && <Txt x={(CB[0] + CB[2]) / 2} y={CB[1] + 22} s={fs} w={800} o={clamp((dock - 0.9) * 10)}>{'3560 · < 12.2(55)'}</Txt>}
        </g>
      )}

      {/* b3: a minute, and the fix we may download */}
      {b === 3 && fi(A, 'minute3') > 0.001 && <g opacity={fi(A, 'minute3', 0.25)} data-obj="one minute"><StoryGlyph kind="stopwatch" x={P ? 246 : 420} y={P ? 500 : 450} s={2} rot={reduced ? 0 : 8 * bumpK(A.since('minute3'), 0.5)} /><Txt x={P ? 286 : 462} y={P ? 510 : 460} s={28} w={900} anchor="start">1 min</Txt><Burst x={P ? 246 : 420} y={P ? 500 : 450} s={A.since('minute3')} r={44} color={OK} reduced={reduced} /></g>}
      {pk0 > 0.001 && (
        <g opacity={clamp(pk0 * 2)} data-obj="the fix">
          <rect x={pack[0] - 24} y={mix(pack[1] - 60, pack[1] - 26, pk0)} width="48" height="50" rx="7" fill={SURF} stroke={PRI} strokeWidth="2.2" strokeDasharray="6 5" />
          <g transform={`translate(${pack[0]} ${mix(pack[1] - 35, pack[1] - 1, pk0)}) scale(0.95)`}><Glyph kind="update31" c={PRI} /></g>
          <Tag x={pack[0]} y={pack[1] + 54} text="next class" s={19} o={fi(A, 'next3', 0.2)} hi={glow(A, 'next3', 1.6)} dash />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// ipam: the address that looked free
// ====================================================================================================================
const PRINTER_IP = '10.61.10.40'
function IpamDuplicate({ A, P }) {
  const t = A.t, b = A.b, reduced = A.reduced, fs = fsOf(P)
  const tt = clock(t, reduced)
  // ---- b0: half way
  const bin = b === 0 ? 1 : b === 1 ? fo(A, 'printer1', 0.35) : 0
  const three = glow(A, 'th0', 2.4)
  const cardAt = i => (P ? [270, 462 + 64 * i] : [172 + 308 * i, 424])
  // ---- the star
  const mv = b < 4 ? 0 : b === 4 ? A.p('ipam4', 0.8, 0, easeInOut) : 1
  const starO = b === 1 ? fi(A, 'printer1', 0.35, 0.15) : b < 5 && b > 1 ? 1 : b === 5 ? fo(A, 'page5', 0.35) : 0
  const M = P
    ? { sw: [[270, 146], [270, 132]], pr: [[110, 290], [114, 176]], tb: [[430, 290], [426, 176]], pc: [[270, 344], [270, 222]] }
    : { sw: [[480, 138], [740, 152]], pr: [[200, 280], [644, 254]], tb: [[760, 280], [836, 254]], pc: [[480, 322], [740, 356]] }
  const N = Object.fromEntries(Object.entries(M).map(([k, [a, z]]) => [k, lerpPt(a, z, mv)]))
  const tagY = mix(76, P ? 54 : 58, mv)
  const legs = { pr: [[N.sw[0] - 38, N.sw[1] + 8], [N.pr[0] + 22, N.pr[1] - 24]], tb: [[N.sw[0] + 38, N.sw[1] + 8], [N.tb[0] - 18, N.tb[1] - 26]], pc: [[N.sw[0], N.sw[1] + 20], [N.pc[0], N.pc[1] - 28]] }
  const flip = Math.floor(tt * 1.15) % 2 === 0
  const prOff = (b === 2 && A.on('works2') && !flip) || (b === 3 && (A.on('drop2') || !A.on('same3')) && !flip) ? 1 : 0
  const tbOff = (b === 2 && A.on('tablet2') && flip) || (b === 3 && (A.on('drop2') || !A.on('same3')) && flip) ? 1 : 0
  const asleep = b === 1 ? 1 : b === 2 ? fo(A, 'tablet2', 0.3) : b === 3 ? glow(A, 'asleep3', 1.8) : 0
  const bang = b === 2 ? fi(A, 'strange2', 0.2) : b === 3 ? 1 : b === 4 ? fo(A, 'ipam4', 0.3) : 0
  const far = [glow(A, 'noth1', 1), glow(A, 'noth1', 1.2, 0.5)]
  const red = b === 3 && A.on('same3')
  const sameHi = b === 3 ? glow(A, 'same3', 2.2) : 0
  const prTag = b === 1 ? A.on('type1') : b > 1 && !(b === 4 && A.on('static4')), tbTag = b === 2 ? A.on('except2') : b > 2
  const box = b === 1 ? A.p('printer1', 0.7, 0.5, easeInOut) : 1
  const label = b === 1 ? A.p('prints1', 0.6) : 0
  // ---- dots
  const run = (key, pts, dur = 0.8, d = 0) => { const q = A.p(key, dur, d, lin); return q > 0 ? [pointAlong(pts, q), q] : null }
  const swP = [N.sw[0], N.sw[1]], pcP = [N.pc[0], N.pc[1] - 26], prP = [N.pr[0] + 20, N.pr[1] - 20], tbP = [N.tb[0] - 14, N.tb[1] - 20]
  const try1 = b === 1 ? run('try1', [pcP, swP, tbP], 1) : null
  const arp = b === 3 ? [run('arp3', [pcP, swP, prP], 0.9), run('arp3', [pcP, swP, tbP], 0.9)] : []
  const rep = b === 3 ? [run('both3', [prP, swP, pcP], 0.9), run('both3', [tbP, swP, pcP], 0.9, 0.15)] : []
  const strS = b === 3 ? A.since('traffic3') : -1
  const stream = b === 3 && Number.isFinite(strS) && strS > 0 && !reduced ? [0, 1, 2, 3].map(i => { const u = strS * 0.8 + i * 0.25, q = u % 1, trip = Math.floor(u), side = Math.floor((trip * 1.25) / 1.6) % 2; return u < 0 ? null : [pointAlong([pcP, swP, side ? tbP : prP], q), q] }) : []
  const askText = b === 1 ? (A.on('nothing1') ? 'free?' : `${PRINTER_IP} ?`) : A.on('arp3') ? 'who has .40?' : 'free?'
  const askO = b === 1 ? fi(A, 'try1', 0.2) * fo(A, 'type1', 0.3) : b === 3 ? (A.on('arp3') ? fi(A, 'arp3', 0.2) * fo(A, 'traffic3', 0.3) : fi(A, 'asleep3', 0.3)) : 0
  // ---- b3's number bar
  const BR = P ? [28, 434, 512, 476] : [120, 430, 840, 472], bx = n => BR[0] + ((n - 1) / 253) * (BR[2] - BR[0])
  const barO = b === 3 ? fi(A, 'pool3', 0.3) : b === 4 ? fo(A, 'ipam4', 0.3) : 0
  // ---- the page
  const SB = P ? [28, 280, 512, 640] : [40, 84, 520, 440]
  const foldK = P ? (b < 5 ? 0 : b === 5 ? A.p('page5', 0.6, 0, easeInOut) : 1) : 0
  const sb = P ? [28, mix(SB[1], 72, foldK), 512, mix(SB[3], 146, foldK)] : SB
  const shO = b === 4 ? fi(A, 'ipam4', 0.4, 0.3) : b > 4 ? 1 : 0
  const row = (k, v, cue, x = {}) => ({ k, v, p: b === 4 ? tp(A, cue, `${k}${v}xxxx`) : b > 4 ? 1 : 0, kP: b === 4 ? fi(A, cue, 0.01) : b > 4 ? 1 : 0, hi: b === 4 ? glow(A, cue, 1.7) : 0, ...x })
  const rows = [
    { v: 'IP address management', p: b === 4 ? tp(A, 'management4', 'IP address management') : b > 4 ? 1 : 0, vc: SEC, hi: b === 4 ? glow(A, 'management4', 1.4) : 0 },
    row('network', '10.61.10.0/24', 'mask4'), row('VLAN 10', 'staff', 'vlan4'), row('gateway', '10.61.10.1', 'gateway4', { hi: Math.max(b === 4 ? glow(A, 'gateway4', 1.7) : 0, glow(A, 'gateway5', 1.4)) }),
    row('scope', '.21 and up', 'dhcp4', { hi: Math.max(b === 4 ? glow(A, 'dhcp4', 1.7) : 0, glow(A, 'twentyone5', 1.6), glow(A, 'cl6', 1.4)) }), row('static', '.1 – .20', 'static4', { hi: Math.max(b === 4 ? glow(A, 'static4', 1.7) : 0, glow(A, 'static5', 1.6), glow(A, 'static7', 1.4)) }),
    { k: 'used', v: '', fill: 0.55 * (b === 4 ? A.p('full4', 0.5, 0.05) : 1), p: b === 4 ? fi(A, 'full4', 0.1) : b > 4 ? 1 : 0, kP: b === 4 ? fi(A, 'full4', 0.01) : b > 4 ? 1 : 0, hi: b === 4 ? glow(A, 'full4', 1.7) : 0 },
  ].map(r => ({ ...r, o: 1 - clamp(foldK * 2.5) }))
  const SG = docGeo(P, { box: sb, rows: 7, pitch: P ? 44 : undefined })
  const lines = b === 4 ? A.p('every4', 0.7) : 0
  const hull = P ? [28, 78, 512, 270] : [548, 86, 932, 404]
  // ---- the twenty tiles
  const TL = P ? { x: 28, y: 198, w: 90, h: 42, gx: 8.5, gy: 8, n: 5 } : { x: 560, y: 114, w: 60, h: 36, gx: 10, gy: 8, n: 5 }
  const tile = n => { const i = n - 1; return [TL.x + (i % TL.n) * (TL.w + TL.gx), TL.y + Math.floor(i / TL.n) * (TL.h + TL.gy)] }
  const tiles5 = b === 5 ? 1 : b > 5 ? 1 : 0
  const fillOf = n => (b < 5 ? 0 : n === 1 ? (b > 5 ? 1 : fi(A, 'gateway5')) : n === 3 ? (b > 5 ? 1 : fi(A, 'idf2sw5')) : n === 6 ? (b > 5 ? 1 : fi(A, 'monitoring5')) : [2, 5, 10].includes(n) ? (b > 5 ? 1 : fi(A, 'monitoring5', 0.3, 1)) : n === 12 && b === 7 ? fi(A, 'write7') : 0)
  const tileHi = n => (b === 6 ? (fillOf(n) > 0 ? glow(A, 'have6', 1.6) : 0) : n === 1 ? glow(A, 'gateway5', 1.6) : n === 3 ? glow(A, 'idf2sw5', 1.6) : n === 6 ? Math.max(glow(A, 'monitoring5', 1.4), glow(A, 'taken7', 1.6)) : n === 12 ? Math.max(b === 7 ? glow(A, 'static7', 2.6) : 0, glow(A, 'write7', 2)) : 0)
  const caps = [['.1 · gateway', 'gateway5', 'idf2sw5'], ['.3 · IDF2SW', 'idf2sw5', 'monitoring5'], ['.6 · MonitorServer', 'monitoring5', 'twentyone5']]
  const capY = P ? 420 : 316, cx = P ? 270 : 730
  const band = P ? [28, 440, 512, 480] : [560, 338, 900, 376]
  const bandO = b === 5 ? fi(A, 'twentyone5', 0.35) : b > 5 ? 1 : 0
  // ---- the three offers
  const pr2 = P ? [80, 538] : [592, 432], cxs = P ? [210, 330, 450] : [694, 782, 870], cy = P ? 538 : 432, reaY = cy + 52
  const cues6 = ['fortyone6', 'six6', 'twelve6']
  const outK = [b === 7 ? fi(A, 'fortyone7', 0.3) : 0, b === 7 ? fi(A, 'taken7', 0.3) : 0, 0]
  const magQ = b === 7 ? A.p('bef6', 0.7, 0, easeInOut) : 0
  return (
    <g>
      <Track A={A} P={P} teaching={3} done={3} showKey="addresses0" />
      {bin > 0.001 && (
        <g opacity={bin}>
          <Binder P={P} x={P ? 270 : 480} y={P ? 300 : 240} form="open" w={P ? 360 : 360} h={220} hi={glow(A, 'halfway0', 1.6)} pages={BINDER6.map((kind, i) => ({ kind, p: i < 3 ? 1 : 0, hi: i < 3 ? Math.max(three, glow(A, ['diagrams0', 'views0', 'inventory0'][i], 1.4)) : i === 3 ? glow(A, 'addresses0', 2.6) : 0 }))} />
          <Tag x={P ? 270 : 480} y={P ? 158 : 106} text="halfway" s={P ? 22 : 24} w={900} o={fi(A, 'halfway0', 0.25) * fo(A, 'blur0', 0.25)} />
          <Tag x={P ? 270 : 480} y={P ? 158 : 106} text="tonight: page 2, the worked example" s={fs + 1} o={fi(A, 'blur0', 0.3, 0.2)} hi={glow(A, 'blur0', 3, 0.2)} />
          {[['which box?', 'diagrams0', 'physical'], ['how is it connected?', 'views0', 'layers'], ['who replaces it?', 'inventory0', 'inventory']].map(([w, c, k], i) => {
            const q = b > 0 ? 1 : A.p(c, 0.45, 0, easeInOut), [x, y] = cardAt(i), W = P ? 320 : 280, H = P ? 46 : 52
            return q > 0.001 ? <g key={c} opacity={clamp(q * 2)} transform={`translate(0 ${(1 - q) * -34})`} data-obj="page card">{glowR(x - W / 2, y - H / 2, W, H, Math.max(three, glow(A, c, 1.4)), 10)}<rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx="10" fill={SURF} stroke={PRI} strokeWidth="2" /><DocIcon kind={k} x={x - W / 2 + 32} y={y} s={0.82} /><Txt x={x - W / 2 + 62} y={y + 7} s={fs} w={800} anchor="start">{w}</Txt></g> : null
          })}
        </g>
      )}

      {/* the star: a switch, a printer, a tablet, a PC */}
      {starO > 0.001 && (
        <g opacity={starO}>
          {b === 4 && A.on('mask4') && <g><Hull rect={hull} p={A.p('mask4', 0.7)} c={PURPLE} r={20} /><Lt x={P ? 40 : hull[0] + 16} y={hull[1] + 26} s={fs} w={800} anchor="start" o={fi(A, 'mask4', 0.3, 0.3)}>10.61.10.0/24</Lt></g>}
          <Wire pts={legs.pc} />
          <Wire pts={legs.pr} dash={prOff > 0} o={prOff ? 0.45 : 1} hi={far[0]} />
          <Wire pts={legs.tb} dash={tbOff > 0} o={tbOff ? 0.45 : 1} hi={far[1]} />
          <Dev type="switch" x={N.sw[0]} y={N.sw[1]} s={1.05} t={t} reduced={reduced} hi={b === 4 ? glow(A, 'gateway4', 1.6) : 0} />
          <Dev type="pc" x={N.pc[0]} y={N.pc[1]} s={P ? 0.85 : 0.95} t={t} reduced={reduced} />
          {(() => { const [x, y] = N.pr, up = (1 - box) * 26; return <g opacity={1 - 0.5 * prOff}>
            {glowR(x - 34, y - 30, 68, 56, Math.max(far[0], b === 1 ? glow(A, 'printer1', 1.4, 0.7) : 0), 10)}
            {label > 0.001 && <g data-obj="label"><rect x={x - 16} y={y + 8} width="32" height={26 * label} rx="2" fill={PRI} />{label > 0.8 && [6, 13, 19].map(d => <line key={d} x1={x - 10} y1={y + 8 + d} x2={x + 9 - (d % 5)} y2={y + 8 + d} stroke={BG} strokeWidth="2.2" />)}</g>}
            <g transform={`translate(${x} ${y + up}) scale(${P ? 1.4 : 1.55})`} opacity={clamp(box * 3)}><Glyph kind="printer" c={PRI} /></g>
            {box < 1 && <g opacity={clamp((1 - box) * 2.5)} data-obj="box"><path d={`M ${x - 40} ${y + 4} L ${x - 40} ${y + 38} L ${x + 40} ${y + 38} L ${x + 40} ${y + 4} Z M ${x - 40} ${y + 4} L ${x - 54} ${y - 8} M ${x + 40} ${y + 4} L ${x + 54} ${y - 8}`} fill={SURF} stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" /></g>}
          </g> })()}
          <g opacity={mix(1, 0.4, Math.max(asleep, tbOff * 0.8))}>{glowR(N.tb[0] - 26, N.tb[1] - 34, 52, 66, Math.max(far[1], b === 2 ? glow(A, 'tablet2', 1.4) : 0), 10)}<g transform={`translate(${N.tb[0]} ${N.tb[1]}) scale(${P ? 1.45 : 1.6})`}><Glyph kind="tablet" c={PRI} /></g></g>
          {asleep > 0.001 && <StoryGlyph kind="moon" x={N.tb[0] + 38} y={N.tb[1] - 28} s={0.8} o={asleep} />}
          <Mark x={N.pr[0] - 42} y={N.pr[1] - 22} ch="!" o={bang} tone={FAULT} s={1.05} />
          <Mark x={N.tb[0] + 42} y={N.tb[1] - 22} ch="!" o={bang * (1 - asleep)} tone={FAULT} s={1.05} />
          {prTag && <Tag x={N.pr[0]} y={N.pr[1] + tagY} text={PRINTER_IP} s={fs} tone={red ? 'fault' : undefined} hi={Math.max(sameHi, b === 1 ? glow(A, 'type1', 1.4) : 0)} hiC={red ? FAULT : WARN} o={b === 4 ? 1 : 1} />}
          {b === 4 && A.on('static4') && <g><Tag x={N.pr[0]} y={N.pr[1] + tagY + 46 * A.p('static4', 0.6, 0, x => x * x)} text={PRINTER_IP} s={fs} o={1 - A.p('static4', 0.6)} /><rect x={N.pr[0] - 62} y={N.pr[1] + tagY - 21} width="124" height="29" rx="7" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" opacity={fi(A, 'static4', 0.3, 0.4)} /></g>}
          {tbTag && <Tag x={N.tb[0]} y={N.tb[1] + tagY} text={PRINTER_IP} s={fs} tone={red ? 'fault' : undefined} hi={Math.max(sameHi, b === 2 ? glow(A, 'except2', 3) : 0, b === 4 ? glow(A, 'dhcp4', 1.7) : 0)} hiC={red ? FAULT : WARN} />}
          {b === 4 && <Txt x={N.tb[0]} y={N.tb[1] + tagY + (P ? 29 : 31)} s={19} w={700} fill={SEC} o={fi(A, 'dhcp4', 0.2)}>from DHCP</Txt>}
          {b === 4 && <Tag x={N.sw[0] + 90} y={N.sw[1] + (P ? 0 : 7)} text=".1" s={fs} o={fi(A, 'gateway4', 0.2)} hi={glow(A, 'gateway4', 1.6)} />}
          {askO > 0.001 && <g><Tag x={N.pc[0]} y={N.pc[1] + (P ? 56 : 62)} text={askText} s={fs} o={askO} dash hi={glow(A, b === 1 ? 'try1' : 'arp3', 1.2)} />{b === 3 && !A.on('arp3') && <XBadge x={N.pc[0] + 56} y={N.pc[1] + (P ? 49 : 55)} s={0.9} o={fi(A, 'home3', 0.2)} tone="neutral" />}</g>}
          {try1 && <Dot x={try1[0][0]} y={try1[0][1]} o={fo(A, 'nothing1', 0.5)} tone={PURPLE} />}
          {arp.map((d, i) => d && d[1] < 1 && <Dot key={`a${i}`} x={d[0][0]} y={d[0][1]} tone={PURPLE} />)}
          {rep.map((d, i) => d && d[1] < 1 && <Dot key={`r${i}`} x={d[0][0]} y={d[0][1]} tone={FAULT} />)}
          {stream.map((d, i) => d && <Dot key={`s${i}`} x={d[0][0]} y={d[0][1]} r={5} />)}
        </g>
      )}

      {barO > 0.001 && (
        <g opacity={barO} data-obj="number bar">
          <rect x={BR[0]} y={BR[1]} width={BR[2] - BR[0]} height={BR[3] - BR[1]} rx="8" fill={SURF} stroke={PRI} strokeWidth="2" />
          <rect x={bx(21)} y={BR[1] + 2} width={(BR[2] - 2 - bx(21)) * A.p('pool3', 0.6)} height={BR[3] - BR[1] - 4} rx="6" fill={tint(PURPLE, 30)} />
          <Txt x={BR[0]} y={BR[3] + 24} s={fs} w={700} anchor="start">.1</Txt><Txt x={bx(21) + 4} y={BR[3] + 24} s={fs} w={700} anchor="start">.21</Txt><Txt x={BR[2]} y={BR[3] + 24} s={fs} w={700} anchor="end">.254</Txt>
          <Txt x={(bx(60) + BR[2]) / 2 - 44} y={BR[1] + 28} s={fs} w={800}>DHCP pool</Txt>
          <Txt x={(bx(60) + BR[2]) / 2 + 12} y={BR[1] + 28} s={fs} w={800} anchor="start" o={fi(A, 'scope3', 0.2)}>= scope</Txt>
          <Txt x={(bx(40) + BR[2]) / 2 + (P ? 4 : 0)} y={BR[3] + 24} s={fs} w={700} fill={SEC}>{typ('hands these out by itself', tp(A, 'hands3', 'hands these out by itself'))}</Txt>
          <g opacity={fi(A, 'pool3', 0.3, 0.4)}><line x1={bx(40)} y1={BR[1] - 6} x2={bx(40)} y2={BR[3] + 5} stroke={FAULT} strokeWidth="4" /><Txt x={bx(40)} y={BR[1] - 13} s={fs} w={900} fill={FAULT_TEXT}>.40</Txt></g>
        </g>
      )}

      {shO > 0.001 && (
        <DocSheet P={P} box={sb} kind="ipam" title="IPAM · VLAN 10" rows={foldK > 0.05 ? [] : rows} pitch={P ? 44 : undefined} o={shO} hi={Math.max(glow(A, 'ipam4', 1.6, 0.4), glow(A, 'page5', 1.6), glow(A, 'habit7', 2.2))}>
          {lines > 0.001 && [1, 2, 3, 4, 5, 6].map(i => { const q = clamp(lines * 3 - i * 0.3), done = (rows[i].kP || 0) > 0; return done ? null : <line key={i} x1={SG.kx} y1={SG.y(i) + 4} x2={mix(SG.kx, SG.x1in, q)} y2={SG.y(i) + 4} stroke={SEC} strokeWidth="2" strokeDasharray="6 5" /> })}
          {P && foldK > 0.6 && <g opacity={clamp((foldK - 0.6) * 3)}>{glowR(sb[0] + 156, sb[1] + 45, 126, 26, b === 5 ? glow(A, 'gateway5', 1.6) : 0, 5, WARN, 0)}<Txt x={sb[0] + 22} y={sb[1] + 64} s={fs} w={700} anchor="start">10.61.10.0/24</Txt><Txt x={sb[0] + 164} y={sb[1] + 64} s={fs} w={700} anchor="start">gateway .1</Txt></g>}
          {b === 4 && <StoryGlyph kind="pencil" x={SG.kx + 14} y={SG.y(1) - 14} s={0.9} o={fi(A, 'lst4', 0.25) * fo(A, 'mask4', 0.25)} />}
        </DocSheet>
      )}

      {b === 5 && <LabPill x={P ? 270 : 280} y={P ? 190 : 472} o={fi(A, 'page5', 0.3, 0.6) * (P ? fo(A, 'twenty5', 0.2) : fo(A, 'gateway5', 0.3))} hi={glow(A, 'page5', 1.4, 0.6)} />}
      {tiles5 > 0 && (
        <g>
          {Array.from({ length: 20 }, (_, i) => {
            const n = i + 1, o = b > 5 ? 1 : fi(A, 'twenty5', 0.25, i * 0.03), [x, y] = tile(n), f = fillOf(n)
            return o > 0.001 ? <g key={n} opacity={o} data-obj={`tile ${n}`}>{glowR(x, y, TL.w, TL.h, tileHi(n), 6, WARN, 2)}<rect x={x} y={y} width={TL.w} height={TL.h} rx="6" fill={SURF} stroke={f > 0.5 ? PRI : SEC} strokeWidth="2" />{f > 0.001 && <rect x={x + 2} y={y + 2} width={TL.w - 4} height={TL.h - 4} rx="4" fill={tint(SEC, 46)} opacity={f} />}<Txt x={x + TL.w / 2} y={y + TL.h / 2 + 7} s={fs} w={800}>{`.${n}`}</Txt></g> : null
          })}
          {(b > 5 || A.on('excluded5')) && (() => { const q = b > 5 ? 1 : fi(A, 'static5', 0.2), a = 'excluded from DHCP', ay = P ? 181 : 99; return <g>{q < 1 && <Tag x={cx} y={ay} text={a} s={fs} o={fi(A, 'excluded5', 0.2) * (1 - clamp(q * 3))} hi={glow(A, 'excluded5', 1.2)} />}{q > 0.3 && <Tag x={cx} y={ay} text={`${a} · static`} s={fs} o={q} hi={b === 5 ? glow(A, 'static5', 1.4) : glow(A, 'range6', 1.8)} />}</g> })()}
          {b === 5 && caps.map(([w, c, z]) => <Tag key={w} x={cx} y={capY} text={w} s={fs} o={fi(A, c, 0.2) * fo(A, z, 0.2)} />)}
          {(() => { const o = b === 5 ? fi(A, 'twentyone5', 0.3, 0.3) : b === 6 ? 1 : fo(A, 'write7', 0.2); return o > 0.001 ? <g opacity={o} data-obj="key">{glowR(cx - 72, capY - 21, 144, 29, glow(A, 'have6', 1.8), 7, WARN, 1)}<rect x={cx - 62} y={capY - 16} width="28" height="19" rx="4" fill={tint(SEC, 46)} stroke={PRI} strokeWidth="1.8" /><Txt x={cx - 24} y={capY} s={fs} w={800} anchor="start">= taken</Txt></g> : null })()}
          {b === 7 && <Tag x={cx} y={capY} text=".12 · label printer" s={fs} o={fi(A, 'write7', 0.2)} hi={glow(A, 'write7', 2)} />}
          {bandO > 0.001 && <g opacity={bandO} data-obj="DHCP band">{glowR(band[0], band[1], band[2] - band[0], band[3] - band[1], Math.max(glow(A, 'twentyone5', 1.6), glow(A, 'cl6', 2), glow(A, 'range6', 1.8)), 8)}<rect x={band[0]} y={band[1]} width={band[2] - band[0]} height={band[3] - band[1]} rx="8" fill={tint(PURPLE, 24)} stroke={PURPLE} strokeWidth="2.2" /><Txt x={(band[0] + band[2]) / 2} y={band[1] + 26} s={fs} w={800}>DHCP · .21 and up</Txt></g>}
          {b === 5 && A.on('where5') && <Txt x={P ? 36 : 560} y={P ? 532 : 432} s={fs} w={800} anchor="start">{typ('leaves out: where it is', tp(A, 'where5', 'leaves out: where it is'))}</Txt>}
          {b === 5 && <DocIcon kind="inventory" x={P ? 440 : 850} y={P ? 526 : 426} s={1} o={fi(A, 'inventorys5', 0.2)} hi={glow(A, 'inventorys5', 3)} />}
          {b === 6 && fo(A, 'printer6', 0.3) > 0.001 && <g opacity={fo(A, 'printer6', 0.3)}><Txt x={P ? 36 : 560} y={P ? 532 : 432} s={fs} w={800} anchor="start">leaves out: where it is</Txt><DocIcon kind="inventory" x={P ? 440 : 850} y={P ? 526 : 426} s={1} /></g>}
        </g>
      )}

      {b > 5 && (b === 7 || A.on('printer6')) && (
        <g>
          <g opacity={b === 7 ? 1 : fi(A, 'printer6', 0.3, 0.2)}>{glowR(pr2[0] - 34, pr2[1] - 28, 68, 56, Math.max(b === 6 ? glow(A, 'printer6', 1.6, 0.3) : 0, glow(A, 'write7', 2)), 10)}<g transform={`translate(${pr2[0]} ${pr2[1]}) scale(1.45)`}><Glyph kind="printer" c={PRI} /></g>
            {b === 7 && A.on('write7') ? <Tag x={pr2[0]} y={reaY} text=".12" s={fs} tone="ok" /> : <rect x={pr2[0] - 28} y={reaY - 21} width="56" height="29" rx="7" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />}</g>
          {['.41', '.6', '.12'].map((w, i) => {
            const o = b === 7 ? 1 : fi(A, cues6[i], 0.25), x = cxs[i], hiK = Math.max(b === 6 ? glow(A, cues6[i], 1) : 0, b === 6 ? glow(A, 'which6', 0.3, i * 0.45) : 0, i === 2 ? glow(A, 'twelve7', 1.6) : 0)
            return o > 0.001 ? <g key={w}><g opacity={o * mix(1, 0.45, outK[i])}>{glowR(x - 36, cy - 24, 72, 48, hiK, 9)}<rect x={x - 36} y={cy - 24} width="72" height="48" rx="9" fill={SURF} stroke={i === 2 && b === 7 && A.on('twelve7') ? OK : PRI} strokeWidth="2.4" /><Txt x={x} y={cy + 8} s={23} w={900}>{w}</Txt></g>
              {i < 2 && <XBadge x={x + 34} y={cy - 24} s={0.85} o={outK[i]} tone="neutral" />}
              {i === 2 && b === 7 && <g><OkDot x={x + 34} y={cy - 24} r={12} o={fi(A, 'twelve7', 0.2)} /><Burst x={x} y={cy} s={A.since('twelve7')} r={48} color={OK} reduced={reduced} /></g>}
              {i < 2 && <Txt x={x} y={reaY} s={fs} w={800} o={outK[i]}>{i ? 'taken' : "DHCP's"}</Txt>}</g> : null
          })}
          {b === 7 && (() => { const q = A.p('cl6', 0.8, 0.2, easeInOut), [x, y] = lerpPt([cxs[0] + 30, band[3]], [cxs[0], cy - 26], q); return q > 0 && q < 1 ? <Dot x={x} y={y} tone={PURPLE} /> : null })()}
          {(b === 6 || (b === 7 && fo(A, 'twelve7', 0.3) > 0.001)) && [['1 · whose range?', 'range6'], ['2 · taken already?', 'have6']].map(([w, c], i) => <Txt key={c} x={cxs[0] - 36} y={reaY + (P ? 28 * i : 24 * i - 3)} s={fs} w={800} anchor="start" o={b === 7 ? fo(A, 'twelve7', 0.3) : 1}>{b === 7 ? w : typ(w, tp(A, c, w))}</Txt>)}
          {magQ > 0 && fo(A, 'bef6', 0.3, 2.6) > 0.001 && (() => { const [x, y] = lerpPt(tile(1), tile(12), magQ).map((v, i) => v + (i ? TL.h : TL.w) / 2); return <g opacity={fo(A, 'bef6', 0.3, 2.6)} fill="none" stroke={PRI} strokeWidth="4" data-obj="magnifier"><circle cx={x} cy={y} r="26" fill="none" /><path d={`M ${x + 18} ${y + 18} L ${x + 36} ${y + 36}`} strokeWidth="7" strokeLinecap="round" /></g> })()}
        </g>
      )}
    </g>
  )
}
const BINDER6 = ['physical', 'layers', 'inventory', 'ipam', 'sla', 'heatmap']

// ====================================================================================================================
// ddi: when a spreadsheet isn't enough
// ====================================================================================================================
function FillBar({ box, q, warn, label, right, rightO = 1, hi = 0, o = 1, dash, fs, tone }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, c = tone === 'fault' ? FAULT : warn > 0.5 ? WARN : PURPLE
  return (
    <g opacity={o} data-obj="fill bar">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 9, WARN, 3)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="9" fill={SURF} stroke={dash ? SEC : PRI} strokeWidth="2.2" strokeDasharray={dash ? '7 6' : undefined} />
      {q > 0.001 && <rect x={x0 + 4} y={y0 + 4} width={(x1 - x0 - 8) * clamp(q)} height={y1 - y0 - 8} rx="6" fill={tint(c, 48)} stroke={c} strokeWidth="1.8" />}
      {label && <Txt x={x0} y={y0 - 14} s={fs} w={800} anchor="start">{label}</Txt>}
      {right && <Txt x={x1} y={y0 - 14} s={fs} w={800} anchor="end" o={rightO}>{right}</Txt>}
    </g>
  )
}
function DdiTool({ A, P }) {
  const t = A.t, b = A.b, reduced = A.reduced, fs = fsOf(P)
  const narrow = P && b === 3 ? A.p('#3', 0.6, 0, easeInOut) : 0
  const box = P ? [28, mix(90, 84, narrow), mix(512, 270, narrow), 280] : [40, 90, 440, 330]
  const kw = P ? mix(90, 56, narrow) : 76
  const R = (k, v, p, x = {}) => ({ k, v, p, kP: p > 0 ? 1 : 0, ...x })
  const over = b === 0 && A.on('two0', 1.15) ? 1 : b > 0 ? 1 : 0
  const first = b === 0 && !A.on('two0', 0.5) ? 0 : 1
  const ty = (cue, d = 0) => (b === 1 ? A.p(cue, 0.45, d, lin) : b > 1 ? 1 : 0)
  const rows = [
    R('.12', 'label printer', 1, { hi: b === 1 ? glow(A, 'static1', 1.8) : 0 }), R('.13', over ? 'door lock' : 'camera', first, { warn: b === 0 ? over : 0, warnMark: 0, hi: b === 0 ? glow(A, 'two0', 2.6, 0.5) : glow(A, 'static1', 1.8) }),
    R('.21', 'tablet', ty('leases1'), { hi: glow(A, 'leases1', 1.5) }), R('.22', 'laptop', ty('leases1', 0.45), { hi: glow(A, 'leases1', 1.5, 0.45) }), R('.14', 'new printer', ty('scans1', 0.9), { hi: Math.max(glow(A, 'scans1', 1.2, 0.9), glow(A, 'wrote1', 1.6)) }),
  ]
  const G = docGeo(P, { box, rows: 5, dense: true, keyW: kw })
  // ---- b0
  const pp = P ? [[130, 390], [410, 390]] : [[610, 190], [820, 190]]
  const peopleO = b === 0 ? 1 : b === 1 ? fo(A, 'tool1', 0.35) : 0
  const cell = P ? [G.vx + 120, box[3]] : [box[2], G.y(1) - 6]
  const wires = P ? pp.map(([x, y]) => [[x, y - 46], [x, 306], [cell[0] + (x < 270 ? -16 : 16), 306], [cell[0] + (x < 270 ? -16 : 16), G.y(1) + 10]]) : [[[pp[0][0] - 44, 196], [cell[0] + 4, G.y(1) - 14]], [[pp[1][0], 246], [pp[1][0], 270], [500, 270], [cell[0] + 4, G.y(1) + 4]]]
  const w2 = i => (b === 0 ? A.p('two0', 0.5, i * 0.6, easeInOut) : 0)
  const np = P ? [270, 510] : [600, 400]
  const npO = b === 0 ? fi(A, 'forgets0', 0.3) : b === 1 ? fo(A, 'wrote1', 0.4, 1.2) : 0
  // ---- b1: three boxes become one product
  const snap = b === 1 ? A.p('ip1', 0.45, 0, easeInOut) : 0
  const by = P ? 306 : 104, bh = P ? 46 : 48
  const bxs = (P ? [[60, 94], [210, 211], [360, 328]] : [[500, 513], [630, 630], [760, 747]]).map(([a, z]) => mix(a, z, snap)), bwid = P ? 118 : 118
  const b1o = b === 1 ? 1 : b === 2 ? fo(A, 'warning2', 0.35) : 0
  const sweep = b === 1 ? A.p('scans1', 1.2, 0, lin) : 0
  const HS = P ? [60, 424, 480, 474] : [500, 226, 880, 276], cw = (HS[2] - HS[0]) / 7
  const OV = P ? [60, 512, 480, 582] : [500, 318, 880, 388]
  const lent = i => { const [x, y] = P ? [226 + 88 * i, 428] : [645 + 88 * i, 236], up = b === 1 ? A.p('hands1', 0.5, 0.2 * i, easeInOut) : 0, go = b === 1 ? A.p('leases1', 0.55, 0.45 * i, easeInOut) : 0; return [lerpPt(lerpPt([P ? 270 : 689, by + bh], [x, y], up), P ? [x, y] : [G.vx + 40, G.y(2 + i)], go), clamp(up * 2) * (1 - (P ? clamp(go * 2) : clamp((go - 0.7) * 4)))] }
  const slide = b === 1 ? A.p('overlap1', 0.25, 0, easeInOut) : b > 1 ? 1 : 0, plan = b === 1 ? fi(A, 'planning1', 0.35) : 1
  // ---- b2, b3: the warning
  const BA = P ? [mix(40, 292, narrow), mix(342, 130, narrow), mix(500, 502, narrow), mix(386, 178, narrow)] : [500, 128, 880, 174]
  const BB = P ? [40, 414, 500, 458] : [500, 214, 880, 258]
  const full = b === 2 ? A.p('full2k2', 0.6) : 0
  const lvl = b === 2 ? 0.6 * A.p('warning2', 0.6) + 0.32 * A.p('ninetytwo2', 0.7) + 0.08 * full : b === 3 ? mix(mix(1, 0.6, A.p('#3', 0.5)), 0.92, A.p('filling3', 0.8)) : 0
  const pct = `${Math.round(lvl * 100)}% full`
  const bell = b === 2 ? fi(A, 'ninetytwo2', 0.2, 0.5) : b === 3 ? fi(A, 'filling3', 0.2, 0.5) : 0
  const ring = Math.max(glow(A, 'ninetytwo2', 2, 0.5), glow(A, 'filling3', 3, 0.5))
  const bellAt = P ? [mix(250, 400, narrow), mix(320, 216, narrow)] : [676, 107]
  const lap = P ? [270, 520] : [690, 318]
  const b2o = b === 2 ? 1 : b === 3 ? fo(A, '#3', 0.35) : 0
  const knock = b === 2 ? A.p('laptop2', 0.5, 0.1, easeInOut) - A.p('laptop2', 0.4, 0.7, easeInOut) : 0
  const barB = P ? BA[3] : BA[3]
  const dieQ = b === 2 ? A.p('reaches2', 0.6, 0, lin) : 0
  return (
    <g>
      <Track A={A} P={P} teaching={3} done={b > 2 ? 4 : 3} fillKey={b === 2 ? 'laptop2' : undefined} />
      <DocSheet P={P} box={box} kind="ipam" title={P && narrow > 0.3 ? 'IPAM' : 'IPAM · VLAN 10'} rows={rows} dense keyW={kw} window={P ? 3 : undefined} feature="sheet" featureP={b === 0 ? 0.35 + 0.65 * fi(A, 'spreadsheet0') : 1} hi={Math.max(glow(A, 'spreadsheet0', 1.6), glow(A, 'check3', 2.4))} />
      {sweep > 0 && sweep < 1 && (() => { const x = mix(box[0] + 6, P ? box[2] - 6 : 660, sweep); return <g data-obj="sweep"><line x1={x} y1={P ? 90 : 84} x2={x} y2={P ? 545 : 440} stroke={PURPLE} strokeWidth="4" opacity="0.8" /></g> })()}

      {peopleO > 0.001 && (
        <g opacity={peopleO}>
          {pp.map(([x, y], i) => <g key={i}>{glowR(x - 44, y - 44, 88, 96, b === 0 ? glow(A, 'two0', 1.2, i * 0.6) : 0, 10)}<PersonGlyph x={x} y={y - 18} s={1.6} /><rect x={x - 21} y={y + 6} width="42" height="26" rx="3" fill={SURF} stroke={PRI} strokeWidth="2.2" /><path d={`M ${x - 40} ${y + 36} L ${x + 40} ${y + 36} M ${x - 32} ${y + 36} L ${x - 32} ${y + 52} M ${x + 32} ${y + 36} L ${x + 32} ${y + 52}`} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" /></g>)}
          {wires.map((w, i) => <Wire key={i} pts={w} p={w2(i)} c={i ? WARN : SEC} />)}
          {b === 0 && <Tag x={P ? 270 : 716} y={P ? 398 : 196} text="same cell" tone="warn" s={fs} o={fi(A, 'two0', 0.25, 1.15)} />}
        </g>
      )}
      {npO > 0.001 && <g opacity={npO} data-obj="new printer">{glowR(np[0] - 36, np[1] - 30, 72, 58, Math.max(b === 0 ? glow(A, 'forgets0', 3) : 0, glow(A, 'wrote1', 1.6), glow(A, 'scans1', 0.8, 0.9)), 10)}<g transform={`translate(${np[0]} ${np[1]}) scale(1.55)`}><Glyph kind="printer" c={PRI} /></g><Mark x={np[0] + 42} y={np[1] - 26} o={b === 0 ? 1 : fo(A, 'scans1', 0.2, 0.9)} s={0.95} /><Txt x={np[0]} y={np[1] + 52} s={fs} w={800} o={b === 0 ? 1 : fo(A, 'scans1', 0.2, 0.9)}>no row</Txt></g>}

      {b1o > 0.001 && (b > 1 || A.on('tool1')) && (
        <g opacity={b1o}>
          {['DNS', 'DHCP', 'IPAM'].map((w, i) => {
            const o = b > 1 ? 1 : i === 2 ? fi(A, 'tool1', 0.3, 0.2) : fi(A, 'prod1', 0.3, i * 0.15), typed = b > 1 || i === 2 || A.on(i ? 'dhcp1' : 'dns1'), x = b > 1 ? (P ? [94, 211, 328] : [513, 630, 747])[i] : bxs[i]
            return o > 0.001 ? <g key={w} opacity={o}>{glowR(x, by, bwid, bh, i === 2 ? Math.max(glow(A, 'tool1', 1.3), glow(A, 'ip1', 1.2), glow(A, 'leases1', 2)) : i ? Math.max(glow(A, 'dhcp1', 1.2), glow(A, 'hands1', 1.6)) : glow(A, 'dns1', 1.2), 8)}<rect x={x} y={by} width={bwid} height={bh} rx="8" fill={typed ? tint(PURPLE, 20) : SURF} stroke={PURPLE} strokeWidth="2.4" strokeDasharray={typed ? undefined : '6 5'} />{typed && <Txt x={x + bwid / 2} y={by + bh / 2 + 8} s={22} w={900}>{w}</Txt>}</g> : null
          })}
          <Txt x={P ? 270 : 689} y={P ? 382 : 184} s={26} w={900} o={b > 1 ? 1 : fi(A, 'ip1', 0.25, 0.35)}>DDI</Txt>
          {b === 1 && [0, 1].map(i => { const [[x, y], o] = lent(i); return o > 0.001 ? <Tag key={`lent${i}`} x={x} y={y} text={['.21', '.22'][i]} s={fs} o={o} /> : null })}
          {fi(A, 'tuesday1') > 0.001 || b > 1 ? <g opacity={b > 1 ? 1 : fi(A, 'tuesday1', 0.3)} data-obj="history">
            <Txt x={HS[0]} y={HS[1] - 9} s={fs} w={700} anchor="start">who had .40?</Txt>
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <g key={i}>{i === 1 && glowR(HS[0] + cw + 1, HS[1] + 1, cw - 2, HS[3] - HS[1] - 2, glow(A, 'tuesday1', 2.6, 0.2), 5)}<rect x={HS[0] + cw * i} y={HS[1]} width={cw} height={HS[3] - HS[1]} fill={i === 1 ? tint(PURPLE, 26) : SURF} stroke={PRI} strokeWidth="1.8" /><Txt x={HS[0] + cw * i + (i === 1 ? 16 : cw / 2)} y={HS[1] + 32} s={fs} w={i === 1 ? 900 : 600} fill={i === 1 ? PRI : SEC}>{d}</Txt></g>)}
            <g transform={`translate(${HS[0] + cw * 1.68} ${HS[1] + 25}) scale(0.82)`}><Glyph kind="tablet" c={PRI} /></g>
          </g> : null}
          {plan > 0.001 && (() => {
            const h = 32, y2 = OV[1] + h + 6, x1 = OV[0], sx = OV[2], x2 = (x1 + sx) / 2, aw = sx - x2
            return <g opacity={plan} data-obj="overlap">
              {glowR(x2, OV[1], sx - x2, y2 + h - OV[1], slide, 6, WARN, 3)}
              {[[x1, '.0', 'start'], [x2, '.128', 'middle'], [sx, '.255', 'end']].map(([x, w, a]) => <Txt key={w} x={x} y={OV[1] - 12} s={19} w={700} anchor={a} fill={SEC}>{w}</Txt>)}
              <rect x={x1} y={OV[1]} width={sx - x1} height={h} rx="6" fill={tint(PURPLE, 22)} stroke={PURPLE} strokeWidth="2.2" /><Txt x={x1 + 14} y={OV[1] + 23} s={19} w={800} anchor="start">10.61.10.0/24</Txt>
              <g transform={`translate(0 ${mix(P ? 30 : 34, 0, slide)})`}><rect x={x2} y={y2} width={aw} height={h} rx="6" fill={tint(slide > 0.5 ? WARN : PURPLE, 18)} stroke={slide > 0.5 ? WARN : PURPLE} strokeWidth="2.2" /><Txt x={OV[2] - 24} y={y2 + 23} s={19} w={800} anchor="end">10.61.10.128/25</Txt></g>
              <line x1={x2} y1={OV[1] + 3} x2={x2} y2={OV[1] + h - 3} stroke={PURPLE} strokeWidth="2" strokeDasharray="5 4" />
              <XBadge x={sx} y={OV[1] + h + 3} s={1.05} o={b > 1 ? 1 : fi(A, 'overlap1', 0.1, 0.15)} tone="neutral" />
            </g>
          })()}
        </g>
      )}

      {b >= 2 && (
        <g>
          <FillBar box={BA} q={lvl} warn={lvl > 0.8 ? 1 : 0} tone={full > 0.9 && b === 2 ? 'fault' : undefined} label="VLAN 10" right={pct} rightO={b === 2 ? fi(A, 'ninetytwo2', 0.2) : 1} fs={fs} o={b === 2 ? fi(A, 'warning2', 0.35, 0.2) : 1} hi={Math.max(b === 2 ? glow(A, 'ninetytwo2', 1.6, 0.4) : 0, glow(A, 'filling3', 1.6, 0.6))} />
          {bell > 0.001 && <g opacity={bell} transform={`translate(${bellAt[0]} ${bellAt[1]}) scale(${P ? 0.95 : 0.98}) rotate(${reduced ? 0 : 14 * Math.sin(clock(t) * 18) * ring})`} data-obj="bell">{ring > 0.001 && <circle r="25" fill={WARN} opacity={0.3 * ring} />}<Glyph kind="bell" c={PRI} /></g>}
          {b === 2 && <StoryGlyph kind="calendar" x={bellAt[0] + 48} y={bellAt[1]} s={1.3} o={pop(A, 'time2') * fo(A, 'full2k2', 0.3)} />}
          {b === 2 && <g opacity={fi(A, 'second2', 0.3) * fo(A, 'full2k2', 0.35)}><FillBar box={BB} q={0} dash fs={fs} hi={glow(A, 'second2', 1.6)} /><Txt x={(BB[0] + BB[2]) / 2} y={BB[1] + 29} s={fs} w={800}>second subnet</Txt></g>}
        </g>
      )}
      {b2o > 0.001 && b >= 2 && A.on(b === 2 ? 'laptop2' : '#3') && (
        <g opacity={b2o * (b === 2 ? fi(A, 'laptop2', 0.25) : 1)}>
          <Wire pts={[[lap[0], lap[1] - 36], [lap[0], barB + 8]]} w={2.4} dash o={0.7} />
          <Laptop x={lap[0]} y={lap[1] - knock * 26} s={1.25} />
          <Tag x={lap[0] + (P ? 66 : 70)} y={lap[1] + 4} text="no lease" tone="fault" s={fs} anchor="start" o={b === 2 ? fi(A, 'laptop2', 0.2, 0.6) : 1} hi={glow(A, 'laptop2', 1.8, 0.6)} hiC={FAULT} />
          <Tag x={lap[0]} y={lap[1] + 60} text="169.254.x.x" s={fs + 1} o={b === 2 ? fi(A, 'sixtynine2', 0.15) : 1} hi={glow(A, 'sixtynine2', 1.8)} />
          {dieQ > 0 && <g><Dot x={lap[0]} y={mix(lap[1] - 36, barB + 14, dieQ)} o={1 - clamp((dieQ - 0.75) * 4)} /><XBadge x={lap[0]} y={barB + 20} s={0.9} o={clamp((dieQ - 0.7) * 4)} tone="neutral" /></g>}
        </g>
      )}
      {b === 3 && (
        <g>
          <g opacity={fi(A, 'before3', 0.3)} data-obj="printer">{glowR(P ? 294 : 492, P ? 202 : 218, 64, 54, glow(A, 'before3', 1.8), 10)}<g transform={`translate(${P ? 326 : 524} ${P ? 229 : 245}) scale(1.4)`}><Glyph kind="printer" c={PRI} /></g><Txt x={P ? 326 : 572} y={P ? 278 : 252} s={fs} w={800} anchor={P ? 'middle' : 'start'}>static?</Txt></g>
          {A.on('check3') && (() => { const q = A.p('check3', 1.6, 0, easeInOut), x = P ? 190 : 330, y = mix(G.y(0) - 4, G.y(P ? 2 : 4) - 4, q); return <g opacity={fi(A, 'check3', 0.2) * fo(A, 'filling3', 0.3)} fill="none" stroke={PRI} strokeWidth="4" data-obj="magnifier"><circle cx={x} cy={y} r="24" /><path d={`M ${x + 17} ${y + 17} L ${x + 34} ${y + 34}`} strokeWidth="7" strokeLinecap="round" /></g> })()}
        </g>
      )}
    </g>
  )
}

registerAnims({
  'layer-three-views': LayerThreeViews,
  'ask-switches': AskSwitches,
  'asset-record': AssetRecord,
  'license-support': LicenseSupport,
  'flaw-search': FlawSearch,
  'ipam-duplicate': IpamDuplicate,
  'ddi-tool': DdiTool,
})
