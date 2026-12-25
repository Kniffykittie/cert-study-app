'use client'
// Chapter 1.8 (modern network environments) shared drawings, used by BOTH parts. Source of truth:
// docs/video-plans/network-plus-1-8.md (APPROVED v3), "Shared components (np-1-8.js) — reconciled" (+ the shared requests
// R1–R7 from Part 2, network-plus-1-8b.md). The scenes live in np-1-8a.js … np-1-8e.js and import these, so a callback is
// literally the same picture. Every drawing is presentational: it takes opacities / progress values (0..1) that the scene
// computes from its cues, and never reads cues itself (`t` is only a clock for blinking LEDs and moving dashes).
// - clinicGeo + ClinicWan: Brightwater's three clinics, as three stacked rooms (`rooms`: the laptop hunt) or as ONE fixed
//   WAN map (`wan`: MPLS / p2p / broadband / 5G links, SD-WAN edges, towers, the internet cloud, PoP slots, tunnels, paths)
// - Laptop: the one new device drawing (the infected laptop, Dr. Patel's laptop, the road laptop)
// - FeatureTracker: "the exam lists N features" (desktop: one line in the top lane's right half; phone: dots / a row / a
//   stack; a full card where the narration lists the items; Part 2's numbered `line` and `header` forms)
// - WrapBar (on np-1-4 PacketBar's look): a packet as header blocks + payload that wrap, unwrap, peel, travel, encrypt
// - HexTiles: an IPv6 address (or part of one) as group tiles, plus the two-digit byte tiles of EUI-64
// Colours: red only for a fault the narration names (the infected laptop's dot, a loss pill set to `fault`); amber =
// this changes / a trap / a look-alike (the hairpin path, amber tiles, `fresh` blocks); neutral ✕ = blocked by design
// (the quarantined port); ✓ = --success. Never a layer colour. Never scale text: shapes scale, labels stay ≥ 20 desktop /
// ≥ 19 phone units; map labels carry a background halo (np-1-6 Lt) so a line passing behind never cuts a word.
import { KIT } from '@/components/guide/LessonAnims'
import { Glyph, Appl, Pkt } from '@/components/guide/lessonAnims/np-1-2'
import { Tube, LockBadge } from '@/components/guide/lessonAnims/np-1-3'
import { Dev, Lt, Hull, SiteBox, StoryGlyph, siteHalf, halfOf, pointAlong, partialPts } from '@/components/guide/lessonAnims/np-1-6'

const { Txt, Pill, XBadge, tint, clamp, mix } = KIT

export const tw = (text, s, k = 0.56) => String(text ?? '').length * s * k
export const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const dflt = (v, d = 1) => (v == null ? d : v)
const easeK = x => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)
export const NET = tint('var(--text-primary)', 18)
export const WARN = 'var(--warning)'
const FAULT = 'var(--error)', OK = 'var(--success)', SEC = 'var(--text-secondary)', PRI = 'var(--text-primary)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const MONO_K = 0.6 // mono glyph width / font size
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
const valOf = (v, k) => (v == null ? undefined : typeof v === 'number' ? v : v[k])

// ✓ in --success (a disc with a check)
export function OkDot({ x, y, r = 9, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)}>
      <circle cx={x} cy={y} r={r} fill={OK} stroke="var(--background)" strokeWidth="1.5" />
      <path d={`M ${x - r * 0.45} ${y} L ${x - r * 0.1} ${y + r * 0.38} L ${x + r * 0.5} ${y - r * 0.38}`} fill="none" stroke="var(--background)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

// ====================================================================================================================
// Laptop
// ====================================================================================================================
// Laptop({ x, y, s = 1, o, infected = 0, hi = 0 }) — a small laptop: screen 44 × 28 + base trapezoid 56 × 6 at s 1,
// centred on (x, y) (screen y − 17 … + 11, base + 11 … + 17), --text-secondary outline. infected 0..1 = a red dot at the
// screen's top-right (a fault); hi = a soft amber glow.
export const laptopHalf = (s = 1) => [28 * s, 17 * s]
export function Laptop({ x, y, s = 1, o = 1, infected = 0, hi = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="laptop">
      {hi > 0.001 && <rect x={x - 34 * s} y={y - 23 * s} width={68 * s} height={46 * s} rx={10 * s} fill={WARN} opacity={0.3 * clamp(hi)} />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x="-22" y="-17" width="44" height="28" rx="3" fill="var(--surface)" stroke={SEC} strokeWidth="2.6" />
        <rect x="-17" y="-12" width="34" height="18" rx="1.5" fill="var(--accent-blue)" fillOpacity="0.2" />
        <path d="M -24 11 L 24 11 L 28 17 L -28 17 Z" fill="var(--surface)" stroke={SEC} strokeWidth="2.4" strokeLinejoin="round" />
      </g>
      {infected > 0.001 && <circle cx={x + 18 * s} cy={y - 14 * s} r={Math.max(5, 6 * s)} fill={FAULT} stroke="var(--background)" strokeWidth="2" opacity={clamp(infected)} />}
    </g>
  )
}

// ====================================================================================================================
// clinicGeo
// ====================================================================================================================
// clinicGeo(P, layout) — every fixed position of the two ClinicWan layouts (v2 decision 10: ONE map; nothing moves
// between scenes except old-wan → sd-wan's cloud slide).
// rooms → { layout, rooms: { HQ: [x0, y0, x1, y1], … }, label: { HQ: [x, y] }, sw: { HQ1 … South2: [x, y] },
//   pcs: { HQ1: [[x, y] ×3] }, ports: { HQ1: [x, y] } (the switch's lower-right socket), laptopAt: { HQ1: [x, y] } (where a
//   Laptop docks, right of the switch, on a short cable from the port), swS, pcS, laptopS }
// wan → { layout, sites: { HQ, North, South, X }: [x, y], nameAt: { HQ, North, South, X }: [x, y, anchor], edges, towers,
//   cloud (the slot), cloudApart (old-wan's position), pops: { N, H, S }, fw, fwLink, app, X, edgeS, towerS, cloudS, popS,
//   hqCorner (where HQ's own internet line leaves the house, under its name), link(a, b) }
// link(a, b) → { a, b, mid, angle }: the two SiteBox edge points facing each other along a p2p link and its midpoint.
export function clinicGeo(P, layout = 'wan') {
  if (layout === 'rooms') {
    const tops = P ? { HQ: 76, North: 208, South: 340 } : { HQ: 76, North: 214, South: 352 }
    const [x0, x1] = P ? [24, 516] : [40, 420]
    const swX = P ? [210, 400] : [190, 330]
    const swS = 0.62, pcS = 0.45, laptopS = 0.6
    const rooms = {}, label = {}, sw = {}, pcs = {}, ports = {}, laptopAt = {}
    for (const id of ['HQ', 'North', 'South']) {
      const t0 = tops[id]
      rooms[id] = [x0, t0, x1, t0 + 120]
      label[id] = [P ? 40 : 56, t0 + 26]
      swX.forEach((x, k) => {
        const name = `${id}${k + 1}`
        sw[name] = [x, t0 + 44]
        pcs[name] = [-42, 0, 42].map(dx => [x + dx, t0 + 96])
        ports[name] = [x + 36 * swS, t0 + 44 + 8 * swS]
        laptopAt[name] = [x + (P ? 78 : 72), t0 + 46]
      })
    }
    return { layout, rooms, label, sw, pcs, ports, laptopAt, swS, pcS, laptopS }
  }
  const G = P
    ? {
      sites: { HQ: [270, 120], North: [100, 440], South: [440, 440], X: [270, 590] },
      nameAt: { HQ: [234, 128, 'end'], North: [120, 484, 'end'], South: [420, 484, 'start'], X: [300, 596, 'start'] },
      edges: { HQ: [270, 180], North: [150, 396], South: [390, 396] },
      towers: { HQ: [340, 196], North: [84, 350], South: [456, 350] },
      cloud: [270, 290], cloudApart: [450, 220],
      pops: { N: [70, 250], H: [120, 110], S: [470, 250] },
      fw: [340, 86], fwLink: [360, 170], app: [270, 246], X: [270, 590],
      edgeS: 0.7, towerS: 0.8, cloudS: 0.9, popS: 0.6, hqCorner: [294, 141],
    }
    : {
      sites: { HQ: [480, 130], North: [200, 420], South: [760, 420], X: [480, 470] },
      nameAt: { HQ: [516, 138, 'start'], North: [200, 466, 'middle'], South: [760, 466, 'middle'], X: [520, 478, 'start'] },
      edges: { HQ: [480, 192], North: [262, 380], South: [698, 380] },
      towers: { HQ: [548, 214], North: [230, 330], South: [730, 330] },
      cloud: [480, 300], cloudApart: [820, 140],
      pops: { N: [140, 270], H: [300, 96], S: [820, 270] },
      fw: [548, 96], fwLink: [620, 146], app: [480, 250], X: [480, 470],
      edgeS: 0.8, towerS: 0.9, cloudS: 1.1, popS: 0.6, hqCorner: [509, 150],
    }
  const link = (a, b) => {
    const A = G.sites[a], B = G.sites[b]
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0])
    const edgePt = (C, id, dir) => {
      const [hw, hh] = siteHalf(P, id === 'HQ')
      const dx = Math.cos(ang) * dir, dy = Math.sin(ang) * dir
      const k = Math.min(hw / Math.max(1e-6, Math.abs(dx)), hh / Math.max(1e-6, Math.abs(dy)))
      return [C[0] + dx * (k + 4), C[1] + dy * (k + 4)]
    }
    const pa = edgePt(A, a, 1), pb = edgePt(B, b, -1)
    return { a: pa, b: pb, mid: [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2], angle: ang }
  }
  return { layout, ...G, link }
}

// a point on the cloud's rim (its drawn shape ≈ an ellipse 116 × 60 at s 1, centred 8 above the anchor) towards p
function cloudRim(c, s, p, pad = 2) {
  const cx = c[0], cy = c[1] - 8 * s, rx = 58 * s + pad, ry = 30 * s + pad
  const dx = p[0] - cx, dy = p[1] - cy
  const k = 1 / Math.sqrt((dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) || 1)
  return [cx + dx * k, cy + dy * k]
}
// a point on an Appl box's rim (w × h at s) towards p
function boxRim(c, w, h, p, pad = 2) {
  const dx = p[0] - c[0], dy = p[1] - c[1]
  const k = Math.min((w / 2 + pad) / Math.max(1e-6, Math.abs(dx)), (h / 2 + pad) / Math.max(1e-6, Math.abs(dy)))
  return [c[0] + dx * k, c[1] + dy * k]
}

