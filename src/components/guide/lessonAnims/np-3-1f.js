'use client'
// Chapter 3.1 Part 2 scenes, file f: window and replaces, the heart of the lesson (a command that replaces a list).
// Plan: docs/video-plans/network-plus-3-1b.md, scenes 12 and 13 (Boxes tables, said → shown tables).
// - `change-window` (window): SmallNet `trio`, the slim ticket, CmdLine (the covered line), Note, NextCard × 3, Shelf
// - `list-replaced` (replaces): the same net and command card, ListPic (a clipboard on a string from the door), Trash, the
//   reviewer at stage 4, the full ticket, and the eight stamps split at a keyboard
// Colours: red only while floor 2 is really cut off (window b3 «cut» to b5 «fifty»); amber = the dangerous line, a what-if, the
// replay; a neutral ✕ = turned away by the list, or an option not taken.
// From the moment the command has run (window b2) a gray cover with a "?" (plain from b4 on) hides the allowed list; `replaces` shows what it became.
// The command is never readable before window b2 «Switchport»: gray bars stand in for it.
import { KIT, registerAnims } from '@/components/guide/LessonAnims'
import { Glyph } from '@/components/guide/lessonAnims/np-1-2'
import { StoryGlyph } from '@/components/guide/lessonAnims/np-1-6'
import { textW } from '@/components/guide/lessonAnims/np-1-8'
import { CmdCard, cmdGeo } from '@/components/guide/lessonAnims/np-2-1a'
import { OkDot } from '@/components/guide/lessonAnims/np-2-3e'
import { FoldedNote } from '@/components/guide/lessonAnims/np-3-1e'
import { BinderTracker, ConfigCard, DocIcon, DocSheet, SmallNet, StampBox, TICKET_STAGES, Ticket, docGeo, smallGeo, stampGeo, ticketGeo } from '@/components/guide/lessonAnims/np-3-1'

const { Txt, XBadge, Burst, tint, clamp, mix, bump } = KIT

const WARN = 'var(--warning)', FAULT = 'var(--error)', PURPLE = 'var(--purple-text)'
const PRI = 'var(--text-primary)', SEC = 'var(--text-secondary)', SURF = 'var(--surface)', BG = 'var(--background)'
const lin = x => x
const typ = (text, p = 1) => { const s = String(text ?? ''); return s.slice(0, Math.round(s.length * clamp(p))) }
const smooth = k => { const q = clamp(k); return q * q * (3 - 2 * q) }
const mixBox = (a, b, k) => a.map((v, i) => mix(v, b[i], k))
const TOPICS = ['Life cycle', 'Safe updates', 'Change tickets', 'Three configs', 'Which one?']
const TITLE = 'Printer VLAN, floor 2'
const PROMPT = 'CoreSW(config-if)#'
const BASE = 'switchport trunk allowed vlan '

// ---- cues (A.since is ±Infinity for a cue of another beat)
const bmp = (A, k, dur = 1.2, delay = 0) => { const s = A.since(k) - delay; return Number.isFinite(s) && !A.reduced ? bump(s, dur) : 0 }
const io = (A, a, b, dIn = 0.4, dOut = 0.4, dlIn = 0, dlOut = 0) => A.p(a, dIn, dlIn) * (b ? 1 - A.p(b, dOut, dlOut) : 1)
const tpc = (A, k, text, delay = 0, rate = 26) => A.p(k, Math.max(0.3, String(text).length / rate), delay, lin)
const burstAt = (A, k, x, y, r = 22, delay = 0) => { const s = A.since(k) - delay; return Number.isFinite(s) ? <Burst key={`bu-${k}`} x={x} y={y} s={s} r={r} reduced={A.reduced} /> : null }
// 0..1 between two cues of the same beat, spoken along with the words between them
const span = (A, a, b, lag = 0) => {
  const s = A.since(a), e = A.since(b)
  if (s === Infinity) return 1
  if (!(s >= 0)) return 0
  if (A.reduced) return 1
  const d = Number.isFinite(s) && Number.isFinite(e) ? s - e + lag : 1.6
  return clamp(s / Math.max(0.3, d))
}

