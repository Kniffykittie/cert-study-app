'use client'
// Chapter 1.6 video scenes, file d: fabric-math … final. Source of truth: docs/video-plans/network-plus-1-6.md (APPROVED v3).
// Cue keys come from ch-1-6-lesson.js. Shared drawings: np-1-6.js (Fabric, FlowView, BrightMap, FourQs, Lt, Dev,
// Hull, StoryGlyph, WB_DECK_16), np-1-5.js (Whiteboard, DockChip, wbGeo), np-1-4.js (LabStrip), np-1-3.js (Person,
// BadgeReader), np-1-2.js (Glyph), KIT (LessonAnims.js).
// - `fabric-grow` (scene fabric-math): Riverside's fabric, cables counted one by one (4 × 2 = 8), the rule line, growth
//   (+2 for a fifth rack, +5 for a third spine), the mesh-formula trap (6 × 3 = 18), equal paths, then the Lab 19 model
// - `flow-compass` (scene flows): the data center drawn north-up, north-south vs east-west, where the boundary sits, the
//   call counter, then Brightwater's own flows on the BrightMap (T boundary, cloud VPC, lanes, legend)
// - `microseg` (scene microseg): the edge firewall sees north-south; an attacker moves east-west; fences stop it
// - `shape-final` (scene final): Dana's whiteboard answered, the four questions ticked and folded, the ladder, two traps
// title-icons, part-map and class-plan are teach.js.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { Person, BadgeReader } from '@/components/guide/lessonAnims/np-1-3'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Whiteboard, DockChip, wbGeo } from '@/components/guide/lessonAnims/np-1-5'
import { Fabric, fabricGeo, FlowView, flowGeo, BrightMap, brightSlots, FourQs, Lt, Dev, Hull, partialPts, WB_DECK_16 } from '@/components/guide/lessonAnims/np-1-6'

const { Txt, Check, XBadge, Burst, clamp, mix } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)'
const lin = x => x
const tw = (text, s, k = 0.62) => String(text ?? '').length * s * k
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const bump = (s, dur) => (s < 0 || s > dur ? 0 : Math.sin((Math.PI * s) / dur))
// in on one cue, out on another (either may be omitted; '#k' = the start of beat k)
const io = (A, a, b, d = 0.4, da = 0, db = 0) => (a ? A.p(a, d, da) : 1) * (b ? 1 - A.p(b, d, db) : 1)
// typing progress for a text (≈ 22 characters a second, at least 0.35 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.max(0.35, String(text || '').length / 22), delay, lin)
// a one-off pulse after a cue (0 under reduced motion)
const pulse = (A, key, dur = 1.2, delay = 0) => (A.reduced || !A.has(key) ? 0 : bump(A.since(key) - delay, dur))
// seconds since a cue, finite only inside the cue's beat
const sinceIn = (A, key) => { const s = A.since(key); return Number.isFinite(s) ? s : null }
const reduced0 = A => !!A.reduced
const pick = (P, v) => (v && typeof v === 'object' && !Array.isArray(v) && ('d' in v || 'p' in v) ? (P ? v.p : v.d) : v)

// a ring that marks where an arrow crosses an outline (soft amber fill, text-primary circle)
function CrossRing({ x, y, o = 1, k = 1, r = 15 }) {
  if (o <= 0.001) return null
  const rr = r * mix(0.4, 1, clamp(k))
  return (
    <g opacity={o} data-obj="crossing ring">
      <circle cx={x} cy={y} r={rr + 4} fill={WARN} opacity="0.28" />
      <circle cx={x} cy={y} r={rr} fill="none" stroke="var(--text-primary)" strokeWidth="2.6" />
    </g>
  )
}

// offset a polyline sideways: d > 0 = to the LEFT of the direction of travel (screen coordinates); d may be a list
// (one offset per segment)
function offsetPath(pts, dd) {
  const segs = []
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]
    const L = Math.hypot(x1 - x0, y1 - y0) || 1
    const nx = (y1 - y0) / L, ny = -(x1 - x0) / L
    const d = Array.isArray(dd) ? dd[i] : dd
    segs.push([[x0 + nx * d, y0 + ny * d], [x1 + nx * d, y1 + ny * d]])
  }
  const cross = (s1, s2) => {
    const [[x1, y1], [x2, y2]] = s1, [[x3, y3], [x4, y4]] = s2
    const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    if (Math.abs(den) < 1e-6) return s1[1]
    const u = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den
    return [x1 + u * (x2 - x1), y1 + u * (y2 - y1)]
  }
  const out = [segs[0][0]]
  for (let i = 0; i < segs.length - 1; i++) out.push(cross(segs[i], segs[i + 1]))
  out.push(segs[segs.length - 1][1])
  return out
}
// pull a polyline's ends in by r0 / r1 units
function trimPath(pts, r0, r1) {
  const q = pts.map(p => [...p])
  const mv = (a, b, r) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + ((b[0] - a[0]) * r) / L, a[1] + ((b[1] - a[1]) * r) / L] }
  q[0] = mv(q[0], q[1], r0)
  q[q.length - 1] = mv(q[q.length - 1], q[q.length - 2], r1)
  return q
}
const dPts = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
// a flow arrow along a polyline: solid (north-south) or dashed (east-west), drawn from its start (p), head at the end
function FlowArrow({ pts, p = 1, o = 1, dash, c = 'var(--text-primary)', w = 3, glow = 0, head = true }) {
  if (o <= 0.001 || p <= 0.001) return null
  const q = partialPts(pts, clamp(p))
  if (q.length < 2) return null
  const a = q[q.length - 2], b = q[q.length - 1]
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
  const hd = (x, y) => `M ${x} ${y} L ${x - 13 * Math.cos(ang) + 7 * Math.sin(ang)} ${y - 13 * Math.sin(ang) - 7 * Math.cos(ang)} L ${x - 13 * Math.cos(ang) - 7 * Math.sin(ang)} ${y - 13 * Math.sin(ang) + 7 * Math.cos(ang)} Z`
  return (
    <g opacity={o} data-obj="flow arrow">
      {glow > 0.001 && <path d={dPts(q)} fill="none" stroke={WARN} strokeWidth={w + 10} opacity={0.32 * glow} strokeLinecap="round" strokeLinejoin="round" />}
      <path d={dPts(q)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? '9 7' : undefined} />
      {head && p >= 0.97 && <path d={hd(b[0], b[1])} fill={c} />}
    </g>
  )
}

// ======================================================================================================================
// 18 · fabric-math — Count the cables (`fabric-grow`)
// ======================================================================================================================