// ====================================================================================================================
// ClinicWan
// ====================================================================================================================
// ClinicWan({ P, t, reduced, layout = 'wan', sites, links, edges = 0, towers = 0, cloud = 1, cloudAt, cloudMove = 0,
// cloudHi = 0, pops, rooms, switches, laptop, tunnels = [], paths = [], o = 1, children }).
// `wan` layout:
// - sites { HQ | North | South | X: { o, hi, dead, name, nameAt, nameO, sub, subO, warn } } (np-1-6 SiteBox; HQ, North and
//   South default o 1, X default 0; X = the "fourth clinic" slot, a dashed ghost house while o ≤ 0.5, a solid SiteBox
//   cross-fading in above it). HQ's name sits BESIDE its house (desktop [516, 138, 'start'], phone [234, 128, 'end']).
// - links { 'HQ-North' | 'HQ-South' | 'North-South': { kind: 'mpls' | 'p2p', o, p, hi, label, labelO, labelT = 0.5,
//   labelAt: { d: [x, y, anchor], p: [x, y, anchor] } }, 'North-net' | 'HQ-net' | 'South-net': { kind: 'bb' | '5g', o, p,
//   hi, pulse, label, labelO, loss, lossO, lossTone = 'fault' | 'warn' | 'neutral' } } — drawn only when given.
//   mpls = a 5-unit solid line with "MPLS" (19 / 700) at labelT along it from the FIRST site of its id; p2p = a 3-unit
//   line between the two SiteBoxes' rims (clinicGeo().link), its label at the middle or labelAt; bb = edge → cloud
//   solid, labelled "broadband" on desktop at its middle (label: '' hides it; phones draw no label); 5g = edge → tower →
//   cloud dashed. A bb / 5g line starts at the site's edge box when that edge is on (edges > 0.5), else at the house
//   (HQ's at its lower-right corner, under its name). loss = a text pill ("loss 4%") on the line, red for a fault.
// - edges / towers: 0..1 for all three, or { HQ: o | { o, hi }, … }. Edges = np-1-2 Appl `fork` (desktop s 0.8, phone 0.7).
// - cloud 0..1 = the internet cloud (np-1-6 Dev `cloud`); cloudAt [x, y] + cloudMove 0..1 = old-wan's "apart" position
//   and sd-wan b0's slide to the slot; every line to the cloud follows its live position. cloudHi = a glow.
// - pops { N | H | S: { o, hi, rule } }: PoP clouds with "PoP" inside; rule 0..1 = a small shield inside (StoryGlyph).
//   Nothing else goes inside a PoP: services cards sit beside it (scene-level).
// - tunnels [{ from, to, p, o, enc = true, route = 'cloud' | 'link', w, hi }]: np-1-3 Tube. from / to: 'HQ' | 'North' |
//   'South' (their edge boxes; with route 'link', the houses' rims along the p2p link), 'PoP-N' | 'PoP-H' | 'PoP-S',
//   'cloud', or [x, y]. route 'cloud' = a gentle curve from A to B that touches the cloud's rim at the point facing the
//   A–B midpoint (drawn over the cloud; the three edge-to-edge tubes ring it); 'direct' = a straight tube; enc adds a
//   LockBadge at the middle (on the rim for 'cloud'). Width w (default desktop 16 / phone 14).
// - paths [{ via: [ids] | pts: [[x, y]…], p, tone: 'neutral' | 'warn' | 'ok' | 'fault', label, dash, trace, o, pktO }]:
//   a Pkt (np-1-2) runs along the points (p 0..1, hidden at 0, parked at 1); the trace (the path drawn as a line) shows
//   with `trace` (0..1; default 1 when a tone is set, else 0): warn = the amber hairpin. Named points: HQ, North, South
//   (their edge boxes when edges are on, else the houses), 'site:HQ' (always the house), 'edge:HQ', 'tower:HQ', cloud,
//   PoP-N, PoP-H, PoP-S, fw, fwLink, app, X, hqOut (HQ's lower-right corner, where its own internet line leaves the house
//   UNDER its name: route a packet North → HQ → hqOut → fwLink → cloud so it never crosses "HQ"). label: the packet's
//   text (default none).
// `rooms` layout (open, quarantine, final b0):
// - rooms { HQ: { o, hi, label (text), lbl (label opacity), pulse } }; switches { HQ1: { o, hi, scan (magnifier over it
//   0..1), port: { o, tone: 'fault' | 'neutral' | 'warn', x (neutral ✕) } } }; pcs 0..1 (the small PCs, default 1);
//   laptop { at: switchId, toAt, move 0..1, o, infected 0..1, quarantined 0..1, hi, cable 0..1 (default 1) }.
// children are drawn last, on top.
export function ClinicWan(props) {
  const { o = 1, layout = 'wan' } = props
  if (o <= 0.001) return null
  return layout === 'rooms' ? <ClinicRooms {...props} /> : <ClinicMap {...props} />
}

function ClinicRooms({ P, t = 0, reduced, rooms = {}, switches = {}, laptop, pcs = 1, o = 1, children }) {
  const G = clinicGeo(P, 'rooms')
  const fs = P ? 19 : 20
  const els = []
  for (const id of ['HQ', 'North', 'South']) {
    const R = rooms[id] || {}
    const ro = dflt(R.o)
    if (ro <= 0.001) continue
    const [x0, y0, x1, y1] = G.rooms[id]
    const lp = clamp(dflt(R.pulse, 0))
    els.push(
      <g key={`room${id}`} opacity={ro} data-obj={`room ${id}`}>
        <Hull rect={[x0, y0, x1, y1]} r={14} w={2} c={SEC} dash="none" glow={dflt(R.hi, 0)} />
        {lp > 0.001 && <rect x={G.label[id][0] - 8} y={G.label[id][1] - fs} width={tw(R.label ?? id, fs, 0.6) + 16} height={fs + 9} rx="8" fill={WARN} opacity={0.35 * lp} />}
        <Lt x={G.label[id][0]} y={G.label[id][1]} s={fs} w={800} anchor="start" o={dflt(R.lbl)}>{R.label ?? id}</Lt>
        {[1, 2].map(k => {
          const name = `${id}${k}`
          const S = switches[name] || {}
          const so = dflt(S.o)
          if (so <= 0.001) return null
          const [sx, sy] = G.sw[name]
          const [px, py] = G.ports[name]
          const port = S.port
          const po = port ? dflt(port.o) : 0
          const pc = port?.tone === 'fault' ? FAULT : port?.tone === 'neutral' ? PRI : WARN
          return (
            <g key={name} opacity={so}>
              {pcs > 0.001 && G.pcs[name].map(([qx, qy], j) => (
                <g key={j} opacity={pcs}>
                  <line x1={sx + (j - 1) * 14} y1={sy + 12} x2={qx} y2={qy - 12} stroke="var(--border)" strokeWidth="1.6" />
                  <Dev type="pc" x={qx} y={qy} s={G.pcS} t={t} reduced={reduced} />
                </g>
              ))}
              <Dev type="switch" x={sx} y={sy} s={G.swS} t={t} reduced={reduced} hi={dflt(S.hi, 0)} />
              {po > 0.001 && (
                <g opacity={po}>
                  <rect x={px - 7} y={py - 6} width="14" height="11" rx="2.5" fill={tint(pc, 25)} stroke={pc} strokeWidth="2.4" />
                </g>
              )}
              {S.scan > 0.001 && <StoryGlyph kind="magnifier" x={sx + 2} y={sy - 30} s={P ? 1.1 : 1.15} o={clamp(S.scan)} />}
            </g>
          )
        })}
      </g>,
    )
  }
  // per-port neutral ✕ (a port shut by design), drawn over everything in the room
  for (const [name, S] of Object.entries(switches)) {
    const xo = S.port ? dflt(S.port.x, 0) : 0
    if (xo <= 0.001 || !G.ports[name]) continue
    const [px, py] = G.ports[name]
    const [lx, ly] = G.laptopAt[name]
    els.push(<XBadge key={`px${name}`} x={(px + lx - 28 * G.laptopS) / 2} y={py - 16} s={0.5} o={xo} tone="neutral" />)
  }
  if (laptop && dflt(laptop.o) > 0.001 && G.laptopAt[laptop.at]) {
    const a = G.laptopAt[laptop.at], b = G.laptopAt[laptop.toAt || laptop.at]
    const m = easeK(clamp(dflt(laptop.move, 0)))
    const moving = m > 0.001 && m < 0.999
    const x = mix(a[0], b[0], m), y = mix(a[1], b[1], m) - (moving ? 40 * Math.sin(Math.PI * m) : 0)
    const dock = m >= 0.999 ? (laptop.toAt || laptop.at) : laptop.at
    const cableO = moving ? 0 : dflt(laptop.cable)
    const [px, py] = G.ports[dock]
    const q = clamp(dflt(laptop.quarantined, 0))
    els.push(
      <g key="laptop" opacity={dflt(laptop.o)}>
        {cableO > 0.001 && <line x1={px + 7} y1={py} x2={x - 26 * G.laptopS} y2={y + 6} stroke={SEC} strokeWidth="2.2" opacity={cableO} />}
        <Laptop x={x} y={y} s={G.laptopS} infected={dflt(laptop.infected, 0)} hi={dflt(laptop.hi, 0)} />
        {q > 0.001 && !moving && <XBadge x={(px + x - 28 * G.laptopS) / 2} y={py - 16} s={0.5} o={q} tone="neutral" />}
      </g>,
    )
  }
  return <g opacity={o} data-obj="clinic rooms">{els}{children}</g>
}

