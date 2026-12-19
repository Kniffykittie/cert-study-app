'use client'
// Chapter 1.8 Part 1 scenes, file b: git, conflict, old-wan, sd-wan, tuesday, zero-trust, patel, sase, one-policy, final.
// Source of truth: docs/video-plans/network-plus-1-8.md (APPROVED v3) + Part 1's shared sections. Cue keys come from
// ch-1-8-lesson.js. Shared drawings: np-1-8.js (ClinicWan + clinicGeo, Laptop, FeatureTracker, WrapBar; the scratchpad
// l18/shared_report.md lists every prop as built), np-1-7.js (LookAlikes), np-1-6.js (Lt, Dev, SiteBox, StoryGlyph,
// Hull), np-1-4.js (LabStrip), np-1-3.js (Person, Tube, LockBadge, MapPin), np-1-2.js (Glyph, Appl, Pkt), KIT.
// - `git-graph` (git): CommitGraph on one main line, the commit card, the repo view, a branch and its merge request
// - `git-conflict` (conflict): the history squeezes left, your branch + Sam's, the conflict card, DocCard analogy, Lab 25
// - `wan-hairpin` (old-wan): the half-time bar, MPLS hub and spoke, the hairpin through HQ, cheap links with no guarantee
// - `sd-wan-overlay` (sd-wan): the cloud slides home, edges, tunnels + the IPsec WrapBar, orchestrator, four features
// - `sd-wan-tuesday` (tuesday): the PolicyCard, North's close-up inset (desktop), 4% loss, the calls move, a fourth clinic
// - `zero-trust` (zero-trust): Castle around the clinic LAN, three weak spots, gates, PDP / PEP, least privilege
// - `zt-patel` (patel): CheckGate (laptop → gate → resources), the checks, the session ends, VPN vs ZTNA, HotelKey
// - `sase-pops` (sase): the HQ security stack, the farm, PoPs, the SASE equation, the SseStack card
// - `sase-everywhere` (one-policy): one request through a PoP, the clinics' PoP lines, Dana's one rule, why it matters
// - `final-1-8` (final): the open's rooms → the modern map, the six ideas, the look-alike cards
// Drawings that live here (scene-level): CommitGraph pieces (CDot, branch paths), Card + MonoRow (the DiffCard), DocCard,
// MeterChip, Castle, CheckGate parts, HotelKey, SseStack, the tuesday North inset, OrchPanel, FlowChip, FiveG (the
// tower → cloud 5G lines: ClinicWan holds one link per site). From np-1-8a.js: AlertCard, CtrlBox, RuleChip (final).
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph, Appl, Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { Person, Tube, LockBadge, MapPin } from '@/components/guide/lessonAnims/np-1-3'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Lt, Dev, SiteBox, StoryGlyph } from '@/components/guide/lessonAnims/np-1-6'
import { LanMap, lanGeo } from '@/components/guide/lessonAnims/np-1-7'
import { AlertCard, CtrlBox, RuleChip } from '@/components/guide/lessonAnims/np-1-8a'
import { ClinicWan, clinicGeo, Laptop, FeatureTracker, WrapBar, OkDot, textW, NET } from '@/components/guide/lessonAnims/np-1-8'

const { Txt, Burst, XBadge, Arrow, Parcel, tint, clamp, mix } = KIT
// KIT XBadge scales its ✕ with s: keep s ≥ 0.87 so the glyph stays ≥ 19 units
const XBadgeS = props => <XBadge {...props} s={Math.max(props.s ?? 1, 0.87)} />

const WARN = 'var(--warning)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)'
const MONO_K = 0.6
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const pulse = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => pulse(A.since(key) - delay, dur)
// typing progress (≈ 22 characters a second, at least 0.35 s, at most 1.2 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.min(1.2, Math.max(0.35, String(text || '').length / 22)), delay, lin)
const fo = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)
// a window: in on `a`, out on `b` (a cue) or after `dur` seconds
const win = (A, a, b, dur) => A.p(a, 0.35) * (b ? fo(A, b, 0.35) : dur ? fo(A, a, 0.35, dur) : 1)
const pop = (A, key) => mix(0.6, 1, A.p(key, 0.35, 0, backOut))
const burst = (A, key, x, y, r = 22, color = PRI, up) => <Burst x={x} y={y} s={A.since(key)} r={r} color={color} reduced={A.reduced} up={up} />
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)
const monoW = (text, s = 19) => String(text).length * s * MONO_K
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
// partial polyline (0..1 of its length)
function partial(pts, p) {
  if (p >= 0.999) return pts
  const segs = []; let tot = 0
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); tot += l }
  let left = tot * clamp(p); const out = [pts[0]]
  for (let i = 1; i < pts.length; i++) {
    if (left >= segs[i - 1]) { out.push(pts[i]); left -= segs[i - 1]; continue }
    const k = segs[i - 1] ? left / segs[i - 1] : 0
    out.push([mix(pts[i - 1][0], pts[i][0], k), mix(pts[i - 1][1], pts[i][1], k)]); break
  }
  return out
}
const at = (pts, p) => { const q = partial(pts, Math.max(0.0001, p)); return q[q.length - 1] }
const qcurve = (a, c, b, n = 16) => Array.from({ length: n + 1 }, (_, k) => { const u = k / n; return [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]] })

// ---------- small shared pieces ----------

// a rounded label: x, y = its vertical centre; anchor start | middle | end; tone neutral (text-primary outline) | warn
// (amber) | ok (green) | soft (secondary); p types the text
function Tag({ x, y, text, anchor = 'start', o = 1, tone = 'soft', s = 19, w = 700, p = 1, hi = 0, minW = 0, dash, mono, fill, glyph }) {
  if (o <= 0.001) return null
  const gw = glyph ? 26 : 0
  const W = Math.max(minW, (mono ? monoW(text, s) : textW(text, s)) + 24 + gw)
  const H = s + 13
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const c = tone === 'warn' ? WARN : tone === 'ok' ? OK : tone === 'neutral' ? PRI : tone === 'fault' ? FAULT : SEC
  return (
    <g opacity={o}>
      {hi > 0.001 && <rect x={x0 - 5} y={y - H / 2 - 5} width={W + 10} height={H + 10} rx={H / 2 + 5} fill={WARN} opacity={0.32 * clamp(hi)} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={fill || 'var(--surface)'} stroke={c} strokeWidth={tone === 'warn' ? 2.6 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      {glyph && <g transform={`translate(${x0 + 20} ${y}) scale(0.55)`}>{glyph}</g>}
      <Txt x={x0 + 12 + gw} y={y + s * 0.36} s={s} w={w} anchor="start" mono={mono} fill={tone === 'fault' ? FAULT_TEXT : PRI}>{typ(text, p)}</Txt>
    </g>
  )
}
const tagW = (text, s = 19, mono) => (mono ? monoW(text, s) : textW(text, s)) + 24
// an opaque card
function Card({ x0, y0, x1, y1, o = 1, title, titleO = 1, hi = 0, stroke = 'var(--border)', dash, ts = 20, children, obj = 'card' }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj={obj}>
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 12)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill="var(--surface)" stroke={stroke} strokeWidth="2" strokeDasharray={dash ? '7 6' : undefined} />
      {title && <Txt x={x0 + 16} y={y0 + 28} s={ts} w={800} anchor="start" o={titleO}>{title}</Txt>}
      {children}
    </g>
  )
}
// one mono row of a diff / config; add = a "+" row with a soft NET tint behind it; box = an outline (warn / fault)
function MonoRow({ x, y, text, w, p = 1, o = 1, add, box, boxO = 1, glow = 0, dim = 0, s = 19 }) {
  if (o <= 0.001) return null
  const bw = w ?? monoW(text, s) + 16
  const c = box === 'fault' ? FAULT : box === 'ok' ? OK : WARN
  return (
    <g opacity={o * (1 - 0.65 * clamp(dim))}>
      {glow > 0.001 && <rect x={x - 8} y={y - s - 1} width={bw} height={s + 10} rx="6" fill={WARN} opacity={0.35 * glow} />}
      {add && <rect x={x - 8} y={y - s + 1} width={bw} height={s + 6} rx="5" fill={NET} />}
      {box && boxO > 0.001 && <rect x={x - 9} y={y - s} width={bw + 2} height={s + 8} rx="6" fill="none" stroke={c} strokeWidth="2.6" opacity={boxO} />}
      <Txt x={x} y={y} s={s} w={700} anchor="start" mono>{typ(text, p)}</Txt>
    </g>
  )
}
// a commit dot
function CDot({ x, y, o = 1, r = 9, s = 1, ring = 0, tone, hi = 0, label, lo = 1, ly, lFill }) {
  if (o <= 0.001) return null
  const fill = tone === 'fault' ? FAULT : tone === 'warn' ? WARN : PRI
  return (
    <g opacity={o}>
      {hi > 0.001 && <circle cx={x} cy={y} r={r + 9} fill={WARN} opacity={0.35 * hi} />}
      {ring > 0.001 && <circle cx={x} cy={y} r={r + 8} fill="none" stroke={PRI} strokeWidth="2.6" opacity={ring} />}
      <circle cx={x} cy={y} r={r * s} fill={fill} stroke="var(--background)" strokeWidth="2.5" />
      {label && lo > 0.001 && <Lt x={x} y={ly ?? y + 32} s={19} w={700} o={lo} fill={lFill || PRI}>{label}</Lt>}
    </g>
  )
}
// a file glyph (a page with a folded corner)
function FileIcon({ x, y, s = 1, o = 1, c = SEC }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -10 -13 L 5 -13 L 11 -7 L 11 13 L -10 13 Z" fill="var(--surface)" stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 5 -13 L 5 -7 L 11 -7 M -5 -3 L 6 -3 M -5 2 L 6 2 M -5 7 L 3 7" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
    </g>
  )
}
const Gear = ({ x, y, s = 0.9, o = 1, hi = 0, rot = 0 }) => (o > 0.001 ? <g opacity={o}>{hi > 0.001 && <circle cx={x} cy={y} r={24} fill={WARN} opacity={0.3 * hi} />}<StoryGlyph kind="gear" x={x} y={y} s={s} rot={rot} c={PRI} /></g> : null)
// a curved arrow (quadratic) with a head
function CurveArrow({ a, c, b, p = 1, o = 1, col = PRI, w = 3, dash }) {
  if (o <= 0.001 || p <= 0.001) return null
  const pts = qcurve(a, c, b, 20)
  const sh = partial(pts, p)
  const e = sh[sh.length - 1], q = sh[Math.max(0, sh.length - 2)]
  const ang = Math.atan2(e[1] - q[1], e[0] - q[0])
  return (
    <g opacity={o}>
      <path d={dOf(sh)} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      {p > 0.5 && <path d={`M ${e[0] + 3 * Math.cos(ang)} ${e[1] + 3 * Math.sin(ang)} L ${e[0] - 12 * Math.cos(ang) - 7 * Math.sin(ang)} ${e[1] - 12 * Math.sin(ang) + 7 * Math.cos(ang)} L ${e[0] - 12 * Math.cos(ang) + 7 * Math.sin(ang)} ${e[1] - 12 * Math.sin(ang) - 7 * Math.cos(ang)} Z`} fill={col} />}
    </g>
  )
}
// Dana's small speech chip: a "D" badge + one short line
function DanaChip({ x, y, text, o = 1, p = 1, anchor = 'start' }) {
  if (o <= 0.001) return null
  const W = textW(text, 19) + 64
  const x0 = anchor === 'middle' ? x - W / 2 : anchor === 'end' ? x - W : x
  return (
    <g opacity={o} data-obj="dana chip">
      <rect x={x0} y={y - 17} width={W} height="34" rx="17" fill="var(--surface)" stroke="var(--accent-blue)" strokeWidth="2.4" />
      <circle cx={x0 + 18} cy={y} r="12" fill={tint('var(--accent-blue)', 40)} stroke="var(--accent-blue)" strokeWidth="2" />
      <Txt x={x0 + 18} y={y + 6} s={19} w={900}>D</Txt>
      <Txt x={x0 + 40} y={y + 7} s={19} w={700} anchor="start">{typ(text, p)}</Txt>
    </g>
  )
}

// ====================================================================================================================
// 15 · git — Source control (`git-graph`)
// ====================================================================================================================
const GIT_SLOTS = ['Version control', 'Central repository', 'Branching', 'Conflict identification']
function gitGeo(P) {
  return P
    ? { y: 260, x0: 90, x1: 500, dots: [110, 160, 210, 260, 310], by: 190, bRise: 350, bEnd: 440, bDots: [384, 432], mx: 492, card: [24, 300, 516, 460], repo: [270, 140, 360, 64], laptop: [110, 340], gear: [430, 340], truth: [270, 430] }
    : { y: 300, x0: 110, x1: 880, dots: [140, 220, 300, 380, 460], by: 200, bRise: 510, bEnd: 800, bDots: [600, 720], mx: 860, card: [470, 96, 920, 250], repo: [480, 160, 300, 76], laptop: [240, 340], gear: [720, 340], truth: [480, 440] }
}
// the branch path: up from the root dot, along, and (merge) back down into main
const branchPts = (G, root) => [[root, G.y], ...qcurve([root, G.y], [root + 8, G.by], [root + 50, G.by], 8).slice(1), [G.bEnd, G.by]]
const mergePts = (G, from, to) => qcurve([from, G.by], [to - 6, G.by], [to, G.y], 12)
function trackerFill(A, keys) { return keys.map(k => (k == null ? 0 : k === 1 ? 1 : A.p(k, 0.9, 0, lin))) }
// the phone pill under the dots shows for 2.5 s after a slot fills
// phone top lane: the tracker's dots on the left and a pill naming the CURRENT feature beside them, kept all beat
// (the shared FeatureTracker's phone pill only shows for 2.5 s after each word)
function PhoneTrack({ n, fill, labels, none, o = 1, pulse = 0, y = 46 }) {
  if (o <= 0.001) return null
  let cur = -1
  fill.forEach((v, i) => { if (v > 0.001) cur = i })
  const pt = cur < 0 ? none : typ(`${cur + 1} · ${labels[cur]}`, fill[cur] * 1.2)
  return (
    <g opacity={o} data-obj="feature tracker">
      {Array.from({ length: n }, (_, i) => (fill[i] > 0.001 ? <OkDot key={i} x={40 + i * 26} y={y} r={9 + 2 * pulse} o={Math.min(1, fill[i] * 3)} /> : <circle key={i} cx={40 + i * 26} cy={y} r={8 + 2 * pulse} fill="var(--background)" stroke={SEC} strokeWidth="2" />))}
      <Tag x={40 + (n - 1) * 26 + 16} y={y} text={pt || ' '} tone={cur < 0 ? 'soft' : 'neutral'} minW={40} />
    </g>
  )
}
const pillO = (A, keys) => Math.max(0, ...keys.map(k => (k ? win(A, k, null, 2.5) : 0)))

function GitGraph({ A, P }) {
  const G = gitGeo(P), b = A.b
  const els = []
  // ---- the line view ↔ repo view (b3)
  const repoK = b === 3 ? A.p('repo', 0.8, 0, easeInOut) : b === 4 ? 1 - A.p('branching4', 0.8, 0, easeInOut) : 0
  const [rx, ry, rw, rh] = G.repo
  const lineY = mix(G.y, ry, repoK)
  const dotsAll = [...G.dots]
  const nDots = b >= 2 ? (A.on('undo2') ? 5 : 4) : b >= 1 && A.on('commit1') ? 4 : 3
  const dotX = i => mix(G.dots[i], rx - rw / 2 + 110 + i * ((rw - 130) / 4), repoK)
  const lx0 = mix(G.x0, rx - rw / 2, repoK), lx1 = mix(G.x1, rx + rw / 2, repoK)
  const careK = pk(A, 'care0', 1.4)
  // the repo box (drawn under the line)
  if (repoK > 0.001) {
    els.push(
      <g key="repo" opacity={repoK}>
        {glowR(rx - rw / 2, ry - rh / 2, rw, rh, pk(A, 'history3', 1.4), 12)}
        <rect x={rx - rw / 2} y={ry - rh / 2} width={rw} height={rh} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
        <Txt x={rx - rw / 2 + 16} y={ry + 7} s={P ? 19 : 20} w={800} anchor="start">repo</Txt>
        {A.p('server3', 0.4) > 0.001 && <g opacity={A.p('server3', 0.4)}><Dev type="server" x={rx - rw / 2 - (P ? 34 : 44)} y={ry} s={P ? 0.6 : 0.75} hi={pk(A, 'server3', 1)} /></g>}
      </g>,
    )
  }
  const lineO = 1
  els.push(
    <g key="main" opacity={lineO}>
      {(careK > 0.001 || pk(A, 'main4', 1.6) > 0.001) && <line x1={lx0} y1={lineY} x2={lx1} y2={lineY} stroke={WARN} strokeWidth="14" opacity={0.3 * Math.max(careK, pk(A, 'main4', 1.6))} strokeLinecap="round" />}
      <line x1={lx0 + (repoK > 0.5 ? 70 : 0)} y1={lineY} x2={lx1 - (repoK > 0.5 ? 14 : 0)} y2={lineY} stroke={SEC} strokeWidth="4" strokeLinecap="round" />
      {repoK < 0.3 && <Lt x={G.x0 - 10} y={lineY + 7} s={19} w={700} anchor="end" fill={SEC} o={1 - repoK * 3}>main</Lt>}
    </g>,
  )
  // ---- the commit dots
  const fileDrop = i => (b === 0 ? A.p('files0', 0.6, i * 0.2, easeInOut) : 1)
  dotsAll.forEach((x0, i) => {
    if (i >= nDots) return
    const x = dotX(i)
    const isNew = i === 3 && b === 1 ? pop(A, 'commit1') : i === 4 && b === 2 ? pop(A, 'undo2') : 1
    const fri = i === 2 && b === 2 ? A.p('fridays2', 0.4) * fo(A, 'undo2', 0.6, 0.4) : 0
    const ring = b === 2 && (i === 0 || i === 3) ? win(A, 'compare2', 'fridays2') : 0
    const glowH = b === 3 ? pk(A, 'history3', 1.4) : 0
    const lab = b === 2 && i === 2 ? 'Fri' : b === 2 && i === 4 ? 'revert' : null
    const lo = b === 2 && i === 2 ? A.p('fridays2', 0.3) : b === 2 && i === 4 ? A.p('undo2', 0.3) : 0
    els.push(<CDot key={`d${i}`} x={x} y={lineY} s={isNew} tone={fri > 0.5 ? 'fault' : undefined} ring={ring} hi={glowH} label={lab} lo={lo} />)
    if (b === 2 && i === 4) els.push(<g key="rvok" opacity={A.p('undo2', 0.3, 0.3)}><OkDot x={x + 16} y={lineY - 18} r={9} /></g>)
    if (b === 0) {
      const d = fileDrop(i)
      if (d > 0.001 && d < 0.999) els.push(<FileIcon key={`f${i}`} x={x} y={mix(lineY - 80, lineY - 30, d)} s={0.8} o={Math.min(1, d * 3) * (1 - d * 0.4)} />)
    }
  })
  if (b === 0) els.push(<g key="burstf">{[0, 1, 2].map(i => <Burst key={i} x={dotX(i)} y={lineY} s={A.since('files0') - 0.6 - i * 0.2} r={14} reduced={A.reduced} />)}</g>)
  // ---- b1 the commit card
  if (b === 1 || b === 2) {
    // header on «commit», author + time on «who» / «when», the message typed by «why» + 1.5 s, and on «diff» (the last
    // word) the banner lines become the diff (the Lab 25 banner text)
    const [x0, y0p, x1, y1p] = G.card
    const y0 = P ? y0p : 84, y1 = P ? y1p : 270
    const cardP = b === 1 ? A.p('commit1', 0.4) : fo(A, 'compare2', 0.4)
    const dx = dotX(3)
    const dk = b === 1 ? A.p('diff1', 0.3) : 1
    const lines = ['banner motd #Brightwater', '  Veterinary network.', '  Authorized staff only.#']
    const pitch = P ? 22 : 24, ly0 = y0 + (P ? 100 : 108)
    els.push(<line key="lead" x1={dx} y1={lineY - 12} x2={P ? dx : x0 + 20} y2={P ? y0 : y1} stroke={SEC} strokeWidth="2" strokeDasharray="4 4" opacity={cardP} />)
    els.push(
      <Card key="card" x0={x0} y0={y0} x1={x1} y1={y1} o={cardP} title="commit" obj="commit card">
        <Txt x={x0 + 18} y={y0 + (P ? 50 : 54)} s={19} w={700} anchor="start" o={b === 1 ? A.p('who1', 0.3) : 1}>{`author: you${A.on('when1') ? ' · Tue 14:05' : ''}`}</Txt>
        <Txt x={x0 + 18} y={y0 + (P ? 74 : 80)} s={19} w={700} anchor="start" o={b === 1 ? A.p('why1', 0.3) : 1}>{typ('message: add login banner', b === 1 ? A.p('why1', 1.5, 0, lin) : 1)}</Txt>
        {lines.map((t, i) => <MonoRow key={i} x={x0 + 22} y={ly0 + i * pitch} text={`${dk > 0.5 && i === 0 ? '+' : ' '} ${t}`} add={dk > 0.5} w={P ? 440 : 400} o={b === 1 ? A.p('commit1', 0.3, 0.3) : 1} glow={b === 1 ? pk(A, 'diff1', 1.2) : 0} />)}
        <Tag x={x1 - 14} y={y0 + 22} text="+1 line" anchor="end" mono tone="neutral" o={dk} />
      </Card>,
    )
  }
  // ---- b2 compare, go back, Friday, undo
  if (b === 2) {
    const a = [dotX(3), lineY - 14], z = [dotX(0), lineY - 14]
    const cmpO = win(A, 'compare2', 'fridays2')
    els.push(<g key="cmp" opacity={cmpO}><Tag x={(dotX(0) + dotX(3)) / 2} y={lineY + (P ? 40 : 44)} text="≠ 3 lines" anchor="middle" tone="neutral" /></g>)
    els.push(<CurveArrow key="back" a={a} c={[(a[0] + z[0]) / 2, lineY - (P ? 90 : 110)]} b={z} p={A.p('back2', 0.9, 0, easeInOut)} o={fo(A, 'fridays2', 0.4)} />)
    const [x0, y0, x1] = G.card
    const fo2 = A.p('exactly2', 0.4) * fo(A, 'undo2', 0.5, 0.8)
    const cy = P ? y0 + 20 : y0 + 30
    els.push(
      <g key="fridiff" opacity={fo2}>
        <line x1={dotX(2)} y1={lineY - 12} x2={P ? dotX(2) : x0 + 20} y2={P ? cy : cy + 76} stroke={SEC} strokeWidth="2" strokeDasharray="4 4" />
        <Card x0={x0} y0={cy} x1={x1} y1={cy + 76} title="Friday's change" obj="friday diff">
          <MonoRow x={x0 + 22} y={cy + 60} text="- ntp server 192.168.10.10" box="fault" />
        </Card>
      </g>,
    )
  }
  // ---- b3 the repo view: pull / push / automation / truth
  if (b >= 3 && b <= 4) {
    const out = b === 4 ? fo(A, 'branching4', 0.4) : 1
    const [lx, ly] = G.laptop, [gx, gy] = G.gear
    const bx0 = rx - rw / 2, by1 = ry + rh / 2
    const lapO = A.p('pulls3', 0.4) * out
    const pullP = A.p('pulls3', 0.6, 0.1), pushP = A.p('pushes3', 0.6)
    const pa = [bx0 + (P ? 70 : 90), by1 + 4], pb = [lx + 14, ly - 26]
    const qa = [lx - 14, ly - 26], qb = [bx0 + (P ? 46 : 60), by1 + 4]
    els.push(
      <g key="clients" opacity={out}>
        <Laptop x={lx} y={ly} s={P ? 0.9 : 1} o={lapO} />
        <Lt x={lx} y={ly + 44} s={19} w={700} o={lapO}>you</Lt>
        <g opacity={A.p('pulls3', 0.3)}><Arrow x1={pa[0]} y1={pa[1]} x2={pb[0]} y2={pb[1]} p={pullP} /></g>
        <Lt x={(pa[0] + pb[0]) / 2 + 16} y={(pa[1] + pb[1]) / 2 + 8} s={19} w={800} anchor="start" o={A.p('pulls3', 0.3, 0.4)}>pull</Lt>
        <g opacity={A.p('pushes3', 0.3)}><Arrow x1={qa[0]} y1={qa[1]} x2={qb[0]} y2={qb[1]} p={pushP} /></g>
        <Lt x={(qa[0] + qb[0]) / 2 - 16} y={(qa[1] + qb[1]) / 2 + 8} s={19} w={800} anchor="end" o={A.p('pushes3', 0.3, 0.4)}>push</Lt>
        <Gear x={gx} y={gy} s={1.1} o={A.p('automation3', 0.4)} rot={A.reduced ? 0 : A.t * 40} />
        <g opacity={A.p('automation3', 0.3)}><Arrow x1={rx + rw / 2 - (P ? 60 : 70)} y1={by1 + 4} x2={gx - 6} y2={gy - 30} p={A.p('automation3', 0.6, 0.2)} /></g>
        <Lt x={(rx + rw / 2 - (P ? 60 : 70) + gx) / 2 + 14} y={(by1 + gy - 30) / 2 + 8} s={19} w={800} anchor="start" o={A.p('automation3', 0.3, 0.6)}>reads</Lt>
        <Tag x={G.truth[0]} y={G.truth[1]} text="single source of truth" anchor="middle" tone="neutral" o={A.p('truth3', 0.4)} p={tp(A, 'truth3', 'single source of truth')} hi={pk(A, 'truth3', 1.2, 0.8)} />
      </g>,
    )
  }
  // ---- b4–b5 the branch
  if (b >= 4) {
    const root = G.dots[4]
    const bp = branchPts(G, root)
    const grow = b === 4 ? A.p('branch4', 0.9, 0, easeInOut) : 1
    const merged = b === 5 ? A.p('merged5', 0.8, 0, easeInOut) : 0
    els.push(<path key="br" d={dOf(partial(bp, grow))} fill="none" stroke={PRI} strokeWidth="4" strokeLinecap="round" />)
    els.push(<Lt key="brl" x={root + 56} y={G.by - 16} s={19} w={700} anchor="start" o={A.p('branch4', 0.3, 0.6)}>your branch</Lt>)
    els.push(<g key="rootring" opacity={pk(A, 'starts4', 1.2)}><circle cx={root} cy={G.y} r="18" fill="none" stroke={PRI} strokeWidth="2.6" /></g>)
    G.bDots.forEach((x, i) => els.push(<CDot key={`bd${i}`} x={x} y={G.by} s={b === 4 ? pop(A, 'test4') : 1} o={A.p('test4', 0.3, i * 0.3)} />))
    const testO = A.p('test4', 0.3, 0.6) * (b === 5 ? fo(A, 'merge5', 0.3) : 1)
    els.push(<g key="testok" opacity={testO}><Tag x={G.bDots[1] + (P ? -24 : 0)} y={G.by + 36} text="test ✓" anchor="middle" tone="ok" /></g>)
    const tagsO = b === 4 ? 1 : P ? fo(A, 'merge5', 0.3) : 1
    els.push(<g key="mainprod" opacity={tagsO}><Tag x={P ? 36 : 120} y={G.y + 40} text="main = production" tone="neutral" o={A.p('main4', 0.4)} /></g>)
    els.push(<g key="nochg" opacity={tagsO}><Tag x={P ? 504 : 470} y={G.y + 40} text="no change" anchor={P ? 'end' : 'start'} o={A.p('untouched4', 0.4)} /></g>)
    if (b === 5) {
      const mp = mergePts(G, G.bEnd, G.mx)
      els.push(<path key="mg" d={dOf(partial(mp, merged))} fill="none" stroke={PRI} strokeWidth="4" strokeLinecap="round" />)
      els.push(<CDot key="md" x={G.mx} y={G.y} s={pop(A, 'merged5')} o={A.p('merged5', 0.2, 0.7)} />)
      els.push(<g key="mb">{burst(A, 'merged5', G.mx, G.y, 16)}</g>)
      // the merge request card at the branch's end
      const [x0, y0, x1, y1] = P ? G.card : [600, 76, 910, 170]
      const mo = A.p('merge5', 0.4)
      els.push(
        <Card key="mr" x0={x0} y0={y0} x1={x1} y1={y1} o={mo} title="merge request" obj="merge request">
          <g opacity={A.p('reviews5', 0.35)}>
            <Person x={x0 + 36} y={y0 + (P ? 82 : 60)} />
            <Txt x={x0 + 60} y={y0 + (P ? 92 : 70)} s={19} w={700} anchor="start">review ✓</Txt>
          </g>
          <g opacity={A.p('tests5', 0.35)}>
            <OkDot x={x0 + (P ? 252 : 200)} y={y0 + (P ? 86 : 64)} r={10} />
            <Txt x={x0 + (P ? 270 : 218)} y={y0 + (P ? 92 : 70)} s={19} w={700} anchor="start">tests</Txt>
          </g>
        </Card>,
      )
    }
  }
  // ---- b0 the naming trap: a "source control" box; some call the WHOLE box "version control" (✕ on the exam), then
  // the name drops into slot 1 of the four
  const trapO = b === 0 ? A.p('careful0', 0.4) : b === 1 ? fo(A, 'version1', 0.4) : 0
  if (trapO > 0.001) {
    const [bx0, by0, bx1, by1] = P ? [40, 330, 500, 500] : [280, 340, 680, 500]
    const sx = P ? [60, 280] : [300, 490], sw = P ? 200 : 170, sy = P ? [382, 438] : [388, 442], sh = 42
    const tx0 = bx0 + 20 + textW('source control', 20) + 24, ty0 = by0 + 26
    const vw = tagW('version control')
    const fly = b === 0 ? A.p('first0', 0.9, 0, easeInOut) : 1
    const tagAt = [mix(tx0 + vw / 2, sx[0] + sw / 2, fly), mix(ty0, sy[0] + sh / 2, fly)]
    const wholeHi = b === 0 ? pk(A, 'whole0', 1.4) : 0
    const slotHi = b === 0 ? pk(A, 'first0', 1.2, 0.8) : 0
    els.push(<g key="trap" opacity={trapO} data-obj="naming trap">
      {glowR(bx0, by0, bx1 - bx0, by1 - by0, wholeHi, 14)}
      <rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      <Txt x={bx0 + 20} y={by0 + 33} s={20} w={800} anchor="start">source control</Txt>
      {[0, 1, 2, 3].map(i => {
        const x = sx[i % 2], y = sy[i < 2 ? 0 : 1]
        const lit = i === 0 && fly > 0.98
        return <g key={i} opacity={b === 0 ? A.p('careful0', 0.3, 0.3 + i * 0.12) : 1}>
          {i === 0 && glowR(x, y, sw, sh, slotHi, 10)}
          <rect x={x} y={y} width={sw} height={sh} rx="10" fill="none" stroke={lit ? WARN : SEC} strokeWidth={lit ? 2.6 : 1.8} strokeDasharray={lit ? undefined : '6 5'} />
          {i > 0 && <Txt x={x + 16} y={y + 28} s={19} w={700} anchor="start" fill={SEC}>{`${i + 1} ·`}</Txt>}
          {i === 0 && fly < 0.02 && <Txt x={x + 16} y={y + 28} s={19} w={700} anchor="start" fill={SEC}>1 ·</Txt>}
        </g>
      })}
      <g opacity={b === 0 ? A.p('whole0', 0.35) : 1}>
        {fly < 0.98
          ? <Tag x={tagAt[0]} y={tagAt[1]} text="version control" anchor="middle" tone={fly > 0.5 ? 'warn' : 'neutral'} />
          : <Txt x={sx[0] + sw / 2} y={sy[0] + 28} s={19} w={800}>version control</Txt>}
        {fly < 0.05 && <XBadgeS x={tagAt[0] + vw / 2 - 4} y={tagAt[1] - 16} s={0.6} tone="neutral" o={b === 0 ? A.p('exam0', 0.3) : 0} />}
      </g>
    </g>)
  }
  // ---- the top lane: tags (desktop left half), the tracker
  const srcO = A.p('source0', 0.35)
  const gitO = A.p('git0', 0.35)
  const cauP = b === 0 ? A.p('version0', 0.3) : 1
  const cauO = b === 0 ? cauP : b === 1 ? fo(A, 'version1', 0.4) : 0
  const cauText = `version control =${A.on('feature0') ? ' feature 1 of 4' : ''}`
  const cauTyped = !A.on('version0') ? '' : A.on('feature0') ? typ(cauText, mix(17 / 32, 1, A.p('feature0', 0.6, 0, lin))) : typ('version control =', A.p('version0', 0.7, 0, lin))
  const cauHi = pk(A, 'feature0', 1.2, 0.5)
  const fill = [b >= 1 ? (b === 1 ? A.p('version1', 0.9, 0, lin) : 1) : 0, b >= 3 ? (b === 3 ? A.p('central3', 0.9, 0, lin) : 1) : 0, b >= 4 ? (b === 4 ? A.p('branching4', 0.9, 0, lin) : 1) : 0, 0]
  const trO = b === 0 ? A.p('four0', 0.4) : 1
  if (!P) {
    els.push(
      <g key="lane">
        <Tag x={40} y={46} text="source control" tone="neutral" o={srcO} />
        <Tag x={40 + tagW('source control') + 10} y={46} text="Git" tone="neutral" o={gitO} />
        <g opacity={cauO}><Tag x={40} y={88} text={cauTyped || ' '} tone="warn" minW={60} hi={cauHi} /></g>
        <FeatureTracker P={false} n={4} slots={GIT_SLOTS} fill={fill} o={trO} pulse={[0, 0, 0, 0]} />
      </g>,
    )
  } else {
    const srcLane = b === 0 ? A.p('source0', 0.3) * fo(A, 'four0', 0.3) : 0
    const cauLane = b === 0 ? A.p('version0', 0.3) : b === 1 ? fo(A, 'version1', 0.4) : 0
    const pill = pillO(A, ['version1', 'central3', 'branching4'])
    els.push(
      <g key="lane">
        <g opacity={srcLane}>
          <Tag x={270 - (tagW('source control') + 10 + tagW('Git') * gitO) / 2} y={46} text="source control" tone="neutral" />
          <Tag x={270 - (tagW('source control') + 10 + tagW('Git') * gitO) / 2 + tagW('source control') + 10} y={46} text="Git" tone="neutral" o={gitO} />
        </g>
        <g opacity={cauLane}><Tag x={270} y={88} text={cauTyped || ' '} anchor="middle" tone="warn" minW={60} hi={cauHi} /></g>
        <PhoneTrack n={4} fill={fill} labels={GIT_SLOTS} none="4 features" o={trO} />
        {void pill}
      </g>,
    )
  }
  return <g data-obj="git graph">{els}</g>
}