function FabricGrow({ A, P, scene }) {
  const v = scene.visual
  const t = A.t, reduced = A.reduced, b = A.b
  const fs = P ? 19 : 20
  const G4 = fabricGeo(P, 2, 4), G5 = fabricGeo(P, 2, 5), G35 = fabricGeo(P, 3, 5), G36 = fabricGeo(P, 3, 6)
  const G22 = fabricGeo(P, 2, 2)
  const card = (v.board?.deck || [])[3] || {}
  const fabrics = []

  // ---- b0–b1 (and b2 until «fifth»): Riverside, 2 spines × 4 leaves on racks
  const k5 = b === 2 ? A.p('fifth', 0.8, 0, easeInOut) : b > 2 ? 1 : 0
  if (b <= 1 || (b === 2 && k5 < 0.999)) {
    const lo = b === 0 ? 0.4 + 0.6 * A.p('four', 0.5) : 1
    const so = b === 0 ? 0.4 + 0.6 * A.p('two', 0.5) : 1
    const cp = b === 0 ? 0 : b === 1 ? A.p('every', 2.4, 0, lin) : 1
    const cables = {}
    const up = b === 1 ? io(A, 'uplinks', 'downlinks') : 0
    const down = b === 1 ? A.p('downlinks', 0.4) * (1 - A.p('rule', 0.5, 1.2)) : 0
    for (let l = 0; l < 4; l++) for (let s = 0; s < 2; s++) cables[`${l}-${s}`] = { hi: (l === 0 ? up : 0) + (s === 0 ? down : 0) }
    fabrics.push(
      <Fabric key="f24" P={P} t={t} reduced={reduced} spines={2} leaves={4} o={b === 2 ? 1 - A.p('fifth', 0.35) : 1}
        leafO={lo} spineO={so} cableP={cp} cables={cables}
        leafHi={[up, 0, 0, 0].map((x, i) => x + 0.6 * pulse(A, 'four', 1.1, i * 0.12))}
        spineHi={[down, 0].map((x, i) => x + 0.6 * pulse(A, 'two', 1.1, i * 0.12))} />,
    )
  }
  // ---- b2: a fifth rack (+2), then a third spine (+5)
  if (b === 2 && k5 > 0.001) {
    const kA = A.p('add', 0.8, 0, easeInOut)
    const three = A.on('add')
    const G = three ? G35 : G5
    const nS = three ? 3 : 2
    const leafShift = {}
    for (let i = 0; i < 4; i++) leafShift[i] = [(G4.leaves[i][0] - G.leaves[i][0]) * (1 - k5), 0]
    leafShift[4] = [(1 - k5) * 120, 0]
    const spineShift = {}
    if (three) {
      for (let i = 0; i < 2; i++) spineShift[i] = [(G5.spines[i][0] - G35.spines[i][0]) * (1 - kA), 0]
      spineShift[2] = [(1 - kA) * 140, 0]
    }
    const pb = pulse(A, 'bandwidth', 1.6)
    const cables = {}
    for (let l = 0; l < 5; l++) {
      for (let s = 0; s < nS; s++) {
        let p = 1
        if (l === 4 && s < 2) p = A.p('plus2', 0.5, s * 0.35, lin)
        if (s === 2) p = A.p('plus5', 0.35, l * 0.16, lin)
        cables[`${l}-${s}`] = { p, hi: pb + (s === 2 ? 0.8 * bump(A.since('plus5') - l * 0.16, 1.2) : 0) + (l === 4 && s < 2 ? 0.8 * bump(A.since('plus2') - s * 0.35, 1.2) : 0) }
      }
    }
    const touched = io(A, 'touched', 'bandwidth')
    const [lhw] = [54 * G.lS]
    fabrics.push(
      <Fabric key="f5" P={P} t={t} reduced={reduced} spines={nS} leaves={5} o={1} leafO={[1, 1, 1, 1, k5]} spineO={three ? [1, 1, kA] : 1}
        leafShift={leafShift} spineShift={spineShift} cables={cables}
        leafHi={[0, 0, 0, 0, pulse(A, 'fifth', 1.4, 0.5)]} spineHi={three ? [0, 0, pulse(A, 'add', 1.4, 0.5)] : []}>
        {touched > 0.001 && G.leaves.slice(0, 4).map(([x, y], i) => <Check key={i} x={x + lhw + (P ? 12 : 18)} y={y} s={P ? 0.55 : 0.65} o={touched * clamp(A.p('touched', 0.4, i * 0.12) * 1.2)} />)}
      </Fabric>,
    )
  }
  // ---- b3: the trap: 6 leaves × 3 spines, no racks
  const k6 = b === 3 ? A.p('exam', 0.7, 0, easeInOut) : b > 3 ? 1 : 0
  if (b === 3) {
    if (k6 < 0.999) {
      fabrics.push(<Fabric key="f35" P={P} t={t} reduced={reduced} spines={3} leaves={5} o={1 - k6} racks={1 - k6} />)
    }
    fabrics.push(
      <Fabric key="f36" P={P} t={t} reduced={reduced} spines={3} leaves={6} o={k6} racks={0}
        cableP={A.p('eighteen', 1.2, 0, lin)}
        leafHi={Array.from({ length: 6 }, (_, i) => 0.8 * pulse(A, 'six', 1.0, i * 0.08))}
        spineHi={Array.from({ length: 3 }, (_, i) => 0.8 * pulse(A, 'three', 1.0, i * 0.1))}
        stop={[{ kind: 'leaf', a: 0, b: 1, o: io(A, 'never', 'multiplication', 0.3) }]} />,
    )
  }
  // ---- b4: back to Riverside: equal paths, spread across both spines
  if (b === 4) {
    const kB = A.p('answer', 0.7, 0, easeInOut)
    if (kB < 0.999) fabrics.push(<Fabric key="f36b" P={P} t={t} reduced={reduced} spines={3} leaves={6} o={1 - kB} racks={0} />)
    const fo = A.p('servers', 0.5)
    const fo2 = A.p('spread', 0.5)
    const sh = (k, d) => 0.8 * (A.reduced ? 0 : 0.5 + 0.5 * Math.sin(t * 3 + d)) * k
    fabrics.push(
      <Fabric key="f24b" P={P} t={t} reduced={reduced} spines={2} leaves={4} o={kB}
        flows={[
          { via: 0, from: 0, to: 3, o: fo, phase: 0 },
          { via: 0, from: 1, to: 2, o: fo, phase: 0.5 },
          { via: 1, from: 3, to: 0, o: fo2, phase: 0.25 },
          { via: 1, from: 2, to: 1, o: fo2, phase: 0.75 },
        ]}
        paths={[{ via: 0, from: 0, to: 3, p: A.p('paths', 0.9, 0, lin), o: 1 - 0.6 * A.p('spread', 0.4) }, { via: 1, from: 0, to: 3, p: A.p('spread', 0.9, 0, lin) }]}
        serverHi={{ '0-1': sh(fo, 0), '3-1': sh(fo, 1), '1-0': sh(fo, 2), '2-2': sh(fo, 3) }} />,
    )
  }
  // ---- b5: Lab 19's model: 2 spines, 2 leaves (leaves 1 and 2 slide to the 2-leaf spots)
  if (b === 5) {
    const kS = A.p('small', 0.9, 0, easeInOut)
    const gone = 1 - A.p('small', 0.5)
    const dead = A.on('power') ? [0] : []
    const ok = A.p('flowing', 0.5)
    const rt = A.p('routers', 0.5)
    fabrics.push(
      <Fabric key="f22" P={P} t={t} reduced={reduced} spines={2} leaves={4} racks={1 - A.p('nineteen', 0.5)} rackLabels={1 - A.p('nineteen', 0.5)}
        leafO={[gone, 1, 1, gone]} leafShift={{ 1: [(G22.leaves[0][0] - G4.leaves[1][0]) * kS, 0], 2: [(G22.leaves[1][0] - G4.leaves[2][0]) * kS, 0] }}
        dead={rt > 0.001 ? [] : dead} cables={rt > 0.001 && dead.length ? { '0-0': { grey: 1 }, '1-0': { grey: 1 }, '2-0': { grey: 1 }, '3-0': { grey: 1 } } : {}}
        flows={[{ via: 0, from: 0, to: 3, o: gone, phase: 0 }, { via: 1, from: 3, to: 0, o: gone, phase: 0.5 }, { via: 1, from: 1, to: 2, o: ok, phase: 0 }, { via: 1, from: 2, to: 1, o: ok, phase: 0.5 }]}
        paths={[
          { via: 0, from: 1, to: 2, p: A.p('trace', 0.9, 0, lin), o: 1 - A.p('power', 0.4, 0.3) },
          { via: 1, from: 1, to: 2, p: A.p('flowing', 0.8, 0, lin) },
        ]}>
        {rt > 0.001 && [
          ...G4.spines.map((p, i) => ({ p, sw: 54 * G4.sS, sh: 20 * G4.sS, dead: dead.includes(i) })),
          ...[1, 2].map(i => ({ p: [G4.leaves[i][0] + (i === 1 ? G22.leaves[0][0] - G4.leaves[1][0] : G22.leaves[1][0] - G4.leaves[2][0]) * kS, G4.leaves[i][1]], sw: 54 * G4.lS, sh: 20 * G4.lS })),
        ].map(({ p: [x, y], sw: hw, sh: hh, dead: dd }, i) => (
          <g key={`rt${i}`} opacity={rt} data-obj="router stand-in">
            <rect x={x - hw - 3} y={y - hh - 3} width={2 * hw + 6} height={2 * hh + 6} rx="6" fill="var(--background)" />
            <Dev type="router" x={x} y={y} s={P ? 0.62 : 0.85} t={t} reduced={reduced} dead={dd ? 1 : 0} hi={0.7 * pulse(A, 'routers', 1.2, 0.3 + i * 0.1)} />
          </g>
        ))}
        {ok > 0.001 && <Check x={G22.spines[1][0] + (P ? 44 : 64)} y={G22.spines[1][1] - (P ? 20 : 24)} s={P ? 0.65 : 0.8} o={ok} />}
      </Fabric>,
    )
  }

  // ---- the counter (short forms), the rule line, growth tags, the ghost formula
  // desktop: the shared slots; phone: one big equation line in the band under the racks + the rule line under it
  const cS = P ? [270, 548, 'middle'] : G4.counter, gS = P ? [270, 548, 'middle'] : G4.growth, rS = P ? [270, 594, 'middle'] : G4.rule
  const cs = P ? 30 : fs, rs = P ? 22 : fs
  const cp1 = b === 1 ? A.p('every', 2.4, 0, lin) : 0
  const n = Math.min(8, Math.floor(cp1 * 8 + 1e-6))
  const cnt = []
  cnt.push({ text: '? cables', o: b <= 1 ? io(A, 'cables', 'every', 0.3) : 0, at: cS })
  if (b === 1) cnt.push({ text: `${n} cables`, o: io(A, 'every', 'eight', 0.2, 0, 0) * (n > 0 ? 1 : 0), at: cS })
  cnt.push({ text: '4 × 2 = 8', o: (b === 1 || b === 2) ? io(A, 'eight', 'fifth', 0.3) : 0, at: cS, hi: pulse(A, 'eight', 1.2) })
  // b3: the equation builds on its words: "6 ×" («six», after the mesh formula has gone), "6 × 3" («three»), "= 18" («eighteen»)
  const eqText = b === 3 ? (A.on('eighteen') ? '6 × 3 = 18' : A.on('three') ? '6 × 3' : '6 ×') : '6 × 3 = 18'
  const eqAt = P ? cS : [660, 412, 'middle']
  cnt.push({ text: eqText, o: b === 3 ? A.p('six', 0.3) : b === 4 ? 1 - A.p('answer', 0.4) : 0, at: eqAt, big: true, hi: pulse(A, 'eighteen', 1.4, 0.1) + 0.5 * pulse(A, 'six2', 0.9) })
  cnt.push({ text: '4 × 2 = 8', o: b === 4 ? A.p('answer', 0.4, 0.4) : b === 5 ? 1 - A.p('nineteen', 0.4) : 0, at: cS })
  let ruleO = 0
  if (b === 1) ruleO = A.p('rule', 0.3)
  if (b === 2) ruleO = P ? 1 : 1 - A.p('growing', 0.4)
  if (b === 3) {
    const base = P ? 1 : A.p('exam', 0.4, 0.3)
    const dim = (1 - 0.65 * A.p('trap', 0.4)) * (P ? 1 : 1 - A.p('trap', 0.3))
    ruleO = base * mix(dim, 1, A.p('multiplication', 0.4))
  }
  if (b === 4) ruleO = 1
  if (b === 5) ruleO = 1 - A.p('nineteen', 0.4)
  const ruleText = v.rule?.[0] || 'cables = leaves × spines'
  const ruleP = b === 1 ? tp(A, 'rule', ruleText) : 1
  const tags = [
    { text: v.growTags?.[0]?.[0] || '+2', o: b === 2 ? io(A, 'plus2', 'add', 0.3) : 0 },
    { text: v.growTags?.[1]?.[0] || '+1 spine = +5 cables', o: b === 2 ? A.p('plus5', 0.3, 0.2) : b === 3 ? 1 - A.p('exam', 0.3) : 0 },
  ]
  const ghostText = v.ghostFormula?.[0] || 'n × (n − 1) ÷ 2'
  // the mesh formula appears on «trap», is struck out on «formula», fades on «multiplication»
  const ghostO = b === 3 ? io(A, 'trap', 'multiplication', 0.4) : 0
  const strikeP = b === 3 ? A.p('formula', 0.4, 0, lin) : 0

  // ---- the dock chip (card 4) and the FourQs growth chip
  const dockIn = A.p('riverside', 0.5)
  const doneK = b === 4 ? A.p('done', 0.4) : b > 4 ? 1 : 0
  const chipK = b === 2 ? (P ? A.p('growing', 0.4) * (1 - A.p('growing', 0.4, 2.5)) : A.p('growing', 0.4)) : b === 3 && !P ? 1 - A.p('exam', 0.4) : 0
  const dockSwap = P ? 1 - chipK : 1
  const dockText = card.dock || 'Riverside · why spine and leaf?'
  const doneText = card.dockDone || 'Riverside ✓ · equal paths'
  const dS = sinceIn(A, 'done')

  // ---- the X-ray film on rack 1 (b0–b2 until «fifth»)
  const filmO = A.p('xrays', 0.5) * (b === 2 ? 1 - A.p('fifth', 0.3) : b > 2 ? 0 : 1)
  const fx = P ? 66 : 150, fy = P ? 384 : 380
  const fl = P ? [66, 354] : [150, 418]

  // ---- "3 switches" on each path (b4): numbered badges on the first path + one tag
  const pathO = b === 4 ? A.p('paths', 0.4, 0.4) : 0
  const tor = G4.tor
  const L = G4.leaves, Sp = G4.spines
  const badges = [[L[0][0] - (P ? 40 : 56), L[0][1]], [Sp[0][0] - (P ? 40 : 56), Sp[0][1]], P ? [L[3][0] + 30, L[3][1] - 24] : [L[3][0] + 56, L[3][1]]]

  // ---- Lab 19
  const lab = v.lab || {}
  const labFull = `Lab ${lab.lab || 19} · ${lab.text || ''}`

  return (
    <g>
      {fabrics}
      {filmO > 0.001 && <g opacity={filmO} transform={`translate(${fx} ${fy}) scale(${P ? 0.9 : 1.1})`}><FilmGlyph /></g>}
      {filmO > 0.001 && <Lt x={fl[0]} y={fl[1]} s={19} w={800} o={filmO}>X-rays</Lt>}
      {cnt.map((c, i) => {
        if (c.o <= 0.001) return null
        const csz = c.big ? 30 : cs
        const an = c.at[2] || 'end', W = tw(c.text, csz, 0.6)
        const x0 = an === 'middle' ? c.at[0] - W / 2 : c.at[0] - W
        return (
          <g key={`c${i}`} opacity={c.o}>
            {(c.hi || 0) > 0.001 && <rect x={x0 - 10} y={c.at[1] - csz - 4} width={W + 20} height={csz + 14} rx="10" fill={WARN} opacity={0.3 * c.hi} />}
            <Lt x={c.at[0]} y={c.at[1]} s={csz} w={800} anchor={an}>{c.text}</Lt>
          </g>
        )
      })}
      {ruleO > 0.001 && <Lt x={rS[0]} y={rS[1]} s={rs} w={800} anchor={rS[2] || 'end'} o={ruleO}>{typ(ruleText, ruleP)}</Lt>}
      {tags.map((g, i) => g.o > 0.001 && <Lt key={`g${i}`} x={gS[0]} y={gS[1]} s={cs} w={800} anchor={gS[2] || 'end'} o={g.o}>{g.text}</Lt>)}
      {ghostO > 0.001 && (() => {
        const gq = P ? gS : [660, 412, 'middle']
        const gs = 30
        const W = tw(ghostText, gs, 0.56)
        const an = gq[2] || 'end'
        const x0 = an === 'middle' ? gq[0] - W / 2 : gq[0] - W
        const sy = gq[1] - gs * 0.34
        return (
          <g opacity={ghostO} data-obj="mesh formula">
            <Lt x={gq[0]} y={gq[1]} s={gs} w={700} anchor={an} fill="var(--text-secondary)">{ghostText}</Lt>
            {strikeP > 0.001 && <line x1={x0 - 6} y1={sy} x2={x0 - 6 + (W + 12) * strikeP} y2={sy} stroke="var(--text-primary)" strokeWidth="3.4" strokeLinecap="round" />}
            <XBadge x={x0 - 30} y={gq[1] - gs * 0.36} s={0.75} tone="neutral" o={strikeP} />
          </g>
        )
      })()}
      {pathO > 0.001 && (
        <g opacity={pathO}>
          {badges.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={P ? 12 : 13} fill="var(--surface)" stroke={WARN} strokeWidth="2.4" />
              <Txt x={x} y={y + 6.5} s={P ? 19 : 18} w={900}>{i + 1}</Txt>
            </g>
          ))}
          <Lt x={tor[0]} y={tor[1]} s={fs} w={800}>{v.paths?.[0] || '3 switches'}</Lt>
        </g>
      )}
      {dockIn > 0.001 && (
        <g>
          <DockChip P={P} text={dockText} mark="open" o={dockIn * (1 - doneK) * dockSwap} hi={pulse(A, 'riverside', 1.2, 0.3)} />
          <DockChip P={P} text={doneText} mark="done" o={doneK * dockSwap} hi={dS != null ? bump(dS, 1.2) : 0} />
          {dS != null && <Burst x={P ? 506 - 40 : 60} y={46} s={dS} r={30} reduced={reduced} />}
        </g>
      )}
      {chipK > 0.001 && <FourQs P={P} chip={2} chipO={chipK} hi={pulse(A, 'growing', 1.2, 0.3)} />}
      {b === 5 && (
        <LabStrip P={P} y={P ? 570 : 456} lab={lab.lab || 19} text={lab.text} o={A.p('nineteen', 0.4)} p={tp(A, 'nineteen', labFull)}
          sub={lab.sub} subP={tp(A, 'routers', lab.sub)} />
      )}
    </g>
  )
}
// the X-ray film (np-1-5 FilmIcon's drawing, kept local so it can sit beside rack 1)
function FilmGlyph() {
  return (
    <g data-obj="xray film">
      <rect x="-15" y="-12" width="30" height="24" rx="2" fill="var(--text-secondary)" opacity="0.55" />
      <rect x="-15" y="-12" width="30" height="24" rx="2" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" />
      <line x1="0" y1="-9" x2="0" y2="9" stroke="var(--background)" strokeWidth="1.8" />
      {[-5, 0, 5].map(dy => <path key={dy} d={`M -10 ${dy + 2} Q -5 ${dy - 3} -1 ${dy} M 10 ${dy + 2} Q 5 ${dy - 3} 1 ${dy}`} fill="none" stroke="var(--background)" strokeWidth="1.6" strokeLinecap="round" />)}
    </g>
  )
}