// ---------------------------------------------------------------------------------------------------------------------
// small drawings
function Glow({ box: [x0, y0, x1, y1], k, c = WARN, rx = 10, pad = 5 }) {
  if (!(k > 0.001)) return null
  return (
    <g opacity={clamp(k)}>
      <rect x={x0 - pad} y={y0 - pad} width={x1 - x0 + 2 * pad} height={y1 - y0 + 2 * pad} rx={rx + pad} fill={c} opacity="0.18" />
      <rect x={x0 - pad} y={y0 - pad} width={x1 - x0 + 2 * pad} height={y1 - y0 + 2 * pad} rx={rx + pad} fill="none" stroke={c} strokeWidth="2" opacity="0.85" />
    </g>
  )
}
// A label pill whose baseline is y. tone 'warn' = amber.
function Label({ x, y, text, o = 1, p = 1, s = 19, anchor = 'start', tone, hi = 0, frame = true, dash, w = 800 }) {
  if (!(o > 0.001)) return null
  const W = textW(text, s) * 1.05 + 18, x0 = anchor === 'middle' ? x - W / 2 : x - 9
  return (
    <g opacity={clamp(o)} data-obj="label">
      <Glow box={[x0, y - s * 0.36 - 14, x0 + W, y - s * 0.36 + 14]} k={hi} rx={8} pad={3} />
      {frame && <rect x={x0} y={y - s * 0.36 - 14} width={W} height="28" rx="8" fill={tone === 'warn' ? tint(WARN, 16) : SURF} stroke={tone === 'warn' ? WARN : SEC} strokeWidth="2" strokeDasharray={dash ? '6 5' : undefined} />}
      <Txt x={anchor === 'middle' ? x : x0 + 9} y={y} s={s} w={w} anchor={anchor}>{typ(text, p)}</Txt>
    </g>
  )
}
// The clock in the scene's chip. times: [[progress 0..1, text] …], the last one that has started wins; each change rolls up.
function ClockChip({ times, o = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  let i = 0
  times.forEach(([p], j) => { if (p > 0.001) i = j })
  const k = i ? clamp(times[i][0]) : 1, W = 146
  return (
    <g opacity={o} data-obj="clock chip">
      <Glow box={[32, 31, 32 + W, 61]} k={hi} rx={9} pad={4} />
      <rect x={32} y={31} width={W} height={30} rx="9" fill={SURF} stroke={PRI} strokeWidth="2" />
      <Txt x={42} y={53} s={20} w={800} anchor="start">Sunday</Txt>
      {k < 0.5 && <Txt x={168} y={53 - 10 * k} s={20} w={800} anchor="end" o={1 - 2 * k}>{times[i - 1][1]}</Txt>}
      {k >= 0.5 && <Txt x={168} y={53 + 10 * (1 - k)} s={20} w={800} anchor="end" o={2 * k - 1}>{times[i][1]}</Txt>}
    </g>
  )
}
// The sticky note, in the look of files d and e: folded (k = 0, FoldedNote at `at`, or at the left end of `box`) and opened to its
// own words over `box` (k = 1). q = a "?" at its top right corner.
function Note({ box, k = 0, o = 1, lines = [], p = 1, at, size = 60, hi = 0, q = 0, dy = 0, s = 20 }) {
  if (!(o > 0.001)) return null
  const e = box ? smooth(k) : 0, fold = clamp(1 - e * 3)
  const [cx, cy] = at || [box[0] + size / 2, (box[1] + box[3]) / 2]
  const x0 = cx - size / 2, y0 = box ? mix(cy - size / 2, box[1], e) : 0, w = box ? mix(size, box[2] - box[0], e) : 0, h = box ? mix(size, box[3] - box[1], e) : 0, f = 16
  return (
    <g opacity={o} transform={dy ? `translate(0 ${dy.toFixed(1)})` : undefined}>
      {e > 0.001 && <g data-obj="sticky note">
        <path d={`M ${x0} ${y0} l ${w} 0 l 0 ${h - f} l ${-f} ${f} l ${f - w} 0 Z`} fill={`color-mix(in srgb, ${WARN} 24%, ${SURF})`} stroke={WARN} strokeWidth="2.2" strokeLinejoin="round" />
        <path d={`M ${x0 + w} ${y0 + h - f} l ${-f} 0 l 0 ${f}`} fill={`color-mix(in srgb, ${WARN} 45%, ${SURF})`} stroke={WARN} strokeWidth="1.8" strokeLinejoin="round" />
      </g>}
      <FoldedNote x={cx} y={cy} w={size} o={fold} hi={hi} />
      {e > 0.6 && lines.map((l, i) => {
        const n = lines.length, before = lines.slice(0, i).join('').length, total = lines.join('').length
        return <Txt key={i} x={x0 + 18} y={cy + 7 + (i - (n - 1) / 2) * 27} s={s} w={700} anchor="start">{typ(l, clamp((clamp(p) * total - before) / l.length))}</Txt>
      })}
      {q > 0.001 && <g opacity={q}><circle cx={cx + size / 2} cy={cy - size / 2} r="22" fill={SURF} stroke={WARN} strokeWidth="2.8" /><Txt x={cx + size / 2} y={cy - size / 2 + 10} s={28} w={900}>?</Txt></g>}
    </g>
  )
}
// The one command card of both scenes: always the same place, one line, the prompt inside its top edge.
// text + typed; bars 0..1 = the covered line: gray word-shaped bars that `typed` replaces one by one; edge 'warn' | 'plain';
// dash = an empty dashed place; ok = a gray ✓ at its top right; ring = [word, 0..1]; lineO.
const cmdBox = P => (P ? { x: 28, y: 548, w: 484, h: 78 } : { x: 60, y: 444, w: 500, h: 72 })
function CmdLine({ P, o = 1, dash = 0, promptO = 1, text = '', typed = 1, lineO = 1, bars = 0, barsText = '', barsHi = 0, edge = 0, edgeHi = 0, ok = 0, ring, cursor = 0, hi = 0, wordHi, dy = 0, prompt = PROMPT }) {
  if (!(o > 0.001)) return null
  const B = cmdBox(P), s = P ? 19 : 20, base = B.y + (P ? 59 : 56)
  const lines = [{ text, y: base, typed, o: lineO, marks: [...(ring ? [{ sub: ring[0], kind: 'ring', o: clamp(ring[1]), c: PURPLE }] : []), ...(wordHi ? [{ sub: wordHi[0], kind: 'hl', o: clamp(wordHi[1]) }] : [])] }]
  const G = cmdGeo({ P, ...B, s, lines, prompt })
  const shown = clamp(typed) * String(text).length
  const words = []
  if (bars > 0.001) { let i = 0; for (const w of barsText.split(' ')) { words.push([i, w.length]); i += w.length + 1 } }
  const box = [B.x, B.y, B.x + B.w, B.y + B.h]
  return (
    <g opacity={o} transform={dy ? `translate(0 ${dy.toFixed(1)})` : undefined}>
      <Glow box={box} k={hi} />
      {dash > 0.001 && <rect x={B.x} y={B.y} width={B.w} height={B.h} rx="10" fill="none" stroke={SEC} strokeWidth="2.2" strokeDasharray="8 7" opacity={dash} />}
      <g opacity={1 - dash}>
        <CmdCard P={P} {...B} s={s} lines={lines} prompt={prompt} promptO={promptO} />
        {edge > 0.001 && <rect x={B.x} y={B.y} width={B.w} height={B.h} rx="10" fill="none" stroke={WARN} strokeWidth="3" opacity={clamp(edge)} />}
        {edgeHi > 0.001 && <rect x={B.x - 6} y={B.y - 6} width={B.w + 12} height={B.h + 12} rx="15" fill="none" stroke={WARN} strokeWidth="3.4" opacity={clamp(edgeHi)} />}
        {words.map(([at, n], i) => {
          const wp = clamp((bars * barsText.length - at) / n) // the bars type in
          const left = clamp((shown - at) / n) // … and the words write themselves over them
          if (!(wp > 0.001) || left > 0.999) return null
          const x = G.tx + (at + n * left) * G.cw
          return <rect key={i} x={x} y={base - 15} width={Math.max(0, n * G.cw * (wp - left))} height="17" rx="4" fill={barsHi > 0.01 ? tint(WARN, 30 + 40 * clamp(barsHi)) : tint(SEC, 48)} />
        })}
        {cursor > 0.001 && <rect x={G.tx + Math.max(shown, bars * barsText.length) * G.cw + 3} y={base - 16} width="10" height="19" fill={PRI} opacity={cursor} />}
        {ok > 0.001 && <g opacity={ok} transform={`translate(${B.x + B.w - 26} ${B.y + 24})`} data-obj="gray check"><circle r="12" fill={tint(SEC, 30)} stroke={SEC} strokeWidth="2" /><path d="M -5.5 0.5 L -1.5 5 L 6 -4.5" fill="none" stroke={PRI} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></g>}
      </g>
    </g>
  )
}
// "?" = the technician's own curiosity: it waits on a shelf until the floor is back
function QDot({ x, y, o = 1, s = 1, hi = 0 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="question">
      {hi > 0.001 && <circle r="25" fill={WARN} opacity={0.4 * clamp(hi)} />}
      <circle r="17" fill={SURF} stroke={WARN} strokeWidth="2.8" />
      <Txt x={0} y={8} s={23} w={900}>?</Txt>
    </g>
  )
}
const shelfGeo = P => (P ? { x: 110, y: 334, w: 136, q: [82, 314], label: [138, 324] } : { x: 130, y: 366, w: 136, q: [98, 346], label: [158, 356] })
function Shelf({ P, o = 1, labelO = 1 }) {
  if (!(o > 0.001)) return null
  const S = shelfGeo(P)
  return (
    <g opacity={o} data-obj="shelf">
      <rect x={S.x - S.w / 2} y={S.y} width={S.w} height="7" rx="3" fill={tint(SEC, 40)} stroke={PRI} strokeWidth="2" />
      <path d={`M ${S.x - 50} ${S.y + 8} l 0 13 l 12 -13 M ${S.x + 50} ${S.y + 8} l 0 13 l -12 -13`} fill="none" stroke={PRI} strokeWidth="2.4" strokeLinejoin="round" />
      <Txt x={S.label[0]} y={S.label[1]} s={P ? 19 : 20} w={800} o={labelO}>later</Txt>
    </g>
  )
}
// One of the three next moves: an icon and up to four words
function NextCard({ box, icon, text, o = 1, dx = 0, hi = 0, ok = 0, x = 0, dim = 0, textO = 1, P, children }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = box, cy = (y0 + y1) / 2
  return (
    <g opacity={o * mix(1, 0.4, clamp(dim))} transform={dx ? `translate(${dx.toFixed(1)} 0)` : undefined} data-obj="next move">
      <Glow box={box} k={hi} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="10" fill={SURF} stroke={ok > 0.5 ? 'var(--success)' : PRI} strokeWidth={ok > 0.5 ? 3 : 2} />
      {textO > 0.001 && <g opacity={textO}>
        {icon === 'undo'
          ? <path d={`M ${x0 + 20} ${cy - 5} L ${x0 + 38} ${cy - 5} A 7.5 7.5 0 0 1 ${x0 + 38} ${cy + 10} L ${x0 + 24} ${cy + 10} M ${x0 + 27} ${cy - 13} L ${x0 + 19} ${cy - 5} L ${x0 + 27} ${cy + 3}`} fill="none" stroke={PRI} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          : <StoryGlyph kind={icon} x={x0 + 32} y={cy} s={P ? 0.95 : 1.05} c={PRI} />}
        <Txt x={x0 + 60} y={cy + 7} s={P ? 19 : 20} w={800} anchor="start">{text}</Txt>
      </g>}
      {children}
      <OkDot x={x1 - 4} y={y0 + 4} r={13} o={ok} />
      <XBadge x={x1 - 4} y={y0 + 4} s={0.72} o={x} tone="neutral" />
    </g>
  )
}
// a server box, `h` tall, with its disks
function Server({ x, y, o = 1, hi = 0, s = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} data-obj="MonitorServer">
      <Glow box={[-28, -31, 28, 31]} k={hi} rx={6} />
      <rect x="-28" y="-31" width="56" height="62" rx="6" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      {[-20, -2, 16].map((dy, i) => <g key={dy}><rect x="-20" y={dy - 5} width="40" height="12" rx="3" fill={tint(SEC, 22)} stroke={SEC} strokeWidth="1.8" /><circle cx="13" cy={dy + 1} r="2.6" fill={i ? SEC : 'var(--success)'} /></g>)}
    </g>
  )
}
// the net's trunk, its far side's ✕ place and the PC's ping route
const doorOf = P => { const G = smallGeo(P, 'trio'); return [G.door.x, G.door.y] }
const pingPts = (P, toCore) => { const N = smallGeo(P, 'trio').nodes, [dx, dy] = doorOf(P); return [[N.Floor2PC.x, N.Floor2PC.y - 26], [N.IDF2SW.x, N.IDF2SW.y], toCore ? [N.CoreSW.x + 20, dy] : [dx + 22, dy]] }