// ====================================================================================================================
// 16 · conflict — A VLAN at North (`git-conflict`, match cut from git)
// ====================================================================================================================
function conflictGeo(P) {
  return P
    ? { y: 230, x0: 40, x1: 500, root: 150, compact: i => 100 + i * 10, gitY: 260, repo: [60, 230], laptop: [60, 140], north: [470, 104], by: 170, bEnd: 400, sy: 290, sEnd: 210, sMerge: 250, yMerge: 444, label: [260, 152], card: [24, 330, 516, 490], conf: [24, 500, 516, 610], samLines: [316, 266], gear: [400, 104] }
    : { y: 300, x0: 80, x1: 880, root: 200, compact: i => 140 + i * 12, gitY: 300, repo: [100, 300], laptop: [110, 420], north: [900, 150], by: 220, bEnd: 440, sy: 380, sEnd: 440, sMerge: 500, yMerge: 580, label: [200, 202], card: [470, 96, 850, 250], conf: [470, 96, 850, 250], samLines: [200, 404], gear: [900, 250] }
}
const SAM_LINES = ['+ - vlan: 40', '+   name: X-ray', '+   room: 4']
const YOUR_LINES = ['+ - vlan: 40', '+   name: Imaging', '+   room: 4']
function GitConflict({ A, P }) {
  const C = conflictGeo(P), Gg = gitGeo(P), b = A.b
  const els = []
  const dim = b === 7 || b === 8 ? (b === 7 ? 1 - 0.9 * A.p('document7', 0.5) : 0.1) : b === 9 ? mix(0.1, 1, A.p('twentyfive9', 0.6)) : 1
  // ---- frame 1 = git's last frame (main line + its six dots), then the history squeezes left on «VLAN»
  const sq = b === 0 ? A.p('vlan0', 0.9, 0, easeInOut) : 1
  const ly = mix(C.gitY, C.y, sq)
  const gitDots = [...Gg.dots, Gg.mx]
  const g = []
  const mainHi = 0
  g.push(<line key="ml" x1={mix(Gg.x0, C.x0 + (P ? 50 : 60), sq)} y1={ly} x2={C.x1} y2={ly} stroke={SEC} strokeWidth="4" strokeLinecap="round" />)
  if (mainHi) g.push(null)
  // the repo box (faint) at the line's left end + the laptop
  const [rpx, rpy] = C.repo
  g.push(
    <g key="repo" opacity={0.55 * sq}>
      <rect x={rpx - 24} y={rpy - 17} width="48" height="34" rx="7" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Dev type="server" x={rpx} y={rpy} s={0.38} />
    </g>,
  )
  g.push(<Lt key="repol" x={rpx} y={rpy + (P ? 40 : -26)} s={19} w={700} fill={SEC} o={0.8 * sq}>repo</Lt>)
  const [lpx, lpy] = C.laptop
  g.push(<Laptop key="lap" x={lpx} y={lpy} s={P ? 0.8 : 0.9} o={sq} />)
  // pull (b0), push (b2)
  const pullO = b === 0 ? A.p('pull0', 0.3) : b === 1 ? 1 : b === 2 ? fo(A, 'push2', 0.3) : 0
  const pushO = b === 2 ? A.p('push2', 0.3) : b > 2 && b < 7 ? fo(A, '#3', 0.4, 2) : 0
  const vdir = P ? -1 : 1
  if (pullO > 0.001) g.push(<g key="pull" opacity={pullO}><Arrow x1={rpx + 8} y1={rpy + vdir * 22} x2={lpx + 8} y2={lpy - vdir * 22} p={b === 0 ? A.p('pull0', 0.5) : 1} /><Lt x={rpx + 22} y={(rpy + lpy) / 2 + 7} s={19} w={800} anchor="start">pull</Lt></g>)
  if (pushO > 0.001) g.push(<g key="push" opacity={pushO}><Arrow x1={lpx - 8} y1={lpy - vdir * 22} x2={rpx - 8} y2={rpy + vdir * 22} p={b === 2 ? A.p('push2', 0.5) : 1} /><Lt x={rpx + 22} y={(rpy + lpy) / 2 + 7} s={19} w={800} anchor="start">push</Lt></g>)
  gitDots.forEach((x, i) => g.push(<CDot key={`gd${i}`} x={mix(x, C.compact(i), sq)} y={ly} r={mix(9, 6, sq)} />))
  // ---- your branch
  const root = C.root
  const yb = [[root, C.y], ...qcurve([root, C.y], [root + 6, C.by], [root + 44, C.by], 8).slice(1), [C.bEnd, C.by]]
  const ybP = b === 0 ? A.p('branch0', 0.9, 0, easeInOut) : 1
  if (ybP > 0.001) {
    g.push(<path key="yb" d={dOf(partial(yb, ybP))} fill="none" stroke={PRI} strokeWidth="4" strokeLinecap="round" />)
    const lab = 'add-north-imaging-vlan'
    g.push(<Lt key="ybl" x={P ? C.label[0] : C.label[0]} y={C.label[1]} s={19} w={700} anchor={P ? 'middle' : 'start'} mono o={b === 0 ? A.p('branch0', 0.3, 0.4) : 1}>{b === 0 ? typ(lab, A.p('branch0', 1, 0.4, lin)) : lab}</Lt>)
  }
  const ycX = P ? C.bEnd - 40 : C.bEnd - 60
  g.push(<CDot key="yc" x={ycX} y={C.by} s={b === 1 ? pop(A, 'commit1') : 1} o={b >= 1 ? A.p('commit1', 0.2) : 0} />)
  // your merge (b3 «merge» starts down; b5 «completes» lands)
  const ymPts = qcurve([C.bEnd, C.by], [C.yMerge - 4, C.by], [C.yMerge, C.y], 12)
  const ymP = b === 3 ? 0.55 * A.p('merge3', 0.8, 0, easeInOut) : b === 4 ? 0.55 : b === 5 ? mix(0.55, 1, A.p('completes5', 0.6, 0, easeInOut)) : b > 5 ? 1 : 0
  if (ymP > 0.001) g.push(<path key="ym" d={dOf(partial(ymPts, ymP))} fill="none" stroke={PRI} strokeWidth="4" strokeLinecap="round" strokeDasharray={ymP < 0.999 ? '8 6' : undefined} />)
  if (b >= 5) { g.push(<CDot key="ymd" x={C.yMerge} y={C.y} s={b === 5 ? pop(A, 'completes5') : 1} o={b === 5 ? A.p('completes5', 0.2, 0.5) : 1} />); if (b === 5) g.push(<g key="ymb">{burst(A, 'completes5', C.yMerge, C.y, 16)}</g>) }
  // ---- Sam's branch (b3)
  const sb = [[root, C.y], ...qcurve([root, C.y], [root + 6, C.sy], [root + 44, C.sy], 8).slice(1), [C.sEnd, C.sy]]
  const sbP = b === 3 ? A.p('earlier3', 0.9, 0, easeInOut) : b > 3 ? 1 : 0
  if (sbP > 0.001) {
    g.push(<path key="sb" d={dOf(partial(sb, sbP))} fill="none" stroke={SEC} strokeWidth="4" strokeLinecap="round" />)
    g.push(<Lt key="sbl" x={P ? 110 : root} y={P ? C.sy + 28 : C.samLines[1] + 76} s={19} w={700} anchor="start" fill={PRI} o={b === 3 ? A.p('sam3', 0.4) : b < 5 ? 1 : fo(A, 'completes5', 0.4)}>Sam · another tech</Lt>)
    const smPts = qcurve([C.sEnd, C.sy], [C.sMerge - 4, C.sy], [C.sMerge, C.y], 12)
    const smP = b === 3 ? A.p('merged3', 0.8, 0, easeInOut) : 1
    g.push(<path key="sm" d={dOf(partial(smPts, smP))} fill="none" stroke={SEC} strokeWidth="4" strokeLinecap="round" />)
    g.push(<CDot key="smd" x={C.sMerge} y={C.y} s={b === 3 ? pop(A, 'merged3') : 1} o={b === 3 ? A.p('merged3', 0.2, 0.7) : 1} />)
  }
  // Sam's diff chip (b3 «named» … b5 «completes»)
  const samO = b === 3 ? A.p('named3', 0.4) : b === 4 ? 1 : b === 5 ? fo(A, 'completes5', 0.4) : 0
  const sameK = b === 3 ? A.p('same3', 0.5) : b >= 4 ? 1 : 0
  const xrayDim = b === 5 ? A.p('agree5', 0.4) : 0
  const [slx, sly] = C.samLines
  if (samO > 0.001) {
    SAM_LINES.forEach((t, i) => g.push(<MonoRow key={`sl${i}`} x={P ? slx + 8 : slx} y={sly + i * 24} text={t} add o={samO} p={b === 3 ? A.p('named3', 0.6, i * 0.15, lin) : 1} box={i === 1 && sameK > 0.001 ? 'warn' : undefined} boxO={sameK} dim={i === 1 ? xrayDim : 0} />))
  }
  els.push(<g key="graph" opacity={dim}>{g}</g>)
  // ---- North's mini
  const [nx, ny] = C.north
  const nPulse = pk(A, 'room1', 1.4) + (b === 5 ? pk(A, 'runs5', 1.4, 0.6) : 0)
  els.push(<g key="north" opacity={(b === 0 ? A.p('vlan0', 0.4) : 1) * dim}><SiteBox P={P} x={nx} y={ny} name="North" nameAt={P ? [nx, ny + 40, 'middle'] : [nx, ny - 30, 'middle']} hi={nPulse} /></g>)
  // ---- the card lane
  const [cx0, cy0, cx1, cy1] = C.card
  const diffO = b === 1 ? A.p('edit1', 0.4) : b === 2 ? fo(A, 'request2', 0.3) : 0
  if (diffO > 0.001) {
    const msg = ['Add imaging VLAN 40 at North', 'for the new X-ray room']
    const mp = b === 1 ? A.p('message1', 1.1, 0, lin) : 1
    const n1 = msg[0].length, tot = n1 + msg[1].length
    els.push(
      <Card key="diff" x0={cx0} y0={cy0} x1={cx1} y1={cy1} o={diffO} title="north_vars.yml" obj="diff card">
        {YOUR_LINES.map((t, i) => <MonoRow key={i} x={cx0 + 24} y={cy0 + 56 + i * 24} text={t} add o={b === 1 ? A.p('forty1', 0.2, i * 0.35) : 1} p={b === 1 ? A.p('forty1', 0.35, i * 0.35, lin) : 1} />)}
        <Txt x={cx0 + 16} y={cy0 + 136} s={19} w={600} anchor="start" fill={SEC} o={b === 1 ? A.p('message1', 0.2) : 1}>{typ(msg[0], (mp * tot) / n1)}</Txt>
        <Txt x={cx0 + 16} y={cy0 + 158} s={19} w={600} anchor="start" fill={SEC} o={b === 1 ? A.p('message1', 0.2) : 1}>{typ(msg[1], (mp * tot - n1) / msg[1].length)}</Txt>
      </Card>,
    )
  }
  const mrO = b === 2 ? A.p('request2', 0.4) : b === 3 ? 1 : b === 4 ? (P ? 1 : fo(A, 'conflict4', 0.3)) : b === 5 && P ? fo(A, 'history5', 0.3) : 0
  if (mrO > 0.001) {
    const glowI = i => (b === 2 ? pk(A, 'three2', 0.8, 0.4 + i * 0.5) : 0)
    const sameG = b === 3 ? A.p('same3', 0.5) : b >= 4 ? 1 : 0
    els.push(
      <Card key="mr" x0={cx0} y0={cy0} x1={cx1} y1={cy1} o={mrO} title="merge request" obj="merge request">
        {YOUR_LINES.map((t, i) => <MonoRow key={i} x={cx0 + 24} y={cy0 + 64 + i * 28} text={t} add glow={glowI(i)} box={i === 1 && sameG > 0.001 ? 'warn' : undefined} boxO={sameG} />)}
        <Tag x={cx1 - 16} y={cy0 + 26} text="+3 −0" anchor="end" mono s={20} tone="neutral" o={b === 2 ? A.p('three2', 0.35) : 1} />
      </Card>,
    )
  }
  // the dashed amber link between the two "name:" lines (b3 «same»)
  if (b >= 3 && b <= 4) {
    const lo = b === 3 ? A.p('same3', 0.6) : fo(A, 'conflict4', 0.3)
    const a = P ? [slx + 100, sly + 24 - 20] : [slx + 180, sly + 24 - 6]
    const z = P ? [cx0 + 120, cy0 + 92 + 10] : [cx0 + 10, cy0 + 92 - 6]
    if (lo > 0.001) els.push(<path key="samelink" d={dOf(partial([a, z], A.p('same3', 0.6, 0, easeInOut)))} stroke={WARN} strokeWidth="3" strokeDasharray="7 6" fill="none" opacity={lo} />)
  }
  // Dana reviewing (b2)
  if (b === 2) {
    if (P) els.push(<g key="dana" opacity={win(A, 'dana2', null, 2.5)}><DanaChip x={270} y={46} text="Reviewing…" anchor="middle" /></g>)
    else els.push(<g key="dana" opacity={A.p('dana2', 0.35)}><DanaChip x={250} y={140} text="Reviewing…" /></g>)
  }
  // b4: no guess, no overwrite, the conflict card, a person decides
  if (b === 4 || b === 5) {
    const gzone = P ? [24, 500, 516, 610] : null
    const gO = (b === 4 ? A.p('guess4', 0.3) : 0) * fo(A, P ? 'conflict4' : 'decides4', 0.3)
    const oO = (b === 4 ? A.p('overwrite4', 0.3) : 0) * fo(A, P ? 'conflict4' : 'decides4', 0.3)
    const gx = P ? 110 : 620, gy = P ? 555 : 420
    els.push(<g key="guess" opacity={gO}><Tag x={gx} y={gy} text="guess?" anchor="middle" tone="neutral" /><XBadgeS x={gx + 52} y={gy - 14} s={0.6} tone="neutral" o={A.p('guess4', 0.3, 0.3)} /></g>)
    const ox0 = P ? 200 : 700, ox1 = P ? 460 : 880
    els.push(<g key="ovw" opacity={oO}><Arrow x1={ox0} y1={gy} x2={ox1} y2={gy} p={A.p('overwrite4', 0.6)} /><Lt x={(ox0 + ox1) / 2} y={gy - 14} s={19} w={700}>overwrite</Lt><XBadgeS x={(ox0 + ox1) / 2} y={gy + 2} s={0.7} tone="neutral" o={A.p('overwrite4', 0.3, 0.5)} /></g>)
    void gzone
    const [kx0, ky0, kx1, ky1] = C.conf
    const coO = b === 4 ? A.p('conflict4', 0.4) : fo(A, 'history5', 0.3)
    const fixK = b === 5 ? A.p('fix5', 0.6, 0, easeInOut) : 0
    const midX = (kx0 + kx1) / 2
    const colY = ky0 + (P ? 62 : 70)
    const agree = b === 5 ? A.p('agree5', 0.4) : 0
    els.push(
      <Card key="conf" x0={kx0} y0={ky0} x1={kx1} y1={mix(ky1, ky0 + (P ? 80 : 90), fixK)} o={coO} title={fixK > 0.5 ? 'merged' : 'merge conflict'} stroke={fixK > 0.5 ? 'var(--border)' : WARN} obj="conflict card">
        <g opacity={1 - fixK}>
          <Txt x={kx0 + 20} y={colY} s={19} w={700} anchor="start" fill={SEC}>yours</Txt>
          <Txt x={midX + 20} y={colY} s={19} w={700} anchor="start" fill={SEC}>main</Txt>
          <MonoRow x={kx0 + 26} y={colY + 32} text="name: Imaging" box="warn" boxO={1 - agree} />
          <MonoRow x={midX + 26} y={colY + 32} text="name: X-ray" box="warn" boxO={1 - agree} dim={agree} />
          <OkDot x={kx0 + 26 + monoW('name: Imaging') + 20} y={colY + 26} r={10} o={agree} />
          <g opacity={b === 4 ? A.p('decides4', 0.4) : 1}><Person x={midX} y={colY + 52} /></g>
        </g>
        <MonoRow x={kx0 + 26} y={ky0 + (P ? 62 : 66)} text="name: Imaging" o={fixK} box="ok" boxO={0} />
      </Card>,
    )
  }
  // b5: the automation runs against North; the history card
  if (b === 5) {
    const [gx, gy] = C.gear
    const runO = A.p('runs5', 0.4) * fo(A, '#6', 0.3)
    els.push(
      <g key="run" opacity={runO}>
        <Gear x={gx} y={gy} s={1} rot={A.reduced ? 0 : A.t * 40} />
        {P ? <Arrow x1={gx + 22} y1={gy} x2={nx - 30} y2={ny} p={A.p('runs5', 0.6, 0.2)} /> : <Arrow x1={gx} y1={gy - 22} x2={nx} y2={ny + 26} p={A.p('runs5', 0.6, 0.2)} />}
        <OkDot x={P ? nx + 26 : nx + 30} y={P ? ny - 22 : ny + 14} r={10} o={A.p('runs5', 0.3, 0.8)} />
      </g>,
    )
    const [hx0, hy0, hx1, hy1] = C.card
    const hO = A.p('history5', 0.4)
    const rows = [['who5', 'who: you'], ['when5', 'when: Tue'], ['why5', 'why: X-ray room'], ['approved5', 'approved: Dana']]
    els.push(
      <Card key="hist" x0={hx0} y0={hy0} x1={hx1} y1={hy1} o={hO} title="history" obj="history card">
        {rows.map(([k, t], i) => <Txt key={k} x={hx0 + 24} y={hy0 + 60 + i * 26} s={19} w={700} anchor="start" o={A.p(k, 0.2)}>{typ(t, A.p(k, 0.45, 0, lin))}</Txt>)}
      </Card>,
    )
  }
  // b6: two hunks merge cleanly; the same lines conflict; neighbours conflict
  if (b === 6) {
    const [x0, y0, x1, y1] = C.card
    const fO = A.p('different6', 0.4)
    const rowsY = i => y0 + 48 + i * (P ? 14 : 13)
    const bars = Array.from({ length: 8 }, (_, i) => i)
    const near = A.p('next6', 0.8, 0, easeInOut)
    const huA = mix(1, 3, near), huB = mix(6, 4, near)
    const flashNext = pk(A, 'next6', 1.2, 0.8)
    const hunk = (r, label, lx, o2, amber) => (
      <g opacity={o2}>
        <rect x={x0 + 18} y={rowsY(r) - 8} width={P ? 300 : 230} height="11" rx="3" fill={amber > 0.001 ? tint(WARN, 60) : NET} stroke={amber > 0.001 ? WARN : PRI} strokeWidth="1.6" />
        <Txt x={lx} y={rowsY(r) + 4} s={19} w={700} anchor="start">{label}</Txt>
      </g>
    )
    els.push(
      <Card key="file" x0={x0} y0={y0} x1={x1} y1={y1} o={fO} title="north_vars.yml" obj="file card">
        {bars.map(i => <rect key={i} x={x0 + 18} y={rowsY(i) - 6} width={P ? 300 : 230} height="6" rx="3" fill={SEC} opacity="0.3" />)}
        {hunk(huA, 'yours', x0 + (P ? 330 : 262), 1, flashNext)}
        {hunk(huB, 'Sam’s', x0 + (P ? 400 : 330), 1, flashNext)}
        <OkDot x={x1 - 28} y={y0 + 24} r={11} o={A.p('different6', 0.3, 1) * fo(A, 'same6', 0.3)} />
        <g opacity={pk(A, 'same6', 1.2)}>
          <rect x={x0 + 18} y={rowsY(3) - 9} width={P ? 300 : 230} height="22" rx="4" fill={tint(WARN, 40)} stroke={WARN} strokeWidth="2.6" />
          <Txt x={x0 + (P ? 330 : 262)} y={rowsY(3) + 10} s={19} w={700} anchor="start">both</Txt>
        </g>
      </Card>,
    )
    els.push(<g key="auto" opacity={A.p('itself6', 0.35) * fo(A, 'next6', 0.3)}><Tag x={P ? 270 : (x0 + x1) / 2} y={P ? 520 : y1 + 30} text="auto-merged ✓" anchor="middle" tone="ok" /></g>)
    els.push(<g key="adj" opacity={A.p('next6', 0.35, 0.6)}><Tag x={P ? 270 : (x0 + x1) / 2} y={P ? 520 : y1 + 30} text="next to each other = conflict" anchor="middle" tone="warn" /></g>)
  }
  // b7–b8: the shared-document picture
  if (b === 7 || b === 8) els.push(<DocScene key="doc" A={A} P={P} />)
  // b9: Lab 25: ConfigServer, two versions, the change log
  if (b === 9) {
    const [x0, y0, x1] = C.card
    const so = A.p('store9', 0.4)
    const cx = P ? 70 : x0 + 170, cy = P ? 370 : y0 + 50
    els.push(
      <g key="cfg">
        <g opacity={so}>
          <Dev type="server" x={cx} y={cy} s={P ? 0.7 : 0.8} />
          <Txt x={cx + 34} y={cy - 4} s={19} w={800} anchor="start">ConfigServer</Txt>
          <Txt x={cx + 34} y={cy + 20} s={19} w={700} anchor="start" mono fill={SEC}>192.168.50.10</Txt>
        </g>
        {['hq-v1.cfg', 'hq-v2.cfg'].map((t, i) => <g key={t} opacity={A.p('versions9', 0.35, i * 0.35)}><FileIcon x={(P ? 60 : x0 + 150) + i * 160} y={cy + 66} s={0.9} /><Txt x={(P ? 80 : x0 + 170) + i * 160} y={cy + 73} s={19} w={700} anchor="start" mono>{t}</Txt></g>)}
        <Tag x={P ? 36 : x0 + 130} y={cy + 118} text="change log = commit message" tone="neutral" o={A.p('log9', 0.35)} p={tp(A, 'log9', 'change log = commit message')} />
        {void x1}
      </g>,
    )
    const ld = { d: 'Lab 25 · the golden config', p: 'Lab 25 · golden config, after class 2' }
    const sub = P ? 'saves brightwater-1-8-golden.pkt' : 'after class 2 · saves brightwater-1-8-golden.pkt'
    const lo = A.p('twentyfive9', 0.4)
    const full = P ? ld.p : ld.d
    els.push(<LabStrip key="lab" P={P} y={P ? 576 : 452} lab={25} text={full.replace(/^Lab 25 · /, '')} o={lo} p={A.p('twentyfive9', 0.8, 0, lin)} sub={sub} subP={A.p('twentyfive9', 1, 0.6, lin)} />)
  }
  // ---- the tracker (slots 1–3 ✓, slot 4 on «identification»)
  const fill = [1, 1, 1, b < 4 ? 0 : b === 4 ? A.p('identification4', 0.9, 0, lin) : 1]
  const pill = P ? pillO(A, ['identification4']) : 0
  if (!P) els.push(<FeatureTracker key="tr" P={false} n={4} slots={GIT_SLOTS} fill={fill} />)
  else els.push(<PhoneTrack key="tr" n={4} fill={fill} labels={GIT_SLOTS} none="4 features" o={b === 2 ? 1 - win(A, 'dana2', null, 2.5) : 1} />)
  void pill
  return <g data-obj="git conflict">{els}</g>
}

// the shared document (conflict b7–b8): DocCard + mapping chips; the split into two copies and the join
function DocScene({ A, P }) {
  const b = A.b
  const [x0, y0, x1, y1] = P ? [24, 96, 516, 420] : [80, 96, 600, 440]
  const docO = b === 7 ? A.p('document7', 0.5) : 1
  const els = []
  const split = b === 8 ? A.p('separate8', 0.8, 0, easeInOut) * (1 - A.p('merges8', 0.8, 0, easeInOut)) : 0
  // the page(s)
  const page = (px0, px1, key, o2 = 1, curs) => {
    const lines = Array.from({ length: 9 }, (_, i) => i)
    const histX = px1 - (P ? 150 : 170)
    const showHist = px1 - px0 > 380
    return (
      <g key={key} opacity={o2}>
        <rect x={px0} y={y0} width={px1 - px0} height={y1 - y0} rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
        <rect x={px0} y={y0} width={px1 - px0} height="44" rx="12" fill={tint('var(--text-secondary)', 12)} />
        {lines.map(i => <rect key={i} x={px0 + 24} y={y0 + 70 + i * (P ? 30 : 34)} width={Math.max(30, (showHist ? histX - px0 - 50 : px1 - px0 - 48) * (i % 3 === 2 ? 0.6 : 1))} height="8" rx="4" fill={SEC} opacity="0.35" />)}
        {showHist && (
          <g opacity={1}>
            {glowR(histX, y0 + 56, (P ? 150 : 170) - 16, y1 - y0 - 72, pk(A, 'hist7', 1.6), 10)}
            <rect x={histX} y={y0 + 56} width={(P ? 150 : 170) - 16} height={y1 - y0 - 72} rx="10" fill="none" stroke={SEC} strokeWidth="1.8" />
            <Txt x={histX + 12} y={y0 + 84} s={19} w={800} anchor="start" fill={SEC}>history</Txt>
            {[0, 1, 2].map(i => <g key={i}><circle cx={histX + 20} cy={y0 + 112 + i * 34} r="5" fill={SEC} /><rect x={histX + 32} y={y0 + 108 + i * 34} width={P ? 80 : 100} height="8" rx="4" fill={SEC} opacity="0.4" /></g>)}
          </g>
        )}
        {curs}
      </g>
    )
  }
  const curs = (cx, cy, name, o2, tone) => (o2 > 0.001 ? (
    <g opacity={o2} key={name}>
      <line x1={cx} y1={cy - 14} x2={cx} y2={cy + 10} stroke={tone === 'warn' ? WARN : PRI} strokeWidth="3" />
      <line x1={cx - 5} y1={cy - 14} x2={cx + 5} y2={cy - 14} stroke={tone === 'warn' ? WARN : PRI} strokeWidth="2.4" />
      <line x1={cx - 5} y1={cy + 10} x2={cx + 5} y2={cy + 10} stroke={tone === 'warn' ? WARN : PRI} strokeWidth="2.4" />
      <Tag x={cx + 8} y={cy - 30} text={name} s={19} tone={tone === 'warn' ? 'warn' : 'neutral'} />
    </g>
  ) : null)
  const twoO = b === 7 ? A.p('two7', 0.35) : fo(A, 'separate8', 0.3)
  const sentK = b === 7 ? A.p('sentence7', 0.6, 0, easeInOut) : 1
  const live = b === 8 ? (A.on('live8') && !A.on('separate8') ? 1 : 0) : 0
  const lineY = i => y0 + 74 + i * (P ? 30 : 34)
  const c1 = [mix(x0 + 120, x0 + 150, sentK) + (live ? 30 * clamp(A.since('live8') / 1.2) : 0), mix(lineY(1), lineY(4), sentK)]
  const c2 = [mix(x0 + 300, x0 + 230, sentK) + (live ? 30 * clamp(A.since('live8') / 1.2) : 0), mix(lineY(7), lineY(4), sentK)]
  const amb = sentK > 0.6 && b === 7
  const sentHL = b === 7 ? A.p('sentence7', 0.4, 0.4) : 0
  const cursorsEl = <g>{sentHL > 0.001 && <rect x={x0 + 18} y={lineY(4) - 16} width={P ? 300 : 300} height="22" rx="5" fill={WARN} opacity={0.3 * sentHL} />}{curs(c1[0], c1[1], 'you', twoO, amb ? 'warn' : null)}{curs(c2[0], c2[1], 'Sam', twoO, amb ? 'warn' : null)}</g>
  if (split < 0.001) {
    els.push(page(x0, x1, 'one', docO, cursorsEl))
    // the folder glyph + the suggestion bubble (b7)
    const fO = A.p('folder7', 0.35) * (b === 8 ? fo(A, 'breaks8', 0.3) : 1)
    els.push(<g key="folder" opacity={fO}><g transform={`translate(${x0 + 28} ${y0 + 22}) scale(0.7)`}><Glyph kind="folder" c={PRI} /></g><Txt x={x0 + 50} y={y0 + 29} s={19} w={700} anchor="start">shared folder</Txt></g>)
    const sbX = P ? x0 + 300 : x0 + 300, sbY = lineY(2)
    const sO = A.p('suggestion7', 0.35) * (b === 8 ? fo(A, 'breaks8', 0.3) : 1)
    els.push(
      <g key="sugg" opacity={sO}>
        <StoryGlyph kind="speech" x={sbX} y={sbY} s={1.2} />
        <g opacity={A.p('mr7', 0.3)}><rect x={sbX + 26} y={sbY - 14} width="32" height="26" rx="7" fill="var(--surface)" stroke={OK} strokeWidth="2.2" /><Txt x={sbX + 42} y={sbY + 6} s={19} w={900}>✓</Txt></g>
      </g>,
    )
  } else {
    const gap = 24, w = (x1 - x0 - gap) / 2
    const lx1 = mix(x1, x0 + w, split), rx0 = mix(x0, x0 + w + gap, split)
    els.push(page(x0, lx1, 'L', 1, curs(x0 + 70, lineY(3), 'you', 1)))
    els.push(page(rx0, x1, 'R', split, curs(rx0 + 70, lineY(3), 'Sam', 1)))
  }
  // the join: a conflict marker and a conflict card flash
  if (b === 8 && A.on('merges8')) {
    const jx = (x0 + x1) / 2, jy = lineY(3)
    els.push(<g key="spark">{burst(A, 'conflicts8', jx, jy, 22, WARN)}</g>)
    els.push(<g key="cmark" opacity={A.p('conflicts8', 0.3)}><Tag x={jx} y={jy} text="conflict" anchor="middle" tone="warn" hi={pk(A, 'moment8', 1.2)} /></g>)
  }
  // mapping chips (b7)
  const chips = [['hist7', ['history = version control']], ['folder7', ['shared folder = central repo']], ['suggestion7', ['suggestion = branch +', 'merge request']], ['sentence7', ['same sentence = conflict']]]
  if (!P) {
    let y = 130
    chips.forEach(([k, lines]) => {
      const o2 = A.p(k, 0.3) * (b === 8 ? fo(A, 'breaks8', 0.3) : 1)
      lines.forEach((t, j) => els.push(<Txt key={`${k}${j}`} x={630} y={y + j * 24} s={19} w={700} anchor="start" o={o2}>{typ(t, b === 7 ? tp(A, k, t, j * 0.3) : 1)}</Txt>))
      y += 30 + lines.length * 24
    })
    els.push(<g key="neq" opacity={A.p('breaks8', 0.3)}><Tag x={630} y={150} text="≠ live vs separate copies" tone="warn" s={19} /></g>)
  } else {
    // rolling list of the last two
    const shown = chips.filter(([k]) => A.on(k)).slice(-2)
    shown.forEach(([k, lines], i) => {
      const o2 = A.p(k, 0.3) * (b === 8 ? fo(A, 'breaks8', 0.3) : 1)
      const text = lines.join(' ')
      els.push(<Txt key={k} x={36} y={472 + i * 36} s={19} w={700} anchor="start" o={o2}>{typ(text, b === 7 ? tp(A, k, text) : 1)}</Txt>)
    })
    els.push(<g key="neq" opacity={A.p('breaks8', 0.3)}><Tag x={270} y={476} text="≠ live vs separate copies" anchor="middle" tone="warn" /></g>)
  }
  return <g data-obj="doc card">{els}</g>
}

