'use client'
// Chapter 2.2 Part 1 scenes, file b: native, hopping, svi-mgmt, svi-route, svi-up, voice, final (7).
// Source of truth: docs/video-plans/network-plus-2-2.md (APPROVED v2.2), the scenes' said → shown tables and Phone lines,
// plus Part 1's shared sections (Conventions, "Shared drawings — np-2-2.js", "Scenes → files"). Cue keys come from
// ch-2-2-lesson.js. Shared drawings: np-2-2.js (CoreMap + coreGeo, SwitchPair + pairGeo, DoubleTagFrame), np-2-1d.js
// (BldgMap, Tag, TagFrame), np-2-1a.js (CmdCard, TopChip), np-2-2a.js (AuditCard), np-1-4 LabStrip,
// np-1-6 (Dev, Hull, Lt, L3Badge), np-1-7 StepList, np-1-2 Glyph, KIT.
// Drawings that live here (scene-local, plan "New components"):
// - IfBriefCard: a "show ip interface brief" card (three column headings, per-row retype / glow / amber state)
// - StickVsSvi: router on a stick vs a layer 3 switch, two fresh mini drawings at full text size (never a scaled map)
// - PhoneSteps: the voice scene's five steps (np-1-7 StepList, numStyle 'dot', dashed slots; phones: one step line)
// - StackBoard: final's "Symptom → setting" board (six stacked rows, each with a callback glyph)
// - PairCard: final's three look-alike cards (left half / right half, a divider that becomes "≠", one note line)
// Colours: red only for a fault the narration names (the double-tagged frame delivered into VLAN 30, the switch's reply
// with no default gateway, the failed ping to VLAN 20); amber = this changes / a trap / a what-if; neutral ✕ = blocked
// by design. VLANs are told apart by labels and dashed hulls, never by hue. Never scale text.
import { KIT, registerAnims, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip } from '@/components/guide/lessonAnims/np-1-4'
import { Dev, Hull, Lt, L3Badge, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { StepList } from '@/components/guide/lessonAnims/np-1-7'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { CmdCard, TopChip } from '@/components/guide/lessonAnims/np-2-1a'
import { BldgMap, bldgGeo, Tag, TagFrame } from '@/components/guide/lessonAnims/np-2-1d'
import { CoreMap, coreGeo, SwitchPair, pairGeo, pairPath, DoubleTagFrame } from '@/components/guide/lessonAnims/np-2-2'
import { AuditCard } from '@/components/guide/lessonAnims/np-2-2a'

const { Txt, XBadge, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', OK = 'var(--success)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)'
const MONO_K = 0.6
const lin = x => x
const dflt = (v, d = 1) => (v == null ? d : v)
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (text, s = 19) => textW(text, s) * 1.12
const monoW = (text, s = 19) => String(text ?? '').length * s * MONO_K
// a one-shot 0 → 1 → 0 pulse; safe for since() = ±Infinity
const pulse = (s, dur = 1) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
const pk = (A, key, dur = 1, delay = 0) => pulse(A.since(key) - delay, dur)
const fi = (A, key, dur = 0.4, delay = 0) => A.p(key, dur, delay)
const fo = (A, key, dur = 0.4, delay = 0) => 1 - A.p(key, dur, delay)
// typing progress (≈ 22 characters a second, at least 0.35 s, at most 1.2 s)
const tp = (A, key, text, delay = 0) => A.p(key, Math.min(1.2, Math.max(0.35, String(text || '').length / 22)), delay, lin)
// a passing chip: in on its cue, out after `dur` seconds (0 once its beat is over)
const pass = (A, key, dur = 2.5) => { const s = A.since(key); return Number.isFinite(s) && s >= 0 ? clamp(s / 0.3) * clamp((dur - s) / 0.3) : 0 }
const lerp2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)]
const along = (pts, p) => pointAlong(pts, clamp(p))
const glowR = (x, y, w, h, k, rx = 8, c = WARN, pad = 5) => (k > 0.001 ? <rect x={x - pad} y={y - pad} width={w + 2 * pad} height={h + 2 * pad} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} /> : null)
const pop = (A, key) => mix(0.6, 1, A.p(key, 0.35, 0, backOut))
// the text that applies now from [[key | null, text], …] (keys in spoken order) and its typing progress
function seqT(A, list) {
  let cur = -1
  list.forEach(([k], i) => { if (k == null || A.on(k)) cur = i })
  if (cur < 0) return { text: '', p: 0, i: -1 }
  const [k, text] = list[cur]
  return { text, p: k == null ? 1 : tp(A, k, text), i: cur }
}
// like seqT, but each text extends the previous one ("gains …"): only the new part types
function growT(A, list) {
  let cur = -1
  list.forEach(([k], i) => { if (k == null || A.on(k)) cur = i })
  if (cur < 0) return { text: list[0] ? list[0][1] : '', p: 0, i: -1 }
  const [k, text] = list[cur]
  const prev = cur > 0 ? list[cur - 1][1].length : 0
  if (k == null) return { text, p: 1, i: cur }
  const q = tp(A, k, text.slice(prev))
  return { text, p: (prev + q * (text.length - prev)) / Math.max(1, text.length), i: cur }
}

// ---------- small shared pieces ----------