// ====================================================================================================================
// change-window
// ====================================================================================================================
function ChangeWindow({ A, P }) {
  const b = A.b, t = A.t
  const G = smallGeo(P, 'trio'), core = G.nodes.CoreSW, idf = G.nodes.IDF2SW, pc = G.nodes.Floor2PC
  const [dx, dy] = doorOf(P)
  const B = cmdBox(P)
  const CMD = `${BASE}70`, OLD = `${BASE}10,20,50`
  // ---- the ticket: stages 1–5 stamped, then implement, then verify
  const at = A.on('verify3') ? 6 : A.on('implement0') ? 5 : undefined
  const stampHi = [0, 0, 0, 0, 0, bmp(A, 'implement0', 1.6), bmp(A, 'verify3', 1.6), 0]
  // ---- b0: two configurations go to MonitorServer
  const srv = P ? [70, 381] : [330, 363]
  const srvO = A.p('monitorserver0', 0.4, -0.55) * (1 - A.p('verify3', 0.4))
  const hover = P ? [[132, 262], [188, 262]] : [[300, 276], [360, 276]] // where the two copies wait under CoreSW
  const cards = [0, 1].map(i => {
    const out = A.p('backups0', 0.35, 0.15 + i * 0.25)
    const go = smooth(A.p('backups0', i ? 1.5 : 0.9, 0.35 + i * 0.25, lin)), land = smooth(A.p('monitorserver0', 0.5, i * 0.18, lin))
    const from = i ? [idf.x, idf.y - 6] : [core.x, core.y + 6]
    // IDF2SW's copy travels the trunk to CoreSW first
    const mid = i ? (go < 0.75 ? [mix(from[0], core.x + 6, go / 0.75), from[1]] : [mix(core.x + 6, hover[1][0], (go - 0.75) / 0.25), mix(from[1], hover[1][1], (go - 0.75) / 0.25)]) : [mix(from[0], hover[0][0], go), mix(from[1], hover[0][1], go)]
    const x = mix(mid[0], srv[0], land), y = mix(mid[1], srv[1], land) - 26 * Math.sin(Math.PI * land)
    return { x, y, o: out * (1 - clamp(land * 2 - 1)), k: mix(1, 0.55, land) }
  })
  const chip70 = A.p('seventy0', 0.4) * (1 - A.p('verify3', 0.4))
  const good0 = A.p('good0', 0.3)
  const closedO = io(A, 'closed0', 'closed0', 0.35, 0.4, 0, 2.2)
  const closedK = Number.isFinite(A.since('closed0')) && !A.reduced ? 6 * Math.exp(-1.6 * Math.max(0, A.since('closed0'))) * Math.sin(5 * A.since('closed0')) : 0
  // ---- b1–b2: the weak spot, the note, the covered line
  const planO = A.p('weak1', 0.35) * (1 - A.p('covering2', 0.35)), plan = miniPlan(P), noteBox = P ? [28, 466, 512, 534] : [590, 444, 910, 512]
  const cmdIn = A.p('command1', 0.4), solid = A.p('types1', 0.3)
  const noteIn = A.p('sticky1', 0.25), fly = smooth(A.p('sticky1', 0.7, 0.3, lin)), noteFrom = [noteBox[0] + 30, (noteBox[1] + noteBox[3]) / 2], noteOpen = A.p('seventy1', 0.45, -0.25), noteP = A.p('seventy1', 1.3, 0.1, lin)
  const noteFold = A.p('covering2', 0.4), noteO = noteIn * (1 - A.p('covering2', 0.3, 0.35))
  const bars = A.p('sounds1', 0.9, -0.5, lin)
  const typed2 = A.p('switchport2', 2.7, -0.1, lin)
  const blink = A.reduced || Math.floor(t * 2.2) % 2 === 0 ? 1 : 0
  const firstCmd = cmdIn * (1 - A.p('next4', 0.4))
  // ---- b3: the test fails
  const out3 = A.p('verify3', 0.4)
  const ping1 = A.p('pings3', 1.2, 0.25, lin), ping1O = A.p('pings3', 0.2, 0.2) * (1 - A.p('timed3', 0.5, 0.35))
  const ping2 = A.p('timed3', 0.9, 0.75, lin), ping2O = A.p('timed3', 0.2, 0.75) * (1 - A.p('timed3b', 0.5, 0.2))
  const cut = A.p('cut3', 0.35) * (1 - A.p('fifty5', 0.35))
  // the list changed the moment the command ran: from then on nobody knows what it holds, until the backout names it again
  const cover = A.p('switchport2', 0.35, 2.65) * (1 - A.p('fifty5', 0.35))
  const dark = A.p('cut3', 0.5) * (1 - A.p('answers6', 0.5))
  const cutPulse = Math.max(bmp(A, 'tuesday3', 1.3), bmp(A, 'changed3', 1.5))
  const lost = 'Request timed out.'
  const lostO = 1 - A.p('next4', 0.4)
  // ---- the clock
  const times = [[1, '9:00'], [A.p('monitorserver0', 0.5), '9:25'], [A.p('backbone1', 0.5), '9:40'], [A.p('#2', 0.5), '9:41'], [A.p('clock3', 0.5, 0.1), '9:42'], [A.p('next4', 0.5, 0.3), '9:43'], [A.p('answers6', 0.5), '9:44']]
  // ---- b4–b5: three next moves; the backout row
  const boxes = P ? [[28, 464, 512, 514], [28, 524, 512, 574], [28, 584, 512, 634]] : [[60, 446, 306, 510], [326, 446, 628, 510], [648, 446, 900, 510]]
  const cIn = ['work4', 'better4', 'back4'].map((k, i) => A.p(k, i === 2 ? 0.25 : 0.4, i === 2 ? -0.1 : 0))
  const okC = A.p('put5', 0.35)
  const aO = cIn[0] * (1 - A.p('wait5', 0.45, 0.15)), bO = cIn[1] * (1 - A.p('guess5', 0.4, 0.55))
  const morph = smooth(A.p('backout5', 0.55, 0, lin)), slide = smooth(A.p('think5', 0.5, -0.35, lin))
  const rowMid = P ? [28, 510, 512, 570] : [320, 450, 640, 516], rowEnd = P ? [28, 474, 512, 534] : [590, 450, 910, 516]
  const rowBox = mixBox(mixBox(boxes[2], rowMid, morph), rowEnd, slide)
  const rowO = cIn[2] * (1 - A.p('ping6', 0.4))
  const rowTx = clamp(morph * 2 - 1)
  const backTyped = (() => { const n = BASE.length, m = OLD.length; const q = A.p('old5', 0.7, -0.35, lin) * n + span2(A, 'old5', 'fifty5', 0.4) * (m - n); return q / m })()
  const cmd2 = A.p('think5', 0.3, 0.12)
  // ---- "?" : by the door, then on its shelf
  const S = shelfGeo(P)
  const qp = smooth(A.p('wait5', 0.8, 0.05, lin)), qAt = P ? [280, 146] : [565, 172]
  const qx = mix(qAt[0], S.q[0], qp), qy = mix(qAt[1], S.q[1], qp) - 34 * Math.sin(Math.PI * qp)
  // ---- b6: it answers
  const w1 = A.p('ping6', 1.0, 0.3, lin), w1O = A.p('ping6', 0.2, 0.25) * (1 - A.p('first6', 0.5, 0.1))
  const w2 = A.p('first6', 1.1, 0.9, lin), w2O = A.p('first6', 0.2, 0.9) * (1 - A.p('half6', 0.6, 0.5))
  const go = A.p('answers6', 1.0, -0.95, lin), back = A.p('answers6', 0.9, 0.1, lin)
  const goO = A.p('answers6', 0.2, -0.95) * (1 - A.p('answers6', 0.3, 0.95))
  const watch = A.p('half6', 0.35) * (1 - A.p('answers6', 0.35, -0.2))
  const settled = b < 5 ? 1 : A.on('settles6') || b > 6 ? 1 : 0
  const waiting = !settled && A.on('fifty5', 0.3)
  const lane = P ? { x: 28, y1: 492, y2: 522 } : { x: 590, y1: 472, y2: 504 }
  const reply = 'Reply from 10.61.10.1'
  const watchAt = P ? [52, 501] : [615, 478]
  return (
    <g>
      {!P && <BinderTracker P={P} slots={TOPICS} noun="topics" fill={[1, 1]} teaching={2} />}
      <ClockChip times={times} hi={Math.max(bmp(A, 'sunday0', 1.5, 0.3), bmp(A, 'clock3', 1.6), bmp(A, 'minute3', 1.2))} />
      <Ticket P={P} form="slim" title={TITLE} stamps={[1, 1, 1, 1, 1]} at={at} stageHi={stampHi} />
      <SmallNet
        P={P} t={t} reduced={A.reduced} geo="trio"
        nodes={{ CoreSW: { hi: bmp(A, 'seventy0', 1.2) }, Floor2PC: { hi: Math.max(bmp(A, 'pings3', 1.2), bmp(A, 'answers6', 1.2)) } }}
        links={{ up: { hi: Math.max(bmp(A, 'backbone1', 1.8), bmp(A, 'tree6', 1.6), bmp(A, 'settles6', 1.2)) } }}
        uplink={{ lights: 1, blink: waiting ? 1 : 0 }}
        trunk={{ allowed: ['10', '20', '50'], os: [0, 1, 2].map(() => 1 - clamp(cover * 2 - 1)), pill: cover, hi: bmp(A, 'fifty5', 1.2), core: chip70, coreOk: good0, coreHi: bmp(A, 'seventy0', 1.4) }}
        dark={{ idf: dark * (1 - 0.35 * bmp(A, 'tuesday3', 1.3)), dot: 1 - A.p('fifty5', 0.35) }}
        cut={cut}
        travel={[
          { pts: pingPts(P), q: ping1, o: ping1O }, { pts: pingPts(P), q: ping2, o: ping2O },
          { pts: pingPts(P), q: w1, o: w1O }, { pts: pingPts(P), q: w2, o: w2O },
          { pts: pingPts(P, true), q: go * (1 - back), o: goO },
        ]}
      />
      <Txt x={dx} y={(P ? 253 : 273) + 8} s={P ? 21 : 22} w={900} o={clamp(cover * 2 - 1) * (1 - A.p('next4', 0.3))}>?</Txt>
      {cutPulse > 0.001 && <g opacity={cutPulse * cut}><circle cx={dx} cy={dy} r={24 + 5 * cutPulse} fill="none" stroke={FAULT} strokeWidth="3" /><circle cx={idf.x + idf.half[0]} cy={idf.y - idf.half[1]} r={13 + 4 * cutPulse} fill="none" stroke={FAULT} strokeWidth="3" /></g>}
      {b === 6 && burstAt(A, 'answers6', pc.x, pc.y, 34)}
      {/* the sign on the door of a closed clinic */}
      {closedO > 0.001 && (() => {
        const [sx, sy] = P ? [420, 390] : [804, 370]
        return (
          <g opacity={closedO} transform={`rotate(${closedK.toFixed(2)} ${sx} ${sy - 34})`} data-obj="closed sign">
            <path d={`M ${sx - 30} ${sy - 16} L ${sx} ${sy - 34} L ${sx + 30} ${sy - 16}`} fill="none" stroke={SEC} strokeWidth="2.2" />
            <circle cx={sx} cy={sy - 34} r="3.4" fill={PRI} />
            <rect x={sx - 48} y={sy - 16} width="96" height="34" rx="6" fill={SURF} stroke={PRI} strokeWidth="2.4" />
            <Txt x={sx} y={sy + 8} s={20} w={900}>closed</Txt>
          </g>
        )
      })()}
      {/* both configurations, saved before anything is touched */}
      {srvO > 0.001 && <line x1={P ? 142 : core.x} y1={core.y + 14} x2={P ? 80 : srv[0]} y2={srv[1] - 34} stroke={SEC} strokeWidth="2.6" opacity={srvO * 0.8} />}
      <Server x={srv[0]} y={srv[1]} o={srvO} hi={bmp(A, 'monitorserver0', 1.3, 0.4)} />
      {srvO > 0.001 && <Txt x={P ? 28 : 372} y={P ? 438 : 360} s={P ? 19 : 20} w={800} anchor="start" o={srvO}>MonitorServer</Txt>}
      <Txt x={P ? 28 : 372} y={P ? 464 : 388} s={19} w={600} anchor="start" fill={SEC} o={A.p('monitorserver0', 0.3, 0.6) * (P ? 1 - A.p('weak1', 0.3) : 1) * (1 - out3)}>before CR-1042</Txt>
      <OkDot x={srv[0] + 28} y={srv[1] - 31} r={11} o={good0 * (1 - out3)} />
      {b === 0 && cards.map((c, i) => c.o > 0.001 && <g key={i} transform={`translate(${c.x} ${c.y}) scale(${c.k})`}><ConfigCard P={P} x={-23} y={-24} w={46} h={48} o={c.o} /></g>)}
      {/* the plan's third step */}
      <MiniPlan P={P} o={planO} third={A.p('third1', 0.3)} hi={bmp(A, 'third1', 1.5)} />
      <CmdLine
        P={P} o={firstCmd} dash={1 - solid} promptO={solid} text={CMD} typed={typed2} bars={bars} barsText={CMD} barsHi={bmp(A, 'covering2', 1.7)}
        cursor={solid * blink * (1 - A.p('error2', 0.2))} ok={A.p('good2', 0.35)} edge={A.p('meant2', 0.3, -0.1)} edgeHi={bmp(A, 'changed3', 1.5)}
      />
      {/* the note comes out of the plan's third line */}
      <g transform={fly < 1 ? `translate(${mix(plan.third[0], noteFrom[0], clamp(fly * 1.6 - 0.6)).toFixed(1)} ${mix(plan.third[1], noteFrom[1], clamp(fly * 2.2)).toFixed(1)}) scale(${mix(0.45, 1, fly).toFixed(3)}) translate(${-noteFrom[0]} ${-noteFrom[1]})` : undefined}>
        <Note box={noteBox} k={noteOpen * (1 - noteFold)} o={noteO} p={noteP} lines={['allow VLAN 70', 'on the backbone']} hi={bmp(A, 'sticky1', 1.6)} />
      </g>
      <Txt x={lane.x} y={P ? 510 : 484} s={P ? 19 : 20} w={800} anchor="start" o={A.p('error2', 0.35) * (1 - out3)}>no error</Txt>
      {/* two tests that never come back */}
      {b === 3 || b === 4 ? <g opacity={lostO}>
        <Txt x={lane.x} y={lane.y1} s={P ? 19 : 20} w={700} anchor="start" mono>{typ(lost, tpc(A, 'timed3', lost))}</Txt>
        <Txt x={lane.x} y={lane.y2} s={P ? 19 : 20} w={700} anchor="start" mono>{typ(lost, tpc(A, 'timed3b', lost))}</Txt>
      </g> : null}
      {/* what now? */}
      <NextCard P={P} box={boxes[0]} icon="magnifier" text="find out why" o={aO} dim={okC} dx={(P ? -4 : -30) * A.p('wait5', 0.45, 0.15)} hi={bmp(A, 'work4', 1.2)} />
      <NextCard P={P} box={boxes[1]} icon="prompt" text="try another command" o={bO} dim={okC * 0.8} x={A.p('guess5', 0.3)} hi={bmp(A, 'better4', 1.2)} />
      <NextCard P={P} box={rowBox} icon="undo" text="put it back" o={rowO} ok={okC * (1 - morph)} textO={1 - clamp(morph * 2)} hi={Math.max(bmp(A, 'put5', 1.3), bmp(A, 'backout5', 1.4, 0.3))}>
        {rowTx > 0.001 && <g opacity={rowTx}>
          <Txt x={rowBox[0] + 18} y={(rowBox[1] + rowBox[3]) / 2 - 6} s={P ? 19 : 20} w={600} anchor="start" fill={SEC}>{P ? 'backout plan' : 'backout:'}</Txt>
          {!P && <Txt x={rowBox[0] + 108} y={(rowBox[1] + rowBox[3]) / 2 - 6} s={19} w={700} anchor="start" mono>switchport trunk</Txt>}
          <Txt x={rowBox[0] + 18} y={(rowBox[1] + rowBox[3]) / 2 + 21} s={19} w={700} anchor="start" mono>{P ? OLD : 'allowed vlan 10,20,50'}</Txt>
        </g>}
      </NextCard>
      {/* curiosity waits */}
      <Shelf P={P} o={A.p('wait5', 0.4)} labelO={A.p('wait5', 0.3, 0.8)} />
      <QDot x={qx} y={qy} o={A.p('curious4', 0.35)} s={mix(0.6, 1, A.p('curious4', 0.35)) * (1 + 0.12 * bmp(A, 'curious4', 0.7, 0.3))} hi={Math.max(A.p('reasons6', 0.3), bmp(A, 'curious4', 1.6))} />
      {b >= 5 && <CmdLine P={P} o={cmd2} text={OLD} typed={backTyped} cursor={blink * (1 - A.p('ping6', 0.2))} wordHi={['10,20,50', bmp(A, 'fifty5', 1.2)]} />}
      {/* it takes up to half a minute */}
      {watch > 0.001 && <g opacity={watch} data-obj="stopwatch">
        <StoryGlyph kind="stopwatch" x={watchAt[0]} y={watchAt[1]} s={P ? 1.5 : 1.7} c={PRI} />
        <g transform={`translate(${watchAt[0]} ${watchAt[1] + (P ? 4.5 : 5.1)}) rotate(${A.reduced ? 90 : clamp(Math.max(0, Number.isFinite(A.since('half6')) ? A.since('half6') : 0) / 6) * 180})`}><path d={`M 0 0 L 0 ${P ? -13 : -15}`} stroke={WARN} strokeWidth="3.4" strokeLinecap="round" /></g>
        <Txt x={P ? 90 : 654} y={P ? 508 : 486} s={P ? 20 : 22} w={800} anchor="start">up to 30 s</Txt>
      </g>}
      {b === 6 && <g opacity={1 - A.p('service6', 0.35)}>
        {['spanning tree', 'loop protection'].map((tx, i) => <Txt key={tx} x={dx} y={dy + (P ? -58 : -62) + 26 * i} s={P ? 19 : 20} w={i ? 600 : 800} fill={i ? SEC : PRI}>{typ(tx, tpc(A, 'tree6', tx, i * 0.9 - 0.3))}</Txt>)}
      </g>}
      {b === 6 && A.on('answers6') && <g>
        <OkDot x={lane.x + 10} y={lane.y1 - 7} r={11} o={A.p('answers6', 0.3)} />
        <Txt x={lane.x + 30} y={lane.y1} s={P ? 19 : 20} w={800} anchor="start" mono>{typ(reply, tpc(A, 'answers6', reply, 0, 34))}</Txt>
      </g>}
      {b === 6 && <g>
        <OrderChip x={lane.x} y={lane.y2} n="1" text="service" o={A.p('service6', 0.3)} />
        <OrderChip x={lane.x + (P ? 132 : 140)} y={lane.y2} n="2" text="reasons" o={A.p('reasons6', 0.25, -0.1)} />
      </g>}
    </g>
  )
}
// how far the words between two cues have got, counting from `lag` seconds after the first
function span2(A, a, b, lag) {
  const s = A.since(a), e = A.since(b)
  if (s === Infinity) return 1
  if (!Number.isFinite(s) || !Number.isFinite(e)) return 0
  if (A.reduced) return s >= 0 ? 1 : 0
  return clamp((s - lag) / Math.max(0.3, s - e - lag))
}
// the plan as a small sheet of four numbered lines; third 0..1 = its third line turns out not to be one
const miniPlan = P => { const [x0, y0, x1, y1] = P ? [416, 262, 512, 424] : [778, 232, 900, 408], row = i => y0 + (P ? 27 : 30) + i * (P ? 36 : 39); return { box: [x0, y0, x1, y1], row, third: [x0 + (P ? 60 : 72), row(2)] } }
function MiniPlan({ P, o = 1, third = 0, hi = 0 }) {
  if (!(o > 0.001)) return null
  const { box: [x0, y0, x1, y1], row } = miniPlan(P)
  return (
    <g opacity={o} data-obj="plan">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="8" fill={SURF} stroke={PRI} strokeWidth="2.4" />
      {third > 0.001 && <rect x={x0 + 6} y={row(2) - 17} width={x1 - x0 - 12} height="34" rx="7" fill={tint(WARN, 16 + 26 * hi)} stroke={WARN} strokeWidth="2" opacity={third} />}
      {[0, 1, 2, 3].map(i => <g key={i}><Txt x={x0 + 22} y={row(i) + 7} s={P ? 19 : 20} w={800}>{i + 1}</Txt><rect x={x0 + 38} y={row(i) - 5} width={x1 - x0 - 38 - [16, 30, 22, 26][i]} height="10" rx="4" fill={tint(SEC, 48)} opacity={i === 2 ? 1 - third : 1} /></g>)}
    </g>
  )
}
function OrderChip({ x, y, n, text, o = 1 }) {
  if (!(o > 0.001)) return null
  return (
    <g opacity={o} data-obj="order">
      <circle cx={x + 10} cy={y - 7} r="12" fill={tint(PURPLE, 22)} stroke={PURPLE} strokeWidth="2.2" />
      <Txt x={x + 10} y={y} s={19} w={900}>{n}</Txt>
      <Txt x={x + 28} y={y} s={20} w={800} anchor="start">{text}</Txt>
    </g>
  )
}

