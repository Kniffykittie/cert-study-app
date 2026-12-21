'use client'
// Chapter 2.1 Part 2 scenes, file d: nat-why, nat-kinds, pat-table, nat-limits, stick-why, subifs, stick-walk.
// Source of truth: docs/video-plans/network-plus-2-1b.md (APPROVED v3), the scenes' SHOW / Phone lines, "Part-2-only
// drawings" (TwoDoors, NatWords, NatKinds, NatTable, BldgMap + its lane table, TagFrame, SubifTable) + Part 1's shared
// sections. Cue keys come from ch-2-1b-lesson.js. Shared drawings: np-1-6.js (Dev, Link, Hull, Lt, L3Badge,
// StoryGlyph), np-1-5.js (DockChip), np-1-4.js (LabStrip), np-1-3.js (PktChip w 220, Person), np-1-2.js (Glyph), KIT.
// - `nat-why`: TwoDoors `map` (R1's clinic file world), the request over the backup line, the lost reply, R1's own
//   round trip, the rewrite AT R1, then NatWords (inside / outside × local / global)
// - `nat-kinds`: NatKinds (static one-to-one, the dynamic pool of ten, PAT many-to-one by port)
// - `pat-table`: TwoDoors `pat` + NatTable: two PCs on port 49200, the second gets 49201, the replies go home, Lab 27
// - `nat-limits`: the inbound request with no row, port forwarding, NAT ≠ firewall, NAT's costs, IPv6
// - `stick-why`: BldgMap `cables` → `stick` (the switch, VLAN hulls, access vs trunk, the 802.1Q tag on TagFrame)
// - `subifs`: BldgMap `stick-top`, the subinterface lane, encapsulation dot1Q, SubifTable, router on a stick + Lab 28
// - `stick-walk`: BldgMap `stick`, one ping up the trunk and back down in four steps, the trade-off, the L3 switch, WAN
// EXPORTED for np-2-1e.js: TwoDoors (+ doorsGeo), NatTable (+ natTableGeo, with the one-row `compact` form for
// one-trip), BldgMap (+ bldgGeo: one position table per mode `cables` / `stick` / `stick-top` / `mini`).
// Also EXPORTED for chapter 2.2 (np-2-2*.js, plan component change C1, exports only): TagFrame (+ TagFrameAt, tagFrameW).
// Colours: red only for a fault the narration names (the main line down, the lost reply); amber = this changes / a trap
// (the rewritten addresses and ports, "10 ports?", the tag 10 → 30, "NAT ≠ firewall", the Lab 5 shortcut); neutral ✕ =
// blocked by design (the inbound request with no row, the pool's eleventh device). Never scale text: device `s` scales
// icons only; labels are ≥ 20 desktop / ≥ 19 phone units, mono ≥ 19.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { PktChip, Person } from '@/components/guide/lessonAnims/np-1-3'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import { Dev, Link, Hull, Lt, L3Badge, StoryGlyph, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import '@/components/guide/lessonAnims/np-2-1'

const { Txt, Burst, XBadge, Check, Firewall, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)'
const MONO_K = 0.6
const PKW = 220 // every PktChip in this part (shared request R15)
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const monoW = (text, s = 19) => String(text ?? '').length * s * MONO_K
const boldW = (text, s = 19) => textW(text, s) * 1.12
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const pulse = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => pulse(A.since(key) - delay, dur)
// typing progress (≈ 22 characters a second, at least 0.35 s, at most 1.2 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.min(1.2, Math.max(0.35, String(text || '').length / 22)), delay, lin)
const fi = (A, key, dur = 0.4, delay = 0) => A.p(key, dur, delay)
const fo = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)
const pop = (A, key) => mix(0.6, 1, A.p(key, 0.35, 0, backOut))
const burst = (A, key, x, y, r = 22, color = PRI, up) => <Burst x={x} y={y} s={A.since(key)} r={r} color={color} reduced={A.reduced} up={up} />
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)
const lerp2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]
// a point along a polyline (0..1 of its length)
function along(pts, p) {
  const q = clamp(p)
  if (q <= 0) return pts[0]
  const segs = []; let tot = 0
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); tot += l }
  let left = tot * q
  for (let i = 1; i < pts.length; i++) {
    if (left <= segs[i - 1] || i === pts.length - 1) return lerp2(pts[i - 1], pts[i], segs[i - 1] ? clamp(left / segs[i - 1]) : 1)
    left -= segs[i - 1]
  }
  return pts[pts.length - 1]
}
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
// a halo "glow" (≥ 0.4 s soft fill + a small scale pop of the halo, never of the text): k 0..1
const haloPop = k => 1 + 0.04 * clamp(k)

// ---------- small shared pieces ----------

// a rounded label: x, y = its vertical centre; anchor start | middle | end; tone soft (secondary) | neutral (primary) |
// warn (amber) | ok | fault; p types the text; NEW tag via `isNew`
export function Tag({ x, y, text, anchor = 'start', o = 1, tone = 'soft', s = 19, w = 700, p = 1, hi = 0, dash, mono, fill, glyph, isNew, color }) {
  if (o <= 0.001 || text == null) return null
  const gw = glyph ? 28 : 0
  const W = (mono ? monoW(text, s) : boldW(text, s)) + 24 + gw
  const H = s + 13
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const c = tone === 'warn' ? WARN : tone === 'ok' ? OK : tone === 'neutral' ? PRI : tone === 'fault' ? FAULT : SEC
  const sc = haloPop(hi)
  return (
    <g opacity={o}>
      {hi > 0.001 && <rect x={x0 + W / 2 - (W / 2 + 6) * sc} y={y - (H / 2 + 6) * sc} width={(W + 12) * sc} height={(H + 12) * sc} rx={H / 2 + 6} fill={WARN} opacity={0.32 * clamp(hi)} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={fill || 'var(--surface)'} stroke={c} strokeWidth={tone === 'warn' ? 2.6 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      {glyph && <g transform={`translate(${x0 + 22} ${y}) scale(0.55)`}>{glyph}</g>}
      <Txt x={x0 + 12 + gw} y={y + s * 0.36} s={s} w={w} anchor="start" mono={mono} fill={color || (tone === 'fault' ? 'var(--error-text)' : PRI)}>{typ(text, p)}</Txt>
      {isNew && <NewTag x={x0 + W - 4} y={y - H / 2 - 2} o={1} />}
    </g>
  )
}
const tagW = (text, s = 19, mono, glyph) => (mono ? monoW(text, s) : boldW(text, s)) + 24 + (glyph ? 28 : 0)
// a small "NEW" tag (text-primary outline): x, y = its bottom-right corner area
function NewTag({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x - 54} y={y - 24} width="54" height="26" rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      <Txt x={x - 27} y={y - 4} s={19} w={900} fill={PRI}>NEW</Txt>
    </g>
  )
}
// an opaque card
function Card({ x0, y0, x1, y1, o = 1, title, titleO = 1, ts = 20, hi = 0, stroke = 'var(--border)', dash, children, obj = 'card', rx = 12 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj={obj}>
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, rx)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={rx} fill="var(--surface)" stroke={stroke} strokeWidth="2" strokeDasharray={dash ? '7 6' : undefined} />
      {title && <Txt x={x0 + 16} y={y0 + 28} s={ts} w={800} anchor="start" o={titleO}>{title}</Txt>}
      {children}
    </g>
  )
}
// a mono text run with an optional amber strike (0..1), drawn start-anchored
function Mono({ x, y, text, s = 19, o = 1, fill = PRI, anchor = 'start', w = 700, p = 1, strike = 0, halo }) {
  if (o <= 0.001 || !text) return null
  const shown = typ(text, p)
  const W = monoW(shown, s)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - monoW(text, s) : x - monoW(text, s) / 2
  return (
    <g opacity={o}>
      {halo ? <Lt x={x0} y={y} s={s} w={w} anchor="start" mono fill={fill}>{shown}</Lt> : <Txt x={x0} y={y} s={s} w={w} anchor="start" mono fill={fill}>{shown}</Txt>}
      {strike > 0.001 && <line x1={x0 - 2} y1={y - s * 0.32} x2={x0 - 2 + (W + 4) * clamp(strike)} y2={y - s * 0.32} stroke={WARN} strokeWidth="3" strokeLinecap="round" />}
    </g>
  )
}
// a packet chip with up to three lines (lab / address / port) whose lines can strike + retype in place. Built on
// np-1-3 PktChip (w 220). lines: { lab, ip, port } each a string or { text, p, warn, glow, old, strike, newP }
function Pkt3({ x, y, lab, ip, port, o = 1, glow = 0, check = 0, cross = 0, q = 0, qLeft, w = PKW }) {
  if (o <= 0.001) return null
  const L = v => (v == null ? { text: '' } : typeof v === 'string' ? { text: v } : v)
  const lb = L(lab), a = L(ip), b = L(port)
  const x0 = x - w / 2, tx = x0 + 12
  const row = (v, yy, labRow) => {
    const strikeK = clamp(v.strike || 0)
    const oldO = v.old ? ((v.newP || 0) > 0.001 ? 0 : 1) : 0
    return (
      <g>
        {v.glow > 0.001 && <rect x={tx - 5} y={yy - 19} width={monoW(v.text || v.old || '', 19) + 10} height={26} rx="5" fill={WARN} opacity={0.34 * clamp(v.glow)} />}
        {v.old && oldO > 0.001 && <Mono x={tx} y={yy} text={v.old} o={oldO} strike={strikeK} fill={labRow ? SEC : PRI} />}
        {(!v.old || (v.newP || 0) > 0.001) && <Txt x={tx} y={yy} s={19} w={labRow ? 800 : 700} mono={!labRow} anchor="start" fill={v.warn ? 'var(--warning)' : labRow ? SEC : PRI}>{typ(v.text, v.old ? clamp(v.newP || 0) : dflt(v.p))}</Txt>}
      </g>
    )
  }
  return (
    <g opacity={o}>
      <PktChip x={x} y={y} w={w} lab="" ip="" port="" glow={glow} />
      {row(lb, y - 15, true)}
      {row(a, y + 7)}
      {row(b, y + 29)}
      {check > 0.001 && <Check x={x0 + w - 16} y={y - 34} s={0.9} o={check} />}
      {cross > 0.001 && <XBadge x={qLeft ? x0 + 16 : x0 + w - 16} y={y - 34} s={0.9} o={cross} />}
      {q > 0.001 && <QPill x={qLeft ? x0 - 22 : x0 + w + 22} y={y - 10} o={q} />}
    </g>
  )
}
function QPill({ x, y, o = 1, s = 1, tone = WARN }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-15" y="-15" width="30" height="30" rx="15" fill="var(--surface)" stroke={tone} strokeWidth="2.4" />
      <text x="0" y="7" fontSize="20" fontWeight="900" textAnchor="middle" fill={PRI}>?</text>
    </g>
  )
}
// a small one/two-line chip (KIT Chip look) — lines: [{ text, mono, fill, p }]; x, y = centre
function MiniChip({ x, y, lines = [], o = 1, glow = 0, check = 0, w, anchor = 'middle' }) {
  if (o <= 0.001) return null
  const W = w || Math.max(...lines.map(l => (l.mono ? monoW(l.text) : boldW(l.text))), 40) + 24
  const H = 14 + lines.length * 24
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o} data-obj="chip">
      {glowR(x0, y - H / 2, W, H, glow, 10)}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      {lines.map((l, i) => <Txt key={i} x={x0 + 12} y={y - H / 2 + 26 + i * 24} s={19} w={l.mono ? 700 : 800} mono={l.mono} anchor="start" fill={l.fill || PRI}>{typ(l.text, dflt(l.p))}</Txt>)}
      {check > 0.001 && <Check x={x0 + W} y={y - H / 2} s={0.85} o={check} />}
    </g>
  )
}

// ====================================================================================================================
// TwoDoors — R1's world (the clinic file): `map` (nat-why) and `pat` (pat-table, nat-limits)
// ====================================================================================================================
// Node ids: cloud, WebHost, BackupISP, ISP, modem, R1, SW1, FrontDesk, ExamRoom, Records.
// Link ids: main (R1–ISP), backup (R1–modem–BackupISP), ispNet (ISP–cloud), bkNet (BackupISP–cloud), web (cloud–WebHost),
// lan (R1–SW1), fd / er / rec (SW1 or R1 → each PC). `pat` has no SW1, no providers; on the phone no cloud (R1–WebHost).
const N = (type, x, y, s, name, sub) => ({ type, x, y, s, name, sub })
export function doorsGeo(P, layout = 'map') {
  if (layout === 'pat') {
    const nodes = P ? {
      FrontDesk: N('pc', 90, 100, 0.9, [90, 148, 'middle']),
      ExamRoom: N('pc', 90, 220, 0.9, [90, 268, 'middle']),
      Records: N('server', 196, 236, 0.7, [196, 286, 'middle']),
      R1: N('router', 270, 160, 0.9, [270, 210, 'middle']),
      WebHost: N('server', 460, 160, 0.8, [460, 214, 'middle']),
    } : {
      FrontDesk: N('pc', 80, 330, 1, [40, 382, 'start']),
      ExamRoom: N('pc', 80, 450, 1, [40, 502, 'start']),
      Records: N('server', 200, 450, 0.85, [200, 502, 'middle']),
      R1: N('router', 330, 390, 1, [330, 442, 'middle']),
      cloud: N('cloud', 640, 390, 1, [640, 446, 'middle']),
      WebHost: N('server', 860, 390, 1, [860, 448, 'middle']),
    }
    const links = P ? {
      fd: ['FrontDesk', 'R1'], er: ['ExamRoom', 'R1'], rec: ['Records', 'R1'], backup: ['R1', 'WebHost'],
    } : {
      fd: ['FrontDesk', 'R1'], er: ['ExamRoom', 'R1'], rec: ['Records', 'R1'], backup: ['R1', 'cloud'], web: ['cloud', 'WebHost'],
    }
    return {
      layout, P, nodes, links,
      boundary: P ? { x: 350, y0: 70, y1: 250, inside: [340, 84, 'end'], outside: [360, 84, 'start'] }
        : { x: 430, y0: 270, y1: 510, inside: [420, 500, 'end'], outside: [440, 500, 'start'] },
      park: P ? [270, 300] : [316, 296],
      wait: P ? [404, 220] : [630, 300],
      flowY: P ? 160 : 390,
    }
  }
  const nodes = P ? {
    cloud: N('cloud', 190, 100, 0.8),
    WebHost: N('server', 420, 98, 0.8, [392, 90, 'end'], [392, 118, 'end']),
    BackupISP: N('router', 110, 190, 0.8, [110, 162, 'middle']),
    modem: N('modem', 150, 210, 0.5),
    ISP: N('router', 430, 190, 0.8, [458, 197, 'start']),
    R1: N('router', 270, 270, 0.9, [236, 277, 'end']),
    SW1: N('switch', 270, 330, 0.8, [220, 337, 'end']),
    FrontDesk: N('pc', 110, 400, 0.9, [110, 436, 'middle']),
    ExamRoom: N('pc', 270, 400, 0.9, [270, 436, 'middle']),
    Records: N('server', 430, 398, 0.7, [430, 436, 'middle']),
  } : {
    cloud: N('cloud', 320, 106, 0.8),
    WebHost: N('server', 500, 80, 1, [500, 140, 'middle'], [480, 164, 'start']),
    BackupISP: N('router', 190, 180, 1, [158, 187, 'end']),
    modem: N('modem', 242, 216, 0.5),
    ISP: N('router', 450, 180, 1, [416, 186, 'end']),
    R1: N('router', 320, 270, 1, [360, 278, 'start']),
    SW1: N('switch', 320, 350, 1, [258, 357, 'end']),
    FrontDesk: N('pc', 170, 440, 1, [170, 482, 'middle']),
    ExamRoom: N('pc', 320, 440, 1, [320, 482, 'middle']),
    Records: N('server', 470, 440, 0.85, [470, 482, 'middle']),
  }
  return {
    layout, P, nodes,
    links: { main: ['R1', 'ISP'], backup: ['R1', 'modem', 'BackupISP'], ispNet: ['ISP', 'cloud'], bkNet: ['BackupISP', 'cloud'], web: ['cloud', 'WebHost'], lan: ['R1', 'SW1'], fd: ['SW1', 'FrontDesk'], er: ['SW1', 'ExamRoom'], rec: ['SW1', 'Records'] },
    boundary: P ? { y: 238, x0: 24, x1: 516, outside: [280, 226, 'middle'], inside: [346, 266, 'start'] }
      : { y: 236, x0: 40, x1: 600, outside: [40, 226, 'start'], inside: [40, 258, 'start'] },
    park: P ? [406, 276] : [488, 318],
    parkWeb: P ? [406, 276] : [760, 90],
    tags: P ? { main: [338, 210, 'middle'], backup: [40, 274, 'start'], backup2: [40, 300, 'start'], file: [236, 300, 'end'], floating: [24, 470, 'start'] }
      : { main: [332, 206, 'middle'], backup: [268, 272, 'end'], backup2: [268, 298, 'end'], file: [360, 304, 'start'], floating: [400, 262, 'start'] },
  }
}
const RIM = { pc: [32, 26], switch: [54, 20], router: [28, 28], server: [24, 34], cloud: [56, 28], modem: [20, 14] }
// distance from a node's centre to its outline toward (dx, dy)
function rimDist(n, dx, dy) {
  const [hw, hh] = (RIM[n.type] || [28, 28]).map(v => v * (n.s || 1))
  const L = Math.hypot(dx, dy) || 1
  if (n.type === 'router') return hw + 2
  const k = Math.min(Math.abs(dx) > 1e-6 ? hw / Math.abs(dx) : Infinity, Math.abs(dy) > 1e-6 ? hh / Math.abs(dy) : Infinity)
  return k * L + 2
}
// a link segment between two nodes, clipped at both outlines
function segBetween(a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1
  const ra = rimDist(a, dx, dy), rb = rimDist(b, -dx, -dy)
  return [[a.x + (dx / L) * ra, a.y + (dy / L) * ra], [b.x - (dx / L) * rb, b.y - (dy / L) * rb]]
}
export function doorPoint(G, id) { const n = G.nodes[id]; return n ? [n.x, n.y] : null }
// props: layout; nodes { id: { o, hi, name (override), nameO, sub, subO, addr, addrO, addrP, addrHi, dark, glyph } };
// links { id: { o, p, hi, cut (red ✕), grey, flow, dir } }; boundary { o, p, labelsO, inside, outside, top }; children
// (drawn above the map). Unnamed nodes draw no label (nameO defaults to 0).
export function TwoDoors({ P, t = 0, reduced, layout = 'map', o = 1, nodes = {}, links = {}, boundary, children }) {
  if (o <= 0.001) return null
  const G = doorsGeo(P, layout)
  const nd = id => ({ o: 1, ...(nodes[id] || {}) })
  const lk = id => ({ o: 1, ...(links[id] || {}) })
  const lines = []
  Object.entries(G.links).forEach(([id, ids]) => {
    const L = lk(id)
    if (L.o <= 0.001) return
    const segs = []
    for (let i = 1; i < ids.length; i++) {
      const a = G.nodes[ids[i - 1]], b = G.nodes[ids[i]]
      if (!a || !b) return
      segs.push(segBetween(a, b))
    }
    if (ids.some(n => nd(n).o <= 0.001)) return
    const oo = L.o * Math.min(...ids.map(n => Math.max(nd(n).o, 0.35)))
    segs.forEach((sg, k) => lines.push(
      <Link key={`${id}${k}`} a={sg[0]} b={sg[1]} t={t} reduced={reduced} ra={0} rb={0} o={oo} p={dflt(L.p)} hi={L.hi || 0}
        cut={k === Math.floor((segs.length - 1) / 2) ? L.cut || 0 : 0} grey={L.grey || 0} flow={L.flow || 0} dir={L.dir || 1} dashed={L.dashed} />,
    ))
  })
  const B = boundary && G.boundary
  return (
    <g opacity={o}>
      {lines}
      {B && dflt(boundary.o) > 0.001 && (
        <g opacity={dflt(boundary.o)}>
          {G.layout === 'pat'
            ? <line x1={B.x} y1={boundary.top ?? B.y0} x2={B.x} y2={mix(boundary.top ?? B.y0, B.y1, dflt(boundary.p))} stroke={PRI} strokeWidth="2.4" strokeDasharray="9 7" />
            : <line x1={B.x0} y1={B.y} x2={mix(B.x0, B.x1, dflt(boundary.p))} y2={B.y} stroke={PRI} strokeWidth="2.4" strokeDasharray="9 7" />}
          <Lt x={B.inside[0]} y={B.inside[1]} s={19} w={800} anchor={B.inside[2]} o={dflt(boundary.inside) * dflt(boundary.labelsO)}>inside</Lt>
          <Lt x={B.outside[0]} y={B.outside[1]} s={19} w={800} anchor={B.outside[2]} o={dflt(boundary.outside) * dflt(boundary.labelsO)}>outside</Lt>
        </g>
      )}
      {Object.entries(G.nodes).map(([id, n]) => {
        const v = nd(id)
        if (v.o <= 0.001) return null
        const name = v.name ?? id
        return (
          <g key={id}>
            <Dev type={n.type} x={n.x} y={n.y} s={n.s} t={t} reduced={reduced} o={v.o} hi={v.hi || 0} dark={v.dark || 0} />
            {n.name && <Lt x={n.name[0]} y={n.name[1]} s={P ? 19 : 20} w={700} anchor={n.name[2]} o={dflt(v.nameO, 0) * Math.max(v.o, 0.0)}>{name}</Lt>}
            {n.sub && v.sub && <Lt x={n.sub[0]} y={n.sub[1]} s={19} w={600} anchor={n.sub[2]} fill={SEC} o={dflt(v.subO, 0)}>{v.sub}</Lt>}
            {v.addr && (v.addrO ?? 0) > 0.001 && (
              <g>
                {v.addrHi > 0.001 && <rect x={(v.addrAt || n.sub || n.name)[2] === 'end' ? (v.addrAt || n.sub)[0] - monoW(v.addr) - 5 : (v.addrAt || n.sub || n.name)[0] - 5} y={(v.addrAt || [0, (n.sub || n.name)[1] + 24])[1] - 19} width={monoW(v.addr) + 10} height="26" rx="5" fill={WARN} opacity={0.34 * v.addrHi} />}
                <Lt x={(v.addrAt || n.sub || n.name)[0]} y={(v.addrAt || [0, (n.sub || n.name)[1] + 24])[1]} s={19} w={700} mono anchor={(v.addrAt || n.sub || n.name)[2]} o={v.addrO}>{typ(v.addr, dflt(v.addrP))}</Lt>
              </g>
            )}
            {v.glyph}
          </g>
        )
      })}
      {children}
    </g>
  )
}

