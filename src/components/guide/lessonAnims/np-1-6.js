'use client'
// Chapter 1.6 (topologies, architectures, traffic flows) shared drawings. Source of truth: docs/video-plans/network-plus-1-6.md
// (APPROVED v3), "Shared drawings (np-1-6.js)". The scenes live in np-1-6a.js … np-1-6d.js and import these, so a callback
// is literally the same picture. Every drawing is presentational: it takes opacities / progress values (0..1) that the
// scene computes from its cues, and never reads cues itself (t is only the clock for blinking LEDs and moving dashes).
// - BrightMap + brightSlots: the clinic's network, north-up (VpcMap-style fixed slots for nodes, links, hulls, the T
//   boundary, the VPC outline, the tunnel and every named tag slot; the `starRing` position morph blended by k)
// - FourQs: the four questions (a four-row copy of 1.5's FiveQs: slots, compact badge, chip, ticks, fold)
// - SiteBox: a WAN site (building outline, HQ flag, dead, snow, airport cross-fade, label lanes)
// - ShapeNet + shapeLayouts: generic fixed node/link layouts (cross-fade two of them; no position blending)
// - MeshRing + ringPos + meshPanelGeo, PartialMesh, WirelessRow: the mesh scene's four pictures
// - TierStack + tierGeo: the three-tier campus (collapsed, floors, servers, vlan variants)
// - Fabric + fabricGeo: spine and leaf (fixed layouts per spines × leaves, cables, paths, flows, dead spine, stop links)
// - LoopTri + loopGeo + loopPoint, LeafLoop: the two loop triangles and the two-leaf / four-spine Spanning Tree picture
// - FlowView + flowGeo: the data center, north-up (compass, cloud, firewall, two server sets, arrows, arcs, fences)
// - Ladder: the chapter in one breath (ten glyph + name rows)
// - StoryGlyph: story-only art (photo, xray, airport, plane, ups, street, mainroad, highway, car, padlock, camera, and
//   small helpers: magnifier, shield, snow, speech, prompt, stopwatch, coin, antenna, calendar, house, battery)
// The generic shape glyphs (hub-spoke, p2p, mesh, hybrid, tiers, collapsed, ns, ew, balance, rack, cdp-ring) are np-1-2
// `Glyph` kinds. Whiteboard (+ its 1.6 `deck`), DockChip and RowTable are np-1-5; LabStrip / LogLines np-1-4; Tube,
// Person and BadgeReader np-1-3.
// Never scale text: device `s` scales shapes only; labels are drawn by these drawings at full size (desktop ≥ 20, phone
// ≥ 19 units) in named lanes. Map labels carry a background halo so a hull or link passing behind never cuts a word.
import { useId } from 'react'
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph, Appl } from '@/components/guide/lessonAnims/np-1-2'
import { Tube } from '@/components/guide/lessonAnims/np-1-3'
import { PhotoIcon, FilmIcon, RowTable } from '@/components/guide/lessonAnims/np-1-5'

const { Txt, Device, DevShape, Chip, Check, XBadge, Firewall, tint, clamp, mix } = KIT

const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const dflt = (v, d = 1) => (v == null ? d : v)
const easeK = x => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)
const FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)', WARN = 'var(--warning)'
const glowRect = (x, y, w, h, k, rx = 12, c = WARN) => (k > 0.001 ? <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx={rx + 4} fill={c} opacity={0.3 * k} /> : null)
export const lerpPt = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]

// A label with a background halo (so a hull or link line passing behind it never cuts the word).
export function Lt({ x, y, s = 20, w = 700, anchor = 'middle', fill = 'var(--text-primary)', o = 1, halo = true, mono, children }) {
  if (o <= 0.001 || children == null || children === '') return null
  return (
    <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={anchor} opacity={o} fontFamily={mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : undefined}
      stroke={halo ? 'var(--background)' : undefined} strokeWidth={halo ? 5 : undefined} strokeLinejoin="round" paintOrder="stroke">{KIT.supSpans(children, s, false)}</text>
  )
}

// A rounded polygon path (corner radius r) through pts.
export function roundPath(pts, r = 14, closed = true) {
  const n = pts.length
  if (n < 2) return ''
  let d = ''
  for (let i = 0; i < n; i++) {
    const p = pts[i]
    if (!closed && (i === 0 || i === n - 1)) { d += `${i ? 'L' : 'M'} ${p[0]} ${p[1]} `; continue }
    const a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n]
    const la = Math.hypot(p[0] - a[0], p[1] - a[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1])
    const rr = Math.min(r, la / 2, lb / 2)
    const p1 = [p[0] + ((a[0] - p[0]) * rr) / la, p[1] + ((a[1] - p[1]) * rr) / la]
    const p2 = [p[0] + ((b[0] - p[0]) * rr) / lb, p[1] + ((b[1] - p[1]) * rr) / lb]
    d += `${i ? 'L' : 'M'} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q ${p[0]} ${p[1]} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)} `
  }
  return closed ? d + 'Z' : d
}
const pathLen = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0)
// the point at fraction q along a polyline
export function pointAlong(pts, q) {
  const L = pathLen(pts)
  let d = clamp(q) * L
  for (let i = 1; i < pts.length; i++) {
    const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
    if (d <= s || i === pts.length - 1) return lerpPt(pts[i - 1], pts[i], s ? clamp(d / s) : 1)
    d -= s
  }
  return pts[pts.length - 1]
}
// the first fraction q of a polyline, as points
export function partialPts(pts, q) {
  if (q >= 0.999) return pts
  const L = pathLen(pts)
  let d = clamp(q) * L
  const out = [pts[0]]
  for (let i = 1; i < pts.length; i++) {
    const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
    if (d >= s) { out.push(pts[i]); d -= s; continue }
    out.push(lerpPt(pts[i - 1], pts[i], s ? d / s : 0))
    break
  }
  return out
}
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')

// Device half sizes (unscaled), so overlays (red dot, "?" pill, shield, badge) land on the icon's corner.
const HALF = { pc: [32, 26], switch: [54, 20], router: [28, 28], server: [24, 34], cloud: [58, 30], ap: [38, 26], modem: [38, 26], hub: [48, 20], firewall: [34, 24], db: [26, 33] }
export const halfOf = (type, s = 1) => (HALF[type] || [28, 28]).map(v => v * s)

// One network device with the chapter's states. type: pc | switch | router | server | cloud | ap | modem | hub | firewall.
// dark 0..1 = unpowered (icon at 35%, LEDs off, red dot: a fault); offline 0..1 = powered but cut off (icon at full,
// screen grey, LEDs off, red dot); q 0..1 = a "?" pill at the top-right (unknown); hi = a soft glow; ghost 0..1 = a dashed
// outline only ("what if"); dead 0..1 = a red ✕ badge (a fault); shield / badge are TierStack's.
export function Dev({ type, x, y, s = 1, t = 0, reduced, o = 1, hi = 0, glowColor = WARN, dark = 0, offline = 0, q = 0, ghost = 0, dead = 0, stroke }) {
  if (o <= 0.001) return null
  const [hw, hh] = halfOf(type, s)
  const fade = 1 - 0.65 * clamp(dark)
  const off = Math.max(clamp(dark), clamp(offline))
  const body = ghost > 0.5
    ? <rect x={x - hw} y={y - hh} width={hw * 2} height={hh * 2} rx={type === 'router' ? hw : 8 * s} fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 5" />
    : type === 'ap' || type === 'modem'
      ? <Appl x={x} y={y} kind={type === 'ap' ? 'wifi' : 'modem'} s={s} glow={hi} glowColor={glowColor} stroke={stroke} />
      : type === 'firewall'
        ? <g>{hi > 0.001 && <rect x={x - hw - 8} y={y - hh - 8} width={hw * 2 + 16} height={hh * 2 + 16} rx="12" fill={glowColor} opacity={0.3 * hi} />}<g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}><Firewall x={x} y={y} /></g></g>
        : <Device type={type} x={x} y={y} s={s} t={t} reduced={reduced} glow={hi} glowColor={glowColor} stroke={stroke} />
  return (
    <g opacity={o} data-obj={type}>
      <g opacity={fade * (ghost > 0.5 ? 1 : 1 - 0.6 * clamp(ghost))}>{body}</g>
      {off > 0.001 && ghost <= 0.5 && (
        <g opacity={off * fade} transform={`translate(${x} ${y}) scale(${s})`}>
          {type === 'switch' && [-36, -24, -12, 0, 12, 24, 36].map(dx => <rect key={dx} x={dx - 3.5} y="5" width="7" height="6" rx="1" fill="var(--surface)" />)}
          {type === 'server' && [-22, -6, 10].map(dy => <circle key={dy} cx="11" cy={dy + 5} r="3" fill="var(--background)" />)}
          {type === 'pc' && <rect x="-26" y="-20" width="52" height="30" rx="2" fill={tint('var(--text-secondary)', 45)} />}
        </g>
      )}
      {off > 0.001 && <circle cx={x + hw - 3} cy={y - hh + 3} r="6" fill={FAULT} stroke="var(--background)" strokeWidth="2" opacity={off} />}
      {q > 0.001 && (
        <g opacity={q} transform={`translate(${x + hw - 2} ${y - hh - 4})`}>
          <rect x="-13" y="-13" width="26" height="26" rx="13" fill="var(--surface)" stroke={WARN} strokeWidth="2.2" />
          <text x="0" y="7" fontSize="19" fontWeight="900" textAnchor="middle" fill="var(--text-primary)">?</text>
        </g>
      )}
      {dead > 0.001 && <XBadge x={x + hw - 2} y={y - hh - 2} s={0.8} o={dead} />}
    </g>
  )
}

// A link line with the chapter's states. a, b: [x, y]. p: draw progress (from a, or from b when rev); dash 0..1 cross-fades
// to a faint dashed line (unknown / physical only); solid 0..1 draws a solid line over it from a (discovery); hi = amber
// glow; flow 0..1 = moving dashes (dir 1 = a → b, −1 = b → a); lane = a perpendicular offset (±12) for a flow beside the
// link; cut 0..1 = red ✕ at the midpoint (a fault); stop 0..1 = neutral ✕; red 0..1 = the line flashes red; grey 0..1 =
// dims to --border; thick 0..1 = a 5-unit rounded cable; plug 0..1 = small dots at both ends (ra / rb from the centres).
export function Link({ a, b, t = 0, reduced, o = 1, p = 1, rev, dash = 0, solid, hi = 0, flow = 0, dir = 1, lane = 0, cut = 0, stop = 0, red = 0, grey = 0, thick = 0, plug = 0, ra = 26, rb = 26, w = 3, c, dashed }) {
  if (o <= 0.001 || p <= 0.001) return null
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  const nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len
  const A0 = [a[0] + nx * lane, a[1] + ny * lane], B0 = [b[0] + nx * lane, b[1] + ny * lane]
  const [P0, P1] = rev ? [lerpPt(B0, A0, clamp(p)), B0] : [A0, lerpPt(A0, B0, clamp(p))]
  const mid = lerpPt(A0, B0, 0.5)
  const sw = mix(w, 5, clamp(thick))
  const base = c || 'var(--text-secondary)'
  const ln = (extra, k) => <line key={k} x1={P0[0]} y1={P0[1]} x2={P1[0]} y2={P1[1]} strokeLinecap="round" {...extra} />
  const solidO = 1 - clamp(dash)
  const off = reduced ? 0 : -((t * 40) % 16) * dir
  return (
    <g opacity={o}>
      {hi > 0.001 && ln({ stroke: WARN, strokeWidth: sw + 9, opacity: 0.35 * hi }, 'hi')}
      {dash > 0.001 && ln({ stroke: base, strokeWidth: 2, strokeDasharray: '6 7', opacity: 0.6 * dash }, 'dash')}
      {solidO > 0.001 && ln({ stroke: grey > 0.001 ? 'var(--border)' : base, strokeWidth: sw, opacity: solidO * (1 - 0.45 * clamp(grey)), strokeDasharray: dashed ? '8 6' : undefined }, 'base')}
      {solid != null && solid > 0.001 && <line x1={A0[0]} y1={A0[1]} x2={mix(A0[0], B0[0], clamp(solid))} y2={mix(A0[1], B0[1], clamp(solid))} stroke={base} strokeWidth={sw} strokeLinecap="round" />}
      {red > 0.001 && ln({ stroke: FAULT, strokeWidth: sw + 1, opacity: red }, 'red')}
      {flow > 0.001 && ln({ stroke: 'var(--text-primary)', strokeWidth: 3, strokeDasharray: '7 9', strokeDashoffset: off, opacity: flow }, 'flow')}
      {plug > 0.001 && [lerpPt(A0, B0, ra / len), lerpPt(B0, A0, rb / len)].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r="4.5" fill="var(--text-primary)" opacity={plug} />)}
      {cut > 0.001 && <XBadge x={mid[0]} y={mid[1]} s={0.75} o={cut} />}
      {stop > 0.001 && <XBadge x={mid[0]} y={mid[1]} s={0.75} o={stop} tone="neutral" />}
    </g>
  )
}

// A dashed rounded hull (behind the nodes) from a polygon, a rect [x0, y0, x1, y1] or an ellipse [cx, cy, rx, ry].
export function Hull({ pts, rect, ellipse, o = 1, p = 1, glow = 0, c = 'var(--text-primary)', r = 16, w = 2.4, dash = '9 7' }) {
  const mid = useId().replace(/:/g, '')
  if (o <= 0.001 || p <= 0.001) return null
  const st = { fill: 'none', stroke: c, strokeWidth: w, strokeDasharray: dash, strokeLinejoin: 'round' }
  let d
  if (ellipse) {
    const [cx, cy, rx, ry] = ellipse
    d = `M ${cx} ${cy - ry} A ${rx} ${ry} 0 1 1 ${cx - 0.01} ${cy - ry} Z`
  } else {
    const P_ = pts || [[rect[0], rect[1]], [rect[2], rect[1]], [rect[2], rect[3]], [rect[0], rect[3]]]
    d = roundPath(P_, r)
  }
  return (
    <g opacity={o}>
      {glow > 0.001 && <path d={d} fill="none" stroke={WARN} strokeWidth={w + 10} opacity={0.3 * glow} />}
      {p >= 0.999 ? <path d={d} {...st} /> : (
        <>
          <mask id={`hm${mid}`} maskUnits="userSpaceOnUse" x="-50" y="-50" width="1100" height="800">
            <path d={d} fill="none" stroke="#fff" strokeWidth={w + 6} pathLength="1" strokeDasharray={`${p} 1`} />
          </mask>
          <path d={d} {...st} mask={`url(#hm${mid})`} />
        </>
      )}
    </g>
  )
}