// ====================================================================================================================
// ListPic: the allowed list as a guest list on a clipboard, hanging on a string from the door in the trunk
// ====================================================================================================================
const listGeo = P => {
  const [x0, y0, x1, y1] = P ? [40, 242, 274, 428] : [400, 258, 612, 426]
  const sheet = [x0 + 9, y0 + 40, x1 - 9, y1 - 9], pitch = (sheet[3] - sheet[1] - 10) / 4
  return { board: [x0, y0, x1, y1], sheet, pitch, line: i => sheet[1] + 5 + pitch * i + pitch / 2 + 7, tx: sheet[0] + 24, string: P ? [[280, 217], [240, 238]] : [[505, 240], [505, 254]], trash: P ? [60, 446, 150, 532] : [236, 336, 330, 430] }
}
// One sheet. names [{ text, p, hi, dash (0..1: an empty dashed line) }]; away 0..1 = its way into the trash
function Sheet({ P, names = [], edge = 0, hi = 0, dx = 0, away = 0, o = 1, bare = 0 }) {
  if (!(o > 0.001)) return null
  const L = listGeo(P), [x0, y0, x1, y1] = L.sheet, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const e = smooth(away), T = L.trash, tx = (T[0] + T[2]) / 2, ty = T[1] + (P ? 14 : 16)
  const k = mix(1, P ? 0.26 : 0.3, e), X = mix(cx, tx, clamp(e * 1.35)) + dx, Y = mix(cy, ty, e * e)
  const small = clamp(e * 6)
  return (
    <g opacity={o} transform={`translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${(-24 * e * e).toFixed(1)}) scale(${k.toFixed(3)}) translate(${-cx} ${-cy})`} data-obj="list sheet">
      <Glow box={L.sheet} k={hi} rx={4} pad={4} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="4" fill={SURF} stroke={edge > 0.5 ? WARN : PRI} strokeWidth={mix(2.2, 6, e)} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="4" fill={tint(edge > 0.5 ? WARN : SEC, edge > 0.5 ? 9 : 14)} />
      {!bare && names.map((n, i) => {
        const y = L.line(i), W = textW('VLAN 20', 20) * 1.04
        return (
          <g key={i}>
            {num(n.hi) > 0.001 && <rect x={L.tx - 10} y={y - 21} width={x1 - 14 - L.tx + 10} height="28" rx="6" fill={WARN} opacity={0.32 * n.hi} />}
            {num(n.dash) > 0.001 && <path d={`M ${L.tx} ${y + 2} L ${L.tx + 110} ${y + 2}`} stroke={n.warn ? WARN : SEC} strokeWidth="2.6" strokeDasharray="9 7" opacity={n.dash} />}
            {num(n.p) > 0.001 && small < 0.999 && <Txt x={L.tx} y={y} s={20} w={800} anchor="start" o={1 - small}>{typ(n.text, n.p)}</Txt>}
            {num(n.p) > 0.001 && small > 0.001 && <rect x={L.tx} y={y - 15} width={W} height="16" rx="5" fill={PRI} opacity={0.75 * small} />}
          </g>
        )
      })}
    </g>
  )
}
const num = v => (v == null ? 0 : v)
function Clipboard({ P, o = 1, header, headerP = 1, big = 0, hi = 0, drop = 0 }) {
  if (!(o > 0.001)) return null
  const L = listGeo(P), [x0, y0, x1, y1] = L.board, cx = (x0 + x1) / 2, [a, z] = L.string
  return (
    <g opacity={o} transform={drop ? `translate(0 ${drop.toFixed(1)})` : undefined} data-obj="clipboard">
      <path d={P ? `M ${a[0]} ${a[1]} Q ${a[0] - 4} ${z[1] + 2} ${z[0]} ${z[1] + 6}` : `M ${a[0]} ${a[1]} L ${z[0]} ${z[1]}`} fill="none" stroke={PRI} strokeWidth="2.4" />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="9" fill={SURF} stroke={PRI} strokeWidth="2.6" />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="9" fill={tint(SEC, 26)} />
      {hi > 0.001 && <rect x={x0 + 8} y={y0 + 5} width={x1 - x0 - 16} height="32" rx="7" fill={WARN} opacity={0.34 * clamp(hi)} />}
      <rect x={P ? z[0] - 17 : cx - 17} y={y0 - 5} width="34" height="10" rx="4" fill={BG} stroke={PRI} strokeWidth="2.2" />
      <Txt x={cx} y={y0 + (big > 0.5 ? 30 : 29)} s={big > 0.5 ? 26 : 20} w={big > 0.5 ? 900 : 800}>{typ(header, headerP)}</Txt>
    </g>
  )
}
function TrashCan({ P, o = 1, front }) {
  if (!(o > 0.001)) return null
  const [x0, y0, x1, y1] = listGeo(P).trash, top = y0 + 22
  if (!front) return <g opacity={o}><ellipse cx={(x0 + x1) / 2} cy={top} rx={(x1 - x0) / 2} ry="8" fill={BG} stroke={PRI} strokeWidth="2.6" /></g>
  return (
    <g opacity={o} data-obj="trash">
      <path d={`M ${x0} ${top} Q ${(x0 + x1) / 2} ${top + 16} ${x1} ${top} L ${x1 - 11} ${y1 - 3} Q ${x1 - 12} ${y1} ${x1 - 16} ${y1} L ${x0 + 16} ${y1} Q ${x0 + 12} ${y1} ${x0 + 11} ${y1 - 3} Z`} fill={SURF} stroke={PRI} strokeWidth="2.6" strokeLinejoin="round" />
      {[0.3, 0.5, 0.7].map(k => <line key={k} x1={mix(x0, x1, k)} y1={top + 20} x2={mix(x0 + 11, x1 - 11, k)} y2={y1 - 9} stroke={SEC} strokeWidth="3" strokeLinecap="round" />)}
    </g>
  )
}
// a person, drawn at its real size (the shared glyph's line would get too thick)
function Reader({ x, y, h = 150, o = 1, hi = 0, children }) {
  if (!(o > 0.001)) return null
  const r = h * 0.19, by = y + h / 2, sh = y - h / 2 + 2 * r + 10
  return (
    <g opacity={o} data-obj="person">
      {hi > 0.001 && <circle cx={x} cy={y - h / 2 + r} r={r + 9} fill={WARN} opacity={0.35 * hi} />}
      <path d={`M ${x - h * 0.3} ${by} L ${x - h * 0.3} ${sh + h * 0.2} Q ${x - h * 0.3} ${sh} ${x} ${sh} Q ${x + h * 0.3} ${sh} ${x + h * 0.3} ${sh + h * 0.2} L ${x + h * 0.3} ${by}`} fill="none" stroke={PRI} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x} cy={y - h / 2 + r} r={r} fill="none" stroke={PRI} strokeWidth="4" />
      {children}
    </g>
  )
}
function Keyboard({ box: [x0, y0, x1, y1], o = 1, tap = 0 }) {
  if (!(o > 0.001)) return null
  const w = x1 - x0, h = y1 - y0, kw = (w - 20) / 6
  return (
    <g opacity={o} data-obj="keyboard">
      <rect x={x0} y={y0} width={w} height={h} rx="9" fill={SURF} stroke={PRI} strokeWidth="2.8" />
      {[0, 1].map(r => Array.from({ length: 6 }, (_, i) => {
        const lit = tap > 0 && Math.floor(tap * 9) % 6 === (i + r * 2) % 6
        return <rect key={`${r}${i}`} x={x0 + 10 + i * kw + 2} y={y0 + 10 + r * (h * 0.27)} width={kw - 4} height={h * 0.2} rx="2.5" fill={lit ? WARN : tint(SEC, 46)} />
      }))}
      <rect x={x0 + 10 + kw} y={y1 - 10 - h * 0.18} width={4 * kw} height={h * 0.17} rx="2.5" fill={tint(SEC, 46)} />
    </g>
  )
}