const SITE_IDS = ['HQ', 'North', 'South']
function ClinicMap({ P, t = 0, reduced, sites = {}, links = {}, edges = 0, towers = 0, cloud = 1, cloudAt, cloudMove = 0, cloudHi = 0, pops = {}, tunnels = [], paths = [], o = 1, children }) {
  const G = clinicGeo(P, 'wan')
  const fs = P ? 19 : 20
  const cloudPos = cloudAt ? [mix(cloudAt[0], G.cloud[0], easeK(clamp(cloudMove))), mix(cloudAt[1], G.cloud[1], easeK(clamp(cloudMove)))] : G.cloud
  const eOf = id => { const v = typeof edges === 'number' ? edges : edges[id]; return { o: dflt(valOf(v, 'o'), 0), hi: typeof v === 'object' && v ? dflt(v.hi, 0) : 0 } }
  const tOf = id => { const v = typeof towers === 'number' ? towers : towers[id]; return { o: dflt(valOf(v, 'o'), 0), hi: typeof v === 'object' && v ? dflt(v.hi, 0) : 0 } }
  const ew = 76 * G.edgeS, eh = 52 * G.edgeS
  const siteO = id => dflt(sites[id]?.o, id === 'X' ? 0 : 1)
  // where a site's lines start: its edge when the edge is on, else its house (HQ: the lower-right corner)
  const startOf = (id, toward) => {
    if (eOf(id).o > 0.5) return boxRim(G.edges[id], ew, eh, toward)
    if (id === 'HQ') return G.hqCorner
    const [hw, hh] = siteHalf(P, false)
    return boxRim(G.sites[id], hw * 2, hh * 2, toward, 4)
  }
  const named = id => {
    if (Array.isArray(id)) return id
    if (SITE_IDS.includes(id)) return eOf(id).o > 0.5 ? G.edges[id] : G.sites[id]
    if (id.startsWith('site:')) return G.sites[id.slice(5)]
    if (id.startsWith('edge:')) return G.edges[id.slice(5)]
    if (id.startsWith('tower:')) return G.towers[id.slice(6)]
    if (id === 'cloud') return cloudPos
    if (id === 'hqOut') return G.hqCorner
    if (id.startsWith('PoP-')) return G.pops[id.slice(4)]
    return G[id] || null
  }
  const els = []
  const ovl = [] // link labels and loss pills: drawn over the tubes, sites and edges
  // ---- links
  for (const [id, L] of Object.entries(links)) {
    if (!L) continue
    const lo = dflt(L.o), lp = dflt(L.p)
    if (lo <= 0.001 || lp <= 0.001) continue
    const kind = L.kind || (id.endsWith('-net') ? 'bb' : 'p2p')
    if (kind === 'mpls' || kind === 'p2p') {
      const [a, b] = id.split('-')
      const geo = G.link(a, b)
      const pts = [geo.a, geo.b]
      const shown = partialPts(pts, lp)
      const sw = kind === 'mpls' ? 5 : 3
      const lab = L.label ?? (kind === 'mpls' ? 'MPLS' : null)
      const at = L.labelAt ? (P ? L.labelAt.p : L.labelAt.d) : null
      const lpt = at || [...pointAlong(pts, dflt(L.labelT, 0.5)), 'middle']
      els.push(
        <g key={`ln${id}`} opacity={lo} data-obj={`link ${id}`}>
          {dflt(L.hi, 0) > 0.001 && <path d={dOf(shown)} stroke={WARN} strokeWidth={sw + 10} opacity={0.35 * L.hi} fill="none" strokeLinecap="round" />}
          <path d={dOf(shown)} stroke={SEC} strokeWidth={sw} fill="none" strokeLinecap="round" />
        </g>,
      )
      if (lab && lp >= 0.999) ovl.push(<g key={`lb${id}`} opacity={lo}><Lt x={lpt[0]} y={lpt[1] + (at ? 0 : 7)} s={19} w={700} anchor={lpt[2] || 'middle'} o={dflt(L.labelO)}>{lab}</Lt></g>)
      continue
    }
    // bb / 5g from a site to the cloud
    const site = id.replace('-net', '')
    const target = cloudRim(cloudPos, G.cloudS, G.sites[site])
    const from = startOf(site, kind === '5g' ? G.towers[site] : cloudPos)
    const pts = kind === '5g' ? [from, [G.towers[site][0], G.towers[site][1] + 6], cloudRim(cloudPos, G.cloudS, G.towers[site])] : [from, target]
    const shown = partialPts(pts, lp)
    const pulse = clamp(dflt(L.pulse, 0))
    // the label sits on the line's upper side, the loss pill on its lower side, so the two never meet
    const seg0 = pts[pts.length - 2], seg1 = pts[pts.length - 1]
    const sl = Math.hypot(seg1[0] - seg0[0], seg1[1] - seg0[1]) || 1
    let nx = -(seg1[1] - seg0[1]) / sl, ny = (seg1[0] - seg0[0]) / sl
    if (ny > 0) { nx = -nx; ny = -ny }
    const mid0 = pointAlong(pts, 0.5)
    const mid = [mid0[0] + nx * 18, mid0[1] + ny * 18 + 7]
    const lab = L.label ?? (kind === 'bb' ? 'broadband' : null)
    const lossO = L.loss ? dflt(L.lossO) : 0
    const lossC = L.lossTone === 'warn' ? WARN : L.lossTone === 'neutral' ? PRI : FAULT
    const lossT = L.lossTone === 'warn' || L.lossTone === 'neutral' ? PRI : 'var(--error-text)'
    const lossAt0 = pointAlong(pts, kind === '5g' ? 0.75 : 0.5)
    const lossAt = [lossAt0[0] - nx * 26, lossAt0[1] - ny * 26]
    els.push(
      <g key={`ln${id}`} opacity={lo} data-obj={`link ${id}`}>
        {(dflt(L.hi, 0) > 0.001 || pulse > 0.001) && <path d={dOf(shown)} stroke={WARN} strokeWidth="12" opacity={0.35 * Math.max(dflt(L.hi, 0), pulse)} fill="none" strokeLinecap="round" />}
        <path d={dOf(shown)} stroke={SEC} strokeWidth={kind === '5g' ? 2.6 : 3} strokeDasharray={kind === '5g' ? '8 7' : undefined} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>,
    )
    ovl.push(
      <g key={`lb${id}`} opacity={lo}>
        {!P && lab && lp >= 0.999 && (Math.abs(ny) < 0.5
          ? <Lt x={mid0[0] + (nx < 0 ? -12 : 12)} y={mid0[1] + 7} s={19} w={700} anchor={nx < 0 ? 'end' : 'start'} fill={SEC} o={dflt(L.labelO)}>{lab}</Lt>
          : <Lt x={mid[0]} y={mid[1]} s={19} w={700} fill={SEC} o={dflt(L.labelO)}>{lab}</Lt>)}
        {lossO > 0.001 && (
          <g opacity={lossO}>
            <rect x={lossAt[0] - tw(L.loss, 19, 0.58) / 2 - 10} y={lossAt[1] - 15} width={tw(L.loss, 19, 0.58) + 20} height="28" rx="14" fill="var(--background)" stroke={lossC} strokeWidth="2.4" />
            <Txt x={lossAt[0]} y={lossAt[1] + 6} s={19} w={800} fill={lossT}>{L.loss}</Txt>
          </g>
        )}
      </g>,
    )
  }
  const nLinks = els.length
  // ---- cloud
  if (cloud > 0.001) {
    els.push(<g key="cloud" opacity={cloud} data-obj="internet cloud">{cloudHi > 0.001 && <ellipse cx={cloudPos[0]} cy={cloudPos[1] - 8 * G.cloudS} rx={66 * G.cloudS} ry={38 * G.cloudS} fill={WARN} opacity={0.3 * cloudHi} />}<Dev type="cloud" x={cloudPos[0]} y={cloudPos[1]} s={G.cloudS} /></g>)
  }
  // ---- tunnels
  const tw0 = P ? 14 : 16
  tunnels.forEach((T, j) => {
    const to0 = dflt(T.o), tp = dflt(T.p)
    if (to0 <= 0.001 || tp <= 0.001) return
    let pts
    if (T.route === 'link' && typeof T.from === 'string' && typeof T.to === 'string' && SITE_IDS.includes(T.from) && SITE_IDS.includes(T.to)) {
      const geo = G.link(T.from, T.to)
      pts = [geo.a, geo.b]
    } else {
      const A = named(T.from), B = named(T.to)
      if (!A || !B) return
      const a0 = SITE_IDS.includes(T.from) && eOf(T.from).o > 0.5 ? boxRim(A, ew, eh, cloudPos) : A
      const b0 = SITE_IDS.includes(T.to) && eOf(T.to).o > 0.5 ? boxRim(B, ew, eh, cloudPos) : B
      if (T.route === 'link' || T.route === 'direct') pts = [a0, b0]
      else {
        // route 'cloud': a gentle curve from A to B that touches the cloud's rim at the point facing the A–B midpoint
        const M = [(a0[0] + b0[0]) / 2, (a0[1] + b0[1]) / 2]
        const R = cloudRim(cloudPos, G.cloudS, M, (T.w || tw0) / 2 + 6)
        const C = [2 * R[0] - M[0], 2 * R[1] - M[1]]
        pts = Array.from({ length: 17 }, (_, k) => { const u = k / 16; return [(1 - u) ** 2 * a0[0] + 2 * u * (1 - u) * C[0] + u * u * b0[0], (1 - u) ** 2 * a0[1] + 2 * u * (1 - u) * C[1] + u * u * b0[1]] })
      }
    }
    const mid = pointAlong(pts, 0.5)
    els.push(
      <g key={`tu${j}`} opacity={to0}>
        <Tube pts={pts} p={tp} w={T.w || tw0} glow={dflt(T.hi, 0)} />
        {dflt(T.enc, true) && tp >= 0.999 && <LockBadge x={mid[0]} y={mid[1]} s={P ? 0.8 : 0.85} />}
      </g>,
    )
  })
  // ---- PoPs
  for (const k of ['N', 'H', 'S']) {
    const Q = pops[k]
    if (!Q || dflt(Q.o) <= 0.001) continue
    const [x, y] = G.pops[k]
    const r = clamp(dflt(Q.rule, 0))
    els.push(
      <g key={`pop${k}`} opacity={dflt(Q.o)} data-obj={`PoP-${k}`}>
        {dflt(Q.hi, 0) > 0.001 && <ellipse cx={x} cy={y - 5} rx="46" ry="28" fill={WARN} opacity={0.3 * Q.hi} />}
        <Dev type="cloud" x={x} y={y} s={G.popS} />
        <Txt x={x - 9 * r} y={y + 1} s={19} w={800}>PoP</Txt>
        {r > 0.001 && <StoryGlyph kind="shield" x={x + 21} y={y - 4} s={0.62} o={r} />}
      </g>,
    )
  }
  // ---- sites
  for (const id of ['HQ', 'North', 'South', 'X']) {
    const S = sites[id] || {}
    const so = siteO(id)
    if (so <= 0.001) continue
    const [x, y] = G.sites[id]
    const name = S.name ?? (id === 'X' ? '' : id)
    const nameAt = S.nameAt || G.nameAt[id]
    if (id === 'X') {
      const ghost = so <= 0.5 ? so * 2 : 1 - (so - 0.5) * 2
      const solid = clamp((so - 0.5) * 2)
      const [hw, hh] = siteHalf(P, false)
      els.push(
        <g key="siteX">
          {ghost > 0.001 && <path opacity={ghost} d={`M ${x - hw} ${y + hh} L ${x - hw} ${y - hh + hh * 0.56} L ${x} ${y - hh} L ${x + hw} ${y - hh + hh * 0.56} L ${x + hw} ${y + hh} Z`} fill="none" stroke={SEC} strokeWidth="2.4" strokeDasharray="6 5" strokeLinejoin="round" />}
          {ghost > 0.001 && name && <Lt x={nameAt[0]} y={nameAt[1]} s={fs} w={700} anchor={nameAt[2]} fill={SEC} o={ghost * dflt(S.nameO)}>{name}</Lt>}
          {solid > 0.001 && <SiteBox P={P} x={x} y={y} name={name} nameAt={nameAt} nameO={dflt(S.nameO)} sub={S.sub} subO={dflt(S.subO)} o={solid} hi={dflt(S.hi, 0)} dead={dflt(S.dead, 0)} warn={S.warn} />}
        </g>,
      )
      continue
    }
    els.push(<SiteBox key={`site${id}`} P={P} x={x} y={y} hq={id === 'HQ'} name={name} nameAt={nameAt} nameO={dflt(S.nameO)} sub={S.sub} subO={dflt(S.subO)} warn={S.warn} o={so} hi={dflt(S.hi, 0)} dead={dflt(S.dead, 0)} />)
  }
  // ---- edges, towers
  for (const id of SITE_IDS) {
    const T = tOf(id)
    if (T.o > 0.001) {
      const [x, y] = G.towers[id]
      els.push(<g key={`tw${id}`} opacity={T.o} data-obj={`tower ${id}`}>{T.hi > 0.001 && <circle cx={x} cy={y} r="24" fill={WARN} opacity={0.3 * T.hi} />}<g transform={`translate(${x} ${y}) scale(${G.towerS})`}><Glyph kind="tower" c={SEC} /></g></g>)
    }
    const E = eOf(id)
    if (E.o > 0.001) {
      const [x, y] = G.edges[id]
      els.push(<Appl key={`ed${id}`} x={x} y={y} kind="fork" s={G.edgeS} o={E.o} glow={E.hi} />)
    }
  }
  els.push(...ovl)
  // ---- paths (packets): the traces sit under the cloud, sites and edges (inserted after the links); the packets on top
  const traces = []
  paths.forEach((pa, j) => {
    const po = dflt(pa.o)
    if (po <= 0.001) return
    const pts = pa.pts || (pa.via || []).map(named).filter(Boolean)
    if (pts.length < 2) return
    const p = clamp(dflt(pa.p, 0))
    const col = pa.tone === 'warn' ? WARN : pa.tone === 'ok' ? OK : pa.tone === 'fault' ? FAULT : PRI
    const trace = dflt(pa.trace, pa.tone && pa.tone !== 'neutral' ? 1 : 0)
    const at = pointAlong(pts, p)
    if (trace > 0.001) traces.push(<path key={`tr${j}`} d={dOf(pts)} stroke={col} strokeWidth={pa.tone === 'warn' ? 5 : 3} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={pa.dash ? '9 7' : undefined} opacity={po * trace * (pa.tone === 'warn' ? 0.85 : 0.7)} />)
    if (p > 0.001) els.push(<g key={`pa${j}`} opacity={po}><Pkt x={at[0]} y={at[1]} t={pa.label || ''} w={pa.label ? undefined : 30} s={P ? 1 : 0.9} o={dflt(pa.pktO)} c={pa.tone === 'warn' ? WARN : pa.tone === 'fault' ? FAULT : pa.tone === 'ok' ? OK : 'var(--accent-blue)'} /></g>)
  })
  els.splice(nLinks, 0, ...traces)
  return <g opacity={o} data-obj="clinic wan">{els}{children}</g>
}

