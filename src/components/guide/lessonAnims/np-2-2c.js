'use client'
// Chapter 2.2 Part 2 scenes, file c: open, loop, stp, bridge-id, election, slow-link.
// Source of truth: docs/video-plans/network-plus-2-2b.md (APPROVED v2.2), the scenes' tables and Phone lines, plus Part 1's shared sections
// (docs/video-plans/network-plus-2-2.md: Conventions, "Shared drawings — np-2-2.js", "Scenes → files"). Cue keys come from
// ch-2-2b-lesson.js. Shared drawings: np-2-2.js (SwitchPair), np-2-1c (Board21B), np-2-1 (CostCircle, BadgePill), np-2-1d (Tag).
// Drawings that live here:
// - StepsRail (+ stepsGeo, STEPS_TEXT; EXPORTED for np-2-2d's imaging): the four election steps in the top lane (a local
//   copy of np-2-1c RulesRail's chip code, four chips, the digit in a circle that becomes ✓ when done)
// - BridgeIdBar + PriorityLadder (bridge-id): the bridge ID to scale, its 16 priority bits and the 4096 ladder
// - ElectionTri (+ triGeo; EXPORTED): the chapter's SW1 / SW2 / SW3 triangle with IDs, costs, roles, traces and BPDUs
// - CityTree (stp): the city analogy
// - WallLoop (+ wallGeo; EXPORTED for np-2-2d's edge): one switch, two wall ports, one patch cable
// - MacCard, TtlCards (loop): small opaque cards
// - WB_DECK_22B (EXPORTED for np-2-2e's final): Dana's whiteboard deck for np-2-1c Board21B
// Scene components (registered at the bottom): ll-open, stp-loop, stp-answer, bridge-id, stp-election-tri, stp-slow.
// Motion that runs across beats (the storm's orbit) uses the recorded beat lengths (sceneT) so it never jumps at a beat
// boundary.
import { KIT, registerAnims, resolveCues, easeInOut, backOut } from '@/components/guide/LessonAnims'
import { Lt, Dev, partialPts, pointAlong } from '@/components/guide/lessonAnims/np-1-6'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { CostCircle, BadgePill } from '@/components/guide/lessonAnims/np-2-1'
import { Tag } from '@/components/guide/lessonAnims/np-2-1d'
import { Board21B } from '@/components/guide/lessonAnims/np-2-1c'
import { SwitchPair, pairGeo } from '@/components/guide/lessonAnims/np-2-2'
import AUDIO_2_2B from '@/data/guides/network-plus/lessons/ch-2-2b-audio'
import LESSON_2_2B from '@/data/guides/network-plus/lessons/ch-2-2b-lesson'

const { Txt, Chip, XBadge, tint, clamp, mix } = KIT

const WARN = 'var(--warning)', PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', OK = 'var(--success)'
const FAULT = 'var(--error)', FAULT_TEXT = 'var(--error-text)'
const dflt = (v, d = 1) => (v == null ? d : v)
const lin = x => x
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const boldW = (t, s = 19) => textW(t, s) * 1.12
const monoW = (t, s = 19) => String(t ?? '').length * s * 0.6
const dOf = pts => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
// a one-shot 0 → 1 → 0 bump; safe for since() = ±Infinity
const pulse = (s, dur = 0.9) => (Number.isFinite(s) && s >= 0 && s <= dur ? Math.sin((Math.PI * s) / dur) : 0)
// typing progress for a text (≈ 24 characters a second, at least 0.35 s; whole if the cue is a beat's last word)
const tp = (A, key, text, delay = 0, rate = 24) => A.p(key, Math.max(0.35, String(text || '').length / rate), delay, lin)
// on after `key`, off after `off` (both fades 0.35 s)
const between = (A, key, off, d = 0.35) => A.p(key, d) * (off ? 1 - A.p(off, d) : 1)
// a window of `dur` seconds after a cue (fades 0.3 in / out); 0 outside its beat
const hold = (A, key, dur = 1.8) => { const s = A.since(key); return Number.isFinite(s) && s >= 0 ? clamp(s / 0.3) * clamp((dur - s) / 0.3) : 0 }
// the latest fired [cue, text] of a list, with its typing progress
const seq = (A, list, rate = 24) => {
  let cur = null
  for (const it of list) if (A.on(it[0])) cur = it
  if (!cur) return { text: '', p: 0, k: null }
  return { text: cur[1], p: cur[2] === 'whole' ? A.p(cur[0], 0.3) : tp(A, cur[0], cur[1], 0, rate), k: cur[0] }
}
// seconds since the start of beat `from` of a scene (recorded beat lengths), for motion that runs across beats
// (the same resolveCues + recorded word times the player uses, so a cue's time here is the player's)
const beatD = (sid, b) => AUDIO_2_2B?.beats?.heart?.[`${sid}-${b}`]?.d ?? 0
const absAt = (sid, b, t) => { let s = t; for (let k = 0; k < b; k++) s += beatD(sid, k); return s }
const CUES = {}
const sceneCues = sid => {
  if (!CUES[sid]) {
    const sc = (LESSON_2_2B?.scenes || []).find(s => s.id === sid)
    CUES[sid] = sc ? resolveCues(sc, b => ({ words: AUDIO_2_2B?.beats?.heart?.[`${sid}-${b}`]?.w || [] })) : {}
  }
  return CUES[sid]
}
// seconds since a cue, counted across beats (A.since gives ±Infinity outside the cue's beat)
const sinceX = (A, sid, key) => {
  const s = A.since(key)
  if (Number.isFinite(s)) return s
  const c = sceneCues(sid)[key]
  if (!c || !beatD(sid, c.b)) return s
  return absAt(sid, A.b, A.t) - absAt(sid, c.b, c.t)
}
// a scene-wide clock (seconds since the scene's first beat), for orbits and LEDs that must not jump at a beat boundary
const sceneT = (A, sid) => absAt(sid, A.b, A.t)
// spanning tree blocks a PORT: the ✕ sits at BldgSW2's Fa0/24 end (the same fraction np-2-2d's imaging scene uses)
const BLOCK_AT = P => (P ? 0.865 : 0.917)
const GlyphAt = ({ kind, x, y, s = 1, o = 1, c = SEC }) => (o > 0.001 ? <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Glyph kind={kind} c={c} /></g> : null)
// a soft glow box (≥ 0.4 s soft fill + a small halo pop)
const glowBox = (x, y, w, h, k, rx = 10, c = WARN, pad = 5) => {
  if (!(k > 0.001)) return null
  const sc = 1 + 0.04 * clamp(k)
  const W = (w + 2 * pad) * sc, H = (h + 2 * pad) * sc
  return <rect x={x + w / 2 - W / 2} y={y + h / 2 - H / 2} width={W} height={H} rx={rx + 3} fill={c} opacity={0.3 * clamp(k)} />
}

