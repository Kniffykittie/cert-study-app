'use client'
// Chapter 1.6 video scenes, file b: p2p … hybrid. Source of truth: docs/video-plans/network-plus-1-6.md (APPROVED v3).
// Cue keys come from ch-1-6-lesson.js. Shared drawings: np-1-6.js (BrightMap, FourQs, SiteBox, ShapeNet, MeshRing,
// PartialMesh, WirelessRow, StoryGlyph, Lt, Link), np-1-5.js (DockChip), np-1-4.js (LabStrip, LogLines), np-1-2.js
// (Glyph), KIT (LessonAnims.js). Signatures: scratchpad l16/shared_report.md.
// Scenes:
// - `p2p-links` (scene p2p): the clinic's point-to-point links, the three-pair strip, the /30 → /31 address strip, the backup
// - `mesh-count` (scene mesh): MeshRing (paths, stubs that join, 5 / 10 / 20 re-layouts), PartialMesh + balance, WirelessRow
// - `tri-clinics` (scene clinics): the merger triangle, the traceroute card, HQ down, the six-office ring (spoken guess G1)
// - `hybrid-names` (scene hybrid): every shape named on the clinic map, the SPOF tags, the pet-supply chain
// Small local drawings (antenna, address strip, balance, counter pill, lab chip, formula with part glows) are at the top.
import { KIT, registerAnims, easeInOut } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { LabStrip, LogLines, logLayout } from '@/components/guide/lessonAnims/np-1-4'
import { DockChip } from '@/components/guide/lessonAnims/np-1-5'
import {
  BrightMap, brightSlots, FourQs, ShapeNet, shapeLayouts, snPoint, MeshRing, ringPos, meshGeo, PartialMesh, WirelessRow,
  StoryGlyph, Lt, Link, pointAlong, lerpPt,
} from '@/components/guide/lessonAnims/np-1-6'

const { Txt, Check, Burst, tint, clamp, mix, bump } = KIT

const lin = x => x
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const WARN = 'var(--warning)', FAULT_TEXT = 'var(--error-text)'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
// since(A, k) is +Infinity for an earlier beat's cue and -Infinity for a later one: keep every use finite
const since = (A, k) => { const s = A.since(k); return Number.isFinite(s) ? s : s > 0 ? 1e6 : -1e6 }
// a one-off pulse (0 → 1 → 0) starting `delay` seconds after a cue
const pulse = (A, k, dur = 1, delay = 0) => bump(since(A, k) - delay, dur)
// in on one cue, out on another
const io = (A, a, b, d = 0.4, da = 0) => (a ? A.p(a, d, da) : 1) * (b ? 1 - A.p(b, d) : 1)
// a slot tag moved sideways (the phone tun slot's "point to point" runs past the right margin at its real width)
const shiftSlot = (P, slot, line, dx) => { const sl = brightSlots(P).tag[slot][line]; return { x: sl[0] + dx, y: sl[1], anchor: sl[2] } }
// a desktop / phone pair from the lesson data ({ d, p } or a plain value)
const dp = (v, P) => (v && typeof v === 'object' && !Array.isArray(v) && ('d' in v || 'p' in v) ? (P ? v.p : v.d) : v)

// ====================================================================================================================
// small local drawings
// ====================================================================================================================
// A directional antenna on a roof: a mast up from (x, y) and a dish on top facing `face` degrees (−90 = up, 0 = right).
function Antenna({ x, y, face = -90, o = 1, s = 1 }) {
  if (o <= 0.001) return null
  const top = y - 24 * s
  return (
    <g opacity={o} fill="none" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x} y1={y} x2={x} y2={top} />
      <g transform={`translate(${x} ${top}) rotate(${face}) scale(${s})`}>
        <path d="M 5 -12 Q -8 0 5 12" fill="var(--surface)" />
        <path d="M -1 0 L 11 0" strokeWidth="2.2" />
      </g>
    </g>
  )
}
export const antennaTop = (x, y, s = 1) => [x, y - 24 * s]

// One address box row: boxes [{ x, text, o, strike, hi, w }] at y (top) with height h.
function AddrBoxes({ y, h, w, boxes, s = 20, o = 1 }) {
  if (o <= 0.001) return null
  return (
    <g opacity={o} data-obj="address strip">
      {boxes.map((bx, i) => {
        const bo = bx.o ?? 1
        if (bo <= 0.001) return null
        const bw = bx.w ?? w
        return (
          <g key={i} opacity={bo}>
            {(bx.hi || 0) > 0.001 && <rect x={bx.x - 5} y={y - 5} width={bw + 10} height={h + 10} rx="9" fill={WARN} opacity={0.35 * bx.hi} />}
            <rect x={bx.x} y={y} width={bw} height={h} rx="6" fill={(bx.lit || 0) > 0.001 ? tint('var(--text-primary)', Math.round(14 * bx.lit)) : 'var(--surface)'} stroke="var(--text-secondary)" strokeWidth="2" />
            {bx.text && <Txt x={bx.x + bw / 2} y={y + h / 2 + s * 0.36} s={s} w={800} o={bx.textO ?? 1}>{bx.text}</Txt>}
            {bx.text2 && (bx.text2O || 0) > 0.001 && <Txt x={bx.x + bw / 2} y={y + h / 2 + s * 0.36} s={s} w={800} o={bx.text2O}>{bx.text2}</Txt>}
            {(bx.strike || 0) > 0.001 && <line x1={bx.x + 6} y1={y + h - 7} x2={bx.x + 6 + (bw - 12) * clamp(bx.strike)} y2={y + 7} stroke="var(--text-secondary)" strokeWidth="2.4" strokeLinecap="round" />}
          </g>
        )
      })}
    </g>
  )
}