// ====================================================================================================================
// list-replaced
// ====================================================================================================================
function ListReplaced({ A, P }) {
  const b = A.b, t = A.t
  const fs = P ? 19 : 20
  const G = smallGeo(P, 'trio'), idf = G.nodes.IDF2SW, prn = G.nodes.Printer2
  const S = shelfGeo(P), L = listGeo(P)
  const blink = A.reduced || Math.floor(t * 2.2) % 2 === 0 ? 1 : 0
  const netO = (1 - 0.65 * A.p('earlier5', 0.5)) * (1 - A.p('four5', 0.35, -0.15))
  // ---- b0: curiosity is allowed now
  const qf = smooth(A.p('curious0', 0.6, 0, lin)), qTo = P ? [280, 140] : [505, 160]
  const qO = b === 0 ? 1 - A.p('line0', 0.3, 0.1) : 0
  const listIn = A.p('guest0', 0.45, 0.25), doorO = A.p('guest0', 0.35)
  const nameP = i => A.p('twenty0', 0.35, (i - 1) * 0.5)
  const newIn = A.p('hand0', 0.7), newP = A.p('seventy0', 0.35)
  // ---- the door's three states: open with the chips past it, shut with three turned away, open again
  const away = A.p('trash1', 0.95, -0.1, lin), backP = smooth(A.p('old2', 0.65, -0.12, lin))
  const passOut = A.p('ten1', 0.3, -0.5)
  const queueing = A.on('ten1', -0.15), passing = A.on('first2', -0.32)
  const qk = [0, 1, 2].map(i => A.p('ten1', 0.55, [-0.1, 0.35, 1.0][i], lin))
  const gone = A.p('away1', 0.35)
  const passK = [0, 1, 2].map(i => A.p('first2', 0.26, -0.32 + i * 0.03, lin))
  const four = A.p('four3', 0.35)
  const shove = A.b === 2 ? bmp(A, 'nothing2', 0.6) + bmp(A, 'nothing2', 0.6, 0.75) : 0
  const ALL = ['10', '20', '50', '70']
  let trunk
  if (!A.on('guest0')) trunk = { allowed: ALL.slice(0, 3) }
  else if (!queueing) trunk = { allowed: ALL.slice(0, 3), place: 'past', from: 'under', ks: [0, 1, 2].map(i => A.p('guest0', 0.5, i * 0.06, lin)), o: 1 - passOut }
  else if (!passing) trunk = { allowed: ALL.slice(0, 3), place: 'queue', from: 'core', ks: qk.map(k => k - 0.07 * shove), os: qk.map(k => clamp((k - 0.42) * 5)), dropped: { 10: gone, 20: gone, 50: gone } }
  else trunk = { allowed: ALL, place: 'past', from: 'queue', ks: [...passK, 1], os: [1, 1, 1, four], his: [0, 0, 0, bmp(A, 'four3', 1.0)] }
  const doorSwing = !A.on('guest0') ? 0 : !queueing ? A.p('guest0', 0.4) : !passing ? 1 - A.p('ten1', 0.3, -0.15) : A.p('first2', 0.18, -0.32)
  const dark = A.p('dark1', 0.35, -0.1) * (1 - A.p('first2', 0.3, -0.2))
  const replayO = A.p('dark1', 0.3, -0.1) * (1 - A.p('add2', 0.3, -0.1))
  const stampO = A.p('replaces1', 0.3) * (1 - A.p('again2', 0.35))
  // ---- the command card
  const OLD = `${BASE}10,20,50`, BAD = `${BASE}70`, ADD = `${BASE}add 70`
  const toBad = A.p('line0', 0.3), clr1 = A.p('again2', 0.35), clr2 = A.p('first2', 0.3, -0.2)
  const addTyped = A.p('add2', 1.2, -0.6, lin)
  const said = (BASE.length * span(A, 'switchport3', 'add3') + (ADD.length - BASE.length) * A.p('add3', 0.7, 0, lin)) / ADD.length
  const cmdO = 1 - A.p('other4', 0.4)
  let cmd
  if (b === 0 && toBad < 0.5) cmd = { text: OLD, lineO: 1 - 2 * toBad }
  else if (b < 2 || (b === 2 && clr1 < 0.999)) cmd = { text: BAD, lineO: (b === 0 ? 2 * toBad - 1 : 1) * (1 - clr1), edge: (b === 0 ? toBad : 1) * (1 - clr1), hi: bmp(A, 'line0', 1.4), wordHi: ['70', bmp(A, 'replaces1', 1.4)] }
  else if (b === 2) cmd = { text: ADD, typed: addTyped, lineO: mix(1, 0.4, A.p('gone2', 0.4)) * (1 - clr2), edge: 0.75 * (1 - A.p('nothing2', 0.35)), cursor: blink * (1 - A.p('nothing2', 0.2)), wordHi: ['add', bmp(A, 'add2', 1.2, 0.8)] }
  else cmd = { text: ADD, typed: b === 3 ? said : 1, cursor: b === 3 ? blink * (1 - A.p('four3', 0.2)) : 0, ring: ['add', A.p('add3', 0.3, 0.35)], wordHi: ['add', bmp(A, 'extra3', 1.4)] }
  const lane = P ? { x: 185, y: 500 } : { x: 599, y: 484 }
  const addsO = io(A, 'add1', 'replaces1', 0.35, 0.3), whatO = A.p('add2', 0.35) * (1 - clr2)
  // ---- b4: the other end, then both tests
  const prP = A.p('port4', 0.5), addr = '10.61.70.21'
  const t1 = A.p('answers4', 1.5, 0, lin), t1O = A.p('answers4', 0.2) * (1 - A.p('answers4', 0.3, 1.5))
  const okT1 = A.p('answers4', 0.3, 1.2), okT2 = A.p('address4', 0.3, 2.2)
  const d1 = A.p('address4', 0.9, -0.5, lin), d1O = A.p('address4', 0.2, -0.5) * (1 - A.p('address4', 0.3, 0.4))
  const st6 = A.p('stamps4', 0.28, -0.35), st7 = A.p('stamps4', 0.28, -0.08)
  const tests = P ? [[28, 490, 262, 540], [278, 490, 512, 540]] : [[60, 456, 400, 508], [430, 456, 770, 508]]
  const testsO = i => A.p('tests4', 0.35, i * 0.3)
  // ---- the ticket: slim over the net, full for stage eight
  const at = A.on('document6') ? 7 : A.on('four5') ? 3 : A.on('earlier5') ? undefined : A.on('stamps4') ? 7 : A.on('tests4') ? 6 : A.on('switchport3') ? 5 : 6
  const backGlow = [0, 0, 0, 0, 0, 0, 0, 0].map((_, i) => (i === 3 ? Math.max(A.p('four5', 0.3) * (1 - A.p('exact5', 0.6)), bmp(A, 'exact5b', 1)) : i > 3 && i < 7 ? bmp(A, 'earlier5', 0.55, 0.05 + (6 - i) * 0.3) : 0))
  const slimHi = b === 5 ? backGlow : [0, 0, 0, 0, 0, Math.max(bmp(A, 'switchport3', 1.4), bmp(A, 'stamps4', 0.9, -0.35)), Math.max(bmp(A, 'tests4', 1.4), bmp(A, 'stamps4', 0.9, -0.08)), 0]
  const fullO = A.p('document6', 0.45, 0.1), shrink = smooth(A.p('split7', 0.6, 0, lin))
  const slimO = 1 - A.p('document6', 0.35)
  return (
    <g>
      <BinderTracker P={P} slots={TOPICS} noun="topics" fill={[1, 1]} teaching={2} />
      <Ticket P={P} o={slimO} form="slim" title={TITLE} stamps={[1, 1, 1, 1, 1, st6, st7]} at={at} stageHi={slimHi} />
      {netO > 0.001 && (
        <SmallNet
          P={P} t={t} reduced={A.reduced} o={netO} geo="trio"
          nodes={{ IDF2SW: { hi: bmp(A, 'other4', 1.8) }, Floor2PC: { hi: bmp(A, 'answers4', 1.2) }, Printer2: { o: prP, hi: Math.max(bmp(A, 'port4', 1.6), bmp(A, 'address4', 1.4, 0.4)) } }}
          links={{ up: { hi: bmp(A, 'own4', 1.4) }, printer: { p: A.p('port4', 0.5, 0.15) } }}
          uplink={{ lights: 1 - doorO }}
          ports={{ printer: { o: A.p('port4', 0.3, 0.55), hi: bmp(A, 'port4', 1.4, 0.6) } }}
          trunk={trunk}
          door={{ o: doorO, swing: doorSwing }}
          dark={{ idf: dark, dot: 0 }}
          travel={[
            { pts: pingPts(P, true), q: t1 < 0.5 ? t1 * 2 : 2 - 2 * t1, o: t1O },
            { pts: [[G.nodes.CoreSW.x + 20, idf.y], [idf.x, idf.y], [prn.x, prn.y - 22]], q: d1, o: d1O },
          ]}
        />
      )}
      <XBadge x={P ? 330 : 585} y={idf.y} s={1} o={dark} />
      {/* the "?" comes off its shelf */}
      {b === 0 && <Shelf P={P} o={1 - A.p('curious0', 0.4, 0.45)} />}
      <QDot x={mix(S.q[0], qTo[0], qf)} y={mix(S.q[1], qTo[1], qf) - 40 * Math.sin(Math.PI * qf)} o={qO} s={1 + 0.22 * bmp(A, 'curious0', 0.8, 0.55)} hi={1 - qf} />
      {burstAt(A, 'curious0', qTo[0], qTo[1], 13, 0.6)}
      {/* the guest list */}
      {listIn > 0.001 && netO > 0.001 && (
        <g opacity={netO}>
          <TrashCan P={P} o={A.p('trash1', 0.3, -0.35) * (1 - A.p('first2', 0.3))} />
          <Clipboard P={P} o={listIn} drop={-14 * (1 - listIn)} header="allowed list" hi={bmp(A, 'guest0', 1.4, 0.4)} />
          {(() => {
            const oldNames = [0, 1, 2].map(i => ({ text: `VLAN ${ALL[i]}`, p: nameP(i), hi: Math.max(bmp(A, 'twenty0', 0.8, (i - 1) * 0.5)) }))
            oldNames.push({ text: 'VLAN 70', p: A.p('four3', 0.35), hi: bmp(A, 'four3', 1.2), dash: A.p('name3', 0.35) * (1 - A.p('four3', 0.25)), warn: 0 })
            const old = <Sheet key="old" P={P} names={oldNames} away={b >= 2 ? (A.on('old2', -0.1) ? 1 - backP : 1) : away} o={listIn} hi={bmp(A, 'old3', 1.6)} bare={newIn > 0.99 && away < 0.001 && b < 2 ? 1 : 0} />
            const replaced = b < 2 || !A.on('first2')
            const fresh = newIn > 0.001 && replaced ? <Sheet key="new" P={P} edge={1} bare={A.on('old2', -0.1) && backP > 0.97 ? 1 : 0} dx={(P ? -230 : -240) * (1 - smooth(newIn))} o={clamp(newIn * 2.5)} names={[{ text: 'VLAN 70', p: newP, hi: Math.max(bmp(A, 'seventy0', 1), bmp(A, 'already2', 1.8)) }, ...[0, 1, 2].map(i => ({ dash: A.p('gone2', 0.3, -0.5 + i * 0.22) }))]} /> : null
            return <>{A.on('old2', -0.1) ? [fresh, old] : [old, fresh]}</>
          })()}
          {stampO > 0.001 && (() => { const x = (L.sheet[0] + L.sheet[2]) / 2, y = (L.line(1) + L.line(3)) / 2 - 7; return <g opacity={stampO} transform={`translate(${x} ${y}) rotate(-3) scale(${mix(1.3, 1, stampO).toFixed(3)})`} data-obj="stamp"><rect x="-80" y="-36" width="160" height="72" rx="7" fill={SURF} stroke={WARN} strokeWidth="3" /><Txt x={0} y={-9} s={22} w={900}>replaces,</Txt><Txt x={0} y={24} s={20} w={800}>{typ("doesn't add", tpc(A, 'notadd1', "doesn't add", -0.2))}</Txt></g> })()}
          <TrashCan P={P} front o={A.p('trash1', 0.3, -0.35) * (1 - A.p('first2', 0.3))} />
        </g>
      )}
      {/* the command, always in the same place */}
      <CmdLine P={P} o={cmdO * (b > 4 ? 0 : 1)} {...cmd} />
      {addsO > 0.001 && <g opacity={addsO}><Txt x={lane.x} y={lane.y} s={fs} w={800} anchor="start">adds 70?</Txt><XBadge x={lane.x + textW('adds 70?', fs) + 24} y={lane.y - 7} s={0.74} o={A.p('add1', 0.3, 0.35)} tone="neutral" /></g>}
      <Label x={lane.x} y={lane.y} text="what if" o={whatO} tone="warn" />
      <Label x={P ? 37 : 599} y={P ? 500 : 484} text="chapter 2.2" o={io(A, 'two3', 'lab39', 0.4, 0.3)} hi={bmp(A, 'two3', 1.3)} />
      <LabBar A={A} P={P} o={io(A, 'lab39', 'other4', 0.4, 0.35, 0.15)} />
      <Label x={P ? 330 : 739} y={P ? 466 : 376} anchor={P ? 'middle' : 'start'} text="replay" o={replayO} tone="warn" />
      {/* the other end and the two tests */}
      {b === 4 && (() => {
        const line = A.on('port4', -0.2) ? ['switchport access vlan 70', 'port4', -0.2] : A.on('own4', -0.25) ? [ADD, 'own4', -0.25] : ['vlan 70', 'create4', 0]
        return <CmdLine P={P} o={A.p('other4', 0.4, 0.45) * (1 - A.p('tests4', 0.35, -0.3))} prompt={line[1] === 'create4' ? 'IDF2SW(config)#' : 'IDF2SW(config-if)#'} text={line[0]} typed={tpc(A, line[1], line[0], line[2], 30)} cursor={blink} ring={line[1] === 'own4' ? ['add', A.p('own4', 0.3, 0.9)] : undefined} />
      })()}
      {b >= 4 && netO > 0.001 && <g opacity={netO}>
        {(() => { const k = A.p('create4', 0.35), x = idf.x + idf.half[0] + 34; return k > 0.001 ? <g opacity={k} data-obj="VLAN 70 on IDF2SW"><Glow box={[x - 22, idf.y - 15, x + 22, idf.y + 15]} k={bmp(A, 'create4', 1.4)} rx={7} pad={3} /><rect x={x - 22} y={idf.y - 15} width="44" height="30" rx="7" fill={SURF} stroke={PRI} strokeWidth="2.2" /><Txt x={x} y={idf.y + 7} s={fs} w={800}>70</Txt></g> : null })()}
        <OkDot x={P ? 379 : 656} y={P ? 171 : 187} r={P ? 10 : 11} o={A.p('own4', 0.3, 0.9)} />
        <Txt x={P ? 456 : 840} y={P ? 464 : 443} s={fs} w={800} o={A.on('address4') || b > 4 ? 1 : 0}>{typ(addr, A.p('address4', 2.2, 0.2, lin))}</Txt>
        {tests.map((r, i) => {
          const done = i ? okT2 : okT1, o = testsO(i), cy = (r[1] + r[3]) / 2
          if (!(o > 0.001)) return null
          return (
            <g key={i} opacity={o} data-obj={`test ${i + 1}`}>
              <Glow box={r} k={bmp(A, i ? 'address4' : 'answers4', 1.4)} />
              <rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} rx="10" fill={SURF} stroke={PRI} strokeWidth="2" />
              <rect x={r[0] + 14} y={cy - 12} width="24" height="24" rx="4" fill={BG} stroke={PRI} strokeWidth="2.2" strokeDasharray={done > 0.5 ? undefined : '5 4'} />
              {done > 0.001 && <path d={`M ${r[0] + 19} ${cy} L ${r[0] + 25} ${cy + 7} L ${r[0] + 36} ${cy - 10}`} fill="none" stroke="var(--success)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={done} />}
              <Txt x={r[0] + 50} y={cy + 7} s={fs} w={800} anchor="start">{P ? ['test 1 · ping', 'test 2 · address'][i] : ['test 1 · Floor2PC pings', 'test 2 · Printer2 gets .70.x'][i]}</Txt>
            </g>
          )
        })}
      </g>}
      {b === 5 || (b === 6 && slimO > 0.001) ? <Reviewed A={A} P={P} o={b === 6 ? slimO : 1} /> : null}
      {fullO > 0.001 && b >= 6 && shrink < 0.999 && <CloseTicket A={A} P={P} o={fullO} shrink={shrink} />}
      {b === 7 && <StampSplit A={A} P={P} k={shrink} />}
    </g>
  )
}