// ======================================================================================================================
// 19 · flows — North-south and east-west (`flow-compass`)
// ======================================================================================================================

function flowsGeo(P) {
  return P ? {
    ring: [270, 230],
    usersPath: [[110, 112], [236, 170], [256, 192], [256, 330]],
    usersTag: [240, 214, 'end'],
    company: [[36, 290], [36, 314], [36, 338]],
    office: [[18, 40], [134, 40], [134, 224], [522, 224], [522, 656], [18, 656]],
    officeTag: [30, 210, 'start'],
    hallPath: [[90, 150], [90, 300], [226, 300], [254, 334]],
    hallTag: [100, 290, 'start'],
    nsTag: [284, 262, 'start'], ewTag: [36, 420, 'start'],
    userLbl: [[284, 256], [284, 280]], srvLbl: [[36, 420], [36, 444]], srvAnchor: 'start',
    edge: [40, 230, 500], edgeTag: [504, 222, 'end'],
    era: [36, 290, 'start'], calls: [500, 290, 'end'],
    bars: { rows: [{ lbl: [[36, 282]], bar: [36, 290, 200] }, { lbl: [[36, 328], [36, 352]], bar: [140, 342, 200] }] }, spineGlyph: [180, 622], spineTag: [204, 628], spineCheck: [398, 621],
  } : {
    ring: [480, 236],
    usersPath: [[250, 112], [430, 170], [462, 196], [462, 352]],
    usersTag: [450, 300, 'end'],
    company: [[60, 168], [60, 192]],
    office: [[40, 40], [330, 40], [330, 226], [868, 226], [868, 520], [40, 520]],
    officeTag: [56, 210, 'start'],
    hallPath: [[236, 150], [236, 322], [436, 322], [462, 352]],
    hallTag: [248, 308, 'start'],
    nsTag: [500, 300, 'start'], ewTag: [720, 322, 'middle'],
    userLbl: [[500, 296]], srvLbl: [[480, 492]], srvAnchor: 'middle',
    edge: [96, 236, 844], edgeTag: [846, 226, 'end'],
    era: [96, 290, 'start'], calls: [846, 284, 'end'],
    bars: { rows: [{ lbl: [[60, 128]], bar: [60, 138, 340] }, { lbl: [[60, 186]], bar: [60, 196, 340] }] }, spineGlyph: [440, 485], spineTag: [470, 492], spineCheck: [672, 486],
  }
}

function FlowCompass({ A, P, scene }) {
  const v = scene.visual
  const t = A.t, reduced = A.reduced, b = A.b
  const fs = P ? 19 : 20
  const F = flowGeo(P, 'flows')
  const g = flowsGeo(P)
  const mapK = b === 6 ? A.p('brightwaters', 0.6, 0, easeInOut) : b > 6 ? 1 : 0

  // ---------------- b0–b5: the FlowView
  let flowEl = null
  if (mapK < 0.999) {
    const srvO = b === 0 ? 0.35 + 0.65 * A.p('servers', 0.5) : 1
    const asked = b === 4 ? pulse(A, 'asked', 1.2) : 0
    const servers = {}
    for (const k of Object.keys(F.servers)) servers[k] = { o: srvO, hi: pulse(A, 'flows', 1.2) + (k === 'web' ? asked + (b === 4 ? pulse(A, 'today', 1.2, 0.9) : 0) : 0) }
    // outline: hidden while the office outline shows (b3 «office» → «exam»)
    const officeK = b === 3 ? A.p('office', 0.5) * (1 - A.p('exam', 0.5)) : 0
    const outline = {
      o: 1 - officeK,
      tag: v.outline || 'data center',
      tagO: b === 2 ? A.p('data', 0.3) : b > 2 ? 1 : 0,
      tagP: b === 2 ? tp(A, 'data', 'data center') : 1,
      glow: b === 2 ? A.p('boundary', 0.4) * (1 - A.p('boundary', 0.5, 2.0)) : 0,
    }
    const ns = { o: b === 1 ? A.p('northsouth', 0.2) : b > 1 ? 1 : 0, p: b === 1 ? A.p('northsouth', 0.8) : 1, glow: b === 1 ? pulse(A, 'page1', 1.6) : b === 3 ? A.p('user', 0.4) : 0 }
    // b1 arcs (between neighbours) → b4 the call chain
    const arcs = []
    const pairs1 = P ? [['web', 'app'], ['login', 'cache'], ['cache', 'database']] : [['login', 'cache'], ['cache', 'web'], ['web', 'app'], ['app', 'database']]
    const a1O = b >= 1 && b <= 3 ? 1 : b === 4 ? 1 - A.p('years', 0.4) : 0
    const a1Hi = b === 3 ? A.p('ew2', 0.4) : 0
    if (a1O > 0.001) pairs1.forEach(([a, bb], i) => arcs.push({ a, b: bb, heads: 2, o: a1O, p: b === 1 ? A.p('between', 0.6, i * 0.18) : 1, hi: a1Hi }))
    if (b >= 4) {
      const calls = P
        ? [['web', 'app', 'web'], ['app', 'database', 'database'], ['app', 'cache', 'cache'], ['app', 'login', 'login']]
        : [['web', 'app', 'web'], ['app', 'database', 'database'], ['app', 'cache', 'cache', 310], ['app', 'login', 'login', 290]]
      calls.forEach(([a, bb, cue, peak]) => arcs.push({ a, b: bb, peak, o: 1, p: b === 4 ? A.p(cue, 0.6) : 1, hi: b === 4 ? pulse(A, cue, 1.2, 0.4) : 0 }))
    }
    const cloud = { o: A.p('internet', 0.5), lbl: P ? 1 - officeK : 1 }
    const compass = { o: A.p('map', 0.6), lit: { N: A.p('north', 0.4), S: A.p('servers', 0.4), E: A.p('east', 0.4), W: A.p('west', 0.4) } }
    const usersO = b === 2 ? A.p('users', 0.5) : b === 3 ? 1 - A.p('exam', 0.5, 0.3) : 0
    flowEl = (
      <FlowView P={P} t={t} reduced={reduced} set="flows" o={1 - mapK} compass={compass} cloud={cloud} users={{ o: usersO }}
        firewall={{ o: A.p('internet', 0.5, 0.25), label: v.firewall, hi: b === 1 ? pulse(A, 'out', 1.2) : 0 }} outline={outline} servers={servers} ns={ns} arcs={arcs}>
        <FlowExtras A={A} P={P} v={v} g={g} F={F} fs={fs} officeK={officeK} />
      </FlowView>
    )
  }

  // ---------------- b6–b7: Brightwater's own flows on the BrightMap
  let mapEl = null
  if (mapK > 0.001) mapEl = <FlowsMap A={A} P={P} v={v} mapK={mapK} fs={fs} />

  return (
    <g>
      {flowEl}
      {mapEl}
    </g>
  )
}