// ✓ disc
function OkDot({ x, y, r = 9, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={clamp(o)} transform={`translate(${x} ${y}) scale(${r / 10})`} data-obj="ok">
      <circle r="10" fill={OK} stroke="var(--background)" strokeWidth="1.5" />
      <path d="M -4.5 0 L -1 3.8 L 5 -3.8" fill="none" stroke="var(--background)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
// a label with a background halo, typing, and a soft glow
function Label({ x, y, text, o = 1, p = 1, hi = 0, anchor = 'start', s = 19, w = 700, mono, fill = PRI }) {
  if (o <= 0.001 || text == null || text === '') return null
  const W = mono ? monoW(text, s) : boldW(text, s)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - W : x - W / 2
  return (
    <g opacity={o}>
      {glowBox(x0 - 4, y - s * 0.95, W + 8, s * 1.25, hi, 6)}
      <Lt x={x} y={y} s={s} w={w} anchor={anchor} mono={mono} fill={fill}>{typ(text, p)}</Lt>
    </g>
  )
}
// a polyline trace (A2): amber dashed band; solid = the winner (success); p draws it
function Trace({ pts, o = 1, p = 1, solid = 0, tone = 'warn', w = 4 }) {
  if (o <= 0.001 || p <= 0.001 || !pts) return null
  const sh = partialPts(pts, p)
  const c = solid > 0.5 ? OK : tone === 'ok' ? OK : WARN
  return (
    <g opacity={o} data-obj="trace">
      <path d={dOf(sh)} fill="none" stroke={c} strokeWidth={w + 8} strokeLinecap="round" strokeLinejoin="round" opacity={0.22} />
      <path d={dOf(sh)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={solid > 0.5 ? undefined : '10 8'} />
    </g>
  )
}
// an A1 role pill (19 / 800, 28 tall); x, y = its vertical centre
const pillW = text => textW(text, 19) + 16
function RolePill({ P, x, y, text, anchor = 'middle', o = 1, p = 1, hi = 0, tone = 'neutral', dash }) {
  if (o <= 0.001 || !text) return null
  const W = pillW(text, P), H = 28
  const x0 = anchor === 'end' ? x - W : anchor === 'middle' ? x - W / 2 : x
  const c = tone === 'warn' ? WARN : tone === 'soft' ? SEC : PRI
  return (
    <g opacity={o} data-obj="role pill">
      {glowBox(x0, y - H / 2, W, H, hi, H / 2)}
      <rect x={x0} y={y - H / 2} width={W} height={H} rx={H / 2} fill={tone === 'warn' ? tint(WARN, 18) : 'var(--surface)'} stroke={c} strokeWidth={tone === 'warn' ? 2.6 : 2} strokeDasharray={dash ? '6 5' : undefined} />
      <Txt x={x0 + W / 2} y={y + 7} s={19} w={800}>{typ(text, p)}</Txt>
    </g>
  )
}
// a top-lane chip: desktop start-anchored (40, 46), phone end-anchored (506, 46)
function TopTag({ P, text, o = 1, p = 1, hi = 0, tone = 'neutral', dash }) {
  return <Tag x={P ? 506 : 40} y={46} anchor={P ? 'end' : 'start'} text={text} o={o} p={p} hi={hi} tone={tone} dash={dash} s={P ? 19 : 20} w={800} />
}
// a "?" disc
function QDisc({ x, y, o = 1, glow = 0, r = 16 }) {
  if (o <= 0.001) return null
  const gk = clamp(glow)
  return (
    <g opacity={o} data-obj="question">
      {gk > 0.001 && <circle cx={x} cy={y} r={r + 6 + 4 * gk} fill={WARN} opacity={0.3 * gk} />}
      <circle cx={x} cy={y} r={r} fill="var(--surface)" stroke={PRI} strokeWidth="2.4" />
      <Txt x={x} y={y + 8} s={21} w={900}>?</Txt>
    </g>
  )
}

// ====================================================================================================================
// StepsRail — the four election steps (EXPORTED for np-2-2d)
// ====================================================================================================================
// StepsRail({ P, o, chips: [{ o, lit (0..1: dashed → solid, the text types), textP, done (0..1: the number circle shows
//   ✓), glow (0..1 halo pop) }] }). Desktop four chips 210 × 36 at x 40 / 262 / 484 / 706, y 28 (20 / 800, text from
// x + 44); phone 2 × 2, chips 238 × 32 at x 24 / 278, y 24 / 62 (19 / 800). Each chip's number sits in a circle from the
// first frame; nothing is ever appended after the text.
export const STEPS_TEXT = ['Root bridge', 'Root ports', 'Designated', 'Block the rest']
export function stepsGeo(P) {
  return P
    ? { boxes: [[24, 24], [278, 24], [24, 62], [278, 62]], w: 238, h: 32, s: 19 }
    : { boxes: [[40, 28], [262, 28], [484, 28], [706, 28]], w: 210, h: 36, s: 20 }
}
export function StepsRail({ P, chips = [], o = 1 }) {
  if (o <= 0.001) return null
  const G = stepsGeo(P)
  return (
    <g opacity={o} data-obj="steps rail">
      {G.boxes.map(([x, y], i) => {
        const c = chips[i] || {}
        const co = dflt(c.o)
        if (co <= 0.001) return null
        const lit = clamp(dflt(c.lit, 0)), done = clamp(dflt(c.done, 0)), gk = clamp(dflt(c.glow, 0))
        const cy = y + G.h / 2, r = G.h / 2 - 5, cx = x + G.h / 2 + 2
        const solid = Math.max(lit, done)
        return (
          <g key={i} opacity={co}>
            {gk > 0.001 && <rect x={x - 4 - 4 * gk} y={y - 4 - 4 * gk} width={G.w + 8 + 8 * gk} height={G.h + 8 + 8 * gk} rx={(G.h + 16) / 2} fill={WARN} opacity={0.32 * gk} />}
            <rect x={x} y={y} width={G.w} height={G.h} rx={G.h / 2} fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" opacity={1 - solid} />
            <rect x={x} y={y} width={G.w} height={G.h} rx={G.h / 2} fill="var(--surface)" stroke={lit > 0.5 && done < 0.5 ? PRI : SEC} strokeWidth={lit > 0.5 && done < 0.5 ? 2.4 : 2} opacity={solid} />
            <circle cx={cx} cy={cy} r={r} fill={lit > 0.5 || done > 0.5 ? PRI : 'none'} stroke={lit > 0.5 || done > 0.5 ? PRI : SEC} strokeWidth="2" />
            {done < 0.999 && <Txt x={cx} y={cy + G.s * 0.36} s={G.s} w={800} o={1 - done} fill={lit > 0.5 ? 'var(--background)' : PRI}>{String(i + 1)}</Txt>}
            {done > 0.001 && <Txt x={cx} y={cy + G.s * 0.36} s={G.s} w={900} o={done} fill="var(--background)">✓</Txt>}
            {solid > 0.001 && <Txt x={x + G.h + 8} y={cy + G.s * 0.36} s={G.s} w={800} anchor="start" o={solid}>{typ(STEPS_TEXT[i], done > 0.5 ? 1 : dflt(c.textP, lit))}</Txt>}
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// BridgeIdBar + PriorityLadder (bridge-id)
// ====================================================================================================================
// bidGeo(P): every place the plan gives (desktop bar y 120–176, priority block x 60–270, MAC block x 270–900; phone
// blocks stacked y 120–166 / 200–246; 4 + 12 cells; brackets; the ladder; the sum; the chips).
function bidGeo(P) {
  if (P) {
    const top = [0, 1, 2, 3].map(i => [46 + i * 112, 296, 112, 40])
    const vlan = Array.from({ length: 12 }, (_, i) => [42 + i * 38, 376, 38, 40])
    const ax0 = 40, ax1 = 500
    return {
      pri: [24, 120, 492, 46], mac: [24, 200, 492, 46], priLabel: [24, 112], macLabel: [24, 192], priVal: [270, 151], macVal: [270, 231],
      lock: [500, 222], top, vlan, place: 286, youSet: [270, 360], vlanLabel: [270, 440], eq30: [498, 462, 'end'],
      guides: [[[26, 166], [46, 296]], [[514, 166], [494, 296]]], ax0, ax1, axY: 500, tickLabY: 528, markY: 484,
      sum: [270, 566], chips: [[140, 600], [400, 600]], labTag: [270, 640], eq: [270, 600], oldTag: [270, 566], oldTag2: [270, 640],
      trees: [[120, 274], [270, 274], [420, 274]], treeCap: [270, 300], tieTag: null, cb: [270, 600],
    }
  }
  const top = [0, 1, 2, 3].map(i => [60 + i * 74, 250, 72, 50])
  const vlan = Array.from({ length: 12 }, (_, i) => [380 + i * 43, 250, 41, 50])
  return {
    pri: [60, 120, 210, 56], mac: [270, 120, 630, 56], priLabel: [60, 108], macLabel: [280, 108], priVal: [165, 156], macVal: [585, 156],
    lock: [880, 148], top, vlan, place: 240, youSet: [208, 336], vlanLabel: [638, 336], eq30: [638, 360, 'middle'],
    guides: [[[60, 176], [60, 250]], [[270, 176], [896, 250]]], ax0: 80, ax1: 880, axY: 410, tickLabY: 440, markY: 392,
    sum: [480, 470], chips: [[392, 500], [600, 500]], labTag: [792, 500], eq: [494, 500], oldTag: [480, 470], oldTag2: null,
    trees: [[400, 214], [560, 214], [720, 214]], treeCap: [560, 244], tieTag: [900, 196], cb: [480, 470],
  }
}
const tickX = (G, i) => G.ax0 + ((G.ax1 - G.ax0) * i) / 15
// a bit cell: outline, typed bit, glow
function BitCell({ x, y, w, h, bit, o = 1, glow = 0, P }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      {glowBox(x, y, w, h, glow, 4, WARN, 2)}
      <rect x={x + 1} y={y} width={w - 2} height={h} rx="4" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {bit != null && bit !== '' && <Txt x={x + w / 2} y={y + h / 2 + 7} s={P ? 20 : 20} w={800} mono>{bit}</Txt>}
    </g>
  )
}
// a bracket under [xa, xb] at y (ticks point up)
function UBracket({ xa, xb, y, o = 1, glow = 0 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o}>
      {glowBox(xa, y - 10, xb - xa, 14, glow, 4)}
      <path d={`M ${xa} ${y - 8} L ${xa} ${y} L ${xb} ${y} L ${xb} ${y - 8}`} fill="none" stroke={PRI} strokeWidth="2.2" strokeLinejoin="round" />
    </g>
  )
}
// BridgeIdBar({ P, o, barO (0..1: the outline), solid (0..1: the bar fills), split (0..1: the blocks separate; phone: the
//   MAC block drops to its own row), priO, macO, priHi, macHi, priLabel { text, p, o }, macLabel { text, p, o }, priVal
//   { text, p, o, warn }, macVal { text, p, o }, lock (0..1), guides (0..1), cells { o, top: [bit|null ×4], vlan: [bit|null
//   ×12], topHi, vlanHi, topO, vlanO }, places { o: [×4], hi }, half (0..1: the "÷ 2" arrow), brackets { you: { o, hi,
//   label, labelO }, vlan: { o, hi, label, labelP, labelO, labelHi } } })
// macDim (0..1, phones): the MAC block, its label and value step back to 40% while the priority bits are drawn
function BridgeIdBar({ P, o = 1, barO = 1, solid = 0, split = 0, priO = 0, macO = 0, priHi = 0, macHi = 0, priLabel, macLabel, priVal, macVal, lock = 0, guides = 0, cells = {}, places = {}, half = 0, brackets = {}, macDim = 0 }) {
  if (o <= 0.001) return null
  const G = bidGeo(P)
  const [px, py, pw, ph] = G.pri
  const [mx, my0, mw, mh] = G.mac
  // phone: the MAC block slides down from the priority block's row
  const my = P ? mix(py, my0, split) : my0
  const gap = P ? 0 : 8 * Math.sin(Math.PI * clamp(split))
  const box = (x, y, w, h, k, hiK, text) => (
    <g>
      {glowBox(x, y, w, h, hiK, 8)}
      <rect x={x} y={y} width={w} height={h} rx="8" fill={k > 0.001 ? tint('var(--accent-blue)', 10 + 12 * k) : 'none'} stroke={PRI} strokeWidth="2.4" strokeDasharray={solid > 0.5 ? undefined : '8 6'} opacity={Math.max(barO * (1 - solid) * 0.6, solid)} />
      {text}
    </g>
  )
  const cl = cells || {}
  return (
    <g opacity={o} data-obj="bridge id">
      {/* the zoom guides (desktop: under the blocks; phones: over the dimmed MAC block, from the priority block's corners) */}
      {!P && guides > 0.001 && G.guides.map((g, i) => <path key={i} d={dOf(partialPts(g, guides))} fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />)}
      {P
        ? (
          <>
            {box(px, py, pw, ph, priO, priHi)}
            {split > 0.001 && <g opacity={1 - 0.6 * clamp(macDim)}>{box(mx, my, mw, mh, macO, macHi)}</g>}
            {guides > 0.001 && G.guides.map((g, i) => <path key={i} d={dOf(partialPts(g, guides))} fill="none" stroke={PRI} strokeWidth="2" strokeDasharray="6 5" />)}
          </>
        )
        : (
          <>
            {box(px - gap, py, pw, ph, priO, priHi)}
            {box(mx + gap, my, mw, mh, macO, macHi)}
          </>
        )}
      {priLabel && <Label x={G.priLabel[0]} y={G.priLabel[1]} text={priLabel.text} o={dflt(priLabel.o)} p={dflt(priLabel.p)} hi={priLabel.hi || 0} s={P ? 19 : 20} w={800} />}
      {macLabel && <Label x={G.macLabel[0]} y={G.macLabel[1]} text={macLabel.text} o={dflt(macLabel.o) * (P ? clamp(split * 2 - 1) * (1 - 0.6 * clamp(macDim)) : 1)} p={dflt(macLabel.p)} hi={macLabel.hi || 0} s={P ? 19 : 20} w={800} />}
      {priVal && dflt(priVal.o) > 0.001 && <Txt x={G.priVal[0]} y={G.priVal[1] + (P ? 0 : 0)} s={22} w={800} mono o={dflt(priVal.o)} fill={priVal.warn ? WARN : PRI}>{typ(priVal.text, dflt(priVal.p))}</Txt>}
      {macVal && dflt(macVal.o) > 0.001 && <Txt x={G.macVal[0]} y={G.macVal[1]} s={P ? 20 : 22} w={700} mono o={dflt(macVal.o) * (P ? clamp(split * 2 - 1) * (1 - 0.6 * clamp(macDim)) : 1)}>{typ(macVal.text, dflt(macVal.p))}</Txt>}
      {lock > 0.001 && <GlyphAt kind="lock" x={G.lock[0]} y={G.lock[1]} s={P ? 0.55 : 0.6} o={lock * (P ? 1 - 0.6 * clamp(macDim) : 1)} c={SEC} />}
      {/* the 4 + 12 cells */}
      {G.top.map(([x, y, w, h], i) => <BitCell key={`t${i}`} P={P} x={x} y={y} w={w} h={h} bit={cl.top?.[i]} o={dflt(cl.topO, dflt(cl.o, 0))} glow={cl.topHi || 0} />)}
      {G.vlan.map(([x, y, w, h], i) => <BitCell key={`v${i}`} P={P} x={x} y={y} w={w} h={h} bit={cl.vlan?.[i]} o={dflt(cl.vlanO, dflt(cl.o, 0))} glow={cl.vlanHi || 0} />)}
      {/* place values over the four cells */}
      {['32768', '16384', '8192', '4096'].map((v, i) => {
        const po = places.o?.[i] || 0
        if (po <= 0.001) return null
        const [x, , w] = G.top[i]
        return <Lt key={v} x={x + w / 2} y={G.place} s={19} w={700} mono o={po}>{v}</Lt>
      })}
      {half > 0.001 && (() => {
        const [x1, y1, w1] = G.top[0], [x2] = G.top[1]
        const ax = x1 + w1 - 6, bx = x2 + 22, ay = y1 + (P ? -26 : -30)
        return (
          <g opacity={half}>
            <path d={`M ${ax} ${ay + 6} Q ${(ax + bx) / 2} ${ay - 12} ${bx} ${ay + 6}`} fill="none" stroke={WARN} strokeWidth="2.2" />
            <path d={`M ${bx} ${ay + 6} l -9 -2 l 5 -7 z`} fill={WARN} />
            {!P && <Txt x={(ax + bx) / 2} y={ay - 16} s={19} w={800} fill={WARN}>÷ 2</Txt>}
          </g>
        )
      })()}
      {/* brackets */}
      {brackets.you && (() => {
        const b = brackets.you
        const xa = G.top[0][0], xb = G.top[3][0] + G.top[3][2]
        const by = G.top[0][1] + G.top[0][3] + (P ? 6 : 12)
        return (
          <g>
            <UBracket xa={xa} xb={xb} y={by} o={dflt(b.o)} glow={b.hi || 0} />
            <Label x={G.youSet[0]} y={G.youSet[1]} anchor="middle" text={b.label ?? 'you set'} o={dflt(b.o) * dflt(b.labelO)} hi={b.labelHi || 0} />
          </g>
        )
      })()}
      {brackets.vlan && (() => {
        const b = brackets.vlan
        const xa = G.vlan[0][0], xb = G.vlan[11][0] + G.vlan[11][2]
        const by = G.vlan[0][1] + G.vlan[0][3] + (P ? 6 : 12)
        return (
          <g>
            <UBracket xa={xa} xb={xb} y={by} o={dflt(b.o)} glow={b.hi || 0} />
            <Label x={G.vlanLabel[0]} y={G.vlanLabel[1]} anchor="middle" text={b.label} o={dflt(b.o) * dflt(b.labelO)} p={dflt(b.labelP)} hi={b.labelHi || 0} />
          </g>
        )
      })()}
    </g>
  )
}
// PriorityLadder({ P, o, p (the axis + ticks draw), ticks: [glow ×16], labelO, labelHi { i: k }, plus { o, hi } (the
//   "+4096" bracket), markers [{ i, text, o }] }) — 16 values 0 … 61440 in steps of 4096; labels under 0, 4096, 32768
//   and the axis end.
function PriorityLadder({ P, o = 1, p = 1, ticks = [], labelO = 1, labelHi = {}, plus, markers = [] }) {
  if (o <= 0.001) return null
  const G = bidGeo(P)
  const y = G.axY
  const x1 = mix(G.ax0, G.ax1, p)
  const labs = P
    ? [[1, '4096', tickX(G, 1) - 19, 'start'], [8, '32768', tickX(G, 8), 'middle'], [15, '61440', G.ax1, 'end']]
    : [[0, '0', G.ax0, 'middle'], [1, '4096', tickX(G, 1), 'middle'], [8, '32768', tickX(G, 8), 'middle'], [15, '61440', G.ax1, 'end']]
  return (
    <g opacity={o} data-obj="priority ladder">
      <line x1={G.ax0} y1={y} x2={x1} y2={y} stroke={PRI} strokeWidth="2.4" strokeLinecap="round" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = tickX(G, i)
        if (x > x1 + 0.5) return null
        const k = clamp(ticks[i] || 0)
        return (
          <g key={i}>
            {k > 0.001 && <circle cx={x} cy={y} r={8 + 3 * k} fill={WARN} opacity={0.35 * k} />}
            <line x1={x} y1={y - 8} x2={x} y2={y + 8} stroke={PRI} strokeWidth="2.2" />
          </g>
        )
      })}
      {labelO > 0.001 && labs.map(([i, text, x, an]) => {
        const k = clamp(labelHi[i] || 0)
        return <Label key={i} x={x} y={G.tickLabY} anchor={an} text={text} mono o={labelO * clamp(p * 1.4 - (i / 15) * 0.4)} hi={k} w={k > 0.5 ? 800 : 700} />
      })}
      {plus && dflt(plus.o) > 0.001 && (() => {
        const xa = tickX(G, 0), xb = tickX(G, 1)
        return (
          <g opacity={dflt(plus.o)}>
            {glowBox(xa - 4, y - 34, xb - xa + 8, 20, plus.hi || 0, 4)}
            <path d={`M ${xa} ${y - 12} L ${xa} ${y - 18} L ${xb} ${y - 18} L ${xb} ${y - 12}`} fill="none" stroke={WARN} strokeWidth="2.2" />
            <Txt x={(xa + xb) / 2 + (P ? 10 : 0)} y={y - 24} s={19} w={800} fill={WARN} mono>+4096</Txt>
          </g>
        )
      })()}
      {markers.map((m, n) => dflt(m.o) > 0.001 && (
        <g key={n} opacity={dflt(m.o)}>
          <path d={`M ${tickX(G, m.i)} ${y - 10} l -6 -8 l 12 0 z`} fill={PRI} />
          <Label x={tickX(G, m.i)} y={y - 24} anchor="middle" text={m.text} />
        </g>
      ))}
    </g>
  )
}

// ====================================================================================================================
// ElectionTri — the chapter's triangle (EXPORTED for np-2-2d)
// ====================================================================================================================
// triGeo(P) → { nodes: { SW1 | SW2 | SW3: { x, y, s, half } }, names, ids (desktop one line; phone SW1 one line, SW2 / SW3
//   two lines), line3 (phone SW1's third line), links: { s12 | s13 | s23: [a, b] (edge to edge) }, cost: { s12 | s13 |
//   s23: [x, y] }, speed: { … [x, y, anchor] }, pills: { 'SW1.s12' …: [x, y, anchor] }, subs: { 'SW3.s23' | 'SW3.s13':
//   [x, y, anchor] }, claims, root [x, y, anchor], cost0 [x, y], sumL / sumR { x, y: [y1, y2] }, table, block: { s23 |
//   s13: fraction from the first switch }, ... } — every coordinate the plan gives (v2.2), with the small phone moves noted.
export const TRI_MAC = { SW1: '…11.1111', SW2: '…22.2222', SW3: '…33.3333' }
const TRI_LINK_ENDS = { s12: ['SW1', 'SW2'], s13: ['SW1', 'SW3'], s23: ['SW2', 'SW3'] }
export function triGeo(P) {
  const N = (x, y, s) => ({ x, y, s, half: [54 * s, 20 * s] })
  const G = P
    ? {
      nodes: { SW1: N(270, 180, 0.75), SW2: N(100, 420, 0.75), SW3: N(440, 420, 0.75) },
      names: { SW1: [318, 176, 'start'], SW2: [100, 452, 'middle'], SW3: [440, 452, 'middle'] },
      ids: { SW1: [318, 200, 'start'], SW2: [100, 476, 'middle'], SW3: [440, 476, 'middle'] }, id2: { SW2: [100, 500], SW3: [440, 500] },
      line3: [318, 224],
      // (the s23 circle sits 6 lower than the plan's 446 so a 19-unit "designated" pill clears it)
      cost: { s12: [166, 290], s13: [374, 290], s23: [270, 452] },
      // (the s23 pills hug the switches: "designated" at 19 / 800 is wider than the plan's 104-unit cap)
      pills: { 'SW2.s12': [151, 348, 'middle'], 'SW3.s13': [389, 348, 'middle'], 'SW2.s23': [143, 420, 'start'], 'SW3.s23': [397, 420, 'end'] },
      subs: {}, claims: { SW1: [318, 228, 'start'], SW2: [100, 500, 'middle'], SW3: [440, 500, 'middle'] }, root: [270, 140, 'middle'],
      sum: { x: 24, y: [552, 576], y3: [608, 632] }, band: 600, qSW3: [440, 380], hairpin: [270, 600], eq3: [[270, 600]], eq6: [270, 386], four6: [[202, 386], [338, 386]],
      higher: [440, 562], arrows: true,
    }
    : {
      nodes: { SW1: N(480, 150, 0.9), SW2: N(290, 390, 0.9), SW3: N(670, 390, 0.9) },
      names: { SW1: [546, 144, 'start'], SW2: [290, 432, 'middle'], SW3: [670, 432, 'middle'] },
      ids: { SW1: [546, 168, 'start'], SW2: [290, 456, 'middle'], SW3: [670, 456, 'middle'] },
      cost: { s12: [362, 258], s13: [598, 258], s23: [480, 428] },
      speed: { s12: [346, 250, 'end'], s13: [614, 250, 'start'], s23: [480, 432, 'middle'] },
      pills: { 'SW1.s12': [476, 222, 'end'], 'SW1.s13': [484, 222, 'start'], 'SW2.s12': [347, 318, 'middle'], 'SW3.s13': [613, 318, 'middle'], 'SW2.s23': [404, 390, 'middle'], 'SW3.s23': [556, 390, 'middle'] },
      subs: { 'SW3.s23': [556, 420, 'middle'], 'SW3.s13': [671, 324, 'start'] },
      claims: { SW1: [546, 196, 'start'], SW2: [290, 484, 'middle'], SW3: [670, 484, 'middle'] }, root: [420, 132, 'end'], cost0: [546, 192],
      sumL: { x: 40, y: [290, 320] }, sumR: { x: 700, y: [290, 320] }, table: [40, 76, 300, 236], qSW3: [732, 372], hairpin: [480, 500],
      eq3: [[420, 300], [480, 456]], eq6: [480, 356], four6: [[380, 356], [580, 356]], higher: [670, 482], arrows: true,
    }
  const edge = (n, to) => {
    const dx = to.x - n.x, dy = to.y - n.y
    const k = Math.min(n.half[0] / Math.max(1e-6, Math.abs(dx)), n.half[1] / Math.max(1e-6, Math.abs(dy)))
    const L = Math.hypot(dx, dy)
    return [n.x + dx * k + (dx / L) * 3, n.y + dy * k + (dy / L) * 3]
  }
  G.links = {}
  G.centre = {}
  Object.entries(TRI_LINK_ENDS).forEach(([k, [a, b]]) => {
    const A = G.nodes[a], B = G.nodes[b]
    G.links[k] = [edge(A, B), edge(B, A)]
    G.centre[k] = [[A.x, A.y], [B.x, B.y]]
  })
  // the blocked port's ✕ (fraction along the centre line from the link's first switch): s23 at its middle, s13 between
  // the cost circle and SW3's pill
  G.blockAt = { s23: P ? 0.55 : 0.5, s13: 0.85 }
  return G
}
// a trace through switches, trimmed at both ends
export function triPath(G, path) {
  const pts = path.map(id => [G.nodes[id].x, G.nodes[id].y])
  const trim = (a, b, d) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + ((b[0] - a[0]) * d) / L, a[1] + ((b[1] - a[1]) * d) / L] }
  const d = G.nodes.SW1.half[0] * 0.55
  pts[0] = trim(pts[0], pts[1], d)
  pts[pts.length - 1] = trim(pts[pts.length - 1], pts[pts.length - 2], d)
  return pts
}
export function triOffset(G, pts, d) {
  const c = ['SW1', 'SW2', 'SW3'].reduce((a, id) => [a[0] + G.nodes[id].x / 3, a[1] + G.nodes[id].y / 3], [0, 0])
  const seg = (p0, p1) => {
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1
    let nx = -dy / L, ny = dx / L
    const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2
    if ((mx - c[0]) * nx + (my - c[1]) * ny < 0) { nx = -nx; ny = -ny }
    return [[p0[0] + nx * d, p0[1] + ny * d], [p1[0] + nx * d, p1[1] + ny * d]]
  }
  const out = []
  for (let i = 1; i < pts.length; i++) { const [a, b] = seg(pts[i - 1], pts[i]); out.push(a, b) }
  return out
}
// ElectionTri({ P, t, reduced, o, sw: { SW1 | SW2 | SW3: { o, hi, nameO, priO, priP, priHi, macO, macP, macHi, ring
//   (0..1: a ring round the MAC part), ringOk (0..1: ✓ after it), claim { text, o, p }, higher (0..1) } }, links: { s12 |
//   s13 | s23: { o, hi, pulse (0..1 travelling toward SW1), blocked (0..1: the far half dashed + neutral ✕), cost
//   { text, o, warn, pulse }, speed { text, o }, arrow (0..1: a small arrow toward the root-ward end) } }, roles: { 'SW1.s12' …:
//   { text, o, p, tone, hi, sub, subO, dash } }, line3 { text, o, hi } (phone SW1), traces [{ path, o, p, solid }], bpdus
//   [{ link, from, u (0..1 along), o, parts: [text, text] }], root { o, hi }, children })
export function ElectionTri({ P, t = 0, reduced, o = 1, sw = {}, links = {}, roles = {}, line3, traces = [], bpdus = [], root, children }) {
  if (o <= 0.001) return null
  const G = triGeo(P)
  const linkEl = k => {
    const v = links[k] || {}
    const lo = dflt(v.o)
    if (lo <= 0.001) return null
    const [a, b] = G.links[k]
    const bl = clamp(v.blocked || 0)
    const f = G.blockAt[k] ?? 0.5
    const [ca, cb] = G.centre[k]
    const xq = [mix(ca[0], cb[0], f), mix(ca[1], cb[1], f)]
    const hiK = clamp(v.hi || 0)
    const pk = clamp(v.pulse || 0)
    return (
      <g key={k} opacity={lo} data-obj={`link ${k}`}>
        {hiK > 0.001 && <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={WARN} strokeWidth="13" strokeLinecap="round" opacity={0.35 * hiK} />}
        {bl > 0.5
          ? (
            <g>
              <line x1={a[0]} y1={a[1]} x2={xq[0]} y2={xq[1]} stroke={SEC} strokeWidth="3" strokeLinecap="round" />
              <line x1={xq[0]} y1={xq[1]} x2={b[0]} y2={b[1]} stroke={SEC} strokeWidth="3" strokeLinecap="round" strokeDasharray="9 7" />
            </g>
          )
          : <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={SEC} strokeWidth="3" strokeLinecap="round" />}
        {pk > 0.001 && pk < 0.999 && (() => {
          // a bright stretch travelling from the link's far end toward SW1 (both links of SW1 start at SW1: reversed)
          const towardA = k !== 's23'
          const u1 = towardA ? 1 - pk : pk
          const q1 = [mix(a[0], b[0], u1), mix(a[1], b[1], u1)], q0 = [mix(a[0], b[0], clamp(u1 + (towardA ? 0.2 : -0.2))), mix(a[1], b[1], clamp(u1 + (towardA ? 0.2 : -0.2)))]
          return <line x1={q0[0]} y1={q0[1]} x2={q1[0]} y2={q1[1]} stroke={PRI} strokeWidth="6" strokeLinecap="round" opacity={Math.sin(Math.PI * pk)} />
        })()}
        {(v.arrow || 0) > 0.001 && (() => {
          // the root-ward end: SW1's end on s12 / s13, SW2's end on s23 (SW2 is closer by bridge ID)
          const [ra, rb] = k === 's23' ? [b, a] : [b, a]
          const m = [mix(ra[0], rb[0], 0.5), mix(ra[1], rb[1], 0.5)]
          const ang = Math.atan2(rb[1] - ra[1], rb[0] - ra[0])
          const nx = -Math.sin(ang), ny = Math.cos(ang)
          const off = k === 's23' ? -16 : (k === 's12' ? 16 : -16)
          const c = [m[0] + nx * off, m[1] + ny * off]
          const L = 34
          const s0 = [c[0] - Math.cos(ang) * L / 2, c[1] - Math.sin(ang) * L / 2], s1 = [c[0] + Math.cos(ang) * L / 2, c[1] + Math.sin(ang) * L / 2]
          const ap = clamp(v.arrowPulse || 0)
          return (
            <g opacity={v.arrow}>
              <line x1={s0[0]} y1={s0[1]} x2={s1[0]} y2={s1[1]} stroke={PRI} strokeWidth={2.4 + 1.6 * ap} strokeLinecap="round" />
              <path d={`M ${s1[0] + Math.cos(ang) * 4} ${s1[1] + Math.sin(ang) * 4} L ${s1[0] - Math.cos(ang) * 8 + nx * 6} ${s1[1] - Math.sin(ang) * 8 + ny * 6} L ${s1[0] - Math.cos(ang) * 8 - nx * 6} ${s1[1] - Math.sin(ang) * 8 - ny * 6} Z`} fill={PRI} />
            </g>
          )
        })()}
        {bl > 0.001 && <XBadge x={xq[0]} y={xq[1]} s={P ? 0.55 : 0.65} o={bl} tone="neutral" />}
      </g>
    )
  }
  const costEl = k => {
    const c = links[k]?.cost
    if (!c || dflt(c.o) <= 0.001) return null
    return <CostCircle key={`c${k}`} x={G.cost[k][0]} y={G.cost[k][1]} text={c.text} o={dflt(c.o) * dflt(links[k]?.o)} warn={c.warn || 0} pulse={c.pulse || 0} />
  }
  const speedEl = k => {
    const s = links[k]?.speed
    if (P || !s || dflt(s.o) <= 0.001 || !G.speed) return null
    const q = G.speed[k]
    return <Label key={`s${k}`} x={q[0]} y={q[1]} anchor={q[2]} text={s.text} o={dflt(s.o)} fill={s.warn ? WARN : PRI} />
  }
  const swEl = id => {
    const n = G.nodes[id], v = sw[id] || {}
    const so = dflt(v.o)
    if (so <= 0.001) return null
    return <Dev key={id} type="switch" x={n.x} y={n.y} s={n.s} t={t} reduced={reduced} o={so} hi={v.hi || 0} />
  }
  // names + IDs: the priority part types, then the MAC part; mono, so each part's x is exact
  const idEls = id => {
    const v = sw[id] || {}
    const so = dflt(v.o)
    if (so <= 0.001) return null
    const nm = G.names[id]
    const pri = '32769', mac = TRI_MAC[id]
    const cw = 19 * 0.6
    const twoLine = P && id !== 'SW1'
    const full = twoLine ? pri : `${pri} · ${mac}`
    const [ix, iy, ian] = G.ids[id]
    const x0 = ian === 'start' ? ix : ix - (full.length * cw) / 2
    const macX0 = twoLine ? G.id2[id][0] - (mac.length * cw) / 2 : x0 + 8 * cw
    const macY = twoLine ? G.id2[id][1] : iy
    const priO = dflt(v.priO, 0), macO = dflt(v.macO, 0)
    const claim = v.claim
    const claimO = claim ? dflt(claim.o, 0) : 0
    const hideMac = twoLine ? claimO : 0
    const ring = clamp(v.ring || 0), ringOk = clamp(v.ringOk || 0)
    return (
      <g key={`id${id}`} opacity={so}>
        <Label x={nm[0]} y={nm[1]} anchor={nm[2]} text={id} o={dflt(v.nameO, 0)} s={20} w={800} hi={v.nameHi || 0} />
        {priO > 0.001 && (
          <g opacity={priO}>
            {glowBox(x0 - 3, iy - 17, 5 * cw + 6, 22, v.priHi || 0, 4)}
            <Lt x={x0} y={iy} s={19} w={700} anchor="start" mono>{typ(pri, dflt(v.priP))}</Lt>
          </g>
        )}
        {!twoLine && macO > 0.001 && <Lt x={x0 + 6.5 * cw} y={iy} s={19} w={700} anchor="middle" mono o={macO}>·</Lt>}
        {macO * (1 - hideMac) > 0.001 && (
          <g opacity={macO * (1 - hideMac)}>
            {glowBox(macX0 - 3, macY - 17, mac.length * cw + 6, 22, v.macHi || 0, 4)}
            <Lt x={macX0} y={macY} s={19} w={700} anchor="start" mono>{typ(mac, dflt(v.macP))}</Lt>
            {ring > 0.001 && <rect x={macX0 - 6} y={macY - 20} width={mac.length * cw + 12} height={27} rx="13" fill="none" stroke={ringOk > 0.5 ? OK : PRI} strokeWidth="2.4" opacity={ring} />}
            {ringOk > 0.001 && <OkDot x={macX0 + mac.length * cw + 18} y={macY - 7} r={9} o={ringOk} />}
            {!P && (v.lowest || 0) > 0.001 && <Txt x={macX0 + mac.length * cw + (ringOk > 0.5 ? 34 : 14)} y={macY} s={19} w={800} anchor="start" o={v.lowest}>lowest</Txt>}
          </g>
        )}
        {claim && claimO > 0.001 && (() => {
          const q = G.claims[id]
          return <Tag x={q[0]} y={q[1] - 6} anchor={q[2]} text={claim.text} p={dflt(claim.p)} o={claimO} tone="neutral" hi={claim.hi || 0} />
        })()}
        {(v.higher || 0) > 0.001 && <Tag x={G.higher[0]} y={G.higher[1] - 6} anchor="middle" text="higher" tone="soft" o={v.higher} />}
      </g>
    )
  }
  const rb = root
  return (
    <g opacity={o} data-obj="election triangle">
      {traces.map((tr, i) => <Trace key={`tr${i}`} pts={tr.pts || triPath(G, tr.path)} o={dflt(tr.o)} p={dflt(tr.p)} solid={tr.solid || 0} tone={tr.tone} />)}
      {['s12', 's13', 's23'].map(linkEl)}
      {['s12', 's13', 's23'].map(costEl)}
      {['s12', 's13', 's23'].map(speedEl)}
      {['SW1', 'SW2', 'SW3'].map(swEl)}
      {['SW1', 'SW2', 'SW3'].map(idEls)}
      {line3 && P && dflt(line3.o) > 0.001 && <Label x={G.line3[0]} y={G.line3[1]} text={line3.text} o={dflt(line3.o)} p={dflt(line3.p)} hi={line3.hi || 0} />}
      {Object.entries(roles).map(([k, v]) => {
        const q = G.pills[k]
        if (!q || !v || dflt(v.o) <= 0.001) return null
        const sub = G.subs?.[k]
        return (
          <g key={`r${k}`}>
            <RolePill P={P} x={q[0]} y={q[1]} anchor={q[2]} text={v.text} o={dflt(v.o)} p={dflt(v.p)} hi={v.hi || 0} tone={v.tone || 'neutral'} dash={v.dash} />
            {!P && sub && v.sub && dflt(v.subO) > 0.001 && <Label x={sub[0]} y={sub[1]} anchor={sub[2]} text={v.sub} o={dflt(v.o) * dflt(v.subO)} fill={SEC} />}
          </g>
        )
      })}
      {rb && dflt(rb.o) > 0.001 && (() => {
        const w = Math.round(boldW('ROOT', 19)) + 22
        const x = G.root[2] === 'end' ? G.root[0] - w : G.root[2] === 'middle' ? G.root[0] - w / 2 : G.root[0]
        const k = clamp(rb.hi || 0)
        return (
          <g opacity={dflt(rb.o)} data-obj="root badge">
            {k > 0.001 && <rect x={x - 5 - 3 * k} y={G.root[1] - 20 - 3 * k} width={w + 10 + 6 * k} height={38 + 6 * k} rx="19" fill={WARN} opacity={0.32 * k} />}
            <BadgePill x={x} y={G.root[1]} text="ROOT" />
          </g>
        )
      })()}
      {bpdus.map((bp, i) => {
        const bo = dflt(bp.o)
        if (bo <= 0.001) return null
        const [ca, cb] = G.centre[bp.link]
        const fromA = TRI_LINK_ENDS[bp.link][0] === bp.from
        const [a, b] = fromA ? [ca, cb] : [cb, ca]
        const q = [mix(a[0], b[0], clamp(bp.u)), mix(a[1], b[1], clamp(bp.u)) + (bp.lane || 0)]
        if (P) return <circle key={`bp${i}`} cx={q[0]} cy={q[1]} r="9" fill={PRI} stroke="var(--background)" strokeWidth="2" opacity={bo} />
        const parts = (bp.parts || ['']).filter((txt, j) => j === 0 || txt).map((txt, j) => ({ t: txt, w: Math.max(j === 0 ? 96 : 76, String(txt).length * 10.5 + 18) }))
        return <Chip key={`bp${i}`} x={q[0]} y={q[1]} o={bo} s={0.75} parts={parts} />
      })}
      {children}
    </g>
  )
}
// the exam cost table (election): desktop a card top-left (title + four rows); phone a 2 × 2 grid in the lower band
const COST_ROWS = ['10 Mbps · 100', '100 Mbps · 19', '1 Gbps · 4', '10 Gbps · 2']
function CostTable({ P, o = 1, frameO = 1, rows = [], rowHi = [], hi = 0, only = -1 }) {
  if (o <= 0.001) return null
  if (P) {
    const cells = [[24, 530], [274, 530], [24, 592], [274, 592]]
    return (
      <g opacity={o} data-obj="cost table">
        {cells.map(([x, y], i) => {
          if (only >= 0 && only !== i) return null
          const co = only >= 0 ? 1 : frameO
          return (
            <g key={i}>
              {glowBox(x, y, 242, 56, Math.max(hi, rowHi[i] || 0), 10)}
              <rect x={x} y={y} width="242" height="56" rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" opacity={co} strokeDasharray={(rows[i] || 0) > 0.5 || only >= 0 ? undefined : '6 5'} />
              <Txt x={x + 121} y={y + 35} s={20} w={700} o={only >= 0 ? 1 : dflt(rows[i], 0)}>{COST_ROWS[i]}</Txt>
            </g>
          )
        })}
      </g>
    )
  }
  const [x0, y0, x1, y1] = [40, 76, 300, 236]
  return (
    <g opacity={o} data-obj="cost table">
      {glowBox(x0, y0, x1 - x0, y1 - y0, hi, 12)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="12" fill="var(--surface)" stroke={SEC} strokeWidth="2" opacity={frameO} />
      <Txt x={x0 + 16} y={y0 + 26} s={19} w={800} anchor="start" fill={SEC} o={frameO}>path cost (exam)</Txt>
      {COST_ROWS.map((r, i) => {
        const ro = dflt(rows[i], 0)
        if (ro <= 0.001) return null
        const y = 132 + i * 30
        return (
          <g key={i} opacity={ro}>
            {glowBox(x0 + 8, y - 20, x1 - x0 - 16, 26, rowHi[i] || 0, 6)}
            <Txt x={x0 + 16} y={y} s={20} w={700} anchor="start">{r}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// CityTree (stp)
// ====================================================================================================================
// cityGeo(P): the centre square, four neighbourhood blocks (TL, TR, BL, BR), four radial roads (block → centre), four
// ring streets (top, bottom, left, right) with a barricade each. Desktop centre (480, 270), blocks 150 × 64 at (230, 140),
// (730, 140), (230, 400), (730, 400); phone centre (270, 268), blocks 144 × 56 at x 96 / 444, y 150 / 390. The centre
// square is 84 × 70 (phone 72 × 60), a little wider than the plan's 70 so "center" fits inside at 19 / 700.
function cityGeo(P) {
  const G = P
    ? { c: [270, 268], cw: 72, ch: 60, bw: 144, bh: 56, blocks: { TL: [96, 150], TR: [444, 150], BL: [96, 390], BR: [444, 390] } }
    : { c: [480, 270], cw: 84, ch: 70, bw: 150, bh: 64, blocks: { TL: [230, 140], TR: [730, 140], BL: [230, 400], BR: [730, 400] } }
  const { c, cw, ch, bw, bh, blocks } = G
  // radial roads: block's inner corner → the centre square's matching corner
  const corner = (id, inner) => {
    const [x, y] = blocks[id]
    const sx = x < c[0] ? 1 : -1, sy = y < c[1] ? 1 : -1
    return inner ? [x + (sx * bw) / 2, y + (sy * bh) / 2] : null
  }
  const cc = id => { const [x, y] = blocks[id]; return [c[0] + (x < c[0] ? -cw / 2 : cw / 2), c[1] + (y < c[1] ? -ch / 2 : ch / 2)] }
  G.radial = Object.fromEntries(['TL', 'TR', 'BL', 'BR'].map(id => [id, [corner(id, true), cc(id)]]))
  const B = blocks
  G.ring = {
    top: [[B.TL[0] + bw / 2, B.TL[1]], [B.TR[0] - bw / 2, B.TR[1]]],
    bottom: [[B.BL[0] + bw / 2, B.BL[1]], [B.BR[0] - bw / 2, B.BR[1]]],
    left: [[B.TL[0], B.TL[1] + bh / 2], [B.BL[0], B.BL[1] - bh / 2]],
    right: [[B.TR[0], B.TR[1] + bh / 2], [B.BR[0], B.BR[1] - bh / 2]],
  }
  // (root bridge sits in the right wedge beside the centre, clear of the bottom-left accident road; root port sits under
  // the top-left road with a leader to the road's midpoint, clear of the left street's barricade)
  G.tags = P ? null : { root: [534, 270, 'start'], port: [362, 280, 'middle'], blocked: [480, 104, 'middle'], unblocked: [480, 468, 'middle'], breaks: [480, 504, 'middle'] }
  G.list = P ? { x: 24, y: [476, 512, 548, 584], breaks: 624 } : null
  return G
}
// a short striped barricade across a street at q (vertical street → horizontal bar)
function Barricade({ x, y, vertical, o = 1, lift = 0 }) {
  if (o <= 0.001) return null
  const w = vertical ? 34 : 10, h = vertical ? 10 : 34
  return (
    <g opacity={o * (1 - clamp(lift))} transform={`translate(${x} ${y - 14 * clamp(lift)})`} data-obj="barricade">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="2" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
      {[-1, 0, 1].map(k => vertical
        ? <line key={k} x1={k * 10 - 4} y1={h / 2} x2={k * 10 + 4} y2={-h / 2} stroke={WARN} strokeWidth="3" />
        : <line key={k} x1={-w / 2} y1={k * 10 + 4} x2={w / 2} y2={k * 10 - 4} stroke={WARN} strokeWidth="3" />)}
    </g>
  )
}
// CityTree({ P, t, reduced, o, centreHi, blocks: { TL…: { hi } }, line2 (0..1: "= a switch"), radial { TL…: { hi, cut } },
//   radialPulse (0..1 inward), bars (0..1 ×4: top, bottom, left, right), lift { bottom … } (0..1), traces [{ pts, o, p,
//   tone }], cars (0..1: faint chips moving on the ring streets), tags { root | port | blocked | unblocked | breaks:
//   { o, p, hi } } (desktop beside their element; phone a list in the lower band) })
const CITY_TAGS = { root: '= root bridge', port: '= root port', blocked: '= blocked port', unblocked: '= unblocked after a failure', breaks: 'where it breaks' }
function CityTree({ P, t = 0, reduced, o = 1, centreHi = 0, blocks = {}, line2 = 0, radial = {}, radialPulse = 0, bars = [], lift = {}, traces = [], cars = 0, tags = {}, roadsO = 1 }) {
  if (o <= 0.001) return null
  const G = cityGeo(P)
  const road = (pts, k, hiK, cut, key) => (
    <g key={key} opacity={k}>
      {hiK > 0.001 && <path d={dOf(pts)} stroke={WARN} strokeWidth={P ? 20 : 22} strokeLinecap="round" opacity={0.3 * hiK} fill="none" />}
      <path d={dOf(pts)} stroke={tint(SEC, 40)} strokeWidth={P ? 11 : 12} strokeLinecap="round" fill="none" />
      <path d={dOf(pts)} stroke="var(--background)" strokeWidth="2" strokeDasharray="7 7" fill="none" opacity="0.8" />
      {(cut || 0) > 0.001 && (() => { const q = pointAlong(pts, 0.5); return <XBadge x={q[0]} y={q[1]} s={0.7} o={cut} tone="neutral" /> })()}
    </g>
  )
  const ringIds = ['top', 'bottom', 'left', 'right']
  return (
    <g opacity={o} data-obj="city">
      {ringIds.map(id => road(G.ring[id], roadsO, 0, 0, `r${id}`))}
      {['TL', 'TR', 'BL', 'BR'].map(id => road(G.radial[id], roadsO, radial[id]?.hi || 0, 0, `d${id}`))}
      {/* the inward pulses on the radial roads */}
      {radialPulse > 0.001 && radialPulse < 0.999 && ['TL', 'TR', 'BL', 'BR'].map(id => {
        const q = pointAlong(G.radial[id], radialPulse)
        return <circle key={`p${id}`} cx={q[0]} cy={q[1]} r="7" fill={PRI} opacity={Math.sin(Math.PI * radialPulse)} />
      })}
      {traces.map((tr, i) => <Trace key={`t${i}`} pts={tr.pts} o={dflt(tr.o)} p={dflt(tr.p)} tone={tr.tone || 'warn'} solid={tr.solid || 0} />)}
      {/* the accident: an amber ✕ on the bottom-left radial road */}
      {(radial.BL?.cut || 0) > 0.001 && (() => {
        const q = pointAlong(G.radial.BL, 0.5)
        return (
          <g opacity={radial.BL.cut}>
            <circle cx={q[0]} cy={q[1]} r="15" fill="var(--background)" stroke={WARN} strokeWidth="2.8" />
            <Txt x={q[0]} y={q[1] + 7} s={19} w={900} fill={WARN}>✕</Txt>
          </g>
        )
      })()}
      {ringIds.map((id, i) => {
        const [a, b] = G.ring[id]
        const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        return <Barricade key={`b${id}`} x={m[0]} y={m[1]} vertical={id === 'top' || id === 'bottom'} o={clamp(bars[i] || 0)} lift={lift[id] || 0} />
      })}
      {/* cars on the ring streets (the what-if: busy roads open) */}
      {cars > 0.001 && ringIds.map((id, i) => {
        const u = reduced ? 0.3 : ((t * 0.35 + i * 0.27) % 1 + 1) % 1
        const q = pointAlong(G.ring[id], u)
        return <rect key={`car${id}`} x={q[0] - 9} y={q[1] - 5} width="18" height="10" rx="3" fill={SEC} opacity={0.55 * cars} />
      })}
      {/* the centre square */}
      {(() => {
        const [cx, cy] = G.c
        return (
          <g data-obj="centre">
            {glowBox(cx - G.cw / 2, cy - G.ch / 2, G.cw, G.ch, centreHi, 10)}
            <rect x={cx - G.cw / 2} y={cy - G.ch / 2} width={G.cw} height={G.ch} rx="10" fill="var(--surface)" stroke={PRI} strokeWidth="2.6" />
            <Txt x={cx} y={cy + 7} s={19} w={700}>center</Txt>
          </g>
        )
      })()}
      {['TL', 'TR', 'BL', 'BR'].map(id => {
        const [x, y] = G.blocks[id]
        const hk = blocks[id]?.hi || 0
        const l2 = clamp(line2)
        return (
          <g key={id} data-obj="neighborhood">
            {glowBox(x - G.bw / 2, y - G.bh / 2, G.bw, G.bh, hk, 10)}
            <rect x={x - G.bw / 2} y={y - G.bh / 2} width={G.bw} height={G.bh} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2.4" />
            <Txt x={x} y={y + 7 - 11 * l2} s={19} w={700}>neighborhood</Txt>
            {l2 > 0.001 && <Txt x={x} y={y + 7 + 12} s={19} w={800} o={l2}>= a switch</Txt>}
          </g>
        )
      })}
      {/* mapping tags */}
      {Object.entries(tags).map(([k, v]) => {
        if (!v || dflt(v.o) <= 0.001) return null
        const text = CITY_TAGS[k]
        const warn = k === 'breaks'
        if (P) {
          const L = G.list
          const y = k === 'breaks' ? L.breaks : L.y[['root', 'port', 'blocked', 'unblocked'].indexOf(k)]
          const sy = y - 7, tx = k === 'breaks' ? L.x : L.x + 48
          const sw = k === 'root'
            ? <rect x={L.x + 4} y={sy - 10} width={30} height={20} rx="5" fill="var(--surface)" stroke={PRI} strokeWidth="2.2" />
            : k === 'port'
              ? <line x1={L.x + 2} y1={sy} x2={L.x + 36} y2={sy} stroke={tint(SEC, 40)} strokeWidth="11" strokeLinecap="round" />
              : k === 'blocked'
                ? <Barricade x={L.x + 19} y={sy} vertical />
                : k === 'unblocked'
                  ? <line x1={L.x + 2} y1={sy} x2={L.x + 36} y2={sy} stroke={WARN} strokeWidth="4" strokeDasharray="7 5" strokeLinecap="round" />
                  : null
          return (
            <g key={k} opacity={dflt(v.o)}>
              {sw}
              <Label x={tx} y={y} text={text} p={dflt(v.p)} hi={v.hi || 0} s={19} w={800} fill={warn ? WARN : PRI} />
            </g>
          )
        }
        const q = G.tags[k]
        const lead = k === 'port' ? pointAlong(G.radial.TL, 0.5) : null
        return (
          <g key={k}>
            {lead && (
              <g opacity={dflt(v.o)}>
                <line x1={q[0]} y1={q[1] - 16} x2={lead[0]} y2={lead[1] + 4} stroke={PRI} strokeWidth="2" />
                <circle cx={lead[0]} cy={lead[1]} r="5" fill={PRI} />
              </g>
            )}
            <Tag x={q[0]} y={q[1]} anchor={q[2]} text={text} o={dflt(v.o)} p={dflt(v.p)} hi={v.hi || 0} tone={warn ? 'warn' : 'neutral'} w={800} />
          </g>
        )
      })}
    </g>
  )
}

// ====================================================================================================================
// WallLoop — one switch, two wall ports, one patch cable (EXPORTED for np-2-2d's edge scene)
// ====================================================================================================================
// wallGeo(P) → { sw: [x, y], jacks: [[x, y], [x, y]], names y, cables: { a | b: [[x, y] …] } (switch → jack), arc (jack a
//   → jack b, lowest point y 420), arcName [x, y], stp [x, y], frozen [x, y], ports: { a | b: [x, y, anchor] } (the port
//   tags at the SWITCH end of each desk cable), dots: { a | b: [x, y] } (an err-disabled port's red dot), loop (the closed
//   path switch → a → arc → b → switch) }. Desktop switch (480, 170), jacks (380, 330) / (580, 330); phone switch
//   (270, 170), jacks (170, 330) / (370, 330).
export function wallGeo(P) {
  const sw = P ? [270, 170] : [480, 170]
  const jx = P ? [170, 370] : [380, 580]
  const jy = 330
  const hw = 54 * (P ? 0.8 : 1), hh = 20 * (P ? 0.8 : 1)
  const cabA = [[sw[0] - 20, sw[1] + hh + 1], [jx[0], jy - 12]]
  const cabB = [[sw[0] + 20, sw[1] + hh + 1], [jx[1], jy - 12]]
  const arc = []
  for (let i = 0; i <= 24; i++) {
    const u = i / 24
    const x = mix(jx[0], jx[1], u)
    const y = jy + 12 + (420 - jy - 12) * Math.sin(Math.PI * u)
    arc.push([x, y])
  }
  const arcPts = [[jx[0], jy + 11], ...arc.slice(1, -1), [jx[1], jy + 11]]
  return {
    sw, swS: P ? 0.8 : 1, hw, hh, jacks: [[jx[0], jy], [jx[1], jy]], nameY: P ? 368 : 372, cables: { a: cabA, b: cabB }, arc: arcPts,
    arcName: P ? [270, 456] : [480, 456], stp: P ? [270, 108] : [480, 108], frozen: P ? [270, 500] : [480, 500],
    ports: P ? { a: [222, 226, 'end'], b: [318, 226, 'start'] } : { a: [432, 226, 'end'], b: [528, 226, 'start'] },
    dots: P ? { a: [238, 196], b: [302, 196] } : { a: [448, 196], b: [512, 196] },
    loop: [cabA[0], cabA[1], ...arcPts, cabB[1], cabB[0]],
  }
}
// WallLoop({ P, t, reduced, o, swO, swHi, cableO (the desk cables), jackO, cableP (the patch arc draws), cableHi,
//   stp { text, o, p, warn }, ports { a | b: { text, o, p, tone: 'neutral' | 'warn' | 'fault', dot (0..1 red dot: a fault) } },
//   bpdu { u (0..1 along the loop), o }, storm (0..1: copies race the loop), frozen (0..1: the red "floor frozen" pill) })
export function WallLoop({ P, t = 0, reduced, o = 1, swO = 1, swHi = 0, cableO = 1, jackO = 1, cableP = 1, cableHi = 0, stp, ports = {}, bpdu, storm = 0, frozen = 0 }) {
  if (o <= 0.001) return null
  const G = wallGeo(P)
  const arcShown = partialPts(G.arc, cableP)
  return (
    <g opacity={o} data-obj="wall loop">
      {['a', 'b'].map(k => <path key={k} d={dOf(G.cables[k])} stroke={SEC} strokeWidth="3" strokeLinecap="round" fill="none" opacity={cableO} />)}
      {cableP > 0.001 && (
        <g data-obj="patch cable">
          {cableHi > 0.001 && <path d={dOf(arcShown)} stroke={WARN} strokeWidth="13" strokeLinecap="round" fill="none" opacity={0.35 * cableHi} />}
          <path d={dOf(arcShown)} stroke={storm > 0.5 ? FAULT : PRI} strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      )}
      {storm > 0.001 && ['a', 'b'].map(k => <path key={`r${k}`} d={dOf(G.cables[k])} stroke={FAULT} strokeWidth="4" strokeLinecap="round" fill="none" opacity={storm} />)}
      <Dev type="switch" x={G.sw[0]} y={G.sw[1]} s={G.swS} t={t} reduced={reduced} o={swO} hi={swHi} />
      {G.jacks.map(([x, y], i) => (
        <g key={i} opacity={jackO} data-obj="wall jack">
          <rect x={x - 16} y={y - 12} width="32" height="24" rx="5" fill="var(--surface)" stroke={SEC} strokeWidth="2.2" />
          <path d={`M ${x - 7} ${y - 5} L ${x + 7} ${y - 5} L ${x + 7} ${y + 3} L ${x + 3} ${y + 3} L ${x + 3} ${y + 6} L ${x - 3} ${y + 6} L ${x - 3} ${y + 3} L ${x - 7} ${y + 3} Z`} fill="var(--background)" stroke={SEC} strokeWidth="1.6" />
          {/* the name sits under the jack's OUTER half, so the patch cable's curve never crosses it */}
          <Lt x={i ? x - 14 : x + 14} y={G.nameY} s={19} w={700} anchor={i ? 'start' : 'end'}>wall port</Lt>
        </g>
      ))}
      {cableP > 0.001 && <Lt x={G.arcName[0]} y={G.arcName[1]} s={19} w={800} o={clamp(cableP * 1.5 - 0.5)}>one patch cable</Lt>}
      {['a', 'b'].map(k => {
        const v = ports[k]
        if (!v || dflt(v.o) <= 0.001) return null
        const q = G.ports[k]
        const fill = v.tone === 'warn' ? WARN : v.tone === 'fault' ? FAULT_TEXT : PRI
        return (
          <g key={`pt${k}`}>
            <Label x={q[0]} y={q[1]} anchor={q[2]} text={v.text} o={dflt(v.o)} p={dflt(v.p)} fill={fill} hi={v.hi || 0} />
            {(v.dot || 0) > 0.001 && <circle cx={G.dots[k][0]} cy={G.dots[k][1]} r="7" fill={FAULT} stroke="var(--background)" strokeWidth="2" opacity={v.dot} />}
          </g>
        )
      })}
      {storm > 0.001 && Array.from({ length: 6 }, (_, i) => {
        const u = reduced ? i / 6 : ((t * 0.9 + i / 6) % 1 + 1) % 1
        const q = pointAlong(G.loop, u)
        return <circle key={`s${i}`} cx={q[0]} cy={q[1]} r="7" fill={FAULT} stroke="var(--background)" strokeWidth="2" opacity={storm} />
      })}
      {bpdu && dflt(bpdu.o) > 0.001 && (() => {
        const q = pointAlong(G.loop, clamp(bpdu.u))
        return P ? <circle cx={q[0]} cy={q[1]} r="8" fill={PRI} stroke="var(--background)" strokeWidth="2" opacity={dflt(bpdu.o)} /> : <Chip x={q[0]} y={q[1]} o={dflt(bpdu.o)} s={0.75} parts={[{ t: 'BPDU', w: 66 }]} />
      })()}
      {stp && dflt(stp.o) > 0.001 && <Tag x={G.stp[0]} y={G.stp[1]} anchor="middle" text={stp.text} o={dflt(stp.o)} p={dflt(stp.p)} tone={stp.warn ? 'warn' : 'neutral'} w={800} hi={stp.hi || 0} />}
      {frozen > 0.001 && <Tag x={G.frozen[0]} y={G.frozen[1]} anchor="middle" text="floor frozen" o={frozen} tone="fault" w={800} />}
    </g>
  )
}

// ====================================================================================================================
// MacCard, TtlCards (loop)
// ====================================================================================================================
// MacCard: "BldgSW · MAC table" + one row "ImagingPC → <port>" (the port retypes, amber). Desktop the band x 40–420,
// y 460–516; phone the lower band x 24–516, y 440–500.
function MacCard({ P, o = 1, rowO = 0, rowP = 1, port = '', portP = 1, portWarn = 0, hi = 0 }) {
  if (o <= 0.001) return null
  const [x0, y0, x1, y1] = P ? [24, 440, 516, 500] : [40, 460, 420, 516]
  const l1 = P ? 462 : 482, l2 = P ? 488 : 506, tx = x0 + 16
  const head = 'ImagingPC → '
  const hw = monoW(head, 19)
  return (
    <g opacity={o} data-obj="mac card">
      {glowBox(x0, y0, x1 - x0, y1 - y0, hi, 10)}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      <Txt x={tx} y={l1} s={19} w={800} anchor="start">BldgSW · MAC table</Txt>
      {rowO > 0.001 && (
        <g opacity={rowO}>
          <Txt x={tx} y={l2} s={19} w={700} anchor="start" mono>{typ(head, rowP)}</Txt>
          {port && <Txt x={tx + hw} y={l2} s={19} w={800} anchor="start" mono fill={portWarn > 0.5 ? WARN : PRI}>{typ(port, portP)}</Txt>}
        </g>
      )}
    </g>
  )
}
// TtlCards: card 1 "IP packet · TTL" / "64 → 63 → … → 0: dropped", card 2 "Ethernet frame · no TTL field" with a ghost
// dashed "TTL" cell and a neutral ✕. Desktop x 280–680, y 296–360 and 368–432; phone y 440–500 and 510–570.
function TtlCards({ P, o = 1, c1 = 0, c1P = 1, ttlHi = 0, countP = 0, c2 = 0, c2P = 1, ghostX = 0 }) {
  if (o <= 0.001) return null
  const R1 = P ? [24, 440, 516, 500] : [300, 290, 672, 354]
  const R2 = P ? [24, 510, 516, 570] : [300, 362, 672, 426]
  const count = P ? '64 → 63 → … → 0' : '64 → 63 → … → 0: dropped'
  const l1 = P ? 'IP packet: TTL' : 'IP packet · TTL'
  const l2a = P ? 'Ethernet frame' : 'Ethernet frame · no TTL field'
  const card = (R, k, children) => k > 0.001 && (
    <g opacity={k}>
      <rect x={R[0]} y={R[1]} width={R[2] - R[0]} height={R[3] - R[1]} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
      {children}
    </g>
  )
  const ttlX = R1[0] + 16 + boldW(l1.replace(/TTL$/, ''), 19)
  const cell = P ? [430, 522, 64, 36] : [612, 376, 52, 36]
  return (
    <g opacity={o} data-obj="ttl cards">
      {card(R1, c1, (
        <g>
          {glowBox(ttlX - 4, R1[1] + 8, 48, 26, ttlHi, 6)}
          <Txt x={R1[0] + 16} y={R1[1] + 26} s={19} w={800} anchor="start">{typ(l1, c1P)}</Txt>
          <Txt x={R1[0] + 16} y={R1[1] + 52} s={19} w={700} anchor="start" mono>{typ(count, countP)}</Txt>
        </g>
      ))}
      {card(R2, c2, (
        <g>
          <Txt x={R2[0] + 16} y={P ? R2[1] + 26 : R2[1] + 39} s={19} w={800} anchor="start">{typ(l2a, c2P)}</Txt>
          {P && <Txt x={R2[0] + 16} y={R2[1] + 52} s={19} w={700} anchor="start" o={clamp(c2P * 2 - 1)}>no TTL field</Txt>}
          <rect x={cell[0]} y={cell[1]} width={cell[2]} height={cell[3]} rx="6" fill="none" stroke={SEC} strokeWidth="2" strokeDasharray="5 4" />
          <Txt x={cell[0] + cell[2] / 2} y={cell[1] + 25} s={19} w={700} fill={SEC}>TTL</Txt>
          <XBadge x={cell[0] + cell[2]} y={cell[1]} s={0.5} o={ghostX} tone="neutral" />
        </g>
      ))}
    </g>
  )
}

// ====================================================================================================================
// WB_DECK_22B — Dana's whiteboard, Part 2 (EXPORTED for np-2-2e's final; draw it with np-2-1c Board21B)
// ====================================================================================================================
// Board21B deck format: { id, n, title, lines: [{ text, fault }] (desktop sub lines), pLines (phone sub lines), glyph,
// answer: [line, line] (final b0, ≤ 19 characters a line) }. Cards 1 and 2 split their FIRST desktop line into two phone
// lines (pSub), so on phones they have THREE sub lines: phone line index = [0, 1] for desktop line 0, [2] for line 1
// (subLines22b(P, card) gives the mapping). Card 3's second line is a real fault (red text).
export const WB_DECK_22B = [
  {
    id: 'imaging', n: 1, title: 'Imaging room', sub: ['2 cables, 1 blocking', '1 cable congested'], pSub: ['2 cables,', '1 blocking', '1 cable congested'],
    lines: [{ text: '2 cables, 1 blocking' }, { text: '1 cable congested' }], pLines: [{ text: '2 cables,' }, { text: '1 blocking' }, { text: '1 cable congested' }],
    glyph: 'p2p', answer: ['LACP Po1: both', 'cables in use'],
  },
  {
    id: 'desk', n: 2, title: 'Desk ports', sub: ['30 s before it works', 'a visitor’s switch?'], pSub: ['30 s before', 'it works', 'a visitor’s switch?'],
    lines: [{ text: '30 s before it works' }, { text: 'a visitor’s switch?' }], pLines: [{ text: '30 s before' }, { text: 'it works' }, { text: 'a visitor’s switch?' }],
    glyph: 'stop', answer: ['PortFast +', 'BPDU guard'],
  },
  {
    id: 'slowpc', n: 3, title: 'Old slow PC', sub: ['pings: fine', 'copies: crawl'], fault: true,
    lines: [{ text: 'pings: fine' }, { text: 'copies: crawl', fault: true }],
    glyph: 'twist', answer: ['hand-set port:', 'auto both ends'],
  },
  {
    id: 'archive', n: 4, title: 'Imaging archive', sub: ['jumbo frames?', 'what changes?'],
    lines: [{ text: 'jumbo frames?' }, { text: 'what changes?' }],
    glyph: 'disks', answer: ['9000 every hop,', 'big ping test'],
  },
]
// subLines22b(P, cardIndex) → for each DESKTOP sub line, the list of line indexes drawn on this layout
export const subLines22b = (P, i) => (P && WB_DECK_22B[i].pLines ? [[0, 1], [2]] : [[0], [1]])
// expand per-desktop-line values (o / p arrays) to this layout's lines
const expandSubs = (P, i, arr) => {
  const out = []
  subLines22b(P, i).forEach((idxs, d) => idxs.forEach((j, n) => { out[j] = typeof arr[d] === 'function' ? arr[d](n, idxs.length) : arr[d] }))
  return out
}

// ====================================================================================================================
// 1 · open — Two cables, one idle (`ll-open`)
// ====================================================================================================================
function LlOpen({ A, P }) {
  const t = A.t, R = A.reduced
  const G = pairGeo(P, 'p2')
  // ---- the pair (b0–b3) fades on b4 «first» (A8: the board starts drawing at +0.3 s)
  const pairO = 1 - A.p('first4', 0.4)
  const boardK = A.p('first4', 0.45, 0.3)
  // b0
  const cbO = between(A, 'last0', 'today0', 0.4)
  const sub = seq(A, [['database0', P ? 'VLANs 10 · 20 · 30' : '3 VLANs'], ['native0', 'native 999'], ['management0', P ? 'mgmt VLAN 99' : 'mgmt .234']])
  const stubText = P ? 'to routers' : 'to NewBldg + BldgR2'
  const ghostSw = A.p('sw0', 0.4) * (1 - A.p('bldgsw21', 0.4))
  const ghostLine = A.p('cable0', 0.6) * (1 - A.p('two1', 0.3))
  // b1
  const sw2O = A.p('bldgsw21', 0.4)
  const imgO = A.p('imaging1', 0.45)
  const labO = A.p('dana1', 0.5)
  const t23P = A.p('two1', 0.6, 0, easeInOut), t24P = A.p('cables1', 0.6, 0, easeInOut)
  const portP = tp(A, 'switches1', 'Fa0/23')
  const linksGlow = pulse(A.since('down1'), 1.0)
  // b2
  const qO = A.p('wrong2', 0.35, 0, backOut)
  const blk = A.p('blocking2', 0.4)
  const upGlow = pulse(A.since('up2'), 1.0)
  // (it runs up to the blocked port, recoils off the ✕ and fades: the port forwards nothing)
  const fwdP = A.p('forwarding2', 1.0, 0, easeInOut) * (P ? 0.8 : 0.78) - 0.07 * Math.sin(Math.PI * A.p('forwarding2', 0.45, 1.0, lin))
  const fwdO = A.p('forwarding2', 0.2) * (1 - A.p('forwarding2', 0.4, 1.4)) * (1 - A.p('uploads2', 0.4))
  const fwdHit = pulse(A.since('forwarding2') - 0.95, 0.6)
  // the upload train rides t23 from BldgSW2 to BldgSW, then slows on «crawl» (position integrated so it never jumps)
  const upTrain = (() => {
    if (A.b < 2) return null
    // the train carries on into b3 (sinceX counts across the beat boundary)
    const s = sinceX(A, 'open', 'uploads2')
    if (!(s >= 0)) return null
    const sc = sinceX(A, 'open', 'crawl2')
    const v = 1 / 1.6
    const slowFrom = Number.isFinite(sc) && sc >= 0 ? s - sc : s
    const d = slowFrom * v + (s - slowFrom) * v * 0.32
    return d
  })()
  const busy = A.p('crawl2', 0.4)
  // b3
  const ghostO = A.p('guess3', 0.4) * (1 - A.p('neither3', 0.4, 0.6))
  const ghostX = A.p('neither3', 0.3, 0, backOut)
  const purpose = A.p('purpose3', 0.4)
  const pillHi = pulse(A.since('why3'), 1.1)
  const bothGlow = pulse(A.since('both3'), 1.1)
  // ---- the board (b4–b8)
  const solid = key => A.p(key, 0.45)
  const outline = k => A.p('three4', 0.4, k * 0.15)
  const cardHi = key => pulse(A.since(key), 1.1)
  const fileO1 = A.p('headquarters4', 0.4) * (1 - A.p('class8', 0.4))
  const fileO2 = A.p('coresw4', 0.4) * (1 - A.p('class8', 0.4))
  const cards = [
    {
      o: boardK,
      subO: expandSubs(P, 0, [A.p('first4', 0.3, 0.45), A.p('first4', 0.3, 0.75)]),
      subP: expandSubs(P, 0, [(n, m) => A.p('first4', 0.5, 0.45 + n * 0.25, lin), A.p('first4', 0.5, 0.75 + (P ? 0.25 : 0), lin)]),
      hi: Math.max(cardHi('spanning8'), cardHi('bundled8')),
    },
    {
      o: solid('two5'), outline: outline(0), titleP: tp(A, 'two5', 'Desk ports'),
      // (while it glows, the first line is drawn again in text-primary over the highlight, so the grey one steps aside)
      subO: expandSubs(P, 1, [(n) => A.p('thirty5', 0.3, n * 0.25) * (1 - pulse(A.since('traffic5'), 1.1)), A.p('visitor5', 0.3)]),
      subP: expandSubs(P, 1, [(n) => A.p('thirty5', 0.5, n * 0.25, lin), tp(A, 'visitor5', 'a visitor’s switch?')]),
      hi: Math.max(cardHi('out5'), cardHi('spanning8')),
      glyphHi: pulse(A.since('traffic5'), 1.0) * 0,
    },
    {
      o: solid('three6'), outline: outline(1), titleP: tp(A, 'three6', 'Old slow PC'),
      subO: [A.p('pings6', 0.3), A.p('crawled6', 0.3)], subP: [tp(A, 'pings6', 'pings: fine'), tp(A, 'crawled6', 'copies: crawl')],
      hi: Math.max(cardHi('repeats6'), cardHi('duplex8')),
    },
    {
      o: solid('four7'), outline: outline(2), titleP: tp(A, 'four7', 'Imaging archive'),
      subO: [A.p('jumbo7', 0.3), A.p('change7', 0.3)], subP: [tp(A, 'jumbo7', 'jumbo frames?'), tp(A, 'change7', 'what changes?')],
      hi: Math.max(cardHi('test7'), cardHi('sizes8')),
    },
  ]
  // card 2's first sub pulses on «traffic» (a glow behind its line)
  const c2SubGlow = pulse(A.since('traffic5'), 1.1)
  // card 3's mystery "?" on its glyph, pulsing on «why»
  const mystO = A.p('mystery6', 0.35, 0, backOut)
  const mystGlow = pulse(A.since('why6'), 1.0)
  const pingOk = A.p('pings6', 0.3, 0.4)
  // geometry for the board extras
  const BG = P
    ? { c3: [34, 312], cw: 234, glyphDx: 22, glyphY: 24, sub: 60, lh: 24, c2: [272, 96] }
    : { c3: [56, 294], cw: 262, glyphDx: 30, glyphY: 30, sub: 62, lh: 24, c2: [322, 104] }
  const ends = [[G.links.t23[0], 0], [G.links.t23[1], 1], [G.links.t24[0], 2], [G.links.t24[1], 3]]
  const qPos = P ? [[270, 140], [270, 300]] : [[480, 120], [480, 300]]
  const busyText = 'busy'
  return (
    <g data-obj="ll open">
      <g opacity={pairO}>
        <SwitchPair P={P} t={t} reduced={R} links={2}
          nodes={{
            BldgSW: { nameO: A.p('switch0', 0.4), sub: sub.text, subO: A.p('database0', 0.3), subP: sub.p, subHi: pulse(A.since('native0'), 0.8) + pulse(A.since('management0'), 0.8) },
            BldgSW2: { o: Math.max(ghostSw, sw2O), ghost: sw2O < 0.5 ? 1 : 0, nameO: sw2O, sub: 'Part 1', subO: hold(A, 'met1', 2.0) },
            LabPC: { o: labO, addrO: 1 },
            ImagingPC: { o: imgO, addrO: 1 },
          }}
          access={{ ImagingPC: { o: sw2O, p: A.p('bldgsw21', 0.6, 0.1) } }}
          stub={{ o: 1, text: A.on('trunks0') ? stubText : null, textP: tp(A, 'trunks0', stubText), hi: pulse(A.since('trunks0'), 1.1) }}
          ghostLink={{ o: ghostLine, p: A.p('cable0', 0.6) }}
          trunks={{
            t23: { o: t23P > 0 ? 1 : 0, p: t23P, hi: Math.max(linksGlow, bothGlow) },
            t24: { o: t24P > 0 ? 1 : 0, p: t24P, hi: Math.max(linksGlow, upGlow, bothGlow), blocked: blk, blockAt: BLOCK_AT(P) },
          }}
          roles={P ? { 'BldgSW2.t24': { text: 'blocking', o: blk, hi: pillHi } } : {}}
          ports={{ 'BldgSW.t23': { o: A.p('switches1', 0.2), p: portP }, 'BldgSW2.t23': { o: A.p('switches1', 0.2, 0.15), p: portP }, 'BldgSW.t24': { o: A.p('switches1', 0.2, 0.3), p: portP }, 'BldgSW2.t24': { o: A.p('switches1', 0.2, 0.45), p: portP } }}
          flows={[
            ...(fwdO > 0.001 ? [{ link: 't24', dir: 1, text: 'upload', p: Math.max(0, fwdP), o: fwdO }] : []),
            ...(upTrain != null ? [0, 1, 2].map(j => { const d = upTrain - j * 0.2, u = ((d % 1) + 1) % 1; return { link: 't23', dir: -1, text: 'upload', p: u, o: d < 0 ? 0 : clamp(Math.min(u, 1 - u) / 0.07) } }) : []),
          ]}
        />
        {/* b0: the ghost switch's outline stands where BldgSW2 will (SwitchPair draws it dashed) */}
        {/* b2: dots at the four link ends, 0.3 s apart */}
        {ends.map(([q, i]) => {
          const k = pulse(A.since('four2') - i * 0.3, 0.7)
          return k > 0.001 && <circle key={i} cx={q[0]} cy={q[1]} r={7 + 3 * k} fill={WARN} opacity={0.9 * k} />
        })}
        {/* the two "?" pills; the lower one becomes "blocking", the upper one an amber "busy" tag */}
        <QDisc x={qPos[0][0]} y={qPos[0][1]} o={qO * (1 - busy)} />
        <QDisc x={qPos[1][0]} y={qPos[1][1]} o={qO * (1 - blk)} />
        {/* the upload hits the blocked port: a short ring at the ✕ */}
        {fwdHit > 0.001 && (() => { const q = pointAlong(G.links.t24, BLOCK_AT(P)); return <circle cx={q[0]} cy={q[1]} r={13 + 8 * fwdHit} fill="none" stroke={PRI} strokeWidth="2.4" opacity={fwdHit} /> })()}
        {/* the blocked port's pill: desktop under BldgSW2's "Fa0/24" (the role lane would sit on the port name), with "on
            purpose" on its line; phones use SwitchPair's role pill and put "on purpose" under it, between the switch names */}
        {!P && <RolePill x={700} y={302} anchor="end" text="blocking" o={blk} hi={pillHi} />}
        {!P && <Label x={700 - pillW('blocking') - 8} y={309} anchor="end" text="on purpose" o={purpose} p={tp(A, 'purpose3', 'on purpose')} fill={SEC} />}
        {P && <Label x={300} y={276} anchor="middle" text="on purpose" o={purpose} p={tp(A, 'purpose3', 'on purpose')} fill={SEC} />}
        {busy > 0.001 && (
          <g opacity={busy}>
            <Tag x={qPos[0][0]} y={qPos[0][1]} anchor="middle" text={busyText} tone="warn" w={800} />
            {!P && (
              <g>
                <rect x={440} y={136 + 4} width={80} height={8} rx="4" fill="none" stroke={WARN} strokeWidth="1.6" />
                <rect x={440} y={136 + 4} width={80 * A.p('crawl2', 1.2, 0.2, easeInOut) * 0.85} height={8} rx="4" fill={WARN} />
              </g>
            )}
          </g>
        )}
        {/* b3: the rejected first guess */}
        {ghostO > 0.001 && (
          <g opacity={ghostO}>
            <Tag x={P ? 270 : 450} y={P ? 330 : 346} anchor="middle" text="bad cable? dead port?" tone="soft" dash />
            <XBadge x={P ? 134 : 312} y={P ? 330 : 346} s={0.6} o={ghostX} tone="neutral" />
          </g>
        )}
        {/* phone legend for the riding dots */}
        {P && <Txt x={270} y={380} s={19} w={700} o={A.p('uploads2', 0.3) * (1 - A.p('guess3', 0.3))}>● uploads</Txt>}
      </g>
      {/* the callback chip (b0) */}
      <TopTag P={P} text="Part 1: VLANs, trunks, SVIs" o={cbO} p={tp(A, 'last0', 'Part 1: VLANs, trunks, SVIs')} />
      {/* the board */}
      <Board21B P={P} o={boardK} deck={WB_DECK_22B} cards={cards} />
      {boardK > 0.001 && (() => {
        // card 2's first-line glow (phone: both of its lines), card 3's "?" and ✓
        const [c2x, c2y] = BG.c2, [c3x, c3y] = BG.c3
        const gx = c3x + BG.cw - BG.glyphDx, gy = c3y + BG.glyphY
        return (
          <g>
            {c2SubGlow > 0.001 && (
              <g opacity={c2SubGlow}>
                <rect x={c2x + 14} y={c2y + BG.sub - 20} width={P ? 124 : 206} height={P ? 50 : 26} rx="6" fill={WARN} fillOpacity="0.12" stroke={WARN} strokeWidth="2" />
                {(P ? ['30 s before', 'it works'] : ['30 s before it works']).map((l, i) => <Txt key={i} x={c2x + (P ? 20 : 24)} y={c2y + BG.sub + i * BG.lh} s={19} w={700} anchor="start">{l}</Txt>)}
              </g>
            )}
            {mystO > 0.001 && (
              <g opacity={mystO * A.p('three6', 0.3)}>
                {mystGlow > 0.001 && <circle cx={gx - (P ? 24 : 30)} cy={gy} r={16 + 4 * mystGlow} fill={WARN} opacity={0.32 * mystGlow} />}
                <circle cx={gx - (P ? 24 : 30)} cy={gy} r="12" fill="var(--surface)" stroke={PRI} strokeWidth="2" />
                <Txt x={gx - (P ? 24 : 30)} y={gy + 7} s={19} w={900}>?</Txt>
              </g>
            )}
            <OkDot x={c3x + 20 + boldW('pings: fine', 19) * 0.95 + 14} y={c3y + BG.sub - 7} r={8} o={pingOk} />
          </g>
        )
      })()}
      {/* the two file tags */}
      {P
        ? (
          <g>
            <Txt x={24} y={556} s={19} w={700} anchor="start" o={fileO1}>{typ('New building · Lab 30 (card 1)', tp(A, 'headquarters4', 'New building · Lab 30 (card 1)'))}</Txt>
            <Txt x={24} y={582} s={19} w={700} anchor="start" o={fileO2}>{typ('Headquarters · CoreSW · Lab 31 (cards 2–4)', tp(A, 'coresw4', 'Headquarters · CoreSW · Lab 31 (cards 2–4)', 0, 34))}</Txt>
          </g>
        )
        : (
          <g>
            <Txt x={620} y={150} s={19} w={700} anchor="start" o={fileO1}>{typ('New building · Lab 30', tp(A, 'headquarters4', 'New building · Lab 30'))}</Txt>
            <Txt x={620} y={174} s={19} w={600} anchor="start" fill={SEC} o={fileO1}>(card 1)</Txt>
            <Txt x={620} y={230} s={19} w={700} anchor="start" o={fileO2}>{typ('Headquarters · CoreSW · Lab 31', tp(A, 'coresw4', 'Headquarters · CoreSW · Lab 31'))}</Txt>
            <Txt x={620} y={254} s={19} w={600} anchor="start" fill={SEC} o={fileO2}>(cards 2–4)</Txt>
          </g>
        )}
    </g>
  )
}

// ====================================================================================================================
// 5 · loop — Why loops are deadly (`stp-loop`)
// ====================================================================================================================
// a copy riding the pair's loop: desktop KIT Chip (s 0.75), phone a text-less dot (A7)
// (phones: a 14-unit arrow pointing the way the copy travels, when `dir` [dx, dy] is given)
function CopyChip({ P, q, text = 'copy', o = 1, glow = 0, dir }) {
  if (o <= 0.001 || !q) return null
  const gk = clamp(glow)
  if (P && dir) {
    const L = Math.hypot(dir[0], dir[1]) || 1, ux = dir[0] / L, uy = dir[1] / L
    const tip = [q[0] + ux * 11, q[1] + uy * 11], bl = [q[0] - ux * 8 - uy * 9, q[1] - uy * 8 + ux * 9], br = [q[0] - ux * 8 + uy * 9, q[1] - uy * 8 - ux * 9]
    return (
      <g opacity={o}>
        {gk > 0.001 && <circle cx={q[0]} cy={q[1]} r={15 + 4 * gk} fill={WARN} opacity={0.35 * gk} />}
        <path d={`M ${tip[0]} ${tip[1]} L ${bl[0]} ${bl[1]} L ${br[0]} ${br[1]} Z`} fill={PRI} stroke="var(--background)" strokeWidth="2" strokeLinejoin="round" />
      </g>
    )
  }
  return (
    <g>
      {gk > 0.001 && <circle cx={q[0]} cy={q[1]} r={(P ? 14 : 26) + 4 * gk} fill={WARN} opacity={0.35 * gk} />}
      {P || !text ? <circle cx={q[0]} cy={q[1]} r={P ? 7 : 8} fill={PRI} stroke="var(--background)" strokeWidth="2" opacity={o} /> : <Chip x={q[0]} y={q[1]} o={o} s={0.75} parts={[{ t: text, w: Math.max(46, String(text).length * 11 + 22) }]} />}
    </g>
  )
}
// the loop's fractions: a = BldgSW → BldgSW2 along t23; half = one crossing (a link + the short vertical hop)
function loopFr(G) {
  const L1 = Math.hypot(G.links.t23[1][0] - G.links.t23[0][0], G.links.t23[1][1] - G.links.t23[0][1])
  const V = Math.abs(G.links.t24[0][1] - G.links.t23[0][1])
  const tot = 2 * L1 + 2 * V
  return { a: L1 / tot, half: (L1 + V) / tot, v: V / tot }
}
const wrap1 = u => ((u % 1) + 1) % 1
const plen = pts => pts.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0)
// the loop: desktop = SwitchPair's two links; phone = a racetrack (cables at y 168 / 232, 64 apart) so the circling copies
// can be followed on a small screen (the phone pair's links are only 20 units apart)
function loopGeo(P, G) {
  if (!P) return { ...loopFr(G), loop: G.loop, t23: G.links.t23, t24: G.links.t24, ends: [G.links.t23[0], G.links.t24[0]], trace: [[270, 184], [690, 184], [690, 236], [270, 236], [270, 184]], box: [60, 128, 910, 306] }
  const t23 = [[174, 194], [196, 168], [344, 168], [366, 194]], t24 = [[174, 206], [196, 232], [344, 232], [366, 206]]
  const L1 = plen(t23), V = 12, tot = 2 * L1 + 2 * V
  return {
    a: L1 / tot, half: (L1 + V) / tot, v: V / tot, loop: [...t23, ...[...t24].reverse(), t23[0]], t23, t24, ends: [t23[0], t24[0]],
    trace: [[166, 192], [190, 156], [350, 156], [374, 192], [374, 208], [350, 244], [190, 244], [166, 208], [166, 192]], box: [24, 132, 516, 312],
  }
}
// the phone racetrack's two cables (hi glow, amber what-if cut on t23, the storm's red, thick)
function RaceTrack({ LG, hi = 0, cut = 0, red = 0, thick = 0 }) {
  const w = mix(3, 5, clamp(thick))
  const line = (pts, k, c = SEC) => <path key={k} d={dOf(pts)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  const [a, b, c, d] = LG.t23
  const t23 = cut > 0.001 ? [[a, b, [258, 168]], [[282, 168], c, d]] : [LG.t23]
  return (
    <g data-obj="racetrack">
      {hi > 0.001 && [LG.t23, LG.t24].map((pts, i) => <path key={`h${i}`} d={dOf(pts)} fill="none" stroke={WARN} strokeWidth={w + 9} strokeLinecap="round" strokeLinejoin="round" opacity={0.35 * clamp(hi)} />)}
      {t23.map((pts, i) => line(pts, `a${i}`, cut > 0.5 ? WARN : SEC))}
      {line(LG.t24, 'b')}
      {cut > 0.001 && [262, 278].map(x => <line key={x} x1={x - 4} y1={178} x2={x + 4} y2={158} stroke={WARN} strokeWidth="3" strokeLinecap="round" opacity={clamp(cut)} />)}
      {red > 0.001 && [LG.t23, LG.t24].map((pts, i) => <path key={`r${i}`} d={dOf(pts)} fill="none" stroke={FAULT} strokeWidth={w + 1} strokeLinecap="round" strokeLinejoin="round" opacity={clamp(red)} />)}
    </g>
  )
}
function StpLoop({ A, P }) {
  const R = A.reduced
  const T = sceneT(A, 'loop')
  const G = pairGeo(P, 'p2')
  const F = loopGeo(P, G)
  const at = u => pointAlong(F.loop, wrap1(u))
  // the travel direction of a copy at u moving with sign sg along the loop (phones draw it as an arrow)
  const dirAt = (u, sg) => { const q0 = at(u), q1 = at(u + 0.004 * sg); return [q1[0] - q0[0], q1[1] - q0[1]] }
  const ease = easeInOut
  // ---- leaves on b6 «favorite» (A8: the wall loop starts drawing at +0.3 s)
  const pairO = 1 - A.p('favorite6', 0.4)
  const wallO = A.p('favorite6', 0.45, 0.3)
  // b0
  const whyO = A.p('blocks0', 0.35, 0, backOut) * (1 - A.p('paths0', 0.35))
  const redGlow = pulse(A.since('redundancy0'), 1.1)
  const cutK = hold(A, 'fail0', 1.2)
  const upOk = A.p('up0', 0.35, 0, backOut) * (1 - A.p('paths0', 0.35))
  const traceP = A.p('paths0', 1.0, 0, lin)
  const traceO = A.p('paths0', 0.2) * (1 - A.p('broadcast1', 0.4))
  const loopTag = A.p('loop0', 0.3) * (1 - A.p('off1', 0.35))
  const loopRect = F.trace
  // b1
  const topTxt = seq(A, [['box1', 'spanning tree: on by default'], ['off1', 'what if: spanning tree off']])
  const topO = A.p('box1', 0.3) * (1 - A.p('favorite6', 0.4))
  const whatIf = A.p('off1', 0.45) * (1 - A.p('favorite6', 0.4))
  const arpP = A.p('broadcast1', 0.6, 0, ease)
  const arpO = A.p('broadcast1', 0.2) * (1 - A.p('floods1', 0.25))
  const whoO = A.p('address1', 0.35) * (1 - A.p('ip3', 0.35))
  // the two named copies: X rides t23 first (around the loop backwards), Y rides t24 first (forwards)
  const v = 1 / 1.6
  const dOf2 = lag => {
    if (A.b < 1) return null
    if (A.b === 1) {
      if (!A.on('floods1')) return null
      return F.a * ease(A.p('cable1', 0.55, lag, lin))
    }
    if (A.b === 2) return F.a + F.half * ease(A.p('other2', 1.2, lag * 2, lin))
    if (A.b >= 3) {
      const sS = sinceX(A, 'loop', 'stops3')
      if (Number.isFinite(sS) && sS >= 0) return F.a + 2 * F.half + v * sS
      return F.a + F.half + F.half * ease(A.p('same3', 0.8, lag, lin))
    }
    return null
  }
  const dX = dOf2(0), dY = dOf2(0.15)
  const startU = { X: F.a, Y: F.half }
  const named = dX == null ? [] : [{ u: startU.X - dX, sg: -1 }, { u: startU.Y + dY, sg: 1 }]
  const copyO = A.b === 1 ? A.p('floods1', 0.3) : 1
  // b2: BldgSW floods each copy down to LabPC and up the stub (they fade at the ends)
  const sideP = A.p('floods2', 0.8, 0, ease)
  const sideO = A.b === 2 ? A.p('floods2', 0.2) * (1 - clamp((sideP - 0.75) / 0.25)) : 0
  const twoPulse = pulse(A.since('two2'), 0.9) + pulse(A.since('back2') - 0.5, 0.9)
  // b3: the TTL cards
  const ttlO = 1 - A.p('worse4', 0.4)
  const c1 = A.p('ip3', 0.35), c1P = tp(A, 'ip3', 'IP packet · TTL')
  const countP = Math.max(0.62 * A.p('ip3', 2.0, 0.4, lin), A.p('router3', 0.5, 0, lin))
  const c2 = A.p('ethernet3', 0.35), c2P = tp(A, 'ethernet3', 'Ethernet frame · no TTL field')
  const infO = A.p('forever3', 0.35, 0, backOut) * (1 - A.p('worse4', 0.4))
  const foreverGlow = pulse(A.since('forever3'), 1.2)
  // b4: more copies, the counter, the inset, the storm
  const arp2O = A.p('arp4', 0.3, 0.6)
  const arpUp = A.p('arp4', 0.6, 0, ease), arpUpO = A.p('arp4', 0.2) * (1 - A.p('arp4', 0.2, 0.6))
  const dhcpUp = A.p('dhcp4', 0.6, 0, ease), dhcpUpO = A.p('dhcp4', 0.2) * (1 - A.p('dhcp4', 0.2, 0.6))
  const d2 = Math.max(0, v * (sinceX(A, 'loop', 'arp4') - 0.6))
  const d3 = Math.max(0, v * (sinceX(A, 'loop', 'dhcp4') - 0.6))
  const more = [
    { u: F.a - d2, o: arp2O, sg: -1 }, { u: F.half + d2, o: arp2O, sg: 1 },
    { u: d3, o: A.p('dhcp4', 0.3, 0.6), sg: 1 }, { u: 1 - F.v - d3, o: A.p('dhcp4', 0.3, 0.6), sg: -1 },
  ]
  // «seconds»: more broadcasts keep arriving; in this two-cable room each one adds exactly two copies (a pair every 0.25 s)
  const flood = A.p('seconds4', 0.8)
  const sSec = Math.max(0, sinceX(A, 'loop', 'seconds4'))
  const pairs = A.on('seconds4') ? Math.floor(sSec / 0.25) + 1 : 0
  const extra = Array.from({ length: 8 }, (_, i) => ({ u: (i % 2 ? 1 : -1) * v * T + i * 0.125 + 0.06, sg: i % 2 ? 1 : -1, o: Math.floor(i / 2) < pairs ? clamp((sSec - Math.floor(i / 2) * 0.25) / 0.2) : 0 }))
  const dieGlow = pulse(A.since('die4'), 1.0)
  const storm = A.p('storm4', 0.4) * (1 - A.p('favorite6', 0.4))
  const ctr = (() => {
    if (!A.on('worse4')) return null
    const lab = P ? 'copies: ' : 'copies circling: '
    if (A.on('seconds4')) return `${lab}${6 + 2 * pairs}`
    if (A.on('dhcp4')) return `${lab}6`
    if (A.on('arp4')) return `${lab}4`
    return `${lab}2`
  })()
  const ctrO = A.p('worse4', 0.35) * (1 - A.p('storm4', 0.3))
  const insetO = A.p('three4', 0.4) * (1 - A.p('tables5', 0.4))
  const ins1 = A.p('three4', 0.8, 0.3, ease), mult = A.p('multiply4', 0.6), mult2 = A.p('multiply4', 0.6, 0.9)
  // b5: the MAC table
  const macO = A.p('tables5', 0.4, 0.3) * (1 - A.p('favorite6', 0.4))
  const rowP = tp(A, 'learns5', 'ImagingPC → ')
  const port = seq(A, [['twentythree5', 'Fa0/23'], ['twentyfour5', 'Fa0/24'], ['again5', 'Fa0/23']])
  const flapO = A.p('flapping5', 0.35) * (1 - A.p('favorite6', 0.4))
  const arriveGlow = pulse(A.since('arriving5'), 1.2)
  const dupP1 = A.p('duplicate5', 0.6, 0, ease), dupP2 = A.p('duplicate5', 0.6, 0.35, ease)
  const dupTag = A.p('duplicate5', 0.3, 1.0, backOut) * (1 - A.p('favorite6', 0.4))
  // all chips riding the loop
  // from «ARP» (b4) the storm's copies are text-less dots: many chips on one loop, and the counter names them
  const dots = A.on('arp4')
  const loopCopies = [
    ...named.map(c => ({ ...c, o: copyO * (A.b >= 6 ? 0 : 1), glow: Math.max(foreverGlow, dieGlow, A.b === 2 ? twoPulse : 0) })),
    ...more.map(c => ({ ...c, glow: dieGlow })),
    ...extra,
  ].map(c => ({ ...c, text: dots ? '' : 'copy', dir: P ? dirAt(c.u, c.sg || 1) : null }))
  // phones, from «ARP» on: the copies (all the same arrow) sit in fixed slots spread evenly round the racetrack, all running
  // the same way, so they never bunch mid-cable; a copy fades in at its slot
  const SLOT = [0, 7, 3, 10, 5, 12, 1, 8, 4, 11, 2, 9, 6, 13]
  const phoneSlots = list => list.map((c, i) => {
    const u = 0.04 - v * T * 0.8 + SLOT[i % 14] / 14
    return { ...c, u, dir: dirAt(u, -1) }
  })
  const accLab = G.access.LabPC, accImg = G.access.ImagingPC
  const legend = seq(A, [['broadcast1', '▸ copies of one ARP broadcast', 'whole'], ['worse4', '▸ broadcast copies', 'whole']])
  const legendO = A.p('broadcast1', 0.3) * (1 - A.p('favorite6', 0.3))
  return (
    <g data-obj="stp loop">
      <g opacity={pairO}>
        <SwitchPair P={P} t={T} reduced={R} links={2}
          nodes={{ LabPC: { addrO: 1 }, ImagingPC: { addrO: 1 }, BldgSW: { hi: arriveGlow * 0.8 } }}
          stub={{ o: 1, text: P ? 'to routers' : 'to NewBldg + BldgR2' }}
          trunks={P ? { t23: { o: 0 }, t24: { o: 0 } } : {
            t23: { hi: redGlow, cut: cutK, thick: flood, red: storm },
            t24: { hi: redGlow, thick: flood, red: storm },
          }}
          ports={P ? {} : { 'BldgSW.t23': {}, 'BldgSW2.t23': {}, 'BldgSW.t24': {}, 'BldgSW2.t24': {} }}
        />
        {P && (
          <g>
            <RaceTrack LG={F} hi={redGlow} cut={cutK} red={storm} thick={flood} />
            <Lt x={204} y={154} s={19} w={700} anchor="start">Fa0/23</Lt>
            <Lt x={204} y={258} s={19} w={700} anchor="start">Fa0/24</Lt>
          </g>
        )}
        {/* the what-if frame (drawn here, not by SwitchPair, so it carries no second "what if" tag: the top-lane chip says it) */}
        {whatIf > 0.001 && <rect x={F.box[0]} y={F.box[1]} width={F.box[2] - F.box[0]} height={F.box[3] - F.box[1]} rx="16" fill="none" stroke={WARN} strokeWidth="2.4" strokeDasharray="10 7" opacity={whatIf} data-obj="what if" />}
        <Trace pts={loopRect} o={traceO} p={traceP} />
        <Tag x={P ? 270 : 480} y={320} anchor="middle" text="why?" tone="neutral" o={whyO} w={800} />
        <Tag x={P ? 270 : 480} y={320} anchor="middle" text="loop" tone="warn" o={loopTag} w={800} />
        <OkDot x={P ? 460 : 790} y={P ? 360 : 380} r={11} o={upOk} />
        {/* b1: the ARP broadcast leaves ImagingPC */}
        {arpO > 0.001 && <CopyChip P={P} q={pointAlong([accImg[1], accImg[0]], arpP)} text="ARP" o={arpO} />}
        {!P && <Label x={896} y={290} anchor="end" text="who has .193?" o={whoO} p={tp(A, 'address1', 'who has .193?')} />}
        {/* b2: the side copies */}
        {sideO > 0.001 && (
          <g>
            <CopyChip P={P} q={pointAlong([accLab[0], accLab[1]], sideP)} o={sideO} />
            <CopyChip P={P} q={pointAlong([G.stub.from, G.stub.to], sideP)} o={sideO} />
          </g>
        )}
        {/* b4: the new ARP (ImagingPC) and DHCP (LabPC) broadcasts */}
        {arpUpO > 0.001 && <CopyChip P={P} q={pointAlong([accImg[1], accImg[0]], arpUp)} text="ARP" o={arpUpO} />}
        {dhcpUpO > 0.001 && <CopyChip P={P} q={pointAlong([accLab[1], accLab[0]], dhcpUp)} text="DHCP" o={dhcpUpO} />}
        {/* b5: two copies arrive at LabPC */}
        {A.b === 5 && [dupP1, dupP2].map((k, i) => k > 0.001 && <CopyChip key={`dup${i}`} P={P} q={pointAlong([accLab[0], accLab[1]], k)} o={1 - clamp((k - 0.85) / 0.15)} />)}
        <Tag x={P ? 150 : 290} y={P ? 360 : 380} anchor="middle" text="×2" tone="warn" o={dupTag} w={800} />
        {/* the copies on the loop */}
        {(P && A.on('arp4') ? phoneSlots(loopCopies) : loopCopies).map((c, i) => <CopyChip key={`c${i}`} P={P} q={at(c.u)} text={c.text} o={dflt(c.o) * pairO} glow={c.glow || 0} dir={c.dir} />)}
        {/* the arriving flash at BldgSW's link ends (b5) */}
        {arriveGlow > 0.001 && F.ends.map((q, i) => <circle key={`ar${i}`} cx={q[0]} cy={q[1]} r={12 + 6 * arriveGlow} fill={WARN} opacity={0.45 * arriveGlow} />)}
        {/* b3: TTL cards + ∞ */}
        <TtlCards P={P} o={ttlO} c1={c1} c1P={c1P} ttlHi={pulse(A.since('ttl3k1'), 1.0)} countP={countP} c2={c2} c2P={c2P} ghostX={A.p('ttl3', 0.35, 0, backOut)} />
        <Tag x={P ? 270 : 480} y={P ? 290 : 270} anchor="middle" text="∞" tone="warn" o={infO} s={22} w={900} />
        {/* b4: the counter → the storm pill */}
        {ctr && <Tag x={P ? 270 : 480} y={330} anchor="middle" text={ctr} tone="neutral" o={ctrO} w={800} mono />}
        <Tag x={P ? 270 : 480} y={330} anchor="middle" text="broadcast storm" tone="fault" o={storm} w={800} />
        {/* b4: the inset: one copy in, two out, then four */}
        {insetO > 0.001 && (() => {
          const [x0, y0, x1, y1] = P ? [24, 450, 516, 550] : [540, 464, 900, 516]
          const cy = (y0 + y1) / 2, sx = P ? 130 : 630
          const inA = [P ? 44 : 556, cy], inB = [sx - 30, cy]
          const outs = [[[sx + 30, cy - 6], [sx + (P ? 100 : 80), cy - (P ? 26 : 22)]], [[sx + 30, cy + 6], [sx + (P ? 100 : 80), cy + (P ? 26 : 22)]]]
          const nTxt = mult2 > 0.5 ? '1 → 2 → 4' : '1 → 2'
          return (
            <g opacity={insetO} data-obj="inset">
              <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill="var(--surface)" stroke={SEC} strokeWidth="2" />
              <line x1={inA[0]} y1={inA[1]} x2={inB[0]} y2={inB[1]} stroke={SEC} strokeWidth="2.6" />
              {outs.map((o2, i) => <line key={i} x1={o2[0][0]} y1={o2[0][1]} x2={o2[1][0]} y2={o2[1][1]} stroke={SEC} strokeWidth="2.6" />)}
              <Dev type="switch" x={sx} y={cy} s={0.5} reduced={R} />
              {ins1 < 0.5
                ? <circle cx={mix(inA[0], inB[0], ins1 * 2)} cy={cy} r="7" fill={PRI} opacity={clamp(ins1 * 6)} />
                : outs.map((o2, i) => <circle key={i} cx={mix(o2[0][0], o2[1][0], (ins1 - 0.5) * 2)} cy={mix(o2[0][1], o2[1][1], (ins1 - 0.5) * 2)} r="7" fill={PRI} />)}
              {mult > 0.001 && outs.map((o2, i) => <circle key={`m${i}`} cx={o2[1][0] - 4} cy={o2[1][1] + (i ? 12 : -12)} r="6" fill={PRI} opacity={mult2} />)}
              <Txt x={P ? 270 : 740} y={cy + 7} s={20} w={800} anchor="start" mono o={ins1 > 0.5 ? 1 : 0}>{nTxt}</Txt>
            </g>
          )
        })()}
        {/* b5: the MAC table */}
        <MacCard P={P} o={macO} rowO={A.p('learns5', 0.2)} rowP={rowP} port={port.text} portP={port.p} portWarn={port.k === 'twentyfour5' || port.k === 'again5' ? 1 : 0} />
        <Label x={P ? 270 : 460} y={P ? 524 : 494} anchor={P ? 'middle' : 'start'} text="MAC flapping" o={flapO} p={tp(A, 'flapping5', 'MAC flapping')} fill={WARN} s={P ? 19 : 20} w={800} />
        {/* phone legend */}
        {P && legend.text && (
          <g opacity={legendO}>
            <Txt x={270} y={600} s={19} w={700}>{legend.text}</Txt>
            <Txt x={270} y={624} s={19} w={700} o={whoO}>(who has .193?)</Txt>
          </g>
        )}
      </g>
      <TopTag P={P} text={topTxt.text} p={topTxt.p} o={topO} tone={topTxt.k === 'off1' ? 'warn' : 'neutral'} />
      {/* b6: the wall loop */}
      <WallLoop P={P} t={T} reduced={R} o={wallO} cableP={A.p('patch6', 0.8, 0, ease)} stp={{ text: 'spanning tree: off', o: A.p('off6', 0.35), p: tp(A, 'off6', 'spanning tree: off'), warn: 1 }} frozen={A.p('freezes6', 0.35, 0, backOut)} storm={A.p('storm6', 0.3)} />
    </g>
  )
}

// ====================================================================================================================
// 6 · stp — Spanning tree's answer (`stp-answer`)
// ====================================================================================================================
// a text that appends on a second cue: the typed length runs from the first text's length to the full one
const appendP = (A, key, base, full, rate = 24) => (base.length + (full.length - base.length) * tp(A, key, full.slice(base.length), 0, rate)) / full.length
function StpAnswer({ A, P }) {
  const R = A.reduced
  const T = sceneT(A, 'stp')
  const G = pairGeo(P, 'p2')
  const C = cityGeo(P)
  const ease = easeInOut
  const cx = P ? 270 : 480
  // ---- the pair leaves on b3 «picture», returns on b5 «idle» (A8: +0.3 s)
  const pairO = (1 - A.p('picture3', 0.4)) + A.p('idle5', 0.45, 0.3)
  const cityO = A.p('picture3', 0.45, 0.3) * (1 - A.p('idle5', 0.4))
  // b0
  const top = (() => {
    if (A.on('units2')) return { text: 'BPDU = bridge protocol data unit', p: tp(A, 'units2', 'BPDU = bridge protocol data unit') }
    if (A.on('eight0')) return { text: 'STP · spanning tree · 802.1D', p: appendP(A, 'eight0', 'STP · spanning tree', 'STP · spanning tree · 802.1D') }
    return { text: 'STP · spanning tree', p: tp(A, 'fix0', 'STP · spanning tree') }
  })()
  const topO = A.p('fix0', 0.3) * (1 - A.p('picture3', 0.4))
  const redGlow = pulse(A.since('redundant0'), 1.1)
  // the blocked state of t24 (b0 «block» on; b1 «spare» lifts it for 1.2 s while t23 is cut)
  const sSp = sinceX(A, 'stp', 'spare1')
  const fwdWin = Number.isFinite(sSp) && sSp >= 0 && sSp < 1.6 ? clamp(sSp / 0.35) * clamp((1.6 - sSp) / 0.35) : 0
  const blocked = A.p('block0', 0.4) * (1 - fwdWin)
  const sFa = sinceX(A, 'stp', 'fails1')
  const cutK = Number.isFinite(sFa) && sFa >= 0 ? clamp(sFa / 0.3) * (Number.isFinite(sSp) && sSp >= 0 ? clamp((1.6 - sSp) / 0.35) : 1) : 0
  const pathP = A.p('one0', 0.8, 0, lin)
  const pathO = A.p('one0', 0.2) * (1 - A.p('shut1', 0.35))
  const treeTag = A.p('tree0', 0.35) * (1 - A.p('shut1', 0.35))
  // b1
  const shutO = A.p('shut1', 0.35) * (1 - A.p('connected1', 0.35))
  const shutX = A.p('shut1', 0.3, 0.5, backOut)
  const linkTag = (() => {
    if (fwdWin > 0.5) return { text: 'forwarding', k: 'fwd' }
    return { text: P ? 'link up' : 'link up · hears BPDUs', k: 'up' }
  })()
  const linkTagO = A.p('connected1', 0.35) * (1 - A.p('bpdus2', 0.35))
  const dataP = A.p('user1', 1.0, 0, ease)
  const dataO = A.p('user1', 0.2) * (1 - A.p('fails1', 0.3))
  // b2: BPDUs every 2 s: t23 both ways, t24 only from BldgSW's side, stopping at the ✕
  const sB = A.since('bpdus2')
  const bpduOn = A.b === 2 && sB >= 0
  const bp = bpduOn ? ((sB % 2) + 2) % 2 : 0
  const bpU = clamp(bp / 1.1), bpO = bpduOn ? clamp(bp / 0.15) * clamp((1.6 - bp) / 0.3) : 0
  const everyO = A.p('seconds2', 0.35) * (1 - A.p('picture3', 0.4))
  const bridgeO = A.p('switch2', 0.35)
  // b3–b5: the city
  const bars = [0, 1, 2, 3].map(i => A.p('closes3', 0.3, i * 0.2, backOut))
  const routeHi = A.p('route3', 0.5) * (1 - A.p('center3', 0.5, 0.6))
  const centreHi = Math.max(pulse(A.since('center3'), 1.1), pulse(A.since('around4'), 1.1), A.p('open5', 0.1) * 0)
  const throughP = A.p('through3', 0.8, 0, lin)
  const throughO = A.p('through3', 0.2) * (1 - A.p('switch4', 0.4))
  const radialPulse = A.b === 3 ? A.p('route3', 1.0, 0, lin) : A.b === 4 ? A.p('around4', 1.0, 0.2, lin) : 0
  const accident = A.p('accident4', 0.35, 0, backOut)
  const detourP = A.p('accident4', 0.8, 0.5, lin)
  const cars = A.p('open5', 0.5)
  const lift = { bottom: Math.max(A.p('accident4', 0.4, 0.2), cars), top: cars, left: cars, right: cars }
  const tagOf = (key, text) => ({ o: A.p(key, 0.3), p: tp(A, key, text), hi: P ? pulse(A.since(key), 1.2) : 0 })
  const tags = {
    root: tagOf('root4', CITY_TAGS.root), port: tagOf('road4', CITY_TAGS.port), blocked: tagOf('barricades4', CITY_TAGS.blocked),
    unblocked: { o: A.p('unblock4', 0.3) }, breaks: { o: A.p('breaks5', 0.35), p: tp(A, 'breaks5', CITY_TAGS.breaks) },
  }
  const B = C.blocks
  const throughPts = [B.TL, C.radial.TL[0], C.radial.TL[1], C.c, C.radial.BR[1], C.radial.BR[0], B.BR]
  const detourPts = [B.BL, C.ring.bottom[0], C.ring.bottom[1], B.BR, C.radial.BR[0], C.radial.BR[1], C.c]
  // phone list: the element named on each line glows as it types
  const pTypeHi = k => (P ? pulse(A.since(k), 1.2) : 0)
  // b5: the pair returns with the idle cable
  const idleO = A.p('idle5', 0.35, 0.3)
  const laterO = A.p('aggregation5', 0.35)
  return (
    <g data-obj="stp answer">
      <g opacity={clamp(pairO)}>
        <SwitchPair P={P} t={T} reduced={R} links={2}
          nodes={{ LabPC: { addrO: 1 }, ImagingPC: { addrO: 1 }, BldgSW: { sub: 'bridge', subO: bridgeO }, BldgSW2: { sub: 'bridge', subO: bridgeO } }}
          stub={{ o: 1, text: P ? 'to routers' : 'to NewBldg + BldgR2' }}
          trunks={{ t23: { hi: redGlow, cut: cutK }, t24: { hi: redGlow + pulse(A.since('connected1'), 1.0), blocked, blockAt: BLOCK_AT(P) } }}
          ports={{ 'BldgSW.t23': {}, 'BldgSW2.t23': {}, 'BldgSW.t24': {}, 'BldgSW2.t24': {} }}
          traces={[{ via: ['ImagingPC', 'BldgSW2', 'BldgSW', 'LabPC'], link: 't23', o: pathO, p: pathP, tone: 'ok' }]}
          flows={[
            ...(dataO > 0.001 ? [{ link: 't24', dir: 1, text: 'data', p: Math.min(0.82, dataP * 0.82), o: dataO }] : []),
            ...(bpduOn ? [
              { link: 't23', dir: 1, text: 'BPDU', p: bpU, o: bpO },
              { link: 't23', dir: -1, text: 'BPDU', p: clamp((bp - 0.55) / 1.1), o: bp > 0.55 ? clamp((bp - 0.55) / 0.15) * clamp((2.15 - bp) / 0.3) : 0 },
              { link: 't24', dir: 1, text: 'BPDU', p: Math.min(0.82, bpU * 0.82), o: bpO },
            ] : []),
          ]}
          bundle={{ o: 0.5 * laterO, p: A.p('aggregation5', 0.6) }}
        />
        <OkDot x={G.nodes.LabPC.x + (P ? 30 : 42)} y={G.nodes.LabPC.y - (P ? 22 : 26)} r={10} o={pathO * clamp(pathP * 3 - 2)} />
        <Tag x={cx} y={320} anchor="middle" text="1 path · no loops" tone="neutral" o={treeTag} p={tp(A, 'tree0', '1 path · no loops')} w={800} />
        {shutO > 0.001 && (
          <g opacity={shutO}>
            <Tag x={P ? 370 : 700} y={306} anchor="end" text="shut down?" tone="soft" dash />
            <XBadge x={(P ? 370 : 700) - boldW('shut down?') - 38} y={306} s={0.55} o={shutX} tone="neutral" />
          </g>
        )}
        {linkTagO > 0.001 && (
          <g opacity={linkTagO}>
            <Tag x={P ? 370 : 700} y={P ? 330 : 344} anchor="end" text={linkTag.text} tone={linkTag.k === 'fwd' ? 'ok' : 'neutral'} w={800} p={linkTag.k === 'up' ? tp(A, 'connected1', linkTag.text) : 1} />
            {P && linkTag.k === 'up' && <Txt x={370} y={366} s={19} w={700} anchor="end" o={A.p('connected1', 0.3, 0.4)}>hears BPDUs</Txt>}
          </g>
        )}
        <Tag x={cx} y={320} anchor="middle" text="every 2 s" tone="neutral" o={everyO * (1 - A.p('picture3', 0.4))} w={800} />
        <Tag x={cx} y={306} anchor="middle" text="idle" tone="neutral" o={idleO} w={800} />
        <Tag x={cx} y={346} anchor="middle" text="later today" tone="soft" dash o={laterO} w={800} />
      </g>
      <TopTag P={P} text={top.text} p={top.p} o={topO} />
      <CityTree P={P} t={T} reduced={R} o={cityO} centreHi={Math.max(centreHi, pTypeHi('root4'))}
        line2={A.p('switch4', 0.4)} radial={{ TL: { hi: Math.max(routeHi, pulse(A.since('road4'), 1.4)) }, TR: { hi: routeHi }, BL: { hi: routeHi, cut: accident }, BR: { hi: routeHi } }}
        radialPulse={radialPulse} bars={bars} lift={lift} cars={cars}
        traces={[{ pts: throughPts, o: throughO, p: throughP }, { pts: detourPts, o: A.p('accident4', 0.2, 0.5) * (1 - A.p('breaks5', 0.4)), p: detourP }]}
        tags={tags} />
    </g>
  )
}

// ====================================================================================================================
// 7 · bridge-id — The bridge ID (`bridge-id`)
// ====================================================================================================================
// a tiny three-node tree glyph (the per-VLAN trees)
function TreeGlyph({ x, y, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <path d="M 0 -7 L -8 6 M 0 -7 L 8 6" stroke={SEC} strokeWidth="2" />
      {[[0, -7], [-8, 6], [8, 6]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="3.5" fill={SEC} />)}
    </g>
  )
}
const OLD1 = 'oldest switch ≈ lowest MAC (usually)'
function BridgeId({ A, P }) {
  const G = bidGeo(P)
  const cxm = P ? 270 : 480
  // b0
  const solid = A.p('bridge0', 0.5)
  const outGlow = pulse(A.since('hardest0'), 1.2)
  const threeO = A.p('three0', 0.35) * (1 - A.p('four0', 0.35))
  const partHi = [pulse(A.since('triangle0'), 1.1), pulse(A.since('slower0'), 1.1), pulse(A.since('room0'), 1.1)]
  const railO = A.p('four0', 0.4)
  const railGlow = i => Math.max(pulse(A.since('numbers0') - i * 0.15, 0.7), pulse(A.since('through0'), 1.0), i === 0 ? pulse(A.since('minutes6'), 1.2) : 0)
  const bidTag = A.p('bridge0', 0.35) * (P ? 1 - A.p('two1', 0.35) : 1)
  const lowerO = A.p('lower0', 0.35)
  // b1
  const split = P ? A.p('two1', 0.6, 0, easeInOut) : (A.on('two1') ? A.p('two1', 0.8, 0, lin) : 0)
  const priO = A.p('priority1', 0.4), macO = A.p('mac1', 0.4)
  const priLabelText = A.on('sixteen2') ? 'priority · 16 bits' : 'priority'
  const priLabelP = A.on('sixteen2') ? appendP(A, 'sixteen2', 'priority', 'priority · 16 bits') : tp(A, 'priority1', 'priority')
  const macLabel = (() => {
    if (P && A.on('mac6')) return { text: 'MAC · lower MAC wins a tie', p: tp(A, 'mac6', 'MAC · lower MAC wins a tie') }
    if (A.on('fortyeight1')) return { text: 'MAC address · 48 bits', p: appendP(A, 'fortyeight1', 'MAC address', 'MAC address · 48 bits') }
    return { text: 'MAC address', p: tp(A, 'mac1', 'MAC address') }
  })()
  const priVal = { text: '32768', p: tp(A, 'thirtytwo1', '32768'), o: A.p('thirtytwo1', 0.2) }
  const macVal = { text: 'e.g. 0000.0c11.1111', p: tp(A, 'mac1', 'e.g. 0000.0c11.1111', 0.2), o: A.p('mac1', 0.2, 0.2) }
  const priHi = Math.max(outGlow, pulse(A.since('strange2'), 1.2))
  const macHi = Math.max(outGlow, pulse(A.since('burned1'), 1.2), pulse(A.since('mac6'), 1.2))
  // b2
  const treesO = A.p('separate2', 0.4) * (1 - A.p('sixteen2', 0.35))
  const capO = A.p('own2', 0.35) * (1 - A.p('sixteen2', 0.35))
  const cellsO = A.p('sixteen2', 0.4, 0.3)
  const guides = A.p('sixteen2', 0.6, 0, lin)
  const vlanHi = Math.max(pulse(A.since('twelve2'), 1.4), pulse(A.since('twelve3'), 1.0))
  const vlanBr = A.p('twelve2', 0.4)
  const vlanLabel = A.on('extended3')
    ? { text: P ? 'VLAN number · extended system ID' : 'VLAN number · extended system ID', p: appendP(A, 'extended3', 'VLAN number', 'VLAN number · extended system ID') }
    : { text: 'VLAN number', p: tp(A, 'number2', 'VLAN number') }
  const vlanLabelO = A.p('number2', 0.3)
  // b3
  const cbO = A.p('tag3', 0.35) * (1 - A.p('steps4', 0.35))
  // b4
  const topHi = pulse(A.since('top4'), 1.4)
  const youBr = A.p('top4', 0.4)
  const places = { o: [A.p('thirtytwo4', 0.3), A.p('sixteen4', 0.3), A.p('eight4', 0.3), A.p('ninetysix4', 0.3)] }
  const half = A.p('half4', 0.35) * (1 - A.p('sixteen4', 0.35, 0.6))
  const ladP = A.p('steps4', 0.8, 0, lin)
  const ticks = Array.from({ length: 16 }, (_, i) => Math.max(pulse(A.since('type4') - i * 0.04, 0.5), i === 1 ? pulse(A.since('step4'), 1.2) : 0))
  const memK = A.p('memorize4', 0.4)
  const labelHi = { 1: Math.max(pulse(A.since('step4'), 1.2), memK), 8: memK }
  const plus = { o: A.p('step4', 0.35), hi: pulse(A.since('stepb4'), 1.0) }
  // b5
  const vlanBits = '000000011110'.split('')
  const vp = A.p('thirty5', 0.8, 0, lin)
  const vlan = vlanBits.map((bit, i) => (A.on('thirty5') && (11 - i) / 12 < vp + 0.001 ? bit : null))
  const dp = A.p('default5', 0.4, 0, lin)
  const top = ['1', '0', '0', '0'].map((bit, i) => (A.on('default5') && i / 4 < dp + 0.001 ? bit : null))
  const eq30 = A.p('thirty5', 0.35, 0.6)
  const sumText = A.on('gives5') ? '32768 + 30 = 32798' : '32768 + 30'
  const sumP = A.on('gives5') ? appendP(A, 'gives5', '32768 + 30', '32768 + 30 = 32798') : tp(A, 'plus5', '32768 + 30')
  const sumO = A.p('plus5', 0.3) * (1 - A.p('oldest6', 0.35))
  const chipHi = pulse(A.since('box6'), 1.2)
  const chip1 = A.p('bldgsw5', 0.35, 0, backOut), chip2 = A.p('bldgsw25', 0.35, 0, backOut)
  const labO = A.p('lab5', 0.35) * (1 - A.p('tie6', 0.35))
  // b6
  const eqO = A.p('tie6', 0.35, 0, backOut) * (1 - A.p('oldest6', 0.35))
  const tieTag = A.p('mac6', 0.35)
  const dflMark = A.p('same6', 0.35)
  const oldO = A.p('oldest6', 0.35, 0.2)
  const oldHi = pulse(A.since('thought6'), 1.2)
  const old2 = A.p('older6', 0.3)
  // the three-part tag
  const parts3 = ['triangle', 'slower link', 'imaging room']
  const threeTag = (() => {
    if (threeO <= 0.001) return null
    const sep = ' · '
    if (P) {
      // phones: the three items stacked, one per line (1 · 2 · 3), each glowing on its word
      const W = Math.max(...parts3.map(t => boldW(`3 · ${t}`, 19))) + 36
      return (
        <g opacity={threeO}>
          <rect x={270 - W / 2} y={282} width={W} height={92} rx="14" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />
          {parts3.map((t, i) => {
            const text = `${i + 1} · ${t}`, tw = boldW(text, 19), y = 306 + i * 28
            return <g key={i}>{partHi[i] > 0.001 && glowBox(270 - tw / 2 - 2, y - 18, tw + 4, 24, partHi[i], 5)}<Txt x={270} y={y} s={19} w={800}>{text}</Txt></g>
          })}
        </g>
      )
    }
    const list = [parts3[0], sep, parts3[1], sep, parts3[2]]
    const w = boldW(list.join(''), 20)
    let x = 480 - w / 2
    return (
      <g opacity={threeO}>
        <rect x={480 - w / 2 - 16} y={300} width={w + 32} height={34} rx="17" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" />
        {list.map((t, i) => {
          const tw = boldW(t, 20), x0 = x
          x += tw
          const k = i % 2 ? 0 : partHi[i / 2]
          return <g key={i}>{k > 0.001 && glowBox(x0 - 2, 305, tw + 4, 24, k, 5)}<Txt x={x0} y={324} s={20} w={800} anchor="start">{t}</Txt></g>
        })}
      </g>
    )
  })()
  return (
    <g data-obj="bridge id scene">
      <StepsRail P={P} o={railO} chips={[0, 1, 2, 3].map(i => ({ glow: railGlow(i) }))} />
      <BridgeIdBar P={P} barO={1} solid={solid} split={split} priO={priO} macO={macO} priHi={priHi} macHi={macHi}
        priLabel={{ text: priLabelText, p: priLabelP, o: A.p('priority1', 0.3) }}
        macLabel={{ text: macLabel.text, p: macLabel.p, o: A.p('mac1', 0.3) }}
        priVal={priVal} macVal={macVal} lock={A.p('burned1', 0.35, 0, backOut)} guides={guides} macDim={A.p('sixteen2', 0.4) * (1 - A.p('mac6', 0.4))}
        cells={{ o: cellsO, top, vlan, topHi, vlanHi }} places={places} half={half}
        brackets={{ you: { o: youBr, hi: topHi }, vlan: { o: vlanBr, label: vlanLabel.text, labelP: vlanLabel.p, labelO: vlanLabelO, labelHi: pulse(A.since('vlan3'), 1.1) } }} />
      {threeTag}
      {/* b0's tags over the bar */}
      {P
        ? (
          <g opacity={bidTag}>
            <Txt x={24} y={112} s={19} w={800} anchor="start">{typ('bridge ID · ', tp(A, 'bridge0', 'bridge ID · '))}</Txt>
            {glowBox(24 + boldW('bridge ID · ', 19), 95, boldW('lower wins', 19), 22, pulse(A.since('lower0'), 1.2), 5)}
            <Txt x={24 + boldW('bridge ID · ', 19) * 0.93} y={112} s={19} w={800} anchor="start" o={lowerO}>lower wins</Txt>
          </g>
        )
        : (
          <g>
            {/* one title, left-aligned over the bar (never under the step slots, which would read as step names) */}
            {glowBox(60 + boldW('bridge ID ', 20) * 0.9, 64, boldW('· lower wins', 20) * 0.95, 24, pulse(A.since('lower0'), 1.2), 5)}
            <text x={60} y={82} fontSize="20" fontWeight="800" fill={PRI} opacity={bidTag} xmlSpace="preserve">
              {typ('bridge ID', tp(A, 'bridge0', 'bridge ID'))}<tspan opacity={lowerO}>{typ(' · lower wins', tp(A, 'lower0', ' · lower wins'))}</tspan>
            </text>
          </g>
        )}
      {/* b2: one tree per VLAN */}
      {treesO > 0.001 && G.trees.map(([x, y], i) => (
        <g key={i} opacity={treesO * A.p('separate2', 0.3, i * 0.2)}>
          <TreeGlyph x={x - 40} y={y - 6} />
          <Txt x={x - 26} y={y} s={19} w={700} anchor="start">{`VLAN ${(i + 1) * 10}`}</Txt>
        </g>
      ))}
      <Txt x={G.treeCap[0]} y={G.treeCap[1]} s={19} w={700} o={capO}>{typ('each tree: its own bridge ID', tp(A, 'own2', 'each tree: its own bridge ID'))}</Txt>
      {/* b3: the callback chip */}
      <Tag x={G.cb[0]} y={G.cb[1]} anchor="middle" text="Part 1: 802.1Q VID · 12 bits" o={cbO} p={tp(A, 'tag3', 'Part 1: 802.1Q VID · 12 bits')} tone="soft" w={800} />
      {/* b4: the ladder */}
      <PriorityLadder P={P} o={A.p('steps4', 0.3)} p={ladP} ticks={ticks} labelHi={labelHi} plus={plus} markers={[{ i: 8, text: 'default', o: dflMark }]} />
      {/* b5: = 30, the sum, the chips */}
      <Label x={G.eq30[0]} y={G.eq30[1]} anchor={G.eq30[2]} text="= 30" o={eq30} s={20} w={800} />
      {sumO > 0.001 && <Txt x={G.sum[0]} y={G.sum[1]} s={P ? 20 : 22} w={800} mono o={sumO}>{typ(sumText, sumP)}</Txt>}
      <Tag x={G.chips[0][0]} y={G.chips[0][1]} anchor="middle" text="BldgSW 32798" tone="neutral" o={chip1} hi={chipHi} w={800} />
      <Tag x={G.chips[1][0]} y={G.chips[1][1]} anchor="middle" text="BldgSW2 32798" tone="neutral" o={chip2} hi={chipHi} w={800} />
      <Txt x={G.labTag[0]} y={G.labTag[1] + (P ? 0 : 7)} s={19} w={700} fill={SEC} o={labO}>Lab 30 · step 2</Txt>
      {/* b6: the tie */}
      <Txt x={G.eq[0]} y={G.eq[1] + 9} s={28} w={900} fill={WARN} o={eqO}>=</Txt>
      {!P && <Label x={G.tieTag[0]} y={G.tieTag[1]} anchor="end" text="tie → lower MAC wins" o={tieTag} p={tp(A, 'mac6', 'tie → lower MAC wins')} s={20} w={800} />}
      {/* (the narration hedges, so the label does too) desktop: one line, the guard appended on «older»; phones: two lines */}
      {P
        ? (
          <g>
            <Label x={G.oldTag[0]} y={G.oldTag[1]} anchor="middle" text={OLD1} o={oldO} p={tp(A, 'oldest6', OLD1, 0.2)} hi={oldHi} s={19} w={800} />
            <Label x={G.oldTag2[0]} y={G.oldTag2[1]} anchor="middle" text="(not: first powered on)" o={old2} p={tp(A, 'older6', '(not: first powered on)')} fill={SEC} />
          </g>
        )
        : (
          <g>
            <Label x={G.oldTag[0]} y={G.oldTag[1]} anchor="middle" text={A.on('older6') ? `${OLD1} · not first powered on` : OLD1} o={oldO} p={A.on('older6') ? appendP(A, 'older6', OLD1, `${OLD1} · not first powered on`) : tp(A, 'oldest6', OLD1, 0.2)} hi={oldHi} s={20} w={800} />
          </g>
        )}
    </g>
  )
}

// ====================================================================================================================
// 8 · election — Four steps on a triangle (`stp-election-tri`)
// ====================================================================================================================
// the sum lane lines: desktop SW2's at x 40 / SW3's at x 712 (y 290 / 320); phone the lower band (x 24, y 560 / 596)
function SumLines({ P, side, lines = [], o = 1, hi = 0 }) {
  if (o <= 0.001) return null
  const G = triGeo(P)
  const x = P ? G.sum.x : (side === 'SW3' ? G.sumR.x : G.sumL.x)
  // phones: SW2's two lines, then SW3's under them (both stay); desktop: SW3's lane at 19 units so it ends before x 912
  const ys = P ? (side === 'SW3' ? G.sum.y3 : G.sum.y) : (side === 'SW3' ? G.sumR.y : G.sumL.y)
  return (
    <g opacity={o} data-obj="sums">
      {lines.map((l, i) => l && dflt(l.o) > 0.001 && <Label key={i} x={x} y={ys[i]} text={l.text} o={dflt(l.o)} p={dflt(l.p)} fill={l.ok ? OK : WARN} hi={hi} s={P || side === 'SW3' ? 19 : 20} w={800} />)}
    </g>
  )
}
const COST_STRIP = '10M·100 · 100M·19 · 1G·4 · 10G·2'
const STRIP_Y = 528
function CostStrip({ o = 1, hi = 0, hiSeg = 0 }) {
  if (o <= 0.001) return null
  const segs = COST_STRIP.split(' · ')
  const w = boldW(COST_STRIP, 19) * 0.93
  const gap = boldW(' · ', 19) * 0.93
  const xs = segs.map((_, i) => 270 - w / 2 + segs.slice(0, i).reduce((a, sg) => a + boldW(sg, 19) * 0.93 + gap, 0))
  return (
    <g opacity={o} data-obj="cost strip">
      {glowBox(270 - w / 2 - 6, STRIP_Y - 17, w + 12, 24, hi, 6)}
      {segs.map((sg, i) => {
        const tw = boldW(sg, 19) * 0.93, x0 = xs[i]
        return (
          <g key={i}>
            {i === 1 && glowBox(x0 - 3, STRIP_Y - 17, tw + 6, 24, hiSeg, 5)}
            <Txt x={x0} y={STRIP_Y} s={19} w={800} anchor="start" fill={i === 1 && hiSeg > 0.5 ? WARN : PRI}>{sg}</Txt>
            {i < segs.length - 1 && <Txt x={x0 + tw + gap / 2} y={STRIP_Y} s={19} w={800} fill={SEC}>·</Txt>}
          </g>
        )
      })}
    </g>
  )
}
// a tag whose text holds arrows (np-2-1d Tag's width estimate counts "→" too narrow)
function ArrowTag({ x, y, text, o = 1, p = 1, tone = 'ok' }) {
  if (o <= 0.001) return null
  const n = (String(text).match(/→/g) || []).length
  const W = boldW(text, 19) + 28 + 12 * n, H = 32
  const c = tone === 'ok' ? OK : tone === 'warn' ? WARN : PRI
  return (
    <g opacity={o} data-obj="tag">
      <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx={H / 2} fill="var(--surface)" stroke={c} strokeWidth="2.2" />
      <Txt x={x} y={y + 7} s={19} w={800}>{typ(text, p)}</Txt>
    </g>
  )
}
// a small tag at a point (centre), used for "+4", "4", "8", "=", "?"-retypes
const PointTag = ({ q, text, o = 1, p = 1, tone = 'neutral', hi = 0 }) => (q ? <Tag x={q[0]} y={q[1]} anchor="middle" text={text} o={o} p={p} tone={tone} hi={hi} w={800} /> : null)
function ElectionScene({ A, P }) {
  const R = A.reduced
  const T = sceneT(A, 'election')
  const G = triGeo(P)
  const ease = easeInOut
  const mid = k => { const [a, b] = G.centre[k]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }
  // ---- StepsRail
  const rail = [
    { lit: A.p('one3', 0.4), done: A.p('two4', 0.3) },
    { lit: A.p('two4', 0.4), done: A.p('three6', 0.3) },
    { lit: A.p('three6', 0.4), done: A.p('four8', 0.3) },
    { lit: A.p('four8', 0.4) },
  ]
  // ---- b0
  const exampleO = A.p('example0', 0.35) * (1 - A.p('speed4', 0.35))
  const linkHi = k => Math.max(pulse(A.since('triangle0') - k * 0.35, 0.8), P ? pulse(A.since('example0'), 1.1) : 0)
  const speedO = A.p('gigabit0', 0.35) * (1 - A.p('four4', 0.35))
  const pSpeedO = A.p('gigabit0', 0.35) * (1 - A.p('claims1', 0.35))
  const priP = tp(A, 'thirtytwo0', '32769')
  const priHi = Math.max(pulse(A.since('one0'), 1.2), pulse(A.since('tie3'), 1.4), pulse(A.since('lower7'), 1.2))
  const plusOneO = A.p('one0', 0.35, 0.3) * (1 - A.p('agree1', 0.35))
  // ---- b1
  const swHi = Math.max(pulse(A.since('agree1'), 1.1))
  const claimO = A.p('claims1', 0.35) * (1 - A.p('one3', 0.35))
  const claimTxt = id => {
    if (A.on('agrees2')) return { text: 'root: SW1', p: 1 }
    if (id !== 'SW1' && A.on('accepts2')) return { text: 'root: SW1', p: tp(A, 'accepts2', 'root: SW1') }
    return { text: 'I’m root', p: tp(A, 'claims1', 'I’m root') }
  }
  const claimHi = pulse(A.since('agrees2'), 1.2)
  // the BPDUs: b1 one per switch to its link's middle; b2 SW1's two chips reach SW2 and SW3, then SW2 ⇄ SW3
  const b1Run = A.p('bpdus1', 0.8, 0, ease)
  const b1O = A.p('bpdus1', 0.2) * (1 - A.p('lower2', 0.3))
  const part1 = A.on('believes1') ? typ('root: me', tp(A, 'believes1', 'root: me')) : ''
  const part2 = A.on('cost1') ? typ('cost 0', tp(A, 'cost1', 'cost 0')) : ''
  const sw1Run = A.p('lower2', 0.8, 0.1, ease)
  const sw1O = A.p('lower2', 0.2, 0.1) * (1 - clamp((sw1Run - 0.85) / 0.15))
  const pass = A.p('passes2', 1.0, 0, ease)
  const passO = A.p('passes2', 0.2) * (1 - clamp((pass - 0.85) / 0.15))
  const bpdus = [
    { link: 's13', from: 'SW1', u: 0.5 * b1Run, o: b1O, parts: [part1, part2] },
    { link: 's12', from: 'SW2', u: 0.5 * b1Run, o: b1O, parts: [part1, part2] },
    { link: 's23', from: 'SW3', u: 0.5 * b1Run, o: b1O, parts: [part1, part2] },
    { link: 's12', from: 'SW1', u: sw1Run, o: sw1O, parts: ['root SW1', 'cost 0'] },
    { link: 's13', from: 'SW1', u: sw1Run, o: sw1O, parts: ['root SW1', 'cost 0'] },
    { link: 's23', from: 'SW2', u: pass * 0.92, o: passO, parts: ['root SW1', 'cost 4'], lane: P ? -21 : -26 },
    { link: 's23', from: 'SW3', u: clamp(pass * 0.92 - 0.0), o: 0, parts: ['root SW1', 'cost 4'] },
  ]
  // (the SW3 → SW2 chip runs half a lap behind, A7, so the two never sit at the same x)
  const pass2 = A.p('passes2', 1.0, 0.5, ease)
  bpdus[6] = { link: 's23', from: 'SW3', u: pass2 * 0.92, o: A.p('passes2', 0.2, 0.5) * (1 - clamp((pass2 - 0.85) / 0.15)), parts: ['root SW1', 'cost 4'] }
  const distO = A.p('distance1', 0.35) * (1 - A.p('lower2', 0.35))
  const closerO = A.p('closer1', 0.35) * (1 - A.p('lower2', 0.35))
  // ---- b2
  const macO = A.p('lower2', 0.3, 0.7), macP = tp(A, 'lower2', '…11.1111', 0.7)
  const ringO = A.p('lower2', 0.35, 1.2) * (1 - A.p('two4', 0.35))
  const ringOk = A.p('low3', 0.35, 0, backOut) * (1 - A.p('two4', 0.35))
  const lowestO = A.p('lower2', 0.35, 1.2) * (1 - A.p('two4', 0.35))
  const plus4 = hold(A, 'adds2', 2.4)
  const plus4At = P ? [[151, 348], [389, 348]] : [[347, 318], [613, 318]]
  // ---- b3
  const eq3O = A.p('tie3', 0.35, 0, backOut) * (1 - A.p('low3', 0.35))
  const macHi = Math.max(pulse(A.since('decide3'), 1.3), pulse(A.since('lower7'), 1.2))
  const rootO = A.p('root3', 0.35, 0, backOut)
  const rootHi = Math.max(pulse(A.since('center3'), 1.2), pulse(A.since('rootb6'), 1.1))
  const cost0O = A.p('center3', 0.35)
  const measured = A.p('measured3', 0.6, 0, lin) * (A.b === 3 ? 1 : 0)
  // ---- b4
  // phones: the 2 × 2 grid folds on «direct» and the costs stay on as one strip under the step chips (into slow-link)
  const tableO = P ? A.p('speed4', 0.35) * (1 - A.p('direct5', 0.35)) : A.p('speed4', 0.35)
  const stripO = P ? A.p('direct5', 0.35, 0.2) : 0
  const rows = [A.p('hundred4', 0.3), A.p('nineteen4', 0.3), A.p('gigabit4', 0.3), A.p('ten4', 0.3)]
  const row3Hi = pulse(A.since('four4'), 1.3)
  const tableHi = Math.max(pulse(A.since('short5'), 1.3), P ? pulse(A.since('bigger5'), 1.1) : 0)
  const costO = A.p('four4', 0.35, 0, backOut)
  const cheapHi = pulse(A.since('cheapest4'), 1.1)
  // ---- b5
  const tr1P = A.p('direct5', 0.8, 0, lin), tr2P = A.p('round5', 0.8, 0, lin)
  const won = A.p('cheaper5', 0.35)
  const reset6 = A.p('three6', 0.35)
  // (on «round» only the round path is lit; the direct one comes back, solid, on «cheaper»)
  const tr1O = A.p('direct5', 0.2) * (1 - reset6) * (1 - A.p('sw3b5', 0.35)) * (1 - 0.85 * A.p('round5', 0.3) * (1 - A.p('cheaper5', 0.3)))
  const tr2O = A.p('round5', 0.2) * (1 - won)
  const sum2 = [
    { text: P ? 'SW2 direct: 4' : 'direct: 4', p: tp(A, 'direct5', P ? 'SW2 direct: 4' : 'direct: 4'), o: A.p('direct5', 0.3) },
    { text: P ? 'via SW3: 4 + 4 = 8' : 'via SW3: 4 + 4 = 8', p: tp(A, 'eight5', 'via SW3: 4 + 4 = 8'), o: A.p('eight5', 0.3) },
  ]
  if (won > 0.5) sum2[0].ok = 1
  const sum3 = [
    { text: P ? 'SW3 direct: 4' : 'direct: 4', p: tp(A, 'sw3b5', P ? 'SW3 direct: 4' : 'direct: 4'), o: A.p('sw3b5', 0.3), ok: 1 },
    { text: 'via SW2: 4 + 4 = 8', p: tp(A, 'sw3b5', 'via SW2: 4 + 4 = 8', 0.5), o: A.p('sw3b5', 0.3, 0.5) },
  ]
  // both sides' sums stay until step three (phones: SW2's two lines, SW3's under them)
  const sum2O = 1 - reset6
  const sum3O = 1 - reset6
  const biggerO = A.p('bigger5', 0.35) * (1 - reset6)
  // ---- roles
  const roles = {}
  if (A.on('faces5')) roles['SW2.s12'] = { text: 'root port', o: A.p('faces5', 0.35), p: tp(A, 'faces5', 'root port'), hi: pulse(A.since('forwards5'), 1.1) }
  if (A.on('sw3b5')) roles['SW3.s13'] = { text: 'root port', o: A.p('sw3b5', 0.35, 0.6), p: tp(A, 'sw3b5', 'root port', 0.6) }
  if (!P && A.on('done6')) { roles['SW1.s12'] = { text: 'designated', o: A.p('done6', 0.35), p: tp(A, 'done6', 'designated') }; roles['SW1.s13'] = { text: 'designated', o: A.p('done6', 0.35, 0.2), p: tp(A, 'done6', 'designated', 0.2) } }
  if (A.on('designated7')) roles['SW2.s23'] = { text: 'designated', o: A.p('designated7', 0.35), p: A.p('designated7', 0.3) }
  if (A.on('alternate8')) roles['SW3.s23'] = { text: 'blocking', o: A.p('alternate8', 0.35), p: tp(A, 'alternate8', 'blocking'), sub: 'alternate', subO: A.p('alternate8', 0.35, 0.4) }
  // the exam's other name for it (spoken right after "alternate")
  const nonDesO = A.p('alternate8', 0.35, 0.9) * (P ? 1 : 1 - A.p('sw18', 0.35))
  // ---- b6
  const arrowO = A.p('closer6', 0.35) * (1 - A.p('sw36', 0.35))
  const arrowPulse = pulse(A.since('forwards6'), 1.0)
  const s23Hi = Math.max(pulse(A.since('sw36'), 1.2), pulse(A.since('toward8'), 1.2))
  const fourO = A.p('four6', 0.35, 0, backOut) * (1 - A.p('designated7', 0.35))
  // the SW2–SW3 link gets no arrow before the tie is explained: an "=" stands there from «closer» and turns amber on «tie»
  const eq6O = A.p('closer6', 0.35, 0.3) * (1 - A.p('designated7', 0.35))
  const eq6Warn = A.on('tie6')
  // ---- b7
  const sw2Ring = A.p('sw2s7', 0.35) * (1 - A.p('four8', 0.35))
  const higherO = A.p('sw2s7', 0.35, 0.3) * (1 - A.p('four8', 0.35))
  // ---- b8
  const qO = A.p('toward8', 0.35, 0, backOut) * (1 - A.p('neither8', 0.25))
  const neitherO = A.p('neither8', 0.3) * (1 - A.p('alternate8', 0.3))
  const blocked = A.p('alternate8', 0.4)
  const loopP = A.p('broken8', 0.9, 0, lin)
  const loopO = A.p('broken8', 0.2) * (1 - A.p('sw18', 0.35))
  const hairP = A.p('sw18', 0.8, 0, lin)
  const hairO = A.p('sw18', 0.2)
  const sw3End = P ? [338, 420] : [556, 390]
  // the loop trace: from the ✕ round the triangle back to just short of the ✕ (it stays cut there)
  const xq = (() => { const [a, b] = G.centre.s23; return [mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.5)] })()
  const N = G.nodes
  const loopPts = [[xq[0] - 16, xq[1]], [N.SW2.x, N.SW2.y], [N.SW1.x, N.SW1.y], [N.SW3.x, N.SW3.y], [xq[0] + 16, xq[1]]]
  const sw = id => ({
    o: 1, hi: Math.max(swHi, id === 'SW1' ? 0 : cheapHi), nameO: A.p(`${id.toLowerCase()}0`, 0.35),
    priO: A.p('thirtytwo0', 0.2), priP, priHi,
    macO, macP: id === 'SW1' ? macP : tp(A, 'lower2', TRI_MAC[id], 0.9), macHi: Math.max(macHi, id === 'SW1' ? 0 : 0),
    ring: id === 'SW1' ? ringO : id === 'SW2' ? sw2Ring : 0, ringOk: id === 'SW1' ? ringOk : id === 'SW2' ? sw2Ring : 0, lowest: id === 'SW1' ? lowestO : 0,
    claim: { ...claimTxt(id), o: claimO, hi: claimHi }, higher: id === 'SW3' ? higherO : 0,
  })
  return (
    <g data-obj="election scene">
      <StepsRail P={P} chips={rail} />
      <CostTable P={P} o={tableO} rows={rows} rowHi={[0, 0, row3Hi, 0]} hi={tableHi} />
      {!P && <Txt x={40} y={100} s={19} w={700} anchor="start" fill={SEC} o={exampleO}>{typ('page 10’s example', tp(A, 'example0', 'page 10’s example'))}</Txt>}
      {!P && <Label x={40} y={266} text="long method: bigger numbers" o={biggerO} p={tp(A, 'bigger5', 'long method: bigger numbers')} fill={SEC} />}
      <ElectionTri P={P} t={T} reduced={R}
        sw={{ SW1: sw('SW1'), SW2: sw('SW2'), SW3: sw('SW3') }}
        links={{
          s12: { hi: linkHi(0), pulse: measured, cost: { text: '4', o: costO }, speed: { text: '1 Gbps', o: speedO }, arrow: arrowO, arrowPulse },
          s13: { hi: linkHi(1), pulse: measured, cost: { text: '4', o: costO }, speed: { text: '1 Gbps', o: speedO }, arrow: arrowO, arrowPulse },
          s23: { hi: Math.max(linkHi(2), s23Hi), cost: { text: '4', o: costO }, speed: { text: '1 Gbps', o: speedO }, blocked },
        }}
        roles={roles}
        line3={{ text: 'ends: designated', o: A.p('done6', 0.35), p: tp(A, 'done6', 'ends: designated') }}
        traces={[
          { path: ['SW2', 'SW1'], o: tr1O, p: tr1P, solid: won },
          { path: ['SW2', 'SW3', 'SW1'], o: tr2O, p: tr2P },
          // b8: the loop trace (cut at the ✕) and the hairpin, both pushed outside the triangle and drawn UNDER the pills
          { pts: triOffset(G, loopPts, P ? 12 : 16), o: loopO, p: loopP },
          { pts: triOffset(G, triPath(G, ['SW2', 'SW1', 'SW3']), P ? 12 : 16), o: hairO, p: hairP, solid: 1 },
        ]}
        bpdus={bpdus}
        root={{ o: rootO, hi: rootHi }} />
      <CostStrip o={stripO} hi={Math.max(pulse(A.since('short5'), 1.3), pulse(A.since('bigger5'), 1.1))} />
      {/* b0: "32768 + 1" under SW1's ID; phone: one speed tag */}
      {!P && <Label x={546} y={192} text="32768 + 1" o={plusOneO} fill={SEC} mono />}
      {P && <Tag x={270} y={300} anchor="middle" text="all links 1 Gbps" tone="soft" o={pSpeedO} w={800} />}
      {/* b1: cost = distance */}
      <Label x={P ? 270 : 480} y={P ? 340 : 330} anchor="middle" text="cost = distance" o={distO} p={tp(A, 'distance1', 'cost = distance')} s={P ? 19 : 20} w={800} />
      <Label x={P ? 270 : 480} y={P ? 364 : 354} anchor="middle" text="lower = closer" o={closerO} p={tp(A, 'closer1', 'lower = closer')} s={P ? 19 : 20} w={800} />
      {/* b2: +4 at SW2's and SW3's ends of their SW1 links */}
      {plus4At.map((q, i) => <PointTag key={`p4${i}`} q={q} text="+4" o={plus4} tone="warn" />)}
      {/* b3: the priorities tie */}
      {P
        ? <Txt x={270} y={600} s={19} w={800} fill={WARN} o={eq3O}>32769 = 32769 = 32769 → tie</Txt>
        : G.eq3.map((q, i) => <Txt key={`eq${i}`} x={q[0]} y={q[1] + 9} s={26} w={900} fill={WARN} o={eq3O}>=</Txt>)}
      {!P && <Label x={546} y={192} text="cost 0" o={cost0O} p={tp(A, 'center3', 'cost 0')} fill={SEC} />}
      {/* b5: sums */}
      <SumLines P={P} side="SW2" lines={sum2} o={sum2O} />
      <SumLines P={P} side="SW3" lines={sum3} o={sum3O} />
      {/* b6: the tie on the SW2–SW3 link */}
      {G.four6.map((q, i) => <PointTag key={`f${i}`} q={q} text="4" o={fourO} />)}
      <Txt x={G.eq6[0]} y={G.eq6[1] + 9} s={26} w={900} fill={eq6Warn ? WARN : PRI} o={eq6O}>=</Txt>
      {/* b8: "?" → "neither" at SW3's end */}
      <QDisc x={sw3End[0]} y={sw3End[1]} o={qO} glow={pulse(A.since('toward8'), 1.0)} />
      <PointTag q={sw3End} text="neither" o={neitherO} tone="warn" />
      <Label x={P ? 270 : 480} y={P ? 560 : 484} anchor="middle" text="alternate = non-designated" o={nonDesO} p={tp(A, 'alternate8', 'alternate = non-designated', 0.9)} s={19} w={800} />
      <ArrowTag x={P ? 270 : 480} y={P ? 600 : 500} text="SW2 → SW1 → SW3" o={hairO} p={tp(A, 'sw18', 'SW2 → SW1 → SW3')} />
    </g>
  )
}

// ====================================================================================================================
// 9 · slow-link — A slower link (`stp-slow`)
// ====================================================================================================================
function StpSlow({ A, P }) {
  const R = A.reduced
  const T = sceneT(A, 'slow-link')
  const G = triGeo(P)
  const ease = easeInOut
  // the reset (b0 «change»): every role but SW1's two "designated" fades, the hairpin clears, steps 2–4 go back to dashed
  const reset = A.p('change0', 0.4)
  const rail = [
    { done: 1 },
    { done: 1 - reset, lit: A.p('sw3s1', 0.4) * (1 - A.p('designated3', 0.3)), ...(A.on('designated3') ? { done: A.p('designated3', 0.3) } : {}) },
    { done: 1 - reset, lit: A.p('designated3', 0.4), ...(A.on('leaves4') ? { done: A.p('leaves4', 0.3) } : {}) },
    { done: (1 - reset) + A.p('normal4', 0.4), lit: A.p('leaves4', 0.4) },
  ].map((c, i) => ({ ...c, glow: pulse(A.since('normal4'), 1.2) }))
  // b0
  const s13Hi = Math.max(pulse(A.since('sw30'), 1.2), pulse(A.since('slow3'), 1.2))
  const slowO = A.p('hundred0', 0.35)
  const nineteen = A.on('nineteen0')
  const rootHi = pulse(A.since('root0'), 1.2)
  // phones: the speed tag in the lower band (sums take over in b2); the cost strip's "100M·19" lights on «nineteen»
  const pSpeedO = A.p('hundred0', 0.35) * (1 - A.p('straight2', 0.3))
  // b1
  const qO = A.p('question1', 0.35, 0, backOut) * (1 - A.p('toward2', 0.35))
  const qGlow = pulse(A.since('answer1'), 1.0)
  const slotO = A.p('sw3s1', 0.35) * (1 - A.p('toward2', 0.35))
  const ghostO = A.p('paths1', 0.35) * (1 - A.p('straight2', 0.2))
  // b2
  const trDirectO = A.p('straight2', 0.2) * (1 - A.p('cheaper2', 0.35))
  const trViaO = A.p('through2', 0.2) * (1 - A.p('zero3', 0.35))
  const won = A.p('cheaper2', 0.35)
  const sum3 = [
    { text: P ? 'SW3 direct: 19' : 'direct: 19', p: tp(A, 'straight2', P ? 'SW3 direct: 19' : 'direct: 19'), o: A.p('straight2', 0.3) },
    { text: 'via SW2: 4 + 4 = 8', p: tp(A, 'eight2', 'via SW2: 4 + 4 = 8'), o: A.p('eight2', 0.3), ok: won > 0.5 ? 1 : 0 },
  ]
  const sum2 = P
    ? [{ text: 'SW2 direct: 4', p: tp(A, 'nineteen2', 'SW2 direct: 4'), o: A.p('nineteen2', 0.3), ok: 1 }, { text: 'via SW3: 4 + 19 = 23', p: tp(A, 'nineteen2', 'via SW3: 4 + 19 = 23', 0.4), o: A.p('nineteen2', 0.3, 0.4) }]
    : [{ text: 'direct: 4 · via SW3: 23', p: tp(A, 'nineteen2', 'direct: 4 · via SW3: 23'), o: A.p('nineteen2', 0.3), ok: 1 }]
  const sumsOut = 1 - A.p('zero3', 0.35)
  const sum3O = sumsOut
  const methodHi = pulse(A.since('method2'), 1.3)
  // b3
  const cost0Hi = pulse(A.since('zero3'), 1.2)
  const fourO = A.p('four3', 0.35, 0, backOut) * (1 - A.p('des3', 0.35))
  const eightO = A.p('eight3', 0.35, 0, backOut) * (1 - A.p('des3', 0.35))
  const s23Hi = pulse(A.since('link3'), 1.2)
  // b4
  const q4O = A.p('leaves4', 0.35, 0, backOut) * (1 - A.p('designated4', 0.25))
  const ndO = A.p('designated4', 0.3) * (1 - A.p('blocks4', 0.3))
  const blocked = A.p('blocks4', 0.4)
  const idleHi = pulse(A.since('idle4'), 1.3)
  const okTag = A.p('want4', 0.35, 0, backOut)
  const fastP = A.p('fast4', 1.4, 0, ease)
  const fastO = A.p('fast4', 0.2) * (1 - A.p('traf4', 0.3, 0.9))
  const arriveOk = A.p('traf4', 0.35, 0.2, backOut) * (1 - A.p('normal4', 0.4, 0.8))
  // roles
  const roles = {
    'SW1.s12': { text: 'designated' }, 'SW1.s13': { text: 'designated', hi: cost0Hi },
    'SW2.s12': { text: 'root port', o: 1 - reset + A.p('keeps2', 0.35), p: A.on('keeps2') ? tp(A, 'keeps2', 'root port') : 1 },
    'SW3.s13': A.on('blocks4')
      ? { text: 'blocking', o: A.p('blocks4', 0.35), p: tp(A, 'blocks4', 'blocking'), sub: 'alternate', subO: A.p('blocks4', 0.35, 0.4), hi: idleHi }
      : { text: 'root port', o: 1 - reset },
    'SW2.s23': A.on('des3') ? { text: 'designated', o: A.p('des3', 0.35), p: tp(A, 'des3', 'designated') } : { text: 'designated', o: 1 - reset },
    'SW3.s23': A.on('toward2') ? { text: 'root port', o: A.p('toward2', 0.35), p: tp(A, 'toward2', 'root port'), hi: pulse(A.since('port3'), 1.1) } : { text: 'blocking', o: 1 - reset, sub: 'alternate', subO: 1 - reset },
  }
  if (P) { delete roles['SW1.s12']; delete roles['SW1.s13'] }
  const sw = id => ({ nameO: 1, priO: 1, macO: 1 })
  // (the data chip rides just outside the links, so it never crosses the role pills on them)
  const fastPts = triOffset(G, triPath(G, ['SW3', 'SW2', 'SW1']), P ? 24 : 30)
  const fq = pointAlong(fastPts, 0.12 + 0.88 * fastP)
  const q4At = P ? [389, 348] : [613, 318]
  return (
    <g data-obj="slow link scene">
      <StepsRail P={P} chips={rail} />
      {!P && <CostTable P={P} o={1} rows={[1, 1, 1, 1]} rowHi={[0, pulse(A.since('nineteen0'), 1.3), 0, 0]} />}
      {P && <CostStrip o={1} hiSeg={A.p('nineteen0', 0.4)} />}
      <ElectionTri P={P} t={T} reduced={R}
        sw={{ SW1: sw('SW1'), SW2: sw('SW2'), SW3: sw('SW3') }}
        links={{
          s12: { cost: { text: '4' } },
          s13: { hi: Math.max(s13Hi, idleHi), cost: { text: nineteen ? '19' : '4', warn: nineteen ? 1 : 0, pulse: Math.max(pulse(A.since('nineteen0'), 1.1), idleHi) }, blocked },
          s23: { hi: s23Hi, cost: { text: '4' }, blocked: 1 - reset },
        }}
        roles={roles}
        line3={{ text: 'ends: designated', o: 1, hi: cost0Hi }}
        traces={[
          { pts: triOffset(G, triPath(G, ['SW2', 'SW1', 'SW3']), P ? 12 : 16), o: 1 - reset, solid: 1 },
          { path: ['SW3', 'SW1'], o: Math.max(ghostO * 0.5, trDirectO), p: 1 },
          { path: ['SW3', 'SW2', 'SW1'], o: Math.max(ghostO * 0.5, trViaO), p: 1, solid: won },
        ]}
        root={{ o: 1, hi: rootHi }} />
      {/* the old tags from election: "cost 0" under SW1's ID (desktop) and the hairpin tag (clears on «change») */}
      {!P && <Label x={546} y={192} text="cost 0" fill={SEC} hi={cost0Hi} />}
      <ArrowTag x={P ? 270 : 480} y={P ? 600 : 500} text="SW2 → SW1 → SW3" o={1 - reset} />
      {/* b0: the slow link's speed */}
      {!P && <Label x={622} y={262} text="100 Mbps" o={slowO} p={tp(A, 'hundred0', '100 Mbps')} fill={WARN} />}
      {P && <Tag x={270} y={600} anchor="middle" text="SW1–SW3: 100 Mbps" tone="warn" o={pSpeedO} p={tp(A, 'hundred0', 'SW1–SW3: 100 Mbps')} w={800} />}
      {/* b1: the question */}
      {P ? <QDisc x={440} y={380} o={qO} glow={qGlow} /> : <QDisc x={748} y={372} o={qO} glow={qGlow} />}
      {slotO > 0.001 && (() => { const q = G.pills['SW3.s13']; return <rect x={q[0] - 50} y={q[1] - 14} width="100" height="28" rx="14" fill="var(--surface)" stroke={SEC} strokeWidth="2" strokeDasharray="6 5" opacity={slotO} /> })()}
      {/* b2: the sums */}
      <SumLines P={P} side="SW3" lines={sum3} o={sum3O} hi={methodHi} />
      <SumLines P={P} side="SW2" lines={sum2} o={sumsOut} hi={methodHi} />
      {/* b3: 4 and 8 on the SW2–SW3 link */}
      <PointTag q={G.four6[0]} text="4" o={fourO} />
      <PointTag q={G.four6[1]} text="8" o={eightO} />
      {/* b4 */}
      <QDisc x={q4At[0]} y={q4At[1]} o={q4O} />
      <PointTag q={q4At} text={P ? 'neither' : 'not root · not designated'} o={ndO} tone="warn" />
      {P ? <Tag x={270} y={600} anchor="middle" text="✓ slow link idle" tone="ok" o={okTag} w={800} /> : <Tag x={720} y={200} anchor="start" text="✓ slow link idle" tone="ok" o={okTag} w={800} />}
      {fastO > 0.001 && (P ? <circle cx={fq[0]} cy={fq[1]} r="8" fill={PRI} stroke="var(--background)" strokeWidth="2" opacity={fastO} /> : <Chip x={fq[0]} y={fq[1]} o={fastO} s={0.75} parts={[{ t: 'data', w: 66 }]} />)}
      <OkDot x={P ? G.nodes.SW1.x - 58 : G.nodes.SW1.x} y={P ? G.nodes.SW1.y - 8 : G.nodes.SW1.y - 32} r={10} o={arriveOk} />
    </g>
  )
}

registerAnims({
  'll-open': LlOpen,
  'stp-election-tri': ElectionScene,
  'stp-slow': StpSlow,
  'bridge-id': BridgeId,
  'stp-answer': StpAnswer,
  'stp-loop': StpLoop,
})