// ====================================================================================================================
// FeatureTracker
// ====================================================================================================================
// FeatureTracker({ P, n, slots = [], fill = [], layout = 'line' | 'card' | 'header', line = false, box, title, numbered,
// pulse = [], cross = [], aids = [], aidO = [], current, pLayout = 'dots' | 'row' | 'stack', pY = 640, pPill = 'under' |
// 'lane', pPillO = 0, laneO = 1, rowO = 1, noun = 'features', teaching, pillK = 0.53, o = 1 }) — the "N features on the exam" checklist.
// - noun (chapter 2.3, C1; default 'features'): the pill before any fill reads "N <noun>" (2.3 passes 'decisions').
// - teaching (chapter 2.3, C1b; default undefined = no change): teaching: i (0-based) makes the desktop dots-and-pill form
//   show slot i's full text with a 1.5-unit dashed --purple-text outline (no fill change) and slot i's dot a static 2-unit
//   --purple-text ring, while that slot is being taught; once fill[i] > 0 the normal ✓ and pill win. On phones ('dots')
//   only the dot changes, and the lane / under pill (pPillO) reads slot i's text with the same dashed outline.
// - slots[i] = the official wording; fill[i] 0..1 types it in and pops its ✓ (a slot never fills without its word).
// - desktop 'line' (every tracker scene): the top lane's right half: n numbered dots (r 9, 26 apart; a filled dot = ✓) and
//   the CURRENT slot's pill (19 / 700) end-anchored at (920, 46), the dots ending 14 units left of it. current = the last
//   slot with fill > 0 (or pass `current`); before any fill the pill reads "N features". The longest pill ("Configuration
//   drift · compliance") spans x ≈ 562–920 and its dots x ≈ 466–544.
// - line: true (Part 2, R1): ALL n slots as one line of numbered pills end-anchored at (920, 46), 20 / 700; an empty slot
//   is a dashed "2 ·" pill at 45%; cross[i] 0..1 = a neutral ✕ just after a filled slot's text (pills centred on y 46).
// - 'card' (sd-wan b7): an opaque --surface card at box (desktop [200, 150, 760, 390], phone [24, 440, 516, 640]) listing
//   the slots with their aids[i] typing beside each (aidO[i] 0..1); `title` optional; the line stays above it (draw a
//   second FeatureTracker with layout 'line' for that).
// - 'header' (Part 2 which-tool): the filled slots as pills across the top, desktop y 110 at x 200 / 480 / 760.
// - pulse[i] 0..1 = that slot glows. Phone (pLayout): 'dots' = the n dots centred in the top lane (y 46), × laneO (fade
//   them while another chip holds the lane); the current slot's pill shows under them at (270, 86) with pPillO (the
//   scene gives it 2.5 s after a fill), or IN the lane in their place with pPill 'lane' (sd-wan); 'row' = one line of n
//   numbered pills on the baseline pY (Part 2: 640; the pills span pY − 21 … pY + 7), × rowO; 'stack' = the filled
//   slots stacked at y 90 / 120 / 150.
export function FeatureTracker({ P, n, slots = [], fill = [], layout = 'line', line = false, box, title, numbered = false, pulse = [], cross = [], aids = [], aidO = [], current, pLayout = 'dots', pY = 640, pPill = 'under', pPillO = 0, laneO = 1, rowO = 1, noun = 'features', teaching, pillK = 0.53, swap = 'cross', o = 1 }) {
  if (o <= 0.001) return null
  const N = n || slots.length
  const fl = i => clamp(dflt(fill[i], 0))
  const cur = current ?? (() => { let c = -1; for (let i = 0; i < N; i++) if (fl(i) > 0.001) c = i; return c })()
  // C1b: while slot `teaching` is taught (and not yet filled) the pill shows its full text, dashed purple
  const teach = teaching != null && teaching >= 0 && teaching < N && fl(teaching) <= 0.001 ? teaching : -1
  const pillText = teach >= 0 ? slots[teach] : cur >= 0 ? typ(slots[cur], fl(cur)) : `${N} ${noun}`
  const fs = 19
  // ---- card
  if (layout === 'card') {
    const [x0, y0, x1, y1] = box || (P ? [24, 440, 516, 640] : [200, 150, 760, 390])
    const head = title ? (P ? 34 : 44) : 12
    const pitch = Math.min(P ? 46 : 54, (y1 - y0 - head - 12) / Math.max(1, N))
    // desktop: the aids share one column, 28 right of the longest slot (capped so the longest aid still fits)
    const aidX = Math.min(x0 + 52 + Math.max(...slots.slice(0, N).map(t => tw(t, fs, 0.53))) + 28, x1 - 20 - Math.max(0, ...aids.map(t => tw(t, fs, 0.5))))
    return (
      <g opacity={o} data-obj="feature card">
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
        {title && <Txt x={x0 + 20} y={y0 + (P ? 28 : 32)} s={P ? 19 : 21} w={900} anchor="start">{title}</Txt>}
        {Array.from({ length: N }, (_, i) => {
          const y = y0 + head + pitch * (i + 0.5) + 6
          const f = fl(i)
          const aid = aids[i]
          const ao = clamp(dflt(aidO[i], aid ? 1 : 0))
          const sx = x0 + 52
          const ax = P ? sx + tw(slots[i], fs, 0.53) + 12 : aidX
          return (
            <g key={i}>
              {dflt(pulse[i], 0) > 0.001 && <rect x={x0 + 10} y={y - 24} width={x1 - x0 - 20} height="34" rx="9" fill={WARN} opacity={0.3 * pulse[i]} />}
              {f > 0.001 ? <OkDot x={x0 + 28} y={y - 6} r={10} o={Math.min(1, f * 2)} /> : <circle cx={x0 + 28} cy={y - 6} r="9" fill="none" stroke={SEC} strokeWidth="2" />}
              <Txt x={sx} y={y} s={fs} w={800} anchor="start">{f > 0.001 ? typ(slots[i], f) : slots[i]}</Txt>
              {aid && ao > 0.001 && <Txt x={ax} y={y} s={fs} w={600} anchor="start" fill={SEC}>{(P ? '· ' : '') + typ(aid, ao)}</Txt>}
            </g>
          )
        })}
      </g>
    )
  }
  // ---- header (desktop) / stack (phone)
  if (layout === 'header') {
    const xs = P ? [270, 270, 270] : [200, 480, 760]
    return (
      <g opacity={o} data-obj="feature header">
        {Array.from({ length: N }, (_, i) => {
          const f = fl(i)
          if (f <= 0.001) return null
          const text = `${numbered ? `${i + 1} ` : ''}${typ(slots[i], f)}`
          const x = P ? 270 : xs[i] ?? 200 + i * 280, y = P ? 90 + i * 30 : 110
          const w = tw(text, fs, 0.53) + 46
          return (
            <g key={i} opacity={Math.min(1, f * 2)}>
              {dflt(pulse[i], 0) > 0.001 && <rect x={x - w / 2 - 5} y={y - 21} width={w + 10} height="36" rx="18" fill={WARN} opacity={0.3 * pulse[i]} />}
              <rect x={x - w / 2} y={y - 16} width={w} height="26" rx="13" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
              <OkDot x={x - w / 2 + 15} y={y - 3} r={8} />
              <Txt x={x + 10} y={y + 3} s={fs} w={700}>{text}</Txt>
            </g>
          )
        })}
      </g>
    )
  }
  // one line of numbered pills (desktop line: true, phone row), centred on cy: laid out right to left from x 920, or
  // centred on x 270
  const pillRow = (anchor, cy, s, alpha) => {
    const ph = s + 10
    const items = Array.from({ length: N }, (_, i) => {
      const f = fl(i)
      const filled = f > 0.001
      const text = filled ? `${i + 1} ${typ(slots[i], f)}` : `${i + 1} ·`
      const xw = dflt(cross[i], 0) > 0.001 ? 24 : 0
      return { i, f, filled, text, w: tw(text, s, 0.53) + 24 + xw }
    })
    const gap = 8
    const total = items.reduce((a, it) => a + it.w, 0) + gap * (N - 1)
    let x = anchor === 'end' ? 920 - total : 270 - total / 2
    return (
      <g opacity={alpha} data-obj="feature line">
        {items.map(it => {
          const x0 = x
          x += it.w + gap
          const pu = dflt(pulse[it.i], 0)
          return (
            <g key={it.i} opacity={it.filled ? 1 : 0.45}>
              {pu > 0.001 && <rect x={x0 - 5} y={cy - ph / 2 - 5} width={it.w + 10} height={ph + 10} rx={ph / 2 + 5} fill={WARN} opacity={0.3 * pu} />}
              <rect x={x0} y={cy - ph / 2} width={it.w} height={ph} rx={ph / 2} fill="var(--surface)" stroke={it.filled ? PRI : SEC} strokeWidth="2" strokeDasharray={it.filled ? undefined : '5 4'} />
              <Txt x={x0 + 12} y={cy + s * 0.36} s={s} w={700} anchor="start">{it.text}</Txt>
              {it.filled && dflt(cross[it.i], 0) > 0.001 && <XBadge x={x0 + it.w - 17} y={cy} s={0.48} o={cross[it.i]} tone="neutral" />}
            </g>
          )
        })}
      </g>
    )
  }
  // ---- desktop
  if (!P) {
    if (line) return <g opacity={o}>{pillRow('end', 46, 20, 1)}</g>
    const pw = tw(pillText, fs, pillK) + 26
    const px = 920 - pw
    const dots = Array.from({ length: N }, (_, i) => px - 14 - 9 - (N - 1 - i) * 26)
    const cp = cur >= 0 ? dflt(pulse[cur], 0) : 0
    return (
      <g opacity={o} data-obj="feature tracker">
        {dots.map((dx, i) => <TrackDot key={i} x={dx} y={46} f={fl(i)} hi={dflt(pulse[i], 0)} teach={i === teach} />)}
        {cp > 0.001 && <rect x={px - 5} y={46 - 19} width={pw + 10} height="38" rx="19" fill={WARN} opacity={0.3 * cp} />}
        <rect x={px} y={46 - 14} width={pw} height="28" rx="14" fill="var(--surface)" stroke={teach >= 0 ? 'var(--purple-text)' : cur >= 0 ? PRI : SEC} strokeWidth={teach >= 0 ? 1.5 : 2} strokeDasharray={teach >= 0 ? '5 4' : undefined} />
        {pillK === 0.53
          ? <Txt x={920 - 12} y={46 + 7} s={fs} w={700} anchor="end">{pillText}</Txt>
          : <Txt x={px + pw / 2} y={46 + 7} s={fs} w={700}>{pillText}</Txt>}
      </g>
    )
  }
  // ---- phone
  if (pLayout === 'row') return rowO > 0.001 ? <g opacity={o}>{pillRow('middle', pY - 7, 19, rowO)}</g> : null
  if (pLayout === 'stack') {
    return (
      <g opacity={o}>
        {Array.from({ length: N }, (_, i) => {
          const f = fl(i)
          if (f <= 0.001) return null
          const text = `${numbered ? `${i + 1} ` : ''}${typ(slots[i], f)}`
          const w = tw(text, 19, 0.53) + 46
          const y = 90 + i * 30
          return (
            <g key={i}>
              <rect x={270 - w / 2} y={y - 14} width={w} height="26" rx="13" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
              <OkDot x={270 - w / 2 + 14} y={y - 1} r={8} />
              <Txt x={270 + 10} y={y + 5} s={19} w={700}>{text}</Txt>
            </g>
          )
        })}
      </g>
    )
  }
  const pp = clamp(pPillO)
  // swap 'seq' (chapter 2.4): the dots are gone before the pill comes in, so they never overprint
  const seq = swap === 'seq' && pPill === 'lane'
  const pillO = seq ? clamp(pp * 2 - 1) : pp
  const dotsO = clamp(laneO) * (pPill === 'lane' ? (seq ? clamp(1 - pp * 2) : 1 - pp) : 1)
  const x0 = 270 - ((N - 1) * 26) / 2
  const pw = tw(pillText, 19, pillK) + 26
  const py = pPill === 'lane' ? 46 : 86
  return (
    <g opacity={o} data-obj="feature tracker">
      {dotsO > 0.001 && <g opacity={dotsO}>{Array.from({ length: N }, (_, i) => <TrackDot key={i} x={x0 + i * 26} y={46} f={fl(i)} hi={dflt(pulse[i], 0)} teach={i === teach} />)}</g>}
      {pillO > 0.001 && (
        <g opacity={pillO}>
          <rect x={270 - pw / 2} y={py - 14} width={pw} height="28" rx="14" fill="var(--surface)" stroke={teach >= 0 ? 'var(--purple-text)' : PRI} strokeWidth={teach >= 0 ? 1.5 : 2} strokeDasharray={teach >= 0 ? '5 4' : undefined} />
          <Txt x={270} y={py + 7} s={19} w={700}>{pillText}</Txt>
        </g>
      )}
    </g>
  )
}
// the dots carry no digits (a digit inside an r 9 dot would be under the 19-unit floor): their order is the slots' order
// teach (chapter 2.3, C1b): a static 2-unit --purple-text ring round the empty dot while its slot is being taught
function TrackDot({ x, y, f, hi = 0, teach = false }) {
  return (
    <g>
      {hi > 0.001 && <circle cx={x} cy={y} r="15" fill={WARN} opacity={0.35 * hi} />}
      {teach && f <= 0.001 && <circle cx={x} cy={y} r="12.5" fill="none" stroke="var(--purple-text)" strokeWidth="2" />}
      {f > 0.001
        ? <OkDot x={x} y={y} r={9 + 2 * Math.sin(Math.PI * clamp(f * 1.4))} o={Math.min(1, f * 3)} />
        : <circle cx={x} cy={y} r="8" fill="var(--background)" stroke={SEC} strokeWidth="2" />}
    </g>
  )
}