function FlowExtras({ A, P, v, g, F, fs, officeK }) {
  const b = A.b
  const out = []
  // b1 tags
  const nsTagO = b >= 1 && b <= 3 ? io(A, 'northsouth', 'user', 0.3, 0.6) : 0
  const ewTagO = b >= 1 && b <= 3 ? io(A, 'eastwest', 'user', 0.3) : 0
  if (nsTagO > 0.001) out.push(<Lt key="ns" x={g.nsTag[0]} y={g.nsTag[1]} s={fs} w={800} anchor={g.nsTag[2]} o={nsTagO}>{v.nsTag?.[0] || 'north-south'}</Lt>)
  // b1: the network's edge (the outline's top) on «edge», a ring where the arrow crosses it, packets up and down
  if (b <= 2) {
    const eO = b === 1 ? A.p('edge1', 0.3) : b === 2 ? 1 - A.p('boundary', 0.4) : 0
    const eP = b === 1 ? A.p('edge1', 0.8, 0, lin) : 1
    if (eO > 0.001) {
      const [x0, y, x1] = g.edge
      out.push(<line key="edge" x1={x0} y1={y} x2={mix(x0, x1, eP)} y2={y} stroke={WARN} strokeWidth="7" strokeLinecap="round" opacity={0.55 * eO} />)
      out.push(<Lt key="edgeT" x={g.edgeTag[0]} y={g.edgeTag[1]} s={fs} w={800} anchor={g.edgeTag[2]} o={eO * (b === 1 ? A.p('edge1', 0.3, 0.3) : 1)}>{'the edge'}</Lt>)
    }
    if (b === 1) {
      const rk = pulse(A, 'northsouth', 1.8, 0.5)
      if (rk > 0.001) out.push(<CrossRing key="r1" x={g.ring[0]} y={g.ring[1]} o={rk} k={rk} />)
      const s0 = A.since('northsouth') - 1.0
      if (Number.isFinite(s0) && s0 >= 0) {
        const x = F.nsX, y0 = F.nsTop + 14, y1 = F.servers.web[1] - (P ? 34 : 40)
        for (let k = 0; k < 2; k++) {
          const q = (((reduced0(A) ? 0.3 : s0 * 0.42) + k * 0.5) % 1 + 1) % 1
          const y = k === 0 ? mix(y0, y1, q) : mix(y1, y0, q)
          out.push(<rect key={`pp${k}`} x={x - 9} y={y - 6} width="18" height="12" rx="3" fill={WARN} stroke="var(--text-primary)" strokeWidth="1.4" opacity={clamp(s0 * 2)} />)
        }
      }
    }
  }
  if (ewTagO > 0.001) out.push(<Lt key="ew" x={g.ewTag[0]} y={g.ewTag[1]} s={fs} w={800} anchor={g.ewTag[2]} o={ewTagO}>{v.ewTag?.[0] || 'east-west'}</Lt>)
  // b2: the crossing ring
  const ringO = b === 2 ? A.p('crossing', 0.35) : b === 3 ? 1 - A.p('office', 0.4) : 0
  if (ringO > 0.001) out.push(<CrossRing key="ring" x={g.ring[0]} y={g.ring[1]} o={ringO} k={b === 2 ? A.p('crossing', 0.4, 0, backOut) : 1} />)
  // b2: the users' arrow (solid, crossing the edge) → b3 «hall»: a dashed sideways path inside the office
  const uA = b === 2 ? A.p('users', 0.9, 0.3, lin) : b === 3 ? 1 : 0
  const uO = b === 2 ? 1 : b === 3 ? 1 - A.p('hall', 0.4) : 0
  if (uO > 0.001 && uA > 0.001) out.push(<FlowArrow key="ua" pts={g.usersPath} p={uA} o={uO} glow={b === 2 ? pulse(A, 'ns2', 1.4) : 0} />)
  const uTagO = b === 2 ? A.p('ns2', 0.3) : b === 3 ? 1 - A.p('office', 0.4) : 0
  if (uTagO > 0.001) out.push(<Lt key="ut" x={g.usersTag[0]} y={g.usersTag[1]} s={fs} w={800} anchor={g.usersTag[2]} o={uTagO}>{v.usersNs?.[0] || 'north-south'}</Lt>)
  const hallO = b === 3 ? A.p('hall', 0.4) * (1 - A.p('exam', 0.4)) : 0
  if (hallO > 0.001) out.push(<FlowArrow key="hall" pts={g.hallPath} p={A.p('hall', 0.8, 0, lin)} o={hallO} dash />)
  const hallTagO = b === 3 ? A.p('inside', 0.3) * (1 - A.p('exam', 0.4)) : 0
  if (hallTagO > 0.001) out.push(<Lt key="ht" x={g.hallTag[0]} y={g.hallTag[1]} s={fs} w={800} anchor={g.hallTag[2]} o={hallTagO}>{v.hallEw?.[0] || 'east-west'}</Lt>)
  // b2: "same company, outside the data center" (built on «company», completed on «outside»)
  const comp = pick(P, v.company) || []
  const compO = b === 2 ? 1 : b === 3 ? 1 - A.p('office', 0.4) : 0
  if (compO > 0.001 && b >= 2) {
    const stage = comp.reduce((acc, [lines, cue], i) => (A.on(cue) ? i : acc), -1)
    if (stage >= 0) {
      const [lines, cue] = comp[stage]
      const prevN = stage > 0 ? comp[stage - 1][0].length : 0
      lines.forEach((l, i) => {
        const p = i < prevN && comp[stage - 1][0][i] === l ? 1 : tp(A, cue, l, (i - prevN) * 0.4)
        const at = g.company[i]
        out.push(<Lt key={`co${i}`} x={at[0]} y={at[1]} s={fs} w={800} anchor="start" o={compO * (stage === 0 ? A.p(cue, 0.3) : 1)}>{typ(l, p)}</Lt>)
      })
    }
  }
  // b3: the office outline
  if (officeK > 0.001) {
    out.push(<Hull key="off" pts={g.office} o={officeK} p={b === 3 ? A.p('office', 0.7, 0, lin) : 1} c="var(--text-secondary)" />)
    out.push(<Lt key="offt" x={g.officeTag[0]} y={g.officeTag[1]} s={fs} w={800} anchor={g.officeTag[2]} fill="var(--text-secondary)" o={officeK}>{v.office?.[0] || 'office'}</Lt>)
  }
  // b3: the exam's two labels
  const userO = b === 3 ? A.p('user', 0.3) : b === 4 ? 1 - A.p('years', 0.4) : 0
  const srvO = b === 3 ? A.p('ew2', 0.3) : b === 4 ? 1 - A.p('years', 0.4) : 0
  const uL = pick(P, v.userServer) || (P ? ['user → server:', 'north-south'] : 'user → server: north-south')
  const sL = pick(P, v.serverServer) || (P ? ['server → server:', 'east-west'] : 'server → server: east-west')
  const lines = (x) => (Array.isArray(x) ? x : [x])
  if (userO > 0.001) lines(uL).forEach((l, i) => out.push(<Lt key={`ul${i}`} x={g.userLbl[i][0]} y={g.userLbl[i][1]} s={fs} w={800} anchor="start" o={userO}>{l}</Lt>))
  if (srvO > 0.001) lines(sL).forEach((l, i) => out.push(<Lt key={`sl${i}`} x={g.srvLbl[i][0]} y={g.srvLbl[i][1]} s={fs} w={800} anchor={g.srvAnchor} o={srvO}>{l}</Lt>))
  // b4: then and now
  if (b >= 4) {
    const era = v.era || [['years ago', 'years'], ['today', 'today']]
    const yO = b === 4 ? io(A, 'years', 'today', 0.4) : 0
    const tO = b === 4 ? A.p('today', 0.4, 0.2) : P && b === 5 ? 1 - A.p('ew5', 0.4) : 1
    if (yO > 0.001) out.push(<Lt key="ya" x={g.era[0]} y={g.era[1]} s={fs} w={800} anchor={g.era[2]} o={yO}>{era[0][0]}</Lt>)
    if (tO > 0.001) out.push(<Lt key="td" x={g.era[0]} y={g.era[1]} s={fs} w={800} anchor={g.era[2]} o={tO}>{era[1][0]}</Lt>)
    // request / reply packets on the north-south arrow
    if (b === 4) {
      const x = F.nsX, y0 = F.nsTop + 12, y1 = F.servers.web[1] - (P ? 34 : 40)
      const pk = (key, dur, delay, up) => {
        const s = A.since(key) - delay
        if (!Number.isFinite(s) || s < 0 || s > dur + 0.4) return null
        const q = clamp(s / dur)
        const y = up ? mix(y1, y0, q) : mix(y0, y1, q)
        return <rect key={`pk${key}${delay}`} x={x - 9} y={y - 6} width="18" height="12" rx="3" fill={WARN} stroke="var(--text-primary)" strokeWidth="1.4" opacity={1 - clamp((s - dur) / 0.4)} />
      }
      out.push(pk('years', 1.6, 0.4, false), pk('answered', 1.2, 0, true), pk('today', 1.2, 0.2, false))
    }
    // the call counter
    const cO = b === 4 ? A.p('dozens', 0.3) : b === 5 ? 1 : 0
    if (cO > 0.001) {
      const n = b === 4 ? Math.round(6 * (A.p('web', 0.6, 0, lin) + A.p('database', 0.6, 0, lin) + A.p('cache', 0.6, 0, lin) + A.p('login', 0.6, 0, lin))) : 24
      out.push(<Lt key="calls" x={g.calls[0]} y={g.calls[1]} s={fs} w={800} anchor={g.calls[2]} o={cO}>{`calls: ${n}`}</Lt>)
    }
  }
  // b5: the balance tips, then spine and leaf + ✓
  if (b === 5) {
    // two labelled bars, growing on their words: east-west (24 calls) far longer than north-south (1 request)
    const bars = [
      { key: 'ew5', lines: P ? ['east-west: 24 calls'] : ['east-west: 24 calls'], k: 1, dash: true },
      { key: 'ns5', lines: P ? ['north-south:', '1 request'] : ['north-south: 1 request'], k: 1 / 24 },
    ]
    bars.forEach((br, i) => {
      const row = g.bars.rows[i]
      const o = A.p(br.key, 0.3)
      if (o <= 0.001) return
      const grow = A.p(br.key, 0.9, 0.2, easeInOut)
      const [bx, by, bw] = row.bar
      const L = Math.max(8, bw * br.k) * grow
      const hl = i === 0 ? 0.8 * pulse(A, 'outweighs', 1.4) : 0
      br.lines.forEach((l, j) => out.push(<Lt key={`bl${i}${j}`} x={row.lbl[j][0]} y={row.lbl[j][1]} s={fs} w={800} anchor="start" o={o}>{l}</Lt>))
      out.push(
        <g key={`bb${i}`} opacity={o} data-obj="flow bar">
          {hl > 0.001 && <rect x={bx - 4} y={by - 4} width={L + 8} height="22" rx="7" fill={WARN} opacity={0.35 * hl} />}
          <rect x={bx} y={by} width={Math.max(0.5, L)} height="14" rx="4" fill="var(--text-primary)" opacity="0.85" />
        </g>,
      )
    })
    const sO = A.p('spine', 0.5)
    if (sO > 0.001) {
      out.push(<g key="slg" opacity={sO} transform={`translate(${g.spineGlyph[0]} ${g.spineGlyph[1]}) scale(${mix(0.4, P ? 0.85 : 0.9, A.p('spine', 0.5, 0, backOut))})`}><Glyph kind="spine-leaf" c="var(--text-primary)" /></g>)
      out.push(<Lt key="slt" x={g.spineTag[0]} y={g.spineTag[1]} s={fs} w={800} anchor="start" o={sO}>{typ(v.spineLeaf?.[0] || 'spine and leaf', tp(A, 'spine', 'spine and leaf'))}</Lt>)
    }
    const eq = A.p('equal', 0.35, 0, backOut)
    if (eq > 0.001) out.push(<Check key="eq" x={g.spineCheck[0]} y={g.spineCheck[1]} s={P ? 0.65 : 0.7} o={clamp(eq)} />)
  }
  return <g>{out}</g>
}

