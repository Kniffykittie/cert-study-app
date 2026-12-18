'use client'
// Chapter 1.6 video scenes, file c: tiers … loops. Source of truth: docs/video-plans/network-plus-1-6.md (APPROVED v3),
// scenes 13–17. Cue keys and on-screen text come from ch-1-6-lesson.js (`visual`). Shared drawings: np-1-6.js (TierStack,
// Fabric, LoopTri, LeafLoop, ShapeNet 'today' / 'diamond', FourQs chip, StoryGlyph, Dev, Link, Hull, Lt), np-1-3.js Tube,
// KIT (LessonAnims.js).
// - `tier-stack` (scene tiers): the half-time pill + shape glyphs, the campus brightening band by band (access → distribution
//   → policy with the staff / guest VLANs → core), right-lane notes (phone: the bottom lane), the roads analogy and where it
//   breaks (doubled roads, a closed main road detours INSIDE the road picture)
// - `tier-walk` (scene tier-walk): one packet's five switches, a dead distribution switch and the gateway hop, a dead core
//   switch, the access-switch SPOF and a second server cable, why policy sits at distribution (ghost shields on the core),
//   three payoffs (ghost Building D, a contained fault, where to look)
// - `collapsed-core` (scene collapsed): forty blocks vs one, the core sliding onto distribution, router / firewall / server
//   on the pair, Brightwater's three floors (`floors` variant), a dead pair switch, today's clinic, the four-pair mesh → core
// - `fabric` (scene spine-leaf): the campus as a data center (uneven paths, 1 vs 5), dissolve into the Fabric, the two rules,
//   leaf-spine-leaf paths, the fabric hull + L3 badges, path cost, ECMP packet trains, a dead spine
// - `loop-storm` (scene loops): TTL counting down round the router triangle, the broadcast storm round the switch triangle,
//   Spanning Tree blocking a link, the two-leaf / four-spine picture (traced loop, 1 of 4 used), routed (4 of 4) + VXLAN
import { KIT, registerAnims, backOut } from '@/components/guide/LessonAnims'
import { Tube } from '@/components/guide/lessonAnims/np-1-3'
import {
  TierStack, tierGeo, Fabric, L3Badge, fabricGeo, LoopTri, loopGeo, loopPoint, LeafLoop, leafLoopGeo, ShapeNet, shapeLayouts, snPoint,
  FourQs, StoryGlyph, Dev, Link, Hull, Lt, halfOf, pointAlong, partialPts, lerpPt,
} from '@/components/guide/lessonAnims/np-1-6'

const { Txt, Check, XBadge, Chip, Ring, Burst, clamp, mix, bump } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)'
const tw = (text, s, k = 0.58) => String(text ?? '').length * s * k
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const span = (A, on, off, d = 0.45, dOff = 0.4) => A.p(on, d) * (off ? 1 - A.p(off, dOff) : 1)
const pop = (A, k, d = 0.45) => A.p(k, d, 0, backOut)
const pulse = (A, k, dur = 0.9, delay = 0) => { const s = A.since(k) - delay; return Number.isFinite(s) ? bump(s, dur) : 0 }
const since = (A, k) => { const s = A.since(k); return Number.isFinite(s) ? s : -1 }
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')

// a rounded tag (surface fill); amber = "this changes / a trap / a SPOF that hasn't failed", red = a real fault
function Tag({ x, y, text, o = 1, s = 19, tone, anchor = 'middle', glow = 0, lines }) {
  const ls = lines || [text]
  if (o <= 0.001 || !ls.some(Boolean)) return null
  const w = Math.round(Math.max(...ls.map(l => tw(l, s))) + 28)
  const h = s * 1.55 + (ls.length - 1) * (s + 5)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
  const c = tone === 'warn' ? WARN : tone === 'fault' ? FAULT : 'var(--text-secondary)'
  return (
    <g opacity={Math.min(1, o)} data-obj="tag">
      {glow > 0.001 && <rect x={x0 - 6} y={y - s * 0.95 - 6} width={w + 12} height={h + 12} rx={s * 0.8} fill={WARN} opacity={0.35 * glow} />}
      <rect x={x0} y={y - s * 0.95} width={w} height={h} rx={s * 0.6} fill="var(--surface)" stroke={c} strokeWidth={tone ? 2.4 : 2} />
      {ls.map((l, i) => <Txt key={i} x={x0 + w / 2} y={y + s * 0.12 + i * (s + 5)} s={s} w={800} fill={tone === 'fault' ? FAULT_TEXT : 'var(--text-primary)'}>{l}</Txt>)}
    </g>
  )
}
// a small travelling packet
function Packet({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001 || x == null) return null
  return <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="packet"><rect x="-11" y="-8" width="22" height="16" rx="4" fill={WARN} stroke="var(--text-primary)" strokeWidth="1.6" /></g>
}
// a numbered disc drawn on a switch (counting the switches on a path)
function NumDisc({ x, y, n, o = 1, s = 1, hi = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s * (1 + 0.25 * hi)})`} data-obj="count">
      <circle r="15" fill="var(--surface)" stroke={WARN} strokeWidth="2.6" />
      <Txt x={0} y={7} s={19} w={900}>{String(n)}</Txt>
    </g>
  )
}
// a small "routes" mark (two arrows), drawn beside a multilayer switch
function RouteMark({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  const st = { fill: 'none', stroke: 'var(--text-primary)', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) scale(${s})`} data-obj="route mark">
      <circle r="11" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.8" />
      <path d="M -6 -3 L 5 -3 M 2 -6 L 5 -3 L 2 0" {...st} /><path d="M 6 3 L -5 3 M -2 0 L -5 3 L -2 6" {...st} />
    </g>
  )
}
// a polyline highlight (amber, solid or dashed), drawn to fraction p
function PathHi({ pts, p = 1, o = 1, dash, w = 8, glow = 0 }) {
  if (o <= 0.001 || p <= 0.001 || !pts || pts.length < 2) return null
  const d = dOf(partialPts(pts, clamp(p)))
  return (
    <g opacity={Math.min(1, o)} data-obj="path">
      {glow > 0.001 && <path d={d} fill="none" stroke={WARN} strokeWidth={w + 10} opacity={0.25 * glow} strokeLinecap="round" strokeLinejoin="round" />}
      <path d={d} fill="none" stroke={WARN} strokeWidth={w} opacity="0.55" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? '12 9' : undefined} />
    </g>
  )
}
// where a packet is, given legs [[cue, pts, dur, delay?], …] in order (the last started leg wins)
function legPos(A, legs) {
  let pos = null
  for (const [cue, pts, dur, delay = 0] of legs) {
    const s = A.since(cue) - delay
    if (s === -Infinity || s < 0 || Number.isNaN(s)) continue
    const q = s === Infinity ? 1 : clamp(A.reduced ? 1 : s / dur)
    pos = pointAlong(pts, q)
  }
  return pos
}
// per-line notes: entries [[line, text, cue], …]; a later entry REPLACES the earlier one on the same line (typed when it
// extends the old text, cross-faded otherwise)
function lineNotes(A, entries) {
  const lines = {}
  for (const [ln, text, cue] of entries) (lines[ln] = lines[ln] || []).push([text, cue])
  return Object.entries(lines).map(([ln, list]) => {
    let cur = -1
    list.forEach(([, cue], i) => { if (A.on(cue)) cur = i })
    if (cur < 0) return null
    return { ln: Number(ln), text: list[cur][0], k: A.p(list[cur][1], 0.6), prev: cur > 0 ? list[cur - 1][0] : null }
  }).filter(Boolean)
}
function NoteText({ x, y, n, s = 19, w = 600, anchor = 'start', o = 1, fill }) {
  if (o <= 0.001 || !n) return null
  if (n.prev && n.text.startsWith(n.prev)) return <Txt x={x} y={y} s={s} w={w} anchor={anchor} o={o} fill={fill}>{n.prev + typ(n.text.slice(n.prev.length), n.k)}</Txt>
  if (n.prev) {
    return (
      <g>
        <Txt x={x} y={y} s={s} w={w} anchor={anchor} o={o * (1 - n.k)} fill={fill}>{n.prev}</Txt>
        <Txt x={x} y={y} s={s} w={w} anchor={anchor} o={o * n.k} fill={fill}>{n.text}</Txt>
      </g>
    )
  }
  return <Txt x={x} y={y} s={s} w={w} anchor={anchor} o={o} fill={fill}>{typ(n.text, n.k * 1.4)}</Txt>
}
// phone two-line bottom lane: entries [[[line1, line2], cue], …]; fadeBy { cue: fade cue }
function PhoneNotes({ A, entries, fadeBy, at = [[270, 604], [270, 632]] }) {
  let cur = -1
  entries.forEach(([, cue], i) => { if (A.on(cue)) cur = i })
  if (cur < 0) return null
  const [lines, cue] = entries[cur]
  const prev = cur > 0 && !(fadeBy[entries[cur - 1][1]] && A.on(fadeBy[entries[cur - 1][1]])) ? entries[cur - 1][0] : null
  const k = A.p(cue, 0.5)
  const o = fadeBy[cue] ? 1 - A.p(fadeBy[cue], 0.4) : 1
  if (o <= 0.001) return null
  return (
    <g data-obj="phone notes">
      {lines.map((l, i) => {
        const pv = prev ? prev[i] : null
        if (pv === l) return <Txt key={i} x={at[i][0]} y={at[i][1]} s={19} w={700} o={o}>{l}</Txt>
        return (
          <g key={i}>
            {pv && <Txt x={at[i][0]} y={at[i][1]} s={19} w={700} o={o * (1 - k)}>{pv}</Txt>}
            <Txt x={at[i][0]} y={at[i][1]} s={19} w={700} o={o * k}>{pv ? l : typ(l, k * 1.5)}</Txt>
          </g>
        )
      })}
    </g>
  )
}
// phone (round 1): the campus drawings (tiers, tier-walk) 1.15× larger and lower, x' = 311 + (x − 337)·1.15,
// y' = 90 + (y − 120)·1.15 (Building A's outline starts at x 110, so the band labels keep the column on its left); the
// bottom lane under the building tags holds the notes
const PHONE_TIER = 'translate(311 90) scale(1.15) translate(-337 -120)'
const PHONE_NOTES = [[270, 616], [270, 641]]
const PHONE_BANDS = { core: [24, 97], dist: [24, 168], access: [24, 396] }
function PhoneBands({ o = 1, bold, p = 1 }) {
  if (o <= 0.001 || p <= 0.001) return null
  return (
    <g opacity={o} data-obj="band labels">
      {[['core', 'Core'], ['dist', 'Distribution'], ['access', 'Access']].map(([k, text]) => (
        <Txt key={k} x={PHONE_BANDS[k][0]} y={PHONE_BANDS[k][1]} s={19} w={bold === k ? 900 : 800} anchor="start" o={bold ? (bold === k ? 1 : 0.6) : 1}>{typ(text, p)}</Txt>
      ))}
    </g>
  )
}
// a highlight ring that grows and fades (KIT Ring wrapper on a cue)
const ringAt = (A, key, x, y, r = 30, delay = 0, color) => <Ring key={`${key}${x}${y}`} x={x} y={y} s={A.since(key) - delay} r={r} color={color} reduced={A.reduced} />