// ====================================================================================================================
// WrapBar
// ====================================================================================================================
// WrapBar({ P, x, y, anchor = 'start' | 'middle', blocks = [], wrap = 1, unwrap = 0, enc = [], vertical, bytes, bracket,
// h = 46, bw, along, s, o = 1, children }) — a packet drawn as a bar of header blocks with the payload on the right (np-1-4
// PacketBar's look). blocks [{ key, text, sub, w, kind: 'outer' | 'inner' | 'payload', o, hi, p, fresh, peel, lid,
// lidText, bytes }] in left-to-right order.
// - A block's width = max(w, text + 24, sub + 24, 44). Text 20 desktop / 19 phone (or `s`); `sub` (19 / 600,
//   --text-secondary) sits inside when h ≥ 56, else under the block.
// - wrap 0..1 slides the `outer` blocks on from the left one after another (each its 1/m share: the scene gives wrap 0.4 s
//   per block); a block's own `p` 0..1 slides it on by itself instead. unwrap 0..1 slides them off again, outermost first.
//   When every outer block is on, a bracket "wrapped" draws over them (desktop above, phones as a tag under the bar);
//   bracket { text = 'wrapped', o, side = 'above' } overrides it, bracket: false removes it.
// - enc [keys] (or a block's kind 'enc'): those blocks dashed with a LockBadge at their top-right.
// - fresh 0..1 = amber outline + a NEW tag above (just added); peel 0..1 = it lifts 24 and fades; lid 0..1 + lidText = a
//   dashed closed-lid outline over it with lidText above (sealed / hidden); hi = glow; bytes (block.bytes, or bytes[i]) =
//   a size note above the block ("+ 50 bytes").
// - vertical (phones' default is horizontal; pass vertical: true): stacked rows `h` tall (default 46), outer on top, the
//   payload at the bottom, x … x + bw (default x 40, bw 460); x, y = the stack's top-left.
// - x, y = the bar's start (left end) and TOP edge unless anchor 'middle' (x = the bar's centre).
// - along { pts, p }: the whole bar travels along a path at its own size (its centre on the path). Text never scales.
// a bold system-font text width estimate: capitals and digits are wider than lower case
export const textW = (text, s) => String(text ?? '').split('').reduce((a, c) => a + s * (/[A-Z0-9]/.test(c) ? 0.66 : /[a-z]/.test(c) ? 0.55 : c === ' ' ? 0.28 : 0.4), 0)
export function wrapLayout(P, { x, y, anchor = 'start', blocks = [], vertical = false, h = 46, bw, s } = {}) {
  const fs = s ?? (P ? 19 : 20)
  const ws = blocks.map(b => Math.max(b.w || 0, textW(b.text, fs) + 24, b.sub ? textW(b.sub, 19) + 24 : 0, 44))
  if (vertical) {
    const W = bw ?? 460
    const X = anchor === 'middle' ? (x ?? 270) - W / 2 : x ?? 40
    const Y = y ?? 120
    return { fs, vertical, w: W, h: h * blocks.length, x: X, y: Y, rects: blocks.map((b, i) => ({ x: X, y: Y + i * h, w: W, h })) }
  }
  const total = ws.reduce((a, b) => a + b, 0)
  const X = anchor === 'middle' ? (x ?? (P ? 270 : 480)) - total / 2 : x ?? (P ? 40 : 80)
  const Y = y ?? (P ? 300 : 250)
  let at = X
  const rects = ws.map(w => { const r = { x: at, y: Y, w, h }; at += w; return r })
  return { fs, vertical, w: total, h, x: X, y: Y, rects }
}
export function WrapBar({ P, x, y, anchor = 'start', blocks = [], wrap = 1, unwrap = 0, enc = [], vertical = false, bytes, bracket, h = 46, bw, along, s, o = 1, children }) {
  if (o <= 0.001) return null
  const L = wrapLayout(P, { x, y, anchor, blocks, vertical, h, bw, s })
  const outerIdx = blocks.map((b, i) => (b.kind === 'outer' ? i : -1)).filter(i => i >= 0)
  const m = outerIdx.length
  const inOf = i => {
    const b = blocks[i]
    if (b.p != null) return clamp(b.p)
    if (b.kind !== 'outer') return 1
    const k = outerIdx.indexOf(i)
    // wrap: the innermost outer block (closest to the payload) arrives first; unwrap: the outermost leaves first
    const kin = m - 1 - k
    const on = clamp(dflt(wrap) * m - kin)
    const off = clamp(dflt(unwrap, 0) * m - k)
    return on * (1 - off)
  }
  const allOn = m > 0 && outerIdx.every(i => inOf(i) >= 0.999)
  let shift = [0, 0]
  if (along && along.pts && along.pts.length > 1) {
    const at = pointAlong(along.pts, clamp(dflt(along.p, 0)))
    shift = [at[0] - (L.x + L.w / 2), at[1] - (L.y + (vertical ? L.h : h) / 2)]
  }
  const els = []
  blocks.forEach((b, i) => {
    const r = L.rects[i]
    const bo = dflt(b.o)
    const pin = inOf(i)
    if (bo <= 0.001 || pin <= 0.001) return
    const peel = clamp(dflt(b.peel, 0))
    const off = (1 - easeK(pin)) * -30
    const dx = vertical ? 0 : off, dy = (vertical ? off : 0) - 24 * peel
    const isEnc = enc.includes(b.key) || b.kind === 'enc'
    const kind = b.kind || 'outer'
    const fill = kind === 'payload' ? 'var(--surface)' : kind === 'inner' ? tint('var(--text-secondary)', 9) : tint('var(--text-secondary)', 16)
    const fr = clamp(dflt(b.fresh, 0))
    const stroke = fr > 0.001 ? WARN : kind === 'payload' ? SEC : PRI
    const inside = r.h >= 56 && b.sub
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2
    const lid = clamp(dflt(b.lid, 0))
    const note = b.bytes ?? (Array.isArray(bytes) ? bytes[i] : null)
    els.push(
      <g key={b.key || i} opacity={bo * Math.min(1, pin * 1.5) * (1 - peel)} transform={dx || dy ? `translate(${dx} ${dy})` : undefined}>
        {glowR(r.x + 2, r.y + 2, r.w - 4, r.h - 4, dflt(b.hi, 0), 7)}
        <rect x={r.x + 2} y={r.y + 2} width={r.w - 4} height={r.h - 4} rx="7" fill={fill} stroke={stroke} strokeWidth={fr > 0.001 ? 3 : 2.4} strokeDasharray={isEnc ? '7 5' : undefined} />
        <Txt x={cx} y={inside ? cy - 5 : cy + L.fs * 0.36} s={L.fs} w={800}>{b.text}</Txt>
        {b.sub && <Txt x={cx} y={inside ? cy + 17 : r.y + r.h + 22} s={19} w={600} fill={SEC}>{b.sub}</Txt>}
        {isEnc && <LockBadge x={r.x + r.w - 8} y={r.y + 4} s={0.72} />}
        {fr > 0.001 && (vertical
          ? <Pill x={r.x >= 92 ? r.x - 8 : r.x + r.w - 8} y={cy + 6} text="NEW" s={19} anchor="end" c={WARN} o={fr} />
          : <Pill x={cx} y={r.y - 14} text="NEW" s={19} c={WARN} o={fr} />)}
        {lid > 0.001 && <g opacity={lid}><rect x={r.x - 3} y={r.y - 3} width={r.w + 6} height={r.h + 6} rx="9" fill="none" stroke={PRI} strokeWidth="2.4" strokeDasharray="7 5" />{b.lidText && <Txt x={cx} y={r.y - 12} s={19} w={700} fill={SEC}>{b.lidText}</Txt>}</g>}
        {note && <Txt x={cx} y={r.y - (fr > 0.001 ? 40 : 12)} s={19} w={600} fill={SEC}>{note}</Txt>}
      </g>,
    )
  })
  // the bracket over the outer blocks
  const B = bracket === false ? null : { text: 'wrapped', side: 'above', ...(bracket || {}) }
  const bo = B ? (bracket && bracket.o != null ? clamp(bracket.o) : allOn ? 1 : 0) : 0
  if (B && bo > 0.001 && m) {
    const rs = outerIdx.map(i => L.rects[i])
    const a = Math.min(...rs.map(r => r.x)), b = Math.max(...rs.map(r => r.x + r.w))
    const W = P ? 540 : 960
    const tW = tw(B.text, 19, 0.56)
    // a NEW tag above an outer block pushes the bracket up a lane
    const up = outerIdx.some(i => dflt(blocks[i].fresh, 0) > 0.001 || blocks[i].bytes || (Array.isArray(bytes) && bytes[i])) ? 30 : 0
    if (vertical) {
      // vertical: a bracket down the outer rows' right side, its text beside it (under the stack when there's no room)
      const rs0 = outerIdx.map(i => L.rects[i])
      const y0 = Math.min(...rs0.map(r => r.y)), y1 = Math.max(...rs0.map(r => r.y + r.h))
      const bx = L.x + L.w + 8
      if (bx + 18 + tW <= W - 24) els.push(<g key="br" opacity={bo}><path d={`M ${bx - 6} ${y0 + 3} L ${bx} ${y0 + 3} L ${bx} ${y1 - 3} L ${bx - 6} ${y1 - 3}`} fill="none" stroke={PRI} strokeWidth="2.2" /><Txt x={bx + 10} y={(y0 + y1) / 2 + 7} s={19} w={700} anchor="start">{B.text}</Txt></g>)
      else els.push(<g key="br" opacity={bo}><Txt x={clamp(L.x + L.w / 2, 24 + tW / 2, W - 24 - tW / 2)} y={L.y + L.h + 24} s={19} w={700} fill={SEC}>{`↑ ${B.text}`}</Txt></g>)
    } else if (!P) {
      const yb = L.y - 10 - up
      els.push(<g key="br" opacity={bo}><path d={`M ${a + 4} ${yb + 6} L ${a + 4} ${yb} L ${b - 4} ${yb} L ${b - 4} ${yb + 6}`} fill="none" stroke={PRI} strokeWidth="2.2" /><Txt x={clamp((a + b) / 2, 24 + tW / 2, W - 24 - tW / 2)} y={yb - 8} s={19} w={700}>{B.text}</Txt></g>)
    } else {
      const ty = L.y + h + (blocks.some(q => q.sub && h < 56) ? 46 : 24)
      const tW2 = tW + 22
      els.push(<g key="br" opacity={bo}><Txt x={clamp((a + b) / 2, 24 + tW2 / 2, W - 24 - tW2 / 2)} y={ty} s={19} w={700} fill={SEC}>{`↑ ${B.text}`}</Txt></g>)
    }
  }
  return <g opacity={o} transform={shift[0] || shift[1] ? `translate(${shift[0].toFixed(1)} ${shift[1].toFixed(1)})` : undefined} data-obj="wrap bar">{els}{children}</g>
}