function flowsMapGeo(P) {
  const S = brightSlots(P)
  const N = S.nodes
  const c = id => [N[id].x, N[id].y]
  return P ? {
    inet: trimPath(offsetPath([c('FrontDesk'), c('SW1'), c('R1'), c('ISP'), c('WebHost')], 12), 26, 22),
    kennel: trimPath(offsetPath([c('KennelPC'), c('AnnexSW'), c('ClinicFiber'), c('SW1'), c('Records')], [12, 12, 24, -12]), 26, 30),
    logs: trimPath(offsetPath([c('R1'), c('SW1'), c('Records')], 12), 24, 30),
    edgeRing: [254, 204],
    customer: [500, 200], customerTag: null,
    custPath: [[492, 184], [452, 138]], vpcRing: [470, 152],
    legend: [[36, 48], [262, 48]], legendShort: true,
    labChip: [270, 46, 'middle'],
  } : {
    inet: trimPath(offsetPath([c('FrontDesk'), c('SW1'), c('R1'), c('ISP'), c('WebHost')], 12), 30, 30),
    kennel: trimPath(offsetPath([c('KennelPC'), c('AnnexSW'), c('ClinicFiber'), c('SW1'), c('Records')], [12, 26, 26, -12]), 30, 36),
    logs: trimPath(offsetPath([c('R1'), c('SW1'), c('Records')], 12), 28, 36),
    edgeRing: [468, 190],
    customer: [690, 60], customerTag: [668, 66, 'end'],
    custPath: [[708, 70], [784, 118]], vpcRing: [744, 93],
    legend: [[50, 110], [50, 140]], legendShort: false,
    labChip: [40, 48, 'start'],
  }
}

function FlowsMap({ A, P, v, mapK, fs }) {
  const t = A.t, reduced = A.reduced, b = A.b
  const S = brightSlots(P)
  const g = flowsMapGeo(P)
  const away = { o: 0 }
  // b6 events
  const bO = b === 6 ? A.p('clinic', 0.4) : 1
  const bP = b === 6 ? A.p('clinic', 1.0, 0, lin) : 1
  const leaveGlow = b === 7 ? pulse(A, 'leave', 1.4) : 0
  const inGlow = b === 6 ? pulse(A, 'in6', 1.4) : 0
  const nsDim = b === 6 ? 1 - 0.6 * A.p('kennelpc', 0.4) : 0.4
  const inetP = b === 6 ? A.p('inet6', 1.4, 0, lin) : 1
  const custP = b === 6 ? A.p('network', 0.7, 0, lin) : 1
  const kenP = b === 6 ? A.p('kennelpc', 1.6, 0.2, lin) : 1
  const logP = b === 6 ? A.p('logs', 1.0, 0, lin) : 1
  const ewPulse = b === 7 ? pulse(A, 'updown', 1.2) : 0
  const pagePulse = b === 7 ? pulse(A, 'page', 1.4) : 0
  const ringFlash = b === 7 ? pulse(A, 'out7', 1.2) : 0
  const bookK = b === 6 ? A.p('booking', 0.3) : 1
  const legendO = [b === 6 ? A.p('ns6', 0.4) : 1, b === 6 ? A.p('ew6', 0.4) : 1]
  const legendGlow = b === 7 ? pulse(A, 'counts', 1.4) : 0
  const labO = b === 7 ? A.p('seventeen', 0.4) : 0
  const legendLane = P ? 1 - labO : 1
  const legend = v.legend || []
  const strip = s => String(s || '').replace(/^[—-]+(\s*-\s*)?\s*/, '').replace(/^-\s*-\s*/, '')
  const southO = b === 7 ? A.p('page', 0.4) : 0
  const custO = b === 6 ? A.p('customers', 0.4) : 1
  const labText = v.labChip?.[0] || 'Lab 17 · sort the clinic’s flows'
  return (
    <g opacity={mapK}>
      <BrightMap P={P} t={t} reduced={reduced} annexO={0}
        nodes={{ BackupISP: away, modem: away, Records: { hi: pagePulse * 0.6 } }}
        lbl={{ Cloud: b === 6 ? (A.on('booking') ? bookK : 1 - A.p('booking', 0.15)) : 1 }}
        names={{ Cloud: A.on('booking') || b > 6 ? (v.booking?.[0] || 'booking site') : 'Cloud' }}
        boundary={{ o: bO, p: bP, glow: leaveGlow + inGlow, tag: pick(P, v.inside) || 'inside the clinic', tagO: b === 6 ? A.p('clinic', 0.4, 0.5) : 1, tagP: b === 6 ? tp(A, 'clinic', 'inside the clinic', 0.5) : 1 }}
        vpc={{ o: b === 6 ? A.p('cloud', 0.4) : 1, p: b === 6 ? A.p('cloud', 0.8, 0, lin) : 1, tag: v.vpc?.[0] || 'cloud VPC', tagO: b === 6 ? A.p('cloud', 0.4, 0.4) : 1 }}
        tags={[{ slot: 'south', text: v.downNotSouth?.[0] || '↓ ≠ south', c: WARN, o: southO }]}>
        {/* north-south: the clinic to WebHost (left lane), the customer to the cloud */}
        <FlowArrow pts={g.inet} p={inetP} o={nsDim} glow={ringFlash * 0.6} />
        <CrossRing x={g.edgeRing[0]} y={g.edgeRing[1]} o={(b === 6 ? A.p('edge', 0.3) : 1) * nsDim + ringFlash * 0.6} k={b === 6 ? A.p('edge', 0.4, 0, backOut) : 1} />
        <Person x={g.customer[0]} y={g.customer[1]} o={custO} />
        {g.customerTag && <Lt x={g.customerTag[0]} y={g.customerTag[1]} s={fs} w={800} anchor="end" o={custO}>{v.customer?.[0] || 'customer'}</Lt>}
        <FlowArrow pts={g.custPath} p={custP} o={(b === 6 ? A.p('network', 0.2) : 1) * nsDim} />
        <CrossRing x={g.vpcRing[0]} y={g.vpcRing[1]} o={(b === 6 ? A.p('network', 0.3, 0.4) : 1) * nsDim + ringFlash * 0.6} k={b === 6 ? A.p('network', 0.4, 0.4, backOut) : 1} />
        {/* east-west: KennelPC → Records (right of travel), R1 → Records (right lane of R1–SW1) */}
        <FlowArrow pts={g.kennel} p={kenP} o={b === 6 ? A.p('kennelpc', 0.2) : 1} dash glow={ewPulse} />
        <FlowArrow pts={g.logs} p={logP} o={b === 6 ? A.p('logs', 0.2) : 1} dash glow={ewPulse + pagePulse} />
        {/* the legend (top-left on desktop; the phone's top lane, stepping out for the lab chip) */}
        {legend.map((lg, i) => {
          const o = legendO[i] * legendLane
          if (o <= 0.001) return null
          const [lx, ly] = g.legend[i]
          const text = strip(P ? lg.p : lg.d)
          return (
            <g key={`lg${i}`} opacity={o}>
              {legendGlow > 0.001 && <rect x={lx - 8} y={ly - 22} width={tw(text, fs) + 60} height={32} rx="10" fill={WARN} opacity={0.3 * legendGlow} />}
              <line x1={lx} y1={ly - 6} x2={lx + 30} y2={ly - 6} stroke="var(--text-primary)" strokeWidth="3" strokeDasharray={i === 1 ? '7 5' : undefined} />
              <Lt x={lx + 40} y={ly} s={P ? 19 : 20} w={700} anchor="start">{typ(text, b === 6 ? A.p(i === 0 ? 'ns6' : 'ew6', Math.max(0.35, text.length / 40), 0, lin) : 1)}</Lt>
            </g>
          )
        })}
        {labO > 0.001 && <LabChip P={P} x={g.labChip[0]} y={g.labChip[1]} anchor={g.labChip[2]} text={labText} o={labO} />}
      </BrightMap>
    </g>
  )
}

// a one-line lab pointer chip (purple outline + a small monitor icon)
function LabChip({ P, x, y, anchor = 'start', text, o = 1, p = 1 }) {
  if (o <= 0.001) return null
  const s = P ? 19 : 20
  const W = tw(text, s, 0.6) + 58, H = P ? 34 : 36
  const x0 = anchor === 'end' ? x - W : anchor === 'middle' ? x - W / 2 : x
  const ix = x0 + 24
  return (
    <g opacity={o} data-obj="lab chip">
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke="var(--purple-text)" strokeWidth="2" />
      <g fill="none" stroke="var(--purple-text)" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <rect x={ix - 10} y={y - 9} width="20" height="13" rx="2" />
        <path d={`M ${ix - 5} ${y + 9} L ${ix + 5} ${y + 9} M ${ix} ${y + 4} L ${ix} ${y + 9}`} />
      </g>
      <Txt x={x0 + 44} y={y + s * 0.36} s={s} w={800} anchor="start">{typ(text, p)}</Txt>
    </g>
  )
}

// ======================================================================================================================
// 20 · microseg — Microsegmentation (`microseg`)
// ======================================================================================================================

