'use client'
// Chapter 2.2 (switching technologies and features) shared drawings, used by BOTH parts. Source of truth:
// docs/video-plans/network-plus-2-2.md (APPROVED v2.2), "Shared drawings — np-2-2.js" (Part 1's one spec) plus every [P2]
// option of docs/video-plans/network-plus-2-2b.md (APPROVED v2.2), "Shared drawings: Part 2's extensions" (R4–R6). Every
// [P2] option is default-off. The scenes live in np-2-2a.js … np-2-2e.js and import these, so a callback is literally the
// same picture. Every drawing is presentational: it takes opacities / progress values (0..1) that the scene computes from
// its cues, and never reads cues itself (`t` is only a clock for moving dashes, riding chips and the storm's orbit).
// - WallJack: a 28 × 22 wall-jack glyph (no text)
// - CoreMap + coreGeo: headquarters' CoreSW world (Lab 31) in `desk` and `core` layouts, with geometry overrides
//   ('svi' = Part 1's left-shifted core for svi-route / svi-up, 'edge' = Part 2's edge scene, or an object)
// - FrameBar + frameBarGeo: an Ethernet frame as labelled cells (NOT to scale), the 802.1Q tag sliding in, the size sums,
//   and Part 2's MTU bracket, total bracket and the to-scale jumbo row
// - SwitchPair + pairGeo: BldgSW and BldgSW2 (Lab 30) on one trunk (Part 1, geometry 'p1') or two (Part 2, 'p2'), with
//   end tags, hulls, label lanes (ports, roles, costs), the Po1 bundle, riding chips, the storm's copies, the router stub,
//   the what-if frame and the icon-only `mini` form
// - DoubleTagFrame: TagFrame's drawing COPIED (np-2-1d.js, not edited) with two tag cells, outer and inner
// Reused from earlier chapters as they are: np-2-1d Tag (pills; y = the pill's vertical centre) and TagFrame, np-2-1
// CostCircle, np-1-6 Dev / Hull / Lt / L3Badge, np-1-2 Glyph (`deskphone`) and Pkt, KIT Chip / Check / XBadge.
// Colours (both parts): red only for a fault the narration names (`fault`, `red`, `errdisabled`, `badge`); amber = this
// changes / a trap / a what-if (`warn`, `cut`, `whatIf`); neutral ✕ = blocked or excluded by design (`blocked`, `stop`).
// VLANs are told apart by labels and dashed hulls, never by hue. Never scale text: device `s` scales icons only; labels
// are ≥ 20 desktop / ≥ 19 phone units, drawn with a background halo (np-1-6 Lt) so a link passing behind never cuts a word.
import { KIT } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Dev, Hull, Lt, L3Badge, partialPts, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { CostCircle } from '@/components/guide/lessonAnims/np-2-1'
import { Tag } from '@/components/guide/lessonAnims/np-2-1d'

const { Txt, Chip, Check, XBadge, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)'
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
const monoW = (text, s = 19) => String(text ?? '').length * s * 0.6
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const pathLen = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0)
// a soft "glow" fill behind a box (≥ 0.4 s soft fill + a 2–4 % halo pop, never a colour change alone)
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.04 * clamp(k)
  const cx = x + w / 2, cy = y + h / 2
  const W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}
// a part of a polyline between fractions a and b
function slicePts(pts, a, b) {
  const A = clamp(a), B = clamp(b)
  if (B <= A) return null
  const head = partialPts(pts, B)
  const L = pathLen(head)
  if (L <= 0) return null
  const cut = A * pathLen(pts)
  const out = []
  let d = 0
  for (let i = 1; i < head.length; i++) {
    const s = Math.hypot(head[i][0] - head[i - 1][0], head[i][1] - head[i - 1][1])
    if (d + s >= cut) {
      if (!out.length) { const k = s ? (cut - d) / s : 0; out.push([mix(head[i - 1][0], head[i][0], k), mix(head[i - 1][1], head[i][1], k)]) }
      out.push(head[i])
    }
    d += s
  }
  return out.length > 1 ? out : null
}
const unitAt = (pts, q) => {
  const a = pointAlong(pts, Math.max(0, q - 0.01)), b = pointAlong(pts, Math.min(1, q + 0.01))
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
}

// ---------- Wire: one link as a polyline ----------
// pts; p (drawn from the start); hi (amber glow); flow (moving dashes; dir 1 = start → end); dashed (0..1, cross-fades to
// dashes); warn (0..1, the line turns amber); red (0..1, the line flashes red: a fault); cut (0..1, an amber what-if gap at
// cutAt with two short slashes); fault (0..1, a red ✕ at faultAt: a fault); stop (0..1, a neutral ✕ at stopAt: by design);
// pulse (0..1, a bright stretch travelling start → end once); thick (0..1, 5-unit cable); ghost (0..1, a faint dashed line)
function Wire({ pts, t = 0, reduced, o = 1, p = 1, hi = 0, flow = 0, dir = 1, dashed = 0, warn = 0, red = 0, cut = 0, cutAt = 0.5, fault = 0, faultAt = 0.5, stop = 0, stopAt = 0.5, stopS = 0.75, pulse = 0, thick = 0, ghost = 0, w = 3, faint = 0 }) {
  if (!pts || o <= 0.001 || p <= 0.001) return null
  const L = pathLen(pts) || 1
  const shown = partialPts(pts, p)
  const sw = mix(w, 5, clamp(thick))
  const base = warn > 0.5 || cut > 0.5 ? WARN : SEC
  const dash = dashed > 0.5 || cut > 0.5 || ghost > 0.5 ? (ghost > 0.5 ? '6 7' : '9 7') : undefined
  const off = reduced ? 0 : -((t * 40) % 16) * dir
  const g = cut > 0.001 ? 12 / L : 0
  const segs = cut > 0.001 ? [slicePts(shown, 0, Math.min(p, cutAt - g) / p), cutAt + g < p ? slicePts(shown, (cutAt + g) / p, 1) : null].filter(Boolean) : [shown]
  const pk = pulse > 0.001 && pulse < 0.999 ? slicePts(shown, Math.max(0, pulse - 0.22), pulse) : null
  const at = (q) => pointAlong(pts, q)
  const cutP = cut > 0.001 ? at(cutAt) : null
  const cu = cut > 0.001 ? unitAt(pts, cutAt) : null
  return (
    <g opacity={o * (ghost > 0.5 ? 0.75 : 1) * (1 - 0.65 * clamp(faint))}>
      {hi > 0.001 && <path d={dOf(shown)} fill="none" stroke={WARN} strokeWidth={sw + 9} strokeLinecap="round" strokeLinejoin="round" opacity={0.35 * clamp(hi)} />}
      {segs.map((s, i) => <path key={i} d={dOf(s)} fill="none" stroke={base} strokeWidth={ghost > 0.5 ? 2 : sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />)}
      {red > 0.001 && <path d={dOf(shown)} fill="none" stroke={FAULT} strokeWidth={sw + 1} strokeLinecap="round" strokeLinejoin="round" opacity={clamp(red)} />}
      {flow > 0.001 && <path d={dOf(shown)} fill="none" stroke={PRI} strokeWidth="3" strokeDasharray="7 9" strokeDashoffset={off} opacity={clamp(flow)} />}
      {pk && <path d={dOf(pk)} fill="none" stroke={PRI} strokeWidth={sw + 2.5} strokeLinecap="round" opacity={Math.sin(Math.PI * pulse)} />}
      {cutP && [-1, 1].map(sgn => {
        const cx = cutP[0] + cu[0] * sgn * 11, cy = cutP[1] + cu[1] * sgn * 11
        const nx = -cu[1], ny = cu[0]
        return <line key={sgn} x1={cx - nx * 9 - cu[0] * 4} y1={cy - ny * 9 - cu[1] * 4} x2={cx + nx * 9 + cu[0] * 4} y2={cy + ny * 9 + cu[1] * 4} stroke={WARN} strokeWidth="3" strokeLinecap="round" opacity={clamp(cut)} />
      })}
      {fault > 0.001 && (() => { const q = at(faultAt); return <XBadge x={q[0]} y={q[1]} s={0.75} o={clamp(fault)} /> })()}
      {stop > 0.001 && (() => { const q = at(stopAt); return <XBadge x={q[0]} y={q[1]} s={stopS} o={clamp(stop)} tone="neutral" /> })()}
    </g>
  )
}

// a centred label's x, kept 24 units inside the frame (phones 540 wide, desktop 960)
const clampMid = (P, x, w) => Math.min((P ? 512 : 932) - w / 2, Math.max(28 + w / 2, x))
// A label (19 / 700, background halo) with typing, an amber glow and a ring. anchor start | middle | end.
function Label({ x, y, text, o = 1, p = 1, hi = 0, ring = 0, anchor = 'start', s = 19, w = 700, mono, fill = PRI }) {
  if (o <= 0.001 || text == null || text === '') return null
  const W = mono ? monoW(text, s) : boldW(text, s)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o}>
      {glowR(x0 - 4, y - s * 0.95, W + 8, s * 1.25, hi, 6)}
      {ring > 0.001 && <rect x={x0 - 7} y={y - s - 3} width={W + 14} height={s + 12} rx={(s + 12) / 2} fill="none" stroke={PRI} strokeWidth="2.2" opacity={clamp(ring)} />}
      <Lt x={x} y={y} s={s} w={w} anchor={anchor} mono={mono} fill={fill}>{typ(text, p)}</Lt>
    </g>
  )
}