// ====================================================================================================================
// NatWords — the 2 × 2 grid (rows inside / outside × columns local / global)
// ====================================================================================================================
function natWordsGeo(P) {
  return P
    ? { lx: 98, cx: [104, 304], cw: 200, hy: 486, rows: [494, 560], rh: 66, vs: 20, vdy: 28, sdy: 54 }
    : { lx: 586, cx: [592, 756], cw: 164, hy: 282, rows: [290, 370], rh: 80, vs: 19, vdy: 34, sdy: 62 }
}
// cells { il, ig, ol, og: { text, p, sub, subP, o, hi, frameHi } }; rowO [inside, outside]; colO [local, global]
function NatWords({ P, o = 1, frameO = 1, frameP = 1, rowO = [0, 0], colO = [0, 0], rowHi = [0, 0], colHi = [0, 0], cells = {} }) {
  if (o <= 0.001) return null
  const G = natWordsGeo(P)
  const key = (r, c) => ['il', 'ig', 'ol', 'og'][r * 2 + c]
  return (
    <g opacity={o} data-obj="nat words">
      {[0, 1].map(c => (
        <g key={c}>
          {(colHi[c] || 0) > 0.001 && <rect x={G.cx[c] + G.cw / 2 - 42} y={G.hy - 21} width={84} height={28} rx="8" fill={WARN} opacity={0.32 * colHi[c]} />}
          <Lt x={G.cx[c] + G.cw / 2} y={G.hy} s={P ? 19 : 20} w={800} o={colO[c]}>{c ? 'global' : 'local'}</Lt>
        </g>
      ))}
      {[0, 1].map(r => (
        <g key={r}>
          {rowHi[r] > 0.001 && <rect x={G.lx - (P ? 76 : 70)} y={G.rows[r] + G.rh / 2 - 18} width={P ? 80 : 74} height="30" rx="8" fill={WARN} opacity={0.3 * rowHi[r]} />}
          <Txt x={G.lx} y={G.rows[r] + G.rh / 2 + 7} s={P ? 19 : 20} w={800} anchor="end" o={rowO[r]}>{r ? 'outside' : 'inside'}</Txt>
        </g>
      ))}
      {[0, 1].map(r => [0, 1].map(c => {
        const v = cells[key(r, c)] || {}
        const x0 = G.cx[c], y0 = G.rows[r]
        const fh = v.frameHi || 0, hi = v.hi || 0
        return (
          <g key={`${r}${c}`} opacity={frameO}>
            {(fh > 0.001 || hi > 0.001) && <rect x={x0 - 4} y={y0 - 4} width={G.cw + 8} height={G.rh + 8} rx="10" fill={WARN} opacity={0.3 * Math.max(fh, hi)} />}
            <rect x={x0 + 2} y={y0 + 2} width={G.cw - 4} height={G.rh - 4} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2"
              pathLength="1" strokeDasharray={frameP < 0.999 ? `${frameP} 1` : undefined} />
            {v.text && <Txt x={x0 + G.cw / 2} y={y0 + G.vdy} s={G.vs} w={700} mono o={dflt(v.o)}>{typ(v.text, dflt(v.p))}</Txt>}
            {(v.subHi || 0) > 0.001 && <rect x={x0 + 14} y={y0 + G.sdy - 19} width={G.cw - 28} height={26} rx="6" fill={WARN} opacity={0.35 * v.subHi} />}
            {v.sub && <Txt x={x0 + G.cw / 2} y={y0 + G.sdy} s={19} w={600} fill={SEC} o={dflt(v.o)}>{typ(v.sub, dflt(v.subP))}</Txt>}
          </g>
        )
      }))}
    </g>
  )
}

// ====================================================================================================================
// nat-why
// ====================================================================================================================
function NatWhy({ A, P }) {
  const b = A.b, t = A.t
  const G = doorsGeo(P, 'map')
  const nd = G.nodes
  const pt = id => [nd[id].x, nd[id].y]
  // the dock chip: card 2 of the board, from "Job"
  const dock = <DockChip P={P} text="Backup line · PCs: no replies" red="no replies" mark="fault" p={tp(A, 'job0', 'Backup line · PCs: no replies')} o={fi(A, 'job0', 0.3)} />
  // ---- b0 ----
  const fileO = fi(A, 'file0') * fo(A, 'source1')
  const floatO = fi(A, 'floating0') * fo(A, 'source1')
  const mainTagO = fi(A, 'mainline') * (P ? fo(A, 'out0', 0.3) : 1), bkTagO = fi(A, 'bkline')
  const down = A.p('down0', 0.4)
  // the request: a one-line chip beside FrontDesk (b0), runs the backup path to WebHost and parks beside it; it becomes
  // the three-line packet on "source" (b1) and fades on "thinking" (b2)
  const fdBeside = P ? [186, 358] : [246, 398]
  const reqPath = P
    ? [fdBeside, pt('SW1'), pt('R1'), pt('modem'), pt('BackupISP'), pt('cloud'), pt('WebHost'), G.parkWeb]
    : [fdBeside, pt('SW1'), pt('R1'), pt('modem'), pt('BackupISP'), [330, 124], G.parkWeb]
  const run0 = A.p('out0', 1.2, 0, easeInOut)
  const reqAt = b === 0 ? along(reqPath, run0) : G.parkWeb
  const big = b >= 1 ? fi(A, 'source1', 0.3) : 0
  const reqO = b === 0 ? fi(A, 'request0', 0.35) : b === 1 ? 1 : b === 2 ? fo(A, 'thinking2', 0.4) : 0
  const srcText = 'src 192.168.10.11'
  const reqIp = { text: srcText, p: tp(A, 'source1', srcText), warn: A.p('private1', 0.3) > 0.5, glow: pk(A, 'private1', 0.9) }
  // b1: the reply runs WebHost → cloud → the backup provider, stops beside it and is lost
  // a one-line reply chip runs WebHost → cloud → down the backup provider's link and dies on that link, right of BackupISP
  const repStop = P ? [246, 164] : [300, 150]
  const replyPath = [P ? [330, 150] : pt('WebHost'), pt('cloud'), repStop]
  const repK = A.p('inet1', 1.2, 0, easeInOut)
  const repAt = along(replyPath, repK)
  const repO = b === 1 ? fi(A, 'replies1', 0.35) : b === 2 ? fo(A, 'thinking2', 0.4) : 0
  const repX = b === 1 ? fi(A, 'lost1', 0.25) : b === 2 ? 1 : 0
  const repQ = b === 1 ? fi(A, 'route1', 0.3) * fo(A, 'lost1', 0.3) : 0
  // right-panel tags: b1 private; b2 the Lab 5 shortcut
  const privO = b === 1 ? fi(A, 'private1') : b === 2 ? fo(A, 'thinking2', 0.3) : 0
  const lab5O = b === 2 ? fi(A, 'five1', 0.3) : b === 3 ? fo(A, 'own2') : 0
  const cutO = b === 2 ? fi(A, 'shortcut2', 0.3) : b === 3 ? fo(A, 'own2') : 0
  const realO = b === 2 ? fi(A, 'real1', 0.3) : b === 3 ? fo(A, 'own2') : 0
  const natQO = b === 2 ? fi(A, 'nat2', 0.3) : b === 3 ? fo(A, 'own2') : 0
  // b3: R1's own address
  const docO = b === 3 ? fi(A, 'documentation2') : b === 4 ? fo(A, 'fix3') : 0
  const pubP = tp(A, 'pub2', '= stand-ins for public IPs')
  // R1's own packet goes out to the cloud on "connected" and its reply comes back home to R1 (✓ on "home")
  const ownChipO = b === 3 ? fi(A, 'sends2', 0.35) * fo(A, 'home2', 0.3, 0.6) : 0
  const tripOut = A.p('connected2', 1.0, 0, easeInOut), tripBack = A.p('connected2', 1.2, 1.4, easeInOut)
  const tripPath = [G.park, pt('R1'), pt('modem'), pt('BackupISP'), pt('cloud')]
  const tripAt = tripBack > 0 ? along([...tripPath].reverse(), tripBack) : along(tripPath, tripOut)
  const tripIsReply = tripBack > 0
  // b4: the rewrite AT R1
  const fdHome = P ? [128, 384] : [170, 426]
  const outPt = pt('BackupISP')
  let c3 = null
  if (b === 4) {
    const toR1 = A.p('fix3', 0.9, 0.2, easeInOut)
    const goOut = A.p('replies3', 0.6, 0, easeInOut), comeBack = A.p('replies3', 0.6, 0.7, easeInOut)
    const home = A.p('translation3', 0.8, 0, easeInOut)
    const isReply = comeBack > 0
    const at = home > 0 ? along([G.park, pt('R1'), pt('SW1'), fdHome], home)
      : isReply ? lerp2(outPt, G.park, comeBack)
        : goOut > 0 ? lerp2(G.park, outPt, goOut) : lerp2(fdHome, G.park, toR1)
    const o3 = fi(A, 'fix3', 0.3) * (goOut > 0 && !isReply ? 1 - clamp((goOut - 0.6) / 0.4) : 1) * (isReply ? clamp(comeBack * 3) : 1) * fo(A, 'translation3', 0.3, 1.0)
    c3 = isReply
      ? <Pkt3 x={at[0]} y={at[1]} o={o3} lab="reply" ip={{ text: 'to 192.168.10.11', old: 'to 192.0.2.2', strike: A.p('rwb3', 0.5), newP: A.p('rwb3', 0.6, 0.5, lin), warn: A.p('rwb3', 0.3, 0.5) > 0.5 }} check={fi(A, 'translation3', 0.3, 0.7)} />
      : <Pkt3 x={at[0]} y={at[1]} o={o3} lab="request" ip={{ text: 'src 192.0.2.2', old: srcText, strike: A.p('rewrites3', 0.5), newP: A.p('come3', 0.6, 0, lin), warn: A.p('come3', 0.3) > 0.5 }} />
  }
  const natO = fi(A, 'nat3', 0.3)
  // b5–b7: the boundary and NatWords
  const bdO = fi(A, 'inside4')
  const wordsO = b === 7 ? 1 - 0.3 * fi(A, 'table7', 0.5) : 1
  const igHi = pk(A, 'most5', 1.1) + (b === 7 ? fi(A, 'trip7', 0.3) * fo(A, 'whose7', 0.5) : 0)
  const words = (
    <NatWords P={P} o={fi(A, 'own4', 0.3) * wordsO} frameP={A.p('own4', 0.8)} rowO={[fi(A, 'inside4'), fi(A, 'outside4')]} colO={[fi(A, 'local4'), fi(A, 'global4')]}
      rowHi={[pk(A, 'inside4', 1), pk(A, 'outside4', 1)]}
      colHi={[0, pk(A, 'ig7', 1.2)]}
      cells={{
        il: { text: '192.168.10.11', p: tp(A, 'real4', '192.168.10.11'), sub: 'real address', subP: tp(A, 'real4', 'real address', 0.4), hi: pk(A, 'most5', 1.1) },
        ig: { text: '192.0.2.2', p: tp(A, 'appears4', '192.0.2.2'), sub: 'seen outside', subP: tp(A, 'appears4', 'seen outside', 0.4), hi: igHi, subHi: pk(A, 'sees7', 1.4) },
        og: { text: '198.51.100.10', p: tp(A, 'global5', '198.51.100.10'), sub: 'server’s real', subP: tp(A, 'global5', 'server’s real', 0.4) },
        ol: { text: '198.51.100.10', p: tp(A, 'same5', '198.51.100.10'), sub: 'usually same', subP: tp(A, 'same5', 'usually same', 0.4), frameHi: pk(A, 'local5', 1.2) },
      }} />
  )
  // b7: the mix-up notes
  let mix7 = null
  if (b === 7) {
    const arrO = fi(A, 'belongs7', 0.3) * fo(A, 'front7', 0.4)
    const a0 = P ? [404, 527] : [838, 330], a1 = P ? [240, 132] : [610, 156]
    const ak = A.p('belongs7', 0.7, 0, easeInOut)
    const aEnd = lerp2(a0, a1, ak)
    const wO = fi(A, 'whose7', 0.3), lO = fi(A, 'looking7', 0.3)
    const wHi = pk(A, 'whose7', 1.2), lHi = pk(A, 'looking7', 1.2)
    mix7 = (
      <g>
        <g opacity={arrO}>
          <line x1={a0[0]} y1={a0[1]} x2={aEnd[0]} y2={aEnd[1]} stroke={WARN} strokeWidth="3" strokeDasharray="8 7" strokeLinecap="round" />
          <QPill x={aEnd[0]} y={aEnd[1]} o={clamp(ak * 2 - 1)} />
        </g>
        {P ? (
          <g>
            <g opacity={wO * (1 - lO)}>
              {glowR(20, 442, boldW('whose device? ↓') + 8, 26, wHi, 6)}
              <Txt x={24} y={462} s={19} w={700} anchor="start">whose device? ↓</Txt>
            </g>
            <g opacity={lO}>
              {glowR(196, 442, boldW('who’s looking? ↓') + 8, 26, lHi, 6)}
              <Txt x={200} y={462} s={19} w={700} anchor="start">who’s looking? ↓</Txt>
            </g>
          </g>
        ) : (
          <g>
            <g opacity={wO}>
              {wHi > 0.001 && <rect x={492} y={286} width={16} height={168} rx="6" fill={WARN} opacity={0.3 * wHi} />}
              <path d="M 508 292 L 500 292 L 500 448 L 508 448" fill="none" stroke={PRI} strokeWidth="2.4" />
              <Lt x={494} y={362} s={19} w={700} anchor="end">whose</Lt>
              <Lt x={494} y={386} s={19} w={700} anchor="end">device?</Lt>
            </g>
            <g opacity={lO}>
              {lHi > 0.001 && <rect x={588} y={252} width={336} height={16} rx="6" fill={WARN} opacity={0.3 * lHi} />}
              <path d="M 594 268 L 594 260 L 918 260 L 918 268" fill="none" stroke={PRI} strokeWidth="2.4" />
              <Lt x={756} y={248} s={19} w={700}>who’s looking?</Lt>
            </g>
          </g>
        )}
      </g>
    )
  }
  const whO = fi(A, 'webhost0')
  const r1Hi = pk(A, 'own2', 1.2) + pk(A, 'nat3', 1)
  const bkHi = pk(A, 'included1', 1.1) + pk(A, 'provider2', 1.1) + pk(A, 'connected2', 1.2)
  const T = G.tags
  const R1 = pt('R1')
  const whAddr = fi(A, 'wh2', 0.2)
  const mainMid = lerp2(pt('R1'), pt('ISP'), 0.5)
  return (
    <g>
      <TwoDoors P={P} t={t} reduced={A.reduced} layout="map"
        nodes={{
          cloud: { o: 1 },
          WebHost: { o: 1, hi: pk(A, 'webhost0', 1) + pk(A, 'servers5', 1.2), nameO: whO, sub: 'web server', subO: fi(A, 'srv0') * (P ? 1 - whAddr : 1), addr: '198.51.100.10', addrO: whAddr, addrP: tp(A, 'wh2', '198.51.100.10'), addrHi: pk(A, 'pub2', 1.2), addrAt: P ? [392, 118, 'end'] : [480, 188, 'start'] },
          BackupISP: { o: mix(0.7, 1, fi(A, 'bkline')), nameO: fi(A, 'bkline'), hi: bkHi },
          ISP: { o: mix(0.7, 1, fi(A, 'mainline')), nameO: fi(A, 'mainline'), hi: pk(A, 'given1', 1.2) },
          modem: { o: 1 },
          R1: { o: 1, nameO: fi(A, 'r10'), hi: r1Hi },
          SW1: { o: 0.7 },
          FrontDesk: { o: 1, nameO: fi(A, 'front0'), hi: pk(A, 'front0', 1.1) + pk(A, 'front7', 1.2) },
          ExamRoom: { o: 0.7 }, Records: { o: 0.7 },
        }}
        links={{
          main: { hi: pk(A, 'mainline', 1.1) + 0.6 * pk(A, 'worked1', 1.2), cut: down, grey: down },
          backup: { hi: pk(A, 'bkline', 1.1) + pk(A, 'connected2', 1.2) },
        }}
        boundary={{ o: bdO, p: A.p('inside4', 0.7), inside: fi(A, 'inside4'), outside: fi(A, 'outside4') }}
      >
        {/* link tags */}
        <Tag x={T.main[0]} y={T.main[1]} anchor={T.main[2]} text="main" o={mainTagO} hi={pk(A, 'mainline', 1.1)} />
        <Tag x={T.backup[0]} y={T.backup[1]} anchor={T.backup[2]} text="backup" o={bkTagO} hi={pk(A, 'bkline', 1.1)} />
        <Tag x={T.backup2[0]} y={T.backup2[1] + (P ? 4 : 6)} anchor={T.backup2[2]} text="G0/2 192.0.2.2" mono p={tp(A, 'link2', 'G0/2 192.0.2.2')} o={fi(A, 'link2', 0.2)} hi={pk(A, 'pub2', 1.2)} />
        {/* b0 tags at R1 */}
        <Lt x={T.file[0]} y={T.file[1]} s={19} w={700} anchor={T.file[2]} fill={SEC} o={fileO}>clinic file</Lt>
        <Tag x={T.floating[0]} y={T.floating[1]} anchor={T.floating[2]} text="floating static ✓" tone="neutral" o={floatO} />
        {/* b2: the main line would need NAT too */}
        <Tag x={P ? 448 : mainMid[0] + 43} y={P ? 264 : mainMid[1] + 31} anchor={P ? 'end' : 'middle'} text="NAT?" dash tone="warn" o={natQO} hi={pk(A, 'nat2', 0.8)} />
        {/* NAT pill on R1 (b4) */}
        {natO > 0.001 && <Tag x={R1[0] + (P ? 30 : 36)} y={R1[1] + (P ? 28 : 34)} anchor="start" text="NAT" tone="neutral" glyph={<Glyph kind="nat" c={PRI} />} o={natO} hi={pk(A, 'nat3', 0.6)} />}
      </TwoDoors>
      {/* b3: R1's own chip round trip */}
      <MiniChip x={b === 3 ? tripAt[0] : G.park[0]} y={b === 3 ? tripAt[1] : G.park[1]} lines={tripIsReply ? [{ text: 'reply' }, { text: 'to 192.0.2.2', mono: true }] : [{ text: 'R1’s own' }, { text: 'from 192.0.2.2', mono: true }]} o={ownChipO} check={fi(A, 'home2', 0.3)} />
      {/* the request (b0–b2) and the reply (b1–b2) */}
      {b <= 2 && <MiniChip x={reqAt[0]} y={reqAt[1]} lines={[{ text: 'request' }]} o={reqO * (1 - big)} />}
      {b >= 1 && b <= 2 && <Pkt3 x={reqAt[0]} y={reqAt[1]} o={reqO * big} lab="request" ip={reqIp} check={fi(A, 'there1', 0.3)} />}
      {b >= 1 && b <= 2 && <MiniChip x={repAt[0]} y={repAt[1]} lines={[{ text: 'reply → .10.11' }]} o={repO} />}
      {b >= 1 && b <= 2 && <XBadge x={repAt[0] + 70} y={repAt[1] - 19} s={0.8} o={repX * repO} />}
      {b >= 1 && b <= 2 && <QPill x={repAt[0] + 70} y={repAt[1] - 22} o={repQ} />}
      {b === 1 && burst(A, 'lost1', repAt[0] + 70, repAt[1] - 19, 22, FAULT)}
      {c3}
      {/* right panel */}
      {P ? (
        <g>
          <Tag x={24} y={500} text="private (RFC 1918)" tone="warn" o={privO} hi={pk(A, 'private1', 1)} />
          <g opacity={lab5O}>
            <Tag x={24} y={500} text="Lab 5: the main ISP" tone="warn" />
            <Lt x={40} y={540} s={19} w={700} anchor="start">was given a route to the clinic</Lt>
          </g>
          <Tag x={40} y={566} text="lab shortcut" tone="warn" o={cutO} hi={pk(A, 'shortcut2', 1)} />
          <g opacity={realO}>
            <Lt x={40} y={604} s={19} w={700} anchor="start">real internet: no route</Lt>
            <Lt x={40} y={628} s={19} w={700} anchor="start" mono>to 192.168.x.x</Lt>
          </g>
          <g opacity={docO}>
            <Lt x={40} y={510} s={19} w={700} anchor="start">doc ranges (1.7) =</Lt>
            <Lt x={40} y={536} s={19} w={700} anchor="start">{typ('stand-ins for public IPs', pubP)}</Lt>
          </g>
        </g>
      ) : (
        <g>
          <Tag x={604} y={150} text="private (RFC 1918)" tone="warn" o={privO} hi={pk(A, 'private1', 1)} />
          <g opacity={lab5O}>
            <Tag x={640} y={214} text="Lab 5: the main ISP" tone="warn" />
            <Lt x={652} y={256} s={19} w={700} anchor="start">was given a route</Lt>
            <Lt x={652} y={280} s={19} w={700} anchor="start">to the clinic</Lt>
          </g>
          <Tag x={652} y={310} text="lab shortcut" tone="warn" o={cutO} hi={pk(A, 'shortcut2', 1)} />
          <g opacity={realO}>
            <Lt x={652} y={352} s={19} w={700} anchor="start">real internet: no route</Lt>
            <Lt x={652} y={376} s={19} w={700} anchor="start" mono>to 192.168.x.x</Lt>
          </g>
          <g opacity={docO}>
            <Lt x={640} y={258} s={19} w={700} anchor="start" mono>192.0.2.2, 198.51.100.10:</Lt>
            <Lt x={640} y={284} s={19} w={700} anchor="start">documentation ranges (1.7)</Lt>
            <Lt x={640} y={310} s={19} w={700} anchor="start">{typ('= stand-ins for public IPs', pubP)}</Lt>
          </g>
        </g>
      )}
      {words}
      {mix7}
      {dock}
    </g>
  )
}

