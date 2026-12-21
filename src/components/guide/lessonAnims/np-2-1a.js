'use client'
// Chapter 2.1 Part 1 scenes, file a: open, table, sources, route-line, static, floating, dynamic, families, ospf.
// Source of truth: docs/video-plans/network-plus-2-1.md (APPROVED v3), the scenes' SHOW / Phone lines, + Part 1's shared
// sections (Conventions, "Shared components (np-2-1.js) — reconciled", the Scenes → Files split). Cue keys come from
// ch-2-1-lesson.js. Shared drawings: np-2-1.js (routerGeo + ClinicRouters, RouteTable, RouteLine, AdLadder), np-1-8.js,
// np-1-7.js, np-1-6.js, np-1-4.js, np-1-3.js, np-1-2.js, KIT (LessonAnims.js).
// EXPORTED for np-2-1b.js:
// - CmdCard (+ cmdGeo): a terminal card holding one to a few mono command lines (typing, marks, brackets with labels, a
//   prompt line, a small tag at its top-right)
// - R1Edge (+ r1EdgeGeo, R1_EDGE_SEGS): the main clinic's edge (clinic file): R1, the ISP on the main line, the cable
//   modem + BackupISP on the backup line, the internet cloud; per-node / per-segment states, packets, R1's file tag
// Scene components (registered at the bottom): link-fails, route-table-intro, route-sources, route-line, static-routes,
// floating-static, dyn-steps, proto-families, ospf-steps. Scene-only drawings: SortingOffice, SourceIcons, OrgHulls,
// DirectionsMap, LsaCard.
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Dev, Lt, Hull, StoryGlyph, pointAlong, partialPts } from '@/components/guide/lessonAnims/np-1-6'
import { Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { DoorGlyph, LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Person } from '@/components/guide/lessonAnims/np-1-3'
import { boldW, MONO_K, ClinicRouters, routerGeo, lanBox, routerPoint, RouteTable, routeTableGeo, RouteLine, routeLineGeo, AdLadder, LinkChip, CostCircle } from '@/components/guide/lessonAnims/np-2-1'

const { Txt, XBadge, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', OK = 'var(--success)'
const FAULT = 'var(--error)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const ZERO = { fontVariantNumeric: 'slashed-zero', fontFeatureSettings: '"zero" 1' }
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const textOf = (text, s) => boldW(text, s) / 1.12
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')

// ====================================================================================================================
// CmdCard
// ====================================================================================================================
// CmdCard({ P, x, y, w, h, s = 19, pitch, lines, brackets, prompt, promptO, tag, title, titleO, hi, o, frameO, children })
// A terminal card (the np-1-4 LogLines look: a faint --text-secondary tint, a 2-unit outline) with mono lines.
// Defaults: desktop x 480, w 440; phone x 24, w 492; text x = x + 16; first baseline y + 32 (or under the prompt line), pitch
// 30 (pass a line's own `y` for a plan's exact baseline). Height fits the lines (+16) unless `h`.
// - prompt: a first mono line in --text-secondary ("HQ(config-router)#", "HQ#"); promptO its opacity.
// - lines [{ text, y, typed (0..1), o, glow (0..1 amber band behind the line), fill, marks: [{ sub, nth, from, to, kind:
//   'ring' | 'hl' | 'strike' | 'under', o, p (strike draw), c, warn }] }]
// - brackets [{ line, sub, nth, from, to, label, o, p (draw 0..1), lo (label opacity), side: 'below' (default) | 'above',
//   ly (label baseline; default bracket + 22) }]: a ⊔ bracket 10 under the baseline (⊓ 20 above it) with a 19 / 800 label
// - tag { text, o, hi }: a small pill at the card's top-right edge ("Lab 18"); title: a 19 / 800 heading above the card.
// cmdGeo(props) → { x, y, w, h, tx, base(i), span(i, sub, nth) → { x0, x1, y } } for scene-level marks.
export function cmdGeo({ P, x, y = 90, w, h, s = 19, pitch = 30, lines = [], prompt }) {
  const X = x ?? (P ? 24 : 480), W = w ?? (P ? 492 : 440)
  const tx = X + 16
  const cw = s * MONO_K
  const first = y + 32 + (prompt ? pitch : 0)
  const base = i => (lines[i] && lines[i].y != null ? lines[i].y : first + i * pitch)
  const promptY = y + 32
  const last = lines.length ? Math.max(...lines.map((_, i) => base(i))) : promptY
  const H = h ?? last + 16 - y
  const span = (i, sub, nth = 0, from, to) => {
    const text = String(lines[i]?.text ?? '')
    let a = from, b = to
    if (a == null) {
      let at = -1
      for (let k = 0; k <= nth; k++) at = text.indexOf(sub, at + 1)
      if (at < 0) return null
      a = at; b = at + String(sub).length
    }
    return { x0: tx + a * cw, x1: tx + b * cw, y: base(i) }
  }
  return { x: X, y, w: W, h: H, tx, cw, base, promptY, span }
}
export function CmdCard(props) {
  const { P, s = 19, lines = [], brackets = [], prompt, promptO = 1, tag, title, titleO = 1, hi = 0, o = 1, frameO = 1, children } = props
  if (o <= 0.001) return null
  const G = cmdGeo(props)
  const els = []
  lines.forEach((l, i) => {
    const lo = dflt(l.o)
    if (lo <= 0.001) return
    const by = G.base(i)
    const shown = typ(l.text, dflt(l.typed))
    const gk = clamp(dflt(l.glow, 0))
    const parts = []
    if (gk > 0.001) parts.push(<rect key="g" x={G.x + 6} y={by - s * 1.05} width={G.w - 12} height={s * 1.5} rx="7" fill={WARN} opacity={0.28 * gk} />)
    ;(l.marks || []).forEach((m, k) => {
      const mo = dflt(m.o)
      if (mo <= 0.001) return
      const r = G.span(i, m.sub, m.nth, m.from, m.to)
      if (!r) return
      const c = m.c || (m.warn ? WARN : PRI)
      if (m.kind === 'hl') parts.push(<rect key={`m${k}`} x={r.x0 - 3} y={by - s * 0.9} width={r.x1 - r.x0 + 6} height={s * 1.22} rx="5" fill={m.c || WARN} opacity={0.32 * mo} />)
      else if (m.kind === 'strike') parts.push(<line key={`m${k}`} x1={r.x0} y1={by - s * 0.32} x2={mix(r.x0, r.x1, clamp(dflt(m.p)))} y2={by - s * 0.32} stroke={m.c || WARN} strokeWidth="3" opacity={mo} strokeLinecap="round" />)
      else if (m.kind === 'under') parts.push(<line key={`m${k}`} x1={r.x0} y1={by + 5} x2={r.x1} y2={by + 5} stroke={c} strokeWidth="3" opacity={mo} />)
      else parts.push(<rect key={`m${k}`} x={r.x0 - 3} y={by - s * 0.88} width={r.x1 - r.x0 + 6} height={s * 1.24} rx="5" fill="none" stroke={c} strokeWidth="2.4" opacity={mo} />)
    })
    parts.push(<text key="t" x={G.tx} y={by} fontSize={s} fontWeight="700" fontFamily={MONO} fill={l.fill || PRI} xmlSpace="preserve" style={{ whiteSpace: 'pre', ...ZERO }}>{shown}</text>)
    els.push(<g key={i} opacity={lo}>{parts}</g>)
  })
  brackets.forEach((b, k) => {
    const bo = dflt(b.o)
    if (bo <= 0.001) return
    const r = G.span(b.line || 0, b.sub, b.nth, b.from, b.to)
    if (!r) return
    const bx1 = mix(r.x0, r.x1, clamp(dflt(b.p)))
    const above = b.side === 'above'
    const y0 = above ? r.y - s - 2 : r.y + 6, y1 = above ? r.y - s - 9 : r.y + 13
    const ly = b.ly ?? (above ? y1 - 10 : y1 + 21)
    els.push(
      <g key={`b${k}`} opacity={bo}>
        <path d={`M ${r.x0} ${y0} L ${r.x0} ${y1} L ${bx1} ${y1} L ${bx1} ${y0}`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
        {b.label && <Txt x={b.lx ?? (r.x0 + r.x1) / 2} y={ly} s={19} w={800} anchor={b.anchor || 'middle'} o={dflt(b.lo)}>{b.label}</Txt>}
      </g>,
    )
  })
  const tagO = tag ? dflt(tag.o) : 0
  const tagW = tag ? Math.round(boldW(tag.text, 19)) + 22 : 0
  return (
    <g opacity={o} data-obj="cmd card">
      {hi > 0.001 && <rect x={G.x - 6} y={G.y - 6} width={G.w + 12} height={G.h + 12} rx="14" fill={WARN} opacity={0.28 * clamp(hi)} />}
      {frameO > 0.001 && <rect x={G.x} y={G.y} width={G.w} height={G.h} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" opacity={frameO} />}
      {frameO > 0.001 && <rect x={G.x} y={G.y} width={G.w} height={G.h} rx="10" fill={tint('var(--text-secondary)', 8)} opacity={frameO} />}
      {title && titleO > 0.001 && <Txt x={G.x + 4} y={G.y - 10} s={19} w={800} anchor="start" o={titleO}>{title}</Txt>}
      {prompt && promptO > 0.001 && <text x={G.tx} y={G.promptY} fontSize={s} fontWeight="700" fontFamily={MONO} fill={SEC} opacity={promptO} style={ZERO}>{prompt}</text>}
      {els}
      {tagO > 0.001 && (
        <g opacity={tagO} data-obj="cmd tag">
          {dflt(tag.hi, 0) > 0.001 && <rect x={G.x + G.w - tagW - 15} y={G.y - 20} width={tagW + 10} height={38} rx="19" fill={WARN} opacity={0.3 * clamp(tag.hi)} />}
          <rect x={G.x + G.w - tagW - 10} y={G.y - 15} width={tagW} height={28} rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
          <Txt x={G.x + G.w - 10 - tagW / 2} y={G.y + 6} s={19} w={800}>{tag.text}</Txt>
        </g>
      )}
      {children}
    </g>
  )
}

// ====================================================================================================================
// R1Edge
// ====================================================================================================================
// R1Edge({ P, t, reduced, o, s, at, nodes, segs, backupP, tag, pkts, ports, children }) — R1's edge in the CLINIC file:
// R1 → ISP → internet (the main line) and R1 → cable modem → BackupISP → internet (the backup line, Lab 15). Its own
// geometry (plan static Set): desktop R1 (300, 180), ISP (600, 110), modem (520, 240), BackupISP (700, 240), cloud (850, 175)
// (all inside y 84–266 except BackupISP's name, under it at y ≈ 287); phone R1 (100, 230), ISP (300, 130), modem (240, 330),
// BackupISP (400, 330), cloud (450, 160), all moved up 14 so the modem / BackupISP names (baseline ≈ 359) clear a card at
// y 372 (floating's phone command card): R1 (100, 216), ISP (300, 116), modem (240, 316), BackupISP (400, 316), cloud (450, 146). Dev `router` for R1 / ISP / BackupISP, Dev `modem`, Dev `cloud`.
// - at: { R1 | ISP | modem | BackupISP | cloud: [x, y] } moves nodes (final's compact panel); s: the icon scale (default
//   desktop 0.85, phone 0.72; never scales a label).
// - nodes[id]: { o, hi (glow 0..1), dim (0..1 → 15%), dead (0..1: a red ✕ badge, a fault), name, nameO (default 1),
//   nameP (typing), ghost } — names: "ISP", "cable modem" (phone "modem"), "BackupISP", "internet" (inside the cloud).
// - R1's label: "R1"; tag { o, hi } swaps it for the file tag "R1 · clinic file" (desktop one line, phone two lines
//   "R1" / "clinic file"), so the router is always named once.
// - segs: { 'R1-ISP' | 'ISP-cloud' | 'R1-modem' | 'modem-BackupISP' | 'BackupISP-cloud': { o, p, state: 'up' | 'down' |
//   'whatif' | 'ok', hi, flow, x (a red ✕ at its midpoint, 0..1) } }; backupP (0..1) draws the three backup segments in order
//   (default 1; 0 hides the backup line, the modem and BackupISP until the line reaches them).
// - pkts [{ via: ['R1', 'ISP', 'cloud'] (node ids or [x, y]), p, tone, label, drop, stop (neutral ✕ beside it), o }]
// - ports [{ seg, text, o, tone: 'fault' | 'ok' | 'neutral', below, x, y, anchor }]: a 19 / 800 tag next to R1's end of a
//   segment, on its upper side (`below` = the lower side) ("G0/1 down")
// r1EdgeGeo(P, { at, s }) → { at, s, half(id), seg(id) → [A, B] (rim to rim), mid(id), nameAt(id) }.
export const R1_EDGE_SEGS = ['R1-ISP', 'ISP-cloud', 'R1-modem', 'modem-BackupISP', 'BackupISP-cloud']
const R1_AT = {
  d: { R1: [300, 180], ISP: [600, 110], modem: [520, 240], BackupISP: [700, 240], cloud: [850, 175] },
  p: { R1: [100, 216], ISP: [300, 116], modem: [240, 316], BackupISP: [400, 316], cloud: [450, 146] },
}
const R1_TYPE = { R1: 'router', ISP: 'router', modem: 'modem', BackupISP: 'router', cloud: 'cloud' }
const R1_HALF = { router: [28, 28], modem: [38, 26], cloud: [58, 30] }
export function r1EdgeGeo(P, { at, s } = {}) {
  const A = { ...R1_AT[P ? 'p' : 'd'], ...(at || {}) }
  const S = s ?? (P ? 0.72 : 0.85)
  const half = id => R1_HALF[R1_TYPE[id]].map(v => v * S)
  const rim = (id, dir) => {
    const [hw, hh] = half(id)
    if (R1_TYPE[id] === 'router') return hw * 1.02
    const k = Math.min(hw / Math.max(1e-6, Math.abs(dir[0])), hh / Math.max(1e-6, Math.abs(dir[1])))
    return k * 0.92
  }
  const seg = id => {
    const [a, b] = id.split('-')
    const P0 = A[a], P1 = A[b]
    const len = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]) || 1
    const u = [(P1[0] - P0[0]) / len, (P1[1] - P0[1]) / len]
    const ra = rim(a, u), rb = rim(b, u)
    return [[P0[0] + u[0] * ra, P0[1] + u[1] * ra], [P1[0] - u[0] * rb, P1[1] - u[1] * rb]]
  }
  const mid = id => { const [p0, p1] = seg(id); return [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2] }
  const nameAt = id => {
    const [x, y] = A[id], [, hh] = half(id)
    if (id === 'cloud') return [x, y + 7, 'middle']
    if (id === 'modem' && !P) return [x, y - hh - 12, 'middle']
    if (id === 'R1') return [x, y + hh + 25, 'middle']
    return [x, y + hh + 24, 'middle']
  }
  return { at: A, s: S, half, seg, mid, nameAt }
}
const R1_NAMES = { ISP: 'ISP', modem: 'cable modem', BackupISP: 'BackupISP', cloud: 'internet' }
const SEG_C = { up: SEC, ok: OK, whatif: WARN, down: FAULT }
export function R1Edge({ P, t = 0, reduced, o = 1, s, at, nodes = {}, segs = {}, backupP = 1, tag, pkts = [], ports = [], children }) {
  if (o <= 0.001) return null
  const G = r1EdgeGeo(P, { at, s })
  const bp = clamp(backupP)
  const bk = ['R1-modem', 'modem-BackupISP', 'BackupISP-cloud']
  const bkLen = bk.map(id => { const [p0, p1] = G.seg(id); return Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) })
  const bkTot = bkLen.reduce((a, b) => a + b, 0)
  const bkP = id => { const i = bk.indexOf(id); if (i < 0) return 1; const before = bkLen.slice(0, i).reduce((a, b) => a + b, 0); return clamp((bp * bkTot - before) / bkLen[i]) }
  const reached = id => (id === 'modem' ? bkP('R1-modem') : id === 'BackupISP' ? bkP('modem-BackupISP') : 1)
  const off = reduced ? 0 : -((t * 40) % 16)
  const lines = R1_EDGE_SEGS.map(id => {
    const K = segs[id] || {}
    const so = dflt(K.o)
    const sp = dflt(K.p) * bkP(id)
    if (so <= 0.001 || sp <= 0.001) return null
    const [p0, p1] = G.seg(id)
    const pts = partialPts([p0, p1], sp)
    const st = K.state || 'up'
    const c = SEG_C[st] || SEC
    const mid = G.mid(id)
    return (
      <g key={id} opacity={so} data-obj={`edge ${id}`}>
        {dflt(K.hi, 0) > 0.001 && <path d={dOf(pts)} stroke={st === 'down' ? FAULT : WARN} strokeWidth="13" opacity={0.3 * clamp(K.hi)} fill="none" strokeLinecap="round" />}
        <path d={dOf(pts)} stroke={c} strokeWidth={st === 'up' ? 3 : 3.6} strokeDasharray={st === 'down' || st === 'whatif' ? '9 7' : undefined} fill="none" strokeLinecap="round" />
        {dflt(K.flow, 0) > 0.001 && <path d={dOf(pts)} stroke={PRI} strokeWidth="3" strokeDasharray="7 9" strokeDashoffset={off} opacity={clamp(K.flow)} fill="none" />}
        {dflt(K.x, 0) > 0.001 && <XBadge x={mid[0]} y={mid[1]} s={0.72} o={clamp(K.x)} />}
      </g>
    )
  })
  const devs = Object.keys(R1_TYPE).map(id => {
    const N = nodes[id] || {}
    const no = dflt(N.o) * (id === 'modem' || id === 'BackupISP' ? clamp(reached(id) * 3 - 2) : 1) * (bp <= 0.001 && (id === 'modem' || id === 'BackupISP') ? 0 : 1)
    if (no <= 0.001) return null
    const [x, y] = G.at[id]
    const [hw, hh] = G.half(id)
    const dim = clamp(dflt(N.dim, 0))
    const na = G.nameAt(id)
    const name = N.name ?? (id === 'modem' && P ? 'modem' : R1_NAMES[id])
    const nameO = dflt(N.nameO)
    let label = null
    if (id === 'R1') {
      const tk = tag ? clamp(dflt(tag.o)) : 0
      const th = tag ? clamp(dflt(tag.hi, 0)) : 0
      const plain = N.name ?? 'R1'
      label = (
        <g>
          {th > 0.001 && <rect x={na[0] - (P ? 62 : 92)} y={na[1] - 22 - (P ? 0 : 0)} width={P ? 124 : 184} height={P ? 58 : 32} rx="12" fill={WARN} opacity={0.3 * th} />}
          <Lt x={na[0]} y={na[1]} s={P ? 19 : 20} w={800} o={nameO * (1 - tk)}>{plain}</Lt>
          {tk > 0.001 && (P
            ? <g opacity={tk * nameO}><Lt x={na[0]} y={na[1]} s={19} w={800}>R1</Lt><Lt x={na[0]} y={na[1] + 24} s={19} w={700}>clinic file</Lt></g>
            : <Lt x={na[0]} y={na[1]} s={20} w={800} o={tk * nameO}>R1 · clinic file</Lt>)}
        </g>
      )
    } else if (name) {
      label = id === 'cloud'
        ? <Txt x={na[0]} y={na[1]} s={19} w={800} o={nameO}>{typ(name, dflt(N.nameP))}</Txt>
        : <Lt x={na[0]} y={na[1]} s={P ? 19 : 20} w={800} o={nameO}>{typ(name, dflt(N.nameP))}</Lt>
    }
    return (
      <g key={id} opacity={no} data-obj={`edge ${id}`}>
        <g opacity={1 - 0.85 * dim}>
          <Dev type={R1_TYPE[id]} x={x} y={y} s={G.s} t={t} reduced={reduced} hi={dflt(N.hi, 0)} ghost={dflt(N.ghost, 0)} />
          {label}
        </g>
        {dflt(N.dead, 0) > 0.001 && <XBadge x={x + hw * 0.8} y={y - hh * 0.8} s={0.7} o={clamp(N.dead)} />}
      </g>
    )
  })
  const pt = id => (Array.isArray(id) ? id : G.at[id])
  const movers = pkts.map((k, i) => {
    const ko = dflt(k.o), kp = dflt(k.p, 0)
    if (ko <= 0.001 || kp <= 0.001) return null
    const pts = (k.via || []).map(pt).filter(Boolean)
    if (pts.length < 2) return null
    const q = pointAlong(pts, kp)
    const dr = clamp(dflt(k.drop, 0))
    const y = q[1] + 20 * dr
    const c = k.tone === 'warn' ? WARN : k.tone === 'fault' ? FAULT : k.tone === 'ok' ? OK : 'var(--accent-blue)'
    return (
      <g key={`pk${i}`} opacity={ko} data-obj="packet">
        <Pkt x={q[0]} y={y} t="" w={30} s={P ? 1 : 0.9} c={c} />
        {k.label && <Lt x={q[0]} y={y - 24} s={19} w={700}>{k.label}</Lt>}
        {dr > 0.001 && <XBadge x={q[0] + 22} y={y - 2} s={0.6} o={dr} />}
        {dflt(k.stop, 0) > 0.001 && <XBadge x={q[0] + 24} y={y - 2} s={0.6} o={clamp(k.stop)} tone="neutral" />}
      </g>
    )
  })
  const portEls = ports.map((pt2, i) => {
    const po = dflt(pt2.o)
    if (po <= 0.001) return null
    const [p0, p1] = G.seg(pt2.seg || 'R1-ISP')
    const u = [p1[0] - p0[0], p1[1] - p0[1]]
    const len = Math.hypot(u[0], u[1]) || 1
    const n = [-u[1] / len, u[0] / len]
    const side = (n[1] > 0 ? -1 : 1) * (pt2.below ? -1 : 1)
    const q = [p0[0] + (u[0] / len) * 30 + n[0] * 20 * side, p0[1] + (u[1] / len) * 30 + n[1] * 20 * side]
    const fill = pt2.tone === 'fault' ? 'var(--error-text)' : pt2.tone === 'ok' ? PRI : PRI
    return <Lt key={`po${i}`} x={pt2.x ?? q[0]} y={pt2.y ?? q[1] + 7} s={19} w={800} anchor={pt2.anchor || 'start'} fill={fill} o={po}>{pt2.text}</Lt>
  })
  return <g opacity={o} data-obj="r1 edge">{lines}{devs}{portEls}{movers}{children}</g>
}

// ====================================================================================================================
// Scene helpers
// ====================================================================================================================
const bumpK = (s, dur) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
// a 0 → 1 → 0 pulse that starts `delay` after a cue
const pulseOf = (A, key, dur = 0.8, delay = 0) => bumpK(A.since(key) - delay, dur)
// opacity in on one cue, out on another
const inOut = (A, inKey, outKey, d = 0.4, inDelay = 0, outDelay = 0) => A.p(inKey, d, inDelay) * (outKey ? 1 - A.p(outKey, d, outDelay) : 1)
// typing progress for a text on a cue (≈ 0.05 s a character, ≤ 1.2 s)
const typeP = (A, key, text, delay = 0, max = 1.2) => A.p(key, Math.min(max, Math.max(0.3, String(text).length * 0.05)), delay, x => x)
// a rounded --surface pill with a 19 / 800 label; x is its anchor point
export function TagPill({ x, y, text, p = 1, o = 1, anchor = 'start', warn = 0, fault, glow = 0, dashed, s = 19, w, neutralX, fill, c }) {
  if (o <= 0.001) return null
  const full = String(text ?? '')
  const W = w ?? Math.round(boldW(full, s)) + 24, H = 32
  const x0 = anchor === 'end' ? x - W : anchor === 'middle' ? x - W / 2 : x
  const stroke = c || (fault ? FAULT : warn ? WARN : PRI)
  return (
    <g opacity={o} data-obj="tag">
      {glow > 0.001 && <rect x={x0 - 6} y={y - H / 2 - 6} width={W + 12} height={H + 12} rx={H / 2 + 6} fill={fault ? FAULT : WARN} opacity={0.3 * clamp(glow)} />}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={fill || (warn ? tint(WARN, 18) : 'var(--surface)')} stroke={stroke} strokeWidth="2.2" strokeDasharray={dashed ? '6 5' : undefined} />
      <Txt x={x0 + (neutralX ? 14 : W / 2)} y={y + 7} s={s} w={800} anchor={neutralX ? 'start' : 'middle'} fill={fault ? 'var(--error-text)' : PRI}>{typ(full, p)}</Txt>
    </g>
  )
}
// the top-lane chip: desktop start-anchored at (40, 46), phone centred at (270, 46); one at a time
export function TopChip({ P, text, p = 1, o = 1, warn = 0, glow = 0, dock, x }) {
  if (o <= 0.001) return null
  const full = String(text ?? '')
  const W = Math.round(boldW(full, 19)) + 24
  const X = x ?? (P ? 270 - W / 2 : 40)
  return <TagPill x={X} y={46} text={full} p={p} o={o} anchor="start" w={W} warn={warn || dock ? 1 : 0} glow={glow} />
}
const Mono = ({ x, y, text, s = 19, o = 1, anchor = 'start', fill = PRI, w = 700 }) => (o > 0.001 ? <text x={x} y={y} fontSize={s} fontWeight={w} fontFamily={MONO} fill={fill} textAnchor={anchor} opacity={o} xmlSpace="preserve" style={{ whiteSpace: 'pre', ...ZERO }}>{text}</text> : null)
function OkDisc({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="13" fill={OK} stroke="var(--background)" strokeWidth="1.5" />
      <path d="M -6 0 L -1.5 5 L 6.5 -5" fill="none" stroke="var(--background)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// a dashed outline around a span (field boxes, slots)
const DashBox = ({ x0, y0, x1, y1, o = 1, c = PRI, rx = 6 }) => (o > 0.001 ? <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={rx} fill="none" stroke={c} strokeWidth="2" strokeDasharray="5 4" opacity={o} /> : null)
// a soft glow rectangle
const Glow = ({ x0, y0, x1, y1, k, c = WARN, rx = 8 }) => (k > 0.001 ? <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={rx} fill={c} opacity={0.3 * clamp(k)} /> : null)
// a short arrow with a filled head
function Arw({ a, b, p = 1, o = 1, c = PRI, w = 3, dash }) {
  if (o <= 0.001 || p <= 0.001) return null
  const ex = mix(a[0], b[0], clamp(p)), ey = mix(a[1], b[1], clamp(p))
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
  const hx = ex - 12 * Math.cos(ang), hy = ey - 12 * Math.sin(ang)
  return (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={hx} y2={hy} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />
      <path d={`M ${ex} ${ey} L ${hx - 7 * Math.sin(ang)} ${hy + 7 * Math.cos(ang)} L ${hx + 7 * Math.sin(ang)} ${hy - 7 * Math.cos(ang)} Z`} fill={c} />
    </g>
  )
}

// ====================================================================================================================
// 1 · open — The link goes down (link-fails)
// ====================================================================================================================
const OPEN_LANS = { HQ: '10.0.0.0/24', North: '10.1.0.0/22', South: '10.2.0.0/24' }
function LinkFails({ A, P }) {
  const b = A.b, t = A.t
  const G = routerGeo(P, 'full')
  // ---- the failed link (HQ–South)
  const down1 = A.on('down1'), reset = A.on('same3'), down3 = A.on('down3')
  let hsState = 'up'
  if (b === 0 && A.on('fails0')) hsState = 'whatif'
  if ((down1 && !reset) || down3) hsState = 'down'
  const hsHi = pulseOf(A, 'joined0', 0.8, 0.5) + (b >= 2 && !reset ? 0 : 0)
  // ---- routers glow in turn (b0), North (b2, b4), South (b1 land)
  const rtHi = id => pulseOf(A, 'clinics0', 0.9, ['HQ', 'North', 'South'].indexOf(id) * 0.3)
    + (id === 'HQ' ? pulseOf(A, 'handed4', 0.9) : 0)
    + (id === 'North' ? pulseOf(A, 'north2', 1.0) + pulseOf(A, 'north4', 1.0) : 0)
  const linkHi = id => pulseOf(A, 'joined0', 0.8, ['HQ-North', 'HQ-South', 'North-South'].indexOf(id) * 0.25) + (id === 'North-South' ? pulseOf(A, 'north2', 1.0, 0.2) : 0)
  // ---- South's chip (dark in b2, reset in b3)
  const dark = A.p('dark2', 0.4) * (1 - A.p('same3', 0.4))
  // ---- packets
  const pk1 = A.p('straight1', 1.2, 0, x => x)
  const pk1O = b === 1 && !down1 ? 1 : b === 1 ? 1 - A.p('down1', 0.3) : 0
  const pk2 = A.p('dropped2', 0.4, 0, x => x)
  const drop2 = A.p('dropped2', 0.3, 0.4)
  const pk2O = b === 2 ? 1 - A.p('north2', 0.3, 0.2) : 0
  // the reroute runs on «route» (the beat ends 0.7 s after «North»), arriving on «North»'s word
  const pk3 = A.p('route3', 1.3, 0, x => x)
  const trace3 = b === 3 ? A.p('route3', 1.3, 0, x => x) : b === 4 ? 1 : 0
  const pk3O = b === 3 ? 1 : b === 4 ? 1 - A.p('#4', 0.4, 0.3) : 0
  const land1 = b === 1 ? A.p('straight1', 0.3, 1.2) * (1 - A.p('down1', 0.3)) : 0
  const land3 = b === 3 ? A.p('route3', 0.3, 1.3) : b === 4 ? 1 - A.p('#4', 0.4, 0.3) : 0
  const lsaP = A.p('tell3', 1.0, 0, x => x)
  // ---- the route card
  const cardO = b === 0 ? 0 : b === 1 ? A.p('route1', 0.4) : P && b === 2 ? 1 - A.p('dark2', 0.4) : P && b === 3 ? A.p('protocol3', 0.4) : 1
  const sRowP = typeP(A, 'route1', 'S 10.2.0.0/24 [1/0] via 172.16.2.2', 0.2)
  const strike = b === 2 ? A.p('removes2', 0.9, 0, x => x) : b > 2 ? 1 : 0
  const sRowO = b <= 1 ? 1 : b === 2 ? 1 - A.p('other2', 0.4) : 0
  const noRouteO = b === 2 ? A.p('other2', 0.3) : b === 3 ? 1 - A.p('protocol3', 0.3) : 0
  const noRouteP = typeP(A, 'other2', 'no route to South', 0.1)
  const cursorO = b === 2 && A.on('types2') ? (A.reduced ? 1 : (Math.floor(A.since('types2') * 2.5) % 2 === 0 ? 1 : 0.15)) : 0
  const oP = typeP(A, 'protocol3', 'O 10.2.0.1/32 [110/2] via 172.16.2.2', 0.1)
  const swapK = b === 3 ? A.p('route3', 0.5) : b > 3 ? 1 : 0
  const r2 = { code: 'O', prefix: '10.2.0.1/32', ad: 110, metric: 2, via: '172.16.2.2' }
  const r3 = { code: 'O', prefix: '10.2.0.1/32', ad: 110, metric: 3, via: '172.16.1.2', warn: ['metric', 'via'] }
  const ring3 = []
  if (A.on('numbers4')) ring3.push('br')
  if (A.on('hop4')) ring3.push('via')
  const rows = []
  if (b <= 2) {
    rows.push({ code: 'S', prefix: '10.2.0.0/24', ad: 1, metric: 0, via: '172.16.2.2', p: sRowP, strike, o: sRowO })
    rows.push({ text: 'no route to South', at: 0, p: noRouteP, o: noRouteO })
  } else {
    rows.push({ text: 'no route to South', at: 0, p: 1, o: noRouteO })
    rows.push({ ...r2, at: 0, p: oP, o: 1 - swapK, ring: A.on('two3') && !A.on('route3') ? ['metric'] : [] })
    rows.push({ ...r3, at: 0, o: swapK, ring: ring3, hi: pulseOf(A, 'line4', 1.0) })
  }
  const card = P
    ? { P, form: 'line', x: 24, y: 520, w: 492, title: 'HQ → South', rows, h: 92 }
    : { P, form: 'split', x: 40, y: 80, w: 290, title: "HQ's route to South", rows, h: b === 4 ? 138 : 104 }
  const RG = routeTableGeo(card)
  // the metric "3" pop (b4 «three»)
  const threePop = pulseOf(A, 'three4', 0.7)
  const twoPop = b === 3 ? pulseOf(A, 'two3', 0.7) : 0
  const twoSpan = b === 3 ? routeTableGeo(P ? { P, form: 'line', x: 24, y: 520, w: 492, title: 'HQ → South', rows } : { P, form: 'split', x: 40, y: 80, w: 290, title: "HQ's route to South", rows }).span(1, 'metric') : null
  const mSpan = RG.span(rows.length - 1, 'metric')
  // field boxes (b4 «sentence»)
  const fieldKeys = [['code'], ['prefix', 'len'], ['br'], ['via']]
  const boxes = b === 4 ? fieldKeys.map((ks, i) => {
    const sp = ks.map(k => RG.span(rows.length - 1, k)).filter(Boolean)
    if (!sp.length) return null
    const o = A.p('sentence4', 0.25, i * 0.15)
    return { x0: Math.min(...sp.map(q => q.x0)) - 4, x1: Math.max(...sp.map(q => q.x1)) + 4, y: sp[0].y, o }
  }).filter(Boolean) : []
  // "Lab 18" tag beside the card's title (b1 «eighteen», gone on b3 «same»)
  const labO = A.p('eighteen1', 0.3) * (1 - A.p('same3', 0.3)) * cardO
  // stopwatch (b3 «seconds»)
  const swO = b === 3 ? A.p('seconds3', 0.3) * (1 - A.p('route3', 0.4, 0.6)) : 0
  const swRot = b === 3 ? A.p('seconds3', 0.6) * 90 : 0
  // next-hop tag (desktop inside the card under line 2)
  const nhO = b === 4 ? A.p('hop4', 0.3) : 0
  // ---- top lane: one chip at a time
  const topTyped = b === 0 ? inOut(A, 'typed0', 'question0', 0.3) : 0
  const topStatic = b === 1 ? A.p('today1', 0.3) : b === 2 ? 1 : b === 3 ? 1 - A.p('change3', 0.3) : 0
  const topOspf = b === 3 ? A.p('change3', 0.3, 0.15) : b === 4 ? 1 - A.p(P ? 'hop4' : 'exactly4', 0.3) : 0
  const topNh = P && b === 4 ? A.p('hop4', 0.3, 0.15) * (1 - A.p('exactly4', 0.3)) : 0
  const dockO = b === 4 ? A.p('exactly4', 0.3, 0.15) : 0
  // ---- "?" on the HQ–South link (b0 «question» → b1 «today»)
  const hsMid = G.link('HQ', 'South').mid
  const qDrop = b === 0 ? A.p('question0', 0.5) : b === 1 ? 1 - A.p('today1', 0.3) : 0
  // ---- b2: the "nobody told HQ" arrow North → HQ
  const toldO = b === 2 ? A.p('told2', 0.3) * (1 - A.p('types2', 0.4)) : 0
  const nhq = G.link('HQ', 'North')
  const toldA = [mix(nhq.b[0], nhq.a[0], 0.25) + nhq.out[0] * 30, mix(nhq.b[1], nhq.a[1], 0.25) + nhq.out[1] * 30]
  const toldB = [mix(nhq.b[0], nhq.a[0], 0.72) + nhq.out[0] * 30, mix(nhq.b[1], nhq.a[1], 0.72) + nhq.out[1] * 30]
  // ---- b4: the "handed to" arrow HQ → North
  const handK = pulseOf(A, 'handed4', 1.2)
  const hA = [mix(nhq.a[0], nhq.b[0], 0.2) + nhq.out[0] * 28, mix(nhq.a[1], nhq.b[1], 0.2) + nhq.out[1] * 28]
  const hB = [mix(nhq.a[0], nhq.b[0], 0.5) + nhq.out[0] * 28, mix(nhq.a[1], nhq.b[1], 0.5) + nhq.out[1] * 28]
  // ---- unreachable card (b2 «dark»)
  const unO = b === 2 ? A.p('dark2', 0.25) : b === 3 ? 1 - A.p('same3', 0.3) : 0
  const lans = {
    HQ: { text: OPEN_LANS.HQ },
    North: { text: OPEN_LANS.North },
    South: { text: OPEN_LANS.South, dimTo: dark },
  }
  const sBox = lanBox(G, 'South', OPEN_LANS.South)
  const okAt = P ? [sBox.x0 - 18, sBox.cy] : [sBox.x1 + 20, sBox.cy]
  const links = {
    'HQ-North': { hi: linkHi('HQ-North') },
    'HQ-South': { state: hsState, hi: hsHi + (b === 0 ? pulseOf(A, 'fails0', 0.9) : 0) },
    'North-South': { hi: linkHi('North-South') },
  }
  const pkts = [
    { via: ['HQ', 'South', 'lan:South'], p: pk1, label: 'to South', o: pk1O },
    { via: ['HQ', 'South'], p: 0.14 * pk2, drop: drop2, o: pk2O, tone: drop2 > 0.01 ? 'fault' : undefined },
    { via: ['HQ', 'North', 'South', 'lan:South'], p: pk3, o: pk3O * (pk3 > 0.001 ? 1 : 0) },
  ]
  const lsas = b === 3 && lsaP > 0.001 && lsaP < 1 ? [{ from: 'HQ', to: 'North', p: lsaP }, { from: 'South', to: 'North', p: lsaP }] : []
  const traces = [{ via: ['HQ', 'North', 'South', 'lan:South'], p: trace3, tone: 'ok', o: b >= 3 ? 1 : 0 }]
  return (
    <g data-obj="link-fails">
      <ClinicRouters P={P} t={t} reduced={A.reduced} layout="full" routers={{ HQ: { hi: rtHi('HQ') }, North: { hi: rtHi('North') }, South: { hi: rtHi('South') } }} lans={lans} links={links} pkts={pkts} lsas={lsas} traces={traces}>
        {qDrop > 0.001 && <g opacity={clamp(qDrop * 2)} transform={`translate(0 ${-30 * (1 - qDrop)})`}><TagPill x={hsMid[0]} y={hsMid[1]} text="?" anchor="middle" w={40} /></g>}
        {toldO > 0.001 && <g opacity={toldO}><Arw a={toldA} b={toldB} c={WARN} dash="7 6" p={A.p('told2', 0.5)} /><TagPill x={(toldA[0] + toldB[0]) / 2 - 20} y={(toldA[1] + toldB[1]) / 2 - 4} text="?" anchor="end" w={36} warn={1} /></g>}
        {handK > 0.001 && <g opacity={handK}><Arw a={hA} b={hB} /></g>}
        <OkDisc x={okAt[0]} y={okAt[1]} o={Math.max(land1, land3)} />
      </ClinicRouters>
      {/* the route card */}
      <g opacity={cardO}>
        <RouteTable {...card} />
        {twoPop > 0.001 && twoSpan && <circle cx={(twoSpan.x0 + twoSpan.x1) / 2} cy={twoSpan.y - 7} r={14 + 6 * twoPop} fill={WARN} opacity={0.35 * twoPop} />}
        {threePop > 0.001 && mSpan && <circle cx={(mSpan.x0 + mSpan.x1) / 2} cy={mSpan.y - 7} r={14 + 6 * threePop} fill={WARN} opacity={0.35 * threePop} />}
        {boxes.map((bx, i) => <DashBox key={i} x0={bx.x0} y0={bx.y - 22} x1={bx.x1} y1={bx.y + 8} o={bx.o} />)}
        {cursorO > 0.001 && <Mono x={RG.tx} y={RG.base(1)} text="_" o={cursorO} />}
        {!P && nhO > 0.001 && (() => { const sp = RG.span(rows.length - 1, 'via'); return sp && <Txt x={(sp.x0 + sp.x1) / 2} y={sp.y + 30} s={19} w={800} o={nhO}>↑ next hop</Txt> })()}
        {labO > 0.001 && (P
          ? <TagPill x={492} y={RG.titleY - 7} text="Lab 18" anchor="end" o={labO / Math.max(0.001, cardO)} />
          : <TagPill x={344} y={RG.titleY - 7} text="Lab 18" anchor="start" o={labO / Math.max(0.001, cardO)} />)}
        {swO > 0.001 && <g opacity={swO / Math.max(0.001, cardO)}><StoryGlyph kind="stopwatch" x={P ? 480 : 354} y={P ? RG.base(0) - 8 : 96} s={0.9} rot={swRot} /></g>}
      </g>
      {/* South unreachable (b2 «dark»): desktop a red-outlined card in cardTR with an elbow leader; phone a red tag */}
      {unO > 0.001 && (P
        ? <g opacity={unO}><Txt x={506} y={555} s={19} w={800} anchor="end" fill="var(--error-text)">unreachable from HQ</Txt></g>
        : <g opacity={unO} data-obj="unreachable">
          <path d={`M 900 200 L 900 ${sBox.cy} L ${sBox.x1 + 6} ${sBox.cy}`} fill="none" stroke={FAULT} strokeWidth="2" strokeDasharray="5 5" />
          <rect x={640} y={150} width={270} height={50} rx="10" fill="var(--surface)" stroke={FAULT} strokeWidth="2.4" />
          <Txt x={775} y={182} s={20} w={800} fill="var(--error-text)">South: unreachable from HQ</Txt>
        </g>)}
      {/* top lane */}
      <TopChip P={P} text="every route typed by hand" p={typeP(A, 'typed0', 'every route typed by hand')} o={topTyped} />
      <TopChip P={P} text="Static routes" o={topStatic} />
      <TopChip P={P} text="OSPF" o={topOspf} glow={pulseOf(A, 'ospf3', 0.9) + pulseOf(A, 'learned3', 0.9)} />
      <TopChip P={P} text="next hop" o={topNh} />
      <TopChip P={P} text="Why did 2 become 3?" p={typeP(A, 'exactly4', 'Why did 2 become 3?', 0.15)} o={dockO} dock />
    </g>
  )
}

// ====================================================================================================================
// 5 · table — The routing table (route-table-intro) + SortingOffice
// ====================================================================================================================
// SortingOffice({ P, o, glow, sheetP, doorLit [3], names (desktop names under the doors, opacity), children }) — the postal
// sorting office analogy: an office outline, a rule sheet on the wall (left), a sorting desk, three numbered doors.
// Desktop: office x 60–900, y 90–440, sheet x 90–260 / y 120–300, desk x 330–470 at y 330, doors x 560 / 700 / 840 at y 320,
// names at y 366. Phone: office x 24–516, y 90–470, sheet x 40–200 / y 110–290, desk x 230–350 at y 420, doors x 300 / 380 /
// 460 at y 380 (no names; the scene's lines under the office carry them).
const OFFICE_NAMES = ['local carrier', 'truck 7', 'national hub']
function officeGeo(P) {
  return P
    ? { box: [24, 90, 516, 470], sheet: [40, 110, 200, 290], desk: [300, 200, 440, 214], doors: [[300, 390], [380, 390], [460, 390]], deskAt: [370, 186], nameY: null }
    : { box: [60, 90, 900, 440], sheet: [90, 120, 260, 300], desk: [330, 250, 470, 264], doors: [[540, 320], [680, 320], [820, 320]], deskAt: [400, 236], nameY: 376 }
}
function SortingOffice({ P, o = 1, glow = 0, sheetP = 0, doorLit = [], namesO = [], children }) {
  if (o <= 0.001) return null
  const G = officeGeo(P)
  const [x0, y0, x1, y1] = G.box
  const [sx0, sy0, sx1, sy1] = G.sheet
  const dw = P ? 34 : 42, dh = P ? 50 : 62
  return (
    <g opacity={o} data-obj="sorting office">
      {glow > 0.001 && <rect x={x0 - 6} y={y0 - 6} width={x1 - x0 + 12} height={y1 - y0 + 12} rx="20" fill={WARN} opacity={0.22 * glow} />}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="16" fill={tint('var(--text-secondary)', 6)} stroke={SEC} strokeWidth="2.5" />
      <Txt x={x0 + 18} y={y0 + 30} s={P ? 19 : 20} w={800} anchor="start">Sorting office</Txt>
      {/* the rule sheet on the wall */}
      <rect x={sx0} y={sy0 + (P ? 34 : 30)} width={sx1 - sx0} height={sy1 - sy0 - (P ? 34 : 30)} rx="6" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      <Txt x={(sx0 + sx1) / 2} y={sy0 + (P ? 62 : 58)} s={19} w={800}>Rules</Txt>
      {[0, 1, 2].map(i => {
        const k = clamp(sheetP * 3 - i)
        const ly = sy0 + (P ? 94 : 92) + i * (P ? 40 : 46)
        return k > 0.001 && <line key={i} x1={sx0 + 16} y1={ly} x2={mix(sx0 + 16, sx1 - 16, k)} y2={ly} stroke={PRI} strokeWidth="3" strokeLinecap="round" />
      })}
      {/* the sorting desk */}
      <rect x={G.desk[0]} y={G.desk[1]} width={G.desk[2] - G.desk[0]} height={G.desk[3] - G.desk[1]} rx="4" fill={tint('var(--text-secondary)', 30)} stroke={SEC} strokeWidth="2" />
      <Txt x={(G.desk[0] + G.desk[2]) / 2} y={G.desk[3] + 24} s={19} w={700} fill={SEC}>desk</Txt>
      {/* doors */}
      {G.doors.map(([dx, dy], i) => (
        <g key={i} data-obj={`door ${i + 1}`}>
          <DoorGlyph x={dx} y={dy} w={dw} h={dh} lit={clamp(doorLit[i] || 0)} open={clamp(doorLit[i] || 0) * 0.6} />
          <circle cx={dx} cy={dy - dh / 2 - 20} r="13" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
          <Txt x={dx} y={dy - dh / 2 - 13} s={19} w={900}>{i + 1}</Txt>
          {!P && <Txt x={dx} y={G.nameY} s={19} w={800} o={dflt(namesO[i])}>{OFFICE_NAMES[i]}</Txt>}
        </g>
      ))}
      {children}
    </g>
  )
}
// an envelope with a label above it
function Envelope({ x, y, label, o = 1, s = 1, lo = 1, right }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="envelope">
      <StoryGlyph kind="envelope" x={x} y={y} s={s} />
      {label && lo > 0.001 && (right ? <Lt x={x + 24 * s} y={y + 7} s={19} w={800} anchor="start" o={lo}>{label}</Lt> : <Lt x={x} y={y - 18 * s - 6} s={19} w={800} o={lo}>{label}</Lt>)}
    </g>
  )
}
function RouteTableIntro({ A, P }) {
  const b = A.b, t = A.t
  const G = routerGeo(P, 'left')
  // ---- stage: the map + table until «picture» (b4), then the office
  const mapO = b < 4 ? 1 : b === 4 ? 1 - A.p('picture4', 0.4) : 0
  const offO = b < 4 ? 0 : b === 4 ? A.p('picture4', 0.5, 0.35) : 1
  // ---- b0: the domain chip
  const d1O = b === 0 ? A.p('one0', 0.3) * (1 - A.p('building0', 0.3)) : 0
  const d2O = b === 0 ? A.p('building0', 0.3, 0.15) : b === 1 ? 1 - A.p('table1', 0.3) : 0
  const dX = P ? 270 : 500, dY = P ? 440 : 120
  // ---- the packet at HQ
  const startPt = P ? [170, 100] : 'lan:HQ'
  const arrive = A.p('packet0', 0.7, 0, x => x)
  const fwd = A.p('forwards2', 0.8, 0, x => x)
  const deliver = A.p('delivers2', 0.4, 0, x => x)
  const parkPt = pointAlong([routerPoint(G, startPt, { HQ: { text: '10.0.0.0/24' } }), G.at.HQ], 0.8)
  let pkt
  if (b === 0 || b === 1 || (b === 2 && fwd <= 0.001)) pkt = { via: [startPt, 'HQ'], p: arrive * 0.8 }
  else if (deliver <= 0.001) pkt = { via: [parkPt, 'South'], p: Math.max(0.001, fwd) }
  else pkt = { via: ['South', P ? [444, 352] : 'lan:South'], p: deliver }
  pkt.label = b === 2 && A.on('arrives2') && !A.on('delivers2') ? 'to 10.2.0.1' : undefined
  pkt.o = b <= 1 ? 1 : b === 2 ? 1 - A.p('delivers2', 0.3, 0.4) : 0
  const readK = pulseOf(A, 'reads2', 1.0)
  const qO = b === 0 ? A.p('next0', 0.3) : b === 1 ? 1 : b === 2 ? 1 - A.p('arrives2', 0.3) : 0
  const hq = G.at.HQ
  const landO = b === 2 ? A.p('delivers2', 0.3, 0.4) : b === 3 ? 1 - A.p('specific3', 0.4) : 0
  // ---- the table card
  const tblO = b === 1 ? A.p('table1', 0.4, 0.2) : b <= 0 ? 0 : 1
  const T = P
    ? { x0: 24, y0: 404, x1: 516, y1: 584, title: [40, 430], heads: 466, rows: [502, 538], c1: 40, c2: 236 }
    : { x0: 480, y0: 90, x1: 920, y1: 300, title: [500, 122], heads: 170, rows: [212, 256], c1: 500, c2: 690 }
  const headL = typeP(A, 'destination1', 'destination')
  const headR = typeP(A, 'where1', 'send to')
  const r1L = typeP(A, 'prefix1', '10.2.0.0/24')
  const r1R = typeP(A, 'address1', '172.16.2.2')
  const nhP = typeP(A, 'hop1', 'next hop ')
  const r2L = typeP(A, 'interface1', '192.168.50.0/24')
  const r2R = A.p('interface1', 0.6, 0.6, x => x)
  const rowHi = b === 2 ? A.p('best2', 0.3) * (1 - A.p('forwards2', 0.4, 0.6)) : 0
  const bestOk = b === 2 ? A.p('best2', 0.3) : b === 3 ? 1 - A.p('specific3', 0.3) : 0
  const ring24 = b === 3 ? A.p('specific3', 0.3) : 0
  const cw = 19 * MONO_K
  const nhW = boldW('next hop', 19) + 9
  // ---- b1 tags on the map
  const dot2O = b === 1 ? A.p('hop1', 0.3) : b === 2 ? 1 - A.p('forwards2', 0.3) : 0
  const hs = G.link('HQ', 'South')
  const dot2At = [mix(hs.a[0], hs.b[0], 0.78) + hs.out[0] * 18, mix(hs.a[1], hs.b[1], 0.78) + hs.out[1] * 18 + 7]
  const portO = b === 1 ? A.p('port1', 0.3) * (1 - A.p('port1', 0.4, 2.0)) : 0
  const stubA = P ? [hq[0] - 18, hq[1]] : [hq[0] + 22, hq[1] + 2], stubB = P ? [hq[0] - 60, hq[1]] : [hq[0] + 66, hq[1] + 2]
  // ---- b2: hop 1 tag + connected card
  const hopO = b === 2 ? A.p('hop2', 0.3) : b === 3 ? 1 - A.p('specific3', 0.3) : 0
  const connO = b === 2 ? A.p('connected2', 0.3) : b === 3 ? 1 - A.p('specific3', 0.3) : 0
  const sameK = pulseOf(A, 'same2', 1.0)
  // ---- b3: the longest-prefix chip
  const lpText = 'best match = longest prefix'
  const lpP = typeP(A, 'prefix3', lpText)
  const ncO = A.p('next3', 0.3)
  const lpGlow = pulseOf(A, 'forget3', 1.0)
  const lpTop = b === 3 ? A.p('prefix3', 0.3) * (P ? 1 - A.p('prefix3', 0.3, 2.5) : 1) : b === 4 ? (P ? 0 : 1 - A.p('picture4', 0.3)) : 0
  const lpLine = P && b === 3 ? A.p('prefix3', 0.3, 2.5) : P && b === 4 ? 1 - A.p('picture4', 0.3) : 0
  // ---- the office (b4–b6)
  const O = officeGeo(P)
  const glowOff = pulseOf(A, 'office4', 1.0)
  const sheetP = A.p('sheet4', 0.8)
  const mapK = b <= 5 ? 1 : 1 - A.p('breaks6', 0.4)
  const rtChipO = A.p('sheet4', 0.3, 0.4)
  const env = (key, door, dur = 0.8) => {
    const k = A.p(key, dur, 0, x => x)
    const [ax, ay] = O.deskAt, [dx, dy] = O.doors[door]
    return [mix(ax, dx, k), mix(ay, dy, k) - Math.sin(Math.PI * k) * 30, k]
  }
  const e1 = env('streets4', 0), e2 = env('ohio5', 0 + 1), e3 = env('hub5', 2)
  const e1O = A.p('streets4', 0.2) * (1 - A.p('streets4', 0.3, 0.8))
  const e2O = A.p('ohio5', 0.2) * (1 - A.p('ohio5', 0.3, 0.8))
  const e3O = (A.on('rule5') ? 1 : 0) * (1 - A.p('hub5', 0.3, 0.8))
  const e3at = A.on('hub5') ? e3 : [O.deskAt[0], O.deskAt[1]]
  const doorLit = [pulseOf(A, 'streets4', 1.4, 0.7) + pulseOf(A, 'carrier4', 1.2), pulseOf(A, 'ohio5', 1.4, 0.7), pulseOf(A, 'hub5', 1.4, 0.7)]
  // mapping lines (desktop chips under the doors, phone lines under the office)
  const maps = [
    { name: '1 local carrier', eq: '= connected networks', nK: 'carrier4', eK: 'connected4' },
    { name: '2 truck 7', eq: '= route with a next hop', nK: 'ohio5', eK: 'hop5' },
    { name: '3 national hub', eq: '= default route', nK: 'hub5', eK: 'default5' },
  ]
  // b6: where it breaks
  const neqO = b === 6 ? A.p('breaks6', 0.3) : 0
  const personO = b === 6 ? A.p('people6', 0.3) * (1 - A.p('talking6', 0.3)) : 0
  const talkO = b === 6 ? A.p('talking6', 0.3, 0.2) : 0
  const trade = b === 6 ? A.p('talking6', 0.6, 0.4, x => x) : 0
  const nextO = b === 6 ? A.p('hop6', 0.4) : 0
  const pathP = b === 6 ? A.p('path6', 0.6) : 0
  const NX = P ? [400, 560] : [820, 494]
  const sheetR = [O.sheet[2], (O.sheet[1] + O.sheet[3]) / 2]
  return (
    <g data-obj="route-table-intro">
      {/* the map */}
      <g opacity={mapO}>
        <ClinicRouters P={P} t={t} reduced={A.reduced} layout="left"
          routers={{ HQ: { hi: pulseOf(A, 'job0', 1.0) + readK * 0.6 }, South: { hi: sameK } }}
          lans={P ? { North: { text: '10.1.0.0/22' }, South: { text: '10.2.0.0/24' } } : { HQ: { text: '10.0.0.0/24' }, North: { text: '10.1.0.0/22' }, South: { text: '10.2.0.0/24' } }}
          links={{ 'HQ-South': { hi: b === 2 ? A.p('forwards2', 0.3) * (1 - A.p('delivers2', 0.4)) : 0 } }}
          pkts={[pkt]}>
          {qO > 0.001 && <TagPill x={hq[0] + (P ? 44 : 40)} y={hq[1] - (P ? 30 : 34)} text="?" anchor="middle" w={36} o={qO} />}
          {readK > 0.001 && pkt.label && <Glow x0={parkPt[0] - 62} y0={parkPt[1] - 46} x1={parkPt[0] + 62} y1={parkPt[1] - 16} k={readK} />}
          {dot2O > 0.001 && <Lt x={dot2At[0]} y={dot2At[1]} s={19} w={700} anchor="start" o={dot2O}>.2</Lt>}
          {portO > 0.001 && <g opacity={portO}><line x1={stubA[0]} y1={stubA[1]} x2={stubB[0]} y2={stubB[1]} stroke={SEC} strokeWidth="3" strokeLinecap="round" /><Lt x={stubB[0] + (P ? -6 : 6)} y={stubB[1] + 7} s={19} w={800} anchor={P ? 'end' : 'start'}>port G0/2</Lt></g>}
          {hopO > 0.001 && <Lt x={hs.mid[0] + hs.out[0] * 30} y={hs.mid[1] + hs.out[1] * 30 + 7} s={19} w={800} anchor="start" o={hopO}>hop 1</Lt>}
          <OkDisc x={P ? 444 - 82 : 380 + 92} y={P ? 370 : 436} o={landO} />
        </ClinicRouters>
        {connO > 0.001 && (P
          ? <TagPill x={270} y={620} text="10.2.0.0/24 → connected" anchor="middle" o={connO} />
          : <g opacity={connO}><line x1={330} y1={480} x2={372} y2={452} stroke={SEC} strokeWidth="2" strokeDasharray="4 4" /><TagPill x={245} y={496} text="10.2.0.0/24 → connected" anchor="middle" /></g>)}
        {/* domain chip */}
        <TagPill x={dX} y={dY} text="Domain 1 ✓" anchor={P ? 'middle' : 'start'} o={d1O} />
        <TagPill x={dX} y={dY} text="Domain 2: building networks" anchor={P ? 'middle' : 'start'} o={d2O} />
        {/* the table card */}
        {tblO > 0.001 && (
          <g opacity={tblO} data-obj="table card">
            <rect x={T.x0} y={T.y0} width={T.x1 - T.x0} height={T.y1 - T.y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            <Txt x={T.title[0]} y={T.title[1]} s={19} w={800} anchor="start">{"HQ's routing table (simplified)"}</Txt>
            <line x1={T.x0 + 12} y1={T.heads + 12} x2={T.x1 - 12} y2={T.heads + 12} stroke="var(--border)" strokeWidth="2" />
            <Txt x={T.c1} y={T.heads} s={19} w={800} anchor="start" fill={SEC}>{typ('destination', headL)}</Txt>
            <Txt x={T.c2} y={T.heads} s={19} w={800} anchor="start" fill={SEC}>{typ('send to', headR)}</Txt>
            <Glow x0={T.x0 + 8} y0={T.rows[0] - 24} x1={T.x1 - 8} y1={T.rows[0] + 10} k={rowHi} />
            <Mono x={T.c1} y={T.rows[0]} text={typ('10.2.0.0/24', r1L)} />
            {nhP > 0.001 && <Txt x={T.c2} y={T.rows[0]} s={19} w={700} anchor="start">{typ('next hop ', nhP)}</Txt>}
            <Mono x={T.c2 + (A.on('hop1') ? nhW : 0)} y={T.rows[0]} text={typ('172.16.2.2', r1R)} />
            {ring24 > 0.001 && <rect x={T.c1 + 8 * cw - 1} y={T.rows[0] - 17} width={3 * cw + 2} height={23} rx="5" fill="none" stroke={PRI} strokeWidth="2" opacity={ring24} />}
            <OkDisc x={T.c2 + nhW + 10 * cw + 22} y={T.rows[0] - 7} o={bestOk} s={0.85} />
            <Mono x={T.c1} y={T.rows[1]} text={typ('192.168.50.0/24', r2L)} />
            <Mono x={T.c2} y={T.rows[1]} text={typ(P ? '→ out G0/2' : 'out G0/2', r2R)} />
          </g>
        )}
        {/* longest prefix chip */}
        {lpTop > 0.001 && (P
          ? <TopChip P={P} text={lpText} p={lpP} o={lpTop} glow={lpGlow} />
          : <TagPill x={40} y={46} text={lpP < 0.999 ? typ(lpText, lpP) : `${lpText}${ncO > 0.5 ? ' · next class' : ''}`} anchor="start" o={lpTop} glow={lpGlow} />)}
        {lpLine > 0.001 && <Txt x={270} y={626} s={19} w={800} o={lpLine}>{`${lpText} · next class`}</Txt>}
      </g>
      {/* the sorting office */}
      {offO > 0.001 && (
        <g opacity={offO}>
          <SortingOffice P={P} glow={glowOff} sheetP={sheetP} doorLit={doorLit}>
            <TagPill x={P ? 120 : 175} y={P ? 318 : 332} text="= routing table" anchor="middle" o={rtChipO * mapK} />
            <Envelope x={e1[0]} y={e1[1]} label="Main St" o={e1O} lo={1 - clamp((e1[2] - 0.7) * 5)} right />
            <Envelope x={e2[0]} y={e2[1]} label="Ohio" o={e2O} lo={A.p('ohio5', 0.3) * (1 - clamp((e2[2] - 0.7) * 5))} right />
            <Envelope x={e3at[0]} y={e3at[1]} label="?" o={e3O} lo={A.on('hub5') ? 1 - clamp((e3[2] - 0.55) * 5) : 1} />
            <Person x={O.sheet[2] + 34} y={sheetR[1] - 20} o={personO} />
            {personO > 0.001 && <StoryGlyph kind="pencil" x={O.sheet[2] + 60} y={sheetR[1] - 6} s={0.8} o={personO} />}
            {talkO > 0.001 && (() => {
              const ra = [O.sheet[2] + 34, sheetR[1] - 40], rb = [O.sheet[2] + 34, sheetR[1] + 40]
              const q = [ra[0] + 26, mix(ra[1], rb[1], trade)]
              return (
                <g opacity={talkO}>
                  <Dev type="router" x={ra[0]} y={ra[1]} s={0.5} />
                  <Dev type="router" x={rb[0]} y={rb[1]} s={0.5} />
                  <rect x={q[0] - 4} y={q[1] - 13} width={70} height={26} rx="7" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
                  <Txt x={q[0] + 31} y={q[1] + 6} s={19} w={800}>route</Txt>
                </g>
              )
            })()}
          </SortingOffice>
          {/* mapping chips / lines */}
          {maps.map((m, i) => {
            const nO = A.p(m.nK, 0.3) * mapK, eO = A.p(m.eK, 0.3) * mapK
            if (P) {
              const y = 520 + i * 36
              const full = `${m.name} ${m.eq}`
              const shown = typ(m.name, typeP(A, m.nK, m.name)) + (eO > 0.001 ? ` ${typ(m.eq, typeP(A, m.eK, m.eq))}` : '')
              return nO > 0.001 && <Txt key={i} x={40} y={y} s={19} w={800} anchor="start" o={nO}>{full.length && shown}</Txt>
            }
            const [dx] = O.doors[i]
            // one pill under each door: doors 1 and 3 on the first row under the box, door 2 on the second (its leader
            // runs straight down between the other two pills)
            const cy = i === 1 ? 498 : 460
            return eO > 0.001 && (
              <g key={i} opacity={eO}>
                <line x1={dx} y1={386} x2={dx} y2={cy - 16} stroke={SEC} strokeWidth="2" />
                <TagPill x={i === 2 ? dx - 24 : dx} y={cy} text={m.eq} anchor="middle" p={typeP(A, m.eK, m.eq)} />
              </g>
            )
          })}
          {neqO > 0.001 && <TopChip P={P} text="≠ where it breaks" o={neqO} warn={1} />}
          {nextO > 0.001 && (
            <g opacity={nextO} data-obj="next office">
              {P
                ? <Arw a={[460, 420]} b={[430, NX[1] - 22]} />
                : <Arw a={[820, 386]} b={[820, NX[1] - 22]} />}
              <rect x={NX[0] - 60} y={NX[1] - 20} width={120} height={40} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
              <Txt x={NX[0]} y={NX[1] + 7} s={19} w={800}>next office</Txt>
            </g>
          )}
          {pathP > 0.001 && (
            <g opacity={pathP}>
              <line x1={NX[0] + 60} y1={NX[1]} x2={mix(NX[0] + 60, P ? 500 : 930, pathP)} y2={NX[1]} stroke={SEC} strokeWidth="2.5" strokeDasharray="7 6" />
              <Txt x={P ? 503 : 922} y={NX[1] - 12} s={20} w={900}>?</Txt>
            </g>
          )}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// 6 · sources — Where routes come from (route-sources) + SourceIcons
// ====================================================================================================================
const R1_ROWS = [
  { code: 'C', prefix: '192.168.10.0/24', conn: true, iface: 'GigabitEthernet0/0', pif: 'G0/0' },
  { code: 'L', prefix: '192.168.10.1/32', conn: true, iface: 'GigabitEthernet0/0', pif: 'G0/0' },
  { code: 'C', prefix: '203.0.113.0/30', conn: true, iface: 'GigabitEthernet0/1', pif: 'G0/1' },
  { code: 'L', prefix: '203.0.113.1/32', conn: true, iface: 'GigabitEthernet0/1', pif: 'G0/1' },
  { code: 'C', prefix: '192.0.2.0/30', conn: true, iface: 'GigabitEthernet0/2', pif: 'G0/2' },
  { code: 'L', prefix: '192.0.2.2/32', conn: true, iface: 'GigabitEthernet0/2', pif: 'G0/2' },
  { code: 'C', prefix: '10.255.255.1/32', conn: true, iface: 'Loopback0', pif: 'Lo0' },
  { code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, via: '203.0.113.2' },
]
// SourceIcons({ P, items: [{ o, hi }] × 3 }): the three places routes come from — a plug "connected" (C, L), a keyboard
// "static" (S, S*), two routers trading a chip "dynamic" (O, D, B). Desktop a row in y 430–510 (x 60 / 360 / 660); phone a
// column at x 40 (y 456 / 516 / 576).
function SourceIcons({ P, t = 0, items = [] }) {
  const defs = [['power', 'connected', 'C, L'], ['prompt', 'static', 'S, S*'], ['routers', 'dynamic', 'O, D, B']]
  return (
    <g data-obj="source icons">
      {defs.map(([g, name, codes], i) => {
        const it = items[i] || {}
        const o = dflt(it.o, 0)
        if (o <= 0.001) return null
        const x = P ? 40 : 60 + i * 300, y = P ? 456 + i * 60 : 470
        const hk = clamp(dflt(it.hi, 0))
        const trade = g === 'routers' ? (A => A)(((t * 0.8) % 1)) : 0
        return (
          <g key={i} opacity={o}>
            {hk > 0.001 && <rect x={x - 6} y={y - 30} width={P ? 300 : 260} height={52} rx="12" fill={WARN} opacity={0.25 * hk} />}
            <rect x={x} y={y - 24} width={48} height={40} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            {g === 'routers'
              ? <g><Dev type="router" x={x + 14} y={y - 4} s={0.32} /><Dev type="router" x={x + 34} y={y - 4} s={0.32} /><rect x={mix(x + 12, x + 28, trade) - 2} y={y + 6} width={12} height={7} rx="2" fill={PRI} /></g>
              : <StoryGlyph kind={g} x={x + 24} y={y - 4} s={0.8} />}
            <Txt x={x + 62} y={y + 2} s={20} w={800} anchor="start">{name}</Txt>
            <Mono x={x + 62 + boldW(name, 20) + 12} y={y + 2} text={codes} s={19} fill={SEC} />
          </g>
        )
      })}
    </g>
  )
}

// TwoFiles({ P, t, reduced, leftO, rightO, neqO, neqK, ispHi }): the two lab files side by side (final's panel geometry,
// np-2-1b.js FINAL): left "R1 · clinic file" with a compact R1Edge (s 0.6) and a LAN stub, right "HQ · North · South ·
// three-clinic file" (phone "three-clinic file") with ClinicRouters `left` shifted right (phone `top` +230); an amber "≠"
// between them.
const TWO_FILES = {
  d: { r1: { R1: [150, 260], ISP: [300, 150], cloud: [400, 250], modem: [280, 370], BackupISP: [390, 370] }, lan: [74, 260], left: [40, 60, 450, 440], right: [480, 60, 920, 440], t1: [56, 86], t2: [496, 86], t2txt: 'HQ · North · South · three-clinic file', clin: { layout: 'left', at: { HQ: [700, 120], North: [560, 330], South: [840, 330] }, s: 0.7 }, neq: [465, 300] },
  p: { r1: { R1: [90, 190], ISP: [300, 120], cloud: [440, 150], modem: [230, 240], BackupISP: [420, 240] }, lan: [44, 190], left: [24, 66, 516, 282], right: [24, 290, 516, 640], t1: [40, 96], t2: [40, 316], t2txt: 'three-clinic file', clin: { layout: 'top', shift: [0, 230] }, neq: [478, 318] },
}
function TwoFiles({ P, t = 0, reduced, leftO = 0, rightO = 0, neqO = 0, neqK = 0, ispHi = 0 }) {
  const F = TWO_FILES[P ? 'p' : 'd']
  const pan = (r, o, title, at, kids) => (o > 0.001 ? (
    <g opacity={o}>
      <rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="16" fill="var(--background)" stroke={SEC} strokeWidth="1.8" strokeDasharray="8 6" />
      <Txt x={at[0]} y={at[1]} s={19} w={800} anchor="start">{title}</Txt>
      {kids}
    </g>
  ) : null)
  const ra1 = 28 * 0.6 * 1.05
  return (
    <g data-obj="two files">
      {pan(F.left, leftO, 'R1 · clinic file', F.t1, <>
        <rect x={F.lan[0] - 22} y={F.lan[1] - 15} width="44" height="30" rx="7" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
        <Txt x={F.lan[0]} y={F.lan[1] + 7} s={19} w={800}>LAN</Txt>
        <line x1={F.lan[0] + 22} y1={F.lan[1]} x2={F.r1.R1[0] - ra1} y2={F.r1.R1[1]} stroke={SEC} strokeWidth="3" />
        <R1Edge P={P} t={t} reduced={reduced} at={F.r1} s={0.6} nodes={{ R1: { name: 'R1' }, modem: { name: 'modem' } }} segs={{ 'ISP-cloud': { hi: ispHi } }} />
      </>)}
      {pan(F.right, rightO, F.t2txt, F.t2, <ClinicRouters P={P} t={t} reduced={reduced} layout={F.clin.layout} at={F.clin.at} s={F.clin.s} shift={F.clin.shift} />)}
      {neqO > 0.001 && <g opacity={neqO} transform={`translate(${F.neq[0]} ${F.neq[1]}) scale(${1 + 0.3 * neqK})`}><circle r="20" fill="var(--background)" stroke={WARN} strokeWidth="2.4" /><Txt x={0} y={9} s={26} w={900} fill={WARN}>≠</Txt></g>}
    </g>
  )
}
function RouteSources({ A, P }) {
  const b = A.b, t = A.t
  const form = P ? 'line' : 'cisco'
  const keys = [['c1', 0], ['l1', 0], ['main2', 0], ['main2', 0.6], ['backup2', 0], ['backup2', 0.6], ['loopback2', 0.3], ['s3', 0]]
  const dimAll = b === 5 ? A.p('fullline5', 0.4) : 0
  const ringOf = i => {
    const r = []
    if (i === 0 && A.on('lan1')) r.push('len')
    if (i === 1 && A.on('thirtytwo1')) r.push('len')
    if (i === 6 && A.on('single2')) r.push('len')
    if (i === 7 && A.on('star3')) r.push('code')
    return r
  }
  const rows = R1_ROWS.map((r, i) => {
    const [k, d] = keys[i]
    const text = P ? (r.conn ? `${r.code} ${r.prefix} · ${r.pif}` : `${r.code} ${r.prefix} [${r.ad}/${r.metric}] via ${r.via}`) : 'x'.repeat(62)
    const p = A.p(k, Math.min(1.2, text.length * 0.03), d, x => x)
    const row = { ...r, iface: P ? r.pif : r.iface, p, slot: 1 - clamp(p * 4), ring: ringOf(i) }
    if (p <= 0.001) row.code = ''
    row.hi = (i === 0 ? pulseOf(A, 'line0', 1.2) : 0) + (i === 6 ? pulseOf(A, 'oneline2', 1.0) : 0)
    row.o = i === 7 ? 1 : 1 - 0.6 * dimAll
    return row
  })
  const gwShort = 'Gateway of last resort: 203.0.113.2'
  const card = P
    ? { P, form, x: 24, y: 84, w: 492, h: 320, title: 'R1# show ip route', titleY: 108, rowsY: 158, pitch: 34, rows }
    : { P, form, x: 40, y: 84, w: 880, h: 320, title: 'R1# show ip route', titleY: 110, rowsY: 168, pitch: 32, rows, gw: 'Gateway of last resort is 203.0.113.2 to network 0.0.0.0', gwO: b === 3 ? A.p('resort3', 0.2) : b > 3 ? 1 : 0 }
  const RG = routeTableGeo(card)
  const titleP = typeP(A, 'source0', 'R1# show ip route')
  const gwTitle = P && b === 3 ? A.p('resort3', 0.25) * (1 - A.p('resort3', 0.3, 2.5)) : 0
  const gwTyped = !P && b === 3 ? typeP(A, 'resort3', card.gw, 0, 1.0) : 1
  const exactK = pulseOf(A, 'exact2', 1.0)
  const cw = 19 * MONO_K
  // code column outline (b0 «letter»)
  const colK = b === 0 ? A.p('letter0', 0.3) * (1 - A.p('r10', 0.4, 0.8)) : 0
  const colPulse = pulseOf(A, 'letter0', 1.0, 0.2)
  const tx = RG.tx
  const iconHi = pulseOf(A, 'r10', 1.0) + pulseOf(A, 'labs0', 1.0)
  const iconAt = P ? [490, 100] : [880, 104]
  // legend lane
  const fileO = 0
  const fileP = typeP(A, 'file0', 'R1 · clinic file')
  const filePulse = pulseOf(A, 'labs0', 1.0)
  const sepO = 0
  const sepP = typeP(A, 'separate0', 'HQ · North · South · three-clinic file', 0.2)
  const neqPulse = pulseOf(A, 'isnt0', 0.9) + pulseOf(A, 'different0', 0.9)
  // b0: the two lab files over the dimmed table («R1» → «line»)
  const filesOut = b === 0 ? A.p('line0', 0.4) : 1
  const leftO = b === 0 ? A.p('r10', 0.4) * (1 - filesOut) : 0
  const rightO = b === 0 ? A.p('practice0', 0.4) * (1 - filesOut) : 0
  const neqO = b === 0 ? A.p('isnt0', 0.3) * (1 - filesOut) : 0
  const cardDim = b === 0 ? 1 - A.p('r10', 0.4) * (1 - filesOut) : 1
  const upO = b === 1 ? A.p('up1', 0.3, 0.2) : b === 2 ? 1 - A.p('main2', 0.3) : 0
  const itselfO = b === 1 ? A.p('itself1', 0.3) : b === 2 ? 1 - A.p('main2', 0.3) : 0
  const addrK = b === 2 ? A.p('addresses2', 0.3) * (1 - A.p('loopback2', 0.4)) : 0
  const docO = b === 2 ? A.p('documentation2', 0.3) * (1 - A.p('loopback2', 0.3)) : 0
  const pubO = b === 2 ? A.p('public2', 0.3) * (1 - A.p('loopback2', 0.3)) : 0
  const sameO = b === 2 ? A.p('same2', 0.3) * (1 - A.p('oneline2', 0.3)) : 0
  const oneO = b === 2 ? A.p('oneline2', 0.3, 0.15) * (1 - A.p('twenty2', 0.3)) : 0
  const autoO = b === 2 ? A.p('twenty2', 0.3) : b === 3 ? 1 : b === 4 ? 1 - A.p('learned4', 0.3) : 0
  const brkO = b === 2 ? A.p('twenty2', 0.4) : b === 3 ? 1 - A.p('types3', 0.3) : 0
  const pencilO = b === 3 ? A.p('types3', 0.3) * (1 - A.p('five3', 0.3)) : 0
  const lab5O = b === 3 ? A.p('five3', 0.3) : b > 3 ? (P ? 1 - A.p('learned4', 0.3) : 1) : 0
  const cloudO = b === 3 ? A.p('provider3', 0.3) : b > 3 ? 1 : 0
  const cloudPop = pulseOf(A, 'provider3', 0.6)
  // b4 learned-route code chips
  const chipsO = b === 4 ? A.p('learned4', 0.4, 0.2) : b === 5 ? 1 - A.p('#5', 0.4) : 0
  const codeTxt = [['O = OSPF', 'o4'], ['D = EIGRP', 'd4'], ['B = BGP', 'b4']]
  const hookO = b === 4 ? A.p('dual4', 0.3) : b === 5 ? 1 - A.p('#5', 0.3) : 0
  const noneK = A.p('none4', 0.3)
  const carefulK = b === 4 ? A.p('careful4', 0.3) * (1 - A.p('dual4', 0.3)) : 0
  const distO = b === 4 ? A.p('distance4', 0.3) * (1 - A.p('dual4', 0.3)) : 0
  const chipAt = i => (P ? [40, 452 + i * 48] : [50 + i * 180, 456])
  // b5 icons
  const icons = [{ o: A.p('connected5', 0.4), hi: pulseOf(A, 'connected5', 1.0) }, { o: A.p('typing5', 0.4), hi: pulseOf(A, 'typing5', 1.0) }, { o: A.p('protocol5', 0.4), hi: pulseOf(A, 'protocol5', 1.0) }]
  const r8 = RG.span(7, 'line')
  const r8End = r8 ? r8.x1 : tx + 300
  const rowY = i => RG.base(i)
  return (
    <g data-obj="route-sources">
      <g opacity={cardDim}>
        {exactK > 0.001 && <rect x={RG.x - 6} y={RG.y - 6} width={RG.w + 12} height={RG.h + 12} rx="16" fill={WARN} opacity={0.22 * exactK} />}
        <RouteTable {...card} title={P && gwTitle > 0.5 ? null : card.title} titleP={titleP} titleO={P ? 1 - gwTitle : 1} gw={card.gw != null ? typ(card.gw, gwTyped) : undefined} />
        {gwTitle > 0.001 && <Mono x={RG.tx} y={RG.titleY} text={gwShort} o={gwTitle} />}
        {!(P && gwTitle > 0.5) && <Txt x={RG.tx + boldW('R1# show ip route', 19) + 10} y={RG.titleY} s={19} w={600} anchor="start" fill={SEC} o={A.p('source0', 0.3, 0.8) * (1 - gwTitle)}>(simplified)</Txt>}
        <g opacity={1}>
          <Glow x0={iconAt[0] - 22} y0={iconAt[1] - 22} x1={iconAt[0] + 22} y1={iconAt[1] + 22} k={iconHi} rx={22} />
          <Dev type="router" x={iconAt[0]} y={iconAt[1]} s={0.5} />
        </g>
        {colK > 0.001 && <g opacity={colK}><Glow x0={tx - 8} y0={rowY(0) - 26} x1={tx + 2 * cw + 8} y1={rowY(7) + 12} k={colPulse} /><DashBox x0={tx - 6} y0={rowY(0) - 24} x1={tx + 2 * cw + 6} y1={rowY(7) + 10} /></g>}
        {[2, 3, 4, 5].map(i => { const sp = RG.span(i, 'prefix'), sl = RG.span(i, 'len'); return sp && sl && <Glow key={i} x0={sp.x0 - 4} y0={sp.y - 19} x1={sl.x1 + 4} y1={sp.y + 6} k={addrK} /> })}
        {/* G0/0 · up/up */}
        {upO > 0.001 && (P ? <TagPill x={40} y={456} text="G0/0 · up/up" o={upO} /> : <TagPill x={860} y={104} text="G0/0 · up/up" anchor="end" o={upO} />)}
        {itselfO > 0.001 && (P ? <TagPill x={40} y={500} text="by itself" o={itselfO} /> : <Txt x={tx} y={140} s={19} w={800} anchor="start" o={itselfO}>↓ by itself</Txt>)}
        {/* row 7 tags */}
        {sameO > 0.001 && (P ? <TagPill x={40} y={456} text="network = address" o={sameO} /> : <TagPill x={700} y={rowY(6) - 7} text="network = address" o={sameO} />)}
        {oneO > 0.001 && (P ? <TagPill x={40} y={456} text="1 line" o={oneO} /> : <TagPill x={700} y={rowY(6) - 7} text="1 line" o={oneO} />)}
        {/* automatic bracket */}
        {brkO > 0.001 && (() => {
          const bx = P ? 326 : 52, y0 = rowY(0) - 20, y1 = rowY(6) + 6
          return (
            <g opacity={brkO}>
              <path d={P ? `M ${bx - 8} ${y0} L ${bx} ${y0} L ${bx} ${y1} L ${bx - 8} ${y1}` : `M ${bx + 8} ${y0} L ${bx} ${y0} L ${bx} ${y1} L ${bx + 8} ${y1}`} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
            </g>
          )
        })()}
        {autoO > 0.001 && (P ? <Txt x={506} y={270} s={19} w={800} anchor="end" o={autoO}>auto · Lab 20</Txt> : <TagPill x={64} y={456} text="automatic · Lab 20" o={autoO} />)}
        {/* static row extras */}
        {pencilO > 0.001 && <StoryGlyph kind="pencil" x={P ? 488 : r8End + 40} y={rowY(7) - 8} s={0.9} o={pencilO} />}
        {lab5O > 0.001 && <TagPill x={P ? 506 : r8End + 20} y={P ? 434 : rowY(7) - 7} text="Lab 5" anchor={P ? 'end' : 'start'} o={lab5O} />}
        {cloudO > 0.001 && <g opacity={cloudO} transform={`translate(${P ? 482 : r8End + 130} ${P ? 360 : rowY(7) - 8}) scale(${1 + 0.15 * cloudPop})`}><Dev type="cloud" x={0} y={0} s={0.4} /></g>}
      </g>
      <TwoFiles P={P} t={t} reduced={A.reduced} leftO={leftO} rightO={rightO} neqO={neqO} neqK={neqPulse} ispHi={pulseOf(A, 'internet0', 1.0)} />
      {/* legend lane: the two files */}
      {fileO > 0.001 && <g opacity={fileO}><Glow x0={(P ? 40 : 64) - 6} y0={(P ? 456 : 466) - 22} x1={(P ? 40 : 64) + boldW('R1 · clinic file', 19) + 30} y1={(P ? 456 : 466) + 22} k={filePulse} rx={20} /><TagPill x={P ? 40 : 64} y={P ? 456 : 466} text="R1 · clinic file" p={fileP} /></g>}
      {sepO > 0.001 && (
        <g opacity={sepO}>
          <g transform={`translate(${P ? 52 : 310} ${P ? 497 : 473}) scale(${1 + 0.25 * neqPulse})`}><Txt x={0} y={0} s={26} w={900} fill={WARN}>≠</Txt></g>
          <TagPill x={P ? 40 : 330} y={P ? 532 : 466} text="HQ · North · South · three-clinic file" p={sepP} />
        </g>
      )}
      {/* documentation ranges */}
      {docO > 0.001 && (P
        ? <g opacity={docO}><Txt x={40} y={456} s={19} w={800} anchor="start">{typ('203.0.113.x · 192.0.2.x', typeP(A, 'documentation2', 'x'.repeat(24)))}</Txt><Txt x={40} y={482} s={19} w={800} anchor="start">{typ('documentation ranges (1.7)', typeP(A, 'documentation2', 'x'.repeat(26), 0.4))}</Txt></g>
        : <Txt x={64} y={456} s={20} w={800} anchor="start" o={docO}>{typ('203.0.113.x · 192.0.2.x: documentation ranges (1.7)', typeP(A, 'documentation2', 'x'.repeat(50)))}</Txt>)}
      {pubO > 0.001 && <Txt x={P ? 40 : 64} y={P ? 508 : 486} s={P ? 19 : 20} w={700} anchor="start" o={pubO}>{typ('stand-ins for public addresses', typeP(A, 'public2', 'x'.repeat(30)))}</Txt>}
      {/* learned-route code chips */}
      {chipsO > 0.001 && codeTxt.map(([txt, k], i) => {
        const [cx, cy] = chipAt(i)
        const on = A.p(k, 0.3)
        const wC = Math.round(boldW('D = EIGRP', 19)) + 24
        return (
          <g key={i} opacity={chipsO}>
            {on < 0.999 && <rect x={cx} y={cy - 16} width={wC} height={32} rx="16" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" opacity={1 - on} />}
            <TagPill x={cx} y={cy} w={wC} text={txt} o={on} dashed={noneK > 0.5} c={i === 1 && carefulK > 0.001 ? WARN : undefined} glow={i === 1 ? carefulK * 0.6 : 0} />
          </g>
        )
      })}
      {chipsO > 0.001 && noneK > 0.001 && <TagPill x={P ? 506 : 600} y={P ? 500 : 456} text="not on R1" anchor={P ? 'end' : 'start'} o={noneK * chipsO} fill="transparent" c={SEC} />}
      {hookO > 0.001 && <TagPill x={P ? 178 : 230 + (Math.round(boldW('D = EIGRP', 19)) + 24) / 2} y={P ? 500 : 498} text="hook: DUAL" anchor={P ? 'start' : 'middle'} fill="transparent" c={SEC} o={hookO * chipsO} />}
      {distO > 0.001 && <TagPill x={P ? 178 : 230 + (Math.round(boldW('D = EIGRP', 19)) + 24) / 2} y={P ? 500 : 498} text="D ≠ distance" anchor={P ? 'start' : 'middle'} warn={1} o={distO * chipsO} />}
      <SourceIcons P={P} t={A.reduced ? 0 : t} items={b === 5 ? icons : []} />
    </g>
  )
}

// ====================================================================================================================
// 7 · route-line — Reading one line (route-line)
// ====================================================================================================================
const RL_FIELDS = [
  { k: 'o', text: 'O', label: 'from OSPF', side: 'above' },
  { k: 's1', text: ' ' },
  { k: 'dst', text: '10.2.0.0/24', label: 'destination network', sub: "South's LAN", side: 'below' },
  { k: 's2', text: ' [' },
  { k: 'ad', text: '110', label: 'administrative distance', sub: 'trust in the source', side: 'above' },
  { k: 's3', text: '/' },
  { k: 'met', text: '2', label: 'metric', sub: 'OSPF cost of this path', side: 'below' },
  { k: 's4', text: '] ' },
  { k: 'via', text: 'via 172.16.2.2,', label: 'next hop', sub: "South's end of the link", side: 'below' },
  { k: 's5', text: ' ' },
  { k: 'age', text: '00:04:11,', label: 'age', sub: 'learned 4 min 11 s ago', side: 'below' },
  { k: 's6', text: ' ' },
  { k: 'if', text: 'GigabitEthernet0/1', label: 'exit interface', sub: "HQ's port to South", side: 'above' },
]
const RL_IDX = Object.fromEntries(RL_FIELDS.map((f, i) => [f.k, i]))
function RouteLineScene({ A, P }) {
  const b = A.b, t = A.t
  const typeLine = b === 0 ? A.p('line0', 1.0, 0, x => x) : 1
  const linePulse = pulseOf(A, 'prints0', 0.9)
  const boxOrder = ['o', 'dst', 'ad', 'via', 'age', 'if']
  const boxK = k => { const i = boxOrder.indexOf(k === 'met' ? 'ad' : k); return i < 0 ? 0 : A.p('six0', 0.25, i * 0.15) }
  const shimmer = k => pulseOf(A, 'dense0', 0.5, (RL_IDX[k] / RL_FIELDS.length) * 0.4)
  const labelOn = { o: 'o1', dst: 'destination1', ad: 'things2', met: 'things2', via: 'via5', age: 'minutes6', if: 'gigabitethernet6' }
  const fillOn = { o: 'o1', dst: 'destination1', ad: 'brackets2', met: 'brackets2', via: 'via5', age: 'minutes6', if: 'gigabitethernet6' }
  const sixGlow = k => pulseOf(A, 'six6', 0.8, boxOrder.indexOf(k === 'met' ? 'ad' : k) * 0.15 + (k === 'met' ? 0.07 : 0))
  // subs: transient
  const subO = {
    dst: b === 1 ? A.p('lan1', 0.3) : b === 2 ? 1 - A.p('brackets2', 0.3) : 0,
    ad: b === 3 ? A.p('trusts3', 0.3) * (1 - A.p('metric3', 0.3)) : P && b === 4 ? A.p('prefix4', 0.3) : P && b > 4 ? 1 - A.p('#5', 0.3) : 0,
    met: b === 3 ? A.p('cost3', 0.3) : b === 4 ? (P ? A.p('protocol4', 0.3) : 1 - A.p('ranks4', 0.3)) : 0,
    via: b === 5 ? A.p('link5', 0.3) : b === 6 ? 1 - A.p('minutes6', 0.3) : 0,
    age: b === 6 ? A.p('learned6', 0.3) * (1 - A.p('gigabitethernet6', 0.3)) : 0,
    if: b === 6 ? A.p('toward6', 0.3) * (1 - A.p('six6', 0.3)) : 0,
  }
  const subText = { ad: P && b >= 4 ? 'ranks route sources' : undefined, met: P && b >= 4 ? 'ranks paths in OSPF' : undefined }
  const labelGlow = k => (k === 'ad' ? pulseOf(A, 'source3', 1.0) + pulseOf(A, 'ranks4', 0.9) : 0) + (k === 'met' ? pulseOf(A, 'path3', 1.0) + pulseOf(A, 'metric4', 0.9) : 0) + sixGlow(k)
  const rowsO = P && b === 6 ? 1 - A.p('sentence6', 0.3) : P && b > 6 ? 0 : 1
  const fields = RL_FIELDS.map(f => {
    const F = { ...f }
    if (f.label == null) return F
    F.box = boxK(f.k)
    F.hi = shimmer(f.k) + pulseOf(A, fillOn[f.k], 1.4) + (f.k === 'dst' ? pulseOf(A, 'about1', 0.9) : 0) + (f.k === 'ad' ? pulseOf(A, 'ten2', 0.9) + pulseOf(A, 'split3', 0.8) : 0) + (f.k === 'met' ? pulseOf(A, 'slash2', 0.9) + pulseOf(A, 'split3', 0.8) : 0)
    F.lo = A.p(labelOn[f.k], 0.3) * rowsO
    if (P) { F.box *= rowsO; if (F.lo <= 0.001) F.hi = 0 }
    if ((f.k === 'ad' || f.k === 'met') && !A.on(f.k === 'ad' ? 'administrative3' : 'metric3')) F.label = '?'
    F.so = (subO[f.k] || 0) * rowsO
    if (subText[f.k]) F.sub = subText[f.k]
    if (P && f.k === 'ad') { F.qual = 'same prefix'; F.qo = A.p('prefix4', 0.3, 0.3) * rowsO }
    if (P && f.k === 'met') { F.qual = 'one protocol'; F.qo = A.p('protocol4', 0.3, 0.3) * rowsO }
    if (P && f.k === 'via') F.ptext = '172.16.2.2'
    if (P && f.k === 'age') F.ptext = '00:04:11'
    return F
  })
  const G = routeLineGeo(P, fields)
  const posOf = k => G.pos[RL_IDX[k]]
  // the "/24" of the destination (b0 «twenty-four» glow, b1 «twenty-four» ring)
  const dst = posOf('dst')
  const l24 = { x0: dst.x0 + 8 * G.cw - 2, x1: dst.x0 + 11 * G.cw + 2, y: dst.y }
  const glow24 = pulseOf(A, 'twentyfour0', 1.2)
  const ring24 = b === 1 ? A.p('twentyfour1', 0.3) * (1 - A.p('about1', 0.3, 0.6)) : 0
  // label glows (scene-level, behind the labels)
  const labelBox = k => {
    const q = posOf(k), f = RL_FIELDS[RL_IDX[k]]
    if (P) { const ry = G.rows[RL_IDX[k]]; return [252, ry - 22, Math.min(506, 252 + boldW(f.label, 19) + 16), ry + 8] }
    const lw = boldW(f.label, 19)
    let cx = (q.bx0 + q.bx1) / 2
    if (cx - lw / 2 < 40) cx = 40 + lw / 2
    const ly = f.side === 'above' ? q.y - 42 : q.y + 46
    return [cx - lw / 2 - 8, ly - 21, cx + lw / 2 + 8, ly + 7]
  }
  // the split (b3 «split»): a thin divider drops between 110 and 2
  // cursor sweep (b0 «left»)
  const sweep = b === 0 ? A.p('left0', 1.2, 0, x => x) * (A.p('left0', 0.3) - A.p('left0', 0.3, 1.2)) : 0
  const sweepX = mix(G.X, G.X + 66 * G.cw, b === 0 ? A.p('left0', 1.2, 0, x => x) : 0)
  // ---- mini map (desktop)
  const hqHi = pulseOf(A, 'hqs0', 1.0)
  const southHi = pulseOf(A, 'net0', 1.0) + pulseOf(A, 'lan1', 1.0)
  const lanO = A.p('lan1', 0.4)
  const dot2 = b === 5 ? A.p('hop5', 0.3) : b > 5 ? 1 : 0
  const g01 = b === 6 ? A.p('toward6', 0.3) : b > 6 ? 1 : 0
  const pk = b === 5 ? A.p('packet5', 0.8, 0, x => x) : 0
  const pkO = b === 5 ? 1 - A.p('link5', 0.3, 0.6) : 0
  // ---- top lane
  const tHq = P && b === 0 ? A.p('hqs0', 0.3) * (1 - A.p('thirtytwo0', 0.3)) : 0
  const tHqText = A.on('net0') ? "HQ → South's network" : 'HQ'
  const t32 = b === 0 ? A.p('thirtytwo0', 0.3, 0.1) * (1 - A.p('thirtytwo0', 0.3, 2.5)) : 0
  const tTurn = b === 2 ? A.p('question2', 0.3) : b === 3 ? 1 : b === 4 ? 1 - A.p(P ? 'lower4' : 'order4', 0.3) : 0
  const tLower = P && b === 4 ? A.p('lower4', 0.3, 0.15) * (1 - A.p('order4', 0.3)) : 0
  const tOrder = b === 4 ? A.p('order4', 0.3, 0.15) : b === 5 ? 1 : b === 6 ? 1 - A.p('ticket6', 0.3) : 0
  const orderText = `1 prefix → 2 AD → 3 metric${A.on('first4') ? ' · next class' : ''}`
  const tTicket = b === 6 ? A.p('ticket6', 0.3, 0.15) : b > 6 ? 1 : 0
  // ---- rules card / sentence card (desktop) and phone sentence
  const rulesO = !P ? (b === 4 ? A.p('prefix4', 0.3) : b === 5 ? 1 : b === 6 ? 1 - A.p('sentence6', 0.3) : 0) : 0
  const rules = [['AD: ranks sources · same prefix', 'prefix4'], ['metric: ranks paths · one protocol', 'protocol4'], ['lower wins in both', 'lower4']]
  const sentO = b === 6 ? A.p('sentence6', 0.3, 0.2) : b > 6 ? 1 : 0
  const sentLines = P ? ["OSPF says: for South's LAN,", 'hand packets to 172.16.2.2,', 'out G0/1. Trust 110, cost 2.'] : ["OSPF says: for South's LAN, hand packets to", '172.16.2.2, out G0/1. Trust 110, cost 2.']
  const sentP = b === 6 ? A.p('sentence6', 1.2, 0.2, x => x) : 1
  return (
    <g data-obj="route-line">
      {linePulse > 0.001 && <Glow x0={G.X - 8} y0={(P ? 96 : 200) - 26} x1={P ? 500 : G.X + 66 * G.cw + 8} y1={(P ? 148 : 200) + 10} k={linePulse * 0.7} />}
      {fields.map((f, i) => { const k = f.label != null ? labelGlow(f.k) : 0; if (k <= 0.001 || !(f.lo > 0.001)) return null; const [x0, y0, x1, y1] = labelBox(f.k); return <Glow key={`lg${i}`} x0={x0} y0={y0} x1={x1} y1={y1} k={k} /> })}
      {glow24 > 0.001 && <Glow x0={l24.x0} y0={l24.y - (P ? 19 : 21)} x1={l24.x1} y1={l24.y + 6} k={glow24} />}
      <RouteLine P={P} fields={fields} typeP={typeLine} />
      {ring24 > 0.001 && <rect x={l24.x0} y={l24.y - (P ? 18 : 20)} width={l24.x1 - l24.x0} height={P ? 23 : 26} rx="5" fill="none" stroke={PRI} strokeWidth="2.2" opacity={ring24} />}
      {sweep > 0.001 && <line x1={G.X} y1={(P ? 148 : 200) + 12} x2={sweepX} y2={(P ? 148 : 200) + 12} stroke={PRI} strokeWidth="3" opacity={sweep} strokeLinecap="round" />}
      {!P && (
        <ClinicRouters P={P} t={t} reduced={A.reduced} layout="mini"
          routers={{ HQ: { hi: hqHi }, South: { hi: southHi } }}
          lans={lanO > 0.001 ? { South: { text: '10.2.0.0/24', o: lanO } } : {}}
          links={{ 'HQ-South': { addr: { b: '.2', o: dot2, hiB: pulseOf(A, 'hop5', 1.0) } } }}
          pkts={[{ via: ['HQ', 'South'], p: pk, o: pkO }]}>
          {g01 > 0.001 && <g opacity={g01}><Glow x0={784} y0={350} x1={842} y1={378} k={pulseOf(A, 'toward6', 1.0)} /><Lt x={790} y={371} s={19} w={700} anchor="start">G0/1</Lt></g>}
        </ClinicRouters>
      )}
      {/* rules card → sentence card (desktop) */}
      {rulesO > 0.001 && (
        <g opacity={rulesO} data-obj="rules card">
          <rect x={40} y={330} width={500} height={90} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          {rules.map(([txt, k], i) => <Txt key={i} x={60} y={358 + i * 26} s={19} w={800} anchor="start">{typ(txt, typeP(A, k, txt))}</Txt>)}
        </g>
      )}
      {sentO > 0.001 && (P
        ? <g opacity={sentO} data-obj="sentence">{sentLines.map((l, i) => <Txt key={i} x={40} y={240 + i * 34} s={20} w={800} anchor="start">{typ(l, clamp(sentP * 3 - i))}</Txt>)}</g>
        : <g opacity={sentO} data-obj="sentence card">
          <rect x={40} y={330} width={500} height={90} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
          {sentLines.map((l, i) => <Txt key={i} x={60} y={366 + i * 30} s={19} w={800} anchor="start">{typ(l, clamp(sentP * 2 - i))}</Txt>)}
        </g>)}
      {/* top lane */}
      <TopChip P={P} text={tHqText} o={tHq} />
      <TopChip P={P} text="lab: 10.2.0.1/32 → cost scene" o={t32} warn={1} />
      <TopChip P={P} text="guess first" o={tTurn} glow={pulseOf(A, 'guess2', 1.0)} />
      <TopChip P={P} text="lower wins · both" o={tLower} />
      <TopChip P={P} text={orderText} p={typeP(A, 'order4', '1 prefix → 2 AD → 3 metric')} o={tOrder} glow={pulseOf(A, 'specific4', 1.0)} />
      <TopChip P={P} text="first step on any routing ticket" p={typeP(A, 'ticket6', 'first step on any routing ticket', 0.15)} o={tTicket} />
    </g>
  )
}

// ====================================================================================================================
// 8 · static — Static and default routes (static-routes)
// ====================================================================================================================
// ListCard({ box: [x0, y0, x1, y1], title, warn, rows: [{ text, p, o, hi, sub, subO }], first, pitch, s }): a numbered list
// card ("1 · predictable"); empty dashed slots until a row types; warn = an amber outline (the weaknesses).
function ListCard({ box, title, titleP = 1, warn, rows = [], first, pitch = 40, s = 20, o = 1, slotsO = 1 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = box
  const fy = first ?? y0 + 72
  return (
    <g opacity={o} data-obj="list card">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill="var(--surface)" stroke={warn ? WARN : SEC} strokeWidth={warn ? 2.6 : 2} />
      <Txt x={x0 + 20} y={y0 + 32} s={20} w={900} anchor="start">{typ(title, titleP)}</Txt>
      {rows.map((r, i) => {
        const y = fy + i * pitch
        const rp = dflt(r.p, 0)
        return (
          <g key={i} opacity={dflt(r.o)}>
            {rp < 0.999 && slotsO > 0.001 && <rect x={x0 + 16} y={y - 22} width={x1 - x0 - 32} height={30} rx="7" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" opacity={slotsO * (1 - clamp(rp * 4))} />}
            <Glow x0={x0 + 12} y0={y - 24} x1={x1 - 12} y1={y + 8} k={dflt(r.hi, 0)} />
            {rp > 0.001 && <Txt x={x0 + 24} y={y} s={s} w={900} anchor="start">{`${i + 1} ·`}</Txt>}
            {rp > 0.001 && <Txt x={x0 + 24 + boldW(`${i + 1} ·`, s) + 8} y={y} s={s} w={700} anchor="start">{typ(r.text, rp)}</Txt>}
          </g>
        )
      })}
    </g>
  )
}
const STATIC_LANS = { HQ: { text: '10.0.0.0/24' }, North: { text: '10.1.0.0/22' }, South: { text: '10.2.0.0/24' } }
function StaticRoutes({ A, P }) {
  const b = A.b, t = A.t
  const G = routerGeo(P, 'left')
  // ---- stage: clinics map (b0–b2), R1Edge (b3 «default» → b4 «three-clinic»), clinics map again
  const toEdge = b < 3 ? 0 : b === 3 ? A.p('default3', 0.5) : b === 4 ? 1 - A.p('threeclinic4', 0.5) : 0
  const mapO = b < 3 ? 1 : b === 3 ? 1 - A.p('default3', 0.4) : b === 4 ? A.p('threeclinic4', 0.5, 0.3) : 1
  const edgeO = b === 3 ? A.p('default3', 0.5, 0.3) : b === 4 ? 1 - A.p('threeclinic4', 0.4) : 0
  // ---- the command card (b0 «South» → b5 «strengths»)
  const r1 = b >= 3 && toEdge > 0.5
  const cardO = b === 0 ? A.p('south0', 0.3) : b <= 4 ? 1 : b === 5 ? 1 - A.p('strengths5', 0.4) : 0
  const glide = !P ? (b === 3 ? A.p('default3', 0.8, 0.2) : b === 4 ? 1 : b === 5 ? 1 : 0) : 0
  const cY = mix(90, 290, glide), cH = mix(160, 76, glide)
  const ln1Y = P ? 424 : mix(124, 318, glide), ln2Y = P ? 452 : mix(200, 350, glide)
  const hqLines = ['ip route 10.2.0.0', '255.255.255.0 172.16.2.2']
  const r1Lines = ['ip route 0.0.0.0 0.0.0.0', '203.0.113.2']
  const retype = b === 3 ? A.p('default3', 0.8, 0.4, x => x) : b > 3 ? 1 : 0
  // b4 «three-clinic»: the card and the table swap to North's default route (Lab 18's command on North)
  const northP = b === 4 ? A.p('threeclinic4', 0.6, 0, x => x) : b > 4 ? 1 : 0
  const northLines = ['ip route 0.0.0.0 0.0.0.0', '172.16.1.1']
  const lines = northP > 0.001
    ? northLines.map((txt, i) => ({ text: txt, y: i ? ln2Y : ln1Y, typed: clamp(northP * 2 - i) }))
    : (retype > 0.001 ? r1Lines : hqLines).map((txt, i) => ({ text: txt, y: i ? ln2Y : ln1Y, typed: retype > 0.001 ? clamp(retype * 2 - i) : clamp(A.p('south0', 0.9, 0.1, x => x) * 2 - i) }))
  const brO = b === 1 ? 1 : b === 2 ? 1 - A.p('table2', 0.3) : 0
  const brP = A.p('three1', 0.6)
  const brackets = P ? [] : [
    { line: 0, sub: '10.2.0.0', label: 'destination', p: brP, lo: A.p('destination1', 0.3), o: brO },
    { line: 1, sub: '255.255.255.0', label: A.on('zero1') ? 'mask = /24' : 'mask', p: brP, lo: A.p('mask1', 0.3), o: brO },
    { line: 1, sub: '172.16.2.2', label: 'next hop', p: brP, lo: A.p('where1', 0.3), o: brO },
  ]
  const lab18O = b === 0 ? A.p('eighteen0', 0.3) : b <= 2 ? 1 : b === 3 ? 1 - A.p('default3', 0.3) : 0
  const pileO = b === 0 ? A.p('plenty0', 0.2) * (1 - A.p('plenty0', 0.3, 0.6)) : 0
  // phone part rows (b1)
  const pRows = [['10.2.0.0 → destination', 'destination1'], ['255.255.255.0 → mask', 'mask1'], ['172.16.2.2 → next hop', 'where1']]
  const pRowsO = P ? brO : 0
  const altO = b === 1 ? A.p('interface1', 0.3) : b === 2 ? 1 - A.p('table2', 0.3) : 0
  const altText = P ? 'or: exit interface G0/1' : 'or an exit interface: GigabitEthernet0/1'
  // ---- the route row
  const rowO = b < 2 ? 0 : b === 2 ? A.p('table2', 0.3, 0.2) : b <= 4 ? 1 : b === 5 ? 1 - A.p('strengths5', 0.4) : 0
  const rowRe = b === 3 ? A.p('default3', 0.6, 0.4) : b > 3 ? 1 : 0
  const ringR = []
  if (b === 2 && A.on('twentyfour2')) ringR.push('len')
  if (b === 2 && A.on('one2')) ringR.push('ad')
  if (b === 2 && A.on('zero2')) ringR.push('metric')
  const hqRow = { code: 'S', prefix: '10.2.0.0/24', ad: 1, metric: 0, via: '172.16.2.2', p: typeP(A, 'table2', 'S 10.2.0.0/24 [1/0] via 172.16.2.2', 0.2), ring: ringR, o: 1 - rowRe }
  const r1Row = { code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, via: '203.0.113.2', at: 0, o: rowRe * (northP > 0.001 ? 0 : 1), hi: pulseOf(A, 'line4', 1.0) }
  const nRow = { code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, via: '172.16.1.1', at: 0, p: northP, o: northP > 0.001 ? 1 : 0, hi: pulseOf(A, 'north4', 1.0) }
  const tblY = P ? 474 : mix(258, 368, glide)
  const tbl = P
    ? { P, form: 'line', x: 24, y: 476, w: 492, h: 40, rowsY: 503, rows: [hqRow, r1Row, nRow] }
    : { P, form: 'line', x: 480, y: tblY, w: 440, h: 70, title: northP > 0.001 ? "North's table" : rowRe > 0.5 ? "R1's table" : "HQ's table", titleP: northP > 0.001 ? northP : rowRe > 0.5 ? A.p('default3', 0.6, 0.6) : 1, titleY: tblY + 24, rowsY: tblY + 54, rows: [hqRow, r1Row, nRow] }
  const TG = routeTableGeo(tbl)
  const adSp = TG.span(0, 'ad'), mSp = TG.span(0, 'metric')
  const ad1O = b === 2 ? A.p('one2', 0.3) : 0
  const m0O = b === 2 ? A.p('zero2', 0.3) : 0
  const spText = A.on('trusts2') ? 'same prefix → trusted over any protocol' : 'same prefix →'
  const spO = b === 2 ? A.p('prefix2', 0.3) : b === 3 ? 1 - A.p('default3', 0.3) : 0
  // ---- top lane
  const sChip = b === 0 ? A.p('type0', 0.3) : b === 1 ? 1 : b === 2 ? (P ? 1 - A.p('prefix2', 0.3) : 1) : b === 3 ? 1 - A.p('default3', 0.3) : 0
  const pencil0 = b === 0 ? A.p('hand0', 0.3) : sChip
  // ---- b3 extras
  const dests = ['198.51.100.10', '198.51.100.25', '198.51.100.40', '?', '?']
  const EG = r1EdgeGeo(P)
  const leastO = b === 3 ? A.p('least3', 0.3) * (P ? 1 - A.p('nothing3', 0.3) : 1) : b === 4 && !P ? 1 - A.p('threeclinic4', 0.3) : 0
  const decO = b === 3 ? A.p('nothing3', 0.3, P ? 0.15 : 0) : b === 4 ? 1 - A.p('threeclinic4', 0.3) : 0
  const decText = 'more specific match? → no → default'
  const pk4 = b === 4 ? A.p('internet4', 1.2, 0, x => x) : 0
  const pk4O = b === 4 ? (1 - A.p('internet4', 0.3, 1.15)) * (1 - A.p('threeclinic4', 0.3)) : 0
  const ok4 = b === 4 ? A.p('internet4', 0.3, 1.2) * (1 - A.p('threeclinic4', 0.3)) : 0
  // ---- b4 three-clinic tag, S* → HQ tags, arrows
  const tcO = b === 4 ? A.p('threeclinic4', 0.3, 0.3) : b === 5 ? 1 - A.p('strengths5', 0.3) : 0
  const sStarO = b === 4 ? A.p('eighteen4', 0.3) : b === 5 ? 1 - A.p('strengths5', 0.3) : 0
  const arrK = pulseOf(A, 'hq4', 1.2)
  // ---- list cards
  const listBox = P ? [24, 404, 516, 640] : [480, 110, 920, 300]
  const lFirst = P ? 490 : 172
  const lPitch = P ? 40 : 40
  const strO = b === 5 ? A.p('strengths5', 0.4, 0.3) : b === 6 ? 1 : b === 7 ? 1 - A.p('weaknesses7', 0.3) : 0
  const strRows = [
    { text: 'predictable', p: typeP(A, 'predictable5', 'predictable') },
    { text: 'light', p: typeP(A, 'light5', 'light') },
    { text: 'safe at the edge', p: typeP(A, 'safe6', 'safe at the edge') },
  ]
  const wkO = b === 7 ? A.p('weaknesses7', 0.4, 0.2) : b === 8 ? 1 - A.p('office8', 0.3) : 0
  const wkRows = [
    { text: A.on('path7') ? 'never adapts: no new path' : 'never adapts', p: A.on('path7') ? 1 : typeP(A, 'adapts7', 'never adapts') },
    { text: 'every new network, every router', p: typeP(A, 'network7', 'every new network, every router') },
    { text: 'a typo: a loop or a black hole', p: typeP(A, 'typo7', 'a typo: a loop or a black hole') },
  ]
  const vanishO = b === 7 ? A.p('vanish7', 0.3) * (1 - A.p('network7', 0.3)) : 0
  const fitO = b === 8 ? A.p('office8', 0.4, 0.2) : 0
  const fitRows = [
    { text: 'small office, one link', p: typeP(A, 'office8', 'small office, one link', 0.3) },
    { text: A.on('stub8') ? 'a branch, one way out = stub network' : 'a branch, one way out', p: A.on('stub8') ? 1 : typeP(A, 'branch8', 'a branch, one way out') },
    { text: 'a backup path', p: typeP(A, 'backup8', 'a backup path') },
    { text: 'an edge facing an untrusted network', p: typeP(A, 'untrusted8', 'an edge facing an untrusted network') },
  ]
  // ---- b5–b8 map events
  const pk5a = b === 5 ? A.p('exactly5', 0.8, 0, x => x) : 0
  const pk5b = b === 5 ? A.p('exactly5', 0.8, 0.9, x => x) : 0
  const helloO = b === 5 ? A.p('messages5', 0.3) * (1 - A.p('processor5', 0.3, 0.8)) : 0
  const gearO = b === 5 ? A.p('processor5', 0.3) : b === 6 ? 1 - A.p('safe6', 0.3) : 0
  const noRP = b === 6 ? A.p('listening6', 0.3) : b === 7 ? 1 - A.p('weaknesses7', 0.3) : 0
  const fake = b === 6 ? A.p('false6', 0.9, 0, x => x) : 0
  const fakeO = b === 6 ? A.p('false6', 0.2) * (1 - A.p('false6', 0.3, 1.3)) : 0
  const insetO = b === 6 ? A.p('internet6', 0.3) : b === 7 ? 1 - A.p('weaknesses7', 0.3) : 0
  const insetHi = pulseOf(A, 'default6', 1.2)
  const downFlash = b === 7 && A.on('down7') && !A.on('down7', 1.0)
  const pencils = [0, 1, 2].map(i => (b === 7 ? A.p('router7', 0.3, i * 0.2) * (1 - A.p('typo7', 0.3)) : 0))
  const loopO = b === 7 ? A.p('loop7', 0.3) * (1 - A.p('hole7', 0.3, 0.9)) : 0
  const holeO = b === 7 ? A.p('hole7', 0.3) : b === 8 ? 1 - A.p('#8', 0.3) : 0
  const holePk = b === 7 ? A.p('hole7', 0.6, 0.1, x => x) : 0
  const okK = b === 8 ? A.p('manageable8', 0.3) * (1 - A.p('fifty8', 0.3)) : 0
  const gridK = b === 8 ? A.p('fifty8', 0.25) * (1 - A.p('office8', 0.3)) : 0
  const branchO = b === 8 ? A.p('branch8', 0.4) : 0
  const branchHi = pulseOf(A, 'stub8', 1.0)
  // ---- routers
  const rt = id => ({
    hi: (id === 'HQ' ? 0 : 0) + ((id === 'North' || id === 'South') ? pulseOf(A, 'north4', 1.0) : 0) + pulseOf(A, 'manageable8', 1.0),
    sub: id === 'HQ' ? 'no routing protocol' : undefined,
    subO: id === 'HQ' ? noRP : 0,
  })
  const lans = { HQ: { text: '10.0.0.0/24', o: P && b === 8 ? 1 - A.p('branch8', 0.3) : 1 }, North: STATIC_LANS.North, South: { text: '10.2.0.0/24', hi: pulseOf(A, 'destination1', 1.2) } }
  const hsLink = { state: downFlash ? 'down' : 'up', addr: { b: '.2', o: b === 1 ? A.p('link1', 0.3) : b === 2 ? 1 - A.p('table2', 0.3) : 0, hiB: pulseOf(A, 'link1', 1.4) } }
  const hn = G.link('HQ', 'North'), hs = G.link('HQ', 'South'), ns = G.link('North', 'South')
  const tagAt = (L, k = 30) => [L.mid[0] + L.out[0] * k, L.mid[1] + L.out[1] * k + 7]
  const inward = (L, q, off = 14) => [mix(L.b[0], L.a[0], q) - L.out[0] * off, mix(L.b[1], L.a[1], q) - L.out[1] * off]
  const hqAt = G.at.HQ, soAt = G.at.South, noAt = G.at.North
  const fakeX = mix(hqAt[0] + (P ? 150 : 170), hqAt[0] + 26, fake < 0.6 ? fake / 0.6 : 1) + (fake > 0.6 ? (fake - 0.6) / 0.4 * 50 : 0)
  const fakeY = hqAt[1] + (P ? 74 : 46) - (fake > 0.6 && !P ? (fake - 0.6) / 0.4 * 30 : 0)
  const branchAt = P ? [60, 160] : [70, 230]
  const holeAt = P ? [500, 286] : [430, 400]
  return (
    <g data-obj="static-routes">
      {/* the clinics */}
      <g opacity={mapO}>
        <g opacity={1 - (P ? 0.92 : 0.65) * gridK}>
        <ClinicRouters P={P} t={t} reduced={A.reduced} layout="left"
          routers={{ HQ: rt('HQ'), North: rt('North'), South: rt('South') }}
          lans={lans}
          links={{ 'HQ-South': hsLink }}
          hellos={helloO > 0.001 ? { 'HQ-North': helloO } : undefined}
          pkts={[{ via: ['HQ', 'South'], p: pk5a, o: pk5a > 0.001 && pk5a < 0.999 ? 1 : 0 }, { via: ['HQ', 'South'], p: pk5b, o: pk5b > 0.001 && pk5b < 0.999 ? 1 : 0 }]}>
          {helloO > 0.001 && <XBadge x={hn.mid[0]} y={hn.mid[1]} s={0.7} tone="neutral" o={A.p('messages5', 0.3, 0.3) * helloO} />}
          {gearO > 0.001 && <g opacity={gearO}><StoryGlyph kind="gear" x={hqAt[0] + (P ? 34 : 40)} y={hqAt[1] + (P ? 34 : 40)} s={0.8} /><Lt x={hqAt[0] + (P ? 52 : 60)} y={hqAt[1] + (P ? 41 : 47)} s={19} w={700} anchor="start">idle</Lt></g>}
          {fakeO > 0.001 && <g opacity={fakeO}><TagPill x={fakeX} y={fakeY} text="fake route" anchor="start" />{fake > 0.6 && <XBadge x={hqAt[0] + 18} y={hqAt[1] + 20} s={0.7} tone="neutral" />}</g>}
          {sStarO > 0.001 && <g opacity={sStarO}>
            <Lt x={tagAt(hn)[0]} y={tagAt(hn)[1]} s={19} w={800} anchor="end">S* → HQ</Lt>
            <Lt x={tagAt(hs)[0]} y={tagAt(hs)[1]} s={19} w={800} anchor="start">S* → HQ</Lt>
          </g>}
          {arrK > 0.001 && <g opacity={arrK}><Arw a={inward(hn, 0.25)} b={inward(hn, 0.7)} c={SEC} /><Arw a={inward(hs, 0.25)} b={inward(hs, 0.7)} c={SEC} /></g>}
          {pencils.map((k, i) => { const at = [hqAt, noAt, soAt][i]; return k > 0.001 && <StoryGlyph key={i} kind="pencil" x={at[0] + (P ? 24 : 30)} y={at[1] - (P ? 24 : 28)} s={0.8} o={k} /> })}
          {loopO > 0.001 && (() => {
            const cx = ns.mid[0], cy = ns.mid[1] - (P ? 40 : 46), r = P ? 22 : 26
            const ang = (A.reduced ? 0 : t * 4) % (Math.PI * 2)
            return <g opacity={loopO}><circle cx={cx} cy={cy} r={r} fill="none" stroke={WARN} strokeWidth="3" strokeDasharray="10 6" /><circle cx={cx + r * Math.cos(ang)} cy={cy + r * Math.sin(ang)} r="5" fill={WARN} /></g>
          })()}
          {holeO > 0.001 && <g opacity={holeO}><circle cx={holeAt[0]} cy={holeAt[1]} r={P ? 14 : 16} fill="var(--background)" stroke={WARN} strokeWidth="2.5" />{holePk > 0.001 && holePk < 0.999 && <g transform={`translate(${mix(soAt[0], holeAt[0], holePk)} ${mix(soAt[1], holeAt[1], holePk)}) scale(${1 - 0.7 * holePk})`}><Pkt x={0} y={0} t="" w={26} s={0.8} c={WARN} /></g>}</g>}
          {okK > 0.001 && [hqAt, noAt, soAt].map((at, i) => <OkDisc key={i} x={at[0] + (P ? 22 : 26)} y={at[1] - (P ? 22 : 26)} o={okK} s={0.8} />)}
          {branchO > 0.001 && <g opacity={branchO}>
            <line x1={branchAt[0] + 16} y1={branchAt[1] - 11} x2={hqAt[0] - 20} y2={hqAt[1] + 12} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
            <Dev type="router" x={branchAt[0]} y={branchAt[1]} s={P ? 0.55 : 0.6} hi={branchHi} />
            <Lt x={P ? 24 : 40} y={branchAt[1] + (P ? 38 : 36)} s={19} w={800} anchor="start">branch</Lt>
          </g>}
        </ClinicRouters>
        </g>
        {gridK > 0.001 && <g opacity={gridK} data-obj="fifty">{Array.from({ length: 50 }, (_, i) => {
          const c = i % 10, r = Math.floor(i / 10)
          // desktop: the free band under the weaknesses card (x 500–896, y 340–484); phone: over the triangle, dimmed to 8%
          const x = (P ? 60 : 500) + c * (P ? 46 : 44), y = (P ? 96 : 340) + r * (P ? 50 : 36)
          const k = A.p('fifty8', 0.2, i * 0.02), tk = A.p('fifty8', 0.15, i * 0.02 + 0.12)
          return k > 0.001 && <g key={i} opacity={k}><Dev type="router" x={x} y={y} s={0.35} hi={0.6} />{tk > 0.001 && <path d={`M ${x + 9} ${y - 9} l 4 4 l 8 -9`} fill="none" stroke={WARN} strokeWidth="2.2" strokeLinecap="round" opacity={tk} />}</g>
        })}</g>}
        {tcO > 0.001 && (P ? null : <TagPill x={240} y={490} text="three-clinic file" anchor="middle" o={tcO} />)}
      </g>
      {/* R1's edge (b3–b4) */}
      {edgeO > 0.001 && (
        <g opacity={edgeO}>
          <R1Edge P={P} t={t} reduced={A.reduced} backupP={0} tag={{ o: 1, hi: pulseOf(A, 'r1b4', 1.0) }}
            segs={{ 'R1-ISP': { hi: pulseOf(A, 'internet4', 1.0) } }}
            pkts={[{ via: ['R1', 'ISP', 'cloud'], p: pk4, o: pk4 > 0.001 ? pk4O : 0 }]}>
            {b === 3 && dests.map((d, i) => {
              const k = A.p('every3', 1.8, i * 0.5, x => x)
              if (k <= 0.001 || k >= 0.999) return null
              const q = pointAlong([EG.at.R1, EG.at.ISP, EG.at.cloud], k)
              return <g key={i} opacity={Math.sin(Math.PI * k) * 1.4 > 1 ? 1 : Math.sin(Math.PI * k) * 1.4}><TagPill x={q[0]} y={q[1] - 22} text={d} anchor="middle" s={19} /></g>
            })}
            <OkDisc x={EG.at.cloud[0]} y={EG.at.cloud[1] - (P ? 36 : 40)} o={ok4} />
          </R1Edge>
        </g>
      )}
      {/* the command card */}
      {pileO > 0.001 && <g opacity={pileO * 0.5}>{['ip route 10.1.0.0 255.255.252.0', 'ip route 0.0.0.0 0.0.0.0', 'ip route 10.2.0.0 255.255.255.0'].map((l, i) => <Mono key={i} x={P ? 40 : 496} y={(P ? 424 : 124) + i * (P ? 28 : 30)} text={l} fill={SEC} />)}</g>}
      <CmdCard P={P} y={P ? 400 : cY} h={P ? 64 : cH} lines={lines} brackets={brackets} o={cardO} tag={P ? undefined : { text: 'Lab 18', o: lab18O, hi: pulseOf(A, 'eighteen0', 1.0) }} />
      {P && lab18O > 0.001 && <TagPill x={500} y={418} text="Lab 18" anchor="end" o={lab18O * cardO} glow={pulseOf(A, 'eighteen0', 1.0)} />}
      {pRowsO > 0.001 && pRows.map(([txt, k], i) => <Txt key={i} x={40} y={490 + i * 36} s={19} w={800} anchor="start" o={pRowsO * A.p(k, 0.3)}>{(i === 1 && A.on('zero1')) ? `${txt} = /24` : txt}</Txt>)}
      {P && pRowsO > 0.001 && <g opacity={pRowsO * (1 - A.p('destination1', 0.3))}>{[0, 1, 2].map(i => <rect key={i} x={30} y={490 + i * 36 - 22} width={480} height={30} rx="7" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" opacity={A.p('three1', 0.3) * (1 - A.p(pRows[i][1], 0.3))} />)}</g>}
      {altO > 0.001 && <g opacity={altO}><rect x={P ? 30 : 482} y={P ? 576 : 268} width={P ? 300 : 436} height={34} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" /><Txt x={P ? 42 : 494} y={P ? 599 : 291} s={19} w={700} anchor="start">{typ(altText, typeP(A, 'interface1', altText))}</Txt></g>}
      {/* the route row */}
      <g opacity={rowO}><RouteTable {...tbl} /></g>
      {ad1O > 0.001 && adSp && <Txt x={P ? 200 : (adSp.x0 + adSp.x1) / 2} y={P ? 538 : 348} s={19} w={800} anchor={P ? 'start' : 'middle'} o={ad1O}>{P ? '↑ AD 1' : '↑ AD 1'}</Txt>}
      {m0O > 0.001 && mSp && <Txt x={P ? 300 : (mSp.x0 + mSp.x1) / 2 + 30} y={P ? 538 : 348} s={19} w={800} anchor="start" o={m0O}>{P ? 'no metric → 0' : '↑ no metric → 0'}</Txt>}
      {spO > 0.001 && (P ? <TopChip P={P} text={spText} o={spO} /> : <TagPill x={480} y={386} text={spText} o={spO} />)}
      {/* b3 chips */}
      {leastO > 0.001 && (P ? <TopChip P={P} text="/0 = least specific" o={leastO} warn={1} /> : <TagPill x={40} y={448} text="/0 = least specific" warn={1} o={leastO} />)}
      {decO > 0.001 && (P ? <TopChip P={P} text={decText} p={typeP(A, 'nothing3', decText, 0.15)} o={decO} /> : <TagPill x={40} y={490} text={decText} p={typeP(A, 'nothing3', decText)} o={decO} />)}
      {P && tcO > 0.001 && <TopChip P={P} text="three-clinic file" o={tcO} />}
      {/* top lane: S = static */}
      {sChip > 0.001 && <g opacity={sChip}><TopChip P={P} text="S = static" /></g>}
      {pencil0 > 0.001 && sChip > 0.001 && <StoryGlyph kind="pencil" x={P ? 270 + boldW('S = static', 19) / 2 + 34 : 40 + boldW('S = static', 19) + 46} y={46} s={0.9} o={pencil0 * sChip} />}
      {/* list cards */}
      <ListCard box={listBox} title="Strengths" rows={strRows} first={lFirst} pitch={lPitch} o={strO} s={P ? 19 : 20} />
      {insetO > 0.001 && (P
        ? <g opacity={insetO}><Glow x0={34} y0={600} x1={250} y1={630} k={insetHi} /><Txt x={40} y={622} s={19} w={800} anchor="start">R1: S* only</Txt></g>
        : <g opacity={insetO} data-obj="r1 inset">
          <rect x={480} y={330} width={440} height={90} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <Dev type="router" x={530} y={375} s={0.6} />
          <Txt x={530} y={410} s={19} w={800}>R1</Txt>
          <Glow x0={584} y0={356} x1={760} y1={388} k={insetHi} />
          <Mono x={592} y={380} text="S* 0.0.0.0/0" />
          <Dev type="cloud" x={850} y={375} s={0.6} />
          <line x1={740} y1={375} x2={810} y2={375} stroke={SEC} strokeWidth="3" />
        </g>)}
      <ListCard box={listBox} title="Weaknesses" warn rows={wkRows} first={lFirst} pitch={P ? 40 : 56} o={wkO} s={P ? 19 : 20} />
      {vanishO > 0.001 && (P ? <TopChip P={P} text="it can vanish" o={vanishO} /> : <Txt x={540} y={lFirst + 26} s={19} w={700} anchor="start" o={vanishO}>it can vanish</Txt>)}
      <ListCard box={listBox} title="Static fits" rows={fitRows} first={lFirst} pitch={P ? 36 : 40} o={fitO} s={19} />
    </g>
  )
}

// ====================================================================================================================
// 9 · floating — A backup that floats (floating-static)
// ====================================================================================================================
function FloatingStatic({ A, P }) {
  const b = A.b, t = A.t
  const EG = r1EdgeGeo(P)
  const segLen = id => { const [p0, p1] = EG.seg(id); return Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) }
  const f1 = segLen('R1-modem') / (segLen('R1-modem') + segLen('modem-BackupISP') + segLen('BackupISP-cloud'))
  const backupP = b === 0 ? mix(0, f1, A.p('backup0', 0.7)) + (1 - f1) * A.p('provider0', 0.9) : 1
  // ---- the main line's state
  const flash0 = b === 0 && A.on('main0') && !A.on('main0', 1.2)
  const mainDown = (b === 4 && A.on('down4')) || (b === 5 && !A.on('back5'))
  const mainOk = b === 5 && A.on('back5')
  const mainState = flash0 || mainDown ? 'down' : mainOk ? 'ok' : 'up'
  // ---- R1Edge dims under the inset (b7–b9)
  // b7–b8 the R1 map goes fully under the other office's inset; it returns at 15% behind b9's pin
  const edgeDim = b < 7 ? 0 : b === 7 ? A.p('picture7', 0.4) : b === 8 ? 1 : 0.85
  // ---- top lane
  const bhText = `1.5 · the backhoe${A.on('fifteen1') ? ' · Lab 15' : ''}`
  const bhO = b === 0 ? A.p('backhoe0', 0.3) : b <= 2 ? 1 : b === 3 ? 1 - A.p('slash3', 0.3) : 0
  const spText = P ? (A.on('decides3') ? 'same prefix → AD decides' : 'same prefix: 0.0.0.0/0') : `same prefix: 0.0.0.0/0${A.on('decides3') ? ' → AD decides' : ''}`
  const spO = b === 3 ? A.p('slash3', 0.3, 0.15) * (P ? 1 - A.p('main3', 0.3, 1.0) : 1 - A.p('waits3', 0.3)) : 0
  const waitO = !P && b === 3 ? A.p('waits3', 0.3, 0.15) : !P && b === 4 ? 1 - A.p('floating4', 0.3) : 0
  const flO = b === 4 ? A.p('floating4', 0.3, 0.15) : b === 5 ? 1 - A.p('twentyseven5', 0.3) : 0
  const twistO = b === 6 ? A.p('twist6', 0.3) : b === 7 ? 1 - A.p('picture7', 0.3) : 0
  const slaO = b === 8 ? A.p('sla8', 0.3) : b > 8 ? 1 : 0
  // ---- day chip / no-route probe / keyboard
  const dayO = b === 0 ? A.p('day0', 0.3) * (1 - A.p('backup0', 0.3)) : 0
  const probe = b === 1 ? A.p('nothing1', 0.6) : 0
  const probeO = b === 1 ? A.p('nothing1', 0.2) * (1 - A.p('second1', 0.3)) : 0
  const bkHi = pulseOf(A, 'provider1', 1.2)
  const kbO = b === 5 ? A.p('typing5', 0.3) * (1 - A.p('back5', 0.3, 0.4)) : 0
  const pk5 = b === 5 ? A.p('traffic5', 1.4, 0, x => x) : 0
  const ok5 = b === 5 ? A.p('traffic5', 0.3, 1.4) * (1 - A.p('back5', 0.3)) : 0
  // ---- command card
  const rise = !P && b === 5 ? A.p('twentyseven5', 0.6) : !P && b > 5 ? 1 : 0
  const cmdO = b === 0 ? 0 : b === 1 ? A.p('second1', 0.3) : b === 2 ? 1 : b === 3 ? (P ? 1 - A.p('main3', 0.3) : 1) : b <= 5 ? (P ? 0 : 1) : b === 6 ? 1 - A.p('removed6', 0.3) : 0
  const cY = P ? 376 : mix(400, 330, rise)
  const l2 = 'ip route 0.0.0.0 0.0.0.0 192.0.2.1 250'
  const sameMarks = o => (o > 0.001 ? [{ sub: '0.0.0.0 0.0.0.0', kind: 'hl', o }] : [])
  const sameK = b === 3 ? A.p('same3', 0.3) * (1 - A.p('decides3', 0.4, 0.4)) : 0
  const cmdLines = [
    { text: 'ip route 0.0.0.0 0.0.0.0 203.0.113.2', y: cY + (P ? 22 : 30), marks: sameMarks(sameK) },
    { text: l2, y: cY + (P ? 48 : 62), typed: typeP(A, 'second1', l2, 0.2), marks: [...sameMarks(sameK), { sub: '192.0.2.1', kind: 'hl', o: bkHi }, { sub: '250', kind: 'ring', warn: 1, o: b === 1 ? A.p('number1', 0.3) : b <= 3 ? 1 : 0 }] },
  ]
  const r250 = G2 => G2
  const pop250 = pulseOf(A, 'fifty1', 0.7)
  // ---- the ladder
  const ladO = b < 2 ? 0 : b === 2 ? 1 : b <= 4 ? 1 : b === 5 ? 1 - A.p('twentyseven5', 0.4) : 0
  const lad = P ? { P, x0: 50, x1: 490, y: 610, ticks: [0, 255], arrowAt: [72, 636] } : { P, x0: 80, x1: 880, y: 320 }
  const chips = [
    { ad: 1, text: 'main · 1', lane: 0, o: A.p('one2', 0.3), hi: pulseOf(A, 'wins2', 1.0) },
    { ad: 250, text: 'backup · 250', lane: 0, o: A.p('beats3', 0.3) },
  ]
  const ltO = b === 3 ? A.p('beats3', 0.3, 0.3) : b === 4 ? 1 : b === 5 ? 1 - A.p('twentyseven5', 0.4) : 0
  const ltHi = pulseOf(A, 'beats5', 1.0)
  // ---- the route table (R1's)
  const tblO = b < 3 ? 0 : b === 3 ? A.p('main3', 0.3, P ? 0.3 : 0) : b <= 5 ? 1 : b === 6 ? 1 - A.p('removed6', 0.3) : 0
  const mainP = b === 3 ? typeP(A, 'main3', 'S* 0.0.0.0/0 [1/0] via 203.0.113.2', P ? 0.3 : 0) : 1
  const r1Strike = b === 4 ? A.p('removes4', 0.9, 0, x => x) : 0
  const r1Dx = b === 4 ? A.p('removes4', 0.5, 0.9) : 0
  const r1Back = b === 5 ? typeP(A, 'returns5', 'S* 0.0.0.0/0 [1/0] via 203.0.113.2') : 0
  const r1Row = b <= 3
    ? { code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, via: '203.0.113.2', p: mainP, ok: !P ? 0 : b === 3 ? A.p('main3', 0.3, 0.9) : 1, at: 0 }
    : b === 4 ? { code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, via: '203.0.113.2', strike: r1Strike, dx: r1Dx, at: 0 }
      : { code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, via: '203.0.113.2', p: r1Back, o: r1Back > 0.001 ? 1 : 0, at: 0, ok: P && r1Back >= 0.999 ? 1 : 0 }
  const solid = b === 4 ? A.p('left4', 0.4) : b === 5 ? 1 - A.p('sinks5', 0.5) : 0
  const floatK = b === 4 ? A.p('floats4', 0.8) : b === 5 ? 1 - A.p('returns5', 0.5) : 0
  const bkRow = { code: 'S*', prefix: '0.0.0.0/0', ad: 250, metric: 0, via: '192.0.2.1', ghost: 1 - solid, ghostO: 0.35, o: b === 3 ? A.p('waits3', 0.3) : 1, at: 1 - floatK, hi: pulseOf(A, 'sight3', 1.0), ok: P && b === 4 ? A.p('floating4', 0.3) : 0 }
  const tbl = P
    ? { P, form: 'line', x: 24, y: 438, w: 492, h: 74, rowsY: 466, rows: [r1Row, bkRow] }
    : { P, form: 'line', x: 40, y: mix(400, 330, rise), w: 420, h: 100, tx: 52, title: "R1's routing table", titleY: mix(400, 330, rise) + 24, rowsY: mix(400, 330, rise) + 56, rows: [r1Row, bkRow] }
  const phWait = P && b === 3 ? A.p('waits3', 0.3) : P && b === 4 ? 1 - A.p('left4', 0.3) : 0
  // ---- LabStrip (b5 «twenty-seven» → b6 «twist»)
  const labO = b === 5 ? A.p('twentyseven5', 0.4, 0.4) : b === 6 ? 1 - A.p('twist6', 0.3) : 0
  // ---- rule card (b6)
  const ruleO = b === 6 ? A.p('removed6', 0.3, 0.2) : b === 7 ? 1 - A.p('route7', 0.3) : 0
  const rule1 = 'A static route is removed only when the router can tell its path is gone.'
  const rule1L = P ? ['A static route is removed only when', 'the router can tell its path is gone.'] : ['A static route is removed only when the router', 'can tell its path is gone.']
  const rule1P = typeP(A, 'removed6', rule1, 0.2, 2.2)
  const rule2 = 'usually: its exit interface went down'
  const rule2P = typeP(A, 'usually6', rule2)
  const exitK = pulseOf(A, 'down6', 1.2) + (b === 6 && A.on('down6') ? 0.5 : 0)
  // ---- the other office (b7–b9)
  const insO = b === 7 ? A.p('picture7', 0.4, 0.2) : b > 7 ? 1 : 0
  const IN = P
    ? { box: [24, 90, 516, 360], cap: [40, 122], R: [80, 240], M: [200, 240], V: [330, 240], C: [450, 240] }
    : { box: [120, 90, 840, 300], cap: [140, 122], R: [200, 210], M: [400, 210], V: [580, 210], C: [750, 210] }
  const insModem = b === 7 ? A.p('modem7', 0.4) : b > 7 ? 1 : 0
  const insProv = b === 7 ? A.p('modem7', 0.4, 0.3) : b > 7 ? 1 : 0
  const dead = b === 7 ? A.p('fails7', 0.3) : b > 7 ? 1 : 0
  const upO = b === 7 ? A.p('stays7', 0.3) : b > 7 ? 1 : 0
  const tbl7O = b === 7 ? A.p('route7', 0.3, 0.2) : b > 7 ? 1 : 0
  const strike8 = b === 8 ? A.p('removes8', 0.9, 0, x => x) : 0
  const dx8 = b === 8 ? A.p('removes8', 0.5, 0.9) : 0
  const float8 = b === 8 ? A.p('fails8', 0.8) : b > 8 ? 1 : 0
  const solid8 = b === 8 ? A.p('fails8', 0.3) : b > 8 ? 1 : 0
  const rows7 = [
    { code: 'S*', prefix: '0.0.0.0/0', ad: 1, metric: 0, at: 0, ring: b === 7 && A.on('route7') ? ['line'] : [], strike: strike8, dx: dx8, o: b > 8 ? 0 : 1 },
    { code: 'S*', prefix: '0.0.0.0/0', ad: 250, metric: 0, ghost: 1 - solid8, ghostO: 0.35, at: 1 - float8, ok: b >= 8 ? A.p('fails8', 0.3, 0.8) : 0, hi: pulseOf(A, 'backup7', 1.0) },
  ]
  const tbl7 = P
    ? { P, form: 'line', x: 24, y: 438, w: 492, h: 74, rowsY: 466, rows: rows7 }
    : { P, form: 'line', x: 40, y: 330, w: 420, h: 126, tx: 52, title: 'its routing table', titleY: 354, rowsY: 386, rows: rows7 }
  const footText = 'main: still here · backup: still waiting'
  const footO = b === 7 ? A.p('backup7', 0.3) : b === 8 ? 1 - A.p('removes8', 0.3) : 0
  const pk7 = b === 7 ? A.p('end7', 1.2, 0, x => x) : 0
  const lost7 = b === 7 ? A.p('end7', 0.3, 1.2) : b === 8 ? 1 - A.p('#8', 0.3, 0.5) : 0
  const probes = b === 8 && A.on('tracking8') ? [0, 1, 2].map(i => { const s2 = A.since('tracking8') - i * 0.8; return Number.isFinite(s2) && s2 > 0 ? clamp(s2 / 1.0) : 0 }) : []
  const probeStop = b === 8 && A.on('testing8')
  const inPath = [IN.R, IN.M, IN.V]
  return (
    <g data-obj="floating-static">
      <g opacity={1 - edgeDim}>
        <R1Edge P={P} t={t} reduced={A.reduced} backupP={backupP} tag={{ o: 1 }}
          nodes={{ BackupISP: { hi: bkHi, nameP: b === 0 ? typeP(A, 'provider0', 'BackupISP', 0.3) : 1 } }}
          segs={{ 'R1-ISP': { state: mainState, x: mainState === 'down' ? 1 : 0 } }}
          ports={[{ seg: 'R1-ISP', text: 'G0/1 down', tone: 'fault', x: P ? 100 : 290, y: P ? 176 : 150, anchor: P ? 'middle' : 'end', o: b === 4 ? A.p('exit4', 0.3) : b === 5 ? 1 - A.p('back5', 0.3) : 0 }]}
          pkts={[{ via: ['R1', 'modem'], p: probe * 0.35, o: probeO, stop: A.p('nothing1', 0.3, 0.6) }, { via: ['R1', 'modem', 'BackupISP', 'cloud'], p: pk5, o: pk5 > 0.001 ? 1 - A.p('back5', 0.3) : 0 }]}>
          {dayO > 0.001 && <TagPill x={EG.at.ISP[0]} y={EG.at.ISP[1] + (P ? 78 : 80)} text="offline: 1 day" anchor="middle" fault o={dayO} />}
          {probeO > 0.001 && A.on('nothing1', 0.6) && (() => { const q = pointAlong([EG.at.R1, EG.at.modem], 0.35); return <Lt x={q[0] + (P ? 16 : 0)} y={q[1] + (P ? -18 : 42)} s={19} w={800} anchor={P ? 'start' : 'middle'} o={probeO}>no route</Lt> })()}
          {kbO > 0.001 && <g opacity={kbO}><StoryGlyph kind="prompt" x={P ? 46 : EG.at.R1[0] - 70} y={P ? EG.at.R1[1] : EG.at.R1[1]} s={0.9} /><XBadge x={P ? 66 : EG.at.R1[0] - 50} y={EG.at.R1[1] - 16} s={0.55} tone="neutral" o={A.p('typing5', 0.3, 0.3)} /></g>}
          <OkDisc x={EG.at.cloud[0]} y={EG.at.cloud[1] - (P ? 34 : 40)} o={ok5} />
        </R1Edge>
      </g>
      {/* the ladder */}
      <g opacity={ladO}>
        <AdLadder {...lad} axisP={b === 2 ? A.p('distance2', 0.6) : 1} chips={chips} arrowO={A.p('ranking2', 0.2)} arrowP={typeP(A, 'ranking2', '← lower = more trusted')} />
        {ltO > 0.001 && <g opacity={ltO}><Glow x0={(P ? 270 : 480) - 50} y0={(P ? 576 : 286) - 20} x1={(P ? 270 : 480) + 50} y1={(P ? 576 : 286) + 10} k={ltHi} /><Txt x={P ? 270 : 480} y={(P ? 576 : 286) + 2} s={20} w={900}>{typ('1 < 250', typeP(A, 'beats3', '1 < 250', 0.3))}</Txt></g>}
      </g>
      {/* command card + table */}
      <CmdCard P={P} x={P ? 24 : 466} y={cY} w={P ? 492 : 454} h={P ? 60 : 90} lines={cmdLines} o={cmdO}>
        {pop250 > 0.001 && (() => { const G2 = cmdGeo({ P, x: P ? 24 : 466, y: cY, w: P ? 492 : 454, lines: cmdLines }); const sp = G2.span(1, '250'); return sp && <circle cx={(sp.x0 + sp.x1) / 2} cy={sp.y - 7} r={16 + 8 * pop250} fill={WARN} opacity={0.35 * pop250} /> })()}
      </CmdCard>
      {r250(null)}
      <g opacity={tblO}><RouteTable {...tbl} /></g>
      {phWait > 0.001 && <Txt x={506} y={493} s={19} w={800} anchor="end" o={phWait}>waiting</Txt>}
      {labO > 0.001 && (() => {
        const pre = P ? 'Lab 27 · backup line + ' : 'Lab 27 · a backup line that takes over, plus '
        const x0 = (P ? 24 : 40) + 54 + boldW(pre, P ? 19 : 20), w = boldW('address translation', P ? 19 : 20)
        const by = P ? 604 : 478
        return <Glow x0={x0 - 5} y0={by - 22} x1={x0 + w + 5} y1={by + 7} k={pulseOf(A, 'translation5', 1.2) * labO} />
      })()}
      <LabStrip P={P} y={P ? 576 : 452} lab={27} text={P ? 'backup line + address translation' : 'a backup line that takes over, plus address translation'} sub={P ? 'after next class · opens …1-8-dualstack.pkt' : 'after next class · opens brightwater-1-8-dualstack.pkt'} o={labO} p={typeP(A, 'twentyseven5', 'Lab 27 · a backup line that takes over, plus address translation', 0.4, 1.4)} />
      {/* rule card */}
      {ruleO > 0.001 && (() => {
        const bx = P ? [24, 450, 516, 560] : [120, 330, 840, 420]
        const ly = P ? [482, 508, 542] : [362, 388, 412]
        const r2x = P ? 40 : 140
        const ex = r2x + boldW('usually: its ', 19), ew = boldW('exit interface', 19)
        let left = Math.round((rule1L[0].length + rule1L[1].length) * rule1P)
        return (
          <g opacity={ruleO} data-obj="rule card">
            <rect x={bx[0]} y={bx[1]} width={bx[2] - bx[0]} height={bx[3] - bx[1]} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
            {rule1L.map((l, i) => { const sh = l.slice(0, Math.max(0, left)); left -= l.length; return sh && <Txt key={i} x={r2x} y={ly[i]} s={19} w={800} anchor="start">{sh}</Txt> })}
            <Glow x0={ex - 4} y0={ly[2] - 20} x1={ex + ew + 4} y1={ly[2] + 7} k={exitK} />
            {rule2P > 0.001 && <Txt x={r2x} y={ly[2]} s={19} w={700} anchor="start">{typ(rule2, rule2P)}</Txt>}
          </g>
        )
      })()}
      {/* the other office (b7–b9) */}
      {insO > 0.001 && (
        <g opacity={insO} data-obj="other office">
          <rect x={IN.box[0]} y={IN.box[1]} width={IN.box[2] - IN.box[0]} height={IN.box[3] - IN.box[1]} rx="14" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <Txt x={IN.cap[0]} y={IN.cap[1]} s={19} w={800} anchor="start">another office: main line via a cable modem</Txt>
          <line x1={IN.R[0] + 22} y1={IN.R[1]} x2={IN.M[0] - 30} y2={IN.M[1]} stroke={upO > 0.5 ? OK : SEC} strokeWidth="3" opacity={insModem} />
          <line x1={IN.M[0] + 30} y1={IN.M[1]} x2={IN.V[0] - 22} y2={IN.V[1]} stroke={SEC} strokeWidth="3" opacity={insProv} />
          <line x1={IN.V[0] + 22} y1={IN.V[1]} x2={IN.C[0] - 36} y2={IN.C[1]} stroke={SEC} strokeWidth="3" opacity={insProv} />
          <Dev type="router" x={IN.R[0]} y={IN.R[1]} s={P ? 0.65 : 0.75} />
          <Txt x={IN.R[0]} y={IN.R[1] + 44} s={19} w={800}>router</Txt>
          <Dev type="modem" x={IN.M[0]} y={IN.M[1]} s={0.7} o={insModem} />
          <Txt x={IN.M[0]} y={IN.M[1] + 44} s={19} w={800} o={insModem}>modem</Txt>
          <Dev type="router" x={IN.V[0]} y={IN.V[1]} s={P ? 0.65 : 0.75} o={insProv} dead={dead} />
          <Txt x={IN.V[0]} y={IN.V[1] + 44} s={19} w={800} o={insProv}>{P ? 'provider' : "provider's router"}</Txt>
          <Dev type="cloud" x={IN.C[0]} y={IN.C[1]} s={0.6} o={insProv} />
          {upO > 0.001 && <TagPill x={(IN.R[0] + IN.M[0]) / 2} y={IN.R[1] - 40} text="up" anchor="middle" o={upO} c={OK} />}
          {slaO > 0.001 && <TagPill x={IN.R[0] - (P ? 40 : 30)} y={IN.R[1] + (P ? 82 : -56)} text="IP SLA" anchor="start" o={slaO} glow={pulseOf(A, 'sla8', 1.0)} />}
          {pk7 > 0.001 && (() => { const q = pointAlong(inPath, pk7); return <g opacity={1 - A.p('end7', 0.3, 2.0)}><Pkt x={q[0]} y={q[1] - 18} t="" w={26} s={0.8} c={lost7 > 0.5 ? FAULT : 'var(--accent-blue)'} />{lost7 > 0.001 && <XBadge x={q[0] + 26} y={q[1] - 30} s={0.55} o={lost7} />}</g> })()}
          {probes.map((k, i) => {
            if (k <= 0.001) return null
            const q = pointAlong(inPath, probeStop ? Math.min(k, 0.999) : k)
            return <g key={i}><circle cx={q[0]} cy={q[1]} r="6" fill={PRI} stroke="var(--background)" strokeWidth="1.5" />{probeStop && k >= 0.999 && <XBadge x={q[0] - 4 - i * 14} y={q[1] - 28} s={0.45} />}</g>
          })}
        </g>
      )}
      <g opacity={tbl7O}><RouteTable {...tbl7} /></g>
      {footO > 0.001 && <Txt x={P ? 40 : 64} y={P ? 538 : 444} s={19} w={800} anchor="start" o={footO * tbl7O}>{typ(footText, typeP(A, 'backup7', footText, 0.2))}</Txt>}
      {/* top lane */}
      <TopChip P={P} text={bhText} o={bhO} />
      <TopChip P={P} text={spText} p={typeP(A, 'slash3', 'same prefix: 0.0.0.0/0', 0.15)} o={spO} />
      <TopChip P={P} text="backup: waiting · not in the table" o={waitO} />
      <TopChip P={P} text="floating static route ✓" o={flO} glow={pulseOf(A, 'floating4', 1.0, 0.2)} />
      <TopChip P={P} text="twist" o={twistO} warn={1} />
    </g>
  )
}

// ====================================================================================================================
// 10 · dynamic — How routers share routes (dyn-steps)
// ====================================================================================================================
// StepSlots({ P, box, title, rows: [{ text, p, slotO, sub, subO }], first, pitch, hi: [] }): a numbered step card (badge
// numbers), dashed empty slots until a step types, a small 19 / 700 sub line under a step.
function StepSlots({ box, title, rows = [], first, pitch, o = 1, slotsO = 1 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = box
  return (
    <g opacity={o} data-obj="steps card">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Txt x={x0 + 18} y={y0 + 28} s={19} w={900} anchor="start">{title}</Txt>
      {rows.map((r, i) => {
        const y = first + i * pitch
        const rp = dflt(r.p, 0)
        const so = slotsO * dflt(r.slotO, 1)
        return (
          <g key={i}>
            <Glow x0={x0 + 10} y0={y - 24} x1={x1 - 10} y1={y + 10} k={dflt(r.hi, 0)} />
            {so > 0.001 && <g opacity={so}><circle cx={x0 + 32} cy={y - 7} r="14" fill="var(--surface)" stroke={rp > 0.001 ? PRI : SEC} strokeWidth="2.2" strokeDasharray={rp > 0.001 ? undefined : '4 4'} /><Txt x={x0 + 32} y={y} s={19} w={900} fill={rp > 0.001 ? PRI : SEC}>{i + 1}</Txt>
              {rp < 0.999 && <rect x={x0 + 54} y={y - 22} width={x1 - x0 - 72} height={30} rx="7" fill="none" stroke={SEC} strokeWidth="1.8" strokeDasharray="6 5" opacity={1 - clamp(rp * 4)} />}</g>}
            {rp > 0.001 && <Txt x={x0 + 60} y={y} s={20} w={800} anchor="start">{typ(r.text, rp)}</Txt>}
            {r.sub && dflt(r.subO, 0) > 0.001 && <Txt x={x0 + 60} y={y + 24} s={19} w={700} anchor="start" fill={SEC} o={r.subO}>{typ(r.sub, dflt(r.subP))}</Txt>}
          </g>
        )
      })}
    </g>
  )
}
function DynSteps({ A, P }) {
  const b = A.b, t = A.t
  const G = routerGeo(P, 'left')
  const at = G.at
  // ---- top lane
  const handO = b === 0 ? A.p('instead0', 0.3) * (1 - A.p('dynamic0', 0.3)) : 0
  const handX = b === 0 ? A.p('instead0', 0.3, 0.6) : 0
  const dynO = b === 0 ? A.p('dynamic0', 0.3, 0.15) * (P ? 1 - A.p('builds0', 0.3) : 1) : b === 1 ? (P ? 0 : 1 - A.p('settings1', 0.3)) : 0
  const pRowO = P && b === 0 ? A.p('builds0', 0.3, 0.15) * (1 - A.p('builds0', 0.3, 3.6)) : P && b === 3 ? A.p('table3', 0.3) * (1 - A.p('table3', 0.3, 2.5)) : 0
  const setO = b === 1 ? A.p('settings1', 0.3, 0.15) : b === 2 ? 1 - A.p('two2', 0.3) : 0
  const tradeO = b === 6 ? A.p('tradeoff6', 0.3) : 0
  // ---- the mini table row (desktop bottom lane)
  // b0 «updates»: the route moves to via North and HOLDS (amber); b1 «four» restores the direct route (a quick retype)
  const rowUpd = b === 0 ? A.p('updates0', 0.3) : b === 1 && !A.on('four1') ? 1 : 0
  const rowText = b < 3 || (b === 3 && !A.on('table3')) ? (rowUpd > 0.5 ? 'O 10.2.0.1/32 via 172.16.1.2' : 'O 10.2.0.1/32 via 172.16.2.2') : 'O 10.1.0.1/32 via 172.16.1.2'
  const rowP = b === 0 ? typeP(A, 'builds0', rowText) : b === 1 && A.on('four1') ? A.p('four1', 0.4, 0, x => x) : b === 3 && A.on('table3') ? A.p('table3', 0.3) : 1
  const rowO = !P ? (b === 0 ? A.p('builds0', 0.3) : 1) : 0
  const viaWarn = rowUpd > 0.5
  const updFlick = (b === 0 && A.on('updates0')) || (b === 1 && !A.on('four1'))
  // ---- route chips travelling (b0 «tell», b2 groups)
  const movers = []
  const chipAlong = (from, to, k, text, key) => {
    if (k <= 0.001 || k >= 0.999) return
    const kk = k * 0.7
    const q = [mix(at[from][0], at[to][0], kk), mix(at[from][1], at[to][1], kk) - (P ? 22 : 24)]
    movers.push(<TagPill key={key} x={q[0]} y={q[1]} text={text} anchor="middle" s={19} o={clamp((1 - k) * 4) * clamp(k * 6)} />)
  }
  if (b === 0) { const k = A.p('tell0', 0.8, 0, x => x); chipAlong('South', 'HQ', k, '10.2.0.1/32', 'a'); chipAlong('South', 'North', k, '10.2.0.1/32', 'b') }
  if (b === 2) {
    const grp = [['networks2', ['HQ', 'North', '10.0.0.0/24'], ['South', 'HQ', '10.2.0.0/24']], ['links2', ['North', 'HQ', 'HQ–North'], ['South', 'North', 'North–South']], ['routes2', ['North', 'HQ', 'South LAN · 2 away']]]
    grp.forEach(([k, ...ms], gi) => { const kk = A.p(k, 0.9, 0, x => x); ms.forEach((m, mi) => chipAlong(m[0], m[1], kk, m[2], `g${gi}${mi}`)) })
  }
  // ---- hellos
  const hb1 = b === 1 ? A.p('hello1', 0.3) : 0
  const hb4 = b === 4 ? A.p('hellos4', 0.3) : b === 5 ? 1 : b === 6 ? 1 : 0
  const silent = b === 4 ? A.p('silent4', 0.3) * (1 - A.p('recalculate4', 0.3, 0.8)) : 0
  const hellos = { 'HQ-North': Math.max(hb1, hb4), 'HQ-South': Math.max(hb1, hb4) * (1 - silent), 'North-South': Math.max(hb1, hb4) }
  const hearK = pulseOf(A, 'hear1', 1.2)
  const hsWhat = b === 4 && A.on('changes4') && !A.on('recalculate4', 0.8)
  const news = b === 4 ? A.p('news4', 0.6, 0, x => x) : 0
  // ---- gears
  const gearK = pulseOf(A, 'works3', 1.4) + pulseOf(A, 'recalculate4', 1.2)
  // ---- traces (b3)
  const trP = b === 3 ? A.p('network3', 0.7) : 0
  const trO = b === 3 ? 1 - A.p('table3', 0.4, 0.6) : 0
  // ---- the step card
  const box = P ? [24, 392, 516, 636] : [480, 90, 920, 362]
  const first = P ? 452 : 150, pitch = P ? 54 : 58
  const slotsO = b === 0 ? 0 : b === 1 ? A.p('four1', 0.3) : 1
  const listO = b < 1 ? 0 : b <= 4 ? 1 : b === 5 ? (P ? 1 - A.p('convergence5', 0.4) : 1) : b === 6 ? (P ? 0 : 1 - A.p('adapting6', 0.4)) : 0
  const steps = [
    { text: 'Find neighbors', p: typeP(A, 'one1', 'Find neighbors'), sub: 'OSPF, EIGRP: hellos', subO: b === 1 ? A.p('hello1', 0.3) : b > 1 ? 1 : 0, subP: typeP(A, 'hello1', 'OSPF, EIGRP: hellos') },
    { text: 'Exchange routing information', p: typeP(A, 'two2', 'Exchange routing information'), sub: 'depends on the protocol', subO: A.p('protocol2', 0.3), subP: typeP(A, 'protocol2', 'depends on the protocol') },
    { text: 'Calculate the best paths', p: typeP(A, 'three3', 'Calculate the best paths') },
    { text: 'Keep checking', p: typeP(A, 'four4', 'Keep checking') },
  ]
  const loopP = b === 4 ? A.p('keep4', 0.8) : b > 4 ? 1 : 0
  // ---- b5 convergence bar
  const ticks5 = [0, 1, 2].map(i => (b === 5 ? A.p('correct5', 0.3, i * 0.25) : 0))
  const barO = b === 5 ? A.p('convergence5', 0.4, P ? 0.3 : 0) : b === 6 ? (P ? 1 - A.p('none6', 0.3) : 1) : 0
  const Bx = P ? { l: 40, x0: 112, x1: 340, y: 476, r: 348 } : { l: 480, x0: 568, x1: 784, y: 418, r: 792 }
  const gapW = mix(0.85, 0.25, b === 5 ? A.p('fast5', 1.0) : b > 5 ? 1 : 0)
  const gx0 = Bx.x0 + 10, gx1 = mix(Bx.x0 + 10, Bx.x1 - 10, gapW)
  const drop5 = b === 5 ? A.p('dropped5', 0.4, 0.2) : 0
  const drop5O = b === 5 ? A.p('dropped5', 0.2) * (1 - A.p('fast5', 0.3)) : 0
  const wrong5 = b === 5 ? A.p('wrong5', 0.6) : 0
  const wrong5O = b === 5 ? A.p('wrong5', 0.2) * (1 - A.p('fast5', 0.3)) : 0
  const convK = pulseOf(A, 'converges5', 1.0)
  const apartO = b === 5 ? A.p('apart5', 0.3) : b === 6 ? (P ? 1 - A.p('none6', 0.3) : 1) : 0
  const recapO = P ? (b === 5 ? A.p('convergence5', 0.4, 0.3) : b === 6 ? 1 - A.p('none6', 0.3) : 0) : 0
  // ---- b6
  const msgO = b === 6 ? A.p('traffic6', 0.3) : 0
  const stripO = b === 6 ? A.p('none6', 0.3, P ? 0.2 : 0) : 0
  const wins = [['adapts', 'adapting6'], ['learns new networks', 'learning6'], ['scales', 'scaling6']]
  const lessO = b === 6 ? A.p('silence6', 0.3) : 0
  const linkLabel = text => ({ text, o: msgO })
  return (
    <g data-obj="dyn-steps">
      <ClinicRouters P={P} t={t} reduced={A.reduced} layout="left"
        routers={{
          HQ: { gear: gearK, hi: 0 }, North: { gear: gearK }, South: { gear: gearK },
        }}
        lans={{ HQ: { text: '10.0.0.0/24', glyphPulse: pulseOf(A, 'reach0', 0.9) }, North: { text: '10.1.0.0/22', glyphPulse: pulseOf(A, 'reach0', 0.9, 0.15) }, South: { text: '10.2.0.0/24', glyphPulse: pulseOf(A, 'reach0', 0.9, 0.3) } }}
        links={{
          'HQ-North': { hi: hearK, label: linkLabel('+ messages') },
          'HQ-South': { hi: hearK, state: updFlick || hsWhat ? 'whatif' : 'up', label: linkLabel('+ messages') },
          'North-South': { hi: hearK, label: linkLabel('+ messages') },
        }}
        hellos={hellos}
        traces={[{ via: ['HQ', 'North', 'lan:North'], p: trP, o: trO, tone: 'ok' }, { via: ['HQ', 'South', 'lan:South'], p: trP, o: trO, tone: 'ok' }]}
        lsas={news > 0.001 && news < 0.999 ? [{ from: 'HQ', to: 'North', p: news, text: 'update' }] : []}>
        {b === 1 && ['HQ-North', 'HQ-South', 'North-South'].map((id, i) => { const c = G.chipAt(id); return <OkDisc key={id} x={c[0]} y={c[1]} o={A.p('nb1', 0.3, i * 0.15)} s={0.9} /> })}
        {ticks5.map((k, i) => { const r = at[['HQ', 'North', 'South'][i]]; return <OkDisc key={i} x={r[0] + (P ? 20 : 24)} y={r[1] - (P ? 20 : 24)} o={k} s={0.85} /> })}
        {movers}
      </ClinicRouters>
      {/* desktop mini table (bottom lane) */}
      {rowO > 0.001 && (
        <g opacity={rowO} data-obj="mini table">
          <rect x={40} y={466} width={410} height={48} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <text x={56} y={497} fontSize="19" fontWeight="700" fontFamily={MONO} fill={PRI} xmlSpace="preserve" style={{ whiteSpace: 'pre', ...ZERO }}>
            <tspan>{typ(rowText, rowP).slice(0, 18)}</tspan><tspan fill={viaWarn ? WARN : PRI}>{typ(rowText, rowP).slice(18)}</tspan>
          </text>
          <Txt x={440} y={497} s={19} w={700} anchor="end" fill={SEC}>HQ</Txt>
        </g>
      )}
      {pRowO > 0.001 && <TagPill x={270} y={46} text={rowText} anchor="middle" o={pRowO} w={rowText.length * 11.4 + 28} s={19} />}
      {pRowO > 0.001 && <Mono x={270 - rowText.length * 5.7} y={53} text={rowText} o={0} />}
      {/* the steps */}
      <StepSlots box={box} title="How routing protocols work" rows={steps} first={first} pitch={pitch} o={listO} slotsO={slotsO} />
      {loopP > 0.001 && listO > 0.001 && (() => {
        const rx = box[2] - 20, ya = first + 3 * pitch - 7, yb = first - 7
        const pts = [[box[2] - 50, ya], [rx, ya], [rx, yb], [box[2] - 50, yb]]
        const pp = partialPts(pts, loopP)
        const end = pp[pp.length - 1]
        return (
          <g opacity={listO}>
            <path d={dOf(pp)} fill="none" stroke={PRI} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            {loopP > 0.98 && <path d={`M ${end[0]} ${end[1]} l 9 -6 l 0 12 z`} fill={PRI} />}
            {loopP > 0.98 && <Txt x={rx - 14} y={(ya + yb) / 2 + 7} s={20} w={900} anchor="end">↺</Txt>}
          </g>
        )
      })()}
      {/* convergence bar */}
      {recapO > 0.001 && <Txt x={40} y={412} s={19} w={800} anchor="start" o={recapO}>find · exchange · calculate · check</Txt>}
      {barO > 0.001 && (
        <g opacity={barO} data-obj="convergence bar">
          <Txt x={Bx.x0 - 8} y={Bx.y + 7} s={19} w={800} anchor="end">change</Txt>
          <rect x={Bx.x0} y={Bx.y - 10} width={Bx.x1 - Bx.x0} height={20} rx="10" fill={tint('var(--text-secondary)', 18)} stroke={SEC} strokeWidth="2" />
          <rect x={gx0} y={Bx.y - 7} width={gx1 - gx0} height={14} rx="7" fill={tint(WARN, 40)} stroke={WARN} strokeWidth="1.5" />
          <Glow x0={Bx.r - 6} y0={Bx.y - 18} x1={Bx.r + boldW('converged ✓', 19) + 6} y1={Bx.y + 14} k={convK} />
          <Txt x={Bx.r} y={Bx.y + 7} s={19} w={800} anchor="start">converged ✓</Txt>
          {drop5O > 0.001 && <g opacity={drop5O}><Pkt x={(gx0 + gx1) / 2 - 20} y={Bx.y - 26 + 20 * drop5} t="" w={24} s={0.75} c={FAULT} /><XBadge x={(gx0 + gx1) / 2 + 2} y={Bx.y - 28 + 20 * drop5} s={0.5} o={drop5} /></g>}
          {wrong5O > 0.001 && <g opacity={wrong5O}><Pkt x={(gx0 + gx1) / 2 + 30 + 24 * wrong5} y={Bx.y - 26 - 18 * wrong5} t="" w={24} s={0.75} c={WARN} /></g>}
          <Txt x={P ? 270 : 920} y={P ? 528 : 458} s={19} w={700} anchor={P ? 'middle' : 'end'} fill={SEC} o={apartO}>convergence speed</Txt>
        </g>
      )}
      {stripO > 0.001 && <TagPill x={P ? 40 : 480} y={P ? 430 : 486} text="static: 0 messages ✓" o={stripO} />}
      {b === 6 && wins.map(([txt, k], i) => <TagPill key={i} x={P ? 40 : 500} y={P ? 480 + i * 40 : 150 + i * 52} text={`✓ ${txt}`} p={typeP(A, k, `✓ ${txt}`)} o={A.p(k, 0.3)} c={OK} />)}
      {lessO > 0.001 && <g opacity={lessO}><TagPill x={P ? 40 : 500} y={P ? 600 : 306} text="less traffic?" warn={1} /><Txt x={(P ? 40 : 500) + boldW('less traffic?', 19) + 46} y={(P ? 600 : 306) + 8} s={24} w={900} fill={WARN}>✕</Txt></g>}
      {/* top lane */}
      {handO > 0.001 && <g opacity={handO}><TopChip P={P} text="typed by hand" /><StoryGlyph kind="pencil" x={P ? 270 + boldW('typed by hand', 19) / 2 + 30 : 40 + boldW('typed by hand', 19) + 42} y={46} s={0.85} /><XBadge x={P ? 270 + boldW('typed by hand', 19) / 2 + 62 : 40 + boldW('typed by hand', 19) + 74} y={46} s={0.6} tone="neutral" o={handX} /></g>}
      <TopChip P={P} text="dynamic routing protocol" o={dynO} />
      <TopChip P={P} text="settings match ✓" o={setO} />
      <TopChip P={P} text="trade-off" o={tradeO} warn={1} />
    </g>
  )
}

// ====================================================================================================================
// 11 · families — Three ways to sort them (proto-families) + OrgHulls, DirectionsMap
// ====================================================================================================================
// OrgHulls: one organization (a rounded dashed hull with three router dots) and, around it, other organizations joined by
// EGP links. Desktop hull 1 x 80–420 / y 150–420, hulls 2–3 x 520–900 / y 150–270 and 300–420; phone three hulls stacked
// x 24–330 at y 130–260 / 300–400 / 440–540, their chips at x 350.
function orgGeo(P) {
  return P
    ? { h: [[24, 130, 330, 260], [24, 300, 330, 400], [24, 440, 330, 540]], dots: [[250, 196], [214, 236], [286, 236]], links: [[[180, 260], [180, 300]], [[180, 400], [180, 440]]] }
    : { h: [[80, 150, 420, 420], [520, 150, 900, 270], [520, 300, 900, 420]], dots: [[300, 330], [250, 386], [350, 386]], links: [[[420, 210], [520, 210]], [[420, 360], [520, 360]]] }
}
function OrgHulls({ P, o = 1, h1 = 1, others = 0, linksP = 0, glow = 0, dotsHi = 0, label = 'one organization', labelP = 1 }) {
  if (o <= 0.001) return null
  const G = orgGeo(P)
  const smallDots = (r, k) => {
    const cx = (r[0] + r[2]) / 2 + (P ? 60 : 120), cy = (r[1] + r[3]) / 2 + 12
    return [[cx - 30, cy], [cx + 30, cy]].map(([x, y], i) => <Dev key={`${k}${i}`} type="router" x={x} y={y} s={P ? 0.38 : 0.42} />)
  }
  return (
    <g opacity={o} data-obj="org hulls">
      {h1 > 0.001 && (
        <g opacity={h1}>
          <Hull rect={G.h[0]} glow={glow} />
          <Txt x={G.h[0][0] + 18} y={G.h[0][1] + 30} s={P ? 19 : 20} w={800} anchor="start">{typ(label, labelP)}</Txt>
          <line x1={G.dots[0][0]} y1={G.dots[0][1]} x2={G.dots[1][0]} y2={G.dots[1][1]} stroke={SEC} strokeWidth="2.4" />
          <line x1={G.dots[0][0]} y1={G.dots[0][1]} x2={G.dots[2][0]} y2={G.dots[2][1]} stroke={SEC} strokeWidth="2.4" />
          <line x1={G.dots[1][0]} y1={G.dots[1][1]} x2={G.dots[2][0]} y2={G.dots[2][1]} stroke={SEC} strokeWidth="2.4" />
          {G.dots.map(([x, y], i) => <Dev key={i} type="router" x={x} y={y} s={P ? 0.42 : 0.5} hi={dotsHi} />)}
        </g>
      )}
      {others > 0.001 && [1, 2].map(i => (
        <g key={i} opacity={others}>
          <Hull rect={G.h[i]} />
          <Txt x={G.h[i][0] + 18} y={G.h[i][1] + 30} s={P ? 19 : 20} w={800} anchor="start">{i === 1 ? 'another organization' : 'a provider'}</Txt>
          {smallDots(G.h[i], `d${i}`)}
        </g>
      ))}
      {linksP > 0.001 && G.links.map((ln, i) => { const pp = partialPts(ln, linksP); return <path key={i} d={dOf(pp)} stroke={PRI} strokeWidth="3" fill="none" strokeLinecap="round" /> })}
    </g>
  )
}
// DirectionsMap: two panels (desktop x 60–450 / 510–900, y 120–440; phone stacked y 110–360 / 380–620), each a street grid.
// Left (distance vector): a car, a person at a corner pointing, a "≈ 3 blocks" bubble, a crossed-out map. Right (link
// state): three cars, each with the same small map, each planning its own route.
function dirGeo(P) {
  const L = P ? [24, 110, 516, 360] : [60, 120, 450, 440]
  const R = P ? [24, 380, 516, 620] : [510, 120, 900, 440]
  const grid = r => { const xs = [0.2, 0.5, 0.8].map(k => mix(r[0], r[2], k)), ys = [0.38, 0.62, 0.86].map(k => mix(r[1], r[3], k)); return { xs, ys } }
  return { L, R, gL: grid(L), gR: grid(R) }
}
function StreetGrid({ r, g }) {
  return (
    <g>
      <rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="14" fill={tint('var(--text-secondary)', 6)} stroke={SEC} strokeWidth="2" />
      {g.xs.map((x, i) => <line key={`x${i}`} x1={x} y1={g.ys[0] - 26} x2={x} y2={g.ys[2] + 16} stroke="var(--border)" strokeWidth="9" strokeLinecap="round" />)}
      {g.ys.map((y, i) => <line key={`y${i}`} x1={g.xs[0] - 30} y1={y} x2={g.xs[2] + 30} y2={y} stroke="var(--border)" strokeWidth="9" strokeLinecap="round" />)}
    </g>
  )
}
function MiniMap({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x - 22} y={y - 15} width={44} height={30} rx="4" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      <path d={`M ${x} ${y - 9} L ${x - 13} ${y + 9} L ${x + 13} ${y + 9} Z`} fill="none" stroke={PRI} strokeWidth="2" />
    </g>
  )
}
function ProtoFamilies({ A, P }) {
  const b = A.b, t = A.t
  // ---- tabs
  const tab = b === 0 ? 0 : b <= 6 ? 1 : 2
  const tabOn = i => {
    if (i === 0) return b === 0 ? A.p('where0', 0.3) : 0
    if (i === 1) return b === 1 ? A.p('how1', 0.3) : b > 1 && b <= 6 ? 1 : 0
    return b === 7 ? A.p('third7', 0.3) : b > 7 ? 1 : 0
  }
  const tabs = P ? [['where', 100], ['how', 270], ['measures', 440]] : [['where it works', 200], ['how it shares', 480], ['what it measures', 760]]
  // ---- b0 hulls
  const hullO = b === 0 ? 1 : b === 1 ? 1 - A.p('how1', 0.4) : 0
  const h1 = b === 0 ? A.p('interior0', 0.4) : 1
  const label = A.on('brightwaters0') ? 'Brightwater · one organization' : 'one organization'
  const labelP = A.on('brightwaters0') ? typeP(A, 'brightwaters0', label) : 1
  const others = b === 0 ? A.p('exterior0', 0.5) : 1
  const linksP = b === 0 ? A.p('egp0', 0.6) : 1
  const chipP = (k, d = 0) => A.p(k, 0.3, d)
  // ---- rows (b1–b4)
  const rowsO = b < 1 ? 0 : b <= 4 ? 1 : b === 5 ? 1 - A.p('picture5', 0.4) : 0
  const rowY = P ? [200, 330, 460] : [180, 320, 450]
  const rx = P ? [120, 270, 420] : [140, 280, 420]
  const rowDraw = [A.p('distance1', 0.5), A.p('link3', 0.5), A.p('path4', 0.5)]
  const rowDim = i => (P ? (i === 0 ? 1 - 0.65 * A.p('link3', 0.4) : i === 1 ? 1 - 0.65 * A.p('path4', 0.4) : 1) : 1)
  const headX = P ? 40 : 480
  const headDy = P ? -54 : -20
  const heads = ['distance vector', 'link state', 'path vector']
  // row 1 extras
  const b1a = b === 1 ? A.p('reach1', 0.3) : b === 2 ? 1 - A.p('rip2', 0.3) : 0
  const b1b = b === 1 ? A.p('far1', 0.3) : b === 2 ? 1 - A.p('rip2', 0.3) : 0
  const b1pulse = pulseOf(A, 'summaries1', 1.0)
  const mapX = b === 1 ? A.p('map1', 0.3) : b === 2 ? 1 - A.p('rip2', 0.3) : 0
  const ripText = 'RIP · Routing Information Protocol'
  const ripO = b === 2 ? A.p('rip2', 0.3) : 0
  const objO = b === 2 ? A.p('objective2', 0.3) * (1 - A.p('hop2', 0.3)) : 0
  const objText = `not in your objective${A.on('wait2') ? ' · details later' : ''}`
  const objP = A.on('wait2') ? mix(21 / 37, 1, typeP(A, 'wait2', ' · details later')) : typeP(A, 'objective2', 'not in your objective')
  const pk2 = b === 2 ? A.p('passes2', 1.2, 0, x => x) : 0
  const hops = pk2 > 0.001 ? Math.min(3, 1 + Math.floor(pk2 * 3)) : 0
  const cntText = b === 2 ? (A.on('sixteen2') ? 'hop count · 15 max · 16 = unreachable' : A.on('fifteen2') ? 'hop count · 15 max' : hops ? `hop count: ${Array.from({ length: hops }, (_, i) => i + 1).join(', ')} hops` : A.on('hop2') ? 'metric: hop count' : '') : ''
  const cntWarn = A.on('sixteen2')
  const loopK = b === 2 ? A.p('bouncing2', 0.3) * (1 - A.p('eigrp2', 0.3)) : 0
  const loopN = b === 2 ? (A.on('forever2') ? 16 : A.on('bouncing2') ? 14 + Math.min(1, Math.floor(A.since('bouncing2') / 1.2)) : 14) : 14
  const loopOk = b === 2 ? A.p('forever2', 0.3, 0.6) : 0
  const eigO = b === 2 ? A.p('eigrp2', 0.3, P ? 0.3 : 0) : 0
  const r1Final = b >= 3 ? 1 : 0
  // row 2
  const cards = b === 3 ? A.p('details3', 0.8, 0, x => x) : 0
  const cardsO = b === 3 ? A.p('details3', 0.2) * (1 - A.p('complete3', 0.3)) : 0
  const reached = b === 3 ? A.p('every3', 0.3) * (1 - A.p('complete3', 0.3)) : 0
  const mapsO = b === 3 ? A.p('complete3', 0.3) : b > 3 ? 1 : 0
  const gear3 = pulseOf(A, 'calculates3', 1.2)
  const ospfO = b === 3 ? A.p('ospf3', 0.3) : b > 3 ? 1 : 0
  // row 3
  const ringK = pulseOf(A, 'autonomous4', 1.0)
  const asO = A.p('networks4', 0.3)
  const route4 = b === 4 ? A.p('passed4', 1.0, 0, x => x) : 0
  const route4O = b === 4 ? A.p('passed4', 0.2) : 0
  const pathTag = A.on('as4') ? 'AS path' : route4 > 0.66 ? 'AS 1 · AS 2' : route4 > 0.33 ? 'AS 1' : ''
  const bgpO = b === 4 ? A.p('bgp4', 0.3) : 0
  const bgpPulse = pulseOf(A, 'scene4', 1.0)
  // ---- the analogy (b5–b6)
  const anO = b === 5 ? A.p('picture5', 0.4, 0.35) : b === 6 ? 1 : b === 7 ? 1 - A.p('third7', 0.4) : 0
  const D = dirGeo(P)
  const carL = [D.gL.xs[0], D.gL.ys[2]]
  const corner = [D.gL.xs[1], D.gL.ys[2]]
  const personO = A.p('points5', 0.3)
  const wrong = b === 6 ? A.p('wrong6', 0.4) : 0
  const ptDir = wrong > 0.5 ? [-1, 0] : [0, -1]
  const bubO = A.p('far5', 0.3)
  const carsR = [[D.gR.xs[0], D.gR.ys[2]], [D.gR.xs[2], D.gR.ys[2]], [D.gR.xs[1], D.gR.ys[0]]]
  const destR = [D.gR.xs[2], D.gR.ys[0]]
  const routesR = [
    [carsR[0], [D.gR.xs[0], D.gR.ys[0]], destR],
    [carsR[1], destR],
    [carsR[2], destR],
  ]
  const rmO = A.p('roadmap5', 0.3)
  const nhO = b === 6 ? A.p('person6', 0.3) : 0
  const mtO = b === 6 ? A.p('metric6', 0.3) : 0
  const dbO = b === 6 ? A.p('database6', 0.3) : 0
  const neqO = b === 6 ? A.p('breaks6', 0.3) : 0
  const rulesO = b === 6 ? A.p('rules6', 0.3) : 0
  const loop6 = b === 6 ? A.p('rules6', 0.3, 0.3) : 0
  const stop6 = b === 6 ? A.p('forever6', 0.3) : 0
  // ---- the metric card (b7–b8)
  const mcO = b === 7 ? A.p('measure7', 0.4) : b > 7 ? 1 : 0
  const MT = [['RIP', 'hop count', 'hop7'], ['OSPF', 'cost', 'cost7'], ['EIGRP', 'bandwidth + delay', 'bandwidth7'], ['BGP', 'policy', 'policy7']]
  const MTpos = i => (P ? [i % 2 ? 280 : 24, i < 2 ? 120 : 350] : [60 + i * 215, 150])
  const lowerO = A.p('lower7', 0.3)
  const routerRow = (i, extra) => {
    const Y = rowY[i]
    const o = rowDraw[i] * rowDim(i)
    if (o <= 0.001) return null
    return (
      <g key={`row${i}`} opacity={o} data-obj={`row ${i + 1}`}>
        <Txt x={headX} y={Y + headDy} s={20} w={900} anchor="start">{heads[i]}</Txt>
        {i < 2 && <><line x1={rx[0] + 18} y1={Y} x2={rx[1] - 18} y2={Y} stroke={SEC} strokeWidth="2.6" /><line x1={rx[1] + 18} y1={Y} x2={rx[2] - 18} y2={Y} stroke={SEC} strokeWidth="2.6" /></>}
        {i < 2 && rx.map((x, j) => <Dev key={j} type="router" x={x} y={Y} s={P ? 0.6 : 0.6} />)}
        {extra}
      </g>
    )
  }
  const bubble = (x, y, text, o, k = 0) => (o > 0.001 ? <g opacity={o}><Glow x0={x - boldW(text, 19) / 2 - 16} y0={y - 22} x1={x + boldW(text, 19) / 2 + 16} y1={y + 12} k={k} /><TagPill x={x} y={y - 5} text={text} anchor="middle" /></g> : null)
  return (
    <g data-obj="proto-families">
      {/* tabs */}
      {tabs.map(([txt, x], i) => {
        const on = tabOn(i)
        const pk = pulseOf(A, 'three0', 0.7, i * 0.3)
        return (
          <g key={i} opacity={mix(0.35, 1, Math.max(on, pk))}>
            <Txt x={x} y={P ? 86 : 92} s={19} w={800}>{txt}</Txt>
            {on > 0.001 && i === tab && <line x1={x - boldW(txt, 19) / 2} y1={(P ? 86 : 92) + 9} x2={x + boldW(txt, 19) / 2} y2={(P ? 86 : 92) + 9} stroke={PRI} strokeWidth="3" opacity={on} />}
          </g>
        )
      })}
      {/* b0: the hulls */}
      {hullO > 0.001 && (
        <g opacity={hullO}>
          <OrgHulls P={P} h1={h1} others={others} linksP={linksP} label={label} labelP={labelP} dotsHi={pulseOf(A, 'brightwaters0', 1.2, 0.4)} glow={pulseOf(A, 'brightwaters0', 1.2)} />
          {P
            ? <g>
              <TagPill x={350} y={160} text="IGP" o={chipP('igp0')} />
              <TagPill x={350} y={200} text="OSPF" o={chipP('ospf0')} />
              <TagPill x={350} y={240} text="EIGRP" o={chipP('eigrp0')} />
              <TagPill x={350} y={350} text="EGP" o={chipP('egp0', 0.3)} />
              <TagPill x={350} y={490} text="BGP" o={chipP('bgp0')} />
            </g>
            : <g>
              <TagPill x={100} y={222} text="IGP" o={chipP('igp0')} />
              <g opacity={chipP('igp0', 0.3)}><Txt x={180} y={218} s={19} w={700} anchor="start">interior gateway protocol</Txt><Txt x={180} y={242} s={19} w={600} anchor="start" fill={SEC}>(CompTIA&apos;s acronym list</Txt><Txt x={180} y={264} s={19} w={600} anchor="start" fill={SEC}>says Internal)</Txt></g>
              <TagPill x={100} y={290} text="OSPF" o={chipP('ospf0')} />
              <TagPill x={196} y={290} text="EIGRP" o={chipP('eigrp0')} />
              <TagPill x={470} y={285} text="EGP" anchor="middle" o={chipP('egp0', 0.3)} />
              <TagPill x={470} y={210} text="BGP" anchor="middle" o={chipP('bgp0')} />
              <TagPill x={470} y={360} text="BGP" anchor="middle" o={chipP('bgp0', 0.1)} />
            </g>}
        </g>
      )}
      {/* b1–b4: three rows */}
      {rowsO > 0.001 && (
        <g opacity={rowsO}>
          {routerRow(0, <>
            <Glow x0={rx[0] - 26} y0={rowY[0] - 26} x1={rx[0] + 26} y1={rowY[0] + 26} k={b1pulse} rx={26} />
            {bubble((rx[1] + rx[2]) / 2, rowY[0] - 34, 'South LAN · 1 away', b1a)}
            {bubble((rx[0] + rx[1]) / 2, rowY[0] + (P ? 56 : 40), 'South LAN · 2 away', b1b, b1pulse)}
            {mapX > 0.001 && <g opacity={mapX}><StoryGlyph kind="street" x={P ? 54 : 74} y={rowY[0] - 4} s={1} /><XBadge x={(P ? 54 : 74) + 14} y={rowY[0] - 16} s={0.5} tone="neutral" /></g>}
            {pk2 > 0.001 && pk2 < 0.999 && <Pkt x={mix(rx[0], rx[2], pk2)} y={rowY[0] - 22} t="" w={24} s={0.75} />}
            {loopK > 0.001 && <g opacity={loopK}>
              <ellipse cx={(rx[0] + rx[1]) / 2} cy={rowY[0] - 26} rx={(rx[1] - rx[0]) / 2 - 10} ry={14} fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="8 5" />
              <TagPill x={(rx[0] + rx[1]) / 2} y={rowY[0] - 26} text={String(loopN)} anchor="middle" warn={loopN >= 16 ? 1 : 0} w={44} />
              <OkDisc x={(rx[0] + rx[1]) / 2 + 36} y={rowY[0] - 26} o={loopOk} s={0.8} />
            </g>}
            {!P && ripO > 0.001 && <TagPill x={480} y={rowY[0] + 14} text={ripText} o={ripO} />}
            {!P && objO > 0.001 && <TagPill x={480} y={rowY[0] + 54} text={objText} p={objP} o={objO} dashed c={SEC} />}
            {!P && cntText && <Txt x={480} y={rowY[0] + 52} s={19} w={800} anchor="start" fill={cntWarn ? WARN : PRI}>{cntText}</Txt>}
            {eigO > 0.001 && <TagPill x={P ? 40 : 480} y={P ? rowY[0] + 86 : rowY[0] + 84} text="EIGRP = advanced distance vector" o={eigO} />}
            {r1Final > 0.001 && !P && <TagPill x={480} y={rowY[0] + 14} text="RIP · EIGRP" o={1} />}
          </>)}
          {routerRow(1, <>
            {b === 3 && cardsO > 0.001 && [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]].map(([a, c], i) => {
              const x = mix(rx[a], rx[c], cards), y = rowY[1] - 26 - (Math.abs(c - a) === 2 ? 14 : 0)
              return <rect key={i} x={x - 9} y={y - 7} width={18} height={14} rx="3" fill="var(--surface)" stroke={PRI} strokeWidth="1.8" opacity={cardsO} />
            })}
            {reached > 0.001 && rx.map((x, j) => <Glow key={j} x0={x - 24} y0={rowY[1] - 24} x1={x + 24} y1={rowY[1] + 24} k={reached} rx={24} />)}
            {rx.map((x, j) => <MiniMap key={`m${j}`} x={x} y={rowY[1] + 42} o={mapsO} />)}
            {gear3 > 0.001 && rx.map((x, j) => <StoryGlyph key={`g${j}`} kind="gear" x={x + 22} y={rowY[1] - 22} s={0.6} rot={A.reduced ? 0 : t * 160} o={gear3} />)}
            {ospfO > 0.001 && <TagPill x={P ? 40 : 480} y={P ? rowY[1] + 86 : rowY[1] + 14} text="OSPF = link state" o={ospfO * (P && b > 3 ? 1 - A.p('path4', 0.4) : 1)} />}
          </>)}
          {routerRow(2, <>
            {rx.map((x, j) => (
              <g key={j}>
                <Glow x0={x - 54} y0={rowY[2] - 28} x1={x + 54} y1={rowY[2] + 28} k={ringK} rx={26} />
                <Hull rect={[x - 50, rowY[2] - 24, x + 50, rowY[2] + 24]} r={20} />
                <Txt x={x} y={rowY[2] + 7} s={19} w={800} o={asO}>{`AS ${j + 1}`}</Txt>
              </g>
            ))}
            {route4O > 0.001 && route4 < 0.999 && <TagPill x={mix(rx[0], rx[2], route4)} y={rowY[2] - 44} text="route" anchor="middle" o={route4O} />}
            {pathTag && <TagPill x={P ? rx[2] : rx[2]} y={P ? rowY[2] + 50 : rowY[2] + 48} text={pathTag} anchor={P ? 'end' : 'middle'} p={A.on('as4') ? typeP(A, 'as4', 'AS path') : 1} />}
            {bgpO > 0.001 && <TagPill x={P ? 40 : 480} y={P ? rowY[2] + 92 : rowY[2] + 50} text="BGP = path vector" o={bgpO} glow={bgpPulse} />}
          </>)}
        </g>
      )}
      {/* RIP chip on phones: the top lane */}
      {P && <TopChip P={P} text={A.on('fifteen2') ? 'RIP' : ripText} o={ripO * (1 - objO) * (1 - (b === 2 ? A.p('eigrp2', 0.3) : 0))} />}
      {P && objO > 0.001 && <TopChip P={P} text={objText} p={objP} o={objO} />}
      {P && cntText && <Txt x={40} y={rowY[0] + 86} s={19} w={800} anchor="start" fill={cntWarn ? WARN : PRI} o={1 - (b === 2 ? A.p('eigrp2', 0.3) : 0)}>{cntText}</Txt>}
      {/* b5–b6: the analogy */}
      {anO > 0.001 && (
        <g opacity={anO} data-obj="directions map">
          <StreetGrid r={D.L} g={D.gL} />
          <StreetGrid r={D.R} g={D.gR} />
          <Txt x={D.L[0] + 16} y={D.L[1] + 28} s={19} w={800} anchor="start">no map: ask for directions</Txt>
          <Txt x={D.R[0] + 16} y={D.R[1] + 28} s={19} w={800} anchor="start">everyone has the map</Txt>
          <g opacity={A.p('directions5', 0.3)}><StoryGlyph kind="car" x={carL[0]} y={carL[1]} s={1} /></g>
          {A.p('nobody5', 0.3) > 0.001 && <g opacity={A.p('nobody5', 0.3)}><MiniMap x={D.L[2] - 44} y={D.L[1] + 24} /><XBadge x={D.L[2] - 22} y={D.L[1] + 14} s={0.5} tone="neutral" /></g>}
          {personO > 0.001 && <g opacity={personO}>
            <Person x={corner[0] + 30} y={corner[1] - 24} />
            <Arw a={[corner[0] + 30 + ptDir[0] * 10, corner[1] - 42 + ptDir[1] * 6]} b={[corner[0] + 30 + ptDir[0] * 50, corner[1] - 42 + ptDir[1] * 46]} c={wrong > 0.5 ? WARN : PRI} />
          </g>}
          {bubO > 0.001 && <TagPill x={corner[0] + 70} y={corner[1] - 70} text="≈ 3 blocks" anchor="start" o={bubO} />}
          {nhO > 0.001 && <TagPill x={corner[0] - 4} y={corner[1] + 30} text="= next hop" anchor="middle" o={nhO} />}
          {mtO > 0.001 && <TagPill x={corner[0] + 70} y={corner[1] - 104} text="= metric" anchor="start" o={mtO} />}
          {rulesO > 0.001 && <TagPill x={D.L[0] + 16} y={D.L[1] + 62} text="16 = unreachable" anchor="start" o={rulesO} />}
          {loop6 > 0.001 && <g opacity={loop6}><circle cx={D.L[0] + 16 + boldW('16 = unreachable', 19) + 46} cy={D.L[1] + 62} r="13" fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="6 4" /><OkDisc x={D.L[0] + 16 + boldW('16 = unreachable', 19) + 76} y={D.L[1] + 62} o={stop6} s={0.8} /></g>}
          {carsR.map((c, i) => <g key={i} opacity={A.p('link5', 0.3, i * 0.15)}><StoryGlyph kind="car" x={c[0]} y={c[1]} s={1} /><MiniMap x={c[0]} y={c[1] - 34} o={rmO} /></g>)}
          {routesR.map((r, i) => { const k = A.p('plans5', 0.5, i * 0.3); return k > 0.001 && <path key={i} d={dOf(partialPts(r, k))} fill="none" stroke={PRI} strokeWidth="3" strokeDasharray="8 5" opacity={0.9} /> })}
          {dbO > 0.001 && <TagPill x={P ? 270 : (D.R[0] + D.R[2]) / 2} y={P ? 640 - 22 : D.R[3] + 32} text="= the same database on every router" anchor="middle" o={dbO} />}
        </g>
      )}
      {neqO > 0.001 && !P && <TopChip P={P} text="≠ where it breaks" o={neqO} warn={1} x={40} />}
      {neqO > 0.001 && P && <TopChip P={P} text="≠ where it breaks" o={neqO} warn={1} />}
      {/* b7: four metric tiles, each with a glyph the video already used, lit on its word */}
      {mcO > 0.001 && (
        <g opacity={mcO} data-obj="metric tiles">
          {MT.map(([name, metric, k], i) => {
            const [x0, y0] = MTpos(i)
            const w = P ? 236 : 200, h = P ? 210 : 260
            const cx = x0 + w / 2
            const gy = y0 + (P ? 58 : 80), ny = y0 + (P ? 116 : 150), my = y0 + (P ? 144 : 182), py = y0 + (P ? 182 : 226)
            const on = A.p(k, 0.3)
            const pk = pulseOf(A, k, 0.9)
            return (
              <g key={i}>
                <Glow x0={x0 - 5} y0={y0 - 5} x1={x0 + w + 5} y1={y0 + h + 5} k={pk} rx={16} />
                <rect x={x0} y={y0} width={w} height={h} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray={on > 0.5 ? undefined : '7 6'} opacity={mix(0.5, 1, on)} />
                <g opacity={on}>
                  {i === 0 && <g>
                    <line x1={cx - 50} y1={gy + 8} x2={cx + 50} y2={gy + 8} stroke={SEC} strokeWidth="2.6" />
                    {[-50, 0, 50].map((dx, j) => <g key={j}><circle cx={cx + dx} cy={gy + 8} r="9" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" /><Txt x={cx + dx} y={gy - 12} s={19} w={800} o={A.p(k, 0.2, 0.2 + j * 0.2)}>{j + 1}</Txt></g>)}
                  </g>}
                  {i === 1 && <g>
                    <line x1={cx - 60} y1={gy} x2={cx + 60} y2={gy} stroke={SEC} strokeWidth="3" />
                    <circle cx={cx - 60} cy={gy} r="6" fill={PRI} /><circle cx={cx + 60} cy={gy} r="6" fill={PRI} />
                    <CostCircle x={cx} y={gy} text="1" />
                  </g>}
                  {i === 2 && <g>
                    <path d={`M ${cx - 62} ${gy - 18} L ${cx + 62} ${gy - 6} L ${cx + 62} ${gy + 6} L ${cx - 62} ${gy + 18} Z`} fill={tint('var(--text-secondary)', 20)} stroke={PRI} strokeWidth="2" strokeLinejoin="round" />
                    {[0, 1, 2].map(j => <circle key={j} cx={cx - 30 + j * 30} cy={gy + 30} r="4.5" fill={PRI} opacity={0.4 + 0.2 * j} />)}
                  </g>}
                  {i === 3 && <g>
                    <line x1={cx - 56} y1={gy} x2={cx + 56} y2={gy} stroke={SEC} strokeWidth="4" strokeLinecap="round" />
                    {[-56, -28, 0, 28, 56].map(dx => <line key={dx} x1={cx + dx} y1={gy - 8} x2={cx + dx} y2={gy + 8} stroke={SEC} strokeWidth="2" />)}
                    <circle cx={cx + 28} cy={gy} r="11" fill="var(--surface)" stroke={PRI} strokeWidth="2.6" />
                  </g>}
                  <Txt x={cx} y={ny} s={22} w={900}>{name}</Txt>
                  <Txt x={cx} y={my} s={19} w={700}>{metric}</Txt>
                </g>
                {i < 3
                  ? <TagPill x={cx} y={py} text="lower = better" anchor="middle" o={lowerO} c={OK} />
                  : <TagPill x={cx} y={py} text="chosen by policy" anchor="middle" o={on} c={SEC} />}
              </g>
            )
          })}
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// 12 · ospf — OSPF, step by step (ospf-steps) + LsaCard
// ====================================================================================================================
const OSPF_SLOTS = ['router ID', 'hellos', 'LSAs → Full', 'same map', 'SPF', 'changes']
// StepTracker: n numbered dots and the current step's pill (desktop: the top lane's right half, pill end-anchored at
// (920, 46); phone: the dots centred in the top lane, the pill replacing them while pillO > 0). Before any fill the pill
// reads `empty` ("6 OSPF steps"). A local stand-in for np-1-8 FeatureTracker, whose empty pill always reads "N features".
export function stepDotsX(P, slots, fill = [], empty = '') {
  const N = slots.length
  let cur = -1
  for (let i = 0; i < N; i++) if (fill[i] > 0.001) cur = i
  const pill = cur >= 0 ? `${cur + 1} · ${slots[cur]}` : empty
  const pw = boldW(pill || ' ', 19) + 26
  return Array.from({ length: N }, (_, i) => (P ? 270 - ((N - 1) * 26) / 2 + i * 26 : 920 - pw - 20 - (N - 1 - i) * 26))
}
function StepTracker({ P, slots, fill = [], pulse = [], o = 1, pillO = 0, empty = '' }) {
  if (o <= 0.001) return null
  const N = slots.length
  let cur = -1
  for (let i = 0; i < N; i++) if (fill[i] > 0.001) cur = i
  const pill = cur >= 0 ? `${cur + 1} · ${typ(slots[cur], fill[cur])}` : empty
  const pw = boldW(pill || ' ', 19) + 26
  const dot = (x, i) => {
    const f = clamp(fill[i] || 0), hk = clamp(pulse[i] || 0)
    return (
      <g key={i}>
        {hk > 0.001 && <circle cx={x} cy={46} r={15} fill={WARN} opacity={0.35 * hk} />}
        <circle cx={x} cy={46} r="10" fill={f > 0.5 ? OK : 'var(--surface)'} stroke={f > 0.5 ? OK : SEC} strokeWidth="2" />
        {f > 0.5 && <path d={`M ${x - 5} 46 L ${x - 1.5} 50 L ${x + 5.5} 42`} fill="none" stroke="var(--background)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
      </g>
    )
  }
  if (!P) {
    const px = 920 - pw
    return (
      <g opacity={o} data-obj="step tracker">
        {Array.from({ length: N }, (_, i) => dot(px - 20 - (N - 1 - i) * 26, i))}
        {pill && <g><rect x={px} y={32} width={pw} height={28} rx="14" fill="var(--surface)" stroke={cur >= 0 ? PRI : SEC} strokeWidth="2" /><Txt x={920 - 13} y={53} s={19} w={800} anchor="end">{pill}</Txt></g>}
      </g>
    )
  }
  const x0 = 270 - ((N - 1) * 26) / 2
  const po = clamp(pillO)
  return (
    <g opacity={o} data-obj="step tracker">
      {po < 0.999 && <g opacity={1 - po}>{Array.from({ length: N }, (_, i) => dot(x0 + i * 26, i))}</g>}
      {po > 0.001 && pill && <g opacity={po}><rect x={270 - pw / 2} y={32} width={pw} height={28} rx="14" fill="var(--surface)" stroke={PRI} strokeWidth="2" /><Txt x={270} y={53} s={19} w={800}>{pill}</Txt></g>}
    </g>
  )
}
// LsaCard({ P, box, o, frameO, pulse, titleP, tiles: [0..1 × 3], mapO, tree (0..1: HQ's tree highlighted), dimHS (0..1:
// the `dimLink` line of the tiny map dims; 'HQ-South' | 'North-South'), tag }): the link-state database in the `full` layout's inner slot. Desktop: title "link-state
// database", three tiles HQ / North / South and a tiny triangle map at the right. Phone (160 wide): the title on two lines,
// three ≤ 44-wide tiles "HQ" / "N" / "S", no tiny map.
function LsaCard({ P, box, o = 1, frameO = 1, pulse = 0, titleP = 0, tiles = [], mapO = 0, tree = 0, dimHS = 0, dimLink = 'HQ-South', tag, tagO = 0 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = box
  const filled = titleP > 0.001 || tiles.some(k => k > 0.001)
  const names = P ? ['HQ', 'N', 'S'] : ['HQ', 'North', 'South']
  const tw2 = P ? 44 : 62, tg = 6
  const tx0 = P ? (x0 + x1) / 2 - (3 * tw2 + 2 * tg) / 2 : x0 + 16
  const ty = P ? y0 + 56 : y0 + 50
  const mx = x1 - 32, my = y0 + 66
  const tri = [[mx, my - 16], [mx - 18, my + 14], [mx + 18, my + 14]]
  return (
    <g opacity={o} data-obj="lsa card">
      {pulse > 0.001 && <rect x={x0 - 6} y={y0 - 6} width={x1 - x0 + 12} height={y1 - y0 + 12} rx="14" fill={WARN} opacity={0.25 * pulse} />}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill={filled ? 'var(--surface)' : 'none'} stroke={SEC} strokeWidth="2" strokeDasharray={filled ? undefined : '7 6'} opacity={frameO} />
      {titleP > 0.001 && (P
        ? <g><Txt x={(x0 + x1) / 2} y={y0 + 22} s={19} w={800}>{typ('link-state', clamp(titleP * 2))}</Txt><Txt x={(x0 + x1) / 2} y={y0 + 44} s={19} w={800}>{typ('database', clamp(titleP * 2 - 1))}</Txt></g>
        : <Txt x={x0 + 16} y={y0 + 28} s={19} w={800} anchor="start">{typ('link-state database', titleP)}</Txt>)}
      {names.map((n, i) => {
        const k = clamp(tiles[i] || 0)
        if (k <= 0.001) return null
        const x = tx0 + i * (tw2 + tg)
        return (
          <g key={i} opacity={k}>
            <rect x={x} y={ty} width={tw2} height={32} rx="6" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
            <Txt x={x + tw2 / 2} y={ty + 23} s={19} w={800}>{n}</Txt>
          </g>
        )
      })}
      {!P && mapO > 0.001 && (
        <g opacity={mapO}>
          <line x1={tri[0][0]} y1={tri[0][1]} x2={tri[1][0]} y2={tri[1][1]} stroke={tree > 0.001 ? OK : PRI} strokeWidth={2 + 1.5 * tree} />
          <line x1={tri[0][0]} y1={tri[0][1]} x2={tri[2][0]} y2={tri[2][1]} stroke={tree > 0.001 ? OK : PRI} strokeWidth={2 + 1.5 * tree} opacity={dimLink === 'HQ-South' ? 1 - 0.7 * dimHS : 1} />
          <line x1={tri[1][0]} y1={tri[1][1]} x2={tri[2][0]} y2={tri[2][1]} stroke={PRI} strokeWidth="2" opacity={(1 - 0.5 * tree) * (dimLink === 'North-South' ? 1 - 0.7 * dimHS : 1)} />
          {tri.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r="4.5" fill={PRI} />)}
        </g>
      )}
      {tag && tagO > 0.001 && <Txt x={x1 - 8} y={y0 + 24} s={19} w={800} anchor="end" o={tagO}>{tag}</Txt>}
    </g>
  )
}
// a 60 × 40 triangle map glyph (no text)
function MapGlyph({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <rect x={x - 30} y={y - 20} width={60} height={40} rx="6" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      <path d={`M ${x} ${y - 12} L ${x - 16} ${y + 12} L ${x + 16} ${y + 12} Z`} fill="none" stroke={PRI} strokeWidth="2" />
    </g>
  )
}
function OspfSteps({ A, P }) {
  const b = A.b, t = A.t
  const G = routerGeo(P, 'full')
  const at = G.at
  const cardTL = [40, 80, 330, 230], cardTR = [630, 80, 920, 230]
  const inner = P ? [190, 262, 350, 360] : [340, 248, 620, 350]
  // ---- tracker
  const fillKeys = ['id1', 'hellos2', 'three4', 'four6', 'five7', 'six8']
  const fill = fillKeys.map(k => A.p(k, 0.4))
  const tPulse = fillKeys.map(k => pulseOf(A, k, 0.9))
  tPulse[0] += pulseOf(A, 'one1', 0.9)
  const trackO = b === 0 ? A.p('steps0', 0.4) : 1
  const lastFill = fillKeys.reduce((m, k) => (A.on(k) && !A.on(k, 2.5) ? 1 : m), 0)
  // ---- top lane (desktop left half; phone one thing at a time)
  const halfO = b === 0 ? A.p('halfway0', 0.3) * (1 - A.p(P ? 'halfway0' : 'same0', 0.3, P ? 2.5 : 0)) : 0
  const vendO = b === 0 ? A.p('vendors0', 0.3) * (1 - A.p('vendors0', 0.3, 1.5)) : 0
  const stepsChipO = b === 0 ? A.p('same0', 0.3) * (1 - A.p('same0', 0.4, 3.0)) * (A.on('same0', 3.0) && !A.on('names0') ? 1 : 1) : 0
  const stepsText = A.on('six0') ? '4 steps → 6 OSPF steps' : '4 steps →'
  const capO = !P && b === 0 ? A.p('six0', 0.3) * (1 - A.p('same0', 0.4, 3.0)) : 0
  const mixO = b === 4 ? A.p('mix4', 0.3) : b === 5 ? 1 - A.p('lsas5', 0.3) : 0
  const mixText = A.on('acronym4') ? 'DR ≠ disaster recovery' : '≠'
  const openO = b === 8 ? A.p('start8', 0.3) : 0
  const phoneLaneBusy = P && (halfO > 0.001 || vendO > 0.001 || stepsChipO > 0.001 || mixO > 0.001)
  // ---- the map
  const clinK = id => pulseOf(A, 'clinics0', 0.9, { North: 0, HQ: 0.25, South: 0.5 }[id])
  const gearStill = b === 0 ? A.p('itself0', 0.3) * (1 - A.p('steps0', 0.3)) : 0
  const gearSpin = pulseOf(A, 'runs7', 1.4) + pulseOf(A, 'reruns8', 1.4)
  const routers = {}
  for (const id of ['HQ', 'North', 'South']) {
    const idKey = { HQ: 'hq1', North: 'north1', South: 'south1' }[id]
    routers[id] = {
      hi: clinK(id) + (id === 'North' ? 0 : 0),
      gear: gearStill + (id === 'HQ' ? pulseOf(A, 'runs7', 1.4) : 0) + pulseOf(A, 'reruns8', 1.4) * 0,
      sub: { HQ: '1.1.1.1', North: '2.2.2.2', South: '3.3.3.3' }[id],
      subO: A.p(idKey, 0.2),
      subP: typeP(A, idKey, '1.1.1.1'),
    }
    if (gearSpin > 0.001) routers[id].gear = Math.max(routers[id].gear, id === 'HQ' ? gearSpin : pulseOf(A, 'reruns8', 1.4))
  }
  const treeO = b === 0 ? A.p('short0', 0.6) * (1 - A.p('short0', 0.4, 1.4)) : 0
  const tr7 = b === 7 ? A.p('lowestcost7', 0.8) : b > 7 ? 1 - A.p('#8', 0.4) : 0
  const helloO = b === 2 ? A.p('ten2', 0.3) * (0.6 + 0.4 * A.p('reaches2', 0.3)) : b === 3 ? 1 : 0
  const quiet = b === 3 ? A.p('forty3', 0.3) * (1 - A.p('link3', 0.3, 0.6)) : 0
  const reset3 = b === 3 && A.on('link3', 0.6)
  const hsState = (b === 3 && A.on('forty3') && !reset3) ? 'whatif' : 'up'
  // b8's "for example" failure is North–South: HQ's best path to South doesn't use it, so the route card stays true
  const nsDown = b === 8 && A.on('fails8') && !A.on('start8')
  const fullK = i => (b === 5 ? A.p('full5', 0.3, i * 0.2) : b === 6 ? 1 - A.p('four6', 0.3) : 0)
  const hnGlow = b === 4 ? A.p('tworouter4', 0.3) * (1 - A.p('mix4', 0.3)) : 0
  const lsaP5 = b === 5 ? A.p('lsas5', 1.0, 0, x => x) : 0
  const lsaP8 = b === 8 ? A.p('lsas8', 0.8, 0, x => x) : 0
  const lsas = []
  if (lsaP5 > 0.001 && lsaP5 < 0.999) [['HQ', 'North'], ['North', 'HQ'], ['HQ', 'South'], ['South', 'HQ'], ['North', 'South'], ['South', 'North']].forEach(([f2, t2]) => lsas.push({ from: f2, to: t2, p: lsaP5 }))
  // the two LSAs leave together but arrive 0.4 s apart, so they never stack on HQ
  const lsaP8b = b === 8 ? A.p('lsas8', 0.8, 0.4, x => x) : 0
  if (lsaP8 > 0.001 && lsaP8 < 0.999) lsas.push({ from: 'North', to: 'HQ', p: lsaP8 })
  if (lsaP8b > 0.001 && lsaP8b < 0.999) lsas.push({ from: 'South', to: 'HQ', p: lsaP8b })
  const links = {
    'HQ-North': { hi: hnGlow, cost: P ? undefined : { text: 'FULL', o: fullK(0) } },
    'HQ-South': { state: hsState, cost: P ? undefined : { text: 'FULL', o: fullK(1) } },
    'North-South': { cost: P ? undefined : { text: 'FULL', o: fullK(2) }, state: nsDown ? 'down' : 'up' },
  }
  // ---- cards
  const titleO = b === 0 ? A.p('ospf0', 0.4) : b === 1 ? 1 - A.p('id1', 0.3) : 0
  const l3 = A.on('link0') ? 'open standard · link state' : 'open standard'
  const idCardO = b === 1 ? A.p('tag1', 0.3) * (1 - A.p('hand1', 0.3)) : 0
  const idLines = [
    ['router ID = its name in OSPF', 'tag1'],
    [A.on('ipv41') ? '32 bits, like an IPv4 address' : '32 bits', 'thirtytwobit1'],
    ['unset: highest loopback,', 'highest1'],
    ['else highest interface', 'interface1'],
  ]
  const pencilO = b === 1 ? A.p('hand1', 0.3) * (1 - A.p('south1', 0.3, 1.0)) : 0
  const clockO = b === 2 ? A.p('ten2', 0.3) * (P ? 1 - A.p('agree2', 0.3) : 1) : b === 3 ? (P ? 0 : 1 - A.p('forty3', 0.3)) : 0
  const areaO = b === 2 ? A.p('agree2', 0.3, P ? 0.15 : 0) : b === 3 ? 1 - A.p('forty3', 0.3) : 0
  const timO = b === 2 ? A.p('timers2', 0.3) : b === 3 ? 1 - A.p('forty3', 0.3) : 0
  const cdO = b === 3 ? A.p('forty3', 0.3, 0.15) * (1 - A.p('link3', 0.3, 0.6)) : 0
  const cdEl = b === 3 && A.on('forty3') ? (A.on('number3') ? A.since('forty3') - A.since('number3') : A.since('forty3')) : 0
  const cdHeld = Math.max(0, 40 - Math.floor(Number.isFinite(cdEl) ? cdEl : 0))
  // the countdown runs to «number», holds, then on «quiet» fast-forwards to 0: the neighbor is declared down
  const cdFF = b === 3 ? A.p('quiet3', 0.9, 0, x => x) : 0
  const cdN = Math.round(cdHeld * (1 - cdFF))
  // the pill keeps the number the narration holds on to; the countdown runs on a dim line under it
  const cdText = A.on('interval3') ? 'dead interval · 40 s' : 'dead 40 s'
  const cdLine = cdN === 0 ? 'waiting… 0 s → neighbor down' : `waiting… ${cdN} s left`
  const downQ = b === 3 ? A.p('declared3', 0.3) * (1 - A.p('link3', 0.3, 0.6)) : 0
  const cdPulse = pulseOf(A, 'number3', 1.0)
  // DR inset
  const insO = b === 4 ? A.p('ethernet4', 0.4) * (1 - A.p('tworouter4', 0.4)) : 0
  const IC = P ? [270, 345] : [480, 316]
  const IR = P ? 88 : 96
  const IBOX = P ? [24, 200, 516, 470] : [300, 160, 660, 440]
  const savesO = b === 4 ? A.p('saves4', 0.3) * (1 - A.p('tworouter4', 0.4)) : 0
  const angs = [-90, -18, 54, 126, 198]
  const rPts = angs.map(a => [IC[0] + IR * Math.cos((a * Math.PI) / 180), IC[1] + IR * Math.sin((a * Math.PI) / 180) * (P ? 1.05 : 1)])
  const drO = A.p('designated4', 0.3), bdrO = A.p('backup4', 0.3)
  const tangleO = b === 4 ? A.p('many4', 0.4) * (1 - A.p('dr4', 0.4)) + 0.6 * pulseOf(A, 'every4', 0.5) : 0
  const swapsP = b === 4 ? A.p('swaps4', 1.2, 0, x => x) : 0
  const swapsO = b === 4 ? A.p('swaps4', 0.2) * (1 - A.p('dr4', 0.3)) : 0
  const drLines = b === 4 ? A.p('dr4', 0.4) : 0
  const fullDrO = b === 4 ? A.p('shows4', 0.3) * (1 - A.p('mix4', 0.3)) : 0
  const fullDrText = A.on('elected4') ? 'FULL · DR · elected anyway' : 'FULL · DR'
  // LSA card (b5)
  const lsaCardO = b === 5 ? A.p('describes5', 0.3) : b === 6 ? 1 : b === 7 ? 1 - A.p('dijkstras7', 0.3) : 0
  const costTxt = A.on('costs5') ? ' · cost ?' : ''
  // inner LsaCard
  const lcO = b === 9 ? 1 - A.p('neighbors9', 0.3) : 1
  const tiles = [0, 1, 2].map(i => A.p('same6', 0.3, i * 0.2))
  const lcTitle = typeP(A, 'database6', 'link-state database')
  const lcMap = A.p('complete6', 0.4)
  const mapsO = b === 6 ? A.p('links6', 0.3) : b === 7 ? 1 - A.p('five7', 0.3) : 0
  // b7
  const dijO = b === 7 ? A.p('dijkstras7', 0.3, 0.15) * (P ? 1 - A.p('o7', 0.3) : 1) : b === 8 ? (P ? 0 : 1 - A.p('six8', 0.3)) : 0
  const treeK = b === 7 ? A.p('map7', 0.3) : b === 8 ? 1 - A.p('fails8', 0.3) : 0
  const routeO = b === 7 ? A.p('o7', 0.3, P ? 0.15 : 0) : b === 8 ? 1 : b === 9 ? (P ? 1 - A.p('neighbors9', 0.3) : 1) : 0
  const routeP = b === 7 ? A.p('o7', 0.8, 0.1, x => x) : 1
  const route = P
    ? { P, form: 'line', x: 24, y: 524, w: 492, h: 70, title: "HQ's route to South", rows: [{ code: 'O', prefix: '10.2.0.1/32', ad: 110, metric: 2, via: '172.16.2.2', p: routeP }] }
    : { P, form: 'split', x: 40, y: 80, w: 290, title: "HQ's route to South", rows: [{ code: 'O', prefix: '10.2.0.1/32', ad: 110, metric: 2, via: '172.16.2.2', p: routeP }] }
  // b8
  const frameO = b === 8 ? A.p('fails8', 0.4) * (1 - A.p('start8', 0.4)) : 0
  const swO = b === 8 ? A.p('seconds8', 0.3) * (1 - A.p('start8', 0.3, 0.6)) : 0
  const unchO = b === 8 ? A.p('seconds8', 0.3, 0.3) * (1 - A.p('start8', 0.3)) : 0
  // b9 «fit»: the six tracker dots bracketed into the four steps
  const GROUPS = [[0, 1, 'find', 'ids9'], [2, 2, 'exchange', 'dr9'], [3, 4, 'calculate', 'map9'], [5, 5, 'check', 'changes9']]
  const dotX = stepDotsX(P, OSPF_SLOTS, fill, '6 OSPF steps')
  const labX = P ? [120, 210, 315, 420] : [620, 710, 805, 890]
  // b9 strip
  const stripO = b === 9 ? A.p('neighbors9', 0.3) : 0
  const strip = [['1 · hellos → neighbors', 'neighbors9'], ['2 · LSAs', 'lsas9'], ['3 · same database', 'map9'], ['4 · SPF', 'calculation9']]
  const stripGlow = pulseOf(A, 'order9', 1.0) + pulseOf(A, 'recap9', 1.0)
  const numPulse = pulseOf(A, 'sequence9', 0.8)
  // phone lower-band text card helper
  const lowCard = ({ o, lines, y0 = 524, h }) => (o > 0.001 ? (
    <g opacity={o}>
      <rect x={24} y={y0} width={492} height={h ?? 22 + lines.length * 30} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {lines.map(([txt, p, w = 800], i) => p > 0.001 && <Txt key={i} x={40} y={y0 + 30 + i * 30} s={19} w={w} anchor="start">{typ(txt, p)}</Txt>)}
    </g>
  ) : null)
  const hsL = G.link('HQ', 'South')
  const downAt = [mix(hsL.a[0], hsL.b[0], 0.86) + hsL.out[0] * 30, mix(hsL.a[1], hsL.b[1], 0.86) + hsL.out[1] * 30]
  return (
    <g data-obj="ospf-steps">
      {frameO > 0.001 && <g opacity={frameO}>
        <rect x={P ? 24 : 30} y={P ? 70 : 66} width={P ? 492 : 900} height={P ? 446 : 462} rx="18" fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="10 7" />
        <Txt x={P ? 40 : 904} y={P ? 94 : 94} s={19} w={800} anchor={P ? 'start' : 'end'} fill={WARN}>for example</Txt>
      </g>}
      <LsaCard P={P} box={inner} o={lcO} frameO={b < 5 ? 0 : b === 5 ? A.p('full5', 0.4) : 1} titleP={lcTitle} tiles={tiles} mapO={lcMap} tree={treeK} dimLink="North-South" dimHS={b === 8 ? A.p('updates8', 0.4) * (1 - A.p('start8', 0.3)) : 0} tag={P ? '×3' : undefined} tagO={P ? mapsO : 0} />
      <g opacity={1 - 0.8 * insO}>
      <ClinicRouters P={P} t={t} reduced={A.reduced} layout="full" routers={routers}
        lans={{ HQ: { text: '10.0.0.0/24' }, North: { text: '10.1.0.0/22' }, South: { text: '10.2.0.0/24' } }}
        links={links}
        hellos={helloO > 0.001 ? { 'HQ-North': helloO, 'HQ-South': helloO * (1 - quiet), 'North-South': helloO } : undefined}
        traces={[
          { via: ['HQ', 'North'], p: Math.max(treeO > 0 ? A.p('short0', 0.6) : 0, tr7), o: Math.max(treeO, tr7), tone: 'ok' },
          { via: ['HQ', 'South'], p: Math.max(treeO > 0 ? A.p('short0', 0.6) : 0, tr7), o: Math.max(treeO, tr7), tone: 'ok' },
        ]}
        lsas={lsas}>
        {pencilO > 0.001 && <StoryGlyph kind="pencil" x={at.HQ[0] + (P ? 30 : 36)} y={at.HQ[1] - (P ? 26 : 30)} s={0.9} o={pencilO} />}
        {!P && areaO > 0.001 && <LinkChip x={270} y={277} anchor="end" text="area 0 = area 0 ✓" o={areaO} />}
        {!P && timO > 0.001 && <LinkChip x={240} y={311} anchor="end" text="10 / 40 ✓" o={timO} />}
        {!P && cdO > 0.001 && <g><Glow x0={634} y0={177} x1={650 + boldW(cdText, 19) + 34} y1={215} k={cdPulse} rx={18} /><LinkChip x={640} y={196} anchor="start" text={cdText} o={cdO} warn={1} /><Txt x={648} y={238} s={19} w={700} anchor="start" fill={cdN === 0 ? WARN : SEC} o={cdO}>{cdLine}</Txt></g>}
        {downQ > 0.001 && <Lt x={downAt[0]} y={downAt[1]} s={19} w={800} anchor="start" fill={WARN} o={downQ}>down?</Lt>}
        {!P && fullDrO > 0.001 && <LinkChip x={270} y={277} anchor="end" text="FULL · DR" o={fullDrO} />}
        {!P && fullDrO > 0.001 && <Lt x={255} y={313} s={19} w={700} anchor="end" o={fullDrO * A.p('elected4', 0.3)}>elected anyway</Lt>}
        {P && [0, 1, 2].map(i => { const id = LINK_IDS_A[i]; const c = G.chipAt(id, 'text'); return fullK(i) > 0.001 && <LinkChip key={id} x={c[0]} y={c[1]} text="FULL" o={fullK(i)} /> })}
        {!P && mapsO > 0.001 && <g opacity={mapsO}><MapGlyph x={100} y={330} /><MapGlyph x={860} y={330} /><Txt x={100} y={372} s={19} w={800}>same map</Txt><Txt x={860} y={372} s={19} w={800}>same map</Txt></g>}
      </ClinicRouters>
      </g>
      {/* desktop cardTL: title card → route card */}
      {!P && titleO > 0.001 && (
        <g opacity={titleO} data-obj="ospf title">
          <rect x={cardTL[0]} y={cardTL[1]} width={290} height={150} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <Txt x={60} y={112} s={22} w={900} anchor="start">OSPF</Txt>
          <Txt x={60} y={140} s={19} w={800} anchor="start">{typ('Open Shortest Path First', typeP(A, 'ospf0', 'Open Shortest Path First', 0.8))}</Txt>
          <Txt x={60} y={168} s={19} w={700} anchor="start" o={A.p('openstandard0', 0.3)}>{typ(l3, A.on('link0') ? 1 : typeP(A, 'openstandard0', 'open standard'))}</Txt>
          {vendO > 0.001 && <g opacity={vendO}>{[0, 1, 2].map(i => <g key={i}><Dev type="router" x={86 + i * 56} y={204} s={0.5} stroke={i === 1 ? WARN : i === 2 ? 'var(--accent-blue)' : undefined} /></g>)}<OkDisc x={262} y={204} s={0.8} /></g>}
        </g>
      )}
      {P && lowCard({ o: titleO, lines: [['OSPF · Open Shortest Path First', typeP(A, 'ospf0', 'OSPF · Open Shortest Path First', 0.4)], [l3, A.p('openstandard0', 0.3), 700]] })}
      <g opacity={routeO}><RouteTable {...route} /></g>
      {unchO > 0.001 && <g opacity={unchO}><OkDisc x={P ? 52 : 318} y={P ? 612 : 138} s={0.8} /><Txt x={P ? 72 : 56} y={P ? 618 : 206} s={19} w={700} anchor="start" fill={SEC}>{"HQ's route: unchanged"}</Txt></g>}
      {b === 9 && GROUPS.map(([a, c, label, key], i) => {
        const k = A.p('fit9', 0.3, i * 0.15)
        if (k <= 0.001) return null
        const x0 = dotX[a] - 10, x1 = dotX[c] + 10, cx = (x0 + x1) / 2
        const pk = pulseOf(A, key, 1.0)
        return (
          <g key={i} opacity={k} data-obj="step bracket">
            <path d={`M ${x0} 60 L ${x0} 66 L ${mix(x0, x1, k)} 66 L ${mix(x0, x1, k)} 60`} fill="none" stroke={SEC} strokeWidth="2" />
            <line x1={cx} y1={66} x2={labX[i]} y2={72} stroke={SEC} strokeWidth="1.5" />
            <Glow x0={labX[i] - boldW(label, 19) / 2 - 6} y0={72} x1={labX[i] + boldW(label, 19) / 2 + 6} y1={96} k={pk} rx={10} />
            <Txt x={labX[i]} y={90} s={19} w={700} fill={SEC}>{label}</Txt>
          </g>
        )
      })}
      {swO > 0.001 && <StoryGlyph kind="stopwatch" x={P ? 490 : 354} y={P ? 546 : 98} s={0.9} rot={A.p('seconds8', 0.6) * 90} o={swO} />}
      {/* cardTR / phone lower band: one thing at a time */}
      {!P && idCardO > 0.001 && (
        <g opacity={idCardO} data-obj="router id card">
          <rect x={cardTR[0]} y={cardTR[1]} width={290} height={150} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          {idLines.map(([txt, k], i) => <Txt key={i} x={646} y={112 + i * 30} s={19} w={i ? 700 : 800} anchor="start" o={A.p(k, 0.2)}>{typ(txt, k === 'thirtytwobit1' && A.on('ipv41') ? 1 : typeP(A, k, txt))}</Txt>)}
        </g>
      )}
      {P && lowCard({ o: idCardO, lines: [[idLines[0][0], typeP(A, 'tag1', idLines[0][0])], A.on('highest1') ? [A.on('interface1') ? 'unset: highest loopback, else interface' : idLines[2][0], 1, 700] : [idLines[1][0], A.p('thirtytwobit1', 0.3), 700]] })}
      {clockO > 0.001 && (P
        ? lowCard({ o: clockO, lines: [['every 10 s', 1], ['to 224.0.0.5', A.p('addr2', 2.0, 0, x => x), 700]] })
        : <g opacity={clockO}>
          <rect x={cardTR[0]} y={cardTR[1]} width={290} height={96} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <StoryGlyph kind="stopwatch" x={660} y={112} s={0.9} />
          <Txt x={686} y={120} s={19} w={800} anchor="start">every 10 s</Txt>
          <Txt x={686} y={154} s={19} w={700} anchor="start" o={A.p('addr2', 0.3)}>{typ('to 224.0.0.5', A.p('addr2', 2.0, 0, x => x))}</Txt>
        </g>)}
      {P && areaO > 0.001 && <TagPill x={270} y={560} text="area 0 = area 0 ✓" anchor="middle" o={areaO} />}
      {P && timO > 0.001 && <TagPill x={270} y={598} text="10 / 40 ✓" anchor="middle" o={timO} />}
      {P && cdO > 0.001 && <TagPill x={270} y={560} text={cdText} anchor="middle" warn={1} o={cdO} glow={cdPulse} />}
      {P && cdO > 0.001 && <Txt x={270} y={598} s={19} w={700} fill={cdN === 0 ? WARN : SEC} o={cdO}>{cdLine}</Txt>}
      {insO > 0.001 && (
        <g opacity={insO} data-obj="dr inset">
          <rect x={IBOX[0]} y={IBOX[1]} width={IBOX[2] - IBOX[0]} height={IBOX[3] - IBOX[1]} rx="14" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          {rPts.map((q, i) => <line key={`s${i}`} x1={IC[0]} y1={IC[1]} x2={q[0]} y2={q[1]} stroke={SEC} strokeWidth="2" />)}
          {tangleO > 0.001 && rPts.map((q, i) => rPts.slice(i + 1).map((r, j) => <line key={`t${i}${j}`} x1={q[0]} y1={q[1]} x2={r[0]} y2={r[1]} stroke={WARN} strokeWidth="1.6" strokeDasharray="4 4" opacity={tangleO} />))}
          {swapsO > 0.001 && rPts.map((q, i) => rPts.slice(i + 1).map((r, j) => <rect key={`c${i}${j}`} x={mix(q[0], r[0], swapsP) - 5} y={mix(q[1], r[1], swapsP) - 4} width={10} height={8} rx="2" fill={PRI} opacity={swapsO} />))}
          {drLines > 0.001 && rPts.slice(1).map((q, i) => <g key={`d${i}`} opacity={drLines}><line x1={q[0]} y1={q[1]} x2={rPts[0][0]} y2={rPts[0][1]} stroke={PRI} strokeWidth="2.2" />{i > 0 && <line x1={q[0]} y1={q[1]} x2={rPts[1][0]} y2={rPts[1][1]} stroke={PRI} strokeWidth="1.8" strokeDasharray="5 4" />}</g>)}
          {rPts.map((q, i) => <Dev key={`r${i}`} type="router" x={q[0]} y={q[1]} s={0.6} />)}
          <TagPill x={rPts[0][0] + 24} y={rPts[0][1] - 4} text="DR" anchor="start" o={drO} w={44} />
          <TagPill x={rPts[1][0] + 24} y={rPts[1][1]} text="BDR" anchor="start" o={bdrO} w={56} />
          <Txt x={IBOX[0] + 16} y={IBOX[1] + 28} s={19} w={800} anchor="start">one Ethernet network</Txt>
          <rect x={IC[0] - 22} y={IC[1] - 10} width={44} height={20} rx="4" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
        </g>
      )}
      {savesO > 0.001 && <TagPill x={P ? 270 : 480} y={P ? 500 : 470} text="fewer exchanges ✓" anchor="middle" o={savesO} c={OK} />}
      {P && fullDrO > 0.001 && <TagPill x={270} y={560} text={fullDrText} anchor="middle" o={fullDrO} />}
      {lsaCardO > 0.001 && (P
        ? lowCard({ o: lsaCardO * (b === 6 ? 1 - A.p('four6', 0.3) : 1), lines: [["HQ's links:", 1], [`to North${costTxt}`, A.p('links5', 0.3), 700], [`its LAN${costTxt}`, A.p('networks5', 0.3), 700]] })
        : <g opacity={lsaCardO}>
          <rect x={cardTR[0]} y={cardTR[1]} width={290} height={120} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
          <StoryGlyph kind="envelope" x={662} y={110} s={0.8} />
          <Txt x={688} y={117} s={19} w={800} anchor="start">{"HQ's links:"}</Txt>
          <Txt x={656} y={150} s={19} w={700} anchor="start" o={A.p('links5', 0.3)}>{`to North${costTxt}`}</Txt>
          <Txt x={656} y={180} s={19} w={700} anchor="start" o={A.p('networks5', 0.3)}>{`its LAN${costTxt}`}</Txt>
        </g>)}
      {dijO > 0.001 && (P ? <TagPill x={270} y={560} text="SPF = Dijkstra" anchor="middle" o={dijO} /> : <TagPill x={640} y={110} text="SPF = Dijkstra" o={dijO} />)}
      {P && openO > 0.001 && <TagPill x={270} y={616} text="the opening ↺" anchor="middle" o={openO} />}
      {stripO > 0.001 && (() => {
        const bx = P ? [24, 520, 516, 640] : [340, 248, 620, 360]
        const y0 = P ? 548 : 276, pitch = P ? 26 : 24
        return (
          <g opacity={stripO} data-obj="order strip">
            <Glow x0={bx[0] - 4} y0={bx[1] - 4} x1={bx[2] + 4} y1={bx[3] + 4} k={stripGlow} rx={14} />
            <rect x={bx[0]} y={bx[1]} width={bx[2] - bx[0]} height={bx[3] - bx[1]} rx="12" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
            {strip.map(([txt, k], i) => <g key={i} opacity={A.p(k, 0.25)}>{numPulse > 0.001 && <circle cx={bx[0] + 22} cy={y0 + i * pitch - 7} r={11} fill={WARN} opacity={0.35 * numPulse} />}<Txt x={bx[0] + 16} y={y0 + i * pitch} s={19} w={800} anchor="start">{txt}</Txt></g>)}
          </g>
        )
      })()}
      {/* top lane */}
      <StepTracker P={P} slots={OSPF_SLOTS} fill={fill} pulse={tPulse} o={trackO * (phoneLaneBusy ? 0 : 1)} pillO={P ? lastFill : 0} empty="6 OSPF steps" />
      {capO > 0.001 && <Txt x={920} y={84} s={19} w={700} anchor="end" fill={SEC} o={capO}>neighbors · exchange · calculate · keep checking</Txt>}
      <TopChip P={P} text="½ · halfway" o={halfO} />
      {P && vendO > 0.001 && <g opacity={vendO}>{[0, 1, 2].map(i => <Dev key={i} type="router" x={220 + i * 40} y={46} s={0.45} stroke={i === 1 ? WARN : i === 2 ? 'var(--accent-blue)' : undefined} />)}<OkDisc x={350} y={46} s={0.8} /></g>}
      <TopChip P={P} text={stepsText} o={stepsChipO} glow={pulseOf(A, 'names0', 0.9)} />
      <TopChip P={P} text={mixText} o={mixO} warn={1} />
      {!P && <TopChip P={P} text="the opening ↺" o={openO} />}
    </g>
  )
}
const LINK_IDS_A = ['HQ-North', 'HQ-South', 'North-South']

registerAnims({
  'link-fails': LinkFails,
  'route-table-intro': RouteTableIntro,
  'route-sources': RouteSources,
  'route-line': RouteLineScene,
  'static-routes': StaticRoutes,
  'floating-static': FloatingStatic,
  'dyn-steps': DynSteps,
  'proto-families': ProtoFamilies,
  'ospf-steps': OspfSteps,
})