// ====================================================================================================================
// WAN helpers (old-wan, sd-wan, tuesday, sase, one-policy, final)
// ====================================================================================================================
const easeK = x => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)
const cloudPosOf = (G, move = 1) => [mix(G.cloudApart[0], G.cloud[0], easeK(clamp(move))), mix(G.cloudApart[1], G.cloud[1], easeK(clamp(move)))]
function rimOf(c, s, p, pad = 2) {
  const cx = c[0], cy = c[1] - 8 * s, rx = 58 * s + pad, ry = 30 * s + pad
  const dx = p[0] - cx, dy = p[1] - cy
  const k = 1 / Math.sqrt((dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) || 1)
  return [cx + dx * k, cy + dy * k]
}
// the spot just under a PoP cloud: packets and rule chips stop there, never on the "PoP" label
const popBeside = (G, k) => [G.pops[k][0], G.pops[k][1] + 34]
const segLen = pts => pts.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0)
// the 5G lines (tower → cloud, dashed), drawn under the map; glow 0..1 per site
function FiveG({ G, P, cloud, o = 1, glow = {}, only }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="5g lines">
      {['HQ', 'North', 'South'].filter(id => !only || only.includes(id)).map(id => {
        const tw0 = G.towers[id]
        const a = [tw0[0], tw0[1] + 6], z = rimOf(cloud, G.cloudS, tw0)
        const gl = clamp(dflt(glow[id], 0))
        return (
          <g key={id}>
            {gl > 0.001 && <line x1={a[0]} y1={a[1]} x2={z[0]} y2={z[1]} stroke={WARN} strokeWidth="12" strokeLinecap="round" opacity={0.35 * gl} />}
            <line x1={a[0]} y1={a[1]} x2={z[0]} y2={z[1]} stroke={SEC} strokeWidth="2.6" strokeDasharray="8 7" strokeLinecap="round" />
          </g>
        )
      })}
      {P ? null : null}
    </g>
  )
}
// the orchestrator panel (sd-wan's: desktop x 620–860, y 84–184; phone x 380–516, y 112–172)
const orchBox = P => (P ? [380, 112, 516, 172] : [620, 84, 860, 184])
function OrchPanel({ P, o = 1, rows = [], hi = 0, badge, badgeO = 0, titleHi = 0 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = orchBox(P)
  return (
    <g opacity={o} data-obj="orchestrator">
      {glowR(x0, y0, x1 - x0, y1 - y0, Math.max(hi, titleHi), 10)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      <line x1={x0} y1={y0 + 30} x2={x1} y2={y0 + 30} stroke="var(--border)" strokeWidth="2" />
      {!P && <StoryGlyph kind="dashboard" x={x0 + 20} y={y0 + 15} s={0.6} c={PRI} />}
      <Txt x={x0 + (P ? 8 : 38)} y={y0 + 22} s={19} w={800} anchor="start">orchestrator</Txt>
      {rows.map((r, i) => (r.o ?? 1) > 0.001 && (
        r.dash
          ? <rect key={i} x={x0 + 16} y={y0 + 46 + i * 22} width={(x1 - x0 - 40) * (i === 1 ? 0.7 : i === 2 ? 0.8 : 1)} height="6" rx="3" fill={SEC} opacity={0.5 * (r.o ?? 1)} />
          : <g key={i} opacity={r.o ?? 1}>{glowR(x0 + 8, y0 + 34 + i * 21, x1 - x0 - 16, 21, r.hi || 0, 6)}<Txt x={x0 + 14} y={y0 + 50 + i * 21} s={19} w={700} anchor="start">{typ(r.text, r.p ?? 1)}</Txt></g>
      ))}
      {badge && badgeO > 0.001 && <g opacity={badgeO}>{P ? <Tag x={170} y={600} text={badge} anchor="middle" tone="neutral" /> : <Tag x={x0 - 8} y={y0 + 15} text={badge} anchor="end" tone="neutral" />}</g>}
    </g>
  )
}
// a small flow chip with a glyph (calls / X-ray / app)
function FlowChip({ x, y, kind, o = 1, hi = 0, ok = 0, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`} data-obj={`flow ${kind}`}>
      {hi > 0.001 && <circle r={24 * s} fill={WARN} opacity={0.35 * hi} />}
      <circle r={18 * s} fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
      {kind === 'call' && <g transform={`scale(${0.62 * s})`}><Glyph kind="deskphone" c={PRI} /></g>}
      {kind === 'xray' && <StoryGlyph kind="xray" s={0.62 * s} />}
      {kind === 'app' && <g transform={`scale(${0.5 * s})`}><Glyph kind="globe" c={PRI} /></g>}
      {ok > 0.001 && <OkDot x={16 * s} y={-15 * s} r={8} o={ok} />}
    </g>
  )
}

// ====================================================================================================================
// 17 · old-wan — The old branch WAN (`wan-hairpin`)
// ====================================================================================================================
function WanHairpin({ A, P }) {
  const G = clinicGeo(P, 'wan'), b = A.b
  const cloud = G.cloudApart
  const els = []
  const siteO = b === 0 ? mix(0.35, 1, A.p('links0', 0.6)) : 1
  const mplsP = b === 1 ? A.p('mpls1', 0.9, 0, easeInOut) : b >= 2 ? 1 : 0
  const mplsO = b === 5 ? mix(1, 0.4, A.p('broadband5', 0.6)) : 1
  const hubPulse = id => (b === 2 ? pk(A, 'hub2', 0.8, id === 'HQ-North' ? 0 : 0.6) : 0)
  const northHi = b === 2 ? Math.max(hubPulse('HQ-North'), win(A, 'branch2', 'first2') * 0.9) : 0
  const coinPulse = b === 4 ? pk(A, 'expensive4', 1.2) : 0
  const inetP = b === 2 ? A.p('inet2', 0.7) : b > 2 ? 1 : 0
  const bbP = b === 5 ? A.p('broadband5', 0.8) : 0
  const links = {}
  if (mplsP > 0.001) {
    const lblO = b === 5 ? fo(A, 'broadband5', 0.4) : 1
    links['HQ-North'] = { kind: 'mpls', labelT: P ? 0.75 : 0.65, p: mplsP, o: mplsO, hi: Math.max(northHi, coinPulse * 0.7), labelO: lblO }
    links['HQ-South'] = { kind: 'mpls', labelT: P ? 0.75 : 0.65, p: mplsP, o: mplsO, hi: hubPulse('HQ-South'), labelO: lblO }
  }
  if (inetP > 0.001) links['HQ-net'] = { kind: 'bb', label: '', p: inetP, pulse: b === 5 ? pk(A, 'broadband5', 1.2) : 0 }
  if (bbP > 0.001) { links['North-net'] = { kind: 'bb', p: bbP }; links['South-net'] = { kind: 'bb', p: bbP } }
  // the hairpin packet (b2: North → HQ; b3: North → HQ → firewall → cloud)
  const hp = [G.sites.North, G.sites.HQ, G.hqCorner, G.fwLink, rimOf(cloud, G.cloudS, G.fwLink)]
  const f1 = Math.hypot(hp[1][0] - hp[0][0], hp[1][1] - hp[0][1]) / segLen(hp)
  const paths = []
  if (b === 2) paths.push({ pts: hp.slice(0, 2), p: A.p('first2', 1.2, 0, easeInOut), o: fo(A, 'firewall2', 0.3, 0.6) })
  if (b === 3) {
    const p = A.on('inet3') ? mix(f1, 1, A.p('inet3', 1.2, 0, easeInOut)) : f1 * A.p('hq3', 1.2, 0, easeInOut)
    paths.push({ pts: hp, p, tone: 'neutral', trace: 0 })
  }
  // b4: the whole path turns amber on «hairpin» (the packet parked at the cloud fades)
  if (b === 4) paths.push({ pts: hp, p: 1, pktO: fo(A, 'hairpin4', 0.4), tone: 'warn', trace: A.p('hairpin4', 0.5) })
  if (b === 5) paths.push({ pts: hp, p: 0, tone: 'warn', trace: fo(A, 'broadband5', 0.5) })
  const neverO = b === 4 ? A.p('never4', 0.6) : b === 5 ? fo(A, 'broadband5', 0.5) : 0
  if (neverO > 0.001) paths.push({ via: ['North', 'cloud'], pts: [G.sites.North, rimOf(cloud, G.cloudS, G.sites.North)], p: 0, tone: 'neutral', dash: true, trace: neverO })
  const cloudO = b === 1 ? A.p('internet1', 0.5) : b > 1 ? 1 : 0
  const towersO = b === 5 ? (P ? { HQ: 0, North: A.p('5g5', 0.4), South: A.p('5g5', 0.4) } : A.p('5g5', 0.4)) : 0
  // the carrier band under the MPLS links
  const bandO = (b === 1 ? A.p('carrier1', 0.6) : b <= 4 ? 1 : fo(A, 'broadband5', 0.5)) * (mplsP >= 0.999 ? 1 : 0)
  if (bandO > 0.001) {
    const l1 = G.link('HQ', 'North'), l2 = G.link('HQ', 'South')
    els.push(<g key="band" opacity={bandO * 0.9}>{[l1, l2].map((l, i) => <line key={i} x1={l.a[0]} y1={l.a[1]} x2={l.b[0]} y2={l.b[1]} stroke={tint(SEC, 30)} strokeWidth={P ? 26 : 34} strokeLinecap="round" />)}</g>)
  }
  if (b === 5) els.push(<FiveG key="5g" G={G} P={P} cloud={cloud} o={A.p('5g5', 0.5)} only={P ? ['North', 'South'] : undefined} />)
  els.push(
    <ClinicWan key="map" P={P} t={A.t} reduced={A.reduced} cloud={cloudO} cloudAt={cloud} cloudHi={b === 3 ? pk(A, 'cloud3', 1.2) : 0} towers={towersO}
      sites={{ HQ: { o: siteO }, North: { o: siteO, hi: b === 2 ? win(A, 'branch2', 'first2') : 0 }, South: { o: siteO } }} links={links} paths={paths} />,
  )
  // MPLS sub + the carrier's label
  if (b === 1) {
    const sub = 'Multiprotocol Label Switching'
    const so = A.p('multiprotocol1', 0.3) * fo(A, 'carrier1', 0.4)
    els.push(<Lt key="sub" x={P ? 270 : 334} y={P ? 590 : 344} s={19} w={600} anchor={P ? 'middle' : 'start'} o={so}>{typ(sub, A.p('multiprotocol1', 0.9, 0, lin))}</Lt>)
  }
  const cLblO = (b === 0 ? 0 : b === 1 ? A.p('carrier1', 0.4, 0.3) : b <= 4 ? 1 : 0) * (b === 5 || (P && b === 3 && A.on('cloud3')) ? (P ? fo(A, 'broadband5', 0.4) : fo(A, 'broadband5', 0.4)) : 1)
  els.push(<g key="clbl" opacity={(b <= 4 || b === 5 ? cLblO : 0) * (b === 4 ? 1 - 0.65 * A.p('never4', 0.4, -0.3) : b === 5 ? 0.35 : 1)}><Tag x={P ? 270 : 480} y={P ? 400 : 330} text="carrier's private network" anchor="middle" tone="neutral" s={19} hi={b === 1 ? pk(A, 'private1', 1.2) : 0} /></g>)
  const gO = b === 1 ? A.p('guaranteed1', 0.35) : b === 2 ? fo(A, 'hub2', 0.4) : 0
  els.push(<g key="gtd" opacity={gO}><Tag x={P ? 270 : 480} y={P ? 620 : 372} text="✓ guaranteed" anchor="middle" tone="ok" /></g>)
  // coins beside HQ
  const coinO = b === 1 ? 1 : b === 2 ? fo(A, 'hub2', 0.4) : 0
  if (coinO > 0.001) {
    const [cx, cy] = P ? [176, 156] : [420, 150]
    els.push(<g key="coins" opacity={coinO}>{[0, 1, 2].map(i => <StoryGlyph key={i} kind="coin" x={cx} y={cy - i * 16} s={0.85} o={b === 1 ? A.p('bill1', 0.3, i * 0.2) : 1} />)}</g>)
  }
  // the rack inside HQ (b2–b3)
  const [hx, hy] = G.sites.HQ
  const rackO = b === 2 ? A.p('data2', 0.4) : b === 3 || b === 4 ? 1 : b === 5 ? fo(A, 'broadband5', 0.4) : 0
  if (rackO > 0.001) els.push(<g key="rack" opacity={rackO}>{b === 3 && glowR(hx - 14, hy - 12, 28, 34, pk(A, 'worked3', 1.2), 6)}<rect x={hx - 13} y={hy - 9} width="26" height="30" rx="4" fill="var(--surface)" /><g transform={`translate(${hx} ${hy + 6}) scale(0.7)`}><Glyph kind="rack" c={PRI} /></g></g>)
  // the firewall on HQ's internet link
  const fwO = b === 2 ? A.p('firewall2', 0.4) : b > 2 ? 1 : 0
  els.push(<g key="fw" opacity={fwO}><Dev type="firewall" x={G.fwLink[0]} y={G.fwLink[1]} s={0.7} hi={b === 2 ? pk(A, 'firewall2', 1.2) : 0} /></g>)
  // b3: the apps under the cloud
  const appsO = b === 3 ? A.p('cloud3', 0.4) : b === 4 ? 1 : b === 5 ? fo(A, 'broadband5', 0.4) : 0
  if (appsO > 0.001) {
    const apps = [['email3', 'email'], ['practicemanagement3', 'practice mgmt'], ['video3', 'video calls']]
    const bx = P ? 506 : 820, by0 = P ? 266 : 196
    els.push(
      <g key="apps" opacity={appsO}>
        {!P && <path d={P ? `M ${bx - 150} ${by0 - 26} L ${bx - 158} ${by0 - 26} L ${bx - 158} ${by0 + 60} L ${bx - 150} ${by0 + 60}` : `M ${bx - 80} ${by0 - 24} L ${bx - 88} ${by0 - 24} L ${bx - 88} ${by0 + 60} L ${bx - 80} ${by0 + 60}`} fill="none" stroke={SEC} strokeWidth="2.2" />}
        {apps.map(([k, t], i) => <Lt key={k} x={P ? bx : bx - 72} y={by0 + i * 26} s={19} w={700} anchor={P ? 'end' : 'start'} o={A.p(k, 0.3)}>{t}</Lt>)}
      </g>,
    )
  }
  // b4: the name (backhauling), + delay, the expensive coin
  if (b === 4) {
    els.push(<g key="bh" opacity={A.p('backhaul4', 0.35)}><Tag x={P ? 110 : 300} y={P ? 250 : 220} text="backhauling" anchor="middle" tone="warn" p={tp(A, 'backhaul4', 'backhauling')} hi={pk(A, 'name4', 1, 0.2)} /></g>)
    els.push(<g key="delay" opacity={A.p('delay4', 0.35)}><Tag x={P ? 270 : 690} y={P ? 610 : 104} text="+ delay" anchor="middle" tone="warn" /></g>)
    const m = G.link('HQ', 'North').mid
    els.push(<g key="ecoin" opacity={A.p('expensive4', 0.3)}><circle cx={m[0] + 30} cy={m[1] - 30} r="16" fill="var(--surface)" /><StoryGlyph kind="coin" x={m[0] + 30} y={m[1] - 30} s={0.85 + 0.25 * coinPulse} c={WARN} /></g>)
  }
  // b4: cheap, ? on the new lines, a phone at North
  if (b === 5) {
    els.push(<g key="cheap" opacity={A.p('cheap5', 0.35)}><Tag x={P ? 270 : 480} y={P ? 610 : 384} text="cheap" anchor="middle" tone="neutral" /></g>)
    const cl = cloud
    ;['North', 'South'].forEach((id, i) => {
      const a = G.sites[id], z = rimOf(cl, G.cloudS, a)
      const m = [mix(a[0], z[0], 0.5), mix(a[1], z[1], 0.5)]
      els.push(<g key={`q${id}`}><KIT.Qmark x={m[0] + (P ? (id === 'North' ? -22 : 22) : 0)} y={m[1] + (P ? 0 : 24)} s={0.7 * A.p('guarantees5', 0.35, i * 0.2, backOut)} o={A.p('guarantees5', 0.2, i * 0.2)} /></g>)
    })
    const [px, py] = P ? [46, 400] : [130, 404]
    els.push(<g key="phone" opacity={A.p('calls5', 0.35)}><circle cx={px} cy={py} r="20" fill="var(--surface)" stroke={PRI} strokeWidth="2" /><g transform={`translate(${px} ${py}) scale(0.7)`}><Glyph kind="deskphone" c={PRI} /></g><KIT.Qmark x={px + 18} y={py - 26} s={0.5} /></g>)
  }
  // the top lane: the half-time bar, then the done chips, then "the old way"
  const barP = mix(0.5, 0.57, A.p('halfway0', 0.6, 0, easeInOut))
  const barO = b <= 4 ? 1 : fo(A, 'broadband5', 0.4)
  const doneO = b === 0 ? win(A, 'devices0', 'links0') : 0
  const oldO = b === 1 ? A.p('old1', 0.35) : b < 5 && b > 1 ? 1 : b === 5 ? fo(A, 'broadband5', 0.4) : 0
  if (!P) {
    els.push(
      <g key="bar" opacity={barO}>
        <rect x="40" y="36" width="260" height="12" rx="6" fill="var(--surface)" stroke={SEC} strokeWidth="1.6" />
        <rect x="40" y="36" width={260 * barP} height="12" rx="6" fill={PRI} opacity={0.8 + 0.2 * pk(A, 'breath0', 1.2)} />
        <line x1="170" y1="30" x2="170" y2="54" stroke={SEC} strokeWidth="1.6" />
        <Txt x={312} y={49} s={19} w={700} anchor="start" fill={SEC}>class: past halfway</Txt>
        {b === 0 && burst(A, 'halfway0', 40 + 260 * 0.57, 42, 12)}
      </g>,
    )
    ;['SDN ✓', 'IaC ✓', 'Git ✓'].forEach((t, i) => els.push(<g key={`dn${i}`} opacity={doneO * A.p('devices0', 0.3, i * 0.2)}><Tag x={60 + i * 90} y={80} text={t} tone="ok" /></g>))
    els.push(<g key="old" opacity={oldO}><Tag x={40} y={96} text="the old way" tone="neutral" /></g>)
  } else {
    const laneBar = barO * (b === 0 ? fo(A, 'devices0', 0.3) : 0)
    els.push(
      <g key="bar" opacity={laneBar}>
        <rect x="70" y="40" width="200" height="12" rx="6" fill="var(--surface)" stroke={SEC} strokeWidth="1.6" />
        <rect x="70" y="40" width={200 * barP} height="12" rx="6" fill={PRI} opacity={0.8 + 0.2 * pk(A, 'breath0', 1.2)} />
        <Txt x={282} y={53} s={19} w={700} anchor="start" fill={SEC}>past halfway</Txt>
      </g>,
    )
    ;['SDN ✓', 'IaC ✓', 'Git ✓'].forEach((t, i) => els.push(<g key={`dn${i}`} opacity={doneO * A.p('devices0', 0.3, i * 0.2)}><Tag x={110 + i * 112} y={46} text={t} anchor="middle" tone="ok" /></g>))
    els.push(<g key="old" opacity={oldO}><Tag x={270} y={46} text="the old way" anchor="middle" tone="neutral" /></g>)
  }
  return <g data-obj="old wan">{els}</g>
}

// ====================================================================================================================
// 18 · sd-wan — SD-WAN (`sd-wan-overlay`, match cut from old-wan)
// ====================================================================================================================
const SDWAN_SLOTS = ['Transport agnostic', 'Application aware', 'Zero-touch provisioning', 'Central policy management']
function SdWanOverlay({ A, P }) {
  const G = clinicGeo(P, 'wan'), b = A.b
  const els = []
  const move = b === 0 ? A.p('wide0', 0.8, 0, lin) : 1
  const cloud = cloudPosOf(G, move)
  const card = b === 7 ? A.p('remember7', 0.5) : 0
  const mapDim = 1 - 0.8 * card
  const tunP = b === 1 ? A.p('tunnels1', 1, 0, easeInOut) : b > 1 ? 1 : 0
  const linePulse = b === 1 ? Math.max(pk(A, 'whatever1', 1.2), pk(A, 'real1', 1.2)) : 0
  const together = b === 1 ? pk(A, 'together1', 1.4) : 0
  const edgeHide = b === 5 && !A.on('downloads5') ? 1 : 0
  const edgesO = id => (b === 0 ? A.p('edge0', 0.35, id === 'HQ' ? 0 : id === 'North' ? 0.2 : 0.4) : id === 'South' && edgeHide ? 0 : 1)
  const links = {
    'HQ-North': { kind: 'mpls', o: 0.4, label: '' }, 'HQ-South': { kind: 'mpls', o: 0.4, label: '' },
    'HQ-net': { kind: 'bb', label: '', pulse: linePulse }, 'North-net': { kind: 'bb', pulse: linePulse, label: b >= 4 && b <= 6 ? '' : undefined }, 'South-net': { kind: 'bb', pulse: linePulse, label: b === 5 || b === 6 ? '' : undefined },
  }
  const tunnels = tunP > 0.001 ? [['HQ', 'North'], ['HQ', 'South'], ['North', 'South']].map(([f, t]) => ({ from: f, to: t, p: tunP, hi: together })) : []
  // b4 flows from North's edge along its broadband line
  const nE = G.edges.North, nZ = rimOf(cloud, G.cloudS, nE)
  els.push(<g key="mapwrap" opacity={mapDim}>
    <FiveG G={G} P={P} cloud={cloud} glow={{ HQ: linePulse, North: linePulse, South: linePulse }} only={P && b === 0 ? ['North', 'South'] : undefined} />
    {P && b === 0 && <FiveG G={G} P={P} cloud={cloud} only={['HQ']} o={A.p('wide0', 0.5, 0.4)} />}
    <ClinicWan P={P} t={A.t} reduced={A.reduced} cloudAt={G.cloudApart} cloudMove={move} towers={P && b === 0 ? { HQ: A.p('wide0', 0.5, 0.4), North: 1, South: 1 } : 1}
      edges={{ HQ: edgesO('HQ'), North: { o: edgesO('North'), hi: b === 3 ? pk(A, 'agnostic3', 1.2) : 0 }, South: { o: edgesO('South'), hi: b === 5 ? pk(A, 'downloads5', 1.2, 0.5) : 0 } }}
      links={links} tunnels={tunnels} />
  </g>)
  // old-wan's firewall fades as the cloud moves (frame 1 = old-wan's last frame)
  if (b === 0) els.push(<g key="fw" opacity={fo(A, 'wide0', 0.6)}><Dev type="firewall" x={G.fwLink[0]} y={G.fwLink[1]} s={0.7} /></g>)
  // overlay tag
  const ovO = b === 1 ? A.p('overlay1', 0.35) : b === 2 ? fo(A, 'central2', 0.3) : 0
  els.push(<g key="ovl" opacity={ovO * mapDim}><Tag x={P ? 270 : 480} y={P ? 362 : 404} text="overlay" anchor="middle" tone="neutral" /></g>)
  // b1 the WrapBar
  if (b === 1 || b === 2) {
    const wo = b === 1 ? A.p('ipsec1', 0.3) : fo(A, 'central2', 0.35)
    els.push(<g key="wb" opacity={wo}><WrapBar P={P} x={P ? 90 : 560} y={P ? 560 : 120} wrap={b === 1 ? A.p('ipsec1', 0.6, 0.2, lin) : 1} enc={['ipsec']}
      blocks={[{ key: 'ipsec', text: 'IPsec · encrypted', kind: 'outer' }, { key: 'voice', text: 'voice packet', kind: 'payload' }]} /></g>)
  }
  // the orchestrator panel (b2 on)
  const orchO = b === 2 ? A.p('orchestrator2', 0.4) : b > 2 ? 1 : 0
  const rows = b < 4 ? [0, 1, 2].map(i => ({ dash: true, o: b === 2 ? A.p('policies2', 0.3, i * 0.2) : 1 }))
    : [['calls: low jitter', 'voice → best path'], ['X-ray: cheapest'], ['app: local exit']].map(([t, t2], i) => {
      if (P) return { text: '3 policies', o: i === 0 ? 1 : 0, hi: b === 4 ? pk(A, 'pol4', 1.2) : b === 6 ? pk(A, 'once6', 1.4, 0.4) : 0 }
      const typed = b === 4 ? tp(A, 'pol4', t, i * 0.5) : 1
      if (i === 0 && b >= 6 && A.on('once6')) return { text: t2, p: b === 6 ? tp(A, 'once6', t2) : 1, hi: b === 6 ? pk(A, 'once6', 1.4, 0.4) : 0 }
      return { text: t, p: typed, o: b === 4 ? A.p('pol4', 0.2, i * 0.5) : 1 }
    })
  const phRows = P && b < 4 ? [{ text: '3 policies', o: b === 2 ? A.p('policies2', 0.3) : 1 }] : rows
  const hundO = b === 6 ? A.p('hundred6', 0.35) : 0
  els.push(<g key="orch" opacity={mapDim}><OrchPanel P={P} o={orchO} rows={P ? phRows : rows} hi={b === 6 ? pk(A, 'pushed6', 1) : 0} badge="× 300" badgeO={hundO} /></g>)
  // the thin line to HQ's edge + "→ all edges"
  if (orchO > 0.001) {
    const [x0, , , y1] = orchBox(P)
    const he = G.edges.HQ
    els.push(<g key="orchln" opacity={orchO * mapDim}><line x1={x0 + 10} y1={y1} x2={he[0] + 32} y2={he[1] - 4} stroke={PRI} strokeWidth="1.6" /><Lt x={P ? 448 : 740} y={P ? 192 : 210} s={19} w={700} fill={SEC} o={P && b === 5 ? fo(A, 'contacts5', 0.3) : 1}>→ all edges</Lt></g>)
  }
  // b3 the link-type bubble
  if (b === 3 || b === 4) {
    const bo = b === 3 ? A.p('agnostic3', 0.4) : fo(A, 'aware4', 0.4)
    const [bx, by, r] = P ? [130, 230, 66] : [110, 200, 80]
    const glyphs = [['mpls3', 'MPLS'], ['cable3', 'coax'], ['fiber3', 'fiber'], ['5g3', 'tower'], ['satellite3', 'dish']]
    const angs = [-90, -18, 54, 126, 198]
    const dep = b === 3 ? pk(A, 'depend3', 1.2) : 0
    els.push(
      <g key="bubble" opacity={bo}>
        <line x1={bx + r * 0.7} y1={by + r * 0.7} x2={nE[0] - 30} y2={nE[1] - 18} stroke={SEC} strokeWidth="2" strokeDasharray="5 5" />
        <circle cx={bx} cy={by} r={r} fill="var(--surface)" stroke={SEC} strokeWidth="2" />
        <Appl x={bx} y={by} kind="fork" s={0.55} />
        {glyphs.map(([k, g], i) => {
          const a = (angs[i] * Math.PI) / 180
          const gx = bx + r * Math.cos(a), gy = by + r * Math.sin(a)
          const go = b === 3 ? A.p(k, 0.3) : 1
          const conn = b === 3 && i < 3 ? A.p('several3', 0.5, i * 0.15) : b === 4 && i < 3 ? 1 : 0
          return (
            <g key={k} opacity={go}>
              {conn > 0.001 && <line x1={bx} y1={by} x2={mix(bx, gx, conn)} y2={mix(by, gy, conn)} stroke={PRI} strokeWidth="2.4" />}
              {dep > 0.001 && <circle cx={gx} cy={gy} r="22" fill={WARN} opacity={0.35 * dep} />}
              <circle cx={gx} cy={gy} r={P ? 17 : 19} fill="var(--surface)" stroke={PRI} strokeWidth="2" />
              {g === 'MPLS' ? <Txt x={gx} y={gy + 6} s={19} w={800}>{''}</Txt> : <g transform={`translate(${gx} ${gy}) scale(${P ? 0.62 : 0.7})`}><Glyph kind={g} c={PRI} /></g>}
              {g === 'MPLS' && <Lt x={gx} y={gy + 7} s={19} w={800}>MPLS</Lt>}
            </g>
          )
        })}
      </g>,
    )
    // the name of the link being spoken, under the bubble (b3 only; the icons alone didn't say which was which)
    if (b === 3) {
      const names = [['mpls3', 'MPLS'], ['cable3', 'cable broadband'], ['fiber3', 'fiber'], ['5g3', '4G / 5G'], ['satellite3', 'satellite'], ['several3', 'several at once']]
      let cur = -1
      names.forEach(([k], i) => { if (A.on(k)) cur = i })
      if (cur >= 0) {
        const [k, t] = names[cur]
        els.push(<g key="lname" opacity={A.p('mpls3', 0.3) * fo(A, 'careful3', 0.4)}><Tag x={bx} y={by + r + (P ? 30 : 34)} text={t} anchor="middle" tone="neutral" p={A.p(k, 0.4, 0, lin)} hi={pk(A, k, 0.8)} /></g>)
      }
    }
    const neqO = b === 3 ? A.p('careful3', 0.35) : fo(A, 'aware4', 0.4)
    els.push(<g key="neq" opacity={neqO}><Tag x={P ? 270 : 920} y={P ? 600 : 240} text="≠ TCP / UDP" anchor={P ? 'middle' : 'end'} tone="warn" hi={b === 3 ? pk(A, 'tcp3', 1.2) : 0} /></g>)
  }
  // b4 flows + the meter
  if (b === 4 || b === 5) {
    const fo4 = b === 4 ? 1 : fo(A, 'zerotouch5', 0.4)
    ;[['call', 0.25], ['xray', 0.5], ['app', 0.75]].forEach(([k, f], i) => {
      const p = b === 4 ? A.p('recognizes4', 0.9, i * 0.3, easeInOut) * f : f
      const pt = [mix(nE[0], nZ[0], p), mix(nE[1], nZ[1], p)]
      els.push(<FlowChip key={k} x={pt[0]} y={pt[1]} kind={k} o={(b === 4 ? A.p('recognizes4', 0.2, i * 0.3) : 1) * fo4} s={P ? 0.85 : 1} />)
    })
    if (!P) {
      const mo = (b === 4 ? A.p('latency4', 0.35) : 1) * fo4
      const rowsM = [['latency', 'latency4', null], ['jitter', 'jitter4', 'delay varies'], ['loss', 'loss4', null]]
      els.push(
        <Card key="meter" x0={40} y0={146} x1={250} y1={302} o={mo} obj="meter">
          {rowsM.map(([t, k, sub], i) => (
            <g key={t}>
              {glowR(50, 158 + i * 48, 190, 30, b === 4 ? pk(A, k, 1.4) : 0, 6)}
              <rect x={60} y={170 + i * 48} width={44} height="8" rx="4" fill={PRI} opacity="0.7" />
              <Txt x={116} y={180 + i * 48} s={19} w={800} anchor="start">{t}</Txt>
              {sub && <Txt x={116} y={203 + i * 48} s={19} w={600} anchor="start" fill={SEC} o={b === 4 ? A.p('varies4', 0.3) : 1}>{typ(sub, b === 4 ? A.p('varies4', 0.6, 0, lin) : 1)}</Txt>}
            </g>
          ))}
        </Card>,
      )
    } else {
      const mo = (b === 4 ? A.p('latency4', 0.35) : 1) * fo4
      const jv = b === 4 ? win(A, 'varies4', null, 2) : 0
      els.push(<g key="meter" opacity={mo}><Tag x={270} y={600} text={jv > 0.5 ? 'jitter = delay varies' : 'latency · jitter · loss'} anchor="middle" tone="neutral" hi={b === 4 ? Math.max(pk(A, 'jitter4', 1.2), pk(A, 'loss4', 1.2)) : 0} /></g>)
    }
  }
  // b5 zero-touch provisioning at South
  if (b === 5) {
    const se = G.edges.South
    const vc = P ? [466, 296] : [880, 300]
    const [ox0, oy0, ox1, oy1] = orchBox(P)
    const shipP = A.p('shipped5', 1, 0, easeInOut)
    const boxAt = [mix(P ? 480 : 880, se[0], shipP), se[1]]
    const becomes = A.p('downloads5', 0.5, 0.5)
    els.push(<g key="box" opacity={A.p('shipped5', 0.3) * (1 - becomes)}><rect x={boxAt[0] - 26} y={boxAt[1] - 18} width="52" height="36" rx="5" fill="var(--surface)" stroke={SEC} strokeWidth="2.4" /><path d={`M ${boxAt[0] - 26} ${boxAt[1] - 6} L ${boxAt[0] + 26} ${boxAt[1] - 6}`} stroke={SEC} strokeWidth="2" /><Tag x={boxAt[0]} y={boxAt[1] - 40} text="NEW" anchor="middle" tone="neutral" /></g>)
    els.push(<g key="bolt" opacity={pk(A, 'plugs5', 1.2)}><StoryGlyph kind="power" x={se[0] + 34} y={se[1] - 28} s={0.9} /></g>)
    els.push(<g key="vc" opacity={A.p('contacts5', 0.35)}><Dev type="cloud" x={vc[0]} y={vc[1]} s={0.5} /><Lt x={P ? 506 : 920} y={P ? vc[1] - 26 : vc[1] + 40} s={19} w={700} anchor="end">vendor cloud</Lt></g>)
    els.push(<g key="a1" opacity={A.p('contacts5', 0.3)}><Arrow x1={se[0] + 30} y1={se[1] - 10} x2={vc[0] - 28} y2={vc[1] + 6} p={A.p('contacts5', 0.7)} /></g>)
    els.push(<g key="id" opacity={A.p('identity5', 0.35)}><Tag x={P ? 270 : 760} y={P ? 600 : 262} text="serial + certificate" anchor="middle" tone="neutral" p={tp(A, 'identity5', 'serial + certificate')} /></g>)
    els.push(<g key="a2" opacity={A.p('orch5', 0.3)}><Arrow x1={vc[0] - 4} y1={vc[1] - 18} x2={P ? ox1 - 30 : (ox0 + ox1) / 2 + 60} y2={oy1 + 2} p={A.p('orch5', 0.6)} /></g>)
    const dp = A.p('downloads5', 0.8, 0, easeInOut)
    if (A.on('downloads5') && dp < 0.999) els.push(<FileIcon key="cfg" x={mix((ox0 + ox1) / 2, se[0], dp)} y={mix(oy1, se[1], dp)} s={0.9} />)
    els.push(<g key="ok" opacity={A.p('downloads5', 0.3, 0.8)}><OkDot x={se[0] + 34} y={se[1] - 22} r={10} /></g>)
    const car = P ? [470, 610] : [890, 470]
    els.push(<g key="car" opacity={A.p('travels5', 0.35)}><StoryGlyph kind="car" x={car[0]} y={car[1]} s={1.1} c={SEC} /><XBadgeS x={car[0] + 6} y={car[1] - 2} s={0.75} tone="neutral" o={A.p('travels5', 0.3, 0.3)} /></g>)
  }
  // b6 rule chips to the edges + minutes
  if (b === 6) {
    const [ox0, , ox1, oy1] = orchBox(P)
    const src = [(ox0 + ox1) / 2, oy1]
    ;['HQ', 'North', 'South'].forEach((id, i) => {
      const p = A.p('pushed6', 1, i * 0.12, easeInOut)
      if (p <= 0.001 || p >= 0.999) return
      const e = G.edges[id]
      els.push(<Pkt key={`r${id}`} x={mix(src[0], e[0], p)} y={mix(src[1], e[1], p)} t="rule" s={P ? 1 : 0.9} c={PRI} />)
    })
    els.push(<g key="edgeok">{['HQ', 'North', 'South'].map(id => <OkDot key={id} x={G.edges[id][0] + 30} y={G.edges[id][1] - 22} r={9} o={A.p('pushed6', 0.3, 1.1) * fo(A, 'hundred6', 0.4, 1.5)} />)}</g>)
    els.push(<g key="min" opacity={A.p('minutes6', 0.35)}><Tag x={P ? 350 : 740} y={P ? 600 : 250} text="minutes" anchor="middle" tone="neutral" glyph={<StoryGlyph kind="stopwatch" c={PRI} />} /></g>)
  }
  // b2 «shared»: the same list as SDN, two already met
  els.push(<g key="shared" opacity={b === 2 ? A.p('shared2', 0.35) : 0}><Tag x={P ? 270 : 680} y={P ? 600 : 46} text="same list as SDN · 2 met" anchor={P ? 'middle' : 'end'} tone="neutral" /></g>)
  // the top lane
  const tagO = A.p('sdwan0', 0.35)
  const fill = [b < 3 ? 0 : b === 3 ? A.p('agnostic3', 0.9, 0, lin) : 1, b < 4 ? 0 : b === 4 ? A.p('aware4', 0.9, 0, lin) : 1, b < 5 ? 0 : b === 5 ? A.p('zerotouch5', 0.9, 0, lin) : 1, b < 6 ? 0 : b === 6 ? A.p('central6', 0.9, 0, lin) : 1]
  const trO = b < 2 ? 0 : b === 2 ? A.p('four2', 0.4) : 1
  const dotsPulse = b === 2 ? pk(A, 'time2', 1) : 0
  const ctrl = <StoryGlyph kind="gear" c={PRI} />
  if (!P) {
    els.push(<g key="tag"><Tag x={40} y={46} text="SD-WAN" tone="neutral" o={tagO} />{A.on('ideas0') && <g opacity={A.p('ideas0', 0.35)}><circle cx={150} cy={46} r="16" fill="var(--surface)" stroke={SEC} strokeWidth="2" /><g transform="translate(150 46) scale(0.65)">{ctrl}</g></g>}</g>)
    els.push(<g key="sdn" opacity={b === 6 ? A.p('sdn6', 0.35) : 0}><Tag x={40} y={88} text="as in SDN" tone="soft" /></g>)
    els.push(<FeatureTracker key="tr" P={false} n={4} slots={SDWAN_SLOTS} fill={fill} o={trO} pulse={[dotsPulse, dotsPulse, dotsPulse, dotsPulse]} />)
  } else {
    const tagLane = b === 0 ? win(A, 'sdwan0', 'edge0') : 0
    const sdnLane = b === 6 ? win(A, 'sdn6', null, 2.5) : 0
    void sdnLane
    els.push(<g key="tag" opacity={tagLane}><Tag x={270 - (A.on('ideas0') ? 22 : 0)} y={46} text="SD-WAN" anchor="middle" tone="neutral" /><g opacity={A.p('ideas0', 0.35)}><circle cx={322} cy={46} r="16" fill="var(--surface)" stroke={SEC} strokeWidth="2" /><g transform="translate(322 46) scale(0.65)">{ctrl}</g></g></g>)
    els.push(<g key="sdn" opacity={b === 6 ? win(A, 'sdn6', 'pushed6') : 0}><Tag x={270} y={600} text="as in SDN" anchor="middle" /></g>)
    // phone: the dots on the left of the top lane and the current feature's short name kept beside them all beat
    const short = ['1 · Transport agnostic', '2 · Application aware', '3 · Zero-touch', '4 · Central policy']
    let cur = -1
    fill.forEach((v, i) => { if (v > 0.001) cur = i })
    const pt = cur < 0 ? '4 features' : typ(short[cur], fill[cur] * 1.2)
    els.push(<g key="tr" opacity={trO} data-obj="feature tracker">
      {[0, 1, 2, 3].map(i => (fill[i] > 0.001 ? <OkDot key={i} x={40 + i * 26} y={46} r={9 + 2 * dotsPulse} o={Math.min(1, fill[i] * 3)} /> : <circle key={i} cx={40 + i * 26} cy={46} r={8 + 2 * dotsPulse} fill="var(--background)" stroke={SEC} strokeWidth="2" />))}
      <Tag x={134} y={46} text={pt || ' '} tone={cur < 0 ? 'soft' : 'neutral'} minW={40} />
    </g>)
    // the line legend (phones draw no link labels on the map)
    els.push(<g key="legend" opacity={b === 7 ? 1 - card : 1}>
      <line x1={150} y1={522} x2={182} y2={522} stroke={SEC} strokeWidth="3" />
      <Txt x={188} y={528} s={19} w={700} anchor="start" fill={SEC}>broadband</Txt>
      <line x1={316} y1={522} x2={348} y2={522} stroke={SEC} strokeWidth="2.6" strokeDasharray="8 7" />
      <Txt x={354} y={528} s={19} w={700} anchor="start" fill={SEC}>5G</Txt>
    </g>)
  }
  // b7 the card
  if (b === 7) {
    const aidKeys = ['link7', 'app7', 'plug7', 'rulebook7']
    els.push(<FeatureTracker key="card" P={P} n={4} slots={SDWAN_SLOTS} fill={[1, 1, 1, 1]} layout="card" o={card} aids={['any link', 'knows the app', 'plugs itself in', 'one rulebook']} aidO={aidKeys.map(k => A.p(k, 0.5, 0, lin))} pulse={aidKeys.map(k => pk(A, k, 0.8))} />)
  }
  return <g data-obj="sd-wan">{els}</g>
}

// ====================================================================================================================
// 19 · tuesday — Tuesday at North (`sd-wan-tuesday`)
// ====================================================================================================================
function SdWanTuesday({ A, P }) {
  const G = clinicGeo(P, 'wan'), b = A.b
  const cloud = G.cloud
  const els = []
  const inset = b >= 2 && b <= 6 ? (b === 2 ? A.p('tuesday2', 0.5) : b === 6 ? fo(A, 'fourth6', 0.5) : 1) : 0
  const table = b === 8 ? A.p('#8', 0.5) : 0
  const mapDim = (1 - 0.5 * inset) * (1 - 0.4 * table)
  const xo = b === 6 ? mix(0, 0.5, A.p('fourth6', 0.5)) + 0.5 * A.p('zerotouch6', 0.6) : b > 6 ? 1 : 0
  const xEdge = P ? [196, 590] : [400, 470]
  const xTun = b === 6 ? A.p('zerotouch6', 1, 0.3, easeInOut) : b > 6 ? 1 : 0
  const lossO = b === 2 ? A.p('four2', 0.3) : b === 3 || b === 4 ? 1 : b === 5 ? fo(A, 'fixes5', 0.5, 0.3) : 0
  const bbGlow = b === 0 ? pk(A, 'broadband0', 1.2) : b === 7 ? pk(A, 'cheap7', 1.2) : 0
  const links = {
    'HQ-net': { kind: 'bb', label: '', hi: bbGlow }, 'South-net': { kind: 'bb', hi: bbGlow },
    'North-net': { kind: 'bb', hi: bbGlow + (b === 8 ? pk(A, 'ag8', 1.4) : 0), label: inset > 0.001 ? '' : undefined },
  }
  // the breakout lines are drawn over the tunnels, so dim the tunnels while they show (phone b7; b8 on «breakout»)
  const tunO = b === 7 ? (P ? mix(1, 0.4, A.p('directly7', 0.5)) : 1) : b === 8 ? 1 - 0.6 * win(A, 'breakout8', 'configures8') : 1
  const tunnels = [['HQ', 'North'], ['HQ', 'South'], ['North', 'South']].map(([f, t]) => ({ from: f, to: t, o: tunO }))
  if (xTun > 0.001) tunnels.push({ from: xEdge, to: 'North', route: 'direct', p: xTun, enc: false, w: P ? 10 : 12 }, { from: xEdge, to: 'South', route: 'direct', p: xTun, enc: false, w: P ? 10 : 12 })
  const paths = []
  // b1 local breakout from North; b7 each site
  if (b === 1) paths.push({ via: ['North', 'cloud'], p: A.p('straight1', 1.2, 0, easeInOut), tone: 'ok', trace: A.p('breakout1', 0.4), o: 1 })
  if (b === 7) {
    ;['HQ', 'North', 'South'].forEach((id, i) => paths.push({ via: [id, 'cloud'], p: A.p('directly7', 1.2, i * 0.15, easeInOut), pktO: fo(A, 'directly7', 0.3, 1.6), tone: 'ok', trace: 0 }))
    const ho = A.p('hairpin7', 0.4) * fo(A, 'directly7', 0.5)
    paths.push({ via: ['North', 'site:HQ', 'hqOut', 'cloud'], p: 0, tone: 'warn', dash: true, trace: ho * 0.7 })
  }
  const siteHi = b === 0 ? pk(A, 'brightwater0', 1.2) : 0
  const edgeHi = b === 0 ? pk(A, 'edge0', 1.2) : b === 8 ? pk(A, 'cp8', 1.4) : 0
  const towerHi = b === 0 ? pk(A, '5g0', 1.2) : b === 8 ? pk(A, 'ag8', 1.4) : 0
  // b8: the desktop map shrinks into the left two thirds so South stays clear of the phrase card; the phone map slides
  // down under the phrase strip at the top
  const m8 = b === 8 ? A.p('#8', 0.6, 0, easeInOut) : 0
  const [mk, mox, moy, mdy] = P ? [1, 270, 60, 18 * m8] : [mix(1, 0.84, m8), -537, 96, 0]
  const T8 = ([x, y]) => [mox + (x - mox) * mk, moy + (y - moy) * mk + mdy]
  const mapTf = `translate(0 ${mdy}) translate(${mox} ${moy}) scale(${mk}) translate(${-mox} ${-moy})`
  // the three local-exit lines (b7, b8 on «breakout»), drawn over the tunnels
  const brk = b === 7 ? A.p('directly7', 1.2, 0, easeInOut) : b === 8 ? A.p('breakout8', 0.8, 0, easeInOut) : 0
  const brkO = b === 7 ? 1 : b === 8 ? fo(A, 'configures8', 0.5) : 0
  const brkHi = b === 7 ? pk(A, 'breakout7', 1.2) : b === 8 ? pk(A, 'breakout8', 1.4, 0.6) : 0
  const brkLines = brk > 0.001 && brkO > 0.001 ? (
    <g key="brk" opacity={brkO} data-obj="local breakout">
      {['HQ', 'North', 'South'].map((id, i) => {
        const e = G.edges[id], z = rimOf(cloud, G.cloudS, e, 4)
        const a = along2(e, z, 0.28)
        const q = clamp(brk * 1.15 - i * 0.075)
        if (q <= 0.001) return null
        const zz = [mix(a[0], z[0], q), mix(a[1], z[1], q)]
        return <g key={id}>
          {brkHi > 0.001 && <line x1={a[0]} y1={a[1]} x2={zz[0]} y2={zz[1]} stroke={OK} strokeWidth="12" strokeLinecap="round" opacity={0.3 * brkHi} />}
          <line x1={a[0]} y1={a[1]} x2={zz[0]} y2={zz[1]} stroke={OK} strokeWidth="3.4" strokeLinecap="round" />
          {q > 0.98 && <circle cx={zz[0]} cy={zz[1]} r="4.5" fill={OK} />}
        </g>
      })}
    </g>
  ) : null
  const inetO = (b === 7 ? A.p('directly7', 0.4) : 0) + (b === 8 ? win(A, 'breakout8', 'configures8') : 0)
  els.push(
    <g key="map" opacity={mapDim} transform={m8 > 0.001 ? mapTf : undefined}>
      <FiveG G={G} P={P} cloud={cloud} glow={{ HQ: towerHi, North: towerHi + (b === 3 && !P ? 0 : b === 3 ? pk(A, 'fiveg3', 1.2) : 0), South: towerHi }} />
      <ClinicWan P={P} t={A.t} reduced={A.reduced} edges={{ HQ: { o: 1, hi: edgeHi }, North: { o: 1, hi: edgeHi }, South: { o: 1, hi: edgeHi } }} towers={{ HQ: { o: 1, hi: towerHi }, North: { o: 1, hi: towerHi }, South: { o: 1, hi: towerHi } }}
        sites={{ HQ: { hi: siteHi }, North: { hi: siteHi, nameO: 1 - inset }, South: { hi: siteHi, nameO: P ? 1 - inset : 1 }, X: { o: xo, name: 'new clinic' } }} links={links} tunnels={tunnels} paths={paths} />
      {xo > 0.5 && <Appl x={xEdge[0]} y={xEdge[1]} kind="fork" s={G.edgeS} o={clamp((xo - 0.5) * 2)} glow={b === 8 ? pk(A, 'zt8', 1.4) : 0} />}
      {brkLines}
      {inetO > 0.001 && <Lt x={cloud[0]} y={cloud[1] + 2} s={19} w={800} o={clamp(inetO)}>internet</Lt>}
    </g>,
  )
  // b1 the breakout tag
  const brO = b === 1 ? A.p('breakout1', 0.35) : 0
  if (brO > 0.001) {
    if (!P) els.push(<g key="br" opacity={brO}><Tag x={200} y={246} text="local breakout" anchor="middle" tone="ok" />{A.on('direct1') && <Tag x={200} y={282} text="= direct internet access" anchor="middle" tone="ok" o={A.p('direct1', 0.3)} p={tp(A, 'direct1', '= direct internet access')} />}</g>)
    else els.push(<g key="br" opacity={brO}><Tag x={24} y={300} text="local breakout" tone="ok" /></g>)
  }
  if (b === 7) {
    els.push(<g key="lb7" opacity={A.p('breakout7', 0.35)}><Tag x={P ? 24 : 240} y={P ? 232 : 280} text="local breakout" anchor={P ? 'start' : 'middle'} tone="ok" /></g>)
    els.push(<g key="ka7" opacity={A.p('aware7', 0.35)}><Tag x={P ? 420 : 225} y={P ? 628 : 380} text="knows the app" anchor={P ? 'middle' : 'end'} tone="neutral" /></g>)
    const [hx, hy] = G.sites.HQ
    els.push(<g key="hpx" opacity={A.p('hairpin7', 0.4) * fo(A, 'directly7', 0.5)}><XBadgeS x={hx + (P ? 40 : 60)} y={hy + 28} s={0.8} tone="neutral" o={A.p('hairpin7', 0.3, 0.4)} /></g>)
  }
  // the PolicyCard
  const cardO = b === 0 ? A.p('three0', 0.4) : b === 8 ? 1 - A.p('#8', 0.4) : b === 6 && P ? fo(A, 'fourth6', 0.4) : b === 7 && P ? 0 : 1
  const titleHi = b === 7 ? pk(A, 'orch7', 1.2) : 0
  const rowsHi = b === 7 ? pk(A, 'rules7', 1.4) : 0
  const R1 = b >= 1 ? (b === 1 ? [['phone1', 'Calls:'], ['lowest1', ' lowest jitter']] : null) : null
  void R1
  const lineSpec = [
    { g: 0, text: 'Calls: lowest jitter', keys: [['phone1', 6], ['lowest1', 20]] },
    { g: 0, text: 'move: jitter > 30 ms', keys: [['thirty1', 20]] },
    { g: 0, text: 'or loss > 1%', keys: [['percent1', 12]] },
    { g: 1, text: 'X-ray uploads:', keys: [['xray1', 14]] },
    { g: 1, text: 'either link,', keys: [['cheapest1', 12]] },
    { g: 1, text: 'cheapest first', keys: [['cheapest1', 14, 0.5]] },
    { g: 2, text: 'Practice app:', keys: [['practicemanagement1', 13]] },
    { g: 2, text: 'local breakout', keys: [['breakout1', 14]] },
  ]
  const shownChars = L => {
    if (b > 1) return L.text.length
    if (b < 1) return 0
    let n = 0
    L.keys.forEach(([k, upto, d = 0]) => { if (A.on(k, d)) n = Math.max(n, Math.round(mix(n, upto, A.p(k, 0.6, d, lin)))) })
    return n
  }
  const groupHi = g => (b === 3 && g === 0 ? win(A, 'policy3', null, 3) : 0) + (b === 4 ? pk(A, 'row', 1, g * 1) * (g < 2 ? 1 : 0) : 0) + rowsHi
  if (!P) {
    const [x0, y0, x1, y1] = [590, 84, 920, 300]
    els.push(
      <Card key="pc" x0={x0} y0={y0} x1={x1} y1={y1} o={cardO} title="Orchestrator policies" ts={19} hi={titleHi} obj="policy card">
        {[0, 1, 2].map(g => <g key={`h${g}`}>{glowR(x0 + 8, y0 + 40 + [0, 3, 6][g] * 22 - 2, x1 - x0 - 16, [3, 3, 2][g] * 22, groupHi(g), 6)}</g>)}
        {[0, 1, 2].map(g => <rect key={`e${g}`} x={x0 + 14} y={y0 + 42 + [0, 3, 6][g] * 22} width={x1 - x0 - 28} height={[3, 3, 2][g] * 22 - 4} rx="6" fill="none" stroke="var(--border)" strokeWidth="1.6" strokeDasharray="5 5" opacity={b === 0 ? 1 : b === 1 ? fo(A, 'phone1', 0.4) : 0} />)}
        {lineSpec.map((L, i) => <Txt key={i} x={x0 + (L.g === 0 && i > 0 ? 34 : L.g === 1 && i > 3 ? 34 : L.g === 2 && i > 6 ? 34 : 18)} y={y0 + 56 + i * 22} s={19} w={i === 0 || i === 3 || i === 6 ? 800 : 600} anchor="start">{L.text.slice(0, shownChars(L))}</Txt>)}
        {b >= 3 && b <= 4 && <rect x={x0 + 34 + textW('or loss ', 19) - 10} y={y0 + 56 + 2 * 22 - 22} width={textW('> 1%', 19) + 20} height="30" rx="6" fill="none" stroke={WARN} strokeWidth="2.6" opacity={b === 3 ? A.p('pct3', 0.3) : fo(A, 'c4', 0.4, 1)} />}
      </Card>,
    )
  } else {
    // phone: one row at a time in the lower band
    const ty = (text, steps) => { let n = 0; steps.forEach(([k, upto, d = 0]) => { if (A.on(k, d)) n = Math.round(mix(n, upto, A.p(k, 0.6, d, lin))) }); return text.slice(0, n) }
    const prow = [
      { lines: [ty('Calls: lowest jitter', [['phone1', 6], ['lowest1', 20]]), ty('move if > 30 ms or > 1% loss', [['thirty1', 15], ['percent1', 28]])], on: b === 1 ? win(A, 'phone1', 'xray1') : 0 },
      { lines: [ty('X-ray uploads: either link,', [['xray1', 14], ['cheapest1', 27]]), ty('cheapest first', [['cheapest1', 14, 0.5]])], on: b === 1 ? win(A, 'xray1', 'practicemanagement1') : 0 },
      { lines: [ty('Practice app: local breakout', [['practicemanagement1', 13], ['breakout1', 28]]), ty('= direct internet access', [['direct1', 24]])], on: b === 1 ? A.p('practicemanagement1', 0.35) : 0 },
    ]
    let k = -1
    if (b === 0) k = -1
    const empty = b === 0 ? A.p('three0', 0.35) : 0
    els.push(<g key="pcE" opacity={empty}><Card x0={24} y0={520} x1={516} y1={640} title="Orchestrator · 3 policies" ts={19} /></g>)
    if (b === 1) prow.forEach((r, i) => { if (r.on > 0.001) els.push(<g key={`pr${i}`} opacity={r.on}><Card x0={24} y0={540} x1={516} y1={630} hi={0}><Txt x={40} y={576} s={19} w={800} anchor="start">{r.lines[0]}</Txt><Txt x={40} y={606} s={19} w={600} anchor="start" fill={SEC}>{r.lines[1]}</Txt></Card></g>) })
    void k
    if (b >= 2 && b <= 5) {
      // all three policies at once while the incident is on (the question needs rows 1 and 2)
      const h1 = (b === 3 ? win(A, 'policy3', null, 2) : 0) + (b === 4 ? pk(A, 'row', 1) : 0)
      const h2 = b === 4 ? pk(A, 'row', 1, 1) : 0
      const ringX = 40 + textW('move if > 30 ms or ', 19) + 8
      els.push(<g key="pr" opacity={1}><Card x0={24} y0={510} x1={516} y1={644} obj="policy card">
        {glowR(30, 516, 480, 52, h1, 6)}
        {glowR(30, 570, 480, 26, h2, 6)}
        <Txt x={40} y={536} s={19} w={800} anchor="start">Calls: lowest jitter ·</Txt>
        <Txt x={56} y={560} s={19} w={600} anchor="start">move if &gt; 30 ms or &gt; 1% loss</Txt>
        {b >= 3 && b <= 4 && <rect x={ringX + 12} y={541} width={textW('> 1%', 19) + 6} height="26" rx="6" fill="none" stroke={WARN} strokeWidth="2.6" opacity={b === 3 ? A.p('pct3', 0.3) : fo(A, 'move4', 0.4, 1)} />}
        <Txt x={40} y={590} s={19} w={800} anchor="start">X-ray: either link, cheapest first</Txt>
        <Txt x={40} y={622} s={19} w={800} anchor="start">Practice app: local breakout</Txt>
      </Card></g>)
    }
    if (b === 6 || b === 7) els.push(<g key="pchip" opacity={b === 6 ? A.p('fourth6', 0.4) : 1}><Tag x={270} y={46} text="Orchestrator · 3 policies" anchor="middle" tone="neutral" hi={b === 7 ? Math.max(pk(A, 'orch7', 1.2), rowsHi) : 0} /></g>)
  }
  // b7: four lines from the card to four edges (desktop)
  if (b === 7 && !P) {
    const lo = A.p('rules7', 0.4)
    const src = [590, 200]
    const targets = [G.edges.HQ, G.edges.North, G.edges.South, xEdge]
    els.push(<g key="rl" opacity={lo}>{targets.map((e, i) => <line key={i} x1={src[0]} y1={src[1]} x2={mix(src[0], e[0] + 30, A.p('rules7', 0.6, i * 0.1))} y2={mix(src[1], e[1], A.p('rules7', 0.6, i * 0.1))} stroke={PRI} strokeWidth="1.6" strokeDasharray="5 4" />)}</g>)
  }
  if (b === 7 && P) {
    const lo = A.p('rules7', 0.4)
    const targets = [G.edges.HQ, G.edges.North, G.edges.South, xEdge]
    els.push(<g key="rl" opacity={lo}>{targets.map((e, i) => <line key={i} x1={270} y1={62} x2={mix(270, e[0], A.p('rules7', 0.6, i * 0.1))} y2={mix(62, e[1] - 20, A.p('rules7', 0.6, i * 0.1))} stroke={PRI} strokeWidth="1.6" strokeDasharray="5 4" />)}</g>)
  }
  // the clock / your-turn chips
  const clockText = b >= 5 && A.on('forty5') ? 'Tue 10:40' : 'Tue 10:00'
  const clockO = b === 2 ? A.p('tuesday2', 0.35) : b >= 3 && b <= 5 ? 1 : b === 6 ? fo(A, 'fourth6', 0.4) : 0
  const turnO = b === 3 ? A.p('turn3', 0.35) * (P ? fo(A, 'turn3', 0.35, 2.5) : 1) : 0
  const noticeLane = P && b === 4 ? win(A, 'nothing4', null, 2.5) : 0
  if (!P) {
    els.push(<g key="clock" opacity={clockO}><Tag x={40} y={48} text={clockText} tone="neutral" glyph={<StoryGlyph kind="stopwatch" c={PRI} />} hi={b === 5 ? pk(A, 'forty5', 1) : 0} /></g>)
    els.push(<g key="turn" opacity={turnO}><Tag x={920} y={48} text="your turn" anchor="end" tone="warn" /></g>)
  } else {
    els.push(<g key="clock" opacity={clockO * (1 - turnO) * (1 - noticeLane)}><Tag x={270} y={46} text={clockText} anchor="middle" tone="neutral" glyph={<StoryGlyph kind="stopwatch" c={PRI} />} /></g>)
    els.push(<g key="turn" opacity={turnO}><Tag x={270} y={46} text="your turn" anchor="middle" tone="warn" /></g>)
    els.push(<g key="notice" opacity={noticeLane}><Tag x={270} y={46} text="✓ staff notice nothing" anchor="middle" tone="ok" /></g>)
  }
  // b2–b5: the incident in North's close-up (an opaque inset over North's corner; phones too)
  if (b >= 2 && b <= 6 && inset > 0.001) {
    const callOn5 = b === 3 ? 0 : b === 4 ? A.p('move4', 1, 0, easeInOut) : b === 5 ? 1 - A.p('back5', 1, 0, easeInOut) : 0
    const callFwd = b === 4 ? A.p('mv4', 0.8, 0, easeInOut) : b === 5 ? 1 : 0
    const callO = b === 2 ? 0 : b === 3 ? A.p('calls3', 0.35) : b === 6 ? 0 : 1
    const xrO = b === 2 ? 0 : b === 3 ? A.p('uploads3', 0.35) : b === 6 ? 0 : 1
    const meterRed = b === 2 ? A.p('measurements2', 0.4) : b <= 4 ? 1 : b === 5 ? 1 - A.p('recover5', 0.4) : 0
    const I = P
      ? { box: [24, 300, 516, 504], edge: [70, 404], name: 450, bbY: 376, gY: 456, lx0: 104, lx1: 372, join: [392, 416], inet: [400, 423], meter: [40, 328], callX: [176, 236], xrX: 290, lblX: 372, tower: [300, 480] }
      : { box: [40, 250, 440, 512], edge: [90, 404], name: 452, bbY: 362, gY: 452, lx0: 128, lx1: 330, join: [348, 407], inet: [354, 414], meter: [60, 280], callX: [176, 236], xrX: 266, lblX: 330, tower: [200, 476] }
    const [bx0, by0, bx1, by1] = I.box
    const callX = mix(I.callX[0], I.callX[1], callFwd), callY = mix(I.bbY, I.gY, callOn5)
    const slow = b === 4 ? A.p('slower4', 0.6) : b === 5 ? fo(A, 'recover5', 0.4) : 0
    const pill = (x, y, text, o2, hi, ok, k) => (o2 > 0.001 ? (
      <g key={k} opacity={o2} data-obj={`flow ${text}`}>
        {hi > 0.001 && <rect x={x - tagW(text) / 2 - 6} y={y - 22} width={tagW(text) + 12} height="44" rx="22" fill={WARN} opacity={0.35 * hi} />}
        <Tag x={x} y={y} text={text} anchor="middle" tone="neutral" fill="var(--background)" />
        {ok > 0.001 && <OkDot x={x + tagW(text) / 2 + 4} y={y - 16} r={9} o={ok} />}
      </g>
    ) : null)
    const loss = 'loss 4%', jok = meterRed > 0.5 ? ' · jitter OK' : ''
    const g = []
    g.push(<rect key="box" x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />)
    g.push(<Appl key="edge" x={I.edge[0]} y={I.edge[1]} kind="fork" s={0.8} />)
    g.push(<Txt key="nm" x={I.edge[0]} y={I.name} s={19} w={800}>North</Txt>)
    g.push(<path key="bb" d={`M ${I.lx0} ${I.edge[1] - 14} L ${I.lx0 + 20} ${I.bbY} L ${I.lx1} ${I.bbY} L ${I.join[0]} ${I.join[1]}`} fill="none" stroke={SEC} strokeWidth="6" strokeLinejoin="round" />)
    if (b === 3) g.push(<g key="g5">{glowR(I.lx0 + 20, I.gY - 6, I.lx1 - I.lx0 - 20, 12, pk(A, 'fiveg3', 1.2), 6)}</g>)
    g.push(<path key="g" d={`M ${I.lx0} ${I.edge[1] + 14} L ${I.lx0 + 20} ${I.gY} L ${I.lx1} ${I.gY} L ${I.join[0]} ${I.join[1]}`} fill="none" stroke={SEC} strokeWidth="4" strokeDasharray="10 8" strokeLinejoin="round" />)
    g.push(<Txt key="lbb" x={I.lblX} y={I.bbY + 32} s={19} w={700} anchor="end" fill={SEC}>broadband</Txt>)
    g.push(<Txt key="l5" x={I.lblX} y={I.gY + 32} s={19} w={700} anchor="end" fill={SEC}>5G</Txt>)
    g.push(<g key="tw" transform={`translate(${I.lblX - 46} ${I.gY + 24}) scale(0.6)`}><Glyph kind="tower" c={SEC} /></g>)
    g.push(<Txt key="in" x={I.inet[0]} y={I.inet[1]} s={19} w={700} anchor="start">internet</Txt>)
    // the meter: red only on the loss (the fault)
    const mo = A.p('measurements2', 0.4)
    const mw = textW(meterRed > 0.5 ? loss : 'loss OK', 19) + textW(jok, 19) + (P ? 0 : textW('latency OK · ', 19)) + 28
    g.push(<g key="meter" opacity={mo}>
      {glowR(I.meter[0], I.meter[1] - 18, mw, 34, pk(A, 'seconds2', 1.2), 10, FAULT)}
      <rect x={I.meter[0]} y={I.meter[1] - 18} width={mw} height="34" rx="17" fill="var(--background)" stroke={meterRed > 0.5 ? FAULT : SEC} strokeWidth="2.2" />
      <Txt x={I.meter[0] + 14} y={I.meter[1] + 6} s={19} w={800} anchor="start">
        {!P && <tspan>latency OK · </tspan>}
        <tspan fill={meterRed > 0.5 ? FAULT_TEXT : PRI}>{meterRed > 0.5 ? loss : 'loss OK'}</tspan>
        <tspan>{jok}</tspan>
      </Txt>
    </g>)
    // resend dots behind the X-ray pill (b4)
    const rs = b === 4 ? A.since('resends4') : -1
    if (Number.isFinite(rs) && rs > 0) {
      const ro = A.p('resends4', 0.3) * (b === 4 ? 1 : 0)
      ;[0, 1, 2].forEach(i => { const ph = ((rs * 1.2 + i / 3) % 1); g.push(<circle key={`rd${i}`} cx={I.xrX - 52 - 46 * ph} cy={I.bbY} r="6" fill={WARN} opacity={ro * (1 - ph)} />) })
    }
    g.push(pill(I.xrX + (b === 4 && !A.reduced && slow < 0.5 ? 4 * Math.sin(A.t * 6) : 0), I.bbY, 'X-ray', xrO, b === 4 ? pk(A, 'up4', 1.2) : 0, 0, 'xr'))
    if (slow > 0.001) g.push(<g key="slow" opacity={slow}><Txt x={I.xrX} y={I.bbY - 24} s={19} w={700} fill={SEC}>slower</Txt></g>)
    g.push(pill(callX, callY, '📞 call', callO, (b === 4 ? Math.max(pk(A, 'c4', 1.2), pk(A, 'live4', 1.2)) : 0), b === 4 ? A.p('move4', 0.3, 1) : b === 5 ? 1 - A.p('back5', 0.3) : 0, 'call'))
    if (b === 3) g.push(<g key="q"><KIT.Qmark x={(I.callX[0] + I.xrX) / 2} y={I.bbY - 38} s={0.6 * A.p('both3', 0.35, 0, backOut)} o={A.p('both3', 0.2)} /></g>)
    if (!P) {
      const lossO = b === 2 ? A.p('four2', 0.3) : b === 3 || b === 4 ? 1 : b === 5 ? fo(A, 'fixes5', 0.5, 0.3) : 0
      g.push(<g key="lp" opacity={lossO}><Tag x={300} y={320} text="loss 4%" tone={b === 5 && A.on('fixes5') ? 'neutral' : 'fault'} /></g>)
    }
    els.push(<g key="inset" opacity={inset} data-obj="north inset">{g}</g>)
    if (!P) els.push(<g key="nt" opacity={b === 4 ? A.p('nothing4', 0.35) : b === 5 ? fo(A, 'back5', 0.4) : 0}><Tag x={480} y={48} text="✓ staff notice nothing" anchor="middle" tone="ok" /></g>)
  }
  // b6 zero-touch for the fourth clinic
  if (b === 6) {
    const ship = A.p('shipped6', 1, 0, easeInOut)
    const tgt = xEdge
    // the shipped edge is a NEUTRAL box (outline only) until zero-touch brings it online
    const px = mix(P ? 470 : 880, tgt[0], ship)
    els.push(<g key="parcel" opacity={A.p('shipped6', 0.2) * fo(A, 'zerotouch6', 0.4)} data-obj="shipped box">
      <rect x={px - 22} y={tgt[1] - 16} width="44" height="32" rx="4" fill="var(--background)" stroke={PRI} strokeWidth="2.2" />
      <path d={`M ${px - 22} ${tgt[1] - 6} L ${px + 22} ${tgt[1] - 6} M ${px} ${tgt[1] - 16} L ${px} ${tgt[1] - 6}`} stroke={PRI} strokeWidth="2" fill="none" />
    </g>)
    els.push(<g key="bolt" opacity={pk(A, 'plugs6', 1.2)}><StoryGlyph kind="power" x={tgt[0] - 34} y={tgt[1] - 24} s={0.9} /></g>)
    ;[0, 1, 2].forEach(i => {
      const p = A.p('same6', 0.9, i * 0.15, easeInOut)
      if (p <= 0.001 || p >= 0.999) return
      const from = P ? [270, 62] : [600, 180]
      els.push(<Pkt key={`rc${i}`} x={mix(from[0], tgt[0], p)} y={mix(from[1], tgt[1] - 20, p)} t="rule" s={P ? 1 : 0.9} c={PRI} />)
    })
    els.push(<g key="xok" opacity={A.p('zerotouch6', 0.3, 1.0)}><OkDot x={tgt[0] + 30} y={tgt[1] - 24} r={10} /></g>)
  }
  // b8 "listen for the phrase": desktop = a narrow card on the right (≤ 34% of the frame) beside the shrunken map;
  // phone = a 2-line strip at the top showing the current phrase and its answer, the map lit below it
  if (b === 8) {
    const rowsT = [['lte8', 'broadband, LTE (4G), MPLS', 'ag8', '→ transport agnostic'], ['voice8', 'voice on lowest-jitter link', 'aw8', '→ application aware'], ['cloud8', 'cloud apps straight out', 'breakout8', '→ local breakout (app aware)'], ['configures8', 'plugged in: configures itself', 'zt8', '→ zero-touch'], ['place8', "one place, every site's rules", 'cp8', '→ central policy']]
    // a phrase types from its first word and is complete 0.2 s before its arrow word
    const lineP = (k1, k2) => { const s1 = A.since(k1), s2 = A.since(k2); if (!(s1 >= 0)) return 0; const span = Number.isFinite(s2) && s2 < 0 ? s1 - s2 - 0.2 : 1; return clamp(s1 / Math.max(0.4, Math.min(1.4, span))) }
    if (!P) {
      const [x0, y0, x1, y1] = [600, 72, 916, 512]
      els.push(
        <Card key="tbl" x0={x0} y0={y0} x1={x1} y1={y1} o={table} title="listen for the phrase" ts={19} obj="phrase strip">
          {rowsT.map(([k1, t1, k2, t2], i) => {
            const y = y0 + 66 + i * 84
            return (
              <g key={k1}>
                {glowR(x0 + 8, y - 20, x1 - x0 - 16, 56, pk(A, k2, 1.4), 8)}
                <Txt x={x0 + 14} y={y} s={19} w={600} anchor="start" o={A.p(k1, 0.2)}>{typ(t1, A.reduced ? 1 : lineP(k1, k2))}</Txt>
                <Txt x={x0 + 26} y={y + 26} s={19} w={800} anchor="start" o={A.p(k2, 0.2)}>{typ(t2, A.p(k2, 0.5, 0, lin))}</Txt>
              </g>
            )
          })}
        </Card>,
      )
    } else {
      let cur = -1
      rowsT.forEach(([k1], i) => { if (A.on(k1)) cur = i })
      const r = rowsT[cur]
      const hi = r ? pk(A, r[2], 1.4) : 0
      els.push(
        <g key="tbl" opacity={table} data-obj="phrase strip">
          {glowR(24, 22, 492, 70, hi, 12)}
          <rect x="24" y="22" width="492" height="70" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
          {r
            ? <g key={r[0]}><Txt x={40} y={50} s={19} w={600} anchor="start">{typ(r[1], A.reduced ? 1 : lineP(r[0], r[2]))}</Txt>
              <Txt x={56} y={78} s={19} w={800} anchor="start" o={A.p(r[2], 0.2)}>{typ(r[2] === 'cp8' ? `${r[3]} · orchestrator` : r[3], A.p(r[2], 0.5, 0, lin))}</Txt></g>
            : <Txt x={40} y={64} s={19} w={800} anchor="start">listen for the phrase</Txt>}
          {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={420 + i * 18} cy={40} r="5" fill={i <= cur && A.on(rowsT[i][2]) ? OK : 'none'} stroke={SEC} strokeWidth="1.6" />)}
        </g>,
      )
    }
    // aw8: the call pill hops onto North's lower-jitter link (5G) (desktop)
    const nE = G.edges.North, tw0 = G.towers.North
    const hop = A.p('aw8', 0.8, 0, easeInOut)
    const co = P ? 0 : A.p('voice8', 0.3) * fo(A, 'cloud8', 0.4)
    if (co > 0.001) {
      const a2 = T8([mix(nE[0], cloud[0], 0.35), mix(nE[1], cloud[1], 0.35)]), z2 = T8([tw0[0] + 10, tw0[1] - 30])
      els.push(<g key="cp" opacity={co}><Tag x={mix(a2[0], z2[0], hop)} y={mix(a2[1], z2[1], hop) - 18 * Math.sin(Math.PI * hop)} text="📞 call" anchor="middle" tone="neutral" fill="var(--background)" /></g>)
    }
    // cp8: the orchestrator comes back, with a dashed rule line to every edge
    const oo = A.p('place8', 0.4)
    if (oo > 0.001) {
      const lp = A.p('cp8', 0.7, 0, easeInOut)
      const src = P ? [270, 92] : [150, 116]
      const targets = [G.edges.HQ, G.edges.North, G.edges.South, xEdge].map(T8)
      els.push(<g key="orch8" opacity={oo}>
        {targets.map((e, i) => <line key={i} x1={src[0]} y1={src[1]} x2={mix(src[0], e[0], lp)} y2={mix(src[1], e[1] - 14, lp)} stroke={PRI} strokeWidth="1.8" strokeDasharray="5 4" opacity={lp > 0.001 ? 1 : 0} />)}
        {!P && <Card x0={40} y0={70} x1={260} y1={116} hi={pk(A, 'cp8', 1.4)} obj="orchestrator"><Txt x={150} y={100} s={19} w={800}>Orchestrator</Txt></Card>}
      </g>)
    }
  }
  return <g data-obj="tuesday">{els}</g>
}

// ====================================================================================================================
// zero trust helpers: a small gate (CheckGate mini), the castle wall
// ====================================================================================================================
// a gate: two posts and a bar; open 0..1 lifts the bar; checklist 0..1 = three tiny lines beside it; x = neutral ✕
function GateMini({ x, y, s = 1, o = 1, open = 0, hi = 0, check = 0, ok = 0, xo = 0, c = PRI }) {
  if (o <= 0.001) return null
  const ang = -75 * clamp(open)
  return (
    <g opacity={o} data-obj="gate">
      {hi > 0.001 && <circle cx={x} cy={y} r={22 * s} fill={WARN} opacity={0.35 * hi} />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x="-15" y="-9" width="30" height="20" rx="3" fill="var(--background)" opacity="0.85" />
        <line x1="-12" y1="-10" x2="-12" y2="12" stroke={c} strokeWidth="3" strokeLinecap="round" />
        <line x1="12" y1="-10" x2="12" y2="12" stroke={c} strokeWidth="3" strokeLinecap="round" />
        <g transform={`rotate(${ang} -12 0)`}><line x1="-12" y1="0" x2="12" y2="0" stroke={c} strokeWidth="3.4" strokeLinecap="round" /></g>
        {check > 0.001 && <g opacity={check}>{[-6, 0, 6].map((dy, i) => <line key={i} x1="18" y1={dy} x2={18 + (i === 2 ? 8 : 12)} y2={dy} stroke={SEC} strokeWidth="2" strokeLinecap="round" />)}</g>}
      </g>
      {ok > 0.001 && <OkDot x={x - 20 * s} y={y + 18 * s} r={9} o={ok} />}
      {xo > 0.001 && <XBadgeS x={x - 20 * s} y={y + 18 * s} s={0.6} tone="neutral" o={xo} />}
    </g>
  )
}
// the castle wall: a rounded rectangle with crenellations on top; p draws it; dash 0..1 = dashed (zero trust)
function CastleWall({ x0, y0, x1, y1, p = 1, o = 1, dash = 0, moat = 0, tint: tn = 0, gate }) {
  if (o <= 0.001) return null
  const cren = []
  for (let x = x0 + 30; x < x1 - 20; x += 40) cren.push(`M ${x} ${y0} L ${x} ${y0 - 10} L ${x + 18} ${y0 - 10} L ${x + 18} ${y0}`)
  const per = 2 * (x1 - x0 + y1 - y0)
  return (
    <g opacity={o} data-obj="castle wall">
      {moat > 0.001 && <rect x={x0 - 10} y={y0 - 22} width={x1 - x0 + 20} height={y1 - y0 + 32} rx="26" fill="none" stroke="var(--accent-blue)" strokeWidth="12" opacity={0.18 * moat} />}
      {tn > 0.001 && <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="16" fill={NET} opacity={tn} />}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="16" fill="none" stroke={SEC} strokeWidth="4" strokeDasharray={dash > 0.5 ? '12 9' : `${per * p} ${per}`} />
      {p >= 0.999 && <path d={cren.join(' ')} fill="none" stroke={SEC} strokeWidth="3.4" strokeLinejoin="round" opacity={dash > 0.5 ? 0.6 : 1} />}
      {gate}
    </g>
  )
}
function HomeLaptop({ x, y, o = 1, hi = 0, infected = 0, P, s }) {
  if (o <= 0.001) return null
  const k = s ?? (P ? 0.75 : 0.85)
  return (
    <g opacity={o} data-obj="home laptop">
      <StoryGlyph kind="house" x={x - 34 * k} y={y - 4} s={1.6 * k} c={SEC} />
      <Laptop x={x + 16 * k} y={y + 2} s={k} hi={hi} infected={infected} />
    </g>
  )
}
const ZT_SLOTS = ['Policy-based authentication', 'Authorization', 'Least privilege access']
function ztGeo(P) {
  if (P) {
    const L = lanGeo(true, 'full')
    const n = id => L.nodes[id].slice(0, 2)
    return { L, n, shift: [0, 0], wall: [36, 100, 504, 420], gate: [270, 420], home: [470, 500], cloudApp: [80, 500], slots: [560, 590, 620], dec: [270, 122], ctxY: [560, 600], cards: [[270, 480], [270, 520]], session: [270, 600], tiles: [480, 520], enfLbl: [270, 398, 'middle'], enfSub: [270, 560], nameY: L.nameY }
  }
  const L = lanGeo(false, 'mini')
  const n = id => [L.nodes[id][0] + 20, L.nodes[id][1] + 40]
  return { L, n, shift: [20, 40], wall: [40, 90, 440, 360], gate: [440, 230], home: [560, 320], cloudApp: [560, 150], slots: [110, 160, 210], dec: [745, 235], ctxY: [440], session: [560, 376], tiles: [475], enfLbl: [300, 388, 'middle'], enfSub: [300, 412], nameY: L.nameY + 40 }
}
const along2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]
const gatePos = (Z, id) => (id === 'R1' ? along2(Z.n('R1'), Z.n('SW1'), 0.5) : along2(Z.n('SW1'), Z.n(id), 0.45))

// ====================================================================================================================
// 20 · zero-trust — Zero trust (`zero-trust`)
// ====================================================================================================================
function ZeroTrust({ A, P }) {
  const Z = ztGeo(P), b = A.b
  const els = []
  const [wx0, wy0, wx1, wy1] = Z.wall
  // the LAN
  const lanO = b === 0 ? mix(0.4, 1, A.p('inside0', 0.5)) : 1
  const lanPulse = b === 0 ? pk(A, 'lan0', 1.2) : 0
  const nodes = { R1: { hi: lanPulse }, SW1: { hi: lanPulse }, FrontDesk: { hi: lanPulse }, ExamRoom: { hi: lanPulse }, Records: { hi: lanPulse + (b === 5 ? pk(A, 'pol5', 1) : 0) } }
  if (P) Object.assign(nodes, { cloud: { o: 0 }, WebHost: { o: 0 }, newPC: { o: 0 } })
  // the wall
  const wallP = b === 0 ? A.p('castle0', 1, 0, easeInOut) : 1
  const wallDash = b === 3 ? A.p('removes3', 0.3) : b > 3 ? 1 : 0
  const wallO = b < 3 ? 1 : b === 3 ? mix(1, 0.4, A.p('removes3', 0.6)) : 0.4
  const moat = b === 0 ? A.p('moat0', 0.5) : b < 3 ? 1 : b === 3 ? fo(A, 'removes3', 0.5) : 0
  const trustT = b === 0 ? A.p('inside0', 0.5) : b < 3 ? 1 : b === 3 ? fo(A, 'removes3', 0.5) : 0
  const fwO = b === 0 ? A.p('firewall0', 0.4) : 1
  const [gx, gy] = Z.gate
  els.push(<CastleWall key="wall" x0={wx0} y0={wy0} x1={wx1} y1={wy1} p={wallP} dash={wallDash} moat={moat} tint={trustT} o={wallO} />)
  els.push(<g key="fw" opacity={fwO * (b >= 3 ? mix(1, 0.4, b === 3 ? A.p('removes3', 0.6) : 1) : 1)}><Dev type="firewall" x={gx} y={gy} s={0.7} /></g>)
  els.push(<g key="trustlbl" opacity={trustT}><Lt x={wx0 + 16} y={wy0 + 30} s={19} w={700} anchor="start" fill={SEC}>trusted</Lt></g>)
  els.push(<LanMap key="lan" P={P} t={A.t} reduced={A.reduced} layout={P ? 'full' : 'mini'} shift={Z.shift} nodes={nodes} addr={0} o={lanO} />)
  // b0 (new opening): recap chips, then "who gets in?"; all fade as the castle draws
  if (b === 0) {
    const out = fo(A, 'castle0', 0.4)
    // desktop: one left edge for the three chips, placed so the longest ends 40 units inside the frame
    const cx = P ? 270 : 920 - tagW('software runs the devices ✓')
    els.push(<g key="rc1" opacity={A.p('devices0', 0.35) * out}><Tag x={cx} y={P ? 562 : 120} text="software runs the devices ✓" anchor={P ? 'middle' : 'start'} tone="ok" /></g>)
    els.push(<g key="rc2" opacity={A.p('links0', 0.35) * out}><Tag x={cx} y={P ? 602 : 164} text="…and the links ✓" anchor={P ? 'middle' : 'start'} tone="ok" /></g>)
    els.push(<g key="who" opacity={A.p('who0', 0.35) * out}><Tag x={P ? 270 : cx} y={P ? 46 : 230} text="who gets in?" anchor={P ? 'middle' : 'start'} tone="neutral" hi={pk(A, 'security0', 1.2)} /></g>)
  }
  // b0 the pass
  if (b <= 2) {
    const po = b === 0 ? A.p('pass0', 0.4) : b === 1 ? fo(A, 'three1', 0.4) : 0
    const fd = Z.n('FrontDesk')
    if (po > 0.001) {
      els.push(<g key="pass" opacity={po}>
        {['R1', 'ExamRoom', 'Records'].map((id, i) => { const t = Z.n(id); const pa = A.p('pass0', 0.6, 0.2 + i * 0.15); return <CurveArrow key={id} a={[fd[0] + 10, fd[1] - 26]} c={[(fd[0] + t[0]) / 2, Math.min(fd[1], t[1]) - (P ? 60 : 50)]} b={[t[0] - 8, t[1] - 24]} p={pa} col={OK} w={2.4} /> })}
        <Tag x={fd[0]} y={fd[1] - (P ? 48 : 42)} text="pass" anchor="middle" tone="ok" />
      </g>)
    }
  }
  // the weak-spot slots (b1–b4)
  const slotsO = b === 1 ? A.p('three1', 0.4) : b === 2 || b === 3 ? 1 : b === 4 ? fo(A, 'three4', 0.4) : 0
  if (slotsO > 0.001) {
    const texts = [['one1', 'inside ≠ one place'], ['attackers2', 'attackers get in'], ['mistakes2', 'mistakes spread']]
    texts.forEach(([k, t], i) => {
      const y = Z.slots[i]
      const f = A.p(k, 0.6, 0, lin)
      const x = P ? 24 : 690
      els.push(<g key={`sl${i}`} opacity={slotsO}>
        <circle cx={x + 14} cy={y - 6} r="12" fill="var(--surface)" stroke={f > 0.001 ? PRI : SEC} strokeWidth="2" strokeDasharray={f > 0.001 ? undefined : '4 3'} />
        <Txt x={x + 14} y={y + 1} s={19} w={800}>{i + 1}</Txt>
        <Txt x={x + 36} y={y} s={19} w={700} anchor="start">{typ(t, f)}</Txt>
      </g>)
    })
  }
  // outside: home + laptop, the cloud app
  const homeO = b === 1 ? A.p('home1', 0.4) : b > 1 ? 1 : 0
  const [hx, hy] = Z.home
  const agentO = b === 8 ? A.p('program8', 0.35) : b > 8 ? 1 : 0
  els.push(<HomeLaptop key="home" P={P} x={hx} y={hy} o={homeO} />)
  if (agentO > 0.001) els.push(<g key="agent" opacity={agentO}><Tag x={hx + (P ? 0 : 20)} y={hy + (P ? -40 : -38)} text="agent" anchor="middle" tone="neutral" /></g>)
  // phone: the app cloud steps out from b7 so the bottom band holds only the two definition pills and the session
  const caO = (b === 1 ? A.p('cloud1', 0.4) : b > 1 ? 1 : 0) * (P && b >= 7 ? (b === 7 ? 1 - A.p('#7', 0.5) : 0) : 1)
  els.push(<g key="capp" opacity={caO}><Dev type="cloud" x={Z.cloudApp[0]} y={Z.cloudApp[1]} s={0.6} /><Txt x={Z.cloudApp[0]} y={Z.cloudApp[1] + 4} s={19} w={800}>app</Txt></g>)
  // b1: a laptop slides out through the gate and back
  if (b === 1) {
    const s1 = A.since('laptops1')
    const k = Number.isFinite(s1) && s1 > 0 ? (s1 < 1 ? s1 : s1 < 1.6 ? 1 : Math.max(0, 1 - (s1 - 1.6))) : 0
    const inside = P ? [gx, gy - 60] : [gx - 70, gy]
    const outside = P ? [gx, gy + 70] : [gx + 80, gy]
    const pt = along2(inside, outside, easeInOut(clamp(k)))
    els.push(<Laptop key="mov" x={pt[0]} y={pt[1]} s={0.6} o={A.p('laptops1', 0.3) * (s1 > 2.4 ? fo(A, 'laptops1', 0.3, 2.4) : 1)} />)
  }
  // b2: phishing + password pass the gate; the attacker; east-west; the mistake's reach
  if (b === 2 || b === 3) {
    const out = b === 3 ? fo(A, 'removes3', 0.5) : 1
    const fd = Z.n('FrontDesk')
    const atk = P ? [fd[0] + 10, fd[1] - 74] : [fd[0] - 4, fd[1] - 82]
    const env = b === 2 ? A.p('phishing2', 1.2, 0, easeInOut) : 1
    const pwd = b === 2 ? A.p('password2', 1.2, 0, easeInOut) : 1
    const from = P ? [gx, gy + 70] : [gx + 90, gy]
    const to = atk
    const ep = along2(from, [to[0] + 30, to[1] - 10], env), pp = along2(from, [to[0] + 30, to[1] + 18], pwd)
    if (b === 2) {
      els.push(<g key="env" opacity={A.p('phishing2', 0.3) * fo(A, 'trusted2', 0.4, 0.4)}><StoryGlyph kind="envelope" x={ep[0]} y={ep[1]} s={0.9} c={FAULT} /></g>)
      els.push(<g key="pwd" opacity={A.p('password2', 0.3) * fo(A, 'trusted2', 0.4, 0.4)}><StoryGlyph kind="padlock-open" x={pp[0]} y={pp[1]} s={0.9} c={FAULT} /></g>)
    }
    const aO = (b === 2 ? A.p('trusted2', 0.4) : 1) * out
    els.push(<g key="atk" opacity={aO}><Person x={atk[0]} y={atk[1]} /><Lt x={atk[0]} y={atk[1] - 26} s={19} w={700} fill={FAULT_TEXT}>attacker</Lt></g>)
    ;['ExamRoom', 'Records'].forEach((id, i) => {
      const t = Z.n(id)
      const ap = b === 2 ? A.p('eastwest2', 0.7, i * 0.25) : 1
      els.push(<g key={`ew${id}`} opacity={out * (ap > 0.001 ? 1 : 0)}><CurveArrow a={[atk[0] + 14, atk[1] + 16]} c={[(atk[0] + t[0]) / 2, atk[1] + 6]} b={[t[0] - 14, t[1] - 26]} p={ap} col={FAULT} w={2.6} dash="7 6" /></g>)
    })
    const reachK = b === 2 ? A.p('reach2', 1, 0, easeInOut) : 1
    const ex = Z.n('ExamRoom')
    if (reachK > 0.001 && out > 0.001) els.push(<circle key="reach" cx={ex[0]} cy={ex[1] - 20} r={mix(30, 170, reachK)} fill={WARN} opacity={0.16 * out} />)
  }
  // b3+: gates in front of Records, R1, ExamRoom
  const gIds = ['Records', 'R1', 'ExamRoom']
  const gatesO = b === 3 ? A.p('request3', 0.4) : b > 3 ? 1 : 0
  if (gatesO > 0.001) {
    gIds.forEach((id, i) => {
      const [x, y] = gatePos(Z, id)
      const isRec = id === 'Records'
      const grow = isRec && b >= 8 ? mix(1, 1.3, b === 8 ? A.p('enforcement8', 0.5, 0, backOut) : 1) : 1
      const resPulse = b === 7 ? pk(A, 'resource7', 0.8, i * 0.5) : 0
      const okK = isRec && b === 3 ? Math.max(win(A, 'internet3', 'desk3') * A.p('internet3', 0.3, 1.1), A.p('desk3', 0.3, 1.1)) : 0
      const closed = isRec && b === 8 ? A.on('blocks8') : false
      const openK = isRec && b === 8 ? (closed ? 0 : A.p('path8', 0.4, 0.8)) : 0
      els.push(<GateMini key={`g${id}`} x={x} y={y} s={grow} o={gatesO * (b === 3 ? A.p('request3', 0.3, i * 0.2) : 1)} check={b === 3 ? A.p('policy3', 0.4) : 1} hi={resPulse + (isRec && b === 5 ? pk(A, 'pol5', 1.2) : 0)} ok={okK + (isRec && b === 8 ? A.p('path8', 0.3, 1.5) : 0)} xo={0} open={openK} />)
    })
  }
  // b3 requests: from home (through the wall's gate) and from FrontDesk, both stop at Records' gate
  if (b === 3) {
    const rg = gatePos(Z, 'Records')
    const fromHome = P ? [[hx, hy - 20], [gx, gy], [rg[0] + 6, rg[1] + 18]] : [[hx - 20, hy - 20], [gx, gy], [rg[0] + 18, rg[1]]]
    const fd = Z.n('FrontDesk'), sw = Z.n('SW1')
    const fromDesk = [[fd[0], fd[1] - 24], [sw[0], sw[1] + 12], [rg[0] - 14, rg[1] - 6]]
    const p1 = A.p('internet3', 1.1, 0, easeInOut), p2 = A.p('desk3', 1.1, 0, easeInOut)
    if (p1 > 0.001 && !A.on('desk3', 0.3)) { const q = at(fromHome, p1); els.push(<Pkt key="r1" x={q[0]} y={q[1]} t="" w={28} c="var(--accent-blue)" s={0.9} />) }
    if (p2 > 0.001) { const q = at(fromDesk, p2); els.push(<Pkt key="r2" x={q[0]} y={q[1]} t="" w={28} c="var(--accent-blue)" s={0.9} />) }
  }
  // b4: product ✕ → blueprint + NIST
  if (b === 4) {
    const prodO = A.p('product4', 0.35) * fo(A, 'design4', 0.35)
    const bpO = A.p('design4', 0.4) * fo(A, 'three4', 0.4)
    if (!P) {
      els.push(<g key="prod" opacity={prodO}><rect x={779} y={272} width="52" height="38" rx="5" fill="var(--surface)" stroke={SEC} strokeWidth="2.4" /><path d="M 779 284 L 831 284" stroke={SEC} strokeWidth="2" /><XBadgeS x={830} y={272} s={0.7} tone="neutral" o={A.p('product4', 0.3, 0.3)} /></g>)
      els.push(<g key="bp" opacity={bpO}><Card x0={690} y0={250} x1={920} y1={330} title="a design approach" ts={19} obj="blueprint">{[0, 1, 2, 3, 4].map(i => <line key={i} x1={700 + i * 48} y1={262} x2={700 + i * 48} y2={326} stroke="var(--accent-blue)" strokeWidth="1" opacity="0.25" />)}</Card></g>)
      els.push(<g key="nist" opacity={A.p('nist4', 0.35) * fo(A, 'three4', 0.4)}><Tag x={805} y={308} text="NIST SP 800-207" anchor="middle" tone="neutral" /></g>)
    } else {
      els.push(<g key="prod" opacity={prodO}><Tag x={270} y={46} text="a single product" anchor="middle" tone="neutral" /><XBadgeS x={360} y={44} s={0.6} tone="neutral" o={A.p('product4', 0.3, 0.3)} /></g>)
      els.push(<g key="bp" opacity={bpO}><Card x0={130} y0={440} x1={410} y1={510} title="a design approach" ts={19} obj="blueprint" /></g>)
      els.push(<g key="nist" opacity={A.p('nist4', 0.35) * fo(A, 'three4', 0.4)}><Tag x={270} y={490} text="NIST SP 800-207" anchor="middle" tone="neutral" /></g>)
    }
  }
  // b5: ID card + proof meter at the home laptop; the context strip
  if (b === 5 || b === 6 || b === 7) {
    const idO = b === 5 ? A.p('proves5', 0.35) : b === 6 ? 1 : fo(A, 'authn', 0.4)
    const idAt = P ? [hx - 70, hy - 4] : [hx + 60, hy - 6]
    els.push(<g key="id" opacity={idO}><g transform={`translate(${idAt[0]} ${idAt[1]}) scale(0.8)`}><Glyph kind="cardreader" c={PRI} /></g></g>)
    const proof = b === 5 ? A.p('proof5', 1.2, 0, easeInOut) : 1
    const mx0 = P ? idAt[0] - 30 : idAt[0] - 30
    els.push(<g key="proof" opacity={idO * A.p('proof5', 0.3)}>{[0, 1, 2].map(i => <rect key={i} x={mx0 + i * 21} y={idAt[1] + 22} width="18" height="9" rx="3" fill={proof > (i + 0.5) / 3 ? PRI : 'none'} stroke={SEC} strokeWidth="1.6" />)}</g>)
    const chips = [['user5', 'user', null], ['multifactor5', 'MFA · push', <Glyph key="g" kind="tablet" c={PRI} />], ['health5', 'device health', <StoryGlyph key="g" kind="shield" c={PRI} />], ['location5', 'location', <g key="g"><MapPin x={0} y={6} /></g>], ['time5', 'time', <StoryGlyph key="g" kind="stopwatch" c={PRI} />], ['risky5', 'risk', <Glyph key="g" kind="balance" c={PRI} />]]
    const stripO = b === 5 ? A.p('context5', 0.3) : b === 6 ? 1 : fo(A, 'authn', 0.4)
    let cx = P ? 24 : 40
    chips.forEach(([k, t, g], i) => {
      const w = tagW(t) + (g ? 26 : 0)
      let x = cx, y = Z.ctxY[0]
      if (P) { const row = i < 3 ? 0 : 1; if (i === 3) cx = 24; x = cx; y = Z.ctxY[row] }
      els.push(<g key={k} opacity={stripO * A.p(k, 0.3)}><Tag x={x} y={y} text={t} glyph={g} tone="neutral" p={b === 5 ? A.p(k, 0.4, 0, lin) : 1} /></g>)
      cx = x + w + (P ? 8 : 12)
    })
  }
  // b6: a managed laptop passes; the push prompt; an unknown tablet is refused at the wall's gate
  if (b === 6 || b === 7) {
    const o6 = b === 6 ? 1 : fo(A, 'authn', 0.4)
    const fd = Z.n('FrontDesk')
    const ml = P ? [80, 188] : [84, 160]
    const rg = gatePos(Z, 'Records')
    els.push(<g key="ml" opacity={(b === 6 ? A.p('managed6', 0.35) : 1) * o6}>
      <Laptop x={ml[0]} y={ml[1]} s={0.6} />
      <Tag x={ml[0] + 22} y={ml[1] - 2} text="✓✓" tone="ok" s={19} />
    </g>)
    const rp = b === 6 ? A.p('managed6', 1.2, 0.5, easeInOut) : 1
    // the request starts under the laptop, so it never passes over the ✓✓ chip
    if (b === 6 && rp > 0.001 && rp < 0.999) { const q = along2([ml[0], ml[1] + 18], rg, rp); els.push(<Pkt key="mlr" x={q[0]} y={q[1]} t="" w={28} c="var(--accent-blue)" s={0.9} />) }
    if (b === 6) els.push(<g key="rgok" opacity={A.p('managed6', 0.3, 1.6) * fo(A, 'unknown6', 0.3)}><OkDot x={rg[0] + 16} y={rg[1] - 18} r={9} /></g>)
    const pr = [ml[0], ml[1] + 50]
    els.push(<g key="push" opacity={(b === 6 ? A.p('prompt6', 0.35) : 1) * o6}><g transform={`translate(${pr[0]} ${pr[1]}) scale(0.7)`}><Glyph kind="tablet" c={PRI} /></g><Tag x={pr[0] + 16} y={pr[1]} text="push ✓" tone="ok" /></g>)
    if (b === 6) {
      const tp6 = A.p('unknown6', 1.4, 0, easeInOut)
      const from = P ? [gx, 600] : [900, gy - 4], to = P ? [gx, gy + 44] : [gx + 46, gy - 4]
      const q = along2(from, to, tp6)
      els.push(<g key="tab" opacity={A.p('unknown6', 0.2)}><g transform={`translate(${q[0]} ${q[1]}) scale(0.9)`}><Glyph kind="tablet" c={PRI} /></g><XBadgeS x={q[0] + (P ? 26 : 2)} y={q[1] - (P ? 0 : 30)} s={0.7} tone="neutral" o={A.p('refused6', 0.3)} /></g>)
    }
  }
  // b7: the two cards; the session bar
  if (b >= 7 && b <= 9) {
    const c1 = b === 7 ? A.p('authn', 0.4, 0.2) : b === 8 ? 1 : fo(A, 'applications9', 0.4)
    const c2 = b === 7 ? A.p('allowed7', 0.4) : b === 8 ? 1 : fo(A, 'applications9', 0.4)
    const t1 = 'authentication: who are you?', t2 = 'authorization: what may you do?'
    if (!P) {
      els.push(<g key="c1" opacity={c1}><Card x0={40} y0={448} x1={460} y1={500} obj="authn card"><Txt x={250} y={481} s={19} w={800}>{typ(t1, b === 7 ? tp(A, 'authn', t1, 0.2) : 1)}</Txt></Card></g>)
      els.push(<g key="c2" opacity={c2}><Card x0={480} y0={448} x1={920} y1={500} obj="authz card"><Txt x={700} y={481} s={19} w={800}>{typ(t2, b === 7 ? tp(A, 'allowed7', t2) : 1)}</Txt></Card></g>)
    } else {
      els.push(<g key="c1" opacity={c1}><Tag x={252} y={Z.cards[0][1]} text={typ(t1, b === 7 ? tp(A, 'authn', t1, 0.2) : 1) || ' '} anchor="middle" tone="neutral" minW={tagW(t1)} /></g>)
      els.push(<g key="c2" opacity={c2}><Tag x={252} y={Z.cards[1][1]} text={typ(t2, b === 7 ? tp(A, 'allowed7', t2) : 1) || ' '} anchor="middle" tone="neutral" minW={tagW(t2)} /></g>)
    }
    const sbO = b === 7 ? A.p('session7', 0.35) : b === 8 ? 1 : P ? fo(A, 'applications9', 0.4) : 1
    const [sx, sy] = Z.session
    const ticks = 5
    const lit = b === 7 ? A.since('session7') : b > 7 ? 99 : -1
    els.push(<g key="sb" opacity={sbO} data-obj="session bar">
      <rect x={sx - 70} y={sy - 6} width="140" height="12" rx="6" fill="var(--surface)" stroke={SEC} strokeWidth="1.6" />
      {Array.from({ length: ticks }, (_, i) => <circle key={i} cx={sx - 56 + i * 28} cy={sy} r="5" fill={Number.isFinite(lit) && lit > i * 0.25 ? OK : 'var(--background)'} stroke={SEC} strokeWidth="1.4" />)}
      <Txt x={sx + 80} y={sy + 7} s={19} w={700} anchor="start" fill={SEC}>session</Txt>
    </g>)
  }
  // b8: the decision point, the enforcement point, two requests
  if (b >= 8) {
    const [dx, dy] = Z.dec
    const dO = b === 8 ? A.p('decision8', 0.4) : 1
    if (P) els.push(<g key="dec" opacity={dO}><Card x0={dx - 140} y0={dy - 22} x1={dx + 140} y1={dy + 22} obj="decision point"><g transform={`translate(${dx - 116} ${dy}) scale(0.7)`}><Glyph kind="balance" c={PRI} /></g><Txt x={dx - 94} y={dy + 7} s={19} w={800} anchor="start">{`decision point${A.on('yes8') ? ' · yes / no' : ''}`}</Txt></Card></g>)
    else els.push(<g key="dec" opacity={dO}><Card x0={dx - 90} y0={dy - 30} x1={dx + 90} y1={dy + 30} obj="decision point">
      <g transform={`translate(${dx - 66} ${dy}) scale(0.75)`}><Glyph kind="balance" c={PRI} /></g>
      <Txt x={dx - 44} y={dy - 2} s={19} w={800} anchor="start">decision point</Txt>
      <Txt x={dx - 44} y={dy + 22} s={19} w={700} anchor="start" fill={SEC} o={b === 8 ? A.p('yes8', 0.3) : 1}>yes / no</Txt>
    </Card></g>)
    const rg = gatePos(Z, 'Records')
    const eO = b === 8 ? A.p('enforcement8', 0.4) : P ? (b === 9 ? 1 - A.p('#9', 0.5) : 0) : 1
    const [lx, ly, la] = Z.enfLbl
    els.push(<g key="enf" opacity={eO}>
      {!P && <line x1={rg[0]} y1={rg[1] + 20} x2={lx} y2={ly - 20} stroke={SEC} strokeWidth="1.6" strokeDasharray="4 4" />}
      <Lt x={lx} y={ly} s={19} w={800} anchor={la}>enforcement point</Lt>
    </g>)
    const sub = 'gateway · proxy · agent'
    els.push(<g key="enfsub" opacity={b === 8 ? A.p('gateway8', 0.3) : 1}><Lt x={Z.enfSub[0]} y={Z.enfSub[1]} s={19} w={600} fill={SEC}>{typ(sub, b === 8 ? tp(A, 'gateway8', sub) : 1)}</Lt></g>)
    if (b === 8) {
      const route = P ? [[hx - 10, hy - 20], [gx, gy], rg] : [[hx - 30, hy - 14], [gx, gy], rg]
      const lp = A.p('path8', 0.8, 0, easeInOut)
      els.push(<path key="rline" d={dOf(partial(route, lp))} fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="6 5" opacity={0.8} />)
      const r1 = A.p('path8', 1.2, 0.3, easeInOut)
      if (r1 > 0.001 && r1 < 0.999) { const q = at(route, r1); els.push(<Pkt key="q1" x={q[0]} y={q[1]} t="" w={28} c="var(--accent-blue)" s={0.9} />) }
      const r2 = A.p('blocks8', 0.9, 0, easeInOut)
      if (r2 > 0.001) { const q = at(route, 0.96 * r2); els.push(<g key="q2"><Pkt x={q[0]} y={q[1]} t="" w={28} c={SEC} s={0.9} /><XBadgeS x={q[0] + 4} y={q[1] - 24} s={0.6} tone="neutral" o={A.p('blocks8', 0.3, 0.9)} /></g>) }
    }
  }
  // b9: least privilege: the access cone narrows; timer; tiles; admin badge
  if (b === 9 || b === 10) {
    const nk = b === 9 ? A.p('only9', 1, 0, easeInOut) : 1
    const rec = Z.n('Records')
    // clear of every device label: phone = above the labels' row, desktop = around them with a margin
    const lanBox = P ? [[40, 150], [500, 150], [500, 346], [40, 346]] : [[46, 104], [426, 104], [426, 338], [46, 338]]
    const recBox = P ? [[290, 290], [374, 290], [374, 378], [290, 378]] : [[278, 242], [360, 242], [360, 326], [278, 326]]
    const pts = lanBox.map((p, i) => along2(p, recBox[i], nk))
    const ap = P ? [hx - 10, hy - 16] : [hx - 30, hy - 10]
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1])
    const near = [Math.max(...xs), (Math.min(...ys) + Math.max(...ys)) / 2]
    const cone = P ? `M ${ap[0]} ${ap[1]} L ${pts[3][0]} ${pts[3][1]} L ${pts[2][0]} ${pts[2][1]} Z` : `M ${ap[0]} ${ap[1]} L ${pts[1][0]} ${pts[1][1]} L ${pts[2][0]} ${pts[2][1]} Z`
    els.push(<g key="cone" opacity={b === 9 ? A.p('least9', 0.4) : 1}><path d={cone} fill={PRI} opacity="0.08" /><polygon points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="6 4" /></g>)
    void near; void rec
    const tO = b === 9 ? A.p('long9', 0.35) : 1
    const tp9 = b === 9 ? clamp(A.since('long9') / 6) : 1
    const tAt = P ? [hx - 60, hy - 60] : [hx - 60, hy - 50]
    els.push(<g key="timer" opacity={tO}><circle cx={tAt[0]} cy={tAt[1]} r="15" fill="var(--surface)" stroke={SEC} strokeWidth="2" /><path d={`M ${tAt[0]} ${tAt[1] - 15} A 15 15 0 ${tp9 > 0.5 ? 1 : 0} 1 ${tAt[0] + 15 * Math.sin(2 * Math.PI * Math.min(0.999, tp9))} ${tAt[1] - 15 * Math.cos(2 * Math.PI * Math.min(0.999, tp9))}`} fill="none" stroke={PRI} strokeWidth="3" /></g>)
    const tilesO = b === 9 ? A.p('applications9', 0.4) : 1
    const ty = P ? Z.tiles : [475, 475]
    const tx = P ? [272, 272] : [260, 640]
    els.push(<g key="t1" opacity={tilesO}><Tag x={tx[0]} y={ty[0]} text="Records app" anchor="middle" tone="ok" minW={200} /><OkDot x={tx[0] + 88} y={ty[0] - 16} r={9} /></g>)
    els.push(<g key="t2" opacity={tilesO * (b === 9 ? A.p('applications9', 0.3, 0.6) : 1)}><Tag x={tx[1]} y={ty[1]} text="whole network" anchor="middle" tone="neutral" minW={200} /><XBadgeS x={tx[1] + 92} y={ty[1] - 16} s={0.6} tone="neutral" /></g>)
    const adO = b === 9 ? A.p('admin9', 0.35) : 1
    const grey = b === 9 ? A.p('good9', 0.5) : 1
    const adAt = P ? [270, 620] : [700, 412]
    els.push(<g key="admin" opacity={adO * (1 - 0.55 * grey)}><Tag x={adAt[0]} y={adAt[1]} text={grey > 0.5 ? 'admin rights · expired' : 'admin rights · 1 hour'} anchor="middle" tone={grey > 0.5 ? 'soft' : 'neutral'} glyph={<StoryGlyph kind="stopwatch" c={PRI} />} /></g>)
  }
  // the top lane
  const neverO = b === 3 ? A.p('never3', 0.35) : b > 3 ? 1 : 0
  const fill = [b < 5 ? 0 : b === 5 ? A.p('policybased5', 0.9, 0, lin) : 1, b < 7 ? 0 : b === 7 ? A.p('authorization7', 0.9, 0, lin) : 1, b < 9 ? 0 : b === 9 ? A.p('least9', 0.9, 0, lin) : 1]
  const trO = b < 4 ? 0 : b === 4 ? A.p('three4', 0.4) : 1
  if (!P) {
    els.push(<g key="never" opacity={neverO}><Tag x={40} y={46} text="never trust, always verify" tone="neutral" /></g>)
    els.push(<FeatureTracker key="tr" P={false} n={3} slots={ZT_SLOTS} fill={fill} o={trO} />)
  } else {
    const nl = b === 3 ? win(A, 'never3', null, 2.5) : 0
    els.push(<g key="never" opacity={nl}><Tag x={270} y={46} text="never trust, always verify" anchor="middle" tone="neutral" /></g>)
    const pill = pillO(A, ['policybased5', 'authorization7', 'least9'])
    els.push(<PhoneTrack key="tr" n={3} fill={fill} labels={ZT_SLOTS} none="3 ideas" o={trO * (1 - nl)} />)
    void pill
  }
  return <g data-obj="zero trust">{els}</g>
}

// ====================================================================================================================
// 21 · patel — Dr. Patel, from home (`zt-patel`): CheckGate, then HotelKey
// ====================================================================================================================
function patelGeo(P) {
  return P
    ? { lap: [80, 200], gate: [270, 200], dec: [270, 96], res: { rec: [110, 340], rtr: [270, 340], fs: [430, 340] }, list: [24, 420, 516, 560], tag: [270, 46], vets: [270, 46], least: [270, 610], clock: [270, 46], fixed: [270, 610], sess: [80, 274], vpn: [24, 420, 516, 560], cmp: [270, 46], servers: [[110, 300], [270, 300], [430, 300]] }
    : { lap: [110, 260], gate: [480, 260], dec: [475, 110], res: { rec: [840, 260], rtr: [840, 350], fs: [840, 440] }, list: [548, 66, 920, 214], tag: [480, 340], vets: [480, 380], least: [660, 500], clock: [40, 46], fixed: [600, 210], sess: [110, 350], vpn: [40, 300, 440, 500], cmp: [560, 440], servers: [[300, 300], [480, 300], [660, 300]] }
}
const PATEL_ROWS = [['identity1', ['identity: password + push']], ['device1', ['device: managed ·', 'encrypted · patched']], ['context1', ['context: usual city · work hours']]]
function HotelKey({ A, P }) {
  const b = A.b
  const G = P
    ? { house: [60, 84, 480, 300], hotel: [24, 320, 516, 520], doors: [250, 350, 450], doorY: [372, 452], desk: [80, 470] }
    : { house: [60, 96, 400, 350], hotel: [460, 96, 920, 350], doors: [640, 750, 860], doorY: [196, 300], desk: [520, 290] }
  const els = []
  const hO = b === 6 ? A.p('house6', 0.5) : 1
  const [x0, y0, x1, y1] = G.house
  const cx = (x0 + x1) / 2
  const roofY = y0 + (P ? 50 : 60)
  const doorOpen = b === 6 ? A.p('house6', 0.6, 0.5) : 1
  const roomsLit = b === 6 ? A.p('room6', 0.5) : 1
  const rw = P ? 90 : 80, rh = P ? 44 : 54
  const roomXY = [[cx - rw - 30, roofY + 20], [cx + 30, roofY + 20], [cx - rw - 30, roofY + 20 + rh + 16], [cx + 30, roofY + 20 + rh + 16]]
  els.push(
    <g key="house" opacity={hO} data-obj="house">
      <path d={`M ${x0 + 20} ${roofY} L ${cx} ${y0} L ${x1 - 20} ${roofY} L ${x1 - 20} ${y1} L ${x0 + 20} ${y1} Z`} fill="var(--surface)" stroke={SEC} strokeWidth="3" strokeLinejoin="round" />
      {roomXY.map(([rx, ry], i) => <rect key={i} x={rx} y={ry} width={rw} height={rh} rx="5" fill={roomsLit > 0.001 ? tint(WARN, 30) : 'none'} fillOpacity={roomsLit} stroke={SEC} strokeWidth="2" />)}
      <rect x={cx - 18} y={y1 - (P ? 46 : 56)} width={36 * (1 - 0.7 * doorOpen)} height={P ? 46 : 56} fill="var(--background)" stroke={PRI} strokeWidth="2.4" />
      <g transform={`translate(${cx + 40} ${y1 - 24})`}><circle r="8" fill="none" stroke={PRI} strokeWidth="2.6" /><path d="M 8 0 L 26 0 M 20 0 L 20 6 M 25 0 L 25 6" stroke={PRI} strokeWidth="2.6" fill="none" /></g>
      <Txt x={P ? x0 + 34 : x0 + 26} y={P ? y1 - 12 : y1 + 26} s={19} w={700} anchor="start" fill={SEC}>house key</Txt>
    </g>,
  )
  // the hotel corridor
  const tO = b === 6 ? A.p('hotel6', 0.5) : 1
  const [hx0, hy0, hx1, hy1] = G.hotel
  const [dy0, dy1] = G.doorY
  const [dkx, dky] = G.desk
  const deskPulse = b === 8 ? pk(A, 'once8', 1.2) : 0
  const idO = b === 6 ? A.p('id6', 0.35) : 1
  // the card: desk → door 412
  const cardK = b === 6 ? A.p('only6', 1, 0, easeInOut) : 1
  const d412 = G.doors[2]
  const cardAt = [mix(dkx + 30, d412 - 40, cardK), mix(dky - 10, (dy0 + dy1) / 2, cardK)]
  const open412 = b === 6 ? A.p('only6', 0.5, 0.9) : b === 8 ? 1 - A.p('midstay8', 0.4) : 1
  els.push(
    <g key="hotel" opacity={tO} data-obj="hotel">
      <rect x={hx0} y={hy0} width={hx1 - hx0} height={hy1 - hy0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2.4" />
      <Txt x={hx0 + 18} y={hy0 + 30} s={19} w={800} anchor="start">hotel</Txt>
      {G.doors.map((dx, i) => {
        const refuse = i < 2 ? (b === 6 ? A.p('door6', 0.35, i * 0.3) : b > 6 ? 1 : 0) : 0
        const op = i === 2 ? open412 : 0
        return (
          <g key={dx}>
            <Txt x={dx} y={dy0 - 10} s={19} w={800}>{`${410 + i}`}</Txt>
            <rect x={dx - 26} y={dy0} width={52} height={dy1 - dy0} rx="4" fill="var(--background)" stroke={SEC} strokeWidth="2.2" />
            <rect x={dx - 26} y={dy0} width={52 * (1 - 0.75 * op)} height={dy1 - dy0} rx="4" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
            <circle cx={dx + 16 - 39 * op} cy={(dy0 + dy1) / 2} r="5" fill={i === 2 && op > 0.5 ? OK : SEC} />
            {i === 2 && op > 0.5 && <OkDot x={dx + 30} y={dy0 + 8} r={9} o={op} />}
            <XBadgeS x={dx} y={(dy0 + dy1) / 2} s={0.65} tone="neutral" o={refuse * (b === 8 ? 0.6 : 1)} />
          </g>
        )
      })}
      <g opacity={idO}>
        {deskPulse > 0.001 && <circle cx={dkx} cy={dky} r="30" fill={WARN} opacity={0.35 * deskPulse} />}
        <rect x={dkx - 28} y={dky} width="56" height="22" rx="3" fill="var(--background)" stroke={PRI} strokeWidth="2.2" />
        <Person x={dkx} y={dky - 18} />
        <Txt x={dkx} y={dky + 46} s={19} w={700} fill={SEC}>front desk</Txt>
      </g>
      <g opacity={A.p('only6', 0.3)}><StoryGlyph kind="keycard" x={cardAt[0]} y={cardAt[1]} s={1} c={PRI} /></g>
      <g opacity={b === 6 ? A.p('id6', 0.3) * fo(A, 'only6', 0.3) : 0}><Tag x={dkx + 34} y={dky - 34} text="ID ✓" tone="ok" /></g>
    </g>,
  )
  // b8: the card keeps being checked; access taken away mid-stay; Patel's laptop beside it
  if (b === 8) {
    const lit = A.since('keeps8')
    els.push(<g key="ticks" opacity={A.p('keeps8', 0.3)}>{[0, 1, 2, 3].map(i => <circle key={i} cx={cardAt[0] - 30 + i * 20} cy={cardAt[1] + 30} r="5" fill={Number.isFinite(lit) && lit > i * 0.5 && !(A.on('midstay8') && i === 3) ? OK : 'var(--background)'} stroke={SEC} strokeWidth="1.4" />)}</g>)
    els.push(<g key="ml" opacity={A.p('laptop8', 0.35)}><Laptop x={cardAt[0] - 4} y={cardAt[1] + (P ? 66 : 70)} s={0.6} infected={1} /></g>)
  }
  return <g>{els}</g>
}
function ZtPatel({ A, P }) {
  const Gp = patelGeo(P), b = A.b
  const els = []
  // the CheckGate set (b0–b4); everything fades on b5 «microsegmentation»
  const setO = b <= 4 ? (b === 0 ? mix(0.5, 1, A.p('work0', 0.5)) : 1) : b === 5 ? fo(A, 'microsegmentation5', 0.5) : 0
  if (setO > 0.001) {
    const [lx, ly] = Gp.lap, [gx, gy] = Gp.gate, [dx, dy] = Gp.dec
    const infected = b === 3 ? A.p('antivirus3', 0.3) : b > 3 ? 1 : 0
    const g = []
    g.push(<HomeLaptop key="lap" P={P} x={lx} y={ly} hi={b === 0 ? pk(A, 'patel0', 1.4) : 0} infected={infected} s={P ? 0.8 : 1} />)
    g.push(<g key="pt" opacity={b === 0 ? A.p('patel0', 0.35) : 1}><Tag x={lx} y={ly + (P ? 40 : -48)} text="Dr. Patel" anchor="middle" tone="neutral" /></g>)
    // decision point
    g.push(<g key="dec"><Card x0={dx - 60} y0={dy - 30} x1={dx + 58} y1={dy + 30} obj="decision point" hi={b === 3 ? Math.max(pk(A, 'policy3', 1.2), pk(A, 'decision3', 1.2)) : 0}>
      <g transform={`translate(${dx - 38} ${dy}) scale(0.7)`}><Glyph kind="balance" c={PRI} /></g>
      <Txt x={dx - 16} y={dy - 4} s={19} w={800} anchor="start">decision</Txt>
      <Txt x={dx - 16} y={dy + 19} s={19} w={800} anchor="start">point</Txt>
    </Card></g>)
    if (b === 3) g.push(<g key="decno" opacity={A.p('decision3', 0.35) * fo(A, 'fixed3', 0.4)}><Tag x={P ? dx + 70 : dx - 72} y={dy} text="no" anchor={P ? 'start' : 'end'} tone="neutral" hi={pk(A, 'decision3', 1.2)} /><XBadgeS x={P ? dx + 70 + tagW('no') + 20 : dx - 72 - tagW('no') - 20} y={dy} s={0.9} tone="neutral" /></g>)
    g.push(<line key="dline" x1={gx} y1={dy + 32} x2={gx} y2={gy - 24} stroke={SEC} strokeWidth="2" strokeDasharray="4 4" />)
    // the gate
    const open = b === 2 ? A.p('authorized2', 0.4) : b === 3 ? fo(A, 'ends3', 0.3) : 0
    g.push(<GateMini key="gate" x={gx} y={gy} s={1.5} open={open} check={1} hi={b === 4 ? pk(A, 'difference4', 1.2) : 0} />)
    g.push(<Lt key="gl" x={P ? gx + 46 : gx} y={P ? gy - 30 : gy + 48} s={19} w={700} anchor={P ? 'start' : 'middle'} fill={SEC}>enforcement point</Lt>)
    // resources
    const resDim = b === 2 ? A.p('nothing2', 0.4) : b > 2 ? 1 : 0
    const res = [['rec', 'Records app', 'server'], ['rtr', 'routers', 'router'], ['fs', 'file shares', 'folder']]
    res.forEach(([k, label, kind], i) => {
      const [rx, ry] = Gp.res[k]
      const dim = i === 0 ? 0 : resDim * 0.6 * (b === 4 ? 1 - A.p('network4', 0.4) : 1)
      const hi = i === 0 && b === 0 ? pk(A, 'records0', 1.4) : 0
      g.push(<g key={k} opacity={1 - dim}>
        {hi > 0.001 && <circle cx={rx} cy={ry} r="32" fill={WARN} opacity={0.35 * hi} />}
        {kind === 'folder' ? <g transform={`translate(${rx} ${ry}) scale(0.9)`}><Glyph kind="folder" c={PRI} /></g> : <Dev type={kind} x={rx} y={ry} s={0.6} />}
        <Lt x={rx} y={ry + 40} s={19} w={700}>{label}</Lt>
      </g>)
      if (i > 0) {
        const xo = b === 2 ? A.p(i === 1 ? 'routers2' : 'shares2', 0.35) : b > 2 && b < 4 ? 1 : b === 4 ? fo(A, 'vpn4', 0.4) : 0
        g.push(<GateMini key={`rg${k}`} x={rx - (P ? 0 : 52)} y={ry - (P ? 44 : 0)} s={0.8} o={xo} xo={xo} />)
      }
    })
    // b0 the request stops at the gate; the direct line is refused
    const rec = Gp.res.rec
    if (b === 0) {
      const rp = A.p('enforcement0', 1, 0, easeInOut)
      if (rp > 0.001) { const q = along2([lx + 30, ly], [gx - 52, gy], rp); g.push(<Pkt key="req" x={q[0]} y={q[1]} t="" w={28} c="var(--accent-blue)" s={0.9} />) }
      const dl = A.p('straight0', 0.6)
      const c = P ? [120, 300] : [480, 400]
      g.push(<g key="direct" opacity={dl}><path d={dOf(qcurve([lx + 20, ly + 20], c, [rec[0] - 30, rec[1] + 10], 16))} fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="7 6" /><XBadgeS x={P ? 130 : 480} y={P ? 268 : 330} s={0.7} tone="neutral" o={A.p('straight0', 0.3, 0.4)} /></g>)
    } else if (b <= 3) {
      g.push(<Pkt key="req" x={gx - 52} y={gy} t="" w={28} c="var(--accent-blue)" s={0.9} />)
    }
    // b2: through to Records; the session line; b3 it is cut
    if (b >= 2 && b <= 4) {
      const sp = b === 2 ? A.p('authorized2', 0.8, 0.2, easeInOut) : 1
      const cut = b === 3 ? A.p('ends3', 0.3) : b === 4 ? 1 : 0
      const pts = P ? [[gx + 24, gy], [rec[0] + 30, rec[1] - 30]] : [[gx + 30, gy], [rec[0] - 34, rec[1]]]
      const ztPulse = b === 4 ? pk(A, 'app4', 1.4) : 0
      g.push(<g key="sess" opacity={b === 4 ? A.p('app4', 0.3) : 1}>
        {ztPulse > 0.001 && <path d={dOf(pts)} stroke={WARN} strokeWidth="12" opacity={0.35 * ztPulse} fill="none" />}
        <path d={dOf(partial(pts, sp))} stroke={b === 4 ? PRI : cut > 0.5 ? SEC : OK} strokeWidth="3" fill="none" strokeDasharray={cut > 0.5 && b === 3 ? '8 8' : undefined} />
      </g>)
      if (b === 2) g.push(<g key="recok" opacity={A.p('authorized2', 0.3, 1)}><OkDot x={rec[0] + 24} y={rec[1] - 30} r={10} /></g>)
      if (b === 3) g.push(<XBadgeS key="cutx" x={(pts[0][0] + pts[1][0]) / 2} y={(pts[0][1] + pts[1][1]) / 2} s={0.7} tone="neutral" o={cut} />)
    }
    // the session bar under the laptop (b2–b3)
    if (b === 2 || b === 3) {
      const so = b === 2 ? A.p('authorized2', 0.35, 0.6) : fo(A, 'vpn4', 0.3)
      const [sx, sy] = Gp.sess
      const kp = b === 3 ? pk(A, 'keeps3', 1.2) : 0
      g.push(<g key="sbar" opacity={so}>
        <rect x={sx - 50} y={sy - 6} width="100" height="12" rx="6" fill="var(--surface)" stroke={SEC} strokeWidth="1.6" />
        {[0, 1, 2, 3].map(i => <circle key={i} cx={sx - 36 + i * 24} cy={sy} r={5 + 2 * kp} fill={b === 3 && A.on('ends3') && i === 3 ? 'var(--background)' : OK} stroke={SEC} strokeWidth="1.4" />)}
      </g>)
    }
    // the check list (b1–b3)
    const listO = b === 1 ? A.p('identity1', 0.3) : b === 2 || b === 3 ? 1 : b === 4 ? fo(A, 'vpn4', 0.4) : 0
    if (listO > 0.001) {
      const [cx0, cy0, cx1, cy1] = Gp.list
      const rowY = P ? [452, 486, 508, 542] : [96, 132, 154, 190]
      const red = b === 3 ? A.p('antivirus3', 0.3) : b > 3 ? 1 : 0
      const sweep = b === 3 ? A.since('policy3') : -1
      g.push(<Card key="list" x0={cx0} y0={cy0} x1={cx1} y1={cy1} o={listO} obj="check list">
        {Number.isFinite(sweep) && sweep >= 0 && sweep < 1.2 && <rect x={cx0 + 6} y={mix(cy0 + 6, cy1 - 26, sweep / 1.2)} width={cx1 - cx0 - 12} height="20" rx="6" fill={WARN} opacity="0.3" />}
        {PATEL_ROWS.map(([k, lines], i) => {
          const tpk = b === 1 ? A.p(k, 0.9, 0, lin) : 1
          const all = lines.join(' ')
          const n = Math.round(all.length * tpk)
          const ys = i === 0 ? [rowY[0]] : i === 1 ? [rowY[1], rowY[2]] : [rowY[3]]
          let left = n
          return (
            <g key={k} opacity={b === 1 ? A.p(k, 0.2) : 1}>
              {lines.map((l, j) => { const sh = l.slice(0, Math.max(0, left)); left -= l.length + 1; return <Txt key={j} x={cx0 + 20} y={ys[j]} s={19} w={700} anchor="start" fill={i === 1 && red > 0.5 ? FAULT_TEXT : PRI}>{sh}</Txt> })}
              {i !== 1 && <OkDot x={cx1 - 22} y={ys[0] - 6} r={9} o={b === 1 ? A.p(k, 0.3, 1) : 1} />}
              {i === 1 && red < 0.5 && ['managed', 'encrypted1', 'patched1'].map((mk, m) => <OkDot key={mk} x={cx1 - 70 + m * 24} y={ys[1] - 6} r={8} o={b === 1 ? A.p(mk, 0.3) : 1} />)}
              {i === 1 && red >= 0.5 && <XBadgeS x={cx1 - 26} y={ys[1] - 6} s={0.6} o={red} />}
            </g>
          )
        })}
      </Card>)
      // the bracket over all three + the tag
      const brO = b === 1 ? A.p('all1', 0.4) : b <= 3 ? 1 : 0
      const tagO = (b === 1 ? A.p('policybased1', 0.35) : b === 2 || b === 3 ? 1 : b === 4 ? fo(A, 'vpn4', 0.3) : 0)
      if (!P) {
        g.push(<g key="br" opacity={brO * listO}><path d={`M ${cx0 - 4} ${cy0 + 12} L ${cx0 - 14} ${cy0 + 12} L ${cx0 - 14} ${cy1 - 12} L ${cx0 - 4} ${cy1 - 12}`} fill="none" stroke={PRI} strokeWidth="2.6" /></g>)
        g.push(<g key="pba" opacity={tagO}><line x1={cx0 - 14} y1={cy1 - 12} x2={cx0 - 14} y2={Gp.tag[1] - 16} stroke={PRI} strokeWidth="1.6" /><Tag x={Gp.tag[0]} y={Gp.tag[1]} text="policy-based authentication" anchor="middle" tone="neutral" /></g>)
      } else {
        g.push(<g key="br" opacity={brO * listO}><path d={`M ${cx0 + 10} ${cy0 + 12} L ${cx0 + 4} ${cy0 + 12} L ${cx0 + 4} ${cy1 - 12} L ${cx0 + 10} ${cy1 - 12}`} fill="none" stroke={PRI} strokeWidth="2.6" /></g>)
        g.push(<g key="pba" opacity={b === 1 ? win(A, 'policybased1', null, 2.5) : 0}><Tag x={270} y={46} text="policy-based authentication" anchor="middle" tone="neutral" /></g>)
      }
    }
    // the push prompt (b1)
    if (b === 1) {
      const pAt = P ? [lx + 56, ly - 40] : [lx + 70, ly - 50]
      g.push(<g key="push" opacity={A.p('identity1', 0.35) * fo(A, 'device1', 0.4, 1)}><g transform={`translate(${pAt[0]} ${pAt[1]}) scale(0.7)`}><Glyph kind="tablet" c={PRI} /></g><Tag x={pAt[0] + 16} y={pAt[1]} text="push ✓" tone="ok" /></g>)
    }
    // b2 chips
    if (b === 2 || b === 3 || b === 4) {
      const vO = b === 2 ? A.p('vets2', 0.35) * (P ? fo(A, 'vets2', 0.35, 2.5) : 1) : !P && b === 3 ? 1 : !P && b === 4 ? fo(A, 'vpn4', 0.3) : 0
      g.push(<g key="vets" opacity={vO}><Tag x={Gp.vets[0]} y={Gp.vets[1]} text="vets → Records app" anchor="middle" tone="neutral" /></g>)
      const lO = b === 2 ? A.p('least2', 0.35) : b === 3 ? 1 : b === 4 ? fo(A, 'vpn4', 0.3) : 0
      g.push(<g key="least" opacity={lO * (P && b === 3 ? fo(A, 'fixed3', 0.3) : 1)}><Tag x={Gp.least[0]} y={Gp.least[1]} text="least privilege" anchor="middle" tone="neutral" />{b === 2 && burst(A, 'least2', Gp.least[0], Gp.least[1], 20)}</g>)
    }
    // b3: +1 hour, until fixed
    if (b === 3 || b === 4) {
      const cO = b === 3 ? A.p('hour3', 0.35) * (P ? fo(A, 'hour3', 0.3, 2.5) : 1) : fo(A, 'vpn4', 0.3)
      g.push(<g key="clk" opacity={cO}><Tag x={Gp.clock[0]} y={Gp.clock[1]} text="+1 hour" anchor={P ? 'middle' : 'start'} tone="neutral" glyph={<StoryGlyph kind="stopwatch" c={PRI} />} /></g>)
      const fO = b === 3 ? A.p('fixed3', 0.35) : fo(A, 'vpn4', 0.3)
      g.push(<g key="fixed" opacity={fO}><Tag x={Gp.fixed[0]} y={Gp.fixed[1]} text="until fixed" anchor="middle" tone="neutral" /></g>)
    }
    // b4: the VPN panel on the left
    if (b === 4) {
      const vO = A.p('vpn4', 0.4)
      const [vx0, vy0, vx1, vy1] = Gp.vpn
      const box = P ? [200, 440, 500, 548] : [180, 330, 430, 480]
      const ml = P ? [70, 494] : [90, 405]
      const minis = P ? [[260, 494], [340, 494], [420, 494]] : [[240, 405], [305, 405], [370, 405]]
      const netK = A.p('network4', 0.4)
      els.push(<g key="vpn" opacity={vO * setO}><Card x0={vx0} y0={vy0} x1={vx1} y1={vy1} title={P ? '' : 'traditional VPN'} ts={19} hi={pk(A, 'difference4', 1.2)} obj="vpn panel">
        <Laptop x={ml[0]} y={ml[1]} s={0.6} />
        <Tube pts={[[ml[0] + 20, ml[1]], [box[0], ml[1]]]} p={A.p('vpn4', 0.8, 0.3)} w={14} />
        <rect x={box[0]} y={box[1]} width={box[2] - box[0]} height={box[3] - box[1]} rx="10" fill={netK > 0.5 ? tint(PRI, 8) : 'none'} stroke={SEC} strokeWidth="2" strokeDasharray="7 6" />
        <Txt x={(box[0] + box[2]) / 2} y={box[1] + 24} s={19} w={700} fill={SEC}>clinic network</Txt>
        {minis.map(([mx, my], i) => <g key={i} opacity={netK}>{i === 2 ? <g transform={`translate(${mx} ${my + 10}) scale(0.6)`}><Glyph kind="folder" c={PRI} /></g> : <Dev type={i === 0 ? 'server' : 'router'} x={mx} y={my + 10} s={0.4} />}</g>)}
        {minis.map(([mx, my], i) => <line key={`l${i}`} x1={ml[0] + 20} y1={ml[1] - 4} x2={mix(ml[0] + 20, mx, A.p('anything4', 0.5, i * 0.15))} y2={mix(ml[1] - 4, my, A.p('anything4', 0.5, i * 0.15))} stroke={PRI} strokeWidth="1.4" opacity={A.p('anything4', 0.2)} />)}
        <Txt x={box[0] + 10} y={box[3] + (P ? 0 : 16)} s={19} w={600} anchor="start" fill={SEC} o={P ? 0 : A.p('long4', 0.35)}>while the VPN is up</Txt>
      </Card></g>)
      if (P) els.push(<g key="vpnlong" opacity={A.p('long4', 0.35) * vO}><Tag x={36} y={590} text="while the VPN is up" tone="neutral" /></g>)
      const c1 = A.p('access4', 0.35) * (P ? fo(A, 'ztna4', 0.3) : 1)
      els.push(<g key="cmp1" opacity={c1}><Tag x={Gp.cmp[0]} y={Gp.cmp[1]} text="VPN: the network" anchor="middle" tone="neutral" /></g>)
      els.push(<g key="cmp2" opacity={A.p('ztna4', 0.35)}><Tag x={Gp.cmp[0]} y={P ? Gp.cmp[1] : Gp.cmp[1] + 38} text="≠ ZTNA: one app" anchor="middle" tone="warn" p={tp(A, 'ztna4', '≠ ZTNA: one app')} /></g>)
    }
    els.push(<g key="set" opacity={setO}>{g}</g>)
  }
  // b5: microsegmentation
  if (b === 5 || b === 6) {
    const mO = b === 5 ? A.p('microsegmentation5', 0.5, 0.3) : fo(A, 'house6', 0.4)
    const sv = Gp.servers
    const red = b === 5 ? A.p('compromised5', 0.4) : 1
    els.push(<g key="mseg" opacity={mO}>
      <rect x={sv[0][0] - (P ? 70 : 80)} y={sv[0][1] - 80} width={sv[2][0] - sv[0][0] + (P ? 140 : 160)} height="170" rx="16" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="8 6" opacity={0.8} />
      {b === 5 && glowR(sv[0][0] - (P ? 70 : 80), sv[0][1] - 80, sv[2][0] - sv[0][0] + (P ? 140 : 160), 170, pk(A, 'subnet5', 1.4), 16)}
      <Lt x={sv[0][0] - (P ? 60 : 70)} y={sv[0][1] - 92} s={19} w={700} anchor="start" fill={SEC} o={b === 5 ? A.p('subnet5', 0.3) : 1}>same subnet</Lt>
      {sv.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - (P ? 44 : 52)} y={y - 56} width={P ? 88 : 104} height="112" rx="12" fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="5 5" />
          <Dev type="server" x={x} y={y} s={0.8} dead={0} hi={i === 1 && red > 0.001 ? 0 : 0} />
          {i === 1 && red > 0.001 && <circle cx={x + 14} cy={y - 24} r="7" fill={FAULT} stroke="var(--background)" strokeWidth="2" opacity={red} />}
          <GateMini x={x + (i === 0 ? (P ? 44 : 52) : i === 2 ? -(P ? 44 : 52) : 0)} y={i === 1 ? y - 56 : y} s={0.8} o={(b === 5 ? A.p('rules5', 0.3, i * 0.15) : 1) * (i === 1 ? 0 : 1)} />
        </g>
      ))}
      {[0, 2].map(j => {
        const t = sv[j], f = sv[1]
        const ap = b === 5 ? A.p('neighbors5', 0.6, j * 0.1) : 1
        const tx = t[0] + (j === 0 ? (P ? 44 : 52) : -(P ? 44 : 52))
        return <g key={`na${j}`}><Arrow x1={f[0] + (j === 0 ? -28 : 28)} y1={f[1]} x2={mix(f[0], tx, 1) + (j === 0 ? 12 : -12)} y2={t[1]} p={ap} c={FAULT} w={2.4} dash="6 5" /><XBadgeS x={tx} y={t[1] - 26} s={0.6} tone="neutral" o={b === 5 ? A.p('neighbors5', 0.3, 0.6) : 1} /></g>
      })}
    </g>)
  }
  // b6–b8: the hotel key
  if (b >= 6) els.push(<HotelKey key="hk" A={A} P={P} />)
  // b7: mapping chips
  if (b >= 7) {
    const chips = [['id7', 'front desk = policy-based authentication'], ['twelve7', 'room 412 = authorization'], ['checkout7', 'only until checkout = least privilege'], ['lock7', 'each lock = enforcement point'], ['system7', 'key system = decision point']]
    if (!P) {
      const pos = [[40, 402], [40, 440], [40, 478], [500, 402], [500, 440]]
      chips.forEach(([k, t], i) => els.push(<Txt key={k} x={pos[i][0]} y={pos[i][1]} s={19} w={700} anchor="start" o={A.p(k, 0.3)}>{typ(t, b === 7 ? tp(A, k, t) : 1)}</Txt>))
    } else {
      const on = chips.filter(([k]) => A.on(k)).slice(-3)
      on.forEach(([k, t], i) => els.push(<Txt key={k} x={40} y={566 + i * 30} s={19} w={700} anchor="start" o={A.p(k, 0.3)}>{typ(t, b === 7 ? tp(A, k, t) : 1)}</Txt>))
    }
    const cO = b === 7 ? A.p('castle7', 0.35) : fo(A, 'breaks8', 0.3)
    els.push(<g key="castle" opacity={cO * (P && b === 7 ? 1 : 1)}><Tag x={P ? 270 : 230} y={P ? 46 : 60} text="house key = castle and moat" anchor="middle" tone="neutral" /></g>)
    if (b === 8) els.push(<g key="neq" opacity={A.p('breaks8', 0.35)}><Tag x={P ? 270 : 230} y={P ? 46 : 60} text="≠ checks once vs keeps checking" anchor="middle" tone="warn" /></g>)
  }
  return <g data-obj="patel">{els}</g>
}

// ====================================================================================================================
// 22 · sase — SASE and SSE (`sase-pops`)
// ====================================================================================================================
// HQ's old security stack: a small chip with three glyphs (firewall, web filter = eye, VPN = lock)
function StackChip({ x, y, o = 1, hi = 0, pulse = [0, 0, 0] }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="security stack">
      {glowR(x - 54, y - 20, 108, 40, hi, 12)}
      <rect x={x - 54} y={y - 20} width="108" height="40" rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      {[['fw', -32], ['eye', 0], ['lock', 32]].map(([k, dx], i) => (
        <g key={k} transform={`translate(${x + dx} ${y}) scale(${0.5 * (1 + 0.3 * pulse[i])})`}>
          {k === 'fw' ? <g transform="scale(0.8)"><KIT.Firewall x={0} y={0} /></g> : <Glyph kind={k} c={PRI} />}
        </g>
      ))}
    </g>
  )
}
const SSE_ROWS = [
  { k: 'gateway4', ab: 'SWG', full: 'secure web gateway', aid: 'the web', aidK: 'web8', pk: 'gw8' },
  { k: 'broker5', ab: 'CASB', full: 'cloud access security broker', pfull: 'cloud access broker', aid: 'cloud apps', aidK: 'cloud8', pk: 'br8' },
  { k: 'network6', ab: 'ZTNA', full: 'zero trust network access', aid: 'your private apps', aidK: 'private8', pk: 'zero8' },
  { k: 'fw7', ab: 'FWaaS', full: 'firewall as a service', aid: 'everything else', aidK: 'everything8', pk: 'fw8' },
]
function SseStack({ A, P, o = 1 }) {
  if (o <= 0.001) return null
  const b = A.b
  const [x0, y0, x1, y1] = P ? [24, 96, 516, 316] : [560, 96, 920, 360]
  const head = P ? 40 : 46
  const sh = (y1 - y0 - head - 8) / 4
  return (
    <g opacity={o} data-obj="sse stack">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
      <Txt x={x0 + 18} y={y0 + (P ? 28 : 32)} s={P ? 19 : 20} w={900} anchor="start">SSE · Security Service Edge</Txt>
      {SSE_ROWS.map((r, i) => {
        const y = y0 + head + i * sh
        const f = b < 4 ? 0 : A.p(r.k, 0.8, 0, lin)
        // CASB: the full name types on «broker», the abbreviation on «CASB»
        const fAb = r.ab === 'CASB' ? (b < 5 ? 0 : A.p('casb5', 0.5, 0, lin)) : f * 3
        const fourP = b === 4 ? pk(A, 'four4', 1, i * 0.15) : 0
        const pul = b === 8 ? pk(A, r.pk, 0.9) : 0
        const aidO = b === 8 ? A.p(r.aidK, 0.4) : 0
        const full = P ? (r.pfull || r.full) : r.full
        return (
          <g key={r.ab}>
            {glowR(x0 + 10, y + 2, x1 - x0 - 20, sh - 4, Math.max(fourP, pul), 8)}
            <rect x={x0 + 10} y={y + 2} width={x1 - x0 - 20} height={sh - 4} rx="8" fill="none" stroke={f > 0.001 ? PRI : SEC} strokeWidth="1.6" strokeDasharray={f > 0.001 ? undefined : '6 5'} opacity={f > 0.001 ? 0.6 : 1} />
            {P
              ? <><Txt x={x0 + 24} y={y + sh / 2 + 4} s={19} w={800} anchor="start">{aidO > 0.5 ? `${r.ab} · ${typ(r.aid, A.p(r.aidK, 0.6, 0.2, lin))}` : r.ab === 'CASB' ? typ('CASB · ', fAb) : typ(`${r.ab} · ${full}`, f)}</Txt>
              {P && r.ab === 'CASB' && aidO <= 0.5 && <Txt x={x0 + 26 + textW('CASB · ', 19)} y={y + sh / 2 + 4} s={19} w={800} anchor="start">{typ(full, f)}</Txt>}</>
              : <>
                <Txt x={x0 + 24} y={y + 22} s={20} w={900} anchor="start">{typ(r.ab, fAb)}</Txt>
                <Txt x={x0 + 24} y={y + 43} s={19} w={600} anchor="start" fill={SEC}>{typ(full, (f - 0.2) / 0.8)}</Txt>
                <Txt x={x1 - 22} y={y + 22} s={19} w={700} anchor="end" o={aidO}>{typ(r.aid, A.p(r.aidK, 0.6, 0, lin))}</Txt>
              </>}
          </g>
        )
      })}
    </g>
  )
}
function SasePops({ A, P }) {
  const G = clinicGeo(P, 'wan'), b = A.b
  const els = []
  const sse = b === 3 ? A.p('sse3', 0.5) : b > 3 ? 1 : 0
  const mapO = (b === 0 ? 0.5 : b === 1 ? mix(0.5, 1, A.p('sase1', 0.5)) : 1) * (1 - 0.85 * sse)
  const farm = P ? [470, 150] : [880, 460]
  const farmO = b === 0 ? A.p('farm0', 0.4) : 1
  const popsO = b === 1 ? A.p('points1', 0.35) : b > 1 ? 1 : 0
  const popPulse = b === 1 ? pk(A, 'cities1', 1.2) : 0
  const shieldAll = b === 2 ? A.p('sec2', 0.4) : b > 2 ? 1 : 0
  const ruleS = b === 1 ? A.p('policy1', 0.4) : b > 1 ? 1 : 0
  const pops = popsO > 0.001 ? {
    N: { o: popsO * (b === 1 ? A.p('points1', 0.3, 0) : 1), hi: popPulse + (b === 2 ? pk(A, 'sec2', 1.2) : 0), rule: shieldAll },
    H: { o: popsO * (b === 1 ? A.p('points1', 0.3, 0.2) : 1), hi: popPulse + (b === 2 ? pk(A, 'sec2', 1.2) : 0), rule: shieldAll },
    S: { o: popsO * (b === 1 ? A.p('points1', 0.3, 0.4) : 1), hi: popPulse + (b === 1 ? pk(A, 'nearest1', 1.4, 0.6) : 0) + (b === 2 ? pk(A, 'sec2', 1.2) : 0), rule: Math.max(ruleS, shieldAll) },
  } : {}
  const edgeHi = (b === 1 ? pk(A, 'users2', 1.2) : 0) + (b === 2 ? pk(A, 'sdwan2', 1.2) : 0) + (b === 3 ? pk(A, 'likes3', 1.4) : 0)
  const siteHi = b === 1 ? pk(A, 'wherever1', 1.2) : 0
  const paths = []
  if (b === 0) {
    const hp = A.p('back0', 1.6, 0, easeInOut)
    paths.push({ pts: [farm, G.sites.HQ, G.hqCorner, rimOf(G.cloud, G.cloudS, G.hqCorner)], p: hp, tone: 'warn', trace: A.p('back0', 0.4) })
  }
  if (b === 1) {
    const p1 = A.p('nearest1', 1, 0, easeInOut) * 0.5 + A.p('on1', 0.8, 0, easeInOut) * 0.5
    paths.push({ pts: [farm, popBeside(G, 'S'), rimOf(G.cloud, G.cloudS, popBeside(G, 'S'))], p: p1, tone: 'ok', trace: A.p('nearest1', 0.5) })
  }
  els.push(
    <g key="map" opacity={mapO}>
      <ClinicWan P={P} t={A.t} reduced={A.reduced} edges={{ HQ: { o: 1, hi: edgeHi }, North: { o: 1, hi: edgeHi }, South: { o: 1, hi: edgeHi } }}
        sites={{ HQ: { hi: siteHi }, North: { hi: siteHi }, South: { hi: siteHi } }} cloudHi={b === 0 ? pk(A, 'cloud0', 1.2) : 0}
        links={{ 'HQ-net': { kind: 'bb', label: '' }, 'North-net': { kind: 'bb', label: '' }, 'South-net': { kind: 'bb', label: '' } }} pops={pops} paths={paths} />
    </g>,
  )
  // the "apps" chip on the cloud
  els.push(<g key="apps" opacity={mapO}><Lt x={G.cloud[0]} y={G.cloud[1] - 2} s={19} w={800}>apps</Lt></g>)
  // the farm: a house + laptop on 5G
  const lapShift = b === 0 ? 14 * A.p('follow0', 0.8, 0, easeInOut) : 0
  els.push(
    <g key="farm" opacity={farmO * mapO / Math.max(0.001, mapO) * (1 - 0.85 * sse)}>
      <StoryGlyph kind="house" x={farm[0] - (P ? 22 : 40)} y={farm[1]} s={1.3} c={SEC} />
      <Laptop x={farm[0] + 8 + lapShift} y={farm[1] + 4} s={0.7} hi={(b === 1 ? pk(A, 'wherever1', 1.2) + pk(A, 'users2', 1.2) : 0)} />
      <Lt x={P ? 430 : 846} y={P ? 108 : 424} s={19} w={700} anchor={P ? 'start' : 'start'}>farm</Lt>
      <g opacity={b === 0 ? A.p('5g0', 0.4) : 1}><g transform={`translate(${farm[0] + (P ? 0 : -60)} ${farm[1] + (P ? 54 : -4)}) scale(0.6)`}><Glyph kind="tower" c={SEC} /></g></g>
    </g>,
  )
  // HQ's security stack
  const stO = b === 0 ? 1 : b === 1 ? fo(A, 'security1', 0.6) : 0
  const lift = b === 1 ? 30 * A.p('security1', 0.6, 0, easeInOut) : 0
  els.push(<g key="stack" opacity={mapO}><StackChip x={G.fw[0] + (P ? -4 : 30)} y={G.fw[1] - lift} o={stO} hi={b === 0 ? pk(A, 'place0', 1.2) : 0} pulse={b === 0 ? [pk(A, 'firewall0', 0.8), pk(A, 'filter0', 0.8), pk(A, 'vpn0', 0.8)] : [0, 0, 0]} /></g>)
  if (b === 0) els.push(<g key="delay" opacity={A.p('delay0', 0.35)}><Tag x={P ? 270 : 640} y={P ? 610 : 214} text="+ delay" anchor="middle" tone="warn" /></g>)
  // the tag
  const tagO = b === 1 ? A.p('sase1', 0.35) * (P ? fo(A, 'sase1', 0.3, 2.5) : 1) : !P && b > 1 && b < 3 ? 1 : !P && b === 3 ? fo(A, 'sse3', 0.3) : 0
  els.push(<g key="tag" opacity={tagO}><Tag x={P ? 270 : 40} y={46} text="SASE (sassy)" anchor={P ? 'middle' : 'start'} tone="neutral" /></g>)
  // b2 the equation + the two names
  if (b >= 2) {
    const eqO = b === 2 ? A.p('halves2', 0.35) : 1
    const [ex, ey] = P ? [270, 600] : [480, 482]
    const f1 = b === 2 ? A.p('sdwan2', 0.5, 0, lin) : 1
    const f2 = b === 2 ? A.p('sec2', 0.5, 0, lin) : 1
    const rew = b === 3 ? A.p('equals3', 0.5) : b > 3 ? 1 : 0
    const t1 = f1 > 0.001 ? typ('SD-WAN', f1) : '___'
    const t2 = rew > 0.5 ? 'SSE' : f2 > 0.001 ? typ('security', f2) : '___'
    // the names' panel: phone = one opaque card with the equation at the bottom; desktop = a panel in the empty top right
    // (between the edge devices it looked wedged), the equation stays alone at the bottom
    const nbO = b === 2 ? A.p('svc', 0.3) : b === 3 ? fo(A, 'sse3', 0.4) : 0
    if (P) els.push(<g key="eqbg" opacity={eqO * nbO}><rect x={24} y={506} width={492} height={128} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" /></g>)
    else els.push(<g key="eqbg" opacity={nbO}><rect x={560} y={64} width={360} height={118} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" /></g>)
    els.push(<g key="eq" opacity={eqO}><Card x0={ex - 180} y0={ey - 27} x1={ex + 180} y1={ey + 27} hi={b === 3 ? pk(A, 'equals3', 1.2) : 0} obj="equation"><Txt x={ex} y={ey + 8} s={22} w={900}>{`SASE = ${t1} + ${t2}`}</Txt></Card></g>)
    const nO = b === 2 ? 1 : b === 3 ? fo(A, 'sse3', 0.4) : 0
    const l1 = 'Secure Access Service Edge', l2 = 'objective: Secure Access Secure Edge'
    const [n1y, n2y] = P ? [530, 556] : [96, 160]
    const okO = b === 2 ? A.p('both2', 0.3) : 1
    if (nO > 0.001) {
      // ✓ BEFORE each line (a ✓ after it landed on "Edge"); line 2 in three pieces with exact anchors, so the amber ring sits on the second "Secure" whatever the font's real width
      // (measured: Lt at 19/700 renders within ~5% of textW). The line fades in on «spells» instead of typing.
      void l2
      const K = 1.0, wPre = textW('objective: Secure Access', 19) * K, wS = textW('Secure', 19) * K, wE = textW('Edge', 19) * K
      // desktop: "objective:" on its own line (the panel is 360 wide), so line 2's left edge = "Secure Access"
      const wObj = P ? wPre : textW('Secure Access', 19) * K
      const X = P ? ex - (wPre + 10 + wS + 10 + wE) / 2 + wPre + 10 : 600 + wObj
      const sMid = X + 10 + wS / 2
      const s1 = X - wObj // both lines share one left edge and one ✓ column
      els.push(<g key="n1" opacity={nO * A.p('svc', 0.3)}><Lt x={s1} y={n1y} s={19} w={700} anchor="start">{typ(l1, b === 2 ? tp(A, 'svc', l1) : 1)}</Lt><OkDot x={s1 - 16} y={n1y - 6} r={9} o={okO} /></g>)
      els.push(<g key="n2" opacity={nO * (b === 2 ? A.p('spells2', 0.6) : 1)}>
        <rect x={sMid - wS / 2 - 5} y={n2y - 18} width={wS + 10} height="25" rx="5" fill="none" stroke={WARN} strokeWidth="2.4" opacity={A.p('spells2', 0.3, 1.2)} />
        {!P && <Lt x={s1} y={n2y - 32} s={19} w={700} anchor="start" fill={SEC}>objective:</Lt>}
        <Lt x={X} y={n2y} s={19} w={700} anchor="end">{P ? 'objective: Secure Access' : 'Secure Access'}</Lt>
        <Lt x={sMid} y={n2y} s={19} w={700} anchor="middle">Secure</Lt>
        <Lt x={X + 10 + wS + 10} y={n2y} s={19} w={700} anchor="start">Edge</Lt>
        <OkDot x={s1 - 16} y={n2y - 6} r={9} o={okO} />
      </g>)
    }
  }
  // b3+: the SSE box
  if (b >= 3) {
    els.push(<SseStack key="sse" A={A} P={P} o={sse} />)
    const [bx0, by0, bx1, by1] = P ? [24, 96, 516, 316] : [560, 96, 920, 360]
    const noO = b === 3 ? A.p('without3', 0.35) * fo(A, 'provider3', 0.3, 1.5) : 0
    els.push(<g key="nosdwan" opacity={noO}><Tag x={P ? 270 : 380} y={P ? 350 : 210} text="SD-WAN" anchor="middle" tone="neutral" /><XBadgeS x={(P ? 270 : 380) + tagW('SD-WAN') / 2 + 18} y={(P ? 350 : 210) - 16} s={0.6} tone="neutral" /></g>)
    const pvO = b === 3 ? A.p('provider3', 0.35) : 1
    els.push(<g key="prov" opacity={pvO * sse}><Tag x={bx1 - 12} y={by0 - 8} text="another provider" anchor="end" tone="neutral" /></g>)
    void by1; void bx0
    if (b === 3) els.push(<g key="keeps" opacity={win(A, 'likes3', 'provider3') * 1}><Tag x={P ? 270 : 300} y={P ? 420 : 430} text="keeps its SD-WAN" anchor="middle" tone="ok" /></g>)
  }
  // b4–b7 the small demos beside the box
  const [cx, cy] = P ? [270, 440] : [290, 250]
  if (b === 4) {
    const page = (x, y, o2, blank) => <g opacity={o2}><rect x={x - 30} y={y - 24} width="60" height="48" rx="5" fill="var(--surface)" stroke={PRI} strokeWidth="2" /><rect x={x - 30} y={y - 24} width="60" height="10" rx="4" fill={SEC} opacity="0.5" />{!blank && [0, 1].map(i => <rect key={i} x={x - 22} y={y - 6 + i * 10} width={36 - i * 10} height="5" rx="2" fill={SEC} opacity="0.5" />)}</g>
    els.push(<g key="d1" opacity={A.p('blocks4', 0.3)}>{page(cx - 100, cy - 50, 1)}<XBadgeS x={cx - 72} y={cy - 74} s={0.65} tone="neutral" o={A.p('blocks4', 0.3, 0.4)} /><Lt x={cx - 100} y={cy - 2} s={19} w={700} fill={SEC}>bad site</Lt></g>)
    const dl = A.p('scans4', 1, 0, easeInOut)
    els.push(<g key="d2" opacity={A.p('scans4', 0.3)}>
      <line x1={cx + 40} y1={cy - 50} x2={cx + 140} y2={cy - 50} stroke={WARN} strokeWidth="2.4" strokeDasharray="6 4" />
      <Arrow x1={cx + 90} y1={cy - 100} x2={cx + 90} y2={cy} p={dl} />
      <FileIcon x={cx + 90} y={mix(cy - 100, cy - 8, dl)} s={0.8} />
      <OkDot x={cx + 120} y={cy - 6} r={9} o={A.p('scans4', 0.3, 1)} />
      <Lt x={cx + 90} y={cy + 30} s={19} w={700} fill={SEC}>download</Lt>
    </g>)
    const lk = A.p('phishing4', 1, 0, easeInOut)
    els.push(<g key="d3" opacity={A.p('phishing4', 0.3)}>
      <StoryGlyph kind="envelope" x={cx - 140} y={cy + 90} s={1} c={PRI} />
      <Tag x={mix(cx - 118, cx - 70, lk)} y={cy + 90} text="link" tone="neutral" />
      <XBadgeS x={cx - 10} y={cy + 72} s={0.6} tone="neutral" o={A.p('phishing4', 0.3, 0.9)} />
      {page(cx + 60, cy + 90, A.p('loads4', 0.3) + A.p('phishing4', 0.3, 0.6), true)}
    </g>)
  }
  if (b === 5) {
    const up = A.p('uploading5', 1.2, 0, easeInOut)
    els.push(<g key="c1" opacity={A.p('controls5', 0.35)}><circle cx={cx + 100} cy={cy - 50} r="40" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="6 5" /><Dev type="cloud" x={cx + 100} y={cy - 48} s={0.55} /><Lt x={cx + 100} y={cy + 10} s={19} w={700} fill={SEC}>cloud app</Lt></g>)
    els.push(<g key="c2" opacity={A.p('data5', 0.35)}>
      <FileIcon x={mix(cx - 130, cx - 10, up)} y={cy + 80} s={1} c={PRI} />
      <Txt x={cx - 150} y={cy + 122} s={19} w={700} anchor="start">patient records</Txt>
      <Arrow x1={cx - 110} y1={cy + 80} x2={cx + 40} y2={cy + 80} p={A.p('data5', 0.6)} />
      <XBadgeS x={cx + 10} y={cy + 56} s={0.65} tone="neutral" o={A.p('blocked5', 0.3)} />
    </g>)
    els.push(<g key="c3" opacity={A.p('uploading5', 0.35)}><Tag x={cx + 60} y={cy + 80} text="personal account" tone="neutral" /></g>)
  }
  if (b === 6) {
    els.push(<g key="z1" opacity={A.p('specific6', 0.35)}><Tag x={cx + 90} y={cy - 60} text="Records app" anchor="middle" tone="ok" /></g>)
    ;['routers', 'file shares'].forEach((t, i) => els.push(<g key={`zo${i}`} opacity={A.p('specific6', 0.3, 0.3)}><Tag x={cx + 90} y={cy - 10 + i * 46} text={t} anchor="middle" tone="soft" /><XBadgeS x={cx + 90 + tagW(t) / 2 + 10} y={cy - 24 + i * 46} s={0.55} tone="neutral" o={A.p('else6', 0.3, i * 0.2)} /></g>))
    els.push(<g key="z2" opacity={A.p('identity6', 0.35)}>{['identity', 'device', 'context'].map((t, i) => <g key={t}><Txt x={cx - 190} y={cy - 54 + i * 26} s={19} w={700} anchor="start">{t}</Txt><OkDot x={cx - 90} y={cy - 60 + i * 26} r={8} o={A.p('identity6', 0.3, 0.3 + i * 0.3)} /></g>)}</g>)
    els.push(<g key="z3" opacity={A.p('vpn6', 0.35)}><Tag x={cx - 150} y={cy + 50} text="VPN" anchor="middle" tone="soft" /><XBadgeS x={cx - 112} y={cy + 36} s={0.55} tone="neutral" /></g>)
    const hp = A.p('home6', 1, 0, easeInOut)
    const hl = [cx - 170, cy + 110]
    els.push(<g key="z4" opacity={A.p('home6', 0.35)}><StoryGlyph kind="house" x={hl[0] - 30} y={hl[1]} s={1.2} c={SEC} /><Laptop x={hl[0]} y={hl[1] + 4} s={0.6} /><path d={dOf(partial([[hl[0] + 20, hl[1]], [cx + 30, cy - 50]], hp))} stroke={OK} strokeWidth="2.4" fill="none" /><OkDot x={cx + 30} y={cy - 74} r={9} o={A.p('home6', 0.3, 1)} /></g>)
  }
  if (b === 7) {
    const pc = [cx, cy - 20]
    els.push(<g key="f1" opacity={A.p('pops7', 0.35)}><Dev type="cloud" x={pc[0]} y={pc[1]} s={0.9} /><g transform={`translate(${pc[0]} ${pc[1] - 6}) scale(0.5)`}><KIT.Firewall x={0} y={0} /></g><Lt x={pc[0]} y={pc[1] + 44} s={19} w={700} fill={SEC}>PoP</Lt></g>)
    els.push(<g key="f0" opacity={A.p('prov7', 0.35)}><Tag x={pc[0]} y={pc[1] - 60} text="run by the provider" anchor="middle" tone="neutral" /></g>)
    const se = G.edges.South
    const pp = A.p('branchs7', 1.2, 0, easeInOut)
    const route = [[se[0], se[1] - 20], [pc[0] + 50, pc[1]]]
    if (pp > 0.001) { const q = at(route, pp); els.push(<Pkt key="f2" x={q[0]} y={q[1]} t="non-web" c="var(--accent-blue)" s={P ? 1 : 0.9} />) }
    els.push(<g key="f3" opacity={A.p('branchs7', 0.3, 1.2)}><OkDot x={pc[0] + 40} y={pc[1] - 30} r={10} /></g>)
    const fb = P ? [460, 520] : [800, 440]
    els.push(<g key="f4" opacity={A.p('box7', 0.35)}><Dev type="firewall" x={fb[0]} y={fb[1]} s={0.7} /><XBadgeS x={fb[0] + 26} y={fb[1] - 20} s={0.6} tone="neutral" o={A.p('box7', 0.3, 0.3)} /></g>)
  }
  return <g data-obj="sase">{els}</g>
}

// ====================================================================================================================
// 23 · one-policy — One policy, everywhere (`sase-everywhere`)
// ====================================================================================================================
const SVC = ['SWG', 'CASB', 'ZTNA', 'FWaaS']
function SaseEverywhere({ A, P }) {
  const G = clinicGeo(P, 'wan'), b = A.b
  const els = []
  const road = P ? [482, 170] : [900, 470]
  const comp = P ? (b <= 2 ? (b === 0 ? A.p('request0', 0.5) : 1) : b === 3 ? fo(A, 'clinics3', 0.6) : 0) : 0
  const mapO = P ? 1 - 0.85 * comp : 1
  const shieldHi = b === 4 ? pk(A, 'every4', 1.2, 0.8) : 0
  const sameOk = b === 4 ? A.p('same4', 0.3) : 0
  const popHi = id => (b === 0 && id === 'S' ? pk(A, 'nearest0', 1.4) : 0) + (b === 3 ? pk(A, 'near3', 1.2) : 0) + shieldHi + (b === 4 && id === 'S' ? pk(A, 'remote4', 1.2) : 0)
  const tunnels = []
  if (!P || b >= 3) tunnels.push({ from: road, to: 'PoP-S', route: 'direct', p: !P && b === 0 ? A.p('tunnel0', 0.8) : 1, w: P ? 12 : 14, hi: b === 3 ? pk(A, 'road3', 1.2) : 0 })
  if (b >= 3) {
    const cp = b === 3 ? A.p('clinics3', 0.8, 0.2) : 1
    tunnels.push({ from: 'North', to: 'PoP-N', route: 'direct', p: cp, enc: false, w: P ? 10 : 12 }, { from: 'South', to: 'PoP-S', route: 'direct', p: cp, enc: false, w: P ? 10 : 12 }, { from: 'HQ', to: 'PoP-H', route: 'direct', p: cp, enc: false, w: P ? 10 : 12 })
  }
  const paths = []
  if (!P && b === 2) {
    const f = A.p('forwards2', 1, 0, easeInOut)
    if (f > 0.001 && !A.on('reply2')) paths.push({ pts: [popBeside(G, 'S'), rimOf(G.cloud, G.cloudS, popBeside(G, 'S'))], p: f, tone: 'ok', trace: 0 })
    const r = A.p('reply2', 1, 0, easeInOut) * 0.5 + A.p('scanned2', 0.8, 0.6, easeInOut) * 0.5
    if (A.on('reply2')) paths.push({ pts: [rimOf(G.cloud, G.cloudS, popBeside(G, 'S')), popBeside(G, 'S'), road], p: r, tone: 'ok', trace: 0 })
  }
  if (b === 3) {
    const gh = A.p('hq3', 0.4)
    paths.push({ pts: [G.edges.South, G.edges.HQ], p: 0, tone: 'neutral', dash: true, trace: gh * 0.6 })
    paths.push({ pts: [road, G.sites.HQ], p: 0, tone: 'neutral', dash: true, trace: A.p('sixty3', 0.4) * 0.6 })
  }
  els.push(
    <g key="map" opacity={mapO}>
      <ClinicWan P={P} t={A.t} reduced={A.reduced} edges={1} towers={1} cloudHi={b === 0 ? pk(A, 'app0', 1.2) : 0}
        links={{ 'HQ-net': { kind: 'bb', label: '' }, 'North-net': { kind: 'bb', label: '' }, 'South-net': { kind: 'bb', label: '' } }}
        pops={{ N: { rule: 1, hi: popHi('N') }, H: { rule: 1, hi: popHi('H') }, S: { rule: 1, hi: popHi('S') } }} tunnels={tunnels} paths={paths} />
      <Lt x={G.cloud[0]} y={G.cloud[1] - 2} s={19} w={800}>apps</Lt>
      <Laptop x={road[0]} y={road[1]} s={0.85} hi={b === 3 ? pk(A, 'road3', 1.2) : 0} />
      <StoryGlyph kind="car" x={road[0] - (P ? 54 : 56)} y={road[1] + 2} s={1} c={SEC} />
      {sameOk > 0.001 && ['N', 'H', 'S'].map(k => <OkDot key={k} x={G.pops[k][0] + 30} y={G.pops[k][1] - 20} r={9} o={sameOk} />)}
      {b === 3 && <XBadgeS x={(G.edges.South[0] + G.edges.HQ[0]) / 2 + 10} y={(G.edges.South[1] + G.edges.HQ[1]) / 2} s={0.6} tone="neutral" o={A.p('hq3', 0.3, 0.3)} />}
    </g>,
  )
  // the agent badge + the request at the laptop (desktop)
  const agO = b === 0 ? A.p('agent0', 0.35) : b <= 2 ? 1 : 0
  if (!P) {
    els.push(<g key="agent" opacity={agO}><Tag x={road[0]} y={road[1] - 40} text="agent" anchor="middle" tone="neutral" /></g>)
    if (b === 0) {
      const tq = A.p('tunnel0', 0.9, 0.2, easeInOut)
      const q = along2(road, popBeside(G, 'S'), tq)
      els.push(<Pkt key="req" x={q[0]} y={q[1]} t="" w={28} c="var(--accent-blue)" s={0.9} o={A.p('request0', 0.3)} />)
    }
    if (b === 1) els.push(<g key="reqp"><Pkt x={G.pops.S[0] - 44} y={G.pops.S[1] + 30} t="" w={28} c="var(--accent-blue)" s={0.9} />{(() => { const s1 = A.since('scans1'); return Number.isFinite(s1) && s1 > 0 && s1 < 1 ? <line x1={G.pops.S[0] - 64 + 40 * s1} y1={G.pops.S[1] + 16} x2={G.pops.S[0] - 64 + 40 * s1} y2={G.pops.S[1] + 44} stroke={WARN} strokeWidth="3" /> : null })()}</g>)
  }
  // services card (desktop: one line beside PoP-S; leader down to it)
  const svcO = !P ? (b <= 4 ? 1 : b === 5 ? fo(A, 'security5', 0.4) : 0) : 0
  const okKey = ['gateway1', 'broker1', 'private1', null]
  const glowKey = ['filtering3', 'br3', 'records3', null]
  if (svcO > 0.001) {
    const xs = [668, 728, 802, 870]
    els.push(<g key="svc" opacity={svcO}>
      <rect x="640" y="196" width="280" height="40" rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      <line x1="820" y1="236" x2="820" y2="252" stroke={PRI} strokeWidth="1" />
      {SVC.map((t, i) => (
        <g key={t}>
          {b === 3 && glowKey[i] && glowR(xs[i] - 30, 202, 60, 28, pk(A, glowKey[i], 1.2), 6)}
          {i === 2 && b === 1 && <rect x={xs[i] - 30} y={202} width="60" height="28" rx="6" fill="none" stroke={PRI} strokeWidth="1.8" strokeDasharray="5 4" opacity={A.p('private1', 0.3)} />}
          <Txt x={xs[i]} y={223} s={19} w={700}>{t}</Txt>
          {/* the tick sits ABOVE its label (on the label's last letter it turned CASB into CASE); ZTNA's tick is the identity ✓ chip above it */}
          {b === 1 && okKey[i] && i < 2 && <OkDot x={xs[i]} y={182} r={8} o={A.p(okKey[i], 0.3)} />}
        </g>
      ))}
    </g>)
  }
  // the WrapBar (desktop b0–b2) + the two check chips (b1)
  if (!P && b <= 2) {
    const wo = b === 0 ? A.p('tunnel0', 0.3) : b === 1 ? mix(1, 0.35, A.p('private1', 0.5, 1.2)) : 0.35 * fo(A, 'forwards2', 0.3)
    els.push(<g key="wb" opacity={wo}><WrapBar P={P} x={600} y={96} wrap={b === 0 ? A.p('tunnel0', 0.6, 0.2, lin) : 1} unwrap={b === 2 ? A.p('allows2', 0.6, 0, lin) : 0} enc={['tun']} blocks={[{ key: 'tun', text: 'tunnel · encrypted', kind: 'outer' }, { key: 'req', text: 'request', kind: 'payload' }]} /></g>)
    const cO = b === 1 ? 1 : b === 2 ? fo(A, 'allows2', 0.3) : 0
    // each check under its own service in the strip (SWG, CASB, ZTNA)
    els.push(<g key="chk" opacity={cO}>
      <line x1={668} y1={238} x2={668} y2={250} stroke={OK} strokeWidth="2" opacity={A.p('destination1', 0.35)} />
      <Tag x={668} y={266} text="destination ✓" anchor="middle" tone="ok" o={A.p('destination1', 0.35)} />
      <line x1={728} y1={238} x2={728} y2={288} stroke={OK} strokeWidth="2" opacity={A.p('uploaded1', 0.35)} />
      <Tag x={700} y={304} text="no records ✓" anchor="middle" tone="ok" o={A.p('uploaded1', 0.35)} />
      <Tag x={802} y={174} text="identity ✓" anchor="middle" tone="ok" o={A.p('private1', 0.35, 0.4)} />
    </g>)
  }
  // phone b0–b2: the composed row
  if (P && comp > 0.001) {
    const lp = [70, 330]
    const tq = b === 0 ? A.p('tunnel0', 0.8) : 1
    const els2 = []
    els2.push(<Laptop key="l" x={lp[0]} y={lp[1]} s={0.8} />)
    els2.push(<g key="ag" opacity={agO}><Tag x={lp[0]} y={lp[1] + 40} text="agent" anchor="middle" tone="neutral" /></g>)
    els2.push(<Tube key="t" pts={[[lp[0] + 26, lp[1]], [170, lp[1]]]} p={tq} w={14} />)
    if (tq >= 0.999) els2.push(<LockBadge key="lb" x={128} y={lp[1]} s={0.8} />)
    const cardHi = b === 0 ? pk(A, 'nearest0', 1.4) : 0
    els2.push(<g key="pop"><Card x0={170} y0={250} x1={370} y1={430} hi={cardHi} obj="pop card"><Txt x={270} y={280} s={22} w={800}>PoP</Txt>
      {SVC.map((t, i) => {
        const x = i % 2 ? 320 : 220, y = i < 2 ? 330 : 380
        const ok = b === 1 && okKey[i] ? A.p(okKey[i], 0.3) : b === 2 && okKey[i] ? 1 : 0
        return <g key={t}><rect x={x - 43} y={y - 17} width="86" height="34" rx="8" fill="var(--background)" stroke={PRI} strokeWidth="1.8" strokeDasharray={i === 2 && b >= 1 && A.on('private1') ? '5 4' : undefined} /><Txt x={x} y={y + 7} s={19} w={800}>{t}</Txt><OkDot x={x + 36} y={y - 16} r={8} o={ok} /></g>
      })}
    </Card></g>)
    els2.push(<g key="ap" opacity={1}><Dev type="cloud" x={455} y={330} s={0.8} /><Lt x={455} y={376} s={19} w={700}>apps</Lt></g>)
    els2.push(<g key="wb" opacity={b === 0 ? A.p('tunnel0', 0.3) : b === 1 ? 1 : fo(A, 'forwards2', 0.3)}><WrapBar P x={36} y={190} wrap={b === 0 ? A.p('tunnel0', 0.6, 0.2, lin) : 1} unwrap={b === 2 ? A.p('allows2', 0.6, 0, lin) : 0} enc={['tun']} blocks={[{ key: 'tun', text: 'tunnel · encrypted', kind: 'outer' }, { key: 'req', text: 'request', kind: 'payload' }]} bracket={false} /></g>)
    if (b === 0) els2.push(<Pkt key="rq" x={lp[0]} y={lp[1] - 34} t="" w={28} c="var(--accent-blue)" o={A.p('request0', 0.3) * fo(A, 'tunnel0', 0.3, 0.6)} />)
    const cO = b === 1 ? 1 : b === 2 ? fo(A, 'allows2', 0.3) : 0
    els2.push(<g key="chk" opacity={cO}><Tag x={270} y={480} text="SWG: destination ✓" anchor="middle" tone="ok" o={A.p('destination1', 0.35)} /><Tag x={270} y={520} text="CASB: no records ✓" anchor="middle" tone="ok" o={A.p('uploaded1', 0.35)} /><Tag x={270} y={560} text="ZTNA: identity ✓" anchor="middle" tone="ok" o={A.p('private1', 0.35, 0.4)} /></g>)
    if (b === 2) {
      const f = A.p('forwards2', 0.9, 0, easeInOut)
      const r = A.p('reply2', 0.9, 0, easeInOut)
      if (f > 0.001 && !A.on('reply2')) els2.push(<Pkt key="fw" x={mix(370, 420, f)} y={330} t="" w={28} c={OK} />)
      if (A.on('reply2')) { const back = A.p('scanned2', 0.8, 0.4, easeInOut); const rx = mix(mix(420, 384, r), 100, back); if (rx > 384 - 0.5 || rx < 156) els2.push(<Pkt key="rp" x={rx} y={330} t="" w={28} c={OK} />) }
    }
    els.push(<g key="comp" opacity={comp}>{els2}</g>)
  }
  // phone b3+: the services chip card in the lower band
  if (P && b >= 3) {
    const sO = b === 3 ? A.p('clinics3', 0.4, 0.4) : b === 4 ? fo(A, 'dana4', 0.3) : 0
    els.push(<g key="svcp" opacity={sO}><Card x0={150} y0={540} x1={390} y1={640} title="at every PoP" ts={19} obj="services">
      {SVC.map((t, i) => { const x = i % 2 ? 330 : 210, y = i < 2 ? 590 : 624; return <g key={t}>{glowR(x - 40, y - 20, 80, 26, b === 3 && glowKey[i] ? pk(A, glowKey[i], 1.2) : 0, 6)}<Txt x={x} y={y} s={19} w={800}>{t}</Txt></g> })}
    </Card></g>)
  }
  // b3: 15 ms / 60 ms
  if (b === 3) {
    els.push(<g key="ms15" opacity={A.p('fifteen3', 0.35)}><Tag x={P ? 400 : 868} y={P ? 216 : 370} text="15 ms" anchor="middle" tone="ok" /></g>)
    els.push(<g key="ms60" opacity={A.p('sixty3', 0.35)}><Tag x={P ? 380 : 640} y={P ? 128 : 330} text="60 ms" anchor="middle" tone="soft" /></g>)
  }
  // b4: Dana's console
  if (b === 4 || b === 5) {
    const cO = b === 4 ? A.p('dana4', 0.4) : fo(A, 'security5', 0.4)
    const [x0, y0, x1, y1] = P ? [24, 560, 516, 640] : [300, 456, 660, 512]
    const row = 'block: risky file-sharing site'
    els.push(<g key="con" opacity={cO}><Card x0={x0} y0={y0} x1={x1} y1={y1} obj="sase console" hi={b === 4 ? pk(A, 'once4', 1.2) : 0}>
      <Txt x={x0 + 14} y={y0 + (P ? 26 : 22)} s={19} w={800} anchor="start">SASE console</Txt>
      <Txt x={x0 + 14} y={y0 + (P ? 58 : 47)} s={19} w={700} anchor="start" mono>{typ(row, b === 4 ? tp(A, 'blocks4', row, 0.3) : 1)}</Txt>
    </Card></g>)
    const dO = b === 4 ? A.p('dana4', 0.35) * (P ? fo(A, 'dana4', 0.3, 2.5) : 1) : 0
    els.push(<g key="dana" opacity={dO}><DanaChip x={P ? 270 : 480} y={P ? 46 : 428} text="Block it once." anchor="middle" /></g>)
    if (b === 4) {
      const src = P ? [270, 560] : [480, 456]
      ;['N', 'H', 'S'].forEach((k, i) => {
        const p = A.p('every4', 0.9, i * 0.05, easeInOut)
        if (p <= 0.001 || p >= 0.999) return
        els.push(<Pkt key={`r${k}`} x={mix(src[0], popBeside(G, k)[0], p)} y={mix(src[1], popBeside(G, k)[1], p)} t="rule" c={PRI} s={P ? 1 : 0.9} />)
      })
    }
  }
  // b5: why it matters
  if (b === 5) {
    const items = [['security5', 'same security everywhere', 'ok'], ['performance5', 'no hairpin', 'ok'], ['boxes5', 'fewer boxes', 'ok'], ['tradeoff5', 'one provider for both', 'warn']]
    if (!P) items.forEach(([k, t, tone], i) => els.push(<g key={k} opacity={A.p(k, 0.35, i === 0 ? 0.3 : 0)}><Tag x={640} y={96 + i * 40} text={i < 3 ? `✓ ${t}` : t} tone={tone} glyph={i === 3 ? <Glyph kind="balance" c={WARN} /> : undefined} /></g>))
    else {
      const cur = items.filter(([k]) => A.on(k)).slice(-1)[0]
      if (cur) { const [k, t, tone] = cur; els.push(<g key={k} opacity={A.p(k, 0.35)}><Tag x={270} y={600} text={tone === 'ok' ? `✓ ${t}` : t} anchor="middle" tone={tone} glyph={tone === 'warn' ? <Glyph kind="balance" c={WARN} /> : undefined} /></g>) }
    }
  }
  return <g data-obj="one policy">{els}</g>
}

// ====================================================================================================================
// 24 · final — A modern Brightwater (`final-1-8`)
// ====================================================================================================================
const SIX = ['Three planes', 'SDN', 'Automation and code', 'SD-WAN', 'Zero trust', 'SASE and SSE']
// the look-alike cards: { a, b, ga, gb (glyph kinds), ka, kb (the words that light each term), sa, sb (sub-lines) and
// ea, eb ([cue, seconds after]: when each sub-line has finished typing) }
const LOOK_GROUPS = [
  { head: 'network', hk: 'net4', cards: [
    { a: 'SDN', b: 'NFV', ga: 'ctrl', gb: 'vm', ka: 'sdn4', kb: 'nfv4', sa: 'centralizes decisions', sb: 'functions as software', ea: ['nfv4', 0], eb: ['software4', 0.6] },
    { a: 'SDN', b: 'SD-WAN', ga: 'ctrl', gb: 'wan', ka: 'sdwan4', kb: 'wan4', sa: 'the idea', sb: 'applied to the WAN', ea: ['sdwan4', 1.2], eb: ['wan4', 0.6], kbEarly: 0.4 },
  ] },
  { head: 'security', hk: 'sec5', cards: [
    { a: 'authentication', b: 'authorization', ga: 'badge', gb: 'key', ka: 'authn5', kb: 'authorization5', sa: 'who you are', sb: 'what you may do', ea: ['authorization5', 0], eb: ['authorization5', 1.8] },
    { a: 'ZTNA', b: 'VPN', ga: 'oneapp', gb: 'net', ka: 'ztna5', kb: 'network5', sa: 'reaches one app', sb: 'reaches the network', ea: ['ztna5', 1.4], eb: ['network5', 0.6] },
    { a: 'SASE', b: 'SSE', ga: 'sase', gb: 'shield', ka: 'sase5', kb: 'ssew5', sa: 'SD-WAN + security', sb: 'security, no SD-WAN', ea: ['sase5', 1.0], eb: ['sse5', 0.6] },
  ] },
  { head: 'automation', hk: 'auto6', cards: [
    { a: 'drift', b: 'compliance', ga: 'table', gb: 'ruler', ka: 'drift6', kb: 'comp6', sa: 'differs from intended', sb: 'tested to a standard', ea: ['comp6', 0], eb: ['standard6', 0.6] },
    { a: 'static inventory', b: 'dynamic inventory', ga: 'list', gb: 'api', ka: 'static6', kb: 'dyn6', sa: 'kept by hand', sb: 'built at run time', pa: 'static', pb: 'dynamic', psa: 'inventory kept by hand', psb: 'inventory built at run time', ea: ['hand6', 0.6], eb: ['time6', 0.6] },
  ] },
]
// small pictures from the scenes that taught each half (drawn ~36 units, centred on 0,0)
function LookGlyph({ kind, x, y, o = 1, c = PRI }) {
  const sw = 2.4
  const L = { stroke: c, strokeWidth: sw, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }
  let g = null
  if (kind === 'ctrl') g = <g {...L}><rect x={-14} y={-17} width={28} height={16} rx="4" /><path d="M -12 12 L -2 -1 M 0 12 L 0 -1 M 12 12 L 2 -1" /><circle cx={-12} cy={14} r="3" fill={c} /><circle cx={0} cy={14} r="3" fill={c} /><circle cx={12} cy={14} r="3" fill={c} /></g>
  else if (kind === 'vm') g = <g {...L}><rect x={-16} y={-16} width={32} height={32} rx="4" /><rect x={-9} y={-9} width={18} height={18} rx="2" strokeDasharray="4 3" /></g>
  else if (kind === 'wan') g = <g {...L}><path d="M 0 -14 L 14 12 L -14 12 Z" /><circle cx={0} cy={-14} r="4" fill={c} /><circle cx={14} cy={12} r="4" fill={c} /><circle cx={-14} cy={12} r="4" fill={c} /></g>
  else if (kind === 'badge') g = <g {...L}><rect x={-13} y={-17} width={26} height={34} rx="4" /><circle cx={0} cy={-4} r="5" /><path d="M -7 10 L 7 10" /></g>
  else if (kind === 'key') g = <g {...L}><circle cx={-8} cy={0} r="7" /><path d="M -1 0 L 16 0 M 10 0 L 10 7 M 15 0 L 15 6" /></g>
  else if (kind === 'oneapp') g = <g {...L}><path d="M -17 0 L 4 0" /><path d="M 0 -4 L 4 0 L 0 4" /><rect x={6} y={-8} width={14} height={16} rx="3" /></g>
  else if (kind === 'net') g = <g {...L}><rect x={-17} y={-15} width={34} height={30} rx="5" /><circle cx={-7} cy={-5} r="2.6" fill={c} /><circle cx={7} cy={-5} r="2.6" fill={c} /><circle cx={-7} cy={6} r="2.6" fill={c} /><circle cx={7} cy={6} r="2.6" fill={c} /></g>
  else if (kind === 'shield') g = <g {...L}><path d="M 0 -17 L 14 -11 L 14 0 C 14 9 7 14 0 17 C -7 14 -14 9 -14 0 L -14 -11 Z" /></g>
  else if (kind === 'sase') g = <g {...L}><path d="M -10 -14 L 2 8 L -22 8 Z" /><g transform="translate(9 2) scale(0.6)"><path d="M 0 -17 L 14 -11 L 14 0 C 14 9 7 14 0 17 C -7 14 -14 9 -14 0 L -14 -11 Z" /></g></g>
  else if (kind === 'table') g = <g {...L}><rect x={-16} y={-15} width={32} height={30} rx="3" /><path d="M -16 -5 L 16 -5 M -16 5 L 16 5 M -4 -15 L -4 15" /><path d="M 2 0 L 5 3 L 11 -3" stroke={OK} /></g>
  else if (kind === 'ruler') g = <g {...L}><rect x={-18} y={-8} width={36} height={16} rx="2" /><path d="M -12 -8 L -12 0 M -6 -8 L -6 -3 M 0 -8 L 0 0 M 6 -8 L 6 -3 M 12 -8 L 12 0" /></g>
  else if (kind === 'list') g = <g {...L}><rect x={-13} y={-17} width={26} height={34} rx="3" /><path d="M -7 -8 Q -4 -11 -1 -8 T 7 -8 M -7 0 Q -4 -3 -1 0 T 7 0 M -7 8 Q -4 5 -1 8 T 5 8" /></g>
  else if (kind === 'api') g = <g {...L}><path d="M -8 -15 Q -14 -15 -14 -9 L -14 -3 Q -14 0 -17 0 Q -14 0 -14 3 L -14 9 Q -14 15 -8 15" /><path d="M 8 -15 Q 14 -15 14 -9 L 14 -3 Q 14 0 17 0 Q 14 0 14 3 L 14 9 Q 14 15 8 15" /><path d="M -6 0 L 6 0 M 2 -4 L 6 0 L 2 4" /></g>
  return <g transform={`translate(${x} ${y})`} opacity={o}>{g}</g>
}
// sub-line progress: typed from the term's word, finished by [cue, +s]
function subP(A, k, end) {
  const s0 = A.since(k), s1 = A.since(end[0])
  if (!Number.isFinite(s0) || !Number.isFinite(s1)) return A.p(k, 1, 0, lin)
  const dur = Math.max(0.5, s0 - s1 + end[1])
  return clamp(s0 / dur)
}
function LookCard({ A, P, c, y0, o }) {
  if (o <= 0.001) return null
  const [x0, x1] = P ? [24, 516] : [120, 840]
  const h = P ? 124 : 96
  const fa = A.p(c.ka, 0.4)
  const fbE = c.kbEarly ? A.p(c.ka, 0.4, c.kbEarly) : A.p(c.kb, 0.4)
  const ga = A.p(c.ka, 0.4), gb = A.p(c.kb, 0.4)
  const pa = subP(A, c.ka, c.ea), pb = subP(A, c.kb, c.eb)
  const hiA = pk(A, c.ka, 1), hiB = pk(A, c.kb, 1)
  const ty = y0 + (P ? 44 : 40)
  const filled = Math.max(fa, fbE)
  return (
    <g opacity={o} data-obj="look card">
      {glowR(x0, y0, x1 - x0, h, Math.max(hiA, hiB) * 0.8, 12)}
      <rect x={x0} y={y0} width={x1 - x0} height={h} rx="12" fill="var(--surface)" stroke={filled > 0.5 ? PRI : SEC} strokeWidth="2" strokeDasharray={filled > 0.5 ? undefined : '7 6'} opacity={mix(0.45, 1, filled)} />
      <LookGlyph kind={c.ga} x={x0 + (P ? 32 : 40)} y={ty - 7} o={ga} />
      <Txt x={x0 + (P ? 60 : 76)} y={ty} s={P ? 20 : 22} w={900} anchor="start" o={fa}>{P && c.pa ? c.pa : c.a}</Txt>
      <Txt x={P ? 270 : 480} y={ty} s={19} w={700} anchor="middle" fill={SEC} o={fa}>vs</Txt>
      <Txt x={x1 - (P ? 60 : 76)} y={ty} s={P ? 20 : 22} w={900} anchor="end" o={fbE}>{P && c.pb ? c.pb : c.b}</Txt>
      <LookGlyph kind={c.gb} x={x1 - (P ? 32 : 40)} y={ty - 7} o={gb} />
      <Txt x={x0 + (P ? 20 : 76)} y={y0 + (P ? 80 : 74)} s={19} w={600} anchor="start" fill={SEC}>{typ(P && c.psa ? c.psa : c.sa, pa)}</Txt>
      <Txt x={x1 - (P ? 20 : 76)} y={y0 + (P ? 108 : 74)} s={19} w={600} anchor="end" fill={SEC}>{typ(P && c.psb ? c.psb : c.sb, pb)}</Txt>
    </g>
  )
}
function Final18({ A, P }) {
  const b = A.b
  const G = clinicGeo(P, 'wan')
  const els = []
  // b0: the open's rooms → the modern map
  const roomsO = b === 0 ? mix(0.35, 0.7, A.p('started0', 0.6)) * fo(A, 'modern0', 0.8) : 0
  const mapIn = b === 0 ? A.p('modern0', 0.8, 0.2) : 1
  const look = b === 4 ? A.p('lookalikes4', 0.5) : b > 4 ? 1 : 0
  const six = b === 3 ? A.p('six3', 0.5) : 0
  if (roomsO > 0.001) {
    const scanHop = A.p('search0', 0.6, 0, easeInOut)
    const magAt = A.on('search0') ? (scanHop < 0.999 ? 'HQ2' : 'HQ2') : 'HQ1'
    els.push(<g key="rooms" opacity={roomsO}><ClinicWan P={P} layout="rooms" t={A.t} reduced={A.reduced}
      switches={{ HQ1: { scan: A.on('search0') ? 0 : 0.6 }, HQ2: { scan: A.on('search0') ? 0.6 * fo(A, 'search0', 0.4, 1) : 0 } }}
      laptop={{ at: 'North2', o: A.p('laptop0', 0.4), infected: A.p('laptop0', 0.3, 0.3) }} /></g>)
    void magAt
    if (!P) els.push(<g key="alert" opacity={roomsO * 0.6}><AlertCard P={P} lineO={[1, 1]} dotO={1} /></g>)
    else els.push(<g key="alert" opacity={roomsO / 0.7}><AlertCard P={P} dock={1} /></g>)
  }
  // the modern map
  const mapDim = (1 - 0.9 * look) * (1 - 0.3 * six)
  if (mapIn > 0.001) {
    const ed = b >= 2 ? (b === 2 ? A.p('sdwan2', 0.4) : 1) : 0
    const popO = b >= 2 ? (b === 2 ? A.p('pop2', 0.4) : b === 3 ? mix(1, 0.35, A.p('six3', 0.5)) : 1) : 0
    const tunnels = ed > 0.001 ? [['HQ', 'North'], ['HQ', 'South'], ['North', 'South']].map(([f, t]) => ({ from: f, to: t, p: b === 2 ? A.p('sdwan2', 0.8, 0.2) : 1 })) : []
    const paths = []
    if (b === 1) {
      const f = A.p('forwarding1', 1.2, 0, easeInOut)
      if (f > 0.001 && f < 0.999) paths.push({ via: ['HQ', 'North'], p: f }, { via: ['South', 'HQ'], p: f })
    }
    if (b === 2) {
      const r = A.p('request2', 1, 0, easeInOut)
      if (A.on('request2')) paths.push({ pts: [P ? [452, 202] : [900, 470], popBeside(G, 'S')], p: r, tone: 'ok', trace: 0 })
    }
    const drift = b === 1 ? pk(A, 'drifts1', 1.2) : 0
    const roadO = b === 2 ? A.p('user2', 0.4) : b > 2 ? 1 : 0
    const road = P ? [452, 202] : [900, 470]
    els.push(<g key="map" opacity={mapIn * mapDim}>
      <ClinicWan P={P} t={A.t} reduced={A.reduced} edges={ed} links={{ 'HQ-net': { kind: 'bb', label: '', o: ed }, 'North-net': { kind: 'bb', label: '', o: ed }, 'South-net': { kind: 'bb', label: '', o: ed } }}
        sites={{ HQ: { hi: drift } }} pops={popO > 0.001 ? { N: { o: popO, rule: 1 }, H: { o: popO, rule: 1 }, S: { o: popO, rule: 1, hi: b === 2 ? pk(A, 'request2', 1.2, 0.8) : 0 } } : {}} tunnels={tunnels} paths={paths} />
      <Laptop x={road[0]} y={road[1]} s={0.85} o={roadO} />
      {b === 2 && <OkDot x={G.pops.S[0] + 30} y={G.pops.S[1] - 20} r={9} o={A.p('request2', 0.3, 1)} />}
      {b === 1 && <OkDot x={G.sites.HQ[0] - 30} y={G.sites.HQ[1] - 24} r={9} o={A.p('drifts1', 0.3, 1.2)} />}
    </g>)
    // the controller mini
    const cAt = P ? [150, 180] : [300, 180]
    const ctrlO = b <= 2 ? 1 : b === 3 ? fo(A, 'six3', 0.4) : 0
    els.push(<g key="ctrl" opacity={mapIn * ctrlO * mapDim}><CtrlBox x={cAt[0]} y={cAt[1]} w={P ? 150 : 180} h={50} hi={b === 1 ? pk(A, 'quarantines1', 1.2) : 0} /></g>)
    // b1: quarantine, the laptop moves, the repo, branch, playbook, nightly
    if (b === 1 || b === 2) {
      const qo = b === 1 ? A.p('quarantines1', 0.4) : fo(A, 'sdwan2', 0.4)
      const hop = b === 1 ? A.p('plugs1', 0.9, 0, easeInOut) : 1
      const nA = P ? [52, 440] : [140, 420], sA = P ? [488, 440] : [820, 420]
      const lp = [mix(nA[0], sA[0], hop), mix(nA[1], sA[1], hop) - 60 * Math.sin(Math.PI * hop)]
      const rp = b === 1 ? A.p('quarantines1', 0.8, 0, easeInOut) : 1
      els.push(<g key="quar" opacity={qo}>
        {b === 1 && rp < 0.999 && <RuleChip x={mix(cAt[0], nA[0], rp)} y={mix(cAt[1] + 26, nA[1] - 30, rp)} />}
        <Laptop x={lp[0]} y={lp[1]} s={0.55} infected={1} />
        {(() => { const tw2 = tagW('quarantined') + 26; const tx = P ? clamp(lp[0], 24 + tw2 / 2, 516 - tw2 / 2) : lp[0]; return <Tag x={tx} y={lp[1] - 40} text="quarantined" anchor="middle" tone="neutral" glyph={<g><circle r="14" fill="none" stroke={PRI} strokeWidth="2.6" /><path d="M -6 -6 L 6 6 M 6 -6 L -6 6" stroke={PRI} strokeWidth="2.8" strokeLinecap="round" /></g>} /> })()}
      </g>)
      const repoAt = P ? [60, 110] : [110, 120]
      const repoO = b === 1 ? A.p('file1', 0.4) : P ? fo(A, 'pop2', 0.4) : 1
      const fileK = b === 1 ? A.p('chg1', 0.3) : 0
      const drop = b === 1 ? A.p('file1', 0.8, 0.2, easeInOut) : 1
      els.push(<g key="repo" opacity={repoO}>
        <rect x={repoAt[0] - 34} y={repoAt[1] - 22} width="68" height="44" rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
        <Txt x={repoAt[0]} y={repoAt[1] + 7} s={19} w={800}>repo</Txt>
        <g opacity={b === 1 ? A.p('branch1', 0.3) : 1}><path d={`M ${repoAt[0] + 34} ${repoAt[1] + 10} Q ${repoAt[0] + 46} ${repoAt[1] - 8} ${repoAt[0] + 58} ${repoAt[1] - 8}`} fill="none" stroke={PRI} strokeWidth="2.6" /><circle cx={repoAt[0] + 58} cy={repoAt[1] - 8} r="5" fill={PRI} /></g>
      </g>)
      if (b === 1 && fileK > 0.001 && drop < 0.999) els.push(<FileIcon key="fd" x={repoAt[0]} y={mix(repoAt[1] - 70, repoAt[1] - 20, drop)} s={0.8} o={fileK} />)
      const gearAt = P ? [52, 250] : [176, 120]
      const gO = b === 1 ? A.p('playbook1', 0.35) * fo(A, 'drifts1', 0.4, 1.5) : 0
      if (gO > 0.001) {
        // the South arrow ends on the edge's top-left corner, clear of the «quarantined» pill parked beside South
        const tgts = P ? [[250, 140], [95, 410], [368, 376]] : [[446, 124], [190, 392], [684, 356]]
        els.push(<g key="gear" opacity={gO}><Gear x={gearAt[0]} y={gearAt[1]} s={0.9} rot={A.reduced ? 0 : A.t * 40} />
          {tgts.map((t, i) => <CurveArrow key={i} a={[gearAt[0] + (P ? 16 : 20), gearAt[1] + (P ? 10 : 4)]} c={i === 2 && !P ? [640, 120] : i === 0 && P ? [60, 110] : [(gearAt[0] + t[0]) / 2, (gearAt[1] + t[1]) / 2]} b={t} p={A.p('playbook1', 0.6, i * 0.1)} w={2.2} />)}
        </g>)
      }
      const nO = b === 1 ? win(A, 'nightly1', null, 2.5) : 0
      els.push(<g key="night" opacity={nO}><Tag x={P ? 270 : 920} y={P ? 46 : 96} text="nightly check" anchor={P ? 'middle' : 'end'} tone="neutral" glyph={<StoryGlyph kind="moon" c={PRI} />} /></g>)
    }
    // b2: flows, orchestrator, SASE tag
    if (b === 2 || b === 3) {
      const out = b === 3 ? fo(A, 'six3', 0.4) : 1
      const oO = (b === 2 ? A.p('orchestrator2', 0.4) : 1) * out
      els.push(<g key="orch" opacity={oO}><OrchPanel P={P} rows={P ? [{ text: '3 policies' }] : [{ text: 'calls: low jitter' }, { text: 'X-ray: cheapest' }, { text: 'app: local exit' }]} hi={b === 2 ? pk(A, 'orchestrator2', 1.2, 0.4) : 0} /></g>)
      if (b === 2) {
        const nE = G.edges.North
        const cf = A.p('application2', 1, 0, easeInOut)
        const cA = along2(nE, G.edges.HQ, 0.5 * cf), uA = along2(nE, rimOf(G.cloud, G.cloudS, nE), 0.7 * cf)
        els.push(<g key="flows" opacity={A.p('application2', 0.3) * fo(A, 'pop2', 0.4)}><FlowChip x={cA[0]} y={cA[1]} kind="call" s={0.8} /><FlowChip x={uA[0]} y={uA[1]} kind="xray" s={0.8} /></g>)
      }
      els.push(<g key="sase" opacity={(b === 2 ? A.p('sase2', 0.35) : 1) * out}><Tag x={P ? 270 : 480} y={P ? 626 : 498} text="SASE = SD-WAN + SSE" anchor="middle" tone="neutral" minW={tagW('SASE = SD-WAN + SSE', 19) * 1.08 + 14} /></g>)
    }
  }
  // b3: six ideas, one theme
  if (b === 3) {
    const ws = SIX.map(t => tagW(t))
    const gap = 12
    const pos = []
    if (!P) {
      const tot = ws.reduce((a, w) => a + w, 0) + gap * 5
      let x = 480 - tot / 2
      ws.forEach(w => { pos.push([x + w / 2, 60]); x += w + gap })
    } else {
      ;[0, 1].forEach(r => { const row = ws.slice(r * 3, r * 3 + 3); const tot = row.reduce((a, w) => a + w, 0) + gap * 2; let x = 270 - tot / 2; row.forEach(w => { pos.push([x + w / 2, r ? 600 : 560]); x += w + gap }) })
    }
    const centre = P ? [270, 520] : [480, 130]
    const flow = A.p('once3', 1, 0, easeInOut)
    SIX.forEach((t, i) => {
      const [x, y] = pos[i]
      els.push(<g key={`s${i}`} opacity={A.p('six3', 0.3, i * 0.12)}><Tag x={x} y={y} text={t} anchor="middle" tone="neutral" /></g>)
      if (flow > 0.001) els.push(<line key={`fl${i}`} x1={x} y1={y + (P ? (y > 580 ? -16 : -16) : 16)} x2={mix(x, centre[0], flow)} y2={mix(y + (P ? -16 : 16), centre[1], flow)} stroke={PRI} strokeWidth="1.8" opacity={0.6 * fo(A, 'everywhere3', 0.5, 0.6)} />)
    })
    els.push(<g key="ctr" opacity={A.p('once3', 0.3, 0.8)}><circle cx={centre[0]} cy={centre[1]} r="12" fill={PRI} /></g>)
    const rays = A.p('everywhere3', 0.8, 0, easeInOut)
    if (rays > 0.001) ['HQ', 'North', 'South'].forEach(id => { const s = G.sites[id]; els.push(<line key={`r${id}`} x1={centre[0]} y1={centre[1]} x2={mix(centre[0], s[0], rays)} y2={mix(centre[1], s[1] - 30, rays)} stroke={WARN} strokeWidth="2.6" strokeDasharray="7 5" />) })
    const hO = A.p('record', 0.4)
    const [hx, hy] = P ? [270, 46] : [740, 230]
    els.push(<g key="hist" opacity={hO}><Tag x={hx} y={hy} text="history: who · what · when · why ✓" anchor="middle" tone="ok" hi={pk(A, 'record', 1.2, 0.3)} />{burst(A, 'record', hx, hy, 24, OK)}</g>)
    void hy
  }
  // b4–b6: the look-alikes, one group per beat (network / security / automation)
  if (b >= 4) {
    const grp = LOOK_GROUPS[b - 4]
    const hO = b === 4 ? A.p('lookalikes4', 0.4) : 1
    els.push(<g key="lah" opacity={hO}><Txt x={P ? 40 : 120} y={P ? 66 : 56} s={P ? 22 : 24} w={900} anchor="start">Look-alikes</Txt></g>)
    const gO = A.p(grp.hk, 0.4)
    const gx = (P ? 40 : 120) + textW('Look-alikes', P ? 22 : 24) * 1.0 + 20
    els.push(<g key={`gh${b}`} opacity={gO}><Tag x={gx} y={P ? 59 : 48} text={grp.head} tone="warn" hi={pk(A, grp.hk, 1)} /></g>)
    const top = P ? 96 : 86, pitch = P ? 136 : 106
    grp.cards.forEach((c, i) => els.push(<LookCard key={`lc${b}-${i}`} A={A} P={P} c={c} y0={top + i * pitch} o={b === 4 ? A.p('lookalikes4', 0.4, 0.2) : 1} />))
    if (b === 6) {
      const ry = P ? 420 : 340
      els.push(<g key="ready">{burst(A, 'ready6', 270 + (P ? 0 : 210), ry, 40, OK)}<g opacity={A.p('ready6', 0.35)}><Tag x={P ? 270 : 480} y={ry} text="ready for part two ✓" anchor="middle" tone="ok" hi={pk(A, 'ready6', 1.2, 0.2)} /></g></g>)
    }
  }
  return <g data-obj="final">{els}</g>
}

// ====================================================================================================================
registerAnims({
  'git-graph': GitGraph,
  'git-conflict': GitConflict,
  'wan-hairpin': WanHairpin,
  'sd-wan-overlay': SdWanOverlay,
  'sd-wan-tuesday': SdWanTuesday,
  'zero-trust': ZeroTrust,
  'zt-patel': ZtPatel,
  'sase-pops': SasePops,
  'sase-everywhere': SaseEverywhere,
  'final-1-8': Final18,
})