// b3: the lab that types both lines. A bar over the command on phones, a card at the right on desktop
function LabBar({ A, P, o }) {
  if (!(o > 0.001)) return null
  if (P) {
    const head = 'Lab 39 · type both lines yourself', tx = "vlan 70 breaks it, vlan add 70 doesn't"
    return (
      <g opacity={o} data-obj="lab bar">
        <rect x={28} y={456} width={484} height={78} rx="10" fill={tint(PURPLE, 12)} stroke={PURPLE} strokeWidth="2.4" />
        <Txt x={46} y={488} s={19} w={900} anchor="start" fill={PURPLE}>{typ(head, tpc(A, 'lab39', head, 0.2))}</Txt>
        <Txt x={46} y={517} s={19} w={700} anchor="start">{typ(tx, tpc(A, 'breaks3', tx, -0.2, 18))}</Txt>
      </g>
    )
  }
  const x = 764, late = A.p('breaks3', 0.3, 1.3)
  return (
    <g opacity={o} data-obj="lab card">
      <rect x={746} y={134} width={186} height={264} rx="12" fill={tint(PURPLE, 12)} stroke={PURPLE} strokeWidth="2.4" />
      <Txt x={x} y={170} s={24} w={900} anchor="start" fill={PURPLE}>Lab 39</Txt>
      {['type both lines', 'yourself'].map((tx, i) => <Txt key={tx} x={x} y={200 + 25 * i} s={20} w={700} anchor="start">{typ(tx, tpc(A, 'lab39', tx, 0.4 + i * 0.5))}</Txt>)}
      {[['vlan 70', 'breaks it', A.p('breaks3', 0.3, -0.3)], ['vlan add 70', "doesn't", late]].map(([c, v, k], i) => k > 0.001 && (
        <g key={c} opacity={k}>
          <Txt x={x} y={274 + 62 * i} s={20} w={700} anchor="start" mono>{c}</Txt>
          <Txt x={x} y={299 + 62 * i} s={20} w={800} anchor="start" fill={SEC}>{v}</Txt>
          {i ? <OkDot x={910} y={353} r={11} o={k} /> : <XBadge x={910} y={291} s={0.8} o={k} tone="neutral" />}
        </g>
      ))}
    </g>
  )
}