// ====================================================================================================================
// BrightMap
// ====================================================================================================================
// Node ids (the on-screen names): BackupISP, ISP, Cloud, modem, R1, WebHost, SW1, ClinicFiber, AnnexSW, FrontDesk,
// ExamRoom, Records, ExamAP, KennelPC; star-ring only: newPC. Link ids: 'a-b' as listed in BRIGHT_LINKS.
export const BRIGHT_LINKS = [
  ['BackupISP', 'modem'], ['modem', 'R1'], ['R1', 'ISP'], ['ISP', 'Cloud'], ['ISP', 'WebHost'], ['R1', 'SW1'],
  ['SW1', 'FrontDesk'], ['SW1', 'ExamRoom'], ['SW1', 'Records'], ['SW1', 'ExamAP'], ['SW1', 'ClinicFiber'],
  ['ClinicFiber', 'AnnexSW'], ['AnnexSW', 'KennelPC'], ['SW1', 'newPC'],
]
export const BRIGHT_NAMES = { modem: 'cable modem', newPC: 'new PC' }
// slots: { nodes: { id: { type, x, y, s, lbl: [x, y, anchor], text } }, ring: { id: { x, y, lbl } }, annex, annexTag,
// boundary (T outline points), vpc, vpcTag, tunnel (points), hulls { down, sw1, annex, isp, all, star }, tag { slot:
// [[x, y, anchor], …] }, and the scene spots (hops, ups, hub, timer, portTags, person, customer, media, clock, table,
// noBackup, spare, closet, legend, boundaryTag, southChip)
export function brightSlots(P) {
  if (!P) {
    const n = (type, x, y, lbl, s = 0.85) => ({ type, x, y, s, lbl })
    return {
      W: 960, H: 540,
      nodes: {
        BackupISP: n('router', 150, 122, [150, 84, 'middle']),
        ISP: n('router', 480, 122, [480, 84, 'middle']),
        Cloud: n('cloud', 820, 130, [820, 84, 'middle']),
        modem: n('modem', 300, 228, [262, 235, 'end']),
        R1: n('router', 480, 228, [514, 242, 'start']),
        WebHost: n('server', 660, 225, [690, 232, 'start']),
        SW1: n('switch', 480, 335, [424, 318, 'end']),
        ClinicFiber: n('switch', 680, 335, [680, 307, 'middle']),
        AnnexSW: n('switch', 840, 335, [840, 307, 'middle']),
        FrontDesk: n('pc', 180, 445, [180, 498, 'middle']),
        ExamRoom: n('pc', 320, 445, [320, 498, 'middle']),
        Records: n('server', 480, 445, [480, 498, 'middle']),
        ExamAP: n('ap', 620, 445, [620, 498, 'middle']),
        KennelPC: n('pc', 840, 445, [840, 498, 'middle']),
        newPC: n('pc', 400, 151, [366, 140, 'end']),
      },
      // the star ring (star b0–b2): SW1 in the middle, its six neighbours on a circle r 160
      ring: {
        SW1: { x: 480, y: 290, lbl: [546, 296, 'start'] },
        R1: { x: 480, y: 130, lbl: [510, 137, 'start'] },
        ClinicFiber: { x: 619, y: 210, lbl: [672, 217, 'start'] },
        ExamAP: { x: 619, y: 370, lbl: [658, 377, 'start'] },
        Records: { x: 480, y: 450, lbl: [480, 505, 'middle'] },
        ExamRoom: { x: 341, y: 370, lbl: [307, 377, 'end'] },
        FrontDesk: { x: 341, y: 210, lbl: [307, 217, 'end'] },
        newPC: { x: 400, y: 151, lbl: [366, 140, 'end'] },
      },
      newPCSub: [366, 164, 'end'],
      starHull: [480, 290, 160, 160],
      closet: [420, 266, 540, 314],
      annex: [776, 280, 912, 512], annexTag: [844, 270, 'middle'],
      boundary: [[120, 280], [430, 280], [430, 190], [580, 190], [580, 280], [920, 280], [920, 512], [120, 512]],
      boundaryTag: [128, 304, 'start'],
      vpc: [744, 62, 912, 168], vpcTag: [750, 192, 'start'],
      tunnel: [[498, 208], [660, 160], [782, 138]], tubeW: 22,
      hulls: {
        down: [[120, 404], [330, 404], [372, 296], [588, 296], [602, 315], [760, 315], [766, 246], [932, 246], [932, 524], [120, 524]],
        sw1: [[120, 404], [330, 404], [372, 290], [600, 290], [600, 404], [668, 404], [668, 524], [120, 524]],
        annex: [[776, 280], [912, 280], [912, 512], [776, 512]],
        isp: [[452, 60], [872, 60], [872, 156], [760, 172], [686, 200], [686, 262], [624, 262], [512, 170], [452, 150]],
        all: [[28, 66], [932, 66], [932, 526], [28, 526]],
      },
      tag: {
        left: [[40, 300, 'start'], [40, 324, 'start'], [40, 348, 'start']],
        leftB: [[40, 344, 'start'], [40, 368, 'start']],
        wanL: [[465, 175, 'end']],
        wanM: [[386, 256, 'middle'], [386, 278, 'middle']],
        isp: [[600, 104, 'middle']],
        tun: [[920, 184, 'end'], [920, 208, 'end']],
        fib: [[766, 378, 'end'], [766, 400, 'end']],
        annexTag: [[906, 400, 'end']],
        edge: [[514, 266, 'start']],
        route: [[514, 272, 'start']],
        sw1Spof: [[424, 342, 'end']],
        ispSpof: [[508, 100, 'start']],
        top: [[920, 48, 'end']],
        boundary: [[128, 304, 'start']],
        south: [[502, 304, 'start']],
        legend: [[66, 110, 'start'], [66, 140, 'start']],
      },
      fibLeader: [[760, 357], [760, 341]],
      noBackup: [528, 256, 652, 288], noBackupText: [590, 279], spareTag: [590, 248],
      ups: [390, 265], upsTag: [422, 272, 'start'],
      hub: [110, 330], timer: [548, 300], prompt: [548, 362],
      hops: [[494, 175], [650, 108]],
      portTags: { g01: [490, 306, 'start'], g00: [490, 278, 'start'], f05: [580, 360, 'middle'] },
      person: [410, 130], customer: [690, 60], customerTag: [668, 66, 'end'],
      media: { cat6: [250, 400, 'middle'], fiber: [766, 378, 'end'], coax: [224, 160, 'start'], gbps: [465, 290, 'end'], wifi: [664, 452, 'start'] },
      clock: [40, 30], table: [40, 400, 920, 512],
      pills: [[40, 48, 'start'], [500, 48, 'start']], tabs: [[40, 300, 'start'], [40, 344, 'start']],
      cdpLines: [[480, 440, 'middle'], [480, 470, 'middle']],
    }
  }
  const n = (type, x, y, lbl, s = 0.7) => ({ type, x, y, s, lbl })
  return {
    W: 540, H: 675,
    nodes: {
      BackupISP: n('router', 78, 120, [78, 86, 'middle']),
      WebHost: n('server', 176, 120, [176, 86, 'middle']),
      ISP: n('router', 270, 120, [270, 86, 'middle']),
      Cloud: n('cloud', 440, 120, [440, 86, 'middle'], 0.55),
      modem: n('modem', 80, 236, [80, 280, 'middle']),
      R1: n('router', 270, 236, [296, 243, 'start']),
      SW1: n('switch', 250, 360, [206, 342, 'end']),
      ClinicFiber: n('switch', 420, 360, [420, 334, 'middle']),
      FrontDesk: n('pc', 80, 470, [80, 515, 'middle']),
      ExamRoom: n('pc', 200, 470, [192, 515, 'middle']),
      Records: n('server', 316, 470, [316, 515, 'middle']),
      ExamAP: n('ap', 250, 590, [250, 637, 'middle']),
      AnnexSW: n('switch', 416, 480, [422, 513, 'start']),
      KennelPC: n('pc', 416, 590, [416, 637, 'middle']),
      newPC: n('pc', 200, 196, [200, 168, 'middle']),
    },
    ring: {
      SW1: { x: 270, y: 340, lbl: [320, 346, 'start'] },
      R1: { x: 270, y: 180, lbl: [296, 187, 'start'] },
      ClinicFiber: { x: 417, y: 260, lbl: [417, 234, 'middle'] },
      ExamAP: { x: 417, y: 420, lbl: [417, 461, 'middle'] },
      Records: { x: 270, y: 500, lbl: [270, 547, 'middle'] },
      ExamRoom: { x: 123, y: 420, lbl: [123, 461, 'middle'] },
      FrontDesk: { x: 123, y: 260, lbl: [123, 232, 'middle'] },
      newPC: { x: 200, y: 196, lbl: [200, 168, 'middle'] },
    },
    newPCSub: [200, 144, 'middle'],
    starHull: [270, 340, 170, 160],
    closet: [226, 316, 314, 364],
    annex: [360, 428, 516, 650], annexTag: [508, 452, 'end'],
    boundary: [[24, 304], [236, 304], [236, 204], [350, 204], [350, 304], [514, 304], [514, 650], [24, 650]],
    boundaryTag: [36, 326, 'start'],
    vpc: [364, 66, 514, 152], vpcTag: [420, 172, 'middle'],
    tunnel: [[284, 218], [300, 152], [406, 132]], tubeW: 20,
    hulls: {
      down: [[20, 420], [150, 420], [168, 316], [522, 316], [522, 658], [20, 658]],
      sw1: [[20, 400], [152, 400], [166, 312], [352, 312], [352, 370], [300, 370], [300, 432], [354, 432], [354, 656], [20, 656]],
      annex: [[360, 428], [516, 428], [516, 650], [360, 650]],
      isp: [[150, 66], [494, 66], [494, 152], [150, 152]],
      all: [[16, 66], [524, 66], [524, 658], [16, 658]],
    },
    tag: {
      top: [[270, 48, 'middle']],
      wanL: [[250, 172, 'end']],
      wanM: [[178, 200, 'middle'], [178, 224, 'middle']],
      isp: [[312, 176, 'start']],
      tun: [[430, 214, 'middle'], [430, 238, 'middle']],
      fib: [[404, 392, 'end'], [404, 416, 'end']],
      edge: [[296, 267, 'start']],
      ispSpof: [[294, 100, 'start']],
      pLeft: [[24, 326, 'start'], [24, 352, 'start'], [24, 378, 'start']],
      pLeftIn: [[36, 326, 'start'], [36, 352, 'start'], [36, 378, 'start']],
      boundary: [[36, 326, 'start']],
      south: [[36, 352, 'start']],
      legend: [[36, 48, 'start']],
    },
    noBackup: [280, 282, 380, 310], noBackupText: [330, 302], spareTag: [330, 302],
    ups: [150, 300], upsTag: [118, 306, 'end'],
    hub: [90, 360], timer: [310, 330], prompt: [310, 396],
    hops: [[250, 178], [350, 104]],
    portTags: { g01: [268, 330, 'start'], g00: [296, 276, 'start'], f05: [335, 382, 'middle'] },
    person: [340, 168], customer: [500, 200],
    media: { cat6: [118, 404, 'middle'], fiber: [414, 394, 'end'], coax: [92, 196, 'start'], gbps: [250, 300, 'end'], wifi: [325, 590, 'middle'] },
    clock: [24, 30], table: [24, 440, 350, 650],
    pills: [[150, 48, 'middle'], [390, 48, 'middle']], tabs: [[190, 48, 'middle'], [350, 48, 'middle']],
    cdpLines: [[36, 452, 'start'], [36, 478, 'start'], [36, 504, 'start']],
  }
}

// Where each node is drawn for a given layout blend (k 0..1 from the map to the star ring).
export function brightPoints(P, k = 0) {
  const S = brightSlots(P)
  const kk = easeK(clamp(k))
  const out = {}
  for (const [id, nd] of Object.entries(S.nodes)) {
    const r = S.ring[id]
    out[id] = r && id !== 'newPC' ? lerpPt([nd.x, nd.y], [r.x, r.y], kk) : [nd.x, nd.y]
  }
  return out
}

// A tag in a named slot: { slot, line (default 0), text, o, p (typing), c (colour), s, w, x / y / anchor overrides }
export function slotXY(P, slot, line = 0) {
  const S = brightSlots(P)
  const sl = S.tag[slot]
  if (!sl) return null
  return sl[Math.min(line, sl.length - 1)]
}

// BrightMap props:
// - nodes { id: { o, hi, dark, offline, q, ghost, dead } } (o defaults 1 for the map's nodes, 0 for newPC)
// - links { 'a-b': Link props (o, p, rev, dash, solid, hi, flow, dir, lane, cut, stop, red, grey, thick, plug) } (o
//   defaults 1 except SW1-newPC)
// - lbl { id: label opacity } (defaults to the node's o); names { id: text } (label text overrides)
// - oAll: everything; layout 'map' | 'starRing' and k (the ring morph; labels cross-fade at their new spots)
// - annexO (the annex outline + "kennel annex" / "annex" tag; 1 by default, 0 while the boundary shows); annexTag text
// - hulls { down | sw1 | annex | isp | all | star: { o, p (draw), glow } }
// - boundary { o, p, glow, tag, tagO } (the T outline); vpc { o, p, glow, tag, tagO }
// - tunnel { o, p, glow, dash } (the desktop ISP–WebHost link dims to 35% under it)
// - closet { o } (the star's closet outline)
// - tags [{ slot, line, text, o, p, c, s, w, x, y, anchor }] (fixed slots; see brightSlots().tag)
// - fibLeader 0..1 (desktop: the fib slot's leader line up to the fiber)
// - children: drawn last (above everything)
export function BrightMap({ P, t = 0, reduced, oAll = 1, layout = 'map', k = 0, nodes = {}, links = {}, lbl = {}, names = {}, annexO = 1, annexTag, hulls = {}, boundary, vpc, tunnel, closet, tags = [], fibLeader = 0, children }) {
  if (oAll <= 0.001) return null
  const S = brightSlots(P)
  const ringK = layout === 'starRing' ? clamp(k) : 0
  const pos = brightPoints(P, ringK)
  const fs = P ? 19 : 20
  const nOf = id => nodes[id] || {}
  const oOf = id => dflt(nOf(id).o, id === 'newPC' ? 0 : 1)
  const tunO = tunnel ? dflt(tunnel.o) * clamp(dflt(tunnel.p)) : 0
  const R = (id, dflt0) => { const nd = S.nodes[id]; const [hw, hh] = halfOf(nd.type, nd.s); return Math.max(hw, hh) * (dflt0 || 0.8) }
  const tagText = (tg, i) => {
    const xy = tg.x != null ? [tg.x, tg.y, tg.anchor || 'start'] : slotXY(P, tg.slot, tg.line || 0)
    if (!xy) return null
    return <Lt key={`tag${i}`} x={xy[0]} y={xy[1]} s={tg.s || fs} w={tg.w || 800} anchor={tg.anchor || xy[2]} fill={tg.c || 'var(--text-primary)'} o={dflt(tg.o)}>{typ(tg.text, dflt(tg.p))}</Lt>
  }
  const hullO = id => (hulls[id] ? dflt(hulls[id].o) : 0)
  const annexOutO = annexO * (1 - hullO('annex'))
  return (
    <g opacity={oAll} data-obj="bright map">
      {/* outlines behind everything */}
      {annexOutO > 0.001 && (
        <g opacity={annexOutO}>
          <rect x={S.annex[0]} y={S.annex[1]} width={S.annex[2] - S.annex[0]} height={S.annex[3] - S.annex[1]} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" />
        </g>
      )}
      {annexO > 0.001 && <Lt x={S.annexTag[0]} y={S.annexTag[1]} s={fs} w={700} anchor={S.annexTag[2]} fill="var(--text-secondary)" o={annexO}>{annexTag ?? (P ? 'annex' : 'kennel annex')}</Lt>}
      {['all', 'down', 'sw1', 'annex', 'isp'].map(id => hulls[id] && <Hull key={id} pts={S.hulls[id]} o={dflt(hulls[id].o)} p={dflt(hulls[id].p)} glow={hulls[id].glow || 0} />)}
      {hulls.star && <Hull ellipse={S.starHull} o={dflt(hulls.star.o)} p={dflt(hulls.star.p)} glow={hulls.star.glow || 0} />}
      {closet && dflt(closet.o) > 0.001 && <rect x={S.closet[0]} y={S.closet[1]} width={S.closet[2] - S.closet[0]} height={S.closet[3] - S.closet[1]} rx="12" fill={tint('var(--text-secondary)', 10)} stroke="var(--text-secondary)" strokeWidth="2" opacity={dflt(closet.o)} />}
      {boundary && dflt(boundary.o) > 0.001 && <Hull pts={S.boundary} o={dflt(boundary.o)} p={dflt(boundary.p)} glow={boundary.glow || 0} r={14} />}
      {vpc && dflt(vpc.o) > 0.001 && <Hull rect={S.vpc} o={dflt(vpc.o)} p={dflt(vpc.p)} glow={vpc.glow || 0} r={14} />}
      {/* links */}
      {BRIGHT_LINKS.map(([a, b]) => {
        const id = `${a}-${b}`
        const L = links[id] || {}
        let o = dflt(L.o, b === 'newPC' ? 0 : 1) * Math.min(oOf(a), oOf(b))
        if (!P && id === 'ISP-WebHost') o *= 1 - 0.65 * tunO
        if (o <= 0.001) return null
        return <Link key={id} a={pos[a]} b={pos[b]} t={t} reduced={reduced} ra={R(a)} rb={R(b)} {...L} o={o} />
      })}
      {/* the tunnel */}
      {tunnel && <Tube pts={S.tunnel} p={dflt(tunnel.p)} o={dflt(tunnel.o)} glow={tunnel.glow || 0} dash={tunnel.dash ? '7 6' : undefined} w={S.tubeW} />}
      {/* nodes */}
      {Object.entries(S.nodes).map(([id, nd]) => {
        const N = nOf(id)
        const o = oOf(id)
        if (o <= 0.001) return null
        const [x, y] = pos[id]
        return <Dev key={id} type={nd.type} x={x} y={y} s={nd.s} t={t} reduced={reduced} o={o} hi={N.hi || 0} dark={N.dark || 0} offline={N.offline || 0} q={N.q || 0} ghost={N.ghost || 0} dead={N.dead || 0} glowColor={N.glowColor} />
      })}
      {/* labels: map spots, cross-fading to the ring spots */}
      {Object.entries(S.nodes).map(([id, nd]) => {
        const lo = dflt(lbl[id], oOf(id))
        if (lo <= 0.001) return null
        const text = names[id] ?? BRIGHT_NAMES[id] ?? id
        const r = S.ring[id]
        const kOut = r && id !== 'newPC' ? 1 - clamp(ringK * 2) : 1
        const kIn = r && id !== 'newPC' ? clamp(ringK * 2 - 1) : 0
        const shown = P && id === 'modem' && !names[id] ? 'modem' : text
        return (
          <g key={`l${id}`}>
            {kOut > 0.001 && <Lt x={nd.lbl[0]} y={nd.lbl[1]} s={fs} anchor={nd.lbl[2]} o={lo * kOut}>{shown}</Lt>}
            {kIn > 0.001 && <Lt x={r.lbl[0]} y={r.lbl[1]} s={fs} anchor={r.lbl[2]} o={lo * kIn}>{shown}</Lt>}
          </g>
        )
      })}
      {nodes.newPC && dflt(nodes.newPC.sub, 0) > 0.001 && <Lt x={S.newPCSub[0]} y={S.newPCSub[1]} s={fs} w={800} anchor={S.newPCSub[2]} o={nodes.newPC.sub}>+1 cable</Lt>}
      {!P && fibLeader > 0.001 && <line x1={S.fibLeader[0][0]} y1={S.fibLeader[0][1]} x2={S.fibLeader[1][0]} y2={S.fibLeader[1][1]} stroke="var(--text-secondary)" strokeWidth="2" opacity={fibLeader} />}
      {boundary && boundary.tag && dflt(boundary.tagO) > 0.001 && <Lt x={S.boundaryTag[0]} y={S.boundaryTag[1]} s={fs} w={800} anchor={S.boundaryTag[2]} o={dflt(boundary.tagO)}>{typ(boundary.tag, dflt(boundary.tagP))}</Lt>}
      {vpc && vpc.tag && dflt(vpc.tagO) > 0.001 && <Lt x={S.vpcTag[0]} y={S.vpcTag[1]} s={fs} w={800} anchor={S.vpcTag[2]} o={dflt(vpc.tagO)}>{typ(vpc.tag, dflt(vpc.tagP))}</Lt>}
      {tags.map(tagText)}
      {children}
    </g>
  )
}