// the top lane: one chip at a time (desktop start-anchored at (40, 46), phone centred). items [{ k, text, warn, dur
// (a passing chip), out (a cue that removes it), glow, pop (appears whole with a glow: for a cue in a beat's last 2 s),
// until: [key, delay] (fades out `delay` s after `key`; '#b' = the start of beat b, to hold a chip into the next beat) }]:
// a later item replaces an earlier one
function TopLane({ A, P, items }) {
  return items.map((it, i) => {
    const nx = items[i + 1]
    let o = fi(A, it.k, it.pop ? 0.2 : 0.3) * (nx ? fo(A, nx.k, 0.25) : 1) * (it.out ? fo(A, it.out, 0.3) : 1)
    if (it.dur) o *= pass(A, it.k, it.dur) > 0 ? clamp(pass(A, it.k, it.dur) / clamp(fi(A, it.k, 0.3) || 1)) : 0
    if (it.until) o *= fo(A, it.until[0], 0.3, it.until[1])
    if (o <= 0.001) return null
    return <TopChip key={i} P={P} text={it.text} p={it.pop ? 1 : tp(A, it.k, it.text)} o={o} warn={it.warn ? 1 : 0} glow={(it.glow || 0) + (it.pop ? pk(A, it.k, 1) : 0)} />
  })
}
// a frame chip (np-2-1d TagFrame) placed by its WHOLE width's centre; tag = { text, … } (TagFrame's tag), fault = a red
// outline (a fault), warn = an amber outline
function FrameAt({ x, y, label = 'frame', tag, o = 1, fault = 0, warn = 0, glow = 0, check = 0, x2, badge = 0, stop = 0, side }) {
  if (o <= 0.001) return null
  const bw = boldW(label) + 24
  const tw = tag && tag.text && (tag.drop || 0) < 1 ? Math.max(48, boldW(tag.text) + 22) + 3 : 0
  const W = bw + tw
  const bx = x + W / 2 - bw / 2
  const x0 = x - W / 2
  return (
    <g opacity={o}>
      {fault > 0.001 && <rect x={x0 - 6} y={y - 23} width={W + 12} height={46} rx="12" fill="none" stroke={FAULT} strokeWidth="2.6" opacity={clamp(fault)} />}
      {warn > 0.001 && <rect x={x0 - 6} y={y - 23} width={W + 12} height={46} rx="12" fill="none" stroke={WARN} strokeWidth="2.6" strokeDasharray="6 5" opacity={clamp(warn)} />}
      <TagFrame x={bx} y={y} label={label} tag={tag} glow={glow} check={check} />
      {badge > 0.001 && <XBadge x={x2 ?? x + W / 2 + (side ? 16 : 0)} y={side ? y : y - 17} s={0.7} o={clamp(badge)} />}
      {stop > 0.001 && <XBadge x={x2 ?? x + W / 2 + (side ? 16 : 0)} y={side ? y : y - 17} s={0.7} o={clamp(stop)} tone="neutral" />}
    </g>
  )
}
const frameW = (label, tagText) => boldW(label) + 24 + (tagText ? Math.max(48, boldW(tagText) + 22) + 3 : 0)
// a small pill riding a line (h 26): the CDP / DTP messages; text '' = a text-less dot
function MsgChip({ x, y, text, o = 1, glow = 0, h }) {
  if (o <= 0.001) return null
  const W = text ? boldW(text) + 20 : 26, H = h || (text ? 26 : 16)
  return (
    <g opacity={o} data-obj="message">
      {glowR(x - W / 2, y - H / 2, W, H, glow, H / 2)}
      <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      {text && <Txt x={x} y={y + 6.5} s={19} w={800}>{text}</Txt>}
    </g>
  )
}
// a "?" pill
function QPill({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r="14" fill="var(--surface)" stroke={WARN} strokeWidth="2.4" />
      <Txt x={x} y={y + 7} s={20} w={900}>?</Txt>
    </g>
  )
}
// ✓ in a --success disc
function OkDisc({ x, y, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="12" fill={OK} stroke="var(--background)" strokeWidth="1.5" />
      <path d="M -5.5 0 L -1.5 4.5 L 6 -4.5" fill="none" stroke="var(--background)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// an arrow with a filled head
function Arw({ pts, p = 1, o = 1, c = PRI, w = 3, dash, quad }) {
  if (o <= 0.001 || p <= 0.001) return null
  let d, tip, from
  if (quad) {
    const [a, q, b] = quad
    const k = clamp(p)
    const B = (u) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * q[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * q[1] + u * u * b[1]]
    const N = 16
    const ps = Array.from({ length: N + 1 }, (_, i) => B((i / N) * k))
    d = ps.map((pt, i) => `${i ? 'L' : 'M'} ${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(' ')
    tip = ps[N]; from = ps[N - 1]
  } else {
    const [a, b] = pts
    tip = lerp2(a, b, clamp(p)); from = a
    d = `M ${a[0]} ${a[1]} L ${tip[0]} ${tip[1]}`
  }
  const ang = Math.atan2(tip[1] - from[1], tip[0] - from[0])
  const hx = (r, s) => [tip[0] - Math.cos(ang + s) * r, tip[1] - Math.sin(ang + s) * r]
  const h1 = hx(12, 0.45), h2 = hx(12, -0.45)
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <path d={`M ${tip[0]} ${tip[1]} L ${h1[0]} ${h1[1]} L ${h2[0]} ${h2[1]} Z`} fill={c} />
    </g>
  )
}
// a plain card (opaque --surface)
function Card({ x0, y0, x1, y1, o = 1, hi = 0, stroke = 'var(--border)', dash, rx = 12, fill = 'var(--surface)', children, obj = 'card' }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj={obj}>
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, rx)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={rx} fill={fill} stroke={stroke} strokeWidth="2" strokeDasharray={dash ? '7 6' : undefined} />
      {children}
    </g>
  )
}
// a dashed empty slot that fills: empty (dashed outline) until p > 0
function Slot({ x0, y0, x1, y1, o = 1, filled = 0, warn, hi = 0, rx = 10 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, rx)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={rx} fill={filled > 0.001 ? (warn ? tint(WARN, 16) : 'var(--surface)') : 'none'} stroke={warn && filled > 0.001 ? WARN : filled > 0.001 ? PRI : SEC} strokeWidth={warn ? 2.6 : 2} strokeDasharray={filled > 0.001 ? undefined : '7 6'} />
    </g>
  )
}

// ====================================================================================================================
// native — The native VLAN (SwitchPair)
// ====================================================================================================================
function NativeVlan({ A, P }) {
  const b = A.b, t = A.t
  const G = pairGeo(P, 'p1')
  const [[xa, ty], [xb]] = G.links.t23
  const sw2 = G.nodes.BldgSW2
  // hull rects (both drawn a little taller than the shared default so the landing chip sits inside, under its label)
  const H999 = P ? { rect: [146, 236, 266, 302], at: [206, 256, 'middle'] } : { rect: [282, 248, 418, 340], at: [350, 270, 'middle'] }
  const H1 = P ? { rect: [274, 236, 394, 302], at: [334, 256, 'middle'] } : { rect: [752, 248, 924, 340], at: [838, 270, 'middle'] }
  const land999 = P ? [206, 284] : [350, 308], land1 = P ? [334, 284] : [838, 308]
  const hw = frameW('no tag') / 2 + 2
  const L0 = [xa + hw, ty], L1 = [xb - hw, ty]
  const joinOn = A.on('joined3') && !A.on('fix4')
  // end tags
  const aT = seqT(A, [['one0', 'native 1'], ['ninetynine2', 'native 999']])
  const bT = seqT(A, [['one0', 'native 1'], ['fix4', 'native 999 ✓']])
  // «fix» is the beat's last word: the fixed tag pops in whole
  if (A.on('fix4')) bT.p = 1
  const ends = {
    a: { text: aT.text, p: aT.p, o: fi(A, 'one0', 0.3), hi: pk(A, 'match2', 1.2) + pk(A, 'own3', 1.2) },
    b: { text: bT.text, p: bT.p, o: fi(A, 'one0', 0.3), hi: pk(A, 'match2', 1.2) + pk(A, 'back2', 1.2) + pk(A, 'fix4', 1.2), warn: A.on('back2') && !A.on('fix4') ? 1 : 0 },
  }
  const tl = !P && joinOn
    ? { text: 'VLAN 1 = VLAN 999?', p: tp(A, 'joined3', 'VLAN 1 = VLAN 999?'), warn: 1, hi: pk(A, 'joined3', 1.2) }
    : { text: 'native VLAN', p: A.on('fix4') ? 1 : tp(A, 'native0', 'native VLAN') }
  const hullWarn = joinOn ? 1 : 0, hg = pk(A, 'joined3', 1.4)
  const hulls = {
    v1b: { rect: H1.rect, at: H1.at, label: 'VLAN 1', o: fi(A, 'part0', 0.3), p: A.p('part0', 0.6), warn: hullWarn, glow: hg },
    v999a: { rect: H999.rect, at: H999.at, label: 'VLAN 999', o: fi(A, 'ninetynine3', 0.3), p: A.p('ninetynine3', 0.6), warn: hullWarn, glow: hg },
  }
  // the untagged frames
  const chips = []
  if (b === 0 && A.on('without0')) chips.push({ at: lerp2(L0, L1, A.p('without0', 0.8, 0, easeInOut)), o: fi(A, 'without0', 0.2) * fo(A, 'without0', 0.3, 1.0) })
  if ((b === 0 && A.on('arrives0')) || b === 1 || b === 2) {
    const at = b === 0 && !A.on('part0') ? lerp2(L0, L1, A.p('arrives0', 0.8, 0, easeInOut)) : along([L1, [sw2.x, ty], land1], A.p('part0', 0.6, 0, easeInOut))
    chips.push({ at, o: (b === 0 ? fi(A, 'arrives0', 0.2) : 1) * (b === 2 ? fo(A, 'rule2', 0.3) : 1) })
  }
  if ((b === 2 && A.on('crosses2')) || b >= 3) {
    const at = b === 2
      // phones: no room between the end tags and the trunk label, so the frame waits where VLAN 999's hull will draw
      ? along(P ? [L1, L0, [land999[0], 236], land999] : [land1, [sw2.x, ty], L1, L0], A.p('crosses2', 1.2, 0, easeInOut))
      : P ? land999 : along([L0, [land999[0], ty + 44], land999], A.p('ninetynine3', 0.6, 0, easeInOut))
    chips.push({ at, o: b === 2 ? fi(A, 'crosses2', 0.2) : 1, glow: pk(A, 'tag3', 1.2) })
  }
  if (b === 3 && A.on('followed3') && !A.on('followed3', 0.9)) chips.push({ at: lerp2(L1, L0, A.p('followed3', 0.6, 0, lin)), o: 0.35 * fo(A, 'followed3', 0.2, 0.6) })
  // b1: CDP and DTP cross the trunk untagged, BldgSW2 → BldgSW, then park above the end tags (round 1, motion #6: parked
  // on the trunk they covered its "native VLAN" label), where their names are added as they're spoken
  const msgO = b === 1 ? fi(A, 'messages1', 0.3) : b === 2 ? fo(A, 'rule2', 0.3) : 0
  const park = P ? [[200, 108], [384, 108]] : [[400, 140], [570, 140]]
  const msgs = msgO > 0.001 && [0, 1].map(i => {
    const k = b === 1 ? A.p('messages1', 1.3, 0.3 * i, easeInOut) : 1
    if (k <= 0) return null
    const text = i === 0 ? (A.on('discovery1') ? 'CDP · discovery' : A.on('cdp1') ? 'CDP' : '') : (A.on('dtp1') ? 'DTP' : '')
    const q = along([[xb - 20, ty], [park[i][0], ty], park[i]], k)
    return <MsgChip key={i} x={q[0]} y={q[1]} text={text} o={msgO} h={text ? 26 : 22} glow={pk(A, i ? 'dtp1' : 'cdp1', 1)} />
  })
  // b1: "no tag needed" ✓
  const needO = b === 1 ? fi(A, 'understand1', 0.3) : b === 2 ? fo(A, 'rule2', 0.3) : 0
  const needAt = P ? [270, 470] : [838, 370]
  const need = needO > 0.001 && (
    <g opacity={needO}>
      <Lt x={needAt[0] - 14} y={needAt[1]} s={19} w={700}>{typ('no tag needed', tp(A, 'understand1', 'no tag needed'))}</Lt>
      <OkDisc x={needAt[0] - 14 + boldW('no tag needed') / 2 + 20} y={needAt[1] - 7} o={fi(A, 'work1', 0.3)} s={pop(A, 'work1')} />
    </g>
  )
  // b2: the spare port the untagged frame leaves from (desktop), the "?" at BldgSW's end
  const spare = !P && b >= 2 && <Tag x={land1[0]} y={land1[1]} anchor="middle" text="spare port" dash o={fi(A, 'back2', 0.3)} />
  const q = <QPill x={P ? 134 : 330} y={P ? 284 : 252} o={b === 2 ? fi(A, 'land2', 0.3) : b === 3 ? fo(A, 'ninetynine3', 0.3) : 0} />
  // b3: BldgSW's end of the trunk glows (the far end)
  const farK = pk(A, 'far3', 1.4)
  const far = farK > 0.001 && <line x1={xa} y1={ty} x2={xa + (P ? 50 : 90)} y2={ty} stroke={WARN} strokeWidth="12" strokeLinecap="round" opacity={0.35 * farK} />
  // phone: the join drawn as an arc under the hulls
  const arcO = P ? fi(A, 'joined3', 0.4) * fo(A, 'fix4', 0.4) : 0
  const arc = arcO > 0.001 && (
    <g opacity={arcO}>
      <path d="M 206 304 Q 270 322 334 304" fill="none" stroke={WARN} strokeWidth="3" />
      <Lt x={270} y={334} s={19} w={800} fill={WARN}>1 = 999?</Lt>
    </g>
  )
  // b4: the CDP message carrying BldgSW2's native VLAN
  const cdpO = b === 4 ? fi(A, 'cdp4', 0.2) * fo(A, 'cdp4', 0.3, 1.1) : 0
  const cdpX = mix(xb - (P ? 46 : 80), xa + (P ? 46 : 80), A.p('cdp4', 0.8, 0, easeInOut))
  const cdpChip = cdpO > 0.001 && <MsgChip x={cdpX} y={ty} text={P ? 'CDP: 1' : 'CDP · native 1'} o={cdpO} h={22} />
  // b4: the log (its prompt types as the card appears, round 1 nice: no empty box), then b5's three chips
  const logO = b === 4 ? fi(A, 'log4', 0.3) : b === 5 ? fo(A, 'remember5', 0.4) : 0
  const L1t = P ? 'BldgSW2: %CDP-4-NATIVE_VLAN_MISMATCH' : 'BldgSW2# %CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered'
  const L2t = P ? 'Fa0/23 (1), BldgSW Fa0/23 (999)' : 'on FastEthernet0/23 (1), with BldgSW FastEthernet0/23 (999)'
  const lg = P ? { x0: 24, y0: 538, x1: 516, y1: 622, l1: 568, l2: 598, tx: 36 } : { x0: 40, y0: 440, x1: 920, y1: 516, l1: 470, l2: 500, tx: 56 }
  const log = logO > 0.001 && (
    <Card x0={lg.x0} y0={lg.y0} x1={lg.x1} y1={lg.y1} o={logO} stroke={SEC} obj="log">
      <Txt x={lg.tx} y={lg.l1} s={19} w={700} mono anchor="start">{L1t.slice(0, Math.max(Math.round(8 * A.p('log4', 0.4, 0.1, lin)), Math.round(L1t.length * A.p('mismatch4', 1.2, 0, lin))))}</Txt>
      <Txt x={lg.tx} y={lg.l2} s={19} w={700} mono anchor="start">{typ(L2t, A.p('mismatch4', 1.0, 1.1, lin))}</Txt>
    </Card>
  )
  const stp = <Tag x={P ? 270 : 625} y={P ? 470 : 262} anchor="middle" tone="neutral" text="STP may block" o={b === 4 ? fi(A, 'block4', 0.3) : b === 5 ? fo(A, 'remember5', 0.3) : 0} p={tp(A, 'block4', 'STP may block')} />
  const ex = [['dropped5', 'dropped?', 0], ['tagged5', 'tagged?', 0], ['wrong5', 'delivered, wrong VLAN', 1]]
  const exO = b === 5 ? fi(A, 'remember5', 0.3, 0.2) : 0
  const exChips = exO > 0.001 && ex.map(([k, text, warn], i) => {
    const r = P ? [120, 470 + 46 * i - 18, 420, 470 + 46 * i + 18] : [60 + 300 * i, 456, 320 + 300 * i, 496]
    const f = fi(A, k, 0.3)
    return (
      <g key={i} opacity={exO}>
        <Slot x0={r[0]} y0={r[1]} x1={r[2]} y1={r[3]} filled={f} warn={warn} hi={pk(A, k, 1)} />
        <Txt x={(r[0] + r[2]) / 2 - (warn ? 0 : 14)} y={(r[1] + r[3]) / 2 + 7} s={19} w={800} o={f}>{typ(text, k === 'wrong5' ? 1 : tp(A, k, text))}</Txt>
        {!warn && <XBadge x={r[2] - 22} y={(r[1] + r[3]) / 2} s={0.6} o={fi(A, k, 0.3, 0.3)} tone="neutral" />}
      </g>
    )
  })
  // round 1 (one numbering system): no lab step numbers in the class video
  const labT = seqT(A, [['thirty2', 'Lab 30 · imaging room'], ['trigger4', P ? 'Lab 30 · trigger + fix' : 'Lab 30 · trigger it, fix it']])
  return (
    <g>
      <SwitchPair P={P} t={t} reduced={A.reduced}
        trunks={{ t23: { hi: pk(A, 'special0', 1.4), ends } }}
        trunkLabel={{ text: tl.text, p: tl.p, o: fi(A, 'native0', 0.3), warn: tl.warn, hi: tl.hi || 0 }}
        nodes={{ BldgSW: { hi: pk(A, 'catch4', 1.2) }, BldgSW2: { hi: pk(A, 'bldgsw22', 1.2) + pk(A, 'catch4', 1.2) } }}
        hulls={hulls}
        labTag={{ text: labT.text, p: labT.p, o: fi(A, 'thirty2', 0.3) }}
      />
      {far}
      {arc}
      {spare}
      {msgs}
      {chips.map((c, i) => <FrameAt key={i} x={c.at[0]} y={c.at[1]} label="no tag" o={c.o} glow={c.glow || 0} />)}
      {cdpChip}
      {q}
      {need}
      {log}
      {stp}
      {exChips}
      {/* «uses» is the beat's last word: the praise chip pops in whole and holds 2 s into b4 */}
      <TopLane A={A} P={P} items={[{ k: 'rule2', text: 'Rule 1: both ends match' }, { k: 'uses3', text: 'the far end\'s native VLAN ✓', pop: true, until: ['#4', 2.0] }]} />
    </g>
  )
}

// ====================================================================================================================
// hopping — VLAN hopping (SwitchPair, DoubleTagFrame, then Lab 29's BldgMap `mini` + LabStrip)
// ====================================================================================================================
function VlanHop({ A, P }) {
  const b = A.b, t = A.t
  const G = pairGeo(P, 'p1')
  const [[xa, ty], [xb]] = G.links.t23
  const lap = G.nodes.Attacker, img = G.nodes.ImagingPC
  const pairO = b < 6 ? 1 : b === 6 ? fo(A, 'twentynine6', 0.4) : 0
  const labO = b < 6 ? 0 : b === 6 ? fi(A, 'twentynine6', 0.5, 0.4) : 1
  // end tags
  const eT = seqT(A, [[null, 'native 999'], ['picture0', 'native 1'], ['both5', 'native 999']])
  const ends = { a: { text: eT.text, p: eT.p, hi: pk(A, 'untagged2', 1.2) }, b: { text: eT.text, p: eT.p } }
  // phones (round 1, phone #3): the pills keep the word "native", so they sit higher and splay left / right of the
  // trunk's middle (SwitchPair's phone end tags drop it to fit "999" at 18 % / 82 %)
  const phoneEnds = P && (
    <g opacity={pairO}>
      <Tag x={262} y={104} anchor="end" text={eT.text} p={eT.p} tone="neutral" hi={ends.a.hi} />
      <Tag x={278} y={104} anchor="start" text={eT.text} p={eT.p} tone="neutral" />
    </g>
  )
  const whatIf = fi(A, 'picture0', 0.4) * fo(A, 'fix5', 0.4)
  // the VLAN 1 hull with the spare ports (and the attacker)
  // round 2 (phone #3): once the fix is in, the spare ports' VLAN 1 is no longer the native VLAN, so the label says so
  const fixed = A.on('fix5')
  const v1Label = !P && fixed ? 'spare ports · VLAN 1 (not native)' : !P && A.on('native1') ? 'spare ports · VLAN 1 = native' : 'spare ports · VLAN 1'
  const v1P = !P && fixed ? 1 : !P && A.on('native1') ? growT(A, [['spare0', 'spare ports · VLAN 1'], ['native1', 'spare ports · VLAN 1 = native']]).p : tp(A, 'spare0', 'spare ports · VLAN 1')
  const v1Sub = fixed ? '(not native)' : '= native'
  const hulls = {
    // phones: the label and "= native" sit fully below the hull (round 1, phone #3)
    v1a: { o: fi(A, 'spare0', 0.3), p: A.p('spare0', 0.6), label: v1Label, labelP: v1P, sub: P ? v1Sub : null, subO: fi(A, 'native1', 0.3), subP: fixed ? 1 : tp(A, 'native1', '= native'), labelHi: pk(A, 'fix5', 1.2), at: P ? [220, 436, 'middle'] : [360, 466, 'middle'], subAt: P ? [220, 460, 'middle'] : undefined },
    v30b: { o: fi(A, 'delivers3', 0.3) * fo(A, 'fix5', 0.4), p: A.p('delivers3', 0.6), label: 'VLAN 30' },
  }
  // the attack frame
  const atLap = P ? [lap.x, 268] : [lap.x, 300]
  // phones (round 1, phone #3): the frame rides ON the trunk between the switches (the 168-unit phone trunk fits one
  // 152-unit frame, so it shifts only a little as it crosses)
  const atSw = P ? [262, 200] : [xa + 92, 214]
  const atSw2 = P ? [278, 200] : [xb - 92, 214]
  const atImg = P ? [415, 398] : [img.x + 40 + 88, img.y]
  let fAt = atLap
  if (b === 2) fAt = A.on('trunk2') ? lerp2(atSw, atSw2, A.p('trunk2', 0.8, 0, easeInOut)) : lerp2(atLap, atSw, A.p('outer2', 0.6, 0, easeInOut))
  else if (b === 3) fAt = lerp2(atSw2, atImg, A.p('delivers3', 0.8, 0, easeInOut))
  else if (b > 3) fAt = atImg
  const frO = b === 1 ? fi(A, 'two1', 0.3) : b < 5 ? (b > 1 ? 1 : 0) : b === 5 ? fo(A, 'fix5', 0.4) : 0
  const frame = frO > 0.001 && (
    <DoubleTagFrame P={P} x={fAt[0]} y={fAt[1]} o={frO}
      outer={{ text: A.on('outer1') ? '1' : '', p: b === 1 ? tp(A, 'outer1', '1') : 1, glow: pk(A, 'outer2', 1.2), drop: A.p('strips2', 0.6) }}
      inner={{ text: A.on('inner1') ? '30' : '', p: b === 1 ? tp(A, 'inner1', '30') : 1, glow: pk(A, 'inner2', 1.2) + pk(A, 'reads3', 1.2), warn: A.on('inner2') ? 1 : 0 }}
      fault={b === 3 ? fi(A, 'delivers3', 0.3, 0.8) : b > 3 ? 1 : 0} badge={fi(A, 'right3', 0.3)} glow={pk(A, 'enough4', 1.2)} />
  )
  // b5: a second attempt, stopped at BldgSW (its outer 1 no longer matches native 999)
  const fr2O = b === 5 ? fi(A, 'nowhere5', 0.3) : b > 5 ? 0 : 0
  const frame2 = fr2O > 0.001 && (
    <DoubleTagFrame P={P} x={mix(atLap[0], P ? 196 : atSw[0], A.p('nowhere5', 0.8, 0, easeInOut))} y={mix(atLap[1], P ? 250 : atSw[1], A.p('nowhere5', 0.8, 0, easeInOut))} o={fr2O}
      outer={{ text: '1' }} inner={{ text: '30' }} stop={fi(A, 'nowhere5', 0.3, 0.8)} />
  )
  // b1 tags
  const b1O = (n) => fi(A, n, 0.3) * fo(A, 'outer2', 0.3)
  const noTags = <Tag x={P ? 80 : 140} y={P ? 398 : 370} anchor={P ? 'middle' : 'end'} text="no tags" o={b1O('normal1')} p={tp(A, 'normal1', 'no tags')} />
  const sw = growT(A, [['software1', '</>'], ['included1', '</> + tags']])
  const code = <Tag x={lap.x + (P ? 26 : 26)} y={P ? 270 : lap.y - 36} text={sw.text} p={sw.p} tone="neutral" mono o={b1O('software1') * (P ? fo(A, 'two1', 0.3) : 1)} />
  const nat = <Tag x={P ? 270 : atSw[0]} y={P ? 242 : 290} anchor="middle" text="= native 1" tone="neutral" o={fi(A, 'matches2', 0.3) * fo(A, 'trunk2', 0.3)} p={tp(A, 'matches2', '= native 1')} />
  // b4: one way
  const wayO = b === 4 ? fi(A, 'way4', 0.3) : b === 5 ? fo(A, 'fix5', 0.4) : 0
  // the attack's direction, labelled (round 1, motion #4: unlabelled, it read as the reply's arrow)
  const way = (
    <g opacity={wayO}>
      <Arw pts={P ? [[232, 262], [340, 262]] : [[400, 302], [572, 302]]} p={A.p('way4', 0.5)} />
      {P ? <Lt x={224} y={269} s={19} w={700} anchor="end">one way</Lt> : <Lt x={486} y={288} s={19} w={700}>attack: one way</Lt>}
    </g>
  )
  // the reply leaves ImagingPC, runs LEFT in a lane 16 under the trunk (the end tags sit above it) with its arrow head
  // leading, and stops short of BldgSW with a neutral ✕ on «never» (it can't reach the attacker's VLAN 1)
  const rPath = (() => { const pts = pairPath(G, ['ImagingPC', 'BldgSW2', 'BldgSW']); pts[pts.length - 2] = [xb, ty + 16]; pts[pts.length - 1] = [xa + (P ? 110 : 100), ty + 16]; return pts })()
  const rO = b === 4 ? fi(A, 'replies4', 0.2) : b === 5 ? fo(A, 'fix5', 0.3) : 0
  const rAt = along(rPath, A.p('replies4', 1.0, 0, easeInOut))
  const rW = frameW('reply')
  const reply = rO > 0.001 && (
    <g opacity={rO}>
      <FrameAt x={rAt[0]} y={rAt[1]} label="reply" />
      <path d={`M ${rAt[0] - rW / 2 - 16} ${rAt[1]} L ${rAt[0] - rW / 2 - 4} ${rAt[1] - 8} L ${rAt[0] - rW / 2 - 4} ${rAt[1] + 8} Z`} fill={PRI} />
      <XBadge x={rAt[0] - rW / 2 - 36} y={rAt[1]} s={0.7} o={fi(A, 'never4', 0.3)} tone="neutral" />
    </g>
  )
  // b5: VLAN 999, no ports; the advice
  // phones (round 2): between the native pills and the switches (under the trunk it crossed the attacker's link)
  const unR = P ? [166, 124, 374, 160] : [370, 118, 590, 158]
  const unO = b === 5 ? fi(A, 'unused5', 0.3) : 0
  const unused = unO > 0.001 && (
    <g opacity={unO}>
      <Hull rect={unR} p={A.p('unused5', 0.6)} r={14} w={2.2} c={SEC} />
      <Lt x={(unR[0] + unR[2]) / 2} y={unR[3] - 12} s={19} w={700}>{typ('VLAN 999 · no ports', tp(A, 'unused5', 'VLAN 999 · no ports', 0.2))}</Lt>
    </g>
  )
  const advice = <Tag x={P ? 220 : 360} y={P ? 488 : 502} anchor="middle" text={P ? 'advice: spares off VLAN 1' : 'advice: spare ports off VLAN 1'} dash tone="neutral" o={b === 5 ? fi(A, 'out5', 0.3) : 0} p={tp(A, 'out5', P ? 'advice: spares off VLAN 1' : 'advice: spare ports off VLAN 1')} />
  // ---- b6–b7: Lab 29's own picture ----
  const shY = P ? 40 : 0
  const BG = bldgGeo(P, 'mini')
  const bsw = BG.nodes.BldgSW
  const trunkHi = pk(A, 'half6', 1.2) + pk(A, 'agree6', 1.2)
  const tagsO = fi(A, 'trunks6', 0.3), rtO = fi(A, 'routers6', 0.3)
  const allHi = pk(A, 'agree6', 1.2)
  const nn = P ? [[226, 206 + shY - 40 + 40, 'end'], [314, 206, 'start']] : [[430, 140, 'middle'], [530, 140, 'middle']]
  const ninHi = allHi + pk(A, 'ninetynine7', 1.4)
  // phones: two lines "G0/0.999" / "native" above each router (round 1, phone #3: "…999 native" cut the number)
  const rtTags = P ? [[150, 84, 'middle'], [400, 84, 'middle']] : [[350, 88, 'start'], [710, 96, 'start']]
  const rtText = P ? 'G0/0.999' : 'G0/0.999 native'
  const vlChip = (() => {
    const o = fi(A, 'create6', 0.3)
    if (o <= 0.001 || labO <= 0.001) return null
    const t1 = 'vlan 999 · NativeUnused'
    const W = boldW(t1) + 24
    const x0 = P ? 516 - W : 590
    const y0 = P ? 284 : 170
    const grow = A.p('ports6', 0.4)
    const H = 32 + 26 * grow
    return (
      <g opacity={o * mix(0.6, 1, A.p('create6', 0.35, 0, backOut)) ** 0}>
        <rect x={x0} y={y0} width={W} height={H} rx="12" fill="var(--surface)" stroke={A.on('ports6') ? SEC : PRI} strokeWidth="2.2" strokeDasharray={A.on('ports6') ? '7 5' : undefined} />
        <Txt x={x0 + 12} y={y0 + 23} s={19} w={800} anchor="start">{typ(t1, tp(A, 'create6', t1))}</Txt>
        <Txt x={x0 + 12} y={y0 + 49} s={19} w={700} anchor="start" o={grow}>{typ('no ports', tp(A, 'ports6', 'no ports'))}</Txt>
      </g>
    )
  })()
  const subT = growT(A, [['trunks6', 'both trunks'], ['routers6', P ? 'both trunks + routers\' dot1Q 999 native' : 'both trunks + routers\' dot1Q 999 native']])
  const strip = labO > 0.001 && (
    <g>
      <LabStrip P={P} y={P ? 576 : 452} lab={29} text="native VLAN 999" p={b === 6 ? A.p('twentynine6', 0.9, 0.5, lin) : 1} o={labO}
        sub={subT.text} subP={A.on('trunks6') ? subT.p : 0}
        items={P ? [] : [{ text: 'or: tag the native VLAN', o: fi(A, 'tag7', 0.3) }]} />
      {!P && (() => { const k = pk(A, 'untagged7', 1.2); const W = boldW('or: tag the native VLAN') + 30; return k > 0.001 && <rect x={906 - W} y={452 + 32 - 14} width={W + 8} height={36} rx="18" fill={WARN} opacity={0.3 * k} /> })()}
    </g>
  )
  // b7 (round 1, SME #1: the narration now says the spares are safe from double tagging but NOT from switch spoofing):
  // the spare ports' status, a what-if laptop that could still negotiate a trunk on a spare port (neutral: a what-if,
  // not a fault), then the fix built on «access» / «shut», and the tag-the-native-VLAN option in the strip
  const fixT = growT(A, [['advice7', 'fix: access · unused VLAN'], ['shut7', 'fix: access · unused VLAN · shut']])
  const b7lines = P
    ? [['spare7', 'spares still VLAN 1', 410], ['safe7', '✓ safe from double tagging', 436], ['spoof7', 'not from spoofing: still dynamic auto', 462]]
    : [['spare7', 'spare ports: still VLAN 1 after the lab', 344], ['safe7', '✓ safe from double tagging', 370], ['spoof7', 'not from switch spoofing: still dynamic auto', 396]]
  const lapAt = [640, 300], link7 = [[524, 206], [614, 284]]
  const b7 = b === 7 && (
    <g>
      {b7lines.map(([k, text, y]) => (
        <g key={k} opacity={fi(A, k, 0.3)}>
          {glowR((P ? 270 : 480) - boldW(text) / 2 - 4, y - 19, boldW(text) + 8, 26, k === 'spoof7' ? pk(A, k, 1.2) : 0, 6)}
          <Lt x={P ? 270 : 480} y={y} s={19} w={700}>{typ(text, k === 'safe7' ? A.p('safe7', 0.6, 0, lin) : tp(A, k, text))}</Lt>
        </g>
      ))}
      {!P && (
        <g opacity={fi(A, 'spoof7', 0.4)}>
          <line x1={link7[0][0]} y1={link7[0][1]} x2={mix(link7[0][0], link7[1][0], A.p('spoof7', 0.6))} y2={mix(link7[0][1], link7[1][1], A.p('spoof7', 0.6))} stroke={SEC} strokeWidth="2.4" strokeDasharray="6 5" />
          <Lt x={604} y={252} s={19} w={700} anchor="start">trunk?</Lt>
          <g transform={`translate(${lapAt[0]} ${lapAt[1]})`}>
            <rect x="-22" y="-17" width="44" height="28" rx="3" fill="var(--surface)" stroke={SEC} strokeWidth="2.4" strokeDasharray="5 4" />
            <path d="M -26 11 L 26 11 L 30 17 L -30 17 Z" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" strokeDasharray="5 4" strokeLinejoin="round" />
          </g>
          <XBadge x={mix(link7[0][0], link7[1][0], 0.5)} y={mix(link7[0][1], link7[1][1], 0.5)} s={0.6} o={fi(A, 'advice7', 0.3)} tone="neutral" />
        </g>
      )}
      <Tag x={P ? 270 : 480} y={P ? 496 : 428} anchor="middle" text={fixT.text} p={fixT.i >= 0 ? fixT.p : 0} dash tone="neutral" o={fi(A, 'advice7', 0.3)} hi={pk(A, 'advice7', 1) + pk(A, 'shut7', 1)} />
      {P && <Lt x={270} y={546} s={19} w={700} o={fi(A, 'tag7', 0.3)}>{typ('or: tag the native VLAN', tp(A, 'tag7', 'or: tag the native VLAN'))}</Lt>}
      {P && glowR(270 - boldW('or: tag the native VLAN') / 2 - 4, 528, boldW('or: tag the native VLAN') + 8, 24, pk(A, 'untagged7', 1.2), 6)}
    </g>
  )
  const lab29 = labO > 0.001 && (
    <g opacity={labO}>
      <g transform={`translate(0 ${shY})`}>
        <BldgMap P={P} t={t} reduced={A.reduced} mode="mini" links={{ trunk: { hi: trunkHi }, trunk2: { hi: trunkHi } }} />
      </g>
      {nn.map((q, i) => <Tag key={i} x={q[0]} y={q[1]} anchor={q[2]} text="999" tone="neutral" o={tagsO} p={tp(A, 'trunks6', '999')} hi={ninHi} />)}
      {rtTags.map((q, i) => (
        <g key={i} opacity={rtO}>
          {glowR(q[2] === 'start' ? q[0] - 4 : q[0] - boldW(rtText) / 2 - 4, q[1] - 19, boldW(rtText) + 8, 26, allHi, 6)}
          <Lt x={q[0]} y={q[1]} s={19} w={700} anchor={q[2]}>{typ(rtText, tp(A, 'routers6', rtText))}</Lt>
          {P && <Lt x={q[0]} y={q[1] + 22} s={19} w={700} anchor={q[2]}>{typ('native', tp(A, 'routers6', 'native', 0.4))}</Lt>}
        </g>
      ))}
      {vlChip}
    </g>
  )
  void bsw
  return (
    <g>
      <g opacity={pairO}>
        <SwitchPair P={P} t={t} reduced={A.reduced} whatIf={whatIf}
          trunks={{ t23: { ends: P ? undefined : ends, hi: pk(A, 'trunk2', 1.2) } }}
          nodes={{ LabPC: { hi: pk(A, 'normal1', 1.2) }, Spare: { o: fi(A, 'unconfigured0', 0.3) * fo(A, 'attacker1', 0.3), hi: pk(A, 'unconfigured0', 1.2) }, Attacker: { o: fi(A, 'attacker1', 0.3), ghost: 1, hi: pk(A, 'attacker1', 1) }, ImagingPC: { hi: pk(A, 'delivers3', 1.2, 0.6) } }}
          hulls={hulls}
        />
        {unused}
        {way}
        {noTags}
        {code}
        {nat}
        {advice}
        {reply}
        {frame}
        {frame2}
      </g>
      {phoneEnds}
      {lab29}
      {strip}
      {b7}
      <TopLane A={A} P={P} items={[{ k: 'rule0', text: 'Rule 2: not VLAN 1' }, { k: 'hopping3', text: 'VLAN hopping · double tagging', pop: true, out: 'twentynine6' }, { k: 'done6', text: '✓ 4 of 5 · native VLAN 999', pop: true }]} />
    </g>
  )
}

// ====================================================================================================================
// svi-mgmt — An address for a switch (BldgMap `stick`, CmdCard, AuditCard)
// ====================================================================================================================
function SviMgmt({ A, P }) {
  const b = A.b, t = A.t
  const G = bldgGeo(P, 'stick')
  const N = G.nodes
  const sw = N.BldgSW, rt = N.NewBldg
  const tr = G.links.trunk // [router end, switch end]
  const staffC = G.links.staff, labC = G.links.lab
  // a third line inside the box holds "IT only" (round 1, phone #5: on the hull's border it was hard to read)
  const box = P ? { x0: 320, y0: 240, x1: 512, y1: 318 } : { x0: 548, y0: 226, x1: 760, y1: 302 }
  const bxMid = [box.x0, (box.y0 + box.y1) / 2]
  const swC = [sw.x, sw.y]
  const staffTop = staffC[1]
  // dims under the audit card (b5 «remote» → b6 «one»)
  const dimK = b === 5 ? fi(A, 'remote5', 0.4) : b === 6 ? fo(A, 'one6', 0.4) : 0
  const mapO = 1 - 0.7 * dimK
  // the SVI box
  const l1 = seqT(A, [['svi1', 'SVI'], ['number1', 'interface vlan N'], ['management2', 'Vlan99 · Mgmt']])
  const l2 = seqT(A, [['address1', '+ IP address'], ['thirtyfour2', P ? '…40.234' : '172.16.40.234']])
  const boxO = fi(A, 'address0', 0.3)
  const boxHi = pk(A, 'device1', 1.2) + pk(A, 'reach1', 1.2, 0.6) + pk(A, 'pings4', 1.2, 1.4) + pk(A, 'addresses3', 1.2) + pk(A, 'address5', 1.2) + pk(A, 'one6', 1.2)
  const devG = fi(A, 'device1', 0.3) * fo(A, 'number1', 0.3)
  const sviBox = boxO > 0.001 && (
    <g opacity={boxO} data-obj="svi box">
      {glowR(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0, boxHi, 10)}
      <rect x={box.x0} y={box.y0} width={box.x1 - box.x0} height={box.y1 - box.y0} rx="10" fill="var(--surface)" stroke={l1.text ? PRI : SEC} strokeWidth="2.2" strokeDasharray="7 5" />
      {l1.text && <Txt x={box.x0 + 12} y={box.y0 + 23} s={19} w={800} anchor="start">{typ(l1.text, l1.p)}</Txt>}
      {l2.text && <Txt x={box.x0 + 12} y={box.y0 + 47} s={19} w={700} anchor="start" mono={l2.i === 1}>{typ(l2.text, l2.p)}</Txt>}
      {devG > 0.001 && <Dev type="pc" x={box.x1 - 28} y={box.y0 + 30} s={0.42} o={devG} />}
      <Txt x={box.x0 + 12} y={box.y0 + 69} s={19} w={700} anchor="start" o={fi(A, 'it3', 0.3)}>IT only</Txt>
    </g>
  )
  const lead = <line x1={box.x0} y1={bxMid[1]} x2={sw.x + (P ? 26 : 34)} y2={sw.y} stroke={SEC} strokeWidth="2.4" strokeDasharray="5 4" opacity={fi(A, 'itself1', 0.3)} />
  const devTag = !P && <Lt x={548} y={212} s={19} w={700} anchor="start" o={b === 1 ? fi(A, 'itself1', 0.3) : b === 2 ? fo(A, 'management2', 0.3) : 0}>{typ('a device in the VLAN', tp(A, 'itself1', 'a device in the VLAN'))}</Lt>
  // b0: the dashed arc StaffPC → BldgSW with "?" and SSH · SNMP
  const arcQ = (() => {
    // it ends at the switch's bottom-left corner, clear of its name (left of the icon)
    const a = [staffTop[0] + (P ? 6 : 10), staffTop[1] - 4], e = [sw.x - sw.s * 30, sw.y + sw.s * 20 + 6]
    const m = lerp2(a, e, 0.5)
    const dx = e[0] - a[0], dy = e[1] - a[1], L = Math.hypot(dx, dy)
    const nx = dy / L, ny = -dx / L // up-left of the cable
    return [a, [m[0] - Math.abs(nx) * 60, m[1] - Math.abs(ny) * 60], e]
  })()
  const qAt = (u) => { const [a, q, e] = arcQ; return [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * q[0] + u * u * e[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * q[1] + u * u * e[1]] }
  const arcO = b === 0 ? fi(A, 'remotely0', 0.3) : b < 4 ? 1 : b === 4 ? fo(A, 'forget4', 0.3) : 0
  const arc = arcO > 0.001 && (
    <g opacity={arcO}>
      <Arw quad={arcQ} p={b === 0 ? A.p('remotely0', 0.7) : 1} dash="7 6" c={SEC} />
      {/* desktop: above the SSH · SNMP chip; phones: left of it (above, it touched BldgSW's name) */}
      <QPill x={qAt(0.45)[0] - (P ? boldW('SSH · SNMP') / 2 + 34 : 0)} y={qAt(0.45)[1] - (P ? 0 : 34)} o={1} />
      <Tag x={qAt(0.45)[0]} y={qAt(0.45)[1]} anchor="middle" text="SSH · SNMP" tone="neutral" o={fi(A, 'ssh0', 0.3)} p={tp(A, 'ssh0', 'SSH · SNMP')} />
    </g>
  )
  // moving chips
  const chips = []
  const trunkUp = [tr[1], tr[0]]
  if (b === 0) chips.push({ at: along([along(tr, 0.45), tr[1], swC, along(labC, 0.55)], A.p('frames0', 0.9, 0, easeInOut)), o: fi(A, 'frames0', 0.2) * fo(A, 'frames0', 0.3, 1.0), label: 'frame' })
  // chips that end at the SVI box fade as they reach it (never parked on its text); `arrive` = 1 → 0 over the last quarter
  const arrive = k => 1 - clamp((k - 0.75) / 0.25)
  if (b === 1) chips.push({ at: along([along(tr, 0.6), tr[1], swC, bxMid], A.p('reach1', 0.8, 0, easeInOut)), o: fi(A, 'reach1', 0.2) * arrive(A.p('reach1', 0.8, 0, easeInOut)), label: 'frame' })
  // phones: it stops under the switch (BldgSW's name sits left of the icon)
  if (b === 3) chips.push({ at: along(P ? [staffTop, [262, 304]] : [staffTop, staffC[0], [sw.x, sw.y]], A.p('broadcasts3', 0.8, 0, easeInOut)), o: fi(A, 'broadcasts3', 0.2), label: 'broadcast', stop: fi(A, 'broadcasts3', 0.3, 0.8) })
  if (b === 4) {
    chips.push({ at: along([staffTop, staffC[0], swC, ...trunkUp, tr[1], swC, bxMid], A.p('pings4', 1.6, 0, easeInOut)), o: fi(A, 'pings4', 0.2) * arrive(A.p('pings4', 1.6, 0, easeInOut)), label: 'ping' })
    // it ends at the link's midpoint (round 1, phone #5: it stopped on NewBldg's icon)
    chips.push({ at: along([bxMid, swC, tr[1], along(tr, 0.3)], A.p('reply4', 0.8, 0, easeInOut)), o: fi(A, 'reply4', 0.2) * fo(A, 'reply4', 0.3, 0.9), label: 'reply' })
  }
  if (b === 5) {
    // the what-if reply gets onto the link and stops there (not parked on BldgSW's icon)
    // phones (round 2): it stops just left of the link above BldgSW's icon (clear of the icon and of "VLAN 99"), ✕ on its left
    const sp = P ? [196, 222] : along(tr, 0.84)
    chips.push({ at: along([bxMid, swC, tr[1], sp], A.p('own5', 0.6, 0, easeInOut)), o: fi(A, 'own5', 0.2) * fo(A, 'gateway5', 0.3), label: 'reply', badge: fi(A, 'own5', 0.3, 0.6), x2: P ? sp[0] - frameW('reply') / 2 - 18 : undefined, side: P })
    chips.push({ at: along([bxMid, swC, ...trunkUp, tr[1], swC, staffC[0], staffTop], A.p('gateway5', 1.6, 0, easeInOut)), o: fi(A, 'gateway5', 0.2, 0.2) * fo(A, 'remote5', 0.3), label: 'reply', check: fi(A, 'gateway5', 0.3, 1.6) })
  }
  if (b === 6) chips.push({ at: along([staffTop, staffC[0], swC, ...trunkUp, tr[1], swC, labC[0], labC[1]], A.p('route6', 1.6, 0, easeInOut)), o: fi(A, 'route6', 0.2) * fo(A, 'route6', 0.3, 2.0), label: 'StaffPC → LabPC' })
  // b2: the router's VLAN 99 subinterface tag; b3: the VLAN 99 hulls and the dashed VLAN 99 line beside the trunk
  const subAt = P ? [200, 124] : [350, 116]
  const subTag = (
    <g opacity={fi(A, 'subinterface2', 0.3)}>
      {glowR(subAt[0] - 4, subAt[1] - 19, boldW('G0/0.99 · .233') + 8, 26, pk(A, 'gateway2', 1.2) + pk(A, 'addresses3', 1.2) + pk(A, 'pointing4', 1.2), 6)}
      <Lt x={subAt[0]} y={subAt[1]} s={19} w={700} anchor="start">{typ('G0/0.99 · .233', tp(A, 'subinterface2', 'G0/0.99 · .233'))}</Lt>
    </g>
  )
  const h99O = fi(A, 'separate3', 0.3)
  const h1 = P ? [192, 104, 360, 136] : [340, 96, 510, 132]
  const h2 = P ? [314, 232, 516, 328] : [538, 216, 770, 312]
  const dir = [tr[1][0] - tr[0][0], tr[1][1] - tr[0][1]], dl = Math.hypot(...dir)
  const off = [(dir[1] / dl) * 14, (-dir[0] / dl) * 14]
  const vA = along(tr, 0.15), vB = along(tr, 0.92)
  const vPts = [[vA[0] + off[0], vA[1] + off[1]], [vB[0] + off[0], vB[1] + off[1]], [h2[0], (h2[1] + h2[3]) / 2]]
  const vMid = along(vPts.slice(0, 2), 0.55)
  const hHi = pk(A, 'own5', 1.4)
  const v99 = h99O > 0.001 && (
    <g opacity={h99O}>
      <Hull rect={h1} p={A.p('separate3', 0.6)} glow={hHi} r={14} w={2.2} />
      <Hull rect={h2} p={A.p('separate3', 0.6)} glow={hHi} r={14} w={2.2} />
      <path d={`M ${vPts.map(q => q.join(' ')).join(' L ')}`} fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="6 6" opacity={A.p('separate3', 0.5, 0.3)} />
      <Lt x={vMid[0] + 12} y={vMid[1] + 4} s={19} w={700} anchor="start" o={A.p('separate3', 0.4, 0.4)}>VLAN 99</Lt>
    </g>
  )
  // b4–b5: the gateway line
  // desktop: two lines (one line ran into BldgSW's name, which sits left of the switch at y 267); phone: one line
  const cmdLine = 'ip default-gateway 172.16.40.233'
  const cmdL = P ? [cmdLine] : ['ip default-gateway', '172.16.40.233']
  const cmdO = b === 4 ? fi(A, 'forget4', 0.3) : b === 5 ? 1 : b === 6 ? 1 : 0
  const strikeO = b === 5 ? fi(A, 'without5', 0.2) * fo(A, 'gateway5', 0.3) : 0
  const cmd = cmdO > 0.001 && (
    <CmdCard P={P} x={24} y={P ? 528 : 210} w={P ? 492 : 236} h={P ? 46 : 74} pitch={26} o={cmdO} hi={pk(A, 'gateway5', 1.4)}
      lines={cmdL.map((l, i) => ({ text: l, typed: b === 4 ? tp(A, 'forget4', l, 0.5 * i) : 1, marks: [{ sub: l, kind: 'strike', o: strikeO, p: A.p('without5', 0.4, 0.2 * i), warn: 1 }] }))} />
  )
  const l2tag = !P && <Lt x={40} y={312} s={19} w={700} anchor="start" o={b === 4 ? fi(A, 'route4', 0.3) : b > 4 && b < 6 ? 1 : b === 6 ? 1 : 0}>{typ('layer 2: doesn\'t route', tp(A, 'route4', 'layer 2: doesn\'t route'))}</Lt>
  // b5: the scenario and the two checks
  const scO = b === 5 ? fi(A, 'scenario5', 0.3) * fo(A, 'remote5', 0.3) : 0
  const chk = (x, y, text, k) => (
    <g key={text}>
      <rect x={x} y={y - 16} width="18" height="18" rx="3" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      <OkDisc x={x + 9} y={y - 7} s={0.62} o={fi(A, k, 0.3)} />
      <Txt x={x + 26} y={y} s={19} w={700} anchor="start">{text}</Txt>
    </g>
  )
  const scen = scO > 0.001 && (P ? (
    <g opacity={scO}>
      <Lt x={270} y={604} s={19} w={800}>{typ('Can\'t reach switch from other subnet?', tp(A, 'scenario5', 'Can\'t reach switch from other subnet?'))}</Lt>
      <g opacity={fi(A, 'check5', 0.3)}>{chk(40, 634, 'SVI address', 'address5')}{chk(250, 634, 'default gateway', 'gateway5')}</g>
    </g>
  ) : (
    <g opacity={scO}>
      <Card x0={566} y0={102} x1={842} y1={162} stroke={SEC}>
        <Txt x={580} y={126} s={19} w={800} anchor="start">{typ('Can\'t reach the switch', tp(A, 'scenario5', 'Can\'t reach the switch'))}</Txt>
        <Txt x={580} y={150} s={19} w={800} anchor="start">{typ('from another subnet?', tp(A, 'scenario5', 'from another subnet?', 0.4))}</Txt>
      </Card>
      <g opacity={fi(A, 'check5', 0.3)}>{chk(580, 188, 'SVI address', 'address5')}{chk(580, 212, 'default gateway', 'gateway5')}</g>
    </g>
  ))
  // b5: the audit card, completed
  const auO = b === 5 ? fi(A, 'remote5', 0.4) : b === 6 ? fo(A, 'one6', 0.3) : 0
  // «finish» is the beat's last word: the footer's second half pops in whole, and the card holds 2 s into b6
  const ft = A.on('finish5') ? { text: '5 of 5 ✓ · that\'s Lab 29', p: 1 } : { text: '5 of 5 ✓', p: tp(A, 'all5', '5 of 5 ✓') }
  const audit = auO > 0.001 && AuditCard && (
    <AuditCard P={P} x0={P ? 24 : 560} y0={P ? 290 : 120} x1={P ? 516 : 920} y1={P ? 540 : 330} o={auO}
      rows={[{ tick: 1 }, { tick: 1 }, { tick: 1 }, { tick: 1 }, { glow: b === 5 && !A.on('done5') ? 0.6 + 0.4 * pk(A, 'remote5', 1.2) : pk(A, 'done5', 1), tick: fi(A, 'done5', 0.3) }]}
      footer={A.on('all5') ? { text: ft.text, p: ft.p, glow: 0 } : undefined} />
  )
  // round 2 (motion): the footer's tint is drawn here, inset from the card's border and in its own band under row 5
  const ftK = auO > 0.001 && A.on('all5') ? pk(A, 'finish5', 1.4) : 0
  const ftY = (P ? 540 : 330) - 14
  const ftGlow = ftK > 0.001 && <g opacity={auO}>{glowR((P ? 24 : 560) + 10, ftY - 19, boldW(ft.text, 20) + 12, 25, ftK, 6, WARN, 0)}</g>
  // b6: the ghost layer 3 switch (desktop)
  const ghO = !P && b === 6 ? fi(A, 'three6', 0.4) : 0
  const ghost = ghO > 0.001 && (
    <g opacity={ghO}>
      <rect x={846 - 54} y={160 - 20} width={108} height={40} rx="8" fill="var(--background)" stroke={SEC} strokeWidth="2.2" strokeDasharray="7 6" />
      <L3Badge x={846 + 54} y={160 - 20} />
      <Lt x={920} y={214} s={19} w={700} anchor="end">next: layer 3 switch</Lt>
    </g>
  )
  const staffHi = pk(A, 'staffpc4', 1.2)
  const addrHi = staffHi > 0.001 && glowR(N.StaffPC.addr[0] - monoW('172.16.40.2') / 2 - 4, N.StaffPC.addr[1] - 19, monoW('172.16.40.2') + 8, 26, staffHi, 6)
  const items = P
    ? [{ k: 'done0', text: 'VLANs + trunks ✓' }, { k: 'halfway0', text: 'halfway ✓' }, { k: 'remotely0', text: 'Item 5: remote management' }, { k: 'itself1', text: 'a device in the VLAN', dur: 2.5 }, { k: 'sevens2', text: 'spare block · 1.7 plan' }, { k: 'twentynine2', text: '…40.232/29 · .232–.239', out: 'forget4' }, { k: 'route4', text: 'layer 2: doesn\'t route', dur: 2.5 }, { k: 'three6', text: 'next: layer 3 switch', pop: true }]
    : [{ k: 'done0', text: 'VLANs + trunks ✓' }, { k: 'halfway0', text: 'halfway ✓' }, { k: 'remotely0', text: 'Audit item 5: no remote management' }, { k: 'sevens2', text: 'spare block · 1.7 plan' }, { k: 'twentynine2', text: '172.16.40.232/29 · .232–.239', out: 'forget4' }]
  return (
    <g>
      <g opacity={mapO}>
        <BldgMap P={P} t={t} reduced={A.reduced} mode="stick"
          nodes={{
            NewBldg: { hi: pk(A, 'newbldg6', 1.2) }, BldgR2: { o: 0 }, BldgSW: { hi: pk(A, 'remotely0', 1) },
            StaffPC: { vlanO: 1, addr: '172.16.40.2', addrO: 1, hi: staffHi }, ExamPC: { vlanO: 1 }, LabPC: { vlanO: 1 },
          }}
          links={{ trunk: { thick: 1, hi: pk(A, 'reach1', 1.2) }, staff: {}, exam: {}, lab: {} }}
        />
        {addrHi}
        {v99}
        {arc}
        {lead}
        {sviBox}
        {devTag}
        {subTag}
        {cmd}
        {l2tag}
        {chips.map((c, i) => <FrameAt key={i} x={c.at[0]} y={c.at[1]} label={c.label} o={c.o} stop={c.stop || 0} badge={c.badge || 0} check={c.check || 0} x2={c.x2} side={c.side} />)}
        {scen}
      </g>
      {audit}
      {ftGlow}
      {ghost}
      <TopLane A={A} P={P} items={items} />
    </g>
  )
}

// ====================================================================================================================
// StickVsSvi — router on a stick (2.1) vs a layer 3 switch with SVIs: two fresh mini drawings at full text size
// ====================================================================================================================
// panels { o }, left { titleP, subO, chipK (0..1: the chip up and back down), x2O, barO, sharedO, tagO, tagP, hi }, right
// { titleP, boxesO, chipK, hwO, tagO, tagP, hi }
function StickVsSvi({ P, t = 0, reduced, o = 1, frameP = 1, left = {}, right = {} }) {
  if (o <= 0.001) return null
  const L = P
    ? { x0: 24, y0: 76, x1: 516, y1: 320, title: [40, 104], rt: [100, 160], sw: [100, 270], s: 0.8, rtName: [140, 156], sub: [140, 182], bar: [150, 210, 290, 236], shared: [300, 229], x2: [104, 306], swName: [155, 277], tag: [330, 302] }
    : { x0: 40, y0: 90, x1: 460, y1: 410, title: [60, 124], rt: [160, 185], sw: [160, 322], s: 0.9, rtName: [202, 178], sub: [202, 204], bar: [200, 236, 380, 266], shared: [200, 292], x2: [160, 364], swName: [220, 329], tag: [250, 384] }
  const R = P
    ? { x0: 24, y0: 334, x1: 516, y1: 574, title: [40, 362], b1: [60, 380, 160, 410], b2: [190, 380, 290, 410], sw: [175, 470], s: 0.8, swName: [230, 477], hw: [300, 516], tag: [300, 548] }
    : { x0: 500, y0: 90, x1: 920, y1: 410, title: [520, 124], b1: [560, 200, 660, 236], b2: [700, 200, 800, 236], sw: [670, 300], s: 1, swName: [736, 307], hw: [710, 354], tag: [710, 386] }
  const panel = (G, hi) => (
    <g>
      {glowR(G.x0, G.y0, G.x1 - G.x0, G.y1 - G.y0, hi, 14)}
      <rect x={G.x0} y={G.y0} width={G.x1 - G.x0} height={G.y1 - G.y0} rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" opacity={frameP} />
    </g>
  )
  const trTop = [L.rt[0], L.rt[1] + 26 * L.s], trBot = [L.sw[0], L.sw[1] - 20 * L.s]
  const ck = clamp(dflt(left.chipK, 0))
  const cy = ck < 0.5 ? mix(trBot[1], trTop[1], ck * 2) : mix(trTop[1], trBot[1], (ck - 0.5) * 2)
  const bar = L.bar
  const rk = clamp(dflt(right.chipK, 0))
  const rsw = R.sw
  const rPath = [[(R.b1[0] + R.b1[2]) / 2, R.b1[3]], [rsw[0], rsw[1] - 4], [(R.b2[0] + R.b2[2]) / 2, R.b2[3]]]
  const rAt = along(rPath, rk)
  return (
    <g opacity={o} data-obj="stick vs svi">
      {panel(L, left.hi || 0)}
      {panel(R, right.hi || 0)}
      {/* left: router on a stick */}
      <Txt x={L.title[0]} y={L.title[1]} s={20} w={800} anchor="start">{typ('Router on a stick · 2.1', dflt(left.titleP, 0))}</Txt>
      <g opacity={dflt(left.titleP, 0) > 0 ? 1 : 0}>
        <line x1={trTop[0]} y1={trTop[1]} x2={trBot[0]} y2={trBot[1]} stroke={SEC} strokeWidth="5" strokeLinecap="round" />
        <Dev type="router" x={L.rt[0]} y={L.rt[1]} s={L.s} t={t} reduced={reduced} />
        <Dev type="switch" x={L.sw[0]} y={L.sw[1]} s={L.s} t={t} reduced={reduced} />
        <Lt x={L.rtName[0]} y={L.rtName[1]} s={19} w={700} anchor="start">NewBldg</Lt>
        <Lt x={L.swName[0]} y={L.swName[1]} s={19} w={700} anchor="start">BldgSW</Lt>
      </g>
      <Lt x={L.sub[0]} y={L.sub[1]} s={19} w={700} anchor="start" mono o={dflt(left.subO, 0)}>{typ('G0/0.10 · .20 · .30', dflt(left.subP, 1))}</Lt>
      {ck > 0.001 && ck < 0.999 && <MsgChip x={trTop[0]} y={cy} text="" o={1} />}
      <Lt x={L.x2[0]} y={L.x2[1]} s={19} w={700} o={dflt(left.x2O, 0)}>up + back down</Lt>
      <g opacity={dflt(left.barO, 0)}>
        <rect x={bar[0]} y={bar[1]} width={bar[2] - bar[0]} height={bar[3] - bar[1]} rx="7" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
        {[1, 2].map(k => <line key={k} x1={bar[0] + ((bar[2] - bar[0]) * k) / 3} y1={bar[1]} x2={bar[0] + ((bar[2] - bar[0]) * k) / 3} y2={bar[3]} stroke={PRI} strokeWidth="2" />)}
        {['10', '20', '30'].map((v, k) => <Txt key={v} x={bar[0] + ((bar[2] - bar[0]) * (k + 0.5)) / 3} y={bar[3] - 7} s={19} w={700}>{v}</Txt>)}
        <Lt x={L.shared[0]} y={L.shared[1]} s={19} w={700} anchor="start">one link, shared</Lt>
      </g>
      <Tag x={L.tag[0]} y={L.tag[1]} anchor="middle" text="small site, spare router" tone="neutral" o={dflt(left.tagO, 0)} p={dflt(left.tagP, 1)} />
      {/* right: a layer 3 switch with SVIs */}
      {/* round 1 (motion nice): the right card shows at 35 % from the start, full once it's named */}
      <Txt x={R.title[0]} y={R.title[1]} s={20} w={800} anchor="start" o={dflt(right.titleP, 0) > 0 ? 1 : 0.35}>{dflt(right.titleP, 0) > 0 ? typ('Layer 3 switch · SVIs', right.titleP) : 'Layer 3 switch · SVIs'}</Txt>
      <g opacity={dflt(right.titleP, 0) > 0 ? 1 : 0.35}>
        {[R.b1, R.b2].map((bx, i) => (
          <g key={i}>
            <line x1={(bx[0] + bx[2]) / 2} y1={bx[3]} x2={mix((bx[0] + bx[2]) / 2, rsw[0], 0.6)} y2={rsw[1] - 20 * R.s} stroke={SEC} strokeWidth="1.6" strokeDasharray="3 4" />
            <rect x={bx[0]} y={bx[1]} width={bx[2] - bx[0]} height={bx[3] - bx[1]} rx="8" fill="var(--surface)" stroke={PRI} strokeWidth="2" strokeDasharray="6 5" />
            <Txt x={(bx[0] + bx[2]) / 2} y={bx[3] - (P ? 9 : 11)} s={19} w={800}>{i ? 'Vlan20' : 'Vlan10'}</Txt>
          </g>
        ))}
        <Dev type="switch" x={rsw[0]} y={rsw[1]} s={R.s} t={t} reduced={reduced} />
        <L3Badge x={rsw[0] + 54 * R.s} y={rsw[1] - 20 * R.s} />
        <Lt x={R.swName[0]} y={R.swName[1]} s={19} w={700} anchor="start">CoreSW</Lt>
      </g>
      {rk > 0.001 && rk < 0.999 && <MsgChip x={rAt[0]} y={rAt[1]} text="" o={1} />}
      <Lt x={R.hw[0]} y={R.hw[1]} s={19} w={700} o={dflt(right.hwO, 0)}>inside the switch · hardware</Lt>
      <Tag x={R.tag[0]} y={R.tag[1]} anchor="middle" text={P ? 'most offices' : 'most offices, campus distribution'} tone="neutral" o={dflt(right.tagO, 0)} p={dflt(right.tagP, 1)} />
    </g>
  )
}

// ====================================================================================================================
// svi-route — A switch that routes (CoreMap `core` with the 'svi' override, CmdCard, StickVsSvi)
// ====================================================================================================================
function SviRoute({ A, P }) {
  const b = A.b, t = A.t
  const G = coreGeo(P, 'core', 'svi')
  const cs = G.nodes.CoreSW
  const mapO = b < 4 ? 1 : b === 4 ? fo(A, 'compare4', 0.4) : 0
  const svO = b < 4 ? 0 : b === 4 ? fi(A, 'compare4', 0.4, 0.4) : 1
  const v10T = 'Vlan10 · 10.61.10.1', v20T = 'Vlan20 · 10.61.20.1'
  const svis = {
    v10: { o: fi(A, 'svi1', 0.3), text: A.on('interface1') ? v10T : '', p: tp(A, 'interface1', v10T), hi: pk(A, 'interface3', 1.2) + pk(A, 'gateway2', 1, 0.6) },
    v20: { o: fi(A, 'svi1', 0.3, 0.15), text: A.on('ifv20') ? v20T : '', p: tp(A, 'ifv20', v20T), hi: pk(A, 'interface3', 1.2) + pk(A, 'routed2', 1, 0.3) },
  }
  const addr = (full, short) => (P ? short : full)
  const nodes = {
    CoreSW: { hi: pk(A, 'coresw0', 1.2) + pk(A, 'box2', 1.4) },
    StaffPC2: { addr: addr('10.61.10.10', '….10.10'), addrO: 1, sub: P ? 'gw ….10.1' : 'gw 10.61.10.1', subO: fi(A, 'gateway1', 0.3), subP: tp(A, 'gateway1', 'gw 10.61.10.1'), hi: pk(A, 'pings2', 1) },
    ExamPC2: { addr: addr('10.61.20.10', '….20.10'), addrO: 1, sub: P ? 'gw ….20.1' : 'gw 10.61.20.1', subO: fi(A, 'gateway1', 0.3, 0.2), subP: tp(A, 'gateway1', 'gw 10.61.20.1', 0.2), hi: pk(A, 'comes2', 1, 0.8) },
    Phone: { o: 0 },
  }
  const fileT = P ? 'new file · brightwater-2-2-core.pkt' : 'new file · Lab 31'
  const fileT2 = P ? 'Lab 31' : 'brightwater-2-2-core.pkt'
  const fileTag = { text: fileT, p: tp(A, 'file0', fileT), o: b === 0 ? fi(A, 'file0', 0.3) : b === 1 ? fo(A, 'svi1', 0.3) : 0, text2: fileT2, o2: fi(A, 'thirtyone0', 0.3), p2: tp(A, 'thirtyone0', fileT2) }
  // the L3 badge pops on «three» and pulses on «route»
  const l3k = fi(A, 'three0', 0.3)
  const l3 = l3k > 0.001 && (
    <g>
      {glowR(G.l3[0] - 20, G.l3[1] - 15, 40, 29, pk(A, 'route0', 1.2), 14)}
      <L3Badge x={G.l3[0]} y={G.l3[1]} o={l3k} s={pop(A, 'three0') * (1 + 0.05 * pk(A, 'route0', 1.2))} />
    </g>
  )
  // ip routing chip
  const ipAt = P ? [330, 176] : [420, 204]
  const ipO = fi(A, 'command1', 0.3)
  const ipChip = ipO > 0.001 && <Tag x={ipAt[0]} y={ipAt[1]} text={A.on('routing1') ? 'ip routing' : '          '} mono tone={A.on('routing1') ? 'neutral' : 'soft'} dash={!A.on('routing1')} o={ipO * mapO} p={A.on('routing1') ? tp(A, 'routing1', 'ip routing') : 1} />
  // b2: the ping inside the switch
  const fa1 = G.links.fa1, fa2 = G.links.fa2
  const bx = k => { const r = G.svi[k]; return [(r[0] + r[2]) / 2, r[3]] }
  const routed = P ? [[154, 84], [216, 84]] : null
  const rq = P ? null : [[200, 124], [244, 152], [288, 124]]
  const arrowO = b === 2 ? fi(A, 'routed2', 0.3) * fo(A, 'box2', 0.4, 0.6) : 0
  let pAt = null, pO = 0, pCheck = 0
  if (b === 2) {
    const k1 = A.p('gateway2', 0.8, 0, easeInOut), k2 = A.p('routed2', 0.4, 0, easeInOut), k3 = A.p('comes2', 0.8, 0, easeInOut)
    if (A.on('comes2')) pAt = along([bx('v20'), [cs.x, cs.y], fa2[0], fa2[1]], k3)
    else if (A.on('routed2')) pAt = P ? lerp2([100, 84], [270, 84], k2) : lerp2(bx('v10'), bx('v20'), k2)
    else if (A.on('gateway2')) pAt = along([fa1[1], fa1[0], [cs.x, cs.y], bx('v10')], k1)
    else pAt = [fa1[1][0], fa1[1][1] - 6]
    if (A.on('routed2') && !A.on('comes2') && !P) pAt = along(rq.length ? [bx('v10'), rq[1], bx('v20')] : [], k2)
    // the chip fades as it reaches the Vlan10 box (the routed arrow carries it across) and comes back under Vlan20
    const inBox = A.on('comes2') ? clamp(k3 / 0.15) : A.on('routed2') ? 0 : 1 - clamp((k1 - 0.75) / 0.25)
    pO = fi(A, 'pings2', 0.3) * fo(A, 'box2', 0.4, 1.0) * inBox
    pCheck = fi(A, 'comes2', 0.3, 0.8)
  }
  const ping = pO > 0.001 && <FrameAt x={pAt[0]} y={pAt[1]} label="ping" o={pO} check={pCheck} />
  // b3: show ip route
  const rl1 = P ? 'C 10.61.10.0/24 · Vlan10' : 'C 10.61.10.0/24 is directly connected, Vlan10'
  const rl2 = P ? 'C 10.61.20.0/24 · Vlan20' : 'C 10.61.20.0/24 is directly connected, Vlan20'
  const ifHi = pk(A, 'interface3', 1.2)
  const rtCard = b === 3 && (
    <CmdCard P={P} x={P ? 24 : 390} y={P ? 432 : 240} w={P ? 492 : 530} pitch={28} o={fi(A, 'route3', 0.3)}
      lines={[
        { text: 'CoreSW# show ip route', typed: tp(A, 'route3', 'CoreSW# show ip route') },
        { text: rl1, typed: tp(A, 'connected3', rl1), o: fi(A, 'connected3', 0.2), marks: [{ sub: 'Vlan10', kind: 'hl', o: ifHi }] },
        { text: rl2, typed: tp(A, 'twenty3', rl2), o: fi(A, 'twenty3', 0.2), marks: [{ sub: 'Vlan20', kind: 'hl', o: ifHi }] },
      ]} />
  )
  // b4–b5: the comparison
  const tagLine = 'routing on a switch = one SVI per VLAN'
  const exam = b === 5 && (P ? (
    <g>
      <Lt x={270} y={596} s={19} w={800} o={fi(A, 'exam5', 0.3)}>{typ('routing on a switch:', tp(A, 'exam5', 'routing on a switch:'))}</Lt>
      <Lt x={270} y={624} s={19} w={800} o={fi(A, 'exam5', 0.3, 0.5)}>{typ(A.on('plus5') ? 'one SVI per VLAN + ip routing' : 'one SVI per VLAN', A.on('plus5') ? 1 : tp(A, 'exam5', 'one SVI per VLAN', 0.5))}</Lt>
    </g>
  ) : (
    // «plus» falls in the beat's last 2 s: "+ ip routing" pops on whole
    <Tag x={480} y={432} anchor="middle" tone="neutral" text={A.on('plus5') ? `${tagLine} + ip routing` : tagLine} p={A.on('plus5') ? 1 : tp(A, 'exam5', tagLine)} o={fi(A, 'exam5', 0.3)} hi={pk(A, 'plus5', 1)} />
  ))
  const ck = b === 4 ? A.p('trunk4', 1.2, 0, lin) : 0
  const sv = svO > 0.001 && (
    <StickVsSvi P={P} t={t} reduced={A.reduced} o={svO}
      left={{ titleP: tp(A, 'stick4', 'Router on a stick · 2.1'), subO: fi(A, 'subinterface4', 0.3), subP: tp(A, 'subinterface4', 'G0/0.10 · .20 · .30'), chipK: ck, x2O: fi(A, 'trunk4', 0.3, 1.2), barO: fi(A, 'link4', 0.3), tagO: fi(A, 'small5', 0.3), tagP: tp(A, 'small5', 'small site, spare router') }}
      right={{ titleP: tp(A, 'svis4', 'Layer 3 switch · SVIs'), chipK: b === 4 ? A.p('hardware4', 0.6, 0, easeInOut) : 0, hwO: fi(A, 'hardware4', 0.3, 0.3), hi: pk(A, 'faster4', 1.2) + pk(A, 'svis5', 1.2), tagO: fi(A, 'offices5', 0.3), tagP: tp(A, 'offices5', P ? 'most offices' : 'most offices, campus distribution') }}
    />
  )
  return (
    <g>
      <g opacity={mapO}>
        <CoreMap P={P} t={t} reduced={A.reduced} layout="core" overrides="svi" nodes={nodes} svis={svis} fileTag={fileTag}
          links={{ fa1: { hi: b === 2 ? pk(A, 'gateway2', 1) : 0 }, fa2: { hi: b === 2 ? pk(A, 'comes2', 1) : 0 } }} />
        {l3}
        {ipChip}
        {arrowO > 0.001 && (P ? <Arw pts={routed} p={A.p('routed2', 0.4)} o={arrowO} /> : <Arw quad={rq} p={A.p('routed2', 0.4)} o={arrowO} />)}
        {ping}
        {rtCard}
      </g>
      {sv}
      {exam}
      <TopLane A={A} P={P} items={[{ k: 'second0', text: 'SVI use 2: routing' }, { k: 'renovation0', text: 'headquarters · renovated', out: 'svi1' }, { k: 'router3', text: 'no router', pop: true, out: 'compare4' }]} />
    </g>
  )
}

// ====================================================================================================================
// IfBriefCard — "show ip interface brief": three column headings and rows (mono), each row with its own state
// ====================================================================================================================
// x0, y0, x1, y1; cols [x Interface, x Status, x Protocol]; headY; headHi [0..1 × 3]; rows [{ y, cells: [if, st, pr],
// o, p (typing), warnPr (the protocol word amber), hi, check (✓ after the status word), q ("?" pill), prPulse }];
// caption { y, text, o, hi: [first half, second half] } (the phone's one caption line)
function IfBriefCard({ x0, y0, x1, y1, cols, headY, headO = 1, headHi = [0, 0, 0], rows = [], o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  const heads = ['Interface', 'Status', 'Protocol']
  return (
    <g opacity={o} data-obj="if brief">
      {glowR(x0, y0, x1 - x0, y1 - y0, hi, 10)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill={tint('var(--text-secondary)', 8)} />
      {headO > 0.001 && heads.map((h, i) => (
        <g key={h} opacity={headO}>
          {glowR(cols[i] - 4, headY - 19, boldW(h) + 8, 26, headHi[i] || 0, 6)}
          <Txt x={cols[i]} y={headY} s={19} w={800} anchor="start" fill={SEC}>{h}</Txt>
        </g>
      ))}
      {rows.map((r, i) => {
        if (dflt(r.o) <= 0.001) return null
        const p = dflt(r.p)
        const n = r.cells.join('').length
        const part = (j) => clamp((p * n - r.cells.slice(0, j).join('').length) / Math.max(1, r.cells[j].length))
        return (
          <g key={i} opacity={dflt(r.o)}>
            {glowR(x0 + 6, r.y - 20, x1 - x0 - 12, 27, r.hi || 0, 6)}
            {r.cells.map((c, j) => {
              const warn = j === 2 && r.warnPr
              const pp = j === 2 ? pulse(r.prPulse ?? -1, 1) : 0
              return (
                <g key={j}>
                  {pp > 0.001 && glowR(cols[j] - 4, r.y - 19, monoW(c) + 8, 26, pp, 6)}
                  <Txt x={cols[j]} y={r.y} s={19} w={700} mono anchor="start" fill={warn ? WARN : PRI}>{typ(c, part(j))}</Txt>
                </g>
              )
            })}
            {(r.check || 0) > 0.001 && <OkDisc x={cols[1] + monoW(r.cells[1]) + 16} y={r.y - 7} s={0.7} o={r.check} />}
            {(r.q || 0) > 0.001 && <QPill x={x1 - 22} y={r.y - 7} o={r.q} />}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// svi-up — When an SVI is up (CoreMap 'svi', IfBriefCard, the checklist)
// ====================================================================================================================
function SviUp({ A, P }) {
  const b = A.b, t = A.t
  const G = coreGeo(P, 'core', 'svi')
  const cs = G.nodes.CoreSW
  const v50T = 'Vlan50 · 10.61.50.1'
  const v20down = A.on('drops4') && !A.on('back4')
  const svis = {
    v10: { text: 'Vlan10 · 10.61.10.1', hi: pk(A, 'configured0', 1.2) + pk(A, 'reached2', 1.2, 0.45) },
    v20: { text: 'Vlan20 · 10.61.20.1', hi: pk(A, 'configured0', 1.2), state: v20down ? 'up/down' : undefined },
    v50: { o: fi(A, 'third0', 0.3), text: A.on('fifty0') ? v50T : '', p: tp(A, 'fifty0', v50T), hi: pk(A, 'address6', 1.4) },
  }
  const shutOn = A.on('shut3') && !A.on('back4')
  const nodes = {
    StaffPC2: { addr: P ? '….10.10' : '10.61.10.10', addrO: 1 },
    ExamPC2: { addr: P ? '….20.10' : '10.61.20.10', addrO: 1, dim: (A.on('only3') && !A.on('back4') ? A.p('only3', 0.4) : 0) },
    Phone: { o: fi(A, 'phones0', 0.3), ghost: 1, name: 'no phone yet', hi: pk(A, 'plugged3', 1.2) + (b === 6 ? pk(A, 'broken6', 1.4) : 0) },
  }
  const links = {
    fa1: { hi: pk(A, 'access2', 1.2) },
    fa2: { warn: shutOn ? 1 : 0, dashed: shutOn ? 1 : 0 },
  }
  const portTags = { fa2: { text: 'shutdown', o: shutOn ? fi(A, 'shut3', 0.3) : 0, hi: pk(A, 'port4', 1.2) } }
  // ---- the card ----
  const rowsD = (st) => st
  const r10 = ['Vlan10', 'up', 'up'], r50 = ['Vlan50', 'up', 'down']
  const r20 = v20down ? ['Vlan20', 'up', 'down'] : ['Vlan20', 'up', 'up']
  const r20p = A.on('back4') && b === 4 ? tp(A, 'back4', 'Vlan20upup') : A.on('drops4') && b === 4 && v20down ? tp(A, 'drops4', 'Vlan20updown') : b === 1 ? tp(A, 'twenty1', 'Vlan20upup', 0.3) : 1
  const rowHi2 = b === 3 ? fi(A, 'question3', 0.3) : 0
  const cardO = b === 0 ? 0 : b === 1 ? fi(A, 'brief1', 0.3) : 1
  const cardRows = (ys) => [
    { y: ys[0], cells: r10, o: b === 1 ? fi(A, 'twenty1', 0.2) : 1, p: b === 1 ? tp(A, 'twenty1', 'Vlan10upup') : 1 },
    { y: ys[1], cells: r20, o: b === 1 ? fi(A, 'twenty1', 0.2, 0.3) : 1, p: r20p, warnPr: v20down, hi: rowHi2, check: b === 4 ? fi(A, 'back4', 0.3, 0.5) * fo(A, 'rule4', 0.3) : 0, q: b === 3 ? fi(A, 'happens3', 0.3) : 0 },
    { y: ys[2], cells: r50, o: b === 1 ? fi(A, 'down1', 0.2) : 1, p: b === 1 ? tp(A, 'down1', 'Vlan50updown') : 1, warnPr: true, check: b === 1 ? fi(A, 'notraffic1', 0.3) : 0, prPulse: b === 1 ? A.since('notraffic1') : b === 3 ? A.since('down3') : -1, hi: b === 6 ? pk(A, 'broken6', 1.4) : 0 },
  ]
  // desktop: the card at the right column; captions under it (b1); the checklist (b2 on)
  const capItems = [['status1', 'Status: switched on?'], ['administratively1', '(shut = admin down)'], ['protocol1', 'Protocol: carries traffic?']]
  const capO = b === 1 ? 1 : b === 2 ? fo(A, 'three2', 0.3) : 0
  const ckO = b < 2 ? 0 : b === 2 ? fi(A, 'three2', 0.3) : b === 3 ? mix(1, 0.4, A.p('question3', 0.4)) : b === 4 ? mix(0.4, 1, A.p('rule4', 0.4)) : 1
  const l3 = A.on('trunk2') ? 'is up (access or trunk)' : 'is up'
  const ckLines = [
    ['shut2', '1 · not shut down'], ['exists2', '2 · its VLAN exists'], ['forwarding2', '3 · a port in that VLAN'],
  ]
  const l3Hi = pk(A, 'way2', 1.2) + pk(A, 'rule4', 1.4) + pk(A, 'active6', 1.2)
  const trunkHi = pk(A, 'trunk5', 1.2)
  const checklist = (x, ys, phone) => ckO > 0.001 && (
    <g opacity={ckO} data-obj="checklist">
      {!phone && <rect x={600} y={290} width={320} height={162} rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" opacity={A.p('three2', 0.5)} />}
      {ckLines.map(([k, text], i) => (
        <g key={k}>
          {i === 2 && glowR(x - 4, ys[2] - 19, boldW(text) + 8, (phone ? 26 : 52), l3Hi, 6)}
          <Txt x={x} y={ys[i]} s={19} w={700} anchor="start" o={fi(A, k, 0.3)}>{typ(text, b === 2 ? tp(A, k, text) : 1)}</Txt>
        </g>
      ))}
      <g opacity={fi(A, 'forwarding2', 0.3, 0.4)}>
        {glowR(x + (phone ? 4 : 22) + boldW('is up ') - 4, ys[3] - 19, boldW('(access or trunk)') + 8, 26, trunkHi, 6)}
        <Txt x={x + (phone ? 4 : 22)} y={ys[3]} s={19} w={700} anchor="start">{typ(l3, A.on('trunk2') && b === 2 ? growT(A, [['forwarding2', 'is up'], ['trunk2', 'is up (access or trunk)']]).p : 1)}</Txt>
      </g>
      {ys[4] != null && <Txt x={x} y={ys[4]} s={19} w={800} anchor="start" fill={WARN} o={fi(A, 'yet3', 0.3)}>✕ Vlan50</Txt>}
      {ys[4] != null && <Tag x={x + (phone ? 120 : 140)} y={ys[4] - 7} text="no way in" o={fi(A, 'way2', 0.3)} tone="neutral" />}
      {!phone && <Tag x={920} y={272} anchor="end" text="exam ✓" tone="ok" o={fi(A, 'exam4', 0.3)} />}
      {phone && ys[4] != null && <Tag x={516} y={ys[4] - 7} anchor="end" text="exam ✓" tone="ok" o={fi(A, 'exam4', 0.3)} />}
    </g>
  )
  // b4: the route line
  const rl = P ? 'C 10.61.20.0/24 · Vlan20' : 'C 10.61.20.0/24 is directly connected, Vlan20'
  const rlO = b === 4 ? fi(A, 'vanishes4', 0.3) * fo(A, 'rule4', 0.3) : 0
  const rlStrike = A.p('vanishes4', 0.5, 0.9) * fo(A, 'back4', 0.3)
  const routeLine = rlO > 0.001 && (() => {
    const x = P ? 40 : 48, y = P ? 600 : 488
    const shown = typ(rl, tp(A, 'vanishes4', rl))
    return (
      <g opacity={rlO}>
        <rect x={x - 12} y={y - 26} width={monoW(rl) + 24} height={38} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
        <Txt x={x} y={y} s={19} w={700} mono anchor="start">{shown}</Txt>
        <line x1={x - 2} y1={y - 6} x2={x - 2 + (monoW(rl) + 4) * rlStrike} y2={y - 6} stroke={WARN} strokeWidth="3" strokeLinecap="round" />
      </g>
    )
  })()
  // b2 / b4: chips
  const fa1 = G.links.fa1, fa2 = G.links.fa2
  const bx = k => { const r = G.svi[k]; return [(r[0] + r[2]) / 2, r[3]] }
  const rk = A.p('reached2', 0.6, 0, easeInOut)
  const rq2 = along([fa1[1], fa1[0], [cs.x, cs.y], bx('v10')], rk)
  // it fades as it reaches the box (never parked on the box's text); the box glows on arrival
  const reach = b === 2 && A.on('reached2') && <FrameAt x={rq2[0]} y={rq2[1]} label="frame" o={fi(A, 'reached2', 0.2) * (1 - clamp((rk - 0.75) / 0.25))} />
  const pingAt = along([fa1[1], fa1[0], [cs.x, cs.y]], A.p('nothing4', 0.6, 0, easeInOut))
  const ping4 = b === 4 && A.on('nothing4') && <FrameAt x={pingAt[0]} y={pingAt[1]} label="ping" o={fo(A, 'back4', 0.3)} badge={fi(A, 'nothing4', 0.3, 0.6)} />
  void fa2
  // b5: the inset, then interface vlan 1
  const inO = b === 5 ? fi(A, 'management5', 0.3) * fo(A, 'default5', 0.3) : 0
  const vlO = b === 5 ? fi(A, 'default5', 0.3, 0.2) : b > 5 ? 1 : 0
  const g1 = growT(A, [['default5', 'interface vlan 1'], ['shut5', 'interface vlan 1 · shut by default']])
  const inset = (() => {
    const box = P ? { x0: 24, y0: 534, x1: 516, y1: 600, l1: 560, l2: 588, tx: 72 } : { x0: 40, y0: 446, x1: 596, y1: 516, l1: 474, l2: 502, tx: 96 }
    return (
      <g>
        {inO > 0.001 && (
          <Card x0={box.x0} y0={box.y0} x1={box.x1} y1={box.y1} o={inO} stroke={SEC}>
            <line x1={box.x0 + 14} y1={box.l1 - 7} x2={box.tx - 12} y2={box.l1 - 7} stroke={SEC} strokeWidth="4" strokeLinecap="round" />
            <rect x={box.x0 + 10} y={box.l1 - 16} width="14" height="18" rx="3" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
            {/* three pieces, each with its glow drawn from its own start (round 1 nice: one glow on the typed line sat
                half off "up up") */}
            {[['BldgSW ·', 0, null], ['Vlan99 ·', boldW('BldgSW · '), 'ninetynine5'], ['up up', boldW('BldgSW · ') + boldW('Vlan99 · '), 'up5']].map(([text, dx, k], i) => (
              <g key={i} opacity={fi(A, 'management5', 0.3, 0.25 * i)}>
                {k && glowR(box.tx + dx - 4, box.l1 - 19, boldW(text.replace(' ·', '')) + 8, 26, pk(A, k, 1.2), 6)}
                <Txt x={box.tx + dx} y={box.l1} s={19} w={800} anchor="start">{text}</Txt>
              </g>
            ))}
            <Txt x={box.tx} y={box.l2} s={19} w={700} anchor="start" o={fi(A, 'trunk5', 0.3)}>{typ('← via trunk Gi0/1 (carries 99)', tp(A, 'trunk5', '← via trunk Gi0/1 (carries 99)'))}</Txt>
          </Card>
        )}
        {vlO > 0.001 && (
          <Card x0={box.x0} y0={box.y0} x1={box.x1} y1={box.y1} o={vlO} stroke={SEC} hi={pk(A, 'come5', 1.2)}>
            <Txt x={box.x0 + 16} y={box.l1} s={19} w={800} anchor="start">{typ(g1.text, g1.p)}</Txt>
            <Txt x={box.x0 + 16} y={box.l2} s={19} w={700} anchor="start" mono o={fi(A, 'command5', 0.3)}>{typ('→ type: no shutdown', tp(A, 'command5', '→ type: no shutdown'))}</Txt>
          </Card>
        )}
      </g>
    )
  })()
  // ---- layout per device ----
  let card, captions
  if (!P) {
    card = <IfBriefCard x0={600} y0={132} x1={920} y1={256} cols={[612, 728, 812]} headY={160} o={cardO} headHi={[0, pk(A, 'status1', 1.4), pk(A, 'protocol1', 1.4)]} rows={cardRows([190, 216, 242])} />
    captions = capO > 0.001 && (
      <g opacity={capO}>
        {capItems.map(([k, text], i) => <Lt key={k} x={604} y={282 + 24 * i} s={19} w={700} anchor="start" o={fi(A, k, 0.3)}>{typ(text, tp(A, k, text))}</Lt>)}
      </g>
    )
  } else {
    // phone: the card's form changes per beat (b1 header + caption + 3 rows; b2 folded to row 3; b3 rows 1–3; b4 rows
    // 1–3, folded to row 2 on «rule»; b5 leaves)
    const all = cardRows([0, 0, 0])
    const one = (r, y, o) => ({ ...r, y, o: dflt(r.o) * o })
    if (b === 1) {
      card = (
        <g>
          {/* round 1 (phone #6): the two definitions are their own lines under the rows; only the header cell being
              defined is tinted */}
          <IfBriefCard x0={24} y0={436} x1={516} y1={562} cols={[40, 200, 330]} headY={462} o={cardO} headHi={[0, pk(A, 'status1', 1.4), pk(A, 'protocol1', 1.4)]} rows={[one(all[0], 492, 1), one(all[1], 520, 1), one(all[2], 548, 1)]} />
          <Txt x={36} y={592} s={19} w={700} anchor="start" o={fi(A, 'status1', 0.3)}>{typ('Status: switched on?', tp(A, 'status1', 'Status: switched on?'))}</Txt>
          <Txt x={36} y={618} s={19} w={700} anchor="start" o={fi(A, 'protocol1', 0.3)}>{typ('Protocol: carries traffic?', tp(A, 'protocol1', 'Protocol: carries traffic?'))}</Txt>
        </g>
      )
    } else if (b === 2) {
      card = (
        <g>
          <IfBriefCard x0={24} y0={436} x1={516} y1={562} cols={[40, 200, 330]} headY={462} o={fo(A, 'three2', 0.3)} rows={[one(all[0], 492, 1), one(all[1], 520, 1), one(all[2], 548, 1)]} />
          <IfBriefCard x0={24} y0={420} x1={516} y1={458} cols={[40, 200, 330]} headY={-99} headO={0} o={fi(A, 'three2', 0.3, 0.2)} rows={[one(all[2], 446, 1)]} />
        </g>
      )
    } else if (b === 3) {
      card = (
        <g>
          <IfBriefCard x0={24} y0={420} x1={516} y1={458} cols={[40, 200, 330]} headY={-99} headO={0} o={fo(A, 'question3', 0.3)} rows={[one(all[2], 446, 1)]} />
          <IfBriefCard x0={24} y0={436} x1={516} y1={562} cols={[40, 200, 330]} headY={462} o={fi(A, 'question3', 0.3, 0.2)} rows={[one(all[0], 492, 1), one(all[1], 520, 1), one(all[2], 548, 1)]} />
        </g>
      )
    } else if (b === 4) {
      card = (
        <g>
          <IfBriefCard x0={24} y0={436} x1={516} y1={562} cols={[40, 200, 330]} headY={462} o={fo(A, 'rule4', 0.3)} rows={[one(all[0], 492, 1), one(all[1], 520, 1), one(all[2], 548, 1)]} />
          <IfBriefCard x0={24} y0={420} x1={516} y1={458} cols={[40, 200, 330]} headY={-99} headO={0} o={fi(A, 'rule4', 0.3, 0.2) * fo(A, 'management5', 0.3)} rows={[one(all[1], 446, 1)]} />
        </g>
      )
    } else if (b === 5) {
      card = <IfBriefCard x0={24} y0={420} x1={516} y1={458} cols={[40, 200, 330]} headY={-99} headO={0} o={fo(A, 'management5', 0.3)} rows={[one(all[1], 446, 1)]} />
    }
  }
  // phone checklist: under the folded card (b2, b4), gone in b3, moved up in b5–b6
  let ck
  if (!P) ck = checklist(616, [320, 348, 376, 400, 434], false)
  else if (b === 2 || b === 4) ck = <g opacity={b === 4 ? fi(A, 'rule4', 0.3, 0.2) : 1}>{checklist(36, [494, 520, 546, 572, 604], true)}</g>
  else if (b === 3) ck = <g opacity={fo(A, 'question3', 0.3)}>{checklist(36, [494, 520, 546, 572, 604], true)}</g>
  else if (b >= 5) ck = <g opacity={b === 5 ? fi(A, 'management5', 0.3, 0.3) : 1}>{checklist(36, [440, 466, 492, 518, null], true)}</g>
  const topItems = P
    ? [{ k: 'catches0', text: 'configured ≠ up', warn: 1 }, { k: 'administratively1', text: 'shut = administratively down', dur: 2.5 }, { k: 'administratively4', text: '≠ admin down: the SVI wasn\'t shut', dur: 2.5 }, { k: 'trap6', text: 'trap: new SVI, nothing plugged in', warn: 1 }]
    : [{ k: 'catches0', text: 'configured ≠ up', warn: 1 }, { k: 'administratively4', text: '≠ admin down: the SVI wasn\'t shut', dur: 2.5 }, { k: 'trap6', text: 'trap: new SVI, nothing plugged in', warn: 1 }]
  void rowsD
  return (
    <g>
      <CoreMap P={P} t={t} reduced={A.reduced} layout="core" overrides="svi" nodes={nodes} svis={svis} links={links} portTags={portTags} l3={1} />
      {reach}
      {ping4}
      {card}
      {captions}
      {ck}
      {routeLine}
      {inset}
      <TopLane A={A} P={P} items={topItems} />
    </g>
  )
}

// ====================================================================================================================
// PhoneSteps — the voice scene's five steps: np-1-7 StepList (numStyle 'dot') in dashed slots; texts grow on their words
// ====================================================================================================================
function PhoneSteps({ x = 608, ys, slots = 0, steps = [], o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="phone steps">
      {ys.map((y, i) => (
        <g key={i} opacity={slots}>
          {glowR(x - 8, y - 25, 320, 36, steps[i]?.hi || 0, 8)}
          <rect x={x - 8} y={y - 25} width={320} height={36} rx="8" fill="none" stroke={(steps[i]?.p || 0) > 0 ? 'var(--border)' : SEC} strokeWidth="1.8" strokeDasharray={(steps[i]?.p || 0) > 0 ? undefined : '6 5'} />
        </g>
      ))}
      <StepList P={false} x={x} lines={ys} numStyle="dot" s={19} steps={steps.map((st, i) => ({ n: i + 1, text: st.text || '', pn: slots, p: dflt(st.p, 0) }))} />
    </g>
  )
}

// ====================================================================================================================
// voice — One port, two VLANs (CoreMap `desk`, the zoom bubble, PhoneSteps, CmdCard, LabStrip)
// ====================================================================================================================
const STEP_TXT = [
  [['one3', '1 · power'], ['poe3', '1 · power · PoE']],
  [['two4', '2 · VLAN 50'], ['cdp4', '2 · VLAN 50 · CDP'], ['lldpmed4', '2 · VLAN 50 · CDP/LLDP-MED']],
  [['three5', '3 · voice tagged 50'], ['cos5', '3 · voice tagged 50 · CoS 5']],
  [['four6', '4 · DHCP'], ['twentyone6', '4 · DHCP → .50.21']],
  [['five7', '5 · PC'], ['tag7', '5 · PC untagged'], ['access7', '5 · PC untagged → VLAN 10']],
]
function VoiceVlan({ A, P }) {
  const b = A.b, t = A.t
  const G = coreGeo(P, 'desk')
  const ph = G.nodes.Phone, cs = G.nodes.CoreSW, lp = G.nodes.LobbyPC
  const fa3 = G.links.fa3
  // the dock chip
  const dockO = b < 8 ? fi(A, 'desk0', 0.3) : b === 8 ? fo(A, 'notice8', 0.4) : 0
  // the open's dock chip (np-2-2a: TopChip `dock`), the same picture; it gains ✓ on «solved»
  const dockT = A.on('solved7') ? 'One port, two networks: how? ✓' : 'One port, two networks: how?'
  const dock = <TopChip P={P} text={dockT} dock o={dockO} p={A.on('solved7') ? growT(A, [['desk0', 'One port, two networks: how?'], ['solved7', dockT]]).p : 1} glow={pk(A, 'answer1', 1.2) + pk(A, 'solved7', 1.4)} />
  // b0–b1 band tags
  const b01 = (k) => fi(A, k, 0.3) * (b < 2 ? 1 : fo(A, 'ethernet2', 0.3))
  const bandAt = P ? [270, 450, 'middle'] : [40, 474, 'start']
  const smallComp = <Lt x={bandAt[0]} y={bandAt[1]} s={19} w={700} anchor={bandAt[2]} o={b === 0 ? fi(A, 'computer0', 0.3) * fo(A, 'tiny0', 0.3) : 0}>{typ('a small computer', tp(A, 'computer0', 'a small computer'))}</Lt>
  const needs = b <= 2 && (P ? (
    <g opacity={b01('jitter1')}>
      <Lt x={230} y={480} s={19} w={700} anchor="start">{typ('low delay · low jitter', tp(A, 'jitter1', 'low delay · low jitter'))}</Lt>
      <Lt x={230} y={506} s={19} w={700} anchor="start" o={fi(A, 'subnet1', 0.3)}>{typ('own subnet + rules', tp(A, 'subnet1', 'own subnet + rules'))}</Lt>
    </g>
  ) : (() => { const g = growT(A, [['jitter1', 'low delay · low jitter'], ['subnet1', 'low delay · low jitter · own subnet + rules']]); return <Lt x={40} y={474} s={19} w={700} anchor="start" o={b01('jitter1')}>{typ(g.text, g.p)}</Lt> })())
  const voiceData = <Tag x={ph.x} y={P ? 380 : 414} anchor="middle" text="voice → data" tone="neutral" o={b === 0 ? fi(A, 'voice0', 0.3) : b === 1 ? 1 : b === 2 ? fo(A, 'ethernet2', 0.3) : 0} p={tp(A, 'voice0', 'voice → data')} />
  const zoom = b === 0 ? A.p('tiny0', 0.6) : b === 1 ? 1 : b === 2 ? fo(A, 'ethernet2', 0.3) : 0
  // the Fa0/3 port tag
  const ptT = A.on('access8') ? 'Fa0/3 · access' : A.on('up3') ? 'Fa0/3 · up' : 'Fa0/3'
  const ptP = A.on('access8') ? tp(A, 'access8', 'Fa0/3 · access') : A.on('up3') && b === 3 ? growT(A, [['share1', 'Fa0/3'], ['up3', 'Fa0/3 · up']]).p : 1
  const ptDim = b === 5 && P ? mix(1, 0.25, A.p('tags5', 0.3)) * (A.on('qos5') ? 1 / mix(1, 0.25, 1) * mix(0.25, 1, A.p('qos5', 0.4, 0.6)) : 1) : 1
  const portTags = { fa3: { text: ptT, p: ptP, o: fi(A, 'share1', 0.3) * ptDim, hi: pk(A, 'share1', 1.2) + pk(A, 'said8', 1.4), text2: A.on('second1') ? '+ voice VLAN' : null, p2: b === 1 ? tp(A, 'second1', '+ voice VLAN') : 1 } }
  // the Vlan50 box
  const flip = A.on('flip3')
  const vlan50Box = { o: 1, state: flip ? 'up/up ✓' : 'up/down', stateP: flip && b === 3 ? tp(A, 'flip3', 'up/up ✓') : 1, hi: pk(A, 'svi3', 1.2) + pk(A, 'arrives6', 1.2) + pk(A, 'active6', 1.2) }
  // unplugged until b2 «plug»
  const unplugged = b < 2 ? 1 : b === 2 ? 1 - A.p('plug2', 0.6, 0, easeInOut) : 0
  const fa3Flow = b === 3 ? fi(A, 'supply3', 0.2) * fo(A, 'supply3', 0.3, 0.8) : 0
  // addresses + gateway
  const nodes = {
    Phone: { hi: pk(A, 'phone0', 1.2) + pk(A, 'treatment1', 1.2) + pk(A, 'phone1', 1.2) + pk(A, 'plug11', 1.2), screen: fi(A, 'boots3', 0.5), addr: '10.61.50.21', addrO: fi(A, 'twentyone6', 0.3), addrP: tp(A, 'twentyone6', '10.61.50.21'), sub: P ? null : 'gw .1', subO: fi(A, 'gateway6', 0.3), subP: tp(A, 'gateway6', 'gw .1') },
    LobbyPC: { hi: pk(A, 'treatment1', 1.2) + pk(A, 'plug11', 1.2), addr: '10.61.10.21', addrO: fi(A, 'twentyone7', 0.3), addrP: tp(A, 'twentyone7', '10.61.10.21') },
    CoreSW: {},
  }
  const hullLabO = b === 11 ? mix(1, 0.4, A.p('thirtyone11', 0.4)) : 1
  const hulls = {
    d10: { o: fi(A, 'access7', 0.3), p: A.p('access7', 0.6), label: 'VLAN 10 · data', glow: pk(A, 'networks7', 1.4) + pk(A, 'subnets9', 1.4), labelO: hullLabO },
    d50: { o: fi(A, 'networks7', 0.3), p: A.p('networks7', 0.6), label: 'VLAN 50 · voice', glow: pk(A, 'networks7', 1.4) + pk(A, 'subnets9', 1.4), labelO: hullLabO },
  }
  // b2: the command card
  const cmdO = b === 2 ? fi(A, 'ethernet2', 0.3, 0.2) : b < 9 && b > 2 ? 1 : b === 9 ? fo(A, 'trouble9', 0.4) : 0
  const cmdLines = ['interface FastEthernet0/3', 'switchport mode access', 'switchport access vlan 10', 'switchport voice vlan 50']
  const slotO = b === 2 ? fi(A, 'line2', 0.3) * fo(A, 'fifty2', 0.3) : 0
  // phones (round 1, phone #1): the full card while it's built (b2), then a two-line summary from b3 on, so the five
  // steps can stack up under it
  const fullO = P ? (b === 2 ? 1 : b === 3 ? fo(A, '#3', 0.3) : 0) : 1
  const shortO = P ? (b === 3 ? fi(A, '#3', 0.3, 0.2) : b > 3 ? 1 : 0) : 0
  const cmd = cmdO > 0.001 && (
    <g>
      {shortO > 0.001 && <CmdCard P={P} x={24} y={432} w={492} h={60} pitch={22} o={cmdO * shortO} lines={[{ text: 'Fa0/3: access vlan 10', y: 456 }, { text: '+ voice vlan 50', y: 478 }]} />}
      <CmdCard P={P} x={P ? 24 : 600} y={P ? 432 : 70} w={P ? 492 : 320} h={P ? 108 : 126} pitch={P ? 24 : 26} o={cmdO * fullO}
        lines={[
          { text: cmdLines[0], typed: b === 2 ? tp(A, 'ethernet2', cmdLines[0], 0.2) : 1 },
          { text: cmdLines[1], typed: b === 2 ? tp(A, 'ethernet2', cmdLines[1], 0.7) : 1 },
          { text: cmdLines[2], typed: b === 2 ? tp(A, 'ten2', cmdLines[2]) : 1, o: b === 2 ? fi(A, 'ten2', 0.2) : 1 },
          { text: cmdLines[3], typed: b === 2 ? tp(A, 'fifty2', cmdLines[3]) : 1, o: b === 2 ? fi(A, 'fifty2', 0.2) : 1, glow: pk(A, 'fifty2', 1.2) },
        ]} />
      {slotO > 0.001 && fullO > 0.001 && <rect x={P ? 32 : 608} y={P ? 466 : 136} width={P ? 476 : 304} height={P ? 66 : 54} rx="7" fill={WARN} opacity={0.18 * slotO} stroke={SEC} strokeDasharray="6 5" />}
    </g>
  )
  // the steps
  const stepO = b < 2 ? 0 : b === 2 ? fi(A, 'five2', 0.3) : b < 8 ? 1 : b === 8 ? mix(1, 0.3, A.p('notice8', 0.4)) : b === 9 ? mix(0.3, 0, A.p('trouble9', 0.4)) * 1 : 0
  const steps = STEP_TXT.map((list) => { const g = growT(A, list); return { text: g.i >= 0 ? g.text : '', p: g.i >= 0 ? g.p : 0, hi: g.i >= 0 && A.on(list[0][0]) ? pk(A, list[0][0], 1) : 0 } })
  let curStep = -1
  steps.forEach((s, i) => { if (s.p > 0) curStep = i })
  // StepList draws the "N ·" itself, so the desktop texts drop the prefix the phone's single line keeps
  const stepsDesk = !P && <PhoneSteps ys={[240, 284, 328, 372, 416]} slots={stepO > 0 ? 1 : 0} steps={steps.map(st => ({ ...st, text: st.text.replace(/^\d · /, ''), p: st.p }))} o={stepO} />
  // phone: one step line (y 560) + line 2 (y 586)
  const line2 = (() => {
    if (b === 3) return { text: 'no power brick', k: 'brick3', o: fi(A, 'brick3', 0.3) }
    if (b === 5 && A.on('device5')) return { text: 'the one end device that tags', k: 'device5', o: fi(A, 'device5', 0.3) }
    if (b === 5) return { text: 'CoS = PCP value', k: 'cos5', o: fi(A, 'cos5', 0.3) * fo(A, 'device5', 0.3) }
    if (b === 6) return { text: 'gw .1 = the Vlan50 SVI', k: 'gateway6', o: fi(A, 'gateway6', 0.3) }
    if (b === 7) return { text: 'voice marked ↑ CoS 5', k: 'priority7', o: fi(A, 'priority7', 0.3) }
    return null
  })()
  // phones (round 1, phone #1): the five steps ACCUMULATE as a list under the two-line card (finished rows at 60 %), and
  // one extra line under the list holds the beat's side note
  const stepsPhone = P && b >= 2 && b <= 8 && (
    <g opacity={b === 8 ? fo(A, 'notice8', 0.4) : 1}>
      {b === 2 && <Lt x={36} y={566} s={19} w={800} anchor="start" o={fi(A, 'five2', 0.3)}>1 · …</Lt>}
      {b > 2 && steps.map((st, i) => (st.p > 0 ? (
        <g key={i} opacity={i === curStep ? 1 : 0.6}>
          {glowR(32, 512 + 24 * i - 18, boldW(st.text) + 8, 24, st.hi, 6)}
          <Txt x={36} y={512 + 24 * i} s={19} w={i === curStep ? 800 : 700} anchor="start">{typ(st.text, st.p)}</Txt>
        </g>
      ) : null))}
      {line2 && <Lt x={36} y={634} s={19} w={700} anchor="start" o={line2.o}>{typ(line2.text, tp(A, line2.k, line2.text))}</Lt>}
    </g>
  )
  // b3: the brick
  const brickAt = P ? [60, 300] : [222, 384]
  const brick = (
    <g opacity={b === 3 ? fi(A, 'brick3', 0.3) : b > 3 && b < 9 ? 1 : b === 9 ? fo(A, 'trouble9', 0.3) : 0}>
      <rect x={brickAt[0] - 17} y={brickAt[1] - 11} width="34" height="22" rx="4" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" />
      <path d={`M ${brickAt[0] - 6} ${brickAt[1] - 11} L ${brickAt[0] - 6} ${brickAt[1] - 18} M ${brickAt[0] + 6} ${brickAt[1] - 11} L ${brickAt[0] + 6} ${brickAt[1] - 18}`} stroke={SEC} strokeWidth="2.4" strokeLinecap="round" />
      <XBadge x={brickAt[0] - 20} y={brickAt[1] - 14} s={0.55} tone="neutral" />
    </g>
  )
  // b4: the VLAN 50 message chip
  const msgPark = P ? { x0: 172, y0: 226, x1: 460 } : { x0: 64, y0: 182, x1: 280 }
  const runK = A.p('tells4', 0.8, 0, easeInOut)
  const msgO = b === 4 ? fi(A, 'tells4', 0.2) : b === 5 ? fo(A, 'three5', 0.3) : 0
  const msg = msgO > 0.001 && (() => {
    if (b === 4 && runK < 1) { const q = along(fa3, runK); return <MsgChip x={q[0]} y={q[1]} text="VLAN 50" o={msgO} /> }
    const lines = P
      ? [A.on('lldpmed4') ? 'VLAN 50 · CDP / LLDP-MED' : A.on('cdp4') ? 'VLAN 50 · CDP' : 'VLAN 50', A.on('priority4') ? '+ priority, power' : null]
      : ['VLAN 50', A.on('lldpmed4') ? 'CDP / LLDP-MED' : A.on('cdp4') ? 'CDP' : null, A.on('extension4') ? '(LLDP extension)' : null, A.on('priority4') ? '+ priority, power' : null]
    const ls = lines.filter(Boolean)
    const H = 14 + 24 * ls.length
    const hiK = pk(A, 'extension4', 1.2) * (P ? 1 : 0)
    // phones: two plain lines right of fa3 (a card there covered LobbyPC's icon)
    if (P) return (
      <g opacity={msgO}>
        {glowR(168, 228, boldW(ls[0]) + 8, 26, hiK, 6)}
        {ls.map((l, i) => <Lt key={i} x={172} y={244 + 24 * i} s={19} w={i ? 700 : 800} anchor="start">{l}</Lt>)}
      </g>
    )
    return (
      <g opacity={msgO}>
        {glowR(msgPark.x0, msgPark.y0, msgPark.x1 - msgPark.x0, H, hiK, 10)}
        <rect x={msgPark.x0} y={msgPark.y0} width={msgPark.x1 - msgPark.x0} height={H} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
        {ls.map((l, i) => <Txt key={i} x={msgPark.x0 + 12} y={msgPark.y0 + 26 + 24 * i} s={19} w={i ? 700 : 800} anchor="start">{l}</Txt>)}
      </g>
    )
  })()
  // b5: the tagged voice frame, the CoS tag, the end-device tag, the QoS what-if
  const half = P ? [ph.x, 212] : [ph.x, 280]
  const qf = P ? { x0: 330, y0: 176, x1: 510, y1: 256, lab: [342, 200], row: 232 } : { x0: 424, y0: 234, x1: 594, y1: 292, lab: [436, 254], row: 275 }
  const vfO = b === 5 ? fi(A, 'tags5', 0.2) * fo(A, 'qos5', 0.25, 0.55) : 0
  const vfAt = b === 5 && A.on('qos5') ? along([half, [half[0], P ? 212 : 246], [qf.x0 + 40, qf.row]], A.p('qos5', 0.8, 0, easeInOut)) : lerp2([ph.x, ph.y - (P ? 30 : 40)], half, A.p('tags5', 0.6, 0, easeInOut))
  const vf = vfO > 0.001 && <FrameAt x={vfAt[0]} y={vfAt[1]} label="voice" tag={{ text: A.on('five5') ? '50 · PCP 5' : '50', slide: 1, p: A.on('five5') ? tp(A, 'five5', '50 · PCP 5') : 1 }} o={vfO} />
  const cosTag = !P && <Lt x={436} y={180} s={19} w={700} anchor="start" o={b === 5 ? fi(A, 'cos5', 0.3) : b === 6 ? fo(A, 'four6', 0.3) : 0}>{typ('CoS = PCP value', tp(A, 'cos5', 'CoS = PCP value'))}</Lt>
  const devTag = !P && <Lt x={40} y={474} s={19} w={700} anchor={P ? 'middle' : 'start'} o={b === 5 ? fi(A, 'device5', 0.3) : b === 6 ? fo(A, 'four6', 0.3) : 0}>{typ('end device that tags', tp(A, 'device5', 'end device that tags'))}</Lt>
  // the QoS what-if steps out for the DHCP and PC steps (round 1, motion #9: b7's frame was crowded) and returns when
  // QoS is named again in b9
  const qosO = b < 5 ? 0 : b === 5 ? fi(A, 'qos5', 0.3) : b === 6 ? fo(A, 'four6', 0.4) : b < 9 ? 0 : b === 9 ? fi(A, 'priority9', 0.4) : b === 10 ? 1 : fo(A, 'thirtyone11', 0.3)
  const qk = A.p('queues5', 0.6, 0, easeInOut)
  const voiceIn = b > 5 ? 1 : fi(A, 'qos5', 0.3, 0.8)
  const qw = 66
  const front = qf.x1 - 12 - qw / 2, back = front - qw - 10
  const qos = qosO > 0.001 && (
    <g opacity={qosO} data-obj="qos what-if">
      {glowR(qf.x0, qf.y0, qf.x1 - qf.x0, qf.y1 - qf.y0, pk(A, 'priority9', 1.4), 12)}
      <rect x={qf.x0} y={qf.y0} width={qf.x1 - qf.x0} height={qf.y1 - qf.y0} rx="12" fill="var(--surface)" stroke={WARN} strokeWidth="2.4" strokeDasharray="8 6" />
      <Txt x={qf.lab[0]} y={qf.lab[1]} s={19} w={800} anchor="start" fill={WARN}>{P ? 'QoS on' : 'with QoS on'}</Txt>
      <g>
        <rect x={mix(front, back, qk) - qw / 2} y={qf.row - 13} width={qw} height={26} rx="8" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
        <Txt x={mix(front, back, qk)} y={qf.row + 7} s={19} w={700}>data</Txt>
      </g>
      <g opacity={voiceIn}>
        {glowR(mix(back, front, qk) - qw / 2, qf.row - 13, qw, 26, pk(A, 'tagged8', 1.2), 8)}
        <rect x={mix(back, front, qk) - qw / 2} y={qf.row - 13 - 18 * Math.sin(Math.PI * qk)} width={qw} height={26} rx="8" fill={tint('var(--text-primary)', 14)} stroke={PRI} strokeWidth="2.2" />
        <Txt x={mix(back, front, qk)} y={qf.row + 7 - 18 * Math.sin(Math.PI * qk)} s={19} w={800}>{P ? 'voice' : 'voice'}</Txt>
      </g>
    </g>
  )
  // b6: DHCP to the SVI; the pool tags
  // it fades as it reaches the box (never parked on the box's text)
  const dhO = b === 6 ? fi(A, 'dhcp6', 0.2) * (1 - clamp((A.p('dhcp6', 0.8, 0, easeInOut) - 0.75) / 0.25)) : 0
  const vb = G.vlan50.rect
  const dhAt = along([[ph.x, ph.y - (P ? 30 : 40)], fa3[0], [cs.x, cs.y], [P ? 230 : vb[0] + 30, P ? 110 : vb[3]]], A.p('dhcp6', 0.8, 0, easeInOut))
  const dh = dhO > 0.001 && <FrameAt x={dhAt[0]} y={dhAt[1]} label="DHCP?" o={dhO} />
  const poolHi = pk(A, 'pools9', 1.4)
  const poolAt = P ? G.pool.map(q => [q[0] + 12, q[1]]) : G.pool
  const pools = (
    <g>
      {/* plain labels: two pills 26 apart overlapped */}
      {[['pool6', 'VOICE pool'], ['staff7', 'STAFF pool']].map(([k, text], i) => (
        <g key={k} opacity={fi(A, k, 0.3)}>
          {glowR(poolAt[i][0] - 4, poolAt[i][1] - 19, boldW(text) + 8, 26, poolHi + pk(A, k, 1.2), 6)}
          <Lt x={poolAt[i][0]} y={poolAt[i][1]} s={19} w={800} anchor="start">{typ(text, tp(A, k, text))}</Lt>
        </g>
      ))}
    </g>
  )
  // b7: the PC's untagged frame
  const pcO = b === 7 ? fi(A, 'tag7', 0.2) * fo(A, 'tag7', 0.3, 1.1) : 0
  // it stops at the wall jack (the port), not on CoreSW's name (round 1, phone #5), and fades there
  const pcAt = along([[lp.x - (P ? 26 : 32), lp.y], [ph.x, ph.y], fa3[1], G.jack], A.p('tag7', 0.8, 0, easeInOut))
  const pcChip = pcO > 0.001 && <FrameAt x={pcAt[0]} y={pcAt[1]} label="PC data" o={pcO} />
  // a plain label between the two hull tops (a pill at (352, 300) sat across both hull outlines)
  const cos5 = !P && <Lt x={328} y={282} s={19} w={800} anchor="start" o={fi(A, 'priority7', 0.3) * (b >= 11 ? fo(A, 'thirtyone11', 0.3) : 1)}>{typ('↑ CoS 5', tp(A, 'priority7', '↑ CoS 5'))}</Lt>
  // b8: the exception, "≠ trunk"
  const excO = b === 8 ? fi(A, 'exception8', 0.3) : b === 9 ? fo(A, 'trouble9', 0.3) : 0
  const exc = excO > 0.001 && (P
    ? <Lt x={270} y={586} s={19} w={800} fill={WARN} o={excO}>{typ('the exception: access + voice VLAN', tp(A, 'exception8', 'the exception: access + voice VLAN'))}</Lt>
    : (
      <g opacity={excO}>
        <rect x={592} y={436} width={boldW('access + voice VLAN') + 24} height={52} rx="10" fill={tint(WARN, 14)} stroke={WARN} strokeWidth="2.4" />
        <Txt x={604} y={456} s={19} w={800} anchor="start">{typ('the exception:', tp(A, 'exception8', 'the exception:'))}</Txt>
        <Txt x={604} y={480} s={19} w={800} anchor="start">{typ('access + voice VLAN', tp(A, 'exception8', 'access + voice VLAN', 0.5))}</Txt>
      </g>
    ))
  const ntrO = b === 8 ? fi(A, 'trunk8', 0.3) : b === 9 ? fo(A, 'trouble9', 0.3) : 0
  // left of fa3: on the cable it covered the Fa0/3 tag (phone) or sat on the hull (desktop)
  const ntr = <Tag x={ph.x - 10} y={P ? 216 : 206} anchor="end" text="≠ trunk" tone="neutral" o={ntrO} p={tp(A, 'trunk8', '≠ trunk')} />
  // b9: the legend and the rule chip
  const legO = b === 9 ? fi(A, 'trouble9', 0.3, 0.3) : b === 10 ? fo(A, 'scenarios10', 0.3) : 0
  const leg = legO > 0.001 && (P ? (() => {
    // phones (round 1, phone #1): the three reasons use the steps' slot, one numbered row each
    return (
      <g opacity={legO}>
        {[['subnets9', '1 · subnets'], ['priority9', '2 · priority (QoS)'], ['cable9', '3 · one cable']].map(([k, text], i) => (
          <Txt key={k} x={36} y={512 + 24 * i} s={19} w={800} anchor="start" o={fi(A, k, 0.3)}>{typ(text, k === 'cable9' ? 1 : tp(A, k, text))}</Txt>
        ))}
      </g>
    )
  })() : (
    <g opacity={legO}>
      {[['subnets9', 'subnets'], ['priority9', 'priority (QoS)'], ['cable9', 'one cable']].map(([k, text], i) => (
        <g key={k}>
          <rect x={600} y={120 + 26 * i - 19} width={240} height={24} rx="6" fill="none" stroke={SEC} strokeWidth="1.6" strokeDasharray="6 5" opacity={1 - fi(A, k, 0.3)} />
          <Txt x={608} y={120 + 26 * i} s={19} w={800} anchor="start" o={fi(A, k, 0.3)}>{typ(`${i + 1} · ${text}`, k === 'cable9' ? 1 : tp(A, k, `${i + 1} · ${text}`))}</Txt>
        </g>
      ))}
    </g>
  ))
  const ruleChip = <Tag x={P ? 270 : 360} y={470} anchor="middle" text="firewall rules" tone="neutral" o={b === 9 ? fi(A, 'pools9', 0.3) : b === 10 ? fo(A, 'scenarios10', 0.3) : 0} p={tp(A, 'pools9', 'firewall rules')} />
  // b10: two scenarios
  const scD = [
    { k: 'phones10', y0: 90, l: ['Phones work ·', 'PCs get no address'], a: [['access10', '→ the access (data) VLAN'], ['prove10', '(voice VLAN ✓)']] },
    { k: 'choppy10', y0: 260, l: ['Choppy calls', 'during downloads'], a: [['qos10', '→ voice VLAN + QoS']] },
  ]
  const scen = b === 10 && scD.map((s, i) => {
    const o = P ? (i === 0 ? fi(A, s.k, 0.3) * fo(A, 'choppy10', 0.3) : fi(A, s.k, 0.3, 0.3)) : fi(A, 'scenarios10', 0.3, 0.3)
    const x0 = P ? 24 : 600, x1 = P ? 516 : 920, y0 = P ? 440 : s.y0, y1 = P ? 560 : s.y0 + 140
    const tx = x0 + 16
    return (
      <Card key={i} x0={x0} y0={y0} x1={x1} y1={y1} o={o} stroke={SEC}>
        {s.l.map((l, j) => <Txt key={j} x={tx} y={y0 + 30 + 26 * j} s={19} w={800} anchor="start" o={fi(A, s.k, 0.3)}>{typ(l, tp(A, s.k, l, 0.4 * j))}</Txt>)}
        {s.a.map(([k, text], j) => <Txt key={k} x={tx} y={y0 + 88 + 26 * j} s={19} w={700} anchor="start" o={fi(A, k, 0.3)}>{typ(text, k === 'qos10' ? 1 : tp(A, k, text))}</Txt>)}
      </Card>
    )
  })
  // b11: the lab strip
  const stripO = b === 11 ? fi(A, 'thirtyone11', 0.3) : 0
  const strip = stripO > 0.001 && <LabStrip P={P} y={P ? 576 : 452} lab={31} text={P ? 'phone + PC on one jack' : 'one jack, a phone and a PC'} p={tp(A, 'thirtyone11', 'Lab 31 · one jack, a phone and a PC')} o={stripO} sub="after next class · new file" subP={fi(A, 'next11', 0.2)} />
  return (
    <g>
      <CoreMap P={P} t={t} reduced={A.reduced} layout="desk" nodes={nodes} portTags={portTags} vlan50Box={vlan50Box} hulls={hulls}
        outline={{ o: 0.4 + 0.6 * pk(A, 'desk0', 1.4), glow: pk(A, 'desk0', 1.4) }} jack={{ o: 1, hi: pk(A, 'jack0', 1.2) }} unplugged={unplugged}
        zoom={zoom} zoomHi={{ pc: pk(A, 'pc0', 1.4) }}
        links={{ fa3: { hi: pk(A, 'up3', 1.2) + pk(A, 'active6', 1.2), flow: fa3Flow, pulse: b === 9 ? A.p('cable9', 0.9, 0, lin) : 0 }, pcport: { pulse: b === 0 ? A.p('pc0', 0.8, 0, lin) : 0 } }} />
      {smallComp}
      {needs}
      {voiceData}
      {brick}
      {pools}
      {qos}
      {cos5}
      {cmd}
      {stepsDesk}
      {stepsPhone}
      {msg}
      {vf}
      {cosTag}
      {devTag}
      {dh}
      {pcChip}
      {ntr}
      {exc}
      {leg}
      {ruleChip}
      {scen}
      {strip}
      {dock}
    </g>
  )
}

// ====================================================================================================================
// StackBoard — final's "Symptom → setting" board: six stacked rows, each with a callback glyph
// ====================================================================================================================
// the six callback glyphs (≈ 40 units; drawn at scale s): a port with ✕, two switches and a trunk, a log line, a phone +
// PC, a queue, a switch with "?"
function BoardGlyph({ n, x, y, s = 1, o = 1 }) {
  if (o <= 0.001) return null
  const st = { fill: 'none', stroke: PRI, strokeWidth: 2.2, strokeLinejoin: 'round', strokeLinecap: 'round' }
  const sw = (dx, dy, w = 18) => <rect key={`${dx}${dy}`} x={dx - w / 2} y={dy - 6} width={w} height={12} rx="3" fill="var(--surface)" {...st} />
  let body = null
  // round 1 (motion #8): each row's glyph is a small callback picture of the scene that taught it
  // 0 · the port gone dark after its VLAN was deleted (vlan-db: the red ✕ on Fa0/3)
  if (n === 0) body = <g><rect x="-16" y="-12" width="26" height="22" rx="4" {...st} /><path d="M -10 -5 L 4 -5 L 4 2 L 1 2 L 1 5 L -7 5 L -7 2 L -10 2 Z" {...st} strokeWidth="1.6" /><g transform="translate(12 10) scale(0.5)"><XBadge x={0} y={0} s={1} /></g></g>
  // 1 · two switches on a trunk with VLAN 20 stopped on it
  if (n === 1) body = <g>{sw(-14, 0)}{sw(14, 0)}<path d="M -5 0 L 5 0" {...st} strokeWidth="3" /><g transform="translate(0 -12) scale(0.42)"><XBadge x={0} y={0} s={1} tone="neutral" /></g></g>
  // 2 · the CDP log line
  if (n === 2) body = <g><rect x="-19" y="-12" width="38" height="24" rx="4" {...st} /><path d="M -13 -4 L 12 -4 M -13 4 L 5 4" {...st} strokeWidth="2.4" /></g>
  // 3 · the phone works, the PC behind it doesn't ("?")
  if (n === 3) body = <g><g transform="translate(-9 -2) scale(0.62)"><Glyph kind="deskphone" c={PRI} /></g><rect x="5" y="-9" width="15" height="12" rx="2" {...st} /><path d="M 12 3 L 12 8 M 8 8 L 16 8" {...st} /><text x="20" y="-12" fontSize="19" fontWeight="900" textAnchor="middle" fill={WARN}>?</text></g>
  // 4 · a choppy call
  if (n === 4) body = <path d="M -20 2 L -15 -7 L -11 6 L -6 -10 L -2 8 L 3 -5 L 7 9 L 12 -8 L 16 4 L 20 -2" {...st} strokeWidth="2.4" />
  // 5 · a layer 2 switch whose reply can't get out (a broken arrow)
  if (n === 5) body = <g>{sw(-6, 8, 26)}<path d="M -6 1 L -6 -4 M -6 -9 L -6 -12 L 8 -12" {...st} /><path d="M 8 -16 L 14 -12 L 8 -8 Z" fill={PRI} /><g transform="translate(16 2) scale(0.42)"><XBadge x={0} y={0} s={1} /></g></g>
  // 6 · a brand-new SVI stuck at up/down (a dashed box, an amber down arrow)
  if (n === 6) body = <g><rect x="-19" y="-11" width="26" height="20" rx="4" fill="none" stroke={PRI} strokeWidth="2.2" strokeDasharray="4 3" /><path d="M 14 -11 L 14 7 M 9 2 L 14 8 L 19 2" fill="none" stroke={WARN} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></g>
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>{body}</g>
}
// rows [{ sym, set, symP, setP, symO, setO, glyphO, glyphS, hi }]; header { p, o, hi (the word "setting") }
function StackBoard({ P, o = 1, frameO = 1, header = {}, rows = [] }) {
  if (o <= 0.001) return null
  const X = P ? 24 : 60, TX = P ? 68 : 116
  // seven rows (round 1, teacher M7: the brand-new SVI row): desktop a 52 pitch from y 140, phone a 74 pitch from y 118
  const ys = rows.map((_, i) => (P ? 118 + 74 * i : 140 + 52 * i))
  const dy2 = P ? 26 : 24
  const H = 'Symptom → setting'
  return (
    <g opacity={o} data-obj="stack board">
      <rect x={P ? 12 : 40} y={P ? 54 : 70} width={P ? 516 : 880} height={P ? 600 : 422} rx="16" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" opacity={frameO} />
      {glowR(X + boldW('Symptom → ', 20) - 4, (P ? 90 : 106) - 20, boldW('setting', 20) + 8, 27, header.hi || 0, 6)}
      <Txt x={X} y={P ? 90 : 106} s={20} w={900} anchor="start" o={dflt(header.o, 0)}>{typ(H, dflt(header.p, 1))}</Txt>
      {rows.map((r, i) => (
        <g key={i}>
          <BoardGlyph n={i} x={X + (P ? 16 : 22)} y={ys[i] + 4} s={(P ? 0.8 : 1) * dflt(r.glyphS, 1)} o={dflt(r.glyphO, 0)} />
          <Txt x={TX} y={ys[i]} s={20} w={800} anchor="start" o={dflt(r.symO, 0)}>{typ(r.sym, dflt(r.symP, 1))}</Txt>
          <Txt x={TX} y={ys[i] + dy2} s={19} w={700} anchor="start" o={dflt(r.setO, 0)}>{typ(r.set, dflt(r.setP, 1))}</Txt>
        </g>
      ))}
    </g>
  )
}

// ====================================================================================================================
// PairCard — final's look-alike cards: a left half and a right half, a divider (amber "≠" in card 2), one note line
// ====================================================================================================================
// cards [{ o, hi, left: [[text, p, o]…], right: [[text, p, o]…], note: [text, p, o], neq (0..1), glyph: { kind, o } }]
// phone: lines [[text, p, o]…] (full-colour lines at a 30 pitch) instead of left / right / note
// MiniCable (round 1, motion #8): a short cable with frame chips riding it: chips [{ tag ('10' … or null = untagged), o,
// hi }] laid out from x0; a tagged chip = a tinted number cell + a small body, an untagged one = the body alone
function MiniCable({ x0, x1, y, o = 1, chips = [] }) {
  if (o <= 0.001) return null
  const xs = chips.reduce((acc, c) => [...acc, acc[acc.length - 1] + (c.tag ? 50 : 22) + 5], [x0 + 8])
  return (
    <g opacity={o} data-obj="mini cable">
      <line x1={x0} y1={y} x2={x1} y2={y} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
      {chips.map((c, i) => {
        const w = c.tag ? 50 : 22
        const cx = xs[i]
        if (dflt(c.o) <= 0.001) return null
        return (
          <g key={i} opacity={c.o}>
            {glowR(cx, y - 12, w, 24, c.hi || 0, 6)}
            {c.tag && <rect x={cx} y={y - 12} width={32} height={24} rx="5" fill={tint('var(--text-primary)', 14)} stroke={PRI} strokeWidth="2" />}
            {c.tag && <Txt x={cx + 16} y={y + 6.5} s={19} w={800}>{c.tag}</Txt>}
            <rect x={c.tag ? cx + 33 : cx} y={y - 12} width={c.tag ? 17 : 22} height={24} rx="5" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
          </g>
        )
      })}
    </g>
  )
}
function PairCard({ P, cards = [] }) {
  return cards.map((c, i) => {
    if (dflt(c.o, 0) <= 0.001) return null
    if (P) {
      const y0 = [92, 268, 444][i], y1 = y0 + 168
      return (
        <g key={i} opacity={c.o} data-obj="pair card">
          {glowR(24, y0, 492, 168, c.hi || 0, 12)}
          <rect x={24} y={y0} width={492} height={168} rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
          {(c.lines || []).map(([text, p, o, warn], j) => (o || 0) > 0.001 && <Txt key={j} x={40} y={y0 + 40 + 30 * j} s={19} w={j === 0 ? 800 : 700} anchor="start" o={o} fill={warn ? WARN : PRI}>{typ(text, p)}</Txt>)}
          {c.glyph && dflt(c.glyph.o, 0) > 0.001 && <g opacity={c.glyph.o} transform={`translate(${c.glyph.x} ${y0 + c.glyph.dy}) scale(0.9)`}><Glyph kind={c.glyph.kind} c={PRI} /></g>}
        </g>
      )
    }
    const y0 = [100, 230, 360][i], y1 = y0 + 96
    const neq = clamp(c.neq || 0)
    return (
      <g key={i} opacity={c.o} data-obj="pair card">
        {glowR(40, y0, 880, 96, c.hi || 0, 12)}
        <rect x={40} y={y0} width={880} height={96} rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
        <line x1={480} y1={y0 + 14} x2={480} y2={y1 - 14} stroke={SEC} strokeWidth="2" opacity={1 - neq} />
        {neq > 0.001 && (
          <g opacity={neq}>
            <circle cx={466} cy={y0 + 48} r={16 * (1 + 0.1 * Math.sin(Math.PI * neq))} fill={tint(WARN, 18)} stroke={WARN} strokeWidth="2.4" />
            <Txt x={466} y={y0 + 56} s={22} w={900} fill={WARN}>≠</Txt>
          </g>
        )}
        {(c.left || []).map(([text, p, o], j) => (o || 0) > 0.001 && <Txt key={`l${j}`} x={60} y={y0 + 30 + 26 * j} s={j === 0 ? 20 : 19} w={j === 0 ? 800 : 700} anchor="start" o={o}>{typ(text, p)}</Txt>)}
        {(c.right || []).map(([text, p, o], j) => (o || 0) > 0.001 && <Txt key={`r${j}`} x={512} y={y0 + 30 + 26 * j} s={j === 0 ? 20 : 19} w={j === 0 ? 800 : 700} anchor="start" o={o}>{typ(text, p)}</Txt>)}
        {c.glyph && dflt(c.glyph.o, 0) > 0.001 && <g opacity={c.glyph.o} transform={`translate(870 ${y0 + 48}) scale(1.2)`}><Glyph kind={c.glyph.kind} c={PRI} /></g>}
        {(c.pics || []).map((pc, j) => <MiniCable key={`pc${j}`} {...pc} y={y0 + 48} />)}
        {c.note && (c.note[2] || 0) > 0.001 && <Txt x={480} y={y1 + 22} s={19} w={700} o={c.note[2]}>{typ(c.note[0], c.note[1])}</Txt>}
      </g>
    )
  })
}

// ====================================================================================================================
// final — Today on one board (StackBoard, then PairCard)
// ====================================================================================================================
function Final22({ A, P }) {
  const b = A.b
  const boardO = b < 3 ? 1 : b === 3 ? fo(A, 'lookalikes3', 0.4) : 0
  // cues in a beat's last 2 s pop in whole (round 1, motion #1), so the line is complete before the beat ends
  const LATE = ['gateway5', 'disagree1', 'native3', 'side4', 'deleted0']
  const tpx = (k, text, d = 0) => (LATE.includes(k) ? 1 : tp(A, k, text, d))
  const T = (k, text, d = 0) => [text, tpx(k, text, d), fi(A, k, 0.25, d)]
  const row = (gk, symK, sym, setK, set, extra) => ({ glyphO: fi(A, gk, 0.3), glyphS: pop(A, gk), sym, symP: tpx(symK, sym), symO: fi(A, symK, 0.25), set, setP: tpx(setK, set), setO: fi(A, setK, 0.25), ...extra })
  const r2set = P
    ? (A.on('created1') ? '→ not allowed on trunk, or not created' : '→ not allowed on trunk')
    : (A.on('created1') ? '→ not allowed on the trunk, or not created' : '→ not allowed on the trunk')
  const r2p = A.on('created1') ? growT(A, [['allowed1', P ? '→ not allowed on trunk' : '→ not allowed on the trunk'], ['created1', r2set]]).p : tp(A, 'allowed1', r2set)
  const rows = [
    row('stops0', 'stops0', 'Port dead after a VLAN tidy-up', 'deleted0', P ? '→ its VLAN was deleted' : '→ its VLAN was deleted from the database'),
    { ...row('reach1', 'reach1', P ? 'VLAN 20 fails across two switches' : 'VLAN 20 ↔ VLAN 20 fails across switches', 'allowed1', r2set), setP: r2p },
    row('mismatch1', 'mismatch1', '\'Native VLAN mismatch\' in the log', 'disagree1', P ? '→ trunk ends\' native VLANs differ' : '→ the trunk ends\' native VLANs differ'),
    row('scenarios2', 'phones2', P ? 'Phones OK, their PCs: no address' : 'Phones OK, PCs behind them: no address', 'access2', P ? '→ wrong access (data) VLAN' : '→ the wrong access (data) VLAN'),
    { ...row('scenarios2', 'choppy2', 'Choppy calls during downloads', 'qos2', '→ a voice VLAN + QoS'), glyphS: pop(A, 'scenarios2') },
    row('subnet2', 'subnet2', P ? 'L2 switch unreachable off-subnet' : 'Can\'t reach the L2 switch from other subnets', 'gateway2', '→ SVI address + ip default-gateway'),
    // round 1 (teacher M7): the brand-new SVI row, on the new cues
    (() => {
      const g = growT(A, [['newsvi2', P ? 'New SVI says' : 'A brand-new SVI says'], ['updown2', P ? 'New SVI says up/down' : 'A brand-new SVI says up/down']])
      const set = '→ no active port in its VLAN yet'
      return { glyphO: fi(A, 'newsvi2', 0.3), glyphS: pop(A, 'newsvi2'), sym: g.text, symP: g.i >= 0 ? g.p : 0, symO: fi(A, 'newsvi2', 0.25), set, setP: A.on('active2') ? 1 : 0, setO: fi(A, 'active2', 0.25) }
    })(),
  ]
  // the look-alike cards
  const cardsO = b < 3 ? 0 : b === 3 ? fi(A, 'lookalikes3', 0.4, 0.4) : 1
  const cards = P ? [
    { o: cardsO, lines: [T('access3', 'access port: one data VLAN, untagged'), T('voice3', '  + a phone\'s voice VLAN'), T('trunk3', '↔ trunk: many VLANs, tagged'), T('native3', '(except the native VLAN)')] },
    { o: cardsO, hi: pk(A, 'side4', 1.4), lines: [T('native4', 'native VLAN: untagged, on a trunk'), [...T('voice4', '≠ voice VLAN: tagged, on an access port'), A.on('opposites4') ? 1 : 0]], glyph: { kind: 'deskphone', o: fi(A, 'phone4', 0.3), x: 488, dy: 36 } },
    { o: cardsO, lines: [T('svi5', 'SVI: interface vlan 10, on a switch'), T('subinterface5', '↔ subinterface: G0/0.10, on a router'), T('gateway5', 'both: a VLAN\'s gateway')], glyph: { kind: 'router', o: fi(A, 'router5', 0.3), x: 486, dy: 64 } },
  ] : [
    // each half also gets the cable it describes (round 1, motion #8): access = one plain data chip (+ a tagged 50 for the
    // phone); trunk = tagged 10 / 20 / 30 + one plain native chip; card 2 lights the plain chip on a trunk and the tagged
    // 50 on an access cable, so the "≠" compares two pictures
    { o: cardsO, left: [T('access3', 'access port'), T('access3', 'one data VLAN · untagged', 0.4), T('voice3', '+ a phone\'s voice VLAN')], right: [T('trunk3', 'trunk'), T('trunk3', 'many VLANs · tagged', 0.3)], note: T('native3', '(except the native VLAN)'),
      pics: [{ x0: 340, x1: 462, o: fi(A, 'access3', 0.3), chips: [{ tag: null }, { tag: '50', o: fi(A, 'voice3', 0.3) }] }, { x0: 736, x1: 896, o: fi(A, 'trunk3', 0.3), chips: [{ tag: '10' }, { tag: '20' }, { tag: null, o: fi(A, 'native3', 0.3), hi: pk(A, 'native3', 1.2) }] }] },
    { o: cardsO, hi: pk(A, 'side4', 1.4), left: [T('native4', 'native VLAN'), T('native4', 'untagged · on a trunk', 0.3)], right: [T('voice4', 'voice VLAN'), T('voice4', 'tagged · access port', 0.3)], neq: fi(A, 'opposites4', 0.4), glyph: { kind: 'deskphone', o: fi(A, 'phone4', 0.3) },
      pics: [{ x0: 300, x1: 442, o: fi(A, 'native4', 0.3), chips: [{ tag: '10' }, { tag: '20' }, { tag: null, hi: 0.6 + 0.4 * pk(A, 'native4', 1.2) }] }, { x0: 740, x1: 836, o: fi(A, 'voice4', 0.3), chips: [{ tag: null }, { tag: '50', hi: 0.6 + 0.4 * pk(A, 'voice4', 1.2) }] }] },
    { o: cardsO, left: [T('svi5', 'SVI'), T('svi5', 'interface vlan 10 · switch', 0.3)], right: [T('subinterface5', 'subinterface'), T('subinterface5', 'G0/0.10 · router', 0.3)], glyph: { kind: 'router', o: fi(A, 'router5', 0.3) }, note: T('gateway5', 'both: a VLAN\'s gateway') },
  ]
  // phone: the ≠ line glows amber (the "≠" on card 2's second line)
  if (P && A.on('opposites4')) cards[1].lines[1][3] = 1
  return (
    <g>
      <StackBoard P={P} o={boardO} header={{ o: fi(A, 'board0', 0.2), p: tp(A, 'board0', 'Symptom → setting'), hi: pk(A, 'fixes0', 1.4) }} rows={rows} />
      <PairCard P={P} cards={cards} />
    </g>
  )
}

registerAnims({
  'native-vlan': NativeVlan,
  'vlan-hop': VlanHop,
  'svi-mgmt': SviMgmt,
  'svi-route': SviRoute,
  'svi-up': SviUp,
  'voice-vlan': VoiceVlan,
  'final-2-2': Final22,
})