// ====================================================================================================================
// NatKinds — three panels: static (one-to-one), dynamic (a pool of ten), PAT (many to one by port)
// ====================================================================================================================
function natKindsGeo(P) {
  if (P) return { panels: [[24, 76, 516, 250], [24, 262, 516, 436], [24, 448, 516, 622]] }
  return { panels: [[40, 84, 320, 470], [340, 84, 620, 470], [640, 84, 920, 470]] }
}
// a "public" address tile; text retypes via `alt` (0..1)
function PubTile({ x, y, w = 110, h = 40, text = 'public', alt, altP = 0, o = 1, hi = 0, fill }) {
  if (o <= 0.001) return null
  const showAlt = alt && altP > 0.001
  return (
    <g opacity={o}>
      {glowR(x - w / 2, y - h / 2, w, h, hi, 8)}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="8" fill={fill || 'var(--surface)'} stroke={PRI} strokeWidth="2.4" />
      {showAlt
        ? <Txt x={x} y={y + 7} s={20} w={700} mono>{typ(alt, altP)}</Txt>
        : <Txt x={x} y={y + 7} s={19} w={700} fill={SEC}>{text}</Txt>}
    </g>
  )
}
// the PAT panel's elbow arrow: across from the PC, then in to the tile
const convPts = (from, to, p) => partialPts([from, [to[0] - 12, from[1]], to], p)
function PathArrow({ pts, p = 1, o = 1, c = PRI, w = 3 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const L = pts.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0)
  const end = along(pts, p), prev = along(pts, Math.max(0, p - 4 / L))
  const ang = Math.atan2(end[1] - prev[1], end[0] - prev[0])
  const shown = [pts[0], ...pts.slice(1, -1).filter((q, i) => { let d = 0; for (let k = 0; k <= i; k++) d += Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]); return d / L < p }), end]
  return (
    <g opacity={o}>
      <path d={dOf(shown)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      {p > 0.98 && <path d={`M ${end[0]} ${end[1]} L ${end[0] - 11 * Math.cos(ang) - 6 * Math.sin(ang)} ${end[1] - 11 * Math.sin(ang) + 6 * Math.cos(ang)} L ${end[0] - 11 * Math.cos(ang) + 6 * Math.sin(ang)} ${end[1] - 11 * Math.sin(ang) - 6 * Math.cos(ang)} Z`} fill={c} />}
    </g>
  )
}
// a double-headed arrow
function DArrow({ x1, y1, x2, y2, o = 1, p = 1, c = PRI, w = 3, single }) {
  if (o <= 0.001 || p <= 0.001) return null
  const ex = mix(x1, x2, p), ey = mix(y1, y2, p)
  const a = Math.atan2(y2 - y1, x2 - x1)
  const head = (hx, hy, ang) => <path d={`M ${hx} ${hy} L ${hx - 11 * Math.cos(ang) - 6 * Math.sin(ang)} ${hy - 11 * Math.sin(ang) + 6 * Math.cos(ang)} L ${hx - 11 * Math.cos(ang) + 6 * Math.sin(ang)} ${hy - 11 * Math.sin(ang) - 6 * Math.cos(ang)} Z`} fill={c} />
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeLinecap="round" />
      {p > 0.98 && head(ex, ey, a)}
      {!single && p > 0.98 && head(x1, y1, a + Math.PI)}
    </g>
  )
}
// panels [{ o, hi, title, titleP, sub, subP, axisO }]; pic1 { o, server, user, userArrow, check, cost };
// pic2 { o, poolO, tilesO, nums, range, rangeP, demo (0..1 token out) , demoHi, filled (0..10), pcsO, inUse, eleventh, x11, ok11, released };
// pic3 { o, pcs, conv (0..1), ports, portHi [4], home, tileAlt, tileAltP, tag }
function NatKinds({ P, t = 0, reduced, o = 1, panels = [], pic1 = {}, pic2 = {}, pic3 = {} }) {
  if (o <= 0.001) return null
  const G = natKindsGeo(P)
  const pv = i => ({ o: 1, ...(panels[i] || {}) })
  const frames = G.panels.map(([x0, y0, x1, y1], i) => {
    const v = pv(i)
    const sc = haloPop(v.hi || 0)
    return (
      <g key={i} opacity={v.o} data-obj="panel">
        {(v.hi || 0) > 0.001 && <rect x={(x0 + x1) / 2 - ((x1 - x0) / 2 + 4) * sc} y={(y0 + y1) / 2 - ((y1 - y0) / 2 + 4) * sc} width={(x1 - x0 + 8) * sc} height={(y1 - y0 + 8) * sc} rx="14" fill="none" stroke={WARN} strokeWidth="3" opacity={clamp(v.hi)} />}
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill="none" stroke={v.title && (v.titleP ?? 1) > 0 ? SEC : 'var(--border)'} strokeWidth="2" strokeDasharray={v.title && (v.titleP ?? 0) > 0.001 ? undefined : '8 7'} opacity={dflt(v.outlineO)} />
        {v.title && <Txt x={x0 + 16} y={y0 + (P ? 30 : 34)} s={20} w={800} anchor="start">{typ(v.title, dflt(v.titleP))}</Txt>}
        {v.sub && <Txt x={P ? x1 - 16 : x0 + 16} y={y0 + (P ? 30 : 60)} s={19} w={600} anchor={P ? 'end' : 'start'} fill={SEC}>{typ(v.sub, dflt(v.subP))}</Txt>}
        <Txt x={P ? (i === 2 ? x1 - 16 : x0 + 16) : (x0 + x1) / 2} y={y1 - (P ? 12 : 16)} s={19} w={700} anchor={P ? (i === 2 ? 'end' : 'start') : 'middle'} fill={SEC} o={v.axisO || 0}>inside → public</Txt>
      </g>
    )
  })
  // ---- panel 1 ----
  const p1 = (() => {
    const v = pic1
    if (!(v.o > 0.001)) return null
    const [x0, y0] = G.panels[0]
    const dev = P ? [84, y0 + 78] : [x0 + 62, y0 + 170]
    const tile = P ? [238, y0 + 78] : [x0 + 196, y0 + 170]
    const user = P ? [396, y0 + 78] : [x0 + 196, y0 + 262]
    const srv = v.server || 0
    return (
      <g opacity={v.o}>
        <Dev type="pc" x={dev[0]} y={dev[1]} s={0.7} t={t} reduced={reduced} o={1 - srv} />
        <Dev type="server" x={dev[0]} y={dev[1]} s={0.75} t={t} reduced={reduced} o={srv} hi={v.check ? 0 : 0} />
        <Lt x={dev[0]} y={dev[1] + (P ? 48 : 52)} s={19} w={700} o={srv * (1 - (v.booking || 0))}>server</Lt>
        <Lt x={P ? 30 : x0 + 16} y={dev[1] + (P ? 48 : 52)} s={19} w={600} anchor="start" fill={SEC} o={v.booking || 0}>booking server</Lt>
        <DArrow x1={dev[0] + 32} y1={dev[1]} x2={tile[0] - 60} y2={tile[1]} p={v.arrow ?? 1} c={v.flow > 0.001 ? PRI : SEC} />
        <PubTile x={tile[0]} y={tile[1]} hi={v.flow || 0} />
        {(v.user || 0) > 0.001 && <Person x={user[0]} y={user[1]} o={v.user} />}
        {P
          ? <DArrow x1={user[0] - 24} y1={user[1]} x2={tile[0] + 60} y2={tile[1]} p={v.userArrow || 0} single />
          : <DArrow x1={user[0]} y1={user[1] - 24} x2={tile[0]} y2={tile[1] + 24} p={v.userArrow || 0} single />}
        <Check x={dev[0] + (P ? 30 : 34)} y={dev[1] - (P ? 26 : 34)} s={0.8} o={v.check || 0} />
        {P
          ? <Tag x={500} y={y0 + 126} anchor="end" text="1 public address per server" o={v.cost || 0} tone="neutral" />
          : (
            <g opacity={v.cost || 0}>
              <Lt x={x0 + 18} y={y0 + 310} s={19} w={700} anchor="start">1 public address</Lt>
              <Lt x={x0 + 18} y={y0 + 334} s={19} w={700} anchor="start">per server</Lt>
            </g>
          )}
      </g>
    )
  })()
  // ---- panel 2 ----
  const p2 = (() => {
    const v = pic2
    if (!(v.o > 0.001)) return null
    const [x0, y0] = G.panels[1]
    const tw_ = P ? 36 : 44, th = P ? 30 : 34, gap = P ? 4 : 8
    const px0 = P ? 292 : x0 + 14, py0 = P ? y0 + 44 : y0 + 118
    const tileAt = i => [px0 + (i % 5) * (tw_ + gap) + tw_ / 2, py0 + Math.floor(i / 5) * (th + 6) + th / 2]
    const filled = v.filled || 0
    const pcAt = i => (P ? [100 + i * 14, y0 + 108] : [x0 + 26 + i * 25.6, y0 + 222])
    const elevAt = P ? [246, y0 + 108] : [x0 + 48, y0 + 296]
    return (
      <g opacity={v.o}>
        <Txt x={P ? 40 : x0 + 16} y={P ? y0 + 70 : y0 + 96} s={20} w={700} mono anchor="start" o={v.rangeO ?? 1}>{typ('203.0.113.10 – .19', v.rangeP ?? 0)}</Txt>
        <g opacity={v.poolO || 0}>
          {Array.from({ length: 10 }, (_, i) => {
            const [cx, cy] = tileAt(i)
            const fk = clamp(filled - i) * (i === 0 ? 1 - (v.released || 0) + (v.ok11 || 0) : 1)
            return (
              <g key={i} opacity={mix(0.5, 1, v.tilesO || 0)}>
                {i === 0 && glowR(cx - tw_ / 2, cy - th / 2, tw_, th, v.demoHi || 0, 6)}
                <rect x={cx - tw_ / 2} y={cy - th / 2} width={tw_} height={th} rx="6" fill={fk > 0.001 ? tint('var(--text-primary)', Math.round(22 * fk)) : 'var(--surface)'} stroke={fk > 0.5 ? PRI : SEC} strokeWidth="2" />
                <Txt x={cx} y={cy + 7} s={19} w={700} mono o={v.nums || 0}>{`.${10 + i}`}</Txt>
              </g>
            )
          })}
        </g>
        {/* the borrow demo: a token (one tile) out to the first PC and back */}
        {(v.demoO || 0) > 0.001 && (() => {
          const a = tileAt(0), bpt = P ? [62, y0 + 84] : [x0 + 26, y0 + 210]
          const q = lerp2(a, bpt, v.demo || 0)
          return <rect x={q[0] - tw_ / 2} y={q[1] - th / 2} width={tw_} height={th} rx="6" fill={tint('var(--text-primary)', 22)} stroke={PRI} strokeWidth="2.4" opacity={v.demoO} />
        })()}
        {P ? (
          <g>
            <Dev type="pc" x={62} y={y0 + 108} s={0.6} t={t} reduced={reduced} o={v.pc0 || 0} hi={v.demoHi || 0} />
            {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={pcAt(i)[0]} cy={pcAt(i)[1] + 22} r="6" fill={clamp(filled - i) > 0.5 ? PRI : 'none'} stroke={PRI} strokeWidth="2" opacity={(v.pcsO || 0) * (i === 0 && v.released ? 1 - 0.6 * v.released : 1)} />)}
            <circle cx={elevAt[0]} cy={elevAt[1] + 22} r="6" fill={(v.ok11 || 0) > 0.5 ? PRI : 'none'} stroke={PRI} strokeWidth="2" opacity={v.eleventh || 0} />
            <Txt x={elevAt[0]} y={elevAt[1] + 50} s={19} w={700} o={v.eleventh || 0}>11th</Txt>
            <XBadge x={elevAt[0] + 22} y={elevAt[1] + 22} s={0.7} o={(v.x11 || 0) * (1 - (v.ok11 || 0))} tone="neutral" />
            <Check x={elevAt[0] + 22} y={elevAt[1] + 22} s={0.7} o={v.ok11 || 0} />
            <Tag x={elevAt[0] + 44} y={elevAt[1] + 22} text="#11 dropped" tone="neutral" o={(v.x11 || 0) * (1 - (v.ok11 || 0))} />
          </g>
        ) : (
          <g>
            {Array.from({ length: 10 }, (_, i) => {
              const [cx, cy] = pcAt(i)
              const on = i === 0 ? Math.max(v.pc0 || 0, v.pcsO || 0) : v.pcsO || 0
              const lit = clamp(filled - i) * (i === 0 ? 1 - (v.released || 0) : 1)
              return <Dev key={i} type="pc" x={cx} y={cy} s={0.36} t={t} reduced={reduced} o={on * mix(0.55, 1, lit)} hi={i === 0 ? v.demoHi || 0 : 0} />
            })}
            <Dev type="pc" x={elevAt[0]} y={elevAt[1]} s={0.6} t={t} reduced={reduced} o={v.eleventh || 0} />
            <Lt x={elevAt[0]} y={elevAt[1] + 40} s={19} w={700} o={v.eleventh || 0}>11th</Lt>
            <DArrow x1={elevAt[0] + 26} y1={elevAt[1]} x2={x0 + 150} y2={elevAt[1]} p={v.eleventh || 0} single c={SEC} />
            <XBadge x={x0 + 168} y={elevAt[1]} s={0.8} o={(v.x11 || 0) * (1 - (v.ok11 || 0))} tone="neutral" />
            <Check x={x0 + 168} y={elevAt[1]} s={0.8} o={v.ok11 || 0} />
          </g>
        )}
        <Tag x={P ? 92 : x0 + 140} y={P ? y0 + 96 : y0 + 262} anchor={P ? 'start' : 'middle'} text="10 in use" tone="warn" o={v.inUse || 0} />
      </g>
    )
  })()
  // ---- panel 3 ----
  const p3 = (() => {
    const v = pic3
    if (!(v.o > 0.001)) return null
    const [x0, y0] = G.panels[2]
    const tile = P ? [262, y0 + 96] : [x0 + 206, y0 + 196]
    const pcs = P ? [0, 1, 2, 3].map(i => [104, y0 + 58 + i * 27]) : [0, 1, 2, 3].map(i => [x0 + 38, y0 + 108 + i * 58])
    const conv = v.conv || 0
    return (
      <g opacity={v.o}>
        {pcs.map((q, i) => {
          const from = [q[0] + (P ? 22 : 26), q[1]]
          const to = [tile[0] - 60, tile[1] + (i - 1.5) * (P ? 6 : 8)]
          const hiK = (v.portHi || [])[i] || 0
          return (
            <g key={i}>
              <Dev type="pc" x={q[0]} y={q[1]} s={P ? 0.42 : 0.55} t={t} reduced={reduced} o={v.pcs || 0} hi={hiK} />
              {hiK > 0.001 && <path d={dOf(P ? [from, lerp2(from, to, conv)] : convPts(from, to, conv))} fill="none" stroke={WARN} strokeWidth="9" strokeLinecap="round" opacity={0.35 * hiK} />}
              {P ? <DArrow x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} p={conv} single o={v.pcs || 0} /> : <PathArrow pts={convPts(from, to, 1)} p={conv} o={v.pcs || 0} />}
              <Lt x={P ? q[0] - 24 : from[0] + 6} y={P ? q[1] + 7 : q[1] - 10} s={19} w={700} anchor={P ? 'end' : 'start'} o={v.ports || 0}>:port</Lt>
            </g>
          )
        })}
        <PubTile x={tile[0]} y={tile[1]} w={120} o={v.pcs || 0} alt="192.0.2.2" altP={v.tileAltP || 0} hi={v.tileHi || 0} />
        <Tag x={P ? tile[0] : x0 + 20} y={P ? tile[1] + 40 : y0 + 336} anchor={P ? 'middle' : 'start'} text="R1 · backup line" tone="neutral" o={v.tag || 0} />
        <g opacity={(v.home || 0) * (1 - (v.tag || 0))}>
          <StoryGlyph kind="house" x={P ? 436 : x0 + 40} y={P ? y0 + 86 : y0 + 336} s={1.6} c={PRI} />
          <Lt x={P ? 436 : x0 + 70} y={P ? y0 + 128 : y0 + 343} s={19} w={700} anchor={P ? 'middle' : 'start'}>home router</Lt>
        </g>
      </g>
    )
  })()
  return <g opacity={o}>{frames}{p1}{p2}{p3}</g>
}