function msGeo(P) {
  return P ? {
    lock: [180, 250], eye: [222, 176], inspected: [200, 183],
    attackerFrom: [[246, 86], [246, 270], [300, 290]], attacker: [300, 290], attackerTag: [318, 278, 'start'],
    compromised: [250, 306, 'end'], ewTag: [100, 482, 'middle'], msTag: [504, 256, 'end'],
    dbCheck: [355, 392], dbPortTag: [502, 470, 'end'], logged: [38, 470, 'start'],
    tryFile: { from: [252, 344], c: [176, 262], to: [100, 306] }, tryBackups: { from: [250, 388], c: [214, 448], to: [262, 486] },
    xFile: [100, 300], xBackups: [270, 486],
    readers: { web: [222, 318], database: [392, 318] }, cmp: { 'file server': [100, 446], backups: [270, 628] }, sgTag: [270, 642, 'middle'], sgCheck: [414, 636],
    dbArcPeak: 330,
  } : {
    lock: [246, 256], eye: [420, 176], inspected: [396, 183],
    attackerFrom: [[452, 86], [452, 296], [520, 318]], attacker: [520, 318], attackerTag: [544, 324, 'start'],
    compromised: [440, 300, 'end'], ewTag: [740, 300, 'middle'], msTag: [920, 48, 'end'],
    dbCheck: [570, 384], dbPortTag: [660, 494, 'middle'], logged: [240, 494, 'middle'],
    tryFile: { from: [462, 352], c: [392, 286], to: [320, 322] }, tryBackups: { from: [470, 352], c: [320, 200], to: [160, 322] },
    xFile: [320, 316], xBackups: [160, 316],
    readers: { web: [424, 336], database: [604, 336] }, cmp: { 'file server': [320, 476], backups: [160, 476] }, sgTag: [480, 494, 'middle'], sgCheck: [632, 488],
    dbArcPeak: 342,
  }
}
// a quadratic attempt arrow (text-primary, dashed), drawn from its start
function TryArrow({ from, c, to, p = 1, o = 1 }) {
  if (o <= 0.001 || p <= 0.001) return null
  const N = 24
  const cc = c || [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]
  const pts = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return [(1 - u) ** 2 * from[0] + 2 * u * (1 - u) * cc[0] + u * u * to[0], (1 - u) ** 2 * from[1] + 2 * u * (1 - u) * cc[1] + u * u * to[1]] })
  return <FlowArrow pts={pts} p={p} o={o} dash w={2.8} />
}