// ====================================================================================================================
// HexTiles
// ====================================================================================================================
// HexTiles({ P, x, y, n = 8, groups = [], tileO = [], hi = [], amber = [], dashed = [], fill = [], dimZeros = [],
// strike = {}, run, brackets = [], prefix, split, colonO = 1, digitMarks = [], sweep = 0, short, layout = 'auto', grow = [],
// newTag = [], pair = 0, bytes, o = 1 }) — an IPv6 address (or an n-group part of one) as group tiles. x = the row's
// centre (default 480 / 270), y = the first row's vertical centre (default desktop 270, phone 200).
// - groups[i]: the tile's text (hex digits, or "?"); null = an empty dashed tile. tileO[i] fades a tile in; hi[i] glows;
//   amber[i] = amber outline; dashed[i] = dashed outline; fill[i] 0..1 = the network tint (filled = network part, open =
//   interface ID). Mono 26 (byte tiles on phones 22).
// - dimZeros[i] 0..1: that tile's leading zeros draw at 30%. strike { i: p }: p 0 → 0.5 strikes its leading zeros
//   through, 0.5 → 1 they fade out and the tile retypes without them, its width following its text (min 44).
// - run { from, to, p } (INCLUSIVE): tiles from..to slide together into one "::" badge (the colons beside the run fade).
// - brackets [{ from, to (inclusive), text, side: 'above' | 'below' | 'left', o, sub }]: a one-tile bracket is a tag on
//   that tile; on phones 'left' becomes a 19-unit label above its row, and any 'left' bracket opens the phone row pitch
//   from 70 to 84.
// - prefix { text, sub, o }: a pill after the last tile (desktop the row then spans x 40–858 with 90-unit tiles; phone
//   under row 2, end-anchored at x 499).
// - split { at, o }: a divider before tile `at` (desktop a vertical line; phones with two rows the row break is the
//   split, so no line is drawn there; byte tiles get a 20-unit insert gap at the split).
// - colonO 0..1: the colons between tiles. digitMarks [{ tile, from, to = from, kind: 'glow' | 'amber' | 'underline' |
//   'split', text, o }] (digit indexes inclusive; 'split' = a line BEFORE digit `from`). sweep 0..1: a reading pulse
//   along the tiles' first digits, left to right.
// - short { text, p, hi, tag, tagTone, y } or [line1, line2]: the shortened form typed as one mono line (desktop 30,
//   phone 26, or 22 when it is longer than 22 characters) centred at y (default the row's bottom + 70); a second line sits
//   40 under the first. tag = a pill after the line (desktop) or under it (phone; the line pitch is then 74).
// - layout 'auto' | 'row' | 'two': auto = one row on desktop; on phones two rows of four for n 8 (one row when the
//   tiles' text, joined with ":", is ≤ 22 characters: after strikes and runs), one row for n ≤ 4 and byte tiles.
// - n 4 / 2: desktop tiles 141 wide (x 177–783 for four), phone one row of 104-wide tiles (x 41–499).
// - byte tiles (n 6 | 8 with two-digit groups, or bytes: true): desktop 72 × 56 mono 26 gap 16; phone 46 × 52 mono 22
//   gap 12 (+ a 20-unit gap at `split`: x 34–506 for 8). grow[i] 0..1 (default 1): a tile's width (and the gap before
//   it) grows from 0 while the others slide apart, always centred; newTag[i] 0..1 = a NEW tag above it; pair 0..1:
//   tiles 2k and 2k+1 slide together into four 4-digit tiles at the n 4 geometry (the colon between them fades; the
//   text keeps the byte tiles' size).
export function hexLayout(P, props) {
  const { x, y, n = 8, groups = [], strike = {}, run, prefix, split, layout = 'auto', grow = [], pair = 0, brackets = [] } = props
  const byteMode = props.bytes ?? ((n === 6 || n === 8) && groups.length >= n && groups.slice(0, n).every(g => g != null && String(g).length === 2))
  const fsz = byteMode && P ? 22 : 26
  const cw = fsz * MONO_K
  const hasPrefix = prefix && dflt(prefix.o) > 0.001
  // text after strikes
  const lead = g => { const m = String(g ?? '').match(/^0+(?=.)/); return m ? m[0].length : 0 }
  const shownText = i => { const g = groups[i]; if (g == null) return ''; const sp = clamp(dflt(strike[i], 0)); return sp >= 0.999 ? String(g).slice(lead(g)) : String(g) }
  const runP = run ? clamp(dflt(run.p, 0)) : 0
  const inRun = i => run && i >= run.from && i <= run.to
  const joined = Array.from({ length: n }, (_, i) => i).filter(i => !(inRun(i) && runP >= 0.999)).map(shownText)
  const joinedLen = joined.join(':').length + (runP >= 0.999 ? 1 : 0)
  const twoRows = P && !byteMode && n > 4 && (layout === 'two' || (layout === 'auto' && joinedLen > 22))
  // phones: a bracket label above row 2 ('left') or a tag under row 1 ('below') opens the row pitch to 84
  const leftB = P && brackets.some(b => dflt(b.o) > 0.001 && (b.side === 'left' || (b.side === 'below' && b.from < 4)))
  const pitchY = leftB ? 84 : 70
  // base tile size
  let tw0, th, gap
  if (byteMode) { tw0 = P ? 46 : 72; th = P ? 52 : 56; gap = P ? 12 : 16 }
  else if (n <= 4) { tw0 = P ? 104 : 141; th = P ? 54 : 56; gap = 14 }
  else if (P && !twoRows) { tw0 = 0; th = 54; gap = 10 } // one phone row: widths follow text
  else { tw0 = P ? 104 : hasPrefix ? 90 : 92; th = P ? 54 : 56; gap = 14 }
  const strikeW = i => {
    const sp = clamp(dflt(strike[i], 0))
    const pad = tw0 ? 24 : 14, minW = tw0 ? 44 : 40
    const base = tw0 || Math.max(minW, String(groups[i] ?? '').length * cw + pad)
    if (sp <= 0.5) return base
    const after = Math.max(minW, shownText(i).length * cw + pad)
    return mix(base, after, easeK((sp - 0.5) * 2))
  }
  const widths = Array.from({ length: n }, (_, i) => {
    let w = strikeW(i)
    if (inRun(i)) w *= 1 - runP
    w *= clamp(dflt(grow[i], 1))
    return w
  })
  const gaps = Array.from({ length: n }, (_, i) => (i === 0 ? 0 : gap * clamp(dflt(grow[i], 1)) * (inRun(i) && inRun(i - 1) ? 1 - runP : 1)))
  if (byteMode && P && split && dflt(split.o) > 0.001 && split.at > 0 && split.at < n) gaps[split.at] += 20 * clamp(dflt(split.o))
  // the "::" badge takes the run's place
  const badgeW = 64 * runP
  const rowOf = i => (twoRows ? (i < 4 ? 0 : 1) : 0)
  const rects = []
  const cx0 = x ?? (P ? 270 : 480)
  const Y0 = y ?? (P ? 200 : 270)
  const layRow = idxs => {
    let total = 0
    idxs.forEach((i, k) => { total += widths[i] + (k ? gaps[i] : 0); if (run && i === run.from) total += badgeW })
    if (hasPrefix && !P) total += 8 + Math.max(64, tw(prefix.text, 22, MONO_K) + 22)
    let at = hasPrefix && !P ? 40 : cx0 - total / 2
    let badge = null
    idxs.forEach((i, k) => {
      if (k) at += gaps[i]
      if (run && i === run.from) { badge = { x: at, w: badgeW }; at += badgeW }
      rects[i] = { x: at, y: Y0 + rowOf(i) * pitchY - th / 2, w: widths[i], h: th, row: rowOf(i) }
      at += widths[i]
    })
    return { end: at, badge }
  }
  let badge = null
  let rowEnds = []
  if (twoRows) {
    const r0 = layRow([0, 1, 2, 3]), r1 = layRow([4, 5, 6, 7].filter(i => i < n))
    badge = r0.badge || r1.badge
    rowEnds = [r0.end, r1.end]
  } else {
    const r = layRow(Array.from({ length: n }, (_, i) => i))
    badge = r.badge
    rowEnds = [r.end]
  }
  // pair: byte tiles slide into four group tiles at the n 4 geometry
  let groupsRects = null
  if (byteMode && pair > 0.001 && n === 8) {
    const gw = P ? 104 : 141, gg = 14, gx0 = (x ?? (P ? 270 : 480)) - (4 * gw + 3 * gg) / 2
    groupsRects = [0, 1, 2, 3].map(k => ({ x: gx0 + k * (gw + gg), y: Y0 - th / 2, w: gw, h: th }))
    const pk = easeK(clamp(pair))
    for (let i = 0; i < 8; i++) {
      const g = groupsRects[i >> 1]
      const half = { x: g.x + (i % 2) * (g.w / 2), y: g.y, w: g.w / 2, h: th }
      const r = rects[i]
      rects[i] = { ...r, x: mix(r.x, half.x, pk), w: mix(r.w, half.w, pk) }
    }
  }
  return { byteMode, fsz, cw, th, gap, twoRows, pitchY, rects, badge, rowEnds, groupsRects, shownText, lead, Y0, hasPrefix }
}