// ====================================================================================================================
// FourQs (a four-row copy of 1.5's FiveQs; Component change 2)
// ====================================================================================================================
export const FOUR_QS = ['What breaks?', 'What does it cost?', 'How does it grow?', 'How to troubleshoot?']
export function fourQsGeo(P) {
  return P
    ? { rows: [456, 500, 544, 588], ix: 52, tx: 84, ts: 21, note: { x: 506, dy: 0, anchor: 'end' }, heading: [34, 414], hs: 21, compact: [270, 630], fold: [270, 420], chip: [270, 46, 'middle'], slot: [34, 472, 32] }
    : { rows: [170, 236, 302, 368], ix: 648, tx: 676, ts: 21, note: { x: 676, dy: 24, anchor: 'start' }, heading: [628, 104], hs: 20, compact: [780, 470], fold: [780, 104], chip: [920, 48, 'end'], slot: [630, 286, 36] }
}
export function QIcon4({ n, x, y, s = 1, c = 'var(--text-primary)' }) {
  const st = { fill: 'none', stroke: c, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let body = null
  if (n === 0) body = <g {...st}><circle cx="-14" cy="0" r="3.5" fill={c} stroke="none" /><circle cx="14" cy="0" r="3.5" fill={c} stroke="none" /><path d="M -10 0 L -4 0 M 4 0 L 10 0" /><path d="M -3 -6 L 3 6" strokeWidth="2" /></g>
  if (n === 1) body = <g><circle r="12" fill="none" stroke={c} strokeWidth="2.6" /><circle r="8" fill="none" stroke={c} strokeWidth="1.4" opacity="0.7" /><path d="M 4 -5 Q 4 -8 0 -8 Q -5 -8 -5 -4 Q -5 -1 0 0 Q 5 1 5 4 Q 5 8 0 8 Q -4 8 -4 5 M 0 -11 L 0 11" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" /></g>
  if (n === 2) body = <g {...st}><circle cx="-6" cy="2" r="7" /><path d="M 1 2 L 6 2" /><path d="M 13 -8 L 13 4 M 7 -2 L 19 -2" strokeWidth="3" /></g>
  if (n === 3) body = <g {...st}><circle cx="-3" cy="-3" r="9" /><path d="M 4 4 L 13 13" strokeWidth="3.4" /></g>
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{body}</g>
}
// rows: [{ o, p (typing), note, noteP, pNote, iconO, lit (glow), tick (0..1: a ✓ at the row's end) }].
// heading: { text, o, p, text2 (desktop second line at +26) }. slots 0..1: four dashed empty rows. compact 0..1 folds the
// column into a "4 questions" badge (desktop (780, 470), phone (270, 630)); loop 0..1 = a ↺ arrow circling the badge once
// (it settles beside it at 1). fold 0..1 folds it into "4 questions ✓" (desktop (780, 104), phone (270, 420)).
// chip: n (0–3) draws row n alone as a callback chip, or chip: 'badge' the "4 questions" chip; chipAt [x, y, anchor]
// (desktop default end-anchored (920, 48), phone the top lane centred (270, 46)).
export function FourQs({ P, o = 1, rows = [], heading, compact = 0, loop = 0, fold = 0, foldP = 1, chip, chipAt, chipO = 1, slots = 0, hi = 0 }) {
  if (o <= 0.001) return null
  const G = fourQsGeo(P)
  const colO = 1 - clamp(Math.max(compact, fold) * 1.6)
  const target = compact > fold ? G.compact : G.fold
  const k = Math.max(compact, fold)
  if (chip != null) {
    const text = chip === 'badge' ? '4 questions' : FOUR_QS[chip]
    const s = P ? 19 : 20
    const W = tw(text, s) + 70, H = P ? 34 : 36
    const [ax, ay, an] = chipAt || G.chip
    const x0 = an === 'end' ? ax - W : an === 'middle' ? ax - W / 2 : ax
    return (
      <g opacity={o * chipO} data-obj="question chip">
        {glowRect(x0, ay - H / 2, W, H, hi, H / 2)}
        <rect x={x0} y={ay - H / 2} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke="var(--purple-text)" strokeWidth="2" />
        <QIcon4 n={chip === 'badge' ? 3 : chip} x={x0 + 26} y={ay} s={0.8} />
        <Txt x={x0 + 48} y={ay + s * 0.36} s={s} w={800} anchor="start">{text}</Txt>
      </g>
    )
  }
  const rowW = P ? 472 : 290
  return (
    <g opacity={o} data-obj="four questions">
      {heading && dflt(heading.o) > 0.001 && colO > 0.001 && (
        <g opacity={dflt(heading.o) * colO}>
          <Txt x={G.heading[0]} y={G.heading[1]} s={G.hs} w={800} anchor="start">{typ(heading.text, dflt(heading.p))}</Txt>
          {!P && heading.text2 && <Txt x={G.heading[0]} y={G.heading[1] + 26} s={G.hs} w={800} anchor="start">{typ(heading.text2, dflt(heading.p2))}</Txt>}
        </g>
      )}
      {slots > 0.001 && colO > 0.001 && G.rows.map((y, n) => (
        <rect key={`s${n}`} x={P ? 34 : 630} y={y - (P ? 23 : 25)} width={rowW} height={P ? 34 : 36} rx="8" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" strokeDasharray="6 5" opacity={slots * colO * (1 - dflt(rows[n]?.o, 0))} />
      ))}
      {colO > 0.001 && G.rows.map((y, n) => {
        const r = rows[n] || {}
        const ro = dflt(r.o, 0)
        if (ro <= 0.001) return null
        const ty = mix(y, target[1], easeK(k)), tx = mix(0, target[0] - (P ? 200 : 780), easeK(k))
        const note = P ? (r.pNote ?? r.note) : r.note
        const textW = tw(FOUR_QS[n], G.ts, 0.62)
        const tick = clamp(r.tick || 0)
        return (
          <g key={n} opacity={ro * colO} transform={`translate(${tx} ${ty - y})`}>
            {(r.lit || 0) > 0.001 && <rect x={P ? 30 : 626} y={y - (P ? 25 : 27)} width={rowW + 8} height={P ? 36 : 38} rx="9" fill={WARN} opacity={0.3 * r.lit} />}
            <g opacity={dflt(r.iconO)}><QIcon4 n={n} x={G.ix} y={y - 7} s={P ? 0.85 : 0.95} /></g>
            <Txt x={G.tx} y={y} s={G.ts} w={800} anchor="start">{typ(FOUR_QS[n], dflt(r.p))}</Txt>
            {note && <Txt x={G.note.x} y={y + G.note.dy} s={19} w={600} anchor={G.note.anchor} fill="var(--text-secondary)">{typ(note, dflt(r.noteP))}</Txt>}
            {tick > 0.001 && <Check x={Math.min(G.tx + textW + 22, P ? 492 : 906)} y={y - 7} s={0.8 * mix(0.6, 1, clamp(tick * 1.4))} o={tick} />}
          </g>
        )
      })}
      {compact > 0.001 && (() => {
        const [cx, cy] = G.compact
        const text = '4 questions'
        const W = tw(text, 20) + 56, H = 34
        const lp = clamp(loop)
        const r = W / 2 + 14
        // the ↺ arrow: a circle sweeping round the badge (0..1), then sitting beside it
        const ang = -Math.PI / 2 + lp * Math.PI * 2
        const ax = cx + (W / 2 + 22), ay = cy
        return (
          <g opacity={clamp(compact * 2 - 0.6)} data-obj="four questions badge">
            <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke="var(--purple-text)" strokeWidth="2.2" />
            <QIcon4 n={3} x={cx - W / 2 + 22} y={cy} s={0.7} />
            <Txt x={cx + 10} y={cy + 7} s={20} w={800}>{text}</Txt>
            {lp > 0.001 && lp < 0.999 && <path d={`M ${cx} ${cy - r * 0.5} A ${r} ${r * 0.5} 0 ${lp > 0.5 ? 1 : 0} 1 ${(cx + r * Math.cos(ang)).toFixed(1)} ${(cy + r * 0.5 * Math.sin(ang)).toFixed(1)}`} fill="none" stroke="var(--purple-text)" strokeWidth="2.4" strokeLinecap="round" />}
            {lp >= 0.999 && <g transform={`translate(${ax} ${ay})`}><path d="M 8 -6 A 9 9 0 1 0 9 4" fill="none" stroke="var(--purple-text)" strokeWidth="2.6" strokeLinecap="round" /><path d="M 4 -10 L 9 -5 L 3 -2" fill="none" stroke="var(--purple-text)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></g>}
          </g>
        )
      })()}
      {fold > 0.001 && (
        <g opacity={clamp(fold * 2 - 0.6)} data-obj="four questions done">
          <Txt x={G.fold[0]} y={G.fold[1]} s={P ? 21 : 22} w={800}>{typ('4 questions ✓', foldP)}</Txt>
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// StoryGlyph: story-only art (drawn about ±20 units; scale with a transform)
// ====================================================================================================================
// chapter 1.7: `pencil`, and `paper` (a scratch-paper corner; its handwritten line `text` is drawn at full size, never
// scaled: 19 units, start-anchored inside the sheet, `ts` to change the size)
export function StoryGlyph({ kind, x = 0, y = 0, s = 1, c = 'var(--text-primary)', o = 1, rot = 0, text, ts = 19 }) {
  if (o <= 0.001) return null
  const st = { fill: 'none', stroke: c, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let body = null
  if (kind === 'photo') return <g opacity={o}><PhotoIcon x={x} y={y} s={s} /></g>
  if (kind === 'xray') return <g opacity={o}><FilmIcon x={x} y={y} s={s} /></g>
  if (kind === 'airport') body = <g {...st}><path d="M -14 14 L -14 -6 L -18 -6 L -18 -12 L -6 -12 L -6 -6 L -10 -6 L -10 14" /><path d="M -20 18 L 20 18" /><path d="M -2 14 L 20 14" strokeDasharray="3 3" /></g>
  if (kind === 'plane') body = <g><path d="M -16 0 L 14 0 M 2 0 L -6 -11 M 2 0 L -6 11 M -12 0 L -16 -5 M -12 0 L -16 5" {...st} strokeWidth="3" /><circle cx="15" cy="0" r="2.5" fill={c} /></g>
  if (kind === 'ups') body = <g><rect x="-16" y="-14" width="32" height="28" rx="4" fill="var(--surface)" stroke={c} strokeWidth="2.6" /><rect x="-10" y="-8" width="16" height="16" rx="2" fill="none" stroke={c} strokeWidth="2" /><rect x="6" y="-3" width="3" height="6" fill={c} /><path d="M -4 -6 L -8 1 L -3 1 L -6 7" {...st} strokeWidth="1.8" /></g>
  if (kind === 'battery') body = <g><rect x="-14" y="-8" width="26" height="16" rx="3" fill="none" stroke={c} strokeWidth="2.4" /><rect x="12" y="-3" width="4" height="6" fill={c} /></g>
  if (kind === 'street') body = <g {...st}><path d="M -20 12 L 20 12" /><path d="M -16 4 L -16 -4 L -11 -9 L -6 -4 L -6 4 Z M 6 4 L 6 -4 L 11 -9 L 16 -4 L 16 4 Z" strokeWidth="2.2" /></g>
  if (kind === 'mainroad') body = <g {...st}><path d="M -20 6 L 12 6 M -20 14 L 12 14" /><path d="M -14 10 L -8 10 M -2 10 L 4 10" strokeWidth="1.8" /><rect x="14" y="-14" width="7" height="18" rx="2" strokeWidth="2" /><circle cx="17.5" cy="-9" r="1.8" fill={c} stroke="none" /><circle cx="17.5" cy="-1" r="1.8" fill={c} stroke="none" /></g>
  if (kind === 'highway') body = <g {...st}><path d="M -20 2 L 20 2 M -20 16 L 20 16" /><path d="M -16 9 L -10 9 M -4 9 L 2 9 M 8 9 L 14 9" strokeWidth="1.8" /><rect x="-8" y="-16" width="16" height="10" rx="2" strokeWidth="2" /><path d="M 0 -6 L 0 2" strokeWidth="2" /></g>
  if (kind === 'car') body = <g {...st} strokeWidth="2.4"><path d="M -16 4 L -16 -2 L -10 -3 L -6 -9 L 7 -9 L 11 -3 L 16 -2 L 16 4 Z" /><circle cx="-9" cy="5" r="3.5" fill="var(--surface)" /><circle cx="9" cy="5" r="3.5" fill="var(--surface)" /></g>
  if (kind === 'padlock' || kind === 'lock') body = <g><rect x="-10" y="-2" width="20" height="15" rx="3" fill={c} /><path d="M -6 -2 L -6 -8 A 6 6 0 0 1 6 -8 L 6 -2" {...st} /></g>
  if (kind === 'padlock-open') body = <g><rect x="-10" y="-2" width="20" height="15" rx="3" fill={c} /><path d="M -6 -2 L -6 -8 A 6 6 0 0 1 6 -8 L 6 -11" {...st} /></g>
  if (kind === 'camera') body = <g {...st} strokeWidth="2.4"><rect x="-16" y="-9" width="24" height="18" rx="3" /><path d="M 8 -3 L 16 -8 L 16 8 L 8 3" /></g>
  if (kind === 'magnifier') body = <g {...st} strokeWidth="3"><circle cx="-4" cy="-4" r="10" fill={tint('var(--text-secondary)', 10)} /><path d="M 4 4 L 14 14" strokeWidth="4" /></g>
  if (kind === 'shield') body = <g><path d="M 0 -13 L 11 -9 L 11 0 Q 11 9 0 14 Q -11 9 -11 0 L -11 -9 Z" fill="var(--surface)" stroke={c} strokeWidth="2.4" strokeLinejoin="round" /><path d="M -5 0 L -1 4 L 6 -4" {...st} strokeWidth="2.2" /></g>
  if (kind === 'snow') body = <g><path d="M -22 4 Q -26 -8 -14 -8 Q -10 -18 2 -14 Q 12 -20 18 -10 Q 28 -8 24 4 Z" fill="var(--surface)" stroke={c} strokeWidth="2.4" strokeLinejoin="round" />{[[-12, 12], [0, 16], [12, 12], [-6, 22], [6, 22]].map(([sx, sy], i) => <g key={i} {...st} strokeWidth="1.8"><path d={`M ${sx - 3} ${sy} L ${sx + 3} ${sy} M ${sx} ${sy - 3} L ${sx} ${sy + 3}`} /></g>)}</g>
  if (kind === 'speech') body = <g><path d="M -14 -10 L 14 -10 Q 18 -10 18 -6 L 18 4 Q 18 8 14 8 L -2 8 L -9 15 L -8 8 L -14 8 Q -18 8 -18 4 L -18 -6 Q -18 -10 -14 -10 Z" fill="var(--surface)" stroke={c} strokeWidth="2.2" strokeLinejoin="round" /><path d="M -10 -3 L 10 -3 M -10 2 L 4 2" {...st} strokeWidth="1.8" /></g>
  if (kind === 'prompt') body = <g><rect x="-18" y="-12" width="36" height="24" rx="4" fill="var(--surface)" stroke={c} strokeWidth="2.2" /><path d="M -10 -5 L -4 0 L -10 5 M -1 6 L 9 6" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></g>
  if (kind === 'stopwatch') body = <g {...st}><circle cx="0" cy="3" r="12" /><path d="M -3 -12 L 3 -12 M 0 -12 L 0 -9 M 0 3 L 5 -3" /></g>
  if (kind === 'coin') body = <g><circle r="12" fill="none" stroke={c} strokeWidth="2.6" /><path d="M 4 -5 Q 4 -8 0 -8 Q -5 -8 -5 -4 Q -5 -1 0 0 Q 5 1 5 4 Q 5 8 0 8 Q -4 8 -4 5 M 0 -11 L 0 11" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" /></g>
  if (kind === 'antenna') body = <g {...st}><path d="M 0 16 L 0 -6" /><path d="M -8 -12 Q 0 -4 8 -12 Z" fill="var(--surface)" /><path d="M 9 -16 A 10 10 0 0 1 14 -6" strokeWidth="2" /></g>
  if (kind === 'calendar') body = <g {...st} strokeWidth="2.3"><rect x="-10" y="-9" width="20" height="18" rx="3" /><line x1="-10" y1="-3" x2="10" y2="-3" /><path d="M -5 -12 L -5 -7 M 5 -12 L 5 -7" /></g>
  if (kind === 'house') body = <g {...st} strokeWidth="2.2"><path d="M -9 9 L -9 -2 L 0 -10 L 9 -2 L 9 9 Z" /></g>
  if (kind === 'driveway') body = <g {...st} strokeWidth="2.2"><path d="M -6 12 L -2 -8 M 6 12 L 2 -8" /></g>
  if (kind === 'trafficlight') body = <g><rect x="-6" y="-14" width="12" height="28" rx="3" fill="var(--surface)" stroke={c} strokeWidth="2.2" />{[-7, 0, 7].map(dy => <circle key={dy} cx="0" cy={dy} r="2.8" fill={c} />)}</g>
  if (kind === 'power') body = <path d="M 4 -16 L -6 2 L 2 2 L -4 16 L 10 -4 L 2 -4 L 8 -16 Z" fill={WARN} stroke={c} strokeWidth="1.6" strokeLinejoin="round" />
  if (kind === 'person2') body = <g {...st}>{[-9, 9].map(dx => <g key={dx}><circle cx={dx} cy="-7" r="6" /><path d={`M ${dx - 11} 15 Q ${dx - 11} 2 ${dx} 2 Q ${dx + 11} 2 ${dx + 11} 15`} /></g>)}</g>
  if (kind === 'pair') body = <g><rect x="-30" y="-14" width="60" height="28" rx="8" fill="var(--surface)" stroke={c} strokeWidth="2.2" />{[-13, 13].map(dx => <rect key={dx} x={dx - 10} y="-6" width="20" height="12" rx="3" fill="none" stroke={c} strokeWidth="2" />)}</g>
  if (kind === 'pencil') body = <g {...st} strokeWidth="2.4"><path d="M -14 14 L -11 5 L 8 -14 L 14 -8 L -5 11 Z" /><path d="M -11 5 L -5 11 M 4 -10 L 10 -4" /><path d="M -14 14 L -12 8 L -8 12 Z" fill={c} /></g>
  if (kind === 'paper') {
    const w = 120 * s, h = 54 * s
    return (
      <g opacity={o} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
        <path d={`M ${x - w / 2} ${y - h / 2} L ${x + w / 2 - 14 * s} ${y - h / 2} L ${x + w / 2} ${y - h / 2 + 14 * s} L ${x + w / 2} ${y + h / 2} L ${x - w / 2} ${y + h / 2} Z`} fill="var(--surface)" stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
        <path d={`M ${x + w / 2 - 14 * s} ${y - h / 2} L ${x + w / 2 - 14 * s} ${y - h / 2 + 14 * s} L ${x + w / 2} ${y - h / 2 + 14 * s}`} fill="none" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
        {text && <text x={x - w / 2 + 12} y={y + ts * 0.35} fontSize={ts} fontWeight="700" fontStyle="italic" fill={c} textAnchor="start">{text}</text>}
      </g>
    )
  }
  if (kind === 'loop') body = <g {...st}><path d="M 8 -6 A 9 9 0 1 0 9 4" /><path d="M 4 -10 L 9 -5 L 3 -2" /></g>
  // chapter 1.8 (CC3): gear (automation tools, the control plane's glyph), keycard (a hotel key card), dashboard (a
  // panel with a chart line), moon (a crescent: night, a maintenance window), envelope (an email)
  if (kind === 'gear') {
    const teeth = Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3; return <rect key={i} x="-3.5" y="-16" width="7" height="7" rx="1.5" fill={c} transform={`rotate(${(a * 180) / Math.PI})`} /> })
    body = <g>{teeth}<circle r="11" fill="var(--surface)" stroke={c} strokeWidth="2.6" /><circle r="4" fill="none" stroke={c} strokeWidth="2.4" /></g>
  }
  if (kind === 'keycard') body = <g><rect x="-17" y="-11" width="34" height="22" rx="3" fill="var(--surface)" stroke={c} strokeWidth="2.4" /><rect x="-17" y="-6" width="34" height="5" fill={c} /><rect x="-12" y="3" width="10" height="4" rx="1" fill={c} opacity="0.6" /></g>
  if (kind === 'dashboard') body = <g><rect x="-17" y="-13" width="34" height="26" rx="3" fill="var(--surface)" stroke={c} strokeWidth="2.4" /><line x1="-17" y1="-6" x2="17" y2="-6" stroke={c} strokeWidth="2" /><path d="M -12 8 L -5 1 L 1 5 L 11 -2" {...st} strokeWidth="2.2" /></g>
  if (kind === 'moon') body = <path d="M 4 -14 A 14 14 0 1 0 14 6 A 11 11 0 1 1 4 -14 Z" fill="var(--surface)" stroke={c} strokeWidth="2.4" strokeLinejoin="round" />
  if (kind === 'envelope') body = <g><rect x="-17" y="-11" width="34" height="22" rx="3" fill="var(--surface)" stroke={c} strokeWidth="2.4" /><path d="M -16 -9 L 0 3 L 16 -9" {...st} strokeWidth="2.2" /></g>
  if (!body) {
    // fall back to the shared shape glyphs
    return <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><Glyph kind={kind} c={c} /></g>
  }
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{body}</g>
}

// ====================================================================================================================
// SiteBox
// ====================================================================================================================
// A WAN site: a small building outline (desktop 48 × 40, phone 40 × 34; hq: 1.2× with a flag) with its name in a lane
// (below by default; nameAt [x, y, anchor] moves it; HQ's goes to its right in the scenes) and an optional sub line.
// o, hi, dead (red ✕ badge at the top-right, outline 35%: a fault), snow (a snow cloud over it), airport 0..1 (the
// outline cross-fades into a control tower + runway with a small plane), label (text) / labelO; sub / subO; amber
// part of the label: warn ('SPOF' is drawn amber when the label ends with it).
export function SiteBox({ P, x, y, hq, name, nameAt, nameO = 1, nameP = 1, sub, subO = 1, warn, o = 1, hi = 0, dead = 0, snow = 0, airport = 0, s = 1, glowColor = WARN }) {
  if (o <= 0.001) return null
  const bw = (P ? 40 : 48) * (hq ? 1.2 : 1) * s, bh = (P ? 34 : 40) * (hq ? 1.2 : 1) * s
  const fs = P ? 19 : 20
  const ap = clamp(airport)
  const bo = (1 - 0.65 * clamp(dead)) * (1 - ap)
  const [nx, ny, na] = nameAt || [x, y + bh / 2 + fs + 6, 'middle']
  const shown = typ(name, nameP)
  const k = warn && shown.endsWith(warn) ? shown.length - warn.length : -1
  return (
    <g opacity={o} data-obj={`site ${name || ''}`}>
      {hi > 0.001 && <rect x={x - bw / 2 - 9} y={y - bh / 2 - 9} width={bw + 18} height={bh + 18} rx="12" fill={glowColor} opacity={0.3 * hi} />}
      {bo > 0.001 && (
        <g opacity={bo}>
          <path d={`M ${x - bw / 2} ${y + bh / 2} L ${x - bw / 2} ${y - bh / 2 + bh * 0.28} L ${x} ${y - bh / 2} L ${x + bw / 2} ${y - bh / 2 + bh * 0.28} L ${x + bw / 2} ${y + bh / 2} Z`} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.6" strokeLinejoin="round" />
          {[-1, 1].map(d => <rect key={d} x={x + d * bw * 0.22 - bw * 0.09} y={y - bh * 0.02} width={bw * 0.18} height={bh * 0.2} rx="1.5" fill="var(--text-secondary)" opacity="0.7" />)}
          <rect x={x - bw * 0.08} y={y + bh * 0.24} width={bw * 0.16} height={bh * 0.26} fill="var(--text-secondary)" opacity="0.7" />
          {hq && <g><line x1={x} y1={y - bh / 2} x2={x} y2={y - bh / 2 - 16 * s} stroke="var(--text-secondary)" strokeWidth="2.4" /><path d={`M ${x} ${y - bh / 2 - 16 * s} L ${x + 13 * s} ${y - bh / 2 - 12 * s} L ${x} ${y - bh / 2 - 8 * s} Z`} fill="var(--purple-text)" /></g>}
        </g>
      )}
      {ap > 0.001 && (
        <g opacity={ap}>
          <g transform={`translate(${x} ${y}) scale(${(P ? 1.15 : 1.4) * s})`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M -12 14 L -12 -4 L -16 -4 L -16 -12 L -4 -12 L -4 -4 L -8 -4 L -8 14" />
            <path d="M -22 18 L 22 18" /><path d="M 0 14 L 22 14" strokeDasharray="3 3" />
            <path d="M 4 -2 L 20 -2 M 13 -2 L 8 -9 M 13 -2 L 8 5" strokeWidth="2.6" />
          </g>
        </g>
      )}
      {snow > 0.001 && <StoryGlyph kind="snow" x={x} y={y - bh / 2 - 8} s={P ? 0.9 : 1.05} c="var(--text-secondary)" o={snow} />}
      {dead > 0.001 && <XBadge x={x + bw / 2} y={y - bh / 2} s={0.75} o={dead} />}
      {name && nameO > 0.001 && (
        <text x={nx} y={ny} fontSize={fs} fontWeight={700} fill="var(--text-primary)" textAnchor={na} opacity={nameO} stroke="var(--background)" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke">
          {k >= 0 ? <>{shown.slice(0, k)}<tspan fill={WARN}>{warn}</tspan></> : shown}
        </text>
      )}
      {sub && subO > 0.001 && <Lt x={nx} y={ny + (P ? 23 : 24)} s={19} w={600} anchor={na} fill="var(--text-secondary)" o={subO}>{sub}</Lt>}
    </g>
  )
}
export const siteHalf = (P, hq, s = 1) => [((P ? 40 : 48) * (hq ? 1.2 : 1) * s) / 2, ((P ? 34 : 40) * (hq ? 1.2 : 1) * s) / 2]

// ====================================================================================================================
// ShapeNet + shapeLayouts
// ====================================================================================================================
// layout: { nodes: [{ id, kind ('pc' | 'switch' | 'router' | 'server' | 'ap' | 'cloud' | 'firewall' | 'site' | 'pair' |
// 'building'), at: [x, y], s, label, labelAt: [x, y, anchor], hq, name (site name), nameAt }], links: [{ a, b, style,
// arc (curvature, units) }], hulls: [{ id, pts | rect | ellipse, tag, tagAt: [x, y, anchor] }] }.
// Props: o; nodes { id: { o, hi, dead, dark, offline, q, ghost, label (text), lbl (label opacity), airport, snow, warn,
// labelP } }; links { 'a-b': Link props + style / c }; hulls { id: { o, p, glow, tag, tagO, tagP } }; path { nodes: [ids],
// p, text, o, c } (one Pkt travelling along a node path); children drawn last. Nodes default to o 1, links to o 1,
// hulls to o 0. Cross-fade two layouts by drawing two ShapeNets with o and 1 − o.
const SN_HALF = { pc: 'pc', switch: 'switch', router: 'router', server: 'server', ap: 'ap', cloud: 'cloud', firewall: 'firewall' }
export function snPoint(layout, id) { const n = layout.nodes.find(q => q.id === id); return n ? n.at : null }
export function ShapeNet({ P, t = 0, reduced, layout, o = 1, nodes = {}, links = {}, hulls = {}, path, children }) {
  if (o <= 0.001 || !layout) return null
  const fs = P ? 19 : 20
  const at = id => snPoint(layout, id)
  const nOf = id => nodes[id] || {}
  const rOf = nd => {
    if (nd.kind === 'site' || nd.kind === 'building') { const [a, b] = siteHalf(P, nd.hq, nd.s || 1); return Math.max(a, b) * 0.9 }
    if (nd.kind === 'pair') return 26
    const [hw, hh] = halfOf(SN_HALF[nd.kind] || 'router', nd.s || 0.75); return Math.max(hw, hh) * 0.7
  }
  return (
    <g opacity={o} data-obj="shape net">
      {(layout.hulls || []).map(h => {
        const H = hulls[h.id] || {}
        const ho = hulls[h.id] ? dflt(H.o, 1) : 0
        if (ho <= 0.001) return null
        return (
          <g key={`h${h.id}`}>
            <Hull pts={h.pts} rect={h.rect} ellipse={h.ellipse} o={ho} p={dflt(H.p)} glow={H.glow || 0} c={H.c || 'var(--text-primary)'} />
            {(H.tag ?? h.tag) && dflt(H.tagO, ho) > 0.001 && h.tagAt && <Lt x={h.tagAt[0]} y={h.tagAt[1]} s={fs} w={800} anchor={h.tagAt[2] || 'middle'} o={dflt(H.tagO, ho)}>{typ(H.tag ?? h.tag, dflt(H.tagP))}</Lt>}
          </g>
        )
      })}
      {(layout.links || []).map(l => {
        const id = `${l.a}-${l.b}`
        const L = links[id] || {}
        const lo = dflt(L.o, 1) * Math.min(dflt(nOf(l.a).o, 1), dflt(nOf(l.b).o, 1) > 0.001 ? 1 : 0)
        if (lo <= 0.001) return null
        const A_ = at(l.a), B_ = at(l.b)
        if (!A_ || !B_) return null
        const arc = L.arc ?? l.arc
        if (arc) {
          // a flight arc / curved link (quadratic, bulging by `arc` units to the left of a → b)
          const mx = (A_[0] + B_[0]) / 2, my = (A_[1] + B_[1]) / 2, len = Math.hypot(B_[0] - A_[0], B_[1] - A_[1]) || 1
          const cx = mx - ((B_[1] - A_[1]) / len) * arc, cy = my + ((B_[0] - A_[0]) / len) * arc
          const p = clamp(dflt(L.p))
          if (p <= 0.001) return null
          return (
            <g key={id} opacity={lo}>
              {(L.hi || 0) > 0.001 && <path d={`M ${A_[0]} ${A_[1]} Q ${cx} ${cy} ${B_[0]} ${B_[1]}`} fill="none" stroke={WARN} strokeWidth="11" opacity={0.35 * L.hi} pathLength="1" strokeDasharray={`${p} 1`} />}
              <path d={`M ${A_[0]} ${A_[1]} Q ${cx} ${cy} ${B_[0]} ${B_[1]}`} fill="none" stroke={(L.grey || 0) > 0.5 ? 'var(--border)' : L.c || 'var(--text-secondary)'} strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray={L.dashed || l.style === 'dashed' ? '0.02 0.025' : `${p} 1`} />
            </g>
          )
        }
        const na = layout.nodes.find(q => q.id === l.a), nb = layout.nodes.find(q => q.id === l.b)
        return <Link key={id} a={A_} b={B_} t={t} reduced={reduced} ra={rOf(na)} rb={rOf(nb)} dashed={l.style === 'dashed' || L.style === 'dashed'} {...L} o={lo} />
      })}
      {layout.nodes.map(nd => {
        const N = nOf(nd.id)
        const no = dflt(N.o, 1)
        if (no <= 0.001) return null
        const [x, y] = nd.at
        let el
        if (nd.kind === 'site' || nd.kind === 'building') {
          el = <SiteBox P={P} x={x} y={y} hq={nd.hq} s={nd.s || 1} name={N.label ?? nd.name} nameAt={N.nameAt || nd.nameAt} nameO={dflt(N.lbl, nd.kind === 'building' ? 0 : 1)} nameP={dflt(N.labelP)} warn={N.warn} hi={N.hi || 0} dead={N.dead || 0} snow={N.snow || 0} airport={N.airport || 0} sub={N.sub} subO={dflt(N.subO)} />
        } else if (nd.kind === 'pair') {
          el = <g>{(N.hi || 0) > 0.001 && <rect x={x - 40} y={y - 24} width="80" height="48" rx="14" fill={WARN} opacity={0.3 * N.hi} />}<StoryGlyph kind="pair" x={x} y={y} s={(nd.s || 1) * (P ? 1.15 : 1.45)} c="var(--text-secondary)" />{(N.dead || 0) > 0.001 && <XBadge x={x + 40} y={y - 20} s={0.75} o={N.dead} />}</g>
        } else {
          el = <Dev type={nd.kind} x={x} y={y} s={nd.s || 0.75} t={t} reduced={reduced} hi={N.hi || 0} dark={N.dark || 0} offline={N.offline || 0} q={N.q || 0} ghost={N.ghost || 0} dead={N.dead || 0} />
        }
        const lt = N.label ?? nd.label
        return (
          <g key={nd.id} opacity={no}>
            {el}
            {nd.kind !== 'site' && nd.kind !== 'building' && lt && nd.labelAt && dflt(N.lbl, 1) > 0.001 && <Lt x={nd.labelAt[0]} y={nd.labelAt[1]} s={fs} anchor={nd.labelAt[2] || 'middle'} o={dflt(N.lbl, 1)}>{typ(lt, dflt(N.labelP))}</Lt>}
            {nd.sub && nd.subAt && dflt(N.subO, 1) > 0.001 && <Lt x={nd.subAt[0]} y={nd.subAt[1]} s={fs} anchor={nd.subAt[2] || 'middle'} o={dflt(N.subO, 1)}>{nd.sub}</Lt>}
          </g>
        )
      })}
      {path && dflt(path.o) > 0.001 && (() => {
        const pts = path.nodes.map(at).filter(Boolean)
        if (pts.length < 2) return null
        const [px, py] = pointAlong(pts, clamp(path.p))
        return <Chip x={px} y={py} o={dflt(path.o)} parts={[{ t: path.text || '', w: Math.max(30, String(path.text || '').length * 11 + 20), c: path.c || WARN }]} />
      })()}
      {children}
    </g>
  )
}

// Named fixed layouts from the plan (each scene adds or overrides; positions only).
export function shapeLayouts(P) {
  const d = !P
  const pc = (id, x, y, label, labelAt, s) => ({ id, kind: 'pc', at: [x, y], s: s ?? (d ? 0.75 : 0.65), label, labelAt })
  const rt = (id, x, y, label, labelAt, s) => ({ id, kind: 'router', at: [x, y], s: s ?? (d ? 0.75 : 0.65), label, labelAt })
  const site = (id, x, y, name, nameAt, hq) => ({ id, kind: 'site', at: [x, y], name, nameAt, hq })
  const L = (a, b, extra) => ({ a, b, ...extra })
  // shape b3: the VLAN star (a switch, six PCs: desktop one row; phone two columns, staff left / guest right)
  const vlanPcs = d
    ? [180, 300, 420, 540, 660, 780].map((x, i) => pc(`pc${i + 1}`, x, 400))
    : [[100, 390], [100, 480], [100, 570], [440, 390], [440, 480], [440, 570]].map(([x, y], i) => pc(`pc${i + 1}`, x, y))
  const vlanStar = {
    nodes: [{ id: 'sw', kind: 'switch', at: d ? [480, 230] : [270, 260], s: d ? 0.85 : 0.7 }, ...vlanPcs, rt('router', d ? 480 : 270, d ? 96 : 140, null, null, d ? 0.85 : 0.7)],
    links: [...vlanPcs.map(n => L('sw', n.id)), L('router', 'sw')],
    hulls: d ? [
      { id: 'star', rect: [130, 180, 830, 448], tag: 'physical star', tagAt: [560, 236, 'start'] },
      { id: 'staff', rect: [130, 360, 470, 448], tag: 'staff', tagAt: [300, 470, 'middle'] },
      { id: 'guest', rect: [490, 360, 830, 448], tag: 'guest', tagAt: [660, 470, 'middle'] },
    ] : [
      { id: 'star', rect: [44, 220, 496, 610], tag: 'physical star', tagAt: [270, 640, 'middle'] },
      { id: 'staff', rect: [60, 364, 140, 596], tag: 'staff', tagAt: [100, 626, 'middle'] },
      { id: 'guest', rect: [400, 364, 480, 596], tag: 'guest', tagAt: [440, 626, 'middle'] },
    ],
  }
  // hub-spoke: HQ + four branches (Branch 1 / Branch 2 the TOP pair, so 1 → HQ → 2 is a V)
  const hubSpoke = {
    nodes: d ? [
      site('hq', 480, 280, 'Head office', [522, 287, 'start'], true),
      site('b1', 220, 140, 'Branch 1'), site('b2', 740, 140, 'Branch 2'), site('b3', 740, 420, 'Branch 3'), site('b4', 220, 420, 'Branch 4'),
    ] : [
      site('hq', 270, 340, 'Head office', [302, 347, 'start'], true),
      site('b1', 110, 170, 'Branch 1'), site('b2', 430, 170, 'Branch 2'), site('b3', 430, 510, 'Branch 3'), site('b4', 110, 510, 'Branch 4'),
    ],
    links: [L('hq', 'b1'), L('hq', 'b2'), L('hq', 'b3'), L('hq', 'b4'), L('b1', 'b2', { style: 'dashed' })],
  }
  // clinics: HQ (Brightwater), North, South
  const clinics = {
    nodes: d ? [
      site('hq', 300, 130, 'HQ (Brightwater)', [340, 137, 'start'], true), site('north', 130, 390, 'North'), site('south', 470, 390, 'South'),
    ] : [
      site('hq', 270, 120, 'HQ (Brightwater)', [300, 127, 'start'], true), site('north', 110, 320, 'North'), site('south', 430, 320, 'South'),
    ],
    links: [L('hq', 'north'), L('hq', 'south'), L('north', 'south')],
  }
  // clinics b6: six regional offices on a ring (no links by default; the scene draws the fifteen)
  const rc = d ? [300, 290, 170] : [270, 210, 120]
  const ring6Nodes = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI * 2) / 6
    return site(`o${i + 1}`, Math.round(rc[0] + rc[2] * Math.sin(a)), Math.round(rc[1] - rc[2] * Math.cos(a)), null)
  })
  const ring6 = { nodes: ring6Nodes, links: ring6Nodes.flatMap((a, i) => ring6Nodes.slice(i + 1).map(b => L(a.id, b.id))) }
  // p2p b2: the three-pair strip (desktop columns centred x 170 / 480 / 790 between y 230 and 420; phone rows y 170 / 360 / 540)
  const pairs = d ? {
    nodes: [
      site('l1', 170, 240, null), site('l2', 170, 400, null),
      rt('r1', 480, 240), rt('r2', 480, 400),
      { id: 'w1', kind: 'building', at: [700, 330], s: 1.4 }, { id: 'w2', kind: 'building', at: [880, 330], s: 1.4 },
    ],
    links: [L('l1', 'l2'), L('r1', 'r2'), L('w1', 'w2', { style: 'dashed' })],
    tags: { leased: [170, 456, 'middle'], router: [480, 456, 'middle'], wireless: [790, 380, 'middle'] },
  } : {
    nodes: [
      site('l1', 170, 170, null), site('l2', 370, 170, null),
      rt('r1', 170, 360), rt('r2', 370, 360),
      { id: 'w1', kind: 'building', at: [170, 540], s: 1.2 }, { id: 'w2', kind: 'building', at: [370, 540], s: 1.2 },
    ],
    links: [L('l1', 'l2'), L('r1', 'r2'), L('w1', 'w2', { style: 'dashed' })],
    tags: { leased: [270, 226, 'middle'], router: [270, 416, 'middle'], wireless: [270, 596, 'middle'] },
  }
  // hybrid b4–b6: the pet-supply chain
  const storesX = d ? [120, 220, 320, 640, 740, 840] : [60, 150, 390, 480]
  const petChain = {
    nodes: [
      site('ho', d ? 480 : 270, 330, 'head office', d ? [530, 337, 'start'] : [300, 337, 'start'], true),
      site('dc1', d ? 300 : 130, 150, 'data center', [d ? 300 : 130, 112, 'middle']),
      site('dc2', d ? 660 : 410, 150, 'data center', [d ? 660 : 410, 112, 'middle']),
      ...storesX.map((x, i) => site(`s${i + 1}`, x, d ? 460 : 470, null)),
    ],
    links: [L('ho', 'dc1'), L('ho', 'dc2'), L('dc1', 'dc2'), ...storesX.map((_, i) => L(`s${i + 1}`, 'ho', { style: 'dashed' }))],
    hulls: [{ id: 'all', rect: d ? [60, 70, 900, 526] : [24, 70, 516, 580], tag: null }],
    tags: { stores: d ? [480, 506, 'middle'] : [270, 520, 'middle'], mesh: d ? [480, 230, 'middle'] : [270, 230, 'middle'], fiber: d ? [480, 132, 'middle'] : [270, 132, 'middle'], hubSpoke: d ? [530, 362, 'start'] : [270, 560, 'middle'], star: d ? [144, 428] : [40, 506], starTag: d ? [164, 434, 'start'] : [56, 512, 'start'], oneShape: d ? [150, 420, 'start'] : [270, 604, 'middle'] },
  }
  // mesh b6: four access points in a row, the first one wired to a switch
  const wireless = {
    nodes: [
      ...(d ? [200, 400, 600, 800] : [90, 210, 330, 450]).map((x, i) => ({ id: `ap${i + 1}`, kind: 'ap', at: [x, d ? 260 : 300], s: d ? 0.85 : 0.65 })),
      { id: 'sw', kind: 'switch', at: d ? [200, 400] : [90, 420], s: d ? 0.5 : 0.5 },
    ],
    links: [L('ap1', 'sw')],
    tags: { wired: d ? [230, 404, 'start'] : [134, 426, 'start'], slower: d ? [920, 396, 'end'] : [270, 400, 'middle'], barY: d ? [340, 360] : [350, 366] },
  }
  // collapsed b3: today's clinic
  const today = d ? {
    nodes: [
      rt('R1', 360, 150, 'R1', [326, 157, 'end'], 0.85), { id: 'SW1', kind: 'switch', at: [360, 300], s: 0.85, label: 'SW1', labelAt: [306, 306, 'end'] },
      ...[180, 290, 400, 510].map((x, i) => pc(`d${i + 1}`, x, 440, null, null, 0.85)),
      { id: 'ClinicFiber', kind: 'switch', at: [600, 300], s: 0.85, label: 'ClinicFiber', labelAt: [600, 272, 'middle'] },
      { id: 'AnnexSW', kind: 'switch', at: [760, 300], s: 0.85, label: 'AnnexSW', labelAt: [760, 272, 'middle'] },
      pc('KennelPC', 760, 440, 'KennelPC', [760, 493, 'middle'], 0.85),
    ],
    links: [L('R1', 'SW1'), L('SW1', 'ClinicFiber'), L('ClinicFiber', 'AnnexSW'), L('AnnexSW', 'KennelPC'), ...[1, 2, 3, 4].map(i => L('SW1', `d${i}`))],
    tags: { today: [40, 48, 'start'], access: [560, 230, 'middle'], routing: [400, 157, 'start'] },
  } : {
    nodes: [
      rt('R1', 200, 150, 'R1', [176, 157, 'end'], 0.7), { id: 'SW1', kind: 'switch', at: [200, 290], s: 0.7, label: 'SW1', labelAt: [156, 296, 'end'] },
      ...[50, 130, 210, 290].map((x, i) => pc(`d${i + 1}`, x, 440, null, null, 0.6)),
      { id: 'ClinicFiber', kind: 'switch', at: [352, 290], s: 0.6, label: 'ClinicFiber', labelAt: [352, 262, 'middle'] },
      { id: 'AnnexSW', kind: 'switch', at: [464, 290], s: 0.6, label: 'AnnexSW', labelAt: [464, 262, 'middle'] },
      pc('KennelPC', 464, 400, 'KennelPC', [464, 440, 'middle'], 0.6),
    ],
    links: [L('R1', 'SW1'), L('SW1', 'ClinicFiber'), L('ClinicFiber', 'AnnexSW'), L('AnnexSW', 'KennelPC'), ...[1, 2, 3, 4].map(i => L('SW1', `d${i}`))],
    tags: { today: [270, 48, 'middle'], access: [330, 230, 'middle'], routing: [230, 157, 'start'] },
  }
  // collapsed b4: buildings as pair glyphs (a diamond of four, plus a core pair in the middle)
  const diamond = d ? {
    nodes: [
      { id: 'b1', kind: 'pair', at: [300, 300], label: 'Building 1', labelAt: [300, 350, 'middle'] },
      { id: 'b2', kind: 'pair', at: [660, 300], label: 'Building 2', labelAt: [660, 350, 'middle'] },
      { id: 'b3', kind: 'pair', at: [480, 170], label: 'Building 3', labelAt: [480, 132, 'middle'] },
      { id: 'b4', kind: 'pair', at: [480, 430], label: 'Building 4', labelAt: [480, 480, 'middle'] },
      { id: 'core', kind: 'pair', at: [480, 300], label: 'core', labelAt: [522, 274, 'start'] },
    ],
    tags: { mesh: [480, 506, 'middle'] },
  } : {
    nodes: [
      { id: 'b1', kind: 'pair', at: [150, 300], label: 'Building 1', labelAt: [150, 344, 'middle'] },
      { id: 'b2', kind: 'pair', at: [390, 300], label: 'Building 2', labelAt: [390, 344, 'middle'] },
      { id: 'b3', kind: 'pair', at: [270, 190], label: 'Building 3', labelAt: [270, 154, 'middle'] },
      { id: 'b4', kind: 'pair', at: [270, 410], label: 'Building 4', labelAt: [270, 454, 'middle'] },
      { id: 'core', kind: 'pair', at: [270, 300], label: 'core', labelAt: [306, 272, 'start'] },
    ],
    tags: { mesh: [270, 600, 'middle'] },
  }
  const bs = ['b1', 'b2', 'b3', 'b4']
  diamond.links = [...bs.flatMap((a, i) => bs.slice(i + 1).map(b => L(a, b))), ...bs.map(b => L(b, 'core'))]
  return { vlanStar, hubSpoke, clinics, ring6, pairs, petChain, wireless, today, diamond }
}

// ====================================================================================================================
// MeshRing, PartialMesh, WirelessRow
// ====================================================================================================================
export function meshGeo(P) {
  return P
    ? { c: [270, 224], r: 110, lr: 36, s: 0.6, dot: 8, panel: { formula: [270, 420, 'middle', 24], worked: [[270, 456, 'middle']], sub: [270, 520, 'middle'], star: [270, 488, 'middle'], rows: [512, 546, 580], kept: [[270, 624, 'middle']], bracket: [500, 512, 580], bracketText: [492, 604, 'end'], tag: [270, 420, 'middle'] } }
    : { c: [270, 300], r: 160, lr: 44, s: 0.75, dot: 8, panel: { formula: [540, 120, 'start', 28], worked: [[540, 168, 'start'], [540, 196, 'start']], sub: [540, 145, 'start'], star: [540, 236, 'start'], headerY: 250, rows: [290, 330, 370], cols: [560, 700, 880], kept: [[540, 420, 'start'], [540, 446, 'start'], [540, 472, 'start']], bracket: [904, 330, 370], bracketText: [920, 396, 'end'], tag: [540, 120, 'start'] } }
}
// node i of n on the ring, from the top, clockwise
export function ringPos(P, n, i, rScale = 1) {
  const G = meshGeo(P)
  const a = (i * Math.PI * 2) / n
  return [G.c[0] + G.r * rScale * Math.sin(a), G.c[1] - G.r * rScale * Math.cos(a)]
}
// n: nodes on the ring; nFrom + k: the re-layout from nFrom nodes (k 0..1; nodes slide to their new spots, extra nodes
// fade in; a change of kind router ↔ dot cross-fades). nodeO (number or array), hi [i] glow, labels 0..1 (A, B, C, D …
// outside the ring at r + 44 / + 36; labelText overrides), links [{ a, b, o, p, hi, cut, glow }] (indices), full 0..1
// draws all n(n − 1)/2 links in order (pair index), fullO, stubs [{ from, to, p (0..1 grows a 26-unit stub), o, hi, join
// 0..1 (the stub extends to the partner's stub)}], hop 0..1 = a "1 hop" pill on each drawn link (n ≤ 6).
// panel (desktop right lane / phone bottom lane): { formula: { text, o, p, glow }, worked: [{ text, o, p }], sub: { text,
// o }, star: { text, o, p }, header: { o, p }, rows: [{ cells: [devices, links, ports], o, ptext (phone one-liner) }],
// bracket: { o, text }, kept: [{ text, o, p }], tag: { text, o, p } }
export function MeshRing({ P, t = 0, n = 4, nFrom, k = 1, o = 1, nodeO = 1, hi = [], labels = 0, labelText, links = [], full = 0, fullO = 1, fullHi = 0, stubs = [], hop = 0, panel, dead = [] }) {
  if (o <= 0.001) return null
  const G = meshGeo(P)
  const fs = P ? 19 : 20
  const kk = easeK(clamp(k))
  const isDot = m => m >= 8
  const posOf = (i, m) => ringPos(P, m, i)
  const from = nFrom ?? n
  const pos = i => (i < from && from !== n ? lerpPt(posOf(i, from), posOf(i, n), kk) : posOf(i, n))
  const nO = i => (Array.isArray(nodeO) ? dflt(nodeO[i]) : nodeO) * (i >= from ? kk : 1)
  const pairList = []
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) pairList.push([a, b])
  const nFull = pairList.length
  const kindK = isDot(n) === isDot(from) ? 1 : kk
  const drawNode = (i, m, oo) => {
    if (oo <= 0.001) return null
    const [x, y] = i < from && from !== m ? lerpPt(posOf(i, from), posOf(i, m), kk) : posOf(i, m)
    if (isDot(m)) return <circle key={`d${m}-${i}`} cx={x} cy={y} r={G.dot} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2.4" opacity={oo} />
    return <Dev key={`r${m}-${i}`} type="router" x={x} y={y} s={G.s} t={t} o={oo} hi={hi[i] || 0} dead={dead[i] || 0} />
  }
  const L = (A_, B_, extra = {}) => {
    const p = clamp(dflt(extra.p))
    if (p <= 0.001 || dflt(extra.o) <= 0.001) return null
    const end = lerpPt(A_, B_, p)
    return (
      <g opacity={dflt(extra.o)}>
        {(extra.hi || 0) > 0.001 && <line x1={A_[0]} y1={A_[1]} x2={end[0]} y2={end[1]} stroke={WARN} strokeWidth="11" opacity={0.35 * extra.hi} strokeLinecap="round" />}
        <line x1={A_[0]} y1={A_[1]} x2={end[0]} y2={end[1]} stroke="var(--text-secondary)" strokeWidth={isDot(n) ? 1.4 : 3} strokeLinecap="round" />
        {(extra.cut || 0) > 0.001 && <XBadge x={(A_[0] + B_[0]) / 2} y={(A_[1] + B_[1]) / 2} s={0.7} o={extra.cut} />}
      </g>
    )
  }
  const pn = panel || {}
  const pg = G.panel
  return (
    <g opacity={o} data-obj="mesh ring">
      {full > 0.001 && fullO > 0.001 && pairList.map(([a, b], j) => {
        const q = clamp(full * nFull - j)
        return q > 0.001 && <g key={`f${j}`}>{L(pos(a), pos(b), { p: q, o: fullO * Math.min(nO(a), nO(b)), hi: fullHi })}</g>
      })}
      {links.map((l, j) => <g key={`l${j}`}>{L(pos(l.a), pos(l.b), l)}</g>)}
      {stubs.map((sb, j) => {
        const A_ = pos(sb.from), B_ = pos(sb.to)
        const len = Math.hypot(B_[0] - A_[0], B_[1] - A_[1]) || 1
        const st = 26 + clamp(sb.join || 0) * (len / 2 - 26)
        const r0 = 20
        const s0 = lerpPt(A_, B_, r0 / len), s1 = lerpPt(A_, B_, (r0 + st * clamp(dflt(sb.p))) / len)
        if (dflt(sb.o) <= 0.001 || dflt(sb.p) <= 0.001) return null
        return (
          <g key={`s${j}`} opacity={dflt(sb.o)}>
            {(sb.hi || 0) > 0.001 && <line x1={s0[0]} y1={s0[1]} x2={s1[0]} y2={s1[1]} stroke={WARN} strokeWidth="10" opacity={0.4 * sb.hi} strokeLinecap="round" />}
            <line x1={s0[0]} y1={s0[1]} x2={s1[0]} y2={s1[1]} stroke="var(--text-primary)" strokeWidth="3.4" strokeLinecap="round" />
          </g>
        )
      })}
      {from !== n && kindK < 1 && Array.from({ length: from }, (_, i) => drawNode(i, from, nO(i) * (1 - kindK)))}
      {Array.from({ length: n }, (_, i) => drawNode(i, n, nO(i) * kindK))}
      {labels > 0.001 && !isDot(n) && Array.from({ length: n }, (_, i) => {
        const [x, y] = ringPos(P, n, i, (G.r + G.lr) / G.r)
        const text = labelText ? labelText[i] : String.fromCharCode(65 + i)
        return <Lt key={`lb${i}`} x={x} y={y + 7} s={P ? 21 : 22} w={900} o={labels * nO(i)}>{text}</Lt>
      })}
      {hop > 0.001 && n <= 6 && [...pairList.filter((_, j) => clamp(full * nFull - j) >= 0.999), ...links.filter(l => dflt(l.p) >= 0.999 && dflt(l.o) > 0.5).map(l => [l.a, l.b])].map(([a, b], j) => {
        // two diameters of an even ring cross at the centre: their pills sit nearer one end
        const diam = n % 2 === 0 && Math.abs(a - b) === n / 2
        const m = lerpPt(pos(a), pos(b), diam ? 0.27 : 0.5)
        return <g key={`h${j}`} opacity={hop}><rect x={m[0] - 30} y={m[1] - 14} width="60" height="26" rx="13" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.8" /><Txt x={m[0]} y={m[1] + 6} s={P ? 19 : 18} w={800}>1 hop</Txt></g>
      })}
      {/* the panel */}
      {pn.formula && dflt(pn.formula.o) > 0.001 && (() => {
        const [fx, fy, fa, fsz] = pg.formula
        return <g opacity={dflt(pn.formula.o)}>{(pn.formula.glow || 0) > 0.001 && glowRect(fa === 'middle' ? fx - tw(pn.formula.text, fsz) / 2 : fx, fy - fsz, tw(pn.formula.text, fsz), fsz + 8, pn.formula.glow, 8)}<Txt x={fx} y={fy} s={fsz} w={800} anchor={fa}>{typ(pn.formula.text, dflt(pn.formula.p))}</Txt></g>
      })()}
      {pn.tag && dflt(pn.tag.o) > 0.001 && <Txt x={pg.tag[0]} y={pg.tag[1]} s={P ? 24 : 26} w={800} anchor={pg.tag[2]} o={dflt(pn.tag.o)}>{typ(pn.tag.text, dflt(pn.tag.p))}</Txt>}
      {(pn.worked || []).map((wl, j) => wl && dflt(wl.o) > 0.001 && pg.worked[j] && <Txt key={`w${j}`} x={pg.worked[j][0]} y={pg.worked[j][1]} s={P ? 21 : 22} w={700} anchor={pg.worked[j][2]} o={dflt(wl.o)}>{typ(wl.text, dflt(wl.p))}</Txt>)}
      {pn.sub && dflt(pn.sub.o) > 0.001 && <Txt x={pg.sub[0]} y={pg.sub[1]} s={19} w={600} anchor={pg.sub[2]} fill="var(--text-secondary)" o={dflt(pn.sub.o)}>{typ(pn.sub.text, dflt(pn.sub.p))}</Txt>}
      {pn.star && dflt(pn.star.o) > 0.001 && <Txt x={pg.star[0]} y={pg.star[1]} s={P ? 20 : 21} w={800} anchor={pg.star[2]} fill="var(--purple-text)" o={dflt(pn.star.o)}>{typ(pn.star.text, dflt(pn.star.p))}</Txt>}
      {!P && (pn.header || pn.rows) && (
        <RowTable P={false} x0={540} x1={920} headerY={pg.headerY}
          headers={pn.header ? [{ text: 'Devices', x: pg.cols[0], o: dflt(pn.header.o), p: dflt(pn.header.p) }, { text: 'Links', x: pg.cols[1], o: dflt(pn.header.o), p: dflt(pn.header.p) }, { text: 'Ports each', x: pg.cols[2], anchor: 'end', o: dflt(pn.header.o), p: dflt(pn.header.p) }] : []}
          cols={[{ x: pg.cols[0] + 20, anchor: 'middle' }, { x: pg.cols[1] + 20, anchor: 'middle' }, { x: pg.cols[2], anchor: 'end' }]}
          rows={(pn.rows || []).map((r, j) => ({ y: pg.rows[j], o: dflt(r.o), hi: r.hi || 0, cells: r.cells }))} />
      )}
      {P && (pn.rows || []).map((r, j) => dflt(r.o) > 0.001 && <Txt key={`pr${j}`} x={270} y={pg.rows[j]} s={21} w={700} o={dflt(r.o)}>{r.ptext || (r.cells || []).join(' · ')}</Txt>)}
      {pn.bracket && dflt(pn.bracket.o) > 0.001 && (() => {
        const [bx, y0, y1] = pg.bracket
        const yy0 = y0 - 8, yy1 = y1 - 4
        return (
          <g opacity={dflt(pn.bracket.o)}>
            <path d={`M ${bx - 10} ${yy0} L ${bx} ${yy0} L ${bx} ${yy1} L ${bx - 10} ${yy1}`} fill="none" stroke={WARN} strokeWidth="3" strokeLinejoin="round" />
            <Txt x={pg.bracketText[0]} y={pg.bracketText[1]} s={19} w={800} anchor={pg.bracketText[2]} fill={WARN}>{pn.bracket.text || '× 4+'}</Txt>
          </g>
        )
      })()}
      {(pn.kept || []).map((kl, j) => kl && dflt(kl.o) > 0.001 && pg.kept[j] && <Txt key={`k${j}`} x={pg.kept[j][0]} y={pg.kept[j][1]} s={P ? 19 : 20} w={700} anchor={pg.kept[j][2]} o={dflt(kl.o)}>{typ(kl.text, dflt(kl.p))}</Txt>)}
    </g>
  )
}

// The partial-mesh example (mesh b5): five big sites on a pentagon, three small branches outside it.
export function partialGeo(P) {
  const pt = (cx, cy, r, deg) => { const a = (deg * Math.PI) / 180; return [Math.round(cx + r * Math.sin(a)), Math.round(cy - r * Math.cos(a))] }
  if (!P) {
    const V = [0, 72, 144, 216, 288].map(dg => pt(320, 280, 110, dg))
    return {
      V, B: [[150, 160], [112, 300], [160, 420]], bLink: [4, 4, 3], s: 0.7,
      vLabels: [['office', 320, 140, 'middle'], ['data center', 459, 253, 'start'], ['data center', 419, 376, 'start'], ['office', 255, 412, 'middle'], ['office', 185, 236, 'end']],
      bLabels: [[124, 167, 'end'], [112, 345, 'middle'], [160, 465, 'middle']],
      tag1: [540, 120, 'start'], tag2: [540, 146, 'start'], balance: [720, 330], wans: [720, 430, 'middle'],
    }
  }
  const V = [0, 72, 144, 216, 288].map(dg => pt(270, 230, 90, dg))
  return {
    V, B: [[70, 330], [270, 420], [470, 330]], bLink: [3, 3, 2], s: 0.55,
    vLabels: [['office', 270, 112, 'middle'], ['data center', 380, 208, 'start'], ['data center', 323, 346, 'middle'], ['office', 196, 344, 'end'], ['office', 160, 208, 'end']],
    bLabels: [[70, 372, 'middle'], [270, 462, 'middle'], [470, 372, 'middle']],
    tag1: [270, 500, 'middle'], tag2: null, balance: [270, 580], wans: [270, 540, 'middle'],
  }
}
// o; vO / bO (big sites / branches); dc, office 0..1 (their labels); branchLbl 0..1; inner 0..1 (the ten inner links in
// order), outer 0..1 (each branch's one link), hi { v: [i], b: [i] }
export function PartialMesh({ P, t = 0, o = 1, vO = 1, bO = 1, dc = 1, office = 1, branchLbl = 1, inner = 1, outer = 1, hiV = [], hiB = [] }) {
  if (o <= 0.001) return null
  const G = partialGeo(P)
  const fs = P ? 19 : 20
  const pairs = []
  for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) pairs.push([a, b])
  return (
    <g opacity={o} data-obj="partial mesh">
      {pairs.map(([a, b], j) => {
        const q = clamp(inner * 10 - j)
        return q > 0.001 && <Link key={`i${j}`} a={G.V[a]} b={G.V[b]} p={q} o={vO} ra={18} rb={18} />
      })}
      {G.B.map((bp, i) => <Link key={`o${i}`} a={bp} b={G.V[G.bLink[i]]} p={clamp(outer * 3 - i)} o={bO} ra={16} rb={18} />)}
      {G.V.map(([x, y], i) => <Dev key={`v${i}`} type="router" x={x} y={y} s={G.s} t={t} o={vO} hi={hiV[i] || 0} />)}
      {G.B.map(([x, y], i) => <Dev key={`b${i}`} type="router" x={x} y={y} s={G.s * 0.8} t={t} o={bO} hi={hiB[i] || 0} />)}
      {G.vLabels.map(([text, x, y, an], i) => <Lt key={`vl${i}`} x={x} y={y} s={fs} anchor={an} o={vO * (text === 'office' ? office : dc)}>{text}</Lt>)}
      {G.bLabels.map(([x, y, an], i) => <Lt key={`bl${i}`} x={x} y={y} s={fs} anchor={an} o={bO * branchLbl}>branch</Lt>)}
    </g>
  )
}

// The wireless-mesh row (mesh b6): four APs, radio arcs between neighbours, the first one wired to a switch, speed bars.
// arcs 0..1, cable 0..1 (draw), sw 0..1, wired 0..1 (tag), bars 0..1, split 0..1 (shared slices), drop 0..1 (bars step
// down full → half → less), glow 0..1 (the first AP's bar), apHi [i], slower 0..1 (tag)
export function WirelessRow({ P, t = 0, reduced, o = 1, apO = 1, apHi = [], arcs = 0, cable = 0, sw = 0, wired = 0, bars = 0, split = 0, drop = 0, glow = 0, slower = 0 }) {
  if (o <= 0.001) return null
  const L = shapeLayouts(P).wireless
  const aps = L.nodes.filter(q => q.kind === 'ap')
  const swN = L.nodes.find(q => q.id === 'sw')
  const fs = P ? 19 : 20
  const [by0, by1] = L.tags.barY
  const full = P ? 90 : 150
  const levels = [1, 0.5, 0.3, 0.2]
  return (
    <g opacity={o} data-obj="wireless mesh">
      {arcs > 0.001 && aps.slice(0, -1).map((a, i) => {
        const b = aps[i + 1]
        const mx = (a.at[0] + b.at[0]) / 2
        return (
          <g key={`a${i}`} opacity={arcs} fill="none" stroke="var(--text-secondary)" strokeWidth="2.2" strokeLinecap="round">
            {[10, 20, 30].map(r => <path key={r} d={`M ${mx - r * 0.6} ${a.at[1] - 26 - r * 0.4} Q ${mx} ${a.at[1] - 34 - r * 0.9} ${mx + r * 0.6} ${a.at[1] - 26 - r * 0.4}`} opacity={0.5 + 0.5 * Math.abs(Math.sin((reduced ? 0 : t) * 3 + r / 10))} />)}
          </g>
        )
      })}
      {cable > 0.001 && <Link a={aps[0].at} b={swN.at} p={cable} ra={20} rb={14} />}
      {sw > 0.001 && <Dev type="switch" x={swN.at[0]} y={swN.at[1]} s={swN.s} t={t} reduced={reduced} o={sw} />}
      {wired > 0.001 && <Lt x={L.tags.wired[0]} y={L.tags.wired[1]} s={fs} w={800} anchor={L.tags.wired[2]} o={wired}>wired</Lt>}
      {aps.map((a, i) => <Dev key={a.id} type="ap" x={a.at[0]} y={a.at[1]} s={a.s} o={apO} hi={apHi[i] || 0} />)}
      {bars > 0.001 && aps.map((a, i) => {
        const lv = mix(1, levels[i], clamp(drop))
        const w = full * lv
        const x0 = a.at[0] - full / 2
        const h = by1 - by0
        return (
          <g key={`b${i}`} opacity={bars}>
            {i === 0 && glow > 0.001 && <rect x={x0 - 5} y={by0 - 5} width={w + 10} height={h + 10} rx="6" fill={WARN} opacity={0.35 * glow} />}
            <rect x={x0} y={by0} width={full} height={h} rx="4" fill="none" stroke="var(--border)" strokeWidth="1.6" />
            <rect x={x0} y={by0} width={w} height={h} rx="4" fill={tint('var(--accent-blue)', 70)} />
            {split > 0.001 && i > 0 && Array.from({ length: i }, (_, j) => <line key={j} x1={x0 + (w * (j + 1)) / (i + 1)} y1={by0} x2={x0 + (w * (j + 1)) / (i + 1)} y2={by1} stroke="var(--background)" strokeWidth="2.4" opacity={split} />)}
          </g>
        )
      })}
      {slower > 0.001 && <Lt x={L.tags.slower[0]} y={L.tags.slower[1]} s={fs} w={800} anchor={L.tags.slower[2]} o={slower}>slower each hop</Lt>}
    </g>
  )
}

// ====================================================================================================================
// TierStack + tierGeo
// ====================================================================================================================
// Node ids: C1 C2 (core), DA1 DA2 AA1 AA2 (Building A), DC1 DC2 AC1 AC2 (Building C), PC (the nurse's PC), SRV (the
// server under AC1), SRV2 (servers variant: under AA1), GUEST (vlan variant: under AA2); collapsed extras XR (router), XF
// (firewall), XS (server). Floors variant: P1 P2 (the merged pair), F1 F2 F3, R1, REC, G1 G2 (ghost core).
export function tierGeo(P, variant = 'campus') {
  if (variant === 'floors') {
    return P ? {
      sw: 0.5, fsw: 0.45,
      nodes: { P1: [200, 250], P2: [300, 250], F1: [110, 390], F2: [235, 390], F3: [360, 390], R1: [430, 170], REC: [440, 290], G1: [200, 130], G2: [300, 130] },
      labels: { F1: [110, 425], F2: [235, 425], F3: [360, 425], R1: [456, 177, 'start'], REC: [440, 336] },
      closet: [250, 222], noCore: [250, 92], name: [270, 48], outline: null, bands: null,
    } : {
      sw: 0.75, fsw: 0.6,
      nodes: { P1: [260, 220], P2: [380, 220], F1: [230, 340], F2: [320, 340], F3: [410, 340], R1: [540, 160], REC: [550, 300], G1: [260, 100], G2: [380, 100] },
      labels: { F1: [230, 378], F2: [320, 378], F3: [410, 378], R1: [570, 167, 'start'], REC: [550, 350] },
      closet: [320, 196], noCore: [440, 107, 'start'], name: [464, 502, 'end'], outline: [182, 172, 470, 512],
      bands: { merged: [[32, 215], [32, 239]], access: [32, 347] },
    }
  }
  return P ? {
    sw: 0.5, pc: 0.55, srv: 0.55,
    nodes: { C1: [290, 120], C2: [410, 120], DA1: [194, 250], DA2: [270, 250], AA1: [194, 380], AA2: [270, 380], DC1: [380, 250], DC2: [470, 250], AC1: [380, 380], AC2: [470, 380], PC: [194, 470], SRV: [380, 470], SRV2: [276, 470], GUEST: [270, 470], XR: [430, 170], XF: [430, 290], XS: [430, 400] },
    merged: { C1: [190, 250], C2: [270, 250] },
    servers: { PC: [196, 470], SRV2: [276, 470] },
    labels: { PC: [194, 512], SRV: [380, 520], GUEST: [270, 512] },
    serverLabels: { PC: [[196, 508], [196, 530]], SRV2: [[276, 508], [276, 530]], SRV: [[380, 508], [380, 530]] },
    bands: { core: [24, 86], dist: [24, 214], access: [24, 344], merged: [[24, 196], [24, 220]] },
    blocks: { A: [162, 196, 310, 560], C: [340, 196, 512, 560] }, blockTags: { A: [236, 548, 'middle'], C: [426, 548, 'middle'] },
    blocksServers: { A: [162, 196, 310, 578], C: [340, 196, 512, 578] }, blockTagsServers: { A: [236, 566, 'middle'], C: [426, 566, 'middle'] },
    notes: [[270, 604], [270, 632]],
    ghost: { box: [400, 592, 510, 648], sws: [[426, 620], [484, 620]] },
  } : {
    sw: 0.75, pc: 0.75, srv: 0.75,
    nodes: { C1: [360, 100], C2: [480, 100], DA1: [230, 220], DA2: [330, 220], AA1: [230, 340], AA2: [330, 340], DC1: [510, 220], DC2: [610, 220], AC1: [510, 340], AC2: [610, 340], PC: [230, 430], SRV: [510, 430], SRV2: [334, 430], GUEST: [330, 430], XR: [540, 160], XF: [540, 280], XS: [540, 400] },
    merged: { C1: [230, 220], C2: [330, 220] },
    servers: { PC: [230, 430], SRV2: [334, 430] },
    labels: { PC: [230, 477], SRV: [510, 486], GUEST: [330, 477] },
    serverLabels: { PC: [[230, 477]], SRV2: [[334, 477]], SRV: [[510, 486]] },
    bands: { core: [32, 107], dist: [32, 227], access: [32, 347], merged: [[32, 215], [32, 239]] },
    blocks: { A: [176, 172, 384, 512], C: [456, 172, 664, 512] }, blockTags: { A: [378, 502, 'end'], C: [658, 502, 'end'] },
    blocksServers: { A: [176, 172, 384, 512], C: [456, 172, 664, 512] }, blockTagsServers: { A: [378, 502, 'end'], C: [658, 502, 'end'] },
    lane: { x: 690, core: [92, 116, 140], dist: [212, 236, 260], access: [332, 356, 380, 404] },
    ghost: { box: [700, 172, 900, 400], sws: [[750, 220], [850, 220]] },
  }
}
export const TIER_LINKS = [
  ['AA1', 'DA1'], ['AA1', 'DA2'], ['AA2', 'DA1'], ['AA2', 'DA2'], ['DA1', 'DA2'], ['DA1', 'C1'], ['DA1', 'C2'], ['DA2', 'C1'], ['DA2', 'C2'],
  ['AC1', 'DC1'], ['AC1', 'DC2'], ['AC2', 'DC1'], ['AC2', 'DC2'], ['DC1', 'DC2'], ['DC1', 'C1'], ['DC1', 'C2'], ['DC2', 'C1'], ['DC2', 'C2'],
  ['C1', 'C2'], ['PC', 'AA1'], ['SRV', 'AC1'], ['SRV2', 'AA1'], ['GUEST', 'AA2'], ['SRV', 'AC2'], ['XR', 'C2'], ['XF', 'C2'], ['XS', 'C2'],
]
export const FLOOR_LINKS = [['F1', 'P1'], ['F1', 'P2'], ['F2', 'P1'], ['F2', 'P2'], ['F3', 'P1'], ['F3', 'P2'], ['P1', 'P2'], ['R1', 'P2'], ['REC', 'P2']]
// The policy shield: a small shield on the icon's top-right; ghost = dashed amber (the "what if" shields on the core).
function ShieldMark({ x, y, o = 1, ghost = 0, hi = 0, s = 1 }) {
  if (o <= 0.001) return null
  const c = ghost > 0.5 ? WARN : 'var(--text-primary)'
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      {hi > 0.001 && <circle r="17" fill={WARN} opacity={0.35 * hi} />}
      <path d="M 0 -12 L 10 -8 L 10 0 Q 10 8 0 13 Q -10 8 -10 0 L -10 -8 Z" fill={ghost > 0.5 ? 'var(--background)' : 'var(--surface)'} stroke={c} strokeWidth="2.4" strokeLinejoin="round" strokeDasharray={ghost > 0.5 ? '4 3' : undefined} />
      {ghost <= 0.5 && <path d="M -4.5 0 L -1 3.5 L 5 -3.5" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  )
}
export function L3Badge({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-17" y="-12" width="34" height="23" rx="11.5" fill="var(--surface)" stroke="var(--purple-text)" strokeWidth="2" />
      <text x="0" y="6" fontSize="19" fontWeight="900" textAnchor="middle" fill="var(--purple-text)">L3</text>
    </g>
  )
}
// TierStack props: variant 'campus' (default) | 'floors'; o; nodes { id: { o, hi, dead, shield, shieldHi, shieldGhost,
// ghost, badge, q, offline, label } }; links { 'a-b': Link props }; bands 0..1 (band labels; bandBold: 'core' | 'dist' |
// 'access' lights one and steps the other two to 60%); bandOutline 0..1 (thin outlines behind each band row); blocks
// { A: { o, hi, tag, tagO, ring }, C: … } (outline + its tag); collapsed 0..1 (campus: C1/C2 slide onto the
// distribution row and merge with DA1/DA2; Building C should be faded by the scene; the band labels merge); servers 0..1
// (the PC becomes "server 1", SRV2 "server 2" under AA1, SRV "server 3"; block tags "Block A" / "Block C"); vlan 0..1
// (the nurse's label → "staff", a GUEST PC under AA2); extras 0..1 (collapsed b1: router XR, firewall XF, server XS);
// ghostBlock 0..1 (the dashed Building D: desktop the right lane x 700–900, y 172–400; phone x 400–510, y 592–648).
// Floors variant extras: floors 0..1 (the floor switches + labels), ghostCore 0..1 (dashed pair + neutral ✕ + "no
// separate core"), closet 0..1 ("main closet"), name / nameO ("Brightwater"), outlineO.
export function TierStack({ P, t = 0, reduced, variant = 'campus', o = 1, nodes = {}, links = {}, bands = 1, bandBold, bandOutline = 0, blocks = {}, collapsed = 0, servers = 0, vlan = 0, extras = 0, ghostBlock = 0, floors = 1, ghostCore = 0, closet = 0, name = 'Brightwater', nameO = 0, outlineO = 1, children }) {
  if (o <= 0.001) return null
  const G = tierGeo(P, variant)
  const fs = P ? 19 : 20
  const N = id => nodes[id] || {}
  const nO = (id, d = 1) => dflt(N(id).o, d)
  if (variant === 'floors') {
    const pos = G.nodes
    const typeOf = id => (id === 'R1' ? 'router' : id === 'REC' ? 'server' : 'switch')
    const sOf = id => (id[0] === 'F' ? G.fsw : id === 'R1' ? (P ? 0.7 : 0.85) : id === 'REC' ? (P ? 0.7 : 0.6) : G.sw)
    const lo = id => (id[0] === 'F' ? floors : 1) * nO(id)
    return (
      <g opacity={o} data-obj="tier stack floors">
        {G.outline && outlineO > 0.001 && <rect x={G.outline[0]} y={G.outline[1]} width={G.outline[2] - G.outline[0]} height={G.outline[3] - G.outline[1]} rx="16" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" opacity={outlineO} />}
        {G.bands && bands > 0.001 && <g opacity={bands}>{G.bands.merged.map(([x, y], i) => <Lt key={i} x={x} y={y} s={fs} w={800} anchor="start">{i ? 'distribution' : 'Core +'}</Lt>)}<Lt x={G.bands.access[0]} y={G.bands.access[1]} s={fs} w={800} anchor="start">Access</Lt></g>}
        {ghostCore > 0.001 && (
          <g opacity={ghostCore}>
            {['G1', 'G2'].map(id => <Dev key={id} type="switch" x={pos[id][0]} y={pos[id][1]} s={G.sw} ghost={1} />)}
            <XBadge x={(pos.G1[0] + pos.G2[0]) / 2} y={pos.G1[1]} s={0.75} tone="neutral" />
            <Lt x={G.noCore[0]} y={G.noCore[1]} s={fs} w={800} anchor={G.noCore[2] || 'middle'}>no separate core</Lt>
          </g>
        )}
        {FLOOR_LINKS.map(([a, b]) => {
          const id = `${a}-${b}`
          const L = links[id] || {}
          const lo2 = dflt(L.o, 1) * Math.min(lo(a), lo(b))
          return lo2 > 0.001 && <Link key={id} a={pos[a]} b={pos[b]} t={t} reduced={reduced} ra={16} rb={16} {...L} o={lo2} />
        })}
        {Object.keys(pos).filter(id => id[0] !== 'G').map(id => <Dev key={id} type={typeOf(id)} x={pos[id][0]} y={pos[id][1]} s={sOf(id)} t={t} reduced={reduced} o={lo(id)} hi={N(id).hi || 0} dead={N(id).dead || 0} />)}
        {Object.entries(G.labels).map(([id, l]) => <Lt key={`l${id}`} x={l[0]} y={l[1]} s={fs} anchor={l[2] || 'middle'} o={lo(id) * dflt(N(id).lbl)}>{N(id).label ?? (id === 'R1' ? 'R1' : id === 'REC' ? 'Records' : `Floor ${id.slice(1)}`)}</Lt>)}
        {closet > 0.001 && <Lt x={G.closet[0]} y={G.closet[1]} s={fs} w={800} o={closet}>main closet</Lt>}
        {nameO > 0.001 && <Lt x={G.name[0]} y={G.name[1]} s={fs} w={800} anchor={G.name[2] || 'middle'} o={nameO}>{name}</Lt>}
        {children}
      </g>
    )
  }
  const ck = easeK(clamp(collapsed))
  const pos = { ...G.nodes }
  pos.C1 = lerpPt(G.nodes.C1, G.merged.C1, ck)
  pos.C2 = lerpPt(G.nodes.C2, G.merged.C2, ck)
  if (P && servers > 0.001) { pos.PC = lerpPt(G.nodes.PC, G.servers.PC, clamp(servers)); pos.SRV2 = G.servers.SRV2 }
  const defaultO = id => (id === 'SRV2' ? servers : id === 'GUEST' ? vlan : id[0] === 'X' ? extras : (id === 'DA1' || id === 'DA2') ? 1 - clamp(collapsed * 1.6 - 0.6) : 1)
  const oOf = id => nO(id, 1) * defaultO(id)
  const typeOf = id => (id === 'PC' || id === 'GUEST' ? 'pc' : id === 'SRV' || id === 'SRV2' || id === 'XS' ? 'server' : id === 'XR' ? 'router' : id === 'XF' ? 'firewall' : 'switch')
  const sOf = id => {
    const ty = typeOf(id)
    if (ty === 'pc') return G.pc
    if (ty === 'server') return G.srv * (P ? 0.85 : 0.85)
    if (ty === 'router') return P ? 0.65 : 0.8
    if (ty === 'firewall') return P ? 0.6 : 0.8
    return G.sw
  }
  const bandOf = id => (id[0] === 'C' ? 'core' : id[0] === 'D' ? 'dist' : 'access')
  const bandK = b => (bandBold ? (bandBold === b ? 1 : 0.6) : 1)
  const tagOf = b => (servers > 0.5 ? `Block ${b}` : `Building ${b}`)
  const blocksG = P && servers > 0.001 ? G.blocksServers : G.blocks
  const blockTagsG = P && servers > 0.001 ? G.blockTagsServers : G.blockTags
  const labelOf = id => {
    if (N(id).label != null) return [N(id).label]
    if (id === 'PC') return servers > 0.5 ? (P ? ['server', '1'] : ['server 1']) : vlan > 0.5 ? ['staff'] : ['nurse']
    if (id === 'SRV2') return P ? ['server', '2'] : ['server 2']
    if (id === 'SRV') return servers > 0.5 ? (P ? ['server', '3'] : ['server 3']) : ['server']
    if (id === 'GUEST') return ['guest']
    return null
  }
  const labelAt = (id, i) => {
    if (servers > 0.5 && G.serverLabels[id]) return G.serverLabels[id][i] || G.serverLabels[id][0]
    return G.labels[id] ? [G.labels[id][0], G.labels[id][1] + i * 22] : null
  }
  return (
    <g opacity={o} data-obj="tier stack">
      {bandOutline > 0.001 && !P && (
        <g opacity={bandOutline} fill="none" stroke="var(--border)" strokeWidth="1.5">
          {[[70, 130], [190, 250], [310, 370]].map(([a, b], i) => <rect key={i} x="20" y={a} width="660" height={b - a} rx="10" />)}
        </g>
      )}
      {['A', 'C'].map(b => {
        const B = blocks[b] || {}
        const bo = dflt(B.o)
        if (bo <= 0.001) return null
        const r = blocksG[b]
        const tg = blockTagsG[b]
        return (
          <g key={b} opacity={bo}>
            {(B.hi || 0) > 0.001 && <rect x={r[0] - 5} y={r[1] - 5} width={r[2] - r[0] + 10} height={r[3] - r[1] + 10} rx="20" fill={WARN} opacity={0.18 * B.hi} />}
            <rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="16" fill="none" stroke={(B.ring || 0) > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={(B.ring || 0) > 0.5 ? 3 : 2} strokeDasharray="8 6" />
            {dflt(B.tagO) > 0.001 && <Lt x={tg[0]} y={tg[1]} s={fs} w={700} anchor={tg[2]} fill="var(--text-secondary)" o={dflt(B.tagO)}>{typ(B.tag ?? tagOf(b), dflt(B.tagP))}</Lt>}
          </g>
        )
      })}
      {bands > 0.001 && (
        <g opacity={bands}>
          {[['core', 'Core'], ['dist', 'Distribution'], ['access', 'Access']].map(([b, text]) => (b === 'access' ? 1 : 1 - clamp(collapsed * 2 - 1)) > 0.001 && (
            <Txt key={b} x={G.bands[b][0]} y={G.bands[b][1]} s={fs} w={bandBold === b ? 900 : 800} anchor="start" o={bandK(b) * (b === 'access' ? 1 : 1 - clamp(collapsed * 2 - 1))}>{text}</Txt>
          ))}
          {collapsed > 0.5 && G.bands.merged.map(([x, y], i) => <Txt key={`m${i}`} x={x} y={y} s={fs} w={800} anchor="start" o={clamp(collapsed * 2 - 1)}>{i ? 'distribution' : 'Core +'}</Txt>)}
        </g>
      )}
      {TIER_LINKS.map(([a, b]) => {
        const id = `${a}-${b}`
        const L = links[id] || {}
        const dO = id === 'SRV-AC2' ? 0 : 1
        // collapsed: the access uplinks stay, landing on the merged pair where DA1 / DA2 were
        const eo = id => (id === 'DA1' || id === 'DA2' ? Math.max(oOf(id), oOf(id === 'DA1' ? 'C1' : 'C2') * ck) : oOf(id))
        const lo = dflt(L.o, dO) * Math.min(eo(a), eo(b))
        if (lo <= 0.001) return null
        if (ck > 0.98 && ((a[0] === 'D' && a[1] === 'A' && b[0] === 'C') || (a === 'DA1' && b === 'DA2'))) return null
        return <Link key={id} a={pos[a]} b={pos[b]} t={t} reduced={reduced} ra={18} rb={18} {...L} o={lo} />
      })}
      {Object.keys(pos).map(id => {
        const nd = N(id)
        const no = oOf(id)
        if (no <= 0.001) return null
        const [x, y] = pos[id]
        const ty = typeOf(id)
        const s = sOf(id)
        const [hw, hh] = halfOf(ty, s)
        const isPC = id === 'PC'
        const sv = isPC ? clamp(servers) : 0
        return (
          <g key={id} opacity={no * (ty === 'switch' ? mix(1, bandK(bandOf(id)), 0) : 1)}>
            {isPC && sv > 0.001 && sv < 0.999
              ? <><Dev type="pc" x={x} y={y} s={G.pc} t={t} o={1 - sv} /><Dev type="server" x={x} y={y} s={sOf('SRV')} t={t} o={sv} hi={nd.hi || 0} /></>
              : <Dev type={isPC && sv >= 0.999 ? 'server' : ty} x={x} y={y} s={isPC && sv >= 0.999 ? sOf('SRV') : s} t={t} reduced={reduced} hi={nd.hi || 0} dead={nd.dead || 0} ghost={nd.ghost || 0} q={nd.q || 0} offline={nd.offline || 0} />}
            {(dflt(nd.shield, 0) > 0.001) && <ShieldMark x={x + hw - 2} y={y - hh - 10} o={nd.shield} hi={nd.shieldHi || 0} s={P ? 0.8 : 1} />}
            {(dflt(nd.shieldGhost, 0) > 0.001) && <ShieldMark x={x + hw - 2} y={y - hh - 10} o={nd.shieldGhost} ghost={1} s={P ? 0.8 : 1} />}
            {(dflt(nd.badge, 0) > 0.001) && <L3Badge x={x - hw + 4} y={y - hh - 10} o={nd.badge} s={P ? 0.85 : 1} />}
          </g>
        )
      })}
      {Object.keys(pos).map(id => {
        const lbl = labelOf(id)
        if (!lbl) return null
        const lo = oOf(id) * dflt(N(id).lbl)
        if (lo <= 0.001) return null
        return lbl.map((text, i) => { const at = labelAt(id, i); return at && <Lt key={`l${id}${i}`} x={at[0]} y={at[1]} s={fs} o={lo}>{text}</Lt> })
      })}
      {ghostBlock > 0.001 && (() => {
        const g = G.ghost
        return (
          <g opacity={ghostBlock}>
            <rect x={g.box[0]} y={g.box[1]} width={g.box[2] - g.box[0]} height={g.box[3] - g.box[1]} rx="14" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" />
            {!P && g.sws.flatMap((sp, i) => ['C1', 'C2'].map(c => <line key={`${i}${c}`} x1={sp[0]} y1={sp[1] - 14} x2={pos[c][0]} y2={pos[c][1] + 14} stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="6 6" />))}
            {g.sws.map((sp, i) => <Dev key={i} type="switch" x={sp[0]} y={sp[1]} s={P ? 0.5 : G.sw} ghost={1} />)}
            {!P && <Lt x={(g.box[0] + g.box[2]) / 2} y={g.box[3] - 20} s={fs} w={700} fill="var(--text-secondary)">Building D</Lt>}
          </g>
        )
      })()}
      {children}
    </g>
  )
}

// ====================================================================================================================
// Fabric + fabricGeo
// ====================================================================================================================
export function fabricGeo(P, nS = 2, nL = 4) {
  if (!P) {
    const spX = { 2: [380, 620], 3: [300, 500, 700], 4: [260, 420, 580, 740] }[nS] || [380, 620]
    const lfX = { 2: [380, 620], 4: [230, 410, 590, 770], 5: [220, 360, 500, 640, 780], 6: [220, 340, 460, 580, 700, 820] }[nL] || [230, 410, 590, 770]
    return {
      spines: spX.map(x => [x, 120]), leaves: lfX.map(x => [x, 300]), sS: 0.75, lS: nL >= 6 ? 0.6 : 0.75,
      racks: nL === 4 || nL === 5 ? lfX.map(x => [x - 42, 330, x + 42, 440]) : nL === 2 ? lfX.map(x => [x - 42, 330, x + 42, 440]) : [],
      rackLabelY: 466, rackLabel: i => `rack ${i + 1}`,
      bands: { spine: [40, 127], leaf: [40, 307] },
      counter: [900, 160, 'end'], rule: [920, 506, 'end'], growth: [920, 506, 'end'], tor: [480, 500, 'middle'],
      outline: [Math.min(spX[0], lfX[0]) - 64, 78, Math.max(spX[spX.length - 1], lfX[lfX.length - 1]) + 64, 336],
    }
  }
  const spX = { 2: [230, 390], 3: [190, 310, 430], 4: [170, 270, 370, 470] }[nS] || [230, 390]
  const lfX = { 2: [190, 350], 4: [140, 250, 360, 470], 5: [110, 205, 300, 395, 485], 6: [80, 160, 240, 320, 400, 480] }[nL] || [140, 250, 360, 470]
  return {
    spines: spX.map(x => [x, 130]), leaves: lfX.map(x => [x, 300]), sS: 0.55, lS: nL >= 6 ? 0.4 : nL === 5 ? 0.45 : 0.55,
    racks: nL <= 5 ? lfX.map(x => [x - 28, 330, x + 28, 430]) : [],
    rackLabelY: 446, rackLabel: i => `${i + 1}`,
    bands: { spine: [24, 84], leaf: nL === 5 ? [24, 470] : nL >= 6 ? [24, 350] : [24, 262] },
    counter: [514, 84, 'end'], rule: [514, 84, 'end'], growth: [514, 108, 'end'], tor: [270, 470, 'middle'],
    outline: [Math.min(spX[0], lfX[0]) - 44, 92, Math.max(spX[spX.length - 1], lfX[lfX.length - 1]) + 44, 326],
  }
}
// Fabric props: spines / leaves (counts; fixed layouts per count), o, spineO / leafO (numbers or arrays), spineHi /
// leafHi (arrays), leafShift { i: [dx, dy] } and spineShift (slide-ins), racks 0..1 (rack outlines + three server slots),
// rackLabels 0..1, rackHi [i], serverHi { 'r-i': k } (a server slot glows), bands 0..1, bandsP (typing), cableP 0..1
// (every leaf–spine cable, drawn one by one leaf-major), cables { 'l-s': Link props } (o, hi, grey, flow …), dead [spine
// indices] (red ✕, its cables grey), paths [{ via, from, to, p, o, style: 'solid' | 'dashed', hi }] (an amber highlight
// leaf → spine → leaf), flows [{ via, from, to, o, phase, n }] (packet trains), stop [{ kind: 'leaf' | 'spine', a, b, o }]
// (dashed link + neutral ✕), outline 0..1 (the dashed "fabric" hull), badge 0..1 (L3 on every leaf and spine).
export function fabricCable(G, l, s) { return [G.leaves[l], G.spines[s]] }
export function fabricPathPts(G, from, via, to) { return [G.leaves[from], G.spines[via], G.leaves[to]] }
export function Fabric({ P, t = 0, reduced, spines = 2, leaves = 4, o = 1, spineO = 1, leafO = 1, spineHi = [], leafHi = [], leafShift = {}, spineShift = {}, racks = 1, rackLabels = 1, rackHi = [], serverHi = {}, bands = 1, bandsP = 1, cableP = 1, cables = {}, dead = [], paths = [], flows = [], stop = [], outline = 0, outlineGlow = 0, badge = 0, children }) {
  if (o <= 0.001) return null
  const G = fabricGeo(P, spines, leaves)
  const fs = P ? 19 : 20
  const arr = (v, i) => (Array.isArray(v) ? dflt(v[i]) : v)
  const sp = G.spines.map((p, i) => [p[0] + (spineShift[i]?.[0] || 0), p[1] + (spineShift[i]?.[1] || 0)])
  const lf = G.leaves.map((p, i) => [p[0] + (leafShift[i]?.[0] || 0), p[1] + (leafShift[i]?.[1] || 0)])
  const nC = spines * leaves
  const [shw, shh] = halfOf('switch', G.sS)
  const [lhw, lhh] = halfOf('switch', G.lS)
  return (
    <g opacity={o} data-obj="fabric">
      {outline > 0.001 && <Hull rect={G.outline} o={outline} glow={outlineGlow} r={18} />}
      {bands > 0.001 && (
        <g opacity={bands}>
          <Txt x={G.bands.spine[0]} y={G.bands.spine[1]} s={fs} w={800} anchor="start">{typ('Spine', bandsP)}</Txt>
          <Txt x={G.bands.leaf[0]} y={G.bands.leaf[1]} s={fs} w={800} anchor="start">{typ('Leaf (ToR)', bandsP)}</Txt>
        </g>
      )}
      {racks > 0.001 && G.racks.map((r, i) => {
        const ro = racks * arr(leafO, i)
        if (ro <= 0.001) return null
        const [dx, dy] = leafShift[i] || [0, 0]
        const w = r[2] - r[0], h = r[3] - r[1]
        const slotH = P ? 18 : 22
        const slots = [0, 1, 2].map(k => [r[0] + 8 + dx, r[1] + (P ? 10 : 12) + dy + k * (slotH + (P ? 13 : 10))])
        return (
          <g key={`r${i}`} opacity={ro}>
            {(rackHi[i] || 0) > 0.001 && <rect x={r[0] - 6 + dx} y={r[1] - 6 + dy} width={w + 12} height={h + 12} rx="10" fill={WARN} opacity={0.25 * rackHi[i]} />}
            <rect x={r[0] + dx} y={r[1] + dy} width={w} height={h} rx="6" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
            {slots.map(([sx, sy], k) => (
              <g key={k}>
                {(serverHi[`${i}-${k}`] || 0) > 0.001 && <rect x={sx - 4} y={sy - 4} width={w - 16 + 8} height={slotH + 8} rx="5" fill={WARN} opacity={0.45 * serverHi[`${i}-${k}`]} />}
                <rect x={sx} y={sy} width={w - 16} height={slotH} rx="3" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.5" />
                <circle cx={sx + w - 26} cy={sy + slotH / 2} r="2.5" fill="var(--success)" opacity="0.8" />
              </g>
            ))}
            {rackLabels > 0.001 && <Lt x={(r[0] + r[2]) / 2 + dx} y={G.rackLabelY + dy} s={19} w={600} fill="var(--text-secondary)" o={rackLabels}>{G.rackLabel(i)}</Lt>}
          </g>
        )
      })}
      {stop.map((st, i) => {
        const pts = st.kind === 'spine' ? [sp[st.a], sp[st.b]] : [lf[st.a], lf[st.b]]
        if (dflt(st.o) <= 0.001) return null
        return <Link key={`st${i}`} a={pts[0]} b={pts[1]} o={dflt(st.o)} dashed ra={st.kind === 'spine' ? shw : lhw} rb={st.kind === 'spine' ? shw : lhw} stop={1} />
      })}
      {Array.from({ length: nC }, (_, j) => {
        const l = Math.floor(j / spines), s = j % spines
        const C = cables[`${l}-${s}`] || {}
        const q = clamp(cableP * nC - j)
        const co = dflt(C.o) * Math.min(arr(leafO, l), arr(spineO, s))
        if (q <= 0.001 || co <= 0.001) return null
        const isDead = dead.includes(s)
        return <Link key={`c${j}`} a={lf[l]} b={sp[s]} t={t} reduced={reduced} p={q} ra={lhh + 2} rb={shh + 2} {...C} grey={isDead ? 1 : C.grey || 0} o={co} />
      })}
      {paths.map((pa, i) => {
        if (dflt(pa.o) <= 0.001 || dflt(pa.p) <= 0.001) return null
        const pts = partialPts([lf[pa.from], sp[pa.via], lf[pa.to]], clamp(dflt(pa.p)))
        return (
          <g key={`p${i}`} opacity={dflt(pa.o)}>
            <path d={dOf(pts)} fill="none" stroke={WARN} strokeWidth="9" opacity={0.4 * dflt(pa.hi, 1)} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={pa.style === 'dashed' ? '12 9' : undefined} />
          </g>
        )
      })}
      {sp.map(([x, y], i) => <Dev key={`s${i}`} type="switch" x={x} y={y} s={G.sS} t={t} reduced={reduced} o={arr(spineO, i)} hi={spineHi[i] || 0} dead={dead.includes(i) ? 1 : 0} />)}
      {lf.map(([x, y], i) => <Dev key={`l${i}`} type="switch" x={x} y={y} s={G.lS} t={t} reduced={reduced} o={arr(leafO, i)} hi={leafHi[i] || 0} />)}
      {flows.map((f, i) => {
        if (dflt(f.o) <= 0.001) return null
        const pts = [lf[f.from], sp[f.via], lf[f.to]]
        const n = f.n || 3
        return (
          <g key={`f${i}`} opacity={dflt(f.o)}>
            {Array.from({ length: n }, (_, k) => {
              const q = (((reduced ? 0.5 : t) * (f.speed || 0.45) + (f.phase || 0) + k / (n * 2.2)) % 1 + 1) % 1
              const [x, y] = pointAlong(pts, q)
              return <rect key={k} x={x - 7} y={y - 5} width="14" height="10" rx="3" fill={WARN} stroke="var(--text-primary)" strokeWidth="1.2" />
            })}
          </g>
        )
      })}
      {badge > 0.001 && [...sp.map((p, i) => [p, arr(spineO, i), shw, shh]), ...lf.map((p, i) => [p, arr(leafO, i), lhw, lhh])].map(([[x, y], oo, hw, hh], i) => <L3Badge key={`b${i}`} x={x + hw + (P ? 2 : 6)} y={y - hh - 4} o={badge * oo} s={P ? 0.8 : 0.9} />)}
      {children}
    </g>
  )
}

// ====================================================================================================================
// LoopTri + loopGeo + loopPoint, LeafLoop
// ====================================================================================================================
export function loopGeo(P) {
  return P ? {
    sw: { pts: [[110, 140], [430, 140], [270, 280]], s: 0.6, title: [270, 96], counter: [270, 184], stp2: [270, 326] },
    rt: { pts: [[90, 432], [450, 432], [270, 592]], s: 0.7, title: [270, 396], note: [[270, 478], [270, 502]] },
    divider: [24, 350, 516, 350], top: [270, 48],
  } : {
    sw: { pts: [[130, 150], [370, 150], [250, 330]], s: 0.8, title: [250, 84], stp: [250, 108], counter: [250, 430], stp2: [250, 470] },
    rt: { pts: [[590, 150], [830, 150], [710, 330]], s: 0.9, title: [710, 84], note: [[710, 430]] },
    divider: [480, 70, 480, 470],
  }
}
// the point at u (0..1) around a triangle, A → B → C → A (dir −1 goes the other way)
export function loopPoint(P, side, u, dir = 1) {
  const g = loopGeo(P)[side]
  const pts = [...g.pts, g.pts[0]]
  const q = (((dir > 0 ? u : 1 - u) % 1) + 1) % 1
  return pointAlong(pts, q)
}
// LoopTri props: o; sw / rt: { o, titleO, hi [i], links { ab, bc, ca: { o, red, blocked (neutral ✕ + "blocked", dim
// dashes), hi } } }; chips [{ side, u, dir, text, o, c, w }] (KIT Chip; at most 12 are drawn); counter { text, o, red };
// note { lines: [...], o } (the router side's note, desktop one line at (710, 430), phone two lines); stp { text, o }
// (desktop (250, 108), phone the top lane); stp2 { text, o } (desktop (250, 470), phone (270, 326)); divider 0..1.
const TRI_LINKS = { ab: [0, 1], bc: [1, 2], ca: [2, 0] }
export function LoopTri({ P, t = 0, reduced, o = 1, sw = {}, rt = {}, chips = [], counter, note, stp, stp2, divider = 1 }) {
  if (o <= 0.001) return null
  const G = loopGeo(P)
  const fs = P ? 19 : 20
  const side = (key, S, type, title) => {
    const g = G[key]
    const so = dflt(S.o)
    if (so <= 0.001) return null
    const L = S.links || {}
    const [hw] = halfOf(type, g.s)
    return (
      <g opacity={so}>
        {Object.entries(TRI_LINKS).map(([id, [a, b]]) => {
          const l = L[id] || {}
          const blocked = clamp(l.blocked || 0)
          const mid = lerpPt(g.pts[a], g.pts[b], 0.5)
          return (
            <g key={id}>
              <Link a={g.pts[a]} b={g.pts[b]} o={dflt(l.o)} red={l.red || 0} hi={l.hi || 0} dash={blocked * 0.85} ra={hw * 0.8} rb={hw * 0.8} />
              {blocked > 0.001 && <g opacity={blocked}><XBadge x={mid[0]} y={mid[1]} s={0.7} tone="neutral" /><Lt x={mid[0]} y={mid[1] + (P ? 36 : 40)} s={19} w={800}>blocked</Lt></g>}
            </g>
          )
        })}
        {g.pts.map(([x, y], i) => <Dev key={i} type={type} x={x} y={y} s={g.s} t={t} reduced={reduced} hi={(S.hi || [])[i] || 0} />)}
        {dflt(S.titleO, 1) > 0.001 && <Lt x={g.title[0]} y={g.title[1]} s={fs} w={800} o={dflt(S.titleO, 1)}>{typ(title, dflt(S.titleP))}</Lt>}
      </g>
    )
  }
  return (
    <g opacity={o} data-obj="loop triangles">
      {divider > 0.001 && <line x1={G.divider[0]} y1={G.divider[1]} x2={G.divider[2]} y2={G.divider[3]} stroke="var(--border)" strokeWidth="2" opacity={divider} />}
      {side('sw', sw, 'switch', 'switches (layer 2)')}
      {side('rt', rt, 'router', 'routers (layer 3)')}
      {chips.slice(0, 12).map((c, i) => {
        if (dflt(c.o) <= 0.001) return null
        const [x, y] = loopPoint(P, c.side || 'sw', c.u || 0, c.dir || 1)
        return <Chip key={i} x={x} y={y} o={dflt(c.o)} parts={[{ t: c.text || '', w: c.w || Math.max(46, String(c.text || '').length * 11 + 22), c: c.c || WARN }]} />
      })}
      {counter && dflt(counter.o) > 0.001 && <Lt x={G.sw.counter[0]} y={G.sw.counter[1]} s={fs} w={800} fill={counter.red ? FAULT_TEXT : 'var(--text-primary)'} o={dflt(counter.o)}>{typ(counter.text, dflt(counter.p))}</Lt>}
      {note && dflt(note.o) > 0.001 && (note.lines || []).map((ln, i) => G.rt.note[i] && <Lt key={`n${i}`} x={G.rt.note[i][0]} y={G.rt.note[i][1]} s={fs} w={800} o={dflt(note.o)}>{ln}</Lt>)}
      {stp && dflt(stp.o) > 0.001 && (P ? <Lt x={G.top[0]} y={G.top[1]} s={fs} w={800} o={dflt(stp.o)}>{typ(stp.text, dflt(stp.p))}</Lt> : <Lt x={G.sw.stp[0]} y={G.sw.stp[1]} s={fs} w={800} o={dflt(stp.o)}>{typ(stp.text, dflt(stp.p))}</Lt>)}
      {stp2 && dflt(stp2.o) > 0.001 && <Lt x={G.sw.stp2[0]} y={G.sw.stp2[1]} s={P ? 19 : 20} w={700} fill="var(--text-secondary)" o={dflt(stp2.o)}>{typ(stp2.text, dflt(stp2.p))}</Lt>}
    </g>
  )
}
// The two-leaf / four-spine picture (loops b3–b5)
export function leafLoopGeo(P) {
  return P ? {
    leaves: [[130, 500], [410, 500]], spines: [120, 220, 320, 420].map(x => [x, 240]), s: 0.5, srv: [[130, 590], [410, 590]],
    tags: [[270, 580], [270, 612], [270, 636]], vx: [270, 170], top: [270, 48],
  } : {
    leaves: [[240, 400], [720, 400]], spines: [240, 400, 560, 720].map(x => [x, 170]), s: 0.75, srv: [[240, 452], [720, 452]],
    tags: [[480, 470], [480, 492], [480, 500]], vx: [480, 96], top: [920, 48],
  }
}
// LeafLoop props: o; leafO, spineO; uplinks { 'l-s': { o, hi, blocked 0..1 (neutral ✕ ~40 units down the link from the
// spine), ok 0..1 (✓ at that spot), dash, flow, ring } }; trace { route: [['l', 0], ['s', 0], ['l', 1], ['s', 1], ['l',
// 0]], p, o } (amber dashed highlight); servers 0..1 (a server under each leaf)
export function LeafLoop({ P, t = 0, reduced, o = 1, leafO = 1, spineO = 1, uplinks = {}, trace, servers = 0, leafHi = [], spineHi = [] }) {
  if (o <= 0.001) return null
  const G = leafLoopGeo(P)
  const [, hh] = halfOf('switch', G.s)
  const badgeAt = (l, s, d = P ? 34 : 40) => {
    const A_ = G.spines[s], B_ = G.leaves[l]
    const len = Math.hypot(B_[0] - A_[0], B_[1] - A_[1])
    return lerpPt(A_, B_, (hh + d) / len)
  }
  return (
    <g opacity={o} data-obj="leaf loop">
      {G.leaves.flatMap((lp, l) => G.spines.map((sp, s) => {
        const U = uplinks[`${l}-${s}`] || {}
        const uo = dflt(U.o) * Math.min(leafO, spineO)
        if (uo <= 0.001) return null
        const bl = clamp(U.blocked || 0)
        return <Link key={`${l}-${s}`} a={lp} b={sp} t={t} reduced={reduced} o={uo} p={dflt(U.p)} hi={U.hi || 0} flow={U.flow || 0} dir={U.dir || 1} dash={Math.max(U.dash || 0, bl * 0.8)} ra={hh + 2} rb={hh + 2} />
      }))}
      {trace && dflt(trace.o) > 0.001 && (() => {
        const pts = trace.route.map(([k, i]) => (k === 'l' ? G.leaves[i] : G.spines[i]))
        return <path d={dOf(partialPts(pts, clamp(dflt(trace.p))))} fill="none" stroke={WARN} strokeWidth="6" strokeDasharray="12 8" strokeLinecap="round" strokeLinejoin="round" opacity={dflt(trace.o)} />
      })()}
      {G.spines.map(([x, y], i) => <Dev key={`s${i}`} type="switch" x={x} y={y} s={G.s} t={t} reduced={reduced} o={spineO} hi={spineHi[i] || 0} />)}
      {G.leaves.map(([x, y], i) => <Dev key={`l${i}`} type="switch" x={x} y={y} s={G.s} t={t} reduced={reduced} o={leafO} hi={leafHi[i] || 0} />)}
      {G.leaves.flatMap((_, l) => G.spines.map((__, s) => {
        const U = uplinks[`${l}-${s}`] || {}
        const [bx, by] = badgeAt(l, s)
        return (
          <g key={`bd${l}${s}`}>
            {(U.blocked || 0) > 0.001 && <XBadge x={bx} y={by} s={P ? 0.55 : 0.65} o={U.blocked * (1 - clamp(U.ok || 0))} tone="neutral" />}
            {(U.ok || 0) > 0.001 && <Check x={bx} y={by} s={P ? 0.55 : 0.65} o={U.ok} />}
          </g>
        )
      }))}
      {servers > 0.001 && G.srv.map(([x, y], i) => <Dev key={`v${i}`} type="server" x={x} y={y} s={P ? 0.5 : 0.6} t={t} reduced={reduced} o={servers} />)}
    </g>
  )
}

// ====================================================================================================================
// FlowView + flowGeo
// ====================================================================================================================
export function flowGeo(P, set = 'flows') {
  if (!P) {
    const servers = set === 'microseg'
      ? { backups: [160, 390], 'file server': [320, 390], web: [480, 390], database: [660, 390] }
      : { login: [160, 390], cache: [320, 390], web: [480, 390], app: [640, 390], database: [800, 390] }
    const labels = Object.fromEntries(Object.entries(servers).map(([k, [x]]) => [k, [[x, 445]]]))
    const fences = set === 'microseg' ? Object.fromEntries(Object.entries(servers).map(([k, [x]]) => [k, [x - 70, 336, x + 70, 462]])) : {}
    return {
      servers, labels, fences, sS: 0.75,
      compass: [880, 82, 26], letters: { N: [880, 50], E: [914, 88], S: [880, 126], W: [846, 88] },
      cloud: [480, 74, 0.8], cloudLabel: [544, 81, 'start'], users: [220, 84], usersLabel: [220, 128],
      firewall: [480, 176], fwLabel: [520, 183, 'start'], outline: [80, 236, 860, 512], tag: [96, 262, 'start'],
      nsX: 480, nsTop: 104,
    }
  }
  if (set === 'microseg') {
    return {
      servers: { 'file server': [100, 366], web: [270, 366], database: [440, 366], backups: [270, 550] },
      labels: { 'file server': [[100, 410, 'file'], [100, 434, 'server']], web: [[270, 422]], database: [[440, 422]], backups: [[270, 602]] },
      fences: { 'file server': [38, 318, 162, 446], web: [208, 318, 332, 446], database: [378, 318, 502, 446], backups: [208, 498, 332, 622] },
      sS: 0.6,
      compass: [470, 76, 22], letters: { N: [470, 46], E: [502, 82], S: [470, 118], W: [438, 82] },
      cloud: [270, 76, 0.6], cloudLabel: [222, 83, 'end'], users: [90, 84], usersLabel: [90, 126],
      firewall: [270, 176], fwLabel: [304, 183, 'start'], outline: [24, 230, 516, 650], tag: [36, 256, 'start'],
      nsX: 270, nsTop: 96,
    }
  }
  const servers = { web: [270, 360], app: [430, 360], login: [110, 530], cache: [270, 530], database: [430, 530] }
  return {
    servers, labels: Object.fromEntries(Object.entries(servers).map(([k, [x, y]]) => [k, [[x, y + 46]]])), fences: {}, sS: 0.6,
    compass: [470, 76, 22], letters: { N: [470, 46], E: [502, 82], S: [470, 118], W: [438, 82] },
    cloud: [270, 76, 0.6], cloudLabel: [222, 83, 'end'], users: [90, 84], usersLabel: [90, 126],
    firewall: [270, 176], fwLabel: [304, 183, 'start'], outline: [24, 230, 516, 650], tag: [36, 256, 'start'],
    nsX: 270, nsTop: 96,
  }
}
// FlowView props: set 'flows' | 'microseg'; o; compass { o, lit: { N, E, S, W } }; cloud { o, label ('internet'), lbl };
// users { o, lbl }; firewall { o, hi, label ('edge firewall'), lbl }; outline { o, tag ('data center'), tagO, tagP, glow,
// rect }; servers { name: { o, hi, red (a fault), label (text override), lbl } } (default o 1); fences { name: { o, hi,
// gate, ring } } (microseg; default o 0); ns { o, p, glow, dash } (the north-south double arrow, x 480 / 270, from the
// cloud through the firewall to the server under it); arcs [{ a, b, o, p, peak (y of the arc's top), dash, c, w, heads
// (1 | 2) }] between two server names; children drawn last.
export function FlowView({ P, t = 0, reduced, set = 'flows', o = 1, compass, cloud, users, firewall, outline, servers = {}, fences = {}, ns, arcs = [], children }) {
  if (o <= 0.001) return null
  const G = flowGeo(P, set)
  const fs = P ? 19 : 20
  const [hw, hh] = halfOf('server', G.sS)
  const arrowHead = (x, y, ang, c) => <path d={`M ${x} ${y} L ${x - 13 * Math.cos(ang) + 7 * Math.sin(ang)} ${y - 13 * Math.sin(ang) - 7 * Math.cos(ang)} L ${x - 13 * Math.cos(ang) - 7 * Math.sin(ang)} ${y - 13 * Math.sin(ang) + 7 * Math.cos(ang)} Z`} fill={c} />
  const nsTarget = G.servers.web
  return (
    <g opacity={o} data-obj="flow view">
      {outline && dflt(outline.o) > 0.001 && (() => {
        const r = outline.rect || G.outline
        return (
          <g opacity={dflt(outline.o)}>
            {(outline.glow || 0) > 0.001 && <rect x={r[0] - 4} y={r[1] - 4} width={r[2] - r[0] + 8} height={r[3] - r[1] + 8} rx="20" fill="none" stroke={WARN} strokeWidth="10" opacity={0.3 * outline.glow} />}
            <rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="16" fill="none" stroke="var(--text-secondary)" strokeWidth="2.4" strokeDasharray="9 7" />
            {dflt(outline.tagO) > 0.001 && <Lt x={(outline.tagAt || G.tag)[0]} y={(outline.tagAt || G.tag)[1]} s={fs} w={800} anchor="start" fill="var(--text-secondary)" o={dflt(outline.tagO)}>{typ(outline.tag ?? 'data center', dflt(outline.tagP))}</Lt>}
          </g>
        )
      })()}
      {compass && dflt(compass.o) > 0.001 && (() => {
        const [cx, cy, r] = G.compass
        const lit = compass.lit || {}
        return (
          <g opacity={dflt(compass.o)}>
            <circle cx={cx} cy={cy} r={r * 0.45} fill="none" stroke="var(--text-secondary)" strokeWidth="1.6" />
            <path d={`M ${cx} ${cy - r} L ${cx} ${cy + r} M ${cx - r} ${cy} L ${cx + r} ${cy}`} stroke="var(--text-secondary)" strokeWidth="2.2" strokeLinecap="round" />
            {Object.entries(G.letters).map(([L, [x, y]]) => dflt(lit[L], 0) > 0.001 && <Txt key={L} x={x} y={y + 7} s={19} w={800} o={dflt(lit[L], 0)}>{L}</Txt>)}
          </g>
        )
      })()}
      {cloud && dflt(cloud.o) > 0.001 && (
        <g opacity={dflt(cloud.o)}>
          <Device type="cloud" x={G.cloud[0]} y={G.cloud[1]} s={G.cloud[2]} />
          <Lt x={G.cloudLabel[0]} y={G.cloudLabel[1]} s={fs} w={800} anchor={G.cloudLabel[2]} o={dflt(cloud.lbl)}>{cloud.label ?? 'internet'}</Lt>
        </g>
      )}
      {users && dflt(users.o) > 0.001 && (
        <g opacity={dflt(users.o)}>
          <StoryGlyph kind="person2" x={G.users[0]} y={G.users[1]} s={P ? 1.1 : 1.3} c="var(--text-primary)" />
          <Lt x={G.usersLabel[0]} y={G.usersLabel[1]} s={fs} w={800} o={dflt(users.lbl)}>{users.label ?? 'users'}</Lt>
        </g>
      )}
      {ns && dflt(ns.o) > 0.001 && (() => {
        const x = G.nsX, y0 = G.nsTop, y1 = nsTarget[1] - hh - 8
        const yE = mix(y0, y1, clamp(dflt(ns.p)))
        const c = ns.c || 'var(--text-primary)'
        return (
          <g opacity={dflt(ns.o)}>
            {(ns.glow || 0) > 0.001 && <line x1={x} y1={y0} x2={x} y2={yE} stroke={WARN} strokeWidth="12" opacity={0.35 * ns.glow} strokeLinecap="round" />}
            <line x1={x} y1={y0 + 10} x2={x} y2={yE - 8} stroke={c} strokeWidth="3.2" strokeDasharray={ns.dash ? '9 7' : undefined} />
            {arrowHead(x, y0, -Math.PI / 2, c)}
            {dflt(ns.p) > 0.98 && arrowHead(x, yE, Math.PI / 2, c)}
          </g>
        )
      })()}
      {firewall && dflt(firewall.o) > 0.001 && (
        <g opacity={dflt(firewall.o)}>
          <Dev type="firewall" x={G.firewall[0]} y={G.firewall[1]} s={P ? 0.7 : 0.85} hi={firewall.hi || 0} />
          <Lt x={G.fwLabel[0]} y={G.fwLabel[1]} s={fs} w={800} anchor={G.fwLabel[2]} o={dflt(firewall.lbl)}>{typ(firewall.label ?? 'edge firewall', dflt(firewall.labelP))}</Lt>
        </g>
      )}
      {Object.entries(G.fences).map(([k, r]) => {
        const F = fences[k] || {}
        const fo = dflt(F.o, 0)
        if (fo <= 0.001) return null
        const cx = (r[0] + r[2]) / 2
        return (
          <g key={`f${k}`} opacity={fo}>
            {(F.hi || 0) > 0.001 && <rect x={r[0] - 4} y={r[1] - 4} width={r[2] - r[0] + 8} height={r[3] - r[1] + 8} rx="14" fill={WARN} opacity={0.22 * F.hi} />}
            <rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="12" fill="none" stroke={(F.ring || 0) > 0.5 ? 'var(--text-primary)' : 'var(--text-secondary)'} strokeWidth={(F.ring || 0) > 0.5 ? 3 : 2.2} strokeDasharray="8 6" />
            {dflt(F.gate, 0) > 0.001 && (
              <g opacity={F.gate} transform={`translate(${cx} ${r[1]})`}>
                <rect x="-14" y="-8" width="28" height="16" rx="3" fill="var(--background)" stroke="var(--text-primary)" strokeWidth="2.2" />
                <path d="M -6 -8 L -6 8 M 6 -8 L 6 8" stroke="var(--text-primary)" strokeWidth="2" />
              </g>
            )}
          </g>
        )
      })}
      {arcs.map((a, i) => {
        const A_ = G.servers[a.a], B_ = G.servers[a.b]
        if (!A_ || !B_ || dflt(a.o) <= 0.001 || dflt(a.p) <= 0.001) return null
        const sameRow = Math.abs(A_[1] - B_[1]) < 4
        let x0, y0, end, cx, cy
        if (sameRow) {
          // a hop over the row: from the top of a to the top of b, apex at `peak` (desktop default 18 above the tops)
          y0 = A_[1] - hh - 6
          x0 = A_[0]
          end = [B_[0], B_[1] - hh - 6]
          const peak = a.peak ?? y0 - (P ? 22 : 18)
          cx = (x0 + end[0]) / 2
          cy = 2 * peak - (y0 + end[1]) / 2
        } else {
          // between rows: edge to edge, bent sideways by `bend` units (0 = straight)
          const down = B_[1] > A_[1]
          x0 = A_[0]; y0 = A_[1] + (down ? hh + 6 : -hh - 6)
          end = [B_[0], B_[1] + (down ? -hh - 6 : hh + 6)]
          const len = Math.hypot(end[0] - x0, end[1] - y0) || 1
          const bend = a.bend ?? (Math.abs(end[0] - x0) < 4 ? 0 : 24)
          cx = (x0 + end[0]) / 2 - ((end[1] - y0) / len) * bend
          cy = (y0 + end[1]) / 2 + ((end[0] - x0) / len) * bend
        }
        const d = `M ${x0} ${y0} Q ${cx} ${cy} ${end[0]} ${end[1]}`
        const c = a.c || (a.red ? FAULT : 'var(--text-primary)')
        const p = clamp(dflt(a.p))
        // tangent at the end for the arrowhead
        const ang = Math.atan2(end[1] - cy, end[0] - cx)
        const ang0 = Math.atan2(y0 - cy, x0 - cx)
        return (
          <g key={`a${i}`} opacity={dflt(a.o)}>
            {(a.hi || 0) > 0.001 && <path d={d} fill="none" stroke={WARN} strokeWidth="10" opacity={0.3 * a.hi} pathLength="1" strokeDasharray={`${p} 1`} />}
            <path d={d} fill="none" stroke={c} strokeWidth={a.w || 2.8} strokeLinecap="round" pathLength="1" strokeDasharray={a.solid ? `${p} 1` : p >= 0.999 ? '0.025 0.02' : `${p} 1`} />
            {p >= 0.999 && arrowHead(end[0], end[1], ang, c)}
            {p >= 0.999 && (a.heads || 1) > 1 && arrowHead(x0, y0, ang0, c)}
          </g>
        )
      })}
      {Object.entries(G.servers).map(([k, [x, y]]) => {
        const S = servers[k] || {}
        const so = dflt(S.o)
        if (so <= 0.001) return null
        const red = clamp(S.red || 0)
        return (
          <g key={k} opacity={so}>
            <Dev type="server" x={x} y={y} s={G.sS} t={t} reduced={reduced} hi={Math.max(S.hi || 0, red)} glowColor={red > 0.5 ? FAULT : WARN} stroke={red > 0.5 ? FAULT : undefined} />
            {(G.labels[k] || []).map(([lx, ly, txt], j) => <Lt key={j} x={lx} y={ly} s={fs} fill={red > 0.5 ? FAULT_TEXT : 'var(--text-primary)'} o={dflt(S.lbl)}>{S.label ?? txt ?? k}</Lt>)}
          </g>
        )
      })}
      {children}
    </g>
  )
}

// ====================================================================================================================
// Ladder (final): the chapter in one breath
// ====================================================================================================================
export const LADDER = [['star-topo', 'star'], ['hub-spoke', 'hub and spoke'], ['p2p', 'point to point'], ['mesh', 'full mesh'], ['hybrid', 'hybrid'], ['tiers', 'three-tier'], ['collapsed', 'collapsed core'], ['spine-leaf', 'spine and leaf'], ['ns', 'north-south'], ['ew', 'east-west']]
export function ladderGeo(P) {
  return P
    ? { heading: [34, 418], hs: 21, rows: LADDER.map((_, n) => [n < 5 ? 40 : 290, 452 + 40 * (n % 5)]), gx: 14, tx: 38, ts: 19, gs: 0.75 }
    : { heading: [628, 140], hs: 20, rows: LADDER.map((_, n) => [628, 176 + 34 * n]), gx: 16, tx: 40, ts: 20, gs: 0.75 }
}
// heading { text ('The chapter in one breath'), o, p }; rows [{ o, lit (glow), p (typing) }]
export function Ladder({ P, o = 1, heading, rows = [] }) {
  if (o <= 0.001) return null
  const G = ladderGeo(P)
  return (
    <g opacity={o} data-obj="ladder">
      {heading && dflt(heading.o) > 0.001 && <Txt x={G.heading[0]} y={G.heading[1]} s={G.hs} w={800} anchor="start" o={dflt(heading.o)}>{typ(heading.text ?? 'The chapter in one breath', dflt(heading.p))}</Txt>}
      {LADDER.map(([g, text], n) => {
        const r = rows[n] || {}
        const ro = dflt(r.o, 0)
        if (ro <= 0.001) return null
        const [x, y] = G.rows[n]
        return (
          <g key={n} opacity={ro}>
            {(r.lit || 0) > 0.001 && <rect x={x - 6} y={y - 22} width={P ? 236 : 290} height="30" rx="8" fill={WARN} opacity={0.3 * r.lit} />}
            <g transform={`translate(${x + G.gx} ${y - 7}) scale(${G.gs})`}><Glyph kind={g} c="var(--text-primary)" /></g>
            <Txt x={x + G.tx} y={y} s={G.ts} w={800} anchor="start">{typ(text, dflt(r.p))}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// 1.6's chapter-wide card deck for the Whiteboard (np-1-5 `deck`): four cards, phone subs ≤ 19 characters.
export const WB_DECK_16 = [
  { id: 'outage', title: 'Saturday outage', sub: 'all desks went dark', fault: true },
  { id: 'contractor', title: 'New contractor', sub: 'starts next week', pSub: 'map by next week' },
  { id: 'merger', title: 'Merger', sub: ['North + South', '2 links or 3?'] },
  { id: 'riverside', title: 'Riverside', sub: 'why spine and leaf?' },
]

registerAnims({})