// ====================================================================================================================
// tier-stack (scene tiers)
// ====================================================================================================================
function TierStackScene({ A, P, scene }) {
  const V = scene.visual, t = A.t, b = A.b, R = A.reduced
  const G = tierGeo(P), N = G.nodes, fs = P ? 19 : 20
  const [hw, hh] = halfOf('switch', G.sw)

  // ---------- the set ----------
  const stackO = b === 0 ? mix(mix(0.35, 0.6, A.p('designs', 0.8)), 1, A.p('job', 0.8)) : 1
  const bandBold = b === 1 ? (A.on('bottom') ? 'access' : undefined) : b === 2 || b === 3 ? 'dist' : b === 4 ? 'core' : undefined
  const bandsO = b === 0 ? 0 : 1

  // ---------- b0: half-time ----------
  const pillO = b === 0 ? A.p('halfway', 0.45) * (1 - A.p('job', 0.6)) : 0
  const glyphs = V.halfway.glyphs[0]
  const gx = i => 576 + i * 32
  const felt = pulse(A, 'felt', 0.9)
  const settled = A.p('normal', 0.4)
  const bandTypeP = A.p('layers', 1.0)

  // ---------- nodes ----------
  const nodes = {}
  const nd = (id, o) => { nodes[id] = { ...(nodes[id] || {}), ...o } }
  const accessIds = ['AA1', 'AA2', 'AC1', 'AC2'], distIds = ['DA1', 'DA2', 'DC1', 'DC2']
  // b0
  nd('PC', { hi: pulse(A, 'users', 1.1) })
  nd('SRV', { hi: pulse(A, 'users', 1.1) })
  if (P) [...accessIds, ...distIds, 'C1', 'C2'].forEach(id => nd(id, { hi: pulse(A, 'threetier', 1.1) }))
  // b1
  if (b === 1) {
    accessIds.forEach(id => nd(id, { hi: Math.max(pulse(A, 'access', 0.9), 0.75 * span(A, 'closet', 'above', 0.4, 0.5)) }))
    nd('PC', { hi: pulse(A, 'plug', 1.0) })
    nd('SRV', { hi: pulse(A, 'plug', 1.0) })
    distIds.filter(id => id[1] === 'A').forEach(id => nd(id, { hi: pulse(A, 'above', 1.1) }))
  }
  // b2
  if (b === 2) {
    nd('DA1', { hi: 0.8 * span(A, 'pair', 'uplinks') })
    nd('DA2', { hi: 0.8 * span(A, 'pair', 'uplinks') })
    nd('AA1', { hi: pulse(A, 'under', 1.0) })
    nd('AA2', { hi: pulse(A, 'under', 1.0) })
  }
  // b3: shields (they stay to the end of the scene)
  const shieldO = pop(A, 'policy', 0.5)
  const routedK = since(A, 'routed')
  distIds.forEach(id => nd(id, { shield: shieldO, shieldHi: pulse(A, 'policy', 0.9) + pulse(A, 'rules5', 1.0) }))
  nd('DA1', { shieldHi: Math.max(pulse(A, 'policy', 0.9) + pulse(A, 'rules5', 1.0), b === 3 ? Math.max(routedK >= 0 ? bump(routedK - 0.7, 0.9) : 0, 0.8 * A.p('does', 0.4)) : 0) })
  // the VLAN variant: nurse → staff, one guest PC (b3); back to the nurse on b4's first cue
  const vlan = b === 3 ? A.p('vlan', 0.7) : b === 4 ? 1 - A.p('core', 0.6) : 0
  nd('PC', { lbl: Math.abs(1 - 2 * vlan) })
  // b4: core
  nd('C1', { hi: b === 4 ? 0.75 * A.p('pair5', 0.4) * (1 - A.p('slows', 0.6)) : 0 })
  nd('C2', { hi: b === 4 ? 0.75 * A.p('pair5', 0.4) * (1 - A.p('slows', 0.6)) : 0 })
  // b6: the doubled pairs
  if (b >= 6) ['DA2', 'DC2', 'C2'].forEach(id => nd(id, { hi: pulse(A, 'doubles', 1.2) }))

  // ---------- links ----------
  const links = {}
  const lk = (id, o) => { links[id] = { ...(links[id] || {}), ...o } }
  if (b === 1) {
    lk('AA1-DA1', { hi: A.p('uplink', 0.4) * (1 - A.p('#2', 0.3)) })
    lk('AA1-DA2', { hi: A.p('two', 0.4) })
  }
  const aUp = ['AA1-DA1', 'AA1-DA2', 'AA2-DA1', 'AA2-DA2']
  if (b === 2) aUp.forEach(id => lk(id, { hi: 0.8 * span(A, 'uplinks', 'under', 0.4, 0.6) }))

  // ---------- desktop notes (right lane) / phone notes (bottom lane) ----------
  const L = G.lane
  const notesD = []
  if (!P) {
    const accO = 1 - A.p('distribution', 0.4)
    lineNotes(A, V.notes.access).forEach(n => notesD.push({ y: L.access[n.ln - 1], n, o: accO }))
    const d2 = lineNotes(A, V.notes.distB2)
    const keep1 = 1 - A.p('core', 0.4)
    const d23 = 1 - A.p('policy', 0.4)
    d2.forEach(n => notesD.push({ y: L.dist[n.ln - 1], n, o: n.ln === 1 ? keep1 : d23 }))
    lineNotes(A, V.notes.distB3).forEach(n => notesD.push({ y: L.dist[n.ln - 1], n, o: 1 - A.p('core', 0.4) }))
    lineNotes(A, V.notes.core).forEach(n => notesD.push({ y: L.core[n.ln - 1], n, o: 1 - A.p('roads', 0.4) }))
  }

  // ---------- b1: padlock + the uplink arrow ----------
  const lockAt = [N.AA1[0] + (P ? 18 : 22), N.AA1[1] + 4]
  const lockO = A.p('limits', 0.4) * (1 - A.p('#2', 0.4))
  const lockShut = A.p('locked', 0.3)
  const upS = b === 1 ? since(A, 'uplink') : -1
  const upArrow = upS >= 0 && upS < 1.0 ? lerpPt([N.AA1[0], N.AA1[1] - hh - 4], [N.DA1[0], N.DA1[1] + hh + 4], clamp(upS / 0.8)) : null

  // ---------- b2: route marks + the four uplinks gathering into the pair ----------
  const routeO = A.p('route', 0.4, 0, backOut) * (1 - A.p('core', 0.4))
  const rm = id => [N[id][0] - hw + (P ? 2 : 4), N[id][1] + hh + (P ? 12 : 14)]
  const gS = b === 2 ? since(A, 'gathered') : -1
  const gatherDots = gS >= 0 && gS < 1.2 ? aUp.map(id => { const [a, c] = id.split('-'); return lerpPt(N[a], N[c], clamp(gS / 1.0)) }) : []

  // ---------- b3: groups + the routed arrow ----------
  const sepO = b === 3 ? A.p('separate', 0.5) : b === 4 ? 1 - A.p('core', 0.4) : 0
  const grp = P ? [[174, 452, 214, 490], [250, 452, 290, 490]] : [[194, 402, 266, 458], [294, 402, 366, 458]]
  const routedPts = [N.PC, N.AA1, N.DA1, N.AA2, N.GUEST]
  const routedP = b === 3 ? A.p('routed', 1.6, 0, x => x) : 0
  const routedO = b === 3 ? 1 : b === 4 ? 1 - A.p('core', 0.4) : 0

  // ---------- b4: the core packet ----------
  const pk1 = b === 4 ? legPos(A, [['between', [N.DA1, N.C1, N.DC1], 1.3], ['slows', [N.DA1, N.C1, N.DC1], 0.6]]) : null
  const pkO = b === 4 ? (A.on('slows') ? A.p('slows', 0.15) * (1 - A.p('slows', 0.3, 0.9)) : A.p('between', 0.2) * (1 - A.p('between', 0.3, 1.6))) : 0

  // ---------- b5–b6: roads ----------
  const roadsO = b >= 5 ? 1 : 0
  const RD = P
    ? { street: [60, 610], main: [165, 610], second: [270, 610], highway: [375, 610], drive: [458, 608], s: 0.62, word: at => [at[0], 641, 'middle'] }
    : { street: [704, 340], main: [704, 220], highway: [704, 100], drive: [830, 100], s: 0.65, second: [704, 262], word: at => [724, at[1] + 7, 'start'] }
  const rO = i => A.p(V.roads[i].cue, 0.45)
  const houseHi = pulse(A, 'house', 1.0)
  const lightsO = A.p('lights', 0.4)
  const closed = A.p('closure', 0.45)
  const detour = A.p('closure', 0.6, 0.4)
  const carS = since(A, 'travel')
  const carPos = carS >= 0 && !R ? lerpPt([N.C1[0] - 10, N.C1[1] - 4], [N.C2[0] + 10, N.C2[1] - 4], clamp(carS / 0.9)) : null
  const carO = carPos ? clamp((1.6 - carS) * 3) : 0
  const mainText = closed > 0.5 ? 'main road closed' : lightsO > 0.001 ? V.roads[1].more[0] : V.roads[1].text
  const mainTextP = closed > 0.5 ? 1 : lightsO > 0.001 && lightsO < 1 ? null : 1

  // phone (round 1): the campus is drawn 1.15× larger and lower (PHONE_TIER), with the band labels in the left column and
  // the notes / roads in the bottom lane under the building tags
  const diagram = (
    <>
      <TierStack P={P} t={t} reduced={R} o={stackO} nodes={nodes} links={links} bands={P ? 0 : bandsO} bandBold={bandBold}
        bandOutline={!P && b <= 1 ? A.p('threetier', 0.6) * (1 - A.p('bottom', 0.5)) : 0}
        blocks={{ A: { hi: pulse(A, 'campus', 1.2) + (b === 2 ? 0.8 * A.p('block', 0.5) : b === 3 ? 0.8 * (1 - A.p('policy', 0.5)) : 0), tagO: b === 0 ? A.p('buildings', 0.3) : 1, tagP: b === 0 ? A.p('buildings', 0.9) : 1 }, C: { hi: pulse(A, 'campus', 1.2), tagO: b === 0 ? A.p('buildings', 0.3) : 1, tagP: b === 0 ? A.p('buildings', 0.9, 0.3) : 1 } }}
        vlan={vlan} />
      {/* b1: padlock on a port of Building A's first access switch; the uplink arrow */}
      {lockO > 0.001 && <g opacity={lockO}>
        <StoryGlyph kind="padlock-open" x={lockAt[0]} y={lockAt[1]} s={0.7} o={1 - lockShut} />
        <StoryGlyph kind="padlock" x={lockAt[0]} y={lockAt[1]} s={0.7 * (1 + 0.25 * pulse(A, 'locked', 0.5))} o={lockShut} />
      </g>}
      {upArrow && <path d={`M ${upArrow[0]} ${upArrow[1] - 9} L ${upArrow[0] - 8} ${upArrow[1] + 5} L ${upArrow[0] + 8} ${upArrow[1] + 5} Z`} fill={WARN} stroke="var(--text-primary)" strokeWidth="1.4" opacity={clamp((1.0 - upS) * 4)} />}
      {b === 1 && ['AA1-DA1', 'AA1-DA2'].map(id => { const [a, c] = id.split('-'); const m = lerpPt(N[a], N[c], 0.5); return ringAt(A, 'two', m[0], m[1], 18) })}
      {/* b2: route marks on the distribution switches; the uplinks gathering */}
      {distIds.map(id => <RouteMark key={id} x={rm(id)[0]} y={rm(id)[1]} o={routeO} s={P ? 0.8 : 0.95} />)}
      {gatherDots.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="6" fill={WARN} stroke="var(--text-primary)" strokeWidth="1.2" opacity={clamp((1.2 - gS) * 4)} />)}
      {/* b3: the two VLAN groups and the routed arrow */}
      {sepO > 0.001 && grp.map((r, i) => <Hull key={i} rect={r} o={sepO} r={10} w={2} />)}
      <PathHi pts={routedPts} p={routedP} o={routedO * (routedP > 0 ? 1 : 0)} w={6} />
      {b === 3 && routedK >= 0 && routedK < 1.8 && (() => { const q = pointAlong(routedPts, clamp(routedK / 1.6)); return <Packet x={q[0]} y={q[1]} o={clamp((1.8 - routedK) * 5)} /> })()}
      {b === 3 && <Burst x={N.DA1[0] + hw - 2} y={N.DA1[1] - hh - 10} s={since(A, 'does')} r={16} reduced={R} />}
      {/* b4: a packet zips over the core */}
      {pk1 && <Packet x={pk1[0]} y={pk1[1]} o={clamp(pkO)} />}
      {carO > 0.001 && <g opacity={carO}><StoryGlyph kind="car" x={carPos[0]} y={carPos[1] - (P ? 14 : 18)} s={P ? 0.7 : 0.8} c={WARN} /></g>}
      {b === 6 && distIds.map(id => ringAt(A, 'dist2', N[id][0], N[id][1], 34))}
      {b === 6 && ['C1', 'C2'].map(id => ringAt(A, 'core2', N[id][0], N[id][1], 34))}
    </>
  )
  const aliasO = b === 2 ? A.p('agglayer', 0.5) : b === 3 ? 1 : b === 4 ? 1 - A.p('core', 0.4) : 0
  return (
    <g data-obj="tiers scene">
      {P ? <g transform={PHONE_TIER}>{diagram}</g> : diagram}
      {P
        ? <PhoneBands o={b === 0 ? stackO : 1} bold={bandBold} p={b === 0 ? bandTypeP : 1} />
        : b === 0 && bandTypeP > 0.001 && [['core', 'Core'], ['dist', 'Distribution'], ['access', 'Access']].map(([k, text]) => <Txt key={k} x={G.bands[k][0]} y={G.bands[k][1]} s={fs} w={800} anchor="start" o={stackO}>{typ(text, bandTypeP)}</Txt>)}
      {/* b2: the narration's alias for distribution (desktop: under the band label; phone: the bottom-lane note) */}
      {!P && <Txt x={G.bands.dist[0]} y={G.bands.dist[1] + 22} s={19} w={600} anchor="start" fill="var(--text-secondary)" o={aliasO}>{typ('aggregation', b === 2 ? A.p('agglayer', 0.8) : 1)}</Txt>}

      {/* b0: the halfway pill */}
      {pillO > 0.001 && (() => {
        const text = P && A.on('shapes') ? typ(V.halfway.pPill[0], 0.4 + 0.6 * A.p('shapes', 0.8)) : V.halfway.pill[0]
        const w = Math.round(mix(tw(V.halfway.pill[0], fs, 0.6), tw(P ? V.halfway.pPill[0] : V.halfway.pill[0], fs, 0.6), P ? A.p('shapes', 0.5) : 0) + 60)
        const cx = P ? 270 : 470, cy = 48
        const x0 = cx - w / 2
        return (
          <g opacity={pillO} data-obj="halfway">
            {(P ? felt + 0.8 * pulse(A, 'normal', 0.9) : 0) > 0.001 && <rect x={x0 - 6} y={cy - 22} width={w + 12} height={44} rx="22" fill={WARN} opacity={0.3 * (felt + pulse(A, 'normal', 0.9))} />}
            <rect x={x0} y={cy - 16} width={w} height={32} rx="16" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            <circle cx={x0 + 22} cy={cy} r="9" fill="none" stroke="var(--text-primary)" strokeWidth="2.4" />
            <path d={`M ${x0 + 22} ${cy - 9} A 9 9 0 0 1 ${x0 + 22} ${cy + 9} Z`} fill="var(--text-primary)" />
            <Txt x={x0 + 40} y={cy + 7} s={fs} w={800} anchor="start">{text}</Txt>
          </g>
        )
      })()}
      {!P && pillO > 0.001 && glyphs.map((k, i) => {
        const o = A.p('shapes', 0.35, i * 0.3, backOut)
        return o > 0.001 && <g key={k} opacity={pillO}><g transform={`translate(${gx(i)} ${48}) scale(${(0.55 + 0.1 * felt) * clamp(o, 0, 1.2)})`}><StoryGlyph kind={k} x={0} y={0} s={1} c={felt > 0.05 ? 'var(--text-primary)' : 'var(--text-secondary)'} /></g></g>
      })}
      {!P && pillO > 0.001 && <Check x={gx(4) + 34} y={48} s={0.7} o={settled * pillO} />}

      {/* desktop right-lane notes / phone bottom-lane notes */}
      {notesD.map(({ y, n, o }, i) => <NoteText key={i} x={L.x} y={y} n={n} o={o} />)}
      {P && <PhoneNotes A={A} entries={V.notesPhone} at={PHONE_NOTES} fadeBy={{ plug: 'distribution', two: 'distribution', multilayer: 'policy', aggregation: 'policy', agglayer: 'policy', block: 'policy', rules: 'core', fast: 'roads' }} />}

      {/* b5–b6: the roads analogy (desktop: the right lane at each band; phone: one row in the bottom lane, words beside) */}
      {roadsO > 0.001 && (
        <g data-obj="roads">
          <g opacity={rO(0)}>
            {houseHi > 0.001 && <circle cx={RD.street[0]} cy={RD.street[1] - 2} r={P ? 18 : 22} fill={WARN} opacity={0.3 * houseHi} />}
            <StoryGlyph kind="street" x={RD.street[0]} y={RD.street[1]} s={RD.s} />
            <Txt x={RD.word(RD.street)[0]} y={RD.word(RD.street)[1]} s={19} w={P ? 700 : 600} anchor={RD.word(RD.street)[2]}>{P ? V.roads[0].pText : typ(V.roads[0].text, A.p('streets', 0.6))}</Txt>
          </g>
          <g opacity={rO(1)}>
            <StoryGlyph kind="mainroad" x={RD.main[0]} y={RD.main[1]} s={RD.s} o={1 - 0.45 * closed} />
            {lightsO > 0.001 && [-9, -1].map((dy, i) => <circle key={dy} cx={RD.main[0] + 17.5 * RD.s} cy={RD.main[1] + dy * RD.s} r={3.2 * RD.s + 1} fill={i ? 'var(--success)' : WARN} opacity={lightsO * (1 - 0.6 * closed)} />)}
            {lightsO > 0.001 && <circle cx={RD.main[0] + 17.5 * RD.s} cy={RD.main[1] - 5 * RD.s} r={16} fill={WARN} opacity={0.3 * pulse(A, 'lights', 1.0)} />}
            {closed > 0.001 && <g opacity={closed}><XBadge x={RD.main[0] + 4} y={RD.main[1]} s={0.6} tone="neutral" /><circle cx={RD.main[0] + 4} cy={RD.main[1]} r={10.5} fill="none" stroke={WARN} strokeWidth="2.8" /></g>}
            {P
              ? <>
                <Txt x={RD.word(RD.main)[0]} y={RD.word(RD.main)[1]} s={19} w={700} anchor={RD.word(RD.main)[2]} o={1 - closed}>{V.roads[1].pText}</Txt>
                <Txt x={RD.word(RD.main)[0]} y={RD.word(RD.main)[1]} s={19} w={700} anchor={RD.word(RD.main)[2]} o={closed}>{V.closure.closed[0]}</Txt>
              </>
              : <>
                <Txt x={RD.word(RD.main)[0]} y={RD.word(RD.main)[1]} s={19} w={600} anchor={RD.word(RD.main)[2]} o={1 - closed}>{mainTextP == null ? V.roads[1].text + typ(V.roads[1].more[0].slice(V.roads[1].text.length), lightsO) : typ(mainText, A.p('main', 0.6))}</Txt>
                <Txt x={RD.word(RD.main)[0]} y={RD.word(RD.main)[1]} s={19} w={600} anchor={RD.word(RD.main)[2]} o={closed}>{V.roads[1].text + ' ' + V.closure.closed[0]}</Txt>
              </>}
          </g>
          <g opacity={rO(2)}>
            <StoryGlyph kind="highway" x={RD.highway[0]} y={RD.highway[1]} s={RD.s} />
            <Txt x={RD.word(RD.highway)[0]} y={RD.word(RD.highway)[1]} s={19} w={P ? 700 : 600} anchor={RD.word(RD.highway)[2]}>{P ? V.roads[2].pText : typ(V.roads[2].text, A.p('highway', 0.5))}</Txt>
            {(() => {
              const dO = A.p('driveways', 0.4)
              if (dO <= 0.001) return null
              const [dx, dy] = RD.drive
              return <g opacity={dO}><StoryGlyph kind="driveway" x={dx} y={dy} s={0.8} /><XBadge x={dx + (P ? 12 : 16)} y={dy - 10} s={0.5} tone="neutral" /></g>
            })()}
          </g>
          {/* b6: the second main road and the detour */}
          {detour > 0.001 && (
            <g opacity={detour} data-obj="detour">
              <circle cx={RD.second[0]} cy={RD.second[1] - 2} r={P ? 18 : 22} fill={WARN} opacity={0.12 + 0.2 * pulse(A, 'detour', 1.0)} />
              <StoryGlyph kind="mainroad" x={RD.second[0]} y={RD.second[1]} s={RD.s} />
              <Txt x={RD.word(RD.second)[0]} y={RD.word(RD.second)[1]} s={19} w={P ? 700 : 600} anchor={RD.word(RD.second)[2]}>{P ? 'second' : typ(V.closure.second[0], A.p('closure', 0.8, 0.4))}</Txt>
              {P
                ? <path d={`M ${RD.main[0] + 20} ${RD.main[1] - 2} Q ${(RD.main[0] + RD.second[0]) / 2} ${RD.main[1] - 12} ${RD.second[0] - 22} ${RD.second[1] - 2}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round" />
                : <path d={`M ${RD.main[0] - 18} ${RD.main[1] + 6} Q ${RD.main[0] - 34} ${(RD.main[1] + RD.second[1]) / 2 + 4} ${RD.second[0] - 18} ${RD.second[1] + 2}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" />}
              {P
                ? <path d={`M ${RD.second[0] - 22} ${RD.second[1] - 2} l -8 -5 m 8 5 l -9 3`} fill="none" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round" />
                : <path d={`M ${RD.second[0] - 18} ${RD.second[1] + 2} l -2 -11 m 2 11 l -10 -5`} fill="none" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" />}
              <Check x={P ? RD.second[0] + 30 : 904} y={P ? RD.second[1] : RD.second[1] - 2} s={(P ? 0.5 : 0.6) * (1 + 0.3 * pulse(A, 'detour', 0.6))} o={A.p('detour', 0.4)} />
            </g>
          )}
        </g>
      )}

      {/* b6: where the picture breaks */}
      <Tag x={P ? 270 : 690} y={P ? 48 : 440} anchor={P ? 'middle' : 'start'} text={V.notRoads[0]} tone="warn" s={fs} o={A.p('breaks', 0.45)} />
    </g>
  )
}

// ====================================================================================================================
// tier-walk (scene tier-walk)
// ====================================================================================================================
function TierWalkScene({ A, P, scene }) {
  const V = scene.visual, t = A.t, b = A.b, R = A.reduced
  const G = tierGeo(P), N = G.nodes, fs = P ? 19 : 20
  const [hw, hh] = halfOf('switch', G.sw)
  const distIds = ['DA1', 'DA2', 'DC1', 'DC2']

  const nodes = {}
  const nd = (id, o) => { nodes[id] = { ...(nodes[id] || {}), ...o } }
  const links = {}
  const lk = (id, o) => { links[id] = { ...(links[id] || {}), ...o } }
  distIds.forEach(id => nd(id, { shield: 1 }))

  // ---------- b0–b2: the packet's walk ----------
  const legs = [
    ['frame', [N.PC, N.AA1], 0.8],
    ['up', [N.AA1, N.DA1], 0.9],
    ['core', [N.DA1, N.C1], 0.9],
    ['across', [N.C1, N.DC1], 1.2],
    ['down', [N.DC1, N.AC1, N.SRV], 1.5],
  ]
  const walkPos = b <= 2 ? (legPos(A, legs) || (A.on('packet') ? N.PC : null)) : null
  const walkO = b <= 2 ? pop(A, 'packet', 0.4) * (b === 2 ? 1 - A.p('count', 0.4) : 1) : 0
  if (b === 0) {
    nd('PC', { hi: 0.8 * span(A, 'nurse', 'frame', 0.4, 0.6) })
    nd('SRV', { hi: 0.8 * span(A, 'file', 'frame', 0.4, 0.6) })
    nd('AA1', { hi: 0.8 * A.p('closet', 0.4) })
  }
  if (b === 1) {
    nd('AA1', { hi: 0.8 * (1 - A.p('up', 0.5)) })
    nd('DA1', { shieldHi: pulse(A, 'policy', 1.0) })
    lk('AA1-DA1', { hi: span(A, 'up', 'core', 0.3, 0.6) })
  }
  if (b === 2) nd('DC1', { hi: pulse(A, 'passes', 1.0) })
  const routedChip = b === 1 ? A.p('routes', 0.4) * (1 - A.p('core', 0.4)) : 0
  const policyChk = b === 1 ? pop(A, 'policy', 0.4) * (1 - A.p('core', 0.4)) : 0
  const streak = b === 1 ? pulse(A, 'speed', 1.2) : 0
  const atServer = b === 2 ? A.p('down', 0.4, 1.4) * (1 - A.p('count', 0.4)) : 0
  // numbers 1–5 on the path's switches (0.5 s apart from "count")
  const countIds = ['AA1', 'DA1', 'C1', 'DC1', 'AC1']
  const numO = i => (b === 2 ? A.p('count', 0.3, i * 0.5, backOut) : b === 3 ? 1 - A.p('break', 0.4) : 0)
  const fiveP = V.fivePill
  const fiveO = b === 2 ? A.p('five', 0.45) : b === 3 ? 1 - A.p('break', 0.4) : 0
  const predK = b === 2 ? A.p('predictable', 0.8) : b === 3 ? 1 : 0

  // ---------- b3–b4: a distribution switch dies ----------
  const deadD = b === 3 ? A.p('dies', 0.35) : b === 4 ? 1 : b === 5 ? 1 - A.p('layer', 0.6) : 0
  const daLinks = ['AA1-DA1', 'AA2-DA1', 'DA1-C1', 'DA1-C2', 'DA1-DA2']
  nd('DA1', { dead: deadD, shield: 1 - deadD })
  daLinks.forEach(id => lk(id, { grey: deadD }))
  if (b === 3) {
    nd('PC', { q: A.p('nurses', 0.35, 0, backOut) })
    lk('AA1-DA1', { hi: 0.6 * pulse(A, 'think', 1.4) })
    lk('AA1-DA2', { hi: pulse(A, 'think', 1.4) })
  }
  if (b === 4) {
    nd('PC', { q: 1 - A.p('barely', 0.3) })
    lk('AA1-DA2', { hi: Math.max(0.8 * A.p('second', 0.4) * (1 - A.p('path', 0.5)), pulse(A, 'uplinks', 0.9)) })
    lk('AA1-DA1', { hi: 0.5 * pulse(A, 'uplinks', 0.9) })
    nd('DA2', { hi: 0.8 * A.p('surviving', 0.4) * (1 - A.p('path', 0.5)) })
  }
  const pcChk = b === 4 ? pop(A, 'barely', 0.4) * (1 - A.p('path', 0.4)) : 0
  const gwChip = b === 4 ? A.p('gateway', 0.35) : 0
  const gwHop = b === 4 ? A.p('gateway', 0.9, 0.3) : 0
  const gwY = (N.DA1[1] + N.AA1[1]) / 2
  const gwAt = [mix(N.DA1[0], N.DA2[0], gwHop), gwY - 26 * bump(gwHop, 1)]
  const sendsP = b === 4 ? A.p('sends', 0.8) * (1 - A.p('path', 0.4)) : 0
  const spareLegs = [N.PC, N.AA1, N.DA2, N.C1, N.DC1, N.AC1, N.SRV]
  const spareK = b === 4 ? since(A, 'path') : -1
  const sparePkt = spareK >= 0 && spareK < 2.9 ? pointAlong(spareLegs, clamp(spareK / 2.4)) : null
  const spareHi = b === 4 ? Math.max(A.p('path', 2.4, 0, x => x) * (1 - A.p('uplinks', 0.4)), pulse(A, 'spare', 1.4)) : 0
  const spareChk = b === 4 ? A.p('path', 0.4, 2.4) : 0

  // ---------- b5: a core switch dies ----------
  const deadC = b === 5 ? A.p('fails', 0.35) : b === 6 ? 1 - A.p('exception', 0.6) : 0
  const c1Links = ['DA1-C1', 'DA2-C1', 'DC1-C1', 'DC2-C1', 'C1-C2']
  nd('C1', { dead: deadC })
  c1Links.forEach(id => lk(id, { grey: Math.max(deadC, links[id]?.grey || 0) }))
  if (b === 5) {
    nd('C2', { hi: 0.8 * A.p('other', 0.4) * (1 - A.p('pairs', 0.4, 1)) })
    ;['DA1-C2', 'DA2-C2', 'DC1-C2', 'DC2-C2'].forEach(id => lk(id, { hi: 0.8 * A.p('other', 0.5) * (1 - A.p('pairs', 0.4, 1)) }))
  }
  const noSingleO = b === 5 ? A.p('single', 0.45) : b === 6 ? 1 - A.p('exception', 0.4) : 0

  // ---------- b6: the access switch is a SPOF; important devices get two cables ----------
  if (b === 6) {
    nd('AA1', { hi: 0.85 * A.p('exception', 0.5) })
    nd('PC', { hi: pulse(A, 'devices', 1.0) })
    nd('SRV', { hi: 0.8 * A.p('important', 0.4) })
  }
  const spofO = b === 6 ? A.p('spof6', 0.45) : b === 7 ? 1 - A.p('pol7', 0.4) : 0
  const twoP = b === 6 ? A.p('two', 0.9) : b >= 7 ? 1 : 0
  lk('SRV-AC2', { o: twoP > 0 ? 1 : 0, p: twoP, dashed: true })
  const twoChk = b === 6 ? pop(A, 'two', 0.4, 0) * A.p('two', 0.2, 0.9) : 0

  // ---------- b7: why policy sits at distribution ----------
  if (b === 7) {
    distIds.forEach(id => nd(id, { shieldHi: pulse(A, 'pol7', 1.0) + 0.85 * A.p('enters', 0.5) }))
    ;['C1', 'C2'].forEach(id => nd(id, { shieldGhost: A.p('whole', 0.45) * (1 - A.p('enters', 0.5)) }))
  }
  const workO = b === 7 ? A.p('work', 0.4) * (1 - A.p('own', 0.4, 1.2)) : 0
  const ownO = b === 7 ? A.p('own', 0.5) : 0
  const crossO = b === 7 ? A.p('whole', 0.5) : 0
  const costO = b === 7 ? A.p('cost', 0.45) : 0
  const carryChk = b === 7 ? pop(A, 'carries', 0.4) : 0
  // round 1: every packet stops ~2 s after "whole" so "slows every packet" reads against a still picture; the
  // building's own packets move again on "enters" (rules at the edges), the campus crossers zip on "carries"
  const freezeAt = 2
  const ownTime = (() => {
    if (R) return 0.4
    const sO = Math.max(0, since(A, 'own')), sF = since(A, 'whole') - freezeAt, sE = since(A, 'enters')
    if (!(sF > 0)) return sO
    return sO - (sE > 0 ? sF - sE : sF)
  })()
  const loopPkts = (pts, speed, n, phase = 0) => Array.from({ length: n }, (_, k) => pointAlong(pts, (((ownTime * speed + phase + k / n) % 1) + 1) % 1))
  const ownPkts = ownO > 0.001 ? [...loopPkts([N.AA1, N.DA1, N.AA2], 0.35, 2), ...loopPkts([N.AA2, N.DA2, N.AA1], 0.35, 2, 0.25)] : []
  // round 2: the campus crossers drive up to the core and QUEUE there (stopped by +2 s, at the ghost shields), then zip
  // on "carries"
  const crossPkts = (() => {
    if (crossO <= 0.001) return []
    const sW = since(A, 'whole'), sC = since(A, 'carries')
    const k = R ? 1 : clamp(sW / freezeAt)
    const ease = 1 - (1 - k) ** 3
    return [[N.DA1, N.C1, N.DC1], [N.DC2, N.C2, N.DA2]].flatMap(pts => [[0.12, 0.46], [0.02, 0.37]].map(([q0, q1]) => {
      const q = mix(q0, q1, ease) + (sC >= 0 && !R ? sC * 0.55 : 0)
      return pointAlong(pts, q % 1)
    }))
  })()

  // ---------- b8: three payoffs ----------
  const payO = b === 8 ? A.p('three', 0.45) : 0
  const payDots = [A.p('adding', 0.3), A.p('stays', 0.3), A.p('look', 0.3)]
  const ghostO = b === 8 ? A.p('adding', 1.0) * (1 - A.p('block', 0.6, 1.0)) * (1 - 0.6 * pulse(A, 'block', 0.5)) : 0
  if (b === 8) {
    nd('AA2', { dead: A.p('stays', 0.35) })
    nd('C1', { hi: pulse(A, 'slow', 1.0) })
    nd('C2', { hi: pulse(A, 'slow', 1.0) })
  }
  const bA = G.blocks.A
  const containO = b === 8 ? A.p('stays', 0.6, 0.3) : 0
  const chipO = b === 8 ? A.p('look', 0.4) : 0

  // ---------- pieces ----------
  const lane = G.lane
  const notesAt = P ? PHONE_NOTES : null
  const diagram = (
    <>
        <TierStack P={P} t={t} reduced={R} nodes={nodes} links={links} ghostBlock={P ? 0 : ghostO} bands={P ? 0 : 1}
          blocks={{ A: { ring: b === 8 ? A.p('stays', 0.4) : 0, hi: b === 8 ? Math.max(0.6 * containO * (1 - A.p('look', 0.5)), pulse(A, 'bldg', 1.1)) : 0 } }} />

        {/* b0–b2: the packet */}
        {walkPos && <Packet x={walkPos[0]} y={walkPos[1]} o={walkO} s={1 + 0.15 * pulse(A, 'packet', 0.5)} />}
        {walkPos && streak > 0.001 && [-6, 0, 6].map(dy => <line key={dy} x1={walkPos[0] - 20} y1={walkPos[1] + dy} x2={walkPos[0] - 20 - 36 * streak} y2={walkPos[1] + dy} stroke={WARN} strokeWidth="2.4" strokeLinecap="round" opacity={streak} />)}
        {walkPos && routedChip > 0.001 && <Lt x={P ? walkPos[0] - 18 : walkPos[0]} y={P ? walkPos[1] + 7 : walkPos[1] - 18} anchor={P ? 'end' : 'middle'} s={fs} w={800} o={routedChip}>{V.routed[0] + (policyChk > 0.3 ? ' ✓' : '')}</Lt>}
        {b === 1 && <Burst x={N.DA1[0] + hw - 2} y={N.DA1[1] - hh - 10} s={since(A, 'policy')} r={16} reduced={R} />}
        <Check x={N.SRV[0] + (P ? 28 : 34)} y={N.SRV[1] - 20} s={0.7} o={atServer} />
        {countIds.map((id, i) => <NumDisc key={id} x={N[id][0]} y={N[id][1]} n={V.count[i]} o={numO(i)} s={P ? 0.9 : 1} hi={id === 'C1' ? pulse(A, 'core3', 0.9) : 0} />)}
        {/* b4: the gateway hop + the spare path */}
        {sendsP > 0.001 && <line x1={N.PC[0] + 10} y1={N.PC[1] - 20} x2={mix(N.PC[0] + 10, gwAt[0], sendsP)} y2={mix(N.PC[1] - 20, gwAt[1] + 14, sendsP)} stroke="var(--text-primary)" strokeWidth="2.2" strokeDasharray="6 5" />}
        {gwChip > 0.001 && <Tag x={gwAt[0]} y={gwAt[1]} text={V.gateway[0]} s={19} o={gwChip * (1 - (b === 4 ? A.p('uplinks', 0.4) : 0))} />}
        <PathHi pts={spareLegs} p={b === 4 ? A.p('path', 2.4, 0, x => x) : 0} o={spareHi > 0.001 ? clamp(spareHi + 0.4 * A.p('path', 0.4) * (1 - A.p('uplinks', 0.4))) : 0} w={6} />
        {sparePkt && <Packet x={sparePkt[0]} y={sparePkt[1]} o={clamp((2.9 - spareK) * 4)} />}
        <Check x={N.PC[0] + (P ? 26 : 34)} y={N.PC[1] - 22} s={0.65} o={pcChk} />
        <Check x={N.SRV[0] + (P ? 28 : 34)} y={N.SRV[1] - 20} s={0.7} o={spareChk * (1 - A.p('uplinks', 0.4))} />
        {b === 4 && ['AA1-DA1', 'AA1-DA2'].map(id => { const [a, c] = id.split('-'); const m = lerpPt(N[a], N[c], 0.5); return ringAt(A, 'uplinks', m[0], m[1], 18) })}
        {b === 4 && (() => { const m = lerpPt(N.AA1, N.DA2, 0.5); return <Burst x={m[0]} y={m[1]} s={since(A, 'habit')} r={20} reduced={R} /> })()}
        {b === 4 && <Check x={lerpPt(N.AA1, N.DA2, 0.5)[0] + 6} y={lerpPt(N.AA1, N.DA2, 0.5)[1]} s={0.6} o={span(A, 'habit', 'spare', 0.3, 0.6)} />}

        {/* b5: pairs */}
        {b === 5 && [['DA1', 'DA2'], ['DC1', 'DC2'], ['C1', 'C2']].map(([a, c], i) => { const m = lerpPt(N[a], N[c], 0.5); return ringAt(A, 'pairs', m[0], m[1], P ? 44 : 60, i * 0.25) })}
        {/* b6: SPOF tag + the second server cable */}
        {b === 6 && ringAt(A, 'exception', N.AA1[0], N.AA1[1], 40, 0, WARN)}
        <Check x={N.AC2[0] + (P ? 10 : 18)} y={N.SRV[1] + 4} s={0.6} o={twoChk} />
        {/* b7: own-building packets, campus crossers, the check stopwatch */}
        {ownPkts.map((p, i) => <Packet key={`o${i}`} x={p[0]} y={p[1]} o={ownO} s={0.75} />)}
        {crossPkts.map((p, i) => <Packet key={`c${i}`} x={p[0]} y={p[1]} o={crossO} s={0.75} />)}
        {workO > 0.001 && (
          <g opacity={workO} data-obj="check">
            <Packet x={P ? N.DA1[0] + 6 : N.DA1[0] - hw - 10} y={P ? N.DA1[1] - 32 : N.DA1[1] - hh - 16} s={0.8} />
            <StoryGlyph kind="stopwatch" x={P ? N.DA1[0] - 16 : N.DA1[0] - hw - 10} y={P ? N.DA1[1] - 34 : N.DA1[1] - hh - 44} s={0.75} />
            {!P && <Txt x={N.DA1[0] - hw - 30} y={N.DA1[1] - hh - 37} s={fs} w={800} anchor="end">{V.check[0]}</Txt>}
          </g>
        )}
        <Check x={N.C2[0] + hw + (P ? 22 : 30)} y={N.C2[1] + 2} s={0.65} o={carryChk} />
        {b === 8 && <Hull rect={[bA[0] - 10, bA[1] - 10, bA[2] + 10, bA[3] + 10]} o={containO * (1 - 0.3 * A.p('look', 0.5))} r={22} c="var(--text-primary)" glow={pulse(A, 'bldg', 1.1)} />}
        {b === 8 && ringAt(A, 'floor', N.AA2[0], N.AA2[1], 40)}
        {b === 8 && ['C1', 'C2'].map(id => ringAt(A, 'slow', N[id][0], N[id][1], 36))}
    </>
  )
  return (
    <g data-obj="tier walk scene">
      {P ? <g transform={PHONE_TIER}>{diagram}</g> : diagram}
      {P && <PhoneBands />}
      {P
        ? <g opacity={fiveO}>
          <Tag x={270} y={622} text={predK > 0.5 ? fiveP.p[1][0] : fiveP.p[0][0]} s={19} />
          <Check x={270 + tw(fiveP.p[1][0], 19) / 2 + 34} y={620} s={0.65} o={A.p('predictable', 0.4, 0.4)} />
        </g>
        : <g opacity={fiveO}>
          <Tag x={lane.x} y={300} anchor="start" text={fiveP.d[0][0]} s={19} />
          <Txt x={lane.x} y={334} s={19} w={600} anchor="start">{typ(fiveP.d[1][0][1], predK)}</Txt>
          <Txt x={lane.x} y={358} s={19} w={600} anchor="start">{typ(fiveP.d[1][0][2], predK * 2 - 1)}</Txt>
          <Check x={lane.x + 152} y={294} s={0.65} o={A.p('predictable', 0.4, 0.6)} />
        </g>}
      {P
        ? <g opacity={noSingleO}>{V.noSingle[0].map((l, i) => <Txt key={i} x={notesAt[i][0]} y={notesAt[i][1]} s={19} w={700}>{typ(l, A.p('single', 0.8) * 2 - i)}</Txt>)}</g>
        : <g opacity={noSingleO}>{V.noSingle[0].map((l, i) => <Txt key={i} x={lane.x} y={lane.dist[i]} s={19} w={600} anchor="start">{typ(l, A.p('single', 0.8) * 2 - i)}</Txt>)}</g>}
      <Tag x={P ? 270 : lane.x} y={P ? 618 : lane.access[0]} anchor={P ? 'middle' : 'start'} lines={V.accessSpof[0]} tone="warn" s={19} o={spofO} />
      <Tag x={P ? 270 : lane.x} y={P ? 622 : 92} anchor={P ? 'middle' : 'start'} text={V.slows[0]} tone="warn" s={19} o={costO} />
      {/* b8: three payoffs */}
      {payO > 0.001 && (
        <g opacity={payO} data-obj="payoffs">
          <Txt x={P ? 24 : 700} y={P ? 632 : 440} s={fs} w={800} anchor="start">{typ(V.payoffs[0], A.p('three', 0.6))}</Txt>
          {payDots.map((k, i) => <circle key={i} cx={(P ? 24 : 700) + tw(V.payoffs[0], fs, 0.6) + 18 + i * 22} cy={(P ? 632 : 440) - 7} r="7" fill={k > 0.5 ? WARN : 'none'} stroke="var(--text-primary)" strokeWidth="2" />)}
        </g>
      )}
      <FourQs P={P} chip={3} o={chipO} hi={pulse(A, 'look', 1.0)} />
      {/* phone: the ghost Building D sits in the bottom lane (outside the enlarged campus) */}
      {P && ghostO > 0.001 && <g opacity={ghostO} data-obj="ghost block"><rect x="400" y="604" width="110" height="44" rx="12" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" />{[428, 482].map(x => <Dev key={x} type="switch" x={x} y={626} s={0.42} ghost={1} />)}</g>}
      {P && workO > 0.001 && <Txt x={24} y={212} s={fs} w={800} anchor="start" o={workO}>{V.check[0]}</Txt>}
    </g>
  )
}

// ====================================================================================================================
// collapsed-core (scene collapsed)
// ====================================================================================================================
function CollapsedScene({ A, P, scene }) {
  const V = scene.visual, t = A.t, b = A.b, R = A.reduced
  const G = tierGeo(P), N = G.nodes, fs = P ? 19 : 20
  const GF = tierGeo(P, 'floors')
  const [hw] = halfOf('switch', G.sw)
  const lane = G.lane
  const SL = shapeLayouts(P)

  // ---------- stage opacities ----------
  const campusO = b <= 1 ? 1 : b === 2 ? 1 - A.p('three', 0.6) : 0
  const floorsStackO = b === 2 ? A.p('three', 0.6) : b === 3 ? 1 - A.p('today', 0.6) : 0
  const todayO = b === 3 ? A.p('today', 0.6) : b === 4 ? 1 - A.p('outgrow', 0.6) : 0
  const growO = b === 4 ? A.p('outgrow', 0.6) : 0

  // ---------- b0 ----------
  const cOut = b === 0 ? 1 - A.p('single', 0.7) : 0
  const nodes = {}
  const nd = (id, o) => { nodes[id] = { ...(nodes[id] || {}), ...o } }
  ;['DC1', 'DC2', 'AC1', 'AC2', 'SRV'].forEach(id => nd(id, { o: cOut }))
  const coreLinks = ['DA1-C1', 'DA1-C2', 'DA2-C1', 'DA2-C2', 'DC1-C1', 'DC1-C2', 'DC2-C1', 'DC2-C2']
  const links = {}
  if (b === 0) coreLinks.forEach(id => { links[id] = { hi: pulse(A, 'join', 1.2) } })
  if (b === 0) ['C1', 'C2'].forEach(id => nd(id, { hi: 0.35 * pulse(A, 'itself', 1.0) }))
  if (b === 0) ['DA1', 'DA2', 'AA1', 'AA2'].forEach(id => nd(id, { hi: 0.7 * span(A, 'block', 'nothing', 0.4, 0.6) }))
  const fortyO = b === 0 ? A.p('forty', 0.45) * (P ? 1 - A.p('nothing', 0.4) : 1) : b === 1 ? 1 - A.p('collapse', 0.4) : 0
  const needsO = b === 0 ? pop(A, 'needs', 0.4) * (1 - A.p('single', 0.4)) : 0
  const nothingO = b === 0 ? A.p('nothing', 0.45) : b === 1 ? 1 - A.p('collapse', 0.4) : 0

  // ---------- b1 ----------
  const collapsed = b === 0 ? 0 : b === 1 ? A.p('collapse', 2.2, 0, x => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2)) : 1
  const mergeK = b === 0 ? 0 : b === 1 ? A.p('merge', 0.6) : 1
  if (b === 1) {
    ;['C1', 'C2'].forEach(id => nd(id, { hi: 0.85 * A.p('redundant', 0.4) * (1 - A.p('access', 0.5)) }))
    ;['AA1-DA1', 'AA1-DA2', 'AA2-DA1', 'AA2-DA2'].forEach(id => { links[id] = { hi: pulse(A, 'access', 1.2) } })
  }
  const extrasO = b === 1 ? A.p('routers', 0.5) : b === 2 ? 1 - A.p('brightwater', 0.5) : 0
  nd('XS', { o: b === 1 ? A.p('servers', 0.5) : 1 })
  const xLbl = P
    ? { XR: [N.XR[0], N.XR[1] + 40], XF: [N.XF[0], N.XF[1] + 38], XS: [N.XS[0], N.XS[1] + 44] }
    : { XR: [N.XR[0] + 34, N.XR[1] + 7, 'start'], XF: [N.XF[0] + 36, N.XF[1] + 7, 'start'], XS: [N.XS[0] + 30, N.XS[1] + 7, 'start'] }
  const twoTierO = b === 1 ? A.p('twotier', 0.45) : b === 2 ? 1 - A.p('brightwater', 0.4) : 0
  const ctK = b === 1 ? A.p('collapsed', 0.5) : 1

  // band labels (drawn here so the merge can wait for its own word)
  const bandsO = P ? (b <= 1 ? 1 : b === 2 ? 1 - A.p('brightwater', 0.5) : 0) : campusO
  const blockTag = b === 2 ? (A.on('brightwater') ? typ(V.floors.name[0], A.p('brightwater', 0.7)) : V.buildings[0]) : V.buildings[0]

  // ---------- b2: Brightwater's three floors (floors variant) ----------
  const fnodes = {}
  const fl = (id, o) => { fnodes[id] = { ...(fnodes[id] || {}), ...o } }
  ;['F1', 'F2', 'F3'].forEach((id, i) => fl(id, { lbl: b === 2 ? A.p('floors', 0.4, i * 0.3) : 1 }))
  fl('R1', { o: b === 2 ? A.p('r1', 0.45) : 1 })
  fl('REC', { o: b === 2 ? A.p('records', 0.45) : 1 })
  const pairHi = b === 2 ? Math.max(0.85 * A.p('two', 0.4) * (1 - A.p('closet', 0.6, 0.6)), pulse(A, 'pair2', 1.2)) : 0
  fl('P1', { hi: pairHi })
  fl('P2', { hi: pairHi })
  const flinks = {}
  ;[['F1-P1', 0], ['F1-P2', 1], ['F2-P1', 2], ['F2-P2', 3], ['F3-P1', 4], ['F3-P2', 5]].forEach(([id, i]) => {
    flinks[id] = { o: 1, p: b === 2 ? A.p('uplink', 0.5, i * 0.18) : 1, hi: b === 2 ? pulse(A, 'pair2', 1.2) : 0 }
  })
  flinks['R1-P2'] = { p: b === 2 ? A.p('r1', 0.5) : 1, hi: b === 2 ? pulse(A, 'pair2', 1.2) : 0 }
  flinks['REC-P2'] = { p: b === 2 ? A.p('records', 0.5) : 1, hi: b === 2 ? pulse(A, 'pair2', 1.2) : 0 }
  // b3: one pair switch fails; every floor keeps its second uplink
  const p1Dead = b === 3 ? A.p('fail', 0.35) : 0
  fl('P1', { dead: p1Dead })
  if (b === 3) ['F1-P1', 'F2-P1', 'F3-P1', 'P1-P2'].forEach(id => { flinks[id] = { ...(flinks[id] || {}), grey: p1Dead } })
  if (b === 3) ['F1-P2', 'F2-P2', 'F3-P2'].forEach(id => { flinks[id] = { ...(flinks[id] || {}), hi: 0.7 * A.p('online', 0.4) * (1 - A.p('today', 0.4)) } })
  const onlineO = b === 3 ? pop(A, 'online', 0.4) : 0
  const closetO = b === 2 ? A.p('two', 0.4) : 1 - A.p('fail', 0.3)

  // ---------- b3: today's clinic ----------
  const TD = SL.today
  const tdNodes = {
    SW1: { hi: b === 3 ? 0.85 * A.p('sw1acc', 0.4) * (1 - A.p('routing', 0.5)) : 0 },
    AnnexSW: { hi: b === 3 ? 0.85 * A.p('annex', 0.4) * (1 - A.p('routing', 0.5)) : 0 },
    R1: { hi: b === 3 ? 0.85 * A.p('routing', 0.4) * (1 - A.p('do', 0.5, 0.6)) : 0 },
  }
  const tdTag = TD.tags
  const settle = pulse(A, 'do', 0.9)

  // ---------- b4: outgrowing it ----------
  const DM = SL.diamond
  const dn = {
    b1: { o: b === 4 ? A.p('outgrow', 0.5) : 0, lbl: 1 - A.p('four4', 0.4) },
    b2: { o: A.p('second', 0.5), lbl: 1 - A.p('four4', 0.4) },
    b3: { o: A.p('four4', 0.5), lbl: 0 },
    b4: { o: A.p('four4', 0.5, 0.25), lbl: 0 },
    core: { o: pop(A, 'core4', 0.5), lbl: A.p('core4', 0.4, 0.4), hi: pulse(A, 'predictable', 1.0) },
  }
  const meshIds = ['b1-b2', 'b1-b3', 'b1-b4', 'b2-b3', 'b2-b4', 'b3-b4']
  const meshFade = 1 - A.p('core4', 0.6)
  const dl = {}
  meshIds.forEach((id, i) => {
    const p = id === 'b1-b2' ? A.p('linked', 0.6) : A.p('mesh', 0.45, (i - 1) * 0.15)
    dl[id] = { p, o: meshFade, hi: pulse(A, 'six', 1.1) }
  })
  ;['b1', 'b2', 'b3', 'b4'].forEach(k => { dl[`${k}-core`] = { o: 0 } })
  const meshTag = A.on('climbs') ? V.grow.mesh[2][0] : A.on('six') ? V.grow.mesh[1][0] : V.grow.mesh[0][0]
  const meshTagO = b === 4 ? A.p('mesh', 0.4) * (1 - A.p('core4', 0.4)) : 0
  const tiersO = b === 4 ? A.p('predictable', 0.45) : 0
  const coreAt = snPoint(DM, 'core')

  return (
    <g data-obj="collapsed scene">
      {/* the campus (b0–b2) */}
      <TierStack P={P} t={t} reduced={R} o={campusO} nodes={nodes} links={links} bands={0} collapsed={collapsed}
        blocks={{ A: { hi: b === 0 ? 0.8 * span(A, 'block', 'nothing', 0.4, 0.6) : 0, tag: blockTag, o: P && b === 2 ? 1 - A.p('brightwater', 0.5) : 1 }, C: { o: cOut } }}
        extras={extrasO} />
      {bandsO > 0.001 && (() => {
        const B = G.bands
        return (
          <g opacity={bandsO} data-obj="band labels">
            <Txt x={B.core[0]} y={B.core[1]} s={fs} w={800} anchor="start" o={1 - mergeK}>Core</Txt>
            <Txt x={B.dist[0]} y={B.dist[1]} s={fs} w={800} anchor="start" o={1 - mergeK}>Distribution</Txt>
            <Txt x={B.access[0]} y={B.access[1]} s={fs} w={800} anchor="start">Access</Txt>
            {V.merged[0].map((l, i) => <Txt key={i} x={B.merged[i][0]} y={B.merged[i][1]} s={fs} w={800} anchor="start" o={mergeK}>{l}</Txt>)}
          </g>
        )
      })()}
      {campusO > 0.001 && extrasO > 0.001 && V.attach.map(([text], i) => {
        const id = ['XR', 'XF', 'XS'][i]
        const at = xLbl[id]
        const o = extrasO * (id === 'XS' ? (b === 1 ? A.p('servers', 0.5) : 1) : 1)
        return <Lt key={id} x={at[0]} y={at[1]} s={fs} w={700} anchor={at[2] || 'middle'} o={o * campusO}>{text}</Lt>
      })}

      {/* b0 tags */}
      {P
        ? <>
          <Tag x={270} y={606} lines={V.fortyTag[0]} s={19} o={fortyO} />
          <Tag x={270} y={606} text={V.nothingTag[0]} tone="warn" s={19} o={nothingO * (b === 0 ? A.p('nothing', 0.4) : 1)} />
        </>
        : <>
          <g opacity={fortyO}>{V.fortyTag[0].map((l, i) => <Txt key={i} x={lane.x} y={[110, 134][i]} s={19} w={600} anchor="start">{typ(l, A.p('forty', 0.9) * 2 - i)}</Txt>)}</g>
          <Tag x={lane.x} y={176} anchor="start" text={V.nothingTag[0]} tone="warn" s={19} o={nothingO} />
        </>}
      <Check x={N.C2[0] + hw + (P ? 20 : 26)} y={N.C2[1]} s={0.65} o={needsO} />

      {/* b1: two tiers */}
      {P
        ? <Tag x={270} y={606} lines={ctK > 0.5 ? V.twoTier[1][0] : V.twoTier[0][0]} s={19} o={twoTierO} />
        : <g opacity={twoTierO}>
          <Txt x={lane.x} y={220} s={19} w={600} anchor="start" o={1 - ctK}>{typ(V.twoTier[0][0][0], A.p('twotier', 0.6))}</Txt>
          <Txt x={lane.x} y={220} s={19} w={600} anchor="start" o={ctK}>{V.twoTier[1][0][0]}</Txt>
          <Txt x={lane.x} y={244} s={19} w={600} anchor="start" o={ctK}>{typ(V.twoTier[1][0][1], A.p('collapsed', 0.8, 0.2))}</Txt>
        </g>}

      {/* b2–b3: the floors variant */}
      <TierStack P={P} t={t} reduced={R} variant="floors" o={floorsStackO} nodes={fnodes} links={flinks}
        floors={b === 2 ? A.p('three', 0.5) : 1} ghostCore={b === 2 ? A.p('core', 0.45) : 1} closet={closetO}
        nameO={P ? 0 : 1} name={V.floors.name[0]} bands={1} outlineO={1} />
      {P && b === 2 && <Txt x={270} y={48} s={fs} w={800} o={A.p('brightwater', 0.4)}>{typ(V.floors.name[0], A.p('brightwater', 0.7))}</Txt>}
      {P && b === 3 && <Txt x={270} y={48} s={fs} w={800} o={1 - A.p('today', 0.4)}>{V.floors.name[0]}</Txt>}
      {floorsStackO > 0.001 && b === 2 && <Burst x={GF.closet[0]} y={GF.closet[1] - 7} s={since(A, 'closet')} r={P ? 30 : 40} reduced={R} />}
      {b === 3 && ['F1', 'F2', 'F3'].map(id => <Check key={id} x={GF.nodes[id][0] + (P ? 30 : 36)} y={GF.nodes[id][1] - (P ? 22 : 24)} s={0.55} o={onlineO * floorsStackO} />)}

      {/* b3: today's clinic */}
      <ShapeNet P={P} t={t} reduced={R} layout={TD} o={todayO} nodes={tdNodes} />
      {todayO > 0.001 && (
        <g opacity={todayO}>
          <Txt x={tdTag.today[0]} y={tdTag.today[1]} s={fs} w={800} anchor={tdTag.today[2]}>{typ(V.today.tag[0], A.p('today', 0.6))}</Txt>
          {/* round 1 (SME): the "access switches" label brackets SW1 and AnnexSW (not ClinicFiber) */}
          {(() => {
            const a = snPoint(TD, 'SW1'), c = snPoint(TD, 'AnnexSW')
            const by = P ? 210 : 236, tick = P ? 10 : 14
            const ko = A.p('annex', 0.45)
            if (ko <= 0.001) return null
            const pw = A.p('annex', 0.6)
            return (
              <g opacity={ko} data-obj="access bracket">
                <path d={`M ${a[0]} ${by + tick} L ${a[0]} ${by} L ${mix(a[0], c[0], pw)} ${by}${pw > 0.99 ? ` L ${c[0]} ${by + tick}` : ''}`} fill="none" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
                <Tag x={(a[0] + c[0]) / 2} y={by + 6} text={V.today.access[0]} s={19} glow={settle} />
              </g>
            )
          })()}
          <Tag x={tdTag.routing[0]} y={tdTag.routing[1]} anchor={tdTag.routing[2]} text={V.today.routing[0]} s={19} o={A.p('routing', 0.45)} glow={settle} />
        </g>
      )}

      {/* b4: buildings as pairs → a full mesh → a core */}
      <ShapeNet P={P} t={t} reduced={R} layout={DM} o={growO} nodes={dn} links={dl} />
      {growO > 0.001 && ['b1', 'b2', 'b3', 'b4'].map(k => {
        const a = snPoint(DM, k)
        return [-7, 7].map(lane2 => <Link key={`${k}${lane2}`} a={a} b={coreAt} t={t} reduced={R} lane={lane2} p={A.p('core4', 0.6, 0.2)} o={growO} ra={P ? 36 : 46} rb={P ? 36 : 46} />)
      })}
      <Tag x={DM.tags.mesh[0]} y={P ? DM.tags.mesh[1] : 500} text={meshTag} tone="warn" s={fs} o={meshTagO * growO} />
      <g opacity={tiersO * growO}>
        <Tag x={DM.tags.mesh[0]} y={P ? DM.tags.mesh[1] : 500} text={V.grow.tiers[0]} s={fs} />
        <Check x={DM.tags.mesh[0] + tw(V.grow.tiers[0], fs) / 2 + 36} y={(P ? DM.tags.mesh[1] : 500) - 6} s={0.65} o={pop(A, 'predictable', 0.4)} />
      </g>
    </g>
  )
}

// ====================================================================================================================
// fabric (scene spine-leaf)
// ====================================================================================================================
function FabricScene({ A, P, scene }) {
  const V = scene.visual, t = A.t, b = A.b, R = A.reduced
  const G = tierGeo(P), N = G.nodes, fs = P ? 19 : 20
  const F = fabricGeo(P, 2, 4)
  const lane = G.lane

  // ---------- stage ----------
  const tierO = b <= 1 ? 1 : b === 2 ? 1 - A.p('spine', 0.8) : 0
  const fabO = b <= 1 ? 0 : b === 2 ? A.p('spine', 0.8) : 1

  // ---------- b0: the data center ----------
  const srvPos = P ? { s1: G.servers.PC, s2: G.servers.SRV2, s3: N.SRV } : { s1: G.servers.PC, s2: G.servers.SRV2, s3: N.SRV }
  const tagsOff = b === 0 ? 1 : b === 1 ? 1 - A.p('same', 0.4) : 0
  const dcO = b === 0 ? A.p('data', 0.45) * tagsOff : tagsOff
  const usersP = b === 0 ? A.p('users', 1.0) : 1
  const usersO = (b === 0 ? A.p('users', 0.3) : 1) * tagsOff
  const usersX = P ? 150 : 166
  const usersPts = [[usersX, P ? 66 : 62], [usersX, srvPos.s1[1]], [srvPos.s1[0] - (P ? 22 : 30), srvPos.s1[1]]]
  const talkO = (b === 0 ? A.p('talking', 0.45) : 1) * tagsOff
  const roleO = (b === 0 ? A.p('web', 0.4) : 1) * tagsOff
  const callS = b === 0 ? since(A, 'web') : -1
  const ay = P ? srvPos.s1[1] - 20 : srvPos.s1[1] - 22
  const talkSegs = [[srvPos.s1[0] + 20, srvPos.s2[0] - 20], [srvPos.s2[0] + 20, srvPos.s3[0] - 20]]
  const callQ = callS >= 0 ? ((R ? 0.5 : callS / 1.6) % 1) : null
  const callX = callQ != null ? mix(talkSegs[0][0], talkSegs[1][1], callQ < 0.5 ? callQ * 2 : 2 - callQ * 2) : null
  const laterO = (b === 0 ? A.p('end', 0.4) : 1) * tagsOff
  const unevenO = (b === 0 ? A.p('poorly', 0.45) : 1) * tagsOff
  const nodes = {}
  const nd = (id, o) => { nodes[id] = { ...(nodes[id] || {}), ...o } }
  // phone: the role replaces the second label line ("server" / "web", "server" / "database")
  if (P && roleO > 0.5) { nd('PC', { label: 'server' }); nd('SRV', { label: 'server' }) }
  // b1: one switch vs five
  const sameP = b === 1 ? A.p('same', 0.9) : 0
  const fiveP = b === 1 ? A.p('five', 1.6, 0, x => x) : 0
  const pathSame = [srvPos.s1, N.AA1, srvPos.s2]
  const pathFive = [srvPos.s1, N.AA1, N.DA1, N.C1, N.DC1, N.AC1, srvPos.s3]
  if (b === 1) {
    nd('PC', { hi: 0.8 * A.p('different', 0.4) })
    nd('SRV', { hi: 0.8 * A.p('different', 0.4) })
    nd('C1', { hi: pulse(A, 'core', 1.0) })
  }
  const pillsO = b === 1 ? 1 : b === 2 ? 1 - A.p('spine', 0.5) : 0
  const vsO = b === 1 ? A.p('depends', 0.45) : b === 2 ? 1 - A.p('spine', 0.5) : 0

  // ---------- b2–b8: the fabric ----------
  const leafO = b === 2 ? mix(0.35, 1, A.p('leafsw', 0.5)) : 1
  const spineO = b === 2 ? mix(0.35, 1, A.p('spinesw', 0.5)) : 1
  const racksHi = b === 2 ? [0, 1, 2, 3].map(i => 0.8 * A.p('top', 0.4, i * 0.12) * (1 - A.p('spinesw', 0.6))) : []
  const leafBounce = b === 2 ? [0, 1, 2, 3].map(i => pulse(A, 'top', 0.6, i * 0.12)) : []
  const leafShift = Object.fromEntries(leafBounce.map((k, i) => [i, [0, -8 * k]]))
  const bandsP = b === 2 ? A.p('two', 0.8) : 1
  const bandsO2 = b === 2 ? A.p('two', 0.3) : 1
  const torO = b === 2 ? A.p('topofrack', 0.45) : b === 3 ? 1 - A.p('rules', 0.4) : 0
  const pulseS = b === 2 ? since(A, 'leaves') : -1
  const rulesO = b === 3 ? pop(A, 'rules', 0.4) : b === 4 ? 1 - A.p('follow', 0.4) : 0
  const cableP = b < 3 ? 0 : b === 3 ? A.p('connects', 1.8, 0, x => x) : 1
  const stopLeaf = b === 3 ? A.p('never', 0.45) : b === 4 ? 1 - A.p('follow', 0.4) : 0
  const stopSpine = b === 3 ? A.p('spines', 0.45) : b === 4 ? 1 - A.p('follow', 0.4) : 0

  // b4: leaf, spine, leaf
  const serverHi = b === 4 ? { '0-1': A.p('server', 0.4), '3-1': A.p('other', 0.4) } : {}
  const upS = b === 4 ? since(A, 'up') : -1
  const pkt4 = b === 4 && upS >= 0 ? (() => {
    const L0 = F.leaves[0], S0 = F.spines[0], L3 = F.leaves[3]
    const dS = since(A, 'down')
    if (dS < 0) return lerpPt(L0, S0, clamp(upS / 1.0))
    return lerpPt(S0, L3, clamp(dS / 1.0))
  })() : null
  const pkt4O = b === 4 ? A.p('up', 0.3) * (1 - A.p('down', 0.4, 1.1)) : 0
  const path1P = b === 4 ? Math.max(A.p('up', 1.0, 0, x => x) * 0.5, A.p('down', 1.0, 0, x => x) * 0.5 + (A.on('down') ? 0.5 : 0)) : 0
  const p1O = b === 4 ? 1 : b === 5 ? 1 - A.p('fabric', 0.4) : 0
  const p2P = b === 4 ? A.p('path', 1.2, 0, x => x) : 0
  const leaf3Chk = b === 4 ? pop(A, 'down', 0.4, 0.9) * (1 - A.p('three', 0.4)) : 0
  const numO = b === 4 ? A.p('three', 0.4) : b === 5 ? 1 - A.p('fabric', 0.4) : 0
  const num2O = b === 4 ? A.p('path', 0.4, 0.6) : b === 5 ? 1 - A.p('fabric', 0.4) : 0
  const predGlow = b === 4 ? 0.8 * A.p('predictable', 0.4) : 0

  // b5: the fabric
  const outlineO = b === 5 ? A.p('fabric', 0.8) : b >= 6 ? 1 : 0
  const outlineGlow = b === 5 ? pulse(A, 'network', 1.2) : 0
  const badgeO = b === 5 ? pop(A, 'route', 0.45) : b >= 6 ? 1 : 0
  const tagLane = P ? [270, 48, 'middle'] : [920, 48, 'end']
  const fabricTagO = b === 5 ? A.p('fabric', 0.45) : b === 6 ? 1 : b === 7 ? 1 - A.p('ecmp', 0.4) : 0
  const campusO = b === 5 ? A.p('campus', 0.3) * (1 - A.p('campus', 0.5, 0.5)) : 0

  // b6–b8: cost, ECMP, a dead spine
  const costText = A.on('speeds') ? V.cost[2][0] : A.on('hops') ? V.cost[1][0] : V.cost[0][0]
  const costO = b === 6 ? A.p('cost', 0.45) : b === 7 ? 1 - A.p('cheapest', 0.4) : 0
  const eqO = b === 6 ? A.p('costs', 0.45) : b >= 7 ? 1 : 0
  const pathA = { via: 0, from: 0, to: 3 }, pathB = { via: 1, from: 0, to: 3 }
  const showA = b === 6 ? A.p('cost', 0.4) : b === 7 ? 1 : b >= 8 ? 1 - A.p('removes', 0.4) : 0
  const showB = b === 6 ? A.p('exactly', 1.0, 0, x => x) : b >= 7 ? 1 : 0
  const cheapK = b === 7 ? span(A, 'cheapest', 'tie', 0.4, 0.4) : 0
  const tieO = b === 7 ? A.p('tie', 0.4) : b >= 8 ? 1 : 0
  const ecmpO = b === 7 ? A.p('ecmp', 0.45) : b >= 8 ? 1 : 0
  const ecmpLong = b === 7 ? A.p('multipath', 0.8) : b >= 8 ? 1 : 0
  const flowsOn = b === 7 ? A.p('once', 0.4) : b >= 8 ? 1 : 0
  const spreadO = b === 7 ? A.p('spread', 0.5) : b >= 8 ? 1 : 0
  const idleO = b === 7 ? A.p('idle', 0.5) : b >= 8 ? 1 : 0
  const deadK = b >= 8 ? A.p('removes', 0.35) : 0
  const goneK = b >= 8 ? A.p('power', 0.4) : 0
  const reroute = b >= 8 ? A.p('carries', 0.5) : 0
  const conv = [[0, 3, 0], [0, 3, 1], [1, 2, 0], [2, 1, 1], [3, 0, 0], [1, 3, 1]]
  const flows = []
  conv.forEach(([from, to, via], i) => {
    const base = i < 2 ? flowsOn : spreadO
    if (base <= 0.001) return
    if (via === 0) {
      flows.push({ from, to, via: 0, o: base * (1 - goneK), phase: i * 0.17, n: 2 })
      flows.push({ from, to, via: 1, o: base * reroute, phase: i * 0.17 + 0.5, n: 2 })
    } else flows.push({ from, to, via: 1, o: base, phase: i * 0.17, n: 2 })
  })
  const cables = {}
  for (let l = 0; l < 4; l++) for (let s = 0; s < 2; s++) cables[`${l}-${s}`] = { flow: idleO * (s === 0 ? 1 - goneK : 1), grey: s === 0 ? deadK : 0 }
  const spineHi = b >= 8 ? [pulse(A, 'losing', 1.0), 0.7 * reroute] : []
  const carriesChk = b >= 8 ? pop(A, 'carries', 0.4, 0.4) : 0

  const paths = []
  if (b === 4) {
    paths.push({ ...pathA, p: path1P, o: p1O, hi: mix(0.8, 1, predGlow) })
    if (p2P > 0) paths.push({ via: 1, from: 1, to: 2, p: p2P, o: 1, hi: mix(0.8, 1, predGlow) })
  }
  if (b === 5) paths.push({ ...pathA, p: 1, o: p1O })
  if (b >= 6) {
    paths.push({ ...pathA, p: 1, o: showA, hi: 1 - 0.75 * (b === 7 ? 0 : 0) })
    paths.push({ ...pathB, p: b === 6 ? showB : 1, o: (b === 6 ? (showB > 0 ? 1 : 0) : 1) * (1 - 0.75 * cheapK), style: 'dashed' })
  }

  // positions for tags
  const spTop = F.spines.map(([x]) => [x, P ? 98 : 84])
  const tieMid = (F.spines[0][0] + F.spines[1][0]) / 2
  const pill3 = P ? [[270, 470]] : [[F.spines[0][0], 70], [F.spines[1][0], 70]]
  const numAt = (kind, i) => (kind === 'l' ? F.leaves[i] : F.spines[i])

  return (
    <g data-obj="spine-leaf scene">
      {/* b0–b1: the campus as a data center */}
      <TierStack P={P} t={t} reduced={R} o={tierO} servers={1} nodes={nodes} />
      {tierO > 0.001 && (
        <g opacity={tierO}>
          {/* data center tag + later chip */}
          {P
            ? <>
              <Txt x={270} y={48} s={19} w={800} o={dcO}>{V.dcTag[0]}</Txt>
              <Tag x={340} y={48} anchor="start" text={V.later[0]} s={19} o={laterO} />
            </>
            : <>
              <Txt x={lane.x} y={92} s={19} w={800} anchor="start" o={dcO}>{V.dcTag[0]}</Txt>
              <Tag x={lane.x + 126} y={92} anchor="start" text={V.later[0]} s={19} o={laterO} />
            </>}
          {/* users: a down arrow into server 1 */}
          {usersO > 0.001 && (
            <g opacity={usersO} data-obj="users">
              <path d={dOf(partialPts(usersPts, usersP))} fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinejoin="round" />
              {usersP > 0.97 && <path d={`M ${usersPts[2][0]} ${usersPts[2][1]} l -12 -7 l 0 14 Z`} fill="var(--text-primary)" />}
              {/* round 1: the label sits on top of the arrow (in the band column it read as a fourth layer) */}
              <Txt x={usersX} y={P ? 52 : 50} s={19} w={800}>{V.users[0]}</Txt>
            </g>
          )}
          {/* servers talking */}
          {talkO > 0.001 && talkSegs.map(([x1, x2], i) => (
            <g key={i} opacity={talkO}>
              <line x1={x1 + 8} y1={ay} x2={x2 - 8} y2={ay} stroke="var(--text-primary)" strokeWidth="2.4" strokeDasharray="6 5" />
              <path d={`M ${x2} ${ay} l -10 -6 l 0 12 Z M ${x1} ${ay} l 10 -6 l 0 12 Z`} fill="var(--text-primary)" />
            </g>
          ))}
          {callX != null && <Packet x={callX} y={ay} o={roleO} s={0.8} />}
          {/* web / database roles: a second label line */}
          {roleO > 0.001 && (P
            ? <>
              <Lt x={srvPos.s1[0]} y={G.serverLabels.PC[1][1]} s={19} w={700} o={roleO} fill="var(--purple-text)">{V.roles.web[0]}</Lt>
              <Lt x={srvPos.s3[0]} y={G.serverLabels.SRV[1][1]} s={19} w={700} o={roleO} fill="var(--purple-text)">{V.roles.db[0]}</Lt>
            </>
            : <>
              <Lt x={srvPos.s1[0]} y={500} s={19} w={700} o={roleO} fill="var(--purple-text)">{V.roles.web[0]}</Lt>
              <Lt x={srvPos.s3[0]} y={508} s={19} w={700} o={roleO} fill="var(--purple-text)">{V.roles.db[0]}</Lt>
            </>)}
          {P
            ? <Tag x={270} y={610} lines={V.uneven[0]} tone="warn" s={19} o={unevenO} />
            : <g opacity={unevenO}>
              <Tag x={lane.x} y={130} anchor="start" lines={V.uneven[0]} tone="warn" s={19} />
            </g>}
          {/* b1: 1 switch vs 5 switches */}
          <PathHi pts={pathSame} p={sameP} o={b === 1 ? 1 - 0.55 * A.p('different', 0.4) : 0} w={7} />
          <PathHi pts={pathFive} p={fiveP} o={b === 1 ? 1 : 0} w={7} />
          {P
            ? <g opacity={pillsO}>
              <Tag x={160} y={598} text={V.pills[0][0]} s={19} o={b === 1 ? A.p('same', 0.4) : 1} />
              <Tag x={370} y={598} text={V.pills[1][0]} s={19} o={b === 1 ? A.p('five', 0.4) : 1} />
              <Tag x={270} y={636} text={V.pills[2][0]} tone="warn" s={19} o={vsO} />
            </g>
            : <g opacity={pillsO}>
              <Tag x={lane.x} y={262} anchor="start" text={V.pills[0][0]} s={19} o={b === 1 ? A.p('same', 0.4) : 1} />
              <Tag x={lane.x} y={306} anchor="start" text={V.pills[1][0]} s={19} o={b === 1 ? A.p('five', 0.4) : 1} />
              <Tag x={lane.x} y={350} anchor="start" text={V.pills[2][0]} tone="warn" s={19} o={vsO} />
            </g>}
        </g>
      )}

      {/* b2+: the fabric */}
      <Fabric P={P} t={t} reduced={R} o={fabO} spines={2} leaves={4} leafO={leafO} spineO={spineO} rackHi={racksHi} leafShift={leafShift}
        bands={P ? 0 : bandsO2} bandsP={bandsP} cableP={cableP} cables={cables} serverHi={serverHi}
        stop={[{ kind: 'leaf', a: 0, b: 1, o: stopLeaf }, { kind: 'spine', a: 0, b: 1, o: stopSpine }]}
        paths={paths} flows={flows} spineHi={spineHi}
        outline={outlineO} outlineGlow={outlineGlow} badge={0} />
      {/* phone: the band labels carry a halo (the fabric hull's left edge passes through "Leaf (ToR)") */}
      {P && fabO * bandsO2 > 0.001 && <g opacity={fabO * bandsO2}>
        <Lt x={F.bands.spine[0]} y={F.bands.spine[1]} s={19} w={800} anchor="start">{typ('Spine', bandsP)}</Lt>
        <Lt x={F.bands.leaf[0]} y={F.bands.leaf[1]} s={19} w={800} anchor="start">{typ('Leaf (ToR)', bandsP)}</Lt>
      </g>}
      {/* round 1: the L3 badges sit on each switch's OUTER side (the travelling packet trains never cross them) */}
      {fabO > 0.001 && badgeO > 0.001 && (() => {
        const [shw] = halfOf('switch', F.sS), [lhw, lhh] = halfOf('switch', F.lS)
        const bs = P ? 0.8 : 0.9
        const k = 1 + 0.2 * pulse(A, 'multilayer', 0.8)
        return (
          <g opacity={fabO * badgeO} data-obj="L3 badges">
            {/* round 2: spines' badges further out on the row; leaves' on the LOWER outer corner (the cables and the packet
                trains all leave a leaf upward, from its top edge) */}
            {F.spines.map(([x, y], i) => <L3Badge key={`s${i}`} x={i === 0 ? x - shw - (P ? 20 : 26) : x + shw + (P ? 20 : 26)} y={y} s={bs * k} />)}
            {F.leaves.map(([x, y], i) => <L3Badge key={`l${i}`} x={i < 2 ? x - lhw - (P ? 2 : 6) : x + lhw + (P ? 2 : 6)} y={y + lhh - 6} s={bs * k} />)}
          </g>
        )
      })()}
      {fabO > 0.001 && (
        <g opacity={fabO}>
          <Txt x={F.tor[0]} y={F.tor[1]} s={fs} w={800} o={torO}>{typ(V.tor[0], A.p('topofrack', 0.8))}</Txt>
          {pulseS >= 0 && pulseS < 1.4 && F.spines.map(([x, y], i) => F.leaves.map(([lx, ly], j) => {
            const q = clamp(pulseS / 1.1)
            const [px, py] = lerpPt([x, y + 16], [lx, ly - 16], q * 0.55)
            return <circle key={`${i}${j}`} cx={px} cy={py} r="4.5" fill={WARN} opacity={0.7 * (1 - q)} />
          }))}
          <Tag x={tagLane[0]} y={tagLane[1]} anchor={tagLane[2]} text={V.rulesPill[0]} s={fs} o={rulesO} />
          {/* b4: the packet, numbers and pills */}
          {pkt4 && <Packet x={pkt4[0]} y={pkt4[1]} o={pkt4O} />}
          <Check x={F.racks[3][2] - 4} y={F.racks[3][1] + (P ? 30 : 36)} s={0.6} o={leaf3Chk} />
          {[['l', 0], ['s', 0], ['l', 3]].map(([k, i], n) => { const [x, y] = numAt(k, i); return <NumDisc key={`a${n}`} x={x} y={y} n={n + 1} o={numO * A.p('three', 0.3, n * 0.3)} s={P ? 0.75 : 0.9} /> })}
          {!P && [['l', 1], ['s', 1], ['l', 2]].map(([k, i], n) => { const [x, y] = numAt(k, i); return <NumDisc key={`b${n}`} x={x} y={y} n={n + 1} o={num2O} s={0.9} /> })}
          {P
            ? <Tag x={pill3[0][0]} y={pill3[0][1]} text={V.threePill.p[0]} s={19} o={numO} glow={predGlow} />
            : <>
              <Tag x={pill3[0][0]} y={pill3[0][1]} text={V.threePill.d[0]} s={19} o={numO} glow={predGlow} />
              <Tag x={pill3[1][0]} y={pill3[1][1]} text={V.threePill.d[0]} s={19} o={num2O} glow={predGlow} />
            </>}
          {/* b5: fabric tag + the campus callback */}
          <Tag x={tagLane[0]} y={tagLane[1]} anchor={tagLane[2]} text={V.fabricTag[0]} s={fs} o={fabricTagO} glow={outlineGlow} />
          {campusO > 0.001 && (
            <g opacity={campusO} transform={P ? 'translate(354 48)' : 'translate(786 48)'} data-obj="campus callback">
              <StoryGlyph kind="pair" x={0} y={0} s={0.9} c="var(--text-secondary)" />
              <g transform="translate(26 -14) scale(0.7)"><path d="M 0 -12 L 10 -8 L 10 0 Q 10 8 0 13 Q -10 8 -10 0 L -10 -8 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" /></g>
            </g>
          )}
          {b === 5 && [...F.spines, ...F.leaves].map(([x, y], i) => <Burst key={i} x={x} y={y} s={since(A, 'multilayer') - i * 0.05} r={P ? 22 : 28} reduced={R} />)}
          {/* b6: path cost */}
          {P
            ? <Tag x={270} y={474} text={costText} s={19} o={costO} />
            : <Tag x={290} y={214} anchor="end" text={costText} s={19} o={costO} />}
          {/* round 1: on "tie" the two "= cost" pills slide together into one "= cost (tie)" pill */}
          {spTop.map(([x, y], i) => <Tag key={i} x={mix(x, tieMid, tieO)} y={y} text={V.sameCost[0]} s={19} o={eqO * (1 - tieO)} />)}
          <Tag x={tieMid} y={spTop[0][1]} text={`${V.sameCost[0]} (${V.tie[0]})`} s={19} o={tieO * (1 - deadK)} glow={b === 7 ? pulse(A, 'tie', 1.0, 0.3) : 0} />
          {/* b7: ECMP */}
          {P
            ? <>
              <Tag x={270} y={48} text={V.ecmp[0][0]} s={19} o={ecmpO} />
              <Txt x={270} y={474} s={19} w={800} o={ecmpLong}>{typ(V.ecmp[1][0], ecmpLong)}</Txt>
            </>
            : <Tag x={920} y={48} anchor="end" text={ecmpLong > 0.001 ? V.ecmp[0][0] + typ(V.ecmp[1][0].slice(4), ecmpLong) : V.ecmp[0][0]} s={20} o={ecmpO} />}
          <Check x={P ? 500 : 880} y={P ? 250 : 300} s={0.7} o={b === 7 ? pop(A, 'idle', 0.4) : b >= 8 ? 1 - A.p('losing', 0.4) : 0} />
          <Check x={F.spines[1][0]} y={F.spines[1][1] - (P ? 32 : 38)} s={0.7} o={carriesChk} />
          {/* the dead spine's ✕ (drawn here: Fabric's own sits where its L3 badge was) */}
          <XBadge x={F.spines[0][0] + halfOf('switch', F.sS)[0] - 2} y={F.spines[0][1] - halfOf('switch', F.sS)[1] - 2} s={0.8} o={deadK} />
        </g>
      )}
    </g>
  )
}

// ====================================================================================================================
// loop-storm (scene loops)
// ====================================================================================================================
function LoopStormScene({ A, P, scene }) {
  const V = scene.visual, t = A.t, b = A.b, R = A.reduced
  const LG = loopGeo(P), fs = P ? 19 : 20
  const LL = leafLoopGeo(P)

  const triO = b <= 2 ? 1 : b === 3 ? 1 - A.p('leaves', 0.6) : 0
  const leafStage = b >= 3 ? 1 : 0

  // ---------- b0: the router triangle + TTL ----------
  const rtO = b === 0 ? mix(0.35, 1, A.p('route', 0.5)) : 1
  const swO = b === 0 ? mix(0.35, 1, A.p('switching', 0.5)) : 1
  const rtTitleP = b === 0 ? A.p('route', 0.8) : 1
  const swTitleP = b === 0 ? A.p('switching', 0.8) : 1
  let ttl = null
  if (b === 0 && A.on('ttl')) {
    // round 1: 64 → 63 → 62 as the chip reaches each router while "lowers" is spoken (one lap = the time until "loop"),
    // then a fast count to 1 round three more laps, ending mid-way along the top link, and "TTL 0 · dropped" on "dies"
    // round 2: each side takes 0.6 s and the chip rests 0.2 s at the router it reaches; the TTL drops on ARRIVAL, so it
    // reads 63 at the first router and 62 at the second while "lowers" is spoken
    const sL = since(A, 'lowers'), sP = since(A, 'loop'), sD = since(A, 'dies')
    let u = 0, val = 64
    if (sD >= 0 || (R && A.on('dies'))) { u = 3 + 1 / 6; val = 0 } else if (sP >= 0) { const q = clamp(sP / 1.0); u = 1 + q * (2 + 1 / 6); val = Math.max(1, Math.round(61 - 60 * q)) } else if (sL >= 0) {
      const side = Math.min(2, Math.floor(sL / 0.8)), inSide = sL - side * 0.8
      const arrived = side + (inSide >= 0.6 ? 1 : 0)
      u = (side + clamp(inSide / 0.6)) / 3
      val = 64 - Math.min(3, R ? 2 : arrived)
    }
    ttl = { u, val, o: A.p('ttl', 0.4), s: 1 + 0.2 * pulse(A, 'counter', 0.8), dead: sD >= 0 }
  }
  // b0 (round 1): the check-in card before the triangles wake up
  const ciO = b === 0 ? A.p('deepest', 0.5) * (1 - A.p('route', 0.5)) : 0
  const ciN = b === 0 ? A.p('normal', 0.5) : 0
  const ciE = b === 0 ? A.p('normal', 0.5, 1.6) : 0
  const droppedO = b === 0 ? A.p('dies', 0.4) : b === 1 ? 1 - A.p('frames', 0.4) : 0

  // ---------- b1: the broadcast storm ----------
  const chips = []
  let counter = null
  let red = 0
  if (b === 1 || b === 2) {
    // b2 carries b1's clocks on (b1's recorded words: circle 6.2 s, both 7.2 s, new 8.7 s of a 15.6 s beat) and freezes
    // them at "prevents"; once a link is blocked, copies parked on it fade so its ✕ and "blocked" stay readable
    const frozen = b === 2 ? Math.min(t, t - Math.max(0, since(A, 'prevents'))) : 0
    const cC = b === 1 ? since(A, 'circle') : 9.4 + frozen
    const cB = b === 1 ? since(A, 'both') : 8.4 + frozen
    const cN = b === 1 ? since(A, 'new') : 6.9 + frozen
    const allO = b === 2 ? 1 - A.p('remains', 0.5) : 1
    const lap = 2.4
    const bcFade = b === 2 ? A.p('block', 0.4) : 0
    const onBC = (u, dir) => { const q = (((dir > 0 ? u : 1 - u) % 1) + 1) % 1; return q > 0.3 && q < 0.7 }
    const push = c => chips.push({ ...c, o: c.o * (onBC(c.u, c.dir) ? 1 - bcFade : 1) })
    const labelled = []
    if (b === 1 && A.on('frames') && !A.on('broadcast')) labelled.push({ side: 'sw', u: 0, dir: 1, text: V.frameChip[0][0], o: A.p('frames', 0.4) })
    if (b === 2 || A.on('broadcast')) {
      // the new copies go first (drawn underneath), the two labelled broadcasts on top
      const nNew = cN >= 0 ? Math.min(10, Math.floor(cN * 2.2) + 1) : 0
      for (let k = 0; k < nNew; k++) {
        const age = Math.max(0, cN - k / 2.2)
        push({ side: 'sw', u: R ? (k * 0.37) % 1 : (k % 3) / 3 + age / lap, dir: k % 2 ? -1 : 1, text: '', w: 30, o: allO * clamp(age * 3) })
      }
      labelled.push({ side: 'sw', u: R ? 0.15 : Math.max(0, cC) / lap, dir: 1, text: V.frameChip[1][0], o: allO * (b === 1 ? A.p('broadcast', 0.3) : 1) })
      if (cB >= 0) labelled.push({ side: 'sw', u: R ? 0.55 : 1 - (Math.max(0, cC) - cB) / lap + cB / lap, dir: -1, text: V.frameChip[1][0], o: allO })
    }
    labelled.forEach(push)
    // the counter steps 2 → 6 → 20 as new copies join, then jumps to 10,000+
    if (b === 1 && A.on('new')) {
      const sN = since(A, 'new')
      const parts = V.counter[0][0].split(' → ')
      const n = sN >= 2.2 || R ? 3 : sN >= 1.1 ? 2 : 1
      counter = A.on('seconds') ? { text: V.counter[1][0], red: 1, o: 1 } : { text: parts.slice(0, n).join(' → '), o: 1 }
    }
    if (b === 2) counter = { text: V.counter[1][0], red: 1, o: 1 - A.p('remains', 0.5) }
    red = b === 1 ? A.p('seconds', 0.5) : b === 2 ? 1 - A.p('remains', 0.6) : 0
  }
  const swHi = b === 1 ? pulse(A, 'triangle', 1.1) : 0
  const stormO = b === 1 ? A.p('storm', 0.4) : b === 2 ? 1 - A.p('stp', 0.4) : 0
  // ---------- b2: Spanning Tree ----------
  const stpO = b === 2 ? A.p('stp', 0.4) : b === 3 ? 1 - A.p('leaves', 0.4) : 0
  const stpP = b === 2 ? A.p('stp', 1.2) : 1
  // round 1: the STP aside left the narration, so the "not the cable STP · chapter 2.2" line types on "chapter"
  const notCable = V.notCable[0]
  const stp2O = b === 2 ? A.p('ch22', 0.4) : b === 3 ? 1 - A.p('leaves', 0.4) : 0
  const stp2P = b === 2 ? A.p('ch22', 1.0) : 1
  const blocked = b === 2 ? A.p('block', 0.45) : b >= 3 ? 1 : 0
  const remChk = b === 2 ? pop(A, 'remains', 0.4, 0.3) : b === 3 ? 1 - A.p('leaves', 0.4) : 0
  const swLinks = {
    ab: { red: red, hi: swHi },
    bc: { red: red * (1 - blocked), hi: Math.max(swHi, pulse(A, 'cabled', 1.2)), blocked },
    ca: { red: red, hi: swHi },
  }
  const triC = [(LG.sw.pts[0][0] + LG.sw.pts[1][0] + LG.sw.pts[2][0]) / 3, (LG.sw.pts[0][1] + LG.sw.pts[1][1] + LG.sw.pts[2][1]) / 3]

  // ---------- b3–b6: two leaves, four spines ----------
  const leafO = b === 3 ? A.p('leaves', 0.6) : 1
  const fourP = b === 3 ? A.p('four', 1.2) : 1
  const spineIn = b === 3 ? A.p('spines', 0.6) : 1
  const rowsO = b === 3 ? A.p('#3', 0.4) : 1
  // b4 (round 1, SME): 6 switches and 8 links; the spanning tree (root = Spine 1) keeps 5 links and blocks 3: Leaf 2's
  // links to Spines 2–4 (✕ at the spine end); Leaf 1's links to Spines 2–4 stay up but idle (thin and dim)
  const blk = b === 4 ? A.p('blocks', 0.4) : b === 5 ? 1 - A.p('routeall', 0.3) : 0
  const idle = b === 4 ? A.p('blocks', 0.5) : b === 5 ? 1 - A.p('routeall', 0.4) : 0
  // b5: on "route" the links go neutral (no ✕, no ✓ yet); on "four" every link gets its ✓ with the "4 of 4" badge
  const okAll = b === 5 ? A.p('four5', 0.4) : b === 6 ? 1 - A.p('servers', 0.4) : 0
  const flowAll = b === 5 ? A.p('four5', 0.5) : b === 6 ? 1 : 0
  const uplinks = {}
  for (let l = 0; l < 2; l++) for (let s = 0; s < 4; s++) {
    const loopFree = b === 5 ? pulse(A, 'loopfree', 0.7, (l * 4 + s) * 0.12) : 0
    const rootLink = s === 0
    uplinks[`${l}-${s}`] = {
      o: !rootLink && l === 0 ? 1 - 0.65 * idle : 1,
      hi: b === 4 ? (rootLink ? 0.8 * A.p('one', 0.4) * (1 - A.p('blocks', 0.6, 0.6)) : 0) + pulse(A, 'four4', 1.0) : loopFree,
      blocked: !rootLink && l === 1 ? blk : 0,
      ok: okAll,
      flow: flowAll,
      dir: l === 0 ? -1 : 1,
    }
  }
  const sp = LL.spines, lf = LL.leaves
  const tagStp3 = b === 3 ? A.p('stp3', 0.45) : b === 4 ? 1 : b === 5 ? 1 - A.p('routeall', 0.4) : 0
  const routedTagO = b === 5 ? A.p('routeall', 0.5) : b === 6 ? 1 - A.p('later', 0.4) : 0
  const traceRoute = [lf[0], sp[0], lf[1], sp[1], lf[0]]
  const traceP = b === 3 ? A.p('trace', 3.3, 0, x => x) : 0
  const traceO = b === 3 ? (A.on('trace') ? 1 - 0.6 * A.p('times', 0.5, 0.8) : 0) : b === 4 ? 1 - A.p('one', 0.4) : 0
  const loopGlow = b === 3 ? pulse(A, 'loop3', 1.0) : 0
  const extraLoops = [[lf[0], sp[2], lf[1], sp[3], lf[0]], [lf[0], sp[1], lf[1], sp[3], lf[0]]]
  const timesK = b === 3 ? [pulse(A, 'times', 1.0), pulse(A, 'times', 1.0, 0.35)] : [0, 0]
  // b4: the one path in use (leaf → Spine 1 → leaf) glows on "cross"
  const usedP = b === 4 ? A.p('stop', 0.9, 0, x => x) : 0
  const usedO = b === 4 ? 1 : b === 5 ? 1 - A.p('routeall', 0.4) : 0
  const pillText = b === 3 ? V.guessPill[0][0] : b === 4 ? (A.on('one') ? V.guessPill[1][0] : V.guessPill[0][0]) : V.guessPill[2][0]
  const pillTone = b === 4 && A.on('quarter') ? 'warn' : undefined
  const pillO = b === 3 ? A.p('how', 0.45) : b === 4 ? 1 : b === 5 ? (A.on('four5') ? A.p('four5', 0.4) : 1 - A.p('routeall', 0.4)) : b === 6 ? (P ? 1 - A.p('later', 0.4) : 1) : 0
  const pillChk = b === 5 ? pop(A, 'four5', 0.4) : b === 6 ? (P ? 1 - A.p('later', 0.4) : 1) : 0
  const blockedTagO = b === 4 ? A.p('eightlinks', 0.45) : b === 5 ? 1 - A.p('routeall', 0.4) : 0
  // b5: route instead
  const floodS = b === 5 ? since(A, 'flood') : -1
  const floodO = b === 5 ? A.p('flood', 0.3) * (1 - A.p('flood', 0.35, 1.3)) : 0
  const floodLeaf = P ? 1 : 0
  const floodAt = [lf[floodLeaf][0], mix(lf[floodLeaf][1] + (P ? 72 : 80), lf[floodLeaf][1] + (P ? 42 : 46), clamp(floodS / 0.6))]
  const floodX = b === 5 ? A.p('flood', 0.3, 0.6) : 0
  const ttlRideO = b === 5 ? A.p('ttl5', 0.4) : b === 6 ? 1 - A.p('later', 0.4) : 0
  const ttlRide = (() => {
    if (ttlRideO <= 0.001) return []
    // ONE small TTL chip at a time rides each of the eight uplinks in turn (leaf 1's four, then leaf 2's), up and back
    // down, staying on the lower part of the link (0.16–0.58 of the way up): it never meets another chip, a ✓ / ✕ badge
    // (those sit near the spines) or the leaf icon
    if (R) return [{ at: lerpPt(lf[0], sp[1], 0.4), o: ttlRideO }]
    const s5 = b === 5 ? Math.max(0, since(A, 'ttl5')) : 6 + t
    const per = 1.2
    const j = Math.floor(s5 / per) % 8
    const q = (s5 % per) / per
    const qq = q < 0.5 ? q * 2 : 2 - q * 2
    const l = j < 4 ? 0 : 1, sIdx = j % 4
    return [{ at: lerpPt(lf[l], sp[sIdx], 0.16 + 0.42 * qq), o: ttlRideO * clamp(Math.min(q, 1 - q) * 8) }]
  })()
  // b6 (new, round 1): VXLAN, one name for later. The tunnel is laid over ONE path, server → leaf → Spine 2 → leaf →
  // server (translucent, under the switches), with a frame riding inside it
  const laterO = b === 6 ? A.p('later', 0.45) : 0
  const serversO = b === 6 ? A.p('servers', 0.5) : 0
  const shareO = b === 6 ? A.p('share', 0.45) : 0
  const srv = LL.srv
  const vxSpine = 1
  const tubePts = [[srv[0][0], srv[0][1] - (P ? 14 : 16)], lf[0], sp[vxSpine], lf[1], [srv[1][0], srv[1][1] - (P ? 14 : 16)]]
  const tubeP = b === 6 ? A.p('tunnel', 1.4, 0, x => x) : 0
  const vxO = b === 6 ? A.p('vxlan', 0.45) : 0
  const vxText = b === 6 && A.on('eight') ? V.vxlan[1][0] : V.vxlan[0][0]
  const vxP = b === 6 ? A.p('vxlan', 0.6) : 0
  const vxGlow = b === 6 ? pulse(A, 'name', 1.1) : 0
  const vxAt = [sp[vxSpine][0], sp[vxSpine][1] - (P ? 34 : 40)]
  const frameS = b === 6 ? since(A, 'fabric') : -1
  const frameQ = frameS >= 0 ? (R ? 0.3 : (frameS / 2.6) % 1) : null
  const frameAt = frameQ != null ? pointAlong(tubePts, frameQ) : null
  const rowLbl = P ? { spine: [24, 247], leaf: [24, 534] } : { spine: [40, 177], leaf: [40, 407] }

  return (
    <g data-obj="loops scene">
      {/* b0–b2: the two triangles */}
      <LoopTri P={P} t={t} reduced={R} o={triO}
        rt={{ o: rtO, titleO: b === 0 ? A.p('route', 0.3) : 1, titleP: rtTitleP }}
        sw={{ o: swO, titleO: b === 0 ? A.p('switching', 0.3) : 1, titleP: swTitleP, links: swLinks }}
        chips={chips} counter={counter && { ...counter, o: counter.o * triO }}
        note={{ lines: [V.dropped.p[1]], o: droppedO }}
        stp={{ text: V.stpTag[0], o: stpO, p: stpP }} stp2={{ text: notCable, o: stp2O, p: stp2P }} />
      {ttl && (() => {
        const [x, y] = loopPoint(P, 'rt', ttl.u, 1)
        const text = ttl.dead ? `TTL 0 · ${V.dropped.p[0].replace(':', '')}` : `TTL ${ttl.val}`
        return <Chip x={x} y={y} o={ttl.o * triO} s={ttl.s} parts={[{ t: text, w: ttl.dead ? 176 : 92, c: WARN }]} />
      })()}
      <Check x={P ? 270 : 822} y={P ? 512 : 424} s={0.7} o={droppedO * (b === 0 ? pop(A, 'dies', 0.4, 0.3) : 1) * triO} />
      <Tag x={P ? 270 : LG.sw.stp2[0]} y={P ? 48 : LG.sw.stp2[1]} text={V.storm[0]} tone="fault" s={fs} o={stormO * triO} />
      <Check x={triC[0]} y={triC[1]} s={0.8} o={remChk * triO} />
      {/* b0: the check-in card */}
      {ciO > 0.001 && (() => {
        const C = V.checkin
        // round 2: the card is sized to the lines shown so far (it grows as each line arrives, never half empty)
        const fsT = P ? 21 : 22, fsL = P ? 19 : 20
        const wTitle = tw(C.title, fsT, 0.62) + 92
        const wNormal = tw(C.normal, fsL, 0.58) + 60
        const wExam = (P ? Math.max(tw(C.exam[0], fsL, 0.62), tw(C.exam[1], fsL, 0.62)) : tw(`${C.exam[0]} ${C.exam[1]}`, fsL, 0.62)) + 60
        const w = Math.min(P ? 492 : 880, mix(mix(wTitle, Math.max(wTitle, wNormal), ciN), Math.max(wTitle, wNormal, wExam), ciE))
        const h = 72 + 38 * ciN + (P ? 62 : 40) * ciE
        const [cx, cy] = P ? [270, 330] : [480, 262]
        const x0 = cx - w / 2, y0 = cy - 75
        const lines = P
          ? [[C.normal, y0 + 84, ciN], [C.exam[0], y0 + 118, ciE], [C.exam[1], y0 + 146, ciE]]
          : [[C.normal, y0 + 86, ciN], [`${C.exam[0]} ${C.exam[1]}`, y0 + 124, ciE]]
        return (
          <g opacity={ciO} data-obj="check-in card">
            <rect x={x0} y={y0} width={w} height={h} rx="16" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
            <StoryGlyph kind="stopwatch" x={x0 + 34} y={y0 + 38} s={0.9} />
            <Txt x={x0 + 60} y={y0 + 46} s={fsT} w={800} anchor="start">{typ(C.title, A.p('deepest', 0.8))}</Txt>
            {lines.map(([text, y, k], i) => <Txt key={i} x={x0 + 26} y={y} s={fsL} w={i ? 800 : 600} anchor="start" o={k}>{typ(text, k * 1.4)}</Txt>)}
          </g>
        )
      })()}

      {/* b3–b6: two leaves, four spines */}
      {leafStage > 0.001 && (
        <g data-obj="leaf loop stage">
          {/* round 1: the rows are labelled from b3's first frame, as in spine-leaf */}
          <Txt x={rowLbl.spine[0]} y={rowLbl.spine[1]} s={fs} w={800} anchor="start" o={rowsO}>Spine</Txt>
          {P
            ? ['Leaf', '(ToR)'].map((l, i) => <Txt key={l} x={rowLbl.leaf[0]} y={rowLbl.leaf[1] + i * 22} s={fs} w={800} anchor="start" o={rowsO}>{l}</Txt>)
            : <Txt x={rowLbl.leaf[0]} y={rowLbl.leaf[1]} s={fs} w={800} anchor="start" o={rowsO}>Leaf (ToR)</Txt>}
          {/* b6: the VXLAN tunnel, translucent, laid over one leaf → spine → leaf path (drawn under the switches) */}
          {tubeP > 0.001 && (() => {
            const d = dOf(partialPts(tubePts, tubeP))
            const w = P ? 22 : 28
            const st = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }
            return (
              <g data-obj="vxlan tunnel">
                {vxGlow > 0.001 && <path d={d} {...st} stroke={WARN} strokeWidth={w + 16} opacity={0.25 * vxGlow} />}
                <path d={d} {...st} stroke="var(--text-primary)" strokeWidth={w + 4} strokeDasharray="10 8" opacity="0.55" />
                <path d={d} {...st} stroke="var(--background)" strokeWidth={w} opacity="0.6" />
                <path d={d} {...st} stroke={WARN} strokeWidth={w - 2} opacity="0.14" />
              </g>
            )
          })()}
          {/* the uplinks reach for the spine slots before the spines draw */}
          {b === 3 && spineIn < 1 && lf.flatMap((l, li) => sp.map((s2, si) => <Link key={`u${li}${si}`} a={l} b={s2} t={t} reduced={R} p={fourP} o={leafO * (1 - spineIn)} ra={halfOf('switch', LL.s)[1] + 2} rb={halfOf('switch', LL.s)[1] + 2} />))}
          {b === 3 && spineIn < 1 && sp.map(([x, y], i) => <Dev key={`g${i}`} type="switch" x={x} y={y} s={LL.s} ghost={1} o={A.p('four', 0.5) * (1 - spineIn)} />)}
          <LeafLoop P={P} t={t} reduced={R} o={1} leafO={leafO} spineO={spineIn} uplinks={uplinks} servers={serversO}
            spineHi={b === 4 ? [0.8 * A.p('one', 0.4) * (1 - A.p('blocks', 0.6, 0.6))] : []} />
          {/* the traced loop (amber dashed, timed to the spoken path) */}
          <PathHi pts={traceRoute} p={traceP} o={traceO} dash w={6} glow={loopGlow} />
          {extraLoops.map((pts, i) => <PathHi key={i} pts={pts} p={1} o={0.6 * timesK[i]} dash w={5} />)}
          {/* b4: the one path every frame between the leaves has to cross */}
          <PathHi pts={[lf[0], sp[0], lf[1]]} p={usedP} o={usedO * (usedP > 0 ? 1 : 0)} w={8} glow={b === 4 ? pulse(A, 'stop', 1.2, 0.8) : 0} />
          {/* tags */}
          <Txt x={LL.tags[0][0]} y={LL.tags[0][1]} s={fs} w={800} o={tagStp3}>{typ(V.l2Tag[0], b === 3 ? A.p('stp3', 1.0) : 1)}</Txt>
          <Txt x={LL.tags[0][0]} y={LL.tags[0][1]} s={fs} w={800} o={routedTagO}>{V.routedTag[0]}</Txt>
          <Txt x={LL.tags[1][0]} y={P ? LL.tags[1][1] : LL.tags[2][1]} s={fs} w={800} o={blockedTagO}>{typ(V.blockedPerLeaf[0], b === 4 ? A.p('eightlinks', 0.9) : 1)}</Txt>
          <Tag x={P ? 270 : 920} y={48} anchor={P ? 'middle' : 'end'} text={pillText} tone={pillTone} s={fs} o={pillO} glow={b === 4 ? pulse(A, 'one', 0.9) + pulse(A, 'quarter', 0.9) + pulse(A, 'spotted', 1.0) : 0} />
          {b === 4 && <Burst x={P ? 270 : 920 - tw(pillText, fs) / 2 - 14} y={48} s={since(A, 'spotted')} r={30} reduced={R} />}
          <Check x={P ? 270 + tw(V.guessPill[2][0], fs) / 2 + 34 : 920 - tw(V.guessPill[2][0], fs) - 50} y={48} s={0.7} o={pillChk} />
          {/* b5: a broadcast stops at a leaf */}
          {floodO > 0.001 && <g opacity={floodO}>
            <Chip x={floodAt[0]} y={floodAt[1]} parts={[{ t: 'broadcast', w: 121, c: WARN }]} />
            <XBadge x={floodAt[0] + 74} y={floodAt[1]} s={0.6} tone="neutral" o={floodX} />
          </g>}
          {ttlRide.map((c, i) => <Chip key={i} x={c.at[0]} y={c.at[1]} o={c.o} parts={[{ t: V.ttlRide[0], w: 50, c: WARN }]} />)}
          {/* b6: VXLAN */}
          <Tag x={P ? 270 : 40} y={48} anchor={P ? 'middle' : 'start'} text={V.later[0]} s={fs} o={laterO} />
          <Txt x={P ? 270 : 480} y={P ? 636 : 492} s={fs} w={800} o={shareO}>{typ(V.share[0], A.p('share', 0.8))}</Txt>
          {frameAt && <Chip x={frameAt[0]} y={frameAt[1]} o={A.p('fabric', 0.3)} parts={[{ t: 'frame', w: 64, c: WARN }]} />}
          {vxGlow > 0.001 && <rect x={vxAt[0] - tw(vxText, fs) / 2 - 14} y={vxAt[1] - 24} width={tw(vxText, fs) + 28} height="34" rx="12" fill={WARN} opacity={0.25 * vxGlow} />}
          <Lt x={vxAt[0]} y={vxAt[1]} s={fs} w={800} o={vxO}>{A.on('eight') ? V.vxlan[0][0] + typ(vxText.slice(V.vxlan[0][0].length), A.p('eight', 0.6)) : typ(vxText, vxP)}</Lt>
        </g>
      )}
    </g>
  )
}

registerAnims({
  'tier-stack': TierStackScene,
  'tier-walk': TierWalkScene,
  'collapsed-core': CollapsedScene,
  fabric: FabricScene,
  'loop-storm': LoopStormScene,
})