// b5: a sticky note can't be reviewed; an exact command can
function Reviewed({ A, P, o = 1 }) {
  const box = P ? [28, 130, 512, 330] : [400, 130, 906, 330]
  const rows = [{ k: '1', v: 'back up both switches' }, { k: '2', v: 'VLAN 70 on CoreSW' }, { k: '3', v: '' }, { k: '4', v: 'IDF2SW + Fa0/10' }]
  const D = docGeo(P, { box, rows, pitch: 36, keyW: 26 })
  const sheet = A.p('approved5', 0.45, -0.2), stampK = A.p('approved5', 0.3, 0.45), typed3 = A.p('exact5', 1.1, 0.1, lin), look = A.p('read5', 0.45), fix = A.p('forgot5', 0.35), add = A.p('forgot5', 0.45, 0.75, lin)
  const y3 = D.y(2), cw = 19 * 0.6, x0 = D.vx, gap = 4 * cw * smooth(A.p('forgot5', 0.4, 0.35, lin)), gx = x0 + BASE.length * cw
  const who = P ? { x: 270, y: 556, h: 148 } : { x: 160, y: 250, h: 160 }
  const whoO = A.p('four5', 0.4)
  const eye = P ? [270, 482] : [184, 200]
  const cone = P ? [[190, 334], [350, 334]] : [[396, y3 - 26], [396, y3 + 14]]
  const noteO = 1 - A.p('exact5', 0.3, -0.1), stX = box[2] - 142, stY = D.y(3) - 7
  return (
    <g opacity={o} transform={P ? undefined : 'translate(0 44)'}>
      <Reader {...who} o={whoO} hi={bmp(A, 'four5', 1.4)} />
      <Txt x={P ? 366 : 160} y={P ? 548 : 362} s={P ? 19 : 20} w={800} anchor={P ? 'start' : 'middle'} o={whoO}>stage 4</Txt>
      <Txt x={P ? 366 : 160} y={P ? 574 : 388} s={P ? 19 : 20} w={600} anchor={P ? 'start' : 'middle'} fill={SEC} o={whoO}>approve</Txt>
      {look > 0.001 && <path d={`M ${eye[0]} ${eye[1]} L ${mix(eye[0], cone[0][0], look)} ${mix(eye[1], cone[0][1], look)} L ${mix(eye[0], cone[1][0], look)} ${mix(eye[1], cone[1][1], look)} Z`} fill={WARN} opacity="0.2" data-obj="view cone" />}
      <DocSheet P={P} o={sheet} box={box} kind="runbook" title={A.on('exact5') ? 'the plan: exact steps' : 'the plan'} rows={rows} pitch={36} keyW={26}>
        <Glow box={[box[0] + 12, box[1] + 8, box[0] + 280, box[1] + 38]} k={A.p('exact5b', 0.3, -0.1)} rx={5} pad={0} />
        {look > 0.001 && <rect x={box[0] + 12} y={y3 - 23} width={box[2] - box[0] - 24} height="32" rx="6" fill={WARN} opacity={0.22 * look} />}
        <Txt x={x0} y={y3} s={19} w={700} anchor="start" mono>{typ(BASE.trim(), typed3 * (BASE.length + 2) / BASE.length)}</Txt>
        <Txt x={gx + gap} y={y3} s={19} w={700} anchor="start" mono>{typ('70', typed3 * (BASE.length + 2) / 2 - BASE.length / 2)}</Txt>
        <Note at={[x0 + 22, y3 - 7]} size={31} o={noteO} hi={bmp(A, 'sticky5', 1.8)} />
        {(() => { const k = A.p('sticky5', 0.35, 0.45) * noteO; return k > 0.001 ? <g opacity={k} data-obj="question"><circle cx={x0 + 66} cy={y3 - 7} r="15" fill={SURF} stroke={WARN} strokeWidth="2.6" /><Txt x={x0 + 66} y={y3} s={21} w={900}>?</Txt></g> : null })()}
        {stampK > 0.001 && <g opacity={noteO}><StampBox x={stX} y={stY - 14} s={28} p={stampK} /><Txt x={stX + 38} y={stY + 7} s={P ? 19 : 20} w={800} anchor="start" fill={PURPLE} o={stampK}>approved</Txt></g>}
        {add > 0.001 && <g><rect x={gx - 4} y={y3 - 18} width={3 * cw + 7} height="25" rx="5" fill={tint(WARN, 30)} stroke={WARN} strokeWidth="2" opacity={clamp(add * 3)} /><Txt x={gx} y={y3} s={19} w={900} anchor="start" mono>{typ('add', add)}</Txt></g>}
        {fix > 0.001 && <path d={`M ${gx - 3 + gap / 2 - 9} ${y3 + 19} L ${gx - 3 + gap / 2} ${y3 + 8} L ${gx - 3 + gap / 2 + 9} ${y3 + 19}`} fill="none" stroke={WARN} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" opacity={fix} />}
      </DocSheet>
    </g>
  )
}

// b6: stage eight on the full ticket, and what else has to change
function CloseTicket({ A, P, o = 1, shrink = 0 }) {
  const T = ticketGeo(P, 'full')
  const rows = [
    { v: 'plan ✓ · tests ✓', vc: SEC, p: 1 },
    { k: 'saved', v: 'CoreSW, IDF2SW', p: A.p('save6', 0.7, 0, lin), hi: bmp(A, 'save6', 1.3) },
    { k: 'backups', v: 'after CR-1042', p: A.p('backups6', 0.6, 0, lin), hi: bmp(A, 'backups6', 1.3) },
    { k: 'first try', v: 'replaced the list', p: A.p('failed6', 0.8, 0, lin), hi: Math.max(bmp(A, 'failed6', 1.6), bmp(A, 'same6', 1)) },
  ]
  const closed = A.p('same6', 0.28, -0.1)
  const side = o * (1 - clamp(shrink * 2.2))
  const ic = P ? { log: [65, 493], logT: [100, 500], ip: [225, 493], ipT: [262, 500], who: { x: 455, y: 562, h: 96 }, note: [388, 588] } : { log: [675, 163], logT: [716, 170], ip: [675, 259], ipT: [716, 266], who: { x: 750, y: 390, h: 120 }, note: [842, 408] }
  const who = A.p('next6', 0.4)
  const cone = P ? [[455, 530], [330, 400], [420, 400]] : [[718, 352], [612, T.y(3) - 24], [612, T.y(3) + 12]]
  const s = mix(1, 0.7, shrink)
  return (
    <g>
      <g opacity={o * (1 - clamp(shrink * 5))} transform={shrink > 0 ? `translate(${(T.x0 + T.x1) / 2} ${(T.y0 + T.y1) / 2}) scale(${s}) translate(${-(T.x0 + T.x1) / 2} ${-(T.y0 + T.y1) / 2})` : undefined}>
        <Ticket P={P} form="full" no={P ? undefined : ''} title={P ? TITLE : undefined} rows={rows} stages={0} status={P ? 'CLOSED' : undefined} statusP={closed}>
          {/* desktop: number, title and stamp on one header line; ", floor 2" makes room for the stamp */}
          {!P && (
            <g>
              <Txt x={T.x0 + 18} y={T.y0 + 33} s={22} w={800} anchor="start" mono>CR-1042</Txt>
              <Txt x={T.x0 + 126} y={T.y0 + 33} s={20} w={600} anchor="start" fill={SEC}>{typ(TITLE, 1 - (9 / TITLE.length) * A.p('same6', 0.3, -0.42, lin))}</Txt>
              {closed > 0.001 && (
                <g opacity={clamp(closed * 2)} transform={`translate(${T.x1 - 62} ${T.y0 + 25}) rotate(-3) scale(${mix(1.35, 1, 1 - (1 - closed) ** 3).toFixed(3)})`} data-obj="status">
                  <rect x="-48" y="-14" width="96" height="28" rx="5" fill={tint('var(--success)', 18)} stroke="var(--success)" strokeWidth="2.4" />
                  <Txt x={0} y={7} s={19} w={900}>CLOSED</Txt>
                </g>
              )}
            </g>
          )}
          <g opacity={A.p('save6', 0.35, 0.3)} transform={`translate(${T.x1 - 40} ${T.y(1) - 7}) scale(0.72)`} data-obj="disk"><Glyph kind="disks" c={PRI} /></g>
        </Ticket>
      </g>
      {TICKET_STAGES.map((n, i) => {
        const g = stampGeo(P, i)
        return shrink > 0 ? null : (
          <g key={n} opacity={o}>
            <StampBox x={g.box[0]} y={g.box[1]} p={i < 7 ? 1 : closed} on={i === 7 ? 1 : 0} hi={i === 7 ? bmp(A, 'document6', 1.6, 0.3) : 0} />
            {(!P || i === 7) && <Txt x={P ? 454 : g.name[0]} y={g.name[1]} s={P ? 19 : 20} w={i === 7 ? 800 : 700} anchor={g.name[2]}>{n}</Txt>}
          </g>
        )
      })}
      <g opacity={side}>
        <DocIcon kind="logical" x={ic.log[0]} y={ic.log[1]} s={P ? 1.15 : 1.3} o={A.p('diagrams6', 0.4)} hi={bmp(A, 'diagrams6', 1.2)} />
        <Txt x={ic.logT[0]} y={ic.logT[1]} s={P ? 20 : 22} w={800} anchor="start" o={A.p('diagrams6', 0.35, 0.35)}>+ 70</Txt>
        <DocIcon kind="ipam" x={ic.ip[0]} y={ic.ip[1]} s={P ? 1.15 : 1.3} o={A.p('address6', 0.4)} hi={bmp(A, 'address6', 1.2)} />
        <Txt x={ic.ipT[0]} y={ic.ipT[1]} s={P ? 19 : 20} w={800} anchor="start" o={A.p('address6', 0.2, 0.3)}>{typ('10.61.70.0/24', A.p('address6', 0.6, 0.3, lin))}</Txt>
        {who > 0.001 && <path d={`M ${cone.map(p => p.join(' ')).join(' L ')} Z`} fill={WARN} opacity={0.18 * A.p('next6', 0.4, 0.35)} data-obj="view cone" />}
        <Reader {...ic.who} o={who} />
        <Note at={ic.note} size={P ? 46 : 54} o={A.p('same6', 0.3, -0.45)} hi={bmp(A, 'same6', 0.9, -0.3)} />
      </g>
    </g>
  )
}

// b7: the eight stages, split at the keyboard
function StampSplit({ A, P, k }) {
  const to = i => (P ? (i < 5 ? [36, 170 + 78 * i] : [346, 248 + 78 * (i - 5)]) : [[72, 166, 250, 342, 446, 680, 788, 882][i] - 27, 252])
  const keys = ['request7', 'assess7', 'plan7', 'approve7', 'schedule7', 'implement7', 'verify7', 'close7']
  const kb = P ? [196, 306, 332, 392] : [502, 234, 616, 324]
  const sweep = i => bmp(A, 'order7', 0.45, -0.25 + i * 0.07)
  const tap = Number.isFinite(A.since('five7')) && !A.reduced ? clamp((A.since('five7') - 0.3) / 1.6) : 0
  const brackets = P
    ? [{ key: 'five7', text: 'before', x: 110, y: 146, d: null }, { key: 'three7', text: 'once you start', x: 426, y: 222, d: null }]
    : [{ key: 'five7', text: 'before', x: 259, y: 184, a: 45, z: 473 }, { key: 'three7', text: 'once you start', x: 781, y: 184, a: 653, z: 909 }]
  return (
    <g>
      {brackets.map(q => {
        const p = A.p(q.key, 0.5)
        if (!(p > 0.001)) return null
        const m = P ? 0 : (q.a + q.z) / 2, half = P ? 0 : ((q.z - q.a) / 2) * p
        return (
          <g key={q.key} opacity={clamp(p * 2)}>
            <Txt x={P ? q.x : q.x} y={q.y} s={P ? 22 : 26} w={900} fill={PURPLE}>{q.text}</Txt>
            {P ? <path d={`M ${q.x - 76} ${q.y + 8} L ${q.x + 76} ${q.y + 8}`} stroke={PURPLE} strokeWidth="2.6" strokeLinecap="round" /> : <path d={`M ${m - half} 220 L ${m - half} 202 L ${m + half} 202 L ${m + half} 220`} fill="none" stroke={PURPLE} strokeWidth="2.6" strokeLinejoin="round" />}
          </g>
        )
      })}
      {TICKET_STAGES.map((n, i) => {
        const a = stampGeo(P, i).box, z = to(i), x = mix(a[0], z[0], k), y = mix(a[1], z[1], k), q = A.p(keys[i], 0.25, i === 0 || i === 5 ? 0 : -0.05)
        const hi = Math.max(bmp(A, keys[i], 0.8), sweep(i))
        return (
          <g key={n}>
            <StampBox x={x} y={y} s={mix(30, P ? 44 : 54, k)} p={1} hi={hi} />
            {q > 0.001 && <Txt x={P ? z[0] + 54 : z[0] + 27} y={P ? z[1] + 29 : 340} s={20} w={800} anchor={P ? 'start' : 'middle'} o={q}>{n}</Txt>}
          </g>
        )
      })}
      <Keyboard box={kb} o={A.p('split7', 0.4, 0.45)} tap={tap < 1 ? tap : 0} />
    </g>
  )
}

registerAnims({
  'change-window': ChangeWindow,
  'list-replaced': ListReplaced,
})