function Microseg({ A, P, scene }) {
  const v = scene.visual
  const t = A.t, reduced = A.reduced, b = A.b
  const fs = P ? 19 : 20
  const F = flowGeo(P, 'microseg')
  const g = msGeo(P)
  // internal slots (FlowView's microseg set) and their on-screen labels (the Records server sits in the 'file server' slot)
  const names = ['backups', 'file server', 'web', 'database']
  const shown = (pick(P, v.servers) || []).map(x => (Array.isArray(x) ? x.join(' ') : x))
  const recLabel = shown[1] || 'Records'
  const hhS = 34 * F.sS
  // states
  // the cloud example (b4) attacks nothing: the web server goes back to neutral on «cloud»
  const webRed = b === 1 ? A.p('bug', 0.4) : b === 2 || b === 3 ? 1 : b === 4 ? 1 - A.p('cloud', 0.5) : 0
  // the Records server and the backups turn red only when the attacker moves on to them (b2 «moves»)
  const fileRed = b === 2 ? A.p('moves', 0.4) : b === 3 ? 1 - A.p('microsegmentation', 0.5) : 0
  const backRed = b === 2 ? A.p('moves', 0.4, 0.15) : b === 3 ? 1 - A.p('microsegmentation', 0.5) : 0
  const sv = {}
  names.forEach(k => { sv[k] = { o: 1 } })
  sv.web = { o: 1, red: webRed, hi: (b === 1 ? pulse(A, 'websrv', 1.2) : 0) }
  sv['file server'] = { o: 1, red: fileRed, label: recLabel, lbl: P ? 0 : 1 }
  sv.backups = { o: 1, red: backRed }
  sv.database = { o: 1, hi: b === 2 ? pulse(A, 'database', 1.3) : 0 }
  // fences (b3+)
  const fenceO = b === 3 ? A.p('microsegmentation', 0.6, 0.3) : b > 3 ? 1 : 0
  const gate = b === 3 ? A.p('rules', 0.4) : b > 3 ? 1 : 0
  const fences = {}
  names.forEach((k, i) => {
    fences[k] = {
      o: fenceO, gate,
      hi: (b === 3 ? pulse(A, 'group', 1.2, i * 0.1) : 0) + (b === 4 && k === 'web' ? A.p('web', 0.4) * (1 - A.p('dbfence', 0.4, 1.2)) : 0) + (b === 4 && k === 'database' ? A.p('dbfence', 0.4) : 0),
    }
  })
  // red reach arrows: b1 «next» stubs → b2 «every» full → b3 rewind to stubs, «nothing» grey
  const targets = ['database', 'file server', 'backups']
  let reachP = 0, reachO = 0, reachW = 2.8, grey = 0
  if (b === 1) { reachP = 0.35 * A.p('next', 0.8, 0, lin); reachO = 1 }
  if (b === 2) { reachP = mix(0.35, 1, A.p('every', 0.9, 0, lin)); reachO = 1; reachW = 2.8 + 1.4 * A.p('without', 0.5) }
  if (b === 3) { reachP = mix(1, 0.35, A.p('microsegmentation', 0.6)); reachO = 1 - 0.65 * A.p('nothing', 0.4); grey = A.p('nothing', 0.4) }
  if (b === 4) { reachP = 0.35; reachO = 0.35 * (1 - A.p('cloud', 0.4)); grey = 1 }
  const arcs = []
  if (reachO > 0.001 && reachP > 0.001) {
    targets.forEach(k => {
      const named = k === 'file server' ? 'file' : k === 'backups' ? 'backups' : null
      const moved = named && b === 2 ? A.p('moves', 0.4) : 0
      const thick = 1.6 * moved
      const hi = b === 2 && named ? A.p(named, 0.3) * (1 - moved) : 0
      const c = grey >= 0.5 ? 'var(--text-secondary)' : moved > 0.5 ? FAULT : WARN
      arcs.push({ a: 'web', b: k, p: reachP, o: reachO, c, w: reachW + thick, hi, peak: P ? undefined : k === 'backups' ? 316 : undefined })
    })
  }
  // b3: web → database through its fence, solid
  const dbP = b === 3 ? A.p('dbport', 0.8, 0, lin) : b > 3 ? 1 : 0
  if (dbP > 0.001) arcs.push({ a: 'web', b: 'database', p: dbP, solid: true, peak: g.dbArcPeak, w: 3.2, c: 'var(--text-primary)' })
  // b0: packets through the firewall
  const pkO = b === 0 ? A.p('northsouth', 0.3) : b === 1 ? 1 - A.p('attacker', 0.4) : 0
  const fwY = F.firewall[1]
  const y0 = F.nsTop + 12, y1 = F.servers.web[1] - hhS - 10
  const pkts = []
  if (pkO > 0.001) {
    for (let k = 0; k < 3; k++) {
      const sNs = A.since('northsouth')
      const q = (((reduced ? 0.4 : (Number.isFinite(sNs) ? sNs : A.t + 6) * 0.32) + k / 3) % 1 + 1) % 1
      const y = mix(y0, y1, q)
      const passed = y > fwY + 16 && (b > 0 || A.on('crossing'))
      pkts.push(
        <g key={`pk${k}`} opacity={pkO}>
          <rect x={F.nsX - 9} y={y - 6} width="18" height="12" rx="3" fill={WARN} stroke="var(--text-primary)" strokeWidth="1.4" />
          {passed && <path d={`M ${F.nsX + 13} ${y} l 4 5 l 8 -10`} fill="none" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
        </g>,
      )
    }
  }
  // the eye beside the firewall: "inspected ✓" (b0 «crossing» → b1) → "doesn't see it" (b1 «never»)
  const eyeO = b === 0 ? A.p('crossing', 0.4) : 1
  const inspO = b === 0 ? A.p('crossing', 0.4) : b === 1 ? 1 - A.p('never', 0.3) : 0
  const notO = b === 1 ? A.p('never', 0.4, 0.2) : b === 2 ? 1 - A.p('microsegmentation', 0.4) : 0
  // the attacker
  const atK = b === 1 ? A.p('attacker', 1.6, 0, easeInOut) : b > 1 ? 1 : 0
  const atPts = g.attackerFrom
  const atPos = (() => {
    const segL = [Math.hypot(atPts[1][0] - atPts[0][0], atPts[1][1] - atPts[0][1]), Math.hypot(atPts[2][0] - atPts[1][0], atPts[2][1] - atPts[1][1])]
    let d = atK * (segL[0] + segL[1])
    if (d <= segL[0]) return [mix(atPts[0][0], atPts[1][0], d / segL[0]), mix(atPts[0][1], atPts[1][1], d / segL[0])]
    d -= segL[0]
    return [mix(atPts[1][0], atPts[2][0], d / segL[1]), mix(atPts[1][1], atPts[2][1], d / segL[1])]
  })()
  const atO = b === 1 ? A.p('attacker', 0.3) : b === 2 || b === 3 ? 1 : b === 4 ? 1 - A.p('cloud', 0.4) : 0
  const fwLabel = b === 1 && A.on('attacker') && !A.on('next') ? pick(P, v.allowed) : (v.firewall || 'edge firewall')
  // tags
  const compO = b === 1 ? A.p('bug', 0.4, 0.2) : b === 2 ? 1 : b === 3 ? 1 - A.p('microsegmentation', 0.4) : 0
  const ewO = b === 1 ? A.p('eastwest', 0.3) : b === 2 ? 1 : b === 3 ? 1 - A.p('microsegmentation', 0.4) : 0
  const msO = b === 3 ? A.p('microsegmentation', 0.4, 0.2) : b > 3 ? 1 : 0
  const dbTagO = b === 3 ? A.p('dbport', 0.4, 0.6) : b === 4 ? 1 - A.p('cloud', 0.4) : 0
  const tryP = b === 3 ? A.p('attempts', 1.0, 0, lin) : 0
  const tryO = b === 3 ? 1 : b === 4 ? 1 - A.p('cloud', 0.4) : 0
  const xO = b === 3 ? A.p('dropped', 0.3) : b === 4 ? 1 - A.p('cloud', 0.4) : 0
  const logO = b === 3 ? A.p('logged', 0.4) : b === 4 ? 1 - A.p('cloud', 0.4) : 0
  const tagSwap = b === 4 ? A.p('cloud', 0.5) : b > 4 ? 1 : 0
  const sgO = b === 4 ? A.p('sg', 0.4, 0.3) : b > 4 ? 1 : 0
  const needO = b === 4 ? A.p('needed', 0.35, 0, backOut) : b > 4 ? 1 : 0
  const outline = {
    o: 1,
    tag: tagSwap > 0.5 ? (v.vpc?.[0] || 'cloud VPC') : (v.outline || 'data center'),
    tagO: tagSwap > 0.001 && tagSwap < 0.999 ? Math.abs(1 - 2 * tagSwap) : 1,
  }
  const lockO = b === 0 ? A.p('security', 0.4) : 1
  const tagW = tw(outline.tag, fs, 0.66)
  return (
    <g>
      <FlowView P={P} t={t} reduced={reduced} set="microseg" cloud={{ label: v.internet }} outline={outline}
        firewall={{ hi: (b === 0 ? A.p('firewall', 0.4) * (1 - A.p('northsouth', 0.5, 2.5)) : 0), label: fwLabel }}
        ns={{ p: 1 }} servers={sv} fences={fences} arcs={arcs}>
        {pkts}
        <g opacity={lockO} transform={`translate(${(P ? 36 : 96) + tagW + 18} ${(P ? 256 : 262) - 8}) scale(0.7)`}><Glyph kind="lock" c="var(--text-secondary)" /></g>
        {eyeO > 0.001 && <g opacity={eyeO} transform={`translate(${g.eye[0]} ${g.eye[1]}) scale(0.7)`}><Glyph kind="eye" c="var(--text-primary)" /></g>}
        {inspO > 0.001 && <Lt x={g.inspected[0]} y={g.inspected[1]} s={fs} w={800} anchor="end" o={inspO}>{v.inspected?.[0] ? `${v.inspected[0]} ✓` : 'inspected ✓'}</Lt>}
        {notO > 0.001 && <Lt x={g.inspected[0]} y={g.inspected[1]} s={fs} w={800} anchor="end" fill="var(--text-secondary)" o={notO}>{v.notSeen?.[0] || 'doesn’t see it'}</Lt>}
        {atO > 0.001 && <Person x={atPos[0]} y={atPos[1]} o={atO} />}
        {atO > 0.001 && <Lt x={g.attackerTag[0]} y={g.attackerTag[1]} s={fs} w={800} anchor="start" o={b === 1 ? A.p('attacker', 0.4, 1.4) : 1}>{v.attacker?.[0] || 'attacker'}</Lt>}
        {P && <Lt x={100} y={422} s={fs} w={800} fill={fileRed > 0.5 ? FAULT_TEXT : 'var(--text-primary)'}>{recLabel}</Lt>}
        {[['file server', fileRed], ['backups', backRed]].map(([k, r]) => r > 0.001 && <Lt key={`cm${k}`} x={g.cmp[k][0]} y={g.cmp[k][1]} s={fs} w={800} fill={FAULT_TEXT} o={r}>{v.compromised?.[0] || 'compromised'}</Lt>)}
        {compO > 0.001 && <Lt x={g.compromised[0]} y={g.compromised[1]} s={fs} w={800} anchor={g.compromised[2]} fill={FAULT_TEXT} o={compO}>{v.compromised?.[0] || 'compromised'}</Lt>}
        {ewO > 0.001 && <Lt x={g.ewTag[0]} y={g.ewTag[1]} s={fs} w={800} anchor={g.ewTag[2]} o={ewO}>{v.ewTag?.[0] || 'east-west'}</Lt>}
        {msO > 0.001 && <Lt x={g.msTag[0]} y={g.msTag[1]} s={fs} w={800} anchor={g.msTag[2]} o={msO}>{typ(v.msTag?.[0] || 'microsegmentation', b === 3 ? tp(A, 'microsegmentation', 'microsegmentation', 0.2) : 1)}</Lt>}
        {dbTagO > 0.001 && <Check x={g.dbCheck[0]} y={g.dbCheck[1]} s={P ? 0.6 : 0.7} o={dbTagO} />}
        {dbTagO > 0.001 && <Lt x={g.dbPortTag[0]} y={g.dbPortTag[1]} s={fs} w={800} anchor={g.dbPortTag[2]} o={dbTagO}>{v.dbPort?.[0] || 'database port only'}</Lt>}
        <TryArrow {...g.tryFile} p={tryP} o={tryO} />
        <TryArrow {...g.tryBackups} p={tryP} o={tryO} />
        <XBadge x={g.xFile[0]} y={g.xFile[1]} s={0.65} tone="neutral" o={xO} />
        <XBadge x={g.xBackups[0]} y={g.xBackups[1]} s={0.65} tone="neutral" o={xO} />
        {logO > 0.001 && <Lt x={g.logged[0]} y={g.logged[1]} s={fs} w={800} anchor={g.logged[2]} o={logO}>{v.logged?.[0] || 'denied · logged ×2'}</Lt>}
        {sgO > 0.001 && Object.values(g.readers).map(([x, y], i) => <BadgeReader key={i} x={x} y={y} o={sgO} lit={b === 4 ? A.p('needed', 0.4) : 1} s={P ? 0.85 : 1} />)}
        {sgO > 0.001 && <Lt x={g.sgTag[0]} y={g.sgTag[1]} s={fs} w={800} anchor={g.sgTag[2]} o={sgO}>{v.sg?.[0] || 'security groups (1.3)'}</Lt>}
        {needO > 0.001 && <Check x={g.sgCheck[0]} y={g.sgCheck[1]} s={P ? 0.6 : 0.7} o={clamp(needO)} />}
      </FlowView>
    </g>
  )
}

// ======================================================================================================================
// 21 · final — Dana's whiteboard, done (`shape-final`)
// ======================================================================================================================

const CARD_IDS = ['outage', 'contractor', 'merger', 'riverside']
function finalGeo(P) {
  return P ? {
    trap1: { spines: [[150, 118], [270, 118]], spine3: [390, 118], leaves: [[150, 212], [270, 212]], s: 0.5, bad: [210, 250, 'middle'], fixCheck: [336, 206], fix: [354, 213, 'start'] },
    trap2: { core: [300, 292], dist: [300, 372], s: 0.5, coreLbl: [250, 299, 'end'], distLbl: [250, 379, 'end'], shield: [338, 276], shieldD: [338, 356], bad: [366, 299, 'start'], distCheck: [372, 372], streak: [362, 292], fastCheck: [430, 292] },
  } : {
    trap1: { spines: [[200, 120], [340, 120]], spine3: [480, 120], leaves: [[200, 232], [340, 232]], s: 0.75, bad: [270, 272, 'middle'], fixCheck: [420, 232], fix: [440, 239, 'start'] },
    trap2: { core: [330, 330], dist: [330, 430], s: 0.75, coreLbl: [262, 337, 'end'], distLbl: [262, 437, 'end'], shield: [382, 310], shieldD: [382, 410], bad: [410, 337, 'start'], distCheck: [420, 430], streak: [398, 330], fastCheck: [478, 330] },
  }
}
function ShieldGlyph({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="policy shield">
      <path d="M 0 -13 L 11 -9 L 11 0 Q 11 9 0 14 Q -11 9 -11 0 L -11 -9 Z" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M -5 -3 L 5 -3 M -5 2 L 5 2" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" />
    </g>
  )
}

function ShapeFinal({ A, P, scene }) {
  const v = scene.visual
  const t = A.t, reduced = A.reduced, b = A.b
  const fs = P ? 19 : 20
  const W = wbGeo(P)
  const ans = v.answers || {}
  // ---- the whiteboard: highlights, answers typed part by part, ticks
  const loopHi = i => (b === 0 ? pulse(A, 'loop', 0.9, i * 0.4) : 0)
  const doneAll = b === 3 ? pulse(A, 'done', 1.2, 0.3) : 0
  const cards = CARD_IDS.map((id, i) => {
    const a = ans[id] || {}
    const cardB = i // card i is answered in beat i
    const hiOn = b === cardB ? A.p(a.at || id, 0.4) : 0
    const lines = (a.lines || []).map(line => line.map(([text, cue]) => {
      if (b < cardB) return ''
      if (b > cardB) return text
      return A.on(cue) ? typ(text, tp(A, cue, text)) : ''
    }).join(''))
    const done = b > cardB ? 1 : b === cardB && a.tick ? A.p(a.tick, 0.4, 0, backOut) : 0
    const c = { hi: hiOn + loopHi(i) + doneAll, answer: id === 'outage' ? [] : lines, done: clamp(done) }
    if (id === 'contractor') {
      const f = b < 1 ? 1 : b === 1 ? 1 - A.p('map', 0.35) : 0
      c.photo = f
      c.photoTag = { text: 'last year', o: f }
    }
    if (id === 'merger') c.subO = [1, b < 2 ? 1 : b === 2 ? 1 - A.p('merger', 0.35) : 0]
    if (id === 'riverside') {
      const f = b < 3 ? 1 : b === 3 ? 1 - A.p('riverside', 0.35) : 0
      c.film = f
      c.rack = f
    }
    return c
  })
  const boardO = b < 7 ? 1 : 1 - A.p('traps', 0.4)
  // card 1 (Saturday): three answer lines, then «still»: line 1 becomes "SW1 still a SPOF" with an amber SPOF marker
  const out1 = ans.outage || {}
  const c1 = W.cards[0]
  const c1Y = P ? [84, 106, 128] : [98, 122, 146]
  const c1Lines = (out1.lines || []).map(line => line.map(([text, cue]) => (b > 0 ? text : A.on(cue) ? typ(text, tp(A, cue, text)) : '')).join(''))
  const stillK = b === 0 ? A.p(out1.still?.[1] || 'still', 0.4) : b > 0 ? 1 : 0
  const stillText = out1.still?.[0] || 'SW1 still a SPOF'
  const stillP = b === 0 ? tp(A, out1.still?.[1] || 'still', stillText, 0.15) : 1
  // the hairpin glyph with a neutral ✕ beside card 3's sub (b2 «hairpin»)
  const hpO = b === 2 ? A.p('hairpin', 0.4) : b > 2 ? 1 : 0
  const [c3x, c3y] = W.cards[2]
  const hpAt = P ? [c3x + 186, c3y + 60] : [c3x + 198, c3y + 70]
  // burst on each ✓
  const tickBurst = (() => {
    const a = ans[CARD_IDS[b]]
    if (!a || !a.tick) return null
    const s = sinceIn(A, a.tick)
    if (s == null) return null
    const [cx, cy] = W.cards[b]
    return <Burst x={cx + W.check[0]} y={cy + W.check[1]} s={s} r={26} reduced={reduced} />
  })()
  // ---- FourQs (b4 unfold + ticks, b5 fold)
  const qsO = b === 4 || b === 5 || (!P && b > 5) ? 1 : 0
  const tickCues = v.tickCues || ['breaks', 'costs', 'grows', 'troubleshoot']
  const rows = [0, 1, 2, 3].map(i => ({
    o: b === 4 ? A.p('questions', 0.4, i * 0.12) : b > 4 ? 1 : 0,
    tick: b === 4 ? A.p(tickCues[i], 0.35, 0, backOut) : b > 4 ? 1 : 0,
    lit: b === 4 ? pulse(A, tickCues[i], 1.0) : 0,
  }))
  const fold = b >= 5 ? A.p('breath', 0.7, 0, easeInOut) : 0
  const foldO = P ? (b === 5 ? 1 - A.p('breath', 0.4, 1.6) : 0) : 1
  // ---- the Ladder
  const lad = v.ladder || {}
  const lrows = (lad.rows || []).map((r, i) => {
    const nB5 = (lad.rows || []).findIndex(x => x.cue === 'campus')
    const beatOf = k => (k < (nB5 < 0 ? 5 : nB5) ? 5 : 6)
    const beat = beatOf(i)
    const on = b > beat ? 1 : b === beat ? A.p(r.cue, 0.35) : 0
    const nxt = lad.rows[i + 1]
    const lit = b === beat && A.on(r.cue) && !(nxt && beatOf(i + 1) === beat && A.on(nxt.cue)) ? A.p(r.cue, 0.3) : 0
    return { o: on, p: b === beat ? tp(A, r.cue, r.text) : 1, lit: lit * (b === 7 ? 0 : 1) }
  })
  const headO = b === 5 ? A.p('breath', 0.4, P ? 1.8 : 0.4) : b > 5 ? 1 : 0
  const headP = b === 5 ? tp(A, 'breath', 'The chapter in one breath', P ? 1.8 : 0.4) : 1
  // ---- b7: the two traps
  const G = finalGeo(P)
  const T1 = G.trap1, T2 = G.trap2
  const tr = v.traps || {}
  const t1O = b === 7 ? A.p('traps', 0.4) : 0
  const t1Link = b === 7 ? A.p('leaves', 0.6, 0.1) * (1 - A.p('spines', 0.5)) : 0
  const t1Bad = b === 7 ? A.p('break', 0.35, 0, backOut) * (1 - A.p('spines', 0.5)) : 0
  const s3 = b === 7 ? A.p('spines', 0.8, 0.2, easeInOut) : 0
  const fixO = b === 7 ? A.p('spines', 0.4, 0.8) : 0
  const t2O = b === 7 ? A.p('access', 0.5) : 0
  const sh = b === 7 ? A.p('distribution', 0.9, 0, easeInOut) : 0
  const t2Bad = b === 7 ? A.p('wrong', 0.35, 0, backOut) * (1 - A.p('distribution', 0.4)) : 0
  const dOk = b === 7 ? A.p('distribution', 0.35, 0.9, backOut) : 0
  const fast = b === 7 ? A.p('fast', 0.5) : 0
  const sw = (x, y, s, o) => <Dev type="switch" x={x} y={y} s={s} t={t} reduced={reduced} o={o} />
  const line = (a, bb, o, extra = {}) => {
    const dx = bb[0] - a[0], dy = bb[1] - a[1], L = Math.hypot(dx, dy) || 1
    const ra = extra.ra ?? 18, rb = extra.rb ?? 18
    return <line x1={a[0] + (dx * ra) / L} y1={a[1] + (dy * ra) / L} x2={bb[0] - (dx * rb) / L} y2={bb[1] - (dy * rb) / L} stroke={extra.c || 'var(--text-secondary)'} strokeWidth={extra.w || 3} strokeDasharray={extra.dash} strokeLinecap="round" opacity={o} />
  }
  const sp3X = mix(P ? 520 : 600, T1.spine3[0], s3)
  const shPos = [mix(T2.shield[0], T2.shieldD[0], sh), mix(T2.shield[1], T2.shieldD[1], sh)]
  return (
    <g>
      <Whiteboard P={P} o={boardO} deck={WB_DECK_16} cards={cards} tab={v.board?.tab} />
      {boardO > 0.001 && hpO > 0.001 && (
        <g opacity={hpO * boardO} data-obj="hairpin">
          <path d={`M ${hpAt[0] - 12} ${hpAt[1] - 8} L ${hpAt[0]} ${hpAt[1] + 8} L ${hpAt[0] + 12} ${hpAt[1] - 8}`} fill="none" stroke="var(--text-secondary)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          {[[-12, -8], [0, 8], [12, -8]].map(([dx, dy], i) => <circle key={i} cx={hpAt[0] + dx} cy={hpAt[1] + dy} r="3.2" fill="var(--text-secondary)" />)}
          <XBadge x={hpAt[0] + (P ? 30 : 34)} y={hpAt[1]} s={P ? 0.5 : 0.55} tone="neutral" />
        </g>
      )}
      {boardO > 0.001 && (
        <g opacity={boardO} data-obj="card 1 answers">
          {c1Lines.map((l, i) => {
            const o = i === 0 ? 1 - stillK : 1
            return o > 0.001 && l && <Txt key={i} x={c1[0] + W.tx} y={c1[1] + c1Y[i]} s={19} w={700} anchor="start" o={o}>{l}</Txt>
          })}
          {stillK > 0.001 && <Txt x={c1[0] + W.tx} y={c1[1] + c1Y[0]} s={19} w={700} anchor="start" o={stillK}>{typ(stillText, stillP)}</Txt>}
          {stillK > 0.001 && (
            <g opacity={clamp(A.p(out1.still?.[1] || 'still', 0.4, 0.6))} transform={`translate(${c1[0] + (P ? 218 : 236)} ${c1[1] + c1Y[0] - 7})`} data-obj="spof marker">
              <path d="M 0 -10 L 10 8 L -10 8 Z" fill={WARN} stroke={WARN} strokeWidth="2" strokeLinejoin="round" />
              <path d="M 0 -4 L 0 2" stroke="var(--background)" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="0" cy="5.2" r="1.5" fill="var(--background)" />
            </g>
          )}
        </g>
      )}
      {boardO > 0.001 && tickBurst}
      {qsO > 0.001 && <FourQs P={P} rows={rows} fold={fold} foldP={1} o={b === 5 ? foldO : 1} />}
      <Ladder11 P={P} heading={{ text: lad.heading?.[0], o: headO, p: headP }} rows={lrows} defs={lad.rows || []} />
      {t1O > 0.001 && (
        <g opacity={t1O} data-obj="trap leaf link">
          {T1.leaves.map((lf, i) => T1.spines.map((spn, j) => <g key={`${i}${j}`}>{line(lf, spn, 1)}</g>))}
          {s3 > 0.001 && T1.leaves.map((lf, i) => <g key={`s3${i}`}>{line(lf, [sp3X, T1.spine3[1]], s3)}</g>)}
          {line(T1.leaves[0], T1.leaves[1], t1Link, { c: WARN, w: 3.4, ra: 30, rb: 30 })}
          {T1.spines.map(([x, y], i) => <g key={`sp${i}`}>{sw(x, y, T1.s, 1)}</g>)}
          {s3 > 0.001 && sw(sp3X, T1.spine3[1], T1.s, s3)}
          {T1.leaves.map(([x, y], i) => <g key={`lf${i}`}>{sw(x, y, T1.s, 1)}</g>)}
          {t1Bad > 0.001 && <AmberX x={(T1.leaves[0][0] + T1.leaves[1][0]) / 2} y={T1.leaves[0][1]} o={clamp(t1Bad)} s={P ? 0.55 : 0.65} />}
          {t1Bad > 0.001 && <Lt x={T1.bad[0]} y={T1.bad[1]} s={fs} w={800} anchor={T1.bad[2]} fill={WARN} o={clamp(t1Bad)}>{tr.leafLink?.bad?.[0] || 'breaks spine and leaf'}</Lt>}
          {fixO > 0.001 && <Check x={T1.fixCheck[0]} y={T1.fixCheck[1]} s={P ? 0.55 : 0.65} o={fixO} />}
          {fixO > 0.001 && <Lt x={T1.fix[0]} y={T1.fix[1]} s={fs} w={800} anchor={T1.fix[2]} o={fixO}>{tr.leafLink?.fix?.[0] || 'add a spine'}</Lt>}
        </g>
      )}
      {t2O > 0.001 && (
        <g opacity={t2O} data-obj="trap core acl">
          {line(T2.core, T2.dist, 1, { ra: 22, rb: 22 })}
          {sw(T2.core[0], T2.core[1], T2.s, 1)}
          {sw(T2.dist[0], T2.dist[1], T2.s, 1)}
          <Lt x={T2.coreLbl[0]} y={T2.coreLbl[1]} s={fs} w={800} anchor="end">core</Lt>
          <Lt x={T2.distLbl[0]} y={T2.distLbl[1]} s={fs} w={800} anchor="end">distribution</Lt>
          <ShieldGlyph x={shPos[0]} y={shPos[1]} s={P ? 0.95 : 1.1} />
          {t2Bad > 0.001 && <AmberX x={T2.shield[0] + (P ? 2 : 4)} y={T2.shield[1] + 2} o={clamp(t2Bad)} s={P ? 0.5 : 0.6} />}
          {t2Bad > 0.001 && <Lt x={T2.bad[0]} y={T2.bad[1]} s={fs} w={800} anchor={T2.bad[2]} fill={WARN} o={clamp(t2Bad)}>{tr.coreAcl?.bad?.[0] || 'wrong layer'}</Lt>}
          {dOk > 0.001 && <Check x={T2.distCheck[0]} y={T2.distCheck[1]} s={P ? 0.55 : 0.65} o={clamp(dOk)} />}
          {fast > 0.001 && (
            <g opacity={fast}>
              {[-7, 0, 7].map((dy, i) => <line key={i} x1={T2.streak[0] + 8 * i} y1={T2.core[1] + dy} x2={T2.streak[0] + 8 * i + mix(4, 34 - 6 * i, fast)} y2={T2.core[1] + dy} stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" />)}
              <Check x={T2.fastCheck[0]} y={T2.fastCheck[1]} s={P ? 0.55 : 0.65} o={clamp(A.p('fast', 0.35, 0.3, backOut))} />
            </g>
          )}
        </g>
      )}
    </g>
  )
}
// "The chapter in one breath" with the partial-mesh row (11 rows; np-1-6 Ladder has a fixed 10-row list). Desktop: right
// panel x 628–920, rows 172 + 31 n (last 482). Phone: under the board, two columns (6 + 5), rows 452 + 34 n (last 622).
function partialGlyph(c) {
  const pts = [[-13, -12], [13, -12], [13, 12], [-13, 12]]
  const ln = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]]
  return <g>{ln.map(([a, bb], i) => <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[bb][0]} y2={pts[bb][1]} stroke={c} strokeWidth="2" />)}{pts.map(([x, y], i) => <circle key={`n${i}`} cx={x} cy={y} r="4.2" fill={c} />)}</g>
}
function Ladder11({ P, heading, rows = [], defs = [] }) {
  const n = defs.length
  const col1 = Math.ceil(n / 2)
  const pos = k => (P ? [k < col1 ? 40 : 290, 452 + 34 * (k < col1 ? k : k - col1)] : [628, 172 + 31 * k])
  const hd = P ? [34, 418, 21] : [628, 140, 20]
  return (
    <g data-obj="ladder">
      {heading && dflt0(heading.o) > 0.001 && <Txt x={hd[0]} y={hd[1]} s={hd[2]} w={800} anchor="start" o={heading.o}>{typ(heading.text ?? 'The chapter in one breath', dflt0(heading.p, 1))}</Txt>}
      {defs.map((d, k) => {
        const r = rows[k] || {}
        const ro = r.o || 0
        if (ro <= 0.001) return null
        const [x, y] = pos(k)
        return (
          <g key={k} opacity={ro}>
            {(r.lit || 0) > 0.001 && <rect x={x - 6} y={y - 21} width={P ? 236 : 290} height="28" rx="8" fill={WARN} opacity={0.3 * r.lit} />}
            <g transform={`translate(${x + (P ? 14 : 16)} ${y - 7}) scale(0.75)`}>{d.glyph === 'partial' ? partialGlyph('var(--text-primary)') : <Glyph kind={d.glyph} c="var(--text-primary)" />}</g>
            <Txt x={x + (P ? 38 : 40)} y={y} s={P ? 19 : 20} w={800} anchor="start">{typ(d.text, dflt0(r.p, 1))}</Txt>
          </g>
        )
      })}
    </g>
  )
}
const dflt0 = (v, d = 1) => (v == null ? d : v)

// an amber ✕ (a trap: a choice that is simply wrong)
function AmberX({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="17" fill="var(--background)" stroke={WARN} strokeWidth="3" />
      <Txt x={0} y={8} s={22} w={900} fill={WARN}>✕</Txt>
    </g>
  )
}

registerAnims({ 'fabric-grow': FabricGrow, 'flow-compass': FlowCompass, microseg: Microseg, 'shape-final': ShapeFinal })