// ====================================================================================================================
// WallJack
// ====================================================================================================================
// WallJack({ x, y, o = 1, hi = 0, s = 1 }): a 28 × 22 rounded box with an RJ45 slot, no text; x, y = its centre
export function WallJack({ x, y, o = 1, hi = 0, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="wall jack">
      {hi > 0.001 && <rect x={x - 20 * s * (1 + 0.04 * hi)} y={y - 17 * s * (1 + 0.04 * hi)} width={40 * s * (1 + 0.04 * hi)} height={34 * s * (1 + 0.04 * hi)} rx={9 * s} fill={WARN} opacity={0.32 * clamp(hi)} />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x="-14" y="-11" width="28" height="22" rx="4" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" />
        <path d="M -7 -5 L 7 -5 L 7 3 L 3 3 L 3 6 L -3 6 L -3 3 L -7 3 Z" fill="var(--background)" stroke={SEC} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
    </g>
  )
}

// ====================================================================================================================
// coreGeo + CoreMap
// ====================================================================================================================
// coreGeo(P, layout = 'core', overrides) → { layout, P, nodes: { id: { type, x, y, s, half: [hw, hh], name: [x, y, anchor],
//   addr: [x, y, anchor], sub: [x, y, anchor] } }, links: { fa1 | fa2 | fa3 | fa4 | pcport: [[x, y], …] }, portTag: { fa1 …
//   fa4: [x, y, anchor] } (Part 1's spots: 30 % along the link from CoreSW, start-anchored 12 right of it; desk: Fa0/3
//   at (312, 196) / phone (162, 190)), portTagDevice: { … } (Part 2's `portTagAt: 'device'` spots, under the names),
//   portTag2dy (the second line's offset), svi: { v10 | v20 | v50: [x0, y0, x1, y1] } (+ sviAddr on phones: [x, y] of the
//   address line under each box), vlan50Box: { rect, lines: [[x, y], [x, y]] } (desk), pool: [[x, y], [x, y]] (the pool-tag
//   slot, start-anchored), hulls: { d10: [rects], d50: [rect] }, hullLabel: { d10 | d50: [x, y, anchor] }, zoom: { cx, cy,
//   r, leader: [[x, y], [x, y]] }, jack: [x, y] (on fa3), jack4: [x, y], outline (desk: the desk's dashed rect), l3: [x, y],
//   fileTag: [[x, y, anchor], [x, y, anchor]], stateCard: [x0, y0, x1, y1], cross: [x, y] (the fa4 "crossover" tag) }.
// Layouts: `desk` (Part 1's open and voice: CoreSW, the IP phone, LobbyPC on the phone's PC port), `core` (Part 2's
// default: CoreSW over StaffPC2 / ExamPC2 / the phone (LobbyPC under it) / RogueSW). overrides: 'svi' (Part 1's svi-route
// and svi-up: CoreSW (340, 150), StaffPC2 (140, 360), ExamPC2 (320, 360), the phone slot (500, 360), SVI boxes 170 wide at
// x 150 / 340 / 530, y 70–122), 'edge' (Part 2's edge scene: LobbyPC beside the phone (700, 360); on phones LobbyPC
// (300, 440) on an L-shaped link and the jack / RogueSW at (466, 330)), or an object { at: { id: [x, y] }, … } merged last.
const CORE_IDS = ['CoreSW', 'StaffPC2', 'ExamPC2', 'Phone', 'LobbyPC', 'RogueSW']
const CORE_NAMES = { CoreSW: 'CoreSW', StaffPC2: 'StaffPC2', ExamPC2: 'ExamPC2', Phone: 'IP phone', LobbyPC: 'LobbyPC', RogueSW: 'RogueSW' }
const PHONE_HALF = [18, 14] // Glyph `deskphone`, unscaled
// in `core` the phone glyph (taller than a PC icon) sits 6 units above its row (desktop 7 on the phone layout), so its
// base clears the names at y 402 / 368
const PH_Y = (y, P) => y - (P ? 7 : 6)
function halfOfNode(n) {
  if (n.type === 'phone') return [PHONE_HALF[0] * n.s, PHONE_HALF[1] * n.s]
  if (n.type === 'jack') return [14 * n.s, 11 * n.s]
  if (n.type === 'switch') return [54 * n.s, 20 * n.s]
  return [32 * n.s, 26 * n.s]
}
export function coreGeo(P, layout = 'core', overrides) {
  const ov = typeof overrides === 'string' ? { preset: overrides } : overrides || {}
  const N = (type, x, y, s) => ({ type, x, y, s })
  let nodes, svi, sviAddr = null, extra = {}
  if (layout === 'desk') {
    nodes = P
      ? { CoreSW: N('switch', 150, 120, 0.8), Phone: N('phone', 150, 300, 2), LobbyPC: N('pc', 380, 300, 0.9) }
      : { CoreSW: N('switch', 300, 130, 1), Phone: N('phone', 300, 330, 2.2), LobbyPC: N('pc', 480, 330, 1) }
    extra = P ? {
      names: { CoreSW: [150, 160, 'middle'], Phone: [150, 344, 'middle'], LobbyPC: [380, 344, 'middle'] },
      addrY: 368, outline: [70, 240, 490, 420], jack: [150, 240], portTag: { fa3: [162, 190, 'start'] },
      vlan50: { rect: [198, 90, 0, 148], lines: [[206, 112], [206, 138]] }, pool: [[380, 112], [380, 138]],
      hulls: { d10: [[302, 266, 458, 404]], d50: [[82, 260, 218, 404]] }, hullLabel: { d10: [380, 392, 'middle'], d50: [150, 392, 'middle'] },
      zoom: { cx: 150, cy: 522, r: 70, leader: [[150, 452], [150, 330]] }, l3: [86, 120],
    } : {
      names: { CoreSW: [300, 172, 'middle'], Phone: [300, 378, 'middle'], LobbyPC: [480, 372, 'middle'] },
      addrY: 402, outline: [200, 250, 600, 440], jack: [300, 250], portTag: { fa3: [312, 196, 'start'] },
      vlan50: { rect: [360, 100, 580, 156], lines: [[372, 124], [372, 148]] }, pool: [[460, 196], [460, 222]],
      hulls: { d10: [[400, 292, 560, 446]], d50: [[226, 290, 374, 438]] }, hullLabel: { d10: [480, 430, 'middle'], d50: [196, 330, 'end'] },
      zoom: { cx: 130, cy: 330, r: 70, leader: [[200, 330], [258, 330]] }, l3: [222, 130],
    }
  } else {
    nodes = P
      ? { CoreSW: N('switch', 270, 170, 0.8), StaffPC2: N('pc', 80, 330, 0.8), ExamPC2: N('pc', 220, 330, 0.8), Phone: N('phone', 360, PH_Y(330, true), 2.1), LobbyPC: N('pc', 360, 440, 0.8), RogueSW: N('switch', 480, 330, 0.6), Jack4: N('jack', 480, 330, 1) }
      : { CoreSW: N('switch', 480, 150, 1), StaffPC2: N('pc', 200, 360, 1), ExamPC2: N('pc', 400, 360, 1), Phone: N('phone', 600, PH_Y(360), 2.2), LobbyPC: N('pc', 600, 470, 1), RogueSW: N('switch', 800, 360, 0.8), Jack4: N('jack', 800, 360, 1) }
    extra = P ? { nameY: 368, addrY: 390 } : { nameY: 402, addrY: 426 }
    svi = P ? { v10: [50, 70, 150, 98], v20: [220, 70, 320, 98], v50: [390, 70, 490, 98] } : { v10: [205, 62, 375, 114], v20: [395, 62, 565, 114], v50: [585, 62, 755, 114] }
    if (P) sviAddr = { v10: [100, 120], v20: [270, 120], v50: [440, 120] }
    if (ov.preset === 'svi') {
      if (P) {
        nodes = { ...nodes, StaffPC2: N('pc', 80, 330, 0.8), ExamPC2: N('pc', 220, 330, 0.8) }
      } else {
        nodes = { ...nodes, CoreSW: N('switch', 340, 150, 1), StaffPC2: N('pc', 140, 360, 1), ExamPC2: N('pc', 320, 360, 1), Phone: N('phone', 500, PH_Y(360), 2.2) }
        svi = { v10: [65, 70, 235, 122], v20: [255, 70, 425, 122], v50: [445, 70, 615, 122] }
      }
    }
    if (ov.preset === 'edge') {
      if (P) {
        nodes = { ...nodes, LobbyPC: N('pc', 300, 440, 0.8), RogueSW: N('switch', 466, 330, 0.6), Jack4: N('jack', 466, 330, 1) }
        extra.lobbyL = true
      } else {
        nodes = { ...nodes, LobbyPC: N('pc', 700, 360, 1) }
      }
    }
  }
  if (ov.at) Object.entries(ov.at).forEach(([id, q]) => { if (nodes[id]) nodes[id] = { ...nodes[id], x: q[0], y: q[1], s: q[2] ?? nodes[id].s } })
  Object.values(nodes).forEach(n => { n.half = halfOfNode(n) })
  const cs = nodes.CoreSW
  // names / addresses
  Object.entries(nodes).forEach(([id, n]) => {
    if (layout === 'desk') {
      n.name = extra.names[id]
      n.addr = [n.x, extra.addrY, 'middle']
      n.sub = [n.x, extra.addrY + 24, 'middle']
    } else if (id === 'CoreSW') {
      // left of the icon on phones and in Part 1's 'svi' core (the file tag owns the right); right of it in Part 2's core
      // (the edge scene's CmdCard owns x 40–380, y 84–150)
      const left = P || ov.preset === 'svi'
      n.name = left ? [n.x - n.half[0] - (P ? 10 : 12), n.y + 7, 'end'] : [n.x + n.half[0] + 12, n.y + 7, 'start']
      n.addr = [n.name[0], n.y + 31, n.name[2]]
      n.sub = n.addr
    } else if (id === 'LobbyPC' && !(ov.preset === 'edge' && !P)) {
      n.name = P && ov.preset === 'edge' ? [300, 476, 'middle'] : P ? [n.x, n.y + n.half[1] + 24, 'middle'] : [n.x + n.half[0] + 12, n.y + 7, 'start']
      n.addr = [n.name[0], n.name[1] + 24, n.name[2]]
      n.sub = [n.name[0], n.name[1] + 48, n.name[2]]
    } else {
      n.name = [n.x, extra.nameY, 'middle']
      n.addr = [n.x, extra.addrY, 'middle']
      n.sub = [n.x, extra.addrY + 24, 'middle']
    }
  })
  // links: from CoreSW's bottom face (fanned) to each device's top
  const topOf = n => [n.x, n.y - n.half[1] - (n.type === 'pc' ? 1 : 1)]
  const fromCore = (to, k = 0.28) => {
    const dx = to.x - cs.x
    return [cs.x + clamp(dx * k, -(cs.half[0] - 10), cs.half[0] - 10), cs.y + cs.half[1] + 1]
  }
  const ph = nodes.Phone
  const links = {}
  if (layout === 'desk') {
    links.fa3 = [[cs.x, cs.y + cs.half[1] + 2], [ph.x, ph.y - ph.half[1] - 1]]
    const lp = nodes.LobbyPC
    links.pcport = [[ph.x + ph.half[0] + 1, ph.y], [lp.x - lp.half[0] - 2, lp.y]]
  } else {
    ;['StaffPC2', 'ExamPC2'].forEach((id, i) => { const n = nodes[id]; links[`fa${i + 1}`] = [fromCore(n), topOf(n)] })
    links.fa3 = [fromCore(ph), [ph.x, ph.y - ph.half[1] - 1]]
    const j = nodes.Jack4
    links.fa4 = [fromCore(j), [j.x, j.y - Math.max(j.half[1], nodes.RogueSW.half[1]) - 1]]
    const lp = nodes.LobbyPC
    if (extra.lobbyL) links.pcport = [[ph.x - ph.half[0], ph.y + 10], [lp.x, ph.y + 10], [lp.x, lp.y - lp.half[1] - 1]]
    else if (Math.abs(lp.y - ph.y) < 30) links.pcport = [[ph.x + ph.half[0] + 1, ph.y], [lp.x - lp.half[0] - 2, lp.y]]
    else links.pcport = [[ph.x, ph.y + ph.half[1] + 1], [lp.x, lp.y - lp.half[1] - 1]]
  }
  // port tags
  const portTag = {}
  ;['fa1', 'fa2', 'fa3', 'fa4'].forEach(id => {
    if (!links[id]) return
    if (extra.portTag?.[id]) { portTag[id] = extra.portTag[id]; return }
    const q = pointAlong(links[id], 0.3)
    portTag[id] = [q[0] + 12, q[1] + 7, 'start']
  })
  const portTagDevice = {}
  if (layout === 'core') {
    const dev = { fa1: 'StaffPC2', fa2: 'ExamPC2', fa3: 'Phone', fa4: 'Jack4' }
    Object.entries(dev).forEach(([id, d]) => {
      const n = nodes[d]
      portTagDevice[id] = [n.x, id === 'fa4' && P ? 412 : extra.nameY + 24, 'middle']
    })
  }
  const G = { layout, P, nodes, links, portTag, portTagDevice, portTag2dy: 24, svi, sviAddr, ...extra }
  // core: the L3 badge sits left of CoreSW's name (the name is left of the icon), clear of the SVI row and the file tag
  if (layout === 'core') G.l3 = cs.name[2] === 'end' ? [cs.name[0] - boldW('CoreSW', P ? 19 : 20) - 26, cs.y] : [cs.x - cs.half[0] - 26, cs.y]
  // jack4's name: two lines on phones ("spare" / "jack")
  if (nodes.Jack4) G.jack4 = [nodes.Jack4.x, nodes.Jack4.y]
  if (layout === 'core') {
    G.hulls = {
      d10: [nodes.StaffPC2, nodes.LobbyPC].map(n => [n.x - (P ? 58 : 82), n.y - n.half[1] - 14, n.x + (P ? 58 : 82), n.addr[1] + 36]),
      d50: [[ph.x - ph.half[0] - 18, ph.y - ph.half[1] - 14, ph.x + ph.half[0] + 18, ph.addr[1] + 36]],
    }
    G.hullLabel = { d10: [nodes.StaffPC2.x, nodes.StaffPC2.addr[1] + 24, 'middle'], d50: [ph.x, ph.addr[1] + 24, 'middle'] }
    G.fileTag = P ? [[270, 452, 'middle'], [270, 480, 'middle']] : [[cs.x + 80, cs.y - 10, 'start'], [cs.x + 80, cs.y + 14, 'start']]
    G.stateCard = P ? [24, 490, 516, 560] : [400, 456, 920, 512]
    const m = pointAlong(links.fa4, 0.5)
    G.cross = m
    G.crossTag = [m[0] + 16, m[1] - 4, 'start']
  }
  return G
}
// a link's points / a node's centre, for chips the scene moves along CoreMap's links
export function coreLinkPts(G, id) { return G.links[id] || null }
export function corePoint(G, id) { const n = G.nodes[id]; return n ? [n.x, n.y] : null }

// the IP phone: np-1-2 Glyph `deskphone` at scale s; screen 0..1 lights its body; ghost = dashed outline
function PhoneIcon({ x, y, s, o = 1, hi = 0, screen = 0, ghost = 0, dark = 0 }) {
  if (o <= 0.001) return null
  const [hw, hh] = [PHONE_HALF[0] * s, PHONE_HALF[1] * s]
  return (
    <g opacity={o * (1 - 0.65 * clamp(dark))} data-obj="phone">
      {hi > 0.001 && <ellipse cx={x} cy={y} rx={(hw + 12) * (1 + 0.04 * hi)} ry={(hh + 12) * (1 + 0.04 * hi)} fill={WARN} opacity={0.3 * clamp(hi)} />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {ghost > 0.5
          ? <g fill="none" stroke={SEC} strokeWidth={2 / s} strokeDasharray={`${5 / s} ${4 / s}`}><path d="M -18 -4 Q -18 -14 -8 -14 L 8 -14 Q 18 -14 18 -4 L 12 -4 L 10 -9 L -10 -9 L -12 -4 Z" /><rect x="-13" y="0" width="26" height="14" rx="3" /></g>
          : <>
            <rect x="-13" y="0" width="26" height="14" rx="3" fill="var(--surface)" />
            {screen > 0.001 && <rect x="-13" y="0" width="26" height="14" rx="3" fill="var(--accent-blue)" opacity={0.35 * clamp(screen)} />}
            <Glyph kind="deskphone" c={SEC} />
          </>}
      </g>
    </g>
  )
}

// a node icon by type
function CoreNode({ n, v, t, reduced }) {
  if (v.dim) return <g opacity={1 - 0.6 * clamp(v.dim)}><CoreNode n={n} v={{ ...v, dim: 0 }} t={t} reduced={reduced} /></g>
  if (n.type === 'phone') return <PhoneIcon x={n.x} y={n.y} s={n.s} o={v.o} hi={v.hi || 0} screen={v.screen || 0} ghost={v.ghost || 0} dark={v.dark || 0} />
  if (n.type === 'jack') return <WallJack x={n.x} y={n.y} o={v.o} hi={v.hi || 0} />
  return <Dev type={n.type} x={n.x} y={n.y} s={n.s} t={t} reduced={reduced} o={v.o} hi={v.hi || 0} dark={v.dark || 0} ghost={v.ghost || 0} />
}

// the zoom bubble (voice b0–b1): a circle with a leader to the phone body and a 3-port mini switch inside: "to switch" /
// "PC port" / "phone"; hi { sw, pc, phone } glows one label
function ZoomBubble({ Z, o = 1, hi = {} }) {
  if (o <= 0.001) return null
  const { cx, cy, r } = Z
  const k = clamp(o)
  const rr = r * (0.6 + 0.4 * k)
  const items = [['to switch', 'sw', -20], ['PC port', 'pc', 6], ['phone', 'phone', 32]]
  return (
    <g opacity={k} data-obj="zoom bubble">
      <line x1={Z.leader[0][0]} y1={Z.leader[0][1]} x2={Z.leader[1][0]} y2={Z.leader[1][1]} stroke={SEC} strokeWidth="2" strokeDasharray="5 4" />
      <circle cx={cx} cy={cy} r={rr} fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      <g opacity={clamp((k - 0.5) * 2)}>
        <rect x={cx - 56} y={cy - 34} width="12" height="68" rx="4" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
        {items.map(([text, key, dy]) => (
          <g key={key}>
            <rect x={cx - 46} y={cy + dy - 12} width="9" height="9" rx="1.5" fill="var(--background)" stroke={SEC} strokeWidth="1.6" />
            <line x1={cx - 37} y1={cy + dy - 7.5} x2={cx - 33} y2={cy + dy - 7.5} stroke={SEC} strokeWidth="1.6" />
            {glowR(cx - 32, cy + dy - 18, boldW(text) + 4, 24, hi[key] || 0, 6)}
            <Txt x={cx - 30} y={cy + dy} s={19} w={700} anchor="start">{text}</Txt>
          </g>
        ))}
      </g>
    </g>
  )
}

// CoreMap({ P, t, reduced, layout = 'core', overrides, o = 1, nodes, links, portTags, portTagAt = '30%', svis, hulls,
//   zoom, zoomHi, jack, unplugged, vlan50Box, l3, fileTag, outline, jack4, fa4, rogue, errdisabled, stateCard, children })
// - nodes { CoreSW | StaffPC2 | ExamPC2 | Phone | LobbyPC | RogueSW: { o, hi, name, nameO = 1, addr, addrP = 1, addrO = 0,
//   sub, subO = 0, subP = 1, dark (unpowered: Dev's red dot, a fault), dim (0..1: the icon at 40 %, no dot; svi-up's
//   "ExamPC2 dims"), ghost (dashed outline), screen (Phone: its body lights) } }. Names: desk under the icons; core under
//   the devices, CoreSW's left of its icon on phones and in 'svi', right of it in Part 2's core; centred names and
//   addresses are kept 24 units inside the frame. Drawn by default: `desk` CoreSW, Phone,
//   LobbyPC; `core` CoreSW, StaffPC2, ExamPC2, Phone (LobbyPC and RogueSW only when listed; RogueSW also via `rogue`).
// - links { fa1 | fa2 | fa3 | fa4 | pcport: { o, p, hi, cut (red ✕: a fault), stop (neutral ✕), dashed, warn (amber: a
//   deliberate shutdown), flow, dir, pulse (0..1 a bright stretch running CoreSW → device) } }; a link is drawn with its
//   device (fa4 with the jack or RogueSW; pcport with LobbyPC).
// - portTags { fa1 … fa4: { text, text2, o, p, p2, hi, ring } } (19 / 700; Part 1: 30 % along the link from CoreSW in its
//   own lane right of the link; `portTagAt: 'device'` = Part 2's spots under the device names, which only ever say
//   "Fa0/1" … "Fa0/4"; text2 = a second line 24 under it).
// - svis { v10 | v20 | v50: { o, p (typing), text ("Vlan10 · 10.61.10.1": desktop two lines, phones the name in the box and
//   the short address ".10.1" on a line under it; pText overrides that), hi, state: 'up/up' | 'up/down' (up/down = the
//   box's border dashed amber) } }; an empty text (or p 0) = a dashed slot.
// - hulls { d10 | d50: { o, p, glow, label, labelO = 1, warn } } (dashed outlines; d10 round LobbyPC (and StaffPC2 in
//   `core`), d50 round the phone).
// - zoom (0..1) + zoomHi { sw | pc | phone }: the cutaway bubble. jack { o, hi }: the WallJack on fa3 (desk). unplugged
//   (0..1): fa3 dashed at 35 %; as it falls the solid cable draws from the jack (or CoreSW) down to the phone.
// - vlan50Box { o, text = 'Vlan50 · 10.61.50.1' (phone 'Vlan50 · .50.1'), state = 'up/down', stateP = 1, stateWarn, hi }
//   (desk only). l3 (0..1): the L3 badge left of CoreSW. fileTag { text, text2, o, p, p2 } (core). outline { o, p, glow }
//   (desk: the desk's dashed outline, x 200–600, y 250–440; phone x 70–490, y 240–420).
// - [P2] jack4 { o, name = 'spare jack', hi } (a WallJack where RogueSW will plug in); fa4 = links.fa4 + `cross` (0..1, the
//   crossover mark and its "crossover" tag); rogue { o, name = 'RogueSW', hi } (RogueSW in jack4's place); errdisabled
//   { fa4: 0..1 } (the link dashes, a red dot at CoreSW's end, and on desktop the tag's second line "err-disabled");
//   stateCard { o, text, p, hi, warn, timer: { text, o } } (one row: desktop x 400–920, y 456–512; phone y 490–560).
export function CoreMap({ P, t = 0, reduced, layout = 'core', overrides, o = 1, nodes = {}, links = {}, portTags = {}, portTagAt = '30%', svis = {}, hulls = {}, zoom = 0, zoomHi = {}, jack, unplugged = 0, vlan50Box, l3 = 0, fileTag, outline, jack4, cross = 0, rogue, errdisabled = {}, stateCard, children }) {
  if (o <= 0.001) return null
  const G = coreGeo(P, layout, overrides)
  const def = layout === 'desk' ? { CoreSW: 1, Phone: 1, LobbyPC: 1 } : { CoreSW: 1, StaffPC2: 1, ExamPC2: 1, Phone: 1 }
  const nd = id => ({ o: nodes[id] ? 1 : def[id] ? 1 : 0, ...(nodes[id] || {}) })
  const rogueO = rogue ? dflt(rogue.o) : nodes.RogueSW ? dflt(nodes.RogueSW.o) : 0
  const jack4O = jack4 ? dflt(jack4.o) : 0
  const devO = {
    fa1: nd('StaffPC2').o, fa2: nd('ExamPC2').o, fa3: Math.min(1, nd('Phone').o * 1.0), pcport: nd('LobbyPC').o,
    fa4: Math.max(rogueO, jack4O),
  }
  const ed = errdisabled.fa4 || 0
  const unp = clamp(unplugged)
  // fa3 while unplugged: a 35 % dashed line; the solid cable draws from the jack (desk) or CoreSW down to the phone
  const fa3Pts = G.links.fa3
  const jackQ = layout === 'desk' && G.jack ? clamp((G.jack[1] - fa3Pts[0][1]) / (fa3Pts[1][1] - fa3Pts[0][1])) : 0
  const linkEl = id => {
    const pts = G.links[id]
    if (!pts) return null
    const L = links[id] || {}
    const lo = dflt(L.o) * (devO[id] ?? 1) * (links[id] || id !== 'pcport' || layout === 'desk' || nodes.LobbyPC ? 1 : 0)
    if (lo <= 0.001) return null
    const common = { t, reduced, hi: L.hi || 0, flow: L.flow || 0, dir: L.dir || 1, fault: L.cut || 0, stop: L.stop || 0, pulse: L.pulse || 0, warn: L.warn || 0 }
    if (id === 'fa3' && unp > 0.001) {
      return (
        <g key={id}>
          <Wire pts={pts} o={lo * 0.35 * unp} dashed={1} />
          {jackQ > 0 && <Wire pts={slicePts(pts, 0, jackQ)} o={lo * (1 - unp)} {...common} />}
          <Wire pts={slicePts(pts, jackQ, 1)} o={lo} p={1 - unp} {...common} />
        </g>
      )
    }
    return <Wire key={id} pts={pts} o={lo} p={dflt(L.p)} dashed={L.dashed || (id === 'fa4' ? (ed > 0.5 ? 1 : 0) : 0) || (L.warn > 0.5 ? 1 : 0)} {...common} />
  }
  const tagAt = id => {
    if (portTagAt !== 'device' || !G.portTagDevice[id]) return G.portTag[id]
    const q = G.portTagDevice[id]
    return id === 'fa4' && P ? [q[0], mix(412, 392, clamp(rogueO)), q[2]] : q
  }
  const ph = G.nodes.Phone
  const nameEl = (id, n, v) => {
    const nm = v.name ?? (id === 'Jack4' ? 'spare jack' : CORE_NAMES[id])
    const nO = dflt(v.nameO) * Math.min(1, v.o * 1.4)
    if (!n.name || nO <= 0.001) return null
    if (P && layout === 'core' && (id === 'Jack4' || (id === 'RogueSW' && nm.includes(' ')))) {
      const parts = nm.split(' ')
      return parts.map((w, i) => <Lt key={i} x={n.x} y={G.nodes.Jack4 ? 368 + i * 22 : n.name[1] + i * 22} s={19} w={700} o={nO}>{w}</Lt>)
    }
    return <Lt x={n.name[2] === 'middle' ? clampMid(P, n.name[0], boldW(nm, P ? 19 : 20)) : n.name[0]} y={n.name[1]} s={P ? 19 : 20} w={700} anchor={n.name[2]} o={nO}>{nm}</Lt>
  }
  return (
    <g opacity={o}>
      {layout === 'desk' && outline && dflt(outline.o) > 0.001 && <Hull rect={G.outline} o={outline.o} p={dflt(outline.p)} glow={outline.glow || 0} r={20} w={2.2} c={SEC} dash="10 8" />}
      {Object.entries(hulls).map(([h, v]) => {
        if (!v || dflt(v.o) <= 0.001 || !G.hulls?.[h]) return null
        const rects = h === 'd10' && layout === 'core' && !(nodes.LobbyPC && dflt(nodes.LobbyPC.o) > 0.001) ? G.hulls[h].slice(0, 1) : G.hulls[h]
        return <g key={h}>{rects.map((r, i) => <Hull key={i} rect={r} o={v.o} p={dflt(v.p)} glow={v.glow || 0} r={16} w={2.2} c={v.warn ? WARN : PRI} />)}</g>
      })}
      {['fa1', 'fa2', 'fa3', 'fa4', 'pcport'].map(linkEl)}
      {/* the fa4 crossover mark */}
      {G.cross && cross > 0.001 && devO.fa4 > 0.001 && (
        <g opacity={clamp(cross) * devO.fa4}>
          {(() => { const u = unitAt(G.links.fa4, 0.5); const n = [-u[1], u[0]]; const c = G.cross; return [-1, 1].map(sg => <line key={sg} x1={c[0] - u[0] * 9 - n[0] * 9 * sg} y1={c[1] - u[1] * 9 - n[1] * 9 * sg} x2={c[0] + u[0] * 9 + n[0] * 9 * sg} y2={c[1] + u[1] * 9 + n[1] * 9 * sg} stroke={PRI} strokeWidth="2.6" strokeLinecap="round" />) })()}
          <Lt x={G.crossTag[0]} y={G.crossTag[1]} s={19} w={700} anchor="start">crossover</Lt>
        </g>
      )}
      {/* err-disabled: a red dot at CoreSW's end of fa4 */}
      {ed > 0.001 && devO.fa4 > 0.001 && (() => { const q = pointAlong(G.links.fa4, 0.06); return <circle cx={q[0]} cy={q[1]} r="7" fill={FAULT} stroke="var(--background)" strokeWidth="2" opacity={clamp(ed)} /> })()}
      {/* SVI row */}
      {G.svi && ['v10', 'v20', 'v50'].map(k => {
        const v = svis[k]
        if (!v || dflt(v.o) <= 0.001) return null
        const [x0, y0, x1, y1] = G.svi[k]
        const txt = String(v.text || '')
        const [nm, ad] = txt.split(' · ')
        const pp = dflt(v.p)
        const filled = txt && pp > 0.001
        const down = v.state === 'up/down'
        const stroke = down ? WARN : filled ? PRI : SEC
        const cs = G.nodes.CoreSW
        const nameP = clamp(pp * (txt.length / Math.max(1, (nm || '').length)))
        const addrP = clamp((pp * txt.length - (nm || '').length - 3) / Math.max(1, (ad || '').length))
        const pAddr = v.pText ?? (ad ? `.${ad.split('.').slice(-2).join('.')}` : '')
        return (
          <g key={k} opacity={v.o}>
            <line x1={(x0 + x1) / 2} y1={y1} x2={mix((x0 + x1) / 2, cs.x, 0.7)} y2={cs.y - cs.half[1] - 2} stroke={SEC} strokeWidth="1.6" strokeDasharray="3 4" opacity="0.6" />
            {glowR(x0, y0, x1 - x0, y1 - y0, v.hi || 0, 8)}
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="8" fill="var(--surface)" stroke={stroke} strokeWidth={down ? 2.6 : 2.2} strokeDasharray={!filled || down ? '6 5' : undefined} />
            {filled && (P
              ? <Txt x={(x0 + x1) / 2} y={y0 + 21} s={19} w={800}>{typ(nm, nameP)}</Txt>
              : <>
                <Txt x={(x0 + x1) / 2} y={y0 + 22} s={19} w={800}>{typ(nm, nameP)}</Txt>
                {ad && addrP > 0.001 && <Txt x={(x0 + x1) / 2} y={y0 + 45} s={19} w={700} mono>{typ(ad, addrP)}</Txt>}
              </>)}
            {P && filled && pAddr && addrP > 0.001 && G.sviAddr && <Lt x={G.sviAddr[k][0]} y={G.sviAddr[k][1]} s={19} w={700} mono>{typ(pAddr, addrP)}</Lt>}
          </g>
        )
      })}
      {/* the desk's Vlan50 box */}
      {layout === 'desk' && vlan50Box && dflt(vlan50Box.o) > 0.001 && (() => {
        const V = G.vlan50
        const t1 = vlan50Box.text ?? (P ? 'Vlan50 · .50.1' : 'Vlan50 · 10.61.50.1')
        const t2 = vlan50Box.state ?? 'up/down'
        const w = Math.max(boldW(t1), boldW(t2)) + 22
        const x1 = V.rect[2] || V.rect[0] + w
        return (
          <g opacity={vlan50Box.o} data-obj="vlan50">
            {glowR(V.rect[0], V.rect[1], x1 - V.rect[0], V.rect[3] - V.rect[1], vlan50Box.hi || 0, 8)}
            <rect x={V.rect[0]} y={V.rect[1]} width={x1 - V.rect[0]} height={V.rect[3] - V.rect[1]} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
            <Txt x={V.lines[0][0]} y={V.lines[0][1]} s={19} w={800} anchor="start">{t1}</Txt>
            <Txt x={V.lines[1][0]} y={V.lines[1][1]} s={19} w={700} anchor="start" fill={vlan50Box.stateWarn ? WARN : PRI}>{typ(t2, dflt(vlan50Box.stateP))}</Txt>
          </g>
        )
      })()}
      {/* the zoom bubble sits behind the devices' labels */}
      {layout === 'desk' && zoom > 0.001 && <ZoomBubble Z={G.zoom} o={zoom} hi={zoomHi} />}
      {/* devices */}
      {CORE_IDS.map(id => {
        const n = G.nodes[id]
        if (!n) return null
        let v = nd(id)
        if (id === 'RogueSW') v = { ...v, ...(rogue || {}), o: rogueO }
        if (v.o <= 0.001) return null
        return <g key={id}><CoreNode n={n} v={v} t={t} reduced={reduced} />{nameEl(id, n, v)}</g>
      })}
      {G.nodes.Jack4 && jack4O > 0.001 && (
        <g opacity={jack4O * (1 - clamp(rogueO))}>
          <WallJack x={G.nodes.Jack4.x} y={G.nodes.Jack4.y} hi={jack4.hi || 0} />
          {nameEl('Jack4', G.nodes.Jack4, { o: 1, name: jack4.name, nameO: jack4.nameO })}
        </g>
      )}
      {/* addresses + sub lines */}
      {CORE_IDS.map(id => {
        const n = G.nodes[id]
        const v = nodes[id]
        if (!n || !v || dflt(v.o) <= 0.001) return null
        return (
          <g key={`a${id}`} opacity={dflt(v.o)}>
            {v.addr && (v.addrO || 0) > 0.001 && <Lt x={n.addr[2] === 'middle' ? clampMid(P, n.addr[0], monoW(v.addr)) : n.addr[0]} y={n.addr[1]} s={19} w={700} mono anchor={n.addr[2]} o={v.addrO}>{typ(v.addr, dflt(v.addrP))}</Lt>}
            {v.sub && (v.subO || 0) > 0.001 && <Lt x={n.sub[2] === 'middle' ? clampMid(P, n.sub[0], monoW(v.sub)) : n.sub[0]} y={n.sub[1]} s={19} w={700} mono anchor={n.sub[2]} o={v.subO}>{typ(v.sub, dflt(v.subP))}</Lt>}
          </g>
        )
      })}
      {/* the wall jack on fa3 (desk) */}
      {jack && dflt(jack.o) > 0.001 && G.jack && <WallJack x={G.jack[0]} y={G.jack[1]} o={jack.o} hi={jack.hi || 0} />}
      {/* hull labels */}
      {Object.entries(hulls).map(([h, v]) => {
        if (!v || !v.label || dflt(v.o) <= 0.001 || !G.hullLabel?.[h]) return null
        const q = G.hullLabel[h]
        return <Lt key={`hl${h}`} x={q[0]} y={q[1]} s={19} w={700} anchor={q[2]} o={dflt(v.o) * dflt(v.labelO)} fill={v.warn ? WARN : PRI}>{v.label}</Lt>
      })}
      {/* port tags */}
      {['fa1', 'fa2', 'fa3', 'fa4'].map(id => {
        const v = portTags[id]
        const q = tagAt(id)
        if (!v || !q || dflt(v.o) <= 0.001) return null
        const text2 = v.text2 ?? (id === 'fa4' && ed > 0.5 && !P && portTagAt === 'device' ? 'err-disabled' : null)
        return (
          <g key={`pt${id}`}>
            <Label x={q[0]} y={q[1]} anchor={q[2]} text={v.text} o={dflt(v.o)} p={dflt(v.p)} hi={v.hi || 0} ring={v.ring || 0} />
            {text2 && <Label x={q[0]} y={q[1] + G.portTag2dy} anchor={q[2]} text={text2} o={dflt(v.o) * dflt(v.o2)} p={dflt(v.p2)} hi={v.hi2 || 0} fill={id === 'fa4' && text2 === 'err-disabled' ? 'var(--error-text)' : PRI} />}
          </g>
        )
      })}
      {l3 > 0.001 && G.l3 && <L3Badge x={G.l3[0]} y={G.l3[1]} o={clamp(l3)} />}
      {layout === 'core' && fileTag && dflt(fileTag.o) > 0.001 && (
        <g>
          <Label x={G.fileTag[0][0]} y={G.fileTag[0][1]} anchor={G.fileTag[0][2]} text={fileTag.text} o={dflt(fileTag.o)} p={dflt(fileTag.p)} hi={fileTag.hi || 0} />
          {fileTag.text2 && <Label x={G.fileTag[1][0]} y={G.fileTag[1][1]} anchor={G.fileTag[1][2]} text={fileTag.text2} o={dflt(fileTag.o) * dflt(fileTag.o2)} p={dflt(fileTag.p2)} mono={!P} />}
        </g>
      )}
      {layout === 'core' && stateCard && dflt(stateCard.o) > 0.001 && (() => {
        const [x0, y0, x1, y1] = G.stateCard
        const tm = stateCard.timer
        const cy = (y0 + y1) / 2
        return (
          <g opacity={stateCard.o} data-obj="state card">
            {glowR(x0, y0, x1 - x0, y1 - y0, stateCard.hi || 0, 10)}
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={stateCard.warn ? WARN : SEC} strokeWidth="2" strokeDasharray={stateCard.warn ? '7 5' : undefined} />
            {stateCard.text && <Txt x={x0 + 16} y={cy + 7} s={19} w={700} anchor="start" fill={stateCard.warn ? WARN : PRI}>{typ(stateCard.text, dflt(stateCard.p))}</Txt>}
            {tm && dflt(tm.o) > 0.001 && (() => {
              const tw = Math.max(54, boldW(tm.text) + 20)
              return (
                <g opacity={dflt(tm.o)}>
                  <rect x={x1 - 12 - tw} y={cy - 15} width={tw} height="30" rx="15" fill={tint(PRI, 12)} stroke={PRI} strokeWidth="2" />
                  <Txt x={x1 - 12 - tw / 2} y={cy + 7} s={19} w={800}>{tm.text}</Txt>
                </g>
              )
            })()}
          </g>
        )
      })()}
      {children}
    </g>
  )
}

// ====================================================================================================================
// frameBarGeo + FrameBar
// ====================================================================================================================
// An Ethernet frame as a row of labelled cells, NOT to scale: Dst MAC (6) · Src MAC (6) · [802.1Q tag (4)] · Type (2) ·
// Data (≤ 1,500) · FCS (4). The bar spans x0..x1 with and without the tag (cells 140 / 140 / 110 / 100 / 250 / 100 of 840
// with it; 160 / 160 / – / 110 / 270 / 100, scaled to the same span, without it), so `tag` (0..1) opens the gap after Src
// MAC while the other cells narrow. frameBarGeo(P, { x0, x1, y, h, tag }) → { cells: { id: { x, w, cx } }, x0, x1, y, h,
// yb (bottom), labelY, bytesY, ids }. Defaults: desktop x 60–900, y 330, h 48; phone x 24–516, y 400, h 44.
const FB_IDS = ['dst', 'src', 'tag', 'type', 'data', 'fcs']
const FB_W_TAG = [140, 140, 110, 100, 250, 100]
const FB_W_NO = [160, 160, 0, 110, 270, 100]
const FB_LABEL = { d: { dst: 'Dst MAC', src: 'Src MAC', tag: 'Tag', type: 'Type', data: 'Data', fcs: 'FCS' }, p: { dst: 'Dst', src: 'Src', tag: 'Tag', type: 'Type', data: 'Data', fcs: 'FCS' } }
const FB_BYTES = { dst: '6', src: '6', tag: '4', type: '2', data: '≤ 1,500', fcs: '4' }
export function frameBarGeo(P, { x0, x1, y, h, tag = 0 } = {}) {
  const X0 = x0 ?? (P ? 24 : 60), X1 = x1 ?? (P ? 516 : 900)
  const Y = y ?? (P ? 400 : 330), H = h ?? (P ? 44 : 48)
  const span = X1 - X0
  const k = clamp(tag)
  const sumT = FB_W_TAG.reduce((a, b) => a + b, 0), sumN = FB_W_NO.reduce((a, b) => a + b, 0)
  const ws = FB_IDS.map((_, i) => mix((FB_W_NO[i] * span) / sumN, (FB_W_TAG[i] * span) / sumT, k))
  const cells = {}
  let x = X0
  FB_IDS.forEach((id, i) => { cells[id] = { x, w: ws[i], cx: x + ws[i] / 2 }; x += ws[i] })
  return { P, x0: X0, x1: X1, y: Y, h: H, yb: Y + H, labelY: Y + H / 2 + 7, bytesY: Y + H + 22, cells, ids: FB_IDS, tag: k }
}
// a bracket under (or over) [xa, xb] at y; up = ticks point up (under a bar) or down
function Bracket({ xa, xb, y, up = true, o = 1, p = 1, c = PRI }) {
  if (o <= 0.001 || p <= 0.001) return null
  const t = up ? -6 : 6
  const xe = mix(xa, xb, clamp(p))
  return <path d={`M ${xa + 2} ${y + t} L ${xa + 2} ${y} L ${xe - 2} ${y}${p >= 0.999 ? ` L ${xe - 2} ${y + t}` : ''}`} fill="none" stroke={c} strokeWidth="2.2" opacity={o} />
}
const part = v => (v == null ? null : typeof v === 'number' ? { o: v } : v)
// FrameBar({ P, x0, x1, y, h, o = 1, cells, tagSlide = 0, typeGhost = 0, zoomLines = 0, zoomTo, sizes, nts = 1, dataText,
//   mtuBracket, totalBracket, jumboRow })
// - cells { dst | src | tag | type | data | fcs: { o = 1, hi, label, labelO = 1, labelP = 1, bytes, bytesO = 0, bytesP,
//   dashed } } (labels 20 / 800 inside (phone 19, short: Dst / Src / Tag / Type / Data / FCS); bytes 19 under, at +22)
// - tagSlide 0..1: the bar splits after Src MAC and the tag cell drops in from above. typeGhost 0..1: an amber dashed
//   outline over the tag cell's first two bytes (the TPID sits where Type used to start). zoomLines 0..1: two lines from
//   the tag cell's bottom corners to zoomTo [xa, xb, y] (default desktop [120, 840, 250], phone [24, 516, 216]).
// - sizes { o, h14, d1500, f4, tag4, total, total2, check } — each a number (opacity) or { o, p, text }: brackets under the
//   cells with labels ("14" under Dst + Src + Type, splitting into "12" + "2" around the tag gap once the tag is in;
//   "≤ 1,500" under Data; "4 (FCS)"; "+ 4" under the tag), then two centred lines "= 1,518 bytes" (desktop yb + 52,
//   phone yb + 56; 20 / 800) and "tagged: 1,522 bytes" (+ 30 / + 28) with a ✓ (`check`). Bracket labels sit at yb + 27.
// - nts (0..1): the small "not to scale" tag above the bar, end-anchored at its right end (top − 14); default 1, but 0 when
//   mtuBracket / totalBracket / jumboRow is passed (Part 2's "trap" tag and MTU label use that corner).
// - [P2] dataText { text, p, o } (or a string): retypes the Data cell's label (e.g. "≤ 9,000"). mtuBracket { o, p, text }:
//   a bracket over the Data cell (desktop top − 14, label − 26; phone − 8 / − 20). totalBracket { o, p, text, hi }: the
//   whole bar, under the byte counts (desktop yb + 48, label + 70; phone + 42 / + 62); never with `sizes` on.
//   jumboRow { o, p (the 9,000 bar draws), six (0..6 bars drawn one by one), sixO, tag, tagO, hdrHi, scaleHi }: TO SCALE,
//   a 9,000 bar (desktop x 60–900, y 120–152; phone x 24–516, y 130–162) over six 1,500 bars (desktop 136 wide, 4.8 gaps,
//   y 176–204; phone 78 wide, y 178–202), the tag "= 6 standard frames" end-anchored (desktop (900, 236), phone (516,
//   232); 512 keeps it out of the margin), a "to scale" tag at the row's left (desktop (60, 108), phone (24, 118)); hdrHi glows every bar's header block.
export function FrameBar({ P, x0, x1, y, h, o = 1, cells = {}, tagSlide = 0, typeGhost = 0, zoomLines = 0, zoomTo, sizes, nts, dataText, mtuBracket, totalBracket, jumboRow }) {
  if (o <= 0.001) return null
  const G = frameBarGeo(P, { x0, x1, y, h, tag: tagSlide })
  const k = G.tag
  const LB = P ? FB_LABEL.p : FB_LABEL.d
  const ls = P ? 19 : 20
  const cellEl = id => {
    const c = G.cells[id]
    const v = cells[id] || {}
    let co = dflt(v.o)
    let dy = 0
    if (id === 'tag') { co *= k; dy = -(1 - k) * 46 }
    if (co <= 0.001 || c.w < 2) return null
    const label = id === 'data' && dataText ? (typeof dataText === 'string' ? dataText : dataText.text) : v.label ?? LB[id]
    const lp = id === 'data' && dataText && typeof dataText === 'object' ? dflt(dataText.p) : dflt(v.labelP)
    const lo = dflt(v.labelO) * (id === 'data' && dataText && typeof dataText === 'object' ? dflt(dataText.o) : 1)
    const fits = boldW(label, ls) + 8 <= c.w
    return (
      <g key={id} opacity={co}>
        {glowR(c.x + 2, G.y + dy, c.w - 4, G.h, v.hi || 0, 6)}
        <rect x={c.x + 1.5} y={G.y + dy} width={c.w - 3} height={G.h} rx="6" fill={id === 'tag' ? tint(PRI, 14) : 'var(--surface)'} stroke={PRI} strokeWidth="2.2" strokeDasharray={v.dashed ? '6 5' : undefined} />
        {lo > 0.001 && fits && <Txt x={c.cx} y={G.labelY + dy} s={ls} w={800} o={lo}>{typ(label, lp)}</Txt>}
      </g>
    )
  }
  const bytesEl = id => {
    const c = G.cells[id]
    const v = cells[id] || {}
    const bo = (v.bytesO || 0) * dflt(v.o) * (id === 'tag' ? k : 1)
    if (bo <= 0.001 || c.w < 2) return null
    const text = v.bytes ?? FB_BYTES[id]
    const w = boldW(text)
    const x = id === 'fcs' && w > c.w ? G.cells.fcs.x + c.w : c.cx
    return <Txt key={`b${id}`} x={x} y={G.bytesY} s={19} w={700} anchor={x === c.cx ? 'middle' : 'end'} o={bo}>{typ(text, dflt(v.bytesP))}</Txt>
  }
  const tagC = G.cells.tag
  const zt = zoomTo || (P ? [24, 516, 216] : [120, 840, 250])
  const S = sizes && dflt(sizes.o) > 0.001 ? sizes : null
  const sz = S ? Object.fromEntries(['h14', 'd1500', 'f4', 'tag4', 'total', 'total2', 'check'].map(key => [key, part(S[key])])) : {}
  const sO = key => (sz[key] ? dflt(sz[key].o) * dflt(S.o) : 0)
  const brY = G.yb + 7, brL = G.yb + 27
  const lineY1 = G.yb + (P ? 56 : 52), lineY2 = lineY1 + (P ? 28 : 30)
  const mid = (G.x0 + G.x1) / 2
  const C = G.cells
  const J = jumboRow && dflt(jumboRow.o) > 0.001 ? jumboRow : null
  // "not to scale" sits where Part 2's MTU label and its "trap" tag go, so it is off by default with mtuBracket /
  // totalBracket / jumboRow (a scene can still pass nts)
  const ntsO = nts ?? (mtuBracket || totalBracket || jumboRow ? 0 : 1)
  return (
    <g opacity={o} data-obj="frame bar">
      {FB_IDS.filter(id => id !== 'tag').map(cellEl)}
      {cellEl('tag')}
      {typeGhost > 0.001 && k > 0.5 && <rect x={tagC.x - 3} y={G.y - 5} width={tagC.w / 2 + 3} height={G.h + 10} rx="7" fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="6 5" opacity={clamp(typeGhost)} />}
      {zoomLines > 0.001 && k > 0.5 && [[tagC.x + 1.5, zt[0]], [tagC.x + tagC.w - 1.5, zt[1]]].map(([xa, xb], i) => (
        <line key={i} x1={xa} y1={G.yb} x2={mix(xa, xb, clamp(zoomLines))} y2={mix(G.yb, zt[2], clamp(zoomLines))} stroke={SEC} strokeWidth="1.8" strokeDasharray="5 4" />
      ))}
      {FB_IDS.map(bytesEl)}
      {ntsO > 0.001 && <Txt x={G.x1} y={G.y - 14} s={19} w={600} anchor="end" fill={SEC} o={clamp(ntsO)}>not to scale</Txt>}
      {S && (() => {
        const split = k > 0.5
        const hv = sz.h14
        return (
          <g>
            {hv && (split
              ? <>
                <Bracket xa={C.dst.x} xb={C.src.x + C.src.w} y={brY} o={sO('h14')} p={dflt(hv.p)} />
                <Txt x={(C.dst.x + C.src.x + C.src.w) / 2} y={brL} s={19} w={800} o={sO('h14')}>12</Txt>
                <Bracket xa={C.type.x} xb={C.type.x + C.type.w} y={brY} o={sO('h14')} p={dflt(hv.p)} />
                <Txt x={C.type.cx} y={brL} s={19} w={800} o={sO('h14')}>2</Txt>
              </>
              : <>
                <Bracket xa={C.dst.x} xb={C.type.x + C.type.w} y={brY} o={sO('h14')} p={dflt(hv.p)} />
                <Txt x={(C.dst.x + C.type.x + C.type.w) / 2} y={brL} s={19} w={800} o={sO('h14')}>{hv.text ?? '14'}</Txt>
              </>)}
            {sz.tag4 && k > 0.5 && <><Bracket xa={C.tag.x} xb={C.tag.x + C.tag.w} y={brY} o={sO('tag4')} /><Txt x={C.tag.cx} y={brL} s={19} w={800} o={sO('tag4')}>{typ(sz.tag4.text ?? '+ 4', dflt(sz.tag4.p))}</Txt></>}
            {sz.d1500 && <><Bracket xa={C.data.x} xb={C.data.x + C.data.w} y={brY} o={sO('d1500')} /><Txt x={C.data.cx} y={brL} s={19} w={800} o={sO('d1500')}>{typ(sz.d1500.text ?? '≤ 1,500', dflt(sz.d1500.p))}</Txt></>}
            {sz.f4 && (() => {
              const tx = sz.f4.text ?? '4 (FCS)'
              const wide = boldW(tx) > C.fcs.w
              return <><Bracket xa={C.fcs.x} xb={C.fcs.x + C.fcs.w} y={brY} o={sO('f4')} /><Txt x={wide ? C.fcs.x + C.fcs.w : C.fcs.cx} y={brL} s={19} w={800} anchor={wide ? 'end' : 'middle'} o={sO('f4')}>{typ(tx, dflt(sz.f4.p))}</Txt></>
            })()}
            {sz.total && <Txt x={mid} y={lineY1} s={20} w={800} o={sO('total')}>{typ(sz.total.text ?? '= 1,518 bytes', dflt(sz.total.p))}</Txt>}
            {sz.total2 && (() => {
              const tx = typ(sz.total2.text ?? 'tagged: 1,522 bytes', dflt(sz.total2.p))
              const full = sz.total2.text ?? 'tagged: 1,522 bytes'
              const w = boldW(full, 20)
              return <g><Txt x={mid} y={lineY2} s={20} w={800} o={sO('total2')}>{tx}</Txt>{sz.check && <Check x={mid + w / 2 + 24} y={lineY2 - 7} s={0.75} o={sO('check')} />}</g>
            })()}
          </g>
        )
      })()}
      {mtuBracket && dflt(mtuBracket.o) > 0.001 && (() => {
        const by = G.y - (P ? 8 : 14), ly = G.y - (P ? 20 : 26)
        return (
          <g opacity={dflt(mtuBracket.o)}>
            <Bracket xa={C.data.x} xb={C.data.x + C.data.w} y={by} up={false} />
            <Txt x={C.data.cx} y={ly} s={19} w={800}>{typ(mtuBracket.text ?? 'MTU = 1,500', dflt(mtuBracket.p))}</Txt>
          </g>
        )
      })()}
      {totalBracket && dflt(totalBracket.o) > 0.001 && (() => {
        const by = G.yb + (P ? 42 : 48), ly = G.yb + (P ? 62 : 70)
        return (
          <g opacity={dflt(totalBracket.o)}>
            {glowR(G.x0, by - 6, G.x1 - G.x0, 10, totalBracket.hi || 0, 5)}
            <Bracket xa={G.x0} xb={G.x1} y={by} />
            <Txt x={mid} y={ly} s={19} w={800}>{typ(totalBracket.text ?? '= 1,518', dflt(totalBracket.p))}</Txt>
          </g>
        )
      })()}
      {J && (() => {
        const jb = P ? { x0: 24, x1: 516, y: 130, h: 32, sy: 178, sh: 24, sw: 78, tag: [512, 232], scale: [24, 118] } : { x0: 60, x1: 900, y: 120, h: 32, sy: 176, sh: 28, sw: 136, tag: [900, 236], scale: [60, 108] }
        const gap = (jb.x1 - jb.x0 - 6 * jb.sw) / 5
        const hdr = (w, full) => Math.max(5, (w * 18) / full)
        const six = clamp(dflt(J.six, 6) / 6) * 6
        const bigW = (jb.x1 - jb.x0) * clamp(dflt(J.p))
        return (
          <g opacity={dflt(J.o)}>
            {glowR(jb.scale[0] - 4, jb.scale[1] - 17, boldW('to scale') + 8, 24, J.scaleHi || 0, 6)}
            <Txt x={jb.scale[0]} y={jb.scale[1]} s={19} w={700} anchor="start" fill={SEC}>to scale</Txt>
            {bigW > 1 && (
              <g>
                <rect x={jb.x0} y={jb.y} width={bigW} height={jb.h} rx="5" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
                {glowR(jb.x0 + 1, jb.y, hdr(jb.x1 - jb.x0, 9022), jb.h, J.hdrHi || 0, 3)}
                <rect x={jb.x0 + 1.5} y={jb.y + 1.5} width={hdr(jb.x1 - jb.x0, 9022)} height={jb.h - 3} rx="2" fill={PRI} opacity="0.55" />
                {bigW > 160 && <Txt x={jb.x0 + bigW / 2} y={jb.y + jb.h / 2 + 7} s={19} w={800}>9,000</Txt>}
              </g>
            )}
            <g opacity={dflt(J.sixO)}>
              {Array.from({ length: 6 }, (_, i) => {
                const q = clamp(six - i)
                if (q <= 0.001) return null
                const x = jb.x0 + i * (jb.sw + gap)
                return (
                  <g key={i} opacity={q}>
                    <rect x={x} y={jb.sy} width={jb.sw} height={jb.sh} rx="4" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
                    {glowR(x + 1, jb.sy, hdr(jb.sw, 1518), jb.sh, J.hdrHi || 0, 3)}
                    <rect x={x + 1.5} y={jb.sy + 1.5} width={hdr(jb.sw, 1518)} height={jb.sh - 3} rx="2" fill={PRI} opacity="0.55" />
                    <Txt x={x + jb.sw / 2 + 3} y={jb.sy + jb.sh / 2 + 7} s={19} w={700}>1,500</Txt>
                  </g>
                )
              })}
            </g>
            {J.tag !== null && <Txt x={jb.tag[0]} y={jb.tag[1]} s={19} w={800} anchor="end" o={dflt(J.tagO, 0)}>{J.tag ?? '= 6 standard frames'}</Txt>}
          </g>
        )
      })()}
    </g>
  )
}

// ====================================================================================================================
// pairGeo + SwitchPair
// ====================================================================================================================
// pairGeo(P, variant = 'p1', at) → { variant, P, nodes: { BldgSW | BldgSW2 | LabPC | ImagingPC | Attacker: { type, x, y,
//   s, half, name: [x, y, anchor], sub: [x, y, anchor], addr: [x, y, anchor] } }, links: { t23 | t24: [[x, y], [x, y]],
//   ghost (the middle line between the two switches) }, access: { LabPC | ImagingPC | Attacker: [[x, y], [x, y]] }, ends:
//   { t23 | t24: { a: [x, y], b: [x, y] } } (Part 1's end tags, ABOVE the link at 18 % / 82 %; centres), trunkLabel:
//   [x, y] (under the trunk), ports / roles: { 'BldgSW.t23' …: [x, y, anchor] } (label lanes; roles are pill BASELINES),
//   cost: { t23, t24, eq } (centres; no `eq` on phones), hulls: { v1a | v999a | v1b | v30b: { rect, label: [x, y,
//   anchor], sub: [x, y, anchor] } }, labTag: [x, y, anchor], stub: { from, to, chip } , whatIf: [x0, y0, x1, y1],
//   bundle: [x0, y0, x1, y1], bundleLabel: [x, y], root: { BldgSW | BldgSW2: [x, y, anchor] }, blockAt (the default ✕
//   fraction), loop (the closed t23 → t24 path for the storm's copies) }.
// Variants: 'p1' = Part 1's single-trunk pair (native, hopping, tag b9): desktop BldgSW (260, 210), BldgSW2 (700, 210),
// trunk y 210 (x 316–644), LabPC (180, 370), the spare port / Attacker (360, 370), ImagingPC (700, 370), PC names y 412;
// phone BldgSW (130, 180), BldgSW2 (410, 180), trunk y 180, switch names y 222, PCs y 330, names y 370. 'p2' = Part 2's
// two-link pair (R4): desktop BldgSW (220, 210), BldgSW2 (740, 210), t23 y 196 / t24 y 224 (x 274–686), the label lanes
// (port names y 150 / 278, roles y 174 / 254), names beside the icons, subs y 241, LabPC (220, 380), ImagingPC (740, 380),
// names y 422, addresses y 446; phone BldgSW (130, 200), BldgSW2 (410, 200) (s 0.8), links y 190 / 210, names y 266, subs
// y 290, LabPC (80, 360), ImagingPC (410, 360), names y 400, addresses y 424. `at` { id: [x, y] } moves a node.
const PAIR_NAMES = { BldgSW: 'BldgSW', BldgSW2: 'BldgSW2', LabPC: 'LabPC', ImagingPC: 'ImagingPC', Attacker: 'attacker' }
const PAIR_ADDR = { LabPC: ['172.16.40.194', '…40.194'], ImagingPC: ['172.16.40.195', '…40.195'] }
export function pairGeo(P, variant = 'p1', at) {
  const two = variant === 'p2'
  const N = (type, x, y, s) => ({ type, x, y, s })
  let nodes, g
  if (!two) {
    nodes = P
      ? { BldgSW: N('switch', 130, 180, 1), BldgSW2: N('switch', 410, 180, 1), LabPC: N('pc', 80, 330, 0.8), Attacker: N('laptop', 220, 330, 1), ImagingPC: N('pc', 410, 330, 0.8) }
      : { BldgSW: N('switch', 260, 210, 1), BldgSW2: N('switch', 700, 210, 1), LabPC: N('pc', 180, 370, 1), Attacker: N('laptop', 360, 370, 1.1), ImagingPC: N('pc', 700, 370, 1) }
    g = P ? {
      linkY: [180, 180], gap: 2, swNames: { BldgSW: [130, 222, 'middle'], BldgSW2: [410, 222, 'middle'] }, swSubDy: 22, pcName: 370, pcAddr: 394,
      trunkLabel: [270, 206], ends: { a: [216, 158], b: [324, 158] }, labTag: [516, 120, 'end'],
      hulls: {
        v999a: { rect: [150, 240, 262, 296], label: [206, 262, 'middle'], sub: [206, 286, 'middle'] },
        v1b: { rect: [278, 240, 390, 296], label: [334, 262, 'middle'], sub: [334, 286, 'middle'] },
        v1a: { rect: [158, 296, 282, 414], label: [220, 404, 'middle'], sub: [220, 428, 'middle'] },
        v30b: { rect: [330, 300, 500, 420], label: [500, 292, 'end'], sub: [500, 444, 'end'] },
      },
      whatIf: [36, 128, 504, 236], whatIfTag: [48, 128, 'start'], stub: { chipY: 104 }, root: { BldgSW: [116, 132, 'end'], BldgSW2: [410, 132, 'middle'] },
    } : {
      linkY: [210, 210], gap: 2, swNames: { BldgSW: [196, 217, 'end'], BldgSW2: [764, 217, 'start'] }, swSubDy: 24, pcName: 412, pcAddr: 436,
      trunkLabel: [480, 236], ends: null, labTag: [700, 150, 'middle'],
      hulls: {
        v999a: { rect: [290, 248, 410, 312], label: [350, 272, 'middle'], sub: [350, 300, 'middle'] },
        v1b: { rect: [760, 248, 910, 312], label: [835, 272, 'middle'], sub: [835, 300, 'middle'] },
        v1a: { rect: [300, 330, 420, 440], label: [360, 432, 'middle'], sub: [360, 456, 'middle'] },
        v30b: { rect: [640, 330, 920, 440], label: [906, 432, 'end'], sub: [906, 456, 'end'] },
      },
      whatIf: [110, 146, 850, 262], whatIfTag: [122, 146, 'start'], stub: { chipY: 112 }, root: { BldgSW: [196, 182, 'end'], BldgSW2: [764, 182, 'start'] },
    }
  } else {
    nodes = P
      ? { BldgSW: N('switch', 130, 200, 0.8), BldgSW2: N('switch', 410, 200, 0.8), LabPC: N('pc', 80, 360, 0.8), ImagingPC: N('pc', 410, 360, 0.8), Attacker: N('laptop', 220, 360, 1) }
      : { BldgSW: N('switch', 220, 210, 1), BldgSW2: N('switch', 740, 210, 1), LabPC: N('pc', 220, 380, 1), ImagingPC: N('pc', 740, 380, 1), Attacker: N('laptop', 480, 380, 1.1) }
    g = P ? {
      linkY: [190, 210], gap: 1, swNames: { BldgSW: [130, 266, 'middle'], BldgSW2: [410, 266, 'middle'] }, swSubDy: 24, pcName: 400, pcAddr: 424,
      trunkLabel: [270, 236], ends: null, labTag: [516, 120, 'end'],
      ports: { 'BldgSW.t23': [178, 168, 'start'], 'BldgSW.t24': [178, 240, 'start'] },
      // (the plan's x 362 put a "root port" pill against the "Fa0/23" name; 376 leaves an 8-unit gap)
      roles: { 'BldgSW2.t23': [376, 168, 'end'], 'BldgSW2.t24': [376, 240, 'end'] },
      cost: { t23: [270, 168], t24: [270, 240] }, bundle: [176, 177, 364, 223], bundleLabel: [270, 320],
      whatIf: [30, 150, 510, 306], whatIfTag: [42, 150, 'start'], stub: { chipY: 112 }, root: { BldgSW: [116, 152, 'end'], BldgSW2: [410, 152, 'middle'] },
      hulls: {},
    } : {
      linkY: [196, 224], gap: 2, swNames: { BldgSW: [160, 217, 'end'], BldgSW2: [800, 217, 'start'] }, swSubDy: 24, pcName: 422, pcAddr: 446,
      trunkLabel: [480, 320], ends: null, labTag: [740, 150, 'middle'],
      ports: { 'BldgSW.t23': [280, 150, 'start'], 'BldgSW2.t23': [680, 150, 'end'], 'BldgSW.t24': [280, 278, 'start'], 'BldgSW2.t24': [680, 278, 'end'] },
      roles: { 'BldgSW.t23': [280, 174, 'start'], 'BldgSW2.t23': [680, 174, 'end'], 'BldgSW.t24': [280, 254, 'start'], 'BldgSW2.t24': [680, 254, 'end'] },
      cost: { t23: [560, 150], t24: [560, 278], eq: [560, 214] }, bundle: [278, 181, 682, 239], bundleLabel: [480, 320],
      whatIf: [70, 128, 890, 300], whatIfTag: [878, 128, 'end'], stub: { chipY: 112 }, root: { BldgSW: [160, 182, 'end'], BldgSW2: [800, 182, 'start'] },
      hulls: {},
    }
  }
  if (at) Object.entries(at).forEach(([id, q]) => { if (nodes[id]) nodes[id] = { ...nodes[id], x: q[0], y: q[1], s: q[2] ?? nodes[id].s } })
  Object.values(nodes).forEach(n => { n.half = n.type === 'switch' ? [54 * n.s, 20 * n.s] : n.type === 'laptop' ? [28 * n.s, 18 * n.s] : [32 * n.s, 26 * n.s] })
  const A = nodes.BldgSW, B = nodes.BldgSW2
  const xa = A.x + A.half[0] + g.gap, xb = B.x - B.half[0] - g.gap
  const links = two
    ? { t23: [[xa, g.linkY[0]], [xb, g.linkY[0]]], t24: [[xa, g.linkY[1]], [xb, g.linkY[1]]] }
    : { t23: [[xa, A.y], [xb, B.y]], t24: [[xa, A.y + 12], [xb, B.y + 12]] }
  links.ghost = [[xa, (A.y + B.y) / 2], [xb, (A.y + B.y) / 2]]
  Object.entries(nodes).forEach(([id, n]) => {
    if (n.type === 'switch') {
      n.name = g.swNames[id]
      n.sub = [n.name[0], n.name[1] + g.swSubDy, n.name[2]]
    } else {
      n.name = [n.x, g.pcName, 'middle']
      n.addr = [n.x, g.pcAddr, 'middle']
      n.sub = [n.x, g.pcAddr + 24, 'middle']
    }
  })
  const access = {}
  ;[['LabPC', A], ['Attacker', A], ['ImagingPC', B]].forEach(([id, sw]) => {
    const n = nodes[id]
    const top = [n.x, n.y - n.half[1] - 1]
    const dx = top[0] - sw.x
    access[id] = [[sw.x + clamp(dx * 0.4, -sw.half[0] + 10, sw.half[0] - 10), sw.y + sw.half[1] + 1], top]
  })
  const ends = {}
  ;['t23', 't24'].forEach(id => {
    const L = links[id]
    const q = f => pointAlong(L, f)
    ends[id] = g.ends ? { a: g.ends.a, b: g.ends.b } : { a: [q(0.18)[0], L[0][1] - 30], b: [q(0.82)[0], L[0][1] - 30] }
  })
  const loop = [links.t23[0], links.t23[1], links.t24[1], links.t24[0], links.t23[0]]
  const stub = { from: [A.x, A.y - A.half[1] - 1], to: [A.x, g.stub.chipY + 16], chip: [A.x, g.stub.chipY] }
  return { ...g, variant, P, two, nodes, links, access, ends, loop, stub, blockAt: 0.5 }
}
export function pairPoint(G, id) { const n = G.nodes[id]; return n ? [n.x, n.y] : null }
// pts from one node to another along the drawing (switch ⇄ switch over t23 / t24, PC ⇄ its switch over its access link)
export function pairPath(G, via, link = 't23') {
  const isSw = id => id === 'BldgSW' || id === 'BldgSW2'
  const pts = []
  const push = q => { const l = pts[pts.length - 1]; if (!l || l[0] !== q[0] || l[1] !== q[1]) pts.push(q) }
  via.forEach((v, i) => {
    if (i === 0) { push(G.access[v] ? G.access[v][1] : pairPoint(G, v)); return }
    const u = via[i - 1]
    if (!isSw(u) && isSw(v)) { push(G.access[u][0]); return }
    if (isSw(u) && !isSw(v)) { push(G.access[v][0]); push(G.access[v][1]); return }
    const L = G.links[link]
    if (u === 'BldgSW' && v === 'BldgSW2') { push(L[0]); push(L[1]) } else if (u === 'BldgSW2' && v === 'BldgSW') { push(L[1]); push(L[0]) }
  })
  return pts
}

// the attacker's laptop: a laptop outline; ghost = amber dashed (a what-if)
function LaptopIcon({ x, y, s = 1, o = 1, hi = 0, ghost = 0 }) {
  if (o <= 0.001) return null
  const st = ghost > 0.5 ? { stroke: WARN, strokeDasharray: '5 4' } : { stroke: SEC }
  return (
    <g opacity={o} data-obj="laptop">
      {hi > 0.001 && <rect x={x - 34 * s} y={y - 23 * s} width={68 * s} height={46 * s} rx={10 * s} fill={WARN} opacity={0.3 * clamp(hi)} />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x="-22" y="-17" width="44" height="28" rx="3" fill="var(--surface)" strokeWidth="2.6" {...st} />
        {ghost <= 0.5 && <rect x="-17" y="-12" width="34" height="18" rx="1.5" fill="var(--accent-blue)" fillOpacity="0.2" />}
        <path d="M -24 11 L 24 11 L 28 17 L -28 17 Z" fill="var(--surface)" strokeWidth="2.4" strokeLinejoin="round" {...st} />
      </g>
    </g>
  )
}
// an empty desk port (the spare-port slot): a dashed rounded square
function SparePort({ x, y, o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="spare port">
      {glowR(x - 16, y - 13, 32, 26, hi, 6)}
      <rect x={x - 16} y={y - 13} width="32" height="26" rx="5" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" strokeDasharray="5 4" />
      <path d="M -7 -5 L 7 -5 L 7 3 L 3 3 L 3 6 L -3 6 L -3 3 L -7 3 Z" transform={`translate(${x} ${y})`} fill="none" stroke={SEC} strokeWidth="1.6" />
    </g>
  )
}
// a chip riding a link: desktop KIT Chip (s 0.75, ≤ 8 characters), phone a text-less dot (w 22, s 0.6)
function RideChip({ P, x, y, text, o = 1, c }) {
  if (o <= 0.001) return null
  if (P || !text) return <Chip x={x} y={y} o={o} s={0.6} parts={[{ t: '', w: 22, c: c || PRI }]} />
  return <Chip x={x} y={y} o={o} s={0.75} parts={[{ t: text, w: Math.max(46, String(text).length * 11 + 22), c }]} />
}
const ROLE_SUB_GAP = 8
// an A1 role pill: 28 tall (np-2-1d Tag is 32, which touches the port-name lane), x, y = its vertical centre
const pillW = text => boldW(text) + 20
function RolePill({ x, y, text, anchor = 'start', o = 1, p = 1, hi = 0, tone = 'neutral' }) {
  if (o <= 0.001 || !text) return null
  const W = pillW(text), H = 28
  const x0 = anchor === 'end' ? x - W : anchor === 'middle' ? x - W / 2 : x
  const c = tone === 'warn' ? WARN : tone === 'soft' ? SEC : PRI
  return (
    <g opacity={o}>
      {glowR(x0, y - H / 2, W, H, hi, H / 2)}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={tone === 'warn' ? tint(WARN, 18) : 'var(--surface)'} stroke={c} strokeWidth={tone === 'warn' ? 2.6 : 2} />
      <Txt x={x0 + 10} y={y + 7} s={19} w={800} anchor="start">{typ(text, p)}</Txt>
    </g>
  )
}
// SwitchPair({ P, t, reduced, geo = links === 2 ? 'p2' : 'p1', at, o = 1, links = 1, trunks, nodes, access, hulls,
//   labTag, whatIf, ports, roles, cost, bundle, flows, copies, stub, mini, addrO = 1, ghostLink, traces, children })
// - trunks { t23 | t24: { o, p, hi, flow, dir, dashed, cut (amber what-if gap), cutAt, fault (red ✕), red (the storm),
//   thick, pulse, blocked (0..1: dashes + a neutral ✕ at blockAt, default the middle), blockAt, glowBlock, ends: { a | b:
//   { text, o, p, hi, warn } } (Part 1's end tags, above the link at 18 % / 82 %; on phones the NUMBER only: a leading
//   "native " is dropped) } } (t24 only with links: 2), trunkLabel { text, o, p, warn, hi } (desktop (480, 236), phone
//   (270, 206): under the trunk).
// - nodes { BldgSW | BldgSW2 | LabPC | ImagingPC | Attacker | Spare: { o, hi, ghost, dark (unpowered: Dev's red dot, a
//   fault), dim (0..1: the icon at 40 %, no dot), name, nameO = 1, sub, subO = 0,
//   subP = 1, subWarn, subHi, addr (default the PC's address; phones the short form), addrO = 0, addrP, root: { o, text =
//   'ROOT', ghost, hi } } }. Drawn by default: both switches and LabPC, ImagingPC; Attacker / Spare only when listed.
// - access { LabPC | ImagingPC | Attacker: { o, p, hi, flow, dir, dashed, warn } } (the PC cables; drawn with their PC).
// - hulls { v1a | v999a | v1b | v30b: { o, p, glow, label, labelO, labelP, sub, subO, subP, warn, rect, at } } (Part 1's
//   VLAN hulls: v999a / v1b = native's on BldgSW's / BldgSW2's side, v1a = hopping's spare ports + attacker, v30b = round
//   ImagingPC; `rect` / `at` override the place).
// - labTag { text, o, p }. whatIf (0..1): the amber dashed frame with its "what if" tag.
// - [P2] ports { 'BldgSW.t23' …: { text = 'Fa0/23' | 'Fa0/24', o, p, hi, ring } } (phones draw BldgSW's only);
//   roles { 'BldgSW.t23' …: { text, o, p, tone: 'neutral' | 'warn' | 'soft', hi, sub, subO } } (A1 pills, 28 tall, centred 6 (t24: 5)
//   above the lane's y; desktop sub = "alternate" on the pill's line, end-anchored 8 left of it; phones draw BldgSW2's only,
//   no sub);
//   cost { t23 | t24: { text, o, warn, pulse, dashed }, eq: { o, warn, pulse } } (no "=" on phones); bundle { o, p, glow,
//   label, labelO, labelP } (desktop "Po1 · port channel 1", phone "Po1" by default); flows [{ link, dir = 1, o, text, fat,
//   phase = 0, period = 1.6, p, stop, c }] (p = a fixed place 0..1; otherwise it loops; stop = the fraction where it halts);
//   copies [{ link = 't23', dir = 1, o, phase, text = 'copy' }] (the storm: each orbits t23 → t24, 1.6 s a lap); stub
//   { o, text, textO, p, hi, flow } (the router stub over BldgSW and its chip); mini { x, y, o } (an icon-only s 0.45 form
//   with two links; trunks' cut / hi / blocked / flows apply to it; nothing else is drawn); addrO (0 hides every PC address);
//   ghostLink { o, p } (a dashed line between the switches' middles).
// - traces [{ via, link, o, p, tone: 'ok' | 'warn' | 'neutral' }]: a soft band under a path (pairPath).
export function SwitchPair({ P, t = 0, reduced, geo, at, o = 1, links = 1, trunks = {}, trunkLabel, nodes = {}, access = {}, hulls = {}, labTag, whatIf = 0, ports = {}, roles = {}, cost = {}, bundle, flows = [], copies = [], stub, mini, addrO = 1, ghostLink, traces = [], children }) {
  if (o <= 0.001) return null
  const G = pairGeo(P, geo || (links === 2 ? 'p2' : 'p1'), at)
  if (mini) return <MiniPair P={P} t={t} reduced={reduced} o={o * dflt(mini.o)} x={mini.x} y={mini.y} trunks={trunks} flows={flows} />
  const def = { BldgSW: 1, BldgSW2: 1, LabPC: 1, ImagingPC: 1 }
  const nd = id => ({ o: nodes[id] || def[id] ? 1 : 0, ...(nodes[id] || {}) })
  const ids = links === 2 ? ['t23', 't24'] : ['t23']
  const swO = Math.min(nd('BldgSW').o, nd('BldgSW2').o)
  const anyPos = (f, L) => pointAlong(G.links[L], f)
  const trunkEl = id => {
    const v = trunks[id] || {}
    const lo = dflt(v.o) * swO
    if (lo <= 0.001) return null
    const bl = clamp(v.blocked || 0)
    return <Wire key={id} pts={G.links[id]} t={t} reduced={reduced} o={lo} p={dflt(v.p)} hi={v.hi || 0} flow={v.flow || 0} dir={v.dir || 1} dashed={Math.max(bl > 0.5 ? 1 : 0, v.dashed || 0)} warn={v.warn || 0} red={v.red || 0} cut={v.cut || 0} cutAt={dflt(v.cutAt, 0.5)} fault={v.fault || 0} stop={bl} stopAt={dflt(v.blockAt, G.blockAt)} stopS={0.65} pulse={v.pulse || 0} thick={v.thick || 0} />
  }
  const pos = (f, L, dir = 1) => anyPos(dir > 0 ? f : 1 - f, L)
  const hullEl = (k, v) => {
    const H = G.hulls?.[k]
    if (!v || dflt(v.o) <= 0.001 || (!H && !v.rect)) return null
    const rect = v.rect || H.rect
    const lab = v.at || H?.label
    const sub = v.subAt || H?.sub
    const c = v.warn ? WARN : PRI
    return (
      <g key={k}>
        <Hull rect={rect} o={v.o} p={dflt(v.p)} glow={v.glow || 0} r={14} w={2.2} c={c} />
        {v.label && lab && <Label x={lab[0]} y={lab[1]} anchor={lab[2]} text={v.label} o={dflt(v.o) * dflt(v.labelO)} p={dflt(v.labelP)} fill={v.warn ? WARN : PRI} hi={v.labelHi || 0} />}
        {v.sub && sub && <Label x={sub[0]} y={sub[1]} anchor={sub[2]} text={v.sub} o={dflt(v.o) * dflt(v.subO)} p={dflt(v.subP)} fill={v.subWarn ? WARN : PRI} />}
      </g>
    )
  }
  const nameEl = (id, n, v) => {
    const nO = dflt(v.nameO) * Math.min(1, v.o * 1.4)
    if (nO <= 0.001) return null
    const nm = v.name ?? PAIR_NAMES[id]
    if (P && nm.includes(' ') && n.type !== 'switch') {
      return nm.split(' ').map((w, i) => <Lt key={i} x={n.name[0]} y={n.name[1] + i * 22} s={19} w={700} o={nO}>{w}</Lt>)
    }
    return <Lt x={n.name[2] === 'middle' ? clampMid(P, n.name[0], boldW(nm, P ? 19 : 20)) : n.name[0]} y={n.name[1]} s={P ? 19 : 20} w={700} anchor={n.name[2]} o={nO}>{nm}</Lt>
  }
  const tO = (k, v) => dflt(v.o) * (trunks[k.split('.')[1]] ? dflt(trunks[k.split('.')[1]].o) : 1) * swO
  return (
    <g opacity={o}>
      {whatIf > 0.001 && (() => {
        const [x0, y0, x1, y1] = G.whatIf
        return (
          <g opacity={clamp(whatIf)} data-obj="what if">
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="16" fill="none" stroke={WARN} strokeWidth="2.4" strokeDasharray="10 7" />
            <Tag x={G.whatIfTag[0]} y={G.whatIfTag[1]} text="what if" tone="warn" anchor={G.whatIfTag[2]} />
          </g>
        )
      })()}
      {Object.entries(hulls).map(([k, v]) => hullEl(k, v))}
      {traces.map((tr, i) => {
        const pts = pairPath(G, tr.via, tr.link)
        const sh = partialPts(pts, dflt(tr.p))
        const c = tr.tone === 'warn' ? WARN : tr.tone === 'ok' ? OK : SEC
        return <path key={`tr${i}`} d={dOf(sh)} fill="none" stroke={c} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={tr.tone === 'warn' ? '10 8' : undefined} opacity={0.3 * dflt(tr.o)} />
      })}
      {bundle && dflt(bundle.o) > 0.001 && (() => {
        const [x0, y0, x1, y1] = G.bundle
        return <Hull rect={[x0, y0, x1, y1]} o={bundle.o} p={dflt(bundle.p)} glow={bundle.glow || 0} r={(y1 - y0) / 2} w={2.4} />
      })()}
      {ghostLink && dflt(ghostLink.o) > 0.001 && <Wire pts={G.links.ghost} o={ghostLink.o} p={dflt(ghostLink.p)} ghost={1} />}
      {ids.map(trunkEl)}
      {/* access links */}
      {['LabPC', 'Attacker', 'ImagingPC'].map(id => {
        const v = access[id] || {}
        const no = nd(id).o
        if (no <= 0.001 || !G.access[id]) return null
        return <Wire key={`ac${id}`} pts={G.access[id]} t={t} reduced={reduced} o={dflt(v.o) * no * (id === 'Attacker' && (nodes.Attacker?.ghost || 0) > 0.5 ? 0.7 : 1)} p={dflt(v.p)} hi={v.hi || 0} flow={v.flow || 0} dir={v.dir || 1} dashed={v.dashed || ((nodes.Attacker?.ghost || 0) > 0.5 && id === 'Attacker' ? 1 : 0)} warn={v.warn || 0} pulse={v.pulse || 0} />
      })}
      {/* the router stub */}
      {stub && dflt(stub.o) > 0.001 && (
        <g opacity={dflt(stub.o) * nd('BldgSW').o}>
          <Wire pts={[G.stub.from, G.stub.to]} t={t} reduced={reduced} p={dflt(stub.p)} hi={stub.hi || 0} flow={stub.flow || 0} dir={-1} />
          {stub.text != null && <Tag x={G.stub.chip[0]} y={G.stub.chip[1]} text={stub.text} anchor="middle" tone="soft" o={dflt(stub.textO)} hi={stub.hi || 0} p={dflt(stub.textP)} />}
          {stub.text == null && <rect x={G.stub.chip[0] - 18} y={G.stub.chip[1] - 13} width="36" height="26" rx="13" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="4 4" />}
        </g>
      )}
      {/* bundle label */}
      {bundle && dflt(bundle.o) > 0.001 && dflt(bundle.labelO, 0) > 0.001 && (
        <Label x={G.bundleLabel[0]} y={G.bundleLabel[1]} anchor="middle" text={bundle.label ?? (P ? 'Po1' : 'Po1 · port channel 1')} o={dflt(bundle.o) * dflt(bundle.labelO, 0)} p={dflt(bundle.labelP)} hi={bundle.labelHi || 0} s={P ? 19 : 20} w={800} />
      )}
      {/* devices + names */}
      {['BldgSW', 'BldgSW2', 'LabPC', 'ImagingPC', 'Attacker'].map(id => {
        const n = G.nodes[id], v = nd(id)
        if (v.o <= 0.001) return null
        const icon = n.type === 'laptop'
          ? <LaptopIcon x={n.x} y={n.y} s={n.s} o={v.o} hi={v.hi || 0} ghost={v.ghost || 0} />
          : <Dev type={n.type} x={n.x} y={n.y} s={n.s} t={t} reduced={reduced} o={v.o} hi={v.hi || 0} ghost={v.ghost || 0} dark={v.dark || 0} />
        return <g key={id}><g opacity={1 - 0.6 * clamp(v.dim || 0)}>{icon}</g>{nameEl(id, n, v)}</g>
      })}
      {nodes.Spare && dflt(nodes.Spare.o) > 0.001 && <SparePort x={G.nodes.Attacker.x} y={G.nodes.Attacker.y} o={dflt(nodes.Spare.o)} hi={nodes.Spare.hi || 0} />}
      {/* subs, addresses, ROOT badges */}
      {['BldgSW', 'BldgSW2', 'LabPC', 'ImagingPC', 'Attacker'].map(id => {
        const n = G.nodes[id], v = nd(id)
        if (v.o <= 0.001) return null
        const addr = v.addr ?? (PAIR_ADDR[id] ? PAIR_ADDR[id][P ? 1 : 0] : null)
        const rb = v.root
        const ra = G.root[id]
        return (
          <g key={`x${id}`}>
            {v.sub && (v.subO || 0) > 0.001 && <Label x={n.sub[0]} y={n.sub[1]} anchor={n.sub[2]} text={v.sub} o={v.subO * v.o} p={dflt(v.subP)} hi={v.subHi || 0} fill={v.subWarn ? WARN : PRI} />}
            {addr && n.addr && (v.addrO || 0) * addrO > 0.001 && <Lt x={clampMid(P, n.addr[0], monoW(addr))} y={n.addr[1]} s={19} w={700} mono o={v.addrO * addrO * v.o}>{typ(addr, dflt(v.addrP))}</Lt>}
            {rb && ra && dflt(rb.o) > 0.001 && <Tag x={ra[0]} y={ra[1]} anchor={ra[2]} text={rb.text ?? 'ROOT'} tone="neutral" dash={rb.ghost} o={dflt(rb.o) * (rb.ghost ? 0.85 : 1)} hi={rb.hi || 0} />}
          </g>
        )
      })}
      {/* Part 1's end tags + trunk label */}
      {ids.map(id => {
        const ends = trunks[id]?.ends
        if (!ends) return null
        return ['a', 'b'].map(side => {
          const e = ends[side]
          if (!e || dflt(e.o) <= 0.001) return null
          const q = G.ends[id][side]
          const text = P ? String(e.pText ?? e.text).replace(/^native\s+/, '') : e.text
          return <Tag key={`${id}${side}`} x={q[0]} y={q[1]} anchor="middle" text={text} tone={e.warn ? 'warn' : 'neutral'} o={dflt(e.o) * swO} p={dflt(e.p)} hi={e.hi || 0} />
        })
      })}
      {trunkLabel && dflt(trunkLabel.o) > 0.001 && <Label x={G.trunkLabel[0]} y={G.trunkLabel[1]} anchor="middle" text={trunkLabel.text} o={dflt(trunkLabel.o)} p={dflt(trunkLabel.p)} hi={trunkLabel.hi || 0} fill={trunkLabel.warn ? WARN : PRI} />}
      {/* [P2] label lanes: port names, roles, costs */}
      {G.ports && Object.entries(ports).map(([k, v]) => {
        const q = G.ports[k]
        if (!q || !v || tO(k, v) <= 0.001) return null
        return <Label key={`p${k}`} x={q[0]} y={q[1]} anchor={q[2]} text={v.text ?? (k.endsWith('t24') ? 'Fa0/24' : 'Fa0/23')} o={tO(k, v)} p={dflt(v.p)} hi={v.hi || 0} ring={v.ring || 0} />
      })}
      {G.roles && Object.entries(roles).map(([k, v]) => {
        const q = G.roles[k]
        if (!q || !v || tO(k, v) <= 0.001 || !v.text) return null
        const W = pillW(v.text)
        const x0 = q[2] === 'end' ? q[0] - W : q[0]
        return (
          <g key={`r${k}`}>
            <RolePill x={q[0]} y={q[1] - (k.endsWith('t24') ? 5 : 6)} anchor={q[2]} text={v.text} tone={v.tone || 'neutral'} o={tO(k, v)} p={dflt(v.p)} hi={v.hi || 0} />
            {!P && v.sub && dflt(v.subO) > 0.001 && <Label x={q[2] === 'end' ? x0 - ROLE_SUB_GAP : x0 + W + ROLE_SUB_GAP} y={q[1]} anchor={q[2] === 'end' ? 'end' : 'start'} text={v.sub} o={tO(k, v) * dflt(v.subO)} fill={SEC} />}
          </g>
        )
      })}
      {G.cost && ['t23', 't24'].map(k => {
        const v = cost[k]
        if (!v || dflt(v.o) <= 0.001) return null
        return <CostCircle key={`c${k}`} x={G.cost[k][0]} y={G.cost[k][1]} text={v.text} o={dflt(v.o)} warn={v.warn || 0} pulse={v.pulse || 0} dashed={v.dashed} />
      })}
      {G.cost?.eq && cost.eq && dflt(cost.eq.o) > 0.001 && (
        <g opacity={dflt(cost.eq.o)}>
          {(cost.eq.pulse || 0) > 0.001 && <circle cx={G.cost.eq[0]} cy={G.cost.eq[1]} r={12 + 4 * clamp(cost.eq.pulse)} fill={WARN} opacity={0.3 * clamp(cost.eq.pulse)} />}
          <Txt x={G.cost.eq[0]} y={G.cost.eq[1] + 8} s={24} w={900} fill={cost.eq.warn === 0 ? PRI : WARN}>=</Txt>
        </g>
      )}
      {labTag && dflt(labTag.o) > 0.001 && <Label x={G.labTag[0]} y={G.labTag[1]} anchor={G.labTag[2]} text={labTag.text} o={dflt(labTag.o)} p={dflt(labTag.p)} hi={labTag.hi || 0} />}
      {/* riding chips: flows + the storm's copies */}
      {flows.map((f, i) => {
        if (dflt(f.o) <= 0.001 || !G.links[f.link || 't23']) return null
        const L = f.link || 't23'
        const per = f.period || 1.6
        const base = f.p != null ? clamp(f.p) : reduced ? 0.5 : ((t / per + (f.phase || 0)) % 1 + 1) % 1
        const u = f.stop != null ? Math.min(base, f.stop) : base
        const n = f.fat ? 3 : 1
        const step = ((P || !f.text ? 22 * 0.6 : Math.max(46, String(f.text).length * 11 + 22) * 0.75) + 8) / (pathLen(G.links[L]) || 1)
        return Array.from({ length: n }, (_, j) => {
          const uu = clamp(u - j * step)
          if (f.p == null && j > 0 && u - j * step < 0) return null
          const q = pos(uu, L, f.dir || 1)
          return <RideChip key={`f${i}-${j}`} P={P} x={q[0]} y={q[1]} text={f.text} o={dflt(f.o) * swO} c={f.c} />
        })
      })}
      {links === 2 && copies.map((cp, i) => {
        if (dflt(cp.o) <= 0.001) return null
        const u0 = reduced ? 0.25 : ((t / 1.6 + (cp.phase || 0) + (cp.link === 't24' ? 0.5 : 0)) % 1 + 1) % 1
        const u = (cp.dir || 1) > 0 ? u0 : 1 - u0
        const q = pointAlong(G.loop, u)
        return <RideChip key={`cp${i}`} P={P} x={q[0]} y={q[1]} text={cp.text ?? 'copy'} o={dflt(cp.o) * swO} c={cp.c} />
      })}
      {children}
    </g>
  )
}
// the icon-only mini pair (StpClock's corner): two s 0.45 switches and two links; desktop centre (790, 52), phone (270, 495)
function MiniPair({ P, t, reduced, o = 1, x, y, trunks = {}, flows = [] }) {
  if (o <= 0.001) return null
  const cx = x ?? (P ? 270 : 790), cy = y ?? (P ? 495 : 52)
  const d = P ? 100 : 90, s = 0.45
  const a = [cx - d, cy], b = [cx + d, cy]
  const hw = 54 * s + 2
  const L = { t23: [[a[0] + hw, cy - 5], [b[0] - hw, cy - 5]], t24: [[a[0] + hw, cy + 5], [b[0] - hw, cy + 5]] }
  return (
    <g opacity={o} data-obj="mini pair">
      {['t23', 't24'].map(k => {
        const v = trunks[k] || {}
        return <Wire key={k} pts={L[k]} t={t} reduced={reduced} o={dflt(v.o)} hi={v.hi || 0} dashed={v.blocked > 0.5 || v.dashed ? 1 : 0} cut={v.cut || 0} w={2.4} red={v.red || 0} />
      })}
      <Dev type="switch" x={a[0]} y={a[1]} s={s} t={t} reduced={reduced} />
      <Dev type="switch" x={b[0]} y={b[1]} s={s} t={t} reduced={reduced} />
      {flows.map((f, i) => {
        if (dflt(f.o) <= 0.001 || !L[f.link || 't23']) return null
        const per = f.period || 1.2
        const u = f.p != null ? clamp(f.p) : reduced ? 0.5 : ((t / per + (f.phase || 0)) % 1 + 1) % 1
        const q = pointAlong((f.dir || 1) > 0 ? L[f.link || 't23'] : [...L[f.link || 't23']].reverse(), u)
        return <circle key={i} cx={q[0]} cy={q[1]} r="3.5" fill={PRI} opacity={dflt(f.o)} />
      })}
    </g>
  )
}
export function miniPairGeo(P, x, y) {
  const cx = x ?? (P ? 270 : 790), cy = y ?? (P ? 495 : 52)
  const d = P ? 100 : 90
  return { a: [cx - d, cy], b: [cx + d, cy], t23: [[cx - d + 26, cy - 5], [cx + d - 26, cy - 5]], t24: [[cx - d + 26, cy + 5], [cx + d - 26, cy + 5]] }
}

// ====================================================================================================================
// DoubleTagFrame — TagFrame's drawing (np-2-1d.js) COPIED, with two tag cells: [outer][inner][frame]
// ====================================================================================================================
// x, y = the WHOLE chip's centre (anchor 'start': x = its left edge); outer { text, o, p, drop (0..1: lifts off with an amber
// flash and fades), glow }, inner { text, o, p, glow, warn (amber text) }; label = the body text ('frame'); check (✓), badge
// (red ✕: a fault), stop (neutral ✕: by design), fault (0..1: a red outline round the chip). Desktop cells 48 + 48 + body
// 80 = 176 wide; phone 40 + 40 + 72 = 152. Cells are fixed: when the outer tag drops, its slot stays empty.
export function DoubleTagFrame({ P, x, y, o = 1, anchor = 'middle', outer, inner, label = 'frame', glow = 0, check = 0, badge = 0, stop = 0, fault = 0 }) {
  if (o <= 0.001) return null
  const cw = P ? 40 : 48, bw = P ? 72 : 80, H = 34
  const W = cw * 2 + bw
  const X0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  const bx = X0 + 2 * cw
  const V0 = X0 + cw * clamp(outer ? dflt(outer.drop, 0) : 0)
  const cell = (c, i, v) => {
    if (!v) return null
    const dr = clamp(v.drop || 0)
    const ty = y - dr * 26
    const tO = dflt(v.o) * (1 - dr)
    const cx0 = X0 + i * cw
    return (
      <g key={i}>
        {dr > 0.001 && <rect x={cx0 - 5} y={ty - H / 2 - 5} width={cw + 10 - 3} height={H + 10} rx="10" fill={WARN} opacity={0.4 * Math.sin(Math.PI * dr)} />}
        {tO > 0.001 && (
          <g opacity={tO}>
            {glowR(cx0, ty - H / 2, cw - 3, H, v.glow || 0, 8)}
            <rect x={cx0} y={ty - H / 2} width={cw - 3} height={H} rx="8" fill={tint('var(--text-primary)', 14)} stroke={PRI} strokeWidth="2.4" />
            {v.text && <Txt x={cx0 + (cw - 3) / 2} y={ty + 7} s={19} w={800} fill={v.warn ? 'var(--warning)' : PRI}>{typ(v.text, dflt(v.p))}</Txt>}
          </g>
        )}
      </g>
    )
  }
  return (
    <g opacity={o} data-obj="frame">
      {glowR(V0, y - H / 2, X0 + W - V0, H, glow, 8)}
      {fault > 0.001 && <rect x={V0 - 5} y={y - H / 2 - 5} width={X0 + W - V0 + 10} height={H + 10} rx="11" fill="none" stroke={FAULT} strokeWidth="2.6" opacity={clamp(fault)} />}
      {cell('outer', 0, outer)}
      {cell('inner', 1, inner)}
      <rect x={bx} y={y - H / 2} width={bw} height={H} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      <Txt x={bx + bw / 2} y={y + 7} s={19} w={800}>{label}</Txt>
      <Check x={X0 + W} y={y - H / 2} s={0.8} o={check} />
      {badge > 0.001 && <XBadge x={X0 + W} y={y - H / 2} s={0.8} o={clamp(badge)} />}
      {stop > 0.001 && <XBadge x={X0 + W} y={y - H / 2} s={0.8} o={clamp(stop)} tone="neutral" />}
    </g>
  )
}
export const doubleTagFrameW = P => (P ? 152 : 176)