export function HexTiles(props) {
  const { P, n = 8, groups = [], tileO = [], hi = [], amber = [], dashed = [], fill = [], dimZeros = [], strike = {}, run, brackets = [], prefix, split, colonO = 1, digitMarks = [], sweep = 0, short, newTag = [], grow = [], pair = 0, o = 1 } = props
  if (o <= 0.001) return null
  const L = hexLayout(P, props)
  const { rects, fsz, cw, th } = L
  const els = []
  const pk = clamp(pair)
  const runP = run ? clamp(dflt(run.p, 0)) : 0
  const inRun = i => run && i >= run.from && i <= run.to
  const tO = i => clamp(dflt(tileO[i], 1)) * (inRun(i) ? 1 - clamp(runP * 2) : 1)
  // text x of digit k in tile i (the text is centred in the tile)
  const textOf = i => {
    const g = groups[i]
    if (g == null) return null
    const sp = clamp(dflt(strike[i], 0))
    return sp > 0.5 ? L.shownText(i) : String(g)
  }
  const digitX = (i, k) => {
    const r = rects[i], t = textOf(i) || ''
    if (L.byteMode && pk > 0.001 && L.groupsRects) {
      // the pair's two texts close up into one 4-digit text centred in the group tile
      const g = L.groupsRects[i >> 1]
      const startPaired = g.x + g.w / 2 - 2 * cw + (i % 2) * 2 * cw
      const startAlone = r.x + r.w / 2 - (t.length * cw) / 2
      return mix(startAlone, startPaired, easeK(pk)) + k * cw
    }
    return r.x + r.w / 2 - (t.length * cw) / 2 + k * cw
  }
  // tiles
  for (let i = 0; i < n; i++) {
    const r = rects[i]
    const to0 = tO(i)
    if (!r || to0 <= 0.001 || r.w < 1) continue
    const g = groups[i]
    const empty = g == null
    const f = clamp(dflt(fill[i], 0))
    const am = clamp(dflt(amber[i], 0))
    const da = dashed[i] || empty
    const stroke = am > 0.001 ? WARN : da ? SEC : PRI
    const t = textOf(i) || ''
    const sp = clamp(dflt(strike[i], 0))
    const ld = sp > 0.5 ? 0 : L.lead(g)
    const dz = clamp(dflt(dimZeros[i], 0))
    const zeroFade = sp > 0.5 ? 1 : 1 - 0.7 * dz
    const pairMerge = L.byteMode && pk > 0.001
    // when paired, the outline of each half fades into the group tile's
    const boxO = pairMerge ? 1 - clamp((pk - 0.6) / 0.4) : 1
    const tx0 = digitX(i, 0)
    const ty = r.y + r.h / 2 + fsz * 0.36
    // a tile still growing in shows no text (its digits type in once it is full width)
    const textO = clamp((dflt(grow[i], 1) - 0.6) / 0.4)
    els.push(
      <g key={`t${i}`} opacity={to0}>
        {glowR(r.x, r.y, r.w, r.h, dflt(hi[i], 0), 8)}
        {boxO > 0.001 && <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="8" fill={f > 0.001 ? NET : 'var(--surface)'} fillOpacity={f > 0.001 ? 0.4 + 0.6 * f : 1} stroke={stroke} strokeWidth={am > 0.001 ? 3 : 2.2} strokeDasharray={da ? '7 5' : undefined} opacity={boxO} />}
        {t && textO > 0.001 && (
          <text x={tx0} y={ty} fontSize={fsz} fontWeight="700" fontFamily={MONO} fill={PRI} textAnchor="start" xmlSpace="preserve" opacity={textO < 1 ? textO : undefined}>
            {ld > 0 && <tspan opacity={zeroFade}>{t.slice(0, ld)}</tspan>}
            <tspan>{t.slice(ld)}</tspan>
          </text>
        )}
        {ld > 0 && sp > 0.001 && sp <= 0.5 && <line x1={tx0 - 2} y1={ty - fsz * 0.33} x2={tx0 - 2 + (ld * cw + 4) * clamp(sp * 2)} y2={ty - fsz * 0.33} stroke={PRI} strokeWidth="2.6" />}
        {dflt(newTag[i], 0) > 0.001 && <Pill x={r.x + r.w / 2} y={r.y - 16} text="NEW" s={19} c={WARN} o={clamp(newTag[i])} w={Math.max(52, Math.min(r.w, 60))} />}
      </g>,
    )
  }
  // paired group tiles
  if (L.groupsRects && pk > 0.6) {
    L.groupsRects.forEach((g, k) => {
      const a = clamp((pk - 0.6) / 0.4) * Math.min(tO(2 * k), tO(2 * k + 1))
      if (a <= 0.001) return
      const am = Math.max(clamp(dflt(amber[2 * k], 0)), clamp(dflt(amber[2 * k + 1], 0)))
      els.unshift(<rect key={`g${k}`} x={g.x} y={g.y} width={g.w} height={g.h} rx="8" fill="var(--surface)" stroke={am > 0.001 ? WARN : PRI} strokeWidth={am > 0.001 ? 3 : 2.2} opacity={a} />)
    })
  }
  // colons between tiles (and phone row 1's trailing colon)
  const co = clamp(colonO)
  if (co > 0.001) {
    for (let i = 1; i < n; i++) {
      const a = rects[i - 1], b = rects[i]
      if (!a || !b) continue
      let k = co * Math.min(clamp(dflt(tileO[i - 1], 1)), clamp(dflt(tileO[i], 1)))
      k *= clamp(dflt(grow[i], 1))
      if (run && (i === run.from || i - 1 === run.to)) k *= 1 - clamp(runP * 2.5)
      if (run && inRun(i) && inRun(i - 1)) k *= 1 - runP
      if (L.byteMode && pk > 0.001 && i % 2 === 1) k *= 1 - clamp(pk * 1.6)
      if (k <= 0.001) continue
      if (a.row !== b.row) {
        els.push(<text key={`c${i}`} x={a.x + a.w + 7} y={a.y + a.h / 2 + fsz * 0.36} fontSize={fsz} fontWeight="700" fontFamily={MONO} fill={SEC} textAnchor="middle" opacity={k}>:</text>)
        continue
      }
      const cx = (a.x + a.w + b.x) / 2
      els.push(<text key={`c${i}`} x={cx} y={a.y + a.h / 2 + fsz * 0.36} fontSize={fsz} fontWeight="700" fontFamily={MONO} fill={SEC} textAnchor="middle" opacity={k}>:</text>)
    }
  }
  // the "::" badge
  if (L.badge && runP > 0.001) {
    const r0 = rects[run.from] || rects[0]
    els.push(
      <g key="badge" opacity={runP}>
        <rect x={L.badge.x + 4} y={r0.y + 6} width={Math.max(0, L.badge.w - 8)} height={th - 12} rx="10" fill={tint(WARN, 18)} stroke={WARN} strokeWidth="2.4" />
        <text x={L.badge.x + L.badge.w / 2} y={r0.y + th / 2 + fsz * 0.36} fontSize={fsz} fontWeight="800" fontFamily={MONO} fill={PRI} textAnchor="middle">::</text>
      </g>,
    )
  }
  // split divider
  if (split && dflt(split.o) > 0.001 && split.at > 0 && split.at < n) {
    const a = rects[split.at - 1], b = rects[split.at]
    if (a && b && a.row === b.row) {
      const sx = (a.x + a.w + b.x) / 2
      els.push(<line key="split" x1={sx} y1={a.y - 14} x2={sx} y2={a.y + a.h + 14} stroke={WARN} strokeWidth="3" strokeLinecap="round" opacity={clamp(dflt(split.o))} />)
    }
  }
  // digit marks
  digitMarks.forEach((dm, j) => {
    const mo = dflt(dm.o)
    const r = rects[dm.tile]
    if (mo <= 0.001 || !r) return
    const to = dm.to ?? dm.from
    const x0 = digitX(dm.tile, dm.from), x1 = digitX(dm.tile, to + 1)
    const ty = r.y + r.h / 2 + fsz * 0.36
    const kind = dm.kind || 'glow'
    els.push(
      <g key={`dm${j}`} opacity={mo}>
        {kind === 'glow' && <rect x={x0 - 2} y={ty - fsz * 0.82} width={x1 - x0 + 4} height={fsz * 1.05} rx="4" fill={WARN} opacity="0.4" />}
        {kind === 'amber' && <rect x={x0 - 2} y={ty - fsz * 0.82} width={x1 - x0 + 4} height={fsz * 1.05} rx="4" fill="none" stroke={WARN} strokeWidth="2.6" />}
        {kind === 'underline' && <line x1={x0} y1={ty + 6} x2={x1} y2={ty + 6} stroke={WARN} strokeWidth="3" strokeLinecap="round" />}
        {kind === 'split' && <line x1={x0} y1={r.y + 4} x2={x0} y2={r.y + r.h - 4} stroke={WARN} strokeWidth="3" strokeLinecap="round" />}
        {dm.text && <Lt x={(x0 + x1) / 2} y={r.y - 12} s={19} w={700}>{dm.text}</Lt>}
      </g>,
    )
  })
  // reading sweep
  if (sweep > 0.001 && sweep < 0.999) {
    const k = clamp(sweep) * n
    const i = Math.min(n - 1, Math.floor(k))
    const r = rects[i]
    if (r) {
      const x0 = digitX(i, 0)
      const a = Math.sin(Math.PI * (k - i))
      els.push(<rect key="sweep" x={x0 - 3} y={r.y + 6} width={cw + 6} height={r.h - 12} rx="5" fill={WARN} opacity={0.45 * a} />)
    }
  }
  // brackets
  brackets.forEach((B, j) => {
    const bo = dflt(B.o)
    if (bo <= 0.001) return
    const from = Math.max(0, B.from), to = Math.min(n - 1, B.to ?? B.from)
    const rowsIn = [...new Set(Array.from({ length: to - from + 1 }, (_, k) => rects[from + k]?.row ?? 0))]
    rowsIn.forEach((row, ri) => {
      const idx = Array.from({ length: to - from + 1 }, (_, k) => from + k).filter(i => rects[i] && rects[i].row === row && rects[i].w > 1)
      if (!idx.length) return
      const a = rects[idx[0]], b = rects[idx[idx.length - 1]]
      const x0 = a.x, x1 = b.x + b.w
      let side = B.side || 'above'
      const showText = ri === 0
      // desktop 'left' with no room left of the row falls back to 'above'
      if (side === 'left' && !P && x0 - 18 - tw(B.text, 19, 0.58) < 24) side = 'above'
      if (side === 'left') {
        if (P) { if (showText) els.push(<Lt key={`b${j}${row}`} x={Math.max(24, x0)} y={a.y - 8} s={19} w={800} anchor="start" o={bo}>{B.text}</Lt>) }
        else els.push(<g key={`b${j}${row}`} opacity={bo}><path d={`M ${x0 - 6} ${a.y} L ${x0 - 12} ${a.y} L ${x0 - 12} ${a.y + a.h} L ${x0 - 6} ${a.y + a.h}`} fill="none" stroke={PRI} strokeWidth="2.2" />{showText && <Lt x={x0 - 18} y={a.y + a.h / 2 + 7} s={19} w={800} anchor="end">{B.text}</Lt>}</g>)
        return
      }
      if (from === to) {
        if (showText) els.push(<Lt key={`b${j}${row}`} x={(x0 + x1) / 2} y={side === 'below' ? a.y + a.h + 22 : a.y - 12} s={19} w={800} o={bo}>{B.text}</Lt>)
        return
      }
      const yb = side === 'below' ? a.y + a.h + 10 : a.y - 10
      const d = side === 'below' ? `M ${x0 + 3} ${yb - 6} L ${x0 + 3} ${yb} L ${x1 - 3} ${yb} L ${x1 - 3} ${yb - 6}` : `M ${x0 + 3} ${yb + 6} L ${x0 + 3} ${yb} L ${x1 - 3} ${yb} L ${x1 - 3} ${yb + 6}`
      const ty = side === 'below' ? yb + 24 : yb - 10
      els.push(
        <g key={`b${j}${row}`} opacity={bo}>
          <path d={d} fill="none" stroke={PRI} strokeWidth="2.2" />
          {showText && B.text && <Lt x={(x0 + x1) / 2} y={ty} s={19} w={800}>{B.text}</Lt>}
          {showText && B.sub && <Lt x={(x0 + x1) / 2} y={ty + (side === 'below' ? 24 : -24)} s={19} w={600} fill={SEC}>{B.sub}</Lt>}
        </g>,
      )
    })
  })
  // prefix pill
  if (prefix && dflt(prefix.o) > 0.001) {
    const last = rects[n - 1] || rects.filter(Boolean).slice(-1)[0]
    const pw = Math.max(64, tw(prefix.text, 22, MONO_K) + 22)
    const px = P ? 499 - pw : L.rowEnds[0] + 8
    const py = P ? (last.y + last.h + 16) : last.y + (last.h - 40) / 2
    els.push(
      <g key="prefix" opacity={clamp(dflt(prefix.o))}>
        <rect x={px} y={py} width={pw} height="40" rx="20" fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
        <text x={px + pw / 2} y={py + 28} fontSize="22" fontWeight="800" fontFamily={MONO} fill={PRI} textAnchor="middle">{prefix.text}</text>
        {prefix.sub && <Lt x={P ? px + pw / 2 : Math.min(px + pw / 2, 936 - tw(prefix.sub, 19, 0.56) / 2 - 2)} y={py + 64} s={19} w={600} fill={SEC}>{prefix.sub}</Lt>}
      </g>,
    )
  }
  // the shortened form
  if (short) {
    const lines = Array.isArray(short) ? short : [short]
    const lastRow = rects.filter(Boolean).reduce((m, r) => Math.max(m, r.y + r.h), 0)
    const tagUnder = P && lines.some(S => S && S.tag)
    lines.forEach((S, k) => {
      if (!S || dflt(S.o) <= 0.001) return
      const text = String(S.text)
      const fs2 = P ? (text.length > 22 ? 22 : 26) : 30
      const cy = (S.y ?? lastRow + 70) + k * (tagUnder ? 74 : 40)
      const shown = typ(text, dflt(S.p))
      const tW = text.length * fs2 * MONO_K
      const cx = props.x ?? (P ? 270 : 480)
      const x0 = cx - tW / 2
      els.push(
        <g key={`s${k}`} opacity={dflt(S.o)}>
          {glowR(x0 - 4, cy - fs2 * 0.85, tW + 8, fs2 * 1.15, dflt(S.hi, 0), 6)}
          <text x={x0} y={cy} fontSize={fs2} fontWeight="700" fontFamily={MONO} fill={PRI} textAnchor="start" xmlSpace="preserve">{shown}</text>
          {S.tag && (P
            ? <Pill x={cx} y={cy + 32} text={S.tag} s={19} c={S.tagTone === 'warn' ? WARN : S.tagTone === 'ok' ? OK : PRI} />
            : <Pill x={x0 + tW + 14} y={cy - fs2 * 0.3} text={S.tag} s={19} anchor="start" c={S.tagTone === 'warn' ? WARN : S.tagTone === 'ok' ? OK : PRI} />)}
        </g>,
      )
    })
  }
  return <g opacity={o} data-obj="hex tiles">{els}</g>
}