function NatKindsScene({ A, P }) {
  const b = A.b
  const dock = <DockChip P={P} text="Backup line · PCs: no replies" red="no replies" mark="fault" />
  const titled = (key, text) => ({ title: text, titleP: tp(A, key, text) })
  const axisO = fi(A, 'share0', 0.5)
  const panels = [
    { ...titled('static0', 'Static NAT'), sub: 'one-to-one', subP: tp(A, 'one0', 'one-to-one'), hi: pk(A, 'static0', 1) + pk(A, 'static4', 1.2), axisO, outlineO: mix(0.45, 1, fi(A, 'three0', 0.5)) },
    { ...titled('second2', 'Dynamic NAT'), sub: 'borrowed from a pool', subP: tp(A, 'pool2', 'borrowed from a pool'), hi: pk(A, 'second2', 1) + pk(A, 'dynamic4', 1.2), axisO, outlineO: mix(0.45, 1, fi(A, 'three0', 0.5, 0.2)) },
    { ...titled('third3', 'PAT'), sub: 'NAT overload', subP: tp(A, 'overload3', 'NAT overload'), hi: pk(A, 'third3', 1) + pk(A, 'many4', 1.2), axisO, outlineO: mix(0.45, 1, fi(A, 'three0', 0.5, 0.4)) },
  ]
  const pic1 = {
    o: fi(A, 'maps0'), arrow: A.p('maps0', 0.6, 0.1), server: A.p('server1', 0.5), booking: fi(A, 'booking1', 0.4),
    user: fi(A, 'reach1', 0.3), userArrow: A.p('reach1', 0.7, 0.15), flow: pk(A, 'reach1', 1.4, 0.6), check: fi(A, 'reach1', 0.3, 1.1), cost: fi(A, 'costs1'),
  }
  // the pool
  const demoOut = A.p('borrow2', 0.7, 0, easeInOut), demoBack = A.p('back2', 0.7, 0, easeInOut)
  const filledTen = 10 * A.p('ten2', 1.2, 0, lin)
  const pic2 = {
    o: fi(A, 'pool2', 0.3), poolO: fi(A, 'pool2'), tilesO: fi(A, 'addresses2'), nums: fi(A, 'nineteen2', 0.4),
    rangeP: b === 2 ? 0.75 * A.p('through2', 0.5, 0, lin) + 0.25 * A.p('nineteen2', 0.3, 0, lin) : b > 2 ? 1 : 0,
    pc0: fi(A, 'borrow2', 0.3), demoO: b === 2 ? fi(A, 'borrow2', 0.2) * fo(A, 'back2', 0.2, 0.7) : 0, demo: demoOut - demoBack,
    demoHi: pk(A, 'active2', 1.1), pcsO: fi(A, 'ten2', 0.3), filled: filledTen, inUse: fi(A, 'ten2', 0.3, 1.2),
    eleventh: fi(A, 'eleventh2', 0.35), x11: fi(A, 'eleventh2', 0.3, 0.6), released: A.p('released2', 0.4), ok11: A.p('released2', 0.4, 0.6),
  }
  const pic3 = {
    o: fi(A, 'third3', 0.3), pcs: fi(A, 'many3', 0.35), conv: A.p('share3', 1.0, 0, easeInOut) * 0.7 + 0.3 * A.p('time3', 0.5, 0, easeInOut),
    ports: fi(A, 'port3', 0.35), portHi: [0, 1, 2, 3].map(i => pk(A, 'conversations3', 0.6, i * 0.35)),
    home: fi(A, 'home3', 0.3), tileAltP: tp(A, 'address4', '192.0.2.2'), tileHi: pk(A, 'r14', 1.2) + pk(A, 'address4', 1), tag: fi(A, 'r14', 0.35),
  }
  if (b === 3 && pic3.conv < 0.001 && pic3.pcs > 0) pic3.conv = 0.0011
  return (
    <g>
      <NatKinds P={P} t={A.t} reduced={A.reduced} panels={panels} pic1={pic1} pic2={pic2} pic3={pic3} />
      {dock}
    </g>
  )
}