// A two-pan balance: pivot (x, y), beam half-length L, tilt (degrees, + = left pan down), pan labels below each pan.
function Balance({ x, y, L = 80, tilt = 0, o = 1, left, leftO = 1, right, rightO = 1, fs = 20, post = 70 }) {
  if (o <= 0.001) return null
  const a = (tilt * Math.PI) / 180
  const ends = [[x - L * Math.cos(a), y + L * Math.sin(a)], [x + L * Math.cos(a), y - L * Math.sin(a)]]
  const st = { fill: 'none', stroke: 'var(--text-primary)', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const pan = ([ex, ey], k) => (
    <g key={k} {...st}>
      <path d={`M ${ex} ${ey} L ${ex - 22} ${ey + 22} M ${ex} ${ey} L ${ex + 22} ${ey + 22}`} strokeWidth="1.8" />
      <path d={`M ${ex - 28} ${ey + 22} Q ${ex} ${ey + 40} ${ex + 28} ${ey + 22} Z`} fill="var(--surface)" />
    </g>
  )
  return (
    <g opacity={o} data-obj="balance">
      <g {...st}>
        <line x1={x} y1={y - 6} x2={x} y2={y + post} />
        <line x1={x - 16} y1={y + post} x2={x + 16} y2={y + post} />
        <line x1={ends[0][0]} y1={ends[0][1]} x2={ends[1][0]} y2={ends[1][1]} />
        <circle cx={x} cy={y} r="4" fill="var(--text-primary)" />
      </g>
      {pan(ends[0], 'l')}
      {pan(ends[1], 'r')}
      <Lt x={ends[0][0]} y={ends[0][1] + 62} s={fs} w={800} o={leftO}>{left}</Lt>
      <Lt x={ends[1][0]} y={ends[1][1] + 62} s={fs} w={800} o={rightO}>{right}</Lt>
    </g>
  )
}

// A rounded label pill with one or two centred lines (lines: [{ text, c }]); hi = amber glow, pop = scale bump.
function CountPill({ x, y, lines, o = 1, hi = 0, fs = 20, minW = 0, pop = 0 }) {
  if (o <= 0.001 || !lines || !lines.length) return null
  const lh = fs + 6
  const w = Math.max(minW, Math.max(...lines.map(l => String(l.text).length)) * fs * 0.62 + 30)
  const h = lines.length * lh + 14
  const k = 1 + 0.08 * pop
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`} data-obj="count pill">
      {hi > 0.001 && <rect x={x - w / 2 - 6} y={y - h / 2 - 6} width={w + 12} height={h + 12} rx={h / 2 + 6} fill={WARN} opacity={0.3 * hi} />}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={Math.min(18, h / 2)} fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" />
      {lines.map((l, i) => (
        <text key={i} x={x} y={y - h / 2 + 7 + lh * (i + 1) - 7} fontSize={fs} fontWeight={800} textAnchor="middle" fill="var(--text-primary)">
          {l.parts ? l.parts.map((pt, j) => <tspan key={j} fill={pt.c || 'var(--text-primary)'}>{pt.t}</tspan>) : <tspan fill={l.c || 'var(--text-primary)'}>{l.text}</tspan>}
        </text>
      ))}
    </g>
  )
}

// The in-class lab chip (top lane): a purple-outlined pill with a small laptop.
function LabChip({ x, y, anchor = 'end', text, o = 1, fs = 20, p = 1 }) {
  if (o <= 0.001) return null
  const W = String(text).length * fs * 0.58 + 64, H = fs === 19 ? 32 : 34
  const x0 = anchor === 'end' ? x - W : anchor === 'middle' ? x - W / 2 : x
  const cy = y + H / 2
  return (
    <g opacity={o} data-obj="lab chip">
      <rect x={x0} y={y} width={W} height={H} rx={H / 2} fill={tint('var(--accent-purple)', 12)} stroke="var(--purple-text)" strokeWidth="2" />
      <g fill="none" stroke="var(--purple-text)" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <rect x={x0 + 14} y={cy - 9} width="20" height="13" rx="2" />
        <path d={`M ${x0 + 11} ${cy + 7} L ${x0 + 37} ${cy + 7}`} />
      </g>
      <Txt x={x0 + 44} y={cy + fs * 0.36} s={fs} w={800} anchor="start">{typ(text, p)}</Txt>
    </g>
  )
}

// Text whose parts can glow exactly (a translucent amber stroke behind the part, drawn by the same text layout).
// parts: [{ t, glow }]; the shown text is typed by p across all parts.
function GlowText({ x, y, s, w = 800, anchor = 'start', parts, p = 1, o = 1, fill = 'var(--text-primary)' }) {
  if (o <= 0.001) return null
  const total = parts.reduce((a, q) => a + q.t.length, 0)
  const n = Math.round(total * clamp(p))
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((a, q) => a + q.t.length, 0))
  const shown = parts.map((q, i) => ({ ...q, t: q.t.slice(0, Math.max(0, n - starts[i])) }))
  const common = { x, y, fontSize: s, fontWeight: w, textAnchor: anchor, style: { whiteSpace: 'pre' } }
  return (
    <text {...common} fill={fill} opacity={o}>
      {shown.map((q, i) => (q.glow || 0) > 0.001
        ? <tspan key={i} fill={q.c || fill} stroke={WARN} strokeWidth="14" strokeLinejoin="round" strokeOpacity={0.4 * q.glow} paintOrder="stroke">{q.t}</tspan>
        : <tspan key={i} fill={q.c || fill}>{q.t}</tspan>)}
    </text>
  )
}

// a small packet dot-chip
function Dot({ x, y, o = 1, r = 9 }) {
  if (o <= 0.001) return null
  return <g opacity={o}><circle cx={x} cy={y} r={r + 4} fill={WARN} opacity="0.3" /><circle cx={x} cy={y} r={r} fill={WARN} stroke="var(--text-primary)" strokeWidth="2" /></g>
}

function MonoLine({ x, y, s, text, p = 1, o = 1, fill = 'var(--text-primary)' }) {
  if (o <= 0.001) return null
  const t = typ(text, p)
  return t ? <text x={x} y={y} fontSize={s} fontWeight={700} fill={fill} opacity={o} fontFamily={MONO} style={{ whiteSpace: 'pre' }}>{t}</text> : null
}

// ====================================================================================================================
// p2p-links (scene p2p)
// ====================================================================================================================
// p2p b0 ends 0.8 s after «several»; its three pulses run on into b1 (the recorded b0 tail), so the clock carries over.
const P2P_B0_TAIL = 0.8
function P2pLinks({ A, P, scene }) {
  const v = scene.visual
  const { t, reduced, b } = A
  const S = brightSlots(P)
  const fs = P ? 19 : 20

  // ---------- the map ----------
  // base opacity of every node the narration sets aside
  let base
  if (b === 0) base = mix(1, 0.25, A.p('simplest', 0.6))
  else if (b <= 3) base = 0.25
  else if (b === 4) base = P ? 0 : 0.25
  else base = mix(P ? 0 : 0.25, 1, A.p('weakness', 0.6))
  // b2: «world» the map steps back to 30% and leaves as pair 1 draws («leased»), so the frame is never empty
  const mapO = b <= 1 ? 1 : b === 2 ? (1 - 0.7 * A.p('world', 0.6)) * (1 - A.p('leased', 0.5)) : b === 3 ? 0 : b === 4 ? A.p('two4', 0.6) : 1
  // the three point-to-point pulses after «several» (carried into the head of b1)
  const sev = b === 0 ? since(A, 'several') : b === 1 ? A.since('#1') + P2P_B0_TAIL : 1e6
  const sevP = i => bump(sev - i * 0.6, 0.9)
  const ends = b === 0 ? mix(base, 1, A.p('two', 0.4)) : 1
  const cutK = b === 5 ? A.p('cut', 0.5) : 0
  const nodeO = {}
  for (const id of Object.keys(S.nodes)) if (id !== 'newPC') nodeO[id] = base
  nodeO.R1 = b === 4 ? (P ? A.p('two4', 0.5) : 1) : ends
  nodeO.ISP = b === 4 ? (P ? A.p('two4', 0.5) : 1) : mix(ends, 0.35, cutK)
  if (b <= 2) {
    const fib = b === 0 ? mix(base, 1, 0.75 * sevP(1)) : mix(0.25 + 0.75 * bump(sev - 0.6, 0.9), 1, A.p('fiber', 0.5))
    nodeO.ClinicFiber = fib
    nodeO.AnnexSW = fib
    nodeO.Cloud = b === 0 ? base : mix(0.25, 1, A.p('tunnel', 0.5))
  }
  if (b === 5) { nodeO.Cloud = mix(base, 0.35, cutK); nodeO.WebHost = mix(base, 0.35, cutK) }
  // desktop b4: BackupISP and the cable modem step out (the address strip uses their corner); they return in b5
  if (!P && b === 4) { nodeO.BackupISP = 0; nodeO.modem = 0 }
  if (!P && b === 5) { const k = A.p('weakness', 0.6); nodeO.BackupISP = k; nodeO.modem = k }
  const nodes = {}
  for (const [id, o] of Object.entries(nodeO)) nodes[id] = { o }
  const backupHi = b === 5 ? A.p('second', 0.5) : 0
  nodes.modem = { ...nodes.modem, hi: backupHi }
  nodes.BackupISP = { ...nodes.BackupISP, hi: backupHi }
  nodes.R1 = { ...nodes.R1, hi: b === 4 ? pulse(A, 'two4', 1.2, 0.3) : 0 }
  nodes.ISP = { ...nodes.ISP, hi: b === 4 ? pulse(A, 'two4', 1.2, 0.3) : 0 }
  // a link's own opacity, given BrightMap multiplies it by its weaker node
  const lo = (want, a, c) => want / Math.max(0.01, Math.min(nodeO[a], nodeO[c]))
  const r1isp = b === 0 ? mix(base, 1, A.p('link', 0.4)) : 1
  const physical = b === 1 ? A.p('physically', 0.5) * (1 - A.p('connected', 0.6)) : 0
  const links = {
    'R1-ISP': {
      o: lo(r1isp, 'R1', 'ISP'),
      hi: b === 0 ? Math.max(pulse(A, 'link', 1.0), pulse(A, 'nothing', 1.3), sevP(0)) : b === 1 ? Math.max(sevP(0), A.p('provider', 0.4) * (1 - A.p('fiber', 0.4))) : 0,
      flow: physical,
      cut: b === 5 ? A.p('fails', 0.35) : 0,
    },
    'ClinicFiber-AnnexSW': { hi: b === 0 ? sevP(1) : b === 1 ? Math.max(bump(sev - 0.6, 0.9), A.p('fiber', 0.4) * (1 - A.p('tunnel', 0.4))) : 0 },
    'ISP-Cloud': { flow: physical },
    'modem-R1': { hi: backupHi },
    'BackupISP-modem': { hi: backupHi },
  }
  // the annex outline pulses on «annex»
  const annexPulse = b === 1 ? pulse(A, 'annex', 1.6) : 0
  // b0 «several»: a dashed ghost of the tunnel pulses; b1 «tunnel»: the real tube draws, «logically» it glows
  let tunnel = null
  if (b === 0) tunnel = { o: 0.55 * sevP(2), p: 1, dash: true }
  else if (b === 1) tunnel = A.since('tunnel') >= 0 ? { o: 1, p: A.p('tunnel', 1.0, 0, lin), glow: A.p('logically', 0.5) * (1 - 0.5 * A.p('connected', 0.6)) } : { o: 0.55 * bump(sev - 1.2, 0.9), p: 1, dash: true }
  else if (b === 2) tunnel = { o: 1, p: 1, glow: 0.5 }
  // tags
  const tags = []
  const wan = v.wanTag
  if (b <= 2) tags.push({ slot: 'wanL', text: wan[0], o: b === 0 ? A.p(wan[1], 0.3) : 1, p: b === 0 ? A.p(wan[1], 0.6) : 1 })
  const [fibLines, fibCue] = v.fibTag
  const fibO = b === 1 ? A.p(fibCue, 0.4) : b === 2 ? 1 : 0
  fibLines.forEach((tx, i) => tags.push({ slot: 'fib', line: i, text: tx, o: fibO, p: b === 1 ? A.p(fibCue, 0.5, i * 0.25) : 1 }))
  const [tunLines, tunCue] = v.tunTag
  const tunO = b === 1 ? A.p(tunCue, 0.4) : b === 2 ? 1 : 0
  tunLines.forEach((tx, i) => tags.push({ slot: 'tun', line: i, text: tx, o: tunO, p: b === 1 ? A.p(tunCue, 0.6, i * 0.3) : 1, ...(P ? shiftSlot(P, 'tun', i, -12) : {}) }))
  if (b === 5) {
    const [bk, bkCue] = v.backupTag
    bk.forEach((tx, i) => tags.push({ slot: 'wanM', line: i, text: tx, o: A.p(bkCue, 0.3), p: A.p(bkCue, 0.5, i * 0.25) }))
    const nr = dp(v.needsRoute, P)
    if (!P) {
      const [t1, c1] = nr[0], [t2, c2] = nr[1]
      tags.push({ slot: 'route', text: typ(t1, A.p(c1, 0.6)) + typ(t2, A.p(c2, 0.4)), o: A.p(c1, 0.3), c: WARN })
    } else {
      const [l1, c1] = nr[0], [l2, c2] = nr[1]
      const k2 = A.p(c2, 0.3)
      ;[0, 1].forEach(i => tags.push({ slot: 'pLeft', line: i, text: k2 > 0.5 ? l2[i] : l1[i], o: A.p(c1, 0.3), p: k2 > 0.5 ? 1 : A.p(c1, 0.6, i * 0.3), c: WARN }))
    }
    tags.push({ slot: 'ispSpof', text: v.ispSpof[0], o: A.p(v.ispSpof[1], 0.3), p: A.p(v.ispSpof[1], 0.4), c: WARN })
  }

  // ---------- the /30 → /31 strip (b4; round 1: a word under each box) ----------
  // desktop: the upper-left quadrant (BackupISP and the modem step out for this beat); phone: the empty lower frame,
  // under R1, at 1.5× box size
  const st = P ? { x0: 70, y: 360, w: 100, h: 60, ts: 24, wordY: 452 } : { x0: 60, y: 140, w: 88, h: 44, ts: 22, wordY: 210 }
  const s30 = v.strip30, s31 = v.strip31
  const words = s30.words || ['network', 'R1', 'ISP', 'broadcast']
  const stripO = b === 4 ? A.p('subnet', 0.4) : b === 5 ? 1 - A.p('weakness', 0.4) : 0
  const pp = (k, d = 0.4, dl = 0) => (b === 4 ? A.p(k, d, dl) : b > 4 ? 1 : 0)
  const outK = pp('skips', 0.7, 0, easeInOut)
  const fourHi = b === 4 ? pulse(A, 'four', 1.0) : 0
  const textK = pp('30', 0.4)
  const asideK = pp('reserved', 0.4)
  const usableK = pp('usable', 0.4)
  const bothK = pp('both', 0.4)
  const boxes = [0, 1, 2, 3].map(i => {
    const outer = i === 0 || i === 3
    const x = st.x0 + i * st.w + (outer ? (i ? 1 : -1) * 70 * outK : 0)
    const inO = outer ? pp('30', 0.4, 0.15) : pp('subnet', 0.35, (i - 1) * 0.15)
    const hi = Math.max(fourHi, i === 0 ? pulse(A, 'network', 1.1) : 0, i === 3 ? pulse(A, 'broadcasts', 1.1) : 0)
    return {
      x, o: inO * (outer ? (1 - 0.5 * asideK) * (1 - outK) : 1),
      text: s30.boxes[i], textO: textK * (outer ? 1 : 1 - outK),
      text2: outer ? null : s31.boxes[i - 1], text2O: outer ? 0 : outK,
      strike: outer ? asideK : 0, hi, lit: outer ? 0 : Math.max(usableK, bothK),
    }
  })
  const wordO = i => (i === 0 ? pp('network', 0.3) : i === 3 ? pp('broadcasts', 0.3) : pp('each', 0.3)) * (i === 0 || i === 3 ? (1 - 0.5 * asideK) * (1 - outK) : 1)
  const wordX = i => boxes[i].x + st.w / 2
  // the R1 .1 / ISP .2 pairing: words under the boxes, leaders to the devices, and the map labels (R1 .0 / ISP .1 in /31)
  const each = pp('each', 0.5)
  const R1p = [S.nodes.R1.x, S.nodes.R1.y], ISPp = [S.nodes.ISP.x, S.nodes.ISP.y]
  const lead1 = P
    ? `M ${st.x0 + st.w * 1.5} ${st.y} L ${R1p[0] - 8} ${R1p[1] + 20}`
    : `M ${st.x0 + st.w * 1.5} ${st.wordY + 8} L ${R1p[0] - 22} ${R1p[1] + 2}`
  const lead2 = P
    ? `M ${st.x0 + st.w * 2.6} ${st.y} Q 420 200 ${ISPp[0] + 20} ${ISPp[1] + 6}`
    : `M ${st.x0 + st.w * 2.85} ${st.y} L ${ISPp[0] - 22} ${ISPp[1] + 4}`
  // the clinic really uses the /30: the devices keep "R1 .1" / "ISP .2" through b4–b5; the /31 is a what-if on the strip
  // only (its leaders step away on «just» and the tag reads "if it were a /31")
  const names = b === 4 ? (each > 0.5 ? { R1: s30.ends[0][0], ISP: s30.ends[1][0] } : {}) : b === 5 ? { R1: s30.ends[0][0], ISP: s30.ends[1][0] } : {}
  const leadO = each * (1 - outK)
  const tagXY = P ? [st.x0, st.y - 16] : [st.x0, st.y - 14]
  const checkY = st.wordY + (P ? 36 : 30)
  const mathK = pp(v.mathTag[1], 0.3)
  const mathXY = P ? [270, st.wordY + 84] : [236, 282]

  // ---------- the three-pair strip (b2–b3) ----------
  // round 1: the three sketches 1.3× larger and centred in the frame (positions and shape scales only; text never scales)
  const L0 = shapeLayouts(P).pairs
  const PAIRS = P
    ? { l1: [140, 150], l2: [400, 150], r1: [140, 340], r2: [400, 340], w1: [140, 540], w2: [400, 540], sS: 1.3, rS: 0.85, bS: 1.56, tags: { leased: [270, 214, 'middle'], router: [270, 400, 'middle'], wireless: [270, 610, 'middle'] } }
    : { l1: [170, 160], l2: [170, 350], r1: [480, 160], r2: [480, 350], w1: [684, 270], w2: [868, 270], sS: 1.3, rS: 0.98, bS: 1.82, tags: { leased: [170, 422, 'middle'], router: [480, 422, 'middle'], wireless: [776, 352, 'middle'] } }
  const L = {
    ...L0,
    nodes: L0.nodes.map(nd => ({ ...nd, at: PAIRS[nd.id], s: nd.kind === 'site' ? PAIRS.sS : nd.kind === 'router' ? PAIRS.rS : PAIRS.bS })),
    tags: { ...L0.tags, ...PAIRS.tags },
  }
  const pairsO = b === 2 ? A.p('world', 0.5) : b === 3 ? 1 : b === 4 ? 1 - A.p('two4', 0.5) : 0
  const dimOthers = b === 3 ? mix(1, 0.35, A.p('share', 0.5)) : b === 4 ? 0.35 : 1
  const pr = (k, d = 0) => (b === 2 ? A.p(k, 0.5, d) : 1)
  const idleK = b === 2 ? A.p('idle', 0.5) : 1
  const pnodes = {
    l1: { o: pr('leased') }, l2: { o: pr('leased', 0.15) },
    r1: { o: pr('routers') * dimOthers }, r2: { o: pr('routers', 0.15) * dimOthers },
    w1: { o: pr('buildings') * dimOthers }, w2: { o: pr('buildings', 0.15) * dimOthers },
  }
  const plinks = {
    'l1-l2': { p: b === 2 ? A.p('leased', 0.8, 0.3) : 1, o: b === 2 ? mix(1, 0.45, idleK) : b === 3 ? mix(0.45, 1, A.p('share', 0.4)) : 1, hi: b === 2 ? Math.max(pulse(A, 'idle', 1.4), pulse(A, 'idle', 1.4, 1.5)) : b === 3 ? A.p('share', 0.4) * (1 - A.p('troubleshoot', 0.4)) * 0.6 : 0 },
    'r1-r2': { p: b === 2 ? A.p('routers', 0.8, 0.3) : 1, o: dimOthers },
    'w1-w2': { o: (b === 2 ? A.p('cabled', 0.4) : 1) * dimOthers, stop: b === 2 ? A.p('cabled', 0.4, 0.5) : 1 },
  }
  const tagO = (cue, d = 0) => (b === 2 ? A.p(cue, 0.4, d) : 1)
  const tagP = cue => (b === 2 ? A.p(cue, 0.6) : 1)
  const at = id => snPoint(L, id)
  const [l1, l2, w1, w2] = [at('l1'), at('l2'), at('w1'), at('w2')]
  // b2 extras: the monthly bill, the road, the antennas, the beam
  const billO = (b === 2 ? A.p(v.pairs[0].bill[1], 0.4) : 1) * (b === 3 ? 1 - A.p('share', 0.4) : b > 3 ? 0 : 1)
  const billXY = P ? [270, 150] : [170, 255]
  const bs = PAIRS.bS
  const roofY = y => y - (P ? 34 : 40) * bs / 2
  const turn = b === 2 ? A.p('directional', 0.8, 0, easeInOut) : 1
  const antO = (b === 2 ? A.p('wireless', 0.4) : 1) * dimOthers
  const a1 = antennaTop(w1[0], roofY(w1[1])), a2 = antennaTop(w2[0], roofY(w2[1]))
  const beamP = b === 2 ? A.p('antennas', 0.7) : 1
  const roadX = (w1[0] + w2[0]) / 2
  const roadO = (b === 2 ? A.p('buildings', 0.4, 0.2) : 1) * dimOthers
  const roadY = P ? [506, 574] : [226, 314]
  // b3: the packet, one way out, the ✓, the troubleshoot chip, the magnifiers
  const bounceT = b === 3 ? since(A, 'share') : -1
  const landK = b === 3 ? A.p('other', 0.5) : 0
  let pk = null
  if (b === 3 && bounceT >= 0) {
    const ph = (bounceT % 1.6) / 1.6
    const tri = ph < 0.5 ? ph * 2 : 2 - ph * 2
    const q = landK > 0 ? mix(tri, 1, landK) : tri
    pk = lerpPt(l1, l2, easeInOut(q))
  }
  const pkO = b === 3 ? A.p('share', 0.3) * (1 - A.p('troubleshoot', 0.4)) : 0
  const checkO = b === 3 ? A.p('other', 0.4, 0.4) * (1 - A.p('troubleshoot', 0.4)) : 0
  const checkXY = P ? [l2[0], l2[1] - 48] : [l2[0] + 54, l2[1]]
  const oneWay = v.oneWay
  const oneWayO = b === 3 ? A.p(oneWay[1], 0.4) : b === 4 ? 1 - A.p('two4', 0.4) : 0
  const oneWayXY = P ? [l1[0], l1[1] - 40, 'middle'] : [l1[0] + 44, l1[1] + 7, 'start']
  const magK = b === 3 ? A.p('ends', 0.7, 0, easeInOut) : 0
  const magO = b === 3 ? A.p('ends', 0.3) : b === 4 ? 1 - A.p('two4', 0.4) : 0
  const magAt = (p0) => (P ? [p0[0] - 18, p0[1] + 44 + 24 * (1 - magK)] : [p0[0] - 52 - 24 * (1 - magK), p0[1] - 8])
  const chips = v.chips
  const chipTs = b === 3 ? A.p(chips[0][1], 0.4) : b === 4 ? 1 - A.p('two4', 0.4) : 0
  const chipBr = b === 5 ? A.p(chips[1][1], 0.4) : 0

  return (
    <g>
      <BrightMap P={P} t={t} reduced={reduced} oAll={mapO} nodes={nodes} links={links} names={names}
        annexO={b === 4 && P ? 0 : Math.max(base, annexPulse)} hulls={annexPulse > 0.001 ? { annex: { o: annexPulse, glow: annexPulse } } : {}}
        tunnel={tunnel} tags={tags} fibLeader={fibO} />
      {/* b4: the address strip */}
      {stripO > 0.001 && (
        <g opacity={stripO}>
          {/* the leader lines: one usable address per end */}
          {leadO > 0.001 && [lead1, lead2].map((d, i) => (
            <path key={i} d={d} fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray={`${A.p('each', 0.5, i * 0.2)} 1`} opacity={leadO} />
          ))}
          <AddrBoxes y={st.y} h={st.h} w={st.w} boxes={boxes} s={st.ts} />
          {words.map((wd, i) => <Lt key={i} x={wordX(i)} y={st.wordY} s={fs} w={800} o={wordO(i)} fill={i === 1 || i === 2 ? 'var(--text-primary)' : 'var(--text-secondary)'}>{wd}</Lt>)}
          {/* the strip's tag: /30 → /31 */}
          <Lt x={tagXY[0]} y={tagXY[1]} s={22} w={800} anchor="start" o={textK * (1 - pp('31', 0.4))}>{s30.tag}</Lt>
          <Lt x={tagXY[0]} y={tagXY[1]} s={22} w={800} anchor="start" o={pp('31', 0.4)}>{s31.whatIf || `if it were a ${s31.tag}`}</Lt>
          {/* /31: both usable */}
          {bothK > 0.001 && [1, 2].map(j => <Check key={j} x={wordX(j)} y={checkY} s={0.65 * mix(0.7, 1, bothK)} o={bothK} />)}
          <Lt x={mathXY[0]} y={mathXY[1]} s={fs} w={800} o={mathK}>{typ(v.mathTag[0], b === 4 ? A.p(v.mathTag[1], 0.3) : 1)}</Lt>
        </g>
      )}
      {/* b2–b3: the three pairs */}
      {pairsO > 0.001 && (
        <g opacity={pairsO}>
          <ShapeNet P={P} t={t} reduced={reduced} layout={L} nodes={pnodes} links={plinks} />
          {/* the road between the two buildings */}
          {roadO > 0.001 && (
            <g opacity={roadO} stroke="var(--text-secondary)" strokeLinecap="round">
              <line x1={roadX - 18} y1={roadY[0]} x2={roadX - 18} y2={roadY[1]} strokeWidth="2.4" />
              <line x1={roadX + 18} y1={roadY[0]} x2={roadX + 18} y2={roadY[1]} strokeWidth="2.4" />
              <line x1={roadX} y1={roadY[0] + 4} x2={roadX} y2={roadY[1] - 4} strokeWidth="2" strokeDasharray="6 6" />
            </g>
          )}
          {/* the beam, then the antennas */}
          {beamP > 0.001 && antO > 0.001 && (() => {
            const s0 = [a1[0] + 10, a1[1]], s1 = [a2[0] - 10, a2[1]]
            const e = lerpPt(s0, s1, beamP)
            return (
              <g opacity={antO}>
                <path d={`M ${s0[0]} ${s0[1]} Q ${(s0[0] + e[0]) / 2} ${s0[1] - 9} ${e[0]} ${e[1]} Q ${(s0[0] + e[0]) / 2} ${s0[1] + 9} ${s0[0]} ${s0[1]} Z`} fill={tint('var(--text-secondary)', 30)} stroke="var(--text-secondary)" strokeWidth="1.6" />
              </g>
            )
          })()}
          <Antenna x={w1[0]} y={roofY(w1[1])} face={mix(-90, 0, turn)} o={antO} />
          <Antenna x={w2[0]} y={roofY(w2[1])} face={mix(-90, -180, turn)} o={antO} />
          {/* the monthly bill on the leased line */}
          {billO > 0.001 && (
            <g opacity={billO}>
              <rect x={billXY[0] - 16} y={billXY[1] - 15} width="32" height="30" rx="6" fill="var(--background)" />
              <StoryGlyph kind="calendar" x={billXY[0]} y={billXY[1]} s={1.2} />
              <Lt x={P ? billXY[0] : billXY[0] + 24} y={P ? billXY[1] - 26 : billXY[1] + 7} s={fs} w={800} anchor={P ? 'middle' : 'start'} o={1}>{typ(v.pairs[0].bill[0], b === 2 ? A.p(v.pairs[0].bill[1], 0.5) : 1)}</Lt>
            </g>
          )}
          {/* tags */}
          {[['leased', 0], ['router', 1], ['wireless', 2]].map(([slot, i]) => {
            const [tx, cue] = v.pairs[i].tag
            const xy = L.tags[slot]
            return <Lt key={slot} x={xy[0]} y={xy[1]} s={fs} w={800} anchor={xy[2]} o={tagO(cue) * (i ? dimOthers : 1)}>{typ(tx, tagP(cue))}</Lt>
          })}
          {/* b3 */}
          {pk && <Dot x={pk[0]} y={pk[1]} o={pkO} />}
          <Check x={checkXY[0]} y={checkXY[1]} s={0.75 * mix(0.6, 1, checkO)} o={checkO} />
          {b === 3 && <Burst x={checkXY[0]} y={checkXY[1]} s={since(A, 'other') - 0.4} reduced={reduced} />}
          <Lt x={oneWayXY[0]} y={oneWayXY[1]} s={fs} w={800} anchor={oneWayXY[2]} o={oneWayO}>{typ(oneWay[0], b === 3 ? A.p(oneWay[1], 0.5) : 1)}</Lt>
          {magO > 0.001 && [l1, l2].map((q, i) => { const m = magAt(q); return <StoryGlyph key={i} kind="magnifier" x={m[0]} y={m[1]} s={P ? 0.9 : 1} o={magO * A.p('ends', 0.4, i * 0.25)} /> })}
        </g>
      )}
      <FourQs P={P} chip={3} o={chipTs} />
      <FourQs P={P} chip={0} o={chipBr} />
    </g>
  )
}

// ====================================================================================================================
// mesh-count (scene mesh)
// ====================================================================================================================
const SIDES = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]]
const SIX = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]
const pairsOf = n => { const out = []; for (let a = 0; a < n; a++) for (let c = a + 1; c < n; c++) out.push([a, c]); return out }
function MeshCount({ A, P, scene }) {
  const v = scene.visual
  const { t, reduced, b } = A
  const G = meshGeo(P)
  const fs = P ? 19 : 20

  // ---------- b0: the four-router mesh ----------
  const nodeO = b === 0 ? mix(0.35, 1, A.p('mesh', 0.5)) : 1
  const ringO = b <= 4 ? 1 : b === 5 ? 1 - A.p('partial', 0.5) : 0
  let n = 4, nFrom = 4, k = 1
  const links = []
  const stubs = []
  let full = 0, fullO = 1
  let hop = 0
  const hi = []
  let labels = 0
  if (b === 0) {
    const failK = A.p('failure', 0.3) * (1 - A.p('full', 0.3))
    const routeHi = A.p('path', 0.4) * (1 - A.p('full', 0.4))
    SIDES.forEach(([a, c], j) => {
      const top = (a === 3 && c === 0) || (a === 0 && c === 1)
      const bottom = (a === 1 && c === 2) || (a === 2 && c === 3)
      links.push({
        a, b: c, p: A.p('mesh', 0.35, 0.15 + j * 0.2),
        hi: Math.max(top || bottom ? routeHi * (bottom ? 1 : 1 - 0.6 * failK) : 0, pulse(A, 'direct', 0.7, j * 0.3)),
        cut: a === 0 && c === 1 ? failK : 0,
      })
    })
    links.push({ a: 1, b: 3, p: A.p('full', 0.6, 0.1), hi: Math.max(A.p('full', 0.3) * (1 - A.p('full', 0.4, 1.0)), pulse(A, 'direct', 0.7, 5 * 0.3)) })
    hop = A.p('hop', 0.3)
  } else if (b === 1) {
    const out = 1 - A.p('count', 0.6)
    SIX.forEach(([a, c]) => links.push({ a, b: c, o: out }))
    hop = 1 - A.p('catch', 0.4)
    labels = A.p('routers', 0.5)
    hi[3] = A.p('d', 0.3) * (1 - A.p('three', 0.4))
  } else labels = b <= 3 ? 1 : 1 - A.p('grows', 0.4)
  // the stubs (b1–b3): from every router toward each other one; they join pairwise in b2
  if (b >= 1 && b <= 3) {
    for (let a = 0; a < 4; a++) {
      for (let c = 0; c < 4; c++) {
        if (a === c) continue
        let p = 1
        if (b === 1) p = a === 0 ? A.p('three', 0.4, (c - 1) * 0.18) : A.p('twelve', 0.4, (a - 1) * 0.12 + c * 0.05)
        const ab = (a === 0 && c === 1) || (a === 1 && c === 0)
        let join = 0, shi = 0
        if (b === 2) {
          const j = SIX.findIndex(([x, y]) => (x === Math.min(a, c) && y === Math.max(a, c)))
          join = ab ? A.p('again', 0.6, 0.3) : A.p('six', 0.6, j * 0.07)
          shi = ab ? Math.max(A.p('ends', 0.3) * (1 - A.p('once', 0.3)), a === 0 ? A.p('once', 0.3) * (1 - A.p('six', 0.4)) : A.p('again', 0.3) * (1 - A.p('six', 0.4))) : 0
        } else if (b === 3) join = 1
        stubs.push({ from: a, to: c, p, join, hi: shi })
      }
    }
  }
  if (b === 4) {
    const five = A.p('five', 0.6, 0, easeInOut), ten = A.p('fortyfive', 0.6, 0, easeInOut), twenty = A.p('hundred', 0.6, 0, easeInOut)
    if (twenty > 0) {
      n = 20; nFrom = 10; k = twenty
      pairsOf(10).forEach(([a, c]) => links.push({ a, b: c, o: 1 - A.p('hundred', 0.35) }))
      full = A.p('hundred', 1.2, 0.15, lin)
    } else if (ten > 0) {
      n = 10; nFrom = 5; k = ten
      pairsOf(5).forEach(([a, c]) => links.push({ a, b: c, o: 1 - A.p('fortyfive', 0.35) }))
      full = A.p('fortyfive', 1.2, 0.15, lin)
    } else if (five > 0) {
      n = 5; nFrom = 4; k = five
      SIX.forEach(([a, c]) => links.push({ a, b: c }))
      ;[0, 1, 2, 3].forEach(a => links.push({ a, b: 4, p: A.p('five', 0.4, 0.4 + a * 0.15) }))
    } else SIX.forEach(([a, c]) => links.push({ a, b: c }))
  }
  if (b >= 5) { n = 20; full = 1; fullO = 1 }
  // b3: each link's two ends pulse (drawn over the ring)
  const endsPulse = b === 3 ? pulse(A, 'ends3', 1.0) : 0

  // ---------- the panel ----------
  const fullTag = v.fullTag
  const tagO = b === 0 ? A.p(fullTag[0][1], 0.4) : b === 1 ? 1 - A.p('catch', 0.4) : 0
  const redK = b === 0 ? A.p(fullTag[1][1], 0.5) : 1
  const worked = dp(v.worked, P)
  const workedO = b === 1 ? A.p(worked[0][1], 0.4) : b <= 3 ? (b >= 2 ? 1 : 0) : b === 4 ? 1 - A.p('grows', 0.4) : 0
  const formulaO = b === 3 ? A.p(v.formula[1], 0.3) : b === 4 ? 1 : b === 5 ? 1 - A.p('partial', 0.4) : 0
  const formulaP = b === 3 ? A.p(v.formula[1], 0.9, 0, lin) : 1
  const lessG = b === 3 ? A.p('less', 0.3) * (1 - A.p('two', 0.3)) : 0
  const twoG = b === 3 ? Math.max(A.p('two', 0.3) * (1 - A.p('devices', 0.4)), pulse(A, 'halve', 1.2)) : 0
  const subO = b === 3 ? A.p(v.formulaSub[1], 0.4) : b === 4 ? 1 - A.p('grows', 0.4) : 0
  const starO = b === 3 ? A.p(v.memorize[1], 0.4) : b === 4 ? 1 - A.p('grows', 0.4) : 0
  const starP = b === 3 ? A.p(v.memorize[1], 0.9, 0, lin) : 1
  const gr = v.growth
  const tableO = b === 4 ? 1 : b === 5 ? 1 - A.p('partial', 0.4) : 0
  const rowO = i => (b === 4 ? A.p(gr.rows[i].cue, 0.4, 0.5) : 1)
  const keptD = dp(gr.kept, P)
  const chipO = b === 1 ? A.p(v.chip[1], 0.4) : b <= 4 && b > 1 ? 1 : b === 5 ? 1 - A.p('partial', 0.4) : 0
  const panel = {
    header: { o: tableO * (b === 4 ? A.p('grows', 0.4) : 1), p: b === 4 ? A.p('grows', 0.7) : 1 },
    // phone rows are drawn here in three aligned columns, so the "× 4+" bracket can sit on the links column
    rows: gr.rows.map((r, i) => ({ cells: r.cells, ptext: r.phone, o: P ? 0 : tableO * rowO(i) })),
    kept: P
      ? [{ text: tableO > 0 && (b === 4 ? A.p(keptD[1][1], 0.3) : 1) > 0.5 ? keptD[1][0] : keptD[0][0], o: tableO * (b === 4 ? A.p(keptD[0][1], 0.3) : 1), p: b === 4 ? (A.p(keptD[1][1], 0.3) > 0.5 ? 1 : A.p(keptD[0][1], 0.6)) : 1 }]
      : keptD.map(([tx, cue]) => ({ text: tx, o: tableO * (b === 4 ? A.p(cue, 0.3) : 1), p: b === 4 ? A.p(cue, 0.6) : 1 })),
  }
  // the formula with its parts (exact glows)
  const fG = P ? [270, 420, 'middle', 24] : [540, 120, 'start', 28]
  const fParts = [{ t: 'n × ' }, { t: '(n − 1)', glow: lessG }, { t: ' ' }, { t: '÷ 2', glow: twoG }]
  // the worked line(s)
  let workedLines
  if (P) {
    const stage = b === 1 ? 0 : b === 2 ? (A.p('six', 0.3) > 0.5 ? 2 : A.p('divided', 0.3) > 0.5 ? 1 : 0) : 2
    workedLines = [{ text: worked[stage][0], p: b === 1 ? A.p(worked[0][1], 0.8) : 1 }]
  } else {
    const l2 = b === 2 ? (A.p(worked[2][1], 0.3) > 0.5 ? worked[2][0] : worked[1][0]) : worked[2][0]
    workedLines = [{ text: worked[0][0], p: b === 1 ? A.p(worked[0][1], 0.8) : 1 }, { text: l2, o: b === 2 ? A.p(worked[1][1], 0.3) : b >= 3 ? 1 : 0, p: b === 2 ? (A.p(worked[2][1], 0.3) > 0.5 ? mix(0.27, 1, A.p(worked[2][1], 0.6)) : A.p(worked[1][1], 0.4)) : 1 }]
  }
  // the memorize tag: one line on phones, two on desktop (it would run off the frame)
  const star = v.memorize[0]
  const starLines = P ? [star] : [star.slice(0, star.indexOf(',') + 1), star.slice(star.indexOf(',') + 2)]

  // ---------- b5: the partial example ----------
  const partO = b === 5 ? A.p('partial', 0.6, 0.2) : b === 6 ? 1 - A.p('radio', 0.5) : b > 6 ? 0 : 0
  const pt = v.partial
  const ptag = dp(pt.tag, P)
  const pg = (cue, d = 0.5) => (b === 5 ? A.p(cue, d) : 1)
  const balK = b === 5 ? A.p(pt.balance[0][1], 0.5) : 1
  const tiltIn = b === 5 ? A.p(pt.balance[0][1], 0.8, 0.2, easeInOut) : 1
  const level = b === 5 ? A.p(pt.balance[1][1], 0.9, 0, easeInOut) : 1
  const tilt = 9 * tiltIn * (1 - level)
  const balXY = P ? [270, 572] : [720, 300]
  const PGeo = { tag1: P ? [270, 500] : [540, 120], tag2: P ? null : [540, 146], wans: P ? [270, 540] : [720, 438] }

  // ---------- b6: wireless mesh ----------
  const wO = b === 6 ? A.p('radio', 0.6, 0.2) : b > 6 ? 1 : 0
  const wl = v.wireless
  const W = shapeLayouts(P).wireless
  const aps = W.nodes.filter(q => q.kind === 'ap').map(q => q.at)
  const w = cue => (b === 6 ? A.p(cue, 0.5) : 1)
  // the relayed packet: ap4 → ap3 → ap2 → ap1, one hop at a time
  let relay = null
  if (b === 6) {
    const s = since(A, 'relay')
    if (s >= 0 && s < 3.4) {
      const hopN = Math.min(2, Math.floor(s / 0.9)), f = clamp((s - hopN * 0.9) / 0.65)
      const from = aps[3 - hopN], to = aps[2 - hopN]
      relay = { xy: lerpPt(from, to, easeInOut(f)), o: s < 0.2 ? s / 0.2 : s > 3.0 ? (3.4 - s) / 0.4 : 1 }
    }
  }

  return (
    <g>
      <MeshRing P={P} t={t} n={n} nFrom={nFrom} k={k} o={ringO} nodeO={nodeO} hi={hi} labels={labels}
        links={links} full={full} fullO={fullO} stubs={stubs} hop={P ? 0 : hop} panel={panel.header && b >= 4 ? panel : undefined} />
      {/* phone: the "1 hop" pills, placed by hand (the small ring would crowd the shared placement) */}
      {P && hop > 0.001 && b <= 1 && (() => {
        const c = G.c
        const spots = SIX.map(([a, d]) => {
          const pa = ringPos(P, 4, a), pd = ringPos(P, 4, d)
          if (Math.abs(a - d) === 2) return null
          const m = lerpPt(pa, pd, 0.5), dx = m[0] - c[0], dy = m[1] - c[1], l = Math.hypot(dx, dy) || 1
          return [m[0] + (dx / l) * 14, m[1] + (dy / l) * 14]
        })
        return spots.filter(Boolean).map(([x, y], i) => <g key={`hp${i}`} opacity={hop}><rect x={x - 30} y={y - 14} width="60" height="26" rx="13" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="1.8" /><Txt x={x} y={y + 6} s={19} w={800}>1 hop</Txt></g>)
      })()}
      {P && hop > 0.001 && b <= 1 && <Txt x={270} y={386} s={19} w={700} fill="var(--text-secondary)" o={hop}>diagonals: 1 hop</Txt>}
      {/* b4: the growth rows (phone, three columns) and the "× 4+" bracket on the LINKS column (45 → 190) */}
      {tableO > 0.001 && P && gr.rows.map((r, i) => rowO(i) > 0.001 && (
        <g key={`gr${i}`} opacity={tableO * rowO(i)}>
          <Txt x={128} y={G.panel.rows[i]} s={21} w={700} anchor="end">{`${r.cells[0]} →`}</Txt>
          <Txt x={144} y={G.panel.rows[i]} s={21} w={800} anchor="start">{`${r.cells[1]} links`}</Txt>
          <Txt x={478} y={G.panel.rows[i]} s={19} w={600} anchor="end" fill="var(--text-secondary)">{`${r.cells[2]} each`}</Txt>
        </g>
      ))}
      {tableO > 0.001 && (() => {
        const bo = tableO * (b === 4 ? A.p(gr.bracket[1], 0.4) : 1)
        if (bo <= 0.001) return null
        const [bx, y0, y1] = P ? [300, G.panel.rows[1] - 18, G.panel.rows[2] + 4] : [752, 312, 376]
        return (
          <g opacity={bo}>
            <path d={`M ${bx - 10} ${y0} L ${bx} ${y0} L ${bx} ${y1} L ${bx - 10} ${y1}`} fill="none" stroke={WARN} strokeWidth="3" strokeLinejoin="round" />
            <Txt x={bx + 10} y={(y0 + y1) / 2 + 7} s={19} w={800} anchor="start" fill={WARN}>{gr.bracket[0]}</Txt>
          </g>
        )
      })()}
      {/* b3: the link ends pulse */}
      {endsPulse > 0.001 && SIX.flatMap(([a, c]) => [[a, c], [c, a]]).map(([a, c], i) => {
        const pa = ringPos(P, 4, a), pc = ringPos(P, 4, c)
        const len = Math.hypot(pc[0] - pa[0], pc[1] - pa[1])
        const q = lerpPt(pa, pc, 22 / len)
        return <circle key={i} cx={q[0]} cy={q[1]} r={4 + 5 * endsPulse} fill={WARN} opacity={0.8 * endsPulse} />
      })}
      {/* b0–b1: the packet over the two routes */}
      {b === 0 && (() => {
        const p3 = ringPos(P, 4, 3), p0 = ringPos(P, 4, 0), p1 = ringPos(P, 4, 1), p2 = ringPos(P, 4, 2)
        const s1 = since(A, 'path'), s2 = since(A, 'failure')
        const out = []
        if (s1 >= 0 && s2 < 0) {
          const q = clamp(s1 / 1.8)
          const xy = pointAlong([p3, p0, p1], easeInOut(q) * 0.82)
          out.push(<Dot key="a" x={xy[0]} y={xy[1]} o={clamp(s1 / 0.2)} />)
        }
        if (s2 >= 0) {
          const q = clamp((s2 - 0.3) / 1.4)
          const xy = pointAlong([p3, p2, p1], easeInOut(q))
          out.push(<Dot key="b" x={xy[0]} y={xy[1]} o={clamp(s2 / 0.2) * (1 - A.p('full', 0.3))} />)
          const ck = clamp((s2 - 1.7) / 0.3) * (1 - A.p('full', 0.3))
          out.push(<Check key="c" x={p1[0] + (P ? 0 : 40)} y={p1[1] + (P ? 40 : -36)} s={0.7} o={ck} />)
        }
        return out
      })()}
      {/* the full-mesh tag */}
      {tagO > 0.001 && (P
        ? <Txt x={G.panel.tag[0]} y={G.panel.tag[1]} s={24} w={800} o={tagO}>{redK > 0.5 ? fullTag[1][0] : typ(fullTag[0][0], b === 0 ? A.p(fullTag[0][1], 0.5) : 1)}</Txt>
        : <g opacity={tagO}>
          <Txt x={540} y={120} s={26} w={800} anchor="start">{typ(fullTag[0][0], b === 0 ? A.p(fullTag[0][1], 0.5) : 1)}</Txt>
          <Txt x={540} y={154} s={21} w={700} anchor="start" fill="var(--text-secondary)" o={redK}>{typ(fullTag[1][0].slice(fullTag[0][0].length + 1), redK)}</Txt>
        </g>)}
      {/* b1–b4: worked lines */}
      {workedO > 0.001 && workedLines.map((wl2, i) => (wl2.o ?? 1) > 0.001 && (
        <Txt key={i} x={P ? 270 : 540} y={P ? 456 : 178 + i * 28} s={P ? 21 : 22} w={700} anchor={P ? 'middle' : 'start'} o={workedO * (wl2.o ?? 1)}>{typ(wl2.text, wl2.p)}</Txt>
      ))}
      {/* b3–b4: the formula, its sub and the memorize tag */}
      <GlowText x={fG[0]} y={fG[1]} s={fG[3]} anchor={fG[2]} parts={fParts} p={formulaP} o={formulaO} />
      {subO > 0.001 && <Txt x={G.panel.sub[0]} y={P ? 520 : 145} s={19} w={600} anchor={G.panel.sub[2]} fill="var(--text-secondary)" o={subO}>{typ(v.formulaSub[0], b === 3 ? A.p(v.formulaSub[1], 0.6) : 1)}</Txt>}
      {starO > 0.001 && starLines.map((sl, i) => (
        <Txt key={i} x={P ? 270 : 540 + (i ? 26 : 0)} y={P ? 488 : 248 + i * 26} s={P ? 20 : 21} w={800} anchor={P ? 'middle' : 'start'} fill="var(--purple-text)" o={starO}>{typ(sl, P ? starP : i ? clamp((starP - 0.8) * 5) : clamp(starP * 1.25))}</Txt>
      ))}
      {/* b5: partial mesh */}
      {partO > 0.001 && (
        <g opacity={partO}>
          <PartialMesh P={P} t={t} dc={pg(pt.dataCenters[1])} office={pg(pt.offices[1])} branchLbl={pg(pt.branch, 0.4)}
            inner={b === 5 ? A.p('other', 1.0, 0, lin) : 1} outer={b === 5 ? A.p('branch', 0.8, 0.3, lin) : 1}
            hiV={b === 5 ? [0, pulse(A, 'data', 1.2), pulse(A, 'data', 1.2), 0, 0] : []} hiB={b === 5 ? [1, 1, 1].map((_, i) => pulse(A, 'branch', 1.0, i * 0.25)) : []} />
          {P
            ? <Txt x={PGeo.tag1[0]} y={PGeo.tag1[1]} s={fs} w={800} o={pg(ptag[0][1], 0.3)}>{pg(ptag[1][1], 0.3) > 0.5 ? typ(ptag[1][0], mix(0.42, 1, pg(ptag[1][1], 0.6))) : typ(ptag[0][0], pg(ptag[0][1], 0.5))}</Txt>
            : <g>
              <Txt x={PGeo.tag1[0]} y={PGeo.tag1[1]} s={24} w={800} anchor="start" o={pg(ptag[0][1], 0.3)}>{typ(ptag[0][0], pg(ptag[0][1], 0.5))}</Txt>
              <Txt x={PGeo.tag2[0]} y={PGeo.tag2[1] + 6} s={21} w={700} anchor="start" o={pg(ptag[1][1], 0.3)}>{typ(ptag[1][0], pg(ptag[1][1], 0.7))}</Txt>
            </g>}
          <Balance x={balXY[0]} y={balXY[1]} L={P ? 82 : 82} tilt={tilt} o={balK} left={pt.balance[0][0]} leftO={balK} right={pt.balance[1][0]} rightO={pg(pt.balance[1][1], 0.4)} fs={fs} post={P ? 52 : 70} />
          <Txt x={PGeo.wans[0]} y={PGeo.wans[1]} s={P ? 20 : 22} w={800} anchor="middle" o={pg(pt.wans[1], 0.3)}>{typ(pt.wans[0], pg(pt.wans[1], 0.6))}</Txt>
        </g>
      )}
      {/* b6: wireless mesh */}
      {wO > 0.001 && (
        <g opacity={wO}>
          <WirelessRow P={P} t={t} reduced={reduced} arcs={w('home')} apHi={[w('only')]} cable={b === 6 ? A.p(wl.wired[1], 0.6) : 1}
            sw={w(wl.wired[1])} wired={b === 6 ? A.p(wl.wired[1], 0.4, 0.5) : 1} bars={w('tradeoff')} split={w('resend')}
            drop={b === 6 ? A.p(wl.slower[1], 0.8, 0, easeInOut) : 1} slower={b === 6 ? A.p(wl.slower[1], 0.4, 0.4) : 1} glow={w('wired')} />
          {relay && <Dot x={relay.xy[0]} y={relay.xy[1]} o={relay.o} />}
        </g>
      )}
      <FourQs P={P} chip={1} o={chipO} />
    </g>
  )
}

// ====================================================================================================================
// tri-clinics (scene clinics)
// ====================================================================================================================
function TriClinics({ A, P, scene }) {
  const v = scene.visual
  const { t, reduced, b } = A
  const fs = P ? 19 : 20
  const Ls = shapeLayouts(P)
  const L = Ls.clinics
  const hq = snPoint(L, 'hq'), north = snPoint(L, 'north'), south = snPoint(L, 'south')

  // ---------- the triangle ----------
  // b6: the triangle steps back on «turn» and leaves as the six offices draw («six»), so the frame is never empty
  const triO = b <= 5 ? 1 : b === 6 ? (1 - 0.75 * A.p('turn', 0.5)) * (1 - A.p('six', 0.5)) : 0
  const brighten = cue => (b === 0 ? mix(0.35, 1, A.p(cue, 0.4)) : 1)
  // HQ down: b2 (power → full) and b4 (power2 → eighteen)
  const deadK = b === 2 ? A.p('power', 0.3) : b === 3 ? 1 - A.p('full', 0.4) : b === 4 ? A.p('power2', 0.3) : b === 5 ? 1 - A.p('eighteen', 0.4) : 0
  const snowK = b === 2 ? A.p('storm', 0.9, 0, easeInOut) : b === 3 ? 1 - A.p('full', 0.4) : 0
  const sitesPulse = b === 3 ? pulse(A, 'sites', 1.0) : 0
  const hairpin = b === 1 ? A.p('hairpin', 0.4) : b === 2 ? 1 - A.p('storm', 0.4) : b === 5 ? pulse(A, 'trace5', 0.8) : 0
  const direct = b === 5 ? pulse(A, 'trace5', 0.8, 0.8) : 0
  const nsP = b < 3 ? 0 : b === 3 ? A.p('straight', 0.9) : 1
  const nsHi = b === 3 ? A.p('straight', 0.2) * (1 - A.p('straight', 0.5, 1.0)) : 0
  const nodes = {
    hq: { o: brighten('hq'), dead: deadK, hi: sitesPulse },
    north: { o: brighten('north'), hi: sitesPulse },
    south: { o: brighten('south'), hi: sitesPulse },
  }
  const links = {
    'hq-north': { p: b === 0 ? A.p('ln', 0.8) : 1, hi: hairpin },
    'hq-south': { p: b === 0 ? A.p('ls', 0.8) : 1, hi: hairpin },
    'north-south': { p: nsP, hi: Math.max(nsHi, direct), c: nsHi > 0.3 ? WARN : undefined },
  }
  // the packet North → HQ → South (b1)
  let pk = null
  if (b === 1) {
    const s = since(A, 'path')
    if (s >= 0) {
      const q1 = A.p('path', 1.0, 0, lin), q2 = A.p('hop1', 0.8, 0, lin)
      pk = { xy: q2 > 0 ? lerpPt(hq, south, q2) : lerpPt(north, hq, q1), o: clamp(s / 0.2) * (1 - A.p('hairpin', 0.4, 0.8)) }
    }
  }
  // b4: packets North ↔ South over the new link while HQ is down
  const talkK = b === 4 ? A.p('talking', 0.4) * 1 : 0
  const talkS = b === 4 ? since(A, 'talking') : -1
  const talkCheck = b === 4 ? A.p('talking', 0.3, 1.2) : 0
  const nsMid = lerpPt(north, south, 0.5)
  const plus1 = v.newLinkTag
  const plus1O = b === 4 ? A.p(plus1[1], 0.4) : b === 5 ? 1 - A.p('eighteen', 0.4) : 0
  const plus1XY = P ? [nsMid[0], nsMid[1] - 18] : [nsMid[0], nsMid[1] + 34]
  // HQ's SPOF tag (b2)
  const spofO = b === 2 ? A.p(v.hqSpof[1], 0.3) : b === 3 ? 1 - A.p('full', 0.4) : 0
  const spofXY = P ? [246, 100] : [270, 104]
  // the drifting snow cloud
  const snowXY = [hq[0] - 70 * (1 - snowK), hq[1] - (P ? 40 : 40)]

  // ---------- the counter pill ----------
  const ctr = v.counter
  // which entries belong to which beat: 0 (b0), 1–3 (b3), 4–7 (b5); the latest one whose cue has passed shows
  const latest = (from, to, dflt0) => { let c = dflt0; for (let i = from; i <= to; i++) if (A.since(ctr[i].cue) >= 0) c = i; return c }
  const ci = b <= 2 ? 0 : b === 3 ? latest(1, 3, 0) : b === 4 ? 3 : b === 5 ? latest(4, 7, 3) : 7
  const cur = ci >= 0 ? ctr[ci] : null
  const ctrO = (b === 0 ? A.p('count', 0.3) : 1) * (b === 6 ? 1 - A.p('turn', 0.4) : b > 6 ? 0 : 1)
  const ctrPop = cur ? pulse(A, cur.cue, 0.5) : 0
  const ctrHi = b === 5 ? A.p('lot', 0.3) * (1 - A.p('twenty', 0.3)) : 0
  const ctrXY = P ? [270, 386] : [300, 300]
  let ctrLines = null
  if (cur) {
    if (P) {
      const ptxt = cur.p
      ctrLines = cur.warn ? [{ parts: [{ t: '20 sites: ' }, { t: ptxt.replace('20 sites: ', ''), c: WARN }] }] : [{ text: ptxt }]
      if (cur.warn) ctrLines[0].text = ptxt
    } else ctrLines = cur.d.map((tx, i) => ({ text: tx, c: cur.warn && i === 1 ? WARN : undefined }))
  }

  // ---------- the traceroute card ----------
  // phone: the card starts at y 440 so the counter pill above it (y 366–406) keeps clear of it (round 1)
  const card = P ? { x: 24, y: 440, w: 492, s: 19, pitch: 40 } : { x: 560, y: 110, w: 360, s: 20, pitch: 50 }
  const tr = v.trace
  const firstO = b === 1 ? A.p(tr.first[0][1], 0.3) : b === 2 ? 1 - A.p('reach', 0.3) : 0
  const pingO = b === 2 ? A.p('reach', 0.3, 0.2) : b === 3 ? 1 - A.p('full', 0.4) : 0
  const againO = b === 4 ? A.p('again', 0.3) : b === 5 ? 1 - A.p('eighteen', 0.4) : 0
  const frameO = Math.max(firstO, pingO, againO)
  const entries = []
  if (firstO > 0.001) tr.first.forEach(([tx, cue], i) => entries.push({ text: tx, o: firstO * (b === 1 ? A.p(cue, 0.2) : 1), typed: b === 1 ? A.p(cue, i ? 0.5 : 0.9, 0, lin) : 1 }))
  else if (pingO > 0.001) {
    tr.ping.slice(0, 2).forEach(([tx], i) => entries.push({ text: tx, o: pingO, typed: b === 2 ? (i ? A.p('reach', 0.45, 0.4, lin) : A.p('reach', 0.4, 0, lin)) : 1 }))
    entries.push({ text: '', o: 0 })
  }
  else if (againO > 0.001) tr.again.forEach(([tx], i) => entries.push({ text: tx, o: againO, typed: b === 4 ? A.p('again', i ? 0.5 : 0.8, i ? 1.0 : 0, lin) : 1 }))
  const isPing = pingO > 0.001 && firstO <= 0.001
  const LL = logLayout(P, card)
  const failLine = tr.ping[2]
  const failO = b === 2 ? A.p(failLine[1], 0.3) : b === 3 ? 1 - A.p('full', 0.4) : 0
  const hops = v.hopsTags
  const hopsXY = P ? [504, LL.base(1)] : [920, LL.height(3) + card.y + 30]
  const hopXY = P ? [504, LL.base(1)] : [920, LL.height(2) + card.y + 30]
  const twoHopsO = b === 1 ? A.p(hops[0][1], 0.3) : b === 2 ? 1 - A.p('reach', 0.3) : 0
  const oneHopO = b === 4 ? A.p(hops[1][1], 0.3) : b === 5 ? 1 - A.p('eighteen', 0.4) : 0

  // ---------- the dock chip ----------
  const deck = v.board.deck
  const card3 = deck.find(c => c.id === v.dockCard)
  const dockO = b === 0 ? A.p(v.dockCue, 0.5) : 1
  const dockDone = b === 4 ? A.p(v.dockDone, 0.3) > 0.5 : b > 4
  const dockSlide = b === 0 ? 1 - A.p(v.dockCue, 0.6, 0, easeInOut) : 0

  // ---------- b5: the lab strip ----------
  const lab = v.lab
  const labO = b === 5 ? A.p(lab.cue, 0.4) : b === 6 ? 1 - A.p('turn', 0.4) : 0
  const labY = P ? 570 : 456

  // ---------- b6–b7: the six offices ----------
  const R6 = Ls.ring6
  const ringO = b === 6 ? A.p('six', 0.4) : b > 6 ? 1 : 0
  const rnodes = {}
  R6.nodes.forEach((nd, i) => { rnodes[nd.id] = { o: b === 6 ? A.p('six', 0.4, i * 0.12) : 1 } })
  const rlinks = {}
  R6.links.forEach((l, j) => { rlinks[`${l.a}-${l.b}`] = { p: b === 7 ? A.p('fifteen', 0.35, j * 0.06) : 0 } })
  const rc = P ? [270, 210] : [300, 290]
  const turnPill = v.turn
  const turnO = b === 6 ? A.p(turnPill.pill[1], 0.4) : b === 7 ? 1 - A.p('five', 0.4) : 0
  const qO = b === 6 ? A.p(turnPill.q[1], 0.4) : b > 6 ? 1 : 0
  const is15 = b === 7 && A.p(v.centre15[1], 0.3) > 0.5
  const slotO = b === 6 ? A.p(turnPill.slot[1], 0.4) : b === 7 ? 1 - A.p('five', 0.3) : 0
  const ans = v.answer
  let ansText = null, ansP = 1
  if (b === 7) {
    for (let i = ans.length - 1; i >= 0; i--) if (A.p(ans[i][1], 0.01) > 0.5) { ansText = ans[i][0]; ansP = i ? mix(ans[i - 1][0].length / ans[i][0].length, 1, A.p(ans[i][1], 0.4)) : A.p(ans[i][1], 0.4); break }
  }
  const slotXY = P ? [270, 436, 'middle', 24] : [540, 290, 'start', 26]
  const halveK = b === 7 ? A.p('halve', 0.3) : 0
  const trapO = b === 7 ? A.p(v.trapTag[1], 0.4) : 0
  const hintO = b === 6 ? A.p(turnPill.slot[1], 0.4, 0.5) : b === 7 ? 1 - A.p('five', 0.4) : 0
  // desktop: the answer's "= 15 links" goes on a second line (one line would run off the frame)
  let ansLine1 = ansText, ansLine2 = null
  if (!P && ansText && ansText.includes(' = 15')) { ansLine1 = ansText.slice(0, ansText.indexOf(' = 15')); ansLine2 = ansText.slice(ansText.indexOf(' = 15') + 1); ansP = 1 }
  // the "÷ 2" part position (for the ✓), estimated from the prefix length
  const divIdx = ansLine1 ? ansLine1.indexOf('÷') : -1
  const cw = slotXY[3] * 0.62
  const divX = P ? 270 - (ansLine1 || '').length * cw / 2 + divIdx * cw + 1.6 * cw : 540 + divIdx * cw + cw

  return (
    <g>
      {triO > 0.001 && (
        <g opacity={triO}>
          <ShapeNet P={P} t={t} reduced={reduced} layout={L} nodes={nodes} links={links} />
          {snowK > 0.001 && <StoryGlyph kind="snow" x={snowXY[0]} y={snowXY[1]} s={P ? 1.0 : 1.2} c="var(--text-secondary)" o={snowK} />}
          {pk && <Dot x={pk.xy[0]} y={pk.xy[1]} o={pk.o} />}
          {talkK > 0.001 && [0, 1].map(i => {
            const ph = ((talkS + i * 0.7) % 1.4) / 1.4
            const xy = i ? lerpPt(south, north, ph) : lerpPt(north, south, ph)
            return <Dot key={i} x={xy[0]} y={xy[1] + (i ? 9 : -9)} r={7} o={talkK * (ph > 0.12 && ph < 0.88 ? 1 : 0.4)} />
          })}
          <Check x={nsMid[0]} y={nsMid[1] + (P ? 24 : -34)} s={0.7} o={talkCheck * (b === 4 ? 1 : 0)} />
          <Lt x={plus1XY[0]} y={plus1XY[1]} s={fs} w={800} o={plus1O} fill={WARN}>{plus1[0]}</Lt>
          <Lt x={spofXY[0]} y={spofXY[1]} s={fs} w={800} anchor="end" o={spofO} fill={WARN}>{v.hqSpof[0]}</Lt>
        </g>
      )}
      <CountPill x={ctrXY[0]} y={ctrXY[1]} lines={ctrLines} o={ctrO * (cur ? 1 : 0)} hi={ctrHi} fs={fs} pop={ctrPop} minW={P ? 0 : 150} />
      {/* the trace card */}
      {frameO > 0.001 && (
        <g>
          <LogLines P={P} {...card} entries={entries.length ? entries : [{ text: '', o: 0 }]} frameO={frameO} />
          {isPing && <MonoLine x={LL.tx} y={LL.base(2)} s={card.s} text={failLine[0]} p={b === 2 ? A.p(failLine[1], 0.7, 0, lin) : 1} o={failO} fill={FAULT_TEXT} />}
        </g>
      )}
      <Lt x={hopsXY[0]} y={hopsXY[1]} s={fs} w={800} anchor="end" o={twoHopsO}>{hops[0][0]}</Lt>
      <Lt x={hopXY[0]} y={hopXY[1]} s={fs} w={800} anchor="end" o={oneHopO}>{hops[1][0]}</Lt>
      {/* the dock chip: card 3 */}
      <g transform={`translate(0 ${-14 * dockSlide})`}>
        <DockChip P={P} text={dockDone ? card3.dockDone : card3.dock} mark={dockDone ? 'done' : 'open'} o={dockO} hi={b === 4 ? pulse(A, v.dockDone, 1.2) : 0} />
      </g>
      {b === 4 && <Burst x={P ? 470 : 70} y={46} s={since(A, v.dockDone)} reduced={reduced} up />}
      <LabStrip P={P} y={labY} lab={lab.lab} text={lab.text} sub={lab.sub} subP={b === 5 ? A.p(lab.cue, 1.2, 0.6, lin) : 1} p={b === 5 ? A.p(lab.cue, 0.7) : 1} o={labO} />
      {/* b6–b7: your turn */}
      {turnO > 0.001 && (
        P
          ? <CountPill x={270} y={378} lines={[{ text: turnPill.pill[0] }]} o={turnO} fs={19} />
          : <CountPill x={920 - (turnPill.pill[0].length * 20 * 0.62 + 30) / 2} y={48} lines={[{ text: turnPill.pill[0] }]} o={turnO} fs={20} />
      )}
      {ringO > 0.001 && (
        <g opacity={ringO}>
          <ShapeNet P={P} t={t} reduced={reduced} layout={R6} nodes={rnodes} links={rlinks} />
          <CountPill x={rc[0]} y={rc[1]} lines={[{ text: is15 ? v.centre15[0] : turnPill.q[0] }]} o={qO} fs={fs} pop={b === 7 ? pulse(A, v.centre15[1], 0.5) : 0} />
        </g>
      )}
      {slotO > 0.001 && (
        <g opacity={slotO}>
          <rect x={P ? slotXY[0] - 100 : slotXY[0] - 14} y={slotXY[1] - 34} width={P ? 200 : 210} height="48" rx="10" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="7 6" />
          <Txt x={P ? slotXY[0] : slotXY[0]} y={slotXY[1]} s={slotXY[3]} w={800} anchor={slotXY[2]}>{typ(turnPill.slot[0], b === 6 ? A.p(turnPill.slot[1], 0.5) : 1)}</Txt>
        </g>
      )}
      {ansText && (
        <g>
          <GlowText x={slotXY[0]} y={slotXY[1]} s={slotXY[3]} anchor={slotXY[2]} p={ansP}
            parts={divIdx >= 0 ? [{ t: ansLine1.slice(0, divIdx) }, { t: ansLine1.slice(divIdx, divIdx + 3), glow: halveK }, { t: ansLine1.slice(divIdx + 3) }] : [{ t: ansLine1 }]} />
          {ansLine2 && <Txt x={slotXY[0] + 26} y={slotXY[1] + 38} s={slotXY[3]} w={800} anchor="start" o={A.p('fifteen', 0.3)}>{typ(ansLine2, A.p('fifteen', 0.5))}</Txt>}
          {divIdx >= 0 && <Check x={divX} y={slotXY[1] - (P ? 44 : 48)} s={0.65 * mix(0.6, 1, halveK)} o={halveK} />}
          {divIdx >= 0 && <Burst x={divX} y={slotXY[1] - (P ? 44 : 48)} s={since(A, 'halve')} reduced={reduced} />}
        </g>
      )}
      {/* b6 «remember»: the rule, spoken, as a hint under the slot */}
      {hintO > 0.001 && <Txt x={P ? 270 : 540} y={P ? 478 : 344} s={19} w={800} anchor={P ? 'middle' : 'start'} fill="var(--purple-text)" o={hintO}>{typ(v.turn.hint || '★ everyone × everyone else ÷ 2', b === 6 ? A.p(turnPill.slot[1], 1.2, 0.6, lin) : 1)}</Txt>}
      {trapO > 0.001 && (P
        ? <Lt x={270} y={478} s={19} w={800} fill={WARN} o={trapO}>{typ(v.trapTag[0], A.p(v.trapTag[1], 0.7))}</Lt>
        : <Lt x={540} y={372} s={19} w={800} anchor="start" fill={WARN} o={trapO}>{typ(v.trapTag[0], A.p(v.trapTag[1], 0.7))}</Lt>)}
    </g>
  )
}

// ====================================================================================================================
// hybrid-names (scene hybrid)
// ====================================================================================================================
function HybridNames({ A, P, scene }) {
  const v = scene.visual
  const { t, reduced, b } = A
  const fs = P ? 19 : 20
  const S = brightSlots(P)

  // ---------- the map (b0–b3) ----------
  const base = b === 0 ? mix(0.35, 1, A.p('brightwaters', 0.6)) : 1
  // b4: «outside» the map steps back to 25% and leaves as the chain draws («pet-supply»), so the frame is never empty
  const mapO = b <= 3 ? base : b === 4 ? (1 - 0.75 * A.p('outside', 0.6)) * (1 - A.p('petsupply', 0.5)) : 0
  const names = v.names
  const nm = slot => names.find(q => q.slot === slot)
  // shape tags fade on «weak» (b3)
  const shapeOut = b < 3 ? 1 : b === 3 ? 1 - A.p('weak', 0.4) : 0
  const tagPulse = b === 3 ? pulse(A, 'normal', 0.9) : 0
  const tagBlink = 1 - 0.45 * tagPulse
  const shown = (cue, beat) => (b < beat ? 0 : b === beat ? A.p(cue, 0.3) : 1)
  const typed = (cue, beat, d = 0.5, delay = 0) => (b < beat ? 0 : b === beat ? A.p(cue, d, delay) : 1)
  const tags = []
  // round 1: only the shape being named is at full; the earlier shape labels step back to 35% as each new one is named,
  // and all come back together on «whole» (b3)
  const ORDER = ['desks', 'annex', 'fiber', 'provider', 'modem', 'hub', 'tunnel']
  const focus = cue => {
    const k = ORDER.indexOf(cue)
    const back = k >= 0 && k < ORDER.length - 1 ? A.p(ORDER[k + 1], 0.4) : 0
    return mix(mix(1, 0.35, back), 1, b === 3 ? A.p('whole', 0.4) : b > 3 ? 1 : 0)
  }
  const pushLines = (slot, text, cue, beat, extra = {}) => {
    const lines = Array.isArray(text) ? text : [text]
    lines.forEach((tx, i) => tags.push({ slot, line: i, text: tx, o: shown(cue, beat) * shapeOut * tagBlink * focus(cue), p: typed(cue, beat, 0.5, i * 0.25), ...extra }))
  }
  // b1
  pushLines(P ? 'pLeft' : 'left', P ? nm('left').pText : nm('left').text, 'desks', 1)
  if (!P) pushLines('annexTag', nm('annexTag').text, 'annex', 1)
  pushLines('fib', nm('fib').text, 'fiber', 1)
  // b2
  pushLines('wanL', nm('wanL').text, 'provider', 2)
  // phone: the modem link's tag goes UNDER the link (above it, it stacked into the wanL tag as one block of text)
  pushLines('wanM', nm('wanM').text, 'modem', 2)
  if (P) tags.slice(-2).forEach((tg, i) => Object.assign(tg, { x: 178, y: 264 + i * 22, anchor: 'middle' }))
  // phone: "hub and spoke" sits right of the Cloud's column, under the ISP outline (in its slot the VPN tube ran through it)
  pushLines('isp', nm('isp').text, 'hub', 2, P ? { x: 428, y: 180, anchor: 'middle' } : {})
  ;(Array.isArray(nm('tun').text) ? nm('tun').text : [nm('tun').text]).forEach((tx, i) => tags.push({ slot: 'tun', line: i, text: tx, o: shown('tunnel', 2) * shapeOut * tagBlink * focus('tunnel'), p: typed('tunnel', 2, 0.5, i * 0.25), ...(P ? shiftSlot(P, 'tun', i, -12) : {}) }))
  // b3: the SPOF tags (amber)
  const spofsPulse = b === 3 ? pulse(A, v.spofsPulse, 1.0) : 0
  const spofO = cue => (b === 3 ? A.p(cue, 0.3) : 0) * (1 - 0.4 * spofsPulse)
  const sp = v.spofs
  if (b === 3) {
    // phone: every SPOF tag sits on the right of its device (round 1: "SW1: SPOF" in the left lane sat on "star")
    tags.push(P ? { x: 294, y: 346, anchor: 'start', text: sp[0].d, o: spofO(sp[0].cue), c: WARN } : { slot: 'sw1Spof', text: sp[0].d, o: spofO(sp[0].cue), c: WARN })
    tags.push({ slot: 'edge', text: P ? sp[1].p : sp[1].d, o: spofO(sp[1].cue), c: WARN })
    tags.push({ slot: 'ispSpof', text: P ? sp[2].p : sp[2].d, o: spofO(sp[2].cue), c: WARN })
    tags.push(P ? { x: 430, y: 410, anchor: 'start', text: sp[3].d, o: spofO(sp[3].cue), c: WARN } : { slot: 'fib', line: 0, text: sp[3].d, o: spofO(sp[3].cue), c: WARN })
  }
  // node + link glows
  const g = (cue, next, beat) => (b === beat ? A.p(cue, 0.4) * (next ? 1 - A.p(next, 0.4) : 1) : 0)
  const spokeOut = b === 2 ? 1 - A.p('hub', 0.5, 0.6) : 0
  const spofGlow = () => (b === 3 ? spofsPulse : 0)
  const nodes = {
    SW1: { hi: spofGlow() },
    R1: { hi: spofGlow() },
    ISP: { hi: Math.max(g('isp', 'hub', 2), spofGlow()) },
    AnnexSW: {},
  }
  const links = {
    'ClinicFiber-AnnexSW': { hi: Math.max(g('fiber', null, 1), b === 2 ? 1 - A.p('provider', 0.4) : 0, spofGlow()) },
    'R1-ISP': { hi: Math.max(g('provider', 'modem', 2), b === 2 ? A.p('linking', 0.4) * spokeOut : 0) },
    'modem-R1': { hi: g('modem', 'isp', 2) },
    'ISP-WebHost': { hi: b === 2 ? A.p('webhost', 0.4) * spokeOut : 0 },
    'ISP-Cloud': { hi: b === 2 ? A.p('cloud', 0.4) * spokeOut : 0 },
  }
  const hulls = {}
  if (b >= 1) {
    hulls.sw1 = { o: b === 1 ? A.p('desks', 0.3) : 1, p: b === 1 ? A.p('desks', 1.0, 0, lin) : 1, glow: tagPulse }
    hulls.annex = { o: b === 1 ? A.p('annex', 0.3) : 1, p: b === 1 ? A.p('annex', 0.9, 0, lin) : 1, glow: Math.max(b === 1 ? pulse(A, 'smaller', 1.2) : 0, tagPulse) }
  }
  if (b >= 2) hulls.isp = { o: b === 2 ? A.p('hub', 0.3) : 1, p: b === 2 ? A.p('hub', 1.0, 0, lin) : 1, glow: tagPulse }
  if (b >= 3) hulls.all = { o: A.p('whole', 0.3), p: A.p('whole', 1.2, 0, lin) }
  const tunnel = b >= 2 ? { o: b === 2 ? A.p('tunnel', 0.3) : 1, p: b === 2 ? A.p('tunnel', 1.0, 0, lin) : 1, glow: b === 2 ? pulse(A, 'tunnel', 1.6, 0.8) : 0 } : null
  // phone: the "annex" tag reads "star" from «annex» until «weak»
  const pStar = P && b >= 1 && (b === 1 ? A.p('annex', 0.3) > 0.5 : b === 2 ? true : b === 3 ? A.p('weak', 0.3) < 0.5 : false)
  const annexDip = P ? (b === 1 ? 1 - bump(since(A, 'annex') + 0.2, 0.4) : b === 3 ? 1 - bump(since(A, 'weak') + 0.2, 0.4) : 1) : 1
  // the amber ring on ISP (b3)
  const ispRingO = b === 3 ? A.p('spofisp', 0.3) : 0
  const ISPn = S.nodes.ISP

  // ---------- b0: the glyph row ----------
  const [glyphKinds, rarelyCue] = v.glyphs
  const rowO = b === 0 ? A.p(rarelyCue, 0.4) * (1 - A.p('brightwaters', 0.4)) : 0
  const joinK = b === 0 ? A.p(v.hybridWord[1], 0.5) : 0
  const rowPulse = b === 0 ? pulse(A, 'combines', 0.9) : 0
  const rowAnchorX = P ? 270 - 150 : 920 - 300
  const rowY = P ? 46 : 46

  // ---------- the dock chip (card 2) ----------
  const deck = v.board.deck
  const card = deck.find(c => c.id === v.dockCard)
  let dockText = card.dock, dockMark = 'open'
  if (b === 3 && A.p(v.dockDone, 0.3) > 0.5) { dockText = card.dockDone; dockMark = 'done' } else if (b === 3 && P && A.p('whole', 0.3) > 0.5) dockText = card.dockAlt
  const dockIn = b === 0 ? A.p(v.dockCue, 0.5) : b <= 3 ? 1 : b === 4 ? 1 - A.p('outside', 0.4) : 0
  const dockSlide = b === 0 ? 1 - A.p(v.dockCue, 0.6, 0, easeInOut) : 0
  // phone: the lab chip takes the top lane for 2.5 s
  const labS = b === 3 ? since(A, 'seventeen') : -1
  const labPhoneO = P && labS >= 0 ? clamp(labS / 0.3) * (1 - clamp((labS - 2.5) / 0.3)) : 0
  const dockO = dockIn * (1 - labPhoneO)
  const dockHi = b === 3 ? pulse(A, v.dockDone, 1.2) : 0
  // desktop: the "hybrid" tag, then the lab chip in its place
  const hybTagO = !P && b === 3 ? A.p('whole', 0.3) * (1 - A.p('seventeen', 0.3)) : 0
  const labDeskO = !P && b === 3 ? A.p('seventeen', 0.4) : 0

  // ---------- b4–b6: the pet-supply chain ----------
  const C = shapeLayouts(P).petChain
  const ch = v.chain
  const chainO = b === 4 ? A.p('outside', 0.5, 0.2) : b > 4 ? 1 : 0
  const dimAll = b === 6 ? mix(1, 0.25, A.p('clear', 0.5)) : 1
  const stores = C.nodes.filter(q => q.id[0] === 's')
  const cnodes = { ho: { o: (b === 4 ? A.p('petsupply', 0.5) : 1) * dimAll } }
  stores.forEach((nd, i) => {
    cnodes[nd.id] = { o: (b === 4 ? A.p('petsupply', 0.5, 0.2 + i * 0.08) : 1) * (i === 0 ? 1 : dimAll), hi: i === 0 ? Math.max(b === 4 ? A.p('store', 0.4) * (1 - A.p('vpn', 0.4)) : 0, b === 6 ? A.p('one', 0.4) : 0) : 0 }
  })
  const dcPulse = b === 5 ? pulse(A, 'dc5', 1.1) : 0
  ;['dc1', 'dc2'].forEach(id => { cnodes[id] = { o: (b === 4 ? A.p('data', 0.5) : b > 4 ? 1 : 0) * dimAll, hi: dcPulse } })
  const clinks = {}
  stores.forEach((nd, i) => { clinks[`${nd.id}-ho`] = { p: b === 4 ? A.p('vpn', 0.8, i * 0.1) : b > 4 ? 1 : 0, o: i === 0 ? 1 : dimAll } })
  const meshP = j => (b === 5 ? A.p('other', 0.6, j * 0.3) : b > 5 ? 1 : 0)
  const dcRing = b === 5 ? pulse(A, 'dclink', 1.0) : 0
  const fiberK = b === 5 ? A.p('fiber5', 0.4) : b > 5 ? 1 : 0
  clinks['ho-dc1'] = { p: meshP(0), o: dimAll }
  clinks['ho-dc2'] = { p: meshP(1), o: dimAll }
  clinks['dc1-dc2'] = { p: meshP(2), o: dimAll, hi: Math.max(dcRing, b === 5 ? fiberK * (1 - A.p('whole5', 0.4)) : 0), thick: fiberK }
  const whole5 = b === 5 ? A.p('whole5', 0.3) : b > 5 ? 1 : 0
  const hullGlow = b === 5 ? pulse(A, 'hyb5', 0.9) : b === 6 ? pulse(A, 'mixes', 1.0) : 0
  const chulls = whole5 > 0.001 ? { all: { o: whole5 * dimAll, p: b === 5 ? A.p('whole5', 1.2, 0, lin) : 1, glow: hullGlow } } : {}
  const ct = C.tags
  const tagMix = b === 6 ? pulse(A, 'mixes', 1.0) : 0
  const ctag = (cue, beat) => (b < beat ? 0 : b === beat ? A.p(cue, 0.4) : 1)
  const ctyp = (cue, beat) => (b < beat ? 0 : b === beat ? A.p(cue, 0.6) : 1)
  // the store's star (glyph + tag): desktop above the store, left of its tunnel; phone under the store
  const s1 = stores[0].at
  const starG = P ? ct.star : [s1[0] - 4, s1[1] - 46]
  const starT = P ? ct.starTag : [s1[0] + 16, s1[1] - 40, 'start']
  const starO = ctag(ch.star[1], 4)
  const starGlow = b === 6 ? A.p('one', 0.4) : 0
  // the top-lane tag (b5 "hybrid", b6 "exam rule: hybrid" → "mix → hybrid")
  let topText = ch.hybrid[0]
  if (b === 6) topText = A.p(v.rule[1][1], 0.3) > 0.5 ? v.rule[1][0] : A.p(v.rule[0][1], 0.3) > 0.5 ? v.rule[0][0] : ch.hybrid[0]
  const topO = b === 5 ? A.p(ch.hybrid[1], 0.4) : b > 5 ? 1 : 0
  const topXY = P ? [270, 54, 'middle'] : [920, 54, 'end']
  const oneO = b === 6 ? A.p(v.oneShape[1], 0.4) : 0
  const oneXY = P ? [270, 604, 'middle'] : [s1[0] - 56, 506, 'start']
  const insteadK = b === 6 ? A.p('instead', 0.4) : 0

  return (
    <g>
      <BrightMap P={P} t={t} reduced={reduced} oAll={mapO} nodes={nodes} links={links} hulls={hulls} tunnel={tunnel} tags={tags}
        fibLeader={!P ? Math.max(shown('fiber', 1) * shapeOut, b === 3 ? A.p('spoffib', 0.3) : 0) : 0}
        annexTag={pStar ? nm('annexTag').pText : undefined} annexO={annexDip * (pStar ? focus('annex') : 1)}>
        {ispRingO > 0.001 && <circle cx={ISPn.x} cy={ISPn.y} r={P ? 30 : 36} fill="none" stroke={WARN} strokeWidth="3" opacity={ispRingO} />}
      </BrightMap>
      {/* b0: star + line + mesh = hybrid */}
      {rowO > 0.001 && (
        <g opacity={rowO}>
          {glyphKinds.map((kind, i) => {
            const x = rowAnchorX + 20 + i * (mix(48, 70, joinK))
            const fl = pulse(A, 'best', 0.6, i * 0.45)
            return (
              <g key={kind}>
                {Math.max(fl, rowPulse) > 0.001 && <circle cx={x} cy={rowY} r="24" fill={WARN} opacity={0.3 * Math.max(fl, rowPulse)} />}
                <g transform={`translate(${x} ${rowY}) scale(0.9)`}><Glyph kind={kind} c="var(--text-primary)" /></g>
                {i < 2 && <Txt x={x + 35} y={rowY + 8} s={22} w={800} o={joinK}>+</Txt>}
              </g>
            )
          })}
          <Txt x={rowAnchorX + 20 + 2 * 70 + 38} y={rowY + 8} s={P ? 21 : 22} w={800} anchor="start" o={joinK}>{typ(`= ${v.hybridWord[0]}`, joinK)}</Txt>
        </g>
      )}
      {/* the dock chip (card 2) */}
      <g transform={`translate(0 ${-14 * dockSlide})`}>
        <DockChip P={P} text={dockText} mark={dockMark} o={dockO} hi={dockHi} />
      </g>
      {b === 3 && <Burst x={P ? 470 : 70} y={46} s={since(A, v.dockDone)} reduced={reduced} up />}
      {hybTagO > 0.001 && <Lt x={920} y={54} s={22} w={800} anchor="end" o={hybTagO}>{typ(v.hybridTag.d[0], A.p('whole', 0.5))}</Lt>}
      <LabChip x={P ? 270 : 920} y={30} anchor={P ? 'middle' : 'end'} text={v.labChip[0]} o={P ? labPhoneO : labDeskO} fs={P ? 19 : 20} p={b === 3 ? A.p('seventeen', 0.6) : 1} />
      {/* b4–b6: the pet-supply chain */}
      {chainO > 0.001 && (
        <g opacity={chainO}>
          <ShapeNet P={P} t={t} reduced={reduced} layout={C} nodes={cnodes} links={clinks} hulls={chulls} />
          <Lt x={ct.stores[0]} y={ct.stores[1]} s={fs} w={800} anchor={ct.stores[2]} o={ctag(ch.stores[1], 4) * dimAll}>{typ(ch.stores[0], ctyp(ch.stores[1], 4))}</Lt>
          {starO > 0.001 && (
            <g opacity={starO}>
              {starGlow > 0.001 && <circle cx={starG[0]} cy={starG[1]} r="22" fill={WARN} opacity={0.35 * starGlow} />}
              <g transform={`translate(${starG[0]} ${starG[1]}) scale(${P ? 0.65 : 0.8})`}><Glyph kind="star-topo" c="var(--text-primary)" /></g>
              <Lt x={starT[0]} y={starT[1]} s={fs} w={800} anchor="start">{typ(ch.star[0], ctyp(ch.star[1], 4))}</Lt>
            </g>
          )}
          <Lt x={ct.hubSpoke[0]} y={ct.hubSpoke[1]} s={fs} w={800} anchor={ct.hubSpoke[2]} o={ctag(ch.hubSpoke[1], 4) * dimAll * (1 - 0.4 * tagMix)}>{typ(ch.hubSpoke[0], ctyp(ch.hubSpoke[1], 4))}</Lt>
          <Lt x={ct.mesh[0]} y={ct.mesh[1]} s={fs} w={800} anchor={ct.mesh[2]} o={ctag(ch.fullMesh[1], 5) * dimAll * (1 - 0.4 * tagMix)}>{typ(ch.fullMesh[0], ctyp(ch.fullMesh[1], 5))}</Lt>
          <Lt x={ct.fiber[0]} y={ct.fiber[1]} s={fs} w={800} anchor={ct.fiber[2]} o={ctag(ch.fiber[1], 5) * dimAll * (1 - 0.4 * tagMix)}>{typ(ch.fiber[0], ctyp(ch.fiber[1], 5))}</Lt>
          <Lt x={oneXY[0]} y={oneXY[1]} s={fs} w={800} anchor={oneXY[2]} o={oneO}>{typ(v.oneShape[0], b === 6 ? A.p(v.oneShape[1], 0.6) : 1)}</Lt>
          <Check x={s1[0] + (P ? 30 : 36)} y={s1[1] + (P ? -22 : 10)} s={0.6 * mix(0.6, 1, insteadK)} o={insteadK} />
          {b === 6 && <Burst x={s1[0] + (P ? 30 : 36)} y={s1[1] + (P ? -22 : 10)} s={since(A, 'instead')} reduced={reduced} />}
        </g>
      )}
      <Lt x={topXY[0]} y={topXY[1]} s={22} w={800} anchor={topXY[2]} o={topO}>{topText}</Lt>
    </g>
  )
}

registerAnims({ 'p2p-links': P2pLinks, 'mesh-count': MeshCount, 'tri-clinics': TriClinics, 'hybrid-names': HybridNames })