// ====================================================================================================================
// NatTable — R1's translation table. Desktop: a 3-column card (Inside local · Inside global · Outside); phone: one card
// per row with three labelled lines. Also the nat-limits `rule` row and a one-row `compact` form (one-trip, desktop).
// ====================================================================================================================
export const NAT_COLS = ['il', 'ig', 'out']
export const NAT_HEADS = { il: 'Inside local', ig: 'Inside global', out: 'Outside' }
export function natTableGeo(P) {
  return P
    ? { cards: [[24, 384, 516, 500], [24, 516, 516, 632]], lineDy: [34, 70, 106], lx: 40, vx: 500, vs: 20 }
    : { frame: [40, 70, 920, 230], hy: 100, rowY: [146, 196], colX: { il: 60, ig: 360, out: 640 }, vs: 22, rule: [40, 240, 920, 272] }
}
// a cell value "addr:port" with separate port opacity / glow; anchor start | end
function NatCell({ x, y, text, s, p = 1, anchor = 'start', hi = 0, portHi = 0, portO = 1, amber, o = 1 }) {
  if (!text || o <= 0.001) return null
  const shown = typ(text, p)
  const k = text.lastIndexOf(':')
  const cw = s * MONO_K
  const x0 = anchor === 'end' ? x - text.length * cw : x
  const a = shown.slice(0, k < 0 ? shown.length : Math.min(shown.length, k)), pt = k < 0 ? '' : shown.slice(k)
  const fill = amber ? 'var(--warning)' : PRI
  return (
    <g opacity={o}>
      {hi > 0.001 && <rect x={x0 - 6} y={y - s - 2} width={text.length * cw + 12} height={s + 12} rx="6" fill={WARN} opacity={0.32 * clamp(hi)} />}
      {portHi > 0.001 && k >= 0 && <rect x={x0 + k * cw - 4} y={y - s - 3} width={(text.length - k) * cw + 8} height={s + 14} rx="6" fill={WARN} opacity={0.42 * clamp(portHi)} />}
      <text x={x0} y={y} fontSize={s} fontWeight={700} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fill={fill}>
        {a}{pt && <tspan opacity={portO}>{pt}</tspan>}
      </text>
    </g>
  )
}
// rows [{ il, ig, out, p (0..3 cells typed), o, hi: { row, il, ig, out }, portHi: { il, ig, out }, amber: { ig }, tag: { cell, text, o, tone } }]
// columnHi { il, ig, out }; headHi { il, ig, out }; portO (all ":port" parts); rule { o, p (0..2), glow, isNew, left, right };
// compact { x, y, text, o, p } (desktop one-row form); phone cards show their labels once a row starts
export function NatTable({ P, o = 1, frameO = 1, frameHi = 0, headO = 1, rows = [], columnHi = {}, headHi = {}, portO = 1, rule, compact, cardSlots = [1, 1] }) {
  if (o <= 0.001) return null
  const G = natTableGeo(P)
  if (compact) {
    if (!(dflt(compact.o) > 0.001)) return null
    const W = monoW(compact.text) + 20
    return (
      <g opacity={o * dflt(compact.o)} data-obj="nat table">
        <rect x={compact.x} y={compact.y - 24} width={W} height={34} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
        <Txt x={compact.x + 10} y={compact.y} s={19} w={700} mono anchor="start">{typ(compact.text, dflt(compact.p))}</Txt>
      </g>
    )
  }
  if (P) {
    return (
      <g opacity={o}>
        {G.cards.map(([x0, y0, x1, y1], r) => {
          const R = rows[r]
          const isRule = r === 1 && rule && dflt(rule.o) > 0.001
          const slotO = cardSlots[r] ?? 1
          return (
            <g key={r} opacity={frameO}>
              <g opacity={slotO * (isRule ? 1 - clamp(rule.o) : 1)}>
                {R && R.hi?.row > 0.001 && glowR(x0, y0, x1 - x0, y1 - y0, R.hi.row, 12)}
                <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill="var(--surface)" stroke={R && dflt(R.o) > 0.001 && (R.p ?? 3) > 0 ? SEC : 'var(--border)'} strokeWidth="2" strokeDasharray={R && (R.p ?? 3) > 0 ? undefined : '8 7'} />
                {R && dflt(R.o) > 0.001 && (R.p ?? 3) > 0.001 && NAT_COLS.map((c, k) => {
                  const yy = y0 + G.lineDy[k]
                  const hh = (columnHi[c] || 0) + (headHi[c] || 0)
                  return (
                    <g key={c} opacity={dflt(R.o)}>
                      {hh > 0.001 && <rect x={G.lx - 6} y={yy - 21} width={boldW(NAT_HEADS[c], 19) + 12} height="28" rx="6" fill={WARN} opacity={0.3 * clamp(hh)} />}
                      <Txt x={G.lx} y={yy} s={19} w={700} anchor="start" fill={SEC}>{NAT_HEADS[c]}</Txt>
                      <NatCell x={G.vx} y={yy} s={G.vs} anchor="end" text={R[c]} p={clamp((R.p ?? 3) - k)} hi={(R.hi?.[c] || 0) + (columnHi[c] || 0) * 0.6} portHi={R.portHi?.[c] || 0} portO={portO} amber={R.amber?.[c]} />
                    </g>
                  )
                })}
                {R && R.tag && dflt(R.tag.o) > 0.001 && <Tag x={x1 - 16} y={y0} anchor="end" text={R.tag.text} tone={R.tag.tone || 'warn'} o={R.tag.o} />}
              </g>
              {isRule && (
                <g opacity={rule.o} data-obj="rule">
                  {glowR(x0, y0, x1 - x0, y1 - y0, rule.glow || 0, 12)}
                  <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
                  <Txt x={G.lx} y={y0 + 32} s={19} w={800} anchor="start">fixed rule:</Txt>
                  <Txt x={G.lx} y={y0 + 68} s={20} w={700} mono anchor="start">{typ('192.0.2.2:443 →', clamp(rule.p ?? 2))}</Txt>
                  <Txt x={G.lx} y={y0 + 102} s={20} w={700} mono anchor="start">{typ(rule.right ?? '192.168.10.10:443', clamp((rule.p ?? 2) - 1))}</Txt>
                  {rule.isNew && <NewTag x={x1 - 10} y={y0 + 34} />}
                </g>
              )}
            </g>
          )
        })}
      </g>
    )
  }
  const [fx0, fy0, fx1, fy1] = G.frame
  return (
    <g opacity={o}>
      <g opacity={frameO} data-obj="nat table">
        {glowR(fx0, fy0, fx1 - fx0, fy1 - fy0, frameHi, 12)}
        <rect x={fx0} y={fy0} width={fx1 - fx0} height={fy1 - fy0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
        {NAT_COLS.map(c => {
          const hh = (columnHi[c] || 0) + (headHi[c] || 0)
          const x = G.colX[c]
          return (
            <g key={c}>
              {(columnHi[c] || 0) > 0.001 && <rect x={x - 12} y={fy0 + 8} width={c === 'out' ? 270 : 280} height={fy1 - fy0 - 16} rx="10" fill={WARN} opacity={0.14 * clamp(columnHi[c])} />}
              {hh > 0.001 && <rect x={x - 6} y={G.hy - 22} width={boldW(NAT_HEADS[c], 20) + 12} height="30" rx="6" fill={WARN} opacity={0.32 * clamp(hh)} />}
              <Txt x={x} y={G.hy} s={20} w={800} anchor="start" fill={SEC} o={headO}>{NAT_HEADS[c]}</Txt>
            </g>
          )
        })}
        <line x1={fx0 + 14} y1={G.hy + 14} x2={fx1 - 14} y2={G.hy + 14} stroke="var(--border)" strokeWidth="2" opacity={headO} />
      </g>
      {rows.map((R, r) => {
        if (!R || dflt(R.o) <= 0.001) return null
        const y = G.rowY[r]
        return (
          <g key={r} opacity={dflt(R.o)}>
            {R.hi?.row > 0.001 && <rect x={fx0 + 8} y={y - 30} width={fx1 - fx0 - 16} height={42} rx="8" fill={WARN} opacity={0.18 * clamp(R.hi.row)} />}
            {NAT_COLS.map((c, k) => <NatCell key={c} x={G.colX[c]} y={y} s={G.vs} text={R[c]} p={clamp((R.p ?? 3) - k)} hi={R.hi?.[c] || 0} portHi={R.portHi?.[c] || 0} portO={portO} amber={R.amber?.[c]} />)}
            {R.tag && dflt(R.tag.o) > 0.001 && <Tag x={G.colX[R.tag.cell] + 60} y={y + 27} text={R.tag.text} tone={R.tag.tone || 'warn'} o={R.tag.o} />}
          </g>
        )
      })}
      {rule && dflt(rule.o) > 0.001 && (() => {
        const [x0, y0, x1, y1] = G.rule
        const cy = (y0 + y1) / 2
        return (
          <g opacity={rule.o} data-obj="rule">
            {glowR(x0, y0, x1 - x0, y1 - y0, rule.glow || 0, 10)}
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
            <Txt x={x0 + 20} y={cy + 7} s={19} w={800} anchor="start">fixed rule:</Txt>
            <Txt x={x0 + 140} y={cy + 7} s={20} w={700} mono anchor="start">{typ('192.0.2.2:443', clamp(rule.p ?? 2))}</Txt>
            <Txt x={x0 + 320} y={cy + 7} s={20} w={700} mono anchor="start">{typ(`→ ${rule.right ?? '192.168.10.10:443'}`, clamp((rule.p ?? 2) - 1))}</Txt>
            {rule.isNew && <NewTag x={x1 - 8} y={y0 + 26} />}
          </g>
        )
      })()}
    </g>
  )
}


// ====================================================================================================================
// pat-table
// ====================================================================================================================
const ROW1 = { il: '192.168.10.11:49200', ig: '192.0.2.2:49200', out: '198.51.100.10:443' }
const ROW2 = { il: '192.168.10.12:49200', ig: '192.0.2.2:49201', out: '198.51.100.10:443' }
function PatTable({ A, P }) {
  const b = A.b, t = A.t
  const G = doorsGeo(P, 'pat')
  const park = G.park, wait = G.wait
  const fdStart = P ? [190, 100] : [150, 330], exStart = P ? [190, 220] : [150, 450]
  const outEnd = P ? [470, 196] : [800, 300]
  // where a reply docks on its way home, with a thin leader line to its PC (one reply at a time)
  const dockAt = P ? [270, 340] : [262, 318]
  const pcPt = id => [G.nodes[id].x + (P ? 30 : 34), G.nodes[id].y]
  const ease = easeInOut
  // ---- the dock chip: job two is done on "done"
  const doneK = fi(A, 'done4', 0.25)
  const dock = (
    <g>
      <DockChip P={P} text="Backup line · PCs: no replies" red="no replies" mark="fault" o={1 - doneK} />
      <DockChip P={P} text="Backup line ✓ · PAT" mark="done" o={doneK} hi={pk(A, 'done4', 1)} />
    </g>
  )
  const chips = []
  const leader = (key, from, id, o) => (o > 0.001 ? <line key={key} x1={from[0] - (P ? 0 : 110)} y1={from[1] + (P ? -38 : 0)} x2={pcPt(id)[0]} y2={pcPt(id)[1]} stroke={SEC} strokeWidth="2" strokeDasharray="5 5" opacity={o} /> : null)
  // b0: two small "page" chips (phone: in the empty band, with leaders to their PCs)
  const pageO = fi(A, 'time0', 0.3)
  const pgF = P ? [172, 86] : [150, 330], pgE = P ? [172, 238] : [150, 450]
  const pfO = pageO * fo(A, 'sends1', 0.3), peO = pageO * fo(A, 'twelve2', 0.3)
  // phone: a card parked at R1's spot (under R1's label) carries a short leader up to R1, so it reads as "at R1"
  if (P) {
    const lo = b === 1 ? A.p('sends1', 0.3, 0.6) * fo(A, 'table1', 0.2) : b === 2 ? A.p('twelve2', 0.3, 0.6) : b === 3 ? fo(A, 'row3', 0.2)
      : b === 4 ? Math.min(1, A.p('both4', 0.3, 0.7) * fo(A, 'front4', 0.2) + A.p('exam4', 0.3, 0.7) * fo(A, 'exam4', 0.2, 1.3)) : 0
    chips.push(<line key="lr" x1={park[0] + 40} y1={park[1] - 38} x2={G.nodes.R1.x + 18} y2={G.nodes.R1.y + 20} stroke={SEC} strokeWidth="2" strokeDasharray="5 5" opacity={lo} />)
  }
  chips.push(<MiniChip key="pf" x={pgF[0]} y={pgF[1]} lines={[{ text: 'page' }]} o={pfO} />)
  chips.push(<MiniChip key="pe" x={pgE[0]} y={pgE[1]} lines={[{ text: 'page' }]} o={peO} />)
  const runOut = (key, delay = 0) => A.p(key, 0.7, delay, ease)
  // b1: the front desk's request
  if (b === 1) {
    const slide = A.p('sends1', 0.8, 0, ease), run = runOut('table1', 0.1)
    const at = run > 0 ? along([park, wait, outEnd], run) : lerp2(fdStart, park, slide)
    chips.push(<Pkt3 key="f" x={at[0]} y={at[1]} o={fi(A, 'sends1', 0.3) * (1 - clamp((run - 0.7) / 0.3))}
      lab={{ text: 'to WebHost :443', p: tp(A, 'fortythree1', 'to WebHost :443') }}
      ip={{ text: 'src 192.0.2.2', old: 'src 192.168.10.11', strike: A.p('rewrites1', 0.5), newP: A.p('rewrites1', 0.5, 0.55, lin), warn: true }}
      port={{ text: 'port 49200', p: tp(A, 'port1', 'port 49200'), glow: pk(A, 'keeps1', 1.4) }} />)
  }
  // b2–b3: the exam room's request
  if (b === 2 || b === 3) {
    const slide = b === 2 ? A.p('twelve2', 0.8, 0, ease) : 1, run = b === 3 ? runOut('row3', 0.1) : 0
    const at = run > 0 ? along([park, wait, outEnd], run) : lerp2(exStart, park, slide)
    chips.push(<Pkt3 key="e" x={at[0]} y={at[1]} o={(b === 2 ? fi(A, 'twelve2', 0.3) : 1) * (1 - clamp((run - 0.7) / 0.3))}
      lab="to WebHost :443"
      ip={b === 2 ? 'src 192.168.10.12' : { text: 'src 192.0.2.2', old: 'src 192.168.10.12', strike: A.p('different3', 0.4), newP: A.p('different3', 0.5, 0.4, lin), warn: true }}
      port={b === 2 ? { text: 'port 49200', p: tp(A, 'chance2', 'port 49200'), warn: A.p('chance2', 0.2) > 0.5 } : { text: 'port 49201', old: 'port 49200', strike: A.p('port3', 0.4), newP: A.p('port3', 0.5, 0.4, lin), warn: true, glow: pk(A, 'port3', 1.2, 0.5) }} />)
  }
  // b4: the replies, one at a time. r1 is rewritten at R1, docks beside the front desk and leaves on "exam"; only then
  // r2 (waiting outside) comes to R1, is rewritten and docks beside the exam room.
  let waitBusy = 0
  if (b === 4) {
    // phone: each reply slides from WebHost straight to R1 (no waiting card on WebHost)
    const web = [G.nodes.WebHost.x, G.nodes.WebHost.y]
    const r1From = P ? web : [580, 300], r2From = P ? web : [806, 300]
    const toPark = P ? A.p('both4', 0.8, 0, ease) : A.p('address4', 0.8, 0, ease)
    const r1Home = A.p('front4', 0.5, 0, ease)
    const r1At = r1Home > 0 ? lerp2(park, dockAt, r1Home) : lerp2(r1From, park, toPark)
    const r1O = fi(A, 'both4', 0.3) * fo(A, 'exam4', 0.3)
    chips.push(leader('l1', dockAt, 'FrontDesk', r1O * fi(A, 'front4', 0.3, 0.5)))
    chips.push(<Pkt3 key="r1" x={r1At[0]} y={r1At[1]} o={r1O} lab="reply"
      ip={{ text: 'to 192.168.10.11', old: 'to 192.0.2.2', strike: A.p('rewrites4', 0.5), newP: A.p('rewrites4', 0.6, 0.5, lin), warn: true }}
      port="port 49200" check={fi(A, 'front4', 0.3, 0.5)} />)
    const r2Wait = P ? 1 : A.p('address4', 0.8, 0, ease)
    const r2Park = A.p('exam4', 0.45, 0.25, ease)
    const r2Home = A.p('exam4', 0.4, 1.35, ease)
    const r2At = r2Home > 0 ? lerp2(park, dockAt, r2Home) : P ? lerp2(web, park, r2Park) : r2Park > 0 ? lerp2(wait, park, r2Park) : lerp2(r2From, wait, r2Wait)
    const r2O = P ? fi(A, 'exam4', 0.2, 0.25) : fi(A, 'both4', 0.3)
    waitBusy = 0
    chips.push(leader('l2', dockAt, 'ExamRoom', r2O * fi(A, 'exam4', 0.3, 1.6)))
    chips.push(<Pkt3 key="r2" x={r2At[0]} y={r2At[1]} o={r2O} lab="reply"
      ip={{ text: 'to 192.168.10.12', old: 'to 192.0.2.2', strike: A.p('exam4', 0.3, 0.7), newP: A.p('exam4', 0.35, 1.0, lin), warn: true }}
      port={{ text: 'port 49200', old: 'port 49201', strike: A.p('exam4', 0.3, 0.7), newP: A.p('exam4', 0.35, 1.0, lin), warn: true, glow: pk(A, 'other4', 1.3) }}
      check={fi(A, 'exam4', 0.3, 1.6)} />)
  }
  // the "?" at R1 (b2)
  const R1 = G.nodes.R1
  const qO = b === 2 ? fi(A, 'question2', 0.3) : b === 3 ? fo(A, 'different3', 0.3) : 0
  const qS = 1 + 0.25 * pk(A, 'do2', 0.6)
  // the table
  const rows = [
    { ...ROW1, p: 3 * fi(A, 'table1', 0.3), hi: { row: pk(A, 'row5', 1.4), ig: pk(A, 'use2', 1.6) + pk(A, 'looks4', 1.4) }, amber: { ig: b === 2 && A.on('use2') }, portHi: { ig: pk(A, 'port2b', 1.4) + pk(A, 'unique3', 1.4) + pk(A, 'apart5', 1.4) }, tag: { cell: 'ig', text: 'taken', o: fi(A, 'twice2', 0.3) * fo(A, 'source3', 0.3) } },
    { ...ROW2, p: b < 3 ? 0 : b > 3 ? 3 : 2 * A.p('source3', 1.0, 0, lin) + fi(A, 'row3', 0.3), hi: { row: pk(A, 'conversation5', 1.4) + pk(A, 'exam4', 1.4) }, portHi: { ig: pk(A, 'port3b', 1.4) + pk(A, 'unique3', 1.4) + pk(A, 'apart5', 1.4) } },
  ]
  const portO = b === 6 ? 1 - 0.5 * fi(A, 'port6') : 1
  // b6: the lab strip
  const labO = fi(A, 'lab6', 0.4, 0.3)
  const trans = A.p('translations6', 0.6, 0, lin)
  const stripText = P ? (trans > 0 ? typ('show ip nat translations', trans) : 'steps 3–5') : `steps 3–5${trans > 0 ? typ(' · show ip nat translations', trans) : ''}`
  const deskSub = A.on('list6') ? '+ a list: which inside addresses to translate' : 'a test server at the backup provider stands in for WebHost'
  const phoneSub = A.on('id6') ? '192.0.2.200 · ICMP query ID ≈ port' : A.on('port6') ? '192.0.2.200 · pings: no port' : A.on('list6') ? '192.0.2.200 · + inside list' : 'test server 192.0.2.200 = WebHost'
  const pre = '192.0.2.200 · '
  const keepPre = (key) => { const k = tp(A, key, phoneSub.slice(pre.length)); return (pre.length + k * (phoneSub.length - pre.length)) / phoneSub.length }
  const phoneSubP = A.on('id6') ? keepPre('id6') : A.on('port6') ? keepPre('port6') : A.on('list6') ? keepPre('list6') : tp(A, 'test6', phoneSub)
  const strip = labO > 0.001 && (
    <LabStrip P={P} x={P ? 24 : 40} y={P ? 300 : 238} w={P ? 492 : 880} lab="27" text={stripText} o={labO} hi={pk(A, 'table6', 1.2) * 0}
      sub={b === 6 && A.on('test6') ? (P ? phoneSub : deskSub) : ' '} subP={P ? phoneSubP : A.on('list6') ? tp(A, 'list6', deskSub) : tp(A, 'test6', deskSub)}
      items={P ? [{ dev: 'server', o: fi(A, 'test6', 0.3, 0.8) }] : [{ text: '192.0.2.200', o: fi(A, 'test6', 0.3, 0.8) }, { dev: 'server', o: fi(A, 'test6', 0.3, 0.8) }]} />
  )
  const deskPortTag = !P && b === 6 && (
    <Lt x={900} y={222} s={19} w={700} anchor="end" fill={SEC} o={fi(A, 'port6', 0.3)}>{A.on('id6') ? typ('ICMP query ID ≈ port', tp(A, 'id6', 'ICMP query ID ≈ port')) : 'pings: no port'}</Lt>
  )
  return (
    <g>
      <TwoDoors P={P} t={t} reduced={A.reduced} layout="pat"
        nodes={{
          FrontDesk: { nameO: fi(A, 'front0'), hi: pk(A, 'front0', 1.1) + pk(A, 'front4', 1.2, 0.7) },
          ExamRoom: { nameO: fi(A, 'exam0'), hi: pk(A, 'exam0', 1.1) + pk(A, 'exam4', 1.2, 1.4) },
          Records: { o: 0 },
          R1: { nameO: 1, hi: pk(A, 'rewrites1', 1) + pk(A, 'different3', 1) + pk(A, 'looks4', 1) },
          cloud: { o: 1 },
          WebHost: { o: b === 6 ? 1 - 0.6 * fi(A, 'internet6') : 1, nameO: fi(A, 'webhost0') * (1 - waitBusy), hi: pk(A, 'webhost0', 1.1) + pk(A, 'replies4', 1.2) + pk(A, 'main6', 1.2) },
        }}
        links={{ web: { hi: pk(A, 'main6', 1.2) } }}
        boundary={{ o: 1, labelsO: b === 6 ? fo(A, 'lab6', 0.3) : 1, top: b === 6 && !P ? mix(270, 310, A.p('lab6', 0.4)) : undefined }}
      />
      <NatTable P={P} rows={rows} frameHi={pk(A, 'conversations0', 1.2) + pk(A, 'table6', 1.2)} portO={portO}
        columnHi={{ il: pk(A, 'local5', 1.5), ig: pk(A, 'unique3', 1.5) + pk(A, 'global5', 1.5), out: pk(A, 'outside5', 1.5) }} />
      {deskPortTag}
      {strip}
      <QPill x={R1.x + (P ? 34 : 40)} y={R1.y - (P ? 30 : 36)} o={qO} s={qS} />
      {chips}
      {dock}
    </g>
  )
}


// ====================================================================================================================
// nat-limits
// ====================================================================================================================
// a one-line inbound chip (KIT Chip look, mono 19)
function InChip({ x, y, text = 'to 192.0.2.2:443', o = 1, cross = 0, check = 0, glow = 0, alt, strike = 0, newP = 0 }) {
  if (o <= 0.001) return null
  const W = monoW(alt && newP > 0.001 ? alt : text) + 24
  return (
    <g opacity={o} data-obj="chip">
      {glowR(x - W / 2, y - 17, W, 34, glow, 9)}
      <rect x={x - W / 2} y={y - 17} width={W} height={34} rx="9" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      {alt && newP > 0.001
        ? <Txt x={x - W / 2 + 12} y={y + 7} s={19} w={700} mono anchor="start" fill="var(--warning)">{typ(alt, newP)}</Txt>
        : <Mono x={x - W / 2 + 12} y={y + 7} text={text} strike={strike} />}
      <XBadge x={x - W / 2 - 4} y={y - 17} s={0.8} o={cross} tone="neutral" />
      <Check x={x + W / 2 - 6} y={y - 17} s={0.8} o={check} />
    </g>
  )
}
function NatLimits({ A, P }) {
  const b = A.b, t = A.t
  const G = doorsGeo(P, 'pat')
  const nd = G.nodes
  const dock = <DockChip P={P} text="Backup line ✓ · PAT" mark="done" />
  // b0–b1: the inbound requests
  // phone: the inbound chips wait in the empty band (y 300–380) with a leader to R1 / Records; they ride a link only while moving
  const E = P ? [420, 322] : [700, 340], S = P ? [340, 322] : [540, 340]
  const recPt = P ? [362, 308] : [nd.Records.x + 152, nd.Records.y + 12]
  const atR1 = [nd.R1.x, nd.R1.y - (P ? 0 : 50)]
  const in0At = lerp2(E, S, A.p('arrives0', 0.9, 0, easeInOut))
  const in0O = b === 0 ? fi(A, 'arrives0', 0.3) : b === 1 ? fo(A, 'outside1', 0.3) : 0
  // forwarding: to R1 (0.5 s), rewritten there (strike, then the inside address types), then on to Records
  const fwdA = A.p('forwarding1', 0.5, 0, easeInOut), fwdB = A.p('forwarding1', 0.6, 1.2, easeInOut)
  const in1At = fwdB > 0 ? lerp2(atR1, recPt, fwdB) : fwdA > 0 ? lerp2(S, atR1, fwdA) : lerp2(E, S, A.p('ten1e', 0.7, 0, easeInOut))
  const in1Strike = A.p('forwarding1', 0.3, 0.5), in1New = A.p('forwarding1', 0.35, 0.85, lin)
  const in1O = b === 1 ? fi(A, 'outside1', 0.3) : b === 2 ? fo(A, 'myth2', 0.3) : 0
  const fwdPill = b === 1 ? fi(A, 'forwarding1', 0.3, 0.8) : b === 2 ? fo(A, 'myth2', 0.3) : 0
  // b2: NAT ≠ firewall
  const b2O = key => (b === 2 ? fi(A, key, 0.35) : b === 3 ? fo(A, 'costs3', 0.4) : 0)
  const fwO = b2O('rules2')
  // b3: the outside half and the table leave
  const gone = b >= 3 ? fo(A, 'costs3', 0.5) : 1
  const dim = b === 2 ? 1 - 0.6 * fi(A, 'myth2') : b >= 3 ? 0.4 * gone : 1
  const pcNameO = b === 2 ? 1 - 0.6 * fi(A, 'hides2') : b > 2 ? 0.4 : 1
  const rows = [
    { ...ROW1, hi: { row: pk(A, 'inside0', 1.2) + pk(A, 'row0', 0.6) } },
    { ...ROW2, hi: { row: pk(A, 'inside0', 1.2, 0.15) + pk(A, 'row0', 0.6, 0.5) } },
  ]
  const ruleO = b === 1 ? fi(A, 'rule1', 0.35) : b >= 2 ? 1 : 0
  const rule = { o: ruleO, isNew: b === 1, p: b === 1 ? tp(A, 'public1', '192.0.2.2:443') + (A.on('f43b') ? 1 : 0) : 2, right: b === 1 && !A.on('records1') ? '…:443' : '192.168.10.10:443', glow: pk(A, 'ten1e', 1.2) }
  // b3–b4: the costs card
  const cardO = b === 3 ? fi(A, 'costs3', 0.4, 0.3) : b > 3 ? 1 : 0
  const C = P ? { x0: 24, y0: 384, x1: 516, y1: 636, tx: 40, ty: 414, tagY: 446, items: [490, 522, 554], logY: 610 } : { x0: 480, y0: 100, x1: 920, y1: 420, tx: 500, ty: 136, tagY: 172, items: [222, 266, 310], logY: 380 }
  const items = [['voice3', 'voice over IP', true], ['ipsec3', 'IPsec without NAT-T (1.4)'], ['peertopeer3', 'peer-to-peer apps']]
  // b3: each cost also gets a picture on its word: a request goes out through NAT and its return path breaks (amber ✕,
  // "needs a workaround"); the log line ties back to both PCs with a "?"
  const costRow = (key, glyph, label, i) => {
    const y = P ? 104 + i * 62 : 116 + i * 56
    const gx = P ? 352 : 70, nx = P ? 474 : 334
    const o = cardO * fi(A, key, 0.35)
    if (o <= 0.001) return null
    const k = A.p(key, 0.6, 0.2, easeInOut), kb = A.p(key, 0.5, 0.8, easeInOut)
    const a0 = gx + 24, a1 = nx - 34
    return (
      <g key={key} opacity={o}>
        <circle cx={gx} cy={y} r="20" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
        <g transform={`translate(${gx} ${y}) scale(0.55)`}>{glyph}</g>
        {!P && <Txt x={gx + 30} y={y + 7} s={19} w={700} anchor="start">{label}</Txt>}
        <line x1={P ? a0 : a0 + 140} y1={y - 7} x2={mix(P ? a0 : a0 + 140, a1, k)} y2={y - 7} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />
        {k > 0.98 && <path d={`M ${a1} ${y - 7} l -9 -5 l 0 10 z`} fill={PRI} />}
        <rect x={nx - 30} y={y - 16} width="60" height="32" rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
        <Txt x={nx} y={y + 7} s={19} w={800}>NAT</Txt>
        <line x1={a1} y1={y + 9} x2={mix(a1, P ? a0 : a0 + 140, kb)} y2={y + 9} stroke={WARN} strokeWidth="2.6" strokeDasharray="6 5" strokeLinecap="round" />
        <g opacity={kb}>
          <circle cx={(a1 + (P ? a0 : a0 + 140)) / 2} cy={y + 9} r="10" fill="var(--background)" stroke={WARN} strokeWidth="2.2" />
          <Txt x={(a1 + (P ? a0 : a0 + 140)) / 2} y={y + 15} s={19} w={900} fill="var(--warning)">✕</Txt>
        </g>
      </g>
    )
  }
  const costPics = b === 3 && (
    <g>
      {costRow('voice3', <Glyph kind="phone" c={PRI} />, 'voice', 0)}
      {costRow('ipsec3', <StoryGlyph kind="padlock" c={PRI} />, 'IPsec', 1)}
      {costRow('peertopeer3', <Glyph kind="swap" c={PRI} />, 'peer-to-peer', 2)}
      {!P && (() => {
        const lo = cardO * fi(A, 'logs3', 0.4)
        if (lo <= 0.001) return null
        const from = [494, 372]
        return ['FrontDesk', 'ExamRoom'].map((id, i) => {
          const to = [nd[id].x + 36, nd[id].y - 6]
          const k = A.p('logs3', 0.7, 0.2 + i * 0.2, easeInOut)
          const end = lerp2(from, to, k)
          return (
            <g key={id} opacity={lo}>
              <line x1={from[0]} y1={from[1]} x2={end[0]} y2={end[1]} stroke={WARN} strokeWidth="2.4" strokeDasharray="7 6" />
              <QPill x={end[0] + 18} y={end[1] - 18} o={clamp(k * 2 - 1)} />
            </g>
          )
        })
      })()}
    </g>
  )
  const card = cardO > 0.001 && (
    <Card x0={C.x0} y0={C.y0} x1={C.x1} y1={C.y1} o={cardO} obj="costs">
      {glowR(C.tx - 6, C.ty - 22, boldW('NAT’s costs', 20) + 12, 30, pk(A, 'idea3', 1.2), 6)}
      <Txt x={C.tx} y={C.ty} s={20} w={800} anchor="start">NAT’s costs</Txt>
      <Tag x={C.tx} y={C.tagY} text="one address ≠ one device" tone="warn" o={fi(A, 'everywhere3', 0.3)} />
      <rect x={C.tx - 8} y={C.items[0] - 24} width={(C.x1 - C.x0) - 2 * (C.tx - C.x0 - 8)} height={34} rx="8" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="7 6" opacity={fi(A, 'workarounds3', 0.3) * fo(A, 'voice3', 0.3)} />
      {items.map(([k, text, glyph], i) => (
        <g key={k} opacity={fi(A, k, 0.3)}>
          {glyph && <g transform={`translate(${C.tx + 12} ${C.items[i] - 7}) scale(0.6)`}><Glyph kind="phone" c={PRI} /></g>}
          {!glyph && <circle cx={C.tx + 12} cy={C.items[i] - 7} r="5" fill={PRI} />}
          <Txt x={C.tx + 36} y={C.items[i]} s={20} w={700} anchor="start">{typ(text, tp(A, k, text))}</Txt>
        </g>
      ))}
      <g opacity={fi(A, 'logs3', 0.3)}>
        <Txt x={C.tx} y={C.logY - (P ? 26 : 30)} s={19} w={700} anchor="start" fill={SEC}>outside log:</Txt>
        {glowR(C.tx - 4, C.logY - 19, monoW('192.0.2.2') + 8, 26, pk(A, 'shared3', 1.4), 5)}
        <text x={C.tx} y={C.logY} fontSize="19" fontWeight="700" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fill={PRI}>192.0.2.2 … <tspan fill="var(--warning)">which PC?</tspan></text>
      </g>
    </Card>
  )
  const v6 = b === 4 && (
    <g opacity={fi(A, 'ipv64', 0.35)}>
      <Tag x={P ? 270 : 700} y={P ? 330 : 456} anchor="middle" text="IPv6: enough addresses" tone="neutral" hi={pk(A, 'ipv64', 1)} />
      <Lt x={P ? 270 : 700} y={P ? 368 : 500} s={19} w={700} fill={SEC} o={fi(A, 'addresses4', 0.3)}>{A.on('share4') ? 'no sharing needed' : typ('plenty of addresses', tp(A, 'addresses4', 'plenty of addresses'))}</Lt>
    </g>
  )
  const R1 = nd.R1
  return (
    <g>
      <TwoDoors P={P} t={t} reduced={A.reduced} layout="pat"
        nodes={{
          FrontDesk: { nameO: pcNameO }, ExamRoom: { nameO: pcNameO },
          Records: { nameO: fi(A, 'server1') * pcNameO, hi: pk(A, 'server1', 1.2) + pk(A, 'records1', 1.2) },
          R1: { nameO: 1, hi: pk(A, 'nowhere0', 1) + pk(A, 'firewall2', 1.1) },
          cloud: { o: gone }, WebHost: { o: gone, nameO: 1 },
        }}
        links={{ backup: { o: gone }, web: { o: gone } }}
        boundary={{ o: gone, labelsO: P ? (b >= 2 ? fo(A, 'myth2', 0.3) : 1) : b >= 1 ? fo(A, 'outside1', 0.3) : 1 }}
      />
      <NatTable P={P} rows={rows} o={dim} rule={rule} cardSlots={[1, 1]} />
      {/* b0: the gap */}
      <Tag x={P ? 300 : 366} y={P ? 118 : 350} text="gap" dash o={fi(A, 'gap0', 0.3) * fo(A, 'outside1', 0.3)} />
      <InChip x={in0At[0]} y={in0At[1]} o={in0O} cross={fi(A, 'nowhere0', 0.3)} />
      {P && <line x1={in0At[0] - 60} y1={in0At[1] - 17} x2={nd.R1.x + 10} y2={nd.R1.y + 26} stroke={SEC} strokeWidth="2" strokeDasharray="5 5" opacity={in0O * fi(A, 'arrives0', 0.3, 0.9)} />}
      {P && <line x1={recPt[0] - 80} y1={recPt[1] - 17} x2={nd.Records.x + 14} y2={nd.Records.y + 26} stroke={SEC} strokeWidth="2" strokeDasharray="5 5" opacity={in1O * fi(A, 'forwarding1', 0.3, 1.8)} />}
      <InChip x={in1At[0]} y={in1At[1]} o={in1O} check={fi(A, 'forwarding1', 0.3, 1.8)} glow={pk(A, 'ten1e', 1)} alt="to 192.168.10.10:443" strike={in1Strike} newP={in1New} />
      <Tag x={P ? 270 : 480} y={P ? 352 : 300} anchor={P ? 'middle' : 'start'} text="port forwarding = static NAT for one port" tone="neutral" o={fwdPill} />
      {/* b2 */}
      <Tag x={P ? 350 : 430} y={P ? 118 : 290} anchor="middle" text="hidden" dash o={b2O('hides2')} />
      <Tag x={P ? 350 : 486} y={P ? 266 : 290} anchor={P ? 'middle' : 'start'} text="security feature ?" o={b2O('security2')} />
      <Tag x={P ? R1.x : 548} y={P ? R1.y + 170 : 474} anchor={P ? 'middle' : 'start'} text="NAT ≠ firewall" tone="warn" o={b2O('firewall2')} hi={pk(A, 'firewall2', 1)} />
      {fwO > 0.001 && (
        <g opacity={fwO}>
          {glowR(P ? 318 : 392, P ? 170 : 446, P ? 64 : 76, P ? 42 : 56, pk(A, 'real2', 1.2), 8)}
          <g transform={P ? 'translate(350 190) scale(0.7) translate(-350 -190)' : undefined}><Firewall x={P ? 350 : 430} y={P ? 190 : 474} /></g>
          {[0, 1, 2].map(i => <line key={i} x1={P ? 382 : 476} y1={(P ? 180 : 462) + i * 13} x2={(P ? 382 : 476) + [60, 44, 52][i] * (P ? 0.6 : 1) * A.p('rules2', 0.5, 0.1 * i)} y2={(P ? 180 : 462) + i * 13} stroke={SEC} strokeWidth="3" strokeLinecap="round" />)}
        </g>
      )}
      {card}
      {costPics}
      {v6}
      {dock}
    </g>
  )
}


// ====================================================================================================================
// BldgMap — the new building (Labs 21 and 28): one position table per mode. It draws only devices, links, hulls, names,
// addresses and VLAN tags; every other tag, card, pill and chip is scene-level (the plan's lane table).
// Modes: `cables` (stick-why b0: NewBldg with three router cables straight to the PCs, no switch), `stick` (the switch,
// one trunk, BldgR2 when drawn), `stick-top` (subifs: compact, PCs right of the switch, access cables as stacked elbows),
// `mini` (hsrp: NewBldg, BldgR2, BldgSW, StaffPC only).
// Node ids: NewBldg, BldgR2, BldgSW, StaffPC, ExamPC, LabPC. Link ids: trunk (NewBldg–BldgSW), trunk2 (BldgR2–BldgSW),
// staff / exam / lab (BldgSW → PC), cStaff / cExam / cLab (NewBldg → PC, `cables`; `to` [x, y] overrides the far end).
// ====================================================================================================================
const PCS = ['StaffPC', 'ExamPC', 'LabPC']
const VLAN_OF = { StaffPC: ['VLAN 10', 'Staff'], ExamPC: ['VLAN 20', 'Exam'], LabPC: ['VLAN 30', 'Lab'] }
export const BLDG_ADDR = { StaffPC: '172.16.40.2', ExamPC: '172.16.40.130', LabPC: '172.16.40.194' }
export const BLDG_ADDR_SHORT = { StaffPC: '…40.2', ExamPC: '…40.130', LabPC: '…40.194' }
export function bldgGeo(P, mode = 'stick') {
  const B = (type, x, y, s, name, extra = {}) => ({ type, x, y, s, name, ...extra })
  let nodes
  if (mode === 'mini') {
    nodes = P ? {
      NewBldg: B('router', 150, 100, 0.9, [150, 138, 'middle']), BldgR2: B('router', 400, 100, 0.9, [400, 138, 'middle']),
      BldgSW: B('switch', 270, 190, 0.8, [270, 228, 'middle']), StaffPC: B('pc', 90, 280, 0.9, [90, 318, 'middle']),
    } : {
      NewBldg: B('router', 300, 100, 1, [300, 142, 'middle']), BldgR2: B('router', 660, 100, 1, [660, 142, 'middle']),
      BldgSW: B('switch', 480, 190, 1, [480, 232, 'middle']), StaffPC: B('pc', 150, 250, 1, [150, 292, 'middle']),
    }
  } else if (mode === 'stick-top') {
    nodes = P ? {
      NewBldg: B('router', 150, 110, 0.9, [116, 117, 'end']), BldgSW: B('switch', 150, 250, 0.8, [150, 290, 'middle']),
      StaffPC: B('pc', 260, 250, 0.8, [260, 288, 'middle'], { vlan: [260, 310, 'middle'] }),
      ExamPC: B('pc', 360, 250, 0.8, [360, 288, 'middle'], { vlan: [360, 310, 'middle'] }),
      LabPC: B('pc', 460, 250, 0.8, [460, 288, 'middle'], { vlan: [460, 310, 'middle'] }),
    } : {
      NewBldg: B('router', 300, 100, 1, [340, 107, 'start']), BldgSW: B('switch', 300, 230, 1, [300, 272, 'middle']),
      StaffPC: B('pc', 520, 230, 1, [520, 272, 'middle'], { vlan: [512, 194, 'end'] }),
      ExamPC: B('pc', 680, 230, 1, [680, 272, 'middle'], { vlan: [672, 194, 'end'] }),
      LabPC: B('pc', 840, 230, 1, [840, 272, 'middle'], { vlan: [832, 194, 'end'] }),
    }
  } else {
    nodes = P ? {
      NewBldg: B('router', 150, 120, 0.9, [116, 127, 'end']), BldgR2: B('router', 400, 120, 0.9, [434, 127, 'start']),
      BldgSW: B('switch', 270, 270, 0.8, [222, 277, 'end']),
      StaffPC: B('pc', 90, 420, 0.9, [90, 458, 'middle'], { addr: [90, 482, 'middle'], vlan: [90, 506, 'middle'] }),
      ExamPC: B('pc', 270, 420, 0.9, [270, 458, 'middle'], { addr: [270, 482, 'middle'], vlan: [270, 506, 'middle'] }),
      LabPC: B('pc', 450, 420, 0.9, [450, 458, 'middle'], { addr: [450, 482, 'middle'], vlan: [450, 506, 'middle'] }),
    } : {
      NewBldg: B('router', 300, 110, 1, [292, 152, 'middle']), BldgR2: B('router', 660, 110, 1, [674, 152, 'middle']),
      BldgSW: B('switch', 480, 260, 1, [416, 267, 'end']),
      StaffPC: B('pc', 200, 420, 1, [200, 462, 'middle'], { addr: [200, 486, 'middle'], vlan: [240, 414, 'start'] }),
      ExamPC: B('pc', 480, 420, 1, [480, 462, 'middle'], { addr: [480, 486, 'middle'], vlan: [520, 414, 'start'] }),
      LabPC: B('pc', 760, 420, 1, [760, 462, 'middle'], { addr: [760, 486, 'middle'], vlan: [800, 414, 'start'] }),
    }
    if (mode === 'cables') { delete nodes.BldgSW; delete nodes.BldgR2 }
  }
  const n = nodes
  const pcTop = id => [n[id].x, n[id].y - 26 * n[id].s - 1]
  const swEdge = (sw, to) => { const dx = to[0] - sw.x, dy = to[1] - sw.y, L = Math.hypot(dx, dy) || 1; const r = rimDist(sw, dx, dy); return [sw.x + (dx / L) * r, sw.y + (dy / L) * r] }
  const links = {}
  if (n.BldgSW && n.NewBldg) links.trunk = segBetween(n.NewBldg, n.BldgSW)
  if (n.BldgSW && n.BldgR2) links.trunk2 = segBetween(n.BldgR2, n.BldgSW)
  const key = { StaffPC: 'staff', ExamPC: 'exam', LabPC: 'lab' }
  if (mode === 'stick-top') {
    // stacked elbows above the icons: the farthest PC uses the innermost riser and the highest run (no crossings)
    const sw = n.BldgSW, hw = 54 * sw.s
    const rise = P ? { StaffPC: [216, 214, 8], ExamPC: [208, 204, 0], LabPC: [200, 194, -8] } : { StaffPC: [384, 150, 8], ExamPC: [372, 136, 0], LabPC: [360, 122, -8] }
    PCS.forEach(id => {
      const [rx, ry, dy] = rise[id]
      links[key[id]] = [[sw.x + hw + 1, sw.y + dy], [rx, sw.y + dy], [rx, ry], [n[id].x, ry], pcTop(id)]
    })
  } else if (n.BldgSW) {
    PCS.forEach(id => { if (n[id]) links[key[id]] = [swEdge(n.BldgSW, pcTop(id)), pcTop(id)] })
  }
  if (n.NewBldg) PCS.forEach(id => { if (n[id]) links[`c${id.replace('PC', '')}`] = segBetween(n.NewBldg, { ...n[id], type: 'pc' }) })
  const outline = P ? (mode === 'mini' ? [12, 70, 528, 340] : [12, 72, 528, 648]) : mode === 'mini' ? [28, 64, 932, 312] : [28, 76, 932, 526]
  return { mode, P, nodes, links, outline, key }
}
function hullRect(G, id, tall) {
  const q = G.nodes[id]
  if (G.mode === 'stick-top') return G.P ? [q.x - 48, 222, q.x + 48, 320] : [q.x - 92, 196, q.x + 50, 284]
  if (G.P) return [Math.max(10, q.x - 88), 384, Math.min(530, q.x + 88), tall === 'two' ? 540 : 520]
  return [q.x - 110, 382, q.x + 130, tall ? 498 : 474]
}
// props: mode; nodes { id: { o, hi, dark, offline, dead, ghost, nameO, name, addr, addrO, addrP, vlanO, vlan, vlanHi, glyph } };
// links { id: { o, p, hi, thick, ghost (dashed what-if), flow, dir, cut, grey, to } }; hulls { v10 | v20 | v30: { o, p, glow } };
// ghostCables { n, o, p }; outline { o, glow }; children drawn above
export function BldgMap({ P, t = 0, reduced, mode = 'stick', o = 1, nodes = {}, links = {}, hulls = {}, ghostCables, outline, children }) {
  if (o <= 0.001) return null
  const G = bldgGeo(P, mode)
  const nd = id => ({ o: 1, ...(nodes[id] || {}) })
  const lk = id => ({ o: 1, ...(links[id] || {}) })
  const anyAddr = PCS.some(id => (nodes[id]?.addrO || 0) > 0.001)
  const hullIds = { v10: 'StaffPC', v20: 'ExamPC', v30: 'LabPC' }
  const ol = outline && dflt(outline.o) > 0.001 && G.outline
  return (
    <g opacity={o}>
      {ol && <Hull rect={ol} o={outline.o} glow={outline.glow || 0} r={20} w={2.2} c={SEC} dash="10 8" />}
      {Object.entries(hullIds).map(([h, id]) => {
        const v = hulls[h]
        if (!v || !G.nodes[id] || dflt(v.o) <= 0.001) return null
        return <Hull key={h} rect={hullRect(G, id, P && Array.isArray(nodes[id]?.vlan) ? 'two' : anyAddr)} o={v.o} p={dflt(v.p)} glow={v.glow || 0} r={16} w={2.2} />
      })}
      {ghostCables && dflt(ghostCables.o) > 0.001 && G.nodes.NewBldg && (() => {
        const xs = P ? [40, 150, 200, 330, 390, 500, 512] : [120, 300, 380, 580, 650, 850, 900]
        const ny = P ? 400 : 400
        const a = G.nodes.NewBldg
        return xs.slice(0, ghostCables.n ?? 7).map((x, i) => {
          const [p0, p1] = segBetween(a, { type: 'pc', x, y: ny, s: 0.4 })
          const k = clamp(dflt(ghostCables.p) * 7 - i)
          return <line key={i} x1={p0[0]} y1={p0[1]} x2={mix(p0[0], p1[0], k)} y2={mix(p0[1], p1[1], k)} stroke={WARN} strokeWidth="2" strokeDasharray="6 6" opacity={0.75 * ghostCables.o} />
        })
      })()}
      {Object.entries(G.links).map(([id, pts]) => {
        const L = lk(id)
        const ends = id.startsWith('c') ? [G.nodes.NewBldg, G.nodes[{ cStaff: 'StaffPC', cExam: 'ExamPC', cLab: 'LabPC' }[id]]] : null
        const defaultOff = id.startsWith('c') ? mode !== 'cables' : id === 'trunk2' ? !G.nodes.BldgR2 || dflt(nd('BldgR2').o, 1) <= 0.001 : false
        if ((links[id] == null && defaultOff) || L.o <= 0.001) return null
        let path = pts
        if (L.to) path = [pts[0], L.to]
        const oo = L.o * (ends ? Math.min(nd('NewBldg').o, 1) : 1)
        if (path.length === 2) {
          return <Link key={id} a={path[0]} b={path[1]} t={t} reduced={reduced} ra={0} rb={0} o={oo} p={dflt(L.p)} hi={L.hi || 0} thick={L.thick || 0} flow={L.flow || 0} dir={L.dir || 1} cut={L.cut || 0} grey={L.grey || 0} dashed={L.ghost} />
        }
        const shown = partialPts(path, dflt(L.p))
        return (
          <g key={id} opacity={oo}>
            {(L.hi || 0) > 0.001 && <path d={dOf(shown)} fill="none" stroke={WARN} strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" opacity={0.35 * L.hi} />}
            <path d={dOf(shown)} fill="none" stroke={SEC} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          </g>
        )
      })}
      {Object.entries(G.nodes).map(([id, q]) => {
        const v = nd(id)
        if (v.o <= 0.001) return null
        const vl = v.vlan ?? (P && mode !== 'stick-top' ? VLAN_OF[id] && `${VLAN_OF[id][0]} · ${VLAN_OF[id][1]}` : VLAN_OF[id] && (mode === 'stick-top' ? VLAN_OF[id][0] : VLAN_OF[id]))
        const vlO = v.vlanO || 0
        const clampX = (x, w, anchor) => (P && anchor === 'middle' ? Math.min(508 - w / 2, Math.max(32 + w / 2, x)) : x)
        return (
          <g key={id}>
            <Dev type={q.type} x={q.x} y={q.y} s={q.s} t={t} reduced={reduced} o={v.o} hi={v.hi || 0} dark={v.dark || 0} offline={v.offline || 0} dead={v.dead || 0} ghost={v.ghost || 0} />
            <Lt x={q.name[0]} y={q.name[1]} s={P ? 19 : 20} w={700} anchor={q.name[2]} o={dflt(v.nameO, 1) * Math.min(1, v.o * 1.4)}>{v.name ?? id}</Lt>
            {q.addr && v.addr && (v.addrO || 0) > 0.001 && (
              <Lt x={clampX(q.addr[0], monoW(v.addr), q.addr[2])} y={q.addr[1]} s={19} w={700} mono anchor={q.addr[2]} o={v.addrO} fill={v.addrFill}>{typ(v.addr, dflt(v.addrP))}</Lt>
            )}
            {q.vlan && vl && vlO > 0.001 && (
              <g opacity={vlO}>
                {Array.isArray(vl)
                  ? vl.map((line, i) => (
                    <g key={i}>
                      {i === 0 && glowR((q.vlan[2] === 'middle' ? q.vlan[0] - boldW(line) / 2 : q.vlan[2] === 'end' ? q.vlan[0] - boldW(line) : q.vlan[0]) - 4, q.vlan[1] - 19, boldW(line) + 8, 26, v.vlanHi || 0, 6)}
                      <Lt x={q.vlan[0]} y={q.vlan[1] + i * 24} s={19} w={i ? 600 : 700} anchor={q.vlan[2]} fill={i ? SEC : PRI}>{line}</Lt>
                    </g>
                  ))
                  : (() => {
                    const w = boldW(vl)
                    const x = clampX(q.vlan[0], w, q.vlan[2])
                    const x0 = q.vlan[2] === 'end' ? x - w : q.vlan[2] === 'middle' ? x - w / 2 : x
                    return <g>{glowR(x0 - 4, q.vlan[1] - 19, w + 8, 26, v.vlanHi || 0, 6)}<Lt x={x} y={q.vlan[1]} s={19} w={700} anchor={q.vlan[2]}>{vl}</Lt></g>
                  })()}
              </g>
            )}
            {v.glyph}
          </g>
        )
      })}
      {children}
    </g>
  )
}
export function bldgPoint(P, mode, id) { const q = bldgGeo(P, mode).nodes[id]; return q ? [q.x, q.y] : null }

// ====================================================================================================================
// TagFrame — a frame chip with a separate 802.1Q tag cell that slides on, retypes and drops off
// ====================================================================================================================
// x, y = the frame body's centre; tag { text, o, slide (0..1: slides on from the left), drop (0..1: lifts off and fades),
// warn (amber text), glow, p (typing) }; label (the body text)
export function TagFrame({ x, y, o = 1, tag, label = 'frame', glow = 0, check = 0, bodyW }) {
  if (o <= 0.001) return null
  const W = bodyW || boldW(label, 19) + 24, H = 34
  const tt = tag && tag.text ? typ(tag.text, dflt(tag.p)) : ''
  const tw_ = tag ? Math.max(48, boldW(tag.text, 19) + 22) : 0
  const sl = tag ? clamp(dflt(tag.slide)) : 0
  const dr = tag ? clamp(tag.drop || 0) : 0
  const tx1 = x - W / 2 - 3 - (1 - sl) * 30
  const ty = y - dr * 26
  const tO = tag ? dflt(tag.o) * sl * (1 - dr) : 0
  return (
    <g opacity={o} data-obj="frame">
      {glowR(x - W / 2, y - H / 2, W, H, glow, 8)}
      <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      <Txt x={x} y={y + 7} s={19} w={800}>{label}</Txt>
      {tO > 0.001 && (
        <g opacity={tO}>
          {glowR(tx1 - tw_, ty - H / 2, tw_, H, tag.glow || 0, 8)}
          {dr > 0.001 && <rect x={tx1 - tw_ - 5} y={ty - H / 2 - 5} width={tw_ + 10} height={H + 10} rx="10" fill={WARN} opacity={0.4 * Math.sin(Math.PI * dr)} />}
          <rect x={tx1 - tw_} y={ty - H / 2} width={tw_} height={H} rx="8" fill={tint('var(--text-primary)', 14)} stroke={PRI} strokeWidth="2.4" />
          <Txt x={tx1 - tw_ / 2} y={ty + 7} s={19} w={800} fill={tag.warn ? 'var(--warning)' : PRI}>{tt}</Txt>
        </g>
      )}
      <Check x={x + W / 2} y={y - H / 2} s={0.8} o={check} />
    </g>
  )
}
export const tagFrameW = (tagText, label = 'frame') => boldW(label, 19) + 24 + (tagText ? Math.max(48, boldW(tagText, 19) + 22) + 3 : 0)


// ====================================================================================================================
// stick-why
// ====================================================================================================================
const SUBNET = { StaffPC: '172.16.40.0/25', ExamPC: '172.16.40.128/26', LabPC: '172.16.40.192/27' }
const SUBNET_P = { StaffPC: '…40.0/25', ExamPC: '…40.128/26', LabPC: '…40.192/27' }
// a TagFrame positioned by its whole chip's centre
export function TagFrameAt({ x, y, tagText, ...rest }) {
  const W = tagFrameW(tagText)
  const bodyW = boldW('frame', 19) + 24
  return <TagFrame x={x + W / 2 - bodyW / 2} y={y} {...rest} />
}
function Legend({ P, rows }) {
  const X = P ? 24 : 596, W = P ? 492 : 304, Y = P ? [574, 608] : [110, 144]
  return rows.map((r, i) => (
    <g key={i} opacity={r.slot}>
      <rect x={X} y={Y[i] - 23} width={W} height={30} rx="8" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 6" opacity={1 - clamp(r.p * 3)} />
      {glowR(X + 8, Y[i] - 21, boldW(r.text) + 8, 26, r.hi || 0, 6)}
      <Txt x={X + 12} y={Y[i]} s={19} w={700} anchor="start">{typ(r.text, r.p)}</Txt>
    </g>
  ))
}
function StickWhy({ A, P }) {
  const b = A.b, t = A.t
  const G = bldgGeo(P, 'stick')
  const nd = G.nodes
  const pt = id => [nd[id].x, nd[id].y]
  const dock = <DockChip P={P} text="New building · 3 subnets, 1 cable" p={tp(A, 'job0', 'New building · 3 subnets, 1 cable')} o={fi(A, 'job0', 0.3)} />
  // b0 preamble: the class-progress strip (jobs 1 and 2 tick, "½", the Lab 27 note); it folds away on "Job"
  let strip = null
  if (b === 0) {
    const sO = fo(A, 'job0', 0.4)
    const tick = fi(A, 'done0', 0.3)
    const items = [
      { text: tick > 0.5 ? '1 Route ✓' : '1 Route', o: mix(0.35, 1, tick), hi: pk(A, 'done0', 1) },
      { text: tick > 0.5 ? '2 Backup ✓' : '2 Backup', o: mix(0.35, 1, tick), hi: pk(A, 'done0', 1, 0.15) },
      { text: '3', o: 0.35 }, { text: '4', o: 0.35 },
      { text: '½', o: fi(A, 'halfway0', 0.3), hi: pk(A, 'halfway0', 1), tone: 'neutral' },
    ]
    const w = it => tagW(it.text)
    const gap = 8
    const rows = P ? [[0, 1], [2, 3, 4]] : [[0, 1, 2, 3, 4]]
    const rowY = P ? [46, 80] : [46]
    const placed = []
    rows.forEach((r, ri) => {
      const tot = r.reduce((a, i) => a + w(items[i]) + gap, -gap)
      let x = P ? 24 : 480 - tot / 2
      r.forEach(i => { placed.push({ ...items[i], x, y: rowY[ri] }); x += w(items[i]) + gap })
    })
    const last = placed[placed.length - 1]
    const noteAt = P ? [last.x + w(last) + 10, 80, 'start'] : [480, 86, 'middle']
    strip = (
      <g opacity={sO}>
        {placed.map((it, i) => <Tag key={i} x={it.x} y={it.y} text={it.text} o={it.o} hi={it.hi || 0} tone={it.tone || 'soft'} />)}
        {placed.slice(0, 2).map((it, i) => <g key={`b${i}`}>{burst(A, 'done0', it.x + w(it) - 14, it.y, 18, PRI)}</g>)}
        <Tag x={noteAt[0]} y={noteAt[1]} anchor={noteAt[2]} text="Lab 27 · the NAT table" tone="warn" p={tp(A, 'normal0', 'Lab 27 · the NAT table')} o={fi(A, 'normal0', 0.3)} hi={pk(A, 'click0', 1.2)} />
      </g>
    )
  }
  const swO = fi(A, 'switch1', 0.5)
  const morph = A.p('switch1', 0.8, 0, easeInOut)
  const swTop = k => [nd.BldgSW.x + (k - 1) * 18, nd.BldgSW.y - 20 * nd.BldgSW.s - 1]
  const pcTop = id => [nd[id].x, nd[id].y - 26 * nd[id].s - 1]
  const rOff = fo(A, 'trunk3', 0.5)
  const cab = (id, k) => ({ o: rOff, hi: pk(A, 'three1', 1.2, k * 0.12), to: lerp2(pcTop(id), swTop(k), morph) })
  const accessHi = pk(A, 'access2', 1.2)
  const pcGlow = { StaffPC: pk(A, 'staff0', 1.1), ExamPC: pk(A, 'rooms0', 1.1), LabPC: pk(A, 'equipment0', 1.1) }
  const pcNode = id => ({
    hi: pcGlow[id], addr: P ? SUBNET_P[id] : SUBNET[id], addrO: fi(A, 'subnets0', 0.3), addrP: tp(A, 'subnets0', SUBNET[id]),
    vlanO: fi(A, 'vlans1', 0.35), vlanHi: id === 'StaffPC' ? pk(A, 'belongs3', 1.2) : 0, vlan: P ? VLAN_OF[id] : undefined,
  })
  // ports at NewBldg's cable ends
  const portAt = P ? [[128, 180, 'end'], [188, 224, 'end'], [214, 172, 'start']] : [[270, 176, 'end'], [366, 204, 'start'], [412, 150, 'start']]
  const portO = fi(A, 'port0', 0.3) * fo(A, 'switch1', 0.4)
  // b2–b3: frames
  const trunkPts = G.links.trunk // [routerEnd, switchEnd]
  const up = trunkPts.slice().reverse()
  const frames = []
  if (b === 2) {
    const k = A.p('ordinary2', 0.9, 0, easeInOut)
    const cab_ = G.links.staff
    const q = lerp2(cab_[0], cab_[1], k)
    frames.push(<TagFrameAt key="f2" x={q[0] + (P ? 0 : -10)} y={q[1] - (P ? 10 : 18)} o={fi(A, 'ordinary2', 0.3) * fo(A, 'exist2', 0.4, 0.6)} />)
  }
  if (b === 3) {
    const tagText = A.on('number3') ? '802.1Q · VLAN 10' : A.on('tag3') ? '802.1Q' : ' '
    const climb = A.p('far3', 0.9, 0, easeInOut)
    const q = lerp2(lerp2(up[0], up[1], 0.3), lerp2(up[0], up[1], 0.55), climb)
    frames.push(<TagFrameAt key="f3" x={q[0]} y={q[1]} tagText={tagText} o={fi(A, 'adds3', 0.3) * fo(A, 'delivering3', 0.3)}
      tag={{ text: tagText, slide: A.p('adds3', 0.6, 0, easeInOut), p: A.on('number3') ? mix(0.4, 1, A.p('number3', 0.5, 0, lin)) : A.on('tag3') ? A.p('tag3', 0.4, 0, lin) : 1, glow: pk(A, 'tag3', 1) + pk(A, 'belongs3', 1.2) }} />)
    // a VLAN 10 frame comes back down the trunk; the tag comes off at the switch, then out StaffPC's access port
    const down = A.p('delivering3', 1.1, 0, easeInOut)
    const out = A.p('removes3', 0.8, 0.4, easeInOut)
    const lab = G.links.staff
    const q2 = out > 0 ? lerp2(lab[0], lab[1], out) : lerp2(lerp2(up[0], up[1], 0.55), lerp2(up[0], up[1], 0.3), down)
    const t30 = '802.1Q · VLAN 10'
    frames.push(<TagFrameAt key="f30" x={q2[0] + (out > 0 && !P ? 30 : 0)} y={q2[1] - (out > 0 ? 18 : 0)} tagText={A.p('removes3', 0.4) >= 0.999 ? '' : t30} o={fi(A, 'delivering3', 0.3)}
      tag={{ text: t30, slide: 1, drop: A.p('removes3', 0.4) }} check={fi(A, 'removes3', 0.3, 1.2)} />)
    // three tiny VLAN chips ride the trunk once
    ;[10, 20, 30].forEach((v, i) => {
      const k = A.p('many3', 1.0, i * 0.25, easeInOut)
      if (k <= 0 || k >= 1) return
      const q3 = lerp2(up[0], up[1], k)
      frames.push(<MiniChip key={`v${v}`} x={q3[0] + (P ? 26 : 30)} y={q3[1]} lines={[{ text: String(v) }]} o={Math.sin(Math.PI * k)} />)
    })
  }
  const legend = (
    <Legend P={P} rows={[
      { slot: fi(A, 'kinds2', 0.3), text: 'access port: one VLAN', p: tp(A, 'access2', 'access port: one VLAN'), hi: pk(A, 'access2', 1) },
      { slot: fi(A, 'kinds2', 0.3), text: 'trunk port: many VLANs', p: tp(A, 'trunk3', 'trunk port: many VLANs'), hi: pk(A, 'trunk3', 1) },
    ]} />
  )
  return (
    <g>
      <BldgMap P={P} t={t} reduced={A.reduced} mode="stick"
        outline={{ o: fi(A, 'building0', 0.4), glow: pk(A, 'building0', 1.2) }}
        nodes={{
          NewBldg: { hi: pk(A, 'far3', 1.2, 0.6) }, BldgR2: { o: 0 }, BldgSW: { o: swO, nameO: swO },
          StaffPC: pcNode('StaffPC'), ExamPC: pcNode('ExamPC'), LabPC: pcNode('LabPC'),
        }}
        links={{
          cStaff: cab('StaffPC', 0), cExam: cab('ExamPC', 1), cLab: cab('LabPC', 2),
          staff: { o: swO, p: morph, hi: accessHi + pk(A, 'plugged2', 1.1) }, exam: { o: swO, p: morph, hi: accessHi }, lab: { o: swO, p: morph, hi: accessHi },
          trunk: { o: fi(A, 'trunk3', 0.4), thick: 1, hi: pk(A, 'trunk3', 1.2) + pk(A, 'far3', 1.2) },
        }}
        hulls={{ v10: { o: fi(A, 'vlans1', 0.3), p: A.p('vlans1', 0.8), glow: pk(A, 'separate1', 1.2) + pk(A, 'belongs3', 1.2) }, v20: { o: fi(A, 'vlans1', 0.3), p: A.p('vlans1', 0.8, 0.15), glow: pk(A, 'separate1', 1.2, 0.15) }, v30: { o: fi(A, 'vlans1', 0.3), p: A.p('vlans1', 0.8, 0.3), glow: pk(A, 'separate1', 1.2, 0.3) } }}
        ghostCables={{ o: fi(A, 'ports1', 0.3) * fo(A, 'switch1', 0.4), p: A.p('ports1', 0.8) }}
      >
        {portAt.map(([x, y, an], i) => <Lt key={i} x={x} y={y} s={19} w={700} anchor={an} o={portO}>{`G0/${i}`}</Lt>)}
      </BldgMap>
      <Tag x={P ? 200 : 350} y={P ? 124 : 110} text="Lab 21 · 1.7" o={fi(A, 'lab0', 0.3)} />
      <Tag x={P ? 150 : 264} y={P ? 80 : 110} anchor={P ? 'middle' : 'end'} text="172.16.40.0/24" mono o={fi(A, 'carved0', 0.3)} p={tp(A, 'carved0', '172.16.40.0/24')} />
      <Tag x={P ? 300 : 560} y={P ? 196 : 150} anchor={P ? 'middle' : 'start'} text="10 ports, 10 cables?" tone="warn" o={fi(A, 'ports1', 0.3) * fo(A, 'switch1', 0.4)} />
      <Tag x={P ? 322 : 546} y={P ? 270 : 260} text="more in 2.2" o={fi(A, 'depth1', 0.3)} />
      <Tag x={P ? 110 : 300} y={P ? 356 : 352} anchor="middle" text="untagged" o={fi(A, 'exist2', 0.3)} />
      {legend}
      {frames}
      {strip}
      {dock}
    </g>
  )
}


// ====================================================================================================================
// subifs — the subinterface lane, the command, SubifTable, router on a stick
// ====================================================================================================================
const SUBIF_ROWS = [
  { name: 'G0/0.10', vlan: '10 (Staff)', vlanP: 'VLAN 10 Staff', addr: '172.16.40.1/25' },
  { name: 'G0/0.20', vlan: '20 (Exam rooms)', vlanP: 'VLAN 20 Exam', addr: '172.16.40.129/26' },
  { name: 'G0/0.30', vlan: '30 (Lab equipment)', vlanP: 'VLAN 30 Lab', addr: '172.16.40.193/27' },
]
// the subinterface lane: header "G0/0" + three lines; lines [{ p, hi, dotHi }], slotsO
function SubifLane({ P, o = 1, head = {}, lines = [], slotsO = 0, x, y }) {
  if (o <= 0.001) return null
  const X = x ?? (P ? 240 : 76), Y0 = y ?? (P ? 92 : 98), pitch = P ? 28 : 32
  const cw = 20 * MONO_K
  return (
    <g opacity={o}>
      {glowR(X - 5, Y0 - 20, monoW('G0/0', 20) + 10, 26, head.hi || 0, 6)}
      <Txt x={X} y={Y0} s={20} w={700} mono anchor="start" o={dflt(head.o)}>{typ('G0/0', dflt(head.p))}</Txt>
      {SUBIF_ROWS.map((r, i) => {
        const v = lines[i] || {}
        const yy = Y0 + (i + 1) * pitch
        return (
          <g key={i}>
            <rect x={X - 4} y={yy - 21} width={monoW(r.name, 20) + 8} height={27} rx="6" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 5" opacity={slotsO * (1 - clamp((v.p || 0) * 4))} />
            {glowR(X - 5, yy - 20, monoW(r.name, 20) + 10, 26, v.hi || 0, 6)}
            {(v.dotHi || 0) > 0.001 && <rect x={X + 4 * cw - 3} y={yy - 21} width={3 * cw + 6} height={28} rx="6" fill={tint('var(--text-primary)', 22)} opacity={v.dotHi} />}
            <Txt x={X} y={yy} s={20} w={700} mono anchor="start">{typ(r.name, v.p || 0)}</Txt>
          </g>
        )
      })}
    </g>
  )
}
// SubifTable: desktop a table card (header + 3 rows); phone three cards. rows [{ p (0..3 cells), o, addrHi, slot, gw }]
function SubifTable({ P, o = 1, headP = 0, rows = [], colHi = 0 }) {
  if (o <= 0.001) return null
  if (P) {
    return (
      <g opacity={o}>
        {SUBIF_ROWS.map((r, i) => {
          const v = rows[i] || {}
          const y0 = 360 + i * 100
          if (!(v.slot > 0.001) && !(v.p > 0.001)) return null
          const l1 = `${r.name} · ${r.vlanP}`
          return (
            <g key={i}>
              <rect x={24} y={y0} width={492} height={88} rx="12" fill="var(--surface)" stroke={v.p > 0.001 ? SEC : 'var(--border)'} strokeWidth="2" strokeDasharray={v.p > 0.001 ? undefined : '8 7'} opacity={Math.max(v.slot || 0, v.p > 0 ? 1 : 0)} />
              <Txt x={40} y={y0 + 34} s={20} w={800} anchor="start">{typ(l1, clamp((v.p || 0) * 1.5))}</Txt>
              {glowR(36, y0 + 50, monoW(r.addr, 20) + 8, 28, (v.addrHi || 0) + colHi, 6)}
              <Txt x={40} y={y0 + 70} s={20} w={700} mono anchor="start">{typ(r.addr, clamp((v.p || 0) * 1.5 - 0.5))}</Txt>
              <Tag x={56 + monoW(r.addr, 20)} y={y0 + 63} text="✓ gw" tone="ok" o={v.gw || 0} />
            </g>
          )
        })}
      </g>
    )
  }
  const cols = [60, 214, 432, 716]
  const heads = ['Subinterface', 'VLAN tag', 'Gateway address', 'Encapsulation']
  return (
    <g opacity={o} data-obj="subif table">
      <rect x={40} y={314} width={880} height={136} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" opacity={clamp(headP * 3)} />
      {heads.map((h, i) => <Txt key={i} x={cols[i]} y={340} s={19} w={800} anchor="start" fill={SEC}>{typ(h, clamp(headP * 4 - i))}</Txt>)}
      {colHi > 0.001 && <rect x={cols[2] - 10} y={350} width={230} height={98} rx="8" fill={WARN} opacity={0.16 * colHi} />}
      {SUBIF_ROWS.map((r, i) => {
        const v = rows[i] || {}
        const y = 374 + i * 33
        const p = v.p || 0
        return (
          <g key={i}>
            {(v.slot || 0) > 0.001 && p < 0.01 && <rect x={52} y={y - 24} width={856} height={32} rx="6" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 6" opacity={v.slot} />}
            <Txt x={cols[0]} y={y} s={20} w={700} mono anchor="start">{typ(r.name, clamp(p))}</Txt>
            <Txt x={cols[1]} y={y} s={20} w={700} anchor="start">{typ(r.vlan, clamp(p - 1))}</Txt>
            {glowR(cols[2] - 5, y - 20, monoW(r.addr, 20) + 10, 27, v.addrHi || 0, 6)}
            <Txt x={cols[2]} y={y} s={20} w={700} mono anchor="start">{typ(r.addr, clamp(p - 2))}</Txt>
            <Txt x={cols[3]} y={y} s={20} w={700} mono anchor="start">{typ(`dot1Q ${10 * (i + 1)}`, clamp(p - 3))}</Txt>
          </g>
        )
      })}
    </g>
  )
}
function Subifs({ A, P }) {
  const b = A.b, t = A.t
  const G = bldgGeo(P, 'stick-top')
  const nd = G.nodes
  const dock = <DockChip P={P} text="New building · 3 subnets, 1 cable" />
  const tr = G.links.trunk // [router end, switch end]
  // the lane
  const lines = [['ten0', 'tag1'], ['twenty0'], ['thirty0']].map(([k], i) => ({
    p: tp(A, k, SUBIF_ROWS[i].name),
    hi: (i === 0 ? pk(A, 'tag1', 1.2) : 0) + pk(A, 'networks4', 0.9, i * 0.35),
    dotHi: i === 0 ? fi(A, 'name2', 0.3) * fo(A, 'table3', 0.4) : 0,
  }))
  const lane = <SubifLane P={P} head={{ p: tp(A, 'split0', 'G0/0'), hi: pk(A, 'port4', 1.2) }} lines={lines} slotsO={fi(A, 'subinterfaces0', 0.3)} />
  // on "split": the one trunk drawn as three lanes, one per VLAN
  const trk = G.links.trunk
  const lanesO = fi(A, 'split0', 0.4) * fo(A, 'stick4', 0.3)
  const lanes = lanesO > 0.001 && (
    <g opacity={lanesO}>
      <line x1={trk[0][0]} y1={trk[0][1]} x2={trk[1][0]} y2={trk[1][1]} stroke="var(--background)" strokeWidth="22" />
      {[-7, 0, 7].map(dx => <line key={dx} x1={trk[0][0] + dx} y1={trk[0][1] + 2} x2={trk[1][0] + dx} y2={trk[1][1] - 2} stroke={PRI} strokeWidth="2.2" />)}
      <Lt x={trk[0][0] - 16} y={(trk[0][1] + trk[1][1]) / 2 + 7} s={19} w={700} anchor="end">10 · 20 · 30</Lt>
    </g>
  )
  // b1: the command (desktop: the table zone's first line; phone: card 1)
  const cmd = 'encapsulation dot1Q 10'
  const addrApp = ' · 172.16.40.1/25'
  const cmdText = cmd + (A.on('address1') ? typ(addrApp, tp(A, 'address1', addrApp)) : '')
  const cmdO = b === 1 ? fi(A, 'encapsulation1', 0.3) : b === 2 ? 1 : b === 3 ? fo(A, 'table3', 0.4) : 0
  const cmdP = b === 1 ? tp(A, 'encapsulation1', cmd) : 1
  const tiesHi = pk(A, 'ties2', 1.4)
  const command = cmdO > 0.001 && (P ? (
    <g opacity={cmdO}>
      <rect x={24} y={360} width={492} height={88} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {glowR(36, 372, monoW(cmd + addrApp) + 8, 28, tiesHi, 6)}
      <Txt x={40} y={392} s={19} w={700} mono anchor="start">{typ(cmdText, b === 1 && !A.on('address1') ? cmdP : 1)}</Txt>
      {b >= 2 || A.on('ties2') ? <line x1={40} y1={400} x2={40 + monoW(cmd) * A.p('ties2', 0.5)} y2={400} stroke={WARN} strokeWidth="3" strokeLinecap="round" /> : null}
      <Txt x={40} y={428} s={19} w={700} anchor="start" o={fi(A, 'gateway1', 0.3)}>= StaffPC’s gateway</Txt>
      <Tag x={500} y={360} anchor="end" text="this ties it" tone="warn" o={fi(A, 'ties2', 0.3)} />
    </g>
  ) : (
    <g opacity={cmdO}>
      {glowR(52, 318, monoW(cmd + addrApp) + 16, 28, tiesHi, 6)}
      <Txt x={60} y={338} s={19} w={700} mono anchor="start">{typ(cmdText, b === 1 && !A.on('address1') ? cmdP : 1)}</Txt>
      <line x1={58} y1={348} x2={58 + (monoW(cmd) + 4) * A.p('ties2', 0.5)} y2={348} stroke={WARN} strokeWidth="3" strokeLinecap="round" />
      <Tag x={60 + monoW(cmd + addrApp) + 14} y={331} text="this ties it" tone="warn" o={fi(A, 'ties2', 0.3)} />
    </g>
  ))
  // b1: frames on the trunk
  const fr = []
  if (b === 1) {
    const upK = A.p('accept1', 0.55, 0, easeInOut), dnK = A.p('send1', 0.8, 0, easeInOut)
    const lo = lerp2(tr[1], tr[0], 0.15), hiPt = lerp2(tr[1], tr[0], 0.85)
    const upAt = lerp2(lo, hiPt, upK), dnAt = lerp2(hiPt, lo, dnK)
    const off = P ? -28 : 0
    fr.push(<TagFrameAt key="u" x={upAt[0] + off} y={upAt[1]} tagText="VLAN 10" tag={{ text: 'VLAN 10', slide: 1 }} o={fi(A, 'accept1', 0.2) * fo(A, 'send1', 0.15)} />)
    fr.push(<TagFrameAt key="d" x={dnAt[0] + off} y={dnAt[1]} tagText="VLAN 10" tag={{ text: 'VLAN 10', slide: 1 }} o={fi(A, 'send1', 0.15) * fo(A, 'address1', 0.3, 0.6)} />)
  }
  // the gateway card under StaffPC (desktop) and the "✓ gw" tags
  const gwO = fi(A, 'gateway1', 0.3)
  const gwCard = !P && (
    <g opacity={gwO}>
      <Tag x={nd.StaffPC.x} y={296} anchor="middle" text="gateway 172.16.40.1" tone="neutral" hi={pk(A, 'gateway1', 1.2) + pk(A, 'already3', 1)} />
      <Check x={nd.StaffPC.x - 132} y={296} s={0.75} o={fi(A, 'already3', 0.3)} />
    </g>
  )
  const gwTags = !P && ['ExamPC', 'LabPC'].map(id => <Tag key={id} x={nd[id].x} y={296} anchor="middle" text="✓ gw" tone="ok" o={fi(A, 'already3', 0.3, id === 'LabPC' ? 0.2 : 0.1)} />)
  // b2 tags
  const habitO = b === 2 ? fi(A, 'habit2', 0.3) : b === 3 ? fo(A, 'table3', 0.4) : 0
  // desktop: in the empty table zone under the command it contrasts with (beside the lane it sat on BldgSW)
  const habit = (
    <g opacity={habitO}>
      <Tag x={P ? 270 : 60} y={P ? 474 : 378} anchor={P ? 'middle' : 'start'} text="= VLAN 10, by habit" />
    </g>
  )
  // b2: the real IOS lines as a card in the empty space
  const iosO = b === 2 ? fi(A, 'name2', 0.4) : b === 3 ? fo(A, 'table3', 0.4) : 0
  const iosLines = ['interface g0/0.10', 'encapsulation dot1Q 10', 'ip address 172.16.40.1 255.255.255.128']
  const ios = iosO > 0.001 && (
    <Card x0={P ? 24 : 440} y0={P ? 496 : 362} x1={P ? 516 : 920} y1={P ? 596 : 452} o={iosO} obj="ios">
      {iosLines.map((l, i) => <Txt key={i} x={P ? 40 : 456} y={(P ? 524 : 390) + i * 26} s={19} w={700} mono anchor="start" fill={i === 1 ? PRI : SEC}>{l}</Txt>)}
    </Card>
  )
  const logical = <Tag x={P ? 330 : 76} y={P ? 150 : 228} text="logical" dash o={fi(A, 'logical0', 0.3) * fo(A, 'tag1', 0.4)} />
  // b3 the table
  const rowP = (k, i) => (b === 3 ? 4 * A.p(k, 1.0, 0, lin) : b > 3 ? 4 : 0) * (i >= 0 ? 1 : 0)
  const tRows = [
    { p: rowP('staff3', 0), addrHi: pk(A, 'twentyfive3', 1.2), gw: fi(A, 'already3', 0.3) },
    { p: rowP('rooms3', 1), slot: fi(A, 'v20', 0.3), gw: fi(A, 'already3', 0.3, 0.15) },
    { p: rowP('equipment3', 2), addrHi: pk(A, 'twentyseven3', 1.2), gw: fi(A, 'already3', 0.3, 0.3) },
  ]
  const tableO = b === 3 ? 1 : b === 4 ? (P ? fo(A, 'lab4', 0.4) : 1) : 0
  const table = (
    <SubifTable P={P} o={tableO} headP={b === 3 ? A.p('table3', 1.0, 0, lin) : b > 3 ? 1 : 0} rows={tRows} colHi={pk(A, 'gateway3', 1.3)} />
  )
  // b4
  const stickPill = <Tag x={P ? 130 : 300} y={P ? 182 : 170} anchor="middle" text="router on a stick" tone="neutral" o={fi(A, 'stick4', 0.3)} hi={pk(A, 'stick4', 1)} />
  const stripText = `steps 1–3${!P && A.on('build4') ? typ(' · build router on a stick', tp(A, 'build4', ' · build router on a stick')) : ''}`
  const stripSub = P ? (A.on('simulation4') ? 'Simulation mode shows the tag' : A.on('build4') ? 'build router on a stick' : ' ') : A.on('simulation4') ? 'Simulation mode shows the tag' : ' '
  const stripSubP = P ? (A.on('simulation4') ? tp(A, 'simulation4', stripSub) : tp(A, 'build4', stripSub)) : tp(A, 'simulation4', stripSub)
  const strip = b === 4 && (
    <LabStrip P={P} x={P ? 24 : 40} y={P ? 360 : 452} w={P ? 492 : 880} lab="28" text={stripText} o={fi(A, 'lab4', 0.35, P ? 0.3 : 0)} sub={stripSub} subP={stripSubP} />
  )
  const tfO = b === 4 ? fi(A, 'simulation4', 0.3, 0.4) : 0
  const tfAt = P ? [270, 470] : [800, 484]
  const tagFrame = tfO > 0.001 && (
    <g transform={`translate(${tfAt[0]} ${tfAt[1]}) scale(${mix(0.85, 1, A.p('simulation4', 0.35, 0.4, backOut))}) translate(${-tfAt[0]} ${-tfAt[1]})`}>
      <TagFrameAt x={tfAt[0]} y={tfAt[1]} tagText="VLAN 10" tag={{ text: 'VLAN 10', slide: 1, glow: pk(A, 'number4', 1.2) + pk(A, 'tag4', 1) }} o={tfO} />
    </g>
  )
  return (
    <g>
      <BldgMap P={P} t={t} reduced={A.reduced} mode="stick-top"
        nodes={{
          NewBldg: { hi: pk(A, 'routers0', 1.2) }, BldgSW: {},
          StaffPC: { vlanO: 1, hi: pk(A, 'gateway1', 1.2) }, ExamPC: { vlanO: 1 }, LabPC: { vlanO: 1 },
        }}
        links={{ trunk: { thick: 1, hi: pk(A, 'trunk0', 1.2) + pk(A, 'cable4', 1.2) } }}
      />
      {lanes}
      {lane}
      {logical}
      {habit}
      {ios}
      {table}
      {command}
      {gwCard}
      {gwTags}
      {fr}
      {stickPill}
      {strip}
      {tagFrame}
      {dock}
    </g>
  )
}


// ====================================================================================================================
// stick-walk — one ping up the trunk and back down in four steps
// ====================================================================================================================
const STEPS = [['1 · up the trunk,', 'tagged 10'], ['2 · routed', ''], ['3 · down the trunk,', 'tagged 30'], ['4 · tag removed,', 'delivered']]
function StepLane({ P, slotsO = 1, steps = [], extra, o = 1, current }) {
  if (o <= 0.001) return null
  if (P) {
    // one step at a time
    const k = current ?? -1
    return (
      <g opacity={o}>
        <rect x={24} y={556} width={492} height={80} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray={k < 0 ? '8 7' : undefined} opacity={slotsO} />
        {steps.map((v, i) => (v.o > 0.001 ? (
          <g key={i} opacity={v.o}>
            {glowR(34, 566, 472, 32, v.hi || 0, 8)}
            <Txt x={40} y={588} s={20} w={800} anchor="start">{typ(`${STEPS[i][0]} ${STEPS[i][1]}`.trim().replace(/,$/, ''), dflt(v.p))}</Txt>
          </g>
        ) : null))}
        {extra}
      </g>
    )
  }
  const w = 214, gap = 8
  return (
    <g opacity={o}>
      {STEPS.map((st, i) => {
        const v = steps[i] || {}
        const x0 = 40 + i * (w + gap)
        const p = dflt(v.p, 0)
        return (
          <g key={i} opacity={slotsO}>
            {glowR(x0, 470, w, 46, v.hi || 0, 10)}
            <rect x={x0} y={470} width={w} height={46} rx="10" fill={p > 0.001 ? 'var(--surface)' : 'none'} stroke={p > 0.001 ? SEC : 'var(--border)'} strokeWidth="2" strokeDasharray={p > 0.001 ? undefined : '7 6'} />
            {p <= 0.001 && <Txt x={x0 + 14} y={500} s={19} w={800} anchor="start" fill={SEC}>{String(i + 1)}</Txt>}
            {p > 0.001 && (
              <g>
                <Txt x={x0 + 12} y={st[1] ? 489 : 500} s={19} w={800} anchor="start">{typ(st[0], clamp(p * 1.6))}</Txt>
                {st[1] && <Txt x={x0 + 34} y={510} s={19} w={700} anchor="start" fill={SEC}>{typ(st[1], clamp(p * 1.6 - 0.6))}</Txt>}
              </g>
            )}
          </g>
        )
      })}
    </g>
  )
}
function StickWalk({ A, P }) {
  const b = A.b, t = A.t
  const G = bldgGeo(P, 'stick')
  const nd = G.nodes
  const done = fi(A, 'done4', 0.3)
  const dock = (
    <g>
      <DockChip P={P} text="New building · 3 subnets, 1 cable" o={1 - done} />
      <DockChip P={P} text="New building ✓ · router on a stick" mark="done" o={done} hi={pk(A, 'done4', 1)} />
    </g>
  )
  const wan = A.p('wan5', 0.5)
  const mapO = 1 - wan
  // the ping chip's path: StaffPC → the switch → up the trunk → (routed) → down → the switch → LabPC
  const tr = G.links.trunk // [router end, switch end]
  const sw = [nd.BldgSW.x, nd.BldgSW.y - (P ? 34 : 40)]
  const staffAt = P ? [nd.StaffPC.x + 34, nd.StaffPC.y - 70] : [nd.StaffPC.x + 30, nd.StaffPC.y - 64]
  const top = lerp2(tr[1], tr[0], P ? 0.62 : 0.5)
  const labAt = P ? [nd.LabPC.x - 20, nd.LabPC.y - 70] : [nd.LabPC.x - 40, nd.LabPC.y - 64]
  const toSw = A.p('tags1', 0.6, 0, easeInOut), upK = A.p('trunk1', 0.8, 0, easeInOut)
  const dnK = A.p('down3', 0.8, 0, easeInOut), outK = A.p('delivers3', 0.8, 0, easeInOut)
  let at = staffAt
  if (b === 1) at = upK > 0 ? lerp2(sw, top, upK) : lerp2(staffAt, sw, toSw)
  else if (b === 2) at = top
  else if (b === 3) at = outK > 0 ? lerp2(sw, labAt, outK) : lerp2(top, sw, dnK)
  else if (b > 3) at = labAt
  const label = A.on('thirty0') || b > 0 ? 'ping → LabPC' : 'ping'
  const viaO = b === 0 ? fi(A, 'gateway0', 0.3) : b === 1 ? fo(A, 'one1', 0.3) : 0
  const tagText = b >= 3 && A.on('tags3') ? '30' : '10'
  const tag = b === 0 ? null : {
    text: tagText, slide: b === 1 ? A.p('tags1', 0.5, 0.4, easeInOut) : 1,
    drop: b === 3 ? A.p('removes3', 0.4) : b > 3 ? 1 : 0, warn: tagText === '30',
    p: b === 3 && A.on('tags3') ? A.p('tags3', 0.3, 0, lin) : 1, glow: pk(A, 'tags3', 1),
  }
  const chipO = (b === 0 ? fi(A, 'ping0', 0.3) : 1) * (b === 4 ? fo(A, 'twice4', 0.4) : b > 4 ? 0 : 1)
  const chip = chipO > 0.001 && (
    <g>
      <TagFrameAt x={at[0]} y={at[1]} tagText={tag && (tag.drop || 0) < 1 ? tag.text : ''} label={label} o={chipO} tag={tag} check={b >= 3 ? fi(A, 'delivers3', 0.3, 0.8) : 0} glow={pk(A, 'gateway0', 1)} />
      <Lt x={at[0]} y={at[1] - 26} s={19} w={600} fill={SEC} o={viaO * chipO}>via gw .1</Lt>
    </g>
  )
  // the route card
  const rc = 'C 172.16.40.192/27 · G0/0.30'
  const rcO = b === 2 ? fi(A, 'looks2', 0.3) : b === 3 ? 1 : b === 4 ? fo(A, 'routed4', 0.4) : 0
  const cw = 19 * MONO_K
  const routeCard = !P && rcO > 0.001 && (
    <g opacity={rcO}>
      <rect x={376} y={130} width={monoW(rc) + 16} height={34} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {glowR(384 - 3, 134, cw + 6, 26, pk(A, 'connected2', 1.2), 4)}
      {glowR(384 + 15 * cw - 3, 134, 3 * cw + 6, 26, pk(A, 'twentyseven2', 1.2), 4)}
      {glowR(384 + 21 * cw - 3, 134, 7 * cw + 6, 26, pk(A, 'thirty2', 1.2), 4)}
      <Txt x={384} y={154} s={19} w={700} mono anchor="start">{typ(rc, tp(A, 'looks2', rc))}</Txt>
      <Tag x={376 + monoW(rc) + 26} y={147} text="rule 1" o={fi(A, 'longest2', 0.3)} />
    </g>
  )
  // the lane
  const laneLines = [0, 1, 2].map(i => ({ p: 1, hi: (i === 0 ? pk(A, 'receives1', 1.2) : 0) + (i === 2 ? pk(A, 'routes2', 1.2) : 0) + pk(A, 'subinterfaces5', 1.1, i * 0.2) }))
  const lane = <SubifLane P={P} head={{ o: 0 }} lines={laneLines} y={P ? 72 : 72} x={P ? 240 : 76} />
  // the step lane
  const stepP = (k, i) => (b === i + 1 ? tp(A, k, STEPS[i].join(' ')) : b > i + 1 ? 1 : 0)
  const steps = [stepP('one1', 0), stepP('two2', 1), stepP('three3', 2), b === 3 ? tp(A, 'four3', STEPS[3].join(' ')) : b > 3 ? 1 : 0]
  const cur = b === 3 && A.on('four3') ? 3 : Math.min(b - 1, 2)
  const stepsV = P
    ? steps.map((p, i) => ({ p, o: i === cur ? (b >= 4 ? fo(A, 'routed4', 0.3) : 1) : 0, hi: 0 }))
    : steps.map((p, i) => ({ p, hi: pk(A, ['one1', 'two2', 'three3', 'four3'][i], 1) }))
  const phoneExtra = P && b === 2 && <Txt x={40} y={622} s={19} w={700} mono anchor="start" o={fi(A, 'looks2', 0.3)}>{typ(rc, tp(A, 'looks2', rc))}</Txt>
  // b0 tag
  const otherO = b === 0 ? fi(A, 'network0', 0.3) : b === 1 ? fo(A, 'one1', 0.3) : 0
  // b4: the trade-off items
  const b4O = b === 4 ? 1 : b === 5 ? fo(A, 'layer5', 0.4) : 0
  const twice = b4O > 0.001 && (
    <g opacity={b4O * fi(A, 'twice4', 0.3)}>
      <Tag x={lerp2(tr[0], tr[1], 0.5)[0] + (P ? 10 : 18)} y={lerp2(tr[0], tr[1], 0.5)[1]} text="between VLANs: × 2 ↑↓" tone="neutral" hi={pk(A, 'twice4', 1)} />
    </g>
  )
  const bar = (x, y, w, o) => (
    <g opacity={o}>
      <rect x={x} y={y - 16} width={w} height={30} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      {[1, 2].map(k => <line key={k} x1={x + (w * k) / 3} y1={y - 16} x2={x + (w * k) / 3} y2={y + 14} stroke={PRI} strokeWidth="2" />)}
      {['10', '20', '30'].map((v, k) => <Txt key={v} x={x + (w * (k + 0.5)) / 3} y={y + 6} s={19} w={700}>{v}</Txt>)}
    </g>
  )
  const b4items = b4O > 0.001 && (P ? (
    <g opacity={b4O}>
      <rect x={24} y={556} width={492} height={80} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" opacity={fi(A, 'shares4', 0.3)} />
      <Txt x={40} y={586} s={19} w={700} anchor="start" o={fi(A, 'shares4', 0.3)}>one link:</Txt>
      {bar(150, 580, 240, fi(A, 'shares4', 0.3))}
      <Tag x={40} y={616} text="trade-off" tone="warn" o={fi(A, 'tradeoff4', 0.3) * fo(A, 'saves4', 0.3)} />
      <Tag x={40} y={616} text="✓ 1 port, 1 cable" tone="ok" o={fi(A, 'saves4', 0.3) * fo(A, 'suits4', 0.3)} />
      <Tag x={40} y={616} text="small site" o={fi(A, 'suits4', 0.3)} />
    </g>
  ) : (
    <g opacity={b4O}>
      <Txt x={560} y={104} s={19} w={700} anchor="start" o={fi(A, 'shares4', 0.3)}>one link, shared:</Txt>
      {bar(720, 98, 180, fi(A, 'shares4', 0.3))}
      <Tag x={560} y={148} text="trade-off" tone="warn" o={fi(A, 'tradeoff4', 0.3)} />
      <Tag x={690} y={148} text="✓ 1 port, 1 cable" tone="ok" o={fi(A, 'saves4', 0.3)} />
      <Tag x={690} y={192} text="small site" o={fi(A, 'suits4', 0.3)} />
    </g>
  ))
  // b5: the ghost L3 switch, then the WAN picture
  const gsw = P ? [420, 270] : [640, 260]
  const ghostO = b === 5 ? fi(A, 'layer5', 0.4) * (1 - wan) : 0
  const ghost = ghostO > 0.001 && (
    <g opacity={ghostO}>
      <rect x={gsw[0] - 54} y={gsw[1] - 20} width={108} height={40} rx="8" fill="var(--background)" stroke={SEC} strokeWidth="2.2" strokeDasharray="7 6" />
      <L3Badge x={gsw[0] + 54} y={gsw[1] - 20} />
      {P
        ? <g opacity={fi(A, 'svi5', 0.3)}><Lt x={gsw[0]} y={310} s={19} w={700}>SVI per VLAN</Lt><Lt x={gsw[0]} y={334} s={19} w={600} fill={SEC}>chapter 2.2</Lt></g>
        : <Tag x={gsw[0]} y={204} anchor="middle" text="SVI per VLAN · chapter 2.2" o={fi(A, 'svi5', 0.3)} />}
      {[10, 20, 30].map((v, k) => {
        const bw = P ? 44 : 90, bx = P ? gsw[0] - 72 + k * 48 : gsw[0] - 143 + k * 98, by = P ? gsw[1] - 80 : gsw[1] + 32
        return (
          <g key={v} opacity={fi(A, 'virtual5', 0.3, k * 0.15)}>
            <rect x={bx} y={by} width={bw} height={30} rx="7" fill="var(--background)" stroke={SEC} strokeWidth="1.8" strokeDasharray="5 5" />
            <Txt x={bx + bw / 2} y={by + 21} s={19} w={700}>{P ? String(v) : `VLAN ${v}`}</Txt>
          </g>
        )
      })}
    </g>
  )
  const wanPic = b === 5 && wan > 0.001 && (() => {
    const R = P ? [270, 200] : [480, 170], J = P ? [270, 300] : [480, 250]
    const H = P ? [[130, 480], [410, 480]] : [[280, 380], [680, 380]]
    const k1 = A.p('wan5', 0.6, 0.3), k2 = A.p('wan5', 0.8, 0.8)
    const glow = pk(A, 'sites5', 0.7)
    return (
      <g opacity={wan}>
        <Dev type="router" x={R[0]} y={R[1]} t={t} reduced={A.reduced} />
        <Link a={[R[0], R[1] + 30]} b={J} p={k1} ra={0} rb={0} thick={1} />
        <Lt x={R[0] + 24} y={(R[1] + J[1]) / 2 + 8} s={19} w={700} anchor="start" o={k1}>provider link</Lt>
        {H.map((h, i) => (
          <g key={i}>
            {glow > 0.001 && <line x1={J[0]} y1={J[1]} x2={h[0]} y2={h[1] - 30} stroke={WARN} strokeWidth="10" opacity={0.35 * glow} strokeLinecap="round" />}
            <line x1={J[0]} y1={J[1]} x2={mix(J[0], h[0], k2)} y2={mix(J[1], h[1] - 30, k2)} stroke={PRI} strokeWidth="3" strokeDasharray="8 7" />
            <g opacity={k2}>
              <StoryGlyph kind="house" x={h[0]} y={h[1]} s={2.2} c={PRI} />
              <Lt x={h[0]} y={h[1] + 46} s={19} w={700}>site</Lt>
            </g>
          </g>
        ))}
        <Lt x={J[0]} y={P ? 400 : 340} s={19} w={700} fill={SEC} o={k2}>one subinterface each</Lt>
      </g>
    )
  })()
  return (
    <g>
      <g opacity={mapO}>
        <BldgMap P={P} t={t} reduced={A.reduced} mode="stick"
          outline={{ o: b === 4 ? pk(A, 'building4', 1.6) : 0, glow: pk(A, 'building4', 1.6) }}
          nodes={{
            NewBldg: { hi: pk(A, 'receives1', 1) + pk(A, 'looks2', 1) }, BldgR2: { o: 0 }, BldgSW: { hi: pk(A, 'tags1', 1) + pk(A, 'removes3', 1) },
            StaffPC: { vlanO: 1, vlanHi: pk(A, 'ten0', 1.2), vlan: P ? 'VLAN 10' : undefined }, ExamPC: { vlanO: 1, vlan: P ? 'VLAN 20' : undefined }, LabPC: { vlanO: 1, vlanHi: pk(A, 'thirty0', 1.2), hi: pk(A, 'delivers3', 1, 0.8), vlan: P ? 'VLAN 30' : undefined },
          }}
          links={{ trunk: { thick: 1, hi: pk(A, 'trunk1', 1) + pk(A, 'down3', 1) + pk(A, 'routed4', 1.2) + pk(A, 'twice4', 1) }, staff: {}, exam: {}, lab: { hi: pk(A, 'delivers3', 1) } }}
        />
        {lane}
        <Tag x={P ? 400 : 600} y={P ? 330 : 380} anchor="middle" text="other subnet" tone="neutral" o={otherO} />
        {routeCard}
        <StepLane P={P} steps={stepsV} slotsO={1} current={cur} extra={phoneExtra} o={P && b === 5 ? fo(A, 'layer5', 0.4) : 1} />
        {twice}
        {b4items}
        {chip}
      </g>
      {ghost}
      {wanPic}
      {dock}
    </g>
  )
}


registerAnims({
  'nat-why': NatWhy,
  'nat-kinds': NatKindsScene,
  'pat-table': PatTable,
  'nat-limits': NatLimits,
  'stick-why': StickWhy,
  'subifs': Subifs,
  'stick-walk': StickWalk,
})
